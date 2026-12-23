# 라인 차트 프롬프트

아래 차트와 같은 모양으로 내 데이터를 그려 줘. 필요한 것은 이 글에 모두 있으니 다른 파일이나 URL을 찾지 않는다.

- 쓰임: 시간에 따른 지표 추이를 선으로 연결한 기본 차트
- 잘 맞는 경우: 월별 매출처럼 시간 흐름을 보거나 여러 계열의 추세를 견줄 때 잘 맞습니다.
- 맞지 않는 경우: x축이 순서 없는 범주일 때는 맞지 않습니다.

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
  "type": "line",
  "data": [
    {"월":"2026-01","채널":"온라인","매출":42},
    {"월":"2026-01","채널":"매장","매출":78},
    {"월":"2026-01","채널":"B2B","매출":35},
    {"월":"2026-02","채널":"온라인","매출":45},
    {"월":"2026-02","채널":"매장","매출":76},
    {"월":"2026-02","채널":"B2B","매출":36},
    {"월":"2026-03","채널":"온라인","매출":49},
    {"월":"2026-03","채널":"매장","매출":79},
    {"월":"2026-03","채널":"B2B","매출":34},
    {"월":"2026-04","채널":"온라인","매출":52},
    {"월":"2026-04","채널":"매장","매출":77},
    {"월":"2026-04","채널":"B2B","매출":37},
    {"월":"2026-05","채널":"온라인","매출":57},
    {"월":"2026-05","채널":"매장","매출":80},
    {"월":"2026-05","채널":"B2B","매출":38},
    {"월":"2026-06","채널":"온라인","매출":61},
    {"월":"2026-06","채널":"매장","매출":78},
    {"월":"2026-06","채널":"B2B","매출":36},
    {"월":"2026-07","채널":"온라인","매출":66},
    {"월":"2026-07","채널":"매장","매출":79},
    {"월":"2026-07","채널":"B2B","매출":39},
    {"월":"2026-08","채널":"온라인","매출":71},
    {"월":"2026-08","채널":"매장","매출":81},
    {"월":"2026-08","채널":"B2B","매출":38},
    {"월":"2026-09","채널":"온라인","매출":76},
    {"월":"2026-09","채널":"매장","매출":80},
    {"월":"2026-09","채널":"B2B","매출":40},
    {"월":"2026-10","채널":"온라인","매출":83},
    {"월":"2026-10","채널":"매장","매출":82},
    {"월":"2026-10","채널":"B2B","매출":41},
    {"월":"2026-11","채널":"온라인","매출":88},
    {"월":"2026-11","채널":"매장","매출":81},
    {"월":"2026-11","채널":"B2B","매출":40}
  ],
  "encoding": {"x":"월","y":"매출","series":"채널"},
  "options": {"locale":"ko-KR","highlight":"온라인","unit":"억 원","endLabels":true,"area":true},
  "card": {
    "title": "채널별 월 매출 추이",
    "subtitle": "2026년 1~11월 월 매출(억 원)",
    "takeaway": "온라인은 11개월 새 매출이 2.1배로 늘어 10월부터 매장을 앞지름",
    "legend": "auto",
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
<title>채널별 월 매출 추이</title>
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
.c1 { display: inline-flex; align-items: center; gap: 6px; font-size: 11.5px; color: var(--muted); line-height: 1.3 }
.c2 { flex: 0 0 auto }
.c3 { stroke: var(--line); stroke-width: 1; opacity: 1 }
.c4 { fill: var(--muted); font-size: 10.5px; font-weight: 400; text-anchor: end; font-variant-numeric: tabular-nums }
.c5 { opacity: 1 }
.c6 { fill: var(--panel); stroke: var(--neutral-strong); stroke-width: 1.4; opacity: 1 }
.c7 { fill: var(--accent); stroke: var(--accent); stroke-width: 0; opacity: 1 }
.c8 { fill: var(--muted); font-size: 10.5px; font-weight: 400; text-anchor: middle; font-variant-numeric: tabular-nums }
</style>
</head>
<body>
<section style="background: var(--panel); color: var(--ink); border: 1px solid var(--line); border-radius: var(--radius); padding: 20px 20px 16px; display: flex; flex-direction: column; gap: 12px; box-sizing: border-box; font-family: var(--font); word-break: keep-all; text-wrap: balance" class="card">
<header style="display: flex; flex-direction: column; gap: 6px">
<div style="display: flex; align-items: center; gap: 10px"><h3 style="margin: 0px; font-size: 22px; font-weight: 800; color: var(--ink); letter-spacing: -0.5px; line-height: 1.3; flex: 1 1 0%; overflow: hidden; text-overflow: ellipsis">채널별 월 매출 추이</h3></div>
<div style="display: flex; align-items: center; justify-content: space-between; gap: 4px 12px; flex-wrap: wrap; min-height: 18px"><span style="font-size: 12.5px; color: var(--muted); line-height: 1.4">2026년 1~11월 월 매출(억 원)</span>
<ul aria-label="범례" style="display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 4px 12px; margin: 0px; padding: 0px; list-style: none">
<li class="c1">
<svg width="14" height="8" class="c2">
<line x1="1" x2="13" y1="4" y2="4" stroke="var(--accent)" stroke-width="2" stroke-linecap="round"/>
<circle cx="7" cy="4" r="2.2" fill="var(--accent)"/></svg><span>온라인</span></li>
<li class="c1">
<svg width="14" height="8" class="c2">
<line x1="1" x2="13" y1="4" y2="4" stroke="var(--neutral-strong)" stroke-width="2" stroke-linecap="round"/>
<circle cx="7" cy="4" r="2.2" fill="var(--neutral-strong)"/></svg><span>매장</span></li>
<li class="c1">
<svg width="14" height="8" class="c2">
<line x1="1" x2="13" y1="4" y2="4" stroke="var(--neutral-strong)" stroke-width="2" stroke-linecap="round"/>
<circle cx="7" cy="4" r="2.2" fill="var(--neutral-strong)"/></svg><span>B2B</span></li></ul></div></header>
<div style="flex: 1 1 0%; display: flex; flex-direction: column; justify-content: center">
<div aria-label="채널별 월 매출 추이" style="width: 100%; font-family: var(--font); color: var(--ink)">
<svg viewBox="0 0 678 340" width="100%" preserveAspectRatio="xMidYMid meet" style="font-family: inherit"><defs><linearGradient x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stop-color="var(--accent)" stop-opacity="0.28"/><stop offset="100%" stop-color="var(--accent)" stop-opacity="0"/></linearGradient></defs>
<g>
<g>
<line x1="26" x2="639.3" y1="268.5" y2="268.5" shape-rendering="crispEdges" class="c3"/>
<text x="20" y="268.5" dy="0.35em" class="c4">40</text></g>
<g>
<line x1="26" x2="639.3" y1="216.5" y2="216.5" shape-rendering="crispEdges" class="c3"/>
<text x="20" y="216.5" dy="0.35em" class="c4">50</text></g>
<g>
<line x1="26" x2="639.3" y1="165.5" y2="165.5" shape-rendering="crispEdges" class="c3"/>
<text x="20" y="165.5" dy="0.35em" class="c4">60</text></g>
<g>
<line x1="26" x2="639.3" y1="113.5" y2="113.5" shape-rendering="crispEdges" class="c3"/>
<text x="20" y="113.5" dy="0.35em" class="c4">70</text></g>
<g>
<line x1="26" x2="639.3" y1="62.5" y2="62.5" shape-rendering="crispEdges" class="c3"/>
<text x="20" y="62.5" dy="0.35em" class="c4">80</text></g>
<g>
<line x1="26" x2="639.3" y1="10.5" y2="10.5" shape-rendering="crispEdges" class="c3"/>
<text x="20" y="10.5" dy="0.35em" class="c4">90</text></g></g>
<g class="c5">
<path d="M32,71.8C52.5,75.3 73,82.1 93.5,82.1C112,82.1 130.6,66.7 149.1,66.7C169.6,66.7 190.1,77 210.6,77C230.4,77 250.3,61.5 270.1,61.5C290.6,61.5 311.1,71.8 331.7,71.8C351.5,71.8 371.4,68.9 391.2,66.7C411.7,64.3 432.2,56.4 452.7,56.4C473.2,56.4 493.7,61.5 514.2,61.5C534.1,61.5 553.9,51.2 573.8,51.2C594.3,51.2 614.8,54.6 635.3,56.4" fill="none" stroke="var(--neutral-strong)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="32" cy="71.8" r="2.2" class="c6"/>
<circle cx="93.5" cy="82.1" r="2.2" class="c6"/>
<circle cx="149.1" cy="66.7" r="2.2" class="c6"/>
<circle cx="210.6" cy="77" r="2.2" class="c6"/>
<circle cx="270.1" cy="61.5" r="2.2" class="c6"/>
<circle cx="331.7" cy="71.8" r="2.2" class="c6"/>
<circle cx="391.2" cy="66.7" r="2.2" class="c6"/>
<circle cx="452.7" cy="56.4" r="2.2" class="c6"/>
<circle cx="514.2" cy="61.5" r="2.2" class="c6"/>
<circle cx="573.8" cy="51.2" r="2.2" class="c6"/>
<circle cx="635.3" cy="56.4" r="2.2" class="c6"/></g>
<g class="c5">
<path d="M32,293.4C52.5,291.6 73,288.2 93.5,288.2C112,288.2 130.6,298.5 149.1,298.5C169.6,298.5 190.1,285.7 210.6,283.1C230.4,280.5 250.3,277.9 270.1,277.9C290.6,277.9 311.1,288.2 331.7,288.2C351.5,288.2 371.4,272.8 391.2,272.8C411.7,272.8 432.2,277.9 452.7,277.9C473.2,277.9 493.7,269.9 514.2,267.6C534.1,265.4 553.9,262.5 573.8,262.5C594.3,262.5 614.8,265.9 635.3,267.6" fill="none" stroke="var(--neutral-strong)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="32" cy="293.4" r="2.2" class="c6"/>
<circle cx="93.5" cy="288.2" r="2.2" class="c6"/>
<circle cx="149.1" cy="298.5" r="2.2" class="c6"/>
<circle cx="210.6" cy="283.1" r="2.2" class="c6"/>
<circle cx="270.1" cy="277.9" r="2.2" class="c6"/>
<circle cx="331.7" cy="288.2" r="2.2" class="c6"/>
<circle cx="391.2" cy="272.8" r="2.2" class="c6"/>
<circle cx="452.7" cy="277.9" r="2.2" class="c6"/>
<circle cx="514.2" cy="267.6" r="2.2" class="c6"/>
<circle cx="573.8" cy="262.5" r="2.2" class="c6"/>
<circle cx="635.3" cy="267.6" r="2.2" class="c6"/></g>
<g class="c5">
<path d="M32,257.3C52.5,252.2 73,248 93.5,241.8C112,236.3 130.6,226.8 149.1,221.2C169.6,215.1 190.1,212.3 210.6,205.8C230.4,199.5 250.3,187.5 270.1,180C290.6,172.3 311.1,167.2 331.7,159.4C351.5,151.9 371.4,142.1 391.2,133.7C411.7,124.9 432.2,116.5 452.7,107.9C473.2,99.3 493.7,92.3 514.2,82.1C534.1,72.3 553.9,55.9 573.8,46.1C594.3,35.9 614.8,28.9 635.3,20.3L635.3,318C614.8,318 594.3,318 573.8,318C553.9,318 534.1,318 514.2,318C493.7,318 473.2,318 452.7,318C432.2,318 411.7,318 391.2,318C371.4,318 351.5,318 331.7,318C311.1,318 290.6,318 270.1,318C250.3,318 230.4,318 210.6,318C190.1,318 169.6,318 149.1,318C130.6,318 112,318 93.5,318C73,318 52.5,318 32,318Z" fill="url(#d1)" opacity="1"/>
<path d="M32,257.3C52.5,252.2 73,248 93.5,241.8C112,236.3 130.6,226.8 149.1,221.2C169.6,215.1 190.1,212.3 210.6,205.8C230.4,199.5 250.3,187.5 270.1,180C290.6,172.3 311.1,167.2 331.7,159.4C351.5,151.9 371.4,142.1 391.2,133.7C411.7,124.9 432.2,116.5 452.7,107.9C473.2,99.3 493.7,92.3 514.2,82.1C534.1,72.3 553.9,55.9 573.8,46.1C594.3,35.9 614.8,28.9 635.3,20.3" fill="none" stroke="var(--accent)" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="32" cy="257.3" r="3" class="c7"/>
<circle cx="93.5" cy="241.9" r="3" class="c7"/>
<circle cx="149.1" cy="221.2" r="3" class="c7"/>
<circle cx="210.6" cy="205.8" r="3" class="c7"/>
<circle cx="270.1" cy="180" r="3" class="c7"/>
<circle cx="331.7" cy="159.4" r="3" class="c7"/>
<circle cx="391.2" cy="133.7" r="3" class="c7"/>
<circle cx="452.7" cy="107.9" r="3" class="c7"/>
<circle cx="514.2" cy="82.1" r="3" class="c7"/>
<circle cx="573.8" cy="46.1" r="3" class="c7"/>
<circle cx="635.3" cy="20.3" r="3" class="c7"/></g>
<text x="643.3" y="20.3" dy="0.35em" font-size="11" fill="var(--ink)" text-anchor="start" font-weight="800" style="font-variant-numeric: tabular-nums">온라인</text>
<text x="643.3" y="56.4" dy="0.35em" font-size="11" fill="var(--muted)" text-anchor="start" font-weight="500" style="font-variant-numeric: tabular-nums">매장</text>
<text x="643.3" y="267.6" dy="0.35em" font-size="11" fill="var(--muted)" text-anchor="start" font-weight="500" style="font-variant-numeric: tabular-nums">B2B</text>
<g>
<text x="32" y="331" dy="0.35em" class="c8">1월</text>
<text x="149.1" y="331" dy="0.35em" class="c8">3월</text>
<text x="270.1" y="331" dy="0.35em" class="c8">5월</text>
<text x="391.2" y="331" dy="0.35em" class="c8">7월</text>
<text x="514.2" y="331" dy="0.35em" class="c8">9월</text>
<text x="635.3" y="331" dy="0.35em" class="c8">11월</text></g></svg></div></div>
<p style="margin: 0px; font-size: 12px; color: var(--muted); line-height: 1.4">출처: 가상 데이터</p>
<footer style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; margin-top: 2px"><span style="font-size: 17px; font-weight: 800; color: var(--ink); letter-spacing: -0.3px; line-height: 1.3">온라인은 11개월 새 매출이 2.1배로 늘어 10월부터 매장을 앞지름</span></footer></section>
</body>
</html>
`````

## 내 데이터

