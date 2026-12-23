# 묶은 막대 차트 프롬프트

아래 차트와 같은 모양으로 내 데이터를 그려 줘. 필요한 것은 이 글에 모두 있으니 다른 파일이나 URL을 찾지 않는다.

- 쓰임: 항목마다 계열 두세 개를 나란히 비교한 막대
- 잘 맞는 경우: 계획과 실적, 올해와 작년처럼 짝을 이룬 값을 범주별로 비교할 때 잘 맞습니다.
- 맞지 않는 경우: 계열이 4개를 넘거나 합계가 더 중요할 때는 맞지 않습니다. 이때는 누적 막대가 낫습니다.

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
  "type": "bar",
  "data": [
    {"분기":"1분기","구분":"계획","매출":480},
    {"분기":"1분기","구분":"실적","매출":452},
    {"분기":"2분기","구분":"계획","매출":500},
    {"분기":"2분기","구분":"실적","매출":488},
    {"분기":"3분기","구분":"계획","매출":510},
    {"분기":"3분기","구분":"실적","매출":497},
    {"분기":"4분기","구분":"계획","매출":520},
    {"분기":"4분기","구분":"실적","매출":551}
  ],
  "encoding": {"x":"분기","y":"매출","series":"구분"},
  "options": {"locale":"ko-KR","layout":"grouped","highlight":"실적","unit":"억 원"},
  "card": {
    "title": "분기별 계획 대비 매출",
    "subtitle": "2026년 분기 매출(억 원)",
    "takeaway": "4분기 실적이 계획을 6% 웃돌아 올해 처음 계획을 달성함",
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
<title>분기별 계획 대비 매출</title>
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
  --font: "Pretendard Variable", Pretendard, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", system-ui, -apple-system, sans-serif;
  --radius: 4px;
}
body { margin: 0; padding: 24px; background: #fff; }
svg { display: block; overflow: visible; }
.card { max-width: 720px; margin: 0 auto; }
.c1 { fill: var(--muted); font-size: 10.5px; font-weight: 400; text-anchor: end; font-variant-numeric: tabular-nums }
.c2 { stroke: var(--line); stroke-width: 1; opacity: 1 }
.c3 { opacity: 1 }
.c4 { fill: var(--neutral); stroke: none; stroke-width: 1 }
.c5 { fill: var(--muted); font-size: 11px; font-weight: 500; text-anchor: middle; font-variant-numeric: tabular-nums }
.c6 { fill: var(--accent); stroke: none; stroke-width: 1 }
.c7 { fill: var(--ink); font-size: 11px; font-weight: 800; text-anchor: middle; font-variant-numeric: tabular-nums }
.c8 { fill: var(--muted); font-size: 10.5px; font-weight: 500; text-anchor: middle; font-variant-numeric: tabular-nums }
</style>
</head>
<body>
<section style="background: var(--panel); color: var(--ink); border: 1px solid var(--line); border-radius: var(--radius); padding: 20px 20px 16px; display: flex; flex-direction: column; gap: 12px; box-sizing: border-box; font-family: var(--font); word-break: keep-all; text-wrap: balance" class="card">
<header style="display: flex; flex-direction: column; gap: 6px">
<div style="display: flex; align-items: center; gap: 10px"><h3 style="margin: 0px; font-size: 22px; font-weight: 800; color: var(--ink); letter-spacing: -0.5px; line-height: 1.3; flex: 1 1 0%; overflow: hidden; text-overflow: ellipsis">분기별 계획 대비 매출</h3></div>
<div style="display: flex; align-items: center; justify-content: space-between; gap: 4px 12px; flex-wrap: wrap; min-height: 18px"><span style="font-size: 12.5px; color: var(--muted); line-height: 1.4">2026년 분기 매출(억 원)</span>
<ul aria-label="범례" style="display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 4px 12px; margin: 0px; padding: 0px; list-style: none">
<li style="display: inline-flex; align-items: center; gap: 6px; font-size: 11.5px; color: var(--muted); line-height: 1.3"><span style="width: 9px; height: 9px; flex: 0 0 auto; border-radius: 2.5px; background: var(--neutral); box-shadow: inset 0 0 0 1px var(--line2)"></span><span>계획</span></li>
<li style="display: inline-flex; align-items: center; gap: 6px; font-size: 11.5px; color: var(--muted); line-height: 1.3"><span style="width: 9px; height: 9px; flex: 0 0 auto; border-radius: 2.5px; background: var(--accent)"></span><span>실적</span></li></ul></div></header>
<div style="flex: 1 1 0%; display: flex; flex-direction: column; justify-content: center">
<div aria-label="분기별 계획 대비 매출" style="width: 100%; font-family: var(--font); color: var(--ink)">
<svg viewBox="0 0 678 340" width="100%" preserveAspectRatio="xMidYMid meet" style="font-family: inherit">
<g>
<g>
<line x1="27" x2="678" y1="318.5" y2="318.5" stroke="var(--dim)" stroke-width="1" shape-rendering="crispEdges" opacity="0.7"/>
<text x="21" y="318.5" dy="0.35em" class="c1">0</text></g>
<g>
<line x1="27" x2="678" y1="267.5" y2="267.5" shape-rendering="crispEdges" class="c2"/>
<text x="21" y="267.5" dy="0.35em" class="c1">100</text></g>
<g>
<line x1="27" x2="678" y1="216.5" y2="216.5" shape-rendering="crispEdges" class="c2"/>
<text x="21" y="216.5" dy="0.35em" class="c1">200</text></g>
<g>
<line x1="27" x2="678" y1="164.5" y2="164.5" shape-rendering="crispEdges" class="c2"/>
<text x="21" y="164.5" dy="0.35em" class="c1">300</text></g>
<g>
<line x1="27" x2="678" y1="113.5" y2="113.5" shape-rendering="crispEdges" class="c2"/>
<text x="21" y="113.5" dy="0.35em" class="c1">400</text></g>
<g>
<line x1="27" x2="678" y1="62.5" y2="62.5" shape-rendering="crispEdges" class="c2"/>
<text x="21" y="62.5" dy="0.35em" class="c1">500</text></g></g>
<g class="c3">
<path d="M53.4,72.1H104.7A3,3 0 0 1 107.7,75.1V318H50.4V75.1A3,3 0 0 1 53.4,72.1Z" class="c4"/>
<text x="79" y="64.1" dy="0.35em" class="c5">480</text></g>
<g class="c3">
<path d="M118.5,86.5H169.9A3,3 0 0 1 172.9,89.5V318H115.5V89.5A3,3 0 0 1 118.5,86.5Z" class="c6"/>
<text x="144.2" y="78.5" dy="0.35em" class="c7">452</text></g>
<g class="c3">
<path d="M214.6,61.9H266A3,3 0 0 1 269,64.9V318H211.6V64.9A3,3 0 0 1 214.6,61.9Z" class="c4"/>
<text x="240.3" y="53.9" dy="0.35em" class="c5">500</text></g>
<g class="c3">
<path d="M279.8,68H331.1A3,3 0 0 1 334.1,71V318H276.8V71A3,3 0 0 1 279.8,68Z" class="c6"/>
<text x="305.5" y="60" dy="0.35em" class="c7">488</text></g>
<g class="c3">
<path d="M375.9,56.8H427.2A3,3 0 0 1 430.2,59.8V318H372.9V59.8A3,3 0 0 1 375.9,56.8Z" class="c4"/>
<text x="401.5" y="48.8" dy="0.35em" class="c5">510</text></g>
<g class="c3">
<path d="M441,63.4H492.4A3,3 0 0 1 495.4,66.4V318H438V66.4A3,3 0 0 1 441,63.4Z" class="c6"/>
<text x="466.7" y="55.4" dy="0.35em" class="c7">497</text></g>
<g class="c3">
<path d="M537.1,51.6H588.5A3,3 0 0 1 591.5,54.6V318H534.1V54.6A3,3 0 0 1 537.1,51.6Z" class="c4"/>
<text x="562.8" y="43.6" dy="0.35em" class="c5">520</text></g>
<g class="c3">
<path d="M602.3,35.8H653.6A3,3 0 0 1 656.6,38.8V318H599.3V38.8A3,3 0 0 1 602.3,35.8Z" class="c6"/>
<text x="628" y="27.8" dy="0.35em" class="c7">551</text></g>
<g>
<g>
<text x="111.6" y="331" dy="0.35em" class="c8">1분기</text></g>
<g>
<text x="272.9" y="331" dy="0.35em" class="c8">2분기</text></g>
<g>
<text x="434.1" y="331" dy="0.35em" class="c8">3분기</text></g>
<g>
<text x="595.4" y="331" dy="0.35em" class="c8">4분기</text></g></g></svg></div></div>
<p style="margin: 0px; font-size: 12px; color: var(--muted); line-height: 1.4">출처: 가상 데이터</p>
<footer style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; margin-top: 2px"><span style="font-size: 17px; font-weight: 800; color: var(--ink); letter-spacing: -0.3px; line-height: 1.3">4분기 실적이 계획을 6% 웃돌아 올해 처음 계획을 달성함</span></footer></section>
</body>
</html>
`````

## 내 데이터

