# 산점도 프롬프트

아래 차트와 같은 모양으로 내 데이터를 그려 줘. 필요한 것은 이 글에 모두 있으니 다른 파일이나 URL을 찾지 않는다.

- 쓰임: 두 수치의 상관관계를 점으로 표시한 차트
- 잘 맞는 경우: 할인율과 이익률처럼 두 지표의 상관관계와 군집을 볼 때 잘 맞습니다(계열 4개 이하).
- 맞지 않는 경우: x가 시간일 때는 맞지 않습니다. 이때는 라인 차트가 낫습니다.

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
  "type": "scatter",
  "data": [
    {"고객사":"대형 고객 01","등급":"대형","할인율":22.3,"이익률":6},
    {"고객사":"대형 고객 02","등급":"대형","할인율":17.1,"이익률":9.5},
    {"고객사":"대형 고객 03","등급":"대형","할인율":20.8,"이익률":7.7},
    {"고객사":"대형 고객 04","등급":"대형","할인율":17.2,"이익률":8.4},
    {"고객사":"대형 고객 05","등급":"대형","할인율":22.3,"이익률":8.7},
    {"고객사":"대형 고객 06","등급":"대형","할인율":19.3,"이익률":8},
    {"고객사":"대형 고객 07","등급":"대형","할인율":19.4,"이익률":9.6},
    {"고객사":"대형 고객 08","등급":"대형","할인율":19.5,"이익률":7.2},
    {"고객사":"대형 고객 09","등급":"대형","할인율":21.4,"이익률":7.6},
    {"고객사":"대형 고객 10","등급":"대형","할인율":21,"이익률":8.1},
    {"고객사":"중형 고객 11","등급":"중형","할인율":4.3,"이익률":17.6},
    {"고객사":"중형 고객 12","등급":"중형","할인율":3.9,"이익률":16.3},
    {"고객사":"중형 고객 13","등급":"중형","할인율":8.2,"이익률":16.9},
    {"고객사":"중형 고객 14","등급":"중형","할인율":4.2,"이익률":16.9},
    {"고객사":"중형 고객 15","등급":"중형","할인율":6.1,"이익률":14.4},
    {"고객사":"중형 고객 16","등급":"중형","할인율":7.3,"이익률":15.4},
    {"고객사":"중형 고객 17","등급":"중형","할인율":8.4,"이익률":14.4},
    {"고객사":"중형 고객 18","등급":"중형","할인율":5.1,"이익률":15.4},
    {"고객사":"중형 고객 19","등급":"중형","할인율":7.8,"이익률":13.1},
    {"고객사":"중형 고객 20","등급":"중형","할인율":4.9,"이익률":15.5},
    {"고객사":"중형 고객 21","등급":"중형","할인율":7.9,"이익률":14.1},
    {"고객사":"중형 고객 22","등급":"중형","할인율":8,"이익률":14.5},
    {"고객사":"소형 고객 23","등급":"소형","할인율":-0.1,"이익률":20.8},
    {"고객사":"소형 고객 24","등급":"소형","할인율":0.7,"이익률":17.9},
    {"고객사":"소형 고객 25","등급":"소형","할인율":6,"이익률":16.6},
    {"고객사":"소형 고객 26","등급":"소형","할인율":3.5,"이익률":16.5},
    {"고객사":"소형 고객 27","등급":"소형","할인율":0.3,"이익률":17.8},
    {"고객사":"소형 고객 28","등급":"소형","할인율":2.7,"이익률":20.7},
    {"고객사":"소형 고객 29","등급":"소형","할인율":3,"이익률":19.9},
    {"고객사":"소형 고객 30","등급":"소형","할인율":-1,"이익률":21.2},
    {"고객사":"소형 고객 31","등급":"소형","할인율":5.6,"이익률":16.3},
    {"고객사":"소형 고객 32","등급":"소형","할인율":4.4,"이익률":17.5},
    {"고객사":"소형 고객 33","등급":"소형","할인율":1.9,"이익률":19.4},
    {"고객사":"소형 고객 34","등급":"소형","할인율":2.1,"이익률":16.1},
    {"고객사":"소형 고객 35","등급":"소형","할인율":2.1,"이익률":16.4},
    {"고객사":"소형 고객 36","등급":"소형","할인율":4.2,"이익률":17.6}
  ],
  "encoding": {"x":"할인율","y":"이익률","series":"등급","label":"고객사"},
  "options": {
    "locale": "ko-KR",
    "highlight": "대형",
    "xLabel": "평균 할인율(%)",
    "yLabel": "영업이익률(%)",
    "unit": "%",
    "refLines": {"x":15},
    "fit": "linear"
  },
  "card": {
    "title": "고객사별 할인율과 이익률",
    "subtitle": "2026년 거래 고객사 36곳, 등급별(%)",
    "takeaway": "할인율 15%를 넘긴 10곳은 모두 대형 고객이며 평균 이익률은 8.1%임",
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
<title>고객사별 할인율과 이익률</title>
<style>
:root {
  --panel: #FFFAEF;
  --ink: #3A2516;
  --muted: #73593F;
  --dim: #BBA98A;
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
.c2 { stroke: var(--line); stroke-width: 1; opacity: 1 }
.c3 { fill: var(--muted); font-size: 10.5px; font-weight: 400; text-anchor: end; font-variant-numeric: tabular-nums }
.c4 { fill: var(--muted); font-size: 10.5px; font-weight: 400; text-anchor: middle; font-variant-numeric: tabular-nums }
.c5 { fill: var(--ink); fill-opacity: 0.7; stroke: var(--panel); stroke-width: 0.6; opacity: 1 }
.c6 { fill: var(--neutral-strong); fill-opacity: 0.7; stroke: var(--panel); stroke-width: 0.6; opacity: 1 }
.c7 { fill: var(--accent); fill-opacity: 0.92; stroke: var(--panel); stroke-width: 0.6; opacity: 1 }
.c8 { opacity: 1 }
</style>
</head>
<body>
<section style="background: var(--panel); color: var(--ink); border: 1px solid var(--line); border-radius: var(--radius); padding: 20px 20px 16px; display: flex; flex-direction: column; gap: 12px; box-sizing: border-box; font-family: var(--font); word-break: keep-all; text-wrap: balance" class="card">
<header style="display: flex; flex-direction: column; gap: 6px">
<div style="display: flex; align-items: center; gap: 10px"><h3 style="margin: 0px; font-size: 22px; font-weight: 800; color: var(--ink); letter-spacing: -0.5px; line-height: 1.3; flex: 1 1 0%; overflow: hidden; text-overflow: ellipsis">고객사별 할인율과 이익률</h3></div>
<div style="display: flex; align-items: center; justify-content: space-between; gap: 4px 12px; flex-wrap: wrap; min-height: 18px"><span style="font-size: 12.5px; color: var(--muted); line-height: 1.4">2026년 거래 고객사 36곳, 등급별(%)</span>
<ul aria-label="범례" style="display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 4px 12px; margin: 0px; padding: 0px; list-style: none">
<li class="c1"><span style="width: 9px; height: 9px; flex: 0 0 auto; border-radius: 9px; background: var(--accent)"></span><span>대형</span></li>
<li class="c1"><span style="width: 9px; height: 9px; flex: 0 0 auto; border-radius: 9px; background: var(--ink)"></span><span>중형</span></li>
<li class="c1"><span style="width: 9px; height: 9px; flex: 0 0 auto; border-radius: 9px; background: var(--neutral-strong)"></span><span>소형</span></li></ul></div></header>
<div style="flex: 1 1 0%; display: flex; flex-direction: column; justify-content: center">
<div aria-label="고객사별 할인율과 이익률" style="width: 100%; font-family: var(--font); color: var(--ink)">
<svg viewBox="0 0 678 340" width="100%" preserveAspectRatio="xMidYMid meet" style="font-family: inherit">
<text x="26" y="6" dy="0.35em" font-size="10.5" fill="var(--muted)" text-anchor="start" font-weight="400" style="font-variant-numeric: tabular-nums">영업이익률(%)</text>
<g>
<g>
<line x1="26" x2="678" y1="312.5" y2="312.5" shape-rendering="crispEdges" class="c2"/>
<text x="20" y="312.5" dy="0.35em" class="c3">5</text></g>
<g>
<line x1="26" x2="678" y1="229.5" y2="229.5" shape-rendering="crispEdges" class="c2"/>
<text x="20" y="229.5" dy="0.35em" class="c3">10</text></g>
<g>
<line x1="26" x2="678" y1="147.5" y2="147.5" shape-rendering="crispEdges" class="c2"/>
<text x="20" y="147.5" dy="0.35em" class="c3">15</text></g>
<g>
<line x1="26" x2="678" y1="64.5" y2="64.5" shape-rendering="crispEdges" class="c2"/>
<text x="20" y="64.5" dy="0.35em" class="c3">20</text></g></g>
<g>
<text x="93.9" y="329" dy="0.35em" class="c4">0</text>
<text x="214.6" y="329" dy="0.35em" class="c4">5</text>
<text x="335.3" y="329" dy="0.35em" class="c4">10</text>
<text x="456" y="329" dy="0.35em" class="c4">15</text>
<text x="576.7" y="329" dy="0.35em" class="c4">20</text>
<text x="676" y="308" dy="0.35em" class="c3">평균 할인율(%)</text></g>
<g pointer-events="none">
<line x1="456" x2="456" y1="20" y2="316" stroke="var(--dim)" stroke-dasharray="3 3"/></g>
<circle cx="197.7" cy="103.6" r="4" class="c5"/>
<circle cx="188" cy="125.1" r="4" class="c5"/>
<circle cx="291.9" cy="115.2" r="4" class="c5"/>
<circle cx="195.3" cy="115.2" r="4" class="c5"/>
<circle cx="241.2" cy="156.6" r="4" class="c5"/>
<circle cx="270.1" cy="140" r="4" class="c5"/>
<circle cx="296.7" cy="156.6" r="4" class="c5"/>
<circle cx="217" cy="140" r="4" class="c5"/>
<circle cx="282.2" cy="178.1" r="4" class="c5"/>
<circle cx="212.2" cy="138.4" r="4" class="c5"/>
<circle cx="284.6" cy="161.5" r="4" class="c5"/>
<circle cx="287" cy="154.9" r="4" class="c5"/>
<circle cx="91.5" cy="50.7" r="4" class="c6"/>
<circle cx="110.8" cy="98.7" r="4" class="c6"/>
<circle cx="238.7" cy="120.2" r="4" class="c6"/>
<circle cx="178.4" cy="121.8" r="4" class="c6"/>
<circle cx="101.1" cy="100.3" r="4" class="c6"/>
<circle cx="159.1" cy="52.4" r="4" class="c6"/>
<circle cx="166.3" cy="65.6" r="4" class="c6"/>
<circle cx="69.8" cy="44.1" r="4" class="c6"/>
<circle cx="229.1" cy="125.1" r="4" class="c6"/>
<circle cx="200.1" cy="105.3" r="4" class="c6"/>
<circle cx="139.8" cy="73.9" r="4" class="c6"/>
<circle cx="144.6" cy="128.4" r="4" class="c6"/>
<circle cx="144.6" cy="123.5" r="4" class="c6"/>
<circle cx="195.3" cy="103.6" r="4" class="c6"/>
<circle cx="632.3" cy="295.5" r="4" class="c7"/>
<circle cx="506.7" cy="237.6" r="4" class="c7"/>
<circle cx="596" cy="267.4" r="4" class="c7"/>
<circle cx="509.1" cy="255.8" r="4" class="c7"/>
<circle cx="632.3" cy="250.8" r="4" class="c7"/>
<circle cx="559.8" cy="262.4" r="4" class="c7"/>
<circle cx="562.2" cy="235.9" r="4" class="c7"/>
<circle cx="564.7" cy="275.6" r="4" class="c7"/>
<circle cx="610.5" cy="269" r="4" class="c7"/>
<circle cx="600.9" cy="260.7" r="4" class="c7"/>
<g pointer-events="none" class="c8">
<line x1="69.8" y1="66.2" x2="632.3" y2="282.4" stroke="var(--muted)" stroke-width="1.5" stroke-dasharray="6 4" stroke-linecap="round"/>
<g>
<rect x="608" y="263.4" width="26.3" height="16" rx="5" fill="var(--panel)" opacity="0.94"/>
<text x="612" y="271.4" dy="0.35em" font-size="10.5" fill="var(--muted)" text-anchor="start" font-weight="500" style="font-variant-numeric: tabular-nums">추세</text></g></g>
<g pointer-events="none" class="c8">
<text x="567.8" y="262.4" dy="0.35em" font-size="11" fill="var(--ink)" text-anchor="start" font-weight="700" style="font-variant-numeric: tabular-nums">대형</text></g>
<g pointer-events="none" class="c8">
<text x="249.2" y="156.6" dy="0.35em" font-size="11" fill="var(--muted)" text-anchor="start" font-weight="600" style="font-variant-numeric: tabular-nums">중형</text></g>
<g pointer-events="none" class="c8">
<text x="112.6" y="73.9" dy="0.35em" font-size="11" fill="var(--muted)" text-anchor="start" font-weight="600" style="font-variant-numeric: tabular-nums">소형</text></g></svg></div></div>
<p style="margin: 0px; font-size: 12px; color: var(--muted); line-height: 1.4">출처: 가상 데이터</p>
<footer style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; margin-top: 2px"><span style="font-size: 17px; font-weight: 800; color: var(--ink); letter-spacing: -0.3px; line-height: 1.3">할인율 15%를 넘긴 10곳은 모두 대형 고객이며 평균 이익률은 8.1%임</span></footer></section>
</body>
</html>
`````

## 내 데이터

