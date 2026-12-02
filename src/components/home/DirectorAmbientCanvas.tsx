"use client";

import { useEffect, useRef } from "react";
import { scrollTelemetry } from "@/lib/scroll-telemetry";

const vertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  uniform float uTime;
  uniform float uVelocity;
  uniform vec3 uTeal;
  uniform vec3 uAmber;
  varying vec2 vUv;

  void main() {
    vec2 uv = vUv;
    float t = uTime * 0.18;
    float vel = uVelocity * 0.9;

    // Subtle organic contour lines gliding behind the dark editorial quote.
    float field =
      sin(uv.x * 5.2 + t + vel + sin(uv.y * 4.4 - t * 0.6)) * 0.5 +
      cos(uv.y * 6.0 - t * 0.75 + uv.x * 2.2) * 0.5;
    float contour = smoothstep(0.62, 0.98, abs(field));
    float vignette = smoothstep(1.0, 0.15, length((uv - vec2(0.28, 0.5)) * vec2(1.1, 1.35)));

    vec3 color = mix(uTeal, uAmber, smoothstep(0.25, 0.92, uv.x * 0.6 + field * 0.35));
    float alpha = contour * vignette * (0.16 + abs(uVelocity) * 0.08);
    gl_FragColor = vec4(color, alpha);
    #include <colorspace_fragment>
  }
`;

/**
 * Ambient Three.js GLSL contour ribbon for the dark Director Spotlight (`#patientStories`).
 * Lazy-loaded via dynamic `import("three")` only when the section nears the viewport,
 * DPR capped at 2, pauses off screen, skipped on reduced motion, and fully disposed on unmount.
 */
export function DirectorAmbientCanvas() {
  const host = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(max-width: 1023px)").matches) return;
    const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory;
    if ((navigator.hardwareConcurrency ?? 8) <= 2 || (memory !== undefined && memory <= 2)) return;

    let cancelled = false;
    let initialized = false;
    let teardown = () => {};

    const boot = () => {
      if (initialized || cancelled) return;
      initialized = true;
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

          const pixelRatio = Math.min(window.devicePixelRatio, 2);
          renderer.setPixelRatio(pixelRatio);
          renderer.setClearColor(0x000000, 0);
          el.appendChild(renderer.domElement);

          const geometry = new THREE.PlaneGeometry(2, 2);
          const material = new THREE.ShaderMaterial({
            vertexShader,
            fragmentShader,
            transparent: true,
            depthWrite: false,
            uniforms: {
              uTime: { value: 0 },
              uVelocity: { value: 0 },
              uTeal: { value: new THREE.Color("#078d8f") },
              uAmber: { value: new THREE.Color("#f97316") },
            },
          });

          const scene = new THREE.Scene();
          scene.add(new THREE.Mesh(geometry, material));
          const camera = new THREE.Camera();

          let running = false;
          const resize = () => {
            const { clientWidth: w, clientHeight: h } = el;
            if (!w || !h) return;
            renderer.setSize(w, h, false);
            if (!running) renderer.render(scene, camera);
          };

          const frame = (time: number) => {
            material.uniforms.uTime.value = time / 1000;
            material.uniforms.uVelocity.value = scrollTelemetry.velocity;
            renderer.render(scene, camera);
          };

          const resizer = new ResizeObserver(resize);
          resizer.observe(el);
          resize();

          const visibility = new IntersectionObserver(([entry]) => {
            running = Boolean(entry?.isIntersecting);
            renderer.setAnimationLoop(running ? frame : null);
          });
          visibility.observe(el);
          el.dataset.state = "ready";

          teardown = () => {
            renderer.setAnimationLoop(null);
            visibility.disconnect();
            resizer.disconnect();
            geometry.dispose();
            material.dispose();
            renderer.dispose();
            renderer.forceContextLoss();
            renderer.domElement.remove();
            delete el.dataset.state;
          };
        })
        .catch(() => {
          // Graceful fallback to CSS editorial gradients.
        });
    };

    let idle = 0;
    const schedule = () => {
      idle = window.requestIdleCallback
        ? window.requestIdleCallback(boot, { timeout: 2400 })
        : window.setTimeout(boot, 900);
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
      data-director-webgl
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[1] opacity-0 transition-opacity duration-700 data-[state=ready]:opacity-100 [&>canvas]:block [&>canvas]:h-full [&>canvas]:w-full"
    />
  );
}
