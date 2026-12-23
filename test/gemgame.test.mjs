import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { CLIPS, GEMGAME_OG, HOMES, SHOTS, homeAlternates, homePath } from '../src/data/gemgame.ts';

const onDisk = (src) => path.join(process.cwd(), 'public', src);

test('every GemGame language has its own path, tag and search listing', () => {
  for (const key of ['slug', 'lang', 'name', 'title', 'description']) {
    assert.equal(new Set(HOMES.map((h) => h[key])).size, HOMES.length, `duplicate ${key}`);
  }
  for (const h of HOMES) {
    assert.ok(h.title.length <= 60, `${h.lang} title is ${h.title.length} characters`);
    assert.ok(h.description.length <= 180, `${h.lang} description is ${h.description.length} characters`);
  }
});

test('hreflang lists every landing page once, plus x-default on English', () => {
  const alternates = homeAlternates();
  assert.equal(alternates.length, HOMES.length + 1);
  for (const h of HOMES) {
    assert.ok(alternates.some((a) => a.lang === h.lang && a.href.endsWith(homePath(h))));
  }
  assert.match(alternates.at(-1).href, /\/gemgame$/);
});

test('translations carry the same sections as English', () => {
  const shape = (v) =>
    Array.isArray(v) ? v.map(shape) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, shape(x)])) : typeof v;
  const { guidesNote: _en, ...english } = HOMES[0];
  for (const { guidesNote, ...home } of HOMES.slice(1)) {
    assert.ok(guidesNote, `${home.lang} should say the guides are in English`);
    assert.deepEqual(shape(home), shape(english), home.lang);
  }
});

test('GemGame copy stays inside the claims the game can back up', () => {
  const copy = JSON.stringify(HOMES);
  assert.doesNotMatch(copy, /built for VoiceOver|handcrafted|hand-crafted|unlimited lives/i);
});

test('GemGame artwork exists at the size the pages declare', async () => {
  for (const s of Object.values(SHOTS)) {
    const { width, height } = await sharp(onDisk(s.src)).metadata();
    assert.deepEqual([width, height], [s.width, s.height], s.src);
  }
  for (const c of Object.values(CLIPS)) {
    const { width, height } = await sharp(onDisk(c.poster)).metadata();
    assert.deepEqual([width, height], [c.width, c.height], c.poster);
    assert.ok(existsSync(onDisk(c.src)), c.src);
  }
  const og = await sharp(onDisk(GEMGAME_OG)).metadata();
  assert.deepEqual([og.width, og.height], [1200, 630]);
  assert.ok(existsSync(onDisk('/apps/gemgame/icon-1024.png')));
});
