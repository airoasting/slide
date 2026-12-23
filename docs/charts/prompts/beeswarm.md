# 비스웜 프롬프트

아래 차트와 같은 모양으로 내 데이터를 그려 줘. 필요한 것은 이 글에 모두 있으니 다른 파일이나 URL을 찾지 않는다.

- 쓰임: 개별 점을 중첩 없이 배열해 개인별 분포를 보여 주는 차트
- 잘 맞는 경우: 영업 사원 한 명 한 명의 성과가 그룹별로 어떻게 퍼져 있는지 볼 때 잘 맞습니다.
- 맞지 않는 경우: 점이 수천 개를 넘어 겹칠 때는 맞지 않습니다. 이때는 박스 플롯이나 릿지라인이 낫습니다.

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
  "type": "beeswarm",
  "data": [
    {"사원":"1본부 01","본부":"1본부","달성률":101},
    {"사원":"1본부 02","본부":"1본부","달성률":92},
    {"사원":"1본부 03","본부":"1본부","달성률":102},
    {"사원":"1본부 04","본부":"1본부","달성률":89},
    {"사원":"1본부 05","본부":"1본부","달성률":83},
    {"사원":"1본부 06","본부":"1본부","달성률":95},
    {"사원":"1본부 07","본부":"1본부","달성률":86},
    {"사원":"1본부 08","본부":"1본부","달성률":91},
    {"사원":"1본부 09","본부":"1본부","달성률":93},
    {"사원":"1본부 10","본부":"1본부","달성률":88},
    {"사원":"1본부 11","본부":"1본부","달성률":102},
    {"사원":"1본부 12","본부":"1본부","달성률":91},
    {"사원":"1본부 13","본부":"1본부","달성률":117},
    {"사원":"1본부 14","본부":"1본부","달성률":90},
    {"사원":"1본부 15","본부":"1본부","달성률":110},
    {"사원":"1본부 16","본부":"1본부","달성률":80},
    {"사원":"1본부 17","본부":"1본부","달성률":96},
    {"사원":"1본부 18","본부":"1본부","달성률":98},
    {"사원":"2본부 01","본부":"2본부","달성률":92},
    {"사원":"2본부 02","본부":"2본부","달성률":80},
    {"사원":"2본부 03","본부":"2본부","달성률":107},
    {"사원":"2본부 04","본부":"2본부","달성률":87},
    {"사원":"2본부 05","본부":"2본부","달성률":83},
    {"사원":"2본부 06","본부":"2본부","달성률":110},
    {"사원":"2본부 07","본부":"2본부","달성률":95},
    {"사원":"2본부 08","본부":"2본부","달성률":95},
    {"사원":"2본부 09","본부":"2본부","달성률":89},
    {"사원":"2본부 10","본부":"2본부","달성률":90},
    {"사원":"2본부 11","본부":"2본부","달성률":95},
    {"사원":"2본부 12","본부":"2본부","달성률":89},
    {"사원":"2본부 13","본부":"2본부","달성률":72},
    {"사원":"2본부 14","본부":"2본부","달성률":97},
    {"사원":"2본부 15","본부":"2본부","달성률":101},
    {"사원":"2본부 16","본부":"2본부","달성률":97},
    {"사원":"2본부 17","본부":"2본부","달성률":79},
    {"사원":"3본부 01","본부":"3본부","달성률":111},
    {"사원":"3본부 02","본부":"3본부","달성률":114},
    {"사원":"3본부 03","본부":"3본부","달성률":97},
    {"사원":"3본부 04","본부":"3본부","달성률":103},
    {"사원":"3본부 05","본부":"3본부","달성률":102},
    {"사원":"3본부 06","본부":"3본부","달성률":107},
    {"사원":"3본부 07","본부":"3본부","달성률":99},
    {"사원":"3본부 08","본부":"3본부","달성률":118},
    {"사원":"3본부 09","본부":"3본부","달성률":115},
    {"사원":"3본부 10","본부":"3본부","달성률":111},
    {"사원":"3본부 11","본부":"3본부","달성률":118},
    {"사원":"3본부 12","본부":"3본부","달성률":115},
    {"사원":"3본부 13","본부":"3본부","달성률":111},
    {"사원":"3본부 14","본부":"3본부","달성률":111},
    {"사원":"3본부 15","본부":"3본부","달성률":91},
    {"사원":"3본부 16","본부":"3본부","달성률":92}
  ],
  "encoding": {"value":"달성률","group":"본부","label":"사원"},
  "options": {"locale":"ko-KR","highlight":"3본부","unit":"%","showMedian":true},
  "card": {
    "title": "영업 사원별 연간 목표 달성률",
    "subtitle": "2026년 1~11월 개인별 목표 대비(%)",
    "takeaway": "3본부는 16명 중 12명이 목표를 넘겨 초과 달성 인원이 가장 많음",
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
<title>영업 사원별 연간 목표 달성률</title>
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
.c1 { stroke: var(--line) }
.c2 { fill: var(--muted); font-size: 10.5px; font-weight: 400; text-anchor: middle; font-variant-numeric: tabular-nums }
.c3 { fill: var(--neutral-strong); fill-opacity: 0.72; stroke: none; stroke-width: 1.6 }
.c4 { fill: var(--accent); fill-opacity: 0.95; stroke: none; stroke-width: 1.6 }
.c5 { opacity: 1 }
.c6 { stroke: var(--ink); stroke-width: 1.6; stroke-dasharray: 3 2 }
.c7 { fill: var(--panel); opacity: 0.92 }
.c8 { fill: var(--ink); font-size: 10px; font-weight: 700; text-anchor: middle; font-variant-numeric: tabular-nums }
</style>
</head>
<body>
<section style="background: var(--panel); color: var(--ink); border: 1px solid var(--line); border-radius: var(--radius); padding: 20px 20px 16px; display: flex; flex-direction: column; gap: 12px; box-sizing: border-box; font-family: var(--font); word-break: keep-all; text-wrap: balance" class="card">
<header style="display: flex; flex-direction: column; gap: 6px">
<div style="display: flex; align-items: center; gap: 10px"><h3 style="margin: 0px; font-size: 22px; font-weight: 800; color: var(--ink); letter-spacing: -0.5px; line-height: 1.3; flex: 1 1 0%; overflow: hidden; text-overflow: ellipsis">영업 사원별 연간 목표 달성률</h3></div>
<div style="display: flex; align-items: center; justify-content: space-between; gap: 4px 12px; flex-wrap: wrap; min-height: 18px"><span style="font-size: 12.5px; color: var(--muted); line-height: 1.4">2026년 1~11월 개인별 목표 대비(%)</span></div></header>
<div style="flex: 1 1 0%; display: flex; flex-direction: column; justify-content: center">
<div aria-label="영업 사원별 연간 목표 달성률" style="width: 100%; font-family: var(--font); color: var(--ink)">
<svg viewBox="0 0 678 340" width="100%" preserveAspectRatio="xMidYMid meet" style="font-family: inherit">
<g>
<g>
<line x1="47.2" x2="47.2" y1="6" y2="320" class="c1"/>
<text x="47.2" y="331" dy="0.35em" class="c2">70</text></g>
<g>
<line x1="171.4" x2="171.4" y1="6" y2="320" class="c1"/>
<text x="171.4" y="331" dy="0.35em" class="c2">80</text></g>
<g>
<line x1="295.5" x2="295.5" y1="6" y2="320" class="c1"/>
<text x="295.5" y="331" dy="0.35em" class="c2">90</text></g>
<g>
<line x1="419.7" x2="419.7" y1="6" y2="320" class="c1"/>
<text x="419.7" y="331" dy="0.35em" class="c2">100</text></g>
<g>
<line x1="543.8" x2="543.8" y1="6" y2="320" class="c1"/>
<text x="543.8" y="331" dy="0.35em" class="c2">110</text></g>
<g>
<line x1="668" x2="668" y1="6" y2="320" class="c1"/>
<text x="668" y="331" dy="0.35em" class="c2">120</text></g>
<g>
<text x="37.2" y="58.3" dy="0.35em" font-size="11.5" fill="var(--muted)" text-anchor="end" font-weight="600" style="font-variant-numeric: tabular-nums">1본부</text></g>
<g>
<line x1="37.2" x2="678" y1="110.7" y2="110.7" stroke="var(--line)" stroke-dasharray="2 3"/>
<text x="37.2" y="163" dy="0.35em" font-size="11.5" fill="var(--muted)" text-anchor="end" font-weight="600" style="font-variant-numeric: tabular-nums">2본부</text></g>
<g>
<line x1="37.2" x2="678" y1="215.3" y2="215.3" stroke="var(--line)" stroke-dasharray="2 3"/>
<text x="37.2" y="267.7" dy="0.35em" font-size="11.5" fill="var(--ink)" text-anchor="end" font-weight="800" style="font-variant-numeric: tabular-nums">3본부</text></g></g>
<circle cx="432.1" cy="61.8" r="5.5" class="c3"/>
<circle cx="320.4" cy="61.8" r="5.5" class="c3"/>
<circle cx="444.5" cy="61.8" r="5.5" class="c3"/>
<circle cx="283.1" cy="61.8" r="5.5" class="c3"/>
<circle cx="208.6" cy="61.8" r="5.5" class="c3"/>
<circle cx="357.6" cy="61.8" r="5.5" class="c3"/>
<circle cx="245.9" cy="61.8" r="5.5" class="c3"/>
<circle cx="307.9" cy="61.8" r="5.5" class="c3"/>
<circle cx="332.8" cy="61.8" r="5.5" class="c3"/>
<circle cx="270.7" cy="61.8" r="5.5" class="c3"/>
<circle cx="444.5" cy="74" r="5.5" class="c3"/>
<circle cx="307.9" cy="74" r="5.5" class="c3"/>
<circle cx="630.8" cy="61.8" r="5.5" class="c3"/>
<circle cx="295.5" cy="61.8" r="5.5" class="c3"/>
<circle cx="543.8" cy="61.8" r="5.5" class="c3"/>
<circle cx="171.4" cy="61.8" r="5.5" class="c3"/>
<circle cx="370" cy="61.8" r="5.5" class="c3"/>
<circle cx="394.9" cy="61.8" r="5.5" class="c3"/>
<circle cx="320.4" cy="166.5" r="5.5" class="c3"/>
<circle cx="171.4" cy="166.5" r="5.5" class="c3"/>
<circle cx="506.6" cy="166.5" r="5.5" class="c3"/>
<circle cx="258.3" cy="166.5" r="5.5" class="c3"/>
<circle cx="208.6" cy="166.5" r="5.5" class="c3"/>
<circle cx="543.8" cy="166.5" r="5.5" class="c3"/>
<circle cx="357.6" cy="166.5" r="5.5" class="c3"/>
<circle cx="357.6" cy="178.7" r="5.5" class="c3"/>
<circle cx="283.1" cy="166.5" r="5.5" class="c3"/>
<circle cx="295.5" cy="166.5" r="5.5" class="c3"/>
<circle cx="357.6" cy="154.3" r="5.5" class="c3"/>
<circle cx="283.1" cy="178.7" r="5.5" class="c3"/>
<circle cx="72" cy="166.5" r="5.5" class="c3"/>
<circle cx="382.4" cy="166.5" r="5.5" class="c3"/>
<circle cx="432.1" cy="166.5" r="5.5" class="c3"/>
<circle cx="382.4" cy="178.7" r="5.5" class="c3"/>
<circle cx="159" cy="166.5" r="5.5" class="c3"/>
<circle cx="556.3" cy="271.2" r="5.5" class="c4"/>
<circle cx="593.5" cy="271.2" r="5.5" class="c4"/>
<circle cx="382.4" cy="271.2" r="5.5" class="c4"/>
<circle cx="456.9" cy="271.2" r="5.5" class="c4"/>
<circle cx="444.5" cy="271.2" r="5.5" class="c4"/>
<circle cx="506.6" cy="271.2" r="5.5" class="c4"/>
<circle cx="407.3" cy="271.2" r="5.5" class="c4"/>
<circle cx="643.2" cy="271.2" r="5.5" class="c4"/>
<circle cx="605.9" cy="271.2" r="5.5" class="c4"/>
<circle cx="556.3" cy="283.4" r="5.5" class="c4"/>
<circle cx="643.2" cy="283.4" r="5.5" class="c4"/>
<circle cx="605.9" cy="283.4" r="5.5" class="c4"/>
<circle cx="556.3" cy="259" r="5.5" class="c4"/>
<circle cx="556.3" cy="295.6" r="5.5" class="c4"/>
<circle cx="307.9" cy="271.2" r="5.5" class="c4"/>
<circle cx="320.4" cy="271.2" r="5.5" class="c4"/>
<g pointer-events="none" class="c5">
<line x1="326.6" x2="326.6" y1="18" y2="106.7" class="c6"/>
<rect x="291.8" y="5" width="69.4" height="14" rx="5" class="c7"/>
<text x="326.6" y="12" dy="0.35em" class="c8">중앙값 92.5%</text></g>
<g pointer-events="none" class="c5">
<line x1="320.4" x2="320.4" y1="122.7" y2="211.3" class="c6"/>
<rect x="290.2" y="109.7" width="60.4" height="14" rx="5" class="c7"/>
<text x="320.4" y="116.7" dy="0.35em" class="c8">중앙값 92%</text></g>
<g pointer-events="none" class="c5">
<line x1="556.3" x2="556.3" y1="227.3" y2="316" class="c6"/>
<rect x="522.9" y="214.3" width="66.6" height="14" rx="5" class="c7"/>
<text x="556.3" y="221.3" dy="0.35em" class="c8">중앙값 111%</text></g></svg></div></div>
<p style="margin: 0px; font-size: 12px; color: var(--muted); line-height: 1.4">출처: 가상 데이터</p>
<footer style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; margin-top: 2px"><span style="font-size: 17px; font-weight: 800; color: var(--ink); letter-spacing: -0.3px; line-height: 1.3">3본부는 16명 중 12명이 목표를 넘겨 초과 달성 인원이 가장 많음</span></footer></section>
</body>
</html>
`````

## 내 데이터

