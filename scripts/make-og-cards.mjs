/**
 * Renders the social cards (1200×630 PNG) with the site's own fonts:
 *   public/og/home-v3.png             the homepage / default card
 *   public/og/writing-<slug>-v3.png   one per article
 *
 * Uses Playwright's Chromium, so the cards match the site's typography.
 * PNGs under /public are cached immutably: bump the file name when the art
 * changes, never overwrite one that has shipped.
 *
 *   node scripts/make-og-cards.mjs   (needs `playwright` available)
 */
import { mkdir, readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { ARTICLES } from '../src/data/writing.ts';
import { NUGET_FALLBACK, totalNuGetDownloads } from '../src/data/nuget.ts';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, 'public', 'og');
// Inlined as data: URLs; a page set from a string can't load file:// fonts.
const font = async (pkg, file) =>
  `data:font/woff2;base64,${(
    await readFile(path.join(root, 'node_modules', '@fontsource-variable', pkg, 'files', file))
  ).toString('base64')}`;
const FONTS = {
  sans: await font('geist', 'geist-latin-wght-normal.woff2'),
  mono: await font('geist-mono', 'geist-mono-latin-wght-normal.woff2'),
};

// PLAYWRIGHT_PATH lets a machine with a global Playwright point at it.
const pw = await import(process.env.PLAYWRIGHT_PATH ?? 'playwright');
const chromium = pw.chromium ?? pw.default.chromium;

const k = `${Math.floor(totalNuGetDownloads(Object.values(NUGET_FALLBACK)) / 1000)}K+`;
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

const page = (body) => `<!doctype html><html><head><style>
@font-face { font-family: Geist; src: url(${FONTS.sans}); font-weight: 100 900; }
@font-face { font-family: Mono; src: url(${FONTS.mono}); font-weight: 100 900; }
* { margin: 0; box-sizing: border-box; }
body { width: 1200px; height: 630px; background: #edebe5; color: #0e0e0d; font-family: Geist; overflow: hidden; position: relative; }
.tape { height: 40px; background: #0e0e0d; color: #edebe5; font-family: Mono; font-size: 15px; display: flex; align-items: center; gap: 26px; padding: 0 56px; white-space: nowrap; }
.tape i { width: 9px; height: 9px; border-radius: 50%; background: #3ddc84; display: inline-block; margin-right: 8px; }
.tape span { opacity: .65 }
.frame { position: absolute; inset: 40px 56px 44px; display: flex; flex-direction: column; }
.top { display: flex; justify-content: space-between; align-items: center; margin-top: 30px; padding: 12px 0; border-top: 2px solid #0e0e0d; border-bottom: 1px solid rgba(14,14,13,.14); font-family: Mono; font-size: 15px; letter-spacing: .06em; text-transform: uppercase; color: #46453f; }
h1 { font-weight: 640; letter-spacing: -.065em; line-height: .84; }
h1 b { color: #2a44ff; font-weight: 640; }
.foot { margin-top: auto; display: flex; gap: 46px; align-items: flex-end; border-top: 2px solid #0e0e0d; padding-top: 18px; }
.stat b { display: block; font-size: 44px; font-weight: 620; letter-spacing: -.045em; }
.stat b.hot { color: #2a44ff; }
.stat span { font-family: Mono; font-size: 14px; letter-spacing: .06em; text-transform: uppercase; color: #6c6a63; }
.url { margin-left: auto; font-family: Mono; font-size: 18px; color: #2236d6; }
.meta { font-family: Mono; font-size: 16px; letter-spacing: .06em; color: #6c6a63; text-transform: uppercase; }
.sub { margin-top: 24px; font-size: 27px; line-height: 1.38; color: #46453f; max-width: 980px; letter-spacing: -.01em; }
</style></head><body><div class="tape"><span><i></i>NUGET · LIVE</span>LinqContraband ▲ &nbsp; CancelCop ▲ &nbsp; DI Lifetime Analysers ▲ &nbsp; GemGame · App Store &nbsp; Fleet Commander · App Store &nbsp; NoBooze · App Store</div><div class="frame">${body}</div></body></html>`;

const home = page(`
  <div class="top"><span>Portfolio of George Wall</span><span>London, GB</span><span>Co-founder · INFLU</span></div>
  <h1 style="margin-top:34px;font-size:196px">George<br><span style="padding-left:300px">Wall<b>.</b></span></h1>
  <div class="foot">
    <div class="stat"><b>14 yrs</b><span>Asset mgmt &amp; banks</span></div>
    <div class="stat"><b class="hot">${k}</b><span>NuGet downloads</span></div>
    <div class="stat"><b>3</b><span>Apps on the App Store</span></div>
    <div class="url">georgewall.uk</div>
  </div>`);

const article = (a) => page(`
  <div class="top"><span>George Wall · Writing</span><span>${esc(a.kicker)}</span></div>
  <h1 style="margin-top:44px;font-size:${a.title.length > 40 ? 78 : 92}px;line-height:.92;max-width:1060px">${esc(a.title)}</h1>
  <p class="sub">${esc(a.description)}</p>
  <div class="foot"><div class="meta">${esc(a.readingTime)}</div><div class="url">georgewall.uk/writing</div></div>`);

await mkdir(out, { recursive: true });
const browser = await chromium.launch();
const tab = await browser.newPage({ viewport: { width: 1200, height: 630 } });
const render = async (html, file) => {
  await tab.setContent(html, { waitUntil: 'load' });
  await tab.evaluate(() => document.fonts.ready);
  await tab.screenshot({ path: path.join(out, file), type: 'png' });
  console.log('Wrote public/og/' + file);
};
await render(home, 'home-v3.png');
for (const a of ARTICLES) await render(article(a), `writing-${a.slug}-v3.png`);
await browser.close();
