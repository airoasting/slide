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

// 차트와 비주얼을 고르는 규칙. 데이터 덱에서 시사점마다 같은 막대 차트가
// 반복되고, 무엇을 먼저 봐야 하는지 흐려지던 문제를 막는다.
// 스킬 쪽 정본은 AGENTS.md §5.1이고, 내용을 바꾸면 둘을 함께 고친다.
const CHART_RULES = [
  '## 0.1 차트와 비주얼 고르기',
  '',
  '1. 차트보다 결론을 먼저 정한다. 슬라이드마다 청중이 가장 먼저 봐야 할 한 가지를 한 문장으로 쓴다(무엇이, 무엇과 비교해, 얼마나 다른가). 그 문장을 증명하는 비교가 무엇인지 정한 다음 차트를 고른다.',
  '2. 비교 목적에 맞는 형태를 쓴다.',
  '   - 시간에 따른 변화: 선 차트, 시계열 막대',
  '   - 항목끼리 크기 비교: 가로 막대(큰 값부터 정렬)',
  '   - 구성비와 기여도 분해: 누적 막대, 폭포(브리지) 차트',
  '   - 기준 대비 증감: 0을 기준선으로 둔 양방향 막대',
  '   - 두 시점 비교: 두 점을 선으로 잇는 덤벨 차트',
  '   - 두 지표의 관계: 산점도',
  '   - 순서와 일정: 타임라인, 단계 흐름, 로드맵',
  '   - 숫자 하나가 결론일 때: 큰 숫자 카드',
  '   - 항목별 상태나 등급: 표, 하비볼, 히트맵',
  '3. 슬라이드마다 서로 다른 차트나 비주얼을 써서 넘길 때마다 구분되게 한다. 시사점이 여러 개여도 같은 막대 차트를 반복하지 않는다. 이웃한 두 슬라이드는 같은 차트 형태나 같은 레이아웃을 쓰지 않는다. 같은 형태가 꼭 필요하면 정렬, 강조할 막대, 주석 위치를 바꿔 결론이 다르게 보이게 한다.',
  '4. 템플릿에 없는 차트도 만들 수 있다. 템플릿의 색 변수, 폰트, 선 굵기, 라벨 크기, 축과 격자 스타일 안에서 인라인 SVG나 HTML과 CSS로 그린다. 새 색이나 새 차트 라이브러리를 들이지 않는다. 템플릿이 이미 쓰는 라이브러리는 그대로 쓴다.',
  '5. 액센트 색은 결론을 보여 주는 값 하나나 한 묶음에만 준다. 나머지는 템플릿의 중립색으로 둔다.',
  '6. 차트 위 제목에는 결론을 쓴다. 축이나 범례에는 단위를, 슬라이드 아래에는 출처를 적는다.',
];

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
  lines.push('8. 헤드라인은 `~함`·`~임`으로 끝낸다(예: "2026년 1~8월 매출은 전년 대비 5.9% 증가함", "회복의 조건은 인건비 비중 관리임"). 부제와 본문 문장도 같은 종결로 맞추고, 라벨과 카드 제목은 명사형으로 쓴다. 본문이나 부록 A의 예시가 `~습니다`로 되어 있어도 이 규칙을 따른다. 사용자가 `~습니다`를 명시할 때만 예외다.');
  let n = 9;
  if (siblings.length) {
    lines.push(`${n++}. 부록 A는 ${sib}를 불러온다. 이 파일은 부록 B에 있다. 결과 HTML 옆에 같은 이름으로 함께 저장한다. 파일 하나로 내야 하는 환경이면 해당 태그를 부록 B의 내용을 담은 인라인 \`<script>\`나 \`<style>\`로 바꾼다.`);
  }
  lines.push(`${n}. 본문과 이 절이 어긋나면 이 절을 따른다.`, '', ...CHART_RULES, '', '---', '', '');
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
