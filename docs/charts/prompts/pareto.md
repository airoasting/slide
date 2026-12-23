# 파레토 차트 프롬프트

아래 차트와 같은 모양으로 내 데이터를 그려 줘. 필요한 것은 이 글에 모두 있으니 다른 파일이나 URL을 찾지 않는다.

- 쓰임: 큰 순서의 막대에 누적 비중 선을 겹친 차트
- 잘 맞는 경우: 소수 항목이 전체의 대부분을 만드는지 확인하고 우선순위를 정할 때 잘 맞습니다.
- 맞지 않는 경우: 항목 순서 자체에 뜻이 있을 때는 맞지 않습니다(시간 순서 등).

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
  "type": "pareto",
  "data": [
    {"유형":"치수 불량","건수":412},
    {"유형":"표면 긁힘","건수":305},
    {"유형":"용접 결함","건수":198},
    {"유형":"도장 얼룩","건수":74},
    {"유형":"조립 누락","건수":52},
    {"유형":"라벨 오류","건수":38},
    {"유형":"포장 파손","건수":27},
    {"유형":"기타","건수":19}
  ],
  "encoding": {"label":"유형","value":"건수"},
  "options": {"locale":"ko-KR","threshold":80,"highlight":["치수 불량","표면 긁힘","용접 결함"],"unit":"건"},
  "card": {
    "title": "불량 유형별 발생 건수",
    "subtitle": "3분기 공정 불량(건), 선은 누적 비중",
    "takeaway": "상위 3개 유형이 불량 1,125건 중 81%를 차지함",
    "legend": [{"label":"건수","color":"neutral"},{"label":"누적 비중","color":"ink","shape":"line"}],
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
<title>불량 유형별 발생 건수</title>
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
.c2 { opacity: 1 }
.c3 { fill: var(--accent) }
.c4 { fill: var(--neutral) }
.c5 { fill: var(--ink); opacity: 1 }
.c6 { fill: var(--muted); font-size: 10.5px; font-weight: 500; text-anchor: middle; font-variant-numeric: tabular-nums }
</style>
</head>
<body>
<section style="background: var(--panel); color: var(--ink); border: 1px solid var(--line); border-radius: var(--radius); padding: 20px 20px 16px; display: flex; flex-direction: column; gap: 12px; box-sizing: border-box; font-family: var(--font); word-break: keep-all; text-wrap: balance" class="card">
<header style="display: flex; flex-direction: column; gap: 6px">
<div style="display: flex; align-items: center; gap: 10px"><h3 style="margin: 0px; font-size: 22px; font-weight: 800; color: var(--ink); letter-spacing: -0.5px; line-height: 1.3; flex: 1 1 0%; overflow: hidden; text-overflow: ellipsis">불량 유형별 발생 건수</h3></div>
<div style="display: flex; align-items: center; justify-content: space-between; gap: 4px 12px; flex-wrap: wrap; min-height: 18px"><span style="font-size: 12.5px; color: var(--muted); line-height: 1.4">3분기 공정 불량(건), 선은 누적 비중</span>
<ul aria-label="범례" style="display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 4px 12px; margin: 0px; padding: 0px; list-style: none">
<li style="display: inline-flex; align-items: center; gap: 6px; font-size: 11.5px; color: var(--muted); line-height: 1.3"><span style="width: 9px; height: 9px; flex: 0 0 auto; border-radius: 2.5px; background: var(--neutral); box-shadow: inset 0 0 0 1px var(--line2)"></span><span>건수</span></li>
<li style="display: inline-flex; align-items: center; gap: 6px; font-size: 11.5px; color: var(--muted); line-height: 1.3">
<svg width="14" height="8" style="flex: 0 0 auto">
<line x1="1" x2="13" y1="4" y2="4" stroke="var(--ink)" stroke-width="2" stroke-linecap="round"/>
<circle cx="7" cy="4" r="2.2" fill="var(--ink)"/></svg><span>누적 비중</span></li></ul></div></header>
<div style="flex: 1 1 0%; display: flex; flex-direction: column; justify-content: center">
<div aria-label="불량 유형별 발생 건수" style="width: 100%; font-family: var(--font); color: var(--ink)">
<svg viewBox="0 0 678 340" width="100%" preserveAspectRatio="xMidYMid meet" style="font-family: inherit">
<g>
<g>
<line x1="27" x2="648" y1="318.5" y2="318.5" stroke="var(--dim)" stroke-width="1" shape-rendering="crispEdges" opacity="0.7"/>
<text x="21" y="318.5" dy="0.35em" class="c1">0</text></g>
<g>
<line x1="27" x2="648" y1="165.5" y2="165.5" stroke="var(--line)" stroke-width="1" shape-rendering="crispEdges" opacity="1"/>
<text x="21" y="165.5" dy="0.35em" class="c1">50</text></g>
<g>
<line x1="27" x2="648" y1="12.5" y2="12.5" stroke="var(--line)" stroke-width="1" shape-rendering="crispEdges" opacity="1"/>
<text x="21" y="12.5" dy="0.35em" class="c1">100</text></g></g>
<line x1="27" x2="648" y1="73.2" y2="73.2" stroke="var(--dim)" stroke-dasharray="3 3" stroke-width="1"/>
<text x="652" y="73.2" dy="0.35em" font-size="10.5" fill="var(--muted)" text-anchor="start" font-weight="400" style="font-variant-numeric: tabular-nums">80%</text>
<g class="c2">
<path d="M41.8,205.9H91.9A3,3 0 0 1 94.9,208.9V318H38.8V208.9A3,3 0 0 1 41.8,205.9Z" class="c3"/></g>
<g class="c2">
<path d="M119.7,235H169.8A3,3 0 0 1 172.8,238V318H116.7V238A3,3 0 0 1 119.7,235Z" class="c3"/></g>
<g class="c2">
<path d="M197.6,264.1H247.7A3,3 0 0 1 250.7,267.1V318H194.6V267.1A3,3 0 0 1 197.6,264.1Z" class="c3"/></g>
<g class="c2">
<path d="M275.5,297.9H325.6A3,3 0 0 1 328.6,300.9V318H272.5V300.9A3,3 0 0 1 275.5,297.9Z" class="c4"/></g>
<g class="c2">
<path d="M353.4,303.9H403.5A3,3 0 0 1 406.5,306.9V318H350.4V306.9A3,3 0 0 1 353.4,303.9Z" class="c4"/></g>
<g class="c2">
<path d="M431.3,307.7H481.4A3,3 0 0 1 484.4,310.7V318H428.3V310.7A3,3 0 0 1 431.3,307.7Z" class="c4"/></g>
<g class="c2">
<path d="M509.2,310.7H559.3A3,3 0 0 1 562.3,313.7V318H506.2V313.7A3,3 0 0 1 509.2,310.7Z" class="c4"/></g>
<g class="c2">
<path d="M586.7,312.8H637.6A2.6,2.6 0 0 1 640.2,315.4V318H584.1V315.4A2.6,2.6 0 0 1 586.7,312.8Z" class="c4"/></g>
<path d="M66.8,205.9L144.7,123L222.6,69.1L300.6,49L378.4,34.9L456.4,24.5L534.3,17.2L612.2,12" fill="none" stroke="var(--ink)" stroke-width="1.6" stroke-linejoin="round" pathLength="1" pointer-events="none"/>
<circle cx="66.8" cy="205.9" r="2.4" pointer-events="none" class="c5"/>
<circle cx="144.7" cy="123" r="2.4" pointer-events="none" class="c5"/>
<circle cx="222.6" cy="69.1" r="3.6" pointer-events="none" class="c5"/>
<circle cx="300.5" cy="49" r="2.4" pointer-events="none" class="c5"/>
<circle cx="378.5" cy="34.8" r="2.4" pointer-events="none" class="c5"/>
<circle cx="456.4" cy="24.5" r="2.4" pointer-events="none" class="c5"/>
<circle cx="534.3" cy="17.2" r="2.4" pointer-events="none" class="c5"/>
<circle cx="612.2" cy="12" r="2.4" pointer-events="none" class="c5"/>
<text x="230.6" y="81.1" dy="0.35em" font-size="12" fill="var(--ink)" text-anchor="start" font-weight="800" style="font-variant-numeric: tabular-nums">81%</text>
<g>
<g>
<text x="66.8" y="331" dy="0.35em" class="c6">치수 불량</text></g>
<g>
<text x="144.7" y="331" dy="0.35em" class="c6">표면 긁힘</text></g>
<g>
<text x="222.6" y="331" dy="0.35em" class="c6">용접 결함</text></g>
<g>
<text x="300.5" y="331" dy="0.35em" class="c6">도장 얼룩</text></g>
<g>
<text x="378.5" y="331" dy="0.35em" class="c6">조립 누락</text></g>
<g>
<text x="456.4" y="331" dy="0.35em" class="c6">라벨 오류</text></g>
<g>
<text x="534.3" y="331" dy="0.35em" class="c6">포장 파손</text></g>
<g>
<text x="612.2" y="331" dy="0.35em" class="c6">기타</text></g></g></svg></div></div>
<p style="margin: 0px; font-size: 12px; color: var(--muted); line-height: 1.4">출처: 가상 데이터</p>
<footer style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; margin-top: 2px"><span style="font-size: 17px; font-weight: 800; color: var(--ink); letter-spacing: -0.3px; line-height: 1.3">상위 3개 유형이 불량 1,125건 중 81%를 차지함</span></footer></section>
</body>
</html>
`````

## 내 데이터

