# 와플 차트 프롬프트

아래 차트와 같은 모양으로 내 데이터를 그려 줘. 필요한 것은 이 글에 모두 있으니 다른 파일이나 URL을 찾지 않는다.

- 쓰임: 100칸 격자를 비율만큼 채워 인원수처럼 읽히는 차트
- 잘 맞는 경우: 비율을 '100곳 중 71곳'처럼 개수로 말할 때 잘 맞습니다.
- 맞지 않는 경우: 항목이 4개를 넘거나 1% 미만 차이가 중요할 때는 맞지 않습니다.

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
  "type": "waffle",
  "data": [{"결과":"재계약","고객":71},{"결과":"이탈","고객":18},{"결과":"협상 중","고객":11}],
  "encoding": {"label":"결과","value":"고객"},
  "options": {"locale":"ko-KR","highlight":"재계약","unit":"곳","summaryLabel":"재계약 고객","summaryNote":"이탈 18곳, 협상 중 11곳"},
  "card": {
    "title": "계약 만료 고객의 재계약 결과",
    "subtitle": "2026년 만료 고객 100곳 기준(곳)",
    "takeaway": "계약 만료 고객 100곳 중 71곳이 재계약함",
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
<title>계약 만료 고객의 재계약 결과</title>
<style>
:root {
  --panel: #FFFAEF;
  --ink: #3A2516;
  --muted: #73593F;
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
.c1 { display: inline-flex; align-items: center; gap: 6px; font-size: 11.5px; color: var(--muted); line-height: 1.3 }
.c2 { fill: var(--accent); stroke-width: 1.5 }
.c3 { fill: var(--ink); stroke-width: 1.5 }
.c4 { fill: var(--neutral); stroke-width: 1.5 }
</style>
</head>
<body>
<section style="background: var(--panel); color: var(--ink); border: 1px solid var(--line); border-radius: var(--radius); padding: 20px 20px 16px; display: flex; flex-direction: column; gap: 12px; box-sizing: border-box; font-family: var(--font); word-break: keep-all; text-wrap: balance" class="card">
<header style="display: flex; flex-direction: column; gap: 6px">
<div style="display: flex; align-items: center; gap: 10px"><h3 style="margin: 0px; font-size: 22px; font-weight: 800; color: var(--ink); letter-spacing: -0.5px; line-height: 1.3; flex: 1 1 0%; overflow: hidden; text-overflow: ellipsis">계약 만료 고객의 재계약 결과</h3></div>
<div style="display: flex; align-items: center; justify-content: space-between; gap: 4px 12px; flex-wrap: wrap; min-height: 18px"><span style="font-size: 12.5px; color: var(--muted); line-height: 1.4">2026년 만료 고객 100곳 기준(곳)</span>
<ul aria-label="범례" style="display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 4px 12px; margin: 0px; padding: 0px; list-style: none">
<li class="c1"><span style="width: 9px; height: 9px; flex: 0 0 auto; border-radius: 2.5px; background: var(--accent)"></span><span>재계약</span></li>
<li class="c1"><span style="width: 9px; height: 9px; flex: 0 0 auto; border-radius: 2.5px; background: var(--ink)"></span><span>이탈</span></li>
<li class="c1"><span style="width: 9px; height: 9px; flex: 0 0 auto; border-radius: 2.5px; background: var(--neutral); box-shadow: inset 0 0 0 1px var(--line2)"></span><span>협상 중</span></li></ul></div></header>
<div style="flex: 1 1 0%; display: flex; flex-direction: column; justify-content: center">
<div aria-label="계약 만료 고객의 재계약 결과" style="width: 100%; font-family: var(--font); color: var(--ink)">
<svg viewBox="0 0 678 340" width="100%" preserveAspectRatio="xMidYMid meet" style="font-family: inherit">
<g>
<rect data-k="0" x="95.2" y="0" width="30.9" height="30.9" rx="4" class="c2"/>
<rect data-k="0" x="129.6" y="0" width="30.9" height="30.9" rx="4" class="c2"/>
<rect data-k="0" x="163.9" y="0" width="30.9" height="30.9" rx="4" class="c2"/>
<rect data-k="0" x="198.3" y="0" width="30.9" height="30.9" rx="4" class="c2"/>
<rect data-k="0" x="232.6" y="0" width="30.9" height="30.9" rx="4" class="c2"/>
<rect data-k="0" x="267" y="0" width="30.9" height="30.9" rx="4" class="c2"/>
<rect data-k="0" x="301.3" y="0" width="30.9" height="30.9" rx="4" class="c2"/>
<rect data-k="0" x="335.7" y="0" width="30.9" height="30.9" rx="4" class="c2"/>
<rect data-k="0" x="370" y="0" width="30.9" height="30.9" rx="4" class="c2"/>
<rect data-k="0" x="404.4" y="0" width="30.9" height="30.9" rx="4" class="c2"/>
<rect data-k="0" x="95.2" y="34.4" width="30.9" height="30.9" rx="4" class="c2"/>
<rect data-k="0" x="129.6" y="34.4" width="30.9" height="30.9" rx="4" class="c2"/>
<rect data-k="0" x="163.9" y="34.4" width="30.9" height="30.9" rx="4" class="c2"/>
<rect data-k="0" x="198.3" y="34.4" width="30.9" height="30.9" rx="4" class="c2"/>
<rect data-k="0" x="232.6" y="34.4" width="30.9" height="30.9" rx="4" class="c2"/>
<rect data-k="0" x="267" y="34.4" width="30.9" height="30.9" rx="4" class="c2"/>
<rect data-k="0" x="301.3" y="34.4" width="30.9" height="30.9" rx="4" class="c2"/>
<rect data-k="0" x="335.7" y="34.4" width="30.9" height="30.9" rx="4" class="c2"/>
<rect data-k="0" x="370" y="34.4" width="30.9" height="30.9" rx="4" class="c2"/>
<rect data-k="0" x="404.4" y="34.4" width="30.9" height="30.9" rx="4" class="c2"/>
<rect data-k="0" x="95.2" y="68.7" width="30.9" height="30.9" rx="4" class="c2"/>
<rect data-k="0" x="129.6" y="68.7" width="30.9" height="30.9" rx="4" class="c2"/>
<rect data-k="0" x="163.9" y="68.7" width="30.9" height="30.9" rx="4" class="c2"/>
<rect data-k="0" x="198.3" y="68.7" width="30.9" height="30.9" rx="4" class="c2"/>
<rect data-k="0" x="232.6" y="68.7" width="30.9" height="30.9" rx="4" class="c2"/>
<rect data-k="0" x="267" y="68.7" width="30.9" height="30.9" rx="4" class="c2"/>
<rect data-k="0" x="301.3" y="68.7" width="30.9" height="30.9" rx="4" class="c2"/>
<rect data-k="0" x="335.7" y="68.7" width="30.9" height="30.9" rx="4" class="c2"/>
<rect data-k="0" x="370" y="68.7" width="30.9" height="30.9" rx="4" class="c2"/>
<rect data-k="0" x="404.4" y="68.7" width="30.9" height="30.9" rx="4" class="c2"/>
<rect data-k="0" x="95.2" y="103.1" width="30.9" height="30.9" rx="4" class="c2"/>
<rect data-k="0" x="129.6" y="103.1" width="30.9" height="30.9" rx="4" class="c2"/>
<rect data-k="0" x="163.9" y="103.1" width="30.9" height="30.9" rx="4" class="c2"/>
<rect data-k="0" x="198.3" y="103.1" width="30.9" height="30.9" rx="4" class="c2"/>
<rect data-k="0" x="232.6" y="103.1" width="30.9" height="30.9" rx="4" class="c2"/>
<rect data-k="0" x="267" y="103.1" width="30.9" height="30.9" rx="4" class="c2"/>
<rect data-k="0" x="301.3" y="103.1" width="30.9" height="30.9" rx="4" class="c2"/>
<rect data-k="0" x="335.7" y="103.1" width="30.9" height="30.9" rx="4" class="c2"/>
<rect data-k="0" x="370" y="103.1" width="30.9" height="30.9" rx="4" class="c2"/>
<rect data-k="0" x="404.4" y="103.1" width="30.9" height="30.9" rx="4" class="c2"/>
<rect data-k="0" x="95.2" y="137.4" width="30.9" height="30.9" rx="4" class="c2"/>
<rect data-k="0" x="129.6" y="137.4" width="30.9" height="30.9" rx="4" class="c2"/>
<rect data-k="0" x="163.9" y="137.4" width="30.9" height="30.9" rx="4" class="c2"/>
<rect data-k="0" x="198.3" y="137.4" width="30.9" height="30.9" rx="4" class="c2"/>
<rect data-k="0" x="232.6" y="137.4" width="30.9" height="30.9" rx="4" class="c2"/>
<rect data-k="0" x="267" y="137.4" width="30.9" height="30.9" rx="4" class="c2"/>
<rect data-k="0" x="301.3" y="137.4" width="30.9" height="30.9" rx="4" class="c2"/>
<rect data-k="0" x="335.7" y="137.4" width="30.9" height="30.9" rx="4" class="c2"/>
<rect data-k="0" x="370" y="137.4" width="30.9" height="30.9" rx="4" class="c2"/>
<rect data-k="0" x="404.4" y="137.4" width="30.9" height="30.9" rx="4" class="c2"/>
<rect data-k="0" x="95.2" y="171.8" width="30.9" height="30.9" rx="4" class="c2"/>
<rect data-k="0" x="129.6" y="171.8" width="30.9" height="30.9" rx="4" class="c2"/>
<rect data-k="0" x="163.9" y="171.8" width="30.9" height="30.9" rx="4" class="c2"/>
<rect data-k="0" x="198.3" y="171.8" width="30.9" height="30.9" rx="4" class="c2"/>
<rect data-k="0" x="232.6" y="171.8" width="30.9" height="30.9" rx="4" class="c2"/>
<rect data-k="0" x="267" y="171.8" width="30.9" height="30.9" rx="4" class="c2"/>
<rect data-k="0" x="301.3" y="171.8" width="30.9" height="30.9" rx="4" class="c2"/>
<rect data-k="0" x="335.7" y="171.8" width="30.9" height="30.9" rx="4" class="c2"/>
<rect data-k="0" x="370" y="171.8" width="30.9" height="30.9" rx="4" class="c2"/>
<rect data-k="0" x="404.4" y="171.8" width="30.9" height="30.9" rx="4" class="c2"/>
<rect data-k="0" x="95.2" y="206.1" width="30.9" height="30.9" rx="4" class="c2"/>
<rect data-k="0" x="129.6" y="206.1" width="30.9" height="30.9" rx="4" class="c2"/>
<rect data-k="0" x="163.9" y="206.1" width="30.9" height="30.9" rx="4" class="c2"/>
<rect data-k="0" x="198.3" y="206.1" width="30.9" height="30.9" rx="4" class="c2"/>
<rect data-k="0" x="232.6" y="206.1" width="30.9" height="30.9" rx="4" class="c2"/>
<rect data-k="0" x="267" y="206.1" width="30.9" height="30.9" rx="4" class="c2"/>
<rect data-k="0" x="301.3" y="206.1" width="30.9" height="30.9" rx="4" class="c2"/>
<rect data-k="0" x="335.7" y="206.1" width="30.9" height="30.9" rx="4" class="c2"/>
<rect data-k="0" x="370" y="206.1" width="30.9" height="30.9" rx="4" class="c2"/>
<rect data-k="0" x="404.4" y="206.1" width="30.9" height="30.9" rx="4" class="c2"/>
<rect data-k="0" x="95.2" y="240.5" width="30.9" height="30.9" rx="4" class="c2"/>
<rect data-k="1" x="129.6" y="240.5" width="30.9" height="30.9" rx="4" class="c3"/>
<rect data-k="1" x="163.9" y="240.5" width="30.9" height="30.9" rx="4" class="c3"/>
<rect data-k="1" x="198.3" y="240.5" width="30.9" height="30.9" rx="4" class="c3"/>
<rect data-k="1" x="232.6" y="240.5" width="30.9" height="30.9" rx="4" class="c3"/>
<rect data-k="1" x="267" y="240.5" width="30.9" height="30.9" rx="4" class="c3"/>
<rect data-k="1" x="301.3" y="240.5" width="30.9" height="30.9" rx="4" class="c3"/>
<rect data-k="1" x="335.7" y="240.5" width="30.9" height="30.9" rx="4" class="c3"/>
<rect data-k="1" x="370" y="240.5" width="30.9" height="30.9" rx="4" class="c3"/>
<rect data-k="1" x="404.4" y="240.5" width="30.9" height="30.9" rx="4" class="c3"/>
<rect data-k="1" x="95.2" y="274.8" width="30.9" height="30.9" rx="4" class="c3"/>
<rect data-k="1" x="129.6" y="274.8" width="30.9" height="30.9" rx="4" class="c3"/>
<rect data-k="1" x="163.9" y="274.8" width="30.9" height="30.9" rx="4" class="c3"/>
<rect data-k="1" x="198.3" y="274.8" width="30.9" height="30.9" rx="4" class="c3"/>
<rect data-k="1" x="232.6" y="274.8" width="30.9" height="30.9" rx="4" class="c3"/>
<rect data-k="1" x="267" y="274.8" width="30.9" height="30.9" rx="4" class="c3"/>
<rect data-k="1" x="301.3" y="274.8" width="30.9" height="30.9" rx="4" class="c3"/>
<rect data-k="1" x="335.7" y="274.8" width="30.9" height="30.9" rx="4" class="c3"/>
<rect data-k="1" x="370" y="274.8" width="30.9" height="30.9" rx="4" class="c3"/>
<rect data-k="2" x="404.4" y="274.8" width="30.9" height="30.9" rx="4" class="c4"/>
<rect data-k="2" x="95.2" y="309.2" width="30.9" height="30.9" rx="4" class="c4"/>
<rect data-k="2" x="129.6" y="309.2" width="30.9" height="30.9" rx="4" class="c4"/>
<rect data-k="2" x="163.9" y="309.2" width="30.9" height="30.9" rx="4" class="c4"/>
<rect data-k="2" x="198.3" y="309.2" width="30.9" height="30.9" rx="4" class="c4"/>
<rect data-k="2" x="232.6" y="309.2" width="30.9" height="30.9" rx="4" class="c4"/>
<rect data-k="2" x="267" y="309.2" width="30.9" height="30.9" rx="4" class="c4"/>
<rect data-k="2" x="301.3" y="309.2" width="30.9" height="30.9" rx="4" class="c4"/>
<rect data-k="2" x="335.7" y="309.2" width="30.9" height="30.9" rx="4" class="c4"/>
<rect data-k="2" x="370" y="309.2" width="30.9" height="30.9" rx="4" class="c4"/>
<rect data-k="2" x="404.4" y="309.2" width="30.9" height="30.9" rx="4" class="c4"/></g>
<g opacity="1">
<text x="475.8" y="155.3" dy="0.35em" font-size="46" fill="var(--ink)" text-anchor="start" font-weight="800" letter-spacing="-1" style="font-variant-numeric: tabular-nums">71%</text>
<text x="475.8" y="189.3" dy="0.35em" font-size="12.5" fill="var(--ink)" text-anchor="start" font-weight="700" style="font-variant-numeric: tabular-nums">재계약 고객</text>
<text x="475.8" y="206.3" dy="0.35em" font-size="11" fill="var(--muted)" text-anchor="start" font-weight="400" style="font-variant-numeric: tabular-nums">이탈 18곳, 협상 중 11곳</text></g></svg></div></div>
<p style="margin: 0px; font-size: 12px; color: var(--muted); line-height: 1.4">출처: 가상 데이터</p>
<footer style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; margin-top: 2px"><span style="font-size: 17px; font-weight: 800; color: var(--ink); letter-spacing: -0.3px; line-height: 1.3">계약 만료 고객 100곳 중 71곳이 재계약함</span></footer></section>
</body>
</html>
`````

## 내 데이터

