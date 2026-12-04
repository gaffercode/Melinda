// Full-screen organic fluid: fbm domain warp tinted with the brand palette, warped by scroll
// speed and lit by a soft glow under the cursor. Draws in clip space, so the camera never moves it.

export const fluidVertex = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.999, 1.0);
}
`;

export const fluidFragment = /* glsl */ `
precision highp float;
uniform float uTime;
uniform float uScroll;
uniform float uScrollVelocity;
uniform vec2 uMouse;
uniform float uChapter;
uniform float uIntensity;
uniform float uWarp;
uniform float uHue;
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform vec3 uColorC;
uniform vec3 uBase;
uniform vec2 uResolution;
varying vec2 vUv;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < OCTAVES; i++) {
    v += a * noise(p);
    p = rot * p * 2.02;
    a *= 0.5;
  }
  return v;
}

void main() {
  float aspect = uResolution.x / max(uResolution.y, 1.0);
  vec2 p = vec2(vUv.x * aspect, vUv.y);
  float t = uTime * 0.035 + uScroll * 1.4 + uChapter * 0.15;

  vec2 q = vec2(fbm(p * 1.3 + t), fbm(p * 1.3 + vec2(5.2, 1.3) - t));
  vec2 r = vec2(
    fbm(p * 1.5 + 4.0 * q * uWarp + vec2(1.7, 9.2) + 0.6 * t + uScrollVelocity * 0.5),
    fbm(p * 1.5 + 4.0 * q * uWarp + vec2(8.3, 2.8) - 0.5 * t)
  );
  float f = fbm(p * 1.1 + 3.2 * r);

  vec2 m = vec2(uMouse.x * aspect, uMouse.y);
  float glow = exp(-7.0 * distance(p, m));

  vec3 col = mix(uColorB, uColorA, clamp(pow(f, 1.4) * 1.9 - 0.15, 0.0, 1.0));
  col = mix(col, uColorC, clamp(length(r) * 0.42 + uHue, 0.0, 1.0) * 0.35);
  col += glow * 0.16 * uColorA;

  // Capped at 0.24: the background stays near luminance 0.77, so #525c73 body text keeps AA
  // contrast (about 5.5:1) on every transparent stage window.
  vec3 outColor = mix(uBase, col, clamp(uIntensity * (0.35 + 0.65 * f) + glow * 0.12, 0.0, 0.24));
  gl_FragColor = vec4(outColor, 1.0);
  #include <colorspace_fragment>
}
`;
