# 폭포 차트 프롬프트

아래 차트와 같은 모양으로 내 데이터를 그려 줘. 필요한 것은 이 글에 모두 있으니 다른 파일이나 URL을 찾지 않는다.

- 쓰임: 시작 값에서 최종 값까지 증감 요인을 분해한 차트
- 잘 맞는 경우: 전년 대비 이익 증감을 요인별로 나눠 설명할 때 잘 맞습니다.
- 맞지 않는 경우: 요인이 12개를 넘을 때는 맞지 않습니다.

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
  "type": "waterfall",
  "data": [
    {"항목":"2025년","금액":320,"구분":"total"},
    {"항목":"판매량 증가","금액":145},
    {"항목":"가격 인상","금액":62},
    {"항목":"원재료비 상승","금액":-118},
    {"항목":"인건비 상승","금액":-47},
    {"항목":"물류비 상승","금액":-21},
    {"항목":"환율 효과","금액":19},
    {"항목":"2026년","구분":"total"}
  ],
  "encoding": {"label":"항목","value":"금액","type":"구분"},
  "options": {"locale":"ko-KR","highlight":"판매량 증가","unit":"억 원"},
  "card": {
    "title": "영업이익 증감 요인",
    "subtitle": "2025년 대비 2026년 증감(억 원)",
    "takeaway": "판매량 증가 효과 145억 원이 원재료비 상승분을 웃돌아 영업이익이 40억 원 늘어남",
    "legend": [{"label":"증가","color":"neutral"},{"label":"감소","color":"neutralStrong"}],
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
<title>영업이익 증감 요인</title>
<style>
:root {
  --panel: #FFFAEF;
  --ink: #3A2516;
  --muted: #73593F;
  --dim: #BBA98A;
  --accent: #CF331F;
  --line: #E8DCC2;
  --line2: #F1E8D3;
  --neutral: #DCCFB4;
  --neutral-strong: #A08A6B;
  --font: "Pretendard Variable", Pretendard, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", system-ui, -apple-system, sans-serif;
  --radius: 4px;
}
body { margin: 0; padding: 24px; background: #fff; }
svg { display: block; overflow: visible; }
.card { max-width: 720px; margin: 0 auto; }
.c1 { fill: var(--muted); font-size: 10.5px; font-weight: 400; text-anchor: end; font-variant-numeric: tabular-nums }
.c2 { opacity: 1 }
.c3 { stroke: var(--dim); stroke-width: 1; stroke-dasharray: 2 3; opacity: 0.9 }
.c4 { fill: var(--ink); font-size: 11px; font-weight: 800; text-anchor: middle; font-variant-numeric: tabular-nums }
.c5 { fill: var(--muted); font-size: 11px; font-weight: 500; text-anchor: middle; font-variant-numeric: tabular-nums }
.c6 { fill: var(--neutral-strong); opacity: 1 }
.c7 { fill: var(--muted); font-size: 10.5px; font-weight: 500; text-anchor: middle; font-variant-numeric: tabular-nums }
</style>
</head>
<body>
<section style="background: var(--panel); color: var(--ink); border: 1px solid var(--line); border-radius: var(--radius); padding: 20px 20px 16px; display: flex; flex-direction: column; gap: 12px; box-sizing: border-box; font-family: var(--font); word-break: keep-all; text-wrap: balance" class="card">
<header style="display: flex; flex-direction: column; gap: 6px">
<div style="display: flex; align-items: center; gap: 10px"><h3 style="margin: 0px; font-size: 22px; font-weight: 800; color: var(--ink); letter-spacing: -0.5px; line-height: 1.3; flex: 1 1 0%; overflow: hidden; text-overflow: ellipsis">영업이익 증감 요인</h3></div>
<div style="display: flex; align-items: center; justify-content: space-between; gap: 4px 12px; flex-wrap: wrap; min-height: 18px"><span style="font-size: 12.5px; color: var(--muted); line-height: 1.4">2025년 대비 2026년 증감(억 원)</span>
<ul aria-label="범례" style="display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 4px 12px; margin: 0px; padding: 0px; list-style: none">
<li style="display: inline-flex; align-items: center; gap: 6px; font-size: 11.5px; color: var(--muted); line-height: 1.3"><span style="width: 9px; height: 9px; flex: 0 0 auto; border-radius: 2.5px; background: var(--neutral); box-shadow: inset 0 0 0 1px var(--line2)"></span><span>증가</span></li>
<li style="display: inline-flex; align-items: center; gap: 6px; font-size: 11.5px; color: var(--muted); line-height: 1.3"><span style="width: 9px; height: 9px; flex: 0 0 auto; border-radius: 2.5px; background: var(--neutral-strong)"></span><span>감소</span></li></ul></div></header>
<div style="flex: 1 1 0%; display: flex; flex-direction: column; justify-content: center">
<div aria-label="영업이익 증감 요인" style="width: 100%; font-family: var(--font); color: var(--ink)">
<svg viewBox="0 0 678 340" width="100%" preserveAspectRatio="xMidYMid meet" style="font-family: inherit">
<g>
<g>
<line x1="27" x2="678" y1="318.5" y2="318.5" stroke="var(--dim)" stroke-width="1" shape-rendering="crispEdges" opacity="0.7"/>
<text x="21" y="318.5" dy="0.35em" class="c1">0</text></g>
<g>
<line x1="27" x2="678" y1="212.5" y2="212.5" stroke="var(--line)" stroke-width="1" shape-rendering="crispEdges" opacity="1"/>
<text x="21" y="212.5" dy="0.35em" class="c1">200</text></g>
<g>
<line x1="27" x2="678" y1="107.5" y2="107.5" stroke="var(--line)" stroke-width="1" shape-rendering="crispEdges" opacity="1"/>
<text x="21" y="107.5" dy="0.35em" class="c1">400</text></g></g>
<g class="c2">
<line x1="94.7" x2="122.4" y1="149.5" y2="149.5" class="c3"/>
<path d="M43.8,148.9H91.7A3,3 0 0 1 94.7,151.9V318H40.8V151.9A3,3 0 0 1 43.8,148.9Z" fill="var(--ink)" opacity="1"/>
<text x="67.7" y="139.9" dy="0.35em" class="c4">320</text></g>
<g class="c2">
<line x1="176.3" x2="204.1" y1="72.5" y2="72.5" class="c3"/>
<path d="M125.4,72.3H173.3A3,3 0 0 1 176.3,75.3V148.9H122.4V75.3A3,3 0 0 1 125.4,72.3Z" fill="var(--accent)" opacity="1"/>
<text x="149.4" y="63.3" dy="0.35em" class="c4">+145</text></g>
<g class="c2">
<line x1="258" x2="285.7" y1="39.5" y2="39.5" class="c3"/>
<path d="M207.1,39.5H255A3,3 0 0 1 258,42.5V72.3H204.1V42.5A3,3 0 0 1 207.1,39.5Z" fill="var(--neutral)" opacity="1"/>
<text x="231" y="30.5" dy="0.35em" class="c5">+62</text></g>
<g class="c2">
<line x1="339.6" x2="367.4" y1="102.5" y2="102.5" class="c3"/>
<path d="M285.7,39.5H339.6V98.9A3,3 0 0 1 336.6,101.9H288.7A3,3 0 0 1 285.7,98.9V39.5Z" class="c6"/>
<text x="312.7" y="111.9" dy="0.35em" class="c5">−118</text></g>
<g class="c2">
<line x1="421.3" x2="449" y1="127.5" y2="127.5" class="c3"/>
<path d="M367.4,101.9H421.3V123.7A3,3 0 0 1 418.3,126.7H370.4A3,3 0 0 1 367.4,123.7V101.9Z" class="c6"/>
<text x="394.3" y="136.7" dy="0.35em" class="c5">−47</text></g>
<g class="c2">
<line x1="502.9" x2="530.7" y1="138.5" y2="138.5" class="c3"/>
<path d="M449,126.7H502.9V134.8A3,3 0 0 1 499.9,137.8H452A3,3 0 0 1 449,134.8V126.7Z" class="c6"/>
<text x="476" y="147.8" dy="0.35em" class="c5">−21</text></g>
<g class="c2">
<line x1="584.6" x2="612.3" y1="128.5" y2="128.5" class="c3"/>
<path d="M533.7,127.8H581.6A3,3 0 0 1 584.6,130.8V137.8H530.7V130.8A3,3 0 0 1 533.7,127.8Z" fill="var(--neutral)" opacity="1"/>
<text x="557.6" y="118.8" dy="0.35em" class="c5">+19</text></g>
<g class="c2">
<path d="M615.3,127.8H663.2A3,3 0 0 1 666.2,130.8V318H612.3V130.8A3,3 0 0 1 615.3,127.8Z" fill="var(--ink)" opacity="1"/>
<text x="639.3" y="118.8" dy="0.35em" class="c4">360</text></g>
<g>
<g>
<text x="67.7" y="331" dy="0.35em" font-size="10.5" fill="var(--ink)" text-anchor="middle" font-weight="700" style="font-variant-numeric: tabular-nums">2025년</text></g>
<g>
<text x="149.4" y="331" dy="0.35em" class="c7">판매량 증가</text></g>
<g>
<text x="231" y="331" dy="0.35em" class="c7">가격 인상</text></g>
<g>
<text x="312.7" y="331" dy="0.35em" class="c7">원재료비 상승</text></g>
<g>
<text x="394.3" y="331" dy="0.35em" class="c7">인건비 상승</text></g>
<g>
<text x="476" y="331" dy="0.35em" class="c7">물류비 상승</text></g>
<g>
<text x="557.6" y="331" dy="0.35em" class="c7">환율 효과</text></g>
<g>
<text x="639.3" y="331" dy="0.35em" font-size="10.5" fill="var(--ink)" text-anchor="middle" font-weight="700" style="font-variant-numeric: tabular-nums">2026년</text></g></g></svg></div></div>
<p style="margin: 0px; font-size: 12px; color: var(--muted); line-height: 1.4">출처: 가상 데이터</p>
<footer style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; margin-top: 2px"><span style="font-size: 17px; font-weight: 800; color: var(--ink); letter-spacing: -0.3px; line-height: 1.3">판매량 증가 효과 145억 원이 원재료비 상승분을 웃돌아 영업이익이 40억 원 늘어남</span></footer></section>
</body>
</html>
`````

## 내 데이터

