// Turns the client's original photos (source-media/) into web-sized WebP + JPG in public/media/.
import sharp from 'sharp';
import { mkdirSync, copyFileSync, readdirSync } from 'node:fs';
import { join, parse } from 'node:path';

const src = 'source-media';
const out = 'public/media';
mkdirSync(out, { recursive: true });

for (const file of readdirSync(src)) {
  const { name, ext } = parse(file);
  const input = join(src, file);
  if (ext === '.mp4') {
    copyFileSync(input, join(out, file));
    continue;
  }
  if (!/\.(jpe?g|png)$/i.test(ext)) continue;
  for (const w of [800, 1600]) {
    const img = sharp(input).resize({ width: w, withoutEnlargement: true });
    await img.clone().webp({ quality: 78 }).toFile(join(out, `${name}-${w}.webp`));
    await img.clone().jpeg({ quality: 80, mozjpeg: true }).toFile(join(out, `${name}-${w}.jpg`));
  }
  console.log('optimized', file);
}
