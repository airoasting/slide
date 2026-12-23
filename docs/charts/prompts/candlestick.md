# 캔들스틱 프롬프트

아래 차트와 같은 모양으로 내 데이터를 그려 줘. 필요한 것은 이 글에 모두 있으니 다른 파일이나 URL을 찾지 않는다.

- 쓰임: 기간별 시가, 고가, 저가, 종가를 캔들로 표시한 차트
- 잘 맞는 경우: 원자재 단가나 환율처럼 기간 안의 출렁임까지 봐야 할 때 잘 맞습니다.
- 맞지 않는 경우: 값이 하나뿐인 추이일 때는 맞지 않습니다. 이때는 라인 차트가 낫습니다.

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
  "type": "candlestick",
  "data": [
    {"일자":"2026-09-01","시가":353.5,"고가":355.6,"저가":351,"종가":351.2,"거래량":2711},
    {"일자":"2026-09-02","시가":350.7,"고가":353.4,"저가":345.7,"종가":349.7,"거래량":2990},
    {"일자":"2026-09-03","시가":349.9,"고가":351.5,"저가":346.1,"종가":350.3,"거래량":2370},
    {"일자":"2026-09-04","시가":349.2,"고가":349.7,"저가":347.5,"종가":349.3,"거래량":2541},
    {"일자":"2026-09-07","시가":350.5,"고가":356.8,"저가":342.6,"종가":346.3,"거래량":2234},
    {"일자":"2026-09-08","시가":345,"고가":346.1,"저가":339.6,"종가":342.4,"거래량":1903},
    {"일자":"2026-09-09","시가":341,"고가":343,"저가":335.3,"종가":336.7,"거래량":2820},
    {"일자":"2026-09-10","시가":335,"고가":338.1,"저가":329.2,"종가":332.9,"거래량":3728},
    {"일자":"2026-09-11","시가":331.2,"고가":333.2,"저가":328.5,"종가":329.6,"거래량":2563},
    {"일자":"2026-09-14","시가":329.1,"고가":329.2,"저가":325.6,"종가":327.4,"거래량":3515},
    {"일자":"2026-09-15","시가":329,"고가":331.6,"저가":324.8,"종가":327.4,"거래량":3102},
    {"일자":"2026-09-16","시가":328.1,"고가":332.1,"저가":327,"종가":329.6,"거래량":2695},
    {"일자":"2026-09-17","시가":331.6,"고가":334.3,"저가":331.4,"종가":333.9,"거래량":2510},
    {"일자":"2026-09-18","시가":333.4,"고가":339,"저가":327.5,"종가":330.3,"거래량":2236},
    {"일자":"2026-09-21","시가":331,"고가":333.3,"저가":329.8,"종가":329.9,"거래량":4146},
    {"일자":"2026-09-22","시가":327.7,"고가":329.2,"저가":325.4,"종가":326.9,"거래량":2022},
    {"일자":"2026-09-23","시가":326.4,"고가":328.8,"저가":322.1,"종가":322.3,"거래량":2599},
    {"일자":"2026-09-24","시가":321.7,"고가":324.8,"저가":320.5,"종가":321.1,"거래량":2863},
    {"일자":"2026-09-25","시가":321.5,"고가":322,"저가":318,"종가":318.2,"거래량":1937},
    {"일자":"2026-09-28","시가":318.8,"고가":319.3,"저가":317.7,"종가":318.7,"거래량":2468},
    {"일자":"2026-09-29","시가":320.7,"고가":330.3,"저가":320.2,"종가":326.7,"거래량":2576},
    {"일자":"2026-09-30","시가":327.2,"고가":336.6,"저가":325.5,"종가":335.7,"거래량":2425},
    {"일자":"2026-10-01","시가":335.7,"고가":343,"저가":333.3,"종가":341.2,"거래량":2168},
    {"일자":"2026-10-02","시가":341.9,"고가":342.2,"저가":340.5,"종가":342,"거래량":3697},
    {"일자":"2026-10-05","시가":343.1,"고가":346.2,"저가":342.9,"종가":344.7,"거래량":2954},
    {"일자":"2026-10-06","시가":344.7,"고가":345.6,"저가":340.6,"종가":342.9,"거래량":2388},
    {"일자":"2026-10-07","시가":341.7,"고가":342,"저가":340.6,"종가":341.4,"거래량":2130},
    {"일자":"2026-10-08","시가":343.6,"고가":348.9,"저가":343.6,"종가":346.8,"거래량":2021},
    {"일자":"2026-10-09","시가":347.1,"고가":350.2,"저가":343,"종가":348,"거래량":2094},
    {"일자":"2026-10-12","시가":347.9,"고가":348.4,"저가":344.6,"종가":345.7,"거래량":1812},
    {"일자":"2026-10-13","시가":345.6,"고가":346.3,"저가":344.6,"종가":345.7,"거래량":1925},
    {"일자":"2026-10-14","시가":346.3,"고가":353.9,"저가":346.3,"종가":348.6,"거래량":2152},
    {"일자":"2026-10-15","시가":348.4,"고가":350.2,"저가":345.7,"종가":346.2,"거래량":2141},
    {"일자":"2026-10-16","시가":345.3,"고가":345.4,"저가":343.3,"종가":344.4,"거래량":1864},
    {"일자":"2026-10-19","시가":345.6,"고가":353.4,"저가":345.1,"종가":351.9,"거래량":1984},
    {"일자":"2026-10-20","시가":352,"고가":356.2,"저가":350.4,"종가":355.7,"거래량":1850},
    {"일자":"2026-10-21","시가":357.4,"고가":358.5,"저가":354.4,"종가":356.9,"거래량":3252},
    {"일자":"2026-10-22","시가":357.2,"고가":358.6,"저가":354.9,"종가":357.5,"거래량":1990},
    {"일자":"2026-10-23","시가":356.5,"고가":363,"저가":353.6,"종가":360.4,"거래량":1822},
    {"일자":"2026-10-26","시가":359.4,"고가":360.8,"저가":354,"종가":357.3,"거래량":2914}
  ],
  "encoding": {"x":"일자","open":"시가","high":"고가","low":"저가","close":"종가","volume":"거래량"},
  "options": {"locale":"ko-KR","ma":[5,20],"unit":"만 원","highlight":"2026-10-23"},
  "card": {
    "title": "알루미늄 구매 단가",
    "subtitle": "9~10월 거래일별 톤당 단가(만 원)",
    "takeaway": "종가가 9월 25일 저점 318.2만 원에서 12.3% 반등해 357.3만 원으로 마감함",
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
<title>알루미늄 구매 단가</title>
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
.c1 { display: inline-flex; align-items: center; gap: 6px; font-size: 11.5px; color: var(--muted); line-height: 1.3 }
.c2 { stroke: var(--line); stroke-width: 1; opacity: 1 }
.c3 { fill: var(--muted); font-size: 10.5px; font-weight: 400; text-anchor: start; font-variant-numeric: tabular-nums }
.c4 { opacity: 1 }
.c5 { fill: var(--neutral-strong); opacity: 0.32 }
.c6 { stroke: var(--neutral-strong); stroke-width: 1 }
.c7 { fill: var(--neutral-strong) }
.c8 { fill: var(--accent); opacity: 0.32 }
.c9 { stroke: var(--accent); stroke-width: 1 }
.c10 { fill: var(--accent) }
.c11 { fill: var(--muted); font-size: 10.5px; font-weight: 400; text-anchor: middle; font-variant-numeric: tabular-nums }
</style>
</head>
<body>
<section style="background: var(--panel); color: var(--ink); border: 1px solid var(--line); border-radius: var(--radius); padding: 20px 20px 16px; display: flex; flex-direction: column; gap: 12px; box-sizing: border-box; font-family: var(--font); word-break: keep-all; text-wrap: balance" class="card">
<header style="display: flex; flex-direction: column; gap: 6px">
<div style="display: flex; align-items: center; gap: 10px"><h3 style="margin: 0px; font-size: 22px; font-weight: 800; color: var(--ink); letter-spacing: -0.5px; line-height: 1.3; flex: 1 1 0%; overflow: hidden; text-overflow: ellipsis">알루미늄 구매 단가</h3></div>
<div style="display: flex; align-items: center; justify-content: space-between; gap: 4px 12px; flex-wrap: wrap; min-height: 18px"><span style="font-size: 12.5px; color: var(--muted); line-height: 1.4">9~10월 거래일별 톤당 단가(만 원)</span>
<ul aria-label="범례" style="display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 4px 12px; margin: 0px; padding: 0px; list-style: none">
<li class="c1"><span style="width: 9px; height: 9px; flex: 0 0 auto; border-radius: 2.5px; background: var(--accent)"></span><span>상승</span></li>
<li class="c1"><span style="width: 9px; height: 9px; flex: 0 0 auto; border-radius: 2.5px; background: var(--neutral-strong)"></span><span>하락</span></li>
<li class="c1">
<svg width="14" height="8" style="flex: 0 0 auto">
<line x1="1" x2="13" y1="4" y2="4" stroke="var(--ink)" stroke-width="2" stroke-linecap="round"/>
<circle cx="7" cy="4" r="2.2" fill="var(--ink)"/></svg><span>5일 이동평균</span></li>
<li class="c1">
<svg width="14" height="8" style="flex: 0 0 auto">
<line x1="1" x2="13" y1="4" y2="4" stroke="var(--muted)" stroke-width="2" stroke-linecap="round"/>
<circle cx="7" cy="4" r="2.2" fill="var(--muted)"/></svg><span>20일 이동평균</span></li></ul></div></header>
<div style="flex: 1 1 0%; display: flex; flex-direction: column; justify-content: center">
<div aria-label="알루미늄 구매 단가" style="width: 100%; font-family: var(--font); color: var(--ink)">
<svg viewBox="0 0 678 340" width="100%" preserveAspectRatio="xMidYMid meet" style="font-family: inherit">
<g>
<g>
<line x1="4" x2="640.3" y1="229.5" y2="229.5" shape-rendering="crispEdges" class="c2"/></g>
<g>
<line x1="4" x2="640.3" y1="181.5" y2="181.5" shape-rendering="crispEdges" class="c2"/></g>
<g>
<line x1="4" x2="640.3" y1="134.5" y2="134.5" shape-rendering="crispEdges" class="c2"/></g>
<g>
<line x1="4" x2="640.3" y1="87.5" y2="87.5" shape-rendering="crispEdges" class="c2"/></g>
<g>
<line x1="4" x2="640.3" y1="39.5" y2="39.5" shape-rendering="crispEdges" class="c2"/></g></g>
<g>
<text x="646.3" y="229.5" dy="0.35em" class="c3">320</text>
<text x="646.3" y="181.5" dy="0.35em" class="c3">330</text>
<text x="646.3" y="134.5" dy="0.35em" class="c3">340</text>
<text x="646.3" y="87.5" dy="0.35em" class="c3">350</text>
<text x="646.3" y="39.5" dy="0.35em" class="c3">360</text></g>
<line x1="4" x2="640.3" y1="318.5" y2="318.5" stroke="var(--line)"/>
<g class="c4">
<rect x="6.9" y="281.7" width="10.2" height="36.3" class="c5"/>
<line x1="12" x2="12" y1="60.1" y2="81.8" class="c6"/>
<rect x="6.9" y="70" width="10.2" height="10.9" rx="1.5" class="c7"/></g>
<g class="c4">
<rect x="22.8" y="278" width="10.2" height="40" class="c5"/>
<line x1="27.9" x2="27.9" y1="70.5" y2="106.9" class="c6"/>
<rect x="22.8" y="83.3" width="10.2" height="4.7" rx="1.5" class="c7"/></g>
<g class="c4">
<rect x="38.7" y="286.3" width="10.2" height="31.7" class="c8"/>
<line x1="43.8" x2="43.8" y1="79.5" y2="105" class="c9"/>
<rect x="38.7" y="85.2" width="10.2" height="1.9" rx="1.5" class="c10"/></g>
<g class="c4">
<rect x="54.6" y="284" width="10.2" height="34" class="c8"/>
<line x1="59.7" x2="59.7" y1="88" y2="98.4" class="c9"/>
<rect x="54.6" y="89.9" width="10.2" height="1" rx="1.5" class="c10"/></g>
<g class="c4">
<rect x="70.5" y="288.1" width="10.2" height="29.9" class="c5"/>
<line x1="75.6" x2="75.6" y1="54.4" y2="121.6" class="c6"/>
<rect x="70.5" y="84.2" width="10.2" height="19.9" rx="1.5" class="c7"/></g>
<g class="c4">
<rect x="86.4" y="292.6" width="10.2" height="25.4" class="c5"/>
<line x1="91.5" x2="91.5" y1="105" y2="135.8" class="c6"/>
<rect x="86.4" y="110.3" width="10.2" height="12.3" rx="1.5" class="c7"/></g>
<g class="c4">
<rect x="102.3" y="280.3" width="10.2" height="37.7" class="c5"/>
<line x1="107.4" x2="107.4" y1="119.7" y2="156.2" class="c6"/>
<rect x="102.3" y="129.2" width="10.2" height="20.4" rx="1.5" class="c7"/></g>
<g class="c4">
<rect x="118.2" y="268.1" width="10.2" height="49.9" class="c5"/>
<line x1="123.3" x2="123.3" y1="142.9" y2="185.1" class="c6"/>
<rect x="118.2" y="157.6" width="10.2" height="9.9" rx="1.5" class="c7"/></g>
<g class="c4">
<rect x="134.1" y="283.7" width="10.2" height="34.3" class="c5"/>
<line x1="139.2" x2="139.2" y1="166.1" y2="188.4" class="c6"/>
<rect x="134.1" y="175.6" width="10.2" height="7.6" rx="1.5" class="c7"/></g>
<g class="c4">
<rect x="150" y="271" width="10.2" height="47" class="c5"/>
<line x1="155.1" x2="155.1" y1="185.1" y2="202.1" class="c6"/>
<rect x="150" y="185.6" width="10.2" height="8.1" rx="1.5" class="c7"/></g>
<g class="c4">
<rect x="165.9" y="276.5" width="10.2" height="41.5" class="c5"/>
<line x1="171" x2="171" y1="173.7" y2="205.9" class="c6"/>
<rect x="165.9" y="186" width="10.2" height="7.6" rx="1.5" class="c7"/></g>
<g class="c4">
<rect x="181.8" y="282" width="10.2" height="36" class="c8"/>
<line x1="186.9" x2="186.9" y1="171.3" y2="195.5" class="c9"/>
<rect x="181.8" y="183.2" width="10.2" height="7.1" rx="1.5" class="c10"/></g>
<g class="c4">
<rect x="197.7" y="284.4" width="10.2" height="33.6" class="c8"/>
<line x1="202.8" x2="202.8" y1="160.9" y2="174.7" class="c9"/>
<rect x="197.7" y="162.8" width="10.2" height="10.9" rx="1.5" class="c10"/></g>
<g class="c4">
<rect x="213.7" y="288.1" width="10.2" height="29.9" class="c5"/>
<line x1="218.7" x2="218.7" y1="138.7" y2="193.1" class="c6"/>
<rect x="213.7" y="165.2" width="10.2" height="14.7" rx="1.5" class="c7"/></g>
<g class="c4">
<rect x="229.6" y="262.6" width="10.2" height="55.4" class="c5"/>
<line x1="234.7" x2="234.7" y1="165.7" y2="182.2" class="c6"/>
<rect x="229.6" y="176.6" width="10.2" height="5.2" rx="1.5" class="c7"/></g>
<g class="c4">
<rect x="245.5" y="291" width="10.2" height="27" class="c5"/>
<line x1="250.6" x2="250.6" y1="185.1" y2="203.1" class="c6"/>
<rect x="245.5" y="192.2" width="10.2" height="3.8" rx="1.5" class="c7"/></g>
<g class="c4">
<rect x="261.4" y="283.2" width="10.2" height="34.8" class="c5"/>
<line x1="266.5" x2="266.5" y1="187" y2="218.7" class="c6"/>
<rect x="261.4" y="198.3" width="10.2" height="19.4" rx="1.5" class="c7"/></g>
<g class="c4">
<rect x="277.3" y="279.7" width="10.2" height="38.3" class="c5"/>
<line x1="282.4" x2="282.4" y1="205.9" y2="226.3" class="c6"/>
<rect x="277.3" y="220.6" width="10.2" height="2.8" rx="1.5" class="c7"/></g>
<g class="c4">
<rect x="293.2" y="292.1" width="10.2" height="25.9" class="c5"/>
<line x1="298.3" x2="298.3" y1="219.2" y2="238.1" class="c6"/>
<rect x="293.2" y="221.5" width="10.2" height="15.6" rx="1.5" class="c7"/></g>
<g class="c4">
<rect x="309.1" y="285" width="10.2" height="33" class="c5"/>
<line x1="314.2" x2="314.2" y1="232" y2="239.5" class="c6"/>
<rect x="309.1" y="234.3" width="10.2" height="1" rx="1.5" class="c7"/></g>
<g class="c4">
<rect x="325" y="283.6" width="10.2" height="34.4" class="c8"/>
<line x1="330.1" x2="330.1" y1="179.9" y2="227.7" class="c9"/>
<rect x="325" y="196.9" width="10.2" height="28.4" rx="1.5" class="c10"/></g>
<g class="c4">
<rect x="340.9" y="285.6" width="10.2" height="32.4" class="c8"/>
<line x1="346" x2="346" y1="150" y2="202.6" class="c9"/>
<rect x="340.9" y="154.3" width="10.2" height="40.3" rx="1.5" class="c10"/></g>
<g class="c4">
<rect x="356.8" y="289" width="10.2" height="29" class="c8"/>
<line x1="361.9" x2="361.9" y1="119.7" y2="165.7" class="c9"/>
<rect x="356.8" y="128.3" width="10.2" height="26" rx="1.5" class="c10"/></g>
<g class="c4">
<rect x="372.7" y="268.6" width="10.2" height="49.4" class="c8"/>
<line x1="377.8" x2="377.8" y1="123.5" y2="131.6" class="c9"/>
<rect x="372.7" y="124.5" width="10.2" height="1" rx="1.5" class="c10"/></g>
<g class="c4">
<rect x="388.6" y="278.5" width="10.2" height="39.5" class="c8"/>
<line x1="393.7" x2="393.7" y1="104.6" y2="120.2" class="c9"/>
<rect x="388.6" y="111.7" width="10.2" height="7.6" rx="1.5" class="c10"/></g>
<g class="c4">
<rect x="404.5" y="286.1" width="10.2" height="31.9" class="c5"/>
<line x1="409.6" x2="409.6" y1="107.4" y2="131.1" class="c6"/>
<rect x="404.5" y="111.7" width="10.2" height="8.5" rx="1.5" class="c7"/></g>
<g class="c4">
<rect x="420.4" y="289.5" width="10.2" height="28.5" class="c5"/>
<line x1="425.5" x2="425.5" y1="124.5" y2="131.1" class="c6"/>
<rect x="420.4" y="125.9" width="10.2" height="1.4" rx="1.5" class="c7"/></g>
<g class="c4">
<rect x="436.4" y="291" width="10.2" height="27" class="c8"/>
<line x1="441.4" x2="441.4" y1="91.8" y2="116.9" class="c9"/>
<rect x="436.4" y="101.7" width="10.2" height="15.2" rx="1.5" class="c10"/></g>
<g class="c4">
<rect x="452.3" y="290" width="10.2" height="28" class="c8"/>
<line x1="457.4" x2="457.4" y1="85.6" y2="119.7" class="c9"/>
<rect x="452.3" y="96.1" width="10.2" height="4.3" rx="1.5" class="c10"/></g>
<g class="c4">
<rect x="468.2" y="293.8" width="10.2" height="24.2" class="c5"/>
<line x1="473.3" x2="473.3" y1="94.2" y2="112.2" class="c6"/>
<rect x="468.2" y="96.5" width="10.2" height="10.4" rx="1.5" class="c7"/></g>
<g class="c4">
<rect x="484.1" y="292.3" width="10.2" height="25.7" class="c8"/>
<line x1="489.2" x2="489.2" y1="104.1" y2="112.2" class="c9"/>
<rect x="484.1" y="106.9" width="10.2" height="1" rx="1.5" class="c10"/></g>
<g class="c4">
<rect x="500" y="289.2" width="10.2" height="28.8" class="c8"/>
<line x1="505.1" x2="505.1" y1="68.1" y2="104.1" class="c9"/>
<rect x="500" y="93.2" width="10.2" height="10.9" rx="1.5" class="c10"/></g>
<g class="c4">
<rect x="515.9" y="289.4" width="10.2" height="28.6" class="c5"/>
<line x1="521" x2="521" y1="85.6" y2="106.9" class="c6"/>
<rect x="515.9" y="94.2" width="10.2" height="10.4" rx="1.5" class="c7"/></g>
<g class="c4">
<rect x="531.8" y="293.1" width="10.2" height="24.9" class="c5"/>
<line x1="536.9" x2="536.9" y1="108.4" y2="118.3" class="c6"/>
<rect x="531.8" y="108.8" width="10.2" height="4.3" rx="1.5" class="c7"/></g>
<g class="c4">
<rect x="547.7" y="291.5" width="10.2" height="26.5" class="c8"/>
<line x1="552.8" x2="552.8" y1="70.5" y2="109.8" class="c9"/>
<rect x="547.7" y="77.6" width="10.2" height="29.8" rx="1.5" class="c10"/></g>
<g class="c4">
<rect x="563.6" y="293.3" width="10.2" height="24.7" class="c8"/>
<line x1="568.7" x2="568.7" y1="57.2" y2="84.7" class="c9"/>
<rect x="563.6" y="59.6" width="10.2" height="17.5" rx="1.5" class="c10"/></g>
<g class="c4">
<rect x="579.5" y="274.5" width="10.2" height="43.5" class="c5"/>
<line x1="584.6" x2="584.6" y1="46.3" y2="65.7" class="c6"/>
<rect x="579.5" y="51.5" width="10.2" height="2.4" rx="1.5" class="c7"/></g>
<g class="c4">
<rect x="595.4" y="291.4" width="10.2" height="26.6" class="c8"/>
<line x1="600.5" x2="600.5" y1="45.9" y2="63.4" class="c9"/>
<rect x="595.4" y="51.1" width="10.2" height="1.4" rx="1.5" class="c10"/></g>
<g class="c4">
<rect x="611.3" y="293.6" width="10.2" height="24.4" class="c8"/>
<line x1="616.4" x2="616.4" y1="25" y2="69.5" class="c9"/>
<rect x="611.3" y="37.3" width="10.2" height="18.5" rx="1.5" class="c10"/></g>
<g class="c4">
<rect x="627.2" y="279" width="10.2" height="39" class="c5"/>
<line x1="632.3" x2="632.3" y1="35.4" y2="67.6" class="c6"/>
<rect x="627.2" y="42.1" width="10.2" height="9.9" rx="1.5" class="c7"/></g>
<path d="M75.6,89.6L91.5,97.9L107.4,110.3L123.3,126.7L139.2,145.4L155.1,163.3L171.0,177.5L186.9,184.2L202.8,183.3L218.7,182.6L234.7,180.3L250.6,180.7L266.5,187.6L282.4,199.8L298.3,211.2L314.2,221.8L330.1,222.0L346.0,209.3L361.9,190.3L377.8,167.8L393.7,143.1L409.6,127.8L425.5,122.4L441.4,117.1L457.4,111.4L473.3,110.4L489.2,107.8L505.1,101.0L521.0,101.5L536.9,105.0L552.8,99.1L568.7,89.6L584.6,81.8L600.5,71.0L616.4,55.9L632.3,50.8" fill="none" stroke="var(--ink)" stroke-width="1.4" stroke-linejoin="round" opacity="0.9" pointer-events="none"/>
<path d="M314.2,163.7L330.1,169.5L346.0,172.9L361.9,175.0L377.8,176.7L393.7,177.1L409.6,177.0L425.5,175.9L441.4,172.6L457.4,168.2L473.3,163.9L489.2,159.6L505.1,155.1L521.0,152.2L536.9,148.8L552.8,143.6L568.7,136.8L584.6,128.6L600.5,120.0L616.4,110.0L632.3,100.9" fill="none" stroke="var(--muted)" stroke-width="1.2" stroke-linejoin="round" opacity="0.9" pointer-events="none"/>
<g class="c4">
<text x="6" y="12" dy="0.35em" font-size="10" fill="var(--ink)" text-anchor="start" font-weight="700" style="font-variant-numeric: tabular-nums">5일선 357.6</text>
<text x="70.3" y="12" dy="0.35em" font-size="10" fill="var(--muted)" text-anchor="start" font-weight="700" style="font-variant-numeric: tabular-nums">20일선 347</text></g>
<g>
<text x="75.6" y="331" dy="0.35em" class="c11">9. 7.</text>
<text x="155.1" y="331" dy="0.35em" class="c11">9. 14.</text>
<text x="234.7" y="331" dy="0.35em" class="c11">9. 21.</text>
<text x="314.2" y="331" dy="0.35em" class="c11">9. 28.</text>
<text x="393.7" y="331" dy="0.35em" class="c11">10. 5.</text>
<text x="473.3" y="331" dy="0.35em" class="c11">10. 12.</text>
<text x="552.8" y="331" dy="0.35em" class="c11">10. 19.</text></g></svg></div></div>
<p style="margin: 0px; font-size: 12px; color: var(--muted); line-height: 1.4">출처: 가상 데이터</p>
<footer style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; margin-top: 2px"><span style="font-size: 17px; font-weight: 800; color: var(--ink); letter-spacing: -0.3px; line-height: 1.3">종가가 9월 25일 저점 318.2만 원에서 12.3% 반등해 357.3만 원으로 마감함</span></footer></section>
</body>
</html>
`````

## 내 데이터

