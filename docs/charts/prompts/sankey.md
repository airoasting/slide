# 생키 다이어그램 프롬프트

아래 차트와 같은 모양으로 내 데이터를 그려 줘. 필요한 것은 이 글에 모두 있으니 다른 파일이나 URL을 찾지 않는다.

- 쓰임: 단계 간 유입과 유출의 양을 띠 두께로 표현한 흐름도
- 잘 맞는 경우: 영업 리드가 유입 경로에서 계약이나 이탈까지 어떻게 갈라지는지 볼 때 잘 맞습니다.
- 맞지 않는 경우: 흐름이 되돌아오거나 노드가 30개를 넘을 때는 맞지 않습니다.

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
  "type": "sankey",
  "data": [
    {"출발":"웹사이트 문의","도착":"1차 상담","리드":420},
    {"출발":"전시회","도착":"1차 상담","리드":260},
    {"출발":"파트너 소개","도착":"1차 상담","리드":180},
    {"출발":"아웃바운드","도착":"1차 상담","리드":140},
    {"출발":"1차 상담","도착":"제안서 제출","리드":430},
    {"출발":"1차 상담","도착":"초기 이탈","리드":570},
    {"출발":"제안서 제출","도착":"계약","리드":150},
    {"출발":"제안서 제출","도착":"경쟁사 선택","리드":190},
    {"출발":"제안서 제출","도착":"보류","리드":90}
  ],
  "encoding": {"source":"출발","target":"도착","value":"리드"},
  "options": {"locale":"ko-KR","highlight":"계약","unit":"건"},
  "card": {
    "title": "영업 리드 흐름",
    "subtitle": "2026년 상반기 리드의 유입부터 결과까지(건)",
    "takeaway": "리드 1,000건 중 계약으로 이어진 것은 150건(15%)에 그침",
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
<title>영업 리드 흐름</title>
<style>
:root {
  --panel: #FFFAEF;
  --ink: #3A2516;
  --muted: #73593F;
  --accent: #CF331F;
  --line: #E8DCC2;
  --neutral-strong: #A08A6B;
  --font: "Pretendard Variable", Pretendard, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", system-ui, -apple-system, sans-serif;
  --radius: 4px;
}
body { margin: 0; padding: 24px; background: #fff; }
svg { display: block; overflow: visible; }
.card { max-width: 720px; margin: 0 auto; }
.c1 { fill: var(--neutral-strong); opacity: 0.32 }
.c2 { fill: var(--ink); stroke: none; stroke-width: 2 }
.c3 { opacity: 1 }
.c4 { fill: var(--ink); font-size: 11.5px; font-weight: 600; text-anchor: end; font-variant-numeric: tabular-nums }
.c5 { fill: var(--muted); font-size: 10.5px; font-weight: 400; text-anchor: end; font-variant-numeric: tabular-nums }
.c6 { fill: var(--ink); font-size: 11.5px; font-weight: 600; text-anchor: start; font-variant-numeric: tabular-nums }
.c7 { fill: var(--muted); font-size: 10.5px; font-weight: 400; text-anchor: start; font-variant-numeric: tabular-nums }
</style>
</head>
<body>
<section style="background: var(--panel); color: var(--ink); border: 1px solid var(--line); border-radius: var(--radius); padding: 20px 20px 16px; display: flex; flex-direction: column; gap: 12px; box-sizing: border-box; font-family: var(--font); word-break: keep-all; text-wrap: balance" class="card">
<header style="display: flex; flex-direction: column; gap: 6px">
<div style="display: flex; align-items: center; gap: 10px"><h3 style="margin: 0px; font-size: 22px; font-weight: 800; color: var(--ink); letter-spacing: -0.5px; line-height: 1.3; flex: 1 1 0%; overflow: hidden; text-overflow: ellipsis">영업 리드 흐름</h3></div>
<div style="display: flex; align-items: center; justify-content: space-between; gap: 4px 12px; flex-wrap: wrap; min-height: 18px"><span style="font-size: 12.5px; color: var(--muted); line-height: 1.4">2026년 상반기 리드의 유입부터 결과까지(건)</span></div></header>
<div style="flex: 1 1 0%; display: flex; flex-direction: column; justify-content: center">
<div aria-label="영업 리드 흐름" style="width: 100%; font-family: var(--font); color: var(--ink)">
<svg viewBox="0 0 678 340" width="100%" preserveAspectRatio="xMidYMid meet" style="font-family: inherit">
<g>
<path d="M83.2,4C166.8,4 166.8,16.7 250.4,16.7L250.4,138.5C166.8,138.5 166.8,125.8 83.2,125.8Z" class="c1"/>
<path d="M83.2,139.8C166.8,139.8 166.8,138.5 250.4,138.5L250.4,213.9C166.8,213.9 166.8,215.2 83.2,215.2Z" class="c1"/>
<path d="M83.2,229.2C166.8,229.2 166.8,213.9 250.4,213.9L250.4,266.1C166.8,266.1 166.8,281.4 83.2,281.4Z" class="c1"/>
<path d="M83.2,295.4C166.8,295.4 166.8,266.1 250.4,266.1L250.4,306.7C166.8,306.7 166.8,336 83.2,336Z" class="c1"/>
<path d="M260.4,182C344,182 344,115.5 427.6,115.5L427.6,240.2C344,240.2 344,306.7 260.4,306.7Z" class="c1"/>
<path d="M260.4,16.7C432.6,16.7 432.6,4 604.8,4L604.8,169.3C432.6,169.3 432.6,182 260.4,182Z" class="c1"/>
<path d="M437.6,170.6C521.2,170.6 521.2,252.4 604.8,252.4L604.8,295.9C521.2,295.9 521.2,214.1 437.6,214.1Z" fill="var(--accent)" opacity="0.55"/>
<path d="M437.6,115.5C521.2,115.5 521.2,183.3 604.8,183.3L604.8,238.4C521.2,238.4 521.2,170.6 437.6,170.6Z" class="c1"/>
<path d="M437.6,214.1C521.2,214.1 521.2,309.9 604.8,309.9L604.8,336C521.2,336 521.2,240.2 437.6,240.2Z" class="c1"/></g>
<g>
<path d="M75.2,4H81.2A2,2 0 0 1 83.2,6V123.8A2,2 0 0 1 81.2,125.8H75.2A2,2 0 0 1 73.2,123.8V6A2,2 0 0 1 75.2,4Z" class="c2"/>
<g pointer-events="none" class="c3">
<text x="65.2" y="57.9" dy="0.35em" class="c4">웹사이트 문의</text>
<text x="65.2" y="72.9" dy="0.35em" class="c5">420</text></g></g>
<g>
<path d="M252.4,16.7H258.4A2,2 0 0 1 260.4,18.7V304.7A2,2 0 0 1 258.4,306.7H252.4A2,2 0 0 1 250.4,304.7V18.7A2,2 0 0 1 252.4,16.7Z" class="c2"/>
<g pointer-events="none" class="c3">
<rect x="263.4" y="145.7" width="50.4" height="32" rx="6" fill="var(--panel)" opacity="0.94"/>
<text x="268.4" y="154.7" dy="0.35em" class="c6">1차 상담</text>
<text x="268.4" y="169.7" dy="0.35em" class="c7">1,000</text></g></g>
<g>
<path d="M75.2,139.8H81.2A2,2 0 0 1 83.2,141.8V213.2A2,2 0 0 1 81.2,215.2H75.2A2,2 0 0 1 73.2,213.2V141.8A2,2 0 0 1 75.2,139.8Z" class="c2"/>
<g pointer-events="none" class="c3">
<text x="65.2" y="170.5" dy="0.35em" class="c4">전시회</text>
<text x="65.2" y="185.5" dy="0.35em" class="c5">260</text></g></g>
<g>
<path d="M75.2,229.2H81.2A2,2 0 0 1 83.2,231.2V279.4A2,2 0 0 1 81.2,281.4H75.2A2,2 0 0 1 73.2,279.4V231.2A2,2 0 0 1 75.2,229.2Z" class="c2"/>
<g pointer-events="none" class="c3">
<text x="65.2" y="248.3" dy="0.35em" class="c4">파트너 소개</text>
<text x="65.2" y="263.3" dy="0.35em" class="c5">180</text></g></g>
<g>
<path d="M75.2,295.4H81.2A2,2 0 0 1 83.2,297.4V334A2,2 0 0 1 81.2,336H75.2A2,2 0 0 1 73.2,334V297.4A2,2 0 0 1 75.2,295.4Z" class="c2"/>
<g pointer-events="none" class="c3">
<text x="65.2" y="308.7" dy="0.35em" class="c4">아웃바운드</text>
<text x="65.2" y="323.7" dy="0.35em" class="c5">140</text></g></g>
<g>
<path d="M429.6,115.5H435.6A2,2 0 0 1 437.6,117.5V238.2A2,2 0 0 1 435.6,240.2H429.6A2,2 0 0 1 427.6,238.2V117.5A2,2 0 0 1 429.6,115.5Z" class="c2"/>
<g pointer-events="none" class="c3">
<rect x="440.6" y="161.9" width="63.2" height="32" rx="6" fill="var(--panel)" opacity="0.94"/>
<text x="445.6" y="170.9" dy="0.35em" class="c6">제안서 제출</text>
<text x="445.6" y="185.9" dy="0.35em" class="c7">430</text></g></g>
<g>
<path d="M606.8,4H612.8A2,2 0 0 1 614.8,6V167.3A2,2 0 0 1 612.8,169.3H606.8A2,2 0 0 1 604.8,167.3V6A2,2 0 0 1 606.8,4Z" class="c2"/>
<g pointer-events="none" class="c3">
<text x="622.8" y="79.7" dy="0.35em" class="c6">초기 이탈</text>
<text x="622.8" y="94.7" dy="0.35em" class="c7">570</text></g></g>
<g>
<path d="M606.8,252.4H612.8A2,2 0 0 1 614.8,254.4V293.9A2,2 0 0 1 612.8,295.9H606.8A2,2 0 0 1 604.8,293.9V254.4A2,2 0 0 1 606.8,252.4Z" fill="var(--accent)" stroke="none" stroke-width="2"/>
<g pointer-events="none" class="c3">
<text x="622.8" y="267.2" dy="0.35em" font-size="11.5" fill="var(--ink)" text-anchor="start" font-weight="800" style="font-variant-numeric: tabular-nums">계약</text>
<text x="622.8" y="282.2" dy="0.35em" class="c7">150</text></g></g>
<g>
<path d="M606.8,183.3H612.8A2,2 0 0 1 614.8,185.3V236.4A2,2 0 0 1 612.8,238.4H606.8A2,2 0 0 1 604.8,236.4V185.3A2,2 0 0 1 606.8,183.3Z" class="c2"/>
<g pointer-events="none" class="c3">
<text x="622.8" y="203.9" dy="0.35em" class="c6">경쟁사 선택</text>
<text x="622.8" y="218.9" dy="0.35em" class="c7">190</text></g></g>
<g>
<path d="M606.8,309.9H612.8A2,2 0 0 1 614.8,311.9V334A2,2 0 0 1 612.8,336H606.8A2,2 0 0 1 604.8,334V311.9A2,2 0 0 1 606.8,309.9Z" class="c2"/>
<g pointer-events="none" class="c3">
<text x="622.8" y="316" dy="0.35em" class="c6">보류</text>
<text x="622.8" y="331" dy="0.35em" class="c7">90</text></g></g></svg></div></div>
<p style="margin: 0px; font-size: 12px; color: var(--muted); line-height: 1.4">출처: 가상 데이터</p>
<footer style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; margin-top: 2px"><span style="font-size: 17px; font-weight: 800; color: var(--ink); letter-spacing: -0.3px; line-height: 1.3">리드 1,000건 중 계약으로 이어진 것은 150건(15%)에 그침</span></footer></section>
</body>
</html>
`````

## 내 데이터

