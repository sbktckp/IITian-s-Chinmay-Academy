/**
 * Takes the academy's logo apart for the "anatomy of our mark" section.
 * Every piece is cut from the real artwork (nothing is redrawn), and every outline
 * and coordinate is measured from its pixels.
 *
 *   node scripts/trace-logo.mjs
 */
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const source = path.resolve("assets/originals/logo.png");
const outDir = path.resolve("public/media/brand/anatomy");
await mkdir(outDir, { recursive: true });

const { data, info } = await sharp(source).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const W = info.width;
const H = info.height;
const WORDMARK_TOP = 718;

/** 0 nothing, 1 blue, 2 warm (red, orange, gold). */
function kind(i) {
  const [r, g, b, a] = data.subarray(i * 4, i * 4 + 4);
  if (a < 128 || Math.max(r, g, b) - Math.min(r, g, b) < 60) return 0;
  return b > r ? 1 : 2;
}

// --- connected shapes of one colour ---
const seen = new Uint8Array(W * H);
const shapes = [];
for (let start = 0; start < W * H; start++) {
  const k = kind(start);
  if (!k || seen[start] || start >= WORDMARK_TOP * W) continue;
  const pixels = [];
  const stack = [start];
  seen[start] = 1;
  while (stack.length) {
    const p = stack.pop();
    pixels.push(p);
    const x = p % W;
    const y = (p / W) | 0;
    for (let dy = -1; dy <= 1; dy++) {
      for (let dx = -1; dx <= 1; dx++) {
        const nx = x + dx;
        const ny = y + dy;
        const q = ny * W + nx;
        if (nx < 0 || ny < 0 || nx >= W || ny >= WORDMARK_TOP || seen[q] || kind(q) !== k) continue;
        seen[q] = 1;
        stack.push(q);
      }
    }
  }
  if (pixels.length > 150) shapes.push({ kind: k, pixels });
}

const bounds = (pixels) => {
  let x0 = W, y0 = H, x1 = 0, y1 = 0, sx = 0, sy = 0;
  for (const p of pixels) {
    const x = p % W;
    const y = (p / W) | 0;
    x0 = Math.min(x0, x);
    x1 = Math.max(x1, x);
    y0 = Math.min(y0, y);
    y1 = Math.max(y1, y);
    sx += x;
    sy += y;
  }
  return { x0, y0, x1, y1, cx: sx / pixels.length, cy: sy / pixels.length };
};

const leaves = shapes.filter((s) => s.kind === 2);
const blues = shapes.filter((s) => s.kind === 1).sort((a, b) => b.pixels.length - a.pixels.length);
const trunk = blues[0];
const others = blues.slice(1).map((s) => ({ ...s, box: bounds(s.pixels) }));
// The heart is the larger of the remaining blue shapes below the cap's top; the rest form the cap.
const heart = others.reduce((best, s) => (s.pixels.length > best.pixels.length ? s : best));
const cap = { pixels: others.filter((s) => s !== heart).flatMap((s) => s.pixels) };

// Split the trunk from its spreading base at the narrowest row above the base.
const rowWidth = new Map();
for (const p of trunk.pixels) {
  const y = (p / W) | 0;
  rowWidth.set(y, (rowWidth.get(y) ?? 0) + 1);
}
const trunkBox = bounds(trunk.pixels);
let waist = 0;
let narrowest = Infinity;
for (let y = Math.round(trunkBox.y0 + (trunkBox.y1 - trunkBox.y0) * 0.45); y < trunkBox.y1 - 60; y++) {
  if ((rowWidth.get(y) ?? Infinity) < narrowest) {
    narrowest = rowWidth.get(y);
    waist = y;
  }
}
// Cut a little below the waist, where the roots begin to flare.
const cut = Math.round(waist + (trunkBox.y1 - waist) * 0.35);
const upper = { pixels: trunk.pixels.filter((p) => ((p / W) | 0) <= cut) };
const base = { pixels: trunk.pixels.filter((p) => ((p / W) | 0) > cut) };

const axis = Math.round((bounds(base.pixels).x0 + bounds(base.pixels).x1) / 2);
const ground = trunkBox.y1;

/** Outer boundary of a mask (Moore neighbour tracing), simplified and smoothed. */
function outline(mask, w, h) {
  const at = (x, y) => x >= 0 && y >= 0 && x < w && y < h && mask[y * w + x] === 1;
  let sx = -1, sy = -1;
  for (let y = 0; y < h && sy < 0; y++) for (let x = 0; x < w; x++) if (at(x, y)) { sx = x; sy = y; break; }
  const ring = [[0, -1], [1, -1], [1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1]];
  const points = [];
  let x = sx, y = sy, back = 6;
  for (let guard = 0; guard < w * h; guard++) {
    points.push([x, y]);
    let found = false;
    for (let i = 1; i <= 8; i++) {
      const dir = (back + i) % 8;
      const nx = x + ring[dir][0];
      const ny = y + ring[dir][1];
      if (at(nx, ny)) {
        back = (dir + 4) % 8;
        x = nx;
        y = ny;
        found = true;
        break;
      }
    }
    if (!found || (x === sx && y === sy)) break;
  }
  return points;
}

function simplify(points, tolerance) {
  if (points.length < 3) return points;
  const [a, b] = [points[0], points[points.length - 1]];
  let index = 0, far = 0;
  const length = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
  for (let i = 1; i < points.length - 1; i++) {
    const d = Math.abs((b[0] - a[0]) * (a[1] - points[i][1]) - (a[0] - points[i][0]) * (b[1] - a[1])) / length;
    if (d > far) { far = d; index = i; }
  }
  if (far <= tolerance) return [a, b];
  return [...simplify(points.slice(0, index + 1), tolerance).slice(0, -1), ...simplify(points.slice(index), tolerance)];
}

function toPath(points, ox, oy) {
  const half = Math.floor(points.length / 2);
  const reduced = [...simplify(points.slice(0, half + 1), 1.1).slice(0, -1), ...simplify(points.slice(half), 1.1)];
  const p = reduced.map(([x, y]) => [x + ox, y + oy]);
  const mid = (a, b) => `${((a[0] + b[0]) / 2).toFixed(1)} ${((a[1] + b[1]) / 2).toFixed(1)}`;
  let d = `M${mid(p[p.length - 1], p[0])}`;
  for (let i = 0; i < p.length; i++) d += `Q${p[i][0]} ${p[i][1]} ${mid(p[i], p[(i + 1) % p.length])}`;
  return `${d}Z`;
}

const owner = new Int16Array(W * H).fill(-1);
const pieces = [
  { id: "base", group: "base", ...base },
  { id: "trunk", group: "trunk", ...upper },
  { id: "heart", group: "heart", ...heart },
  { id: "cap", group: "cap", ...cap },
  ...leaves
    .sort((a, b) => bounds(a.pixels).cy - bounds(b.pixels).cy)
    .map((s, i) => ({ id: `leaf-${String(i + 1).padStart(2, "0")}`, group: "leaves", ...s })),
];
pieces.forEach((piece, n) => piece.pixels.forEach((p) => (owner[p] = n)));

const parts = [];
const colours = {};
for (const [n, piece] of pieces.entries()) {
  const box = bounds(piece.pixels);
  const pad = 3;
  const x0 = Math.max(0, box.x0 - pad);
  const y0 = Math.max(0, box.y0 - pad);
  const w = Math.min(W, box.x1 + pad + 1) - x0;
  const h = Math.min(H, box.y1 + pad + 1) - y0;
  const mask = new Uint8Array(w * h);
  for (const p of piece.pixels) mask[(((p / W) | 0) - y0) * w + ((p % W) - x0)] = 1;

  // Fill holes (pale veins and highlights belong to the shape).
  const outside = new Uint8Array(w * h);
  const queue = [];
  for (let x = 0; x < w; x++) queue.push(x, (h - 1) * w + x);
  for (let y = 0; y < h; y++) queue.push(y * w, y * w + w - 1);
  while (queue.length) {
    const q = queue.pop();
    if (outside[q] || mask[q]) continue;
    outside[q] = 1;
    const x = q % w, y = (q / w) | 0;
    if (x > 0) queue.push(q - 1);
    if (x < w - 1) queue.push(q + 1);
    if (y > 0) queue.push(q - w);
    if (y < h - 1) queue.push(q + w);
  }
  for (let q = 0; q < w * h; q++) {
    const global = (((q / w) | 0) + y0) * W + (q % w) + x0;
    if (!outside[q] && (owner[global] === -1 || owner[global] === n)) mask[q] = 1;
  }

  // Cut the piece out, keeping the soft edge pixels around it.
  const pixels = Buffer.alloc(w * h * 4);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const global = (y + y0) * W + (x + x0);
      let keep = mask[y * w + x] === 1;
      if (!keep && (owner[global] === -1 || owner[global] === n)) {
        for (let dy = -2; dy <= 2 && !keep; dy++) {
          for (let dx = -2; dx <= 2; dx++) {
            const nx = x + dx, ny = y + dy;
            if (nx >= 0 && ny >= 0 && nx < w && ny < h && mask[ny * w + nx]) { keep = true; break; }
          }
        }
      }
      if (keep) data.copy(pixels, (y * w + x) * 4, global * 4, global * 4 + 4);
    }
  }
  await sharp(pixels, { raw: { width: w, height: h, channels: 4 } }).webp({ quality: 92, alphaQuality: 100 }).toFile(path.join(outDir, `${piece.id}.webp`));

  const mean = [0, 0, 0];
  for (const p of piece.pixels) for (let c = 0; c < 3; c++) mean[c] += data[p * 4 + c];
  const rgb = mean.map((v) => Math.round(v / piece.pixels.length));
  const colour = `#${rgb.map((v) => v.toString(16).padStart(2, "0")).join("")}`;
  if (piece.group === "leaves") {
    const [r, g] = rgb;
    const tone = g / r < 0.3 ? "red" : g / r < 0.6 ? "orange" : "gold";
    (colours[tone] ??= []).push({ rgb, n: piece.pixels.length });
  } else if (piece.group === "trunk") colours.blue = [{ rgb, n: 1 }];

  parts.push({
    id: piece.id,
    group: piece.group,
    x: x0,
    y: y0,
    w,
    h,
    cx: Math.round(box.cx),
    cy: Math.round(box.cy),
    d: toPath(outline(mask, w, h), x0, y0),
  });
}

// The wordmark is shown as one piece.
const wordTop = 724;
const word = await sharp(source).extract({ left: 120, top: wordTop, width: 784, height: 180 }).webp({ quality: 92 }).toFile(path.join(outDir, "wordmark.webp"));

// Smallest circle centred on the axis that holds every leaf.
const leafPixels = pieces.filter((p) => p.group === "leaves").flatMap((p) => p.pixels);
let circle = { r: Infinity };
for (let cy = 150; cy < 600; cy += 2) {
  let r = 0;
  for (const p of leafPixels) r = Math.max(r, Math.hypot((p % W) - axis, ((p / W) | 0) - cy));
  if (r < circle.r) circle = { cx: axis, cy, r };
}

const palette = Object.fromEntries(
  Object.entries(colours).map(([tone, list]) => {
    const total = list.reduce((t, l) => t + l.n, 0);
    const rgb = [0, 1, 2].map((c) => Math.round(list.reduce((t, l) => t + l.rgb[c] * l.n, 0) / total));
    return [tone, { hex: `#${rgb.map((v) => v.toString(16).padStart(2, "0")).join("")}`, leaves: tone === "blue" ? 0 : list.length }];
  }),
);

const anatomy = {
  origin: { x: axis, y: ground },
  canopy: { cx: circle.cx, cy: circle.cy, r: Math.ceil(circle.r) },
  wordmark: { x: 120, y: wordTop, w: word.width, h: word.height },
  palette,
  parts,
};
await writeFile(path.resolve("src/content/logo-anatomy.json"), JSON.stringify(anatomy) + "\n");

console.log("axis", axis, "ground", ground, "cut", cut, "canopy", anatomy.canopy);
console.log("palette", palette);
for (const p of parts) console.log(p.id.padEnd(8), `${p.w}x${p.h}`, "at", p.x, p.y, "path", p.d.length);
