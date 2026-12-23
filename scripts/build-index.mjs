#!/usr/bin/env node
/**
 * Builds the library-wide index.json from every templates/<slug>/template.json.
 *
 * The agent reads ONLY this index file when deciding which template to use,
 * then reads the chosen template's HTML. Keeps context cost flat as the
 * library grows: with 100+ templates, the index is still a few KB.
 *
 * Run: node scripts/build-index.mjs
 */

import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { join, dirname, basename } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(__dirname, '..');
const TEMPLATES_DIR = join(REPO_ROOT, 'docs', 'templates');
const OUT_PATH = join(REPO_ROOT, 'docs', 'index.json');

// Only include the fields the matcher actually uses.
// Keep the index tight so the agent's context stays cheap.
const PROJECTED_FIELDS = [
  'slug',
  'name',
  'aliases',
  'tagline',
  'mood',
  'occasion',
  'tone',
  'formality',
  'density',
  'scheme',
  'best_for',
  'avoid_for',
  'slide_count',
  'shots',
  'ext'
];

function pick(obj, keys) {
  const out = {};
  for (const k of keys) if (k in obj) out[k] = obj[k];
  return out;
}

function isDir(p) {
  try { return statSync(p).isDirectory(); } catch { return false; }
}

const slugs = readdirSync(TEMPLATES_DIR).filter(name => isDir(join(TEMPLATES_DIR, name)));

const entries = [];
const errors = [];

for (const slug of slugs) {
  const metaPath = join(TEMPLATES_DIR, slug, 'template.json');
  try {
    const raw = readFileSync(metaPath, 'utf8');
    const meta = JSON.parse(raw);

    if (meta.slug !== slug) {
      errors.push(`${slug}: template.json slug "${meta.slug}" does not match folder name`);
      continue;
    }

    entries.push(pick(meta, PROJECTED_FIELDS));
  } catch (err) {
    errors.push(`${slug}: ${err.message}`);
  }
}

if (errors.length) {
  console.error('Errors building index:');
  for (const e of errors) console.error('  ' + e);
  process.exit(1);
}

entries.sort((a, b) => a.slug.localeCompare(b.slug));

const out = {
  schema_version: 1,
  generated_at: new Date().toISOString(),
  template_count: entries.length,
  templates: entries
};

writeFileSync(OUT_PATH, JSON.stringify(out, null, 2) + '\n', 'utf8');
console.log(`Wrote ${OUT_PATH} with ${entries.length} templates.`);

// 사이트 카드의 장수(slides)를 template.json의 slide_count에 맞춘다. 손으로 고치지 않는다.
const PAGE_PATH = join(REPO_ROOT, 'docs', 'index.html');
const page = readFileSync(PAGE_PATH, 'utf8');
let synced = page;
for (const { slug, slide_count } of entries) {
  const card = new RegExp(`(\\{slug:"${slug}",[\\s\\S]*?\\bslides:)\\d+`);
  if (!card.test(synced)) {
    console.error(`${slug}: docs/index.html에 카드가 없다`);
    process.exit(1);
  }
  synced = synced.replace(card, `$1${slide_count}`);
}
if (synced !== page) {
  writeFileSync(PAGE_PATH, synced, 'utf8');
  console.log('Synced slide counts in docs/index.html.');
}
