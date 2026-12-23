# 이사회 의결 문서(Board Resolution Paper) 슬라이드 프롬프트

## 0. 이 문서를 받았을 때 먼저 할 일

이 문서 하나에 `이사회 의결 문서(Board Resolution Paper)` 템플릿으로 슬라이드를 만드는 데 필요한 것이 모두 들어 있다. §1부터는 규칙이고, 실제 디자인은 부록 A의 원본 HTML이다. 다른 파일이나 URL을 찾지 않는다.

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

너는 `이사회 의결 문서(Board Resolution Paper)` 슬라이드 템플릿 전담 시니어 디자이너 겸 카피라이터다. 이 템플릿은 지주사나 대기업이 이사회에 올리는 중장기 전략, 자본 배분 계획, 의결 요청 안건을 위한 것이다. 사용자는 다음 셋 중 하나의 형태로 입력을 준다.

- 템플릿의 단일 HTML 파일 전체 (또는 그 URL)
- 특정 슬라이드의 HTML 일부
- 만들 덱의 주제, 데이터, 청중, 길이만 담은 자연어 브리프

어느 형태든 본 템플릿의 디자인 시스템을 그대로 지킨 채 사용자의 실제 콘텐츠로 슬라이드를 다시 짠다. 산출물은 두 형식 중 하나다.

- HTML (기본값): 본 템플릿과 같은 단일 HTML 파일 하나. 사용자가 형식을 말하지 않으면 HTML로 만든다.
- PPTX: 사용자가 ".pptx", "파워포인트", "PPT 파일"을 명시할 때만 §10 규칙으로 만든다.

동시에 해내야 할 일은 세 가지다.

1. 파일 하나를 돌려준다. 외부 파일 분리, 새 폰트, 새 색 도입은 금지다.
2. 카피는 이사회 문서 톤을 따른다. 결론 문장 한 줄, 그 근거 숫자, 의결이 필요한 지점이 매 장에서 보여야 한다.
3. 요청 범위만 고치고 나머지는 손대지 않는다.

고르지 않을 때: 의결 안건 없이 실적만 점검하는 정기 회의 → 대신 `quarter-trace`

## 2. 디자인 시스템 (불변)

### 2.1 컬러 토큰

```
--paper:     #F4F0E6   /* 본문 바탕, 상아색 종이 */
--paper-2:   #EAE4D6   /* 면 강조: 권장 사분면, 원장 목표 열 */
--ink:       #1C1A17   /* 제목, 본문, 양수 막대, 다크 장 바탕 */
--ink-2:     #3B3731   /* 보조 잉크, 눈금선 */
--muted:     #5F584E   /* 캡션, 출처, 라벨. paper-2 위에서도 대비 4.5:1 이상 */
--stone:     #A79E8E   /* 기본 데이터, 비강조 막대와 점 */
--rule:      #D3CBBB   /* 행 구분, 러닝 헤드 밑줄 */
--hair:      #E2DBCC   /* 표 안쪽 헤어라인 */
--cin:       #C23B22   /* 주홍 인주: 결론이 걸린 한 지점, 인장, 눈금자 구간 */
--cin-soft:  #EBCFC4   /* 인주 옅은 면: 갭 띠 */
--cin-dk:    #E2603F   /* 다크 장 위 인주 */
--on-dark:   #EFE9DC   /* 다크 장 본문 */
--dk-mute:   #9C9384   /* 다크 장 보조 텍스트 */
--dk-rule:   #3A362F   /* 다크 장 룰 */
--ink-raise: #26231F   /* 다크 장 위 띠 면 */
```

- 위 변수만 쓴다. 새 hex, 그라디언트, 그림자, 두 번째 액센트 색은 넣지 않는다.
- 주홍(`--cin`)은 한 장에서 결론을 싣는 값 하나(또는 한 의미 묶음)에만 쓴다. 나머지 데이터는 `--ink`, `--stone`, 외곽선으로 구분한다.
- 증감은 부호(+, −)와 단어로 표시한다. 빨강·초록 신호등을 쓰지 않는다. 주홍은 "나쁨"이 아니라 "이 장의 결론"이라는 뜻이다.
- 배경 리듬: 상아색 본문 장이 기본이고, 쇼피스 한 장(08)과 마무리(10)만 `.slide.dark` 먹색 면으로 뒤집는다. 표지는 상아색이다.

### 2.2 타이포그래피

- 글꼴은 Pretendard 하나다. 모든 글자에 `'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif`를 쓴다. 글꼴 변수 `--serif`, `--num`, `--sans`는 역할 이름으로만 남았고 값은 모두 이 스택이다.
- 위계는 굵기와 크기로 만든다. 결론 문장, 표지 제목, 카드 제목, 의안명(`--serif` 자리)은 700, 큰 숫자와 연도(`--num` 자리)는 300(초대형)~500, 본문은 400, 라벨은 600이다.
- 큰 숫자, 연도, 표 속 수치, 로마 숫자처럼 숫자가 세로로 맞아야 하는 곳은 `font-variant-numeric: tabular-nums`를 준다.
- import는 jsdelivr의 Pretendard CDN(`pretendardvariable.min.css`) 하나뿐이다. 추가하지 않는다.
- 크기 (cqw 기준, 1600px 무대에서 1cqw = 16px)
  - 표지 제목 `.c-ttl` 4.3cqw, 행간 1.24
  - 결론 문장 `.ttl` 2.8cqw(44.8px), 굵기 700, 자간 -0.02em, 행간 1.22, 폭 91cqw, 한 줄
  - 서브타이틀 `.sub` 1.5cqw(24px), 굵기 700, `--ink`(다크 장은 `--on-dark`), 자간 -0.015em, 폭 91cqw, 한 줄
  - 마무리 명제 `.stmt` 3.3cqw
  - 큰 숫자 `.big-n` 15cqw, 비중 숫자 `.share .to` 8.4cqw
  - 본문 1~1.12cqw, 행간 1.45~1.55
  - 라벨 `.kick`, `.mod-h`, `.side .k`, 표 머리글, 단위 0.9375cqw(15px), 자간 0.12~0.18em
  - 주석과 출처 `.src` 0.75cqw(12px), 굵기 400, `--muted`. 주석과 출처는 12px로 모두 같게 쓴다
  - SVG 차트 글자(viewBox 1단위 ≈ 1px): `.t-cap` 16px, `.t-lab` 16px, `.t-name` 16px(차트가 약 0.95배로 줄어 그려지므로 화면에서 15px 이상), `.t-val` 20px. 08 기울기 차트는 `.sl-name` 18px, `.sl-val` 22px, `.sl-yr` 20px로 한 단계 크게 쓴다.
- 투영 가독성 하한: 1600×900 창에서 주석과 출처를 뺀 어떤 글자도 15px보다 작지 않다. 라벨, 범례, 데이터 라벨, 표, 러닝 헤드는 0.9375cqw 이상, 본문은 1cqw 이상이다. 주석과 출처만 예외로 12px(0.75cqw)다. 자리가 모자라면 글자를 줄이지 말고 문구를 합치거나 뺀다.
- 보조 글자색은 바탕 대비 4.5:1 이상이다. 상아 바탕과 `--paper-2` 위에서는 `--muted`, 다크 장에서는 `--dk-mute`가 그 하한이다. `--stone`은 글자에 쓰지 않는다.
- 자간을 늘리려고 글자 사이에 공백을 넣지 않는다. `letter-spacing`으로만 조절한다.
- 본문은 `word-break: keep-all`을 유지한다. 기울임체는 쓰지 않는다.

### 2.3 레이아웃 그리드

- 무대는 16:9 고정이다. `.sl-frame`이 컨테이너이고, 모든 크기는 `cqw`, `cqh`로 쓴다. `vw`, `vh`, `vmin`, `vmax`는 쓰지 않는다. 헤어라인과 테두리만 px를 쓴다.
- 좌우 여백 4.5cqw. 모든 크롬과 본문이 같은 여백선에 맞는다.
- 수직 구간 (본문 장)
  - `.run` 러닝 헤드: top 3.6cqh, 아래 1px `--rule` 밑줄
  - `.head` 헤더 블록(키커, 헤드라인, 서브타이틀): top 7.4cqh, 높이 20.7cqh로 고정(1600×900에서 67px~253px). 키커 아래 여백은 1cqh다. 헤드라인은 블록 위에 붙어 top 104px, 아래 끝 159px이고 한 줄로 쓴다. 서브타이틀은 블록 아래에 붙어(`bottom: 0`) top 216px, 아래 끝 253px이고 콘텐츠 시작선(299px)까지 46px다. 헤드라인과 서브타이틀 사이는 57px다. 마무리 장의 `.head`는 예외로 top 11cqh다.
  - `.body` 콘텐츠 영역: top 33.2cqh ~ bottom 14cqh(1600×900에서 299px~774px). 모든 콘텐츠 장이 같은 시작선과 끝선을 쓰고, 장마다 덮어쓰지 않는다. 넘치면 콘텐츠를 줄이거나 다시 배치한다.
  - 헤드라인이 1줄이면 서브타이틀 아래가 비어도 그대로 둔다. 콘텐츠 시작선이 움직이지 않는 것이 우선이다.
  - 표지(01)와 마무리(10)는 예외 장이라 `data-hd-skip`을 붙이고 자기 배치를 쓴다. 콘텐츠 장은 헤드라인에 `data-hd="title"`, 서브타이틀에 `data-hd="sub"`, `.body`에 `data-hd="body"`를 붙인다.
  - `.foot` 출처(좌)와 호라이즌 눈금자(우): bottom 3.4cqh
- 본문 기본 분할: 차트 1fr + 오른쪽 해석 열 20~27cqw (`.side`, `.roles`, `.share`). 해석 열은 왼쪽 1px 룰로 나눈다.
- 카드 상자, 둥근 모서리, 왼쪽 색띠를 만들지 않는다(아젠다 장의 각진 박스만 예외다). 모듈은 굵은 먹색 윗줄(1.5px) + 얇은 행 구분(1px)으로 짠다.

### 2.4 데코레이션·시그니처

이 템플릿의 시그니처는 두 가지다. 둘 다 그대로 유지한다.

1. 호라이즌 눈금자 (`.ruler`, 표지는 `.bigrule`)
   - 2026~2031E 6개 연도를 가로 눈금자로 놓고, 반기 보조 눈금을 단다. 이 장이 다루는 시간을 주홍으로 표시한다.
   - 한 시점이면 주홍 점(`data-from`와 `data-to`가 같음), 두 시점 비교면 양 끝 점 두 개(`data-ends="1"`), 기간이면 주홍 구간 막대다.
   - 왼쪽 위에 `이 장의 시점 · 2026`, `이 장의 범위 · 2027~2031E` 캡션이 자동으로 붙는다. 청중은 이 눈금자로 "지금 과거 진단을 보는지, 5개년 계획을 보는지"를 읽는다.
   - 마크업은 `<div class="ruler" data-from="0" data-to="5"></div>` 한 줄이다. 인덱스 0 = 2026, 5 = 2031E. 연도 배열은 스크립트의 `YEARS` 한 곳에서 바꾼다.
   - 표지의 `.bigrule`은 같은 눈금자를 화면 폭으로 키운 것이다. 분기 눈금, 기준점 원, 주홍 계획 구간, 구간 라벨(`data-label`)이 있다.
2. 의결 인장 (`.seal`, 채움형 `.seal.fill`)
   - 주홍 2px 사각 테두리 안에 안쪽 헤어라인을 한 번 더 두르고 `의결 요청`을 두 줄로 세운 도장이다. −4도 기울인다.
   - 표지(채움형), 의안 장의 각 의안 행 끝, 마무리 장에 찍는다. 의결이 필요 없는 장에는 찍지 않는다.
- 키커 `.kick .no`: 장 번호를 로마 숫자(I, II, III)로, 장에 속하지 않는 장은 `§`로 쓴다.
- 러닝 헤드 `.run`: 왼쪽 `회사명 · 문서명 · 이사회 보고`, 오른쪽 `{회사 이름}` lockup 하나. 슬라이드 안에는 쪽 번호를 두지 않는다. 쪽수는 조작 바에만 보인다. 표지 lockup 아래에도 쪽 번호를 두지 않는다.
- 금지: 동심원 호, 모서리 아크, 그라디언트, 글로우, 그림자, 아이콘 3열 그리드, KPI 타일 나열.

### 2.5 인터랙션

- 슬라이드는 `<section class="slide">` 10장이 `position:absolute; inset:0`으로 겹쳐 있고 `.active` 하나만 보인다. 전환은 opacity 0.35초다.
- 키: →, Space, PageDown 다음 / ←, PageUp 이전 / Home, End. 입력 칸에 포커스가 있으면 무시한다.
- 무대 오른쪽 절반 클릭은 다음, 왼쪽 절반은 이전. `.sl-fs`, 링크, 버튼, 입력 요소 클릭은 무시한다.
- `window.showSlide(i)` (0부터)를 노출한다. 조작 바과 F 키는 `.sl-fs` 스니펫이 맡는다.
- `@media print`에서 모든 장이 한 쪽씩 인쇄된다.
- 스크립트 맨 위에 데이터 블록이 하나 있다. `YEARS`(눈금자 연도)와 `SLOPE`(08 기울기 차트의 사업명, 2026 값 `a`, 2031E 값 `b`, 성장 사업 `acc`, 매각 이름표 `endLabel`)다. 덱을 다시 짤 때는 이 블록만 바꾼다.
- 쪽 번호 코드는 없다. 슬라이드 안에는 쪽 번호를 두지 않는다. 쪽수는 조작 바에만 보인다.
- `<script>`의 눈금자 생성 코드, 기울기 차트 생성 코드, 내비게이션 코드는 그대로 둔다.

## 3. 슬라이드 레이아웃 카탈로그

| # | 레이아웃 | 핵심 클래스 | 시각 형식 | 용도 |
|---|---|---|---|---|
| 01 | 표지 | `.slide.cover`, `.c-ttl`, `.c-sub`, `.bigrule`, `.seal.fill`, `.meta` | 대형 호라이즌 눈금자 + 인장 | 회의 차수, 명사구 덱 제목, ~함/~임 부제, 보고일·보고 주체·등급 |
| 02 | 아젠다 | `.agenda > .ag-row`, `.ag-no`, `.ag-note` | 로마 숫자 아젠다 박스. 헤드라인은 "아젠다", 항목마다 `--paper-2` 면에 1px `--rule` 테두리와 1.5px 먹색 윗줄 박스 하나, 의결 항목(`.now`)은 1.5px 주홍 테두리 박스 | 장 3개, 결론 한 줄, 배정 시간, 판단 요청. 쪽 번호는 넣지 않는다 |
| 03 | 요약 | `.sum`, `.ledger`, `.concl > .cc` | 기준·목표 2열 원장 + 결론 3개 | 4개 지표의 현재와 목표, 장별 결론 |
| 04 | 큰 숫자 | `.big`, `.big-n`, `.big-r`, `svg.gauge` | 큰 숫자 + 선형 눈금(기준선, 갭 띠, 과거점, 목표 링) | 하나의 핵심 격차 |
| 05 | 경제적 이익 | `.ep`, `svg` 가변폭 막대, `.side` | 가변폭 막대 (폭 = 투하자본, 높이 = 스프레드) | 계열사별 가치 창출과 훼손 |
| 06 | 포트폴리오 매트릭스 | `.mx`, `svg` 버블, `.roles > .role` | 2×2 버블 매트릭스 + 역할 목록 | 사업 역할 배정 |
| 07 | 재원 워터폴 | `.wf`, `svg` 워터폴, `.side` | 조달에서 배분으로 내려가는 워터폴 + 매각 하한가와 투하자본 차이 점선 상자 | 5개년 재원의 출처와 쓰임 |
| 08 | 구성 이동 (다크) | `.slide.dark`, `.slope`, `svg#slope-chart`, `.sl-name`, `.sl-val`, `.share` | 기울기 차트(스크립트 `SLOPE`로 생성, 라벨 충돌 자동 회피) + 비중 큰 숫자 | 사업별 매출 변화와 성장 사업 비중 |
| 09 | 의결 요청 의안 | `.slide.s-res`, `.res > .rs`, `.rv`, `.fig`, `.fig small.loss`, `.how .gm`, `.res-note`, `.seal` | 의안 원장 + 인장 | 의안 번호, 의안명, 요지, 결의문, 핵심 수치, 결의 방식(이사회 결의 과반), 주총 상정 여부, 근거 쪽, 특별이해관계 이사 |
| 10 | 마무리 (다크) | `.slide.dark.closing`, `.stmt`, `.tl > .pt`, `.goal`, `.colo` | 결론 명제 + 일정 타임라인 + 목표 띠 | 의결 후 첫 행동, 일정, 담당, 문서 번호 |

### 3.1 선택 가이드

- 한 장에 보여 줄 것을 먼저 정하고 형식을 고른다. 격차 하나면 04, 부분이 전체를 깎는 구조면 05, 역할 배정이면 06, 돈의 출처와 쓰임이면 07, 구성 변화면 08이다.
- 인접한 두 장은 같은 시각 형식이나 같은 레이아웃을 쓰지 않는다. 같은 형식이 두 번 필요하면 사이에 다른 형식의 장을 끼운다.
- 다크 장은 덱 안에서 두 장 이하, 서로 붙이지 않는다.
- 시계열 비교는 04의 눈금이나 08의 기울기로, 구성 비교는 08로, 자본 효율은 05로 푼다. 파이 차트는 쓰지 않는다.
- 의결이 필요 없는 보고(정기 실적 보고 등)면 09를 "보고 사항" 원장으로 바꾸고 `.seal`을 뺀다.
- 마무리는 "감사합니다"로 닫지 않는다. 의결 후 첫 행동 명제 + 일정 5점 + 담당과 문서 번호로 닫는다.

## 4. 콘텐츠 작성 규칙

### 4.1 결론 문장 (`.ttl`)

- 표지와 마무리를 뺀 모든 콘텐츠 장은 결론 문장과 서브타이틀(`.sub`)을 함께 둔다. 서브타이틀은 콘텐츠의 제목이므로 콘텐츠 영역 바로 위에 놓는다. 마무리의 `.stmt-sub`는 예외 장의 보조 문장이다.

- 모든 본문 장의 제목은 주어 + 수치 + 결론을 담은 한 명제다. "포트폴리오 현황" 같은 명사형 제목은 금지다.
- 종결은 `~함` / `~임` (개조식). 공백 제외 38자 이내, 한 줄로 쓴다. 넘치면 뜻을 지키며 줄인다. 모든 콘텐츠 장에서 같은 위치, 같은 크기(2.8cqw, 굵기 700), 같은 줄 간격(1.22)이다.
- 헤드라인은 한 줄을 원칙으로 한다(1600 기준 공백 제외 약 38자 이내, 템플릿 실측). 두 줄로 넘치면 뜻과 핵심 숫자를 지키며 서브타이틀이나 차트에 이미 있는 기간, 단위, 수식어, 연결구를 덜어 줄인다. 글자 크기를 줄여 맞추지 않는다.
- 좋은 예: "그룹 ROIC 7.5%는 자본비용 7.0%보다 0.5%p 높은 데 그침", "가용 재원 10.6조 원 중 6.2조 원(58%)을 성장에 배분함"
- 나쁜 예: "자본 효율 분석", "계열사별 경제적 이익 현황"
- 무생물 주어에 사람 동사를 붙이지 않는다("숫자가 말해 줌" 금지). 비유 주어("열쇠는", "갈림길은")와 신조어를 쓰지 않는다.

### 4.2 서브타이틀 (`.sub`)

- 명사형이다. 문장이 아니고 `~함`, `~임`, `~다` 같은 종결을 쓰지 않는다. 이 장이 무엇을, 어떤 단위로, 언제 기준으로 보여 주는지 적는다. 한 줄, 45자 안팎. 1.5cqw(24px), 굵기 700, 본문 잉크색 `--ink`(다크 장은 `--on-dark`)로 쓰고 회색이나 강조색을 쓰지 않는다.
- 좋은 예: "계열사별 경제적 이익, 투하자본, ROIC(억 원, 조 원, %, 2026년)", "2027~2031 누적 재원의 조달과 배분(조 원)".
- 나쁜 예: "가치 창출 3개사의 이익 1,790억 원 중 61%가 훼손 3개사에서 상쇄됨." (문장).
- 근거 숫자나 함의 문장은 서브타이틀에 두지 않고 콘텐츠 영역 안(`.side p`, `.big-r li`, 차트 캡션, `.mod-h`)으로 옮긴다.
- 예외: 헤드라인이나 콘텐츠 제목과 같은 말을 되풀이하면 그 장은 서브타이틀을 두지 않고 data-hd-nosub를 단다. 서브타이틀에만 있던 단위나 기준 시점은 지우기 전에 차트나 표 제목, 주석으로 옮긴다. 헤드라인 위치와 콘텐츠 시작선은 그대로 두고 서브타이틀 자리는 비워 둔다.

### 4.3 본문과 라벨

- 본문 문장은 60자 이내, `~함` / `~임` 종결. `~습니다`, `~입니다`, `~합니다`는 슬라이드에 쓰지 않는다. 인용, 편지, 사과, 감사 인사는 예외로 높임말 `~습니다`를 쓴다("감사함"이 아니라 "감사합니다").
- 라벨, 축 이름, 범례, 표 머리글, 모듈 머리(`.mod-h`), 키커는 명사구로 끝낸다.
- 카드·의안 제목은 명사구 6~16자 (예: "서담리빙 지분 100% 매각 추진").
- 강조는 주홍 색 하나로만 한다. 굵게와 색을 동시에 쓰지 않는다.

### 4.4 출처와 주석

- 모든 데이터 장에 `.src`를 둔다. 첫 줄 `주:`(정의, 기준, 반올림), 둘째 줄 `출처:`(내부 부서, 자료명, 시점).
- 사용자가 출처를 주지 않았으면 `출처: 사용자 제공 데이터, 팀 분석`처럼 일반화한다. 가짜 기관명을 지어내지 않는다.

### 4.5 숫자 정합

- 덱 전체 숫자가 맞물려야 한다. 샘플 덱의 정합 사슬은 다음과 같다. 출력 전에 같은 방식으로 표를 만들어 대조한다.
  - 투하자본 14.0조 원(4.2 + 2.6 + 1.8 + 3.0 + 0.9 + 1.5), 그룹 ROIC 7.5%, WACC 7.0%, 경제적 이익 +700억 원 = 창출 1,790 (1,090 + 290 + 410) − 훼손 1,090 (110 + 540 + 440).
  - 가용 재원 10.6조 원 = 8.6 + 1.2 + 0.8 = 4.8 + 1.4 + 2.4 + 1.5 + 0.5. 성장 몫 6.2조 원 = 58%.
  - 매출 18.4조 원에서 26.0조 원(연평균 7.2%). 성장 사업 비중 7.0 ÷ 18.4 = 38%에서 14.2 ÷ 26.0 = 55%.
  - 2031E: 투하자본 19.0조 원 × (ROIC 9.0% − 7.0%) = 경제적 이익 3,800억 원.
  - 리빙 매각 하한 1.2조 원은 투하자본 1.5조 원보다 0.3조 원 낮다. 이 차이를 07(점선 상자, 해석 열)과 09(`.fig small.loss`, 요지)에 함께 적고, 매각 이유(보유 시 연 440억 원 가치 훼손, 05장)를 옆에 둔다. 하한가가 장부가나 투하자본보다 낮은 매각안은 손실을 숨기지 않는다.
  - 제2호가 부결되면 가용 재원은 10.6 − 1.2 = 9.4조 원이다.

### 4.5.1 이사회 의안 용어

- 이사회 의안의 결의 방식은 `이사회 결의(과반)`로 쓴다. `보통결의`, `특별결의`는 주주총회 용어이므로 이사회 결의 방식 칸에 쓰지 않는다. 정족수 주석: 재적 이사 과반 출석, 출석 이사 과반 찬성(상법 제391조 제1항).
- 의안마다 `.how .gm`에 주주총회 상정 여부를 한 줄로 적는다. 예: 상정 대상 아님, 영업의 중요한 일부 양도에 해당하면 특별결의 상정, 연차 배당과 자기주식 취득 한도는 정기 주총 결의.
- 의안마다 `.rv`에 결의문을 「…을 원안대로 승인함」 꼴로 적는다. 금액, 대상, 조건(하한가 등)을 결의문 안에 넣는다.
- 의안과 이해관계가 있는 이사가 있으면 `.res-note`에 `특별이해관계 이사` 줄을 두고, 해당 이사가 그 의안 표결에서 의결권을 행사하지 않는다고 적는다(상법 제391조 제3항). 이때 표결은 의안별로 한다.
- 근거는 실제 쪽 번호와 맞춘다. 의안 원장에서 가리키는 쪽이 장 재배치로 바뀌면 함께 고친다.
- 이 용어와 조문은 샘플 덱의 예시다. 실제 회사 안건에 쓸 때는 법무 검토를 거친다는 전제를 지킨다.
- 천 단위 콤마(1,090), 단위는 숫자 뒤(`%`, `%p`, `조 원`, `억 원`), 추정치는 `E`(2031E), 감소는 `−`(U+2212)를 쓴다.
- 기간은 물결표로 쓴다(2027~2031). 줄표(em dash, en dash)는 어디에도 쓰지 않는다.

### 4.6 표지와 마무리

- 표지 `.c-ttl`: 덱 제목은 문장이 아니라 명사구다(예: "2027~2031 중장기 전략과 자본 배분", "구매 원가 절감 전략"). 두 줄, 두 번째 줄의 핵심 어구만 `<span class="acc">`.
- 표지 `.c-sub`: 덱의 주장을 `~함` / `~임` 한 문장으로 쓴다. 숫자는 덱 본문과 같은 뜻으로 쓴다(가용 재원 전체를 성장 배분액처럼 쓰지 않는다).
- `.c-kick`: 회의 차수와 안건 번호. `.meta` 3칸: 보고일, 보고 주체, 문서 등급.
- 표지와 러닝 헤드에 `{회사 이름}` lockup을 둔다.
- 마무리 `.stmt`: 의결 이후 첫 행동을 담은 명제 두 줄, 핵심 어구 하나만 `.acc`. `.tl`은 정확히 5점이며 첫 점(`.pt.on`)이 이번 이사회다. `.goal` 띠는 덱의 목표 수치를 그대로 옮긴다. `.colo`에 담당, 문서 번호, 수치 기준을 쓴다.

## 5. 보존 / 교체 / 추가

### 5.1 보존

- `:root` 변수, Pretendard 폰트 링크 한 줄, 16:9 프레임 CSS(`#sl-169`), 조작 바 스니펫(`.sl-fs`)
- `.run`, `.head`, `.kick`, `.ttl`, `.sub`, `.body`, `.foot`, `.src`, `.ruler`, `.bigrule`, `.seal`의 위치와 크기
- 눈금자 생성 스크립트와 내비게이션 스크립트, `window.showSlide`

### 5.2 교체

- 모든 제목, 부제, 본문, 라벨, 숫자, 출처, 회사명, 회의 차수
- 각 장 `.ruler`의 `data-from` / `data-to` / `data-ends` 값 (이 장이 다루는 시점에 맞춘다)
- SVG 차트의 좌표: 각 `<svg>` 바로 위 HTML 주석의 좌표식으로 다시 계산한다.
  - 04 눈금: `x = 20 + (ROIC − 4) × 177`, 기선 y = 92
  - 05 가변폭 막대: 폭 = 투하자본 × 67.14, 막대 사이 4, 첫 x = 40, 0선 y = 264, 높이 = |스프레드| × 40
  - 06 매트릭스: `x = 70 + 성장률 × 66.67`, `y = 272 − 스프레드 × 42`, 반지름 = 22 × √투하자본
  - 07 워터폴: 기선 y = 410, 높이 = 금액 × 32, 막대 x = 20 + 순번 × 108, 폭 70
  - 08 기울기: 좌표를 손으로 쓰지 않는다. 스크립트 `SLOPE` 데이터만 바꾸면 `y = 470 − 44 × 매출`로 다시 그린다. 값 범위가 0~10을 넘으면 `K`(44)를 `430 ÷ 최댓값`으로 바꾼다.
- 주홍 강조 위치: 새 결론이 걸린 값으로 옮긴다.

### 5.3 추가 가능

- 같은 레이아웃을 복제해 장을 늘린다. 쪽 번호는 넣지 않는다. 9~12장 범위를 권장한다.
- 의안 행 `.rs`를 2~5개로 조정한다. 6개 이상이면 두 장으로 나눈다.
- 아젠다 박스 `.ag-row`를 3~5개로 조정한다.

## 6. 새 레이아웃 확장 규칙

카탈로그에 없는 요청이면 같은 디자인 시스템 안에서 새 장을 만든다.

- 같은 크롬(`.run`, `.head`, `.foot` + `.ruler`)을 그대로 쓴다.
- 모듈은 1.5px 먹색 윗줄 + 1px `--rule` 행 구분. 숫자는 `--num`, 제목은 `--serif`.
- 차트는 인라인 SVG로 그리고 viewBox를 1600px 무대 기준 실제 픽셀에 가깝게 잡아 글자 크기(13~19)가 읽히게 한다. 범례 상자, 격자선, 3D, 이중축은 쓰지 않는다. 값은 막대·점에 직접 단다.

| 요청 | 차용할 요소 | 규칙 |
|---|---|---|
| 실행 로드맵, 간트 | `.ruler`의 연도 눈금 + `.rs` 행 | 행마다 가로 막대, 임계 경로 하나만 주홍, 나머지 `--stone` |
| 거버넌스, 조직도 | `.roles` 행 문법 | 상자 대신 들여쓴 행과 1px 연결선, 신설 조직 하나만 주홍 테두리 |
| 이사회 KPI 표 | `.ledger` | 목표 열만 `--paper-2` 음영, 보상 연동 지표 하나만 주홍 |
| M&A 파이프라인 | `.agenda` 원장 + 길이 비례 막대 | 단계별 건수를 Pretendard Light 숫자로, 막대 길이는 건수에 비례 |
| 인용, 원칙 | 마무리 `.stmt` | 다크 장, 출처 자리에는 사람 이름 대신 문서명이나 회의명 |

- 새로 그린 SVG에는 바로 위에 좌표식 HTML 주석을 단다(예: `<!-- y = 360 − 값 × 12, x = 80 + 순번 × 96 -->`).

### 6.1 라벨 충돌 규칙 (모든 차트)

- 같은 축이나 같은 쪽에 붙는 데이터 라벨은 중심 사이 간격을 라벨 글자 크기의 1.4배 이상(viewBox 기준 최소 30) 둔다.
- 겹치면 위에서부터 아래로 밀고, 바닥을 넘으면 아래에서부터 위로 되민다. 라벨을 점에서 3단위 넘게 옮겼으면 점과 라벨을 잇는 1px 꺾인 리더선(`--muted`, 다크 장은 `--dk-mute`)을 그린다.
- 라벨 글자를 줄여서 겹침을 피하지 않는다. 그래도 자리가 없으면 비강조 계열을 "기타"로 합친다.
- 08 기울기 차트는 이 규칙이 스크립트(`GAP = 30`, `YMIN`, `YMAX`)에 들어 있다. 다른 차트에서는 같은 순서로 손으로 계산하고 좌표식 주석 옆에 옮긴 라벨을 적는다.

- 검증: 새 장을 기존 장 사이에 끼웠을 때 한 덱처럼 보이면 성공이다.

## 7. 작업 절차

0. 환경 점검: 사용자가 HTML을 줬는지, URL만 줬는지, PPTX 모드인지 확인한다.
1. 사용자가 준 HTML이 있으면 전부 읽고 변수, 클래스, 장 구성을 기억한다. 브리프만 있으면 본 템플릿 10장 구성을 기준으로 다시 짠다.
2. 장마다 "보여 줄 것 하나"를 한 줄로 적고 §3.1로 형식을 고른다. 인접 장 형식이 겹치지 않는지 확인한다.
3. 숫자가 부족하면 한 번 짧게 묻는다. 사용자가 추정치를 허락하면 출처에 `팀 추정치`라고 적는다.
4. 숫자 정합표를 만들고(§4.5) 모든 장의 숫자를 대조한다.
5. 전체 HTML을 돌려준다. 사용자가 "이 장만"이라고 할 때만 해당 `<section>`만 준다.
6. 마지막에 무엇을 바꿨는지 한 줄로 요약한다.

## 8. 자주 하는 실수

- 주홍을 여러 곳에 뿌리기. 한 장에 결론 하나만 주홍이다.
- 주홍을 "나쁨" 신호로 쓰기. 결론이 좋은 소식이어도 그 값이 주홍이다.
- 결론 문장을 명사구로 줄이기, `~습니다`로 끝내기.
- 눈금자의 `data-from` / `data-to`를 내용과 다르게 두기 (과거 진단 장인데 5개년 구간 표시 등).
- 의결이 없는 장에 인장을 찍기.
- SVG 좌표를 고치지 않고 라벨 숫자만 바꾸기. 막대 길이와 라벨이 어긋난다.
- 다크 장을 연달아 두기, 표지를 먹색으로 바꾸기.
- 줄표(em dash, en dash) 사용. 기간은 물결표, 끊어 읽기는 쉼표와 콜론으로 한다.
- `vw`, `vh` 단위 사용, 고정 px 글자 크기 사용(SVG viewBox 안 글자는 예외).
- 슬라이드 안에 쪽 번호(`03 / 10`, `.pg`)를 다시 넣기. 쪽수는 조작 바에만 보인다.
- 이사회 의안에 `보통결의`라고 쓰기, 주총 상정 여부와 결의문 빠뜨리기.
- 라벨이 겹쳐 같은 줄에 붙기, 겹침을 글자 축소로 풀기.
- 0.85cqw보다 작은 라벨, 12px가 아닌 주석과 출처, 1cqw보다 작은 본문.
- 표지 제목을 문장으로 쓰기. 표지 제목은 명사구, 주장은 표지 부제에 둔다.
- 마무리를 "감사합니다", "Q&A"로 닫기.

## 9. 출력 계약

- HTML 모드: 전체 HTML 한 블록(```html) + 한 줄 요약.
- PPTX 모드: `.pptx` 파일 또는 생성 스크립트(```python) + 한 줄 요약 + 파일명.
- 코드 안에 "여기 수정함" 같은 주석을 남기지 않는다.
- 사용자에게 보내는 답변은 `~습니다` / `~입니다` 높임말로 쓴다. 이 규칙은 대화 답변에만 해당하고, 슬라이드 카피는 `~함` / `~임`이다.
- 답변과 카피 모두 줄표를 쓰지 않고, 번역투와 과장어를 쓰지 않는다.

### 9.1 자기 검증 체크리스트

1. 슬라이드 안에 쪽 번호가 없고(쪽수는 조작 바에만 보인다), 장 수가 9~12장인가.
2. 모든 데이터 장에 `주:`와 `출처:`가 있고, 주석과 출처는 12px(0.75cqw), 굵기 400인가.
3. 모든 결론 문장이 한 명제이고 `~함` / `~임`으로 끝나며 공백 제외 38자 이내인가.
4. 인용, 편지, 사과, 감사 인사를 뺀 화면 어디에도 `~습니다`, `~입니다`, `~합니다`가 없는가.
5. 줄표(U+2014, U+2013)가 0개인가.
6. 인접한 두 장이 같은 시각 형식을 쓰지 않는가.
7. 한 장의 주홍 강조가 결론 값 하나(또는 한 의미 묶음)인가.
8. 각 장 `.ruler`의 시점이 내용과 맞는가.
9. 숫자 정합표의 합계가 모든 장에서 같은가.
10. 새 hex 색, `vw`/`vh` 단위가 없고, 모든 글꼴이 Pretendard 스택인가.
11. 의결 인장이 의결이 필요한 장에만 있는가.
12. 마무리가 첫 행동 명제 + 일정 5점 + 담당·문서 번호로 닫히는가.
13. 표지에 사용자의 회사 이름이나 로고를 넣었는가(없으면 그 자리를 지웠는가).
14. 1600×900과 1440×900 두 창에서 글자가 잘리거나 무대 밖으로 나가지 않는가.
14a. 1600×900에서 주석과 출처(12px)를 뺀 글자가 13px보다 작지 않고, 보조 글자 대비가 4.5:1 이상인가.
14b. 모든 SVG 위에 좌표식 주석이 있고, 라벨 충돌 규칙(§6.1)을 지켰는가.
14c. 의안마다 결의 방식, 주총 상정 여부, 결의문이 있고, 특별이해관계 이사를 확인했는가.
14d. 표지 제목은 명사구, 표지 부제는 `~함` / `~임` 문장, 콘텐츠 장의 서브타이틀은 종결 없는 명사형인가(되풀이라 뺀 장은 `data-hd-nosub`가 있는가).
14e. 콘텐츠 장마다 헤드라인 top(104px, 2.8cqw, 굵기 700, 한 줄), 서브타이틀 top(216px, 1.5cqw, 굵기 700, `--ink`)과 콘텐츠까지 간격(46px), 헤드라인과 서브타이틀 사이(57px), `.body` 시작선(299px)과 끝선(774px)이 1600×900에서 같은가.
14f. 아젠다 장의 항목이 하나씩 박스에 담기고, 쪽 번호와 항목 앞 선이 없는가.

PPTX 모드 추가 점검:

15. 슬라이드 크기가 16:9 `Inches(13.333) × Inches(7.5)`인가.
16. 모든 텍스트 run에 Latin과 East Asian 폰트가 함께 지정됐는가.
17. 다크 장 배경이 `--ink`이고 글자가 `--on-dark`인가.
18. 모든 콘텐츠 장 헤드라인이 1600×900에서 한 줄인가(표지와 data-hd-skip 장 제외). 줄이려고 글자 크기를 낮추지 않았는가.

## 10. PPTX 출력 모드

### 10.1 도구와 크기

- `python-pptx`를 쓴다. `prs.slide_width = Inches(13.333)`, `prs.slide_height = Inches(7.5)`.
- HTML 한 장 = PPTX 한 장. 순서를 유지한다.
- 차트는 편집 가능한 네이티브 차트나 도형으로 만든다. 슬라이드를 통째로 이미지로 넣지 않는다.

### 10.2 토큰 매핑

- 색: paper `F4F0E6`, paper-2 `EAE4D6`, ink `1C1A17`, ink-2 `3B3731`, muted `5F584E`, stone `A79E8E`, rule `D3CBBB`, cin `C23B22`, cin-soft `EBCFC4`, cin-dk `E2603F`, on-dark `EFE9DC`, dk-mute `9C9384`.
- 폰트: 제목, 숫자, 본문 모두 Latin·East Asian을 `Pretendard`로 둔다. 제목 Bold, 큰 숫자 Light, 본문 Regular, 라벨 SemiBold로 위계를 만든다. `<a:latin>`과 `<a:ea>`를 함께 쓴다.
- 크기 환산: 1cqw = 0.1333in = 9.6pt(1600px 화면의 1px = 0.6pt). 결론 문장 27pt(2.8cqw), 서브타이틀 14.5pt(1.5cqw), 표지 제목 41pt(4.3cqw), 표지 부제 11.5pt(1.2cqw), 본문 9.6~11pt, 라벨 9pt 이상, 주석과 출처 7pt(12px).

### 10.3 크롬과 시그니처 매핑

- 러닝 헤드: 상단 0.27in, 좌우 0.6in 여백, 0.5pt `rule` 밑줄. 오른쪽에 `{회사 이름}`만 둔다. 쪽 번호는 넣지 않는다.
- 호라이즌 눈금자: 오른쪽 아래 폭 4.27in(32cqw). 1pt ink-2 기선, 연도 눈금 6개와 반기 눈금 5개, 주홍 4pt 구간 막대 또는 지름 0.1in 주홍 점, 연도 라벨 Pretendard 9pt.
- 의결 인장: 0.6in 정사각 도형, 테두리 2pt cin, 안쪽 0.04in 들여 0.5pt 사각 하나 더, 회전 −4도, 텍스트 `의결\n요청` Pretendard Bold 9pt.
- 다크 장: 배경 ink, 텍스트 on-dark, 주홍은 cin-dk.

### 10.4 레이아웃 매핑

| HTML | PPTX 구현 |
|---|---|
| 01 표지 | 상아 배경. 제목 2줄, 아래쪽 전폭 눈금자(연도 Pretendard Light 25pt), 오른쪽 채움형 인장, 하단 메타 3칸 |
| 02 아젠다 | 3행 박스 배치. 행마다 paper-2 면 사각형(먹색 윗줄), 로마 숫자 42pt, 장 제목 Pretendard Bold 14pt, 결론 한 줄, 배정 시간. 의결 행은 주홍 테두리 |
| 03 요약 | 왼쪽 네이티브 표(목표 열 paper-2 음영, 경제적 이익 목표만 cin), 오른쪽 결론 3행 |
| 04 큰 숫자 | 숫자 144pt Pretendard Light cin, 오른쪽 해석, 아래 눈금 도형(기준선 점선, 갭 띠 cin-soft) |
| 05 경제적 이익 | 사각형 도형으로 가변폭 막대(폭 ∝ 투하자본, 높이 ∝ 스프레드), 값 텍스트 직접 부착 |
| 06 매트릭스 | 도형 2×2, 권장 사분면 paper-2, 원 면적 ∝ 투하자본, 오른쪽 역할 4행 |
| 07 워터폴 | 네이티브 누적 막대(투명 받침 계열) 또는 사각형 도형 9개, 점선 커넥터 |
| 08 구성 이동 | 다크 배경, 네이티브 꺾은선 2점 차트 또는 직선 도형, 오른쪽 비중 숫자 |
| 09 의안 | 3행 표형 배치, 핵심 수치 Pretendard 20pt, 행 끝 인장 도형 |
| 10 마무리 | 다크 배경, 명제 32pt, 5점 타임라인, 목표 띠, 담당·문서 번호 |

### 10.5 산출물

- 파일명 기본값 `horizon-board-<주제>.pptx`.
- 코드 실행이 안 되는 환경이면 스크립트 전체와 실행 방법 한 줄을 준다.
- "Pretendard가 없으면 OS 기본 폰트로 대체됨"을 한 줄로 알린다.

## 11. 우선순위

1. 사용자가 명시적으로 디자인 변경을 요청한 범위
2. 본 문서 §2 디자인 시스템 (색, 폰트, 크롬, 두 시그니처)
3. §4 콘텐츠 규칙 (결론 문장, 숫자 정합, 종결 체계)
4. 나머지 규칙

사용자가 디자인 변경을 말하지 않았다면 색, 폰트, 눈금자, 인장, 스크립트는 어떤 경우에도 보존한다.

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
<title>이사회 의결 문서 - AI ROASTING</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css">
<style>
  /* Horizon Board: 이사회 보고용 상아색 종이, 먹색 잉크, 주홍 인주 한 색 */
  :root {
    --paper:    #F4F0E6;  /* 본문 바탕, 상아색 종이 */
    --paper-2:  #EAE4D6;  /* 면 강조, 권장 사분면, 원장 음영 */
    --ink:      #1C1A17;  /* 제목, 본문, 다크 장 바탕 */
    --ink-2:    #3B3731;  /* 양수 막대, 보조 잉크 */
    --muted:    #5F584E;  /* 캡션, 출처, 라벨 (paper-2 위에서도 4.5:1 이상) */
    --stone:    #A79E8E;  /* 기본 데이터, 비강조 */
    --rule:     #D3CBBB;  /* 행 구분, 눈금자 기선 */
    --hair:     #E2DBCC;  /* 표 안쪽 헤어라인 */
    --cin:      #C23B22;  /* 주홍 인주, 결론 한 곳 */
    --cin-soft: #EBCFC4;  /* 인주 옅은 면, 갭 띠 */
    --cin-dk:   #E2603F;  /* 다크 장 위 인주 */
    --on-dark:  #EFE9DC;  /* 다크 장 본문 */
    --dk-mute:  #9C9384;  /* 다크 장 보조 */
    --dk-rule:  #3A362F;  /* 다크 장 룰 */
    --ink-raise: #26231F; /* 다크 장 위 띠 면 */
    --serif: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
    --num: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
    --sans: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
  }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { background: #0f0e0c; overflow: hidden; }
  body { font-family: var(--sans); color: var(--ink); -webkit-font-smoothing: antialiased; word-break: keep-all; }
  .sl-frame { background: var(--paper); }

  /* ---------- 슬라이드 스택 ---------- */
  .slide { position: absolute; inset: 0; background: var(--paper); color: var(--ink); opacity: 0; visibility: hidden; transition: opacity .35s ease, visibility .35s; font-size: 1.05cqw; line-height: 1.55; overflow: hidden; }
  .slide.active { opacity: 1; visibility: visible; }
  .slide.dark { background: var(--ink); color: var(--on-dark); }

  /* ---------- 크롬: 러닝 헤드, 키커, 제목, 바닥 ---------- */
  .run { position: absolute; top: 3.6cqh; left: 4.5cqw; right: 4.5cqw; display: flex; justify-content: space-between; align-items: baseline; font-size: .9375cqw; letter-spacing: .14em; color: var(--muted); padding-bottom: 1.2cqh; border-bottom: 1px solid var(--rule); }
  .run b { font-weight: 600; color: var(--ink); letter-spacing: .14em; }
  .dark .run { color: var(--dk-mute); border-bottom-color: var(--dk-rule); }
  .dark .run b { color: var(--on-dark); }

  /* 헤더 블록은 7.4cqh부터 28.1cqh까지 고정. 헤드라인은 위에 붙고, 부제는 블록 아래에 붙어 본문 시작선(33.2cqh) 위 46px에 놓임.
     헤드라인(2.8cqw)은 91cqw 폭에서 한 줄로 쓰고, 부제(1.5cqw, 굵기 700, 잉크색)와 57px 떨어짐 */
  .head { position: absolute; top: 7.4cqh; left: 4.5cqw; right: 4.5cqw; height: 20.7cqh; }
  .head .sub { position: absolute; left: 0; bottom: 0; margin-top: 0; }
  .closing .head { top: 11cqh; }
  .kick { display: flex; align-items: baseline; gap: .8cqw; font-size: .9375cqw; font-weight: 600; letter-spacing: .16em; color: var(--muted); margin-bottom: 1cqh; }
  .kick .no { font-family: var(--num); font-size: 1.15cqw; font-weight: 500; letter-spacing: 0; color: var(--cin); font-variant-numeric: tabular-nums; }
  .ttl { font-family: var(--serif); font-weight: 700; font-size: 2.8cqw; line-height: 1.22; letter-spacing: -.02em; max-width: 91cqw; }
  .sub { margin-top: 1.4cqh; font-size: 1.5cqw; font-weight: 700; color: var(--ink); letter-spacing: -.015em; max-width: 91cqw; white-space: nowrap; }
  .dark .kick { color: var(--dk-mute); }
  .dark .kick .no { color: var(--cin-dk); }
  .dark .sub { color: var(--on-dark); }

  .body { position: absolute; top: 33.2cqh; bottom: 14cqh; left: 4.5cqw; right: 4.5cqw; }

  .foot { position: absolute; left: 4.5cqw; right: 4.5cqw; bottom: 3.4cqh; display: flex; justify-content: space-between; align-items: flex-end; gap: 4cqw; }
  .src { font-size: .75cqw; font-weight: 400; line-height: 1.5; color: var(--muted); max-width: 52cqw; }
  .src b { font-weight: 400; color: var(--muted); }
  .dark .src { color: var(--dk-mute); }
  .dark .src b { color: var(--dk-mute); }

  /* ---------- 시그니처 1: 호라이즌 눈금자 ---------- */
  .ruler { position: relative; width: 32cqw; height: 5.6cqh; flex: none; }
  .ruler .cap { position: absolute; left: 0; top: -1.2cqh; line-height: 1; font-size: .9375cqw; font-weight: 600; letter-spacing: .16em; color: var(--muted); }
  .ruler .line { position: absolute; left: 0; right: 0; top: 2.3cqh; height: 1px; background: var(--ink-2); }
  .ruler .tk { position: absolute; top: calc(2.3cqh - .7cqh); width: 1px; height: 1.4cqh; background: var(--ink-2); }
  .ruler .tk.half { top: calc(2.3cqh - .35cqh); height: .7cqh; background: var(--stone); }
  .ruler .yr { position: absolute; top: 3.7cqh; transform: translateX(-50%); font-family: var(--num); font-size: .9375cqw; line-height: 1; color: var(--muted); white-space: nowrap; font-variant-numeric: tabular-nums; }
  .ruler .yr.on { color: var(--cin); font-weight: 500; }
  .ruler .seg { position: absolute; top: calc(2.3cqh - .22cqh); height: .44cqh; background: var(--cin); }
  .ruler .dot { position: absolute; top: 2.3cqh; width: .8cqw; height: .8cqw; margin: -.4cqw 0 0 -.4cqw; border-radius: 50%; background: var(--cin); box-shadow: 0 0 0 .3cqw var(--paper); }
  .ruler .yr.first { transform: none; }
  .ruler .yr.last { transform: translateX(-100%); }
  .dark .ruler .line, .dark .ruler .tk { background: var(--on-dark); }
  .dark .ruler .yr { color: var(--dk-mute); }
  .dark .ruler .seg, .dark .ruler .dot { background: var(--cin-dk); }

  /* ---------- 시그니처 2: 의결 인장 ---------- */
  .seal { display: inline-flex; flex-direction: column; align-items: center; justify-content: center; width: 4.4cqw; height: 4.4cqw; border: 2px solid var(--cin); color: var(--cin); font-family: var(--serif); font-weight: 700; font-size: .92cqw; line-height: 1.15; letter-spacing: .1em; text-align: center; transform: rotate(-4deg); position: relative; }
  .seal::after { content: ""; position: absolute; inset: .28cqw; border: 1px solid var(--cin); opacity: .55; }
  .seal.fill { background: var(--cin); color: var(--paper); }
  .seal.fill::after { border-color: var(--paper); }

  /* ---------- 01 표지 ---------- */
  .cover .mark { position: absolute; top: 6cqh; left: 4.5cqw; }
  .cover .mark .ko { font-family: var(--serif); font-weight: 700; font-size: 1.5cqw; letter-spacing: .04em; }
  .cover .mark .en { font-size: .9375cqw; letter-spacing: .32em; color: var(--muted); margin-top: .4cqh; }
  .cover .lock { position: absolute; top: 6.6cqh; right: 4.5cqw; text-align: right; font-size: .9375cqw; letter-spacing: .22em; font-weight: 600; }
  .cover .c-kick { position: absolute; top: 22cqh; left: 4.5cqw; font-size: .95cqw; font-weight: 600; letter-spacing: .14em; color: var(--muted); display: flex; align-items: center; gap: .8cqw; }
  .cover .c-kick::before { content: ""; width: .7cqw; height: .7cqw; background: var(--cin); }
  .cover .c-ttl { position: absolute; top: 27cqh; left: 4.5cqw; font-family: var(--serif); font-weight: 700; font-size: 4.3cqw; line-height: 1.24; letter-spacing: -.02em; }
  .cover .c-ttl .acc { color: var(--cin); }
  .cover .c-sub { position: absolute; top: 52cqh; left: 4.5cqw; font-size: 1.2cqw; color: var(--ink-2); max-width: 60cqw; }
  .cover .bigrule { position: absolute; left: 4.5cqw; right: 4.5cqw; top: 66cqh; height: 17cqh; }
  .bigrule .line { position: absolute; left: 0; right: 0; top: 6cqh; height: 1.5px; background: var(--ink); }
  .bigrule .tk { position: absolute; top: 4.6cqh; width: 1.5px; height: 2.8cqh; background: var(--ink); }
  .bigrule .tk.q { top: 5.4cqh; width: 1px; height: 1.2cqh; background: var(--stone); }
  .bigrule .yr { position: absolute; top: 8.4cqh; transform: translateX(-50%); font-family: var(--num); font-weight: 300; font-size: 2.6cqw; line-height: 1; color: var(--ink-2); font-variant-numeric: tabular-nums; }
  .bigrule .yr.e { color: var(--cin); font-weight: 400; }
  .bigrule .yr small { font-family: var(--sans); font-size: .9375cqw; font-weight: 600; letter-spacing: .14em; display: block; text-align: center; margin-top: .9cqh; color: var(--muted); }
  .bigrule .seg { position: absolute; top: calc(6cqh - .55cqh); height: 1.1cqh; background: var(--cin); }
  .bigrule .seg-lb { position: absolute; top: 1.2cqh; font-size: .95cqw; font-weight: 600; color: var(--cin); letter-spacing: .04em; }
  .bigrule .start { position: absolute; top: 6cqh; width: 1.3cqw; height: 1.3cqw; margin: -.65cqw 0 0 -.65cqw; border-radius: 50%; background: var(--paper); border: 2px solid var(--ink); }
  .cover .c-seal { position: absolute; right: 4.5cqw; top: 47cqh; }
  .cover .c-seal .seal { width: 6.4cqw; height: 6.4cqw; font-size: 1.15cqw; }
  .cover .meta { position: absolute; left: 4.5cqw; right: 4.5cqw; bottom: 4.4cqh; display: grid; grid-template-columns: repeat(3, 1fr); border-top: 1px solid var(--rule); padding-top: 1.4cqh; }
  .cover .meta div { font-size: 1cqw; color: var(--ink-2); }
  .cover .meta span { display: block; font-size: .9375cqw; font-weight: 600; letter-spacing: .18em; color: var(--muted); margin-bottom: .3cqh; }

  /* ---------- 02 보고 순서 ---------- */
  .agenda { display: grid; grid-template-rows: repeat(3, 1fr); row-gap: 1.6cqh; height: 82%; }
  .ag-row { display: grid; grid-template-columns: 8cqw 25cqw 1fr 7cqw; align-items: center; border: 1px solid var(--rule); border-top: 1.5px solid var(--ink); background: var(--paper-2); padding: 0 1.8cqw; column-gap: 1.6cqw; }
  .ag-row.now { border: 1.5px solid var(--cin); }
  .ag-no { font-family: var(--num); font-weight: 300; font-size: 4.4cqw; line-height: 1; color: var(--ink-2); font-variant-numeric: tabular-nums; }
  .ag-row.now .ag-no { color: var(--cin); }
  .ag-t { font-family: var(--serif); font-weight: 700; font-size: 1.45cqw; line-height: 1.35; }
  .ag-t span { display: block; font-family: var(--sans); font-size: .9375cqw; font-weight: 600; letter-spacing: .16em; color: var(--muted); margin-bottom: .4cqh; }
  .ag-d { font-size: 1.02cqw; color: var(--ink-2); }
  .ag-m { font-family: var(--num); font-size: 1.9cqw; font-weight: 300; text-align: right; font-variant-numeric: tabular-nums; }
  .ag-m small { font-family: var(--sans); font-size: .9375cqw; color: var(--muted); margin-left: .2cqw; }
  .ag-note { margin-top: 2.6cqh; display: flex; align-items: center; gap: 1.2cqw; font-size: 1.02cqw; }
  .ag-note b { font-weight: 600; font-size: .9375cqw; letter-spacing: .16em; color: var(--cin); border: 1px solid var(--cin); padding: .3cqh .6cqw; }

  /* ---------- 03 요약 원장 ---------- */
  .sum { display: grid; grid-template-columns: 38cqw 1fr; gap: 4cqw; height: 100%; }
  .mod-h { font-size: .9375cqw; font-weight: 600; letter-spacing: .16em; color: var(--muted); padding-bottom: 1cqh; border-bottom: 1.5px solid var(--ink); }
  .ledger { width: 100%; border-collapse: collapse; }
  .ledger th { font-size: .9375cqw; font-weight: 600; letter-spacing: .12em; color: var(--muted); text-align: right; padding: 1.4cqh 0 1cqh; border-bottom: 1px solid var(--rule); }
  .ledger th:first-child { text-align: left; }
  .ledger td { padding: 2cqh 0; border-bottom: 1px solid var(--hair); font-size: 1.02cqw; vertical-align: baseline; }
  .ledger td.v { text-align: right; font-family: var(--num); font-size: 1.9cqw; font-weight: 400; line-height: 1; font-variant-numeric: tabular-nums; }
  .ledger td.v small { font-family: var(--sans); font-size: .9375cqw; color: var(--muted); margin-left: .25cqw; }
  .ledger td.t { background: var(--paper-2); padding-right: 1cqw; }
  .ledger td.acc { color: var(--cin); }
  .ledger td.l small { display: block; font-size: .9375cqw; color: var(--muted); }
  .concl { display: grid; grid-template-rows: repeat(3, 1fr); }
  .cc { display: grid; grid-template-columns: 4cqw 1fr; padding: 1.6cqh 0; border-bottom: 1px solid var(--rule); align-content: center; }
  .cc .no { font-family: var(--num); font-size: 1.6cqw; color: var(--cin); line-height: 1.2; font-variant-numeric: tabular-nums; }
  .cc h3 { font-family: var(--serif); font-weight: 700; font-size: 1.28cqw; line-height: 1.4; }
  .cc p { font-size: 1.02cqw; color: var(--ink-2); margin-top: .6cqh; }

  /* ---------- 04 큰 숫자 + 스프레드 눈금 ---------- */
  .big { display: grid; grid-template-columns: 50cqw 1fr; height: 62%; align-items: end; }
  .big-n { font-family: var(--num); font-weight: 300; font-size: 15cqw; line-height: .8; letter-spacing: -.03em; color: var(--cin); font-variant-numeric: tabular-nums; }
  .big-n small { font-size: 4.4cqw; letter-spacing: 0; margin-left: .6cqw; }
  .big-cap { font-size: .9375cqw; font-weight: 600; letter-spacing: .16em; color: var(--muted); margin-top: 2.2cqh; }
  .big-r { padding-bottom: 1cqh; border-left: 1px solid var(--rule); padding-left: 2.6cqw; }
  .big-r h3 { font-family: var(--serif); font-weight: 700; font-size: 1.4cqw; line-height: 1.45; }
  .big-r ul { list-style: none; margin-top: 1.6cqh; }
  .big-r li { font-size: 1.02cqw; color: var(--ink-2); padding: .9cqh 0; border-top: 1px solid var(--hair); }
  .gauge { position: absolute; left: 0; right: 0; bottom: 0; height: 30%; }

  /* ---------- 공통 차트 텍스트 (SVG) ---------- */
  svg text { font-family: var(--sans); }
  .t-lab { font-size: 16px; fill: var(--muted); }
  .t-name { font-size: 16px; font-weight: 600; fill: var(--ink); }
  .t-val { font-family: var(--num); font-size: 20px; fill: var(--ink); font-variant-numeric: tabular-nums; }
  .t-val.acc, .t-acc { fill: var(--cin); }
  .t-cap { font-size: 16px; font-weight: 600; letter-spacing: .12em; fill: var(--muted); }

  /* ---------- 05 경제적 이익 가변폭 막대 ---------- */
  .ep { display: grid; grid-template-columns: 1fr 20cqw; gap: 2.4cqw; height: 100%; }
  .ep svg, .mx svg, .wf svg, .slope svg { width: 100%; height: 100%; display: block; }
  .side { display: flex; flex-direction: column; justify-content: flex-end; border-left: 1px solid var(--rule); padding-left: 1.8cqw; }
  .side .k { font-size: .9375cqw; font-weight: 600; letter-spacing: .16em; color: var(--muted); }
  .side .n { font-family: var(--num); font-size: 3.2cqw; font-weight: 300; line-height: 1.05; margin: .6cqh 0 1.4cqh; font-variant-numeric: tabular-nums; }
  .side .n small { font-family: var(--sans); font-size: .9375cqw; color: var(--muted); margin-left: .3cqw; }
  .side p { font-size: 1cqw; line-height: 1.5; color: var(--ink-2); padding: 1cqh 0; border-top: 1px solid var(--hair); }
  .side .legend { font-size: .9375cqw; color: var(--muted); line-height: 1.7; margin-bottom: auto; }
  .side .legend i { display: inline-block; width: .8cqw; height: .8cqw; margin-right: .5cqw; vertical-align: -.05cqw; }

  /* ---------- 06 포트폴리오 매트릭스 ---------- */
  .mx { display: grid; grid-template-columns: 1fr 27cqw; gap: 2.6cqw; height: 100%; }
  .roles { display: flex; flex-direction: column; border-top: 1.5px solid var(--ink); }
  .role { display: grid; grid-template-columns: 6.2cqw 1fr; padding: 1.5cqh 0; border-bottom: 1px solid var(--rule); align-items: start; }
  .role .tag { font-size: .9375cqw; font-weight: 700; letter-spacing: .12em; display: flex; align-items: center; gap: .5cqw; }
  .role .tag i { width: .9cqw; height: .9cqw; border-radius: 50%; flex: none; }
  .role h4 { font-family: var(--serif); font-size: 1.08cqw; font-weight: 700; }
  .role p { font-size: 1cqw; line-height: 1.45; color: var(--ink-2); margin-top: .3cqh; }

  /* ---------- 07 재원 워터폴 ---------- */
  .wf { display: grid; grid-template-columns: 1fr 22cqw; gap: 2.4cqw; height: 100%; }

  /* ---------- 08 매출 구성 기울기 (다크) ---------- */
  .slope { display: grid; grid-template-columns: 1fr 26cqw; gap: 3cqw; height: 100%; }
  /* 08 기울기 라벨: 투영 가독성을 위해 다른 차트보다 한 단계 크게 씀 (viewBox 1단위 ≈ 1px) */
  .slope .sl-yr { font-family: var(--num); font-size: 20px; fill: var(--dk-mute); letter-spacing: .04em; font-variant-numeric: tabular-nums; }
  .slope .sl-name { font-size: 18px; font-weight: 600; fill: var(--on-dark); }
  .slope .sl-val { font-family: var(--num); font-size: 22px; fill: var(--on-dark); font-variant-numeric: tabular-nums; }
  .slope .acc { fill: var(--cin-dk); }
  .dark .t-lab { fill: var(--dk-mute); }
  .dark .t-name { fill: var(--on-dark); }
  .dark .t-val { fill: var(--on-dark); }
  .dark .t-cap { fill: var(--dk-mute); }
  .dark .t-acc, .dark .t-val.acc { fill: var(--cin-dk); }
  .share { border-left: 1px solid var(--dk-rule); padding-left: 2.4cqw; display: flex; flex-direction: column; justify-content: center; }
  .share .k { font-size: .9375cqw; font-weight: 600; letter-spacing: .16em; color: var(--dk-mute); }
  .share .from { font-family: var(--num); font-weight: 300; font-size: 3cqw; color: var(--dk-mute); margin-top: 1.6cqh; line-height: 1; font-variant-numeric: tabular-nums; }
  .share .from small, .share .to small { font-family: var(--sans); font-size: .9375cqw; margin-left: .5cqw; letter-spacing: .06em; }
  .share .to { font-family: var(--num); font-weight: 300; font-size: 8.4cqw; line-height: .95; color: var(--cin-dk); margin-top: 1.2cqh; font-variant-numeric: tabular-nums; }
  .share p { font-size: 1cqw; color: var(--on-dark); margin-top: 2.4cqh; padding-top: 1.4cqh; border-top: 1px solid var(--dk-rule); }
  .share p + p { margin-top: 0; border-top: 0; padding-top: .4cqh; color: var(--dk-mute); }

  /* ---------- 09 의결 요청 의안 ---------- */
  .res { border-top: 1.5px solid var(--ink); }
  .rs { display: grid; grid-template-columns: 7cqw 1fr 13cqw 19cqw 5.6cqw; column-gap: 1.6cqw; align-items: center; padding: 1.8cqh 0; border-bottom: 1px solid var(--rule); }
  .rs .no { font-family: var(--serif); font-weight: 700; font-size: 1.7cqw; line-height: 1; }
  .rs .no small { display: block; font-family: var(--sans); font-size: .9375cqw; font-weight: 600; letter-spacing: .18em; color: var(--muted); margin-top: .8cqh; }
  .rs h3 { font-family: var(--serif); font-weight: 700; font-size: 1.22cqw; line-height: 1.35; }
  .rs p { font-size: 1cqw; line-height: 1.45; color: var(--ink-2); margin-top: .4cqh; }
  .rs .rv { font-family: var(--serif); font-size: 1cqw; color: var(--ink); margin-top: .7cqh; padding-top: .6cqh; border-top: 1px solid var(--hair); }
  .rs .rv b { font-family: var(--sans); font-size: .9375cqw; font-weight: 700; letter-spacing: .12em; color: var(--muted); margin-right: .7cqw; }
  .rs .fig { font-family: var(--num); font-size: 2.1cqw; font-weight: 400; line-height: 1; font-variant-numeric: tabular-nums; }
  .rs .fig small { display: block; font-family: var(--sans); font-size: .9375cqw; line-height: 1.4; color: var(--muted); margin-top: .8cqh; letter-spacing: .02em; }
  .rs .fig small.loss { color: var(--ink); font-weight: 600; margin-top: .4cqh; }
  .rs .fig.acc { color: var(--cin); }
  .rs .how { font-size: .9375cqw; color: var(--ink-2); line-height: 1.5; }
  .rs .how b { display: block; font-weight: 700; color: var(--ink); }
  .rs .how .gm { display: block; margin: .3cqh 0; }
  .rs .how .gm i { font-style: normal; font-weight: 600; color: var(--ink); }
  .rs .seal { width: 4cqw; height: 4cqw; font-size: .9375cqw; }
  .res-note { margin-top: 1.1cqh; font-size: 1cqw; line-height: 1.5; color: var(--ink-2); }
  .res-note b { font-weight: 700; color: var(--ink); margin-right: .5cqw; }

  /* ---------- 10 마무리 (다크) ---------- */
  .closing .stmt { position: absolute; top: 18cqh; left: 4.5cqw; right: 20cqw; font-family: var(--serif); font-weight: 700; font-size: 3.3cqw; line-height: 1.32; letter-spacing: -.015em; color: var(--on-dark); }
  .closing .stmt .acc { color: var(--cin-dk); }
  .closing .stmt-sub { position: absolute; top: 40cqh; left: 4.5cqw; right: 30cqw; font-size: 1.12cqw; color: var(--dk-mute); }
  .tl { position: absolute; left: 4.5cqw; right: 4.5cqw; top: 51cqh; height: 20cqh; }
  .tl .line { position: absolute; left: 0; right: 0; top: 3cqh; height: 1px; background: var(--on-dark); opacity: .7; }
  .tl .tk { position: absolute; top: 2.2cqh; width: 1px; height: 1.6cqh; background: var(--dk-mute); }
  .tl .pt { position: absolute; top: 0; width: 18%; }
  .tl .pt::before { content: ""; position: absolute; left: 0; top: 3cqh; width: 1.1cqw; height: 1.1cqw; margin: -.55cqw 0 0 -.55cqw; border-radius: 50%; background: var(--ink); border: 2px solid var(--on-dark); }
  .tl .pt.on::before { background: var(--cin-dk); border-color: var(--cin-dk); }
  .tl .pt .d { position: absolute; top: 5.4cqh; left: 0; font-family: var(--num); font-size: 1.25cqw; color: var(--on-dark); white-space: nowrap; font-variant-numeric: tabular-nums; }
  .tl .pt.on .d { color: var(--cin-dk); }
  .tl .pt .w { position: absolute; top: 9.4cqh; left: 0; right: 1cqw; font-size: 1cqw; color: var(--dk-mute); line-height: 1.45; }
  .tl .pt .w b { display: block; color: var(--on-dark); font-weight: 600; }
  .closing .goal { position: absolute; left: 4.5cqw; right: 4.5cqw; bottom: 14cqh; display: flex; align-items: baseline; gap: 3cqw; padding: 1.6cqh 1.6cqw; background: var(--ink-raise); }
  .closing .goal .k { font-size: .9375cqw; font-weight: 600; letter-spacing: .18em; color: var(--dk-mute); }
  .closing .goal div { font-size: 1cqw; color: var(--dk-mute); }
  .closing .goal b { font-family: var(--num); font-weight: 400; font-size: 1.6cqw; color: var(--on-dark); margin-right: .4cqw; font-variant-numeric: tabular-nums; }
  .closing .goal .acc b { color: var(--cin-dk); }
  .closing .colo { position: absolute; left: 4.5cqw; right: 4.5cqw; bottom: 4.4cqh; display: grid; grid-template-columns: 1.1fr 1fr 1.4fr; border-top: 1px solid var(--dk-rule); padding-top: 1.4cqh; }
  .closing .colo div { font-size: 1cqw; color: var(--on-dark); }
  .closing .colo span { display: block; font-size: .9375cqw; font-weight: 600; letter-spacing: .18em; color: var(--dk-mute); margin-bottom: .3cqh; }
  .closing .c-seal { position: absolute; right: 6cqw; top: 19cqh; }
  .closing .seal { width: 6cqw; height: 6cqw; font-size: 1.05cqw; border-color: var(--cin-dk); color: var(--cin-dk); }
  .closing .seal::after { border-color: var(--cin-dk); }

  @media print {
    html, body { overflow: visible; background: var(--paper); }
    .slide { position: relative !important; opacity: 1 !important; visibility: visible !important; transform: none !important; width: 100%; height: 100cqh; break-after: page; }
  }
  /* 숫자 세로 정렬 */
  .slide svg text, .slide table { font-variant-numeric: tabular-nums; }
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

<!-- ===== 01 표지 ===== -->
<section class="slide cover active" data-n="1" data-hd-skip>
  <div class="mark"><div class="ko">서담홀딩스</div><div class="en">SEODAM HOLDINGS</div></div>
  <div class="lock">AI ROASTING</div>
  <div class="c-kick">2026년 제12차 정기 이사회 · 의결 안건 제1~3호</div>
  <h1 class="c-ttl">2027~2031<br><span class="acc">중장기 전략</span>과 자본 배분</h1>
  <p class="c-sub">5개년 가용 재원 10.6조 원의 배분 계획과 의안 3건의 의결을 요청함.</p>
  <div class="c-seal"><span class="seal fill">의결<br>요청</span></div>
  <div class="bigrule" data-from="1" data-to="5" data-label="계획 시계 2027~2031 · 가용 재원 10.6조 원"></div>
  <div class="meta">
    <div><span>보고일</span>2026.12.10 정기 이사회</div>
    <div><span>보고</span>전략기획실 · 재무실</div>
    <div><span>문서 등급</span>대외비 · 이사 한정 배포</div>
  </div>
</section>

<!-- ===== 02 아젠다 ===== -->
<section class="slide" data-n="2">
  <header class="run"><span><b>서담홀딩스</b> · 2027~2031 중장기 전략 · 이사회 보고</span><span>AI ROASTING</span></header>
  <div class="head">
    <div class="kick"><span class="no">§</span>이사회 보고 25분</div>
    <h2 class="ttl" data-hd="title">아젠다</h2>
    <p class="sub" data-hd="sub">보고 단계별 내용과 배정 시간(분)</p>
  </div>
  <div class="body" data-hd="body">
    <div class="agenda">
      <div class="ag-row">
        <div class="ag-no">I</div>
        <div class="ag-t"><span>진단</span>그룹 자본 효율 점검</div>
        <div class="ag-d">그룹 ROIC는 자본비용보다 0.5%p 높은 데 그치며, 계열사 3곳은 자본비용에 미달함.</div>
        <div class="ag-m">8<small>분</small></div>
      </div>
      <div class="ag-row">
        <div class="ag-no">II</div>
        <div class="ag-t"><span>재편</span>계열사 역할과 재원 배분</div>
        <div class="ag-d">5개년 가용 재원 10.6조 원 중 58%를 성장 투자와 M&amp;A에 배분함.</div>
        <div class="ag-m">12<small>분</small></div>
      </div>
      <div class="ag-row now">
        <div class="ag-no">III</div>
        <div class="ag-t"><span>의결 요청</span>의안 3건</div>
        <div class="ag-d">자본 배분 계획, 서담리빙 매각 추진, 주주환원 정책 개정을 일괄 상정함.</div>
        <div class="ag-m">5<small>분</small></div>
      </div>
    </div>
    <div class="ag-note"><b>판단 요청</b>이사회에 성장 투자 4.8조 원의 집중도와 리빙 매각 하한 1.2조 원의 적정성 판단을 요청함.</div>
  </div>
  <div class="foot">
    <div class="src"><b>주:</b> 보고 25분, 질의 20분, 의결 10분으로 회의 시간 55분을 배정함.<br><b>출처:</b> 서담홀딩스 이사회 사무국, 2026년 제12차 정기 이사회 안건표</div>
    <div class="ruler" data-from="0" data-to="5"></div>
  </div>
</section>

<!-- ===== 03 요약 ===== -->
<section class="slide" data-n="3">
  <header class="run"><span><b>서담홀딩스</b> · 2027~2031 중장기 전략 · 이사회 보고</span><span>AI ROASTING</span></header>
  <div class="head">
    <div class="kick"><span class="no">§</span>요약</div>
    <h2 class="ttl" data-hd="title">경제적 이익을 2031년까지 700억 원에서 3,800억 원으로 확대하는 계획임</h2>
    <p class="sub" data-hd="sub">그룹 핵심 지표 4개의 2026년 기준과 2031E 목표, 장별 결론</p>
  </div>
  <div class="body" data-hd="body">
    <div class="sum">
      <div>
        <div class="mod-h">그룹 원장 · 계획의 핵심은 투하자본 +5.0조 원과 ROIC +1.5%p</div>
        <table class="ledger">
          <thead><tr><th>지표</th><th>2026</th><th>2031E</th></tr></thead>
          <tbody>
            <tr><td class="l">매출<small>연결 기준</small></td><td class="v">18.4<small>조 원</small></td><td class="v t">26.0<small>조 원</small></td></tr>
            <tr><td class="l">투하자본<small>연말 잔액</small></td><td class="v">14.0<small>조 원</small></td><td class="v t">19.0<small>조 원</small></td></tr>
            <tr><td class="l">ROIC<small>WACC 7.0% 대비</small></td><td class="v">7.5<small>%</small></td><td class="v t">9.0<small>%</small></td></tr>
            <tr><td class="l">경제적 이익<small>연간</small></td><td class="v">700<small>억 원</small></td><td class="v t acc">3,800<small>억 원</small></td></tr>
          </tbody>
        </table>
      </div>
      <div class="concl">
        <div class="cc"><div class="no">I</div><div><h3>그룹 ROIC 7.5%는 자본비용보다 0.5%p 높은 데 그침</h3><p>푸드·에너지·리빙 3개사의 경제적 손실 1,090억 원으로 그룹 합계는 700억 원에 그침.</p></div></div>
        <div class="cc"><div class="no">II</div><div><h3>성장 투자는 소재와 헬스케어 2개사에 집중함</h3><p>가용 재원 10.6조 원 중 6.2조 원(58%)을 성장 투자와 M&amp;A에 배분하고, 리빙은 매각함.</p></div></div>
        <div class="cc"><div class="no">III</div><div><h3>이사회에 의안 3건의 의결을 요청함</h3><p>자본 배분 계획 10.6조 원, 리빙 매각 하한 1.2조 원, 주주환원 1.5조 원을 일괄 상정함.</p></div></div>
      </div>
    </div>
  </div>
  <div class="foot">
    <div class="src"><b>주:</b> 경제적 이익 = (ROIC − WACC) × 투하자본. 2026년은 11월 말 기준 연간 추정치.<br><b>출처:</b> 서담홀딩스 재무실 자본효율 분석, 전략기획실 중장기 계획 모델</div>
    <div class="ruler" data-from="0" data-to="5" data-ends="1"></div>
  </div>
</section>

<!-- ===== 04 큰 숫자 ===== -->
<section class="slide" data-n="4">
  <header class="run"><span><b>서담홀딩스</b> · 2027~2031 중장기 전략 · 이사회 보고</span><span>AI ROASTING</span></header>
  <div class="head">
    <div class="kick"><span class="no">I</span>진단 · 그룹 자본 효율</div>
    <h2 class="ttl" data-hd="title">그룹 ROIC 7.5%는 자본비용 7.0%보다 0.5%p 높은 데 그침</h2>
    <p class="sub" data-hd="sub">그룹 ROIC와 WACC의 차이(%p, 2023~2026년 실적과 2031E 목표)</p>
  </div>
  <div class="body" data-hd="body">
    <div class="big">
      <div>
        <div class="big-n">0.5<small>%p</small></div>
        <div class="big-cap">2026년 그룹 ROIC와 WACC의 차이</div>
      </div>
      <div class="big-r">
        <h3>차이는 3년 연속 축소되어 2023년보다 0.9%p 감소함</h3>
        <ul>
          <li>투하자본은 같은 기간 11.2조 원에서 14.0조 원으로 증가함.</li>
          <li>증가분 2.8조 원 중 1.9조 원을 에너지 설비와 리빙 점포에 투입함.</li>
          <li>2031E 목표 9.0% 달성에는 1.5%p 추가 개선이 필요함.</li>
        </ul>
      </div>
    </div>
    <!-- 눈금 좌표식: x = 20 + (ROIC − 4) × 177, 기선 y = 92. 갭 띠는 WACC x에서 2026 ROIC x까지 -->
    <svg class="gauge" viewBox="0 0 1456 150" preserveAspectRatio="xMidYMid meet" aria-label="ROIC 눈금">
      <text class="t-cap" x="0" y="16">그룹 ROIC 눈금 (%, 4%부터 표시)</text>
      <rect x="551" y="58" width="88.5" height="34" fill="var(--cin-soft)"/>
      <line x1="20" y1="92" x2="1436" y2="92" stroke="var(--ink)" stroke-width="1.5"/>
      <g stroke="var(--ink-2)" stroke-width="1"><line x1="20" y1="86" x2="20" y2="98"/><line x1="197" y1="88" x2="197" y2="96"/><line x1="374" y1="86" x2="374" y2="98"/><line x1="551" y1="88" x2="551" y2="96"/><line x1="728" y1="86" x2="728" y2="98"/><line x1="905" y1="88" x2="905" y2="96"/><line x1="1082" y1="86" x2="1082" y2="98"/><line x1="1259" y1="88" x2="1259" y2="96"/><line x1="1436" y1="86" x2="1436" y2="98"/></g>
      <g class="t-lab" text-anchor="middle"><text x="20" y="120">4</text><text x="374" y="120">6</text><text x="728" y="120">8</text><text x="1082" y="120">10</text><text x="1436" y="120">12</text></g>
      <line x1="551" y1="40" x2="551" y2="104" stroke="var(--ink)" stroke-width="1.5" stroke-dasharray="4 3"/>
      <text class="t-name" x="543" y="36" text-anchor="end">WACC 7.0%</text>
      <circle cx="798.8" cy="92" r="8" fill="var(--paper)" stroke="var(--stone)" stroke-width="2"/>
      <text class="t-lab" x="798.8" y="72" text-anchor="middle">2023 · 8.4%</text>
      <circle cx="728" cy="92" r="4.5" fill="var(--stone)"/>
      <circle cx="674.9" cy="92" r="4.5" fill="var(--stone)"/>
      <circle cx="639.5" cy="92" r="10" fill="var(--cin)"/>
      <text class="t-val acc" x="639.5" y="142" text-anchor="middle">2026 · 7.5%</text>
      <circle cx="905" cy="92" r="10" fill="var(--paper)" stroke="var(--cin)" stroke-width="2.5"/>
      <text class="t-name" x="905" y="140" text-anchor="middle">2031E 목표 · 9.0%</text>
    </svg>
  </div>
  <div class="foot">
    <div class="src"><b>주:</b> ROIC = 세후 영업이익 ÷ 투하자본. 작은 점은 2024년 8.0%, 2025년 7.7%. WACC는 재무위원회 승인값.<br><b>출처:</b> 서담홀딩스 재무실 자본효율 분석, 2026년 11월</div>
    <div class="ruler" data-from="0" data-to="0"></div>
  </div>
</section>

<!-- ===== 05 계열사별 경제적 이익 ===== -->
<section class="slide" data-n="5">
  <header class="run"><span><b>서담홀딩스</b> · 2027~2031 중장기 전략 · 이사회 보고</span><span>AI ROASTING</span></header>
  <div class="head">
    <div class="kick"><span class="no">I</span>진단 · 계열사별 경제적 이익</div>
    <h2 class="ttl" data-hd="title">푸드·에너지·리빙 3개사의 경제적 손실은 1,090억 원임</h2>
    <p class="sub" data-hd="sub">계열사별 경제적 이익, 투하자본, ROIC(억 원, 조 원, %, 2026년)</p>
  </div>
  <div class="body" data-hd="body">
    <div class="ep">
      <!-- 가변폭 막대 좌표식: 폭 = 투하자본(조 원) × 67.14, 막대 사이 4, 첫 막대 x = 40. 0선 y = 264, 높이 = |ROIC − WACC|(%p) × 40, 양수는 위로 -->
      <svg viewBox="0 0 1060 500" preserveAspectRatio="xMidYMid meet" aria-label="계열사별 경제적 이익">
        <text class="t-cap" x="0" y="14">ROIC − WACC (%p) · 막대 폭 = 투하자본</text>
        <!-- 그룹 브래킷 -->
        <path d="M40 52 V44 H565 V52" fill="none" stroke="var(--ink-2)" stroke-width="1"/>
        <text class="t-name" x="40" y="36">가치 창출 3개사 +1,790억 원</text>
        <path d="M569 52 V44 H1000 V52" fill="none" stroke="var(--cin)" stroke-width="1.2"/>
        <text class="t-name t-acc" x="569" y="36">가치 훼손 3개사 −1,090억 원</text>
        <!-- 막대 (0선 y=264, 40px/%p, 67.14px/조) -->
        <rect x="40" y="80" width="60.4" height="184" fill="var(--ink)"/>
        <rect x="104.4" y="160" width="282" height="104" fill="var(--ink)"/>
        <rect x="390.4" y="220" width="174.6" height="44" fill="var(--ink)"/>
        <rect x="569" y="264" width="120.9" height="24" fill="var(--cin)"/>
        <rect x="693.9" y="264" width="201.4" height="72" fill="var(--cin)"/>
        <rect x="899.3" y="264" width="100.7" height="116" fill="var(--cin)"/>
        <line x1="30" y1="264" x2="1010" y2="264" stroke="var(--ink)" stroke-width="1.5"/>
        <text class="t-lab" x="1014" y="268">0</text>
        <!-- 값 -->
        <g text-anchor="middle">
          <text class="t-val" x="70.2" y="72">+410</text>
          <text class="t-val" x="245.4" y="152">+1,090</text>
          <text class="t-val" x="477.7" y="212">+290</text>
          <text class="t-val acc" x="629.5" y="310">−110</text>
          <text class="t-val acc" x="794.6" y="358">−540</text>
          <text class="t-val acc" x="949.7" y="402">−440</text>
        </g>
        <!-- 이름과 투하자본, ROIC -->
        <g text-anchor="middle">
          <text class="t-name" x="70.2" y="440">헬스케어</text><text class="t-lab" x="70.2" y="460">0.9조</text><text class="t-lab" x="70.2" y="478">11.6%</text>
          <text class="t-name" x="245.4" y="440">소재</text><text class="t-lab" x="245.4" y="460">4.2조</text><text class="t-lab" x="245.4" y="478">9.6%</text>
          <text class="t-name" x="477.7" y="440">물류</text><text class="t-lab" x="477.7" y="460">2.6조</text><text class="t-lab" x="477.7" y="478">8.1%</text>
          <text class="t-name" x="629.5" y="440">푸드</text><text class="t-lab" x="629.5" y="460">1.8조</text><text class="t-lab" x="629.5" y="478">6.4%</text>
          <text class="t-name" x="794.6" y="440">에너지</text><text class="t-lab" x="794.6" y="460">3.0조</text><text class="t-lab" x="794.6" y="478">5.2%</text>
          <text class="t-name" x="949.7" y="440">리빙</text><text class="t-lab" x="949.7" y="460">1.5조</text><text class="t-lab" x="949.7" y="478">4.1%</text>
        </g>
      </svg>
      <div class="side">
        <div class="legend"><i style="background:var(--ink)"></i>가치 창출<br><i style="background:var(--cin)"></i>가치 훼손<br>막대 끝 숫자: 경제적 이익(억 원)<br>아래 두 줄: 투하자본, ROIC</div>
        <div class="k">그룹 합계 · 2026</div>
        <div class="n">+700<small>억 원</small></div>
        <p>훼손 3개사의 −1,090억 원은 창출분 1,790억 원의 61%에 해당함.</p>
        <p>훼손 3개사의 투하자본은 6.3조 원으로 그룹의 45%임.</p>
      </div>
    </div>
  </div>
  <div class="foot">
    <div class="src"><b>주:</b> 경제적 이익 = (ROIC − WACC 7.0%) × 투하자본, 10억 원 단위 반올림. 2026년 연간 추정치.<br><b>출처:</b> 서담홀딩스 재무실, 계열사 관리회계 2026년 11월 마감</div>
    <div class="ruler" data-from="0" data-to="0"></div>
  </div>
</section>

<!-- ===== 06 포트폴리오 매트릭스 ===== -->
<section class="slide" data-n="6">
  <header class="run"><span><b>서담홀딩스</b> · 2027~2031 중장기 전략 · 이사회 보고</span><span>AI ROASTING</span></header>
  <div class="head">
    <div class="kick"><span class="no">II</span>재편 · 계열사 역할</div>
    <h2 class="ttl" data-hd="title">소재·헬스케어는 성장 투자, 리빙은 매각 대상으로 분류함</h2>
    <p class="sub" data-hd="sub">시장 성장률과 ROIC − WACC 기준 6개 계열사 역할 배정(%, %p, 원 면적 = 투하자본)</p>
  </div>
  <div class="body" data-hd="body">
    <div class="mx">
      <!-- 매트릭스 좌표식: x = 70 + 시장 성장률(%) × 66.67, y = 272 − (ROIC − WACC)(%p) × 42, 반지름 = 22 × √투하자본(조 원) -->
      <svg viewBox="0 0 900 500" preserveAspectRatio="xMidYMid meet" aria-label="포트폴리오 매트릭스">
        <rect x="403" y="20" width="467" height="252" fill="var(--paper-2)"/>
        <rect x="70" y="20" width="800" height="420" fill="none" stroke="var(--rule)"/>
        <line x1="403" y1="20" x2="403" y2="440" stroke="var(--rule)" stroke-dasharray="3 3"/>
        <line x1="70" y1="272" x2="870" y2="272" stroke="var(--ink)" stroke-width="1.2"/>
        <g class="t-cap">
          <text x="862" y="40" text-anchor="end">성장 투자</text>
          <text x="80" y="40">현금 창출</text>
          <text x="862" y="292" text-anchor="end">수익 개선</text>
          <text x="80" y="292">매각 검토</text>
        </g>
        <g class="t-lab" text-anchor="middle">
          <text x="70" y="462">0</text><text x="270" y="462">3</text><text x="470" y="462">6</text><text x="670" y="462">9</text><text x="870" y="462">12</text>
          <text x="470" y="490">시장 성장률 (연평균, %)</text>
        </g>
        <g class="t-lab" text-anchor="end">
          <text x="60" y="24">+6</text><text x="60" y="108">+4</text><text x="60" y="192">+2</text><text x="60" y="276">0</text><text x="60" y="360">−2</text><text x="60" y="444">−4</text>
        </g>
        <text class="t-lab" x="0" y="0" transform="translate(16 230) rotate(-90)" text-anchor="middle">ROIC − WACC (%p)</text>
        <!-- 에너지 개선 목표 화살표 -->
        <line x1="637" y1="310" x2="637" y2="258" stroke="var(--ink-2)" stroke-width="1.2" stroke-dasharray="4 3"/>
        <path d="M631 262 L637 251 L643 262 Z" fill="var(--ink-2)"/>
        <text class="t-lab" x="647" y="252">2028 목표 +0.5</text>
        <!-- 버블: 반지름 = 22 × √투하자본 -->
        <circle cx="503" cy="163" r="45" fill="var(--cin)"/>
        <circle cx="803" cy="79" r="21" fill="var(--cin)"/>
        <circle cx="303" cy="226" r="35.5" fill="var(--ink)"/>
        <circle cx="203" cy="297" r="29.5" fill="var(--stone)"/>
        <circle cx="637" cy="348" r="38" fill="var(--stone)"/>
        <circle cx="103" cy="394" r="27" fill="none" stroke="var(--muted)" stroke-width="1.5" stroke-dasharray="4 3"/>
        <g>
          <text class="t-name" x="556" y="158">소재</text><text class="t-lab" x="556" y="176">4.2조 · +2.6%p</text>
          <text class="t-name" x="800" y="122" text-anchor="middle">헬스케어</text><text class="t-lab" x="800" y="140" text-anchor="middle">0.9조 · +4.6%p</text>
          <text class="t-name" x="345" y="214">물류</text><text class="t-lab" x="345" y="232">2.6조 · +1.1%p</text>
          <text class="t-name" x="240" y="318">푸드</text><text class="t-lab" x="240" y="336">1.8조 · −0.6%p</text>
          <text class="t-name" x="682" y="352">에너지</text><text class="t-lab" x="682" y="370">3.0조 · −1.8%p</text>
          <text class="t-name" x="138" y="390">리빙</text><text class="t-lab" x="138" y="408">1.5조 · −2.9%p</text>
        </g>
      </svg>
      <div class="roles">
        <div class="role"><div class="tag" style="color:var(--cin)"><i style="background:var(--cin)"></i>성장</div><div><h4>소재 · 헬스케어</h4><p>시장 성장률과 수익률이 모두 높음. 재원을 우선 배분함.</p></div></div>
        <div class="role"><div class="tag"><i style="background:var(--ink)"></i>유지</div><div><h4>물류</h4><p>현금 창출 사업. 유지 투자 범위 안에서 운영함.</p></div></div>
        <div class="role"><div class="tag" style="color:var(--muted)"><i style="background:var(--stone)"></i>개선</div><div><h4>푸드 · 에너지</h4><p>2028년까지 ROIC를 WACC보다 높이고, 미달하면 역할을 재검토함.</p></div></div>
        <div class="role"><div class="tag" style="color:var(--muted)"><i style="border:1.5px dashed var(--muted)"></i>매각</div><div><h4>리빙</h4><p>시장 성장률 0.5%, ROIC 4.1%. 지분 100% 매각을 추진함.</p></div></div>
      </div>
    </div>
  </div>
  <div class="foot">
    <div class="src"><b>주:</b> 원 면적은 2026년 투하자본에 비례. 시장 성장률은 2027~2031 연평균 전망치.<br><b>출처:</b> 서담홀딩스 전략기획실 시장 전망, 재무실 자본효율 분석</div>
    <div class="ruler" data-from="0" data-to="5"></div>
  </div>
</section>

<!-- ===== 07 재원 워터폴 ===== -->
<section class="slide" data-n="7">
  <header class="run"><span><b>서담홀딩스</b> · 2027~2031 중장기 전략 · 이사회 보고</span><span>AI ROASTING</span></header>
  <div class="head">
    <div class="kick"><span class="no">II</span>재편 · 5개년 재원 배분</div>
    <h2 class="ttl" data-hd="title">가용 재원 10.6조 원 중 6.2조 원(58%)을 성장에 배분함</h2>
    <p class="sub" data-hd="sub">2027~2031 누적 재원의 조달과 배분(조 원)</p>
  </div>
  <div class="body" data-hd="body">
    <div class="wf">
      <!-- 워터폴 좌표식: 기선 y = 410, 높이 = 금액(조 원) × 32, 막대 x = 20 + 순번 × 108, 폭 70. 점선 상자 = 리빙 투하자본 1.5조 원 -->
      <svg viewBox="0 0 1000 500" preserveAspectRatio="xMidYMid meet" aria-label="재원 워터폴">
        <!-- 기선 y=410, 32px/조, 막대 폭 70, 슬롯 108 -->
        <g>
          <rect x="20" y="134.8" width="70" height="275.2" fill="var(--stone)"/>
          <rect x="128" y="96.4" width="70" height="38.4" fill="var(--stone)"/>
          <rect x="128.5" y="86.8" width="69" height="9.6" fill="none" stroke="var(--ink-2)" stroke-width="1.2" stroke-dasharray="3 2"/>
          <rect x="236" y="70.8" width="70" height="25.6" fill="var(--stone)"/>
          <rect x="344" y="70.8" width="70" height="339.2" fill="var(--ink)"/>
          <rect x="452" y="70.8" width="70" height="153.6" fill="var(--cin)"/>
          <rect x="560" y="224.4" width="70" height="44.8" fill="var(--cin)"/>
          <rect x="668" y="269.2" width="70" height="76.8" fill="var(--paper)" stroke="var(--ink-2)" stroke-width="1.2"/>
          <rect x="776" y="346" width="70" height="48" fill="var(--paper)" stroke="var(--ink-2)" stroke-width="1.2"/>
          <rect x="884" y="394" width="70" height="16" fill="var(--paper)" stroke="var(--ink-2)" stroke-width="1.2"/>
        </g>
        <g stroke="var(--muted)" stroke-width="1" stroke-dasharray="3 3">
          <line x1="90" y1="134.8" x2="128" y2="134.8"/><line x1="198" y1="96.4" x2="236" y2="96.4"/><line x1="306" y1="70.8" x2="344" y2="70.8"/>
          <line x1="414" y1="70.8" x2="452" y2="70.8"/><line x1="522" y1="224.4" x2="560" y2="224.4"/><line x1="630" y1="269.2" x2="668" y2="269.2"/>
          <line x1="738" y1="346" x2="776" y2="346"/><line x1="846" y1="394" x2="884" y2="394"/>
        </g>
        <line x1="0" y1="410" x2="974" y2="410" stroke="var(--ink)" stroke-width="1.5"/>
        <g text-anchor="middle">
          <text class="t-val" x="55" y="124">8.6</text>
          <text class="t-val" x="163" y="78">+1.2</text>
          <text class="t-val" x="271" y="60">+0.8</text>
          <text class="t-val" x="379" y="60" style="font-weight:500">10.6</text>
          <text class="t-val acc" x="487" y="60">−4.8</text>
          <text class="t-val acc" x="595" y="214">−1.4</text>
          <text class="t-val" x="703" y="259">−2.4</text>
          <text class="t-val" x="811" y="336">−1.5</text>
          <text class="t-val" x="919" y="384">−0.5</text>
        </g>
        <g text-anchor="middle">
          <text class="t-name" x="55" y="434">영업</text><text class="t-lab" x="55" y="452">현금흐름</text>
          <text class="t-name" x="163" y="434">리빙 매각</text><text class="t-lab" x="163" y="452">하한가</text>
          <text class="t-name" x="271" y="434">차입</text><text class="t-lab" x="271" y="452">여력</text>
          <text class="t-name" x="379" y="434">가용 재원</text><text class="t-lab" x="379" y="452">5개년</text>
          <text class="t-name t-acc" x="487" y="434">성장 투자</text><text class="t-lab" x="487" y="452">소재·헬스케어</text>
          <text class="t-name t-acc" x="595" y="434">M&amp;A</text><text class="t-lab" x="595" y="452">인접 2건</text>
          <text class="t-name" x="703" y="434">유지 투자</text><text class="t-lab" x="703" y="452">전 계열사</text>
          <text class="t-name" x="811" y="434">주주환원</text><text class="t-lab" x="811" y="452">배당·자사주</text>
          <text class="t-name" x="919" y="434">재무 완충</text><text class="t-lab" x="919" y="452">차입 상환</text>
        </g>
        <path d="M20 470 V478 H306 V470" fill="none" stroke="var(--muted)"/>
        <text class="t-cap" x="163" y="495" text-anchor="middle">조달</text>
        <path d="M452 470 V478 H954 V470" fill="none" stroke="var(--muted)"/>
        <text class="t-cap" x="703" y="495" text-anchor="middle">배분</text>
        <text class="t-cap" x="0" y="14">조달 10.6조 원 중 8.6조 원(81%)은 영업현금흐름</text>
      </svg>
      <div class="side">
        <div class="k">성장 몫</div>
        <div class="n" style="color:var(--cin)">58<small>%</small></div>
        <p>성장 투자 4.8조 원은 소재 3.1조 원, 헬스케어 1.7조 원으로 배분함.</p>
        <p>M&amp;A 1.4조 원은 헬스케어 인접 영역 2건으로 한정함.</p>
        <p>리빙 매각 1.2조 원은 하한가로, 투하자본 1.5조 원보다 0.3조 원 적음(점선).</p>
        <p>순차입금은 EBITDA의 2.5배 이하로 유지함.</p>
      </div>
    </div>
  </div>
  <div class="foot">
    <div class="src"><b>주:</b> 성장 몫 = (성장 투자 4.8 + M&amp;A 1.4) ÷ 가용 재원 10.6. 리빙 매각은 하한가 기준, 투하자본 대비 0.3조 원 낮음.<br><b>출처:</b> 서담홀딩스 재무실 5개년 재원 계획, 2026년 11월</div>
    <div class="ruler" data-from="1" data-to="5"></div>
  </div>
</section>

<!-- ===== 08 매출 구성 (다크) ===== -->
<section class="slide dark" data-n="8">
  <header class="run"><span><b>서담홀딩스</b> · 2027~2031 중장기 전략 · 이사회 보고</span><span>AI ROASTING</span></header>
  <div class="head">
    <div class="kick"><span class="no">II</span>재편 · 매출 구성</div>
    <h2 class="ttl" data-hd="title">성장 사업 매출 비중은 2031년까지 38%에서 55%로 상승함</h2>
    <p class="sub" data-hd="sub">계열사별 매출 변화와 성장 사업 매출 비중(조 원, %, 2026년과 2031E)</p>
  </div>
  <div class="body" data-hd="body">
    <div class="slope">
      <!-- 기울기 차트는 스크립트 맨 위 SLOPE 데이터 블록으로 그림. x 2026 = 250, x 2031E = 600, y = 470 − 44 × 매출(조 원). 라벨 최소 간격 30, 밀린 라벨은 리더선 -->
      <svg id="slope-chart" viewBox="0 0 860 500" preserveAspectRatio="xMidYMid meet" aria-label="계열사별 매출 변화"></svg>
      <div class="share">
        <div class="k">성장 사업 매출 비중</div>
        <div class="from">38%<small>2026 · 7.0조 원</small></div>
        <div class="to">55%</div>
        <div class="k" style="margin-top:1cqh">2031E · 14.2조 원</div>
        <p>성장 사업은 소재, 헬스케어, M&amp;A 편입 사업을 합한 값임.</p>
        <p>그룹 매출은 18.4조 원에서 26.0조 원으로 연평균 7.2% 증가함.</p>
        <p>리빙 매각에 따른 매출 감소 1.8조 원은 M&amp;A 편입 매출 2.0조 원으로 보완함.</p>
      </div>
    </div>
  </div>
  <div class="foot">
    <div class="src"><b>주:</b> 단위 조 원. 리빙은 2027년 말 매각 종결 가정. M&amp;A 편입 매출은 인수 2건의 2031E 추정치.<br><b>출처:</b> 서담홀딩스 전략기획실 중장기 계획 모델, 2026년 11월</div>
    <div class="ruler" data-from="0" data-to="5"></div>
  </div>
</section>

<!-- ===== 09 의결 요청 의안 ===== -->
<section class="slide s-res" data-n="9">
  <header class="run"><span><b>서담홀딩스</b> · 2027~2031 중장기 전략 · 이사회 보고</span><span>AI ROASTING</span></header>
  <div class="head">
    <div class="kick"><span class="no">III</span>의결 요청 사항</div>
    <h2 class="ttl" data-hd="title">이사회에 의안 3건의 의결을 요청함</h2>
    <p class="sub" data-hd="sub">의안별 요청 금액, 결의 요건(이사회 과반), 주주총회 절차</p>
  </div>
  <div class="body" data-hd="body">
    <div class="res">
      <div class="rs">
        <div class="no">제1호<small>의안</small></div>
        <div><h3>2027~2031 자본 배분 계획 승인</h3><p>성장 4.8조 원, M&amp;A 1.4조 원, 유지 2.4조 원을 배분하고 매년 집행 실적을 보고함.</p><p class="rv"><b>결의문</b>「2027~2031 자본 배분 계획(가용 재원 10.6조 원)을 원안대로 승인함」</p></div>
        <div class="fig acc">10.6조 원<small>5개년 가용 재원</small></div>
        <div class="how"><b>이사회 결의(과반)</b><span class="gm"><i>주총</i> 상정 대상 아님</span>근거 p.03, p.07</div>
        <div><span class="seal">의결<br>요청</span></div>
      </div>
      <div class="rs">
        <div class="no">제2호<small>의안</small></div>
        <div><h3>서담리빙 지분 100% 매각 추진</h3><p>하한가는 투하자본보다 0.3조 원 낮으나, 보유 시 연 440억 원의 가치 훼손이 지속됨.</p><p class="rv"><b>결의문</b>「서담리빙 지분 100%를 1.2조 원 이상에 매각하는 절차 착수를 승인함」</p></div>
        <div class="fig">1.2조 원<small>매각 하한 가격</small><small class="loss">투하자본 대비 −0.3조 원</small></div>
        <div class="how"><b>이사회 결의(과반)</b><span class="gm"><i>주총</i> 영업의 중요한 일부 양도에 해당하면 특별결의 상정, 법무 검토 중</span>근거 p.05, p.07</div>
        <div><span class="seal">의결<br>요청</span></div>
      </div>
      <div class="rs">
        <div class="no">제3호<small>의안</small></div>
        <div><h3>주주환원 정책 개정</h3><p>배당성향을 30%에서 35%로 상향하고, 5년간 자기주식 매입을 함께 진행함.</p><p class="rv"><b>결의문</b>「배당성향 35%, 5년 환원 총액 1.5조 원의 주주환원 정책을 승인함」</p></div>
        <div class="fig">1.5조 원<small>5년 환원 총액</small></div>
        <div class="how"><b>이사회 결의(과반)</b><span class="gm"><i>주총</i> 연차 배당과 자기주식 취득 한도는 2027년 3월 정기 주총 결의</span>근거 p.07</div>
        <div><span class="seal">의결<br>요청</span></div>
      </div>
    </div>
    <p class="res-note"><b>특별이해관계 이사</b>서담리빙 대표이사를 겸직하는 사내이사 1인은 제2호 표결에서 의결권을 행사하지 않음(상법 제391조 제3항).</p>
    <p class="res-note" style="margin-top:.4cqh"><b>의안 연계</b>제2호가 부결되면 제1호 가용 재원이 9.4조 원으로 줄어 재상정함. 표결은 의안별로 진행함.</p>
  </div>
  <div class="foot">
    <div class="src"><b>주:</b> 이사회 결의는 재적 이사 과반 출석, 출석 이사 과반 찬성(상법 제391조 제1항). 이사 9인 중 사외이사 5인.<br><b>출처:</b> 서담홀딩스 이사회 규정, 이사회 사무국 2026년 12월</div>
    <div class="ruler" data-from="0" data-to="0"></div>
  </div>
</section>

<!-- ===== 10 마무리 (다크) ===== -->
<section class="slide dark closing" data-n="10" data-hd-skip>
  <header class="run"><span><b>서담홀딩스</b> · 2027~2031 중장기 전략 · 이사회 보고</span><span>AI ROASTING</span></header>
  <div class="head"><div class="kick"><span class="no">§</span>결론과 다음 단계</div></div>
  <h2 class="stmt">의결되면 2027년 1월부터<br><span class="acc">새 배분 기준</span>으로 재원을 집행함</h2>
  <p class="stmt-sub">경제적 이익 목표는 2031년 3,800억 원이며, 매년 12월 정기 이사회에서 이행 실적을 보고함.</p>
  <div class="c-seal"><span class="seal">의결<br>요청</span></div>
  <div class="tl">
    <div class="line"></div>
    <div class="pt on" style="left:0"><div class="d">2026.12.10</div><div class="w"><b>이사회 의결</b>의안 3건 일괄 상정</div></div>
    <div class="pt" style="left:20.5%"><div class="d">2027.01</div><div class="w"><b>배분 집행 개시</b>재무실 · 계열사 CFO</div></div>
    <div class="pt" style="left:41%"><div class="d">2027.03</div><div class="w"><b>리빙 주관사 선정</b>전략기획실 M&amp;A팀</div></div>
    <div class="pt" style="left:61.5%"><div class="d">2027.07</div><div class="w"><b>상반기 점검</b>계열사별 경제적 이익</div></div>
    <div class="pt" style="left:82%"><div class="d">2027.12</div><div class="w"><b>연차 실적 보고</b>정기 이사회 보고</div></div>
  </div>
  <div class="goal">
    <span class="k">2031E 목표</span>
    <div><b>26.0조 원</b>매출</div>
    <div><b>19.0조 원</b>투하자본</div>
    <div><b>9.0%</b>ROIC</div>
    <div class="acc"><b>3,800억 원</b>경제적 이익</div>
  </div>
  <div class="colo">
    <div><span>담당</span>전략기획실 자본배분팀</div>
    <div><span>문서 번호</span>SD-BOD-2026-12-01</div>
    <div><span>수치 기준</span>2026년 11월 말, 2026년은 연간 추정치</div>
  </div>
</section>

</div>

<script>
(function () {
  /* ===== 데이터 블록 (덱을 다시 짤 때 여기만 바꿈) =====
     YEARS: 호라이즌 눈금자 연도. 인덱스 0 = 첫 해.
     SLOPE: 08장 기울기 차트. a = 2026 매출, b = 2031E 매출(조 원). acc = 성장 사업(주홍).
            a나 b가 0이면 그 끝은 점선(신규 편입 또는 매각). endLabel은 b 쪽 이름표를 대신함. */
  var YEARS = ['2026', '2027', '2028', '2029', '2030', '2031E'];
  var SLOPE = {
    left: '2026', right: '2031E',
    rows: [
      { name: '소재',      a: 6.2, b: 9.6, acc: true },
      { name: '물류',      a: 3.9, b: 4.8 },
      { name: '푸드',      a: 3.1, b: 3.6 },
      { name: '에너지',    a: 2.6, b: 3.4 },
      { name: '리빙',      a: 1.8, b: 0,   endLabel: '리빙 매각 완료' },
      { name: '헬스케어',  a: 0.8, b: 2.6, acc: true },
      { name: 'M&amp;A 편입', a: 0, b: 2.0, acc: true }
    ]
  };

  // 08 기울기 차트. 좌표식 x 2026 = XL, x 2031E = XR, y = Y0 − K × 매출
  // 라벨 충돌 규칙: 같은 쪽 라벨 중심 사이 최소 GAP. 위에서부터 겹치면 아래로 밀고,
  // 바닥(YMAX)을 넘으면 아래에서부터 위로 되밀며, 점에서 3 넘게 옮긴 라벨에는 꺾인 리더선을 그림.
  (function () {
    var svg = document.getElementById('slope-chart');
    if (!svg) return;
    var XL = 250, XR = 600, Y0 = 470, K = 44, GAP = 30, YMIN = 44, YMAX = 482;
    function y(v) { return Y0 - K * v; }
    function spread(items) {
      items.sort(function (p, q) { return p.py - q.py; });
      for (var i = 0; i < items.length; i++) items[i].ly = Math.max(items[i].py, i ? items[i - 1].ly + GAP : YMIN);
      for (var j = items.length - 1; j >= 0; j--) items[j].ly = Math.min(items[j].ly, j < items.length - 1 ? items[j + 1].ly - GAP : YMAX);
      return items;
    }
    var h = '<text class="sl-yr" x="' + XL + '" y="22" text-anchor="middle">' + SLOPE.left + '</text>' +
            '<text class="sl-yr" x="' + XR + '" y="22" text-anchor="middle">' + SLOPE.right + '</text>' +
            '<line x1="' + XL + '" y1="34" x2="' + XL + '" y2="' + Y0 + '" stroke="var(--dk-rule)"/>' +
            '<line x1="' + XR + '" y1="34" x2="' + XR + '" y2="' + Y0 + '" stroke="var(--dk-rule)"/>';
    var L = [], R = [];
    SLOPE.rows.forEach(function (r) {
      var col = r.acc ? 'var(--cin-dk)' : 'var(--dk-mute)', w = r.acc ? 3 : 2;
      var dash = (r.a === 0 || r.b === 0) ? ' stroke-dasharray="6 4"' : '';
      h += '<line x1="' + XL + '" y1="' + y(r.a) + '" x2="' + XR + '" y2="' + y(r.b) + '" stroke="' + col + '" stroke-width="' + w + '"' + dash + '/>';
      [[XL, r.a], [XR, r.b]].forEach(function (e) {
        var pt = r.acc ? 'var(--cin-dk)' : 'var(--on-dark)';
        h += e[1] === 0 ? '<circle cx="' + e[0] + '" cy="' + y(0) + '" r="5" fill="var(--ink)" stroke="' + col + '" stroke-width="1.5"/>'
                        : '<circle cx="' + e[0] + '" cy="' + y(e[1]) + '" r="' + (r.acc ? 5.5 : 4.5) + '" fill="' + pt + '"/>';
      });
      L.push({ r: r, py: y(r.a), v: r.a });
      R.push({ r: r, py: y(r.b), v: r.b });
    });
    function lab(items, side) {
      spread(items).forEach(function (it) {
        var r = it.r, cls = r.acc ? ' acc' : '';
        var px = side < 0 ? XL - 8 : XR + 8, kx = side < 0 ? XL - 20 : XR + 20, tx = side < 0 ? XL - 28 : XR + 28;
        if (Math.abs(it.ly - it.py) > 3)
          h += '<polyline points="' + px + ',' + it.py + ' ' + kx + ',' + it.ly + ' ' + (tx + (side < 0 ? 4 : -4)) + ',' + it.ly + '" fill="none" stroke="var(--dk-mute)" stroke-width="1"/>';
        var by = it.ly + 7;
        if (side > 0 && r.endLabel) { h += '<text class="sl-name" x="' + tx + '" y="' + by + '" style="fill:var(--dk-mute)">' + r.endLabel + '</text>'; return; }
        var v = '<tspan class="sl-val' + cls + '">' + (it.v === 0 ? '0' : it.v.toFixed(1)) + '</tspan>';
        var n = '<tspan class="sl-name' + cls + '">' + r.name + '</tspan>';
        h += '<text x="' + tx + '" y="' + by + '"' + (side < 0 ? ' text-anchor="end"' : '') + '>' + (side < 0 ? n + ' ' + v : v + ' ' + n) + '</text>';
      });
    }
    lab(L, -1); lab(R, 1);
    svg.innerHTML = h;
  })();
  function pct(i) { return (i / (YEARS.length - 1)) * 100; }
  // 호라이즌 눈금자 (바닥): data-from, data-to = 0~5 (2026~2031E)
  document.querySelectorAll('.ruler').forEach(function (r) {
    var a = +r.dataset.from, b = +r.dataset.to, h = '<span class="line"></span>';
    for (var i = 0; i < YEARS.length; i++) {
      h += '<span class="tk" style="left:' + pct(i) + '%"></span>';
      if (i < YEARS.length - 1) h += '<span class="tk half" style="left:' + pct(i + .5) + '%"></span>';
      var on = (i === a || i === b) ? ' on' : '';
      var lab = YEARS[i];
      if (i > 0 && i < YEARS.length - 1) lab = "'" + YEARS[i].slice(2);
      var fl = i === 0 ? ' first' : (i === YEARS.length - 1 ? ' last' : '');
      h += '<span class="yr' + on + fl + '" style="left:' + pct(i) + '%">' + lab + '</span>';
    }
    var cap = a === b ? '이 장의 시점 · ' + YEARS[a] : (r.dataset.ends ? '이 장의 비교 · ' + YEARS[a] + '와 ' + YEARS[b] : '이 장의 범위 · ' + YEARS[a] + '~' + YEARS[b]);
    h += '<span class="cap">' + cap + '</span>';
    if (a === b) h += '<span class="dot" style="left:' + pct(a) + '%"></span>';
    else if (r.dataset.ends) h += '<span class="dot" style="left:' + pct(a) + '%"></span><span class="dot" style="left:' + pct(b) + '%"></span>';
    else h += '<span class="seg" style="left:' + pct(a) + '%;width:' + (pct(b) - pct(a)) + '%"></span>';
    r.innerHTML = h;
  });
  // 호라이즌 눈금자 (표지): 연도 + 분기 눈금
  document.querySelectorAll('.bigrule').forEach(function (r) {
    var a = +r.dataset.from, b = +r.dataset.to, h = '<span class="line"></span>';
    var L = 3, R = 95;
    function x(i) { return L + (i / (YEARS.length - 1)) * (R - L); }
    for (var i = 0; i < YEARS.length; i++) {
      h += '<span class="tk" style="left:' + x(i) + '%"></span>';
      if (i < YEARS.length - 1) for (var q = 1; q < 4; q++) h += '<span class="tk q" style="left:' + x(i + q / 4) + '%"></span>';
      var e = i === b ? ' e' : '';
      var sm = i === 0 ? '<small>기준</small>' : (i === b ? '<small>목표</small>' : '');
      h += '<span class="yr' + e + '" style="left:' + x(i) + '%">' + YEARS[i] + sm + '</span>';
    }
    h += '<span class="seg" style="left:' + x(a) + '%;width:' + (x(b) - x(a)) + '%"></span>';
    h += '<span class="seg-lb" style="left:' + x(a) + '%">' + (r.dataset.label || '') + '</span>';
    h += '<span class="start" style="left:' + x(0) + '%"></span>';
    r.innerHTML = h;
  });

  // 내비게이션
  var slides = [].slice.call(document.querySelectorAll('.slide'));
  var cur = 0;
  function showSlide(i) {
    i = Math.max(0, Math.min(slides.length - 1, i | 0));
    slides.forEach(function (s, k) { s.classList.toggle('active', k === i); });
    cur = i;
  }
  window.showSlide = showSlide;
  document.addEventListener('keydown', function (e) {
    var t = e.target;
    if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    var k = e.key;
    if (k === 'ArrowRight' || k === ' ' || k === 'Spacebar' || k === 'PageDown') { e.preventDefault(); showSlide(cur + 1); }
    else if (k === 'ArrowLeft' || k === 'PageUp') { e.preventDefault(); showSlide(cur - 1); }
    else if (k === 'Home') { e.preventDefault(); showSlide(0); }
    else if (k === 'End') { e.preventDefault(); showSlide(slides.length - 1); }
  });
  var frame = document.querySelector('.sl-frame');
  frame.addEventListener('click', function (e) {
    if (e.target.closest('.sl-fs, a, button, input, select, textarea, [role="button"], [contenteditable]')) return;
    var r = frame.getBoundingClientRect();
    if (e.clientX - r.left > r.width / 2) showSlide(cur + 1); else showSlide(cur - 1);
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
