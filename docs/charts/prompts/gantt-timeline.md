# 간트 차트 프롬프트

아래 차트와 같은 모양으로 내 데이터를 그려 줘. 필요한 것은 이 글에 모두 있으니 다른 파일이나 URL을 찾지 않는다.

- 쓰임: 프로젝트 업무를 날짜 축 위 막대로 배치한 일정표
- 잘 맞는 경우: 업무별 기간과 겹침, 지금 위치, 마감까지의 여유를 한 장에 보여 줄 때 잘 맞습니다.
- 맞지 않는 경우: 업무 사이 선후 관계와 의존성이 이야기의 중심일 때는 맞지 않습니다.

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
  "type": "timeline",
  "data": [
    {"업무":"시장 조사","부서":"기획","시작":"2026-07-01","종료":"2026-07-31"},
    {"업무":"제품 설계","부서":"개발","시작":"2026-07-20","종료":"2026-09-10"},
    {"업무":"금형 제작","부서":"생산","시작":"2026-09-01","종료":"2026-10-25"},
    {"업무":"시제품 시험","부서":"개발","시작":"2026-10-10","종료":"2026-11-20"},
    {"업무":"안전 인증","부서":"품질","시작":"2026-11-10","종료":"2027-01-15"},
    {"업무":"양산 준비","부서":"생산","시작":"2026-12-01","종료":"2027-01-31"},
    {"업무":"출시 마케팅","부서":"마케팅","시작":"2027-01-05","종료":"2027-03-12"}
  ],
  "encoding": {"label":"업무","start":"시작","end":"종료","group":"부서"},
  "options": {
    "locale": "ko-KR",
    "xType": "date",
    "now": "2026-12-05",
    "referenceLines": [{"x":"2027-03-02","label":"출시일"}],
    "highlight": "안전 인증"
  },
  "card": {
    "title": "신제품 출시 일정",
    "subtitle": "2026년 7월부터 2027년 3월까지 업무별 기간",
    "takeaway": "안전 인증이 1월 15일에 끝나야 출시일까지 46일의 여유가 남음",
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
<title>신제품 출시 일정</title>
<style>
:root {
  --panel: #FFFAEF;
  --ink: #3A2516;
  --muted: #73593F;
  --dim: #BBA98A;
  --line: #E8DCC2;
  --line2: #F1E8D3;
  --neutral: #DCCFB4;
  --neutral-strong: #A08A6B;
  --font: "Pretendard Variable", Pretendard, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", system-ui, -apple-system, sans-serif;
  --radius: 4px;
}
body { margin: 0; padding: 24px; background: #fff; }
svg { display: block; overflow: visible; }
.card { max-width: 720px; margin: 0 auto; }
.c1 { display: inline-flex; align-items: center; gap: 6px; font-size: 11.5px; color: var(--muted); line-height: 1.3 }
.c2 { stroke: var(--line) }
.c3 { fill: var(--muted); font-size: 10.5px; font-weight: 400; text-anchor: middle; font-variant-numeric: tabular-nums }
.c4 { fill: var(--muted); font-size: 11.5px; font-weight: 600; text-anchor: end; font-variant-numeric: tabular-nums }
.c5 { opacity: 1 }
.c6 { fill: var(--muted); font-size: 11px; font-weight: 600; text-anchor: start; font-variant-numeric: tabular-nums }
</style>
</head>
<body>
<section style="background: var(--panel); color: var(--ink); border: 1px solid var(--line); border-radius: var(--radius); padding: 20px 20px 16px; display: flex; flex-direction: column; gap: 12px; box-sizing: border-box; font-family: var(--font); word-break: keep-all; text-wrap: balance" class="card">
<header style="display: flex; flex-direction: column; gap: 6px">
<div style="display: flex; align-items: center; gap: 10px"><h3 style="margin: 0px; font-size: 22px; font-weight: 800; color: var(--ink); letter-spacing: -0.5px; line-height: 1.3; flex: 1 1 0%; overflow: hidden; text-overflow: ellipsis">신제품 출시 일정</h3></div>
<div style="display: flex; align-items: center; justify-content: space-between; gap: 4px 12px; flex-wrap: wrap; min-height: 18px"><span style="font-size: 12.5px; color: var(--muted); line-height: 1.4">2026년 7월부터 2027년 3월까지 업무별 기간</span>
<ul aria-label="범례" style="display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 4px 12px; margin: 0px; padding: 0px; list-style: none">
<li class="c1"><span style="width: 9px; height: 9px; flex: 0 0 auto; border-radius: 2.5px; background: var(--ink)"></span><span>기획</span></li>
<li class="c1"><span style="width: 9px; height: 9px; flex: 0 0 auto; border-radius: 2.5px; background: var(--neutral-strong)"></span><span>개발</span></li>
<li class="c1"><span style="width: 9px; height: 9px; flex: 0 0 auto; border-radius: 2.5px; background: color-mix(in oklab, var(--neutral-strong) 66.7%, var(--neutral))"></span><span>생산</span></li>
<li class="c1"><span style="width: 9px; height: 9px; flex: 0 0 auto; border-radius: 2.5px; background: color-mix(in oklab, var(--neutral-strong) 33.3%, var(--neutral))"></span><span>품질</span></li>
<li class="c1"><span style="width: 9px; height: 9px; flex: 0 0 auto; border-radius: 2.5px; background: var(--neutral); box-shadow: inset 0 0 0 1px var(--line2)"></span><span>마케팅</span></li></ul></div></header>
<div style="flex: 1 1 0%; display: flex; flex-direction: column; justify-content: center">
<div aria-label="신제품 출시 일정" style="width: 100%; font-family: var(--font); color: var(--ink)">
<svg viewBox="0 0 678 340" width="100%" preserveAspectRatio="xMidYMid meet" style="font-family: inherit">
<g>
<g>
<line x1="80.2" x2="80.2" y1="24" y2="318" class="c2"/>
<text x="80.2" y="330" dy="0.35em" class="c3">2026년 7월</text></g>
<g>
<line x1="150.4" x2="150.4" y1="24" y2="318" class="c2"/>
<text x="150.4" y="330" dy="0.35em" class="c3">8월</text></g>
<g>
<line x1="220.5" x2="220.5" y1="24" y2="318" class="c2"/>
<text x="220.5" y="330" dy="0.35em" class="c3">9월</text></g>
<g>
<line x1="288.4" x2="288.4" y1="24" y2="318" class="c2"/>
<text x="288.4" y="330" dy="0.35em" class="c3">10월</text></g>
<g>
<line x1="358.6" x2="358.6" y1="24" y2="318" class="c2"/>
<text x="358.6" y="330" dy="0.35em" class="c3">11월</text></g>
<g>
<line x1="426.4" x2="426.4" y1="24" y2="318" class="c2"/>
<text x="426.4" y="330" dy="0.35em" class="c3">12월</text></g>
<g>
<line x1="496.6" x2="496.6" y1="24" y2="318" class="c2"/>
<text x="496.6" y="330" dy="0.35em" class="c3">2027년 1월</text></g>
<g>
<line x1="566.7" x2="566.7" y1="24" y2="318" class="c2"/>
<text x="566.7" y="330" dy="0.35em" class="c3">2월</text></g>
<g>
<line x1="630.1" x2="630.1" y1="24" y2="318" class="c2"/>
<text x="630.1" y="330" dy="0.35em" class="c3">3월</text></g>
<g>
<text x="63.2" y="45" dy="0.35em" class="c4">시장 조사</text></g>
<g>
<text x="63.2" y="87" dy="0.35em" class="c4">제품 설계</text></g>
<g>
<text x="63.2" y="129" dy="0.35em" class="c4">금형 제작</text></g>
<g>
<text x="63.2" y="171" dy="0.35em" class="c4">시제품 시험</text></g>
<g>
<text x="63.2" y="213" dy="0.35em" font-size="11.5" fill="var(--ink)" text-anchor="end" font-weight="700" style="font-variant-numeric: tabular-nums">안전 인증</text></g>
<g>
<text x="63.2" y="255" dy="0.35em" class="c4">양산 준비</text></g>
<g>
<text x="63.2" y="297" dy="0.35em" class="c4">출시 마케팅</text></g></g>
<g class="c5">
<rect x="80.2" y="36" width="67.9" height="18" rx="3" fill="var(--ink)" fill-opacity="1" stroke="none" stroke-width="1"/>
<text x="154.1" y="45" dy="0.35em" class="c6">30일</text></g>
<g class="c5">
<rect x="123.2" y="78" width="117.7" height="18" rx="3" fill="var(--neutral-strong)" fill-opacity="1" stroke="none" stroke-width="1"/>
<text x="246.9" y="87" dy="0.35em" class="c6">52일</text></g>
<g class="c5">
<rect x="220.5" y="120" width="122.2" height="18" rx="3" fill="color-mix(in oklab, var(--neutral-strong) 66.7%, var(--neutral))" fill-opacity="1" stroke="none" stroke-width="1"/>
<text x="348.7" y="129" dy="0.35em" class="c6">54일</text></g>
<g class="c5">
<rect x="308.8" y="162" width="92.8" height="18" rx="3" fill="var(--neutral-strong)" fill-opacity="1" stroke="none" stroke-width="1"/>
<text x="407.6" y="171" dy="0.35em" class="c6">41일</text></g>
<g class="c5">
<rect x="378.9" y="204" width="149.4" height="18" rx="3" fill="color-mix(in oklab, var(--neutral-strong) 33.3%, var(--neutral))" fill-opacity="1" stroke="var(--ink)" stroke-width="2"/>
<text x="534.3" y="213" dy="0.35em" font-size="11" fill="var(--ink)" text-anchor="start" font-weight="800" style="font-variant-numeric: tabular-nums">66일</text></g>
<g class="c5">
<rect x="426.4" y="246" width="138" height="18" rx="3" fill="color-mix(in oklab, var(--neutral-strong) 66.7%, var(--neutral))" fill-opacity="1" stroke="none" stroke-width="1"/>
<text x="570.5" y="255" dy="0.35em" class="c6">61일</text></g>
<g class="c5">
<rect x="505.6" y="288" width="149.4" height="18" rx="3" fill="var(--neutral)" fill-opacity="1" stroke="none" stroke-width="1"/>
<text x="649" y="297" dy="0.35em" font-size="11" fill="var(--ink)" text-anchor="end" font-weight="600" style="font-variant-numeric: tabular-nums">66일</text></g>
<g pointer-events="none">
<g>
<line x1="632.4" x2="632.4" y1="10" y2="318" stroke="var(--dim)" stroke-opacity="1" stroke-dasharray="4 3"/>
<g>
<rect x="635.4" y="2" width="35.4" height="16" rx="5" fill="var(--panel)" opacity="0.94"/>
<text x="639.4" y="10" dy="0.35em" font-size="10.5" fill="var(--muted)" text-anchor="start" font-weight="500" style="font-variant-numeric: tabular-nums">출시일</text></g></g>
<g>
<line x1="435.5" x2="435.5" y1="10" y2="318" stroke="var(--ink)" stroke-opacity="0.55" stroke-dasharray="2 3"/>
<g>
<rect x="438.5" y="2" width="26.3" height="16" rx="5" fill="var(--panel)" opacity="0.94"/>
<text x="442.5" y="10" dy="0.35em" font-size="10.5" fill="var(--ink)" text-anchor="start" font-weight="700" style="font-variant-numeric: tabular-nums">지금</text></g></g></g></svg></div></div>
<p style="margin: 0px; font-size: 12px; color: var(--muted); line-height: 1.4">출처: 가상 데이터</p>
<footer style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; margin-top: 2px"><span style="font-size: 17px; font-weight: 800; color: var(--ink); letter-spacing: -0.3px; line-height: 1.3">안전 인증이 1월 15일에 끝나야 출시일까지 46일의 여유가 남음</span></footer></section>
</body>
</html>
`````

## 내 데이터

