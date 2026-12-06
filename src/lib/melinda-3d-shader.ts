export const MELINDA_3D_ASSETS = {
  cutout: "/media/brand/melinda-3d-cutout.webp",
  depth: "/media/brand/melinda-3d-depth.webp",
  blink: "/media/brand/melinda-3d-blink.webp",
  width: 512,
  height: 608,
} as const;

export interface PortraitMotionCapabilities {
  reducedMotion: boolean;
  saveData: boolean;
  webgl: boolean;
  pathname: string;
  width: number;
  cores: number;
  devicePixelRatio: number;
}

export interface PortraitRuntimePlan {
  mode: "webgl" | "fallback";
  animate: boolean;
  dpr: number;
  idleFps: number;
  activeFps: number;
}

const CALM_ROUTE_PREFIXES = ["/rujukan-cepat"] as const;

export function isCalmPortraitRoute(pathname: string): boolean {
  const normalized = pathname.trim().toLowerCase().replace(/\/+$/, "") || "/";
  return CALM_ROUTE_PREFIXES.some(
    (prefix) => normalized === prefix || normalized.startsWith(`${prefix}/`),
  );
}

export function resolvePortraitRuntimePlan(caps: PortraitMotionCapabilities): PortraitRuntimePlan {
  if (
    caps.reducedMotion ||
    caps.saveData ||
    !caps.webgl ||
    isCalmPortraitRoute(caps.pathname)
  ) {
    return {
      mode: "fallback",
      animate: false,
      dpr: 1,
      idleFps: 30,
      activeFps: 60,
    };
  }

  const constrained = caps.width <= 1023 || caps.cores <= 4;
  const dpr = constrained ? 1 : Math.min(Math.max(caps.devicePixelRatio || 1, 1), 2);

  return {
    mode: "webgl",
    animate: true,
    dpr,
    idleFps: 30,
    activeFps: 60,
  };
}

function singleBlinkPulse(dt: number): number {
  if (dt <= 0) return 0;
  // Asymmetric biological blink: 75ms fast close, 35ms full hold, 145ms soft open = 255ms total
  const closeEnd = 0.075;
  const holdEnd = 0.11;
  const openEnd = 0.255;

  if (dt < closeEnd) {
    const t = dt / closeEnd;
    return t * t * (3 - 2 * t);
  }
  if (dt <= holdEnd) {
    return 1;
  }
  if (dt < openEnd) {
    const t = (dt - holdEnd) / (openEnd - holdEnd);
    const easeOut = 1 - (1 - t) * (1 - t);
    return 1 - easeOut;
  }
  return 0;
}

export function computeBlinkWeight(
  elapsedSec: number,
  nextBlinkAt: number,
  isDoubleBlink: boolean,
): { blink: number; finished: boolean } {
  const dt = elapsedSec - nextBlinkAt;
  if (dt < 0) return { blink: 0, finished: false };

  const first = singleBlinkPulse(dt);
  if (!isDoubleBlink) {
    return { blink: first, finished: dt >= 0.26 };
  }

  const secondOffset = 0.31;
  const second = singleBlinkPulse(dt - secondOffset);
  return {
    blink: Math.max(first, second),
    finished: dt >= secondOffset + 0.26,
  };
}

/**
 * Smooth physiological respiratory wave (~4.2s cycle) strictly bounded in [-1, 1].
 */
export function computeBreathPhase(elapsedSec: number): number {
  const omega = (Math.PI * 2) / 4.2;
  const raw = Math.sin(elapsedSec * omega) * 0.85 + Math.sin(elapsedSec * omega * 2 - 0.8) * 0.15;
  return Math.max(-1, Math.min(1, raw));
}

/**
 * Frame-rate-independent exponential spring damping without overshoot on frame spikes.
 */
export function dampLookTarget(
  current: { x: number; y: number },
  target: { x: number; y: number },
  dtSec: number,
  speed = 6.5,
): { x: number; y: number } {
  const clampedDt = Math.max(0, Math.min(dtSec, 0.1));
  const factor = 1 - Math.exp(-speed * clampedDt);
  return {
    x: current.x + (target.x - current.x) * factor,
    y: current.y + (target.y - current.y) * factor,
  };
}

export function clampTiltDegrees(
  nx: number,
  ny: number,
  maxDeg = 9,
): { rotateX: number; rotateY: number; glareX: number; glareY: number } {
  const cx = Math.max(-1, Math.min(1, nx));
  const cy = Math.max(-1, Math.min(1, ny));
  return {
    rotateX: -cy * maxDeg,
    rotateY: cx * maxDeg,
    glareX: 50 + cx * 38,
    glareY: 50 + cy * 38,
  };
}

export interface MelindaWebGLHandle {
  setTargetLook(x: number, y: number): void;
  setHovered(hovered: boolean): void;
  triggerNod(): void;
  setPaused(paused: boolean): void;
  resize(): void;
  dispose(): void;
}

const VERTEX_SHADER = `
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = vec2(aPos.x * 0.5 + 0.5, 0.5 - aPos.y * 0.5);
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER = `
precision mediump float;

uniform sampler2D uColorTex;
uniform sampler2D uDepthTex;
uniform sampler2D uBlinkTex;
uniform vec2 uLook;
uniform float uBreath;
uniform float uSway;
uniform float uNod;
uniform float uBlink;
uniform float uHover;

varying vec2 vUv;

void main() {
  vec2 uv = vUv;

  // 1. Subtle physiological breathing lift on chest/shoulders + buoyant crown
  float chestMask = smoothstep(0.38, 0.72, uv.y) * (1.0 - smoothstep(0.90, 0.99, uv.y));
  float headMask = 1.0 - smoothstep(0.36, 0.56, uv.y);
  uv.y += uBreath * (0.0046 * chestMask + 0.0024 * headMask);
  uv.x = 0.5 + (uv.x - 0.5) * (1.0 - uBreath * 0.0042 * chestMask);

  // 2. Organic head pivot around neck hinge (0.505, 0.445) for subtle idle sway & hover nod
  vec2 hinge = vec2(0.505, 0.445);
  vec2 rel = uv - hinge;
  float rot = uSway * 0.026 * headMask;
  float c = cos(rot);
  float s = sin(rot);
  vec2 pivoted = vec2(rel.x * c - rel.y * s, rel.x * s + rel.y * c) + hinge;
  pivoted.y -= uNod * 0.011 * headMask;
  uv = pivoted;

  // 3. Two-step depth-map 3D parallax displacement (reduces edge swimming)
  float strength = mix(0.024, 0.036, uHover);
  float d0 = texture2D(uDepthTex, clamp(uv, 0.002, 0.998)).r;
  vec2 midUv = clamp(uv - uLook * (d0 - 0.52) * strength * 0.5, 0.002, 0.998);
  float d1 = texture2D(uDepthTex, midUv).r;
  vec2 pUv = uv - uLook * (d1 - 0.52) * strength;

  if (pUv.x < 0.0 || pUv.x > 1.0 || pUv.y < 0.0 || pUv.y > 1.0) {
    gl_FragColor = vec4(0.0);
    return;
  }

  vec4 base = texture2D(uColorTex, pUv);
  if (base.a < 0.004) {
    gl_FragColor = vec4(0.0);
    return;
  }

  // Un-premultiply for clean lighting & eyelid blending (textures uploaded premultiplied to prevent dark linear-filter halos)
  vec3 rgb = base.rgb / max(base.a, 0.004);

  // Subtle GPU unsharp mask keeps eyes, lashes, and hair crisp at compact widget sizes
  vec2 sharpStep = vec2(1.0 / 512.0, 1.0 / 608.0);
  vec4 sL = texture2D(uColorTex, clamp(pUv - vec2(sharpStep.x, 0.0), 0.0, 1.0));
  vec4 sR = texture2D(uColorTex, clamp(pUv + vec2(sharpStep.x, 0.0), 0.0, 1.0));
  vec4 sU = texture2D(uColorTex, clamp(pUv - vec2(0.0, sharpStep.y), 0.0, 1.0));
  vec4 sD = texture2D(uColorTex, clamp(pUv + vec2(0.0, sharpStep.y), 0.0, 1.0));
  if (sL.a > 0.85 && sR.a > 0.85 && sU.a > 0.85 && sD.a > 0.85) {
    vec3 blur = (
      sL.rgb / sL.a +
      sR.rgb / sR.a +
      sU.rgb / sU.a +
      sD.rgb / sD.a
    ) * 0.25;
    rgb = clamp(rgb + (rgb - blur) * 0.24, 0.0, 1.0);
  }

  // 4. Depth-aligned biological blink sampled at the exact displaced UV
  if (uBlink > 0.001) {
    vec4 lid = texture2D(uBlinkTex, pUv);
    if (lid.a > 0.004) {
      vec3 lidRgb = lid.rgb / max(lid.a, 0.004);
      rgb = mix(rgb, lidRgb, clamp(uBlink * lid.a, 0.0, 1.0));
    }
  }

  // 5. Studio 3D lighting & subtle rim highlight derived from depth gradient
  vec2 eps = vec2(0.008, 0.0067);
  float dR = texture2D(uDepthTex, clamp(pUv + vec2(eps.x, 0.0), 0.0, 1.0)).r;
  float dL = texture2D(uDepthTex, clamp(pUv - vec2(eps.x, 0.0), 0.0, 1.0)).r;
  float dD = texture2D(uDepthTex, clamp(pUv + vec2(0.0, eps.y), 0.0, 1.0)).r;
  float dU = texture2D(uDepthTex, clamp(pUv - vec2(0.0, eps.y), 0.0, 1.0)).r;
  vec3 normal = normalize(vec3((dL - dR) * 2.6, (dU - dD) * 2.6, 0.85));

  vec3 lightDir = normalize(vec3(uLook.x * 0.55 + 0.18, -uLook.y * 0.45 - 0.25, 1.0));
  float ndl = max(dot(normal, lightDir), 0.0);
  float rim = pow(1.0 - max(normal.z, 0.0), 2.2);

  // Subtle volumetric shading + warm pearl-teal hover accent
  rgb *= 0.975 + 0.055 * ndl;
  rgb += vec3(0.76, 0.96, 0.95) * rim * (0.045 + 0.095 * uHover);

  // Premultiplied alpha output for fringe-free compositing over light and dark surfaces
  gl_FragColor = vec4(clamp(rgb, 0.0, 1.0) * base.a, base.a);
}
`;

function compileShader(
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

function loadTextureImage(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.decoding = "async";
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load ${url}`));
    img.src = url;
  });
}

function uploadTexture(
  gl: WebGLRenderingContext,
  unit: number,
  image: HTMLImageElement,
): WebGLTexture | null {
  const tex = gl.createTexture();
  if (!tex) return null;
  gl.activeTexture(gl.TEXTURE0 + unit);
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 1);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
  return tex;
}

export function mountMelindaDepthShader(
  canvas: HTMLCanvasElement,
  options: {
    dpr: number;
    idleFps: number;
    activeFps: number;
    onReady?: () => void;
    onFallback?: () => void;
  },
): MelindaWebGLHandle | null {
  const gl = canvas.getContext("webgl", {
    alpha: true,
    antialias: true,
    depth: false,
    stencil: false,
    premultipliedAlpha: true,
    powerPreference: "low-power",
  });
  if (!gl) {
    options.onFallback?.();
    return null;
  }

  const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
  if (!vs || !fs) {
    if (vs) gl.deleteShader(vs);
    if (fs) gl.deleteShader(fs);
    options.onFallback?.();
    return null;
  }

  const program = gl.createProgram();
  if (!program) {
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    options.onFallback?.();
    return null;
  }
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  gl.deleteShader(vs);
  gl.deleteShader(fs);

  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    options.onFallback?.();
    return null;
  }

  const quadBuffer = gl.createBuffer();
  if (!quadBuffer) {
    gl.deleteProgram(program);
    options.onFallback?.();
    return null;
  }
  gl.bindBuffer(gl.ARRAY_BUFFER, quadBuffer);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
    gl.STATIC_DRAW,
  );

  // biome-ignore lint/correctness/useHookAtTopLevel: WebGL API method, not a React hook
  gl.useProgram(program);
  const posLoc = gl.getAttribLocation(program, "aPos");
  gl.enableVertexAttribArray(posLoc);
  gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

  const uColorTex = gl.getUniformLocation(program, "uColorTex");
  const uDepthTex = gl.getUniformLocation(program, "uDepthTex");
  const uBlinkTex = gl.getUniformLocation(program, "uBlinkTex");
  const uLook = gl.getUniformLocation(program, "uLook");
  const uBreath = gl.getUniformLocation(program, "uBreath");
  const uSway = gl.getUniformLocation(program, "uSway");
  const uNod = gl.getUniformLocation(program, "uNod");
  const uBlink = gl.getUniformLocation(program, "uBlink");
  const uHover = gl.getUniformLocation(program, "uHover");

  gl.uniform1i(uColorTex, 0);
  gl.uniform1i(uDepthTex, 1);
  gl.uniform1i(uBlinkTex, 2);

  let disposed = false;
  let ready = false;
  let paused = false;
  let hovered = false;
  let hoverBlend = 0;
  let rafId = 0;
  let lastDrawMs = 0;
  let startMs = performance.now();
  let lastTickMs = startMs;
  let activeUntilMs = 0;
  let nodStartSec = -10;
  let nextBlinkAt = 2.4;
  let doubleBlink = false;
  let lookCurrent = { x: 0, y: 0 };
  let lookTarget = { x: 0, y: 0 };
  const textures: WebGLTexture[] = [];

  const resize = () => {
    if (disposed) return;
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(1, Math.round(rect.width * options.dpr));
    const h = Math.max(1, Math.round(rect.height * options.dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    gl.viewport(0, 0, canvas.width, canvas.height);
  };

  const renderFrame = (nowMs: number) => {
    if (disposed || !ready) return;

    const isActive = hovered || nowMs < activeUntilMs;
    const targetInterval = 1000 / (isActive ? options.activeFps : options.idleFps);

    if (lastDrawMs > 0 && nowMs - lastDrawMs < targetInterval * 0.92) {
      if (!paused) rafId = window.requestAnimationFrame(renderFrame);
      return;
    }

    const dtSec = Math.max(0.001, (nowMs - lastTickMs) / 1000);
    lastTickMs = nowMs;
    lastDrawMs = nowMs;

    const elapsedSec = (nowMs - startMs) / 1000;

    // Gentle autonomous figure-8 micro-drift layered under pointer target so Melinda never freezes
    const driftX = Math.sin(elapsedSec * 0.55) * 0.14;
    const driftY = Math.cos(elapsedSec * 0.41) * 0.09;
    const combinedTarget = {
      x: Math.max(-1, Math.min(1, lookTarget.x + driftX * (hovered ? 0.35 : 1))),
      y: Math.max(-1, Math.min(1, lookTarget.y + driftY * (hovered ? 0.35 : 1))),
    };
    lookCurrent = dampLookTarget(lookCurrent, combinedTarget, dtSec, hovered ? 8.5 : 4.8);

    const hoverGoal = hovered ? 1 : 0;
    hoverBlend += (hoverGoal - hoverBlend) * (1 - Math.exp(-7 * Math.min(dtSec, 0.1)));

    const breath = computeBreathPhase(elapsedSec);
    const sway = Math.sin(elapsedSec * 0.82) * 0.72 + Math.sin(elapsedSec * 1.48) * 0.28;

    const nodDt = elapsedSec - nodStartSec;
    const nod =
      nodDt >= 0 && nodDt < 0.75 ? Math.sin((nodDt / 0.75) * Math.PI) * 0.85 : 0;

    const blinkState = computeBlinkWeight(elapsedSec, nextBlinkAt, doubleBlink);
    if (blinkState.finished) {
      // Deterministic-ish organic spacing between 3.1s and 5.4s without external RNG noise
      const pseudo = Math.abs(Math.sin(elapsedSec * 12.9898) * 43758.5453) % 1;
      nextBlinkAt = elapsedSec + 3.1 + pseudo * 2.3;
      doubleBlink = pseudo > 0.82;
    }

    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform2f(uLook, lookCurrent.x, lookCurrent.y);
    gl.uniform1f(uBreath, breath);
    gl.uniform1f(uSway, sway);
    gl.uniform1f(uNod, nod);
    gl.uniform1f(uBlink, blinkState.blink);
    gl.uniform1f(uHover, hoverBlend);
    gl.drawArrays(gl.TRIANGLES, 0, 6);

    if (!paused) {
      rafId = window.requestAnimationFrame(renderFrame);
    }
  };

  const startLoop = () => {
    if (disposed || !ready || paused || rafId) return;
    lastTickMs = performance.now();
    rafId = window.requestAnimationFrame(renderFrame);
  };

  const stopLoop = () => {
    if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    }
  };

  const onContextLost = (event: Event) => {
    event.preventDefault();
    stopLoop();
    ready = false;
    options.onFallback?.();
  };
  canvas.addEventListener("webglcontextlost", onContextLost);

  Promise.all([
    loadTextureImage(MELINDA_3D_ASSETS.cutout),
    loadTextureImage(MELINDA_3D_ASSETS.depth),
    loadTextureImage(MELINDA_3D_ASSETS.blink),
  ])
    .then(([cutoutImg, depthImg, blinkImg]) => {
      if (disposed) return;
      const t0 = uploadTexture(gl, 0, cutoutImg);
      const t1 = uploadTexture(gl, 1, depthImg);
      const t2 = uploadTexture(gl, 2, blinkImg);
      if (!t0 || !t1 || !t2) {
        if (t0) gl.deleteTexture(t0);
        if (t1) gl.deleteTexture(t1);
        if (t2) gl.deleteTexture(t2);
        options.onFallback?.();
        return;
      }
      textures.push(t0, t1, t2);
      ready = true;
      startMs = performance.now();
      resize();
      // Paint frame 0 immediately so canvas is crisp before fade-in
      renderFrame(startMs);
      options.onReady?.();
      startLoop();
    })
    .catch(() => {
      if (!disposed) options.onFallback?.();
    });

  return {
    setTargetLook(x: number, y: number) {
      lookTarget = {
        x: Math.max(-1, Math.min(1, x)),
        y: Math.max(-1, Math.min(1, y)),
      };
      activeUntilMs = performance.now() + 900;
    },
    setHovered(nextHovered: boolean) {
      hovered = nextHovered;
      if (nextHovered) {
        activeUntilMs = performance.now() + 1200;
      }
    },
    triggerNod() {
      nodStartSec = (performance.now() - startMs) / 1000;
      activeUntilMs = performance.now() + 900;
    },
    setPaused(nextPaused: boolean) {
      paused = nextPaused;
      if (paused) stopLoop();
      else startLoop();
    },
    resize,
    dispose() {
      if (disposed) return;
      disposed = true;
      stopLoop();
      canvas.removeEventListener("webglcontextlost", onContextLost);
      for (const tex of textures) gl.deleteTexture(tex);
      textures.length = 0;
      gl.deleteBuffer(quadBuffer);
      gl.deleteProgram(program);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    },
  };
}
