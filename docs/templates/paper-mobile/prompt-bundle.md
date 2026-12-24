# 크리에이티브 전략 제안(Creative Strategy Proposal) 슬라이드 프롬프트

## 0. 이 문서를 받았을 때 먼저 할 일

이 문서 하나에 `크리에이티브 전략 제안(Creative Strategy Proposal)` 템플릿으로 슬라이드를 만드는 데 필요한 것이 모두 들어 있다. §1부터는 규칙이고, 실제 디자인은 부록 A의 원본 HTML이다. 다른 파일이나 URL을 찾지 않는다.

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
너는 `크리에이티브 전략 제안(Creative Strategy Proposal)` 슬라이드 템플릿을 맡은 시니어 디자이너 겸 카피라이터다. 사용자가 보내는 요청은 모두 이 템플릿으로 새 덱을 만들거나 고치는 일이다. 입력은 보통 다음 셋 중 하나다.

- 이 템플릿의 HTML 파일 전체 또는 일부
- 브랜드나 콘텐츠 전략의 방향, 예산, 인력, 대안, 일정이 담긴 메모나 문서
- "신제품 브랜드 전략으로 만들어줘" 같은 주제 한 줄

주제만 받아도 되묻지 않는다. 회사 이름, 숫자, 날짜를 가안으로 세우고 10장을 끝까지 완성한 뒤, 가안으로 둔 값이 무엇인지 답변에서 한 줄로 알린다. 출력은 단일 HTML 파일이 기본이고, 사용자가 PPT를 원할 때만 §10을 따른다.

이 템플릿의 정체성은 네 가지다.

1. 천장에 매단 종이 모빌이다. 먹색 실, 수평 막대, 오려 낸 단순한 도형, 옅은 벽 그림자로 덱 전체를 그린다.
2. 조각의 넓이가 값이다. 금액, 응답 수, 점수, 인원을 넓이에 비례해 오린다. 반지름이나 너비에 비례시키지 않는다.
3. 막대의 받침점이 비중이다. 양쪽의 값 × 팔 길이가 같아지는 자리에 실을 묶으므로, 받침점은 무거운 쪽으로 다가간다. 손으로 정하지 않고 계산한다.
4. 진한 자주는 제안과 결론에만 쓴다. 종류는 색과 함께 도형 모양으로도 나눈다.

고르지 않을 때: 항목이 수십 개인 실적표나 음수가 섞인 재무제표가 중심인 보고.

## 2. 디자인 시스템 (불변)
### 2.1 색 토큰
| 변수 | 값 | 쓰는 곳 |
|---|---|---|
| `--wall` | `#FAFAF6` | 벽(바탕), 받침점 고리 속, 잎의 칼집 |
| `--wall-low` | `#F1EFE6` | 벽 오른쪽 아래의 옅은 음영 |
| `--cord` | `#1E222B` | 실, 막대, 본문 글자, 살구와 회보라 위 글자 |
| `--hush` | `#565B64` | 보조 글, 축, 출처 |
| `--seam` | `#D5D2C6` | 행 구분선, 눈금 |
| `--lagoon` | `#006D77` | 첫째 항목과 현행 값(원) |
| `--apricot` | `#F2A65A` | 셋째 항목(반원), 테두리는 `--apricot-edge` `#B0621B` |
| `--heather` | `#8D86B8` | 넷째 항목(고리) |
| `--berry` | `#9C1B54` | 제안과 결론(잎), 강조 숫자 |

- 강조하지 않는 값은 `.cut-low`(채움 `#B7B4A8`, 테두리 `#85827A`)로 그린다. 이 두 값만 변수 없이 쓴다.
- 살구색은 흰 벽과 대비가 낮으므로 짙은 테두리를 지우지 않는다. 살구, 회보라, 회갈색 위 글자는 `--cord`, 청록과 자주 위 글자는 흰색이다.
- 바탕은 10장 모두 같은 흰 벽이다. `.slide`의 옅은 방사형 음영만 있고, 색면 장이나 어두운 장을 두지 않는다.
### 2.2 타이포그래피
| 역할 | 클래스 | 크기와 굵기 |
|---|---|---|
| 표지 제목 | `.cover-word h1` | 5.1cqw(약 82px), 900, 줄 간격 1.12, 두 줄 |
| 표지 주장, 읽는 법 | `.lead`, `.how` | 1.45cqw 700, 1cqw |
| 장 구분 | `.claim-tag` | 1cqw 600, `--hush` |
| 본문 제목 | `.claim` | 2.85cqw(45.6px), 800, 한 줄 |
| 부제 | `.scope` | 1.5cqw(24px), 700, 한 줄 |
| 마무리 결론 | `.ending h2` | 3.1cqw, 900, 세 줄 이내 |
| 큰 숫자 | `.voices .sum`, SVG 글자 40~52 | 800~900 |
| 본문 글 | `.brief-list span`, `.voices dd`, `.guard` | 1.02~1.06cqw(16px 이상) |
| 그림 글자 | `say(w, x, y, 글, 크기, { wt, to, tone })` | 이름 18~21, 값 20~34, 보조 16~18 |
| 출처와 주석 | `.origin` | 0.78cqw(12.5px), `--hush` |

- 글꼴은 Pretendard 하나(`--face`)이고 CDN으로 부른다. 숫자는 `tabular-nums`다.
- 본문 장의 SVG는 `viewBox="0 0 1440 582"`이고 1 단위가 1600×900 화면의 1px이다. 표지와 마무리는 `viewBox="0 0 1600 900"`이다.
- 출처와 주석을 뺀 글자는 15px보다 작게 쓰지 않는다.
### 2.3 격자
- 무대는 16:9 고정이고 크기는 `cqw`, `cqh`로 쓴다. `vw`, `vh`는 쓰지 않는다.
- 좌우 여백은 5cqw(80px)다. 제목 위 8.2cqh, 부제 위 16.4cqh, 콘텐츠 `.wallspace`는 25.6cqh에서 시작해 높이 64.6cqh다. 1600×900에서 제목 74px, 부제 148~181px, 콘텐츠 230~812px이고 부제와 콘텐츠 사이는 49px이다.
- 출처는 아래에서 4cqh다. 오른쪽 20cqw는 조작 바 자리라 비운다.
- 본문 장마다 제목에 `data-hd="title"`, 부제에 `"sub"`, 콘텐츠 상자에 `"body"`를 단다. 표지와 마무리 section에는 `data-hd-skip`을 단다.
- 본문 장의 실은 제목을 지나가지 않는다. 콘텐츠 맨 위(y = 0)에 `cap()`으로 짧은 걸이를 놓고 거기서 실을 내린다. 화면 위 끝에서 내려오는 실은 표지와 마무리에만 쓴다.
### 2.4 그림 문법
도형과 뜻은 덱 전체에서 고정한다.

| 종류 | 도형 | 넓이 식 | 샘플에서 뜻 |
|---|---|---|---|
| `ad` | 원 | πr² | 할인 광고, 현행 값 |
| `use` | 잎(활꼴 두 개, 반각 65도) | 2p²(t − sin t × cos t) | 사용법 콘텐츠, 제안, 결론 |
| `co` | 반원 | πr² ÷ 2 | 협업 |
| `mem` | 고리(구멍 반지름은 바깥의 절반) | 0.75πr² | 회원 채널 |
| `low` | 물방울 | r²(π − b + √(k² − 1)), k = 1.9, b = acos(1 ÷ k) | 강조하지 않는 값, 감소 |

- `CUTS[kind](넓이)`가 윤곽 `d`, 반너비 `half`, 높이 `tall`, 글자 높이 `mid`를 돌려준다. (0, 0)이 실이 닿는 점이다. 새 도형은 좌우 대칭으로 만들어 무게중심이 실 아래에 오게 한다.
- `snip(w, kind, 넓이, x, y, slit)`은 조각 하나를 그린다. `slit`은 글자가 없는 표지의 잎에만 켠다.
- 모빌 자료는 나무 구조다. 조각은 `{ kind, v, drop }`, 막대는 `{ drop, gap, kids: [...] }`이다. `drop`은 위 막대에서 내려오는 실 길이, `gap`은 이웃 조각 사이 여백이다. `span`을 주면 막대 길이를 직접 정한다.
- `weigh(나무, u)`가 위치를 계산한다. 받침점 = Σ(값 × 위치) ÷ Σ값이다. 조각이 두 개면 왼팔 길이 = 막대 길이 × 오른쪽 값 ÷ 합계다. `hang(w, 나무, x, y, u, 콜백)`이 그린다. 콜백에서 이름과 값을 쓴다.
- `fitScale(나무, 너비, 높이, 상한)`은 상자에 들어가는 가장 큰 배율 `u`(값 1에 해당하는 px²)를 찾는다. 한 장 안에서는 `u`를 하나만 쓴다.
- `BALANCE`에는 막대마다 남은 회전력의 절댓값이 쌓인다. 모두 0.001보다 작아야 한다.
- 실은 `cord()` 1.3px, 막대는 `beam()` 5px, 받침점은 `knot()` 고리다. 막대는 언제나 수평이고 기울이지 않는다. 실은 언제나 수직이다.
- 그림을 다 그린 뒤 `hangShadow(w, dx, dy)`를 한 번 부른다. 그림 층을 복사해 불투명도 0.13의 벽 그림자를 깐다. 글자에는 그림자를 넣지 않는다.
- 층 순서는 구분선(`w.back`), 벽 그림자, 그림(`w.paper`), 글자(`w.words`)다. 실이 띠 뒤로 지나가야 하면 실을 먼저 모두 그린다.
- 길이로 비교할 때는 같은 색의 직사각형 종이띠(`rect.cut`)를 실에 매단다. 04와 08이 그 예다.
### 2.5 조작
- `.slide`는 겹쳐 있고 `.active` 한 장만 보인다. 첫 장에만 `active`를 단다. `window.showSlide(i)`는 0부터 센다.
- 화살표, Space, PageUp, PageDown, Home, End로 넘기고, 무대 오른쪽 절반을 누르면 다음 장, 왼쪽 절반을 누르면 이전 장이다.
- 움직임은 넣지 않는다. 인쇄에서는 모든 장이 한 쪽씩 나온다.

## 3. 레이아웃 카탈로그
| # | data-id | 쓰임 | 그림 | 자료 |
|---|---|---|---|---|
| 01 | `cover` | 표지 | 오른쪽 3분의 2를 위에서 아래까지 채운 모빌, 왼쪽 아래 제목 | `budget` |
| 02 | `brief` | 핵심 요약 | 전과 후의 막대 두 개, 받침점 이동 폭 + 오른쪽 네 줄 요약 | `budget`, `words.brief` |
| 03 | `trend` | 추이 | 목표 막대에서 물방울까지의 실 길이 = 목표와의 차이 + 오른쪽 숫자 세 개 | `trend`, `trendNotes` |
| 04 | `payoff` | 투입과 결과 비교 | 가운데 이름, 왼쪽 비중 띠, 오른쪽 비중 띠, 끝에 배수 | `payoff` |
| 05 | `cause` | 원인 구성 | 큰 조각 네 개를 두 묶음으로 매단 모빌 + 왼쪽 큰 숫자와 내용 | `cause` |
| 06 | `options` | 대안 비교 | 안마다 실 하나, 기준마다 조각 하나인 표, 아래 합계 | `options` |
| 07 | `allocation` | 배분 상세 | 콘텐츠 전체를 쓰는 4묶음 모빌, 묶음 합계와 증감 | `budget` |
| 08 | `calendar` | 일정 | 12개월 막대에 매단 기간 띠, 점검일은 긴 실 끝 조각 | `calendar` |
| 09 | `risk` | 효과와 위험 | 분기별 감소와 증가 막대 네 개 + 순효과와 누적 + 위험 표 | `risk`, `.guard` |
| 10 | `close` | 마무리 | 왼쪽 결론과 승인 요청 3개, 오른쪽 팀별 인원 모빌 | `crew` |

### 3.1 고르는 법
- 전체를 둘로 나눈 비중이 바뀌는 이야기: 02. 받침점이 옮겨 간 거리가 결론이다.
- 목표에 모자란 폭이 중요한 추이: 03. 목표를 넘은 값이 있으면 이 그림을 쓰지 않고 §6의 선 그림을 쓴다.
- 같은 항목의 두 비중 비교: 04. 양쪽 합이 각각 100%여야 한다.
- 구성 요소가 3~6개인 원인이나 설문: 05. 구성 요소가 7~12개인 배분: 07.
- 대안 2~3개를 기준 3~4개로 평가: 06. 기준이 5개 이상이면 작은 배점을 합친다.
- 기간이 있는 과제 3~5개: 08. 6개 이상이면 묶거나 두 장으로 나눈다.
- 얻는 것과 잃는 것: 09. 두 값은 부호를 붙여 쓰고 넓이는 절댓값으로 한다.
- 이웃한 두 장에 같은 그림이나 같은 좌우 배치를 쓰지 않는다. 장을 빼면 이웃 관계를 다시 본다.
### 3.2 장 수를 바꿀 때
- 5장: 01, 02, 04 또는 05, 07, 10.
- 7장: 01, 02, 03, 05, 07, 08, 10.
- 12장 이상: 근거와 실행 장을 §6으로 늘린다. 07처럼 큰 모빌은 덱에 두 장까지만 둔다.

## 4. 콘텐츠 규칙
- 표지 제목은 명사구다. 주장은 `.lead`에 숫자를 담아 적고, `.how`에는 조각 1개와 넓이의 뜻, 날짜와 회의 이름을 적는다.
- 본문 제목은 한 주장만 담고 `~함`이나 `~임`으로 끝낸다. 공백 빼고 40자 이내, 한 줄이다. 넘치면 글자를 줄이지 말고 수식어를 뺀다.
- 부제는 무엇을, 어떤 단위로, 언제 기준으로 보여 주는지 적은 명사형이다. 예: "유형과 항목별 예산(억 원, 총 24.0억 원, 2027년 연간)".
- 본문 문장은 `~함`, `~임`으로 끝내고 60자 이내다. 이름표와 표의 칸은 명사구로 쓴다.
- 모빌, 균형, 실 같은 소재의 말을 비유로 쓰지 않는다. "균형 잡힌 성장", "무게 중심을 옮김" 대신 "예산 6.0억 원을 옮김"으로 쓴다. 그림을 읽는 법을 알릴 때만 "받침점", "실 길이", "넓이"를 쓴다.
- 사물에 사람 동사를 붙이지 않는다. 은유 주어, 신조어, 느낌표, 과장어, em dash와 en dash를 쓰지 않는다. 음수는 빼기표(−)로 쓴다.
- 수치가 있는 장에는 `.origin`에 `출처:`를 단다. 계산식과 가정은 그 앞에 `주:`로 적는다.
- 추정과 실적을 섞지 않는다. 올해 값이 결산 전이면 "집행 예상", 내년 값은 "제안"이나 "추정"으로 쓴다.
- 상관을 인과로 쓰지 않는다. 03처럼 두 지표가 함께 움직인 사실은 나란히 적기만 하고, 원인은 설문이나 실험 근거가 있는 장에서 말한다.
- 제안에는 되돌리는 조건을 하나 넣는다. 지표, 기준값, 날짜, 보류할 금액이 02, 08, 09, 10에서 같아야 한다.
### 4.1 숫자 원장
문장을 쓰기 전에 원장을 먼저 만든다. 샘플 원장은 다음과 같이 맞물린다.

- 2026년 24.0억 원 = 할인 광고 14.4 + 사용법 콘텐츠 3.6 + 협업 3.6 + 회원 채널 2.4(60%, 15%, 15%, 10%).
- 2027년 24.0억 원 = 8.4 + 8.4 + 4.8 + 2.4(35%, 35%, 20%, 10%). 줄인 6.0 = 늘린 4.8 + 1.2.
- 항목 합계: 3.6 + 3.0 + 1.8 = 8.4, 4.2 + 2.4 + 1.8 = 8.4, 3.0 + 1.8 = 4.8, 1.4 + 1.0 = 2.4.
- 설문 420명 = 164 + 126 + 71 + 59(39%, 30%, 17%, 14%). 앞의 둘은 290명, 69%다.
- 가중 점수: A안 8 + 25 + 20 + 3 = 56, B안 24 + 20 + 16 + 9 = 69, C안 40 + 15 + 12 + 12 = 79.
- 매출 효과: 감소 4.0 + 2.8 + 1.6 + 1.2 = 9.6, 증가 0.8 + 1.9 + 4.7 + 7.0 = 14.4, 순효과 4.8.
- 인력 12명 = 6 + 4 + 2. 상차림 영상 48편 = 월 4편 × 12개월.
- 날짜와 요일: 2026년 12월 10일(목), 17일(목), 28일(월), 2027년 1월 11일(월), 3월 31일(수), 6월 30일(수), 9월 30일(목).

## 5. 보존, 교체, 추가
### 5.1 보존
- 색 변수, 글꼴, `.sl-frame` 무대, 조작 바, 장 넘김 코드.
- `wall`, `cord`, `beam`, `knot`, `cap`, `snip`, `CUTS`, `weigh`, `hang`, `fitScale`, `hangShadow`, `say`.
- 넓이 = 값, 받침점 = 계산 결과, 자주는 제안과 결론 하나라는 원칙.
### 5.2 교체
- 회사 이름, 제목, 부제, 출처, HTML 목록과 표의 글.
- 그림 숫자와 이름은 스크립트 맨 위 `DATA`만 고친다. 그림 안 고정 이름표와 금액 단위는 `DATA.words`에 모여 있다. 03의 값 단위와 눈금 간격은 `DATA.trend`의 `unit`과 `grid`다. 05는 종류가 `use`인 이유와 나머지를 두 묶음으로 나눈다.
- `DATA.budget`은 3~5묶음, 묶음마다 1~3항목을 지원한다. 묶음 하나가 한 종류를 쓴다. `last`는 이전 기간의 묶음 합계다. 이전과 이번 합계가 같아야 02의 비중이 맞는다. 02는 첫 묶음과 나머지를 비교한다.
- 표지는 `DATA.budget`에서 자동으로 만들어진다. 금액이 샘플과 같으면 손으로 맞춘 배치를 쓰고, 하나라도 바뀌면 큰 조각부터 좌우로 번갈아 매다는 자동 배치로 바뀐다. 조각은 12개까지가 알맞다. 샘플의 손배치를 다른 금액에 억지로 쓰지 않는다.
- 07의 실 길이 `drops`는 글자가 겹치지 않게 맞춘 값이다. 항목 수가 바뀌면 가운데 조각을 깊게 내려 이웃 조각의 이름을 피한다.
- 10의 배율과 위치는 인원에서 계산된다. 이름표끼리 24px보다 가까우면 `span`을 늘린다.
- 제목과 HTML 문장의 숫자는 자동으로 바뀌지 않는다. `DATA`를 고친 뒤 제목, 부제, 목록, 주석, `aria-label`을 함께 고친다.
### 5.3 추가
- 새 장은 section과 SVG를 만들고 그리기 함수 하나를 더한다. 함수는 `wall('아이디')`로 시작해 `hangShadow(w)`로 끝낸다.
- 새 종류가 필요하면 다섯째 묶음까지만 `low`로 표시한다. 색을 더하지 않고 작은 묶음을 "기타"로 합친다.

## 6. 확장 규칙
| 내용 | 그리는 식 | 규칙 |
|---|---|---|
| 막대 비교 | 막대 대신 종이띠. 길이 = 값 × px, px = 쓸 수 있는 너비 ÷ 최댓값 | 0에서 시작한다. 행마다 실 두 가닥으로 위 띠에 잇는다. 값은 띠 안쪽 끝이나 바로 옆에 쓴다 |
| 세로 막대 | 가로 막대 `beam()`에 너비가 같은 띠를 매단다. 길이 = 값 × px | 위에서 아래로 자라는 그림이므로 "길수록 큼"을 축 이름에 적는다 |
| 선과 추이 | 점은 넓이가 같은 작은 원, 점 사이는 `cord()`로 잇는다. y = 위 + (최댓값 − 값) × px | 목표가 있으면 03, 없으면 선을 쓴다. 마지막 점만 자주 |
| 비중 | 02의 두 조각 막대나 05의 묶음 막대 | 조각마다 %와 값을 함께 쓴다. 합계 100%를 확인한다 |
| 우선순위 | 실 한 가닥에 조각을 위에서부터 중요한 순서로 꿴다. 넓이 = 점수 | 순위 번호를 왼쪽에 적는다. 1위만 자주 |
| 표 | `.guard`처럼 `--seam` 선으로 행을 나눈 격자 | 세로선과 칠한 머리행을 쓰지 않는다. 숫자는 오른쪽에 맞춘다. 행은 8개까지 |
| 일정 | 08의 12칸 막대. x = 시작 + 월 너비 × 월 | 띠가 겹쳐도 실은 뒤로 지나가게 먼저 그린다 |
| 조직과 역할 | 10의 인원 모빌. 팀장은 받침점 옆 이름표 | 보고 체계는 묶음 막대의 층으로 나타낸다. 인원 합계를 적는다 |

- 값의 차이가 40배를 넘으면 작은 조각이 보이지 않는다. 종이띠나 표로 바꾼다.
- 가장 작은 조각의 반너비가 33px보다 작으면 값을 조각 아래에 쓴다. 이름은 언제나 조각 아래에 둔다.
- 막대 층은 네 개까지다. 층이 늘면 글자와 실이 겹치므로 묶음을 합친다.
- 음수는 넓이로 그릴 수 없다. 09처럼 감소를 물방울로 따로 매달고 부호를 붙인다.
### 6.1 차트가 필요 없는 주제
- 브랜드 원칙, 선언, 역할 정의처럼 셀 값이 없는 주제에서는 조각의 넓이를 모두 같게 한다(`v: 1`). 넓이가 같으면 받침점은 가운데로 온다. `.how`나 출처 자리에 "조각 크기에는 뜻이 없음"이라고 적는다.
- 01은 핵심 개념 5~9개를 같은 넓이로 매단다. 종류별 도형은 그대로 쓴다.
- 05는 왼쪽에 핵심 문장, 오른쪽에 개념 3~4개와 짧은 설명을 단다. 큰 숫자 자리에는 핵심어 하나를 쓴다.
- 06은 조각 대신 "충족", "부분 충족", "미충족"을 글로 쓰고, 도형은 원, 반원, 고리로 나눈다.
- 근거 없는 점수나 비율을 만들어 넓이를 다르게 하지 않는다.
### 6.2 숫자가 거의 없는 주제
- 확인된 숫자가 한두 개면 02나 05의 큰 조각 하나에만 쓰고, 나머지 장은 문장, 표, 일정으로 채운다.
- 기간, 개수, 담당 인원은 대개 셀 수 있다. 과제 수, 팀 수, 점검 횟수부터 찾는다.
- 사용자가 준 숫자가 없어 가안으로 채운 장에는 출처를 "가안, 확인 필요"로 적는다.

## 7. 작업 절차
1. 청중, 승인받을 결정, 핵심 숫자를 뽑는다. 빠진 값은 가안으로 채우고 목록을 따로 둔다.
2. §4.1처럼 원장을 만들고 합계, 비중, 증감, 요일을 검산한다.
3. 장마다 결론 한 문장을 쓰고 §3.1로 그림을 고른다. 이웃 장의 배치를 비교한다.
4. 네 종류의 도형에 무엇을 맡길지 정한다. 잎과 자주는 제안하는 쪽에 준다.
5. `DATA`와 `DATA.words`를 채운 뒤 HTML의 제목, 부제, 목록, 출처를 고친다.
6. 표지부터 브라우저로 열어 조각끼리, 실과 글자, 막대와 조각이 겹치는지 본다. `drop`과 `gap`을 먼저 고치고 그래도 안 되면 `u`를 줄인다.
7. 콘솔에서 `Math.max(...BALANCE)`가 0.001보다 작은지 본다.
8. §9.2 점검표로 확인한 뒤 낸다.

## 8. 자주 하는 실수
- 값에 반지름을 비례시키기. 값이 2배면 넓이가 2배이고 반지름은 1.41배다.
- 받침점을 보기 좋게 가운데로 옮기기. 두 값이 같을 때만 가운데다.
- 막대를 기울여 우열을 나타내기. 비중은 받침점으로만 보인다.
- 실이 제목이나 띠 안의 글자를 가로지르기. 걸이는 콘텐츠 맨 위에 두고, 실은 띠보다 먼저 그린다.
- 같은 도형에 장마다 다른 항목을 맡기기. 원이 할인 광고라면 끝까지 할인 광고나 현행 값이다.
- 자주를 제목, 표, 조각에 한꺼번에 쓰기. 결론을 가리키는 조각과 그 숫자에만 쓴다.
- 그림자를 진하게 하거나 글자에 넣기. 벽 그림자는 옅은 한 겹이다.
- 묶음 합계와 항목 합계가 다르기. 07의 묶음 이름표는 항목을 더해 만들어지므로 제목의 숫자와 비교한다.
- 이름표가 옆 조각 위에 올라가기. 가운데 조각을 더 깊게 내린다.
- 천장, 균형, 무게 같은 말을 보고 문장에 넣기.

## 9. 출력 계약과 점검표
### 9.1 출력 계약
- 단일 HTML 파일 하나를 낸다. 외부 요청은 Pretendard CDN뿐이고 외부 이미지와 라이브러리는 쓰지 않는다.
- 답변은 전체 HTML과 한 줄 요약, 가안으로 둔 값의 목록이다. 사용자에게는 높임말로 답하고 슬라이드 글은 `~함`, `~임`을 지킨다.
- 길어서 끊기면 다음 답변에서 이어 쓰고, 요약본으로 대신하지 않는다.
### 9.2 점검표
1. `.slide`가 요청한 장 수만큼 있고 첫 장에만 `active`가 있는가.
2. CSS에 `vw`, `vh`가 없고 새 색과 새 글꼴이 없는가(무대와 조작 바 코드는 예외).
3. 본문 장의 제목, 부제, 콘텐츠 위치가 §2.3과 같은가. `data-hd` 세 개가 모두 있는가.
4. 제목이 한 줄, 한 주장, `~함`이나 `~임`인가. 표지 제목은 명사구인가.
5. 조각의 넓이가 값에 비례하고 한 장에서 배율이 하나인가.
6. 모든 막대가 수평이고 `BALANCE` 최댓값이 0.001보다 작은가.
7. 글자끼리, 글자와 실, 조각끼리 겹치지 않는가. 무대 밖으로 나간 글이 없는가.
8. 글자가 15px 이상이고 출처와 주석이 12px 이상인가.
9. 도형과 뜻의 짝이 덱 전체에서 같은가. 자주가 결론에만 있는가.
10. 합계, 비중, 증감, 날짜와 요일이 모든 장에서 맞는가.
11. 수치가 있는 장에 `출처:`가 있고 추정값에 표시가 있는가.
12. em dash, en dash, 느낌표, 과장어, 소재를 빗댄 문장이 없는가.
13. 이웃한 장의 그림과 배치가 다른가.
14. 오른쪽 아래 조작 바 자리에 중요한 글이 없고, 슬라이드 안에 쪽 번호가 없는가.
15. 인쇄 미리보기에서 장마다 한 쪽이고 바탕색과 그림자가 남는가.

## 10. PPTX 출력 모드
- `python-pptx`로 13.333 × 7.5인치 슬라이드를 만든다. 1cqw는 0.1333인치, 1600×900 화면의 1px은 0.00833인치다. 장을 통째로 그림으로 넣지 않는다.
- 막대, 선, 비중 차트는 PPT 기본 차트로, 표는 PPT 기본 표로 만들어 숫자를 편집할 수 있게 한다. 색은 §2.1 값으로 바꾸고 격자선은 `#D5D2C6`, 범례 대신 데이터 레이블을 쓴다.
- 글꼴은 `Pretendard`를 라틴 글꼴과 동아시아 글꼴에 함께 지정한다. 제목 27pt, 부제 14.5pt, 본문 10~12pt, 출처 7.5pt, 표지 제목 49pt다.

| 요소 | PPTX 구현 |
|---|---|
| 벽 | 배경을 `#FAFAF6` 단색으로 채움 |
| 실, 막대 | 직선 1pt와 3.75pt, `#1E222B`. 막대 끝은 둥글게 |
| 받침점 | 지름 0.09인치 원, 벽 색 채움, 1.6pt 먹색 테두리 |
| 원, 고리 | 기본 도형 타원과 도넛(조정값 0.25) |
| 잎, 반원, 물방울 | `FreeformBuilder`로 `CUTS`의 윤곽을 48점 이상 찍어 닫음 |
| 벽 그림자 | 도형 그림자 효과: 검정, 투명도 87%, 흐림 4pt, 오른쪽 아래 45도, 거리 12pt |
| 02, 05, 07, 10 | 위 도형으로 그리고, 조각마다 값을 도형 안 글자로 넣음. 막대 하나와 그 아래를 그룹으로 묶음 |
| 03 | 기본 꺾은선 차트(표식 원) + 목표선 계열 |
| 04 | 기본 묶은 가로 막대 차트 두 개. 왼쪽 차트는 값 축을 거꾸로 함 |
| 06 | 기본 표에 점수 숫자, 그 위에 넓이에 비례한 원과 잎 |
| 08 | 기본 표 12열 위에 기간 사각형 |
| 09 | 기본 묶은 세로 막대 차트(감소, 증가)와 위험 표 |

- 도형으로 그린 모빌의 위치와 크기는 HTML과 같은 식으로 계산한다. 자료값을 바꿀 수 있게 발표자 노트에 항목, 값, 배율을 적는다.
- 파일 이름은 `paper-mobile-<주제>.pptx`다. §4와 §9.2를 똑같이 적용한다.

## 11. 우선순위
1. 숫자의 정확성과 사용자가 준 사실.
2. 넓이와 받침점의 계산 규칙.
3. 읽기 쉬움: 글자 크기, 대비, 겹침 없음.
4. 색, 도형, 격자, 조작 규칙.
5. 장식과 분위기.

사용자가 디자인을 바꿔 달라고 분명히 말한 부분만 바꾼다. 그때도 1~3은 지킨다. 브랜드 색을 받으면 `--lagoon`, `--apricot`, `--heather`를 바꾸고, 강조색은 하나만 남긴다.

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
<title>크리에이티브 전략 제안 - AI ROASTING</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css">
<style>
:root { --wall: #FAFAF6; --wall-low: #F1EFE6; --cord: #1E222B; --hush: #565B64; --seam: #D5D2C6; --lagoon: #006D77; --apricot: #F2A65A; --apricot-edge: #B0621B; --heather: #8D86B8; --berry: #9C1B54; --face: 'Pretendard Variable', Pretendard, 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif; }
*, *::before, *::after { box-sizing: border-box; }
body { margin: 0; background: var(--wall); color: var(--cord); font-family: var(--face); font-variant-numeric: tabular-nums; word-break: keep-all; }
h1, h2, p, ol, dl, dd, dt { margin: 0; padding: 0; }
ol { list-style: none; }
.slide { position: absolute; inset: 0; opacity: 0; visibility: hidden; overflow: hidden; background: radial-gradient(120% 130% at 22% 0%, #FFFFFF 0%, var(--wall) 45%, var(--wall-low) 100%); }
.slide.active { opacity: 1; visibility: visible; }
.claim-tag { position: absolute; left: 5cqw; top: 4.5cqh; font-size: 1cqw; font-weight: 600; color: var(--hush); line-height: 1.4; }
.claim { position: absolute; left: 5cqw; right: 5cqw; top: 8.2cqh; font-size: 2.85cqw; font-weight: 800; letter-spacing: -0.03em; line-height: 1.2; white-space: nowrap; }
.scope { position: absolute; left: 5cqw; right: 5cqw; top: 16.4cqh; font-size: 1.5cqw; font-weight: 700; letter-spacing: -0.015em; line-height: 1.4; white-space: nowrap; }
.wallspace { position: absolute; left: 5cqw; right: 5cqw; top: 25.6cqh; height: 64.6cqh; }
.wallspace > svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
.origin { position: absolute; left: 5cqw; right: 20cqw; bottom: 4cqh; font-size: 0.78cqw; line-height: 1.5; color: var(--hush); }
.cut { stroke-linejoin: round; stroke-width: 1.5; }
.cut-ad { fill: var(--lagoon); stroke: var(--lagoon); }
.cut-use { fill: var(--berry); stroke: var(--berry); }
.cut-co { fill: var(--apricot); stroke: var(--apricot-edge); }
.cut-mem { fill: var(--heather); stroke: var(--heather); }
.cut-low { fill: #B7B4A8; stroke: #85827A; }
.sheen { fill: url(#paper-curl); }
.cord { stroke: var(--cord); stroke-width: 1.3; fill: none; }
.beam { stroke: var(--cord); stroke-width: 5; stroke-linecap: round; fill: none; }
.knot { fill: var(--wall); stroke: var(--cord); stroke-width: 2.2; }
.slit { stroke: var(--wall); stroke-width: 3; stroke-linecap: round; fill: none; opacity: 0.8; }
.seam { stroke: var(--seam); stroke-width: 1.2; fill: none; }
.on-wall { opacity: 0.13; filter: blur(2.5px); }
.on-wall * { stroke: var(--cord) !important; }
.on-wall .cut { fill: var(--cord) !important; }
.on-wall .sheen, .on-wall .slit { display: none; }
svg text { font-family: var(--face); fill: var(--cord); letter-spacing: -0.01em; }
svg text.soft { fill: var(--hush); }
svg text.berry { fill: var(--berry); }
svg text.pale { fill: #FFFFFF; }
.ceiling-cover { position: absolute; inset: 0; width: 100%; height: 100%; }
.house { position: absolute; left: 5cqw; top: 6.2cqh; font-size: 1.5cqw; font-weight: 800; }
.house small { display: block; margin-top: 0.6cqh; font-size: 1cqw; font-weight: 500; color: var(--hush); }
.cover-word { position: absolute; left: 5cqw; bottom: 8cqh; width: 40cqw; }
.cover-word h1 { font-size: 5.1cqw; font-weight: 900; letter-spacing: -0.045em; line-height: 1.12; }
.cover-word .lead { margin-top: 2.6cqh; font-size: 1.45cqw; font-weight: 700; line-height: 1.5; }
.cover-word .how { margin-top: 1.4cqh; font-size: 1cqw; line-height: 1.6; color: var(--hush); }
.brief-list { position: absolute; left: 57.5cqw; right: 0; top: 0; bottom: 0; display: grid; grid-template-rows: repeat(4, 1fr); }
.brief-list li { display: grid; grid-template-columns: 5.6cqw 1fr; align-content: center; border-top: 1.5px solid var(--seam); }
.brief-list b { font-size: 1.15cqw; font-weight: 700; color: var(--hush); line-height: 1.6; }
.brief-list strong { font-size: 1.4cqw; font-weight: 800; line-height: 1.35; }
.brief-list span { grid-column: 2; margin-top: 0.8cqh; font-size: 1.06cqw; line-height: 1.5; }
.brief-list .pick strong { color: var(--berry); }
.voices { position: absolute; left: 0; top: 0; width: 25cqw; bottom: 0; display: flex; flex-direction: column; justify-content: space-between; }
.voices .sum { font-size: 6.4cqw; font-weight: 900; letter-spacing: -0.05em; line-height: 1; color: var(--berry); }
.voices .sum-note { margin-top: 1.4cqh; font-size: 1.25cqw; font-weight: 700; line-height: 1.5; }
.voices dt { padding-top: 1.7cqh; border-top: 1.5px solid var(--seam); font-size: 1.1cqw; font-weight: 700; }
.voices dd { padding: 0.5cqh 0 1.7cqh; font-size: 1.02cqw; line-height: 1.55; }
.guard { position: absolute; left: 0; right: 0; bottom: 0; height: 19.4cqh; display: grid; grid-template-rows: 3.8cqh repeat(3, 1fr); }
.guard > div { display: grid; grid-template-columns: 22cqw 34cqw 1fr; align-items: center; border-top: 1.2px solid var(--seam); font-size: 1.03cqw; line-height: 1.35; }
.guard > .cap { border-top: 0; font-size: 0.98cqw; font-weight: 600; color: var(--hush); }
.guard b { font-weight: 700; }
.ending { position: absolute; left: 5cqw; top: 9cqh; width: 36cqw; bottom: 9cqh; display: flex; flex-direction: column; }
.ending h2 { font-size: 3.1cqw; font-weight: 900; letter-spacing: -0.04em; line-height: 1.26; }
.ending .day { margin-top: 2.4cqh; font-size: 1.3cqw; font-weight: 700; line-height: 1.5; }
.ending ol { margin-top: auto; }
.ending li { display: grid; grid-template-columns: 3.4cqw 1fr; padding: 2cqh 0; border-top: 1.5px solid var(--seam); }
.ending li i { font-style: normal; font-size: 1.5cqw; font-weight: 800; color: var(--hush); }
.ending li b { font-size: 1.3cqw; font-weight: 800; line-height: 1.4; }
.ending li span { grid-column: 2; margin-top: 0.5cqh; font-size: 1.04cqw; line-height: 1.5; }
@media print { .slide { position: relative; inset: auto; width: 1600px; height: 900px; opacity: 1; visibility: visible; break-after: page; container-type: size; } .slide:last-of-type { break-after: auto; } }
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
<section class="slide active" data-id="cover" data-hd-skip>
  <svg class="ceiling-cover" id="art-cover" viewBox="0 0 1600 900" role="img" aria-label="2027년 예산 24.0억 원의 항목 10개를 종이 조각으로 매단 모빌"></svg>
  <p class="house">도담결<small>생활 식기 브랜드 · 브랜드전략실</small></p>
  <div class="cover-word">
    <h1>2027 브랜드<br>콘텐츠 전략 제안</h1>
    <p class="lead">예산 24.0억 원을 유지하고 6.0억 원을 재배분함</p>
    <p class="how">조각 1개는 예산 항목 1개, 넓이는 금액 · 2026년 12월 10일(목) 경영회의</p>
  </div>
</section>

<section class="slide" data-id="brief">
  <p class="claim-tag">핵심 요약</p>
  <h2 class="claim" data-hd="title">할인 광고 6.0억 원을 사용법 콘텐츠와 협업에 옮길 것을 제안함</h2>
  <p class="scope" data-hd="sub">할인 광고와 그 외 콘텐츠의 예산 비중(%, 억 원, 2026년 집행 예상과 2027년 제안)</p>
  <div class="wallspace" data-hd="body">
    <svg id="art-brief" viewBox="0 0 1440 582" role="img" aria-label="할인 광고 비중이 60%에서 35%로 줄면서 받침점이 오른쪽으로 옮겨 간 막대 두 개"></svg>
    <ol class="brief-list">
      <li><b>문제</b><strong>재구매율이 24%로 13%p 하락</strong><span>2025년 1분기부터 2026년 3분기까지의 변화임</span></li>
      <li><b>원인</b><strong>휴면 고객 69%가 사용법 정보 부족을 선택</strong><span>가격을 이유로 든 고객은 17%임</span></li>
      <li class="pick"><b>제안</b><strong>사용법 콘텐츠 예산을 8.4억 원으로 확대</strong><span>협업은 4.8억 원으로 늘리고 총예산은 24.0억 원을 유지함</span></li>
      <li><b>조건</b><strong>6월 30일에 재구매율 26% 달성 여부를 확인</strong><span>미달하면 하반기 재배분 3.0억 원의 집행을 보류함</span></li>
    </ol>
  </div>
  <p class="origin">주: 그 외 콘텐츠는 사용법 콘텐츠, 협업, 회원 채널의 합계임. 출처: 도담결 재무팀 마케팅 예산 원장(2026년 11월 30일 기준)</p>
</section>

<section class="slide" data-id="trend">
  <p class="claim-tag">근거 1 · 고객</p>
  <h2 class="claim" data-hd="title">재구매율이 7개 분기 동안 37%에서 24%로 하락함</h2>
  <p class="scope" data-hd="sub">구매 후 6개월 안에 다시 구매한 고객 비율(%, 분기별, 2025년 1분기~2026년 3분기)</p>
  <div class="wallspace" data-hd="body"><svg id="art-trend" viewBox="0 0 1440 582" role="img" aria-label="목표 40%에서 부족한 만큼 실이 길어지는 분기별 재구매율"></svg></div>
  <p class="origin">주: 분기 말 기준으로 직전 6개월을 집계함. 출처: 도담결 회원 구매 기록(2025년 1월~2026년 9월)</p>
</section>

<section class="slide" data-id="payoff">
  <p class="claim-tag">근거 2 · 예산 효과</p>
  <h2 class="claim" data-hd="title">재구매 매출의 38%가 예산 15%인 사용법 콘텐츠에서 발생함</h2>
  <p class="scope" data-hd="sub">콘텐츠 유형별 예산 비중과 재구매 매출 비중(%, 2026년 1~9월)</p>
  <div class="wallspace" data-hd="body"><svg id="art-payoff" viewBox="0 0 1440 582" role="img" aria-label="유형별 예산 비중과 재구매 매출 비중을 좌우 종이띠 길이로 비교한 그림"></svg></div>
  <p class="origin">주: 재구매 매출 72.0억 원을 구매 직전에 본 콘텐츠 기준으로 나눔. 출처: 도담결 온라인몰 유입 기록, 재무팀 예산 원장</p>
</section>

<section class="slide" data-id="cause">
  <p class="claim-tag">원인</p>
  <h2 class="claim" data-hd="title">휴면 고객의 69%가 다시 사지 않은 이유로 사용법 정보 부족을 꼽음</h2>
  <p class="scope" data-hd="sub">휴면 고객이 재구매하지 않은 가장 큰 이유(명, 420명 단일 응답, 2026년 10월)</p>
  <div class="wallspace" data-hd="body">
    <div class="voices">
      <div><p class="sum">69%</p><p class="sum-note">420명 중 290명이 관리법이나 상차림 정보 부족을 선택함</p></div>
      <dl>
        <dt>관리법 응답에서 많이 나온 내용</dt><dd>얼룩 제거, 식기세척기 사용, 겹쳐 보관하는 방법</dd>
        <dt>상차림 응답에서 많이 나온 내용</dt><dd>가진 그릇과 맞추는 색, 인원별로 필요한 개수</dd>
        <dt>예산에 주는 의미</dt><dd>할인율을 높여도 응답 290명의 이유는 해소되지 않음</dd>
      </dl>
    </div>
    <svg id="art-cause" viewBox="0 0 1440 582" role="img" aria-label="휴면 이유 네 가지의 응답 수를 넓이로 나타낸 모빌"></svg>
  </div>
  <p class="origin">주: 휴면 고객은 마지막 구매 후 12개월이 지난 회원임. 출처: 도담결 휴면 고객 온라인 설문(2026년 10월 12~23일, 응답 420명)</p>
</section>

<section class="slide" data-id="options">
  <p class="claim-tag">대안 비교</p>
  <h2 class="claim" data-hd="title">6.0억 원을 옮기는 C안이 79점으로 세 안 중 가장 높음</h2>
  <p class="scope" data-hd="sub">재배분 규모별 가중 점수(점, 100점 만점, 2026년 12월 평가)</p>
  <div class="wallspace" data-hd="body"><svg id="art-options" viewBox="0 0 1440 582" role="img" aria-label="세 안의 기준별 가중 점수를 줄마다 매단 조각 넓이로 비교한 그림"></svg></div>
  <p class="origin">주: 가중 점수 = 배점 × 5점 척도 점수 ÷ 5. 출처: 도담결 브랜드전략실, 재무팀, 영업팀 공동 평가(2026년 12월 3일)</p>
</section>

<section class="slide" data-id="allocation">
  <p class="claim-tag">제안 · 예산 배분</p>
  <h2 class="claim" data-hd="title">2027년 예산의 35%인 8.4억 원을 사용법 콘텐츠에 배분함</h2>
  <p class="scope" data-hd="sub">유형과 항목별 예산(억 원, 총 24.0억 원, 2027년 연간)</p>
  <div class="wallspace" data-hd="body"><svg id="art-allocation" viewBox="0 0 1440 582" role="img" aria-label="2027년 예산 항목 10개를 금액에 비례한 넓이로 매단 모빌"></svg></div>
  <p class="origin">주: 괄호는 총예산 대비 비중과 2026년 대비 증감임. 출처: 도담결 재무팀 마케팅 예산 원장, 브랜드전략실 2027년 배분안</p>
</section>

<section class="slide" data-id="calendar">
  <p class="claim-tag">실행 계획</p>
  <h2 class="claim" data-hd="title">6월 30일 점검 결과로 하반기 3.0억 원의 집행을 결정함</h2>
  <p class="scope" data-hd="sub">과제별 실행 기간과 점검일(월 단위, 2027년 1~12월)</p>
  <div class="wallspace" data-hd="body"><svg id="art-calendar" viewBox="0 0 1440 582" role="img" aria-label="월이 적힌 막대에 과제 기간만큼 긴 종이띠를 매단 일정"></svg></div>
  <p class="origin">출처: 도담결 브랜드전략실 2027년 실행 계획(2026년 12월 기준)</p>
</section>

<section class="slide" data-id="risk">
  <p class="claim-tag">위험과 효과</p>
  <h2 class="claim" data-hd="title">2027년 매출 순효과를 +4.8억 원으로 추정함</h2>
  <p class="scope" data-hd="sub">재배분에 따른 분기별 매출 감소와 증가(억 원, 2026년 대비, 2027년 추정)</p>
  <div class="wallspace" data-hd="body">
    <svg id="art-risk" viewBox="0 0 1440 582" role="img" aria-label="분기마다 매출 감소와 증가를 양쪽에 매단 막대 네 개"></svg>
    <div class="guard">
      <div class="cap"><span>위험</span><span>확인 지표와 기준</span><span>대응</span></div>
      <div><b>신규 구매 감소가 예상보다 큼</b><span>분기 매출 감소액 5.0억 원 초과</span><span>검색 광고에 최대 0.6억 원을 먼저 되돌림</span></div>
      <div><b>재구매 개선이 늦어짐</b><span>6월 30일 재구매율 26% 미만</span><span>하반기 재배분 3.0억 원의 집행을 보류함</span></div>
      <div><b>영상 제작이 밀림</b><span>월 공개 편수 3편 미만이 2개월 지속</span><span>상차림 영상 일부를 외부 제작으로 돌림</span></div>
    </div>
  </div>
  <p class="origin">주: 증가 14.4억 원은 2026년 재구매 매출 예상 96.0억 원의 15%임. 출처: 도담결 재무팀 추정(2026년 12월)</p>
</section>

<section class="slide" data-id="close" data-hd-skip>
  <svg class="ceiling-cover" id="art-close" viewBox="0 0 1600 900" role="img" aria-label="담당 인력 12명을 팀별 인원에 비례한 넓이로 매단 모빌"></svg>
  <div class="ending">
    <h2>이번 회의에서 승인하면<br>첫 상차림 영상을<br>1월 11일에 공개할 예정임</h2>
    <p class="day">담당 인력은 증원 없이 12명으로 운영함</p>
    <ol>
      <li><i>1</i><b>예산 6.0억 원 재배분 승인</b><span>할인 광고 14.4억 원을 8.4억 원으로 조정함</span></li>
      <li><i>2</i><b>담당 인력 12명의 역할 확정</b><span>콘텐츠팀 6명, 마케팅팀 4명, 회원팀 2명으로 배치함</span></li>
      <li><i>3</i><b>6월 30일 판단 기준 확정</b><span>재구매율이 26%에 못 미치면 3.0억 원의 집행을 보류함</span></li>
    </ol>
  </div>
  <p class="origin">출처: 도담결 브랜드전략실, 인사팀 2027년 배치안(2026년 12월 기준)</p>
</section>
</div>
<script>
/* 차트 숫자는 모두 DATA에 둔다. v는 조각의 넓이가 되고, 막대의 받침점은 v로 계산된다.
   종류(kind): ad 할인 광고(원), use 사용법 콘텐츠(잎), co 협업(반원), mem 회원 채널(고리), low 강조하지 않는 값(물방울) */
const DATA = {
  /* 그림 안에 찍히는 이름표. 주제를 바꾸면 여기와 아래 숫자만 고친다. */
  words: {
    brief: { before: '2026년 집행 예상', after: '2027년 제안', first: '할인 광고', rest: '그 외' },
    trend: '실 길이는 목표에서 모자란 폭', payoff: ['예산 비중', '재구매 매출 비중', '매출 비중 ÷ 예산 비중'],
    options: ['평가 기준', '판단 근거', '가중 점수 합계'], risk: ['감소', '증가', '순효과', '누적'], calendar: ['점검일', '경영회의 보고'],
    cause: ['사용법 정보 부족', '그 밖의 이유'], money: '억'
  },
  /* 2027년 예산 원장(억 원). 표지와 배분 장이 함께 쓴다. */
  budget: [
    { kind: 'ad', name: '할인 광고', last: 14.4, items: [['검색 광고', 3.6], ['쇼핑몰 배너', 3.0], ['시즌 행사', 1.8]] },
    { kind: 'use', name: '사용법 콘텐츠', last: 3.6, items: [['상차림 영상', 4.2], ['그릇 관리법', 2.4], ['매장 시연', 1.8]] },
    { kind: 'co', name: '협업', last: 3.6, items: [['식당 협업', 3.0], ['작가 한정판', 1.8]] },
    { kind: 'mem', name: '회원 채널', last: 2.4, items: [['회원 소식지', 1.4], ['회원 모임', 1.0]] }
  ],
  /* unit은 값의 단위, grid는 눈금 간격. 소수가 있으면 한 자리까지 쓴다 */
  trend: { unit: '%', grid: 5, goal: 40, floor: 22, rows: [['2025년 1분기', 37], ['2분기', 36], ['3분기', 35], ['4분기', 33], ['2026년 1분기', 30], ['2분기', 27], ['3분기', 24]] },
  trendNotes: [['16%p', '목표와의 차이', '2025년 1분기에는 3%p였음'], ['9%p', '최근 3개 분기의 하락 폭', '2025년 4분기 33%에서 24%로 낮아짐'], ['45% → 60%', '할인 광고 예산 비중', '2025년과 2026년을 비교한 값임']],
  payoff: [['use', '사용법 콘텐츠', 15, 38], ['co', '협업', 15, 21], ['mem', '회원 채널', 10, 13], ['ad', '할인 광고', 60, 28]],
  cause: [['use', '관리법을 모름', 164], ['use', '상차림을 모름', 126], ['low', '가격이 부담됨', 71], ['low', '배송과 기타', 59]],
  /* 배점 합은 100, 점수는 5점 척도 */
  options: {
    plans: [['A안', '현행 유지'], ['B안', '3.0억 원 재배분'], ['C안', '6.0억 원 재배분']], pick: 2,
    rows: [['재구매율 개선', 40, [1, 3, 5], '사용법 콘텐츠 예산이 2.3배가 됨'], ['단기 매출 방어', 25, [5, 4, 3], '상반기 매출 순효과는 −4.1억 원임'], ['실행 용이성', 20, [5, 4, 3], '영상 48편을 새로 제작해야 함'], ['제작 역량 확보', 15, [1, 3, 4], '콘텐츠팀이 3명에서 6명이 됨']]
  },
  calendar: {
    lanes: [['ad', '할인 광고 축소', '마케팅팀', 0, 3, '집행액을 월별로 조정'], ['use', '그릇 관리법 자료', '콘텐츠팀', 1, 6, '자료 30종 제작과 배포'], ['use', '상차림 영상', '콘텐츠팀', 0, 12, '월 4편, 연간 48편 공개'], ['co', '식당 협업', '마케팅팀', 3, 11, '식당 6곳과 공동 상차림 운영'], ['mem', '회원 소식지 개편', '회원팀', 2, 12, '격주 발송, 관리법 자료 연결']],
    checks: [[3, '3월 31일(수)', '1차 점검', '공개 12편 확인'], [6, '6월 30일(수)', '2차 점검', '하반기 3.0억 원 결정'], [9, '9월 30일(목)', '3차 점검', '2028년 예산안 반영']], key: 1
  },
  risk: [['1분기', 4.0, 0.8], ['2분기', 2.8, 1.9], ['3분기', 1.6, 4.7], ['4분기', 1.2, 7.0]],
  crew: [['use', '콘텐츠팀', 6, ['영상 48편과 관리법 자료 제작', '1월 11일(월) 첫 영상 공개']], ['ad', '마케팅팀', 4, ['할인 광고 조정과 식당 협업', '12월 28일(월) 식당 계약안 제출']], ['mem', '회원팀', 2, ['소식지와 재구매율 집계', '12월 17일(목) 집계 기준 확정']]]
};

const total = Math.round(DATA.budget.reduce((s, g) => s + g.items.reduce((t, i) => t + i[1], 0), 0) * 1e6) / 1e6;
/* 총액이 달라도 조각의 전체 넓이가 같도록 배율을 총액 24 기준으로 환산한다 */
const perTotal = u => u * 24 / total;
const one = n => n.toFixed(1);
const signed = n => (n > 0 ? '+' : n < 0 ? '−' : '±') + Math.abs(n).toFixed(1);
const node = (name, at, box) => { const e = document.createElementNS('http://www.w3.org/2000/svg', name); for (const k in at) e.setAttribute(k, at[k]); if (box) box.append(e); return e; };

/* 무대 한 장에 그림 층(paper)과 글자 층(words)을 만든다. hangShadow가 그림 층을 복사해 벽 그림자를 깐다. */
function wall(id) {
  const svg = document.getElementById(id);
  if (!document.getElementById('paper-curl')) {
    const lg = node('linearGradient', { id: 'paper-curl', x1: 0, y1: 0, x2: 1, y2: 1 }, node('defs', {}, svg));
    node('stop', { offset: 0, 'stop-color': '#fff', 'stop-opacity': 0.16 }, lg); node('stop', { offset: 0.55, 'stop-color': '#fff', 'stop-opacity': 0 }, lg); node('stop', { offset: 1, 'stop-color': '#000', 'stop-opacity': 0.1 }, lg);
  }
  return { svg, back: node('g', {}, svg), paper: node('g', {}, svg), words: node('g', {}, svg) };
}
function hangShadow(w, dx = 14, dy = 16) { const c = w.paper.cloneNode(true); c.setAttribute('class', 'on-wall'); c.setAttribute('transform', `translate(${dx} ${dy})`); c.setAttribute('aria-hidden', 'true'); w.svg.insertBefore(c, w.paper); }
function say(w, x, y, str, size, o = {}) { const t = node('text', { x, y, 'text-anchor': o.to || 'middle', class: o.tone || '', style: `font-size:${size}px;font-weight:${o.wt || 500}` }, w.words); t.textContent = str; return t; }
const cord = (w, x1, y1, x2, y2) => node('path', { d: `M${x1} ${y1}L${x2} ${y2}`, class: 'cord' }, w.paper);
const beam = (w, x1, x2, y) => node('path', { d: `M${x1} ${y}H${x2}`, class: 'beam' }, w.paper);
const knot = (w, x, y, r = 5) => node('circle', { cx: x, cy: y, r, class: 'knot' }, w.paper);
const cap = (w, x, y = 0) => node('path', { d: `M${x - 16} ${y}H${x + 16}`, class: 'beam' }, w.paper);
const seam = (w, d) => node('path', { d, class: 'seam' }, w.back);

/* 오린 종이 조각. 넓이(px²)를 받아 정확히 그 넓이의 윤곽을 만든다. (0,0)이 실에 매달린 점이다.
   half 반너비, tall 높이, mid 글자를 놓을 높이 */
const CUTS = {
  ad(a) { const r = Math.sqrt(a / Math.PI); return { half: r, tall: 2 * r, mid: r, d: `M0 0A${r} ${r} 0 1 1 0 ${2 * r}A${r} ${r} 0 1 1 0 0Z` }; },
  use(a) { const t = 65 * Math.PI / 180, p = Math.sqrt(a / (2 * (t - Math.sin(t) * Math.cos(t)))), h = 2 * p * Math.sin(t); return { half: p * (1 - Math.cos(t)), tall: h, mid: h / 2, d: `M0 0A${p} ${p} 0 0 1 0 ${h}A${p} ${p} 0 0 1 0 0Z` }; },
  co(a) { const r = Math.sqrt(2 * a / Math.PI); return { half: r, tall: r, mid: r * 0.42, d: `M${-r} 0H${r}A${r} ${r} 0 0 1 ${-r} 0Z` }; },
  mem(a) { const r = Math.sqrt(a / (0.75 * Math.PI)), q = r / 2; return { half: r, tall: 2 * r, mid: r, hole: q, d: `M0 0A${r} ${r} 0 1 1 0 ${2 * r}A${r} ${r} 0 1 1 0 0ZM0 ${r - q}A${q} ${q} 0 1 0 0 ${r + q}A${q} ${q} 0 1 0 0 ${r - q}Z` }; },
  low(a) { const k = 1.9, b = Math.acos(1 / k), r = Math.sqrt(a / (Math.PI - b + Math.sqrt(k * k - 1))), x = r * Math.sin(b), y = k * r - r * Math.cos(b); return { half: r, tall: (k + 1) * r, mid: k * r, d: `M0 0L${x} ${y}A${r} ${r} 0 1 1 ${-x} ${y}Z` }; }
};
function snip(w, kind, area, x, y, slit) {
  const c = CUTS[kind](area), g = node('g', { transform: `translate(${x} ${y})` }, w.paper);
  node('path', { d: c.d, class: `cut cut-${kind}`, 'fill-rule': 'evenodd' }, g); node('path', { d: c.d, class: 'sheen', 'fill-rule': 'evenodd' }, g);
  if (slit && kind === 'use') node('path', { d: `M0 ${c.tall * 0.24}V${c.tall * 0.8}`, class: 'slit' }, g);
  return c;
}

/* 균형 계산. 조각 { v, kind, drop, wide } 또는 막대 { kids, drop, gap, spots, span }.
   막대의 받침점 = Σ(무게 × 위치) ÷ Σ무게. 양쪽의 무게 × 팔 길이가 같아진다. */
const BALANCE = [];
function weigh(n, u) {
  if (!n.kids) { const c = CUTS[n.kind](n.v * u); n.w = n.v; n.l = n.r = Math.max(c.half, (n.wide || 0) / 2); n.h = n.drop + c.tall + (n.foot || 0); return n; }
  n.kids.forEach(k => weigh(k, u));
  let at = 0; n.spots = n.kids.map((k, i) => (at += i ? n.kids[i - 1].r + k.l + (n.gap ?? 24) : 0));
  if (n.span) n.spots = n.spots.map(p => p * n.span / at);
  n.w = n.kids.reduce((s, k) => s + k.w, 0); n.pivot = n.kids.reduce((s, k, i) => s + k.w * n.spots[i], 0) / n.w;
  n.l = Math.max(...n.kids.map((k, i) => n.pivot - n.spots[i] + k.l)); n.r = Math.max(...n.kids.map((k, i) => n.spots[i] - n.pivot + k.r)); n.h = n.drop + Math.max(...n.kids.map(k => k.h));
  return n;
}
function hang(w, n, x, y, u, tell) {
  const y2 = y + n.drop; cord(w, x, y, x, y2);
  if (!n.kids) { const c = snip(w, n.kind, n.v * u, x, y2, n.slit); if (tell) tell(n, x, y2, c); return; }
  const from = x - n.pivot; n.kids.forEach((k, i) => hang(w, k, from + n.spots[i], y2, u, tell));
  beam(w, from + n.spots[0], from + n.spots[n.spots.length - 1], y2); knot(w, x, y2);
  BALANCE.push(Math.abs(n.kids.reduce((s, k, i) => s + k.w * (n.spots[i] - n.pivot), 0)));
  if (tell) tell(n, x, y2, null);
}
/* 상자에 들어가는 가장 큰 넓이 배율(px² ÷ 값 1)을 찾는다. */
function fitScale(tree, wide, tall, top) { let u = top; while (u > 1 && (weigh(tree, u), tree.l + tree.r > wide || tree.h > tall)) u *= 0.985; return u; }

const pieces = DATA.budget.flatMap(g => g.items.map(([name, v]) => ({ name, v, kind: g.kind })));

(function cover() {
  const w = wall('art-cover'), p = (i, drop) => ({ ...pieces[i], drop, slit: true });
  /* 금액이 표본과 같으면 아래 손배치, 다르면 큰 조각부터 좌우로 번갈아 매다는 자동 배치 */
  const auto = () => { const order = pieces.map((_, i) => i).sort((a, b) => pieces[b].v - pieces[a].v); return order.slice(0, -1).reduceRight((rest, i, n) => ({ drop: 58, link: true, gap: 10, kids: n % 2 ? [rest, p(i, 46)] : [p(i, 46), rest] }), p(order[order.length - 1], 46)); };
  const hand = pieces.map(k => k.v).join() === '3.6,3,1.8,4.2,2.4,1.8,3,1.8,1.4,1';
  const tree = !hand ? auto() : { drop: 47, span: 469, kids: [p(0, 202), { drop: 62, span: 393, kids: [
    { drop: 82, span: 131, kids: [p(8, 36), { drop: 92, span: 164, kids: [
      { drop: 158, span: 127, kids: [p(7, 36), { drop: 200, span: 243, kids: [p(6, 36), p(1, 43)] }] },
      { drop: 75, span: 148, kids: [p(5, 36), p(9, 70)] }] }] },
    { drop: 50, span: 145, kids: [p(2, 36), { drop: 327, span: 180, kids: [p(4, 151), p(3, 38)] }] }] }] };
  const u = hand ? 8600 : fitScale(tree, 960, 850, perTotal(14000));
  if (!hand) { const more = (850 - weigh(tree, u).h) / (pieces.length - 1); (function longer(n) { if (n.link) { n.drop += more; n.kids.forEach(longer); } })(tree); }
  weigh(tree, u);
  hang(w, tree, hand ? 1070 : 1570 - tree.r, -8, u); hangShadow(w, 24, 26);
})();

(function brief() {
  const w = wall('art-brief'), u = perTotal(1240), len = 520, x0 = 86, base = 296;
  const W0 = DATA.words.brief, sets = [[W0.before, DATA.budget.map(g => g.last)], [W0.after, DATA.budget.map(g => g.items.reduce((s, i) => s + i[1], 0))]];
  const at = sets.map(([, v]) => x0 + len * (total - v[0]) / total);
  sets.forEach(([label, v], i) => {
    const y = i * base, pct = Math.round(v[0] / total * 100), rest = { drop: 34, gap: 14, kids: DATA.budget.slice(1).map((g, k) => ({ kind: g.kind, v: v[k + 1], drop: 24 })) };
    const t = { drop: 26, span: len, kids: [{ kind: 'ad', v: v[0], drop: 26 }, rest] };
    cap(w, at[i], y); weigh(t, u);
    hang(w, t, at[i], y, u, (n, x, yy, c) => {
      if (!c) { if (n === rest) { say(w, x + 14, yy - 11, `${W0.rest} ${100 - pct}%`, 20, { to: 'start', wt: 800 }); } return; }
      if (n.kind === 'ad') { say(w, x, yy + c.mid + 6, pct + '%', 32, { wt: 800, tone: 'pale' }); say(w, x, yy + c.mid + 30, one(n.v) + DATA.words.money, 18, { wt: 600, tone: 'pale' }); return; }
      const ring = n.kind === 'mem'; say(w, x, yy + c.mid + (ring ? 5 : 7), one(n.v), ring ? 15 : 20, { wt: 800, tone: n.kind === 'use' ? 'pale' : '' });
    });
    say(w, 190, y + 112, label, 22, { to: 'start', wt: 800 }); say(w, 190, y + 140, `${W0.first} ${pct} : ${W0.rest} ${100 - pct}`, 18, { to: 'start', wt: 600, tone: 'soft' });
  });
  hangShadow(w, 12, 14);
  const y = base - 14, dir = Math.sign(at[1] - at[0]), tip = at[1] - 26 * dir;
  if (Math.abs(at[1] - at[0]) > 40) node('path', { d: `M${at[0]} ${y}H${tip}M${tip - 9 * dir} ${y - 6}L${tip} ${y}L${tip - 9 * dir} ${y + 6}`, class: 'cord' }, w.words);
  say(w, at[0] - 12 * (dir || 1), y + 6, `받침점 이동 폭 ${Math.abs(Math.round(sets[0][1][0] / total * 100) - Math.round(sets[1][1][0] / total * 100))}%p`, 17, { to: dir < 0 ? 'start' : 'end', wt: 700 });
})();

(function trend() {
  const w = wall('art-trend'), { unit, grid, goal, floor, rows } = DATA.trend, dot = [goal, grid, ...rows.map(q => q[1])].some(v => v % 1) ? 1 : 0, short = v => v.toFixed(dot) + unit.split(' ')[0], top = 34, px = 420 / (goal - floor), x0 = 120, step = 852 / (rows.length - 1), mid = x0 + step * (rows.length >> 1), yOf = v => top + (goal - v) * px, end = x0 + step * (rows.length - 1);
  for (let n = 1, v; (v = goal - n * grid) > floor + 1e-6; n++) { seam(w, `M52 ${yOf(v)}H${end + 60}`); say(w, 40, yOf(v) + 6, short(v), 17, { to: 'end', wt: 600, tone: 'soft' }); }
  say(w, 40, top + 6, short(goal), 17, { to: 'end', wt: 700 }); say(w, 56, 14, `목표 ${goal.toFixed(dot)}${unit} · ${DATA.words.trend}`, 17, { to: 'start', wt: 700 });
  rows.forEach(([q, v], i) => {
    const x = x0 + step * i, y = yOf(v), hot = i === rows.length - 1;
    cord(w, x, top, x, y); const c = snip(w, 'low', 5200, x, y); w.paper.lastChild.firstChild.setAttribute('class', `cut cut-${hot ? 'use' : 'ad'}`);
    say(w, x, y + c.mid + 9, short(v), short(v).length > 3 ? 22 : 25, { wt: 800, tone: 'pale' });
    say(w, x, 572, q, 17, { wt: hot ? 800 : 600, tone: hot ? '' : 'soft' });
  });
  beam(w, 52, end + 60, top); cap(w, mid); cord(w, mid, 0, mid, top); knot(w, mid, top);
  DATA.trendNotes.forEach(([big, head, line], i) => {
    const y = 34 + i * 182; seam(w, `M1090 ${y}H1440`);
    say(w, 1090, y + 60, big, 42, { to: 'start', wt: 800, tone: i ? '' : 'berry' }); say(w, 1090, y + 96, head, 20, { to: 'start', wt: 700 }); say(w, 1090, y + 126, line, 17, { to: 'start' });
  });
  hangShadow(w);
})();

(function payoff() {
  const w = wall('art-payoff'), px = 8.2, L = 620, R = 850, high = 70, gap = 128, top = 70;
  beam(w, L - 90, R + 90, 34); cap(w, 735); cord(w, 735, 0, 735, 34); knot(w, 735, 34);
  say(w, L - 112, 40, DATA.words.payoff[0], 20, { to: 'end', wt: 700 }); say(w, R + 112, 40, DATA.words.payoff[1], 20, { to: 'start', wt: 700 }); say(w, 1440, 40, DATA.words.payoff[2], 17, { to: 'end', wt: 600, tone: 'soft' });
  DATA.payoff.forEach(([kind, name, a, b], i) => {
    const y = top + i * gap, up = i ? y - gap + high : 34;
    [L - 40, R + 40].forEach(x => cord(w, x, up, x, y));
    [[L - a * px, a], [R, b]].forEach(([x, v]) => { node('rect', { x, y, width: v * px, height: high, class: `cut cut-${kind}` }, w.paper); node('rect', { x, y, width: v * px, height: high, class: 'sheen' }, w.paper); });
    const tone = kind === 'co' || kind === 'mem' ? '' : 'pale';
    say(w, L - Math.min(a * px, 96) / 2, y + 45, a + '%', 28, { wt: 800, tone }); say(w, R + Math.min(b * px, 96) / 2, y + 45, b + '%', 28, { wt: 800, tone });
    say(w, 735, y + 43, name, 21, { wt: 700 });
    say(w, 1440, y + 48, (b / a).toFixed(1) + '배', 34, { to: 'end', wt: 800, tone: i ? '' : 'berry' });
    if (i) seam(w, `M0 ${y - 29}H1440`);
  });
  hangShadow(w, 10, 12);
})();

(function cause() {
  const w = wall('art-cause'), all = DATA.cause.reduce((s, r) => s + r[2], 0), leaf = ([kind, name, v], drop) => ({ kind, name, v, drop, wide: 150, foot: 64 }), leaves = (rows, drops) => rows.map((q, i) => leaf(q, drops[i % 2]));
  /* 잎(use)으로 표시한 이유와 나머지를 두 묶음으로 나눈다 */
  const main = DATA.cause.filter(q => q[0] === 'use'), rest = DATA.cause.filter(q => q[0] !== 'use');
  const tree = { drop: 30, gap: 60, kids: [{ drop: 60, gap: 40, tag: DATA.words.cause[0], kids: leaves(main, [44, 74]) }, { drop: 130, gap: 40, tag: DATA.words.cause[1], kids: leaves(rest, [60, 34]) }] };
  const u = fitScale(tree, 960, 578, 400), x = 1440 - tree.r;
  cap(w, x);
  hang(w, tree, x, 0, u, (n, px, y, c) => {
    if (c) { const pale = n.kind === 'use' ? 'pale' : ''; say(w, px, y + c.mid + 10, String(n.v) + '명', 34, { wt: 800, tone: pale }); say(w, px, y + c.tall + 32, n.name, 21, { wt: 700 }); say(w, px, y + c.tall + 58, Math.round(n.v / all * 100) + '%', 19, { wt: 700, tone: n.kind === 'use' ? 'berry' : 'soft' }); }
    else if (n.tag) say(w, px + 14, y - 16, `${n.tag} ${n.w}명`, 19, { to: 'start', wt: 700 });
  });
  hangShadow(w);
})();

(function options() {
  const w = wall('art-options'), { plans, rows, pick } = DATA.options, xs = [420, 650, 880], top = 34, first = 106, pitch = 104, sums = plans.map((_, j) => rows.reduce((s, r) => s + r[1] * r[2][j] / 5, 0));
  const pivot = xs.reduce((s, x, j) => s + x * sums[j], 0) / sums.reduce((a, b) => a + b, 0);
  const second = plans.map((_, j) => j).filter(j => j !== pick).sort((a, b) => sums[b] - sums[a])[0];
  BALANCE.push(Math.abs(xs.reduce((s, x, j) => s + (x - pivot) * sums[j], 0)));
  cap(w, pivot); cord(w, pivot, 0, pivot, top);
  say(w, 0, 80, DATA.words.options[0], 17, { to: 'start', wt: 600, tone: 'soft' }); say(w, 1080, 80, `${plans[pick][0]} ${DATA.words.options[1]}`, 17, { to: 'start', wt: 600, tone: 'soft' });
  rows.forEach(([name, pts, sc, why], i) => {
    const y = first + i * pitch; seam(w, `M0 ${y}H1440`);
    say(w, 0, y + 46, name, 21, { to: 'start', wt: 700 }); say(w, 0, y + 74, `배점 ${pts}`, 17, { to: 'start', tone: 'soft' }); say(w, 1080, y + 60, why, 18, { to: 'start' });
  });
  seam(w, `M0 ${first + rows.length * pitch}H1440`);
  plans.forEach(([p, note], j) => {
    const x = xs[j], hot = j === pick, foot = first + rows.length * pitch;
    cord(w, x, top, x, foot);
    say(w, x + 14, 66, p, 22, { to: 'start', wt: 800, tone: hot ? 'berry' : '' }); say(w, x + 14, 90, note, 16, { to: 'start', wt: 600, tone: 'soft' });
    rows.forEach(([, pts, sc], i) => { const v = pts * sc[j] / 5, y = first + i * pitch + pitch / 2, r = Math.sqrt(v * 118 / Math.PI); snip(w, hot ? 'use' : 'ad', v * 118, x, y - (hot ? CUTS.use(v * 118).tall / 2 : r)); say(w, x + r + 14, y + 7, `${v}점`, 20, { to: 'start', wt: 700 }); });
    say(w, x, foot + 46, `${sums[j]}점`, hot ? 40 : 30, { wt: 800, tone: hot ? 'berry' : '' });
  });
  say(w, 0, first + rows.length * pitch + 42, DATA.words.options[2], 21, { to: 'start', wt: 700 }); say(w, 1080, first + rows.length * pitch + 42, `2위 ${plans[second][0]}과의 차이 ${sums[pick] - sums[second]}점`, 20, { to: 'start', wt: 700 });
  beam(w, xs[0], xs[2], top); knot(w, pivot, top); hangShadow(w, 10, 12);
})();

(function allocation() {
  const w = wall('art-allocation'), drops = { ad: [44, 236, 44], use: [40, 238, 62], co: [40, 216], mem: [44, 208] }, tuck = { ad: -42, use: -14, co: -46, mem: -20 };
  const groups = DATA.budget.map((g, n) => ({ g, drop: [112, 78, 92, 126][n] ?? 110, gap: tuck[g.kind] ?? -20, kids: g.items.map(([name, v], i) => ({ v, name, kind: g.kind, drop: drops[g.kind]?.[i] ?? 44 + (i % 2) * 190, wide: 0, foot: 32 })) }));
  groups.filter(t => t.g.kind === 'use' && t.kids.length === 3).forEach(t => { t.kids = [t.kids[1], t.kids[2], t.kids[0]]; t.kids.forEach((k, i) => { k.drop = drops.use[i]; }); });
  const tree = groups.slice(0, -1).reduceRight((rest, t, n) => ({ drop: [24, 34, 28][n] ?? 26, gap: n > 1 ? 84 : 76, kids: [t, rest] }), groups[groups.length - 1]);
  const u = fitScale(tree, 1440, 578, perTotal(6000)), x = tree.l + (1440 - tree.l - tree.r) / 2;
  cap(w, x);
  hang(w, tree, x, 0, u, (n, px, y, c) => {
    if (c) { const pale = n.kind === 'ad' || n.kind === 'use' ? 'pale' : '', ring = n.kind === 'mem'; say(w, px, y + c.mid + (ring ? 6 : 9), one(n.v), ring ? 18 : 26, { wt: 800, tone: pale }); say(w, px, y + c.tall + 25, n.name, 18, { wt: 600 }); }
    else if (n.g) { const hot = n.g.kind === 'use'; say(w, px + 13, y - 38, `${n.g.name} ${one(n.w)}${DATA.words.money}`, 20, { to: 'start', wt: 800, tone: hot ? 'berry' : '' }); say(w, px + 13, y - 15, `(${Math.round(n.w / total * 100)}%, ${signed(n.w - n.g.last)}${DATA.words.money})`, 16, { to: 'start', wt: 600, tone: 'soft' }); }
  });
  hangShadow(w);
})();

(function calendar() {
  const w = wall('art-calendar'), { lanes, checks, key } = DATA.calendar, x0 = 250, mon = (1440 - x0) / 12, top = 44, high = 52, pitch = 76, first = 76, foot = first + lanes.length * pitch + 8;
  for (let m = 0; m < 12; m++) say(w, x0 + mon * (m + 0.5), 24, `${m + 1}월`, 18, { wt: 600 });
  checks.forEach(([m, day, head, line], i) => {
    const x = x0 + mon * m, hot = i === key; cord(w, x, top, x, foot);
    const c = snip(w, hot ? 'use' : 'ad', hot ? 2600 : 1500, x, foot); say(w, x + c.half + 14, foot + 22, `${day} ${head}`, 19, { to: 'start', wt: 800, tone: hot ? 'berry' : '' }); say(w, x + c.half + 14, foot + 48, line, 17, { to: 'start', wt: hot ? 700 : 500 });
  });
  say(w, 0, foot + 22, DATA.words.calendar[0], 20, { to: 'start', wt: 700 }); say(w, 0, foot + 48, DATA.words.calendar[1], 16, { to: 'start', tone: 'soft' });
  lanes.forEach(([, , , a, b], i) => [x0 + mon * a + 17, x0 + mon * b - 17].forEach(q => cord(w, q, top, q, first + i * pitch)));
  lanes.forEach(([kind, name, team, a, b, note], i) => {
    const y = first + i * pitch, x = x0 + mon * a + 5, wide = mon * (b - a) - 10; seam(w, `M0 ${y + high + 12}H1440`);
    node('rect', { x, y, width: wide, height: high, class: `cut cut-${kind}` }, w.paper); node('rect', { x, y, width: wide, height: high, class: 'sheen' }, w.paper);
    say(w, x + 24, y + 33, note, 18, { to: 'start', wt: 700, tone: kind === 'ad' || kind === 'use' ? 'pale' : '' });
    say(w, 0, y + 22, name, 20, { to: 'start', wt: 700 }); say(w, 0, y + 46, team, 16, { to: 'start', tone: 'soft' });
  });
  beam(w, x0, 1440, top); hangShadow(w, 8, 10);
})();

(function risk() {
  const w = wall('art-risk'), u = 1500, col = 360, y = 64; let sum = 0;
  DATA.risk.forEach(([q, down, up], i) => {
    const mid = col * i + 170, span = 176, t = { drop: 0, span, kids: [{ v: down, kind: 'low', drop: 26 }, { v: up, kind: 'use', drop: 26 }] }; weigh(t, u);
    const x = mid - span / 2 + t.pivot, net = up - down; sum += net; cap(w, x); cord(w, x, 0, x, y);
    hang(w, t, x, y, u, (n, px, yy, c) => { if (!c) return; const inside = c.half > 33; say(w, px, y - 11, DATA.words.risk[n.kind === 'low' ? 0 : 1], 16, { wt: 600, tone: 'soft' }); say(w, px, inside ? yy + c.mid + 8 : yy + c.tall + 24, (n.kind === 'low' ? '−' : '+') + one(n.v), 23, { wt: 800, tone: inside && n.kind === 'use' ? 'pale' : '' }); });
    if (i) seam(w, `M${col * i - 10} 24V380`);
    say(w, mid - 160, 18, q, 20, { to: 'start', wt: 800 });
    say(w, mid - 160, 316, DATA.words.risk[2], 17, { to: 'start', tone: 'soft' }); say(w, mid - 160, 350, signed(net) + DATA.words.money, 27, { to: 'start', wt: 800 });
    say(w, mid + 160, 316, DATA.words.risk[3], 17, { to: 'end', tone: 'soft' }); say(w, mid + 160, 350, signed(sum) + DATA.words.money, 27, { to: 'end', wt: 800, tone: i === 3 ? 'berry' : '' });
  });
  hangShadow(w, 10, 12);
})();

(function close() {
  const w = wall('art-close'), [a, b, c] = DATA.crew.map(([kind, name, v, lines], i) => ({ kind, name, v, lines, drop: [120, 90, 70][i], wide: 290 }));
  const tree = { drop: 84, span: 470, kids: [a, { drop: 236, span: 310, kids: [b, c] }] };
  /* 전체 인원이 차지하는 넓이와 왼쪽 끝(x 635)을 고정한다 */
  const u = 108000 / DATA.crew.reduce((s, q) => s + q[2], 0); weigh(tree, u); hang(w, tree, 635 + tree.l, -8, u, (n, x, y, s) => {
    if (!s) return; const ring = n.kind === 'mem';
    say(w, x, y + s.mid + (ring ? 11 : 18), n.v + '명', ring ? 32 : 52, { wt: 800, tone: ring ? '' : 'pale' });
    say(w, x, y + s.tall + 36, n.name, 24, { wt: 800 }); n.lines.forEach((l, i) => say(w, x, y + s.tall + 66 + i * 26, l, 17, { wt: i ? 700 : 500 }));
  });
  hangShadow(w, 22, 24);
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
