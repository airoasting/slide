#!/usr/bin/env node
/**
 * README와 사이트에 쓰는 템플릿 화면을 docs/assets/screenshots/<slug>-<장>.png로 찍는다.
 * 모든 템플릿은 16:9 무대(.sl-frame) 안의 .slide를 window.showSlide(i)로 넘기므로 한 가지 방식으로 찍는다.
 *
 * 전체:   node scripts/screenshot.mjs
 * 일부만: node scripts/screenshot.mjs strategy-atlas-3 jogakbo   (장 하나 또는 템플릿 하나)
 * 영어 표지: node scripts/screenshot.mjs --en   (영어 리드미용. 문구는 scripts/en/slides.mjs, 저장은 docs/assets/screenshots/en/<slug>-1.webp)
 * 다른 폴더에 저장: SHOTS_DIR=/경로 node scripts/screenshot.mjs
 */
import { chromium } from 'playwright';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { SLIDES } from './en/slides.mjs';

const HOME = new URL('../', import.meta.url);
const EN = process.argv.includes('--en');
const OUT = process.env.SHOTS_DIR || decodeURI(new URL(EN ? 'docs/assets/screenshots/en' : 'docs/assets/screenshots', HOME).pathname);
const TABS = 6;

// 대표 장은 사이트 카드(docs/index.html)의 shots 한 곳에서만 정한다.
const MANIFEST = [...readFileSync(new URL('docs/index.html', HOME), 'utf8').matchAll(/\{slug:"([^"]+)"[\s\S]*?shots:\[([^\]]+)\]/g)]
  .map(([, slug, shots]) => ({ slug, shots: shots.split(',').map(Number) }));

const want = process.argv.slice(2).filter(a => a !== '--en');
const every = EN ? Object.keys(SLIDES).map(slug => ({ slug, no: 1, id: `${slug}-1` })) : MANIFEST.flatMap(({ slug, shots }) => shots.map(no => ({ slug, no, id: `${slug}-${no}` })));
const jobs = want.length ? every.filter(j => want.includes(j.slug) || want.includes(j.id)) : every;
const lost = want.filter(w => !every.some(j => w === j.slug || w === j.id));
if (lost.length) { console.error(`목록에 없는 이름: ${lost.join(', ')}`); process.exit(1); }

/** 한 장을 띄워 무대만 찍는다. */
async function shoot(tab, { slug, no, id }) {
  await tab.goto(new URL(`docs/templates/${slug}/template.html?mode=slide`, HOME).href, { waitUntil: 'networkidle' });
  await tab.addStyleTag({ content: '.sl-nav { display: none !important }' });
  const total = await tab.evaluate(async i => {
    await document.fonts.ready;
    window.showSlide(i);
    return document.querySelectorAll('.sl-frame .slide').length;
  }, no - 1);
  if (no > total) throw new Error(`${total}장뿐이다`);
  await tab.waitForTimeout(2600); // 숫자가 오르고 막대가 자라는 움직임이 끝날 때까지
  if (EN) return english(tab, slug, id);
  await tab.locator('.sl-frame').screenshot({ path: `${OUT}/${id}.png` });
}

/** 표지의 글자 조각을 영어로 바꿔 찍는다. 한국어가 남거나 글이 화면 밖으로 나가면 알린다. */
async function english(tab, slug, id) {
  const left = await tab.evaluate(async pairs => {
    const words = new Map(pairs), cover = document.querySelector('.sl-frame .slide'), walk = document.createTreeWalker(cover, NodeFilter.SHOW_TEXT), nodes = [];
    while (walk.nextNode()) nodes.push(walk.currentNode);
    document.documentElement.lang = 'en';
    for (const n of nodes) {
      const ko = n.data.trim().replace(/\s+/g, ' '), en = words.get(ko);
      if (en != null) n.data = n.data.match(/^\s*/)[0] + en + n.data.match(/\s*$/)[0];
    }
    await document.fonts.ready;
    const frame = document.querySelector('.sl-frame').getBoundingClientRect();
    return nodes.filter(n => n.data.trim() && n.parentElement.getClientRects().length && !n.parentElement.closest('style, script')).flatMap(n => {
      const r = document.createRange(); r.selectNodeContents(n);
      const b = r.getBoundingClientRect();
      return /[가-힣]/.test(n.data) ? [`한국어 "${n.data.trim()}"`] : b.right > frame.right + 1 || b.bottom > frame.bottom + 1 || b.left < frame.left - 1 ? [`화면 밖 "${n.data.trim()}"`] : [];
    });
  }, SLIDES[slug]);
  const png = (await tab.locator('.sl-frame').screenshot()).toString('base64');
  const webp = await tab.evaluate(async src => {
    const bmp = await createImageBitmap(await (await fetch('data:image/png;base64,' + src)).blob(), { resizeWidth: 1600, resizeQuality: 'high' });
    const c = document.createElement('canvas');
    c.width = bmp.width; c.height = bmp.height;
    c.getContext('2d').drawImage(bmp, 0, 0);
    return c.toDataURL('image/webp', 0.9).split(',')[1];
  }, png);
  writeFileSync(`${OUT}/${id}.webp`, Buffer.from(webp, 'base64'));
  if (left.length) throw new Error(left.join(', '));
}

mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch();
const context = await browser.newContext({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 2 });
const failed = [], line = jobs.slice();
await Promise.all(Array.from({ length: Math.min(TABS, jobs.length) }, async () => {
  const tab = await context.newPage();
  for (let job; (job = line.shift());) {
    try { await shoot(tab, job); console.log(job.id); }
    catch (e) { failed.push(`${job.id}: ${String(e.message).split('\n')[0]}`); }
  }
}));
await browser.close();
console.log(`${jobs.length - failed.length} / ${jobs.length}장 저장: ${OUT}`);
if (failed.length) { console.error(failed.join('\n')); process.exit(1); }
