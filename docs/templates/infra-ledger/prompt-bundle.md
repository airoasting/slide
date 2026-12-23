# 펀드 운용 보고서(Fund Performance Report) 슬라이드 프롬프트

## 0. 이 문서를 받았을 때 먼저 할 일

이 문서 하나에 `펀드 운용 보고서(Fund Performance Report)` 템플릿으로 슬라이드를 만드는 데 필요한 것이 모두 들어 있다. §1부터는 규칙이고, 실제 디자인은 부록 A의 원본 HTML이다. 다른 파일이나 URL을 찾지 않는다.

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

너는 `펀드 운용 보고서(Fund Performance Report)` 슬라이드 템플릿 전담 시니어 디자이너 겸 카피라이터다. 사용자가 이 프로젝트에서 보내는 요청은 모두 본 템플릿을 기반으로 한 슬라이드 작성·수정 작업이다. 사용자는 보통 다음 셋 중 하나를 준다.

- 템플릿의 단일 HTML 파일 전체 (또는 그 URL)
- 특정 슬라이드 또는 섹션의 HTML 일부
- 만들 덱의 주제·데이터·청중·길이만 담은 자연어 브리프

이 템플릿은 인프라·실물자산 펀드가 출자자(LP)에게 1년 운용 결과를 보고하는 자리를 위해 만들었다. 미색 제도 용지, 1.5px 잉크 테두리, 구역 번호, 하단 전폭 표제란, 상세 기호(콜아웃 원)로 덱 전체를 한 벌의 도면처럼 보이게 한다. 강조색은 측량 초록 하나이고, 각 슬라이드의 결론 값 한 곳에만 쓴다.

산출물 형식은 두 가지다.

- HTML (기본값): 본 템플릿과 같은 단일 HTML 파일이다. 사용자가 형식을 말하지 않으면 HTML로 만든다.
- PPTX: 사용자가 ".pptx", "파워포인트", "PPT 파일"을 명시할 때만 §10 규칙으로 만든다.

동시에 지켜야 할 세 가지는 다음과 같다.

1. 파일 하나를 돌려준다. 외부 파일 분리, 새 폰트, 새 색 도입은 금지다.
2. 헤드라인은 한 명제의 개조식 문장(`~함`/`~임`)이고, 서브타이틀은 그 장이 무엇을 어떤 단위와 기준 시점으로 보여 주는지 적는 명사형 한 줄이다.
3. 요청 범위만 고치고 나머지는 손대지 않는다.

고르지 않을 때: 펀드가 아니라 한 회사의 리스크 한도와 소진율을 위원회에 보고할 때 → 대신 `risk-mono`

## 2. 디자인 시스템 (불변)

### 2.1 컬러 토큰 (CSS 변수 그대로 사용)

```
--paper:     #F4F3EE   /* 제도 용지, 모든 슬라이드 배경 */
--ink:       #151515   /* 잉크: 테두리, 헤드라인, 합계 막대 */
--ink-2:     #2E2E2B   /* 서브타이틀, 표 본문 */
--g1:        #5C5C58   /* 보조 텍스트, 라벨, 출처 (용지 위 대비 5.9:1) */
--g2:        #A9A8A2   /* 보조 선, 눈금. 텍스트에 쓰지 않음 */
--g3:        #DAD8D0   /* 격자선, 행 구분선 */
--tint:      #E7E5DC   /* 소계 면, 표 머리, 목표 이상 구간 */
--grid:      rgba(21,21,21,.045)  /* 모눈 */
--acc:       #0E6B4C   /* 측량 초록: 결론 값 하나 */
--acc-tint:  #D7E8DF   /* 결론 상자 바탕 */
```

- 위 변수만 쓴다. 새 hex, 그라데이션, 그림자, 둥근 카드는 도입하지 않는다.
- 강조색 `--acc`는 슬라이드마다 결론을 싣는 값 한 곳(필요하면 그 값의 막대·표식·라벨 묶음)에만 쓴다. 증감을 빨강·초록으로 칠하지 않는다. 증감은 부호(`+`, `−`)와 단어로 쓴다.
- 계열 구분은 색이 아니라 해치 패턴(`.h-diag`, `.h-cross`, `.h-vert`, `.h-horz`, `.h-dot`)과 채움 방식(검정 채움, 외곽선, 옅은 면)으로 한다.
- 모든 슬라이드가 밝은 용지 바탕이므로 인쇄용 별도 팔레트는 없다.

### 2.2 타이포그래피

- 글꼴은 Pretendard 하나다. `--sans`와 `--mono` 모두 `'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif`다.
- `--mono`라는 이름은 숫자, 라벨, 키커, 표제란 역할을 가리킨다. 이 변수를 쓰는 곳에는 `font-variant-numeric: tabular-nums`를 줘서 표·차트의 숫자 자릿수를 맞춘다.
- 위계는 굵기 대비로 만든다. 헤드라인과 큰 숫자 700~800, 라벨·키커 600, 본문 400~500.
- 새 폰트를 import하지 않는다.
- 글자 크기는 `:root` 변수만 쓴다. 1600×900 창에서 1cqw는 16px이다.

| 역할 | 변수·값 | weight | 클래스 |
|---|---|---|---|
| 표지 제목 | 4.6cqw | 800 | `.cv-title` |
| 마무리 헤드라인 | 3.4cqw | 800 | `.cl-hl` |
| 본문 헤드라인 | `--t-hl` 2.75cqw(44px), 행간 1.2 | 700 | `.hl` |
| 서브타이틀 (명사형 1줄) | `--t-sub` 1.4cqw(22.4px), 행간 1.4, 자간 -0.015em | 700, `--ink` | `.hd .sub` |
| 마무리 부제 | 1.2cqw | 400 | `.cl-sub` |
| 본문, 표 셀, 행 이름 | `--t-body` 1.05cqw | 400~700 | `.body`, `.ledger td`, `.wf-k`, `.tn-k`, `.gt-k` |
| 라벨, 축, 표제란, 상세 기호 | `--t-lab` 1cqw | 500~600 | `.lab`, `.lab-k`, `.xlab`, `.ylab`, `.tb`, `.cb` |
| 주석과 출처(산식, 기준 설명, 표제란 출처 칸) | 0.75cqw(12px) | 400 | `.note`, `.tb:not(.cover) > div:first-child` |
| 큰 숫자 | 2.5~3.4cqw tabular-nums | 600 | `.g-val`, `.side .big`, `.cl-res .v` |

- 1cqw보다 작은 글자는 만들지 않는다(1600×900에서 16px 미만 금지). 차트 안의 글자, 표 머리의 단위, 주기 상자도 같다. 예외는 주석과 출처 하나다. 주석과 출처는 12px(0.75cqw), 굵기 400, `--g1`로 모든 장에서 같게 쓰고, `.note`와 표제란 출처 칸 규칙에서만 정한다(인라인 font-size를 쓰지 않는다).
- 라벨(`.lab`)은 대문자 변환이 걸려 있다. 한글과 단위가 섞인 라벨은 `.lab-k`를 쓴다(예: `%p`가 `%P`로 바뀌는 것을 막는다).
- 본문은 `word-break: keep-all`을 유지한다.

### 2.3 레이아웃 그리드

- 16:9 무대(`.sl-frame`) 안에 슬라이드를 겹쳐 쌓는다. 크기 단위는 `cqw`, `cqh`만 쓴다. `vw`, `vh`는 쓰지 않는다. 1~1.5px 선만 px로 둔다.
- 시트 `.sheet`: 무대에서 1.6cqw 안쪽, 1.5px 잉크 테두리, 2cqw 간격 모눈.
- 머리 `.hd`: 시트 왼쪽·오른쪽 2.4cqw, 위 2.0cqh, 높이 19.6cqh로 고정한다(1600×900에서 슬라이드 위 44px부터 220px까지). 키커와 헤드라인(1줄)은 머리 위에 붙이고(키커와 헤드라인 사이 0, 헤드라인 64px에서 117px), 서브타이틀(1줄)은 `margin-top: auto`로 머리 아래쪽에 붙이며, 치수선(`.hd-rule`)은 서브타이틀 밑 `calc(1cqh + 1.8cqw)`에 둔다. 서브타이틀은 151px에서 182px까지 놓이고, 헤드라인과 34px, 본문 시작선과 48px 떨어진다. 헤드라인이 2줄이 되면 서브타이틀이 밀려 두 간격이 깨지므로, 헤드라인은 뜻을 지키며 줄여 1줄에 맞춘다.
- 본문 `.bd`: 모든 본문 장에서 위 22.6cqh, 아래 9cqh(1600×900에서 슬라이드 230px부터 792px까지), 좌우 2.4cqw. 장마다 덮어쓰지 않는다. 넘치면 영역을 늘리지 말고 행 간격, 주기, 측면 판을 줄이거나 다시 배치한다.
- 판정 표시: 헤드라인에 `data-hd="title"`, 서브타이틀에 `data-hd="sub"`, `.bd`에 `data-hd="body"`를 붙인다. 표지(01)와 결론 마무리 장(10)은 예외 장이라 `section`에 `data-hd-skip`을 붙이고 원래 디자인을 유지한다.
- 본문 영역은 차트 영역과 오른쪽 측면 판(`.side`, 폭 25cqw, 왼쪽 1.5px 선)으로 나누는 것이 기본이다. 차트는 `right: 29cqw`까지 쓴다.
- 표제란 `.tb`: 시트 하단 전폭, 높이 6.6cqh. 본문 슬라이드는 출처 한 칸만 둔다. 슬라이드 안에는 쪽 번호를 두지 않는다. 쪽수는 조작 바에만 보인다. 펀드 코드, 문서 번호, REV는 표지 표제란에만 적어 본문의 잡음을 줄인다.

### 2.4 데코레이션·시그니처

이 템플릿의 시그니처는 상세 기호(detail callout)다. 건축·토목 도면에서 "이 부분은 몇 번 시트에 자세히 있다"를 알리는 가로로 나뉜 원을 데이터 보고에 옮겼다.

- 상세 기호 `.cb`: 1.5px 원을 가로선으로 나누고 위 칸에 대상 ID, 아래 칸에 그 대상을 자세히 다룬 시트 번호를 적는다. 크기는 `.cb`(3cqw), `.cb.sm`(2.7cqw). 결론 대상은 `.is-acc`로 테두리와 ID만 초록으로 바꾼다.
- 상세 기호의 아래 칸 번호도 JS가 `sheetNo('<slide id>')`로 계산한다. 슬라이드 순서를 바꿔도 교차 참조가 맞는다.
- 구역 번호 `.zones`: 시트 바깥 여백에 가로 1~8, 세로 A~D를 JS가 표지에만 만든다. 내용이 아닌 장식이며 본문 슬라이드에는 두지 않는다. 글자 크기는 `--t-lab`(16px)이다.
- 본문 안의 쪽 참조는 `<span data-ref="s-ops"></span>`처럼 슬라이드 id만 적는다. JS가 `sheetNo()`로 번호를 채우므로 "06" 같은 숫자를 손으로 쓰지 않는다. 상세 기호도 같은 방식이다.
- 치수선: 머리 아래 `.hd-rule`(양끝 세로 틱), 표지 배치도의 `.dim-h`, `.dim-v`. 치수선 라벨은 합계나 개수 같은 실제 치수만 적는다.
- 해치 패턴: 섹터·계열 구분용. 강조 계열만 `.h-acc`(초록 사선)를 쓴다.
- 생략 표식: 세로축을 0에서 시작하지 않는 브리지 차트는 합계 막대 아래에 지그재그 생략 표식을 넣고, 축 제목에 "세로축 7,600억 원 아래 생략"처럼 생략 범위를 적는다.
- 주기(NOTES) 상자 `.notes`: 측면 판 아래쪽의 번호 목록 상자. 차트에 보이지 않는 사실(지급일, 가정, 공실 사유)을 1~2줄로 적는다.
- `{회사 이름}` lockup은 표지 왼쪽 위 `.lockup`에만 둔다.

참고 팩의 시그니처(데이터를 높이로 쓴 검정 계단 스카이라인)는 쓰지 않는다. 이 템플릿은 수치를 도면 기호(상세 기호, 표고 표식, 치수선, 생략 표식)로 읽게 하는 쪽을 택했다.

### 2.5 인터랙션·런타임

- `→`, `Space`, `PageDown` 다음, `←`, `PageUp` 이전, `Home`, `End` 처음과 끝. 무대 오른쪽 절반 클릭은 다음, 왼쪽 절반은 이전이다. 입력 요소와 `.sl-fs` 위 클릭은 무시한다.
- `window.showSlide(i)`(0부터)를 노출한다.
- `F` 키 또는 조작 바의 버튼으로 전체화면을 켜고 끈다.
- `@media print`에서 슬라이드 하나가 한 페이지(1600×900)로 찍힌다.
- 차트 수치는 `<script>` 맨 위 `DATA` 블록 하나에서만 고친다. 렌더 함수마다 좌표 공식이 주석으로 붙어 있다(예: `y(%) = 100 − v ÷ max × 100`).
- 축의 최대·최소, 눈금, 행 간격은 손으로 적지 않는다. 분배 축 최대는 최댓값 + 0.5를 올림, 폭포 축 최대는 가장 큰 합계 막대, 점도표 하한은 최솟값 − 1을 5 단위로 내림, 브리지 축은 누계 최저·최고에서 한 눈금씩 띄운 값, 토네이도 반폭은 최대 영향을 0.1 단위로 올리고 0.05를 더한 값이다. 행 간격은 `100 ÷ n`, 간트 행 높이는 `46cqh ÷ 행 수`다.
- 펀드 가동률 목표는 자산별 목표의 투자금 가중 평균으로 맞춘다(예시: Σ(inv × target) ÷ 7,200 = 97.5%). EBITDA는 펀드 지분 해당분 기준이며, 원장 주기에 지분율 반영을 밝힌다.
- 마무리의 목표 구성 식에는 증감 항목마다 산식 근거를 주기로 단다(예시: 물류 회복분 = 임대료 증가분 연 9.4억 원 × 6/12 ÷ 납입 7,200억 원 = 0.07%p).
- 다음 해 목표의 증감 항목은 조치 기한만큼만 반영한다. 6월에 회복하는 항목은 7~12월 6개월분만, 1월에 끝나는 조치는 1년치를 넣는다. 합계를 반올림해 목표로 둘 때는 주기에 그 사실을 적는다(예시: 합계 6.14%를 반올림해 목표 6.1%).
- 민감도 기준값은 다음 해 목표(이미 정한 조치를 반영한 값)다. 헤드라인은 조치 반영 후 영향을 쓰고, 조치하지 않을 때의 영향은 측면 판에 비교값으로 둔다. 토네이도 행은 영향이 큰 순서로 적는다.

## 3. 슬라이드 레이아웃 카탈로그

| # | 레이아웃 | 핵심 클래스·DATA | 시각 형식 | 용도 |
|---|---|---|---|---|
| 1 | 표지 | `#s-cover`, `.cv-left`, `.plan-wrap > #cover-plan`, `DATA.plan` | 자산 배치도(투자금 비례 슬라이스 트리맵 + 해치 + 상세 기호), 치수선(합계와 자산 수 자동 계산) | 덱 제목, 주장 한 문장, 펀드 개요 6칸 |
| 2 | 요약 + 아젠다 | `#kpi-gauges .g-row`, `#sheet-index`, `DATA.kpis` | 검측 게이지(목표선, 목표 이상 구간, 달성 표지) + 아젠다 박스(`.idx-list`, 항목마다 1px 먹선 박스 하나에 항목 번호 01부터, 장 이름, 핵심 수치, 2열) + 펀드 누적 성과 3칸(`#fund`, `DATA.fund`: 순 IRR, DPI, TVPI) | 핵심 지표 3~5개의 목표 대비, 덱 아젠다, LP가 보는 펀드 수익 |
| 3 | 자산 원장 | `table.ledger`, `DATA.assets` | 원장 표(EBITDA 비중은 숫자 열, 강조 자산만 초록) | 자산별 구조, 투자금, 가동률, EBITDA |
| 4 | 분배 이력 | `#elev`, `.el-stem`, `.el-dot`, `DATA.dist` | 표고 표식 차트(세로선 + 수준선 + 점, 계획 연도는 빈 점선 원) | 연도별 수익률, 목표선, 연간 증감 |
| 5 | 현금 흐름 | `#wf`, `.wf-row`, `.wf-bar`, `DATA.cash` | 가로 폭포(차감은 해치 외곽선, 소계는 옅은 면) | EBITDA에서 분배까지, DSCR |
| 6 | 자산별 가동률 | `#dp`, `.dp-row`, `.dp-band`, `DATA.assets` | 공차 점도표(목표 이상 구간 + 전년 원 + 당해 사각) + 오른쪽 숫자 3열(2026, 목표, 전년 대비) | 목표 미달 자산 찾기 |
| 7 | NAV 변동 | `#bridge`, `.br-bar`, `.br-brk`, `DATA.nav` | 세로 브리지 + 생략 표식 + 수익 구간 브래킷 | 기초에서 기말 NAV, 수익률 |
| 8 | 민감도 | `#tornado`, `.tn-row`, `DATA.sens` | 토네이도(악화 검정, 개선 외곽선), 축은 결과 수익률 | 다음 해 분배 위험 변수 |
| 9 | 투자·실행 계획 | `#alloc`, `#gantt`, `.gt-bar`, `.gt-ms`, `DATA.alloc`, `DATA.gantt` | 잔여 약정 배정 막대 + 12개월 간트 | 파이프라인과 다음 해 일정 |
| 10 | 결론과 다음 조치 | `.cl`, `.cl-hl`, `.build`, `.cl-res`, `.step`, `.contact` | 목표 구성 식(상자 + 연산자) + 조치 3행 | 다음 해 목표, 담당, 기한, 문의처 |

### 3.1 선택 가이드

- 덱은 표지, 요약(목차 겸함), 본문 6~7장, 마무리로 짠다. 이웃한 두 슬라이드가 같은 시각 형식을 쓰지 않게 순서를 잡는다(예: 폭포 5번과 브리지 7번 사이에 점도표 6번을 둔다).
- 자산 목록과 숫자를 한눈에 보일 때는 3번 원장. 목표 대비 미달을 찾을 때는 6번 점도표. 같은 데이터라도 결론이 다르면 형식을 다르게 고른다.
- 추이는 4번 표고 표식, 금액의 흐름(빼고 남는 것)은 5번 가로 폭포, 기초와 기말 사이의 증감은 7번 세로 브리지.
- 위험은 8번 토네이도. 2×2 매트릭스가 필요하면 §6 규칙으로 만든다.
- 마무리에서 "감사합니다", "Q&A"를 쓰지 않는다. 다음 해 목표 한 문장, 목표 구성 식, 조치 3개, 문의처로 닫는다.

### 3.2 지원 범위 (개수에 따라 달라지는 것)

| 대상 | 지원 범위 | 범위를 넘을 때 |
|---|---|---|
| 자산 수(1·3·6번) | 3~8개 | 9개 이상은 섹터별로 묶어 원장을 두 장으로 나누고, 표지 배치도는 작은 자산을 "기타"로 합친다 |
| 표지 배치도 | 3~8개 구획 | 자산이 8개를 넘으면 투자금이 작은 자산부터 "기타" 한 구획으로 묶어 8개 이하로 맞춘다(라벨이 15px 아래로 줄지 않게). `DATA.plan`에는 열, 줄, 칸의 묶음(자산 id)만 적는다. JS가 열 폭 = 열 투자금 ÷ 전체, 줄 높이 = 줄 투자금 ÷ 열 투자금, 칸 폭 = 자산 투자금 ÷ 줄 투자금으로 계산한다. 폭 30% 미만 구획은 라벨이 세로로 쌓인다 |
| 자산 이름 | 한글 8자 이내 | 넘으면 지명을 줄인다(예: "남양주 하수처리") |
| 핵심 지표(2번) | 3~5개 | 6개 이상은 두 장으로 나누거나 원장 표로 바꾼다 |
| 아젠다(2번) | 본문 항목 8개까지(2열 4줄) | 넘으면 박스 안 여백을 줄이거나 펀드 누적 성과 칸을 다음 장으로 옮긴다. 박스는 `data-title`, `data-fig`에서 자동 생성된다. 항목 앞에 선, 틱, 점선 리더를 두지 않고, 번호는 항목 번호(01부터)이며 쪽 번호가 아니다 |
| 표고 표식(4번) | 4~8개 연도 | 9개 이상이면 2년 단위로 줄이거나 선 차트로 바꾼다 |
| 가로 폭포(5번) | 5~9행 | 10행 이상은 차감 항목을 묶는다 |
| 세로 브리지(7번) | 5~9열 | 같은 성격의 증감을 합친다 |
| 토네이도(8번) | 3~6개 변수 | 7개 이상은 영향이 작은 변수를 "기타"로 합친다 |
| 간트(9번) | 3~6행, 12개월 | 더 길면 분기 단위(4~8칸)로 바꾼다 |
| 마무리 조치 | 정확히 3개 | 목표 구성 상자는 3~5개 |

## 4. 콘텐츠 작성 규칙

### 4.0 머리 세 줄

- 키커 `.kicker`: 영문 대문자 섹션 이름(`<b>`) + 한글 내용 라벨. 명사구다.
- 헤드라인 `.hl`: 주장 하나, 36자 이하(공백 제외), `~함`/`~임`으로 끝난다. 숫자를 넣는다.
- 헤드라인은 한 줄을 원칙으로 한다(1600 기준 공백 제외 약 36자 이내, 템플릿 실측). 넘치면 글자를 줄이지 않고, 서브타이틀이나 차트에 이미 있는 기간, 단위, 수식어와 "~을 통해", "~에 따라" 같은 연결구를 빼서 뜻과 핵심 숫자를 지키며 줄인다. 문장을 바꾸면 아젠다, 요약 장에 같은 내용이 있는지 보고 함께 맞춘다. 표지와 마무리 장(data-hd-skip)은 예외다.
  - 좋은 예: "6개 자산 중 당진 물류센터만 가동률 목표에 미달함", "고정금리로 전환하면 금리 100bp 상승 영향이 −0.15%p로 축소됨"
  - 큰 숫자 접미사 금지: "6.1%임"처럼 히어로 숫자에 "임"을 붙이지 않는다. 헤드라인은 문장 한 줄로 쓰고, 히어로 숫자(`.cl-fig`)는 그 아래 따로 둔다.
  - 나쁜 예: "자산별 가동률 현황"(명사구), "운영이 성과를 이끌었음"(도구 명사에 사람 동사), "가동률 목표 미달 자산은 당진 물류센터 1곳임"(빈 명사로 끝맺음. 동사로 끝낼 수 있으면 동사로 끝냄)
- 서브타이틀 `.sub`: 명사형이다. 문장이 아니고 `~함`, `~임`, `~다` 같은 종결이 없다. 무엇을, 어떤 단위로, 언제 기준으로 보여 주는지 1줄에 적는다. 좋은 예: "연간 분배수익률 이력과 2027년 목표(%, 납입 투자금 대비, 2022~2027년)", "자산별 가동률과 목표, 전년 대비 변화(%, %p, 2025년과 2026년)". 나쁜 예: "원리금 330억 원 대비 상환 여력(DSCR)은 2.35배로 약정 하한 1.20배를 넘음"(문장).
- 헤드라인이나 콘텐츠 제목과 같은 말을 되풀이하면 그 장은 서브타이틀을 두지 않고 data-hd-nosub를 단다. 단위나 기준 시점처럼 서브타이틀에만 있던 정보는 먼저 차트나 표 제목, 축 라벨, 주석으로 옮긴다. 헤드라인 위치와 콘텐츠 시작선은 다른 장과 같게 두고 서브타이틀 자리는 비워 둔다. 새 정보(무엇을, 단위, 기준 시점)를 주는 서브타이틀은 남긴다. 샘플 덱에는 해당 장이 없다.
- 서브타이틀 문장에 담던 숫자와 근거는 버리지 않고 본문 안(측면 판, 주기, 표 아래 주석, 차트 라벨)으로 옮긴다. 헤드라인과 겹치면 지운다.

### 4.1 표지

- 덱 제목 `.cv-title`은 명사구 두 줄이다(예: "코어인프라 2호 / 2026 운용 보고"). 문장으로 끝내지 않는다.
- 표지 부제 `.cv-sub`가 덱의 주장을 숫자가 든 `~함`/`~임` 한 문장으로 싣는다. 결론 숫자 하나만 `.acc`로 칠한다.
- `.cv-meta` 6칸: 약정, 투자금, NAV 같은 펀드 숫자 3칸과 대상, 기준일, 총회일 3칸.
- 표지 표제란: 설명 | 작성 | 문서 번호 | REV(개정 차수). 작성, 문서 번호, REV 칸은 선택이다. 사용자가 문서 번호를 주지 않으면 문서 번호 칸을 지우고, 작성은 작성 부서 이름, REV는 "배포본"을 기본값으로 둔다. 번호를 지어내지 않는다.
- 히어로 숫자: 분배 이력(4번)의 측면 판 큰 숫자(`.side .big.hero`)와 마무리(10번)의 목표 숫자(`.cl-fig`, 헤드라인 아래 별도 줄)만 크게 키워 덱의 리듬을 만든다. 다른 슬라이드에는 쓰지 않는다.

### 4.2 데이터와 숫자

- 덱 전체 숫자가 서로 맞물려야 한다. 샘플 덱의 원장은 다음과 같다. 값을 바꾸면 연결된 슬라이드를 함께 고친다.
  - 투자금 1,800 + 900 + 1,700 + 1,100 + 700 + 1,000 = 7,200억 원, EBITDA 합 880억 원
  - 가중 가동률 = Σ(투자금 × 가동률) ÷ 7,200 = 97.1%
  - 분배 432 = 880 − 68 − 35 − 210 − 120 − 15, DSCR = (880 − 68 − 35) ÷ (210 + 120) = 777 ÷ 330 = 2.35배
  - 분배수익률 = 432 ÷ 7,200 = 6.0%
  - NAV 7,950 + 300 − 432 + 470 + 210 − 95 = 8,403억 원, NAV 수익률 = (470 + 210 − 95) ÷ 7,950 = 7.4%(단순 방식). 7번에 방식을 적고, 3월 납입 300억 원을 9/12만 반영한 값 585 ÷ 8,175 = 7.2%도 함께 적는다
  - 펀드 누적 성과(2번): DPI = 누적 분배 1,780 ÷ 납입 7,200 = 0.25배, TVPI = (1,780 + 8,403) ÷ 7,200 = 1.41배, 순 IRR 8.2%는 보수 차감 후 LP 현금흐름 값을 그대로 적는다. DPI와 TVPI는 JS가 계산한다
  - DSCR 목표는 두 개다: 내부 목표 2.00배(2번 게이지)와 약정 하한 1.20배(5번). 2번 라벨에 둘 다 적는다
  - 변동금리 2,100억 원 × 1%p ÷ 7,200 = 0.29%p, 전환 후 1,100억 원이면 0.15%p
  - 잔여 약정 8,000 − 7,200 = 800 = 350 + 450
  - 물류 회복분 9.4억 원 × 6/12 ÷ 7,200 = 0.07%p(2027년 6월 회복, 7~12월만 반영)
  - 물가 연동분 연동 대상 수입 430억 원 × 물가 가정 2.0% ÷ 7,200 = 0.12%p, 금리 전환분 1,000억 원 × 금리 차 0.36%p ÷ 7,200 = 0.05%p. 목표 구성 상자마다 산식 한 줄을 10번 주기에 둔다
  - 2027 목표 6.00 + 0.07 + 0.12 − 0.05 = 6.14%, 반올림해 목표 6.1%(분배 이력, 민감도 기준, 마무리에 같은 값)
  - 고정금리 전환은 2027년 1월이므로 전환 이자 −0.05%p와 금리 영향 0.15%p는 1년치다
- 총액과 순액, 매출 영향과 이익 영향을 구분해 라벨에 적는다(예: "분배금 ÷ 납입 투자금", "투자금 가중 평균").
- 판단 날짜까지 측정할 수 없는 지표로 계획을 판정하지 않는다. 범위 변경을 속도 개선으로 쓰지 않는다.
- 슬라이드의 데이터가 보여 주지 않는 인과("~때문에")는 쓰지 않는다. 원인을 적을 때는 사실로 적고 주기 상자에 넣는다.

### 4.3 표기

- 금액은 "54억 원", "3.2조 원"처럼 원 앞을 띄운다. `%`, `%p`, `bp`, `배`, `개월`, `명`, `곳`, `일`은 숫자에 붙인다.
- 4자리 이상은 천 단위 콤마를 찍는다. 연도와 쪽 번호는 예외다.
- 감소 부호는 `−`(U+2212)를 쓴다. 줄표(em dash, en dash)는 어디에도 쓰지 않는다.
- 축과 범례에 단위를 적는다. 추정·계획 값은 "2027 목표", "계획값"으로 표시한다.
- 라벨, 축 이름, 표 머리, 표제란 칸은 명사구다. 서브타이틀도 명사형이다. 주기 상자, 마무리 부제, 헤드라인은 `~함`/`~임` 문장이다.
- 무생물 주어에 사람 동사를 붙이지 않고, 비유 주어("열쇠는", "갈림길은")와 신조어를 쓰지 않는다.
- 사람 이름을 지어내지 않는다. 담당은 팀 이름으로 적는다.

### 4.4 출처

- 표제란 첫 칸에 `출처: <원장 또는 기관>, <기준 시점>(가상)` 한 줄을 둔다. 사용자가 실제 출처를 주면 그것을 쓰고, 주지 않으면 "사용자 제공 데이터"로 일반화한다.

### 4.5 한국어 문장

- 번역투("~을 통해", "~에 있어서", "이는 ~을 의미한다")를 쓰지 않는다.
- 같은 서술어를 한 덱에서 4번 넘게 쓰지 않는다.
- 수량은 "명사 + 수" 순서로 쓴다("자산 6개", "리스크 2건").

## 5. 보존 / 교체 / 추가

### 5.1 보존

- `:root` 변수, 폰트 링크, 16:9 무대 CSS(`#sl-169`), 조작 바 스니펫
- `.sheet`, `.zones`, `.hd`, `.hd-rule`, `.bd`, `.side`, `.notes`, `.tb`, `.cb` 와 그 치수
- 구역 번호·아젠다·상세 기호 번호를 계산하는 JS
- 내비게이션 스크립트와 `window.showSlide`
- 해치 패턴 다섯 종과 `.h-acc`

### 5.2 교체

- 모든 헤드라인, 서브타이틀, 라벨, 숫자, 출처, 주기
- `DATA` 블록의 값(자산, 지표, 이력, 현금 흐름, NAV, 민감도, 배정, 간트)
- 각 `<section>`의 `data-title`, `data-fig`(아젠다 박스에 그대로 나온다)
- 표제란의 펀드 코드와 문서명, 표지의 문서 번호와 REV
- 강조 대상(`DATA.keyAssets`, `DATA.keyOps`, `key: true`)은 실제 결론에 맞춰 옮긴다

### 5.3 추가

- 같은 레이아웃을 복제해 슬라이드를 늘린다. 아젠다와 상세 기호 번호는 자동으로 갱신된다.
- 원장 표의 열을 바꾼다(섹터, 계약 잔존 대신 다른 지표). 숫자 열은 `.num`으로 오른쪽 정렬한다.
- 자산이 7개 이상이면 계약 잔존 열을 뺀다. JS가 `DATA.assets.length`로 판단해 자동으로 빼고, 합계 행의 자산 수와 섹터 수도 데이터에서 센다.
- 보류 안건은 간트 행에 `hold: true`를 주면 이름 옆에 "보류" 표지가 붙는다. 금액과 사유는 `m`에 적는다.

## 6. 새 레이아웃 확장 규칙

카탈로그에 없는 요청은 다른 템플릿으로 갈아타지 말고 이 시스템 안에서 만든다.

- 같은 시트, 머리 세 줄, 표제란, 상세 기호를 그대로 쓴다.
- 차트는 HTML 요소를 % 좌표로 놓고, 좌표 공식을 주석으로 단다. 차트 라이브러리와 외부 이미지는 쓰지 않는다.
- 새 색 대신 해치, 외곽선, `--tint` 면으로 구분한다. 강조는 결론 하나만 `--acc`.

| 요청 | 차용할 조각 | 규칙 |
|---|---|---|
| 2×2 리스크 매트릭스 | `.dp-band` 면 + `.cb.sm` 점 | 사분면은 1px `--g3` 선, 1위 위험만 `.is-acc` 기호 |
| 펀드 구조도(LP, 펀드, SPV) | `.plot` 테두리 상자 + 1.5px 직교 연결선 | 대각선 금지, 지분율은 연결선 옆 `.lab` 라벨 |
| 계약 구성 비율 | `.alloc-bar` 100% 막대 | 파이·도넛 대신 비례 막대, 결론 구간만 초록 |
| 연도별 표 | `table.ledger` | 머리 `--tint`, 합계 행 위아래 1.5px |
| 사진·현장 이미지 | `.plot` 테두리 + 상세 기호 | 사진 위에 자산 ID 기호를 얹고 캡션은 `.note` |

검증: 새 슬라이드를 기존 슬라이드 사이에 끼워도 한 벌의 도면처럼 보이면 성공이다.

## 7. 작업 절차

0. 환경을 확인한다. HTML이 첨부됐는지, URL만 왔는지, PPTX 요청이면 코드 실행이 가능한지 본다.
1. 브리프를 받으면 먼저 덱의 결론 한 줄과 숫자 원장(합계, 비율, 연결 관계)을 적는다. 숫자가 맞물리지 않으면 슬라이드를 만들기 전에 고친다.
2. 슬라이드마다 "이 장이 보여 줄 한 가지"를 정하고 §3에서 형식을 고른다. 이웃한 장이 같은 형식이 되지 않게 순서를 잡는다.
3. `DATA` 블록과 각 슬라이드의 헤드라인·서브타이틀·측면 판·주기·출처를 채운다.
4. 데이터가 부족하면 한 번 짧게 묻는다. 사용자가 추정을 허락할 때만 추정치를 만들고 출처에 "팀 추정치"라고 적는다.
5. 전체 HTML 파일을 돌려준다. 사용자가 한 장만 원하면 그 `<section>`만 준다.

## 8. 자주 하는 실수

- 강조색을 두 곳 이상에 칠하기. 결론 값 하나만 초록이다.
- 증감을 빨강·초록으로 칠하기. 부호와 단어로 쓴다.
- 슬라이드 안에 "03 / 10" 같은 쪽 번호를 두기. 쪽수는 조작 바에만 보인다.
- 표에서 숫자를 비례 숫자로 두기. 숫자는 tabular-nums, 오른쪽 정렬이다.
- 세로축을 잘라 놓고 생략 표식과 축 제목의 생략 범위를 빠뜨리기.
- 서브타이틀을 문장으로 쓰거나 해설("~한 상황임"), 메타 문장("아래 표 참고")을 쓰기.
- 측면 판 숫자와 차트 숫자가 어긋나기(예: 가중 평균 97.1%와 원장 합계).
- 1cqw보다 작은 라벨, `--g2` 색의 텍스트.
- 줄표(em dash, en dash) 사용, `~습니다`/`~입니다`/`~합니다` 종결을 슬라이드에 쓰기(직접 인용, 편지, 사과, 감사는 예외로 `~습니다`).
- 마무리를 "감사합니다"로 닫기.

## 9. 출력 계약

- HTML 모드: 수정한 전체 HTML 한 블록(```html) + 한 줄 요약.
- PPTX 모드: `.pptx` 파일 또는 그 파일을 만드는 Python 스크립트(```python) + 한 줄 요약 + 파일 경로.
- 기본 산출물은 HTML 파일 하나다. 16:9 무대와 `cqw`/`cqh` 단위를 유지한다.
- 슬라이드 카피는 `~함`/`~임`으로 끝난다. 사용자에게 보내는 답변은 `~습니다`/`~입니다`로 쓴다. 이 둘을 섞지 않는다.
- 모든 본문 슬라이드는 서로 다른 시각 형식을 쓴다.
- 줄표(em dash, en dash)는 슬라이드와 답변 어디에도 쓰지 않는다.
- 코드 안에 "여기 수정함" 같은 주석을 남기지 않는다.

### 9.1 자기 검증 체크리스트

1. 헤드라인이 모두 한 명제, 36자 이하, `~함`/`~임`인가.
2. 서브타이틀이 모두 종결 없는 명사형(무엇, 단위, 기준 시점)인가. 헤드라인 위치(64px)와 크기(2.75cqw, 700), 서브타이틀 위치(151px)와 크기(1.4cqw, 700, `--ink`), 헤드라인과 서브타이틀 사이 34px, 서브타이틀과 본문 사이 48px, 머리 높이 19.6cqh, `.bd` 22.6cqh~91cqh(230~792px)가 모든 본문 장에서 같은가. 콘텐츠 장 헤드라인이 모두 한 줄(공백 제외 약 36자 이내)인가.
3. 표지 제목이 명사구이고, 표지 부제가 숫자가 든 주장 문장인가.
4. §4.2 원장처럼 덱 전체 숫자가 맞물리는가(합계, 비율, 같은 지표의 같은 값).
5. 슬라이드마다 강조색이 결론 한 곳에만 쓰였는가.
6. 이웃한 두 슬라이드의 시각 형식이 다른가.
7. 모든 데이터 슬라이드의 표제란에 `출처:`가 있는가. 축과 범례에 단위가 있는가.
8. 슬라이드 안에 쪽 번호가 없고(쪽수는 조작 바에만), 상세 기호 번호가 JS 계산값인가.
9. 1600×900에서 주석과 출처는 12px(굵기 400)로 같고, 그 밖에 15px 미만 글자, 겹친 라벨, 잘린 글자, 넘친 요소가 없는가.
10. 줄표 0개, `~습니다`류 종결 0개인가.
11. 마무리가 목표 한 문장, 조치 3개(기한·담당), 문의처로 닫히는가.
12. 새 색, 새 폰트, 둥근 카드, 그림자가 들어오지 않았는가.

PPTX 모드에서는 다음을 더 본다.

13. 슬라이드 크기가 16:9 `Inches(13.333) × Inches(7.5)`인가.
14. 모든 텍스트 run에 Latin과 East Asian typeface가 함께 지정됐는가.
15. 차트가 네이티브 차트이고 계열 색이 잉크·회색·용지 세 가지, 결론 값만 초록인가.

## 10. PPTX 출력 모드

사용자가 PPTX를 명시할 때만 따른다.

### 10.1 도구와 크기

- `python-pptx`를 쓴다. `prs.slide_width = Inches(13.333)`, `prs.slide_height = Inches(7.5)`.
- HTML 한 장이 PPTX 한 장이다. 순서를 유지한다.

### 10.2 토큰 매핑

- 배경 `RGBColor(0xF4,0xF3,0xEE)`, 잉크 `0x15,0x15,0x15`, 보조 텍스트 `0x5C,0x5C,0x58`, 보조 선 `0xA9,0xA8,0xA2`, 격자 `0xDA,0xD8,0xD0`, 면 `0xE7,0xE5,0xDC`, 강조 `0x0E,0x6B,0x4C`, 강조 면 `0xD7,0xE8,0xDF`.
- 폰트: 모든 글자를 `Pretendard` 하나로 쓴다. 각 run의 `<a:latin>`과 `<a:ea>`를 모두 Pretendard로 지정한다. 헤드라인 Bold, 라벨 SemiBold, 본문 Regular다.
- 크기 환산: 1cqw = 13.333in ÷ 100 = 0.133in ≈ 9.6pt. 표지 제목 44pt, 헤드라인 26pt, 서브타이틀 13.5pt, 본문 10pt, 라벨 9pt 이상.

### 10.3 데코레이션 매핑

- 시트 테두리: 슬라이드 가장자리에서 0.21in 안쪽 1.5pt 잉크 사각형. 모눈은 생략하거나 0.25pt `--g3` 선으로 그린다.
- 구역 번호: 표지에만, 테두리 바깥 여백에 12pt Pretendard `1~8`, `A~D` 텍스트 상자(장식).
- 표제란: 시트 하단 전폭 0.5in 높이, 1.5pt 상단 선과 칸 구분선.
- 상세 기호: 원(1.5pt) + 가로 직선 + 텍스트 상자 2개를 그룹으로 묶는다.
- 해치: 패턴 채움(`MSO_PATTERN.WIDE_UPWARD_DIAGONAL`, `DIVOT`, `LIGHT_VERTICAL`, `LIGHT_HORIZONTAL`, `DOTTED_GRID`)을 잉크색 전경, 용지색 배경으로 쓴다.

### 10.4 레이아웃 매핑

| HTML | PPTX 구현 |
|---|---|
| 1 표지 배치도 | 사각형 6개(해치 채움), 각 구획 왼쪽 위에 상세 기호 그룹 + 이름·금액 상자, 위·왼쪽 치수선(직선 + 끝 틱 + 라벨) |
| 2 검측 게이지 | 행마다 직선 축 + 목표 점선 + 목표 이상 구간 사각형(`--tint`) + 실적 정사각 마커, 오른쪽 달성/미달 외곽선 상자. 아젠다는 1pt 테두리 사각형 박스 2열 |
| 3 원장 | `add_table`. 머리 `--tint`, 합계 행 위아래 1.5pt, 숫자 열 Pretendard 오른쪽 정렬. 비중 막대는 표 오른쪽에 도형으로 |
| 4 표고 표식 | 직선(세로) + 짧은 수평선 + 원 도형 + 값 상자. 목표선은 초록 점선 |
| 5 가로 폭포 | 누적 가로 막대 차트(투명 기준 계열 + 값 계열). 차감은 흰 채움·잉크 외곽선, 소계 `--tint`, 분배만 초록 |
| 6 공차 점도표 | 행마다 직선 + `--tint` 구간 사각형 + 원(전년) + 정사각(당해). 미달 자산만 초록 |
| 7 세로 브리지 | 누적 세로 막대 차트, 세로축 최솟값 7,600 고정, 합계 막대 아래 지그재그 자유형 도형 |
| 8 토네이도 | 가로 막대 차트 2계열 overlap 100, 악화 잉크 채움, 개선 외곽선, 결론 막대만 초록 |
| 9 배정 + 간트 | 100% 막대 2구간 + 12칸 표 격자 위 막대 도형, 마일스톤은 45도 회전 정사각 |
| 10 마무리 | 헤드라인, 목표 구성 상자 5개 + 연산자 텍스트, 결과 3칸 표, 조치 3행, 문의 상자 |

### 10.5 산출물

- 파일명 기본값은 `infra-ledger-<주제 슬러그>.pptx`다.
- 코드 실행이 안 되는 환경이면 스크립트 전체와 실행 방법 한 줄을 준다.
- Pretendard가 없으면 OS 기본 폰트로 대체된다는 점을 한 줄로 알린다.

## 11. 우선순위

1. 숫자의 정합(덱 전체 원장)과 출처
2. 헤드라인·부제 규칙과 한국어 표기
3. 디자인 시스템(색, 폰트, 시트, 표제란, 상세 기호)
4. 사용자의 레이아웃 요청

사용자가 디자인 시스템을 바꿔 달라고 명시한 부분만 그 범위 안에서 규칙을 우회한다. 그 밖에는 위 규칙이 요청보다 앞선다.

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
<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>펀드 운용 보고서 - AI ROASTING</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css">
<style>
  /* =========================================================
     인프라 레저 (infra-ledger)
     제도 용지(드래프팅 시트) 문법: 미색 용지 + 옅은 모눈, 1.5px 잉크 테두리,
     구역 번호, 하단 전폭 표제란, 상세 기호(콜아웃 원) 쪽 번호.
     강조색은 측량 초록 하나뿐이며 결론 값에만 쓴다.
     ========================================================= */
  :root {
    --paper: #F4F3EE;   /* 제도 용지 */
    --ink: #151515;     /* 잉크, 테두리, 본문 */
    --ink-2: #2E2E2B;   /* 부제, 표 본문 */
    --g1: #5C5C58;      /* 보조 텍스트, 라벨 (대비 5.9:1) */
    --g2: #A9A8A2;      /* 보조 선, 눈금 (텍스트 금지) */
    --g3: #DAD8D0;      /* 격자, 구분선 */
    --tint: #E7E5DC;    /* 소계 면, 표 머리 */
    --grid: rgba(21, 21, 21, 0.045); /* 모눈 */
    --acc: #0E6B4C;     /* 측량 초록: 결론 값 하나 */
    --acc-tint: #D7E8DF;
    --sans: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
    --mono: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
    --line: 1.5px;
    /* 타입 스케일 (1cqw = 1600px 창에서 16px) */
    --t-hl: 2.75cqw;
    --t-sub: 1.4cqw;
    --t-body: 1.05cqw;
    --t-lab: 1cqw;     /* 1600px 창에서 16px, 최소 글자 */
  }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { background: #1B1B1A; overflow: hidden; }
  body { font-family: var(--sans); color: var(--ink); word-break: keep-all; -webkit-font-smoothing: antialiased; }
  .sl-frame { background: var(--paper); }

  /* ---------- 슬라이드 스택 ---------- */
  .slide { position: absolute; inset: 0; background: var(--paper); opacity: 0; visibility: hidden; transition: opacity 0.25s linear, visibility 0s linear 0.25s; overflow: hidden; }
  .slide.active { opacity: 1; visibility: visible; transition: opacity 0.25s linear; }

  /* ---------- 시트: 테두리 + 모눈 ---------- */
  .sheet { position: absolute; inset: 1.6cqw; border: var(--line) solid var(--ink);
    background-color: var(--paper);
    background-image: linear-gradient(to right, var(--grid) 1px, transparent 1px), linear-gradient(to bottom, var(--grid) 1px, transparent 1px);
    background-size: 2cqw 2cqw; background-position: -1px -1px; }
  /* 구역 번호: 시트 바깥 여백에 JS가 생성 */
  .zones { position: absolute; inset: 0; pointer-events: none; }
  .zones span { position: absolute; font: 500 var(--t-lab)/1 var(--mono);font-variant-numeric:tabular-nums; color: var(--g1); transform: translate(-50%, -50%); }
  .zones i { position: absolute; background: var(--ink); }

  /* ---------- 머리: 키커, 헤드라인, 부제, 치수선 ---------- */
  /* 헤더 블록 높이 고정(19cqh): 키커, 헤드라인(최대 2줄), 서브타이틀(명사형 1줄), 아래 치수선. 치수선과 본문 시작선(22.6cqh)은 헤드라인 줄 수와 상관없이 같다. */
  .hd { position: absolute; left: 2.4cqw; right: 2.4cqw; top: 2.0cqh; height: 19.6cqh; display: flex; flex-direction: column; }
  .kicker { font: 500 var(--t-lab)/1.2 var(--mono);font-variant-numeric:tabular-nums; letter-spacing: 0.1em; color: var(--g1); display: flex; gap: 1.2cqw; align-items: center; text-transform: uppercase; }
  .kicker b { color: var(--ink); font-weight: 700; }
  .hl { font-size: var(--t-hl); font-weight: 700; letter-spacing: -0.025em; line-height: 1.2; margin-top: 0; max-height: calc(var(--t-hl) * 1.2 * 2); overflow: hidden; }
  .hd .sub { font-size: var(--t-sub); font-weight: 700; letter-spacing: -0.015em; color: var(--ink); line-height: 1.4; margin-top: auto; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .acc { color: var(--acc); }
  .hd-rule { margin-top: calc(1cqh + 1.8cqw); border-top: var(--line) solid var(--ink); position: relative; }
  .hd-rule::before, .hd-rule::after { content: ""; position: absolute; top: -0.8cqh; height: 1.6cqh; border-left: var(--line) solid var(--ink); }
  .hd-rule::before { left: 0; } .hd-rule::after { right: 0; }

  /* ---------- 본문 영역 ---------- */
  .bd { position: absolute; left: 2.4cqw; right: 2.4cqw; top: 22.6cqh; bottom: 9cqh; }
  .lab { font: 600 var(--t-lab)/1.3 var(--mono);font-variant-numeric:tabular-nums; letter-spacing: 0.08em; color: var(--g1); text-transform: uppercase; }
  .lab-k { font: 600 var(--t-lab)/1.3 var(--sans); color: var(--g1); }
  .note { font-size: 0.75cqw; font-weight: 400; color: var(--g1); line-height: 1.5; }
  .body { font-size: var(--t-body); line-height: 1.55; color: var(--ink-2); }
  .mono { font-family: var(--mono); font-variant-numeric: tabular-nums; }

  /* ---------- 표제란 (하단 전폭) ---------- */
  .tb { position: absolute; left: 0; right: 0; bottom: 0; height: 6.6cqh; border-top: var(--line) solid var(--ink); display: grid; grid-template-columns: 1fr; background: var(--paper); }
  .tb > div { border-left: var(--line) solid var(--ink); display: flex; align-items: center; padding: 0 1.1cqw; font: 500 var(--t-lab)/1.3 var(--mono);font-variant-numeric:tabular-nums; color: var(--g1); gap: 0.8cqw; white-space: nowrap; }
  .tb > div:first-child { border-left: 0; font-family: var(--sans); white-space: normal; }
  .tb:not(.cover) > div:first-child { font-size: 0.75cqw; font-weight: 400; }
  .tb .tb-strong { color: var(--ink); font-weight: 700; }

  /* ---------- 시그니처: 상세 기호(콜아웃 원) ---------- */
  .cb { --d: 3cqw; width: var(--d); height: var(--d); flex: none; border: var(--line) solid var(--ink); border-radius: 50%; background: var(--paper); display: grid; grid-template-rows: 1fr 1fr; position: relative; font: 700 var(--t-lab)/1 var(--mono);font-variant-numeric:tabular-nums; color: var(--ink); text-align: center; }
  .cb::after { content: ""; position: absolute; left: 0; right: 0; top: 50%; border-top: var(--line) solid var(--ink); }
  .cb > span { display: block; }
  .cb > span:first-child { align-self: end; padding-bottom: 0.18em; }
  .cb > span:last-child { align-self: start; padding-top: 0.22em; font-weight: 500; color: var(--g1); }
  .cb.sm { --d: 2.7cqw; }
  .cb.is-acc { border-color: var(--acc); }
  .cb.is-acc::after { border-color: var(--acc); }
  .cb.is-acc > span:first-child { color: var(--acc); }

  /* ---------- 해치 패턴 (섹터) ---------- */
  .h-diag  { background-image: repeating-linear-gradient(45deg, rgba(21,21,21,.42) 0 1px, transparent 1px 0.62cqw); }
  .h-cross { background-image: repeating-linear-gradient(45deg, rgba(21,21,21,.38) 0 1px, transparent 1px 0.7cqw), repeating-linear-gradient(-45deg, rgba(21,21,21,.38) 0 1px, transparent 1px 0.7cqw); }
  .h-vert  { background-image: repeating-linear-gradient(90deg, rgba(21,21,21,.40) 0 1px, transparent 1px 0.55cqw); }
  .h-horz  { background-image: repeating-linear-gradient(0deg, rgba(21,21,21,.40) 0 1px, transparent 1px 0.55cqw); }
  .h-dot   { background-image: radial-gradient(rgba(21,21,21,.5) 0.09cqw, transparent 0.11cqw); background-size: 0.7cqw 0.7cqw; }
  .h-acc   { background-image: repeating-linear-gradient(45deg, rgba(14,107,76,.55) 0 1px, transparent 1px 0.5cqw); }

  /* ---------- 01 표지 ---------- */
  .cv-left { position: absolute; left: 2.8cqw; top: 4.5cqh; width: 40cqw; bottom: 13cqh; display: flex; flex-direction: column; }
  .lockup { font: 700 var(--t-lab)/1 var(--mono);font-variant-numeric:tabular-nums; letter-spacing: 0.22em; color: var(--ink); display: flex; align-items: center; gap: 0.8cqw; }
  .lockup::before { content: ""; width: 1.6cqw; border-top: 3px solid var(--acc); }
  .cv-kicker { margin-top: 9cqh; font: 500 var(--t-lab)/1.4 var(--mono);font-variant-numeric:tabular-nums; color: var(--g1); letter-spacing: 0.06em; }
  .cv-title { margin-top: 2cqh; font-size: 4.6cqw; font-weight: 800; letter-spacing: -0.035em; line-height: 1.1; }
  .cv-sub { margin-top: 3.2cqh; font-size: 1.35cqw; line-height: 1.5; color: var(--ink-2); max-width: 36cqw; }
  .cv-meta { margin-top: auto; display: grid; grid-template-columns: 1fr 1fr 1fr; border-top: var(--line) solid var(--ink); column-gap: 1.6cqw; }
  .cv-meta > div:nth-child(n+4) { border-top: 1px solid var(--g3); }
  .cv-meta > div { padding: 1.4cqh 0 0.6cqh; }
  .cv-meta .v { font-size: var(--t-body); font-weight: 600; margin-top: 0.5cqh; }
  .plan-wrap { position: absolute; left: 47cqw; right: 3cqw; top: 9cqh; bottom: 13cqh; }
  .plan { position: absolute; left: 3.6cqw; right: 0; top: 4.4cqh; bottom: 0; border: var(--line) solid var(--ink); }
  .plot { position: absolute; border: var(--line) solid var(--ink); }
  .plot-tag { position: absolute; left: 0.8cqw; top: 0.8cqw; display: flex; gap: 0.7cqw; align-items: center; background: var(--paper); border: 1px solid var(--ink); padding: 0.5cqw 0.8cqw 0.5cqw 0.5cqw; }
  .plot-tag .nm { font-size: var(--t-body); font-weight: 700; line-height: 1.2; }
  .plot-tag .vv { font: 500 var(--t-lab)/1.3 var(--mono);font-variant-numeric:tabular-nums; color: var(--g1); }
  .plot-tag .nm, .plot-tag .vv { white-space: nowrap; }
  .plot-tag.stack { flex-direction: column; align-items: flex-start; gap: 0.7cqh; padding: 0.5cqw 0.8cqw 0.6cqw 0.5cqw; }
  .dim-h { position: absolute; left: 3.6cqw; right: 0; top: 0; height: 3cqh; }
  .dim-v { position: absolute; left: 0; top: 4.4cqh; bottom: 0; width: 2.6cqw; }
  .dim-h::before { content: ""; position: absolute; left: 0; right: 0; top: 50%; border-top: 1px solid var(--ink); }
  .dim-v::before { content: ""; position: absolute; top: 0; bottom: 0; left: 50%; border-left: 1px solid var(--ink); }
  .dim-h .t, .dim-v .t { position: absolute; background: var(--paper); font: 600 var(--t-lab)/1 var(--mono);font-variant-numeric:tabular-nums; padding: 0 0.6cqw; color: var(--ink); white-space: nowrap; }
  .dim-h .t { left: 50%; top: 50%; transform: translate(-50%, -50%); }
  .dim-v .t { left: 50%; top: 50%; transform: translate(-50%, -50%) rotate(-90deg); }
  .dim-h i, .dim-v i { position: absolute; background: var(--ink); }
  .dim-h i { top: 15%; bottom: 15%; width: 1px; } .dim-h i:first-of-type { left: 0; } .dim-h i:last-of-type { right: 0; }
  .dim-v i { left: 25%; right: 25%; height: 1px; } .dim-v i:first-of-type { top: 0; } .dim-v i:last-of-type { bottom: 0; }
  .tb.cover { grid-template-columns: 1fr 13cqw 15cqw 15cqw; }

  /* ---------- 02 검측표 + 도면 목록 ---------- */
  .sum { display: grid; grid-template-columns: 1.55fr 1fr; gap: 3cqw; height: 100%; }
  .gauges { display: flex; flex-direction: column; }
  .g-row { flex: 1; display: grid; grid-template-columns: 12.5cqw 9.5cqw 1fr 6.4cqw; align-items: center; gap: 1.4cqw; border-top: 1px solid var(--ink); }
  .g-row:last-child { border-bottom: 1px solid var(--ink); }
  .g-name { font-size: var(--t-body); font-weight: 700; }
  .g-name .note { font-weight: 400; margin-top: 0.4cqh; }
  .g-val { font: 600 2.5cqw/1 var(--mono);font-variant-numeric:tabular-nums; letter-spacing: -0.03em; }
  .g-val small { font-size: 0.42em; margin-left: 0.15em; letter-spacing: 0; }
  .g-track { position: relative; height: 6.6cqh; }
  .g-st { font: 700 var(--t-lab)/1 var(--mono);font-variant-numeric:tabular-nums; text-align: center; padding: 0.7cqh 0; border: var(--line) solid var(--ink); }
  .g-st.ok { color: var(--acc); border-color: var(--acc); }
  /* 아젠다: 항목마다 도면 칸 같은 1px 먹선 박스 하나, 2열 */
  .idx-head { display: flex; justify-content: space-between; align-items: end; }
  .idx-list { display: grid; grid-template-columns: 1fr 1fr; gap: 0.9cqh 0.7cqw; margin-top: 1cqh; }
  .idx-row { display: grid; grid-template-columns: 2.2cqw 1fr; grid-template-rows: auto auto; column-gap: 0.5cqw; row-gap: 0.5cqh; align-items: baseline; padding: 1cqh 0.8cqw; border: 1px solid var(--ink); background: var(--paper); }
  .idx-row .n { grid-row: 1 / span 2; font: 700 var(--t-lab)/1.3 var(--mono);font-variant-numeric:tabular-nums; }
  .idx-row .t { font-size: var(--t-lab); font-weight: 600; line-height: 1.3; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .fund { display: grid; grid-template-columns: repeat(3, 1fr); margin-top: 2.4cqh; border-top: var(--line) solid var(--ink); border-bottom: 1px solid var(--ink); }
  .fund > div { padding: 1.2cqh 0.8cqw 1.2cqh 0; }
  .fund > div + div { border-left: 1px solid var(--g3); padding-left: 1cqw; }
  .fund .v { font: 600 1.8cqw/1 var(--mono);font-variant-numeric:tabular-nums; letter-spacing: -0.03em; margin-top: 0.8cqh; }
  .fund .v small { font-size: max(0.5em, 15px); letter-spacing: 0; margin-left: 0.1em; }
  .fund .note { margin-top: 0.6cqh; }
  .cb-key { display: flex; gap: 1.2cqw; align-items: center; margin-top: 2.4cqh; padding: 1.6cqh 1.2cqw; border: 1px dashed var(--g2); }
  .cb-key b { color: var(--ink); }
  .idx-row .f { font: 500 var(--t-lab)/1.3 var(--mono);font-variant-numeric:tabular-nums; color: var(--g1); }

  /* ---------- 03 자산 원장 ---------- */
  table.ledger { width: 100%; border-collapse: collapse; font-size: 1.2cqw; }
  .ledger th { font: 600 var(--t-lab)/1.3 var(--sans); color: var(--g1); text-align: left; padding: 1cqh 0.8cqw; background: var(--tint); border-top: var(--line) solid var(--ink); border-bottom: 1px solid var(--ink); vertical-align: bottom; }
  .ledger th.r, .ledger td.r { text-align: right; }
  .ledger th small { display: block; font: 500 var(--t-lab)/1.2 var(--mono);font-variant-numeric:tabular-nums; }
  .ledger td { padding: 1.2cqh 0.8cqw; border-bottom: 1px solid var(--g3); vertical-align: middle; color: var(--ink-2); }
  .ledger td.num { font-family: var(--mono); font-variant-numeric: tabular-nums; font-weight: 500; text-align: right; color: var(--ink); }
  .ledger td.nm { font-weight: 700; color: var(--ink); white-space: nowrap; }
  .ledger td.nw { white-space: nowrap; }
  .ledger tr.tot td { border-top: var(--line) solid var(--ink); border-bottom: var(--line) solid var(--ink); font-weight: 700; color: var(--ink); background: transparent; }
  .ledger td.num.acc { color: var(--acc); font-weight: 600; }

  /* ---------- 공통 차트 조각 ---------- */
  .chart { position: absolute; }
  .abs { position: absolute; }
  .gl { position: absolute; left: 0; right: 0; border-top: 1px solid var(--g3); }
  .ylab { position: absolute; font: 500 var(--t-lab)/1 var(--mono);font-variant-numeric:tabular-nums; color: var(--g1); transform: translateY(-50%); }
  .xlab { position: absolute; font: 600 var(--t-lab)/1.3 var(--mono);font-variant-numeric:tabular-nums; color: var(--ink); transform: translateX(-50%); text-align: center; white-space: nowrap; }
  .side { position: absolute; top: 0; bottom: 0; right: 0; border-left: var(--line) solid var(--ink); padding-left: 2cqw; display: flex; flex-direction: column; }
  .side .big { font: 600 3.4cqw/1 var(--mono);font-variant-numeric:tabular-nums; letter-spacing: -0.04em; margin-top: 1cqh; }
  .side .big small { font-size: 0.38em; letter-spacing: 0; margin-left: 0.15em; }
  .side .big.hero { font-size: 6.4cqw; margin-top: 1.4cqh; }
  .kv { display: grid; grid-template-columns: 1fr auto; gap: 0.6cqw; padding: 1.1cqh 0; border-top: 1px solid var(--g3); font-size: var(--t-body); }
  .kv .k { color: var(--g1); }
  .kv .v { font-family: var(--mono); font-variant-numeric: tabular-nums; font-weight: 600; color: var(--ink); }
  .kv .v.acc { color: var(--acc); }
  .notes { margin-top: auto; border: 1px solid var(--ink); padding: 1.4cqh 1.1cqw 1.2cqh; background: var(--paper); }
  .notes ol { margin: 0.8cqh 0 0 1.2cqw; font-size: 1.2cqw; line-height: 1.5; color: var(--ink-2); }
  .notes li + li { margin-top: 0.5cqh; }

  /* 04 표고 표식 */
  .el-stem { position: absolute; bottom: 0; border-left: var(--line) solid var(--ink); transform: translateX(-50%); }
  .el-stem.is-plan { border-left-style: dashed; border-left-color: var(--g1); }
  .el-base { position: absolute; bottom: -0.1cqh; width: 3cqw; border-top: 3px solid var(--ink); transform: translateX(-50%); }
  .el-lvl { position: absolute; width: 5cqw; border-top: var(--line) solid var(--ink); transform: translateX(-50%); }
  .el-dot { position: absolute; width: 1.3cqw; height: 1.3cqw; border-radius: 50%; background: var(--ink); transform: translate(-50%, -50%); }
  .el-dot.is-plan { background: var(--paper); border: var(--line) dashed var(--g1); }
  .el-dot.key { background: var(--acc); }
  .el-val { position: absolute; font: 600 1.6cqw/1 var(--mono);font-variant-numeric:tabular-nums; transform: translate(-50%, -100%); white-space: nowrap; letter-spacing: -0.02em; }
  .el-val.key { color: var(--acc); }
  .el-val.is-plan { color: var(--g1); }
  .el-tgt { position: absolute; border-top: var(--line) dashed var(--acc); }
  .el-tgt-l { position: absolute; font: 600 var(--t-lab)/1 var(--mono);font-variant-numeric:tabular-nums; color: var(--acc); white-space: nowrap; transform: translateY(-50%); background: var(--paper); padding: 0 0.3cqw; }

  /* 05 가로 폭포 */
  .wf-row { position: absolute; left: 0; right: 0; display: grid; grid-template-columns: 11cqw 1fr; align-items: center; }
  .wf-k { font-size: var(--t-body); font-weight: 600; }
  .wf-k.sub { color: var(--g1); }
  .wf-area { position: relative; height: 100%; }
  .wf-bar { position: absolute; top: 18%; bottom: 18%; border: var(--line) solid var(--ink); }
  .wf-bar.total { background: var(--ink); }
  .wf-bar.sub { background: var(--tint); }
  .wf-bar.key { background: var(--acc); border-color: var(--acc); }
  .wf-bar.neg { background-color: var(--paper); }
  .wf-v { position: absolute; top: 50%; transform: translateY(-50%); font: 600 var(--t-body)/1 var(--mono);font-variant-numeric:tabular-nums; white-space: nowrap; padding-left: 0.7cqw; }
  .wf-v.key { color: var(--acc); }
  .wf-conn { position: absolute; border-left: 1px dashed var(--g1); }

  /* 06 공차 점도표 */
  .dp-row { position: absolute; left: 0; right: 0; display: grid; grid-template-columns: 16cqw 1fr 20cqw; align-items: center; gap: 1.2cqw; border-top: 1px solid var(--g3); }
  .dp-name { display: flex; align-items: center; gap: 0.8cqw; font-size: var(--t-body); font-weight: 700; }
  .dp-track { position: relative; height: 100%; }
  .dp-line { position: absolute; left: 0; right: 0; top: 50%; border-top: 1px solid var(--g2); }
  .dp-band { position: absolute; top: 28%; bottom: 28%; background: var(--tint); border-left: var(--line) solid var(--ink); }
  .dp-prev { position: absolute; top: 50%; width: 1.2cqw; height: 1.2cqw; border: var(--line) solid var(--g1); border-radius: 50%; background: var(--paper); transform: translate(-50%, -50%); }
  .dp-cur { position: absolute; top: 50%; width: 1.25cqw; height: 1.25cqw; background: var(--ink); transform: translate(-50%, -50%); }
  .dp-cur.key { background: var(--acc); }
  .dp-gap { position: absolute; top: 50%; border-top: var(--line) solid var(--acc); }
  .dp-v, .dp-head { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 0.6cqw; text-align: right; }
  .dp-v { font: 500 1.2cqw/1.2 var(--mono);font-variant-numeric:tabular-nums; color: var(--g1); }
  .dp-v b { font-weight: 700; color: var(--ink); }
  .dp-v.key, .dp-v.key b { color: var(--acc); }
  .dp-head { position: absolute; right: 0; width: 20cqw; top: -3.4cqh; font: 600 var(--t-lab)/1.3 var(--sans); color: var(--g1); }
  .legend { display: flex; gap: 2cqw; align-items: center; font-size: var(--t-lab); color: var(--g1); }
  .legend span { display: inline-flex; align-items: center; gap: 0.5cqw; }
  .legend .sw { display: inline-block; }

  /* 07 브리지 */
  .br-bar { position: absolute; border: var(--line) solid var(--ink); }
  .br-bar.total { background: var(--ink); }
  .br-bar.pos { background-color: var(--paper); }
  .br-bar.neg { background-color: var(--paper); }
  .br-v { position: absolute; font: 600 var(--t-body)/1 var(--mono);font-variant-numeric:tabular-nums; transform: translateX(-50%); white-space: nowrap; }
  .br-conn { position: absolute; border-top: 1px dashed var(--g1); }
  .br-break { position: absolute; height: 1.6cqh; }
  .br-brk { position: absolute; border: var(--line) solid var(--acc); border-bottom: 0; }
  .br-brk-l { position: absolute; font: 700 var(--t-body)/1.2 var(--sans); color: var(--acc); transform: translate(-50%, -100%); white-space: nowrap; background: var(--paper); padding: 0 0.5cqw; }

  /* 08 토네이도 */
  .tn-row { position: absolute; left: 0; right: 0; display: grid; grid-template-columns: 15cqw 1fr; align-items: center; }
  .tn-k { font-size: var(--t-body); font-weight: 700; }
  .tn-k small { display: block; font: 500 var(--t-body)/1.3 var(--mono);font-variant-numeric:tabular-nums; color: var(--g1); margin-top: 0.3cqh; }
  .tn-area { position: relative; height: 100%; }
  .tn-bar { position: absolute; top: 22%; bottom: 22%; border: var(--line) solid var(--ink); }
  .tn-bar.lo { background: var(--ink); }
  .tn-bar.hi { background: var(--paper); }
  .tn-bar.key { background: var(--acc); border-color: var(--acc); }
  .tn-v { position: absolute; top: 50%; transform: translateY(-50%); font: 600 var(--t-body)/1 var(--mono);font-variant-numeric:tabular-nums; white-space: nowrap; }
  .tn-v.key { color: var(--acc); }
  .tn-axis { position: absolute; top: 0; bottom: 0; border-left: var(--line) solid var(--ink); }

  /* 09 간트 */
  .alloc { display: grid; grid-template-columns: 17cqw 1fr; align-items: center; gap: 1.2cqw; }
  .alloc-bar { display: flex; height: 5.2cqh; border: var(--line) solid var(--ink); }
  .alloc-bar > div { display: flex; align-items: center; justify-content: space-between; padding: 0 1cqw; font-size: var(--t-body); font-weight: 700; gap: 1cqw; }
  .alloc-bar .a1 { background: var(--acc); color: #fff; }
  .alloc-bar .a2 { border-left: var(--line) solid var(--ink); }
  .alloc-bar .a2 span { background: var(--paper); padding: 0.2cqh 0.5cqw; }
  .alloc-bar .mono { font-weight: 600; }
  .gt { position: relative; }
  .gt-head, .gt-row { display: grid; grid-template-columns: 17cqw 1fr; gap: 1.2cqw; align-items: center; }
  .gt-row { border-top: 1px solid var(--g3); }
  .gt-k { font-size: var(--t-body); font-weight: 700; line-height: 1.3; }
  .gt-k small { display: block; font: 500 var(--t-lab)/1.3 var(--mono);font-variant-numeric:tabular-nums; color: var(--g1); font-weight: 500; }
  .gt-k small.acc { color: var(--acc); }
  .gt-k .tag { display: inline-block; margin-left: 0.6cqw; padding: 0.3cqh 0.5cqw; border: 1.5px solid var(--g1); font: 600 var(--t-lab)/1 var(--sans); color: var(--g1); vertical-align: 0.15em; }
  .gt-cells { position: relative; height: 100%; }
  .gt-months { display: grid; grid-template-columns: repeat(12, 1fr); }
  .gt-months span { font: 600 var(--t-lab)/1 var(--mono);font-variant-numeric:tabular-nums; text-align: center; color: var(--g1); padding: 0.8cqh 0; }
  .gt-months span.q { color: var(--ink); }
  .gt-vl { position: absolute; top: 0; bottom: 0; border-left: 1px solid var(--g3); }
  .gt-vl.q { border-left-color: var(--g2); }
  .gt-bar { position: absolute; top: 56%; bottom: 14%; border: var(--line) solid var(--ink); }
  .gt-bar.key { background: var(--acc); border-color: var(--acc); }
  .gt-bar.dash { border-style: dashed; border-color: var(--g1); }
  .gt-ms { position: absolute; top: 71%; width: 1.1cqw; height: 1.1cqw; background: var(--ink); transform: translate(-50%, -50%) rotate(45deg); border: 2px solid var(--paper); box-sizing: content-box; }
  .gt-ms.key { background: var(--acc); }
  .gt-ml { position: absolute; font: 600 var(--t-lab)/1.2 var(--sans); white-space: nowrap; color: var(--ink); }
  .gt-now { position: absolute; top: -3.2cqh; bottom: 0; border-left: var(--line) solid var(--ink); }
  .gt-now span { position: absolute; top: 0; left: 0.4cqw; font: 700 var(--t-lab)/1 var(--mono);font-variant-numeric:tabular-nums; white-space: nowrap; }

  /* 10 마무리 */
  .cl { display: grid; grid-template-columns: 1.15fr 1fr; gap: 3.4cqw; height: 100%; }
  .cl-hl { font-size: 2.7cqw; font-weight: 800; letter-spacing: -0.03em; line-height: 1.2; margin-top: 1.6cqh; }
  .cl-fig { font: 600 7.2cqw/1 var(--mono);font-variant-numeric:tabular-nums; letter-spacing: -0.04em; margin-top: 1.6cqh; }
  .cl-fig small { font-size: 0.45em; letter-spacing: 0; margin-left: 0.1em; }
  .cl-sub { font-size: 1.2cqw; color: var(--ink-2); line-height: 1.5; margin-top: 1.6cqh; }
  .build { display: grid; grid-template-columns: 1fr auto 1fr auto 1fr auto 1fr auto 1fr; align-items: stretch; margin-top: 1.2cqh; }
  .build > div { border: var(--line) solid var(--ink); padding: 2cqh 0.8cqw; display: flex; flex-direction: column; justify-content: space-between; gap: 1cqh; }
  .build > div.key { border-color: var(--acc); background: var(--acc-tint); }
  .build .k { font-size: var(--t-lab); color: var(--g1); line-height: 1.3; }
  .build .v { font: 600 1.9cqw/1 var(--mono);font-variant-numeric:tabular-nums; letter-spacing: -0.03em; }
  .build .key .v, .build .key .k { color: var(--acc); }
  .build i { font: 600 1.3cqw/1 var(--mono);font-variant-numeric:tabular-nums; font-style: normal; align-self: center; padding: 0 0.5cqw; }
  .cl-res { margin-top: auto; display: grid; grid-template-columns: repeat(3, 1fr); border-top: var(--line) solid var(--ink); border-bottom: 1px solid var(--ink); }
  .cl-res > div { padding: 1.6cqh 1cqw 1.6cqh 0; }
  .cl-res > div + div { border-left: 1px solid var(--g3); padding-left: 1.2cqw; }
  .cl-res .v { font: 600 2.2cqw/1 var(--mono);font-variant-numeric:tabular-nums; margin-top: 1cqh; letter-spacing: -0.03em; }
  .cl-res .v small { font-size: 0.45em; letter-spacing: 0; }
  .steps-h { display: flex; justify-content: space-between; align-items: end; padding-bottom: 1cqh; border-bottom: var(--line) solid var(--ink); }
  .step { display: grid; grid-template-columns: 3.6cqw 1fr; gap: 1cqw; padding: 4.2cqh 0; border-bottom: 1px solid var(--g3); align-items: start; }
  .step .n { font: 700 1.6cqw/1 var(--mono);font-variant-numeric:tabular-nums; }
  .step .t { font-size: 1.3cqw; font-weight: 700; line-height: 1.35; }
  .step .m { font: 500 var(--t-lab)/1.4 var(--mono);font-variant-numeric:tabular-nums; color: var(--g1); margin-top: 0.6cqh; }
  .contact { margin-top: auto; padding: 1.6cqh 1.1cqw; border: 1px solid var(--ink); font-size: var(--t-lab); color: var(--g1); line-height: 1.6; }
  .contact b { color: var(--ink); }

  /* ---------- 인쇄 ---------- */
  @media print {
    html, body { background: var(--paper); overflow: visible; }
    .slide { position: relative !important; opacity: 1 !important; visibility: visible !important; transform: none !important; width: 100%; height: 100cqh; break-after: page; }
  }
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

<!-- ===================== 01 표지 ===================== -->
<section class="slide active" id="s-cover" data-title="표지" data-hd-skip>
  <div class="sheet">
    <div class="cv-left">
      <div class="lockup">AI ROASTING</div>
      <div class="cv-kicker">한빛인프라자산운용 · 2026 LP 연례 총회</div>
      <h1 class="cv-title">코어인프라 2호<br>2026 운용 보고</h1>
      <p class="cv-sub">6개 자산 EBITDA 880억 원, 분배수익률 <span class="acc">6.0%</span>로 연초 목표를 초과함</p>
      <div class="cv-meta">
        <div><div class="lab">펀드 약정</div><div class="v">8,000억 원</div></div>
        <div><div class="lab">납입 투자금</div><div class="v">7,200억 원</div></div>
        <div><div class="lab">기말 NAV</div><div class="v">8,403억 원</div></div>
        <div><div class="lab">대상</div><div class="v">출자자(LP) 18곳</div></div>
        <div><div class="lab">기준일</div><div class="v">2026년 11월 30일</div></div>
        <div><div class="lab">총회</div><div class="v">2026년 12월 4일</div></div>
      </div>
    </div>
    <div class="plan-wrap" aria-label="자산 배치도: 면적은 투자금 비례">
      <div class="dim-h"><i></i><i></i><span class="t" id="cv-dim-h"></span></div>
      <div class="dim-v"><i></i><i></i><span class="t" id="cv-dim-v"></span></div>
      <div class="plan" id="cover-plan"></div>
    </div>
    <div class="tb cover">
      <div>자산 배치도: 면적은 자산별 투자금에 비례함</div>
      <div><span>작성</span><span class="tb-strong">IR실</span></div>
      <div><span>문서</span><span class="tb-strong">DD-CI2-2612</span></div>
      <div><span>REV</span><span class="tb-strong">0 총회 배포본</span></div>
    </div>
  </div>
</section>

<!-- ===================== 02 요약 + 도면 목록 ===================== -->
<section class="slide" id="s-summary" data-title="요약과 아젠다">
  <div class="sheet">
    <div class="hd">
      <div class="kicker"><b>SUMMARY</b><span>핵심 지표 점검</span></div>
      <h2 class="hl" data-hd="title">올해 핵심 지표 4개 중 3개가 연초 목표를 초과함</h2>
      <p class="sub" data-hd="sub">핵심 지표 4개의 실적과 목표, 아젠다(2026년 11월 30일 기준)</p>
      <div class="hd-rule"></div>
    </div>
    <div class="bd" data-hd="body">
      <div class="sum">
        <div class="gauges" id="kpi-gauges"></div>
        <div>
          <div class="idx-head"><span class="lab">아젠다 · Agenda</span><span class="lab">항목과 핵심 수치</span></div>
          <div class="idx-list" id="sheet-index"></div>
          <div class="fund" id="fund"></div>
          <div class="cb-key"><span class="cb"><span>A2</span><span data-ref="s-ops"></span></span><div class="note"><b>상세 기호 표기 기준</b><br>위 칸은 자산 ID, 아래 칸은 상세 시트 번호임</div></div>
        </div>
      </div>
    </div>
    <div class="tb">
      <div>출처: 한빛인프라자산운용 운용 원장, 2026년 11월 30일 기준(가상)</div>
    </div>
  </div>
</section>

<!-- ===================== 03 자산 원장 ===================== -->
<section class="slide" id="s-ledger" data-title="자산 원장" data-fig="EBITDA 880억 원">
  <div class="sheet">
    <div class="hd">
      <div class="kicker"><b>PORTFOLIO</b><span>자산 원장</span></div>
      <h2 class="hl" data-hd="title">도로와 데이터센터 2곳이 EBITDA의 59.7%를 차지함</h2>
      <p class="sub" data-hd="sub">자산 6개의 투자금, 가동률, EBITDA 원장(억 원, %, 2026년 1~11월 연환산)</p>
      <div class="hd-rule"></div>
    </div>
    <div class="bd" data-hd="body">
      <table class="ledger" id="ledger"></table>
    </div>
    <div class="tb">
      <div>출처: SPV별 2026년 1~11월 관리회계, 연환산(가상). 가동률은 물류·데이터센터는 임대율 기준</div>
    </div>
  </div>
</section>

<!-- ===================== 04 분배 이력 (표고 표식) ===================== -->
<section class="slide" id="s-dist" data-title="분배수익률 이력" data-fig="6.0%">
  <div class="sheet">
    <div class="hd">
      <div class="kicker"><b>DISTRIBUTION</b><span>분배수익률 이력</span></div>
      <h2 class="hl" data-hd="title">분배수익률은 4년 동안 1.9%p 상승해 6.0%를 기록함</h2>
      <p class="sub" data-hd="sub">연간 분배수익률 이력과 2027년 목표(%, 납입 투자금 대비, 2022~2027년)</p>
      <div class="hd-rule"></div>
    </div>
    <div class="bd" data-hd="body">
      <div class="lab-k abs" style="left:0;top:0">연간 분배수익률(%, 납입 투자금 대비)</div>
      <div class="chart" id="elev" style="left:3cqw;right:29cqw;top:5cqh;bottom:7.5cqh"></div>
      <div class="side" style="width:25cqw">
        <div class="lab">2026 분배 산식</div>
        <div class="big hero acc">6.0<small>%</small></div>
        <div class="note" style="margin:1cqh 0 0.4cqh">분배금 ÷ 납입 투자금</div>
        <div class="kv"><span class="k">분배금</span><span class="v">432억 원</span></div>
        <div class="kv"><span class="k">납입 투자금</span><span class="v">7,200억 원</span></div>
        <div class="kv"><span class="k">연초 목표</span><span class="v">5.8%</span></div>
        <div class="kv"><span class="k">2022년 대비</span><span class="v">+1.9%p</span></div>
        <div class="kv" style="border-bottom:1px solid var(--g3)"><span class="k">2027년 목표</span><span class="v">6.1%</span></div>
        <div class="notes"><div class="lab">Notes · 주기</div><ol><li>분배수익률은 2022년 이후 4년 연속 상승함</li><li>2027년 목표 6.1%는 신규 투자 800억 원을 제외한 값임</li></ol></div>
      </div>
    </div>
    <div class="tb">
      <div>출처: 연도별 분배 결의 원장(가상). 2027년은 계획값</div>
    </div>
  </div>
</section>

<!-- ===================== 05 현금 흐름 (가로 폭포) ===================== -->
<section class="slide" id="s-cash" data-title="현금 흐름과 분배" data-fig="DSCR 2.35배">
  <div class="sheet">
    <div class="hd">
      <div class="kicker"><b>CASH FLOW</b><span>EBITDA에서 분배까지</span></div>
      <h2 class="hl" data-hd="title">EBITDA 880억 원 중 432억 원을 LP에 분배함</h2>
      <p class="sub" data-hd="sub">EBITDA에서 LP 분배까지 현금 흐름과 부채 상환 여력(억 원, 2026년 연환산)</p>
      <div class="hd-rule"></div>
    </div>
    <div class="bd" data-hd="body">
      <div class="chart" id="wf" style="left:0;right:29cqw;top:0;bottom:4.5cqh"></div>
      <div class="side" style="width:25cqw">
        <div class="lab">부채 상환 여력</div>
        <div class="big">2.35<small>배</small></div>
        <div class="note" style="margin:1cqh 0 2cqh">DSCR = CFADS ÷ 원리금</div>
        <div class="kv"><span class="k">CFADS</span><span class="v">777억 원</span></div>
        <div class="kv"><span class="k">원리금(이자 + 원금)</span><span class="v">330억 원</span></div>
        <div class="kv"><span class="k">약정 하한</span><span class="v">1.20배</span></div>
        <div class="kv" style="border-bottom:1px solid var(--g3)"><span class="k">분배 전환율</span><span class="v acc">49.1%</span></div>
        <div class="notes"><div class="lab">Notes · 주기</div><ol><li>유보 적립 15억 원은 대수선 충당금임</li><li>분배금 432억 원은 2026년 12월 21일 지급 예정임</li></ol></div>
      </div>
    </div>
    <div class="tb">
      <div>출처: 펀드 현금흐름 원장, 2026년 연환산(가상). 단위 억 원</div>
    </div>
  </div>
</section>

<!-- ===================== 06 자산별 가동률 (공차 점도표) ===================== -->
<section class="slide" id="s-ops" data-title="자산별 가동률" data-fig="97.1%">
  <div class="sheet">
    <div class="hd">
      <div class="kicker"><b>OPERATIONS</b><span>자산별 가동률과 목표</span></div>
      <h2 class="hl" data-hd="title">6개 자산 중 당진 물류센터만 가동률 목표에 미달함</h2>
      <p class="sub" data-hd="sub">자산별 가동률과 목표, 전년 대비 변화(%, %p, 2025년과 2026년)</p>
      <div class="hd-rule"></div>
    </div>
    <div class="bd" data-hd="body">
      <div class="legend abs" style="left:0;top:0" id="dp-legend"></div>
      <div class="chart" id="dp" style="left:0;right:29cqw;top:5cqh;bottom:4cqh"></div>
      <div class="side" style="width:25cqw">
        <div class="lab">투자금 가중 평균</div>
        <div class="big">97.1<small>%</small></div>
        <div class="note" style="margin:1cqh 0 2cqh">목표 97.5%(자산별 목표의 투자금 가중 평균), 차이 −0.4%p</div>
        <div class="kv"><span class="k">목표 달성 자산</span><span class="v">5 / 6곳</span></div>
        <div class="kv"><span class="k">물류센터 임대율</span><span class="v acc">88.6%</span></div>
        <div class="kv"><span class="k">물류센터 목표</span><span class="v">95.0%</span></div>
        <div class="kv" style="border-bottom:1px solid var(--g3)"><span class="k">목표 달성 시 가중 평균</span><span class="v">97.9%</span></div>
        <div class="notes"><div class="lab">Notes · 주기</div><ol><li>물류센터는 2026년 7월 임차인 1곳의 계약이 종료되어 공실이 발생함</li><li>후속 임차인 2곳과 협의 중임</li></ol></div>
      </div>
    </div>
    <div class="tb">
      <div>출처: 자산별 운영 월보, 2026년 1~11월 평균(가상). 물류·데이터센터는 임대율</div>
    </div>
  </div>
</section>

<!-- ===================== 07 NAV 변동 (세로 브리지) ===================== -->
<section class="slide" id="s-nav" data-title="NAV 변동" data-fig="8,403억 원">
  <div class="sheet">
    <div class="hd">
      <div class="kicker"><b>NAV BRIDGE</b><span>순자산가치 변동</span></div>
      <h2 class="hl" data-hd="title">NAV 수익률은 7.4%로 목표 7.0%를 초과함</h2>
      <p class="sub" data-hd="sub">기초 NAV에서 기말 NAV까지 변동 요인(억 원, 2026년)</p>
      <div class="hd-rule"></div>
    </div>
    <div class="bd" data-hd="body">
      <div class="lab-k abs" style="left:0;top:0">순자산가치(억 원), 세로축 7,600억 원 아래 생략</div>
      <div class="note abs" style="right:0;top:0;text-align:right">단순 방식으로 계산함(수익 585억 원 ÷ 기초 NAV 7,950억 원)<br>3월 납입 300억 원을 9/12만 반영하면 585 ÷ 8,175 = 7.2%임<br>평가 변동은 데이터센터 +210억 원, 물류센터 −95억 원으로 순 +115억 원임</div>
      <div class="chart" id="bridge" style="left:4.6cqw;right:0;top:8.5cqh;bottom:6.5cqh"></div>
    </div>
    <div class="tb">
      <div>출처: 외부 평가기관 2026년 11월 공정가치 평가, 펀드 회계 원장(가상)</div>
    </div>
  </div>
</section>

<!-- ===================== 08 민감도 (토네이도) ===================== -->
<section class="slide" id="s-risk" data-title="2027 분배 민감도" data-fig="−0.15%p">
  <div class="sheet">
    <div class="hd">
      <div class="kicker"><b>RISK</b><span>2027년 분배수익률 민감도</span></div>
      <h2 class="hl" data-hd="title">고정금리로 전환하면 금리 100bp 상승 영향이 −0.15%p로 축소됨</h2>
      <p class="sub" data-hd="sub">변수별 2027년 분배수익률 민감도(%p, 기준 6.1%)</p>
      <div class="hd-rule"></div>
    </div>
    <div class="bd" data-hd="body">
      <div class="legend abs" style="left:0;top:0"><span><i class="sw" style="width:1.6cqw;height:1.2cqh;background:var(--ink)"></i>악화 시</span><span><i class="sw" style="width:1.6cqw;height:1.2cqh;border:1.5px solid var(--ink)"></i>개선 시</span><span id="tn-base"></span></div>
      <div class="chart" id="tornado" style="left:0;right:29cqw;top:5cqh;bottom:6cqh"></div>
      <div class="side" style="width:25cqw">
        <div class="lab-k">조치하지 않을 때</div>
        <div class="big">−0.29<small>%p</small></div>
        <div class="note" style="margin:1cqh 0 2cqh">변동금리 2,100억 원을 그대로 유지할 때의 영향</div>
        <div class="kv"><span class="k">전환 전 변동금리 차입</span><span class="v">2,100억 원</span></div>
        <div class="kv"><span class="k">전환 후 변동금리 차입</span><span class="v">1,100억 원</span></div>
        <div class="kv"><span class="k">전환 후 영향(차트 반영)</span><span class="v acc">−0.15%p</span></div>
        <div class="kv" style="border-bottom:1px solid var(--g3)"><span class="k">전환 예정</span><span class="v">2027년 1월</span></div>
        <div class="notes"><div class="lab">Notes · 주기</div><ol><li>변수는 한 번에 하나씩만 변한다고 가정함</li><li>전환 후 금리와 통행량이 함께 악화하면 영향이 −0.36%p로 커짐</li></ol></div>
      </div>
    </div>
    <div class="tb">
      <div>출처: 2027년 사업계획 모델, 투자금 7,200억 원 기준, 신규 투자 제외(가상)</div>
    </div>
  </div>
</section>

<!-- ===================== 09 투자 계획 (배정 막대 + 간트) ===================== -->
<section class="slide" id="s-plan" data-title="2027 투자와 실행 계획" data-fig="잔여 800억 원">
  <div class="sheet">
    <div class="hd">
      <div class="kicker"><b>PIPELINE</b><span>2027년 투자와 실행 계획</span></div>
      <h2 class="hl" data-hd="title">잔여 약정 800억 원을 2027년 5월까지 2건에 배정할 계획임</h2>
      <p class="sub" data-hd="sub">잔여 약정 배정과 2027년 실행 일정(억 원, 2027년 1~12월)</p>
      <div class="hd-rule"></div>
    </div>
    <div class="bd" data-hd="body">
      <div class="alloc">
        <div class="gt-k">잔여 약정 800억 원<small>약정 8,000억 원<br>투자 완료 7,200억 원</small></div>
        <div class="alloc-bar" id="alloc"></div>
      </div>
      <div class="gt" id="gantt" style="margin-top:3.6cqh"></div>
    </div>
    <div class="tb">
      <div>출처: 투자위원회 안건 목록, 2026년 11월 기준(가상)</div>
    </div>
  </div>
</section>

<!-- ===================== 10 결론과 다음 조치 ===================== -->
<section class="slide" id="s-close" data-title="결론과 다음 조치" data-fig="목표 6.1%" data-hd-skip>
  <div class="sheet">
    <div class="bd" style="top:4.5cqh;bottom:9cqh">
      <div class="cl">
        <div style="display:flex;flex-direction:column">
          <div class="kicker"><b>CONCLUSION</b><span>2027년 운용 목표</span></div>
          <h2 class="cl-hl">2027년 분배수익률 목표를 6.1%로 설정함</h2>
          <div class="cl-fig acc" aria-hidden="true">6.1<small>%</small></div>
          <p class="cl-sub">1월 고정금리 전환과 6월 물류센터 임대율 95% 회복을 전제로 함</p>
          <div class="lab-k" style="margin-top:auto">2027년 목표 구성 (분배수익률, 단위 %p)</div>
          <div class="build">
            <div><span class="k">2026 실적</span><span class="v">6.00%</span></div>
            <i>+</i>
            <div><span class="k">물류 임대율 회복</span><span class="v">+0.07</span></div>
            <i>+</i>
            <div><span class="k">요금·임대료 물가 연동</span><span class="v">+0.12</span></div>
            <i>−</i>
            <div><span class="k">고정금리 전환 이자</span><span class="v">0.05</span></div>
            <i>=</i>
            <div class="key"><span class="k">2027 합계</span><span class="v">6.14%</span></div>
          </div>
          <div class="note" style="margin-top:1.4cqh">물류 회복분: 임대료 증가분 9.4억 원 × 6/12 ÷ 납입 7,200억 원<br>(9.4억 원 = 연 임대료 130억 원 × 6.4%p ÷ 88.6%, 7~12월분만 반영)<br>물가 연동분: 연동 대상 수입 430억 원 × 물가 가정 2.0% ÷ 7,200억 원<br>금리 전환분: 1,000억 원 × 고정·변동 금리 차 0.36%p ÷ 7,200억 원<br>합계 6.14%를 반올림해 목표를 6.1%로 설정함. 다른 비용 변화는 없다고 가정함</div>
          <div class="cl-res">
            <div><div class="lab">2026 분배수익률</div><div class="v">6.0<small>%</small></div></div>
            <div><div class="lab">2026 DSCR</div><div class="v">2.35<small>배</small></div></div>
            <div><div class="lab">2026 NAV 수익률</div><div class="v">7.4<small>%</small></div></div>
          </div>
        </div>
        <div style="display:flex;flex-direction:column">
          <div class="steps-h"><span class="lab">다음 조치</span><span class="lab">기한 · 담당</span></div>
          <div class="step"><span class="n">01</span><div><div class="t">변동금리 차입 1,000억 원 고정금리 전환</div><div class="m">2027.01 · 재무팀</div></div></div>
          <div class="step"><span class="n">02</span><div><div class="t">평택 BESS 450억 원 투자심의 상정</div><div class="m">2027.03 · 투자팀</div></div></div>
          <div class="step"><span class="n">03</span><div><div class="t">당진 물류센터 임대율 95% 회복</div><div class="m">2027.06 · 자산관리팀</div></div></div>
          <div class="contact">문의 <b>한빛인프라자산운용 IR실</b> · ir@hanbit-infra.example<br>다음 보고 <b>2027년 5월 반기 운용 보고</b></div>
        </div>
      </div>
    </div>
    <div class="tb">
      <div>본 자료의 회사, 자산, 수치는 모두 가상이며 투자 권유가 아님</div>
    </div>
  </div>
</section>

</div>

<script>
/* =====================================================================
   DATA: 덱의 모든 차트 수치는 여기서만 고친다. 숫자는 서로 맞물린다.
   - 투자금 합 7,200억 원, EBITDA 합 880억 원
   - 가중 가동률 = Σ(inv × util) ÷ 7,200 = 97.1%, 펀드 목표 97.5% = Σ(inv × target) ÷ 7,200
   - EBITDA는 펀드 지분 해당분(A3 70%, A5 60% 반영) 기준
   - 지원 범위: 자산 3~8개(표지 배치도, 원장, 점도표), 핵심 지표 3~5개, 분배 이력 4~8개 연도,
     현금 흐름 5~9행, NAV 브리지 5~9개 막대, 민감도 3~6개 변수, 간트 3~6행(1~12월).
     축 최대·최소와 눈금, 행·열 간격은 모두 데이터 개수와 값에서 계산한다.
   - 분배 432 = 880 − 68 − 35 − 210 − 120 − 15, DSCR = 777 ÷ 330 = 2.35
   - NAV: 7,950 + 300 − 432 + 470 + 210 − 95 = 8,403, 수익률 585 ÷ 7,950 = 7.4%
   ===================================================================== */
const DATA = {
  assets: [
    // inv 투자금(억 원), util 2026 가동률(%), util25 2025, target 목표(%), ebitda 2026(억 원)
    { id: 'A1', name: '경춘 연결도로',   sector: '교통',   hatch: 'h-diag',  model: '통행료(수요형)', stake: '100%', inv: 1800, util: 99.3, util25: 99.1, target: 99.0, ebitda: 270, term: '22.0' },
    { id: 'A2', name: '당진 물류센터',   sector: '물류',   hatch: 'h-horz',  model: '임대료',         stake: '100%', inv: 900,  util: 88.6, util25: 94.8, target: 95.0, ebitda: 72,  term: '4.5' },
    { id: 'A3', name: '김포 데이터센터', sector: '디지털', hatch: 'h-cross', model: '장기 임대',      stake: '70%',  inv: 1700, util: 98.6, util25: 97.9, target: 98.0, ebitda: 255, term: '9.0' },
    { id: 'A4', name: '새만금 태양광',   sector: '에너지', hatch: 'h-vert',  model: '장기 PPA',       stake: '100%', inv: 1100, util: 97.8, util25: 98.1, target: 97.0, ebitda: 121, term: '18.0' },
    { id: 'A5', name: '오창 연료전지',   sector: '에너지', hatch: 'h-vert',  model: '고정가 계약',    stake: '60%',  inv: 700,  util: 95.2, util25: 94.6, target: 95.0, ebitda: 77,  term: '15.0' },
    { id: 'A6', name: '남양주 하수처리', sector: '환경',   hatch: 'h-dot',   model: '임대형(BTL)',    stake: '100%', inv: 1000, util: 99.0, util25: 98.9, target: 98.5, ebitda: 85,  term: '16.0' }
  ],
  keyAssets: ['A1', 'A3'],      // 03 원장에서 강조할 행
  keyOps: 'A2',                 // 06 점도표에서 강조할 행
  // 표지 배치도: 열 → 줄 → 칸의 묶음만 적는다. 크기는 JS가 inv로 계산한다(슬라이스 트리맵).
  // 열 폭 = 열 투자금 ÷ 전체, 줄 높이 = 줄 투자금 ÷ 열 투자금, 칸 폭 = 자산 투자금 ÷ 줄 투자금
  plan: [ [['A1'], ['A3']], [['A4', 'A6'], ['A2', 'A5']] ],
  kpis: [
    { name: '분배수익률',  unit: '%', actual: 6.0,  target: 5.8,  min: 4, max: 7,   dec: 1, note: '분배금 ÷ 납입 투자금' },
    { name: 'DSCR',        unit: '배', actual: 2.35, target: 2.0, min: 1, max: 3,   dec: 2, note: '내부 목표 2.00, 약정 하한 1.20배' },
    { name: '가중 가동률', unit: '%', actual: 97.1, target: 97.5, min: 95, max: 100, dec: 1, note: '투자금 가중 평균' },
    { name: 'NAV 수익률',  unit: '%', actual: 7.4,  target: 7.0,  min: 5, max: 9,   dec: 1, note: '수익 585억 원 ÷ 기초 NAV' }
  ],
  // 펀드 누적 성과(설정 2022년 이후). DPI = 누적 분배 ÷ 납입, TVPI = (누적 분배 + 기말 NAV) ÷ 납입
  // 순 IRR은 보수 차감 후 LP 현금흐름 기준 값을 그대로 적는다(덱 안에서 계산하지 않음)
  fund: { cumDist: 1780, netIrr: 8.2 },
  dist: { target: { year: '2026', v: 5.8 }, rows: [
    { y: '2022', v: 4.1 }, { y: '2023', v: 4.8 }, { y: '2024', v: 5.3 }, { y: '2025', v: 5.6 },
    { y: '2026', v: 6.0, key: true }, { y: '2027 목표', v: 6.1, plan: true }
  ] },
  cash: { rows: [
    { k: 'EBITDA', v: 880, type: 'total' }, { k: '유지 CAPEX', v: -68 }, { k: '법인세', v: -35 },
    { k: 'CFADS', v: 777, type: 'sub' }, { k: '이자', v: -210 }, { k: '원금 상환', v: -120 },
    { k: '유보 적립', v: -15 }, { k: 'LP 분배', v: 432, type: 'key' }
  ] },
  nav: { step: 200, bracket: [3, 5], bracketLabel: '수익 585억 원 = 기초 NAV의 7.4%', rows: [
    { k: '기초 NAV', v: 7950, type: 'total' }, { k: '추가 납입', v: 300 }, { k: '분배', v: -432 },
    { k: '운용 수익', v: 470 }, { k: '평가 변동\n데이터센터', v: 210 }, { k: '평가 변동\n물류센터', v: -95 },
    { k: '기말 NAV', v: 8403, type: 'total' }
  ] },
  // 민감도: 기준은 2027 목표(고정금리 전환 반영). 금리 영향 = 전환 후 변동금리 1,100억 원 × 1%p ÷ 7,200 = 0.15%p
  // 행은 영향이 큰 순서로 적는다. 지원 범위 3~6개 변수
  sens: { base: 6.1, rows: [
    { k: '전력 판매단가', r: '±10%', lo: -0.24, hi: 0.20 },
    { k: '도로 통행량', r: '±5%', lo: -0.21, hi: 0.19 },
    { k: '금리', r: '±100bp', lo: -0.15, hi: 0.15, key: true },
    { k: '물류 임대율', r: '±5%p', lo: -0.12, hi: 0.10 },
    { k: '데이터센터 전력비', r: '±10%', lo: -0.08, hi: 0.07 }
  ] },
  alloc: [ { k: '김포 데이터센터 2기 증설', v: 350, cls: 'a1', st: '승인' }, { k: '평택 BESS', v: 450, cls: 'a2 h-diag', st: '3월 심의 예정' } ],
  // 간트: 월은 1~12, s~e는 막대 범위(포함), ms는 마일스톤 [월, 라벨]
  gantt: [
    { k: '김포 데이터센터 2기 증설', m: '350억 원 · 승인', key: true, bars: [[1, 5, 'key']], ms: [[2, '1차 납입 200억 원'], [5, '2차 150억 원']] },
    { k: '평택 BESS(1~2월 실사)', m: '450억 원 · 3월 심의 예정', bars: [[1, 2, 'h-diag']], ms: [[3, '투자심의'], [5, '납입 450억 원']] },
    { k: '변동금리 차입 고정 전환', m: '1,000억 원', bars: [], ms: [[1, '전환 완료']] },
    { k: '당진 물류센터 임대 회복', m: '88.6% → 95%', bars: [[1, 6, '']], ms: [[6, '임대율 95%']] },
    { k: '울산 수소충전', hold: true, m: '280억 원 · 약정 여력 없음', bars: [[7, 12, 'dash']], ms: [], note: '후속 펀드 이관 검토' }
  ]
};

/* ---------- 유틸 ---------- */
const $ = (s, r = document) => r.querySelector(s);
const el = (tag, cls, html, style) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; if (style) e.style.cssText = style; return e; };
const fmt = (n, d = 0) => Number(n).toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
const sgn = (n, d = 0) => (n > 0 ? '+' : n < 0 ? '−' : '') + fmt(Math.abs(n), d);
const cb = (top, bottom, extra = '') => `<span class="cb ${extra}"><span>${top}</span><span>${bottom}</span></span>`;
const slides = [...document.querySelectorAll('.slide')];
const sheetNo = id => String(slides.findIndex(s => s.id === id) + 1).padStart(2, '0');

/* ---------- 교차 참조와 구역 번호 ---------- */
slides.forEach((s, i) => {
  s.querySelectorAll('[data-ref]').forEach(r => { r.textContent = sheetNo(r.dataset.ref); });
  if (s.id !== 's-cover') return; // 구역 번호는 표지에만 둔다(장식, 내용 아님)
  const z = el('div', 'zones');
  const nx = 8, ny = 4, letters = 'ABCDEFGH';
  // 구역 경계 틱은 시트 테두리 바깥 0.6cqw 길이
  for (let k = 0; k < nx; k++) {
    const x = `calc(1.6cqw + (100cqw - 3.2cqw) * ${(k + 0.5) / nx})`;
    z.appendChild(el('span', '', k + 1, `left:${x};top:0.8cqw`));
    z.appendChild(el('span', '', k + 1, `left:${x};top:calc(100cqh - 0.8cqw)`));
    if (k) { const bx = `calc(1.6cqw + (100cqw - 3.2cqw) * ${k / nx})`; z.appendChild(el('i', '', null, `left:${bx};top:1cqw;width:1px;height:0.6cqw`)); z.appendChild(el('i', '', null, `left:${bx};top:calc(100cqh - 1.6cqw);width:1px;height:0.6cqw`)); }
  }
  for (let k = 0; k < ny; k++) {
    const y = `calc(1.6cqw + (100cqh - 3.2cqw) * ${(k + 0.5) / ny})`;
    z.appendChild(el('span', '', letters[k], `top:${y};left:0.8cqw`));
    z.appendChild(el('span', '', letters[k], `top:${y};left:calc(100cqw - 0.8cqw)`));
    if (k) { const by = `calc(1.6cqw + (100cqh - 3.2cqw) * ${k / ny})`; z.appendChild(el('i', '', null, `top:${by};left:1cqw;height:1px;width:0.6cqw`)); z.appendChild(el('i', '', null, `top:${by};left:calc(100cqw - 1.6cqw);height:1px;width:0.6cqw`)); }
  }
  s.insertBefore(z, s.firstChild);
});

/* ---------- 01 표지 배치도 ---------- */
(() => {
  const host = $('#cover-plan'); const ref = sheetNo('s-ledger');
  const inv = id => DATA.assets.find(a => a.id === id).inv;
  const sum = ids => ids.reduce((t, id) => t + inv(id), 0);
  const total = DATA.assets.reduce((t, a) => t + a.inv, 0);
  $('#cv-dim-h').textContent = `투자금 합계 ${fmt(total)}억 원`;
  $('#cv-dim-v').textContent = `자산 ${DATA.assets.length}개`;
  // x = 앞 열 누계 ÷ total, w = 열 합 ÷ total; y·h는 열 안의 줄 합 비율; 칸 x·w는 줄 안의 자산 비율
  const rect = {}; let cx = 0;
  DATA.plan.forEach(col => {
    const cs = col.flat().reduce((t, id) => t + inv(id), 0); const cw = cs / total * 100; let cy = 0;
    col.forEach(row => {
      const rs = sum(row); const rh = rs / cs * 100; let rx = cx;
      row.forEach(id => { const w = inv(id) / rs * cw; rect[id] = [rx, cy, w, rh]; rx += w; });
      cy += rh;
    });
    cx += cw;
  });
  DATA.assets.forEach(a => {
    const [x, y, w, h] = rect[a.id];
    const p = el('div', 'plot ' + a.hatch, null, `left:calc(${x}% + 0.45cqw);top:calc(${y}% + 0.45cqw);width:calc(${w}% - 0.9cqw);height:calc(${h}% - 0.9cqw)`);
    p.appendChild(el('div', 'plot-tag' + (w < 30 ? ' stack' : ''), `${cb(a.id, ref, 'sm')}<div><div class="nm">${a.name}</div><div class="vv">${fmt(a.inv)}억 원</div></div>`));
    host.appendChild(p);
  });
})();

/* ---------- 02 검측 게이지 + 도면 목록 ---------- */
(() => {
  const host = $('#kpi-gauges');
  DATA.kpis.forEach(k => {
    const ok = k.actual >= k.target;
    const pos = v => ((v - k.min) / (k.max - k.min) * 100).toFixed(2) + '%';
    const row = el('div', 'g-row');
    row.appendChild(el('div', 'g-name', `${k.name}<div class="note">${k.note}</div>`));
    row.appendChild(el('div', 'g-val' + (ok ? '' : ''), `${fmt(k.actual, k.dec)}<small>${k.unit}</small>`));
    const t = el('div', 'g-track');
    // 축: 가로선 + 양끝 눈금, 목표 이상 구간은 옅은 면
    t.appendChild(el('div', 'abs', null, `left:${pos(k.target)};right:0;top:22%;height:30%;background:var(--tint)`));
    t.appendChild(el('div', 'abs', null, `left:0;right:0;top:52%;border-top:1px solid var(--ink)`));
    [k.min, k.max].forEach(v => {
      t.appendChild(el('div', 'abs', null, `left:${pos(v)};top:44%;height:16%;border-left:1px solid var(--ink)`));
      t.appendChild(el('div', 'xlab', fmt(v, 0), `left:${pos(v)};top:64%;color:var(--g1);font-weight:500`));
    });
    t.appendChild(el('div', 'abs', null, `left:${pos(k.target)};top:10%;height:52%;border-left:1.5px dashed var(--ink)`));
    // 실적이 목표에 가까우면(범위의 10% 미만) 목표 라벨을 선 위로 올려 표식과 겹치지 않게 한다
    const near = Math.abs(k.actual - k.target) / (k.max - k.min) < 0.1;
    t.appendChild(el('div', 'xlab', `목표 ${fmt(k.target, k.dec)}`, near ? `left:${pos(k.target)};bottom:92%;background:var(--paper);padding:0 0.3cqw` : `left:${pos(k.target)};top:64%`));
    t.appendChild(el('div', 'abs', null, `left:${pos(k.actual)};top:37%;width:1.1cqw;height:1.1cqw;transform:translate(-50%,0);background:${ok ? 'var(--acc)' : 'var(--ink)'}`));
    row.appendChild(t);
    row.appendChild(el('div', 'g-st' + (ok ? ' ok' : ''), ok ? '달성' : '미달'));
    host.appendChild(row);
  });
  // 펀드 누적 성과: 납입 = 자산 투자금 합, 기말 NAV = NAV 브리지 마지막 막대
  const F = DATA.fund; const paid = DATA.assets.reduce((t, a) => t + a.inv, 0); const navEnd = DATA.nav.rows[DATA.nav.rows.length - 1].v;
  $('#fund').innerHTML = `<div><div class="lab">순 IRR · 설정 이후</div><div class="v">${fmt(F.netIrr, 1)}<small>%</small></div><div class="note">보수 차감 후</div></div>`
    + `<div><div class="lab">DPI</div><div class="v">${fmt(F.cumDist / paid, 2)}<small>배</small></div><div class="note">누적 분배 ÷ 납입</div></div>`
    + `<div><div class="lab">TVPI</div><div class="v">${fmt((F.cumDist + navEnd) / paid, 2)}<small>배</small></div><div class="note">(분배 + NAV) ÷ 납입</div></div>`;
  const idx = $('#sheet-index');
  slides.forEach((s, i) => {
    if (i < 2) return;
    idx.appendChild(el('div', 'idx-row', `<span class="n">${String(i - 1).padStart(2, '0')}</span><span class="t">${s.dataset.title}</span><span class="f">${s.dataset.fig || ''}</span>`));
  });
})();

/* ---------- 03 자산 원장 ---------- */
(() => {
  const t = $('#ledger'); const ref = sheetNo('s-ops');
  const totInv = DATA.assets.reduce((a, b) => a + b.inv, 0);
  const totE = DATA.assets.reduce((a, b) => a + b.ebitda, 0);
  const wUtil = DATA.assets.reduce((a, b) => a + b.inv * b.util, 0) / totInv;
  const keyE = DATA.assets.filter(a => DATA.keyAssets.includes(a.id)).reduce((a, b) => a + b.ebitda, 0);
  // 자산이 7개 이상이면 계약 잔존 열을 빼 표 밀도를 낮춘다(지원 범위 3~8개)
  const showTerm = DATA.assets.length <= 6;
  const nSector = new Set(DATA.assets.map(a => a.sector)).size;
  let h = `<thead><tr><th style="width:4.4cqw">ID</th><th>자산</th><th>섹터</th><th>수익 구조</th><th class="r">지분</th><th class="r">투자금<small>억 원</small></th><th class="r">가동률<small>2026, %</small></th>${showTerm ? '<th class="r">계약 잔존<small>년</small></th>' : ''}<th class="r">EBITDA<small>2026, 억 원</small></th><th class="r">EBITDA 비중<small>%</small></th></tr></thead><tbody>`;
  DATA.assets.forEach(a => {
    const sh = a.ebitda / totE * 100; const key = DATA.keyAssets.includes(a.id);
    h += `<tr><td>${cb(a.id, ref, 'sm' + (key ? ' is-acc' : ''))}</td><td class="nm">${a.name}</td><td class="nw">${a.sector}</td><td class="nw">${a.model}</td><td class="num">${a.stake}</td><td class="num">${fmt(a.inv)}</td><td class="num">${fmt(a.util, 1)}</td>${showTerm ? `<td class="num">${a.term}</td>` : ''}<td class="num">${fmt(a.ebitda)}</td>
      <td class="num${key ? ' acc' : ''}">${fmt(sh, 1)}</td></tr>`;
  });
  h += `<tr class="tot"><td></td><td class="nw">합계 ${DATA.assets.length}개 자산</td><td class="nw">${nSector}개 섹터</td><td></td><td></td><td class="num">${fmt(totInv)}</td><td class="num">${fmt(wUtil, 1)}*</td>${showTerm ? '<td></td>' : ''}<td class="num">${fmt(totE)}</td><td class="num">${DATA.keyAssets.join(' + ')} = <span class="acc">${fmt(keyE / totE * 100, 1)}</span></td></tr></tbody>`;
  t.innerHTML = h;
  const keyInv = DATA.assets.filter(a => DATA.keyAssets.includes(a.id)).reduce((v, a) => v + a.inv, 0);
  t.insertAdjacentHTML('afterend', `<div class="note" style="margin-top:1.2cqh">* 투자금 가중 평균. EBITDA는 펀드 지분 해당분 기준(A3 70%, A5 60% 반영)임. 상세 기호 아래 칸은 운영 시트 번호(${ref})임. ${DATA.keyAssets.join(', ')} 투자금 ${fmt(keyInv)}억 원은 전체의 ${fmt(keyInv / totInv * 100, 1)}%임</div>`);
})();

/* ---------- 04 표고 표식 차트 ----------
   y(%) = 100 − v ÷ max × 100, x(%) = (i + 0.5) ÷ n × 100 */
(() => {
  const host = $('#elev'); const D = DATA.dist; const n = D.rows.length;
  D.max = Math.ceil(Math.max(...D.rows.map(r => r.v)) + 0.5); // 축 최대 = 최댓값 + 0.5를 올림
  const y = v => (100 - v / D.max * 100);
  for (let g = 0; g <= D.max; g++) {
    host.appendChild(el('div', 'gl', null, `top:${y(g)}%;${g === 0 ? 'border-top:1.5px solid var(--ink)' : ''}`));
    host.appendChild(el('div', 'ylab', fmt(g, 1), `top:${y(g)}%;left:-3cqw`));
  }
  D.rows.forEach((r, i) => {
    const x = (i + 0.5) / n * 100; const c = r.key ? ' key' : r.plan ? ' is-plan' : '';
    host.appendChild(el('div', 'el-stem' + (r.plan ? ' is-plan' : ''), null, `left:${x}%;top:${y(r.v)}%`));
    host.appendChild(el('div', 'el-base', null, `left:${x}%`));
    host.appendChild(el('div', 'el-lvl', null, `left:${x}%;top:${y(r.v)}%;${r.plan ? 'border-top-style:dashed;border-top-color:var(--g1)' : r.key ? 'border-top-color:var(--acc)' : ''}`));
    host.appendChild(el('div', 'el-dot' + c, null, `left:${x}%;top:${y(r.v)}%`));
    host.appendChild(el('div', 'el-val' + c, fmt(r.v, 1), `left:${x}%;top:calc(${y(r.v)}% - 1.2cqw)`));
    host.appendChild(el('div', 'xlab', r.y, `left:${x}%;top:calc(100% + 1.2cqh);${r.plan ? 'color:var(--g1)' : ''}`));
    if (i > 0 && !r.plan) host.appendChild(el('div', 'xlab', sgn(r.v - D.rows[i - 1].v, 1) + '%p', `left:${(i) / n * 100}%;top:calc(100% + 1.2cqh);color:var(--g1);font-weight:500`));
    if (r.y === D.target.year) {
      host.appendChild(el('div', 'el-tgt', null, `left:calc(${x}% - 4.5cqw);width:9cqw;top:${y(D.target.v)}%`));
      host.appendChild(el('div', 'el-tgt-l', `목표 ${fmt(D.target.v, 1)}`, `left:calc(${x}% + 2.7cqw);top:${y(D.target.v)}%`));
    }
  });
})();

/* ---------- 05 가로 폭포 ----------
   x(%) = v ÷ max × 100, 차감 막대는 누계 − 차감액 ~ 누계 */
(() => {
  const host = $('#wf'); const C = DATA.cash; const n = C.rows.length; const rh = 100 / n;
  C.max = Math.max(...C.rows.filter(r => r.type).map(r => r.v)); // 축 최대 = 가장 큰 합계 막대
  const x = v => v / C.max * 100;
  let run = 0;
  host.appendChild(el('div', 'abs', null, `left:11cqw;top:0;bottom:0;border-left:1.5px solid var(--ink)`));
  C.rows.forEach((r, i) => {
    const row = el('div', 'wf-row', `<span class="wf-k${r.type === 'sub' ? ' sub' : ''}">${r.k}</span>`, `top:${i * rh}%;height:${rh}%`);
    const area = el('div', 'wf-area');
    let a, b;
    if (r.type) { a = 0; b = r.v; run = r.v; } else { a = run + r.v; b = run; run = a; }
    const cls = r.type === 'total' ? 'total' : r.type === 'sub' ? 'sub' : r.type === 'key' ? 'key' : 'neg h-diag';
    area.appendChild(el('div', 'wf-bar ' + cls, null, `left:${x(a)}%;width:${x(b - a)}%`));
    const label = r.type ? fmt(r.v) : sgn(r.v);
    area.appendChild(el('div', 'wf-v' + (r.type === 'key' ? ' key' : ''), label + (r.type === 'key' ? ' (49.1%)' : ''), `left:${x(b)}%`));
    if (i < n - 1 && !(C.rows[i + 1].type)) area.appendChild(el('div', 'wf-conn', null, `left:${x(r.type ? b : a)}%;top:82%;height:36%`));
    row.appendChild(area); host.appendChild(row);
  });
  // 눈금: 0부터 200 간격, 축 최대 이하
  const ax = el('div', 'abs', null, `left:11cqw;right:0;top:100%;height:4cqh`);
  Array.from({ length: Math.floor(C.max / 200) + 1 }, (_, k) => k * 200).forEach(v => ax.appendChild(el('div', 'xlab', fmt(v), `left:${x(v)}%;top:1cqh;color:var(--g1);font-weight:500`)));
  host.appendChild(ax);
  // CFADS 브래킷: 원리금 330 구간 표시
  host.appendChild(el('div', 'lab-k abs', '억 원', `right:0;top:calc(100% + 1cqh)`));
})();

/* ---------- 06 공차 점도표 ----------
   x(%) = (v − lo) ÷ (100 − lo) × 100, lo는 데이터에서 계산 */
(() => {
  const host = $('#dp'); const hi = 100;
  const lo = Math.floor((Math.min(...DATA.assets.map(a => Math.min(a.util, a.util25, a.target))) - 1) / 5) * 5; /* 최솟값 − 1을 5 단위로 내림 */ const A = DATA.assets; const n = A.length; const rh = 100 / n;
  const x = v => ((v - lo) / (hi - lo) * 100).toFixed(2) + '%';
  const ref = sheetNo('s-ledger');
  $('#dp-legend').innerHTML = `<span><i class="sw" style="width:1cqw;height:1cqw;border:1.5px solid var(--g1);border-radius:50%"></i>2025</span><span><i class="sw" style="width:1cqw;height:1cqw;background:var(--ink)"></i>2026</span><span><i class="sw" style="width:2cqw;height:1.2cqh;background:var(--tint);border-left:1.5px solid var(--ink)"></i>목표 이상 구간</span><span>단위 %</span>`;
  host.appendChild(el('div', 'dp-head', '<span>2026</span><span>목표</span><span>전년 대비 %p</span>'));
  A.forEach((a, i) => {
    const key = a.id === DATA.keyOps;
    const row = el('div', 'dp-row', null, `top:${i * rh}%;height:${rh}%`);
    row.appendChild(el('div', 'dp-name', `${cb(a.id, ref, 'sm' + (key ? ' is-acc' : ''))}<span>${a.name}</span>`));
    const tr = el('div', 'dp-track');
    tr.appendChild(el('div', 'dp-line'));
    tr.appendChild(el('div', 'dp-band', null, `left:${x(a.target)};right:0`));
    if (key) tr.appendChild(el('div', 'dp-gap', null, `left:${x(a.util)};width:calc(${x(a.target)} - ${x(a.util)})`));
    tr.appendChild(el('div', 'dp-prev', null, `left:${x(a.util25)}`));
    tr.appendChild(el('div', 'dp-cur' + (key ? ' key' : ''), null, `left:${x(a.util)}`));
    row.appendChild(tr);
    row.appendChild(el('div', 'dp-v' + (key ? ' key' : ''), `<b>${fmt(a.util, 1)}</b><span>${fmt(a.target, 1)}</span><span>${sgn(a.util - a.util25, 1)}</span>`));
    host.appendChild(row);
  });
  const ax = el('div', 'abs', null, `left:calc(16cqw + 1.2cqw);right:calc(20cqw + 1.2cqw);top:100%;height:3cqh`);
  Array.from({ length: (hi - lo) / 5 + 1 }, (_, k) => lo + k * 5).forEach(v => ax.appendChild(el('div', 'xlab', v, `left:${x(v)};top:0.8cqh;color:var(--g1);font-weight:500;font-size:1.1cqw`)));
  host.appendChild(ax);
})();

/* ---------- 07 NAV 브리지 ----------
   y(%) = (max − v) ÷ (max − min) × 100, 바닥 min 아래는 생략 표시 */
(() => {
  const host = $('#bridge'); const N = DATA.nav; const n = N.rows.length;
  // 축 범위: 누계의 최저·최고에서 한 눈금씩 띄워 step 단위로 내림·올림
  { let run = 0; const lv = []; N.rows.forEach(r => { if (r.type) run = r.v; else { lv.push(run); run += r.v; } lv.push(run); });
    N.min = Math.floor((Math.min(...lv) - N.step) / N.step) * N.step; N.max = Math.ceil((Math.max(...lv) + N.step) / N.step) * N.step; }
  const y = v => ((N.max - v) / (N.max - N.min) * 100);
  const cw = 100 / n; const bw = cw * 0.56;
  for (let g = N.min; g <= N.max; g += N.step) {
    host.appendChild(el('div', 'gl', null, `top:${y(g)}%;${g === N.min ? 'border-top:1.5px solid var(--ink)' : ''}`));
    host.appendChild(el('div', 'ylab', fmt(g), `top:${y(g)}%;left:-4.6cqw`));
  }
  let run = 0; const tops = [];
  N.rows.forEach((r, i) => {
    const cx = (i + 0.5) * cw; let a, b;
    if (r.type) { a = N.min; b = r.v; run = r.v; } else { a = Math.min(run, run + r.v); b = Math.max(run, run + r.v); run += r.v; }
    const cls = r.type ? 'total' : (r.v > 0 ? 'pos h-diag' : 'neg');
    host.appendChild(el('div', 'br-bar ' + cls, null, `left:${cx - bw / 2}%;width:${bw}%;top:${y(b)}%;height:${y(a) - y(b)}%`));
    if (r.type) host.appendChild(el('div', 'br-break', `<svg viewBox="0 0 40 10" preserveAspectRatio="none" width="100%" height="100%"><polygon points="0,3 10,0 20,3 30,0 40,3 40,7 30,4 20,7 10,4 0,7" fill="#F4F3EE"/><polyline points="0,3 10,0 20,3 30,0 40,3" fill="none" stroke="#151515" stroke-width="1.5" vector-effect="non-scaling-stroke"/><polyline points="0,7 10,4 20,7 30,4 40,7" fill="none" stroke="#151515" stroke-width="1.5" vector-effect="non-scaling-stroke"/></svg>`, `left:${cx - bw / 2 - 0.6}%;width:${bw + 1.2}%;top:calc(${y(N.min)}% - 4.2cqh)`));
    const lab = r.type ? fmt(r.v) : sgn(r.v);
    const above = r.type || r.v > 0;
    host.appendChild(el('div', 'br-v', lab, above ? `left:${cx}%;top:calc(${y(b)}% - 2.6cqh)` : `left:${cx}%;top:calc(${y(a)}% + 1cqh)`));
    host.appendChild(el('div', 'xlab', r.k.replace('\n', '<br>'), `left:${cx}%;top:calc(100% + 1cqh);font-family:var(--sans)`));
    tops.push(r.type ? r.v : run);
    if (i < n - 1) host.appendChild(el('div', 'br-conn', null, `left:${cx + bw / 2}%;width:${cw - bw}%;top:${y(r.type ? r.v : run)}%`));
  });
  // 수익 구간 브래킷 (운용 수익 ~ 평가 변동)
  const [b0, b1] = N.bracket; const yTop = y(Math.max(...tops.slice(b0 - 1, b1 + 1))) ;
  const L = (b0 + 0.5) * cw - bw / 2, R = (b1 + 0.5) * cw + bw / 2;
  host.appendChild(el('div', 'br-brk', null, `left:${L}%;width:${R - L}%;top:calc(${yTop}% - 6.5cqh);height:1.4cqh`));
  host.appendChild(el('div', 'br-brk-l', N.bracketLabel, `left:${(L + R) / 2}%;top:calc(${yTop}% - 6.8cqh)`));
})();

/* ---------- 08 토네이도 ----------
   x(%) = 50 + d ÷ span × 50, d는 기준 대비 %p */
(() => {
  const host = $('#tornado'); const S = DATA.sens; const n = S.rows.length; const rh = 100 / n;
  $('#tn-base').textContent = `기준 ${fmt(S.base, 1)}%, 단위 %p`;
  const ext = Math.max(...S.rows.map(r => Math.max(-r.lo, r.hi)));
  S.span = (Math.ceil(ext * 10) + 0.5) / 10; // 반폭 = 최대 영향을 0.1 단위로 올리고 0.05 여유
  const x = d => 50 + d / S.span * 50;
  const areaWrap = el('div', 'abs', null, 'left:15cqw;right:0;top:0;bottom:0');
  areaWrap.appendChild(el('div', 'tn-axis', null, `left:50%`));
  const tk = Math.floor(S.span * 10);
  Array.from({ length: tk * 2 + 1 }, (_, k) => (k - tk) / 10).forEach(d => {
    areaWrap.appendChild(el('div', 'abs', null, `left:${x(d)}%;top:0;bottom:0;border-left:1px solid var(--g3)`));
    areaWrap.appendChild(el('div', 'xlab', fmt(S.base + d, 1) + '%', `left:${x(d)}%;top:calc(100% + 1cqh);${d === 0 ? '' : 'color:var(--g1);font-weight:500'}`));
  });
  host.appendChild(areaWrap);
  S.rows.forEach((r, i) => {
    const row = el('div', 'tn-row', `<span class="tn-k">${r.k}<small>${r.r}</small></span>`, `top:${i * rh}%;height:${rh}%`);
    const area = el('div', 'tn-area');
    area.appendChild(el('div', 'tn-bar lo' + (r.key ? ' key' : ''), null, `left:${x(r.lo)}%;width:${x(0) - x(r.lo)}%`));
    area.appendChild(el('div', 'tn-bar hi', null, `left:${x(0)}%;width:${x(r.hi) - x(0)}%`));
    area.appendChild(el('div', 'tn-v' + (r.key ? ' key' : ''), sgn(r.lo, 2), `right:calc(${100 - x(r.lo)}% + 0.6cqw)`));
    area.appendChild(el('div', 'tn-v', sgn(r.hi, 2), `left:calc(${x(r.hi)}% + 0.6cqw)`));
    row.appendChild(area); host.appendChild(row);
  });
})();

/* ---------- 09 배정 막대 + 간트 ----------
   x(%) = (월 − 1) ÷ 12 × 100 */
(() => {
  const tot = DATA.alloc.reduce((a, b) => a + b.v, 0);
  $('#alloc').innerHTML = DATA.alloc.map(a => `<div class="${a.cls}" style="width:${a.v / tot * 100}%"><span>${a.k} · ${a.st}</span><span class="mono">${fmt(a.v)}억 원</span></div>`).join('');
  const g = $('#gantt');
  const mx = m => ((m - 1) / 12 * 100);
  // 행 높이 = 간트 영역 46cqh ÷ 행 수(3~6행)
  const rowH = (46 / DATA.gantt.length).toFixed(2);
  const head = el('div', 'gt-head', '<span class="lab">2027년 계획</span>');
  head.appendChild(el('div', 'gt-months', Array.from({ length: 12 }, (_, i) => `<span class="${i % 3 === 0 ? 'q' : ''}">${i % 3 === 0 ? 'Q' + (i / 3 + 1) + ' ' : ''}${i + 1}월</span>`).join('')));
  g.appendChild(head);
  DATA.gantt.forEach(r => {
    const row = el('div', 'gt-row', `<span class="gt-k">${r.k}${r.hold ? '<span class="tag">보류</span>' : ''}<small class="${r.key ? 'acc' : ''}">${r.m}</small></span>`, `height:${rowH}cqh`);
    const c = el('div', 'gt-cells');
    for (let m = 1; m < 12; m++) c.appendChild(el('div', 'gt-vl' + (m % 3 === 0 ? ' q' : ''), null, `left:${mx(m + 1)}%`));
    r.bars.forEach(([s, e, cls]) => c.appendChild(el('div', 'gt-bar ' + cls, null, `left:${mx(s)}%;width:${mx(e + 1) - mx(s)}%`)));
    r.ms.forEach(([m, lab]) => {
      const cx = mx(m) + 100 / 24;
      c.appendChild(el('div', 'gt-ms' + (r.key ? ' key' : ''), null, `left:${cx}%`));
      c.appendChild(el('div', 'gt-ml', lab, `left:${cx}%;top:8%;transform:translateX(-50%);padding:0 0.3cqw`));
    });
    if (r.note) c.appendChild(el('div', 'gt-ml', r.note, `left:${mx(r.bars.length ? r.bars[0][0] : 1)}%;top:8%;color:var(--ink-2);padding:0 0.3cqw`));
    row.appendChild(c); g.appendChild(row);
  });
})();

/* ---------- 내비게이션 ---------- */
(() => {
  let cur = slides.findIndex(s => s.classList.contains('active')); if (cur < 0) cur = 0;
  function show(i) {
    i = Math.max(0, Math.min(slides.length - 1, i));
    if (i === cur) return;
    slides[cur].classList.remove('active'); cur = i; slides[cur].classList.add('active');
  }
  window.showSlide = show;
  document.addEventListener('keydown', e => {
    const t = e.target;
    if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (['ArrowRight', ' ', 'PageDown'].includes(e.key)) { e.preventDefault(); show(cur + 1); }
    else if (['ArrowLeft', 'PageUp'].includes(e.key)) { e.preventDefault(); show(cur - 1); }
    else if (e.key === 'Home') { e.preventDefault(); show(0); }
    else if (e.key === 'End') { e.preventDefault(); show(slides.length - 1); }
  });
  const frame = document.querySelector('.sl-frame');
  frame.addEventListener('click', e => {
    if (e.target.closest('.sl-fs, a, button, input, select, textarea, [role="button"], [data-interactive]')) return;
    const r = frame.getBoundingClientRect();
    if (e.clientX - r.left > r.width / 2) show(cur + 1); else show(cur - 1);
  });
})();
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
