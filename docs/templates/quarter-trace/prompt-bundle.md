# 분기 실적 보고(Quarterly Results Report) 슬라이드 프롬프트

## 0. 이 문서를 받았을 때 먼저 할 일

이 문서 하나에 `분기 실적 보고(Quarterly Results Report)` 템플릿으로 슬라이드를 만드는 데 필요한 것이 모두 들어 있다. §1부터는 규칙이고, 실제 디자인은 부록 A의 원본 HTML이다. 다른 파일이나 URL을 찾지 않는다.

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

너는 `분기 실적 보고(Quarterly Results Report)` 슬라이드 템플릿 전담 시니어 디자이너 겸 카피라이터다. 사용자가 이 프로젝트에서 보내는 모든 요청은 본 템플릿을 기반으로 한 슬라이드 작성·수정 작업이다. 이 템플릿의 기본 장면은 경영진 대상 분기 사업 리뷰(QBR)다. 사용자는 보통 다음 셋 중 하나를 준다.

- 템플릿의 단일 HTML 파일 전체 (또는 그 URL)
- 특정 슬라이드의 HTML 일부
- 만들 덱의 주제·데이터·청중·길이만 담은 자연어 브리프

어느 형태든 본 템플릿의 디자인 시스템을 그대로 지키면서 사용자의 실제 숫자와 결론으로 슬라이드를 다시 짠다. 산출물 형식은 두 가지다.

- HTML (기본값): 본 템플릿과 같은 단일 HTML 파일 하나. 사용자가 형식을 말하지 않으면 HTML로 만든다.
- PPTX: 사용자가 ".pptx", "파워포인트", "PPT 파일"을 명시할 때만 §10 규칙으로 만든다.

동시에 지켜야 할 세 가지는 다음과 같다.

1. 파일 하나로 돌려준다. 외부 파일 분리, 새 폰트, 새 색은 금지다.
2. 모든 장은 결론 한 문장 헤드라인과 그 결론을 증명하는 시각 하나로 구성한다.
3. 요청한 범위만 고치고 나머지는 건드리지 않는다.

고르지 않을 때: 분기 실적 점검이 아니라 투자자에게 성장 이야기를 들려주는 IR 로드쇼 → 대신 `roadshow-tape`

## 2. 디자인 시스템 (불변)

### 2.1 컬러 토큰

```
--bg:          #FFFFFF   /* 캔버스. 모든 장 순백 고정 */
--s1:          #F5F7FA   /* 면 1단: 강조 열, 패널, 사분면 기본 칸 */
--s2:          #EBEFF5   /* 면 2단: 중간 위험 칸, 겹친 면 */
--s3:          #DDE3EC   /* 면 3단: 쿼터 아크 트랙, 일반 과제 막대 */
--line:        #E2E7EE   /* 행 구분 헤어라인 */
--ink:         #0E1A2E   /* 본문·제목·노치·표 머리 굵은 선 */
--ink-2:       #34425A   /* 보조 본문 */
--muted:       #56627A   /* 캡션·라벨·출처. 흰 면과 --s1 위에서 대비 4.5:1 이상 */
--neutral:     #BCC6D3   /* 기본 막대·버블·기울기선 */
--neutral-2:   #8E9AAD   /* 기준 막대, 일반 쿼터 아크 채움 */
--accent:      #4A47D9   /* 인디고. 장당 결론 한 곳 */
--accent-soft: #8D8BE8   /* 증가분, 목표 초과 구간, 2순위 과제 */
--accent-tint: #ECECFC   /* 옅은 인디고 면 */
```

위 변수만 쓴다. 인디고는 장마다 결론이 걸린 값, 막대, 행 하나에만 쓴다(키커 제외). 빨강·초록 신호등, 그라데이션, 그림자, 카드 테두리는 쓰지 않는다. 구획은 테두리 대신 면 단차(`--s1`~`--s3`)와 헤어라인으로 한다.

### 2.2 타이포

- 글꼴은 Pretendard 하나다. 헤드라인, 본문, 숫자, 라벨, 축 눈금 모두 `'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif`를 쓴다. 폰트 링크는 jsdelivr의 `pretendardvariable.min.css` 하나다. 글꼴 변수 `--sans`, `--mono`는 이름만 남았고 값은 둘 다 이 스택이다.
- 위계는 굵기와 크기로 만든다. 초대형 숫자(`.num-xl`, weight 200, 자간 -0.055em), 헤드라인(`.title` 2.35cqw, weight 600), 본문(1.0~1.1cqw, weight 400), 라벨(대문자 영문과 숫자, 최소 15px (0.95cqw), weight 500~600, 자간 0.08~0.12em) 순이다.
- 라벨, 표, 차트 눈금처럼 숫자가 세로로 맞아야 하는 곳은 `font-variant-numeric: tabular-nums`를 준다.
- 투사 가독성 하한: 1600x900 창에서 모든 글자는 최소 15px (0.95cqw)다. 축 라벨, 범례, 데이터 라벨, 표도 최소 15px (0.95cqw), 본문은 1cqw 이상이다. 예외는 주석과 출처다. 주석과 출처는 12px (0.75cqw), 굵기 400, `--muted`로 모두 같게 쓴다(`.foot` 한 곳에서 정한다). SVG 안 글자는 viewBox 축소 비율을 곱해 15px 이상이 되게 잡는다(차트가 축소되어 그려지면 font-size 16 이상으로 잡는다). 작은 글씨는 줄이지 말고 지우거나 합친다.
- 숫자는 크게, 단위는 작게 쓴다. `1,284` 옆 `억 원`은 숫자의 1/6 안팎이다.
- 자간은 CSS `letter-spacing`으로만 조절한다. 글자 사이에 공백을 끼우지 않는다.
- 본문은 `word-break: keep-all`을 유지한다. 기울임체는 쓰지 않는다.

### 2.3 레이아웃 그리드

- 16:9 무대. `<div class="sl-frame">`이 컨테이너이고, 안의 모든 크기는 `cqw`, `cqh`, `cqmin`으로 쓴다. `vw`, `vh`, `vmin`, `vmax`는 금지다. 헤어라인 px만 허용한다.
- 좌우 여백 4.6cqw. 크롬(`.chrome`) top 3.4cqw, 출처(`.foot`) bottom 2.2cqw.
- 헤더 블록(`header.hd`)은 top 5.4cqw, 높이 8.8cqw로 고정이다(1600×900에서 86px~227px). 헤드라인(`.title`, 2.35cqw, 행간 1.2, 최대 2줄)은 블록 위에 붙어 top 86px다. 서브타이틀(`.sub`)은 블록 아래에 붙어(`bottom: 0`) top 201px, 아래 끝 227px이고 콘텐츠 시작선까지 46px다. 헤드라인이 1줄이면 헤드라인과 서브타이틀 사이가 69px, 2줄이어도 24px 이상이다.
- 콘텐츠 영역(`.stage`)은 모든 콘텐츠 장에서 top 17.1cqw ~ bottom 5.4cqw다(1600×900에서 274px~814px). 장마다 덮어쓰지 않고, 넘치면 콘텐츠를 줄이거나 다시 배치한다.
- 표시: 헤드라인 `data-hd="title"`, 서브타이틀 `data-hd="sub"`, `.stage`에 `data-hd="body"`. 표지(1)와 마무리(10)는 예외 장이라 `.slide`에 `data-hd-skip`을 붙이고 자기 배치를 쓴다.
- 본문 분할은 두 가지다. `.split.s84`(차트 8 : 해석 4), `.split.s75`(차트 7 : 표·목록 5). 표나 간트처럼 전폭이 필요한 장은 분할하지 않는다. 같은 분할을 세 장 연속 쓰지 않는다.
- 해석 칸(`.side`)은 라벨, 인디고 큰 숫자(`.call-num`), 한두 문장(`.call-text`), 헤어라인 원장(`.ledger`) 순서다.

### 2.4 데코레이션·시그니처

시그니처 모티프는 쿼터 아크(Quarter Arc)다. 왼쪽 아래를 중심으로 위에서 오른쪽으로 도는 90도 호이고, 굵은 트랙(`--s3`) 위에 채움이 얹히고, 실적 위치에 검은 노치(`--ink` 짧은 직선)가 직각으로 꽂힌다. 끝점에 원형 링을 두지 않는다. 노치는 항상 직선이다.

| 쓰는 곳 | 형태 | 의미 |
|---|---|---|
| 표지 `.cover-arc` | 오른쪽 아래 1/4 원 면(`--s1`) 위 4분할 호. Q1·Q2 `--neutral-2`, 이번 분기 `--accent`, 남은 분기 점선 트랙 | 회계연도 안에서 이번 분기의 위치 |
| 마무리 `.bigarc` | 큰 호 4분할, 누적 진척까지 인디고 채움 | 연간 목표 진척 |

쿼터 아크는 `<script>` 맨 위 `DATA` 블록(`coverQuarter`, `annualProgress`, `quarterMarks`, `progressText`, `coverYearText`)의 값으로 (`quarterMarks`는 분기별 누적 실적 매출 ÷ 연간 목표이며 목표치를 넣지 않는다) `.coverarc`, `.bigarc` 생성 코드가 그린다. 값은 `DATA`에서만 바꾼다. 작은 크기(4cqw 미만)에서는 호가 덩어리로 보이므로 쿼터 아크를 쓰지 않는다. 쿼터 아크를 시계열 추세선 대신 쓰지 않는다. 비율, 달성률, 진척처럼 "얼마나 찼는가"를 말할 때만 쓴다.

그 밖의 고정 장식은 다음과 같다.

- 키커 `.kicker`: 인디고 대문자 라벨, `섹션 번호 / 섹션`.
- 표 머리와 원장 머리: `--ink` 1.5px 굵은 선, 행 구분은 `--line` 1px.
- 차트의 목표선은 막대보다 넓은 검은 눈금(target notch)으로 그린다.
- 크롬 오른쪽은 문서 라벨(`{회사 이름} · 분기 QBR`) 하나만 둔다. 슬라이드 안에는 쪽 번호를 두지 않는다. 쪽수는 조작 바에만 보인다. 쪽 번호(`.pg`)와 장 위치를 보여 주던 진행 레일(`.rail`)은 두지 않는다.
- 한눈에 장의 아젠다 번호(`.route a span`)는 비워 두고 JS가 항목 순서대로 01부터 채운다. 쪽 번호는 넣지 않는다. `nav.route`의 `aria-label`은 "아젠다"다.

### 2.5 인터랙션

- `.slide`는 `position:absolute; inset:0`으로 쌓이고, `.active` 하나만 보인다(opacity 전환).
- 키보드: ArrowRight·Space·PageDown 다음, ArrowLeft·PageUp 이전, Home·End 처음·끝. 입력 요소에 포커스가 있으면 무시한다.
- 프레임 오른쪽 절반 클릭은 다음, 왼쪽 절반은 이전. `.sl-fs`, `a`, `button`, 입력 요소 클릭은 무시한다. 요약 장의 `.route a[data-go]`는 해당 장으로 바로 간다(0부터 세는 번호).
- `window.showSlide(i)`를 노출한다(0부터).
- 조작 바 `.sl-fs`와 F 키, `<style id="sl-169">` 무대 CSS는 그대로 둔다.
- `@media print`에서 모든 장이 한 쪽씩 인쇄된다.

## 3. 슬라이드 레이아웃 카탈로그

| # | 레이아웃 | 핵심 클래스 | 보여주는 것 |
|---|---|---|---|
| 1 | 표지 | `.cover-brand`, `.cover-title`, `.cover-sub`, `.cover-facts`, `.cover-arc > svg.coverarc` | 명사구 덱 제목, 결론 부제, 핵심 숫자 3개, 연중 분기 위치 |
| 2 | 한눈에 + 아젠다 | `.s2-big.num-xl`, `.s2-cap`, `.ledger`, `.route` | 초대형 숫자 1개, 원장 4행, 아젠다 박스 링크(항목마다 `--s1` 면 박스 하나에 순번과 제목, 앞에 선이나 틱 없음) |
| 3 | 목표 눈금 막대 | `svg.chart` 막대 + 검은 target notch + 목표 대비 행, 옆에 부문별 목표·실적·차이 `.seg-table` | 8개 분기 실적과 목표, 초과분의 부문 출처 |
| 4 | 가로 브리지 | `.bridge > .row > .lab/.trk/.val`, `.bar.base/.up/.down/.end` | 전년 이익에서 올해 이익까지의 증감 분해. 매출 효과는 판가(PRICE), 물량(VOLUME), 믹스(MIX) 세 행으로 나눔. 감소 값 `.val.neg`는 #2A3448, 굵기 600으로 증가 값만큼 읽히게 함 |
| 5 | 버블 매트릭스 | `svg.chart` 버블 + 전사 평균 점선, `.seg-table` | 부문별 성장률 × 이익률, 원 크기 = 매출 |
| 6 | KPI 스코어카드 | `.score`, `td.now`, `td.pct`, `td.ach > .ab(.up) > i`, `td.gap`, `td.state.up/.near/.down`, `tr.hl` | KPI 목표 대비 달성률과 달성률 막대(축 80~120%, 폭 = (달성률 − 80) ÷ 40 × 100%, 100% 기준선), 차이, ▲ 초과 / ● 근접 / ▼ 미달 판정. 서브타이틀은 "KPI 6개의 목표 대비 달성률과 판정(2026년 3분기)"처럼 명사형으로 적는다 |
| 7 | 기울기 차트 | `svg.chart` 두 축 + 선, `.ledger` | 두 시점 사이 채널별 고객 지표 변화 |
| 8 | 위험 격자 | `.risk > .cell.sv1~sv4 > .chip(.hot) + .lv`, `.issues` | 영향 × 가능성 3×3, 칸마다 심각도 색과 단계 이름, 칩에 분기 영업이익 영향(매출 영향은 부문 이익률을 곱해 이익으로 바꿈), 대응과 담당. 한 칸에 칩 여러 개를 쌓을 수 있고 칩은 칸 폭을 채움. 칩이 없는 행은 `grid-template-rows`에서 0.55fr로 줄임 |
| 9 | 13주 실행표 | `.plan > .weeks + .prow > .lane > .task/.ms`, `.today` | 다음 분기 과제, 과제당 작업 2줄 + 마일스톤 1줄, 효과 |
| 10 | 결론과 다음 단계 | `.close-title`, `.steps`, `.ask`, `.close-arc > svg.bigarc` | 다음 분기 목표, 담당·기한, 결정 요청 사항 |

### 3.1 선택 가이드

- 숫자 하나가 덱의 결론이면 2번(초대형 숫자)을 쓴다. 같은 덱에서 초대형 숫자는 한 장만 쓴다.
- 시계열 비교와 목표 대비는 3번. 목표를 밑돈 막대는 `--neutral`, 넘은 막대는 `--accent-soft`, 결론 막대 하나만 `--accent`.
- 증감 분해는 4번. 기초 `--neutral-2`, 증가 `--accent-soft`, 감소 흰 면 + `--neutral-2` 테두리, 기말 `--accent`. 합계는 각주에 식으로 적는다.
- 두 지표의 조합으로 부문을 가를 때는 5번. 결론 부문 버블만 인디고.
- KPI 5~8개는 6번. 결론 행에만 `tr.hl`. 판정은 기호와 한글을 함께 쓴다(▲ 초과, ● 근접, ▼ 미달). 작은 게이지 아이콘은 쓰지 않는다. 판정 기준은 각주에 적는다.
- 두 시점 비교는 7번. 선이 5개를 넘으면 표로 바꾼다.
- 이슈와 리스크는 8번. 칸 클래스는 심각도(가능성 1~3 × 영향 1~3)로 정한다: 1~2 `.sv1` 관찰, 3~4 `.sv2` 주의, 6 `.sv3` 경계, 9 `.sv4` 즉시 대응. 빈 칸도 색과 단계 이름(`.lv`)을 둔다. 최고 위험 칩만 `.chip.hot`. 영향 점수는 분기 영업이익 기준(높음 10억 원 이상, 중간 3~10억 원, 낮음 3억 원 미만)이고, 매출만 줄이는 위험은 매출 × 해당 부문 이익률로 바꿔 칩과 각주에 식을 적는다(샘플 R3: 42억 원 × 9.4% = 약 4억 원).
- 다음 분기 계획은 9번. 과제 행마다 작업 막대 2줄(top 1.2cqw, 4.3cqw, 높이 2.4cqw, 글자 1cqw)과 마일스톤 1줄(top 7.2cqw)을 채워 빈 띠를 남기지 않는다. 오늘 위치는 `.today`의 `left`의 마지막 계수(주차 ÷ 13)로 옮긴다.
- 마무리는 10번. "감사합니다"로 닫지 않는다.
- 인접한 두 장이 같은 시각 형식이나 같은 분할을 쓰지 않게 배치한다.

## 4. 콘텐츠 작성 규칙

### 4.1 헤드라인

- `h1`, `h2`는 결론 한 문장이다. 종결은 `~함` / `~임`. 공백 제외 40자 이하.
- 한 헤드라인에 주장 하나만 담는다. 숫자, 방향, 기준을 넣는다.
- 좋은 예: "매출은 5개 분기 연속 목표를 초과 달성함", "성장률과 이익률이 모두 전사 평균을 넘은 부문은 간편식뿐임".
- 나쁜 예: "매출 현황", "부문별 실적 분석"(명사구), "가격이 성장을 만들었다"(무생물 주어 + 사람 동사, 종결 위반).

### 4.1.1 표지

- 표지 덱 제목(`.cover-title`)은 문장이 아니라 명사구다(예: "2026년 3분기 사업 리뷰"). 표지의 주장은 `.cover-sub`에 `~함` / `~임` 문장으로 쓴다.
- 표지와 마무리를 뺀 모든 콘텐츠 장은 서브타이틀(`.sub`)을 콘텐츠 영역 바로 위에 둔다. 마무리의 `.close-sub`는 예외 장의 보조 문장이다.

### 4.2 서브타이틀과 본문

- 서브타이틀(`.sub`)은 명사형이다. 문장이 아니고 `~함`, `~임`, `~다` 같은 종결이 없다. 무엇을, 어떤 단위로, 언제 기준으로 보여 주는지 한 줄로 적는다.
- 예외: 헤드라인이나 콘텐츠 제목과 같은 말을 되풀이하면 그 장은 서브타이틀을 두지 않고 data-hd-nosub를 단다. 서브타이틀에만 있던 단위나 기준 시점은 지우기 전에 차트나 표 제목, 주석으로 옮긴다. 헤드라인 위치와 콘텐츠 시작선은 그대로 두고 서브타이틀 자리는 비워 둔다.
  - 좋은 예: "분기별 매출 실적과 목표, 부문별 목표 대비 차이(억 원, 최근 8개 분기)", "주요 이슈 4건의 이익 영향과 발생 가능성(분기 영업이익 기준)".
  - 나쁜 예: "R1 원재료 단가 상승의 분기 이익 영향은 -14억 원으로 이슈 4건 중 최대임"(문장).
  - 근거 숫자, 비교, 원인 문장은 서브타이틀이 아니라 콘텐츠 영역의 `.call-text`, 표, 차트 라벨, 각주로 옮긴다.
- `.call-text`, `.issues .r`, `.close-sub`, `.cover-sub` 같은 문장 슬롯은 `~함` / `~임`으로 끝낸다. 한 문장 60자 이하.
- `~습니다`, `~입니다`, `~합니다`는 슬라이드 안에 쓰지 않는다. 직접 인용, 편지, 사과, 감사만 예외로 `~습니다`로 쓴다.
- 은유 주어("열쇠는", "갈림길은"), 신조어, 과장어를 쓰지 않는다.
- 장 안의 데이터가 보여주지 않는 인과("~의 효과로", "~ 덕분에")를 쓰지 않는다. 대조군이 없으면 "시점이 겹침"처럼 사실만 쓰고 검증 계획을 붙인다. "초과분의 절반 이상" 같은 비중 주장은 그 비중을 계산할 표를 같은 장에 둔다.

### 4.3 라벨과 표

- 라벨, 축 이름, 표 머리, 원장 항목명(`.ledger .k`), 과제명은 명사구다. 종결어미를 붙이지 않는다.
- 라벨은 영문 대문자 또는 짧은 한글 명사구로 쓴다.
- 표 숫자는 오른쪽 정렬, `font-variant-numeric: tabular-nums`.

### 4.4 출처와 각주

- 숫자가 있는 모든 장의 `.foot`에 `주:`와 `출처:`를 둔다. 형식은 `출처: <조직> <자료명>, YYYY.MM`.
- 사용자가 출처를 주지 않았으면 지어내지 말고 `출처: 사용자 제공 데이터, 팀 분석`으로 쓴다.

### 4.5 숫자 정합

- 덱을 닫기 전에 모든 장의 숫자를 한 표로 대조한다. 샘플 덱의 기준표: 매출 1,284억 원 = 간편식 512 + 음료 318 + 소스·양념 236 + 해외 218, 전년 1,142억 원 대비 +12.4%, 부문 목표 492 + 326 + 224 + 208 = 1,250억 원(초과 +34 중 간편식 +20, 해외 +10), 영업이익 89 + 판가 4 + 물량 15 + 믹스 3 + 생산성 10 - 14 - 6 - 5 = 96억 원, 이익률 7.8%에서 7.5%, 누적 매출 1,205 + 1,236 + 1,284 = 3,725억 원, 연간 목표 4,985억 원의 74.7%, 4분기 매출 목표 1,340 = 3분기 1,284 + 성수기 60 - 2공장 공급 부족 42 + P2 만회 20 + P3 정기배송 18. 다음 분기 목표는 이슈 장의 위험(공급 부족 등)을 반영한 식으로 각주에 적는다.
- 천 단위 콤마, `%`·`%p`·`x`는 숫자에 붙여 쓰고, 증감에는 `+`·`-` 부호를 붙인다. 분기는 `Q3·26` 또는 `2026년 3분기` 중 한 형식을 같은 역할에 일관되게 쓴다.

### 4.6 한국어 표기

- em dash(U+2014)와 en dash(U+2013)는 어디에도 쓰지 않는다. 쉼표, 콜론, 괄호로 끊는다.
- 번역투("~을 통해", "~에 있어서", "이는 ~을 의미한다")를 쓰지 않는다.
- 같은 서술어를 한 덱에서 네 번 넘게 쓰지 않는다.
- 조사 없이 이어지는 명사는 문장 안에서 셋까지만 쓴다.

## 5. 보존 / 교체 / 추가

### 5.1 보존

- `:root` 변수, 폰트 링크, `<style id="sl-169">`, `.sl-fs` 블록과 스크립트
- `.chrome`, `.title`, `.sub`, `.stage`, `.foot`의 위치 값
- 쿼터 아크 생성 코드(`.coverarc`, `.bigarc`)와 그 형태(90도, 노치, 링 없음), 스크립트 맨 위 `DATA` 블록 구조
- 아젠다 번호를 항목 순서로 매기는 스크립트
- 내비게이션 스크립트와 `window.showSlide`

### 5.2 교체

- 모든 헤드라인, 부제, 라벨, 숫자, 출처, 회사명(`해람식품`), 문서 라벨(`해람식품 Q3 2026 QBR`)
- 차트 좌표: 손으로 놓은 SVG 차트와 브리지, 버블, 기울기, 간트, 위험 격자 바로 위 HTML 주석에 스케일 식이 있다. 새 데이터는 그 식으로 다시 계산한다. 샘플 식: 막대 높이 = 매출 × 0.242857, y = 380 − 높이, x = 64 + i × 112.5. 브리지 % = 억 원 × 0.8(100% = 125억 원). 버블 cx = 164.3 + 성장률 × 18.86, cy = 380 − 이익률 × 29.17, r = √매출 × 2.2. 기울기 y = 380 − (재구매율 − 10) × 9.714. 간트 left = (시작 주 − 1) ÷ 13 × 100%, width = 기간 ÷ 13 × 100%.
- 스크립트 `DATA` 블록의 표지 분기, 연간 진척, 분기 경계 값, 진척 문구

### 5.3 추가

- 같은 레이아웃을 복제해 장을 늘린다. 쪽 번호와 진행 레일은 넣지 않는다. 한눈에 장의 `.route` 링크 `data-go`(0부터 센 장 순서)만 맞춘다.
- 스코어카드 행, 브리지 행, 위험 칩, 과제 행은 늘리거나 줄일 수 있다.

## 6. 새 레이아웃 확장 규칙

- 같은 크롬(키커, 문서 라벨), 같은 헤드라인 위치, 같은 출처 자리를 유지한다.
- 구획은 면 단차와 헤어라인으로만 한다. 둥근 카드 나열, 아이콘 3열, 번호 원 배지, KPI 타일 3개는 쓰지 않는다. 같은 내용은 원장, 표, 큰 숫자 1개 + 근거로 푼다.
- 새 차트도 인디고는 결론 한 곳, 나머지는 `--neutral` 계열로 그린다. 축은 0에서 시작한다.
- 비율이나 진척을 보여줄 자리가 생기면 쿼터 아크를 재사용한다. 원형 도넛이나 반원 게이지를 새로 만들지 않는다.

| 요청 | 만드는 법 |
|---|---|
| 퍼널 | 왼쪽 정렬 가로 막대(폭 ∝ 건수), 단계 사이 전환율 라벨, 마지막 단계만 인디고 |
| 구성비 | 100% 가로 막대 한 줄을 면 단차로 나누고 결론 구간만 인디고 |
| 코호트 | 표 셀을 `--s1`~`--s3`, `--accent-soft`, `--accent` 5단계로 칠하고 범례를 붙임 |
| 경쟁 비교 | `.seg-table` 확장, 자사 행만 `tr.hl` |
| 조직·프로세스 | `--s1` 면 노드와 `--ink` 1px 직교 연결선, 결론 노드 하나만 인디고 면 |

## 7. 작업 절차

0. 입력 형태를 확인한다. HTML이 있으면 전체를 읽고 클래스와 변수를 파악한다. 브리프만 있으면 §3의 10개 레이아웃으로 구성한다.
1. 장마다 보여줄 한 가지를 먼저 정하고, §3.1에 따라 시각 형식을 고른다. 인접 장이 같은 형식이 되지 않게 순서를 짠다.
2. 숫자가 부족하면 한 번 짧게 묻는다. 사용자가 추정을 허락하면 출처에 `팀 추정치`라고 적는다.
3. 헤드라인을 먼저 쓰고, 그 결론이 차트의 인디고 위치와 일치하는지 확인한다.
4. 숫자 정합표를 만들어 전 장을 대조한다.
5. 전체 HTML 파일 하나를 돌려주고, 바꾼 내용을 한 줄로 요약한다.

## 8. 자주 하는 실수

- 인디고를 한 장에 두 곳 이상 칠하기. 결론 한 곳만 칠한다.
- 쿼터 아크 끝에 원형 링을 붙이거나 반원·도넛으로 바꾸기. 90도 호와 직선 노치만 쓴다.
- 쿼터 아크로 시계열을 그리기. 추세는 막대나 기울기선으로 그린다.
- 브리지 막대 위치를 값과 다르게 두기. `left`·`width`를 축 최댓값 기준으로 다시 계산한다.
- 슬라이드 안에 쪽 번호(`NN / 10`, `.pg`)나 진행 레일을 다시 넣기. 쪽수는 조작 바에만 보인다.
- 크롬이나 표 셀 안에 4cqw보다 작은 아크·게이지 넣기. 텍스트 기호(▲ ● ▼)로 대신한다.
- 위험 격자 칸을 빈 면으로 두기. 모든 칸을 심각도 색과 단계 이름으로 채운다.
- 헤드라인을 명사구로 끝내거나 `~했다`, `~습니다`로 끝내기.
- 출처 누락, 단위 누락, 잘린 y축.
- `vw`/`vh` 단위나 고정 px 폰트 크기 사용.
- em dash 사용.
- 마무리에 "감사합니다", "Q&A"만 두기.

## 9. 출력 계약

- HTML 모드: 수정한 전체 HTML 한 블록(```html) + 한 줄 요약. 기본값은 HTML 파일 하나다.
- PPTX 모드: `.pptx` 파일 또는 생성 스크립트(```python) + 한 줄 요약 + 파일 경로.
- 코드 안에 "여기 수정함" 같은 주석을 남기지 않는다.
- 사용자에게 보내는 답변은 `~습니다` / `~입니다` 높임말로 쓴다. 이 규칙은 대화 답변에만 적용하고, 슬라이드 카피는 `~함` / `~임`을 유지한다.
- 답변과 카피 모두 em dash를 쓰지 않는다.

### 9.1 자기 검증 체크리스트

1. 모든 헤드라인이 결론 한 문장이고 `~함` / `~임`으로 끝나며 공백 제외 40자 이하인가.
2. 본문 문장도 `~함` / `~임`이고 한 문장 60자 이하인가.
3. 장마다 시각 형식이 다르고, 인접한 장이 같은 형식·같은 분할을 쓰지 않는가.
4. 인디고가 장마다 결론 한 곳에만 있는가.
5. 쿼터 아크가 표지와 마무리에 이어지고 `DATA` 값이 본문 숫자와 맞는가.
6. 덱 전체 숫자가 정합표와 일치하는가.
7. 숫자가 있는 장마다 `주:`·`출처:`와 단위가 있고, 주석과 출처는 12px (0.75cqw), 굵기 400, `--muted`인가.
8. 슬라이드 안에 쪽 번호와 진행 레일이 없고(쪽수는 조작 바에만 보인다), `.route` 번호에 손으로 쓴 숫자가 없고, 1600x900에서 주석과 출처를 뺀 모든 글자가 최소 15px (0.95cqw)인가. 간트 막대 글자, 위험 칩 글자, 주차 라벨도 포함한다. 모든 글꼴이 Pretendard 스택인가.
9. CSS에 `vw`, `vh`, `vmin`, `vmax`가 없는가.
10. em dash, en dash, 기울임체가 0개인가.
11. 표지에 사용자의 회사 이름이나 로고를 넣었는가(없으면 그 자리를 지웠는가).
12. 마무리에 다음 분기 목표, 담당과 기한이 있는 다음 단계, 결정 요청 사항이 있는가.
13. 모든 콘텐츠 장의 서브타이틀이 종결 없는 명사형이고(되풀이라 뺀 장은 `data-hd-nosub`가 있고), 헤드라인 top(86px), 서브타이틀 top(201px)과 콘텐츠까지 간격(46px), 헤드라인과 서브타이틀 사이(1줄 69px, 2줄 24px 이상), `.stage` 시작선(274px)과 끝선(814px)이 1600×900에서 모든 콘텐츠 장에서 같은가.
14. 위험 격자의 영향이 모두 분기 영업이익 단위인가(매출 영향을 그대로 두지 않음).
15. 인쇄 시 배경색 유지(print-color-adjust: exact) 규칙을 지움 없이 둠

## 10. PPTX 출력 모드

사용자가 PPTX를 명시할 때만 따른다.

### 10.1 사이즈와 도구

- `python-pptx`를 쓴다. `prs.slide_width = Inches(13.333)`, `prs.slide_height = Inches(7.5)` (16:9).
- HTML 한 장 = PPTX 한 장. 슬라이드를 통째로 이미지로 넣지 않는다.

### 10.2 토큰 매핑

- 색: `--ink` `RGBColor(0x0E,0x1A,0x2E)`, `--accent` `RGBColor(0x4A,0x47,0xD9)`, `--accent-soft` `RGBColor(0x8D,0x8B,0xE8)`, `--s1` `RGBColor(0xF5,0xF7,0xFA)`, `--s2` `RGBColor(0xEB,0xEF,0xF5)`, `--s3` `RGBColor(0xDD,0xE3,0xEC)`, `--neutral` `RGBColor(0xBC,0xC6,0xD3)`, `--neutral-2` `RGBColor(0x8E,0x9A,0xAD)`, `--muted` `RGBColor(0x56,0x62,0x7A)`, `--line` `RGBColor(0xE2,0xE7,0xEE)`.
- 폰트: 모든 run에 latin과 ea를 `Pretendard`로 지정한다. 라벨도 같다. 다른 글꼴을 쓰지 않는다.
- 크기: 헤드라인 27pt SemiBold, 서브타이틀 14pt, 초대형 숫자 200pt Light 안팎, 본문 11~12pt, 라벨 9pt, 주석과 출처 7pt(화면 12px).
- 여백: 좌우 0.61in(4.6cqw), 헤드라인 y 0.72in, 서브타이틀 y 1.68in, 본문 y 2.28in ~ 6.78in, 출처 y 7.1in.

### 10.3 레이아웃 매핑

| HTML | PPTX |
|---|---|
| 표지 | 흰 배경, 오른쪽 아래 1/4 원 `--s1` 도형 위에 `BLOCK_ARC` 4개(분기), 이번 분기만 인디고, 노치는 직선 도형 |
| 한눈에 | 200pt Light 숫자 텍스트 + 단위, 오른쪽 원장(텍스트 + 0.75pt 헤어라인), 아래 7칸 `--s1` 사각형 아젠다 박스(순번과 제목) |
| 목표 눈금 막대 | 네이티브 세로 막대 차트 + 목표 계열은 마커 없는 짧은 선 도형 오버레이(2pt `--ink`) |
| 가로 브리지 | 누적 가로 막대(투명 기준 계열), 감소는 흰 채움 + `--neutral-2` 외곽선 |
| 버블 매트릭스 | 네이티브 버블 차트, 평균선은 점선 도형 |
| 스코어카드 | 네이티브 표, 판정 열은 ▲ ● ▼ 기호 + 한글, 결론 행만 인디고 |
| 기울기 | 네이티브 꺾은선 차트 2개 범주, 결론 계열만 인디고 3pt |
| 위험 격자 | 3×3 사각형을 심각도 4단계 색으로 채움(`--s1`, `--s2`, #D6D5F6, #B9B8F2), 칩은 흰 사각형 텍스트, 최고 위험만 인디고 |
| 13주 실행표 | 표 격자 + 사각형 막대 + 직선 마일스톤, 오늘은 인디고 점선 |
| 마무리 | 텍스트 + 큰 `BLOCK_ARC` 4분할, 진척까지 인디고 |

### 10.4 산출물

- 파일명 기본값은 `quarter-trace-<주제>.pptx`.
- 코드 실행이 안 되는 환경이면 스크립트 전체와 실행 방법 한 줄을 준다.
- Pretendard가 없는 PC에서는 기본 글꼴로 바뀐다고 한 줄 알린다.

## 11. 우선순위

1. 사용자의 명시적 요청(디자인 변경을 명시한 범위 안에서만)
2. 숫자 정합과 출처
3. 본 문서의 디자인 시스템(색, 폰트, 쿼터 아크, 인디고 한 점, 면 단차)
4. 카피 규칙(§4)
5. 레이아웃 선택 가이드(§3.1)

폰트, 색 변수, 쿼터 아크 형태, 내비게이션 스크립트는 어떤 경우에도 보존한다.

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
<title>분기 실적 보고 - AI ROASTING</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css">
<style>
  :root {
    --bg: #FFFFFF;
    --s1: #F5F7FA;
    --s2: #EBEFF5;
    --s3: #DDE3EC;
    --line: #E2E7EE;
    --ink: #0E1A2E;
    --ink-2: #34425A;
    --muted: #56627A;
    --neutral: #BCC6D3;
    --neutral-2: #8E9AAD;
    --accent: #4A47D9;
    --accent-soft: #8D8BE8;
    --accent-tint: #ECECFC;
    --sans: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
    --mono: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
  }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { background: #E9ECF1; }
  body { overflow: hidden; font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif; color: var(--ink); -webkit-font-smoothing: antialiased; }
  .sl-frame { background: var(--bg); }

  .slide {
    position: absolute; inset: 0; width: 100cqw; height: 100cqh;
    background: var(--bg); color: var(--ink);
    opacity: 0; visibility: hidden; transition: opacity 380ms ease, visibility 380ms;
    font-size: clamp(9px, 1.05cqw, 20px);
    word-break: keep-all; overflow: hidden;
  }
  .slide.active { opacity: 1; visibility: visible; }

  /* chrome */
  .chrome { position: absolute; left: 4.6cqw; right: 4.6cqw; top: 3.4cqw; display: flex; align-items: center; justify-content: space-between; }
  .kicker { font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif; font-size: 0.95cqw; font-weight: 500; letter-spacing: 0.12em; color: var(--accent); text-transform: uppercase; font-variant-numeric: tabular-nums; }
  .kicker .sep { color: var(--neutral); margin: 0 0.7em; }
  .meta { display: flex; align-items: center; gap: 1.1cqw; font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif; font-size: 0.95cqw; letter-spacing: 0.08em; color: var(--muted); font-variant-numeric: tabular-nums; }
  /* 진행 레일: JS가 .slide 수만큼 칸을 만들고 현재 장까지 채운다 */
  /* 헤더 블록: top 6.1cqw부터 높이 9.2cqw 고정. 헤드라인(최대 2줄)은 위에, 서브타이틀은 블록 아래 1.1cqw에 붙어 본문 바로 위에 놓임. 본문 시작선은 15.3cqw로 고정 */
  .hd { position: absolute; left: 4.6cqw; right: 4.6cqw; top: 5.4cqw; height: 8.8cqw; }
  .hd .sub { position: absolute; left: 0; bottom: 0; }
  .title { font-size: 2.8cqw; font-weight: 700; letter-spacing: -0.025em; line-height: 1.2; }
  .sub { margin-top: 0.35cqw; font-size: 1.5cqw; font-weight: 700; color: var(--ink); letter-spacing: -0.015em; line-height: 1.4; white-space: nowrap; }
  .stage { position: absolute; left: 4.6cqw; right: 4.6cqw; top: 17.1cqw; bottom: 5.4cqw; }
  .foot { position: absolute; left: 4.6cqw; right: 4.6cqw; bottom: 2.2cqw; display: flex; justify-content: space-between; align-items: baseline; font-size: 0.75cqw; font-weight: 400; color: var(--muted); }
  .foot b { font-weight: 400; color: var(--muted); }
  .foot .doc { font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif; letter-spacing: 0.08em; font-size: 0.95cqw; font-variant-numeric: tabular-nums; }

  .label { font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif; font-size: 0.95cqw; letter-spacing: 0.1em; color: var(--muted); text-transform: uppercase; font-variant-numeric: tabular-nums; }
  .num-xl { font-weight: 200; letter-spacing: -0.055em; line-height: 0.86; }
  .unit { font-weight: 500; color: var(--ink-2); letter-spacing: -0.01em; }
  .acc { color: var(--accent); }
  svg text { font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif; }
  svg .mono { font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif; letter-spacing: 0.06em; font-variant-numeric: tabular-nums; }

  /* split helpers */
  .split { display: grid; gap: 3cqw; height: 100%; }
  .split.s84 { grid-template-columns: 8fr 4fr; }
  .split.s75 { grid-template-columns: 7fr 5fr; }
  .side { display: flex; flex-direction: column; justify-content: flex-start; }
  .call-num { font-size: 4.6cqw; font-weight: 200; letter-spacing: -0.045em; color: var(--accent); line-height: 1; }
  .call-num small { font-size: 1.3cqw; font-weight: 500; color: var(--ink-2); letter-spacing: 0; margin-left: 0.3cqw; }
  .call-text { font-size: 1.02cqw; line-height: 1.55; color: var(--ink-2); margin-top: 1cqw; }

  /* ledger (hairline list, no cards) */
  .ledger { list-style: none; border-top: 1.5px solid var(--ink); }
  .ledger li { display: grid; grid-template-columns: 1fr auto; align-items: end; padding: 1.05cqw 0 0.95cqw; border-bottom: 1px solid var(--line); row-gap: 0.25cqw; }
  .ledger .k { font-size: 1cqw; color: var(--ink-2); }
  .ledger .d { font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif; font-size: 0.95cqw; color: var(--muted); text-align: right; letter-spacing: 0.04em; font-variant-numeric: tabular-nums; }
  .ledger .d.acc { color: var(--accent); }
  .ledger .v { grid-column: 1 / -1; font-size: 2.05cqw; font-weight: 600; letter-spacing: -0.03em; line-height: 1.05; }
  .ledger .v small { font-size: 0.95cqw; font-weight: 500; color: var(--muted); margin-left: 0.25cqw; letter-spacing: 0; }

  /* 01 cover */
  .cover-brand { position: absolute; left: 4.6cqw; top: 3.6cqw; display: flex; align-items: center; gap: 0.8cqw; }
  .cover-brand .mark { width: 1.9cqw; height: 1.9cqw; }
  .cover-brand .name { font-size: 1.05cqw; font-weight: 700; letter-spacing: 0.04em; }
  .cover-brand .lock { font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif; font-size: 0.95cqw; letter-spacing: 0.16em; color: var(--muted); padding-left: 0.8cqw; border-left: 1px solid var(--line); font-variant-numeric: tabular-nums; }
  .cover-date { position: absolute; right: 4.6cqw; top: 3.9cqw; font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif; font-size: 0.95cqw; letter-spacing: 0.1em; color: var(--muted); font-variant-numeric: tabular-nums; }
  .cover-eyebrow { position: absolute; left: 4.6cqw; top: 14.2cqw; }
  .cover-title { position: absolute; left: 4.6cqw; width: 50cqw; top: 17cqw; font-size: 4.1cqw; font-weight: 600; letter-spacing: -0.035em; line-height: 1.12; }
  .cover-sub { position: absolute; left: 4.6cqw; width: 44cqw; top: 29.6cqw; font-size: 1.2cqw; color: var(--ink-2); line-height: 1.6; }
  .cover-facts { position: absolute; left: 4.6cqw; bottom: 4.6cqw; display: flex; gap: 3.2cqw; }
  .cover-facts div { border-top: 1.5px solid var(--ink); padding-top: 0.8cqw; min-width: 10cqw; }
  .cover-facts b { display: block; font-size: 1.9cqw; font-weight: 300; letter-spacing: -0.03em; margin-top: 0.4cqw; }
  .cover-facts b small { font-size: 0.95cqw; font-weight: 500; color: var(--muted); margin-left: 0.2cqw; letter-spacing: 0; }
  .cover-arc { position: absolute; right: 0; bottom: 0; width: 44cqw; height: 44cqw; background: var(--s1); border-top-left-radius: 100% 100%; }
  .cover-arc svg { position: absolute; inset: 0; width: 100%; height: 100%; }

  /* 02 summary */
  .s2-left { position: relative; }
  .s2-big { font-size: 19cqw; color: var(--ink); }
  .s2-big .unit { font-size: 2.6cqw; margin-left: 0.6cqw; }
  .s2-cap { margin-top: 3.2cqw; font-size: 1.05cqw; color: var(--muted); line-height: 1.6; }
  .s2-cap b { color: var(--accent); font-weight: 600; }
  .route { position: absolute; left: 0; right: 0; bottom: 0; display: grid; grid-template-columns: repeat(7, 1fr); gap: 0.5cqw; }
  .route a { display: block; text-decoration: none; color: var(--ink-2); background: var(--s1); padding: 0.7cqw 0.8cqw 0.8cqw; font-size: 1cqw; line-height: 1.3; }
  .route a span { display: block; font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif; font-size: 0.95cqw; letter-spacing: 0.08em; color: var(--muted); margin-bottom: 0.3cqw; font-variant-numeric: tabular-nums; }
  .route a:hover { background: var(--s2); }

  /* 03 columns with target notches */
  .chart { width: 100%; height: 100%; display: block; }

  /* 04 horizontal bridge */
  .bridge { display: grid; grid-template-columns: 14cqw 1fr 5cqw; row-gap: 0; height: 100%; align-content: start; }
  .bridge .row { display: contents; }
  .bridge .lab { font-size: 1cqw; color: var(--ink-2); display: flex; flex-direction: column; justify-content: center; height: 3.45cqw; border-bottom: 1px solid var(--line); }
  .bridge .lab small { font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif; font-size: 0.95cqw; letter-spacing: 0.08em; color: var(--muted); margin-top: 0.15cqw; font-variant-numeric: tabular-nums; }
  .bridge .trk { position: relative; height: 3.45cqw; border-bottom: 1px solid var(--line); }
  .bridge .bar { position: absolute; top: 0.85cqw; height: 2.05cqw; }
  .bridge .bar.base { background: var(--neutral-2); }
  .bridge .bar.up { background: var(--accent-soft); }
  .bridge .bar.down { background: #fff; border: 1.5px solid var(--neutral-2); }
  .bridge .bar.end { background: var(--accent); }
  .bridge .link { position: absolute; top: -0.85cqw; height: 1.7cqw; border-left: 1px dashed var(--neutral-2); }
  .bridge .val { font-size: 1.2cqw; font-weight: 600; letter-spacing: -0.02em; text-align: right; display: flex; align-items: center; justify-content: flex-end; height: 3.45cqw; border-bottom: 1px solid var(--line); }
  .bridge .val.neg { color: #2A3448; font-weight: 600; }
  .bridge .val.acc { color: var(--accent); }
  .bridge .axis { grid-column: 2; position: relative; height: 1.6cqw; }
  .bridge .axis span { white-space: nowrap; position: absolute; top: 0.4cqw; transform: translateX(-50%); font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif; font-size: 0.95cqw; color: var(--muted); font-variant-numeric: tabular-nums; }
  .bridge .grp { position: absolute; left: -10.6cqw; width: 0.25cqw; background: var(--s3); }
  .margin-pair { display: flex; align-items: flex-end; gap: 1.4cqw; margin-top: 1.4cqw; }
  .margin-pair div { font-size: 2.6cqw; font-weight: 200; letter-spacing: -0.04em; line-height: 1; }
  .margin-pair div small { display: block; font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif; font-size: 0.95cqw; letter-spacing: 0.08em; color: var(--muted); margin-bottom: 0.4cqw; font-weight: 400; font-variant-numeric: tabular-nums; }
  .margin-pair .arrow { font-size: 1.4cqw; color: var(--neutral-2); padding-bottom: 0.4cqw; }

  /* 05 bubble matrix */
  .seg-table { width: 100%; border-collapse: collapse; font-size: 1cqw; }
  .seg-table th { font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif; font-weight: 500; font-size: 0.95cqw; letter-spacing: 0.08em; color: var(--muted); text-align: right; padding: 0 0 0.6cqw; border-bottom: 1.5px solid var(--ink); font-variant-numeric: tabular-nums; }
  .seg-table th:first-child, .seg-table td:first-child { text-align: left; }
  .seg-table td { padding: 0.7cqw 0; border-bottom: 1px solid var(--line); text-align: right; font-variant-numeric: tabular-nums; }
  .seg-table tr.hl td { color: var(--accent); font-weight: 600; }
  .seg-table tr.tot td { font-weight: 600; border-bottom: none; border-top: 1.5px solid var(--ink); }

  /* 06 scorecard with quarter arcs */
  .score { width: 100%; border-collapse: collapse; }
  .score th { font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif; font-weight: 500; font-size: 0.95cqw; letter-spacing: 0.08em; color: var(--muted); text-align: right; padding: 0 1cqw 0.7cqw; border-bottom: 1.5px solid var(--ink); white-space: nowrap; font-variant-numeric: tabular-nums; }
  .score th:first-child, .score td:first-child { text-align: left; padding-left: 0; }
  .score td { padding: 1.35cqw 1cqw; border-bottom: 1px solid var(--line); text-align: right; font-size: 1.02cqw; font-variant-numeric: tabular-nums; vertical-align: middle; }
  .score td.k { font-size: 1.02cqw; color: var(--ink); }
  .score td.k small { display: block; font-size: 0.95cqw; color: var(--muted); margin-top: 0.15cqw; }
  .score td.now { background: var(--s1); font-weight: 600; font-size: 1.3cqw; letter-spacing: -0.02em; }
  .score td.pct { font-size: 1.3cqw; font-weight: 300; letter-spacing: -0.02em; }
  .score td.gap { font-size: 1.1cqw; font-weight: 600; color: var(--ink-2); }
  .score td.state { font-size: 1.1cqw; font-weight: 600; text-align: left; width: 8cqw; white-space: nowrap; }
  .score td.state.up { color: var(--ink); }
  .score td.state.near { color: var(--ink-2); }
  .score td.state.down { color: var(--muted); }
  .score tr.hl td.now, .score tr.hl td.pct, .score tr.hl td.gap, .score tr.hl td.state { color: var(--accent); }
  /* 달성률 막대: 축 80%~120%. 막대 폭 = (달성률 − 80) ÷ 40 × 100%, 100% 기준선은 50% 지점 */
  .score td.ach { width: 15cqw; padding-left: 0; }
  .score th.ach-h { text-align: center; padding-left: 0; }
  .score .ab { position: relative; display: block; height: 1.1cqw; background: var(--s2); }
  .score .ab i { position: absolute; left: 0; top: 0; bottom: 0; background: var(--neutral-2); }
  .score .ab.up i { background: var(--ink-2); }
  .score tr.hl .ab i { background: var(--accent); }
  .score .ab::after { content: ''; position: absolute; left: 50%; top: -0.35cqw; bottom: -0.35cqw; width: 2px; background: var(--ink); }

  /* 07 slope */
  /* 08 risk grid */
  /* 심각도 = 영향 점수 × 가능성 점수(각 1~3). 칸 색은 심각도 단계로 칠한다: 1~2 sv1, 3~4 sv2, 6 sv3, 9 sv4 */
  .risk { display: grid; grid-template-columns: 6.4cqw repeat(3, 1fr); grid-template-rows: minmax(0, 1fr) minmax(0, 1fr) minmax(0, 0.55fr) 2.6cqw; gap: 0.35cqw; height: 100%; }
  .risk .ylab { font-size: 1cqw; font-weight: 600; color: var(--ink-2); display: flex; align-items: center; justify-content: flex-end; text-align: right; padding-right: 0.9cqw; line-height: 1.35; }
  .risk .cell { position: relative; padding: 0.7cqw 0.8cqw 1.8cqw; display: flex; flex-direction: column; align-items: flex-start; gap: 0.3cqw; }
  .risk .sv1 { background: var(--s1); }
  .risk .sv2 { background: var(--s2); }
  .risk .sv3 { background: #D6D5F6; }
  .risk .sv4 { background: #B9B8F2; }
  .risk .cell .lv { position: absolute; right: 0.8cqw; bottom: 0.6cqw; font-size: 1cqw; font-weight: 600; color: var(--ink-2); }
  .risk .sv1 .lv, .risk .sv2 .lv { color: var(--muted); font-weight: 500; }
  .risk .xlab { font-size: 1cqw; font-weight: 600; color: var(--ink-2); display: flex; align-items: center; justify-content: center; }
  .chip { display: block; align-self: stretch; background: #fff; padding: 0.6cqw 0.9cqw; font-size: 1.3cqw; font-weight: 600; color: var(--ink); line-height: 1.3; }
  .chip i { font-style: normal; font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif; font-size: 1cqw; margin-right: 0.5cqw; font-weight: 600; color: var(--ink-2); font-variant-numeric: tabular-nums; }
  .chip em { display: block; font-style: normal; font-size: 1.1cqw; font-weight: 600; margin-top: 0.15cqw; color: var(--ink-2); }
  .chip.hot { background: var(--accent); color: #fff; }
  .chip.hot i, .chip.hot em { color: #fff; }
  .issues { list-style: none; border-top: 1.5px solid var(--ink); }
  .issues li { display: grid; grid-template-columns: 2.8cqw 1fr; padding: 0.95cqw 0; border-bottom: 1px solid var(--line); }
  .issues li > i { font-style: normal; font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif; font-size: 0.95cqw; font-weight: 600; color: var(--muted); padding-top: 0.1cqw; font-variant-numeric: tabular-nums; }
  .issues li.hot > i, .issues li.hot .t { color: var(--accent); }
  .issues .t { font-size: 1.08cqw; font-weight: 600; }
  .issues .r { font-size: 1cqw; color: var(--ink-2); line-height: 1.5; margin-top: 0.25cqw; }
  .issues .o { font-size: 0.95cqw; color: var(--muted); margin-top: 0.25cqw; }

  /* 09 13-week plan */
  .plan { position: relative; height: 100%; display: flex; flex-direction: column; }
  .plan .prow { flex: 1; }
  .weeks { display: grid; grid-template-columns: 15cqw repeat(13, 1fr) 11cqw; align-items: end; border-bottom: 1.5px solid var(--ink); padding-bottom: 0.5cqw; }
  .weeks .m { font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif; font-size: 0.95cqw; letter-spacing: 0.08em; color: var(--muted); font-variant-numeric: tabular-nums; }
  .weeks .m.mon { color: var(--ink); font-weight: 600; }
  .prow { display: grid; grid-template-columns: 15cqw 1fr 11cqw; border-bottom: 1px solid var(--line); min-height: 10.2cqw; }
  .prow .pl { padding: 1.2cqw 1cqw 1cqw 0; }
  .prow .pl .n { font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif; font-size: 0.95cqw; letter-spacing: 0.08em; color: var(--muted); font-variant-numeric: tabular-nums; }
  .prow .pl .t { font-size: 1.12cqw; font-weight: 600; margin-top: 0.3cqw; }
  .prow .pl .o { font-size: 0.95cqw; color: var(--muted); margin-top: 0.3cqw; }
  .prow.hl .pl .n, .prow.hl .pl .t { color: var(--accent); }
  .lane { position: relative; background-image: repeating-linear-gradient(90deg, transparent 0, transparent calc(100% / 13 - 1px), var(--line) calc(100% / 13 - 1px), var(--line) calc(100% / 13)); }
  .task { position: absolute; height: 2.4cqw; background: var(--s3); font-size: 1cqw; font-weight: 500; line-height: 2.4cqw; padding: 0 0.6cqw; white-space: nowrap; color: var(--ink); }
  .task { z-index: 3; }
  .task.hl { background: var(--accent); color: #fff; }
  .task.soft { background: var(--accent-soft); }
  .ms { position: absolute; width: 0; height: 2.6cqw; border-left: 2px solid var(--ink); }
  .ms span { position: absolute; left: 0.5cqw; top: 0.1cqw; font-size: 1cqw; white-space: nowrap; color: var(--ink-2); }
  .ms.acc { border-color: var(--accent); }
  .ms.acc span { color: var(--accent); font-weight: 600; }
  .prow .fx { padding: 1.2cqw 0 1cqw 1.2cqw; text-align: right; }
  .prow .fx b { display: block; font-size: 1.7cqw; font-weight: 300; letter-spacing: -0.03em; }
  .prow .fx small { display: block; font-size: 0.95cqw; line-height: 1.45; margin-top: 0.3cqw; color: var(--muted); }
  .prow.hl .fx b { color: var(--accent); }
  .today { position: absolute; top: 2.2cqw; bottom: 0; left: calc(15cqw + (100% - 26cqw) * 0.154); width: 0; border-left: 1.5px dashed var(--accent); pointer-events: none; z-index: 2; }
  .today span { position: absolute; bottom: 0.5cqw; left: 0.5cqw; font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif; font-size: 0.95cqw; background: #fff; padding: 0 0.3cqw; letter-spacing: 0.08em; color: var(--accent); white-space: nowrap; font-variant-numeric: tabular-nums; }

  /* 10 closing */
  .close-title { position: absolute; left: 4.6cqw; width: 50cqw; top: 8.4cqw; font-size: 3.2cqw; font-weight: 600; letter-spacing: -0.03em; line-height: 1.16; }
  .close-sub { position: absolute; left: 4.6cqw; width: 48cqw; top: 17.4cqw; font-size: 1.1cqw; color: var(--ink-2); line-height: 1.6; }
  .steps { position: absolute; left: 4.6cqw; width: 50cqw; top: 22.4cqw; list-style: none; border-top: 1.5px solid var(--ink); }
  .steps li { display: grid; grid-template-columns: 4.2cqw 1fr 11cqw; align-items: baseline; padding: 1.05cqw 0; border-bottom: 1px solid var(--line); }
  .steps .n { font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif; font-size: 0.95cqw; font-weight: 600; color: var(--accent); letter-spacing: 0.08em; font-variant-numeric: tabular-nums; }
  .steps .t { font-size: 1.12cqw; font-weight: 600; }
  .steps .t small { display: block; font-size: 0.95cqw; font-weight: 400; color: var(--muted); margin-top: 0.3cqw; }
  .steps .w { font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif; font-size: 0.95cqw; letter-spacing: 0.04em; color: var(--ink-2); text-align: right; font-variant-numeric: tabular-nums; }
  .ask { position: absolute; left: 4.6cqw; width: 50cqw; bottom: 4.2cqw; background: var(--s1); padding: 1.1cqw 1.4cqw; display: grid; grid-template-columns: 9cqw 1fr; align-items: center; }
  .ask .label { color: var(--accent); }
  .ask p { font-size: 1cqw; line-height: 1.5; }
  .close-arc { position: absolute; right: 4.6cqw; top: 8.4cqw; width: 34cqw; height: 34cqw; }
  .close-arc svg { width: 100%; height: 100%; }


  @media print {
    html, body { background: #fff; overflow: visible; }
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
<section class="slide cover active" data-title="표지" data-hd-skip>
  <div class="cover-brand">
    <svg class="mark" viewBox="0 0 40 40" aria-hidden="true"><path d="M6 6 A28 28 0 0 1 34 34" fill="none" stroke="#DDE3EC" stroke-width="5"/><path d="M6 6 A28 28 0 0 1 30.2 20" fill="none" stroke="#4A47D9" stroke-width="5"/><line x1="27" y1="21.8" x2="33.4" y2="18.2" stroke="#0E1A2E" stroke-width="2"/></svg>
    <span class="name">해람식품</span>
    <span class="lock">AI ROASTING</span>
  </div>
  <div class="cover-date">2026.10.14 · 경영진 내부 보고</div>
  <div class="cover-eyebrow kicker">Q3 2026<span class="sep">/</span>Quarterly Business Review</div>
  <h1 class="cover-title">2026년 3분기<br>사업 리뷰</h1>
  <p class="cover-sub">매출은 목표를 34억 원 초과했으나 영업이익률은 목표에 1.0%p 미달함.</p>
  <div class="cover-facts">
    <div><span class="label">3분기 매출</span><b>1,284<small>억 원</small></b></div>
    <div><span class="label">영업이익률</span><b>7.5<small>% (목표 8.5%)</small></b></div>
    <div><span class="label">연간 목표 진척</span><b>74.7<small>%</small></b></div>
  </div>
  <div class="cover-arc">
    <svg class="coverarc" viewBox="0 0 440 440" aria-label="2026년 분기 진행: 3분기까지 완료"></svg>
  </div>
</section>

<!-- 02 요약 -->
<section class="slide" data-title="한눈에">
  <div class="chrome"><div class="kicker">00<span class="sep">/</span>At a glance</div><div class="meta"><span>AI ROASTING · 해람식품 Q3 2026 QBR</span></div></div>
  <header class="hd">
    <h2 class="title" data-hd="title">3분기 매출은 1,284억 원으로 목표를 2.7% 초과함</h2>
    <p class="sub" data-hd="sub">3분기 연결 매출과 핵심 지표 4개(억 원, %, 2026년 3분기)</p>
  </header>
  <div class="stage" data-hd="body">
    <div class="split s84">
      <div class="s2-left">
        <div class="s2-big num-xl">1,284<span class="unit">억 원</span></div>
        <p class="s2-cap">2026년 3분기 연결 매출 · 전년 동기 1,142억 원 대비 <b>+12.4%</b> · 분기 목표 1,250억 원 대비 +34억 원</p>
        <nav class="route" aria-label="아젠다">
          <a href="#" data-go="2"><span></span>매출 추이</a>
          <a href="#" data-go="3"><span></span>이익 브리지</a>
          <a href="#" data-go="4"><span></span>부문 성과</a>
          <a href="#" data-go="5"><span></span>KPI 점검</a>
          <a href="#" data-go="6"><span></span>고객 지표</a>
          <a href="#" data-go="7"><span></span>주요 이슈</a>
          <a href="#" data-go="8"><span></span>4분기 과제</a>
        </nav>
      </div>
      <ul class="ledger">
        <li><span class="k">영업이익</span><span class="d">+7.9% YoY</span><span class="v">96<small>억 원</small></span></li>
        <li><span class="k">영업이익률</span><span class="d acc">목표 대비 -1.0%p</span><span class="v acc">7.5<small>%</small></span></li>
        <li><span class="k">해외 매출</span><span class="d">+27.5% YoY</span><span class="v">218<small>억 원</small></span></li>
        <li><span class="k">자사몰 90일 재구매율</span><span class="d">+6%p QoQ</span><span class="v">41<small>%</small></span></li>
      </ul>
    </div>
  </div>
  <div class="foot"><span><b>주:</b> 연결 기준, 억 원 단위 반올림. <b>출처:</b> 해람식품 재무기획팀 분기 마감 자료(가상), 2026.10</span></div>
</section>

<!-- 03 매출 추이 -->
<section class="slide" data-title="매출 추이">
  <div class="chrome"><div class="kicker">01<span class="sep">/</span>Revenue</div><div class="meta"><span>AI ROASTING · 해람식품 Q3 2026 QBR</span></div></div>
  <header class="hd">
    <h2 class="title" data-hd="title">매출은 5개 분기 연속 목표를 초과 달성함</h2>
    <p class="sub" data-hd="sub">분기별 매출 실적과 목표, 부문별 목표 대비 차이(억 원, 최근 8개 분기)</p>
  </header>
  <div class="stage" data-hd="body">
    <div class="split s84">
      <!-- 막대 차트 스케일: i = 0..7 (Q4·24부터), 막대 x = 64 + i × 112.5 (폭 64), 라벨 중심 x = 96 + i × 112.5
           막대 높이 = 매출(억 원) × 0.242857, 막대 y = 380 − 높이. 목표 눈금 y = 380 − 목표 × 0.242857, x1 = 막대 x − 10, x2 = 막대 x + 74
           값 라벨 y = 막대 y − 12. 아래 "목표 대비" 줄은 실적 − 목표(억 원). -->
      <svg class="chart" viewBox="0 0 960 460" preserveAspectRatio="xMidYMid meet" aria-label="분기 매출과 목표">
        <g stroke="#E2E7EE" stroke-width="1"><line x1="20" y1="380" x2="950" y2="380" stroke="#0E1A2E" stroke-width="1.5"/></g>
        <g font-size="16" fill="#56627A" class="mono">
          <text x="20" y="22">단위: 억 원</text>
        </g>
        <g>
          <rect x="64" y="132.8" width="64" height="247.2" fill="#BCC6D3"/>
          <rect x="176.5" y="126.0" width="64" height="254.0" fill="#BCC6D3"/>
          <rect x="289" y="117.2" width="64" height="262.8" fill="#BCC6D3"/>
          <rect x="401.5" y="102.7" width="64" height="277.3" fill="#8D8BE8"/>
          <rect x="514" y="95.6" width="64" height="284.4" fill="#8D8BE8"/>
          <rect x="626.5" y="87.4" width="64" height="292.6" fill="#8D8BE8"/>
          <rect x="739" y="79.8" width="64" height="300.2" fill="#8D8BE8"/>
          <rect x="851.5" y="68.2" width="64" height="311.8" fill="#4A47D9"/>
        </g>
        <!-- target notches -->
        <g stroke="#0E1A2E" stroke-width="2.5">
          <line x1="54" y1="127.4" x2="138" y2="127.4"/>
          <line x1="166.5" y1="122.6" x2="250.5" y2="122.6"/>
          <line x1="279" y1="115.3" x2="363" y2="115.3"/>
          <line x1="391.5" y1="108" x2="475.5" y2="108"/>
          <line x1="504" y1="100.7" x2="588" y2="100.7"/>
          <line x1="616.5" y1="93.4" x2="700.5" y2="93.4"/>
          <line x1="729" y1="84.9" x2="813" y2="84.9"/>
          <line x1="841.5" y1="76.4" x2="925.5" y2="76.4"/>
        </g>
        <g font-size="16" font-weight="600" fill="#0E1A2E" text-anchor="middle">
          <text x="96" y="114">1,018</text>
          <text x="208.5" y="109">1,046</text>
          <text x="321" y="101">1,082</text>
          <text x="433.5" y="92">1,142</text>
          <text x="546" y="85">1,171</text>
          <text x="658.5" y="77">1,205</text>
          <text x="771" y="69">1,236</text>
          <text x="883.5" y="56" fill="#4A47D9" font-size="17">1,284</text>
        </g>
        <g class="mono" font-size="16" fill="#56627A" text-anchor="middle">
          <text x="96" y="404">Q4·24</text><text x="208.5" y="404">Q1·25</text><text x="321" y="404">Q2·25</text><text x="433.5" y="404">Q3·25</text>
          <text x="546" y="404">Q4·25</text><text x="658.5" y="404">Q1·26</text><text x="771" y="404">Q2·26</text><text x="883.5" y="404" fill="#0E1A2E" font-weight="600">Q3·26</text>
        </g>
        <g font-size="16" text-anchor="middle" fill="#56627A">
          <text x="20" y="444" text-anchor="start" font-size="16">목표 대비</text>
          <text x="96" y="444">-22</text><text x="208.5" y="444">-14</text><text x="321" y="444">-8</text>
          <text x="433.5" y="444" fill="#0E1A2E">+22</text><text x="546" y="444" fill="#0E1A2E">+21</text><text x="658.5" y="444" fill="#0E1A2E">+25</text><text x="771" y="444" fill="#0E1A2E">+21</text>
          <text x="883.5" y="444" fill="#4A47D9" font-weight="700">+34</text>
        </g>
        <line x1="20" y1="422" x2="950" y2="422" stroke="#E2E7EE"/>
      </svg>
      <div class="side">
        <span class="label">Q3 2026 목표 대비</span>
        <div class="call-num" style="margin-top:0.8cqw">+34<small>억 원</small></div>
        <p class="call-text">분기 목표 1,250억 원 대비 102.7%를 달성함. 초과 폭은 8개 분기 중 최대이고, 34억 원 중 30억 원이 간편식과 해외에서 나옴.</p>
        <table class="seg-table" style="margin-top:1.4cqw">
          <thead><tr><th>부문</th><th>목표</th><th>실적</th><th>차이</th></tr></thead>
          <tbody>
            <tr class="hl"><td>간편식</td><td>492</td><td>512</td><td>+20</td></tr>
            <tr class="hl"><td>해외</td><td>208</td><td>218</td><td>+10</td></tr>
            <tr><td>소스·양념</td><td>224</td><td>236</td><td>+12</td></tr>
            <tr><td>음료</td><td>326</td><td>318</td><td>-8</td></tr>
            <tr class="tot"><td>전사</td><td>1,250</td><td>1,284</td><td>+34</td></tr>
          </tbody>
        </table>
        <p class="call-text" style="margin-top:1.2cqw">1~3분기 누적 매출 3,725억 원으로 누적 목표 3,645억 원도 초과함.</p>
      </div>
    </div>
  </div>
  <div class="foot"><span><b>주:</b> 막대 = 분기 실적, 검은 눈금 = 분기 목표, 부문표 단위 억 원. <b>출처:</b> 해람식품 재무기획팀 분기 실적 집계(가상), 2026.10</span></div>
</section>

<!-- 04 이익 브리지 -->
<section class="slide" data-title="이익 브리지">
  <div class="chrome"><div class="kicker">02<span class="sep">/</span>Profit bridge</div><div class="meta"><span>AI ROASTING · 해람식품 Q3 2026 QBR</span></div></div>
  <header class="hd">
    <h2 class="title" data-hd="title">영업이익 7억 원 증가에도 이익률은 0.3%p 하락함</h2>
    <p class="sub" data-hd="sub">3분기 영업이익 증감 요인 분해(억 원, 전년 동기 89억 원 기준)</p>
  </header>
  <div class="stage" data-hd="body">
    <div class="split s84">
      <!-- 브리지 스케일: 100% = 125억 원, 즉 % = 억 원 × 0.8.
           증가 막대 left = 직전 누계 × 0.8, width = 값 × 0.8. 감소 막대 left = (직전 누계 − 값) × 0.8, width = 값 × 0.8.
           .link left = 직전 막대 끝 누계 × 0.8. 누계 89, 93, 108, 111, 121, 107, 101, 96. 마지막 누계가 END 값과 같아야 한다. -->
      <div class="bridge">
        <div class="row"><div class="lab">Q3 2025 영업이익<small>BASE</small></div><div class="trk"><div class="bar base" style="left:0;width:71.2%"></div></div><div class="val">89</div></div>
        <div class="row"><div class="lab">판가 효과<small>PRICE · 간편식 7월 인상</small></div><div class="trk"><div class="link" style="left:71.2%"></div><div class="bar up" style="left:71.2%;width:3.2%"></div></div><div class="val">+4</div></div>
        <div class="row"><div class="lab">물량 효과<small>VOLUME · 판매량 증가</small></div><div class="trk"><div class="link" style="left:74.4%"></div><div class="bar up" style="left:74.4%;width:12%"></div></div><div class="val">+15</div></div>
        <div class="row"><div class="lab">제품 믹스<small>MIX · 간편식 비중 확대</small></div><div class="trk"><div class="link" style="left:86.4%"></div><div class="bar up" style="left:86.4%;width:2.4%"></div></div><div class="val">+3</div></div>
        <div class="row"><div class="lab">생산성 개선<small>1공장 자동화</small></div><div class="trk"><div class="link" style="left:88.8%"></div><div class="bar up" style="left:88.8%;width:8%"></div></div><div class="val">+10</div></div>
        <div class="row"><div class="lab">원재료 단가<small>밀가루·원당</small></div><div class="trk"><div class="link" style="left:96.8%"></div><div class="bar down" style="left:85.6%;width:11.2%"></div></div><div class="val neg">-14</div></div>
        <div class="row"><div class="lab">물류비<small>운임 인상</small></div><div class="trk"><div class="link" style="left:85.6%"></div><div class="bar down" style="left:80.8%;width:4.8%"></div></div><div class="val neg">-6</div></div>
        <div class="row"><div class="lab">판촉비<small>편의점 채널</small></div><div class="trk"><div class="link" style="left:80.8%"></div><div class="bar down" style="left:76.8%;width:4%"></div></div><div class="val neg">-5</div></div>
        <div class="row"><div class="lab"><span class="acc" style="font-weight:600">Q3 2026 영업이익</span><small>END</small></div><div class="trk"><div class="link" style="left:76.8%"></div><div class="bar end" style="left:0;width:76.8%"></div></div><div class="val acc">96</div></div>
        <div class="axis"><span style="left:0">0</span><span style="left:20%">25</span><span style="left:40%">50</span><span style="left:60%">75</span><span style="left:80%">100</span><span style="left:95%">억 원</span></div>
      </div>
      <div class="side">
        <span class="label">영업이익률 변화</span>
        <div class="margin-pair">
          <div><small>Q3·25</small>7.8%</div>
          <span class="arrow">→</span>
          <div class="acc"><small>Q3·26</small>7.5%</div>
        </div>
        <p class="call-text">영업이익 증가율 7.9%가 매출 증가율 12.4%보다 낮음. 가장 큰 감소 요인은 원재료 단가(-14억 원)임.</p>
        <ul class="ledger" style="margin-top:2cqw">
          <li><span class="k">증가 요인 합계</span><span class="d">판가, 물량, 믹스, 생산성</span><span class="v">+32<small>억 원</small></span></li>
          <li><span class="k">감소 요인 합계</span><span class="d">원재료, 물류, 판촉</span><span class="v">-25<small>억 원</small></span></li>
        </ul>
      </div>
    </div>
  </div>
  <div class="foot"><span><b>주:</b> 89 + 4 + 15 + 3 + 10 - 14 - 6 - 5 = 96. 판가 = 가격 변동 × 당기 물량, 믹스 = 제품 구성 변화분. <b>출처:</b> 해람식품 재무기획팀 손익 분해(가상), 2026.10</span></div>
</section>

<!-- 05 부문 성과 -->
<section class="slide" data-title="부문 성과">
  <div class="chrome"><div class="kicker">03<span class="sep">/</span>Segments</div><div class="meta"><span>AI ROASTING · 해람식품 Q3 2026 QBR</span></div></div>
  <header class="hd">
    <h2 class="title" data-hd="title">성장률과 이익률이 모두 전사 평균을 넘은 부문은 간편식뿐임</h2>
    <p class="sub" data-hd="sub">부문별 매출 성장률과 영업이익률(%, 원 크기 = 3분기 매출)</p>
  </header>
  <div class="stage" data-hd="body">
    <div class="split s75">
      <!-- 버블 스케일: cx = 164.3 + 성장률(%) × 18.86 (−5%가 x=70, 30%가 x=730), cy = 380 − 이익률(%) × 29.17 (0%가 y=380, 12%가 y=30)
           r = √매출(억 원) × 2.2. 전사 기준선: x = 164.3 + 12.4 × 18.86, y = 380 − 7.5 × 29.17. -->
      <svg class="chart" viewBox="0 0 760 450" preserveAspectRatio="xMidYMid meet" aria-label="부문별 성장률과 이익률">
        <rect x="398" y="30" width="332" height="131" fill="#F5F7FA"/>
        <g stroke="#E2E7EE"><line x1="70" y1="30" x2="730" y2="30"/><line x1="70" y1="117.5" x2="730" y2="117.5"/><line x1="70" y1="205" x2="730" y2="205"/><line x1="70" y1="292.5" x2="730" y2="292.5"/></g>
        <line x1="70" y1="380" x2="730" y2="380" stroke="#0E1A2E" stroke-width="1.5"/>
        <line x1="70" y1="30" x2="70" y2="380" stroke="#0E1A2E" stroke-width="1.5"/>
        <g stroke="#8E9AAD" stroke-dasharray="4 5" stroke-width="1.2"><line x1="398" y1="30" x2="398" y2="380"/><line x1="70" y1="161" x2="730" y2="161"/></g>
        <g class="mono" font-size="15" fill="#56627A">
          <text x="404" y="50">전사 12.4%</text>
          <text x="76" y="155">전사 7.5%</text>
          <text x="722" y="150" text-anchor="end">고성장 · 고수익</text>
        </g>
        <g class="mono" font-size="15" fill="#56627A" text-anchor="middle">
          <text x="70" y="402">-5</text><text x="164.3" y="402">0</text><text x="258.6" y="402">5</text><text x="352.9" y="402">10</text><text x="447.1" y="402">15</text><text x="541.4" y="402">20</text><text x="635.7" y="402">25</text><text x="718" y="402">30</text>
          <text x="400" y="436">매출 성장률 (YoY, %)</text>
        </g>
        <g class="mono" font-size="15" fill="#56627A" text-anchor="end">
          <text x="60" y="384">0</text><text x="60" y="296.5">3</text><text x="60" y="209">6</text><text x="60" y="121.5">9</text><text x="60" y="34">12</text>
        </g>
        <text class="mono" font-size="15" fill="#56627A" transform="translate(22 205) rotate(-90)" text-anchor="middle">영업이익률 (%)</text>
        <!-- bubbles: r = sqrt(rev)*2.2 -->
        <circle cx="203.9" cy="251.7" r="39.2" fill="#BCC6D3" fill-opacity="0.75"/>
        <circle cx="239.7" cy="117.5" r="33.8" fill="#BCC6D3" fill-opacity="0.75"/>
        <circle cx="682.9" cy="207.9" r="32.5" fill="#BCC6D3" fill-opacity="0.75"/>
        <circle cx="507.5" cy="105.8" r="49.8" fill="#4A47D9" fill-opacity="0.92"/>
        <g font-size="15.5" font-weight="600" text-anchor="middle">
          <text x="203.9" y="256.5" fill="#0E1A2E">음료</text>
          <text x="239.7" y="122.3" fill="#0E1A2E">소스·양념</text>
          <text x="682.9" y="212.7" fill="#0E1A2E">해외</text>
          <text x="507.5" y="103" fill="#fff">간편식</text>
          <text x="507.5" y="122" fill="#fff" font-size="15" font-weight="400">512억 원</text>
        </g>
      </svg>
      <div class="side">
        <span class="label">부문별 3분기 실적</span>
        <table class="seg-table" style="margin-top:1cqw">
          <thead><tr><th>부문</th><th>매출(억 원)</th><th>YoY</th><th>이익률</th></tr></thead>
          <tbody>
            <tr class="hl"><td>간편식</td><td>512</td><td>+18.2%</td><td>9.4%</td></tr>
            <tr><td>음료</td><td>318</td><td>+2.1%</td><td>4.4%</td></tr>
            <tr><td>소스·양념</td><td>236</td><td>+4.0%</td><td>9.0%</td></tr>
            <tr><td>해외</td><td>218</td><td>+27.5%</td><td>5.9%</td></tr>
            <tr class="tot"><td>전사</td><td>1,284</td><td>+12.4%</td><td>7.5%</td></tr>
          </tbody>
        </table>
        <p class="call-text" style="margin-top:1.6cqw">간편식 한 부문이 전사 영업이익 96억 원 중 48억 원을 차지함.</p>
      </div>
    </div>
  </div>
  <div class="foot"><span><b>주:</b> 원 크기 = 3분기 매출. 부문 이익률은 공통비 배부 후 기준. <b>출처:</b> 해람식품 사업부별 손익(가상), 2026.10</span></div>
</section>

<!-- 06 KPI 점검 -->
<section class="slide" data-title="KPI 점검">
  <div class="chrome"><div class="kicker">04<span class="sep">/</span>KPI vs target</div><div class="meta"><span>AI ROASTING · 해람식품 Q3 2026 QBR</span></div></div>
  <header class="hd">
    <h2 class="title" data-hd="title">KPI 6개 중 이익률이 목표에 가장 크게 미달함</h2>
    <p class="sub" data-hd="sub">KPI 6개의 목표 대비 달성률과 판정(2026년 3분기)</p>
  </header>
  <div class="stage" data-hd="body">
    <!-- 달성률 막대 스케일: 폭(%) = (달성률 − 80) ÷ 40 × 100, 80% 미만은 0, 120% 초과는 100. 검은 세로선 = 100% -->
    <table class="score">
      <thead><tr><th>KPI</th><th>Q2·26 실적</th><th>Q3·26 목표</th><th>Q3·26 실적</th><th>달성률</th><th class="ach-h">80% · 100% · 120%</th><th>목표 대비</th><th>판정</th></tr></thead>
      <tbody>
        <tr><td class="k">매출<small>연결 기준, 억 원</small></td><td>1,236</td><td>1,250</td><td class="now">1,284</td><td class="pct">102.7%</td><td class="ach"><span class="ab up"><i style="width:56.75%"></i></span></td><td class="gap">+34억 원</td><td class="state up">▲ 초과</td></tr>
        <tr><td class="k">신제품 매출 비중<small>출시 12개월 이내 제품</small></td><td>12.8%</td><td>12.0%</td><td class="now">14.0%</td><td class="pct">116.7%</td><td class="ach"><span class="ab up"><i style="width:91.75%"></i></span></td><td class="gap">+2.0%p</td><td class="state up">▲ 초과</td></tr>
        <tr><td class="k">해외 매출 비중<small>매출 대비</small></td><td>16.1%</td><td>16.0%</td><td class="now">17.0%</td><td class="pct">106.3%</td><td class="ach"><span class="ab up"><i style="width:65.75%"></i></span></td><td class="gap">+1.0%p</td><td class="state up">▲ 초과</td></tr>
        <tr><td class="k">납기 준수율<small>B2B 주문 기준</small></td><td>97.6%</td><td>98.0%</td><td class="now">97.2%</td><td class="pct">99.2%</td><td class="ach"><span class="ab"><i style="width:48%"></i></span></td><td class="gap">-0.8%p</td><td class="state near">● 근접</td></tr>
        <tr><td class="k">재고 회전일수<small>낮을수록 좋음, 일</small></td><td>39</td><td>38</td><td class="now">41</td><td class="pct">92.7%</td><td class="ach"><span class="ab"><i style="width:31.75%"></i></span></td><td class="gap">+3일</td><td class="state down">▼ 미달</td></tr>
        <tr class="hl"><td class="k">영업이익률<small>연결 기준</small></td><td>7.9%</td><td>8.5%</td><td class="now">7.5%</td><td class="pct">88.2%</td><td class="ach"><span class="ab"><i style="width:20.5%"></i></span></td><td class="gap">-1.0%p</td><td class="state down">▼ 미달</td></tr>
      </tbody>
    </table>
  </div>
  <div class="foot"><span><b>주:</b> 재고 회전일수 달성률 = 목표 ÷ 실적. 판정 기준: 100% 이상 초과, 98~100% 근접, 98% 미만 미달. <b>출처:</b> 해람식품 경영기획팀 KPI 대시보드(가상), 2026.10</span></div>
</section>

<!-- 07 고객 지표 -->
<section class="slide" data-title="고객 지표">
  <div class="chrome"><div class="kicker">05<span class="sep">/</span>Customers</div><div class="meta"><span>AI ROASTING · 해람식품 Q3 2026 QBR</span></div></div>
  <header class="hd">
    <h2 class="title" data-hd="title">자사몰 재구매율은 한 분기 만에 6%p 상승해 41%를 기록함</h2>
    <p class="sub" data-hd="sub">채널별 90일 재구매율 변화와 고객 지표(%, 2026년 2분기와 3분기)</p>
  </header>
  <div class="stage" data-hd="body">
    <div class="split s75">
      <svg class="chart" viewBox="0 0 680 440" preserveAspectRatio="xMidYMid meet" aria-label="채널별 90일 재구매율 변화">
        <g class="mono" font-size="15" fill="#56627A" text-anchor="middle">
          <text x="180" y="30">Q2·26</text><text x="500" y="30" fill="#0E1A2E" font-weight="600">Q3·26</text>
        </g>
        <line x1="180" y1="44" x2="180" y2="400" stroke="#E2E7EE"/>
        <line x1="500" y1="44" x2="500" y2="400" stroke="#0E1A2E" stroke-width="1.5"/>
        <!-- 기울기 차트 스케일: y = 380 − (재구매율(%) − 10) × 9.714 (10%가 y=380, 41%가 y=78.9). 왼쪽 점 x = 180(Q2·26), 오른쪽 점 x = 500(Q3·26)
             라벨 y = 점 y + 5. 강조 채널(자사몰)만 #4A47D9, 나머지 #BCC6D3 -->
        <g stroke-width="2" fill="none">
          <line x1="180" y1="302.3" x2="500" y2="312.0" stroke="#BCC6D3"/>
          <line x1="180" y1="263.4" x2="500" y2="273.1" stroke="#BCC6D3"/>
          <line x1="180" y1="195.4" x2="500" y2="185.7" stroke="#BCC6D3"/>
          <line x1="180" y1="137.1" x2="500" y2="78.9" stroke="#4A47D9" stroke-width="3.5"/>
        </g>
        <g>
          <circle cx="180" cy="302.3" r="5" fill="#BCC6D3"/><circle cx="500" cy="312.0" r="5" fill="#BCC6D3"/>
          <circle cx="180" cy="263.4" r="5" fill="#BCC6D3"/><circle cx="500" cy="273.1" r="5" fill="#BCC6D3"/>
          <circle cx="180" cy="195.4" r="5" fill="#BCC6D3"/><circle cx="500" cy="185.7" r="5" fill="#BCC6D3"/>
          <circle cx="180" cy="137.1" r="6" fill="#4A47D9"/><circle cx="500" cy="78.9" r="7" fill="#4A47D9"/>
        </g>
        <g font-size="15" text-anchor="end" fill="#34425A">
          <text x="164" y="307">편의점  18%</text>
          <text x="164" y="268">대형마트  22%</text>
          <text x="164" y="200">오픈마켓  29%</text>
          <text x="164" y="142" fill="#4A47D9" font-weight="600">자사몰  35%</text>
        </g>
        <g font-size="15" fill="#34425A">
          <text x="518" y="317">17%  <tspan fill="#56627A" font-size="15">-1%p</tspan></text>
          <text x="518" y="278">21%  <tspan fill="#56627A" font-size="15">-1%p</tspan></text>
          <text x="518" y="190">30%  <tspan fill="#56627A" font-size="15">+1%p</tspan></text>
          <text x="518" y="86" fill="#4A47D9" font-size="22" font-weight="600">41%  <tspan font-size="15">+6%p</tspan></text>
        </g>
        <text class="mono" x="180" y="430" font-size="15" fill="#56627A" text-anchor="middle">90일 재구매율, %</text>
      </svg>
      <div class="side">
        <span class="label">자사몰 고객 지표</span>
        <ul class="ledger" style="margin-top:1cqw">
          <li><span class="k">활성 회원</span><span class="d">+2.4만 명 QoQ</span><span class="v">18.6<small>만 명</small></span></li>
          <li><span class="k">자사몰 매출</span><span class="d">매출의 9.8%</span><span class="v">126<small>억 원</small></span></li>
          <li><span class="k">고객 추천 지수(NPS)</span><span class="d">+5 QoQ</span><span class="v">42<small>점</small></span></li>
        </ul>
        <p class="call-text" style="margin-top:1.4cqw">나머지 세 채널의 변동 폭은 1%p 이내임. 상승 시점은 7월 간편식 정기배송 시범 운영과 겹침. 대조군이 없어 효과는 4분기 정식 출시 때 비교 집단을 두고 검증함.</p>
      </div>
    </div>
  </div>
  <div class="foot"><span><b>주:</b> 90일 재구매율 = 분기 구매 고객 중 직전 90일 안에 구매 이력이 있는 고객 비율. <b>출처:</b> 해람식품 CRM팀 채널 패널(가상), 2026.10</span></div>
</section>

<!-- 08 주요 이슈 -->
<section class="slide" data-title="주요 이슈">
  <div class="chrome"><div class="kicker">06<span class="sep">/</span>Issues</div><div class="meta"><span>AI ROASTING · 해람식품 Q3 2026 QBR</span></div></div>
  <header class="hd">
    <h2 class="title" data-hd="title">위험 4건 중 원재료 단가 상승의 영향과 가능성이 가장 높음</h2>
    <p class="sub" data-hd="sub">주요 이슈 4건의 이익 영향과 발생 가능성(분기 영업이익 기준)</p>
  </header>
  <div class="stage" data-hd="body">
    <div class="split s75">
      <!-- 위험 행렬: 위험이 없는 낮음 행은 0.55fr로 줄여 칩이 들어간 두 행에 높이를 준다. 행 = 가능성(위에서 높음 3, 중간 2, 낮음 1), 열 = 영향(왼쪽 낮음 1, 중간 2, 높음 3).
           칸 클래스는 심각도(가능성 × 영향)로 정한다: 1~2 sv1 관찰, 3~4 sv2 주의, 6 sv3 경계, 9 sv4 즉시 대응. -->
      <div class="risk">
        <div class="ylab">가능성<br>높음</div>
        <div class="cell sv2"><span class="lv">주의</span></div>
        <div class="cell sv3"><span class="chip"><i>R2</i>편의점 판촉 경쟁<em>이익 -5억 원</em></span><span class="lv">경계</span></div>
        <div class="cell sv4"><span class="chip hot"><i>R1</i>원재료 단가 상승<em>이익 -14억 원</em></span><span class="lv">즉시 대응</span></div>
        <div class="ylab">가능성<br>중간</div>
        <div class="cell sv1"><span class="lv">관찰</span></div>
        <div class="cell sv2"><span class="chip"><i>R3</i>2공장 증설 지연<em>이익 -4억 원</em></span><span class="chip"><i>R4</i>원·달러 환율<em>10원당 -1.2억 원</em></span><span class="lv">주의</span></div>
        <div class="cell sv3"><span class="lv">경계</span></div>
        <div class="ylab">가능성<br>낮음</div>
        <div class="cell sv1"><span class="lv">관찰</span></div>
        <div class="cell sv1"><span class="lv">관찰</span></div>
        <div class="cell sv2"><span class="lv">주의</span></div>
        <div></div>
        <div class="xlab">영향 낮음</div>
        <div class="xlab">영향 중간</div>
        <div class="xlab">영향 높음</div>
      </div>
      <ul class="issues">
        <li class="hot"><i>R1</i><div><div class="t">원재료 단가 상승</div><div class="r">밀가루와 원당 매입가가 전년 대비 9% 상승함. 분기 이익 영향 -14억 원임.</div><div class="o">대응: 장기계약 재협상, 구매본부</div></div></li>
        <li><i>R2</i><div><div class="t">편의점 판촉 경쟁</div><div class="r">경쟁사 1+1 행사 확대로 판촉비가 5억 원 증가함.</div><div class="o">대응: 행사 품목 축소, 영업본부</div></div></li>
        <li><i>R3</i><div><div class="t">2공장 증설 지연</div><div class="r">설비 반입이 6주 지연되어 간편식 공급 42억 원이 부족함. 이익 영향 -4억 원임.</div><div class="o">대응: 시운전 일정 압축, 생산본부</div></div></li>
        <li><i>R4</i><div><div class="t">원·달러 환율</div><div class="r">수입 원료 비중이 31%라 환율 10원 상승마다 이익 -1.2억 원임.</div><div class="o">대응: 선물환 50% 헤지, 재무팀</div></div></li>
      </ul>
    </div>
  </div>
  <div class="foot"><span><b>주:</b> 영향 = 분기 영업이익 기준(높음 10억 원 이상, 중간 3~10억 원), R3 = 매출 42억 원 × 간편식 이익률 9.4%, 가능성 = 4분기 안 발생 확률, 심각도 = 영향 × 가능성(각 1~3점). <b>출처:</b> 해람식품 리스크관리위원회 점검표(가상), 2026.10</span></div>
</section>

<!-- 09 4분기 우선과제 -->
<section class="slide" data-title="4분기 과제">
  <div class="chrome"><div class="kicker">07<span class="sep">/</span>Q4 priorities</div><div class="meta"><span>AI ROASTING · 해람식품 Q3 2026 QBR</span></div></div>
  <header class="hd">
    <h2 class="title" data-hd="title">4분기 세 과제로 매출 38억 원과 이익률 0.5%p를 회복할 계획임</h2>
    <p class="sub" data-hd="sub">4분기 13주 과제별 일정, 이정표, 목표 효과(억 원, %p)</p>
  </header>
  <div class="stage" data-hd="body">
    <div class="plan">
      <div class="today"><span>오늘 10.14</span></div>
      <div class="weeks">
        <span></span>
        <span class="m mon">10월</span><span class="m">W2</span><span class="m">W3</span><span class="m">W4</span>
        <span class="m mon">11월</span><span class="m">W6</span><span class="m">W7</span><span class="m">W8</span><span class="m">W9</span>
        <span class="m mon">12월</span><span class="m">W11</span><span class="m">W12</span><span class="m">W13</span>
        <span class="m" style="text-align:right">목표 효과</span>
      </div>
      <!-- 간트 스케일: 13주 = 100%. 막대 left = (시작 주 − 1) ÷ 13 × 100%, width = 기간(주) ÷ 13 × 100%.
           마일스톤 left = (해당 주 − 1) ÷ 13 × 100%. 줄 위치 top: 1줄 1.2cqw, 2줄 4.3cqw, 마일스톤 7.2cqw (막대 높이 2.4cqw, 글자 1cqw). -->
      <div class="prow hl">
        <div class="pl"><div class="n">P1 · 구매본부</div><div class="t">원가 개선</div><div class="o">원재료 계약과 판가 조정</div></div>
        <div class="lane">
          <div class="task hl" style="left:7.7%;width:38.5%;top:1.2cqw">장기계약 재협상 (밀가루·원당) W2~W6</div>
          <div class="task soft" style="left:15.4%;width:23.1%;top:4.3cqw">거래처 판가 협의 W3~W5</div>
          <div class="ms acc" style="left:46.2%;top:7.2cqw"><span>W7 소스·양념 판가 4% 인상 적용 (승인 시)</span></div>
        </div>
        <div class="fx"><b>+0.4%p</b><small>4분기 영업이익률</small></div>
      </div>
      <div class="prow">
        <div class="pl"><div class="n">P2 · 생산본부</div><div class="t">2공장 증설 만회</div><div class="o">간편식 공급 여력 확보</div></div>
        <div class="lane">
          <div class="task" style="left:7.7%;width:23.1%;top:1.2cqw">설비 반입 마무리 W2~W4</div>
          <div class="task" style="left:30.8%;width:30.8%;top:4.3cqw">라인 시운전 4주 (6주에서 단축)</div>
          <div class="ms" style="left:69.2%;top:7.2cqw"><span>W10 양산 개시</span></div>
        </div>
        <div class="fx"><b>+20억 원</b><small>4분기 매출<br>공급 부족 42억 원 중 만회</small></div>
      </div>
      <div class="prow">
        <div class="pl"><div class="n">P3 · 온라인사업부</div><div class="t">자사몰 정기배송</div><div class="o">시범 운영에서 정식 출시로</div></div>
        <div class="lane">
          <div class="task" style="left:15.4%;width:23.1%;top:1.2cqw">상품 12종 구성 W3~W5</div>
          <div class="task soft" style="left:30.8%;width:46.2%;top:4.3cqw">정식 출시와 비교 집단 운영 W5~W10</div>
          <div class="ms" style="left:84.6%;top:7.2cqw"><span>W12 재구매율 45% 점검</span></div>
        </div>
        <div class="fx"><b>+18억 원</b><small>4분기 매출<br>영업이익률 +0.1%p</small></div>
      </div>
    </div>
  </div>
  <div class="foot"><span><b>주:</b> 주차는 4분기 13주 기준(10월 1주 = W1). 효과는 담당 본부 추정치이며, 세 과제 합산 목표는 매출 38억 원과 영업이익률 0.5%p 회복. <b>출처:</b> 해람식품 경영기획팀 4분기 실행계획(가상), 2026.10</span></div>
</section>

<!-- 10 마무리 -->
<section class="slide" data-title="결론과 다음 단계" data-hd-skip>
  <div class="chrome"><div class="kicker">08<span class="sep">/</span>Decision &amp; next steps</div><div class="meta"><span>AI ROASTING · 해람식품 Q3 2026 QBR</span></div></div>
  <h2 class="close-title">4분기 목표는 매출 1,340억 원과 영업이익률 8.0%임</h2>
  <p class="close-sub">기본 전망 1,302억 원에 세 과제 효과 38억 원을 더한 목표임.</p>
  <ol class="steps">
    <li><span class="n">01</span><span class="t">원재료 장기계약 재협상 착수<small>밀가루·원당 2개 품목, 단가 5% 인하 목표</small></span><span class="w">구매본부 · 10.21</span></li>
    <li><span class="n">02</span><span class="t">2공장 시운전 일정 4주로 압축<small>12월 W10 양산 개시, 공급 부족 42억 원 중 20억 원 만회</small></span><span class="w">생산본부 · 10.28</span></li>
    <li><span class="n">03</span><span class="t">자사몰 정기배송 정식 출시<small>상품 12종, 비교 집단을 두고 재구매율 45% 검증</small></span><span class="w">온라인사업부 · 11.04</span></li>
  </ol>
  <div class="ask"><span class="label">결정 요청 사항</span><p>소스·양념 판가 4% 인상안 승인 여부. 승인 시 11월 W7부터 적용함.</p></div>
  <div class="close-arc"><svg class="bigarc" data-f="0.747" aria-label="연간 매출 목표 진척 74.7%"></svg></div>
  <div class="foot"><span><b>주:</b> 4분기 매출 1,340 = 3분기 1,284 + 성수기 60 - 2공장 공급 부족 42 + P2 만회 20 + P3 정기배송 18. <b>출처:</b> 해람식품 재무기획팀, 경영기획팀(가상), 2026.10. 다음 리뷰 2027.01.13</span></div>
</section>

</div>

<script>
(function () {
  /* ===== 데이터 블록: 새 분기로 다시 만들 때 이 값만 바꾼다 ===== */
  var DATA = {
    coverQuarter: 3,                        /* 표지 아크: 완료한 분기 수(1~4) */
    annualProgress: 0.747,                  /* 마무리 아크: 누적 매출 ÷ 연간 목표 */
    quarterMarks: [0.2417, 0.4897, 0.7472], /* 마무리 아크 흰 눈금: 분기별 누적 실적 매출 ÷ 연간 목표 (1,205, 2,441, 3,725 ÷ 4,985) */
    progressText: '누적 3,725 / 연간 목표 4,985억 원',
    coverYearText: 'FY2026 · 3 / 4'
  };
  /* ============================================================ */
  var NS = 'http://www.w3.org/2000/svg';
  var C = { track: '#DDE3EC', fill: '#8E9AAD', acc: '#4A47D9', ink: '#0E1A2E', muted: '#56627A' };
  function pt(cx, cy, r, t) { var a = t * Math.PI / 2; return [cx + r * Math.sin(a), cy - r * Math.cos(a)]; }
  function arc(cx, cy, r, t0, t1) {
    var a = pt(cx, cy, r, t0), b = pt(cx, cy, r, t1);
    return 'M' + a[0].toFixed(2) + ' ' + a[1].toFixed(2) + ' A' + r + ' ' + r + ' 0 0 1 ' + b[0].toFixed(2) + ' ' + b[1].toFixed(2);
  }
  function el(tag, attrs, parent) { var e = document.createElementNS(NS, tag); for (var k in attrs) e.setAttribute(k, attrs[k]); parent.appendChild(e); return e; }
  document.querySelectorAll('.coverarc').forEach(function (s) {
    var cx = 440, cy = 440, r = 320, w = 30, done = DATA.coverQuarter;
    function cp(t, rr) { var a = t * Math.PI / 2; return [cx - rr * Math.cos(a), cy - rr * Math.sin(a)]; }
    function carc(t0, t1, rr) { var a = cp(t0, rr), b = cp(t1, rr); return 'M' + a[0].toFixed(2) + ' ' + a[1].toFixed(2) + ' A' + rr + ' ' + rr + ' 0 0 1 ' + b[0].toFixed(2) + ' ' + b[1].toFixed(2); }
    var g = 0.012;
    for (var q = 0; q < 4; q++) {
      var col = q + 1 < done ? C.fill : (q + 1 === done ? C.acc : C.track);
      var a = el('path', { d: carc(q / 4 + g, (q + 1) / 4 - g, r), fill: 'none', stroke: col, 'stroke-width': w }, s);
      if (q + 1 > done) a.setAttribute('stroke-dasharray', '5 6');
      var lp = cp(q / 4 + 0.125, r - w - 22);
      var tx = el('text', { x: lp[0], y: lp[1], 'font-size': 15, 'text-anchor': 'middle', 'dominant-baseline': 'middle', fill: q + 1 === done ? C.acc : C.muted, 'font-weight': q + 1 === done ? 600 : 400, 'font-family': 'Pretendard Variable, Pretendard, system-ui, sans-serif' }, s); tx.textContent = 'Q' + (q + 1);
    }
    var n1 = cp(done / 4, r - w), n2 = cp(done / 4, r + w);
    el('line', { x1: n1[0], y1: n1[1], x2: n2[0], y2: n2[1], stroke: C.ink, 'stroke-width': 4 }, s);
    var t1 = el('text', { x: 410, y: 408, 'text-anchor': 'end', 'font-size': 120, 'font-weight': 200, fill: C.ink, 'letter-spacing': -5 }, s); t1.textContent = 'Q' + done;
    var t2 = el('text', { x: 410, y: 290, 'text-anchor': 'end', 'font-size': 15, fill: C.muted, 'font-family': 'Pretendard Variable, Pretendard, system-ui, sans-serif', 'letter-spacing': 1 }, s); t2.textContent = DATA.coverYearText;
  });
  document.querySelectorAll('.bigarc').forEach(function (s) {
    var f = DATA.annualProgress; s.setAttribute('viewBox', '0 0 400 400');
    var cx = 30, cy = 370, r = 300, w = 34;
    el('path', { d: arc(cx, cy, r, 0, 1), fill: 'none', stroke: C.track, 'stroke-width': w }, s);
    el('path', { d: arc(cx, cy, r, 0, f), fill: 'none', stroke: C.acc, 'stroke-width': w }, s);
    DATA.quarterMarks.forEach(function (q) { var a = pt(cx, cy, r - w / 2, q), b = pt(cx, cy, r + w / 2, q); el('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: '#fff', 'stroke-width': 3 }, s); });
    var n1 = pt(cx, cy, r - w, f), n2 = pt(cx, cy, r + w, f);
    el('line', { x1: n1[0], y1: n1[1], x2: n2[0], y2: n2[1], stroke: C.ink, 'stroke-width': 4 }, s);
    /* 분기 라벨은 각 분기 구간의 가운데에 둔다 */
    var edges = [0].concat(DATA.quarterMarks, [1]);
    for (var i = 0; i < 4; i++) {
      var mid = (edges[i] + edges[i + 1]) / 2, p = pt(cx, cy, r + w + 14, mid);
      var tx = el('text', { x: p[0], y: p[1], 'font-size': 15, fill: i < DATA.quarterMarks.length ? C.ink : C.muted, 'text-anchor': 'middle', 'dominant-baseline': 'middle', 'font-family': 'Pretendard Variable, Pretendard, system-ui, sans-serif' }, s); tx.textContent = 'Q' + (i + 1);
    }
    var t1 = el('text', { x: 46, y: 300, 'font-size': 84, 'font-weight': 200, fill: C.acc, 'letter-spacing': -4 }, s); t1.textContent = (f * 100).toFixed(1) + '%';
    var t2 = el('text', { x: 50, y: 334, 'font-size': 15, fill: C.muted, 'font-family': 'Pretendard Variable, Pretendard, system-ui, sans-serif' }, s); t2.textContent = DATA.progressText;
    var t3 = el('text', { x: 50, y: 214, 'font-size': 15, fill: C.muted, 'font-family': 'Pretendard Variable, Pretendard, system-ui, sans-serif', 'letter-spacing': 1 }, s); t3.textContent = 'FY2026 매출 진척';
  });

  var slides = Array.prototype.slice.call(document.querySelectorAll('.slide'));
  /* 한눈에 장의 목차 번호는 data-go로 계산한다. 슬라이드 안에는 쪽 번호를 두지 않는다 */
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  document.querySelectorAll('.route a[data-go] span').forEach(function (sp, i) { sp.textContent = pad(i + 1); });
  var cur = 0;
  function showSlide(i) {
    i = Math.max(0, Math.min(slides.length - 1, i | 0));
    slides[cur].classList.remove('active');
    cur = i;
    slides[cur].classList.add('active');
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
    var go = e.target.closest('[data-go]');
    if (go) { e.preventDefault(); showSlide(+go.dataset.go); return; }
    if (e.target.closest('.sl-fs, a, button, input, select, textarea, label, [role="button"]')) return;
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
