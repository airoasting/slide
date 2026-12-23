# 불릿 차트 프롬프트

아래 차트와 같은 모양으로 내 데이터를 그려 줘. 필요한 것은 이 글에 모두 있으니 다른 파일이나 URL을 찾지 않는다.

- 쓰임: 실적을 목표선과 성과 구간 위에 함께 표시한 막대
- 잘 맞는 경우: 목표가 있는 KPI 여러 개를 좁은 자리에 모아 볼 때 잘 맞습니다.
- 맞지 않는 경우: 목표나 평가 구간이 정해져 있지 않을 때는 맞지 않습니다.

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
  "type": "bullet",
  "data": [
    {"사업부":"국내 유통(억 원)","실적":412,"목표":400,"미흡":320,"보통":380,"우수":440},
    {"사업부":"온라인(억 원)","실적":268,"목표":280,"미흡":200,"보통":250,"우수":310},
    {"사업부":"B2B(억 원)","실적":243,"목표":300,"미흡":220,"보통":270,"우수":330},
    {"사업부":"해외(억 원)","실적":131,"목표":150,"미흡":100,"보통":130,"우수":170}
  ],
  "encoding": {"label":"사업부","value":"실적","target":"목표"},
  "options": {"locale":"ko-KR","ranges":["미흡","보통","우수"],"highlight":"B2B(억 원)"},
  "card": {
    "title": "사업부별 매출 목표 대비 실적",
    "subtitle": "3분기 누적 매출(억 원), 세로선은 목표",
    "takeaway": "B2B는 목표의 81%에 그쳐 네 사업부 가운데 가장 낮음",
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
<title>사업부별 매출 목표 대비 실적</title>
<style>
:root {
  --panel: #FFFAEF;
  --ink: #3A2516;
  --muted: #73593F;
  --accent: #CF331F;
  --line: #E8DCC2;
  --neutral: #DCCFB4;
  --neutral-strong: #A08A6B;
  --neutral-soft: #F3EAD6;
  --font: "Pretendard Variable", Pretendard, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", system-ui, -apple-system, sans-serif;
  --radius: 4px;
}
body { margin: 0; padding: 24px; background: #fff; }
svg { display: block; overflow: visible; }
.card { max-width: 720px; margin: 0 auto; }
.c1 { opacity: 1 }
.c2 { fill: var(--neutral-soft); opacity: 1 }
.c3 { fill: var(--neutral); opacity: 1 }
.c4 { fill: color-mix(in oklab, var(--neutral) 62%, var(--neutral-strong)); opacity: 1 }
.c5 { fill: var(--ink) }
.c6 { stroke: var(--ink); stroke-width: 2.5; stroke-linecap: round; opacity: 1 }
.c7 { fill: var(--ink); font-size: 11.5px; font-weight: 600; text-anchor: end; font-variant-numeric: tabular-nums }
.c8 { fill: var(--muted); font-size: 12px; font-weight: 600; text-anchor: end; font-variant-numeric: tabular-nums }
</style>
</head>
<body>
<section style="background: var(--panel); color: var(--ink); border: 1px solid var(--line); border-radius: var(--radius); padding: 20px 20px 16px; display: flex; flex-direction: column; gap: 12px; box-sizing: border-box; font-family: var(--font); word-break: keep-all; text-wrap: balance" class="card">
<header style="display: flex; flex-direction: column; gap: 6px">
<div style="display: flex; align-items: center; gap: 10px"><h3 style="margin: 0px; font-size: 22px; font-weight: 800; color: var(--ink); letter-spacing: -0.5px; line-height: 1.3; flex: 1 1 0%; overflow: hidden; text-overflow: ellipsis">사업부별 매출 목표 대비 실적</h3></div>
<div style="display: flex; align-items: center; justify-content: space-between; gap: 4px 12px; flex-wrap: wrap; min-height: 18px"><span style="font-size: 12.5px; color: var(--muted); line-height: 1.4">3분기 누적 매출(억 원), 세로선은 목표</span></div></header>
<div style="flex: 1 1 0%; display: flex; flex-direction: column; justify-content: center">
<div aria-label="사업부별 매출 목표 대비 실적" style="width: 100%; font-family: var(--font); color: var(--ink)">
<svg viewBox="0 0 678 340" width="100%" preserveAspectRatio="xMidYMid meet" style="font-family: inherit">
<g class="c1">
<path d="M93.8,32.5H444.5V58.5H93.8A3,3 0 0 1 90.8,55.5V35.5A3,3 0 0 1 93.8,32.5Z" class="c2"/>
<path d="M444.5,32.5H510.8V58.5H444.5V32.5Z" class="c3"/>
<path d="M510.8,32.5H577.1V58.5H510.8V32.5Z" class="c3"/>
<path d="M577.1,32.5H640.5A3,3 0 0 1 643.5,35.5V55.5A3,3 0 0 1 640.5,58.5H577.1V32.5Z" class="c4"/>
<path d="M92.8,39.5H544.2A2,2 0 0 1 546.2,41.5V49.5A2,2 0 0 1 544.2,51.5H92.8A2,2 0 0 1 90.8,49.5V41.5A2,2 0 0 1 92.8,39.5Z" class="c5"/>
<line x1="532.9" x2="532.9" y1="30.5" y2="60.5" class="c6"/>
<text x="84.8" y="45.5" dy="0.35em" class="c7">국내 유통(억 원)</text>
<text x="676" y="45.5" dy="0.35em" class="c8">412</text></g>
<g class="c1">
<path d="M93.8,115.5H367.1V141.5H93.8A3,3 0 0 1 90.8,138.5V118.5A3,3 0 0 1 93.8,115.5Z" class="c2"/>
<path d="M367.1,115.5H436.2V141.5H367.1V115.5Z" class="c3"/>
<path d="M436.2,115.5H519.1V141.5H436.2V115.5Z" class="c3"/>
<path d="M519.1,115.5H640.5A3,3 0 0 1 643.5,118.5V138.5A3,3 0 0 1 640.5,141.5H519.1V115.5Z" class="c4"/>
<path d="M92.8,122.5H459.1A2,2 0 0 1 461.1,124.5V132.5A2,2 0 0 1 459.1,134.5H92.8A2,2 0 0 1 90.8,132.5V124.5A2,2 0 0 1 92.8,122.5Z" class="c5"/>
<line x1="477.7" x2="477.7" y1="113.5" y2="143.5" class="c6"/>
<text x="84.8" y="128.5" dy="0.35em" class="c7">온라인(억 원)</text>
<text x="676" y="128.5" dy="0.35em" class="c8">268</text></g>
<g class="c1">
<path d="M93.8,198.5H394.8V224.5H93.8A3,3 0 0 1 90.8,221.5V201.5A3,3 0 0 1 93.8,198.5Z" class="c2"/>
<path d="M394.8,198.5H463.9V224.5H394.8V198.5Z" class="c3"/>
<path d="M463.9,198.5H546.8V224.5H463.9V198.5Z" class="c3"/>
<path d="M546.8,198.5H640.5A3,3 0 0 1 643.5,201.5V221.5A3,3 0 0 1 640.5,224.5H546.8V198.5Z" class="c4"/>
<path d="M92.8,205.5H424.5A2,2 0 0 1 426.5,207.5V215.5A2,2 0 0 1 424.5,217.5H92.8A2,2 0 0 1 90.8,215.5V207.5A2,2 0 0 1 92.8,205.5Z" fill="var(--accent)"/>
<line x1="505.3" x2="505.3" y1="196.5" y2="226.5" class="c6"/>
<text x="84.8" y="211.5" dy="0.35em" font-size="11.5" fill="var(--ink)" text-anchor="end" font-weight="800" style="font-variant-numeric: tabular-nums">B2B(억 원)</text>
<text x="676" y="211.5" dy="0.35em" font-size="12" fill="var(--ink)" text-anchor="end" font-weight="800" style="font-variant-numeric: tabular-nums">243</text></g>
<g class="c1">
<path d="M93.8,281.5H367.1V307.5H93.8A3,3 0 0 1 90.8,304.5V284.5A3,3 0 0 1 93.8,281.5Z" class="c2"/>
<path d="M367.1,281.5H450V307.5H367.1V281.5Z" class="c3"/>
<path d="M450,281.5H560.6V307.5H450V281.5Z" class="c3"/>
<path d="M560.6,281.5H640.5A3,3 0 0 1 643.5,284.5V304.5A3,3 0 0 1 640.5,307.5H560.6V281.5Z" class="c4"/>
<path d="M92.8,288.5H450.8A2,2 0 0 1 452.8,290.5V298.5A2,2 0 0 1 450.8,300.5H92.8A2,2 0 0 1 90.8,298.5V290.5A2,2 0 0 1 92.8,288.5Z" class="c5"/>
<line x1="505.3" x2="505.3" y1="279.5" y2="309.5" class="c6"/>
<text x="84.8" y="294.5" dy="0.35em" class="c7">해외(억 원)</text>
<text x="676" y="294.5" dy="0.35em" class="c8">131</text></g></svg></div></div>
<p style="margin: 0px; font-size: 12px; color: var(--muted); line-height: 1.4">출처: 가상 데이터</p>
<footer style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; margin-top: 2px"><span style="font-size: 17px; font-weight: 800; color: var(--ink); letter-spacing: -0.3px; line-height: 1.3">B2B는 목표의 81%에 그쳐 네 사업부 가운데 가장 낮음</span></footer></section>
</body>
</html>
`````

## 내 데이터

