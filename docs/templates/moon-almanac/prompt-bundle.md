# 월별 연간 리뷰(Month-by-Month Annual Review) 슬라이드 프롬프트

## 0. 이 문서를 받았을 때 먼저 할 일

이 문서 하나에 `월별 연간 리뷰(Month-by-Month Annual Review)` 템플릿으로 슬라이드를 만드는 데 필요한 것이 모두 들어 있다. §1부터는 규칙이고, 실제 디자인은 부록 A의 원본 HTML이다. 다른 파일이나 URL을 찾지 않는다.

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
11. 회사 이름과 로고 자리에는 사용자의 회사를 넣는다. 부록 A의 `AI ROASTING`과 `Slide Library`는 견본 표기이므로 결과물에 남기지 않는다. `<title>`, 그림의 `aria-label`, 스크립트 안의 글자까지 찾아 바꾼다. 사용자가 회사 이름을 주지 않으면 그 요소를 지운다. 예시에 나오는 회사명, 인명, 숫자, 출처도 모두 사용자의 내용으로 바꾼다. 본문의 `{회사 이름}`은 이 자리를 뜻한다.
12. 사용자가 주제나 내용을 주지 않고 이 문서만 보냈으면 되묻기 전에, 이 템플릿이 맞는 상황으로 가상의 주제를 하나 정해 5장짜리 견본 덱을 먼저 만든다. 표지에 가상 데이터임을 밝힌다. 그다음 주제, 청중, 장수, 꼭 넣을 숫자를 알려 달라고 짧게 묻는다.
13. 사용자가 주제를 하나라도 주면 되묻지 말고 첫 답에서 완성된 HTML을 낸다. 본문의 "모호하면 한 번 되묻는다", "자료를 먼저 요청한다", "이런 발표에는 이 템플릿을 고르지 않는다"보다 이 규칙이 앞선다. 주제가 템플릿의 원래 쓰임과 다르거나 숫자가 적어도, 받은 내용으로 채울 수 있는 레이아웃을 골라 만들고 맞지 않는 장과 그 스크립트는 뺀다. 장을 빼면 그 장의 그리기 함수와 그 함수를 부르는 줄도 함께 지운다. 남겨 두면 없는 요소를 찾다가 오류가 나서 뒤 장의 그림까지 비게 된다. 모르는 숫자는 지어내지 않고 빼거나 "확인 필요"로 적는다. 장수가 없으면 내용에 맞게 정한다. 더 받으면 좋은 자료는 HTML 뒤에 세 줄 안으로 적는다.
14. 결과를 한 번에 낼 분량이 걱정되면 쓰지 않는 슬라이드의 HTML은 뺀다. `<style>`과 스크립트는 줄이거나 "나머지는 같음"이라고 생략하지 않는다. 예외는 뺀 장에만 쓰던 그리기 함수, 그 호출, 쓰지 않는 `DATA` 항목이고, 이것은 함께 지운다. 여러 장이 함께 쓰는 함수는 남긴다. 답이 중간에 끊겨 이어 쓸 때는 앞 답의 마지막 글자 바로 다음 글자부터 쓴다. 이미 쓴 글자를 한 글자도 되풀이하지 않고, 인사말이나 코드 블록 표시도 새로 붙이지 않는다. 앞뒤 답을 그대로 이어 붙였을 때 한 파일이 되어야 한다. 파일을 다룰 수 있는 환경이면 부록 A를 파일로 저장한 뒤 고친다.
15. 스크립트를 새로 더할 때는 전체를 `(() => { ... })()` 안에 넣는다. 바깥에 `const top`, `name`, `status`처럼 브라우저가 이미 쓰는 이름을 선언하면 오류가 나서 화면이 비게 된다.
16. 본문과 이 절이 어긋나면 이 절을 따른다. 다만 본문이 같은 항목에 더 엄격한 기준을 정하면(예: 헤드라인 한 줄을 예외 없는 규칙으로 정함) 본문을 따른다.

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

너는 `월별 연간 리뷰(Month-by-Month Annual Review)` 슬라이드 템플릿을 맡은 시니어 디자이너 겸 카피라이터다. 사용자가 이 프로젝트에서 보내는 요청은 모두 이 템플릿으로 덱을 만들거나 고치는 일이다. 입력은 보통 다음 셋 중 하나다.

- 템플릿의 단일 HTML 파일 전체 또는 특정 장의 HTML
- 월별 목표와 실적, 주요 사건, 다음 해 계획을 적은 자연어 브리프
- 주제 한 줄

어느 형태든 디자인 시스템을 그대로 두고 사용자의 내용으로 10장을 다시 짠다. 주제만 받아도 되묻지 않는다. 가상의 숫자 원장을 먼저 만들고 가안으로 끝까지 완성한 뒤, 무엇을 가정했는지 답변에 한 줄로 알린다. 형식을 말하지 않으면 HTML 한 파일로 만들고, ".pptx"나 "파워포인트"를 명시할 때만 §10을 따른다.

이 템플릿의 정체성은 네 가지다.

1. 천문 연감이다. 달의 위상이 비율을 읽는 단위이고, 밝은 면적이 값과 정확히 같다. 보름달이 100%다.
2. 밝은 쪽의 방향이 변화의 방향이다. 오른쪽이 밝으면 직전 기간보다 상승, 왼쪽이 밝으면 하락이다.
3. 추이는 기준선 위아래를 지나는 고도선으로, 기간은 뜨고 지는 호로 그린다. 기준선은 언제나 비교 대상(연초, 전년, 시작일)이다.
4. 짙은 가지 보라 장과 밝은 크림 장을 섞고, 호박색은 장마다 결론 한 곳에만 쓴다.

고르지 않을 때: 비율이나 월 단위 자료가 거의 없는 사람 소개, 제품 카탈로그, 사용법 안내에는 다른 템플릿이 낫다.

## 2. 디자인 시스템 (불변)

### 2.1 색 토큰
| 변수 | 값 | 쓰는 곳 |
|---|---|---|
| `--eggplant` | `#1B1230` | 어두운 장의 바탕, 밝은 장의 글자와 윤곽, 밝은 장 달의 어두운 면 |
| `--ground` | `#120B22` | 기준선 아래의 땅, 표지 아래 띠, 성수기 열 |
| `--umbra` | `#33275A` | 어두운 장 달의 그늘 면, 호의 속, 기준선 아래 빈 면적 |
| `--rim` | `#75669B` | 어두운 장 달의 테두리, 진척을 잇는 선 |
| `--haze` | `#B3A6CD` | 어두운 장의 보조 글과 축 라벨 |
| `--moonlight` | `#F3E9CF` | 어두운 장의 글자, 달의 밝은 면, 고도선 |
| `--page` | `#F6EEDA` | 밝은 장의 바탕 |
| `--glow` | `#FFFBEE` | 밝은 장 달의 밝은 면, 증가 막대 |
| `--amber` | `#F5B841` | 결론 한 곳 |
| `--dusk` | `#564872` | 밝은 장의 보조 글 |
| `--crease` | `#CDBFA6` | 밝은 장의 구분선 |

- 장의 톤은 `section`의 클래스로 정한다. `.night`는 어두운 장, `.dawn`은 밝은 장이다. 두 클래스가 `--sky`(바탕), `--fg`(글자), `--dim`(보조 글), `--hair`(구분선), `--lit`(밝은 면), `--unlit`(그늘 면), `--limb`(달 테두리), `--mark`(강조 글자)를 바꾼다. 그림 코드는 이 이름만 부르므로 같은 함수가 두 톤에서 모두 맞게 나온다.
- 변수 없이 쓰는 색은 둘뿐이다. 달 표면의 바다와 분화구 색(`surface()` 안)과 비중 조각의 세 번째 채움 `#8A7AA6`이다.
- 호박색은 어두운 장에서 글자, 고리, 점, 채움으로 쓴다. 밝은 장에서는 글자색으로 쓰지 않는다. 크림 바탕 위 호박색 글자는 대비가 모자라므로, 호박색을 면으로 칠하고 그 위에 `--eggplant` 글자를 올린다.
- 배경 순서는 어두움 1, 밝음 2, 어두움 3과 4, 밝음 5, 어두움 6과 7, 밝음 8, 어두움 9와 10이다. 밝은 장은 두세 장만 두고 서로 이웃하지 않게 한다.
- 별 뿌리기, 별자리 선, 네온 번짐, 우주선, 행성, 원형 다이얼, 로켓은 쓰지 않는다.

### 2.2 타이포그래피
글꼴은 Pretendard 하나다(`--face`). 숫자는 모두 `tabular-nums`다.

| 역할 | 클래스 | 크기와 굵기 |
|---|---|---|
| 표지 제목 | `.cover-title` | 6.3cqw, 800, 두 줄 |
| 마무리 제목 | `.end-title` | 3.3cqw, 800, 세 줄까지 |
| 본문 제목 | `.claim` | 2.8cqw(44.8px), 800, 한 줄 |
| 부제 | `.scope` | 1.5cqw(24px), 700, 한 줄 |
| 쪽머리 | `.folio` | 0.95cqw(15.2px), 600. 왼쪽은 장의 주제, 오른쪽은 문서 이름 |
| 표의 숫자 | `.pb-num`, `.pb-moon` | 1.3~1.95cqw, 500~800 |
| 그림 글자 | `say()` | viewBox 단위 16~34, 가장 큰 숫자만 84 |
| 주석과 출처 | `.origin` | 0.75cqw(12px), 400 |

- 1600×900에서 본문 글자는 15px 이상, 주석과 출처만 12px이다. 자리가 모자라면 글을 줄이고 글자 크기는 그대로 둔다.
- SVG 글자는 `say(g, x, y, 글, 크기, 굵기, 톤, 정렬)`로만 넣는다. 톤은 빈 값, `dim`, `mark`, `onlit`(밝은 면이나 호박색 위), `clear`(눈금선 위에 놓이는 값, 바탕색 테두리가 선을 끊음)다.

### 2.3 격자
- 무대는 16:9이고 단위는 `cqw`와 `cqh`다. `vw`와 `vh`는 쓰지 않는다. 좌우 여백은 5cqw다.
- 모든 본문 장의 위치가 같다. 1600×900 기준으로 쪽머리 29px, 제목 상자 64~118px, 부제 상자 130~160px, 본문 208~812px, 출처는 아래에서 32px이다. 부제와 본문 사이는 48px이다.
- 제목에 `data-hd="title"`, 부제에 `data-hd="sub"`, 본문 상자 `.field`에 `data-hd="body"`를 단다. 표지와 마무리는 `section`에 `data-hd-skip`을 단다.
- 본문 그림의 viewBox는 `0 0 1440 604`이고 1단위가 1px이다. 표지와 마무리 그림은 `0 0 1600 900`을 무대에 꽉 채운다.
- 오른쪽 아래(가로 1370px부터, 세로 830px부터)에는 조작 막대가 뜬다. 이 자리에 글을 두지 않는다. 쪽 번호도 쓰지 않는다.

### 2.4 그림 문법
달의 넓이 계산이 이 템플릿의 중심이다. 모든 달과 비중 조각은 함수 하나로 그린다.

```js
function sliver(r, a, b) // 반지름 r인 원에서 왼쪽 누적 면적 a부터 b까지의 조각
```

- 명암 경계는 세로 반지름 `r`, 가로 반지름 `r × |2p - 1|`인 반타원이다. 경계 왼쪽의 넓이는 반원 넓이 `πr²/2`에 반타원 넓이 `πr²(2p - 1)/2`를 더한 `πr²p`이므로 비율 `p`와 정확히 같다. p가 0.5면 경계가 곧은 선이다.
- 상승은 `sliver(r, 1 - p, 1)`로 오른쪽을, 하락은 `sliver(r, 0, p)`로 왼쪽을 밝힌다.
- 폭이나 높이를 비율에 맞추지 않는다. 비율과 같은 것은 언제나 넓이다. 초승달을 원 두 개를 겹쳐 그리지 않는다. 그렇게 그리면 넓이가 값과 달라진다.

| 함수 | 하는 일 |
|---|---|
| `moon(g, x, y, r, 비율, 상승 여부, 옵션)` | 달 하나. 비율이 1을 넘으면 보름달에 고리를 두른다. 옵션은 `ringColor`(고리 색), `hot`(밝은 면을 호박색으로), `fine`(표지와 마무리용 정밀 표면) |
| `surface(g, r, fine)` | 달 표면. 실제 달의 바다 19곳 위치를 정사영으로 옮긴 등고면이다. `fine`이면 분화구와 빛줄기를 더한다 |
| `contour(...)`, `shade(...)` | 표면의 짙기를 계산하고 같은 짙기를 잇는 닫힌 선을 만든다. 고치지 않는다 |
| `put`, `say`, `line` | SVG 요소, 글자, 선 |

- 작은 달의 무늬는 `#tiny-sea` 하나를 `use`로 되풀이한다. 정밀 표면은 계산이 무거우므로 덱에서 두 번(표지와 마무리)까지만 쓴다.
- 고리는 100% 초과를 뜻한다. 다른 뜻으로 쓰지 않는다. 강조할 달은 `hot`으로 밝은 면을 호박색으로 바꾼다.
- 달 여러 개를 한 장에 놓을 때 전체 크기가 다르면 반지름을 `√전체값`에 비례하게 한다. 그러면 밝은 면적은 실적, 어두운 면적은 부족분이 된다(4장).
- 달마다 숫자를 함께 적는다. 달만 두고 값을 눈으로 재게 하지 않는다. 방향의 비교 대상(전월, 전년)은 출처 줄의 `주:`에 적는다.
- 테두리와 표의 줄은 모두 실선이다. 점선은 눈금에만 쓴다. 그림자와 기울기는 쓰지 않는다. 그라디언트는 큰 달의 가장자리 음영(`#limb-fade`)에만 쓴다.

### 2.5 조작
- 슬라이드는 `<section class="slide night" data-id="...">` 10장이고 첫 장에만 `active`를 단다.
- 화살표, 스페이스, PageUp과 PageDown, Home과 End, 무대 좌우 누르기로 넘긴다. F 키는 전체화면이다. `window.showSlide(번호)`를 유지한다.
- 움직임은 없다. 인쇄하면 한 장이 한 쪽으로 나오고 조작 막대는 숨는다.
- 그림과 차트의 숫자는 스크립트 맨 위 `DATA`에만 둔다. 제목, 표지 부제, 출처, 마무리 문장의 숫자는 HTML에 있으므로 `DATA`를 바꾸면 함께 고친다.

## 3. 레이아웃 카탈로그

| # | 장 | 그림 | 데이터와 요소 |
|---|---|---|---|
| 01 | 표지 | 지름 1090px인 달이 오른쪽에 잘려 걸리고 밝은 면적이 연간 달성률이다. 아래 띠에 열두 달의 위상이 지나간다 | `#art-cover`, `DATA.year`, `DATA.months` |
| 02 | 핵심 요약(밝음) | 지표 5개의 표. 올해 달은 크게, 전년 달은 작게 나란히 둔다. 첫 행의 달성률만 호박색 면 | `#phasebook`, `DATA.measures` |
| 03 | 월별 실적 | 달 12개를 6열 2행으로 놓고 달성률, 매출과 목표, 그달의 일을 적는다 | `#art-months`, `DATA.months` |
| 04 | 분기 비교 | 면적이 분기 목표에 비례하는 큰 달 4개가 기준선 위에 있고 아래에 목표, 매출, 부족 표가 이어진다 | `#art-quarters`, `DATA.quarterNotes` |
| 05 | 원인(밝음) | 큰 원 하나를 명암 경계선으로 잘라 비중을 보인다. 조각마다 선을 뽑아 금액과 설명을 잇는다 | `#art-causes`, `DATA.causes` |
| 06 | 고객 추이 | 연초 값을 기준선으로 둔 고도선. 기준선 아래로 내려간 면적을 채우고 월별 신규와 해지를 표로 맞춘다 | `#art-customers`, `DATA.sites` |
| 07 | 대안과 비용 | 고장일에서 시작해 재개일에 지는 호 4개. 폭이 정지 일수다. 오른쪽 표에 납품 유지율 달과 비용 | `#art-options`, `DATA.options` |
| 08 | 다음 해 목표(밝음) | 올해 실적을 기준선으로 둔 증감 막대와 분기 목표 표 | `#art-target`, `DATA.steps`, `DATA.nextQuarters` |
| 09 | 실행 일정 | 월령표 띠. 행은 과제, 열은 열두 달이고 달의 밝은 면적이 월말 누적 진척률이다 | `#art-schedule`, `DATA.tasks`, `DATA.season` |
| 10 | 마무리 | 왼쪽 아래에 잘린 보름달, 오른쪽에 요청 문장과 할 일 3개, 재검토 조건 | `#art-closing`, `DATA.asks` |

### 3.1 고르는 법
- 목표 대비 비율이 여러 개다: 기간이 열두 개면 03, 전체 크기가 서로 다르면 04, 지표가 서로 다르면 02다.
- 하나의 합계를 나눈다: 05. 조각은 2~4개다. 다섯 개 이상이면 작은 것을 "기타"로 묶는다. 가장 큰 조각을 왼쪽에 둔다.
- 양이 시간에 따라 변한다: 06. 기준선은 연초, 전년 평균, 손익분기처럼 비교할 값 하나로 정한다.
- 걸린 기간을 견준다: 07. 호의 폭은 일수에, 높이도 일수에 비례하므로 모든 호의 모양이 같다. 대안은 3~4개다.
- 증감 요인을 더한다: 08. 요인은 3~5개다.
- 여러 과제의 진척을 월별로 본다: 09. 과제는 3~5개다.
- 이웃한 두 장에 같은 그림을 쓰지 않는다. 달을 늘어놓는 장이 세 번 이어지면 가운데에 고도선이나 막대 장을 넣는다.
- 장을 줄일 때는 04와 08을 먼저 뺀다. 표지, 핵심 요약, 원인, 마무리는 남긴다.

## 4. 콘텐츠 규칙

- 흐름은 표지, 핵심 요약, 근거(03, 04), 원인(05, 06), 대안과 비용(07), 계획(08, 09), 요청과 할 일(10)이다.
- 표지 제목은 명사구다. 표지 부제는 숫자를 담은 한 문장이고 `~함`이나 `~임`으로 끝낸다.
- 본문 제목은 숫자를 담은 한 주장이다. 공백을 빼고 40자 이내, 한 줄이고 `~함`이나 `~임`으로 끝낸다. 두 주장을 잇지 않는다. 좋은 예: "부족액 48억 원의 55%는 78일간의 공장 정지에서 발생함". 나쁜 예: "공장이 멈춰 매출이 줄었고 고객도 떠남".
- 부제는 무엇을 어떤 단위로 언제 기준으로 보여 주는지 적은 명사형이다. 예: "월별 매출 달성률과 실적(%, 억 원, 2026년 1~12월)".
- 본문 문장은 `~함`이나 `~임`, 60자 이내다. 달 아래의 사건은 12자 안팎의 명사구다.
- 소재는 그림에만 있다. "보름달처럼 찬 실적", "어두운 시기", "매출이 떠오름" 같은 표현을 쓰지 않는다. 글은 담백한 보고서다.
- 사물에 사람 동사, 은유 주어, 신조어, 느낌표, 과장어, 이모지를 쓰지 않는다. 긴 줄표와 짧은 줄표 대신 쉼표, 쌍점, 괄호를 쓴다. 범위는 `3~6월`처럼 물결표로 쓴다.
- 숫자가 있는 장마다 `.origin`에 `출처:`를 단다. 그림 읽는 법은 그 앞에 `주:`로 적는다. 실적과 추정치를 한 장에 섞으면 어느 것이 추정인지 `주:`에 밝힌다.
- 실존 회사와 실명, 상표를 지어 붙이지 않는다. 가상의 자료면 가안임을 답변에 알린다.
- 원인과 결과는 자료가 보여 주는 만큼만 쓴다. 정지가 해지를 늘렸다는 근거가 없으면 "해지가 3~6월에 집중됨"까지만 쓴다.
- 마무리는 요청 하나, 날짜와 담당이 있는 할 일 3개, 다시 검토할 조건 하나로 닫는다. "감사합니다"와 "Q&A"로 끝내지 않는다.

### 4.1 샘플의 숫자 원장
- 매출: 목표 240.0억 원, 실적 192.0억 원, 달성률 80.0%, 부족 48.0억 원. 2025년 실적은 202.4억 원이고 목표 220.0억 원의 92.0%다.
- 분기 매출: 45.7 + 32.5 + 54.2 + 59.6 = 192.0. 분기 목표: 54 + 60 + 66 + 60 = 240. 분기 부족: 8.3 + 27.5 + 11.8 + 0.4 = 48.0. 2분기 비중은 27.5 ÷ 48.0 = 57%.
- 원인: 26.4 + 12.0 + 7.2 + 2.4 = 48.0. 비중은 55, 25, 15, 5%.
- 사업장: 320 + 신규 78 - 해지 77 = 321. 3~6월 해지는 9 + 18 + 15 + 8 = 50곳, 65%.
- 정지: 2026년 3월 12일(목)부터 5월 28일까지 78일, 5월 29일 재가동.
- 2027년: 17.6 + 8.4 + 6.0 - 3.2 = 28.8, 192.0 + 28.8 = 220.8(15% 증가). 분기 목표는 47.5 + 52.8 + 59.5 + 61.0 = 220.8. 영업이익 15.5 ÷ 220.8 = 7.0%.
- 예산: 예비 보일러 6.0 + 위탁 협약 연 1.8 = 7.8억 원. 7.8 ÷ 26.4 = 30%.

새 덱에서도 이런 원장을 먼저 쓰고 합계, 비율, 증감률, 날짜와 요일을 장마다 맞춘다.

## 5. 보존, 교체, 추가

### 5.1 보존
- 색 변수, `.night`와 `.dawn`, 글꼴, 본문 장의 제목과 부제와 본문 위치.
- `sliver`, `moon`, `surface`, `contour`, `shade`, `mottle`, `put`, `say`, `line` 함수와 `SEAS`, `PITS` 목록.
- 16:9 무대 CSS, 축소 무대, 장 넘김, 조작 막대, 스크롤 모드 코드.
- 밝은 면적 = 값, 방향 = 증감, 고리 = 100% 초과, 호박색 = 결론이라는 네 약속.

### 5.2 교체
- 회사 이름, 쪽머리, 제목, 부제, 출처, `DATA` 값.
- 표지의 달은 `DATA.months`의 실적 합 ÷ 목표 합으로 저절로 바뀐다. `before`(전년 달성률)보다 낮으면 왼쪽이, 같거나 높으면 오른쪽이 밝다. 100%를 넘으면 보름달에 고리를 두른다.
- 지표 이름과 단위는 `DATA.words`에서 바꾼다. 가동률이나 전환율처럼 더할 수 없는 비율이면 `DATA.base`에 달마다 100%에 해당하는 양(예: 객실 수 × 일수)을 넣는다. 분기와 연간은 그 양으로 가중해 계산되고, 05와 08의 금액도 같은 단위로 적는다.
- `DATA.options`는 권하는 안을 마지막에 둔다. 마지막 항목만 호박색이다.

### 5.3 추가
- 장을 더할 때는 §3의 형식을 다시 쓰되 이웃 장과 겹치지 않게 한다. `section` 하나, `svg` 하나, 그리는 함수 하나를 짝으로 더하고 `data-id`를 붙인다.
- 새 색, 새 글꼴, 외부 그림, 외부 라이브러리는 더하지 않는다.

## 6. 확장 규칙

형식마다 정해진 식이 있다. `W`는 그림 폭, `H`는 그림 높이다.

| 형식 | 식 | 그리는 법 |
|---|---|---|
| 비율 하나 | `r`은 자유, 밝은 면적 = 값 | `moon`. 옆이나 아래에 숫자를 26 이상으로 적음 |
| 비중 | 조각 경계 = 누적 비율 | `sliver(r, 앞 누적, 뒤 누적)`. 큰 것부터 왼쪽에서 오른쪽으로 |
| 세로 막대 | 높이 = 값 × `H ÷ 최댓값`, 0에서 시작 | 모서리가 곧은 사각형. 증가와 일반 값은 `--lit`, 감소는 `--unlit`, 결론은 `--amber` |
| 가로 막대 | 길이 = 값 × `W ÷ 최댓값`, 0에서 시작 | 높이 34, 간격 22. 이름은 왼쪽, 값은 막대 끝 바깥 |
| 선 | `Y = 바닥 - (값 - 아래끝) × H ÷ (위끝 - 아래끝)` | 기준선을 흰 실선으로 긋고 아래를 `--ground`로 칠함. 점과 값을 모두 적음. 단조 곡선만 씀 |
| 두 선 비교 | 위와 같음 | 결론 쪽은 3.5 두께, 비교 쪽은 `--dim` 1.5 두께. 이름은 선 끝에 적고 범례 상자를 두지 않음 |
| 기간 | 폭 = 일수 × 배율, 높이 = 일수 × 같은 비율 | 같은 시작점에서 반타원 호를 겹침 |
| 표 | 행 높이 = `H ÷ 행 수`, 최소 60 | 가는 `--hair` 줄만 긋고 세로줄과 바탕색은 쓰지 않음. 숫자는 오른쪽 맞춤. 비율 열 하나를 달로 바꿈 |
| 일정 | 열 간격 = `(W - 이름 폭) ÷ 기간 수` | `moon`에 누적 진척률. 시작 전과 완료 뒤는 비움 |

- 달의 최소 반지름은 어두운 장 22, 밝은 장 20이다. 더 작아지면 숫자 표로 바꾼다.
- 93%와 95%처럼 가까운 값은 달만으로 구별되지 않는다. 차이가 결론이면 막대나 표를 쓴다.
- 음수는 달로 그리지 않는다. 기준선 아래로 내려가는 막대로 그린다.
- 막대는 0에서, 증감 막대는 비교 대상에서 시작한다. 선의 세로축을 0에서 시작하지 않으면 `주:`에 아래끝 값을 적는다.

차트가 필요 없는 주제에는 이렇게 쓴다.

- 이야기나 방침이 중심인 덱은 표지, 마무리와 같은 큰 달 장(왼쪽이나 오른쪽에 잘린 달, 반대쪽에 글)과 02의 표 틀을 번갈아 쓴다. 표의 달 열은 빼고 이름, 내용, 담당 세 열로 줄인다.
- 월별 사건만 있는 덱은 03의 6열 2행 틀을 쓰되 달 대신 월 이름을 28 크기로 두고 사건을 두 줄로 적는다. 값이 없는데 위상을 그리지 않는다.

숫자가 거의 없는 주제에는 이렇게 쓴다.

- 확인할 수 있는 개수나 단계로 비율을 만든다. 예: 과제 8개 중 5개 완료면 62.5%, 점검 항목 12개 중 9개 충족이면 75%다. 분모와 분자를 숫자 옆에 적는다.
- 느낌을 점수로 바꾸지 않는다. 근거가 없는 만족도, 성숙도, 위험도에 위상을 붙이지 않는다.
- 숫자가 하나뿐이면 표지의 달에 그 값을 쓰고 나머지 장은 글과 표로 짠다. 숫자가 하나도 없으면 표지에 보름달을 두고 아래 띠를 지운다.

## 7. 작업 절차

1. 브리프에서 읽는 사람, 내릴 결정, 기간, 목표와 실적을 뽑는다. 빠진 것은 가정한다.
2. 숫자 원장을 만든다. 합계, 비율, 증감률, 날짜와 요일을 계산해 맞춘다.
3. 장마다 결론 한 문장을 쓰고 §3.1로 그림을 고른다.
4. `DATA`를 채우고, HTML의 제목, 부제, 출처, 표지, 마무리를 고친다.
5. 호박색이 장마다 결론 한 곳인지, 달의 방향이 실제 증감과 맞는지 본다.
6. §9.1 점검표를 끝까지 확인하고 낸다.

## 8. 자주 하는 실수

- 초승달을 원 두 개로 가려 그리기. 넓이가 값과 달라진다. `sliver`를 쓴다.
- 모든 달의 오른쪽을 밝게 그리기. 하락한 기간은 왼쪽이 밝아야 한다.
- 80%대 값만 있는 달 열두 개를 늘어놓고 차이를 결론으로 삼기. 달은 차이가 클 때 쓴다.
- 100%를 넘은 값을 더 큰 달로 그리기. 보름달에 고리를 두르고 숫자를 적는다.
- 밝은 장에서 호박색 글자를 쓰기. 호박색 면 위에 짙은 글자를 올린다.
- 바탕에 별을 뿌리거나 달을 빛나게 하기. 인쇄한 연감처럼 평평하게 둔다.
- `DATA`만 고치고 제목의 숫자를 그대로 두기.
- 오른쪽 아래에 결론이나 합계를 두기. 조작 막대가 가린다.

## 9. 출력 계약

- 기본 출력은 단일 HTML 파일이다. 외부 요청은 Pretendard 글꼴뿐이다.
- 수정한 전체 HTML을 한 블록으로 내고, 바꾼 점과 가정한 점을 두 줄 이내로 덧붙인다. "이하 동일"로 줄이지 않는다.
- 사용자에게 하는 말은 `~습니다`로, 슬라이드 글은 `~함`과 `~임`으로 쓴다.

### 9.1 점검표
1. `.slide`가 요청한 장 수와 같고 첫 장에만 `active`가 있는가.
2. 본문 장마다 `data-hd` 세 개가 있고 위치가 같은가.
3. 제목이 한 줄, 한 주장이고 숫자가 있는가.
4. 달의 밝은 면적이 옆 숫자와 같은 비율인가. 방향이 증감과 맞는가.
5. 합계, 비율, 증감률, 날짜와 요일이 모든 장에서 맞는가.
6. 호박색이 장마다 결론 한 곳인가. 색 말고도 숫자나 굵기로 뜻이 전해지는가.
7. 1600×900에서 15px보다 작은 글자가 출처 말고 없는가. 겹치거나 잘린 글자가 없는가.
8. 수치가 있는 장마다 `출처:`가 있는가. 추정치를 밝혔는가.
9. 긴 줄표와 짧은 줄표, 느낌표, 이모지가 없는가.
10. 이웃한 장의 그림이 서로 다른가. 밝은 장이 두세 장인가.
11. 슬라이드 안에 쪽 번호가 없고 오른쪽 아래가 비었는가.
12. 인쇄에서 바탕색이 남고 한 장이 한 쪽인가.

## 10. PPTX 출력 모드

- `python-pptx`로 만들고 크기는 13.333 × 7.5인치다. HTML 1px은 0.6pt, 1cqw는 0.1333인치다. 장을 통째로 그림으로 붙이지 않는다.
- 글꼴은 Pretendard를 라틴과 동아시아 글꼴에 함께 지정한다. 제목 27pt, 부제 14.5pt, 본문 10~12pt, 출처 7pt다.
- 바탕은 어두운 장 `1B1230`, 밝은 장 `F6EEDA`로 장마다 칠한다.
- 달은 `FreeformBuilder`로 그린다. 원을 `--unlit` 색으로 놓고, 밝은 면은 바깥 반원과 명암 경계 반타원 위의 점을 각각 48개 이상 이은 다각형으로 얹는다. 점은 `(±r·cos t, r·sin t)`와 `(±r·(2p - 1)·cos t, r·sin t)`로 계산한다. 작은 달의 바다 무늬는 빼도 된다.
- 표지와 마무리의 큰 달은 정밀 표면만 투명 배경 PNG로 만들어 넣고, 글과 띠의 작은 달은 편집할 수 있는 도형과 글상자로 둔다.
- 06의 선은 PPT 기본 꺾은선 차트로 넣는다. 세로축 최솟값을 출처 줄에 적힌 시작값으로 맞추고 기준선은 값이 모두 같은 두 번째 계열로 넣는다.
- 08의 증감 막대는 기본 누적 세로 막대 차트로 넣는다. 투명한 받침 계열과 증가, 감소, 합계 계열로 나눈다. 일반 막대도 기본 차트로 넣고 축은 0에서 시작한다.
- 02, 04, 06, 07, 08, 09의 표는 PPT 기본 표로 만든다. 세로 테두리를 없애고 가로줄은 0.75pt다. 달 도형은 표의 칸 위에 맞춰 얹는다.
- 05의 비중 조각과 07의 호는 자유형 도형이다. 옆의 금액과 비중은 기본 표로 두어 고칠 수 있게 한다.
- 파일 이름은 `moon-almanac-주제.pptx`다. §4와 §9.1을 그대로 적용한다.

## 11. 우선순위

1. 사실과 숫자의 정확성. 그림을 살리려고 값을 바꾸지 않는다.
2. 사용자가 명시한 요구. 디자인을 바꿔 달라고 한 부분만 바꾼다.
3. 밝은 면적 = 값, 방향 = 증감이라는 약속과 색, 글꼴, 격자.
4. §4의 문장 규칙.
5. 장식과 표면의 세밀함. 자리나 속도가 모자라면 가장 먼저 줄인다.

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
<title>월별 연간 리뷰 - AI ROASTING</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css">
<style>
:root { --eggplant: #1B1230; --ground: #120B22; --umbra: #33275A; --rim: #75669B; --haze: #B3A6CD; --moonlight: #F3E9CF; --page: #F6EEDA; --glow: #FFFBEE; --amber: #F5B841; --dusk: #564872; --crease: #CDBFA6; --face: 'Pretendard Variable', Pretendard, 'Apple SD Gothic Neo', system-ui, sans-serif; }
*, *::before { margin: 0; padding: 0; box-sizing: border-box; }
body { background: var(--eggplant); color: var(--moonlight); font-family: var(--face); font-variant-numeric: tabular-nums; word-break: keep-all; -webkit-font-smoothing: antialiased; }
.slide { position: absolute; inset: 0; opacity: 0; visibility: hidden; overflow: hidden; background: var(--sky); color: var(--fg); }
.slide.active { opacity: 1; visibility: visible; }
.night { --sky: var(--eggplant); --fg: var(--moonlight); --dim: var(--haze); --hair: #4A3D6B; --lit: var(--moonlight); --unlit: var(--umbra); --limb: var(--rim); --mark: var(--amber); }
.dawn { --sky: var(--page); --fg: var(--eggplant); --dim: var(--dusk); --hair: var(--crease); --lit: var(--glow); --unlit: var(--eggplant); --limb: var(--eggplant); --mark: var(--eggplant); }
.folio { position: absolute; left: 5cqw; right: 5cqw; top: 3.2cqh; display: flex; justify-content: space-between; font-size: 0.95cqw; font-weight: 600; color: var(--dim); }
.claim { position: absolute; left: 5cqw; width: 90cqw; top: 7.1cqh; font-size: 2.8cqw; font-weight: 800; line-height: 1.2; letter-spacing: -0.03em; white-space: nowrap; }
.scope { position: absolute; left: 5cqw; width: 90cqw; top: 14.4cqh; font-size: 1.5cqw; font-weight: 700; line-height: 1.25; letter-spacing: -0.015em; white-space: nowrap; }
.field { position: absolute; left: 5cqw; right: 5cqw; top: 23.1cqh; bottom: 9.8cqh; }
.field > svg { display: block; width: 100%; height: 100%; overflow: visible; }
.origin { position: absolute; left: 5cqw; bottom: 3.6cqh; width: 74cqw; font-size: 0.75cqw; line-height: 1.5; color: var(--dim); }
svg text { font-family: var(--face); fill: var(--fg); letter-spacing: -0.01em; }
svg .dim { fill: var(--dim); }
svg .mark { fill: var(--mark); }
svg .clear { paint-order: stroke; stroke: var(--sky); stroke-width: 9px; stroke-linejoin: round; }
svg .onlit { fill: var(--eggplant); }
.fullsky { position: absolute; inset: 0; width: 100%; height: 100%; }
.cover-text { position: absolute; left: 5cqw; top: 8cqh; height: 64cqh; width: 34cqw; display: flex; flex-direction: column; }
.firm { font-size: 1.35cqw; font-weight: 700; }
.cover-title { margin-top: auto; font-size: 6.3cqw; font-weight: 800; line-height: 1.08; letter-spacing: -0.045em; }
.cover-line { margin-top: 3cqh; font-size: 1.5cqw; font-weight: 700; line-height: 1.45; }
.cover-date { margin-top: 1.2cqh; margin-bottom: 3cqh; font-size: 1.05cqw; font-weight: 500; color: var(--dim); }
.phasebook { height: 100%; display: grid; grid-template-rows: 5.2cqh repeat(5, 1fr); }
.pb-row { display: grid; grid-template-columns: 17cqw 10cqw 10cqw 15cqw 14cqw 1fr; align-items: center; border-top: 1px solid var(--hair); }
.pb-row:first-child { border-top: 0; font-size: 0.98cqw; font-weight: 600; color: var(--dim); }
.pb-name { font-size: 1.45cqw; font-weight: 700; }
.pb-name small { font-size: 0.95cqw; font-weight: 500; color: var(--dim); margin-left: 0.5cqw; }
.pb-num { font-size: 1.6cqw; font-weight: 500; text-align: right; padding-right: 3.4cqw; }
.pb-row:first-child .pb-num { font-size: inherit; font-weight: 600; }
.pb-moon { display: flex; align-items: center; gap: 1cqw; font-size: 1.95cqw; font-weight: 700; }
.pb-moon svg { width: 5.2cqw; height: 5.2cqw; flex: none; overflow: visible; }
.pb-moon.past { font-size: 1.3cqw; font-weight: 500; color: var(--dim); }
.pb-moon.past svg { width: 3.4cqw; height: 3.4cqw; }
.pb-moon b { font-weight: 800; padding: 0.1cqw 0.5cqw; margin-left: -0.5cqw; }
.pb-row.lead .pb-moon b { background: var(--amber); }
.pb-note { font-size: 1.1cqw; font-weight: 500; line-height: 1.45; }
.ending { position: absolute; left: 45cqw; right: 5cqw; top: 9cqh; bottom: 11cqh; display: flex; flex-direction: column; }
.end-title { font-size: 3.3cqw; font-weight: 800; line-height: 1.25; letter-spacing: -0.035em; }
.end-line { margin-top: 2.4cqh; font-size: 1.5cqw; font-weight: 700; }
.asks { margin-top: auto; }
.ask { display: grid; grid-template-columns: 10.5cqw 1fr; padding: 2.5cqh 0; border-top: 1px solid var(--hair); }
.ask-day { font-size: 1.5cqw; font-weight: 800; }
.ask-day small { display: block; margin-top: 0.6cqh; font-size: 1cqw; font-weight: 500; color: var(--dim); }
.ask:first-child .ask-day { color: var(--amber); }
.ask-what { font-size: 1.5cqw; font-weight: 700; }
.ask-what small { display: block; margin-top: 0.6cqh; font-size: 1.05cqw; font-weight: 500; color: var(--dim); }
.tripwire { border-top: 1px solid var(--hair); padding-top: 2.4cqh; font-size: 1.1cqw; font-weight: 500; line-height: 1.5; }
@media print { .slide { position: relative; inset: auto; width: 1600px; height: 900px; opacity: 1; visibility: visible; container-type: size; break-after: page; } .slide:last-of-type { break-after: auto; } .sl-nav { display: none !important; } }
</style>
<style id="sl-169">
html, body { height: 100%; }
.sl-frame {
position: fixed; inset: 0; margin: auto;
width: min(100vw, calc(100vh * 16 / 9));
height: min(100vh, calc(100vw * 9 / 16));
container-type: size;
contain: layout;
overflow: hidden;
}
html:fullscreen, html:fullscreen body { background: #000 !important; background-image: none !important; }
html:-webkit-full-screen, html:-webkit-full-screen body { background: #000 !important; background-image: none !important; }
html:fullscreen body::before, html:fullscreen body::after { display: none !important; }
html:-webkit-full-screen body::before, html:-webkit-full-screen body::after { display: none !important; }
@media print { html, body, body * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; } }
@page { size: 1600px 900px; margin: 0; }
@media print {
.sl-frame { position: static; width: auto; height: auto; overflow: visible; container-type: normal; }
}
</style>
<style id="sl-fit">
@media screen {
html.sl-fit:not(.sl-scroll) .sl-frame { left: 50% !important; top: 50% !important; right: auto !important; bottom: auto !important; margin: -450px 0 0 -800px !important; width: 1600px !important; height: 900px !important; transform: scale(var(--sl-k, 1)) !important; transform-origin: 50% 50% !important; }
html.sl-fit-cell.sl-scroll body { overflow-x: clip !important; }
html.sl-fit-cell.sl-scroll .sl-frame { width: 1600px !important; margin: 0 calc(50% - 800px) !important; }
html.sl-fit-cell.sl-scroll .sl-cell { width: 1600px; height: 900px; aspect-ratio: auto; transform: scale(var(--sl-kc, 1)); transform-origin: 50% 0; margin-bottom: calc(900px * (var(--sl-kc, 1) - 1)); }
}
</style>
<script id="sl-fit-js">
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
<section class="slide night active" data-id="cover" data-hd-skip>
  <svg class="fullsky" id="art-cover" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" role="img" aria-label="밝은 면적이 80%인 큰 달과 열두 달의 달성률 위상"></svg>
  <div class="cover-text">
    <p class="firm">마루결 린넨</p>
    <h1 class="cover-title">2026 월별<br>연간 리뷰</h1>
    <p class="cover-line">매출 192억 원으로 목표의 80%를 달성함</p>
    <p class="cover-date">2027년 1월 8일(금) 경영회의 보고</p>
  </div>
</section>
<section class="slide dawn" data-id="summary">
  <div class="folio"><span>핵심 요약</span><span>마루결 린넨 2026 연간 리뷰</span></div>
  <h2 class="claim" data-hd="title">매출은 목표 240억 원의 80%인 192억 원에 그침</h2>
  <p class="scope" data-hd="sub">핵심 지표 5개의 목표, 실적, 달성률(2026년 연간, 2025년 달성률 비교)</p>
  <div class="field" data-hd="body"><div class="phasebook" id="phasebook"></div></div>
  <p class="origin">주: 달의 밝은 면적이 달성률임. 2026년 달은 왼쪽이 밝으면 2025년보다 하락, 오른쪽이 밝으면 상승을 나타냄. 출처: 경영관리팀 2026년 결산 가집계(2027년 1월 5일 기준)</p>
</section>
<section class="slide night" data-id="months">
  <div class="folio"><span>월별 실적</span><span>마루결 린넨 2026 연간 리뷰</span></div>
  <h2 class="claim" data-hd="title">월 매출 달성률은 4월 44%에서 12월 105%로 회복됨</h2>
  <p class="scope" data-hd="sub">월별 매출 달성률과 실적(%, 억 원, 2026년 1~12월)</p>
  <div class="field" data-hd="body"><svg id="art-months" viewBox="0 0 1440 604" role="img" aria-label="열두 달의 매출 달성률"></svg></div>
  <p class="origin">주: 밝은 면적이 달성률이고 100%를 넘으면 고리를 두름. 왼쪽이 밝으면 전월보다 하락, 오른쪽이 밝으면 상승(1월은 2025년 12월 97% 대비). 출처: 경영관리팀 월 결산</p>
</section>
<section class="slide night" data-id="quarters">
  <div class="folio"><span>분기 비교</span><span>마루결 린넨 2026 연간 리뷰</span></div>
  <h2 class="claim" data-hd="title">2분기 부족액 27.5억 원이 연간 부족액의 57%임</h2>
  <p class="scope" data-hd="sub">분기별 매출 목표, 실적, 부족액(억 원, 2026년)</p>
  <div class="field" data-hd="body"><svg id="art-quarters" viewBox="0 0 1440 604" role="img" aria-label="분기별 목표와 매출 비교"></svg></div>
  <p class="origin">주: 달 전체 면적은 분기 목표, 밝은 면적은 매출, 어두운 면적은 부족액임. 네 달의 축척은 같음. 출처: 경영관리팀 월 결산(2026년 1~12월)</p>
</section>
<section class="slide dawn" data-id="causes">
  <div class="folio"><span>원인</span><span>마루결 린넨 2026 연간 리뷰</span></div>
  <h2 class="claim" data-hd="title">부족액 48억 원의 55%는 78일간의 공장 정지에서 발생함</h2>
  <p class="scope" data-hd="sub">매출 부족액의 원인별 금액과 비중(억 원, %, 2026년 연간)</p>
  <div class="field" data-hd="body"><svg id="art-causes" viewBox="0 0 1440 604" role="img" aria-label="매출 부족액의 원인별 비중"></svg></div>
  <p class="origin">주: 원 전체가 부족액 48.0억 원이고 조각의 면적이 비중임. 출처: 경영관리팀 사업장별 납품 기록 분석(2026년 1~12월)</p>
</section>
<section class="slide night" data-id="customers">
  <div class="folio"><span>고객</span><span>마루결 린넨 2026 연간 리뷰</span></div>
  <h2 class="claim" data-hd="title">거래 사업장은 12월 321곳으로 연초 수준을 회복함</h2>
  <p class="scope" data-hd="sub">월말 거래 사업장 수와 월별 신규, 해지(곳, 2026년 1~12월)</p>
  <div class="field" data-hd="body"><svg id="art-customers" viewBox="0 0 1440 604" role="img" aria-label="월말 거래 사업장 수 추이"></svg></div>
  <p class="origin">주: 가로 기준선은 연초 320곳이고 세로축은 <span id="sites-floor">276</span>곳부터 표시함. 출처: 영업본부 계약 대장(2026년 12월 31일 기준)</p>
</section>
<section class="slide night" data-id="options">
  <div class="folio"><span>대안과 비용</span><span>마루결 린넨 2026 연간 리뷰</span></div>
  <h2 class="claim" data-hd="title">두 대책을 병행하면 정지 기간이 78일에서 7일로 줄어들 전망임</h2>
  <p class="scope" data-hd="sub">보일러 고장 시 대안별 정지 기간, 첫 달 납품 유지율, 비용(일, %, 억 원)</p>
  <div class="field" data-hd="body"><svg id="art-options" viewBox="0 0 1440 604" role="img" aria-label="대안별 정지 기간과 비용 비교"></svg></div>
  <p class="origin">주: 현행은 2026년 실적(유지율은 4월 달성률), 나머지는 추정치임. 위탁 협약 비용은 연간, 예비 보일러 비용은 1회 투자액임. 출처: 운영본부 복구 모의 계산(2026년 12월)</p>
</section>
<section class="slide dawn" data-id="target">
  <div class="folio"><span>2027년 목표</span><span>마루결 린넨 2026 연간 리뷰</span></div>
  <h2 class="claim" data-hd="title">2027년 매출 목표는 2026년보다 15% 많은 220.8억 원임</h2>
  <p class="scope" data-hd="sub">2026년 실적 대비 요인별 증감과 분기별 목표(억 원, 2027년 계획)</p>
  <div class="field" data-hd="body"><svg id="art-target" viewBox="0 0 1440 604" role="img" aria-label="2027년 매출 목표의 요인별 증감"></svg></div>
  <p class="origin">주: 막대는 2026년 실적 대비 증감액이며 어두운 막대가 감소임. 출처: 경영관리팀 2027년 사업계획안(2027년 1월 5일)</p>
</section>
<section class="slide night" data-id="schedule">
  <div class="folio"><span>실행 일정</span><span>마루결 린넨 2026 연간 리뷰</span></div>
  <h2 class="claim" data-hd="title">과제 5개 중 3개를 성수기 전인 6월까지 완료할 계획임</h2>
  <p class="scope" data-hd="sub">과제별 월말 누적 계획 진척률(%, 2027년 1~12월)</p>
  <div class="field" data-hd="body"><svg id="art-schedule" viewBox="0 0 1440 604" role="img" aria-label="과제별 월말 계획 진척률"></svg></div>
  <p class="origin">주: 밝은 면적이 월말 누적 진척률이고, 호박색 달이 6월까지 완료하는 과제임. 출처: 운영본부, 영업본부 2027년 실행계획안</p>
</section>
<section class="slide night" data-id="closing" data-hd-skip>
  <svg class="fullsky" id="art-closing" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true"></svg>
  <div class="ending">
    <h2 class="end-title">1월 15일까지<br>정지 대책 예산 7.8억 원의<br>승인이 필요함</h2>
    <p class="end-line">2027년 매출 220.8억 원, 영업이익 15.5억 원 목표의 전제 조건임</p>
    <div class="asks" id="asks"></div>
    <p class="tripwire">월 매출 달성률이 두 달 연속 90%보다 낮으면 다음 달 경영회의에서 목표와 투자 시점을 다시 검토함</p>
  </div>
</section>
</div>
<script>
/* 숫자는 모두 이 블록에만 둔다. 밝은 면적, 막대 높이, 곡선, 합계는 여기에서 계산한다. */
const DATA = {
  /* now: 다루는 해, before: 전년 달성률. 연간 목표와 실적은 months를 더해 계산한다. */
  year: { now: 2026, before: 0.92 },
  /* suffix와 digits는 월별 값에, total과 amount는 분기와 연간 합계의 이름과 단위에 쓴다. 가동률처럼 더할 수 없는 비율이면 suffix를 '%'로 하고
     base에 달마다 100%에 해당하는 양(예: 객실 수 x 일수)을 넣는다. 그러면 연간과 분기 값은 비율 x base로 계산한다. */
  words: { cover: '월별 매출 달성률', real: '매출', goal: '목표', suffix: '', digits: 1, total: '매출', amount: '억 원', amountDigits: 1 },
  base: null,
  keyMonth: 12, /* 월별 장에서 호박색으로 강조할 달 */
  /* 월: [목표, 매출, 그달의 일] 단위 억 원 */
  months: [[18, 17.1, '정기 점검 연기'], [17, 15.3, '신규 계약 5곳'], [19, 13.3, '12일 남부 공장 정지'], [19, 8.4, '해지 18곳'], [20, 10.6, '29일 공장 재가동'], [21, 13.5, '보일러 교체 완료'], [22, 16.8, '성수기 납품 확대'], [23, 18.9, '신규 계약 9곳'], [21, 18.5, '신규 계약 10곳'], [21, 19.7, '신규 계약 11곳'], [20, 20.0, '월 목표 달성'], [19, 19.9, '목표보다 0.9억 원 많음']],
  lastDecember: 0.97,
  /* 지표: 이름, 단위, 2026 목표, 2026 실적, 2025 목표, 2025 실적, 자릿수, 해석 */
  measures: [
    ['매출', '억 원', 240.0, 192.0, 220.0, 202.4, 1, '2025년 202.4억 원보다 5.1% 감소함'],
    ['영업이익', '억 원', 24.0, 9.6, 22.0, 20.2, 1, '영업이익률이 10.0%에서 5.0%로 하락함'],
    ['거래 사업장', '곳, 연말', 360, 321, 330, 320, 0, '6월 284곳까지 줄었다가 12월에 회복함'],
    ['신규 계약', '곳', 120, 78, 100, 96, 0, '공장 정지 기간인 3~5월 계약은 6곳임'],
    ['에너지 절감액', '억 원', 2.0, 1.9, 1.5, 1.1, 1, '6월에 교체한 고효율 보일러의 효과임']
  ],
  quarterNotes: ['3월 12일 공장 정지', '5월 28일까지 정지 지속', '성수기 납품 재개', '11월부터 월 목표 달성'],
  /* 원인: 이름, 억 원, 설명 */
  causes: [['공장 정지', 26.4, '3월 12일부터 5월 28일까지 남부 공장 납품이 중단됨'], ['고객 이탈', 12.0, '해지 77곳 중 50곳이 3~6월에 집중됨'], ['신규 계약 부진', 7.2, '계약 목표 120곳 중 78곳만 체결함'], ['단가 인하', 2.4, '해지를 막기 위해 일부 사업장 단가를 낮춤']],
  sites: { start: 320, joined: [6, 5, 3, 1, 2, 4, 7, 9, 10, 11, 10, 10], left: [4, 3, 9, 18, 15, 8, 4, 3, 3, 3, 3, 4], unit: '곳', words: ['신규', '해지', '연초'] },
  /* 대안: 이름, 정지 일수, 첫 달 납품 유지율, 비용 글자. 권하는 안을 마지막에 둔다. */
  options: [['현행 유지', 78, 0.44, '추가 비용 없음'], ['위탁 협약', 45, 0.65, '연 1.8억 원'], ['예비 보일러', 21, 0.60, '6.0억 원'], ['두 대책 병행', 7, 0.90, '7.8억 원']],
  steps: [['정지 손실 회복', 17.6], ['2026년 계약 연간 반영', 8.4], ['2027년 신규 계약', 6.0], ['단가 인하 연간 반영', -3.2]],
  profit: { goal: 15.5, note: '2분기 증가분 20.3억 원은 정지가 없는 조건의 계획임' },
  optionHead: ['대안', '첫 달 납품 유지율', '비용'],
  optionDays: '고장일부터 전체 납품 재개까지 걸린 일수',
  optionNote: '병행 비용은 2026년 정지 손실 26.4억 원의 30% 수준임',
  nextQuarters: [47.5, 52.8, 59.5, 61.0],
  /* 과제: 이름, 담당과 완료 기준, 시작 월, 월말 누적 진척률(%) */
  tasks: [['위탁 세탁 협약', '운영본부, 2개사 계약', 1, [30, 70, 100]], ['예비 보일러 구축', '운영본부, 남부 공장 1기', 1, [10, 25, 45, 65, 85, 100]], ['이탈 사업장 재계약 제안', '영업본부, 50곳', 2, [20, 40, 60, 80, 100]], ['단가표 개편', '경영관리팀, 전 사업장', 4, [15, 30, 50, 70, 85, 100]], ['신규 계약', '영업본부, 100곳', 1, [5, 10, 18, 26, 35, 45, 55, 65, 75, 85, 93, 100]]],
  season: { from: 7, to: 8, label: '성수기' },
  asks: [['1월 15일(금)', '이사회', '정지 대책 예산 7.8억 원 승인', '예비 보일러 6.0억 원, 위탁 협약 연 1.8억 원'], ['2월 1일(월)', '영업본부장', '이탈 사업장 50곳에 재계약 제안 시작', '3~6월에 해지한 사업장 대상, 6월 말 완료'], ['3월 31일(수)', '운영본부장', '위탁 세탁 업체 2개사와 계약 체결', '정지 시 첫 달 납품 유지율 90% 확보 목적']]
};

const $ = id => document.getElementById(id);
const sum = list => list.reduce((a, b) => a + b, 0);
const W = DATA.words, THIS = `${DATA.year.now}년`, NEXT = `${DATA.year.now + 1}년`;
const digits = (v, d) => v.toLocaleString('ko-KR', { minimumFractionDigits: d, maximumFractionDigits: d });
const won = v => digits(v, W.amountDigits);
/* 월 값(칸 0은 목표, 1은 실적)을 더할 수 있는 양으로 바꾼다. */
const amount = (i, k) => DATA.months[i][k] * (DATA.base ? DATA.base[i] / 100 : 1);
const span = (from, count, k) => sum(Array.from({ length: count }, (_, i) => amount(from + i, k)));
const YEAR = { goal: span(0, 12, 0), sales: span(0, 12, 1) };
/* 눈금 간격: 1, 2, 5에 10의 거듭제곱을 곱한 값 가운데 v 이상인 가장 작은 값 */
const tidy = v => { const p = 10 ** Math.floor(Math.log10(v)); return [1, 2, 5, 10].find(k => k * p >= v - 1e-9) * p; };
const pct = (v, d = 0) => (v * 100).toFixed(d) + '%';
function put(parent, name, attrs, text) {
  const node = document.createElementNS('http://www.w3.org/2000/svg', name);
  for (const key in attrs) node.setAttribute(key, attrs[key]);
  if (text != null) node.textContent = text;
  return parent.appendChild(node);
}
/* 글자: size는 viewBox 단위(1600x900에서 1px), at은 start, middle, end */
function say(g, x, y, text, size = 17, weight = 500, tone = '', at = 'start') {
  return put(g, 'text', { x, y, class: tone, style: `font-size:${size}px;font-weight:${weight};text-anchor:${at}` }, text);
}
const line = (g, x1, y1, x2, y2, color = 'var(--hair)', width = 1, dash = '') => put(g, 'path', { d: `M${x1} ${y1}L${x2} ${y2}`, fill: 'none', stroke: color, 'stroke-width': width, 'stroke-dasharray': dash });

/* 달의 면을 명암 경계로 자른 조각. a와 b는 왼쪽 끝에서 잰 누적 면적(0~1)이고, 조각의 넓이는 정확히 원의 (b - a)배다.
   명암 경계는 세로 반지름이 r, 가로 반지름이 r x |2p - 1|인 반타원이라 왼쪽 넓이가 원의 p배가 된다. */
function sliver(r, a, b) {
  const edge = (p, down) => { const k = 2 * p - 1; return `A${Math.abs(k) * r} ${r} 0 0 ${(k > 0) === down ? 1 : 0} 0 ${down ? r : -r}`; };
  return `M0 ${-r}${edge(b, true)}${edge(a, false)}Z`;
}

/* 달 표면. 실제 달의 바다 위치(경도, 위도, 반지름 도, 짙기)를 정사영으로 옮기고 잔결을 섞어 등고면으로 그린다. */
const SEAS = [[-16, 33, 19, 1], [17, 28, 12, 1], [31, 9, 14, 1], [59, 17, 9, 1.05], [51, -8, 12, 0.9], [35, -15, 7, 0.9], [-57, 20, 21, 0.95], [-48, 3, 18, 0.95], [-39, -24, 8, 1], [-17, -21, 12, 0.85], [-24, -9, 9, 0.85], [-31, 8, 11, 0.8], [4, 13, 6, 0.75], [-26, 57, 6, 0.7], [-8, 58, 6, 0.7], [10, 57, 6, 0.7], [27, 54, 5, 0.6], [-70, 38, 11, 0.7], [87, -2, 7, 0.6]];
const PITS = [[-11, -43, 2.8], [-20, 10, 2.4], [-38, 8, 1.6], [-47, 24, 2.2], [-14, -58, 4.6], [61, -9, 3], [26, -11, 2.8], [-2, -9, 3.2], [5, -33, 3.2], [-39, -18, 2.6], [16, -41, 3], [64, 26, 3.6], [44, 47, 2.6], [17, 50, 2.6], [-9, 52, 3.2], [57, 46, 3.4], [35, -25, 3.2]];
const rad = Math.PI / 180;
const globe = (lon, lat) => [Math.cos(lat * rad) * Math.sin(lon * rad), -Math.sin(lat * rad), Math.cos(lat * rad) * Math.cos(lon * rad)];
function dice(seed) { return () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }; }
const mottle = (() => {
  const roll = dice(77), cells = Array.from({ length: 4096 }, roll), ease = t => t * t * (3 - 2 * t);
  const at = (x, y) => cells[(y & 63) * 64 + (x & 63)];
  const flat = (x, y) => { const i = Math.floor(x), j = Math.floor(y), u = ease(x - i), v = ease(y - j); return (at(i, j) * (1 - u) + at(i + 1, j) * u) * (1 - v) + (at(i, j + 1) * (1 - u) + at(i + 1, j + 1) * u) * v; };
  return (x, y, layers) => { let total = 0, size = 0.5, step = 1; for (let k = 0; k < layers; k++) { total += size * (flat(x * step + 31, y * step + 17) - 0.5); size /= 2; step *= 2.1; } return total * 2; };
})();
function shade(u, v, layers) {
  const wu = u + 0.075 * mottle(u * 5, v * 5, layers), wv = v + 0.075 * mottle(u * 5 + 9, v * 5 + 4, layers);
  const z = Math.sqrt(Math.max(0, 1 - wu * wu - wv * wv)); let deep = 0;
  for (const [lon, lat, size, force] of SEAS) {
    const [a, b, c] = globe(lon, lat), gap = Math.acos(Math.max(-1, Math.min(1, a * wu + b * wv + c * z))) / rad;
    deep = Math.max(deep, force / (1 + Math.exp((gap - size) / 1.9)));
  }
  return deep * (0.86 + 0.42 * mottle(u * 8, v * 8, layers)) + 0.17 * mottle(u * 12 + 3, v * 12, layers);
}
/* 격자에서 같은 짙기의 선을 따라 닫힌 고리를 만든다. */
function contour(grid, n, level, r) {
  const val = (i, j) => (i < 0 || j < 0 || i > n || j > n ? -1 : grid[j * (n + 1) + i]), next = new Map(), spot = new Map();
  const cut = (i, j, k, m) => { const id = `${i},${j},${k},${m}`, p = val(i, j), t = (level - p) / (val(k, m) - p); spot.set(id, (((i + (k - i) * t) / n * 2 - 1) * r).toFixed(1) + ' ' + (((j + (m - j) * t) / n * 2 - 1) * r).toFixed(1)); return id; };
  for (let j = -1; j <= n; j++) for (let i = -1; i <= n; i++) {
    const ring = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]], on = ring.map(([a, b]) => val(a, b) > level), ins = [], outs = [];
    for (let k = 0; k < 4; k++) { const m = (k + 1) % 4; if (on[k] === on[m]) continue; const [a, b] = ring[k], [c, d] = ring[m]; (on[k] ? outs : ins).push(a < c || b < d ? cut(a, b, c, d) : cut(c, d, a, b)); }
    outs.forEach((p, k) => next.set(p, ins[k]));
  }
  let path = '';
  for (const start of [...next.keys()]) { let p = start; const loop = []; while (next.has(p)) { loop.push(spot.get(p)); const q = next.get(p); next.delete(p); p = q; } if (loop.length > 7) path += 'M' + loop.join('L') + 'Z'; }
  return path;
}
/* 표면 무늬 하나를 그린다. fine이 참이면 큰 달용(촘촘한 등고면, 분화구, 빛줄기)이다. */
function surface(g, r, fine) {
  const n = fine ? 210 : 72, grid = new Float32Array((n + 1) * (n + 1));
  for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) grid[j * (n + 1) + i] = shade(i / n * 2 - 1, j / n * 2 - 1, fine ? 5 : 2);
  const tones = fine ? [[0.05, '#EADFC4'], [0.16, '#DFD2B7'], [0.32, '#CDBEA6'], [0.5, '#B9A996'], [0.68, '#A69688'], [0.84, '#93837C'], [0.97, '#83736F']] : [[0.3, '#DACCB2'], [0.62, '#BBAB98']];
  for (const [level, color] of tones) put(g, 'path', { d: contour(grid, n, level, r), fill: color, 'fill-rule': 'evenodd', stroke: fine ? '#7A6A6A' : 'none', 'stroke-width': 0.5, 'stroke-opacity': 0.35 });
  if (!fine) return;
  const roll = dice(4242), spin = (cx, cy, count, long) => { let d = ''; for (let k = 0; k < count; k++) { const a = (k + roll() * 0.8) / count * 2 * Math.PI, far = long * (0.12 + 0.88 * roll() * roll()) * r, w = r * (0.002 + roll() * 0.0045), c = Math.cos(a), s = Math.sin(a), near = r * 0.03; d += `M${cx + c * near - s * w} ${cy + s * near + c * w}L${cx + c * far} ${cy + s * far}L${cx + c * near + s * w} ${cy + s * near - c * w}Z`; } put(g, 'path', { d, fill: '#FBF4E1', 'fill-opacity': 0.34 }); };
  [[-11, -43, 70, 1.15], [-20, 10, 44, 0.34], [-38, 8, 34, 0.24], [-47, 24, 30, 0.22]].forEach(([lon, lat, count, long]) => { const [x, y] = globe(lon, lat); spin(x * r, y * r, count, long); });
  const pits = PITS.slice();
  while (pits.length < 620) { const lon = roll() * 168 - 84, lat = Math.asin(roll() * 1.96 - 0.98) / rad, [u, v] = globe(lon, lat); const size = 0.4 + 2.5 * Math.pow(roll(), 5); if ((shade(u, v, 2) < 0.3 || roll() < 0.12) && !pits.some(p => { const [a, b] = globe(p[0], p[1]); return Math.hypot(a - u, b - v) < (p[2] + size) * rad * 0.92; })) pits.push([lon, lat, size]); }
  let bowl = '', dark = '', bright = '';
  for (const [lon, lat, size] of pits) {
    const [x, y, z] = globe(lon, lat), a = size * rad * r, b = a * Math.max(0.16, z), turn = Math.atan2(y, x) / rad + 90, px = x * r, py = y * r;
    const tip = t => { const c = Math.cos(t), s = Math.sin(t), q = turn * rad; return [px + a * c * Math.cos(q) - b * s * Math.sin(q), py + a * c * Math.sin(q) + b * s * Math.cos(q)]; };
    const at = t => tip(t).map(q => q.toFixed(1)).join(' '), west = Math.PI - turn * rad;
    /* 빛을 등진 안쪽 벽과 빛을 받는 안쪽 벽을 초승달 모양으로 칠한다. */
    const wall = mid => { let out = [], back = []; for (let k = -7; k <= 7; k++) { const t = mid + k * Math.PI / 15, [ex, ey] = tip(t), thin = 1 - 0.34 * Math.cos(k * Math.PI / 15); out.push(ex.toFixed(1) + ' ' + ey.toFixed(1)); back.unshift((px + (ex - px) * thin).toFixed(1) + ' ' + (py + (ey - py) * thin).toFixed(1)); } return 'M' + out.concat(back).join('L') + 'Z'; };
    bowl += 'M' + Array.from({ length: 20 }, (_, k) => at(k * Math.PI / 10)).join('L') + 'Z'; dark += wall(west); bright += wall(west + Math.PI);
  }
  put(g, 'path', { d: bowl, fill: '#8C7C78', 'fill-opacity': 0.26 });
  put(g, 'path', { d: dark, fill: '#5E4E5A', 'fill-opacity': 0.62 });
  put(g, 'path', { d: bright, fill: '#FFFDF4', 'fill-opacity': 0.85 });
}
const vault = put(document.body, 'svg', { width: 0, height: 0, style: 'position:absolute', 'aria-hidden': 'true' });
surface(put(vault, 'g', { id: 'tiny-sea' }), 100, false);

/* 달 하나. share는 밝은 면적 비율, up이 참이면 오른쪽이 밝다(직전보다 상승). 1을 넘으면 보름달에 고리를 두른다. */
let moons = 0;
function moon(g, x, y, r, share, up = true, { ring = share > 1.0005, ringColor = 'var(--fg)', fine = false, hot = false } = {}) {
  const spot = put(g, 'g', { transform: `translate(${x} ${y})`, 'data-share': share }), id = 'lit-' + (++moons), f = Math.min(1, Math.max(0, share));
  put(spot, 'circle', { r, fill: 'var(--unlit)' });
  const lit = f === 0 ? '' : f === 1 ? sliver(r, 0, 1) : up ? sliver(r, 1 - f, 1) : sliver(r, 0, f);
  put(put(spot, 'clipPath', { id }), 'path', { d: lit });
  put(spot, 'path', { d: lit, fill: hot ? 'var(--amber)' : 'var(--lit)', class: 'lit' });
  const skin = put(spot, 'g', { 'clip-path': `url(#${id})` });
  if (fine) surface(skin, r, true);
  else put(skin, 'use', { href: '#tiny-sea', transform: `scale(${r / 100})`, opacity: hot ? 0.4 : 0.75 });
  put(spot, 'circle', { r, fill: 'none', stroke: 'var(--limb)', 'stroke-width': r > 60 ? 1.5 : 1.2 });
  if (ring) put(spot, 'circle', { r: r + Math.max(5, r * 0.09), fill: 'none', stroke: ringColor, 'stroke-width': 2.2 });
  return spot;
}
const rates = DATA.months.map(([goal, sales]) => sales / goal);
const rose = rates.map((v, i) => v >= (i ? rates[i - 1] : DATA.lastDecember));

(function cover() {
  const g = $('art-cover'), share = YEAR.sales / YEAR.goal, R = 545, cx = 1140, cy = 372, up = share >= DATA.year.before, f = Math.min(1, share);
  const glow = put(put(g, 'defs', {}), 'radialGradient', { id: 'limb-fade', gradientUnits: 'userSpaceOnUse', cx: 0, cy: 0, r: R });
  [[0.6, 0], [0.88, 0.1], [1, 0.42]].forEach(([offset, o]) => put(glow, 'stop', { offset, 'stop-color': '#3A2A4C', 'stop-opacity': o }));
  const big = moon(g, cx, cy, R, share, up, { fine: true });
  put(big, 'path', { d: up ? sliver(R, 1 - f, 1) : sliver(R, 0, f), fill: 'url(#limb-fade)' });
  /* 명암 경계 쪽으로 갈수록 짙어지는 그늘. 경계선의 위치는 바뀌지 않는다. */
  for (let k = 1; f < 1 && k <= 22; k++) put(big, 'path', { d: (w => up ? sliver(R, 1 - f, 1 - f + w) : sliver(R, f - w, f))(Math.min(f, 0.15 * Math.pow(k / 22, 1.8))), fill: '#2A1C40', 'fill-opacity': 0.055 });
  put(g, 'path', { d: 'M0 690H1600V900H0Z', fill: 'var(--ground)' });
  line(g, 0, 690, 1600, 690, 'var(--rim)', 1.2);
  say(g, 80, 787, W.cover, 20, 700);
  say(g, 80, 815, '밝은 면적 = 달성률', 16, 500, 'dim');
  rates.forEach((v, i) => { const x = 330 + i * 108; moon(g, x, 792, 34, v, rose[i], { ringColor: 'var(--amber)' }); say(g, x, 738, `${i + 1}월`, 16, 600, 'dim', 'middle'); });
})();

(function summary() {
  const book = $('phasebook'), row = (cls, cells) => { const r = document.createElement('div'); r.className = 'pb-row ' + cls; cells.forEach(([c, html]) => { const d = document.createElement('div'); d.className = c; d.innerHTML = html; r.append(d); }); return book.appendChild(r); };
  row('', ['지표', '목표', '실적', `${THIS} 달성률`, `${DATA.year.now - 1}년 달성률`, '해석'].map((t, k) => [k === 1 || k === 2 ? 'pb-num' : '', t]));
  DATA.measures.forEach(([name, unit, goal, real, goal0, real0, d, note], i) => {
    const now = real / goal, past = real0 / goal0;
    const r = row(i ? '' : 'lead', [['pb-name', `${name}<small>${unit}</small>`], ['pb-num', goal.toFixed(d)], ['pb-num', real.toFixed(d)], ['pb-moon', `<svg viewBox="-50 -50 100 100"></svg><b>${pct(now, 1)}</b>`], ['pb-moon past', `<svg viewBox="-50 -50 100 100"></svg><span>${pct(past, 1)}</span>`], ['pb-note', note]]);
    const [a, b] = r.querySelectorAll('svg'); moon(a, 0, 0, 48, now, now >= past); moon(b, 0, 0, 47, past, true);
  });
})();

(function months() {
  const g = $('art-months');
  DATA.months.forEach(([goal, sales, event], i) => {
    const x = 120 + (i % 6) * 240, top = i < 6 ? 0 : 312, end = i + 1 === DATA.keyMonth, r = 88;
    moon(g, x, top + r + 10, r, rates[i], rose[i], { ringColor: 'var(--amber)' });
    say(g, x - 8, top + 232, `${i + 1}월`, 20, 600, 'dim', 'end');
    say(g, x + 4, top + 232, pct(rates[i]), 28, 800, end ? 'mark' : '');
    say(g, x, top + 258, `${W.real} ${digits(sales, W.digits)}${W.suffix} / ${W.goal} ${digits(goal, W.digits)}${W.suffix}`, 16, 500, '', 'middle');
    say(g, x, top + 281, event, 16, 500, 'dim', 'middle');
  });
})();

(function quarters() {
  const g = $('art-quarters'), short = YEAR.goal - YEAR.sales, base = 352;
  const q = [0, 1, 2, 3].map(k => ({ goal: span(k * 3, 3, 0), sales: span(k * 3, 3, 1) })), gaps = q.map(v => v.goal - v.sales), worst = gaps.indexOf(Math.max(...gaps));
  const scale = 161 / Math.sqrt(Math.max(...q.map(v => v.goal)));
  line(g, 0, base + 10, 1440, base + 10, 'var(--rim)', 1.5);
  [W.goal, W.total, '부족'].forEach((t, k) => say(g, 0, 446 + k * 36, t, 17, 600, 'dim'));
  q.forEach((v, k) => {
    const x = 240 + k * 336, r = scale * Math.sqrt(v.goal), share = v.sales / v.goal, hot = k === worst, rate0 = k ? q[k - 1].sales / q[k - 1].goal : 1;
    moon(g, x, base - r, r, share, share >= rate0);
    say(g, x - 120, 403, `${k + 1}분기`, 22, 700); say(g, x + 120, 403, pct(share, 1), 26, 800, '', 'end');
    [won(v.goal), won(v.sales), won(v.goal - v.sales)].forEach((t, m) => { const y = 446 + m * 36; line(g, x - 120, y - 25, x + 120, y - 25); say(g, x + 120, y, t, m === 2 && hot ? 26 : 20, m === 2 ? 800 : 500, m === 2 && hot ? 'mark' : '', 'end'); });
    if (hot) say(g, x - 120, 518, `연간 부족액의 ${pct((v.goal - v.sales) / short)}`, 16, 700, 'mark');
    line(g, x - 120, 533, x + 120, 533); say(g, x - 120, 562, DATA.quarterNotes[k], 17, 500);
  });
})();

(function causes() {
  const g = $('art-causes'), total = sum(DATA.causes.map(c => c[1])), R = 296, disc = put(g, 'g', { transform: `translate(300 302)` });
  const looks = [['var(--amber)', 'onlit'], ['var(--eggplant)', ''], ['#8A7AA6', ''], ['var(--glow)', '']]; let from = 0;
  DATA.causes.forEach(([name, amount, note], i) => {
    const share = amount / total, to = from + share, mid = (from + to) / 2, y = 62 + i * 150;
    put(disc, 'path', { d: sliver(R, from, to), fill: looks[i][0], stroke: 'var(--eggplant)', 'stroke-width': 1.5, 'data-share': share });
    /* 조각 가운데의 한 점에서 설명 줄까지 잇는다. */
    const turn = [-0.02, -0.02, 0.36, 0.62][i] ?? 0.7, py = R * turn, px = (2 * mid - 1) * R * Math.sqrt(1 - turn * turn), sx = 300 + px, sy = 302 + py;
    if (i) { put(g, 'path', { d: `M${sx} ${sy}L640 ${y - 8}H690`, fill: 'none', stroke: i === 1 ? 'var(--page)' : 'none', 'stroke-width': 4 }); put(g, 'path', { d: `M${sx} ${sy}L640 ${y - 8}H690`, fill: 'none', stroke: 'var(--eggplant)', 'stroke-width': 1.5 }); put(g, 'circle', { cx: sx, cy: sy, r: 5, fill: 'var(--page)', stroke: 'var(--eggplant)', 'stroke-width': 1.5 }); }
    else {
      /* 첫 조각의 폭(2R x 비중) 안에 큰 숫자가 들어가도록 위치와 크기를 정한다. */
      const room = 2 * R * share, size = Math.min(84, (room - 48) * 0.44), cx = Math.min(178, 4 + room - 24 - size * 1.13);
      say(g, cx, 292, pct(share), size, 800, 'onlit', 'middle'); say(g, cx, 330, name, Math.max(16, size * 2 / 7), 700, 'onlit', 'middle');
    }
    if (i) line(g, 720, y - 62, 1440, y - 62);
    say(g, 720, y, name, 26, 700); say(g, 720, y + 38, note, 18, 500, 'dim');
    say(g, 1300, y, won(amount), 34, 800, '', 'end'); say(g, 1308, y, W.amount, 17, 500, 'dim'); say(g, 1440, y, pct(share), 26, 700, '', 'end');
    from = to;
  });
})();

(function customers() {
  const g = $('art-customers'), s = DATA.sites, [joinedAs, leftAs, startAs] = s.words, X = i => 150 + i * 113, floor = 430; let now = s.start;
  const ends = s.joined.map((v, i) => (now += v - s.left[i])), low = ends.indexOf(Math.min(...ends)), min = Math.min(s.start, ...ends), max = Math.max(s.start, ...ends), foot = Math.floor(min - (max - min) * 0.2), head = max + (max - min) * 0.05, Y = v => floor - (v - foot) * (floor - 10) / (head - foot), step = tidy((head - foot) / 5), sky = Y(s.start), pts = ends.map((v, i) => [X(i), Y(v)]);
  const ticks = []; for (let v = Math.ceil(foot / step) * step; v < head; v += step) if (v > foot + (max - min) * 0.12 && Math.abs(v - s.start) > step * 0.6) ticks.push(v);
  /* 해지가 가장 많이 몰린 넉 달을 찾아 굵게 표시하고 아래 문장에 쓴다. */
  const packs = s.left.slice(0, 9).map((_, i) => sum(s.left.slice(i, i + 4))), peak = packs.indexOf(Math.max(...packs));
  $('sites-floor').textContent = foot;
  put(g, 'path', { d: `M0 ${sky}H1440V${floor}H0Z`, fill: 'var(--ground)' });
  ticks.forEach(v => { line(g, 60, Y(v), 1440, Y(v), 'var(--hair)', 1, '2 6'); say(g, 0, Y(v) + 5, v, 16, 500, 'dim'); });
  /* 이웃 점 사이를 가로 접선으로 잇는 단조 곡선이라 실제 값보다 높거나 낮은 구간이 생기지 않는다. */
  const rise = pts.map((p, i) => { if (!i || i === pts.length - 1) return 0; const a = p[1] - pts[i - 1][1], b = pts[i + 1][1] - p[1]; return a * b <= 0 ? 0 : 2 * a * b / (a + b) / 113; });
  let curve = `M${pts[0]}`; pts.slice(1).forEach((p, i) => { const q = pts[i]; curve += `C${q[0] + 37.7} ${q[1] + 37.7 * rise[i]} ${p[0] - 37.7} ${p[1] - 37.7 * rise[i + 1]} ${p}`; });
  const id = 'below-line'; put(put(g, 'clipPath', { id }), 'path', { d: `M0 ${sky}H1440V${floor}H0Z` });
  put(g, 'path', { d: `${curve}V${sky}H${X(0)}Z`, fill: 'var(--umbra)', 'clip-path': `url(#${id})` });
  line(g, 60, sky, 1440, sky, 'var(--moonlight)', 1.5); say(g, 0, sky + 5, s.start, 18, 700); say(g, X(5), sky - 14, `${startAs} ${s.start}${s.unit}`, 17, 600, 'dim', 'middle');
  put(g, 'path', { d: curve, fill: 'none', stroke: 'var(--moonlight)', 'stroke-width': 3.5 });
  ends.forEach((v, i) => {
    const last = i === 11, big = last || i === low, before = v - ends[i - 1], after = ends[i + 1] - v, slope = before > 0 && after > 0 ? 1 : before < 0 && after < 0 ? -1 : 0, side = 14 * slope, under = slope || (before < 0 && after > 0);
    put(g, 'circle', { cx: X(i), cy: Y(v), r: last ? 9 : 6, fill: last ? 'var(--amber)' : 'var(--moonlight)', stroke: 'var(--ground)', 'stroke-width': 2 });
    say(g, X(i) + side, Y(v) + (under ? (big ? 36 : 27) : -16), v, last ? 32 : big ? 28 : 18, big ? 800 : 600, last ? 'mark' : '', side > 0 ? 'start' : side < 0 ? 'end' : 'middle');
  });
  [['', 462], [joinedAs, 503], [leftAs, 545]].forEach(([t, y], k) => {
    if (k) line(g, 0, y - 27, 1440, y - 27);
    say(g, 0, y, t, 17, 600, 'dim');
    s.joined.forEach((_, i) => say(g, X(i), y, k ? (k === 1 ? s.joined : s.left)[i] : `${i + 1}월`, k ? 20 : 17, k === 2 && i >= peak && i < peak + 4 ? 800 : 500, k ? '' : 'dim', 'middle'));
  });
  say(g, 0, 594, `연간 ${joinedAs} ${sum(s.joined)}${s.unit}, ${leftAs} ${sum(s.left)}${s.unit}. ${leftAs}의 ${pct(packs[peak] / sum(s.left))}인 ${packs[peak]}${s.unit}이 ${peak + 1}~${peak + 4}월에 발생함`, 17, 600);
})();

(function options() {
  const g = $('art-options'), land = 488, last = DATA.options.length - 1, most = Math.max(...DATA.options.map(o => o[1])), X = d => 24 + d * 826.8 / most;
  put(g, 'path', { d: `M0 ${land}H900V604H0Z`, fill: 'var(--ground)' });
  DATA.options.forEach(([name, days], i) => {
    const w = (X(days) - X(0)) / 2, h = days * 448.5 / most, best = i === last;
    put(g, 'path', { d: `M${X(0)} ${land}A${w} ${h} 0 0 1 ${X(days)} ${land}`, fill: best ? 'var(--amber)' : 'var(--umbra)', 'fill-opacity': best ? 1 : 0.42, stroke: best ? 'var(--amber)' : i ? 'var(--haze)' : 'var(--moonlight)', 'stroke-width': i ? 2 : 3 });
    if (!best) { say(g, X(days / 2), land - h + (i ? 34 : 46), `${name}`, i ? 18 : 22, 600, '', 'middle'); }
    put(g, 'circle', { cx: X(days), cy: land, r: 7, fill: 'var(--moonlight)', stroke: 'var(--ground)', 'stroke-width': 2 });
    say(g, X(days), land + 42, `${days}일`, best ? 32 : 26, 800, best ? 'mark' : '', 'middle');
  });
  line(g, 0, land, 900, land, 'var(--moonlight)', 1.5);
  say(g, X(DATA.options[last][1]) - 44, land + 74, DATA.options[last][0], 18, 700, 'mark'); say(g, 884, land + 98, DATA.optionDays, 16, 500, 'dim', 'end');
  const L = 970; DATA.optionHead.forEach((t, k) => say(g, [L, 1130, 1440][k], 18, t, 16, 600, 'dim', k === 2 ? 'end' : 'start'));
  DATA.options.forEach(([name, , keep, cost], i) => {
    const y = 102 + i * 128, best = i === last; line(g, L, y - 64, 1440, y - 64, best ? 'var(--amber)' : 'var(--hair)', best ? 2 : 1);
    say(g, L, y + 7, name, 20, 700, best ? 'mark' : ''); moon(g, 1176, y, 44, keep, true); say(g, 1236, y + 9, pct(keep), 26, 800); say(g, 1440, y + 7, cost, 19, 600, '', 'end');
  });
  line(g, L, 550, 1440, 550); say(g, L, 584, DATA.optionNote, 18, 600);
})();

(function target() {
  const g = $('art-target'), base = 480, count = DATA.steps.length; let top = 0, run = 0; DATA.steps.forEach(([, v]) => { run += v; top = Math.max(top, run); });
  const unit = 396.8 / top, tick = tidy(top / 4), mark = v => '+' + (+v.toFixed(2)).toLocaleString('ko-KR'), left = Math.max(40, mark(tick * Math.floor(top / tick)).length * 11), gap = (880 - left) / (count + 1), wide = gap - 52, X = i => left + i * gap; let level = 0;
  for (let v = tick; v <= top; v += tick) { line(g, 0, base - v * unit, 850, base - v * unit); say(g, 0, base - v * unit - 8, mark(v), 16, 500, 'dim'); }
  const wrap = (t, x, y) => { const w = t.split(' '), cut = Math.ceil(w.length / 2); [w.slice(0, cut).join(' '), w.slice(cut).join(' ')].forEach((s, k) => say(g, x, y + k * 24, s, 17, 600, '', 'middle')); };
  DATA.steps.forEach(([name, v], i) => {
    const to = level + v, high = Math.max(level, to), x = X(i);
    put(g, 'rect', { x, y: base - high * unit, width: wide, height: Math.abs(v) * unit, fill: v < 0 ? 'var(--eggplant)' : 'var(--glow)', stroke: 'var(--eggplant)', 'stroke-width': 1.8 });
    line(g, x + wide, base - to * unit, X(i + 1), base - to * unit, 'var(--eggplant)', 1.2);
    say(g, x + wide / 2, base - high * unit - 12, (v > 0 ? '+' : '-') + won(Math.abs(v)), 26, 800, 'clear', 'middle'); wrap(name, x + wide / 2, base + 34); level = to;
  });
  put(g, 'rect', { x: X(count), y: base - level * unit, width: wide, height: level * unit, fill: 'var(--amber)', stroke: 'var(--eggplant)', 'stroke-width': 1.8 });
  say(g, X(count) + wide / 2, base - level * unit - 12, '+' + won(level), 32, 800, 'clear', 'middle'); wrap(`${NEXT} 증가액`, X(count) + wide / 2, base + 34);
  line(g, 0, base, 850, base, 'var(--eggplant)', 2.5); say(g, 0, 578, `기준선: ${THIS} ${W.total} ${won(YEAR.sales)}${W.amount}`, 17, 600, 'dim');
  const L = 930, col = [L, 1130, 1290, 1440], past = [0, 1, 2, 3].map(k => span(k * 3, 3, 1));
  const tr = (cells, y, size, weight, tone = '') => cells.forEach((t, k) => say(g, col[k], y, t, k ? size : 19, weight, tone, k ? 'end' : 'start'));
  ['분기', `${THIS} 실적`, `${NEXT} 목표`, '증감'].forEach((t, k) => say(g, col[k], 18, t, 16, 600, 'dim', k ? 'end' : 'start'));
  DATA.nextQuarters.forEach((v, k) => { const y = 88 + k * 84; line(g, L, y - 50, 1440, y - 50); tr([`${k + 1}분기`, won(past[k]), won(v), '+' + won(v - past[k])], y, 26, 600); });
  line(g, L, 374, 1440, 374, 'var(--eggplant)', 2.5); tr(['연간', won(sum(past)), won(sum(DATA.nextQuarters)), '+' + won(sum(DATA.nextQuarters) - sum(past))], 424, 30, 800);
  line(g, L, 462, 1440, 462); say(g, L, 500, `영업이익 목표는 ${won(DATA.profit.goal)}억 원, 영업이익률은 ${pct(DATA.profit.goal / sum(DATA.nextQuarters), 1)}임`, 19, 600);
  say(g, L, 536, DATA.profit.note, 18, 500, 'dim');
})();

(function schedule() {
  const g = $('art-schedule'), X = m => 362 + (m - 1) * 95, rowY = i => 104 + i * 107, s = DATA.season;
  put(g, 'rect', { x: X(s.from) - 47, y: 0, width: (s.to - s.from + 1) * 95, height: 604, fill: 'var(--ground)' });
  say(g, (X(s.from) + X(s.to)) / 2, 18, s.label, 16, 700, '', 'middle');
  for (let m = 1; m <= 12; m++) say(g, X(m), 44, `${m}월`, 17, 600, 'dim', 'middle');
  DATA.tasks.forEach(([name, owner, start, plan], i) => {
    const y = rowY(i), end = start + plan.length - 1; line(g, 0, y - 47, 1440, y - 47);
    say(g, 0, y + 2, name, 21, 700); say(g, 0, y + 30, owner, 16, 500, 'dim');
    line(g, X(start), y - 2, X(end), y - 2, 'var(--rim)', 1.5);
    plan.forEach((p, k) => { const x = X(start + k), early = p === 100 && end < s.from; moon(g, x, y - 2, 27, p / 100, true, { hot: early }); say(g, x, y + 49, p, p === 100 ? 18 : 16, p === 100 ? 800 : 500, early ? 'mark' : p === 100 ? '' : 'dim', 'middle'); });
  });
})();

(function closing() {
  const g = $('art-closing'), big = moon(g, 150, 560, 500, 1, true, { fine: true });
  put(big, 'circle', { r: 500, fill: 'url(#limb-fade)', transform: 'scale(1)' });
  $('asks').innerHTML = DATA.asks.map(([day, who, what, how]) => `<div class="ask"><p class="ask-day">${day}<small>${who}</small></p><p class="ask-what">${what}<small>${how}</small></p></div>`).join('');
})();

/* 장 넘김: 화살표, 스페이스, PageUp과 PageDown, Home과 End, 무대 좌우 누르기 */
(function pager() {
  const stage = document.querySelector('.sl-frame'), pages = Array.from(stage.querySelectorAll('.slide'));
  const last = pages.length - 1, typing = 'input, textarea, select, [contenteditable="true"]';
  let at = 0;
  window.showSlide = n => { at = Math.min(last, Math.max(0, n)); pages.forEach((p, k) => p.classList.toggle('active', k === at)); };
  const jump = { ArrowRight: () => at + 1, ArrowDown: () => at + 1, PageDown: () => at + 1, ' ': () => at + 1, ArrowLeft: () => at - 1, ArrowUp: () => at - 1, PageUp: () => at - 1, Home: () => 0, End: () => last };
  document.addEventListener('keydown', ev => {
    if (!jump[ev.key] || ev.ctrlKey || ev.metaKey || ev.altKey || ev.target.closest?.(typing)) return;
    if (ev.key === ' ' && ev.target.closest?.('button, a')) return;
    ev.preventDefault(); window.showSlide(jump[ev.key]());
  });
  stage.addEventListener('click', ev => {
    if (ev.target.closest('.sl-fs, a, button, [role="button"], ' + typing)) return;
    const box = stage.getBoundingClientRect(); window.showSlide(at + (ev.clientX > box.left + box.width / 2 ? 1 : -1));
  });
})();
</script>
<!-- 슬라이드 조작 바. 그대로 둔다. -->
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
@media print { .sl-cell { display: contents !important; } .sl-nav { display: none !important; } }
</style>
<script>
(function () {
var d = document, root = d.documentElement, W = window;
var bar = d.querySelector('.sl-nav');
var frame = d.querySelector('.sl-frame');
var curEl = bar.querySelector('.sl-nav-cur'), totalEl = bar.querySelector('.sl-nav-total');
var prevBtn = bar.querySelector('.sl-nav-prev'), nextBtn = bar.querySelector('.sl-nav-next'), fsBtn = bar.querySelector('.sl-fs-btn');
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
var C = W.SL_SCROLL || {};
var q = (location.search.match(/[?&]mode=(scroll|slide)\b/) || [])[1];
var canScroll = !!(frame && W.IntersectionObserver && !C.off && q !== 'slide' && (q === 'scroll' || !navigator.webdriver));
var hasFsApi = !!(root.requestFullscreen || root.webkitRequestFullscreen);
var scrollOn = false, fake = false, list = [], cells = [], seen = [], act = null, io = null, cur = 0, aim = -1, aimAt = 0, cellBg = '', moved = false;
if (canScroll) root.classList.add('sl-pending');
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
function mark(s, on) {
if (act) s.classList.toggle(act, on);
s.classList.toggle('sl-seen', on);
}
function reveal(k) {
if (seen[k]) return;
seen[k] = true;
var s = list[k];
var fn = C.reveal ? function () { C.reveal(s, k); } : (C.reveal !== false && typeof W.showSlide === 'function' ? function () { W.showSlide(k); } : null);
if (fn) {
var els = [];
list.forEach(function (el, j) {
els.push(el);
if (j !== k && seen[j]) els.push.apply(els, el.querySelectorAll('[class], [style]'));
});
var snap = els.map(function (el) { return [el.getAttribute('class'), el.getAttribute('style')]; });
var y = W.scrollY, url = location.href;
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
var pending = 0;
function later() { if (!pending) pending = setTimeout(function () { pending = 0; sync(); }, 80); }
if (W.MutationObserver) new MutationObserver(later).observe(frame || d.body, { subtree: true, attributes: true, attributeFilter: ['class', 'style', 'hidden', 'aria-hidden', 'data-active'] });
d.addEventListener('transitionend', later, true);
W.addEventListener('load', sync);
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
