# 캘린더 히트맵 프롬프트

아래 차트와 같은 모양으로 내 데이터를 그려 줘. 필요한 것은 이 글에 모두 있으니 다른 파일이나 URL을 찾지 않는다.

- 쓰임: 일별 수치를 달력 격자 위 색 농도로 표현한 차트
- 잘 맞는 경우: 출고, 주문처럼 하루 단위 활동의 요일 리듬과 특이일을 찾을 때 잘 맞습니다.
- 맞지 않는 경우: 기간이 한 달보다 짧을 때는 맞지 않습니다.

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
  "type": "calendar",
  "data": [
    {"일자":"2026-08-01","출고":499},
    {"일자":"2026-08-02","출고":210},
    {"일자":"2026-08-03","출고":1659},
    {"일자":"2026-08-04","출고":1615},
    {"일자":"2026-08-05","출고":1414},
    {"일자":"2026-08-06","출고":1313},
    {"일자":"2026-08-07","출고":1412},
    {"일자":"2026-08-08","출고":533},
    {"일자":"2026-08-09","출고":204},
    {"일자":"2026-08-10","출고":1561},
    {"일자":"2026-08-11","출고":1462},
    {"일자":"2026-08-12","출고":1516},
    {"일자":"2026-08-13","출고":1477},
    {"일자":"2026-08-14","출고":1337},
    {"일자":"2026-08-15","출고":487},
    {"일자":"2026-08-16","출고":216},
    {"일자":"2026-08-17","출고":1691},
    {"일자":"2026-08-18","출고":1491},
    {"일자":"2026-08-19","출고":1742},
    {"일자":"2026-08-20","출고":1463},
    {"일자":"2026-08-21","출고":1248},
    {"일자":"2026-08-22","출고":475},
    {"일자":"2026-08-23","출고":220},
    {"일자":"2026-08-24","출고":1635},
    {"일자":"2026-08-25","출고":1603},
    {"일자":"2026-08-26","출고":1363},
    {"일자":"2026-08-27","출고":1297},
    {"일자":"2026-08-28","출고":1492},
    {"일자":"2026-08-29","출고":446},
    {"일자":"2026-08-30","출고":203},
    {"일자":"2026-08-31","출고":1887},
    {"일자":"2026-09-01","출고":1417},
    {"일자":"2026-09-02","출고":1544},
    {"일자":"2026-09-03","출고":1373},
    {"일자":"2026-09-04","출고":1448},
    {"일자":"2026-09-05","출고":501},
    {"일자":"2026-09-06","출고":214},
    {"일자":"2026-09-07","출고":1703},
    {"일자":"2026-09-08","출고":1491},
    {"일자":"2026-09-09","출고":1614},
    {"일자":"2026-09-10","출고":1502},
    {"일자":"2026-09-11","출고":1458},
    {"일자":"2026-09-12","출고":543},
    {"일자":"2026-09-13","출고":221},
    {"일자":"2026-09-14","출고":1641},
    {"일자":"2026-09-15","출고":1472},
    {"일자":"2026-09-16","출고":1478},
    {"일자":"2026-09-17","출고":1587},
    {"일자":"2026-09-18","출고":1448},
    {"일자":"2026-09-19","출고":447},
    {"일자":"2026-09-20","출고":233},
    {"일자":"2026-09-21","출고":1525},
    {"일자":"2026-09-22","출고":1592},
    {"일자":"2026-09-23","출고":1550},
    {"일자":"2026-09-24","출고":222},
    {"일자":"2026-09-25","출고":210},
    {"일자":"2026-09-26","출고":70},
    {"일자":"2026-09-27","출고":200},
    {"일자":"2026-09-28","출고":1626},
    {"일자":"2026-09-29","출고":1380},
    {"일자":"2026-09-30","출고":1574},
    {"일자":"2026-10-01","출고":1487},
    {"일자":"2026-10-02","출고":1520},
    {"일자":"2026-10-03","출고":531},
    {"일자":"2026-10-04","출고":215},
    {"일자":"2026-10-05","출고":1716},
    {"일자":"2026-10-06","출고":1659},
    {"일자":"2026-10-07","출고":1649},
    {"일자":"2026-10-08","출고":1623},
    {"일자":"2026-10-09","출고":1574},
    {"일자":"2026-10-10","출고":516},
    {"일자":"2026-10-11","출고":218},
    {"일자":"2026-10-12","출고":1755},
    {"일자":"2026-10-13","출고":1558},
    {"일자":"2026-10-14","출고":1574},
    {"일자":"2026-10-15","출고":1542},
    {"일자":"2026-10-16","출고":1462},
    {"일자":"2026-10-17","출고":519},
    {"일자":"2026-10-18","출고":222},
    {"일자":"2026-10-19","출고":1794},
    {"일자":"2026-10-20","출고":1390},
    {"일자":"2026-10-21","출고":1680},
    {"일자":"2026-10-22","출고":1569},
    {"일자":"2026-10-23","출고":1594},
    {"일자":"2026-10-24","출고":573},
    {"일자":"2026-10-25","출고":240},
    {"일자":"2026-10-26","출고":1428},
    {"일자":"2026-10-27","출고":1749},
    {"일자":"2026-10-28","출고":1543},
    {"일자":"2026-10-29","출고":1625},
    {"일자":"2026-10-30","출고":1300},
    {"일자":"2026-10-31","출고":492},
    {"일자":"2026-11-01","출고":227},
    {"일자":"2026-11-02","출고":1580},
    {"일자":"2026-11-03","출고":1850},
    {"일자":"2026-11-04","출고":1629},
    {"일자":"2026-11-05","출고":1656},
    {"일자":"2026-11-06","출고":1426},
    {"일자":"2026-11-07","출고":523},
    {"일자":"2026-11-08","출고":198},
    {"일자":"2026-11-09","출고":1604},
    {"일자":"2026-11-10","출고":1448},
    {"일자":"2026-11-11","출고":3960},
    {"일자":"2026-11-12","출고":1414},
    {"일자":"2026-11-13","출고":1379},
    {"일자":"2026-11-14","출고":496},
    {"일자":"2026-11-15","출고":223},
    {"일자":"2026-11-16","출고":1790},
    {"일자":"2026-11-17","출고":1709},
    {"일자":"2026-11-18","출고":1771},
    {"일자":"2026-11-19","출고":1513},
    {"일자":"2026-11-20","출고":1379},
    {"일자":"2026-11-21","출고":530},
    {"일자":"2026-11-22","출고":221},
    {"일자":"2026-11-23","출고":2059},
    {"일자":"2026-11-24","출고":1682},
    {"일자":"2026-11-25","출고":1614},
    {"일자":"2026-11-26","출고":1563},
    {"일자":"2026-11-27","출고":1493},
    {"일자":"2026-11-28","출고":563},
    {"일자":"2026-11-29","출고":247},
    {"일자":"2026-11-30","출고":1840}
  ],
  "encoding": {"date":"일자","value":"출고"},
  "options": {"locale":"ko-KR","highlight":"2026-11-11","unit":"건"},
  "card": {
    "title": "일별 출고 건수",
    "subtitle": "2026년 8~11월 하루 출고(건)",
    "takeaway": "할인 행사일인 11월 11일 출고는 3,960건으로 평일 평균의 2.6배에 달함",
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
<title>일별 출고 건수</title>
<style>
:root {
  --panel: #FFFAEF;
  --ink: #3A2516;
  --muted: #73593F;
  --accent: #CF331F;
  --line: #E8DCC2;
  --font: "Pretendard Variable", Pretendard, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", system-ui, -apple-system, sans-serif;
  --radius: 4px;
}
body { margin: 0; padding: 24px; background: #fff; }
svg { display: block; overflow: visible; }
.card { max-width: 720px; margin: 0 auto; }
.c1 { fill: var(--muted); font-size: 10px; font-weight: 400; text-anchor: start; font-variant-numeric: tabular-nums }
.c2 { fill: var(--muted); font-size: 9.5px; font-weight: 400; text-anchor: end; font-variant-numeric: tabular-nums }
.c3 { fill: var(--accent); stroke: none; stroke-width: 1.2; opacity: 0.41 }
.c4 { fill: var(--accent); stroke: none; stroke-width: 1.2; opacity: 0.28 }
.c5 { fill: var(--accent); stroke: none; stroke-width: 1.2; opacity: 0.94 }
.c6 { fill: var(--accent); stroke: none; stroke-width: 1.2; opacity: 0.92 }
.c7 { fill: var(--accent); stroke: none; stroke-width: 1.2; opacity: 0.83 }
.c8 { fill: var(--accent); stroke: none; stroke-width: 1.2; opacity: 0.42 }
.c9 { fill: var(--accent); stroke: none; stroke-width: 1.2; opacity: 0.27 }
.c10 { fill: var(--accent); stroke: none; stroke-width: 1.2; opacity: 0.9 }
.c11 { fill: var(--accent); stroke: none; stroke-width: 1.2; opacity: 0.85 }
.c12 { fill: var(--accent); stroke: none; stroke-width: 1.2; opacity: 0.87 }
.c13 { fill: var(--accent); stroke: none; stroke-width: 1.2; opacity: 0.86 }
.c14 { fill: var(--accent); stroke: none; stroke-width: 1.2; opacity: 0.95 }
.c15 { fill: var(--accent); stroke: none; stroke-width: 1.2; opacity: 0.98 }
.c16 { fill: var(--accent); stroke: none; stroke-width: 1.2; opacity: 0.93 }
.c17 { fill: var(--accent); stroke: none; stroke-width: 1.2; opacity: 0.91 }
.c18 { fill: var(--accent); stroke: none; stroke-width: 1.2; opacity: 1 }
.c19 { fill: var(--accent); stroke: none; stroke-width: 1.2; opacity: 0.89 }
.c20 { fill: var(--accent); stroke: none; stroke-width: 1.2; opacity: 0.81 }
.c21 { fill: var(--accent); stroke: none; stroke-width: 1.2; opacity: 0.84 }
.c22 { fill: var(--accent); stroke: none; stroke-width: 1.2; opacity: 0.29 }
</style>
</head>
<body>
<section style="background: var(--panel); color: var(--ink); border: 1px solid var(--line); border-radius: var(--radius); padding: 20px 20px 16px; display: flex; flex-direction: column; gap: 12px; box-sizing: border-box; font-family: var(--font); word-break: keep-all; text-wrap: balance" class="card">
<header style="display: flex; flex-direction: column; gap: 6px">
<div style="display: flex; align-items: center; gap: 10px"><h3 style="margin: 0px; font-size: 22px; font-weight: 800; color: var(--ink); letter-spacing: -0.5px; line-height: 1.3; flex: 1 1 0%; overflow: hidden; text-overflow: ellipsis">일별 출고 건수</h3></div>
<div style="display: flex; align-items: center; justify-content: space-between; gap: 4px 12px; flex-wrap: wrap; min-height: 18px"><span style="font-size: 12.5px; color: var(--muted); line-height: 1.4">2026년 8~11월 하루 출고(건)</span></div></header>
<div style="flex: 1 1 0%; display: flex; flex-direction: column; justify-content: center">
<div aria-label="일별 출고 건수" style="width: 100%; font-family: var(--font); color: var(--ink)">
<svg viewBox="0 0 678 340" width="100%" preserveAspectRatio="xMidYMid meet" style="font-family: inherit">
<g>
<text x="23" y="7" dy="0.35em" class="c1">8월</text>
<text x="195.1" y="7" dy="0.35em" class="c1">9월</text>
<text x="332.8" y="7" dy="0.35em" class="c1">10월</text>
<text x="504.9" y="7" dy="0.35em" class="c1">11월</text>
<text x="17" y="66.4" dy="0.35em" class="c2">월</text>
<text x="17" y="135.2" dy="0.35em" class="c2">수</text>
<text x="17" y="204.1" dy="0.35em" class="c2">금</text></g>
<g>
<g>
<rect x="23" y="222.5" width="31.9" height="31.9" rx="2.5" class="c3"/></g>
<g>
<rect x="57.4" y="16" width="31.9" height="31.9" rx="2.5" class="c4"/>
<rect x="57.4" y="50.4" width="31.9" height="31.9" rx="2.5" class="c5"/>
<rect x="57.4" y="84.8" width="31.9" height="31.9" rx="2.5" class="c6"/>
<rect x="57.4" y="119.3" width="31.9" height="31.9" rx="2.5" class="c7"/>
<rect x="57.4" y="153.7" width="31.9" height="31.9" rx="2.5" fill="var(--accent)" opacity="0.78" stroke="none" stroke-width="1.2"/>
<rect x="57.4" y="188.1" width="31.9" height="31.9" rx="2.5" class="c7"/>
<rect x="57.4" y="222.5" width="31.9" height="31.9" rx="2.5" class="c8"/></g>
<g>
<rect x="91.8" y="16" width="31.9" height="31.9" rx="2.5" class="c9"/>
<rect x="91.8" y="50.4" width="31.9" height="31.9" rx="2.5" class="c10"/>
<rect x="91.8" y="84.8" width="31.9" height="31.9" rx="2.5" class="c11"/>
<rect x="91.8" y="119.3" width="31.9" height="31.9" rx="2.5" class="c12"/>
<rect x="91.8" y="153.7" width="31.9" height="31.9" rx="2.5" class="c13"/>
<rect x="91.8" y="188.1" width="31.9" height="31.9" rx="2.5" fill="var(--accent)" opacity="0.79" stroke="none" stroke-width="1.2"/>
<rect x="91.8" y="222.5" width="31.9" height="31.9" rx="2.5" fill="var(--accent)" opacity="0.4" stroke="none" stroke-width="1.2"/></g>
<g>
<rect x="126.3" y="16" width="31.9" height="31.9" rx="2.5" class="c4"/>
<rect x="126.3" y="50.4" width="31.9" height="31.9" rx="2.5" class="c14"/>
<rect x="126.3" y="84.8" width="31.9" height="31.9" rx="2.5" class="c13"/>
<rect x="126.3" y="119.3" width="31.9" height="31.9" rx="2.5" class="c15"/>
<rect x="126.3" y="153.7" width="31.9" height="31.9" rx="2.5" class="c11"/>
<rect x="126.3" y="188.1" width="31.9" height="31.9" rx="2.5" fill="var(--accent)" opacity="0.75" stroke="none" stroke-width="1.2"/>
<rect x="126.3" y="222.5" width="31.9" height="31.9" rx="2.5" fill="var(--accent)" opacity="0.4" stroke="none" stroke-width="1.2"/></g>
<g>
<rect x="160.7" y="16" width="31.9" height="31.9" rx="2.5" class="c4"/>
<rect x="160.7" y="50.4" width="31.9" height="31.9" rx="2.5" class="c16"/>
<rect x="160.7" y="84.8" width="31.9" height="31.9" rx="2.5" class="c17"/>
<rect x="160.7" y="119.3" width="31.9" height="31.9" rx="2.5" fill="var(--accent)" opacity="0.8" stroke="none" stroke-width="1.2"/>
<rect x="160.7" y="153.7" width="31.9" height="31.9" rx="2.5" fill="var(--accent)" opacity="0.77" stroke="none" stroke-width="1.2"/>
<rect x="160.7" y="188.1" width="31.9" height="31.9" rx="2.5" class="c13"/>
<rect x="160.7" y="222.5" width="31.9" height="31.9" rx="2.5" fill="var(--accent)" opacity="0.38" stroke="none" stroke-width="1.2"/></g>
<g>
<rect x="195.1" y="16" width="31.9" height="31.9" rx="2.5" class="c9"/>
<rect x="195.1" y="50.4" width="31.9" height="31.9" rx="2.5" class="c18"/>
<rect x="195.1" y="84.8" width="31.9" height="31.9" rx="2.5" class="c7"/>
<rect x="195.1" y="119.3" width="31.9" height="31.9" rx="2.5" class="c19"/>
<rect x="195.1" y="153.7" width="31.9" height="31.9" rx="2.5" class="c20"/>
<rect x="195.1" y="188.1" width="31.9" height="31.9" rx="2.5" class="c21"/>
<rect x="195.1" y="222.5" width="31.9" height="31.9" rx="2.5" class="c3"/></g>
<g>
<rect x="229.5" y="16" width="31.9" height="31.9" rx="2.5" class="c4"/>
<rect x="229.5" y="50.4" width="31.9" height="31.9" rx="2.5" fill="var(--accent)" opacity="0.96" stroke="none" stroke-width="1.2"/>
<rect x="229.5" y="84.8" width="31.9" height="31.9" rx="2.5" class="c13"/>
<rect x="229.5" y="119.3" width="31.9" height="31.9" rx="2.5" class="c6"/>
<rect x="229.5" y="153.7" width="31.9" height="31.9" rx="2.5" class="c12"/>
<rect x="229.5" y="188.1" width="31.9" height="31.9" rx="2.5" class="c11"/>
<rect x="229.5" y="222.5" width="31.9" height="31.9" rx="2.5" fill="var(--accent)" opacity="0.43" stroke="none" stroke-width="1.2"/></g>
<g>
<rect x="263.9" y="16" width="31.9" height="31.9" rx="2.5" class="c4"/>
<rect x="263.9" y="50.4" width="31.9" height="31.9" rx="2.5" class="c16"/>
<rect x="263.9" y="84.8" width="31.9" height="31.9" rx="2.5" class="c11"/>
<rect x="263.9" y="119.3" width="31.9" height="31.9" rx="2.5" class="c13"/>
<rect x="263.9" y="153.7" width="31.9" height="31.9" rx="2.5" class="c17"/>
<rect x="263.9" y="188.1" width="31.9" height="31.9" rx="2.5" class="c21"/>
<rect x="263.9" y="222.5" width="31.9" height="31.9" rx="2.5" fill="var(--accent)" opacity="0.38" stroke="none" stroke-width="1.2"/></g>
<g>
<rect x="298.4" y="16" width="31.9" height="31.9" rx="2.5" class="c22"/>
<rect x="298.4" y="50.4" width="31.9" height="31.9" rx="2.5" fill="var(--accent)" opacity="0.88" stroke="none" stroke-width="1.2"/>
<rect x="298.4" y="84.8" width="31.9" height="31.9" rx="2.5" class="c17"/>
<rect x="298.4" y="119.3" width="31.9" height="31.9" rx="2.5" class="c19"/>
<rect x="298.4" y="153.7" width="31.9" height="31.9" rx="2.5" class="c4"/>
<rect x="298.4" y="188.1" width="31.9" height="31.9" rx="2.5" class="c4"/>
<rect x="298.4" y="222.5" width="31.9" height="31.9" rx="2.5" fill="var(--accent)" opacity="0.21" stroke="none" stroke-width="1.2"/></g>
<g>
<rect x="332.8" y="16" width="31.9" height="31.9" rx="2.5" class="c9"/>
<rect x="332.8" y="50.4" width="31.9" height="31.9" rx="2.5" class="c6"/>
<rect x="332.8" y="84.8" width="31.9" height="31.9" rx="2.5" class="c20"/>
<rect x="332.8" y="119.3" width="31.9" height="31.9" rx="2.5" class="c10"/>
<rect x="332.8" y="153.7" width="31.9" height="31.9" rx="2.5" class="c13"/>
<rect x="332.8" y="188.1" width="31.9" height="31.9" rx="2.5" fill="var(--accent)" opacity="0.88" stroke="none" stroke-width="1.2"/>
<rect x="332.8" y="222.5" width="31.9" height="31.9" rx="2.5" class="c8"/></g>
<g>
<rect x="367.2" y="16" width="31.9" height="31.9" rx="2.5" class="c4"/>
<rect x="367.2" y="50.4" width="31.9" height="31.9" rx="2.5" fill="var(--accent)" opacity="0.97" stroke="none" stroke-width="1.2"/>
<rect x="367.2" y="84.8" width="31.9" height="31.9" rx="2.5" class="c5"/>
<rect x="367.2" y="119.3" width="31.9" height="31.9" rx="2.5" class="c5"/>
<rect x="367.2" y="153.7" width="31.9" height="31.9" rx="2.5" class="c6"/>
<rect x="367.2" y="188.1" width="31.9" height="31.9" rx="2.5" class="c10"/>
<rect x="367.2" y="222.5" width="31.9" height="31.9" rx="2.5" class="c8"/></g>
<g>
<rect x="401.6" y="16" width="31.9" height="31.9" rx="2.5" class="c4"/>
<rect x="401.6" y="50.4" width="31.9" height="31.9" rx="2.5" class="c15"/>
<rect x="401.6" y="84.8" width="31.9" height="31.9" rx="2.5" class="c19"/>
<rect x="401.6" y="119.3" width="31.9" height="31.9" rx="2.5" class="c10"/>
<rect x="401.6" y="153.7" width="31.9" height="31.9" rx="2.5" class="c19"/>
<rect x="401.6" y="188.1" width="31.9" height="31.9" rx="2.5" class="c11"/>
<rect x="401.6" y="222.5" width="31.9" height="31.9" rx="2.5" class="c8"/></g>
<g>
<rect x="436.1" y="16" width="31.9" height="31.9" rx="2.5" class="c4"/>
<rect x="436.1" y="50.4" width="31.9" height="31.9" rx="2.5" class="c18"/>
<rect x="436.1" y="84.8" width="31.9" height="31.9" rx="2.5" fill="var(--accent)" opacity="0.82" stroke="none" stroke-width="1.2"/>
<rect x="436.1" y="119.3" width="31.9" height="31.9" rx="2.5" class="c14"/>
<rect x="436.1" y="153.7" width="31.9" height="31.9" rx="2.5" class="c10"/>
<rect x="436.1" y="188.1" width="31.9" height="31.9" rx="2.5" class="c17"/>
<rect x="436.1" y="222.5" width="31.9" height="31.9" rx="2.5" fill="var(--accent)" opacity="0.44" stroke="none" stroke-width="1.2"/></g>
<g>
<rect x="470.5" y="16" width="31.9" height="31.9" rx="2.5" class="c22"/>
<rect x="470.5" y="50.4" width="31.9" height="31.9" rx="2.5" class="c7"/>
<rect x="470.5" y="84.8" width="31.9" height="31.9" rx="2.5" class="c15"/>
<rect x="470.5" y="119.3" width="31.9" height="31.9" rx="2.5" class="c19"/>
<rect x="470.5" y="153.7" width="31.9" height="31.9" rx="2.5" class="c6"/>
<rect x="470.5" y="188.1" width="31.9" height="31.9" rx="2.5" fill="var(--accent)" opacity="0.78" stroke="none" stroke-width="1.2"/>
<rect x="470.5" y="222.5" width="31.9" height="31.9" rx="2.5" class="c3"/></g>
<g>
<rect x="504.9" y="16" width="31.9" height="31.9" rx="2.5" class="c4"/>
<rect x="504.9" y="50.4" width="31.9" height="31.9" rx="2.5" class="c10"/>
<rect x="504.9" y="84.8" width="31.9" height="31.9" rx="2.5" class="c18"/>
<rect x="504.9" y="119.3" width="31.9" height="31.9" rx="2.5" class="c16"/>
<rect x="504.9" y="153.7" width="31.9" height="31.9" rx="2.5" class="c5"/>
<rect x="504.9" y="188.1" width="31.9" height="31.9" rx="2.5" class="c7"/>
<rect x="504.9" y="222.5" width="31.9" height="31.9" rx="2.5" class="c8"/></g>
<g>
<rect x="539.3" y="16" width="31.9" height="31.9" rx="2.5" class="c9"/>
<rect x="539.3" y="50.4" width="31.9" height="31.9" rx="2.5" class="c17"/>
<rect x="539.3" y="84.8" width="31.9" height="31.9" rx="2.5" class="c21"/>
<rect x="539.3" y="119.3" width="31.9" height="31.9" rx="2.5" fill="var(--accent)" opacity="1" stroke="var(--ink)" stroke-width="1.2"/>
<rect x="539.3" y="153.7" width="31.9" height="31.9" rx="2.5" class="c7"/>
<rect x="539.3" y="188.1" width="31.9" height="31.9" rx="2.5" class="c20"/>
<rect x="539.3" y="222.5" width="31.9" height="31.9" rx="2.5" class="c3"/></g>
<g>
<rect x="573.7" y="16" width="31.9" height="31.9" rx="2.5" class="c4"/>
<rect x="573.7" y="50.4" width="31.9" height="31.9" rx="2.5" class="c18"/>
<rect x="573.7" y="84.8" width="31.9" height="31.9" rx="2.5" fill="var(--accent)" opacity="0.96" stroke="none" stroke-width="1.2"/>
<rect x="573.7" y="119.3" width="31.9" height="31.9" rx="2.5" fill="var(--accent)" opacity="0.99" stroke="none" stroke-width="1.2"/>
<rect x="573.7" y="153.7" width="31.9" height="31.9" rx="2.5" class="c12"/>
<rect x="573.7" y="188.1" width="31.9" height="31.9" rx="2.5" class="c20"/>
<rect x="573.7" y="222.5" width="31.9" height="31.9" rx="2.5" class="c8"/></g>
<g>
<rect x="608.2" y="16" width="31.9" height="31.9" rx="2.5" class="c4"/>
<rect x="608.2" y="50.4" width="31.9" height="31.9" rx="2.5" class="c18"/>
<rect x="608.2" y="84.8" width="31.9" height="31.9" rx="2.5" class="c14"/>
<rect x="608.2" y="119.3" width="31.9" height="31.9" rx="2.5" class="c6"/>
<rect x="608.2" y="153.7" width="31.9" height="31.9" rx="2.5" class="c10"/>
<rect x="608.2" y="188.1" width="31.9" height="31.9" rx="2.5" class="c13"/>
<rect x="608.2" y="222.5" width="31.9" height="31.9" rx="2.5" fill="var(--accent)" opacity="0.44" stroke="none" stroke-width="1.2"/></g>
<g>
<rect x="642.6" y="16" width="31.9" height="31.9" rx="2.5" class="c22"/>
<rect x="642.6" y="50.4" width="31.9" height="31.9" rx="2.5" class="c18"/></g></g></svg></div></div>
<p style="margin: 0px; font-size: 12px; color: var(--muted); line-height: 1.4">출처: 가상 데이터</p>
<footer style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; margin-top: 2px"><span style="font-size: 17px; font-weight: 800; color: var(--ink); letter-spacing: -0.3px; line-height: 1.3">할인 행사일인 11월 11일 출고는 3,960건으로 평일 평균의 2.6배에 달함</span></footer></section>
</body>
</html>
`````

## 내 데이터

