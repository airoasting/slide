#!/usr/bin/env node
/**
 * 템플릿 색인을 만든다. 각 폴더의 template.json에서 고르는 데 필요한 칸만 모아
 * docs/index.json 하나로 묶는다. 에이전트는 이 파일만 읽고 후보를 고른다.
 * 이어서 사이트 카드와 README의 장수, 소개 글을 같은 값으로 맞춘다.
 *
 * 실행: node scripts/build-index.mjs
 */
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';

const HOME = new URL('../', import.meta.url);
const SHELF = new URL('docs/templates/', HOME);
const KEEP = 'slug name aliases tagline mood occasion tone formality density scheme best_for avoid_for slide_count shots ext'.split(' ');

const problems = [];
const cards = readdirSync(SHELF).sort().flatMap(folder => {
  const file = new URL(`${folder}/template.json`, SHELF);
  if (!existsSync(file)) return [];
  const card = JSON.parse(readFileSync(file, 'utf8'));
  if (card.slug !== folder) problems.push(`${folder}: template.json의 slug가 "${card.slug}"로 폴더 이름과 다르다`);
  return [Object.fromEntries(KEEP.filter(k => k in card).map(k => [k, card[k]]))];
});
if (problems.length) { console.error(problems.join('\n')); process.exit(1); }

const index = { schema_version: 1, generated_at: new Date().toISOString(), template_count: cards.length, templates: cards };
writeFileSync(new URL('docs/index.json', HOME), `${JSON.stringify(index, null, 2)}\n`);
console.log(`docs/index.json: 템플릿 ${cards.length}종`);

// 사이트 카드의 장수(slides)와 소개 글(tagline), README의 소개 글을 template.json에 맞춘다. 손으로 고치지 않는다.
const PAGE_PATH = new URL('docs/index.html', HOME);
const page = readFileSync(PAGE_PATH, 'utf8');
let synced = page;
for (const { slug, slide_count, tagline } of cards) {
  const card = new RegExp(`(\\{slug:"${slug}",[\\s\\S]*?\\bslides:)\\d+`);
  if (!card.test(synced)) {
    console.error(`${slug}: docs/index.html에 카드가 없다`);
    process.exit(1);
  }
  synced = synced.replace(card, `$1${slide_count}`);
  const line = new RegExp(`(\\{slug:"${slug}",[\\s\\S]*?\\btagline:")[^"]*`);
  synced = synced.replace(line, (_, head) => head + tagline.replace(/"/g, "'"));
}
if (synced !== page) {
  writeFileSync(PAGE_PATH, synced, 'utf8');
  console.log('Synced slide counts and taglines in docs/index.html.');
}

const README_PATH = new URL('README.md', HOME);
const readme = readFileSync(README_PATH, 'utf8');
let intro = readme;
for (const { slug, tagline } of cards) {
  const quote = new RegExp(`(\\(\\./docs/templates/${slug}/\\)(?:(?!\\n#|\\n> )[\\s\\S])*\\n> )[^\\n]*`);
  if (!quote.test(intro)) console.warn(`${slug}: README에 소개 글이 없다`);
  intro = intro.replace(quote, (_, head) => head + tagline);
}
if (intro !== readme) {
  writeFileSync(README_PATH, intro, 'utf8');
  console.log('Synced taglines in README.md.');
}
