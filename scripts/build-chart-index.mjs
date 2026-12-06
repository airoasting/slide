#!/usr/bin/env node
/**
 * docs/charts/charts.js(window.CHART_LIBRARY)에서 차트 목록 docs/charts/index.json을 만든다.
 * 스킬은 차트를 고를 때 이 목록만 읽고, 고른 뒤에 charts.js에서 그 차트의 spec 예시를 읽는다.
 *
 * Run: node scripts/build-chart-index.mjs
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SRC = join(ROOT, 'docs', 'charts', 'charts.js');
const OUT = join(ROOT, 'docs', 'charts', 'index.json');

const ctx = { window: {} };
vm.runInNewContext(readFileSync(SRC, 'utf8'), ctx);
const lib = ctx.window.CHART_LIBRARY;
if (!Array.isArray(lib)) throw new Error('charts.js가 window.CHART_LIBRARY 배열을 만들지 않음');

const ids = new Set();
const charts = lib.map((c, i) => {
  for (const k of ['id', 'type', 'name', 'group', 'level', 'summary', 'useWhen', 'avoidWhen', 'scene', 'spec']) {
    if (c[k] == null || c[k] === '') throw new Error(`${i + 1}번 차트에 ${k}가 없음`);
  }
  if (ids.has(c.id)) throw new Error(`id 중복: ${c.id}`);
  ids.add(c.id);
  return {
    no: i + 1, id: c.id, type: c.type, name: c.name, group: c.group, level: c.level,
    summary: c.summary, useWhen: c.useWhen, avoidWhen: c.avoidWhen, scene: c.scene,
    takeaway: c.spec.card && c.spec.card.takeaway || ''
  };
});

writeFileSync(OUT, JSON.stringify({
  library: 'ztd-charts (MIT) via ztd-charts-html (MIT)',
  bundle: 'docs/vendor/ztd-charts-html.js',
  examples: 'docs/charts/charts.js',
  count: charts.length,
  charts
}, null, 2) + '\n');
console.log(`docs/charts/index.json: ${charts.length} charts`);
