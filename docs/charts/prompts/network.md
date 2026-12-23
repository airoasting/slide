# 네트워크 프롬프트

아래 차트와 같은 모양으로 내 데이터를 그려 줘. 필요한 것은 이 글에 모두 있으니 다른 파일이나 URL을 찾지 않는다.

- 쓰임: 주체 간 연결 관계와 중심 노드를 점과 선으로 표현한 차트
- 잘 맞는 경우: 시스템 연동, 부서 협업처럼 물량보다 연결 구조가 중요할 때 잘 맞습니다.
- 맞지 않는 경우: 단계 사이 흐름의 양이 주제일 때는 맞지 않습니다. 이때는 생키나 코드 다이어그램이 낫습니다.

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
  "type": "network",
  "data": [
    {"출발":"ERP","도착":"회계","연동":42},
    {"출발":"ERP","도착":"인사","연동":18},
    {"출발":"ERP","도착":"구매","연동":36},
    {"출발":"ERP","도착":"MES","연동":51},
    {"출발":"ERP","도착":"WMS","연동":47},
    {"출발":"ERP","도착":"CRM","연동":29},
    {"출발":"ERP","도착":"BI","연동":22},
    {"출발":"ERP","도착":"전자결재","연동":15},
    {"출발":"MES","도착":"WMS","연동":24},
    {"출발":"WMS","도착":"TMS","연동":31},
    {"출발":"CRM","도착":"쇼핑몰","연동":38},
    {"출발":"쇼핑몰","도착":"WMS","연동":26},
    {"출발":"CRM","도착":"콜센터","연동":19},
    {"출발":"회계","도착":"BI","연동":12},
    {"출발":"인사","도착":"전자결재","연동":9}
  ],
  "encoding": {"source":"출발","target":"도착","value":"연동"},
  "options": {
    "locale": "ko-KR",
    "highlight": "ERP",
    "unit": "천 건",
    "groups": {
      "ERP": "경영 관리",
      "회계": "경영 관리",
      "인사": "경영 관리",
      "전자결재": "경영 관리",
      "BI": "경영 관리",
      "MES": "생산 물류",
      "WMS": "생산 물류",
      "TMS": "생산 물류",
      "구매": "생산 물류",
      "CRM": "고객",
      "쇼핑몰": "고객",
      "콜센터": "고객"
    }
  },
  "card": {
    "title": "사내 시스템 연동 구조",
    "subtitle": "시스템 사이 하루 연동 건수(천 건)",
    "takeaway": "ERP가 시스템 12개 중 8개와 직접 연결돼 연동의 중심을 이룸",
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
<title>사내 시스템 연동 구조</title>
<style>
:root {
  --panel: #FFFAEF;
  --ink: #3A2516;
  --muted: #73593F;
  --accent: #CF331F;
  --line: #E8DCC2;
  --neutral: #DCCFB4;
  --neutral-strong: #A08A6B;
  --font: "Pretendard Variable", Pretendard, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", system-ui, -apple-system, sans-serif;
  --radius: 4px;
}
body { margin: 0; padding: 24px; background: #fff; }
svg { display: block; overflow: visible; }
.card { max-width: 720px; margin: 0 auto; }
.c1 { display: inline-flex; align-items: center; gap: 6px; font-size: 11.5px; color: var(--muted); line-height: 1.3 }
.c2 { fill: var(--ink); stroke: var(--panel); stroke-width: 1.5 }
.c3 { fill: var(--ink); font-size: 11px; font-weight: 650; text-anchor: middle }
.c4 { fill: var(--neutral-strong); stroke: var(--panel); stroke-width: 1.5 }
.c5 { fill: var(--muted); font-size: 11px; font-weight: 500; text-anchor: middle }
.c6 { fill: color-mix(in oklab, var(--neutral-strong) 66.7%, var(--neutral)); stroke: var(--panel); stroke-width: 1.5 }
</style>
</head>
<body>
<section style="background: var(--panel); color: var(--ink); border: 1px solid var(--line); border-radius: var(--radius); padding: 20px 20px 16px; display: flex; flex-direction: column; gap: 12px; box-sizing: border-box; font-family: var(--font); word-break: keep-all; text-wrap: balance" class="card">
<header style="display: flex; flex-direction: column; gap: 6px">
<div style="display: flex; align-items: center; gap: 10px"><h3 style="margin: 0px; font-size: 22px; font-weight: 800; color: var(--ink); letter-spacing: -0.5px; line-height: 1.3; flex: 1 1 0%; overflow: hidden; text-overflow: ellipsis">사내 시스템 연동 구조</h3></div>
<div style="display: flex; align-items: center; justify-content: space-between; gap: 4px 12px; flex-wrap: wrap; min-height: 18px"><span style="font-size: 12.5px; color: var(--muted); line-height: 1.4">시스템 사이 하루 연동 건수(천 건)</span>
<ul aria-label="범례" style="display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 4px 12px; margin: 0px; padding: 0px; list-style: none">
<li class="c1"><span style="width: 9px; height: 9px; flex: 0 0 auto; border-radius: 9px; background: var(--ink)"></span><span>경영 관리</span></li>
<li class="c1"><span style="width: 9px; height: 9px; flex: 0 0 auto; border-radius: 9px; background: var(--neutral-strong)"></span><span>생산 물류</span></li>
<li class="c1"><span style="width: 9px; height: 9px; flex: 0 0 auto; border-radius: 9px; background: color-mix(in oklab, var(--neutral-strong) 66.7%, var(--neutral))"></span><span>고객</span></li></ul></div></header>
<div style="flex: 1 1 0%; display: flex; flex-direction: column; justify-content: center">
<div aria-label="사내 시스템 연동 구조" style="width: 100%; font-family: var(--font); color: var(--ink)">
<svg viewBox="0 0 678 340" width="100%" preserveAspectRatio="xMidYMid meet" style="font-family: inherit">
<g>
<g>
<path d="M366.4,308A29.5,29.5 0 0 1 425.4,308" fill="none" stroke="var(--neutral-strong)" stroke-width="3.8" stroke-linecap="round" opacity="0.32"/>
<path d="M366.4,308A29.5,29.5 0 0 1 425.4,308" fill="none" stroke="transparent" stroke-width="9.8" data-l="20"/></g>
<g>
<path d="M425.4,308A29.5,29.5 0 0 1 484.5,308" fill="none" stroke="var(--neutral-strong)" stroke-width="4.7" stroke-linecap="round" opacity="0.32"/>
<path d="M425.4,308A29.5,29.5 0 0 1 484.5,308" fill="none" stroke="transparent" stroke-width="10.7" data-l="17"/></g>
<g>
<path d="M543.5,308A29.5,29.5 0 0 1 602.6,308" fill="none" stroke="var(--neutral-strong)" stroke-width="5.5" stroke-linecap="round" opacity="0.32"/>
<path d="M543.5,308A29.5,29.5 0 0 1 602.6,308" fill="none" stroke="transparent" stroke-width="11.5" data-l="15"/></g>
<g>
<path d="M425.4,308A59.1,59.1 0 0 1 543.5,308" fill="none" stroke="var(--neutral-strong)" stroke-width="4.1" stroke-linecap="round" opacity="0.32"/>
<path d="M425.4,308A59.1,59.1 0 0 1 543.5,308" fill="none" stroke="transparent" stroke-width="10.1" data-l="19"/></g>
<g>
<path d="M602.6,308A29.5,29.5 0 0 1 661.6,308" fill="none" stroke="var(--neutral-strong)" stroke-width="3.2" stroke-linecap="round" opacity="0.32"/>
<path d="M602.6,308A29.5,29.5 0 0 1 661.6,308" fill="none" stroke="transparent" stroke-width="9.2" data-l="22"/></g>
<g>
<path d="M12,308A29.5,29.5 0 0 1 71.1,308" fill="none" stroke="var(--neutral-strong)" stroke-width="2.4" stroke-linecap="round" opacity="0.32"/>
<path d="M12,308A29.5,29.5 0 0 1 71.1,308" fill="none" stroke="transparent" stroke-width="8.4" data-l="25"/></g>
<g>
<path d="M130.1,308A29.5,29.5 0 0 1 189.2,308" fill="none" stroke="var(--neutral-strong)" stroke-width="2.1" stroke-linecap="round" opacity="0.32"/>
<path d="M130.1,308A29.5,29.5 0 0 1 189.2,308" fill="none" stroke="transparent" stroke-width="8.1" data-l="26"/></g></g>
<g>
<g>
<path d="M12,308A118.1,118.1 0 0 1 248.2,308" fill="none" stroke="var(--accent)" stroke-width="5.9" stroke-linecap="round" opacity="0.9"/>
<path d="M12,308A118.1,118.1 0 0 1 248.2,308" fill="none" stroke="transparent" stroke-width="11.9" data-l="14"/></g>
<g>
<path d="M130.1,308A59.1,59.1 0 0 1 248.2,308" fill="none" stroke="var(--accent)" stroke-width="3.1" stroke-linecap="round" opacity="0.9"/>
<path d="M130.1,308A59.1,59.1 0 0 1 248.2,308" fill="none" stroke="transparent" stroke-width="9.1" data-l="23"/></g>
<g>
<path d="M248.2,308A29.5,29.5 0 0 1 307.3,308" fill="none" stroke="var(--accent)" stroke-width="5.2" stroke-linecap="round" opacity="0.9"/>
<path d="M248.2,308A29.5,29.5 0 0 1 307.3,308" fill="none" stroke="transparent" stroke-width="11.2" data-l="16"/></g>
<g>
<path d="M248.2,308A59.1,59.1 0 0 1 366.4,308" fill="none" stroke="var(--accent)" stroke-width="7" stroke-linecap="round" opacity="0.9"/>
<path d="M248.2,308A59.1,59.1 0 0 1 366.4,308" fill="none" stroke="transparent" stroke-width="13" data-l="12"/></g>
<g>
<path d="M248.2,308A88.6,88.6 0 0 1 425.4,308" fill="none" stroke="var(--accent)" stroke-width="6.5" stroke-linecap="round" opacity="0.9"/>
<path d="M248.2,308A88.6,88.6 0 0 1 425.4,308" fill="none" stroke="transparent" stroke-width="12.5" data-l="13"/></g>
<g>
<path d="M248.2,308A177.2,177.2 0 0 1 602.6,308" fill="none" stroke="var(--accent)" stroke-width="4.4" stroke-linecap="round" opacity="0.9"/>
<path d="M248.2,308A177.2,177.2 0 0 1 602.6,308" fill="none" stroke="transparent" stroke-width="10.4" data-l="18"/></g>
<g>
<path d="M71.1,308A88.6,88.6 0 0 1 248.2,308" fill="none" stroke="var(--accent)" stroke-width="3.6" stroke-linecap="round" opacity="0.9"/>
<path d="M71.1,308A88.6,88.6 0 0 1 248.2,308" fill="none" stroke="transparent" stroke-width="9.6" data-l="21"/></g>
<g>
<path d="M189.2,308A29.5,29.5 0 0 1 248.2,308" fill="none" stroke="var(--accent)" stroke-width="2.8" stroke-linecap="round" opacity="0.9"/>
<path d="M189.2,308A29.5,29.5 0 0 1 248.2,308" fill="none" stroke="transparent" stroke-width="8.8" data-l="24"/></g></g>
<g pointer-events="none">
<g>
<circle cx="12" cy="308" r="5.8" class="c2"/>
<text x="12" y="323" dy="0.75em" class="c3">회계</text></g>
<g>
<circle cx="71.1" cy="308" r="5.3" class="c2"/>
<text x="71.1" y="323" dy="0.75em" class="c3">BI</text></g>
<g>
<circle cx="130.1" cy="308" r="5" class="c2"/>
<text x="130.1" y="323" dy="0.75em" class="c3">인사</text></g>
<g>
<circle cx="189.2" cy="308" r="4.9" class="c2"/>
<text x="189.2" y="323" dy="0.75em" class="c3">전자결재</text></g>
<g>
<circle cx="248.2" cy="308" r="9" fill="var(--accent)" stroke="var(--panel)" stroke-width="1.5"/>
<text x="248.2" y="323" dy="0.75em" font-size="11" font-weight="800" fill="var(--ink)" text-anchor="middle">ERP</text></g>
<g>
<circle cx="307.3" cy="308" r="5.3" class="c4"/>
<text x="307.3" y="323" dy="0.75em" class="c3">구매</text></g>
<g>
<circle cx="366.4" cy="308" r="6.3" class="c4"/>
<text x="366.4" y="323" dy="0.75em" class="c3">MES</text></g>
<g>
<circle cx="425.4" cy="308" r="7.3" class="c4"/>
<text x="425.4" y="323" dy="0.75em" class="c3">WMS</text></g>
<g>
<circle cx="484.5" cy="308" r="5.2" class="c4"/>
<text x="484.5" y="323" dy="0.75em" class="c5">TMS</text></g>
<g>
<circle cx="543.5" cy="308" r="6" class="c6"/>
<text x="543.5" y="323" dy="0.75em" class="c5">쇼핑몰</text></g>
<g>
<circle cx="602.6" cy="308" r="6.5" class="c6"/>
<text x="602.6" y="323" dy="0.75em" class="c3">CRM</text></g>
<g>
<circle cx="661.6" cy="308" r="4.7" class="c6"/>
<text x="661.6" y="323" dy="0.75em" class="c5">콜센터</text></g></g></svg></div></div>
<p style="margin: 0px; font-size: 12px; color: var(--muted); line-height: 1.4">출처: 가상 데이터</p>
<footer style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; margin-top: 2px"><span style="font-size: 17px; font-weight: 800; color: var(--ink); letter-spacing: -0.3px; line-height: 1.3">ERP가 시스템 12개 중 8개와 직접 연결돼 연동의 중심을 이룸</span></footer></section>
</body>
</html>
`````

## 내 데이터

