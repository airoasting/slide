#!/usr/bin/env node
/**
 * README에 쓰는 차트 화면을 docs/assets/charts/<id>.webp로 찍는다.
 * 차트 페이지(docs/charts/index.html)의 카드에서 차트 칸만 16:10으로 찍으므로 사이트와 같은 그림이 나온다.
 * 차트를 고치면 다시 돌린다.
 *
 * 전체:   node scripts/screenshot-charts.mjs
 * 일부만: node scripts/screenshot-charts.mjs waterfall sankey
 */
import { chromium } from 'playwright';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const HOME = new URL('../', import.meta.url);
const OUT = decodeURI(new URL('docs/assets/charts', HOME).pathname);
const all = JSON.parse(readFileSync(new URL('docs/charts/index.json', HOME), 'utf8')).charts.map(c => c.id);
const want = process.argv.slice(2);
const lost = want.filter(id => !all.includes(id));
if (lost.length) { console.error(`목록에 없는 차트: ${lost.join(', ')}`); process.exit(1); }

mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch();
const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 1.5, reducedMotion: 'reduce' });
await context.addInitScript(() => addEventListener('DOMContentLoaded', () => {
  const s = document.createElement('style');
  s.textContent = `.grid.chart-grid { display: block !important }
    .chart-card { width: 800px !important; border: 0 !important; border-radius: 0 !important; transform: none !important; margin-bottom: 40px }
    .chart-card .chart-box { height: 500px !important; border: 0 !important } .topbar { display: none !important }`;
  document.head.append(s);
}));
const page = await context.newPage();
await page.goto(new URL('docs/charts/index.html', HOME).href, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
const failed = [];
for (const id of want.length ? want : all) {
  try {
    const box = page.locator(`[id="${id}"] .chart-box`);
    await box.scrollIntoViewIfNeeded();
    await box.locator('svg, .sc').first().waitFor({ timeout: 8000 });
    await page.waitForTimeout(1200); // 그려지는 움직임이 끝날 때까지
    const png = (await box.screenshot()).toString('base64');
    const webp = await page.evaluate(async src => {
      const bmp = await createImageBitmap(await (await fetch('data:image/png;base64,' + src)).blob());
      const c = document.createElement('canvas');
      c.width = bmp.width; c.height = bmp.height;
      c.getContext('2d').drawImage(bmp, 0, 0);
      return c.toDataURL('image/webp', 0.9).split(',')[1];
    }, png);
    writeFileSync(`${OUT}/${id}.webp`, Buffer.from(webp, 'base64'));
  } catch (e) { failed.push(`${id}: ${String(e.message).split('\n')[0]}`); }
}
await browser.close();
console.log(`${(want.length || all.length) - failed.length}장 저장: ${OUT}`);
if (failed.length) { console.error(failed.join('\n')); process.exit(1); }
