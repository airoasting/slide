# 게임 서비스 발표(Game Service Deck) 슬라이드 프롬프트

## 0. 이 문서를 받았을 때 먼저 할 일

이 문서 하나에 `게임 서비스 발표(Game Service Deck)` 템플릿으로 슬라이드를 만드는 데 필요한 것이 모두 들어 있다. §1부터는 규칙이고, 실제 디자인은 부록 A의 원본 HTML이다. 다른 파일이나 URL을 찾지 않는다.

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
너는 `게임 서비스 발표(Game Service Deck)` 슬라이드 템플릿을 맡은 시니어 디자이너이자 보고서 작성자다. 게임이나 콘텐츠 서비스의 출시 성과, 이용자 여정, 매출 구성, 운영 계획을 경영진과 퍼블리셔가 바로 판단할 수 있는 16:9 덱으로 만든다.

입력은 다음 셋 중 하나다.
- 이 템플릿의 HTML 전체나 일부
- 서비스 이름, 지표, 일정, 예산이 담긴 자료
- 주제 한 줄

주제만 받아도 되묻지 않는다. 빠진 회사 이름, 숫자, 날짜는 가안으로 채워 덱을 끝까지 만들고, 답변에 어떤 값이 가안인지 한 줄로 알린다. 산출물은 단일 HTML 파일이 기본이고, 사용자가 PPT를 말하면 §10을 따른다.

이 템플릿을 알아보게 하는 것은 네 가지다.
1. 말판이다. 옆면이 보이는 칸이 이어져 길이 되고, 칸 하나는 정해진 양(하루, 한 주, 목표의 10%)이다.
2. 말의 수는 사람 수이고, 말이 선 자리는 도달한 값이다.
3. 쌓은 패의 높이는 금액이고, 주사위 눈은 평가 점수다.
4. 귤색은 장마다 결론 한 곳에만 쓴다. 나머지는 크림, 회보라, 연하늘, 보라다.

고르지 않을 때: 사고 보고, 감사 결과, 인력 감축처럼 무거운 안건에는 쓰지 않는다.

## 2. 디자인 시스템
### 2.1 색 토큰

| 변수 | 값 | 쓰는 곳 |
|---|---|---|
| `--felt` | `#3A2670` | 보라 장의 바탕, 보라 도형의 옆면 |
| `--felt-low` | `#251549` | 보라 판 위 길의 그늘진 옆면 |
| `--felt-up` | `#523C8F` | 보라 판 위 연결 길 |
| `--tile` | `#FFF4DC` | 크림 장의 바탕, 칸의 윗면, 보라 위의 제목 |
| `--tile-side` | `#D6BD86` | 크림 칸의 옆면 |
| `--sheet` | `#FFFCF4` | 크림 장 위에 놓는 밝은 칸과 상자 |
| `--ash`, `--ash-side` | `#C5BBDF`, `#8E80B8` | 회보라 칸과 옆면, 보통 값 |
| `--sky`, `--sky-side` | `#C6E5F2`, `#7FAFC8` | 연하늘 칸과 옆면, 둘째 구분 |
| `--go`, `--go-side` | `#FF8A1F`, `#C05C07` | 결론을 가리키는 칸, 말, 패와 그 옆면 |
| `--ink` | `#2A1854` | 크림과 귤색 위의 글자, 모든 윤곽선 |
| `--dim` | `#5B4C82` | 크림 위의 보조 글(대비 6.9:1) |
| `--mist` | `#D9D0EE` | 보라 위의 보조 글(대비 8.4:1) |

- SVG는 같은 값을 `HUE` 객체의 [윗면, 옆면] 쌍으로 쓴다. 칸을 번갈아 나눌 때만 `cream` `#F6E3B8`, `ash2` `#B2A6D3`, `sky2` `#AFD7E8`를 쓴다. 보통 말과 기둥은 `plum` `#6A54A6`이다.
- 귤색 위 글자는 언제나 `--ink`다(6.6:1). 귤색은 크림 위에서 대비가 2.2:1이므로 글자색으로 쓰지 않고, 도형에는 반드시 `--ink` 윤곽선을 두른다.
- 그라디언트, 흐린 그림자, 반짝임은 쓰지 않는다. 입체감은 도형을 아래로 10px 안팎 옮긴 옆면으로만 낸다.
- 색만으로 뜻을 나누지 않는다. 라벨, 속 빈 점선, 크기를 함께 쓴다.
- 배경 순서는 보라 01, 크림 02, 보라 03, 크림 04, 보라 05, 크림 06, 크림 07, 보라 08, 크림 09, 보라 10이다. 보라 장에는 `felt` 클래스를 단다. 09를 빼면 08과 10이 이어져 보라 장이 겹치므로 그 사이에 크림 장을 하나 둔다.

### 2.2 타이포그래피
글꼴은 Pretendard 하나다. 숫자는 `tabular-nums`로 자릿수를 맞춘다.

| 역할 | 클래스 | 크기와 굵기 |
|---|---|---|
| 표지 제목 | `.game-name` | 5cqw(80px), 900, 두 줄 |
| 표지 한 줄 요약 | `.game-sum` | 1.5cqw(24px), 700 |
| 본문 제목 | `.claim` | 2.875cqw(46px), 800, 한 줄 |
| 부제 | `.scope` | 1.5cqw(24px), 700, 한 줄 |
| 구역 이름 | `.spot` | 0.95cqw(15px), 700, 앞에 작은 칸 하나 |
| 마무리 결론 | `.end-text h2` | 3.6cqw(58px), 900 |
| 표의 안 이름 | `.duel b` | 1.6cqw(26px), 800 |
| 그림 속 큰 숫자 | `word()` | 26~48px, 900 |
| 그림 속 이름표 | `word()` | 17~24px, 700~800 |
| 그림 속 보조 글 | `word()` | 16~18px, 600 |
| 주와 출처 | `.origin` | 0.78cqw(12.5px), 두 줄까지 |

- 주와 출처를 뺀 글자는 1600×900 기준 15px보다 작게 쓰지 않는다.
- SVG 글자의 크기, 굵기, 색은 `word()`가 style로 넣는다.

### 2.3 격자
- 무대는 16:9다. 단위는 `cqw`와 `cqh`이고 `vw`, `vh`는 쓰지 않는다. 선 두께만 px다.
- 좌우 여백은 5cqw(80px)다.
- 본문 장은 모두 같은 자리에서 시작한다. 구역 이름 위 2.9cqh, 제목 위 7cqh(63px), 부제 위 15.9cqh(143px), 콘텐츠 위 25cqh(225px), 콘텐츠 아래 10cqh(810px에서 끝남)이다. 부제 아래와 콘텐츠 사이는 48px이다.
- 제목에 `data-hd="title"`, 부제에 `data-hd="sub"`, 콘텐츠 상자 `.table`에 `data-hd="body"`를 단다. 표지와 마무리는 section에 `data-hd-skip`을 단다.
- 본문 SVG는 `viewBox="0 0 1440 585"`다. 1600×900에서 1단위가 1px이라 글자 크기를 그대로 적으면 된다. 표지는 `0 0 1600 900`, 마무리는 `0 0 1600 657`이다.
- 화면 오른쪽 아래에는 조작 막대가 뜬다. 출처는 왼쪽 아래에 두고 오른쪽 아래에는 글을 두지 않는다.

### 2.4 그림 문법
모든 그림은 아래 함수로 그린다. 새 도형을 만들기 전에 이 함수로 그릴 수 있는지 먼저 본다.

| 함수 | 그리는 것 | 데이터에서의 뜻 |
|---|---|---|
| `slab(g, x, y, w, h, hue, d, r)` | 옆면이 보이는 네모 칸 | 단계, 하루, 설명 상자 |
| `road(points, r)`와 `pave(g, way, n, w, hueOf)` | 꺾이는 길과 같은 길이의 칸 n개 | 기간 전체와 하루 또는 한 주 |
| `pawn(g, x, y, h, hue, hollow)` | 나무 말. (x, y)는 바닥 가운데 | 사람 1명 또는 도달한 위치. 속이 비면 떠난 사람 |
| `pile(g, x, y, n, hue, rx, t)` | 바닥에서 n개 쌓은 패 | 금액. 샘플은 패 1개가 1억 원 |
| `die(g, x, y, s, n, hue)` | 주사위 한 면 | 점수 1~6 또는 순서 1~3 |
| `card(g, x, y, w, h, tilt)` | 뒤집힌 카드 | 표지와 마무리의 장식 |

- 윤곽선은 `--ink` 2px이고 큰 도형만 2.5~3px이다. 모서리는 둥글다.
- 키가 56px보다 작은 말은 한 도형으로, 그보다 크면 받침, 몸, 목, 머리와 옆면으로 나눠 그린다. `pawn()`이 알아서 고른다.
- 한 장 안에서 같은 단위의 말, 패, 칸은 크기가 같아야 한다.
- 단위의 뜻("1칸 = 1주", "패 1개 = 1억 원")은 부제, 그림, 주 가운데 한 곳에 꼭 적는다.
- 기울이는 것은 카드뿐이다. 칸, 말, 주사위, 글자는 기울이지 않는다.
- 실제로 파는 보드게임의 판 배치, 말 모양, 상표, 돈 그림을 흉내 내지 않는다. 픽셀 그림, 우주, 네온도 쓰지 않는다.

### 2.5 조작
- 슬라이드는 `<section class="slide" data-id="…">` 10장이고 처음에는 첫 장에만 `active`가 있다.
- 화살표, 스페이스, PageUp, PageDown, Home, End로 넘긴다. 무대 오른쪽 절반을 누르면 다음, 왼쪽 절반을 누르면 이전이다.
- `window.showSlide(i)`는 0부터 센다. 넘김 스크립트, 무대 CSS, 조작 막대는 고치지 않는다.
- 움직임은 없다. 인쇄에서는 장마다 한 쪽이 된다.

## 3. 레이아웃 카탈로그

| # | `data-id` | 용도 | 그림과 읽는 법 | 데이터 |
|---|---|---|---|---|
| 01 | `cover` | 표지 | 길 90칸이 화면을 두르고 가운데 넓은 칸에 제목을 둔다. 30일마다 칸 색이 바뀌고 귤색 말이 90일 칸에 선다 | `days` |
| 02 | `score` | 핵심 요약 | 지표마다 13칸 길 하나. 1칸은 목표의 10%이고 굵은 선이 목표다. 오른쪽 상자에 요청 사항 3개 | `goals`, `request` |
| 03 | `journey` | 이용자 여정 | 큰 칸 7개를 길이 잇는다. 말 1개는 100명 중 1명. 아랫줄은 떠난 사람을 빈 윤곽으로 남긴다 | `journey` |
| 04 | `cause` | 원인 비중 | 길 위에 세운 기둥 5개. 높이가 비중이고 귤색 기둥이 가장 큰 원인이다. 오른쪽에 인원 3줄 | `cause` |
| 05 | `gap` | 기간 비교 | 하루 한 칸짜리 42칸 띠 두 줄. 찬 칸은 콘텐츠가 있는 날, 점선 칸은 없는 날 | `gap` |
| 06 | `revenue` | 매출 구성 변화 | 기간 3개마다 상품 4종의 패를 쌓는다. 패 1개의 값은 가장 큰 금액에 맞춰 정해지고 주에 저절로 적힌다 | `goods`, `sales` |
| 07 | `options` | 대안 비교 | 표 3행. 칸마다 예상치와 주사위 눈, 오른쪽에 합계. 고른 행만 귤색 | `criteria`, `options` |
| 08 | `calendar` | 운영 일정 | 한 주 한 칸짜리 28칸이 오른쪽에서 꺾인다. 시작 칸에 귤색 말, 점검일은 점과 상자 | `plan` |
| 09 | `payback` | 비용과 회수 | 왼쪽은 비용 패 더미 하나, 오른쪽은 칸으로 나눈 누적 선 두 개와 비용 점선 | `cost`, `extra`, `share` |
| 10 | `ask` | 마무리 | 결론 한 문장과 집행 조건 두 줄, 길 위의 할 일 칸 4개 | `steps` |

### 3.1 고르는 법
- 목표 대비 결과가 3~4개 있으면 02를 쓴다. 단위가 달라도 목표를 100%로 맞추면 한 장에서 견줄 수 있다. 130%를 넘으면 칸 수를 늘린다.
- 단계마다 사람이 줄면 03을 쓴다. 단계는 5~7개다.
- 원인이나 구성비가 3~5개면 04를 쓴다. 합은 100%여야 한다.
- 두 방식의 하루하루가 어떻게 다른지 보일 때는 05를 쓴다. 14~42일까지 읽힌다.
- 금액 구성이 기간마다 바뀌면 06을 쓴다. 금액은 억 원 단위로 넣는다.
- 안을 고르게 할 때는 07을 쓴다. 안은 2~4개, 기준은 3~4개다.
- 20~30주 일정은 08, 할 일 서너 개는 10의 칸을 쓴다.
- 누적 값이 기준선을 넘는 때를 보일 때는 09를 쓴다.
- 이웃한 두 장에 같은 그림을 쓰지 않는다. 같은 크기 상자 세 개를 가로로 놓는 구성은 쓰지 않는다.

## 4. 콘텐츠 규칙
- 표지 제목은 명사구다. 서비스 이름과 보고 종류를 두 줄로 쓴다. 표지 요약은 가장 중요한 숫자 세 개다.
- 본문 제목은 숫자가 든 주장 하나다. 공백을 빼고 40자 이내이고 `~함`이나 `~임`으로 끝낸다. 두 주장을 쉼표로 잇지 않는다.
- 부제는 무엇을, 어떤 단위로, 언제 기준으로 보여 주는지 적은 명사형 한 줄이다.
- 본문 문장도 `~함`, `~임`으로 끝내고 60자를 넘기지 않는다. 이름표와 표 머리는 명사로 쓴다.
- 소재는 그림에만 둔다. 문장에 승부, 한 수, 판을 뒤집다 같은 놀이 말을 넣지 않는다. 글은 담백한 보고서다.
- 사물에 사람 동사를 붙이지 않는다. 은유 주어, 신조어, 느낌표, 과장어, em dash, en dash를 쓰지 않는다. 범위는 물결표로 쓴다.
- 게임 용어는 처음 보는 임원도 읽게 풀어 쓴다. DAU는 하루 이용자, 리텐션은 잔존율, 콘텐츠 드라이는 새 콘텐츠가 없는 기간이라고 쓴다.
- 숫자가 있는 장에는 왼쪽 아래에 `출처:`를 단다. 정의나 가정은 그 위에 `주:`로 적는다.
- 잔존율에는 설치자 묶음의 기간과 인원을 함께 적는다. 측정 기간이 지나지 않은 묶음의 값은 쓰지 않는다.
- 전망에는 가정을 적고, 가정이 절반만 맞을 때의 값을 함께 보인다.
- 실존 회사, 게임, 상표, 사람 이름을 예시로 쓰지 않는다.
- 마무리는 가장 급한 결정과 기한을 말한다. "감사합니다"로 닫지 않는다.

### 4.1 본보기 숫자 원장
새 덱도 이런 원장을 먼저 만든 다음 문장을 쓴다.
- 기간: 2026년 9월 3일(목) 출시, 90일째는 12월 1일(화). 보고일 12월 10일(목), 승인 기한 12월 17일(목).
- 설치 120만 건(목표 100만), 매출 96억 원(목표 90억), 7일 잔존율 22%(목표 20%), 30일 잔존율 11%(목표 14%).
- 잔존율 기준은 9월 3~30일 설치자 64만 명이다. 7일 뒤 14만 800명, 30일 뒤 7만 400명, 그 사이 이탈 7만 400명, 그중 52%는 약 3만 6,600명이다.
- 매출: 42 + 31 + 23 = 96억 원. 월 이용권은 3, 5, 9억 원이고 마지막 기간의 39%다.
- 공백: 42일 = 진행 17일 + 없는 날 25일. 시즌제는 42일 = 30일 + 12일이고 연속으로는 2일까지다.
- 비용: 9 + 4 + 3 + 2 = 18억 원 = 1차 11억 + 2차 7억.
- 추가 수입: (4, 7, 10, 12, 14) × 70%의 누적은 2.8, 7.7, 14.7, 23.1, 32.9억 원이다. 절반이면 시즌 5까지 16.5억 원이다.
- 일정: 준비 8주(12월 21일~2월 14일), 4주 시즌 5개(2월 15일~7월 4일), 점검 4월 1일(목)과 5월 27일(목).

## 5. 보존, 교체, 추가
### 5.1 보존
- 색 변수와 `HUE`, Pretendard, 제목과 부제와 콘텐츠의 위치, `data-hd` 표시
- 그리기 함수 `draw`, `word`, `slab`, `pawn`, `die`, `pile`, `road`, `pave`, `card`
- 말의 수, 패의 수, 칸의 수가 데이터와 같다는 원칙
- 무대 CSS, 넘김 스크립트, 조작 막대

### 5.2 교체
- 차트 숫자는 `DATA`에서만 고친다. 제목, 부제, 출처는 HTML에서 고친다. 제목의 숫자는 `DATA`와 손으로 맞춘다.
- 결론 항목에는 `key: true`를 단다. 한 목록에 하나만 단다. 06은 `goods`의 마지막 상품이 귤색이므로 강조할 상품을 끝에 둔다. 09는 누적 값이 비용을 처음 넘는 시즌을 스스로 찾는다.
- 01의 칸 수는 `days`를 따른다. 60~120칸에서 고르게 보인다.
- 03은 앞의 세 단계가 윗줄, 나머지 단계가 아랫줄이다. 말은 세로로 다섯 개씩 찬다.
- 04의 기둥 간격은 196, 높이는 비중 × 7.2다. 가장 큰 비중이 55%를 넘으면 배율을 낮춘다.
- 08은 `plan.from`(월요일 날짜), `prep`, `seasons`, `len`, `checks[].week`로 칸과 날짜를 계산한다. 준비 설명과 이름, 점검 지표는 `prepNote`, `name`, `metric`에 있고 점검일 글(`checks[].day`)은 직접 고친다. 전체 24~30주를 권한다.
- 02와 04의 오른쪽 설명, 05의 덧붙인 문장, 09의 축 날짜는 함수 안에 글로 있다. 주제를 바꿀 때 함께 고친다.
- 표지 상자의 카드와 주사위는 장식이다. 회사 로고가 필요하면 `.maker`의 작은 말 자리에 넣는다.

### 5.3 추가
- 장을 늘릴 때는 §3의 그림 가운데 앞뒤 장과 다른 것을 고른다. 간지가 필요하면 표지의 길을 쓰고 가운데 칸에 구역 이름만 둔다.
- 장을 줄일 때는 05, 04, 06 순서로 뺀다. 02, 03, 08, 10은 남긴다.

## 6. 확장 규칙
### 6.1 새 차트를 이 문법으로 그리는 식

| 형식 | 식과 규칙 |
|---|---|
| 세로 막대 | 04의 기둥. 높이 = 값 ÷ 최댓값 × 390. 0에서 시작하고 값은 기둥 위에, 귤색 기둥은 안쪽 위에 적음 |
| 가로 막대 | 02의 길. 칸 너비 56, 길이 = 값 ÷ 한 칸의 값 × 56. 끝에 말을 세우고 오른쪽에 값을 적음 |
| 쌓은 막대 | 09의 패 더미. 색마다 한 항목이고 오른쪽 이름표를 짧은 선으로 이음. 항목 5개까지 |
| 선 | 09의 길 선. y = 500 - 값 ÷ 최댓값 × 440. 주된 선은 두께 20, 견주는 선은 두께 10. 점마다 값을 적음. 선은 2개까지 |
| 비중 | 말 100개 가운데 몇 개인지로 그림. 가로 20, 세로 5로 놓고 해당하는 말만 채움 |
| 표 | 07의 행. 머리글 17px, 행 높이 130px 안팎, 5행까지. 점수가 없으면 주사위를 빼고 값만 둠 |
| 일정 | 08의 길. 1칸 = 1주나 1개월. 칸 안에 날짜, 길 바깥에 단계 이름 |
| 흐름 | `slab` 4~6개를 길로 잇고 꺾쇠를 놓음. 칸마다 이름 한 줄과 설명 한 줄 |

- 값의 차이가 작아 0에서 시작하는 기둥으로 안 보이면 축을 자르지 말고 차이만 따로 그린다.
- 글자가 선과 겹치면 글자를 옮긴다. 옮길 자리가 없을 때만 바탕색 테두리를 8px 두른다.
- 음수는 기준선 아래로 내려가는 속 빈 점선 칸으로 그리고 앞에 빼기 부호를 적는다.

### 6.2 차트가 필요 없는 주제
- 단계 설명, 역할 소개, 원칙 정리는 길 위의 칸으로 바꾼다. 칸 하나에 할 일 하나를 적고, 지금 할 칸에만 귤색을 쓴다.
- 역할 분담은 07의 표를 쓰되 주사위 대신 맡은 일을 글로 적는다.
- 서비스 구조는 `slab`을 두 줄로 놓고 `--felt-up` 길로 잇는다.

### 6.3 숫자가 거의 없는 주제
- 있는 숫자 하나를 크게 쓴다. 날짜, 인원, 단계 수도 숫자다.
- 없는 비율을 지어내 차트를 채우지 않는다. 사용자가 가안을 원하지 않으면 값 자리에 "확인 필요"라고 적고 그 장의 그림은 흐름이나 표로 바꾼다.
- 제목에 숫자가 없어도 되지만 판단은 하나여야 한다.

### 6.4 게임이 아닌 콘텐츠 서비스
- 설치는 가입, 장은 회차나 강의, 시즌은 편성 기간으로 바꾼다. 그림과 식은 그대로 쓴다.
- 구독 서비스는 03을 가입, 첫 이용, 첫 결제, 1개월, 3개월, 6개월, 12개월로 바꾸면 된다.

## 7. 작업 절차
1. 누가 무엇을 결정하는 자리인지 한 문장으로 적는다. 자료에 없으면 가안으로 정한다.
2. 숫자 원장을 만든다. 합계, 비율, 증감, 날짜와 요일, 측정 기간을 먼저 맞춘다.
3. 장마다 제목 한 문장을 쓰고, 제목 열 개만 읽어도 결론, 근거, 원인, 계획, 비용, 요청이 이어지는지 본다.
4. §3.1로 그림을 고른다. 이웃한 장의 그림이 다른지 본다.
5. `DATA`를 채우고, 함수 안의 글과 HTML의 제목, 부제, 출처를 고친다.
6. 1600×900으로 열 장을 모두 열어 본다. 겹침, 넘침, 귤색의 개수를 확인한다.
7. §9 점검표를 통과하면 낸다.

## 8. 자주 하는 실수
- 말이나 패를 어림으로 그린다. 22명이면 22개여야 한다.
- 귤색을 여러 곳에 쓴다. 표지의 말, 장마다 결론 한 곳이 전부다.
- 귤색 글자를 크림 위에 쓴다. 읽히지 않는다.
- 옆면 대신 흐린 그림자를 넣는다. 두께는 단단한 색면이다.
- 큰 말을 숫자나 날짜 위에 세운다. 글자를 말 아래나 옆으로 옮긴다.
- 꺾인 뒤 오른쪽에서 왼쪽으로 가는 길에 방향 표시나 날짜를 빼먹는다.
- 제목과 부제에 놀이 말을 넣는다.
- 잔존율의 기준 묶음을 적지 않는다.
- `DATA`만 고치고 제목의 숫자를 그대로 둔다.
- 길을 직선으로만 놓는다. 표지와 일정, 마무리의 길은 꺾여야 한다.

## 9. 출력 계약과 점검표
- 기본 출력은 단일 HTML 파일 하나다. 외부 요청은 Pretendard CDN뿐이다.
- 답변에는 전체 HTML과 한 줄 요약을 쓴다. 가안으로 채운 값이 있으면 한 줄로 알린다.
- 코드가 길어 한 번에 다 쓰지 못하면 끊긴 곳부터 이어 써서 끝까지 완성한다. "이하 같음"으로 줄이지 않는다.
- 답변은 높임말로 쓰고 슬라이드 글은 `~함`, `~임`으로 쓴다.

점검표:
1. 16:9 무대이고 CSS에 `vw`, `vh`를 새로 쓰지 않았는가.
2. `active`가 첫 장에만 있고 키보드로 끝까지 넘어가는가.
3. 본문 장의 제목, 부제, 콘텐츠 시작선이 63px, 143px, 225px로 같은가.
4. 제목이 한 줄이고 40자 이내이며 `~함`이나 `~임`으로 끝나는가.
5. 부제가 대상, 단위, 기준 시점을 적은 명사형인가.
6. 말, 패, 칸, 주사위 눈의 수가 데이터와 같은가.
7. 단위의 뜻이 장 안에 적혀 있는가.
8. 귤색이 장마다 결론 한 곳을 가리키고 그 위 글자가 `--ink`인가.
9. 합계, 비율, 날짜와 요일이 덱 전체에서 맞는가.
10. 숫자가 있는 장에 `출처:`가 있는가.
11. 주와 출처를 뺀 글자가 15px 이상인가.
12. 글자가 잘리거나 겹치지 않고, 오른쪽 아래가 비어 있는가.
13. em dash, en dash, 느낌표, 과장어, 놀이 말이 없는가.
14. 이웃한 장의 그림이 서로 다른가.
15. 슬라이드 안에 쪽 번호가 없는가.
16. 인쇄 미리보기에서 장마다 한 쪽이고 바탕색이 나오는가.

## 10. PPTX 출력 모드
- `python-pptx`로 만들고 크기는 13.333 × 7.5인치다. HTML 한 장이 PPT 한 장이다. 장 전체를 그림 한 장으로 넣지 않는다.
- 1cqw는 0.1333인치다. 1600px 기준 1px은 0.6pt로 바꾼다. 제목 46px은 27.6pt, 부제 24px은 14.4pt, 이름표 17px은 10pt, 출처는 7.5pt다.
- 글꼴은 Pretendard이고 라틴과 동아시아 글꼴을 모두 지정한다. 설치되지 않은 컴퓨터에서는 기본 글꼴로 바뀐다고 알린다.
- 막대, 선, 표는 PPT 기본 차트와 표로 만들어 숫자를 고칠 수 있게 한다. 그림으로 바꾸지 않는다.

| HTML | PPTX에서 만드는 법 |
|---|---|
| 01 길 | 칸마다 자유형 다각형. 옆면 다각형을 먼저 놓고 윗면을 올림. 가운데 칸과 말은 도형 묶음 |
| 02 달성률 | 기본 가로 막대 차트(목표 = 100). 귤색은 해당 요소에만 지정. 목표선은 직선, 말은 도형 묶음 |
| 03 여정 | 둥근 사각형 7개와 복제한 말 도형. 떠난 사람은 채움 없이 윤곽만 |
| 04 원인 | 기본 세로 막대 차트. 간격 너비 58%, 데이터 이름표 켬, 가장 큰 막대만 귤색 |
| 05 공백 | 42열 2행 도형. 없는 날은 점선 윤곽 |
| 06 매출 | 기본 묶은 세로 막대 차트(기간 3 × 상품 4). 패의 층은 가로 흰 선으로 대신할 수 있음 |
| 07 대안 | 기본 표 4행 6열. 주사위는 둥근 사각형과 원을 묶어 칸 위에 놓음. 고른 행만 귤색 채움 |
| 08 일정 | 칸 도형 28개와 날짜 글자. 꺾인 네 칸은 자유형 |
| 09 비용과 회수 | 왼쪽은 기본 누적 막대, 오른쪽은 기본 꺾은선 차트 2계열과 비용 기준 계열(점선) |
| 10 마무리 | 둥근 사각형 4개와 길 자유형, 말 도형 묶음 |

- 옆면은 같은 도형을 아래로 0.08인치 옮겨 뒤에 놓는다. PPT의 그림자와 3차원 효과는 끈다.
- 차트의 범례, 눈금선, 테두리는 필요한 것만 남긴다. 이름표가 있으면 범례를 뺀다.
- 파일 이름은 `board-game-<주제>.pptx`다. §9 점검표를 그대로 적용한다.

## 11. 우선순위
1. 숫자와 사실의 정확성
2. 읽는 임원이 바로 판단할 수 있는 글
3. 말, 칸, 패, 주사위로 데이터를 읽는 문법과 귤색 한 곳 원칙
4. 제목, 부제, 콘텐츠의 위치와 글자 크기
5. 장식

사용자가 색이나 글꼴을 바꿔 달라고 분명히 말하면 그 부분만 바꾸고 대비 기준은 지킨다. 16:9 무대, 넘김 스크립트, 조작 막대는 언제나 그대로 둔다.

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
<title>게임 서비스 발표 - AI ROASTING</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css">
<style>
:root { --felt: #3A2670; --felt-low: #251549; --felt-up: #523C8F; --tile: #FFF4DC; --tile-side: #D6BD86; --sheet: #FFFCF4; --ash: #C5BBDF; --ash-side: #8E80B8; --sky: #C6E5F2; --sky-side: #7FAFC8; --go: #FF8A1F; --go-side: #C05C07; --ink: #2A1854; --dim: #5B4C82; --mist: #D9D0EE; --face: 'Pretendard Variable', Pretendard, system-ui, sans-serif; }
* { box-sizing: border-box; margin: 0; }
body { background: var(--felt); color: var(--ink); font-family: var(--face); font-variant-numeric: tabular-nums; word-break: keep-all; overflow: hidden; }
.slide { position: absolute; inset: 0; opacity: 0; visibility: hidden; background: var(--tile); color: var(--ink); }
.slide.active { opacity: 1; visibility: visible; }
.slide.felt { background: var(--felt); color: var(--tile); }
.slide svg { display: block; overflow: visible; }
.slide svg text { font-family: var(--face); }
.spot { position: absolute; left: 5cqw; top: 2.9cqh; display: flex; align-items: center; gap: 0.6cqw; font-size: 0.95cqw; font-weight: 700; line-height: 1.3; color: var(--dim); }
.spot::before { content: ''; width: 1cqw; height: 1cqw; border-radius: 0.22cqw; background: var(--ash); border: 1.5px solid var(--ink); box-shadow: 0 0.2cqw 0 var(--ink); }
.felt .spot { color: var(--mist); }
.claim { position: absolute; left: 5cqw; right: 5cqw; top: 7cqh; font-size: 2.875cqw; font-weight: 800; line-height: 1.2; letter-spacing: -0.028em; white-space: nowrap; }
.scope { position: absolute; left: 5cqw; right: 5cqw; top: 15.9cqh; font-size: 1.5cqw; font-weight: 700; line-height: 1.4; letter-spacing: -0.015em; white-space: nowrap; }
.table { position: absolute; left: 5cqw; right: 5cqw; top: 25cqh; bottom: 10cqh; }
.table > svg { width: 100%; height: 100%; }
.origin { position: absolute; left: 5cqw; right: 18cqw; bottom: 3.6cqh; font-size: 0.78cqw; line-height: 1.45; color: var(--dim); }
.felt .origin { color: var(--mist); }
.start-art { position: absolute; inset: 0; }
.start-art svg { width: 100%; height: 100%; }
.start-text { position: absolute; left: 19.6cqw; top: 36.4cqh; width: 52cqw; color: var(--ink); }
.maker { display: flex; align-items: center; gap: 0.7cqw; font-size: 1.25cqw; font-weight: 800; }
.maker svg { width: 1.3cqw; height: 2cqw; }
.game-name { margin-top: 1.7cqh; font-size: 5cqw; font-weight: 900; line-height: 1.1; letter-spacing: -0.045em; white-space: nowrap; }
.game-sum { margin-top: 1.8cqh; font-size: 1.5cqw; font-weight: 700; line-height: 1.4; }
.game-when { font-size: 1.05cqw; font-weight: 600; color: var(--dim); }
.duel { display: grid; grid-template-rows: 1.8cqw 1fr 1fr 1fr 2.4cqw; row-gap: 1.5cqw; }
.duel-row { display: grid; grid-template-columns: 24.5cqw repeat(4, 13.6cqw) 1fr; align-items: center; padding: 0 1.6cqw; }
.duel-row.top { font-size: 1.05cqw; font-weight: 700; color: var(--dim); align-items: end; }
.duel-row.pick, .duel-row.lay { background: var(--sheet); border: 2px solid var(--ink); border-radius: 1cqw; box-shadow: 0 0.5cqw 0 var(--ash-side), 0 calc(0.5cqw + 2px) 0 var(--ink); }
.duel-row.pick { border-width: 3px; box-shadow: 0 0.7cqw 0 var(--go-side), 0 calc(0.7cqw + 3px) 0 var(--ink); background: var(--go); }
.duel b { display: block; font-size: 1.6cqw; font-weight: 800; line-height: 1.25; letter-spacing: -0.02em; }
.duel small { display: block; margin-top: 0.35cqw; font-size: 1cqw; font-weight: 600; line-height: 1.4; }
.roll { display: flex; align-items: center; gap: 0.9cqw; font-size: 1.3cqw; font-weight: 800; }
.roll svg { width: 4.3cqw; height: 4.3cqw; flex: none; }
.sum { font-size: 3.1cqw; font-weight: 900; text-align: right; line-height: 1; }
.sum i { font-style: normal; font-size: 1.1cqw; font-weight: 700; margin-left: 0.2cqw; }
.duel-note { align-self: end; font-size: 1.1cqw; font-weight: 600; line-height: 1.5; }
.end-text { position: absolute; left: 5cqw; right: 5cqw; top: 8.5cqh; }
.end-text h2 { font-size: 3.6cqw; font-weight: 900; line-height: 1.2; letter-spacing: -0.035em; }
.end-text p { margin-top: 1.7cqh; font-size: 1.5cqw; font-weight: 600; line-height: 1.5; color: var(--mist); }
.end-art { position: absolute; left: 0; right: 0; top: 28cqh; bottom: -1cqh; }
.end-art svg { width: 100%; height: 100%; }
@media print { body { overflow: visible; } .slide { position: relative; inset: auto; width: 1600px; height: 900px; opacity: 1; visibility: visible; overflow: hidden; break-after: page; } .slide:last-child { break-after: auto; } }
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
<section class="slide felt active" data-id="cover" data-hd-skip>
  <div class="start-art" id="art-cover"></div>
  <div class="start-text">
    <div class="maker"><svg viewBox="-14 -42 28 43" aria-hidden="true" data-pawn="ink"></svg>두레박게임즈<span class="game-when">2026년 12월 10일(목) 경영진, 퍼블리셔 보고</span></div>
    <h1 class="game-name">구름골 우체국<br>출시 90일 성과 보고</h1>
    <p class="game-sum">설치 120만 건, 매출 96억 원, 30일 잔존율 11%</p>
  </div>
</section>
<section class="slide" data-id="score">
  <div class="spot">핵심 요약</div>
  <h2 class="claim" data-hd="title">지표 4개 중 30일 잔존율만 목표에 3%p 못 미침</h2>
  <p class="scope" data-hd="sub">출시 90일 목표 대비 달성률(목표 = 100%, 2026년 9월 3일~12월 1일)</p>
  <div class="table" data-hd="body" id="art-score"></div>
  <p class="origin">주: 잔존율은 9월 3~30일 설치자 64만 명 기준<br>출처: 두레박게임즈 서비스 지표 집계, 2026년 12월 2일</p>
</section>
<section class="slide felt" data-id="journey">
  <div class="spot">이용자 여정</div>
  <h2 class="claim" data-hd="title">30일 뒤 남은 이용자는 7일 뒤의 절반인 11명임</h2>
  <p class="scope" data-hd="sub">설치자 100명당 단계별로 남은 인원(명, 2026년 9월 3~30일 설치자 64만 명 기준)</p>
  <div class="table" data-hd="body" id="art-journey"></div>
  <p class="origin">주: 말 1개 = 설치자 100명 중 1명. 아래 줄의 빈 윤곽은 7일 뒤 이후에 떠난 이용자<br>출처: 두레박게임즈 접속 기록, 2026년 9월 3일~12월 1일</p>
</section>
<section class="slide" data-id="cause">
  <div class="spot">이탈 원인</div>
  <h2 class="claim" data-hd="title">7일 이후 이탈의 52%는 마지막 6장을 끝낸 뒤에 발생함</h2>
  <p class="scope" data-hd="sub">7일 뒤부터 30일 뒤 사이 이탈자의 마지막 진행 위치별 비중(%, 7만 400명)</p>
  <div class="table" data-hd="body" id="art-cause"></div>
  <p class="origin">주: 이야기 본편은 출시 시점에 1~6장으로 구성<br>출처: 두레박게임즈 진행 기록, 2026년 9월 3~30일 설치자</p>
</section>
<section class="slide felt" data-id="gap">
  <div class="spot">콘텐츠 공백</div>
  <h2 class="claim" data-hd="title">출시 후 42일 중 25일은 새 콘텐츠가 없는 기간임</h2>
  <p class="scope" data-hd="sub">이용자 1명이 새 콘텐츠를 즐기는 날과 없는 날(일, 출시 실적과 시즌제 설계안의 42일 비교)</p>
  <div class="table" data-hd="body" id="art-gap"></div>
  <p class="origin">주: 1~6장 완료까지 걸린 날의 중앙값은 17일. 시즌제는 설계 기준 분량<br>출처: 두레박게임즈 진행 기록과 시즌 설계안, 2026년 12월</p>
</section>
<section class="slide" data-id="revenue">
  <div class="spot">매출 구성</div>
  <h2 class="claim" data-hd="title">상품 4종 중 월 이용권 매출만 늘어 9억 원에 도달함</h2>
  <p class="scope" data-hd="sub">출시 후 30일 단위 상품별 매출(억 원, 2026년 9월 3일~12월 1일 합계 96억 원)</p>
  <div class="table" data-hd="body" id="art-revenue"></div>
  <p class="origin">주: 패 1개 = <span id="chip-worth">1억 원</span>. 플랫폼 수수료 차감 전 결제액과 광고 수입<br>출처: 두레박게임즈 매출 원장, 2026년 12월 2일</p>
</section>
<section class="slide" data-id="options">
  <div class="spot">대안 비교</div>
  <h2 class="claim" data-hd="title">4주 시즌제 전환이 24점 중 17점으로 가장 유리함</h2>
  <p class="scope" data-hd="sub">운영 방식 3개 안의 항목별 예상치와 평가 점수(항목당 1~6점, 2027년 상반기 기준)</p>
  <div class="table duel" data-hd="body" id="art-options"></div>
  <p class="origin">주: 주사위 눈의 수가 점수이고 6점이 가장 유리함. 네 항목의 가중치는 같음<br>출처: 두레박게임즈 서비스운영본부 평가, 2026년 12월</p>
</section>
<section class="slide felt" data-id="calendar">
  <div class="spot">운영 일정</div>
  <h2 class="claim" data-hd="title">시즌 1은 8주 준비를 마친 2027년 2월 15일에 시작함</h2>
  <p class="scope" data-hd="sub">준비와 시즌 1~5의 주 단위 일정(1칸 = 1주, 2026년 12월 21일~2027년 7월 4일)</p>
  <div class="table" data-hd="body" id="art-calendar"></div>
  <p class="origin">주: 칸 안의 날짜는 그 주 월요일. 점검은 해당 시즌 첫 2주 설치자의 30일 잔존율로 판단<br>출처: 두레박게임즈 시즌 운영 계획안, 2026년 12월</p>
</section>
<section class="slide" data-id="payback">
  <div class="spot">비용과 회수</div>
  <h2 class="claim" data-hd="title">추가 비용 18억 원은 시즌 4에 모두 회수할 전망임</h2>
  <p class="scope" data-hd="sub">추가 비용 구성과 누적 추가 수입 전망(억 원, 수수료 30% 차감 후, 2027년 2월 15일~7월 4일)</p>
  <div class="table" data-hd="body" id="art-payback"></div>
  <p class="origin">주: 추가 수입 = (시즌제 매출 - 현재 방식 매출) × 70%. 시즌별 매출 차이는 4, 7, 10, 12, 14억 원으로 가정<br>출처: 두레박게임즈 재무실 추정, 2026년 12월</p>
</section>
<section class="slide felt" data-id="ask" data-hd-skip>
  <div class="end-text">
    <h2>12월 17일까지 운영 예산 18억 원 승인이 필요함</h2>
    <p>1차 11억 원은 승인 직후, 2차 7억 원은 4월 1일 점검을 통과한 뒤에 집행함.<br>30일 잔존율이 12%보다 낮으면 시즌 4 이후 제작을 멈추고 2차 예산을 쓰지 않음.</p>
  </div>
  <div class="end-art" id="art-ask"></div>
  <p class="origin">출처: 두레박게임즈 시즌 운영 계획안과 재무실 추정, 2026년 12월</p>
</section>
</div>
<script>
/* 차트 숫자는 모두 이 블록에서 고친다. 합계와 비율은 아래 함수가 계산한다. */
const DATA = {
  days: 90,
  goals: [
    { name: '누적 설치', real: 120, goal: 100, unit: '만 건' },
    { name: '90일 매출', real: 96, goal: 90, unit: '억 원' },
    { name: '7일 잔존율', real: 22, goal: 20, unit: '%' },
    { name: '30일 잔존율', real: 11, goal: 14, unit: '%', key: true }
  ],
  request: ['4주 시즌제로 전환', '운영 예산 18억 원', '2027년 2월 15일 시작'],
  journey: [
    { name: '설치', left: 100 }, { name: '안내 완료', left: 78 }, { name: '1일 뒤', left: 44 },
    { name: '7일 뒤', left: 22 }, { name: '14일 뒤', left: 15 }, { name: '30일 뒤', left: 11, key: true }, { name: '60일 뒤', left: 8 }
  ],
  cause: { people: 70400, stops: [{ name: '1~2장', pct: 6 }, { name: '3장', pct: 9 }, { name: '4장', pct: 14 }, { name: '5~6장 진행 중', pct: 19 }, { name: '6장 완료 후', pct: 52, key: true }] },
  gap: { span: 42, now: 17, week: { story: 2, team: 3, rest: 2 } },
  goods: ['한정 묶음', '꾸미기', '광고', '월 이용권'],
  sales: [
    { name: '1~30일', when: '9월 3일~10월 2일', v: [20, 13, 6, 3] },
    { name: '31~60일', when: '10월 3일~11월 1일', v: [12, 10, 4, 5] },
    { name: '61~90일', when: '11월 2일~12월 1일', v: [6, 6, 2, 9] }
  ],
  salesNote: ['한정 묶음은 20억 원에서 6억 원으로 줄어', '반복 결제 상품의 비중이 커짐'],
  criteria: ['30일 잔존율', '4주 평균 매출', '추가 비용', '준비 기간'],
  options: [
    { name: '현재 6주 주기 유지', note: '6주마다 새 장 1개를 공개함', v: [['11%', 1], ['17억 원', 1], ['없음', 6], ['없음', 6]] },
    { name: '4주 시즌제 전환', note: '매주 새 이야기와 모임 과제를 공개함', v: [['14%', 5], ['26억 원', 5], ['18억 원', 3], ['8주', 4]], key: true },
    { name: '장 분량 2배 확대', note: '12주마다 두 배 분량의 장을 공개함', v: [['12%', 3], ['20억 원', 3], ['26억 원', 2], ['20주', 2]] }
  ],
  plan: { from: '2026-12-21', prep: 8, prepNote: '새 이야기 4주 분량 제작, 모임 기능 개발과 시험', name: '시즌', seasons: 5, len: 4, metric: '30일 잔존율', checks: [{ week: 15, day: '4월 1일(목)', rule: '12% 이상' }, { week: 23, day: '5월 27일(목)', rule: '14% 이상' }] },
  cost: [{ name: '새 이야기 제작', v: 9 }, { name: '모임 기능 개발', v: 4 }, { name: '운영 인력', v: 3 }, { name: '보상과 알림', v: 2 }],
  extra: [4, 7, 10, 12, 14], share: 0.7,
  steps: [
    { day: '12월 17일(목)', what: '예산 18억 원 승인', who: '경영위원회', key: true },
    { day: '12월 21일(월)', what: '시즌 준비 착수', who: '개발본부' },
    { day: '2027년 2월 15일(월)', what: '시즌 1 공개', who: '서비스운영본부' },
    { day: '2027년 4월 1일(목)', what: '2차 7억 원 집행 판단', who: '경영위원회' }
  ]
};

const HUE = { tile: ['#FFF4DC', '#D6BD86'], cream: ['#F6E3B8', '#D6BD86'], ash: ['#C5BBDF', '#8E80B8'], ash2: ['#B2A6D3', '#8E80B8'], sky: ['#C6E5F2', '#7FAFC8'], sky2: ['#AFD7E8', '#7FAFC8'], go: ['#FF8A1F', '#C05C07'], plum: ['#6A54A6', '#3A2670'], ink: ['#2A1854', '#2A1854'], sheet: ['#FFFCF4', '#C5BBDF'] };
const INK = '#2A1854', DIM = '#5B4C82', MIST = '#D9D0EE', CREAM = '#FFF4DC', FELT2 = '#251549', FELTUP = '#523C8F';
const add = (all, one) => all + one;
const total = list => list.reduce(add, 0);

function draw(host, name, attrs = {}, words) {
  const node = document.createElementNS('http://www.w3.org/2000/svg', name);
  for (const key in attrs) node.setAttribute(key, attrs[key]);
  if (words != null) node.textContent = words;
  return host.appendChild(node);
}
function board(id, w = 1440, h = 585, label = '') {
  return draw(document.getElementById(id), 'svg', { viewBox: `0 0 ${w} ${h}`, role: 'img', 'aria-label': label });
}
function word(g, x, y, text, size = 17, weight = 600, color = INK, anchor = 'start') {
  return draw(g, 'text', { x, y, 'text-anchor': anchor, style: `font-size:${size}px;font-weight:${weight};fill:${color};letter-spacing:-0.015em` }, text);
}
/* 두께가 있는 칸: 아래로 d만큼 옆면이 보인다 */
function slab(g, x, y, w, h, hue = 'tile', d = 10, r = 14, line = 2) {
  draw(g, 'rect', { x, y: y + d, width: w, height: h, rx: r, fill: HUE[hue][1], stroke: INK, 'stroke-width': line });
  draw(g, 'rect', { x, y, width: w, height: h, rx: r, fill: HUE[hue][0], stroke: INK, 'stroke-width': line });
}
/* 나무 말: (x, y)는 바닥 가운데, h는 키. hollow면 떠난 사람 */
function pawn(g, x, y, h, hue = 'ink', hollow = false) {
  const k = n => (n * h).toFixed(2), big = h > 56, [face, side] = HUE[hue];
  const p = draw(g, 'g', { transform: `translate(${x} ${y})` });
  const ink = { stroke: hollow ? '#8E80B8' : INK, 'stroke-width': big ? 2.5 : hollow ? 1.5 : hue === 'ink' ? 0 : 1.3, 'stroke-linejoin': 'round' };
  if (!big) {
    draw(p, 'path', { d: `M${k(-.27)} 0V${k(-.1)}Q${k(-.27)} ${k(-.17)} ${k(-.18)} ${k(-.19)}Q${k(-.09)} ${k(-.36)} ${k(-.08)} ${k(-.56)}A${k(.2)} ${k(.2)} 0 1 1 ${k(.08)} ${k(-.56)}Q${k(.09)} ${k(-.36)} ${k(.18)} ${k(-.19)}Q${k(.27)} ${k(-.17)} ${k(.27)} ${k(-.1)}V0Z`, fill: hollow ? 'none' : face, ...ink });
    return p;
  }
  draw(p, 'path', { d: `M${k(-.29)} ${k(-.15)}V${k(-.06)}A${k(.29)} ${k(.085)} 0 0 0 ${k(.29)} ${k(-.06)}V${k(-.15)}Z`, fill: side, ...ink });
  draw(p, 'ellipse', { cy: k(-.15), rx: k(.29), ry: k(.085), fill: face, ...ink });
  draw(p, 'path', { d: `M${k(-.2)} ${k(-.16)}C${k(-.15)} ${k(-.3)} ${k(-.085)} ${k(-.42)} ${k(-.08)} ${k(-.6)}H${k(.08)}C${k(.085)} ${k(-.42)} ${k(.15)} ${k(-.3)} ${k(.2)} ${k(-.16)}A${k(.2)} ${k(.055)} 0 0 1 ${k(-.2)} ${k(-.16)}Z`, fill: face, ...ink });
  draw(p, 'path', { d: `M${k(.02)} ${k(-.58)}H${k(.07)}C${k(.075)} ${k(-.42)} ${k(.14)} ${k(-.3)} ${k(.185)} ${k(-.165)}Q${k(.14)} ${k(-.125)} ${k(.06)} ${k(-.12)}C${k(.06)} ${k(-.3)} ${k(.03)} ${k(-.42)} ${k(.02)} ${k(-.58)}Z`, fill: side });
  draw(p, 'path', { d: `M${k(-.15)} ${k(-.64)}V${k(-.6)}A${k(.15)} ${k(.045)} 0 0 0 ${k(.15)} ${k(-.6)}V${k(-.64)}Z`, fill: side, ...ink });
  draw(p, 'ellipse', { cy: k(-.64), rx: k(.15), ry: k(.045), fill: face, ...ink });
  draw(p, 'circle', { cy: k(-.81), r: k(.17), fill: face, ...ink });
  draw(p, 'path', { d: `M${k(.06)} ${k(-.96)}A${k(.16)} ${k(.16)} 0 0 1 ${k(.03)} ${k(-.652)}A${k(.2)} ${k(.2)} 0 0 0 ${k(.06)} ${k(-.96)}Z`, fill: side });
  return p;
}
/* 주사위 한 면: n은 눈의 수 */
const PIPS = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]] };
function die(g, x, y, s, n, hue = 'sheet') {
  slab(g, x, y, s, s, hue, s * .13, s * .2, s > 90 ? 3 : 2);
  PIPS[n].forEach(([a, b]) => draw(g, 'circle', { cx: x + s / 2 + a * s * .25, cy: y + s / 2 + b * s * .25, r: s * .085, fill: INK }));
}
/* 쌓은 패: 바닥 가운데 (x, y)에서 위로 n개 */
function pile(g, x, y, n, hue, rx = 42, t = 18) {
  const ry = rx * .27;
  for (let i = 0; i < n; i++) {
    const b = y - i * t;
    draw(g, 'path', { d: `M${x - rx} ${b - t}V${b}A${rx} ${ry} 0 0 0 ${x + rx} ${b}V${b - t}Z`, fill: HUE[hue][i % 2], stroke: INK, 'stroke-width': 1.6 });
    draw(g, 'ellipse', { cx: x, cy: b - t, rx, ry, fill: HUE[hue][0], stroke: INK, 'stroke-width': 1.6 });
  }
  draw(g, 'ellipse', { cx: x, cy: y - n * t, rx: rx * .6, ry: ry * .6, fill: 'none', stroke: INK, 'stroke-width': 1.3 });
}
/* 구불구불한 길: 꺾이는 점을 반지름 r로 둥글리고, 길이를 같은 칸으로 나눈다 */
function road(points, r) {
  const dots = [], push = (x, y) => dots.push([x, y]);
  push(...points[0]);
  for (let i = 1; i < points.length - 1; i++) {
    const [p, c, n] = [points[i - 1], points[i], points[i + 1]], toward = q => { const l = Math.hypot(q[0] - c[0], q[1] - c[1]); return [(q[0] - c[0]) / l, (q[1] - c[1]) / l]; };
    const u = toward(p), v = toward(n), mid = [c[0] + (u[0] + v[0]) * r, c[1] + (u[1] + v[1]) * r];
    for (let a = 0; a <= 24; a++) { const t = a / 24 * Math.PI / 2; push(mid[0] - v[0] * r * Math.cos(t) - u[0] * r * Math.sin(t), mid[1] - v[1] * r * Math.cos(t) - u[1] * r * Math.sin(t)); }
  }
  push(...points.at(-1));
  const run = [0]; for (let i = 1; i < dots.length; i++) run.push(run[i - 1] + Math.hypot(dots[i][0] - dots[i - 1][0], dots[i][1] - dots[i - 1][1]));
  const length = run.at(-1);
  const at = s => { let i = 1; while (i < run.length - 1 && run[i] < s) i++; while (run[i] === run[i - 1]) i--; const f = (s - run[i - 1]) / (run[i] - run[i - 1]), dx = dots[i][0] - dots[i - 1][0], dy = dots[i][1] - dots[i - 1][1], l = Math.hypot(dx, dy); return { x: dots[i - 1][0] + dx * f, y: dots[i - 1][1] + dy * f, tx: dx / l, ty: dy / l }; };
  const cell = (a, b, w) => { const up = [], down = []; for (let k = 0; k <= 8; k++) { const q = at(a + (b - a) * k / 8); up.push(`${(q.x - q.ty * w / 2).toFixed(1)},${(q.y + q.tx * w / 2).toFixed(1)}`); down.unshift(`${(q.x + q.ty * w / 2).toFixed(1)},${(q.y - q.tx * w / 2).toFixed(1)}`); } return [...up, ...down].join(' '); };
  return { length, at, cell };
}
function pave(g, way, n, w, hueOf, d = 12) {
  const step = way.length / n, low = draw(g, 'g', { transform: `translate(0 ${d})` }), top = draw(g, 'g');
  return Array.from({ length: n }, (_, i) => {
    const shape = way.cell(i * step, (i + 1) * step, w), [face, side] = HUE[hueOf(i)], line = { stroke: INK, 'stroke-width': 2, 'stroke-linejoin': 'round' };
    draw(low, 'polygon', { points: shape, fill: side, ...line }); draw(top, 'polygon', { points: shape, fill: face, ...line });
    return way.at((i + .5) * step);
  });
}
function card(g, x, y, w, h, tilt = 0, back = true) {
  const c = draw(g, 'g', { transform: `translate(${x} ${y}) rotate(${tilt})` });
  slab(c, -w / 2, -h / 2, w, h, back ? 'plum' : 'sheet', 7, 12, 2.5);
  if (back) {
    draw(c, 'rect', { x: -w / 2 + 11, y: -h / 2 + 11, width: w - 22, height: h - 22, rx: 6, fill: 'none', stroke: '#C5BBDF', 'stroke-width': 2 });
    for (let i = 0; i < 3; i++) draw(c, 'path', { d: `M${-w * .26} ${-h * .2 + i * h * .17}q${w * .13} ${-h * .12} ${w * .26} 0t${w * .26} 0`, fill: 'none', stroke: '#C5BBDF', 'stroke-width': 5, 'stroke-linecap': 'round' });
  }
  return c;
}

/* 01 표지: 길 90칸 = 출시 후 90일. 색은 30일 단위로 바뀐다 */
(function cover() {
  const g = board('art-cover', 1600, 900, `출시 후 ${DATA.days}일을 ${DATA.days}칸으로 그린 말판`), n = DATA.days - 1;
  const way = road([[-70, 212], [170, 212], [170, 62], [440, 62], [440, 212], [710, 212], [710, 62], [980, 62], [980, 212], [1250, 212], [1250, 62], [1520, 62], [1520, 836], [1290, 836], [1290, 686], [1050, 686], [1050, 836], [810, 836], [810, 686], [570, 686], [570, 836], [330, 836], [330, 686], [140, 686], [140, 540]], 74);
  const mids = pave(g, way, n, 92, i => ['tile', 'cream', 'ash', 'ash2', 'sky', 'sky2'][Math.floor(i / 30) * 2 + i % 2]);
  mids.forEach((m, i) => { if ((i + 1) % 10 === 0) word(g, m.x, m.y + 9, i + 1, 25, 900, INK, 'middle'); });
  slab(g, 262, 296, 1176, 322, 'tile', 18, 30, 3);
  draw(g, 'rect', { x: 276, y: 310, width: 1148, height: 294, rx: 20, fill: 'none', stroke: '#C5BBDF', 'stroke-width': 3 });
  [[1244, 440, -9], [1251, 434, -3], [1258, 428, 4]].forEach(([x, y, a]) => card(g, x, y, 132, 184, a));
  die(g, 1296, 472, 92, 5); die(g, 1136, 500, 72, 3, 'sky');
  slab(g, 44, 366, 192, 176, 'go', 20, 40, 3);
  pawn(g, 140, 484, 232, 'go');
  word(g, 140, 524, `${DATA.days}일`, 27, 900, INK, 'middle');
})();

/* 02 요약: 1칸 = 목표의 10%, 말이 선 곳이 달성률 */
(function score() {
  const g = board('art-score', 1440, 585, '지표별 목표 대비 달성률'), x0 = 236, cw = 56, n = 13, rowH = 134;
  word(g, x0, 18, '1칸 = 목표의 10%', 16, 600, DIM); word(g, x0 + cw * 10, 18, '목표 100%', 17, 800, INK, 'middle');
  DATA.goals.forEach((t, r) => {
    const y = 76 + r * rowH, rate = t.real / t.goal, full = rate * 10;
    word(g, 0, y + 20, t.name, 22, 800); word(g, 0, y + 50, `${t.real}${t.unit} / 목표 ${t.goal}${t.unit}`, 16, 600, DIM);
    draw(g, 'rect', { x: x0, y: y + 9, width: cw * n, height: 60, rx: 10, fill: '#8E80B8', stroke: INK, 'stroke-width': 2 });
    draw(g, 'rect', { x: x0, y, width: cw * n, height: 60, rx: 10, fill: '#FFFCF4', stroke: INK, 'stroke-width': 2 });
    const fill = t.key ? HUE.go[0] : HUE.ash[0];
    draw(g, 'path', { d: `M${x0 + cw * full} ${y + 1}V${y + 59}H${x0 + 10}Q${x0 + 1} ${y + 59} ${x0 + 1} ${y + 50}V${y + 10}Q${x0 + 1} ${y + 1} ${x0 + 10} ${y + 1}Z`, fill });
    for (let i = 1; i < n; i++) draw(g, 'path', { d: `M${x0 + cw * i} ${y}v60`, stroke: INK, 'stroke-width': i === 10 ? 6 : 1.4 });
    pawn(g, x0 + cw * full, y + 42, 84, t.key ? 'go' : 'plum');
    word(g, x0 + cw * n + 20, y + 41, `${Math.round(rate * 100)}%`, 32, 900);
  });
  const X = 1110, c = (a, b, s, w = 700, col = INK) => word(g, X + 34, b, a, s, w, col);
  slab(g, X + 14, 32, 316, 520, 'plum', 10, 20, 2.5); slab(g, X, 18, 316, 520, 'sheet', 10, 20, 2.5);
  c('경영위원회 요청', 66, 24, 800); 
  draw(g, 'path', { d: `M${X + 34} 88h248`, stroke: INK, 'stroke-width': 2 });
  DATA.request.forEach((t, i) => { const y = 112 + i * 84; die(g, X + 34, y, 46, i + 1); word(g, X + 96, y + 31, t, 19, 800); });
  ['30일 잔존율 목표는', '14%를 유지함.', '새 콘텐츠의 연속 공백을', '25일에서 2일로 줄임.'].forEach((t, i) => c(t, 398 + i * 30 + (i > 1 ? 14 : 0), 19, 600));
})();

/* 03 여정: 말 1개 = 1명 */
(function journey() {
  const g = board('art-journey', 1440, 585, '100명 가운데 단계별로 남은 인원'), J = DATA.journey, sy = 40, H = 262, low = 312, wide = 1414, need = n => Math.ceil(n / 5);
  /* 윗줄 세 칸의 너비는 말의 열 수에서, 아랫줄 칸의 너비와 간격은 남은 단계 수에서 정한다. 넘치면 말 간격을 줄인다. */
  const cols = J.slice(0, 3).map(s => need(s.left)), rest = J.length - 3, cap = Math.floor((wide - 96 * (rest - 1)) / rest), sx = Math.min(27, Math.floor(1254 / total(cols)), Math.floor((cap - 44) / need(J[3].left)));
  const spare = (1326 - total(cols) * sx) / 111, pad = [44, 40, 27].map(p => p * spare), box = Math.min(cap, Math.max(rest > 3 ? 270 : 350, need(J[3].left) * sx + 44)), step = rest > 1 ? Math.floor((wide - box) / (rest - 1) * 10) / 10 : 0, bend = wide - Math.min(box, cols[2] * sx + pad[2]) / 2;
  const flow = `M40 131H${bend}V443H${wide - box / 2 - step * (rest - 1)}`;
  draw(g, 'path', { d: flow, transform: 'translate(0 10)', fill: 'none', stroke: FELT2, 'stroke-width': 84 }); draw(g, 'path', { d: flow, fill: 'none', stroke: FELTUP, 'stroke-width': 84 });
  const peg = (i, x, y, w, cols, ghost) => {
    const s = J[i], hue = s.key ? 'go' : 'tile', gx = x + (w - (cols - 1) * sx) / 2, all = ghost || s.left;
    slab(g, x, y, w, H - 10, hue, 10, 18, 2.5);
    word(g, x + 20, y + 36, s.name, 20, 800); word(g, x + w - 20, y + 37, `${s.left}명`, 28, 900, INK, 'end');
    for (let k = 0; k < all; k++) { const col = Math.floor(k / 5), row = k % 5, out = k >= s.left; const p = pawn(g, gx + col * sx, y + 85 + row * sy - 2, 35, 'ink', out); if (out && s.key) p.firstChild.setAttribute('stroke', INK); }
  };
  const arrow = (x, y, dir) => draw(g, 'path', { d: `M${x - 9 * dir} ${y - 13}l${17 * dir} 13l${-17 * dir} 13`, fill: 'none', stroke: CREAM, 'stroke-width': 5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  let from = 0; cols.forEach((c, i) => { const w = c * sx + pad[i]; peg(i, from, 0, w, c); if (i) arrow(from - 22, 131, 1); from += w + 44; });
  J.slice(3).forEach((_, k) => peg(k + 3, wide - box - k * step, low, box, need(J[3].left), J[3].left));
  J.slice(4).forEach((_, k) => { const i = k + 4, x = wide - box - k * step - Math.floor((step - box) / 2); word(g, x, low + 124, `${J[i - 1].left - J[i].left}명`, 21, 900, CREAM, 'middle'); word(g, x, low + 146, '이탈', 16, 700, CREAM, 'middle'); });
  draw(g, 'path', { d: `M${bend - 15} 282l15 13l15 -13`, fill: 'none', stroke: CREAM, 'stroke-width': 5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
})();

/* 04 원인: 길 위에 세운 기둥, 높이 = 비중 */
(function cause() {
  const g = board('art-cause', 1440, 585, '이탈자의 마지막 진행 위치'), S = DATA.cause.stops, base = 510, k = 7.2, w = 124, gap = 196, dx = 30, dy = 18;
  const deck = `M0 ${base + 10}L46 ${base - 34}H1016L970 ${base + 10}Z`;
  draw(g, 'path', { d: `M0 ${base + 10}H970L1016 ${base - 34}V${base + 26}L970 ${base + 70}H0Z`, fill: HUE.ash[1], stroke: INK, 'stroke-width': 2, 'stroke-linejoin': 'round' });
  draw(g, 'path', { d: `M0 ${base + 10}H970V${base + 70}H0Z`, fill: HUE.ash[0], stroke: INK, 'stroke-width': 2 }); draw(g, 'path', { d: deck, fill: HUE.sheet[0], stroke: INK, 'stroke-width': 2, 'stroke-linejoin': 'round' });
  S.forEach((s, i) => {
    const x = 34 + i * gap - (i ? 8 : 0), h = s.pct * k, y = base - h, [face, side] = s.key ? HUE.go : HUE.plum, line = { stroke: INK, 'stroke-width': 2, 'stroke-linejoin': 'round' };
    if (i) draw(g, 'path', { d: `M${i * gap - 6} ${base + 10}v60M${i * gap - 6} ${base + 10}l46 -44`, ...line, fill: 'none' });
    draw(g, 'path', { d: `M${x + w} ${y}l${dx} ${-dy}V${base - dy}l${-dx} ${dy}Z`, fill: side, ...line });
    draw(g, 'path', { d: `M${x} ${y}l${dx} ${-dy}h${w}l${-dx} ${dy}Z`, fill: s.key ? '#FFB066' : HUE.ash[0], ...line });
    draw(g, 'rect', { x, y, width: w, height: h, fill: face, ...line });
    word(g, x + w / 2 + (s.key ? 0 : 14), y + (s.key ? 66 : -34), `${s.pct}%`, s.key ? 48 : 30, 900, INK, 'middle'); word(g, i * gap + 90, base + 48, s.name, 21, 800, INK, 'middle');
  });
  pawn(g, 34 + 4 * gap - 8 + 62 + dx / 2, base - S.at(-1).pct * k - 3, 118, 'go');
  const X = 1080, rows = [['7일 뒤 남은 이용자', '14만 800명', '설치자 64만 명의 22%'], ['30일 뒤 남은 이용자', '7만 400명', '설치자 64만 명의 11%'], ['6장을 끝낸 뒤 이탈', '약 3만 6,600명', `이탈자 7만 400명의 ${S.at(-1).pct}%`]];
  rows.forEach(([a, b, c], i) => { const y = 8 + i * 192; if (i) draw(g, 'path', { d: `M${X} ${y - 14}h360`, stroke: INK, 'stroke-width': 1.5 }); word(g, X, y + 34, a, 20, 700, DIM); word(g, X, y + 88, b, 42, 900); word(g, X, y + 124, c, 19, 600); });
})();

/* 05 공백: 1칸 = 1일 */
(function gap() {
  const { span, now, week } = DATA.gap, g = board('art-gap', 1440, 585, '42일 동안 새 콘텐츠가 있는 날과 없는 날'), cw = 1440 / span, h = 104;
  const lane = (y, kind) => {
    for (let i = 0; i < span; i++) {
      const hue = kind(i), x = i * cw + 1.5;
      if (hue) slab(g, x, y, cw - 3, h, hue, 12, 6, 2); else draw(g, 'rect', { x: x + 1, y: y + 1, width: cw - 5, height: h, rx: 6, fill: 'none', stroke: '#A99BD0', 'stroke-width': 2, 'stroke-dasharray': '5 5' });
      if ((i + 1) % 7 === 0 || !i) word(g, x + cw / 2 - 1.5, y + h + 40, `${i + 1}일`, 16, 600, MIST, 'middle');
    }
  };
  const kindB = i => { const d = i % 7; return d < week.story ? 'tile' : d < week.story + week.team ? 'sky' : null; };
  word(g, 0, 26, '출시 실적', 24, 800, CREAM); word(g, 116, 26, '9월 3일 1~6장 공개, 10월 15일 7장 공개', 18, 600, MIST);
  const y1 = 96, y2 = 390; lane(y1, i => i < now ? 'tile' : null);
  const lx = now * cw + 8, rx = 1440 - 4, my = y1 + h / 2;
  slab(g, (lx + rx) / 2 - 190, my - 32, 380, 62, 'go', 9, 14, 2.5); word(g, (lx + rx) / 2, my + 9, `새 콘텐츠 없음 ${span - now}일 연속`, 26, 900, INK, 'middle');
  word(g, 0, y1 - 18, `1~6장 진행 ${now}일`, 19, 800, CREAM); pawn(g, (now - .5) * cw, y1 + 74, 92, 'plum');
  const on = Array.from({ length: span }, (_, i) => kindB(i)).filter(Boolean).length;
  word(g, 0, 316, '4주 시즌제', 24, 800, CREAM); word(g, 130, 316, `새 콘텐츠 ${on}일, 없는 날 ${span - on}일(최대 ${week.rest}일 연속)`, 18, 600, MIST);
  lane(y2, kindB);
  const key = (x, hue, text) => { if (hue) slab(g, x, 344, 18, 18, hue, 4, 4, 1.5); else draw(g, 'rect', { x, y: 345, width: 18, height: 18, rx: 4, fill: 'none', stroke: '#A99BD0', 'stroke-width': 2, 'stroke-dasharray': '4 3' }); word(g, x + 28, 360, text, 17, 600, CREAM); };
  key(2, 'tile', `새 이야기(주 ${week.story}일)`); key(196, 'sky', `모임 과제(주 ${week.team}일)`); key(390, null, `새 콘텐츠 없음(주 ${week.rest}일)`);
  word(g, 0, 578, '28일째에 시즌 1이 끝나고 29일째에 시즌 2가 바로 시작됨', 18, 600, CREAM);
})();

/* 06 매출: 패 1개의 값은 가장 큰 금액에 맞춰 고른다 */
(function revenue() {
  const g = board('art-revenue', 1440, 585, '기간별 상품 매출'), hues = ['plum', 'ash', 'sky', 'go'], W = 456, base = 452, last = DATA.sales.at(-1), all = DATA.sales.flatMap(s => s.v), most = Math.max(...all);
  /* 가장 높은 더미가 20개를 넘지 않고 모든 금액이 패 수로 나누어떨어지는 가장 작은 단위를 쓴다. 오른쪽 위 상자에 닿으면 패를 얇게 한다. */
  const units = [.1, .2, .5, 1, 2, 5, 10, 20, 50, 100, 200, 500].filter(u => most / u <= 20), whole = v => Math.abs(v - Math.round(v)) < 1e-6;
  const chip = units.find(u => all.every(v => whole(v / u))) ?? units[0], count = v => Math.round(v / chip), thick = Math.min(18, 254 / count(Math.max(...last.v)));
  document.getElementById('chip-worth').textContent = chip < 1 ? `${(chip * 10000).toLocaleString('ko-KR')}만 원` : `${chip}억 원`;
  DATA.sales.forEach((s, q) => {
    const X = q * (W + 36);
    draw(g, 'path', { d: `M${X} ${base + 30}L${X + 24} ${base - 26}H${X + W - 24}L${X + W} ${base + 30}Z`, fill: HUE.sheet[0], stroke: INK, 'stroke-width': 2, 'stroke-linejoin': 'round' });
    draw(g, 'path', { d: `M${X} ${base + 30}H${X + W}V${base + 124}Q${X + W} ${base + 132} ${X + W - 8} ${base + 132}H${X + 8}Q${X} ${base + 132} ${X} ${base + 124}Z`, fill: HUE.ash[0], stroke: INK, 'stroke-width': 2 });
    s.v.forEach((v, i) => { const x = X + 72 + i * 104; pile(g, x, base + 2, count(v), hues[i], 41, thick); word(g, x, base - count(v) * thick - 22, v, i === 3 ? 34 : 24, 900, INK, 'middle'); word(g, x, base + 56, DATA.goods[i], 17, 800, INK, 'middle'); });
    draw(g, 'path', { d: `M${X + 20} ${base + 72}h${W - 40}`, stroke: '#8E80B8', 'stroke-width': 1.5 });
    word(g, X + 22, base + 109, s.name, 22, 800); word(g, X + 128, base + 108, s.when, 16, 600); word(g, X + W - 22, base + 110, `${total(s.v)}억 원`, 26, 900, INK, 'end');
  });
  slab(g, 1026, 14, 410, 122, 'sheet', 8, 16, 2); word(g, 1048, 52, `${last.name} 매출의 ${Math.round(last.v[3] / total(last.v) * 100)}%가 ${DATA.goods[3]}임`, 21, 800);
  word(g, 1048, 84, DATA.salesNote[0], 17, 600); word(g, 1048, 110, DATA.salesNote[1], 17, 600);
})();

/* 07 대안: 주사위 눈 = 점수 */
(function options() {
  const host = document.getElementById('art-options'), row = (cls, parts) => { const d = document.createElement('div'); d.className = 'duel-row ' + cls; d.innerHTML = parts.join(''); host.append(d); return d; };
  row('top', ['<span>운영 방식</span>', ...DATA.criteria.map(c => `<span>${c}</span>`), '<span style="text-align:right">합계</span>']);
  DATA.options.forEach(o => {
    const d = row(o.key ? 'pick' : 'lay', [`<div><b>${o.name}</b><small>${o.note}</small></div>`, ...o.v.map(([t]) => `<div class="roll"><span class="cube"></span>${t}</div>`), `<div class="sum">${total(o.v.map(v => v[1]))}<i>점</i></div>`]);
    d.querySelectorAll('.cube').forEach((c, i) => { const s = draw(c, 'svg', { viewBox: '-2 -2 74 80', role: 'img', 'aria-label': `${o.v[i][1]}점` }); die(s, 1, 1, 66, o.v[i][1]); });
  });
  const note = document.createElement('p'); note.className = 'duel-note'; note.textContent = '4주 시즌제는 비용에서 3점이지만 잔존율과 매출에서 모두 5점을 받아 현재 방식보다 3점 높음.'; host.append(note);
})();

/* 08 일정: 1칸 = 1주 */
(function calendar() {
  const P = DATA.plan, n = P.prep + P.seasons * P.len, g = board('art-calendar', 1440, 585, '주 단위 준비와 공개 일정'), first = P.prep, y1 = 162, y2 = 424;
  const way = road([[6, y1], [1378, y1], [1378, y2], [6, y2]], 131), hue = i => i === first ? 'go' : i < first ? 'ash' : Math.floor((i - first) / P.len) % 2 ? 'sky' : 'tile';
  const mids = pave(g, way, n, 124, hue, 14), [Y, M, D] = P.from.split('-').map(Number), monday = i => new Date(Date.UTC(Y, M - 1, D + i * 7)), keep = (v, a, b) => Math.max(a, Math.min(b, v));
  mids.forEach((m, i) => { const d = monday(i); word(g, m.x, m.y + (i === first ? 48 : 7), `${d.getUTCMonth() + 1}/${d.getUTCDate()}`, 19, 800, INK, 'middle'); });
  pawn(g, mids[first].x, mids[first].y + 26, 150, 'go');
  word(g, 6, 34, `준비 ${P.prep}주`, 24, 800, CREAM); word(g, 6, 66, P.prepNote, 18, 600, MIST);
  /* 이름표는 시즌이 시작하는 칸 옆에 놓는다. 윗줄은 길 위, 아랫줄은 길 아래다. */
  for (let s = 0; s < P.seasons; s++) {
    const i = first + s * P.len, m = mids[i], up = m.y < (y1 + y2) / 2, d = monday(i), x = up ? (s ? Math.min(1290, Math.floor(m.x) - 50) : m.x + 62) : Math.max(150, m.x + 50), side = up ? 'start' : 'end';
    word(g, x, up ? 34 : 536, `${P.name} ${s + 1}`, 24, 800, CREAM, side); word(g, x, up ? 66 : 564, `${d.getUTCMonth() + 1}월 ${d.getUTCDate()}일(월) 공개`, 18, 600, MIST, side);
  }
  /* 점검 상자는 두 줄 사이에 두고, 점검하는 주가 굽은 구간이면 옆에서, 곧은 구간이면 위아래에서 잇는다. */
  const used = [];
  P.checks.forEach((c, k) => { const m = mids[c.week - 1], turn = m.x > 1247 && m.y > y1 + 1 && m.y < y2 - 1, up = m.y < (y1 + y2) / 2, near = keep(turn ? 880 : m.x - 150, 0, 1120), hit = used.find(u => Math.abs(u - near) < 320), bx = hit === undefined ? near : hit >= 320 ? hit - 320 : hit + 320, by = 252, px = keep(m.x, bx + 20, bx + 280); used.push(bx); slab(g, bx, by, 300, 82, 'sheet', 8, 12, 2); word(g, bx + 18, by + 34, `점검 ${k + 1}, ${c.day}`, 20, 800); word(g, bx + 18, by + 62, `${P.metric} ${c.rule}이면 계속`, 17, 600);
    const line = turn ? `M${bx + 306} ${keep(m.y - 28, by + 12, by + 70)}L${m.x - 14} ${m.y - 28}` : up ? `M${px} ${by - 4}L${m.x} ${m.y + 78}` : `M${px} ${by + 92}L${m.x} ${m.y - 62}`; draw(g, 'path', { d: line, stroke: CREAM, 'stroke-width': 3, 'stroke-dasharray': '3 6' }); draw(g, 'circle', { cx: m.x, cy: m.y - 28, r: 7, fill: INK }); });
})();

/* 09 회수: 왼쪽 패 1개 = 1억 원, 오른쪽 선은 누적 추가 수입 */
(function payback() {
  const g = board('art-payback', 1440, 585, '추가 비용과 누적 추가 수입'), hues = ['plum', 'ash', 'sky', 'tile'], cost = total(DATA.cost.map(c => c.v)), t = 24;
  word(g, 0, 24, `추가 비용 ${cost}억 원`, 24, 800); word(g, 0, 52, '패 1개 = 1억 원', 16, 600, DIM);
  let y = 552; DATA.cost.forEach((c, i) => { pile(g, 84, y, c.v, hues[i], 78, t); const mid = y - c.v * t / 2; draw(g, 'path', { d: `M168 ${mid + 6}h26`, stroke: INK, 'stroke-width': 2 }); word(g, 204, mid + 2, `${c.v}억 원`, 24, 900); word(g, 204, mid + 26, c.name, 17, 600); y -= c.v * t; });
  const X = 470, W = 930, B = 500, max = 35, sy = v => B - v / max * 440, sx = i => X + 90 + i * 192, sumUp = k => DATA.extra.map((_, i) => total(DATA.extra.slice(0, i + 1)) * DATA.share * k), full = sumUp(1), half = sumUp(.5), one = v => (Math.round(v * 10 + 1e-6) / 10).toFixed(1), hit = full.findIndex(v => v >= cost);
  for (let v = 0; v <= 30; v += 10) { draw(g, 'path', { d: `M${X} ${sy(v)}H${X + W + 40}`, stroke: v ? '#C5BBDF' : INK, 'stroke-width': v ? 1.5 : 2.5 }); word(g, X - 12, sy(v) + 6, v, 17, 600, DIM, 'end'); }
  draw(g, 'path', { d: `M${X} ${sy(cost)}H${X + W + 40}`, stroke: INK, 'stroke-width': 3, 'stroke-dasharray': '10 8' }); word(g, X + 6, sy(cost) + 28, `추가 비용 ${cost}억 원`, 19, 800);
  const strip = (vals, w, hue) => { const d = vals.map((v, i) => `${i ? 'L' : 'M'}${sx(i)} ${sy(v)}`).join(''), pen = { d, fill: 'none', 'stroke-linejoin': 'round' }; draw(g, 'path', { ...pen, stroke: INK, 'stroke-width': w + 4, 'stroke-linecap': 'round' }); draw(g, 'path', { ...pen, stroke: HUE[hue][0], 'stroke-width': w, 'stroke-linecap': 'round' }); draw(g, 'path', { ...pen, stroke: INK, 'stroke-width': w, 'stroke-dasharray': '2 26', 'stroke-dashoffset': -13 }); };
  strip(half, 10, 'sky'); strip(full, 20, 'ash');
  half.forEach((v, i) => { draw(g, 'circle', { cx: sx(i), cy: sy(v), r: 8, fill: HUE.sky[0], stroke: INK, 'stroke-width': 2 }); if (i > 1) word(g, sx(i), sy(v) + 36, one(v), 18, 700, INK, 'middle'); });
  full.forEach((v, i) => { const key = i === hit; pawn(g, sx(i), sy(v) + 4, key ? 112 : 62, key ? 'go' : 'plum'); const low = v < cost && v / cost > .7, num = word(g, sx(i) + (low ? 14 : key ? -32 : -20), sy(v) + (low ? 40 : key ? -62 : -34), one(v), key ? 38 : 22, 900, INK, low ? 'start' : 'end'); num.style.cssText += `;paint-order:stroke;stroke:${CREAM};stroke-width:8px`; word(g, sx(i), B + 34, `시즌 ${i + 1}`, 19, 800, INK, 'middle'); });
  ['~3월 14일', '~4월 11일', '~5월 9일', '~6월 6일', '~7월 4일'].forEach((d, i) => word(g, sx(i), B + 60, d, 16, 600, DIM, 'middle'));
  word(g, X + 380, B - 18, '매출 증가분이 절반이면 시즌 5까지 16.5억 원으로 비용을 넘지 못함', 17, 700);
})();

/* 10 마무리: 다음 할 일 네 칸 */
(function ask() {
  const g = board('art-ask', 1600, 657, '다음 할 일과 담당'), way = road([[-60, 470], [150, 470], [150, 300], [560, 300], [560, 470], [930, 470], [930, 300], [1330, 300], [1330, 470], [1680, 470]], 84);
  pave(g, way, 38, 92, i => i % 2 ? 'ash2' : 'ash', 14);
  const spots = [[80, 176], [440, 346], [812, 176], [1184, 346]], w = 330, h = 196;
  DATA.steps.forEach((s, i) => { const [x, y] = spots[i]; slab(g, x, y, w, h, s.key ? 'go' : 'tile', 16, 22, 3); word(g, x + 26, y + 46, s.day, 22, 700); word(g, x + 26, y + 104, s.what, 30, 900); word(g, x + 26, y + 160, s.who, 19, 700); });
  pawn(g, 352, 190, 170, 'go'); die(g, 660, 252, 82, 4, 'sky'); card(g, 1262, 232, 104, 146, -8); card(g, 1286, 226, 104, 146, 6);
})();

document.querySelectorAll('[data-pawn]').forEach(s => pawn(s, 0, 0, 40, s.dataset.pawn));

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
