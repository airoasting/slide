# 게이지 프롬프트

아래 차트와 같은 모양으로 내 데이터를 그려 줘. 필요한 것은 이 글에 모두 있으니 다른 파일이나 URL을 찾지 않는다.

- 쓰임: 핵심 지표 하나의 현재 수준을 목표 대비로 보여 주는 차트
- 잘 맞는 경우: 지표 하나가 목표 대비 어디쯤인지 분명히 보여야 할 때 잘 맞습니다.
- 맞지 않는 경우: 여러 값을 서로 견줘야 할 때는 맞지 않습니다.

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
  "type": "gauge",
  "data": [{"항목":"영업이익 누적 달성률","값":68,"계획":75}],
  "encoding": {"value":"값","target":"계획"},
  "options": {"locale":"ko-KR","label":"연간 목표 대비 누적","unit":"%","bands":[50,75],"highlight":"max"},
  "card": {
    "title": "연간 영업이익 달성률",
    "subtitle": "3분기 누적 영업이익, 연간 목표 대비(%)",
    "takeaway": "누적 달성률이 68%로 3분기 계획선 75%에 7%p 못 미침",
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
<title>연간 영업이익 달성률</title>
<style>
:root {
  --panel: #FFFAEF;
  --ink: #3A2516;
  --muted: #73593F;
  --accent: #CF331F;
  --line: #E8DCC2;
  --neutral-soft: #F3EAD6;
  --font: "Pretendard Variable", Pretendard, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", system-ui, -apple-system, sans-serif;
  --radius: 4px;
}
body { margin: 0; padding: 24px; background: #fff; }
svg { display: block; overflow: visible; }
.card { max-width: 720px; margin: 0 auto; }

</style>
</head>
<body>
<section style="background: var(--panel); color: var(--ink); border: 1px solid var(--line); border-radius: var(--radius); padding: 20px 20px 16px; display: flex; flex-direction: column; gap: 12px; box-sizing: border-box; font-family: var(--font); word-break: keep-all; text-wrap: balance" class="card">
<header style="display: flex; flex-direction: column; gap: 6px">
<div style="display: flex; align-items: center; gap: 10px"><h3 style="margin: 0px; font-size: 22px; font-weight: 800; color: var(--ink); letter-spacing: -0.5px; line-height: 1.3; flex: 1 1 0%; overflow: hidden; text-overflow: ellipsis">연간 영업이익 달성률</h3></div>
<div style="display: flex; align-items: center; justify-content: space-between; gap: 4px 12px; flex-wrap: wrap; min-height: 18px"><span style="font-size: 12.5px; color: var(--muted); line-height: 1.4">3분기 누적 영업이익, 연간 목표 대비(%)</span></div></header>
<div style="flex: 1 1 0%; display: flex; flex-direction: column; justify-content: center">
<div aria-label="연간 영업이익 달성률" style="width: 100%; font-family: var(--font); color: var(--ink)">
<svg viewBox="0 0 678 340" width="100%" preserveAspectRatio="xMidYMid meet" style="font-family: inherit">
<g>
<path d="M205.6,266.7A154,154 0 1 1 472.4,266.7" fill="none" stroke="var(--neutral-soft)" stroke-width="20" stroke-linecap="round"/>
<line x1="339" y1="48.7" x2="339" y2="23.7" stroke="var(--panel)" stroke-width="2"/>
<line x1="461.1" y1="119.2" x2="482.8" y2="106.7" stroke="var(--panel)" stroke-width="2"/>
<path d="M205.6,266.7A154,154 0 0 1 444.4,77.4" fill="none" stroke="var(--accent)" stroke-width="20" stroke-linecap="round"/>
<line x1="460.2" y1="119.7" x2="484.5" y2="105.7" stroke="var(--ink)" stroke-width="2.5" stroke-linecap="round" opacity="1"/></g>
<text x="339" y="182.1" dy="0.35em" font-size="42" fill="var(--ink)" text-anchor="middle" font-weight="800" letter-spacing="-1" style="font-variant-numeric: tabular-nums">68%</text>
<text x="339" y="210.7" dy="0.35em" font-size="11.5" fill="var(--muted)" text-anchor="middle" font-weight="400" style="font-variant-numeric: tabular-nums">연간 목표 대비 누적</text>
<g>
<text x="205.6" y="286.7" dy="0.35em" font-size="10" fill="var(--muted)" text-anchor="middle" font-weight="400" style="font-variant-numeric: tabular-nums">0</text>
<text x="472.4" y="286.7" dy="0.35em" font-size="10" fill="var(--muted)" text-anchor="middle" font-weight="400" style="font-variant-numeric: tabular-nums">100</text></g>
<text x="493.2" y="100.7" dy="0.35em" font-size="10.5" fill="var(--ink)" text-anchor="start" font-weight="700" style="font-variant-numeric: tabular-nums">목표 75</text></svg></div></div>
<p style="margin: 0px; font-size: 12px; color: var(--muted); line-height: 1.4">출처: 가상 데이터</p>
<footer style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; margin-top: 2px"><span style="font-size: 17px; font-weight: 800; color: var(--ink); letter-spacing: -0.3px; line-height: 1.3">누적 달성률이 68%로 3분기 계획선 75%에 7%p 못 미침</span></footer></section>
</body>
</html>
`````

## 내 데이터

