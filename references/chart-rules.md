# 차트 규칙

차트 모드와, 덱 안에 차트를 넣을 때 읽는 규칙이다. 목적은 하나다. 청중이 차트에서 볼 결론 하나가 가장 먼저 보이게 하는 것이다.

## 1. 무엇이 어디에 있는가

- `docs/charts/index.json`: 50종 차트의 목록이다. 고를 때는 이 파일만 읽는다. `node scripts/build-chart-index.mjs`가 `charts.js`에서 만든다.
- `docs/charts/charts.js`: 차트마다 실제 spec 예시가 들어 있다(`window.CHART_LIBRARY`). 숫자와 회사는 모두 가상이다.
- `docs/charts/index.html`: 사이트의 차트 메뉴다. 카드마다 실제 차트, 쓰는 장면, 프롬프트 복사 버튼이 있다.
- `docs/vendor/slide-charts.js`: 차트를 그리는 번들이다. ztd-charts(Junhan2, MIT)를 React 코드 없이 HTML에서 쓰게 한다. 실행기와 고유 색은 `scripts/chart-runtime/`의 `runtime.mjs`와 `theme.mjs`에 있고, 고치면 그 폴더에서 `npm run build`를 돌린다. 저작권 표기는 `docs/vendor/slide-charts.LICENSE.txt`에 있고, 번들을 옮길 때 이 파일도 함께 옮긴다.

## 2. 고르기

결론 문장의 비교 종류로 갈래를 먼저 정하고, 데이터 모양으로 좁힌다.

| 결론이 말하는 것 | 갈래 | 먼저 볼 차트 |
|---|---|---|
| 목표 대비 어디까지 왔는가 | KPI | 불릿, 게이지, 지표 표 |
| 항목 가운데 무엇이 큰가 | 비교 | 막대, 롤리팝, 덤벨, 슬로프 |
| 시간에 따라 어떻게 변했는가 | 추이 | 라인, 영역, 범프, 캘린더 히트맵 |
| 전체에서 무엇이 몇 %인가 | 비율 | 도넛, 비율 막대, 와플, 마리메코 |
| 값이 어떻게 퍼져 있는가 | 분포 | 히스토그램, 박스 플롯, 비스웜 |
| 두 지표가 함께 움직이는가 | 관계 | 산점도, 버블, 히트맵 |
| 어디서 어디로 흘러가는가 | 흐름 | 퍼널, 생키, 폭포 |
| 무엇이 무엇에 속하는가 | 계층 | 트리맵, 선버스트, 트리 |
| 지역마다 어떻게 다른가 | 지도 | 단계구분도, 타일 격자 지도, 기호 지도 |

- 항목이 5개를 넘으면 원형 계열(파이, 도넛)을 피하고 정렬한 막대를 쓴다.
- 증감의 원인을 나누면 폭포, 구성비의 변화를 보이면 비율 막대를 쓴다.
- 심화 난이도 차트(생키, 평행 좌표, 호라이즌 등)는 청중이 처음 보는 형태일 수 있다. 경영진 보고에서는 읽는 법을 부제에 한 줄로 적는다.
- 덱 안에서는 이웃한 슬라이드와 같은 형태를 쓰지 않는다.

## 3. spec 쓰기

- 고른 차트의 예시 spec을 복제하고 `data`, `encoding`, `card`만 바꾼다. 형식은 ztd-charts의 JSON spec이다(https://charts.ztd.app/llms.txt).
- `options.locale`은 `"ko-KR"`로 둔다. 숫자가 1.2만, 3.4억처럼 한국식으로 표기된다.
- `options.highlight`에는 결론을 담은 항목 하나만 넣는다. 나머지는 무채색으로 남긴다.
- 단위는 `options.unit`이나 `options.format`으로 적는다. 부제에도 측정 대상과 단위를 적는다(예: `분기별 수주액(억 원)`).
- `card.title`은 명사구, `card.subtitle`은 측정 대상과 단위, `card.takeaway`는 결론 한 문장(`~함`·`~임`)이다. takeaway의 숫자는 데이터에서 다시 계산해 맞춘다.
- `card.source`에 출처를 적는다. 사용자가 출처를 주지 않으면 비워 두지 말고 묻는다.
- 줄표(em dash, en dash)를 쓰지 않는다.

## 4. 그리기

단독 차트는 HTML 파일 하나로 만든다.

```html
<script src="https://slide.airoasting.com/vendor/slide-charts.js"></script>
<div data-slide-chart>{ ...spec... }</div>
```

- 페이지가 열릴 때 `data-slide-chart` 칸이 모두 그려진다. 나중에 넣은 칸은 `SlideCharts.scan()`으로 그린다.
- 코드로 그릴 때는 `SlideCharts.render(요소, spec, { theme: "light", locale: "ko-KR" })`를 부른다. 같은 칸을 다시 그릴 때는 칸을 비우지 않고 다시 부른다. 라이브러리가 칸마다 그리기 상태를 기억한다.
- 기본 테마는 종이색 바탕에 빨강 강조(`light`)다. 어두운 슬라이드에서는 `theme: "dark"`를 쓴다.

## 5. 덱 안에 넣기

- 템플릿의 차트 자리에 같은 div를 넣고, 크기는 템플릿처럼 cqw·cqh로 잡는다.
- 차트 카드의 색과 글꼴이 템플릿과 어긋나 보이면 그 슬라이드만 템플릿의 SVG 문법으로 직접 그린다(`AGENTS.md` §5.1). 템플릿의 디자인 시스템이 차트 라이브러리보다 앞선다.
- 인쇄와 PDF 저장에서 차트가 보이는지 확인한다. 애니메이션은 `options.animate: false`로 끈다.

## 6. 확인

- 브라우저로 열어 콘솔 오류, 빈 차트, 잘린 라벨을 본다. spec 오류가 있으면 칸 안에 빨간 오류 상자가 뜬다.
- takeaway 숫자를 데이터에서 다시 계산한다.
- 보고에는 고른 차트와 고르지 않은 후보의 이유를 한 줄씩 적는다.

## 7. 갱신 기준

- 차트를 더하거나 빼면 `docs/charts/charts.js`를 고치고 `node scripts/build-chart-index.mjs`와 `node scripts/build-chart-prompts.mjs`를 돌린다. 사이트의 메뉴 숫자는 목록 길이에서 자동으로 계산된다.
- 번들을 새 판으로 바꿀 때는 `docs/vendor/`의 두 파일을 함께 바꾸고, 차트 메뉴에서 50종이 모두 그려지는지 본다.
