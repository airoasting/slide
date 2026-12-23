# 타임라인 프롬프트

아래 차트와 같은 모양으로 내 데이터를 그려 줘. 필요한 것은 이 글에 모두 있으니 다른 파일이나 URL을 찾지 않는다.

- 쓰임: 항목별 기간을 막대로 배치해 중첩과 공백을 확인하는 차트
- 잘 맞는 경우: 설비 가동 기록, 장애 경과처럼 시작과 끝이 있는 구간을 볼 때 잘 맞습니다.
- 맞지 않는 경우: 항목마다 값이 하나뿐이고 시작과 끝이 없을 때는 맞지 않습니다. 이때는 막대 차트가 낫습니다.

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
    {"라인":"1라인","시작":0,"종료":9.5,"상태":"가동"},
    {"라인":"1라인","시작":9.5,"종료":10.5,"상태":"점검"},
    {"라인":"1라인","시작":10.5,"종료":24,"상태":"가동"},
    {"라인":"2라인","시작":0,"종료":14,"상태":"가동"},
    {"라인":"2라인","시작":14,"종료":15.5,"상태":"점검"},
    {"라인":"2라인","시작":15.5,"종료":24,"상태":"가동"},
    {"라인":"3라인","시작":0,"종료":6,"상태":"가동"},
    {"라인":"3라인","시작":6,"종료":13.5,"상태":"고장"},
    {"라인":"3라인","시작":13.5,"종료":24,"상태":"가동"},
    {"라인":"4라인","시작":0,"종료":4,"상태":"가동"},
    {"라인":"4라인","시작":4,"종료":5,"상태":"점검"},
    {"라인":"4라인","시작":5,"종료":20,"상태":"가동"},
    {"라인":"4라인","시작":20,"종료":21.5,"상태":"고장"},
    {"라인":"4라인","시작":21.5,"종료":24,"상태":"가동"},
    {"라인":"5라인","시작":0,"종료":18,"상태":"가동"},
    {"라인":"5라인","시작":18,"종료":19,"상태":"점검"},
    {"라인":"5라인","시작":19,"종료":24,"상태":"가동"}
  ],
  "encoding": {"label":"라인","start":"시작","end":"종료","status":"상태"},
  "options": {"locale":"ko-KR","unit":"시","highlight":"3라인","xType":"number"},
  "card": {
    "title": "라인별 하루 가동 기록",
    "subtitle": "12월 4일 0~24시 라인별 상태(시)",
    "takeaway": "3라인은 고장으로 7.5시간 멈춰 가동 시간이 16.5시간으로 가장 짧음",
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
<title>라인별 하루 가동 기록</title>
<style>
:root {
  --panel: #FFFAEF;
  --ink: #3A2516;
  --muted: #73593F;
  --on-ink: #FFFAEF;
  --line: #E8DCC2;
  --line2: #F1E8D3;
  --neutral: #DCCFB4;
  --neutral-strong: #A08A6B;
  --on-neutral-strong: #24160B;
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
.c6 { fill: var(--neutral); fill-opacity: 1; stroke: none; stroke-width: 1 }
.c7 { fill: var(--ink); font-size: 11px; font-weight: 600; text-anchor: start; font-variant-numeric: tabular-nums }
.c8 { fill: var(--neutral-strong); fill-opacity: 1; stroke: none; stroke-width: 1 }
.c9 { fill: var(--muted); font-size: 11px; font-weight: 600; text-anchor: start; font-variant-numeric: tabular-nums }
</style>
</head>
<body>
<section style="background: var(--panel); color: var(--ink); border: 1px solid var(--line); border-radius: var(--radius); padding: 20px 20px 16px; display: flex; flex-direction: column; gap: 12px; box-sizing: border-box; font-family: var(--font); word-break: keep-all; text-wrap: balance" class="card">
<header style="display: flex; flex-direction: column; gap: 6px">
<div style="display: flex; align-items: center; gap: 10px"><h3 style="margin: 0px; font-size: 22px; font-weight: 800; color: var(--ink); letter-spacing: -0.5px; line-height: 1.3; flex: 1 1 0%; overflow: hidden; text-overflow: ellipsis">라인별 하루 가동 기록</h3></div>
<div style="display: flex; align-items: center; justify-content: space-between; gap: 4px 12px; flex-wrap: wrap; min-height: 18px"><span style="font-size: 12.5px; color: var(--muted); line-height: 1.4">12월 4일 0~24시 라인별 상태(시)</span>
<ul aria-label="범례" style="display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 4px 12px; margin: 0px; padding: 0px; list-style: none">
<li class="c1"><span style="width: 9px; height: 9px; flex: 0 0 auto; border-radius: 2.5px; background: var(--ink)"></span><span>고장</span></li>
<li class="c1"><span style="width: 9px; height: 9px; flex: 0 0 auto; border-radius: 2.5px; background: var(--neutral-strong)"></span><span>점검</span></li>
<li class="c1"><span style="width: 9px; height: 9px; flex: 0 0 auto; border-radius: 2.5px; background: var(--neutral); box-shadow: inset 0 0 0 1px var(--line2)"></span><span>가동</span></li></ul></div></header>
<div style="flex: 1 1 0%; display: flex; flex-direction: column; justify-content: center">
<div aria-label="라인별 하루 가동 기록" style="width: 100%; font-family: var(--font); color: var(--ink)">
<svg viewBox="0 0 678 340" width="100%" preserveAspectRatio="xMidYMid meet" style="font-family: inherit">
<g>
<g>
<line x1="54.2" x2="54.2" y1="6" y2="318" class="c2"/>
<text x="54.2" y="330" dy="0.35em" class="c3">0시</text></g>
<g>
<line x1="102.3" x2="102.3" y1="6" y2="318" class="c2"/>
<text x="102.3" y="330" dy="0.35em" class="c3">2시</text></g>
<g>
<line x1="150.3" x2="150.3" y1="6" y2="318" class="c2"/>
<text x="150.3" y="330" dy="0.35em" class="c3">4시</text></g>
<g>
<line x1="198.4" x2="198.4" y1="6" y2="318" class="c2"/>
<text x="198.4" y="330" dy="0.35em" class="c3">6시</text></g>
<g>
<line x1="246.5" x2="246.5" y1="6" y2="318" class="c2"/>
<text x="246.5" y="330" dy="0.35em" class="c3">8시</text></g>
<g>
<line x1="294.5" x2="294.5" y1="6" y2="318" class="c2"/>
<text x="294.5" y="330" dy="0.35em" class="c3">10시</text></g>
<g>
<line x1="342.6" x2="342.6" y1="6" y2="318" class="c2"/>
<text x="342.6" y="330" dy="0.35em" class="c3">12시</text></g>
<g>
<line x1="390.7" x2="390.7" y1="6" y2="318" class="c2"/>
<text x="390.7" y="330" dy="0.35em" class="c3">14시</text></g>
<g>
<line x1="438.7" x2="438.7" y1="6" y2="318" class="c2"/>
<text x="438.7" y="330" dy="0.35em" class="c3">16시</text></g>
<g>
<line x1="486.8" x2="486.8" y1="6" y2="318" class="c2"/>
<text x="486.8" y="330" dy="0.35em" class="c3">18시</text></g>
<g>
<line x1="534.8" x2="534.8" y1="6" y2="318" class="c2"/>
<text x="534.8" y="330" dy="0.35em" class="c3">20시</text></g>
<g>
<line x1="582.9" x2="582.9" y1="6" y2="318" class="c2"/>
<text x="582.9" y="330" dy="0.35em" class="c3">22시</text></g>
<g>
<line x1="631" x2="631" y1="6" y2="318" class="c2"/>
<text x="631" y="330" dy="0.35em" class="c3">24시</text></g>
<g>
<text x="37.2" y="37.2" dy="0.35em" class="c4">1라인</text></g>
<g>
<text x="37.2" y="99.6" dy="0.35em" class="c4">2라인</text></g>
<g>
<text x="37.2" y="162" dy="0.35em" font-size="11.5" fill="var(--ink)" text-anchor="end" font-weight="700" style="font-variant-numeric: tabular-nums">3라인</text></g>
<g>
<text x="37.2" y="224.4" dy="0.35em" class="c4">4라인</text></g>
<g>
<text x="37.2" y="286.8" dy="0.35em" class="c4">5라인</text></g></g>
<g class="c5">
<rect x="54.2" y="28.2" width="228.3" height="18" rx="3" class="c6"/>
<text x="60.2" y="37.2" dy="0.35em" class="c7">가동</text></g>
<g class="c5">
<rect x="282.5" y="28.2" width="24" height="18" rx="3" class="c8"/></g>
<g class="c5">
<rect x="306.5" y="28.2" width="324.4" height="18" rx="3" class="c6"/>
<text x="312.5" y="37.2" dy="0.35em" class="c7">가동</text>
<text x="637" y="37.2" dy="0.35em" class="c9">13.5시</text></g>
<g class="c5">
<rect x="54.2" y="90.6" width="336.4" height="18" rx="3" class="c6"/>
<text x="60.2" y="99.6" dy="0.35em" class="c7">가동</text></g>
<g class="c5">
<rect x="390.7" y="90.6" width="36" height="18" rx="3" class="c8"/>
<text x="396.7" y="99.6" dy="0.35em" font-size="11" fill="var(--on-neutral-strong)" text-anchor="start" font-weight="600" style="font-variant-numeric: tabular-nums">점검</text></g>
<g class="c5">
<rect x="426.7" y="90.6" width="204.3" height="18" rx="3" class="c6"/>
<text x="432.7" y="99.6" dy="0.35em" class="c7">가동</text>
<text x="637" y="99.6" dy="0.35em" class="c9">8.5시</text></g>
<g class="c5">
<rect x="54.2" y="153" width="144.2" height="18" rx="3" fill="var(--neutral)" fill-opacity="1" stroke="var(--ink)" stroke-width="2"/>
<text x="60.2" y="162" dy="0.35em" class="c7">가동</text></g>
<g class="c5">
<rect x="198.4" y="153" width="180.2" height="18" rx="3" fill="var(--ink)" fill-opacity="1" stroke="var(--ink)" stroke-width="2"/>
<text x="204.4" y="162" dy="0.35em" font-size="11" fill="var(--on-ink)" text-anchor="start" font-weight="600" style="font-variant-numeric: tabular-nums">고장</text></g>
<g class="c5">
<rect x="378.6" y="153" width="252.3" height="18" rx="3" fill="var(--neutral)" fill-opacity="1" stroke="var(--ink)" stroke-width="2"/>
<text x="384.6" y="162" dy="0.35em" class="c7">가동</text>
<text x="637" y="162" dy="0.35em" font-size="11" fill="var(--ink)" text-anchor="start" font-weight="800" style="font-variant-numeric: tabular-nums">10.5시</text></g>
<g class="c5">
<rect x="54.2" y="215.4" width="96.1" height="18" rx="3" class="c6"/>
<text x="60.2" y="224.4" dy="0.35em" class="c7">가동</text></g>
<g class="c5">
<rect x="150.3" y="215.4" width="24" height="18" rx="3" class="c8"/></g>
<g class="c5">
<rect x="174.4" y="215.4" width="360.5" height="18" rx="3" class="c6"/>
<text x="180.4" y="224.4" dy="0.35em" class="c7">가동</text></g>
<g class="c5">
<rect x="534.8" y="215.4" width="36" height="18" rx="3" fill="var(--ink)" fill-opacity="1" stroke="none" stroke-width="1"/>
<text x="540.8" y="224.4" dy="0.35em" font-size="11" fill="var(--on-ink)" text-anchor="start" font-weight="600" style="font-variant-numeric: tabular-nums">고장</text></g>
<g class="c5">
<rect x="570.9" y="215.4" width="60.1" height="18" rx="3" class="c6"/>
<text x="576.9" y="224.4" dy="0.35em" class="c7">가동</text>
<text x="637" y="224.4" dy="0.35em" class="c9">2.5시</text></g>
<g class="c5">
<rect x="54.2" y="277.8" width="432.6" height="18" rx="3" class="c6"/>
<text x="60.2" y="286.8" dy="0.35em" class="c7">가동</text></g>
<g class="c5">
<rect x="486.8" y="277.8" width="24" height="18" rx="3" class="c8"/></g>
<g class="c5">
<rect x="510.8" y="277.8" width="120.2" height="18" rx="3" class="c6"/>
<text x="516.8" y="286.8" dy="0.35em" class="c7">가동</text>
<text x="637" y="286.8" dy="0.35em" class="c9">5시</text></g>
<g pointer-events="none"></g></svg></div></div>
<p style="margin: 0px; font-size: 12px; color: var(--muted); line-height: 1.4">출처: 가상 데이터</p>
<footer style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; margin-top: 2px"><span style="font-size: 17px; font-weight: 800; color: var(--ink); letter-spacing: -0.3px; line-height: 1.3">3라인은 고장으로 7.5시간 멈춰 가동 시간이 16.5시간으로 가장 짧음</span></footer></section>
</body>
</html>
`````

## 내 데이터

