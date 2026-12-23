# 덤벨 차트 프롬프트

아래 차트와 같은 모양으로 내 데이터를 그려 줘. 필요한 것은 이 글에 모두 있으니 다른 파일이나 URL을 찾지 않는다.

- 쓰임: 항목별 두 값을 점으로 연결해 격차를 보여 주는 차트
- 잘 맞는 경우: 개선 전후, 목표와 실적처럼 두 값의 차이가 이야기의 중심일 때 잘 맞습니다.
- 맞지 않는 경우: 항목마다 값이 하나뿐일 때는 맞지 않습니다.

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
  "type": "dumbbell",
  "data": [
    {"라인":"구미 1라인","개선전":91.2,"개선후":94},
    {"라인":"구미 2라인","개선전":86.5,"개선후":93.8},
    {"라인":"평택 1라인","개선전":92.8,"개선후":95.1},
    {"라인":"평택 2라인","개선전":89.4,"개선후":92.2},
    {"라인":"울산 1라인","개선전":88.1,"개선후":90.3},
    {"라인":"울산 2라인","개선전":90.6,"개선후":91.4}
  ],
  "encoding": {"label":"라인","start":"개선전","end":"개선후"},
  "options": {"locale":"ko-KR","labels":["개선 전","개선 후"],"highlight":"구미 2라인","unit":"%","sort":true},
  "card": {
    "title": "라인별 공정 수율 개선 폭",
    "subtitle": "개선 전 3개월과 개선 후 3개월 평균 수율(%)",
    "takeaway": "구미 2라인은 수율이 7.3%p 올라 개선 폭이 가장 큼",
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
<title>라인별 공정 수율 개선 폭</title>
<style>
:root {
  --panel: #FFFAEF;
  --ink: #3A2516;
  --muted: #73593F;
  --accent: #CF331F;
  --line: #E8DCC2;
  --neutral: #DCCFB4;
  --neutral-strong: #A08A6B;
  --font: "Pretendard Variable", Pretendard, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", system-ui, -apple-system, sans-serif;
  --radius: 4px;
}
body { margin: 0; padding: 24px; background: #fff; }
svg { display: block; overflow: visible; }
.card { max-width: 720px; margin: 0 auto; }
.c1 { stroke: var(--line) }
.c2 { fill: var(--muted); font-size: 10.5px; font-weight: 400; text-anchor: middle; font-variant-numeric: tabular-nums }
.c3 { opacity: 1 }
.c4 { stroke: var(--neutral); stroke-width: 4; stroke-opacity: 1; stroke-linecap: round }
.c5 { fill: var(--neutral-strong); opacity: 1 }
.c6 { fill: var(--ink); stroke: none; stroke-width: 2; opacity: 1 }
.c7 { fill: var(--muted); font-size: 11.5px; font-weight: 600; text-anchor: end; font-variant-numeric: tabular-nums }
.c8 { fill: var(--muted); font-size: 11px; font-weight: 600; text-anchor: start; font-variant-numeric: tabular-nums }
</style>
</head>
<body>
<section style="background: var(--panel); color: var(--ink); border: 1px solid var(--line); border-radius: var(--radius); padding: 20px 20px 16px; display: flex; flex-direction: column; gap: 12px; box-sizing: border-box; font-family: var(--font); word-break: keep-all; text-wrap: balance" class="card">
<header style="display: flex; flex-direction: column; gap: 6px">
<div style="display: flex; align-items: center; gap: 10px"><h3 style="margin: 0px; font-size: 22px; font-weight: 800; color: var(--ink); letter-spacing: -0.5px; line-height: 1.3; flex: 1 1 0%; overflow: hidden; text-overflow: ellipsis">라인별 공정 수율 개선 폭</h3></div>
<div style="display: flex; align-items: center; justify-content: space-between; gap: 4px 12px; flex-wrap: wrap; min-height: 18px"><span style="font-size: 12.5px; color: var(--muted); line-height: 1.4">개선 전 3개월과 개선 후 3개월 평균 수율(%)</span></div></header>
<div style="flex: 1 1 0%; display: flex; flex-direction: column; justify-content: center">
<div aria-label="라인별 공정 수율 개선 폭" style="width: 100%; font-family: var(--font); color: var(--ink)">
<svg viewBox="0 0 678 340" width="100%" preserveAspectRatio="xMidYMid meet" style="font-family: inherit">
<g>
<g>
<line x1="70.4" x2="70.4" y1="18" y2="322" class="c1"/>
<text x="70.4" y="332" dy="0.35em" class="c2">86</text></g>
<g>
<line x1="186.9" x2="186.9" y1="18" y2="322" class="c1"/>
<text x="186.9" y="332" dy="0.35em" class="c2">88</text></g>
<g>
<line x1="303.3" x2="303.3" y1="18" y2="322" class="c1"/>
<text x="303.3" y="332" dy="0.35em" class="c2">90</text></g>
<g>
<line x1="419.7" x2="419.7" y1="18" y2="322" class="c1"/>
<text x="419.7" y="332" dy="0.35em" class="c2">92</text></g>
<g>
<line x1="536.2" x2="536.2" y1="18" y2="322" class="c1"/>
<text x="536.2" y="332" dy="0.35em" class="c2">94</text></g>
<circle cx="74.4" cy="8" r="4" fill="var(--neutral-strong)"/>
<text x="82.4" y="8" dy="0.35em" font-size="10.5" fill="var(--muted)" text-anchor="start" font-weight="400" style="font-variant-numeric: tabular-nums">개선 전</text>
<circle cx="122.6" cy="8" r="4.5" fill="var(--ink)"/>
<text x="130.6" y="8" dy="0.35em" font-size="10.5" fill="var(--muted)" text-anchor="start" font-weight="400" style="font-variant-numeric: tabular-nums">개선 후</text></g>
<g class="c3">
<line x1="466.3" x2="600.2" y1="47" y2="47" class="c4"/>
<circle cx="466.3" cy="47" r="4.5" class="c5"/>
<circle cx="600.2" cy="47" r="5.5" class="c6"/>
<text x="60.4" y="47" dy="0.35em" class="c7">평택 1라인</text>
<text x="610.2" y="47" dy="0.35em" class="c8">95.1</text></g>
<g class="c3">
<line x1="373.2" x2="536.2" y1="97" y2="97" class="c4"/>
<circle cx="373.2" cy="97" r="4.5" class="c5"/>
<circle cx="536.2" cy="97" r="5.5" class="c6"/>
<text x="60.4" y="97" dy="0.35em" class="c7">구미 1라인</text>
<text x="546.2" y="97" dy="0.35em" class="c8">94</text></g>
<g class="c3">
<line x1="99.5" x2="524.5" y1="147" y2="147" stroke="var(--accent)" stroke-opacity="0.55" stroke-width="4" stroke-linecap="round"/>
<circle cx="99.5" cy="147" r="4.5" class="c5"/>
<circle cx="524.5" cy="147" r="5.5" fill="var(--accent)" stroke="none" stroke-width="2" opacity="1"/>
<text x="60.4" y="147" dy="0.35em" font-size="11.5" fill="var(--ink)" text-anchor="end" font-weight="800" style="font-variant-numeric: tabular-nums">구미 2라인</text>
<text x="534.5" y="147" dy="0.35em" font-size="11" fill="var(--ink)" text-anchor="start" font-weight="800" style="font-variant-numeric: tabular-nums">93.8</text></g>
<g class="c3">
<line x1="268.4" x2="431.4" y1="197" y2="197" class="c4"/>
<circle cx="268.4" cy="197" r="4.5" class="c5"/>
<circle cx="431.4" cy="197" r="5.5" class="c6"/>
<text x="60.4" y="197" dy="0.35em" class="c7">평택 2라인</text>
<text x="441.4" y="197" dy="0.35em" class="c8">92.2</text></g>
<g class="c3">
<line x1="338.2" x2="384.8" y1="247" y2="247" class="c4"/>
<circle cx="338.2" cy="247" r="4.5" class="c5"/>
<circle cx="384.8" cy="247" r="5.5" class="c6"/>
<text x="60.4" y="247" dy="0.35em" class="c7">울산 2라인</text>
<text x="394.8" y="247" dy="0.35em" class="c8">91.4</text></g>
<g class="c3">
<line x1="192.7" x2="320.8" y1="297" y2="297" class="c4"/>
<circle cx="192.7" cy="297" r="4.5" class="c5"/>
<circle cx="320.8" cy="297" r="5.5" class="c6"/>
<text x="60.4" y="297" dy="0.35em" class="c7">울산 1라인</text>
<text x="330.8" y="297" dy="0.35em" class="c8">90.3</text></g></svg></div></div>
<p style="margin: 0px; font-size: 12px; color: var(--muted); line-height: 1.4">출처: 가상 데이터</p>
<footer style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; margin-top: 2px"><span style="font-size: 17px; font-weight: 800; color: var(--ink); letter-spacing: -0.3px; line-height: 1.3">구미 2라인은 수율이 7.3%p 올라 개선 폭이 가장 큼</span></footer></section>
</body>
</html>
`````

## 내 데이터

