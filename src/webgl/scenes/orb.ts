import * as THREE from "three";
import { orbFragment, orbVertex } from "../shaders/orb";
import type { FrameState, StageScene } from "./types";

export function createOrb(): StageScene {
  const geometry = new THREE.IcosahedronGeometry(1, 24);
  const material = new THREE.ShaderMaterial({
    vertexShader: orbVertex,
    fragmentShader: orbFragment,
    transparent: true,
    depthWrite: false,
    uniforms: {
      uTime: { value: 0 },
      uVelocity: { value: 0 },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uFresnelPower: { value: 2.4 },
      uHueShift: { value: 0 },
      uVisible: { value: 0 },
      uTint: { value: new THREE.Color("#067577") },
      uGlow: { value: 1.4 },
    },
  });
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(1.5, 0.15, 0);
  const u = material.uniforms;

  return {
    object: mesh,
    update(frame: FrameState) {
      u.uTime.value = frame.time;
      u.uVelocity.value += (frame.velocity - u.uVelocity.value) * 0.1;
      (u.uMouse.value as THREE.Vector2).lerp(frame.pointerUv, 0.06);
      u.uHueShift.value = frame.pose.fluid.hue + frame.pointerUv.x * 0.25;
      u.uVisible.value = frame.pose.orb.visible;
      mesh.visible = frame.pose.orb.visible > 0.01;
      mesh.scale.setScalar(frame.pose.orb.scale);
      mesh.rotation.y = frame.time * 0.08;
      mesh.rotation.x = frame.pointerUv.y * 0.3;
    },
    dispose() {
      geometry.dispose();
      material.dispose();
    },
  };
}
