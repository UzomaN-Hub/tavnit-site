// Turns assets/images-src/*.jpg into graded, compressed, responsive AVIF + WebP in public/images.
// Quality is set high on purpose: photos must look sharp on large and high-density screens.
// AVIF is the smallest and is served first; WebP is the fallback for older browsers. Both are indexed by Google.
// Widths are per image, sized to how large each one is actually shown on the page.
// Grade (DESIGN.md section 8): slight desaturation and lifted blacks toward Basalt.
// Run with: pnpm images
import { readdir, mkdir, rm, rename } from 'node:fs/promises';
import { join, parse } from 'node:path';
import sharp from 'sharp';

const SRC = 'assets/images-src';
const OUT = 'public/images';
// Keep in step with the `widths` passed to <Picture> in the components.
const WIDTHS = {
  'systems-cubes': [800, 1300, 2000],
  'salon-pos': [900, 1500, 2200],
  meeting: [640, 1000, 1500],
  'dev-setup': [1280, 1920, 2880],
  'phone-call': [900, 1500],
};
const DEFAULT = [640, 1024];

// Build into a temporary folder and swap at the end, so a running site never sees missing files.
const TMP = 'public/.images-building';
await rm(TMP, { recursive: true, force: true });
await mkdir(TMP, { recursive: true });
const files = (await readdir(SRC)).filter((f) => /\.(jpe?g|png)$/i.test(f));

let total = 0;
for (const file of files) {
  const { name } = parse(file);
  for (const w of WIDTHS[name] ?? DEFAULT) {
    const base = () =>
      sharp(join(SRC, file))
        .rotate()
        .resize({ width: w, withoutEnlargement: true })
        .modulate({ saturation: 0.9 })
        .linear(0.94, 9);
    const avif = await base()
      .avif({ quality: 70, effort: 8 })
      .toFile(join(TMP, `${name}-${w}.avif`));
    const webp = await base()
      .webp({ quality: 86, effort: 6 })
      .toFile(join(TMP, `${name}-${w}.webp`));
    total += avif.size + webp.size;
    console.log(
      `${name}-${w}: avif ${(avif.size / 1024).toFixed(0)}KB, webp ${(webp.size / 1024).toFixed(0)}KB`,
    );
  }
}
await rm(OUT, { recursive: true, force: true });
await rename(TMP, OUT);
console.log(`total ${(total / 1024).toFixed(0)}KB`);
