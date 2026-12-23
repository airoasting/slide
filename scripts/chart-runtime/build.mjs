#!/usr/bin/env node
/**
 * runtime.mjs와 ztd-charts, React를 묶어 docs/vendor/slide-charts.js를 만든다.
 * 갱신 기준: runtime.mjs, theme.mjs, ztd-charts 버전을 바꿨을 때.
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
  target: 'es2020',
  define: { 'process.env.NODE_ENV': '"production"' },
  banner: { js: '/* Slide Library chart runtime. Bundles ztd-charts (MIT, Junhan2) and React (MIT). See slide-charts.LICENSE.txt */' },
});
