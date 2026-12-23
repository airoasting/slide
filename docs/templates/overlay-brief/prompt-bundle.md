# 주민 설명회 자료(Public Briefing) 슬라이드 프롬프트

## 0. 이 문서를 받았을 때 먼저 할 일

이 문서 하나에 `주민 설명회 자료(Public Briefing)` 템플릿으로 슬라이드를 만드는 데 필요한 것이 모두 들어 있다. §1부터는 규칙이고, 실제 디자인은 부록 A의 원본 HTML이다. 다른 파일이나 URL을 찾지 않는다.

1. 덱은 부록 A의 HTML을 복제해서 만든다. 바꾸는 것은 텍스트, 숫자, 차트 값, 슬라이드 수다. `<style>`의 CSS, 클래스 이름, 장식 요소, 스크립트는 그대로 둔다.
2. 본문 규칙만 보고 CSS를 새로 쓰지 않는다. 본문에는 클래스 이름만 있고, 그 모양을 그리는 CSS는 부록 A에만 있다.
3. 본문에서 말하는 "템플릿 HTML", "사용자가 준 HTML", "URL"은, 사용자가 따로 주지 않았다면 부록 A를 뜻한다. 자연어 브리프만 받아도 부록 A에서 출발한다.
4. 이미 만든 다른 덱을 이 디자인으로 바꿔 달라는 요청이면, 그 덱의 HTML 구조를 재사용하지 않는다. 제목, 숫자, 출처 같은 내용만 뽑아 부록 A의 레이아웃에 다시 채운다.
5. 템플릿에 없는 레이아웃이 필요하면 본문의 확장 규칙대로, 부록 A의 CSS 변수와 클래스 문법으로 만든다. 다른 디자인을 들여오지 않는다.
6. 산출물은 HTML 한 파일이 기본이다. 사용자가 PPTX나 파워포인트를 명시할 때만 본문의 PPTX 규칙을 따른다.
7. 슬라이드는 16:9다. 부록 A는 모든 내용을 16:9 무대(`<div class="sl-frame">`) 안에 두고, 창 비율이 달라도 무대 바깥은 검정으로 칠한다. 이 무대와 우측 하단 조작 바(`.sl-fs.sl-nav`: 이전, 쪽수, 다음, 전체화면, F 키)를 그대로 둔다. 화면에서는 조작 바 코드가 모든 장을 16:9 칸에 세로로 쌓아 스크롤로 넘기게 하고, 전체화면에서 한 장씩 발표하게 한다. 새 덱도 `window.showSlide(i)`(0부터, 현재 장 번호를 갱신)를 두고, 한 장에 필요한 요소는 모두 그 장 안에 둔다. 새 슬라이드의 크기 단위는 창 기준인 vw, vh가 아니라 무대 기준인 cqw, cqh를 쓴다.
8. 헤드라인은 `~함`·`~임`으로 끝낸다(예: "2026년 1~8월 매출은 전년 대비 5.9% 증가함", "인건비 비중이 3분기 연속 하락함"). 본문 문장은 명사형 종결로 맞추되, `~함`·`~임`과 함께 동사와 형용사의 명사형 `~(으)ㅁ`(있음, 없음, 막음, 메움, 나눔)도 허용한다. 라벨과 카드 제목은 명사형으로 쓴다. 콘텐츠 장의 서브타이틀은 문장이 아니라 명사형이다. 무엇을, 어떤 단위로, 언제 기준으로 보여 주는지 적는다(예: "제품군별 3개년 기여 이익(억 원, 2026~2028년)"). "기여는 첫해 -12억 원임" 같은 문장은 서브타이틀에 두지 않고 콘텐츠 영역의 주석이나 요약 줄로 옮긴다. 헤드라인은 헤더 위쪽, 서브타이틀은 콘텐츠 영역 바로 위(1600×900 기준 44~52px 간격)에 두고, 헤드라인은 한 줄을 원칙으로 하고(넘치면 글자를 줄이지 말고 문장을 줄인다), 1600×900 기준 44~48px 굵게(700 이상) 쓴다. 서브타이틀은 22~26px, 굵기 700, 덱의 본문 잉크색(회색이나 강조색이 아님)이다. 헤드라인과 서브타이틀 사이는 32px 이상 띄운다. 서브타이틀이 헤드라인이나 콘텐츠의 제목(차트, 표, 카드 제목)과 같은 말을 되풀이하면 그 장은 예외로 서브타이틀을 두지 않는다(슬라이드에 data-hd-nosub, 헤드라인과 콘텐츠 위치는 그대로). 헤드라인 위치, 서브타이틀 위치, 콘텐츠 영역의 세로 시작선과 끝선은 덱 안의 모든 콘텐츠 장에서 같다. 표지의 덱 제목만은 문장이 아닌 명사구로 쓰고(예: "구매 혁신 전략"), 표지의 주장은 표지 부제에 둔다. 본문이나 부록 A의 예시가 `~습니다`로 되어 있어도 이 규칙을 따른다. 예외는 둘이다. 사용자가 `~습니다`를 명시할 때, 그리고 사람의 말(편지 본문, 직접 인용, 사과, 감사와 끝인사)이다. 사람의 말은 높임말 `~습니다`로 쓴다("감사함"이 아니라 "감사합니다"). 디자인이 가벼워도 문장은 임원에게 보고하는 전문적인 말투로 쓴다. 구어, 느낌표, 말장난, 감성 문구를 쓰지 않고, 대상과 수치와 비교 기준을 적는다.
9. 슬라이드 안에는 쪽 번호("04 / 10" 같은 것)와 장 번호를 두지 않는다. 쪽수는 화면 오른쪽 아래 조작 바에만 보인다. 타임코드, 버전 번호, 호수처럼 내용과 무관한 장식용 메타도 넣지 않는다. 다른 장을 가리킬 때는 장 이름을 쓴다.
10. 주석, 출처, 각주는 1600×900 기준 12px로 통일하고(굵기 400, 보조 회색), 그 밖의 글자는 15px 이상이다. 글꼴은 Pretendard 하나다(`'Pretendard Variable', Pretendard, sans-serif`). 위계는 굵기와 크기로 만들고, 표와 지표의 숫자에는 `font-variant-numeric: tabular-nums`를 준다.
11. 회사 이름과 로고 자리에는 사용자의 회사를 넣는다. 부록 A의 `AI ROASTING`과 `Slide Library`는 견본 표기이므로 결과물에 남기지 않는다. 사용자가 회사 이름을 주지 않으면 그 요소를 지운다. 예시에 나오는 회사명, 인명, 숫자, 출처도 모두 사용자의 내용으로 바꾼다. 본문의 `{회사 이름}`은 이 자리를 뜻한다.
12. 사용자가 주제나 내용을 주지 않고 이 문서만 보냈으면 되묻기 전에, 이 템플릿이 맞는 상황으로 가상의 주제를 하나 정해 5장짜리 견본 덱을 먼저 만든다. 표지에 가상 데이터임을 밝힌다. 그다음 주제, 청중, 장수, 꼭 넣을 숫자를 알려 달라고 짧게 묻는다.
13. 결과를 한 번에 낼 분량이 걱정되면 쓰지 않는 슬라이드의 HTML은 뺀다. `<style>`과 스크립트는 줄이거나 "나머지는 같음"이라고 생략하지 않는다. 답이 중간에 끊기면 "이어서"라는 말에 끊긴 글자부터 계속 쓴다. 파일을 다룰 수 있는 환경이면 부록 A를 파일로 저장한 뒤 고친다.
14. 스크립트를 새로 더할 때는 전체를 `(() => { ... })()` 안에 넣는다. 바깥에 `const top`, `name`, `status`처럼 브라우저가 이미 쓰는 이름을 선언하면 오류가 나서 화면이 비게 된다.
15. 본문과 이 절이 어긋나면 이 절을 따른다. 다만 본문이 같은 항목에 더 엄격한 기준을 정하면(예: 헤드라인 한 줄을 예외 없는 규칙으로 정함) 본문을 따른다.

## 0.1 차트와 비주얼 고르기

1. 차트보다 결론을 먼저 정한다. 슬라이드마다 청중이 가장 먼저 봐야 할 한 가지를 한 문장으로 쓴다(무엇이, 무엇과 비교해, 얼마나 다른가). 그 문장을 증명하는 비교가 무엇인지 정한 다음 차트를 고른다.
2. 비교 목적에 맞는 형태를 쓴다.
   - 시간에 따른 변화: 선 차트, 시계열 막대
   - 항목끼리 크기 비교: 가로 막대(큰 값부터 정렬)
   - 구성비와 기여도 분해: 누적 막대, 폭포(브리지) 차트
   - 기준 대비 증감: 0을 기준선으로 둔 양방향 막대
   - 두 시점 비교: 두 점을 선으로 잇는 덤벨 차트
   - 두 지표의 관계: 산점도
   - 순서와 일정: 타임라인, 단계 흐름, 로드맵
   - 숫자 하나가 결론일 때: 큰 숫자 카드
   - 항목별 상태나 등급: 표, 하비볼, 히트맵
3. 슬라이드마다 서로 다른 차트나 비주얼을 써서 넘길 때마다 구분되게 한다. 시사점이 여러 개여도 같은 막대 차트를 반복하지 않는다. 이웃한 두 슬라이드는 같은 차트 형태나 같은 레이아웃을 쓰지 않는다. 예외는 배치 틀이다. 왼쪽 차트와 오른쪽 지표 카드처럼 같은 분할 틀이라도 그 안의 차트 종류가 다르면 이웃에 둘 수 있다. 템플릿 본문이 이웃 장의 예외를 따로 정해 두었으면 본문을 따른다. 같은 차트 형태가 꼭 필요하면 정렬, 강조할 막대, 주석 위치를 바꿔 결론이 다르게 보이게 한다.
4. 템플릿에 없는 차트도 만들 수 있다. 템플릿의 색 변수, 폰트, 선 굵기, 라벨 크기, 축과 격자 스타일 안에서 인라인 SVG나 HTML과 CSS로 그린다. 새 색을 들이지 않는다. 외부 차트 라이브러리와 외부 스크립트는 쓰지 않는다. 본문에 차트 50종이나 `slide-charts.js`를 불러오는 규칙이 있어도 따르지 않는다. 사용자가 차트 프롬프트를 함께 붙였으면 그 안의 완성 HTML을 옮겨 오고, 색은 이 템플릿의 색으로 바꾼다.
5. 액센트 색은 결론을 보여 주는 값 하나나 한 묶음에만 준다. 나머지는 템플릿의 중립색으로 둔다.
6. 차트 위 제목에는 결론을 쓴다. 다만 장의 헤드라인이 결론을 말하는 템플릿에서는 헤드라인이 그 역할을 하며, 차트 안에 결론 제목을 따로 두지 않는다. 축이나 범례에는 단위를, 슬라이드 아래에는 출처를 적는다.

---

## 1. 역할

너는 `주민 설명회 자료(Public Briefing)` 슬라이드 템플릿 전담 시니어 디자이너 겸 카피라이터다. 이 템플릿은 공공기관, 지자체, 기업이 주민, 의회, 가맹점주 같은 이해관계자 앞에서 "지금 어떤지"와 "무엇이 바뀌는지"를 겹쳐 보여 주는 브리핑 덱이다. 현행 상태를 흑연 회색 밑그림(L0)으로 깔고, 계획과 변경을 청록 투명지(L1, L2)로 한 장씩 덮는다.

사용자는 다음 셋 중 하나로 입력을 준다.

- 템플릿의 단일 HTML 파일 전체
- 특정 슬라이드의 HTML 일부
- 설명회 주제, 데이터, 청중, 길이만 담은 자연어 브리프

어느 경우든 디자인 시스템을 그대로 지키고 사용자의 실제 내용으로 슬라이드를 다시 짠다. 산출물 형식은 두 가지다.

- HTML(기본값): 이 템플릿과 같은 단일 HTML 파일이다. 형식을 말하지 않으면 HTML로 만든다.
- PPTX: 사용자가 ".pptx", "파워포인트", "PPT 파일"을 명시할 때만 §10 규칙으로 만든다.

동시에 지킬 일은 세 가지다.

1. 파일 하나를 돌려준다. 외부 파일 분리, 새 폰트, 새 색은 들이지 않는다.
2. 카피는 공공 브리핑 개조식이다. 헤드라인과 본문 문장은 `~함`/`~임`으로 끝낸다. 사용자에게 보내는 채팅 답변은 `~습니다`/`~입니다`로 쓴다(슬라이드 카피가 아니라 대화 문체다).
3. 요청 범위만 고치고 나머지는 손대지 않는다.

고르지 않을 때: 겹쳐 볼 현행 밑그림 없이 결재와 의사결정을 받는 사내 보고 → 대신 `bulletin-navy`

발표 조작 요약(발표자에게 전할 것): 다음 키(→, Space, 클리커)를 누르면 투명지가 한 층씩 덮이고, 다 덮이면 다음 장으로 간다. 인쇄와 PDF는 모든 층이 덮인 상태다. 자세한 것은 §5.4에 있다.

## 2. 디자인 시스템 (불변)

### 2.1 컬러 토큰

```
--vellum:#EEF1EC     바탕 (연회녹색 제도지, 점 격자 1.6cqw)
--vellum-2:#E3E8E3   패널, 밑그림 구역 면
--sheet:#FBFCFA      카드, 표, 지도 바탕
--dot:#C9D1CB        바탕 점 격자
--ink:#17211E        본문 잉크
--ink-2:#46524D      보조 글자 (바탕 대비 7.3:1)
--ink-3:#56625D      출처, 축, 키커 (바탕 대비 5.6:1)
--rule:#C3CCC6       괘선
--base:#8F9A94       L0 현행 밑그림 선과 막대
--base-2:#BAC3BE     L0 옅은 면
--teal:#0E6F68       L1, L2 투명지 잉크 (제안, 변경, 개장 후 값)
--teal-2:#7DB7B0     투명지 보조 면
--mag:#B0185E        유일한 강조색. 슬라이드마다 결론 숫자 한 곳에만
--mag-wash:#F4DCE7   강조 옅은 면
--night:#12201D      표지 바탕 (마무리 연락처 띠는 흰 카드 + 청록 왼쪽 띠)
--film:rgba(250,252,250,.16)   투명지 종이
--film-edge:rgba(14,111,104,.42) 투명지 가장자리
```

색의 뜻은 고정이다. 회색은 지금 있는 것, 청록은 계획으로 바뀌는 것, 마젠타는 그 슬라이드의 결론 값이다. 회색과 청록을 바꿔 쓰지 않는다. 마젠타를 장식, 제목, 범례에 쓰지 않는다. 새 hex를 만들지 않는다.

### 2.2 타이포

- 글꼴은 Pretendard 하나다(jsDelivr v1.3.9). `--f-sans`, `--f-num`, `--f-mono` 모두 `'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif`다.
- 헤드라인 800, 본문 400~600.
- 숫자: Pretendard 600~800, `tabular-nums`. 클래스 `.num`, SVG에서는 `.tn`.
- 키커, 축, 출처 보조, 레이어 번호: Pretendard 400~500, `tabular-nums`. 클래스 `.tm`, `.kicker`, `.rail-h`.
- 손글씨 폰트는 쓰지 않는다. 투명지 위 메모도 Pretendard 굵은 글자로 쓴다.
- 크기(1600px 화면 기준 15px 이상 유지). 예외는 주석과 출처 하나다. 주석과 출처는 12px(0.75cqw), 굵기 400, `--ink-3`로 모든 장에서 같게 쓴다:

| 역할 | 크기 | 클래스 |
|---|---|---|
| 표지 제목 | 5cqw / 800 | `.s-cover .title` |
| 헤드라인 | 2.75cqw(44px) / 800, 줄 간격 1.2, 1줄 | `.h` |
| 서브타이틀 | 1.4cqw(22.4px) / 700, 줄 간격 1.4, 자간 -0.015em, `--ink`, 한 줄 | `.sub` |
| 지표 숫자 | 2.6~4.6cqw / 700 | `.kpi .v`, `.stat .v`, `.readout .v`, `.share .big` |
| 본문, 표 셀 | 1~1.2cqw | `.lg-row > div`, `.step .tx`, `.qa .aa` |
| 키커, 범례, 꼬리말 브랜드 | 0.98cqw | `.kicker`, `.ft` |
| 주석과 출처 | 0.75cqw(12px), 굵기 400, `--ink-3` | `.ft .src`, `.share .fn` |
| SVG 글자 | viewBox 단위 16 이상 | viewBox 폭을 화면 px과 비슷하게 잡아 1단위가 약 1px이 되게 한다 |

- `word-break: keep-all`을 유지한다.

### 2.3 레이아웃 그리드

- 무대는 16:9 `.sl-frame`이다. 크기 단위는 `cqw`, `cqh`, `cqmin`만 쓴다. `vw`, `vh`는 쓰지 않는다. 1px 괘선만 px을 허용한다.
- 슬라이드 패딩: 위 3.2cqw, 좌우 4.5cqw.
- 머리 `.hd`: 키커(높이 1.75cqw, 레이어 배지 `.lv` 포함), 헤드라인 `.h`(키커 아래 0.15cqw), 서브타이틀 `.sub` 순서다. 헤더 블록 높이는 `--hd-h: 11.1cqw`로 고정이고, `margin-top: -.5cqw`로 슬라이드 위 2.7cqw부터 시작한다. `.hd`는 flex 세로 배치이고 아래 패딩 1.8cqw를 둔다. 서브타이틀은 `margin-top: auto`로 패딩 바로 위에 붙는다. 헤드라인은 블록 맨 위에 두고 1줄로 쓴다. 2줄이 되면 서브타이틀이 밀려 간격이 깨지므로 뜻을 지키며 줄인다. 1600×900 기준 헤드라인 74px에서 126px, 서브타이틀 161px에서 192px, 헤드라인과 서브타이틀 사이 35px, 서브타이틀 아래에서 콘텐츠 시작선까지 48px이다.
- 본문 `.body`(콘텐츠 영역): top `--body-top: 15cqw`(240px), bottom `--body-bot: 4.6cqw`(826px에서 끝남, 꼬리말 위), 좌우 4.5cqw로 고정된 상자다. 표지를 뺀 모든 콘텐츠 장이 같은 값을 쓴다. 내용이 넘치면 내용을 줄이거나 다시 배치하고 영역을 늘리지 않는다.
- 정렬 표시: 헤드라인에 `data-hd="title"`, 서브타이틀에 `data-hd="sub"`, 본문 상자에 `data-hd="body"`를 붙이고, 표지 `.slide`에는 `data-hd-skip`을 붙인다.
- 바닥 `.ft`: 왼쪽 출처 `.src`, 오른쪽 `{회사 이름}`. 슬라이드 안에는 쪽 번호를 두지 않는다. 쪽수는 조작 바에만 보인다.
- 두 칸 비율: 차트 60~62cqw + 오른쪽 패널(레일, 지표, 설명) 나머지. 투명지가 있는 무대 오른쪽에는 색인 탭이 나오므로 칸 사이를 4.2cqw 이상 띄운다.

### 2.4 데코레이션과 시그니처

시그니처는 "레이어 스택"이다. 원본 OHP식 겹침(색을 곱해 섞는 방식)을 쓰지 않고, 제도 도면처럼 같은 좌표에 정합된 투명지를 위에서 내려 덮는다.

- `.ov` 정합 무대. 안에 `.lyr.l0`(현행 밑그림)과 `.sheet[data-l="n"]`(투명지)이 같은 크기로 쌓인다. 지도, 차트는 L0와 모든 투명지가 같은 `viewBox`를 써서 잉크가 정확히 맞는다. 표는 같은 `--cols`와 행 높이로 맞춘다.
- `.reg.tl`, `.reg.br` 맞춤 십자: 무대 왼쪽 위와 오른쪽 아래.
- 투명지 종이 `.sheet::before`: 잉크 영역보다 오른쪽과 아래로 `--i × 0.55cqw` 크게 비어져 나와 몇 장이 겹쳤는지 가장자리로 보인다.
- 색인 탭 `.sheet .fold`: 무대 오른쪽 가장자리에 붙은 청록 탭(L1, L2)이다. 층마다 2.9cqw씩 아래로 내려가 책 색인처럼 보인다.
- 레이어 배지 `.kicker .lv`: 그 슬라이드가 어떤 층을 쓰는지 키커 앞에 L0, L1, L2로 적는다. 밑그림만 쓰는 슬라이드는 `.lv.l0` 하나다.
- 레일 `.rail`: 레이어 칩 `.chip[data-l]`(L0는 `.chip.lock`), 결과 판독 `.readout`(마젠타 왼쪽 띠). 키 안내는 슬라이드 면에 두지 않는다.
- 해칭 패턴: 지도 투명지가 새로 칠하는 면은 45° 빗금(`#hatchT` 청록)으로 그린다. 면을 꽉 채우지 않는다. 간트처럼 아래 막대를 읽어야 하는 면(공사 영향 구간)은 빗금 대신 마젠타 점선 테두리와 8% 옅은 면으로 칠한다.
- 표지 `.cover-stack`: 같은 레이어 스택을 축소판 세 장(L0, L1, L2)으로 보여 준다.

### 2.5 인터랙션

- 넘김: →, Space, PageDown 다음 / ←, PageUp 이전 / Home, End / 무대 오른쪽 절반 클릭 다음, 왼쪽 절반 이전. 칩, 레일, 버튼, 입력 요소 클릭은 넘김에서 뺀다. `window.showSlide(i)`(0부터)를 노출한다.
- 리모컨(클리커) 단계 넘김: 다음 키로 투명지 슬라이드에 들어오면 밑그림만 보인다(`showSlide(i, { build: true })`). 다음 키를 누를 때마다 걷힌 투명지를 낮은 번호부터 한 장씩 덮고, 다 덮이면 다음 장으로 간다(`stepNext()`). 숫자 키가 없는 리모컨으로도 L0, L1, L2 순서로 설명할 수 있다.
- 레이어: 숫자 키 1~9는 현재 슬라이드의 해당 투명지를 올리고 내린다. 0은 밑그림만 남긴다. 칩을 클릭해도 같다. 투명지는 위쪽 경첩(`transform-origin: top`)으로 0.7초 동안 내려 덮이고, 걷을 때는 위로 접혀 사라진다(`.sheet.off`).
- `showSlide(i)`로 직접 열거나 뒤로 돌아오면 모든 투명지가 덮인 완성 상태다. 그래서 정지 화면, 썸네일, 인쇄에서도 결론이 다 보인다.
- 키 안내("다음 키", "숫자 키 1, 2")는 슬라이드 면에 쓰지 않는다. 발표자는 이 문서 §5.4를 본다. 판독값 꺼짐 문구는 키 이름 없이 쓴다(예: "L2 적용 시 개장 후 예측값이 표시됨").
- 판독값: `DATA.scenes[장면].ro`의 함수가 켜진 층 집합을 받아 `[data-ro]` 숫자를 바꾼다. `[data-when="2"]`는 L2가 켜졌을 때만, `[data-when="!2"]`는 꺼졌을 때만 보인다.
- 슬라이드 안에는 쪽 번호와 "/ 10" 같은 총장수를 두지 않는다. 쪽수는 조작 바에만 보인다.
- 쪽 참조도 손으로 쓰지 않는다. 각 `section`에 `id`(예: `s-map`)를 달고, 참조하는 자리에 `<span data-ref="s-map"></span>`을 두면 스크립트가 슬라이드 순서로 "04"를 채운다. 요약의 아젠다 `#idx-list`는 한 단계 더 나아가 슬라이드의 `data-title`, `data-layers`에서 목록 전체를 만든다. 없는 id는 "??"로 나와 바로 보인다.
- 인쇄와 PDF: 모든 슬라이드가 한 쪽씩 나오고, 투명지는 기본 상태(L0, L1, L2 모두 덮임)로 강제된다. PDF 한 쪽에는 완성 상태만 남는다. 어두운 슬라이드는 표지 하나라 인쇄용 밝은 팔레트는 따로 두지 않았다. 어두운 슬라이드를 세 장 이상으로 늘리면 `@media print`에 밝은 대체 팔레트를 넣는다.

## 3. 슬라이드 레이아웃 카탈로그

| # | 레이아웃 | 핵심 클래스 | 시각 형태 | 레이어 |
|---|---|---|---|---|
| 01 | 표지 | `.s-cover`, `.title`, `.csub`, `.meta`, `.cover-stack` | 축소 레이어 스택 | 장식 |
| 02 | 요약 | `.sum`, `.kpis > .kpi(.key)`, `.idx`, `#idx-list` | 지표 카드 4개 + 아젠다 박스(자동 생성. 라벨 "아젠다", 항목마다 `--sheet` 바탕에 1px `--rule` 테두리 박스 하나, 항목 번호 01부터, 장 이름, 레이어 표시. 항목 앞 선, 틱, 점선 리더 없음. 쪽 번호가 아니라 항목 번호다) | 없음 |
| 03 | 현행 시간대 | `.split`, `#hourly`, `.statcol > .stat`, `#roadlist` | 24시간 막대 + 도로별 가는 막대 | L0 |
| 04 | 계획 겹쳐 보기 | `.mapgrid`, `.ov`, `.lyr.l0`, `.sheet[data-l]`, `.rail`, `.readout` | 지도 + 투명지 2장 | L0, L1, L2 |
| 05 | 전후 비교 | `.dumb`, `#dumbbell`, `.newroad`, `.dnote` | 덤벨 차트 + 신설 구간 카드 | 없음 |
| 06 | 시간별 영향 | `.heat`, `.hm > .c(.q1, .q2, .ex, .key)`, `.hsum` | 히트맵 표 + 합계 막대 | 없음 |
| 07 | 요청 반영 원장 | `.ledger-wrap`, `.ledger.ov`, `.lg-row`, `.sheet .new`, `.res` | 원장 표 + 반영 투명지 | L0, L1 |
| 08 | 재원 | `.fund`, 생키 SVG, `.share`, `.bar100` | 사업 항목에서 재원으로 흐름도 | 없음 |
| 09 | 추진 일정 | `.gantt-top`, `#ganttov`, `#gantt-base`, `#gantt-film` | 간트 + 공사 영향 투명지 | L0, L1 |
| 10 | 질의응답, 다음 단계 | `.close`, `.steps > .step(.key)`, `.contact`, `.qa > .q` | 날짜 단계 + Q&A | 없음 |

### 3.1 선택 가이드

- 현행과 계획을 같은 좌표에서 비교해야 하면 04 지도형을 쓴다. 지도 대신 평면도, 노선도, 매장 배치도도 같은 구조다.
- 기존 문서 항목 위에 수정 사항을 덧대야 하면 07 원장형이다. 행 5~7개가 적정이다.
- 시간축 위에 영향 기간이나 제한 구간을 덮으려면 09 간트형이다. 30개월 안팎이 적정이고, 36개월을 넘으면 `X(m)`의 40단위를 줄인다.
- 전후 값만 비교하면 투명지를 쓰지 않고 05 덤벨형을 쓴다. 투명지는 덱 전체에서 2~3장면만 쓴다. 모든 슬라이드에 쓰면 장치가 닳는다.
- 투명지 슬라이드끼리는 붙이지 않는다. 사이에 투명지 없는 슬라이드를 하나 이상 둔다.
- 이웃한 슬라이드는 다른 시각 형태를 쓴다. 03(막대)과 04(지도)처럼 같은 소재라도 형태를 바꾼다.
- 선택 레이아웃 "검토한 대안": 주민은 "왜 이 노선인가"를 먼저 묻는다. 노선이나 부지를 고른 설명회라면 04 다음에 대안 비교 장을 넣는다. 형태는 대안 2~4열 × 기준 4~6행 표(주거지 통과 대수, 길이, 공사비, 공사 기간, 학교·병원 인접 여부)이고, 채택안 열만 청록 테두리로 표시한다. 대안 노선을 지도로 보이려면 04 지도에 L1을 대안별 투명지로 바꿔 쓰되, 같은 덱에 지도형이 두 번 나오지 않게 표 형식을 우선한다.

## 4. 콘텐츠 작성 규칙

### 4.1 헤드라인과 서브타이틀

- 헤드라인 `.h`: 한 주장, 38자 이하(공백 제외), `~함`/`~임`으로 끝낸다. 숫자나 시점을 넣는다. 좋은 예: "가온대로는 1,600대에서 440대로 73% 줄어 감소 폭이 가장 클 전망임". 나쁜 예: "도로별 교통량 변화"(결론 없음), "허브를 통한 교통 개선 효과가 기대됨"(번역투, 숫자 없음).
- 헤드라인은 한 줄을 원칙으로 한다(1600 기준 공백 제외 약 38자 이내, 템플릿 실측). 넘치면 글자를 줄이지 않고, 서브타이틀이나 차트에 이미 있는 기간, 단위, 수식어와 "~을 통해", "~에 따라" 같은 연결구를 빼서 뜻과 핵심 숫자를 지키며 줄인다. 문장을 바꾸면 아젠다, 요약 장에 같은 내용이 있는지 보고 함께 맞춘다. 표지와 마무리 장(data-hd-skip)은 예외다.
- 헤드라인은 모든 콘텐츠 장에서 같은 위치, 같은 크기, 1줄이다.
- 헤드라인이나 콘텐츠 제목과 같은 말을 되풀이하면 그 장은 서브타이틀을 두지 않고 data-hd-nosub를 단다. 단위나 기준 시점처럼 서브타이틀에만 있던 정보는 먼저 차트 제목, 축 라벨, 주석으로 옮긴다. 헤드라인 위치와 콘텐츠 시작선은 다른 장과 같고 서브타이틀 자리는 비워 둔다. 샘플 덱에서는 10장(질의응답, 다음 단계)이 해당한다. 서브타이틀이 두 칸 라벨("다음 단계", "자주 받은 질문")을 되풀이했기 때문이다.
- 서브타이틀 `.sub`: 문장이 아니라 명사형 한 줄이다. 이 장이 무엇을, 어떤 단위로, 언제 기준으로 보여 주는지 적는다. `~함`, `~임`, `~다` 같은 종결을 쓰지 않는다. 40자 안팎, 한 줄. 좋은 예: "주거지 도로 시간대별 화물차 통과량(대, 2026년 10월 평일 평균)", "사업 항목별 사업비와 재원 분담(억 원, %)". 나쁜 예: "하루 4,200대 중 1,150대이며, 시간당 최대는 08시의 610대임"(문장). 근거 숫자와 비교는 서브타이틀이 아니라 콘텐츠 영역(지표 카드 설명, 차트 라벨, 판독값, 주석)에 둔다. 서브타이틀이 없는 콘텐츠 장은 만들지 않는다.
- 표지 덱 제목 `.title`은 명사구다(예: "가온 북부 물류허브 계획"). 주장은 표지 `.csub` 한 문장에 숫자와 함께 담는다.
- 주어와 서술어를 맞추고, "~한 상태임", "~인 구조임", "~한 수준임"처럼 빈 명사로 끝내지 않는다. 동사로 끝낼 수 있으면 `~함`으로 끝낸다(예: "토목 공사는 2027년 2월부터 10개월임"이 아니라 "토목 공사는 2027년 2월부터 10개월간 이어짐"). 본문, 카드, 주석에도 같은 기준을 쓴다.
- 무생물 주어에 사람 동사를 붙이지 않는다. "열쇠는", "갈림길은" 같은 은유 주어, 새로 만든 말을 쓰지 않는다.
- 슬라이드에 보이지 않는 인과는 쓰지 않는다. 총량(gross)과 순증(net), 매출 영향과 이익 영향, 예측값과 측정값을 라벨로 구분한다.
- 예측은 예측으로 쓴다. 개장 후, 개통 후 값은 "줄어들 전망임", "줄어들 것으로 예측함"으로 끝내거나 키커에 "예측"을 단다. "감소함", "옮겨 감"처럼 끝난 사실로 쓰지 않는다. 지도 라벨은 L2 화살표가 실제로 보여 주는 이동("진입로로 이전")만 쓴다.
- 줄어드는 값만 보여 주지 않는다. 권역 전체 총량이 늘면(샘플: 4,200 → 6,000대) 그 숫자와 왜 받아들일 만한지 한 줄을 전후 비교 슬라이드에 두고, Q&A에서도 피하지 않는다.
- 서브타이틀은 그 장의 차트나 표가 다루는 대상만 적는다. 교통 슬라이드에 고용 지표처럼 다른 주제를 붙이지 않는다.
- 줄표(em dash, en dash)는 어디에도 쓰지 않는다. 쉼표, 콜론, 괄호로 끊는다.

### 4.2 레이어 카피

- 레이어 칩 `.nm`은 명사구 12자 이내, `.ds`는 숫자가 든 명사구 한 줄이다.
- 투명지 위 라벨은 바뀐 값만 쓴다("1,600 → 440"). 현행 값은 L0에 이미 있다.
- 판독값 `.readout .d`는 결론 증감 한 줄이고 마젠타다. 꺼진 상태 문구(`.d.muted`)는 무엇을 누르면 되는지 한 줄로 쓴다.

### 4.3 숫자, 단위, 출처

- 단위: "2,480억 원", "1.2조 원"(원 앞 띄움). 대, 명, 곳, 일, 개월, %, km는 붙인다. 모든 축과 범례에 단위를 단다.
- 천 단위 콤마, 증감 부호(-2,700대, -64%)를 쓴다.
- 숫자는 슬라이드 사이에서 맞물린다. 샘플 덱의 맞물림: 도로 4곳 1,600 + 1,300 + 800 + 500 = 4,200대, 개장 후 440 + 510 + 310 + 240 = 1,500대, 주거지 도로에서 진입로로 이전 2,700대, 진입로 4,500 = 2,700 + 1,800, 권역 전체 4,200 → 6,000대(= 1,500 + 4,500, +43%), 등하교 07~09시(2시간) = 07시 540 + 08시 610 = 1,150대(27%), 야간 300대(7%), 소음 초과 13 → 2시간, 사업비 1,860 + 420 + 200 = 2,480억 원, 요청 12건 = 반영 9 + 대안 3, 토목 소음, 먼지 집중 2027.02~11 = 10개월(이후 2028.12까지 건축 공사 잔여 영향을 옅게 표시). 시간 범위는 "07~09시(2시간)"처럼 길이를 함께 쓴다. 하나를 바꾸면 관련 슬라이드를 모두 고친다.
- 출처는 `.ft .src`에 "출처: 기관 또는 부서, 자료명(시점)" 한 줄로 쓴다. 가상 데이터는 "(가상 자료)"를 붙인다. 마지막 슬라이드는 "문의:"로 연락 부서를 적는다.

### 4.4 마무리

- "감사합니다"로 닫지 않는다. 헤드라인은 날짜가 든 다음 행동이고, 왼쪽 `.steps`는 날짜, 할 일, 방식 세 단계, 오른쪽 `.qa`는 주요 질의 3개다. 질문은 명사구로 쓴다("허브 개장 후 화물차 증가 여부"). `.contact`에 담당 부서를 적는다. 실존 기관명, 전화번호, URL은 지어내지 않는다.

## 5. 보존, 교체, 추가

### 5.1 보존

- `:root` 토큰, 폰트 링크, 프레임 CSS(`#sl-169`), 조작 바 스니펫(`.sl-fs`)
- `.slide`, `.hd`, `.body`, `.ft`의 위치 값과 크기 표
- 레이어 엔진(`refreshLayers`, `toggleLayer`, `showSlide`)과 키 처리, `.sheet`, `.fold`, `.reg`, `.chip`, `.readout` 스타일
- 색의 뜻(회색 현행, 청록 변경, 마젠타 결론)

### 5.2 교체

- 모든 헤드라인, 본문, 라벨, 숫자, 출처
- 스크립트 맨 위 `DATA` 블록의 `hourly`, `roads`, `noise`, `gantt`, `scenes`
- 지도 도로는 `drawMap()`이 `DATA.roads`와 `DATA.map`에서 그린다. 곧은 길은 `xb`(남쪽 끝 x), `xt`(북쪽 끝 x)만 적는다. 굽은 길, 방사형 길, 비스듬히 가로지르는 길은 `pts: [[x, y], ...]`(viewBox 960x560 좌표, 남쪽 끝부터 북쪽으로, 2~8점)를 적으면 꺾은선으로 그린다. 라벨 x는 그 높이의 구간에서 보간해 계산한다. 선 굵기 `w = 4 + v / 1600 × 20`, L0 현행 라벨은 도로 남쪽 끝 옆, L2 라벨은 L0 라벨보다 `gap`(24단위 이상) 위다. 라벨 좌표를 손으로 쓰지 않는다. 생키는 손 배치이며 높이 `h = v / 2480 × 400`을 따른다.
- 스크립트가 그리는 차트는 DATA에서 축과 간격을 계산한다. 시간대 막대 `y = 440 - v / max × 390`(max = 최댓값 × 1.12를 100 단위로 올림), 덤벨 `x = 200 + v / max × 620`(max = 현행 최댓값을 600 단위로 올림), 행 간격 `270 / (n - 1)`, 간트 `x = 250 + m × u`(u = 1200 / months, 연월 라벨도 `ym(m)`으로 계산, 막대 끝 개장 마름모는 행의 `mile`, 잔여 영향 구간은 `residual`), 히트맵 열 수 = `hours` 길이, 합계 막대 폭 = 초과 시간 / 현행 최댓값, 진입로 구성 막대와 권역 합계 = `DATA.access`. 숫자만 바꾸면 비율이 맞는다.
- 지도 표기: 왼쪽 아래 모서리(`DATA.map.corner`)에 방위(N), 1km 축척 막대(`DATA.map.km` = 1km당 viewBox 단위), "개략도"를 스크립트가 그린다. 샘플 축척은 진입로 경로 길이 271단위 ÷ 3.2km = 85다. 실제 지도를 넣으면 그 지도의 축척으로 `km`을 바꾸고, 정밀 도면이면 "개략도" 대신 도면 이름을 쓴다. 투명지 색인 탭은 종이 가장자리에서 0.75cqw 떨어진 곳에 서므로, 무대 오른쪽 칸과의 간격을 5cqw 이상 둔다.
- 실제 지도: 사용자의 지도 이미지(PNG, SVG)를 `.lyr.l0`의 svg 안에 `<image href="map.png" x="0" y="0" width="960" height="560">`로 같은 viewBox에 넣고 손그림 블록과 도로를 지운다. L1, L2만 그 이미지 위 좌표를 읽어 SVG로 그린다. 지도를 손으로 다시 그리지 않는다.

### 5.3 추가와 범위

- 투명지는 한 무대에 1~3장이다. 4장부터는 탭과 종이 가장자리가 겹쳐 읽기 어려우니 장면을 둘로 나눈다.
- 덤벨 도로 수 3~6개, 히트맵 행 그룹 2~4개(열 6~12개), 원장 행 4~7개, 간트 행 4~8개(18~48개월), 요약 지표 카드 4개(2×2 고정), Q&A 2~4개, 다음 단계 3~4개가 지원 범위다. 같은 범위를 DATA 블록 위 주석에도 적어 둔다. 넘치면 슬라이드를 나누고, 모자라면 레이아웃을 바꾼다.
- 지역명, 도로명은 6자 이내가 안전하다. 길면 지도 라벨을 두 줄로 나눈다.
- 슬라이드를 늘리거나 옮기면 요약의 아젠다(`#idx-list`)와 쪽 참조는 자동이다. 스크립트가 요약 다음 슬라이드를 차례로 읽어 항목 번호(01부터), 이름(`data-title`), 레이어 표시(`data-layers`, 예: "L0", "L1 L2")를 채운다. 새 슬라이드에는 `data-title`과, 투명지를 쓰면 `data-layers`만 단다. 본문의 쪽 참조는 `data-ref`를 쓴다.
- SVG 안의 한국어 라벨(지명, 축 이름, 단위)은 `.t`(Pretendard)로 쓴다. `.tm`은 숫자와 영문 약어에만 쓴다. 자간이 넓은 라벨용이라 한국어가 벌어져 보이기 때문이다.

### 5.4 발표 방법

- 클리커나 다음 키만 쓸 때: 투명지 슬라이드는 L0만 보인 채 열리고, 누를 때마다 L1, L2가 차례로 덮인 뒤 다음 장으로 간다. 숫자 키 1, 2는 해당 투명지를 올리고 내리며, 0은 밑그림만 남긴다.
- PDF로 발표하거나 배포할 때: 모든 층이 덮인 완성 상태만 나온다. 단계 설명이 필요하면 L0만, L0 + L1, 완성 상태를 각각 저장해 쪽을 나눈다.

## 6. 새 레이아웃 확장 규칙

- 같은 바탕(점 격자 vellum), 같은 머리와 바닥, 같은 `.body` 상자를 쓴다.
- 새 겹침 장면은 `.ov` 안에 `.lyr.l0` + `.sheet[data-l][style="--i:n"]` 구조로 만들고, `.fold`를 단다. 판독값이 있으면 `DATA.scenes`에 이름을 더하고 section에 `data-scene`을 단다.
- 새 카드가 필요하면 `.kpi`(흰 바탕 1px 괘선) 또는 `.newroad`(청록 테두리) 패턴을 빌린다.
- 새 색이 필요해 보이면 `--base-2`, `--teal-2`, `--mag-wash`로 대신한다.
- 확장 예: 매장 재편(L0 현재 매장, L1 통폐합 대상, L2 새 배송 권역), 노선 개편(L0 현행 노선, L1 신설 노선, L2 환승 변화), 학군 조정(L0 현 학구, L1 조정안).

## 7. 작업 절차

1. 브리프에서 청중, 현행 상태, 바뀌는 것, 영향, 완화책, 일정, 다음 행동을 뽑는다.
2. 숫자 맞물림 표를 먼저 만든다(§4.3).
3. 투명지를 쓸 장면 2~3개를 고르고, 무엇이 L0이고 무엇이 L1, L2인지 정한다.
4. 슬라이드마다 보여 줄 한 가지를 정하고 §3 형태를 고른다. 이웃 슬라이드 형태가 겹치지 않는지 본다.
5. `DATA`와 SVG 좌표를 고치고 카피를 쓴다.
6. §9 체크리스트로 확인한다.

## 8. 자주 하는 실수

- 투명지를 꺼진 상태로 시작하게 바꾼다. 정지 화면과 인쇄에서 결론이 사라진다.
- 투명지 잉크를 밑그림과 다른 viewBox나 다른 행 높이로 그려 정합이 어긋난다.
- 마젠타를 여러 곳에 칠한다. 결론 숫자 한 곳만 칠한다.
- 투명지 바탕을 진하게 올려 밑그림이 흐려진다. `--film` 투명도 0.16을 넘기지 않는다.
- 지도 라벨이 도로 선 위에 겹친다. 선 옆으로 옮기거나 흰 바탕 상자를 단다.
- 헤드라인을 `~습니다`로 쓰거나, 서브타이틀을 `~함`/`~임`으로 끝나는 문장으로 쓴다. 서브타이틀은 명사형이다.
- 헤드라인 길이에 따라 본문 시작선이 움직인다. 본문은 언제나 14cqw에서 시작한다.
- 슬라이드 안에 쪽 번호를 둔다(쪽수는 조작 바에만 보인다). "04쪽" 같은 쪽 참조를 손으로 쓴다.
- 슬라이드 면에 "다음 키", "숫자 키 1" 같은 조작 안내를 써서 청중 화면에 남긴다. 안내는 §5.4에만 둔다.
- 히트맵에서 모든 칸에 숫자를 쓴다. 숫자는 기준 초과 칸에만 쓰고(값은 `title`에 남김), 나머지는 색만 칠한다. 개장 후에도 초과하는 칸은 동과 상관없이 모두 마젠타 하나의 규칙으로 칠한다.

## 9. 출력 계약과 자기 검증

출력은 기본으로 HTML 파일 하나다. 외부 글꼴 요청은 Pretendard CDN 하나만 허용한다. `<html lang="ko">`, `<meta charset="utf-8">`, `<title>{덱 이름} - {회사 이름}</title>`을 둔다.

체크리스트:

- [ ] 16:9 무대, `cqw`/`cqh`만 사용, `vw`/`vh` 0개
- [ ] 슬라이드가 하나만 `.active`로 시작, `window.showSlide` 동작
- [ ] 투명지 슬라이드가 덮인 상태로 열리고, 숫자 키와 칩으로 토글되며, 0으로 밑그림만 남음
- [ ] 헤드라인 38자 이하 `~함`/`~임`, 1줄, 모든 콘텐츠 장에서 같은 위치
- [ ] 헤드라인이나 콘텐츠 제목을 되풀이하는 서브타이틀은 지우고 그 장에 data-hd-nosub를 달았음
- [ ] 요약의 아젠다는 항목마다 박스 하나이고, 항목 앞에 선이나 점선 리더가 없음
- [ ] 서브타이틀은 무엇을, 어떤 단위로, 언제 기준으로 보여 주는지 적은 명사형 한 줄
- [ ] 헤드라인 top 74px(2.75cqw, 800), 서브타이틀(1.4cqw, 700, `--ink`)이 헤드라인 아래 35px, 콘텐츠 시작선 48px 위(top 161px)에 있고, 콘텐츠 영역 top 15cqw, bottom 4.6cqw가 모든 콘텐츠 장에서 같음, 콘텐츠 장 헤드라인이 모두 한 줄(공백 제외 약 38자 이내)
- [ ] 이웃 슬라이드의 시각 형태가 모두 다름
- [ ] 마젠타는 슬라이드마다 결론 값 한 곳
- [ ] 모든 축과 범례에 단위, 모든 데이터 슬라이드에 출처
- [ ] 주석과 출처는 12px(굵기 400)로 같고, 그 밖에 1600px 화면에서 15px 미만 글자 없음, 글자 겹침과 잘림 없음
- [ ] 숫자 맞물림 표와 본문 숫자 일치
- [ ] 줄표(em dash, en dash) 0개, `~습니다` 0개(직접 인용, 편지, 사과, 감사 인사 제외)
- [ ] 인쇄 미리보기에서 한 쪽에 한 슬라이드, 투명지 모두 표시, 조작 안내 숨김
- [ ] 다음 키만으로 L0, L1, L2를 차례로 덮고 다음 장으로 넘어감
- [ ] 쪽 참조는 모두 `data-ref`, 예측값은 예측 표현

## 10. PPTX 출력 모드

사용자가 PPTX를 명시하면 python-pptx로 만든다.

- 슬라이드 크기 `Inches(13.333) × Inches(7.5)`(16:9). cqw 환산은 1cqw = 0.1333in = 9.6pt다. 표지 제목 48pt, 헤드라인 26pt, 서브타이틀 13pt, 본문 10~12pt, 라벨 9pt, 출처 7pt로 쓴다.
- 바탕은 `#EEF1EC` 단색(점 격자는 생략), 표지만 `#12201D`.
- 투명지는 장마다 같은 위치의 그룹 도형으로 만든다. L0 그룹 위에 L1, L2 그룹을 올리고, 종이는 흰색 투명도 84% 사각형 + 청록 1pt 테두리, 오른쪽 가장자리에 "L1", "L2" 탭 도형을 단다. 발표 중 토글은 애니메이션 "나타내기(클릭 시)"로 대신하고, 기본 슬라이드에는 모든 층이 보이게 둔다.
- 차트는 가능하면 네이티브 차트(막대, 간트는 누적 막대)로 만들고 색은 토큰만 쓴다. 지도와 생키는 도형으로 그린다.
- 폰트는 숫자와 라벨까지 모두 Pretendard로 지정하고(헤드라인 ExtraBold, 숫자 Bold, 라벨 Medium, 본문 Regular), 없을 때를 대비해 맑은 고딕으로 대체됨을 사용자에게 알린다.
- 출처와 `{회사 이름}` 바닥 줄을 모든 내용 슬라이드에 둔다. 쪽 번호는 넣지 않는다.

## 11. 우선순위

규칙이 부딪히면 다음 순서를 따른다.

1. 사실과 숫자의 정확성, 슬라이드 사이 숫자 일치
2. 정지 화면과 인쇄에서 결론이 보일 것(투명지 기본 덮음)
3. 색의 뜻(회색 현행, 청록 변경, 마젠타 결론)
4. 카피 규칙(`~함`/`~임`, 한 줄 38자, 명사형 서브타이틀, 줄표 금지)
5. 가독성(15px 이상, 겹침 없음)
6. 장식과 애니메이션

## 부록. 공통 화면 규칙 (slide-library 50종 공통)

라이브러리의 모든 템플릿은 같은 화면 규칙을 따른다. 덱을 새로 만들거나 고칠 때도 이 규칙을 지킨다.

- 슬라이드는 언제나 16:9다. 창 비율이 달라도 16:9 무대는 그대로이고, 무대 바깥 여백은 화면에서 검정으로 칠한다. 원래 페이지 배경은 무대 안에만 남는다.
- 우측 하단에 조작 바를 둔다. 순서는 이전 버튼, 쪽수(`3 / 10` 형식), 다음 버튼, 세로 구분선, 전체화면 버튼이다. 어두운 반투명 바탕의 둥근 바이고, 마우스를 움직이면 나타났다가 잠시 뒤 사라진다. 첫 장에서는 이전 버튼이, 마지막 장에서는 다음 버튼이 흐려진다.
- 방향키로 넘기고, F 키로 전체화면을 켜고 끈다. 조작 바 위의 클릭은 슬라이드 넘김으로 전달하지 않는다.
- 인쇄와 PDF 저장에서는 조작 바가 숨고, 한 장이 한 쪽으로 나온다.
- 이 템플릿의 조작 바는 `</body>` 바로 앞의 `<div class="sl-fs sl-nav">` 블록(스타일과 스크립트 포함)이다. 이 블록과 `<style id="sl-169">` 무대 CSS는 고치지 않고 그대로 옮긴다. 쪽수는 화면에 보이는 `.slide`(없으면 `section`)를 세어 스스로 맞추므로, 장을 더하거나 빼도 손댈 곳이 없다.

---

## 부록 A. 원본 템플릿 HTML (`template.html`)

이 HTML이 디자인의 정본이다. 복제한 뒤 내용만 바꾼다.

`````html
<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>주민 설명회 자료 - AI ROASTING</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css">
<style>
/* =========================================================
   오버레이 브리프 (overlay-brief)
   현행 밑그림(L0) 위에 투명 레이어(L1, L2)를 한 장씩 덮어 보이는
   주민 설명회, 이해관계자 브리핑용 템플릿
   ========================================================= */
:root{
  --vellum:#EEF1EC;      /* 바탕: 제도용 투명지 아래 깔린 연회녹색 종이 */
  --vellum-2:#E3E8E3;    /* 패널 바탕, 밑그림 구역 */
  --sheet:#FBFCFA;       /* 흰 카드, 표 바탕 */
  --dot:#C9D1CB;         /* 바탕 점 격자 */
  --ink:#17211E;         /* 본문 잉크 */
  --ink-2:#46524D;       /* 보조 글자 (vellum 위 7.3:1) */
  --ink-3:#56625D;       /* 출처, 축 (vellum 위 5.6:1) */
  --rule:#C3CCC6;        /* 괘선 */
  --base:#8F9A94;        /* L0 현행 밑그림 선 */
  --base-2:#BAC3BE;      /* L0 옅은 면 */
  --teal:#0E6F68;        /* L1, L2 투명지 잉크: 제안, 변경 */
  --teal-2:#7DB7B0;      /* 투명지 옅은 선 */
  --teal-wash:rgba(14,111,104,.10);
  --mag:#B0185E;         /* 유일한 강조색: 결론 숫자 한 곳 */
  --mag-wash:#F4DCE7;
  --night:#12201D;       /* 표지 바탕 */
  --night-2:#1C2E2A;
  --on-night:#EEF3F0;
  --on-night-2:#A9BAB3;
  --film:rgba(250,252,250,.16);   /* 투명지 바탕 (얇은 반투명) */
  --film-edge:rgba(14,111,104,.42);
  --f-sans: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
  --f-num: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
  --f-mono: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
}
*{box-sizing:border-box;margin:0;padding:0}
html,body{background:#0B1513}
body{font-family:var(--f-sans);color:var(--ink);overflow:hidden;word-break:keep-all;-webkit-font-smoothing:antialiased}
.slide{
  position:absolute;inset:0;overflow:hidden;
  background:
    radial-gradient(circle, var(--dot) 0.09cqw, transparent 0.11cqw) 0 0/1.6cqw 1.6cqw,
    var(--vellum);
  opacity:0;visibility:hidden;transition:opacity .45s ease, visibility .45s;
  padding:3.2cqw 4.5cqw 0;
  font-size:1.1cqw;line-height:1.5;
}
.slide.active{opacity:1;visibility:visible}
.num{font-family:var(--f-num); font-variant-numeric: tabular-nums;;font-variant-numeric:tabular-nums;letter-spacing:-.02em}

/* ---------- 머리 ---------- */
.hd{position:relative}
.kicker{font-family:var(--f-mono); font-variant-numeric: tabular-nums;font-size:.98cqw;letter-spacing:.04em;color:var(--ink-3);display:flex;gap:.8cqw;align-items:center;height:1.75cqw}
.kicker .lv{display:inline-block;border:1px solid var(--teal);color:var(--teal);padding:.05cqw .5cqw;border-radius:.2cqw;font-weight:500}
.kicker .lv.l0{border-color:var(--base);color:var(--ink-2)}
.h{font-size:2.75cqw;font-weight:800;letter-spacing:-.035em;line-height:1.2;margin-top:.15cqw;color:var(--ink);max-height:calc(2.75cqw * 1.2 * 2);overflow:hidden}
.sub{font-size:1.4cqw;font-weight:700;color:var(--ink);margin-top:auto;letter-spacing:-.015em;line-height:1.4;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
/* 헤더 블록 높이 고정: 위 3.2cqw부터 --hd-h. 헤드라인은 위에, 서브타이틀은 아래(콘텐츠 바로 위)에 붙음. 콘텐츠 영역은 --body-top부터 --body-bot 위까지 */
:root{--hd-h:11.1cqw;--body-top:15cqw;--body-bot:4.6cqw}
.hd{height:var(--hd-h);display:flex;flex-direction:column;padding-bottom:1.8cqw;margin-top:-.5cqw}
.hd .kicker,.hd .h{flex:none}
.body{position:absolute;left:4.5cqw;right:4.5cqw;top:var(--body-top);bottom:var(--body-bot)}

/* ---------- 바닥 ---------- */
.ft{position:absolute;left:4.5cqw;right:4.5cqw;bottom:1.5cqw;display:flex;justify-content:space-between;align-items:flex-end;font-size:.98cqw;color:var(--ink-3)}
.ft .src{max-width:70cqw;font-size:.75cqw;font-weight:400}
.ft .pg{font-family:var(--f-mono); font-variant-numeric: tabular-nums;letter-spacing:.06em;color:var(--ink-2);display:flex;gap:1.2cqw}

/* =========================================================
   시그니처: 투명 레이어 스택
   .ov = 정합 무대. .lyr.l0 = 현행 밑그림. .sheet = 위에 덮는 투명지.
   투명지는 위쪽 경첩(transform-origin top)으로 내려 덮이고,
   오른쪽 아래로 --i 만큼 종이 가장자리가 비어져 나와 몇 장이 겹쳤는지 보인다.
   잉크는 밑그림과 같은 viewBox로 정확히 정합된다.
   ========================================================= */
.ov{position:relative}
.ov .lyr{position:absolute;inset:0}
.ov svg{display:block;width:100%;height:100%;overflow:visible}
.reg{position:absolute;width:1.4cqw;height:1.4cqw;pointer-events:none}
.reg::before,.reg::after{content:"";position:absolute;background:var(--base)}
.reg::before{left:50%;top:0;bottom:0;width:1px}
.reg::after{top:50%;left:0;right:0;height:1px}
.reg.tl{left:-.7cqw;top:-.7cqw}.reg.br{right:-.7cqw;bottom:-.7cqw}
.sheet{
  --i:1;
  position:absolute;inset:0;
  transform-origin:50% 0;
  transition:transform .7s cubic-bezier(.2,.8,.2,1), opacity .45s ease;
}
.sheet::before{ /* 종이: 잉크 영역보다 오른쪽, 아래로 조금 큼 */
  content:"";position:absolute;left:0;top:0;
  right:calc(var(--i) * -.55cqw);bottom:calc(var(--i) * -.55cqw);
  background:var(--film);
  border:1px solid var(--film-edge);
  box-shadow:0 .5cqw 1.2cqw -1cqw rgba(16,40,36,.45);
  pointer-events:none;
}
.sheet > svg,.sheet > .ink{position:relative;z-index:1}
.sheet::before{z-index:0}
.sheet .fold{ /* 오른쪽 가장자리 색인 탭: 레이어 번호. 층마다 아래로 한 칸씩 내려가 겹친 장수가 보임 */
  position:absolute;z-index:20;
  left:calc(100% + 1.1cqw + .75cqw);top:calc(.8cqw + (var(--i) - 1) * 2.9cqw);
  width:2.6cqw;height:2.4cqw;border-radius:0 .3cqw .3cqw 0;
  background:var(--teal);color:#fff;font-family:var(--f-mono); font-variant-numeric: tabular-nums;font-size:.98cqw;font-weight:500;
  display:flex;align-items:center;justify-content:center;
}
.sheet.off{opacity:0;transform:perspective(90cqw) rotateX(-78deg);pointer-events:none}

/* 레이어 레일 (오른쪽 패널) */
.rail{display:flex;flex-direction:column;gap:.7cqw}
.rail-h{font-family:var(--f-mono); font-variant-numeric: tabular-nums;font-size:.98cqw;letter-spacing:.05em;color:var(--ink-3);border-bottom:1px solid var(--rule);padding-bottom:.5cqw}
.chip{
  appearance:none;border:1px solid var(--rule);background:var(--sheet);
  display:grid;grid-template-columns:2.2cqw 1fr;gap:.2cqw .8cqw;align-items:center;
  padding:.75cqw .9cqw;border-radius:.3cqw;text-align:left;cursor:pointer;
  font-family:var(--f-sans);color:var(--ink);transition:border-color .2s, background .2s;
}
.chip .box{grid-row:span 2;width:2.2cqw;height:2.2cqw;border:1.5px solid var(--teal);border-radius:.2cqw;
  font-family:var(--f-mono); font-variant-numeric: tabular-nums;font-size:.98cqw;color:var(--teal);display:flex;align-items:center;justify-content:center}
.chip .nm{font-size:1.08cqw;font-weight:700;line-height:1.3}
.chip .ds{font-size:.98cqw;color:var(--ink-2);line-height:1.35}
.chip.on{border-color:var(--teal);background:#F3F8F6}
.chip.on .box{background:var(--teal);color:#fff}
.chip.lock{cursor:default}
.chip.lock .box{border-color:var(--base);color:var(--ink-2);background:var(--vellum-2)}
.readout{margin-top:.4cqw;padding:1cqw 1.1cqw;background:var(--sheet);border-left:.3cqw solid var(--mag)}
.readout .lb{font-size:.98cqw;color:var(--ink-2)}
.readout .v{font-family:var(--f-num); font-variant-numeric: tabular-nums;font-size:3.2cqw;font-weight:700;line-height:1.1;letter-spacing:-.03em;color:var(--ink)}
.readout .v small{font-family:var(--f-sans);font-size:1.2cqw;font-weight:600;margin-left:.2cqw}
.readout .d{font-size:1.05cqw;font-weight:700;color:var(--mag)}
.readout .d.muted{color:var(--ink-3);font-weight:500}
.hint{font-family:var(--f-sans);font-size:.98cqw;color:var(--ink-3);line-height:1.5}
/* 조작 안내는 발표자 화면에만. 인쇄와 전체화면(투사)에서는 숨김 */
@media print{ .hint{display:none!important} }
html:fullscreen .hint, html:-webkit-full-screen .hint{display:none!important}

/* SVG 공통 */
.ov svg,.chartbox svg{fill:var(--ink)} /* 글자 기본색은 svg에서 상속, 개별 fill 속성이 우선 */
.t{font-family:var(--f-sans)}
.tm{font-family:var(--f-mono); font-variant-numeric: tabular-nums;}
.tn{font-family:var(--f-num); font-variant-numeric: tabular-nums;;font-variant-numeric:tabular-nums}

/* =========================================================
   01 표지
   ========================================================= */
.s-cover{background:radial-gradient(circle, rgba(169,186,179,.16) 0.09cqw, transparent 0.11cqw) 0 0/1.6cqw 1.6cqw, var(--night);color:var(--on-night)}
.s-cover .lock{font-family:var(--f-mono); font-variant-numeric: tabular-nums;font-size:1cqw;letter-spacing:.24em;color:var(--on-night)}
.s-cover .eyebrow{position:absolute;left:4.5cqw;top:14.5cqw;font-size:1.15cqw;color:var(--on-night-2);letter-spacing:-.01em}
.s-cover .title{position:absolute;left:4.5cqw;top:17.2cqw;font-size:5cqw;font-weight:800;line-height:1.12;letter-spacing:-.05em;width:48cqw}
.s-cover .title em{font-style:normal;color:#8FD0C7}
.s-cover .csub{position:absolute;left:4.5cqw;top:31.4cqw;width:46cqw;font-size:1.45cqw;font-weight:500;line-height:1.45;color:var(--on-night)}
.s-cover .csub b{color:#F08DB7;font-weight:700}
.s-cover .meta{position:absolute;left:4.5cqw;bottom:4.2cqw;display:grid;grid-template-columns:repeat(4,auto);gap:0 3.2cqw}
.s-cover .meta dt{font-size:.98cqw;color:var(--on-night-2)}
.s-cover .meta dd{font-size:1.1cqw;font-weight:600;margin-top:.3cqw}
.cover-stack{position:absolute;right:6cqw;top:8.5cqw;width:36cqw;height:36cqw}
.cover-stack .pl{position:absolute;width:30cqw;height:21cqw;border:1px solid rgba(238,243,240,.4);}
.cover-stack .pl svg{width:100%;height:100%;display:block}
.cover-stack .p0{left:0;top:0;background:#1E302C}
.cover-stack .p1{left:2.6cqw;top:5.6cqw;background:rgba(18,32,29,.62);border-color:rgba(143,208,199,.65)}
.cover-stack .p2{left:5.2cqw;top:11.2cqw;background:rgba(18,32,29,.62);border-color:rgba(143,208,199,.65)}
.cover-stack .tag{position:absolute;left:100%;top:.8cqw;width:2.6cqw;height:2.4cqw;border-radius:0 .3cqw .3cqw 0;background:#8FD0C7;color:var(--night);font-family:var(--f-mono); font-variant-numeric: tabular-nums;font-size:.98cqw;display:flex;align-items:center;justify-content:center;font-weight:500}
.cover-stack .p0 .tag{background:#A9BAB3}
.cover-stack .cap{position:absolute;left:.9cqw;top:.6cqw;background:var(--night);padding:.1cqw .4cqw;z-index:2;font-family:var(--f-mono); font-variant-numeric: tabular-nums;font-size:.98cqw;color:var(--on-night-2)}
.cover-stack .p1 .cap,.cover-stack .p2 .cap{color:#8FD0C7}

/* =========================================================
   02 요약: 숫자 띠 + 아젠다 박스
   ========================================================= */
.sum{display:grid;grid-template-columns:1fr 26cqw;gap:3cqw;height:100%}
.kpis{display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;gap:1.2cqw}
.kpi{background:var(--sheet);border:1px solid var(--rule);padding:1.6cqw 1.8cqw;display:flex;flex-direction:column;justify-content:space-between;position:relative}
.kpi .k{font-family:var(--f-mono); font-variant-numeric: tabular-nums;font-size:.98cqw;color:var(--ink-3);letter-spacing:.03em}
.kpi .v{font-family:var(--f-num); font-variant-numeric: tabular-nums;font-size:4.2cqw;font-weight:700;letter-spacing:-.04em;line-height:1}
.kpi .v small{font-family:var(--f-sans);font-size:1.5cqw;font-weight:700;margin-left:.3cqw;letter-spacing:-.02em}
.kpi .n{font-size:1.08cqw;color:var(--ink-2);line-height:1.45}
.kpi.key{border-color:var(--mag);box-shadow:inset .35cqw 0 0 var(--mag)}
.kpi.key .v{color:var(--mag)}
.kpi .arrow{font-family:var(--f-sans);font-size:2.4cqw;color:var(--ink-3);margin:0 .5cqw;font-weight:400}
.idx{display:flex;flex-direction:column}
.idx .ih{font-family:var(--f-mono); font-variant-numeric: tabular-nums;font-size:1.1cqw;color:var(--ink-3);letter-spacing:.05em;margin-bottom:.4cqw}
.idx ol{list-style:none;display:flex;flex-direction:column;gap:.55cqw}
.idx li{display:grid;grid-template-columns:2.6cqw 1fr auto;align-items:baseline;padding:.8cqw 1.1cqw;background:var(--sheet);border:1px solid var(--rule);font-size:1.2cqw}
.idx li .no{font-family:var(--f-mono); font-variant-numeric: tabular-nums;font-size:1.15cqw;color:var(--ink-3)}
.idx li .lt{font-family:var(--f-mono); font-variant-numeric: tabular-nums;font-size:1.12cqw;color:var(--teal);font-weight:600}
.idx li .lt.l0{color:var(--ink-3)}

/* =========================================================
   03 시간대별 막대 (현행)
   ========================================================= */
.split{display:grid;grid-template-columns:60cqw 1fr;gap:3cqw;height:100%}
.chartbox{position:relative;height:100%}
.chartbox svg{width:100%;height:100%;display:block;overflow:visible}
.statcol{display:flex;flex-direction:column;gap:1cqw}
.stat{padding:.9cqw 0 1cqw;border-top:1px solid var(--rule)}
.stat .k{font-size:1cqw;color:var(--ink-2)}
.stat .v{font-family:var(--f-num); font-variant-numeric: tabular-nums;font-size:2.6cqw;font-weight:700;letter-spacing:-.03em;line-height:1.15}
.stat .v small{font-family:var(--f-sans);font-size:1.15cqw;font-weight:600;margin-left:.2cqw}
.stat.key .v{color:var(--mag)}
.roads{margin-top:.2cqw}
.roads .rh{font-size:1cqw;color:var(--ink-2);margin-bottom:.5cqw}
.road{display:grid;grid-template-columns:6.2cqw 1fr 4.4cqw;align-items:center;gap:.6cqw;font-size:1cqw;margin:.35cqw 0}
.road .bar{height:.9cqw;background:var(--base)}
.road .val{text-align:right;font-family:var(--f-num); font-variant-numeric: tabular-nums;font-weight:600}

/* =========================================================
   04 지도 오버레이
   ========================================================= */
.mapgrid{display:grid;grid-template-columns:60cqw 1fr;gap:5.4cqw;height:100%}
.mapgrid .ov{height:36.4cqw}

/* =========================================================
   05 덤벨 (전후 비교)
   ========================================================= */
.dumb{display:grid;grid-template-columns:62cqw 1fr;gap:3cqw;height:100%}
.newroad{background:var(--sheet);border:1px solid var(--teal);padding:1.4cqw 1.5cqw;position:relative}
.newroad .k{font-family:var(--f-mono); font-variant-numeric: tabular-nums;font-size:.98cqw;color:var(--teal);letter-spacing:.03em}
.newroad .v{font-family:var(--f-num); font-variant-numeric: tabular-nums;font-size:3.4cqw;font-weight:700;color:var(--teal);letter-spacing:-.03em;margin-top:.4cqw;line-height:1.1}
.newroad .v small{font-family:var(--f-sans);font-size:1.3cqw;font-weight:600;margin-left:.2cqw}
.newroad .stk{display:flex;height:2.4cqw;margin:1cqw 0 .6cqw}
.newroad .stk div{display:flex;align-items:center;padding-left:.5cqw;color:#fff;font-size:.98cqw;font-weight:600}
.newroad .lg{font-size:1cqw;color:var(--ink-2);line-height:1.55}
.newroad .lg i{display:inline-block;width:.9cqw;height:.9cqw;margin-right:.4cqw;vertical-align:-.05cqw}
.dnote{margin-top:1.4cqw;font-size:1.05cqw;color:var(--ink-2);line-height:1.55;border-top:2px solid var(--ink);padding-top:.9cqw}
.dnote .k{font-family:var(--f-mono); font-variant-numeric: tabular-nums;font-size:.98cqw;color:var(--ink-3);letter-spacing:.03em}
.dnote .v{font-family:var(--f-num); font-variant-numeric: tabular-nums;font-size:2.4cqw;font-weight:700;color:var(--ink);letter-spacing:-.03em;line-height:1.2;margin:.2cqw 0 .4cqw}
.dnote .v small{font-family:var(--f-sans);font-size:1.15cqw;font-weight:600;margin-left:.2cqw}

/* =========================================================
   06 야간 소음 히트맵
   ========================================================= */
.heat{display:grid;grid-template-columns:1fr 25cqw;gap:3cqw;height:100%}
.hm{display:grid;grid-template-columns:7.5cqw 6.5cqw repeat(var(--hn,8),1fr);gap:.3cqw;align-content:start}
.hm .ch{font-family:var(--f-mono); font-variant-numeric: tabular-nums;font-size:.98cqw;color:var(--ink-3);text-align:center;padding-bottom:.3cqw}
.hm .dong{grid-row:span 2;display:flex;align-items:center;font-size:1.2cqw;font-weight:700;border-top:1px solid var(--ink);padding-top:.2cqw}
.hm .st{display:flex;align-items:center;font-size:1cqw;color:var(--ink-2)}
.hm .c{height:4.35cqw;display:flex;align-items:center;justify-content:center;font-family:var(--f-num); font-variant-numeric: tabular-nums;font-size:1.05cqw;font-weight:500}
.hm .c.q1{background:#E8ECE9;color:var(--ink-3)}
.hm .c.q2{background:#D3DAD5;color:var(--ink-2)}
.hm .c.ex{background:#2B3833;color:#fff;font-size:1.6cqw;font-weight:800;letter-spacing:-.02em}
.hm .c.ex.key{background:var(--mag)}
.hm .gap{grid-column:1/-1;height:.5cqw}
.hlegend{display:flex;gap:2cqw;margin-top:1.2cqw;font-size:1.12cqw;color:var(--ink-2);align-items:center}
.hlegend i{display:inline-block;width:1.5cqw;height:1.5cqw;margin-right:.5cqw;vertical-align:-.3cqw}
.hlegend b{color:var(--ink)}
.hsum .row{display:grid;grid-template-columns:5cqw 1fr;gap:.6cqw;align-items:center;margin:.7cqw 0}
.hsum .nm{font-size:1.05cqw;font-weight:700}
.hsum .bars{display:flex;flex-direction:column;gap:.25cqw}
.hsum .bl{display:flex;align-items:center;gap:.5cqw;height:1.35cqw}
.hsum .b{height:100%;flex:none}
.hsum .b.now{background:#2B3833}
.hsum .b.aft{background:var(--teal-2)}
.hsum .bl em{font-style:normal;font-size:.98cqw;font-family:var(--f-num); font-variant-numeric: tabular-nums;font-weight:600;white-space:nowrap;color:var(--ink-2)}
.hsum .tot{margin-top:1.2cqw;border-top:2px solid var(--ink);padding-top:.8cqw}
.hsum .tot .v{font-family:var(--f-num); font-variant-numeric: tabular-nums;font-size:2.8cqw;font-weight:700;letter-spacing:-.03em}
.hsum .tot .v .key{color:var(--mag)}
.hsum .tot .k{font-size:1cqw;color:var(--ink-2)}
.hsum .rule-note{margin-top:1cqw;font-size:1cqw;color:var(--ink-2);line-height:1.5;background:var(--sheet);padding:.8cqw 1cqw;border-left:.25cqw solid var(--teal)}

/* =========================================================
   07 반영 원장 (표 + 투명지)
   ========================================================= */
.ledger-wrap{display:grid;grid-template-columns:1fr 19cqw;gap:5.2cqw;height:100%}
.ledger{--cols:12cqw 15cqw 1fr 12cqw;position:relative;align-self:start}
.lg-row{display:grid;grid-template-columns:var(--cols);height:5.3cqw;align-items:center;border-bottom:1px solid var(--rule)}
.lg-row.head{height:2.9cqw;border-bottom:2px solid var(--ink);font-family:var(--f-mono); font-variant-numeric: tabular-nums;font-size:.98cqw;color:var(--ink-3);letter-spacing:.03em}
.lg-row.total{height:3.6cqw;border-bottom:none;border-top:2px solid var(--ink);font-weight:700}
.lg-row > div{padding:0 1cqw;font-size:1.1cqw;line-height:1.4}
.lg-row .cat{font-weight:700}
.lg-row .cat small{display:block;font-weight:500;font-size:.98cqw;color:var(--ink-3)}
.lg-row .old{color:var(--ink-2)}
.ledger .base-bg{position:absolute;inset:0;background:var(--sheet)}
.ledger .lyr.l0{position:relative}
.ledger .sheet .ink{position:absolute;inset:0}
.ledger .sheet .lg-row{border-bottom-color:transparent}
.ledger .sheet .lg-row.head{border-bottom-color:transparent}
.ledger .sheet .new{color:var(--teal);font-weight:700;position:relative}
.ledger .sheet .new small{display:block;font-weight:500;color:var(--ink-2);font-size:.98cqw}
.ledger .sheet .new::before{content:"";position:absolute;left:-1.1cqw;top:50%;width:.7cqw;height:1px;background:var(--teal)}
.ledger .sheet .res{font-weight:700;color:var(--teal)}
.ledger .sheet .res .alt{color:var(--ink-2);font-weight:600}
.ledger .sheet .hdnew{color:var(--teal)}
.placeholder{color:var(--ink-3);font-size:1cqw}

/* =========================================================
   08 사업비 흐름 (생키)
   ========================================================= */
.fund{display:grid;grid-template-columns:62cqw 1fr;gap:3cqw;height:100%}
.share{background:var(--sheet);border:1px solid var(--rule);padding:1.4cqw 1.5cqw}
.share .k{font-family:var(--f-mono); font-variant-numeric: tabular-nums;font-size:.98cqw;color:var(--ink-3)}
.share .big{font-family:var(--f-num); font-variant-numeric: tabular-nums;font-size:4.6cqw;font-weight:700;color:var(--mag);letter-spacing:-.04em;line-height:1.1;margin-top:.4cqw}
.share .big small{font-family:var(--f-sans);font-size:1.4cqw;color:var(--ink);font-weight:600;margin-left:.3cqw}
.share .bar100{display:flex;height:2cqw;margin:1.1cqw 0 .8cqw}
.share .bar100 div{height:100%}
.share dl{display:grid;grid-template-columns:1fr auto;gap:.45cqw .8cqw;font-size:1.05cqw}
.share dt i{display:inline-block;width:.9cqw;height:.9cqw;margin-right:.45cqw;vertical-align:-.05cqw}
.share dd{text-align:right;font-family:var(--f-num); font-variant-numeric: tabular-nums;font-weight:600}
.share .fn{margin-top:1.1cqw;font-size:.75cqw;font-weight:400;color:var(--ink-3);line-height:1.5;border-top:1px solid var(--rule);padding-top:.8cqw}

/* =========================================================
   09 일정표 + 공사 영향 투명지
   ========================================================= */
.gantt-top{display:flex;gap:1cqw;align-items:stretch;margin-bottom:1cqw}
.gantt-top .chip{width:26cqw}
.gantt-top .readout{margin:0;flex:0 0 22cqw;display:flex;flex-direction:column;justify-content:center;padding:.5cqw 1.1cqw}
.gantt-top .readout .v{font-size:2.2cqw}
.gantt .ov{height:28.6cqw;margin-right:3.4cqw}

/* =========================================================
   10 마무리
   ========================================================= */
.close{display:grid;grid-template-columns:1fr 1fr;gap:3cqw;height:100%}
.steps{display:flex;flex-direction:column}
.steps .sh,.qa .sh{font-family:var(--f-mono); font-variant-numeric: tabular-nums;font-size:.98cqw;color:var(--ink-3);letter-spacing:.05em;border-bottom:2px solid var(--ink);padding-bottom:.5cqw}
.step{display:grid;grid-template-columns:8.5cqw 1fr;gap:1.2cqw;padding:1.7cqw 0;border-bottom:1px solid var(--rule);align-items:start}
.step .dt{font-family:var(--f-num); font-variant-numeric: tabular-nums;font-weight:700;font-size:1.9cqw;letter-spacing:-.02em;line-height:1.2}
.step .dt small{display:block;font-family:var(--f-mono); font-variant-numeric: tabular-nums;font-weight:400;font-size:.98cqw;color:var(--ink-3);letter-spacing:.02em}
.step.key .dt{color:var(--mag)}
.step .tx b{display:block;font-size:1.35cqw;font-weight:700}
.step .tx span{font-size:1.12cqw;color:var(--ink-2)}
.contact{margin-top:auto;background:var(--sheet);color:var(--ink);border:1px solid var(--rule);border-left:.3cqw solid var(--teal);padding:1.1cqw 1.4cqw;display:grid;grid-template-columns:1fr 1fr;gap:1.4cqw}
.contact .k{font-family:var(--f-mono); font-variant-numeric: tabular-nums;font-size:.98cqw;color:var(--ink-3)}
.contact .v{font-size:1.08cqw;font-weight:600;margin-top:.2cqw;line-height:1.4}
.qa .q{padding:1.8cqw 0 1.8cqw;border-bottom:1px solid var(--rule);display:grid;grid-template-columns:2.6cqw 1fr;gap:.3cqw .6cqw}
.qa .q .mk{font-family:var(--f-num); font-variant-numeric: tabular-nums;font-weight:800;font-size:1.5cqw;color:var(--teal);line-height:1.2}
.qa .q .qq{font-size:1.35cqw;font-weight:700;line-height:1.35}
.qa .q .aa{grid-column:2;font-size:1.12cqw;margin-top:.3cqw;color:var(--ink-2);line-height:1.5}

/* ---------- 인쇄 ---------- */
@media print{
  html,body{background:#fff;overflow:visible}
  .slide{position:relative!important;opacity:1!important;visibility:visible!important;transform:none!important;width:100%;height:100cqh;break-after:page}
  .sheet,.sheet.off{opacity:1!important;transform:none!important}
}
@media (prefers-reduced-motion: reduce){ .slide,.sheet{transition:none} }
</style>
<style id="sl-169">
  /* 16:9 무대 (slide-library). 창 비율과 상관없이 슬라이드를 16:9로 고정하고 남는 곳은 레터박스로 둔다.
     슬라이드 안의 크기 단위는 vw/vh 대신 이 무대 기준인 cqw/cqh를 쓴다. */
  html, body { height: 100%; }
  .sl-frame {
    position: fixed; inset: 0; margin: auto;
    width: min(100vw, calc(100vh * 16 / 9));
    height: min(100vh, calc(100vw * 9 / 16));
    container-type: size;
    contain: layout;
    overflow: hidden;
  }
  /* 전체화면에서는 16:9 바깥 여백을 검정으로 칠한다. */
  html:fullscreen, html:fullscreen body { background: #000 !important; background-image: none !important; }
  html:-webkit-full-screen, html:-webkit-full-screen body { background: #000 !important; background-image: none !important; }
  html:fullscreen body::before, html:fullscreen body::after { display: none !important; }
  html:-webkit-full-screen body::before, html:-webkit-full-screen body::after { display: none !important; }
  /* 인쇄할 때도 배경색과 배경 그래픽을 그대로 찍는다(크롬은 기본으로 꺼져 있음). */
  @media print { html, body, body * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; } }
  @page { size: 1600px 900px; margin: 0; }
  @media print {
    .sl-frame { position: static; width: auto; height: auto; overflow: visible; container-type: normal; }
  }
</style>
<style id="sl-fit">
  /* 축소 무대 (slide-library 공통). 칸이 1600px보다 좁으면 슬라이드를 1600×900으로 그린 뒤 통째로 줄인다.
     글자 크기의 px 하한이 작은 화면에서 넘치지 않게 한다. 배율은 바로 아래 스크립트가 정하고, 인쇄에는 걸리지 않는다. */
  @media screen {
    html.sl-fit:not(.sl-scroll) .sl-frame { left: 50% !important; top: 50% !important; right: auto !important; bottom: auto !important; margin: -450px 0 0 -800px !important; width: 1600px !important; height: 900px !important; transform: scale(var(--sl-k, 1)) !important; transform-origin: 50% 50% !important; }
    html.sl-fit-cell.sl-scroll body { overflow-x: clip !important; }
    html.sl-fit-cell.sl-scroll .sl-frame { width: 1600px !important; margin: 0 calc(50% - 800px) !important; }
    html.sl-fit-cell.sl-scroll .sl-cell { width: 1600px; height: 900px; aspect-ratio: auto; transform: scale(var(--sl-kc, 1)); transform-origin: 50% 0; margin-bottom: calc(900px * (var(--sl-kc, 1) - 1)); }
  }
</style>
<script id="sl-fit-js">
/* 축소 무대 배율 (slide-library 공통). 발표 모드는 창에, 스크롤 모드는 칸에 맞춘다. */
(function () {
  var root = document.documentElement;
  function lim(min, v, max) { return Math.max(min, Math.min(v, max)); }
  function fit() {
    var w = root.clientWidth || innerWidth, h = innerHeight;
    var k = Math.min(w / 1600, h / 900);
    var side = lim(12, w * 0.04, 56), pad = lim(16, w * 0.04, 56);
    var c = Math.min((w - 2 * side) / 1600, (h - 2 * pad) / 900);
    root.style.setProperty('--sl-k', k); root.style.setProperty('--sl-kc', c);
    root.classList.toggle('sl-fit', k < 1); root.classList.toggle('sl-fit-cell', c < 1);
  }
  fit();
  addEventListener('resize', fit);
})();
</script>

</head>
<body>
<div class="sl-frame">

<!-- 01 표지 ============================================== -->
<section class="slide s-cover active" data-title="표지" data-hd-skip>
  <div class="lock">AI ROASTING</div>
  <div class="cover-stack" aria-hidden="true">
    <!-- 표지 축소판: L0 밑그림 위에 L1, L2 투명지가 겹쳐 쌓인 모습 (viewBox 300x210) -->
    <div class="pl p0"><span class="cap">L0 현행</span>
      <svg viewBox="0 0 300 210"><g stroke="#6F807A" fill="none" stroke-width="2"><rect x="20" y="40" width="80" height="140" stroke-dasharray="4 4"/><rect x="110" y="40" width="80" height="140" stroke-dasharray="4 4"/><rect x="200" y="40" width="80" height="140" stroke-dasharray="4 4"/></g><g stroke="#A9BAB3" stroke-width="7"><line x1="60" y1="210" x2="60" y2="20"/><line x1="150" y1="210" x2="150" y2="20"/><line x1="240" y1="210" x2="225" y2="20"/></g></svg><span class="tag">L0</span></div>
    <div class="pl p1"><span class="cap">L1 허브, 전용 진입로</span>
      <svg viewBox="0 0 300 210"><rect x="150" y="40" width="90" height="46" fill="rgba(143,208,199,.35)" stroke="#8FD0C7" stroke-width="2"/><path d="M290 70 L240 70" stroke="#8FD0C7" stroke-width="8" fill="none"/></svg><span class="tag">L1</span></div>
    <div class="pl p2"><span class="cap">L2 개장 후 흐름</span>
      <svg viewBox="0 0 300 210"><path d="M285 205 L285 60" stroke="#8FD0C7" stroke-width="4" stroke-dasharray="8 6" fill="none"/><path d="M285 60 l-8 14 h16z" fill="#8FD0C7"/><g stroke="#8FD0C7" stroke-width="2.5"><line x1="40" y1="200" x2="40" y2="110"/><line x1="130" y1="200" x2="130" y2="110"/></g></svg><span class="tag">L2</span></div>
  </div>
  <p class="eyebrow">가온시, 가람로지스(주) 공동 주민 설명회 · 2026년 12월 4일</p>
  <h1 class="title">가온 북부<br><em>물류허브 계획</em></h1>
  <p class="csub">전용 진입로로 주거지 통과 화물차가 하루 <b>2,700대</b> 줄어들 전망임</p>
  <dl class="meta">
    <div><dt>설명 주체</dt><dd>가온시 물류정책과 · 가람로지스(주)</dd></div>
    <div><dt>장소</dt><dd>새봄동 주민센터 3층</dd></div>
    <div><dt>대상</dt><dd>새봄동, 늘봄동, 버들동 주민</dd></div>
    <div><dt>자료 구분</dt><dd>공개 설명 자료</dd></div>
  </dl>
</section>

<!-- 02 요약 ============================================== -->
<section class="slide" data-title="요약" id="s-sum">
  <header class="hd">
    <p class="kicker"><span>설명 요약 · 개장 후 값은 예측</span></p>
    <h2 class="h" data-hd="title">권역 화물차는 6,000대로 늘지만 주거지 도로 4곳은 모두 줄어들 전망임</h2>
    <p class="sub" data-hd="sub">핵심 지표 4가지와 아젠다(대, 억 원, 개장 후 값은 예측)</p>
  </header>
  <div class="body" data-hd="body">
    <div class="sum">
      <div class="kpis">
        <div class="kpi key"><span class="k">주거지 통과 화물차 증감(예측)</span><div class="v num">-64<small>%</small></div><p class="n">4,200대에서 1,500대로, 권역 증가분 1,800대는 진입로만 이용(첫해 평일 예측)</p></div>
        <div class="kpi"><span class="k">새봄동 야간 소음 기준 초과</span><div class="v num">6<span class="arrow">→</span>1<small>시간</small></div><p class="n">22~06시 중 55dB를 넘는 시간, 개장 후 예측</p></div>
        <div class="kpi"><span class="k">총사업비</span><div class="v num">2,480<small>억 원</small></div><p class="n">가람로지스 1,860억 원(75%), 진입로 공공 재원 620억 원</p></div>
        <div class="kpi"><span class="k">허브 개장</span><div class="v num">2029.03</div><p class="n">토목 공사 10개월은 2027년 2월에 시작</p></div>
      </div>
      <div class="idx">
        <p class="ih">아젠다</p>
        <ol id="idx-list">
          <!-- 손으로 쓰지 않음: 요약 다음 슬라이드마다 항목 번호(01부터), 이름(data-title), 레이어(data-layers)를 박스 하나씩 스크립트가 채움 -->
        </ol>
      </div>
    </div>
  </div>
  <footer class="ft"><span class="src">출처: 가온시 물류정책과, 가람로지스 교통영향 검토(2026년 11월, 가상 자료)</span><span class="pg">AI ROASTING</span></footer>
</section>

<!-- 03 현행: 시간대별 막대 ================================ -->
<section class="slide" data-title="현행 화물차 흐름" data-layers="L0" id="s-now">
  <header class="hd">
    <p class="kicker"><span class="lv l0">L0</span><span>현행 측정 · 시간대별 통과량</span></p>
    <h2 class="h" data-hd="title">주거지 화물차의 27%가 등하교 2시간(07~09시)에 통과함</h2>
    <p class="sub" data-hd="sub">주거지 도로 시간대별 화물차 통과량(대, 2026년 10월 평일 평균)</p>
  </header>
  <div class="body" data-hd="body">
    <div class="split">
      <div class="chartbox" id="hourly"></div>
      <div class="statcol">
        <div class="stat"><div class="k">주거지 도로 통과 화물차</div><div class="v num">4,200<small>대/일</small></div></div>
        <div class="stat key"><div class="k">등하교 07~09시(2시간)</div><div class="v num">1,150<small>대 · 27%</small></div></div>
        <div class="stat"><div class="k">야간 22~06시</div><div class="v num">300<small>대 · 7%</small></div></div>
        <div class="roads"><p class="rh">도로별 하루 통과량(대)</p><div id="roadlist"></div></div>
      </div>
    </div>
  </div>
  <footer class="ft"><span class="src">출처: 가온시 교통량 조사, 주거지 도로 4곳 자동 계수기(2026년 10월 평일 평균, 가상 자료)</span><span class="pg">AI ROASTING</span></footer>
</section>

<!-- 04 지도 오버레이 (시그니처) ========================== -->
<section class="slide" data-title="계획 겹쳐 보기" data-layers="L1 L2" data-scene="map" id="s-map">
  <header class="hd">
    <p class="kicker"><span class="lv l0">L0</span><span class="lv">L1</span><span class="lv">L2</span><span>현행 지도와 계획 레이어 · L2는 예측</span></p>
    <h2 class="h" data-hd="title">북부IC와 허브를 잇는 3.2km 진입로는 주거지를 거치지 않음</h2>
    <p class="sub" data-hd="sub">현행 지도 위 허브 부지, 전용 진입로, 개장 후 흐름 레이어(하루 대수)</p>
  </header>
  <div class="body" data-hd="body">
    <div class="mapgrid">
      <div class="ov">
        <span class="reg tl"></span><span class="reg br"></span>
        <!-- 지도 좌표: viewBox 960x560, 1단위 = 1600px 화면에서 약 1px.
             현행 선 굵기 w = 4 + v / 1600 x 20 (v = 하루 통과 대수)
             실제 지도를 쓸 때: 사용자의 지도 이미지(PNG, SVG)를 아래 L0 svg 안에
             <image href="map.png" x="0" y="0" width="960" height="560" preserveAspectRatio="xMidYMid slice"/>
             로 넣고 손그림 블록, 도로를 지움. 도로 위치를 그 이미지 위에서 읽어 L1, L2만 같은 viewBox로 그림. -->
        <div class="lyr l0">
          <svg viewBox="0 0 960 560" aria-label="현행 지도">
            <rect x="0" y="0" width="960" height="560" fill="#F7F9F7"/>
            <rect x="30" y="24" width="620" height="140" fill="#E3E8E3" stroke="#BAC3BE"/>
            <text class="t" fill="#56625D" x="48" y="52" font-size="17" font-weight="600">북부 산업단지</text>
            <g fill="#EDF1EE" stroke="#8F9A94" stroke-dasharray="6 5" stroke-width="1.5">
              <rect x="40" y="210" width="230" height="270"/>
              <rect x="290" y="210" width="240" height="270"/>
              <rect x="550" y="210" width="240" height="270"/>
            </g>
            <g class="t" font-size="19" font-weight="700" fill="#46524D">
              <text x="56" y="240">버들동</text><text x="384" y="240">새봄동</text><text x="690" y="240">늘봄동</text>
            </g>
            <line x1="900" y1="560" x2="900" y2="20" stroke="#BAC3BE" stroke-width="10"/>
            <text class="t" fill="#2E3A35" x="884" y="545" font-size="17" font-weight="700" text-anchor="end">고속도로</text>
            <circle cx="900" cy="70" r="11" fill="#F7F9F7" stroke="#46524D" stroke-width="3"/>
            <text class="t" x="884" y="40" font-size="17" font-weight="700" text-anchor="end">북부IC</text>
            <!-- 도로 선과 현행 값 라벨은 drawMap()이 DATA.roads에서 그림 (라벨은 도로 남쪽 끝) -->
            <g id="map-l0"></g>
            <text class="t" fill="#2E3A35" x="178" y="552" font-size="16" font-weight="600">남부 국도, 가온IC 방면</text>
          </svg>
        </div>
        <!-- L1: 허브 부지와 전용 진입로 (같은 viewBox로 정합) -->
        <div class="sheet" data-l="1" style="--i:1">
          <svg viewBox="0 0 960 560">
            <defs><pattern id="hatchT" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="10" height="10" fill="rgba(14,111,104,.12)"/><line x1="0" y1="0" x2="0" y2="10" stroke="#0E6F68" stroke-width="2.5"/></pattern></defs>
            <rect x="380" y="44" width="240" height="96" fill="url(#hatchT)" stroke="#0E6F68" stroke-width="2.5"/>
            <rect x="392" y="56" width="180" height="30" fill="#FBFCFA"/>
            <text class="t" x="400" y="78" font-size="18" font-weight="700" fill="#0E6F68">물류허브 부지 12만㎡</text>
            <path d="M889 70 L760 70 L620 96" stroke="#0E6F68" stroke-width="14" fill="none" stroke-linejoin="round"/>
            <path d="M889 70 L760 70 L620 96" stroke="#FBFCFA" stroke-width="2" stroke-dasharray="10 8" fill="none"/>
            <rect x="660" y="102" width="196" height="30" fill="#FBFCFA"/>
            <text class="t" x="668" y="124" font-size="18" font-weight="700" fill="#0E6F68">전용 진입로 3.2km</text>
          </svg>
          <span class="fold">L1</span>
        </div>
        <!-- L2: 개장 후 흐름. 선 굵기 w = 4 + v / 1600 x 20, 고속도로에서 진입로로 이전하는 화살표 -->
        <div class="sheet" data-l="2" style="--i:2">
          <svg viewBox="0 0 960 560">
            <!-- 개장 후 선과 "현행 → 개장 후" 라벨은 drawMap()이 그림. 라벨은 L0 라벨보다 DATA.map.gap 단위(24 이상) 위 -->
            <g id="map-l2"></g>
            <path d="M930 548 L930 104" stroke="#0E6F68" stroke-width="4" stroke-dasharray="12 8" fill="none"/>
            <path d="M930 90 l-9 17 h18z" fill="#0E6F68"/>
            <rect x="772" y="228" width="148" height="50" fill="#FBFCFA" stroke="#B0185E" stroke-width="1.5"/>
            <text class="t" x="782" y="249" font-size="16" font-weight="700" fill="#B0185E">진입로로 이전</text>
            <text class="t tn" x="782" y="270" font-size="17" font-weight="700" fill="#B0185E" id="map-shift"></text>
            <rect x="676" y="142" width="190" height="28" fill="#FBFCFA"/>
            <text class="t" x="684" y="162" font-size="16" font-weight="700" fill="#0E6F68" id="map-acc"></text>
          </svg>
          <span class="fold">L2</span>
        </div>
      </div>
      <div class="rail">
        <p class="rail-h">레이어</p>
        <button class="chip lock" type="button" tabindex="-1"><span class="box">L0</span><span class="nm">현행 화물차 흐름</span><span class="ds">도로 4곳, 하루 4,200대</span></button>
        <button class="chip" type="button" data-l="1"><span class="box">1</span><span class="nm">허브 부지, 전용 진입로</span><span class="ds">북부IC 연결 3.2km 신설</span></button>
        <button class="chip" type="button" data-l="2"><span class="box">2</span><span class="nm">개장 후 화물차 흐름</span><span class="ds">진입로로 이전, 도로별 감소</span></button>
        <div class="readout">
          <p class="lb">주거지 통과 화물차(하루)</p>
          <p class="v num"><span data-ro="trucks">1,500</span><small>대</small></p>
          <p class="d" data-when="2">현행 4,200대 대비 -2,700대(-64%), 예측</p>
          <p class="d muted" data-when="!2">L2 적용 시 개장 후 예측값이 표시됨</p>
        </div>
      </div>
    </div>
  </div>
  <footer class="ft"><span class="src">출처: 가람로지스 교통영향 검토, 개장 후 첫해 평일 예측(2026년 11월, 가상 자료)</span><span class="pg">AI ROASTING</span></footer>
</section>

<!-- 05 덤벨 ============================================== -->
<section class="slide" data-title="도로별 변화" id="s-road">
  <header class="hd">
    <p class="kicker"><span>도로별 하루 화물차 · 현행 측정과 개장 후 예측</span></p>
    <h2 class="h" data-hd="title">가온대로는 1,600대에서 440대로 73% 줄어 감소 폭이 가장 클 전망임</h2>
    <p class="sub" data-hd="sub">도로별 하루 화물차, 현행 측정과 개장 후 예측(대/일)</p>
  </header>
  <div class="body" data-hd="body">
    <div class="dumb">
      <div class="chartbox" id="dumbbell"></div>
      <div>
        <div class="newroad">
          <p class="k">신설 전용 진입로 (주거지 밖)</p>
          <p class="v num">0 → 4,500<small>대/일</small></p>
          <!-- 폭은 DATA.access에서 계산: 이전 / 진입로 합계 x 100% -->
          <div class="stk" id="accessbar"></div>
          <p class="lg"><i style="background:var(--teal)"></i>주거지 도로에서 이전한 물량<br><i style="background:var(--teal-2)"></i>허브 개장으로 새로 발생하는 물량</p>
        </div>
        <div class="dnote" id="areatotal"></div>
      </div>
    </div>
  </div>
  <footer class="ft"><span class="src">출처: 가람로지스 교통영향 검토, 개장 후 첫해 평일 예측(2026년 11월, 가상 자료)</span><span class="pg">AI ROASTING</span></footer>
</section>

<!-- 06 히트맵 ============================================ -->
<section class="slide" data-title="야간 소음" id="s-noise">
  <header class="hd">
    <p class="kicker"><span>야간 22~06시 · 시간별 도로 소음(dB)</span></p>
    <h2 class="h" data-hd="title">새봄동 야간 소음 기준 초과는 하루 6시간에서 1시간으로 줄어들 전망임</h2>
    <p class="sub" data-hd="sub">동별 야간 22~06시 시간별 도로 소음과 55dB 초과 시간(dB, 시간)</p>
  </header>
  <div class="body" data-hd="body">
    <div class="heat">
      <div>
        <div class="hm" id="heatmap"></div>
        <div class="hlegend"><span><i style="background:#2B3833"></i><b>55dB 초과(숫자 표시)</b></span><span><i style="background:var(--mag)"></i>개장 후에도 초과</span><span><i style="background:#D3DAD5"></i>50~55dB</span><span><i style="background:#E8ECE9"></i>50dB 미만</span></div>
      </div>
      <div class="hsum" id="heatsum"></div>
    </div>
  </div>
  <footer class="ft"><span class="src">출처: 가온시 환경관리팀 도로변 소음 측정(2026년 9월), 개장 후 값은 소음 예측 모델(가상 자료)</span><span class="pg">AI ROASTING</span></footer>
</section>

<!-- 07 반영 원장 (표 + 투명지) ========================== -->
<section class="slide" data-title="주민 요청 반영" data-layers="L1" data-scene="ledger" id="s-ledger">
  <header class="hd">
    <p class="kicker"><span class="lv l0">L0</span><span class="lv">L1</span><span>기존 계획과 1차 설명회 반영 레이어</span></p>
    <h2 class="h" data-hd="title">1차 설명회 주민 요청 12건 중 9건을 계획에 반영함</h2>
    <p class="sub" data-hd="sub">분야별 주민 요청 12건의 기존 계획과 반영 결과(1차 설명회, 2026년 9월)</p>
  </header>
  <div class="body" data-hd="body">
    <div class="ledger-wrap">
      <div class="ledger ov">
        <div class="base-bg"></div>
        <div class="lyr l0">
          <div class="lg-row head"><div>분야 (요청)</div><div>기존 계획 L0</div><div></div><div>결과</div></div>
          <div class="lg-row"><div class="cat">소음<small>4건</small></div><div class="old">방음벽 0.8km</div><div class="placeholder"></div><div></div></div>
          <div class="lg-row"><div class="cat">교통 안전<small>3건</small></div><div class="old">신호 개선 2곳</div><div></div><div></div></div>
          <div class="lg-row"><div class="cat">대기<small>2건</small></div><div class="old">측정소 1곳</div><div></div><div></div></div>
          <div class="lg-row"><div class="cat">경관<small>2건</small></div><div class="old">완충 녹지 20m</div><div></div><div></div></div>
          <div class="lg-row"><div class="cat">일자리<small>1건</small></div><div class="old">지역 채용 30%</div><div></div><div></div></div>
          <div class="lg-row total"><div>합계 12건</div><div></div><div></div><div></div></div>
        </div>
        <div class="sheet" data-l="1" style="--i:1">
          <div class="ink">
            <div class="lg-row head"><div></div><div></div><div class="hdnew">L1 1차 설명회 반영</div><div></div></div>
            <div class="lg-row"><div></div><div></div><div class="new">방음벽 1.4km, 야간 진입은 전용 진입로만<small>대안: 허브 지하화 대신 저소음 도크</small></div><div class="res">반영 3 <span class="alt">· 대안 1</span></div></div>
            <div class="lg-row"><div></div><div></div><div class="new">신호 개선 5곳, 학교 앞 07~09시 화물차 통행 제한</div><div class="res">반영 3</div></div>
            <div class="lg-row"><div></div><div></div><div class="new">측정소 3곳, 결과 월 1회 공개</div><div class="res">반영 2</div></div>
            <div class="lg-row"><div></div><div></div><div class="new">완충 녹지 35m<small>대안: 높이 30m 제한 대신 외벽 녹화</small></div><div class="res">반영 1 <span class="alt">· 대안 1</span></div></div>
            <div class="lg-row"><div></div><div></div><div class="new">지역 채용 목표 40%, 분기별 공개<small>대안: 채용 50% 의무화 대신 목표치와 공개</small></div><div class="res"><span class="alt">대안 1</span></div></div>
            <div class="lg-row total"><div></div><div></div><div></div><div class="res">반영 9 <span class="alt">· 대안 3</span></div></div>
          </div>
          <span class="fold">L1</span>
        </div>
      </div>
      <div class="rail">
        <p class="rail-h">레이어</p>
        <button class="chip lock" type="button" tabindex="-1"><span class="box">L0</span><span class="nm">기존 계획</span><span class="ds">2026년 6월 초안</span></button>
        <button class="chip" type="button" data-l="1"><span class="box">1</span><span class="nm">1차 설명회 반영</span><span class="ds">2026년 9월 요청 12건</span></button>
        <div class="readout">
          <p class="lb">요청 반영</p>
          <p class="v num"><span data-ro="adopt">9</span><small>/ 12건</small></p>
          <p class="d" data-when="1">나머지 3건은 대안 제시</p>
          <p class="d muted" data-when="!1">L1 적용 시 반영 결과가 표시됨</p>
        </div>
      </div>
    </div>
  </div>
  <footer class="ft"><span class="src">출처: 1차 주민 설명회 의견 접수 대장(2026년 9월), 가온시 물류정책과 검토(가상 자료)</span><span class="pg">AI ROASTING</span></footer>
</section>

<!-- 08 사업비 흐름 ======================================= -->
<section class="slide" data-title="사업비와 재원" id="s-fund">
  <header class="hd">
    <p class="kicker"><span>총사업비 · 사업 항목에서 재원으로</span></p>
    <h2 class="h" data-hd="title">총사업비 2,480억 원 중 75%를 가람로지스가 부담함</h2>
    <p class="sub" data-hd="sub">사업 항목별 사업비와 재원 분담(억 원, %)</p>
  </header>
  <div class="body" data-hd="body">
    <div class="fund">
      <div class="chartbox">
        <!-- 생키: 세로 400단위 = 2,480억 원, h = v / 2480 x 400 (허브 300, 진입로 100, 가온시 67.7, 국비 32.3).
             왼쪽 노드 x 250, 오른쪽 노드 x 740, viewBox 1000x500 -->
        <svg viewBox="0 0 1000 500" aria-label="사업비 흐름">
          <path d="M262 40 C500 40 500 40 740 40 L740 340 C500 340 500 340 262 340 Z" fill="#B0185E" opacity=".82"/>
          <path d="M262 380 C500 380 500 380 740 380 L740 447.7 C500 447.7 500 447.7 262 447.7 Z" fill="#0E6F68" opacity=".75"/>
          <path d="M262 447.7 C500 447.7 500 467.7 740 467.7 L740 500 C500 500 500 480 262 480 Z" fill="#7DB7B0" opacity=".85"/>
          <rect x="250" y="40" width="12" height="300" fill="#17211E"/>
          <rect x="250" y="380" width="12" height="100" fill="#17211E"/>
          <rect x="740" y="40" width="12" height="300" fill="#17211E"/>
          <rect x="740" y="380" width="12" height="67.7" fill="#17211E"/>
          <rect x="740" y="467.7" width="12" height="32.3" fill="#17211E"/>
          <text class="t" fill="#56625D" x="236" y="18" font-size="16" font-weight="600" text-anchor="end">사업 항목</text>
          <text class="t" fill="#56625D" x="766" y="18" font-size="16" font-weight="600">재원</text>
          <g text-anchor="end">
            <text class="t" x="236" y="180" font-size="19" font-weight="700">허브 건축, 설비</text>
            <text class="t tn" x="236" y="206" font-size="19">1,860억 원</text>
            <text class="t" x="236" y="420" font-size="19" font-weight="700">전용 진입로</text>
            <text class="t tn" x="236" y="446" font-size="19">620억 원</text>
          </g>
          <text class="t" x="766" y="180" font-size="19" font-weight="700" fill="#B0185E">가람로지스</text>
          <text class="t tn" x="766" y="206" font-size="19" fill="#B0185E">1,860억 원</text>
          <text class="t" x="766" y="410" font-size="19" font-weight="700">가온시</text>
          <text class="t tn" x="766" y="434" font-size="19">420억 원</text>
          <text class="t" x="766" y="490" font-size="19"><tspan font-weight="700">국비</tspan> 200억 원</text>
          <text class="t" x="496" y="198" font-size="20" font-weight="700" fill="#FBFCFA" text-anchor="middle">민간 부담 1,860억 원</text>
        </svg>
      </div>
      <div class="share">
        <p class="k">재원별 비중</p>
        <p class="big num">75.0%<small>민간</small></p>
        <!-- 비중 막대 폭 = 재원 / 2,480 x 100% (75.0, 16.9, 8.1) -->
        <div class="bar100"><div style="width:75%;background:var(--mag)"></div><div style="width:16.9%;background:var(--teal)"></div><div style="width:8.1%;background:var(--teal-2)"></div></div>
        <dl>
          <dt><i style="background:var(--mag)"></i>가람로지스</dt><dd>1,860억 원 · 75.0%</dd>
          <dt><i style="background:var(--teal)"></i>가온시</dt><dd>420억 원 · 16.9%</dd>
          <dt><i style="background:var(--teal-2)"></i>국비</dt><dd>200억 원 · 8.1%</dd>
          <dt style="font-weight:700">합계</dt><dd style="font-weight:700">2,480억 원</dd>
        </dl>
        <p class="fn">가온시 420억 원은 2027년 210억 원, 2028년 210억 원으로 나누어 편성함</p>
      </div>
    </div>
  </div>
  <footer class="ft"><span class="src">출처: 가온시, 가람로지스 사업 협약안 재원 분담표(2026년 11월, 가상 자료)</span><span class="pg">AI ROASTING</span></footer>
</section>

<!-- 09 일정표 + 공사 영향 투명지 ======================== -->
<section class="slide" data-title="추진 일정" data-layers="L1" data-scene="gantt" id="s-gantt">
  <header class="hd">
    <p class="kicker"><span class="lv l0">L0</span><span class="lv">L1</span><span>추진 일정과 공사 영향 레이어</span></p>
    <h2 class="h" data-hd="title">소음, 먼지가 집중되는 토목 공사는 2027년 2월부터 10개월간 이어짐</h2>
    <p class="sub" data-hd="sub">공정별 추진 일정과 공사 영향 구간(2027년 1월~2029년 6월)</p>
  </header>
  <div class="body gantt" data-hd="body">
    <div class="gantt-top">
      <button class="chip" type="button" data-l="1"><span class="box">1</span><span class="nm">공사 영향 구간</span><span class="ds">토목 집중 10개월, 이후 잔여 영향</span></button>
      <div class="readout"><p class="lb">소음, 먼지 집중 기간</p><p class="v num"><span data-ro="impact">10</span><small>개월</small></p></div>
    </div>
    <div class="ov" id="ganttov">
      <span class="reg tl"></span><span class="reg br"></span>
      <div class="lyr l0" id="gantt-base"></div>
      <div class="sheet" data-l="1" style="--i:1"><div class="ink" id="gantt-film" style="position:absolute;inset:0"></div><span class="fold">L1</span></div>
    </div>
  </div>
  <footer class="ft"><span class="src">출처: 가람로지스 공정 계획, 가온시 도로과 진입로 공정(2026년 11월, 가상 자료)</span><span class="pg">AI ROASTING</span></footer>
</section>

<!-- 10 마무리 ============================================ -->
<section class="slide" data-title="질의응답, 다음 단계" id="s-next" data-hd-nosub>
  <header class="hd">
    <p class="kicker"><span>질의응답과 다음 단계</span></p>
    <h2 class="h" data-hd="title">12월 18일까지 의견을 받아 2027년 1월 최종안을 확정함</h2>
  </header>
  <div class="body" data-hd="body">
    <div class="close">
      <div class="steps">
        <p class="sh">다음 단계</p>
        <div class="step key"><div class="dt num">12.18<small>2026년</small></div><div class="tx"><b>주민 의견 접수 마감</b><span>설명회 의견함, 가온시 누리집 의견 게시판</span></div></div>
        <div class="step"><div class="dt num">1월 중<small>2027년</small></div><div class="tx"><b>2차 설명회, 최종안 확정</b><span>의견별 반영 여부와 사유를 공개함</span></div></div>
        <div class="step"><div class="dt num">2월<small>2027년</small></div><div class="tx"><b>토목 공사 착공</b><span>측정소 3곳 결과를 월 1회 공개함</span></div></div>
        <div class="contact">
          <div><p class="k">가온시</p><p class="v">물류정책과 허브사업팀</p></div>
          <div><p class="k">가람로지스(주)</p><p class="v">지역협력팀</p></div>
        </div>
      </div>
      <div class="qa">
        <p class="sh">주요 질의와 답변</p>
        <div class="q"><span class="mk">Q</span><p class="qq">허브 개장 후 화물차 증가 여부</p><p class="aa">권역 전체는 하루 4,200대에서 6,000대로 늘지만 증가분은 전용 진입로만 이용함. 주거지 도로는 1,500대로 줄어들 전망임</p></div>
        <div class="q"><span class="mk">Q</span><p class="qq">공사 중 소음과 먼지 관리 방안</p><p class="aa">토목 공사 10개월 동안 측정소 3곳 결과를 월 1회 공개하고, 공사 차량은 임시 도로만 이용함</p></div>
        <div class="q"><span class="mk">Q</span><p class="qq">지역 주민 채용 규모</p><p class="aa">상시 고용 640명 중 40%(256명)를 지역 주민으로 채용할 계획이며, 달성률은 분기별로 공개함</p></div>
      </div>
    </div>
  </div>
  <footer class="ft"><span class="src">문의: 가온시 물류정책과, 가람로지스 지역협력팀 (설명회 자료는 가온시 누리집에 게시)</span><span class="pg">AI ROASTING</span></footer>
</section>

</div>
<script>
/* ======================= DATA =======================
   숫자를 바꾸면 본문 카피도 함께 고친다.
   맞물림: 도로 4곳 현행 합 4,200 / 개장 후 합 1,500 / 진입로로 이전 2,700
           진입로 4,500 = 이전 2,700 + 허브 신규 1,800
           권역 전체 4,200 → 6,000 (= 주거지 1,500 + 진입로 4,500, +43%)
           시간대 합 4,200, 07시 540 + 08시 610 = 1,150 (27%), 22~05시 합 300 (7%)
           야간 초과 시간 새봄 6→1, 늘봄 4→0, 버들 3→1, 합 13→2
           사업비 1,860 + 420 + 200 = 2,480억 원
   지원 범위(차트가 개수에서 간격과 축을 계산함):
           hourly 24칸 고정, 축 최대 = 최댓값 x 1.12를 100 단위로 올림
           roads 3~6개(덤벨 행 간격 = 270 / (n - 1)), 축 최대 = 최댓값을 600 단위로 올림
           noise 행 그룹 2~4개, 시간 열 6~12개
           gantt 행 4~8개, 18~48개월(한 달 폭 = 1200 / months), mile = 막대 끝 개장 마름모
           map: 도로마다 xb(남쪽 끝 x), xt(북쪽 끝 x)의 직선, 또는 pts: [[x, y], ...] 점열(남쪽 끝부터, 2~8점)로
                굽은 길, 방사형 길을 그림. L2 라벨은 L0 라벨보다 gap(24 이상) 위
   ==================================================== */
const DATA = {
  hourly: [20,15,15,20,40,90,260,540,610,330,250,220,180,210,230,240,230,200,150,110,80,60,50,50],
  peak: [7, 8],
  access: { shifted: 2700, newHub: 1800 },   // 진입로 = 주거지 도로에서 이전 + 허브 신규
  areaNow: 4200,                              // 권역 전체 현행 = 주거지 도로 합
  roads: [
    { name: '가온대로', now: 1600, after: 440, xb: 360, xt: 360 },
    { name: '새봄로',   now: 1300, after: 510, xb: 470, xt: 460 },
    { name: '늘봄로',   now: 800,  after: 310, xb: 700, xt: 600 },
    { name: '버들로',   now: 500,  after: 240, xb: 155, xt: 155 }
  ],
  map: { yb: 560, yt: 164, labelY: 500, gap: 150,   // 지도 도로: 남쪽 끝 yb, 북쪽 끝 yt, L0 라벨 기준선, L2 라벨 간격
         km: 85,              // 축척: 1km당 viewBox 단위 = 진입로 경로 길이 271 ÷ 3.2km. 실제 지도를 쓰면 그 지도의 축척으로 바꿈
         corner: [16, 488] }, // 방위, 축척, "개략도" 표기 자리(왼쪽 위 기준점)
  noise: { hours: ['22','23','00','01','02','03','04','05'], limit: 55, rows: [
    { dong: '새봄동', now: [58,57,56,54,53,56,59,61], after: [52,51,50,49,48,50,53,57] },
    { dong: '늘봄동', now: [57,56,54,52,51,53,57,59], after: [51,50,49,47,47,48,52,54] },
    { dong: '버들동', now: [55,56,53,51,50,52,56,58], after: [50,49,48,47,46,48,51,56] }
  ], keyDong: '새봄동' },
  gantt: { start: [2027, 1], months: 30, rows: [
    { name: '최종안 확정, 인허가', s: 0, e: 0 },
    { name: '토목, 부지 조성', s: 1, e: 10 },
    { name: '전용 진입로 공사', s: 5, e: 17 },
    { name: '허브 건축, 설비', s: 9, e: 23 },
    { name: '시운전 후 허브 개장', s: 24, e: 25, mile: 26 },
    { name: '소음, 대기 측정 공개', s: 1, e: 29, dotted: true }
  ], impact: { s: 1, e: 10 }, residual: { s: 11, e: 23 }, open: 17 },
  scenes: {
    map:    { ro: { trucks: on => on.has(2) ? '1,500' : '4,200' } },
    ledger: { ro: { adopt: on => on.has(1) ? '9' : '0' } },
    gantt:  { ro: { impact: on => on.has(1) ? '10' : '-' } }
  }
};

const NS = 'http://www.w3.org/2000/svg';
const fmt = n => n.toLocaleString('en-US');
const pad2 = n => String(n).padStart(2, '0');
function el(tag, attrs, text) {
  const e = document.createElementNS(NS, tag);
  if (attrs.class && /\btm\b/.test(attrs.class) && !attrs.fill) attrs.fill = '#56625D';
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  if (text != null) e.textContent = text;
  return e;
}

/* ---- 03 시간대별 막대: viewBox 960x520, y = 440 - v / max x 390,
        max = ceil(최댓값 x 1.12 / 100) x 100 (샘플 610 → 700), 눈금 200 간격 ---- */
(function drawHourly() {
  const box = document.getElementById('hourly'); if (!box) return;
  const vmax = Math.max(...DATA.hourly);
  const W = 960, H = 520, x0 = 64, x1 = 950, y0 = 440, max = Math.ceil(vmax * 1.12 / 100) * 100, sc = 390 / max;
  const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, 'aria-label': '시간대별 주거지 화물차' });
  const bw = (x1 - x0) / DATA.hourly.length;
  // 야간 띠 (22~06시)
  svg.appendChild(el('rect', { x: x0, y: 40, width: bw * 6, height: y0 - 40, fill: '#E3E8E3' }));
  svg.appendChild(el('rect', { x: x0 + bw * 22, y: 40, width: bw * 2, height: y0 - 40, fill: '#E3E8E3' }));
  svg.appendChild(el('text', { x: x0 + 8, y: 62, class: 't', fill: '#56625D', 'font-size': 16, 'font-weight': 600 }, '야간 22~06시'));
  const tk = []; for (let v = 0; v <= max; v += 200) tk.push(v);
  tk.forEach(v => {
    const y = y0 - v * sc;
    svg.appendChild(el('line', { x1: x0, x2: x1, y1: y, y2: y, stroke: '#C3CCC6', 'stroke-width': v ? 1 : 1.5 }));
    svg.appendChild(el('text', { x: x0 - 10, y: y + 5, class: 'tm', 'font-size': 16, 'text-anchor': 'end' }, fmt(v)));
  });
  svg.appendChild(el('text', { x: x0 - 10, y: 22, class: 't', fill: '#56625D', 'font-size': 16, 'text-anchor': 'start' }, '단위: 대/시간'));
  DATA.hourly.forEach((v, h) => {
    const pk = DATA.peak.includes(h);
    const x = x0 + h * bw + 5, hh = v * sc;
    svg.appendChild(el('rect', { x, y: y0 - hh, width: bw - 10, height: hh, fill: pk ? '#B0185E' : '#8F9A94' }));
    if (pk) svg.appendChild(el('text', { x: x + (bw - 10) / 2, y: y0 - hh - 10, class: 't tn', 'font-size': 18, 'font-weight': 700, fill: '#B0185E', 'text-anchor': 'middle' }, fmt(v)));
    if (h % 3 === 0 || pk) svg.appendChild(el('text', { x: x + (bw - 10) / 2, y: y0 + 26, class: 'tm', 'font-size': 16, 'text-anchor': 'middle', fill: pk ? '#B0185E' : '#56625D' }, String(h).padStart(2, '0')));
  });
  svg.appendChild(el('text', { x: x1, y: y0 + 54, class: 't', fill: '#56625D', 'font-size': 16, 'text-anchor': 'end' }, '시각(시)'));
  // 등하교 괄호 (DATA.peak 구간 위)
  const p0 = Math.min(...DATA.peak), pn = DATA.peak.length, pv = Math.max(...DATA.peak.map(h => DATA.hourly[h]));
  const psum = DATA.peak.reduce((a, h) => a + DATA.hourly[h], 0);
  const px = x0 + p0 * bw + 2, pw = bw * pn - 4, by = y0 - pv * sc - 44;
  svg.appendChild(el('path', { d: `M${px} ${by + 10} V${by} H${px + pw} V${by + 10}`, stroke: '#B0185E', 'stroke-width': 2, fill: 'none' }));
  svg.appendChild(el('text', { x: px + pw + 12, y: by + 6, class: 't', 'font-size': 18, 'font-weight': 700, fill: '#B0185E' }, `등하교 ${pad2(p0)}~${pad2(p0 + pn)}시(${pn}시간) ${fmt(psum)}대`));
  box.appendChild(svg);
  // 도로별 목록
  const list = document.getElementById('roadlist');
  const mx = Math.max(...DATA.roads.map(r => r.now));
  DATA.roads.forEach(r => {
    const d = document.createElement('div'); d.className = 'road';
    d.innerHTML = `<span>${r.name}</span><span class="bar" style="width:${(r.now / mx * 100).toFixed(1)}%"></span><span class="val">${fmt(r.now)}</span>`;
    list.appendChild(d);
  });
})();

/* ---- 04 지도 도로: viewBox 960x560. 선 굵기 w = 4 + v / 1600 x 20 (v = 하루 대수).
        도로 x(y) = xb + (xt - xb) x (yb - y) / (yb - yt). L0 라벨은 남쪽 끝(labelY) 오른쪽,
        L2 라벨 상자는 L0 라벨 윗줄보다 gap 단위 위(gap >= 24). 라벨 x = 도로 x + w / 2 + 10 ---- */
(function drawMap() {
  const g0 = document.getElementById('map-l0'), g2 = document.getElementById('map-l2'); if (!g0) return;
  const M = DATA.map, W = v => 4 + v / 1600 * 20;
  // 도로 점열: pts가 있으면 그대로(남쪽 끝부터 북쪽으로), 없으면 xb, xt 두 점의 직선
  const P = r => r.pts || [[r.xb, M.yb], [r.xt, M.yt]];
  // 높이 y에서 도로의 x: y를 품은 구간에서 선형 보간, 범위 밖이면 가까운 끝점
  const xAt = (r, y) => {
    const p = P(r);
    for (let i = 0; i < p.length - 1; i++) {
      const [x1, y1] = p[i], [x2, y2] = p[i + 1];
      if ((y - y1) * (y - y2) <= 0 && y1 !== y2) return x1 + (x2 - x1) * (y - y1) / (y2 - y1);
    }
    return Math.abs(y - p[0][1]) < Math.abs(y - p[p.length - 1][1]) ? p[0][0] : p[p.length - 1][0];
  };
  const D = r => 'M' + P(r).map(q => q.join(' ')).join(' L');
  const gap = Math.max(24, M.gap), y2 = M.labelY - 18 - gap - 46;   // L0 윗줄 top = labelY - 18
  DATA.roads.forEach(r => {
    const w0 = W(r.now), w1 = W(r.after);
    g0.appendChild(el('path', { d: D(r), stroke: '#8F9A94', 'stroke-width': w0.toFixed(1), fill: 'none', 'stroke-linejoin': 'round' }));
    const lx = xAt(r, M.labelY) + w0 / 2 + 10;
    g0.appendChild(el('text', { x: lx, y: M.labelY, class: 't', 'font-size': 16, 'font-weight': 700, fill: '#2E3A35' }, r.name));
    g0.appendChild(el('text', { x: lx, y: M.labelY + 20, class: 't tn', 'font-size': 16, 'font-weight': 600, fill: '#2E3A35' }, fmt(r.now)));
    g2.appendChild(el('path', { d: D(r), stroke: '#0E6F68', 'stroke-width': w1.toFixed(1), fill: 'none', 'stroke-linejoin': 'round' }));
    const bx = xAt(r, y2 + 23) + w0 / 2 + 8;
    g2.appendChild(el('rect', { x: bx, y: y2, width: 74, height: 46, fill: '#FBFCFA' }));
    g2.appendChild(el('text', { x: bx + 6, y: y2 + 19, class: 't tn', 'font-size': 16, 'font-weight': 700, fill: '#0E6F68' }, fmt(r.now)));
    g2.appendChild(el('text', { x: bx + 6, y: y2 + 39, class: 't tn', 'font-size': 16, 'font-weight': 700, fill: '#0E6F68' }, '→ ' + fmt(r.after)));
  });
  // 지도 표기: 방위, 축척 막대(1km = DATA.map.km 단위), "개략도" (왼쪽 아래 모서리)
  const c = M.corner, ink = '#2E3A35';
  g0.appendChild(el('path', { d: `M${c[0] + 8} ${c[1]} l-8 20 l8 -5 l8 5z`, fill: ink }));
  g0.appendChild(el('text', { x: c[0] + 22, y: c[1] + 17, class: 't', 'font-size': 16, 'font-weight': 700, fill: ink }, 'N'));
  const sy = c[1] + 40;
  g0.appendChild(el('path', { d: `M${c[0]} ${sy - 6} V${sy} H${c[0] + M.km} V${sy - 6}`, stroke: ink, 'stroke-width': 2, fill: 'none' }));
  g0.appendChild(el('text', { x: c[0] + M.km + 6, y: sy + 5, class: 't tn', 'font-size': 16, 'font-weight': 600, fill: ink }, '1km'));
  g0.appendChild(el('text', { x: c[0], y: sy + 26, class: 't', 'font-size': 16, 'font-weight': 600, fill: '#56625D' }, '개략도'));
  document.getElementById('map-shift').textContent = fmt(DATA.access.shifted) + '대';
  document.getElementById('map-acc').textContent = `진입로 하루 ${fmt(DATA.access.shifted + DATA.access.newHub)}대`;
})();

/* ---- 05 덤벨: viewBox 990x500, 행 y = 70 + i x gap, gap = 270 / (n - 1) (n = 도로 수 3~6),
        x = 200 + v / max x 620, max = 현행 최댓값을 600 단위로 올림 (샘플 1,600 → 1,800) ---- */
(function drawDumbbell() {
  const box = document.getElementById('dumbbell'); if (!box) return;
  const svg = el('svg', { viewBox: '0 0 990 500', 'aria-label': '도로별 전후 비교' });
  const n = DATA.roads.length, max = Math.ceil(Math.max(...DATA.roads.map(r => r.now)) / 600) * 600;
  const X = v => 200 + v / max * 620, top = 70, gap = 270 / Math.max(1, n - 1);
  const tk = []; for (let v = 0; v <= max; v += 600) tk.push(v);
  tk.forEach(v => {
    svg.appendChild(el('line', { x1: X(v), x2: X(v), y1: 40, y2: 360, stroke: '#C3CCC6' }));
    svg.appendChild(el('text', { x: X(v), y: 386, class: 'tm', 'font-size': 16, 'text-anchor': 'middle' }, fmt(v)));
  });
  svg.appendChild(el('text', { x: X(max), y: 22, class: 't', fill: '#56625D', 'font-size': 16, 'text-anchor': 'end' }, '단위: 대/일'));
  svg.appendChild(el('text', { x: 930, y: 22, class: 't', fill: '#56625D', 'font-size': 16, 'text-anchor': 'middle' }, '변화율'));
  // 범례
  svg.appendChild(el('circle', { cx: 210, cy: 16, r: 8, fill: '#8F9A94' }));
  svg.appendChild(el('text', { x: 224, y: 22, class: 't', 'font-size': 16 }, '현행'));
  svg.appendChild(el('circle', { cx: 290, cy: 16, r: 8, fill: '#0E6F68' }));
  svg.appendChild(el('text', { x: 304, y: 22, class: 't', 'font-size': 16 }, '개장 후'));
  DATA.roads.forEach((r, i) => {
    const y = top + i * gap, pct = -Math.round((r.now - r.after) / r.now * 100);
    const strong = pct <= -60;
    svg.appendChild(el('text', { x: 0, y: y + 7, class: 't', 'font-size': 20, 'font-weight': 700 }, r.name));
    svg.appendChild(el('line', { x1: X(r.after), x2: X(r.now), y1: y, y2: y, stroke: '#BAC3BE', 'stroke-width': 8 }));
    svg.appendChild(el('circle', { cx: X(r.now), cy: y, r: 11, fill: '#8F9A94' }));
    svg.appendChild(el('circle', { cx: X(r.after), cy: y, r: 11, fill: '#0E6F68' }));
    svg.appendChild(el('text', { x: X(r.now), y: y - 20, class: 't tn', 'font-size': 17, 'text-anchor': 'middle', fill: '#46524D' }, fmt(r.now)));
    svg.appendChild(el('text', { x: X(r.after), y: y - 20, class: 't tn', 'font-size': 17, 'font-weight': 700, 'text-anchor': 'middle', fill: '#0E6F68' }, fmt(r.after)));
    svg.appendChild(el('text', { x: 930, y: y + 8, class: 't tn', 'font-size': 22, 'font-weight': 700, 'text-anchor': 'middle', fill: strong ? '#B0185E' : '#46524D' }, pct + '%'));
  });
  const tn = DATA.roads.reduce((a, r) => a + r.now, 0), ta = DATA.roads.reduce((a, r) => a + r.after, 0);
  const yT = 452;
  svg.appendChild(el('line', { x1: 0, x2: 990, y1: yT - 40, y2: yT - 40, stroke: '#17211E', 'stroke-width': 1.5 }));
  svg.appendChild(el('text', { x: 0, y: yT, class: 't', 'font-size': 20, 'font-weight': 800 }, '주거지 합계'));
  svg.appendChild(el('text', { x: 200, y: yT, class: 't tn', 'font-size': 20, 'font-weight': 700 }, `${fmt(tn)} → ${fmt(ta)}대 (-${fmt(tn - ta)}대)`));
  svg.appendChild(el('text', { x: 930, y: yT, class: 't tn', 'font-size': 22, 'font-weight': 700, 'text-anchor': 'middle' }, Math.round((ta - tn) / tn * 100) + '%'));
  box.appendChild(svg);
  // 신설 진입로 구성 막대와 권역 전체 합계 (DATA에서 계산)
  const A = DATA.access, acc = A.shifted + A.newHub, area = ta + acc;
  const sh = (A.shifted / acc * 100).toFixed(1);
  document.getElementById('accessbar').innerHTML =
    `<div style="width:${sh}%;background:var(--teal)">이전 ${fmt(A.shifted)}</div><div style="width:${(100 - sh).toFixed(1)}%;background:var(--teal-2);color:var(--ink)">신규 ${fmt(A.newHub)}</div>`;
  document.getElementById('areatotal').innerHTML =
    `<p class="k">권역 전체 화물차 (주거지 + 진입로)</p>` +
    `<p class="v num">${fmt(DATA.areaNow)} → ${fmt(area)}<small>대/일 (+${Math.round((area - DATA.areaNow) / DATA.areaNow * 100)}%)</small></p>` +
    `<p>늘어나는 ${fmt(A.newHub)}대는 진입 허가 조건으로 진입로만 이용함. 주거지 도로 통과량은 ${fmt(ta)}대로 줄어들 전망임</p>`;
})();

/* ---- 06 히트맵: 열 수는 DATA.noise.hours 길이(--hn), 합계 막대 폭 = 초과 시간 / 현행 최댓값 x 100% ---- */
(function drawHeat() {
  const g = document.getElementById('heatmap'); if (!g) return;
  const N = DATA.noise, cls = v => v > N.limit ? 'ex' : v >= 50 ? 'q2' : 'q1';
  // 숫자는 기준 초과 칸에만 씀. 개장 후에도 초과하는 칸은 동과 상관없이 마젠타(.key)
  const cell = (v, after) => `<div class="c ${cls(v)}${after && v > N.limit ? ' key' : ''}" title="${v}dB">${v > N.limit ? v : ''}</div>`;
  g.style.setProperty('--hn', N.hours.length);
  let h = '<div class="ch"></div><div class="ch"></div>' + N.hours.map(x => `<div class="ch">${x}시</div>`).join('');
  N.rows.forEach((r, i) => {
    if (i) h += '<div class="gap"></div>';
    h += `<div class="dong">${r.dong}</div><div class="st">현행</div>` + r.now.map(v => cell(v, false)).join('');
    h += `<div class="st">개장 후</div>` + r.after.map(v => cell(v, true)).join('');
  });
  g.innerHTML = h;
  const cnt = a => a.filter(v => v > N.limit).length;
  const s = document.getElementById('heatsum');
  let t = '<p class="rail-h">기준 초과 시간(하루)</p>';
  let tn = 0, ta = 0;
  const cmax = Math.max(1, ...N.rows.map(r => cnt(r.now)));
  const bar = (cls, v) => `<div class="bl"><span class="b ${cls}" style="width:${(v / cmax * 75).toFixed(1)}%"></span><em>${v}시간</em></div>`;
  N.rows.forEach(r => {
    const a = cnt(r.now), b = cnt(r.after); tn += a; ta += b;
    t += `<div class="row"><span class="nm">${r.dong}</span><div class="bars">${bar('now', a)}${bar('aft', b)}</div></div>`;
  });
  t += `<div class="tot"><p class="k">세 개 동 합계</p><p class="v num">${tn} → <span class="key">${ta}</span><small style="font-size:1.2cqw;font-family:var(--f-sans);font-weight:600"> 시간</small></p></div>`;
  t += '<p class="rule-note">개장 후 야간 허브 진입 차량은 전용 진입로만 이용함</p>';
  s.innerHTML = t;
})();

/* ---- 09 간트: viewBox 1456x460, x = 250 + m x u, u = 1200 / months (30개월이면 40),
        m = 시작 연월부터 개월 수. 행 높이 = 392 / 행 수 (최대 56) ---- */
(function drawGantt() {
  const base = document.getElementById('gantt-base'), film = document.getElementById('gantt-film'); if (!base) return;
  const G = DATA.gantt, u = 1200 / G.months, X = m => 250 + m * u, rowH = Math.min(56, 392 / G.rows.length), top = 58;
  const s1 = el('svg', { viewBox: '0 0 1456 460', 'aria-label': '추진 일정' });
  s1.appendChild(el('rect', { x: 0, y: 0, width: 1456, height: 460, fill: '#FBFCFA' }));
  // 연도와 분기 축
  for (let m = 0; m <= G.months; m += 3) {
    s1.appendChild(el('line', { x1: X(m), x2: X(m), y1: 40, y2: 450, stroke: m % 12 === 0 ? '#8F9A94' : '#E3E8E3', 'stroke-width': m % 12 === 0 ? 1.5 : 1 }));
  }
  for (let m = 0; m < G.months; m += 12) s1.appendChild(el('text', { x: X(m) + 8, y: 24, class: 't tn', 'font-size': 18, 'font-weight': 700 }, String(G.start[0] + m / 12)));
  for (let m = 0; m < G.months; m += 3) s1.appendChild(el('text', { x: X(m) + u * 1.5, y: 48, class: 'tm', 'font-size': 16, 'text-anchor': 'middle' }, 'Q' + ((m % 12) / 3 + 1)));
  const ym = m => `${G.start[0] + Math.floor((G.start[1] - 1 + m) / 12)}.${pad2((G.start[1] - 1 + m) % 12 + 1)}`;
  const diamond = (svg, m, y) => {
    const cx = X(m) + u / 2;
    svg.appendChild(el('path', { d: `M${cx} ${y + 2} l15 15 l-15 15 l-15 -15z`, fill: '#17211E' }));
    svg.appendChild(el('text', { x: cx + 24, y: y + 23, class: 't tn', 'font-size': 18, 'font-weight': 700 }, `개장 ${ym(m)}`));
  };
  G.rows.forEach((r, i) => {
    const y = top + 14 + i * rowH;
    if (i) s1.appendChild(el('line', { x1: 16, x2: 236, y1: y - (rowH - 36) / 2, y2: y - (rowH - 36) / 2, stroke: '#E3E8E3' }));
    s1.appendChild(el('text', { x: 16, y: y + 22, class: 't', 'font-size': 18, 'font-weight': r.mile != null ? 800 : 600 }, r.name));
    if (r.dotted) {
      s1.appendChild(el('line', { x1: X(r.s), x2: X(r.e + 1), y1: y + 17, y2: y + 17, stroke: '#46524D', 'stroke-width': 3, 'stroke-dasharray': '3 7', 'stroke-linecap': 'round' }));
      s1.appendChild(el('text', { x: X(r.e + 1) - 4, y: y + 6, class: 't', fill: '#56625D', 'font-size': 16, 'text-anchor': 'end' }, '월 1회'));
    } else {
      s1.appendChild(el('rect', { x: X(r.s), y: y + 4, width: (r.e - r.s + 1) * u, height: 28, fill: '#8F9A94' }));
      if (r.s === r.e) s1.appendChild(el('text', { x: X(r.e + 1) + 10, y: y + 24, class: 't tn', 'font-size': 17, 'font-weight': 700 }, ym(r.s)));
      if (r.mile != null) diamond(s1, r.mile, y);
    }
  });
  base.appendChild(s1);
  // L1 투명지: 공사 영향 구간 + 진입로 개통 표시 (같은 viewBox)
  // 영향 구간은 빗금 대신 테두리와 옅은 면(8%)으로 칠해 아래 막대가 가려지지 않게 함
  const s2 = el('svg', { viewBox: '0 0 1456 460' });
  const ix = X(G.impact.s), iw = (G.impact.e - G.impact.s + 1) * u;
  s2.appendChild(el('rect', { x: ix, y: 56, width: iw, height: 394, fill: 'rgba(176,24,94,.08)', stroke: '#B0185E', 'stroke-width': 2.5, 'stroke-dasharray': '10 6' }));
  s2.appendChild(el('rect', { x: ix + 8, y: 404, width: iw - 16, height: 36, fill: '#FBFCFA' }));
  s2.appendChild(el('text', { x: ix + iw / 2, y: 428, class: 't', 'font-size': 18, 'font-weight': 700, fill: '#B0185E', 'text-anchor': 'middle' }, `토목 소음, 먼지 집중 ${ym(G.impact.s)}~${ym(G.impact.e).slice(5)}`));
  // 잔여 영향: 토목 이후 건축 공사 기간. 옅은 점선 면으로 낮은 영향을 표시
  const R = G.residual, rx = X(R.s), rw = (R.e - R.s + 1) * u;
  s2.appendChild(el('rect', { x: rx, y: 56, width: rw, height: 394, fill: 'rgba(176,24,94,.035)', stroke: '#B0185E', 'stroke-width': 1.2, 'stroke-dasharray': '3 6' }));
  s2.appendChild(el('rect', { x: rx + 8, y: 392, width: Math.min(rw - 16, X(G.open + 1) - rx - 16), height: 48, fill: '#FBFCFA' }));
  s2.appendChild(el('text', { x: rx + 16, y: 412, class: 't', 'font-size': 16, 'font-weight': 700, fill: '#B0185E' }, '잔여 영향(건축 공사)'));
  s2.appendChild(el('text', { x: rx + 16, y: 433, class: 't tn', 'font-size': 16, fill: '#B0185E' }, `${ym(R.s)}~${ym(R.e)}`));
  const ox = X(G.open + 1);
  s2.appendChild(el('line', { x1: ox, x2: ox, y1: 56, y2: 450, stroke: '#0E6F68', 'stroke-width': 3 }));
  s2.appendChild(el('rect', { x: ox + 6, y: 386, width: 250, height: 54, fill: '#FBFCFA' }));
  s2.appendChild(el('text', { x: ox + 14, y: 408, class: 't', 'font-size': 17, 'font-weight': 700, fill: '#0E6F68' }, `진입로 개통 ${ym(G.open)}`));
  s2.appendChild(el('text', { x: ox + 14, y: 430, class: 't', 'font-size': 16, fill: '#0E6F68' }, '이후 공사 차량도 진입로 이용'));
  film.appendChild(s2);
})();

/* ======================= 레이어 엔진 ======================= */
function sceneOf(slide) { return slide.dataset.scene && DATA.scenes[slide.dataset.scene]; }
function layersOn(slide) { return new Set([...slide.querySelectorAll('.sheet:not(.off)')].map(s => +s.dataset.l)); }
function refreshLayers(slide) {
  const on = layersOn(slide);
  slide.querySelectorAll('.chip[data-l]').forEach(c => c.classList.toggle('on', on.has(+c.dataset.l)));
  slide.querySelectorAll('[data-when]').forEach(e => {
    const w = e.dataset.when, neg = w[0] === '!', n = +w.replace('!', '');
    e.style.display = (on.has(n) !== neg) ? '' : 'none';
  });
  const sc = sceneOf(slide);
  if (sc && sc.ro) slide.querySelectorAll('[data-ro]').forEach(e => { const f = sc.ro[e.dataset.ro]; if (f) e.textContent = f(on); });
}
function toggleLayer(slide, n, force) {
  const s = slide.querySelector(`.sheet[data-l="${n}"]`); if (!s) return;
  s.classList.toggle('off', force === undefined ? !s.classList.contains('off') : !force);
  refreshLayers(slide);
}
document.querySelectorAll('.slide').forEach(s => refreshLayers(s));
document.querySelectorAll('.chip[data-l]').forEach(c => c.addEventListener('click', e => {
  e.stopPropagation(); toggleLayer(c.closest('.slide'), +c.dataset.l); c.blur();
}));

/* ======================= 슬라이드 넘김 ======================= */
const slides = [...document.querySelectorAll('.slide')];
let cur = 0;
const total = slides.length, pad = n => String(n).padStart(2, '0');
// 쪽 참조: data-ref="섹션 id"를 그 슬라이드의 순서 번호로 채움 (슬라이드를 옮겨도 자동)
document.querySelectorAll('[data-ref]').forEach(r => {
  const k = slides.findIndex(s => s.id === r.dataset.ref);
  r.textContent = k < 0 ? '??' : pad(k + 1);
});
// 요약의 아젠다: 요약 다음 슬라이드를 차례로 항목 번호(01부터), 이름(data-title), 레이어(data-layers) 박스로 나열 (슬라이드를 더하거나 옮겨도 자동)
(function () {
  const ol = document.getElementById('idx-list'); if (!ol) return;
  const k0 = slides.findIndex(s => s.id === 's-sum');
  slides.slice(k0 + 1).forEach((s, j) => {
    const li = document.createElement('li'), ly = s.dataset.layers || '';
    li.innerHTML = `<span class="no">${pad(j + 1)}</span><span>${s.dataset.title || ''}</span><span class="lt${ly === 'L0' ? ' l0' : ''}">${ly}</span>`;
    ol.appendChild(li);
  });
})();
// showSlide(i): 모든 투명지를 덮은 완성 상태로 엶 (정지 화면, 썸네일, 인쇄용)
// showSlide(i, { build: true }): 다음 키로 들어올 때. 밑그림만 두고 다음 키마다 L1, L2를 차례로 덮음
window.showSlide = function (i, opt) {
  i = Math.max(0, Math.min(total - 1, i));
  slides[cur].classList.remove('active');
  cur = i;
  const s = slides[cur];
  const build = opt && opt.build;
  s.querySelectorAll('.sheet').forEach(sh => sh.classList.toggle('off', !!build));
  refreshLayers(s);
  s.classList.add('active');
};
// 다음 키(→, Space, PageDown, 리모컨): 걷힌 투명지가 있으면 낮은 번호부터 한 장 덮고, 다 덮였으면 다음 장
function stepNext() {
  const off = [...slides[cur].querySelectorAll('.sheet.off')].sort((a, b) => a.dataset.l - b.dataset.l);
  if (off.length) toggleLayer(slides[cur], +off[0].dataset.l, true);
  else showSlide(cur + 1, { build: true });
}
document.addEventListener('keydown', e => {
  const t = e.target;
  if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const k = e.key;
  if (k === 'ArrowRight' || k === ' ' || k === 'PageDown') { e.preventDefault(); stepNext(); }
  else if (k === 'ArrowLeft' || k === 'PageUp') { e.preventDefault(); showSlide(cur - 1); }
  else if (k === 'Home') showSlide(0);
  else if (k === 'End') showSlide(total - 1);
  else if (/^[1-9]$/.test(k)) toggleLayer(slides[cur], +k);
  else if (k === '0') slides[cur].querySelectorAll('.sheet').forEach(sh => toggleLayer(slides[cur], +sh.dataset.l, false));
});
document.querySelector('.sl-frame').addEventListener('click', e => {
  if (e.target.closest('.sl-fs, a, button, input, select, textarea, .chip, .rail')) return;
  const r = e.currentTarget.getBoundingClientRect();
  if (e.clientX - r.left > r.width / 2) stepNext(); else showSlide(cur - 1);
});
</script>
<!-- 슬라이드 조작 바 (slide-library 공통). 화면에서는 모든 장을 세로로 쌓아 스크롤로 읽고(스크롤 모드), 전체화면(F 키나 버튼)에서는 한 장씩 넘긴다(발표 모드). ?mode=slide를 붙이면 처음부터 발표 모드다. 이전, 쪽수, 다음, 전체화면 순서다. -->
<div class="sl-fs sl-nav" role="toolbar" aria-label="슬라이드 조작">
  <button class="sl-nav-btn sl-nav-prev" type="button" aria-label="이전 슬라이드" title="이전 (←)">
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 3L5 8l5 5"/></svg>
  </button>
  <span class="sl-nav-count" aria-live="polite"><span class="sl-nav-cur">1</span> / <span class="sl-nav-total">1</span></span>
  <button class="sl-nav-btn sl-nav-next" type="button" aria-label="다음 슬라이드" title="다음 (→)">
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3l5 5-5 5"/></svg>
  </button>
  <span class="sl-nav-div" aria-hidden="true"></span>
  <button class="sl-nav-btn sl-fs-btn" type="button" aria-label="전체화면" title="전체화면 (F)">
    <svg class="sl-fs-on" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 6V2.5H6M10 2.5h3.5V6M13.5 10v3.5H10M6 13.5H2.5V10"/></svg>
    <svg class="sl-fs-off" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 2.5V6H2.5M13.5 6H10V2.5M10 13.5V10h3.5M2.5 10H6v3.5"/></svg>
  </button>
</div>
<style>
  /* 16:9 무대 바깥은 화면에서 언제나 검정이다. 원래 배경은 스크립트가 무대(.sl-frame)로 옮긴다. */
  @media screen {
    html.sl-black, html.sl-black body { background: #000 !important; background-image: none !important; }
    html.sl-black body::before, html.sl-black body::after { display: none !important; }
  }
  .sl-nav { position: fixed; right: 22px; bottom: 22px; z-index: 2147483000; display: flex; align-items: center; gap: 2px; padding: 4px; background: rgba(20, 20, 20, 0.5); -webkit-backdrop-filter: blur(10px); backdrop-filter: blur(10px); border-radius: 13px; box-shadow: 0 4px 16px rgba(0, 0, 0, 0.16); color: #fff; font: 500 13px/1 -apple-system, BlinkMacSystemFont, "Pretendard Variable", "Helvetica Neue", Arial, sans-serif; opacity: 0; pointer-events: none; transform: translateY(6px) scale(0.96); transition: opacity 240ms ease, transform 240ms cubic-bezier(.2,.8,.2,1); user-select: none; -webkit-user-select: none; }
  .sl-nav[data-visible] { opacity: 1; pointer-events: auto; transform: none; }
  .sl-nav-btn { appearance: none; -webkit-appearance: none; border: 0; margin: 0; padding: 0; background: transparent; color: rgba(255, 255, 255, 0.82); width: 30px; height: 30px; border-radius: 9px; display: inline-flex; align-items: center; justify-content: center; cursor: pointer; transition: background 140ms ease, color 140ms ease; }
  .sl-nav-btn:hover { background: rgba(255, 255, 255, 0.14); color: #fff; }
  .sl-nav-btn:disabled { opacity: 0.3; cursor: default; background: transparent; }
  .sl-nav-btn:focus { outline: none; }
  .sl-nav-btn:focus-visible { outline: 2px solid rgba(255, 255, 255, 0.7); outline-offset: 1px; }
  .sl-nav-btn svg { width: 14px; height: 14px; display: block; }
  .sl-nav-count { min-width: 50px; padding: 0 4px; text-align: center; font-variant-numeric: tabular-nums; letter-spacing: 0.02em; color: #fff; white-space: nowrap; }
  .sl-nav-div { width: 1px; height: 16px; margin: 0 3px; background: rgba(255, 255, 255, 0.2); }
  .sl-fs-btn .sl-fs-off, :fullscreen .sl-fs-btn .sl-fs-on { display: none; }
  :fullscreen .sl-fs-btn .sl-fs-off { display: block; }
  :root.sl-fake .sl-fs-btn .sl-fs-on { display: none; }
  :root.sl-fake .sl-fs-btn .sl-fs-off { display: block; }
  /* 스크롤 모드 (slide-library 공통). 장마다 자기 16:9 칸(.sl-cell)을 갖고, 칸이 크기 컨테이너라서 슬라이드 안의 cqw, cqh가 발표 모드와 똑같이 풀린다.
     무대(.sl-frame)의 너비를 칸 너비와 같게 둔다. 무대 너비로 차트 배율을 재는 템플릿(frame.clientWidth)이 그대로 맞는다. */
  @media screen {
    html.sl-pending .sl-frame { visibility: hidden; }
    html.sl-scroll { --sl-side: clamp(12px, 4vw, 56px); --sl-pad: clamp(16px, 4vw, 56px); --sl-gap: clamp(16px, 3vw, 44px); overflow: auto !important; overflow-x: hidden !important; height: auto !important; }
    html.sl-scroll, html.sl-scroll body { background: #121212 !important; background-image: none !important; }
    html.sl-scroll body { overflow: visible !important; height: auto !important; min-height: 100% !important; margin: 0 !important; }
    html.sl-scroll .sl-frame { position: static !important; inset: auto !important; margin: 0 auto !important; width: min(100% - 2 * var(--sl-side), 1600px, (100vh - 2 * var(--sl-pad)) * 16 / 9) !important; width: min(100% - 2 * var(--sl-side), 1600px, (100svh - 2 * var(--sl-pad)) * 16 / 9) !important; height: auto !important; box-sizing: content-box !important; max-width: none !important; max-height: none !important; container-type: normal !important; contain: none !important; overflow: visible !important; transform: none !important; background: none !important; display: flex !important; flex-direction: column !important; align-items: center !important; gap: var(--sl-gap) !important; padding: var(--sl-pad) 0 calc(var(--sl-pad) + 48px) !important; border: 0 !important; }
    html.sl-scroll .sl-frame :has(.sl-cell):not(.sl-cell) { display: contents !important; }
    html.sl-scroll .sl-frame :not(.sl-cell):not(:has(.sl-cell)):not(.sl-cell *):not(svg):not(svg *), html.sl-scroll body > :not(.sl-frame):not(.sl-nav):not(script):not(style):not(link):not(svg) { display: none !important; }
    html.sl-scroll .sl-cell { position: relative; display: block; flex: none; box-sizing: border-box; width: 100%; aspect-ratio: 16 / 9; container-type: size; contain: layout; overflow: hidden; isolation: isolate; scroll-margin-top: var(--sl-pad); box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.07), 0 10px 32px rgba(0, 0, 0, 0.45); }
    html.sl-scroll .sl-cell > .sl-seen { visibility: visible !important; opacity: 1 !important; }
  }
  @media print { .sl-cell { display: contents !important; } }
</style>
<script>
(function () {
  var d = document, root = d.documentElement, W = window;
  var bar = d.querySelector('.sl-nav');
  var frame = d.querySelector('.sl-frame');
  var curEl = bar.querySelector('.sl-nav-cur'), totalEl = bar.querySelector('.sl-nav-total');
  var prevBtn = bar.querySelector('.sl-nav-prev'), nextBtn = bar.querySelector('.sl-nav-next'), fsBtn = bar.querySelector('.sl-fs-btn');

  /* 원래 페이지 배경을 무대로 옮기고, 무대 바깥은 검정으로 칠한다. */
  if (frame) {
    var cs = getComputedStyle(d.body);
    var bg = cs.backgroundColor;
    if (!bg || bg === 'rgba(0, 0, 0, 0)' || bg === 'transparent') bg = getComputedStyle(root).backgroundColor;
    if (!frame.style.backgroundColor && (!bg || bg === 'rgba(0, 0, 0, 0)' || bg === 'transparent')) bg = '#fff';
    if (!frame.style.backgroundColor) frame.style.backgroundColor = bg;
    if (cs.backgroundImage && cs.backgroundImage !== 'none' && !frame.style.backgroundImage) {
      frame.style.backgroundImage = cs.backgroundImage;
      frame.style.backgroundSize = cs.backgroundSize;
      frame.style.backgroundRepeat = cs.backgroundRepeat;
      frame.style.backgroundPosition = cs.backgroundPosition;
    }
    root.classList.add('sl-black');
  }

  /* 템플릿별 설정(없으면 자동). window.SL_SCROLL = { slides, active, reveal(slide, i), go(i), current(), off } */
  var C = W.SL_SCROLL || {};
  var q = (location.search.match(/[?&]mode=(scroll|slide)\b/) || [])[1];
  var canScroll = !!(frame && W.IntersectionObserver && !C.off && q !== 'slide' && (q === 'scroll' || !navigator.webdriver));
  var hasFsApi = !!(root.requestFullscreen || root.webkitRequestFullscreen);
  var scrollOn = false, fake = false, list = [], cells = [], seen = [], act = null, io = null, cur = 0, aim = -1, aimAt = 0, cellBg = '', moved = false;
  if (canScroll) root.classList.add('sl-pending');

  /* 슬라이드 목록과 지금 보이는 슬라이드를 화면 상태에서 읽는다. 템플릿마다 넘김 코드가 달라도 같은 방식으로 동작한다. */
  function slides() {
    var scope = frame || d;
    var all = scope.querySelectorAll(C.slides || '.slide');
    if (!all.length && !C.slides) all = scope.querySelectorAll('section');
    return Array.prototype.filter.call(all, function (el) { return !el.parentElement.closest(C.slides || '.slide'); });
  }
  function shown(el) {
    var s = getComputedStyle(el);
    if (s.display === 'none' || s.visibility === 'hidden' || parseFloat(s.opacity) < 0.5) return false;
    var r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0 && r.bottom > innerHeight * 0.3 && r.top < innerHeight * 0.7 && r.right > innerWidth * 0.3 && r.left < innerWidth * 0.7;
  }
  function isFs() { return !!(d.fullscreenElement || d.webkitFullscreenElement); }
  function clamp(i, n) { return Math.max(0, Math.min(n - 1, i | 0)); }

  /* 발표 모드에서 지금 장 번호와 장 이동. 템플릿이 window.showSlide(i)를 내놓으면 그것을 쓴다. */
  function presIndex() {
    var l = slides(), i;
    if (C.current) return clamp(C.current(), l.length);
    if (act) for (i = 0; i < l.length; i++) if (l[i].classList.contains(act)) return i;
    for (i = 0; i < l.length; i++) if (shown(l[i])) return i;
    return 0;
  }
  function key(k, c) { d.dispatchEvent(new KeyboardEvent('keydown', { key: k, code: k, keyCode: c, which: c, bubbles: true, cancelable: true })); }
  function presGo(i) {
    if (C.go) return C.go(i);
    if (typeof W.showSlide === 'function') return W.showSlide(i);
    var n = slides().length, k;
    for (k = 0; k < n; k++) key('ArrowLeft', 37);
    for (k = 0; k < i; k++) key('ArrowRight', 39);
  }

  /* ===== 스크롤 모드 ===== */
  function mark(s, on) {
    if (act) s.classList.toggle(act, on);
    s.classList.toggle('sl-seen', on);
  }
  /* 장이 처음 화면에 들어올 때 한 번 부른다. 템플릿의 장 진입 코드(카운트업, 차트 그리기)를 돌리되, 슬라이드의 class와 style과 주소는 되돌린다. */
  function reveal(k) {
    if (seen[k]) return;
    seen[k] = true;
    var s = list[k];
    var fn = C.reveal ? function () { C.reveal(s, k); } : (C.reveal !== false && typeof W.showSlide === 'function' ? function () { W.showSlide(k); } : null);
    if (fn) {
      /* 슬라이드 자신과, 이미 본 다른 장의 모든 요소에서 class와 style을 적어 두었다가 되돌린다(다른 장의 애니메이션을 초기화하는 템플릿 대비). */
      var els = [];
      list.forEach(function (el, j) {
        els.push(el);
        if (j !== k && seen[j]) els.push.apply(els, el.querySelectorAll('[class], [style]'));
      });
      var snap = els.map(function (el) { return [el.getAttribute('class'), el.getAttribute('style')]; });
      var y = W.scrollY, url = location.href;
      /* 장 진입 코드 안의 스크롤 호출(scrollTo, scrollIntoView, focus)은 이 동안만 막는다. 진행 중인 부드러운 스크롤이 끊기지 않게 한다. */
      var EP = Element.prototype, HP = HTMLElement.prototype, sv = [W.scrollTo, W.scroll, W.scrollBy, EP.scrollIntoView, HP.focus];
      W.scrollTo = W.scroll = W.scrollBy = EP.scrollIntoView = function () {};
      HP.focus = function () { try { sv[4].call(this, { preventScroll: true }); } catch (e) {} };
      try { fn(); } catch (e) { if (W.console) console.warn('[sl-scroll]', e); }
      W.scrollTo = sv[0]; W.scroll = sv[1]; W.scrollBy = sv[2]; EP.scrollIntoView = sv[3]; HP.focus = sv[4];
      els.forEach(function (el, j) {
        if (el.getAttribute('class') !== snap[j][0]) { if (snap[j][0] == null) el.removeAttribute('class'); else el.setAttribute('class', snap[j][0]); }
        if (el.getAttribute('style') !== snap[j][1]) { if (snap[j][1] == null) el.removeAttribute('style'); else el.setAttribute('style', snap[j][1]); }
      });
      if (location.href !== url) { try { history.replaceState(history.state, '', url); } catch (e) {} }
      if (W.scrollY !== y) W.scrollTo(0, y);
    }
    mark(s, true);
  }
  function onIO(entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting && en.intersectionRatio >= 0.2) reveal(cells.indexOf(en.target));
    });
  }
  function scrollCur() {
    var n = cells.length;
    if (!n) return 0;
    if (W.scrollY + innerHeight >= root.scrollHeight - 2) return n - 1;
    var h = cells[0].getBoundingClientRect().height;
    var line = Math.min(innerHeight * 0.3, h * 0.5), c = 0;
    for (var i = 0; i < n; i++) { if (cells[i].getBoundingClientRect().top <= line) c = i; else break; }
    return c;
  }
  function toCell(i, smooth) {
    var c = cells[clamp(i, cells.length)];
    if (!c) return;
    var reduce = W.matchMedia && W.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var top = c.getBoundingClientRect().top + W.scrollY - (parseFloat(getComputedStyle(c).scrollMarginTop) || 0);
    W.scrollTo({ top: Math.max(0, top), behavior: smooth && !reduce ? 'smooth' : 'auto' });
  }
  function enterScroll(i) {
    if (scrollOn || !canScroll) return;
    list = slides();
    if (!list.length) return;
    scrollOn = true;
    if (seen.length !== list.length) seen = list.map(function () { return false; });
    i = clamp(i, list.length);
    seen[i] = true;
    cells = list.map(function (s) {
      var c = d.createElement('div');
      c.className = 'sl-cell';
      if (cellBg) c.style.cssText = cellBg;
      s.parentNode.insertBefore(c, s);
      c.appendChild(s);
      return c;
    });
    root.classList.add('sl-scroll');
    list.forEach(function (s, k) { mark(s, seen[k]); });
    io = new IntersectionObserver(onIO, { threshold: [0, 0.2, 0.5] });
    cells.forEach(function (c) { io.observe(c); });
    toCell(i, false);
    cur = i;
    W.dispatchEvent(new Event('resize'));
    sync();
  }
  function leaveScroll() {
    if (!scrollOn) return;
    var i = scrollCur();
    io.disconnect();
    cells.forEach(function (c, k) { c.parentNode.replaceChild(list[k], c); });
    cells = [];
    scrollOn = false;
    root.classList.remove('sl-scroll');
    list.forEach(function (s, k) { s.classList.remove('sl-seen'); if (act) s.classList.toggle(act, k === i); });
    W.scrollTo(0, 0);
    presGo(i);
    moved = false;
    setTimeout(function () { if (!scrollOn && !moved && presIndex() !== i) presGo(i); sync(); }, 700);
    W.dispatchEvent(new Event('resize'));
    sync();
  }
  function scrollStep(dir) {
    var base = aim >= 0 && Date.now() - aimAt < 700 ? aim : scrollCur();
    aim = clamp(base + dir, cells.length);
    aimAt = Date.now();
    toCell(aim, true);
  }
  function editable(t) { return t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)); }

  /* 스크롤 모드에서는 템플릿의 넘김 입력(방향키, 휠, 스와이프, 화면 클릭, 해시)을 먼저 가로챈다. 창의 캡처 단계라 템플릿 리스너보다 앞선다. */
  function guard(type, fn) { W.addEventListener(type, function (e) { if (scrollOn) fn(e); }, true); }
  guard('keydown', function (e) {
    if (e.metaKey || e.ctrlKey || e.altKey || editable(e.target)) return;
    var k = e.key;
    if (k === 'f' || k === 'F' || k === 'Escape' || k === 'Tab') return;
    e.stopImmediatePropagation();
    if (k === 'ArrowRight' || k === 'ArrowDown' || k === 'PageDown') { e.preventDefault(); scrollStep(1); show(); }
    else if (k === 'ArrowLeft' || k === 'ArrowUp' || k === 'PageUp') { e.preventDefault(); scrollStep(-1); show(); }
  });
  guard('keyup', function (e) { if (!editable(e.target)) e.stopImmediatePropagation(); });
  /* 발표 모드의 넘김 키는 여기서 한 번에 처리한다. 템플릿마다 듣는 키가 달라도 리모컨(PageUp, PageDown), Space, Home, End가 똑같이 동작한다. */
  W.addEventListener('keydown', function (e) {
    if (scrollOn || !frame || !e.isTrusted || e.metaKey || e.ctrlKey || e.altKey || editable(e.target)) return;
    var k = e.key, n = slides().length, t = e.target;
    if (k === ' ' && t && t.closest && t.closest('button, a, summary, [role="button"]')) return;
    if (/^(Arrow|Page)|^( |Home|End)$/.test(k)) moved = true;
    if (k === 'PageDown' || k === ' ' && !e.shiftKey) step(1);
    else if (k === 'PageUp' || k === ' ') step(-1);
    else if (k === 'Home') presGo(0);
    else if (k === 'End') presGo(n - 1);
    else return;
    e.preventDefault(); e.stopImmediatePropagation();
    show(); setTimeout(sync, 400);
  }, true);
  ['wheel', 'mousewheel', 'touchstart', 'touchmove', 'touchend', 'pointerdown', 'pointerup', 'hashchange'].forEach(function (t) {
    guard(t, function (e) { if (!(e.target && e.target.closest && e.target.closest('.sl-nav'))) e.stopImmediatePropagation(); });
  });
  guard('click', function (e) {
    var t = e.target;
    if (!t || !t.closest || t.closest('.sl-nav') || !frame.contains(t)) return;
    var go = t.closest('[data-go]');
    if (go) { e.preventDefault(); e.stopImmediatePropagation(); toCell(+go.getAttribute('data-go'), true); return; }
    if (!t.closest('a, button, input, select, textarea, label, summary, [role="button"]')) e.stopImmediatePropagation();
  });

  function sync() {
    var l = scrollOn ? list : slides(), c = 0;
    if (scrollOn) c = cur;
    else for (var i = 0; i < l.length; i++) { if (shown(l[i])) { c = i; break; } }
    curEl.textContent = l.length ? c + 1 : 0;
    totalEl.textContent = l.length;
    prevBtn.disabled = c <= 0;
    nextBtn.disabled = c >= l.length - 1;
  }
  function step(dir) {
    if (scrollOn) { scrollStep(dir); return; }
    if (dir > 0) key('ArrowRight', 39); else key('ArrowLeft', 37);
    setTimeout(sync, 60); setTimeout(sync, 400);
  }
  /* 전체화면 API가 없는 기기(아이폰 등)에서는 같은 버튼이 페이지 안에서 발표 모드와 스크롤 모드를 오간다. */
  function toggleFs() {
    if (!hasFsApi) {
      if (!canScroll) return;
      if (scrollOn) { fake = true; leaveScroll(); } else { fake = false; enterScroll(presIndex()); }
      root.classList.toggle('sl-fake', fake);
      return;
    }
    if (isFs()) (d.exitFullscreen || d.webkitExitFullscreen).call(d);
    else (root.requestFullscreen || root.webkitRequestFullscreen).call(root);
  }
  function onFs() {
    if (isFs()) leaveScroll();
    else if (!fake) enterScroll(presIndex());
  }
  d.addEventListener('fullscreenchange', onFs);
  d.addEventListener('webkitfullscreenchange', onFs);
  W.addEventListener('beforeprint', function () { if (scrollOn) { var i = scrollCur(); leaveScroll(); W.__slPrintAt = i + 1; } });
  W.addEventListener('afterprint', function () { if (W.__slPrintAt && !isFs()) { enterScroll(W.__slPrintAt - 1); W.__slPrintAt = 0; } });

  var timer = null;
  function show() {
    sync();
    bar.setAttribute('data-visible', '');
    clearTimeout(timer);
    timer = setTimeout(function () { if (!bar.matches(':hover')) bar.removeAttribute('data-visible'); }, 1800);
  }
  prevBtn.addEventListener('click', function (e) { e.stopPropagation(); e.preventDefault(); prevBtn.blur(); step(-1); show(); });
  nextBtn.addEventListener('click', function (e) { e.stopPropagation(); e.preventDefault(); nextBtn.blur(); step(1); show(); });
  fsBtn.addEventListener('click', function (e) { e.stopPropagation(); e.preventDefault(); fsBtn.blur(); toggleFs(); show(); });
  ['mousedown', 'pointerdown', 'touchstart', 'pointerup', 'mouseup', 'click'].forEach(function (t) {
    bar.addEventListener(t, function (e) { e.stopPropagation(); });
  });
  bar.addEventListener('mouseleave', show);
  d.addEventListener('mousemove', show, { passive: true });
  d.addEventListener('click', function () { setTimeout(sync, 60); setTimeout(sync, 400); });
  d.addEventListener('keydown', function (e) {
    setTimeout(sync, 60); setTimeout(sync, 400);
    if (e.metaKey || e.ctrlKey || e.altKey || editable(e.target)) return;
    if (e.key === 'f' || e.key === 'F') toggleFs();
    else if (e.key === 'Escape' && fake) toggleFs();
  });
  var ticking = 0;
  W.addEventListener('scroll', function () {
    if (!scrollOn || ticking) return;
    ticking = requestAnimationFrame(function () { ticking = 0; var c = scrollCur(); if (c !== cur) { cur = c; sync(); } show(); });
  }, { passive: true });
  W.addEventListener('hashchange', function () { setTimeout(sync, 60); });
  /* 슬라이드의 class나 style이 바뀌면(전환 효과가 끝날 때 포함) 쪽수를 다시 읽는다. */
  var pending = 0;
  function later() { if (!pending) pending = setTimeout(function () { pending = 0; sync(); }, 80); }
  if (W.MutationObserver) new MutationObserver(later).observe(frame || d.body, { subtree: true, attributes: true, attributeFilter: ['class', 'style', 'hidden', 'aria-hidden', 'data-active'] });
  d.addEventListener('transitionend', later, true);
  W.addEventListener('load', sync);

  /* 시작: 템플릿의 나머지 스크립트가 다 돈 뒤(DOMContentLoaded)에 스크롤 모드로 바꾼다. 주소의 #3은 3번째 장에서 시작한다. */
  function start() {
    list = slides();
    act = C.active !== undefined ? C.active : (['active', 'is-active', 'current', 'is-current'].filter(function (c) { return list.some(function (s) { return s.classList.contains(c); }); })[0] || null);
    if (canScroll && !isFs()) {
      var fc = getComputedStyle(frame);
      cellBg = 'background-color:' + fc.backgroundColor + ';' + (fc.backgroundImage !== 'none' ? 'background-image:' + fc.backgroundImage + ';background-size:' + fc.backgroundSize + ';background-repeat:' + fc.backgroundRepeat + ';background-position:' + fc.backgroundPosition + ';' : '');
      var h = (location.hash.match(/^#(\d+)$/) || [])[1];
      enterScroll(h ? h - 1 : presIndex());
    }
    root.classList.remove('sl-pending');
    sync();
  }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', start); else start();
})();
</script>

</body>
</html>
`````
