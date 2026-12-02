"use client";

import { useEffect, useRef } from "react";

const vertexShader = /* glsl */ `
  attribute float aSeed;
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uSubjectX;
  varying float vSeed;
  varying float vAlpha;

  void main() {
    vSeed = aSeed;
    vec3 p = position;
    // Slow upward drift with a gentle sway; each mote wraps back to the bottom.
    p.y = mod(p.y + 1.0 + uTime * (0.018 + aSeed * 0.02), 2.2) - 1.1;
    p.x += sin(uTime * 0.25 + aSeed * 12.0) * 0.035;
    // Keep the speaker's face and body clear: motes fade near her column and at the top and bottom.
    float clearOfSubject = smoothstep(0.16, 0.42, abs(p.x - uSubjectX));
    vAlpha = clearOfSubject * smoothstep(-1.1, -0.6, p.y) * smoothstep(1.1, 0.55, p.y);
    gl_PointSize = (5.0 + aSeed * 11.0) * uPixelRatio;
    gl_Position = vec4(p, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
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

/** Ambient motion parameters for the homepage hero (one place to tune). */
export const HERO_MOTES = {
  count: 120,
  countCompact: 56,
  pointerDamping: 0.045,
  pointerReach: 0.05,
  /** Speaker's column in clip space (-1..1), matching the video framing in HomeHeroMedia. */
  subjectX: { phone: 0.08, tablet: 0.5, desktop: 0.18 },
} as const;

const subjectX = () => {
  if (window.matchMedia("(min-width: 1024px)").matches) return HERO_MOTES.subjectX.desktop;
  if (window.matchMedia("(min-width: 640px)").matches) return HERO_MOTES.subjectX.tablet;
  return HERO_MOTES.subjectX.phone;
};

/**
 * Light layer over the homepage welcome video: a few warm motes of light drifting at the edges,
 * clear of the speaker. Three.js loads only after the page has loaded and the browser is idle, the
 * pixel ratio is capped at 2, the loop stops off screen, and everything is disposed on unmount.
 * With `prefers-reduced-motion: reduce` one still frame is drawn and the pointer is ignored.
 */
export function HomeHeroCanvas() {
  const host = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let cancelled = false;
    let teardown = () => {};
    const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory;
    if ((navigator.hardwareConcurrency ?? 8) <= 2 || (memory !== undefined && memory <= 2)) return;

    const start = () => {
      import("three")
        .then((THREE) => {
          if (cancelled) return;
          let renderer: InstanceType<typeof THREE.WebGLRenderer>;
          try {
            renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false, powerPreference: "low-power" });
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
            vertexShader,
            fragmentShader,
            transparent: true,
            depthWrite: false,
            uniforms: {
              uTime: { value: 4 },
              uPixelRatio: { value: pixelRatio },
              uSubjectX: { value: subjectX() },
              uTeal: { value: token("--primary") },
              uWarm: { value: token("--secondary") },
            },
          });
          const motes = new THREE.Points(geometry, material);
          const scene = new THREE.Scene();
          scene.add(motes);
          const camera = new THREE.Camera();

          const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
          let running = false;
          const draw = () => {
            motes.position.set(pointer.x * HERO_MOTES.pointerReach, -pointer.y * HERO_MOTES.pointerReach, 0);
            renderer.render(scene, camera);
          };
          const resize = () => {
            const { clientWidth: w, clientHeight: h } = el;
            if (!w || !h) return;
            renderer.setSize(w, h, false);
            material.uniforms.uSubjectX.value = subjectX();
            if (!running) draw();
          };
          const frame = (time: number) => {
            material.uniforms.uTime.value = 4 + time / 1000;
            pointer.x += (pointer.tx - pointer.x) * HERO_MOTES.pointerDamping;
            pointer.y += (pointer.ty - pointer.y) * HERO_MOTES.pointerDamping;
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
