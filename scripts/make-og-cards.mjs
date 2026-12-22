/**
 * Renders the social cards (1200×630 PNG) with the site's own fonts:
 *   public/og/home-v2.png             the homepage / default card
 *   public/og/writing-<slug>.png      one per article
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
  archivo: await font('archivo', 'archivo-latin-wdth-normal.woff2'),
  fraunces: await font('fraunces', 'fraunces-latin-full-italic.woff2'),
  mono: await font('jetbrains-mono', 'jetbrains-mono-latin-wght-normal.woff2'),
};

// PLAYWRIGHT_PATH lets a machine with a global Playwright point at it.
const pw = await import(process.env.PLAYWRIGHT_PATH ?? 'playwright');
const chromium = pw.chromium ?? pw.default.chromium;

const k = `${Math.floor(totalNuGetDownloads(Object.values(NUGET_FALLBACK)) / 1000)}K+`;
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

const page = (body) => `<!doctype html><html><head><style>
@font-face { font-family: Archivo; src: url(${FONTS.archivo}); font-weight: 100 900; font-stretch: 62% 125%; }
@font-face { font-family: Fraunces; font-style: italic; src: url(${FONTS.fraunces}); font-weight: 100 900; }
@font-face { font-family: Mono; src: url(${FONTS.mono}); font-weight: 100 800; }
* { margin: 0; box-sizing: border-box; }
body { width: 1200px; height: 630px; background: #08090b; color: #f3efe6; font-family: Archivo; overflow: hidden; position: relative; }
.grid { position: absolute; inset: 0; background-image: linear-gradient(rgba(243,239,230,.07) 1px, transparent 1px), linear-gradient(90deg, rgba(243,239,230,.07) 1px, transparent 1px); background-size: 72px 72px; -webkit-mask-image: radial-gradient(ellipse 80% 70% at 70% 30%, #000 10%, transparent 75%); }
.glow { position: absolute; right: -180px; top: -260px; width: 820px; height: 820px; background: radial-gradient(closest-side, rgba(255,91,55,.28), transparent 70%); filter: blur(10px); }
.frame { position: absolute; inset: 56px 64px; display: flex; flex-direction: column; }
.top { display: flex; justify-content: space-between; align-items: center; }
.name { display: flex; align-items: center; gap: 14px; font-size: 26px; font-weight: 700; letter-spacing: -.02em; }
.mark { width: 44px; height: 44px; border-radius: 50%; background: #f3efe6; color: #08090b; display: grid; place-items: center; font-size: 15px; font-weight: 800; font-stretch: 110%; }
.kicker { font-family: Mono; font-size: 17px; letter-spacing: .14em; text-transform: uppercase; color: #b3b1ab; display: flex; align-items: center; gap: 12px; }
.kicker::before { content: ""; width: 9px; height: 9px; border-radius: 50%; background: #ff5b37; box-shadow: 0 0 0 5px rgba(255,91,55,.15); }
h1 { font-weight: 700; font-stretch: 108%; letter-spacing: -.045em; line-height: .95; }
h1 em { font-family: Fraunces; font-style: italic; font-weight: 400; color: #ff5b37; font-variation-settings: "opsz" 144, "SOFT" 50, "WONK" 1; letter-spacing: -.02em; }
.foot { margin-top: auto; display: flex; gap: 40px; align-items: flex-end; border-top: 1px solid rgba(243,239,230,.14); padding-top: 26px; }
.stat b { display: block; font-size: 40px; font-weight: 700; font-stretch: 108%; letter-spacing: -.03em; }
.stat span { font-family: Mono; font-size: 15px; letter-spacing: .08em; text-transform: uppercase; color: #82827d; }
.url { margin-left: auto; font-family: Mono; font-size: 18px; color: #7cc8ff; }
.meta { font-family: Mono; font-size: 18px; letter-spacing: .08em; color: #82827d; text-transform: uppercase; }
.sub { margin-top: 22px; font-size: 27px; line-height: 1.4; color: #b3b1ab; max-width: 960px; }
</style></head><body><div class="grid"></div><div class="glow"></div><div class="frame">${body}</div></body></html>`;

const home = page(`
  <div class="top"><div class="name"><span class="mark">GW</span>George Wall</div><div class="kicker">Co-founder of INFLU · London</div></div>
  <h1 style="margin-top:64px;font-size:112px">I build products<br>people <em>actually</em> use.</h1>
  <div class="foot">
    <div class="stat"><b>14 yrs</b><span>Asset mgmt &amp; banks</span></div>
    <div class="stat"><b>${k}</b><span>NuGet downloads</span></div>
    <div class="stat"><b>3</b><span>Apps on the App Store</span></div>
    <div class="url">georgewall.uk</div>
  </div>`);

const article = (a) => page(`
  <div class="top"><div class="name"><span class="mark">GW</span>George Wall</div><div class="kicker">${esc(a.kicker)}</div></div>
  <h1 style="margin-top:56px;font-size:${a.title.length > 40 ? 76 : 88}px;max-width:1040px">${esc(a.title)}</h1>
  <p class="sub">${esc(a.description)}</p>
  <div class="foot"><div class="meta">Writing · ${esc(a.readingTime)}</div><div class="url">georgewall.uk/writing</div></div>`);

await mkdir(out, { recursive: true });
const browser = await chromium.launch();
const tab = await browser.newPage({ viewport: { width: 1200, height: 630 } });
const render = async (html, file) => {
  await tab.setContent(html, { waitUntil: 'load' });
  await tab.evaluate(() => document.fonts.ready);
  await tab.screenshot({ path: path.join(out, file), type: 'png' });
  console.log('Wrote public/og/' + file);
};
await render(home, 'home-v2.png');
for (const a of ARTICLES) await render(article(a), `writing-${a.slug}.png`);
await browser.close();
