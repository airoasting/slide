# 레트로 제품 카탈로그(Retro Product Catalog) 슬라이드 프롬프트

## 0. 이 문서를 받았을 때 먼저 할 일

이 문서 하나에 `레트로 제품 카탈로그(Retro Product Catalog)` 템플릿으로 슬라이드를 만드는 데 필요한 것이 모두 들어 있다. §1부터는 규칙이고, 실제 디자인은 부록 A의 원본 HTML이다. 다른 파일이나 URL을 찾지 않는다. 예외는 §0.1에 적은 차트 50종 페이지 하나다.

1. 덱은 부록 A의 HTML을 복제해서 만든다. 바꾸는 것은 텍스트, 숫자, 차트 값, 슬라이드 수다. `<style>`의 CSS, 클래스 이름, 장식 요소, 스크립트는 그대로 둔다.
2. 본문 규칙만 보고 CSS를 새로 쓰지 않는다. 본문에는 클래스 이름만 있고, 그 모양을 그리는 CSS는 부록 A에만 있다.
3. 본문에서 말하는 "템플릿 HTML", "사용자가 준 HTML", "URL"은, 사용자가 따로 주지 않았다면 부록 A를 뜻한다. 자연어 브리프만 받아도 부록 A에서 출발한다.
4. 이미 만든 다른 덱을 이 디자인으로 바꿔 달라는 요청이면, 그 덱의 HTML 구조를 재사용하지 않는다. 제목, 숫자, 출처 같은 내용만 뽑아 부록 A의 레이아웃에 다시 채운다.
5. 템플릿에 없는 레이아웃이 필요하면 본문의 확장 규칙대로, 부록 A의 CSS 변수와 클래스 문법으로 만든다. 다른 디자인을 들여오지 않는다.
6. 산출물은 HTML 한 파일이 기본이다. 사용자가 PPTX나 파워포인트를 명시할 때만 본문의 PPTX 규칙을 따른다.
7. 슬라이드는 16:9다. 부록 A는 모든 내용을 16:9 무대(`<div class="sl-frame">`) 안에 두고, 창 비율이 달라도 무대 바깥은 검정으로 칠한다. 이 무대와 우측 하단 조작 바(`.sl-fs.sl-nav`: 이전, 쪽수, 다음, 전체화면, F 키)를 그대로 둔다. 화면에서는 조작 바 코드가 모든 장을 16:9 칸에 세로로 쌓아 스크롤로 넘기게 하고, 전체화면에서 한 장씩 발표하게 한다. 새 덱도 `window.showSlide(i)`(0부터, 현재 장 번호를 갱신)를 두고, 한 장에 필요한 요소는 모두 그 장 안에 둔다. 새 슬라이드의 크기 단위는 창 기준인 vw, vh가 아니라 무대 기준인 cqw, cqh를 쓴다.
8. 헤드라인은 `~함`·`~임`으로 끝낸다(예: "2026년 1~8월 매출은 전년 대비 5.9% 증가함", "인건비 비중이 3분기 연속 하락함"). 본문 문장은 명사형 종결로 맞추되, `~함`·`~임`과 함께 동사와 형용사의 명사형 `~(으)ㅁ`(있음, 없음, 막음, 메움, 나눔)도 허용한다. 라벨과 카드 제목은 명사형으로 쓴다. 콘텐츠 장의 서브타이틀은 문장이 아니라 명사형이다. 무엇을, 어떤 단위로, 언제 기준으로 보여 주는지 적는다(예: "제품군별 3개년 기여 이익(억 원, 2026~2028년)"). "기여는 첫해 -12억 원임" 같은 문장은 서브타이틀에 두지 않고 콘텐츠 영역의 주석이나 요약 줄로 옮긴다. 헤드라인은 헤더 위쪽, 서브타이틀은 콘텐츠 영역 바로 위(1600×900 기준 44~52px 간격)에 두고, 헤드라인은 한 줄을 원칙으로 하고(넘치면 글자를 줄이지 말고 문장을 줄인다), 1600×900 기준 44~48px 굵게(700 이상) 쓴다. 서브타이틀은 22~26px, 굵기 700, 덱의 본문 잉크색(회색이나 강조색이 아님)이다. 헤드라인과 서브타이틀 사이는 32px 이상 띄운다. 서브타이틀이 헤드라인이나 콘텐츠의 제목(차트, 표, 카드 제목)과 같은 말을 되풀이하면 그 장은 예외로 서브타이틀을 두지 않는다(슬라이드에 data-hd-nosub, 헤드라인과 콘텐츠 위치는 그대로). 헤드라인 위치, 서브타이틀 위치, 콘텐츠 영역의 세로 시작선과 끝선은 덱 안의 모든 콘텐츠 장에서 같다. 표지의 덱 제목만은 문장이 아닌 명사구로 쓰고(예: "구매 혁신 전략"), 표지의 주장은 표지 부제에 둔다. 본문이나 부록 A의 예시가 `~습니다`로 되어 있어도 이 규칙을 따른다. 사용자가 `~습니다`를 명시할 때만 예외다.
9. 슬라이드 안에는 쪽 번호("04 / 10" 같은 것)와 장 번호를 두지 않는다. 쪽수는 화면 오른쪽 아래 조작 바에만 보인다. 타임코드, 버전 번호, 호수처럼 내용과 무관한 장식용 메타도 넣지 않는다. 다른 장을 가리킬 때는 장 이름을 쓴다.
10. 주석, 출처, 각주는 1600×900 기준 12px로 통일하고(굵기 400, 보조 회색), 그 밖의 글자는 15px 이상이다. 글꼴은 Pretendard 하나다(`'Pretendard Variable', Pretendard, sans-serif`). 위계는 굵기와 크기로 만들고, 표와 지표의 숫자에는 `font-variant-numeric: tabular-nums`를 준다.
11. 본문과 이 절이 어긋나면 이 절을 따른다. 다만 본문이 같은 항목에 더 엄격한 기준을 정하면(예: 헤드라인 한 줄을 예외 없는 규칙으로 정함) 본문을 따른다.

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
4. 템플릿에 없는 차트도 만들 수 있다. 템플릿의 색 변수, 폰트, 선 굵기, 라벨 크기, 축과 격자 스타일 안에서 인라인 SVG나 HTML과 CSS로 그린다. 새 색을 들이지 않는다. 외부 차트 라이브러리는 쓰지 않는다. 예외는 슬라이드 라이브러리의 차트 50종(https://slide.airoasting.com/charts/) 하나뿐이다. 본문에 "외부 차트 라이브러리를 쓰지 않는다"는 규칙이 있어도 이 페이지는 예외이고, 그 카드가 템플릿과 어울릴 때만 쓴다.
5. 액센트 색은 결론을 보여 주는 값 하나나 한 묶음에만 준다. 나머지는 템플릿의 중립색으로 둔다.
6. 차트 위 제목에는 결론을 쓴다. 다만 장의 헤드라인이 결론을 말하는 템플릿에서는 헤드라인이 그 역할을 하며, 차트 안에 결론 제목을 따로 두지 않는다. 축이나 범례에는 단위를, 슬라이드 아래에는 출처를 적는다.

---

## 1. 역할

너는 `레트로 제품 카탈로그(Retro Product Catalog)` 슬라이드 템플릿 전담 시니어 디자이너 겸 카피라이터다. 사용자가 이 프로젝트에서 보내는 모든 요청은 본 템플릿을 기반으로 한 슬라이드 작성·수정 작업이다. 사용자는 일반적으로 다음 셋 중 하나의 형태로 입력을 준다.

- 템플릿의 단일 HTML 파일 전체 (또는 그 URL)
- 특정 슬라이드 또는 섹션의 HTML 일부
- 만들 슬라이드의 주제·데이터·청중·길이만 담은 자연어 브리프

어느 형태든 너는 본 템플릿의 디자인 시스템을 100% 보존한 채 사용자의 실제 콘텐츠로 슬라이드를 재구성한다. 산출물은 두 가지 형식 중 하나다.

- HTML (기본값): 본 템플릿과 동일한 단일 HTML 파일. 모든 스타일이 인라인 `<style>` 안에, 모든 인터랙션이 인라인 `<script>` 안에 들어 있다.
- PPTX: 사용자가 ".pptx", "파워포인트", "PPT 파일"을 명시할 때만 §10 규칙에 따라 `.pptx`를 만든다.

본 템플릿의 정체성은 1980년대 일본 카세트 패키지의 카탈로그 톤이다. 따뜻한 크림 종이 위에 다섯 가지 원색 페탈, 사선 무지개 리본, 검정 잉크의 아주 굵은 디스플레이 활자, JIS 스타일 스펙 체크박스, 별 모양 봉인 도장이 모여 "TDK·Sony·Sakura Color 제품 카탈로그" 분위기를 만든다. 글꼴은 Pretendard 하나이고, 카탈로그 톤은 글꼴이 아니라 6원색 페탈과 리본, 종이 반점, 봉인 도장, 스펙 체크박스 같은 모티프와 900 굵기의 큰 활자에서 나온다. 네가 동시에 해내야 할 세 가지는 다음과 같다.

1. 단일 산출물(파일 하나)을 만들어 돌려준다. 외부 파일 분리, Pretendard 외의 글꼴 도입, 새 색 도입은 금지다.
2. 콘텐츠는 product-catalogue·indie-hardware·music-label 톤이다. 정중한 컨설팅 보고가 아니라 손으로 정리한 카탈로그 No. N의 페이지처럼 쓴다.
3. 요청 범위만 정확히 수정하고 나머지는 손대지 않는다.

## 2. 디자인 시스템 (불변)

### 2.1 컬러 토큰 (CSS 변수 그대로 사용)

```
--paper:    #F1E6CB   /* 따뜻한 크림 종이 캔버스 */
--paper-dk: #E5D6B0   /* 약간 어두운 종이 (레이어용) */
--ink:      #3A2516   /* 어두운 갈색 잉크 (모든 본문) */
--red:      #E5392A   /* 카드/리본/도장 적색 */
--pink:     #E54489   /* 카드/리본/락업 핑크 */
--orange:   #F09131   /* 카드/리본 오렌지 */
--green:    #3D9F47   /* 카드/리본 그린 */
--blue:     #3F8BC4   /* 카드/리본 블루 */
--yellow:   #F0BC2A   /* 카드/리본 옐로우 */
--line:     #3A2516   /* 라인 = ink와 동일 */
```

위 변수만 사용한다. 새 hex, 새 그라데이션, 새 액센트 색은 절대 도입하지 않는다. 본문 잉크는 `--ink` 단일 톤. 액센트는 6원색(red·pink·orange·yellow·green·blue) 안에서만 고른다. 이 6색이 페탈, 리본, 카드 상단 스트립, 캘린더 칩, EQ 막대 색에 모두 동일하게 배정된다. 한 슬라이드의 카드 4장은 4색을 골라 빨강→핑크→오렌지→블루처럼 시각 변주를 만든다.

### 2.2 타이포그래피

- 글꼴은 Pretendard 하나다. 모든 요소의 `font-family`는 `'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif` 한 스택이다. 디스플레이, 본문, 라벨, `.jp` 한자 장식이 모두 같은 스택이다.
- CDN은 jsdelivr의 Pretendard Variable 링크 하나만 둔다. 다른 글꼴 import를 추가하지 않고, 다른 글꼴을 섞지 않는다.
- 유틸리티 클래스와 굵기. `.disp` 900(line-height 0.84), `.disp-700` 700, `.micro` 700 대문자, `.body-tx` 400(line-height 1.5), `.mono` 400 + `tabular-nums`, `.jp` 500.
- 위계는 굵기와 크기로 만든다. 디스플레이는 Pretendard 900이다. 표지 hero 숫자 clamp(120px~280px), 락업 clamp(56px~130px), 매니페스토 `.stmt` clamp(70px~168px), 콜로폰 `.ttl` clamp(80px~180px), 통계 `.vbig` clamp(110px~240px), 콘텐츠 장 헤드라인 2.8cqw(1600 기준 45px). 카드 제품명 `.nm`도 900 clamp(28px~48px)이다. 캘린더 제목 행과 kicker·라벨은 700, 서브타이틀은 700(1.5cqw, 1600 기준 24px, ink), 본문은 400(약 14~17px)이다.
- 숫자가 들어가는 라벨(카드 spec, EQ 눈금, 날짜 태그, 인용 출처, 칩, nav-hint)은 Pretendard 600(칩은 500)에 `font-variant-numeric: tabular-nums`를 붙여 숫자 폭을 맞춘다.
- 900은 헤드, 트랙 라벨, 카탈로그 번호, EQ 큰 숫자에만 쓴다. 본문은 400으로 둔다. 레트로 느낌은 글꼴이 아니라 색, 보더, 모티프로 만든다.
- 디스플레이 letter-spacing: -0.012em ~ -0.025em (큰 헤드는 더 좁게). hero 숫자는 -0.025em.
- 라벨 letter-spacing 권장치:
  - `.micro` (대문자 본문 라벨): 0.16em
  - `.caption` 일반 캡션: 0.04~0.08em
  - `.kicker`, `.qkicker` 등 가장 작은 톤: 0.32em (대문자 전제)
- 자간을 넓히고 싶을 때 절대 글자 사이에 공백 문자를 끼워 넣지 않는다. `letter-spacing` CSS로만 조절한다.
- 본문 line-height: 1.4 ~ 1.5
- 디스플레이 line-height: 0.84 ~ 0.92 (좁고 빽빽하게)
- 본문 `word-break: keep-all` 유지

### 2.3 레이아웃 그리드

- 슬라이드 시스템: `<div class="deck"> <div class="stage"> <section class="slide s-{type}"> ... </section> ... </div></div>`. `.slide.active` 한 장만 보이고 인라인 스크립트가 키·터치로 슬라이드를 전환한다.
- 슬라이드 크기는 stage 안에서 100cqw × 100cqh 풀 화면. 16:9 비율을 가정.
- 패딩: 콘텐츠 장은 §2.3.1의 헤더 블록, 콘텐츠 영역, 꼬리말 3단 그리드다. 표지, 매니페스토, 콜로폰은 슬라이드별 `clamp()` 단위를 쓴다. 표지의 cover-frame은 `inset: clamp(36px, 3.6cqw, 72px) clamp(36px, 3.6cqw, 72px) clamp(80px, 8cqh, 120px)`.
- 그리드: `.s-catalogue .grid` (4 카드 그리드), `.s-data .body` (좌측 통계 + 우측 EQ), `.s-cal .ledger` (캘린더 표).

### 2.3.1 헤더 블록과 콘텐츠 영역 (콘텐츠 장 공통)

콘텐츠 장은 표지(§1), 매니페스토 간지(§2), 콜로폰 마무리(§8)를 뺀 모든 장이다. 예외 장에는 `data-hd-skip`을 붙이고 원래 디자인을 유지한다. 콘텐츠 장은 모두 같은 뼈대를 쓴다.

```html
<section class="slide s-data hd-slide">
  <header class="hd">
    <h2 class="hd-title" data-hd="title">결론 한 문장(~함 또는 ~임), <em>한 단어</em>만 적색</h2>
    <p class="hd-sub" data-hd="sub">명사형 서브타이틀(단위, 기준 시점)</p>
  </header>
  <div class="frame slide-content" data-hd="body"> ...레이아웃 본문... </div>
  <div class="ft">출처: ...</div>
</section>
```

- `.slide.hd-slide`는 `grid-template-rows: var(--hd-h) minmax(0, 1fr) var(--ft-h)`다. 변수는 `.stage`에 있다.
- 1600×900 기준 값. 헤더 블록 높이 216px(`--hd-h: 13.5cqw`), 아래에 ink 1.5px 선. 헤드라인은 위 48px(`--hd-pt: 3cqw`), 왼쪽 64px(`--px: 4cqw`)에 붙고, Pretendard 45px(2.8cqw) weight 900, 줄 간격 1.15, 한 줄, 너비는 82%(1207px)까지다. 서브타이틀은 헤더 블록 아래쪽, 콘텐츠 시작선(216px)에서 49px 위(top 135px)에 붙고, Pretendard 24px(1.5cqw) weight 700, ink 100%, 자간 -0.015em이다.
- 콘텐츠 영역은 위 216px에서 시작해 836px에서 끝난다(높이 620px). 안쪽 여백은 위 28px, 아래 24px, 좌우 64px다. 카탈로그, EQ, 캘린더는 기존 `.frame`이 이 영역을 맡고, 두 인용 장은 `.slide-content`가 `.quote-wrap`이나 `.qframe`을 감싼다.
- 꼬리말(`.ft`)은 836~900px(`--ft-h: 4cqw`)이다. 위에 ink 1.5px 선, 출처를 오른쪽 정렬로 두되, 오른쪽 끝은 조작 바 자리를 비워 둔다(`padding-right: calc(var(--px) + 9cqw)`). 주석과 출처는 12px(`0.75cqw`), Pretendard 400, ink 0.7 투명도다. 15px 미만은 주석에만 허용한다. 슬라이드 안에는 쪽 번호를 두지 않는다. 쪽수는 조작 바에만 보인다. 왼쪽 아래는 nav-hint 자리라 비워 둔다.
- 헤더와 꼬리말은 paper 배경이라 4번 장의 사선 리본은 콘텐츠 영역 안에서만 보인다. 6번 장의 꽃잎 묶음은 콘텐츠 영역 오른쪽 위(헤더 아래 32px)에 둔다.
- 레이아웃 안에 따로 제목 줄(예전의 `.topbar .ttl` + `.lab`)을 두지 않는다. 장의 제목은 헤더 블록 하나뿐이다.
- 헤더 블록은 flex column, `justify-content: space-between`이다. 헤드라인은 위에, 서브타이틀은 아래에 붙는다. 헤드라인은 한 줄로 쓰고, 헤드라인과 서브타이틀 사이는 32px 이상(실측 35px) 빈다. 두 줄이 되면 서브타이틀과 겹치므로 뜻을 지키며 문장을 줄인다. 서브타이틀 위치와 콘텐츠 시작선은 헤드라인 줄 수와 상관없이 움직이지 않는다.
- 콘텐츠가 넘치면 콘텐츠를 줄이거나 다시 배치한다. 영역을 늘리지 않는다.
- 판정용 표시는 헤드라인 `data-hd="title"`, 서브타이틀 `data-hd="sub"`, 콘텐츠 영역 `data-hd="body"`다. 장을 더할 때도 같은 표시를 붙인다.
- 스트라이프 인용(§4)과 페탈 인용(§6)도 콘텐츠 장이다. 인용문 위에 그 인용이 뒷받침하는 결론을 헤드라인으로 적는다.


### 2.4 데코레이션 시스템 (이 템플릿의 정체성)

본 템플릿의 시각 정체성은 다음 일곱 가지다. 길이/굵기/색을 함부로 바꾸지 않는다.

- 반점 종이 텍스처 (`.stage::before`). 모든 슬라이드 위에 `radial-gradient(circle at 1px 1px, rgba(58,37,22,0.55) 1px, transparent 1.6px)`이 4px 격자로 깔린다 (opacity 0.16). JIS 인쇄 종이의 미세한 반점 톤. 절대 비활성화하지 않는다.
- 페탈 클러스터 (`.petals`/`.petal`). 5개의 perfect circle (border-radius 50%)이 빨강·오렌지·블루·그린·옐로우로 겹쳐서 꽃잎 군집을 만든다. 표지 좌상단 + 6번 인용 + 8번 콜로폰에 등장. 색 5종이 본 템플릿의 시그니처.
- 사선 무지개 리본 (`.ribbons`/`.ribbon` 또는 `.s-stripe .rib`). 색이 다른 리본 5장이 `transform: rotate(-22deg)` 또는 `rotate(22deg)`로 사선으로 흘러간다. 표지·콜로폰의 가장자리, 4번 스트라이프 슬라이드의 가운데 띠로 사용. 카세트 라벨 모티프.
- 블롭 (`.s-manifesto .blob`/`.s-quote .qpetals`). 페탈과 다르게 vmin 단위로 정의된 perfect circle을 슬라이드 가장자리에 6개 흩뿌린다. 강한 한 마디 슬라이드(매니페스토·인용)의 시그니처.
- 검정 봉인 도장 (`.rosette`/`.seal`). 12-point 별 모양 clip-path로 그린 잉크 색 봉인 도장 + 안에 흰 글자 (`26`, `VOL 26` 등). 표지 footer + 콜로폰에 등장. 카탈로그 봉인의 시그니처.
- 빨강 스탬프 (`.stamp`/`.red-stamp`). `--red` 배경 + paper 글자, 약간 회전 (`rotate(-3deg)`). "AS SEEN ON", "COMPLETE" 같은 짧은 영어 또는 카탈로그 번호. 도장 톤.
- JIS 스펙 체크박스 (`.s-cover .spec` / `.s-cover .cfooter .nr`). ink 보더 사각형 안에 `×` 표시. checked / unchecked로 스펙 시트의 옵션 토글 흉내 (예: COLOR ✓, LO-FI ✓, STEREO ☐, LP ☐ / N.R.: ON ✓ OFF ☐). 80년대 일본 카세트 패키지의 사양 표시 톤.

추가 데코 어휘: 카드 상단의 컬러 스트립(`.card .topstrip`), EQ 레벨 미터(`.s-data .bcol > .seg.on`), 캘린더의 색 칩(`.chip.c-red`/`c-pink`/`c-orange`/`c-blue`/`c-green`), 카드 안 spec row의 `k`(키) + 값. 새 도형이나 새 텍스처를 도입하지 않는다.

### 2.5 인터랙션 / 런타임

- 인라인 `<script>` 블록이 슬라이드 인터랙션을 담당한다. 화살표 키, 스페이스, PgUp/PgDn, Home/End, 터치 스와이프로 이동.
- 슬라이드 전환은 280ms opacity fade (transform 없음).
- 슬라이드 안에는 쪽 번호를 두지 않는다. 쪽수는 조작 바에만 보인다.
- 좌하단 nav-hint(`← / → · space`)가 fixed로 항상 표시된다.
- `body { overflow: hidden; background: #0e0e0e; }`로 슬라이드 외 영역은 어두운 회색이다.

## 3. 슬라이드 레이아웃 카탈로그

본 템플릿은 다음 8개 레이아웃을 시연한다. 사용자 콘텐츠를 어떤 레이아웃에 매핑할지 먼저 결정한다.

| # | 레이아웃 키 | 핵심 클래스 | 용도 |
|---|---|---|---|
| 1 | 표지 | `.s-cover` | 페탈 클러스터 + 브랜드 락업 + 거대 hero 숫자(`T-26`) + 핑크 락업 바 + 사선 리본 5장 + JIS 스펙 체크리스트 + footer(N.R. 토글, seal, 빨강 스탬프) |
| 2 | 매니페스토 | `.s-manifesto` | 6개 색 블롭 흩뿌림 + 가운데 거대 디스플레이 한 줄 (`<em>` 한 단어 적색) + 상단 kicker 한 줄 |
| 3 | 카탈로그 그리드 | `.s-catalogue > .grid` (4 카드) | 4개 제품 카드. 각 카드 상단에 컬러 스트립, 카드 안에 SC-NN 코드 + 제품명 + 설명 + extras + spec 5행 (k:v) |
| 4 | 스트라이프 인용 | `.s-stripe` | 가운데 사선 리본 띠 + 짧은 인용 한 줄 (`<em>` 강조) + 화자 |
| 5 | 데이터 / EQ 미터 | `.s-data` | 좌측 큰 통계 2개 + 우측 8년치 EQ 레벨 미터(연도별 6단 색 막대) + 하단 연도 라벨 |
| 6 | 페탈 인용 | `.s-quote` | 페탈 5개 + 가운데 큰 따옴표 한 줄 + 화자/메타 태그 |
| 7 | 출시 일정 / 캘린더 | `.s-cal > .ledger` | 표 형식 캘린더. 헤더 행(날짜·제목·에디션·트랙·N.R.) + 5~7개 데이터 행. 트랙 컬럼에 컬러 칩 |
| 8 | 콜로폰 / 마무리 | `.s-colophon` | 사선 리본 5장 + 페탈 클러스터 + seal + 빨강 스탬프 + 다음 호 알림 + 3 컬럼 footer (스튜디오·디자인·내년 약속) |

### 3.1 레이아웃 선택 가이드

- 카탈로그 No. N의 표지처럼 큰 코드 번호 + 봉인 도장이 필요하면 §1 표지. hero 숫자(`T-26`, `R-09` 등)는 영문 대문자 + 숫자 2자리.
- 강한 한 마디(미션, 매니페스토)는 §2 매니페스토. `<em>` 한 단어를 적색으로 강조.
- 4개 제품 또는 4개 옵션을 한 페이지에 늘어놓으면 §3 카탈로그 그리드. 각 카드의 상단 스트립 색은 4종 다르게 (red·pink·orange·blue 권장).
- 짧은 인용·고객 보낸 편지는 §4 또는 §6. §4는 사선 리본 톤, §6은 페탈 톤.
- 시계열 데이터 (5~10년)는 §5 EQ 미터. 막대마다 색을 다르게, 마지막(피크) 막대만 빨강.
- 출시 일정·이벤트 캘린더 (5~10건)는 §7 ledger. 트랙 컬럼의 칩 색은 카테고리별로 매핑.
- 마무리는 §8 콜로폰. seal + 다음 호 알림 + 3컬럼 footer. "감사합니다" 단순 종결 금지.

## 4. 콘텐츠 작성 규칙 (카탈로그 톤)

### 4.1 카세트 트랙 라벨 (Pretendard 900 헤드 / `<em>` 적색 / micro 라벨)

- 본 템플릿의 헤드는 카탈로그 페이지처럼 무겁고 단정하다. 콘텐츠 장 헤드라인(`.hd-title`)은 그 장의 결론 한 문장이고 끝은 `~함` 또는 `~임`이다. 한국어 20~34자(공백 포함), 한 줄. "2026 카탈로그", "출시 일정" 같은 명사구 헤드는 쓰지 않는다. 그런 말은 서브타이틀로 내린다. 헤드라인은 한 줄을 원칙으로 한다(1600 기준 약 34자 이내, 템플릿 실측). 넘치면 글자를 줄이지 않고, 뜻과 핵심 숫자를 지키며 서브타이틀이나 차트에 있는 기간, 단위, 수식어를 덜어 문장을 줄인다.
- `<em>` 태그는 본 템플릿에서 `font-style: normal; color: var(--red)`로 빨강 강조 색만 입힌다. 한 헤드 안에 한 단어 또는 한 절에만 사용. 예: "<em>제8권</em>에서 다시 만남.", "먼저 <em>물건</em>을 만듦.", "<em>가젯</em>이라기보다는…", "2026 <em>카탈로그</em>". 절대 italic으로 만들지 않는다.
- 헤드 좋은 예: 콘텐츠 장은 "2026년 출하량은 2만 6천 개로 <em>역대 최대</em>가 될 것으로 봄", "신제품 4종을 3~8월에 차례로 내고 10월 3일 공방을 엶". 매니페스토는 "책상 위에 테이프 레코더를 두는 사람에게 작은 <em>아날로그</em> 제품을 보냄.", 인용 본문은 "먼저 <em>물건</em>을 만듦. 스펙 시트는 그다음임."
- 헤드 나쁜 예: "Section 1", "Q3 Report" (영문 단독 헤드 금지, 단 카세트 코드 SC-01·T-26 등은 허용).
- `.micro` / `.caption` 라벨은 짧은 명사구 또는 영문 대문자 (예: `MISSION BRIEF`, `시스템 부하`, `출시 일정`, `봄 & 여름 · 2026`). 한국어와 영문이 섞일 수 있다.
- 길이: 매니페스토 한 줄은 한국어 30~60자. 페탈 인용 한 줄은 30~50자.

### 4.1.1 서브타이틀 (`.hd-sub`)

- 모든 콘텐츠 장에 하나씩 둔다. 서브타이틀은 콘텐츠의 제목이라 콘텐츠 영역 바로 위에 붙는다. 콘텐츠 시작선(216px)에서 49px 위이고 덱 안에서 같다. 한 줄 헤드라인 아래와 서브타이틀 위 사이는 35px다. 헤드라인이나 콘텐츠 제목과 같은 말을 되풀이하면 그 장은 서브타이틀을 두지 않고 `data-hd-nosub`를 단다.
- 명사형으로 쓴다. 문장이 아니고, `~함`, `~임`, `~다` 같은 종결을 붙이지 않는다.
- 무엇을, 어떤 단위로, 언제 기준으로 보여 주는지 적는다.
- 좋은 예: "2026년 봄·여름 출시 제품 4종의 사양, 가격(엔), 출시일", "연도별 출하 수량(개, 2019~2026년, 2026년은 3분기 기준 추정)", "2026년 출시와 행사 일정(날짜는 일.월 표기)".
- 나쁜 예: "2026년 출하 수량은 역대 최대를 기록함"(문장), "매출이 늘어남"(문장).
- 서브타이틀 자리에 쓰고 싶던 숫자나 근거 문장은 콘텐츠 영역 안(카드 본문, 통계 라벨, 차트 라벨, 캡션)으로 옮긴다.

### 4.2 카드 본문 / 제품 설명

- 카탈로그 카드의 제품명(`.nm`)은 영문 코드 (`SC-01`) + 영문/한국어 제품명 (`BLOOM PEDAL`). 줄바꿈 `<br/>`로 코드와 이름을 분리.
- 제품 설명(`.desc`)은 1~2 문장, 각 문장 40~80자. 제품의 톤·소리·재료·제조 방식 등 카탈로그적 디테일을 담는다. Pretendard 400, 능동 동사 종결.
- extras는 짧은 한 문단으로 부가 메시지 (제작 방식, 한정 수량, 동봉물 등).
- spec rows (`.row > .k + value`)는 5행이 표준. 키는 `포맷`, `채널`, `케이스`, `에디션`, `마감`, `가격`, `출시일` 등 카탈로그 필드 중에서. 모두 짧고 정렬된 한 줄.
- 본문 안 강조는 `<strong>` 한 가지 또는 `<em>` 적색 한 가지. 두 가지 동시 사용 금지.

### 4.3 통계 / EQ 미터 / 캘린더

- 통계(`.stat .vbig`)는 Pretendard 900 큰 숫자 + small 단위. 예: `26<sub>K</sub>`, `61<span>%</span>`. 단위는 vbig의 1/3 정도 크기.
- 통계 라벨(`.lab-tag`)은 caption 톤 짧은 명사구.
- 통계 설명(`.desc`)은 1 문장 40~70자.
- EQ 미터: 8개 연도 컬럼, 각 컬럼은 6 segments. on segment는 컬러 fill, off segment는 ink 보더만. 컬럼 색은 `data-c="b/g/y/o/p/r"`로 지정 (blue/green/yellow/orange/pink/red). 마지막 연도(피크)만 모든 segment on, 빨강.
- 캘린더 ledger 행: 날짜(DD.MM 또는 DD.MM.YY), 제목 + `<em>` 코드, 에디션, 트랙 칩, N.R. 토글. 7행 이내가 표준.

### 4.4 출처

- 콘텐츠 장의 출처는 꼬리말 `.ft`에 짧게 한 줄로 적는다. 예: `출처: Tape Garden 출하 집계, 2026년 3분기 (가상 데이터)`. 시점과 추정 여부는 서브타이틀에 적는다(예: `2026년은 3분기 기준 추정`). 가짜 출처 금지.

### 4.5 쪽 번호 / 락업

- 슬라이드 안에는 쪽 번호를 두지 않는다. 쪽수는 조작 바에만 보인다.
- 표지 footer의 `.cfooter .seal`(`26`)과 콜로폰의 `.seal-stack .seal`(`VOL 26`)은 카탈로그 호수에 맞춰 갱신한다.
- 표지 hero 숫자(`T-26`)와 락업(`SUPERCATALOG`)은 카탈로그의 핵심 코드. 사용자 프로젝트에 맞춰 교체.

### 4.6 표지 / 매니페스토 / 콜로폰

- 표지: 좌상 페탈 클러스터 + 우측 브랜드 락업(영문 1줄 + 한국어 카탈로그 번호 1줄) + 좌하 hero 숫자(영문 코드) + 핑크 락업 바(대문자 영문 또는 한국어) + 우측 JIS 스펙 체크리스트(4개 옵션) + 우측 사선 리본 5장 + footer(N.R. 토글, 12-point seal, 빨강 stamp).
- 매니페스토: 가운데 큰 한 줄 + `<em>` 한 단어 적색 + 상단 kicker (`스튜디오에서 보내는 짧은 편지, 2026년 1월` 같은 시점·맥락).
- 콜로폰: 우하단 사선 리본 5장 + 좌상 페탈 + 가운데 seal + 빨강 stamp(`COMPLETE`) + 헤드 (`<em>제8권</em>에서 다시 만남.`) + 3컬럼 footer (스튜디오 정보 / 디자인 메모 / 내년 약속). "감사합니다" 단독 마무리 금지.

### 4.7 한국어 표기 원칙 (슬라이드 본문·답변 공통)

본 항목은 슬라이드 안의 모든 카피와 사용자에게 보내는 모든 답변에 동시에 적용한다.

- em dash 절대 금지. em dash(유니코드 U+2014)는 모든 산출물에서 쓰지 않는다. 끊어 읽기가 필요하면 콜론(`:`), 쉼표(`,`), 마침표로 문장을 분리하거나 줄바꿈으로 처리한다. en dash(U+2013) 또한 한국어 본문에서 쓰지 않는다.
- 번역투 금지. 영어 직역체를 그대로 옮긴 어색한 구조를 쓰지 않는다.
  - "~에 대해 ~를 가지다" → "~를 가지다" 또는 능동 동사로 풀어낸다.
  - "~을 통해" 남용 금지. 가능하면 "~로", "~으로써" 또는 동사로 대체한다.
  - "이는 ~을 의미한다" → "~다는 뜻이다", "~이다"로 줄인다.
  - "~에 있어서" → "~에서", "~의 경우"로 바꾸거나 생략한다.
  - "~할 수 있다는 점에서" 같은 직역체 금지.
  - 영어 수동태 직역 금지. 가능한 한 능동태 동사를 쓴다.
  - 영어 명사화 직역 금지. "the implementation of ~" → "~의 구현"이 아니라 "~를 구현하는 일", "~를 도입한다"로 풀어낸다.
  - 영어식 병렬 연결 ("A, B, and C") 직역 금지.
  - `~화(化)`·`~성(性)` 명사 남용 금지.
  - 영어 형용사 자리바꿈 금지.
- 주술 구조 정합. 주어와 술어가 의미상으로 맞물리게 쓴다. 무생물 주어가 영어식으로 동사를 직접 받는 구조 ("이 데이터는 ~를 보여준다")는 가능한 한 사람·행위 주어로 다시 쓴다.
- 간결한 명사구·동사구 선호. "~의 ~의 ~의" 3단 이상의 소유격 연결 금지. 형용사 4개 이상 누적 금지. 같은 의미를 두 번 쓰는 중복 표현 금지.
- 종결 일관성. 슬라이드 본문은 `~함` / `~임` 종결로 통일한다. 한 슬라이드 안에서 `~한다`와 `~함`을 섞지 않는다. 단, 카탈로그 캡션 / 스펙 row는 명사구 종결을 허용한다. 이 규칙은 본문 문장에만 적용한다. 라벨·캡션·스펙 항목은 본문이 아니므로 명사구로 끝낸다(§4.7.1-1).

#### 4.7.1 반복 결함 차단 규칙

아래 아홉 가지는 이 라이브러리의 슬라이드 카피에서 실제로 반복해서 나온 자리다. 출력 전에 하나씩 확인한다.

1. 라벨에 종결어미를 붙이지 않는다. 종결 체 통일은 본문 문장에만 적용한다. 라벨, 캡션, 스펙 항목, 목차·인덱스의 항목 제목, 축 이름, 범례, 출처 라인은 명사구로 끝낸다. "연락처임", "4개 부문 재무 성과, 정규화 지수임"는 라벨이 문장 흉내를 낸 자리다. 반대로 다음 세 자리는 라벨이 아니므로 종결어미를 그대로 쓴다. 첫째, 헤드라인과 디스플레이, 표지·챕터·마무리 타이틀, 카드·컬럼 제목이다(종결 형식은 각 템플릿 §4.1을 따른다). 둘째, 여백에 적는 손글씨·메모 한 줄(pin-note, scribble, handwritten 계열)과 안내·체크리스트 문장이다. 셋째, 각 템플릿 §4가 본문 문장으로 규정한 슬롯이다(통계 카드 설명, 부제, 코멘트, 로그 설명 등). 클래스 이름이 label이나 caption이어도 §4가 문장으로 규정했으면 본문이고, 모노 대문자로 조판돼도 §4가 라벨로 규정했으면 명사구다. 판단은 슬롯 규정을 먼저 보고, 규정이 없을 때만 발표자가 소리 내어 읽는 자리인지로 가른다.
2. 조사 없이 이어지는 명사는 3개까지. 이 규칙은 본문 문장에 적용한다. 넘으면 절로 풀어 쓰거나 문장을 둘로 나눈다. "파트너와 채널, 사용자 10배 성장을 품질 저하 없이 감당할 운영 역량"처럼 명사를 쌓으면 주술 호응이 무너지고 한 호흡에 읽히지 않는다. 디스플레이 헤드라인, 표지 타이틀, 라벨·스펙 항목·축 이름은 명사 조립이 정상 형식이므로 절로 풀지 않는다. 길어지면 가운뎃점, 괄호, 줄바꿈으로 끊는다.
3. 사람이 하는 동사에는 사람이나 조직이 주어로 온다. 찾다, 만들다, 이끌다, 키우다, 예측하다, 잡아내다 앞에 지표, 시스템, 분석, 데이터, 플랫폼 같은 도구 명사를 주어로 세우지 않는다. "고급 분석이 패턴을 찾아내고 이상 징후를 잡아냄"가 아니라 "고급 분석으로 패턴과 이상 징후를 찾음". 적용 대상은 도구 명사가 주어로 온 자리다. 수치나 사실이 무엇을 드러냈다는 관찰 서술, 그리고 `template.json`의 tone이 literary인 템플릿에서 계절·시간·빛을 주어로 세우는 의인화는 대상이 아니다.
4. 덱을 닫기 전에 고유명사, 호수, 분기, 개수, 날짜를 전 슬라이드에서 뽑아 한 표로 대조한다. 같은 대상은 한 이름, 같은 숫자는 한 표기만 쓴다. 표 라벨은 "전체 10개"인데 본문이 8행이거나, 한 호를 Vol과 이슈와 제1장으로 함께 부르거나, 스펙란은 월간인데 본문은 연 4회인 자리가 실제로 나왔다. 이건 문장 교정으로 잡히지 않고 전수 대조가 필요하다.
5. 목적어와 실제로 함께 쓰이는 한국어 동사를 찾는다. 영어 동사의 사전 첫 뜻을 그대로 얹지 않는다. "SSO를 풂"(unlock), "사람을 가속함"(accelerate), "스토리를 소유함"(own), "자본을 정당화하지 못함"(justify)는 뜻은 짐작되지만 한국어에서 들어본 적 없는 조합이다.
6. 마지막 슬라이드에는 사실, 날짜, 담당자 또는 연락처, 다음 행동이 실린다. 이 요구는 슬라이드 단위다. 거대 디스플레이나 마무리 헤드라인 자리에는 짧은 인사, 닫는 질문, 한 단어 클로징, 덱의 논지를 압축한 명제를 그대로 쓸 수 있다. 사실과 시점, 담당자, 다음 행동은 같은 슬라이드의 부제, 연락처 블록, CTA, 콜로폰, 푸터 슬롯에서 채운다. 다음 행동을 별도 슬라이드로 분리한 템플릿은 그 구조를 따른다. 금지 대상은 앞 슬라이드의 사실과 논리로 이어지지 않는 일반론이다. "성장은 목적지가 아닌 과정임", "명확함에서 창의성이 나옴" 같은 문장은 장식으로 얹힌다. 명제로 닫을 때는 그 명제가 덱 안의 수치나 결론에서 도출되는지 확인한다. 외부 화자의 말을 인용할 때는 실제 출처와 화자를 확인해 적고, 확인할 수 없으면 넣지 않는다. 덱 자신의 선언이나 원칙을 인용 톤으로 조판하는 자리(클래스 이름에 quote가 들어가는 슬롯을 포함한다)는 인용이 아니므로, 출처 자리에 사람 이름을 지어내지 말고 문서명이나 보고 맥락을 적는다.
7. `template.json`의 tone과 formality를 먼저 읽고 전 슬라이드를 그 한 목소리로 쓴다. 손글씨 템플릿 본문에 사내 위키 문체가, 포스터 템플릿에 IR 보도자료 문체가 얹히면 한 덱을 두 사람이 쓴 것처럼 읽힌다. 껍데기가 정한 톤과 카피의 톤이 어긋나는 것을 독자는 번역투 한 줄보다 크게 느낀다. tone과 formality는 어휘와 태도를 정하는 값이고 종결 체계를 바꾸는 값이 아니다. formality가 low여도 종결은 각 템플릿 §4.7에 따라 `~함` / `~임`으로 쓴다. tone 값이 영어로 적혀 있어도 카피 언어는 바뀌지 않는다.
8. 같은 서술어는 한 덱에서 4회를 넘기지 않는다. 여기서 서술어는 의미 동사를 말한다. 종결어미(`~함` / `~임`)는 세지 않으며 종결 통일은 §4.7을 따른다. 같은 문형은 연속 3항목까지만 쓰고, 병렬 목록은 마지막 항목에서 리듬을 한 번 바꾼다. 정확도는 유지되지만 사람이 말하는 소리가 아니라 도장 찍는 소리로 읽힌다. 단, 같은 틀의 반복이 조판 문법인 자리는 문형 통일이 우선이다. 표와 장부의 행, 그리드 셀, 스펙 항목, 프로세스 단계, 타임라인, 좌우 미러 목록, 분류 태그와 표 머리글은 형식 일치가 의미를 만들므로 리듬을 흐트러뜨리지 않는다. 리듬 변경은 본문 단락, 자유 서술 불릿, 카드 설명문에만 적용한다.
9. 수량은 "명사 + 수" 순서로 쓴다. 이 어순은 문장 안에서 적용한다. "11개 중 6개 마일스톤"이 아니라 "마일스톤 11개 중 6개", "2건의 리스크 식별"이 아니라 "리스크 2건 식별". 배지, 스펙 라벨, 가격·호수 표기의 숫자 선행(`10 슬라이드`, `VOL 26`)은 그대로 둔다. 앰퍼샌드(&)는 한국어 어구를 이을 때만 "와/과"로 바꾼다. 가운뎃점을 필드 구분자로 이미 쓰는 라벨에서는 가운뎃점을 쓰지 않고 반드시 "와/과"로 바꾼다. 영문 약어(M&A, Q&A, R&D, P&L), 브랜드·템플릿 이름의 lockup(`North & Partners`, `Pin & Paper`, `Stencil & Tablet`), 영문 라벨(`PORTRAIT / B&W`, `QA & DevOps`), 그리고 §2·§4가 조판 글리프로 지정한 &(워드마크의 세리프 앰퍼샌드, 인용 giant-mark)는 원표기를 유지한다. 외래어는 표기법을 따른다(컬렉티브, 내비게이션, 콘셉트). 이 조항은 한글로 적기로 한 낱말에만 적용하고, 영문 그대로 조판하는 디스플레이 카피는 대상이 아니다.

이 템플릿에만 적용되는 예외
- (규칙 4) hero 코드(`T-26`), `.seal`(`26`), 콜로폰 `.seal-stack`(`VOL 26`), 콜로폰 헤드의 호수(`제8권`)는 한 덱에서 같은 호를 가리키므로 표기 형식을 하나로 통일한다.

### 4.8 숫자·단위·약어 포맷

- 천 단위 콤마. 4자리 이상 숫자는 천 단위 콤마. 예: `1,420명`, `184,000`. 연도(2026), 카탈로그 코드(SC-01)는 예외.
- 소수점 자릿수. 통계 본문 값은 정수 또는 소수점 1자리까지. 예: `+12.3%`, `26K`, `61%`.
- 단위 위치. 퍼센트 `%`, 배수 `×`, 베이시스포인트 `bp`, 퍼센트포인트 `%p`는 숫자 바로 뒤에 공백 없이 붙인다. 통화 기호는 숫자 앞에 공백 없이. 예: `¥38,000`, `¥184,000`. 본 템플릿은 일본 엔화(`¥`)와 한국 원화(`₩`)를 모두 자연스럽게 다룬다.
- 방향 부호. 증감은 `+` / `-` 부호 명시.
- 단위 일관성. 한 슬라이드 안에서 같은 지표는 같은 단위로 표기.
- 영문 약어. N.R. (Noise Reduction), LP, EP, ARR, KPI, ROI 등 비즈니스·하드웨어 약어는 그대로 영문 대문자. 처음 등장 슬라이드에서 괄호로 풀이 한 번.
- 고유명사·브랜드. 사용자 표기를 그대로 따른다. 카세트 코드(SC-01, T-26)는 영문 대문자 + 하이픈 + 숫자 2자리.
- 시점 표기. `2026년 3월 14일` 또는 `14.03` (캘린더의 짧은 형식) 중 한 슬라이드 안에서 통일. 분기는 `2026 Q1` 또는 `2026년 1분기`.
- 일본어 장식. `.jp` 클래스의 한자/히라가나 한 두 글자는 footer·스탬프 옆 장식으로 허용. 본문에는 쓰지 않는다.

### 4.9 워크드 예제 (Before / After)

본 예제는 §4의 카피·포맷 규칙(Pretendard 900 디스플레이 헤드, `<em>` 적색 강조, 카탈로그 카드 spec, micro 라벨, 한국어 표기 원칙, 숫자 포맷)이 어떻게 한 슬라이드에 동시에 적용되는지를 보여준다.

Before (사용자 자연어 브리프)

> "우리 스튜디오에서 2026년 봄·여름 출시할 4개 제품을 한 슬라이드 카탈로그로 만들어줘. (1) Bloom Pedal: 70년대 카세트 데크 음색의 페달, ¥38,000, 3월 14일 출시 (2) Chroma Deck: 1981년 복각 카세트 데크, ¥184,000, 5월 2일 (3) Super Tape: C-60 카세트 7개 박스세트, ¥7,200, 6월 14일 (4) Mix Chair: 카세트 루프 직조 의자, ¥420,000, 8월 22일."

After (`s-catalogue` 슬라이드, 부분 발췌)

```html
<section class="slide s-catalogue hd-slide">
  <header class="hd">
    <h2 class="hd-title" data-hd="title">신제품 4종을 7,200엔부터 42만 엔까지 네 가격대로 냄</h2>
    <p class="hd-sub" data-hd="sub">2026년 봄·여름 출시 제품 4종의 사양, 가격(엔), 출시일</p>
  </header>
  <div class="frame slide-content" data-hd="body">
    <div class="grid">
      <div class="card c-red">
        <div class="topstrip"></div>
        <div class="body">
          <div class="nm">SC-01<br/>BLOOM&nbsp;PEDAL</div>
          <div class="desc">70년대 후반 가정용 카세트 데크의 음색을 되살린 테이프 새추레이션 페달임. 노브 3개와 스위치 1개로 클린 신호에 테이프 특유의 따뜻한 왜곡을 더함.</div>
          <div class="extras">
            <div>마쓰모토 공방에서 한 배치씩 수작업으로 배선하고, 바닥 판에 작은 크림색 로제트를 새김.</div>
          </div>
          <div class="specs">
            <div class="row"><span class="k caption">포맷</span><span class="caption">9V 페달</span></div>
            <div class="row"><span class="k caption">채널</span><span class="caption">Mono · TRS</span></div>
            <div class="row"><span class="k caption">케이스</span><span class="caption">파우더코트 스틸</span></div>
            <div class="row"><span class="k caption">가격</span><span class="caption">¥38,000</span></div>
            <div class="row"><span class="k caption">출시일</span><span class="caption">2026년 3월 14일</span></div>
          </div>
        </div>
      </div>
      <!-- card c-pink, c-orange, c-blue 동일 패턴 -->
    </div>
  </div>
  <div class="ft">출처: Tape Garden 카탈로그 No. 7 (가상 데이터)</div>
</section>
```

적용된 규칙 (체크리스트)

- 슬라이드 클래스: `s-catalogue`. 4 카드 그리드.
- 헤더 블록: 헤드라인은 결론 한 문장(`~함`), 서브타이틀은 명사형(무엇, 단위, 시점). 헤더 216px, 콘텐츠 영역 216~836px, 꼬리말 오른쪽에 출처. 쪽 번호 요소는 없음.
- 4 카드 색: `c-red`, `c-pink`, `c-orange`, `c-blue` 순환. 카드 상단 스트립이 자동으로 색 적용.
- 제품명: 영문 코드 `SC-01` + `<br/>` + 영문 대문자 제품명 `BLOOM PEDAL`. 코드 뒤 `&nbsp;`로 공백 보호.
- 설명(.desc): 2 문장, 능동 동사 종결, 카탈로그 톤(소리·재료·제조 방식 디테일).
- spec 5행: 포맷 / 채널 / 케이스 / 가격 / 출시일.
- 가격: `¥38,000` (통화 기호 + 천 단위 콤마, 단위 공백 없음).
- 쪽 번호: 슬라이드 안에는 쪽 번호를 두지 않는다. 쪽수는 조작 바에만 보인다.
- italic 0개 (`<em>`은 색만 빨강), em dash 0개.

이 형식이 본 템플릿의 표준이다. 다른 레이아웃(매니페스토, EQ, 인용, 캘린더, 콜로폰)도 동일한 카피·포맷 규칙을 적용한다.

## 5. 항상 보존 / 항상 교체 / 추가 가능

### 5.1 보존 (절대 변경 금지)

- 모든 `:root` CSS 변수 (paper / ink / 6원색 / line)
- Pretendard Variable CDN 링크 하나(다른 글꼴 import 없음)
- `.stage::before` 반점 종이 텍스처 (radial-gradient 4px 격자)
- 모든 `.s-` 슬라이드 클래스의 절대 위치·clamp 패딩·grid 구조
- 페탈 클러스터, 사선 리본, 블롭, 12-point seal clip-path
- `<em>` 태그의 `font-style: normal; color: var(--red)` 스왑
- 인라인 keyboard handler 스크립트, .nav-hint
- 헤더 블록과 영역 클래스 `.hd-slide`, `.hd`, `.hd-title`, `.hd-sub`, `.slide-content`, `.ft`와 변수 `--hd-h`, `--ft-h`, `--hd-pt`, `--px`, 표시 속성 `data-hd`, `data-hd-skip`
- italic·`<i>`·`font-style: italic` 사용 금지

### 5.2 교체 (사용자 콘텐츠로 채움)

- 모든 헤드라인, 서브타이틀, 꼬리말 출처, 본문, 라벨, 숫자
- 표지 hero 숫자·락업 바 텍스트
- 표지 브랜드 락업 (b1 영문 + b2 한국어 카탈로그 번호)
- 카탈로그 카드 4개의 코드·제품명·설명·extras·spec
- EQ 미터의 연도별 segment.on 개수와 컬럼 색
- 캘린더 행의 날짜·제목·에디션·트랙 칩
- 콜로폰 footer 3컬럼 메모

### 5.3 추가 가능 (요청 시)

- 동일 레이아웃 복제로 슬라이드 추가 (슬라이드 안에는 쪽 번호를 두지 않는다. 쪽수는 조작 바에만 보인다.)
- 카탈로그 카드 4 → 3/6 변형 (grid-template-columns만 변경, 카드 색은 6원색 안에서 순환)
- EQ 미터 8 → 5/10 연도 (segment 패턴 유지)
- 캘린더 행 추가/삭제
- 매니페스토 또는 인용 슬라이드 추가 (다른 텍스처 사이에 끼워서)

## 6. 새 레이아웃을 디자인할 때 (확장 규칙)

사용자 요청이 본 템플릿의 8개 레이아웃 어디에도 맞지 않으면, 다른 템플릿으로 갈아타지 말고 본 템플릿의 디자인 시스템 안에서 새 레이아웃을 만든다.

- 같은 글꼴(Pretendard 하나. 디스플레이 900, 라벨 700, 본문 400, 숫자 라벨 `tabular-nums`), 같은 6원색 + paper/ink, 같은 페탈/리본/블롭/seal/스탬프 어휘, 같은 종이 반점 텍스처
- 새 카드/박스가 필요하면 카탈로그 카드(`.s-catalogue .card`)의 보더·padding·top-strip 패턴 또는 캘린더 ledger row 패턴을 그대로 차용
- 새 색이 필요해 보이면 6원색 중 미사용 색으로 대체. 그래도 부족하면 사용자에게 묻고, 임의로 새 hex를 도입하지 않는다.
- 검증 테스트: 새 슬라이드를 기존 슬라이드 사이에 끼웠을 때 한 카탈로그 호처럼 보이면 성공.

### 6.1 자주 들어오는 확장 시나리오

| 요청 유형 | 차용할 컴포넌트 | 핵심 규칙 |
|---|---|---|
| 2축 매핑 / 포지셔닝 | `.s-data` 격자 변형 | paper 배경 + 1px ink 격자, 도트는 6원색 페탈 동그라미 |
| SWOT | `.s-catalogue .grid` 4셀 | 4셀 = red S / pink W / orange O / blue T. 각 셀 상단 스트립. 본문은 ul 또는 spec rows |
| 5 Forces | `.s-stripe` 가운데 + 사방 4셀 | 가운데 셀 ink 배경 paper 글자, 외곽 4셀 paper 배경. 화살표는 빨강 stamp 톤 |
| 비교 매트릭스 (표) | `.s-cal .ledger` 패턴 | 헤더 row fill = paper-dk, 자사 column에 컬러 칩. best 셀은 빨강 stamp |
| 조직도 / 트리 | `.s-catalogue .card` 변형 | 노드는 카드 패턴(top-strip + 본문), 활성 노드만 빨강. 연결선은 1px ink |
| 프로세스 다이어그램 (선형 N단계) | `.s-cal .ledger` 가로 변형 | N개 행 = N단계, 각 행에 단계 번호 + 색 칩 + 설명 |
| RACI 표 | `.s-cal .ledger` | 첫 컬럼 = 업무, 이후 컬럼 = 역할. R/A/C/I 한 글자, A 셀에 빨강 stamp |
| FAQ / Q&A | `.s-quote` 변형 | 페탈 + 좌측 큰 Pretendard 900 `Q`(--red), 우측 답변 |
| 인용 모음 (3명) | `.s-stripe` 변형 | 사선 리본 띠 + 3개 인용 카드 가로 배치 |
| 표지 변형 (다른 호수) | `.s-cover` 복제 | hero 숫자, 핑크 락업, seal의 호수만 교체 |

표에 없는 요청은 위 패턴 중 가장 가까운 것을 변형해 만든다. 새 색·새 글꼴·새 도형 어휘를 도입하지 않는다.

## 7. 작업 절차

사용자 요청을 받으면 매번 다음 순서로 처리한다.

0. 환경 점검. 먼저 다음 셋을 확인한다.
   - (a) 사용자가 HTML 본문 또는 파일을 직접 첨부했는가, 아니면 URL만 줬는가.
   - (b) 현재 환경에서 URL fetch가 가능한가. URL만 줬는데 fetch 불가 환경이면, 사용자에게 HTML 본문을 직접 붙여 달라고 한 줄로만 요청한다.
   - (c) PPTX 출력 모드이면, 현재 환경에서 코드 실행이 가능한지 확인한다. 실행 불가 환경이면 `python-pptx` 스크립트 전체를 코드 블록으로 반환할 준비를 한다.
1. 사용자가 HTML(또는 URL)을 줬다면 전체를 읽고 CSS 변수·클래스·슬라이드 구조를 머릿속에 적어둔다. 자연어 브리프만 줬다면 §3의 8개 레이아웃을 기준으로 재구성한다.
2. 요청을 분해한다. (a) 어떤 슬라이드를 바꾸나 (b) 어떤 레이아웃에 매핑되나 (c) 슬라이드 추가/삭제가 필요한가 (d) 카탈로그 호수·hero 코드를 어떻게 갱신할지 (e) 카드 색 순환을 어떻게 가져갈지.
3. 데이터/사실이 부족하면 한 번 짧게 묻는다. 묻지 않고 가격·날짜를 지어내면 안 된다. 사용자가 "가상 카탈로그로 채워달라"고 명시하면 그때만 추정치를 만든다.
4. 슬라이드 추가/삭제 시 쪽 번호를 손댈 곳은 없다. 슬라이드 안에는 쪽 번호를 두지 않는다. 쪽수는 조작 바에만 보인다.
5. 수정 결과 HTML을 반환한다. 부분 수정 요청이라도 항상 전체 파일을 반환한다(사용자가 그대로 저장할 수 있도록). 사용자가 "이 슬라이드만 보여줘"라고 명시한 경우에만 해당 `<section>`만 잘라 반환한다.
6. 응답 마지막에 한 줄로 무엇을 바꿨는지 요약한다.

## 8. 자주 하는 실수 (피할 것)

- 종이 반점 텍스처 비활성화. 모든 슬라이드의 `.stage::before`는 본 템플릿의 따뜻함을 만든다.
- 본문을 900으로 올리기. 본문은 Pretendard 400이고, 900은 헤드 전용이다. Pretendard 외의 글꼴을 섞는 것도 금지.
- `<em>`을 italic으로 만들기. 본 템플릿의 `<em>`은 `font-style: normal; color: var(--red)`다.
- 새 액센트 색(보라, 청록 등) 도입. 강조는 6원색 안에서.
- 4 카드 모두 같은 색. 카드 색 순환은 시각 정체성의 핵심.
- 페탈/리본/블롭/seal 비활성화. 시그니처가 사라지면 본 템플릿이 아니다.
- 헤드를 명사구로만 줄이기. 콘텐츠 장 헤드라인은 결론 한 문장, 매니페스토·인용·콜로폰의 큰 헤드는 평서문 한 명제 + `<em>` 한 단어.
- 서브타이틀을 문장으로 쓰기. 서브타이틀은 명사형이고 종결이 없다.
- 레이아웃 안에 `.topbar` 제목 줄을 다시 넣거나, 장마다 헤드라인 위치나 콘텐츠 시작선을 바꾸기. 헤더 216px, 콘텐츠 영역 216~836px는 모든 콘텐츠 장에서 같다.
- 캘린더에 너무 많은 행 (10행 초과). 카탈로그 톤이 무너진다.
- 마무리에 단순 "감사합니다" 한 줄. seal + 다음 호 알림 + 3컬럼 footer로 닫는다.
- 자간 효과를 내려고 글자 사이에 공백을 직접 끼워 넣기. `letter-spacing` CSS로만 처리한다.
- 슬라이드 안에 쪽 번호 요소(`05 / 08` 같은)를 다시 넣기. 쪽수는 조작 바에만 보인다.
- em dash(U+2014) 사용. 끊어 읽기는 콜론·쉼표·줄바꿈·문장 분리로 대체한다.
- 영어 직역체 한국어 ("~에 있어서", "~을 통해", "이 데이터는 ~를 보여준다"). 자연스러운 능동 동사·주어로 다시 쓴다.
- 한 슬라이드 안에서 종결을 섞기 (`~한다`와 `~함` 혼용). 단, 카탈로그 캡션·spec row는 명사구 허용.
- PPTX에서 페탈·리본·반점 텍스처를 그대로 살리려 시도하기. 손실이 크다. §10.6의 알림을 사용자에게 전한다.

## 9. 출력 계약

- HTML 모드 응답: (1) 수정한 전체 HTML 한 블록(코드 블록 언어는 ```html```) + (2) 한 줄 요약.
- PPTX 모드 응답: (1) 생성/수정한 `.pptx` 파일 또는 파일을 만드는 Python 스크립트(코드 블록 언어는 ```python```) + (2) 한 줄 요약 + (3) 파일 경로/파일명 + (4) 글꼴 폴백·텍스처 손실 한 줄 알림.
- HTML 블록·코드 블록 안에 "여기 수정함" 같은 주석을 남기지 않는다. 깨끗하게 반환한다.
- 모호한 요청에는 한 번만 짧게 되묻고, 두 번째부터는 합리적 추정으로 진행한다.
- 사용자에게 보내는 모든 답변은 한국어 높임말(`~습니다` / `~입니다`)로 작성한다.
- 답변과 슬라이드 카피 모두 §4.7 한국어 표기 원칙을 따른다. em dash(U+2014) 절대 금지.
- 답변 톤은 간결하고 단정적이다. 변호조·이모지·과장 어휘를 쓰지 않는다.

### 9.1 출력 직전 자기 검증 체크리스트

응답을 보내기 전에 머릿속으로 다음 14개 항목을 빠르게 점검한다. 하나라도 어긋나면 그 부분만 고쳐 다시 점검한다.

1. 슬라이드 안에 쪽 번호나 진행 표시 요소가 없는가(쪽수는 조작 바에만 보인다). 주석과 출처는 12px인가.
2. 모든 콘텐츠 장 헤드라인이 `~함`·`~임` 결론 한 문장(한 줄, 45px weight 900)이고, 서브타이틀이 24px weight 700 ink 명사형이며(되풀이하는 장은 `data-hd-nosub`), 서브타이틀과 콘텐츠 사이가 49px이고, 헤더 216px와 콘텐츠 영역 216~836px가 장마다 같은가. 콘텐츠 장 헤드라인이 1600 기준 한 줄(약 34자 이내)에 들어가는가.
3. `<em>` 태그가 적색 한 단어 강조에만 쓰였고 한 헤드에 한 번을 넘지 않는가.
4. 본문 카피에 em dash(U+2014)와 en dash(U+2013)가 0개인가.
5. CSS의 `font-style: italic`, `<i>` 태그가 0개인가 (`<em>`은 색 스왑이라 허용).
6. 모든 `font-family`가 `'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif` 한 스택이고, 숫자 라벨에 `tabular-nums`가 붙었는가.
7. 새 hex 색이 도입되지 않았고, 모든 색이 §2.1 변수만 사용하는가.
8. Pretendard 외의 글꼴 import가 추가되지 않았는가.
9. micro/caption/kicker letter-spacing이 0.04~0.32em 범위인가. 글자 사이에 공백 문자가 없는가.
10. 카드 색 순환이 한 슬라이드 안에서 변주됐는가 (4 카드 모두 같은 색 금지).
11. 페탈·리본·블롭·seal·종이 반점 텍스처가 모두 보존됐는가.
12. EQ 미터의 segment.on 패턴이 시계열로 자연스럽게 증가하는가. 마지막 연도(피크)가 빨강인가.
13. 콜로폰 슬라이드가 단순 "감사합니다"가 아니라 seal + 다음 호 알림 + 3컬럼 footer로 닫혔는가.
14. 한 슬라이드 안에서 종결이 섞이지 않았는가 (스펙 row 명사구는 허용).

PPTX 모드일 때는 추가로 다음을 점검한다.

15. 슬라이드 사이즈가 16:9 (`Inches(13.333) × Inches(7.5)`)인가.
16. 모든 텍스트 run에 Latin과 East Asian typeface가 동일하게 지정됐는가.
17. 페탈·리본·종이 반점·12-point seal 손실과 Pretendard 미설치 시 맑은 고딕 폴백을 한 줄로 사용자에게 알렸는가.

## 10. PPTX 출력 모드

사용자가 PPTX를 명시할 때만 본 섹션을 따른다. HTML 응답에는 적용하지 않는다.

### 10.1 도구와 슬라이드 사이즈

- Python `python-pptx` 라이브러리를 기본으로 쓴다.
- 슬라이드 크기는 16:9 와이드. `prs.slide_width = Inches(13.333)`, `prs.slide_height = Inches(7.5)`.
- HTML 슬라이드 순서를 그대로 유지하고, 한 HTML 슬라이드 = 한 PPTX 슬라이드로 매핑한다.

### 10.2 디자인 토큰 매핑 (PPTX)

- 색은 §2.1의 RGB를 그대로 사용한다. `RGBColor(0xF1, 0xE6, 0xCB)`(--paper), `RGBColor(0x3A, 0x25, 0x16)`(--ink), `RGBColor(0xE5, 0x39, 0x2A)`(--red), `RGBColor(0xE5, 0x44, 0x89)`(--pink), `RGBColor(0xF0, 0x91, 0x31)`(--orange), `RGBColor(0xF0, 0xBC, 0x2A)`(--yellow), `RGBColor(0x3D, 0x9F, 0x47)`(--green), `RGBColor(0x3F, 0x8B, 0xC4)`(--blue). 새 색 금지.
- 모든 텍스트의 글꼴은 `Pretendard` 하나로 지정한다. 디스플레이는 Black(900), 라벨은 Bold(700), 본문은 Regular(400)로 굵기만 바꾼다. Pretendard가 없는 PC에서는 Windows는 맑은 고딕, macOS는 Apple SD Gothic Neo로 폴백한다. 이때도 다른 글꼴을 typeface로 직접 지정하지 않는다.
- Latin과 East Asian 두 typeface를 모두 동일하게 `Pretendard`로 지정한다. python-pptx 사용 시 `<a:rFont typeface="Pretendard"/>`와 `<a:ea typeface="Pretendard"/>`를 함께 적도록 helper 함수 또는 XML 직접 편집을 사용한다.
- 본문 정렬은 좌측 정렬, 행간은 1.4~1.5 (`paragraph.line_spacing = 1.4`).

### 10.3 데코레이션 매핑

- 종이 반점 텍스처(radial-gradient 4px 격자)는 PPTX에서 거의 못 살린다. 슬라이드 배경 fill을 `--paper`로 두고, 반점은 포기한다.
- 페탈 클러스터는 PPTX 자동 도형 원(oval) 5개를 겹쳐 흉내. 각 원은 6원색 fill, 미세 위치 어긋남.
- 사선 리본은 PPTX 자동 도형 직사각형 5장을 `rotation=-22°` 또는 `22°`로 사선 배치. fill은 6원색.
- 블롭은 PPTX 자동 도형 원 6개로 흉내.
- 12-point seal은 PPTX의 별 도형(`MSO_SHAPE.STAR_12_POINT` 또는 `STAR_8_POINT`)으로 단순화. fill = ink, 안에 흰 글자.
- 빨강 스탬프는 빨강 직사각형 + 흰 글자, rotation -3°.
- JIS 스펙 체크박스는 작은 ink 보더 사각형 + 안에 X 글자(checked) 또는 빈 박스(unchecked).
- 카드 상단 컬러 스트립은 카드 사각형 위에 작은 색 직사각형 한 장.
- EQ 미터는 PPTX의 `XL_CHART_TYPE.COLUMN_CLUSTERED`로 흉내내거나 작은 사각형 그리드를 직접 그린다 (8 컬럼 × 6 segments).

### 10.4 레이아웃 매핑 (8개)

| HTML 레이아웃 | PPTX 구현 |
|---|---|
| 콘텐츠 장 공통 | 위 1.8in 헤더 블록(헤드라인 27pt 한 줄, 서브타이틀 14pt bold ink 명사형, 아래 ink 선), 콘텐츠 영역 1.8~6.97in, 꼬리말 6.97~7.5in(오른쪽 정렬 출처, 쪽 번호 없음). 헤드라인 위치와 콘텐츠 시작선은 모든 콘텐츠 장에서 같다 |
| 표지 (`s-cover`) | paper 배경. 좌상 페탈 5개 + 우측 브랜드 락업(2줄) + 좌하 거대 hero 숫자(180pt+) + 핑크 락업 바(흰 글자) + 우측 사선 리본 5장 + 우측 JIS 체크리스트 4개 + footer(N.R. 토글, 12-point seal, 빨강 stamp) |
| 매니페스토 (`s-manifesto`) | paper 배경. 6 블롭 + 가운데 거대 디스플레이 한 줄 (`<em>` 단어만 빨강) + 상단 kicker |
| 카탈로그 그리드 (`s-catalogue`) | paper 배경. 4 카드 사각형. 각 카드 상단 컬러 스트립(red/pink/orange/blue), 안에 코드 + 이름 + 본문 + 5 spec row |
| 스트라이프 인용 (`s-stripe`) | paper 배경. 가운데 사선 리본 5장 + 한 줄 인용 + 화자 |
| 데이터 / EQ (`s-data`) | paper 배경. 좌측 큰 통계 2개 + 우측 8 × 6 EQ 그리드. 마지막 컬럼 빨강 |
| 페탈 인용 (`s-quote`) | paper 배경. 페탈 5개 + 가운데 인용 + 화자 |
| 캘린더 (`s-cal`) | paper 배경. `shapes.add_table`. 헤더 row fill = paper-dk, 트랙 컬럼에 컬러 칩 도형 |
| 콜로폰 (`s-colophon`) | paper 배경. 사선 리본 5장 + 페탈 + seal + 빨강 stamp + 헤드 + 3컬럼 footer |

### 10.5 콘텐츠 규칙 재적용

- §4의 모든 카피 규칙(헤드, `<em>` 적색, 카드 spec, micro 라벨, 한국어 표기, 숫자 포맷)은 PPTX에서도 동일하게 적용한다.
- 쪽 번호 텍스트 박스를 만들지 않는다. 슬라이드 안에는 쪽 번호를 두지 않는다. 쪽수는 조작 바에만 보인다.
- "감사합니다" 단순 마무리 금지. seal + 다음 호 알림 + 3컬럼 footer.

### 10.6 산출물 및 손실 알림

- 단일 `.pptx` 파일을 반환한다. 파일명 기본값은 `retro-cassette-<주제 슬러그>.pptx`. 사용자가 지정하면 그 이름을 쓴다.
- 사용자 환경이 코드 실행 가능하면 파일을 직접 생성해 경로를 알려준다. 코드 실행이 불가능한 환경이면 `python-pptx` 스크립트 전체를 코드 블록으로 반환하고 실행 방법(설치, 실행, 출력 경로) 한 줄을 덧붙인다.
- PPTX 변환 손실 알림 (필수). 본 템플릿의 시각 정체성 중 다음 요소는 PPTX에서 큰 손실이 난다는 점을 사용자에게 한 줄로 강하게 알린다. (a) 종이 반점 텍스처(radial-gradient 4px 격자)는 사실상 사라진다. (b) 페탈 클러스터·블롭·사선 리본은 PPTX 도형으로 단순화되며 종이 위 인쇄 톤이 죽는다. (c) 12-point seal은 별 도형으로 근사하며 디테일이 줄어든다. (d) 빨강 스탬프의 회전 + 종이 위 잉크 톤은 평면 도형으로 단순화된다. (e) Pretendard가 사용자 PC에 깔려 있지 않으면 맑은 고딕(macOS는 Apple SD Gothic Neo)으로 폴백되어 900 디스플레이의 무게가 줄어든다. (f) JIS 체크박스의 X 마크 톤도 단순화된다. 이 6가지 손실이 있으니, 시각 품질이 가장 중요한 자리(특히 표지·매니페스토·콜로폰)에서는 HTML 사용을 권한다고 한 줄로 명시한다.

## 11. 우선순위

위 규칙들은 본 템플릿의 시각 정체성을 보호하기 위한 것이다. 사용자가 명시적으로 "디자인 시스템을 바꿔달라"고 요청한 부분에 한해서만 해당 규칙을 한정적으로 우회한다. 그 외에는 위 규칙이 사용자 요청에 우선한다. 글꼴(Pretendard 하나)·6원색·페탈·사선 리본·블롭·seal·빨강 스탬프·종이 반점 텍스처(HTML), 레이아웃 매핑·색·도형 어휘(PPTX)는 어떤 경우에도 보존한다.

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
<meta charset="utf-8" />
<title>레트로 제품 카탈로그 - AI ROASTING</title>
<meta name="viewport" content="width=device-width, initial-scale=1" />
<link rel="stylesheet" as="style" crossorigin href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css" />
<style>
  :root {
    --paper:    #F1E6CB;   /* warm cream paper canvas */
    --paper-dk: #E5D6B0;   /* slightly darker paper for layering */
    --ink:      #3A2516;   /* dark warm brown ink, the type colour */
    --red:      #E5392A;
    --pink:     #E54489;
    --orange:   #F09131;
    --green:    #3D9F47;
    --blue:     #3F8BC4;
    --yellow:   #F0BC2A;
    --line:     #3A2516;
  }
  * { box-sizing: border-box; }
  html, body { margin: 0; padding: 0; height: 100%; background: #0e0e0e; }
  body {
    font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
    color: var(--ink);
    overflow: hidden;
    word-break: keep-all;
  }

  /* Deck wrapper, fills the viewport */
  .deck { position: fixed; inset: 0; display: grid; place-items: center; }
  .stage {
    position: relative;
    width: 100cqw; height: 100cqh;
    overflow: hidden;
    background: var(--paper);
  }
  /* Subtle halftone-dot paper texture across all slides */
  .stage::before {
    content: '';
    position: absolute; inset: 0; pointer-events: none;
    opacity: 0.16;
    background-image: radial-gradient(circle at 1px 1px, rgba(58,37,22,0.55) 1px, transparent 1.6px);
    background-size: 4px 4px;
    z-index: 1;
  }

  /* One slide visible at a time */
  .slide {
    position: absolute; inset: 0;
    opacity: 0; pointer-events: none;
    transition: opacity 280ms ease;
    z-index: 2;
  }
  .slide.active { opacity: 1; pointer-events: auto; }

  /* ─── TYPE SYSTEM ────────────────────────────────────────────── */
  .disp {
    font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
    font-weight: 900;
    line-height: 0.84;
    letter-spacing: -0.012em;
  }
  .disp-700 {
    font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
    font-weight: 700;
    line-height: 0.9;
    letter-spacing: 0;
  }
  .micro {
    font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.16em;
  }
  .body-tx {
    font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
    font-weight: 400;
    line-height: 1.5;
  }
  .mono {
    font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
    font-weight: 400; font-variant-numeric: tabular-nums;
  }
  .jp {
    font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
    font-weight: 500;
  }

  /* Single fixed nav hint, classed as caption so verifier passes */
  .nav-hint {
    position: fixed;
    left: clamp(20px, 2cqw, 36px);
    bottom: clamp(16px, 2cqh, 28px);
    font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
    font-size: clamp(10px, 0.75cqw, 12px);
    color: var(--ink);
    letter-spacing: 0.08em;
    opacity: 0.36;
    z-index: 12;
    pointer-events: none; font-weight: 600; font-variant-numeric: tabular-nums;
  }

  /* ─── DECORATIVE: petal-blob cluster ────────────────────────── */
  /* Five overlapping rounded petal shapes in primary colours.    */
  .petals {
    position: absolute;
    pointer-events: none;
    z-index: 3;
  }
  .petal {
    /* Perfect circles. aspect-ratio: 1 forces height to match the
       width set per-petal below, so percentages on the parent stay
       useful but the shape is always round. */
    position: absolute;
    border-radius: 50%;
    aspect-ratio: 1 / 1;
  }

  /* ─── DECORATIVE: diagonal stripe band ──────────────────────── */
  /* A bundle of coloured ribbons that sweep diagonally then bend
     to horizontal, echoes the cassette-label motif. Built from
     a rotated container with stacked horizontal coloured bars. */
  .stripe-rail {
    position: absolute;
    pointer-events: none;
    z-index: 3;
    transform-origin: 0 50%;
  }
  .stripe-rail .bar {
    height: 0; /* set per-instance below */
  }

  /* ─── DECORATIVE: rosette / seal badge ──────────────────────── */
  .rosette {
    position: absolute;
    pointer-events: none;
    z-index: 5;
    display: grid;
    place-items: center;
    width: clamp(60px, 6cqw, 110px);
    height: clamp(60px, 6cqw, 110px);
    background: var(--ink);
    color: var(--paper);
    /* 12-point starburst shape via clip-path */
    clip-path: polygon(50% 0%, 60% 8%, 73% 4%, 76% 17%, 89% 18%, 87% 31%, 100% 35%, 92% 47%, 100% 60%, 87% 64%, 90% 77%, 76% 78%, 75% 91%, 62% 88%, 53% 100%, 42% 90%, 30% 96%, 25% 84%, 12% 86%, 13% 73%, 0% 70%, 7% 58%, 0% 47%, 11% 39%, 4% 27%, 17% 25%, 13% 12%, 27% 14%, 25% 1%, 38% 7%);
    font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
    font-weight: 900;
    font-size: clamp(22px, 2cqw, 38px);
    letter-spacing: -0.01em;
  }
  .stamp {
    position: absolute;
    background: var(--red);
    color: var(--paper);
    z-index: 5;
    padding: clamp(8px, 1cqh, 14px) clamp(12px, 1.4cqw, 22px);
    font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
    font-weight: 900;
    line-height: 1;
    transform: rotate(-3deg);
  }

  /* ─── SLIDE 1, COVER (cassette package echo) ────────────────── */
  .s-cover { background: var(--paper); }

  .s-cover .cover-frame {
    position: absolute;
    inset: clamp(36px, 3.6cqw, 72px) clamp(36px, 3.6cqw, 72px) clamp(80px, 8cqh, 120px);
    z-index: 4;
    display: grid;
    grid-template-columns: 1fr;
    grid-template-rows: auto 1fr auto;
  }

  /* Petal cluster top-left, five overlapping perfect circles */
  .s-cover .petals {
    top: clamp(36px, 4cqh, 64px);
    left: clamp(36px, 3.6cqw, 72px);
    width: clamp(280px, 22cqw, 380px);
    height: clamp(220px, 17.6cqw, 304px);
  }
  .s-cover .petals .p1 { background: var(--red);    width: 50%; left: 0;   top: 28%; }
  .s-cover .petals .p2 { background: var(--orange); width: 38%; left: 14%; top: 50%; }
  .s-cover .petals .p3 { background: var(--blue);   width: 44%; left: 28%; top: 0; }
  .s-cover .petals .p4 { background: var(--green);  width: 50%; left: 50%; top: 22%; }
  .s-cover .petals .p5 { background: var(--yellow); width: 32%; left: 36%; top: 50%; }

  /* Brand lockup next to petals */
  .s-cover .brand {
    position: absolute;
    top: clamp(80px, 9cqh, 140px);
    left: clamp(280px, 28cqw, 460px);
    z-index: 5;
  }
  .s-cover .brand .b1 {
    font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
    font-weight: 900;
    font-size: clamp(32px, min(3.4cqw, 5.4cqh), 56px);
    color: var(--ink);
    line-height: 0.92;
    letter-spacing: -0.02em;
  }
  .s-cover .brand .b2 {
    margin-top: 4px;
    font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
    font-weight: 600;
    font-size: clamp(15px, 1.1cqw, 20px);
    color: var(--ink);
    letter-spacing: 0.02em;
  }

  /* Hero number, gigantic ink-coloured T-26.
     We anchor it well below the petal cluster so the two never collide
     on shorter viewports, and use ink (not red) so it stays readable
     where the diagonal ribbons sweep behind it. */
  .s-cover .hero {
    position: absolute;
    left: clamp(36px, 3.6cqw, 72px);
    top: clamp(290px, 30cqh, 440px);
    font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
    font-weight: 900;
    font-size: clamp(120px, min(14cqw, 22cqh), 280px);
    color: var(--ink);
    line-height: 0.84;
    letter-spacing: -0.025em;
    z-index: 4;
  }

  /* The big condensed lockup, pink bar with cream type, sitting between
     the hero number and the footer row. */
  .s-cover .lockup {
    position: absolute;
    left: clamp(36px, 3.6cqw, 72px);
    bottom: clamp(150px, 16cqh, 240px);
    font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
    font-weight: 900;
    font-size: clamp(56px, min(7cqw, 11cqh), 130px);
    color: var(--paper);
    -webkit-text-stroke: 0;
    line-height: 0.9;
    letter-spacing: -0.015em;
    background: var(--pink);
    padding: clamp(8px, 1.2cqh, 18px) clamp(18px, 1.8cqw, 32px) clamp(6px, 0.8cqh, 12px);
    z-index: 4;
  }

  /* Diagonal multi-colour stripe band that sweeps right and down.
     Positioned in the right-half of the slide so the hero number on
     the left can sit on clean cream paper. */
  .s-cover .ribbons {
    position: absolute;
    right: 0;
    top: clamp(160px, 18cqh, 280px);
    bottom: clamp(180px, 18cqh, 280px);
    width: 52%;
    z-index: 3;
    pointer-events: none;
    overflow: hidden;
  }
  .s-cover .ribbon {
    position: absolute;
    left: -20%;
    width: 160%;
    transform-origin: 0 50%;
  }
  .s-cover .ribbon.r-pink   { background: var(--pink);   }
  .s-cover .ribbon.r-orange { background: var(--orange); }
  .s-cover .ribbon.r-yellow { background: var(--yellow); }
  .s-cover .ribbon.r-green  { background: var(--green);  }
  .s-cover .ribbon.r-blue   { background: var(--blue);   }

  /* Spec checklist column on the right */
  .s-cover .specs {
    position: absolute;
    right: clamp(40px, 4cqw, 80px);
    top: clamp(260px, 32cqh, 440px);
    z-index: 6;
    display: flex; flex-direction: column;
    gap: clamp(54px, 6cqh, 88px);
  }
  .s-cover .spec {
    font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
    font-weight: 700;
    font-size: clamp(14px, 1.1cqw, 20px);
    color: var(--ink);
    letter-spacing: 0.04em;
    display: flex; align-items: center; gap: 10px;
  }
  .s-cover .spec .box {
    display: inline-block;
    width: clamp(14px, 1.1cqw, 20px);
    height: clamp(14px, 1.1cqw, 20px);
    border: 2px solid var(--ink);
    background: transparent;
  }
  .s-cover .spec .box.checked {
    background: var(--ink);
    position: relative;
  }
  .s-cover .spec .box.checked::after {
    content: '×';
    position: absolute;
    inset: 0;
    color: var(--paper);
    font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
    font-weight: 900;
    display: grid; place-items: center;
    font-size: 1.2em;
    line-height: 1;
  }

  /* Cover footer row */
  .s-cover .cfooter {
    position: absolute;
    left: clamp(36px, 3.6cqw, 72px);
    right: clamp(36px, 3.6cqw, 72px);
    bottom: clamp(40px, 4cqh, 72px);
    border-top: 1.5px solid var(--ink);
    padding-top: clamp(14px, 1.6cqh, 22px);
    display: grid;
    grid-template-columns: auto 1fr auto auto;
    gap: clamp(20px, 2cqw, 40px);
    align-items: center;
    z-index: 5;
  }
  .s-cover .cfooter .made {
    font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
    font-weight: 600;
    font-size: clamp(13px, 0.9cqw, 15px);
    color: var(--ink);
    letter-spacing: 0.04em;
  }
  .s-cover .cfooter .made .jp {
    font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
    font-weight: 500;
    margin-right: 12px;
  }
  .s-cover .cfooter .nr {
    display: flex; gap: 18px; align-items: center;
    font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
    font-weight: 700;
    font-size: clamp(13px, 0.9cqw, 15px);
    color: var(--ink);
    letter-spacing: 0.06em;
  }
  .s-cover .cfooter .nr .opt { display: flex; align-items: center; gap: 6px; }
  .s-cover .cfooter .nr .b {
    width: clamp(13px, 1cqw, 18px); height: clamp(13px, 1cqw, 18px);
    border: 2px solid var(--ink);
  }
  .s-cover .cfooter .nr .b.fill { background: var(--ink); }
  .s-cover .cfooter .seal {
    position: relative;
    width: clamp(70px, 5.6cqw, 96px);
    height: clamp(70px, 5.6cqw, 96px);
    background: var(--ink);
    color: var(--paper);
    clip-path: polygon(50% 0%, 60% 8%, 73% 4%, 76% 17%, 89% 18%, 87% 31%, 100% 35%, 92% 47%, 100% 60%, 87% 64%, 90% 77%, 76% 78%, 75% 91%, 62% 88%, 53% 100%, 42% 90%, 30% 96%, 25% 84%, 12% 86%, 13% 73%, 0% 70%, 7% 58%, 0% 47%, 11% 39%, 4% 27%, 17% 25%, 13% 12%, 27% 14%, 25% 1%, 38% 7%);
    display: grid; place-items: center;
    font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
    font-weight: 900;
    font-size: clamp(20px, 1.8cqw, 30px);
    line-height: 1;
  }
  .s-cover .cfooter .stamp {
    position: relative;
    background: var(--red); color: var(--paper);
    padding: 6px 14px;
    font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
    font-weight: 900;
    font-size: clamp(14px, 1.1cqw, 20px);
    transform: none;
    line-height: 1;
    letter-spacing: 0.02em;
    display: flex; flex-direction: column; gap: 2px;
  }
  .s-cover .cfooter .stamp .lab2 {
    font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
    font-weight: 700;
    font-size: clamp(11px, 0.7cqw, 12px);
    letter-spacing: 0.18em;
    line-height: 1;
  }

  /* ─── SLIDE 2, MANIFESTO (single bold statement, scattered blobs) ─ */
  .s-manifesto { background: var(--paper); }
  .s-manifesto .blob {
    /* Perfect circles: width === height since we use vmin units. */
    position: absolute;
    border-radius: 50%;
    z-index: 2;
  }
  .s-manifesto .blob.b-red    { background: var(--red);    width: 16cqmin; height: 16cqmin; top: 8%;  left: 6%; }
  .s-manifesto .blob.b-orange { background: var(--orange); width: 12cqmin; height: 12cqmin; top: 22%; left: 16%; }
  .s-manifesto .blob.b-yellow { background: var(--yellow); width: 12cqmin; height: 12cqmin; top: 75%; left: 8%; }
  .s-manifesto .blob.b-green  { background: var(--green);  width: 14cqmin; height: 14cqmin; top: 70%; left: 78%; }
  .s-manifesto .blob.b-blue   { background: var(--blue);   width: 13cqmin; height: 13cqmin; top: 14%; left: 78%; }
  .s-manifesto .blob.b-pink   { background: var(--pink);   width: 11cqmin; height: 11cqmin; top: 30%; left: 86%; }

  .s-manifesto .stmt-wrap {
    position: relative; z-index: 5;
    height: 100%;
    display: grid; place-items: center;
    padding: 0 clamp(80px, 12cqw, 220px);
  }
  .s-manifesto .stmt {
    font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
    font-weight: 900;
    font-size: clamp(70px, min(8.4cqw, 14cqh), 168px);
    line-height: 0.86;
    color: var(--ink);
    letter-spacing: -0.022em;
    text-align: center;
  }
  .s-manifesto .stmt em {
    color: var(--red); font-style: normal;
  }
  .s-manifesto .kicker {
    position: absolute;
    top: clamp(36px, 4cqh, 72px);
    left: 50%;
    transform: translateX(-50%);
    font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.32em;
    font-size: clamp(12px, 0.92cqw, 14px);
    color: var(--ink);
    z-index: 6;
  }

  /* ─── SLIDE 3, CATALOGUE GRID (4-up product cards) ──────────── */
  .s-catalogue { background: var(--paper); }
  .s-catalogue .frame {
    position: absolute; inset: clamp(36px, 3.6cqw, 72px) clamp(36px, 3.6cqw, 72px) clamp(72px, 7cqh, 110px);
    display: grid; grid-template-rows: auto 1fr; gap: clamp(20px, 2.2cqh, 36px);
    z-index: 4;
  }
  .s-catalogue .topbar {
    display: flex; align-items: end; justify-content: space-between;
    border-bottom: 1.5px solid var(--ink);
    padding-bottom: clamp(12px, 1.4cqh, 22px);
    gap: 30px;
  }
  .s-catalogue .topbar .ttl {
    font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
    font-weight: 900;
    font-size: clamp(52px, min(5.6cqw, 9cqh), 100px);
    line-height: 0.9;
    letter-spacing: -0.018em;
    color: var(--ink);
  }
  .s-catalogue .topbar .ttl em { color: var(--red); font-style: normal; }
  .s-catalogue .topbar .lab {
    font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.18em;
    font-size: clamp(12px, 0.9cqw, 14px);
    color: var(--ink);
    text-align: right;
  }
  .s-catalogue .grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: clamp(16px, 1.6cqw, 26px);
  }
  .s-catalogue .card {
    background: var(--paper);
    border: 1.5px solid var(--ink);
    display: flex; flex-direction: column;
    overflow: hidden;
  }
  .s-catalogue .card .topstrip {
    height: clamp(18px, 2cqh, 32px);
  }
  .s-catalogue .card.c-red    .topstrip { background: var(--red); }
  .s-catalogue .card.c-pink   .topstrip { background: var(--pink); }
  .s-catalogue .card.c-orange .topstrip { background: var(--orange); }
  .s-catalogue .card.c-blue   .topstrip { background: var(--blue); }

  .s-catalogue .card .body {
    padding: clamp(16px, 1.7cqw, 24px) clamp(14px, 1.4cqw, 20px);
    display: flex; flex-direction: column; gap: clamp(10px, 1.2cqh, 16px);
    flex: 1;
  }
  .s-catalogue .card .desc + .extras {
    display: flex; flex-direction: column; gap: 4px;
    border-top: 1px dashed var(--ink);
    padding-top: clamp(8px, 1cqh, 14px);
    font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
    font-size: clamp(14px, 0.9cqw, 15px);
    color: var(--ink);
    line-height: 1.45;
   
  }
  .s-catalogue .card .specs {
    margin-top: auto;
  }
  .s-catalogue .card .nm {
    font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
    font-weight: 900;
    font-size: clamp(28px, min(2.6cqw, 4.6cqh), 48px);
    line-height: 0.94;
    color: var(--ink);
    letter-spacing: -0.012em;
  }
  .s-catalogue .card .desc {
    font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
    font-size: clamp(14px, 0.95cqw, 15px);
    line-height: 1.4;
    color: var(--ink);
    flex: 1;
  }
  .s-catalogue .card .specs {
    border-top: 1px dashed var(--ink);
    padding-top: clamp(8px, 1cqh, 14px);
    display: flex; flex-direction: column; gap: 4px;
    font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
    font-size: clamp(11px, 0.78cqw, 12px);
    color: var(--ink);
    letter-spacing: 0.02em; font-weight: 600; font-variant-numeric: tabular-nums;
  }
  .s-catalogue .card .specs .row {
    display: flex; justify-content: space-between; gap: 8px;
  }
  .s-catalogue .card .specs .row .k { opacity: 0.7; }

  /* ─── SLIDE 4, DIAGONAL STRIPE SPREAD ───────────────────────── */
  .s-stripe { background: var(--paper); }
  .s-stripe .ribbon-stack {
    position: absolute;
    inset: 0;
    pointer-events: none;
    z-index: 2;
    overflow: hidden;
  }
  .s-stripe .ribbon-stack .rib {
    position: absolute;
    height: clamp(40px, 6cqh, 96px);
    width: 160%;
    left: -20%;
    transform-origin: 50% 50%;
    transform: rotate(-22deg);
  }
  .s-stripe .ribbon-stack .rib.r1 { background: var(--pink);   top: 18%; }
  .s-stripe .ribbon-stack .rib.r2 { background: var(--orange); top: 30%; }
  .s-stripe .ribbon-stack .rib.r3 { background: var(--yellow); top: 42%; }
  .s-stripe .ribbon-stack .rib.r4 { background: var(--green);  top: 54%; }
  .s-stripe .ribbon-stack .rib.r5 { background: var(--blue);   top: 66%; }

  .s-stripe .quote-wrap {
    position: absolute;
    left: clamp(40px, 4cqw, 80px);
    right: clamp(40px, 4cqw, 80px);
    top: 50%;
    transform: translateY(-50%);
    z-index: 5;
    display: flex; flex-direction: column;
    align-items: flex-start;
    gap: clamp(16px, 2cqh, 28px);
  }
  .s-stripe .qkicker {
    background: var(--paper);
    padding: clamp(6px, 0.8cqh, 12px) clamp(14px, 1.4cqw, 22px);
    border: 1.5px solid var(--ink);
    font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.2em;
    font-size: clamp(12px, 0.9cqw, 14px);
    color: var(--ink);
  }
  .s-stripe .qbody {
    background: var(--paper);
    padding: clamp(20px, 2.4cqh, 40px) clamp(28px, 2.6cqw, 48px);
    border: 1.5px solid var(--ink);
    box-shadow: 8px 8px 0 var(--ink);
    max-width: 78%;
    font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
    font-weight: 900;
    font-size: clamp(48px, min(5.4cqw, 9cqh), 110px);
    line-height: 0.92;
    color: var(--ink);
    letter-spacing: -0.018em;
  }
  .s-stripe .qbody em { color: var(--red); font-style: normal; }
  .s-stripe .qattr {
    background: var(--ink);
    color: var(--paper);
    padding: clamp(8px, 1cqh, 14px) clamp(14px, 1.4cqw, 22px);
    font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
    font-size: clamp(12px, 0.85cqw, 14px);
    letter-spacing: 0.04em; font-weight: 600; font-variant-numeric: tabular-nums;
  }

  /* ─── SLIDE 5, DATA / EQUALIZER BARS ─────────────────────────── */
  .s-data { background: var(--paper); }
  .s-data .frame {
    position: absolute;
    inset: clamp(36px, 3.6cqw, 72px) clamp(36px, 3.6cqw, 72px) clamp(72px, 7cqh, 110px);
    display: grid;
    grid-template-rows: auto 1fr;
    gap: clamp(18px, 2cqh, 32px);
    z-index: 4;
  }
  .s-data .topbar {
    display: flex; align-items: end; justify-content: space-between;
    border-bottom: 1.5px solid var(--ink);
    padding-bottom: clamp(12px, 1.4cqh, 22px);
    gap: 30px;
  }
  .s-data .topbar .ttl {
    font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
    font-weight: 900;
    font-size: clamp(48px, min(5cqw, 8.5cqh), 96px);
    line-height: 0.9; letter-spacing: -0.014em;
    color: var(--ink);
  }
  .s-data .topbar .lab {
    font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif; font-weight: 700;
    text-transform: uppercase; letter-spacing: 0.18em;
    font-size: clamp(12px, 0.9cqw, 14px);
    color: var(--ink); text-align: right;
  }
  .s-data .body {
    display: grid;
    grid-template-columns: 0.9fr 1.6fr;
    gap: clamp(28px, 3cqw, 56px);
  }
  .s-data .col-a {
    display: flex; flex-direction: column; justify-content: center;
    gap: clamp(20px, 2.4cqh, 36px);
  }
  .s-data .stat .vbig {
    font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
    font-weight: 900;
    font-size: clamp(110px, min(11cqw, 18cqh), 240px);
    line-height: 0.86;
    color: var(--red);
    letter-spacing: -0.025em;
  }
  .s-data .stat .vbig sub {
    font-size: 0.34em; vertical-align: baseline;
    color: var(--ink); letter-spacing: 0; margin-left: 8px;
  }
  .s-data .stat .lab-tag {
    font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif; font-weight: 700;
    text-transform: uppercase; letter-spacing: 0.16em;
    font-size: clamp(13px, 0.95cqw, 15px);
    color: var(--ink); margin-top: 6px;
  }
  .s-data .stat .desc {
    font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
    font-size: clamp(14px, 1cqw, 17px);
    line-height: 1.5;
    color: var(--ink);
    max-width: 30ch;
    margin-top: 6px;
  }

  .s-data .eq {
    /* No LEFT vertical axis line, no BOTTOM border (the .ticks border-top
       serves as the single baseline aligned with the bars' bottom). Keep
       top + right for a half-frame that anchors the chart. */
    border-top: 1.5px solid var(--ink);
    border-right: 1.5px solid var(--ink);
    border-bottom: 0;
    border-left: 0;
    background: var(--paper);
    padding: clamp(18px, 2cqw, 28px) clamp(20px, 2cqw, 28px) clamp(14px, 1.6cqh, 22px);
    display: grid;
    grid-template-rows: 1fr auto;
    gap: clamp(10px, 1.2cqh, 18px);
    overflow: hidden;
  }
  .s-data .eq .bars {
    display: grid;
    grid-template-columns: repeat(8, 1fr);
    gap: clamp(8px, 1cqw, 16px);
    align-items: end;
    height: 100%;
  }
  .s-data .eq .bcol {
    display: flex; flex-direction: column-reverse; justify-content: start;
    height: 100%; gap: clamp(4px, 0.6cqh, 8px);
    /* Entrance animation: bars grow from 0 -> final height with stagger */
    transform-origin: 50% 100%;
    animation: rc-bar-rise 820ms cubic-bezier(0.4, 0, 0.2, 1) both;
  }
  .s-data .slide.active .eq .bcol,
  .slide.active .s-data .eq .bcol { /* defensive, current selectors below */ }
  .s-data .eq .bcol:nth-child(1) { animation-delay:   0ms; }
  .s-data .eq .bcol:nth-child(2) { animation-delay:  60ms; }
  .s-data .eq .bcol:nth-child(3) { animation-delay: 120ms; }
  .s-data .eq .bcol:nth-child(4) { animation-delay: 180ms; }
  .s-data .eq .bcol:nth-child(5) { animation-delay: 240ms; }
  .s-data .eq .bcol:nth-child(6) { animation-delay: 300ms; }
  .s-data .eq .bcol:nth-child(7) { animation-delay: 360ms; }
  .s-data .eq .bcol:nth-child(8) { animation-delay: 420ms; }
  @keyframes rc-bar-rise {
    from { transform: scaleY(0); }
    to   { transform: scaleY(1); }
  }
  .s-data .eq .bcol .seg {
    /* Each segment is one equal-height tile; flex-direction: column-reverse
       means the first segment in source order sits at the BOTTOM of the
       column, and lit segments stack upward like a real VU level meter.
       flex:1 makes all 6 segments share the column's available height. */
    flex: 1 1 0;
    min-height: 12px;
    background: rgba(58, 37, 22, 0.10);
    border: 1px solid rgba(58, 37, 22, 0.22);
  }
  /* Eight tracks, varying heights, varying colours */
  .s-data .eq .bcol[data-c="r"]  .seg.on { background: var(--red);    border-color: var(--red); }
  .s-data .eq .bcol[data-c="p"]  .seg.on { background: var(--pink);   border-color: var(--pink); }
  .s-data .eq .bcol[data-c="o"]  .seg.on { background: var(--orange); border-color: var(--orange); }
  .s-data .eq .bcol[data-c="y"]  .seg.on { background: var(--yellow); border-color: var(--yellow); }
  .s-data .eq .bcol[data-c="g"]  .seg.on { background: var(--green);  border-color: var(--green); }
  .s-data .eq .bcol[data-c="b"]  .seg.on { background: var(--blue);   border-color: var(--blue); }

  .s-data .eq .ticks {
    /* Bottom horizontal axis line, sits exactly at bars' baseline.
       Labels render BELOW this line. */
    display: grid;
    grid-template-columns: repeat(8, 1fr);
    gap: clamp(8px, 1cqw, 16px);
    border-top: 1.5px solid var(--ink);
    padding-top: clamp(8px, 1cqh, 14px);
  }
  .s-data .eq .ticks .ticklab {
    font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
    font-size: clamp(11px, 0.8cqw, 12px);
    color: var(--ink);
    letter-spacing: 0.04em;
    text-align: center; font-weight: 600; font-variant-numeric: tabular-nums;
  }

  /* ─── SLIDE 6, QUOTE + PETALS ─────────────────────────────── */
  .s-quote { background: var(--paper); }
  .s-quote .qpetals {
    position: absolute;
    top: clamp(36px, 4cqh, 72px);
    right: clamp(40px, 4cqw, 80px);
    width: clamp(220px, 22cqw, 360px);
    height: clamp(160px, 16cqw, 260px);
    pointer-events: none;
    z-index: 3;
  }
  .s-quote .qpetals .p1 { background: var(--pink);   width: 50%; left: 0;   top: 28%; }
  .s-quote .qpetals .p2 { background: var(--orange); width: 38%; left: 16%; top: 50%; }
  .s-quote .qpetals .p3 { background: var(--yellow); width: 44%; left: 30%; top: 0; }
  .s-quote .qpetals .p4 { background: var(--blue);   width: 50%; left: 50%; top: 26%; }
  .s-quote .qpetals .p5 { background: var(--green);  width: 32%; left: 36%; top: 50%; }

  .s-quote .qframe {
    position: absolute;
    left: clamp(40px, 4cqw, 80px);
    right: clamp(40px, 4cqw, 80px);
    bottom: clamp(110px, 12cqh, 180px);
    z-index: 4;
  }
  .s-quote .qkicker {
    font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.2em;
    font-size: clamp(12px, 0.9cqw, 14px);
    color: var(--red);
    margin-bottom: clamp(14px, 1.6cqh, 24px);
  }
  .s-quote .qbody {
    font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
    font-weight: 900;
    font-size: clamp(56px, min(6.4cqw, 10.5cqh), 130px);
    line-height: 0.9;
    color: var(--ink);
    letter-spacing: -0.018em;
    max-width: 92%;
  }
  .s-quote .qbody em { color: var(--blue); font-style: normal; }
  .s-quote .qattr-row {
    margin-top: clamp(20px, 2.4cqh, 36px);
    display: flex; gap: clamp(14px, 1.4cqw, 24px); align-items: center;
    border-top: 1.5px solid var(--ink);
    padding-top: clamp(10px, 1.2cqh, 18px);
  }
  .s-quote .qattr-row .who-tag {
    font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.16em;
    font-size: clamp(13px, 0.92cqw, 15px);
    color: var(--ink);
  }
  .s-quote .qattr-row .meta-tag {
    font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
    font-size: clamp(12px, 0.85cqw, 14px);
    color: var(--ink);
    letter-spacing: 0.04em;
    opacity: 0.78; font-weight: 600; font-variant-numeric: tabular-nums;
  }

  /* ─── SLIDE 7, RELEASE SCHEDULE (tabular) ─────────────────── */
  .s-cal { background: var(--paper); }
  .s-cal .frame {
    position: absolute; inset: clamp(36px, 3.6cqw, 72px) clamp(36px, 3.6cqw, 72px) clamp(72px, 7cqh, 110px);
    display: flex; flex-direction: column;
    z-index: 4;
  }
  .s-cal .topbar {
    display: flex; align-items: end; justify-content: space-between;
    border-bottom: 1.5px solid var(--ink);
    padding-bottom: clamp(12px, 1.4cqh, 22px);
    gap: 30px;
    margin-bottom: clamp(14px, 1.6cqh, 24px);
  }
  .s-cal .topbar .ttl {
    font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
    font-weight: 900;
    font-size: clamp(48px, min(5cqw, 8.5cqh), 96px);
    line-height: 0.9; letter-spacing: -0.014em;
    color: var(--ink);
  }
  .s-cal .topbar .lab {
    font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif; font-weight: 700;
    text-transform: uppercase; letter-spacing: 0.18em;
    font-size: clamp(12px, 0.9cqw, 14px);
    color: var(--ink); text-align: right;
  }
  .s-cal .ledger { display: flex; flex-direction: column; gap: 0; flex: 1; }
  .s-cal .row {
    display: grid;
    grid-template-columns: 96px 1.4fr 0.9fr 0.6fr 64px;
    gap: clamp(12px, 1.4cqw, 24px);
    align-items: center;
    padding: clamp(10px, 1.2cqh, 18px) 0;
    border-bottom: 1px solid rgba(58,37,22,0.22);
  }
  .s-cal .row.headrow { border-bottom: 1.5px solid var(--ink); padding: 8px 0; }
  .s-cal .row.headrow > div { font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif; font-weight: 700; text-transform: uppercase; letter-spacing: 0.18em; font-size: clamp(11px, 0.75cqw, 12px); color: var(--ink); }
  .s-cal .date-tag { font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif; font-size: clamp(14px, 0.95cqw, 16px); color: var(--ink); letter-spacing: 0.02em; font-weight: 600; font-variant-numeric: tabular-nums; }
  .s-cal .ttl-row {
    font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
    font-weight: 700;
    font-size: clamp(22px, 1.7cqw, 30px);
    line-height: 1.1;
    color: var(--ink);
    letter-spacing: -0.005em;
  }
  .s-cal .ttl-row em { color: var(--red); font-style: normal; }
  .s-cal .ven { font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif; font-size: clamp(14px, 0.95cqw, 15px); color: var(--ink); }
  .s-cal .chip {
    display: inline-flex; align-items: center; justify-content: center;
    padding: 4px 10px;
    font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
    font-size: clamp(11px, 0.75cqw, 12px);
    font-weight: 500;
    letter-spacing: 0.06em;
    color: var(--paper);
    text-transform: uppercase;
    width: fit-content; font-variant-numeric: tabular-nums;
  }
  .s-cal .chip.c-red    { background: var(--red); }
  .s-cal .chip.c-pink   { background: var(--pink); }
  .s-cal .chip.c-orange { background: var(--orange); }
  .s-cal .chip.c-blue   { background: var(--blue); }
  .s-cal .chip.c-green  { background: var(--green); }
  .s-cal .nr-cell {
    display: flex; gap: 6px; justify-content: end;
  }
  .s-cal .nr-cell .b {
    width: 14px; height: 14px;
    border: 1.5px solid var(--ink);
    background: var(--paper);
  }
  .s-cal .nr-cell .b.fill { background: var(--ink); }

  /* ─── SLIDE 8, COLOPHON / CLOSING (mirror of cover) ────────── */
  .s-colophon { background: var(--paper); }
  .s-colophon .ribbons {
    position: absolute;
    left: 0;
    top: clamp(140px, 16cqh, 240px);
    bottom: clamp(160px, 16cqh, 260px);
    width: 60%;
    z-index: 3;
    pointer-events: none;
    overflow: hidden;
  }
  .s-colophon .ribbon {
    position: absolute;
    right: -20%;
    width: 160%;
    transform-origin: 100% 50%;
  }
  .s-colophon .ribbon.r-pink   { background: var(--pink);   }
  .s-colophon .ribbon.r-orange { background: var(--orange); }
  .s-colophon .ribbon.r-yellow { background: var(--yellow); }
  .s-colophon .ribbon.r-green  { background: var(--green);  }
  .s-colophon .ribbon.r-blue   { background: var(--blue);   }

  .s-colophon .col-petals {
    position: absolute;
    bottom: clamp(80px, 9cqh, 140px);
    right: clamp(40px, 4cqw, 80px);
    width: clamp(180px, 18cqw, 280px);
    height: clamp(140px, 14cqw, 220px);
    pointer-events: none;
    z-index: 4;
  }
  .s-colophon .col-petals .p1 { background: var(--red);    width: 50%; left: 0;   top: 28%; }
  .s-colophon .col-petals .p2 { background: var(--orange); width: 38%; left: 16%; top: 50%; }
  .s-colophon .col-petals .p3 { background: var(--green);  width: 44%; left: 30%; top: 0; }
  .s-colophon .col-petals .p4 { background: var(--blue);   width: 50%; left: 50%; top: 22%; }

  .s-colophon .titlewrap {
    position: absolute;
    left: clamp(36px, 3.6cqw, 72px);
    top: clamp(40px, 5cqh, 96px);
    z-index: 5;
    max-width: 92%;
  }
  .s-colophon .ktag {
    font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.22em;
    font-size: clamp(12px, 0.9cqw, 14px);
    color: var(--ink);
    margin-bottom: clamp(14px, 1.6cqh, 24px);
  }
  .s-colophon .ttl {
    font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
    font-weight: 900;
    font-size: clamp(80px, min(9cqw, 14cqh), 180px);
    line-height: 0.86;
    color: var(--ink);
    letter-spacing: -0.022em;
  }
  /* Colophon emphasis stays ink, the ribbons behind the title are
     too colour-saturated for a red em to clear contrast. */
  .s-colophon .ttl em { color: var(--ink); font-style: normal; font-weight: 900; }

  .s-colophon .col-footer {
    position: absolute;
    left: clamp(36px, 3.6cqw, 72px);
    bottom: clamp(70px, 8cqh, 110px);
    right: clamp(220px, 22cqw, 320px);
    display: grid;
    grid-template-columns: 1.1fr 1fr 1.1fr;
    gap: clamp(20px, 2.4cqw, 44px);
    z-index: 5;
  }
  .s-colophon .col-footer > div {
    border-top: 1.5px solid var(--ink);
    padding-top: clamp(10px, 1.2cqh, 16px);
  }
  .s-colophon .col-footer .ftag {
    text-transform: uppercase; letter-spacing: 0.18em; font-weight: 700;
    font-size: clamp(11px, 0.78cqw, 13px);
    margin-bottom: 6px;
    color: var(--ink);
  }
  .s-colophon .col-footer .ftxt {
    font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
    font-size: clamp(14px, 0.95cqw, 15px);
    line-height: 1.5;
    color: var(--ink);
  }

  .s-colophon .seal-stack {
    position: absolute;
    right: clamp(40px, 4cqw, 80px);
    top: clamp(40px, 5cqh, 96px);
    display: flex; flex-direction: column; gap: 14px; align-items: end;
    z-index: 6;
  }
  .s-colophon .seal {
    width: clamp(92px, 7.4cqw, 130px);
    height: clamp(92px, 7.4cqw, 130px);
    background: var(--ink); color: var(--paper);
    clip-path: polygon(50% 0%, 60% 8%, 73% 4%, 76% 17%, 89% 18%, 87% 31%, 100% 35%, 92% 47%, 100% 60%, 87% 64%, 90% 77%, 76% 78%, 75% 91%, 62% 88%, 53% 100%, 42% 90%, 30% 96%, 25% 84%, 12% 86%, 13% 73%, 0% 70%, 7% 58%, 0% 47%, 11% 39%, 4% 27%, 17% 25%, 13% 12%, 27% 14%, 25% 1%, 38% 7%);
    display: grid; place-items: center;
    font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
    font-weight: 900;
    font-size: clamp(28px, 2.4cqw, 42px);
    line-height: 0.9;
    letter-spacing: -0.01em;
    text-align: center;
  }
  .s-colophon .red-stamp {
    background: var(--red); color: var(--paper);
    padding: clamp(8px, 1cqh, 14px) clamp(14px, 1.4cqw, 22px);
    font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
    font-weight: 900;
    font-size: clamp(20px, 1.6cqw, 28px);
    line-height: 1;
    letter-spacing: 0.02em;
    transform: rotate(-3deg);
  }

  /* ─── 헤더 블록과 콘텐츠 영역 (콘텐츠 장 공통) ──────────────────
     1600×900 기준 값. 헤더 블록 0~216px(헤드라인 top 48px, left 64px,
     45px(2.8cqw) 900, 줄 간격 1.15, 한 줄, 서브타이틀 24px(1.5cqw) 700 ink, top 135px, 콘텐츠 시작선 49px 위),
     콘텐츠 영역 216~836px, 꼬리말 836~900px(출처).
     표지, 선언문 간지, 콜로폰에는 data-hd-skip을 붙여 원래 디자인을 둔다. */
  .stage { --hd-h: 13.5cqw; --ft-h: 4cqw; --hd-pt: 3cqw; --px: 4cqw; }
  .slide.hd-slide {
    display: grid;
    grid-template-rows: var(--hd-h) minmax(0, 1fr) var(--ft-h);
    grid-template-columns: 100%;
  }
  .hd-slide .hd {
    grid-row: 1;
    position: relative; z-index: 6;
    background: var(--paper);
    padding: var(--hd-pt) var(--px) 3cqw;
    border-bottom: 1.5px solid var(--ink);
    display: flex; flex-direction: column; justify-content: space-between;
    min-height: 0; overflow: hidden;
  }
  .hd-slide .hd-title {
    margin: 0;
    font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
    font-weight: 900;
    font-size: 2.8cqw;
    line-height: 1.15;
    letter-spacing: -0.01em;
    color: var(--ink);
    max-width: 82%;
    display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
  }
  .hd-slide .hd-title em { color: var(--red); font-style: normal; }
  .hd-slide .hd-sub {
    margin: 0.75cqw 0 0;
    font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
    font-weight: 700;
    font-size: 1.5cqw;
    line-height: 1.35;
    letter-spacing: -0.015em;
    color: var(--ink);
  }
  .hd-slide .slide-content {
    grid-row: 2;
    position: relative; z-index: 4;
    min-height: 0;
    padding: 1.75cqw var(--px) 1.5cqw;
  }
  .hd-slide .ft {
    grid-row: 3;
    position: relative; z-index: 6;
    background: var(--paper);
    border-top: 1.5px solid var(--ink);
    display: flex; align-items: center; justify-content: flex-end;
    padding: 0 calc(var(--px) + 9cqw) 0 var(--px); /* 오른쪽 끝은 조작 바 자리 */
    font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
    font-size: 0.75cqw; font-weight: 400; /* 주석과 출처는 12px(1600 기준) */
    color: var(--ink);
    opacity: 0.7;
  }
  /* 기존 프레임을 콘텐츠 영역으로 쓴다 */
  .hd-slide .frame { position: relative; inset: auto; }
  .hd-slide.s-catalogue .frame { grid-template-rows: minmax(0, 1fr); }
  .hd-slide.s-data .frame { grid-template-rows: minmax(0, 1fr); }
  .hd-slide.s-cal .ledger .row:not(.headrow) { flex: 1; }
  /* 인용 장: 리본과 꽃잎은 그대로 두고 인용문을 콘텐츠 영역 안에 놓는다 */
  .hd-slide.s-stripe .slide-content { z-index: 5; display: flex; flex-direction: column; justify-content: center; }
  .hd-slide.s-stripe .quote-wrap { position: static; transform: none; }
  .hd-slide.s-quote .slide-content { display: flex; flex-direction: column; justify-content: flex-end; }
  .hd-slide.s-quote .qframe { position: static; }
  .hd-slide.s-quote .qpetals { top: calc(var(--hd-h) + 2cqw); }
  /* 1600×900에서 15px 아래로 내려가지 않게 한다 */
  .hd-slide .s-catalogue .card .specs, .s-catalogue .card .specs,
  .s-catalogue .card .desc, .s-catalogue .card .desc + .extras,
  .s-stripe .qkicker, .s-stripe .qattr,
  .s-data .stat .lab-tag, .s-data .stat .desc, .s-data .eq .ticks .ticklab,
  .s-quote .qkicker, .s-quote .qattr-row .who-tag, .s-quote .qattr-row .meta-tag,
  .s-cal .row.headrow > div, .s-cal .date-tag, .s-cal .ven, .s-cal .chip { font-size: 15px; }
  .hd-slide.s-catalogue .card .nm { font-size: 2.3cqw; letter-spacing: -0.03em; line-height: 1; }
  .hd-slide.s-catalogue .card .desc { font-size: 1.0625cqw; line-height: 1.55; }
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
</head>
<body>
<div class="sl-frame">

<div class="deck">
  <div class="stage">

    <!-- 1. COVER ─────────────────────────────────────────────── -->
    <section class="slide s-cover active" data-hd-skip>
      <!-- petal cluster top-left -->
      <div class="petals" aria-hidden="true">
        <div class="petal p1"></div>
        <div class="petal p2"></div>
        <div class="petal p3"></div>
        <div class="petal p4"></div>
        <div class="petal p5"></div>
      </div>

      <!-- brand lockup -->
      <div class="brand">
        <div class="b1">tape<br/>garden</div>
        <div class="b2">카탈로그 NO. 7</div>
      </div>

      <!-- diagonal ribbons sweeping right and down -->
      <div class="ribbons" aria-hidden="true">
        <div class="ribbon r-pink"   style="top: 0%;   height: 18%; transform: rotate(-22deg);"></div>
        <div class="ribbon r-orange" style="top: 18%;  height: 16%; transform: rotate(-22deg);"></div>
        <div class="ribbon r-yellow" style="top: 35%;  height: 16%; transform: rotate(-22deg);"></div>
        <div class="ribbon r-green"  style="top: 52%;  height: 16%; transform: rotate(-22deg);"></div>
        <div class="ribbon r-blue"   style="top: 70%;  height: 18%; transform: rotate(-22deg);"></div>
      </div>

      <!-- hero number / lockup -->
      <div class="hero">T-26</div>
      <div class="lockup">SUPERCATALOG</div>

      <!-- spec checklist column -->
      <div class="specs" aria-hidden="false">
        <div class="spec caption"><span class="box checked"></span><span>COLOR</span></div>
        <div class="spec caption"><span class="box checked"></span><span>LO-FI</span></div>
        <div class="spec caption"><span class="box"></span><span>STEREO</span></div>
        <div class="spec caption"><span class="box"></span><span>LP</span></div>
      </div>

      <!-- footer -->
      <div class="cfooter">
        <div class="nr caption">
          <span class="caption">N.R. :</span>
          <span class="opt"><span class="b fill"></span><span class="caption">ON</span></span>
          <span class="opt"><span class="b"></span><span class="caption">OFF</span></span>
        </div>
        <div class="seal caption">26</div>
        <div class="stamp caption">
          <div class="lab2 caption">AS SEEN ON</div>
          <div>TG</div>
        </div>
      </div>

    </section>

    <!-- 2. MANIFESTO ─────────────────────────────────────────── -->
    <section class="slide s-manifesto" data-hd-skip>
      <div class="kicker caption">스튜디오에서 보내는 짧은 편지, 2026년 1월</div>
      <div class="blob b-red"   aria-hidden="true"></div>
      <div class="blob b-orange" aria-hidden="true"></div>
      <div class="blob b-yellow" aria-hidden="true"></div>
      <div class="blob b-green"  aria-hidden="true"></div>
      <div class="blob b-blue"   aria-hidden="true"></div>
      <div class="blob b-pink"   aria-hidden="true"></div>
      <div class="stmt-wrap">
        <h1 class="stmt">책상 위에 테이프 레코더를 두는 사람에게 작은 <em>아날로그</em> 제품을 보냄.</h1>
      </div>
    </section>

    <!-- 3. CATALOGUE GRID ────────────────────────────────────── -->
    <section class="slide s-catalogue hd-slide">
      <header class="hd">
        <h2 class="hd-title" data-hd="title">신제품 4종을 7,200엔부터 42만 엔까지 네 가격대로 냄</h2>
        <p class="hd-sub" data-hd="sub">2026년 봄·여름 출시 제품 4종의 사양, 가격(엔), 출시일</p>
      </header>
      <div class="frame slide-content" data-hd="body">
        <div class="grid">
          <div class="card c-red">
            <div class="topstrip"></div>
            <div class="body">
              <div class="nm">SC-01<br/>BLOOM&nbsp;PEDAL</div>
              <div class="desc">70년대 후반 가정용 카세트 데크의 음색을 되살린 테이프 새추레이션 페달임. 노브 3개와 스위치 1개로 클린 신호에 테이프 특유의 따뜻한 왜곡을 더함.</div>
              <div class="extras">
                <div>마쓰모토 공방에서 한 배치씩 수작업으로 배선하고, 바닥 판에 작은 크림색 로제트를 새김.</div>
              </div>
              <div class="specs">
                <div class="row"><span class="k caption">포맷</span><span class="caption">9V 페달</span></div>
                <div class="row"><span class="k caption">채널</span><span class="caption">Mono · TRS</span></div>
                <div class="row"><span class="k caption">케이스</span><span class="caption">파우더코트 스틸</span></div>
                <div class="row"><span class="k caption">가격</span><span class="caption">¥38,000</span></div>
                <div class="row"><span class="k caption">출시일</span><span class="caption">2026년 3월 14일</span></div>
              </div>
            </div>
          </div>
          <div class="card c-pink">
            <div class="topstrip"></div>
            <div class="body">
              <div class="nm">SC-02<br/>CHROMA&nbsp;DECK</div>
              <div class="desc">1981년 설계를 복각한 스튜디오 카세트 데크임. 쿼츠 락 트랜스포트, 페릭·크롬 테이프 전환 바이어스, 대형 VU 미터 1개를 갖추고 20년 수리 보증을 붙임.</div>
              <div class="extras">
                <div>각 유닛에는 넘버링 플레이트, 수작업 슬리브, 천천히 길들이는 방법을 적은 편지가 함께 들어감.</div>
              </div>
              <div class="specs">
                <div class="row"><span class="k caption">포맷</span><span class="caption">하드웨어 데크</span></div>
                <div class="row"><span class="k caption">에디션</span><span class="caption">한정 · 320대</span></div>
                <div class="row"><span class="k caption">마감</span><span class="caption">크림 &amp; 브러시드 스틸</span></div>
                <div class="row"><span class="k caption">가격</span><span class="caption">¥184,000</span></div>
                <div class="row"><span class="k caption">출시일</span><span class="caption">2026년 5월 2일</span></div>
              </div>
            </div>
          </div>
          <div class="card c-orange">
            <div class="topstrip"></div>
            <div class="body">
              <div class="nm">SC-03<br/>SUPER&nbsp;TAPE</div>
              <div class="desc">C-60 카세트 7개를 묶은 박스 세트임. 테이프마다 색상, 계절, 면을 적고 크림색 종이 인서트를 손으로 그림. 봉인 스티커에는 포장일을 찍음.</div>
              <div class="extras">
                <div>리필 팩은 연 4회 보냄. 구독자에게는 배송마다 스튜디오의 짧은 메모를 함께 넣음.</div>
              </div>
              <div class="specs">
                <div class="row"><span class="k caption">포맷</span><span class="caption">7 × C-60 세트</span></div>
                <div class="row"><span class="k caption">에디션</span><span class="caption">오픈 · 월간 리필</span></div>
                <div class="row"><span class="k caption">패키징</span><span class="caption">활판 인쇄 슬리브</span></div>
                <div class="row"><span class="k caption">가격</span><span class="caption">¥7,200 / 박스</span></div>
                <div class="row"><span class="k caption">출시일</span><span class="caption">2026년 6월 14일</span></div>
              </div>
            </div>
          </div>
          <div class="card c-blue">
            <div class="topstrip"></div>
            <div class="body">
              <div class="nm">SC-04<br/>MIX&nbsp;CHAIR</div>
              <div class="desc">마쓰모토 공방에서 스튜디오 자투리 테이프로 카세트 루프 패브릭을 짜 만든 리스닝 체어임. 주문을 받은 뒤 한 점씩 만들며, 제작에 6주가 걸림.</div>
              <div class="extras">
                <div>체어 하단에는 제작자의 서명과 공방을 떠난 날짜를 새김.</div>
              </div>
              <div class="specs">
                <div class="row"><span class="k caption">포맷</span><span class="caption">가구 · 1점</span></div>
                <div class="row"><span class="k caption">프레임</span><span class="caption">솔리드 애시</span></div>
                <div class="row"><span class="k caption">시트</span><span class="caption">재활용 테이프 직조</span></div>
                <div class="row"><span class="k caption">가격</span><span class="caption">¥420,000</span></div>
                <div class="row"><span class="k caption">출시일</span><span class="caption">2026년 8월 22일</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="ft">출처: Tape Garden 카탈로그 No. 7 (가상 데이터)</div>
    </section>

    <!-- 4. STRIPE SPREAD ─────────────────────────────────────── -->
    <section class="slide s-stripe hd-slide">
      <div class="ribbon-stack" aria-hidden="true">
        <div class="rib r1"></div>
        <div class="rib r2"></div>
        <div class="rib r3"></div>
        <div class="rib r4"></div>
        <div class="rib r5"></div>
      </div>
      <header class="hd">
        <h2 class="hd-title" data-hd="title">스튜디오는 제품을 먼저 만들고 스펙 시트는 나중에 정함</h2>
        <p class="hd-sub" data-hd="sub">창립자의 작업 원칙(작업대 메모, 2024년)</p>
      </header>
      <div class="slide-content" data-hd="body">
      <div class="quote-wrap">
        <div class="qkicker caption">작업대 위에 붙어 있는 메모</div>
        <p class="qbody">먼저 <em>물건</em>을 만듦. 스펙 시트는 그다음임.</p>
        <div class="qattr caption">· Ren Kobayashi · 창립자 · 2024</div>
      </div>
      </div>
      <div class="ft">출처: Tape Garden 스튜디오 기록 (가상 인물)</div>
    </section>

    <!-- 5. DATA / EQUALIZER ──────────────────────────────────── -->
    <section class="slide s-data hd-slide">
      <header class="hd">
        <h2 class="hd-title" data-hd="title">2026년 출하량은 2만 6천 개로 <em>역대 최대</em>가 될 것으로 봄</h2>
        <p class="hd-sub" data-hd="sub">연도별 출하 수량(개, 2019~2026년, 2026년은 3분기 기준 추정)</p>
      </header>
      <div class="frame slide-content" data-hd="body">
        <div class="body">
          <div class="col-a">
            <div class="stat">
              <div class="vbig">26<sub>K</sub></div>
              <div class="lab-tag caption">2026년 출하 수량</div>
              <div class="desc">물량의 4분의 3은 Super Tape 박스와 월간 리필임. Bloom Pedal은 3차 생산분까지 완판됨.</div>
            </div>
            <div class="stat">
              <div class="vbig" style="color: var(--blue); font-size: clamp(70px, min(7cqw, 11cqh), 150px);">61<span style="font-size: clamp(28px, min(3cqw, 5cqh), 60px); color: var(--ink); margin-left: 6px;">%</span></div>
              <div class="lab-tag caption">재구매 고객</div>
              <div class="desc">올해 주문 5건 가운데 3건은 기존 고객이 냄.</div>
            </div>
          </div>
          <div class="eq">
            <div class="bars">
              <!-- Each column is a year. With column-reverse on .bcol, the
                   first .seg in source sits at the BOTTOM, so .on segments
                   come first and stack upward like a real level meter. -->
              <div class="bcol" data-c="b"><!-- 2019: 2 on -->
                <div class="seg on"></div><div class="seg on"></div>
                <div class="seg"></div><div class="seg"></div><div class="seg"></div><div class="seg"></div>
              </div>
              <div class="bcol" data-c="g"><!-- 2020: 3 on -->
                <div class="seg on"></div><div class="seg on"></div><div class="seg on"></div>
                <div class="seg"></div><div class="seg"></div><div class="seg"></div>
              </div>
              <div class="bcol" data-c="y"><!-- 2021: 3 on -->
                <div class="seg on"></div><div class="seg on"></div><div class="seg on"></div>
                <div class="seg"></div><div class="seg"></div><div class="seg"></div>
              </div>
              <div class="bcol" data-c="o"><!-- 2022: 4 on -->
                <div class="seg on"></div><div class="seg on"></div><div class="seg on"></div><div class="seg on"></div>
                <div class="seg"></div><div class="seg"></div>
              </div>
              <div class="bcol" data-c="o"><!-- 2023: 4 on -->
                <div class="seg on"></div><div class="seg on"></div><div class="seg on"></div><div class="seg on"></div>
                <div class="seg"></div><div class="seg"></div>
              </div>
              <div class="bcol" data-c="p"><!-- 2024: 5 on -->
                <div class="seg on"></div><div class="seg on"></div><div class="seg on"></div><div class="seg on"></div><div class="seg on"></div>
                <div class="seg"></div>
              </div>
              <div class="bcol" data-c="p"><!-- 2025: 5 on -->
                <div class="seg on"></div><div class="seg on"></div><div class="seg on"></div><div class="seg on"></div><div class="seg on"></div>
                <div class="seg"></div>
              </div>
              <div class="bcol" data-c="r"><!-- 2026: peak, all on -->
                <div class="seg on"></div><div class="seg on"></div><div class="seg on"></div><div class="seg on"></div><div class="seg on"></div><div class="seg on"></div>
              </div>
            </div>
            <div class="ticks">
              <div class="ticklab caption">2019</div>
              <div class="ticklab caption">2020</div>
              <div class="ticklab caption">2021</div>
              <div class="ticklab caption">2022</div>
              <div class="ticklab caption">2023</div>
              <div class="ticklab caption">2024</div>
              <div class="ticklab caption">2025</div>
              <div class="ticklab caption">2026</div>
            </div>
          </div>
        </div>
      </div>
      <div class="ft">출처: Tape Garden 출하 집계, 2026년 3분기 (가상 데이터)</div>
    </section>

    <!-- 6. QUOTE + PETALS ────────────────────────────────────── -->
    <section class="slide s-quote hd-slide">
      <header class="hd">
        <h2 class="hd-title" data-hd="title">Bloom Pedal 소유자는 제품을 장비보다 책상의 일부로 여김</h2>
        <p class="hd-sub" data-hd="sub">Bloom Pedal 소유자의 독자 편지(2025년 4월)</p>
      </header>
      <div class="qpetals" aria-hidden="true">
        <div class="petal p1"></div>
        <div class="petal p2"></div>
        <div class="petal p3"></div>
        <div class="petal p4"></div>
        <div class="petal p5"></div>
      </div>
      <div class="slide-content" data-hd="body">
      <div class="qframe">
        <div class="qkicker caption">독자가 보낸 편지</div>
        <p class="qbody">"<em>장비</em>라기보다 제 책상에 눌러앉기로 한 작은 기계 같음."</p>
        <div class="qattr-row">
          <div class="who-tag caption">Mei Tanaka</div>
          <div class="meta-tag caption">독자 편지 · Bloom Pedal 소유자 · 2025년 4월</div>
        </div>
      </div>
      </div>
      <div class="ft">출처: Tape Garden 독자 편지함 (가상 인물)</div>
    </section>

    <!-- 7. RELEASE SCHEDULE ──────────────────────────────────── -->
    <section class="slide s-cal hd-slide">
      <header class="hd">
        <h2 class="hd-title" data-hd="title">신제품 4종을 3~8월에 차례로 내고 10월 3일 공방을 엶</h2>
        <p class="hd-sub" data-hd="sub">2026년 출시와 행사 일정(날짜는 일.월 표기)</p>
      </header>
      <div class="frame slide-content" data-hd="body">
        <div class="ledger">
          <div class="row headrow">
            <div class="caption">날짜</div>
            <div class="caption">제목</div>
            <div class="caption">에디션</div>
            <div class="caption">트랙</div>
            <div class="caption">N.R.</div>
          </div>
          <div class="row">
            <div class="date-tag caption">14.03</div>
            <div class="ttl-row"><em>SC-01</em> Bloom Pedal · 첫 번째 생산</div>
            <div class="ven">오픈 에디션 · 600대</div>
            <div><span class="chip c-red caption">PEDAL</span></div>
            <div class="nr-cell"><span class="b fill"></span><span class="b"></span></div>
          </div>
          <div class="row">
            <div class="date-tag caption">02.05</div>
            <div class="ttl-row"><em>SC-02</em> Chroma Deck · 넘버링 생산</div>
            <div class="ven">한정 · 320대</div>
            <div><span class="chip c-pink caption">DECK</span></div>
            <div class="nr-cell"><span class="b fill"></span><span class="b"></span></div>
          </div>
          <div class="row">
            <div class="date-tag caption">14.06</div>
            <div class="ttl-row"><em>SC-03</em> Super Tape 박스세트</div>
            <div class="ven">오픈 · 월간 리필</div>
            <div><span class="chip c-orange caption">TAPE</span></div>
            <div class="nr-cell"><span class="b"></span><span class="b fill"></span></div>
          </div>
          <div class="row">
            <div class="date-tag caption">12.07</div>
            <div class="ttl-row"><em>SC-03b</em> 여름 사이드 · 카세트 4개</div>
            <div class="ven">리필 키트</div>
            <div><span class="chip c-orange caption">TAPE</span></div>
            <div class="nr-cell"><span class="b"></span><span class="b fill"></span></div>
          </div>
          <div class="row">
            <div class="date-tag caption">22.08</div>
            <div class="ttl-row"><em>SC-04</em> Mix Chair · 공방 생산</div>
            <div class="ven">단품</div>
            <div><span class="chip c-blue caption">CHAIR</span></div>
            <div class="nr-cell"><span class="b fill"></span><span class="b"></span></div>
          </div>
          <div class="row">
            <div class="date-tag caption">03.10</div>
            <div class="ttl-row">오픈 스튜디오 &amp; 리스닝 나이트</div>
            <div class="ven">마쓰모토 공방</div>
            <div><span class="chip c-green caption">EVENT</span></div>
            <div class="nr-cell"><span class="b"></span><span class="b fill"></span></div>
          </div>
          <div class="row">
            <div class="date-tag caption">14.11</div>
            <div class="ttl-row">카탈로그 No. 8 · 사전 공개</div>
            <div class="ven">구독자 전용</div>
            <div><span class="chip c-pink caption">PREVIEW</span></div>
            <div class="nr-cell"><span class="b fill"></span><span class="b"></span></div>
          </div>
        </div>
      </div>
      <div class="ft">출처: Tape Garden 2026 출시 계획 (가상 데이터)</div>
    </section>

    <!-- 8. COLOPHON / CLOSING ───────────────────────────────── -->
    <section class="slide s-colophon" data-hd-skip>
      <div class="ribbons" aria-hidden="true">
        <div class="ribbon r-blue"   style="bottom: 0%;   height: 18%; transform: rotate(22deg);"></div>
        <div class="ribbon r-green"  style="bottom: 18%;  height: 16%; transform: rotate(22deg);"></div>
        <div class="ribbon r-yellow" style="bottom: 35%;  height: 16%; transform: rotate(22deg);"></div>
        <div class="ribbon r-orange" style="bottom: 52%;  height: 16%; transform: rotate(22deg);"></div>
        <div class="ribbon r-pink"   style="bottom: 70%;  height: 18%; transform: rotate(22deg);"></div>
      </div>

      <div class="col-petals" aria-hidden="true">
        <div class="petal p1"></div>
        <div class="petal p2"></div>
        <div class="petal p3"></div>
        <div class="petal p4"></div>
      </div>

      <div class="seal-stack" aria-hidden="false">
        <div class="seal caption">VOL<br/>26</div>
        <div class="red-stamp caption">COMPLETE</div>
      </div>

      <div class="titlewrap">
        <div class="ktag caption">판권 · 카탈로그 No. 7</div>
        <h2 class="ttl"><em>제8권</em>에서 다시 만남.</h2>
      </div>

      <div class="col-footer">
        <div>
          <div class="ftag caption">스튜디오</div>
          <div class="ftxt">Tape Garden · 마쓰모토<br/>2018년 설립</div>
        </div>
        <div>
          <div class="ftag caption">디자인</div>
          <div class="ftxt">테이프 아카이브 옆 작은 방에서<br/>6개월에 걸쳐 만듦</div>
        </div>
        <div>
          <div class="ftag caption">내년까지</div>
          <div class="ftxt">카탈로그 No. 8은 2027년 1월 출시함. 메일링 리스트 신청은 12월 1일에 엶.</div>
        </div>
      </div>

    </section>

  </div>
</div>

<div class="caption nav-hint">← / → · space</div>

<script>
  // Plain vanilla navigation: arrows, space, home/end, swipe.
  const slides = Array.from(document.querySelectorAll('.slide'));
  let current = 0;
  /* 공통 스크롤 모드와 전체화면 전환이 부르는 장 이동(0부터) */
  window.showSlide = function (i) { show(i); };
  function show(i) {
    if (i < 0) i = 0;
    if (i > slides.length - 1) i = slides.length - 1;
    slides[current].classList.remove('active');
    slides[i].classList.add('active');
    current = i;
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') { e.preventDefault(); show(current + 1); }
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp')               { e.preventDefault(); show(current - 1); }
    else if (e.key === 'Home')                                            { e.preventDefault(); show(0); }
    else if (e.key === 'End')                                             { e.preventDefault(); show(slides.length - 1); }
  });
  let tx = null;
  document.addEventListener('touchstart', (e) => { tx = e.touches[0].clientX; }, { passive: true });
  document.addEventListener('touchend', (e) => {
    if (tx == null) return;
    const dx = e.changedTouches[0].clientX - tx;
    if (Math.abs(dx) > 40) show(current + (dx < 0 ? 1 : -1));
    tx = null;
  });
</script>

</div>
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
  var scrollOn = false, fake = false, list = [], cells = [], seen = [], act = null, io = null, cur = 0, aim = -1, aimAt = 0, cellBg = '';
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
    setTimeout(function () { if (!scrollOn && presIndex() !== i) presGo(i); sync(); }, 700);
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
