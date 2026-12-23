# 롤리팝 차트 프롬프트

아래 차트와 같은 모양으로 내 데이터를 그려 줘. 필요한 것은 이 글에 모두 있으니 다른 파일이나 URL을 찾지 않는다.

- 쓰임: 막대 대신 선과 점으로 순위를 간결하게 표현한 차트
- 잘 맞는 경우: 항목 7~20개의 순위를 보여 줄 때 잘 맞습니다.
- 맞지 않는 경우: 값끼리 차이가 아주 작을 때는 맞지 않습니다.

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
  "type": "lollipop",
  "data": [
    {"부서":"연구개발","시간":31.5},
    {"부서":"디지털전략","시간":28},
    {"부서":"마케팅","시간":24.5},
    {"부서":"인사","시간":22},
    {"부서":"재무","시간":20.5},
    {"부서":"영업","시간":18},
    {"부서":"구매","시간":15.5},
    {"부서":"품질","시간":14},
    {"부서":"물류","시간":9.5},
    {"부서":"생산관리","시간":6.5}
  ],
  "encoding": {"label":"부서","value":"시간"},
  "options": {"locale":"ko-KR","highlight":"생산관리","sort":true,"unit":"시간"},
  "card": {
    "title": "부서별 1인당 교육 시간",
    "subtitle": "2026년 1~11월 1인당 이수 시간(시간)",
    "takeaway": "생산관리는 6.5시간으로 10개 부서 평균 19시간의 3분의 1에 그침",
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
<title>부서별 1인당 교육 시간</title>
<style>
:root {
  --panel: #FFFAEF;
  --ink: #3A2516;
  --muted: #73593F;
  --dim: #BBA98A;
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
.c1 { fill: var(--muted); font-size: 10.5px; font-weight: 400; text-anchor: middle; font-variant-numeric: tabular-nums }
.c2 { stroke: var(--line) }
.c3 { opacity: 1 }
.c4 { stroke: var(--neutral); stroke-width: 2.2 }
.c5 { fill: var(--neutral-strong); stroke: var(--panel); stroke-width: 2; opacity: 1 }
.c6 { fill: var(--muted); font-size: 11.5px; font-weight: 600; text-anchor: end; font-variant-numeric: tabular-nums }
.c7 { fill: var(--muted); font-size: 11px; font-weight: 600; text-anchor: start; font-variant-numeric: tabular-nums }
</style>
</head>
<body>
<section style="background: var(--panel); color: var(--ink); border: 1px solid var(--line); border-radius: var(--radius); padding: 20px 20px 16px; display: flex; flex-direction: column; gap: 12px; box-sizing: border-box; font-family: var(--font); word-break: keep-all; text-wrap: balance" class="card">
<header style="display: flex; flex-direction: column; gap: 6px">
<div style="display: flex; align-items: center; gap: 10px"><h3 style="margin: 0px; font-size: 22px; font-weight: 800; color: var(--ink); letter-spacing: -0.5px; line-height: 1.3; flex: 1 1 0%; overflow: hidden; text-overflow: ellipsis">부서별 1인당 교육 시간</h3></div>
<div style="display: flex; align-items: center; justify-content: space-between; gap: 4px 12px; flex-wrap: wrap; min-height: 18px"><span style="font-size: 12.5px; color: var(--muted); line-height: 1.4">2026년 1~11월 1인당 이수 시간(시간)</span></div></header>
<div style="flex: 1 1 0%; display: flex; flex-direction: column; justify-content: center">
<div aria-label="부서별 1인당 교육 시간" style="width: 100%; font-family: var(--font); color: var(--ink)">
<svg viewBox="0 0 678 340" width="100%" preserveAspectRatio="xMidYMid meet" style="font-family: inherit">
<g>
<g>
<line x1="66" x2="66" y1="4" y2="322" stroke="var(--dim)"/>
<text x="66" y="332" dy="0.35em" class="c1">0</text></g>
<g>
<line x1="150.9" x2="150.9" y1="4" y2="322" class="c2"/>
<text x="150.9" y="332" dy="0.35em" class="c1">5</text></g>
<g>
<line x1="235.8" x2="235.8" y1="4" y2="322" class="c2"/>
<text x="235.8" y="332" dy="0.35em" class="c1">10</text></g>
<g>
<line x1="320.7" x2="320.7" y1="4" y2="322" class="c2"/>
<text x="320.7" y="332" dy="0.35em" class="c1">15</text></g>
<g>
<line x1="405.6" x2="405.6" y1="4" y2="322" class="c2"/>
<text x="405.6" y="332" dy="0.35em" class="c1">20</text></g>
<g>
<line x1="490.5" x2="490.5" y1="4" y2="322" class="c2"/>
<text x="490.5" y="332" dy="0.35em" class="c1">25</text></g>
<g>
<line x1="575.4" x2="575.4" y1="4" y2="322" class="c2"/>
<text x="575.4" y="332" dy="0.35em" class="c1">30</text></g></g>
<g class="c3">
<line x1="66" x2="600.8" y1="17" y2="17" class="c4"/>
<circle cx="600.8" cy="17" r="5.5" class="c5"/>
<text x="60" y="17" dy="0.35em" class="c6">연구개발</text>
<text x="612.8" y="17" dy="0.35em" class="c7">31.5</text></g>
<g class="c3">
<line x1="66" x2="541.4" y1="49.4" y2="49.4" class="c4"/>
<circle cx="541.4" cy="49.4" r="5.5" class="c5"/>
<text x="60" y="49.4" dy="0.35em" class="c6">디지털전략</text>
<text x="553.4" y="49.4" dy="0.35em" class="c7">28</text></g>
<g class="c3">
<line x1="66" x2="482" y1="81.9" y2="81.9" class="c4"/>
<circle cx="482" cy="81.9" r="5.5" class="c5"/>
<text x="60" y="81.9" dy="0.35em" class="c6">마케팅</text>
<text x="494" y="81.9" dy="0.35em" class="c7">24.5</text></g>
<g class="c3">
<line x1="66" x2="439.6" y1="114.3" y2="114.3" class="c4"/>
<circle cx="439.6" cy="114.3" r="5.5" class="c5"/>
<text x="60" y="114.3" dy="0.35em" class="c6">인사</text>
<text x="451.6" y="114.3" dy="0.35em" class="c7">22</text></g>
<g class="c3">
<line x1="66" x2="414.1" y1="146.8" y2="146.8" class="c4"/>
<circle cx="414.1" cy="146.8" r="5.5" class="c5"/>
<text x="60" y="146.8" dy="0.35em" class="c6">재무</text>
<text x="426.1" y="146.8" dy="0.35em" class="c7">20.5</text></g>
<g class="c3">
<line x1="66" x2="371.6" y1="179.2" y2="179.2" class="c4"/>
<circle cx="371.6" cy="179.2" r="5.5" class="c5"/>
<text x="60" y="179.2" dy="0.35em" class="c6">영업</text>
<text x="383.6" y="179.2" dy="0.35em" class="c7">18</text></g>
<g class="c3">
<line x1="66" x2="329.2" y1="211.7" y2="211.7" class="c4"/>
<circle cx="329.2" cy="211.7" r="5.5" class="c5"/>
<text x="60" y="211.7" dy="0.35em" class="c6">구매</text>
<text x="341.2" y="211.7" dy="0.35em" class="c7">15.5</text></g>
<g class="c3">
<line x1="66" x2="303.7" y1="244.1" y2="244.1" class="c4"/>
<circle cx="303.7" cy="244.1" r="5.5" class="c5"/>
<text x="60" y="244.1" dy="0.35em" class="c6">품질</text>
<text x="315.7" y="244.1" dy="0.35em" class="c7">14</text></g>
<g class="c3">
<line x1="66" x2="227.3" y1="276.6" y2="276.6" class="c4"/>
<circle cx="227.3" cy="276.6" r="5.5" class="c5"/>
<text x="60" y="276.6" dy="0.35em" class="c6">물류</text>
<text x="239.3" y="276.6" dy="0.35em" class="c7">9.5</text></g>
<g class="c3">
<line x1="66" x2="176.4" y1="309" y2="309" stroke="var(--accent)" stroke-width="2.2"/>
<circle cx="176.4" cy="309" r="6.5" fill="var(--accent)" stroke="var(--panel)" stroke-width="2" opacity="1"/>
<text x="60" y="309" dy="0.35em" font-size="11.5" fill="var(--ink)" text-anchor="end" font-weight="800" style="font-variant-numeric: tabular-nums">생산관리</text>
<text x="188.4" y="309" dy="0.35em" font-size="11" fill="var(--ink)" text-anchor="start" font-weight="800" style="font-variant-numeric: tabular-nums">6.5</text></g></svg></div></div>
<p style="margin: 0px; font-size: 12px; color: var(--muted); line-height: 1.4">출처: 가상 데이터</p>
<footer style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; margin-top: 2px"><span style="font-size: 17px; font-weight: 800; color: var(--ink); letter-spacing: -0.3px; line-height: 1.3">생산관리는 6.5시간으로 10개 부서 평균 19시간의 3분의 1에 그침</span></footer></section>
</body>
</html>
`````

## 내 데이터

