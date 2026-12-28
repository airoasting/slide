#!/usr/bin/env node
/**
 * Renders assets/og-image.html (Korean, site) and assets/og-image-en.html (English, README) to PNG at 1200×630 @2x DPR.
 * Run after screenshot.mjs --en and screenshot-charts.mjs --en, whose pictures the English one uses.
 */

import { chromium } from 'playwright';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(__dirname, '..');
const NAMES = ['og-image', 'og-image-en'];

const VIEWPORT = { width: 1200, height: 630 };
const DPR = 2;

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: VIEWPORT, deviceScaleFactor: DPR });
await Promise.all(NAMES.map(async (name) => {
  const page = await ctx.newPage();
  await page.goto(pathToFileURL(join(REPO_ROOT, 'docs', 'assets', `${name}.html`)).href, { waitUntil: 'networkidle', timeout: 60_000 });
  await page.evaluate(() => document.fonts?.ready.then(() => {}));
  await page.waitForTimeout(250);
  const out = join(REPO_ROOT, 'docs', 'assets', `${name}.png`);
  await page.screenshot({ path: out, clip: { x: 0, y: 0, ...VIEWPORT } });
  console.log(`Wrote ${out}`);
}));

await ctx.close();
await browser.close();
