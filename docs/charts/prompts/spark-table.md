# 지표 표 프롬프트

아래 차트와 같은 모양으로 내 데이터를 그려 줘. 필요한 것은 이 글에 모두 있으니 다른 파일이나 URL을 찾지 않는다.

- 쓰임: 지표별 추세, 최근 값, 증감, 목표를 한 행에 정리한 표
- 잘 맞는 경우: 단위가 다른 지표 여러 개의 지금 값과 방향을 한 표로 볼 때 잘 맞습니다.
- 맞지 않는 경우: 한 지표의 값 변화를 정확히 읽어야 할 때는 맞지 않습니다. 이때는 라인 차트가 낫습니다.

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
  "type": "sparkTable",
  "data": [
    {"지표":"매출","주":"2026-09-07","값":48.2,"목표":56},
    {"지표":"매출","주":"2026-09-14","값":47.8,"목표":56},
    {"지표":"매출","주":"2026-09-21","값":48.8,"목표":56},
    {"지표":"매출","주":"2026-09-28","값":49.7,"목표":56},
    {"지표":"매출","주":"2026-10-05","값":48.9,"목표":56},
    {"지표":"매출","주":"2026-10-12","값":50.7,"목표":56},
    {"지표":"매출","주":"2026-10-19","값":52.8,"목표":56},
    {"지표":"매출","주":"2026-10-26","값":52.3,"목표":56},
    {"지표":"매출","주":"2026-11-02","값":54,"목표":56},
    {"지표":"매출","주":"2026-11-09","값":54,"목표":56},
    {"지표":"매출","주":"2026-11-16","값":54.1,"목표":56},
    {"지표":"매출","주":"2026-11-23","값":55.6,"목표":56},
    {"지표":"영업이익률","주":"2026-09-07","값":7.4,"목표":9},
    {"지표":"영업이익률","주":"2026-09-14","값":7.7,"목표":9},
    {"지표":"영업이익률","주":"2026-09-21","값":7.4,"목표":9},
    {"지표":"영업이익률","주":"2026-09-28","값":8,"목표":9},
    {"지표":"영업이익률","주":"2026-10-05","값":8,"목표":9},
    {"지표":"영업이익률","주":"2026-10-12","값":7.8,"목표":9},
    {"지표":"영업이익률","주":"2026-10-19","값":8.6,"목표":9},
    {"지표":"영업이익률","주":"2026-10-26","값":8.5,"목표":9},
    {"지표":"영업이익률","주":"2026-11-02","값":8.7,"목표":9},
    {"지표":"영업이익률","주":"2026-11-09","값":8.5,"목표":9},
    {"지표":"영업이익률","주":"2026-11-16","값":8.5,"목표":9},
    {"지표":"영업이익률","주":"2026-11-23","값":8.9,"목표":9},
    {"지표":"신규 계약","주":"2026-09-07","값":31,"목표":40},
    {"지표":"신규 계약","주":"2026-09-14","값":33,"목표":40},
    {"지표":"신규 계약","주":"2026-09-21","값":34,"목표":40},
    {"지표":"신규 계약","주":"2026-09-28","값":37,"목표":40},
    {"지표":"신규 계약","주":"2026-10-05","값":38,"목표":40},
    {"지표":"신규 계약","주":"2026-10-12","값":33,"목표":40},
    {"지표":"신규 계약","주":"2026-10-19","값":33,"목표":40},
    {"지표":"신규 계약","주":"2026-10-26","값":39,"목표":40},
    {"지표":"신규 계약","주":"2026-11-02","값":41,"목표":40},
    {"지표":"신규 계약","주":"2026-11-09","값":38,"목표":40},
    {"지표":"신규 계약","주":"2026-11-16","값":41,"목표":40},
    {"지표":"신규 계약","주":"2026-11-23","값":42,"목표":40},
    {"지표":"고객 이탈률","주":"2026-09-07","값":3.8,"목표":3},
    {"지표":"고객 이탈률","주":"2026-09-14","값":3.6,"목표":3},
    {"지표":"고객 이탈률","주":"2026-09-21","값":3.6,"목표":3},
    {"지표":"고객 이탈률","주":"2026-09-28","값":3.6,"목표":3},
    {"지표":"고객 이탈률","주":"2026-10-05","값":3.3,"목표":3},
    {"지표":"고객 이탈률","주":"2026-10-12","값":3.5,"목표":3},
    {"지표":"고객 이탈률","주":"2026-10-19","값":3.5,"목표":3},
    {"지표":"고객 이탈률","주":"2026-10-26","값":3.1,"목표":3},
    {"지표":"고객 이탈률","주":"2026-11-02","값":2.9,"목표":3},
    {"지표":"고객 이탈률","주":"2026-11-09","값":3.3,"목표":3},
    {"지표":"고객 이탈률","주":"2026-11-16","값":2.9,"목표":3},
    {"지표":"고객 이탈률","주":"2026-11-23","값":2.9,"목표":3},
    {"지표":"재고 일수","주":"2026-09-07","값":41,"목표":38},
    {"지표":"재고 일수","주":"2026-09-14","값":43,"목표":38},
    {"지표":"재고 일수","주":"2026-09-21","값":42,"목표":38},
    {"지표":"재고 일수","주":"2026-09-28","값":42,"목표":38},
    {"지표":"재고 일수","주":"2026-10-05","값":46,"목표":38},
    {"지표":"재고 일수","주":"2026-10-12","값":43,"목표":38},
    {"지표":"재고 일수","주":"2026-10-19","값":47,"목표":38},
    {"지표":"재고 일수","주":"2026-10-26","값":45,"목표":38},
    {"지표":"재고 일수","주":"2026-11-02","값":48,"목표":38},
    {"지표":"재고 일수","주":"2026-11-09","값":47,"목표":38},
    {"지표":"재고 일수","주":"2026-11-16","값":49,"목표":38},
    {"지표":"재고 일수","주":"2026-11-23","값":49,"목표":38}
  ],
  "encoding": {"label":"지표","x":"주","value":"값","target":"목표"},
  "options": {
    "locale": "ko-KR",
    "highlight": "재고 일수",
    "metrics": {
      "매출": {"unit":"억 원"},
      "영업이익률": {"unit":"%"},
      "신규 계약": {"unit":"건"},
      "고객 이탈률": {"unit":"%","better":"down"},
      "재고 일수": {"unit":"일","better":"down"}
    }
  },
  "card": {
    "title": "경영 핵심 지표",
    "subtitle": "최근 12주 주간 값, 점선은 목표",
    "takeaway": "재고 일수만 12주 사이 41일에서 49일로 늘어 유일하게 악화함",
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
<title>경영 핵심 지표</title>
<style>
:root {
  --panel: #FFFAEF;
  --ink: #3A2516;
  --muted: #73593F;
  --accent: #CF331F;
  --accent-text: #B3261A;
  --line: #E8DCC2;
  --neutral-strong: #A08A6B;
  --neutral-soft: #F3EAD6;
  --font: "Pretendard Variable", Pretendard, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", system-ui, -apple-system, sans-serif;
  --radius: 4px;
}
body { margin: 0; padding: 24px; background: #fff; }
svg { display: block; overflow: visible; }
.card { max-width: 720px; margin: 0 auto; }
.c1 { fill: var(--neutral-soft) }
.c2 { stroke: var(--muted); stroke-width: 1; stroke-dasharray: 2 3 }
.c3 { fill: none; stroke: var(--neutral-strong); stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round }
.c4 { stroke: var(--line); stroke-width: 1 }
.c5 { fill: var(--ink); font-size: 12px; font-weight: 500; text-anchor: start; font-variant-numeric: tabular-nums }
.c6 { fill: var(--ink); stroke: var(--panel); stroke-width: 1.5 }
.c7 { fill: color-mix(in oklab, var(--accent) 14%, var(--panel)) }
.c8 { fill: var(--accent-text); font-size: 11px; font-weight: 700; text-anchor: middle; font-variant-numeric: tabular-nums }
.c9 { fill: var(--muted); font-size: 11.5px; font-weight: 500; text-anchor: end; font-variant-numeric: tabular-nums }
.c10 { fill: var(--ink); font-size: 12px; font-weight: 700; text-anchor: end; font-variant-numeric: tabular-nums }
.c11 { fill: var(--muted); font-size: 10.5px; font-weight: 600; text-anchor: end; font-variant-numeric: tabular-nums }
</style>
</head>
<body>
<section style="background: var(--panel); color: var(--ink); border: 1px solid var(--line); border-radius: var(--radius); padding: 20px 20px 16px; display: flex; flex-direction: column; gap: 12px; box-sizing: border-box; font-family: var(--font); word-break: keep-all; text-wrap: balance" class="card">
<header style="display: flex; flex-direction: column; gap: 6px">
<div style="display: flex; align-items: center; gap: 10px"><h3 style="margin: 0px; font-size: 22px; font-weight: 800; color: var(--ink); letter-spacing: -0.5px; line-height: 1.3; flex: 1 1 0%; overflow: hidden; text-overflow: ellipsis">경영 핵심 지표</h3></div>
<div style="display: flex; align-items: center; justify-content: space-between; gap: 4px 12px; flex-wrap: wrap; min-height: 18px"><span style="font-size: 12.5px; color: var(--muted); line-height: 1.4">최근 12주 주간 값, 점선은 목표</span></div></header>
<div style="flex: 1 1 0%; display: flex; flex-direction: column; justify-content: center">
<div aria-label="경영 핵심 지표" style="width: 100%; font-family: var(--font); color: var(--ink)">
<svg viewBox="0 0 678 340" width="100%" preserveAspectRatio="xMidYMid meet" style="font-family: inherit"><defs><clipPath>
<rect x="67.3" y="0" width="433.5" height="340"/></clipPath></defs>
<g clip-path="url(#d1)">
<g>
<path d="M73.3,49L111.5,50L149.6,47.6L187.7,45.4L225.8,47.3L264,42.9L302.1,37.8L340.3,39L378.4,34.9L416.5,34.9L454.7,34.6L492.8,31V50H73.3Z" class="c1"/>
<line x1="71.3" x2="494.8" y1="30" y2="30" class="c2"/>
<path d="M73.3,49L111.5,50L149.6,47.6L187.7,45.4L225.8,47.3L264,42.9L302.1,37.8L340.3,39L378.4,34.9L416.5,34.9L454.7,34.6L492.8,31" class="c3"/></g>
<g>
<path d="M73.3,82L111.5,78.3L149.6,82L187.7,74.5L225.8,74.5L264,77L302.1,67L340.3,68.3L378.4,65.8L416.5,68.3L454.7,68.3L492.8,63.3V82H73.3Z" class="c1"/>
<line x1="71.3" x2="494.8" y1="62" y2="62" class="c2"/>
<path d="M73.3,82L111.5,78.3L149.6,82L187.7,74.5L225.8,74.5L264,77L302.1,67L340.3,68.3L378.4,65.8L416.5,68.3L454.7,68.3L492.8,63.3" class="c3"/></g>
<g>
<path d="M73.3,114L111.5,110.4L149.6,108.5L187.7,103.1L225.8,101.3L264,110.4L302.1,110.4L340.3,99.5L378.4,95.8L416.5,101.3L454.7,95.8L492.8,94V114H73.3Z" class="c1"/>
<line x1="71.3" x2="494.8" y1="97.6" y2="97.6" class="c2"/>
<path d="M73.3,114L111.5,110.4L149.6,108.5L187.7,103.1L225.8,101.3L264,110.4L302.1,110.4L340.3,99.5L378.4,95.8L416.5,101.3L454.7,95.8L492.8,94" class="c3"/></g>
<g>
<path d="M73.3,126L111.5,130.4L149.6,130.4L187.7,130.4L225.8,137.1L264,132.7L302.1,132.7L340.3,141.6L378.4,146L416.5,137.1L454.7,146L492.8,146V146H73.3Z" class="c1"/>
<line x1="71.3" x2="494.8" y1="143.8" y2="143.8" class="c2"/>
<path d="M73.3,126L111.5,130.4L149.6,130.4L187.7,130.4L225.8,137.1L264,132.7L302.1,132.7L340.3,141.6L378.4,146L416.5,137.1L454.7,146L492.8,146" class="c3"/></g>
<g>
<path d="M73.3,172.6L111.5,168.9L149.6,170.7L187.7,170.7L225.8,163.4L264,168.9L302.1,161.6L340.3,165.3L378.4,159.8L416.5,161.6L454.7,158L492.8,158V178H73.3Z" fill="var(--accent)" fill-opacity="0.14"/>
<line x1="71.3" x2="494.8" y1="178" y2="178" class="c2"/>
<path d="M73.3,172.6L111.5,168.9L149.6,170.7L187.7,170.7L225.8,163.4L264,168.9L302.1,161.6L340.3,165.3L378.4,159.8L416.5,161.6L454.7,158L492.8,158" fill="none" stroke="var(--accent)" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/></g></g>
<g>
<line x1="0" x2="678" y1="24.5" y2="24.5" class="c4"/>
<text x="2" y="40" dy="0.35em" class="c5">매출</text>
<circle cx="492.8" cy="31" r="3.2" class="c6"/>
<g>
<g>
<rect x="572.9" y="31" width="54.7" height="18" rx="9" class="c7"/>
<text x="600.2" y="40" dy="0.35em" class="c8">+15.4%</text></g>
<text x="676" y="40" dy="0.35em" class="c9">56억 원</text></g></g>
<g>
<line x1="0" x2="678" y1="56.5" y2="56.5" class="c4"/>
<text x="2" y="72" dy="0.35em" class="c5">영업이익률</text>
<circle cx="492.8" cy="63.3" r="3.2" class="c6"/>
<g>
<g>
<rect x="572.9" y="63" width="54.7" height="18" rx="9" class="c7"/>
<text x="600.2" y="72" dy="0.35em" class="c8">+20.3%</text></g>
<text x="676" y="72" dy="0.35em" class="c9">9%</text></g></g>
<g>
<line x1="0" x2="678" y1="88.5" y2="88.5" class="c4"/>
<text x="2" y="104" dy="0.35em" class="c5">신규 계약</text>
<circle cx="492.8" cy="94" r="3.2" class="c6"/>
<g>
<g>
<rect x="572.9" y="95" width="54.7" height="18" rx="9" class="c7"/>
<text x="600.2" y="104" dy="0.35em" class="c8">+35.5%</text></g>
<text x="676" y="104" dy="0.35em" class="c9">40건</text></g></g>
<g>
<line x1="0" x2="678" y1="120.5" y2="120.5" class="c4"/>
<text x="2" y="136" dy="0.35em" class="c5">고객 이탈률</text>
<circle cx="492.8" cy="146" r="3.2" class="c6"/>
<g>
<g>
<rect x="575" y="127" width="52.5" height="18" rx="9" class="c7"/>
<text x="601.3" y="136" dy="0.35em" class="c8">-23.7%</text></g>
<text x="676" y="136" dy="0.35em" class="c9">3%</text></g></g>
<g>
<line x1="0" x2="678" y1="152.5" y2="152.5" class="c4"/>
<text x="2" y="168" dy="0.35em" font-size="12" fill="var(--ink)" text-anchor="start" font-weight="700" style="font-variant-numeric: tabular-nums">재고 일수</text>
<circle cx="492.8" cy="158" r="3.2" fill="var(--accent)" stroke="var(--panel)" stroke-width="1.5"/>
<g>
<g>
<rect x="572.9" y="159" width="54.7" height="18" rx="9" fill="var(--line)"/>
<text x="600.2" y="168" dy="0.35em" font-size="11" fill="var(--muted)" text-anchor="middle" font-weight="700" style="font-variant-numeric: tabular-nums">+19.5%</text></g>
<text x="676" y="168" dy="0.35em" class="c9">38일</text></g></g>
<g>
<text x="560.9" y="40" dy="0.35em" class="c10">55.6억 원</text></g>
<g>
<text x="560.9" y="72" dy="0.35em" class="c10">8.9%</text></g>
<g>
<text x="560.9" y="104" dy="0.35em" class="c10">42건</text></g>
<g>
<text x="560.9" y="136" dy="0.35em" class="c10">2.9%</text></g>
<g>
<text x="560.9" y="168" dy="0.35em" class="c10">49일</text></g>
<g>
<text x="73.3" y="12" dy="0.35em" font-size="10.5" fill="var(--muted)" text-anchor="start" font-weight="600" style="font-variant-numeric: tabular-nums">9. 7.~11. 23.</text>
<text x="560.9" y="12" dy="0.35em" class="c11">최근</text>
<text x="627.5" y="12" dy="0.35em" class="c11">변화</text>
<text x="676" y="12" dy="0.35em" class="c11">목표</text></g></svg></div></div>
<p style="margin: 0px; font-size: 12px; color: var(--muted); line-height: 1.4">출처: 가상 데이터</p>
<footer style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; margin-top: 2px"><span style="font-size: 17px; font-weight: 800; color: var(--ink); letter-spacing: -0.3px; line-height: 1.3">재고 일수만 12주 사이 41일에서 49일로 늘어 유일하게 악화함</span></footer></section>
</body>
</html>
`````

## 내 데이터

