# 퍼널 차트 프롬프트

아래 차트와 같은 모양으로 내 데이터를 그려 줘. 필요한 것은 이 글에 모두 있으니 다른 파일이나 URL을 찾지 않는다.

- 쓰임: 단계별 이탈 규모를 전환율과 함께 보여 주는 차트
- 잘 맞는 경우: 채용, 구매처럼 단계가 차례로 이어지는 과정의 병목을 찾을 때 잘 맞습니다.
- 맞지 않는 경우: 단계에 순서가 없거나 다음 단계 값이 늘어날 때는 맞지 않습니다.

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
  "type": "funnel",
  "data": [
    {"단계":"지원","인원":2400},
    {"단계":"서류 합격","인원":620},
    {"단계":"1차 면접","인원":310},
    {"단계":"과제 통과","인원":128},
    {"단계":"최종 합격","인원":46},
    {"단계":"입사","인원":38}
  ],
  "encoding": {"label":"단계","value":"인원"},
  "options": {"locale":"ko-KR","highlight":"서류 합격","unit":"명"},
  "card": {
    "title": "하반기 공채 단계별 인원",
    "subtitle": "2026년 하반기 신입 공채(명)",
    "takeaway": "서류 심사가 통과율 25.8%로 단계 가운데 가장 큰 병목임",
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
<title>하반기 공채 단계별 인원</title>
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
.c1 { fill: var(--muted); font-size: 10.5px; font-weight: 400; text-anchor: end; font-variant-numeric: tabular-nums }
.c2 { opacity: 1 }
.c3 { fill: var(--neutral); opacity: 0.55 }
.c4 { fill: var(--neutral); opacity: 1 }
.c5 { fill: var(--ink); font-size: 11.5px; font-weight: 600; text-anchor: end; font-variant-numeric: tabular-nums }
.c6 { fill: var(--muted); font-size: 12px; font-weight: 500; text-anchor: end; font-variant-numeric: tabular-nums }
</style>
</head>
<body>
<section style="background: var(--panel); color: var(--ink); border: 1px solid var(--line); border-radius: var(--radius); padding: 20px 20px 16px; display: flex; flex-direction: column; gap: 12px; box-sizing: border-box; font-family: var(--font); word-break: keep-all; text-wrap: balance" class="card">
<header style="display: flex; flex-direction: column; gap: 6px">
<div style="display: flex; align-items: center; gap: 10px"><h3 style="margin: 0px; font-size: 22px; font-weight: 800; color: var(--ink); letter-spacing: -0.5px; line-height: 1.3; flex: 1 1 0%; overflow: hidden; text-overflow: ellipsis">하반기 공채 단계별 인원</h3></div>
<div style="display: flex; align-items: center; justify-content: space-between; gap: 4px 12px; flex-wrap: wrap; min-height: 18px"><span style="font-size: 12.5px; color: var(--muted); line-height: 1.4">2026년 하반기 신입 공채(명)</span></div></header>
<div style="flex: 1 1 0%; display: flex; flex-direction: column; justify-content: center">
<div aria-label="하반기 공채 단계별 인원" style="width: 100%; font-family: var(--font); color: var(--ink)">
<svg viewBox="0 0 678 340" width="100%" preserveAspectRatio="xMidYMid meet" style="font-family: inherit">
<text x="676" y="8" dy="0.35em" class="c1">전 단계 대비</text>
<g class="c2">
<path d="M68,57.3C68,71 274.2,71 274.2,84.7L417.8,84.7C417.8,71 624,71 624,57.3Z" class="c3"/>
<path d="M75,30.7H617A7,7 0 0 1 624,37.7V51.3A7,7 0 0 1 617,58.3H75A7,7 0 0 1 68,51.3V37.7A7,7 0 0 1 75,30.7Z" class="c4"/>
<g class="c2">
<text x="62" y="38.5" dy="0.35em" class="c5">지원</text>
<text x="62" y="52.5" dy="0.35em" class="c1">2,400명</text></g></g>
<g class="c2">
<path d="M274.2,110.3C274.2,124 310.1,124 310.1,137.7L381.9,137.7C381.9,124 417.8,124 417.8,110.3Z" class="c3"/>
<path d="M281.2,83.7H410.8A7,7 0 0 1 417.8,90.7V104.3A7,7 0 0 1 410.8,111.3H281.2A7,7 0 0 1 274.2,104.3V90.7A7,7 0 0 1 281.2,83.7Z" fill="var(--accent)" opacity="1"/>
<g class="c2">
<text x="62" y="91.5" dy="0.35em" font-size="11.5" fill="var(--ink)" text-anchor="end" font-weight="800" style="font-variant-numeric: tabular-nums">서류 합격</text>
<text x="62" y="105.5" dy="0.35em" class="c1">620명</text>
<text x="676" y="71" dy="0.35em" font-size="12" fill="var(--ink)" text-anchor="end" font-weight="800" style="font-variant-numeric: tabular-nums">26%</text></g></g>
<g class="c2">
<path d="M310.1,163.3C310.1,177 331.2,177 331.2,190.7L360.8,190.7C360.8,177 381.9,177 381.9,163.3Z" class="c3"/>
<path d="M317.1,136.7H374.9A7,7 0 0 1 381.9,143.7V157.3A7,7 0 0 1 374.9,164.3H317.1A7,7 0 0 1 310.1,157.3V143.7A7,7 0 0 1 317.1,136.7Z" class="c4"/>
<g class="c2">
<text x="62" y="144.5" dy="0.35em" class="c5">1차 면접</text>
<text x="62" y="158.5" dy="0.35em" class="c1">310명</text>
<text x="676" y="124" dy="0.35em" class="c6">50%</text></g></g>
<g class="c2">
<path d="M331.2,216.3C331.2,230 340.7,230 340.7,243.7L351.3,243.7C351.3,230 360.8,230 360.8,216.3Z" class="c3"/>
<path d="M338.2,189.7H353.8A7,7 0 0 1 360.8,196.7V210.3A7,7 0 0 1 353.8,217.3H338.2A7,7 0 0 1 331.2,210.3V196.7A7,7 0 0 1 338.2,189.7Z" class="c4"/>
<g class="c2">
<text x="62" y="197.5" dy="0.35em" class="c5">과제 통과</text>
<text x="62" y="211.5" dy="0.35em" class="c1">128명</text>
<text x="676" y="177" dy="0.35em" class="c6">41%</text></g></g>
<g class="c2">
<path d="M340.7,269.3C340.7,283 341,283 341,296.7L351,296.7C351,283 351.3,283 351.3,269.3Z" class="c3"/>
<path d="M346,242.7H346A5.3,5.3 0 0 1 351.3,248.1V264.9A5.3,5.3 0 0 1 346,270.3H346A5.3,5.3 0 0 1 340.7,264.9V248.1A5.3,5.3 0 0 1 346,242.7Z" class="c4"/>
<g class="c2">
<text x="62" y="250.5" dy="0.35em" class="c5">최종 합격</text>
<text x="62" y="264.5" dy="0.35em" class="c1">46명</text>
<text x="676" y="230" dy="0.35em" class="c6">36%</text></g></g>
<g class="c2">
<path d="M346,295.7H346A5,5 0 0 1 351,300.7V318.3A5,5 0 0 1 346,323.3H346A5,5 0 0 1 341,318.3V300.7A5,5 0 0 1 346,295.7Z" class="c4"/>
<g class="c2">
<text x="62" y="303.5" dy="0.35em" class="c5">입사</text>
<text x="62" y="317.5" dy="0.35em" class="c1">38명</text>
<text x="676" y="283" dy="0.35em" class="c6">83%</text></g></g></svg></div></div>
<p style="margin: 0px; font-size: 12px; color: var(--muted); line-height: 1.4">출처: 가상 데이터</p>
<footer style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; margin-top: 2px"><span style="font-size: 17px; font-weight: 800; color: var(--ink); letter-spacing: -0.3px; line-height: 1.3">서류 심사가 통과율 25.8%로 단계 가운데 가장 큰 병목임</span></footer></section>
</body>
</html>
`````

## 내 데이터

