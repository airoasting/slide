# 나비형 막대 차트 프롬프트

아래 차트와 같은 모양으로 내 데이터를 그려 줘. 필요한 것은 이 글에 모두 있으니 다른 파일이나 URL을 찾지 않는다.

- 쓰임: 중앙 축 좌우로 두 집단을 대칭 배치한 피라미드형 막대
- 잘 맞는 경우: 연령대별 남녀처럼 두 집단의 분포를 같은 눈금으로 마주 보게 할 때 잘 맞습니다.
- 맞지 않는 경우: 집단이 셋 이상이거나 합계 하나만 중요할 때는 맞지 않습니다.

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
  "type": "bar",
  "data": [
    {"연령대":"20대","남성":118,"여성":146},
    {"연령대":"30대","남성":264,"여성":198},
    {"연령대":"40대","남성":236,"여성":102},
    {"연령대":"50대 이상","남성":142,"여성":44}
  ],
  "encoding": {"x":"연령대","y":["남성","여성"]},
  "options": {
    "locale": "ko-KR",
    "layout": "diverging",
    "orientation": "horizontal",
    "negative": ["남성"],
    "centerLabels": true,
    "highlight": "여성",
    "unit": "명"
  },
  "card": {
    "title": "연령대별 성별 임직원 수",
    "subtitle": "2026년 11월 말 재직 인원(명)",
    "takeaway": "여성 비중은 20대 55%에서 50대 이상 24%로 떨어짐",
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
<title>연령대별 성별 임직원 수</title>
<style>
:root {
  --panel: #FFFAEF;
  --ink: #3A2516;
  --muted: #73593F;
  --dim: #BBA98A;
  --accent: #CF331F;
  --line: #E8DCC2;
  --line2: #F1E8D3;
  --neutral: #DCCFB4;
  --font: "Pretendard Variable", Pretendard, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", system-ui, -apple-system, sans-serif;
  --radius: 4px;
}
body { margin: 0; padding: 24px; background: #fff; }
svg { display: block; overflow: visible; }
.card { max-width: 720px; margin: 0 auto; }
.c1 { stroke: var(--line) }
.c2 { fill: var(--muted); font-size: 10.5px; font-weight: 400; text-anchor: middle; font-variant-numeric: tabular-nums }
.c3 { opacity: 1 }
.c4 { fill: var(--neutral); stroke: var(--panel); stroke-width: 1 }
.c5 { fill: var(--accent); stroke: var(--panel); stroke-width: 1 }
.c6 { fill: var(--ink); font-size: 11px; font-weight: 600; text-anchor: end; font-variant-numeric: tabular-nums }
.c7 { fill: var(--ink); font-size: 11px; font-weight: 600; text-anchor: start; font-variant-numeric: tabular-nums }
.c8 { fill: var(--muted); font-size: 11.5px; font-weight: 500; text-anchor: middle; font-variant-numeric: tabular-nums }
</style>
</head>
<body>
<section style="background: var(--panel); color: var(--ink); border: 1px solid var(--line); border-radius: var(--radius); padding: 20px 20px 16px; display: flex; flex-direction: column; gap: 12px; box-sizing: border-box; font-family: var(--font); word-break: keep-all; text-wrap: balance" class="card">
<header style="display: flex; flex-direction: column; gap: 6px">
<div style="display: flex; align-items: center; gap: 10px"><h3 style="margin: 0px; font-size: 22px; font-weight: 800; color: var(--ink); letter-spacing: -0.5px; line-height: 1.3; flex: 1 1 0%; overflow: hidden; text-overflow: ellipsis">연령대별 성별 임직원 수</h3></div>
<div style="display: flex; align-items: center; justify-content: space-between; gap: 4px 12px; flex-wrap: wrap; min-height: 18px"><span style="font-size: 12.5px; color: var(--muted); line-height: 1.4">2026년 11월 말 재직 인원(명)</span>
<ul aria-label="범례" style="display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 4px 12px; margin: 0px; padding: 0px; list-style: none">
<li style="display: inline-flex; align-items: center; gap: 6px; font-size: 11.5px; color: var(--muted); line-height: 1.3"><span style="width: 9px; height: 9px; flex: 0 0 auto; border-radius: 2.5px; background: var(--neutral); box-shadow: inset 0 0 0 1px var(--line2)"></span><span>남성</span></li>
<li style="display: inline-flex; align-items: center; gap: 6px; font-size: 11.5px; color: var(--muted); line-height: 1.3"><span style="width: 9px; height: 9px; flex: 0 0 auto; border-radius: 2.5px; background: var(--accent)"></span><span>여성</span></li></ul></div></header>
<div style="flex: 1 1 0%; display: flex; flex-direction: column; justify-content: center">
<div aria-label="연령대별 성별 임직원 수" style="width: 100%; font-family: var(--font); color: var(--ink)">
<svg viewBox="0 0 678 340" width="100%" preserveAspectRatio="xMidYMid meet" style="font-family: inherit">
<g>
<g>
<line x1="112.5" x2="112.5" y1="4" y2="322" class="c1"/>
<text x="112.4" y="333" dy="0.35em" class="c2">200</text></g>
<g>
<line x1="231.5" x2="231.5" y1="4" y2="322" class="c1"/>
<text x="230.9" y="333" dy="0.35em" class="c2">100</text></g>
<g>
<line x1="349.5" x2="349.5" y1="4" y2="322" stroke="var(--dim)"/>
<text x="349.3" y="333" dy="0.35em" class="c2">0</text></g>
<g>
<line x1="413.5" x2="413.5" y1="4" y2="322" stroke="var(--dim)"/>
<text x="412.9" y="333" dy="0.35em" class="c2">0</text></g>
<g>
<line x1="531.5" x2="531.5" y1="4" y2="322" class="c1"/>
<text x="531.3" y="333" dy="0.35em" class="c2">100</text></g></g>
<g class="c3">
<path d="M212.5,13.7H349.3V70.2H212.5A3,3 0 0 1 209.5,67.2V16.7A3,3 0 0 1 212.5,13.7Z" class="c4"/></g>
<g class="c3">
<path d="M412.9,13.7H582.8A3,3 0 0 1 585.8,16.7V67.2A3,3 0 0 1 582.8,70.2H412.9V13.7Z" class="c5"/></g>
<g class="c3">
<path d="M39.7,94.4H349.3V150.9H39.7A3,3 0 0 1 36.7,147.9V97.4A3,3 0 0 1 39.7,94.4Z" class="c4"/></g>
<g class="c3">
<path d="M412.9,94.4H644.3A3,3 0 0 1 647.3,97.4V147.9A3,3 0 0 1 644.3,150.9H412.9V94.4Z" class="c5"/></g>
<g class="c3">
<path d="M72.8,175.1H349.3V231.6H72.8A3,3 0 0 1 69.8,228.6V178.1A3,3 0 0 1 72.8,175.1Z" class="c4"/></g>
<g class="c3">
<path d="M412.9,175.1H530.7A3,3 0 0 1 533.7,178.1V228.6A3,3 0 0 1 530.7,231.6H412.9V175.1Z" class="c5"/></g>
<g class="c3">
<path d="M184.1,255.8H349.3V312.3H184.1A3,3 0 0 1 181.1,309.3V258.8A3,3 0 0 1 184.1,255.8Z" class="c4"/></g>
<g class="c3">
<path d="M412.9,255.8H462A3,3 0 0 1 465,258.8V309.3A3,3 0 0 1 462,312.3H412.9V255.8Z" class="c5"/></g>
<g>
<g>
<text x="203.5" y="41.9" dy="0.35em" class="c6">118</text>
<text x="591.8" y="41.9" dy="0.35em" class="c7">146</text></g>
<g>
<text x="30.7" y="122.6" dy="0.35em" class="c6">264</text>
<text x="653.3" y="122.6" dy="0.35em" class="c7">198</text></g>
<g>
<text x="63.8" y="203.4" dy="0.35em" class="c6">236</text>
<text x="539.7" y="203.4" dy="0.35em" class="c7">102</text></g>
<g>
<text x="175.1" y="284.1" dy="0.35em" class="c6">142</text>
<text x="471" y="284.1" dy="0.35em" class="c7">44</text></g></g>
<g>
<text x="381.1" y="41.9" dy="0.35em" class="c8">20대</text>
<text x="381.1" y="122.6" dy="0.35em" class="c8">30대</text>
<text x="381.1" y="203.4" dy="0.35em" class="c8">40대</text>
<text x="381.1" y="284.1" dy="0.35em" class="c8">50대 이상</text></g></svg></div></div>
<p style="margin: 0px; font-size: 12px; color: var(--muted); line-height: 1.4">출처: 가상 데이터</p>
<footer style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; margin-top: 2px"><span style="font-size: 17px; font-weight: 800; color: var(--ink); letter-spacing: -0.3px; line-height: 1.3">여성 비중은 20대 55%에서 50대 이상 24%로 떨어짐</span></footer></section>
</body>
</html>
`````

## 내 데이터

