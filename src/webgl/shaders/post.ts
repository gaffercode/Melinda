// Final grade for the full tier: a gentle vignette and a thin animated film grain.

export const vignetteGrainShader = {
  name: "VignetteGrainShader",
  uniforms: {
    tDiffuse: { value: null },
    uTime: { value: 0 },
    uVignette: { value: 0.16 },
    uGrain: { value: 0.03 },
  },
  vertexShader: /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,
  fragmentShader: /* glsl */ `
uniform sampler2D tDiffuse;
uniform float uTime;
uniform float uVignette;
uniform float uGrain;
varying vec2 vUv;

void main() {
  vec4 color = texture2D(tDiffuse, vUv);
  float edge = smoothstep(0.85, 0.25, distance(vUv, vec2(0.5)));
  color.rgb *= mix(1.0 - uVignette, 1.0, edge);
  float grain = fract(sin(dot(vUv * (uTime + 1.0), vec2(12.9898, 78.233))) * 43758.5453);
  color.rgb += (grain - 0.5) * uGrain;
  gl_FragColor = color;
}
`,
};
