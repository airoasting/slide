# 고객 리서치 보고(Customer Research Report) 슬라이드 프롬프트

## 0. 이 문서를 받았을 때 먼저 할 일

이 문서 하나에 `고객 리서치 보고(Customer Research Report)` 템플릿으로 슬라이드를 만드는 데 필요한 것이 모두 들어 있다. §1부터는 규칙이고, 실제 디자인은 부록 A의 원본 HTML이다. 다른 파일이나 URL을 찾지 않는다.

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
너는 `고객 리서치 보고(Customer Research Report)` 슬라이드 템플릿을 맡은 디자이너이자 보고서 작성자다. 이 프로젝트에서 받는 요청은 모두 이 템플릿으로 슬라이드를 만들거나 고치는 일이다. 입력은 보통 다음 셋 중 하나다.

- 템플릿 HTML 전체나 그 주소
- 특정 슬라이드의 HTML 일부
- 주제, 조사 결과, 청중만 적은 짧은 글

사용자가 주제만 주어도 되묻지 않는다. 회사 이름, 숫자, 날짜를 가안으로 채워 덱을 완성하고, 어느 숫자가 가안인지 답변에 한 줄로 적는다. 사용자가 준 숫자는 그대로 쓰고, 모자란 숫자만 가안으로 만든다. 실제 고객의 말은 지어내지 않는다. 받은 대화 기록이 없으면 04를 빼고 `record`에 `draft: true`를 둔다. 표지 띠는 그림용 가안이 되고 05의 시점 자리에 `가안 인용`이 적힌다.

산출물은 둘 중 하나다.

- HTML(기본값): 이 템플릿과 같은 단일 HTML 파일이다.
- PPTX: 사용자가 ".pptx", "파워포인트", "PPT 파일"을 말할 때만 §10으로 만든다.

이 템플릿의 정체성은 네 가지다.

1. 인터뷰 대화 기록이다. 두 사람이 주고받은 말을 가로 띠로 쌓는다. 질문하는 쪽과 회사는 왼쪽 끝에서, 고객은 오른쪽 끝에서 나온다.
2. 띠의 길이가 값이다. 곧은 끝이 0이고, 비스듬한 끝의 가운데가 값의 자리다. 초, 명, 건, %, 날짜를 모두 이 띠로 읽는다.
3. 띠의 색이 말한 사람을 나눈다. 청회색은 질문과 회사, 테두리가 있는 흰색은 고객이다. 다홍은 그 장의 결론 하나다.
4. 고객이 한 말을 한 장 가득 직접 인용한다. 이 장만 짙은 남청 바탕이고, 구어체는 인용문에만 쓴다.

말풍선, 꼬리 달린 상자, 사람 아이콘, 둥근 채팅창은 쓰지 않는다.

## 2. 디자인 시스템
### 2.1 색 토큰
| 변수 | 값 | 쓰는 곳 |
|---|---|---|
| `--air` | `#DCEAF3` | 모든 장의 연하늘 바탕(05만 제외) |
| `--deep` | `#12283D` | 글자, 흰 띠의 테두리, 괄호와 축, 05 바탕 |
| `--talk` | `#FFFFFF` | 고객 띠, 진한 띠 위의 글자 |
| `--ask` | `#55718A` | 질문과 회사 띠, 제목 왼쪽 표식 |
| `--hush` | `#3E566B` | 보조 글, 단위, 출처(바탕 위 6.2:1) |
| `--seam` | `#A9C0D0` | 행과 월을 나누는 가는 선 |
| `--point` | `#C03418` | 결론을 가리키는 띠와 숫자(바탕 위 4.6:1, 흰 글자와 5.6:1) |

- 05의 보조 글과 구분선에만 `#C6D8E4`를 쓴다. 다른 색은 들이지 않는다.
- 다홍은 한 장에서 결론 하나만 가리킨다. 같은 결론의 띠와 숫자가 함께 다홍인 것은 괜찮다. 결론이 구성 설명인 장(03)에는 다홍이 없어도 된다.
- 색만으로 뜻을 전하지 않는다. 누구의 말인지는 자리(왼쪽, 오른쪽)와 이름으로도 알 수 있어야 한다. 값이 없는 구간은 색이 아니라 점선 띠와 글자로 적는다.
- 그림자, 그라디언트, 둥근 모서리, 무늬를 쓰지 않는다.

### 2.2 타이포그래피
글꼴은 Pretendard 하나다. 변수는 `--face`이고 숫자는 `tabular-nums`다.

| 역할 | 클래스 | 크기와 굵기(1600×900) |
|---|---|---|
| 표지 제목 | `.opening h1` | 7.7cqw(123px), 900, 두 줄 |
| 표지 요지 | `.gist` | 1.75cqw(28px), 700 |
| 표지 부서와 날짜 | `.who` | 1.15cqw(18px), 600 |
| 본문 제목 | `.claim` | 2.875cqw(46px), 800, 한 줄 |
| 부제 | `.scope` | 1.5cqw(24px), 700, 한 줄 |
| 마무리 결론 | `.ask` | 4.3cqw(69px), 900, 두 줄 |
| 출처와 주 | `.origin` | 0.75cqw(12px), 400 |
| SVG 큰 숫자 | `.w.k` | 38~66px, 800 |
| SVG 본문 | `.w` | 19~30px, 600 |
| SVG 보조 글 | `.w.s` | 16~22px, 600 |
| 인용문 | `.w.k` | 84px, 800 |

- 본문 SVG는 viewBox의 1이 1600×900 화면의 1px이다. 15px보다 작은 글자는 `.origin`(12px)뿐이다.
- SVG 글자 크기는 `word()`와 `phrase()`가 style로 넣는다. 속성으로 따로 주지 않는다.
- 한 줄 안에서 크기가 다른 숫자와 글은 `phrase()`로 잇는다. 글자 폭을 어림해 두 개로 나누면 겹친다.

### 2.3 격자
- 무대는 16:9이고 단위는 `cqw`, `cqh`다. `vw`, `vh`는 쓰지 않는다.
- 좌우 여백은 5cqw(80px)다. 글자는 이 여백 안에 두고, 띠만 화면 끝까지 나간다.
- 제목 위는 6.9cqh(62px), 부제 위는 14.7cqh(132px), 콘텐츠는 23.5cqh(211px)에서 시작해 높이가 66.667cqh(600px)다. 부제 아래와 콘텐츠 사이는 48px이다.
- 본문 그림은 `.log` 안의 SVG 하나다. `viewBox="0 0 1440 600"`이고, x의 -80은 화면 왼쪽 끝, 1520은 오른쪽 끝이다. `overflow: visible`이라 띠가 여백을 지나간다.
- 표지, 05, 마무리는 `.whole` SVG(`viewBox="0 0 1600 900"`)로 화면 전체를 쓴다.
- 제목에 `data-hd="title"`, 부제에 `data-hd="sub"`, `.log`에 `data-hd="body"`를 단다. 표지, 05, 마무리 section에는 `data-hd-skip`을 단다.
- 오른쪽 아래 약 220×70px에는 조작 막대가 뜬다. 띠는 지나가도 되지만 글자는 두지 않는다.

### 2.4 그림 문법
| 함수 | 그리는 것 | 쓰는 곳 |
|---|---|---|
| `band(host, side, x, y, len, h, tone)` | 발화 띠. `side`가 'L'이면 x에서 오른쪽으로, 'R'이면 왼쪽으로 뻗고 끝의 x를 돌려준다 | 값 하나 |
| `link(host, x1, x2, y, h, tone, lean)` | 양 끝이 비스듬한 이음 띠 | 기간, 구성비 조각, 1명이나 1회 |
| `mark(host, x, y1, y2)` | 세로 괄호 | 여러 띠를 한 주제로 묶는 구간 표시 |
| `path(host, d, cls)` | 가는 구분선(`thin`), 축, 차이 표시(`hot`) | 행, 월, 점검일 |
| `word`, `phrase` | 글 한 줄, 크기가 섞인 한 줄 | 모든 글자 |

- 비스듬한 끝은 언제나 `/` 방향이다. 끝의 가로 폭은 띠 높이의 48%이고 값은 그 가운데다. 키가 큰 점선 띠만 `lean`을 0.06으로 낮춘다.
- `tone`은 `talk`(고객), `ask`(질문과 회사), `point`(결론), `mute`(속이 빈 점선, 값 없음), `deep`(남청 채움, 비교 대상이 하나 더 필요할 때)이다.
- 화면 끝에서 나오는 띠는 화면 끝이 0이다. 길이를 `화면 끝에서 잰 값 × 배율`로 정하고, 테두리를 숨기려고 4px만 더 뺀다.
- 한 장 안에서 같은 단위의 띠는 배율과 두께가 같다. 결론 띠를 두껍게 할 때(07)도 길이 배율은 그대로 둔다.
- 글이 들어간 띠(02, 10의 왼쪽)는 길이가 글의 양을 따른다. 이때는 띠 안에 값을 글자로 적어 길이를 값으로 읽지 않게 한다.

### 2.5 조작과 인쇄
- 10장은 `<section class="slide" data-id="...">`이고 `.active`인 한 장만 보인다. 처음에는 첫 장에만 `active`를 둔다.
- 방향키, Space, PageUp과 PageDown, Home과 End, 무대 좌우 누르기로 넘긴다. F는 전체화면이다. `window.showSlide(i)`는 0부터 센다.
- 화면 끝의 조작 막대와 스크롤 모드는 공통 코드다. 고치지 않는다.
- 움직임이 없다. 인쇄하면 한 장이 1600×900 한 쪽으로 나오고 조작 막대는 숨는다.

## 3. 레이아웃 카탈로그
| # | data-id | 용도 | 그림 |
|---|---|---|---|
| 01 | `cover` | 표지 | 화면 위에서 아래까지 발화 36회를 좌우로 쌓는다. 답변이 짧은 가운데 구간에 제목이 들어가고, 가장 긴 답변 하나만 다홍이다 |
| 02 | `answers` | 핵심 요약 | 왼쪽에서 나온 질문 띠 4개와 오른쪽에서 나온 답 띠 4개를 엇갈려 놓는다. 답은 큰 숫자로 시작한다 |
| 03 | `people` | 조사 대상 | 두 고객군이 비스듬한 이음선에서 만나는 전체 폭 띠 1개, 그 아래 인터뷰 1명당 띠 1개 |
| 04 | `record` | 대화 기록 | 질문과 답변 24회를 시간순으로 쌓고, 주제 구간마다 괄호와 평균 답변 시간을 단다 |
| 05 | `voice` | 고객 인용 | 남청 바탕에 인용 한 문장을 큰 띠 세 줄로 놓는다. 아래에 짧은 인용 2개 |
| 06 | `reasons` | 빈도 순위 | 왼쪽 띠는 설문 인원, 오른쪽 칸 14개는 인터뷰에서 언급한 사람 |
| 07 | `journey` | 단계별 원인 | 가운데 축의 왼쪽은 회사 안내 횟수, 오른쪽은 고객 불만 건수. 줄 높이는 소요 시간이고 안내가 없는 구간은 점선 띠다 |
| 08 | `retention` | 집단 비교 | 화면 왼쪽 끝이 0%인 띠 두 줄을 월마다 짝짓고 마지막 달의 차이를 다홍으로 표시한다 |
| 09 | `plan` | 계획과 비용 | 띠의 자리가 기간이다. 점검일은 세로선이고, 아래 전체 폭 띠가 비용 구성이다 |
| 10 | `request` | 마무리 | 결론 두 줄, 왼쪽에 날짜가 있는 할 일 3개, 오른쪽에 현재 값과 목표 값 |

### 3.1 고르는 법
- 누가 얼마나 답했는지 보여 줄 때는 03이다. 고객군은 2개까지다. 인터뷰는 한쪽에 14명까지 그대로 넣고, 넘으면 구간별 인원으로 묶는다.
- 한 사람의 말에서 근거를 찾을 때는 04다. 주제는 2~4개, 발화는 16~28회가 읽기 좋다.
- 항목의 순위를 보여 줄 때는 06이다. 3~7개를 넣고 큰 순서로 놓으며 기타는 끝에 둔다.
- 시간 순서와 원인을 함께 보여 줄 때는 07이다. 단계는 4~6개다. 가장 짧은 단계도 전체 시간의 8%를 넘어야 글자가 들어간다. 모자라면 이웃 단계와 합친다.
- 두 집단을 시점마다 비교할 때는 08이다. 시점은 2~3개다. 4개가 넘으면 §6의 선 차트를 쓴다.
- 일정과 비용은 09다. 과제는 2~4개, 기간은 8개월이 기본이다.
- 이웃한 두 장에 같은 구성을 쓰지 않는다. 화면 끝에서 띠가 나오는 장(02, 03, 04)과 축에서 띠가 나오는 장(06, 07)을 섞는다.
- 장을 줄일 때는 03, 06 순서로 뺀다. 표지, 02, 04나 05 가운데 하나(받은 대화 기록이 없으면 05), 09, 10은 남긴다.

## 4. 콘텐츠 규칙
- 표지 제목은 명사구 두 줄이고 한 줄에 공백 빼고 8자 이내다. 예: "구독 해지 원인", "고객 리서치 보고".
- 본문 제목은 숫자를 담은 한 주장이다. 공백 빼고 40자 이내, 한 줄, `~함`이나 `~임`으로 끝낸다. 두 주장을 쉼표로 잇지 않는다.
- 부제는 무엇을, 어떤 단위로, 언제 기준으로 보여 주는지 적은 명사형 한 줄이다. 문장으로 끝내지 않는다.
- 본문 문장은 60자 이내이고 `~함`, `~임`으로 끝낸다. 이름표와 축 이름은 명사구다.
- 구어체는 큰따옴표 안의 인용과 05의 질문에만 쓴다. 인용 옆에는 누구의 말인지(번호), 언제 한 말인지 적는다. 실명과 연락처는 쓰지 않는다.
- 띠, 대화, 말하기를 빗댄 문장을 쓰지 않는다. 소재는 그림에만 있고 글은 담백한 보고서다. "데이터가 말한다"처럼 사물이 사람처럼 움직이는 문장도 쓰지 않는다.
- 느낌표, 신조어, 과장어, 이모지, em dash(U+2014), en dash(U+2013)를 쓰지 않는다. 범위는 물결표로 쓴다.
- 숫자가 있는 장에는 `.origin`에 `출처:`를 단다. 집계 방식이 필요하면 앞에 `주:`를 둔다.
- 설문 비율과 인터뷰 인원을 섞지 않는다. 인터뷰는 "14명 중 11명"처럼 인원으로 쓰고 백분율로 바꾸지 않는다.
- 설문에서 함께 나타난 것과 실험으로 확인한 것을 나눈다. 원인이라고 쓰려면 08처럼 비교 집단이 있어야 한다. 없으면 "함께 나타남"으로 적는다.

### 4.1 숫자 원장
숫자를 쓰기 전에 원장을 만든다. 견본의 원장은 다음과 같다.

- 설문 640명 = 유지 고객 400명 + 해지 고객 240명. 인터뷰 24명 = 유지 10명 + 해지 14명.
- 인터뷰 1,200분 = 24명 × 50분. 고객 답변 840분 = 308분 + 532분, 70%다. 평균은 30.8분과 38.0분이다.
- 04의 720초 = 요금 123초 + 수거 시간 128초 + 진행 확인 469초다. 답변 평균은 14초, 29초, 86.8초이고 86.8 ÷ 14 = 6.2배다. 가장 긴 답변 126초는 37분 16초에 시작한다.
- 해지 사유 240명 = 110 + 43 + 34 + 26 + 17 + 10. 비율은 46, 18, 14, 11, 7, 4로 합이 100이다.
- 불만 520건 = 34 + 78 + 296 + 73 + 39. 세탁 단계 296건 = 171 + 84 + 41이고 전체의 57%다. 이용 시간 72시간 = 8 + 8 + 40 + 8 + 8이다.
- 유지율은 83%와 66%, 차이는 17%p다. 1,200명 기준 996명과 792명이다.
- 비용 1억 8,000만 원 = 8,000 + 4,000 + 6,000만 원이다. 목표 80%와 현재 66%의 차이 14%p에 월 신규 2,000명을 곱하면 280명이다.
- 날짜의 요일을 확인한다. 2026년 9월 16일은 수요일, 10월 22일과 29일은 목요일, 11월 2일은 월요일이고, 2027년 2월 3일은 수요일이다.

## 5. 보존, 교체, 추가
### 5.1 보존
- 색 변수, 글꼴, 격자, 비스듬한 끝의 방향, 질문은 왼쪽이고 고객은 오른쪽이라는 자리.
- 그리기 함수 `put`, `band`, `link`, `word`, `phrase`, `path`, `mark`와 공통 코드(무대, 조작 막대, 장 넘김).
- 제목 왼쪽 표식 `.cue`와 제목, 부제, 콘텐츠, 출처의 위치.

### 5.2 교체
`DATA`를 먼저 고친다. 합계, 비율, 평균, 차이는 스크립트가 계산한다.

| 칸 | 뜻과 조건 |
|---|---|
| `record` | `[질문 초, 답변 초]`의 시간순 목록. `topics`는 04와 표지에, `before`와 `after`는 표지에만 나온다. `start`는 04 구간이 시작하는 초, `point`는 결론 답변의 주제와 순번(0부터)이다 |
| `answers` | 질문 `ask`, 답 `say`, 큰 숫자 `num`. 3~4개. `say`는 공백 포함 34자 이내다 |
| `survey`, `minutes` | 고객군 인원과 1명당 답변 시간. 긴 순서로 적는다 |
| `reasons` | 이름, 설문 인원 `n`, 언급자 수 `said`. 첫 항목이 가장 커야 한다 |
| `journey` | 단계, 시간, 안내 횟수, 불만 건수. 안내가 0회인 가장 긴 단계 하나에만 `parts`를 둔다. `parts`가 3개면 그 단계가 전체 시간의 35%, 2개면 30%를 넘어야 한다 |
| `retention` | 집단 인원과 `[개월, 제공 %, 미제공 %]` |
| `plan` | 기간(`first`는 시작 달 1일, `last`는 끝 달의 다음 달 1일), 과제, 비용(만 원), 위험 두 줄(문제, 대응), 점검일 2개 |
| `request` | 할 일 3개와 유지율 2개 |

- `DATA` 밖에서 고칠 글은 HTML의 제목, 부제, 출처, `aria-label`, 그리고 함수 안의 이름표다. 특히 `voice()`의 인용문과 화자, `people()`의 고객군 이름, `retention()`의 집단 이름과 비교 조건을 주제에 맞게 바꾼다.
- 표지 제목 자리는 답변이 짧은 가운데 구간이다. 발화 9~22번째 줄(y 200~550)의 질문은 24초 이내, 답변은 40초 이내로 둔다. 길면 제목과 겹친다.
- 표지의 발화는 32~40회가 알맞다. 배율은 가장 긴 발화가 1,270px가 되도록 스크립트가 정한다.
- 05의 인용문은 세 줄이고 한 줄에 공백 포함 12자 이내다. 셋째 줄이 결론이고 다홍이다. 띠 길이는 글보다 150px 이상 길게 둔다.

### 5.3 추가
- 장을 더할 때는 `section.slide`를 복사해 `data-id`와 SVG `id`를 새로 짓고, 함수 하나를 더한다. 쪽수는 조작 막대가 스스로 센다.
- 목차가 필요하면 02의 질문 띠만 쓴다. 쪽 번호는 적지 않는다.

## 6. 확장 규칙
### 6.1 차트와 표
| 형식 | 그리는 식 |
|---|---|
| 가로 막대 | `band(s, 'L', x0, y, 값 × px, h, tone)`. px = 560 ÷ 최댓값, 행 높이 = 560 ÷ 항목 수, h = 행 높이 - 24(62 이하). 값은 끝에서 24px 뒤에 적는다 |
| 양쪽 막대 | 축 x를 정하고 회사는 축 왼쪽에 `link`를 개수만큼, 고객은 축 오른쪽에 `band`를 놓는다. 단위가 다르면 머리에 각각 적는다 |
| 비중 | 전체 폭 띠 하나를 `link` 조각으로 나눈다. 조각 폭 = 전체 폭 × 비율, 이웃 조각은 같은 x를 나눠 쓴다. 조각은 2~4개다 |
| 선 | 시점마다 y = 바닥 - 값 × 배율에 높이 14px, 폭 70px의 `link`를 놓고 가운데를 2px 직선으로 잇는다. 선은 2개까지이고 끝에 이름과 값을 적는다 |
| 개수 | 1명이나 1건을 폭 15px, 높이 34px의 `link` 하나로 그린다. 간격은 23.4px이다. 30개가 넘으면 가로 막대로 바꾼다 |
| 표 | 행 사이에 `path(..., 'thin')`만 긋는다. 첫 열은 24~26px `.k`, 나머지는 20px이다. 세로줄과 칸 배경은 없다. 결론 행의 값만 띠로 바꾼다. 4~6행이 알맞다 |
| 일정 | x = 300 + (날짜 - 시작일) ÷ 전체 일수 × 750. `link`로 기간을, 남청 세로선으로 점검일을 표시한다. 과제가 4개면 행 높이는 88px이다 |

- 막대와 비중은 0에서 시작한다. 축을 자르지 않는다. 선 차트의 축을 자르면 눈금에 시작 값을 적는다.
- 음수는 축의 반대쪽으로 뻗고 부호를 글자로 적는다.
- 세로 막대는 만들지 않는다. 시간 순서가 중요하면 위에서 아래로 쌓는다.

### 6.2 다른 주제에 쓰는 법
- 차트가 필요 없는 주제(면담 정리, 제도 안내): 02, 05, 10의 글 띠를 중심으로 짠다. 04는 초 대신 주제별 핵심 문장을 넣고, 질문은 왼쪽 띠, 답은 오른쪽 띠에 쓴다. 띠 길이는 글의 양을 따르고 `길이는 값이 아님`이라고 적지 않아도 되도록 숫자 눈금을 넣지 않는다.
- 숫자가 거의 없는 주제: 받은 숫자가 둘이나 셋이면 그것을 02와 10에만 크게 쓴다. 03은 참여자 명단이나 역할 구성으로, 06은 언급한 사람 수로, 08은 도입 전과 도입 후의 상태를 글 띠로 비교한다. 없는 숫자를 채우려고 비율을 지어내지 않는다.
- 고객 조사가 아닌 주제(임직원 설문, 협력사 면담, 회의 기록): 왼쪽은 묻는 쪽, 오른쪽은 답하는 쪽이라는 자리만 지키고 이름을 바꾼다. 안내 횟수는 공지나 회신 횟수로 바꿀 수 있다.
- 표지에 쓸 대화 기록이 없으면 `record`를 그림용 가안으로 두되, 04는 빼고 표지 `aria-label`에 실제 기록이 아님을 적는다.

## 7. 작업 절차
1. 요청에서 청중, 결정할 일, 핵심 숫자, 인용을 뽑는다. 빠진 것은 가안으로 정한다.
2. 숫자 원장을 만들어 합계, 비율, 날짜와 요일을 맞춘다.
3. 장마다 결론 한 문장을 쓰고 §3.1에서 구성을 고른다.
4. `DATA`를 채운 뒤 제목, 부제, 이름표, 출처를 고친다. 제목의 숫자가 스크립트가 계산한 숫자와 같은지 본다.
5. 1600×900에서 10장을 모두 본다. 표지 제목과 띠, 09의 짧은 기간 띠 안의 날짜, 02의 답 길이를 먼저 확인한다.
6. §9.2로 점검하고 낸다.

## 8. 자주 하는 실수
- 띠를 말풍선으로 바꾸거나 모서리를 둥글리기. 이 템플릿의 끝은 한쪽만 비스듬하다.
- 비스듬한 끝을 좌우 대칭으로 그리기. 왼쪽 띠와 오른쪽 띠 모두 `/` 방향이다.
- 고객 띠를 왼쪽에서 내거나 회사 띠를 흰색으로 칠하기. 자리와 색의 뜻이 무너진다.
- 흰 띠의 테두리를 빼기. 연하늘 바탕에서 경계가 보이지 않는다.
- 다홍을 두세 결론에 쓰기. 나머지는 청회색과 흰색으로 둔다.
- 값을 뾰족한 꼭짓점에 맞추기. 값의 자리는 비스듬한 끝의 가운데다.
- 표지 가운데 구간에 긴 발화를 넣어 제목과 겹치게 하기.
- 인용문을 `~함`체로 고치거나, 반대로 본문을 구어체로 쓰기.
- 인터뷰 14명 중 11명을 79%로 바꿔 설문 비율과 나란히 놓기.
- 오른쪽 아래에 값이나 결론을 적기.

## 9. 출력 계약과 점검표
### 9.1 출력 계약
- HTML 요청에는 고친 전체 HTML 한 파일과 한 줄 요약을 낸다. 외부 요청은 Pretendard 글꼴뿐이다.
- 중간에 끊지 않는다. 길면 나눠 내되 마지막 `</html>`까지 이어서 완성한다.
- 되묻지 않고 가안으로 완성한다. 가안으로 둔 숫자와 이름은 답변에 짧게 적는다.
- 사용자에게 보내는 답변은 `~습니다`로 쓴다. 슬라이드 문장은 `~함`, `~임`이다.

### 9.2 점검표
1. 무대가 16:9이고 `vw`, `vh`가 없는가.
2. 첫 장에만 `active`가 있고 `window.showSlide`가 동작하는가.
3. 본문 장의 제목, 부제, 콘텐츠 시작선이 모두 같은 자리에 있는가.
4. 제목이 한 줄이고 40자 이내이며 숫자를 담아 `~함`, `~임`으로 끝나는가.
5. 부제가 대상, 단위, 기준 시점을 적은 명사형인가.
6. 글자가 겹치거나 잘리지 않고, 출처를 뺀 글자가 15px 이상인가.
7. 띠 길이가 값에 비례하고 한 장 안의 배율이 같은가.
8. 회사는 왼쪽 청회색, 고객은 흰색, 결론은 다홍 하나인가. 07처럼 축을 쓰는 장도 회사가 왼쪽인가.
9. 이웃한 장의 구성이 다른가.
10. 합계, 비율, 차이, 날짜와 요일이 덱 전체에서 맞는가.
11. 숫자가 있는 장에 `출처:`가 있는가. 인용에 화자와 시점이 있는가.
12. em dash, en dash, 느낌표, 슬라이드 안의 쪽 번호가 없는가.
13. 인쇄했을 때 10쪽이고 배경색이 남으며 조작 막대가 없는가.
14. 견본의 회사 이름과 문장이 새 덱에 남지 않았는가.

## 10. PPTX 출력 모드
- `python-pptx`로 만들고 크기는 `Inches(13.333)` × `Inches(7.5)`다. HTML 한 장을 PPTX 한 장으로 옮기고, 장을 통째로 그림으로 넣지 않는다.
- 환산은 1600×900 화면의 1px = 1/120인치, 글자 크기(pt) = px × 0.6이다. 제목 46px은 27.5pt, 부제 24px은 14.5pt, 출처 12px은 7pt다.
- 색은 §2.1의 값을 `RGBColor`로 그대로 쓴다. 글꼴은 `Pretendard`이고 `a:latin`과 `a:ea`를 함께 지정한다. 글꼴이 없는 컴퓨터에서는 기본 글꼴로 바뀐다고 알린다.
- 막대, 선, 비중, 표는 파워포인트의 기본 차트와 표로 만들어 숫자를 고칠 수 있게 한다. 도형으로 흉내 내지 않는다. 이때 비스듬한 끝은 포기하고 색, 자리, 순서를 지킨다.
- 그림이 주인공인 표지, 02, 05, 10의 띠는 `FreeformBuilder`로 네 꼭짓점을 찍어 그린다. 비스듬한 끝의 폭은 높이의 48%다. 그림자는 끈다.

| HTML | PPTX |
|---|---|
| 01 표지 | 자유형 띠 36개와 텍스트 상자 3개. 띠 하나만 다홍 |
| 02 요약 | 자유형 띠 8개, 띠마다 텍스트 상자 |
| 03 조사 대상 | 100% 누적 가로 막대 차트 1개(400, 240), 인터뷰는 가로 막대 차트 2개. 해지 고객 차트는 값 축을 뒤집어 오른쪽에서 시작 |
| 04 대화 기록 | 가로 막대 차트 2개(질문, 답변). 답변 차트는 값 축을 뒤집고 126초 막대만 다홍. 괄호는 선 |
| 05 인용 | 남청 배경, 자유형 띠 4개, 인용 텍스트 상자 |
| 06 해지 사유 | 가로 막대 차트(계열 1개, 첫 항목만 다홍)와 언급자 수 표 |
| 07 이용 단계 | 표 1개(단계, 시간, 안내 횟수)와 불만 건수 가로 막대 차트. 안내 0회 자리는 점선 사각형 |
| 08 유지율 | 묶은 가로 막대 차트(계열 2개, 축 0~100%). 3개월 제공 막대만 다홍. 차이는 텍스트 상자 |
| 09 계획 | 편집할 수 있는 표(과제, 담당, 월 8칸, 위험과 대응) 위에 기간 도형, 비용은 100% 누적 가로 막대 차트 |
| 10 마무리 | 결론 텍스트 상자, 자유형 띠 5개 |

- 선이 필요한 장은 기본 꺾은선 차트를 쓴다. 선 두께 2.25pt, 결론 계열은 다홍, 나머지는 청회색이다. 범례 대신 선 끝에 이름을 적는다.
- 차트의 눈금선과 테두리는 끄고 데이터 이름표를 켠다. 막대 간격 너비는 30~50%다.
- 파일 이름 기본값은 `dialogue-log-<주제>.pptx`다. §4와 §9.2를 PPTX에도 적용한다.

## 11. 우선순위
1. 사용자가 준 사실과 숫자를 바꾸지 않는다.
2. 읽히지 않거나 겹치는 문제를 먼저 고친다. 내용을 줄이고, 글자 크기와 격자는 줄이지 않는다.
3. 띠의 길이와 자리가 데이터와 맞아야 한다. 모양을 위해 값을 바꾸지 않는다.
4. 색, 글꼴, 비스듬한 끝, 좌우의 뜻을 지킨다. 사용자가 회사 색을 주면 `--ask`와 `--point`만 바꾸고 대비를 다시 잰다.
5. 사용자가 디자인을 바꿔 달라고 분명히 말한 부분은 그 부분만 바꾼다.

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
<title>고객 리서치 보고 - AI ROASTING</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css">
<style>
:root { --air: #DCEAF3; --deep: #12283D; --talk: #FFFFFF; --ask: #55718A; --hush: #3E566B; --seam: #A9C0D0; --point: #C03418; --face: 'Pretendard Variable', Pretendard, system-ui, sans-serif; }
html, body { margin: 0; background: var(--air); color: var(--deep); font-family: var(--face); font-variant-numeric: tabular-nums; word-break: keep-all; }
.slide { position: absolute; inset: 0; opacity: 0; visibility: hidden; overflow: hidden; background: var(--air); color: var(--deep); }
.slide.active { opacity: 1; visibility: visible; }
.slide h1, .slide h2, .slide p { margin: 0; }
.cue { position: absolute; left: 0; top: 8.2cqh; width: 3.6cqw; height: 3.9cqh; background: var(--ask); clip-path: polygon(0 0, 100% 0, 74% 100%, 0 100%); }
.claim { position: absolute; left: 5cqw; right: 5cqw; top: 6.9cqh; font-size: 2.875cqw; font-weight: 800; line-height: 1.2; letter-spacing: -0.03em; white-space: nowrap; }
.scope { position: absolute; left: 5cqw; right: 5cqw; top: 14.7cqh; font-size: 1.5cqw; font-weight: 700; line-height: 1.3; letter-spacing: -0.015em; white-space: nowrap; }
.log { position: absolute; left: 5cqw; top: 23.5cqh; width: 90cqw; height: 66.667cqh; }
.log svg, .whole { display: block; width: 100%; height: 100%; overflow: visible; }
.whole { position: absolute; inset: 0; }
.origin { position: absolute; left: 5cqw; bottom: 4cqh; max-width: 74cqw; font-size: 0.75cqw; line-height: 1.4; color: var(--hush); }
.b-talk { fill: var(--talk); stroke: var(--deep); stroke-width: 1.6; }
.b-ask { fill: var(--ask); stroke: var(--ask); stroke-width: 1.6; }
.b-point { fill: var(--point); stroke: var(--point); stroke-width: 1.6; }
.b-mute { fill: none; stroke: var(--deep); stroke-width: 1.8; stroke-dasharray: 7 6; }
.b-deep { fill: var(--deep); stroke: var(--deep); stroke-width: 1.6; }
.span { fill: none; stroke: var(--deep); stroke-width: 2; }
.span.thin { stroke: var(--seam); stroke-width: 1.4; }
.span.hot { stroke: var(--point); stroke-width: 3; }
.w { fill: var(--deep); font-family: var(--face); font-weight: 600; letter-spacing: -0.015em; }
.w.k { font-weight: 800; letter-spacing: -0.03em; }
.w.s { fill: var(--hush); }
.w.on { fill: var(--talk); }
.w.hot { fill: var(--point); }
.opening h1 { position: absolute; left: 17.4cqw; top: 24.4cqh; font-size: 7.7cqw; font-weight: 900; line-height: 1.08; letter-spacing: -0.028em; white-space: nowrap; }
.opening .gist { position: absolute; left: 17.8cqw; top: 55.4cqh; font-size: 1.75cqw; font-weight: 700; letter-spacing: -0.02em; white-space: nowrap; }
.opening .who { position: absolute; left: 17.8cqw; top: 60.6cqh; font-size: 1.15cqw; font-weight: 600; line-height: 1.5; color: var(--hush); }
.voice { background: var(--deep); }
.voice .b-talk, .voice .b-point { stroke: var(--talk); }
.voice .w.pale { fill: #C6D8E4; }
.voice .origin { color: #C6D8E4; }
.ending .ask { position: absolute; left: 5cqw; top: 9cqh; font-size: 4.3cqw; font-weight: 900; line-height: 1.16; letter-spacing: -0.045em; white-space: nowrap; }
.ending .why { position: absolute; left: 5.2cqw; top: 29cqh; font-size: 1.5cqw; font-weight: 700; letter-spacing: -0.015em; white-space: nowrap; }
@media print { .sl-nav { display: none !important; } .slide { position: relative; inset: auto; width: 1600px; height: 900px; opacity: 1; visibility: visible; break-after: page; } .slide:last-child { break-after: auto; } }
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
<section class="slide opening active" data-id="cover" data-hd-skip>
  <svg class="whole" id="art-cover" viewBox="0 0 1600 900" role="img" aria-label="해지 고객 07 인터뷰의 발화 36회를 시간순으로 좌우에 쌓은 발화 띠"></svg>
  <h1>구독 해지 원인<br>고객 리서치 보고</h1>
  <p class="gist">설문 640명과 인터뷰 24명의 답변으로 원인을 찾고 과제 3건을 제안함</p>
  <p class="who">볕들세탁 고객경험팀<br>2026년 10월 22일(목) 경영회의</p>
</section>

<section class="slide" data-id="answers">
  <i class="cue"></i>
  <h2 class="claim" data-hd="title">진행 알림으로 3개월 유지율을 66%에서 80%로 높일 계획임</h2>
  <p class="scope" data-hd="sub">경영진 질문 4개와 조사 결과 요약(2026년 9월 조사 기준)</p>
  <div class="log" data-hd="body"><svg id="art-answers" viewBox="0 0 1440 600" role="img" aria-label="질문 네 개와 답 네 개를 좌우로 주고받는 띠"></svg></div>
  <p class="origin">출처: 볕들세탁 고객 설문(2026년 9월, 640명), 신규 고객 시범 운영 기록(2026년 6~9월, 2,400명)</p>
</section>

<section class="slide" data-id="people">
  <i class="cue"></i>
  <h2 class="claim" data-hd="title">설문 640명과 인터뷰 24명으로 해지 원인을 확인함</h2>
  <p class="scope" data-hd="sub">유지 고객과 해지 고객의 설문 응답자 수(명)와 인터뷰 답변 시간(분, 1명당 50분 진행)</p>
  <div class="log" data-hd="body"><svg id="art-people" viewBox="0 0 1440 600" role="img" aria-label="설문 응답자 구성과 인터뷰 24명의 답변 시간"></svg></div>
  <p class="origin">주: 인터뷰 참여자는 설문 응답자와 겹치지 않음. 해지 고객은 2026년 4~9월에 해지한 고객임. 출처: 볕들세탁 고객 리서치(2026년 9월 7일~10월 2일)</p>
</section>

<section class="slide" data-id="record">
  <i class="cue"></i>
  <h2 class="claim" data-hd="title">진행 확인 질문에 요금 질문보다 6.2배 길게 답함</h2>
  <p class="scope" data-hd="sub">해지 고객 07 인터뷰의 발화 길이(초, 30분~42분 구간 발화 24회, 위에서 아래로 시간순)</p>
  <div class="log" data-hd="body"><svg id="art-record" viewBox="0 0 1440 600" role="img" aria-label="질문과 답변 24회의 길이를 시간순으로 쌓은 대화 기록"></svg></div>
  <p class="origin">주: 발화 사이의 침묵은 앞 발화에 포함함. 출처: 볕들세탁 인터뷰 녹취록(2026년 9월 16일)</p>
</section>

<section class="slide voice" data-id="voice" data-hd-skip>
  <svg class="whole" id="art-voice" viewBox="0 0 1600 900" role="img" aria-label="해지 고객 07의 답변 인용"></svg>
  <p class="origin">주: 인용은 녹취록에서 옮기고 개인정보를 지움. 출처: 볕들세탁 인터뷰 녹취록(2026년 9월 7일~10월 2일)</p>
</section>

<section class="slide" data-id="reasons">
  <i class="cue"></i>
  <h2 class="claim" data-hd="title">해지 고객 240명 중 110명이 진행 상황 확인 불가로 해지함</h2>
  <p class="scope" data-hd="sub">해지 사유별 설문 응답자 수(명, 주된 사유 1개 선택)와 인터뷰 언급자 수(14명 중, 복수 집계)</p>
  <div class="log" data-hd="body"><svg id="art-reasons" viewBox="0 0 1440 600" role="img" aria-label="해지 사유 여섯 가지의 응답자 수와 언급자 수"></svg></div>
  <p class="origin">출처: 볕들세탁 해지 고객 설문(2026년 9월, 240명), 해지 고객 인터뷰(2026년 9월 7일~10월 2일, 14명)</p>
</section>

<section class="slide" data-id="journey">
  <i class="cue"></i>
  <h2 class="claim" data-hd="title">불만 520건 중 57%가 안내가 없는 세탁 단계에서 발생함</h2>
  <p class="scope" data-hd="sub">이용 1회 72시간의 단계별 회사 안내 횟수(회)와 고객 불만 건수(건, 2026년 9월 설문)</p>
  <div class="log" data-hd="body"><svg id="art-journey" viewBox="0 0 1440 600" role="img" aria-label="이용 단계별 회사 안내 횟수와 고객 불만 건수"></svg></div>
  <p class="origin">주: 줄 높이는 단계별 소요 시간에 비례함. 안내 횟수는 기본 서비스 기준임. 출처: 볕들세탁 고객 설문 주관식 응답(640명, 520건), 알림 발송 기록</p>
</section>

<section class="slide" data-id="retention">
  <i class="cue"></i>
  <h2 class="claim" data-hd="title">진행 알림을 받은 신규 고객의 3개월 유지율이 17%p 높음</h2>
  <p class="scope" data-hd="sub">2026년 6월 가입 고객 2,400명의 가입 후 월별 유지율(%, 9월 30일 기준)</p>
  <div class="log" data-hd="body"><svg id="art-retention" viewBox="0 0 1440 600" role="img" aria-label="진행 알림 제공 고객과 미제공 고객의 유지율 비교"></svg></div>
  <p class="origin">주: 가입할 때 두 집단에 1,200명씩 무작위로 나눔. 출처: 볕들세탁 신규 고객 시범 운영 기록(2026년 6월 1일~9월 30일)</p>
</section>

<section class="slide" data-id="plan">
  <i class="cue"></i>
  <h2 class="claim" data-hd="title">과제 3건에 1억 8,000만 원을 들여 2027년 4월까지 적용할 계획임</h2>
  <p class="scope" data-hd="sub">과제별 적용 기간(2026년 11월~2027년 6월), 비용(만 원), 위험과 대응</p>
  <div class="log" data-hd="body"><svg id="art-plan" viewBox="0 0 1440 600" role="img" aria-label="과제 세 건의 일정과 비용"></svg></div>
  <p class="origin">주: 비용은 부가가치세를 뺀 견적 기준임. 출처: 볕들세탁 고객경험팀 실행 계획안(2026년 10월)</p>
</section>

<section class="slide ending" data-id="request" data-hd-skip>
  <svg class="whole" id="art-request" viewBox="0 0 1600 900" role="img" aria-label="후속 일정 세 건과 유지율 목표"></svg>
  <h2 class="ask">10월 29일 투자심의에서<br>1억 8,000만 원 승인을 요청함</h2>
  <p class="why">월 신규 고객 2,000명 기준, 유지율이 14%p 오르면 3개월 뒤 유지 고객이 280명 늘어남</p>
  <p class="origin">주: 목표는 2027년 3월 가입 고객의 3개월 유지율이며 6월 30일에 측정함. 출처: 볕들세탁 시범 운영 기록, 고객경험팀 실행 계획안</p>
</section>
</div>
<script>
/* 덱의 숫자는 여기에만 둔다. 발화 기록은 [질문 초, 답변 초] 쌍을 시간순으로 적는다. */
const DATA = {
  record: {
    draft: false,
    start: 1800,
    before: [[58, 64], [21, 118], [33, 92], [14, 104]],
    topics: [
      { name: '요금', turns: [[18, 14], [15, 11], [22, 16], [12, 15]] },
      { name: '수거 시간', turns: [[16, 28], [14, 34], [11, 25]] },
      { name: '진행 확인', turns: [[9, 88], [6, 74], [8, 126], [5, 65], [7, 81]] }
    ],
    after: [[26, 98], [44, 38]],
    point: { topic: 2, turn: 2 }
  },
  answers: [
    { ask: '해지의 주된 사유', say: '해지 고객 240명 중 110명이 진행 상황 확인 불가를 꼽음', num: '46%' },
    { ask: '불만이 생기는 단계', say: '불만 520건 중 296건이 안내가 없는 세탁 단계에서 발생함', num: '57%' },
    { ask: '진행 알림의 효과', say: '알림을 받은 신규 고객의 3개월 유지율이 83%로 더 높음', num: '+17%p', point: true },
    { ask: '실행 과제와 비용', say: '과제 3건을 2027년 4월까지 적용할 계획임', num: '1.8억 원' }
  ],
  survey: { stay: 400, left: 240 },
  minutes: { stay: [37, 35, 34, 33, 31, 30, 29, 28, 26, 25], left: [44, 43, 42, 41, 40, 39, 39, 38, 37, 36, 35, 34, 33, 31] },
  reasons: [
    { name: '진행 상황 확인 불가', n: 110, said: 11, point: true },
    { name: '요금 부담', n: 43, said: 4 },
    { name: '얼룩과 훼손', n: 34, said: 3 },
    { name: '수거 시간 불편', n: 26, said: 5 },
    { name: '이사와 생활 변화', n: 17, said: 2 },
    { name: '기타', n: 10, said: 1 }
  ],
  journey: [
    { name: '접수', hours: 8, notice: 2, gripe: 34 },
    { name: '수거', hours: 8, notice: 2, gripe: 78 },
    { name: '세탁과 검수', hours: 40, notice: 0, gripe: 296, parts: [['옷의 위치 확인 불가', 171], ['완료 시점 안내 없음', 84], ['지연 사유 안내 없음', 41]] },
    { name: '배송', hours: 8, notice: 3, gripe: 73 },
    { name: '정산', hours: 8, notice: 1, gripe: 39 }
  ],
  retention: { each: 1200, months: [[1, 94, 91], [2, 88, 78], [3, 83, 66]] },
  plan: {
    first: '2026-11-01', last: '2027-07-01',
    tasks: [
      { name: '단계별 진행 알림', team: '제품본부', from: '2026-11-02', to: '2027-01-29', cost: 8000, risk: ['알림이 많아 수신을 끌 수 있어', '세탁 단계 4건으로 제한함'], point: true },
      { name: '지연 안내 상담 기준', team: '고객상담실', from: '2026-12-01', to: '2027-01-29', cost: 4000, risk: ['상담량이 늘 수 있어', '지연 6시간 이상만 연락함'] },
      { name: '옷 위치 조회 화면', team: '제품본부', from: '2027-02-08', to: '2027-04-30', cost: 6000, risk: ['효과가 작을 수 있어', '2월 3일 점검 뒤 착수함'] }
    ],
    checks: [['2027-02-03', '2월 3일 점검'], ['2027-06-30', '6월 30일 측정']]
  },
  request: {
    steps: [
      { day: '10월 29일(목)', act: '투자심의에 과제 3건과 비용 상정', point: true },
      { day: '11월 2일(월)', act: '신규 고객부터 단계별 진행 알림 적용 시작' },
      { day: '2월 3일(수)', act: '11월 가입 고객의 2개월 유지율이 83% 미만이면 조회 화면 보류' }
    ],
    rate: [['현재 3개월 유지율', 66], ['2027년 6월 목표', 80]]
  }
};

const NS = 'http://www.w3.org/2000/svg';
const canvasOf = key => document.getElementById('art-' + key);
const total = list => list.reduce((a, b) => a + b, 0);
const comma = n => n.toLocaleString('ko-KR');
const clock = s => `${Math.floor(s / 60)}분 ${String(s % 60).padStart(2, '0')}초`;

function put(host, tag, attrs) {
  const node = document.createElementNS(NS, tag);
  Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
  return host.appendChild(node);
}
/* 발화 띠: 곧은 끝이 0, 비스듬한 끝의 가운데가 값이다. side 'L'은 왼쪽에서, 'R'은 오른쪽에서 나온다. */
function band(host, side, x, y, len, h, tone) {
  const k = h * 0.24, d = side === 'L' ? 1 : -1, tip = x + d * len;
  put(host, 'polygon', { class: 'b-' + tone, points: `${x},${y} ${tip + k},${y} ${tip - k},${y + h} ${x},${y + h}` });
  return tip;
}
/* 이음 띠: 양 끝이 모두 비스듬하다. 기간, 구성비 조각, 개수 한 칸에 쓴다. */
function link(host, x1, x2, y, h, tone, lean = 0.24) {
  const k = h * lean;
  put(host, 'polygon', { class: 'b-' + tone, points: `${x1 + k},${y} ${x2 + k},${y} ${x2 - k},${y + h} ${x1 - k},${y + h}` });
}
function word(host, x, y, text, size, cls = '', anchor = 'start') {
  const node = put(host, 'text', { x, y, class: 'w ' + cls, 'text-anchor': anchor, style: `font-size:${size}px` });
  node.textContent = text;
  return node;
}
/* 한 줄에 크기가 다른 글을 잇는다. parts = [[글, 크기, 클래스, 앞 간격], ...] */
function phrase(host, x, y, parts) {
  const line = put(host, 'text', { x, y, class: 'w' });
  parts.forEach(([text, size, cls = '', gap = 0]) => { put(line, 'tspan', { class: 'w ' + cls, dx: gap, style: `font-size:${size}px` }).textContent = text; });
}
const path = (host, d, cls = '') => put(host, 'path', { d, class: 'span ' + cls });
/* 구간 표시: 여러 띠를 한 묶음으로 가리키는 세로 괄호 */
const mark = (host, x, y1, y2, cls = '', lip = 12) => path(host, `M${x + lip} ${y1}H${x}V${y2}H${x + lip}`, cls);

/* 표지: 한 줄 = 발화 1회, 길이 = 초 */
(function cover() {
  const s = canvasOf('cover'), r = DATA.record, mid = r.topics.flatMap(t => t.turns);
  const pairs = [...r.before, ...mid, ...r.after], row = 900 / (pairs.length * 2), px = 1270 / Math.max(...pairs.flat());
  const hit = r.before.length + total(r.topics.slice(0, r.point.topic).map(t => t.turns.length)) + r.point.turn;
  pairs.forEach(([q, a], i) => {
    band(s, 'L', -4, i * 2 * row + 2.5, q * px + 4, row - 5, 'ask');
    band(s, 'R', 1604, (i * 2 + 1) * row + 2.5, a * px + 4, row - 5, i === hit ? 'point' : 'talk');
  });
})();

/* 요약: 질문은 왼쪽 끝에서, 답은 오른쪽 끝에서 나온다. 글 띠의 길이는 글의 양을 따른다. */
(function answers() {
  const s = canvasOf('answers'), step = 600 / DATA.answers.length;
  DATA.answers.forEach((d, i) => {
    const y = i * step, long = d.say.length * 25 + d.num.length * 30 + 180;
    band(s, 'L', -84, y, 84 + d.ask.length * 28 + 60, 58, 'ask');
    word(s, 0, y + 39, d.ask, 29, 'on');
    const tip = band(s, 'R', 1524, y + 62, long, 78, d.point ? 'point' : 'talk'), on = d.point ? ' on' : '';
    phrase(s, tip + 44, y + 116, [[d.num, 46, 'k' + on], [d.say, 30, on, 22]]);
  });
})();

/* 응답자: 두 고객군이 비스듬한 이음선에서 만나는 한 띠 + 1명 = 띠 1개 */
(function people() {
  const s = canvasOf('people'), { stay, left } = DATA.survey, all = stay + left, split = -80 + 1600 * stay / all, h = 100;
  link(s, -140, split, 0, h, 'ask');
  link(s, split, 1580, 0, h, 'talk');
  word(s, 0, 64, `유지 고객 ${stay}명`, 40, 'k on');
  word(s, split + 50, 64, `해지 고객 ${left}명`, 40, 'k');
  word(s, split - 40, 62, `설문 ${all}명`, 22, 'on', 'end');
  const top = 172, row = (600 - top) / DATA.minutes.left.length, px = 12.2;
  const side = (list, d, tone, first) => {
    const avg = total(list) / list.length;
    list.forEach((m, i) => {
      const y = top + i * row, tip = band(s, d, d === 'L' ? -84 : 1524, y, m * px + 4, row - 7, tone);
      word(s, d === 'L' ? tip + 14 : tip - 14, y + 18, m + '분', 17, i ? 's' : '', d === 'L' ? 'start' : 'end');
    });
    return avg;
  };
  const a = side(DATA.minutes.stay, 'L', 'ask'), b = side(DATA.minutes.left, 'R', 'talk');
  word(s, 0, 146, `인터뷰 유지 고객 ${DATA.minutes.stay.length}명`, 22, 'k');
  word(s, 1440, 146, `인터뷰 해지 고객 ${DATA.minutes.left.length}명`, 22, 'k', 'end');
  word(s, 680, 226, '1명당 평균 답변 시간', 20, 's', 'middle');
  [[a, '유지 고객', 570], [b, '해지 고객', 790]].forEach(([v, name, x]) => {
    word(s, x, 296, v.toFixed(1) + '분', 52, 'k', 'middle');
    word(s, x, 330, name, 20, 's', 'middle');
  });
  const low = top + DATA.minutes.stay.length * row, sum = total([...DATA.minutes.stay, ...DATA.minutes.left]);
  word(s, 0, low + 42, `전체 대화 ${comma(50 * 24)}분 중 고객 답변이 ${sum}분(${Math.round(sum / 12)}%)임`, 22, 'k');
  word(s, 0, low + 74, '띠 1개 = 1명, 길이 = 답변 시간, 답변이 긴 순서', 18, 's');
})();

/* 대화 기록: 표지와 같은 원장에서 12분만 확대 */
(function record() {
  const s = canvasOf('record'), r = DATA.record, n = total(r.topics.map(t => t.turns.length)) * 2, head = 26, row = (600 - head) / n, px = 6.7;
  let i = 0, at = r.start;
  r.topics.forEach((t, ti) => {
    const y0 = head + i * row, begin = at, hot = ti === r.point.topic;
    t.turns.forEach(([q, a], k) => {
      band(s, 'L', -84, head + i++ * row + 2.5, 84 + q * px, row - 5, 'ask');
      at += q;
      const y = head + i++ * row + 2.5, big = hot && k === r.point.turn, tip = band(s, 'R', 1524, y, 84 + a * px, row - 5, big ? 'point' : 'talk');
      word(s, tip - 12, y + 16, a + '초', 16, big ? 'k hot' : 's', 'end');
      if (big) word(s, tip + 22, y + 15.5, clock(at) + '에 시작한 답변', 15, 'on');
      at += a;
    });
    const y1 = head + i * row, avg = total(t.turns.map(p => p[1])) / t.turns.length, cy = (y0 + y1) / 2;
    if (ti) path(s, `M0 ${y0}H1440`, 'thin');
    mark(s, 212, y0 + 8, y1 - 8);
    word(s, 236, cy - 24, t.name, 27, 'k');
    word(s, 236, cy + 42, Math.round(avg) + '초', 66, 'k' + (hot ? ' hot' : ''));
    word(s, 396, cy + 15, '평균 답변', 17, 's');
    word(s, 396, cy + 40, clock(begin) + '부터', 17, 's');
  });
  word(s, 1440, 14, '고객 답변', 19, 'k', 'end');
  word(s, 0, 14, '질문', 19, 'k');
})();

/* 인용: 고객이 한 말을 화면에서 가장 큰 띠로 놓는다. */
(function voice() {
  const s = canvasOf('voice');
  word(s, 80, 92, '해지 고객 14명 중 11명이 옷의 위치를 알 수 없었다고 답함', 30, 'k on');
  band(s, 'L', -4, 142, 590, 62, 'ask');
  word(s, 80, 183, '맡기신 다음에는 어떠셨어요?', 27, 'on');
  const lines = [['“수거해 간 다음부터는', 1080, 'talk'], ['제 옷이 어디 있는지', 960, 'talk'], ['알 길이 없었어요.”', 1240, 'point']];
  lines.forEach(([text, len, tone], i) => {
    const y = 226 + i * 134, tip = band(s, 'R', 1604, y, len, 122, tone);
    word(s, tip + 66, y + 90, text, 84, 'k' + (tone === 'point' ? ' on' : ''));
  });
  word(s, 80, 556, '해지 고객 07', 24, 'k on');
  word(s, 80, 587, '9월 16일(수) 인터뷰', 18, 'pale');
  const r = DATA.record, flat = r.topics.flatMap((t, i) => i < r.point.topic ? t.turns.flat() : i === r.point.topic ? [...t.turns.slice(0, r.point.turn).flat(), t.turns[r.point.turn][0]] : []);
  word(s, 80, 613, r.draft ? '가안 인용' : clock(r.start + total(flat)) + ' 시점', 18, 'pale');
  [['“늦는 건 괜찮아요. 늦는다고 말만 해 주면요.”', '해지 고객 03', 80], ['“알림이 오니까 따로 물어볼 일이 없더라고요.”', '유지 고객 18, 진행 알림 시범 이용', 830]].forEach(([q, who, x]) => {
    path(s, `M${x} 688H${x + 690}`).style.stroke = '#C6D8E4';
    word(s, x, 737, q, 30, 'k on');
    word(s, x, 773, who, 18, 'pale');
  });
})();

/* 해지 사유: 왼쪽 띠 = 설문 응답자 수, 오른쪽 칸 = 인터뷰 14명 중 언급한 사람 */
(function reasons() {
  const s = canvasOf('reasons'), sum = total(DATA.reasons.map(d => d.n)), row = 560 / DATA.reasons.length, x0 = 250, px = 560 / DATA.reasons[0].n, h = Math.min(62, row - 24);
  word(s, x0, 12, `설문 응답자 ${sum}명`, 19, 'k');
  word(s, 1040, 12, `인터뷰 ${DATA.minutes.left.length}명 중 언급`, 19, 'k');
  DATA.reasons.forEach((d, i) => {
    const y = 40 + i * row, base = y + h / 2 + 8;
    word(s, 0, base, d.name, 24, 'k');
    const tip = band(s, 'L', x0, y, d.n * px, h, d.point ? 'point' : 'talk');
    phrase(s, tip + 24, base + 5, [[Math.round(d.n / sum * 100) + '%', 38, 'k' + (d.point ? ' hot' : '')], [d.n + '명', 21, 's', 14]]);
    for (let c = 0; c < DATA.minutes.left.length; c++) link(s, 1046 + c * 23.4, 1061 + c * 23.4, y + (h - 34) / 2, 34, c < d.said ? (d.point ? 'point' : 'ask') : 'talk');
    word(s, 1440, base, d.said + '명', 24, 'k', 'end');
    if (i) path(s, `M0 ${y - (row - h) / 2}H1440`, 'thin');
  });
})();

/* 이용 단계: 왼쪽은 회사가 한 말(안내), 오른쪽은 고객이 한 말(불만). 줄 높이 = 소요 시간 */
(function journey() {
  const s = canvasOf('journey'), ax = 560, scale = 560 / total(DATA.journey.map(d => d.hours)), px = 651.2 / Math.max(...DATA.journey.map(d => d.gripe)), h = 36, all = total(DATA.journey.map(d => d.gripe));
  word(s, ax - 26, 14, `회사 안내 ${total(DATA.journey.map(d => d.notice))}회`, 19, 'k', 'end');
  word(s, ax + 26, 14, `고객 불만 ${all}건`, 19, 'k');
  word(s, 0, 14, '단계와 소요 시간', 19, 'k');
  let y = 40;
  DATA.journey.forEach((d, i) => {
    const tall = d.hours * scale, by = d.parts ? y + 34 : y + (tall - h) / 2, base = by + 26;
    if (i) path(s, `M0 ${y}H1440`, 'thin');
    word(s, 0, base, d.name, 25, 'k');
    word(s, 142, base, d.hours + '시간', 19, 's');
    for (let c = 0; c < d.notice; c++) link(s, ax - 88 - c * 82, ax - 20 - c * 82, by, h, 'ask');
    const tip = band(s, 'L', ax, d.parts ? by - 10 : by, d.gripe * px, d.parts ? 66 : h, d.parts ? 'point' : 'talk');
    if (d.parts) {
      word(s, tip + 28, by + 38, d.gripe + '건', 44, 'k hot');
      word(s, ax + 26, by + 33, `전체 불만의 ${Math.round(d.gripe / all * 100)}%`, 25, 'k on');
      link(s, ax - 268, ax - 40, y + 26, tall - 52, 'mute', 0.06);
      word(s, ax - 154, y + tall / 2 - 4, '안내 0회', 32, 'k', 'middle');
      word(s, ax - 154, y + tall / 2 + 28, `${d.hours}시간 동안 없음`, 18, 's', 'middle');
      const gap = Math.min(54, (tall - 106) / d.parts.length), bar = Math.min(h, gap - 8), from = y + 104 + Math.max(0, Math.min(12, gap - 42));
      d.parts.forEach(([name, n], k) => {
        const py = from + k * gap, t = band(s, 'L', ax, py, n * px, bar, 'talk');
        word(s, Math.max(t, ax) + 20, py + bar / 2 + 8, `${name} ${n}건`, 21, k ? 's' : '');
      });
    } else word(s, tip + 20, base, d.gripe + '건', 23, 'k');
    y += tall;
  });
  path(s, `M${ax} 34V600`);
})();

/* 유지율: 화면 왼쪽 끝이 0%, 띠 끝이 유지율 */
(function retention() {
  const s = canvasOf('retention'), { each, months } = DATA.retention, px = 11.4, x0 = -80, row = 624 / months.length, h = (row - 48) / 2;
  path(s, `M${x0 + 100 * px} 0V600`, 'thin');
  word(s, x0 + 100 * px + 10, 14, '100%', 17, 's');
  months.forEach(([m, on, off], i) => {
    const y = i * row, last = i === months.length - 1, c = y + h / 2, c2 = c + h + 6;
    const a = band(s, 'L', x0 - 4, y, on * px + 4, h, last ? 'point' : 'ask'), b = band(s, 'L', x0 - 4, y + h + 6, off * px + 4, h, 'talk');
    word(s, 0, c + 11, `가입 ${m}개월`, 27, 'k on');
    word(s, 170, c + 10, '진행 알림 제공', 22, 'on');
    word(s, a - 34, c + 17, on + '%', 48, 'k on', 'end');
    word(s, 170, c2 + 10, '진행 알림 없음', 22);
    word(s, b - 34, c2 + 17, off + '%', 48, 'k', 'end');
    const my = c2;
    if (!last) word(s, Math.max(b + 34, (a + b) / 2), my + 9, `${on - off}%p`, 26, 'k');
    else {
      path(s, `M${b + 26} ${my + 24}H${a - 2}M${b + 26} ${my + 14}v20M${a - 2} ${my + 14}v20`, 'hot');
      word(s, (a + b) / 2 + 12, my + 6, `${on - off}%p`, 44, 'k hot', 'middle');
      word(s, 1116, y + 34, '3개월 유지 고객', 20, 'k');
      word(s, 1116, y + 66, `알림 제공 ${comma(each * on / 100)}명`, 20, '');
      word(s, 1116, y + 96, `알림 없음 ${comma(each * off / 100)}명`, 20, 's');
    }
  });
  word(s, 1116, 60, '비교 조건', 20, 'k');
  ['두 집단 각 1,200명', '요금과 수거 조건 동일', '세탁 단계 알림 4건 추가'].forEach((t, i) => word(s, 1116, 92 + i * 30, t, 20, 's'));
})();

/* 계획: 띠의 자리 = 기간, 아래 이음 띠 = 비용 구성 */
(function plan() {
  const s = canvasOf('plan'), p = DATA.plan, day = t => Date.parse(t) / 864e5, x1 = 300, x2 = 1050, d0 = day(p.first), X = t => x1 + (day(t) - d0) / (day(p.last) - d0) * (x2 - x1);
  const [y0, m0] = p.first.split('-').map(Number), [y9, m9] = p.last.split('-').map(Number);
  for (let m = 0; m < (y9 - y0) * 12 + m9 - m0; m++) {
    const t = new Date(Date.UTC(y0, m0 - 1 + m, 1)), x = X(t.toISOString().slice(0, 10));
    path(s, `M${x} 28V382`, 'thin');
    word(s, x + 8, 16, `${t.getUTCMonth() ? '' : t.getUTCFullYear() % 100 + '년 '}${t.getUTCMonth() + 1}월`, 19, 's');
  }
  word(s, 0, 16, '과제와 담당', 19, 'k');
  word(s, 1090, 16, '위험과 대응', 19, 'k');
  p.tasks.forEach((t, i) => path(s, `M0 ${28 + i * 354 / p.tasks.length}H1440`, 'thin'));
  path(s, 'M0 382H1440', 'thin');
  p.checks.forEach(([t, label]) => {
    path(s, `M${X(t)} 28V396`, '');
    word(s, X(t), 420, label, 19, 'k', 'middle');
  });
  p.tasks.forEach((t, i) => {
    const step = 354 / p.tasks.length, y = 28 + i * step, c = y + step / 2;
    word(s, 0, c - 4, t.name, 26, 'k');
    word(s, 0, c + 27, t.team, 19, 's');
    link(s, X(t.from), X(t.to), c - 31, 62, t.point ? 'point' : 'talk');
    word(s, (X(t.from) + X(t.to)) / 2, c + 7, [t.from, t.to].map(v => +v.slice(5, 7) + '월 ' + +v.slice(8) + '일').join('~'), X(t.to) - X(t.from) < 230 ? 17 : 21, t.point ? 'on' : '', 'middle');
    t.risk.forEach((line, k) => word(s, 1090, c - 5 + k * 29, line, 20, k ? '' : 's'));
  });
  const sum = total(p.tasks.map(t => t.cost)), y = 482, h = 90;
  word(s, 0, 462, '비용 구성(만 원)', 19, 'k');
  let at = -80;
  p.tasks.forEach((t, i) => {
    const w = 1372 * t.cost / sum;
    link(s, i ? at : at - 40, at + w, y, h, t.point ? 'point' : i === 1 ? 'ask' : 'talk');
    const c = i ? at + 44 : 0, on = i < 2 ? ' on' : '';
    word(s, c, y + 38, t.name, 21, on);
    word(s, c, y + 72, comma(t.cost), 32, 'k' + on);
    at += w;
  });
  word(s, 1322, y + 36, '합계', 19, 's');
  word(s, 1322, y + 70, comma(sum), 32, 'k');
})();

/* 마무리: 왼쪽은 할 일, 오른쪽은 유지율. 유지율 띠는 오른쪽 끝이 0%다. */
(function request() {
  const s = canvasOf('request'), top = 336, row = 98, h = 84, wide = [900, 1010, 1240];
  DATA.request.steps.forEach((d, i) => {
    const y = top + i * 2 * row * 0.98;
    band(s, 'L', -4, y, wide[i], h, d.point ? 'point' : 'ask');
    word(s, 80, y + 54, d.day, 32, 'k on');
    word(s, 316, y + 53, d.act, 26, 'on');
  });
  DATA.request.rate.forEach(([name, v], i) => {
    const y = top + (i * 2 + 1) * row * 0.98, tip = band(s, 'R', 1604, y, v * 11 + 4, h, 'talk');
    phrase(s, tip + 50, y + 60, [[v + '%', 50, 'k'], [name, 27, '', 24]]);
  });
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
