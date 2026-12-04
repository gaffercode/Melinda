import * as THREE from "three";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { ShaderPass } from "three/addons/postprocessing/ShaderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { createIdleGate } from "@/lib/motion/policy";
import { scrollTelemetry } from "@/lib/scroll-telemetry";
import { poseAt } from "./chapters";
import { createFluid } from "./scenes/fluid";
import { createOrb } from "./scenes/orb";
import { createParticles } from "./scenes/particles";
import type { FrameState, StageScene } from "./scenes/types";
import { vignetteGrainShader } from "./shaders/post";
import { stageState } from "./stage-state";
import type { StageTier } from "./tier";

export interface StageHandle {
  resize(): void;
  /** Restart the render loop after input; it sleeps again after 4 s of rest. */
  wake(): void;
  dispose(): void;
}

const IDLE_MS = 4000;

/**
 * The single persistent WebGL stage behind the page. It is created once by StageCanvas and
 * renders only through a gated `setAnimationLoop`: it sleeps when nothing moves and while
 * the tab is hidden, so an idle page costs no GPU time.
 */
export function createStage(canvas: HTMLCanvasElement, tier: StageTier): StageHandle {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: false,
    alpha: false,
    powerPreference: tier.composer ? "high-performance" : "low-power",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, tier.dpr));
  renderer.setClearColor("#f7fafb", 1);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 50);

  const scenes: StageScene[] = [createFluid({ octaves: tier.tier === "full" ? 5 : 3 })];
  if (tier.tier === "full") scenes.push(createOrb());
  if (tier.particles > 0) scenes.push(createParticles(tier.particles));
  for (const s of scenes) scene.add(s.object);

  let composer: EffectComposer | null = null;
  let bloom: UnrealBloomPass | null = null;
  let grade: ShaderPass | null = null;
  if (tier.composer) {
    composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    // The page surface (#f7fafb) sits near 0.95 luminance, so the threshold must clear it:
    // only the cursor glow's hot spot blooms and the light page never washes out.
    bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.3, 0.4, 0.96);
    composer.addPass(bloom);
    grade = new ShaderPass(vignetteGrainShader);
    composer.addPass(grade);
    composer.addPass(new OutputPass());
  }

  // Compile every program now, at boot (idle time), including the orb that starts hidden, so no
  // shader compiles on the first frame it becomes visible mid-scroll. The output colour space is
  // part of the program key, so compile against the target the scene renders into: the
  // composer's linear read buffer on the full tier, the screen on the lite tier.
  for (const s of scenes) s.object.visible = true;
  renderer.setRenderTarget(composer ? composer.readBuffer : null);
  renderer.compile(scene, camera);
  renderer.setRenderTarget(null);

  const gate = createIdleGate(IDLE_MS, () => performance.now());
  const clock = new THREE.Clock();
  const raycaster = new THREE.Raycaster();
  const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
  const ndc = new THREE.Vector2();
  const frame: FrameState = {
    time: 0,
    velocity: 0,
    progress: 0,
    chapter: stageState.chapter,
    pointerUv: new THREE.Vector2(0.5, 0.5),
    pointerWorld: new THREE.Vector3(99, 99, 0),
    pose: poseAt(stageState.chapter),
  };
  let running = false;
  let lost = false;
  let lastCut = stageState.cut;

  /** Update every scene from the shared state and draw one frame. */
  const draw = (dt: number) => {
    frame.time += dt;
    if (stageState.cut !== lastCut) {
      // New route: jump to its chapter instead of sweeping through unrelated poses.
      lastCut = stageState.cut;
      frame.chapter = stageState.chapter;
    } else {
      frame.chapter += (stageState.chapter - frame.chapter) * 0.06;
    }
    frame.pose = poseAt(frame.chapter);
    frame.velocity = scrollTelemetry.velocity;
    frame.progress = scrollTelemetry.progress;

    ndc.set(stageState.pointer.x, stageState.pointer.y);
    frame.pointerUv.set(ndc.x * 0.5 + 0.5, ndc.y * 0.5 + 0.5);

    const { camera: pos, lookAt, fov } = frame.pose;
    camera.position.set(pos[0] + ndc.x * 0.15, pos[1] + ndc.y * 0.1, pos[2]);
    camera.lookAt(lookAt[0], lookAt[1], lookAt[2]);
    if (Math.abs(camera.fov - fov) > 0.01) {
      camera.fov = fov;
      camera.updateProjectionMatrix();
    }
    raycaster.setFromCamera(ndc, camera);
    raycaster.ray.intersectPlane(plane, frame.pointerWorld);

    for (const s of scenes) s.update(frame);
    if (grade) grade.uniforms.uTime.value = frame.time;
    if (composer) composer.render();
    else renderer.render(scene, camera);
  };

  const tick = () => {
    // Cap the step so a long sleep never jumps the fluid forward.
    draw(Math.min(clock.getDelta(), 1 / 30));
    const settled = Math.abs(stageState.chapter - frame.chapter) < 0.002 && scrollTelemetry.velocity === 0;
    if (!settled) gate.poke();
    // Asleep when nothing moves, the tab is hidden, or solid surfaces cover the whole canvas.
    if (gate.isIdle() || document.hidden || stageState.windowsInView === 0) sleep();
  };

  function sleep() {
    if (!running) return;
    running = false;
    renderer.setAnimationLoop(null);
  }

  function wake() {
    gate.poke();
    if (running || lost || document.hidden || stageState.windowsInView === 0) return;
    running = true;
    clock.getDelta();
    renderer.setAnimationLoop(tick);
  }

  function resize() {
    const width = window.innerWidth;
    const height = window.innerHeight;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    const pr = renderer.getPixelRatio();
    if (composer) {
      composer.setSize(width, height);
      bloom?.setSize(Math.round((width * pr) / 2), Math.round((height * pr) / 2));
    }
    for (const s of scenes) s.resize?.(width * pr, height * pr);
    // setSize clears the drawing buffer; draw now so a covered canvas never shows black when a window scrolls in.
    if (!lost) draw(0);
    wake();
  }

  const onVisibility = () => {
    if (document.hidden) sleep();
    else wake();
  };
  const onContextLost = (event: Event) => {
    // preventDefault lets the browser restore the context; three re-initialises its state.
    event.preventDefault();
    lost = true;
    sleep();
  };
  const onContextRestored = () => {
    lost = false;
    resize();
  };
  document.addEventListener("visibilitychange", onVisibility);
  canvas.addEventListener("webglcontextlost", onContextLost);
  canvas.addEventListener("webglcontextrestored", onContextRestored);

  resize();

  return {
    resize,
    wake,
    dispose() {
      sleep();
      document.removeEventListener("visibilitychange", onVisibility);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      canvas.removeEventListener("webglcontextrestored", onContextRestored);
      for (const s of scenes) s.dispose();
      for (const pass of composer?.passes ?? []) pass.dispose();
      composer?.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}
