# 선버스트 프롬프트

아래 차트와 같은 모양으로 내 데이터를 그려 줘. 필요한 것은 이 글에 모두 있으니 다른 파일이나 URL을 찾지 않는다.

- 쓰임: 계층을 안쪽에서 바깥 고리로 전개해 구성비를 표현한 차트
- 잘 맞는 경우: 본부와 팀처럼 2~3단계 구성을 한 장에 볼 때 잘 맞습니다.
- 맞지 않는 경우: 단계가 4개 이상이거나 가장 바깥 항목이 20개를 넘을 때는 맞지 않습니다.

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
  "type": "sunburst",
  "data": [
    {"본부":"연구개발본부","팀":"선행연구팀","인건비":58},
    {"본부":"연구개발본부","팀":"제품개발팀","인건비":92},
    {"본부":"연구개발본부","팀":"소프트웨어팀","인건비":74},
    {"본부":"영업본부","팀":"국내영업팀","인건비":66},
    {"본부":"영업본부","팀":"해외영업팀","인건비":48},
    {"본부":"영업본부","팀":"B2B영업팀","인건비":35},
    {"본부":"생산본부","팀":"생산1팀","인건비":52},
    {"본부":"생산본부","팀":"생산2팀","인건비":47},
    {"본부":"생산본부","팀":"품질팀","인건비":29},
    {"본부":"경영지원본부","팀":"재무팀","인건비":22},
    {"본부":"경영지원본부","팀":"인사팀","인건비":18},
    {"본부":"경영지원본부","팀":"총무팀","인건비":13}
  ],
  "encoding": {"group":"본부","label":"팀","value":"인건비"},
  "options": {"locale":"ko-KR","highlight":["연구개발본부","선행연구팀","제품개발팀","소프트웨어팀"],"unit":"억 원"},
  "card": {
    "title": "본부와 팀별 인건비 구성",
    "subtitle": "2026년 연간 인건비 추정(억 원)",
    "takeaway": "연구개발본부가 인건비 554억 원의 40%를 차지함",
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
<title>본부와 팀별 인건비 구성</title>
<style>
:root {
  --panel: #FFFAEF;
  --ink: #3A2516;
  --muted: #73593F;
  --accent: #CF331F;
  --on-ink: #FFFAEF;
  --line: #E8DCC2;
  --neutral: #DCCFB4;
  --neutral-strong: #A08A6B;
  --on-neutral-strong: #24160B;
  --font: "Pretendard Variable", Pretendard, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", system-ui, -apple-system, sans-serif;
  --radius: 4px;
}
body { margin: 0; padding: 24px; background: #fff; }
svg { display: block; overflow: visible; }
.card { max-width: 720px; margin: 0 auto; }
.c1 { fill: var(--accent); stroke: var(--panel); stroke-width: 1.5; stroke-linejoin: round; opacity: 1 }
.c2 { fill: var(--neutral-strong); stroke: var(--panel); stroke-width: 1.5; stroke-linejoin: round; opacity: 1 }
.c3 { fill: var(--neutral); stroke: var(--panel); stroke-width: 1.5; stroke-linejoin: round; opacity: 1 }
.c4 { fill: var(--ink); font-size: 11px; font-weight: 800; text-anchor: start; font-variant-numeric: tabular-nums }
.c5 { fill: var(--on-neutral-strong); font-size: 10.5px; font-weight: 700; text-anchor: middle; font-variant-numeric: tabular-nums }
.c6 { fill: var(--muted); font-size: 11px; font-weight: 500; text-anchor: end; font-variant-numeric: tabular-nums }
</style>
</head>
<body>
<section style="background: var(--panel); color: var(--ink); border: 1px solid var(--line); border-radius: var(--radius); padding: 20px 20px 16px; display: flex; flex-direction: column; gap: 12px; box-sizing: border-box; font-family: var(--font); word-break: keep-all; text-wrap: balance" class="card">
<header style="display: flex; flex-direction: column; gap: 6px">
<div style="display: flex; align-items: center; gap: 10px"><h3 style="margin: 0px; font-size: 22px; font-weight: 800; color: var(--ink); letter-spacing: -0.5px; line-height: 1.3; flex: 1 1 0%; overflow: hidden; text-overflow: ellipsis">본부와 팀별 인건비 구성</h3></div>
<div style="display: flex; align-items: center; justify-content: space-between; gap: 4px 12px; flex-wrap: wrap; min-height: 18px"><span style="font-size: 12.5px; color: var(--muted); line-height: 1.4">2026년 연간 인건비 추정(억 원)</span></div></header>
<div style="flex: 1 1 0%; display: flex; flex-direction: column; justify-content: center">
<div aria-label="본부와 팀별 인건비 구성" style="width: 100%; font-family: var(--font); color: var(--ink)">
<svg viewBox="0 0 678 340" width="100%" preserveAspectRatio="xMidYMid meet" style="font-family: inherit">
<path d="M339,66A104,104 0 0 1 397.8,255.8L366.1,209.6A48,48 0 0 0 339,122Z" fill="var(--ink)" stroke="var(--panel)" stroke-width="1.5" stroke-linejoin="round" opacity="1"/>
<path d="M339,10A160,160 0 0 1 436.8,43.4L403.8,86.1A106,106 0 0 0 339,64Z" class="c1"/>
<path d="M436.8,43.4A160,160 0 0 1 497.6,190.8L444.1,183.8A106,106 0 0 0 403.8,86.1Z" class="c1"/>
<path d="M497.6,190.8A160,160 0 0 1 429.5,301.9L398.9,257.4A106,106 0 0 0 444.1,183.8Z" class="c1"/>
<path d="M397.8,255.8A104,104 0 0 1 246.8,218.2L296.5,192.3A48,48 0 0 0 366.1,209.6Z" class="c2"/>
<path d="M429.5,301.9A160,160 0 0 1 315.5,328.3L323.4,274.9A106,106 0 0 0 398.9,257.4Z" class="c3"/>
<path d="M315.5,328.3A160,160 0 0 1 236.9,293.2L271.4,251.6A106,106 0 0 0 323.4,274.9Z" class="c3"/>
<path d="M236.9,293.2A160,160 0 0 1 197.2,244.2L245.1,219.1A106,106 0 0 0 271.4,251.6Z" class="c3"/>
<path d="M246.8,218.2A104,104 0 0 1 280.2,84.2L311.9,130.4A48,48 0 0 0 296.5,192.3Z" class="c2"/>
<path d="M197.2,244.2A160,160 0 0 1 179.9,152.8L233.6,158.6A106,106 0 0 0 245.1,219.1Z" class="c3"/>
<path d="M179.9,152.8A160,160 0 0 1 210.7,74.3L254,106.6A106,106 0 0 0 233.6,158.6Z" class="c3"/>
<path d="M210.7,74.3A160,160 0 0 1 248.5,38L279.1,82.6A106,106 0 0 0 254,106.6Z" class="c3"/>
<path d="M280.2,84.2A104,104 0 0 1 339,66L339,122A48,48 0 0 0 311.9,130.4Z" class="c2"/>
<path d="M248.5,38A160,160 0 0 1 283.9,19.8L302.5,70.5A106,106 0 0 0 279.1,82.6Z" class="c3"/>
<path d="M283.9,19.8A160,160 0 0 1 315.5,11.7L323.4,65.2A106,106 0 0 0 302.5,70.5Z" class="c3"/>
<path d="M315.5,11.7A160,160 0 0 1 339,10L339,64A106,106 0 0 0 323.4,65.2Z" class="c3"/>
<g>
<text x="411.6" y="147.5" dy="0.35em" font-size="10.5" fill="var(--on-ink)" text-anchor="middle" font-weight="700" style="font-variant-numeric: tabular-nums">연구개발…</text>
<text x="395.9" y="9.1" dy="0.35em" class="c4">선행연구팀 10%</text>
<text x="498.2" y="105.2" dy="0.35em" class="c4">제품개발팀 17%</text>
<text x="485.9" y="258.9" dy="0.35em" class="c4">소프트웨어팀 13%</text>
<text x="320.7" y="243.8" dy="0.35em" class="c5">영업본부</text>
<text x="379.2" y="333" dy="0.35em" font-size="11" fill="var(--muted)" text-anchor="start" font-weight="500" style="font-variant-numeric: tabular-nums">국내영업팀 12%</text>
<text x="267.7" y="325.3" dy="0.35em" class="c6">해외영업팀 9%</text>
<text x="204.9" y="277" dy="0.35em" class="c6">B2B영업팀 6%</text>
<text x="265.2" y="151.7" dy="0.35em" class="c5">생산본부</text>
<text x="170" y="201.6" dy="0.35em" class="c6">생산1팀 9%</text>
<text x="178.8" y="107.8" dy="0.35em" class="c6">생산2팀 8%</text>
<text x="219.2" y="49" dy="0.35em" class="c6">품질팀 5%</text>
<text x="316.5" y="97.4" dy="0.35em" class="c5">경영지…</text>
<text x="259" y="35" dy="0.35em" class="c6">재무팀 4%</text>
<text x="295" y="21" dy="0.35em" class="c6">인사팀 3%</text>
<text x="326.5" y="7" dy="0.35em" font-size="11" fill="var(--muted)" text-anchor="middle" font-weight="500" style="font-variant-numeric: tabular-nums">총무팀 2%</text></g></svg></div></div>
<p style="margin: 0px; font-size: 12px; color: var(--muted); line-height: 1.4">출처: 가상 데이터</p>
<footer style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; margin-top: 2px"><span style="font-size: 17px; font-weight: 800; color: var(--ink); letter-spacing: -0.3px; line-height: 1.3">연구개발본부가 인건비 554억 원의 40%를 차지함</span></footer></section>
</body>
</html>
`````

## 내 데이터

