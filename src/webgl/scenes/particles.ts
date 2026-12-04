import * as THREE from "three";
import { particlesFragment, particlesVertex } from "../shaders/particles";
import type { FrameState, StageScene } from "./types";

/** One draw call for every dot: positions live in instance matrices, motion in the vertex shader. */
export function createParticles(count: number): StageScene {
  const geometry = new THREE.PlaneGeometry(0.035, 0.035);
  const seeds = new Float32Array(count);
  const material = new THREE.ShaderMaterial({
    vertexShader: particlesVertex,
    fragmentShader: particlesFragment,
    transparent: true,
    depthWrite: false,
    uniforms: {
      uTime: { value: 0 },
      uSpread: { value: 1 },
      uOpacity: { value: 0.5 },
      uScatter: { value: 1 },
      uPointer: { value: new THREE.Vector3(99, 99, 0) },
      uColor: { value: new THREE.Color("#067577") },
    },
  });
  const mesh = new THREE.InstancedMesh(geometry, material, count);
  const matrix = new THREE.Matrix4();
  for (let i = 0; i < count; i++) {
    // Deterministic spread (golden-angle spiral in a slab) so every visit looks the same.
    const a = i * 2.39996;
    const r = 0.6 + Math.sqrt(i / count) * 3.6;
    matrix.setPosition(Math.cos(a) * r * 1.4, Math.sin(a) * r * 0.75, ((i * 0.618) % 1) * -3 + 0.8);
    mesh.setMatrixAt(i, matrix);
    seeds[i] = (i * 0.754877) % 1;
  }
  geometry.setAttribute("aSeed", new THREE.InstancedBufferAttribute(seeds, 1));
  mesh.instanceMatrix.needsUpdate = true;
  mesh.frustumCulled = false;
  const u = material.uniforms;

  return {
    object: mesh,
    update(frame: FrameState) {
      u.uTime.value = frame.time;
      u.uSpread.value += (frame.pose.particles.spread - u.uSpread.value) * 0.05;
      u.uOpacity.value = frame.pose.particles.opacity;
      (u.uPointer.value as THREE.Vector3).lerp(frame.pointerWorld, 0.12);
    },
    dispose() {
      geometry.dispose();
      material.dispose();
      mesh.dispose();
    },
  };
}
