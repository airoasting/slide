# 버블 차트 프롬프트

아래 차트와 같은 모양으로 내 데이터를 그려 줘. 필요한 것은 이 글에 모두 있으니 다른 파일이나 URL을 찾지 않는다.

- 쓰임: x, y 위치와 원 크기로 세 지표의 관계를 표현한 차트
- 잘 맞는 경우: 제품별 성장률, 이익률, 매출 규모처럼 세 지표를 함께 놓고 포트폴리오를 볼 때 잘 맞습니다.
- 맞지 않는 경우: 원이 겹쳐 크기 비교가 어려울 때는 맞지 않습니다.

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
  "type": "bubble",
  "data": [
    {"제품":"프리미엄 냉장고","성장률":-3.2,"이익률":14.5,"매출":1820},
    {"제품":"무선 청소기","성장률":24.6,"이익률":18.2,"매출":1240},
    {"제품":"식기세척기","성장률":31.8,"이익률":9.4,"매출":610},
    {"제품":"공기청정기","성장률":4.1,"이익률":11.2,"매출":880},
    {"제품":"전자레인지","성장률":-1.5,"이익률":5.8,"매출":420},
    {"제품":"의류관리기","성장률":18.9,"이익률":15.6,"매출":530},
    {"제품":"정수기 렌탈","성장률":9.7,"이익률":21.3,"매출":760},
    {"제품":"소형 주방가전","성장률":6.2,"이익률":7.1,"매출":350}
  ],
  "encoding": {"x":"성장률","y":"이익률","size":"매출","label":"제품"},
  "options": {"locale":"ko-KR","highlight":"프리미엄 냉장고","xLabel":"매출 성장률(%)","yLabel":"영업이익률(%)","unit":"억 원","maxLabels":8},
  "card": {
    "title": "제품 포트폴리오",
    "subtitle": "제품별 성장률과 이익률(%), 원 크기는 매출(억 원)",
    "takeaway": "매출 1위 프리미엄 냉장고가 성장률 -3.2%로 역성장함",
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
<title>제품 포트폴리오</title>
<style>
:root {
  --panel: #FFFAEF;
  --ink: #3A2516;
  --muted: #73593F;
  --accent: #CF331F;
  --line: #E8DCC2;
  --neutral: #DCCFB4;
  --font: "Pretendard Variable", Pretendard, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", system-ui, -apple-system, sans-serif;
  --radius: 4px;
}
body { margin: 0; padding: 24px; background: #fff; }
svg { display: block; overflow: visible; }
.card { max-width: 720px; margin: 0 auto; }
.c1 { stroke: var(--line); stroke-width: 1; opacity: 1 }
.c2 { fill: var(--muted); font-size: 10.5px; font-weight: 400; text-anchor: end; font-variant-numeric: tabular-nums }
.c3 { fill: var(--muted); font-size: 10.5px; font-weight: 400; text-anchor: middle; font-variant-numeric: tabular-nums }
.c4 { fill: var(--neutral); fill-opacity: 0.85; stroke: var(--panel); stroke-width: 1.2; opacity: 1 }
.c5 { fill: var(--muted); font-size: 11px; font-weight: 500; text-anchor: start; font-variant-numeric: tabular-nums }
</style>
</head>
<body>
<section style="background: var(--panel); color: var(--ink); border: 1px solid var(--line); border-radius: var(--radius); padding: 20px 20px 16px; display: flex; flex-direction: column; gap: 12px; box-sizing: border-box; font-family: var(--font); word-break: keep-all; text-wrap: balance" class="card">
<header style="display: flex; flex-direction: column; gap: 6px">
<div style="display: flex; align-items: center; gap: 10px"><h3 style="margin: 0px; font-size: 22px; font-weight: 800; color: var(--ink); letter-spacing: -0.5px; line-height: 1.3; flex: 1 1 0%; overflow: hidden; text-overflow: ellipsis">제품 포트폴리오</h3></div>
<div style="display: flex; align-items: center; justify-content: space-between; gap: 4px 12px; flex-wrap: wrap; min-height: 18px"><span style="font-size: 12.5px; color: var(--muted); line-height: 1.4">제품별 성장률과 이익률(%), 원 크기는 매출(억 원)</span></div></header>
<div style="flex: 1 1 0%; display: flex; flex-direction: column; justify-content: center">
<div aria-label="제품 포트폴리오" style="width: 100%; font-family: var(--font); color: var(--ink)">
<svg viewBox="0 0 678 340" width="100%" preserveAspectRatio="xMidYMid meet" style="font-family: inherit">
<text x="26" y="6" dy="0.35em" font-size="10.5" fill="var(--muted)" text-anchor="start" font-weight="400" style="font-variant-numeric: tabular-nums">영업이익률(%)</text>
<g>
<g>
<line x1="26" x2="678" y1="299.5" y2="299.5" shape-rendering="crispEdges" class="c1"/>
<text x="20" y="299.5" dy="0.35em" class="c2">5</text></g>
<g>
<line x1="26" x2="678" y1="224.5" y2="224.5" shape-rendering="crispEdges" class="c1"/>
<text x="20" y="224.5" dy="0.35em" class="c2">10</text></g>
<g>
<line x1="26" x2="678" y1="150.5" y2="150.5" shape-rendering="crispEdges" class="c1"/>
<text x="20" y="150.5" dy="0.35em" class="c2">15</text></g>
<g>
<line x1="26" x2="678" y1="75.5" y2="75.5" shape-rendering="crispEdges" class="c1"/>
<text x="20" y="75.5" dy="0.35em" class="c2">20</text></g></g>
<g>
<text x="53.4" y="329" dy="0.35em" class="c3">-5</text>
<text x="130.5" y="329" dy="0.35em" class="c3">0</text>
<text x="207.6" y="329" dy="0.35em" class="c3">5</text>
<text x="284.7" y="329" dy="0.35em" class="c3">10</text>
<text x="361.8" y="329" dy="0.35em" class="c3">15</text>
<text x="438.9" y="329" dy="0.35em" class="c3">20</text>
<text x="516" y="329" dy="0.35em" class="c3">25</text>
<text x="593.1" y="329" dy="0.35em" class="c3">30</text>
<text x="676" y="308" dy="0.35em" class="c2">매출 성장률(%)</text></g>
<circle cx="509.8" cy="101.7" r="23.8" class="c4"/>
<circle cx="193.7" cy="206.4" r="20.7" class="c4"/>
<circle cx="280.1" cy="55.4" r="19.5" class="c4"/>
<circle cx="620.8" cy="233.4" r="17.9" class="c4"/>
<circle cx="421.9" cy="140.6" r="17" class="c4"/>
<circle cx="107.4" cy="287.2" r="15.5" class="c4"/>
<circle cx="226.1" cy="267.8" r="14.5" class="c4"/>
<circle cx="81.2" cy="157.1" r="28" fill="var(--accent)" fill-opacity="0.92" stroke="var(--panel)" stroke-width="1.2" opacity="1"/>
<text x="114.2" y="157.1" dy="0.35em" font-size="11" fill="var(--ink)" text-anchor="start" font-weight="800" style="font-variant-numeric: tabular-nums">프리미엄 냉장고</text>
<text x="538.6" y="101.7" dy="0.35em" class="c5">무선 청소기</text>
<text x="219.4" y="206.4" dy="0.35em" class="c5">공기청정기</text>
<text x="304.6" y="55.4" dy="0.35em" class="c5">정수기 렌탈</text>
<text x="597.9" y="233.4" dy="0.35em" font-size="11" fill="var(--muted)" text-anchor="end" font-weight="500" style="font-variant-numeric: tabular-nums">식기세척기</text>
<text x="443.9" y="140.6" dy="0.35em" class="c5">의류관리기</text>
<text x="127.9" y="287.2" dy="0.35em" class="c5">전자레인지</text>
<text x="245.6" y="267.8" dy="0.35em" class="c5">소형 주방가전</text></svg></div></div>
<p style="margin: 0px; font-size: 12px; color: var(--muted); line-height: 1.4">출처: 가상 데이터</p>
<footer style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; margin-top: 2px"><span style="font-size: 17px; font-weight: 800; color: var(--ink); letter-spacing: -0.3px; line-height: 1.3">매출 1위 프리미엄 냉장고가 성장률 -3.2%로 역성장함</span></footer></section>
</body>
</html>
`````

## 내 데이터

