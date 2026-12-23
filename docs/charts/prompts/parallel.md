# 평행 좌표 프롬프트

아래 차트와 같은 모양으로 내 데이터를 그려 줘. 필요한 것은 이 글에 모두 있으니 다른 파일이나 URL을 찾지 않는다.

- 쓰임: 지표마다 세로축을 두고 대상을 선으로 연결해 비교한 차트
- 잘 맞는 경우: 후보지나 제품 사양처럼 지표 4~8개를 한 번에 비교할 때 잘 맞습니다.
- 맞지 않는 경우: 청중이 처음 보는 자리라 읽는 법을 설명할 시간이 없을 때는 맞지 않습니다.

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
  "type": "parallel",
  "data": [
    {"후보지":"평택","임대료":2.9,"고속도로거리":4,"인력수급":82,"면적":52,"서울도착":75},
    {"후보지":"이천","임대료":2.6,"고속도로거리":6,"인력수급":74,"면적":46,"서울도착":80},
    {"후보지":"천안","임대료":2.1,"고속도로거리":9,"인력수급":68,"면적":41,"서울도착":95},
    {"후보지":"여주","임대료":2.2,"고속도로거리":12,"인력수급":59,"면적":48,"서울도착":85},
    {"후보지":"음성","임대료":1.8,"고속도로거리":14,"인력수급":55,"면적":50,"서울도착":110}
  ],
  "encoding": {"label":"후보지"},
  "options": {
    "locale": "ko-KR",
    "dimensions": ["임대료","고속도로거리","인력수급","면적","서울도착"],
    "dimensionLabels": {"임대료":"평당 월 임대료(만 원)","고속도로거리":"IC까지 거리(km)","인력수급":"인력 수급 지수","면적":"가용 면적(천 평)","서울도착":"서울 도착 시간(분)"},
    "invert": ["임대료","고속도로거리","서울도착"],
    "highlight": "평택"
  },
  "card": {
    "title": "물류센터 후보지 비교",
    "subtitle": "후보지별 입지 지표 5개, 위로 갈수록 유리",
    "takeaway": "평택은 임대료를 뺀 4개 지표에서 모두 1위를 차지함",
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
<title>물류센터 후보지 비교</title>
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
.c1 { fill: none; stroke: var(--neutral-strong); stroke-width: 1.3; stroke-opacity: 0.55; stroke-linejoin: round }
.c2 { stroke: var(--dim); stroke-width: 1 }
.c3 { fill: var(--ink); font-size: 11px; font-weight: 700; text-anchor: middle; font-variant-numeric: tabular-nums }
.c4 { fill: var(--muted); font-size: 9.5px; font-weight: 400; text-anchor: start; font-variant-numeric: tabular-nums }
</style>
</head>
<body>
<section style="background: var(--panel); color: var(--ink); border: 1px solid var(--line); border-radius: var(--radius); padding: 20px 20px 16px; display: flex; flex-direction: column; gap: 12px; box-sizing: border-box; font-family: var(--font); word-break: keep-all; text-wrap: balance" class="card">
<header style="display: flex; flex-direction: column; gap: 6px">
<div style="display: flex; align-items: center; gap: 10px"><h3 style="margin: 0px; font-size: 22px; font-weight: 800; color: var(--ink); letter-spacing: -0.5px; line-height: 1.3; flex: 1 1 0%; overflow: hidden; text-overflow: ellipsis">물류센터 후보지 비교</h3></div>
<div style="display: flex; align-items: center; justify-content: space-between; gap: 4px 12px; flex-wrap: wrap; min-height: 18px"><span style="font-size: 12.5px; color: var(--muted); line-height: 1.4">후보지별 입지 지표 5개, 위로 갈수록 유리</span></div></header>
<div style="flex: 1 1 0%; display: flex; flex-direction: column; justify-content: center">
<div aria-label="물류센터 후보지 비교" style="width: 100%; font-family: var(--font); color: var(--ink)">
<svg viewBox="0 0 678 340" width="100%" preserveAspectRatio="xMidYMid meet" style="font-family: inherit">
<path d="M50.9,238.2L196.5,88.4L342.2,120.5L487.8,186.1L633.4,76.6" pointer-events="none" class="c1"/>
<path d="M50.9,108.1L196.5,176.0L342.2,184.2L487.8,316.3L633.4,199.3" pointer-events="none" class="c1"/>
<path d="M50.9,134.1L196.5,263.6L342.2,279.6L487.8,134.1L633.4,117.5" pointer-events="none" class="c1"/>
<path d="M50.9,30.0L196.5,322.0L342.2,322.0L487.8,82.0L633.4,322.0" pointer-events="none" class="c1"/>
<path d="M50.9,316.3L196.5,30.0L342.2,35.7L487.8,30.0L633.4,35.7" fill="none" stroke="var(--accent)" stroke-opacity="1" stroke-width="2.6" stroke-linejoin="round" pointer-events="none"/>
<g>
<g>
<line x1="50.9" x2="50.9" y1="30" y2="322" class="c2"/>
<text x="50.9" y="9" dy="0.35em" class="c3">평당 월 임대료(만 원)</text>
<text x="54.9" y="21" dy="0.35em" class="c4">1.8</text>
<text x="54.9" y="331" dy="0.35em" class="c4">2.9</text></g>
<g>
<line x1="196.5" x2="196.5" y1="30" y2="322" class="c2"/>
<text x="196.5" y="9" dy="0.35em" class="c3">IC까지 거리(km)</text>
<text x="200.5" y="21" dy="0.35em" class="c4">4</text>
<text x="200.5" y="331" dy="0.35em" class="c4">14</text></g>
<g>
<line x1="342.2" x2="342.2" y1="30" y2="322" class="c2"/>
<text x="342.2" y="9" dy="0.35em" class="c3">인력 수급 지수</text>
<text x="346.2" y="21" dy="0.35em" class="c4">82.5</text>
<text x="346.2" y="331" dy="0.35em" class="c4">55</text></g>
<g>
<line x1="487.8" x2="487.8" y1="30" y2="322" class="c2"/>
<text x="487.8" y="9" dy="0.35em" class="c3">가용 면적(천 평)</text>
<text x="491.8" y="21" dy="0.35em" class="c4">52</text>
<text x="491.8" y="331" dy="0.35em" class="c4">40.8</text></g>
<g>
<line x1="633.4" x2="633.4" y1="30" y2="322" class="c2"/>
<text x="633.4" y="9" dy="0.35em" class="c3">서울 도착 시간(분)</text>
<text x="637.4" y="21" dy="0.35em" class="c4">74.3</text>
<text x="637.4" y="331" dy="0.35em" class="c4">110</text></g></g>
<text x="641.4" y="35.7" dy="0.35em" font-size="11" fill="var(--ink)" text-anchor="start" font-weight="800" style="font-variant-numeric: tabular-nums">평택</text></svg></div></div>
<p style="margin: 0px; font-size: 12px; color: var(--muted); line-height: 1.4">출처: 가상 데이터</p>
<footer style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; margin-top: 2px"><span style="font-size: 17px; font-weight: 800; color: var(--ink); letter-spacing: -0.3px; line-height: 1.3">평택은 임대료를 뺀 4개 지표에서 모두 1위를 차지함</span></footer></section>
</body>
</html>
`````

## 내 데이터

