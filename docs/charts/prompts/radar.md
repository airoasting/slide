# 레이더 차트 프롬프트

아래 차트와 같은 모양으로 내 데이터를 그려 줘. 필요한 것은 이 글에 모두 있으니 다른 파일이나 URL을 찾지 않는다.

- 쓰임: 평가 지표마다 축을 두고 대상의 형태를 비교한 차트
- 잘 맞는 경우: 후보 한두 곳을 지표 5~8개로 함께 평가할 때 잘 맞습니다.
- 맞지 않는 경우: 비교 대상이 3개를 넘을 때는 맞지 않습니다. 선이 겹쳐 읽기 어렵습니다.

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
  "type": "radar",
  "data": [
    {"항목":"품질","공급사":"A사","점수":72},
    {"항목":"품질","공급사":"B사","점수":90},
    {"항목":"가격","공급사":"A사","점수":88},
    {"항목":"가격","공급사":"B사","점수":70},
    {"항목":"납기","공급사":"A사","점수":70},
    {"항목":"납기","공급사":"B사","점수":86},
    {"항목":"기술력","공급사":"A사","점수":65},
    {"항목":"기술력","공급사":"B사","점수":88},
    {"항목":"재무 안정성","공급사":"A사","점수":74},
    {"항목":"재무 안정성","공급사":"B사","점수":82},
    {"항목":"협력 태도","공급사":"A사","점수":68},
    {"항목":"협력 태도","공급사":"B사","점수":84}
  ],
  "encoding": {"axis":"항목","series":"공급사","value":"점수"},
  "options": {"locale":"ko-KR","highlight":"B사","max":100,"unit":"점"},
  "card": {
    "title": "공급사 후보 평가",
    "subtitle": "평가 항목별 점수(100점 만점)",
    "takeaway": "B사는 가격에서 18점 뒤지지만 나머지 5개 항목에서 모두 앞섬",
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
<title>공급사 후보 평가</title>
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
.c1 { fill: none; stroke: var(--line); stroke-width: 1 }
.c2 { stroke: var(--line); stroke-width: 1 }
.c3 { fill: var(--ink); font-size: 9.5px; font-weight: 400; text-anchor: start; font-variant-numeric: tabular-nums }
.c4 { fill: var(--accent); stroke: var(--panel); stroke-width: 1.5 }
</style>
</head>
<body>
<section style="background: var(--panel); color: var(--ink); border: 1px solid var(--line); border-radius: var(--radius); padding: 20px 20px 16px; display: flex; flex-direction: column; gap: 12px; box-sizing: border-box; font-family: var(--font); word-break: keep-all; text-wrap: balance" class="card">
<header style="display: flex; flex-direction: column; gap: 6px">
<div style="display: flex; align-items: center; gap: 10px"><h3 style="margin: 0px; font-size: 22px; font-weight: 800; color: var(--ink); letter-spacing: -0.5px; line-height: 1.3; flex: 1 1 0%; overflow: hidden; text-overflow: ellipsis">공급사 후보 평가</h3></div>
<div style="display: flex; align-items: center; justify-content: space-between; gap: 4px 12px; flex-wrap: wrap; min-height: 18px"><span style="font-size: 12.5px; color: var(--muted); line-height: 1.4">평가 항목별 점수(100점 만점)</span>
<ul aria-label="범례" style="display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 4px 12px; margin: 0px; padding: 0px; list-style: none">
<li style="display: inline-flex; align-items: center; gap: 6px; font-size: 11.5px; color: var(--muted); line-height: 1.3"><span style="width: 9px; height: 9px; flex: 0 0 auto; border-radius: 2.5px; background: var(--neutral-strong)"></span><span>A사</span></li>
<li style="display: inline-flex; align-items: center; gap: 6px; font-size: 11.5px; color: var(--muted); line-height: 1.3"><span style="width: 9px; height: 9px; flex: 0 0 auto; border-radius: 2.5px; background: var(--accent)"></span><span>B사</span></li></ul></div></header>
<div style="flex: 1 1 0%; display: flex; flex-direction: column; justify-content: center">
<div aria-label="공급사 후보 평가" style="width: 100%; font-family: var(--font); color: var(--ink)">
<svg viewBox="0 0 678 340" width="100%" preserveAspectRatio="xMidYMid meet" style="font-family: inherit">
<g>
<path d="M339,135L371,153.5L371,190.5L339,209L307,190.5L307,153.5Z" class="c1"/>
<path d="M339,98L403.1,135L403.1,209L339,246L274.9,209L274.9,135Z" class="c1"/>
<path d="M339,61L435.1,116.5L435.1,227.5L339,283L242.9,227.5L242.9,116.5Z" class="c1"/>
<path d="M339,24L467.2,98L467.2,246L339,320L210.8,246L210.8,98Z" class="c1"/>
<line x1="339" y1="172" x2="339" y2="24" class="c2"/>
<line x1="339" y1="172" x2="467.2" y2="98" class="c2"/>
<line x1="339" y1="172" x2="467.2" y2="246" class="c2"/>
<line x1="339" y1="172" x2="339" y2="320" class="c2"/>
<line x1="339" y1="172" x2="210.8" y2="246" class="c2"/>
<line x1="339" y1="172" x2="210.8" y2="98" class="c2"/>
<text x="343" y="136" dy="0.35em" class="c3">25</text>
<text x="343" y="99" dy="0.35em" class="c3">50</text>
<text x="343" y="62" dy="0.35em" class="c3">75</text>
<text x="343" y="25" dy="0.35em" class="c3">100</text></g>
<g opacity="1" pointer-events="none">
<path d="M339,65.4L451.8,106.9L428.7,223.8L339,268.2L244.2,226.8L251.8,121.7Z" fill="var(--neutral)" fill-opacity="0.22" stroke="var(--neutral-strong)" stroke-width="1.4" stroke-linejoin="round"/></g>
<g opacity="1" pointer-events="none">
<path d="M339,38.8L428.7,120.2L449.2,235.6L339,302.2L233.9,232.7L231.3,109.8Z" fill="var(--accent)" fill-opacity="0.2" stroke="var(--accent)" stroke-width="2.2" stroke-linejoin="round"/>
<circle cx="339" cy="38.8" r="3" class="c4"/>
<circle cx="428.7" cy="120.2" r="3" class="c4"/>
<circle cx="449.2" cy="235.6" r="3" class="c4"/>
<circle cx="339" cy="302.2" r="3" class="c4"/>
<circle cx="233.9" cy="232.7" r="3" class="c4"/>
<circle cx="231.3" cy="109.8" r="3" class="c4"/></g>
<g>
<text x="339" y="8" dy="0.35em" font-size="11.5" fill="var(--muted)" text-anchor="middle" font-weight="600" style="font-variant-numeric: tabular-nums">품질</text>
<text x="477.6" y="92" dy="0.35em" font-size="11.5" fill="var(--muted)" text-anchor="start" font-weight="600" style="font-variant-numeric: tabular-nums">가격</text>
<text x="477.6" y="252" dy="0.35em" font-size="11.5" fill="var(--muted)" text-anchor="start" font-weight="600" style="font-variant-numeric: tabular-nums">납기</text>
<text x="339" y="336" dy="0.35em" font-size="11.5" fill="var(--muted)" text-anchor="middle" font-weight="600" style="font-variant-numeric: tabular-nums">기술력</text>
<text x="200.4" y="252" dy="0.35em" font-size="11.5" fill="var(--muted)" text-anchor="end" font-weight="600" style="font-variant-numeric: tabular-nums">재무 안정성</text>
<text x="200.4" y="92" dy="0.35em" font-size="11.5" fill="var(--muted)" text-anchor="end" font-weight="600" style="font-variant-numeric: tabular-nums">협력 태도</text></g></svg></div></div>
<p style="margin: 0px; font-size: 12px; color: var(--muted); line-height: 1.4">출처: 가상 데이터</p>
<footer style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; margin-top: 2px"><span style="font-size: 17px; font-weight: 800; color: var(--ink); letter-spacing: -0.3px; line-height: 1.3">B사는 가격에서 18점 뒤지지만 나머지 5개 항목에서 모두 앞섬</span></footer></section>
</body>
</html>
`````

## 내 데이터

