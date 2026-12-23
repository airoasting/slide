#!/usr/bin/env node
/**
 * 차트마다 단독으로 작동하는 프롬프트 docs/charts/prompts/<id>.md를 만든다.
 *
 * 왜: 대화창 미리보기는 바깥 스크립트를 막는 곳이 많다. 차트 실행기(slide-charts.js)를
 * 불러오라고 적은 프롬프트는 그런 곳에서 빈 화면이 된다. 그래서 완성된 차트의 HTML과 SVG를
 * 그대로 담아, 받은 AI가 바깥 파일 없이 같은 모양을 다시 그리게 한다.
 *
 * 갱신 기준: charts.js나 slide-charts.js를 고쳤으면 다시 돌린다.
 * Run: node scripts/build-chart-prompts.mjs
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const DOCS = join(dirname(fileURLToPath(import.meta.url)), '..', 'docs');
const OUT = join(DOCS, 'charts', 'prompts');
const FENCE = '`````';

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1000, height: 900 }, reducedMotion: 'reduce' });
await page.setContent('<!doctype html><body></body>');
await page.addScriptTag({ path: join(DOCS, 'vendor', 'slide-charts.js') });
await page.addScriptTag({ path: join(DOCS, 'charts', 'charts.js') });

const charts = await page.evaluate(async () => {
  const boxes = window.CHART_LIBRARY.map(c => {
    if (c.spec.card) delete c.spec.card.number; // 사이트 안의 순번이라 결과물에 필요 없다
    const box = document.createElement('div');
    box.style.width = '720px';
    document.body.appendChild(box);
    window.SlideCharts.render(box, c.spec, { theme: 'light', locale: 'ko-KR', height: 340 });
    return box;
  });
  // 지역을 하나씩 강조하면 그 지역의 테두리(칠 없는 선)가 한 번 더 그려진다. 그것으로 이름과 경계선을 짝짓는다.
  const big = root => [...root.querySelectorAll('svg path')].filter(n => n.getAttribute('d').length > 60);
  // 테두리에는 작은 섬이 빠지므로 가장 긴 조각(본토)으로 견준다
  const mainland = n => n.getAttribute('d').split('Z').sort((a, b) => b.length - a.length)[0];
  const korea = window.CHART_LIBRARY.find(c => c.type === 'choropleth').spec;
  const outlines = korea.data.map(d => d[korea.encoding.region]).map(name => {
    const box = document.createElement('div');
    box.style.width = '720px';
    document.body.appendChild(box);
    window.SlideCharts.render(box, { ...korea, options: { ...korea.options, highlight: name } }, { theme: 'light', locale: 'ko-KR', height: 340 });
    return [name, box];
  });
  await new Promise(r => setTimeout(r, 2500)); // 글자 폭을 재고 다시 그리는 차트가 있다
  const nameOf = new Map(outlines.map(([name, box]) => [mainland(big(box).find(n => n.getAttribute('fill') === 'none')), name]));

  const PAINT = ['fill', 'fill-opacity', 'stroke', 'stroke-width', 'stroke-opacity', 'stroke-dasharray', 'stroke-linecap', 'stroke-linejoin', 'opacity', 'font-size', 'font-weight', 'text-anchor'];
  const DROP = ['tabindex', 'aria-roledescription', 'aria-describedby', 'aria-labelledby', 'aria-live', 'aria-atomic', 'role', 'class', 'aria-hidden'];

  return window.CHART_LIBRARY.map((c, i) => {
    const vars = {};
    const themed = boxes[i].querySelector('[data-ztd-theme]');
    for (const m of themed.getAttribute('style').matchAll(/--ztd-([\w-]+):\s*([^;]+)/g)) vars[m[1]] = m[2].trim();
    const card = boxes[i].querySelector('.ztd-card').cloneNode(true);

    // 조작 단추, 화면 낭독용 사본, 보이지 않는 마우스 영역은 그림에 필요 없다
    card.querySelectorAll('.ztd-btn, .ztd-sr, desc').forEach(n => n.remove());
    card.querySelectorAll('svg [fill="transparent"]').forEach(n => { if (!n.getAttribute('stroke') || n.getAttribute('stroke') === 'none') n.remove(); });
    card.querySelectorAll('svg > title').forEach(n => n.remove());

    // 지도는 지역 이름과 위경도 계산식을 함께 적어야 다른 데이터로 다시 그릴 수 있다
    let project = '';
    if (c.type === 'choropleth') {
      const seen = new Set();
      for (const n of big(card)) {
        const name = nameOf.get(mainland(n));
        if (!name) throw new Error('이름을 찾지 못한 경계선이 있다: ' + n.getAttribute('d').slice(0, 30));
        n.setAttribute('data-region', name);
        seen.add(name);
      }
      if (seen.size !== c.spec.data.length) throw new Error('지역 이름이 겹친다');
    }
    if (c.type === 'symbolMap' || c.type === 'flowMap') {
      const dots = [...card.querySelectorAll('svg circle')].map(n => [+n.getAttribute('cx'), +n.getAttribute('cy')]);
      const known = c.type === 'symbolMap' ? c.spec.data.map(d => [d[c.spec.encoding.lon], d[c.spec.encoding.lat]]) : Object.values(c.spec.options.places);
      project = { dots, known };
    }

    // 색 이름을 줄이고 좌표를 소수 한 자리로 맞춘다
    const short = s => s.replace(/var\(--ztd-([\w-]+)(?:,\s*(?:[^()]|\([^()]*\))*)?\)/g, 'var(--$1)').replace(/-?\d+\.\d{2,}/g, x => String(+(+x).toFixed(Math.abs(+x) < 1 ? 2 : 1)));
    const ids = new Map();
    const all = [card, ...card.querySelectorAll('*')];
    all.forEach(n => { if (n.id) { ids.set(n.id, 'd' + (ids.size + 1)); } });
    for (const n of all) {
      for (const a of [...n.attributes]) {
        if (DROP.includes(a.name)) { n.removeAttribute(a.name); continue; }
        let v = short(a.value);
        for (const [from, to] of ids) v = v.split(from).join(to);
        n.setAttribute(a.name, v);
      }
      if (n.id && !card.innerHTML.includes('#' + n.id)) n.removeAttribute('id');
      const st = (n.getAttribute('style') || '').split(/;\s*/).filter(d => d && !/^(pointer-events|touch-action|cursor|outline|-webkit)/.test(d) && !/^transition/.test(d) && !/^min-(width|height): 0/.test(d));
      st.length ? n.setAttribute('style', st.join('; ')) : n.removeAttribute('style');
    }

    // 되풀이되는 모양은 클래스로 묶는다
    const look = n => {
      const d = [];
      if (n.namespaceURI.endsWith('svg') && n.tagName !== 'svg') for (const p of PAINT) if (n.hasAttribute(p)) d.push(p + ': ' + n.getAttribute(p) + (p === 'font-size' && /^[\d.]+$/.test(n.getAttribute(p)) ? 'px' : ''));
      if (n.getAttribute('style')) d.push(n.getAttribute('style'));
      return d.join('; ');
    };
    const count = new Map();
    all.forEach(n => { const k = look(n); if (k) count.set(k, (count.get(k) || 0) + 1); });
    const names = new Map();
    for (const n of all) {
      const k = look(n);
      if (!k || count.get(k) < 3) continue;
      if (!names.has(k)) names.set(k, 'c' + (names.size + 1));
      if (n.namespaceURI.endsWith('svg')) PAINT.forEach(p => n.removeAttribute(p));
      n.removeAttribute('style');
      n.setAttribute('class', names.get(k));
    }

    card.setAttribute('class', 'card');
    const html = card.outerHTML.replace(/<(rect|path|line|circle|ellipse|polygon|polyline|stop|use)((?:\s[^<>]*)?)><\/\1>/g, '<$1$2/>').replace(/(<(?:g|text|path|rect|line|circle|header|footer|svg|p|div|section|ul|li)[\s>])/g, '\n$1').trim();
    const used = html + [...names.keys()].join(' ');
    const root = Object.entries(vars).filter(([k]) => used.includes('var(--' + k + ')')).map(([k, v]) => '  --' + k + ': ' + v + ';');
    const rules = [...names].map(([k, n]) => '.' + n + ' { ' + k + ' }');
    return { c, root, rules, html, project };
  });
});
await browser.close();

/** 숫자 배열과 짧은 객체는 한 줄로 붙여 데이터를 읽기 쉽게 한다. */
function compact(v, pad = '') {
  const flat = JSON.stringify(v);
  if (v === null || typeof v !== 'object' || flat.length < 110) return flat;
  const inner = pad + '  ';
  const rows = Array.isArray(v) ? v.map(x => inner + compact(x, inner)) : Object.entries(v).map(([k, x]) => `${inner}${JSON.stringify(k)}: ${compact(x, inner)}`);
  const [a, b] = Array.isArray(v) ? '[]' : '{}';
  return `${a}\n${rows.join(',\n')}\n${pad}${b}`;
}

const EXTRA = {
  barRace: '- 이 차트는 시점이 바뀌며 순위가 움직인다. 인라인 스크립트로 시점을 1초 간격으로 넘기고, 재생과 멈춤 단추를 둔다. 아래 HTML은 한 시점의 모습이다.',
};
const MAP = '- 지도 경계선(path의 d)은 아래 HTML에 있는 것을 그대로 옮긴다. 새로 그리거나 외부 지도 파일을 찾지 않는다. 바꾸는 것은 칠하는 색과 점, 선, 라벨이다. 아래 HTML에 없는 지역이나 나라가 필요하면 지도를 지어내지 말고 막대 차트로 바꾸자고 제안한다.';

/** 예시 지점의 위경도와 화면 좌표로 x, y = a + b*경도 + c*위도 를 맞춘다. */
function mapFormula({ dots, known }) {
  const geo = [...known].sort((p, q) => q[1] - p[1]); // 북쪽부터
  const xy = dots.slice(-known.length).sort((p, q) => p[1] - q[1]);
  const fit = k => {
    const m = [0, 1, 2].map(() => [0, 0, 0, 0]);
    geo.forEach(([lon, lat], i) => { const r = [1, lon - 127, lat - 36]; r.forEach((u, y) => { r.forEach((v, x) => { m[y][x] += u * v; }); m[y][3] += u * xy[i][k]; }); });
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) if (i !== j) { const f = m[j][i] / m[i][i]; m[j] = m[j].map((v, x) => v - f * m[i][x]); }
    return m.map((r, i) => r[3] / r[i]);
  };
  const [X, Y] = [fit(0), fit(1)];
  const off = Math.max(...geo.map(([lon, lat], i) => Math.hypot(X[0] + X[1] * (lon - 127) + X[2] * (lat - 36) - xy[i][0], Y[0] + Y[1] * (lon - 127) + Y[2] * (lat - 36) - xy[i][1])));
  if (off > 3) throw new Error(`지도 계산식의 오차가 크다: ${off}`);
  const f = c => `${c[0].toFixed(1)} + ${c[1].toFixed(2)} * (경도 - 127) + ${c[2].toFixed(2)} * (위도 - 36)`.replace(/\+ -/g, '- ');
  return `- 지점의 자리는 이 식으로 구한다. x = ${f(X)}, y = ${f(Y)}. 점과 선은 지도 path와 같은 g 안에 둔다. 위경도를 모르는 곳은 지어내지 말고 나에게 묻는다.`;
}

mkdirSync(OUT, { recursive: true });
for (const { c, root, rules, html, project } of charts) {
  const isMap = ['choropleth', 'symbolMap', 'flowMap'].includes(c.type);
  const doc = `<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${c.spec.card?.title ?? c.name}</title>
<style>
:root {
${root.join('\n')}
}
body { margin: 0; padding: 24px; background: #fff; }
svg { display: block; overflow: visible; }
.card { max-width: 720px; margin: 0 auto; }
${rules.join('\n')}
</style>
</head>
<body>
${html}
</body>
</html>`;
  if (doc.includes(FENCE)) throw new Error(`${c.id}: 코드 블록이 깨진다`);
  const text = `# ${c.name} 프롬프트

아래 차트와 같은 모양으로 내 데이터를 그려 줘. 필요한 것은 이 글에 모두 있으니 다른 파일이나 URL을 찾지 않는다.

- 쓰임: ${c.summary}
- 잘 맞는 경우: ${c.useWhen}
- 맞지 않는 경우: ${c.avoidWhen}

## 만드는 법

- 결과는 그대로 열리는 HTML 파일 하나다. 외부 스크립트, 외부 스타일, 차트 라이브러리를 쓰지 않는다. 인라인 SVG와 HTML로 그린다.
- 부록의 완성 HTML이 디자인의 정본이다. 색, 글자 크기와 굵기, 여백, 눈금선, 라벨 위치, 카드 틀을 그대로 따른다.
- 부록의 좌표는 예시 데이터의 것이다. 내 데이터로 바꿀 때는 좌표를 어림하지 말고, 데이터 배열과 눈금 계산식을 담은 인라인 스크립트로 SVG를 그린다. 눈금의 최솟값과 최댓값, 항목 수, 단위도 내 데이터에 맞춘다.
- 스크립트는 전체를 (() => { ... })() 안에 넣는다. 바깥에 const top, name, status처럼 브라우저가 이미 쓰는 이름을 선언하면 오류가 나서 빈 화면이 된다.
- 막대와 면적의 길이는 0에서 시작한다. 라벨이 겹치거나 잘리면 위치를 옮기거나 줄을 나눈다.
- 도형마다 <title>을 넣어 마우스를 올리면 이름과 값이 보이게 한다.
${isMap ? MAP + '\n' : ''}${c.type === 'choropleth' ? '- 경계선마다 지역 이름이 data-region으로 적혀 있다. 그 이름으로 값을 찾아 칠한다.\n' : ''}${project ? mapFormula(project) + '\n' : ''}${EXTRA[c.type] ? EXTRA[c.type] + '\n' : ''}
## 글 쓰는 법

- 제목은 명사구로 쓰고, 그 아래 줄에 기간과 단위를 적는다.
- 맨 아래 결론은 데이터에서 다시 계산한 한 문장이다. "~함", "~임"으로 끝낸다. 예시의 문장과 숫자를 남기지 않는다.
- 강조색(--accent)은 결론에 해당하는 항목에만 쓴다. 나머지는 중립색으로 둔다.
- 출처를 적는다. 내가 알려 주지 않으면 "출처: 확인 필요"라고 쓰고, 없는 수치나 출처를 지어내지 않는다.

## 데이터가 없을 때

이 글 끝에 내 데이터가 없으면 되묻기 전에, 예시 데이터로 부록과 같은 차트를 먼저 그린다. 그다음 어떤 항목과 값을 주면 되는지 두세 줄로 알려 준다.

## 예시 데이터

${FENCE}json
${compact(c.spec)}
${FENCE}

## 부록. 완성 HTML

${FENCE}html
${doc}
${FENCE}

## 내 데이터

`;
  writeFileSync(join(OUT, `${c.id}.md`), text, 'utf8');
}
console.log(`Wrote ${charts.length} chart prompts.`);
