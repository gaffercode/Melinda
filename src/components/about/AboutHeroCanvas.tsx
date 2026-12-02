"use client";

import { useEffect, useRef } from "react";
import styles from "./AboutPage.module.css";

const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uPointer;
  varying vec3 vNormalView;
  varying vec2 vUv;
  varying float vHeight;

  float silk(vec2 p, float t) {
    return sin(p.x * 0.55 + t * 0.35) * 0.55
      + sin(p.x * 1.1 - p.y * 0.7 + t * 0.5) * 0.25
      + sin(p.y * 1.6 + p.x * 0.3 - t * 0.42) * 0.18
      + sin((p.x + p.y) * 2.3 + t * 0.6) * 0.05;
  }

  void main() {
    vUv = uv;
    vec3 p = position;
    float lift = uPointer * 0.15 * sin(p.y * 0.8 + uTime * 0.3);
    float e = 0.05;
    float dx = silk(p.xy + vec2(e, 0.0), uTime) - silk(p.xy - vec2(e, 0.0), uTime);
    float dy = silk(p.xy + vec2(0.0, e), uTime) - silk(p.xy - vec2(0.0, e), uTime);
    vHeight = silk(p.xy, uTime) + lift;
    p.z += vHeight;
    vNormalView = normalize(normalMatrix * normalize(vec3(-dx / (2.0 * e), -dy / (2.0 * e), 1.0)));
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  uniform vec3 uMist;
  uniform vec3 uTeal;
  uniform vec3 uDeep;
  varying vec3 vNormalView;
  varying vec2 vUv;
  varying float vHeight;

  void main() {
    vec3 n = normalize(vNormalView);
    if (!gl_FrontFacing) n = -n;
    float diffuse = clamp(dot(n, normalize(vec3(-0.4, 0.8, 0.6))), 0.0, 1.0);
    float rim = pow(1.0 - abs(n.z), 2.0);
    vec3 color = mix(mix(uMist, uTeal, 0.78), uMist, smoothstep(0.3, 1.0, diffuse));
    color = mix(color, uDeep, rim * 0.45);
    color += pow(diffuse, 24.0) * 0.22;
    // Contour lines across the silk: one hairline per height step, antialiased by screen-space width.
    float band = vHeight * 4.0;
    float edge = min(fract(band), 1.0 - fract(band));
    color = mix(color, uDeep, (1.0 - smoothstep(0.0, fwidth(band) * 1.2, edge)) * 0.32);
    float mask = smoothstep(0.0, 0.3, vUv.y) * smoothstep(1.0, 0.62, vUv.y)
      * smoothstep(0.0, 0.18, vUv.x) * smoothstep(1.0, 0.82, vUv.x);
    gl_FragColor = vec4(color, mask * 0.9);
    #include <colorspace_fragment>
  }
`;

/**
 * Hero backdrop for /tentang-kami: a slow translucent silk field in the site's teal tokens
 * (warmth and continuity of care). Three.js is loaded on demand, the pixel ratio is capped at 2,
 * the loop stops while the hero is off screen, and everything is disposed on unmount. With
 * `prefers-reduced-motion: reduce` one still frame is drawn; without WebGL the CSS mist stays.
 */
export function AboutHeroCanvas() {
  const host = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let cancelled = false;
    let teardown = () => {};
    // Skip heavy WebGL backdrop on mobile/tablet and very low-end devices; CSS mist stays crisp.
    if (window.matchMedia("(max-width: 1023px)").matches) return;
    const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory;
    if ((navigator.hardwareConcurrency ?? 8) <= 2 || (memory !== undefined && memory <= 2)) return;

    import("three")
      .then((THREE) => {
        if (cancelled) return;
        let renderer: InstanceType<typeof THREE.WebGLRenderer>;
        try {
          renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
        } catch {
          return;
        }
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const compact = window.matchMedia("(max-width: 767px)").matches;
        const tokens = getComputedStyle(document.documentElement);
        const token = (name: string) => new THREE.Color(tokens.getPropertyValue(name).trim());

        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.setClearColor(0x000000, 0);
        el.appendChild(renderer.domElement);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 50);
        const geometry = new THREE.PlaneGeometry(16, 9, compact ? 96 : 180, compact ? 54 : 100);
        const material = new THREE.ShaderMaterial({
          vertexShader,
          fragmentShader,
          transparent: true,
          depthWrite: false,
          side: THREE.DoubleSide,
          uniforms: {
            uTime: { value: 8 },
            uPointer: { value: 0 },
            uMist: { value: token("--light-blue-10") },
            uTeal: { value: token("--primary") },
            uDeep: { value: token("--primary-dark") },
          },
        });
        const silk = new THREE.Mesh(geometry, material);
        silk.rotation.x = -1.05;
        silk.position.set(compact ? 0.6 : 2.4, compact ? -0.9 : -1.6, 0);
        if (compact) silk.scale.setScalar(0.72);
        scene.add(silk);

        const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
        let running = false;
        let drift = 0;
        const place = () => {
          camera.position.set(pointer.x * 0.45, 1.3 + pointer.y * 0.2 + drift * 0.9, 9);
          camera.lookAt(0, -0.7 - drift * 0.6, 0);
        };
        const resize = () => {
          const { clientWidth: w, clientHeight: h } = el;
          if (!w || !h) return;
          renderer.setSize(w, h, false);
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          if (!running) {
            place();
            renderer.render(scene, camera);
          }
        };

        const frame = (time: number) => {
          material.uniforms.uTime.value = 8 + time / 1000;
          pointer.x += (pointer.tx - pointer.x) * 0.04;
          pointer.y += (pointer.ty - pointer.y) * 0.04;
          material.uniforms.uPointer.value = pointer.x;
          drift = Math.min(1, Math.max(0, window.scrollY / Math.max(el.clientHeight, 1)));
          place();
          renderer.render(scene, camera);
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
        // Three.js failed to load: the CSS mist behind the canvas stays as the backdrop.
      });

    return () => {
      cancelled = true;
      teardown();
    };
  }, []);

  return <div ref={host} aria-hidden="true" className={styles.heroCanvas} />;
}
