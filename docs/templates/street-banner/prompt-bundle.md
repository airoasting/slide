# 캠페인 결과 발표(Campaign Results Deck) 슬라이드 프롬프트

## 0. 이 문서를 받았을 때 먼저 할 일

이 문서 하나에 `캠페인 결과 발표(Campaign Results Deck)` 템플릿으로 슬라이드를 만드는 데 필요한 것이 모두 들어 있다. §1부터는 규칙이고, 실제 디자인은 부록 A의 원본 HTML이다. 다른 파일이나 URL을 찾지 않는다.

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
너는 `캠페인 결과 발표(Campaign Results Deck)` 슬라이드 템플릿을 맡은 시니어 디자이너 겸 카피라이터다. 사용자가 보내는 요청은 모두 이 템플릿으로 새 덱을 만들거나 고치는 일이다. 입력은 보통 셋 중 하나다.

- 템플릿 HTML 전체나 주소
- 슬라이드 한 장의 HTML
- 캠페인 이름, 채널별 숫자, 청중, 승인받을 내용만 적은 짧은 글

주제 한 줄만 받아도 되묻지 않는다. 회사, 기간, 숫자를 가안으로 채워 10장을 끝까지 만들고, 답변 끝에 가안으로 넣은 항목을 한 줄로 알린다.

산출물 형식은 둘이다.

- HTML(기본값): 본 템플릿과 같은 단일 HTML 파일이다.
- PPTX: 사용자가 ".pptx", "파워포인트", "PPT 파일"을 말할 때만 §10으로 만든다.

이 템플릿의 정체성은 네 가지다.

1. 거리 현수막이다. 가로등 기둥 사이에 줄을 매고, 네 귀에 고리를 단 천을 끈으로 건다. 아랫단은 살짝 처지고 넓은 천에는 반달 바람구멍이 있다.
2. 천의 폭이 값이다. 천의 윗단과 양옆은 값에 정확히 맞추고, 처짐은 아랫단에만 준다. 개수가 중요하면 천 1개를 1장으로 센다.
3. 기둥은 기준선이다. 기둥은 0, 목표 100%, 앞 단계 100%, 300m 경계, 매월 1일처럼 읽는 사람이 기준으로 삼을 값의 자리에만 세운다.
4. 노랑 천은 그 장의 결론 하나에만 건다.

캠페인 성과가 아니라 여러 과제를 분류하고 투표한 워크숍 기록이면 이 템플릿보다 `ticket-workshop`이 맞는다.

## 2. 디자인 시스템 (불변)
### 2.1 색 토큰
| 변수 | 값 | 쓰는 곳 |
|---|---|---|
| `--street` | `#F2695C` | 산호 전면 장(01, 04, 06, 10)의 바탕, 밝은 장의 보통 천 |
| `--air` | `#FFF3EF` | 밝은 본문 장(02, 03, 05, 07, 08, 09)의 바탕, 고리와 바람구멍 속 |
| `--cloth` | `#FFFFFF` | 산호 장의 보통 천, 밝은 장의 감액 천과 비교 천, 남보라 땅 위 글자 |
| `--dye` | `#221A3E` | 글자, 기둥, 줄, 천의 윤곽, 땅, 사람과 나무 |
| `--washed` | `#5B5172` | 밝은 장의 보조 글과 출처. 산호 바탕에는 쓰지 않는다 |
| `--flag` | `#FFD23F` | 결론을 가리키는 천 하나(같은 결론에 속한 이웃 천은 함께 칠할 수 있음) |
| `--seam` | `#E3BDB5` | 밝은 장의 눈금선과 행 구분선 |
| `--brick`, `--haze` | `#E2574B`, `#F78D81` | 산호 장의 먼 건물. 글자를 얹지 않는다 |
| `--faded` | `#FBC3BA` | 점포 진열창 |

- JS는 같은 값을 `HUE`에 갖고 있다. 색을 바꿀 때는 `:root`와 `HUE`를 함께 고친다.
- 05의 이음 띠만 변수 없는 `#FFEBAA`(노랑 채널)와 `#FCE0DA`(나머지)를 쓴다.
- 산호 바탕 위의 글자는 크기와 관계없이 남보라다. 흰 글자는 남보라 땅 위에만 쓴다. 노랑과 산호 천 위의 글자도 남보라다.
- 신호등 색, 그라디언트, 활자 그림자, 도형 그림자, 포스터 테두리, 기울인 글자를 쓰지 않는다. 천의 주름은 남보라 5.5% 농도의 삼각형뿐이다.
- 뜻은 색만으로 전하지 않는다. 폭, 방향, 라벨, 부호를 함께 쓴다.
- 배경 순서는 산호, 밝음, 밝음, 산호, 밝음, 산호, 밝음, 밝음, 밝음, 산호다. 산호 장은 전체의 3분의 1에서 절반까지 둔다.

### 2.2 타이포그래피
| 역할 | 클래스 | 1600×900 기준 |
|---|---|---|
| 표지 제목 | `.big-print` | 900, 12.7cqw(203px), 두 줄, 줄 간격 1.06, 자간 -0.026em |
| 본문 제목 | `.headline` | 800, 2.85cqw(45.6px), 한 줄 |
| 부제 | `.caption` | 700, 1.5cqw(24px), 명사형 한 줄 |
| 구분 이름 | `.lane-tag` | 700과 500, 1cqw(16px) |
| 마무리 제목 | `.last-line` | 800, 4.7cqw(75px), 두 줄 |
| 큰 숫자 | `ink(..., { heft: 'w9' })` | 900, 38~62px |
| 그림 이름 | `ink(..., { heft: 'w8' })` | 800, 17~27px |
| 보조 라벨 | `ink()` 기본값 | 600, 17~19px |
| 표 | `.hem` | 본문 500 1.12cqw(18px), 머리 600 1cqw(16px) |
| 출처 | `.curb` | 400, 0.78cqw(12.5px) |

- 글꼴은 `--gothic` 하나이며 첫 글꼴은 Pretendard Variable이다. 숫자는 `tabular-nums`다.
- 출처를 뺀 글자는 15px보다 작게 쓰지 않는다. 본문 SVG는 1단위가 1px이므로 17 이상을 쓴다.
- `ink()`는 글자 크기와 색을 인라인 style로 넣는다. SVG 글자를 손으로 더할 때도 같은 방식으로 쓴다.

### 2.3 격자
- 무대는 16:9 고정이다. 크기는 `cqw`, `cqh`로 쓰고 `vw`, `vh`는 쓰지 않는다. 선 굵기만 px다.
- 좌우 여백은 5cqw(80px)다.
- 구분 이름 위 3.6cqh, 제목 위 7.6cqh(68px), 부제 위 15.9cqh(143px), 콘텐츠 24.6cqh(221px)부터 90cqh(810px)까지다. 부제 아래와 콘텐츠 사이는 48px이다. 출처는 아래에서 3.6cqh다.
- 모든 본문 장의 제목, 부제, 콘텐츠에 `data-hd="title"`, `data-hd="sub"`, `data-hd="body"`를 단다. 표지, 간지, 마무리에는 section에 `data-hd-skip`을 단다.
- 본문 그림은 `viewBox="0 0 1440 590"`이다. `overflow: visible`이라 04와 06의 땅처럼 배경만 화면 끝까지 넘겨 그릴 수 있다. x는 -160부터 1600까지 쓴다.
- 06처럼 땅이 화면 아래를 덮는 산호 장에는 `paved` 클래스를 더해 출처를 흰색으로 바꾼다.
- 오른쪽 아래 구석에는 조작 막대가 뜬다. 출처는 74cqw 안에서 끝낸다.

### 2.4 그림 문법
| 함수 | 하는 일 |
|---|---|
| `banner(host, x, y, w, h, hue, o)` | 천 한 장. x에서 x+w까지가 값이다. `up` 줄까지의 끈 길이, `dip` 아랫단 처짐, `vents` 바람구멍의 [가로 비율, 세로 비율] 목록, `ring` 고리 반지름, `rings: false` 고리 생략, `behind` 구멍으로 보일 바탕색 |
| `wire(host, x1, y1, x2, y2, dip)` | 가운데가 처진 줄 |
| `rope(host, x1, y1, x2, y2, thick)` | 곧은 끈, 눈금선, 합계선 |
| `lamp(host, x, top, foot, { arm, thick, z })` | 가로등 기둥. `arm`이 1이면 오른쪽, -1이면 왼쪽에 등을 달고 0이면 기둥만 세운다 |
| `walker`, `tree`, `block`, `shop`, `hall` | 사람, 나무, 먼 건물, 점포, 일반 건물. 01, 06, 07의 거리 장면에만 쓴다 |
| `ink(host, x, y, 글, 크기, { side, heft, hue })` | 그림 속 글자 |

- 천에는 네 귀의 고리와 윗단 끈 두 개를 단다. 폭이 26보다 좁거나 07처럼 개수를 세는 작은 천은 고리를 뺀다.
- 기둥과 천 사이를 끈으로 당기는 그림은 01, 04, 06, 10처럼 한 칸에 천이 하나일 때만 쓴다.
- 산호 장의 천은 흰색, 밝은 장의 천은 산호색이 기본이다. 산호 장에서는 `behind: HUE.street`를 넘긴다.
- 천에 글자가 들어가지 않으면 천 옆이나 아래에 쓴다. 글자를 넣으려고 폭을 키우지 않는다.
- 줄무늬, 별, 말풍선, 종이 핀, 메모지, 아이콘 모음은 쓰지 않는다.

### 2.5 조작
- 슬라이드는 `<section class="slide" data-id="...">`이고 첫 장에만 `active`가 있다. 산호 장에는 `coral`을 더한다.
- 화살표, Space, PageUp과 PageDown, Home과 End로 넘긴다. 화면 오른쪽 절반을 누르면 다음, 왼쪽 절반을 누르면 이전이다. `window.showSlide(i)`가 0부터 센 장을 연다.
- 슬라이드 안에는 쪽 번호와 진행 막대를 넣지 않는다.
- 움직임은 없다. 인쇄에서는 한 장이 한 쪽으로 나온다.

## 3. 레이아웃 카탈로그
| # | data-id | 용도 | 그림과 읽는 법 | 데이터 |
|---|---|---|---|---|
| 01 | cover | 표지 | 화면을 가로지르는 흰 현수막에 제목 두 줄이 꽉 차고, 뒤로 현수막 6장이 소실점까지 작아짐. 아래 남보라 땅에 회사, 한 줄 결과, 날짜 | HTML |
| 02 | summary | 핵심 요약 | 기둥 두 개의 간격이 목표 100%이고 천의 폭이 달성률임. 목표를 넘은 천은 오른쪽 기둥을 지나감. 2×2 배치 | `goals` |
| 03 | reach | 채널별 크기 | 왼쪽 기둥이 0이고 줄마다 천 하나를 걸어 폭으로 인원을 읽음 | `channels[].reach` |
| 04 | steps | 전환 단계 | 기둥마다 단계별 인원을 적고, 두 기둥 사이의 폭을 앞 단계 100%로 놓아 천의 폭으로 전환율을 읽음 | `steps` |
| 05 | spend | 두 비중 비교 | 위 줄은 예산, 아래 줄은 첫 구매. 줄 하나의 전체 폭이 100%이고 같은 채널을 띠로 이음. 맨 아래에 1명당 비용 | `channels[].spend`, `first` |
| 06 | street | 거리별 효과 | 점포에서 멀어지는 거리의 단면. 칸은 거리 구간, 천의 폭은 장당 첫 구매 | `bands` |
| 07 | towns | 동네별 설치 | 작은 거리 단면 6개. 천 1개가 현수막 1장이고 가운데 굵은 기둥이 점포에서 300m | `towns` |
| 08 | plan | 예산 재배분 | 가운데 기둥이 증감 0, 왼쪽 천이 감액, 오른쪽 천이 증액. 양옆은 표의 열 | `channels[].next`, `unit` |
| 09 | schedule | 일정과 위험 | 기둥이 매월 1일, 천의 폭이 기간. 아래에 위험, 판단 기준, 대응, 담당 표 | `jobs`, `months`, `.hem` |
| 10 | close | 마무리 | 왼쪽에 결론과 노랑 천의 목표, 오른쪽 큰 흰 천에 다음 할 일 세 줄 | HTML |

### 3.1 고르는 법
- 목표와 실적 비교: 02. 지표는 4개까지다. 5개가 넘으면 03으로 바꾸고 목표 자리에 기둥을 세운다. 비용처럼 낮을수록 좋은 지표는 라벨에 그렇게 적는다.
- 항목별 크기: 03. 항목은 3~7개다. 8개부터는 작은 항목을 "기타"로 합친다.
- 단계별 비율: 04. 단계는 3~6개다. 전체 인원의 폭으로 그리면 뒤 단계가 보이지 않으므로 앞 단계 대비 비율로 그린다.
- 들인 비중과 얻은 비중: 05. 항목은 3~6개, 가장 작은 비중은 5% 이상이어야 이름이 들어간다.
- 거리, 시간대, 가격대처럼 순서가 있는 구간: 06. 구간은 3~5개다.
- 같은 구조의 여러 지역: 07. 지역은 4~6개, 한쪽 구역의 현수막은 18장까지다. 더 많으면 천 1개를 5장이나 10장으로 바꾸고 출처 줄에 적는다.
- 증액과 감액: 08. 항목은 3~5개다.
- 기간이 있는 일: 09. 일은 3~6개, 기간은 3~8개월이다.
- 이웃한 두 장에 같은 형식을 쓰지 않는다. 03과 08은 둘 다 가로 천이므로 붙여 놓지 않는다.
- 숫자 하나가 결론인 장은 10의 왼쪽 노랑 천을 화면 폭의 3분의 2까지 키워 쓴다.

## 4. 콘텐츠 규칙
- 표지 제목은 명사구 두 줄이다. 줄마다 공백을 빼고 7자 이내로 쓰면 천을 채운다. 더 길면 글자 크기를 10cqw까지 줄이고 줄 수는 늘리지 않는다.
- 본문 제목은 숫자를 담은 한 주장이다. 공백 빼고 40자 이내, `~함`이나 `~임`으로 끝내고 한 줄을 지킨다. 넘치면 글자를 줄이지 말고 기간과 단위를 부제로 옮긴다.
- 부제는 무엇을 어떤 단위로 언제 기준으로 보여 주는지 적은 명사형이다. 문장으로 끝내지 않는다. 예: "채널별 도달 인원과 비중(명, %, 첫 접촉 채널 기준, 2026년 9월 7일~10월 18일)"
- 본문 문장도 `~함`, `~임`으로 끝내고 60자 이내로 쓴다. 라벨은 명사구다.
- 소재를 문장으로 끌어오지 않는다. "예산을 활짝 펼침", "성과가 내걸림" 같은 표현은 쓰지 않는다. 현수막은 그림에만 있고 글은 보고서다.
- 사물에 사람 동사를 붙이지 않는다. 은유 주어, 신조어, 느낌표, 과장어, em dash와 en dash를 쓰지 않는다.
- 숫자가 있는 장에는 `출처:`를 단다. 조사 방법, 집계일, 반올림 기준도 여기에 쓴다.
- 인과를 단정하지 않는다. 채널 성과는 "첫 접촉 채널 기준"처럼 배정 방식을 밝힌다.
- 표지의 한 줄 결과, 02의 결론, 10의 목표가 같은 지표를 써야 한다.
- 마무리에는 승인받을 일, 담당, 날짜를 쓴다. "감사합니다"나 "Q&A"로 닫지 않는다.
- 금액은 "1억 8,000만 원", "1만 5,000원"으로 쓴다. 표에서는 단위를 부제에 적고 숫자만 둔다.

### 4.1 샘플 원장
새 주제를 넣을 때도 이런 원장을 먼저 만들고 모든 장의 숫자를 여기서 가져온다.

- 회사: 솔담마켓(가상, 점포 6개). 캠페인: 빈 통 장보기, 2026년 9월 7일(월)~10월 18일(일) 6주. 보고일 2026년 11월 26일(목).
- 도달 420,000 = 현수막 152,000 + 영상 138,000 + 앱 64,000 + 점포 38,000 + 소식지 28,000. 목표 360,000의 117%.
- 전환: 420,000, 50,400(12%), 12,600(25%), 8,400(67%), 4,620(55%). 첫 구매 목표 7,000의 120%.
- 예산 18,000만 원 = 4,500 + 7,200 + 2,700 + 1,800 + 1,800. 첫 구매 8,400 = 3,000 + 1,200 + 1,500 + 2,250 + 450(현수막, 영상, 앱, 점포, 소식지 순서).
- 1명당 비용: 15,000원, 60,000원, 18,000원, 8,000원, 40,000원. 전체 21,429원, 목표 25,714원의 83%.
- 현수막 120장의 첫 구매 3,000명: 300m 안 60장 2,340명(장당 39명), 밖 60장 660명(장당 11명), 3.5배. 동네별 장수와 첫 구매도 같은 합계로 맞춘다.
- 2027년 봄: 총예산은 같고 7,200 + 2,700 + 3,600 + 3,600 + 900. 줄인 5,400과 늘린 5,400이 같다. 계산값 11,075명, 목표 10,500명(8,400명 대비 25% 증가).
- 현수막은 1장 37만 5,000원이므로 7,200만 원이면 192장이고, 80%는 154장이다.
- 일정: 지점 선정 1월 11~29일, 허가 2월 1일~3월 5일, 제작과 설치 3월 8일~4월 2일, 운영 4월 5일(월)~5월 16일(일), 점검 5월 17~28일.

## 5. 보존, 교체, 추가
### 5.1 보존
- 색 변수, Pretendard, 무대 CSS, 조작 막대와 장 넘김 스크립트, 그림 함수.
- 제목, 부제, 콘텐츠의 위치. 폭이 값이라는 약속. 노랑 천 하나.

### 5.2 교체
- 회사, 캠페인 이름, 제목, 부제, 출처, 표, 마무리 할 일은 HTML에서 고친다.
- 차트 숫자는 `DATA`에서만 고친다. 비중, 1명당 비용, 합계, 천의 폭은 계산된다.
- 그림 속 이름표는 `DATA.words`에 있다. 주제가 바뀌면 결과, 비용, 두 시기, 거리 안팎, 세는 단위를 여기서 고친다.
- `DATA.lead`에 05의 노랑 천이 될 채널의 `key`를 적는다. 03과 08은 1위 행이 노랑이다.
- `lead: true`는 `goals`, `steps`, `towns`, `jobs`에서 하나씩만 쓴다.
- 제목, 표지, 마무리의 숫자는 HTML에 있다. `DATA`를 고친 뒤 반드시 함께 고친다.
- 06과 07의 건물은 `DATA.place`로 고른다. `kind`가 `shop`이면 점포, `hall`이면 학교, 관공서, 사무실로 쓰는 일반 건물이고, `name`이 간판이다.

### 5.3 추가
- 장을 더할 때는 §3에서 이웃과 겹치지 않는 형식을 고르고 `DATA`에 묶음 하나, 그리기 함수 하나를 더한다.
- 간지는 표지 구도를 줄여 쓴다. 산호 바탕에 흰 천 하나, 부분 이름 하나만 두고 `data-hd-skip`을 단다.

## 6. 확장 규칙
### 6.1 숫자 차트와 표
| 형식 | 그리는 식 |
|---|---|
| 가로 막대 | `w = 값 ÷ 최댓값 × 990`. 왼쪽 기둥 x가 0이다. 행 간격은 `540 ÷ 항목 수`, 천 높이는 `min(74, 행 간격 - 34)` |
| 세로 비교 | 막대를 세우지 않는다. 기간이 순서라면 04처럼 기둥 사이 칸을 나누고 천의 폭으로 값을 읽게 한다. `w = 값 ÷ 최댓값 × 칸 폭 × 0.9` |
| 선(추이) | 기둥을 같은 간격으로 세우고 줄을 묶는 높이가 값이다. `y = 아래 - (값 - 최솟값) ÷ (최댓값 - 최솟값) × 높이`. 줄은 처짐 없이 `rope()`로 잇고 묶은 자리마다 고리(반지름 6)와 값을 적는다. 마지막 값에만 작은 노랑 천을 건다. 0에서 시작하지 않으면 축에 적는다 |
| 비중 | 줄 하나의 전체 폭이 100%다. `w = 1196 × 비중`. 이웃 천을 붙여 걸고 합이 100인지 확인한다. 원형 차트를 쓰지 않는다 |
| 증감 | 가운데 기둥이 0이다. `w = 차이의 절댓값 × 계수`. 증액 천은 211, 감액 천은 351을 넘지 않는 가장 큰 계수 하나를 양쪽에 쓴다 |
| 개수 | 천 1개가 1단위다. 21×16 크기로 한 줄에 9개씩 건다 |
| 일정 | `x = 190 + (날짜 - 첫날) × 1244 ÷ 전체 일수`. 끝나는 날을 폭에 포함한다 |
| 표 | `.hem`을 쓴다. 가로선은 1.5px 남보라이고 세로선, 줄무늬 바탕, 바깥 테두리는 없다. 첫 열은 800, 숫자 열은 오른쪽 정렬이다. 한 장에 6행까지 둔다 |

- 폭으로 값을 비교하는 천끼리는 높이를 같게 둔다. 넓이가 폭과 다른 순서로 보이지 않게 한다.
- 축은 0에서 시작한다. 선 차트만 예외다.
- 값 라벨이 천에 들어가지 않으면 천 끝에서 16~22 떨어진 곳에 쓴다.

### 6.2 차트가 필요 없는 주제
- 폭에 뜻이 없는 천은 모두 같은 폭으로 건다. 폭이 다르면 값으로 읽힌다.
- 원칙이나 약속 3~5개는 10의 오른쪽처럼 큰 흰 천 하나에 점선으로 나눈 행으로 쓴다. 카드 여러 개로 쪼개지 않는다.
- 순서가 있는 절차는 04의 기둥을 단계 경계로 쓰고, 같은 폭의 천에 할 일을 적는다. 숫자 자리에는 단계 이름을 둔다.
- 두 안의 비교는 가운데 기둥을 두고 양쪽에 같은 폭의 천을 건다. 권하는 안만 노랑이다.

### 6.3 숫자가 거의 없는 주제
- 없는 숫자를 만들어 차트를 채우지 않는다. 날짜, 담당, 개수처럼 확인된 값만 쓴다.
- 구성은 표지, 배경(표), 대상(06 거리 장면에 사람과 장소 이름), 약속(큰 천), 절차(기둥과 같은 폭의 천), 일정(09), 마무리로 바꾼다.
- 거리 장면을 쓸 때 칸 이름은 장소나 순간이고, 천에는 그 자리에서 전할 문구를 쓴다. 출처가 없는 장은 `.curb`를 비우지 말고 기준일이나 적용 범위를 적는다.

## 7. 작업 절차
1. 브리프에서 청중, 승인받을 내용, 기간, 핵심 지표를 뽑는다. 없으면 가안으로 정한다.
2. 원장을 만든다. 합계, 비율, 증감률, 1명당 비용, 날짜와 요일을 먼저 계산한다.
3. 장마다 결론 한 문장을 쓰고 §3.1로 형식을 고른다.
4. `DATA`와 HTML을 채운다. 제목의 숫자와 그림의 숫자를 나란히 놓고 대조한다.
5. 노랑 천이 장마다 결론 한 곳인지, 천의 폭이 식과 맞는지 본다.
6. 1600×900으로 열어 넘침, 겹침, 작은 글자를 보고 §9의 점검표를 통과시킨다.

## 8. 자주 하는 실수
- 글자를 넣으려고 작은 값의 천을 넓힌다. 글자를 밖으로 뺀다.
- 처짐을 크게 줘 옆단까지 휘게 만든다. 폭을 읽을 수 없다.
- 장식 천을 데이터 천과 섞는다. 값이 없는 천은 표지와 마무리에만 둔다.
- 산호 바탕에 흰색이나 회보라 작은 글자를 쓴다. 대비가 모자란다.
- 노랑을 제목 밑줄, 라벨, 천에 함께 쓴다. 노랑은 결론 천의 색이다(06의 땅 위 묶음선과 글자는 같은 결론이라 함께 쓴다).
- 전환 단계를 전체 인원 대비 폭으로 그려 뒤 단계가 사라진다.
- 비중을 반올림한 합이 100이 아닌데 그대로 둔다.
- `DATA`만 고치고 제목의 숫자를 그대로 둔다.
- 모든 장을 산호로 칠한다. 표와 비교가 많은 장은 밝은 바탕에 둔다.

## 9. 출력 계약과 점검표
- 기본 출력은 단일 HTML 파일이다. 외부 요청은 Pretendard CDN 하나다.
- 응답은 완성한 전체 HTML과 한 줄 요약이다. 중간에 "이하 생략"으로 끊지 않는다.
- 코드에 수정 흔적 주석을 남기지 않는다. 사용자에게 하는 답은 `~습니다`로 쓴다.
- 정보가 모자라도 되묻지 않고 가안으로 완성한다.

점검표:

1. 10장이 모두 있고 첫 장에만 `active`가 있는가.
2. CSS에 `vw`, `vh`가 없는가(무대 CSS 제외).
3. 본문 장의 제목, 부제, 콘텐츠 위치가 같고 `data-hd` 셋이 있는가.
4. 제목이 한 줄이고 `~함`, `~임`으로 끝나며 숫자를 담았는가.
5. 부제가 명사형이고 단위와 기준 시점이 있는가.
6. 천의 폭이 값에 비례하는가. 기둥이 기준값 자리에 있는가.
7. 노랑이 장마다 결론 한 곳인가.
8. 합계, 비율, 요일이 덱 전체에서 맞는가.
9. 숫자가 있는 장에 `출처:`가 있는가.
10. 출처를 뺀 글자가 15px 이상이고 출처가 12px 이상인가.
11. 산호 바탕 위 글자가 남보라인가.
12. em dash, en dash, 느낌표, 쪽 번호가 없는가.
13. 이웃한 장의 형식이 다른가.
14. 글자가 겹치거나 잘리지 않고 오른쪽 아래가 비어 있는가.
15. 인쇄하면 장 수와 쪽 수가 같은가.

## 10. PPTX 출력 모드
- `python-pptx`로 만들고 크기는 `Inches(13.333) × Inches(7.5)`다. HTML 한 장이 PPTX 한 장이다. 슬라이드를 통째로 그림으로 넣지 않는다.
- 색: street `F2695C`, air `FFF3EF`, cloth `FFFFFF`, dye `221A3E`, washed `5B5172`, flag `FFD23F`, seam `E3BDB5`, brick `E2574B`, haze `F78D81`.
- 글꼴은 Pretendard이고 `<a:latin>`과 `<a:ea>`를 함께 지정한다. 제목 27pt, 부제 14.5pt, 본문 10.5~12pt, 출처 7.5pt, 표지 제목 122pt다.

| 요소 | 구현 |
|---|---|
| 막대(03, 08) | PPT 기본 가로 막대 차트. 간격 너비 60%, 채움 street, 결론 막대만 flag, 윤곽 1.5pt dye. 데이터 레이블을 켠다. 기둥, 줄, 고리는 차트 위아래에 도형으로 더한다 |
| 비중(05) | 100% 누적 가로 막대 차트 하나에 계열을 채널로 둔다. 이음 띠는 자유형 도형이다 |
| 선 | 기본 꺾은선 차트. 선 2.25pt dye, 표식은 원 7pt, 마지막 점만 flag |
| 표(08의 열, 09의 위험) | 기본 표. 바탕 없음, 가로선 1pt dye, 첫 열 굵게 |
| 달성률과 전환(02, 04) | 사각형 도형의 폭을 비율로 계산하고, 계산에 쓴 값은 발표자 노트에 적는다 |
| 현수막 | `FreeformBuilder`로 아랫단만 처진 사각형을 만들고 네 귀에 0.05인치 원을 둔다. 폭은 값에 맞춘다 |
| 기둥 | 0.06인치 폭의 dye 사각형과 받침 사다리꼴 |
| 거리 장면(01, 06) | 건물, 땅, 점포는 사각형 도형, 사람은 원과 자유형. 묶음으로 만들어 잠근다 |
| 일정(09) | 월 기둥은 직선, 기간은 현수막 도형. 폭은 일수로 계산한다 |

- 도형 그림자와 차트 기본 테마색을 끈다. 쪽 번호는 넣지 않는다.
- 차트 값은 반드시 차트 데이터 시트에 넣어 사용자가 고칠 수 있게 한다.
- 파일 이름은 `street-banner-<주제>.pptx`다. §4와 §9를 그대로 적용한다.

## 11. 우선순위
1. 사실과 숫자의 정확성
2. 읽는 임원이 바로 판단할 수 있는 결론과 다음 할 일
3. 폭이 값이라는 약속과 정렬 위치
4. 색, 글꼴, 현수막 그림의 일관성
5. 장식

사용자가 디자인을 바꾸라고 분명히 말한 부분만 예외로 한다. 회사 색을 쓰라고 하면 `--street` 하나를 바꾸고, 그 위 남보라 글자의 대비가 4.5:1 이상인지 확인한다. 16:9 무대와 조작 스크립트는 언제나 그대로 둔다.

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
<title>캠페인 결과 발표 - AI ROASTING</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css">
<style>
:root { --street: #F2695C; --brick: #E2574B; --haze: #F78D81; --air: #FFF3EF; --cloth: #FFFFFF; --faded: #FBC3BA; --seam: #E3BDB5; --dye: #221A3E; --washed: #5B5172; --flag: #FFD23F; --gothic: 'Pretendard Variable', Pretendard, 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif; }
.slide, .slide * { margin: 0; padding: 0; box-sizing: border-box; }
body { margin: 0; background: var(--air); color: var(--dye); font-family: var(--gothic); font-variant-numeric: tabular-nums; word-break: keep-all; overflow: hidden; }
.slide { position: absolute; inset: 0; overflow: hidden; opacity: 0; visibility: hidden; background: var(--air); }
.slide.active { opacity: 1; visibility: visible; }
.slide.coral { background: var(--street); }
.lane-tag { position: absolute; left: 5cqw; top: 3.6cqh; font-size: 1cqw; line-height: 1.3; font-weight: 700; }
.lane-tag b { font-weight: 500; margin-left: 0.9cqw; }
.headline { position: absolute; left: 5cqw; width: 90cqw; top: 7.6cqh; font-size: 2.85cqw; line-height: 1.2; font-weight: 800; letter-spacing: -0.03em; white-space: nowrap; }
.caption { position: absolute; left: 5cqw; width: 90cqw; top: 15.9cqh; font-size: 1.5cqw; line-height: 1.25; font-weight: 700; letter-spacing: -0.015em; white-space: nowrap; }
.span { position: absolute; left: 5cqw; width: 90cqw; top: 24.6cqh; height: 65.4cqh; }
.span > svg { display: block; width: 100%; height: 100%; overflow: visible; }
.curb { position: absolute; left: 5cqw; bottom: 3.6cqh; width: 74cqw; font-size: 0.78cqw; line-height: 1.5; color: var(--washed); }
.coral .curb { color: var(--dye); }
.coral.paved .curb { color: var(--cloth); }
.scene { position: absolute; inset: 0; width: 100%; height: 100%; }
.w5 { font-weight: 500; }
.w6 { font-weight: 600; }
.w8 { font-weight: 800; }
.w9 { font-weight: 900; }
/* 표지 */
.big-print { position: absolute; left: 6.6cqw; top: 10.4cqh; width: 86.8cqw; text-align: center; font-size: 12.7cqw; line-height: 1.06; font-weight: 900; letter-spacing: -0.026em; white-space: nowrap; }
.pavement { position: absolute; left: 5cqw; right: 5cqw; bottom: 3.4cqh; display: flex; align-items: baseline; gap: 2.6cqw; color: var(--cloth); font-size: 1.12cqw; font-weight: 500; }
.pavement strong { font-size: 1.75cqw; font-weight: 800; letter-spacing: -0.02em; }
/* 일정과 위험 */
.stack { display: flex; flex-direction: column; justify-content: space-between; }
.stack > svg { display: block; width: 100%; height: 57%; overflow: visible; }
.hem { width: 100%; border-collapse: collapse; font-size: 1.12cqw; line-height: 1.35; }
.hem th { text-align: left; font-size: 1cqw; font-weight: 600; color: var(--washed); padding: 0 1cqw 0.9cqh 0; }
.hem td { border-top: 1.5px solid var(--dye); padding: 1.35cqh 1cqw 1.35cqh 0; font-weight: 500; }
.hem td:first-child { font-weight: 800; }
/* 마무리 */
.last-line { position: absolute; left: 5cqw; top: 8.4cqh; width: 33cqw; font-size: 4.7cqw; line-height: 1.2; font-weight: 800; letter-spacing: -0.035em; }
.goal { position: absolute; left: 7.4cqw; top: 53.6cqh; width: 27cqw; }
.goal b { display: block; font-size: 5.4cqw; line-height: 1.05; font-weight: 900; letter-spacing: -0.045em; white-space: nowrap; }
.goal span { display: block; margin-top: 1.5cqh; font-size: 1.3cqw; line-height: 1.45; font-weight: 600; }
.asks { position: absolute; left: 46.6cqw; top: 13.6cqh; width: 44.6cqw; height: 64cqh; list-style: none; display: grid; grid-template-rows: repeat(3, 1fr); }
.asks li { display: grid; grid-template-columns: 1fr 11.6cqw; align-content: center; column-gap: 2cqw; }
.asks li + li { border-top: 1.5px dashed var(--dye); }
.asks h3 { font-size: 1.95cqw; line-height: 1.3; font-weight: 800; letter-spacing: -0.025em; }
.asks p { margin-top: 1cqh; font-size: 1.2cqw; line-height: 1.5; font-weight: 500; }
.asks .due { align-self: center; font-size: 1.1cqw; line-height: 1.5; font-weight: 500; }
.asks .due b { display: block; font-size: 1.7cqw; line-height: 1.35; font-weight: 800; white-space: nowrap; }
@media print { body { overflow: visible; } .slide { position: relative; inset: auto; width: 1600px; height: 900px; opacity: 1; visibility: visible; break-after: page; } .slide:last-of-type { break-after: auto; } .sl-nav { display: none; } }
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
<section class="slide coral active" data-id="cover" data-hd-skip>
  <svg class="scene" id="cover-street" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true"></svg>
  <h1 class="big-print">빈 통 장보기<br>캠페인 결과 보고</h1>
  <div class="pavement"><strong>솔담마켓</strong><span>첫 구매 고객 8,400명으로 목표의 120%를 기록함</span><span>2026년 11월 26일 경영회의</span></div>
</section>
<section class="slide" data-id="summary">
  <p class="lane-tag">핵심 요약<b>빈 통 장보기 캠페인</b></p>
  <h2 class="headline" data-hd="title">첫 구매 고객이 8,400명으로 목표 7,000명의 120%를 기록함</h2>
  <p class="caption" data-hd="sub">핵심 지표 4개의 목표 대비 실적(%, 2026년 9월 7일~10월 18일)</p>
  <div class="span" data-hd="body"><svg id="goal-art" viewBox="0 0 1440 590" role="img" aria-label="도달 117%, 첫 구매 120%, 재구매율 110%, 1명당 비용 83%"></svg></div>
  <p class="curb">출처: 솔담마켓 마케팅팀 캠페인 집계(2026년 11월 20일). 재구매율은 첫 구매 후 4주 기준이며 11월 15일에 마감함.</p>
</section>
<section class="slide" data-id="reach">
  <p class="lane-tag">채널 성과<b>도달</b></p>
  <h2 class="headline" data-hd="title">거리 현수막이 5개 채널 중 가장 많은 15만 2,000명에게 도달함</h2>
  <p class="caption" data-hd="sub">채널별 도달 인원과 비중(명, %, 첫 접촉 채널 기준, 2026년 9월 7일~10월 18일)</p>
  <div class="span" data-hd="body"><svg id="reach-art" viewBox="0 0 1440 590" role="img" aria-label="채널별 도달 인원"></svg></div>
  <p class="curb">출처: 솔담마켓 마케팅팀 채널 집계, 현수막은 설치 지점 통행량 표본 조사(2026년 9~10월, 24개 지점).</p>
</section>
<section class="slide coral" data-id="steps">
  <p class="lane-tag">채널 성과<b>전환</b></p>
  <h2 class="headline" data-hd="title">도달 고객의 안내 방문 비율이 4개 단계 중 가장 낮은 12%임</h2>
  <p class="caption" data-hd="sub">단계별 인원과 다음 단계로 이어진 비율(명, %, 2026년 9월 7일~11월 15일)</p>
  <div class="span" data-hd="body"><svg id="steps-art" viewBox="0 0 1440 590" role="img" aria-label="도달에서 재구매까지 단계별 전환율"></svg></div>
  <p class="curb">출처: 솔담마켓 회원 데이터와 안내 페이지 접속 기록(2026년 11월 20일 집계).</p>
</section>
<section class="slide" data-id="spend">
  <p class="lane-tag">원인 1<b>예산 배분</b></p>
  <h2 class="headline" data-hd="title">예산의 40%를 쓴 영상 광고가 첫 구매에서는 14%를 차지함</h2>
  <p class="caption" data-hd="sub">채널별 예산 비중과 첫 구매 비중(%, 2026년 9월 7일~10월 18일 집행 기준)</p>
  <div class="span" data-hd="body"><svg id="spend-art" viewBox="0 0 1440 590" role="img" aria-label="예산 비중과 첫 구매 비중 비교"></svg></div>
  <p class="curb">출처: 솔담마켓 재무팀 집행 내역, 회원 가입 설문의 유입 경로 응답(2026년 10월). 비중은 소수 첫째 자리에서 반올림함.</p>
</section>
<section class="slide coral paved" data-id="street">
  <p class="lane-tag">원인 2<b>설치 거리</b></p>
  <h2 class="headline" data-hd="title">점포 300m 안 현수막의 장당 첫 구매가 39명으로 바깥의 3.5배임</h2>
  <p class="caption" data-hd="sub">점포와의 거리별 현수막 1장당 첫 구매 고객(명, 현수막 120장, 2026년 9월 7일~10월 18일)</p>
  <div class="span" data-hd="body"><svg id="street-art" viewBox="0 0 1440 590" role="img" aria-label="점포에서 떨어진 거리별 장당 첫 구매"></svg></div>
  <p class="curb">출처: 솔담마켓 현수막 설치 대장, 지점별 확인 번호 집계(2026년 10월). 거리는 가장 가까운 점포까지의 보행 거리임.</p>
</section>
<section class="slide" data-id="towns">
  <p class="lane-tag">원인 2<b>동네별 설치 지점</b></p>
  <h2 class="headline" data-hd="title">300m 안에 75%를 설치한 물빛동이 장당 첫 구매 35명으로 1위를 기록함</h2>
  <p class="caption" data-hd="sub">동네별 현수막 설치 장수와 장당 첫 구매 고객(장, 명, 6개 점포, 2026년 9월 7일~10월 18일)</p>
  <div class="span" data-hd="body"><svg id="towns-art" viewBox="0 0 1440 590" role="img" aria-label="여섯 동네의 거리 단면과 현수막 수"></svg></div>
  <p class="curb">출처: 솔담마켓 현수막 설치 대장, 지점별 확인 번호 집계(2026년 10월). 천 1개는 현수막 1장임.</p>
</section>
<section class="slide" data-id="plan">
  <p class="lane-tag">다음 캠페인<b>예산 재배분안</b></p>
  <h2 class="headline" data-hd="title">같은 예산 1억 8,000만 원으로 첫 구매 목표를 1만 500명으로 정함</h2>
  <p class="caption" data-hd="sub">채널별 예산 증감과 첫 구매 계산값(만 원, 명, 2026년 가을 실적과 2027년 봄 계획)</p>
  <div class="span" data-hd="body"><svg id="plan-art" viewBox="0 0 1440 590" role="img" aria-label="채널별 예산 증감"></svg></div>
  <p class="curb">출처: 솔담마켓 재무팀, 마케팅팀 계획안(2026년 11월). 계산값은 2026년 1명당 비용을 적용하고, 점포 안내는 8,000원에서 1만 원으로 높여 적용함.</p>
</section>
<section class="slide" data-id="schedule">
  <p class="lane-tag">다음 캠페인<b>일정과 위험</b></p>
  <h2 class="headline" data-hd="title">게시 허가를 3월 5일까지 받아야 4월 5일 시작이 가능함</h2>
  <p class="caption" data-hd="sub">준비부터 점검까지의 기간과 위험별 판단 기준(2027년 1월~5월)</p>
  <div class="span stack" data-hd="body">
    <svg id="schedule-art" viewBox="0 0 1440 336" role="img" aria-label="2027년 1월부터 5월까지 일정"></svg>
    <table class="hem">
      <thead><tr><th style="width:18%">위험</th><th style="width:32%">판단 시점과 기준</th><th>기준에 걸릴 때의 대응</th><th style="width:11%">담당</th></tr></thead>
      <tbody>
        <tr><td>게시 허가 지연</td><td>3월 5일, 허가 지점 154곳 미만</td><td>부족한 수량을 점포 외벽과 지정 게시대에 설치함</td><td>점포운영팀</td></tr>
        <tr><td>점포 안내 효율 하락</td><td>4월 25일, 1명당 비용 1만 2,000원 초과</td><td>남은 점포 안내 예산을 앱 알림에 배정함</td><td>마케팅팀</td></tr>
        <tr><td>현수막 폐기물 증가</td><td>5월 28일, 천 회수율 90% 미만</td><td>철거 업체 잔금을 회수 확인 후 지급함</td><td>총무팀</td></tr>
      </tbody>
    </table>
  </div>
  <p class="curb">출처: 솔담마켓 마케팅팀 실행 계획안(2026년 11월 26일). 운영 기간은 2027년 4월 5일(월)~5월 16일(일) 6주임.</p>
</section>
<section class="slide coral" data-id="close" data-hd-skip>
  <svg class="scene" id="close-street" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true"></svg>
  <h2 class="last-line">예산 재배분안<br>승인을 요청함</h2>
  <div class="goal"><b>1만 500명</b><span>2027년 봄 첫 구매 목표<br>2026년 가을 8,400명 대비 25% 증가</span></div>
  <ol class="asks">
    <li><div><h3>예산 5,400만 원을 재배정함</h3><p>영상 광고 4,500만 원, 소식지 900만 원을 줄이고 현수막 2,700만 원, 점포 안내 1,800만 원, 앱 알림 900만 원을 늘림</p></div><div class="due"><b>11월 26일(목)</b>경영회의 승인</div></li>
    <li><div><h3>300m 안 설치 지점 154곳을 확정함</h3><p>현수막 192장 중 80%를 점포 300m 안에 배치함</p></div><div class="due"><b>1월 29일(금)</b>점포운영팀</div></li>
    <li><div><h3>게시 허가를 받고 제작을 시작함</h3><p>허가 결과에 따라 3월 8일(월) 제작 수량을 확정함</p></div><div class="due"><b>3월 5일(금)</b>마케팅팀</div></li>
  </ol>
  <p class="curb">출처: 솔담마켓 마케팅팀 계획안(2026년 11월 26일). 총예산은 1억 8,000만 원으로 2026년 가을과 같음.</p>
</section>
</div>
<script>
/* 숫자는 이 블록에만 둔다. 금액은 만 원, 인원은 명이다. 비중, 단가, 합계는 아래에서 계산한다. */
const DATA = {
  /* 그림 안에 찍히는 이름표. result는 얻은 결과, count는 현수막처럼 세는 것의 단위 */
  words: { reach: '전체 도달', result: '첫 구매', cost: '1명당 비용', was: '2026년 가을', next: '2027년 봄', near: '300m 안', far: '300m 밖', count: '장' },
  /* 거리 장면의 건물. kind는 shop(차양이 있는 점포) 또는 hall(학교, 관공서, 사무실) */
  place: { kind: 'shop', name: '솔담마켓' },
  lead: 'video', /* 05에서 노랑 천을 거는 채널의 key */
  channels: [
    { key: 'banner', name: '거리 현수막', reach: 152000, spend: 4500, first: 3000, next: 7200, unit: 15000 },
    { key: 'video', name: '영상 광고', reach: 138000, spend: 7200, first: 1200, next: 2700, unit: 60000 },
    { key: 'push', name: '앱 알림', reach: 64000, spend: 2700, first: 1500, next: 3600, unit: 18000 },
    { key: 'store', name: '점포 안내', reach: 38000, spend: 1800, first: 2250, next: 3600, unit: 10000 },
    { key: 'paper', name: '소식지', reach: 28000, spend: 1800, first: 450, next: 900, unit: 40000 }
  ],
  goals: [
    { name: '도달', now: 420000, aim: 360000, show: '42만 명', aimShow: '목표 36만 명' },
    { name: '첫 구매 고객', now: 8400, aim: 7000, show: '8,400명', aimShow: '목표 7,000명', lead: true },
    { name: '4주 재구매율', now: 55, aim: 50, show: '55%', aimShow: '목표 50%' },
    { name: '첫 구매 1명당 비용', now: 21429, aim: 25714, show: '2만 1,429원', aimShow: '목표 2만 5,714원, 낮을수록 좋음' }
  ],
  steps: [
    { name: '도달', n: 420000 },
    { name: '안내 방문', n: 50400, how: '페이지 접속, 안내대 방문', lead: true },
    { name: '회원 신청', n: 12600, how: '빈 통 회원 등록' },
    { name: '첫 구매', n: 8400, how: '빈 통에 담아 결제' },
    { name: '재구매', n: 4620, how: '첫 구매 후 4주 이내' }
  ],
  bands: [
    { zone: '0~150m', sheets: 28, first: 1260, near: true },
    { zone: '150~300m', sheets: 32, first: 1080, near: true },
    { zone: '300~600m', sheets: 34, first: 442 },
    { zone: '600m 초과', sheets: 26, first: 218 }
  ],
  towns: [
    { name: '물빛동', near: 18, far: 6, first: 840, lead: true },
    { name: '솔내동', near: 15, far: 7, first: 682 },
    { name: '달재동', near: 11, far: 9, first: 520 },
    { name: '버들골', near: 8, far: 12, first: 420 },
    { name: '가온동', near: 5, far: 13, first: 306 },
    { name: '새길동', near: 3, far: 13, first: 232 }
  ],
  nextGoal: 10500,
  year: 2027,
  months: [1, 2, 3, 4, 5],
  jobs: [
    { name: '설치 지점 선정', from: [1, 11], to: [1, 29] },
    { name: '게시 허가', from: [2, 1], to: [3, 5], lead: true, mark: '3월 5일 허가 결과 확인' },
    { name: '제작과 설치', from: [3, 8], to: [4, 2] },
    { name: '캠페인 운영', from: [4, 5], to: [5, 16] },
    { name: '결과 점검', from: [5, 17], to: [5, 28] }
  ]
};
const HUE = { street: '#F2695C', brick: '#E2574B', haze: '#F78D81', air: '#FFF3EF', cloth: '#FFFFFF', faded: '#FBC3BA', seam: '#E3BDB5', dye: '#221A3E', washed: '#5B5172', flag: '#FFD23F' };
const comma = n => Math.round(n).toLocaleString('ko-KR');
const total = (rows, k) => rows.reduce((a, r) => a + r[k], 0);
const won = n => { const m = Math.floor(n / 10000), r = n % 10000; return (m ? m + '만' : '') + (m && r ? ' ' : '') + (r ? comma(r) : '') + (m && !r ? ' 원' : '원'); };

/* 그림 도구 */
function put(host, kind, at) {
  const node = document.createElementNS('http://www.w3.org/2000/svg', kind);
  for (const k in at) node.setAttribute(k, at[k]);
  return host.appendChild(node);
}
/* 인쇄 글자: 크기는 viewBox 단위, 본문 SVG에서 1단위는 1600×900의 1px */
function ink(host, x, y, words, size, { side = 'start', heft = 'w6', hue = HUE.dye } = {}) {
  const t = put(host, 'text', { x, y, 'text-anchor': side, class: heft, style: `font-size:${size}px;fill:${hue};letter-spacing:-0.02em` });
  t.textContent = words;
  return t;
}
const rope = (host, x1, y1, x2, y2, thick = 2, hue = HUE.dye) => put(host, 'path', { d: `M${x1} ${y1}L${x2} ${y2}`, stroke: hue, 'stroke-width': thick, fill: 'none', 'stroke-linecap': 'round' });
/* 줄: 두 기둥 사이에서 가운데가 dip만큼 처진다 */
const wire = (host, x1, y1, x2, y2, dip = 6, thick = 2) => put(host, 'path', { d: `M${x1} ${y1}Q${(x1 + x2) / 2} ${(y1 + y2) / 2 + dip * 2} ${x2} ${y2}`, stroke: HUE.dye, 'stroke-width': thick, fill: 'none' });
/* 현수막: x에서 x+w까지가 값이다. 아랫단만 처지고 윗단과 폭은 정확하다. */
function banner(host, x, y, w, h, hue, o = {}) {
  const g = put(host, 'g', {}), dip = o.dip ?? Math.min(12, 2 + w * 0.012), z = o.scale ?? 1, edge = o.edge === false ? 'none' : HUE.dye;
  if (o.up) { const inset = Math.min(7 * z, w / 4); rope(g, x + inset, y + 6 * z, x + inset - (o.lean ?? 0), y - o.up, 1.8 * z); rope(g, x + w - inset, y + 6 * z, x + w - inset + (o.lean ?? 0), y - o.up, 1.8 * z); }
  put(g, 'path', { d: `M${x} ${y}H${x + w}V${y + h}Q${x + w * 0.52} ${y + h + dip * 2} ${x} ${y + h}Z`, fill: hue, stroke: edge, 'stroke-width': (o.line ?? 2) * z, 'stroke-linejoin': 'round' });
  if (w > 70 && h > 36) {
    const low = v => { const u = (v - x) / w; return y + h + 4 * dip * u * (1 - u) - 1; };
    const fold = (a, b, c) => put(g, 'path', { d: `M${a} ${y + 3}L${b} ${low(b)}L${c} ${low(c)}Z`, fill: HUE.dye, opacity: 0.055 });
    fold(x + 6, x + w * 0.05, x + w * 0.1); fold(x + w - 6, x + w * 0.93, x + w * 0.87);
    if (w > 420) { fold(x + 6, x + w * 0.16, x + w * 0.19); fold(x + w - 6, x + w * 0.8, x + w * 0.78); }
  }
  if (o.vents) for (const [u, v] of o.vents) { const vx = x + w * u, vy = y + h * v, r = (o.ventR ?? 8) * z; put(g, 'path', { d: `M${vx - r} ${vy}A${r} ${r} 0 0 0 ${vx + r} ${vy}Z`, fill: o.behind ?? HUE.air, stroke: HUE.dye, 'stroke-width': 1.5 * z }); }
  if (o.rings !== false && w > 26) { const r = (o.ring ?? 3.4) * z, pad = 7 * z; for (const [cx, cy] of [[x + pad, y + pad], [x + w - pad, y + pad], [x + pad, y + h - pad + 1], [x + w - pad, y + h - pad + 1]]) put(g, 'circle', { cx, cy, r, fill: o.behind ?? HUE.air, stroke: HUE.dye, 'stroke-width': 1.6 * z }); }
  return g;
}
/* 가로등 기둥: arm이 1이면 오른쪽, -1이면 왼쪽으로 등을 단다. 0이면 등이 없다. */
function lamp(host, x, top, foot, { arm = 1, thick = 7, hue = HUE.dye, z = 1 } = {}) {
  const g = put(host, 'g', {});
  put(g, 'path', { d: `M${x} ${foot}V${top}`, stroke: hue, 'stroke-width': thick, 'stroke-linecap': 'round' });
  put(g, 'path', { d: `M${x - 11 * z} ${foot}H${x + 11 * z}L${x + 7 * z} ${foot - 26 * z}H${x - 7 * z}Z`, fill: hue });
  if (arm) {
    put(g, 'path', { d: `M${x} ${top + 2}q0 ${-20 * z} ${arm * 20 * z} ${-20 * z}h${arm * 14 * z}`, stroke: hue, 'stroke-width': thick * 0.62, fill: 'none', 'stroke-linecap': 'round' });
    put(g, 'path', { d: `M${x + arm * 28 * z} ${top - 21 * z}h${arm * 30 * z}l${-arm * 6 * z} ${9 * z}h${-arm * 18 * z}Z`, fill: hue });
  }
  return g;
}
function walker(host, x, foot, tall, hue = HUE.dye, step = 1) {
  const u = tall / 100, g = put(host, 'g', { transform: `translate(${x} ${foot}) scale(${u * step} ${u})`, fill: hue, stroke: hue, 'stroke-linecap': 'round' });
  put(g, 'circle', { cx: 2, cy: -91, r: 8.5, stroke: 'none' });
  put(g, 'path', { d: 'M-9 -76Q0 -83 10 -76L12 -40H-10Z', 'stroke-width': 2, 'stroke-linejoin': 'round' });
  put(g, 'path', { d: 'M-4 -42L-13 -3M6 -42L10 -22L17 -3', 'stroke-width': 8, fill: 'none' });
  put(g, 'path', { d: 'M9 -72L19 -44M-8 -72L-15 -48', 'stroke-width': 5.5, fill: 'none' });
  put(g, 'path', { d: 'M13 -43h13l-2 16h-9Z', 'stroke-width': 2, 'stroke-linejoin': 'round' });
}
function tree(host, x, foot, tall, hue) {
  put(host, 'path', { d: `M${x} ${foot}V${foot - tall * 0.6}M${x} ${foot - tall * 0.38}l${tall * 0.12} ${-tall * 0.13}`, stroke: hue, 'stroke-width': tall * 0.045, fill: 'none' });
  for (const [a, b, r] of [[0, 0.78, 0.22], [-0.16, 0.62, 0.17], [0.17, 0.64, 0.18]]) put(host, 'circle', { cx: x + tall * a, cy: foot - tall * b, r: tall * r, fill: hue });
}
function block(host, x, foot, w, h, hue, pane, { cols = 4, rows = 5, roof = 0 } = {}) {
  put(host, 'path', { d: `M${x} ${foot}V${foot - h}${roof ? `L${x + w / 2} ${foot - h - roof}L${x + w} ${foot - h}` : `H${x + w}`}V${foot}Z`, fill: hue });
  const cw = w / cols, rh = h / (rows + 0.6);
  for (let c = 0; c < cols; c++) for (let r = 0; r < rows; r++) put(host, 'rect', { x: x + cw * (c + 0.28), y: foot - h + rh * (r + 0.45), width: cw * 0.44, height: rh * 0.5, fill: pane });
}
/* 점포: 줄무늬 차양과 진열창이 있는 단층 건물 */
function shop(host, x, foot, w, h, sign) {
  const g = put(host, 'g', {}), n = 8, s = w / n;
  put(g, 'rect', { x, y: foot - h, width: w, height: h, fill: HUE.cloth, stroke: HUE.dye, 'stroke-width': Math.max(2, w / 90) });
  put(g, 'rect', { x: x - w * 0.03, y: foot - h * 1.05, width: w * 1.06, height: h * 0.07, fill: HUE.dye });
  for (let i = 0; i < n; i++) put(g, 'path', { d: `M${x + s * i} ${foot - h * 0.66}h${s}v${h * 0.14}a${s / 2} ${s / 2} 0 0 1 ${-s} 0Z`, fill: i % 2 ? HUE.cloth : HUE.dye, stroke: HUE.dye, 'stroke-width': Math.max(1, w / 160) });
  put(g, 'rect', { x: x + w * 0.09, y: foot - h * 0.4, width: w * 0.46, height: h * 0.28, fill: HUE.faded, stroke: HUE.dye, 'stroke-width': Math.max(1.5, w / 120) });
  put(g, 'path', { d: `M${x + w * 0.66} ${foot}v${-h * 0.42}h${w * 0.24}v${h * 0.42}`, fill: HUE.dye });
  if (sign) {
    ink(g, x + w / 2, foot - h * 0.76, sign, Math.min(h * 0.15, w * 0.9 / sign.length), { side: 'middle', heft: 'w8' });
    for (let i = 0; i < 4; i++) put(g, 'path', { d: `M${x + w * (0.14 + i * 0.1)} ${foot - h * 0.12}v${-h * 0.13}h${w * 0.06}v${h * 0.13}Z`, fill: i % 2 ? HUE.cloth : HUE.street, stroke: HUE.dye, 'stroke-width': 1.6 });
  }
}
/* 학교, 관공서, 사무실로 쓰는 2층 건물 */
function hall(host, x, foot, w, h, sign) {
  const g = put(host, 'g', {}), pen = Math.max(2, w / 90);
  put(g, 'rect', { x, y: foot - h, width: w, height: h, fill: HUE.cloth, stroke: HUE.dye, 'stroke-width': pen });
  put(g, 'rect', { x: x - w * 0.03, y: foot - h * 1.05, width: w * 1.06, height: h * 0.07, fill: HUE.dye });
  for (const [u, v] of [[0.09, 0.62], [0.31, 0.62], [0.53, 0.62], [0.75, 0.62], [0.09, 0.32], [0.75, 0.32]]) put(g, 'rect', { x: x + w * u, y: foot - h * v, width: w * 0.16, height: h * 0.2, fill: HUE.faded, stroke: HUE.dye, 'stroke-width': pen * 0.7 });
  put(g, 'path', { d: `M${x + w * 0.36} ${foot}v${-h * 0.33}h${w * 0.28}v${h * 0.33}Z`, fill: HUE.dye });
  if (sign) ink(g, x + w / 2, foot - h * 0.76, sign, Math.min(h * 0.15, w * 0.9 / sign.length), { side: 'middle', heft: 'w8' });
}
const landmark = (...at) => (DATA.place.kind === 'hall' ? hall : shop)(...at);
/* 만 원 단위 예산을 억과 만으로 나눠 쓴다 */
const budget = n => { const big = Math.floor(n / 10000), rest = n % 10000; return [big ? big + '억' : '', rest || !big ? comma(rest) + '만' : ''].filter(Boolean).join(' ') + ' 원'; };
const art = id => document.getElementById(id);

/* 01 표지: 앞의 큰 현수막과 같은 폭의 현수막이 소실점으로 멀어진다 */
(function cover() {
  const g = art('cover-street'), eye = [1130, 806], front = { l: 58, r: 1542, t: 58, b: 548 };
  put(g, 'rect', { x: 0, y: 806, width: 1600, height: 94, fill: HUE.dye });
  [[0, 210, 330, 4, 6], [196, 150, 236, 3, 4], [336, 170, 296, 4, 6], [498, 120, 190, 3, 4], [612, 130, 232, 3, 5], [736, 96, 150, 2, 3], [826, 104, 186, 3, 5], [1296, 110, 210, 3, 5], [1400, 90, 150, 2, 3], [1482, 130, 300, 3, 6]].forEach(([x, w, h, cols, rows], i) => block(g, x, 806, w, h, i % 2 ? HUE.haze : HUE.brick, i % 2 ? HUE.street : HUE.haze, { cols, rows }));
  const far = (v, s, i) => eye[i] + (v - eye[i]) * s;
  [0.075, 0.115, 0.17, 0.25, 0.37, 0.56].forEach((s, i) => {
    const l = far(front.l, s, 0), r = far(front.r, s, 0), t = far(front.t, s, 1), b = far(front.b, s, 1), side = 50 * s;
    lamp(g, l - side, t - 24 * s, 806 + 60 * s, { arm: 1, thick: 13 * s, z: 1.9 * s });
    lamp(g, r + side, t - 24 * s, 806 + 60 * s, { arm: -1, thick: 13 * s, z: 1.9 * s });
    rope(g, l, t, l - side, t - 14 * s, 5 * s); rope(g, r, t, r + side, t - 14 * s, 5 * s); rope(g, l, b, l - side, b + 10 * s, 5 * s); rope(g, r, b, r + side, b + 10 * s, 5 * s);
    banner(g, l, t, r - l, b - t, i === 4 ? HUE.flag : HUE.cloth, { dip: 34 * s, scale: Math.max(0.5, s * 2.2), behind: HUE.street, ventR: 9, vents: s > 0.2 ? [[0.1, 0.87], [0.3, 0.9], [0.7, 0.9], [0.9, 0.87]] : null });
  });
  tree(g, 330, 812, 150, HUE.dye);
  walker(g, 96, 809, 128, HUE.dye); walker(g, 178, 809, 112, HUE.dye, -1); walker(g, 1452, 809, 118, HUE.dye, -1); walker(g, 742, 808, 60); walker(g, 1290, 808, 70, HUE.dye, -1);
  for (const [x, y, v] of [[-20, 30, front.t + 14], [-20, 588, front.b - 14]]) rope(g, x, y, front.l + 16, v, 5);
  for (const [x, y, v] of [[1620, 30, front.t + 14], [1620, 588, front.b - 14]]) rope(g, x, y, front.r - 16, v, 5);
  banner(g, front.l, front.t, front.r - front.l, front.b - front.t, HUE.cloth, { dip: 17, line: 3, scale: 1.2, ring: 6.5, behind: HUE.street, ventR: 15, vents: [[0.035, 0.5], [0.965, 0.5]] });
})();

/* 02 요약: 기둥 사이 간격 = 목표 100%, 천의 폭 = 달성률 */
(function goals() {
  const g = art('goal-art'), gap = 420;
  DATA.goals.forEach((d, i) => {
    const x = i % 2 ? 770 : 30, y = i > 1 ? 316 : 14, rate = d.now / d.aim, w = gap * rate;
    lamp(g, x, y + 8, y + 250, { arm: 0 }); lamp(g, x + gap, y + 8, y + 250, { arm: 0 });
    wire(g, x, y + 22, x + gap, y + 22, 2);
    if (w > gap) rope(g, x + gap, y + 22, x + w, y + 24);
    banner(g, x, y + 40, w, 122, d.lead ? HUE.flag : HUE.street, { up: 16, vents: w > gap ? [[0.06, 0.8], [0.94, 0.8]] : null });
    ink(g, x + w / 2, y + 122, d.show, 56, { side: 'middle', heft: 'w9' });
    ink(g, x + 18, y + 208, d.name, 24, { heft: 'w8' }); ink(g, x + 18, y + 238, d.aimShow, 18, { heft: 'w5', hue: HUE.washed });
    ink(g, x + 660, y + 94, Math.round(rate * 100) + '%', 46, { side: 'end', heft: 'w9' }); ink(g, x + 660, y + 122, '목표 대비', 17, { side: 'end', hue: HUE.washed });
    if (!i) ink(g, x + gap - 16, y + 208, '기둥 사이 간격 = 목표 100%', 17, { side: 'end', hue: HUE.washed });
  });
})();

/* 03 도달: 줄마다 천 하나, 폭 = 인원 */
(function reach() {
  const g = art('reach-art'), rows = [...DATA.channels].sort((a, b) => b.reach - a.reach), all = total(rows, 'reach');
  const x0 = 196, room = 990, pitch = 540 / rows.length, k = room / rows[0].reach, h = Math.min(74, pitch - 34);
  /* 눈금은 1, 2, 5 단위 가운데 네 칸을 넘지 않는 가장 작은 간격 */
  const ten = 10 ** Math.floor(Math.log10(rows[0].reach / 4)), tick = [1, 2, 5, 10].map(m => m * ten).find(t => rows[0].reach / t <= 4);
  for (let v = 0; v <= rows[0].reach; v += tick) { rope(g, x0 + v * k, 4, x0 + v * k, 552, 1, HUE.seam); ink(g, x0 + v * k, 580, v < 10000 ? comma(v) : v / 10000 + '만', 17, { side: 'middle', hue: HUE.washed }); }
  lamp(g, x0, 2, 552, { arm: 0 }); lamp(g, 1424, 26, 552, { arm: -1 });
  rows.forEach((d, i) => {
    const y = 14 + i * pitch, w = d.reach * k, lead = i === 0;
    wire(g, x0, y, 1424, y, 3);
    banner(g, x0, y + 18, w, h, lead ? HUE.flag : HUE.street, { up: 15, vents: w > 300 ? [[1 - 30 / w, 0.62]] : null });
    ink(g, x0 - 24, y + 18 + h * 0.62, d.name, 23, { side: 'end', heft: 'w8' });
    ink(g, x0 + 24, y + 18 + h * 0.66, comma(d.reach), 38, { heft: 'w9' });
    ink(g, x0 + w + 22, y + 18 + h * 0.62, Math.round(d.reach / all * 100) + '%', 25, { heft: 'w8' });
  });
  ink(g, 1396, 500, DATA.words.reach, 19, { side: 'end' }); ink(g, 1396, 540, comma(all) + '명', 36, { side: 'end', heft: 'w9' });
})();

/* 04 전환: 기둥 사이 줄 = 앞 단계 100%, 천의 폭 = 다음 단계로 이어진 비율 */
(function steps() {
  const g = art('steps-art'), list = DATA.steps, gap = 1296 / (list.length - 1), x0 = 84;
  put(g, 'path', { d: 'M-160 556H1600', stroke: HUE.dye, 'stroke-width': 4 });
  list.forEach((d, i) => {
    const x = x0 + gap * i;
    ink(g, x, 34, comma(d.n), 40, { side: 'middle', heft: 'w9' }); ink(g, x, 64, d.name, 20, { side: 'middle', heft: 'w8' });
    lamp(g, x, 92, 556, { arm: 0, thick: 9, z: 1.2 });
    if (!i) return;
    const rate = d.n / list[i - 1].n, w = gap * rate, mid = x - gap / 2, y = 146;
    wire(g, x - gap, 112, x, 112, 6);
    rope(g, mid - w / 2 + 6, y + 6, x - gap, 112, 1.8); rope(g, mid + w / 2 - 6, y + 6, x, 112, 1.8);
    rope(g, mid - w / 2 + 6, y + 226, x - gap, y + 262, 1.8); rope(g, mid + w / 2 - 6, y + 226, x, y + 262, 1.8);
    banner(g, mid - w / 2, y, w, 232, d.lead ? HUE.flag : HUE.cloth, { up: 29, behind: HUE.street, vents: w > 120 ? [[0.25, 0.16], [0.75, 0.16], [0.25, 0.84], [0.75, 0.84]] : w > 60 ? [[0.5, 0.16], [0.5, 0.84]] : null });
    ink(g, mid, 468, Math.round(rate * 100) + '%', 58, { side: 'middle', heft: 'w9' });
    ink(g, mid, 502, list[i - 1].name + '에서 ' + d.name, 18, { side: 'middle', heft: 'w8' }); ink(g, mid, 530, d.how, 17, { side: 'middle', heft: 'w5' });
  });
})();

/* 05 예산과 첫 구매: 두 줄의 전체 폭 = 100%, 같은 채널을 끈으로 잇는다 */
(function spend() {
  const g = art('spend-art'), rows = [...DATA.channels].sort((a, b) => b.spend - a.spend), x0 = 214, room = 1196, h = 128, y1 = 46, y2 = 336;
  const put1 = total(rows, 'spend'), put2 = total(rows, 'first');
  lamp(g, x0 - 14, 8, 496, { arm: 0 }); lamp(g, x0 + room + 14, 8, 496, { arm: 0 });
  wire(g, x0 - 14, 26, x0 + room + 14, 26, 2); wire(g, x0 - 14, 316, x0 + room + 14, 316, 2);
  let a = x0, b = x0;
  rows.forEach(d => {
    const w = room * d.spend / put1, v = room * d.first / put2, lead = d.key === DATA.lead;
    put(g, 'path', { d: `M${a + 3} ${y1 + h + 14}C${a + 3} 250 ${b + 3} 240 ${b + 3} ${y2 - 24}H${b + v - 3}C${b + v - 3} 240 ${a + w - 3} 250 ${a + w - 3} ${y1 + h + 14}Z`, fill: lead ? '#FFEBAA' : '#FCE0DA', opacity: 0.9 });
    a += w; b += v;
  });
  a = x0; b = x0;
  rows.forEach(d => {
    const w = room * d.spend / put1, v = room * d.first / put2, dye = d.key === DATA.lead ? HUE.flag : HUE.street;
    banner(g, a, y1, w, h, dye, { up: 16, dip: 5 }); banner(g, b, y2, v, h, dye, { up: 16, dip: 5 });
    ink(g, a + w / 2, y1 + 52, d.name, w > 200 ? 23 : 19, { side: 'middle', heft: 'w8' }); ink(g, a + w / 2, y1 + 100, Math.round(d.spend / put1 * 100) + '%', w > 200 ? 46 : 34, { side: 'middle', heft: 'w9' });
    ink(g, b + v / 2, y2 + 52, d.name, v > 200 ? 23 : v > 100 ? 19 : 17, { side: 'middle', heft: 'w8' }); ink(g, b + v / 2, y2 + 100, Math.round(d.first / put2 * 100) + '%', v > 200 ? 46 : v > 100 ? 34 : 28, { side: 'middle', heft: 'w9' });
    ink(g, b + v / 2, 544, won(d.spend * 10000 / d.first), 22, { side: 'middle', heft: 'w8' });
    a += w; b += v;
  });
  ink(g, 0, y1 + 50, '예산', 25, { heft: 'w8' }); ink(g, 0, y1 + 82, budget(put1), 19, { hue: HUE.washed });
  ink(g, 0, y2 + 50, DATA.words.result, 25, { heft: 'w8' }); ink(g, 0, y2 + 82, comma(put2) + '명', 19, { hue: HUE.washed });
  ink(g, 0, 532, DATA.words.result, 19, { heft: 'w8' }); ink(g, 0, 558, DATA.words.cost, 19, { heft: 'w8' });
  ink(g, x0 + room, 584, '전체 평균 ' + won(Math.round(put1 * 10000 / put2)), 17, { side: 'end', hue: HUE.washed });
})();

/* 06 거리 단면: 가로축 = 점포와의 거리 구간, 천의 폭 = 장당 첫 구매 */
(function street() {
  const g = art('street-art'), floor = 448, list = DATA.bands, x0 = 210, gap = 1220 / list.length, k = (gap - 35) / Math.max(...list.map(d => d.first / d.sheets));
  [[210, 120, 90, 4, 3], [336, 150, 140, 4, 5], [496, 100, 84, 3, 3], [606, 170, 126, 5, 4], [786, 90, 156, 3, 6], [886, 130, 96, 4, 3], [1026, 96, 170, 3, 6], [1130, 150, 110, 4, 4], [1290, 100, 186, 3, 7], [1398, 130, 128, 4, 5]].forEach(([x, w, h, cols, rows], i) => block(g, x, floor, w, h, i % 2 ? HUE.haze : HUE.brick, HUE.street, { cols, rows }));
  put(g, 'rect', { x: -160, y: floor, width: 1760, height: 240, fill: HUE.dye });
  landmark(g, -52, floor, 232, 250, DATA.place.name);
  list.forEach((d, i) => {
    const x = x0 + gap * i, per = d.first / d.sheets, w = per * k, mid = x + gap / 2, y = 56, big = w > 180;
    wire(g, x, 24, x + gap, 24, 5);
    rope(g, mid - w / 2 + 6, y + 6, x, 24, 1.8); rope(g, mid + w / 2 - 6, y + 6, x + gap, 24, 1.8);
    rope(g, mid - w / 2 + 6, y + 134, x, y + 156, 1.8); rope(g, mid + w / 2 - 6, y + 134, x + gap, y + 156, 1.8);
    banner(g, mid - w / 2, y, w, 140, d.near ? HUE.flag : HUE.cloth, { up: 28, behind: HUE.street, vents: big ? [[0.12, 0.85], [0.88, 0.85]] : null });
    ink(g, mid, big ? y + 90 : y + 202, Math.round(per) + '명', big ? 62 : 42, { side: 'middle', heft: 'w9' });
    ink(g, mid, floor + 34, d.zone, 23, { side: 'middle', heft: 'w8', hue: HUE.cloth }); ink(g, mid, floor + 62, `${d.sheets}${DATA.words.count}, ${comma(d.first)}명`, 18, { side: 'middle', hue: HUE.cloth });
  });
  for (let i = 0; i <= list.length; i++) lamp(g, x0 + gap * i, 6, floor + 4, { arm: i === list.length ? -1 : 1, thick: 9, z: 1.15 });
  tree(g, 476, floor, 104, HUE.dye); tree(g, 1392, floor, 118, HUE.dye); tree(g, 770, floor, 92, HUE.dye);
  walker(g, 260, floor + 2, 88, HUE.dye, -1); walker(g, 330, floor + 2, 78, HUE.dye, -1); walker(g, 408, floor + 2, 86); walker(g, 606, floor + 2, 84, HUE.dye, -1); walker(g, 672, floor + 2, 58, HUE.dye, -1); walker(g, 940, floor + 2, 86); walker(g, 1236, floor + 2, 84, HUE.dye, -1);
  for (const near of [true, false]) {
    const set = list.filter(d => !!d.near === near), i = list.indexOf(set[0]), l = x0 + gap * i + 12, r = x0 + gap * (i + set.length) - 12, hue = near ? HUE.flag : HUE.cloth;
    put(g, 'path', { d: `M${l} ${floor + 82}v10H${r}v-10`, fill: 'none', stroke: hue, 'stroke-width': 3 });
    ink(g, (l + r) / 2, floor + 124, `${near ? DATA.words.near : DATA.words.far} ${total(set, 'sheets')}${DATA.words.count}, ${DATA.words.count}당 ${Math.round(total(set, 'first') / total(set, 'sheets'))}명`, 25, { side: 'middle', heft: 'w8', hue });
  }
})();

/* 07 동네별 거리 단면: 천 1개 = 현수막 1장, 가운데 기둥 = 점포에서 300m */
(function towns() {
  const g = art('towns-art');
  DATA.towns.forEach((d, i) => {
    const x = i % 2 ? 750 : 0, y = Math.floor(i / 2) * 202, floor = y + 146, all = d.near + d.far, row = 9, step = 24;
    ink(g, x, y + 40, d.name, 27, { heft: 'w8' }); ink(g, x, y + 98, (d.first / all).toFixed(1).replace('.0', '') + '명', 40, { heft: 'w9' }); ink(g, x, y + 126, `${DATA.words.count}당 ${DATA.words.result}`, 17, { hue: HUE.washed });
    put(g, 'path', { d: `M${x + 134} ${floor}H${x + 690}`, stroke: HUE.dye, 'stroke-width': 4 });
    landmark(g, x + 142, floor, 70, 72);
    [x + 228, x + 460, x + 688].forEach((p, n) => lamp(g, p, y + 4, floor, { arm: 0, thick: n === 1 ? 7 : 4, z: 0.7 }));
    [[d.near, x + 236, d.lead ? HUE.flag : HUE.street], [d.far, x + 470, HUE.cloth]].forEach(([n, sx, dye], side) => {
      for (let r = 0; r < 2; r++) wire(g, side ? x + 460 : x + 228, y + 16 + r * 46, side ? x + 688 : x + 460, y + 16 + r * 46, 1, 1.4);
      for (let c = 0; c < n; c++) banner(g, sx + (c % row) * step, y + 27 + Math.floor(c / row) * 46, 21, 16, dye, { up: 9, dip: 2, line: 1.5, rings: false });
    });
    ink(g, x + 344, floor + 28, `${DATA.words.near} ${d.near}${DATA.words.count}(${Math.round(d.near / all * 100)}%)`, 18, { side: 'middle', heft: 'w8' }); ink(g, x + 574, floor + 28, `${DATA.words.far} ${d.far}${DATA.words.count}`, 18, { side: 'middle', hue: HUE.washed });
  });
})();

/* 08 재배분: 가운데 기둥 = 증감 0, 왼쪽 천 = 감액, 오른쪽 천 = 증액 */
(function plan() {
  const g = art('plan-art'), rows = [...DATA.channels].sort((a, b) => (b.next - b.spend) - (a.next - a.spend)), axis = 716, pitch = 460 / rows.length;
  /* 증액은 211, 감액은 351까지. 넘으면 다음 열의 숫자와 부딪친다 */
  const shift = rows.map(d => d.next - d.spend), k = Math.min(211 / Math.max(1, ...shift), 351 / Math.max(1, ...shift.map(v => -v)));
  const cols = [[0, 'start', '채널'], [312, 'end', DATA.words.was], [1010, 'start', ''], [1150, 'end', DATA.words.next], [1290, 'end', DATA.words.result + ' 실적'], [1440, 'end', DATA.words.result + ' 계산값']];
  cols.forEach(([x, side, t]) => t && ink(g, x, 18, t, 17, { side, hue: HUE.washed }));
  ink(g, axis - 22, 18, '감액', 17, { side: 'end', hue: HUE.washed }); ink(g, axis + 22, 18, '증액', 17, { hue: HUE.washed });
  rows.forEach((d, i) => {
    const y = 40 + i * pitch, gap = d.next - d.spend, w = Math.abs(gap) * k, up = gap > 0, base = y + 58;
    rope(g, 0, y + pitch - 6, 1440, y + pitch - 6, 1, HUE.seam);
    ink(g, 0, base, d.name, 25, { heft: 'w8' }); ink(g, 312, base, comma(d.spend), 25, { side: 'end' });
    wire(g, axis - 370, y + 8, axis + 250, y + 8, 2, 1.6);
    if (gap) banner(g, up ? axis : axis - w, y + 22, w, 50, i === 0 ? HUE.flag : up ? HUE.street : HUE.cloth, { up: 12 });
    ink(g, up ? axis + w + 16 : axis - w + (w > 150 ? 24 : -16), base - 1, (up ? '+' : gap ? '-' : '±') + comma(Math.abs(gap)), 27, { side: !up && w <= 150 ? 'end' : 'start', heft: 'w9' });
    ink(g, 1150, base, comma(d.next), 25, { side: 'end', heft: 'w8' }); ink(g, 1290, base, comma(d.first), 25, { side: 'end' }); ink(g, 1440, base, comma(d.next * 10000 / d.unit), 25, { side: 'end', heft: 'w8' });
  });
  lamp(g, axis, 14, 500, { arm: 0 });
  const sum = rows.reduce((a, d) => a + d.next * 10000 / d.unit, 0);
  rope(g, 0, 500, 1440, 500, 3);
  ink(g, 0, 542, '합계', 25, { heft: 'w8' }); ink(g, 312, 542, comma(total(rows, 'spend')), 25, { side: 'end', heft: 'w8' }); ink(g, 1150, 542, comma(total(rows, 'next')), 25, { side: 'end', heft: 'w8' }); ink(g, 1290, 542, comma(total(rows, 'first')), 25, { side: 'end', heft: 'w8' }); ink(g, 1440, 542, comma(sum), 25, { side: 'end', heft: 'w8' });
  ink(g, axis, 542, '증감 0', 20, { side: 'middle', heft: 'w8' });
  ink(g, 1440, 580, `목표 ${comma(DATA.nextGoal)}명은 계산값보다 ${comma(Math.abs(sum - DATA.nextGoal))}명 ${sum < DATA.nextGoal ? '높게' : '낮게'} 설정함`, 19, { side: 'end' });
})();

/* 09 일정: 기둥 = 매월 1일, 천의 폭 = 기간(시작일 0시부터 종료일 24시) */
(function schedule() {
  const g = art('schedule-art'), at = (m, d) => Date.UTC(DATA.year, m - 1, d) / 864e5, first = DATA.months[0], end = DATA.months[DATA.months.length - 1] + 1;
  const x0 = 190, k = 1244 / (at(end, 1) - at(first, 1)), px = v => x0 + (v - at(first, 1)) * k, pitch = 292 / DATA.jobs.length;
  for (let m = first; m <= end; m++) { lamp(g, px(at(m, 1)), 28, 330, { arm: 0, thick: 4, z: 0.7, hue: HUE.washed }); if (m < end) ink(g, px(at(m, 1)) + 12, 18, m + '월', 19, { heft: 'w8' }); }
  DATA.jobs.forEach((d, i) => {
    const y = 34 + i * pitch, l = px(at(...d.from)), w = px(at(...d.to) + 1) - l, mid = l + w / 2;
    wire(g, x0, y, px(at(end, 1)), y, 1, 1.6);
    banner(g, l, y + 11, w, 38, d.lead ? HUE.flag : HUE.street, { up: 10, dip: 3 });
    ink(g, 0, y + 37, d.name, 22, { heft: 'w8' }); ink(g, mid, y + 36, `${d.from.join('.')}~${d.to.join('.')}`, w > 130 ? 19 : 17, { side: 'middle', heft: 'w8' });
    if (d.mark) ink(g, l + w + 16, y + 36, d.mark, 19, { heft: 'w8' });
  });
})();

/* 10 마무리 */
(function close() {
  const g = art('close-street'), soft = { behind: HUE.street };
  put(g, 'path', { d: 'M0 826H1600', stroke: HUE.dye, 'stroke-width': 4 });
  lamp(g, 40, 372, 826, { arm: 0, thick: 11, z: 1.3 }); lamp(g, 650, 62, 826, { arm: -1, thick: 13, z: 1.6 }); lamp(g, 1560, 62, 826, { arm: -1, thick: 13, z: 1.6 });
  wire(g, 650, 74, 1560, 74, 5, 3); wire(g, 40, 392, 650, 392, 6, 3);
  for (const [x, v] of [[90, 40], [612, 650]]) { rope(g, x, 440, v, 392, 3); rope(g, x, 724, v, 752, 3); }
  for (const [x, v] of [[706, 650], [1504, 1560]]) { rope(g, x, 116, v, 74, 3); rope(g, x, 712, v, 744, 3); }
  banner(g, 84, 434, 534, 296, HUE.flag, { ...soft, dip: 9, scale: 1.3, ring: 4.6, up: 36, vents: [[0.1, 0.9], [0.9, 0.9]] });
  banner(g, 700, 110, 810, 608, HUE.cloth, { ...soft, dip: 10, scale: 1.3, ring: 4.6, up: 30 });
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
