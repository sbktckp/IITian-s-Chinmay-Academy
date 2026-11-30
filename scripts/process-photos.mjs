/**
 * Prepares the academy's own photographs for the site: art-directed crops and one
 * consistent, gentle colour grade. Nothing is generated or invented.
 *
 * To swap in better originals, replace the source file and run:
 *   node scripts/process-photos.mjs
 */
import { mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const source = path.resolve("assets/originals");
const target = path.resolve("public/media/photos");

/** name on the site -> source file and optional crop (pixels of the source). */
const photos = {
  "doubt-solving": { file: "gallery3.webp" },
  "outdoor-session": { file: "gallery1.webp" },
  celebration: { file: "gallery2.webp" },
  "proud-moment": { file: "gallery4.jpg" },
  "batch-photo": { file: "gallery5.webp" },
  "classroom-board": { file: "groupcoaching.webp" },
  // Right edge cropped to remove an operating-system watermark on the tablet.
  "personal-coaching": { file: "personalcoaching.webp", crop: { left: 0, top: 0, width: 634, height: 768 } },
  "online-class": { file: "onlinetuto.webp", crop: { left: 0, top: 0, width: 795, height: 724 } },
  "foundation-student": { file: "foundationcou.webp" },
};

await mkdir(target, { recursive: true });

for (const [name, { file, crop }] of Object.entries(photos)) {
  let image = sharp(path.join(source, file)).rotate().flatten({ background: "#ffffff" });
  if (crop) image = image.extract(crop);
  const info = await image
    .modulate({ brightness: 1.025, saturation: 1.04 })
    .linear(1.05, -5) // a little more contrast
    .sharpen({ sigma: 0.6 })
    .webp({ quality: 82 })
    .toFile(path.join(target, `${name}.webp`));
  console.log(`${name}: ${info.width}x${info.height}`);
}
