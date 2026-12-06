/**
 * Zero-dependency WebGL1 shader for the luminous RSIA Melinda crystal-glass orb
 * tuned for the light website theme (Deep Teal #078d8f/#055f61 + Neon Orange #f97316).
 * Strictly WebGL1 (never WebGL2, never imports Three.js) so the site's main
 * Three.js WebGL2 stage and shader compilation telemetry stay completely isolated.
 */

export const MELINDA_ORB_VERTEX_SHADER = `
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = aPos;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

export const MELINDA_ORB_FRAGMENT_SHADER = `
precision mediump float;

varying vec2 vUv;
uniform float uTime;
uniform vec2 uPointer;

void main() {
  // Sphere fills 82% of the square canvas so soft ambient teal/orange aura never clips.
  vec2 p = vUv / 0.82;
  float r2 = dot(p, p);
  float r = sqrt(r2);

  // Delicate ambient aura hugging the crystal sphere over white/porcelain surfaces.
  float outerDist = max(0.0, r - 1.0);
  float outerGlow = exp(-outerDist * 11.5) * smoothstep(1.22, 0.99, r);
  float outerLeftWarm = smoothstep(-0.08, -0.95, p.x) * exp(-abs(p.y + 0.04) * 4.8);
  float outerRightWarm = smoothstep(0.14, 0.95, p.x) * exp(-abs(p.y + 0.07) * 5.0);
  float outerTeal = 0.55 + 0.45 * smoothstep(-0.2, 0.9, p.y);
  vec3 auraCol =
    vec3(0.03, 0.55, 0.56) * outerGlow * 0.34 * outerTeal +
    vec3(0.98, 0.45, 0.09) * outerGlow * (0.42 * outerLeftWarm + 0.30 * outerRightWarm);

  if (r >= 1.0) {
    float auraAlpha = clamp(outerGlow * (0.28 + 0.32 * max(outerLeftWarm, outerRightWarm)), 0.0, 0.52);
    // Premultiplied alpha output for crisp, halo-free compositing on light #ffffff backgrounds.
    gl_FragColor = vec4(auraCol * auraAlpha, auraAlpha);
    return;
  }

  float z = sqrt(max(0.0, 1.0 - r2));
  vec3 N = normalize(vec3(p, z));

  vec2 ptr = clamp(uPointer, vec2(-1.0), vec2(1.0));
  float t = uTime;

  // Deep RSIA Melinda jewel-teal crystal body (rich #032d30 -> #055f61 depth, zero harsh black).
  float depthShade = smoothstep(0.0, 1.0, z);
  vec3 deepTealCore = mix(vec3(0.024, 0.34, 0.36), vec3(0.012, 0.14, 0.16), depthShade);
  vec3 col = deepTealCore;

  // Sweeping equatorial energy wave (dips softly in center, lifts on left/right flanks).
  float sway = sin(p.x * 2.15 + t * 0.78) * 0.032 + sin(p.x * 3.7 - t * 1.12) * 0.014;
  float baseCurve = -0.15 + 0.21 * pow(abs(p.x + 0.04), 1.85) - 0.03 * p.x;
  float waveY = baseCurve + sway + ptr.y * 0.045 - ptr.x * p.x * 0.025;
  float dy = p.y - waveY;

  float coreLine = exp(-pow(dy / 0.044, 2.0));
  float softRibbon = exp(-pow((dy - 0.022) / 0.155, 2.0));
  float upwardPlume = smoothstep(-0.08, 0.20, dy) * exp(-pow((dy - 0.09) / 0.22, 2.0));
  float lowerScatter = smoothstep(0.08, -0.28, dy) * exp(-pow((dy + 0.14) / 0.26, 2.0));

  // RSIA Melinda signature palette: Neon Orange (#f97316) flanks -> luminous Deep Teal/Aqua (#078d8f/#5eead4) sweep.
  float leftHeat = smoothstep(-0.20, -0.84, p.x - ptr.x * 0.06);
  float rightHeat = smoothstep(0.36, 0.90, p.x - ptr.x * 0.06);
  float heatMask = clamp(leftHeat * 1.08 + rightHeat * 0.94, 0.0, 1.0);

  vec3 melindaTeal = vec3(0.03, 0.56, 0.57);
  vec3 melindaAqua = vec3(0.24, 0.86, 0.82);
  vec3 centerHue = mix(melindaTeal, melindaAqua, 0.48 + 0.14 * sin(t * 0.55 + p.x));
  vec3 neonOrange = vec3(0.98, 0.45, 0.09);
  vec3 warmAmber = vec3(1.0, 0.76, 0.36);

  vec3 ribbonTint = mix(centerHue, neonOrange, heatMask);
  vec3 hotCore = mix(vec3(0.86, 0.99, 0.98), vec3(1.0, 0.95, 0.82), heatMask * 0.85);

  float edgeBoost = 1.0 + 0.52 * pow(1.0 - z, 1.45);
  col += ribbonTint * softRibbon * 0.94 * edgeBoost;
  col += mix(melindaAqua * 0.45, warmAmber, heatMask) * upwardPlume * (0.28 + 0.80 * heatMask);
  col += melindaAqua * lowerScatter * 0.46 * (1.0 - heatMask * 0.45);
  col += hotCore * coreLine * (1.06 + 0.20 * edgeBoost);

  // Deepen upper-middle crystal cavity slightly so the glass dome specular reads razor-sharp.
  float darkCore = exp(-dot(p - vec2(0.0, 0.18), p - vec2(0.0, 0.18)) * 3.6);
  col *= (1.0 - 0.42 * darkCore);

  // Glossy icy-mint glass top dome reflection.
  float fresnel = pow(1.0 - z, 2.35);
  vec3 topLightDir = normalize(vec3(0.08 + ptr.x * 0.18, 0.88 - ptr.y * 0.12, 0.46));
  float specTop = pow(max(0.0, dot(N, topLightDir)), 9.0);
  float topArc = smoothstep(0.08, 0.92, p.y) * smoothstep(0.30, 0.98, r);
  float topCrescent = smoothstep(0.42, 0.96, p.y) * exp(-pow((r - 0.90) / 0.16, 2.0));
  col += vec3(0.70, 0.96, 0.95) * topArc * fresnel * 0.88;
  col += vec3(0.95, 1.0, 1.0) * (topCrescent * 0.68 + specTop * 0.28);

  // Lower internal aqua-pearl glass refraction crescent.
  float bottomArc = smoothstep(-0.16, -0.94, p.y) * smoothstep(0.34, 0.98, r);
  float bottomPool = smoothstep(-0.22, -0.82, p.y) * exp(-pow(p.x / 0.62, 2.0)) * (1.0 - smoothstep(0.75, 1.0, r));
  col += vec3(0.55, 0.90, 0.89) * bottomArc * fresnel * 0.72;
  col += vec3(0.28, 0.72, 0.73) * bottomPool * 0.30;

  // Delicate pearl-teal glass rim.
  float rimLine = smoothstep(0.92, 0.995, r) * (0.32 + 0.56 * abs(p.y));
  col += vec3(0.84, 0.97, 0.97) * rimLine * 0.62;

  // Soft tone mapping to keep highlights luminous and silky.
  col = col / (vec3(1.0) + col * 0.26);

  float sphereMask = 1.0 - smoothstep(0.972, 1.0, r);
  float auraAlpha = clamp(outerGlow * (0.28 + 0.32 * max(outerLeftWarm, outerRightWarm)), 0.0, 0.52);
  float finalAlpha = mix(auraAlpha, 1.0, sphereMask);
  vec3 finalPremul = mix(auraCol * auraAlpha, col, sphereMask);
  gl_FragColor = vec4(clamp(finalPremul, 0.0, 1.0), clamp(finalAlpha, 0.0, 1.0));
}
`;

export interface MelindaOrbController {
  setPointer(x: number, y: number): void;
  setActive(active: boolean): void;
  dispose(): void;
}

function compileOrbShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string,
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export function mountMelindaOrbWebGL(
  canvas: HTMLCanvasElement,
  options: { reducedMotion: boolean; dpr: number },
): MelindaOrbController | null {
  const gl = canvas.getContext("webgl", {
    alpha: true,
    premultipliedAlpha: true,
    antialias: true,
    depth: false,
    stencil: false,
    powerPreference: "low-power",
    preserveDrawingBuffer: false,
  });
  if (!gl) return null;

  const vert = compileOrbShader(gl, gl.VERTEX_SHADER, MELINDA_ORB_VERTEX_SHADER);
  const frag = compileOrbShader(gl, gl.FRAGMENT_SHADER, MELINDA_ORB_FRAGMENT_SHADER);
  if (!vert || !frag) {
    if (vert) gl.deleteShader(vert);
    if (frag) gl.deleteShader(frag);
    return null;
  }

  const program = gl.createProgram();
  if (!program) {
    gl.deleteShader(vert);
    gl.deleteShader(frag);
    return null;
  }
  gl.attachShader(program, vert);
  gl.attachShader(program, frag);
  gl.linkProgram(program);
  gl.deleteShader(vert);
  gl.deleteShader(frag);

  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }

  const buffer = gl.createBuffer();
  if (!buffer) {
    gl.deleteProgram(program);
    return null;
  }

  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
    gl.STATIC_DRAW,
  );

  // biome-ignore lint/correctness/useHookAtTopLevel: WebGL API method, not a React hook
  gl.useProgram(program);
  const aPos = gl.getAttribLocation(program, "aPos");
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);
  const uTime = gl.getUniformLocation(program, "uTime");
  const uPointer = gl.getUniformLocation(program, "uPointer");

  let disposed = false;
  let active = true;
  let rafId = 0;
  let lastFrameMs = 0;
  let simTime = 0.6;
  let targetX = 0;
  let targetY = 0;
  let curX = 0;
  let curY = 0;

  const syncSize = () => {
    const rect = canvas.getBoundingClientRect();
    const cssSize = Math.max(120, Math.round(rect.width || 168));
    const px = Math.round(cssSize * Math.min(2, Math.max(1, options.dpr)));
    if (canvas.width !== px || canvas.height !== px) {
      canvas.width = px;
      canvas.height = px;
    }
    gl.viewport(0, 0, canvas.width, canvas.height);
  };

  const renderFrame = (timeValue: number) => {
    if (disposed || gl.isContextLost()) return;
    syncSize();
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform1f(uTime, timeValue);
    gl.uniform2f(uPointer, curX, curY);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };

  const stopLoop = () => {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
  };

  const tick = (now: number) => {
    if (disposed || !active) {
      rafId = 0;
      return;
    }
    const dt = lastFrameMs ? Math.min(0.05, (now - lastFrameMs) / 1000) : 0.016;
    lastFrameMs = now;
    simTime += dt;
    const ease = 1 - Math.exp(-7.5 * dt);
    curX += (targetX - curX) * ease;
    curY += (targetY - curY) * ease;
    renderFrame(simTime);
    rafId = requestAnimationFrame(tick);
  };

  const startLoop = () => {
    if (disposed || !active || rafId) return;
    if (options.reducedMotion) {
      renderFrame(0.6);
      return;
    }
    lastFrameMs = 0;
    rafId = requestAnimationFrame(tick);
  };

  const onVisibility = () => {
    if (document.hidden) {
      stopLoop();
    } else if (active) {
      startLoop();
    }
  };
  document.addEventListener("visibilitychange", onVisibility);

  renderFrame(simTime);
  if (!options.reducedMotion) {
    startLoop();
  }

  return {
    setPointer(x: number, y: number) {
      targetX = Math.max(-1, Math.min(1, x));
      targetY = Math.max(-1, Math.min(1, y));
    },
    setActive(nextActive: boolean) {
      active = nextActive;
      if (!active) {
        stopLoop();
      } else {
        startLoop();
      }
    },
    dispose() {
      if (disposed) return;
      disposed = true;
      stopLoop();
      document.removeEventListener("visibilitychange", onVisibility);
      try {
        gl.deleteBuffer(buffer);
        gl.deleteProgram(program);
        gl.getExtension("WEBGL_lose_context")?.loseContext();
      } catch {
        // Ignore teardown errors if the browser already reclaimed the context.
      }
    },
  };
}
