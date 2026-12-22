/**
 * Responsive image variants for art in /public (see scripts/make-variants.mjs).
 * A source of width W gets smaller copies at name.w<width>.webp.
 */
import { existsSync } from 'node:fs';
import path from 'node:path';

/** Which smaller widths a source of this width gets. */
export function variantWidthsFor(width: number): number[] {
  if (width >= 1200) return [900, 1400].filter((w) => w < width);
  if (width >= 500) return [400, 600].filter((w) => w < width);
  return [];
}

/**
 * srcset for a public .webp: its generated variants plus the original. Only
 * variants that exist on disk are listed, so a missing one never 404s.
 */
export function srcsetFor(src: string, width: number): string | undefined {
  if (!src.endsWith('.webp')) return undefined;
  const parts = variantWidthsFor(width)
    .map((w) => ({ w, url: src.replace(/\.webp$/, `.w${w}.webp`) }))
    .filter(({ url }) => existsSync(path.join(process.cwd(), 'public', url)))
    .map(({ w, url }) => `${url} ${w}w`);
  if (!parts.length) return undefined;
  return [...parts, `${src} ${width}w`].join(', ');
}
