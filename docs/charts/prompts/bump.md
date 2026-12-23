# 범프 차트 프롬프트

아래 차트와 같은 모양으로 내 데이터를 그려 줘. 필요한 것은 이 글에 모두 있으니 다른 파일이나 URL을 찾지 않는다.

- 쓰임: 시점별 순위를 연결해 순위 변동을 추적하는 차트
- 잘 맞는 경우: 시장 점유율 순위처럼 몇 위인가가 핵심일 때 잘 맞습니다.
- 맞지 않는 경우: 순위 사이 값의 차이가 중요할 때는 맞지 않습니다.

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
  "type": "bump",
  "data": [
    {"분기":"2025년 1분기","회사":"자사","순위":5},
    {"분기":"2025년 1분기","회사":"경쟁사 A","순위":1},
    {"분기":"2025년 1분기","회사":"경쟁사 B","순위":2},
    {"분기":"2025년 1분기","회사":"경쟁사 C","순위":3},
    {"분기":"2025년 1분기","회사":"경쟁사 D","순위":4},
    {"분기":"2025년 1분기","회사":"경쟁사 E","순위":6},
    {"분기":"2025년 2분기","회사":"자사","순위":5},
    {"분기":"2025년 2분기","회사":"경쟁사 A","순위":1},
    {"분기":"2025년 2분기","회사":"경쟁사 B","순위":2},
    {"분기":"2025년 2분기","회사":"경쟁사 C","순위":4},
    {"분기":"2025년 2분기","회사":"경쟁사 D","순위":3},
    {"분기":"2025년 2분기","회사":"경쟁사 E","순위":6},
    {"분기":"2025년 3분기","회사":"자사","순위":4},
    {"분기":"2025년 3분기","회사":"경쟁사 A","순위":1},
    {"분기":"2025년 3분기","회사":"경쟁사 B","순위":2},
    {"분기":"2025년 3분기","회사":"경쟁사 C","순위":3},
    {"분기":"2025년 3분기","회사":"경쟁사 D","순위":5},
    {"분기":"2025년 3분기","회사":"경쟁사 E","순위":6},
    {"분기":"2025년 4분기","회사":"자사","순위":4},
    {"분기":"2025년 4분기","회사":"경쟁사 A","순위":1},
    {"분기":"2025년 4분기","회사":"경쟁사 B","순위":3},
    {"분기":"2025년 4분기","회사":"경쟁사 C","순위":2},
    {"분기":"2025년 4분기","회사":"경쟁사 D","순위":5},
    {"분기":"2025년 4분기","회사":"경쟁사 E","순위":6},
    {"분기":"2026년 1분기","회사":"자사","순위":3},
    {"분기":"2026년 1분기","회사":"경쟁사 A","순위":1},
    {"분기":"2026년 1분기","회사":"경쟁사 B","순위":2},
    {"분기":"2026년 1분기","회사":"경쟁사 C","순위":4},
    {"분기":"2026년 1분기","회사":"경쟁사 D","순위":5},
    {"분기":"2026년 1분기","회사":"경쟁사 E","순위":6},
    {"분기":"2026년 2분기","회사":"자사","순위":3},
    {"분기":"2026년 2분기","회사":"경쟁사 A","순위":1},
    {"분기":"2026년 2분기","회사":"경쟁사 B","순위":2},
    {"분기":"2026년 2분기","회사":"경쟁사 C","순위":4},
    {"분기":"2026년 2분기","회사":"경쟁사 D","순위":6},
    {"분기":"2026년 2분기","회사":"경쟁사 E","순위":5},
    {"분기":"2026년 3분기","회사":"자사","순위":2},
    {"분기":"2026년 3분기","회사":"경쟁사 A","순위":1},
    {"분기":"2026년 3분기","회사":"경쟁사 B","순위":3},
    {"분기":"2026년 3분기","회사":"경쟁사 C","순위":4},
    {"분기":"2026년 3분기","회사":"경쟁사 D","순위":6},
    {"분기":"2026년 3분기","회사":"경쟁사 E","순위":5},
    {"분기":"2026년 4분기","회사":"자사","순위":2},
    {"분기":"2026년 4분기","회사":"경쟁사 A","순위":1},
    {"분기":"2026년 4분기","회사":"경쟁사 B","순위":3},
    {"분기":"2026년 4분기","회사":"경쟁사 C","순위":5},
    {"분기":"2026년 4분기","회사":"경쟁사 D","순위":4},
    {"분기":"2026년 4분기","회사":"경쟁사 E","순위":6}
  ],
  "encoding": {"x":"분기","series":"회사","rank":"순위"},
  "options": {"locale":"ko-KR","highlight":"자사"},
  "card": {
    "title": "시장 점유율 순위",
    "subtitle": "분기별 국내 점유율 순위(위)",
    "takeaway": "자사 점유율 순위가 8개 분기 만에 5위에서 2위로 세 계단 오름",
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
<title>시장 점유율 순위</title>
<style>
:root {
  --panel: #FFFAEF;
  --ink: #3A2516;
  --muted: #73593F;
  --accent: #CF331F;
  --line: #E8DCC2;
  --neutral-strong: #A08A6B;
  --font: "Pretendard Variable", Pretendard, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", system-ui, -apple-system, sans-serif;
  --radius: 4px;
}
body { margin: 0; padding: 24px; background: #fff; }
svg { display: block; overflow: visible; }
.card { max-width: 720px; margin: 0 auto; }
.c1 { opacity: 1 }
.c2 { fill: none; stroke: var(--neutral-strong); stroke-width: 2; stroke-opacity: 0.6; stroke-linecap: round; stroke-linejoin: round }
.c3 { fill: var(--panel); stroke: var(--neutral-strong); stroke-width: 1.6; opacity: 1 }
.c4 { fill: var(--accent); stroke: var(--accent); stroke-width: 0; opacity: 1 }
.c5 { fill: var(--muted); font-size: 11px; font-weight: 500; text-anchor: end; font-variant-numeric: tabular-nums }
.c6 { fill: var(--muted); font-size: 11px; font-weight: 500; text-anchor: start; font-variant-numeric: tabular-nums }
.c7 { fill: var(--muted); font-size: 10.5px; font-weight: 500; text-anchor: middle; font-variant-numeric: tabular-nums }
</style>
</head>
<body>
<section style="background: var(--panel); color: var(--ink); border: 1px solid var(--line); border-radius: var(--radius); padding: 20px 20px 16px; display: flex; flex-direction: column; gap: 12px; box-sizing: border-box; font-family: var(--font); word-break: keep-all; text-wrap: balance" class="card">
<header style="display: flex; flex-direction: column; gap: 6px">
<div style="display: flex; align-items: center; gap: 10px"><h3 style="margin: 0px; font-size: 22px; font-weight: 800; color: var(--ink); letter-spacing: -0.5px; line-height: 1.3; flex: 1 1 0%; overflow: hidden; text-overflow: ellipsis">시장 점유율 순위</h3></div>
<div style="display: flex; align-items: center; justify-content: space-between; gap: 4px 12px; flex-wrap: wrap; min-height: 18px"><span style="font-size: 12.5px; color: var(--muted); line-height: 1.4">분기별 국내 점유율 순위(위)</span></div></header>
<div style="flex: 1 1 0%; display: flex; flex-direction: column; justify-content: center">
<div aria-label="시장 점유율 순위" style="width: 100%; font-family: var(--font); color: var(--ink)">
<svg viewBox="0 0 678 340" width="100%" preserveAspectRatio="xMidYMid meet" style="font-family: inherit">
<g pointer-events="none" class="c1">
<path d="M55.5,12C81.6,12 107.7,12 133.7,12C159.8,12 185.9,12 211.9,12C238,12 264.1,12 290.1,12C316.2,12 342.3,12 368.3,12C394.4,12 420.5,12 446.5,12C472.6,12 498.7,12 524.7,12C550.8,12 576.9,12 603,12" class="c2"/>
<circle cx="55.5" cy="12" r="3.4" class="c3"/>
<circle cx="133.7" cy="12" r="3.4" class="c3"/>
<circle cx="211.9" cy="12" r="3.4" class="c3"/>
<circle cx="290.1" cy="12" r="3.4" class="c3"/>
<circle cx="368.3" cy="12" r="3.4" class="c3"/>
<circle cx="446.5" cy="12" r="3.4" class="c3"/>
<circle cx="524.7" cy="12" r="3.4" class="c3"/>
<circle cx="602.9" cy="12" r="3.4" class="c3"/></g>
<g pointer-events="none" class="c1">
<path d="M55.5,72.8C81.6,72.8 107.7,72.8 133.7,72.8C159.8,72.8 185.9,72.8 211.9,72.8C238,72.8 264.1,133.6 290.1,133.6C316.2,133.6 342.3,72.8 368.3,72.8C394.4,72.8 420.5,72.8 446.5,72.8C472.6,72.8 498.7,133.6 524.7,133.6C550.8,133.6 576.9,133.6 603,133.6" class="c2"/>
<circle cx="55.5" cy="72.8" r="3.4" class="c3"/>
<circle cx="133.7" cy="72.8" r="3.4" class="c3"/>
<circle cx="211.9" cy="72.8" r="3.4" class="c3"/>
<circle cx="290.1" cy="133.6" r="3.4" class="c3"/>
<circle cx="368.3" cy="72.8" r="3.4" class="c3"/>
<circle cx="446.5" cy="72.8" r="3.4" class="c3"/>
<circle cx="524.7" cy="133.6" r="3.4" class="c3"/>
<circle cx="602.9" cy="133.6" r="3.4" class="c3"/></g>
<g pointer-events="none" class="c1">
<path d="M55.5,133.6C81.6,153.9 107.7,194.4 133.7,194.4C159.8,194.4 185.9,153.9 211.9,133.6C238,113.3 264.1,72.8 290.1,72.8C316.2,72.8 342.3,194.4 368.3,194.4C394.4,194.4 420.5,194.4 446.5,194.4C472.6,194.4 498.7,194.4 524.7,194.4C550.8,194.4 576.9,234.9 603,255.2" class="c2"/>
<circle cx="55.5" cy="133.6" r="3.4" class="c3"/>
<circle cx="133.7" cy="194.4" r="3.4" class="c3"/>
<circle cx="211.9" cy="133.6" r="3.4" class="c3"/>
<circle cx="290.1" cy="72.8" r="3.4" class="c3"/>
<circle cx="368.3" cy="194.4" r="3.4" class="c3"/>
<circle cx="446.5" cy="194.4" r="3.4" class="c3"/>
<circle cx="524.7" cy="194.4" r="3.4" class="c3"/>
<circle cx="602.9" cy="255.2" r="3.4" class="c3"/></g>
<g pointer-events="none" class="c1">
<path d="M55.5,194.4C81.6,174.1 107.7,133.6 133.7,133.6C159.8,133.6 185.9,255.2 211.9,255.2C238,255.2 264.1,255.2 290.1,255.2C316.2,255.2 342.3,255.2 368.3,255.2C394.4,255.2 420.5,316 446.5,316C472.6,316 498.7,316 524.7,316C550.8,316 576.9,234.9 603,194.4" class="c2"/>
<circle cx="55.5" cy="194.4" r="3.4" class="c3"/>
<circle cx="133.7" cy="133.6" r="3.4" class="c3"/>
<circle cx="211.9" cy="255.2" r="3.4" class="c3"/>
<circle cx="290.1" cy="255.2" r="3.4" class="c3"/>
<circle cx="368.3" cy="255.2" r="3.4" class="c3"/>
<circle cx="446.5" cy="316" r="3.4" class="c3"/>
<circle cx="524.7" cy="316" r="3.4" class="c3"/>
<circle cx="602.9" cy="194.4" r="3.4" class="c3"/></g>
<g pointer-events="none" class="c1">
<path d="M55.5,316C81.6,316 107.7,316 133.7,316C159.8,316 185.9,316 211.9,316C238,316 264.1,316 290.1,316C316.2,316 342.3,316 368.3,316C394.4,316 420.5,255.2 446.5,255.2C472.6,255.2 498.7,255.2 524.7,255.2C550.8,255.2 576.9,295.7 603,316" class="c2"/>
<circle cx="55.5" cy="316" r="3.4" class="c3"/>
<circle cx="133.7" cy="316" r="3.4" class="c3"/>
<circle cx="211.9" cy="316" r="3.4" class="c3"/>
<circle cx="290.1" cy="316" r="3.4" class="c3"/>
<circle cx="368.3" cy="316" r="3.4" class="c3"/>
<circle cx="446.5" cy="255.2" r="3.4" class="c3"/>
<circle cx="524.7" cy="255.2" r="3.4" class="c3"/>
<circle cx="602.9" cy="316" r="3.4" class="c3"/></g>
<g pointer-events="none" class="c1">
<path d="M55.5,255.2C81.6,255.2 107.7,255.2 133.7,255.2C159.8,255.2 185.9,194.4 211.9,194.4C238,194.4 264.1,194.4 290.1,194.4C316.2,194.4 342.3,133.6 368.3,133.6C394.4,133.6 420.5,133.6 446.5,133.6C472.6,133.6 498.7,72.8 524.7,72.8C550.8,72.8 576.9,72.8 603,72.8" fill="none" stroke="var(--accent)" stroke-opacity="1" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
<circle cx="55.5" cy="255.2" r="4.6" class="c4"/>
<circle cx="133.7" cy="255.2" r="4.6" class="c4"/>
<circle cx="211.9" cy="194.4" r="4.6" class="c4"/>
<circle cx="290.1" cy="194.4" r="4.6" class="c4"/>
<circle cx="368.3" cy="133.6" r="4.6" class="c4"/>
<circle cx="446.5" cy="133.6" r="4.6" class="c4"/>
<circle cx="524.7" cy="72.8" r="4.6" class="c4"/>
<circle cx="602.9" cy="72.8" r="4.6" class="c4"/></g>
<g class="c1">
<text x="45.5" y="255.2" dy="0.35em" font-size="11" fill="var(--ink)" text-anchor="end" font-weight="800" style="font-variant-numeric: tabular-nums">자사</text>
<text x="612.9" y="72.8" dy="0.35em" font-size="11" fill="var(--ink)" text-anchor="start" font-weight="800" style="font-variant-numeric: tabular-nums">2위 자사</text></g>
<g class="c1">
<text x="45.5" y="12" dy="0.35em" class="c5">경쟁사 A</text>
<text x="612.9" y="12" dy="0.35em" class="c6">1위 경쟁사 A</text></g>
<g class="c1">
<text x="45.5" y="72.8" dy="0.35em" class="c5">경쟁사 B</text>
<text x="612.9" y="133.6" dy="0.35em" class="c6">3위 경쟁사 B</text></g>
<g class="c1">
<text x="45.5" y="133.6" dy="0.35em" class="c5">경쟁사 C</text>
<text x="612.9" y="255.2" dy="0.35em" class="c6">5위 경쟁사 C</text></g>
<g class="c1">
<text x="45.5" y="194.4" dy="0.35em" class="c5">경쟁사 D</text>
<text x="612.9" y="194.4" dy="0.35em" class="c6">4위 경쟁사 D</text></g>
<g class="c1">
<text x="45.5" y="316" dy="0.35em" class="c5">경쟁사 E</text>
<text x="612.9" y="316" dy="0.35em" class="c6">6위 경쟁사 E</text></g>
<g>
<g>
<text x="55.5" y="330" dy="0.35em" class="c7">2025년 1분기</text></g>
<g>
<text x="133.7" y="330" dy="0.35em" class="c7">2025년 2분기</text></g>
<g>
<text x="211.9" y="330" dy="0.35em" class="c7">2025년 3분기</text></g>
<g>
<text x="290.1" y="330" dy="0.35em" class="c7">2025년 4분기</text></g>
<g>
<text x="368.3" y="330" dy="0.35em" class="c7">2026년 1분기</text></g>
<g>
<text x="446.5" y="330" dy="0.35em" class="c7">2026년 2분기</text></g>
<g>
<text x="524.7" y="330" dy="0.35em" class="c7">2026년 3분기</text></g>
<g>
<text x="602.9" y="330" dy="0.35em" class="c7">2026년 4분기</text></g></g></svg></div></div>
<p style="margin: 0px; font-size: 12px; color: var(--muted); line-height: 1.4">출처: 가상 데이터</p>
<footer style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; margin-top: 2px"><span style="font-size: 17px; font-weight: 800; color: var(--ink); letter-spacing: -0.3px; line-height: 1.3">자사 점유율 순위가 8개 분기 만에 5위에서 2위로 세 계단 오름</span></footer></section>
</body>
</html>
`````

## 내 데이터

