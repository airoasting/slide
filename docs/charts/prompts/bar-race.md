# 막대 레이스 프롬프트

아래 차트와 같은 모양으로 내 데이터를 그려 줘. 필요한 것은 이 글에 모두 있으니 다른 파일이나 URL을 찾지 않는다.

- 쓰임: 시점별 순위 변동을 막대의 이동으로 표현한 차트
- 잘 맞는 경우: 여러 해에 걸친 순위 역전을 발표나 영상에서 이야기로 전할 때 잘 맞습니다.
- 맞지 않는 경우: 시점 사이 값이나 순위를 정확히 비교해야 할 때는 맞지 않습니다. 이때는 범프 차트나 라인 차트가 낫습니다.

## 만드는 법

- 결과는 그대로 열리는 HTML 파일 하나다. 외부 스크립트, 외부 스타일, 차트 라이브러리를 쓰지 않는다. 인라인 SVG와 HTML로 그린다.
- 부록의 완성 HTML이 디자인의 정본이다. 색, 글자 크기와 굵기, 여백, 눈금선, 라벨 위치, 카드 틀을 그대로 따른다.
- 부록의 좌표는 예시 데이터의 것이다. 내 데이터로 바꿀 때는 좌표를 어림하지 말고, 데이터 배열과 눈금 계산식을 담은 인라인 스크립트로 SVG를 그린다. 눈금의 최솟값과 최댓값, 항목 수, 단위도 내 데이터에 맞춘다.
- 스크립트는 전체를 (() => { ... })() 안에 넣는다. 바깥에 const top, name, status처럼 브라우저가 이미 쓰는 이름을 선언하면 오류가 나서 빈 화면이 된다.
- 막대와 면적의 길이는 0에서 시작한다. 라벨이 겹치거나 잘리면 위치를 옮기거나 줄을 나눈다.
- 도형마다 <title>을 넣어 마우스를 올리면 이름과 값이 보이게 한다.
- 이 차트는 시점이 바뀌며 순위가 움직인다. 인라인 스크립트로 시점을 1초 간격으로 넘기고, 재생과 멈춤 단추를 둔다. 아래 HTML은 한 시점의 모습이다.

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
  "type": "barRace",
  "data": [
    {"제품":"냉장고","연도":2019,"판매량":520},
    {"제품":"세탁기","연도":2019,"판매량":480},
    {"제품":"에어컨","연도":2019,"판매량":450},
    {"제품":"공기청정기","연도":2019,"판매량":210},
    {"제품":"무선 청소기","연도":2019,"판매량":180},
    {"제품":"식기세척기","연도":2019,"판매량":90},
    {"제품":"의류관리기","연도":2019,"판매량":60},
    {"제품":"냉장고","연도":2020,"판매량":540},
    {"제품":"세탁기","연도":2020,"판매량":495},
    {"제품":"에어컨","연도":2020,"판매량":470},
    {"제품":"공기청정기","연도":2020,"판매량":320},
    {"제품":"무선 청소기","연도":2020,"판매량":240},
    {"제품":"식기세척기","연도":2020,"판매량":120},
    {"제품":"의류관리기","연도":2020,"판매량":95},
    {"제품":"냉장고","연도":2021,"판매량":555},
    {"제품":"세탁기","연도":2021,"판매량":510},
    {"제품":"에어컨","연도":2021,"판매량":520},
    {"제품":"공기청정기","연도":2021,"판매량":410},
    {"제품":"무선 청소기","연도":2021,"판매량":310},
    {"제품":"식기세척기","연도":2021,"판매량":170},
    {"제품":"의류관리기","연도":2021,"판매량":140},
    {"제품":"냉장고","연도":2022,"판매량":560},
    {"제품":"세탁기","연도":2022,"판매량":505},
    {"제품":"에어컨","연도":2022,"판매량":490},
    {"제품":"공기청정기","연도":2022,"판매량":395},
    {"제품":"무선 청소기","연도":2022,"판매량":380},
    {"제품":"식기세척기","연도":2022,"판매량":230},
    {"제품":"의류관리기","연도":2022,"판매량":190},
    {"제품":"냉장고","연도":2023,"판매량":548},
    {"제품":"세탁기","연도":2023,"판매량":500},
    {"제품":"에어컨","연도":2023,"판매량":530},
    {"제품":"공기청정기","연도":2023,"판매량":380},
    {"제품":"무선 청소기","연도":2023,"판매량":450},
    {"제품":"식기세척기","연도":2023,"판매량":290},
    {"제품":"의류관리기","연도":2023,"판매량":230},
    {"제품":"냉장고","연도":2024,"판매량":552},
    {"제품":"세탁기","연도":2024,"판매량":498},
    {"제품":"에어컨","연도":2024,"판매량":515},
    {"제품":"공기청정기","연도":2024,"판매량":372},
    {"제품":"무선 청소기","연도":2024,"판매량":510},
    {"제품":"식기세척기","연도":2024,"판매량":340},
    {"제품":"의류관리기","연도":2024,"판매량":265},
    {"제품":"냉장고","연도":2025,"판매량":545},
    {"제품":"세탁기","연도":2025,"판매량":492},
    {"제품":"에어컨","연도":2025,"판매량":525},
    {"제품":"공기청정기","연도":2025,"판매량":365},
    {"제품":"무선 청소기","연도":2025,"판매량":568},
    {"제품":"식기세척기","연도":2025,"판매량":395},
    {"제품":"의류관리기","연도":2025,"판매량":300},
    {"제품":"냉장고","연도":2026,"판매량":538},
    {"제품":"세탁기","연도":2026,"판매량":485},
    {"제품":"에어컨","연도":2026,"판매량":510},
    {"제품":"공기청정기","연도":2026,"판매량":360},
    {"제품":"무선 청소기","연도":2026,"판매량":612},
    {"제품":"식기세척기","연도":2026,"판매량":440},
    {"제품":"의류관리기","연도":2026,"판매량":330}
  ],
  "encoding": {"label":"제품","value":"판매량","frame":"연도"},
  "options": {"locale":"ko-KR","top":7,"highlight":"무선 청소기","unit":"천 대"},
  "card": {
    "title": "제품별 연간 판매량 순위",
    "subtitle": "2019~2026년 연간 판매량(천 대)",
    "takeaway": "무선 청소기가 2019년 5위에서 2026년 1위로 올라 냉장고를 추월함",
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
<title>제품별 연간 판매량 순위</title>
<style>
:root {
  --panel: #FFFAEF;
  --ink: #3A2516;
  --muted: #73593F;
  --accent: #CF331F;
  --line: #E8DCC2;
  --neutral: #DCCFB4;
  --font: "Pretendard Variable", Pretendard, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", system-ui, -apple-system, sans-serif;
  --radius: 4px;
}
body { margin: 0; padding: 24px; background: #fff; }
svg { display: block; overflow: visible; }
.card { max-width: 720px; margin: 0 auto; }
.c1 { fill: var(--neutral) }
.c2 { fill: var(--muted); font-size: 11.5px; font-weight: 500; text-anchor: end; font-variant-numeric: tabular-nums }
.c3 { fill: var(--ink); font-size: 11px; font-weight: 700; text-anchor: start; font-variant-numeric: tabular-nums }
</style>
</head>
<body>
<section style="background: var(--panel); color: var(--ink); border: 1px solid var(--line); border-radius: var(--radius); padding: 20px 20px 16px; display: flex; flex-direction: column; gap: 12px; box-sizing: border-box; font-family: var(--font); word-break: keep-all; text-wrap: balance" class="card">
<header style="display: flex; flex-direction: column; gap: 6px">
<div style="display: flex; align-items: center; gap: 10px"><h3 style="margin: 0px; font-size: 22px; font-weight: 800; color: var(--ink); letter-spacing: -0.5px; line-height: 1.3; flex: 1 1 0%; overflow: hidden; text-overflow: ellipsis">제품별 연간 판매량 순위</h3></div>
<div style="display: flex; align-items: center; justify-content: space-between; gap: 4px 12px; flex-wrap: wrap; min-height: 18px"><span style="font-size: 12.5px; color: var(--muted); line-height: 1.4">2019~2026년 연간 판매량(천 대)</span></div></header>
<div style="flex: 1 1 0%; display: flex; flex-direction: column; justify-content: center">
<div aria-label="제품별 연간 판매량 순위" style="width: 100%; font-family: var(--font); color: var(--ink)">
<svg viewBox="0 0 678 340" width="100%" preserveAspectRatio="xMidYMid meet" style="font-family: inherit"><defs><clipPath>
<rect x="0" y="0" width="678" height="340"/></clipPath></defs>
<text x="676" y="331" font-size="62" fill="var(--ink)" text-anchor="end" font-weight="800" opacity="0.51" letter-spacing="-1.9" style="font-variant-numeric: tabular-nums">2026</text>
<g clip-path="url(#d1)">
<g>
<path d="M69.2,11.1H595.9A3,3 0 0 1 598.9,14.1V41.3A3,3 0 0 1 595.9,44.3H69.2V11.1Z" fill="var(--accent)"/>
<text x="63.2" y="27.7" dy="0.35em" font-size="11.5" fill="var(--ink)" text-anchor="end" font-weight="800" style="font-variant-numeric: tabular-nums">무선 청소기</text>
<text x="604.9" y="27.7" dy="0.35em" font-size="11" fill="var(--ink)" text-anchor="start" font-weight="800" style="font-variant-numeric: tabular-nums">612천 대</text></g>
<g>
<path d="M69.2,58.5H531.8A3,3 0 0 1 534.8,61.5V88.7A3,3 0 0 1 531.8,91.7H69.2V58.5Z" class="c1"/>
<text x="63.2" y="75.1" dy="0.35em" class="c2">냉장고</text>
<text x="540.8" y="75.1" dy="0.35em" class="c3">538천 대</text></g>
<g>
<path d="M69.2,106H507.6A3,3 0 0 1 510.6,109V136.2A3,3 0 0 1 507.6,139.2H69.2V106Z" class="c1"/>
<text x="63.2" y="122.6" dy="0.35em" class="c2">에어컨</text>
<text x="516.6" y="122.6" dy="0.35em" class="c3">510천 대</text></g>
<g>
<path d="M69.2,153.4H486A3,3 0 0 1 489,156.4V183.6A3,3 0 0 1 486,186.6H69.2V153.4Z" class="c1"/>
<text x="63.2" y="170" dy="0.35em" class="c2">세탁기</text>
<text x="495" y="170" dy="0.35em" class="c3">485천 대</text></g>
<g>
<path d="M69.2,200.8H447A3,3 0 0 1 450,203.8V231A3,3 0 0 1 447,234H69.2V200.8Z" class="c1"/>
<text x="63.2" y="217.4" dy="0.35em" class="c2">식기세척기</text>
<text x="456" y="217.4" dy="0.35em" class="c3">440천 대</text></g>
<g>
<path d="M69.2,248.3H377.8A3,3 0 0 1 380.8,251.3V278.5A3,3 0 0 1 377.8,281.5H69.2V248.3Z" class="c1"/>
<text x="63.2" y="264.9" dy="0.35em" class="c2">공기청정기</text>
<text x="386.8" y="264.9" dy="0.35em" class="c3">360천 대</text></g>
<g>
<path d="M69.2,295.7H351.8A3,3 0 0 1 354.8,298.7V325.9A3,3 0 0 1 351.8,328.9H69.2V295.7Z" class="c1"/>
<text x="63.2" y="312.3" dy="0.35em" class="c2">의류관리기</text>
<text x="360.8" y="312.3" dy="0.35em" class="c3">330천 대</text></g></g></svg>
<div style="display: flex; align-items: center; gap: 10px; margin-top: 8px"><span style="font-size: 11px; color: var(--muted); white-space: nowrap; flex: 0 0 auto; font-variant-numeric: tabular-nums">2019</span><span style="font-size: 11px; color: var(--muted); white-space: nowrap; flex: 0 0 auto; font-variant-numeric: tabular-nums">2026</span></div></div></div>
<p style="margin: 0px; font-size: 12px; color: var(--muted); line-height: 1.4">출처: 가상 데이터</p>
<footer style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; margin-top: 2px"><span style="font-size: 17px; font-weight: 800; color: var(--ink); letter-spacing: -0.3px; line-height: 1.3">무선 청소기가 2019년 5위에서 2026년 1위로 올라 냉장고를 추월함</span></footer></section>
</body>
</html>
`````

## 내 데이터

