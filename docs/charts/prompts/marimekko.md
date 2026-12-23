# 마리메코 차트 프롬프트

아래 차트와 같은 모양으로 내 데이터를 그려 줘. 필요한 것은 이 글에 모두 있으니 다른 파일이나 URL을 찾지 않는다.

- 쓰임: 열 너비로 시장 규모를, 높이로 구성비를 표현한 차트
- 잘 맞는 경우: 권역별 매출 규모와 채널 구성을 한 장에 담을 때 잘 맞습니다.
- 맞지 않는 경우: 열이 6개를 넘거나 계열이 4개를 넘을 때는 맞지 않습니다.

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
  "type": "marimekko",
  "data": [
    {"권역":"수도권","채널":"매장","매출":420},
    {"권역":"수도권","채널":"온라인","매출":380},
    {"권역":"수도권","채널":"B2B","매출":260},
    {"권역":"영남","채널":"매장","매출":210},
    {"권역":"영남","채널":"온라인","매출":120},
    {"권역":"영남","채널":"B2B","매출":150},
    {"권역":"충청","채널":"매장","매출":120},
    {"권역":"충청","채널":"온라인","매출":60},
    {"권역":"충청","채널":"B2B","매출":70},
    {"권역":"호남","채널":"매장","매출":95},
    {"권역":"호남","채널":"온라인","매출":45},
    {"권역":"호남","채널":"B2B","매출":30},
    {"권역":"강원 제주","채널":"매장","매출":60},
    {"권역":"강원 제주","채널":"온라인","매출":25},
    {"권역":"강원 제주","채널":"B2B","매출":10}
  ],
  "encoding": {"x":"권역","series":"채널","value":"매출"},
  "options": {"locale":"ko-KR","highlight":"온라인","unit":"억 원"},
  "card": {
    "title": "권역별 매출 규모와 채널 구성",
    "subtitle": "2026년 1~11월 매출(억 원), 너비는 권역 규모",
    "takeaway": "수도권은 전체 매출의 52%를 차지하고 온라인 비중도 36%로 권역 가운데 가장 높음",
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
<title>권역별 매출 규모와 채널 구성</title>
<style>
:root {
  --panel: #FFFAEF;
  --ink: #3A2516;
  --muted: #73593F;
  --dim: #BBA98A;
  --accent: #CF331F;
  --on-accent: #FFFFFF;
  --on-ink: #FFFAEF;
  --line: #E8DCC2;
  --line2: #F1E8D3;
  --neutral: #DCCFB4;
  --font: "Pretendard Variable", Pretendard, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", system-ui, -apple-system, sans-serif;
  --radius: 4px;
}
body { margin: 0; padding: 24px; background: #fff; }
svg { display: block; overflow: visible; }
.card { max-width: 720px; margin: 0 auto; }
.c1 { display: inline-flex; align-items: center; gap: 6px; font-size: 11.5px; color: var(--muted); line-height: 1.3 }
.c2 { fill: var(--muted); font-size: 10.5px; font-weight: 400; text-anchor: end; font-variant-numeric: tabular-nums }
.c3 { opacity: 1 }
.c4 { fill: var(--ink); stroke: var(--panel); stroke-width: 1.5 }
.c5 { fill: var(--on-ink); font-size: 12px; font-weight: 700; text-anchor: middle; font-variant-numeric: tabular-nums }
.c6 { fill: var(--accent); stroke: var(--panel); stroke-width: 1.5 }
.c7 { fill: var(--on-accent); font-size: 12px; font-weight: 700; text-anchor: middle; font-variant-numeric: tabular-nums }
.c8 { fill: var(--neutral); stroke: var(--panel); stroke-width: 1.5 }
.c9 { fill: var(--ink); font-size: 12px; font-weight: 700; text-anchor: middle; font-variant-numeric: tabular-nums }
.c10 { fill: var(--ink); font-size: 11px; font-weight: 700; text-anchor: middle; font-variant-numeric: tabular-nums }
.c11 { fill: var(--muted); font-size: 10px; font-weight: 400; text-anchor: middle; font-variant-numeric: tabular-nums }
</style>
</head>
<body>
<section style="background: var(--panel); color: var(--ink); border: 1px solid var(--line); border-radius: var(--radius); padding: 20px 20px 16px; display: flex; flex-direction: column; gap: 12px; box-sizing: border-box; font-family: var(--font); word-break: keep-all; text-wrap: balance" class="card">
<header style="display: flex; flex-direction: column; gap: 6px">
<div style="display: flex; align-items: center; gap: 10px"><h3 style="margin: 0px; font-size: 22px; font-weight: 800; color: var(--ink); letter-spacing: -0.5px; line-height: 1.3; flex: 1 1 0%; overflow: hidden; text-overflow: ellipsis">권역별 매출 규모와 채널 구성</h3></div>
<div style="display: flex; align-items: center; justify-content: space-between; gap: 4px 12px; flex-wrap: wrap; min-height: 18px"><span style="font-size: 12.5px; color: var(--muted); line-height: 1.4">2026년 1~11월 매출(억 원), 너비는 권역 규모</span>
<ul aria-label="범례" style="display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 4px 12px; margin: 0px; padding: 0px; list-style: none">
<li class="c1"><span style="width: 9px; height: 9px; flex: 0 0 auto; border-radius: 2.5px; background: var(--ink)"></span><span>매장</span></li>
<li class="c1"><span style="width: 9px; height: 9px; flex: 0 0 auto; border-radius: 2.5px; background: var(--accent)"></span><span>온라인</span></li>
<li class="c1"><span style="width: 9px; height: 9px; flex: 0 0 auto; border-radius: 2.5px; background: var(--neutral); box-shadow: inset 0 0 0 1px var(--line2)"></span><span>B2B</span></li></ul></div></header>
<div style="flex: 1 1 0%; display: flex; flex-direction: column; justify-content: center">
<div aria-label="권역별 매출 규모와 채널 구성" style="width: 100%; font-family: var(--font); color: var(--ink)">
<svg viewBox="0 0 678 340" width="100%" preserveAspectRatio="xMidYMid meet" style="font-family: inherit">
<g>
<g>
<line x1="27" x2="678" y1="306.5" y2="306.5" stroke="var(--dim)" stroke-width="1" shape-rendering="crispEdges" opacity="0.7"/>
<text x="21" y="306.5" dy="0.35em" class="c2">0</text></g>
<g>
<line x1="27" x2="678" y1="156.5" y2="156.5" stroke="var(--line)" stroke-width="1" shape-rendering="crispEdges" opacity="1"/>
<text x="21" y="156.5" dy="0.35em" class="c2">50</text></g>
<g>
<line x1="27" x2="678" y1="6.5" y2="6.5" stroke="var(--line)" stroke-width="1" shape-rendering="crispEdges" opacity="1"/>
<text x="21" y="6.5" dy="0.35em" class="c2">100</text></g></g>
<g class="c3">
<path d="M31,187.1H358.5V303A3,3 0 0 1 355.5,306H34A3,3 0 0 1 31,303V187.1Z" class="c4"/>
<text x="194.8" y="246.6" dy="0.35em" class="c5">40%</text></g>
<g class="c3">
<path d="M31,79.6H358.5V187.1H31V79.6Z" class="c6"/>
<text x="194.8" y="133.4" dy="0.35em" class="c7">36%</text></g>
<g class="c3">
<path d="M34,6H355.5A3,3 0 0 1 358.5,9V79.6H31V9A3,3 0 0 1 34,6Z" class="c8"/>
<text x="194.8" y="42.8" dy="0.35em" class="c9">25%</text></g>
<g class="c3">
<path d="M361.5,174.8H509.9V303A3,3 0 0 1 506.9,306H364.5A3,3 0 0 1 361.5,303V174.8Z" class="c4"/>
<text x="435.7" y="240.4" dy="0.35em" class="c5">44%</text></g>
<g class="c3">
<path d="M361.5,99.8H509.9V174.8H361.5V99.8Z" class="c6"/>
<text x="435.7" y="137.3" dy="0.35em" class="c7">25%</text></g>
<g class="c3">
<path d="M364.5,6H506.9A3,3 0 0 1 509.9,9V99.8H361.5V9A3,3 0 0 1 364.5,6Z" class="c8"/>
<text x="435.7" y="52.9" dy="0.35em" class="c9">31%</text></g>
<g class="c3">
<path d="M512.9,162H590.1V303A3,3 0 0 1 587.1,306H515.9A3,3 0 0 1 512.9,303V162Z" class="c4"/>
<text x="551.5" y="234" dy="0.35em" class="c5">48%</text></g>
<g class="c3">
<path d="M512.9,90H590.1V162H512.9V90Z" class="c6"/>
<text x="551.5" y="126" dy="0.35em" class="c7">24%</text></g>
<g class="c3">
<path d="M515.9,6H587.1A3,3 0 0 1 590.1,9V90H512.9V9A3,3 0 0 1 515.9,6Z" class="c8"/>
<text x="551.5" y="48" dy="0.35em" class="c9">28%</text></g>
<g class="c3">
<path d="M593.1,138.3H645.6V303A3,3 0 0 1 642.6,306H596.1A3,3 0 0 1 593.1,303V138.3Z" class="c4"/>
<text x="619.4" y="222.2" dy="0.35em" class="c5">56%</text></g>
<g class="c3">
<path d="M593.1,58.9H645.6V138.3H593.1V58.9Z" class="c6"/>
<text x="619.4" y="98.6" dy="0.35em" class="c7">26%</text></g>
<g class="c3">
<path d="M596.1,6H642.6A3,3 0 0 1 645.6,9V58.9H593.1V9A3,3 0 0 1 596.1,6Z" class="c8"/>
<text x="619.4" y="32.5" dy="0.35em" class="c9">18%</text></g>
<g class="c3">
<path d="M648.6,116.5H678V303A3,3 0 0 1 675,306H651.6A3,3 0 0 1 648.6,303V116.5Z" class="c4"/></g>
<g class="c3">
<path d="M648.6,37.6H678V116.5H648.6V37.6Z" class="c6"/></g>
<g class="c3">
<path d="M651.6,6H675A3,3 0 0 1 678,9V37.6H648.6V9A3,3 0 0 1 651.6,6Z" class="c8"/></g>
<g>
<g>
<text x="194.8" y="318" dy="0.35em" class="c10">수도권</text>
<text x="194.8" y="332" dy="0.35em" class="c11">52%</text></g>
<g>
<text x="435.7" y="318" dy="0.35em" class="c10">영남</text>
<text x="435.7" y="332" dy="0.35em" class="c11">23%</text></g>
<g>
<text x="551.5" y="318" dy="0.35em" class="c10">충청</text>
<text x="551.5" y="332" dy="0.35em" class="c11">12%</text></g>
<g>
<text x="619.4" y="318" dy="0.35em" class="c10">호남</text>
<text x="619.4" y="332" dy="0.35em" class="c11">8%</text></g>
<g>
<text x="663.3" y="318" dy="0.35em" class="c10">강원…</text>
<text x="663.3" y="332" dy="0.35em" class="c11">5%</text></g></g></svg></div></div>
<p style="margin: 0px; font-size: 12px; color: var(--muted); line-height: 1.4">출처: 가상 데이터</p>
<footer style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; margin-top: 2px"><span style="font-size: 17px; font-weight: 800; color: var(--ink); letter-spacing: -0.3px; line-height: 1.3">수도권은 전체 매출의 52%를 차지하고 온라인 비중도 36%로 권역 가운데 가장 높음</span></footer></section>
</body>
</html>
`````

## 내 데이터

