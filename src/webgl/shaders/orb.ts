// Iridescent orb: wave displacement that swells with scroll speed, fresnel rim and a
// thin-film hue shift that follows the cursor.

export const orbVertex = /* glsl */ `
uniform float uTime;
uniform float uVelocity;
uniform vec2 uMouse;
varying vec3 vViewNormal;
varying vec3 vViewPos;
varying float vDisplace;

void main() {
  vec3 p = position;
  float speed = 1.0 + abs(uVelocity) * 2.5;
  float d = sin(p.x * 3.1 + uTime * 0.7) * sin(p.y * 2.7 + uTime * 0.9) * sin(p.z * 3.4 + uTime * 0.6);
  d += 0.35 * sin(dot(p.xy, uMouse * 2.0 - 1.0) * 4.0 + uTime);
  d *= 0.09 * speed;
  p += normal * d;
  vDisplace = d;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  vViewPos = mv.xyz;
  vViewNormal = normalize(normalMatrix * normal);
  gl_Position = projectionMatrix * mv;
}
`;

export const orbFragment = /* glsl */ `
precision highp float;
uniform float uTime;
uniform float uFresnelPower;
uniform float uHueShift;
uniform float uVelocity;
uniform float uVisible;
uniform vec3 uTint;
uniform float uGlow;
varying vec3 vViewNormal;
varying vec3 vViewPos;
varying float vDisplace;

void main() {
  vec3 viewDir = normalize(-vViewPos);
  float fresnel = pow(1.0 - max(dot(normalize(vViewNormal), viewDir), 0.0), uFresnelPower);
  float film = fresnel * 1.8 + vDisplace * 4.0 + uHueShift + uTime * 0.02;
  vec3 iridescent = 0.5 + 0.5 * cos(6.28318 * (vec3(0.0, 0.33, 0.67) + film));
  vec3 col = mix(uTint, iridescent, 0.55 * fresnel + 0.15);
  float alpha = (fresnel * 0.85 + 0.06) * uVisible;
  // HDR rim: only this exceeds the bloom threshold on the light page.
  gl_FragColor = vec4(col * (1.0 + uGlow * fresnel), alpha);
  #include <colorspace_fragment>
}
`;
