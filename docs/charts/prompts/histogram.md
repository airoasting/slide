# 히스토그램 프롬프트

아래 차트와 같은 모양으로 내 데이터를 그려 줘. 필요한 것은 이 글에 모두 있으니 다른 파일이나 URL을 찾지 않는다.

- 쓰임: 표본을 구간별로 집계해 분포와 기준 초과 비율을 보여 주는 차트
- 잘 맞는 경우: 처리 시간처럼 표본 30개 이상의 분포에서 꼬리와 기준 초과가 중요할 때 잘 맞습니다.
- 맞지 않는 경우: 범주를 비교할 때(막대가 맞음)나 표본이 10개 미만일 때는 맞지 않습니다.

## 만드는 법

- 결과는 그대로 열리는 HTML 파일 하나다. 외부 스크립트, 외부 스타일, 차트 라이브러리를 쓰지 않는다. 인라인 SVG와 HTML로 그린다.
- 부록의 완성 HTML이 디자인의 정본이다. 색, 글자 크기와 굵기, 여백, 눈금선, 라벨 위치, 카드 틀을 그대로 따른다.
- 부록의 좌표는 예시 데이터의 것이다. 내 데이터로 바꿀 때는 좌표를 어림하지 말고, 데이터 배열과 눈금 계산식을 담은 인라인 스크립트로 SVG를 그린다. 눈금의 최솟값과 최댓값, 항목 수, 단위도 내 데이터에 맞춘다.
- 스크립트는 전체를 (() => { ... })() 안에 넣는다. 바깥에 const top, name, status처럼 브라우저가 이미 쓰는 이름을 선언하면 오류가 나서 빈 화면이 된다.
- 막대와 면적의 길이는 0에서 시작한다. 라벨이 겹치거나 잘리면 위치를 옮기거나 줄을 나눈다.
- 도형마다 <title>을 넣어 마우스를 올리면 이름과 값이 보이게 한다.

## 글 쓰는 법

- 제목은 명사구로 쓰고, 그 아래 줄에 기간과 단위를 적는다.
- 맨 아래 결론은 데이터에서 다시 계산한 한 문장이다. "~함", "~임"으로 끝낸다. 예시의 문장과 숫자를 남기지 않는다.
- 강조색(--accent)은 결론에 해당하는 항목에만 쓴다. 나머지는 중립색으로 둔다.
- 출처를 적는다. 내가 알려 주지 않으면 "출처: 확인 필요"라고 쓰고, 없는 수치나 출처를 지어내지 않는다.

## 데이터가 없을 때

이 글 끝에 내 데이터가 없으면 되묻기 전에, 예시 데이터로 부록과 같은 차트를 먼저 그린다. 그다음 어떤 항목과 값을 주면 되는지 두세 줄로 알려 준다.

## 예시 데이터

`````json
{
  "type": "histogram",
  "data": [
    {"리드타임":57.9},
    {"리드타임":20},
    {"리드타임":21.6},
    {"리드타임":38.1},
    {"리드타임":46.3},
    {"리드타임":30},
    {"리드타임":37.6},
    {"리드타임":37.1},
    {"리드타임":11.9},
    {"리드타임":36.5},
    {"리드타임":25},
    {"리드타임":15},
    {"리드타임":11.6},
    {"리드타임":11.1},
    {"리드타임":21.5},
    {"리드타임":33.6},
    {"리드타임":36.3},
    {"리드타임":40.6},
    {"리드타임":40.3},
    {"리드타임":33.6},
    {"리드타임":51.7},
    {"리드타임":23.5},
    {"리드타임":28.5},
    {"리드타임":56.2},
    {"리드타임":13.5},
    {"리드타임":28.4},
    {"리드타임":16.1},
    {"리드타임":23.2},
    {"리드타임":27.1},
    {"리드타임":38.3},
    {"리드타임":18.7},
    {"리드타임":36.6},
    {"리드타임":28.8},
    {"리드타임":17.8},
    {"리드타임":20.9},
    {"리드타임":49.3},
    {"리드타임":31.5},
    {"리드타임":22},
    {"리드타임":26},
    {"리드타임":22.7},
    {"리드타임":30.5},
    {"리드타임":43.7},
    {"리드타임":22.2},
    {"리드타임":18.3},
    {"리드타임":17.4},
    {"리드타임":32.4},
    {"리드타임":69},
    {"리드타임":20.6},
    {"리드타임":36.8},
    {"리드타임":36.6},
    {"리드타임":13.7},
    {"리드타임":18.2},
    {"리드타임":43.1},
    {"리드타임":49.8},
    {"리드타임":30.4},
    {"리드타임":17.8},
    {"리드타임":22.9},
    {"리드타임":37.9},
    {"리드타임":23.3},
    {"리드타임":17.4},
    {"리드타임":17.1},
    {"리드타임":24.2},
    {"리드타임":40.6},
    {"리드타임":38},
    {"리드타임":28.9},
    {"리드타임":26.6},
    {"리드타임":24.6},
    {"리드타임":21.3},
    {"리드타임":46.9},
    {"리드타임":56.5},
    {"리드타임":28.5},
    {"리드타임":36.5},
    {"리드타임":21.8},
    {"리드타임":16.6},
    {"리드타임":33.6},
    {"리드타임":19.2},
    {"리드타임":22.9},
    {"리드타임":62.3},
    {"리드타임":15.8},
    {"리드타임":38.3},
    {"리드타임":23.7},
    {"리드타임":23.2},
    {"리드타임":19.3},
    {"리드타임":36.2},
    {"리드타임":16.3},
    {"리드타임":12.7},
    {"리드타임":18.8},
    {"리드타임":32.8},
    {"리드타임":18.8},
    {"리드타임":21.6},
    {"리드타임":37.2},
    {"리드타임":22.8},
    {"리드타임":118.9},
    {"리드타임":25.5},
    {"리드타임":21.9},
    {"리드타임":32.4},
    {"리드타임":34.6},
    {"리드타임":35.3},
    {"리드타임":19.8},
    {"리드타임":10.6},
    {"리드타임":15.6},
    {"리드타임":30.4},
    {"리드타임":16.5},
    {"리드타임":39.1},
    {"리드타임":36.4},
    {"리드타임":21.4},
    {"리드타임":32.6},
    {"리드타임":17.2},
    {"리드타임":25},
    {"리드타임":14.6},
    {"리드타임":14.5},
    {"리드타임":14.9},
    {"리드타임":17},
    {"리드타임":37.1},
    {"리드타임":14.4},
    {"리드타임":48.6},
    {"리드타임":21.8},
    {"리드타임":32.8},
    {"리드타임":18.2},
    {"리드타임":21.6},
    {"리드타임":28.1},
    {"리드타임":22.3},
    {"리드타임":30.6},
    {"리드타임":18.1},
    {"리드타임":30.2},
    {"리드타임":23.8},
    {"리드타임":22.8},
    {"리드타임":27.6},
    {"리드타임":16.8},
    {"리드타임":23.9},
    {"리드타임":19.4},
    {"리드타임":21.9},
    {"리드타임":16.1},
    {"리드타임":31.5},
    {"리드타임":31.9},
    {"리드타임":34.4},
    {"리드타임":36.8},
    {"리드타임":25},
    {"리드타임":45.3},
    {"리드타임":16.7},
    {"리드타임":50.7},
    {"리드타임":53.1},
    {"리드타임":31.7},
    {"리드타임":25.1},
    {"리드타임":27.5},
    {"리드타임":42.7},
    {"리드타임":33.9},
    {"리드타임":15.4},
    {"리드타임":24.6},
    {"리드타임":14.9},
    {"리드타임":38.3},
    {"리드타임":19.1},
    {"리드타임":18},
    {"리드타임":30},
    {"리드타임":38.8},
    {"리드타임":30.9},
    {"리드타임":23.2},
    {"리드타임":13.3},
    {"리드타임":27.5},
    {"리드타임":15.3},
    {"리드타임":22.1},
    {"리드타임":47},
    {"리드타임":44.4},
    {"리드타임":50.5},
    {"리드타임":14.8},
    {"리드타임":25.3},
    {"리드타임":30.2},
    {"리드타임":29.1},
    {"리드타임":16.2},
    {"리드타임":22.4},
    {"리드타임":41.2},
    {"리드타임":36.7},
    {"리드타임":24},
    {"리드타임":37.7},
    {"리드타임":22.7},
    {"리드타임":19.5},
    {"리드타임":25.3},
    {"리드타임":36.8},
    {"리드타임":33.5},
    {"리드타임":28.4},
    {"리드타임":49.7},
    {"리드타임":37.5},
    {"리드타임":21.6},
    {"리드타임":43.7},
    {"리드타임":62},
    {"리드타임":21.9},
    {"리드타임":27.5},
    {"리드타임":25.2},
    {"리드타임":39.7},
    {"리드타임":20.9},
    {"리드타임":37.8},
    {"리드타임":44.7},
    {"리드타임":32.2},
    {"리드타임":33.3},
    {"리드타임":14.7},
    {"리드타임":12.1},
    {"리드타임":32.6},
    {"리드타임":19.3},
    {"리드타임":27.6},
    {"리드타임":38.1},
    {"리드타임":25},
    {"리드타임":12.3},
    {"리드타임":16.5},
    {"리드타임":59.8},
    {"리드타임":22.3},
    {"리드타임":8.6},
    {"리드타임":28.6},
    {"리드타임":57.2},
    {"리드타임":53.4},
    {"리드타임":15.8},
    {"리드타임":48.7},
    {"리드타임":33.6},
    {"리드타임":44.2},
    {"리드타임":44.6},
    {"리드타임":13.5},
    {"리드타임":22.8},
    {"리드타임":19.2},
    {"리드타임":30},
    {"리드타임":26.2},
    {"리드타임":28},
    {"리드타임":38.4},
    {"리드타임":22},
    {"리드타임":30.2},
    {"리드타임":22.3},
    {"리드타임":37.8},
    {"리드타임":10.9},
    {"리드타임":21.9},
    {"리드타임":40.6},
    {"리드타임":35.8},
    {"리드타임":18.2},
    {"리드타임":67},
    {"리드타임":29.5},
    {"리드타임":47.3},
    {"리드타임":24.1},
    {"리드타임":10.8},
    {"리드타임":21.3},
    {"리드타임":45.9},
    {"리드타임":26.7},
    {"리드타임":26.8},
    {"리드타임":21.8}
  ],
  "encoding": {"value":"리드타임"},
  "options": {
    "locale": "ko-KR",
    "highlight": "none",
    "unit": "시간",
    "marks": ["p50","p95"],
    "threshold": {"value":48,"label":"48시간 약속","side":"above"}
  },
  "card": {
    "title": "주문 처리 리드타임 분포",
    "subtitle": "11월 표본 주문 240건, 주문에서 출고까지(시간)",
    "takeaway": "주문 240건 중 20건(8.3%)이 48시간 약속을 넘김",
    "legend": [{"label":"약속 초과","color":"accent"},{"label":"약속 이내","color":"neutral"}],
    "source": "가상 데이터"
  }
}
`````

## 부록. 완성 HTML

`````html
<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>주문 처리 리드타임 분포</title>
<style>
:root {
  --panel: #FFFAEF;
  --ink: #3A2516;
  --muted: #73593F;
  --dim: #BBA98A;
  --accent: #CF331F;
  --accent-text: #B3261A;
  --line: #E8DCC2;
  --line2: #F1E8D3;
  --neutral: #DCCFB4;
  --font: "Pretendard Variable", Pretendard, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", system-ui, -apple-system, sans-serif;
  --radius: 4px;
}
body { margin: 0; padding: 24px; background: #fff; }
svg { display: block; overflow: visible; }
.card { max-width: 720px; margin: 0 auto; }
.c1 { fill: var(--muted); font-size: 10.5px; font-weight: 400; text-anchor: end; font-variant-numeric: tabular-nums }
.c2 { stroke: var(--line); stroke-width: 1; opacity: 1 }
.c3 { opacity: 1 }
.c4 { fill: var(--neutral) }
.c5 { fill: var(--accent) }
.c6 { fill: var(--panel); opacity: 0.92 }
.c7 { fill: var(--muted); font-size: 10.5px; font-weight: 400; text-anchor: middle; font-variant-numeric: tabular-nums }
</style>
</head>
<body>
<section style="background: var(--panel); color: var(--ink); border: 1px solid var(--line); border-radius: var(--radius); padding: 20px 20px 16px; display: flex; flex-direction: column; gap: 12px; box-sizing: border-box; font-family: var(--font); word-break: keep-all; text-wrap: balance" class="card">
<header style="display: flex; flex-direction: column; gap: 6px">
<div style="display: flex; align-items: center; gap: 10px"><h3 style="margin: 0px; font-size: 22px; font-weight: 800; color: var(--ink); letter-spacing: -0.5px; line-height: 1.3; flex: 1 1 0%; overflow: hidden; text-overflow: ellipsis">주문 처리 리드타임 분포</h3></div>
<div style="display: flex; align-items: center; justify-content: space-between; gap: 4px 12px; flex-wrap: wrap; min-height: 18px"><span style="font-size: 12.5px; color: var(--muted); line-height: 1.4">11월 표본 주문 240건, 주문에서 출고까지(시간)</span>
<ul aria-label="범례" style="display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 4px 12px; margin: 0px; padding: 0px; list-style: none">
<li style="display: inline-flex; align-items: center; gap: 6px; font-size: 11.5px; color: var(--muted); line-height: 1.3"><span style="width: 9px; height: 9px; flex: 0 0 auto; border-radius: 2.5px; background: var(--accent)"></span><span>약속 초과</span></li>
<li style="display: inline-flex; align-items: center; gap: 6px; font-size: 11.5px; color: var(--muted); line-height: 1.3"><span style="width: 9px; height: 9px; flex: 0 0 auto; border-radius: 2.5px; background: var(--neutral); box-shadow: inset 0 0 0 1px var(--line2)"></span><span>약속 이내</span></li></ul></div></header>
<div style="flex: 1 1 0%; display: flex; flex-direction: column; justify-content: center">
<div aria-label="주문 처리 리드타임 분포" style="width: 100%; font-family: var(--font); color: var(--ink)">
<svg viewBox="0 0 678 340" width="100%" preserveAspectRatio="xMidYMid meet" style="font-family: inherit">
<g>
<g>
<line x1="26" x2="678" y1="318.5" y2="318.5" stroke="var(--dim)" stroke-width="1" shape-rendering="crispEdges" opacity="0.7"/>
<text x="20" y="318.5" dy="0.35em" class="c1">0</text></g>
<g>
<line x1="26" x2="678" y1="260.5" y2="260.5" shape-rendering="crispEdges" class="c2"/>
<text x="20" y="260.5" dy="0.35em" class="c1">10</text></g>
<g>
<line x1="26" x2="678" y1="202.5" y2="202.5" shape-rendering="crispEdges" class="c2"/>
<text x="20" y="202.5" dy="0.35em" class="c1">20</text></g>
<g>
<line x1="26" x2="678" y1="144.5" y2="144.5" shape-rendering="crispEdges" class="c2"/>
<text x="20" y="144.5" dy="0.35em" class="c1">30</text></g>
<g>
<line x1="26" x2="678" y1="86.5" y2="86.5" shape-rendering="crispEdges" class="c2"/>
<text x="20" y="86.5" dy="0.35em" class="c1">40</text></g>
<g>
<line x1="26" x2="678" y1="28.5" y2="28.5" shape-rendering="crispEdges" class="c2"/>
<text x="20" y="28.5" dy="0.35em" class="c1">50</text></g></g>
<g pointer-events="none" class="c3">
<path d="M30.5,312.2H53.3A2,2 0 0 1 55.3,314.2V318H28.5V314.2A2,2 0 0 1 30.5,312.2Z" class="c4"/></g>
<g pointer-events="none" class="c3">
<path d="M58.3,202H81.2A2,2 0 0 1 83.2,204V318H56.3V204A2,2 0 0 1 58.3,202Z" class="c4"/></g>
<g pointer-events="none" class="c3">
<path d="M86.2,91.8H109A2,2 0 0 1 111,93.8V318H84.2V93.8A2,2 0 0 1 86.2,91.8Z" class="c4"/></g>
<g pointer-events="none" class="c3">
<path d="M114,45.4H136.8A2,2 0 0 1 138.8,47.4V318H112V47.4A2,2 0 0 1 114,45.4Z" class="c4"/></g>
<g pointer-events="none" class="c3">
<path d="M141.8,138.2H164.6A2,2 0 0 1 166.6,140.2V318H139.8V140.2A2,2 0 0 1 141.8,138.2Z" class="c4"/></g>
<g pointer-events="none" class="c3">
<path d="M169.6,138.2H192.5A2,2 0 0 1 194.5,140.2V318H167.6V140.2A2,2 0 0 1 169.6,138.2Z" class="c4"/></g>
<g pointer-events="none" class="c3">
<path d="M197.5,132.4H220.3A2,2 0 0 1 222.3,134.4V318H195.5V134.4A2,2 0 0 1 197.5,132.4Z" class="c4"/></g>
<g pointer-events="none" class="c3">
<path d="M225.3,242.6H248.1A2,2 0 0 1 250.1,244.6V318H223.3V244.6A2,2 0 0 1 225.3,242.6Z" class="c4"/></g>
<g pointer-events="none" class="c3">
<path d="M253.1,254.2H267.3V318H251.1V256.2A2,2 0 0 1 253.1,254.2Z" class="c4"/>
<path d="M267.3,254.2H275.9A2,2 0 0 1 277.9,256.2V318H267.3V254.2Z" class="c5"/></g>
<g pointer-events="none" class="c3">
<path d="M280.9,289H303.8A2,2 0 0 1 305.8,291V318H278.9V291A2,2 0 0 1 280.9,289Z" class="c5"/></g>
<g pointer-events="none" class="c3">
<path d="M308.8,289H331.6A2,2 0 0 1 333.6,291V318H306.8V291A2,2 0 0 1 308.8,289Z" class="c5"/></g>
<g pointer-events="none" class="c3">
<path d="M336.6,306.4H359.4A2,2 0 0 1 361.4,308.4V318H334.6V308.4A2,2 0 0 1 336.6,306.4Z" class="c5"/></g>
<g pointer-events="none" class="c3">
<path d="M364.4,306.4H387.2A2,2 0 0 1 389.2,308.4V318H362.4V308.4A2,2 0 0 1 364.4,306.4Z" class="c5"/></g>
<g pointer-events="none" class="c3"></g>
<g pointer-events="none" class="c3"></g>
<g pointer-events="none" class="c3"></g>
<g pointer-events="none" class="c3"></g>
<g pointer-events="none" class="c3"></g>
<g pointer-events="none" class="c3"></g>
<g pointer-events="none" class="c3"></g>
<g pointer-events="none" class="c3"></g>
<g pointer-events="none" class="c3"></g>
<g pointer-events="none" class="c3">
<path d="M642.7,312.2H665.5A2,2 0 0 1 667.5,314.2V318H640.7V314.2A2,2 0 0 1 642.7,312.2Z" class="c5"/></g>
<g pointer-events="none" class="c3">
<line x1="149" x2="149" y1="21" y2="318" stroke="var(--ink)" stroke-width="1.4"/>
<line x1="267.3" x2="267.3" y1="21" y2="318" stroke="var(--accent)" stroke-width="1.5"/>
<line x1="288.3" x2="288.3" y1="21" y2="318" stroke="var(--ink)" stroke-width="1.4" stroke-dasharray="4 3"/>
<g>
<rect x="82.9" y="6" width="70.2" height="15" rx="5" class="c6"/>
<text x="118" y="13.5" dy="0.35em" font-size="10" fill="var(--ink)" text-anchor="middle" font-weight="700" style="font-variant-numeric: tabular-nums">p50 26.8시간</text></g>
<g>
<rect x="178.5" y="6" width="92.8" height="15" rx="5" class="c6"/>
<text x="224.9" y="13.5" dy="0.35em" font-size="10" fill="var(--accent-text)" text-anchor="middle" font-weight="700" style="font-variant-numeric: tabular-nums">48시간 약속 48시간</text></g>
<g>
<rect x="284.3" y="6" width="70.2" height="15" rx="5" class="c6"/>
<text x="319.4" y="13.5" dy="0.35em" font-size="10" fill="var(--ink)" text-anchor="middle" font-weight="700" style="font-variant-numeric: tabular-nums">p95 51.8시간</text></g></g>
<g>
<text x="55.8" y="329" dy="0.35em" class="c7">10</text>
<text x="111.5" y="329" dy="0.35em" class="c7">20</text>
<text x="167.1" y="329" dy="0.35em" class="c7">30</text>
<text x="222.8" y="329" dy="0.35em" class="c7">40</text>
<text x="278.4" y="329" dy="0.35em" class="c7">50</text>
<text x="334.1" y="329" dy="0.35em" class="c7">60</text>
<text x="389.7" y="329" dy="0.35em" class="c7">70</text>
<text x="445.4" y="329" dy="0.35em" class="c7">80</text>
<text x="501" y="329" dy="0.35em" class="c7">90</text>
<text x="556.7" y="329" dy="0.35em" class="c7">100</text>
<text x="612.3" y="329" dy="0.35em" class="c7">110</text>
<text x="668" y="329" dy="0.35em" class="c7">120</text></g></svg></div></div>
<p style="margin: 0px; font-size: 12px; color: var(--muted); line-height: 1.4">출처: 가상 데이터</p>
<footer style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; margin-top: 2px"><span style="font-size: 17px; font-weight: 800; color: var(--ink); letter-spacing: -0.3px; line-height: 1.3">주문 240건 중 20건(8.3%)이 48시간 약속을 넘김</span></footer></section>
</body>
</html>
`````

## 내 데이터

