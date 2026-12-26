// Turns assets/images-src/*.jpg into graded, responsive AVIF + WebP in public/images.
// Grade (DESIGN.md section 8): slight desaturation and lifted blacks toward Basalt.
// Run with: pnpm images
import { readdir, mkdir } from 'node:fs/promises';
import { join, parse } from 'node:path';
import sharp from 'sharp';

const SRC = 'assets/images-src';
const OUT = 'public/images';
const WIDTHS = [640, 1024, 1600];

await mkdir(OUT, { recursive: true });
const files = (await readdir(SRC)).filter((f) => /\.(jpe?g|png)$/i.test(f));

for (const file of files) {
  const { name } = parse(file);
  const base = sharp(join(SRC, file)).rotate();
  const meta = await base.metadata();
  for (const w of WIDTHS) {
    if (meta.width && w > meta.width) continue;
    const pipeline = () =>
      sharp(join(SRC, file))
        .rotate()
        .resize({ width: w, withoutEnlargement: true })
        .modulate({ saturation: 0.9 })
        .linear(0.94, 9);
    await pipeline()
      .avif({ quality: 52, effort: 6 })
      .toFile(join(OUT, `${name}-${w}.avif`));
    await pipeline()
      .webp({ quality: 74 })
      .toFile(join(OUT, `${name}-${w}.webp`));
  }
  console.log(`${name}: ${meta.width}x${meta.height}`);
}
