# 막대 차트 프롬프트

아래 차트와 같은 모양으로 내 데이터를 그려 줘. 필요한 것은 이 글에 모두 있으니 다른 파일이나 URL을 찾지 않는다.

- 쓰임: 항목별 규모를 막대 길이로 비교하는 기본 차트
- 잘 맞는 경우: 항목끼리 크기와 순위를 정확히 비교할 때 잘 맞습니다.
- 맞지 않는 경우: 시간에 따른 흐름이 핵심일 때는 맞지 않습니다. 이때는 라인 차트가 낫습니다.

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
    {"매장":"강남점","매출":12.6},
    {"매장":"판교점","매출":9.5},
    {"매장":"해운대점","매출":8.8},
    {"매장":"수원점","매출":7.9},
    {"매장":"대전점","매출":6.4},
    {"매장":"광주점","매출":5.7},
    {"매장":"청주점","매출":4.2},
    {"매장":"원주점","매출":3.1}
  ],
  "encoding": {"x":"매장","y":"매출"},
  "options": {"locale":"ko-KR","orientation":"horizontal","sort":true,"highlight":"강남점","unit":"억 원"},
  "card": {
    "title": "매장별 월 매출",
    "subtitle": "11월 매출(억 원)",
    "takeaway": "강남점이 12.6억 원으로 1위이며 2위 판교점을 3.1억 원 앞섬",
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
<title>매장별 월 매출</title>
<style>
:root {
  --panel: #FFFAEF;
  --ink: #3A2516;
  --muted: #73593F;
  --dim: #BBA98A;
  --accent: #CF331F;
  --line: #E8DCC2;
  --neutral: #DCCFB4;
  --font: "Pretendard Variable", Pretendard, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", system-ui, -apple-system, sans-serif;
  --radius: 4px;
}
body { margin: 0; padding: 24px; background: #fff; }
svg { display: block; overflow: visible; }
.card { max-width: 720px; margin: 0 auto; }
.c1 { fill: var(--muted); font-size: 10.5px; font-weight: 400; text-anchor: middle; font-variant-numeric: tabular-nums }
.c2 { stroke: var(--line) }
.c3 { opacity: 1 }
.c4 { fill: var(--neutral); stroke: none; stroke-width: 1 }
.c5 { fill: var(--muted); font-size: 11px; font-weight: 500; text-anchor: start; font-variant-numeric: tabular-nums }
.c6 { fill: var(--muted); font-size: 11.5px; font-weight: 500; text-anchor: end; font-variant-numeric: tabular-nums }
</style>
</head>
<body>
<section style="background: var(--panel); color: var(--ink); border: 1px solid var(--line); border-radius: var(--radius); padding: 20px 20px 16px; display: flex; flex-direction: column; gap: 12px; box-sizing: border-box; font-family: var(--font); word-break: keep-all; text-wrap: balance" class="card">
<header style="display: flex; flex-direction: column; gap: 6px">
<div style="display: flex; align-items: center; gap: 10px"><h3 style="margin: 0px; font-size: 22px; font-weight: 800; color: var(--ink); letter-spacing: -0.5px; line-height: 1.3; flex: 1 1 0%; overflow: hidden; text-overflow: ellipsis">매장별 월 매출</h3></div>
<div style="display: flex; align-items: center; justify-content: space-between; gap: 4px 12px; flex-wrap: wrap; min-height: 18px"><span style="font-size: 12.5px; color: var(--muted); line-height: 1.4">11월 매출(억 원)</span></div></header>
<div style="flex: 1 1 0%; display: flex; flex-direction: column; justify-content: center">
<div aria-label="매장별 월 매출" style="width: 100%; font-family: var(--font); color: var(--ink)">
<svg viewBox="0 0 678 340" width="100%" preserveAspectRatio="xMidYMid meet" style="font-family: inherit">
<g>
<g>
<line x1="56.5" x2="56.5" y1="4" y2="322" stroke="var(--dim)"/>
<text x="56" y="333" dy="0.35em" class="c1">0</text></g>
<g>
<line x1="143.5" x2="143.5" y1="4" y2="322" class="c2"/>
<text x="143.3" y="333" dy="0.35em" class="c1">2</text></g>
<g>
<line x1="231.5" x2="231.5" y1="4" y2="322" class="c2"/>
<text x="230.6" y="333" dy="0.35em" class="c1">4</text></g>
<g>
<line x1="318.5" x2="318.5" y1="4" y2="322" class="c2"/>
<text x="317.8" y="333" dy="0.35em" class="c1">6</text></g>
<g>
<line x1="405.5" x2="405.5" y1="4" y2="322" class="c2"/>
<text x="405.1" y="333" dy="0.35em" class="c1">8</text></g>
<g>
<line x1="492.5" x2="492.5" y1="4" y2="322" class="c2"/>
<text x="492.4" y="333" dy="0.35em" class="c1">10</text></g>
<g>
<line x1="580.5" x2="580.5" y1="4" y2="322" class="c2"/>
<text x="579.6" y="333" dy="0.35em" class="c1">12</text></g></g>
<g class="c3">
<path d="M56,8.8H602.8A3,3 0 0 1 605.8,11.8V33.8A3,3 0 0 1 602.8,36.8H56V8.8Z" fill="var(--accent)" stroke="none" stroke-width="1"/>
<text x="611.8" y="22.8" dy="0.35em" font-size="11" fill="var(--ink)" text-anchor="start" font-weight="800" style="font-variant-numeric: tabular-nums">12.6</text></g>
<g class="c3">
<path d="M56,48.9H467.5A3,3 0 0 1 470.5,51.9V73.9A3,3 0 0 1 467.5,76.9H56V48.9Z" class="c4"/>
<text x="476.5" y="62.9" dy="0.35em" class="c5">9.5</text></g>
<g class="c3">
<path d="M56,88.9H437A3,3 0 0 1 440,91.9V113.9A3,3 0 0 1 437,116.9H56V88.9Z" class="c4"/>
<text x="446" y="102.9" dy="0.35em" class="c5">8.8</text></g>
<g class="c3">
<path d="M56,129H397.7A3,3 0 0 1 400.7,132V154A3,3 0 0 1 397.7,157H56V129Z" class="c4"/>
<text x="406.7" y="143" dy="0.35em" class="c5">7.9</text></g>
<g class="c3">
<path d="M56,169H332.3A3,3 0 0 1 335.3,172V194A3,3 0 0 1 332.3,197H56V169Z" class="c4"/>
<text x="341.3" y="183" dy="0.35em" class="c5">6.4</text></g>
<g class="c3">
<path d="M56,209.1H301.7A3,3 0 0 1 304.7,212.1V234.1A3,3 0 0 1 301.7,237.1H56V209.1Z" class="c4"/>
<text x="310.7" y="223.1" dy="0.35em" class="c5">5.7</text></g>
<g class="c3">
<path d="M56,249.1H236.3A3,3 0 0 1 239.3,252.1V274.1A3,3 0 0 1 236.3,277.1H56V249.1Z" class="c4"/>
<text x="245.3" y="263.1" dy="0.35em" class="c5">4.2</text></g>
<g class="c3">
<path d="M56,289.2H188.3A3,3 0 0 1 191.3,292.2V314.2A3,3 0 0 1 188.3,317.2H56V289.2Z" class="c4"/>
<text x="197.3" y="303.2" dy="0.35em" class="c5">3.1</text></g>
<g>
<text x="50" y="22.8" dy="0.35em" font-size="11.5" fill="var(--ink)" text-anchor="end" font-weight="800" style="font-variant-numeric: tabular-nums">강남점</text>
<text x="50" y="62.9" dy="0.35em" class="c6">판교점</text>
<text x="50" y="102.9" dy="0.35em" class="c6">해운대점</text>
<text x="50" y="143" dy="0.35em" class="c6">수원점</text>
<text x="50" y="183" dy="0.35em" class="c6">대전점</text>
<text x="50" y="223.1" dy="0.35em" class="c6">광주점</text>
<text x="50" y="263.1" dy="0.35em" class="c6">청주점</text>
<text x="50" y="303.2" dy="0.35em" class="c6">원주점</text></g></svg></div></div>
<p style="margin: 0px; font-size: 12px; color: var(--muted); line-height: 1.4">출처: 가상 데이터</p>
<footer style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; margin-top: 2px"><span style="font-size: 17px; font-weight: 800; color: var(--ink); letter-spacing: -0.3px; line-height: 1.3">강남점이 12.6억 원으로 1위이며 2위 판교점을 3.1억 원 앞섬</span></footer></section>
</body>
</html>
`````

## 내 데이터

