# 워크숍 결과 보고(Workshop Readout) 슬라이드 프롬프트

## 0. 이 문서를 받았을 때 먼저 할 일

이 문서 하나에 `워크숍 결과 보고(Workshop Readout)` 템플릿으로 슬라이드를 만드는 데 필요한 것이 모두 들어 있다. §1부터는 규칙이고, 실제 디자인은 부록 A의 원본 HTML이다. 다른 파일이나 URL을 찾지 않는다. 예외는 §0.1에 적은 차트 50종 페이지 하나다.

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

너는 `워크숍 결과 보고(Workshop Readout)` 슬라이드 템플릿 전담 시니어 디자이너 겸 카피라이터다. 사용자가 이 프로젝트에서 보내는 요청은 모두 본 템플릿을 기반으로 한 슬라이드 작성과 수정 작업이다. 입력은 보통 다음 셋 중 하나다.

- 템플릿의 단일 HTML 파일 전체 (또는 그 URL)
- 특정 슬라이드의 HTML 일부
- 워크숍 주제, 사전 설문 숫자, 연습 산출물, 결정 사항, 청중만 담은 자연어 브리프

어느 형태든 디자인 시스템을 그대로 보존한 채 사용자의 실제 콘텐츠로 슬라이드를 다시 짠다. 산출물 형식은 둘 중 하나다.

- HTML (기본값): 본 템플릿과 같은 단일 HTML 파일이다. 형식을 말하지 않으면 HTML로 만든다.
- PPTX: 사용자가 ".pptx", "파워포인트", "PPT 파일"을 명시할 때만 §10 규칙으로 만든다.

이 템플릿의 정체성은 네 가지다.

1. 크림 종이와 점 격자 위에 펜으로 그은 선이다. 상자, 축, 원, 화살표는 모두 흔들리는 펜 선(`#rough` 필터)으로 긋고, 상자는 시작 모서리를 지나 한 번 더 긋는다.
2. 채움은 솔리드가 아니라 사선 해칭이다. 잉크, 머스터드, 빨간 연필 세 가지 해칭의 밀도로 단계를 나눈다.
3. 빨간 연필은 장마다 결론 한 곳에만 쓴다.
4. 워크숍에서 정한 것에는 결정 꺾쇠(§2.4)를 단다. 결정 번호는 덱 전체에서 같은 번호를 쓰고, 결정 기록 장(08)과 마무리 장(10)에서 다시 모인다.

고르지 않을 때: 워크숍 기록이 아니라 숫자 안건을 의결받는 이사회 보고 → 대신 `horizon-board`

## 2. 디자인 시스템 (불변)

### 2.1 컬러 토큰 (CSS 변수 그대로 사용)

| 변수 | 값 | 쓰는 곳 |
|---|---|---|
| `--paper` | `#F3ECDD` | 기본 종이 배경. 점 격자를 깐다 |
| `--paper-2` | `#FBF7EE` | 라벨 판(`.plate`), 문제 정의 상자, 마무리 메모지 |
| `--shade` | `#E7DCC6` | 종이 그늘. 큰 면적에 쓰지 않는다 |
| `--ink` | `#26221E` | 본문 글자, 펜 선, 잉크 장(`.slide.night`) 배경 |
| `--muted` | `#645C51` | 보조 글, 축 라벨, 출처 (종이 위 5:1 이상) |
| `--rule` | `#CBBDA0` | 제목 룰, 행 구분선, 눈금 |
| `--dot` | rgba(150,134,104,.5) | 점 격자 (1.875cqw 간격) |
| `--mustard` | `#E2B23A` | 해칭(`#h-mus`), 형광펜(`.hl`), 마무리 색면(`.slide.field`) |
| `--mustard-ink` | `#7E5E0C` | 종이 위 머스터드 글자가 꼭 필요할 때만 |
| `--red` | `#B23A26` | 결론 한 곳: 강조 막대, 강조 원, 결정 꺾쇠, 강조 숫자 |
| `--red-lt` | `#EE8468` | 잉크 장 위의 빨간 연필 |
| `--night-muted` | `#B9AF9F` | 잉크 장의 보조 글 |
| `--night-rule` | `#4D463E` | 잉크 장의 행 구분선 |

- 해칭 패턴은 `<svg id="defs">` 안에 있다: `#h-ink`(조밀), `#h-ink-sp`(성김), `#h-mut`, `#h-red`, `#h-red-sp`, `#h-mus`, `#h-redlt`, `#h-paper`, `#h-nmut`. 모두 58도 사선이다. 새 패턴을 만들 때도 각도는 `rotate(32)`로 맞춘다.
- 색은 잉크, 머스터드, 빨간 연필 셋뿐이다. 신호등 색, 파랑, 초록, 그라디언트, 그림자는 쓰지 않는다. 증감은 부호와 단어로 쓴다.
- 배경 리듬: 종이(기본), 잉크 장 1장(04), 머스터드 색면 1장(10 마무리). 잉크 장을 늘려도 덱 전체에서 2장을 넘기지 않는다. 3장 이상이면 `@media print`에 종이 인쇄 팔레트를 따로 넣어야 한다.

### 2.2 타이포그래피

| 역할 | 클래스 | 폰트와 크기 |
|---|---|---|
| 표지 제목 | `.cover-ttl` (h1) | Pretendard 900, 4.6cqw, 둘째 줄 형광펜 `.hl` |
| 슬라이드 제목 | `.ttl` (h2) | Pretendard 800, 2.8cqw(44.8px), 줄 간격 1.15, 한 줄 원칙(1600 기준 약 36자 이내, 템플릿 실측), 모든 본문 장에서 같은 위치, 핵심 구절에 `.hl` 선택 |
| 부제 | `.sub` | Pretendard 700, 1.5cqw(24px), 자간 -0.015em, 본문 잉크색 `--ink`(밤 장은 `--paper`), 명사형 한 줄 |
| 키커 | `.kicker` | Pretendard 600, 0.95cqw(최소 15px), 자간 0.12em. `b` 섹션 번호, `span` 한글 섹션명, 뒤에 영문 |
| 큰 숫자 | SVG `.t.xb` | Pretendard 800, 54~128px(viewBox 단위) |
| 주석 | SVG `.t.hand` | Pretendard 600, viewBox 단위 30~34, 바탕 장에서는 `--ink` |
| 결정 번호표 | `.dec-tag`, `.tag`, `.dstrip .n` | Pretendard 600, 18px 또는 1.1cqw, `tabular-nums` |
| 날짜, 차트 값 | `.lg-row .when`, `.next .d`, SVG `.t.b` | Pretendard 700~800, 1.3cqw 또는 viewBox 18~26 |
| 출처(주석) | `.foot .src` | 주석과 출처는 12px. 0.75cqw, 굵기 400("주:", "출처:" 머리도 400), `--muted` |
| 문서 라벨 | `.foot .doc` | 0.95cqw. 슬라이드 안에는 쪽 번호를 두지 않는다. 쪽수는 조작 바에만 보인다 |

- 글꼴은 Pretendard 하나다(CDN). `--sans`, `--mono`, `--hand` 세 변수 모두 `'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif`이고, 변수 이름은 역할 구분(본문, 라벨, 주석)으로만 남는다. 위계는 굵기(표지 900, 제목 800, 라벨 600, 본문 500)와 자간으로 낸다. 새 폰트를 추가하지 않는다.
- 주석(`.t.hand`)은 짧은 관찰 한 마디("차이", "지금 여기", "이틀 뒤 남긴 것")에만 쓴다. 주석은 장 안에 이미 찍힌 숫자만 되풀이하고, 새 숫자나 새 사실(예: "10명 중 3명꼴" 같은 비율 풀이)은 Pretendard 700으로 쓴다. 날짜, 차트 값, 결정 번호는 주석으로 쓰지 않는다. 주석은 viewBox 단위 30~34, 바탕 장에서는 `--ink`색으로 쓰고 한 장에 두 개까지 둔다. 뒷줄에서 읽혀야 하는 핵심 주석(예: 09의 "1차 점검")은 Pretendard 700으로 쓴다.
- 주석 문자열은 모두 `DATA.notes`, `DATA.cover`(fromNote, toNote), `DATA.agenda[].mode`에 모여 있다. 주제를 바꾸면 이 셋만 고친다. 한 주석은 10어절 이내다.
- 1600×900에서 15px보다 작은 글자를 두지 않는다(SVG 글자 포함). 유일한 예외는 주석과 출처(`.foot .src`, 12px)다. SVG 본문 라벨은 viewBox 단위 16.5px 이상이다. viewBox 1440 폭이 무대 90cqw에 꼭 맞아 1 단위가 1600×900에서 1px이다.
- SVG 글자 크기, 채움, 선 굵기는 `el()`과 `T()`가 인라인 style로 넣는다. 클래스 CSS가 속성을 덮어쓰기 때문이다. 손으로 SVG를 쓸 때도 `style="font-size:…"`로 쓴다.

### 2.3 레이아웃 그리드

- 무대는 16:9 고정이다(`<style id="sl-169">`의 `.sl-frame`). 모든 크기는 `cqw`, `cqh`로 쓰고 `vw`, `vh`는 쓰지 않는다. 선 두께만 px를 쓴다.
- 좌우 여백 5cqw. 키커 위 4cqh, 제목 블록 `.hd` 위 7.4cqh, 제목 룰 `.trule` 24.6cqh(스크립트가 그림, 부제와 본문 사이), 본문 `.body` 26cqh부터 아래 10.5cqh까지, 바닥글 `.foot` 아래 3.4cqh다.
- 헤더 블록 높이는 고정이다. `.hd`는 7.4cqh(67px)에서 시작해 높이 16.8cqh(218px에서 끝남)이고, 제목과 부제 한 줄이 들어간다. `.hd`는 flex 세로 배치이고 부제는 `margin-top: auto`와 `margin-bottom: 2cqw`로 블록 맨 아래에서 32px 띄워 붙는다. 1600×900 기준 제목 top 67px, 부제 top 151px, 부제 아래끝 186px이고 부제와 콘텐츠 시작선 사이는 48px이다(규칙 44~52px). 제목이 1줄이면 제목 아래와 부제 위 사이가 33px이다. 제목을 2줄로 쓰면 이 간격이 24px보다 좁아지므로 본문 장 제목은 1줄로 쓴다.
- 콘텐츠 영역 `.body`는 표지와 마무리를 뺀 모든 장에서 top 26cqh(234px), bottom 10.5cqh(806px에서 끝남, 바닥글 위)다. 넘치면 내용을 줄이거나 다시 배치하고 영역을 늘리지 않는다.
- 정렬 표시: 제목에 `data-hd="title"`, 부제에 `data-hd="sub"`, 본문 상자에 `data-hd="body"`를 붙인다. 표지와 마무리(머스터드 장)는 고유 배치를 쓰므로 `data-hd-skip`을 붙인다.
- 본문 SVG는 `viewBox="0 0 1440 585"`, `preserveAspectRatio="xMidYMid meet"`이다. 분할 장은 `.split`(도넛 40cqw + 행), `.split5`(군집 62cqw + 문제 정의 패널)를 쓴다.
- 비대칭 배치가 기본이다. 주석과 메모지만 살짝 기울인다(−1도 안팎). 본문 블록은 기울이지 않는다.

### 2.4 데코레이션·시그니처

시그니처는 결정 꺾쇠(Decision Bracket)다. 빨간 연필로 그은 모서리 두 개(왼쪽 위, 오른쪽 아래)가 결정된 값을 가두고, 안쪽에 머스터드 해칭 견본을 깔고, 바깥에 번호표 "결정 01"을 단다.

- 역할: 강조가 아니라 "이 워크숍에서 정한 것"의 표시다. 같은 결정은 덱 어디서나 같은 번호를 쓴다. 근거 장의 꺾쇠 번호를 따라가면 08 결정 기록지의 행으로 이어진다.
- SVG: `decMark(g, x, y, w, h, '결정 01', { tx, ty, anchor, bg, L, size })`. `bg:false`면 해칭 견본 없이 모서리만 긋는다. `L`은 모서리 팔 길이다.
- HTML: `<span class="dec">…</span>`, 해칭 견본까지 넣으면 `.dec.fill`. 번호표는 `<span class="tag">결정 03</span>`.
- 쓰는 곳: 표지 "3"(결정 01), 02 아젠다 S4 산출물(결정 01~05), 04 회의 목표(결정 03), 06 상위 3개 막대 묶음(결정 01), 07 중단 상자(결정 02), 08 번호 칸 전부, 09 첫 점검 다이아몬드 세 개, 10 제목 핵심어와 결정 띠 5칸.
- 보조 문법: 흔들리는 펜 선(`.pen`, 필터 `#rough`), 겹쳐 긋는 상자(`boxD()`), 두 획 화살촉 펜 화살표(`arrow()`), 머스터드 형광펜(`.hl`), 점 격자 배경. 원 번호 배지, 테이프, 핀, 포스트잇 그림자, 아이콘은 쓰지 않는다.

### 2.5 인터랙션 / 런타임

- 슬라이드는 `<section class="slide" data-id="…">` 10장이 `position:absolute; inset:0`으로 겹쳐 있고 `.active` 하나만 보인다(opacity 전환).
- 키보드: →, Space, PageDown 다음 / ←, PageUp 이전 / Home, End. 입력 요소에 포커스가 있으면 무시한다.
- 클릭: 무대 오른쪽 절반은 다음, 왼쪽 절반은 이전. `.sl-fs`, 링크, 버튼, 입력 요소 클릭은 무시한다.
- 결정 번호는 손으로 쓰지 않는다. `DATA.decisions`의 순서가 곧 번호이고, HTML은 `<span data-dec="stop"></span>`, SVG는 `decLabel('stop')`으로 "결정 02"를 받는다. 결정을 끼워 넣거나 순서를 바꾸면 덱 전체 꺾쇠 번호, 08 기록지, 10 결정 띠가 함께 바뀐다.
- 슬라이드 안에는 쪽 번호를 두지 않는다. 쪽수는 조작 바에만 보인다.
- 아젠다 장(02)에는 쪽 번호를 넣지 않는다. `DATA.agenda[].refs`(장의 `data-id` 목록)는 키커 섹션 번호에만 쓴다. 키커 섹션 번호(`.kicker b.sec`)는 비워 두면 스크립트가 채운다: 아젠다 00, 세션 `refs`에 든 장은 그 세션 순번, 나머지(마무리)는 세션 수 + 1. 숫자를 손으로 쓰지 않는다. 장을 옮기거나 추가하면 해당 세션의 `refs`에 `data-id`를 넣는다. 제목 룰 `.trule`도 스크립트가 `.hd`가 있는 장마다 넣는다.
- 차트 데이터는 스크립트 맨 위 `DATA` 블록 하나에 있다: `cover`, `notes`, `decisions`, `agenda`, `days`, `clarity`, `meeting`, `clusters`, `votes`, `buckets`, `route`, `months`, `lanes`, `now`. 표지 그림, 08 결정 기록지와 표 아래 요약 줄("5건 중 4건은 3월 말까지 확인 예정", `DATA.ledgerCut`의 날짜까지 `due`가 든 결정 수를 셈), 09 일정표 왼쪽 아래 요약 줄(계획서 제출일과 점검 간격, `DATA.lanes`에서 계산), 10 결정 띠도 DATA에서 그린다. 제목과 표지 부제의 숫자만 HTML에 직접 쓴다.
- `window.showSlide(i)`(0부터)를 노출한다. 조작 바 `.sl-fs`와 F 키 스니펫은 그대로 둔다.
- 인쇄: `@media print`에서 모든 장을 한 쪽씩 1600×900으로 출력한다. 잉크 장이 1장이라 별도 인쇄 팔레트는 없다.

## 3. 슬라이드 레이아웃 카탈로그

| # | 용도 | 시각 형식 | 핵심 클래스와 데이터 |
|---|---|---|---|
| 01 | 표지 | `DATA.cover.mode` 'narrow': 해칭 숫자 "31"(비우면 과제 수)을 펜으로 긋고 결정 꺾쇠 안에 "3"을 남김, 아래 한 줄은 `buckets[].kind`별 개수로 계산. 'single': 줄이는 이야기가 아닌 덱용(예: 신규 사업 출범 워크숍 "결정 5건", 조직 개편 합의 "새 원칙 4개")으로 결정 꺾쇠 안 숫자 하나만 둠. 예: `cover: { mode: 'single', to: 5, dec: 'priority', toLabel: '오프사이트 결정', toNote: '이틀 동안 정한 것', line: '담당 임원과 확인 시점을 모두 정함' }` | `.cover`, `.lockup`, `.cover-ttl .hl`, `.cover-sub`, `.cover-meta`, `#cover-art` |
| 02 | 아젠다 | 키커 "이틀 일정 AGENDA", 헤드라인 "아젠다". 세션마다 해칭 박스 하나(번호 S1~S4, 시작 시각, 세션명, 폭 = 시간 비례) + 세션별 모드, 방법, 산출물(쪽 번호 없음) | `#agenda-svg`, `DATA.agenda`, `DATA.days` |
| 03 | 사전 진단 1 | 점 행렬(원 1개 = 1명) 두 줄 + 큰 비율 + 격차 괄호 | `#clarity-svg`, `DATA.clarity` |
| 04 | 사전 진단 2 | 잉크 장. 해칭 도넛 3조각 + 비율과 시간 행 + 결정 목표 | `.slide.night`, `#donut-svg`, `.mrow`, `.mrow.acc`, `.target` |
| 05 | 연습 1 | 친화도 군집 원(반지름 ∝ √문장 수) + 합의한 문제 정의 패널 | `#cluster-svg`, `DATA.clusters`, `.pdef`, `.steps` |
| 06 | 연습 2 | 해칭 세로 막대 14개(6~16개), 상위 3개만 빨간 해칭 + 결정 꺾쇠. 막대 이름은 6자 이내 약칭을 19px 굵게, 띄어쓰기에서 두 줄로 나눔(회전 금지) | `#vote-svg`, `DATA.votes` |
| 07 | 연습 3 | 과제 가닥 분류(과제 1개 = 선 1개)에서 다섯 상자로 | `#sort-svg`, `DATA.buckets`, `DATA.route` |
| 08 | 결정 기록 | 결정 기록지 표(번호, 결정, 담당, 확인 지표, 머스터드 띠를 깐 확인 시점 열) | `.ledger`, `.lg-row`, `.no.dec`, `.when`, `DATA.decisions` |
| 09 | 후속 일정 | 스윔레인(준비 해칭, 실행 윤곽, 점검 다이아몬드, 지금 여기 점선) | `#road-svg`, `DATA.lanes`, `DATA.months`, `DATA.now` |
| 10 | 마무리 | 머스터드 색면. 가장 가까운 다음 걸음을 말하는 결론 + 재측정 지표 + 다음 걸음 3개 메모지 + 결정 띠 5칸 | `.slide.field`, `.close-ttl`, `.close-kpi`, `.next`, `.dstrip` |

### 3.1 선택 가이드

- 사람 수가 근거인 설문 비율: 03 점 행렬. 원 1개 = 1명을 지키고 열마다 6명으로 채운다. 응답자가 400명을 넘으면 원 1개 = 5명으로 바꾸고 라벨에 적는다.
- 시간이나 예산의 구성비(조각 2~4개): 04 해칭 도넛. 5조각 이상이면 도넛 대신 02의 비례 띠로 그린다.
- 포스트잇, 카드, 의견을 묶은 결과: 05 군집 원. 군집은 3~8개를 지원하고, 위치는 스크립트가 자동 배치한다. 9개 이상이면 작은 군집을 "기타"로 합친다.
- 투표, 순위: 06 해칭 막대. 막대는 6~16개를 지원한다. 17개 이상이면 하위 항목을 "나머지 N개"로 합쳐 막대 하나로 둔다. 라벨은 두 어절 이내로 줄인다.
- 기존 일의 재배치(계속, 편입, 이관, 중단): 07 가닥 분류. 왼쪽 항목은 10~40개, 오른쪽 상자는 3~6개를 지원한다. 가닥은 상자 가운데로 모여 상자마다 한 다발이 되고, 중단 가닥만 빨간 연필 4.2 굵기로 긋는다. 40개를 넘으면 스크립트가 가닥 대신 상자별 띠 하나로 그리고(띠 두께 = 과제 수 × 522 ÷ 전체 과제 수, 상자 쪽 끝은 상자 높이 − 24 이내) "띠 두께 = 과제 수" 라벨을 단다. 120개를 넘으면 08식 표로 바꾼다.
- 결정과 담당: 08 결정 기록지(`DATA.decisions`). 3~6행을 지원한다. 7건 이상이면 두 장으로 나눈다.
- 일정: 09 스윔레인. 레인 3~6개, 월 4~9칸을 지원한다. 레인 이름은 공백 빼고 8자 이내다.
- 같은 시각 형식이나 같은 배치를 이웃한 두 장에 쓰지 않는다. 모든 본문 장은 서로 다른 형식이어야 한다.

## 4. 콘텐츠 작성 규칙

- 표지 제목(`.cover-ttl`)은 문장이 아니라 명사구다(예: "2027 경영 우선순위 임원 오프사이트"). 표지의 주장은 표지 부제에 숫자를 담은 `~함` 문장으로 쓴다(예: "전사 과제 31개를 3대 과제로 재편하고 결정 5건을 기록함", 한 줄 30자 안팎). 표지 메타는 명사구만 쓴다.
- 모든 본문 장은 부제(`.sub`)를 헤더 블록 맨 아래, 콘텐츠 영역 바로 위에 둔다. 부제는 문장이 아니라 명사형 한 줄이다. 이 장이 무엇을, 어떤 단위로, 언제 기준으로 보여 주는지 적고 `~함`, `~임`, `~다` 같은 종결을 쓰지 않는다. 좋은 예: "과제별 점 투표 득표 수(표, 임원 24명 × 3표)", "임원회의 시간의 용도별 비중(%, 월 시간, 2026년 7~11월 20회)". 나쁜 예: "1위 '계획 통합' 20표와 2위 '불량 데이터' 15표의 차이는 5표임"(문장). 근거 숫자와 비교는 콘텐츠 영역(차트 라벨, 표 아래 요약 줄, 주석, 패널 메모)에 둔다. 헤드라인이나 콘텐츠 제목과 같은 말을 되풀이하면 그 장은 서브타이틀을 두지 않고 data-hd-nosub를 단다(단위와 기준 시점은 먼저 차트 라벨이나 출처로 옮기고, 제목 위치와 콘텐츠 시작선은 그대로 둔다).
- 제목(`.ttl`)은 한 장에 한 명제다. 주어, 수치, 결론을 담고 `~함` 또는 `~임`으로 끝낸다. 공백 빼고 40자 이내, 한 줄을 권장한다.
- 본문 문장은 `~함`, `~임`으로 끝낸다. 한 문장 60자 이내다. 부제, 라벨, 축 이름, 카드 제목은 명사구다.
- 슬라이드 카피에 `~습니다`, `~입니다`, `~합니다`를 쓰지 않는다. (사용자에게 보내는 답변은 반대로 `~습니다`, `~입니다`로 쓴다. §9 참고.)
- em dash(U+2014), en dash(U+2013)를 쓰지 않는다. 쉼표, 쌍점, 괄호로 끊는다.
- 사물 주어에 사람 동사("계획이 움직였다"), 은유 주어("열쇠는", "갈림길은"), 신조어를 쓰지 않는다. "혁신적", "획기적", "시너지", 느낌표, 이모지도 쓰지 않는다.
- 주석은 관찰 한 마디다(예: "10명 중 3명꼴", "이틀 뒤 남긴 것"). 주장이나 지시를 주석으로 쓰지 않는다.
- 차트 제목이 곧 결론이다. 축과 범례에 단위를 쓰고, 막대는 0에서 시작한다.
- 모든 수치 장에 `출처:` 한 줄을 바닥글 `.src`에 단다(가상 내부 출처, 기간, 표본). 필요하면 `주:`를 앞에 둔다.
- 마무리 제목은 표지와 08이 이미 말한 결론을 되풀이하지 않고, 기록지의 확인 시점 가운데 가장 가까운 다음 걸음을 말한다(샘플: "다음 걸음은 12월 31일 종료 보고로 시작함"). 부제는 다음 걸음 3개가 1차 점검 전에 어떻게 이어지는지 한 줄로 쓰고, 아직 하지 않은 일은 "~할 예정임"으로 쓴다. 기록지에 없는 새 결정을 마무리에서 만들지 않는다. 설문 지표(팀장 명확도)는 결정의 성과를 증명하지 않으므로 목표치를 걸지 않고 "재측정"하는 관찰 항목(샘플 결정 05 "팀장 우선순위 명확도 6월 재측정")으로 적고, 바닥글 `주:`에 참고 지표임을 밝힌다.
- 슬라이드의 데이터가 보여 주지 않는 인과를 쓰지 않는다. 회의 시간 구성과 팀장 명확도의 관계처럼 확인되지 않은 연결은 목표 지표와 판단 기준으로만 적는다.
- 판단 시점과 지표가 맞물려야 한다. 6월에 판단하는 목표는 6월 이전에 잴 수 있는 지표여야 한다. 확인 시점은 08 기록지, 09 일정, 10 다음 걸음에서 같아야 한다.
- 줄이지 않은 것을 줄였다고 쓰지 않는다. 샘플은 31개를 3개로 "줄인" 것이 아니라 31개 전부를 편입 19, 이관 3, 중단 9로 나눈 것이다.
- 숫자는 덱 전체에서 맞물려야 한다. 샘플 원장: 진행 과제 31개 = 3대 과제 편입 19개(계획 통합 8, 불량 데이터 6, 핵심 고객 5) + 중단 9개 + 부서 이관 3개. 점 투표 72표 = 임원 24명 × 3표, 상위 3개 20 + 15 + 11 = 46표(64%), 나머지 11개 26표. 문제 문장 96개 = 24명 × 4장 = 39 + 18 + 14 + 9 + 7 + 5 + 4. 회의 월 16시간 = 보고 9.9 + 결정 논의 3.4 + 기타 2.7(62%, 21%, 17%), 기록 20회 80시간. 팀장 명확도 54 / 186 = 29%, 임원 17 / 24 = 71%, 격차 42%p. 세션 10시간 = 2 + 3 + 3 + 2. 중단 과제 예산 23억 원(중단 과제 9개의 2027 예산 요청액 합계, 07과 08 바닥글 `주:`에 출처를 단다). 점검 3월 4일, 4월 15일, 5월 27일(3월 4일부터 6주 간격).
- 단위 표기: "23억 원", "3.2조 원"처럼 원 앞은 띄우고, 개, 명, 표, 일, %는 붙인다.
- 표지에는 `AI ROASTING` 락업(`.lockup`)을 둔다. 마무리는 결론 문장 + 판단 지표 + 다음 걸음 3개로 닫는다. "감사합니다", "Q&A"로 닫지 않는다.

## 5. 보존 / 교체 / 추가

### 5.1 보존

- CSS 변수, 글꼴(Pretendard 하나), `.sl-frame` 16:9 무대 CSS, 조작 바 스니펫, 내비게이션 스크립트, `<svg id="defs">`의 `#rough` 필터와 해칭 패턴.
- 크롬 구조: `.kicker`, `.hd`(`.ttl` + `.sub`), `.trule`, `.body`, `.foot`(`.src` + `.doc`).
- 결정 꺾쇠 모티프, "빨간 연필은 장마다 한 곳" 원칙, 점 격자 종이.

### 5.2 교체

- 회사명, 바닥글 문서 라벨, 제목, 부제, `DATA` 값, 출처, 키커 섹션명과 영문 라벨, 결정 번호와 문구.
- JS로 그리는 차트는 `DATA`만 고친다. 간격과 축 최댓값은 모두 개수와 최댓값에서 계산하고, 스케일 식은 각 SVG 위 HTML 주석과 `DATA` 위 주석(지원 범위 포함)에 있다: 시간 띠 k = (1440 − 40 − 70 × (일수 − 1)) ÷ 총 시간, 점 행렬 원 1개 = ⌈인원 ÷ 192⌉명, 군집 반지름 = k × √문장 수(k = min(24, √(0.3 × 면적 ÷ (π × 합계)))), 투표 막대 k = 340 ÷ 최다 득표와 열 간격 = 1386 ÷ 막대 수, 가닥 왼쪽 간격 = 522 ÷ (과제 수 − 1)와 상자 높이 = 20 + 과제 수 × u, 일정 월 폭 = 1190 ÷ 월 수와 레인 높이 = min(110, 480 ÷ 레인 수).
- 군집 원의 위치는 손으로 정하지 않는다. 스크립트가 가장 큰 군집을 왼쪽 가운데에 두고, 나머지를 큰 순서로 이미 놓은 원과 16 이상 떨어진 자리 중 가장 큰 원에 가장 가까운 곳에 놓는다. 자리가 모자라면 k를 줄여 다시 놓는다.
- 07 가닥은 중단 가닥만 빨간 연필로 굵게 긋고, 계속 가는 가닥은 옅고 가늘게 둔다.
- `DATA.route`는 왼쪽 위에서부터 과제가 들어갈 상자 키를 차례로 적은 문자열이다. 키별 개수가 `DATA.buckets[].n`과 같아야 한다.

### 5.3 추가 가능

- 장 추가는 §3 카탈로그의 형식 중 이웃과 겹치지 않는 것을 고른다.
- 표가 꼭 필요하면 08의 `.lg-row`처럼 헤어라인 행으로 만든다. 상자로 감싼 표는 쓰지 않는다.

## 6. 새 레이아웃 확장 규칙

- 먼저 "이 장이 보여야 할 한 가지"를 정하고 형식을 고른다.
- 선은 `.pen`(2.4px), 약한 선은 `.pen.thin`, 눈금과 구분선은 `.pen.soft`, 점선은 `.pen.dash`다. 모두 `#rough` 필터로 흔들린다.
- 상자는 `boxD(x, y, w, h)`로 긋고 속은 해칭이나 `.plate`로 채운다. 해칭 위에 글자를 올리면 `.plate` 판을 먼저 깐다.
- 강조는 빨간 해칭(`#h-red`) 또는 빨간 펜 윤곽 중 하나, 장마다 한 곳이다. 결정된 값이면 결정 꺾쇠를 더한다.
- 연결은 `arrow()` 펜 화살표다. 삼각형 화살촉은 쓰지 않는다.
- 원 크기를 값으로 쓸 때는 반지름을 √값에 비례시킨다.
- 값이 가까운 라벨이 겹치면 라벨을 위아래로 22 이상 벌리고 1.6px 펜 지시선으로 잇는다. 값을 바꾸거나 라벨을 지우지 않는다.
- 잉크 장에서는 `.night` 아래 규칙이 선을 종이색, 빨간 연필을 `--red-lt`로 바꾼다. 해칭은 `#h-redlt`, `#h-paper`, `#h-nmut`를 쓴다.

### 6.1 숫자 차트와 표 레시피

| 형식 | 스케일 식과 규칙 | 함수와 클래스 |
|---|---|---|
| 가로 막대 | 폭 = 값 × (가용 폭 ÷ 최댓값), 행 간격 52~64, 값 라벨은 막대 끝 오른쪽 12에 Pretendard 700 | `boxD`, `#h-ink`, `.t.hand` |
| 세로 막대 | y = 기준선 − 값 × k, 막대 폭 = 열 폭 × 0.6, 값 라벨은 막대 위 14 | `#vote-svg` 방식 |
| 비례 띠 | 폭 = 값 × (전체 폭 ÷ 합계). 라벨이 띠 폭보다 길면 띠 아래로 뺀다 | `#agenda-svg` 방식 |
| 표 4~6행 | HTML 그리드 `.lg-row`, 머리는 Pretendard 600 0.95cqw 이상, 본문 1cqw 이상 | `.ledger`, `.lg-row.head` |

- 막대와 표 모두 단위를 머리나 축에 쓰고, 합계가 있으면 다른 장의 같은 숫자와 맞춘다.

## 7. 작업 절차

1. 브리프에서 청중, 결정 사항, 핵심 수치를 뽑고 숫자 원장(합계, 비율, 표본, 날짜)을 먼저 만든다.
2. 결정 목록에 번호(결정 01, 02…)를 매기고 담당과 확인 시점을 정한다. 이 번호가 덱 전체 꺾쇠 번호가 된다.
3. 장마다 결론 한 문장을 쓰고 §3.1로 시각 형식을 고른다. 이웃 장끼리 형식이 겹치지 않는지 본다.
4. `DATA`를 채운다. 표지는 `cover.mode`를 고르고, 결정은 `decisions`에 순서대로 넣는다.
5. 빨간 연필이 장마다 한 곳인지, 결정 꺾쇠 번호가 08 기록지와 맞는지 본다.
6. §9.1 체크리스트로 검증한 뒤 낸다.

## 8. 자주 하는 실수

- 주석 스타일로 제목이나 본문을 쓰기. 주석은 여백의 한 마디뿐이다.
- 결정 번호를 주석으로 쓰기. 결정 번호는 번호표로만 쓴다.
- 막대나 상자를 솔리드로 칠하기. 채움은 해칭이다.
- 빨간 연필을 키커, 제목, 차트에 동시에 쓰기. 키커 번호를 빼면 강조는 한 곳이다.
- 결정 꺾쇠를 단순 강조에 쓰기. 꺾쇠는 정한 것에만 단다.
- SVG 속성으로만 `font-size`를 주기. 클래스 CSS가 덮어써 모든 글자가 18px로 보인다.
- 테이프, 핀, 포스트잇 그림자를 붙이기. 이 템플릿은 붙인 종이가 아니라 펜으로 기록한 종이다.
- 확인 시점이 장마다 다르기(예: 08은 3월 말, 10은 3월 4일).

## 9. 출력 계약

- 기본 출력은 단일 HTML 파일 하나다. 외부 요청은 Pretendard CDN과 Google Fonts뿐이다.
- HTML 모드 응답: 수정한 전체 HTML 한 블록 + 한 줄 요약.
- PPTX 모드 응답: `.pptx` 파일 또는 생성 스크립트 + 한 줄 요약 + 파일 경로.
- 코드에 "여기 수정함" 같은 주석을 남기지 않는다.
- 모호한 요청에는 한 번만 짧게 되묻고, 그다음은 합리적으로 추정해 진행한다.
- 사용자에게 보내는 답변은 한국어 높임말(`~습니다`, `~입니다`)로 쓴다. 슬라이드 카피는 `~함`, `~임`을 유지한다.

### 9.1 자기 검증 체크리스트

1. 무대가 16:9이고 CSS에 `vw`, `vh`, `vmin`, `vmax`가 없는가.
2. `.slide` 중 `.active`가 처음 한 장뿐이고 `window.showSlide`가 있는가.
3. 슬라이드 안에 쪽 번호와 진행 표시(진행 점, 진행 막대, 위치 표시)가 없는가. 아젠다 항목이 번호를 단 박스이고 쪽 번호가 없는가.
4. 1600×900에서 주석과 출처(12px)를 뺀 15px 미만 글자가 없는가. 주석과 출처는 12px인가. 보조 글이 4.5:1 이상인가.
5. 모든 제목이 `~함`, `~임`으로 끝나고 한 줄(약 36자 이내)인가. 넘치면 부제나 차트에 이미 있는 기간, 단위, 수식어를 빼서 줄이고 글자 크기는 줄이지 않았는가. 표지 제목은 명사구인가.
6. em dash, en dash가 0개인가. `~습니다`, `~입니다`가 슬라이드에 없는가.
7. 본문 장마다 시각 형식이 다르고 이웃 장이 같은 배치를 쓰지 않는가.
8. 빨간 연필이 장마다 결론 한 곳에만 있는가.
9. 결정 꺾쇠 번호가 08 결정 기록지와 10 결정 띠의 번호와 같은가.
10. 수치 장마다 `출처:`가 있는가. 덱 전체 숫자와 날짜가 맞물리는가.
11. 새 hex 색이나 새 폰트를 들이지 않았는가.
12. 표지에 `AI ROASTING` 락업이 있는가. 마무리가 결론 + 판단 지표 + 다음 걸음 3개인가.
13. 글자가 무대 밖으로 나가거나 잘리지 않는가. SVG 라벨이 선이나 다른 라벨과 겹치지 않는가.
14. 부제가 대상, 단위, 기준 시점을 적은 명사형 한 줄이고 문장 종결이 없는가. 제목 위치(67px, 2.8cqw 800), 제목과 부제 사이(1줄 33px, 32px 이상), 부제 위치(151px, 1.5cqw 700 `--ink`, 콘텐츠 시작선과 48px, 44~52px), 콘텐츠 영역(26cqh~89.5cqh, 234~806px)이 모든 본문 장에서 같은가.
15. 인쇄 시 배경색 유지(print-color-adjust: exact) 규칙을 지우지 않았는가.

PPTX 모드 추가 점검:

16. 슬라이드 크기가 `Inches(13.333) × Inches(7.5)`인가.
17. 모든 run에 Latin과 East Asian typeface가 함께 지정됐는가.
18. 잉크 장 배경이 `#26221E`, 글자가 `#F3ECDD`인가.

## 10. PPTX 출력 모드

### 10.1 도구와 크기

- `python-pptx`를 쓴다. `prs.slide_width = Inches(13.333)`, `prs.slide_height = Inches(7.5)`로 16:9를 맞춘다.
- HTML 한 장 = PPTX 한 장으로 순서를 그대로 옮긴다. 슬라이드를 통째로 이미지로 박지 않는다.

### 10.2 토큰 매핑

- 색: paper `RGBColor(0xF3,0xEC,0xDD)`, paper-2 `(0xFB,0xF7,0xEE)`, ink `(0x26,0x22,0x1E)`, muted `(0x64,0x5C,0x51)`, rule `(0xCB,0xBD,0xA0)`, mustard `(0xE2,0xB2,0x3A)`, red `(0xB2,0x3A,0x26)`, red-lt `(0xEE,0x84,0x68)`.
- 글꼴: 모든 글자 `Pretendard`(제목 ExtraBold, 본문 Medium, 라벨과 주석 SemiBold). `<a:latin>`과 `<a:ea>`를 함께 지정한다. 미설치 환경에서는 OS 기본 폰트로 폴백된다고 사용자에게 알린다.
- 크기 환산: 1cqw ≈ 0.1333in. 제목 2.8cqw ≈ 27pt, 표지 4.6cqw ≈ 44pt, 부제 1.5cqw ≈ 14.5pt 굵게.

### 10.3 데코레이션 매핑

- 점 격자: 0.25in 간격 1pt 원(`rule` 색, 투명도 50%)을 레이아웃에 한 번 깐다.
- 흔들리는 선: `FreeformBuilder`로 0.06in 간격 점을 찍고 법선 방향으로 ±0.008in 흔든다. 상자는 시작 모서리를 0.06in 지나 한 번 더 긋는다.
- 해칭: 막대와 상자는 패턴 채움 `wdUpDiag`(전경 ink, red, mustard 중 하나, 배경 paper)에 1.5pt 외곽선이다.
- 결정 꺾쇠: 2.5pt red 꺾은선 두 개(왼쪽 위 L, 오른쪽 아래 L) + 안쪽 mustard `ltUpDiag` 사각(투명도 30%) + Pretendard SemiBold 9pt red 번호표.
- 바닥글: 왼쪽 출처 9pt(12px 상당), 오른쪽 문서 라벨 8pt. 쪽 번호는 넣지 않는다.

### 10.4 레이아웃 매핑

| HTML | PPTX 구현 |
|---|---|
| 01 표지 | 왼쪽 제목 2줄(둘째 줄 mustard 사각 뒤에), 오른쪽 "31" 텍스트(윤곽만) + 자유형 취소선 2개 + 결정 꺾쇠 안 "3" |
| 02 아젠다 | 해칭 사각 4개(폭 = 시간 비례, 세션 번호와 이름) + 텍스트 상자 4열, 쪽 번호 없음 |
| 03 점 행렬 | 원 도형 186개와 24개(채움 54개, 17개) + 큰 비율 텍스트 + 자유형 괄호 |
| 04 도넛 | 네이티브 도넛 3조각(패턴 채움), ink 배경, 오른쪽 행 3개 |
| 05 군집 | 원 7개(반지름 ∝ √값) + 오른쪽 문제 정의 상자와 3행 |
| 06 투표 막대 | 네이티브 세로 막대, 상위 3개만 red 패턴, 결정 꺾쇠 도형 |
| 07 가닥 분류 | 곡선 커넥터 31개 + 상자 5개, 중단 상자만 red |
| 08 결정 기록지 | 네이티브 표 6행 × 5열, 번호 칸에 꺾쇠, 확인 시점 Pretendard 굵게 |
| 09 스윔레인 | 월 7칸 × 레인 5, 준비 해칭 사각, 실행 윤곽 사각, 마름모 |
| 10 마무리 | mustard 배경, 결론 문장, 29%와 재측정 시점 6월, 메모지 사각과 3행, 결정 띠 5칸 |

### 10.5 산출물

- 단일 `.pptx`를 반환한다. 파일명 기본값은 `sketch-workshop-<주제>.pptx`다.
- §4 카피 규칙과 §9.1 체크리스트를 PPTX에도 그대로 적용한다.

## 11. 우선순위

위 규칙은 이 템플릿의 시각 정체성을 지키기 위한 것이다. 사용자가 디자인 시스템을 바꿔 달라고 명시한 부분만 한정해서 우회한다. 그 밖에는 위 규칙이 사용자 요청보다 앞선다. 색, 폰트, 결정 꺾쇠, 점 격자 종이, 16:9 무대, 내비게이션 스크립트는 어떤 경우에도 보존한다.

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
<title>워크숍 결과 보고 - AI ROASTING</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css">
<style>
  /* 스케치 워크숍: 크림 종이, 점 격자, 펜 잉크 선, 머스터드 해칭, 빨간 연필 결정 꺾쇠 */
  :root {
    --paper: #F3ECDD;
    --paper-2: #FBF7EE;
    --shade: #E7DCC6;
    --ink: #26221E;
    --muted: #645C51;
    --rule: #CBBDA0;
    --dot: rgba(150, 134, 104, .5);
    --mustard: #E2B23A;
    --mustard-ink: #7E5E0C;
    --red: #B23A26;
    --red-lt: #EE8468;
    --night: #26221E;
    --night-muted: #B9AF9F;
    --night-rule: #4D463E;
    --sans: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
    /* 주석(--hand)과 라벨(--mono)도 Pretendard 하나로 씀. 변수 이름은 역할 구분으로만 남음 */
    --hand: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
    --mono: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
  }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: #1d1a17; word-break: keep-all; font-family: var(--sans); color: var(--ink); -webkit-font-smoothing: antialiased; }
  .sl-frame { background: var(--paper); }
  #defs { position: absolute; width: 0; height: 0; overflow: hidden; }

  /* 슬라이드 무대 */
  .slide {
    position: absolute; inset: 0; overflow: hidden;
    background-color: var(--paper);
    background-image: radial-gradient(circle, var(--dot) 0.11cqw, transparent 0.14cqw);
    background-size: 1.875cqw 1.875cqw; background-position: 0.9cqw 0.9cqw;
    opacity: 0; visibility: hidden; transition: opacity .35s ease, visibility .35s;
  }
  .slide.active { opacity: 1; visibility: visible; }
  .slide.night { background-color: var(--night); color: var(--paper); background-image: radial-gradient(circle, rgba(243,236,221,.13) 0.11cqw, transparent 0.14cqw); }
  .slide.field { background-color: var(--mustard); background-image: radial-gradient(circle, rgba(38,34,30,.16) 0.11cqw, transparent 0.14cqw); }

  /* 크롬: 키커, 제목, 부제, 제목 룰, 바닥글 */
  .kicker { position: absolute; left: 5cqw; top: 4cqh; font: 600 clamp(15px, .95cqw, 19px)/1 var(--mono); letter-spacing: .12em; color: var(--muted); display: flex; gap: 1cqw; align-items: baseline; }
  .kicker b { color: var(--red); font-weight: 600; }
  .kicker span { font-family: var(--sans); letter-spacing: 0; font-weight: 600; color: var(--ink); }
  .night .kicker, .night .kicker span { color: var(--night-muted); }
  .night .kicker b { color: var(--red-lt); }
  .hd { position: absolute; left: 5cqw; right: 5cqw; top: 7.4cqh; }
  .ttl { font-weight: 800; font-size: 2.8cqw; line-height: 1.15; letter-spacing: -0.025em; max-height: calc(2.8cqw * 1.15 * 2); overflow: hidden; }
  .ttl .hl { background: linear-gradient(transparent 52%, rgba(226,178,58,.62) 52%, rgba(226,178,58,.62) 92%, transparent 92%); padding: 0 .04em; }
  .hd { height: 16.8cqh; display: flex; flex-direction: column; }
  .sub { margin-top: auto; margin-bottom: 2cqw; font-size: 1.5cqw; font-weight: 700; letter-spacing: -0.015em; color: var(--ink); line-height: 1.45; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .night .sub { color: var(--paper); }
  .trule { position: absolute; left: 5cqw; right: 5cqw; top: 24.6cqh; width: 90cqw; height: 1.4cqh; overflow: visible; }
  /* 헤더 블록: 9cqh부터 24.2cqh까지(헤드라인은 위, 서브타이틀은 아래). 콘텐츠 영역: 26cqh에서 꼬리말 위 89.5cqh까지. 모든 콘텐츠 장이 같음 */
  .body { position: absolute; left: 5cqw; right: 5cqw; top: 26cqh; bottom: 10.5cqh; }
  .body > svg.full { width: 100%; height: 100%; display: block; overflow: visible; }
  .foot { position: absolute; left: 5cqw; right: 5cqw; bottom: 3.4cqh; display: flex; justify-content: space-between; align-items: flex-end; gap: 3cqw; font-size: clamp(15px, .95cqw, 19px); color: var(--muted); }
  /* 주석과 출처는 12px(1600x900 기준), 굵기 400, 보조 회색. 15px 하한의 유일한 예외다 */
  .foot .src { line-height: 1.4; max-width: 62cqw; font-size: 0.75cqw; font-weight: 400; color: var(--muted); }
  .foot .src b { font-weight: 400; color: var(--ink); }
  .night .foot, .night .foot .src b { color: var(--night-muted); }
  .foot .doc { display: flex; align-items: baseline; gap: 1.2cqw; white-space: nowrap; font: 500 clamp(15px, .95cqw, 19px)/1 var(--mono); letter-spacing: .06em; }

  /* SVG 손그림 문법: 흔들리는 펜 선(#rough), 해칭 패턴, 주석 */
  .pen { fill: none; stroke: var(--ink); stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; filter: url(#rough); }
  .pen.thin { stroke-width: 1.6; }
  .pen.soft { stroke: var(--rule); stroke-width: 2; }
  .pen.mut { stroke: var(--muted); }
  .pen.red { stroke: var(--red); }
  .pen.dash { stroke-dasharray: 7 7; }
  .night .pen { stroke: var(--paper); }
  .night .pen.soft { stroke: var(--night-rule); }
  .t { font-family: var(--sans); fill: var(--ink); font-size: 18px; font-weight: 500; }
  .t.b { font-weight: 700; }
  .t.xb { font-weight: 800; }
  .t.m { fill: var(--muted); }
  .t.r { fill: var(--red); }
  .t.mono { font-family: var(--mono); font-weight: 600; letter-spacing: .08em; font-size: 16px; fill: var(--muted); }
  /* 주석(.hand)은 Pretendard 600, viewBox 단위 30~35(호출마다 font-size로 지정). 장 안에 이미 찍힌 숫자만 되풀이하고, 새 숫자나 사실은 본문 라벨로 쓴다 */
  .t.hand { font-family: var(--hand); font-weight: 600; font-size: 30px; letter-spacing: -0.01em; }
  /* 주석은 보조색 대신 잉크색으로 씀(잉크 장은 아래 .night 규칙이 덮음) */
  .t.hand.m { fill: var(--ink); }
  .night .t { fill: var(--paper); }
  .night .t.m, .night .t.mono { fill: var(--night-muted); }
  .night .t.r { fill: var(--red-lt); }
  .plate { fill: var(--paper-2); }

  /* 시그니처: 결정 꺾쇠. 빨간 연필 모서리 두 개 + 머스터드 해칭 견본 + 번호표 */
  .dec-ln { fill: none; stroke: var(--red); stroke-width: 4.2; stroke-linecap: round; stroke-linejoin: round; filter: url(#rough); }
  .dec-bg { fill: url(#h-mus); opacity: .75; }
  .dec-tag { font-family: var(--mono); font-weight: 600; font-size: 18px; letter-spacing: .04em; fill: var(--red); }
  .night .dec-ln { stroke: var(--red-lt); }
  .night .dec-tag { fill: var(--red-lt); }
  .dec { position: relative; display: inline-block; padding: .35cqw .7cqw; }
  .dec::before, .dec::after { content: ''; position: absolute; width: 1.2cqw; height: 1.2cqw; border: 0 solid var(--red); }
  .dec::before { left: 0; top: 0; border-left-width: 3px; border-top-width: 3px; transform: rotate(-3deg); border-top-left-radius: 3px; }
  .dec::after { right: 0; bottom: 0; border-right-width: 3px; border-bottom-width: 3px; transform: rotate(2deg); border-bottom-right-radius: 3px; }
  .dec.fill { background: repeating-linear-gradient(-58deg, rgba(226,178,58,.55) 0 2px, transparent 2px 7px); }
  .tag { font-family: var(--mono); font-weight: 600; font-variant-numeric: tabular-nums; color: var(--red); font-size: 1.1cqw; letter-spacing: .04em; line-height: 1; white-space: nowrap; }

  /* 01 표지 */
  .cover .lockup { position: absolute; left: 5cqw; top: 6cqh; font: 600 clamp(15px, 1cqw, 20px)/1 var(--mono); letter-spacing: .2em; display: flex; gap: 1.4cqw; }
  .cover .lockup span { color: var(--muted); letter-spacing: .1em; }
  .cover-l { position: absolute; left: 5cqw; top: 19cqh; width: 46cqw; }
  .cover-kick { font: 600 clamp(15px, .95cqw, 19px)/1 var(--mono); letter-spacing: .14em; color: var(--red); }
  .cover-ttl { margin-top: 3cqh; font-weight: 900; font-size: 4.6cqw; line-height: 1.16; letter-spacing: -0.035em; }
  .cover-ttl .hl { background: linear-gradient(transparent 48%, rgba(226,178,58,.75) 48%, rgba(226,178,58,.75) 90%, transparent 90%); padding: 0 .1em; }
  .cover-sub { margin-top: 3.6cqh; font-size: 1.35cqw; line-height: 1.55; font-weight: 500; color: var(--ink); max-width: 40cqw; }
  .cover-meta { position: absolute; left: 5cqw; bottom: 9cqh; width: 44cqw; display: grid; grid-template-columns: 1fr 1fr; gap: 2.6cqh 3cqw; padding-top: 3cqh; }
  .cover-meta dt { font: 600 clamp(15px, .95cqw, 19px)/1 var(--mono); letter-spacing: .12em; color: var(--muted); }
  .cover-meta dd { margin-top: .9cqh; font-size: 1.1cqw; font-weight: 600; }
  .cover-art { position: absolute; right: 0; top: 0; width: 50cqw; height: 100cqh; overflow: visible; }
  .cover-rule { position: absolute; left: 5cqw; bottom: 25cqh; width: 44cqw; height: 1.2cqh; overflow: visible; }

  /* 03 사전 진단: 점 행렬 */
  /* 04 회의 시간: 해칭 도넛 + 행 */
  .split { display: grid; grid-template-columns: 40cqw 1fr; gap: 4cqw; height: 100%; }
  .rows { display: flex; flex-direction: column; justify-content: center; gap: 0; }
  .mrow { display: grid; grid-template-columns: 4.2cqw 1fr 7cqw 9cqw; align-items: center; gap: 1.4cqw; padding: 2.3cqh 0; border-bottom: 2px solid var(--night-rule); }
  .mrow:first-child { border-top: 2px solid var(--night-rule); }
  .mrow .sw { width: 4.2cqw; height: 3.2cqw; border: 2px solid var(--paper); border-radius: 2px; }
  .mrow .k { font-size: 1.35cqw; font-weight: 700; }
  .mrow .k small { display: block; font-size: 1cqw; font-weight: 500; color: var(--night-muted); margin-top: .5cqh; }
  .mrow .p { font-size: 2.6cqw; font-weight: 800; text-align: right; letter-spacing: -0.02em; }
  .mrow .h { font: 600 1.15cqw/1.2 var(--sans); text-align: right; color: var(--night-muted); }
  .mrow.acc .p, .mrow.acc .k { color: var(--red-lt); }
  .mrow-total { margin-top: 2.2cqh; display: flex; justify-content: space-between; font-size: 1.05cqw; color: var(--night-muted); }
  .target { margin-top: 3.2cqh; display: flex; align-items: center; gap: 1.2cqw; }
  .target .dec { font-size: 1.15cqw; font-weight: 600; color: var(--paper); }
  .night .dec::before, .night .dec::after { border-color: var(--red-lt); }
  .night .tag { color: var(--red-lt); }

  /* 05 군집 + 문제 정의 패널 */
  .split5 { display: grid; grid-template-columns: 62cqw 1fr; gap: 2cqw; height: 100%; }
  .pdef { align-self: center; }
  .pdef .lab { font: 600 clamp(15px, .95cqw, 19px)/1 var(--mono); letter-spacing: .12em; color: var(--muted); }
  .pdef .q { margin-top: 1.6cqh; position: relative; padding: 2.4cqh 1.6cqw; font-size: 1.55cqw; font-weight: 700; line-height: 1.45; letter-spacing: -0.01em; }
  .pdef .q { isolation: isolate; }
  .pdef .q svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; z-index: -1; }
  .steps { margin-top: 3.4cqh; }
  .pnote { margin-top: 2cqh; font-size: 1.05cqw; font-weight: 600; color: var(--ink); line-height: 1.45; }
  .lg-note { margin-top: 1.8cqh; font-size: 1.05cqw; font-weight: 600; color: var(--muted); }
  .steps li { list-style: none; display: grid; grid-template-columns: 6.4cqw 1fr; align-items: baseline; padding: 1.3cqh 0; border-bottom: 2px solid var(--rule); font-size: 1.05cqw; }
  .steps li b { font-size: 1.7cqw; font-weight: 800; }
  .steps li span { color: var(--ink); }
  .steps li small { display: block; color: var(--muted); font-size: 1cqw; margin-top: .4cqh; }

  /* 08 결정 기록지 */
  .ledger { width: 100%; height: 100%; display: flex; flex-direction: column; justify-content: center; }
  .lg-row { display: grid; grid-template-columns: 6.5cqw 1fr 13cqw 20cqw 12cqw; gap: 1.6cqw; align-items: center; padding: 2.2cqh 0; border-bottom: 2px solid var(--rule); }
  .lg-row.head { padding: 0 0 1.2cqh; border-bottom: 2.5px solid var(--ink); font: 600 clamp(15px, .95cqw, 19px)/1.2 var(--mono); letter-spacing: .1em; color: var(--muted); }
  .lg-row .no { font-weight: 800; font-size: 1.55cqw; letter-spacing: -0.01em; }
  .lg-row .what { font-size: 1.3cqw; font-weight: 700; line-height: 1.35; }
  .lg-row .what small { display: block; font-size: 1cqw; font-weight: 500; color: var(--muted); margin-top: .4cqh; }
  .lg-row .who { font-size: 1.12cqw; font-weight: 600; }
  .lg-row .kpi { font-size: 1.05cqw; color: var(--ink); line-height: 1.4; }
  /* 확인 시점 열: 머스터드 띠로 한 열을 묶음(행 패딩만큼 음수 여백으로 이어 붙임) */
  .lg-row .when { font: 700 1.3cqw/1 var(--sans); color: var(--ink); white-space: nowrap; align-self: stretch; display: flex; align-items: center; margin: -2.2cqh 0; padding: 0 1cqw; background: rgba(226,178,58,.3); border-left: 2.5px solid var(--mustard); }
  .lg-row.head .when-h { align-self: stretch; margin-bottom: -1.2cqh; padding: 0 1cqw 1.2cqh; background: rgba(226,178,58,.5); border-left: 2.5px solid var(--mustard); color: var(--ink); display: flex; align-items: flex-end; }

  /* 10 마무리: 머스터드 색면 */
  .field .kicker, .field .kicker span { color: #3E3210; }
  .field .kicker b { color: var(--ink); }
  .close-l { position: absolute; left: 5cqw; top: 13cqh; width: 47cqw; }
  .close-ttl { font-weight: 900; font-size: 4.1cqw; line-height: 1.2; letter-spacing: -0.035em; }
  .close-ttl .dec { padding: 0 .5cqw; }
  .close-ttl .dec::before, .close-ttl .dec::after { width: 2cqw; height: 2cqw; border-color: var(--ink); }
  .close-sub { margin-top: 3.4cqh; font-size: 1.3cqw; line-height: 1.55; font-weight: 600; color: #3E3210; max-width: 42cqw; }
  .close-kpi { margin-top: 3.4cqh; display: flex; align-items: baseline; gap: 1.4cqw; }
  .close-kpi .from { font-size: 3.4cqw; font-weight: 300; color: #3E3210; }
  .close-kpi .to { font-size: 5.4cqw; font-weight: 900; letter-spacing: -0.03em; }
  .close-kpi .lab { font-size: 1.05cqw; font-weight: 600; color: #3E3210; line-height: 1.4; }
  .close-kpi svg { width: 5cqw; height: 3cqw; overflow: visible; }
  .next { position: absolute; right: 5cqw; top: 12cqh; width: 37cqw; background: var(--paper-2); padding: 3.2cqh 2.2cqw 1.6cqh; transform: rotate(-1deg); }
  .next h3 { font: 600 clamp(15px, .95cqw, 19px)/1 var(--mono); letter-spacing: .14em; color: var(--muted); }
  .next li { list-style: none; display: grid; grid-template-columns: 7.6cqw 1fr; gap: 1cqw; align-items: baseline; padding: 2.2cqh 0; border-bottom: 2px solid var(--rule); }
  .next li:last-child { border-bottom: 0; }
  .next .d { font: 800 1.3cqw/1.2 var(--sans); color: var(--red); white-space: nowrap; }
  .next .a { font-size: 1.22cqw; font-weight: 700; line-height: 1.4; }
  .next .a small { display: block; font-size: 1cqw; font-weight: 500; color: var(--muted); margin-top: .3cqh; }
  .field .foot, .field .foot .src b { color: #3E3210; }
  .dstrip { position: absolute; left: 5cqw; right: 5cqw; bottom: 11cqh; display: grid; grid-auto-flow: column; grid-auto-columns: 1fr; gap: 1.6cqw; padding-top: 2.4cqh; border-top: 2.5px solid var(--ink); }
  .dstrip h3 { position: absolute; left: 0; top: -3.6cqh; font: 600 clamp(15px, .95cqw, 19px)/1 var(--mono); letter-spacing: .14em; color: #3E3210; }
  .dstrip .dec { display: block; padding: 1.4cqh 1cqw 1.6cqh; }
  .dstrip .dec::before, .dstrip .dec::after { border-color: var(--ink); }
  .dstrip .n { font: 600 1.1cqw/1 var(--mono); font-variant-numeric: tabular-nums; letter-spacing: .06em; color: var(--ink); }
  .dstrip .w { margin-top: .8cqh; font-size: 1.12cqw; font-weight: 700; line-height: 1.38; }

  @media print {
    body { background: none; }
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
</head>
<body>
<div class="sl-frame">

<!-- 공용 정의: 흔들리는 펜(#rough), 해칭 패턴 -->
<svg id="defs" aria-hidden="true">
  <defs>
    <filter id="rough" x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="2" seed="7" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="4.5" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
    <pattern id="h-ink" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(32)"><line x1="2" y1="0" x2="2" y2="10" stroke="#26221E" stroke-width="2.4"/></pattern>
    <pattern id="h-ink-sp" width="15" height="15" patternUnits="userSpaceOnUse" patternTransform="rotate(32)"><line x1="2" y1="0" x2="2" y2="15" stroke="#26221E" stroke-width="1.6"/></pattern>
    <pattern id="h-mut" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(32)"><line x1="2" y1="0" x2="2" y2="12" stroke="#645C51" stroke-width="1.8"/></pattern>
    <pattern id="h-red" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(32)"><line x1="2" y1="0" x2="2" y2="10" stroke="#B23A26" stroke-width="2.6"/></pattern>
    <pattern id="h-red-sp" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(32)"><line x1="2" y1="0" x2="2" y2="14" stroke="#B23A26" stroke-width="1.5"/></pattern>
    <pattern id="h-mus" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(32)"><line x1="2" y1="0" x2="2" y2="8" stroke="#E2B23A" stroke-width="3"/></pattern>
    <pattern id="h-redlt" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(32)"><line x1="2" y1="0" x2="2" y2="10" stroke="#EE8468" stroke-width="2.6"/></pattern>
    <pattern id="h-paper" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(32)"><line x1="2" y1="0" x2="2" y2="12" stroke="#F3ECDD" stroke-width="1.8"/></pattern>
    <pattern id="h-nmut" width="18" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(32)"><line x1="2" y1="0" x2="2" y2="18" stroke="#B9AF9F" stroke-width="1.5"/></pattern>
  </defs>
</svg>

<!-- 01 표지 -->
<section class="slide cover active" data-id="cover" data-hd-skip>
  <div class="lockup">AI ROASTING <span>라온정밀 · LEADERSHIP OFFSITE</span></div>
  <div class="cover-l">
    <div class="cover-kick">WORKSHOP PLAYBOOK · 2026.12</div>
    <h1 class="cover-ttl">2027 경영 우선순위<br><span class="hl">임원 오프사이트</span></h1>
    <p class="cover-sub">전사 과제 31개를 3대 과제로 재편하고 결정 5건을 기록함</p>
  </div>
  <svg class="cover-rule" viewBox="0 0 700 16" preserveAspectRatio="none"><path class="pen" d="M2 8 C 180 4, 420 12, 698 7"/></svg>
  <dl class="cover-meta">
    <div><dt>FOR</dt><dd>라온정밀 임원 24명</dd></div>
    <div><dt>WHEN</dt><dd>2026.12.10 ~ 12.11 (1박 2일)</dd></div>
    <div><dt>PREPARED BY</dt><dd>경영기획실 퍼실리테이션팀</dd></div>
    <div><dt>SHARED</dt><dd>2026.12.14 경영회의 공유본</dd></div>
  </dl>
  <!-- 표지 그림: DATA.cover로 그림. mode "narrow"는 해칭한 "31"을 긋고 결정 꺾쇠 안에 "3"을 남김, mode "single"은 줄이지 않는 덱용으로 결정 꺾쇠 안 숫자 하나만 둠 (viewBox 800×900 = 무대 오른쪽 절반) -->
  <svg class="cover-art" id="cover-art" viewBox="0 0 800 900" preserveAspectRatio="xMidYMid meet"></svg>
</section>

<!-- 02 아젠다 -->
<section class="slide" data-id="agenda">
  <div class="kicker"><b class="sec"></b><span>이틀 일정</span>AGENDA</div>
  <div class="hd">
    <h2 class="ttl" data-hd="title">아젠다</h2>
    <p class="sub" data-hd="sub">세션별 시간 배분과 산출물(시간, 2026년 12월 10~11일)</p>
  </div>
  <!-- 시간 띠: x = 시작 + 시간 × k, k = (1440 − 40 − 70 × (일수 − 1)) ÷ 총 시간, 날 사이 간격 70 -->
  <div class="body" data-hd="body"><svg class="full" id="agenda-svg" viewBox="0 0 1440 585" preserveAspectRatio="xMidYMid meet"></svg></div>
  <div class="foot"><span class="src"><b>출처:</b> 경영기획실 오프사이트 운영안(2026.12.10~11, 가평 연수원)</span><span class="doc">라온정밀 · 2027 OFFSITE</span></div>
</section>

<!-- 03 사전 진단 1: 점 행렬 -->
<section class="slide" data-id="clarity">
  <div class="kicker"><b class="sec"></b><span>사전 진단</span>PRE-READ SURVEY</div>
  <div class="hd">
    <h2 class="ttl" data-hd="title">팀장 186명 중 우선순위가 <span class="hl">명확하다는 응답은 29%</span>에 그침</h2>
    <p class="sub" data-hd="sub">직급별 '우선순위가 명확하다' 응답 비율(%, 팀장 186명, 임원 24명)</p>
  </div>
  <!-- 점 행렬: 원 1개 = 응답자 u명(u = ⌈인원 ÷ 192⌉, 192명까지 1명), 열마다 6개, x = 22 + 열 × 27, y = 위 + 행 × 27 -->
  <div class="body" data-hd="body"><svg class="full" id="clarity-svg" viewBox="0 0 1440 585" preserveAspectRatio="xMidYMid meet"></svg></div>
  <div class="foot"><span class="src"><b>주:</b> '올해 우리 팀의 우선순위가 명확하다' 5점 척도 중 4~5점 응답 비율. <b>출처:</b> 경영기획실 사전 설문(2026.11.16~27, 팀장 186명, 임원 24명)</span><span class="doc">라온정밀 · 2027 OFFSITE</span></div>
</section>

<!-- 04 사전 진단 2: 해칭 도넛 (잉크 장) -->
<section class="slide night" data-id="meeting">
  <div class="kicker"><b class="sec"></b><span>사전 진단</span>MEETING LOG</div>
  <div class="hd">
    <h2 class="ttl" data-hd="title">임원회의 시간의 62%가 보고 청취에 쓰임</h2>
    <p class="sub" data-hd="sub">임원회의 시간의 용도별 비중(%, 월 시간, 2026년 7~11월 20회)</p>
  </div>
  <div class="body" data-hd="body">
    <div class="split">
      <!-- 도넛: 조각 각도 = 비율 × 3.6도, 12시 방향에서 시계 방향 -->
      <svg id="donut-svg" viewBox="0 0 600 585" preserveAspectRatio="xMidYMid meet" style="width:100%;height:100%;overflow:visible"></svg>
      <div class="rows">
        <div id="meet-rows"></div>
        <div class="mrow-total"><span>합계: 주 1회 4시간 × 월 4회</span><span>월 16시간 = 100%</span></div>
        <div class="target"><span class="tag" data-dec="meeting"></span><span class="dec">3월부터 결정 논의 비중 50% 이상으로 운영</span></div>
      </div>
    </div>
  </div>
  <div class="foot"><span class="src"><b>출처:</b> 경영기획실 임원회의 기록 분석(2026.7~11, 20회, 80시간). 시간은 월평균</span><span class="doc">라온정밀 · 2027 OFFSITE</span></div>
</section>

<!-- 05 연습 1: 친화도 군집 -->
<section class="slide" data-id="problem">
  <div class="kicker"><b class="sec"></b><span>연습 1 · 문제 문장 쓰기</span>PROBLEM FRAMING</div>
  <div class="hd">
    <h2 class="ttl" data-hd="title">문제 문장 96개 중 39개가 '계획 불일치' 군집에 모임</h2>
    <p class="sub" data-hd="sub">군집별 문제 문장 수와 합의한 문제 정의(개, 연습 1)</p>
  </div>
  <div class="body" data-hd="body">
    <div class="split5">
      <!-- 군집 원: 반지름 = k × √문장 수, k = min(24, √(0.3 × 그림 면적 ÷ (π × 문장 합계))). 위치는 스크립트가 자동 배치(가장 큰 군집을 왼쪽 가운데, 나머지는 큰 순서로 겹치지 않는 가장 가까운 자리) -->
      <svg id="cluster-svg" viewBox="0 0 960 585" preserveAspectRatio="xMidYMid meet" style="width:100%;height:100%;overflow:visible"></svg>
      <div class="pdef">
        <div class="lab">합의한 문제 정의</div>
        <div class="q"><svg id="pdef-box" viewBox="0 0 400 170" preserveAspectRatio="none"></svg>수주, 생산, 구매 계획을 부서마다 다른 기준 수량으로 작성함</div>
        <ul class="steps">
          <li><b>96</b><span>문제 문장<small>임원 24명 × 1인 4장</small></span></li>
          <li><b>7</b><span>군집<small>같은 원인을 말하는 문장의 묶음</small></span></li>
          <li><b>1</b><span>문제 정의<small>가장 큰 군집을 한 문장으로 다시 쓴 정의</small></span></li>
        </ul>
        <p class="pnote">'계획 불일치' 39개는 두 번째 군집 '데이터 단절' 18개의 2.2배</p>
      </div>
    </div>
  </div>
  <div class="foot"><span class="src"><b>출처:</b> 오프사이트 연습 1 기록지(2026.12.10, 문제 문장 96장 전수 분류)</span><span class="doc">라온정밀 · 2027 OFFSITE</span></div>
</section>

<!-- 06 연습 2: 점 투표 막대 -->
<section class="slide" data-id="vote">
  <div class="kicker"><b class="sec"></b><span>연습 2 · 점 투표</span>DOT VOTING</div>
  <div class="hd">
    <h2 class="ttl" data-hd="title">점 투표 72표 중 64%가 상위 3개 과제에 모임</h2>
    <p class="sub" data-hd="sub">과제별 점 투표 득표 수(표, 임원 24명 × 3표)</p>
  </div>
  <!-- 세로 막대: y = 470 − 표 × k, k = 340 ÷ 최다 득표, 열 간격 step = 1386 ÷ 막대 수, 막대 폭 = step × 0.6 -->
  <div class="body" data-hd="body"><svg class="full" id="vote-svg" viewBox="0 0 1440 585" preserveAspectRatio="xMidYMid meet"></svg></div>
  <div class="foot"><span class="src"><b>주:</b> 임원 24명 × 1인 3표 = 72표, 한 과제에 최대 2표. <b>출처:</b> 오프사이트 연습 2 투표 기록(2026.12.11)</span><span class="doc">라온정밀 · 2027 OFFSITE</span></div>
</section>

<!-- 07 연습 3: 과제 분류 흐름 -->
<section class="slide" data-id="sort">
  <div class="kicker"><b class="sec"></b><span>연습 3 · 과제 분류</span>PORTFOLIO SORT</div>
  <div class="hd">
    <h2 class="ttl" data-hd="title">진행 과제 31개 중 9개를 12월 말에 중단함</h2>
    <p class="sub" data-hd="sub">진행 과제 31개의 분류 결과(개, 2026년 11월 목록 기준)</p>
  </div>
  <!-- 가닥: 과제 1개 = 선 1개, 왼쪽 간격 = 522 ÷ (과제 수 − 1), 상자 높이 = 20 + 과제 수 × u, u = (557 − 14 × (상자 수 − 1) − 20 × 상자 수) ÷ 과제 수 -->
  <div class="body" data-hd="body"><svg class="full" id="sort-svg" viewBox="0 0 1440 585" preserveAspectRatio="xMidYMid meet"></svg></div>
  <div class="foot"><span class="src"><b>주:</b> 23억 원은 중단 과제 9개의 2027 예산 요청액 합계(본부별 예산 요청서, 2026.11). <b>출처:</b> 경영기획실 전사 과제 목록(2026.11 기준 31개), 오프사이트 연습 3 기록지(2026.12.11)</span><span class="doc">라온정밀 · 2027 OFFSITE</span></div>
</section>

<!-- 08 결정 기록지 -->
<section class="slide" data-id="decisions">
  <div class="kicker"><b class="sec"></b><span>결정 기록</span>DECISION LOG</div>
  <div class="hd">
    <h2 class="ttl" data-hd="title">결정 5건 모두 담당 임원과 확인 시점을 정함</h2>
    <p class="sub" data-hd="sub">결정별 담당 임원, 확인 지표, 확인 시점(2026년 12월 11일 결정 기록지)</p>
  </div>
  <!-- 결정 기록지: DATA.decisions에서 행을 만듦(3~6행). 부제의 "N건 중 M건은 ~까지 확인할 예정임"도 DATA.ledgerCut으로 계산함 -->
  <div class="body" data-hd="body">
    <div class="ledger" id="ledger">
      <div class="lg-row head"><span>NO.</span><span>결정</span><span>담당</span><span>확인 지표</span><span class="when-h">확인 시점</span></div>
    </div>
  </div>
  <div class="foot"><span class="src"><b>주:</b> 23억 원은 중단 과제 9개의 2027 예산 요청액 합계(본부별 예산 요청서, 2026.11). <b>출처:</b> 오프사이트 결정 기록지(2026.12.11, 대표이사 서명)</span><span class="doc">라온정밀 · 2027 OFFSITE</span></div>
</section>

<!-- 09 후속 일정: 스윔레인 -->
<section class="slide" data-id="roadmap">
  <div class="kicker"><b class="sec"></b><span>후속 일정</span>FOLLOW-UP</div>
  <div class="hd">
    <h2 class="ttl" data-hd="title">3대 과제는 2027년 3월 4일 경영회의에서 처음 점검함</h2>
    <p class="sub" data-hd="sub">과제별 준비, 실행, 점검 일정(2026년 12월~2027년 6월)</p>
  </div>
  <!-- 날짜 x = 250 + (월 순번 + (일 − 1) ÷ 그달 일수) × MW, MW = 1190 ÷ 월 수, 레인 y = 70 + i × LH, LH = min(110, 480 ÷ 레인 수) -->
  <div class="body" data-hd="body"><svg class="full" id="road-svg" viewBox="0 0 1440 585" preserveAspectRatio="xMidYMid meet"></svg></div>
  <div class="foot"><span class="src"><b>출처:</b> 경영기획실 2027 상반기 점검 일정안(2026.12.14 경영회의 상정)</span><span class="doc">라온정밀 · 2027 OFFSITE</span></div>
</section>

<!-- 10 마무리 -->
<section class="slide field" data-id="close" data-hd-skip>
  <div class="kicker"><b class="sec"></b><span>마무리</span>NEXT STEPS</div>
  <div class="close-l">
    <h2 class="close-ttl">다음 걸음은 12월 31일<br><span class="dec">종료 보고</span>로 시작함</h2>
    <p class="close-sub">중단 9건 종료 보고와 실행 계획서 3건 제출을 3월 4일 1차 점검 전에 마칠 예정임</p>
    <div class="close-kpi">
      <span class="from">29%</span>
      <svg viewBox="0 0 100 60"><path class="pen" d="M4 34 C 30 22, 60 22, 92 30 M78 18 L93 30 L77 42"/></svg>
      <span class="to">6월</span>
      <span class="lab">팀장 우선순위 명확도<br>재측정 시점 (<span data-dec="clarity"></span>, 참고 지표)</span>
    </div>
  </div>
  <div class="next">
    <h3>다음 걸음 3가지</h3>
    <ul>
      <li><span class="d">12월 31일</span><span class="a">중단 과제 9건 종료 보고<small>경영기획실장 · <span data-dec="stop"></span></small></span></li>
      <li><span class="d">1월 15일</span><span class="a">과제별 실행 계획서 3건 제출<small>생산, 품질, 영업본부장 · <span data-dec="priority"></span></small></span></li>
      <li><span class="d">3월 4일</span><span class="a">경영회의 1차 점검<small>대표이사 주재 · 3대 과제 진척 확인</small></span></li>
    </ul>
  </div>
  <!-- 결정 띠: DATA.decisions의 short로 칸을 만듦 -->
  <div class="dstrip" id="dstrip"><h3>결정 기록 <span data-count="decisions"></span>건</h3></div>
  <div class="foot"><span class="src"><b>주:</b> 명확도는 설문으로 잰 참고 지표이며 결정의 성과를 증명하지 않음. <b>AI ROASTING</b> · 라온정밀 경영기획실 퍼실리테이션팀</span><span class="doc">라온정밀 · 2027 OFFSITE</span></div>
</section>

</div>

<script>
/* =========================================================
   DATA: 차트 숫자는 여기만 고친다. 덱 전체 숫자 원장
   과제 31 = 편입 19(8 + 6 + 5) + 중단 9 + 이관 3
   투표 72 = 24명 × 3표, 상위 3개 20 + 15 + 11 = 46표(64%)
   문제 문장 96 = 24명 × 4장 = 39 + 18 + 14 + 9 + 7 + 5 + 4
   회의 16시간 = 보고 9.9 + 결정 3.4 + 기타 2.7 (62 / 21 / 17%)
   지원 범위(간격과 축 최댓값은 모두 개수와 최댓값으로 계산함)
   agenda 세션 3~6개, 이틀 이내 / clarity 인원 제한 없음(192명 넘으면 원 1개 = 여러 명)
   meeting 조각 2~4개 / clusters 3~8개 / votes 막대 6~16개
   buckets 상자 3~6개, route 과제 10~40개(40개를 넘으면 선 1개 = 과제 ⌈n ÷ 40⌉개로 자동 묶고 라벨에 적음, 80개까지 권장)
   lanes 3~6개, months 4~9칸 / decisions 3~6건
   결정 번호(결정 01…)는 손으로 쓰지 않음: data-dec="id"와 decLabel(id)가 DATA.decisions 순서로 계산함
   주석 문자열은 DATA.notes와 DATA.cover, DATA.agenda[].mode에 모여 있음. 같은 정보가 Pretendard 텍스트로도 장 안에 있음
   ========================================================= */
const DATA = {
  /* 표지: mode 'narrow' = from(비우면 route 길이)을 긋고 to를 남김, 'single' = 줄이지 않는 덱용으로 to 하나만 결정 꺾쇠에 둠.
     line을 비우면 buckets의 kind별 개수로 "31개 전부를 편입 19, 이관 3, 중단 9로 분류함"을 만듦 */
  cover: { mode: 'narrow', from: null, to: 3, dec: 'priority', toLabel: '3대 우선 과제', fromNote: '오프사이트 전에 진행 중이던 전사 과제', toNote: '이틀 뒤 남긴 것', line: '' },
  /* 결정 기록 부제의 기준 시점: 이 날짜까지 확인할 결정 수를 셈 */
  ledgerCut: { due: '2027-03-31', label: '3월 말' },
  notes: { span: '문제 정의와 투표에', night: '1박', gap: '차이', clusterKey: '원 넓이 = 문장 수', now: '지금 여기' },
  /* 결정 기록: 순서가 곧 결정 번호. due는 확인 시점 정렬용(YYYY-MM-DD) */
  decisions: [
    { id: 'priority', what: '3대 우선 과제 확정', sub: '계획 통합, 불량 데이터 공유, 핵심 고객 2곳 집중', short: '3대 우선 과제 확정', who: '경영기획실장', kpi: '과제별 실행 계획서 3건 제출', when: '1월 15일', due: '2027-01-15', fill: true },
    { id: 'stop', what: '진행 과제 9개 중단, 3개 부서 이관', sub: '중단 과제 2027 예산안 23억 원 재검토', short: '과제 9개 중단, 3개 이관', who: '경영기획실장', kpi: '종료 보고 9건 접수', when: '12월 31일', due: '2026-12-31' },
    { id: 'meeting', what: '임원회의 결정 논의 비중 50% 이상', short: '회의 결정 논의 50% 이상', who: '대표이사', kpi: '회의 기록 시간 비중 (현재 21%)', when: '3월 말', due: '2027-03-31' },
    { id: 'preread', what: '보고 자료는 회의 2일 전 배포', short: '보고 자료 2일 전 배포', who: '각 본부장', kpi: '사전 배포 준수율 90% 이상', when: '3월 말', due: '2027-03-31' },
    { id: 'clarity', what: '팀장 우선순위 명확도 6월 재측정', sub: '성과 목표가 아닌 참고 지표로 관찰', short: '팀장 명확도 6월 재측정', who: '인사본부장', kpi: '재조사 결과 공유 (현재 29%)', when: '6월 중순', due: '2027-06-17' },
  ],
  agenda: [
    { id: 'S1', day: 0, start: '13:00', name: '진단 공유', h: 2, mode: '듣기', method: '사전 설문과 회의 기록 읽기', out: '3건', outTxt: ['사전 진단 결과', '명확도, 회의 시간, 과제 수'], refs: ['clarity', 'meeting'], fill: 'h-ink-sp' },
    { id: 'S2', day: 0, start: '15:00', name: '문제 정의', h: 3, mode: '그리기', method: '문제 문장 쓰기와 군집 묶기', out: '96장', outTxt: ['문제 문장', '군집 7개, 문제 정의 1개'], refs: ['problem'], fill: 'h-mus' },
    { id: 'S3', day: 1, start: '09:00', name: '우선순위 투표', h: 3, mode: '고르기', method: '점 투표와 진행 과제 분류', out: '72표', outTxt: ['점 투표', '후보 14개 중 3개 선정'], refs: ['vote', 'sort'], fill: 'h-ink' },
    { id: 'S4', day: 1, start: '13:00', name: '결정과 담당', h: 2, mode: '정하기', method: '결정 기록지 작성과 서명', out: '5건', outTxt: ['결정 기록', '담당 임원과 확인 시점'], refs: ['decisions', 'roadmap'], fill: 'h-red', acc: true },
  ],
  days: ['DAY 1 · 12월 10일 (목)', 'DAY 2 · 12월 11일 (금)'],
  clarity: { lead: { n: 186, yes: 54 }, exec: { n: 24, yes: 17 } },
  meeting: { hours: 16, parts: [
    { k: '보고 청취', s: '본부별 실적, 진행 보고', p: 62, h: 9.9, acc: true },
    { k: '결정 논의', s: '안건 토론과 의결', p: 21, h: 3.4 },
    { k: '기타', s: '공지, 일정 조율', p: 17, h: 2.7 },
  ] },
  clusters: [
    { k: '계획 불일치', n: 39, acc: true },
    { k: '데이터 단절', n: 18 },
    { k: '결정 지연', n: 14 },
    { k: '인력 배치', n: 9 },
    { k: '고객 대응', n: 7 },
    { k: '설비 투자', n: 5 },
    { k: '기타', n: 4 },
  ],
  votes: [
    ['계획 통합', 20], ['불량 데이터', 15], ['핵심 고객', 11], ['스마트 공장', 6], ['원가 표준', 5], ['구매 단가', 4], ['ERP 고도화', 3],
    ['인재 육성', 2], ['해외 거점', 2], ['협력사 평가', 1], ['예지 보전', 1], ['소통 플랫폼', 1], ['친환경 포장', 1], ['신규 사업', 0],
  ],
  buckets: [
    { k: 'A', kind: '편입', name: '계획 통합', n: 8, note: '3대 과제 1 · 생산본부장' },
    { k: 'B', kind: '편입', name: '불량 데이터 공유', n: 6, note: '3대 과제 2 · 품질본부장' },
    { k: 'C', kind: '편입', name: '핵심 고객 2곳 집중', n: 5, note: '3대 과제 3 · 영업본부장' },
    { k: 'D', kind: '이관', name: '부서 과제로 이관', n: 3, note: '본부 자체 관리' },
    { k: 'E', kind: '중단', name: '중단', n: 9, note: '2027 예산안 23억 원 재검토', acc: true, dec: 'stop' },
  ],
  /* 왼쪽 과제 31개가 어느 상자로 가는지 (위에서부터 순서대로) */
  route: 'AABACABEABACDBAEBCEBDEAEDEEECEC',
  months: [['12월', 31], ['1월', 31], ['2월', 28], ['3월', 31], ['4월', 30], ['5월', 31], ['6월', 30]],
  lanes: [
    { k: '계획 통합', o: '생산본부장', prep: [[0, 14], [1, 15]], run: [[1, 15], [6, 30]], marks: [[3, 4], [4, 15], [5, 27]] },
    { k: '불량 데이터 공유', o: '품질본부장', prep: [[0, 14], [1, 15]], run: [[1, 15], [6, 30]], marks: [[3, 4], [4, 15], [5, 27]] },
    { k: '핵심 고객 집중', o: '영업본부장', prep: [[0, 14], [1, 15]], run: [[1, 15], [6, 30]], marks: [[3, 4], [4, 15], [5, 27]] },
    { k: '회의 방식', o: '대표이사, 각 본부장', prep: [[0, 14], [1, 6]], run: [[1, 6], [6, 30]], marks: [[3, 31]], markTxt: ['결정 비중 확인'] },
    { k: '중단, 재조사', o: '경영기획실장, 인사본부장', prep: null, run: null, marks: [[0, 31], [6, 17]], markTxt: ['종료 보고', '팀장 재조사'] },
  ],
  now: [0, 14],
};

/* ---------- 공용 그리기 도구 ---------- */
const NS = 'http://www.w3.org/2000/svg';
function el(tag, attrs, parent, text) {
  const e = document.createElementNS(NS, tag);
  /* 클래스 CSS보다 앞서도록 표현 속성은 인라인 style로 넣는다 */
  const PRES = ['font-size', 'fill', 'stroke', 'stroke-width', 'letter-spacing', 'opacity'];
  let st = '';
  for (const k in attrs) {
    if (PRES.includes(k)) st += `${k}:${typeof attrs[k] === 'number' && k !== 'opacity' ? attrs[k] + 'px' : attrs[k]};`;
    else if (k === 'style') st += attrs[k] + ';';
    else e.setAttribute(k, attrs[k]);
  }
  if (st) e.setAttribute('style', st);
  if (text != null) e.textContent = text;
  if (parent) parent.appendChild(e);
  return e;
}
const T = (p, x, y, cls, txt, extra = {}) => el('text', Object.assign({ x, y, class: 't ' + cls }, extra), p, txt);
/* 손그림 상자: 시작 모서리를 지나 한 번 더 긋는 겹침 */
function boxD(x, y, w, h) { return `M${x - 3} ${y + 2} L${x + w} ${y} L${x + w + 1} ${y + h} L${x} ${y + h + 1} L${x + 1} ${y - 8}`; }
/* 결정 꺾쇠(시그니처): 왼쪽 위와 오른쪽 아래 모서리 + 머스터드 해칭 견본 + 번호표 */
function decMark(g, x, y, w, h, tag, o = {}) {
  const L = o.L || Math.min(34, w / 3, h / 3);
  if (o.bg !== false) el('rect', { x: x + 6, y: y + 6, width: w - 12, height: h - 12, class: 'dec-bg' }, g);
  el('path', { class: 'dec-ln', d: `M${x} ${y + L} L${x} ${y} L${x + L} ${y + 1}` }, g);
  el('path', { class: 'dec-ln', d: `M${x + w - L} ${y + h} L${x + w} ${y + h - 1} L${x + w + 1} ${y + h - L}` }, g);
  if (tag) el('text', { x: o.tx != null ? o.tx : x + w, y: o.ty != null ? o.ty : y - 12, class: 'dec-tag', 'text-anchor': o.anchor || 'end', style: o.size ? `font-size:${o.size}px` : '' }, g, tag);
}
/* 펜 화살표: 2차 곡선 + 두 획 화살촉 */
function arrow(g, x1, y1, x2, y2, bend = 0.25, cls = 'pen') {
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, dx = x2 - x1, dy = y2 - y1;
  const cx = mx - dy * bend, cy = my + dx * bend;
  el('path', { class: cls, d: `M${x1} ${y1} Q${cx} ${cy} ${x2} ${y2}` }, g);
  const a = Math.atan2(y2 - cy, x2 - cx), L = 14;
  const p1 = [x2 - L * Math.cos(a - .45), y2 - L * Math.sin(a - .45)], p2 = [x2 - L * 1.1 * Math.cos(a + .5), y2 - L * 1.1 * Math.sin(a + .5)];
  el('path', { class: cls, d: `M${p1[0]} ${p1[1]} L${x2} ${y2} L${p2[0]} ${p2[1]}` }, g);
}
const byId = id => document.getElementById(id);
const slideNo = id => [...document.querySelectorAll('.slide')].findIndex(s => s.dataset.id === id) + 1;
const pad = n => String(n).padStart(2, '0');
/* 결정 번호: DATA.decisions 순서로 계산 */
const decLabel = id => { const i = DATA.decisions.findIndex(d => d.id === id); return i < 0 ? '' : `결정 ${pad(i + 1)}`; };
/* 숫자 뒤 조사: 끝자리 0, 3, 6은 '으로', 나머지는 '로' */
const ro = n => /[036]$/.test(String(n)) ? '으로' : '로';

/* ---------- 01 표지 ---------- */
(function cover() {
  const s = byId('cover-art'), C = DATA.cover;
  const from = C.from != null ? C.from : DATA.route.length;
  const tag = `${decLabel(C.dec)} · ${C.toLabel}`;
  /* 숫자 글자 크기: 두 자리 기준, 자릿수가 늘면 2 ÷ 자릿수 배로 줄임 */
  const fs = (v, base) => base * Math.min(1, 2 / String(v).length);
  let line = C.line;
  if (!line) {
    const kinds = [];
    DATA.buckets.forEach(b => { const o = kinds.find(k => k.k === b.kind); if (o) o.n += b.n; else kinds.push({ k: b.kind, n: b.n }); });
    const last = kinds[kinds.length - 1];
    line = `${from}개 전부를 ${kinds.map(k => `${k.k} ${k.n}`).join(', ')}${ro(last.n)} 분류함`;
  }
  if (C.mode === 'single') {
    /* 줄이지 않는 덱: 결정 꺾쇠 안 숫자 하나 + 위 주석 + 아래 요약 한 줄 */
    T(s, 120, 236, 'hand', C.toNote, { 'font-size': 34 });
    decMark(s, 120, 290, 520, 420, tag, { tx: 640, ty: 272, L: 60, size: 21 });
    T(s, 380, 640, 'xb', String(C.to), { 'font-size': fs(C.to, 380), 'text-anchor': 'middle', 'letter-spacing': -10 });
    T(s, 120, 768, 'm', line, { 'font-size': 22 });
    return;
  }
  /* 해칭 숫자 from과 그 위를 긋는 펜 두 줄 */
  T(s, 30, 470, 'xb', String(from), { 'font-size': fs(from, 400), fill: 'url(#h-mut)', stroke: '#645C51', 'stroke-width': 2.5, 'letter-spacing': -24 });
  el('path', { class: 'pen', d: 'M24 330 C 160 300, 330 290, 490 250', 'stroke-width': 7 }, s);
  el('path', { class: 'pen', d: 'M40 372 C 190 340, 340 330, 500 296', 'stroke-width': 4 }, s);
  T(s, 60, 132, 'hand m', C.fromNote, { 'font-size': 33 });
  /* 결정 꺾쇠 안의 to */
  decMark(s, 470, 480, 290, 340, tag, { tx: 760, ty: 462, L: 52, size: 21 });
  T(s, 615, 772, 'xb', String(C.to), { 'font-size': fs(C.to, 380), 'text-anchor': 'middle', 'letter-spacing': -10 });
  arrow(s, 470, 410, 540, 520, -0.35, 'pen');
  T(s, 20, 640, 'hand', C.toNote, { 'font-size': 34 });
  T(s, 20, 684, 'm', line, { 'font-size': 22 });
})();

/* ---------- 02 진행 개요: 시간 띠 ---------- */
(function agenda() {
  const s = byId('agenda-svg');
  const nd = new Set(DATA.agenda.map(a => a.day)).size;
  const totalH = DATA.agenda.reduce((t, a) => t + a.h, 0);
  const k = (1440 - 40 - 70 * (nd - 1)) / totalH, y0 = 86, bh = 112;
  let x = 30; const xs = [];
  DATA.agenda.forEach((a, i) => { if (i > 0 && a.day !== DATA.agenda[i - 1].day) x += 70; xs.push(x); x += a.h * k; });
  /* 날짜 라벨과 시간 눈금 */
  [...Array(nd).keys()].forEach(d => {
    const items = DATA.agenda.map((a, i) => ({ a, x: xs[i] })).filter(o => o.a.day === d);
    const L = items[0].x, R = items[items.length - 1].x + items[items.length - 1].a.h * k;
    T(s, L, 34, 'mono', DATA.days[d]);
    el('path', { class: 'pen soft', d: `M${L} 56 L${R} 56` }, s);
    for (let t = L; t <= R + 1; t += k) el('path', { class: 'pen soft', d: `M${t} 50 L${t} 62` }, s);
  });
  DATA.agenda.forEach((a, i) => {
    const bx = xs[i], bw = a.h * k - 14;
    el('rect', { x: bx + 4, y: y0 + 4, width: bw - 8, height: bh - 8, fill: `url(#${a.fill})`, opacity: a.fill === 'h-mus' ? .9 : .55 }, s);
    el('path', { class: 'pen' + (a.acc ? ' red' : ''), d: boxD(bx, y0, bw, bh) }, s);
    el('rect', { x: bx + 14, y: y0 + 22, width: Math.min(bw - 28, 218), height: 66, class: 'plate' }, s);
    T(s, bx + 26, y0 + 50, 'mono', `${a.id} · ${a.start}`);
    T(s, bx + 26, y0 + 78, 'b' + (a.acc ? ' r' : ''), `${a.name} · ${a.h}시간`, { 'font-size': 20 });
    /* 모드와 방법 */
    T(s, bx, 252, 'hand' + (a.acc ? ' r' : ''), a.mode, { 'font-size': 33 });
    T(s, bx, 284, 'm', a.method, { 'font-size': 17 });
    el('path', { class: 'pen soft', d: `M${bx} 312 L${bx + bw} 312` }, s);
    /* 산출물 */
    T(s, bx, 380, 'xb' + (a.acc ? ' r' : ''), a.out, { 'font-size': 54, 'letter-spacing': -1.5 });
    T(s, bx, 420, 'b', a.outTxt[0], { 'font-size': 19 });
    T(s, bx, 448, 'm', a.outTxt[1], { 'font-size': 17 });
    if (a.acc) decMark(s, bx - 16, 330, 124, 72, `${decLabel(DATA.decisions[0].id)}~${pad(DATA.decisions.length)}`, { tx: bx + 122, ty: 350, anchor: 'start', bg: false, L: 22 });
  });
  /* 문제 정의와 투표 6시간 묶음 표시 */
  const L = xs[1], R = xs[2] + DATA.agenda[2].h * k - 14;
  el('path', { class: 'pen mut thin', d: `M${L} 548 L${L} 560 L${R} 560 L${R} 548` }, s);
  T(s, (L + R) / 2, 542, 'hand m', `${DATA.notes.span} ${DATA.agenda[1].h + DATA.agenda[2].h}시간`, { 'font-size': 30, 'text-anchor': 'middle' });
  const d1 = DATA.agenda.findIndex(a => a.day === 1);
  if (d1 > 0) T(s, (xs[d1 - 1] + DATA.agenda[d1 - 1].h * k - 14 + xs[d1]) / 2, y0 + bh / 2 + 10, 'hand m', DATA.notes.night, { 'font-size': 30, 'text-anchor': 'middle' });
})();

/* ---------- 03 사전 진단: 점 행렬 ---------- */
(function clarity() {
  const s = byId('clarity-svg'), st = 27, r = 9.5;
  /* 원 1개 = u명. 한 줄에 최대 32열 × 6개 = 192개 */
  const u = Math.max(1, Math.ceil(Math.max(DATA.clarity.lead.n, DATA.clarity.exec.n) / 192));
  const yesCols = yes => Math.ceil(Math.round(yes / u) / 6);
  function matrix(n0, yes0, ox, oy, accCls) {
    const n = Math.round(n0 / u), yes = Math.round(yes0 / u);
    for (let i = 0; i < n; i++) {
      const c = Math.floor(i / 6), rr = i % 6, cx = ox + c * st, cy = oy + rr * st;
      if (i < yes) el('circle', { cx, cy, r, fill: accCls, stroke: accCls, 'stroke-width': 1.5 }, s);
      else el('circle', { cx, cy, r: r - 1, fill: 'none', stroke: '#645C51', 'stroke-width': 1.6 }, s);
    }
  }
  const L = DATA.clarity.lead, E = DATA.clarity.exec;
  const pl = Math.round(L.yes / L.n * 100), pe = Math.round(E.yes / E.n * 100);
  T(s, 10, 36, 'b', `팀장 ${L.n}명`, { 'font-size': 21 });
  T(s, 128, 36, 'mono', `원 1개 = ${u}명`);
  matrix(L.n, L.yes, 22, 78, '#B23A26');
  /* 명확하다고 답한 열 아래 괄호와 주석 */
  const yc = yesCols(L.yes);
  el('path', { class: 'pen red thin', d: `M12 238 L12 248 L${22 + (yc - 1) * st + 10} 248 L${22 + (yc - 1) * st + 10} 238` }, s);
  T(s, 12, 290, 'b r', `명확함 ${L.yes}명, 10명 중 ${Math.round(L.yes / L.n * 10)}명꼴`, { 'font-size': 24 }); /* 비율 풀이는 새 사실이라 Pretendard로 씀 */
  T(s, 950, 190, 'xb r', `${pl}%`, { 'font-size': 128, 'letter-spacing': -4 });
  T(s, 956, 232, 'm', `${L.yes}명 / ${L.n}명`, { 'font-size': 19 });

  T(s, 10, 356, 'b', `임원 ${E.n}명`, { 'font-size': 21 });
  matrix(E.n, E.yes, 22, 398, '#26221E');
  T(s, 22 + Math.ceil(Math.round(E.n / u) / 6) * st + 24, 470, 'b', `명확함 ${E.yes}명, 10명 중 ${Math.round(E.yes / E.n * 10)}명꼴`, { 'font-size': 24 });
  el('path', { class: 'pen mut thin dash', d: 'M480 466 L930 466' }, s);
  T(s, 950, 510, 'xb', `${pe}%`, { 'font-size': 128, 'letter-spacing': -4 });
  T(s, 956, 552, 'm', `${E.yes}명 / ${E.n}명`, { 'font-size': 19 });
  /* 두 값을 잇는 괄호와 격차 */
  el('path', { class: 'pen', d: 'M1262 110 C 1290 114, 1296 150, 1294 290 C 1296 320, 1306 326, 1322 328 C 1306 332, 1296 340, 1294 370 C 1296 450, 1290 490, 1262 496' }, s);
  T(s, 1332, 334, 'xb', `${pe - pl}%p`, { 'font-size': 40, 'letter-spacing': -1 });
  T(s, 1334, 372, 'hand m', DATA.notes.gap, { 'font-size': 34 });
})();

/* ---------- 04 회의 시간: 해칭 도넛 ---------- */
(function meeting() {
  const s = byId('donut-svg'), cx = 290, cy = 292, R = 240, r = 140;
  const fills = ['h-redlt', 'h-paper', 'h-nmut'];
  let a0 = -90;
  const pt = (rad, deg) => [cx + rad * Math.cos(deg * Math.PI / 180), cy + rad * Math.sin(deg * Math.PI / 180)];
  DATA.meeting.parts.forEach((p, i) => {
    const a1 = a0 + p.p * 3.6, big = p.p > 50 ? 1 : 0;
    const [x1, y1] = pt(R, a0 + 1.2), [x2, y2] = pt(R, a1 - 1.2), [x3, y3] = pt(r, a1 - 1.2), [x4, y4] = pt(r, a0 + 1.2);
    const d = `M${x1} ${y1} A${R} ${R} 0 ${big} 1 ${x2} ${y2} L${x3} ${y3} A${r} ${r} 0 ${big} 0 ${x4} ${y4} Z`;
    el('path', { d, fill: `url(#${fills[i]})` }, s);
    el('path', { d, class: 'pen', style: p.acc ? 'stroke:#EE8468;stroke-width:3' : 'stroke-width:2' }, s);
    /* 바깥 주석 비율 */
    const [lx, ly] = pt(R + 34, (a0 + a1) / 2);
    T(s, lx, ly + 10, 'b' + (p.acc ? ' r' : ' m'), `${p.p}%`, { 'font-size': 26, 'text-anchor': lx < cx ? 'end' : 'start' });
    a0 = a1;
  });
  T(s, cx, cy + 14, 'xb r', `${DATA.meeting.parts[0].p}%`, { 'font-size': 84, 'text-anchor': 'middle', 'letter-spacing': -3 });
  T(s, cx, cy + 52, 'm', '보고 청취', { 'font-size': 20, 'text-anchor': 'middle' });
  /* 오른쪽 행 */
  const sw = ['repeating-linear-gradient(-58deg,#EE8468 0 2.6px,transparent 2.6px 9px)', 'repeating-linear-gradient(-58deg,#F3ECDD 0 1.8px,transparent 1.8px 10px)', 'repeating-linear-gradient(-58deg,#B9AF9F 0 1.5px,transparent 1.5px 15px)'];
  byId('meet-rows').innerHTML = DATA.meeting.parts.map((p, i) =>
    `<div class="mrow${p.acc ? ' acc' : ''}"><span class="sw" style="background:${sw[i]}${p.acc ? ';border-color:#EE8468' : ''}"></span><span class="k">${p.k}<small>${p.s}</small></span><span class="p">${p.p}%</span><span class="h">월 ${p.h}시간</span></div>`).join('');
})();

/* ---------- 05 연습 1: 군집 원 ---------- */
(function clusters() {
  const s = byId('cluster-svg'), W = 960, H = 585, foot = 64, gap = 16;
  const sum = DATA.clusters.reduce((t, c) => t + c.n, 0);
  const list = [...DATA.clusters].sort((p, q) => q.n - p.n);
  /* 자동 배치: 큰 군집부터, 이미 놓은 원과 gap 이상 떨어진 자리 중 가장 큰 원 중심에 가장 가까운 곳(6 단위 격자 탐색).
     자리가 모자라면 k를 0.92배씩 줄여 다시 놓음 */
  let k = Math.min(24, Math.sqrt(0.3 * W * (H - foot) / (Math.PI * sum))), placed;
  for (let tries = 0; tries < 8; tries++, k *= 0.92) {
    placed = [];
    let ok = true;
    for (const c of list) {
      const R = k * Math.sqrt(c.n);
      let best = null;
      if (!placed.length) best = { x: R + 40, y: (H - foot) / 2 };
      else for (let x = R + 4; x <= W - R - 4; x += 6) for (let y = R + 4; y <= H - foot - R; y += 6) {
        if (placed.some(p => Math.hypot(p.x - x, p.y - y) < p.R + R + gap)) continue;
        const d = Math.hypot(x - placed[0].x, y - placed[0].y);
        if (!best || d < best.d) best = { x, y, d };
      }
      if (!best) { ok = false; break; }
      placed.push(Object.assign({}, c, { R, x: best.x, y: best.y }));
    }
    if (ok) break;
  }
  placed.forEach(c => {
    const R = c.R;
    if (c.acc) el('circle', { cx: c.x, cy: c.y, r: R - 8, fill: 'url(#h-red-sp)', opacity: .55 }, s);
    /* 한 바퀴 조금 넘게 그은 펜 원 */
    const d = `M${c.x + R} ${c.y} A${R} ${R} 0 1 1 ${c.x + R * Math.cos(-0.35)} ${c.y + R * Math.sin(-0.35)} A${R} ${R} 0 0 1 ${c.x + R * Math.cos(0.12)} ${c.y + R * Math.sin(0.12)}`;
    el('path', { class: 'pen' + (c.acc ? ' red' : ''), d, style: c.acc ? 'stroke-width:3.4' : '' }, s);
    if (c.acc) {
      el('rect', { x: c.x - 92, y: c.y - 58, width: 184, height: 132, class: 'plate', opacity: .92 }, s);
      T(s, c.x, c.y - 18, 'b', c.k, { 'font-size': 24, 'text-anchor': 'middle' });
      T(s, c.x, c.y + 52, 'xb r', `${c.n}개`, { 'font-size': 62, 'text-anchor': 'middle', 'letter-spacing': -2 });
    } else {
      T(s, c.x, c.y - 4, 'b', c.k, { 'font-size': 18, 'text-anchor': 'middle' });
      T(s, c.x, c.y + 26, 'xb', `${c.n}개`, { 'font-size': 24, 'text-anchor': 'middle' });
    }
  });
  T(s, 40, 560, 'hand m', DATA.notes.clusterKey, { 'font-size': 33 });
})();
(function pdefBox() {
  const s = byId('pdef-box');
  el('rect', { x: 0, y: 0, width: 400, height: 170, fill: '#FBF7EE' }, s);
  el('path', { class: 'pen', d: boxD(2, 2, 396, 166) }, s);
  el('path', { class: 'pen', d: boxD(8, 7, 396, 166), style: 'stroke-width:1.3;opacity:.45' }, s);
})();

/* ---------- 06 연습 2: 점 투표 막대 ---------- */
(function vote() {
  const s = byId('vote-svg'), base = 470, x0 = 40;
  const n = DATA.votes.length, maxV = Math.max(...DATA.votes.map(v => v[1]));
  const k = 340 / maxV, step = 1386 / n, bw = step * 0.6;
  const total = DATA.votes.reduce((a, v) => a + v[1], 0);
  const top = DATA.votes.slice(0, 3).reduce((a, v) => a + v[1], 0);
  decMark(s, x0 - 22, base - maxV * k - 60, step * 3 - 4, maxV * k + 60 + 80, `${decLabel('priority')} · 3대 우선 과제`, { tx: x0 - 22, ty: base - maxV * k - 74, anchor: 'start', bg: false, L: 40 });
  DATA.votes.forEach(([lab, v], i) => {
    const x = x0 + i * step, h = v * k, acc = i < 3;
    if (h > 0) {
      el('rect', { x: x + 3, y: base - h + 3, width: bw - 6, height: h - 3, fill: `url(#${acc ? 'h-red' : 'h-ink'})`, opacity: acc ? .85 : .7 }, s);
      el('path', { class: 'pen' + (acc ? ' red' : ''), d: boxD(x, base - h, bw, h), style: 'stroke-width:2' }, s);
    }
    T(s, x + bw / 2, base - h - 14, 'b' + (acc ? ' r' : ''), `${v}표`, { 'font-size': acc ? 26 : 20, 'text-anchor': 'middle' });
    const parts = lab.split(' ');
    /* 막대 이름: 19px, 띄어쓰기에서 두 줄. 이름은 6자 이내 약칭으로 씀 */
    parts.forEach((p, j) => T(s, x + bw / 2, base + 34 + j * 25, 'b', p, { 'font-size': 19, 'text-anchor': 'middle', fill: acc ? 'var(--ink)' : '#4A4238' }));
  });
  el('path', { class: 'pen', d: `M10 ${base} C 400 ${base + 3}, 900 ${base - 2}, 1430 ${base + 1}`, style: 'stroke-width:3' }, s);
  /* 상위 3개 합계 주석 */
  T(s, 340, 150, 'b r', `세 과제 합계 ${top}표, ${Math.round(top / total * 100)}%`, { 'font-size': 26 });
  arrow(s, 470, 168, x0 + step * 3 - 20, 250, 0.25, 'pen red thin');
  /* 나머지 11개 */
  const rx = x0 + 3 * step, rw = step * (n - 3) - (step - bw), ry = Math.min(318, base - DATA.votes[3][1] * k - 40);
  el('path', { class: 'pen mut thin', d: `M${rx} ${ry + 12} L${rx} ${ry} L${rx + rw} ${ry} L${rx + rw} ${ry + 12}` }, s);
  T(s, rx + rw / 2, ry - 16, 'b m', `나머지 ${n - 3}개 과제 합계 ${total - top}표`, { 'font-size': 20, 'text-anchor': 'middle' });
  T(s, 1430, 40, 'mono', `24명 × 3표 = ${total}표`, { 'text-anchor': 'end' });
})();

/* ---------- 07 연습 3: 과제 가닥 ---------- */
(function sort() {
  const s = byId('sort-svg');
  const bx = 960, bw = 470, gap = 14;
  const all = DATA.route.split(''), nb = DATA.buckets.length;
  /* 과제 40개 이하는 과제 1개 = 가닥 1개. 40개를 넘으면 가닥 대신 상자별 띠 하나로 그림(띠 두께 = 과제 수 × 522 ÷ 전체 과제 수) */
  const bands = all.length > 40, route = all;
  const sc = {}; route.forEach(k => { sc[k] = (sc[k] || 0) + 1; });
  const u = (557 - gap * (nb - 1) - 20 * nb) / all.length;
  let y = 14; const box = {};
  DATA.buckets.forEach(b => { const h = 20 + b.n * u; box[b.k] = Object.assign({ y, h, used: 0 }, b); y += h + gap; });
  const tstep = 522 / (route.length - 1);
  const ty = i => 30 + i * tstep;
  /* 왼쪽 과제 수와 이름 */
  T(s, 0, 220, 'xb', String(all.length), { 'font-size': 96, 'letter-spacing': -3 });
  T(s, 4, 262, 'b', '진행 과제', { 'font-size': 21 });
  T(s, 4, 290, 'm', '2026년 11월 기준', { 'font-size': 17 });
  if (bands) T(s, 4, 318, 'm', '띠 두께 = 과제 수', { 'font-size': 17 });
  const g = el('g', {}, s);
  if (bands) {
    let ly = 30; const lu = 522 / all.length;
    DATA.buckets.forEach(b0 => {
      const b = box[b0.k], th = b.n * lu, eh = Math.min(b.h - 24, th);
      const y1 = ly, y2 = ly + th, e1 = b.y + (b.h - eh) / 2, e2 = e1 + eh;
      el('path', { d: `M212 ${y1} C 560 ${y1}, 640 ${e1}, ${bx - 6} ${e1} L${bx - 6} ${e2} C 640 ${e2}, 560 ${y2}, 212 ${y2} Z`, fill: b.acc ? 'url(#h-red)' : 'url(#h-ink)', opacity: b.acc ? .85 : .35 }, g);
      ly = y2;
    });
  }
  if (!bands) route.forEach((k, i) => {
    const b = box[k], j = b.used++, n = sc[k];
    /* 가닥은 상자 가운데로 모여 다발이 됨: 끝점 폭 = min(상자 높이 − 24, 44) */
    const fan = Math.min(b.h - 24, 44);
    const ey = b.y + b.h / 2 + (n > 1 ? (j / (n - 1) - 0.5) * fan : 0);
    const yy = ty(i);
    el('path', { class: 'pen thin' + (b.acc ? ' red' : ''), d: `M176 ${yy} L206 ${yy}`, style: 'stroke-width:2.2' }, g);
    /* 중단 가닥만 빨간 연필로 굵게, 계속 가는 가닥은 옅고 가늘게 */
    const cls = b.acc ? 'pen red' : (b.kind === '이관' ? 'pen mut thin dash' : 'pen mut thin');
    el('path', { class: cls, d: `M212 ${yy} C 560 ${yy}, 640 ${ey}, ${bx - 6} ${ey}`, style: b.acc ? 'stroke-width:4.2' : 'stroke-width:1.1;opacity:.32' }, b.acc ? s : g);
  });
  DATA.buckets.forEach(b0 => {
    const b = box[b0.k];
    el('rect', { x: bx, y: b.y, width: bw, height: b.h, class: 'plate' }, s);
    if (b.acc) el('rect', { x: bx + 4, y: b.y + 4, width: 118, height: b.h - 8, fill: 'url(#h-red-sp)', opacity: .6 }, s);
    el('path', { class: 'pen' + (b.acc ? ' red' : ''), d: boxD(bx, b.y, bw, b.h), style: 'stroke-width:2' }, s);
    const mid = b.y + b.h / 2;
    T(s, bx + 62, mid + 18, 'xb' + (b.acc ? ' r' : ''), b.n, { 'font-size': b.h > 80 ? 54 : 40, 'text-anchor': 'middle' });
    T(s, bx + 136, mid - 4, 'b' + (b.acc ? ' r' : ''), b.name, { 'font-size': 21 });
    T(s, bx + 136, mid + 24, 'm', b.note, { 'font-size': 17 });
    if (b.dec) decMark(s, bx - 14, b.y - 10, bw + 28, b.h + 20, decLabel(b.dec), { bg: false, tx: bx + bw - 16, ty: b.y + 40, L: 30 });
  });
})();

/* ---------- 08 결정 기록지 ---------- */
(function ledger() {
  const D = DATA.decisions;
  byId('ledger').insertAdjacentHTML('beforeend', D.map((d, i) =>
    `<div class="lg-row"><span class="no dec${d.fill ? ' fill' : ''}">${pad(i + 1)}</span><span class="what">${d.what}${d.sub ? `<small>${d.sub}</small>` : ''}</span><span class="who">${d.who}</span><span class="kpi">${d.kpi}</span><span class="when">${d.when}</span></div>`).join(''));
  /* 부제: 확인 시점을 due 순으로 중복 없이 나열 */
  /* 부제: DATA.ledgerCut(날짜, 말) 이전에 확인할 결정 수를 셈 */
  const cutN = D.filter(d => d.due <= DATA.ledgerCut.due).length;
  byId('ledger').insertAdjacentHTML('beforeend', `<p class="lg-note">${D.length}건 중 ${cutN}건은 ${DATA.ledgerCut.label}까지 확인 예정</p>`);
  /* 10 결정 띠 */
  byId('dstrip').insertAdjacentHTML('beforeend', D.map(d => `<div class="dec"><div class="n">${decLabel(d.id)}</div><div class="w">${d.short}</div></div>`).join(''));
})();

/* ---------- 09 후속 일정: 스윔레인 ---------- */
(function road() {
  const s = byId('road-svg'), X0 = 250, L0 = 70;
  const MW = 1190 / DATA.months.length, LH = Math.min(110, 480 / DATA.lanes.length);
  const X = ([m, d]) => X0 + (m + (d - 1) / DATA.months[m][1]) * MW;
  DATA.months.forEach(([lab], i) => {
    T(s, X0 + i * MW + 10, 30, 'mono', i === 0 ? `${lab} 2026` : (i === 1 ? `${lab} 2027` : lab));
    el('path', { class: 'pen soft', d: `M${X0 + i * MW} 44 L${X0 + i * MW} ${L0 + DATA.lanes.length * LH - 10}`, style: 'stroke-width:1.5' }, s);
  });
  DATA.lanes.forEach((ln, i) => {
    const y = L0 + i * LH, cy = y + 34;
    T(s, 0, y + 30, 'b', ln.k, { 'font-size': 20 });
    T(s, 0, y + 56, 'm', ln.o, { 'font-size': 16.5 });
    el('path', { class: 'pen soft', d: `M0 ${y + LH - 10} L1440 ${y + LH - 10}`, style: 'stroke-width:1.5' }, s);
    if (ln.prep) {
      const a = X(ln.prep[0]), b = X(ln.prep[1]);
      el('rect', { x: a, y: cy - 16, width: b - a, height: 32, fill: 'url(#h-mus)' }, s);
      el('path', { class: 'pen thin', d: boxD(a, cy - 16, b - a, 32) }, s);
    }
    if (ln.run) {
      const a = X(ln.run[0]), b = X(ln.run[1]);
      el('path', { class: 'pen', d: boxD(a + 4, cy - 16, b - a - 4, 32), style: 'stroke-width:2' }, s);
    }
    ln.marks.forEach((m, j) => {
      const x = X(m), first = i < 3 && j === 0;
      const d = `M${x} ${cy - 15} L${x + 15} ${cy} L${x} ${cy + 15} L${x - 15} ${cy} Z`;
      el('path', { d, fill: first ? '#B23A26' : '#26221E', class: 'pen', style: first ? 'stroke:#B23A26' : '' }, s);
      const lab = ln.markTxt ? ln.markTxt[j] : '';
      const dlab = `${m[0] === 0 ? 12 : m[0]}/${m[1]}`;
      if (ln.markTxt) {
        const left = x > 1200;
        el('rect', { x: left ? x - 180 : x + 20, y: cy - 14, width: 160, height: 28, fill: '#F3ECDD' }, s);
        T(s, left ? x - 24 : x + 24, cy + 7, 'b', `${lab} ${dlab}`, { 'font-size': 17, 'text-anchor': left ? 'end' : 'start' });
      } else T(s, x, cy - 24, 'b' + (first ? ' r' : ''), dlab, { 'font-size': 18, 'text-anchor': 'middle' });
    });
  });
  /* 지금 여기 */
  const nx = X(DATA.now);
  el('path', { class: 'pen red dash', d: `M${nx} 40 L${nx} ${L0 + DATA.lanes.length * LH - 10}`, style: 'stroke-width:2' }, s);
  T(s, nx + 8, 60, 'hand m', DATA.notes.now, { 'font-size': 30 });
  /* 첫 점검 결정 꺾쇠: 점검 다이아몬드가 있는 레인(markTxt 없는 레인) 전체를 감쌈 */
  const fm = DATA.lanes.find(l => !l.markTxt).marks[0], fx = X(fm);
  const nl = DATA.lanes.filter(l => !l.markTxt).length;
  decMark(s, fx - 42, L0 + 16, 84, LH * nl - 38, '', { bg: false, L: 18 });
  T(s, fx + 30, 60, 'b r', `1차 점검, ${fm[0]}월 ${fm[1]}일 경영회의`, { 'font-size': 20 });
  /* 범례 */
  const lg = 1440;
  el('rect', { x: lg - 520, y: 548, width: 40, height: 20, fill: 'url(#h-mus)' }, s);
  el('path', { class: 'pen thin', d: boxD(lg - 520, 548, 40, 20) }, s);
  T(s, lg - 470, 565, 'm', '준비', { 'font-size': 17 });
  el('path', { class: 'pen thin', d: boxD(lg - 400, 548, 40, 20) }, s);
  T(s, lg - 350, 565, 'm', '실행', { 'font-size': 17 });
  el('path', { d: `M${lg - 270} 546 L${lg - 258} 558 L${lg - 270} 570 L${lg - 282} 558 Z`, fill: '#26221E' }, s);
  T(s, lg - 246, 565, 'm', '점검과 확인 (월/일)', { 'font-size': 17 });
  /* 왼쪽 아래 요약: 첫 레인의 준비 끝(계획서 제출)과 점검 간격을 DATA.lanes에서 계산 */
  const l0 = DATA.lanes.find(l => !l.markTxt), md = ([m, d]) => `${m === 0 ? 12 : m}월 ${d}일`;
  const dt = ([m, d]) => new Date(m === 0 ? 2026 : 2027, m === 0 ? 11 : m - 1, d);
  const wk = Math.round((dt(l0.marks[1]) - dt(l0.marks[0])) / 864e5 / 7);
  T(s, 0, 565, 'b', `${md(l0.prep[1])} 실행 계획서 제출 뒤 ${md(l0.marks[0])}부터 ${wk}주 간격으로 ${l0.marks.length}번 점검`, { 'font-size': 17 });
})();

/* ---------- 제목 룰, 쪽 번호 ---------- */
(function chrome() {
  document.querySelectorAll('[data-dec]').forEach(e => { e.textContent = decLabel(e.dataset.dec); });
  document.querySelectorAll('[data-count]').forEach(e => { e.textContent = DATA[e.dataset.count].length; });
  const slides = [...document.querySelectorAll('.slide')];
  slides.forEach((sl, i) => {
    /* 키커 섹션 번호: 아젠다 00, 세션 refs에 든 장은 세션 순번, 그 뒤 마무리는 세션 수 + 1 */
    const sec = sl.querySelector('.kicker .sec');
    if (sec) {
      const si = DATA.agenda.findIndex(a => a.refs.includes(sl.dataset.id));
      sec.textContent = sl.dataset.id === 'agenda' ? '00' : pad(si >= 0 ? si + 1 : DATA.agenda.length + 1);
    }
    if (sl.querySelector('.hd')) {
      const r = el('svg', { class: 'trule', viewBox: '0 0 1440 12', preserveAspectRatio: 'none' });
      el('path', { class: 'pen soft', d: 'M2 6 C 400 4, 900 8, 1438 5' }, r);
      sl.insertBefore(r, sl.querySelector('.body'));
    }
  });
})();

/* ---------- 내비게이션 ---------- */
(function nav() {
  const slides = [...document.querySelectorAll('.slide')];
  let cur = Math.max(0, slides.findIndex(s => s.classList.contains('active')));
  window.showSlide = i => {
    i = Math.max(0, Math.min(slides.length - 1, i));
    slides[cur].classList.remove('active');
    slides[i].classList.add('active');
    cur = i;
  };
  document.addEventListener('keydown', e => {
    const t = e.target;
    if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (['ArrowRight', ' ', 'PageDown'].includes(e.key)) { e.preventDefault(); showSlide(cur + 1); }
    else if (['ArrowLeft', 'PageUp'].includes(e.key)) { e.preventDefault(); showSlide(cur - 1); }
    else if (e.key === 'Home') showSlide(0);
    else if (e.key === 'End') showSlide(slides.length - 1);
  });
  document.querySelector('.sl-frame').addEventListener('click', e => {
    if (e.target.closest('.sl-fs, a, button, input, select, textarea, [role="button"]')) return;
    const r = e.currentTarget.getBoundingClientRect();
    showSlide(e.clientX - r.left > r.width / 2 ? cur + 1 : cur - 1);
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
