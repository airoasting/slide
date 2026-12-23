# 타일 격자 지도 프롬프트

아래 차트와 같은 모양으로 내 데이터를 그려 줘. 필요한 것은 이 글에 모두 있으니 다른 파일이나 URL을 찾지 않는다.

- 쓰임: 동일 크기 타일을 지역 위치에 배치하고 수치로 색칠한 지도
- 잘 맞는 경우: 시도별 비율이나 평균처럼 작은 지역도 큰 지역만큼 잘 보여야 할 때 잘 맞습니다.
- 맞지 않는 경우: 정확한 경계, 거리, 넓이가 중요할 때는 맞지 않습니다.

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
  "type": "tileMap",
  "data": [
    {"시도":"서울","매출":4.8},
    {"시도":"부산","매출":3.9},
    {"시도":"대구","매출":3.6},
    {"시도":"인천","매출":3.4},
    {"시도":"대전","매출":3.2},
    {"시도":"울산","매출":3},
    {"시도":"세종","매출":2.7},
    {"시도":"경기","매출":4.1},
    {"시도":"강원","매출":2.4},
    {"시도":"충북","매출":2.6},
    {"시도":"충남","매출":2.9},
    {"시도":"전북","매출":2.3},
    {"시도":"전남광주","매출":3.1},
    {"시도":"경북","매출":2.2},
    {"시도":"경남","매출":2.8},
    {"시도":"제주","매출":5.2}
  ],
  "encoding": {"region":"시도","value":"매출"},
  "options": {"locale":"ko-KR","map":"kr-sido","highlight":"제주","unit":"억 원"},
  "card": {
    "title": "시도별 매장당 월 매출",
    "subtitle": "11월 매장 1곳당 평균 매출(억 원)",
    "takeaway": "제주가 매장당 5.2억 원으로 1위이며 최저인 경북의 2.4배임",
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
<title>시도별 매장당 월 매출</title>
<style>
:root {
  --panel: #FFFAEF;
  --ink: #3A2516;
  --muted: #73593F;
  --accent: #CF331F;
  --on-accent: #FFFFFF;
  --line: #E8DCC2;
  --on-neutral-strong: #24160B;
  --font: "Pretendard Variable", Pretendard, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", system-ui, -apple-system, sans-serif;
  --radius: 4px;
}
body { margin: 0; padding: 24px; background: #fff; }
svg { display: block; overflow: visible; }
.card { max-width: 720px; margin: 0 auto; }
.c1 { fill: var(--accent); opacity: 0.14 }
.c2 { fill: var(--accent); opacity: 0.35 }
.c3 { fill: var(--accent); opacity: 0.57 }
.c4 { fill: var(--accent); opacity: 1 }
.c5 { opacity: 1 }
.c6 { fill: var(--on-neutral-strong); font-size: 11.5px; font-weight: 600; text-anchor: middle; font-variant-numeric: tabular-nums }
.c7 { fill: var(--on-neutral-strong); font-size: 13px; font-weight: 700; text-anchor: middle; font-variant-numeric: tabular-nums }
</style>
</head>
<body>
<section style="background: var(--panel); color: var(--ink); border: 1px solid var(--line); border-radius: var(--radius); padding: 20px 20px 16px; display: flex; flex-direction: column; gap: 12px; box-sizing: border-box; font-family: var(--font); word-break: keep-all; text-wrap: balance" class="card">
<header style="display: flex; flex-direction: column; gap: 6px">
<div style="display: flex; align-items: center; gap: 10px"><h3 style="margin: 0px; font-size: 22px; font-weight: 800; color: var(--ink); letter-spacing: -0.5px; line-height: 1.3; flex: 1 1 0%; overflow: hidden; text-overflow: ellipsis">시도별 매장당 월 매출</h3></div>
<div style="display: flex; align-items: center; justify-content: space-between; gap: 4px 12px; flex-wrap: wrap; min-height: 18px"><span style="font-size: 12.5px; color: var(--muted); line-height: 1.4">11월 매장 1곳당 평균 매출(억 원)</span></div></header>
<div style="flex: 1 1 0%; display: flex; flex-direction: column; justify-content: center">
<div aria-label="시도별 매장당 월 매출" style="width: 100%; font-family: var(--font); color: var(--ink)">
<svg viewBox="0 0 678 340" width="100%" preserveAspectRatio="xMidYMid meet" style="font-family: inherit">
<g>
<rect x="449.1" y="3" width="12" height="9" rx="2" class="c1"/>
<rect x="463.1" y="3" width="12" height="9" rx="2" class="c2"/>
<rect x="477.1" y="3" width="12" height="9" rx="2" class="c3"/>
<rect x="491.1" y="3" width="12" height="9" rx="2" fill="var(--accent)" opacity="0.79"/>
<rect x="505.1" y="3" width="12" height="9" rx="2" class="c4"/>
<text x="445.1" y="7.5" dy="0.35em" font-size="10" fill="var(--muted)" text-anchor="end" font-weight="400" style="font-variant-numeric: tabular-nums">적음</text>
<text x="542.5" y="7.5" dy="0.35em" font-size="10" fill="var(--muted)" text-anchor="end" font-weight="400" style="font-variant-numeric: tabular-nums">많음</text></g>
<g class="c5">
<path d="M142.5,24H230.2A5,5 0 0 1 235.2,29V78.6A5,5 0 0 1 230.2,83.6H142.5A5,5 0 0 1 137.5,78.6V29A5,5 0 0 1 142.5,24Z" class="c2"/>
<text x="186.4" y="45.8" dy="0.35em" class="c6">인천</text>
<text x="186.4" y="62.1" dy="0.35em" class="c7">3.4</text></g>
<g class="c5">
<path d="M244.2,24H332A5,5 0 0 1 337,29V78.6A5,5 0 0 1 332,83.6H244.2A5,5 0 0 1 239.2,78.6V29A5,5 0 0 1 244.2,24Z" class="c4"/>
<text x="288.1" y="45.8" dy="0.35em" font-size="11.5" fill="var(--on-accent)" text-anchor="middle" font-weight="600" style="font-variant-numeric: tabular-nums">서울</text>
<text x="288.1" y="62.1" dy="0.35em" font-size="13" fill="var(--on-accent)" text-anchor="middle" font-weight="700" style="font-variant-numeric: tabular-nums">4.8</text></g>
<g class="c5">
<path d="M346,24H433.8A5,5 0 0 1 438.8,29V78.6A5,5 0 0 1 433.8,83.6H346A5,5 0 0 1 341,78.6V29A5,5 0 0 1 346,24Z" fill="var(--accent)" opacity="0.79"/>
<text x="389.9" y="45.8" dy="0.35em" class="c6">경기</text>
<text x="389.9" y="62.1" dy="0.35em" class="c7">4.1</text></g>
<g class="c5">
<path d="M447.8,24H535.5A5,5 0 0 1 540.5,29V78.6A5,5 0 0 1 535.5,83.6H447.8A5,5 0 0 1 442.8,78.6V29A5,5 0 0 1 447.8,24Z" class="c1"/>
<text x="491.6" y="45.8" dy="0.35em" class="c6">강원</text>
<text x="491.6" y="62.1" dy="0.35em" class="c7">2.4</text></g>
<g class="c5">
<path d="M142.5,87.6H230.2A5,5 0 0 1 235.2,92.6V142.2A5,5 0 0 1 230.2,147.2H142.5A5,5 0 0 1 137.5,142.2V92.6A5,5 0 0 1 142.5,87.6Z" class="c2"/>
<text x="186.4" y="109.4" dy="0.35em" class="c6">충남</text>
<text x="186.4" y="125.7" dy="0.35em" class="c7">2.9</text></g>
<g class="c5">
<path d="M244.2,87.6H332A5,5 0 0 1 337,92.6V142.2A5,5 0 0 1 332,147.2H244.2A5,5 0 0 1 239.2,142.2V92.6A5,5 0 0 1 244.2,87.6Z" class="c1"/>
<text x="288.1" y="109.4" dy="0.35em" class="c6">세종</text>
<text x="288.1" y="125.7" dy="0.35em" class="c7">2.7</text></g>
<g class="c5">
<path d="M346,87.6H433.8A5,5 0 0 1 438.8,92.6V142.2A5,5 0 0 1 433.8,147.2H346A5,5 0 0 1 341,142.2V92.6A5,5 0 0 1 346,87.6Z" class="c1"/>
<text x="389.9" y="109.4" dy="0.35em" class="c6">충북</text>
<text x="389.9" y="125.7" dy="0.35em" class="c7">2.6</text></g>
<g class="c5">
<path d="M447.8,87.6H535.5A5,5 0 0 1 540.5,92.6V142.2A5,5 0 0 1 535.5,147.2H447.8A5,5 0 0 1 442.8,142.2V92.6A5,5 0 0 1 447.8,87.6Z" class="c1"/>
<text x="491.6" y="109.4" dy="0.35em" class="c6">경북</text>
<text x="491.6" y="125.7" dy="0.35em" class="c7">2.2</text></g>
<g class="c5">
<path d="M142.5,151.2H230.2A5,5 0 0 1 235.2,156.2V205.8A5,5 0 0 1 230.2,210.8H142.5A5,5 0 0 1 137.5,205.8V156.2A5,5 0 0 1 142.5,151.2Z" class="c1"/>
<text x="186.4" y="173" dy="0.35em" class="c6">전북</text>
<text x="186.4" y="189.3" dy="0.35em" class="c7">2.3</text></g>
<g class="c5">
<path d="M244.2,151.2H332A5,5 0 0 1 337,156.2V205.8A5,5 0 0 1 332,210.8H244.2A5,5 0 0 1 239.2,205.8V156.2A5,5 0 0 1 244.2,151.2Z" class="c2"/>
<text x="288.1" y="173" dy="0.35em" class="c6">대전</text>
<text x="288.1" y="189.3" dy="0.35em" class="c7">3.2</text></g>
<g class="c5">
<path d="M346,151.2H433.8A5,5 0 0 1 438.8,156.2V205.8A5,5 0 0 1 433.8,210.8H346A5,5 0 0 1 341,205.8V156.2A5,5 0 0 1 346,151.2Z" class="c3"/>
<text x="389.9" y="173" dy="0.35em" class="c6">대구</text>
<text x="389.9" y="189.3" dy="0.35em" class="c7">3.6</text></g>
<g class="c5">
<path d="M447.8,151.2H535.5A5,5 0 0 1 540.5,156.2V205.8A5,5 0 0 1 535.5,210.8H447.8A5,5 0 0 1 442.8,205.8V156.2A5,5 0 0 1 447.8,151.2Z" class="c2"/>
<text x="491.6" y="173" dy="0.35em" class="c6">울산</text>
<text x="491.6" y="189.3" dy="0.35em" class="c7">3</text></g>
<g class="c5">
<path d="M142.5,214.8H230.2A5,5 0 0 1 235.2,219.8V269.4A5,5 0 0 1 230.2,274.4H142.5A5,5 0 0 1 137.5,269.4V219.8A5,5 0 0 1 142.5,214.8Z" class="c2"/>
<text x="186.4" y="236.6" dy="0.35em" class="c6">전남광주</text>
<text x="186.4" y="252.9" dy="0.35em" class="c7">3.1</text></g>
<g class="c5">
<path d="M244.2,214.8H332A5,5 0 0 1 337,219.8V269.4A5,5 0 0 1 332,274.4H244.2A5,5 0 0 1 239.2,269.4V219.8A5,5 0 0 1 244.2,214.8Z" class="c1"/>
<text x="288.1" y="236.6" dy="0.35em" class="c6">경남</text>
<text x="288.1" y="252.9" dy="0.35em" class="c7">2.8</text></g>
<g class="c5">
<path d="M346,214.8H433.8A5,5 0 0 1 438.8,219.8V269.4A5,5 0 0 1 433.8,274.4H346A5,5 0 0 1 341,269.4V219.8A5,5 0 0 1 346,214.8Z" class="c3"/>
<text x="389.9" y="236.6" dy="0.35em" class="c6">부산</text>
<text x="389.9" y="252.9" dy="0.35em" class="c7">3.9</text></g>
<g class="c5">
<path d="M142.5,278.4H230.2A5,5 0 0 1 235.2,283.4V333A5,5 0 0 1 230.2,338H142.5A5,5 0 0 1 137.5,333V283.4A5,5 0 0 1 142.5,278.4Z" class="c4"/>
<path d="M142.5,276.9H230.2A6.5,6.5 0 0 1 236.7,283.4V333A6.5,6.5 0 0 1 230.2,339.5H142.5A6.5,6.5 0 0 1 136,333V283.4A6.5,6.5 0 0 1 142.5,276.9Z" fill="none" stroke="var(--ink)" stroke-width="2" pointer-events="none"/>
<text x="186.4" y="300.2" dy="0.35em" font-size="11.5" fill="var(--on-accent)" text-anchor="middle" font-weight="700" style="font-variant-numeric: tabular-nums">제주</text>
<text x="186.4" y="316.5" dy="0.35em" font-size="13" fill="var(--on-accent)" text-anchor="middle" font-weight="800" style="font-variant-numeric: tabular-nums">5.2</text></g></svg></div></div>
<p style="margin: 0px; font-size: 12px; color: var(--muted); line-height: 1.4">출처: 가상 데이터</p>
<footer style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; margin-top: 2px"><span style="font-size: 17px; font-weight: 800; color: var(--ink); letter-spacing: -0.3px; line-height: 1.3">제주가 매장당 5.2억 원으로 1위이며 최저인 경북의 2.4배임</span></footer></section>
</body>
</html>
`````

## 내 데이터

