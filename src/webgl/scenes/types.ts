import type * as THREE from "three";
import type { ChapterPose } from "../chapters";

/** Per-frame input every scene receives from the engine. */
export interface FrameState {
  time: number;
  /** Normalised scroll velocity (-1..1). */
  velocity: number;
  /** Document scroll progress (0..1). */
  progress: number;
  /** Fractional chapter index. */
  chapter: number;
  /** Pointer in 0..1 UV space (y up). */
  pointerUv: THREE.Vector2;
  /** Pointer projected onto the z = 0 plane in world space. */
  pointerWorld: THREE.Vector3;
  pose: ChapterPose;
}

export interface StageScene {
  object: THREE.Object3D;
  update(frame: FrameState): void;
  resize?(width: number, height: number): void;
  dispose(): void;
}
