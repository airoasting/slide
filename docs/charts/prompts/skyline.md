# 스카이라인 프롬프트

아래 차트와 같은 모양으로 내 데이터를 그려 줘. 필요한 것은 이 글에 모두 있으니 다른 파일이나 URL을 찾지 않는다.

- 쓰임: 기간별 물량을 블록으로 누적하고 결과를 함께 표시한 차트
- 잘 맞는 경우: 기간 7~40개의 누적 물량과 같은 단위의 결과값(미해결, 재처리)을 카드 하나에 함께 담을 때 잘 맞습니다.
- 맞지 않는 경우: 음수가 있거나 값을 정밀하게 비교해야 할 때는 맞지 않습니다. 막대가 정확합니다.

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
  "type": "skyline",
  "data": [
    {"일자":"2026-11-16","전화":1240,"채팅":968,"이메일":469,"앱":680,"미해결":230,"재문의":258},
    {"일자":"2026-11-17","전화":954,"채팅":744,"이메일":361,"앱":523,"미해결":120,"재문의":188},
    {"일자":"2026-11-18","전화":868,"채팅":678,"이메일":328,"앱":476,"미해결":136,"재문의":173},
    {"일자":"2026-11-19","전화":807,"채팅":630,"이메일":305,"앱":443,"미해결":120,"재문의":179},
    {"일자":"2026-11-20","전화":846,"채팅":660,"이메일":320,"앱":464,"미해결":178,"재문의":143},
    {"일자":"2026-11-21","전화":385,"채팅":300,"이메일":145,"앱":211,"미해결":61,"재문의":100},
    {"일자":"2026-11-22","전화":282,"채팅":220,"이메일":107,"앱":155,"미해결":44,"재문의":69},
    {"일자":"2026-11-23","전화":1216,"채팅":949,"이메일":460,"앱":667,"미해결":180,"재문의":275},
    {"일자":"2026-11-24","전화":873,"채팅":682,"이메일":330,"앱":479,"미해결":127,"재문의":201},
    {"일자":"2026-11-25","전화":810,"채팅":632,"이메일":306,"앱":444,"미해결":112,"재문의":195},
    {"일자":"2026-11-26","전화":792,"채팅":618,"이메일":299,"앱":435,"미해결":143,"재문의":159},
    {"일자":"2026-11-27","전화":860,"채팅":671,"이메일":325,"앱":472,"미해결":143,"재문의":171},
    {"일자":"2026-11-28","전화":372,"채팅":290,"이메일":141,"앱":204,"미해결":59,"재문의":77},
    {"일자":"2026-11-29","전화":283,"채팅":221,"이메일":107,"앱":155,"미해결":50,"재문의":46}
  ],
  "encoding": {"x":"일자","y":["전화","채팅","이메일","앱"],"front":["미해결","재문의"]},
  "options": {"locale":"ko-KR","unit":"건","highlight":"2026-11-16"},
  "card": {
    "title": "일별 고객 문의 처리량",
    "subtitle": "최근 14일 채널별 문의와 미해결, 재문의(건)",
    "takeaway": "월요일인 11월 16일 문의가 3,357건으로 가장 많고 2주 미해결률은 5.9%임",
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
<title>일별 고객 문의 처리량</title>
<style>
:root {
  --panel: #FFFAEF;
  --ink: #3A2516;
  --muted: #73593F;
  --accent2: #2F78B0;
  --accent3: #35883E;
  --line: #E8DCC2;
  --line2: #F1E8D3;
  --neutral: #DCCFB4;
  --neutral-strong: #A08A6B;
  --neutral-soft: #F3EAD6;
  --font: "Pretendard Variable", Pretendard, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", system-ui, -apple-system, sans-serif;
  --radius: 4px;
}
body { margin: 0; padding: 24px; background: #fff; }
svg { display: block; overflow: visible; }
.card { max-width: 720px; margin: 0 auto; }
.c1 { fill: var(--neutral-strong) }
.c2 { fill: var(--muted); font-size: 11.5px; font-weight: 400; text-anchor: start; font-variant-numeric: tabular-nums }
.c3 { fill: color-mix(in oklab, var(--neutral-strong) 66.7%, var(--neutral)) }
.c4 { fill: color-mix(in oklab, var(--neutral-strong) 33.3%, var(--neutral)) }
.c5 { fill: var(--neutral) }
.c6 { stroke: var(--line) }
.c7 { fill: var(--accent2) }
.c8 { fill: url(#d1) }
.c9 { fill: var(--accent3) }
.c10 { fill: var(--muted); font-size: 10.5px; font-weight: 400; text-anchor: start; font-variant-numeric: tabular-nums }
.c11 { opacity: 1 }
.c12 { fill: #000; fill-opacity: 0.16 }
.c13 { fill: none; stroke: var(--panel); stroke-width: 1.2 }
.c14 { stroke: var(--panel); stroke-opacity: 0.7 }
.c15 { fill: color-mix(in oklab, var(--panel) 50%, var(--neutral-soft)); stroke: var(--neutral-strong); stroke-opacity: 0.55; stroke-linejoin: round }
.c16 { fill: none; stroke: var(--ink); stroke-opacity: 0.4; stroke-linejoin: round }
.c17 { fill: var(--muted); font-size: 10.5px; font-weight: 400; text-anchor: middle; font-variant-numeric: tabular-nums }
</style>
</head>
<body>
<section style="background: var(--panel); color: var(--ink); border: 1px solid var(--line); border-radius: var(--radius); padding: 20px 20px 16px; display: flex; flex-direction: column; gap: 12px; box-sizing: border-box; font-family: var(--font); word-break: keep-all; text-wrap: balance" class="card">
<header style="display: flex; flex-direction: column; gap: 6px">
<div style="display: flex; align-items: center; gap: 10px"><h3 style="margin: 0px; font-size: 22px; font-weight: 800; color: var(--ink); letter-spacing: -0.5px; line-height: 1.3; flex: 1 1 0%; overflow: hidden; text-overflow: ellipsis">일별 고객 문의 처리량</h3></div>
<div style="display: flex; align-items: center; justify-content: space-between; gap: 4px 12px; flex-wrap: wrap; min-height: 18px"><span style="font-size: 12.5px; color: var(--muted); line-height: 1.4">최근 14일 채널별 문의와 미해결, 재문의(건)</span></div></header>
<div style="flex: 1 1 0%; display: flex; flex-direction: column; justify-content: center">
<div aria-label="일별 고객 문의 처리량" style="width: 100%; font-family: var(--font); color: var(--ink)">
<svg viewBox="0 0 678 340" width="100%" preserveAspectRatio="xMidYMid meet" style="font-family: inherit"><defs><pattern width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
<rect width="1.6" height="4" fill="var(--panel)" fill-opacity="0.55"/></pattern></defs>
<g>
<g>
<rect x="0" y="4" width="10" height="10" rx="2" class="c1"/>
<text x="15" y="9" dy="0.35em" class="c2">전화</text></g>
<g>
<rect x="49" y="4" width="10" height="10" rx="2" class="c3"/>
<text x="64" y="9" dy="0.35em" class="c2">채팅</text></g>
<g>
<rect x="98" y="4" width="10" height="10" rx="2" class="c4"/>
<text x="113" y="9" dy="0.35em" class="c2">이메일</text></g>
<g>
<rect x="157" y="4" width="10" height="10" rx="2" class="c5"/>
<text x="172" y="9" dy="0.35em" class="c2">앱</text></g>
<g>
<line x1="196" x2="196" y1="2" y2="16" class="c6"/>
<rect x="210" y="4" width="10" height="10" rx="2" class="c7"/>
<rect x="210" y="4" width="10" height="10" rx="2" class="c8"/>
<text x="225" y="9" dy="0.35em" class="c2">미해결</text></g>
<g>
<rect x="269.1" y="4" width="10" height="10" rx="2" class="c9"/>
<rect x="269.1" y="4" width="10" height="10" rx="2" class="c8"/>
<text x="284.1" y="9" dy="0.35em" class="c2">재문의</text></g></g>
<g>
<rect x="22.1" y="34" width="595.2" height="217.8" fill="var(--line2)" fill-opacity="0.6"/>
<g>
<line x1="22.1" x2="617.3" y1="251.8" y2="251.8" class="c6"/>
<text x="623.3" y="251.8" dy="0.35em" class="c10">0</text></g>
<g>
<line x1="22.1" x2="617.3" y1="193.9" y2="193.9" class="c6"/>
<text x="623.3" y="193.9" dy="0.35em" class="c10">1,000</text></g>
<g>
<line x1="22.1" x2="617.3" y1="136.1" y2="136.1" class="c6"/>
<text x="623.3" y="136.1" dy="0.35em" class="c10">2,000</text></g>
<g>
<line x1="22.1" x2="617.3" y1="78.2" y2="78.2" class="c6"/>
<text x="623.3" y="78.2" dy="0.35em" class="c10">3,000</text></g><polygon points="2,292 601.2,292 622.9,248.6 23.7,248.6" fill="var(--neutral-soft)"/>
<rect x="2" y="292" width="599.2" height="4" fill="var(--line)"/></g>
<g class="c11">
<g>
<rect x="20" y="196.2" width="23.3" height="71.7" class="c1"/><polygon points="43.3,196.2 51.4,180.1 51.4,251.8 43.3,268" class="c1"/>
<rect x="20" y="140.2" width="23.3" height="56" class="c3"/><polygon points="43.3,140.2 51.4,124.1 51.4,180.1 43.3,196.2" class="c3"/>
<rect x="20" y="113.1" width="23.3" height="27.1" class="c4"/><polygon points="43.3,113.1 51.4,96.9 51.4,124.1 43.3,140.2" class="c4"/>
<rect x="20" y="73.8" width="23.3" height="39.3" class="c5"/><polygon points="43.3,73.8 51.4,57.6 51.4,96.9 43.3,113.1" class="c5"/><polygon points="43.3,73.8 51.4,57.6 51.4,251.8 43.3,268" class="c12"/><polyline points="20,196.2 43.3,196.2 51.4,180.1" class="c13"/><polyline points="20,140.2 43.3,140.2 51.4,124.1" class="c13"/><polyline points="20,113.1 43.3,113.1 51.4,96.9" class="c13"/>
<line x1="43.3" x2="43.3" y1="73.8" y2="268" class="c14"/><polygon points="20,73.8 43.3,73.8 51.4,57.6 28.1,57.6" class="c15"/></g>
<g>
<rect x="10" y="274.7" width="23.3" height="13.3" class="c7"/><polygon points="33.3,274.7 41.3,258.5 41.3,271.8 33.3,288" class="c7"/>
<rect x="10" y="259.8" width="23.3" height="14.9" class="c9"/><polygon points="33.3,259.8 41.3,243.6 41.3,258.5 33.3,274.7" class="c9"/><polygon points="33.3,259.8 41.3,243.6 41.3,271.8 33.3,288" class="c12"/>
<rect x="10" y="259.8" width="23.3" height="28.2" class="c8"/><polygon points="33.3,259.8 41.3,243.6 41.3,271.8 33.3,288" class="c8"/><polyline points="10,274.7 33.3,274.7 41.3,258.5" class="c13"/>
<line x1="33.3" x2="33.3" y1="259.8" y2="288" class="c14"/><polygon points="10,259.8 21,259.8 29.1,243.6 18.1,243.6" class="c7"/><polygon points="21,259.8 33.3,259.8 41.3,243.6 29.1,243.6" class="c9"/><polygon points="10,259.8 33.3,259.8 41.3,243.6 18.1,243.6" class="c16"/><polygon points="10,259.8 33.3,259.8 41.3,243.6 18.1,243.6" class="c8"/></g></g>
<g class="c11">
<g>
<rect x="63.1" y="212.8" width="23.3" height="55.2" class="c1"/><polygon points="86.3,212.8 94.4,196.6 94.4,251.8 86.3,268" class="c1"/>
<rect x="63.1" y="169.7" width="23.3" height="43" class="c3"/><polygon points="86.3,169.7 94.4,153.6 94.4,196.6 86.3,212.8" class="c3"/>
<rect x="63.1" y="148.9" width="23.3" height="20.9" class="c4"/><polygon points="86.3,148.9 94.4,132.7 94.4,153.6 86.3,169.7" class="c4"/>
<rect x="63.1" y="118.6" width="23.3" height="30.3" class="c5"/><polygon points="86.3,118.6 94.4,102.4 94.4,132.7 86.3,148.9" class="c5"/><polygon points="86.3,118.6 94.4,102.4 94.4,251.8 86.3,268" class="c12"/><polyline points="63.1,212.8 86.3,212.8 94.4,196.6" class="c13"/><polyline points="63.1,169.7 86.3,169.7 94.4,153.6" class="c13"/><polyline points="63.1,148.9 86.3,148.9 94.4,132.7" class="c13"/>
<line x1="86.3" x2="86.3" y1="118.6" y2="268" class="c14"/><polygon points="63.1,118.6 86.3,118.6 94.4,102.4 71.2,102.4" class="c15"/></g>
<g>
<rect x="53.1" y="281.1" width="23.3" height="6.9" class="c7"/><polygon points="76.3,281.1 84.4,264.9 84.4,271.8 76.3,288" class="c7"/>
<rect x="53.1" y="270.2" width="23.3" height="10.9" class="c9"/><polygon points="76.3,270.2 84.4,254 84.4,264.9 76.3,281.1" class="c9"/><polygon points="76.3,270.2 84.4,254 84.4,271.8 76.3,288" class="c12"/>
<rect x="53.1" y="270.2" width="23.3" height="17.8" class="c8"/><polygon points="76.3,270.2 84.4,254 84.4,271.8 76.3,288" class="c8"/><polyline points="53.1,281.1 76.3,281.1 84.4,264.9" class="c13"/>
<line x1="76.3" x2="76.3" y1="270.2" y2="288" class="c14"/><polygon points="53.1,270.2 62.1,270.2 70.2,254 61.2,254" class="c7"/><polygon points="62.1,270.2 76.3,270.2 84.4,254 70.2,254" class="c9"/><polygon points="53.1,270.2 76.3,270.2 84.4,254 61.2,254" class="c16"/><polygon points="53.1,270.2 76.3,270.2 84.4,254 61.2,254" class="c8"/></g></g>
<g class="c11">
<g>
<rect x="106.2" y="217.8" width="23.3" height="50.2" class="c1"/><polygon points="129.4,217.8 137.5,201.6 137.5,251.8 129.4,268" class="c1"/>
<rect x="106.2" y="178.5" width="23.3" height="39.2" class="c3"/><polygon points="129.4,178.5 137.5,162.4 137.5,201.6 129.4,217.8" class="c3"/>
<rect x="106.2" y="159.6" width="23.3" height="19" class="c4"/><polygon points="129.4,159.6 137.5,143.4 137.5,162.4 129.4,178.5" class="c4"/>
<rect x="106.2" y="132" width="23.3" height="27.5" class="c5"/><polygon points="129.4,132 137.5,115.8 137.5,143.4 129.4,159.6" class="c5"/><polygon points="129.4,132 137.5,115.8 137.5,251.8 129.4,268" class="c12"/><polyline points="106.2,217.8 129.4,217.8 137.5,201.6" class="c13"/><polyline points="106.2,178.5 129.4,178.5 137.5,162.4" class="c13"/><polyline points="106.2,159.6 129.4,159.6 137.5,143.4" class="c13"/>
<line x1="129.4" x2="129.4" y1="132" y2="268" class="c14"/><polygon points="106.2,132 129.4,132 137.5,115.8 114.3,115.8" class="c15"/></g>
<g>
<rect x="96.1" y="280.1" width="23.3" height="7.9" class="c7"/><polygon points="119.4,280.1 127.5,264 127.5,271.8 119.4,288" class="c7"/>
<rect x="96.1" y="270.1" width="23.3" height="10" class="c9"/><polygon points="119.4,270.1 127.5,253.9 127.5,264 119.4,280.1" class="c9"/><polygon points="119.4,270.1 127.5,253.9 127.5,271.8 119.4,288" class="c12"/>
<rect x="96.1" y="270.1" width="23.3" height="17.9" class="c8"/><polygon points="119.4,270.1 127.5,253.9 127.5,271.8 119.4,288" class="c8"/><polyline points="96.1,280.1 119.4,280.1 127.5,264" class="c13"/>
<line x1="119.4" x2="119.4" y1="270.1" y2="288" class="c14"/><polygon points="96.1,270.1 106.4,270.1 114.5,253.9 104.2,253.9" class="c7"/><polygon points="106.4,270.1 119.4,270.1 127.5,253.9 114.5,253.9" class="c9"/><polygon points="96.1,270.1 119.4,270.1 127.5,253.9 104.2,253.9" class="c16"/><polygon points="96.1,270.1 119.4,270.1 127.5,253.9 104.2,253.9" class="c8"/></g></g>
<g class="c11">
<g>
<rect x="149.2" y="221.3" width="23.3" height="46.7" class="c1"/><polygon points="172.5,221.3 180.6,205.1 180.6,251.8 172.5,268" class="c1"/>
<rect x="149.2" y="184.8" width="23.3" height="36.4" class="c3"/><polygon points="172.5,184.8 180.6,168.7 180.6,205.1 172.5,221.3" class="c3"/>
<rect x="149.2" y="167.2" width="23.3" height="17.6" class="c4"/><polygon points="172.5,167.2 180.6,151 180.6,168.7 172.5,184.8" class="c4"/>
<rect x="149.2" y="141.6" width="23.3" height="25.6" class="c5"/><polygon points="172.5,141.6 180.6,125.4 180.6,151 172.5,167.2" class="c5"/><polygon points="172.5,141.6 180.6,125.4 180.6,251.8 172.5,268" class="c12"/><polyline points="149.2,221.3 172.5,221.3 180.6,205.1" class="c13"/><polyline points="149.2,184.8 172.5,184.8 180.6,168.7" class="c13"/><polyline points="149.2,167.2 172.5,167.2 180.6,151" class="c13"/>
<line x1="172.5" x2="172.5" y1="141.6" y2="268" class="c14"/><polygon points="149.2,141.6 172.5,141.6 180.6,125.4 157.3,125.4" class="c15"/></g>
<g>
<rect x="139.2" y="281.1" width="23.3" height="6.9" class="c7"/><polygon points="162.5,281.1 170.6,264.9 170.6,271.8 162.5,288" class="c7"/>
<rect x="139.2" y="270.7" width="23.3" height="10.4" class="c9"/><polygon points="162.5,270.7 170.6,254.5 170.6,264.9 162.5,281.1" class="c9"/><polygon points="162.5,270.7 170.6,254.5 170.6,271.8 162.5,288" class="c12"/>
<rect x="139.2" y="270.7" width="23.3" height="17.3" class="c8"/><polygon points="162.5,270.7 170.6,254.5 170.6,271.8 162.5,288" class="c8"/><polyline points="139.2,281.1 162.5,281.1 170.6,264.9" class="c13"/>
<line x1="162.5" x2="162.5" y1="270.7" y2="288" class="c14"/><polygon points="139.2,270.7 148.6,270.7 156.6,254.5 147.3,254.5" class="c7"/><polygon points="148.6,270.7 162.5,270.7 170.6,254.5 156.6,254.5" class="c9"/><polygon points="139.2,270.7 162.5,270.7 170.6,254.5 147.3,254.5" class="c16"/><polygon points="139.2,270.7 162.5,270.7 170.6,254.5 147.3,254.5" class="c8"/></g></g>
<g class="c11">
<g>
<rect x="192.3" y="219" width="23.3" height="48.9" class="c1"/><polygon points="215.6,219 223.7,202.8 223.7,251.8 215.6,268" class="c1"/>
<rect x="192.3" y="180.8" width="23.3" height="38.2" class="c3"/><polygon points="215.6,180.8 223.7,164.7 223.7,202.8 215.6,219" class="c3"/>
<rect x="192.3" y="162.3" width="23.3" height="18.5" class="c4"/><polygon points="215.6,162.3 223.7,146.2 223.7,164.7 215.6,180.8" class="c4"/>
<rect x="192.3" y="135.5" width="23.3" height="26.8" class="c5"/><polygon points="215.6,135.5 223.7,119.3 223.7,146.2 215.6,162.3" class="c5"/><polygon points="215.6,135.5 223.7,119.3 223.7,251.8 215.6,268" class="c12"/><polyline points="192.3,219 215.6,219 223.7,202.8" class="c13"/><polyline points="192.3,180.8 215.6,180.8 223.7,164.7" class="c13"/><polyline points="192.3,162.3 215.6,162.3 223.7,146.2" class="c13"/>
<line x1="215.6" x2="215.6" y1="135.5" y2="268" class="c14"/><polygon points="192.3,135.5 215.6,135.5 223.7,119.3 200.4,119.3" class="c15"/></g>
<g>
<rect x="182.3" y="277.7" width="23.3" height="10.3" class="c7"/><polygon points="205.5,277.7 213.6,261.5 213.6,271.8 205.5,288" class="c7"/>
<rect x="182.3" y="269.4" width="23.3" height="8.3" class="c9"/><polygon points="205.5,269.4 213.6,253.3 213.6,261.5 205.5,277.7" class="c9"/><polygon points="205.5,269.4 213.6,253.3 213.6,271.8 205.5,288" class="c12"/>
<rect x="182.3" y="269.4" width="23.3" height="18.6" class="c8"/><polygon points="205.5,269.4 213.6,253.3 213.6,271.8 205.5,288" class="c8"/><polyline points="182.3,277.7 205.5,277.7 213.6,261.5" class="c13"/>
<line x1="205.5" x2="205.5" y1="269.4" y2="288" class="c14"/><polygon points="182.3,269.4 195.2,269.4 203.3,253.3 190.4,253.3" class="c7"/><polygon points="195.2,269.4 205.5,269.4 213.6,253.3 203.3,253.3" class="c9"/><polygon points="182.3,269.4 205.5,269.4 213.6,253.3 190.4,253.3" class="c16"/><polygon points="182.3,269.4 205.5,269.4 213.6,253.3 190.4,253.3" class="c8"/></g></g>
<g class="c11">
<g>
<rect x="235.4" y="245.7" width="23.3" height="22.3" class="c1"/><polygon points="258.6,245.7 266.7,229.5 266.7,251.8 258.6,268" class="c1"/>
<rect x="235.4" y="228.3" width="23.3" height="17.4" class="c3"/><polygon points="258.6,228.3 266.7,212.2 266.7,229.5 258.6,245.7" class="c3"/>
<rect x="235.4" y="220" width="23.3" height="8.4" class="c4"/><polygon points="258.6,220 266.7,203.8 266.7,212.2 258.6,228.3" class="c4"/>
<rect x="235.4" y="207.7" width="23.3" height="12.2" class="c5"/><polygon points="258.6,207.7 266.7,191.6 266.7,203.8 258.6,220" class="c5"/><polygon points="258.6,207.7 266.7,191.6 266.7,251.8 258.6,268" class="c12"/><polyline points="235.4,245.7 258.6,245.7 266.7,229.5" class="c13"/><polyline points="235.4,228.3 258.6,228.3 266.7,212.2" class="c13"/><polyline points="235.4,220 258.6,220 266.7,203.8" class="c13"/>
<line x1="258.6" x2="258.6" y1="207.7" y2="268" class="c14"/><polygon points="235.4,207.7 258.6,207.7 266.7,191.6 243.5,191.6" class="c15"/></g>
<g>
<rect x="225.4" y="284.5" width="23.3" height="3.5" class="c7"/><polygon points="248.6,284.5 256.7,268.3 256.7,271.8 248.6,288" class="c7"/>
<rect x="225.4" y="278.7" width="23.3" height="5.8" class="c9"/><polygon points="248.6,278.7 256.7,262.5 256.7,268.3 248.6,284.5" class="c9"/><polygon points="248.6,278.7 256.7,262.5 256.7,271.8 248.6,288" class="c12"/>
<rect x="225.4" y="278.7" width="23.3" height="9.3" class="c8"/><polygon points="248.6,278.7 256.7,262.5 256.7,271.8 248.6,288" class="c8"/><polyline points="225.4,284.5 248.6,284.5 256.7,268.3" class="c13"/>
<line x1="248.6" x2="248.6" y1="278.7" y2="288" class="c14"/><polygon points="225.4,278.7 234.2,278.7 242.3,262.5 233.5,262.5" class="c7"/><polygon points="234.2,278.7 248.6,278.7 256.7,262.5 242.3,262.5" class="c9"/><polygon points="225.4,278.7 248.6,278.7 256.7,262.5 233.5,262.5" class="c16"/><polygon points="225.4,278.7 248.6,278.7 256.7,262.5 233.5,262.5" class="c8"/></g></g>
<g class="c11">
<g>
<rect x="278.4" y="251.7" width="23.3" height="16.3" class="c1"/><polygon points="301.7,251.7 309.8,235.5 309.8,251.8 301.7,268" class="c1"/>
<rect x="278.4" y="238.9" width="23.3" height="12.7" class="c3"/><polygon points="301.7,238.9 309.8,222.7 309.8,235.5 301.7,251.7" class="c3"/>
<rect x="278.4" y="232.7" width="23.3" height="6.2" class="c4"/><polygon points="301.7,232.7 309.8,216.6 309.8,222.7 301.7,238.9" class="c4"/>
<rect x="278.4" y="223.8" width="23.3" height="9" class="c5"/><polygon points="301.7,223.8 309.8,207.6 309.8,216.6 301.7,232.7" class="c5"/><polygon points="301.7,223.8 309.8,207.6 309.8,251.8 301.7,268" class="c12"/><polyline points="278.4,251.7 301.7,251.7 309.8,235.5" class="c13"/><polyline points="278.4,238.9 301.7,238.9 309.8,222.7" class="c13"/><polyline points="278.4,232.7 301.7,232.7 309.8,216.6" class="c13"/>
<line x1="301.7" x2="301.7" y1="223.8" y2="268" class="c14"/><polygon points="278.4,223.8 301.7,223.8 309.8,207.6 286.5,207.6" class="c15"/></g>
<g>
<rect x="268.4" y="285.5" width="23.3" height="2.5" class="c7"/><polygon points="291.7,285.5 299.8,269.3 299.8,271.8 291.7,288" class="c7"/>
<rect x="268.4" y="281.5" width="23.3" height="4" class="c9"/><polygon points="291.7,281.5 299.8,265.3 299.8,269.3 291.7,285.5" class="c9"/><polygon points="291.7,281.5 299.8,265.3 299.8,271.8 291.7,288" class="c12"/>
<rect x="268.4" y="281.5" width="23.3" height="6.5" class="c8"/><polygon points="291.7,281.5 299.8,265.3 299.8,271.8 291.7,288" class="c8"/><polyline points="268.4,285.5 291.7,285.5 299.8,269.3" class="c13"/>
<line x1="291.7" x2="291.7" y1="281.5" y2="288" class="c14"/><polygon points="268.4,281.5 277.5,281.5 285.6,265.3 276.5,265.3" class="c7"/><polygon points="277.5,281.5 291.7,281.5 299.8,265.3 285.6,265.3" class="c9"/><polygon points="268.4,281.5 291.7,281.5 299.8,265.3 276.5,265.3" class="c16"/><polygon points="268.4,281.5 291.7,281.5 299.8,265.3 276.5,265.3" class="c8"/></g></g>
<g class="c11">
<g>
<rect x="321.5" y="197.6" width="23.3" height="70.3" class="c1"/><polygon points="344.8,197.6 352.9,181.4 352.9,251.8 344.8,268" class="c1"/>
<rect x="321.5" y="142.7" width="23.3" height="54.9" class="c3"/><polygon points="344.8,142.7 352.9,126.5 352.9,181.4 344.8,197.6" class="c3"/>
<rect x="321.5" y="116.1" width="23.3" height="26.6" class="c4"/><polygon points="344.8,116.1 352.9,99.9 352.9,126.5 344.8,142.7" class="c4"/>
<rect x="321.5" y="77.5" width="23.3" height="38.6" class="c5"/><polygon points="344.8,77.5 352.9,61.4 352.9,99.9 344.8,116.1" class="c5"/><polygon points="344.8,77.5 352.9,61.4 352.9,251.8 344.8,268" class="c12"/><polyline points="321.5,197.6 344.8,197.6 352.9,181.4" class="c13"/><polyline points="321.5,142.7 344.8,142.7 352.9,126.5" class="c13"/><polyline points="321.5,116.1 344.8,116.1 352.9,99.9" class="c13"/>
<line x1="344.8" x2="344.8" y1="77.5" y2="268" class="c14"/><polygon points="321.5,77.5 344.8,77.5 352.9,61.4 329.6,61.4" class="c15"/></g>
<g>
<rect x="311.5" y="277.6" width="23.3" height="10.4" class="c7"/><polygon points="334.8,277.6 342.9,261.4 342.9,271.8 334.8,288" class="c7"/>
<rect x="311.5" y="261.7" width="23.3" height="15.9" class="c9"/><polygon points="334.8,261.7 342.9,245.5 342.9,261.4 334.8,277.6" class="c9"/><polygon points="334.8,261.7 342.9,245.5 342.9,271.8 334.8,288" class="c12"/>
<rect x="311.5" y="261.7" width="23.3" height="26.3" class="c8"/><polygon points="334.8,261.7 342.9,245.5 342.9,271.8 334.8,288" class="c8"/><polyline points="311.5,277.6 334.8,277.6 342.9,261.4" class="c13"/>
<line x1="334.8" x2="334.8" y1="261.7" y2="288" class="c14"/><polygon points="311.5,261.7 320.7,261.7 328.8,245.5 319.6,245.5" class="c7"/><polygon points="320.7,261.7 334.8,261.7 342.9,245.5 328.8,245.5" class="c9"/><polygon points="311.5,261.7 334.8,261.7 342.9,245.5 319.6,245.5" class="c16"/><polygon points="311.5,261.7 334.8,261.7 342.9,245.5 319.6,245.5" class="c8"/></g></g>
<g class="c11">
<g>
<rect x="364.6" y="217.5" width="23.3" height="50.5" class="c1"/><polygon points="387.9,217.5 395.9,201.3 395.9,251.8 387.9,268" class="c1"/>
<rect x="364.6" y="178" width="23.3" height="39.5" class="c3"/><polygon points="387.9,178 395.9,161.8 395.9,201.3 387.9,217.5" class="c3"/>
<rect x="364.6" y="158.9" width="23.3" height="19.1" class="c4"/><polygon points="387.9,158.9 395.9,142.7 395.9,161.8 387.9,178" class="c4"/>
<rect x="364.6" y="131.2" width="23.3" height="27.7" class="c5"/><polygon points="387.9,131.2 395.9,115 395.9,142.7 387.9,158.9" class="c5"/><polygon points="387.9,131.2 395.9,115 395.9,251.8 387.9,268" class="c12"/><polyline points="364.6,217.5 387.9,217.5 395.9,201.3" class="c13"/><polyline points="364.6,178 387.9,178 395.9,161.8" class="c13"/><polyline points="364.6,158.9 387.9,158.9 395.9,142.7" class="c13"/>
<line x1="387.9" x2="387.9" y1="131.2" y2="268" class="c14"/><polygon points="364.6,131.2 387.9,131.2 395.9,115 372.7,115" class="c15"/></g>
<g>
<rect x="354.6" y="280.7" width="23.3" height="7.3" class="c7"/><polygon points="377.8,280.7 385.9,264.5 385.9,271.8 377.8,288" class="c7"/>
<rect x="354.6" y="269" width="23.3" height="11.6" class="c9"/><polygon points="377.8,269 385.9,252.8 385.9,264.5 377.8,280.7" class="c9"/><polygon points="377.8,269 385.9,252.8 385.9,271.8 377.8,288" class="c12"/>
<rect x="354.6" y="269" width="23.3" height="19" class="c8"/><polygon points="377.8,269 385.9,252.8 385.9,271.8 377.8,288" class="c8"/><polyline points="354.6,280.7 377.8,280.7 385.9,264.5" class="c13"/>
<line x1="377.8" x2="377.8" y1="269" y2="288" class="c14"/><polygon points="354.6,269 363.6,269 371.7,252.8 362.7,252.8" class="c7"/><polygon points="363.6,269 377.8,269 385.9,252.8 371.7,252.8" class="c9"/><polygon points="354.6,269 377.8,269 385.9,252.8 362.7,252.8" class="c16"/><polygon points="354.6,269 377.8,269 385.9,252.8 362.7,252.8" class="c8"/></g></g>
<g class="c11">
<g>
<rect x="407.7" y="221.1" width="23.3" height="46.9" class="c1"/><polygon points="430.9,221.1 439,204.9 439,251.8 430.9,268" class="c1"/>
<rect x="407.7" y="184.6" width="23.3" height="36.6" class="c3"/><polygon points="430.9,184.6 439,168.4 439,204.9 430.9,221.1" class="c3"/>
<rect x="407.7" y="166.9" width="23.3" height="17.7" class="c4"/><polygon points="430.9,166.9 439,150.7 439,168.4 430.9,184.6" class="c4"/>
<rect x="407.7" y="141.2" width="23.3" height="25.7" class="c5"/><polygon points="430.9,141.2 439,125 439,150.7 430.9,166.9" class="c5"/><polygon points="430.9,141.2 439,125 439,251.8 430.9,268" class="c12"/><polyline points="407.7,221.1 430.9,221.1 439,204.9" class="c13"/><polyline points="407.7,184.6 430.9,184.6 439,168.4" class="c13"/><polyline points="407.7,166.9 430.9,166.9 439,150.7" class="c13"/>
<line x1="430.9" x2="430.9" y1="141.2" y2="268" class="c14"/><polygon points="407.7,141.2 430.9,141.2 439,125 415.8,125" class="c15"/></g>
<g>
<rect x="397.6" y="281.5" width="23.3" height="6.5" class="c7"/><polygon points="420.9,281.5 429,265.3 429,271.8 420.9,288" class="c7"/>
<rect x="397.6" y="270.2" width="23.3" height="11.3" class="c9"/><polygon points="420.9,270.2 429,254.1 429,265.3 420.9,281.5" class="c9"/><polygon points="420.9,270.2 429,254.1 429,271.8 420.9,288" class="c12"/>
<rect x="397.6" y="270.2" width="23.3" height="17.8" class="c8"/><polygon points="420.9,270.2 429,254.1 429,271.8 420.9,288" class="c8"/><polyline points="397.6,281.5 420.9,281.5 429,265.3" class="c13"/>
<line x1="420.9" x2="420.9" y1="270.2" y2="288" class="c14"/><polygon points="397.6,270.2 406.1,270.2 414.2,254.1 405.7,254.1" class="c7"/><polygon points="406.1,270.2 420.9,270.2 429,254.1 414.2,254.1" class="c9"/><polygon points="397.6,270.2 420.9,270.2 429,254.1 405.7,254.1" class="c16"/><polygon points="397.6,270.2 420.9,270.2 429,254.1 405.7,254.1" class="c8"/></g></g>
<g class="c11">
<g>
<rect x="450.7" y="222.2" width="23.3" height="45.8" class="c1"/><polygon points="474,222.2 482.1,206 482.1,251.8 474,268" class="c1"/>
<rect x="450.7" y="186.4" width="23.3" height="35.7" class="c3"/><polygon points="474,186.4 482.1,170.2 482.1,206 474,222.2" class="c3"/>
<rect x="450.7" y="169.1" width="23.3" height="17.3" class="c4"/><polygon points="474,169.1 482.1,152.9 482.1,170.2 474,186.4" class="c4"/>
<rect x="450.7" y="143.9" width="23.3" height="25.2" class="c5"/><polygon points="474,143.9 482.1,127.8 482.1,152.9 474,169.1" class="c5"/><polygon points="474,143.9 482.1,127.8 482.1,251.8 474,268" class="c12"/><polyline points="450.7,222.2 474,222.2 482.1,206" class="c13"/><polyline points="450.7,186.4 474,186.4 482.1,170.2" class="c13"/><polyline points="450.7,169.1 474,169.1 482.1,152.9" class="c13"/>
<line x1="474" x2="474" y1="143.9" y2="268" class="c14"/><polygon points="450.7,143.9 474,143.9 482.1,127.8 458.8,127.8" class="c15"/></g>
<g>
<rect x="440.7" y="279.7" width="23.3" height="8.3" class="c7"/><polygon points="464,279.7 472.1,263.5 472.1,271.8 464,288" class="c7"/>
<rect x="440.7" y="270.5" width="23.3" height="9.2" class="c9"/><polygon points="464,270.5 472.1,254.3 472.1,263.5 464,279.7" class="c9"/><polygon points="464,270.5 472.1,254.3 472.1,271.8 464,288" class="c12"/>
<rect x="440.7" y="270.5" width="23.3" height="17.5" class="c8"/><polygon points="464,270.5 472.1,254.3 472.1,271.8 464,288" class="c8"/><polyline points="440.7,279.7 464,279.7 472.1,263.5" class="c13"/>
<line x1="464" x2="464" y1="270.5" y2="288" class="c14"/><polygon points="440.7,270.5 451.7,270.5 459.8,254.3 448.8,254.3" class="c7"/><polygon points="451.7,270.5 464,270.5 472.1,254.3 459.8,254.3" class="c9"/><polygon points="440.7,270.5 464,270.5 472.1,254.3 448.8,254.3" class="c16"/><polygon points="440.7,270.5 464,270.5 472.1,254.3 448.8,254.3" class="c8"/></g></g>
<g class="c11">
<g>
<rect x="493.8" y="218.2" width="23.3" height="49.7" class="c1"/><polygon points="517.1,218.2 525.2,202 525.2,251.8 517.1,268" class="c1"/>
<rect x="493.8" y="179.4" width="23.3" height="38.8" class="c3"/><polygon points="517.1,179.4 525.2,163.2 525.2,202 517.1,218.2" class="c3"/>
<rect x="493.8" y="160.6" width="23.3" height="18.8" class="c4"/><polygon points="517.1,160.6 525.2,144.4 525.2,163.2 517.1,179.4" class="c4"/>
<rect x="493.8" y="133.3" width="23.3" height="27.3" class="c5"/><polygon points="517.1,133.3 525.2,117.1 525.2,144.4 517.1,160.6" class="c5"/><polygon points="517.1,133.3 525.2,117.1 525.2,251.8 517.1,268" class="c12"/><polyline points="493.8,218.2 517.1,218.2 525.2,202" class="c13"/><polyline points="493.8,179.4 517.1,179.4 525.2,163.2" class="c13"/><polyline points="493.8,160.6 517.1,160.6 525.2,144.4" class="c13"/>
<line x1="517.1" x2="517.1" y1="133.3" y2="268" class="c14"/><polygon points="493.8,133.3 517.1,133.3 525.2,117.1 501.9,117.1" class="c15"/></g>
<g>
<rect x="483.8" y="279.7" width="23.3" height="8.3" class="c7"/><polygon points="507.1,279.7 515.1,263.5 515.1,271.8 507.1,288" class="c7"/>
<rect x="483.8" y="269.8" width="23.3" height="9.9" class="c9"/><polygon points="507.1,269.8 515.1,253.7 515.1,263.5 507.1,279.7" class="c9"/><polygon points="507.1,269.8 515.1,253.7 515.1,271.8 507.1,288" class="c12"/>
<rect x="483.8" y="269.8" width="23.3" height="18.2" class="c8"/><polygon points="507.1,269.8 515.1,253.7 515.1,271.8 507.1,288" class="c8"/><polyline points="483.8,279.7 507.1,279.7 515.1,263.5" class="c13"/>
<line x1="507.1" x2="507.1" y1="269.8" y2="288" class="c14"/><polygon points="483.8,269.8 494.4,269.8 502.5,253.7 491.9,253.7" class="c7"/><polygon points="494.4,269.8 507.1,269.8 515.1,253.7 502.5,253.7" class="c9"/><polygon points="483.8,269.8 507.1,269.8 515.1,253.7 491.9,253.7" class="c16"/><polygon points="483.8,269.8 507.1,269.8 515.1,253.7 491.9,253.7" class="c8"/></g></g>
<g class="c11">
<g>
<rect x="536.9" y="246.4" width="23.3" height="21.5" class="c1"/><polygon points="560.1,246.4 568.2,230.3 568.2,251.8 560.1,268" class="c1"/>
<rect x="536.9" y="229.7" width="23.3" height="16.8" class="c3"/><polygon points="560.1,229.7 568.2,213.5 568.2,230.3 560.1,246.4" class="c3"/>
<rect x="536.9" y="221.5" width="23.3" height="8.2" class="c4"/><polygon points="560.1,221.5 568.2,205.3 568.2,213.5 560.1,229.7" class="c4"/>
<rect x="536.9" y="209.7" width="23.3" height="11.8" class="c5"/><polygon points="560.1,209.7 568.2,193.5 568.2,205.3 560.1,221.5" class="c5"/><polygon points="560.1,209.7 568.2,193.5 568.2,251.8 560.1,268" class="c12"/><polyline points="536.9,246.4 560.1,246.4 568.2,230.3" class="c13"/><polyline points="536.9,229.7 560.1,229.7 568.2,213.5" class="c13"/><polyline points="536.9,221.5 560.1,221.5 568.2,205.3" class="c13"/>
<line x1="560.1" x2="560.1" y1="209.7" y2="268" class="c14"/><polygon points="536.9,209.7 560.1,209.7 568.2,193.5 545,193.5" class="c15"/></g>
<g>
<rect x="526.9" y="284.6" width="23.3" height="3.4" class="c7"/><polygon points="550.1,284.6 558.2,268.4 558.2,271.8 550.1,288" class="c7"/>
<rect x="526.9" y="280.1" width="23.3" height="4.5" class="c9"/><polygon points="550.1,280.1 558.2,264 558.2,268.4 550.1,284.6" class="c9"/><polygon points="550.1,280.1 558.2,264 558.2,271.8 550.1,288" class="c12"/>
<rect x="526.9" y="280.1" width="23.3" height="7.9" class="c8"/><polygon points="550.1,280.1 558.2,264 558.2,271.8 550.1,288" class="c8"/><polyline points="526.9,284.6 550.1,284.6 558.2,268.4" class="c13"/>
<line x1="550.1" x2="550.1" y1="280.1" y2="288" class="c14"/><polygon points="526.9,280.1 537,280.1 545,264 535,264" class="c7"/><polygon points="537,280.1 550.1,280.1 558.2,264 545,264" class="c9"/><polygon points="526.9,280.1 550.1,280.1 558.2,264 535,264" class="c16"/><polygon points="526.9,280.1 550.1,280.1 558.2,264 535,264" class="c8"/></g></g>
<g class="c11">
<g>
<rect x="580" y="251.6" width="23.3" height="16.4" class="c1"/><polygon points="603.2,251.6 611.3,235.4 611.3,251.8 603.2,268" class="c1"/>
<rect x="580" y="238.8" width="23.3" height="12.8" class="c3"/><polygon points="603.2,238.8 611.3,222.6 611.3,235.4 603.2,251.6" class="c3"/>
<rect x="580" y="232.6" width="23.3" height="6.2" class="c4"/><polygon points="603.2,232.6 611.3,216.4 611.3,222.6 603.2,238.8" class="c4"/>
<rect x="580" y="223.7" width="23.3" height="9" class="c5"/><polygon points="603.2,223.7 611.3,207.5 611.3,216.4 603.2,232.6" class="c5"/><polygon points="603.2,223.7 611.3,207.5 611.3,251.8 603.2,268" class="c12"/><polyline points="580,251.6 603.2,251.6 611.3,235.4" class="c13"/><polyline points="580,238.8 603.2,238.8 611.3,222.6" class="c13"/><polyline points="580,232.6 603.2,232.6 611.3,216.4" class="c13"/>
<line x1="603.2" x2="603.2" y1="223.7" y2="268" class="c14"/><polygon points="580,223.7 603.2,223.7 611.3,207.5 588,207.5" class="c15"/></g>
<g>
<rect x="569.9" y="285.1" width="23.3" height="2.9" class="c7"/><polygon points="593.2,285.1 601.3,268.9 601.3,271.8 593.2,288" class="c7"/>
<rect x="569.9" y="282.4" width="23.3" height="2.7" class="c9"/><polygon points="593.2,282.4 601.3,266.3 601.3,268.9 593.2,285.1" class="c9"/><polygon points="593.2,282.4 601.3,266.3 601.3,271.8 593.2,288" class="c12"/>
<rect x="569.9" y="282.4" width="23.3" height="5.6" class="c8"/><polygon points="593.2,282.4 601.3,266.3 601.3,271.8 593.2,288" class="c8"/><polyline points="569.9,285.1 593.2,285.1 601.3,268.9" class="c13"/>
<line x1="593.2" x2="593.2" y1="282.4" y2="288" class="c14"/><polygon points="569.9,282.4 582.1,282.4 590.1,266.3 578,266.3" class="c7"/><polygon points="582.1,282.4 593.2,282.4 601.3,266.3 590.1,266.3" class="c9"/><polygon points="569.9,282.4 593.2,282.4 601.3,266.3 578,266.3" class="c16"/><polygon points="569.9,282.4 593.2,282.4 601.3,266.3 578,266.3" class="c8"/></g></g>
<text x="35.7" y="46.6" dy="0.35em" font-size="11.5" fill="var(--ink)" text-anchor="middle" font-weight="700" stroke="var(--panel)" stroke-width="4" stroke-linejoin="round" paint-order="stroke" style="font-variant-numeric: tabular-nums">최고 3,357건</text>
<g>
<text x="21.6" y="304" dy="0.35em" class="c17">11. 16.</text>
<text x="64.7" y="304" dy="0.35em" class="c17">11. 17.</text>
<text x="107.8" y="304" dy="0.35em" class="c17">11. 18.</text>
<text x="150.8" y="304" dy="0.35em" class="c17">11. 19.</text>
<text x="193.9" y="304" dy="0.35em" class="c17">11. 20.</text>
<text x="237" y="304" dy="0.35em" class="c17">11. 21.</text>
<text x="280.1" y="304" dy="0.35em" class="c17">11. 22.</text>
<text x="323.1" y="304" dy="0.35em" class="c17">11. 23.</text>
<text x="366.2" y="304" dy="0.35em" class="c17">11. 24.</text>
<text x="409.3" y="304" dy="0.35em" class="c17">11. 25.</text>
<text x="452.4" y="304" dy="0.35em" class="c17">11. 26.</text>
<text x="495.4" y="304" dy="0.35em" class="c17">11. 27.</text>
<text x="538.5" y="304" dy="0.35em" class="c17">11. 28.</text>
<text x="581.6" y="304" dy="0.35em" class="c17">11. 29.</text></g>
<g class="c11">
<line x1="21.6" x2="21.6" y1="312" y2="318" stroke="var(--muted)"/>
<text x="86.6" y="329" dy="0.35em" font-size="11" fill="var(--ink)" text-anchor="middle" font-weight="700" stroke="var(--panel)" stroke-width="4" stroke-linejoin="round" paint-order="stroke" style="font-variant-numeric: tabular-nums">앞줄 최고 11. 16. · 488건 (14.5%)</text></g></svg></div></div>
<p style="margin: 0px; font-size: 12px; color: var(--muted); line-height: 1.4">출처: 가상 데이터</p>
<footer style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; margin-top: 2px"><span style="font-size: 17px; font-weight: 800; color: var(--ink); letter-spacing: -0.3px; line-height: 1.3">월요일인 11월 16일 문의가 3,357건으로 가장 많고 2주 미해결률은 5.9%임</span></footer></section>
</body>
</html>
`````

## 내 데이터

