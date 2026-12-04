import * as THREE from "three";
import { fluidFragment, fluidVertex } from "../shaders/fluid";
import type { FrameState, StageScene } from "./types";

// Brand tokens from globals.css: --primary, --light-blue-10, --secondary, --page-background-1.
const PRIMARY = "#078d8f";
const PRIMARY_SOFT = "#e6f5f6";
const SECONDARY = "#f97316";
const SURFACE = "#f7fafb";

export function createFluid(opts: { octaves: number }): StageScene {
  const geometry = new THREE.PlaneGeometry(2, 2);
  const material = new THREE.ShaderMaterial({
    vertexShader: fluidVertex,
    fragmentShader: fluidFragment,
    defines: { OCTAVES: opts.octaves },
    depthWrite: false,
    depthTest: false,
    uniforms: {
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uScrollVelocity: { value: 0 },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uChapter: { value: 0 },
      uIntensity: { value: 0.8 },
      uWarp: { value: 0.5 },
      uHue: { value: 0 },
      uColorA: { value: new THREE.Color(PRIMARY) },
      uColorB: { value: new THREE.Color(PRIMARY_SOFT) },
      uColorC: { value: new THREE.Color(SECONDARY) },
      uBase: { value: new THREE.Color(SURFACE) },
      uResolution: { value: new THREE.Vector2(1, 1) },
    },
  });
  const mesh = new THREE.Mesh(geometry, material);
  mesh.frustumCulled = false;
  mesh.renderOrder = -1;
  const u = material.uniforms;

  return {
    object: mesh,
    update(frame: FrameState) {
      u.uTime.value = frame.time;
      u.uScroll.value = frame.progress;
      u.uScrollVelocity.value += (frame.velocity - u.uScrollVelocity.value) * 0.08;
      (u.uMouse.value as THREE.Vector2).lerp(frame.pointerUv, 0.08);
      u.uChapter.value = frame.chapter;
      u.uIntensity.value = frame.pose.fluid.intensity;
      u.uWarp.value = frame.pose.fluid.warp;
      u.uHue.value = frame.pose.fluid.hue;
    },
    resize(width: number, height: number) {
      (u.uResolution.value as THREE.Vector2).set(width, height);
    },
    dispose() {
      geometry.dispose();
      material.dispose();
    },
  };
}
