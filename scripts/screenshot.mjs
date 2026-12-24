#!/usr/bin/env node
/**
 * README와 사이트에 쓰는 템플릿 화면을 docs/assets/screenshots/<slug>-<장>.png로 찍는다.
 * 모든 템플릿은 16:9 무대(.sl-frame) 안의 .slide를 window.showSlide(i)로 넘기므로 한 가지 방식으로 찍는다.
 *
 * 전체:   node scripts/screenshot.mjs
 * 일부만: node scripts/screenshot.mjs strategy-atlas-3 jogakbo   (장 하나 또는 템플릿 하나)
 * 다른 폴더에 저장: SHOTS_DIR=/경로 node scripts/screenshot.mjs
 */
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';

const HOME = new URL('../', import.meta.url);
const OUT = process.env.SHOTS_DIR || decodeURI(new URL('docs/assets/screenshots', HOME).pathname);
const TABS = 6;

const MANIFEST = [
  { slug: 'consulting-deck',    shots: [1, 2, 3] },
  { slug: 'navy-gold',          shots: [1, 8, 18] },
  { slug: 'navy-library',       shots: [1, 4, 8] },
  { slug: 'bw-typo',            shots: [1, 4, 12] },
  { slug: 'calm-classic',       shots: [1, 4, 8] },
  { slug: 'dialogue-log',       shots: [1, 5, 7] },
  { slug: 'seed-catalog',       shots: [1, 4, 6] },
  { slug: 'moon-almanac',       shots: [1, 3, 5] },
  { slug: 'type-block',         shots: [1, 4, 6] },
  { slug: 'street-banner',      shots: [1, 6, 5] },
  { slug: 'fabric-swatch',      shots: [1, 4, 6] },
  { slug: 'binder-note',        shots: [1, 3, 6] },
  { slug: 'forest-green',       shots: [1, 4, 8] },
  { slug: 'olive-modern',       shots: [1, 4, 8] },
  { slug: 'black-yellow',       shots: [1, 4, 8] },
  { slug: 'abacus-report',      shots: [1, 5, 10] },
  { slug: 'jogakbo',            shots: [1, 3, 7] },
  { slug: 'paper-mobile',       shots: [1, 7, 5] },
  { slug: 'climb-wall',         shots: [1, 6, 7] },
  { slug: 'tray-line',          shots: [1, 4, 7] },
  { slug: 'board-game',         shots: [1, 3, 8] },
  { slug: 'receipt-review',     shots: [1, 3, 5] },
  { slug: 'vending-catalog',    shots: [1, 6, 3] },
  { slug: 'soft-neumorph',      shots: [1, 3, 7] },
  { slug: 'horizon-board',      shots: [1, 5, 8] },
  { slug: 'quarter-trace',      shots: [1, 2, 6] },
  { slug: 'roadshow-tape',    shots: [1, 3, 6] },
  { slug: 'risk-mono',          shots: [1, 3, 4] },
  { slug: 'bulletin-navy',      shots: [1, 6, 8] },
  { slug: 'strategy-atlas',     shots: [3, 5, 9] },
  { slug: 'scenario-fork',       shots: [1, 5, 8] },
  { slug: 'sand-diagram',       shots: [1, 5, 8] },
  { slug: 'marker-brief',       shots: [1, 4, 5] },
  { slug: 'strata-report',        shots: [1, 5, 8] },
  { slug: 'board-preread',      shots: [1, 4, 8] },
  { slug: 'infra-ledger',       shots: [1, 4, 8] },
  { slug: 'overlay-brief',      shots: [1, 4, 8] },
  { slug: 'metro-platform',       shots: [1, 5, 7] },
  { slug: 'ticket-workshop',    shots: [1, 4, 7] },
  { slug: 'figure-report',      shots: [1, 4, 8] },
  { slug: 'isotype-review',     shots: [1, 4, 8] },
  { slug: 'switch-grid',        shots: [1, 4, 8] },
  { slug: 'impact-blocks',      shots: [1, 4, 8] },
  { slug: 'keynote-mono',       shots: [1, 4, 8] },
  { slug: 'vista-cinema',       shots: [1, 4, 8] },
  { slug: 'newsroom-brief',     shots: [1, 4, 8] },
  { slug: 'chapter-pitch',      shots: [1, 4, 8] },
  { slug: 'pmo-status',         shots: [1, 3, 6] },
  { slug: 'townhall-letter',    shots: [1, 6, 9] },
  { slug: 'commercial-review',  shots: [1, 3, 7] },
];

const want = process.argv.slice(2);
const every = MANIFEST.flatMap(({ slug, shots }) => shots.map(no => ({ slug, no, id: `${slug}-${no}` })));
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
  await tab.locator('.sl-frame').screenshot({ path: `${OUT}/${id}.png` });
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
