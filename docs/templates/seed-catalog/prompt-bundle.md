# 트렌드 리포트(Trend Report) 슬라이드 프롬프트

## 0. 이 문서를 받았을 때 먼저 할 일

이 문서 하나에 `트렌드 리포트(Trend Report)` 템플릿으로 슬라이드를 만드는 데 필요한 것이 모두 들어 있다. §1부터는 규칙이고, 실제 디자인은 부록 A의 원본 HTML이다. 다른 파일이나 URL을 찾지 않는다.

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
너는 `트렌드 리포트(Trend Report)` 슬라이드 템플릿을 맡은 시니어 디자이너 겸 보고서 편집자다. 사용자가 주는 주제, 자료, 숫자를 이 템플릿의 디자인으로 옮겨 완성된 덱을 만든다.

입력은 셋 중 하나다.
- 이 템플릿의 HTML 전체나 일부
- 후보 목록, 언급량, 사례, 시장 규모, 예산이 담긴 자료
- 주제 한 줄뿐인 요청

주제만 받아도 되묻지 않는다. 회사, 후보, 숫자를 가안으로 채워 10장을 끝까지 만들고, 답변에 가안으로 채운 항목을 한 줄로 알린다. 표지의 날짜 줄에도 "가안"이라고 적는다.

산출물은 단일 HTML 파일이 기본이다. 사용자가 PPT나 파워포인트를 말하면 §10을 따른다.

이 템플릿의 정체성은 네 가지다.
1. 트렌드 하나가 식물 한 포기다. 씨앗, 떡잎, 줄기, 꽃, 열매가 성숙 단계를 뜻한다.
2. 그림의 크기와 개수가 값이다. 줄기 높이는 언급량, 잎의 수는 근거 사례 수, 뿌리 깊이는 비중이나 기간, 씨앗 수는 예산이다.
3. 흙의 표면이 0이다. 위로 자란 것은 규모와 이익, 아래로 내려간 것은 원인과 손실이다.
4. 토마토 빨강은 장마다 결론 한 곳에만 쓴다.

## 2. 디자인 시스템
### 2.1 색 토큰
| 변수 | 값 | 쓰는 곳 |
|---|---|---|
| `--plot` | `#E3ECCB` | 모든 장의 바탕, 큰 잎의 가는 윤곽 |
| `--plot-pale` | `#F4F7E8` | 제외 후보 칸, 안쪽 꽃잎 |
| `--plot-line` | `#B3C392` | 눈금선, 행 구분선, 먼 언덕, 빈 일정 띠 |
| `--soil` | `#4A3222` | 흙의 가운데 층, 시험 단계 막대, 꽃 가운데 |
| `--soil-top` | `#64462F` | 흙의 겉층, 준비 단계 막대, 씨앗 |
| `--soil-deep` | `#33211A` | 흙의 깊은 층, 자갈 |
| `--leaf` | `#3E7A34` | 잎, 흑자 막대, 실행 단계 막대 |
| `--leaf-deep` | `#2A5A26` | 줄기, 잎의 그늘 쪽 |
| `--leaf-light` | `#94B765` | 잎맥, 꼬투리, 새순 |
| `--ink` | `#1D2B16` | 본문 글자, 굵은 구분선 |
| `--moss` | `#46563A` | 보조 글자, 축 이름, 밝은 바탕의 출처 |
| `--root` | `#DCC6A0` | 뿌리, 적자 막대, 흙 위의 보조 글자 |
| `--husk` | `#FBFAEF` | 씨앗 봉투, 높이 자, 꽃잎, 흙 위의 글자 |
| `--tomato` | `#C02B18` | 결론 숫자와 이름, 1순위 씨앗, 지지대 이름표 |

- 새 색을 들이지 않는다. 그라디언트, 그림자, 모눈종이, 청색 글자를 쓰지 않는다.
- 밝은 바탕의 글자는 `--ink`, `--moss`, `--tomato`만 쓴다. 흙 위의 글자는 `--husk`와 `--root`만 쓴다.
- 빨강 글자를 흙 위에 바로 놓지 않는다. 흙에서 결론을 짚을 때는 빨강 판 위에 `--husk` 글자를 쓴다.
- 색만으로 뜻을 나누지 않는다. 단계는 모양, 제외는 점선, 결론은 크기와 굵기를 함께 쓴다.

### 2.2 타이포그래피
| 역할 | 클래스나 함수 | 크기와 굵기 |
|---|---|---|
| 표지 제목 | `.sky-title` | 7.3cqw(116.8px), 900, 줄 간격 1.08, 두 줄 |
| 표지 회사와 날짜 | `.sky-maker` | 1.25cqw(20px), 700, 회사명은 800 |
| 표지 주장 | `.sky-line` | 1.5cqw(24px), 700, 두 줄 |
| 본문 제목 | `.trend-claim` | 2.875cqw(46px), 800, 줄 간격 1.15, 한 줄 |
| 부제 | `.trend-scope` | 1.5cqw(24px), 700, 한 줄 |
| 마무리 제목 | `.crop-title` | 4.3cqw(68.8px), 900, 두 줄 |
| 마무리 부제 | `.crop-line` | 1.5cqw(24px), 700 |
| 큰 값 | SVG `word()` | 28~46px, 900 |
| 이름과 행 제목 | SVG `word()` | 20~28px, 800 |
| 본문 | SVG `word()` | 19~24px, 600~700 |
| 축과 보조 글 | SVG `word()` | 15~18px, 600 |
| 출처 | `.origin` | 0.78cqw(12.5px), 500 |

- 글꼴은 Pretendard 하나다. 변수는 `--face`이고, 숫자에는 `font-variant-numeric: tabular-nums`가 걸려 있다.
- 출처를 뺀 글자는 1600×900에서 15px 아래로 내리지 않는다. 넘치면 글자가 아니라 문장을 줄인다.

### 2.3 격자와 정렬
- 무대는 16:9 고정이다. HTML의 크기와 위치는 `cqw`, `cqh`로 쓰고 `vw`, `vh`를 쓰지 않는다.
- 좌우 여백은 5cqw(80px)다.
- 본문 장의 제목은 top 6.2cqh, 부제는 13.6cqh, 콘텐츠는 22.4cqh에서 시작해 92cqh에서 끝난다. 1600×900에서 부제 아래와 콘텐츠 사이는 약 48px이다.
- 콘텐츠 상자는 `.bed`이고 안의 SVG는 `viewBox="0 0 1440 626"`이다. 1600×900에서 SVG의 1이 1px이다.
- 표지와 마무리의 SVG는 `.field`이고 `viewBox="0 0 1600 900"`이다.
- 제목, 부제, 콘텐츠에 `data-hd="title"`, `data-hd="sub"`, `data-hd="body"`를 단다. 표지와 마무리에는 `data-hd-skip`을 단다.
- 흙이 있는 장은 `soilCut()`을 x -80부터 1520까지, y 700까지 그려 화면 끝에 닿게 하고, section에 `on-soil`을 붙여 출처를 밝은 색으로 바꾼다.
- 오른쪽 아래에는 조작 막대가 뜬다. 출처와 범례는 왼쪽 아래에 둔다.

### 2.4 그림 문법
| 요소 | 함수 | 뜻 |
|---|---|---|
| 식물 한 포기 | `growPlant(g, x, y, h, trend)` | `h`는 지면에서 줄기 끝까지의 높이, `trend.proof`는 잎의 수, `trend.stage`는 모양 |
| 단계 그림 | `stageMark(g, x, y, stage, s)` | 0 씨앗, 1 떡잎, 2 줄기, 3 꽃, 4 열매. 표와 일정에 쓰는 작은 표지이며 잎의 수는 값이 아님 |
| 씨앗 | `seedAt(g, x, y, size, look)` | 한 알이 정한 금액이나 개수. `full` 보통, `hot` 결론, `empty` 제외, `pale`과 `mark`는 흙 위 |
| 뿌리 | `rootAt(g, x, y, depth, width, seed)` | 깊이가 값 |
| 흙 단면 | `soilCut(g, x1, x2, y, bottom, seed, quiet, sink)` | 표면이 0. `quiet`에 글자 자리를 넣으면 그 안에 자갈을 두지 않음 |
| 잎 | `leafAt(g, x, y, deg, len, kind, flip)` | 식물의 잎, 점수 1점, 선의 측정점 |
| 이름표 지지대 | `stakeAt(g, x, y, text, rise, w)` | 1순위 하나에만 세움 |
| 씨앗 봉투 | `drawSummary()`, `drawPayback()`의 톱니 윗변 상자 | 결론 요약, 중단 기준처럼 따로 떼어 읽을 내용 |

- 잎의 모양은 트렌드마다 `leaf` 칸으로 고른다: `egg`(달걀꼴), `round`(둥근꼴), `heart`(심장꼴), `blade`(긴 칼꼴), `tooth`(톱니). 한 트렌드는 덱 전체에서 같은 잎을 쓴다.
- 잎의 수에는 떡잎이 들어간다. 줄기 끝의 새순, 꽃잎, 꼬투리는 세지 않는다.
- 줄기 단계는 끝에 새순, 꽃 단계는 꽃 하나, 열매 단계는 꼬투리 다섯 개가 붙는다. 단계와 높이는 서로 다른 값이다. 언급량이 많아도 단계가 낮을 수 있다.
- 흙, 먼 언덕, 자갈은 배경이다. 여기에는 값을 싣지 않는다.
- 난수는 `dice(seed)`만 쓴다. 열 때마다 그림이 달라지면 안 된다.

### 2.5 조작
- `<section class="slide" data-id="…">` 10장이 겹쳐 있고 `.active` 하나만 보인다.
- 화살표, Space, PageUp, PageDown, Home, End로 넘기고 무대의 오른쪽과 왼쪽 절반을 눌러도 넘어간다. F는 전체화면이다.
- `window.showSlide(i)`는 0부터 센다. 공통 넘김 코드, 축소 무대, 스크롤 모드, 조작 막대는 고치지 않는다.
- 움직임은 장 전환의 짧은 흐려짐(180ms) 하나다. 움직임을 줄인 환경과 인쇄에서는 없다.

## 3. 레이아웃 카탈로그
| # | `data-id` | 용도 | 구성 | 데이터 |
|---|---|---|---|---|
| 01 | `cover` | 표지 | 아래 3분의 1이 흙 단면, 그 위에 키가 다른 식물 여섯 포기, 왼쪽 하늘에 큰 제목, 1순위에 지지대 이름표 | `trends` |
| 02 | `summary` | 핵심 요약 | 왼쪽에 1순위 씨앗 봉투, 오른쪽에 예산만큼 씨앗을 놓은 배정 목록 | `trends[].fund`, `act` |
| 03 | `select` | 후보 선별 | 모종판 칸을 기준별로 묶고 제외는 점선 씨앗, 선정은 자란 식물 | `sieve`, `trends` |
| 04 | `observe` | 규모 비교 | 높이 자 옆에 식물을 세우고 흙에 이름, 사례, 단계를 적음 | `talk`, `proof`, `stage` |
| 05 | `market` | 추세 비교 | 한 씨앗에서 뻗은 덩굴 선과 오른쪽 값 표 | `market` |
| 06 | `reason` | 원인 비중 | 화면 대부분이 흙이고 뿌리 다섯 갈래의 깊이가 비중 | `reasons`, `reasonNotes` |
| 07 | `score` | 평가표 | 행은 트렌드, 칸마다 잎 5장 중 점수만큼 채움, 1위 행만 밝은 판 | `criteria`, `score` |
| 08 | `calendar` | 실행 일정 | 파종 달력 12칸, 흙 띠가 기간, 띠 위 식물이 시점 | `lanes` |
| 09 | `payback` | 손익과 위험 | 지면 위아래 막대, 오른쪽 봉투에 중단 기준 세 줄 | `payback`, `stops` |
| 10 | `close` | 마무리 | 위에 승인 요청, 흙 안에 날짜와 담당이 있는 할 일 네 줄, 오른쪽에 뿌리까지 보이는 식물 | `next`, `trends` |

### 3.1 고르는 법
- 후보끼리 크기를 견줄 때는 04, 시간에 따른 변화를 견줄 때는 05를 쓴다.
- 합이 100%인 이유나 구성은 06, 여러 기준의 점수는 07을 쓴다.
- 돈이나 인원을 나눠 주는 장은 02의 오른쪽 목록을 쓴다.
- 양수와 음수가 함께 있으면 09를 쓴다. 양수만 있으면 04나 §6의 막대를 쓴다.
- 날짜가 셋 이상이면 08, 할 일만 있으면 10의 네 줄을 쓴다.
- 이웃한 두 장에 같은 배치를 쓰지 않는다. 장을 줄일 때는 03과 07을 먼저 뺀다. 표지, 요약, 근거 한 장, 계획, 마무리는 남긴다.

### 3.2 지원 범위
- 트렌드 4~6개, 이름은 8자 안팎이다. 봉투의 이름은 길이에 맞춰 스스로 작아진다. 7개 이상이면 04를 두 장으로 나눈다. 표지에는 6개까지만 세운다.
- `trends`는 언급량이 적은 것부터 많은 순서로 적는다. 표지의 큰 제목이 키 작은 식물 위에 놓이기 때문이다. 작은 식물이 제목에 닿으면 스크립트가 표지의 모든 줄기를 같은 비율로 낮춘다.
- 후보 선별은 기준 3개, 후보 24개가 기준이다. 한 칸에 세 줄로 놓이며, 칸의 너비는 스크립트가 개수로 계산한다.
- 시장 선은 3~5개, 시점은 3개다.
- 원인 뿌리는 5갈래다. 갈래의 가로 자리는 `drawReason()`의 `xs`에 있고, 가장 큰 값을 가운데에 둔다.
- 일정은 2~4행, 손익은 6~8구간, 할 일은 3~4줄이다.

## 4. 콘텐츠 규칙
- 표지 제목은 명사구다. 두 줄이고 한 줄은 공백을 빼고 9자 이내다.
- 표지 부제는 후보 수, 근거 수, 결론을 담은 `~함` 문장이다.
- 본문 제목은 숫자를 담은 한 주장이다. 공백 빼고 40자 이내, 한 줄이며 `~함`이나 `~임`으로 끝낸다. "가장 많음", "가장 큼"처럼 명사형으로 끝나도 된다.
- 부제는 무엇을, 어떤 단위로, 언제 기준으로 보여 주는지 적은 명사형 한 줄이다.
- 본문 문장은 60자 이내이고 `~함`이나 `~임`으로 끝낸다.
- 식물 그림의 말은 그림에만 둔다. "싹이 트다", "열매를 맺다", "뿌리내리다" 같은 말을 제목과 본문에 쓰지 않는다. 단계 이름 다섯 개와 읽는 법만 예외다.
- 사물에 사람 동사를 붙이지 않는다. 은유 주어, 신조어, 느낌표, 과장어, 이모지, U+2014와 U+2013 줄표를 쓰지 않는다. 음수 부호는 U+2212를 쓴다.
- 수치가 있는 장에는 `출처:`를 단다. 조사라면 기간과 인원을 적고, 추정이라면 추정이라고 적는다.
- 언급량이 많다는 사실만으로 투자를 권하지 않는다. 시장, 경쟁, 설비, 사례, 규제 가운데 셋 이상을 함께 본다.
- 결론 후보가 모든 지표에서 1위일 필요는 없다. 샘플은 언급량 1위와 투자 1순위가 다르다. 이 차이를 숨기지 않는다.
- 전망은 "전망임", 하기로 한 일은 "계획임", 승인받을 일은 "제안함"이나 "요청함"으로 나눈다.

### 4.1 숫자 원장
쓰기 전에 원장을 만들고 아래 관계를 맞춘다. 샘플의 원장은 이렇다.
- 후보 24 = 제외 9 + 6 + 3, 선정 6.
- 근거 사례 60 = 1 + 4 + 11 + 12 + 14 + 18.
- 2027년 예산 48억 원 = 28 + 12 + 5 + 3. 1순위 비중은 28 ÷ 48 = 58%.
- 연화식 시장 340, 480, 680억 원. 지수 200, 전년 대비 +41.7%.
- 구매 이유 38 + 27 + 19 + 11 + 5 = 100%, 응답자 190 + 135 + 95 + 55 + 25 = 500명.
- 평가 합계 21, 18, 16, 15, 14, 9점(25점 만점).
- 누적 손익 -16, -26, -25, -20, -10, +3, +17, +33억 원. 투자는 2027년 28억 원, 2028년 8억 원이다.
- 판매가 계획의 70%일 때는 2030년 상반기에 +1.1억 원으로 바뀐다.
- 출시일, 시험 판매일, 판단일은 02, 08, 09, 10장에서 같다. 날짜를 바꾸면 요일도 다시 계산한다.

## 5. 보존, 교체, 추가
### 5.1 보존
- 색 변수, 글꼴, 16:9 무대, 제목과 부제와 콘텐츠의 자리
- `growPlant`, `stageMark`, `seedAt`, `rootAt`, `soilCut`, `leafAt`, `stakeAt`의 모양과 뜻
- 표지의 구도: 아래 3분의 1 흙, 키 순서의 식물, 왼쪽 하늘의 큰 제목
- 공통 넘김 코드, 스크롤 모드, 조작 막대, 인쇄 규칙

### 5.2 교체
- 회사, 날짜, 제목, 부제, 출처는 HTML에서 바꾼다.
- 그림의 값은 모두 `DATA`에서 바꾼다. 제목 속 숫자는 HTML에 있으므로 같이 고친다.
- `trends[].id`는 `lanes[].id`, `market.size`의 열쇠와 이어진다. 이름을 바꾸면 세 곳을 함께 바꾼다.
- 1순위는 `pick: true` 하나로 정한다. 표지 이름표, 봉투, 씨앗 색, 표의 밝은 행, 마무리 식물이 따라 바뀐다.
- `talk`의 단위는 천 건이다. 다른 단위를 쓰면 `talkText()`의 문장을 바꾼다. 예: 억 원이면 `k => k + '억 원'`.
- 단계 이름은 `stages`, 그 뜻은 `stageNotes`에 있다. 주제에 맞게 뜻만 바꾸고 다섯 단계는 유지한다.
- `reasons`에서는 가장 큰 값을 세 번째에 두고 `pick: true`를 단다.
- 봉투 아래의 출시일과 흑자 전환은 `packet`에 있다. 1순위를 바꾸면 함께 고친다. 적합도와 순위는 점수에서 계산한다.
- 잎 1장이 뜻하는 것은 `proofName`에 있다. 예: 논문 수면 `'관련 논문'`.

### 5.3 추가
- 새 장은 §3.1에서 고르고, 이웃 장과 배치가 겹치지 않게 넣는다.
- 새 그림은 §2.4의 함수로 조립한다. 아이콘 모음이나 외부 이미지를 가져오지 않는다.
- 새 `data-id`를 정하고 SVG의 id를 `<data-id>-art`로 짓는다. 그리기 함수에서는 `svgOf('<data-id>')`로 찾는다.

## 6. 확장 규칙
| 형식 | 그리는 식 |
|---|---|
| 세로 막대 | 지면 y를 0으로 두고 높이 = 값 × 가용 높이 ÷ 눈금 최댓값. 둥근 윗모서리 12px, 너비 60px, 색은 `--leaf`, 결론만 `--tomato`. 위에 잎 두 장을 얹고 값을 그 위에 적음 |
| 음수 막대 | 지면 아래로 같은 배율, 색은 `--root`, 끝은 16px 뾰족하게. 값은 막대 안, 58px보다 짧으면 막대 아래 |
| 가로 막대 | 씨앗을 27px 간격으로 놓음. 최댓값이 28을 넘으면 한 알의 단위가 올라가고 머리글에 적힘. 한 알이 안 되는 나머지는 일부만 채운 씨앗으로 그림 |
| 선 | 시작점에 씨앗, 측정점마다 잎 두 장과 흰 점. 결론 선은 7px `--tomato`, 나머지는 4px 녹색. 선 끝을 점선으로 표의 행에 이음 |
| 비중 | 뿌리 깊이 = 비중 × 416 ÷ 눈금 최댓값. 합은 100%이고 왼쪽에 깊이 자를 둠 |
| 표 | 머리글 아래와 표 끝은 2.4px `--ink`, 행 사이는 1.4px `--plot-line`. 숫자는 오른쪽 맞춤, 결론 행만 `--husk` 판 |
| 점수 | 5칸 잎 중 점수만큼 채우고 옆에 숫자를 적음 |
| 일정 | x = 달의 시작 + 달 너비 × (일 - 1) ÷ 그 달의 날수. 준비 `--soil-top`, 시험 `--soil`, 실행 `--leaf` |
| 조건과 규칙 | 씨앗 봉투 하나에 줄로 나눔. 봉투는 한 장에 하나만 둠 |

- 눈금 간격은 `tickStep()`으로 1, 2, 5의 배수에서 고른다. 높이와 막대는 0에서 시작한다. 지수 선은 100에서 시작하고 축에 100을 적는다.
- 잎의 수가 24를 넘으면 잎 1장 = 2건처럼 단위를 바꾸고 표지와 04장의 읽는 법에 적는다.

### 6.1 차트가 필요 없는 주제
추천 도서, 채용 후보군 소개, 신제품 아이디어 모음처럼 비교할 숫자가 적은 주제에도 쓸 수 있다.
- 단계는 준비 정도로 쓴다. 예: 씨앗 구상, 떡잎 초안, 줄기 시험, 꽃 공개, 열매 정착.
- 높이를 값으로 쓸 수 없으면 04의 자와 값을 빼고, 단계 그림을 같은 크기로 세운 뒤 이름과 설명을 흙에 적는다. 표지 아래 읽는 법에도 "모양은 진행 단계"만 남긴다. 표지 식물의 높이는 같은 단계끼리 같게 한다.
- 05는 빼고, 06은 뿌리를 빼 흙 단면의 세 층에 현상, 이유, 해결 방향을 한 줄씩 적는다.
- 07은 점수 대신 충족은 채운 잎, 미충족은 빈 잎 하나로 적는다. 확인되지 않은 칸은 "확인 전"이라고 쓴다.
- 09는 봉투만 넓게 써서 조건과 대응을 적는다.

### 6.2 숫자가 거의 없는 요청
- 숫자를 지어내 사실처럼 쓰지 않는다. 필요한 값은 가안으로 넣고 출처에 "가안, 확인 필요"라고 적는다.
- 확인된 숫자가 셋 이하면 그 숫자를 요약 장의 봉투에 크게 적고, 나머지 장은 단계 그림과 표로 만든다.
- 제목에 넣을 숫자가 없으면 개수를 쓴다. 예: "후보 5개 중 2개를 먼저 시험할 것을 제안함".

## 7. 작업 절차
1. 자료에서 읽는 사람, 받을 결정, 후보, 기준, 날짜를 뽑는다. 없으면 가안을 세운다.
2. §4.1처럼 숫자 원장을 만들고 합계, 비율, 증감률, 요일을 계산한다.
3. 결론 후보 하나를 정하고 `pick`을 단다. 근거가 되는 지표와 반대되는 지표를 하나씩 적는다.
4. 장마다 한 주장을 쓰고 §3.1에서 형식을 고른다.
5. `DATA`를 바꾸고 제목, 부제, 출처를 맞춘다.
6. 잎과 씨앗의 수, 줄기 높이, 뿌리 깊이가 값과 맞는지 본다.
7. 1600×900과 1280×720에서 열어 넘침, 겹침, 잘림을 확인하고 §9.2로 마무리한다.

## 8. 자주 하는 실수
- 식물을 장식으로만 놓기. 값이 없는 식물은 그리지 않는다. 봉투와 마무리의 식물도 1순위 트렌드의 잎 수를 지킨다.
- 단계와 높이를 같은 뜻으로 쓰기. 단계는 성숙도, 높이는 규모다.
- 언급량 1위를 곧바로 투자 1순위로 적기.
- 1순위의 씨앗, 이름, 숫자 말고 다른 곳까지 빨강으로 칠하기.
- 흙 위에 `--ink`나 `--moss` 글자를 놓기. 읽히지 않는다.
- 제목 숫자만 고치고 `DATA`를 그대로 두기.
- 잎이 겹쳐 셀 수 없을 만큼 늘리기. 24장을 넘으면 단위를 바꾼다.
- 카드 세 개를 나란히 놓는 장을 새로 만들기. 봉투 하나, 흙 속 목록, 표 가운데 하나로 바꾼다.
- 밝은 바탕에 가는 격자를 깔아 모눈종이처럼 만들기.

## 9. 출력 계약과 점검표
### 9.1 출력 계약
- HTML 모드는 완성된 전체 HTML 하나를 낸다. 외부 요청은 Pretendard CDN뿐이다.
- 답변에는 한 줄 요약과 가안으로 채운 항목을 `~습니다`로 적는다.
- 코드에 "여기 수정" 같은 흔적, 빈 자리, 예시 문구를 남기지 않는다.
- 분량이 길어 끊겼다면 이어서 끝까지 낸다. 일부 장을 생략했다고 적고 멈추지 않는다.

### 9.2 점검표
1. 10장이 있고 첫 장에만 `.active`가 있는가.
2. 본문 장의 제목, 부제, 콘텐츠 시작선이 모두 같은 자리인가.
3. 제목이 한 줄이고 숫자나 개수를 담은 한 주장인가.
4. 부제가 대상, 단위, 기준 시점을 적은 명사형인가.
5. 잎의 수와 `proof`, 씨앗의 수와 `fund`가 맞는가.
6. 예산, 응답 비중, 점수, 누적 손익의 합이 맞는가.
7. 출시일과 판단일이 모든 장에서 같고 요일이 맞는가.
8. 빨강이 장마다 결론 한 곳을 가리키는가.
9. 15px보다 작은 본문 글자와 12px보다 작은 출처가 없는가.
10. 글자가 잎, 자갈, 다른 글자에 가려지지 않는가.
11. 수치가 있는 장에 `출처:`가 있는가.
12. U+2014와 U+2013 줄표, 느낌표, 과장어, 식물 말장난이 없는가.
13. 인쇄했을 때 한 장이 한 쪽이고 흙과 바탕색이 나오는가.
14. 슬라이드 안에 쪽 번호가 없는가.

## 10. PPTX 출력 모드
- `python-pptx`로 13.333×7.5인치 덱을 만든다. HTML 한 장이 PPTX 한 장이다. 장 전체를 그림으로 넣지 않는다.
- 1cqw는 0.1333인치다. 제목 27.6pt, 부제 14.4pt, 표지 제목 70pt, 본문 11.5~14pt, 출처 7.5pt로 옮긴다. `Pretendard`를 라틴과 동아시아 글꼴에 함께 지정한다.
- 바탕은 `#E3ECCB`, 흙은 세 색 사각형이나 자유형이다. 식물은 자유형 잎과 줄기로 만들어 한 포기씩 묶는다. 잎의 수를 지킨다.
- 막대, 선, 표는 편집할 수 있게 PPT 기본 차트와 표로 만든다.

| 장 | PPTX 구현 |
|---|---|
| 01, 10 | 흙 사각형, 식물 묶음, 글상자. 마무리의 할 일은 3열 기본 표 |
| 02 | 봉투 자유형과 글상자, 배정 목록은 기본 표, 예산 칸에 씨앗 도형 |
| 03 | 타원과 점선 씨앗 자유형, 이름 글상자 |
| 04 | 언급량 기본 세로 막대 차트(`--leaf`, 1위만 `--tomato`). 식물 묶음을 막대 옆에 작게 두어 단계를 표시 |
| 05 | 기본 꺾은선 차트와 기본 표. 연화식 계열만 빨강 5pt |
| 06 | 비중 기본 세로 막대 차트에서 값 축을 뒤집어 아래로 내림. `--root` 채움, 1위만 `--husk` |
| 07 | 7열 기본 표. 점수는 숫자로 넣고 잎 도형은 선택 |
| 08 | 12칸 기본 표 위에 기간 사각형과 단계 그림 |
| 09 | 음수와 양수가 있는 기본 세로 막대 차트에 70% 가정 계열을 표식만 있는 선으로 겹침. 오른쪽은 봉투 글상자 |

- 차트 자료 시트의 값은 `DATA`와 같아야 한다. 04, 05, 06, 09의 차트를 도형으로 대신하지 않는다.
- 파일 이름은 `seed-catalog-<주제>.pptx`다. Pretendard가 없는 컴퓨터에서는 다른 글꼴로 보일 수 있다고 알린다.

## 11. 우선순위
1. 사실과 숫자의 정확성
2. 읽는 사람이 내려야 할 결정
3. 그림과 값의 일치
4. 이 문서의 색, 글꼴, 격자, 구도
5. 장 수와 세부 장식

사용자가 특정 규칙을 바꾸라고 분명히 말하면 그 부분만 바꾼다. 색을 회사 색으로 바꿀 때도 흙은 어둡게, 하늘은 밝게, 강조는 하나로 유지한다. 규칙끼리 부딪히면 위 번호가 앞선다.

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
<title>트렌드 리포트 - AI ROASTING</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css">
<style>
:root { --plot: #E3ECCB; --plot-pale: #F4F7E8; --plot-line: #B3C392; --soil: #4A3222; --soil-top: #64462F; --soil-deep: #33211A; --leaf: #3E7A34; --leaf-deep: #2A5A26; --leaf-light: #94B765; --ink: #1D2B16; --moss: #46563A; --root: #DCC6A0; --husk: #FBFAEF; --tomato: #C02B18; --face: 'Pretendard Variable', Pretendard, -apple-system, 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif; }
body, body * { margin: 0; padding: 0; box-sizing: border-box; }
body { background: var(--plot); color: var(--ink); font-family: var(--face); font-variant-numeric: tabular-nums; word-break: keep-all; overflow: hidden; }
.slide { position: absolute; inset: 0; overflow: hidden; background: var(--plot); opacity: 0; visibility: hidden; }
.slide.active { opacity: 1; visibility: visible; }
.slide svg { display: block; overflow: visible; font-family: var(--face); }
.trend-claim { position: absolute; left: 5cqw; top: 6.2cqh; width: 90cqw; font-size: 2.875cqw; font-weight: 800; line-height: 1.15; letter-spacing: -0.032em; white-space: nowrap; }
.trend-scope { position: absolute; left: 5cqw; top: 13.6cqh; width: 90cqw; font-size: 1.5cqw; font-weight: 700; line-height: 1.3; letter-spacing: -0.015em; white-space: nowrap; }
.bed { position: absolute; left: 5cqw; top: 22.4cqh; width: 90cqw; height: 69.6cqh; }
.bed > svg { width: 100%; height: 100%; }
.origin { position: absolute; left: 5cqw; bottom: 3.4cqh; width: 70cqw; font-size: 0.78cqw; font-weight: 500; line-height: 1.4; color: var(--moss); z-index: 2; }
.on-soil .origin { color: var(--root); }
.field { position: absolute; inset: 0; width: 100%; height: 100%; }
.sky-maker { position: absolute; left: 5cqw; top: 6.6cqh; font-size: 1.25cqw; font-weight: 700; letter-spacing: -0.01em; }
.sky-maker b { font-weight: 800; margin-right: 1.2cqw; padding-right: 1.2cqw; border-right: 2px solid var(--ink); }
.sky-title { position: absolute; left: 4.6cqw; top: 12.6cqh; font-size: 7.3cqw; font-weight: 900; line-height: 1.08; letter-spacing: -0.055em; white-space: nowrap; }
.sky-line { position: absolute; left: 5cqw; top: 42.6cqh; width: 34cqw; font-size: 1.5cqw; font-weight: 700; line-height: 1.45; letter-spacing: -0.015em; }
.crop-title { position: absolute; left: 5cqw; top: 9.4cqh; font-size: 4.3cqw; font-weight: 900; line-height: 1.16; letter-spacing: -0.045em; white-space: nowrap; }
.crop-line { position: absolute; left: 5cqw; top: 31cqh; width: 64cqw; font-size: 1.5cqw; font-weight: 700; line-height: 1.45; letter-spacing: -0.015em; }
@media (prefers-reduced-motion: no-preference) { .slide { transition: opacity 180ms linear; } }
@media print { body { overflow: visible; } .slide { position: relative; inset: auto; width: 1600px; height: 900px; opacity: 1; visibility: visible; container-type: size; break-after: page; } .slide:last-child { break-after: auto; } }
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
<section class="slide active on-soil" data-id="cover" data-hd-skip>
  <svg id="cover-art" class="field" viewBox="0 0 1600 900" role="img" aria-label="성장 단계가 다른 식물 여섯 포기와 흙 단면"></svg>
  <p class="sky-maker"><b>들마루찬 전략기획실</b>2026년 12월 3일(목) 투자심의회 사전 자료</p>
  <h1 class="sky-title">2027 식품 트렌드<br>투자 제안</h1>
  <p class="sky-line">트렌드 6개의 단계와 근거 60건을 비교해<br>연화식을 1순위로 제안함</p>
</section>
<section class="slide" data-id="summary">
  <h2 class="trend-claim" data-hd="title">2027년 예산 48억 원 중 28억 원을 연화식에 배정할 것을 제안함</h2>
  <p class="trend-scope" data-hd="sub">트렌드별 2027년 투자 배정안(억 원)과 조치</p>
  <div class="bed" data-hd="body"><svg id="summary-art" viewBox="0 0 1440 626" role="img" aria-label="2027년 예산 48억 원 중 28억 원을 연화식에 배정할 것을 제안함"></svg></div>
  <p class="origin">출처: 들마루찬 2027년 투자 배정안(2026년 11월 27일), 투자심의 실무단 평가표(2026년 11월 20일).</p>
</section>
<section class="slide" data-id="select">
  <h2 class="trend-claim" data-hd="title">후보 24개 중 근거를 갖춘 6개를 비교 대상으로 선정함</h2>
  <p class="trend-scope" data-hd="sub">심사 기준별 제외 후보와 선정 후보(개, 2026년 10월 30일 기준)</p>
  <div class="bed" data-hd="body"><svg id="select-art" viewBox="0 0 1440 626" role="img" aria-label="후보 24개 중 근거를 갖춘 6개를 비교 대상으로 선정함"></svg></div>
  <p class="origin">출처: 들마루찬 전략기획실 후보 심사표(2026년 10월 30일). 사례는 국내 양산 제품이나 도입 사업장을 뜻함.</p>
</section>
<section class="slide on-soil" data-id="observe">
  <h2 class="trend-claim" data-hd="title">언급량은 저당 양념이 9만 6천 건으로 가장 많음</h2>
  <p class="trend-scope" data-hd="sub">트렌드별 언급량(건)과 근거 사례(건), 2025년 11월부터 2026년 10월까지</p>
  <div class="bed" data-hd="body"><svg id="observe-art" viewBox="0 0 1440 626" role="img" aria-label="언급량은 저당 양념이 9만 6천 건으로 가장 많음"></svg></div>
  <p class="origin">출처: 들마루찬 전략기획실 언급량 집계(기사, 검색, 사회관계망 합산), 근거 사례 목록 60건(2026년 10월).</p>
</section>
<section class="slide on-soil" data-id="market">
  <h2 class="trend-claim" data-hd="title">연화식 시장은 2년 사이 2배로 커져 성장 폭이 가장 큼</h2>
  <p class="trend-scope" data-hd="sub">국내 시장 지수(2024년 = 100)와 2026년 시장 규모(억 원)</p>
  <div class="bed" data-hd="body"><svg id="market-art" viewBox="0 0 1440 626" role="img" aria-label="연화식 시장은 2년 사이 2배로 커져 성장 폭이 가장 큼"></svg></div>
  <p class="origin">출처: 들마루찬 전략기획실 시장 추정(2024~2026년, 2026년은 10월까지 실적으로 추정). 발효 단백질은 시장 통계가 없어 뺌.</p>
</section>
<section class="slide on-soil" data-id="reason">
  <h2 class="trend-claim" data-hd="title">연화식 구매 이유는 씹기 부담이 38%로 가장 많음</h2>
  <p class="trend-scope" data-hd="sub">구매 이유별 응답 비중(%, 최근 6개월 구매자 500명, 2026년 9월 조사)</p>
  <div class="bed" data-hd="body"><svg id="reason-art" viewBox="0 0 1440 626" role="img" aria-label="연화식 구매 이유는 씹기 부담이 38%로 가장 많음"></svg></div>
  <p class="origin">출처: 들마루찬 소비자조사팀 연화식 구매자 조사(2026년 9월 7~18일, 500명, 이유 1개 선택).</p>
</section>
<section class="slide" data-id="score">
  <h2 class="trend-claim" data-hd="title">연화식은 사업 적합도 평가에서 25점 중 21점으로 1위임</h2>
  <p class="trend-scope" data-hd="sub">기준 5개별 평가 점수(각 5점, 합계 25점, 2026년 11월 평가)</p>
  <div class="bed" data-hd="body"><svg id="score-art" viewBox="0 0 1440 626" role="img" aria-label="연화식은 사업 적합도 평가에서 25점 중 21점으로 1위임"></svg></div>
  <p class="origin">출처: 들마루찬 투자심의 실무단 평가표(2026년 11월 20일). 성장은 전년 대비 증가율, 사례는 근거 건수로 환산함.</p>
</section>
<section class="slide" data-id="calendar">
  <h2 class="trend-claim" data-hd="title">연화식 첫 제품은 2027년 6월 8일 출시를 목표로 함</h2>
  <p class="trend-scope" data-hd="sub">투자 대상 4개 트렌드의 착수, 시험, 출시, 판단 일정(2027년 1~12월)</p>
  <div class="bed" data-hd="body"><svg id="calendar-art" viewBox="0 0 1440 626" role="img" aria-label="연화식 첫 제품은 2027년 6월 8일 출시를 목표로 함"></svg></div>
  <p class="origin">출처: 들마루찬 사업별 추진 계획안(2026년 11월 27일).</p>
</section>
<section class="slide on-soil" data-id="payback">
  <h2 class="trend-claim" data-hd="title">연화식 누적 손익은 2029년 하반기에 흑자로 바뀔 전망임</h2>
  <p class="trend-scope" data-hd="sub">반기별 누적 손익(억 원, 투자액 차감 후, 2027~2030년)</p>
  <div class="bed" data-hd="body"><svg id="payback-art" viewBox="0 0 1440 626" role="img" aria-label="연화식 누적 손익은 2029년 하반기에 흑자로 바뀔 전망임"></svg></div>
  <p class="origin">출처: 들마루찬 재무기획팀 손익 추정(2026년 11월). 투자 36억 원(2027년 28억 원, 2028년 8억 원) 기준임.</p>
</section>
<section class="slide on-soil" data-id="close" data-hd-skip>
  <svg id="close-art" class="field" viewBox="0 0 1600 900" role="img" aria-label="연화식 식물과 뿌리, 승인 요청 일정 네 가지"></svg>
  <h2 class="crop-title">연화식 28억 원을 포함한<br>48억 원 투자안 승인을 요청함</h2>
  <p class="crop-line">승인 뒤 6개월 안에 연화식 첫 제품을 출시하고, 2027년 11월 30일에 추가 투자 여부를 판단할 계획임</p>
  <p class="origin">출처: 들마루찬 2027년 투자 배정안, 사업별 추진 계획안(2026년 11월 27일).</p>
</section>
</div>
<script>
/* 트렌드와 숫자는 모두 여기에 둔다. 제목, 부제, 출처의 숫자만 HTML에 직접 쓴다. */
const DATA = {
  /* stage 0 씨앗, 1 떡잎, 2 줄기, 3 꽃, 4 열매 / talk 언급량(천 건) = 줄기 높이 / proof 근거 사례(건) = 잎의 수 / months 관찰 기간(개월) = 표지 뿌리 깊이 / fund 2027년 예산(억 원) = 씨앗 수 */
  trends: [
    { id: 'protein', name: '발효 단백질', group: '기술', stage: 0, leaf: 'round', talk: 6, proof: 1, months: 5, fund: 0, act: '관찰만 유지', score: [1, 5, 1, 1, 1] },
    { id: 'forecast', name: '수요 예측 발주', group: '기술', stage: 1, leaf: 'egg', talk: 24, proof: 4, months: 12, fund: 5, act: '공장 1곳 시범', score: [4, 3, 3, 2, 4] },
    { id: 'pack', name: '단일 재질 포장', group: '산업', stage: 2, leaf: 'blade', talk: 46, proof: 11, months: 18, fund: 3, act: '협력사 공동 실증', score: [2, 3, 3, 3, 4] },
    { id: 'soft', name: '연화식', group: '산업', stage: 2, leaf: 'tooth', talk: 58, proof: 12, months: 22, fund: 28, act: '1순위 신규 투자', score: [5, 4, 4, 4, 4], pick: true },
    { id: 'chill', name: '고단백 냉장식', group: '소비', stage: 4, leaf: 'egg', talk: 84, proof: 14, months: 34, fund: 0, act: '현행 판매 유지', score: [1, 1, 5, 4, 3] },
    { id: 'sauce', name: '저당 양념', group: '소비', stage: 3, leaf: 'heart', talk: 96, proof: 18, months: 26, fund: 12, act: '기존 제품 개편', score: [4, 2, 4, 5, 3] }
  ],
  proofName: '근거 사례',
  /* 요약 봉투 아래에 적는 1순위 트렌드의 일정과 전망 */
  packet: [['첫 제품 출시', '2027년 6월 8일'], ['누적 흑자 전환', '2029년 하반기 전망']],
  stages: ['씨앗', '떡잎', '줄기', '꽃', '열매'],
  stageNotes: ['초기 사례', '첫 제품', '확산', '대중화', '수익'],
  sieve: [
    { why: ['국내 양산 사례 없음'], out: ['곤충 분말식', '배양 어묵', '향 저장 포장', '입체 출력식', '자가 발열 용기', '먹는 포장재', '균사체 면', '유전자 맞춤식', '무인 시식대'] },
    { why: ['자사 설비로 생산 불가'], out: ['냉동 디저트', '즉석 음료', '건강 분말', '반려동물 간식', '신선 과일 컵', '커피 캡슐'] },
    { why: ['시장 규모 감소'], out: ['대용량 덮밥', '상온 죽', '통조림 반찬'] }
  ],
  market: { years: ['2024년', '2025년', '2026년'], size: { soft: [340, 480, 680], forecast: [95, 130, 175], sauce: [1120, 1560, 1980], pack: [610, 700, 810], chill: [2480, 2850, 3110] } },
  reasons: [
    { name: '영양 보충', pct: 11, n: 55 }, { name: '조리 시간 단축', pct: 27, n: 135 }, { name: '씹기 부담', pct: 38, n: 190, pick: true }, { name: '병원 권고', pct: 19, n: 95 }, { name: '기타', pct: 5, n: 25 }
  ],
  reasonNotes: [['1위와 2위의 합', '씹기 부담과 조리 시간 단축이 65%를 차지함'], ['제품에 반영할 요건', '표시 굳기는 3단계, 조리 시간은 3분 이내임']],
  criteria: ['시장 성장', '경쟁 여지', '설비 활용', '근거 사례', '규제 부담 낮음'],
  /* 날짜는 [월, 일]. mark는 단계 그림 번호이고 date는 그 밑에 적는 이름이다. */
  lanes: [
    { id: 'soft', spans: [['설비 전환, 시제품', [1, 11], [4, 5], 0], ['시험 판매', [4, 5], [6, 8], 1], ['판매', [6, 8], [12, 31], 2]], marks: [[0, [1, 11], '착수'], [1, [4, 5], '시험 판매'], [3, [6, 8], '출시', true], [4, [11, 30], '추가 투자 판단']] },
    { id: 'sauce', spans: [['배합 개편', [2, 1], [5, 11], 0], ['개편 제품 판매', [5, 11], [12, 31], 2]], marks: [[0, [2, 1], '착수'], [3, [5, 11], '개편 출시'], [4, [9, 28], '성과 판단']] },
    { id: 'forecast', spans: [['자료 연결', [3, 2], [7, 5], 0], ['공장 1곳 시범', [7, 5], [12, 7], 1]], marks: [[0, [3, 2], '착수'], [1, [7, 5], '시범'], [4, [12, 7], '확대 판단']] },
    { id: 'pack', spans: [['협력사 공동 실증', [4, 5], [10, 26], 1]], marks: [[0, [4, 5], '착수'], [4, [10, 26], '적용 판단']] }
  ],
  /* 반기별 투자와 공헌이익(억 원). 누적은 스크립트가 계산한다. */
  payback: { halves: ['2027 상', '2027 하', '2028 상', '2028 하', '2029 상', '2029 하', '2030 상', '2030 하'], spend: [16, 12, 5, 3, 0, 0, 0, 0], gain: [0, 2, 6, 8, 10, 13, 14, 16], low: 0.7 },
  stops: [
    ['시험 판매가 30일 넘게 늦을 때', '남은 설비비 집행을 보류함', '2027년 4월 5일 기준'],
    ['시험 판매 재구매율이 25% 미만일 때', '출시를 미루고 배합을 고침', '2027년 6월 1일 확인'],
    ['누적 판매가 계획의 70% 미만일 때', '2028년 추가 투자 8억 원을 보류함', '2027년 11월 30일 확인']
  ],
  next: [
    ['2026년 12월 17일(목)', '투자심의회에서 48억 원 배정안 의결', '경영기획실장'],
    ['2027년 1월 11일(월)', '연화식 설비 전환과 시제품 개발 착수', '생산본부장'],
    ['2027년 4월 5일(월)', '연화식 시험 판매 시작', '영업본부장'],
    ['2027년 6월 8일(화)', '연화식 첫 제품 출시', '영업본부장']
  ]
};

const C = { plot: 'var(--plot)', pale: 'var(--plot-pale)', line: 'var(--plot-line)', soil: 'var(--soil)', top: 'var(--soil-top)', deep: 'var(--soil-deep)', leaf: 'var(--leaf)', dark: 'var(--leaf-deep)', light: 'var(--leaf-light)', ink: 'var(--ink)', moss: 'var(--moss)', root: 'var(--root)', husk: 'var(--husk)', hot: 'var(--tomato)' };
const trendOf = id => DATA.trends.find(t => t.id === id);
const total = list => list.reduce((a, b) => a + b, 0);
const comma = v => v.toLocaleString('ko-KR');
const signed = v => (v > 0 ? '+' : v < 0 ? '\u2212' : '') + Math.abs(v);
/* 천 건 단위 값을 '9만 6천 건'으로 적는다. */
const talkText = k => [k >= 10 ? `${Math.floor(k / 10)}만` : '', k % 10 ? `${k % 10}천` : ''].filter(Boolean).join(' ') + ' 건';

/* 기본 도구. 색과 글자 크기는 모두 인라인 style로 넣는다. */
function ink(parent, kind, attrs = {}, look = {}) {
  const node = document.createElementNS('http://www.w3.org/2000/svg', kind);
  for (const key in attrs) node.setAttribute(key, attrs[key]);
  for (const key in look) node.style.setProperty(key, look[key]);
  return parent.appendChild(node);
}
const plotGroup = (parent, move) => ink(parent, 'g', move ? { transform: move } : {});
function word(parent, x, y, text, size, look = {}) {
  const node = ink(parent, 'text', { x, y }, { 'font-size': size + 'px', 'font-weight': 600, fill: C.ink, 'letter-spacing': '-0.015em', ...look });
  node.textContent = text;
  return node;
}
/* 같은 씨앗값이면 언제나 같은 그림이 나오게 하는 난수 */
function dice(seed) { let s = seed * 9301 + 49297; return () => (s = (s * 9301 + 49297) % 233280) / 233280; }

/* 흙 단면: 지면 y에서 아래 끝까지 세 층과 자갈 */
/* quiet는 글자 자리 [x1, y1, x2, y2] 목록이다. 그 안에는 자갈을 두지 않는다. */
function soilCut(parent, x1, x2, y, bottom, seed = 3, quiet = [], sink = 0.74) {
  const roll = dice(seed), depth = bottom - y;
  const wave = (level, amp) => { let d = `M${x1} ${bottom}L${x1} ${level}`; const step = (x2 - x1) / 8; for (let k = 0; k < 8; k++) { const a = x1 + step * k, up = (roll() - 0.5) * amp; d += `C${a + step / 3} ${level + up} ${a + step * 2 / 3} ${level - up} ${a + step} ${level}`; } return d + `L${x2} ${bottom}Z`; };
  ink(parent, 'path', { d: wave(y, 0) }, { fill: C.top });
  ink(parent, 'path', { d: wave(y + Math.min(34, depth * 0.16), 22) }, { fill: C.soil });
  if (depth > 190) ink(parent, 'path', { d: wave(y + depth * sink, 40) }, { fill: C.deep });
  const count = Math.round((x2 - x1) * depth / 5200);
  for (let k = 0; k < count; k++) {
    const px = x1 + roll() * (x2 - x1), py = y + 12 + roll() * (depth - 20), r = 1.4 + roll() * roll() * 7, spin = roll() * 60 - 30;
    if (quiet.some(q => px > q[0] - 12 && px < q[2] + 12 && py > q[1] - 8 && py < q[3] + 8)) continue;
    ink(parent, 'ellipse', { cx: px, cy: py, rx: r * 1.4, ry: r, transform: `rotate(${spin} ${px} ${py})` }, { fill: k % 3 ? C.top : C.deep, opacity: 0.85 });
  }
  for (let x = x1 + 6; x < x2; x += 11 + roll() * 20) ink(parent, 'ellipse', { cx: x, cy: y + 1, rx: 4 + roll() * 6, ry: 2 + roll() * 2.6 }, { fill: C.top });
}

/* 잎 다섯 종류. 길이 1로 정의하고 len배로 키운다. [윗변, 아랫변] */
const BLADES = {
  egg: ['C.16 -.27 .66 -.33 1 0', 'C.7 .29 .2 .28 0 0'],
  round: ['C.06 -.42 .92 -.5 1 0', 'C.92 .5 .06 .42 0 0'],
  heart: ['C-.13 -.15 -.02 -.37 .27 -.32 C.58 -.27 .8 -.1 1 0', 'C.8 .1 .58 .27 .27 .32 C-.02 .37 -.13 .15 0 0'],
  blade: ['C.24 -.25 .74 -.25 1 .2', 'C.72 -.01 .3 .06 0 0']
};
(function toothed() {
  const n = 7, side = sign => { const pts = []; for (let k = 1; k <= n; k++) { const t = k / n, w = 0.31 * Math.sin(Math.PI * Math.pow(t, 0.72)) * sign; pts.push([t - 0.035, w * 1.02 + sign * 0.02], [t, w * 0.86]); } pts[pts.length - 1] = [1, 0]; return pts; };
  BLADES.tooth = ['L' + side(-1).map(p => p.map(v => v.toFixed(3)).join(' ')).join('L'), 'L' + side(1).reverse().slice(1).map(p => p.map(v => v.toFixed(3)).join(' ')).join('L') + 'L0 0'];
})();
function leafAt(parent, x, y, deg, len, kind, flip, fill = C.leaf, shade = C.dark) {
  const g = plotGroup(parent, `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${deg.toFixed(1)}) scale(${len.toFixed(1)} ${(flip ? -len : len).toFixed(1)})`);
  const tip = kind === 'blade' ? '1 .2' : '1 0', mid = kind === 'blade' ? 'C.3 -.09 .72 -.12 1 .2' : 'L1 0';
  ink(g, 'path', { d: `M0 0${BLADES[kind][0]}${BLADES[kind][1]}Z` }, { fill });
  ink(g, 'path', { d: kind === 'blade' ? `M0 0${mid}${BLADES.blade[1]}Z` : `M0 0L${tip}${BLADES[kind][1]}Z` }, { fill: shade });
  if (len > 40) ink(g, 'path', { d: `M0 0${BLADES[kind][0]}${BLADES[kind][1]}Z` }, { fill: 'none', stroke: C.plot, 'stroke-width': 1.1 / len });
  const vein = kind === 'blade' ? '' : [0.24, 0.42, 0.6, 0.76].map(t => { const s = (kind === 'heart' ? 0.23 : kind === 'round' ? 0.34 : 0.2) * Math.sin(Math.PI * (t + 0.13)); return `M${t} 0L${t + 0.12} ${-s}M${t} 0L${t + 0.12} ${s}`; }).join('');
  ink(g, 'path', { d: `M0 0${kind === 'blade' ? mid : 'L.95 0'}${vein}` }, { fill: 'none', stroke: C.light, 'stroke-width': len > 40 ? 0.014 : 0.03, 'stroke-linecap': 'round' });
}
function seedAt(parent, x, y, size, look = 'full') {
  const g = plotGroup(parent, `translate(${x} ${y}) rotate(-18) scale(${size})`);
  const body = 'M0 -.62C.36 -.36 .44 .05 .33 .32C.22 .58 -.22 .58 -.33 .32C-.44 .05 -.36 -.36 0 -.62Z';
  if (look === 'empty') return ink(g, 'path', { d: body }, { fill: 'none', stroke: C.moss, 'stroke-width': 0.07, 'stroke-dasharray': '.16 .1' });
  ink(g, 'path', { d: body }, { fill: look === 'hot' || look === 'mark' ? C.hot : look === 'pale' ? C.root : C.top });
  if (look === 'mark') ink(g, 'path', { d: body }, { fill: 'none', stroke: C.husk, 'stroke-width': 0.08 });
  ink(g, 'path', { d: 'M.02 -.42C.2 -.1 .18 .2 .06 .42' }, { fill: 'none', stroke: look === 'pale' ? C.top : C.root, 'stroke-width': 0.07, 'stroke-linecap': 'round' });
}
/* 곧은뿌리와 곁뿌리. 깊이 depth가 값이다. */
function rootAt(parent, x, y, depth, width, seed, color = C.root) {
  const roll = dice(seed), at = t => [x + Math.sin(t * 5 + seed) * depth * 0.035 * t, y + depth * t];
  const left = [], right = [], n = 14;
  for (let k = 0; k <= n; k++) { const p = at(k / n), w = width / 2 * Math.pow(1 - k / n, 0.8) + 0.5; left.push(`${(p[0] - w).toFixed(1)} ${p[1].toFixed(1)}`); right.unshift(`${(p[0] + w).toFixed(1)} ${p[1].toFixed(1)}`); }
  ink(parent, 'path', { d: `M${left.join('L')}L${right.join('L')}Z` }, { fill: color });
  const side = Math.max(3, Math.round(depth / 17));
  for (let k = 0; k < side; k++) {
    const t = 0.08 + 0.78 * k / side, p = at(t), dir = k % 2 ? 1 : -1, reach = (0.2 + roll() * 0.24) * depth * (1.05 - t) + 7, dip = reach * (0.35 + roll() * 0.4);
    ink(parent, 'path', { d: `M${p[0]} ${p[1]}q${dir * reach * 0.5} ${dip * 0.15} ${dir * reach} ${dip}m${-dir * reach * 0.45} ${-dip * 0.62}q${dir * reach * 0.12} ${dip * 0.5} ${dir * reach * 0.08} ${dip * 0.95}` }, { fill: 'none', stroke: color, 'stroke-width': Math.max(0.9, width * 0.16 * (1 - t)), 'stroke-linecap': 'round' });
  }
}
/* 꽃과 꼬투리 */
function bloomAt(parent, x, y, r) {
  const g = plotGroup(parent, `translate(${x} ${y})`);
  for (const [n, len, tint, off] of [[14, 1, C.husk, 0], [14, 0.8, C.pale, 13]]) for (let k = 0; k < n; k++) ink(g, 'path', { d: `M0 0C${r * 0.3} ${-r * 0.24} ${r * 0.82 * len} ${-r * 0.2} ${r * len} 0C${r * 0.82 * len} ${r * 0.2} ${r * 0.3} ${r * 0.24} 0 0Z`, transform: `rotate(${off + 360 / n * k})` }, { fill: tint, stroke: C.moss, 'stroke-width': Math.max(0.7, r * 0.016) });
  ink(g, 'circle', { r: r * 0.36 }, { fill: C.soil });
  if (r > 20) for (let k = 0; k < 34; k++) { const a = k * 2.4, d = r * 0.055 * Math.sqrt(k); ink(g, 'circle', { cx: Math.cos(a) * d, cy: Math.sin(a) * d, r: r * 0.022 }, { fill: C.root }); }
}
function podAt(parent, x, y, deg, len) {
  const g = plotGroup(parent, `translate(${x} ${y}) rotate(${deg}) scale(${len})`);
  ink(g, 'path', { d: 'M0 0C.1 -.16 .28 -.1 .38 -.13C.52 -.18 .6 -.1 .7 -.12C.84 -.14 .94 -.06 1.04 .02C.94 .1 .84 .15 .7 .13C.6 .1 .52 .17 .38 .14C.28 .11 .1 .14 0 0Z' }, { fill: C.light, stroke: C.dark, 'stroke-width': 0.025 });
  for (const c of [0.25, 0.48, 0.72]) ink(g, 'ellipse', { cx: c, cy: 0, rx: 0.085, ry: 0.07 }, { fill: C.leaf });
}

/* 식물 한 포기. h는 지면에서 줄기 끝까지, leaves는 잎의 수(떡잎 포함) */
function growPlant(parent, x, y, h, t, o = {}) {
  const g = plotGroup(parent), n = t.proof, size = o.size || 1, lean = (o.lean ?? 1) * Math.min(16, h * 0.05);
  const at = k => [x + Math.sin(k * 3.6) * lean, y - h * k];
  const thick = Math.max(3.4, Math.min(13, 3 + h * 0.022)) * size;
  if (t.stage === 0) {
    ink(g, 'path', { d: `M${x} ${y + 14}C${x - 3} ${y - h * 0.5} ${x - 5} ${y - h} ${x + 5} ${y - h}C${x + 13} ${y - h} ${x + 14} ${y - h * 0.72} ${x + 13} ${y - h * 0.5}` }, { fill: 'none', stroke: C.leaf, 'stroke-width': 5 * size, 'stroke-linecap': 'round' });
    for (let k = 0; k < n; k++) leafAt(g, x + (k ? -2 : 12), y - h * (k ? 0.62 * (1 - k / n) : 0.62), k % 2 ? 150 : 38, 25 * size, 'round', k % 2 === 1);
    return g;
  }
  const edge = [[], []], cuts = 20;
  for (let k = 0; k <= cuts; k++) { const p = at(k / cuts), w = thick / 2 * (1 - 0.66 * k / cuts); edge[0].push(`${(p[0] - w).toFixed(1)} ${p[1].toFixed(1)}`); edge[1].unshift(`${(p[0] + w).toFixed(1)} ${p[1].toFixed(1)}`); }
  const first = t.stage === 1 ? 0.52 : 0.09, last = t.stage === 1 ? 0.94 : t.stage === 2 ? 0.93 : 0.84;
  const pairs = t.leaf === 'egg' && n % 2 === 0, rows = pairs ? n / 2 : n;
  const reach = (t.stage === 1 ? 46 : Math.min(t.leaf === 'heart' ? 104 : 116, 46 + h * 0.17)) * size;
  const leaves = [];
  for (let k = 0; k < n; k++) {
    const row = pairs ? Math.floor(k / 2) : k, s = rows > 1 ? row / (rows - 1) : 0, right = k % 2 === 0, p = at(first + (last - first) * s);
    const seedLeaf = t.stage === 1 && row === 0, len = seedLeaf ? 34 * size : reach * (0.72 + 0.28 * Math.sin(Math.PI * (0.18 + s * 0.6))) * (1 - 0.42 * s * s), lift = 8 + 40 * s + (pairs ? 4 : (k * 7) % 9);
    leaves.push([p, right ? -lift : 180 + lift, len, seedLeaf ? 'round' : t.leaf, !right]);
  }
  leaves.forEach(([p, deg, len, kind, flip], k) => { const a = deg * Math.PI / 180, stalk = len * 0.13, q = [p[0] + Math.cos(a) * stalk, p[1] + Math.sin(a) * stalk]; ink(g, 'path', { d: `M${p[0]} ${p[1] + stalk * 0.5}L${q[0]} ${q[1]}` }, { stroke: C.dark, 'stroke-width': Math.max(1.6, thick * 0.3), 'stroke-linecap': 'round' }); leafAt(g, q[0], q[1], deg, len, kind, flip, k % 3 === 1 ? C.dark : C.leaf, k % 3 === 1 ? C.leaf : C.dark); });
  ink(g, 'path', { d: `M${edge[0].join('L')}L${edge[1].join('L')}Z` }, { fill: C.dark });
  ink(g, 'path', { d: `M${edge[0].map(v => { const c = v.split(' '); return `${+c[0] + thick * 0.24} ${c[1]}`; }).slice(0, 17).join('L')}` }, { fill: 'none', stroke: C.light, 'stroke-width': thick * 0.13 });
  const tip = at(1);
  if (t.stage === 2) ink(g, 'path', { d: `M${tip[0]} ${tip[1] + 24 * size}C${tip[0] - 12 * size} ${tip[1] + 13 * size} ${tip[0] - 4 * size} ${tip[1] + 4 * size} ${tip[0]} ${tip[1]}C${tip[0] + 5 * size} ${tip[1] + 5 * size} ${tip[0] + 12 * size} ${tip[1] + 13 * size} ${tip[0]} ${tip[1] + 24 * size}Z` }, { fill: C.light, stroke: C.dark, 'stroke-width': 1.4 });
  if (t.stage === 3) bloomAt(g, tip[0], tip[1], Math.max(26, h * 0.145) * size);
  if (t.stage === 4) { [[0.98, 62], [0.98, 118], [0.78, 74], [0.72, 108], [0.56, 70]].forEach(([k, deg]) => { const p = at(k); podAt(g, p[0], p[1], deg, Math.min(82, h * 0.21) * size); }); ink(g, 'circle', { cx: tip[0], cy: tip[1] + 4, r: 5 * size }, { fill: C.dark }); }
  return g;
}
/* 단계 그림: 밑선 y 위에 서는 작은 표지. 단계는 0~4 */
function stageMark(parent, x, y, stage, s = 1, hot = false) {
  const g = plotGroup(parent, `translate(${x} ${y}) scale(${s})`), stem = hot ? C.hot : C.dark, leafy = hot ? C.hot : C.leaf;
  if (stage === 0) return seedAt(g, 0, -9, 21), g;
  const h = [0, 20, 34, 36, 36][stage];
  ink(g, 'path', { d: `M0 0V${-h}` }, { stroke: stem, 'stroke-width': 3, 'stroke-linecap': 'round' });
  const sets = [0, [[-h, -24], [-h, 204]], [[-7, -20], [-13, 200], [-20, -28], [-26, 208], [-32, -60]], [[-7, -20], [-13, 200]], [[-7, -20], [-13, 200], [-34, 214]]][stage];
  sets.forEach(([dy, deg]) => leafAt(g, 0, dy, deg, stage === 1 ? 17 : 15, 'egg', deg > 90, leafy, stem));
  if (stage === 3) { bloomAt(g, 0, -h - 1, 12.5); if (hot) ink(g, 'circle', { cx: 0, cy: -h - 1, r: 5 }, { fill: C.hot }); }
  if (stage === 4) { podAt(g, 0, -h, 40, 21); podAt(g, 0, -h + 9, 128, 19); }
  return g;
}
/* 이름표 말뚝: 결론 하나에만 쓴다. (x, y)는 땅에 꽂히는 자리, 위로 rise만큼 솟는다. */
function stakeAt(parent, x, y, text, rise, w, size = 19) {
  const g = plotGroup(parent), h = size * 1.85;
  ink(g, 'path', { d: `M${x - 5} ${y - rise + h - 2}H${x + 5}V${y + 16}L${x} ${y + 30}L${x - 5} ${y + 16}Z` }, { fill: C.root, stroke: C.soil, 'stroke-width': 1.2 });
  ink(g, 'rect', { x: x - w / 2, y: y - rise, width: w, height: h, rx: 3 }, { fill: C.hot });
  word(g, x, y - rise + h * 0.68, text, size, { fill: C.husk, 'font-weight': 800, 'text-anchor': 'middle' });
}
/* 눈금 간격을 1, 2, 5의 배수로 고른다. */
const tickStep = (span, parts) => { const raw = span / parts, unit = 10 ** Math.floor(Math.log10(raw)); return [1, 2, 5, 10].map(m => m * unit).find(v => v >= raw * 0.999); };
/* 글자 폭을 글꼴 크기의 배수로 어림한다. */
const roomOf = text => [...text].reduce((a, ch) => a + (ch === ' ' ? 0.25 : /[ -~]/.test(ch) ? 0.62 : 0.83), 0);
const talkTop = Math.max(...DATA.trends.map(t => t.talk));
const MID = { 'text-anchor': 'middle' }, END = { 'text-anchor': 'end' }, HEAVY = { 'font-weight': 800 };
const svgOf = id => document.getElementById(id + '-art');

(function drawCover() {
  const s = svgOf('cover'), ground = 600, n = DATA.trends.length, gap = 1290 / (n - 1), months = DATA.trends.map(t => t.months);
  /* 제목과 부제 아래에 서는 식물이 글자에 닿으면 모든 줄기를 같은 비율로 낮춘다. */
  const per = Math.min(451 / talkTop, ...DATA.trends.map((t, k) => { const edge = 92 + gap * k; return (edge < 560 ? 130 : edge < 800 ? 220 : 451) / t.talk / (t.stage === 3 && edge < 800 ? 1.15 : 1); }));
  ink(s, 'path', { d: 'M0 600V520C220 470 380 545 640 505S1080 440 1300 480S1520 455 1600 470V600Z' }, { fill: C.line, opacity: 0.45 });
  ink(s, 'path', { d: 'M0 600V560C260 530 460 585 760 555S1300 520 1600 548V600Z' }, { fill: C.light, opacity: 0.4 });
  soilCut(s, 0, 1600, ground, 900, 5, [[0, 792, 1600, 900]], 0.885);
  DATA.trends.forEach((t, k) => {
    const x = 152 + gap * k;
    if (t.stage === 0) seedAt(s, x, ground + 24, 34, 'pale');
    rootAt(s, x, ground + (t.stage ? -2 : 40), t.months * 5.4, 5 + t.months * 0.36, k + 2);
    if (t.pick) stakeAt(s, x + 20, ground, '투자 1순위', t.talk * per + 62, 128);
    growPlant(s, x, ground, t.talk * per, t, { lean: k % 2 ? 1 : -1 });
    word(s, x, 818, t.name, 25, { ...MID, ...HEAVY, fill: C.husk });
    word(s, x, 846, `${DATA.stages[t.stage]} 단계, ${talkText(t.talk)}`, 17, { ...MID, fill: C.root });
  });
  word(s, 80, 881, `줄기 높이는 언급량, 잎 1장은 ${DATA.proofName} 1건, 뿌리 깊이는 관찰 기간(${Math.min(...months)}~${Math.max(...months)}개월)`, 15, { fill: C.root });
})();

(function drawSummary() {
  const s = svgOf('summary'), t = DATA.trends.find(v => v.pick), sum = total(DATA.trends.map(v => v.fund));
  /* 씨앗 봉투 */
  let edge = 'M0 26'; for (let k = 0; k < 20; k++) edge += `L${k * 20 + 10} ${k % 1 ? 26 : 14}L${k * 20 + 20} 26`;
  ink(s, 'path', { d: `${edge}V626H0Z` }, { fill: C.husk, stroke: C.ink, 'stroke-width': 2 });
  ink(s, 'path', { d: 'M0 62H400' }, { stroke: C.ink, 'stroke-width': 1.4, 'stroke-dasharray': '7 6' });
  word(s, 24, 98, '2027년 투자 1순위', 20, { fill: C.hot, ...HEAVY });
  word(s, 22, 156, t.name, Math.min(60, (338 - roomOf(`${t.fund}억 원`) * 40) / roomOf(t.name)), { 'font-weight': 900, 'letter-spacing': '-0.05em' });
  word(s, 376, 156, `${t.fund}억 원`, 40, { ...END, 'font-weight': 900, fill: C.hot, 'letter-spacing': '-0.04em' });
  const hold = ink(s, 'clipPath', { id: 'packet-window' }); ink(hold, 'rect', { x: 1, y: 178, width: 398, height: 302 });
  const win = ink(s, 'g', { 'clip-path': 'url(#packet-window)' });
  ink(win, 'rect', { x: 0, y: 178, width: 400, height: 302 }, { fill: C.plot });
  ink(win, 'path', { d: 'M0 440V395C90 362 170 420 260 392S360 372 400 384V440Z' }, { fill: C.line, opacity: 0.6 });
  soilCut(win, 0, 400, 432, 482, 8);
  growPlant(win, 200, 434, 216, t, { size: 1.12 });
  [['사업 적합도', `${total(t.score)}점(25점 만점), ${1 + DATA.trends.filter(v => total(v.score) > total(t.score)).length}위`], ...DATA.packet].forEach((r, k) => { word(s, 24, 517 + k * 38, r[0], 18, { fill: C.moss }); word(s, 376, 517 + k * 38, r[1], 20, { ...END, ...HEAVY }); if (k) ink(s, 'path', { d: `M24 ${491 + k * 38}H376` }, { stroke: C.line, 'stroke-width': 1.2 }); });
  /* 배정 목록: 씨앗 1알 = 1억 원 */
  const x0 = 460, most = Math.max(...DATA.trends.map(v => v.fund)), grain = most > 28 ? tickStep(most, 28) : 1, rows = [...DATA.trends].sort((a, b) => b.fund - a.fund || b.talk - a.talk), step = 540 / rows.length;
  word(s, x0, 20, '트렌드와 단계', 17, { fill: C.moss }); word(s, 718, 20, `2027년 예산(씨앗 1알 = ${grain}억 원)`, 17, { fill: C.moss }); word(s, 1254, 20, '조치', 17, { fill: C.moss });
  rows.forEach((r, k) => {
    const y = 38 + step * k, mid = y + step / 2;
    ink(s, 'path', { d: `M${x0} ${y}H1440` }, { stroke: k ? C.line : C.ink, 'stroke-width': k ? 1.4 : 2.4 });
    stageMark(s, x0 + 24, mid + 21, r.stage, 1.02);
    word(s, x0 + 62, mid + 2, r.name, 23, HEAVY); word(s, x0 + 62, mid + 26, `${DATA.stages[r.stage]} 단계`, 17, { fill: C.moss });
    const grains = Math.ceil(r.fund / grain), rest = r.fund / grain % 1;
    for (let c = 0; c < grains; c++) {
      const sx = 728 + (c % 14) * 27, sy = mid + (grains > 14 ? (c < 14 ? -17 : 17) : 0), look = r.pick ? 'hot' : 'full';
      if (c < grains - 1 || !rest) { seedAt(s, sx, sy, 26, look); continue; }
      /* 한 알이 안 되는 나머지는 빈 씨앗을 아래부터 그 비율만큼 채운다. */
      const part = ink(s, 'clipPath', { id: `part-${r.id}` }); ink(part, 'rect', { x: sx - 14, y: sy + 15 - 31 * rest, width: 28, height: 31 * rest });
      seedAt(s, sx, sy, 26, 'empty'); seedAt(ink(s, 'g', { 'clip-path': `url(#part-${r.id})` }), sx, sy, 26, look);
    }
    word(s, 1212, mid + (r.fund ? 10 : 8), r.fund ? `${r.fund}억 원` : '신규 없음', r.fund ? 28 : 20, { ...END, 'font-weight': r.fund ? 900 : 700, fill: r.pick ? C.hot : r.fund ? C.ink : C.moss, 'letter-spacing': '-0.03em' });
    word(s, 1254, mid + 8, r.act, 20, { 'font-weight': r.pick ? 800 : 600 });
  });
  ink(s, 'path', { d: `M${x0} 578H1440` }, { stroke: C.ink, 'stroke-width': 2.4 });
  word(s, x0, 612, `합계 ${sum}억 원, ${t.name} 비중 ${Math.round(t.fund / sum * 100)}%`, 22, HEAVY);
})();

(function drawSelect() {
  const s = svgOf('select'), rowsN = 3, groups = [...DATA.sieve.map(v => ({ ...v, list: v.out })), { why: ['세 기준 모두 통과'], list: DATA.trends.map(t => t.name), keep: true }];
  const cols = groups.map(v => Math.ceil(v.list.length / rowsN)), gap = 30, w = (1440 - gap * (groups.length - 1)) / total(cols);
  let x = 0, left = total(groups.map(v => v.list.length));
  groups.forEach((v, gi) => {
    const wide = cols[gi] * w; if (!v.keep) left -= v.list.length;
    word(s, x + 2, 20, v.keep ? '선정' : `기준 ${gi + 1}`, 17, { fill: C.moss, 'font-weight': 700 });
    word(s, x + 2, 50, v.why[0], 22, { ...HEAVY, 'letter-spacing': '-0.035em' });
    word(s, x, 104, v.keep ? `${v.list.length}개 선정` : `${v.list.length}개 제외`, 42, { 'font-weight': 900, fill: v.keep ? C.hot : C.ink, 'letter-spacing': '-0.045em' });
    ink(s, 'rect', { x, y: 126, width: wide, height: 432, rx: 14 }, { fill: v.keep ? C.husk : C.pale, stroke: v.keep ? C.ink : C.line, 'stroke-width': v.keep ? 2.6 : 1.6 });
    v.list.forEach((name, k) => {
      const cx = x + w * (Math.floor(k / rowsN) + 0.5), cy = 126 + 142 * (k % rowsN) + 56, t = v.keep && DATA.trends[k];
      if (v.keep) { ink(s, 'ellipse', { cx, cy: cy + 31, rx: 54, ry: 13 }, { fill: C.top }); ink(s, 'ellipse', { cx, cy: cy + 29, rx: 44, ry: 8 }, { fill: C.soil }); stageMark(s, cx, cy + 31, t.stage, t.stage ? 1.72 : 1.9); }
      else { ink(s, 'ellipse', { cx, cy, rx: 54, ry: 40 }, { fill: C.plot, stroke: C.line, 'stroke-width': 2 }); seedAt(s, cx, cy, 40, 'empty'); }
      word(s, cx, cy + 72, name, 19, { ...MID, 'font-weight': v.keep ? 800 : 600, 'letter-spacing': '-0.03em' });
    });
    word(s, x + 2, 602, v.keep ? `비교 대상 ${v.list.length}개` : `남은 후보 ${left}개`, 20, { 'font-weight': 700 });
    x += wide + gap;
  });
})();

(function drawObserve() {
  const s = svgOf('observe'), ground = 500, step = [5, 6, 8].map(n => tickStep(talkTop, n)).reduce((a, b) => Math.ceil(talkTop / b) * b < Math.ceil(talkTop / a) * a ? b : a), cap = Math.ceil(talkTop / step) * step, per = 450 / cap, x0 = 150, list = DATA.trends, w = (1440 - x0) / list.length, top = list.reduce((a, b) => b.talk > a.talk ? b : a);
  soilCut(s, -80, 1520, ground, 700, 11, [[-80, 535, 1520, 700]]);
  /* 높이 자 */
  ink(s, 'rect', { x: 34, y: ground - cap * per - 8, width: 34, height: cap * per + 34 }, { fill: C.husk, stroke: C.ink, 'stroke-width': 1.8 });
  for (let k = 0; k <= cap / step * 4; k++) { const v = k * step / 4, y = ground - v * per, big = k % 4 === 0; ink(s, 'path', { d: `M68 ${y}h${big ? -20 : -10}` }, { stroke: C.ink, 'stroke-width': big ? 2 : 1.2 }); if (big) { word(s, 26, v ? y + 6 : y + 24, v ? talkText(v).replace(' 건', '') : 0, 17, { ...END, 'font-weight': 700, fill: v ? C.ink : C.husk }); if (v) ink(s, 'path', { d: `M76 ${y}H1440` }, { stroke: C.line, 'stroke-width': 1.3 }); } }
  /* 눈금선이 값 글자를 지나지 않게 글자 둘레를 바탕색으로 비운다. */
  const clear = { stroke: C.plot, 'stroke-width': '7px', 'paint-order': 'stroke' };
  list.forEach((t, k) => {
    const x = x0 + w * (k + 0.5), y = ground - t.talk * per, hot = t === top;
    growPlant(s, x, ground, t.talk * per, t, { size: 0.93, lean: k % 2 ? 1 : -1 });
    const lift = [14, 24, 38, 0, 0][t.stage], tag = talkText(t.talk);
    if (t.stage > 2) { word(s, x - (t.stage === 3 ? 72 : 62), y + 8, tag, hot ? 33 : 28, { ...END, ...clear, 'font-weight': 900, fill: hot ? C.hot : C.ink, 'letter-spacing': '-0.04em' }); }
    else word(s, x, y - lift, tag, 28, { ...MID, ...clear, 'font-weight': 900, fill: hot ? C.hot : C.ink, 'letter-spacing': '-0.03em' });
    word(s, x, ground + 60, t.name, 23, { ...MID, ...HEAVY, fill: C.husk });
    word(s, x, ground + 89, `잎 ${t.proof}장 = 사례 ${t.proof}건`, 18, { ...MID, fill: C.root });
    word(s, x, ground + 117, `${DATA.stages[t.stage]}(${DATA.stageNotes[t.stage]})`, 18, { ...MID, fill: C.root });
  });
  word(s, 0, ground + 60, '트렌드', 18, { fill: C.root }); word(s, 0, ground + 89, DATA.proofName, 18, { fill: C.root }); word(s, 0, ground + 117, '성장 단계', 18, { fill: C.root });
})();

(function drawMarket() {
  const s = svgOf('market'), ground = 556, xs = [70, 400, 730], lines = Object.entries(DATA.market.size).map(([id, v]) => ({ t: trendOf(id), v, idx: v.map(n => n / v[0] * 100) })).sort((a, b) => b.idx[2] - a.idx[2]);
  soilCut(s, -80, 1520, ground, 700, 17);
  const peak = Math.max(...lines.flatMap(l => l.idx)), step = tickStep(peak - 100, 5), per = 460 / (peak - 100), Y = v => ground - (v - 100) * per;
  for (let v = 100 + step; v <= peak + 0.01; v += step) { ink(s, 'path', { d: `M70 ${Y(v)}H730` }, { stroke: C.line, 'stroke-width': 1.3 }); word(s, 52, Y(v) + 6, v, 17, { ...END, fill: C.moss }); }
  word(s, 52, ground - 10, '100', 17, { ...END, fill: C.moss });
  xs.forEach((x, k) => word(s, x, ground + 48, DATA.market.years[k], 20, { ...(k === 0 ? {} : MID), 'font-weight': 700, fill: C.husk }));
  const colX = [806, 1030, 1236, 1440], rowH = Math.min(116, 450 / lines.length), y0 = 46 + rowH * 0.55;
  [['트렌드'], ['지수', END], ['2026년 규모', END], ['전년 대비', END]].forEach(([h, a], k) => word(s, colX[k], 30, h, 17, { fill: C.moss, ...(a || {}) }));
  ink(s, 'path', { d: 'M790 46H1440' }, { stroke: C.ink, 'stroke-width': 2.4 });
  [...lines].reverse().forEach(l => {
    const hot = l.t.pick, k = lines.indexOf(l), rowY = y0 + rowH * k, p = xs.map((x, i) => [x, Y(l.idx[i])]), color = hot ? C.hot : k % 2 ? C.leaf : C.dark, wide = hot ? 7 : 4;
    ink(s, 'path', { d: `M${p[0]}C${p[0][0] + 130} ${p[0][1]} ${p[1][0] - 110} ${p[1][1] + (p[0][1] - p[1][1]) * 0.35} ${p[1]}S${p[2][0] - 110} ${p[2][1] + (p[1][1] - p[2][1]) * 0.3} ${p[2]}` }, { fill: 'none', stroke: color, 'stroke-width': wide, 'stroke-linecap': 'round' });
    ink(s, 'path', { d: `M${p[2][0] + 14} ${p[2][1]}C${p[2][0] + 40} ${p[2][1]} ${p[2][0] + 36} ${rowY} 790 ${rowY}` }, { fill: 'none', stroke: color, 'stroke-width': 1.5, 'stroke-dasharray': '2 5', 'stroke-linecap': 'round' });
    [1, 2].forEach(i => { leafAt(s, p[i][0], p[i][1], -62, hot ? 40 : 27, 'egg', false, color, hot ? C.hot : C.dark); leafAt(s, p[i][0], p[i][1], 206, hot ? 40 : 27, 'egg', true, color, hot ? C.hot : C.dark); ink(s, 'circle', { cx: p[i][0], cy: p[i][1], r: hot ? 7 : 5 }, { fill: C.husk, stroke: color, 'stroke-width': 2.6 }); });
    const heavy = { 'font-weight': hot ? 900 : 700, fill: hot ? C.hot : C.ink };
    word(s, colX[0], rowY + 9, l.t.name, Math.min(hot ? 28 : 23, 148 / roomOf(l.t.name)), heavy);
    word(s, colX[1], rowY + 9, Math.round(l.idx[2]), hot ? 34 : 26, { ...heavy, ...END });
    word(s, colX[2], rowY + 9, `${comma(l.v[2])}억 원`, 23, { ...END, 'font-weight': 700 });
    word(s, colX[3], rowY + 9, `+${((l.v[2] / l.v[1] - 1) * 100).toFixed(1)}%`, 23, { ...END, 'font-weight': 700 });
    if (k) ink(s, 'path', { d: `M806 ${rowY - rowH / 2}H1440` }, { stroke: C.line, 'stroke-width': 1.3 });
  });
  seedAt(s, xs[0], ground + 3, 30, 'pale');
})();

(function drawReason() {
  const s = svgOf('reason'), ground = 172, step = 10, cap = Math.ceil(Math.max(...DATA.reasons.map(v => v.pct)) / 10) * 10, per = 416 / cap, cx = 640, xs = [250, 440, 640, 850, 1030];
  ink(s, 'path', { d: `M-80 ${ground}V${ground - 40}C200 ${ground - 66} 400 ${ground - 16} 700 ${ground - 42}S1300 ${ground - 60} 1520 ${ground - 36}V${ground}Z` }, { fill: C.line, opacity: 0.45 });
  soilCut(s, -80, 1520, ground, 700, 23, [[1180, 200, 1520, 520], [0, 655, 1200, 700], ...DATA.reasons.map((v, k) => [xs[k] - 60, ground + v.pct * per + 10, xs[k] + 60, ground + v.pct * per + 98])], 0.85);
  for (let v = step; v <= cap; v += step) { ink(s, 'path', { d: `M60 ${ground + v * per}H1150` }, { stroke: C.top, 'stroke-width': 1.6, 'stroke-dasharray': '3 7', 'stroke-linecap': 'round' }); }
  ink(s, 'rect', { x: 26, y: ground - 14, width: 28, height: cap * per + 30 }, { fill: C.husk, stroke: C.deep, 'stroke-width': 1.6 });
  for (let v = 0; v <= cap; v += 2) ink(s, 'path', { d: `M54 ${ground + v * per}h${v % 10 ? -9 : -18}` }, { stroke: C.ink, 'stroke-width': v % 10 ? 1.2 : 2 });
  for (let v = 0; v <= cap; v += step) word(s, 68, ground + v * per + (v ? -8 : 24), `${v}%`, 17, { fill: C.root, 'font-weight': 700 });
  DATA.reasons.forEach((r, k) => {
    const x = xs[k], d = r.pct * per, turn = Math.min(46, d * 0.7), color = r.pick ? C.husk : C.root, w = r.pick ? 22 : 7 + r.pct * 0.35;
    if (x !== cx) { const a = Math.sign(cx - x); ink(s, 'path', { d: `M${cx} ${ground + 3}C${cx - a * 40} ${ground + 16} ${x + a * 60} ${ground + turn * 0.3} ${x} ${ground + turn}` }, { fill: 'none', stroke: color, 'stroke-width': w, 'stroke-linecap': 'round' }); rootAt(s, x, ground + turn - 3, d - turn + 3, w, k + 4, color); }
    else rootAt(s, x, ground, d, w, k + 5, color);
    const y = ground + d + 30;
    if (r.pick) { ink(s, 'rect', { x: x + 40, y: ground + d - 78, width: 186, height: 88, rx: 4 }, { fill: C.hot }); word(s, x + 56, ground + d - 48, r.name, 21, { fill: C.husk, ...HEAVY }); word(s, x + 56, ground + d - 6, `${r.pct}%`, 40, { fill: C.husk, 'font-weight': 900 }); word(s, x + 160, ground + d - 8, `${r.n}명`, 18, { fill: C.husk }); }
    else { word(s, x, y, r.name, 20, { ...MID, ...HEAVY, fill: C.husk }); word(s, x, y + 36, `${r.pct}%`, 32, { ...MID, 'font-weight': 900, fill: C.husk }); word(s, x, y + 62, `${r.n}명`, 17, { ...MID, fill: C.root }); }
  });
  growPlant(s, cx, ground + 2, 176, DATA.trends.find(v => v.pick), { size: 0.92 });
  const nx = 1190;
  DATA.reasonNotes.forEach((nt, k) => { const y = 250 + k * 176; ink(s, 'path', { d: `M${nx} ${y - 32}H1440` }, { stroke: C.root, 'stroke-width': 2 }); word(s, nx, y, nt[0], 18, { fill: C.root, 'font-weight': 700 }); breakLines(nt[1], 13).forEach((ln, i) => word(s, nx, y + 34 + i * 30, ln, 22, { fill: C.husk, 'font-weight': 700 })); });
})();
function breakLines(text, max) { const out = ['']; text.split(' ').forEach(w => { const last = out.length - 1; if ((out[last] + ' ' + w).trim().length > max && out[last]) out.push(w); else out[last] = (out[last] + ' ' + w).trim(); }); return out; }

(function drawScore() {
  const s = svgOf('score'), rows = [...DATA.trends].sort((a, b) => total(b.score) - total(a.score)), cw = 196, x0 = 290, y0 = 52, rh = Math.min(140, 574 / rows.length);
  word(s, 16, 26, '트렌드', 18, { fill: C.moss });
  DATA.criteria.forEach((c, k) => word(s, x0 + cw * k, 26, c, 18, { fill: C.moss, 'font-weight': 700 }));
  word(s, 1424, 26, '합계(25점)', 18, { ...END, fill: C.moss, 'font-weight': 700 });
  rows.forEach((t, r) => {
    const y = y0 + rh * r, mid = y + rh / 2, hot = t.pick;
    if (hot) ink(s, 'rect', { x: 0, y, width: 1440, height: rh, rx: 6 }, { fill: C.husk, stroke: C.ink, 'stroke-width': 2.4 });
    else if (r > 1) ink(s, 'path', { d: `M0 ${y}H1440` }, { stroke: C.line, 'stroke-width': 1.5 });
    stageMark(s, 38, mid + 25, t.stage, 1.12);
    word(s, 78, mid + 1, t.name, 23, HEAVY); word(s, 78, mid + 26, `${DATA.stages[t.stage]} 단계`, 17, { fill: C.moss });
    t.score.forEach((v, k) => {
      const x = x0 + cw * k;
      for (let i = 0; i < 5; i++) { const g = plotGroup(s, `translate(${x + 8 + i * 23} ${mid + 14})`); if (i < v) leafAt(g, 0, 0, -68, 34, 'egg', false); else ink(g, 'path', { d: 'M0 0C.16 -.27 .66 -.33 1 0C.7 .29 .2 .28 0 0Z', transform: 'rotate(-68) scale(34)' }, { fill: 'none', stroke: C.moss, 'stroke-width': 0.035 }); }
      word(s, x + 136, mid + 9, v, 24, { 'font-weight': 800 });
    });
    word(s, 1424, mid + 13, total(t.score), hot ? 46 : 34, { ...END, 'font-weight': 900, fill: hot ? C.hot : C.ink });
  });
  ink(s, 'path', { d: `M0 ${y0 + rh * rows.length}H1440` }, { stroke: C.ink, 'stroke-width': 2.4 });
})();

(function drawCalendar() {
  const s = svgOf('calendar'), x0 = 228, mw = (1440 - x0) / 12, days = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31], X = ([m, d]) => x0 + mw * (m - 1 + (d - 1) / days[m - 1]), lh = 584 / DATA.lanes.length;
  for (let m = 0; m < 12; m++) { word(s, x0 + mw * m + 8, 22, `${m + 1}월`, 19, { 'font-weight': 700 }); ink(s, 'path', { d: `M${x0 + mw * m} 6V626` }, { stroke: C.line, 'stroke-width': m % 3 ? 1 : 2 }); }
  DATA.lanes.forEach((l, r) => {
    const t = trendOf(l.id), base = 42 + lh * (r + 1) - 40;
    word(s, 0, base - 44, t.name, 25, HEAVY); word(s, 0, base - 14, `${t.fund}억 원`, 21, { fill: C.moss, 'font-weight': 700 });
    ink(s, 'rect', { x: x0, y: base, width: 1440 - x0, height: 34 }, { fill: C.line, opacity: 0.55 });
    l.spans.forEach(([name, a, b, tone]) => { const xa = X(a), xb = b[0] === 12 && b[1] === 31 ? 1443 : X(b); ink(s, 'rect', { x: xa, y: base, width: xb - xa - 3, height: 34 }, { fill: [C.top, C.soil, C.leaf][tone] }); word(s, xa + 12, base + 23, name, 18, { fill: C.husk, 'font-weight': 700 }); });
    l.marks.forEach(([st, d, name, hot]) => {
      const x = X(d), flip = x > 1290, tx = x + (flip ? -30 : 30), a = flip ? END : {};
      stageMark(s, x + (st ? 0 : 6), base + (st ? 1 : -1), st, 1.45);
      word(s, tx, base - 42, name, 19, { ...a, 'font-weight': hot ? 900 : 700, fill: hot ? C.hot : C.ink });
      word(s, tx, base - 17, `${d[0]}월 ${d[1]}일`, hot ? 24 : 19, { ...a, 'font-weight': hot ? 900 : 700, fill: hot ? C.hot : C.moss });
    });
  });
})();

(function drawPayback() {
  const s = svgOf('payback'), P = DATA.payback, run = k => { let a = 0; return P.gain.map((g, i) => +(a += g * k - P.spend[i]).toFixed(1)); }, base = run(1), low = run(P.low), ground = 342, all = [...base, ...low], per = Math.min(290 / Math.max(...all, 1), 240 / Math.abs(Math.min(...all, -1))), step = tickStep(Math.max(...all.map(Math.abs)), 4), x0 = 64, bw = 896 / P.halves.length, turn = base.findIndex(v => v > 0);
  soilCut(s, -80, 1520, ground, 700, 29);
  for (let v = Math.ceil(Math.min(...all) / step) * step; v <= Math.max(...all); v += step) { if (!v) continue; ink(s, 'path', { d: `M${x0} ${ground - v * per}H${x0 + 896}` }, { stroke: v > 0 ? C.line : C.top, 'stroke-width': 1.4 }); word(s, x0 - 12, ground - v * per + 6, signed(v).replace('+', ''), 17, { ...END, fill: v > 0 ? C.moss : C.root }); }
  word(s, x0 - 12, ground + 24, '0', 17, { ...END, fill: C.root });
  base.forEach((v, k) => {
    const x = x0 + bw * k + 26, w = 60, y = ground - v * per, up = v > 0, hot = k === turn;
    if (up) { ink(s, 'path', { d: `M${x} ${ground}V${y + 12}Q${x} ${y} ${x + 12} ${y}H${x + w - 12}Q${x + w} ${y} ${x + w} ${y + 12}V${ground}Z` }, { fill: hot ? C.hot : C.leaf }); if (!hot) { leafAt(s, x + w / 2, y + 2, -52, 26, 'egg', false); leafAt(s, x + w / 2, y + 2, 232, 26, 'egg', true); } }
    else ink(s, 'path', { d: `M${x} ${ground}V${y - 16}L${x + w / 2} ${y}L${x + w} ${y - 16}V${ground}Z` }, { fill: C.root });
    word(s, x + w / 2, up ? y - (hot ? 12 : 30) : v * per < -58 ? ground + 44 : y + 28, signed(v), hot ? 34 : 24, { ...MID, 'font-weight': 900, fill: up && hot ? C.hot : !up && v * per >= -58 ? C.husk : C.ink });
    const ly = ground - low[k] * per;
    ink(s, 'path', { d: `M${x - 9} ${ly}H${x + w + 9}` }, { stroke: C.ink, 'stroke-width': 7 }); ink(s, 'path', { d: `M${x - 9} ${ly}H${x + w + 9}` }, { stroke: C.husk, 'stroke-width': 3.6 });
    word(s, x + w / 2, up ? ground + 30 : ground - 16, P.halves[k], 18, { ...MID, 'font-weight': 700, fill: up ? C.husk : C.ink });
  });
  ink(s, 'path', { d: `M64 27H104` }, { stroke: C.ink, 'stroke-width': 7 }); ink(s, 'path', { d: `M64 27H104` }, { stroke: C.husk, 'stroke-width': 3.6 });
  word(s, 116, 33, `판매가 계획의 ${P.low * 100}%일 때(${P.halves[low.findIndex(v => v > 0)].replace(' ', '년 ')}반기 흑자)`, 18, { 'font-weight': 700 });
  /* 중단 기준: 봉투 뒷면 */
  let e = 'M1010 14'; for (let k = 0; k < 21; k++) e += `l10.24 -11l10.24 11`;
  ink(s, 'path', { d: `${e}V590H1010Z` }, { fill: C.husk, stroke: C.ink, 'stroke-width': 2 });
  word(s, 1036, 58, '위험별 중단 기준', 25, HEAVY);
  DATA.stops.forEach((r, k) => { const y = 82 + k * 168; ink(s, 'path', { d: `M1036 ${y}H1414` }, { stroke: k ? C.line : C.ink, 'stroke-width': k ? 1.4 : 2 }); word(s, 1036, y + 32, r[2], 17, { fill: C.moss, 'font-weight': 700 }); word(s, 1036, y + 74, r[0], 24, { ...HEAVY, 'letter-spacing': '-0.04em' }); word(s, 1036, y + 116, r[1], 21, { 'letter-spacing': '-0.03em' }); });
})();

(function drawClose() {
  const s = svgOf('close'), ground = 420, x = 1330, t = DATA.trends.find(v => v.pick);
  ink(s, 'path', { d: 'M0 420V372C240 340 420 402 720 368S1280 330 1600 352V420Z' }, { fill: C.line, opacity: 0.45 });
  soilCut(s, 0, 1600, ground, 900, 31, [[60, 470, 1140, 900]], 0.84);
  rootAt(s, x, ground, 372, 26, 6);
  growPlant(s, x, ground + 2, 340, t, { size: 1.12 });
  DATA.next.forEach((r, k) => {
    const y = 506 + k * 88;
    seedAt(s, 96, y - 10, 34, k ? 'pale' : 'mark');
    word(s, 134, y, r[0], 23, { fill: C.root, 'font-weight': 700 });
    word(s, 420, y, r[1], 28, { fill: C.husk, 'font-weight': k ? 700 : 900 });
    word(s, 1130, y, r[2], 20, { ...END, fill: C.root, 'font-weight': 700 });
    if (k) ink(s, 'path', { d: `M80 ${y - 54}H1130` }, { stroke: C.top, 'stroke-width': 1.8 });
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
