# 코드 다이어그램 프롬프트

아래 차트와 같은 모양으로 내 데이터를 그려 줘. 필요한 것은 이 글에 모두 있으니 다른 파일이나 URL을 찾지 않는다.

- 쓰임: 그룹 간 상호 이동량을 원 둘레의 띠로 연결한 차트
- 잘 맞는 경우: 사업부 사이 내부 거래처럼 양방향으로 주고받는 관계를 볼 때 잘 맞습니다.
- 맞지 않는 경우: 그룹이 10개를 넘을 때는 맞지 않습니다.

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
  "type": "chord",
  "data": [
    {"공급":"부품","수요":"완제품","금액":820},
    {"공급":"부품","수요":"서비스","금액":140},
    {"공급":"부품","수요":"해외 법인","금액":260},
    {"공급":"완제품","수요":"해외 법인","금액":540},
    {"공급":"완제품","수요":"서비스","금액":90},
    {"공급":"서비스","수요":"완제품","금액":60},
    {"공급":"소재","수요":"부품","금액":380},
    {"공급":"소재","수요":"완제품","금액":120},
    {"공급":"해외 법인","수요":"부품","금액":70}
  ],
  "encoding": {"source":"공급","target":"수요","value":"금액"},
  "options": {"locale":"ko-KR","highlight":"부품","unit":"억 원"},
  "card": {
    "title": "사업부 사이 내부 거래",
    "subtitle": "2026년 1~11월 사업부 간 공급액(억 원)",
    "takeaway": "부품 사업부가 내부 거래 2,480억 원 가운데 49%를 공급함",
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
<title>사업부 사이 내부 거래</title>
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
.c1 { fill: var(--accent); stroke: var(--panel); stroke-width: 0.6; opacity: 0.68 }
.c2 { fill: var(--neutral-strong); stroke: var(--panel); stroke-width: 0.6; opacity: 0.4 }
.c3 { fill: var(--ink); stroke: none; stroke-width: 2; opacity: 1 }
.c4 { fill: var(--muted); font-size: 11.5px; font-weight: 600; text-anchor: end; font-variant-numeric: tabular-nums }
</style>
</head>
<body>
<section style="background: var(--panel); color: var(--ink); border: 1px solid var(--line); border-radius: var(--radius); padding: 20px 20px 16px; display: flex; flex-direction: column; gap: 12px; box-sizing: border-box; font-family: var(--font); word-break: keep-all; text-wrap: balance" class="card">
<header style="display: flex; flex-direction: column; gap: 6px">
<div style="display: flex; align-items: center; gap: 10px"><h3 style="margin: 0px; font-size: 22px; font-weight: 800; color: var(--ink); letter-spacing: -0.5px; line-height: 1.3; flex: 1 1 0%; overflow: hidden; text-overflow: ellipsis">사업부 사이 내부 거래</h3></div>
<div style="display: flex; align-items: center; justify-content: space-between; gap: 4px 12px; flex-wrap: wrap; min-height: 18px"><span style="font-size: 12.5px; color: var(--muted); line-height: 1.4">2026년 1~11월 사업부 간 공급액(억 원)</span></div></header>
<div style="flex: 1 1 0%; display: flex; flex-direction: column; justify-content: center">
<div aria-label="사업부 사이 내부 거래" style="width: 100%; font-family: var(--font); color: var(--ink)">
<svg viewBox="0 0 678 340" width="100%" preserveAspectRatio="xMidYMid meet" style="font-family: inherit">
<g opacity="1">
<path d="M339,32.9A137.1,137.1 0 0 1 454.2,95.6Q339,170 458.6,237A137.1,137.1 0 0 1 347.6,306.9Q339,170 339,32.9Z" class="c1"/>
<path d="M454.2,95.6A137.1,137.1 0 0 1 465.1,116.2Q339,170 225.7,247.3A137.1,137.1 0 0 1 214.2,226.9Q339,170 454.2,95.6Z" class="c1"/>
<path d="M465.1,116.2A137.1,137.1 0 0 1 476.1,169.8Q339,170 204.5,196.7A137.1,137.1 0 0 1 204.8,142Q339,170 465.1,116.2Z" class="c1"/>
<path d="M255.1,61.5A137.1,137.1 0 0 1 312.3,35.5Q339,170 476.1,169.8A137.1,137.1 0 0 1 461.9,230.9Q339,170 255.1,61.5Z" class="c1"/>
<path d="M347.6,306.9A137.1,137.1 0 0 1 322.6,306.2Q339,170 214.2,226.9A137.1,137.1 0 0 1 206,203.3Q339,170 347.6,306.9Z" class="c2"/>
<path d="M322.6,306.2A137.1,137.1 0 0 1 242.9,267.8Q339,170 204.8,142A137.1,137.1 0 0 1 249.8,65.8Q339,170 322.6,306.2Z" class="c2"/>
<path d="M312.3,35.5A137.1,137.1 0 0 1 332.1,33Q339,170 242.9,267.8A137.1,137.1 0 0 1 229.7,252.8Q339,170 312.3,35.5Z" class="c2"/></g>
<g>
<path d="M339,16A154,154 0 0 1 477,238.4L464.5,232.3A140.1,140.1 0 0 0 339,29.9Z" fill="var(--accent)" opacity="1" stroke="none" stroke-width="2"/>
<text x="478.4" y="83.6" dy="0.35em" font-size="11.5" fill="var(--ink)" text-anchor="start" font-weight="800" style="font-variant-numeric: tabular-nums">부품</text></g>
<g>
<path d="M473.4,245.3A154,154 0 0 1 216.3,263L227.3,254.6A140.1,140.1 0 0 0 461.3,238.5Z" class="c3"/>
<text x="350.3" y="337.6" dy="0.35em" font-size="11.5" fill="var(--muted)" text-anchor="middle" font-weight="600" style="font-variant-numeric: tabular-nums">완제품</text></g>
<g>
<path d="M211.8,256.8A154,154 0 0 1 189.6,207.4L203.1,204.1A140.1,140.1 0 0 0 223.2,248.9Z" class="c3"/>
<text x="189.4" y="237.2" dy="0.35em" class="c4">서비스</text></g>
<g>
<path d="M187.9,199.9A154,154 0 0 1 238.8,53L247.8,63.6A140.1,140.1 0 0 0 201.5,197.2Z" class="c3"/>
<text x="184" y="116.3" dy="0.35em" class="c4">해외 법인</text></g>
<g>
<path d="M244.8,48.2A154,154 0 0 1 331.3,16.2L332,30A140.1,140.1 0 0 0 253.3,59.1Z" class="c3"/>
<text x="282.1" y="13.2" dy="0.35em" class="c4">소재</text></g></svg></div></div>
<p style="margin: 0px; font-size: 12px; color: var(--muted); line-height: 1.4">출처: 가상 데이터</p>
<footer style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; margin-top: 2px"><span style="font-size: 17px; font-weight: 800; color: var(--ink); letter-spacing: -0.3px; line-height: 1.3">부품 사업부가 내부 거래 2,480억 원 가운데 49%를 공급함</span></footer></section>
</body>
</html>
`````

## 내 데이터

