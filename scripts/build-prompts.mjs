#!/usr/bin/env node
/**
 * 사이트 배포용 단독 프롬프트를 만든다.
 *
 * docs/templates/<slug>/prompt.md(규칙)에 template.html(실제 디자인)과
 * 형제 파일(deck-stage.js, styles.css)을 부록으로 붙여
 * docs/templates/<slug>/prompt-bundle.md 하나로 묶는다.
 *
 * 왜: 사이트에서 프롬프트만 복사하거나 내려받은 사람은 template.html이 없다.
 * prompt.md에는 클래스 이름만 있고 그 모양을 그리는 CSS가 없어서,
 * 받은 AI가 디자인을 짐작해 새로 그리게 된다.
 *
 * 스킬과는 분리한다. 스킬(AGENTS.md, SKILL.md)은 저장소의 template.html을
 * 직접 읽고, prompt-bundle.md는 읽지 않는다.
 *
 * 갱신 기준: prompt.md, template.html, 형제 파일을 고쳤으면 다시 돌린다.
 * 커밋할 때는 .githooks/pre-commit이 자동으로 돌린다.
 * Run: node scripts/build-prompts.mjs
 */

import { readdirSync, readFileSync, writeFileSync, statSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const TEMPLATES_DIR = join(__dirname, '..', 'docs', 'templates');
const OUT_NAME = 'prompt-bundle.md';
const SIBLINGS = ['deck-stage.js', 'styles.css'];
const FENCE = '`````';

const isDir = p => { try { return statSync(p).isDirectory(); } catch { return false; } };

function header(name, siblings) {
  const sib = siblings.map(s => `\`${s}\``).join('와 ');
  const lines = [
    `# ${name} 슬라이드 프롬프트`,
    '',
    '## 0. 이 문서를 받았을 때 먼저 할 일',
    '',
    `이 문서 하나에 \`${name}\` 템플릿으로 슬라이드를 만드는 데 필요한 것이 모두 들어 있다. §1부터는 규칙이고, 실제 디자인은 부록 A의 원본 HTML이다. 다른 파일이나 URL을 찾지 않는다.`,
    '',
    '1. 덱은 부록 A의 HTML을 복제해서 만든다. 바꾸는 것은 텍스트, 숫자, 차트 값, 슬라이드 수다. `<style>`의 CSS, 클래스 이름, 장식 요소, 스크립트는 그대로 둔다.',
    '2. 본문 규칙만 보고 CSS를 새로 쓰지 않는다. 본문에는 클래스 이름만 있고, 그 모양을 그리는 CSS는 부록 A에만 있다.',
    '3. 본문에서 말하는 "템플릿 HTML", "사용자가 준 HTML", "URL"은, 사용자가 따로 주지 않았다면 부록 A를 뜻한다. 자연어 브리프만 받아도 부록 A에서 출발한다.',
    '4. 이미 만든 다른 덱을 이 디자인으로 바꿔 달라는 요청이면, 그 덱의 HTML 구조를 재사용하지 않는다. 제목, 숫자, 출처 같은 내용만 뽑아 부록 A의 레이아웃에 다시 채운다.',
    '5. 템플릿에 없는 레이아웃이 필요하면 본문의 확장 규칙대로, 부록 A의 CSS 변수와 클래스 문법으로 만든다. 다른 디자인을 들여오지 않는다.',
    '6. 산출물은 HTML 한 파일이 기본이다. 사용자가 PPTX나 파워포인트를 명시할 때만 본문의 PPTX 규칙을 따른다.',
    siblings.includes('deck-stage.js')
      ? '7. 슬라이드는 16:9다. 부록 A의 `<deck-stage>`가 1920×1080 화면을 창 크기에 맞춰 줄이고 남는 곳은 비워 둔다. 하단 조작 바(이전, 쪽수, 다음, Reset, 전체화면)를 그대로 둔다. 새 슬라이드는 1920×1080 px 기준으로 그린다.'
      : '7. 슬라이드는 16:9다. 부록 A는 모든 내용을 16:9 무대(`<div class="sl-frame">`) 안에 두고, 창 비율이 달라도 남는 곳은 비워 둔다. 이 무대와 우측 하단 전체화면 버튼(`.sl-fs`, F 키)을 그대로 둔다. 새 슬라이드의 크기 단위는 창 기준인 vw, vh가 아니라 무대 기준인 cqw, cqh를 쓴다.',
  ];
  let n = 8;
  if (siblings.length) {
    lines.push(`${n++}. 부록 A는 ${sib}를 불러온다. 이 파일은 부록 B에 있다. 결과 HTML 옆에 같은 이름으로 함께 저장한다. 파일 하나로 내야 하는 환경이면 해당 태그를 부록 B의 내용을 담은 인라인 \`<script>\`나 \`<style>\`로 바꾼다.`);
  }
  lines.push(`${n}. 본문과 이 절이 어긋나면 이 절을 따른다.`, '', '---', '', '');
  return lines.join('\n');
}

const slugs = readdirSync(TEMPLATES_DIR).filter(n => isDir(join(TEMPLATES_DIR, n))).sort();
const errors = [];
let total = 0;

for (const slug of slugs) {
  const dir = join(TEMPLATES_DIR, slug);
  try {
    const meta = JSON.parse(readFileSync(join(dir, 'template.json'), 'utf8'));
    const prompt = readFileSync(join(dir, 'prompt.md'), 'utf8').trimEnd();
    const html = readFileSync(join(dir, 'template.html'), 'utf8').trimEnd();
    const siblings = SIBLINGS.filter(f => existsSync(join(dir, f)));

    for (const [label, body] of [['template.html', html], ...siblings.map(f => [f, readFileSync(join(dir, f), 'utf8')])]) {
      if (body.includes(FENCE)) errors.push(`${slug}: ${label}에 ${FENCE}가 있어 코드 블록이 깨진다`);
    }

    // 제목은 프롬프트 §1이 부르는 이름("너는 `맥킨지 네이비(McKinsey Navy)` ...")을 쓴다.
    // 사이트에 보이는 이름과 같고, template.json의 내부 이름과는 다를 수 있다.
    const display = (prompt.match(/너는 `([^`]+)`/) || [])[1] || meta.name;
    let out = header(display, siblings) + prompt + '\n\n---\n\n';
    out += '## 부록 A. 원본 템플릿 HTML (`template.html`)\n\n';
    out += '이 HTML이 디자인의 정본이다. 복제한 뒤 내용만 바꾼다.\n\n';
    out += `${FENCE}html\n${html}\n${FENCE}\n`;
    if (siblings.length) {
      out += '\n## 부록 B. 형제 파일\n\n부록 A가 같은 폴더에서 불러오는 파일이다. 내용을 고치지 않는다.\n';
      for (const f of siblings) {
        const lang = f.endsWith('.js') ? 'js' : 'css';
        out += `\n### \`${f}\`\n\n${FENCE}${lang}\n${readFileSync(join(dir, f), 'utf8').trimEnd()}\n${FENCE}\n`;
      }
    }
    writeFileSync(join(dir, OUT_NAME), out, 'utf8');
    total++;
  } catch (err) {
    errors.push(`${slug}: ${err.message}`);
  }
}

if (errors.length) {
  console.error('Errors building prompt bundles:');
  for (const e of errors) console.error('  ' + e);
  process.exit(1);
}
console.log(`Wrote ${OUT_NAME} for ${total} templates.`);
