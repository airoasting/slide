#!/usr/bin/env node
/**
 * 이 폴더의 차트 코드를 묶어 docs/vendor/slide-charts.js를 만든다.
 * 갱신 기준: kit, card, charts-*, korea, types, runtime 가운데 하나라도 고쳤을 때.
 * Run: cd scripts/chart-runtime && npm install && npm run build
 */
import { build } from 'esbuild';
import { fileURLToPath } from 'node:url';

const here = (path) => fileURLToPath(new URL(path, import.meta.url));

await build({
  entryPoints: [here('./runtime.mjs')],
  outfile: here('../../docs/vendor/slide-charts.js'),
  bundle: true,
  minify: true,
  format: 'iife',
  target: 'es2021',
  charset: 'utf8',
  banner: { js: '/* AI ROASTING Slide Library chart runtime. Source: scripts/chart-runtime */' },
});
