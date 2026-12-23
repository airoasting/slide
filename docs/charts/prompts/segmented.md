# 비율 막대 프롬프트

아래 차트와 같은 모양으로 내 데이터를 그려 줘. 필요한 것은 이 글에 모두 있으니 다른 파일이나 URL을 찾지 않는다.

- 쓰임: 전체를 한 줄 막대로 분할하고 목록을 병기한 구성비 차트
- 잘 맞는 경우: 카드 안 좁은 자리에서 구성비 2~6개를 한 줄로 보여 줄 때 잘 맞습니다.
- 맞지 않는 경우: 비슷한 값끼리 견주거나 항목이 많을 때는 맞지 않습니다. 막대 차트가 정확합니다.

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
  "type": "segmented",
  "data": [{"분야":"신제품 개발","예산":186},{"분야":"기존 제품 개선","예산":94},{"분야":"공정 기술","예산":72},{"분야":"기초 연구","예산":38}],
  "encoding": {"label":"분야","value":"예산"},
  "options": {"locale":"ko-KR","highlight":"신제품 개발","unit":"억 원"},
  "card": {
    "title": "R&D 예산 배분",
    "subtitle": "2027년 R&D 예산안(억 원)",
    "takeaway": "신제품 개발이 R&D 예산 390억 원의 48%를 차지함",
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
<title>R&D 예산 배분</title>
<style>
:root {
  --panel: #FFFAEF;
  --ink: #3A2516;
  --muted: #73593F;
  --accent: #CF331F;
  --on-accent: #FFFFFF;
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
.c1 { opacity: 1 }
.c2 { fill: var(--muted); font-size: 11.5px; font-weight: 400; text-anchor: end; font-variant-numeric: tabular-nums }
.c3 { fill: var(--muted); font-size: 12px; font-weight: 500; text-anchor: start; font-variant-numeric: tabular-nums }
.c4 { fill: var(--ink); font-size: 12px; font-weight: 600; text-anchor: end; font-variant-numeric: tabular-nums }
</style>
</head>
<body>
<section style="background: var(--panel); color: var(--ink); border: 1px solid var(--line); border-radius: var(--radius); padding: 20px 20px 16px; display: flex; flex-direction: column; gap: 12px; box-sizing: border-box; font-family: var(--font); word-break: keep-all; text-wrap: balance" class="card">
<header style="display: flex; flex-direction: column; gap: 6px">
<div style="display: flex; align-items: center; gap: 10px"><h3 style="margin: 0px; font-size: 22px; font-weight: 800; color: var(--ink); letter-spacing: -0.5px; line-height: 1.3; flex: 1 1 0%; overflow: hidden; text-overflow: ellipsis">R&amp;D 예산 배분</h3></div>
<div style="display: flex; align-items: center; justify-content: space-between; gap: 4px 12px; flex-wrap: wrap; min-height: 18px"><span style="font-size: 12.5px; color: var(--muted); line-height: 1.4">2027년 R&amp;D 예산안(억 원)</span></div></header>
<div style="flex: 1 1 0%; display: flex; flex-direction: column; justify-content: center">
<div aria-label="R&amp;D 예산 배분" style="width: 100%; font-family: var(--font); color: var(--ink)">
<svg viewBox="0 0 678 340" width="100%" preserveAspectRatio="xMidYMid meet" style="font-family: inherit">
<g class="c1">
<path d="M4,2H316.5A4,4 0 0 1 320.5,6V26A4,4 0 0 1 316.5,30H4A4,4 0 0 1 0,26V6A4,4 0 0 1 4,2Z" fill="var(--accent)"/>
<text x="8" y="16" dy="0.35em" font-size="11" fill="var(--on-accent)" text-anchor="start" font-weight="700" style="font-variant-numeric: tabular-nums">48%</text></g>
<g class="c1">
<path d="M326.5,2H480.5A4,4 0 0 1 484.5,6V26A4,4 0 0 1 480.5,30H326.5A4,4 0 0 1 322.5,26V6A4,4 0 0 1 326.5,2Z" fill="var(--ink)"/>
<text x="330.5" y="16" dy="0.35em" font-size="11" fill="var(--on-ink)" text-anchor="start" font-weight="700" style="font-variant-numeric: tabular-nums">24%</text></g>
<g class="c1">
<path d="M490.5,2H606.5A4,4 0 0 1 610.5,6V26A4,4 0 0 1 606.5,30H490.5A4,4 0 0 1 486.5,26V6A4,4 0 0 1 490.5,2Z" fill="var(--neutral-strong)"/>
<text x="494.5" y="16" dy="0.35em" font-size="11" fill="var(--on-neutral-strong)" text-anchor="start" font-weight="700" style="font-variant-numeric: tabular-nums">18%</text></g>
<g class="c1">
<path d="M616.5,2H674A4,4 0 0 1 678,6V26A4,4 0 0 1 674,30H616.5A4,4 0 0 1 612.5,26V6A4,4 0 0 1 616.5,2Z" fill="var(--neutral)"/>
<text x="620.5" y="16" dy="0.35em" font-size="11" fill="var(--ink)" text-anchor="start" font-weight="700" style="font-variant-numeric: tabular-nums">10%</text></g>
<g class="c1">
<rect x="0" y="43" width="10" height="10" rx="3" fill="var(--accent)"/>
<text x="18" y="48" dy="0.35em" font-size="12" fill="var(--ink)" text-anchor="start" font-weight="700" style="font-variant-numeric: tabular-nums">신제품 개발</text>
<text x="289.9" y="48" dy="0.35em" font-size="12" fill="var(--ink)" text-anchor="end" font-weight="800" style="font-variant-numeric: tabular-nums">186억 원</text>
<text x="323" y="48" dy="0.35em" class="c2">48%</text></g>
<g class="c1">
<rect x="339" y="43" width="10" height="10" rx="3" fill="var(--ink)"/>
<text x="357" y="48" dy="0.35em" class="c3">기존 제품 개선</text>
<text x="644.9" y="48" dy="0.35em" class="c4">94억 원</text>
<text x="678" y="48" dy="0.35em" class="c2">24%</text></g>
<g class="c1">
<rect x="0" y="69" width="10" height="10" rx="3" fill="var(--neutral-strong)"/>
<text x="18" y="74" dy="0.35em" class="c3">공정 기술</text>
<text x="289.9" y="74" dy="0.35em" class="c4">72억 원</text>
<text x="323" y="74" dy="0.35em" class="c2">18%</text></g>
<g class="c1">
<rect x="339" y="69" width="10" height="10" rx="3" fill="var(--neutral)"/>
<text x="357" y="74" dy="0.35em" class="c3">기초 연구</text>
<text x="644.9" y="74" dy="0.35em" class="c4">38억 원</text>
<text x="678" y="74" dy="0.35em" class="c2">10%</text></g></svg></div></div>
<p style="margin: 0px; font-size: 12px; color: var(--muted); line-height: 1.4">출처: 가상 데이터</p>
<footer style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; margin-top: 2px"><span style="font-size: 17px; font-weight: 800; color: var(--ink); letter-spacing: -0.3px; line-height: 1.3">신제품 개발이 R&amp;D 예산 390억 원의 48%를 차지함</span></footer></section>
</body>
</html>
`````

## 내 데이터

