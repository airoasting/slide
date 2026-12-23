#!/usr/bin/env node
/**
 * 사이트 배포용 단독 프롬프트를 만든다.
 *
 * docs/templates/<slug>/prompt.md(규칙)에 template.html(실제 디자인)과
 * 형제 파일(deck-stage.js, styles.css)까지 합쳐 부록으로 붙이고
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
  '3. 슬라이드마다 서로 다른 차트나 비주얼을 써서 넘길 때마다 구분되게 한다. 시사점이 여러 개여도 같은 막대 차트를 반복하지 않는다. 이웃한 두 슬라이드는 같은 차트 형태나 같은 레이아웃을 쓰지 않는다. 예외는 배치 틀이다. 왼쪽 차트와 오른쪽 지표 카드처럼 같은 분할 틀이라도 그 안의 차트 종류가 다르면 이웃에 둘 수 있다. 템플릿 본문이 이웃 장의 예외를 따로 정해 두었으면 본문을 따른다. 같은 차트 형태가 꼭 필요하면 정렬, 강조할 막대, 주석 위치를 바꿔 결론이 다르게 보이게 한다.',
  '4. 템플릿에 없는 차트도 만들 수 있다. 템플릿의 색 변수, 폰트, 선 굵기, 라벨 크기, 축과 격자 스타일 안에서 인라인 SVG나 HTML과 CSS로 그린다. 새 색을 들이지 않는다. 외부 차트 라이브러리와 외부 스크립트는 쓰지 않는다. 본문에 차트 50종이나 `slide-charts.js`를 불러오는 규칙이 있어도 따르지 않는다. 사용자가 차트 프롬프트를 함께 붙였으면 그 안의 완성 HTML을 옮겨 오고, 색은 이 템플릿의 색으로 바꾼다.',
  '5. 액센트 색은 결론을 보여 주는 값 하나나 한 묶음에만 준다. 나머지는 템플릿의 중립색으로 둔다.',
  '6. 차트 위 제목에는 결론을 쓴다. 다만 장의 헤드라인이 결론을 말하는 템플릿에서는 헤드라인이 그 역할을 하며, 차트 안에 결론 제목을 따로 두지 않는다. 축이나 범례에는 단위를, 슬라이드 아래에는 출처를 적는다.',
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
      ? '7. 슬라이드는 16:9다. 부록 A의 `<deck-stage>`가 1920×1080 화면을 창 크기에 맞춰 줄이고 남는 곳은 검정으로 칠한다. 우측 하단 조작 바(이전, 쪽수, 다음, 전체화면)를 그대로 둔다. 화면에서는 모든 장이 세로로 쌓여 스크롤로 넘기고, 전체화면(F 키)에서 한 장씩 발표한다. 이 동작은 부록 A 안에 든 deck-stage 스크립트가 맡는다. 새 슬라이드는 1920×1080 px 기준으로 그린다.'
      : '7. 슬라이드는 16:9다. 부록 A는 모든 내용을 16:9 무대(`<div class="sl-frame">`) 안에 두고, 창 비율이 달라도 무대 바깥은 검정으로 칠한다. 이 무대와 우측 하단 조작 바(`.sl-fs.sl-nav`: 이전, 쪽수, 다음, 전체화면, F 키)를 그대로 둔다. 화면에서는 조작 바 코드가 모든 장을 16:9 칸에 세로로 쌓아 스크롤로 넘기게 하고, 전체화면에서 한 장씩 발표하게 한다. 새 덱도 `window.showSlide(i)`(0부터, 현재 장 번호를 갱신)를 두고, 한 장에 필요한 요소는 모두 그 장 안에 둔다. 새 슬라이드의 크기 단위는 창 기준인 vw, vh가 아니라 무대 기준인 cqw, cqh를 쓴다.',
  ];
  lines.push('8. 헤드라인은 `~함`·`~임`으로 끝낸다(예: "2026년 1~8월 매출은 전년 대비 5.9% 증가함", "인건비 비중이 3분기 연속 하락함"). 본문 문장은 명사형 종결로 맞추되, `~함`·`~임`과 함께 동사와 형용사의 명사형 `~(으)ㅁ`(있음, 없음, 막음, 메움, 나눔)도 허용한다. 라벨과 카드 제목은 명사형으로 쓴다. 콘텐츠 장의 서브타이틀은 문장이 아니라 명사형이다. 무엇을, 어떤 단위로, 언제 기준으로 보여 주는지 적는다(예: "제품군별 3개년 기여 이익(억 원, 2026~2028년)"). "기여는 첫해 -12억 원임" 같은 문장은 서브타이틀에 두지 않고 콘텐츠 영역의 주석이나 요약 줄로 옮긴다. 헤드라인은 헤더 위쪽, 서브타이틀은 콘텐츠 영역 바로 위(1600×900 기준 44~52px 간격)에 두고, 헤드라인은 한 줄을 원칙으로 하고(넘치면 글자를 줄이지 말고 문장을 줄인다), 1600×900 기준 44~48px 굵게(700 이상) 쓴다. 서브타이틀은 22~26px, 굵기 700, 덱의 본문 잉크색(회색이나 강조색이 아님)이다. 헤드라인과 서브타이틀 사이는 32px 이상 띄운다. 서브타이틀이 헤드라인이나 콘텐츠의 제목(차트, 표, 카드 제목)과 같은 말을 되풀이하면 그 장은 예외로 서브타이틀을 두지 않는다(슬라이드에 data-hd-nosub, 헤드라인과 콘텐츠 위치는 그대로). 헤드라인 위치, 서브타이틀 위치, 콘텐츠 영역의 세로 시작선과 끝선은 덱 안의 모든 콘텐츠 장에서 같다. 표지의 덱 제목만은 문장이 아닌 명사구로 쓰고(예: "구매 혁신 전략"), 표지의 주장은 표지 부제에 둔다. 본문이나 부록 A의 예시가 `~습니다`로 되어 있어도 이 규칙을 따른다. 예외는 둘이다. 사용자가 `~습니다`를 명시할 때, 그리고 사람의 말(편지 본문, 직접 인용, 사과, 감사와 끝인사)이다. 사람의 말은 높임말 `~습니다`로 쓴다("감사함"이 아니라 "감사합니다"). 디자인이 가벼워도 문장은 임원에게 보고하는 전문적인 말투로 쓴다. 구어, 느낌표, 말장난, 감성 문구를 쓰지 않고, 대상과 수치와 비교 기준을 적는다.');
  lines.push('9. 슬라이드 안에는 쪽 번호("04 / 10" 같은 것)와 장 번호를 두지 않는다. 쪽수는 화면 오른쪽 아래 조작 바에만 보인다. 타임코드, 버전 번호, 호수처럼 내용과 무관한 장식용 메타도 넣지 않는다. 다른 장을 가리킬 때는 장 이름을 쓴다.');
  lines.push('10. 주석, 출처, 각주는 1600×900 기준 12px로 통일하고(굵기 400, 보조 회색), 그 밖의 글자는 15px 이상이다. 글꼴은 Pretendard 하나다(`\'Pretendard Variable\', Pretendard, sans-serif`). 위계는 굵기와 크기로 만들고, 표와 지표의 숫자에는 `font-variant-numeric: tabular-nums`를 준다.');
  lines.push('11. 회사 이름과 로고 자리에는 사용자의 회사를 넣는다. 부록 A의 `AI ROASTING`과 `Slide Library`는 견본 표기이므로 결과물에 남기지 않는다. 사용자가 회사 이름을 주지 않으면 그 요소를 지운다. 예시에 나오는 회사명, 인명, 숫자, 출처도 모두 사용자의 내용으로 바꾼다. 본문의 `{회사 이름}`은 이 자리를 뜻한다.');
  let n = 12;
  if (siblings.length) {
    lines.push(`${n++}. 본문에 나오는 ${sib}는 부록 A 안에 이미 들어 있다. 본문에 이 파일을 불러오는 태그를 그대로 두라는 말이 있어도, 결과물에는 불러오는 태그가 아니라 부록 A의 내용을 그대로 둔다. 결과는 이것까지 담은 HTML 한 파일이다.`);
  }
  lines.push(`${n++}. 사용자가 주제나 내용을 주지 않고 이 문서만 보냈으면 되묻기 전에, 이 템플릿이 맞는 상황으로 가상의 주제를 하나 정해 5장짜리 견본 덱을 먼저 만든다. 표지에 가상 데이터임을 밝힌다. 그다음 주제, 청중, 장수, 꼭 넣을 숫자를 알려 달라고 짧게 묻는다.`);
  lines.push(`${n++}. 사용자가 주제를 하나라도 주면 되묻지 말고 첫 답에서 완성된 HTML을 낸다. 본문의 "모호하면 한 번 되묻는다", "자료를 먼저 요청한다", "이런 발표에는 이 템플릿을 고르지 않는다"보다 이 규칙이 앞선다. 주제가 템플릿의 원래 쓰임과 다르거나 숫자가 적어도, 받은 내용으로 채울 수 있는 레이아웃을 골라 만들고 맞지 않는 장과 그 스크립트는 뺀다. 모르는 숫자는 지어내지 않고 빼거나 "확인 필요"로 적는다. 장수가 없으면 내용에 맞게 정한다. 더 받으면 좋은 자료는 HTML 뒤에 세 줄 안으로 적는다.`);
  lines.push(`${n++}. 결과를 한 번에 낼 분량이 걱정되면 쓰지 않는 슬라이드의 HTML은 뺀다. \`<style>\`과 스크립트는 줄이거나 "나머지는 같음"이라고 생략하지 않는다. 답이 중간에 끊겨 이어 쓸 때는 앞 답의 마지막 글자 바로 다음 글자부터 쓴다. 이미 쓴 글자를 한 글자도 되풀이하지 않고, 인사말이나 코드 블록 표시도 새로 붙이지 않는다. 앞뒤 답을 그대로 이어 붙였을 때 한 파일이 되어야 한다. 파일을 다룰 수 있는 환경이면 부록 A를 파일로 저장한 뒤 고친다.`);
  lines.push(`${n++}. 스크립트를 새로 더할 때는 전체를 \`(() => { ... })()\` 안에 넣는다. 바깥에 \`const top\`, \`name\`, \`status\`처럼 브라우저가 이미 쓰는 이름을 선언하면 오류가 나서 화면이 비게 된다.`);
  lines.push(`${n}. 본문과 이 절이 어긋나면 이 절을 따른다. 다만 본문이 같은 항목에 더 엄격한 기준을 정하면(예: 헤드라인 한 줄을 예외 없는 규칙으로 정함) 본문을 따른다.`, '', ...CHART_RULES, '', '---', '', '');
  return lines.join('\n');
}

// 50종이 함께 쓰는 조작 바와 화면 맞춤 코드에서 설명 주석과 들여쓰기를 뺀다.
// 받은 AI가 이 코드를 그대로 다시 써야 해서, 길면 답이 중간에 끊긴다. 동작은 같다.
// 템플릿마다 다른 코드의 주석은 AI에게 필요한 안내라서 건드리지 않는다.
function lean(code) {
  const out = [];
  let inComment = false;
  for (const line of code.split('\n')) {
    let s = line.trim();
    if (inComment || s.startsWith('/*')) {
      const end = s.indexOf('*/', inComment ? 0 : 2);
      inComment = end < 0;
      if (inComment) continue;
      s = s.slice(end + 2).trim();
    }
    if (s && !s.startsWith('//')) out.push(s);
  }
  return out.join('\n');
}
function leanShared(html) {
  const block = (m, open, tag, code, close) => code.includes('`') ? m : `${open}\n${lean(code)}\n${close}`;
  html = html.replace(/(<(style|script) id="sl-[^"]*"[^>]*>)([\s\S]*?)(<\/\2>)/g, block);
  const at = html.search(/<!-- 슬라이드 조작 바/);
  if (at < 0) return html;
  const tail = html.slice(at)
    .replace(/^<!--[\s\S]*?-->/, '<!-- 슬라이드 조작 바. 그대로 둔다. -->')
    .replace(/(<(style|script)\b[^>]*>)([\s\S]*?)(<\/\2>)/g, block);
  return html.slice(0, at) + tail;
}

const slugs = readdirSync(TEMPLATES_DIR).filter(n => isDir(join(TEMPLATES_DIR, n))).sort();
const errors = [];
let total = 0;

for (const slug of slugs) {
  const dir = join(TEMPLATES_DIR, slug);
  try {
    const meta = JSON.parse(readFileSync(join(dir, 'template.json'), 'utf8'));
    const prompt = readFileSync(join(dir, 'prompt.md'), 'utf8').trimEnd();
    let html = readFileSync(join(dir, 'template.html'), 'utf8').trimEnd();
    const siblings = SIBLINGS.filter(f => existsSync(join(dir, f)));

    // 형제 파일은 HTML 안에 합친다. 받은 사람이 파일을 나눠 저장하지 않아도 그대로 열리게 하기 위해서다.
    for (const f of siblings) {
      const body = readFileSync(join(dir, f), 'utf8').trimEnd();
      const tag = f.endsWith('.js') ? `<script src="${f}"></script>` : `<link rel="stylesheet" href="${f}" />`;
      if (html.split(tag).length !== 2) errors.push(`${slug}: ${tag}가 한 번만 있어야 한다`);
      if (/<\/(script|style)/i.test(body)) errors.push(`${slug}: ${f}에 닫는 태그가 있어 HTML 안에 넣을 수 없다`);
      html = html.replace(tag, () => f.endsWith('.js') ? `<script>\n${body}\n</script>` : `<style>\n${body}\n</style>`);
    }
    html = leanShared(html);
    if (html.includes(FENCE)) errors.push(`${slug}: HTML에 ${FENCE}가 있어 코드 블록이 깨진다`);

    // 제목은 프롬프트 §1이 부르는 이름("너는 `컨설팅 덱(Consulting Deck)` ...")을 쓴다.
    // 사이트에 보이는 이름과 같고, template.json의 내부 이름과는 다를 수 있다.
    const display = (prompt.match(/너는 `([^`]+)`/) || [])[1] || meta.name;
    let out = header(display, siblings) + prompt + '\n\n---\n\n';
    out += '## 부록 A. 원본 템플릿 HTML (`template.html`)\n\n';
    out += '이 HTML이 디자인의 정본이다. 복제한 뒤 내용만 바꾼다.\n\n';
    out += `${FENCE}html\n${html}\n${FENCE}\n`;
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
