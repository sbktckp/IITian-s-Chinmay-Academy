// Renders the StrateJEET share image (public/media/courses/stratejeet-og.jpg, 1200×630).
// Usage: node scripts/make-og.mjs <folder with sg800.ttf sg600.ttf is500.ttf is700.ttf>
// The fonts are the site's own (Schibsted Grotesk, Instrument Sans) as static TTFs from Google Fonts.
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { ImageResponse } from "next/og.js";

const root = path.resolve(import.meta.dirname, "..");
const fontDir = process.argv[2];
if (!fontDir) throw new Error("Pass the folder that holds the font files.");
const font = (file) => fs.readFileSync(path.join(fontDir, file));

const h = (type, style = {}, ...children) => ({ type, props: { style: { display: "flex", ...style }, children: children.flat() } });
const img = (src, style) => ({ type: "img", props: { src, style } });

// The stopwatch from the course page, as a still image.
function stopwatch() {
  const cx = 200;
  const cy = 250;
  const p = (deg, r) => [cx + r * Math.sin((deg * Math.PI) / 180), cy - r * Math.cos((deg * Math.PI) / 180)];
  const ticks = Array.from({ length: 60 }, (_, i) => {
    const major = i % 5 === 0;
    const [x1, y1] = p(i * 6, major ? 136 : 146);
    const [x2, y2] = p(i * 6, 156);
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${i >= 48 ? "#ff8340" : "#cfd5f5"}" stroke-opacity="${major ? 1 : 0.55}" stroke-width="${major ? 5 : 2.5}" stroke-linecap="round"/>`;
  }).join("");
  const [ax1, ay1] = p(288, 118);
  const [ax2, ay2] = p(358, 118);
  const [hx, hy] = p(20, 150);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 440">
    <defs>
      <radialGradient id="f" cx="50%" cy="40%" r="65%"><stop offset="0%" stop-color="#1c2470"/><stop offset="100%" stop-color="#0b0e30"/></radialGradient>
      <linearGradient id="a" x1="0" x2="1"><stop offset="0%" stop-color="#f4b52e"/><stop offset="100%" stop-color="#ec5a0b"/></linearGradient>
    </defs>
    <rect x="172" y="34" width="56" height="34" rx="8" fill="#d9dceb"/>
    <rect x="160" y="20" width="80" height="22" rx="11" fill="#f4b52e"/>
    <rect x="318" y="92" width="40" height="18" rx="8" fill="#d9dceb" transform="rotate(42 338 101)"/>
    <circle cx="${cx}" cy="${cy}" r="196" fill="#16267f"/>
    <circle cx="${cx}" cy="${cy}" r="176" fill="url(#f)" stroke="#eef0fb" stroke-width="10"/>
    ${ticks}
    <path d="M${ax1} ${ay1} A118 118 0 0 1 ${ax2} ${ay2}" stroke="url(#a)" stroke-width="22" stroke-linecap="round" fill="none"/>
    <line x1="${cx}" y1="${cy}" x2="${cx - 70}" y2="${cy - 74}" stroke="white" stroke-width="9" stroke-linecap="round"/>
    <line x1="${cx}" y1="${cy}" x2="${hx}" y2="${hy}" stroke="#f4b52e" stroke-width="4" stroke-linecap="round"/>
    <circle cx="${cx}" cy="${cy}" r="12" fill="#f4b52e"/><circle cx="${cx}" cy="${cy}" r="4" fill="#0b0e30"/>
  </svg>`;
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
}

const avatar = await sharp(path.join(root, "public/media/people/asit.webp")).resize(112, 112).png().toBuffer();
const avatarSrc = `data:image/png;base64,${avatar.toString("base64")}`;

const grid = "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)";

const tree = h(
  "div",
  {
    width: "100%",
    height: "100%",
    position: "relative",
    backgroundColor: "#080a22",
    color: "white",
    fontFamily: "Instrument Sans",
    overflow: "hidden",
  },
  h("div", { position: "absolute", inset: 0, backgroundImage: grid, backgroundSize: "48px 48px" }),
  h("div", { position: "absolute", inset: 0, backgroundImage: "radial-gradient(70% 90% at 0% 0%, rgba(39,69,212,0.65), rgba(8,10,34,0))" }),
  h("div", { position: "absolute", inset: 0, backgroundImage: "radial-gradient(55% 70% at 100% 100%, rgba(236,90,11,0.5), rgba(8,10,34,0))" }),
  // stopwatch, bleeding off the right edge
  img(stopwatch(), { position: "absolute", right: -70, top: 70, width: 470, height: 517 }),
  // left column
  h(
    "div",
    { position: "absolute", left: 72, top: 64, bottom: 60, width: 720, flexDirection: "column" },
    h(
      "div",
      { alignSelf: "flex-start", backgroundColor: "#ec5a0b", borderRadius: 999, padding: "10px 22px", fontSize: 20, fontWeight: 700, letterSpacing: 3 },
      "JEE STRATEGY SESSION",
    ),
    h(
      "div",
      { marginTop: 18, fontFamily: "Schibsted Grotesk", fontWeight: 800, fontSize: 140, lineHeight: 1, letterSpacing: -2 },
      h("div", {}, "Strate"),
      h("div", { color: "#f4b52e", marginLeft: 30 }, "JEET"),
    ),
    h(
      "div",
      { marginTop: 14, fontSize: 38, lineHeight: 1.3, flexDirection: "column", color: "rgba(255,255,255,0.88)", fontWeight: 500 },
      h("div", {}, "What to do in the exam"),
      h("div", {}, "& in the ", h("span", { color: "#f4b52e", fontWeight: 700 }, "last few days"), " before it"),
    ),
    h(
      "div",
      { marginTop: "auto", alignItems: "center", gap: 28 },
      h(
        "div",
        { alignItems: "center", backgroundColor: "white", color: "#12142e", borderRadius: 999, padding: "12px 30px 12px 14px", gap: 14 },
        h("div", { backgroundColor: "#ec5a0b", color: "white", borderRadius: 999, padding: "6px 18px", fontFamily: "Schibsted Grotesk", fontWeight: 800, fontSize: 40 }, "₹149"),
        h("div", { fontSize: 24, fontWeight: 700 }, "Watch now · lifetime access"),
      ),
    ),
    h(
      "div",
      { marginTop: 26, alignItems: "center", gap: 16 },
      img(avatarSrc, { width: 56, height: 56, borderRadius: 999, border: "3px solid #f4b52e" }),
      h(
        "div",
        { flexDirection: "column", fontSize: 21, lineHeight: 1.25 },
        h("div", { fontWeight: 700 }, "Asit Godbole · IIT Kharagpur alumnus"),
        h("div", { color: "rgba(255,255,255,0.6)" }, "IITian's Chinmay Academy"),
      ),
    ),
  ),
);

const response = new ImageResponse(tree, {
  width: 1200,
  height: 630,
  fonts: [
    { name: "Schibsted Grotesk", data: font("sg800.ttf"), weight: 800, style: "normal" },
    { name: "Schibsted Grotesk", data: font("sg600.ttf"), weight: 600, style: "normal" },
    { name: "Instrument Sans", data: font("is500.ttf"), weight: 500, style: "normal" },
    { name: "Instrument Sans", data: font("is700.ttf"), weight: 700, style: "normal" },
  ],
});
const png = Buffer.from(await response.arrayBuffer());
const out = path.join(root, "public/media/courses/stratejeet-og.jpg");
await sharp(png).jpeg({ quality: 88, mozjpeg: true }).toFile(out);
console.log(`Wrote ${path.relative(root, out)} (${(fs.statSync(out).size / 1024).toFixed(0)} KB)`);
