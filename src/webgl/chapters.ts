// Camera and uniform poses per scroll chapter. Sections opt in with data-stage-chapter="<name>".

export type ChapterName =
  | "hero"
  | "trust"
  | "track"
  | "darkzone"
  | "stories"
  | "calm"
  | "footer"
  | "about"
  | "units";

type Vec3 = [number, number, number];

export interface ChapterPose {
  camera: Vec3;
  lookAt: Vec3;
  fov: number;
  fluid: { intensity: number; warp: number; hue: number };
  orb: { visible: number; scale: number };
  particles: { spread: number; opacity: number };
}

/** Index order used by the stage to blend between neighbouring chapters. */
export const CHAPTER_ORDER: ChapterName[] = [
  "hero",
  "trust",
  "track",
  "darkzone",
  "stories",
  "calm",
  "footer",
  "about",
  "units",
];

export const CHAPTERS: Record<ChapterName, ChapterPose> = {
  hero: {
    camera: [0, 0, 6],
    lookAt: [0, 0, 0],
    fov: 42,
    fluid: { intensity: 0.85, warp: 0.55, hue: 0 },
    orb: { visible: 0.35, scale: 0.5 },
    particles: { spread: 1, opacity: 0.55 },
  },
  trust: {
    camera: [0.6, -0.2, 5.2],
    lookAt: [0.2, 0, 0],
    fov: 38,
    fluid: { intensity: 0.6, warp: 0.4, hue: 0.08 },
    orb: { visible: 0, scale: 0.45 },
    particles: { spread: 0.55, opacity: 0.8 },
  },
  track: {
    camera: [-1.4, 0.1, 5.6],
    lookAt: [-0.6, 0, 0],
    fov: 46,
    fluid: { intensity: 0.5, warp: 0.7, hue: 0.12 },
    orb: { visible: 0, scale: 0.45 },
    particles: { spread: 1.4, opacity: 0.6 },
  },
  darkzone: {
    camera: [0, 0.3, 4.4],
    lookAt: [0, 0, 0],
    fov: 34,
    fluid: { intensity: 0.25, warp: 0.35, hue: 0.32 },
    orb: { visible: 0.2, scale: 0.62 },
    particles: { spread: 0.8, opacity: 0.9 },
  },
  stories: {
    camera: [1.1, 0, 5.4],
    lookAt: [0.4, 0, 0],
    fov: 40,
    fluid: { intensity: 0.45, warp: 0.5, hue: 0.2 },
    orb: { visible: 0.4, scale: 0.5 },
    particles: { spread: 1.1, opacity: 0.6 },
  },
  calm: {
    camera: [0, -0.4, 6.4],
    lookAt: [0, -0.2, 0],
    fov: 44,
    fluid: { intensity: 0.4, warp: 0.25, hue: 0.05 },
    orb: { visible: 0, scale: 0.4 },
    particles: { spread: 1.6, opacity: 0.35 },
  },
  footer: {
    camera: [0, -1, 7.2],
    lookAt: [0, -0.6, 0],
    fov: 50,
    fluid: { intensity: 0.7, warp: 0.2, hue: 0 },
    orb: { visible: 0, scale: 0.4 },
    particles: { spread: 2, opacity: 0.25 },
  },
  about: {
    camera: [-0.5, 0.2, 5.8],
    lookAt: [0, 0.1, 0],
    fov: 40,
    fluid: { intensity: 0.6, warp: 0.45, hue: 0.06 },
    orb: { visible: 0.25, scale: 0.55 },
    particles: { spread: 1.2, opacity: 0.5 },
  },
  units: {
    camera: [0.8, 0.2, 5],
    lookAt: [0.2, 0, 0],
    fov: 38,
    fluid: { intensity: 0.55, warp: 0.6, hue: 0.14 },
    orb: { visible: 0.25, scale: 0.45 },
    particles: { spread: 0.9, opacity: 0.7 },
  },
};

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const lerp3 = (a: Vec3, b: Vec3, t: number): Vec3 => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];

/** Linear blend between two poses; `t` is clamped to 0..1 so overshooting scrub values stay stable. */
export function blendPose(a: ChapterPose, b: ChapterPose, t: number): ChapterPose {
  const k = Math.max(0, Math.min(1, t));
  if (k === 0) return a;
  if (k === 1) return b;
  return {
    camera: lerp3(a.camera, b.camera, k),
    lookAt: lerp3(a.lookAt, b.lookAt, k),
    fov: lerp(a.fov, b.fov, k),
    fluid: {
      intensity: lerp(a.fluid.intensity, b.fluid.intensity, k),
      warp: lerp(a.fluid.warp, b.fluid.warp, k),
      hue: lerp(a.fluid.hue, b.fluid.hue, k),
    },
    orb: { visible: lerp(a.orb.visible, b.orb.visible, k), scale: lerp(a.orb.scale, b.orb.scale, k) },
    particles: {
      spread: lerp(a.particles.spread, b.particles.spread, k),
      opacity: lerp(a.particles.opacity, b.particles.opacity, k),
    },
  };
}

/** Pose for a fractional chapter index (e.g. 2.4 blends "track" 60% with "darkzone" 40%). */
export function poseAt(chapter: number): ChapterPose {
  const max = CHAPTER_ORDER.length - 1;
  const c = Math.max(0, Math.min(max, chapter));
  const i = Math.floor(c);
  const a = CHAPTERS[CHAPTER_ORDER[i]];
  const b = CHAPTERS[CHAPTER_ORDER[Math.min(max, i + 1)]];
  return blendPose(a, b, c - i);
}
