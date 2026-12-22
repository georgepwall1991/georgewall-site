/**
 * Renders public/og/gemgame-v1.jpg (1200×630), the social card for /gemgame.
 * Bump the version in the name when the art changes; shipped cards are cached.
 *
 *   node scripts/make-gemgame-og.mjs   (needs `playwright` available)
 */
import { readFile } from 'node:fs/promises';

const pub = (f) => new URL(`../public/${f}`, import.meta.url);
const data = async (f, type) => `data:${type};base64,${(await readFile(pub(f))).toString('base64')}`;
const [roman, italic, art, board] = await Promise.all([
  data('fonts/cormorant-600.woff2', 'font/woff2'),
  data('fonts/cormorant-500i.woff2', 'font/woff2'),
  data('apps/gemgame/v271/awakening.webp', 'image/webp'),
  data('apps/gemgame/v271/cascade.webp', 'image/webp'),
]);

const pw = await import(process.env.PLAYWRIGHT_PATH ?? 'playwright');
const browser = await (pw.chromium ?? pw.default.chromium).launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(`<!doctype html><style>
@font-face { font-family: C; src: url(${roman}); font-weight: 600; }
@font-face { font-family: C; src: url(${italic}); font-weight: 500; font-style: italic; }
* { margin: 0; box-sizing: border-box; }
body { width: 1200px; height: 630px; overflow: hidden; color: #f6efe0; font: 600 104px/0.98 C;
  background: linear-gradient(90deg, #0b1424 20%, #0b1424cc 55%, #0b142433), url(${art}) right / cover; }
div { position: absolute; left: 72px; top: 50%; transform: translateY(-50%); width: 640px; }
em { display: block; font-weight: 500; color: #f0c878; }
p { margin-top: 32px; font: 600 40px/1.25 C; }
img { position: absolute; right: 88px; top: 48px; width: 350px; border-radius: 36px; box-shadow: 0 0 0 2px #f0c87888; }
</style><div>GemGame<em>A cozy match 3</em><p>No ads. Core puzzles play offline.<br>Free for iPhone.</p></div><img src="${board}">`);
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: pub('og/gemgame-v1.jpg').pathname, type: 'jpeg', quality: 86 });
await browser.close();
