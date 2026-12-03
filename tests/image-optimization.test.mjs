import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";

const ROOT = path.resolve(import.meta.dirname, "..");
const SRC_DIR = path.join(ROOT, "src");
const PUBLIC_DIR = path.join(ROOT, "public");
const PNG_MAGIC_BYTES = [0x89, 0x50, 0x4e, 0x47];

function walkFiles(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkFiles(fullPath, out);
    } else if (entry.isFile() && /\.(ts|tsx|js|mjs|css|json)$/.test(entry.name)) {
      out.push(fullPath);
    }
  }
  return out;
}

function collectReferencedMediaPaths() {
  const refs = new Set();
  for (const filePath of walkFiles(SRC_DIR)) {
    const content = fs.readFileSync(filePath, "utf8");
    for (const match of content.matchAll(/["'`](\/media\/[A-Za-z0-9_./-]+\.[A-Za-z0-9]+)["'`]/g)) {
      refs.add(match[1]);
    }
  }
  return Array.from(refs).sort();
}

function readPngDimensions(buffer) {
  assert.ok(buffer.length >= 24, "PNG buffer too short for IHDR header");
  assert.equal(buffer.toString("ascii", 12, 16), "IHDR", "PNG missing IHDR chunk");
  return {
    width: buffer.readUInt32BE(16),
    height: buffer.readUInt32BE(20),
  };
}

function readWebpDimensions(buffer) {
  assert.equal(buffer.toString("ascii", 0, 4), "RIFF", "WebP must start with RIFF header");
  assert.equal(buffer.toString("ascii", 8, 12), "WEBP", "WebP must declare WEBP container");
  const chunk = buffer.toString("ascii", 12, 16);
  if (chunk === "VP8 ") {
    return {
      width: buffer.readUInt16LE(26) & 0x3fff,
      height: buffer.readUInt16LE(28) & 0x3fff,
    };
  }
  if (chunk === "VP8L") {
    const bits = buffer.readUInt32LE(21);
    return {
      width: (bits & 0x3fff) + 1,
      height: ((bits >> 14) & 0x3fff) + 1,
    };
  }
  if (chunk === "VP8X") {
    return {
      width: 1 + (buffer[24] | (buffer[25] << 8) | (buffer[26] << 16)),
      height: 1 + (buffer[27] | (buffer[28] << 8) | (buffer[29] << 16)),
    };
  }
  throw new Error(`Unsupported WebP chunk header: ${chunk}`);
}

test("All /media/... assets referenced in src/ exist on disk and are non-empty", () => {
  const refs = collectReferencedMediaPaths();
  assert.ok(refs.length > 0, "Expected at least one /media/... reference in src/");

  for (const relUrl of refs) {
    const absPath = path.join(PUBLIC_DIR, relUrl.slice(1));
    assert.ok(fs.existsSync(absPath), `Missing referenced media file on disk: ${relUrl}`);
    assert.ok(fs.statSync(absPath).size > 0, `Referenced media file is empty: ${relUrl}`);
  }
});

test("Active referenced raster images stay within the 160 KB size ceiling", () => {
  const refs = collectReferencedMediaPaths();
  const rasterRefs = refs.filter((relUrl) => /\.(webp|png|jpe?g)$/i.test(relUrl));
  assert.ok(rasterRefs.length > 0, "Expected active raster image references");

  for (const relUrl of rasterRefs) {
    const absPath = path.join(PUBLIC_DIR, relUrl.slice(1));
    const size = fs.statSync(absPath).size;
    assert.ok(
      size <= 160 * 1024,
      `Active raster image ${relUrl} exceeds 160 KB ceiling (${size} bytes)`,
    );
  }
});

test("bank-jatim.svg is optimized under 65 KB while preserving SVG structure and dimensions", () => {
  const svgPath = path.join(PUBLIC_DIR, "media/partners/bank-jatim.svg");
  assert.ok(fs.existsSync(svgPath), "Missing public/media/partners/bank-jatim.svg");
  const size = fs.statSync(svgPath).size;
  assert.ok(size > 500, `bank-jatim.svg unexpectedly small (${size} bytes)`);
  assert.ok(size < 65 * 1024, `bank-jatim.svg exceeds 65 KB budget (${size} bytes)`);

  const svg = fs.readFileSync(svgPath, "utf8");
  assert.ok(svg.includes('width="707"'), "bank-jatim.svg must preserve width=707");
  assert.ok(svg.includes('height="353"'), "bank-jatim.svg must preserve height=353");
  assert.ok(svg.includes("<svg") && svg.trimEnd().endsWith("</svg>"), "bank-jatim.svg must be valid SVG markup");
});

test("Brand PNG marks stay lightweight and preserve PNG binary magic bytes and exact dimensions", () => {
  const specs = [
    { rel: "media/brand/logo-melinda-chat.png", maxBytes: 45 * 1024, width: 362, height: 347 },
    { rel: "media/brand/lars-emblem.png", maxBytes: 50 * 1024, width: 348, height: 304 },
  ];

  for (const { rel, maxBytes, width, height } of specs) {
    const absPath = path.join(PUBLIC_DIR, rel);
    assert.ok(fs.existsSync(absPath), `Missing ${rel}`);
    const buffer = fs.readFileSync(absPath);
    assert.ok(
      buffer.length < maxBytes,
      `${rel} exceeds ${Math.round(maxBytes / 1024)} KB budget (${buffer.length} bytes)`,
    );
    const hasMagic =
      buffer.length >= PNG_MAGIC_BYTES.length &&
      PNG_MAGIC_BYTES.every((byte, idx) => buffer[idx] === byte);
    assert.ok(hasMagic, `${rel} does not start with PNG magic bytes`);
    assert.deepEqual(readPngDimensions(buffer), { width, height }, `${rel} dimensions changed`);
  }
});

test("arssi.webp preserves exact 420x401 dimensions", () => {
  const arssiPath = path.join(PUBLIC_DIR, "media/brand/arssi.webp");
  assert.ok(fs.existsSync(arssiPath), "Missing public/media/brand/arssi.webp");
  assert.deepEqual(readWebpDimensions(fs.readFileSync(arssiPath)), { width: 420, height: 401 });
});

test("melinda-medical-check-up.webp preserves exact 1672x941 dimensions for MelindaPortraitMotion", () => {
  const portraitPath = path.join(PUBLIC_DIR, "media/blog/melinda-medical-check-up.webp");
  assert.ok(fs.existsSync(portraitPath), "Missing public/media/blog/melinda-medical-check-up.webp");
  const dims = readWebpDimensions(fs.readFileSync(portraitPath));
  assert.deepEqual(dims, { width: 1672, height: 941 });
});

test("BPJS page keeps primary BPJS logo eager and lazy-loads secondary partner logos", () => {
  const bpjsSrc = fs.readFileSync(path.join(SRC_DIR, "app/bpjs/page.tsx"), "utf8");
  assert.match(
    bpjsSrc,
    /<img\s+src=\{PRIMARY_BPJS_PARTNER\.src\}[\s\S]*?loading="eager"[\s\S]*?\/>/,
    "PRIMARY_BPJS_PARTNER logo on /bpjs must remain loading='eager'",
  );
  assert.match(
    bpjsSrc,
    /SECONDARY_PARTNER_LOGOS\.map\([\s\S]*?<img[\s\S]*?loading="lazy"[\s\S]*?\/>/,
    "SECONDARY_PARTNER_LOGOS on /bpjs must use loading='lazy'",
  );
});
