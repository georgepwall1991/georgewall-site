/**
 * Writes smaller copies of the site's raster art so <img srcset> can serve a
 * phone-sized file instead of the full capture. Output sits next to the source
 * as name.w400.webp etc. Files under /apps and /ventures are cached immutably,
 * so variants are only ever added, never rewritten.
 *
 *   node scripts/make-variants.mjs
 */
import { readdir, stat, access } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import { variantWidthsFor } from '../src/lib/variants.ts';

const ROOTS = ['public/apps', 'public/ventures'];

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(full);
    else if (/\.webp$/.test(entry.name) && !/\.w\d+\.webp$/.test(entry.name)) yield full;
  }
}

const exists = (f) => access(f).then(() => true, () => false);
let made = 0;
for (const root of ROOTS) {
  for await (const file of walk(root)) {
    const { width } = await sharp(file).metadata();
    for (const w of variantWidthsFor(width ?? 0)) {
      const out = file.replace(/\.webp$/, `.w${w}.webp`);
      if (await exists(out)) continue;
      await sharp(file).resize({ width: w }).webp({ quality: 80, effort: 5 }).toFile(out);
      made += 1;
      const [a, b] = await Promise.all([stat(file), stat(out)]);
      console.log(`${out}  ${Math.round(a.size / 1024)}K → ${Math.round(b.size / 1024)}K`);
    }
  }
}
console.log(`${made} variant(s) written.`);
