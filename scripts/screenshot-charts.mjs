#!/usr/bin/env node
/**
 * README에 쓰는 차트 화면을 docs/assets/charts/<id>.webp로 찍는다.
 * 차트 페이지(docs/charts/index.html)의 카드에서 차트 칸만 16:10으로 찍으므로 사이트와 같은 그림이 나온다.
 * 차트를 고치면 다시 돌린다.
 *
 * 전체:   node scripts/screenshot-charts.mjs
 * 일부만: node scripts/screenshot-charts.mjs waterfall sankey
 * 영어판: node scripts/screenshot-charts.mjs --en   (영어 리드미용. 문구는 scripts/en/charts.mjs, 저장은 docs/assets/charts/en/)
 */
import { chromium } from 'playwright';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { CARDS, SCALE, WORDS } from './en/charts.mjs';

const HOME = new URL('../', import.meta.url);
const EN = process.argv.includes('--en');
const OUT = decodeURI(new URL(EN ? 'docs/assets/charts/en' : 'docs/assets/charts', HOME).pathname);
const all = JSON.parse(readFileSync(new URL('docs/charts/index.json', HOME), 'utf8')).charts.map(c => c.id);
const want = process.argv.slice(2).filter(a => a !== '--en');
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
/** 영어판: 차트 설정의 카드 글을 바꾸고 낱말 표를 붙인다. 숫자는 그대로 둔다. */
function toEnglish({ CARDS, SCALE, WORDS }) {
  for (const c of window.CHART_LIBRARY) {
    const [title, subtitle, takeaway, key] = CARDS[c.id];
    if (key && !takeaway.includes(key)) throw new Error(`${c.id}: 결론에 없는 강조 말`);
    c.spec.card = { title, subtitle, takeaway, key, source: 'Fictional data' };
    c.spec.words = WORDS;
    const s = SCALE[c.id];
    if (s) { c.spec.options.unit = s.unit; c.spec.data.forEach(r => s.fields.forEach(f => { r[f] = +(r[f] * s.by).toFixed(6); })); }
  }
}

const failed = [], line = (want.length ? want : all).slice();
await Promise.all(Array.from({ length: Math.min(5, line.length) }, async () => {
  const page = await context.newPage();
  if (EN) await page.route('**/charts/charts.js*', async route => route.fulfill({ contentType: 'text/javascript', body: `${readFileSync(new URL('docs/charts/charts.js', HOME), 'utf8')};(${toEnglish})(${JSON.stringify({ CARDS, SCALE, WORDS })});` }));
  await page.goto(new URL('docs/charts/index.html', HOME).href, { waitUntil: 'networkidle' });
  if (EN) await page.evaluate(() => { document.documentElement.lang = 'en'; });
  await page.evaluate(() => document.fonts.ready);
  for (let id; (id = line.shift());) {
    try {
      const box = page.locator(`[id="${id}"] .chart-box`);
      await box.scrollIntoViewIfNeeded();
      await box.locator('svg, .sc').first().waitFor({ timeout: 8000 });
      await page.waitForTimeout(1200); // 그려지는 움직임이 끝날 때까지
      const korean = EN ? await box.evaluate(el => [...el.querySelectorAll('text, p, .sc-key span')].map(e => e.textContent).filter(t => /[가-힣]/.test(t))) : [];
      if (korean.length) failed.push(`${id}: 한국어가 남았다 ${korean.join(' / ')}`);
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
}));
await browser.close();
console.log(`${(want.length || all.length) - failed.length}장 저장: ${OUT}`);
if (failed.length) { console.error(failed.join('\n')); process.exit(1); }
