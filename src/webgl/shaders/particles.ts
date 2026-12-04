// Instanced soft dots that drift slowly and part around the cursor's point on the z = 0 plane.

export const particlesVertex = /* glsl */ `
attribute float aSeed;
uniform float uTime;
uniform float uSpread;
uniform float uOpacity;
uniform float uScatter;
uniform vec3 uPointer;
varying vec2 vUv;
varying float vAlpha;

void main() {
  vec3 base = (instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz * uSpread;
  base.x += cos(uTime * 0.15 + aSeed * 12.0) * 0.12;
  base.y += sin(uTime * 0.2 + aSeed * 6.2831) * 0.15;
  vec3 away = base - uPointer;
  float dist = length(away);
  base += (away / max(dist, 0.0001)) * uScatter * exp(-dist * dist * 2.5) * 0.6;
  vec4 mv = modelViewMatrix * vec4(base, 1.0);
  mv.xy += position.xy * (0.6 + aSeed);
  gl_Position = projectionMatrix * mv;
  vUv = uv;
  vAlpha = uOpacity * (0.35 + 0.65 * fract(aSeed * 7.31));
}
`;

export const particlesFragment = /* glsl */ `
precision highp float;
uniform vec3 uColor;
varying vec2 vUv;
varying float vAlpha;

void main() {
  float r = length(vUv - 0.5);
  float a = smoothstep(0.5, 0.0, r) * vAlpha;
  if (a < 0.01) discard;
  gl_FragColor = vec4(uColor, a);
  #include <colorspace_fragment>
}
`;
