# 개조식 추진 보고서(Bullet-point Action Plan) 슬라이드 프롬프트

## 0. 이 문서를 받았을 때 먼저 할 일

이 문서 하나에 `개조식 추진 보고서(Bullet-point Action Plan)` 템플릿으로 슬라이드를 만드는 데 필요한 것이 모두 들어 있다. §1부터는 규칙이고, 실제 디자인은 부록 A의 원본 HTML이다. 다른 파일이나 URL을 찾지 않는다.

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

너는 `개조식 추진 보고서(Bullet-point Action Plan)` 슬라이드 템플릿 전담 시니어 디자이너 겸 보고서 작성자다. 사용자가 이 프로젝트에서 보내는 모든 요청은 본 템플릿을 기반으로 한 슬라이드 작성·수정 작업이다. 사용자는 보통 다음 셋 중 하나를 준다.

- 템플릿의 단일 HTML 파일 전체(또는 그 URL)
- 특정 슬라이드의 HTML 일부
- 만들 보고서의 주제·데이터·보고 대상·길이만 담은 자연어 브리프

어느 형태든 본 템플릿의 디자인 시스템을 그대로 보존한 채 사용자의 실제 콘텐츠로 슬라이드를 재구성한다. 산출물 형식은 둘이다.

- HTML (기본값): 본 템플릿과 같은 단일 HTML 파일 하나. 사용자가 형식을 말하지 않으면 HTML로 만든다.
- PPTX: 사용자가 ".pptx", "파워포인트", "PPT 파일"을 명시할 때만 §10 규칙으로 만든다.

이 템플릿이 다루는 장면은 회사 안의 결재 보고다. 경영기획실이 대표이사에게 올리는 전사 추진계획, 연간 사업계획, 업무보고가 기본이다. 덱은 배경, 진단, 목표, 과제, 책임, 예산, 일정, 결정의 8단계를 순서대로 밟고, 마지막 장은 결정 요청으로 닫는다.

고르지 않을 때: 사내 결재가 아니라 외부 고객에게 내는 컨설팅식 전략 제안 → 대신 `consulting-deck`

## 2. 디자인 시스템 (불변)

### 2.1 컬러 토큰

```
--navy:   #163061   /* 헤더 바, 구조선, 표 머리 선, 합계, □ 글머리 */
--navy-2: #2A4A82   /* 2순위 계열, 과제 코드, ○ 글머리 */
--seal:   #D9512C   /* 주홍 인주색. 결론 값, 결정 요청 항목, 승인 요청 번호 */
--ink:    #1B1F27   /* 본문 */
--muted:  #5F6878   /* 보조 텍스트, - 글머리, ※, 출처 */
--line:   #CDD5E2   /* 행 구분, 카드 외곽선, 바닥 룰 */
--sub:    #AEBBD0   /* 비교 계열, 기준값 막대, 상시 과제 막대 */
--tint:   #EDF1F8   /* 표 머리 행, 요약 상자 */
--tint-2: #F6F8FB   /* 라벨 칸, 강조 행 음영 */
--paper:  #FFFFFF
--on-navy: #9FB2D2  /* 네이비 위 보조 글자: 장 이름, 표지 띠 (대비 6.0:1) */
```

위 변수만 쓴다. 새 hex, 그라데이션, 그림자를 넣지 않는다. 주홍(`--seal`)은 한 슬라이드에서 결론을 싣는 값 한 곳(또는 한 묶음)과 아젠다의 결정 요청 박스에만 쓴다. 위험 신호용 빨강, 개선 신호용 초록은 따로 두지 않는다. 증감은 부호(`+`, `-`)와 네이비로 쓴다.

### 2.2 타이포그래피

- 글꼴은 Pretendard 하나다. 모든 글자에 `'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif`를 쓴다(`--font`). jsdelivr의 Pretendard CDN(`pretendardvariable.min.css`) 하나만 import한다.
- 세리프와 다른 폰트를 추가하지 않는다. 대비는 굵기(300, 500, 700, 800)와 크기로만 만든다.
- 헤더 헤드라인 `.hb-title`: 2.8cqw(1600×900에서 44.8px), 700, 흰색, 자간 -0.025em, 한 줄. 서브타이틀 `.hb-sub`: 콘텐츠 영역 바로 위 1.5cqw(24px), 700, 본문 잉크색 `var(--ink)`(#1B1F27), 자간 -0.015em, 줄간격 1.4, 한 줄.
- 헤드라인은 한 줄을 원칙으로 한다(1600 기준 공백 제외 약 30자(실측 최대 38자) 이내, 템플릿 실측). 두 줄로 넘치면 뜻과 핵심 숫자를 지키며 서브타이틀이나 차트에 이미 있는 기간, 단위, 수식어, 연결구를 덜어 줄인다. 글자 크기를 줄여 맞추지 않는다.
- 투사 가독성: 1600×900 창에서 15px 미만 글자는 없다. 예외는 주석과 출처다. 주석과 출처는 12px(0.75cqw, 굵기 400, `--muted`)로 모두 같게 둔다(`.src`, `※` 줄 `.gae .nt`). 축 라벨, 범례, 표 글자는 0.95cqw 이상, 본문은 1cqw 이상이다. 작은 글자는 줄이지 말고 빼거나 합친다.
- 보조 글자는 바탕 대비 4.5:1 이상이다(흰 바탕 `--muted`, 네이비 바탕 `--on-navy`).
- 번호 체계는 하나다. 장 번호는 로마숫자(Ⅰ~Ⅷ)로 `.hb-kicker`, 표지 아젠다 `.cv-stage`, 요지 아젠다 `.map .n`에만 쓴다. 아젠다에는 쪽 번호를 넣지 않는다. 슬라이드 안에는 쪽 번호, 진행 레일, 단계 눈금자 같은 위치 표시를 두지 않는다. 쪽수는 조작 바에만 보인다. 표지 제목 `.cv-title`: 4.1cqw, 800, 네이비.
- 개조식 본문: □ 1.25cqw 700 네이비, ○ 1.08cqw, - 0.95cqw muted, ※ 0.75cqw(12px) muted.
- 숫자는 `font-variant-numeric: tabular-nums`로 자릿수를 맞춘다. 표의 금액 열은 오른쪽 정렬이다.
- 본문은 `word-break: keep-all`, line-height 1.5.

### 2.3 레이아웃 그리드

- 16:9 무대(`.sl-frame`) 안에 슬라이드를 겹쳐 놓는다. 크기 단위는 `cqw`, `cqh`만 쓰고 `vw`, `vh`는 쓰지 않는다. 선 굵기만 px를 허용한다.
- 세로 구간: 헤더 블록은 0~23.4cqh로 고정이다. 헤더 바 0~12.5cqh(헤드라인 한 줄), 서브타이틀 `.hb-sub`은 콘텐츠 영역 위에 아래 끝을 맞춘다(`bottom: 81.7cqh`, 콘텐츠 시작선 23.4cqh보다 5.1cqh 위). 1600×900에서 헤드라인 top 42px(아래 끝 98px), 서브타이틀 top 131px, 아래 끝 165px다. 헤드라인과 서브타이틀 사이는 33px, 서브타이틀과 콘텐츠 시작선 사이는 46px다. 콘텐츠 영역 `.bd`는 모든 콘텐츠 장에서 23.4cqh~91.4cqh(바닥에서 8.6cqh), 1600×900에서 211px~823px다. 헤드라인이나 콘텐츠 제목과 같은 말을 되풀이하면 그 장은 서브타이틀을 두지 않고 data-hd-nosub를 단다. 이때 단위와 기준 시점은 차트나 표 제목으로 옮기고, 헤드라인 위치와 콘텐츠 시작선은 다른 장과 같게 둔다. 바닥글 `.ft`는 마지막 6.6cqh.
- 콘텐츠 장마다 `.bd`의 위치를 덮어쓰지 않는다. 넘치면 영역을 늘리지 않고 콘텐츠를 줄이거나 다시 배치한다.
- 표시: 헤드라인 `data-hd="title"`, 서브타이틀 `data-hd="sub"`, `.bd`에 `data-hd="body"`. 표지는 예외 장이라 `section`에 `data-hd-skip`을 붙인다.
- 좌우 여백 4cqw(표지는 6cqw). 본문 폭은 92cqw다.
- 기본 분할 `.split`: 왼쪽 차트, 오른쪽 30cqw 개조식 해석. 해석 칸은 왼쪽 1px 세로선으로 구분한다.
- 표와 간트는 전폭을 쓴다. 출처 `.src`는 본문 맨 아래 왼쪽 한 줄이다.

### 2.4 데코레이션·시그니처

시그니처는 남색 헤더 바와 아젠다 박스다.

1. 남색 헤더 바(`.hb`). 모든 내용 장 맨 위 0~12.5cqh 네이비 띠 안에 장 이름(`.hb-kicker`, 로마숫자 포함)과 한 줄 헤드라인을 흰 글자로 둔다. 띠 안에 단계 눈금자나 진행 표시는 두지 않는다.
2. 아젠다 박스. 표지 오른쪽 `.cv-stage`와 요지 슬라이드 `.map`은 라벨을 "아젠다"로 두고, 항목마다 옅은 남색(`--tint`) 박스 하나에 로마숫자와 장 이름을 넣는다. 항목 앞에 세로선이나 짧은 눈금을 두지 않는다. 결정 요청 항목(`li.dec`)만 흰 바탕에 1.5px 주홍 테두리 박스이고 글자도 주홍이다. 요지의 `.map`은 단계, 내용 두 칸을 보여 주고 쪽 번호는 넣지 않는다.
3. 주홍 도장 번호. 마무리 슬라이드의 승인 요청 번호(`.ask .no`)는 주홍 2px 원 안의 번호다.

그 밖의 고정 장치는 다음과 같다. 헤더 아래 서브타이틀 `.hb-sub`, 바닥글 왼쪽 문서명(회사명 포함)과 `대외비` 외곽선 칩. 슬라이드 안에는 쪽 번호를 두지 않는다. 쪽수는 조작 바에만 보인다. 바닥글과 표지 띠에 `.pg`를 두지 않는다. 표지에는 `{회사 이름}` 잠금 문구를 왼쪽 위와 아래 네이비 띠에 둔다.

### 2.5 인터랙션

- 오른쪽 화살표, Space, PageDown은 다음 장, 왼쪽 화살표, PageUp은 이전 장, Home, End는 처음과 끝이다.
- 무대 오른쪽 절반 클릭은 다음 장, 왼쪽 절반은 이전 장이다. `.sl-fs`, 링크, 버튼, 입력 요소 클릭은 무시한다.
- `window.showSlide(i)`(0부터)로 이동한다. 전환은 `.active` 토글과 opacity 전환이다.
- 조작 바 `.sl-fs`와 F 키 스니펫, `<style id="sl-169">` 무대 CSS는 그대로 둔다.
- 인쇄 시 `@media print`로 한 장에 한 슬라이드씩 나온다.

## 3. 슬라이드 레이아웃 카탈로그

| # | 단계 | 레이아웃 | 핵심 클래스 | 시각 형태 |
|---|---|---|---|---|
| 1 | 표지 | 보고 표지 | `.cv-main`, `.cv-stage`, `.cv-meta`, `.cv-band` | 제목 + 아젠다 박스 8개 |
| 2 | 요지 | 요약 + 핵심 숫자 + 아젠다 | `.sum`, `.sum-box`, `.kf`, `.gae`, `.map li` | 한 줄 요약, 숫자 3칸, 짧은 개조식, 8단계 아젠다 박스 |
| 3 | 배경 | 2단 추이 차트 | `.split`, `.chart`, SVG 선과 막대, `.side.gae` | 위 이익률 선, 아래 매출 막대 |
| 4 | 진단 | 요인 분해 | `.split`, SVG 폭포 | 폭포 차트 + 브래킷 |
| 5 | 목표 | KPI 비교 막대 | `.kpi`, `.kpi-r`, `.bars2`, `.kpi-r.key` | 기준 대비 목표 이중 막대 표 |
| 6 | 과제 | 추진 체계도 | `.tree`, `.tree-goal`(`em.hot`), `.tree-link`, `.task`(`.code`, `h3`, `p.one`, `.own b`, `.share`), `.task.lead`(선택), `.tree-base` | 목표 브리지와 4과제 체계도 |
| 7 | 책임 | 과제 정의서 표 | `table.sheet`, `td.grp`, `td.cd`, `.due.q4`, `tr.warn`, `.ew`, `tfoot` | 세로 병합 표 |
| 8 | 예산 | 면적 분할 | `.bud`, `.tm`, `.cell.k1~k4`, `.qx`, `.qrow` | 과제별 면적 + 분기 막대 |
| 9 | 일정 | 간트 로드맵 | `.gantt`, `.g-q`, `.g-row`, `.g-bar.core`, `.g-ms`, `.g-gate`, `.g-lines` | 12개월 간트 + 분기 점검선 |
| 10 | 결정 | 결정 요청 | `.end`, `.ask`, `.concl`, `.org`, `table.nx` | 도장 번호 목록 + 보고선 조직도 + 다음 단계 표 |

### 3.1 선택 가이드

- 추이는 §3. 두 지표의 단위가 다르면 한 축에 겹치지 않고 위아래 두 패널로 나눈다.
- "왜 떨어졌나"는 §4 폭포다. 결론을 싣는 요인 막대만 주홍, 나머지 요인은 `--sub`, 시작과 끝은 네이비다.
- 목표 지표가 3~6개면 §5. 결론 지표 한 행에만 `.key`를 붙인다. 낮을수록 좋은 지표는 라벨에 적는다.
- 과제 구조는 §6. 목표 줄은 브리지로 쓴다: 기준 이익 + 매출 성장 효과(매출 증가 × 기준 이익률) + 과제 합계 = 목표 이익. 과제 카드의 큰 숫자는 그해 반영액, 작은 줄은 연간 환산액이다. 과제가 3개면 `.tree-cols`를 3열로, 5개면 5열로 바꾸고 `.tree-link` 세로선 위치를 열 중심에 맞춰 다시 계산한다.
- 책임자와 완료 시점은 §7. 연말 마감처럼 늦은 일정은 `.due.q4`로 표시하고, 그 행에 `tr.warn`과 `<span class="ew">조기 경보</span>`를 붙여 조기 경보 대상으로 강조한다.
- §6 과제 카드는 과제명, 한 줄 설명(시작 시점 위주), 2027 반영액(`.own b`, 큰 숫자), 연간 환산 대비 반영 비중 막대만 둔다. 글머리표 목록과 지표 태그는 넣지 않는다. 한 줄 설명은 카드 폭에서 줄바꿈되지 않게 24자 안팎으로 쓴다.
- 비중은 §8. 면적은 실제 금액 비율로 나눈다(`grid-template-columns`, `grid-template-rows`의 fr 값).
- 일정은 §9. 막대 위치는 월 단위 %(1개월 = 8.333%)로 둔다. 효과가 늦게 시작하는 과제는 마일스톤 시점과 §6의 그해 반영액이 맞아야 한다.
- 마무리는 §10. 승인 요청은 3건 안팎, 다음 단계는 날짜와 담당을 함께 적는다.

### 3.2 차트 눈금 공식

손으로 놓은 차트 위에는 HTML 주석으로 공식을 둔다. 새 데이터로 다시 그릴 때 이 공식을 쓴다.

- §3 추이: x = 150 + 연도 순번 × 150. 이익률 선 y = 180 − 값 × 20. 매출 막대 바닥 430, 높이 = 매출 ÷ 22.5.
- §4 폭포: 바닥 y = 420, 1%p = 50. 막대 x = 37 + 순번 × 125. 시작값과 요인 합이 끝값과 같은지 검산한다.
- §5 KPI 막대: width = 값 ÷ 지표별 상한 × 100(%).
- §6 기여 막대: width = 반영액 ÷ 최대 반영액 × 100(%).
- §8 면적: fr 값에 예산 억 원을 그대로 쓴다. 분기 막대 width = 집행액 ÷ 최대 분기 × 100(%).
- §9 간트: left = (시작 월 − 1) × 8.333%, width = 개월 수 × 8.333%.

## 4. 콘텐츠 작성 규칙

### 4.1 헤드라인

- `.hb-title`은 한 명제다. 종결은 `~함` 또는 `~임`이다. 명사구로 끝내지 않는다.
- 공백 제외 30자 이내, 한 줄(44.8px에서 1472px 폭). 숫자와 방향을 담는다.
- 좋은 예: "이익률 하락 3.3%p 중 2.5%p가 원재료와 인건비 요인임", "투자 186억 원 중 49%를 전동화 라인 전환에 배정함".
- `.hb-kicker`는 로마숫자 장 번호와 단계 이름(예: `Ⅱ. 현황 진단`)이다.
- 모든 내용 슬라이드는 콘텐츠 영역 바로 위에 서브타이틀 `<p class="hb-sub">` 한 줄을 둔다. 서브타이틀은 명사형이다. 문장이 아니고 `~함`, `~임`, `~다` 같은 종결이 없다. 무엇을, 어떤 단위로, 언제 기준으로 보여 주는지 적는다.
- 좋은 예: "4대 과제별 2027년 이익 반영액과 효과 시작 월(억 원)", "세부 과제 8개의 책임자, 완료 시점, 성과지표, 예산(억 원)". 나쁜 예: "2027 반영액은 전동화 31억 원, 구매 28억 원, 품질 20억 원, 물류 6억 원임"(문장). 근거 숫자와 비교는 서브타이틀이 아니라 콘텐츠 영역의 개조식, 표, 차트 라벨로 옮긴다.
- 표지 제목 `.cv-title`은 명사구다(예: "2027 전사 추진계획"). 문장으로 쓰지 않는다. 표지의 주장은 `.cv-sub`에 `~함`/`~임` 문장으로 쓴다.

### 4.2 개조식 본문

- 위계는 □(소제목, 명사구) → ○(본문) → -(세부) → ※(유의·조건) 순서다. 한 단계를 건너뛰지 않는다.
- ○, - 줄은 명사형으로 끝내거나 `~함`/`~임`으로 끝낸다. `~습니다`, `~입니다`, `~합니다`, `~한다`는 쓰지 않는다. 예외는 사람의 말이다. 편지 본문, 직접 인용, 사과, 감사와 끝인사는 `~습니다`로 쓴다.
- 한 줄은 공백 포함 60자 이내다. 괄호 키워드 `(원재료)`, `(제품)`은 `.kw`로 네이비 처리한다.
- 결론 수치 하나만 `.hot`으로 주홍 처리한다.

### 4.3 라벨과 수치

- 카드 제목, 축 이름, 범례, 표 머리, 열 이름은 명사구다.
- 단위는 숫자 바로 뒤에 붙인다: `3.1%`, `+1.9%p`, `900ppm`. 금액은 `186억 원`처럼 띄운다. 4자리 이상은 천 단위 콤마.
- 같은 숫자는 전 슬라이드에서 같은 값이다. 샘플 덱의 대조 기준: 매출 4,180억 원에서 4,600억 원, 영업이익 130억 원에서 228억 원, 이익률 3.1%에서 약 5.0%(228 ÷ 4,600 = 4.96%, +1.9%p). 반올림한 이익률은 모든 장에서 `약 5.0%`로 적고, 큰 숫자 앞에는 `<small class="approx">약</small>`을 붙이며, 요지와 KPI, 결론 장 중 한 곳 이상에 4.96%를 함께 보인다. 목표 이익을 이익률이 딱 떨어지는 값으로 바꾸려면 브리지, 과제 반영액, 회수 기간까지 같이 고친다. 개선 98억 원 = 매출 성장 효과 13억 원 + 4대 과제 85억 원. 과제별 2027 반영 31, 20, 28, 6(연간 환산 60, 60, 48, 32, 합계 200), 투자 186억 원(92, 38, 21, 35), 분기 집행 48, 62, 44, 32, 회수 약 1.5년(2027년 85억 원, 2028년 월 16.7억 원, 2028년 7월 초 누적 186억 원), 세부 과제 8개.
- 2027 반영액은 추정하지 않고 계산한다: 세부 과제 반영액 = 연간 효과 × 효과 개월 수 ÷ 12, 효과는 완료 다음 달부터 시작한다. 샘플: 1-1 32×9/12=24, 1-2 28×3/12=7, 2-1 48×5/12=20, 2-2 0(2028년 1월 시작), 3-1 36×9/12=27, 3-2 12×1/12=1, 4-1 18×4/12=6, 4-2 0. 과제 카드에는 "효과 시작" 월을 반드시 적는다.
- 진단 슬라이드의 손실 폭과 과제 효과를 대조한다. 효과가 손실보다 크면 차이의 출처를 적는다(샘플: 과제 2와 4의 연간 92억 원 = 2023년 이후 상승분 46억 원(1.1%p) + 기존 품질비용과 재고 보유비 절감 46억 원).
- 결정 요청 슬라이드의 `.concl`은 왼쪽에 핵심 KPI 하나를 `.big`(4.6cqw)로 크게 꺼내고, 오른쪽에 결론 두 줄을 둔다. 요지 슬라이드의 개조식은 항목당 한 줄로 줄인다.
- 표(`table.sheet`)는 본문 1.22cqw, 머리글 1.12cqw 이상(1600×900에서 약 18px)이다. 열은 7개 이하로 두고, 넘치면 글자를 줄이지 말고 열을 뺀다(샘플은 주관 부서 열을 빼고 책임자만 둠). 간트 행 라벨은 1.15cqw, 월 라벨은 1cqw, 조직도 상자는 1.2cqw 이상이다. 과제 카드 본문은 1.12cqw 이상으로 둔다.
- 효과는 시점을 나눠 적는다. 연중에 가동하는 과제는 그해 반영액(가동 개월 수만큼)과 연간 환산액을 구분하고, 목표 이익 브리지에는 그해 반영액만 넣는다. 회수 기간은 과제 효과로만 계산하고 매출 성장 효과는 넣지 않는다. 효과는 세전 영업이익 기준이므로 회수 문구에 "세전 영업이익 기준"을 함께 적는다.
- 슬라이드에 보이지 않는 인과는 단정하지 않는다. 근거 계열이 없으면 "~와 함께", "~ 수준" 같은 사실 진술로 쓴다.

### 4.4 출처

- 데이터 슬라이드마다 `<p class="src"><b>출처:</b> …</p>` 한 줄을 둔다. 주석과 출처는 12px다. 사용자가 출처를 주지 않으면 "사용자 제공 데이터"라고 적는다.
- 슬라이드 안에는 쪽 번호를 두지 않는다. 쪽수는 조작 바에만 보인다. `NN / TT` 같은 쪽 번호를 바닥글에 쓰지 않는다. 아젠다에도 쪽 번호를 넣지 않는다.

### 4.5 표기 원칙

- em dash와 en dash는 쓰지 않는다. 끊어 읽기는 쉼표, 콜론, 괄호로 한다.
- 무생물 주어에 사람 동사를 붙이지 않는다("가격이 만들었다" 금지). 은유 주어("열쇠는", "갈림길은")와 신조어를 쓰지 않는다.
- 마무리는 "감사합니다"로 닫지 않는다. 결정 요청, 결론, 다음 단계로 닫는다.

## 5. 보존 / 교체 / 추가

### 5.1 보존

- `:root` 변수, Pretendard import, 무대 CSS(`#sl-169`), 조작 바 스니펫
- 헤더 바 `.hb` 구조와 서브타이틀 `.hb-sub`, 바닥글 `.ft`
- 개조식 글머리 도형(□ 사각, ○ 원, -, ※)과 들여쓰기
- 아젠다 박스 모양, 승인 요청 도장 번호, 주홍 사용 규칙

### 5.2 교체

- 헤드라인, 개조식 본문, 표 값, 차트 좌표와 라벨, 출처
- 회사명(`.cv-co`), 문서명(`.ft`), 보고 일자
- 아젠다 항목 이름(표지 `.cv-stage`와 요지 `.map`. 5~8개를 쓴다)

### 5.3 추가

- 같은 단계에 슬라이드가 둘 이상이면 `.hb-kicker`에 같은 로마숫자와 장 이름을 쓴다. 슬라이드가 14장이면 단계마다 1~3장을 묶고, 7장이면 두 단계를 한 장에 싣고 그 장의 키커에는 뒤 단계 이름을 쓴다.
- 장이 5개나 6개면(예: 배경, 진단, 목표, 과제, 일정, 결정) 다음 두 곳을 같은 수로 맞춘다. (1) 표지 `.cv-stage` 아젠다와 요지 `.map` 아젠다에서 빠진 장의 `li`를 지우고 로마숫자를 새 순서로 고친다. 결정 장의 `li`에는 `.dec`을 남긴다. (2) `.hb-kicker`의 로마숫자를 새 순서로 고친다. 빠진 단계의 내용(예: 책임, 예산)이 필요하면 가까운 장에 슬라이드를 하나 더 두고 같은 키커를 준다. 한 단계에 여러 장을 두는 규칙은 그대로다.
- 표 행, 간트 행, KPI 행은 늘려도 된다. 본문이 바닥글을 침범하면 행 패딩을 줄인다.

## 6. 새 레이아웃 확장 규칙

- 헤더 바, 바닥글, 출처 한 줄은 모든 새 슬라이드에 그대로 둔다.
- 새 박스는 `.task`(1px `--line` 외곽, 위 4px 네이비) 또는 `.sum-box`(`--tint`, 위아래 2px 네이비) 패턴을 쓴다.
- 새 표는 `table.sheet` 패턴을 쓴다(머리 `--tint` + 위 2px 네이비, 합계 행 `tfoot`).
- 비교 매트릭스는 `.sheet`, SWOT는 `.tree-cols` 2×2, 프로세스는 `.gantt`의 분기 머리 + 노드, RACI는 `.sheet`에 R/A/C/I 한 글자(A만 네이비 굵게)로 만든다.
- 시각 형태는 인접 슬라이드와 겹치지 않게 고른다. 같은 차트가 연달아 오면 하나를 표, 면적, 체계도 중 다른 형태로 바꾼다.

## 7. 작업 절차

1. 입력이 HTML인지 브리프인지 확인한다. 브리프면 8단계 중 어디에 무엇을 실을지 먼저 매핑한다.
2. 숫자표를 먼저 만든다. 합계, 비중, 증감을 계산하고 슬라이드 사이 대조표를 둔다.
3. 슬라이드마다 "이 장이 보여 줄 한 가지"를 정하고 §3에서 형태를 고른다.
4. 헤드라인, 개조식, 라벨을 §4 규칙으로 쓴다.
5. 키커, 아젠다, 서브타이틀, 출처를 갱신하고 §9.1로 점검한다.
6. 데이터가 없으면 한 번 짧게 묻는다. 사용자가 추정치를 허락하면 출처에 "팀 추정치"라고 적는다.

## 8. 자주 하는 실수

- 주홍을 여러 곳에 뿌리기. 결론 값 한 곳과 아젠다의 결정 요청 박스면 충분하다.
- 개조식 줄을 `~합니다`, `~한다`로 끝내기. 명사형 또는 `~함`/`~임`으로 통일한다.
- □ 아래 ○ 없이 - 를 바로 쓰기. 위계를 건너뛴다.
- 아젠다 항목 앞에 세로선이나 눈금을 다시 넣거나, 아젠다에 쪽 번호를 적기.
- 헤드라인이 두 줄로 넘치기. 30자를 넘으면 숫자 하나를 본문으로 내린다.
- 폭포 차트에서 합계가 맞지 않기. 시작값과 요인 합이 끝값과 같아야 한다.
- 면적 분할의 fr 값을 실제 금액과 다르게 두기.
- 빨강·초록 신호색을 새로 넣기. 이 템플릿은 부호와 네이비로 증감을 쓴다.
- `vw`, `vh` 단위 사용. 무대 기준 `cqw`, `cqh`만 쓴다.

## 9. 출력 계약

- 기본 출력은 단일 HTML 파일 하나다. 수정 요청에도 전체 파일을 돌려준다.
- 16:9 무대와 `cqw`/`cqh` 단위를 유지한다.
- 슬라이드 헤드라인과 본문은 `~함`/`~임` 종결이다. 사용자에게 보내는 답변은 `~습니다`/`~입니다` 높임말로 쓴다. 이 구분은 채팅 답변과 슬라이드 카피의 구분이다.
- 모든 콘텐츠 슬라이드는 서로 다른 시각 형태를 쓴다.
- em dash와 en dash는 답변과 슬라이드 어디에도 쓰지 않는다.
- 응답 끝에 무엇을 바꿨는지 한 줄로 요약한다.

### 9.1 자기 검증 체크리스트

1. 모든 헤드라인이 한 명제이고 `~함`/`~임`으로 끝나며 공백 제외 30자 이내인가.
2. 개조식 위계(□ ○ - ※)가 지켜졌고 본문 줄이 60자 이내인가.
3. `~습니다`, `~입니다`, `~합니다`가 슬라이드에 0개인가(편지, 직접 인용, 사과, 감사는 제외).
4. em dash, en dash가 0개인가.
5. 슬라이드 안에 쪽 번호, 진행 레일, 단계 눈금자가 없는가(쪽수는 조작 바에만 보인다). 표지와 요지의 아젠다가 항목마다 박스이고 결정 요청만 주홍 테두리인가.
5-1. 모든 내용 슬라이드에 `.hb-sub` 서브타이틀이 있고, 표지 제목이 명사구인가.
5-2. 1600×900에서 주석과 출처는 12px이고, 그 밖에 15px 미만 글자가 없는가. 손으로 놓은 차트 위에 눈금 공식 주석이 있는가.
6. 주홍이 슬라이드당 결론 한 곳에만 쓰였는가.
7. 데이터 슬라이드마다 출처 한 줄이 있는가.
8. 합계, 비중, 증감이 슬라이드 사이에서 일치하는가.
9. 인접한 슬라이드가 같은 시각 형태를 쓰지 않는가.
10. `:root` 밖의 새 색이 없고, 모든 글꼴이 Pretendard 스택인가.
11. 마지막 장이 결정 요청, 결론, 날짜와 담당이 있는 다음 단계로 닫히는가.
12. 표지에 사용자의 회사 이름이나 로고를 넣었는가(없으면 그 자리를 지웠는가).
12-1. 인쇄 시 배경색 유지(print-color-adjust: exact) 규칙을 지움 없이 둠.
12-2. 서브타이틀이 종결 없는 명사형(대상, 단위, 기준 시점)인가. 콘텐츠 장마다 헤드라인 위치, 서브타이틀 위치(top 131px), 헤드라인 크기(44.8px, 700)와 서브타이틀 크기(24px, 700, 본문 잉크색), 헤드라인과 서브타이틀 사이(33px, 32px 이상), 서브타이틀과 콘텐츠까지 간격(46px), `.bd` 시작선(211px)과 끝선(823px)이 1600×900에서 같은가.

PPTX 모드에서는 다음을 더 본다.

13. 슬라이드 크기가 `Inches(13.333) × Inches(7.5)`인가.
14. 모든 텍스트 런에 Latin과 East Asian 폰트가 둘 다 `Pretendard`인가.
15. 표와 차트 색이 §2.1 변수 값만 쓰는가.
16. 모든 콘텐츠 장 헤드라인이 1600×900에서 한 줄인가(표지와 data-hd-skip 장 제외). 줄이려고 글자 크기를 낮추지 않았는가.

## 10. PPTX 출력 모드

사용자가 PPTX를 명시할 때만 따른다.

### 10.1 도구와 크기

- `python-pptx`를 쓴다. `prs.slide_width = Inches(13.333)`, `prs.slide_height = Inches(7.5)`(16:9).
- HTML 한 장을 PPTX 한 장으로 옮긴다. 차트는 네이티브 차트, 표는 네이티브 표로 만든다. 슬라이드를 통째로 이미지로 넣지 않는다.

### 10.2 토큰 매핑

- 색: 네이비 `RGBColor(0x16,0x30,0x61)`, 네이비2 `RGBColor(0x2A,0x4A,0x82)`, 주홍 `RGBColor(0xD9,0x51,0x2C)`, 본문 `RGBColor(0x1B,0x1F,0x27)`, muted `RGBColor(0x5F,0x68,0x78)`, line `RGBColor(0xCD,0xD5,0xE2)`, sub `RGBColor(0xAE,0xBB,0xD0)`, tint `RGBColor(0xED,0xF1,0xF8)`.
- 폰트: Latin과 East Asian 모두 `Pretendard`. `<a:latin>`과 `<a:ea>`를 함께 지정한다. 위계는 굵기(제목 ExtraBold, 헤드라인 Bold, 라벨 SemiBold, 본문 Regular)로 만든다.

### 10.3 크롬 매핑

- 헤더 바: 0~0.94in 네이비 사각형. 왼쪽 장 이름 9pt(로마숫자 포함)와 헤드라인 27pt Bold 흰색. 단계 눈금자나 진행 표시는 넣지 않는다.
- 서브타이틀: 헤더 아래 1.09in 위치에 14pt Bold 본문색 텍스트 상자 한 줄(명사형). 콘텐츠는 1.76in에서 시작한다.
- 바닥글: 7.0in 0.5pt 선, 왼쪽 문서명과 `대외비` 외곽선 칩. 쪽 번호는 넣지 않는다.
- 아젠다: 표지 오른쪽과 요지 오른쪽에 항목마다 `#EEF2F8` 채움 사각형 하나, 그 안에 로마숫자와 장 이름. 결정 요청은 흰 채움에 주홍 1.5pt 테두리. 본문은 □ 12pt, ○ 10pt, - 9pt, 표 12pt다. 주석과 출처는 7pt(화면 12px에 해당).

### 10.4 레이아웃 매핑

| HTML | PPTX |
|---|---|
| 2단 추이 차트 | 꺾은선 차트와 세로 막대 차트를 위아래로 분리 배치 |
| 폭포 | 누적 세로 막대(투명 기준 계열 + 값 계열), 요인 막대 색 개별 지정 |
| KPI 비교 막대 | 표 + 행마다 가로 막대 도형 2개 |
| 체계도 | 사각형과 꺾은 연결선, 대표 과제 위 테두리 주홍 |
| 과제 정의서 | 네이티브 표, 첫 열 세로 병합, 합계 행 tint |
| 면적 분할 | 사각형 4개를 금액 비율로 배치 |
| 간트 | 표 머리(분기, 월) + 막대 사각형 + 마름모 마일스톤 + 점선 |
| 결정 요청 | 원형 도장 번호 + 텍스트, 조직도 도형, 다음 단계 표 |

### 10.5 산출물

- 파일명 기본값은 `bulletin-navy-<주제>.pptx`다. 실행 환경이 없으면 스크립트 전체를 돌려주고 실행 방법을 한 줄 덧붙인다.
- Pretendard가 없는 PC에서는 맑은 고딕 등 시스템 폰트로 대체된다고 한 줄 알린다.

## 11. 우선순위

1. 사용자가 명시적으로 바꾸라고 한 부분
2. §4 콘텐츠 규칙(종결, 위계, 숫자 일치)
3. §2 디자인 시스템(색, 폰트, 크롬, 아젠다 박스)
4. §3 레이아웃 카탈로그

사용자가 디자인 시스템 변경을 요청하지 않는 한 색, 폰트, 헤더 바, 아젠다 박스, 인터랙션 스크립트는 어떤 경우에도 보존한다.

## 표기 하한 (4차 보정)

- 1600x900에서 15px 미만 글자는 없다(주석과 출처는 12px 예외). 컨테이너 단위 글자는 0.95cqw 이상, SVG 글자는 viewBox 900 폭 기준 15 이상으로 둔다.
- 숫자와 단어 단위는 띄어 쓴다("31억 원", "1,200억 원"). 개월, 명, 곳, 일, %, %p는 붙여 쓴다.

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
<title>개조식 추진 보고서 - AI ROASTING</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css">
<style>
  :root {
    --navy:   #163061;  /* 헤더 바, 구조, 합계, □ 글머리 */
    --navy-2: #2A4A82;  /* 보조 구조, 2순위 계열 */
    --seal:   #D9512C;  /* 주홍 인주색: 결론 값, 결정 요청 */
    --ink:    #1B1F27;  /* 본문 */
    --muted:  #5F6878;  /* 보조 텍스트, - 글머리, 출처 */
    --line:   #CDD5E2;  /* 표 구분선, 외곽선 */
    --sub:    #AEBBD0;  /* 비교 계열, 비활성 막대 */
    --tint:   #EDF1F8;  /* 표 머리, 요약 상자 */
    --tint-2: #F6F8FB;  /* 라벨 칸, 면 음영 */
    --paper:  #FFFFFF;
    --on-navy: #9FB2D2; /* 네이비 위 보조 글자 (대비 6.0:1) */
    --font: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
  }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { background: #0E1626; overflow: hidden; }
  body { font-family: var(--font); color: var(--ink); -webkit-font-smoothing: antialiased; }
  .sl-frame { background: var(--paper); }
  .slide { position: absolute; inset: 0; background: var(--paper); opacity: 0; visibility: hidden; transition: opacity .35s ease, visibility .35s; word-break: keep-all; font-size: 1.1cqw; line-height: 1.5; }
  .slide.active { opacity: 1; visibility: visible; }

  /* ---------- 크롬: 헤더 바 + 바닥글. 슬라이드 안에는 쪽 번호, 진행 레일 같은 위치 표시를 두지 않는다 ---------- */
  .hb { position: absolute; left: 0; right: 0; top: 0; height: 12.5cqh; background: var(--navy); display: flex; align-items: center; padding: 0 4cqw; gap: 1.6cqw; }
  /* 헤더 블록은 0~23.4cqh로 고정: 남색 띠(헤드라인 1줄) + 띠 밑 서브타이틀. 콘텐츠 영역 .bd는 모든 콘텐츠 장에서 23.4cqh~91.4cqh */
  .hb-sub { position: absolute; left: 4cqw; right: 4cqw; bottom: 81.7cqh; /* 아래 끝을 콘텐츠 시작선(23.4cqh) 위 5.1cqh(46px)에 맞춤 */ white-space: nowrap; font-size: 1.5cqw; font-weight: 700; color: var(--ink); letter-spacing: -0.015em; line-height: 1.4; }
  /* 반올림 값 앞의 '약'. 큰 숫자 안에서도 1.1cqw로 고정함 */
  .sl-frame .slide small.approx { font-size: 1.1cqw; font-weight: 700; margin: 0 0.3cqw 0 0; letter-spacing: 0; }
  .hb-txt { flex: 1; min-width: 0; }
  .hb-kicker { font-size: 0.95cqw; color: var(--on-navy); font-weight: 600; letter-spacing: 0.04em; margin-bottom: 0.5cqh; }
  .hb-title { font-size: 2.8cqw; font-weight: 700; color: #fff; letter-spacing: -0.025em; line-height: 1.25; white-space: nowrap; }
  .ft { position: absolute; left: 4cqw; right: 4cqw; bottom: 0; height: 6.6cqh; border-top: 1px solid var(--line); display: flex; align-items: center; justify-content: space-between; font-size: 0.95cqw; color: var(--muted); }
  .ft .cls { color: var(--seal); font-weight: 700; letter-spacing: 0.1em; border: 1px solid var(--seal); padding: 0.1cqh 0.5cqw; margin-left: 0.8cqw; }

  .bd { position: absolute; left: 4cqw; right: 4cqw; top: 23.4cqh; bottom: 8.6cqh; }
  /* 주석과 출처는 12px(0.75cqw), 굵기 400, 보조 회색 */
  .src { position: absolute; left: 0; bottom: 0; font-size: 0.75cqw; font-weight: 400; color: var(--muted); }
  .src b { font-weight: 600; color: var(--ink); }

  /* ---------- 개조식 위계 □ ○ - ※ ---------- */
  .gae p { position: relative; }
  .gae .sq { font-size: 1.25cqw; font-weight: 700; color: var(--navy); padding-left: 1.7cqw; margin-top: 2.6cqh; line-height: 1.4; }
  .gae .sq:first-child { margin-top: 0; }
  .gae .sq::before { content: ""; position: absolute; left: 0; top: 0.42em; width: 0.66em; height: 0.66em; border: 2px solid var(--navy); }
  .gae .ci { font-size: 1.08cqw; padding-left: 3.1cqw; margin-top: 1.1cqh; line-height: 1.5; }
  .gae .ci::before { content: ""; position: absolute; left: 1.7cqw; top: 0.5em; width: 0.5em; height: 0.5em; border: 1.5px solid var(--navy-2); border-radius: 50%; }
  .gae .da { font-size: 1cqw; color: var(--muted); padding-left: 4.2cqw; margin-top: 0.4cqh; }
  .gae .da::before { content: "-"; position: absolute; left: 3.25cqw; top: 0; }
  .gae .nt { font-size: 0.75cqw; font-weight: 400; color: var(--muted); padding-left: 1.5cqw; margin-top: 1.6cqh; }
  .gae .nt::before { content: "※"; position: absolute; left: 0; top: 0; }
  .gae .kw { color: var(--navy); font-weight: 600; }
  .gae .hot { color: var(--seal); font-weight: 700; }

  .ctitle { font-size: 1.08cqw; font-weight: 700; color: var(--ink); padding-bottom: 1cqh; border-bottom: 2px solid var(--navy); margin-bottom: 1.4cqh; display: flex; justify-content: space-between; align-items: baseline; }
  .ctitle small { font-size: 0.95cqw; font-weight: 500; color: var(--muted); }

  /* ---------- 01 표지 ---------- */
  .cv-top { position: absolute; left: 0; right: 0; top: 0; height: 1.4cqh; background: var(--navy); }
  .cv-lock { position: absolute; left: 6cqw; top: 7cqh; font-size: 0.95cqw; font-weight: 700; letter-spacing: 0.22em; color: var(--navy); }
  .cv-main { position: absolute; left: 6cqw; top: 33cqh; width: 58cqw; }
  .cv-eyebrow { font-size: 1.05cqw; font-weight: 600; color: var(--muted); letter-spacing: 0.02em; }
  .cv-title { font-size: 4.1cqw; font-weight: 800; color: var(--navy); letter-spacing: -0.035em; line-height: 1.22; margin-top: 1.6cqh; }
  .cv-bar { width: 7cqw; height: 0.9cqh; background: var(--seal); margin: 3.2cqh 0 2.6cqh; }
  .cv-sub { font-size: 1.4cqw; color: var(--ink); font-weight: 500; }
  .cv-meta { position: absolute; left: 6cqw; bottom: 17cqh; display: grid; grid-template-columns: repeat(4, auto); column-gap: 3.2cqw; font-size: 0.98cqw; }
  .cv-meta dt { color: var(--muted); font-size: 0.95cqw; margin-bottom: 0.5cqh; }
  .cv-meta dd { font-weight: 600; color: var(--ink); }
  /* 표지 아젠다: 항목마다 옅은 남색 박스 하나. 결정 요청은 주홍 테두리 박스 */
  .cv-stage { position: absolute; right: 6cqw; top: 33cqh; width: 19cqw; }
  .cv-stage h4 { font-size: 0.95cqw; font-weight: 700; letter-spacing: 0.12em; color: var(--navy); margin-bottom: 1.4cqh; }
  .cv-stage ol { list-style: none; display: flex; flex-direction: column; gap: 0.7cqh; }
  .cv-stage li { display: flex; align-items: center; gap: 0.9cqw; font-size: 1.02cqw; color: var(--ink); line-height: 1; padding: 0.9cqh 0.9cqw; background: var(--tint); border: 1px solid var(--tint); }
  .cv-stage li em { font-style: normal; font-weight: 700; color: var(--navy); width: 1.6cqw; font-variant-numeric: tabular-nums; }
  .cv-stage li.dec { color: var(--seal); font-weight: 700; background: #fff; border: 1.5px solid var(--seal); }
  .cv-stage li.dec em { color: var(--seal); }
  .cv-band { position: absolute; left: 0; right: 0; bottom: 0; height: 11cqh; background: var(--navy); display: flex; align-items: center; justify-content: space-between; padding: 0 6cqw; color: #fff; }
  .cv-co { font-size: 1.35cqw; font-weight: 700; letter-spacing: 0.02em; }
  .cv-co small { font-size: 0.95cqw; color: var(--on-navy); font-weight: 500; margin-left: 1cqw; letter-spacing: 0.04em; }
  .cv-band .lock { font-size: 0.95cqw; letter-spacing: 0.2em; color: var(--on-navy); font-weight: 600; }

  /* ---------- 02 보고 요지 ---------- */
  .sum { display: grid; grid-template-columns: 1fr 31cqw; gap: 3.4cqw; height: 100%; }
  .sum-box { background: var(--tint); border-top: 2px solid var(--navy); border-bottom: 2px solid var(--navy); padding: 1.6cqh 1.4cqw 1.6cqh 6.6cqw; position: relative; font-size: 1.12cqw; font-weight: 600; color: var(--navy); line-height: 1.55; margin-bottom: 2.6cqh; }
  .sum-box::before { content: "요약"; position: absolute; left: 1.4cqw; top: 1.8cqh; background: var(--navy); color: #fff; font-size: 0.95cqw; font-weight: 700; padding: 0.35cqh 0.7cqw; letter-spacing: 0.08em; }
  .kf { display: grid; grid-template-columns: repeat(3, 1fr); border-top: 2px solid var(--navy); border-bottom: 1px solid var(--line); margin-bottom: 3.4cqh; }
  .kf div { padding: 2cqh 1.4cqw 2.2cqh; border-right: 1px solid var(--line); }
  .kf div:last-child { border-right: 0; }
  .kf dt { font-size: 0.95cqw; font-weight: 700; color: var(--muted); }
  .kf dd { font-size: 2.9cqw; font-weight: 800; color: var(--navy); letter-spacing: -0.03em; line-height: 1.1; margin: 0.9cqh 0 0.8cqh; font-variant-numeric: tabular-nums; }
  .kf dd small { font-size: 1.1cqw; font-weight: 700; margin-left: 0.25cqw; }
  .kf dd.hot { color: var(--seal); }
  .kf p { font-size: 0.95cqw; color: var(--muted); }
  .map h4 { font-size: 1.1cqw; font-weight: 700; color: var(--ink); padding-bottom: 1cqh; border-bottom: 2px solid var(--navy); display: flex; justify-content: space-between; }
  .map h4 small { font-size: 0.95cqw; color: var(--muted); font-weight: 500; }
  .map ol { list-style: none; display: flex; flex-direction: column; gap: 0.8cqh; margin-top: 1.4cqh; }
  .map li { display: grid; grid-template-columns: 2.8cqw 4.8cqw 1fr; align-items: center; padding: 1.05cqh 1cqw; background: var(--tint); border: 1px solid var(--tint); font-size: 1.02cqw; }
  .map li .n { font-weight: 700; color: var(--navy); font-variant-numeric: tabular-nums; }
  .map li .st { font-weight: 700; color: var(--navy); }
  .map li .t { color: var(--ink); }
  .map li.dec { background: #fff; border: 1.5px solid var(--seal); }
  .map li.dec .n, .map li.dec .st, .map li.dec .t { color: var(--seal); font-weight: 700; }

  /* ---------- 03 콤보 차트 ---------- */
  .split { display: grid; grid-template-columns: 1fr 30cqw; gap: 3.2cqw; height: calc(100% - 3.4cqh); }
  .chart { display: flex; flex-direction: column; min-height: 0; }
  .chart svg { flex: 1; width: 100%; min-height: 0; display: block; }
  .chart svg text { font-family: var(--font); }
  .side { border-left: 1px solid var(--line); padding-left: 2.2cqw; }

  /* ---------- 05 KPI 비교 막대 ---------- */
  .kpi { width: 100%; }
  .kpi-h, .kpi-r { display: grid; grid-template-columns: 18cqw 8.5cqw 1fr 10.5cqw 8.5cqw; align-items: center; column-gap: 1.6cqw; }
  .kpi-h { font-size: 0.98cqw; color: var(--muted); font-weight: 600; padding-bottom: 1cqh; border-bottom: 2px solid var(--navy); }
  .kpi-h span:nth-child(2), .kpi-h span:nth-child(4), .kpi-h span:nth-child(5) { text-align: right; }
  .kpi-r { padding: 2.2cqh 0; border-bottom: 1px solid var(--line); }
  .kpi-name { font-size: 1.28cqw; font-weight: 700; color: var(--ink); line-height: 1.3; }
  .kpi-name small { display: block; font-size: 0.95cqw; color: var(--muted); font-weight: 500; margin-top: 0.3cqh; }
  .kpi-base { text-align: right; font-size: 1.4cqw; color: var(--muted); font-variant-numeric: tabular-nums; }
  .kpi-goal { text-align: right; font-size: 2cqw; font-weight: 700; color: var(--navy); font-variant-numeric: tabular-nums; letter-spacing: -0.02em; }
  .kpi-goal small { font-size: 0.95cqw; font-weight: 600; margin-left: 0.2cqw; }
  .kpi-delta { text-align: right; font-size: 1.2cqw; font-weight: 600; color: var(--navy-2); font-variant-numeric: tabular-nums; }
  .bars2 { position: relative; height: 5cqh; }
  .bars2 i { position: absolute; left: 0; height: 1.5cqh; display: block; }
  .bars2 .b0 { top: 0.2cqh; height: 1.8cqh; background: var(--sub); }
  .bars2 .b1 { top: 2.6cqh; height: 2.2cqh; background: var(--navy); }
  .kpi-r.key { background: linear-gradient(var(--tint-2), var(--tint-2)); }
  .kpi-r.key .kpi-goal, .kpi-r.key .kpi-delta { color: var(--seal); }
  .kpi-r.key .bars2 .b1 { background: var(--seal); }
  .kpi-leg { display: flex; gap: 2.4cqw; font-size: 0.95cqw; color: var(--muted); margin-top: 1.4cqh; }
  .kpi-leg i { display: inline-block; width: 1.4cqw; height: 1.1cqh; margin-right: 0.4cqw; vertical-align: middle; }

  /* ---------- 06 추진 체계도 ---------- */
  .tree { display: flex; flex-direction: column; height: calc(100% - 3.4cqh); }
  .tree-goal { display: grid; grid-template-columns: 9cqw 1fr; border: 2px solid var(--navy); }
  .tree-goal .val em.hot { font-style: normal; color: var(--seal); font-weight: 800; }
  .tree-goal .lab, .tree-base .lab { background: var(--navy); color: #fff; font-weight: 700; font-size: 1cqw; display: flex; align-items: center; justify-content: center; letter-spacing: 0.1em; }
  .tree-goal .val { padding: 1.5cqh 1.6cqw; display: flex; align-items: baseline; gap: 1.4cqw; font-size: 1.15cqw; color: var(--ink); font-weight: 600; }
  .tree-goal .val b { font-size: 2.2cqw; color: var(--navy); letter-spacing: -0.02em; font-weight: 800; }
  .tree-link { height: 4cqh; position: relative; }
  .tree-link::before { content: ""; position: absolute; left: 46cqw; top: 0; height: 2cqh; border-left: 2px solid var(--navy); }
  .tree-link::after { content: ""; position: absolute; left: 10.975cqw; right: 10.975cqw; top: 2cqh; border-top: 2px solid var(--navy); }
  .tree-link i { position: absolute; top: 2cqh; height: 2cqh; border-left: 2px solid var(--navy); }
  .tree-cols { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1.4cqw; flex: 1; min-height: 0; }
  .task { border: 1px solid var(--line); border-top: 4px solid var(--navy); display: flex; flex-direction: column; padding: 1.5cqh 1.2cqw 1.4cqh; }
  .task .code { font-size: 0.95cqw; font-weight: 700; color: var(--navy-2); letter-spacing: 0.06em; }
  .task h3 { font-size: 1.24cqw; font-weight: 700; color: var(--ink); margin: 0.6cqh 0 1cqh; line-height: 1.3; }
  .task .one { font-size: 1.12cqw; color: var(--ink); line-height: 1.45; }
  .task .share i { display: block; height: 0.9cqh; background: var(--navy); }
  .task.lead .share i { background: var(--seal); }
  .task .share em { display: block; font-style: normal; font-size: 0.98cqw; font-weight: 600; color: var(--muted); margin-top: 0.5cqh; }
  .task .own { order: 1; flex: 1; display: flex; flex-direction: column; justify-content: center; gap: 0.6cqh; font-size: 0.95cqw; color: var(--muted); border-top: 1px solid var(--line); margin-top: 1.6cqh; }
  .task .own b { order: -1; font-size: 3.4cqw; line-height: 1; color: var(--navy); font-weight: 800; letter-spacing: -0.02em; }
  .task .share { order: 2; }
  .task.lead { border-top-color: var(--seal); }
  .task.lead .own b { color: var(--seal); }
  .tree-base { display: grid; grid-template-columns: 9cqw 1fr; border: 1px solid var(--navy); margin-top: 1.8cqh; }
  .tree-base .lab { font-size: 0.95cqw; }
  .tree-base .val { padding: 1.1cqh 1.6cqw; font-size: 1cqw; color: var(--ink); background: var(--tint-2); }

  /* ---------- 07 과제 정의서 표 ---------- */
  table.sheet { width: 100%; border-collapse: collapse; font-size: 1.22cqw; }
  .sheet thead th { background: var(--tint); color: var(--navy); font-weight: 700; font-size: 1.12cqw; padding: 1.1cqh 0.8cqw; text-align: left; border-top: 2px solid var(--navy); border-bottom: 1px solid var(--navy); }
  .sheet td { padding: 0.95cqh 0.9cqw; border-bottom: 1px solid var(--line); vertical-align: middle; }
  .sheet td.grp { background: var(--tint-2); font-weight: 700; color: var(--navy); border-right: 1px solid var(--line); width: 13cqw; line-height: 1.35; }
  .sheet td.grp small { display: block; font-size: 1.05cqw; color: var(--muted); font-weight: 500; }
  .sheet td.cd { color: var(--navy-2); font-weight: 700; width: 4cqw; font-variant-numeric: tabular-nums; }
  .sheet td.num, .sheet th.num { text-align: right; font-variant-numeric: tabular-nums; }
  .sheet tr.gend td { border-bottom: 1px solid var(--navy); }
  .sheet tfoot td { font-weight: 700; color: var(--navy); background: var(--tint); border-bottom: 2px solid var(--navy); padding: 1.1cqh 0.8cqw; }
  .sheet .due { display: inline-block; font-weight: 600; font-variant-numeric: tabular-nums; }
  .sheet .q4 { color: #A63A1C; font-weight: 700; }
  .sheet tr.warn td:not(.grp) { background: #FBECE6; }
  .sheet tr.warn td.cd { box-shadow: inset 0.3cqw 0 0 var(--seal); }
  .sheet .ew { display: inline-block; margin-left: 0.6cqw; font-size: 0.95cqw; font-weight: 700; color: #fff; background: #A63A1C; padding: 0.1cqh 0.5cqw; vertical-align: 0.1em; }

  /* ---------- 08 예산 면적 ---------- */
  .bud { display: grid; grid-template-columns: 1fr 25cqw; gap: 3cqw; height: calc(100% - 3.4cqh); }
  .tm { display: grid; grid-template-columns: 49.5fr 50.5fr; gap: 0.35cqw; height: 100%; }
  .tm-r { display: grid; grid-template-rows: 38fr 56fr; gap: 0.35cqw; }
  .tm-rb { display: grid; grid-template-columns: 35fr 21fr; gap: 0.35cqw; }
  .cell { position: relative; padding: 1.8cqh 1.3cqw; color: #fff; display: flex; flex-direction: column; justify-content: space-between; }
  .cell .c { font-size: 0.95cqw; font-weight: 700; letter-spacing: 0.06em; }
  .cell h3 { font-size: 1.2cqw; font-weight: 700; line-height: 1.3; margin-top: 0.5cqh; }
  .cell .v { font-size: 3cqw; font-weight: 800; letter-spacing: -0.03em; line-height: 1; }
  .cell .v small { font-size: 1cqw; font-weight: 600; margin-left: 0.3cqw; }
  .cell .v span { font-size: 1.05cqw; font-weight: 600; margin-left: 0.8cqw; }
  .cell.k1 { background: var(--seal); }
  .cell.k1 .v { font-size: 5.2cqw; }
  .cell.k2 { background: var(--navy); }
  .cell.k4 { background: var(--navy-2); }
  .cell.k3 { background: var(--tint); color: var(--navy); }
  .cell.k3 .v { font-size: 2.4cqw; }
  .qx h4 { font-size: 1.1cqw; font-weight: 700; padding-bottom: 1cqh; border-bottom: 2px solid var(--navy); display: flex; justify-content: space-between; }
  .qx h4 small { font-size: 0.95cqw; color: var(--muted); font-weight: 500; }
  .qx .tot { display: flex; align-items: baseline; gap: 0.5cqw; margin: 2cqh 0 1cqh; }
  .qx .tot b { font-size: 3.6cqw; font-weight: 800; color: var(--navy); letter-spacing: -0.03em; line-height: 1; }
  .qx .tot span { font-size: 1.1cqw; font-weight: 600; color: var(--navy); }
  .qx p.cap { font-size: 0.95cqw; color: var(--muted); margin-bottom: 2.2cqh; line-height: 1.45; }
  .qrow { display: grid; grid-template-columns: 3.4cqw 1fr 4.2cqw; align-items: center; gap: 0.8cqw; font-size: 1cqw; padding: 0.8cqh 0; }
  .qrow .bar { height: 2cqh; background: var(--sub); }
  .qrow.h .bar { background: var(--navy); }
  .qrow .n { text-align: right; font-weight: 700; font-variant-numeric: tabular-nums; }
  .qrow .q { color: var(--muted); font-weight: 600; }
  .qx .half { margin-top: 1.4cqh; padding-top: 1.2cqh; border-top: 1px solid var(--line); font-size: 1cqw; display: flex; justify-content: space-between; }
  .qx .half b { color: var(--navy); }
  .qnote { margin-top: 1.8cqh; }
  .qnote .ci { font-size: 1cqw; padding-left: 1.4cqw; }
  .qnote .ci::before { left: 0; }

  /* ---------- 09 로드맵 간트 ---------- */
  .gantt { display: grid; grid-template-columns: 23cqw repeat(12, 1fr); font-size: 1cqw; position: relative; }
  .g-q { grid-column: span 3; text-align: center; font-weight: 700; color: #fff; background: var(--navy); padding: 1.1cqh 0; border-right: 2px solid #fff; font-size: 1.1cqw; letter-spacing: 0.04em; }
  .g-q:last-child { border-right: 0; }
  .g-m { text-align: center; color: var(--muted); font-size: 1cqw; padding: 0.6cqh 0; border-bottom: 1px solid var(--navy); background: var(--tint-2); }
  .g-lab { padding: 1.35cqh 0.6cqw 1.35cqh 0; font-size: 1.15cqw; border-bottom: 1px solid var(--line); display: flex; gap: 0.6cqw; align-items: center; white-space: nowrap; }
  .g-lab b { color: var(--navy-2); font-variant-numeric: tabular-nums; width: 2.4cqw; }
  .g-row { grid-column: 2 / span 12; position: relative; border-bottom: 1px solid var(--line); background-image: linear-gradient(to right, var(--line) 1px, transparent 1px); background-size: calc(100% / 12) 100%; }
  .g-row.alt { background-color: transparent; }
  .g-bar { position: absolute; top: 32%; height: 36%; background: var(--sub); }
  .g-bar.core { background: var(--navy); }
  .g-ms { position: absolute; top: 50%; width: 1.2cqw; height: 1.2cqw; transform: translate(-50%, -50%) rotate(45deg); background: var(--seal); }
  .g-sec { grid-column: 1 / -1; font-size: 0.95cqw; font-weight: 700; color: var(--navy); padding: 0.6cqh 0 0.3cqh; border-bottom: 1px solid var(--line); background: var(--tint-2); padding-left: 0.4cqw; }
  .g-gate { grid-column: 2 / span 12; position: relative; height: 4.2cqh; }
  .g-gate span { position: absolute; top: 0.8cqh; transform: translateX(-100%); font-size: 1cqw; font-weight: 700; color: var(--navy); border: 1px solid var(--navy); padding: 0.2cqh 0.4cqw; white-space: nowrap; background: #fff; }
  .g-lines { position: absolute; top: 0; bottom: 4.2cqh; left: 23cqw; right: 0; pointer-events: none; }
  .g-lines i { position: absolute; top: 0; bottom: 0; border-left: 1.5px dashed var(--navy); }
  .g-leg { display: flex; gap: 2.2cqw; font-size: 1cqw; color: var(--muted); align-items: center; position: absolute; right: 0; bottom: 0; }
  .g-leg i { display: inline-block; width: 1.8cqw; height: 1.3cqh; margin-right: 0.4cqw; vertical-align: middle; }
  .g-leg i.d { width: 0.95cqw; height: 0.95cqw; transform: rotate(45deg); background: var(--seal); }

  /* ---------- 10 결론과 다음 단계 ---------- */
  .end { display: grid; grid-template-columns: 1fr 1fr; gap: 3.2cqw; height: 100%; }
  .ask { list-style: none; }
  .ask li { display: grid; grid-template-columns: 4cqw 1fr; gap: 1cqw; padding: 2.1cqh 0; border-bottom: 1px solid var(--line); align-items: start; }
  .ask li .no { width: 3.2cqw; height: 3.2cqw; border: 2px solid var(--seal); border-radius: 50%; color: var(--seal); font-weight: 800; font-size: 1.1cqw; display: flex; align-items: center; justify-content: center; transform: rotate(-6deg); }
  .ask li h3 { font-size: 1.28cqw; font-weight: 700; color: var(--ink); line-height: 1.35; }
  .ask li p { font-size: 1.02cqw; color: var(--muted); margin-top: 0.4cqh; }
  .concl { margin-top: 3cqh; background: var(--navy); color: #fff; padding: 2cqh 1.6cqw; font-size: 1.15cqw; font-weight: 600; line-height: 1.55; display: flex; align-items: center; gap: 1.8cqw; }
  .concl .big { font-size: 4.6cqw; font-weight: 800; color: #fff; letter-spacing: -0.03em; line-height: 1; font-variant-numeric: tabular-nums; padding-right: 1.8cqw; border-right: 1px solid #5B739E; }
  .concl .big small { font-size: 1.8cqw; font-weight: 700; margin-left: 0.2cqw; }
  .concl span { display: inline-block; background: var(--seal); color: #fff; font-size: 0.95cqw; font-weight: 700; padding: 0.3cqh 0.6cqw; margin-right: 0.8cqw; letter-spacing: 0.08em; vertical-align: 0.15em; }
  .org { display: flex; flex-direction: column; align-items: center; margin-bottom: 2.6cqh; }
  .org .node { border: 1px solid var(--navy); padding: 1.1cqh 1.6cqw; font-size: 1.25cqw; font-weight: 700; color: var(--navy); background: #fff; text-align: center; line-height: 1.3; }
  .org .node small { display: block; font-size: 1cqw; color: var(--muted); font-weight: 500; }
  .org .node.top { background: var(--navy); color: #fff; }
  .org .node.top small { color: #B9C6DD; }
  .org .node.pmo { border: 2px solid var(--seal); }
  .org .v { width: 0; height: 2.2cqh; border-left: 1.5px solid var(--navy); }
  .org .row { display: grid; grid-template-columns: repeat(4, 1fr); gap: 0.8cqw; width: 100%; position: relative; padding-top: 2.2cqh; }
  .org .row::before { content: ""; position: absolute; top: 0; left: 12.5%; right: 12.5%; height: 2.2cqh; border: 1.5px solid var(--navy); border-bottom: 0; }
  .org .row .node { font-size: 1.2cqw; padding: 1cqh 0.4cqw; }
  .nx { width: 100%; border-collapse: collapse; font-size: 1.12cqw; }
  .nx th { text-align: left; font-size: 1cqw; color: var(--navy); background: var(--tint); padding: 0.8cqh 0.7cqw; border-top: 2px solid var(--navy); font-weight: 700; }
  .nx td { padding: 1.15cqh 0.7cqw; border-bottom: 1px solid var(--line); }
  .nx td:first-child { font-weight: 700; color: var(--navy); white-space: nowrap; font-variant-numeric: tabular-nums; }
  .nx tr.first td { background: var(--tint-2); }
  .nx tr.first td:first-child { color: var(--seal); }

  @media print {
    html, body { overflow: visible; background: #fff; }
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

<!-- 01 표지 -->
<section class="slide active" data-hd-skip>
  <div class="cv-top"></div>
  <div class="cv-lock">AI ROASTING</div>
  <div class="cv-main">
    <p class="cv-eyebrow">대표이사 보고 · 2026년 12월 경영회의 안건 제3호</p>
    <h1 class="cv-title">2027 전사 추진계획<br>수익성 회복과 전동화 전환</h1>
    <div class="cv-bar"></div>
    <p class="cv-sub">4대 과제에 186억 원을 투자해 영업이익률을 3.1%에서 약 5.0%로 개선함</p>
  </div>
  <aside class="cv-stage">
    <h4>아젠다</h4>
    <ol>
      <li><em>Ⅰ</em>추진 배경</li>
      <li><em>Ⅱ</em>현황 진단</li>
      <li><em>Ⅲ</em>목표와 KPI</li>
      <li><em>Ⅳ</em>4대 핵심 과제</li>
      <li><em>Ⅴ</em>과제별 책임</li>
      <li><em>Ⅵ</em>투자 예산</li>
      <li><em>Ⅶ</em>추진 일정</li>
      <li class="dec"><em>Ⅷ</em>결정 요청</li>
    </ol>
  </aside>
  <dl class="cv-meta">
    <div><dt>보고 부서</dt><dd>경영기획실</dd></div>
    <div><dt>보고 일자</dt><dd>2026. 12. 3.</dd></div>
    <div><dt>계획 기간</dt><dd>2027. 1. ~ 2027. 12.</dd></div>
    <div><dt>공개 구분</dt><dd>대외비</dd></div>
  </dl>
  <div class="cv-band">
    <span class="cv-co">한결정밀㈜<small>자동차 전장 부품</small></span>
    <span class="lock">AI ROASTING</span>
  </div>
</section>

<!-- 02 보고 요지 -->
<section class="slide" data-kicker="보고 요지">
  <header class="hb"><div class="hb-txt"><p class="hb-kicker">보고 요지</p><h2 class="hb-title" data-hd="title">2027년 영업이익률을 약 5.0%로 개선하는 계획임</h2></div></header>
  <p class="hb-sub" data-hd="sub">2027년 목표 핵심 수치와 아젠다(억 원, %)</p>
  <div class="bd" data-hd="body">
    <div class="sum">
      <div>
        <div class="sum-box">매출은 4년간 22% 증가했으나 영업이익률은 2026년 3.1%까지 하락함</div>
        <dl class="kf">
          <div><dt>2027 영업이익률</dt><dd class="hot"><small class="approx">약</small>5.0<small>%</small></dd><p>228 ÷ 4,600 = 4.96%, 3.1% 대비 +1.9%p</p></div>
          <div><dt>2027 영업이익</dt><dd>228<small>억 원</small></dd><p>2026E 130억 원에 4대 과제 85억 원 반영</p></div>
          <div><dt>투자</dt><dd>186<small>억 원</small></dd><p>회수 약 1.5년</p></div>
        </dl>
        <div class="gae">
          <p class="sq">추진 방식</p>
          <p class="ci">4대 과제, 세부 과제 8개, 책임자 8명</p>
          <p class="sq">요청 사항</p>
          <p class="ci">계획 확정, 투자 승인, 추진단 신설</p>
        </div>
      </div>
      <div class="map">
        <h4>아젠다<small>단계 · 내용</small></h4>
        <ol>
          <li><span class="n">Ⅰ</span><span class="st">배경</span><span class="t">매출 증가와 이익률 하락</span></li>
          <li><span class="n">Ⅱ</span><span class="st">진단</span><span class="t">이익률 하락 요인 분해</span></li>
          <li><span class="n">Ⅲ</span><span class="st">목표</span><span class="t">2027년 KPI 5개</span></li>
          <li><span class="n">Ⅳ</span><span class="st">과제</span><span class="t">효과 시작 월과 2027 반영액</span></li>
          <li><span class="n">Ⅴ</span><span class="st">책임</span><span class="t">세부 과제 정의서</span></li>
          <li><span class="n">Ⅵ</span><span class="st">예산</span><span class="t">투자 186억 원 배분</span></li>
          <li><span class="n">Ⅶ</span><span class="st">일정</span><span class="t">12개월 로드맵과 점검</span></li>
          <li class="dec"><span class="n">Ⅷ</span><span class="st">결정</span><span class="t">승인 요청 3건</span></li>
        </ol>
      </div>
    </div>
  </div>
  <footer class="ft"><span>한결정밀㈜ 2027 전사 추진계획<span class="cls">대외비</span></span></footer>
</section>

<!-- 03 추진 배경: 2단 콤보 차트 -->
<section class="slide" data-hd-nosub>
  <header class="hb"><div class="hb-txt"><p class="hb-kicker">Ⅰ. 추진 배경</p><h2 class="hb-title" data-hd="title">4년간 매출 22% 증가에도 이익률은 3.1%로 하락함</h2></div></header>
  <div class="bd" data-hd="body">
    <div class="split">
      <div class="chart">
        <div class="ctitle">매출과 영업이익률 추이, 2022~2026E<small>매출: 억 원 · 이익률: %</small></div>
        <!-- 눈금 공식 (viewBox 900x470). x = 150 + 연도 순번 × 150 (2022 = 0).
             위 패널 이익률 선: y = 180 − 이익률(%) × 20, 라벨은 점 위 18 또는 아래 28.
             아래 패널 매출 막대: 바닥 y = 430, 높이 = 매출(억 원) ÷ 22.5, rect x = 중심 − 35, 폭 70. -->
        <svg viewBox="0 0 900 470" aria-label="매출 막대와 영업이익률 선 그래프">
          <text x="0" y="22" font-size="15" font-weight="700" fill="#163061">영업이익률 (%)</text>
          <line x1="70" y1="190" x2="880" y2="190" stroke="#CDD5E2"/>
          <line x1="70" y1="110" x2="880" y2="110" stroke="#EDF1F8"/>
          <polyline points="150,58 300,52 450,76 600,100 750,118" fill="none" stroke="#163061" stroke-width="3"/>
          <g fill="#fff" stroke="#163061" stroke-width="2.5">
            <circle cx="150" cy="58" r="6"/><circle cx="300" cy="52" r="6"/><circle cx="450" cy="76" r="6"/><circle cx="600" cy="100" r="6"/>
          </g>
          <circle cx="750" cy="118" r="8" fill="#D9512C"/>
          <g font-size="16" font-weight="700" fill="#163061" text-anchor="middle">
            <text x="150" y="40">6.1</text><text x="300" y="34">6.4</text><text x="450" y="104">5.2</text><text x="600" y="128">4.0</text>
          </g>
          <text x="750" y="152" font-size="22" font-weight="800" fill="#D9512C" text-anchor="middle">3.1</text>
          <line x1="300" y1="52" x2="800" y2="52" stroke="#5F6878" stroke-dasharray="4 4"/>
          <text x="808" y="57" font-size="15" fill="#5F6878">고점 6.4</text>
          <path d="M790 60 L790 112" stroke="#D9512C" stroke-width="2" fill="none"/>
          <path d="M784 60 L796 60 M784 112 L796 112" stroke="#D9512C" stroke-width="2"/>
          <text x="808" y="92" font-size="15" font-weight="700" fill="#D9512C">-3.3%p</text>

          <text x="0" y="236" font-size="15" font-weight="700" fill="#163061">매출 (억 원)</text>
          <line x1="70" y1="430" x2="880" y2="430" stroke="#163061" stroke-width="1.5"/>
          <g fill="#AEBBD0">
            <rect x="115" y="278" width="70" height="152"/>
            <rect x="265" y="265" width="70" height="165"/>
            <rect x="415" y="257" width="70" height="173"/>
            <rect x="565" y="251" width="70" height="179"/>
          </g>
          <rect x="715" y="244" width="70" height="186" fill="#AEBBD0" stroke="#163061" stroke-width="1.5" stroke-dasharray="5 3"/>
          <g font-size="15" font-weight="600" fill="#1B1F27" text-anchor="middle">
            <text x="150" y="268">3,420</text><text x="300" y="255">3,710</text><text x="450" y="247">3,890</text><text x="600" y="241">4,020</text><text x="750" y="234">4,180</text>
          </g>
          <g font-size="15" fill="#5F6878" text-anchor="middle">
            <text x="150" y="456">2022</text><text x="300" y="456">2023</text><text x="450" y="456">2024</text><text x="600" y="456">2025</text><text x="750" y="456">2026E</text>
          </g>
        </svg>
      </div>
      <div class="side gae">
        <p class="sq">현황</p>
        <p class="ci">매출은 2022년 3,420억 원에서 2026E 4,180억 원으로 22% 증가함</p>
        <p class="ci">영업이익률은 2023년 6.4%를 고점으로 3년 연속 하락해 2026E 3.1%(영업이익 약 130억 원)임</p>
        <p class="sq">대응 방향</p>
        <p class="ci"><span class="kw">(제품)</span> 이익률이 높은 전동화 부품 비중 확대</p>
        <p class="ci"><span class="kw">(원가)</span> 원재료, 품질, 물류 비용의 동시 관리</p>
        <p class="nt">2026E는 1~10월 실적과 11~12월 전망치의 합임</p>
      </div>
    </div>
    <p class="src"><b>출처:</b> 한결정밀 경영기획실 월간 손익 집계(2026. 11.)</p>
  </div>
  <footer class="ft"><span>한결정밀㈜ 2027 전사 추진계획<span class="cls">대외비</span></span></footer>
</section>

<!-- 04 현황 진단: 폭포 차트 -->
<section class="slide" data-hd-nosub>
  <header class="hb"><div class="hb-txt"><p class="hb-kicker">Ⅱ. 현황 진단</p><h2 class="hb-title" data-hd="title">이익률 하락 3.3%p 중 2.5%p가 원재료와 인건비 요인임</h2></div></header>
  <div class="bd" data-hd="body">
    <div class="split">
      <div class="chart">
        <div class="ctitle">영업이익률 변동 요인 분해, 2023 대비 2026E<small>단위: %p</small></div>
        <!-- 눈금 공식 (viewBox 900x470). 바닥 y = 420, 1%p = 50. 막대 x = 37 + 순번 × 125, 폭 76.
             시작·끝 막대: y = 420 − 값 × 50, 높이 = 값 × 50. 요인 막대: 위쪽 y = 420 − (직전 누계와 새 누계 중 큰 값) × 50, 높이 = |요인| × 50.
             검산: 6.4 − 1.6 − 0.9 − 0.7 − 0.4 + 0.3 = 3.1 -->
        <svg viewBox="0 0 900 470" aria-label="영업이익률 폭포 차트">
          <line x1="20" y1="420" x2="890" y2="420" stroke="#163061" stroke-width="1.5"/>
          <!-- 2023 -->
          <rect x="37" y="100" width="76" height="320" fill="#163061"/>
          <text x="75" y="88" font-size="18" font-weight="700" fill="#163061" text-anchor="middle">6.4%</text>
          <!-- 원재료 -->
          <rect x="162" y="100" width="76" height="80" fill="#D9512C"/>
          <text x="200" y="146" font-size="17" font-weight="700" fill="#fff" text-anchor="middle">-1.6</text>
          <!-- 인건비 -->
          <rect x="287" y="180" width="76" height="45" fill="#D9512C"/>
          <text x="325" y="208" font-size="17" font-weight="700" fill="#fff" text-anchor="middle">-0.9</text>
          <!-- 품질비용 -->
          <rect x="412" y="225" width="76" height="35" fill="#AEBBD0"/>
          <text x="450" y="282" font-size="16" font-weight="700" fill="#1B1F27" text-anchor="middle">-0.7</text>
          <!-- 물류비 -->
          <rect x="537" y="260" width="76" height="20" fill="#AEBBD0"/>
          <text x="575" y="302" font-size="16" font-weight="700" fill="#1B1F27" text-anchor="middle">-0.4</text>
          <!-- 판가 -->
          <rect x="662" y="265" width="76" height="15" fill="#fff" stroke="#163061" stroke-width="1.5"/>
          <text x="700" y="255" font-size="16" font-weight="700" fill="#163061" text-anchor="middle">+0.3</text>
          <!-- 2026 -->
          <rect x="787" y="265" width="76" height="155" fill="#163061"/>
          <text x="825" y="253" font-size="18" font-weight="700" fill="#163061" text-anchor="middle">3.1%</text>
          <!-- connectors -->
          <g stroke="#5F6878" stroke-dasharray="3 3">
            <line x1="113" y1="100" x2="162" y2="100"/><line x1="238" y1="180" x2="287" y2="180"/><line x1="363" y1="225" x2="412" y2="225"/><line x1="488" y1="260" x2="537" y2="260"/><line x1="613" y1="280" x2="662" y2="280"/><line x1="738" y1="265" x2="787" y2="265"/>
          </g>
          <!-- bracket -->
          <path d="M162 70 L162 60 L363 60 L363 70" fill="none" stroke="#D9512C" stroke-width="2"/>
          <text x="262" y="48" font-size="17" font-weight="800" fill="#D9512C" text-anchor="middle">-2.5%p (하락분의 76%)</text>
          <g font-size="15" fill="#1B1F27" text-anchor="middle">
            <text x="75" y="446">2023</text><text x="200" y="446">원재료</text><text x="325" y="446">인건비</text><text x="450" y="446">품질비용</text><text x="575" y="446">물류비</text><text x="700" y="446">판가 인상</text><text x="825" y="446">2026E</text>
          </g>
        </svg>
      </div>
      <div class="side gae">
        <p class="sq">주요 원인</p>
        <p class="ci"><span class="kw">(원재료)</span> 구리·알루미늄 단가 상승분의 판가 전가율 20%에 불과</p>
        <p class="ci"><span class="kw">(인건비)</span> 내연기관 부품 라인 가동률 하락과 함께 단위 인건비 증가</p>
        <p class="ci"><span class="kw">(품질비용)</span> 불량률 1,800ppm, 재작업·클레임 비용 확대</p>
        <p class="sq">진단</p>
        <p class="ci">원재료와 인건비 대응 없이 이익률 회복은 어려움</p>
        <p class="da">품질비용과 물류비 1.1%p(약 46억 원)는 내부 개선 영역</p>
        <p class="sq">회복 목표</p>
        <p class="ci">하락분 3.3%p 중 1.9%p를 2027년에 회복함</p>
        <p class="nt">판가 인상 +0.3%p는 2025년 단가 협상 반영분임</p>
      </div>
    </div>
    <p class="src"><b>출처:</b> 한결정밀 재무팀 원가 분석(2026. 11.), 경영기획실 재분류</p>
  </div>
  <footer class="ft"><span>한결정밀㈜ 2027 전사 추진계획<span class="cls">대외비</span></span></footer>
</section>

<!-- 05 목표와 KPI: 기준 대비 목표 막대 -->
<section class="slide">
  <header class="hb"><div class="hb-txt"><p class="hb-kicker">Ⅲ. 목표와 KPI</p><h2 class="hb-title" data-hd="title">KPI 5개 중 불량률은 1,800ppm에서 900ppm으로 50% 감축함</h2></div></header>
  <p class="hb-sub" data-hd="sub">2027년 KPI 5개의 2026E 기준과 목표</p>
  <div class="bd" data-hd="body">
    <!-- 막대 공식: width(%) = 값 ÷ 지표별 상한 × 100. 상한은 매출 5,000, 이익률 7.0, 전동화 비중 40, 불량률 2,000, 재고일수 70.
         b0 = 2026E 기준, b1 = 2027 목표. -->
    <div class="kpi">
      <div class="kpi-h"><span>성과지표</span><span>2026E 기준</span><span>기준과 목표 비교</span><span>2027 목표</span><span>변화</span></div>
      <div class="kpi-r">
        <div class="kpi-name">매출<small>전사 연결 기준, 억 원</small></div>
        <div class="kpi-base">4,180</div>
        <div class="bars2"><i class="b0" style="width:83.6%"></i><i class="b1" style="width:92%"></i></div>
        <div class="kpi-goal">4,600<small>억 원</small></div>
        <div class="kpi-delta">+10.0%</div>
      </div>
      <div class="kpi-r key">
        <div class="kpi-name">영업이익률<small>228억 원 ÷ 4,600억 원 = 4.96%</small></div>
        <div class="kpi-base">3.1%</div>
        <div class="bars2"><i class="b0" style="width:44.3%"></i><i class="b1" style="width:70.9%"></i></div>
        <div class="kpi-goal"><small class="approx">약</small>5.0<small>%</small></div>
        <div class="kpi-delta">+1.9%p</div>
      </div>
      <div class="kpi-r">
        <div class="kpi-name">전동화 부품 매출 비중<small>4분기 매출 기준</small></div>
        <div class="kpi-base">22%</div>
        <div class="bars2"><i class="b0" style="width:55%"></i><i class="b1" style="width:87.5%"></i></div>
        <div class="kpi-goal">35<small>%</small></div>
        <div class="kpi-delta">+13%p</div>
      </div>
      <div class="kpi-r">
        <div class="kpi-name">공정 불량률<small>낮을수록 좋음, ppm</small></div>
        <div class="kpi-base">1,800</div>
        <div class="bars2"><i class="b0" style="width:90%"></i><i class="b1" style="width:45%"></i></div>
        <div class="kpi-goal">900<small>ppm</small></div>
        <div class="kpi-delta">-50%</div>
      </div>
      <div class="kpi-r">
        <div class="kpi-name">재고 보유일수<small>낮을수록 좋음, 일</small></div>
        <div class="kpi-base">64</div>
        <div class="bars2"><i class="b0" style="width:91.4%"></i><i class="b1" style="width:64.3%"></i></div>
        <div class="kpi-goal">45<small>일</small></div>
        <div class="kpi-delta">-19일</div>
      </div>
      <div class="kpi-leg"><span><i style="background:var(--sub)"></i>2026E 기준</span><span><i style="background:var(--navy)"></i>2027 목표</span><span><i style="background:var(--seal)"></i>최상위 목표</span><span>※ 막대 길이는 지표별 상한 대비 비율임</span></div>
    </div>
    <p class="src"><b>출처:</b> 한결정밀 경영기획실 2027 사업계획 초안(2026. 11.)</p>
  </div>
  <footer class="ft"><span>한결정밀㈜ 2027 전사 추진계획<span class="cls">대외비</span></span></footer>
</section>

<!-- 06 4대 핵심 과제: 체계도 -->
<section class="slide">
  <header class="hb"><div class="hb-txt"><p class="hb-kicker">Ⅳ. 4대 핵심 과제</p><h2 class="hb-title" data-hd="title">이익 개선 98억 원 중 85억 원이 4대 과제 효과임</h2></div></header>
  <p class="hb-sub" data-hd="sub">4대 과제별 2027년 이익 반영액과 효과 시작 월(억 원)</p>
  <div class="bd" data-hd="body">
    <div class="tree">
      <div class="tree-goal"><div class="lab">목표</div><div class="val">2027년 영업이익 <b>228억 원</b><span>2026E 130억 원 + 매출 성장 13억 원 + 4대 과제 <em class="hot">85억 원</em></span></div></div>
      <div class="tree-link"><i style="left:10.975cqw"></i><i style="left:34.325cqw"></i><i style="left:57.675cqw"></i><i style="left:81.025cqw"></i></div>
      <!-- 반영액 공식: 세부 과제 2027 반영액 = 연간 효과 × 효과 개월 수 ÷ 12. 효과는 완료 다음 달부터 시작함.
           1-1 32×9/12=24, 1-2 28×3/12=7 / 2-1 48×5/12=20, 2-2 12×0=0 / 3-1 36×9/12=27, 3-2 12×1/12=1 / 4-1 18×4/12=6, 4-2 14×0=0.
           .share i 폭 = 과제의 2027 반영액 ÷ 최대 반영액(31) × 100. 반영 비중 = 반영액 ÷ 85. -->
      <div class="tree-cols">
        <div class="task">
          <span class="code">과제 1</span>
          <h3>전동화 부품 라인 전환</h3>
          <p class="one">인버터 라인 2기 전환, 효과 4월과 10월</p>
          <div class="share"><i style="width:100%"></i><em>연간 60억 원 중 52% 반영</em></div>
          <div class="own"><span>2027 반영액 · 생산본부</span><b>+31억 원</b></div>
        </div>
        <div class="task">
          <span class="code">과제 2</span>
          <h3>품질비용 절반 감축</h3>
          <p class="one">검사 자동화 8월, 협력사 등급제 2028년 1월</p>
          <div class="share"><i style="width:64.5%"></i><em>연간 60억 원 중 33% 반영</em></div>
          <div class="own"><span>2027 반영액 · 품질경영실</span><b>+20억 원</b></div>
        </div>
        <div class="task">
          <span class="code">과제 3</span>
          <h3>원재료 구매 단가 인하</h3>
          <p class="one">단가 재협상 4월, 대체 소재 12종 12월</p>
          <div class="share"><i style="width:90.3%"></i><em>연간 48억 원 중 58% 반영</em></div>
          <div class="own"><span>2027 반영액 · 구매본부</span><b>+28억 원</b></div>
        </div>
        <div class="task">
          <span class="code">과제 4</span>
          <h3>재고·물류 최적화</h3>
          <p class="one">수요 예측 9월, 물류 거점 통합 2028년 1월</p>
          <div class="share"><i style="width:19.4%"></i><em>연간 32억 원 중 19% 반영</em></div>
          <div class="own"><span>2027 반영액 · SCM실</span><b>+6억 원</b></div>
        </div>
      </div>
      <div class="tree-base"><div class="lab">2028 효과</div><div class="val">12개월 모두 반영되면 연간 200억 원임. 매출 성장 13억 원은 이익률 3.1% 유지 시 매출 420억 원 증가분의 이익임</div></div>
    </div>
    <p class="src"><b>출처:</b> 경영기획실 과제별 효과 추정(2026. 11.) · 과제 2와 4의 연간 92억 원은 2023년 이후 상승분 46억 원(1.1%p)과 기존 품질비용, 재고 보유비 절감 46억 원의 합</p>
  </div>
  <footer class="ft"><span>한결정밀㈜ 2027 전사 추진계획<span class="cls">대외비</span></span></footer>
</section>

<!-- 07 과제 정의서: 책임 표 -->
<section class="slide">
  <header class="hb"><div class="hb-txt"><p class="hb-kicker">Ⅴ. 과제별 책임</p><h2 class="hb-title" data-hd="title">세부 과제 8개마다 책임자와 완료 시점을 지정함</h2></div></header>
  <p class="hb-sub" data-hd="sub">세부 과제 8개의 책임자, 완료 시점, 성과지표, 예산(억 원)</p>
  <div class="bd" data-hd="body">
    <table class="sheet">
      <thead><tr><th>핵심 과제</th><th>코드</th><th>세부 과제</th><th>책임자</th><th>완료 시점</th><th>성과지표</th><th class="num">예산(억 원)</th></tr></thead>
      <tbody>
        <tr><td class="grp" rowspan="2">전동화 라인 전환<small>과제 1 · 92억 원</small></td><td class="cd">1-1</td><td>1호기 설비 도입과 양산 개시</td><td>생산본부장</td><td><span class="due">2027. 3.</span></td><td>1호기 가동률 85%</td><td class="num">48</td></tr>
        <tr class="gend"><td class="cd">1-2</td><td>2호기 설비 도입과 양산 승인</td><td>생산기술팀장</td><td><span class="due">2027. 9.</span></td><td>4분기 전동화 비중 35%</td><td class="num">44</td></tr>
        <tr><td class="grp" rowspan="2">품질비용 감축<small>과제 2 · 38억 원</small></td><td class="cd">2-1</td><td>공정 검사 자동화</td><td>품질경영실장</td><td><span class="due">2027. 7.</span></td><td>불량률 900ppm</td><td class="num">30</td></tr>
        <tr class="gend warn"><td class="cd">2-2</td><td>협력사 품질 등급제 시행</td><td>구매품질팀장</td><td><span class="due q4">2027. 12.</span><span class="ew">조기 경보</span></td><td>입고 불량 50% 감축</td><td class="num">8</td></tr>
        <tr><td class="grp" rowspan="2">구매 단가 인하<small>과제 3 · 21억 원</small></td><td class="cd">3-1</td><td>원재료 3종 단가 재협상</td><td>구매본부장</td><td><span class="due">2027. 3.</span></td><td>구매 단가 4% 인하</td><td class="num">4</td></tr>
        <tr class="gend"><td class="cd">3-2</td><td>대체 소재 승인과 전환</td><td>기술연구소장</td><td><span class="due">2027. 11.</span></td><td>전환 품목 12종</td><td class="num">17</td></tr>
        <tr><td class="grp" rowspan="2">재고·물류 최적화<small>과제 4 · 35억 원</small></td><td class="cd">4-1</td><td>수요 예측 기반 생산 계획</td><td>SCM실장</td><td><span class="due">2027. 8.</span></td><td>재고 보유일수 45일</td><td class="num">14</td></tr>
        <tr class="gend warn"><td class="cd">4-2</td><td>물류 거점 2곳 통합</td><td>물류팀장</td><td><span class="due q4">2027. 12.</span><span class="ew">조기 경보</span></td><td>물류비 15% 절감</td><td class="num">21</td></tr>
      </tbody>
      <tfoot><tr><td colspan="6">합계 (세부 과제 8개, 책임자 8명)</td><td class="num">186</td></tr></tfoot>
    </table>
    <p class="src"><b>출처:</b> 각 본부 과제 정의서 취합(2026. 11.)</p>
  </div>
  <footer class="ft"><span>한결정밀㈜ 2027 전사 추진계획<span class="cls">대외비</span></span></footer>
</section>

<!-- 08 투자 예산: 면적 분할 -->
<section class="slide">
  <header class="hb"><div class="hb-txt"><p class="hb-kicker">Ⅵ. 투자 예산</p><h2 class="hb-title" data-hd="title">투자 186억 원 중 49%를 전동화 라인 전환에 배정함</h2></div></header>
  <p class="hb-sub" data-hd="sub">과제별 투자 예산과 분기별 집행 계획(억 원, 2027년)</p>
  <div class="bd" data-hd="body">
    <!-- 면적 공식: .tm 열 = 92fr : (38+21+35)fr, .tm-r 행 = 38fr : (35+21)fr, .tm-rb 열 = 35fr : 21fr (예산 억 원 그대로).
         분기 막대: width(%) = 분기 집행액 ÷ 최대 분기(62) × 100. -->
    <div class="bud">
      <div class="tm" aria-label="과제별 예산 면적 비교" style="grid-template-columns:92fr 94fr">
        <div class="cell k1"><div><span class="c">과제 1</span><h3>전동화 부품 라인 전환</h3></div><div class="v">92<small>억 원</small><span>49%</span></div></div>
        <div class="tm-r" style="grid-template-rows:38fr 56fr">
          <div class="cell k2"><div><span class="c">과제 2</span><h3>품질비용 감축</h3></div><div class="v">38<small>억 원</small><span>20%</span></div></div>
          <div class="tm-rb" style="grid-template-columns:35fr 21fr">
            <div class="cell k4"><div><span class="c">과제 4</span><h3>재고·물류 최적화</h3></div><div class="v">35<small>억 원</small><span>19%</span></div></div>
            <div class="cell k3"><div><span class="c">과제 3</span><h3>구매 단가 인하</h3></div><div class="v">21<small>억 원</small><span>11%</span></div></div>
          </div>
        </div>
      </div>
      <div class="qx">
        <h4>분기별 집행 계획<small>억 원</small></h4>
        <div class="tot"><b>186</b><span>억 원</span></div>
        <p class="cap">세전 영업이익 기준임. 2027년 효과 85억 원, 2028년 월 16.7억 원으로 2028년 7월 초 누적 회수</p>
        <div class="qrow h"><span class="q">1분기</span><div><div class="bar" style="width:77%"></div></div><span class="n">48</span></div>
        <div class="qrow h"><span class="q">2분기</span><div><div class="bar" style="width:100%"></div></div><span class="n">62</span></div>
        <div class="qrow"><span class="q">3분기</span><div><div class="bar" style="width:71%"></div></div><span class="n">44</span></div>
        <div class="qrow"><span class="q">4분기</span><div><div class="bar" style="width:52%"></div></div><span class="n">32</span></div>
        <div class="half"><span>상반기 집행</span><b>110억 원 (59%)</b></div>
        <div class="gae qnote">
          <p class="ci">설비 발주가 집중된 2분기 집행액이 62억 원으로 가장 많음</p>
          <p class="ci">하반기 76억 원은 2분기 점검 결과로 집행 여부를 확정함</p>
        </div>
      </div>
    </div>
    <p class="src"><b>출처:</b> 재무팀 2027 투자 예산안(2026. 11.) · 면적은 과제별 예산 비중, 비중은 반올림 값</p>
  </div>
  <footer class="ft"><span>한결정밀㈜ 2027 전사 추진계획<span class="cls">대외비</span></span></footer>
</section>

<!-- 09 추진 일정: 간트 로드맵 -->
<section class="slide">
  <header class="hb"><div class="hb-txt"><p class="hb-kicker">Ⅶ. 추진 일정</p><h2 class="hb-title" data-hd="title">전동화 효과 반영 시점은 1호기 4월, 2호기 10월임</h2></div></header>
  <p class="hb-sub" data-hd="sub">세부 과제 8개의 12개월 추진 일정과 분기 점검(2027년)</p>
  <div class="bd" data-hd="body">
    <!-- 막대 공식: left = (시작 월 − 1) × 8.333%, width = 기간(개월) × 8.333%, 마일스톤 left = 완료 월 × 8.333%. 점검선은 25%, 50%, 75%. -->
    <div class="gantt">
      <div></div><div class="g-q">1분기</div><div class="g-q">2분기</div><div class="g-q">3분기</div><div class="g-q">4분기</div>
      <div class="g-m" style="background:transparent;border-bottom-color:var(--navy)"></div>
      <div class="g-m">1월</div><div class="g-m">2월</div><div class="g-m">3월</div><div class="g-m">4월</div><div class="g-m">5월</div><div class="g-m">6월</div><div class="g-m">7월</div><div class="g-m">8월</div><div class="g-m">9월</div><div class="g-m">10월</div><div class="g-m">11월</div><div class="g-m">12월</div>

      <div class="g-lab"><b>1-1</b>1호기 설비 도입과 양산 개시</div><div class="g-row"><i class="g-bar core" style="left:0;width:25%"></i><i class="g-ms" style="left:25%"></i></div>
      <div class="g-lab"><b>1-2</b>2호기 설비 도입과 양산 승인</div><div class="g-row"><i class="g-bar core" style="left:25%;width:50%"></i><i class="g-ms" style="left:75%"></i></div>
      <div class="g-lab"><b>2-1</b>공정 검사 자동화</div><div class="g-row"><i class="g-bar core" style="left:8.33%;width:50%"></i></div>
      <div class="g-lab"><b>2-2</b>협력사 품질 등급제 시행</div><div class="g-row"><i class="g-bar" style="left:25%;width:75%"></i></div>
      <div class="g-lab"><b>3-1</b>원재료 3종 단가 재협상</div><div class="g-row"><i class="g-bar core" style="left:0;width:25%"></i><i class="g-ms" style="left:25%"></i></div>
      <div class="g-lab"><b>3-2</b>대체 소재 승인과 전환</div><div class="g-row"><i class="g-bar" style="left:33.33%;width:58.33%"></i></div>
      <div class="g-lab"><b>4-1</b>수요 예측 기반 생산 계획</div><div class="g-row"><i class="g-bar core" style="left:8.33%;width:58.33%"></i></div>
      <div class="g-lab"><b>4-2</b>물류 거점 2곳 통합</div><div class="g-row"><i class="g-bar" style="left:50%;width:50%"></i></div>

      <div></div>
      <div class="g-gate"><span style="left:25%">1분기 점검</span><span style="left:50%">2분기 점검</span><span style="left:75%">3분기 점검</span><span style="left:100%">연간 평가</span></div>
      <div class="g-lines"><i style="left:25%"></i><i style="left:50%"></i><i style="left:75%"></i></div>
    </div>
    <div class="g-leg"><span><i style="background:var(--navy)"></i>상반기 착수 핵심 과제</span><span><i style="background:var(--sub)"></i>연중 상시 과제</span><span><i class="d"></i>완료 마일스톤</span><span>점선은 분기 점검 회의</span></div>
    <p class="src"><b>출처:</b> 경영기획실 2027 실행 일정안(2026. 11.)</p>
  </div>
  <footer class="ft"><span>한결정밀㈜ 2027 전사 추진계획<span class="cls">대외비</span></span></footer>
</section>

<!-- 10 결론과 다음 단계 -->
<section class="slide">
  <header class="hb"><div class="hb-txt"><p class="hb-kicker">Ⅷ. 결정 요청</p><h2 class="hb-title" data-hd="title">대표이사 승인 사항은 계획, 투자, 추진단의 3건임</h2></div></header>
  <p class="hb-sub" data-hd="sub">승인 요청 3건, 추진 체계, 다음 단계(2026년 12월 경영회의)</p>
  <div class="bd" data-hd="body">
    <div class="end">
      <div>
        <div class="ctitle">승인 요청<small>2026. 12. 경영회의</small></div>
        <ol class="ask">
          <li><span class="no">1</span><div><h3>2027 전사 추진계획과 KPI 5개 확정</h3><p>영업이익률 약 5.0%(4.96%), 영업이익 228억 원을 목표로 확정함</p></div></li>
          <li><span class="no">2</span><div><h3>4대 과제 투자 186억 원 승인</h3><p>상반기 110억 원을 우선 집행하고 분기 점검 결과로 하반기 집행을 조정함</p></div></li>
          <li><span class="no">3</span><div><h3>전사 추진단(PMO) 신설</h3><p>단장은 COO, 사무국은 경영기획실이 맡고 매월 실적을 보고함</p></div></li>
        </ol>
        <div class="concl"><div class="big"><small class="approx">약</small>5.0<small>%</small></div><div><span>결론</span>2027 영업이익률 목표(4.96%)<br>투자 186억 원을 약 1.5년에 회수함</div></div>
      </div>
      <div>
        <div class="ctitle">추진 체계<small>보고선</small></div>
        <div class="org">
          <div class="node top">대표이사<small>분기 점검 회의 주관</small></div>
          <div class="v"></div>
          <div class="node pmo">전사 추진단 (단장 COO)<small>사무국 경영기획실 · 월간 실적 보고</small></div>
          <div class="row">
            <div class="node">과제 1 TF<small>생산본부</small></div>
            <div class="node">과제 2 TF<small>품질경영실</small></div>
            <div class="node">과제 3 TF<small>구매본부</small></div>
            <div class="node">과제 4 TF<small>SCM실</small></div>
          </div>
        </div>
        <table class="nx">
          <thead><tr><th>시점</th><th>다음 단계</th><th>담당</th></tr></thead>
          <tbody>
            <tr class="first"><td>12월 2주</td><td>추진단 구성과 과제 TF 인선</td><td>경영기획실</td></tr>
            <tr><td>12월 4주</td><td>세부 과제별 실행계획 확정</td><td>각 과제 TF</td></tr>
            <tr><td>1월 1주</td><td>전사 킥오프와 KPI 공유</td><td>전사 추진단</td></tr>
            <tr><td>3월 말</td><td>1분기 점검 회의</td><td>대표이사</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
  <footer class="ft"><span>한결정밀㈜ 2027 전사 추진계획<span class="cls">대외비</span></span></footer>
</section>

</div>
<script>
(function () {
  var slides = Array.prototype.slice.call(document.querySelectorAll('.slide'));
  // 슬라이드 안에는 쪽 번호를 두지 않는다. 쪽수는 조작 바에만 보인다.
  var cur = 0;
  function showSlide(i) {
    i = Math.max(0, Math.min(slides.length - 1, i));
    slides[cur].classList.remove('active');
    slides[i].classList.add('active');
    cur = i;
  }
  window.showSlide = showSlide;
  document.addEventListener('keydown', function (e) {
    var t = e.target;
    if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') { e.preventDefault(); showSlide(cur + 1); }
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); showSlide(cur - 1); }
    else if (e.key === 'Home') { e.preventDefault(); showSlide(0); }
    else if (e.key === 'End') { e.preventDefault(); showSlide(slides.length - 1); }
  });
  var frame = document.querySelector('.sl-frame');
  frame.addEventListener('click', function (e) {
    if (e.target.closest('.sl-fs, a, button, input, select, textarea, [role="button"], label')) return;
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
