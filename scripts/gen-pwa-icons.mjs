// Generates the PWA icons in public/icons from the Mileleaf logo mark (src/ui/logoGeometry.ts).
// Re-run after changing the logo: npm run gen:pwa-icons. The PNGs are committed.
import { Buffer } from 'node:buffer';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import sharp from 'sharp';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const { LOGO_PARTS, LOGO_COLORS, LOGO_VIEWBOX } = await import(pathToFileURL(path.join(root, 'src/ui/logoGeometry.ts')).href);
const out = path.join(root, 'public/icons');
fs.mkdirSync(out, { recursive: true });
const BG = '#E8F3D8';

/** size: canvas px; markHeight: fraction of the canvas the mark occupies; rounded: corner radius fraction. */
function svg(size, markHeight, rounded) {
  const h = size * markHeight;
  const w = (h * LOGO_VIEWBOX.width) / LOGO_VIEWBOX.height;
  const x = (size - w) / 2;
  const y = (size - h) / 2;
  const r = size * rounded;
  const parts = LOGO_PARTS.map((p) => `<path d="${p.d}" fill="${LOGO_COLORS[p.fill]}"/>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
<rect width="${size}" height="${size}" rx="${r}" ry="${r}" fill="${BG}"/>
<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 ${LOGO_VIEWBOX.width} ${LOGO_VIEWBOX.height}">${parts}</svg></svg>`;
}

const icons = [
  ['icon-192.png', 192, 0.74, 0.22],
  ['icon-512.png', 512, 0.74, 0.22],
  // Maskable: full-bleed background, mark inside the 80% safe zone.
  ['maskable-512.png', 512, 0.6, 0],
  // iOS rounds the corners itself.
  ['apple-touch-icon.png', 180, 0.7, 0],
  ['favicon-48.png', 48, 0.86, 0.2],
];
for (const [file, size, mark, rounded] of icons) await sharp(Buffer.from(svg(size, mark, rounded))).png().toFile(path.join(out, file));
fs.writeFileSync(path.join(out, 'logo-mark.svg'), svg(512, 0.74, 0.22));
console.log(`Icons written to ${out}`);
