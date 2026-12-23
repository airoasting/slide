#!/usr/bin/env node
/**
 * docs/assets/screenshots의 PNG를 사이트 목록에 쓰는 가벼운 WebP(폭 960px)로 줄여 docs/assets/thumbs에 둔다.
 * screenshot.mjs가 끝나면 저절로 돈다. 따로 돌릴 때: node scripts/build-thumbs.mjs [slug 또는 slug-번호 ...]
 */

import { chromium } from 'playwright';
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ASSETS = join(dirname(fileURLToPath(import.meta.url)), '..', 'docs', 'assets');
const only = process.argv.slice(2);
const files = readdirSync(join(ASSETS, 'screenshots')).filter((f) => {
  const name = f.replace(/\.png$/, '');
  return f.endsWith('.png') && (!only.length || only.includes(name) || only.includes(name.replace(/-\d+$/, '')));
});
mkdirSync(join(ASSETS, 'thumbs'), { recursive: true });

const browser = await chromium.launch();
const queue = files.slice();
await Promise.all(Array.from({ length: 4 }, async () => {
  const page = await browser.newPage();
  for (let f = queue.shift(); f; f = queue.shift()) {
    const png = readFileSync(join(ASSETS, 'screenshots', f)).toString('base64');
    const webp = await page.evaluate(async (src) => {
      const blob = await (await fetch('data:image/png;base64,' + src)).blob();
      const full = await createImageBitmap(blob);
      const w = 960, h = Math.round(full.height * w / full.width);
      const small = await createImageBitmap(full, { resizeWidth: w, resizeHeight: h, resizeQuality: 'high' });
      const c = Object.assign(document.createElement('canvas'), { width: w, height: h });
      c.getContext('2d').drawImage(small, 0, 0);
      return c.toDataURL('image/webp', 0.82).split(',')[1];
    }, png);
    writeFileSync(join(ASSETS, 'thumbs', f.replace(/\.png$/, '.webp')), Buffer.from(webp, 'base64'));
  }
}));
await browser.close();
console.log(`Wrote ${files.length} thumbnails.`);
