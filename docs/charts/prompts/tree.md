# 트리 프롬프트

아래 차트와 같은 모양으로 내 데이터를 그려 줘. 필요한 것은 이 글에 모두 있으니 다른 파일이나 URL을 찾지 않는다.

- 쓰임: 상하 관계를 점과 곡선으로 연결해 계층 구조를 보여 주는 차트
- 잘 맞는 경우: 조직도, 의사결정 트리처럼 구조 자체가 주제일 때 잘 맞습니다.
- 맞지 않는 경우: 연결 구조보다 부분별 비중이 중요할 때는 맞지 않습니다. 이때는 트리맵, 선버스트가 낫습니다.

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
  "type": "tree",
  "data": [
    {"조직":"대표이사","상위":null},
    {"조직":"경영지원본부","상위":"대표이사"},
    {"조직":"영업본부","상위":"대표이사"},
    {"조직":"생산본부","상위":"대표이사"},
    {"조직":"디지털전략본부","상위":"대표이사"},
    {"조직":"재무팀","상위":"경영지원본부","인원":14},
    {"조직":"인사팀","상위":"경영지원본부","인원":11},
    {"조직":"법무팀","상위":"경영지원본부","인원":6},
    {"조직":"국내영업팀","상위":"영업본부","인원":38},
    {"조직":"해외영업팀","상위":"영업본부","인원":21},
    {"조직":"생산1팀","상위":"생산본부","인원":64},
    {"조직":"생산2팀","상위":"생산본부","인원":58},
    {"조직":"품질팀","상위":"생산본부","인원":19},
    {"조직":"데이터팀","상위":"디지털전략본부","인원":12},
    {"조직":"AI 전환팀","상위":"디지털전략본부","인원":9},
    {"조직":"플랫폼팀","상위":"디지털전략본부","인원":15},
    {"조직":"보안팀","상위":"디지털전략본부","인원":7}
  ],
  "encoding": {"id":"조직","parent":"상위","label":"조직","value":"인원"},
  "options": {"locale":"ko-KR","highlight":"디지털전략본부","unit":"명"},
  "card": {
    "title": "2027년 조직 구조",
    "subtitle": "본부와 팀, 팀별 인원(명)",
    "takeaway": "신설 디지털전략본부가 팀 4개, 인원 43명으로 출범함",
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
<title>2027년 조직 구조</title>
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
.c1 { stroke: var(--neutral); stroke-width: 1.3 }
.c2 { fill: var(--ink) }
.c3 { fill: var(--neutral-strong) }
.c4 { fill: var(--ink); font-size: 11px; font-weight: 600; text-anchor: end }
.c5 { fill: var(--muted); font-size: 11px; font-weight: 500; text-anchor: start }
</style>
</head>
<body>
<section style="background: var(--panel); color: var(--ink); border: 1px solid var(--line); border-radius: var(--radius); padding: 20px 20px 16px; display: flex; flex-direction: column; gap: 12px; box-sizing: border-box; font-family: var(--font); word-break: keep-all; text-wrap: balance" class="card">
<header style="display: flex; flex-direction: column; gap: 6px">
<div style="display: flex; align-items: center; gap: 10px"><h3 style="margin: 0px; font-size: 22px; font-weight: 800; color: var(--ink); letter-spacing: -0.5px; line-height: 1.3; flex: 1 1 0%; overflow: hidden; text-overflow: ellipsis">2027년 조직 구조</h3></div>
<div style="display: flex; align-items: center; justify-content: space-between; gap: 4px 12px; flex-wrap: wrap; min-height: 18px"><span style="font-size: 12.5px; color: var(--muted); line-height: 1.4">본부와 팀, 팀별 인원(명)</span></div></header>
<div style="flex: 1 1 0%; display: flex; flex-direction: column; justify-content: center">
<div aria-label="2027년 조직 구조" style="width: 100%; font-family: var(--font); color: var(--ink)">
<svg viewBox="0 0 678 340" width="100%" preserveAspectRatio="xMidYMid meet" style="font-family: inherit">
<g>
<g>
<g fill="none" stroke-linecap="round">
<path d="M57.8,163.9C195.4,163.9 195.4,40.9 333,40.9" class="c1"/>
<path d="M333,40.9C470.6,40.9 470.6,16.3 608.2,16.3" class="c1"/>
<path d="M333,40.9C470.6,40.9 470.6,40.9 608.2,40.9" class="c1"/>
<path d="M333,40.9C470.6,40.9 470.6,65.5 608.2,65.5" class="c1"/>
<path d="M57.8,163.9C195.4,163.9 195.4,114.7 333,114.7" class="c1"/>
<path d="M333,114.7C470.6,114.7 470.6,102.4 608.2,102.4" class="c1"/>
<path d="M333,114.7C470.6,114.7 470.6,127 608.2,127" class="c1"/>
<path d="M57.8,163.9C195.4,163.9 195.4,188.4 333,188.4" class="c1"/>
<path d="M333,188.4C470.6,188.4 470.6,163.9 608.2,163.9" class="c1"/>
<path d="M333,188.4C470.6,188.4 470.6,188.4 608.2,188.4" class="c1"/>
<path d="M333,188.4C470.6,188.4 470.6,213 608.2,213" class="c1"/>
<path d="M57.8,163.9C195.4,163.9 195.4,286.8 333,286.8" stroke="var(--accent)" stroke-width="2"/>
<path d="M333,286.8C470.6,286.8 470.6,249.9 608.2,249.9" class="c1"/>
<path d="M333,286.8C470.6,286.8 470.6,274.5 608.2,274.5" class="c1"/>
<path d="M333,286.8C470.6,286.8 470.6,299.1 608.2,299.1" class="c1"/>
<path d="M333,286.8C470.6,286.8 470.6,323.7 608.2,323.7" class="c1"/></g>
<g>
<circle cx="57.8" cy="163.9" r="9" fill="var(--accent)"/>
<circle cx="333" cy="40.9" r="5.5" class="c2"/>
<circle cx="608.2" cy="16.3" r="4.5" class="c3"/>
<circle cx="608.2" cy="40.9" r="4.3" class="c3"/>
<circle cx="608.2" cy="65.5" r="3.8" class="c3"/>
<circle cx="333" cy="114.7" r="6.7" class="c2"/>
<circle cx="608.2" cy="102.4" r="5.9" class="c3"/>
<circle cx="608.2" cy="127" r="5" class="c3"/>
<circle cx="333" cy="188.4" r="9" class="c2"/>
<circle cx="608.2" cy="163.9" r="6.9" class="c3"/>
<circle cx="608.2" cy="188.4" r="6.7" class="c3"/>
<circle cx="608.2" cy="213" r="4.9" class="c3"/>
<circle cx="333" cy="286.8" r="6.1" fill="var(--accent)"/>
<circle cx="608.2" cy="249.9" r="4.4" class="c3"/>
<circle cx="608.2" cy="274.5" r="4.1" class="c3"/>
<circle cx="608.2" cy="299.1" r="4.6" class="c3"/>
<circle cx="608.2" cy="323.7" r="3.9" class="c3"/></g>
<g stroke="var(--panel)" stroke-width="3" stroke-linejoin="round" paint-order="stroke">
<text x="43.8" y="163.9" dy="0.35em" text-anchor="end" font-size="12" font-weight="700" fill="var(--ink)">대표이사</text>
<text x="322.4" y="40.9" dy="0.35em" class="c4">경영지원본부</text>
<text x="617.7" y="16.3" dy="0.35em" class="c5">재무팀</text>
<text x="617.5" y="40.9" dy="0.35em" class="c5">인사팀</text>
<text x="617" y="65.5" dy="0.35em" class="c5">법무팀</text>
<text x="321.3" y="114.7" dy="0.35em" class="c4">영업본부</text>
<text x="619" y="102.4" dy="0.35em" class="c5">국내영업팀</text>
<text x="618.2" y="127" dy="0.35em" class="c5">해외영업팀</text>
<text x="319" y="188.4" dy="0.35em" class="c4">생산본부</text>
<text x="620" y="163.9" dy="0.35em" class="c5">생산1팀</text>
<text x="619.8" y="188.4" dy="0.35em" class="c5">생산2팀</text>
<text x="618" y="213" dy="0.35em" class="c5">품질팀</text>
<text x="321.9" y="286.8" dy="0.35em" text-anchor="end" font-size="11" font-weight="700" fill="var(--ink)">디지털전략본부</text>
<text x="617.5" y="249.9" dy="0.35em" class="c5">데이터팀</text>
<text x="617.3" y="274.5" dy="0.35em" class="c5">AI 전환팀</text>
<text x="617.8" y="299.1" dy="0.35em" class="c5">플랫폼팀</text>
<text x="617.1" y="323.7" dy="0.35em" class="c5">보안팀</text></g></g></g></svg></div></div>
<p style="margin: 0px; font-size: 12px; color: var(--muted); line-height: 1.4">출처: 가상 데이터</p>
<footer style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; margin-top: 2px"><span style="font-size: 17px; font-weight: 800; color: var(--ink); letter-spacing: -0.3px; line-height: 1.3">신설 디지털전략본부가 팀 4개, 인원 43명으로 출범함</span></footer></section>
</body>
</html>
`````

## 내 데이터

