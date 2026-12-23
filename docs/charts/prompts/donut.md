# 도넛 차트 프롬프트

아래 차트와 같은 모양으로 내 데이터를 그려 줘. 필요한 것은 이 글에 모두 있으니 다른 파일이나 URL을 찾지 않는다.

- 쓰임: 중앙에 합계를 두고 구성비를 고리로 나눈 차트
- 잘 맞는 경우: 구성비만큼 합계 금액도 함께 말해야 할 때 잘 맞습니다.
- 맞지 않는 경우: 항목이 6개를 넘을 때는 맞지 않습니다.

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
  "type": "donut",
  "data": [
    {"항목":"인건비","금액":312},
    {"항목":"광고 판촉비","금액":148},
    {"항목":"임차료","금액":86},
    {"항목":"지급 수수료","금액":64},
    {"항목":"기타","금액":42}
  ],
  "encoding": {"label":"항목","value":"금액"},
  "options": {"locale":"ko-KR","highlight":"인건비","unit":"억 원","centerLabel":"판관비 합계"},
  "card": {
    "title": "판매관리비 구성",
    "subtitle": "2026년 1~11월 판관비(억 원)",
    "takeaway": "인건비가 판관비 652억 원 가운데 48%를 차지함",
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
<title>판매관리비 구성</title>
<style>
:root {
  --panel: #FFFAEF;
  --ink: #3A2516;
  --muted: #73593F;
  --accent: #CF331F;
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
.c1 { opacity: 1 }
.c2 { fill: var(--muted); font-size: 12px; font-weight: 500; text-anchor: start; font-variant-numeric: tabular-nums }
.c3 { fill: var(--muted); font-size: 12px; font-weight: 500; text-anchor: end; font-variant-numeric: tabular-nums }
</style>
</head>
<body>
<section style="background: var(--panel); color: var(--ink); border: 1px solid var(--line); border-radius: var(--radius); padding: 20px 20px 16px; display: flex; flex-direction: column; gap: 12px; box-sizing: border-box; font-family: var(--font); word-break: keep-all; text-wrap: balance" class="card">
<header style="display: flex; flex-direction: column; gap: 6px">
<div style="display: flex; align-items: center; gap: 10px"><h3 style="margin: 0px; font-size: 22px; font-weight: 800; color: var(--ink); letter-spacing: -0.5px; line-height: 1.3; flex: 1 1 0%; overflow: hidden; text-overflow: ellipsis">판매관리비 구성</h3></div>
<div style="display: flex; align-items: center; justify-content: space-between; gap: 4px 12px; flex-wrap: wrap; min-height: 18px"><span style="font-size: 12.5px; color: var(--muted); line-height: 1.4">2026년 1~11월 판관비(억 원)</span></div></header>
<div style="flex: 1 1 0%; display: flex; flex-direction: column; justify-content: center">
<div aria-label="판매관리비 구성" style="width: 100%; font-family: var(--font); color: var(--ink)">
<svg viewBox="0 0 678 340" width="100%" preserveAspectRatio="xMidYMid meet" style="font-family: inherit">
<g>
<path d="M235,4A166,166 0 0 1 257.3,334.5L248.8,272A102.9,102.9 0 0 0 235,67.1Z" fill="var(--accent)" stroke="var(--panel)" stroke-width="2" stroke-linejoin="round" opacity="1" style="transform: translate(0px, 0px)"/>
<path d="M257.3,334.5A166,166 0 0 1 75.4,215.8L136.1,198.4A102.9,102.9 0 0 0 248.8,272Z" fill="var(--ink)" stroke="var(--panel)" stroke-width="2" stroke-linejoin="round" opacity="1" style="transform: translate(0px, 0px)"/>
<path d="M75.4,215.8A166,166 0 0 1 93.4,83.3L147.2,116.3A102.9,102.9 0 0 0 136.1,198.4Z" fill="var(--neutral-strong)" stroke="var(--panel)" stroke-width="2" stroke-linejoin="round" opacity="1" style="transform: translate(0px, 0px)"/>
<path d="M93.4,83.3A166,166 0 0 1 169.6,17.4L194.5,75.4A102.9,102.9 0 0 0 147.2,116.3Z" fill="color-mix(in oklab, var(--neutral-strong) 50%, var(--neutral))" stroke="var(--panel)" stroke-width="2" stroke-linejoin="round" opacity="1" style="transform: translate(0px, 0px)"/>
<path d="M169.6,17.4A166,166 0 0 1 235,4L235,67.1A102.9,102.9 0 0 0 194.5,75.4Z" fill="var(--neutral)" stroke="var(--panel)" stroke-width="2" stroke-linejoin="round" opacity="1" style="transform: translate(0px, 0px)"/></g>
<g class="c1">
<text x="235" y="163" dy="0.35em" font-size="26" fill="var(--ink)" text-anchor="middle" font-weight="800" letter-spacing="-0.4" style="font-variant-numeric: tabular-nums">652</text>
<text x="235" y="187" dy="0.35em" font-size="11" fill="var(--muted)" text-anchor="middle" font-weight="400" style="font-variant-numeric: tabular-nums">판관비 합계</text></g>
<g>
<g class="c1">
<rect x="466" y="113" width="10" height="10" rx="2.5" fill="var(--accent)" stroke="none"/>
<text x="482" y="118" dy="0.35em" font-size="12" fill="var(--ink)" text-anchor="start" font-weight="700" style="font-variant-numeric: tabular-nums">인건비</text>
<text x="674" y="118" dy="0.35em" font-size="12" fill="var(--ink)" text-anchor="end" font-weight="800" style="font-variant-numeric: tabular-nums">48%</text></g>
<g class="c1">
<rect x="466" y="139" width="10" height="10" rx="2.5" fill="var(--ink)" stroke="none"/>
<text x="482" y="144" dy="0.35em" class="c2">광고 판촉비</text>
<text x="674" y="144" dy="0.35em" class="c3">23%</text></g>
<g class="c1">
<rect x="466" y="165" width="10" height="10" rx="2.5" fill="var(--neutral-strong)" stroke="none"/>
<text x="482" y="170" dy="0.35em" class="c2">임차료</text>
<text x="674" y="170" dy="0.35em" class="c3">13%</text></g>
<g class="c1">
<rect x="466" y="191" width="10" height="10" rx="2.5" fill="color-mix(in oklab, var(--neutral-strong) 50%, var(--neutral))" stroke="none"/>
<text x="482" y="196" dy="0.35em" class="c2">지급 수수료</text>
<text x="674" y="196" dy="0.35em" class="c3">10%</text></g>
<g class="c1">
<rect x="466" y="217" width="10" height="10" rx="2.5" fill="var(--neutral)" stroke="var(--line2)"/>
<text x="482" y="222" dy="0.35em" class="c2">기타</text>
<text x="674" y="222" dy="0.35em" class="c3">6%</text></g></g></svg></div></div>
<p style="margin: 0px; font-size: 12px; color: var(--muted); line-height: 1.4">출처: 가상 데이터</p>
<footer style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; margin-top: 2px"><span style="font-size: 17px; font-weight: 800; color: var(--ink); letter-spacing: -0.3px; line-height: 1.3">인건비가 판관비 652억 원 가운데 48%를 차지함</span></footer></section>
</body>
</html>
`````

## 내 데이터

