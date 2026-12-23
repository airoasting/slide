# 트리맵 프롬프트

아래 차트와 같은 모양으로 내 데이터를 그려 줘. 필요한 것은 이 글에 모두 있으니 다른 파일이나 URL을 찾지 않는다.

- 쓰임: 계층 구조의 비중을 사각형 면적으로 나눈 차트
- 잘 맞는 경우: 카테고리 안 제품처럼 두 단계의 구성비를 한 번에 볼 때 잘 맞습니다.
- 맞지 않는 경우: 정확한 크기 비교가 중요할 때는 맞지 않습니다.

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
  "type": "treemap",
  "data": [
    {"카테고리":"주방가전","제품":"에어프라이어","매출":182},
    {"카테고리":"주방가전","제품":"전기밥솥","매출":146},
    {"카테고리":"주방가전","제품":"커피머신","매출":98},
    {"카테고리":"주방가전","제품":"블렌더","매출":54},
    {"카테고리":"생활가전","제품":"공기청정기","매출":164},
    {"카테고리":"생활가전","제품":"가습기","매출":72},
    {"카테고리":"생활가전","제품":"선풍기","매출":61},
    {"카테고리":"청소가전","제품":"무선 청소기","매출":158},
    {"카테고리":"청소가전","제품":"로봇 청소기","매출":121},
    {"카테고리":"미용가전","제품":"헤어드라이어","매출":66},
    {"카테고리":"미용가전","제품":"전동 칫솔","매출":38}
  ],
  "encoding": {"group":"카테고리","label":"제품","value":"매출"},
  "options": {"locale":"ko-KR","highlight":"에어프라이어","unit":"억 원"},
  "card": {
    "title": "카테고리별 제품 매출",
    "subtitle": "2026년 1~11월 매출(억 원)",
    "takeaway": "주방가전이 매출의 41%를 차지하고 단일 제품으로는 에어프라이어가 16%로 1위임",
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
<title>카테고리별 제품 매출</title>
<style>
:root {
  --panel: #FFFAEF;
  --ink: #3A2516;
  --muted: #73593F;
  --accent: #CF331F;
  --on-accent: #FFFFFF;
  --line: #E8DCC2;
  --neutral: #DCCFB4;
  --font: "Pretendard Variable", Pretendard, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", system-ui, -apple-system, sans-serif;
  --radius: 4px;
}
body { margin: 0; padding: 24px; background: #fff; }
svg { display: block; overflow: visible; }
.card { max-width: 720px; margin: 0 auto; }
.c1 { fill: var(--muted); font-size: 10.5px; font-weight: 500; text-anchor: start; font-variant-numeric: tabular-nums }
.c2 { opacity: 1 }
.c3 { fill: var(--neutral); opacity: 1 }
.c4 { fill: var(--ink); font-size: 12px; font-weight: 700; text-anchor: start; font-variant-numeric: tabular-nums }
.c5 { fill: var(--ink); font-size: 11.5px; font-weight: 500; text-anchor: start; font-variant-numeric: tabular-nums }
.c6 { fill: var(--ink); font-size: 11px; font-weight: 700; text-anchor: start; font-variant-numeric: tabular-nums }
.c7 { fill: var(--ink); font-size: 10.5px; font-weight: 500; text-anchor: start; font-variant-numeric: tabular-nums }
</style>
</head>
<body>
<section style="background: var(--panel); color: var(--ink); border: 1px solid var(--line); border-radius: var(--radius); padding: 20px 20px 16px; display: flex; flex-direction: column; gap: 12px; box-sizing: border-box; font-family: var(--font); word-break: keep-all; text-wrap: balance" class="card">
<header style="display: flex; flex-direction: column; gap: 6px">
<div style="display: flex; align-items: center; gap: 10px"><h3 style="margin: 0px; font-size: 22px; font-weight: 800; color: var(--ink); letter-spacing: -0.5px; line-height: 1.3; flex: 1 1 0%; overflow: hidden; text-overflow: ellipsis">카테고리별 제품 매출</h3></div>
<div style="display: flex; align-items: center; justify-content: space-between; gap: 4px 12px; flex-wrap: wrap; min-height: 18px"><span style="font-size: 12.5px; color: var(--muted); line-height: 1.4">2026년 1~11월 매출(억 원)</span></div></header>
<div style="flex: 1 1 0%; display: flex; flex-direction: column; justify-content: center">
<div aria-label="카테고리별 제품 매출" style="width: 100%; font-family: var(--font); color: var(--ink)">
<svg viewBox="0 0 678 340" width="100%" preserveAspectRatio="xMidYMid meet" style="font-family: inherit">
<text x="1" y="7" dy="0.35em" class="c1">주방가전 41%</text>
<text x="282.8" y="7" dy="0.35em" class="c1">생활가전 26%</text>
<text x="457.2" y="7" dy="0.35em" class="c1">청소가전 24%</text>
<text x="457.2" y="256.9" dy="0.35em" class="c1">미용가전 9%</text>
<g class="c2">
<path d="M4,16H149.4A4,4 0 0 1 153.4,20V232.4A4,4 0 0 1 149.4,236.4H4A4,4 0 0 1 0,232.4V20A4,4 0 0 1 4,16Z" fill="var(--accent)" opacity="1"/>
<g class="c2">
<text x="7" y="30" dy="0.35em" font-size="12" fill="var(--on-accent)" text-anchor="start" font-weight="700" style="font-variant-numeric: tabular-nums">에어프라이어</text>
<text x="7" y="45.4" dy="0.35em" font-size="11.5" fill="var(--on-accent)" text-anchor="start" font-weight="500" style="font-variant-numeric: tabular-nums">16%</text></g></g>
<g class="c2">
<path d="M160.4,16H274.8A4,4 0 0 1 278.8,20V232.4A4,4 0 0 1 274.8,236.4H160.4A4,4 0 0 1 156.4,232.4V20A4,4 0 0 1 160.4,16Z" class="c3"/>
<g class="c2">
<text x="163.4" y="30" dy="0.35em" class="c4">전기밥솥</text>
<text x="163.4" y="45.4" dy="0.35em" class="c5">13%</text></g></g>
<g class="c2">
<path d="M4,239.4H174.7A4,4 0 0 1 178.7,243.4V336A4,4 0 0 1 174.7,340H4A4,4 0 0 1 0,336V243.4A4,4 0 0 1 4,239.4Z" class="c3"/>
<g class="c2">
<text x="7" y="253.5" dy="0.35em" class="c4">커피머신</text>
<text x="7" y="268.8" dy="0.35em" class="c5">8%</text></g></g>
<g class="c2">
<path d="M185.7,239.4H274.8A4,4 0 0 1 278.8,243.4V336A4,4 0 0 1 274.8,340H185.7A4,4 0 0 1 181.7,336V243.4A4,4 0 0 1 185.7,239.4Z" class="c3"/>
<g class="c2">
<text x="188.7" y="253" dy="0.35em" class="c6">블렌더</text>
<text x="188.7" y="267.2" dy="0.35em" class="c7">5%</text></g></g>
<g class="c2">
<path d="M285.8,16H449.1A4,4 0 0 1 453.1,20V189.6A4,4 0 0 1 449.1,193.6H285.8A4,4 0 0 1 281.8,189.6V20A4,4 0 0 1 285.8,16Z" class="c3"/>
<g class="c2">
<text x="288.8" y="30" dy="0.35em" class="c4">공기청정기</text>
<text x="288.8" y="45.4" dy="0.35em" class="c5">14%</text></g></g>
<g class="c2">
<path d="M285.8,196.6H369.2A4,4 0 0 1 373.2,200.6V336A4,4 0 0 1 369.2,340H285.8A4,4 0 0 1 281.8,336V200.6A4,4 0 0 1 285.8,196.6Z" class="c3"/>
<g class="c2">
<text x="288.8" y="210.1" dy="0.35em" class="c6">가습기</text>
<text x="288.8" y="224.3" dy="0.35em" class="c7">6%</text></g></g>
<g class="c2">
<path d="M380.2,196.6H449.1A4,4 0 0 1 453.1,200.6V336A4,4 0 0 1 449.1,340H380.2A4,4 0 0 1 376.2,336V200.6A4,4 0 0 1 380.2,196.6Z" class="c3"/>
<g class="c2">
<text x="383.2" y="210.1" dy="0.35em" class="c6">선풍기</text>
<text x="383.2" y="224.3" dy="0.35em" class="c7">5%</text></g></g>
<g class="c2">
<path d="M460.1,16H674A4,4 0 0 1 678,20V141.4A4,4 0 0 1 674,145.4H460.1A4,4 0 0 1 456.1,141.4V20A4,4 0 0 1 460.1,16Z" class="c3"/>
<g class="c2">
<text x="463.2" y="30" dy="0.35em" class="c4">무선 청소기</text>
<text x="463.2" y="45.4" dy="0.35em" class="c5">14%</text></g></g>
<g class="c2">
<path d="M460.1,148.4H674A4,4 0 0 1 678,152.4V242.9A4,4 0 0 1 674,246.9H460.1A4,4 0 0 1 456.1,242.9V152.4A4,4 0 0 1 460.1,148.4Z" class="c3"/>
<g class="c2">
<text x="463.2" y="162.4" dy="0.35em" class="c4">로봇 청소기</text>
<text x="463.2" y="177.8" dy="0.35em" class="c5">10%</text></g></g>
<g class="c2">
<path d="M460.1,265.9H591.8A4,4 0 0 1 595.8,269.9V336A4,4 0 0 1 591.8,340H460.1A4,4 0 0 1 456.1,336V269.9A4,4 0 0 1 460.1,265.9Z" class="c3"/>
<g class="c2">
<text x="463.2" y="279.9" dy="0.35em" class="c4">헤어드라이어</text>
<text x="463.2" y="295.3" dy="0.35em" class="c5">6%</text></g></g>
<g class="c2">
<path d="M602.8,265.9H674A4,4 0 0 1 678,269.9V336A4,4 0 0 1 674,340H602.8A4,4 0 0 1 598.8,336V269.9A4,4 0 0 1 602.8,265.9Z" class="c3"/>
<g class="c2">
<text x="605.8" y="279.4" dy="0.35em" class="c6">전동 칫솔</text>
<text x="605.8" y="293.6" dy="0.35em" class="c7">3%</text></g></g></svg></div></div>
<p style="margin: 0px; font-size: 12px; color: var(--muted); line-height: 1.4">출처: 가상 데이터</p>
<footer style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; margin-top: 2px"><span style="font-size: 17px; font-weight: 800; color: var(--ink); letter-spacing: -0.3px; line-height: 1.3">주방가전이 매출의 41%를 차지하고 단일 제품으로는 에어프라이어가 16%로 1위임</span></footer></section>
</body>
</html>
`````

## 내 데이터

