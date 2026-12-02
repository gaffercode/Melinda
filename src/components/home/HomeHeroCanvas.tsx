"use client";

import { useEffect, useRef } from "react";
import { scrollTelemetry } from "@/lib/scroll-telemetry";

const silkVertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const silkFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform float uVelocity;
  uniform float uStageProgress;
  uniform vec2 uPointer;
  uniform float uSubjectX;
  uniform vec3 uTeal;
  uniform vec3 uWarm;
  varying vec2 vUv;

  void main() {
    vec2 p = vUv * 2.0 - 1.0;
    float t = uTime * 0.24 + uStageProgress * 2.2;
    float vel = uVelocity * 0.75;

    // Gentle liquid-silk caustic waves + volumetric light sweep reacting to scroll & stage progress.
    float w1 = sin(p.x * 2.4 + t + vel * 2.0 + sin(p.y * 2.1 - t * 0.7));
    float w2 = cos(p.y * 2.8 - t * 0.85 + p.x * 1.4 - uPointer.x * 0.8 + uStageProgress * 1.6);
    float ribbon = smoothstep(0.14, 0.96, (w1 * 0.5 + w2 * 0.5) * 0.5 + 0.5);

    // Keep the mother & newborn in the center completely clear while accenting the surrounding room light.
    float clearOfSubject = smoothstep(0.22, 0.56, abs(p.x - uSubjectX));
    float edgeFade = smoothstep(-1.05, -0.30, p.y) * smoothstep(1.05, 0.30, p.y);
    float mask = ribbon * clearOfSubject * edgeFade;

    vec3 col = mix(uTeal, uWarm, smoothstep(0.45, 0.95, vUv.x * 0.45 + ribbon * 0.55 + uStageProgress * 0.22));
    float stageBoost = sin(uStageProgress * 3.14159265) * 0.09;
    float alpha = mask * (0.12 + stageBoost + abs(uVelocity) * 0.08);
    gl_FragColor = vec4(col, alpha);
    #include <colorspace_fragment>
  }
`;

const moteVertexShader = /* glsl */ `
  attribute float aSeed;
  uniform float uTime;
  uniform float uVelocity;
  uniform float uStageProgress;
  uniform float uPixelRatio;
  uniform float uSubjectX;
  varying float vSeed;
  varying float vAlpha;

  void main() {
    vSeed = aSeed;
    vec3 p = position;
    // Slow upward drift accelerated smoothly by scroll velocity & stage depth; wraps seamlessly.
    p.y = mod(p.y + 1.0 + uTime * (0.02 + aSeed * 0.022) + uStageProgress * (0.35 + aSeed * 0.35) + uVelocity * 0.16 * aSeed, 2.2) - 1.1;
    p.x += sin(uTime * 0.26 + aSeed * 12.0 + uStageProgress * 2.4) * 0.04;
    float clearOfSubject = smoothstep(0.16, 0.42, abs(p.x - uSubjectX));
    vAlpha = clearOfSubject * smoothstep(-1.1, -0.6, p.y) * smoothstep(1.1, 0.55, p.y);
    gl_PointSize = (5.0 + aSeed * 11.5) * uPixelRatio;
    gl_Position = vec4(p, 1.0);
  }
`;

const moteFragmentShader = /* glsl */ `
  uniform vec3 uTeal;
  uniform vec3 uWarm;
  varying float vSeed;
  varying float vAlpha;

  void main() {
    float d = length(gl_PointCoord - 0.5);
    float glow = smoothstep(0.5, 0.0, d);
    vec3 color = mix(uTeal, uWarm, step(0.72, vSeed));
    gl_FragColor = vec4(color, glow * glow * vAlpha * 0.38);
    #include <colorspace_fragment>
  }
`;

/** Ambient Three.js parameters for the homepage hero (one place to tune). */
export const HERO_MOTES = {
  count: 120,
  countCompact: 56,
  pointerDamping: 0.045,
  pointerReach: 0.05,
  /** Subject column in clip space (-1..1), keeping the mother and newborn clear in HomeHeroMedia. */
  subjectX: { phone: -0.06, tablet: -0.04, desktop: -0.06 },
} as const;

const subjectX = () => {
  if (window.matchMedia("(min-width: 1024px)").matches) return HERO_MOTES.subjectX.desktop;
  if (window.matchMedia("(min-width: 640px)").matches) return HERO_MOTES.subjectX.tablet;
  return HERO_MOTES.subjectX.phone;
};

/**
 * Scroll-reactive Three.js atmospheric layer over the homepage welcome video:
 * a liquid-silk GLSL caustic plane + warm luminous motes clear of the speaker.
 * Loads Three.js dynamically after `load` + idle, caps DPR at 2, pauses off screen,
 * reads `scrollTelemetry` without React re-renders, and disposes every GPU resource on unmount.
 */
export function HomeHeroCanvas() {
  const host = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let cancelled = false;
    let teardown = () => {};
    const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory;
    if (
      window.matchMedia("(max-width: 1023px)").matches ||
      (navigator.hardwareConcurrency ?? 8) <= 2 ||
      (memory !== undefined && memory <= 2)
    ) {
      return;
    }

    const start = () => {
      import("three")
        .then((THREE) => {
          if (cancelled) return;
          let renderer: InstanceType<typeof THREE.WebGLRenderer>;
          try {
            renderer = new THREE.WebGLRenderer({
              alpha: true,
              antialias: false,
              powerPreference: "low-power",
            });
          } catch {
            return;
          }
          const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          const compact = window.matchMedia("(max-width: 767px)").matches;
          const tokens = getComputedStyle(document.documentElement);
          const token = (name: string) => new THREE.Color(tokens.getPropertyValue(name).trim());
          const pixelRatio = Math.min(window.devicePixelRatio, 2);

          renderer.setPixelRatio(pixelRatio);
          renderer.setClearColor(0x000000, 0);
          el.appendChild(renderer.domElement);

          const teal = token("--primary");
          const warm = token("--secondary");
          const initialSubject = subjectX();

          // Layer 1: Liquid-silk GLSL atmospheric shader plane
          const silkGeometry = new THREE.PlaneGeometry(2, 2);
          const silkMaterial = new THREE.ShaderMaterial({
            vertexShader: silkVertexShader,
            fragmentShader: silkFragmentShader,
            transparent: true,
            depthWrite: false,
            uniforms: {
              uTime: { value: 2 },
              uVelocity: { value: 0 },
              uStageProgress: { value: 0 },
              uPointer: { value: new THREE.Vector2(0, 0) },
              uSubjectX: { value: initialSubject },
              uTeal: { value: teal },
              uWarm: { value: warm },
            },
          });
          const silkMesh = new THREE.Mesh(silkGeometry, silkMaterial);

          // Layer 2: Luminous teal/orange motes clear of speaker
          const count = compact ? HERO_MOTES.countCompact : HERO_MOTES.count;
          const positions = new Float32Array(count * 3);
          const seeds = new Float32Array(count);
          for (let i = 0; i < count; i += 1) {
            positions[i * 3] = Math.random() * 2 - 1;
            positions[i * 3 + 1] = Math.random() * 2.2 - 1.1;
            seeds[i] = Math.random();
          }
          const geometry = new THREE.BufferGeometry();
          geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
          geometry.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 1));
          const material = new THREE.ShaderMaterial({
            vertexShader: moteVertexShader,
            fragmentShader: moteFragmentShader,
            transparent: true,
            depthWrite: false,
            uniforms: {
              uTime: { value: 4 },
              uVelocity: { value: 0 },
              uStageProgress: { value: 0 },
              uPixelRatio: { value: pixelRatio },
              uSubjectX: { value: initialSubject },
              uTeal: { value: teal },
              uWarm: { value: warm },
            },
          });
          const motes = new THREE.Points(geometry, material);

          const scene = new THREE.Scene();
          scene.add(silkMesh);
          scene.add(motes);
          const camera = new THREE.Camera();

          const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
          let running = false;
          const draw = () => {
            motes.position.set(
              pointer.x * HERO_MOTES.pointerReach,
              -pointer.y * HERO_MOTES.pointerReach,
              0,
            );
            renderer.render(scene, camera);
          };
          const resize = () => {
            const { clientWidth: w, clientHeight: h } = el;
            if (!w || !h) return;
            renderer.setSize(w, h, false);
            const sx = subjectX();
            silkMaterial.uniforms.uSubjectX.value = sx;
            material.uniforms.uSubjectX.value = sx;
            if (!running) draw();
          };
          const frame = (time: number) => {
            const tSec = time / 1000;
            silkMaterial.uniforms.uTime.value = 2 + tSec;
            silkMaterial.uniforms.uVelocity.value = scrollTelemetry.velocity;
            silkMaterial.uniforms.uStageProgress.value = scrollTelemetry.stageProgress;
            material.uniforms.uTime.value = 4 + tSec;
            material.uniforms.uVelocity.value = scrollTelemetry.velocity;
            material.uniforms.uStageProgress.value = scrollTelemetry.stageProgress;

            pointer.x += (pointer.tx - pointer.x) * HERO_MOTES.pointerDamping;
            pointer.y += (pointer.ty - pointer.y) * HERO_MOTES.pointerDamping;
            silkMaterial.uniforms.uPointer.value.set(pointer.x, pointer.y);
            draw();
          };
          const onPointer = (event: PointerEvent) => {
            pointer.tx = (event.clientX / window.innerWidth) * 2 - 1;
            pointer.ty = (event.clientY / window.innerHeight) * 2 - 1;
          };

          const resizer = new ResizeObserver(resize);
          resizer.observe(el);
          resize();
          const visibility = new IntersectionObserver(([entry]) => {
            running = Boolean(entry?.isIntersecting);
            renderer.setAnimationLoop(running ? frame : null);
          });
          if (!reduced) {
            visibility.observe(el);
            window.addEventListener("pointermove", onPointer, { passive: true });
          }
          el.dataset.state = "ready";

          teardown = () => {
            renderer.setAnimationLoop(null);
            visibility.disconnect();
            resizer.disconnect();
            window.removeEventListener("pointermove", onPointer);
            silkGeometry.dispose();
            silkMaterial.dispose();
            geometry.dispose();
            material.dispose();
            renderer.dispose();
            renderer.forceContextLoss();
            renderer.domElement.remove();
            delete el.dataset.state;
          };
        })
        .catch(() => {
          // Three.js failed to load: the video and scrims carry the hero on their own.
        });
    };

    // Wait for the page (and its LCP poster) to load, then for an idle moment.
    let idle = 0;
    const schedule = () => {
      idle = window.requestIdleCallback
        ? window.requestIdleCallback(start, { timeout: 2000 })
        : window.setTimeout(start, 600);
    };
    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });

    return () => {
      cancelled = true;
      window.removeEventListener("load", schedule);
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle);
      window.clearTimeout(idle);
      teardown();
    };
  }, []);

  return (
    <div
      ref={host}
      aria-hidden="true"
      className="absolute inset-0 opacity-0 transition-opacity duration-700 data-[state=ready]:opacity-100 [&>canvas]:block [&>canvas]:h-full [&>canvas]:w-full"
    />
  );
}
