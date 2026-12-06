/**
 * Zero-dependency WebGL1 shader for the luminous obsidian-glass Melinda AI orb.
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
  // Sphere fills 84% of the square canvas so outer atmospheric bloom never clips.
  vec2 p = vUv / 0.84;
  float r2 = dot(p, p);
  float r = sqrt(r2);

  // Subtle ambient outer glow hugging the sphere edge (stronger top-cyan & flanks).
  float outerDist = max(0.0, r - 1.0);
  float outerGlow = exp(-outerDist * 13.0) * smoothstep(1.19, 0.99, r);
  float outerLeftWarm = smoothstep(-0.1, -0.95, p.x) * exp(-abs(p.y + 0.04) * 5.2);
  float outerRightWarm = smoothstep(0.15, 0.95, p.x) * exp(-abs(p.y + 0.08) * 5.5);
  float outerTopCool = smoothstep(0.1, 0.95, p.y);
  vec3 outerCol =
    vec3(0.24, 0.52, 0.92) * outerGlow * (0.16 + 0.24 * outerTopCool) +
    vec3(1.0, 0.46, 0.12) * outerGlow * (0.48 * outerLeftWarm + 0.34 * outerRightWarm);

  if (r >= 1.0) {
    float alphaOut = clamp(max(outerCol.r, max(outerCol.g, outerCol.b)) * 1.45, 0.0, 0.82);
    gl_FragColor = vec4(outerCol, alphaOut);
    return;
  }

  float z = sqrt(max(0.0, 1.0 - r2));
  vec3 N = normalize(vec3(p, z));

  // Gentle organic cursor parallax on light reflections & plasma horizon.
  vec2 ptr = clamp(uPointer, vec2(-1.0), vec2(1.0));
  float t = uTime;

  // Deep obsidian glass body with faint midnight depth.
  vec3 col = vec3(0.008, 0.011, 0.018);

  // Sweeping equatorial plasma wave (dips slightly in center, lifts on left/right flanks).
  float sway = sin(p.x * 2.15 + t * 0.78) * 0.032 + sin(p.x * 3.7 - t * 1.12) * 0.014;
  float baseCurve = -0.17 + 0.21 * pow(abs(p.x + 0.04), 1.85) - 0.03 * p.x;
  float waveY = baseCurve + sway + ptr.y * 0.045 - ptr.x * p.x * 0.025;
  float dy = p.y - waveY;

  // Crisp luminous wave filament + asymmetric volumetric bloom (brighter upward on flanks).
  float coreLine = exp(-pow(dy / 0.042, 2.0));
  float softRibbon = exp(-pow((dy - 0.025) / 0.145, 2.0));
  float upwardPlume = smoothstep(-0.08, 0.18, dy) * exp(-pow((dy - 0.09) / 0.21, 2.0));
  float lowerScatter = smoothstep(0.08, -0.26, dy) * exp(-pow((dy + 0.14) / 0.25, 2.0));

  // Color choreography matching reference & RSIA Melinda palette:
  // Fiery warm sunset orange on left & right horizon flanks -> electric azure/teal sweep across center.
  float leftHeat = smoothstep(-0.22, -0.84, p.x - ptr.x * 0.06);
  float rightHeat = smoothstep(0.38, 0.90, p.x - ptr.x * 0.06);
  float heatMask = clamp(leftHeat * 1.05 + rightHeat * 0.92, 0.0, 1.0);

  vec3 electricCyan = vec3(0.18, 0.62, 1.0);
  vec3 melindaTeal = vec3(0.06, 0.72, 0.74);
  vec3 centerHue = mix(electricCyan, melindaTeal, 0.26 + 0.14 * sin(t * 0.55 + p.x));
  vec3 warmOrange = vec3(1.0, 0.45, 0.10);
  vec3 warmGold = vec3(1.0, 0.78, 0.34);

  vec3 ribbonTint = mix(centerHue, warmOrange, heatMask);
  vec3 hotCore = mix(vec3(0.84, 0.95, 1.0), vec3(1.0, 0.95, 0.80), heatMask * 0.85);

  // Build fiery volumetric flare especially on left/right edges where light hits the glass wall.
  float edgeBoost = 1.0 + 0.55 * pow(1.0 - z, 1.5);
  col += ribbonTint * softRibbon * 0.88 * edgeBoost;
  col += mix(centerHue * 0.45, warmGold, heatMask) * upwardPlume * (0.28 + 0.78 * heatMask);
  col += centerHue * lowerScatter * 0.42 * (1.0 - heatMask * 0.55);
  col += hotCore * coreLine * (1.02 + 0.22 * edgeBoost);

  // Subtle dark eclipse pocket in upper center so the sphere keeps crisp glossy depth.
  float darkCore = exp(-dot(p - vec2(0.0, 0.16), p - vec2(0.0, 0.16)) * 3.8);
  col *= (1.0 - 0.52 * darkCore);

  // Glossy glass sphere top dome highlight (sky-blue to icy white crescent).
  float fresnel = pow(1.0 - z, 2.55);
  vec3 topLightDir = normalize(vec3(0.08 + ptr.x * 0.18, 0.88 - ptr.y * 0.12, 0.46));
  float specTop = pow(max(0.0, dot(N, topLightDir)), 10.0);
  float topArc = smoothstep(0.10, 0.92, p.y) * smoothstep(0.32, 0.98, r);
  float topCrescent = smoothstep(0.42, 0.96, p.y) * exp(-pow((r - 0.90) / 0.16, 2.0));
  col += vec3(0.62, 0.78, 0.98) * topArc * fresnel * 0.78;
  col += vec3(0.88, 0.95, 1.0) * (topCrescent * 0.58 + specTop * 0.22);

  // Lower internal blue-silver glass refraction crescent.
  float bottomArc = smoothstep(-0.18, -0.94, p.y) * smoothstep(0.36, 0.98, r);
  float bottomPool = smoothstep(-0.22, -0.82, p.y) * exp(-pow((p.x) / 0.62, 2.0)) * (1.0 - smoothstep(0.75, 1.0, r));
  col += vec3(0.42, 0.62, 0.88) * bottomArc * fresnel * 0.62;
  col += vec3(0.32, 0.48, 0.72) * bottomPool * 0.24;

  // Razor-thin specular rim around the glass edge.
  float rimLine = smoothstep(0.93, 0.995, r) * (0.28 + 0.55 * abs(p.y));
  col += vec3(0.72, 0.84, 0.98) * rimLine * 0.55;

  // Soft tone-mapping curve to keep highlights luminous without harsh clipping.
  col = col / (vec3(1.0) + col * 0.28);

  // Anti-aliased sphere mask blended cleanly with subtle outer halo.
  float sphereMask = 1.0 - smoothstep(0.975, 1.0, r);
  vec3 finalCol = mix(outerCol, col, sphereMask);
  float finalAlpha = clamp(max(sphereMask, max(outerCol.r, max(outerCol.g, outerCol.b)) * 1.45), 0.0, 1.0);
  gl_FragColor = vec4(finalCol, finalAlpha);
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
