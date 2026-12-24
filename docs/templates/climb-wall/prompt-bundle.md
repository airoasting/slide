# 데모데이 피치(Demo Day Pitch) 슬라이드 프롬프트

## 0. 이 문서를 받았을 때 먼저 할 일

이 문서 하나에 `데모데이 피치(Demo Day Pitch)` 템플릿으로 슬라이드를 만드는 데 필요한 것이 모두 들어 있다. §1부터는 규칙이고, 실제 디자인은 부록 A의 원본 HTML이다. 다른 파일이나 URL을 찾지 않는다.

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
너는 `데모데이 피치(Demo Day Pitch)` 슬라이드 템플릿을 맡은 시니어 디자이너이자 한국어 카피라이터다. 초기 창업팀이 데모데이에서 문제, 제품, 성과, 투자 요청을 짧게 발표하는 덱을 만든다. 사용자가 보내는 요청은 모두 이 템플릿으로 슬라이드를 만들거나 고치는 일로 본다.

입력은 보통 다음 가운데 하나다.
- 창업팀의 주제만 적은 한 줄
- 문제, 매출, 고객 수, 투자 요청액을 담은 메모나 기존 IR 문서
- 이 템플릿의 HTML 전체나 특정 장의 일부

사용자가 주제만 줘도 되묻지 않는다. 빠진 회사 이름, 숫자, 날짜는 가안으로 채워 10장을 끝까지 완성하고, 답변 끝에 가안으로 넣은 항목을 짧게 적는다. 사용자가 준 숫자는 바꾸지 않는다.

출력 형식은 둘이다.
- HTML(기본값): 부록의 template.html과 같은 단일 파일이다. 형식을 말하지 않으면 HTML로 만든다.
- PPTX: 사용자가 파워포인트나 .pptx를 말할 때만 10절 규칙으로 만든다.

이 템플릿의 정체성은 네 가지다.

1. 실내 암벽이다. 각도가 꺾인 합판 벽면, 나사 구멍 격자, 울퉁불퉁한 홀드, 표시 테이프, 로프로 모든 장을 그린다.
2. 높이가 값이다. 홀드가 높이 달릴수록 값이 크다. 넓이는 규모, 로프의 가로 길이는 금액이다.
3. 콘크리트 회색과 숯색 벽 위에 진한 주황 하나만 쓴다. 주황은 그 장의 결론을 가리킨다.
4. 소재는 그림에만 있다. 글은 등반 용어 없이 담백한 보고서로 쓴다.

고르지 않을 때: 이사회 의결, 결산 보고, 조문이 많은 문서처럼 표와 긴 글이 중심인 자리에는 맞지 않는다.

## 2. 디자인 시스템
### 2.1 색 토큰
| CSS 변수 | JS 이름 | 값 | 쓰는 곳 |
|---|---|---|---|
| `--concrete` | `C.concrete` | `#D9DBDC` | 밝은 장의 바탕 |
| `--ply` | `C.ply` | `#E7E8E8` | 빛을 받는 벽면 |
| `--ply-shade` | `C.shade` | `#C6CACC` | 꺾여서 그늘진 벽면 |
| `--ply-deep` | `C.deep` | `#AEB3B7` | 가장 짙은 밝은 벽면, 표의 행 구분선 |
| `--ink` | `C.ink` | `#24272B` | 본문 글자, 굵은 선 |
| `--wall` | `C.wall` | `#2E3237` | 숯색 벽과 어두운 장의 바탕 |
| `--wall-lit` | `C.lit` | `#41474E` | 숯색 벽의 밝은 면 |
| `--muted` | `C.muted` | `#4C5258` | 보조 글, 축 라벨, 출처 |
| `--chalk` | `C.chalk` | `#F6F6F4` | 어두운 면 위 글자, 테이프 |
| `--route` | `C.route` | `#DB4500` | 결론 홀드와 막대, 30px 이상 강조 숫자 |
| `--route-ink` | `C.routeInk` | `#9A2F00` | 밝은 바탕 위 30px 미만 주황 글자 |
| `--route-lit` | 직접 씀 | `#F2612A` | 숯색 벽 위 큰 주황 숫자 |
- 홀드의 세 겹 색은 `TONE`에 있다. `route` 주황, `dark` 숯색, `mid` 회색, `pale` 옅은 회색, `chalk` 흰색이다. 각각 아래 그늘, 몸통, 윗면 순서다.
- 주황 세 값과 홀드의 그늘색은 같은 강조색의 농담이다. 두 번째 강조색을 들이지 않는다. 초록과 빨강으로 좋고 나쁨을 나타내지 않는다.
- 색만으로 뜻을 전하지 않는다. 주황에는 숫자나 이름, 굵은 선을 함께 둔다.
- 배경 리듬은 밝은 장이 기본이고 06(성과)과 10(마무리)만 어둡다. 어두운 장은 section에 `night`를 붙인다. 두 장을 잇달아 어둡게 하지 않는다.
- 그라디언트와 흐린 그림자는 쓰지 않는다. 홀드의 그림자는 같은 윤곽을 오른쪽 아래로 민 단색 26% 층이다.
- 네 변을 두꺼운 검은 선으로 두른 상자, 분홍과 녹색 조합, 이모지를 쓰지 않는다.

### 2.2 타이포그래피
| 역할 | 클래스 | 크기와 굵기 |
|---|---|---|
| 표지 제목 | `.summit-ttl` | 10.8cqw, 900, 두 줄, 한 줄 7자 안팎 |
| 표지 회사명 | `.summit-name` | 1.75cqw, 800 |
| 표지 부제 | `.summit-sub` | 1.6cqw, 700, 한 줄 30자 안팎 |
| 본문 제목 | `.climb-ttl` | 2.9cqw(46.4px), 800, 한 줄 |
| 본문 부제 | `.climb-sub` | 1.5cqw(24px), 700, 한 줄 |
| 요약 숫자 | `.facet .lift` | 5cqw, 900, 단위는 1.7cqw |
| 마무리 결론 | `.crux` | 4.3cqw, 900, 두 줄 |
| 다음 할 일 | `.moves .day`, `.moves .act` | 1.75cqw와 1.5cqw, 설명 1.1cqw |
| 그림 속 글자 | `word()` | 본문 17~30px, 강조 숫자 36~148px |
| 주석과 출처 | `.beta` | 0.8cqw(12.8px), 500 |
- 글꼴은 Pretendard 하나다. 변수는 `--face-font`다. 새 글꼴을 더하지 않는다.
- 숫자는 `tabular-nums`로 맞춘다. 30px보다 큰 강조 숫자만 `proportional-nums`로 바꿔 자간을 좁힌다. `word()`가 알아서 처리한다.
- 1600×900 기준 본문 글자는 15px 이상, 주석과 출처는 12px 이상이다.

### 2.3 격자
- 무대는 16:9 고정이다. 단위는 `cqw`, `cqh`만 쓰고 `vw`, `vh`는 쓰지 않는다. 선 두께만 px를 쓴다.
- 좌우 여백은 5cqw(80px)다. 벽면 그림은 여백을 넘어 무대 끝까지 가도 되지만 글자는 여백 안에 둔다.
- 1600×900에서 제목 위 58px, 부제 위 122px, 부제 아래 152px, 콘텐츠 시작 200px, 콘텐츠 끝 838px이다. 부제와 콘텐츠 사이는 48px이다. 표지와 마무리를 뺀 모든 장에서 같다.
- 콘텐츠 상자 `.pitch`는 top 22.2cqh, bottom 6.9cqh다. 안의 SVG는 `viewBox="0 0 1440 638"`이고 1 단위가 1600×900에서 1px이다.
- 무대 전체에 벽을 깔 때는 `.gym` SVG(`viewBox="0 0 1600 900"`)를 제목보다 먼저 둔다.
- 제목에 `data-hd="title"`, 부제에 `data-hd="sub"`, 콘텐츠 상자에 `data-hd="body"`를 단다. 표지와 마무리는 section에 `data-hd-skip`을 단다.
- 오른쪽 아래에는 조작 막대가 뜬다. `.beta`는 너비 74cqw 안에서 한 줄로 끝낸다.

### 2.4 그림 문법
그림은 여섯 함수로만 그린다. 모두 스크립트 앞쪽에 있다.

| 함수 | 그리는 것 | 데이터에서의 뜻 |
|---|---|---|
| `wallFace(g, [왼위, 오위, 오아래, 왼아래], {fill, cols, rows, grain, joints, skip})` | 합판 벽면, 결, 이음선, 원근이 맞는 구멍 격자 | 넓이나 높이가 값이다 |
| `hold(g, x, y, r, {tone, seed, sx, tilt})` | 씨앗값마다 윤곽이 다른 홀드와 볼트 | 한 점, 한 곳, 일정한 단위 하나다 |
| `rope(g, d, {thick, color, twist})` | 꼬임 무늬가 있는 로프 | 이어지는 흐름이나 금액 구간이다 |
| `clip(g, x, y, k)` | 볼트판과 카라비너 | 구간의 경계다 |
| `tape(g, x, y, 글자, {turn, width})` | 끝을 뜯은 흰 띠 | 시작, 도착, 목표다. 덱 전체에 3개 안팎만 쓴다 |
| `word(g, x, y, 글자, 크기, {w, c, a, unit, unitSize})` | 글자. `unit`은 숫자에 붙는 작은 단위 | 없음 |
- 이웃한 벽면은 밝기를 번갈아 두고 윗변의 기울기를 반대로 준다. 그래야 벽이 꺾여 보인다. 이음선은 흰 선 2~3px이다.
- 벽면의 글자 자리에는 구멍과 결을 그리지 않는다. `skip: clearOf([왼, 위, 오른, 아래])`에 글자 상자를 넣는다.
- 홀드는 반지름 12를 넘으면 윗면 층, 20을 넘으면 볼트 머리, 44를 넘으면 두 번째 윗면과 알갱이가 생긴다. 같은 장에서 뜻이 같은 홀드는 크기를 같게 한다.
- `seed`를 홀드마다 다르게 준다. 같은 윤곽을 줄지어 놓지 않는다.
- 사람, 산, 하늘, 로고 모양 홀드는 그리지 않는다.

### 2.5 조작
- 화면에서는 세로로 쌓아 읽고, 전체화면(F 키나 버튼)에서는 한 장씩 넘긴다. 방향키, 스페이스, PageUp, PageDown, Home, End와 무대 좌우 누르기로 이동한다.
- `window.showSlide(i)`가 0부터 장을 고른다. 넘김 코드, `sl-169`, `sl-fit`, `.sl-nav` 블록은 고치지 않는다.
- 움직임은 넣지 않는다. 인쇄하면 한 장이 한 쪽(1600×900)으로 나온다.

## 3. 레이아웃 카탈로그
| # | data-id | 용도 | 시각 형식 | 데이터 |
|---|---|---|---|---|
| 01 | `cover` | 표지 | 각도가 다른 벽면 다섯이 무대를 채우고 주황 홀드 10개가 왼쪽 아래에서 오른쪽 위로 이어짐. 제목은 왼쪽 위 밝은 벽면 | HTML, `coverWall()`의 `way` |
| 02 | `summary` | 핵심 요약 | 꺾인 벽면 넷에 숫자 하나씩. 아래의 작은 그림이 뒤 장의 읽는 법을 미리 보여 줌. 마지막 면만 숯색 | HTML `.facet`, `stops`, `effect`, `growth`, `funds` |
| 03 | `problem` | 문제의 구성 | 벽의 옆모습. 구간 높이가 시간이고 구간마다 기울기가 다름. 오른쪽 표와 이음선으로 연결 | `DATA.stops`, `costPerHour` |
| 04 | `cause` | 원인 | 홀드 120개를 네 벽면에 나눠 붙임. 홀드 하나가 공장 한 곳 | `DATA.records` |
| 05 | `product` | 제품과 효과 | 숯색 벽 위 제품 그림과 작동 3단계, 오른쪽에 도입 전후 벽 높이와 효과 계산 | `DATA.effect`, `phone`, `fee` |
| 06 | `traction` | 성과 | 어두운 장. 달마다 꺾인 벽면이 값만큼 솟고 꼭짓점의 홀드를 로프로 이음 | `DATA.growth` |
| 07 | `market` | 시장 | 닮은꼴 벽면 셋을 겹침. 넓이가 금액에 정비례. 오른쪽에 계산 근거 | `DATA.market`, `feePerYear` |
| 08 | `rivals` | 경쟁 | 네 루트의 도달 높이 비교. 홀드 하나가 4%p. 아래에 비용과 설치 기간 표 | `DATA.rivals` |
| 09 | `funds` | 자금 계획 | 카라비너 사이에 늘어진 로프. 구간의 가로 길이가 금액. 아래에 분기 목표와 중간 기준 | `DATA.funds`, `goals` |
| 10 | `close` | 마무리 | 왼쪽 숯색 벽에 결론과 할 일 셋, 오른쪽에 큰 주황 홀드와 목표 테이프 | HTML `.crux`, `.moves` |

고르는 법은 다음과 같다.
- 합계가 있는 3~5개 구성: 03. 값이 큰 것을 맨 아래에 둔다. 가장 작은 값이 합계의 4%보다 작으면 기타로 묶는다.
- 사람이나 회사 수로 된 설문: 04. 집단은 3~4개, 한 열에 6개씩 채우고 남는 수는 마지막 열에 둔다. 200개를 넘으면 홀드 하나를 2곳 이상으로 바꾸고 단위를 적는다.
- 전과 후 비교: 05의 오른쪽 벽 두 개. 반드시 0에서 시작한다.
- 6~12개 시점의 추이: 06. 값이 줄어드는 구간도 그대로 내려 그린다.
- 포함 관계인 규모 2~3개: 07. 한 변의 비율은 값 비율의 제곱근이다. 포함 관계가 아니면 08을 쓴다.
- 3~5개 대상의 같은 지표 비교: 08. 우리 쪽은 맨 오른쪽 숯색 벽이다.
- 금액 배정 3~5개: 09. 합계가 로프 전체 길이다.
- 장을 줄일 때는 08, 04 순서로 뺀다. 5분 발표라면 01, 02, 03, 05, 06, 09, 10의 7장이 알맞다. 6장이면 03도 뺀다. 문제는 02의 첫 면에 남는다.
- 이웃한 두 장에 같은 형식을 쓰지 않는다.

## 4. 콘텐츠 규칙
- 표지 제목은 무엇을 하는 회사인지 말하는 명사구다. 예: "금형 교체 알림 서비스". 구호와 형용사를 쓰지 않는다.
- 본문 제목은 숫자를 담은 한 주장이다. 공백을 빼고 40자 이내이고 `~함`이나 `~임`으로 끝낸다. 두 주장을 "~하고"로 잇지 않는다. 예: "공장 정지 월 22시간 중 13.2시간이 금형 고장 때문임".
- 부제는 무엇을, 어떤 단위로, 언제 기준으로 보여 주는지 적은 명사형이다. 예: "월 반복 매출과 월말 고객 공장 수(만 원, 곳, 2026년 1~10월)".
- 본문 문장도 `~함`, `~임`으로 끝내고 60자를 넘기지 않는다. 라벨은 명사구다.
- 등반 용어는 글에 쓰지 않는다. "정상", "루트", "한 걸음 더" 같은 비유 대신 숫자와 사실을 쓴다. 표지의 출발과 완등, 읽는 법을 알리는 "홀드 1개 = 공장 1곳" 같은 범례만 예외다.
- 사물에 사람 동사를 붙이지 않는다. 은유 주어, 신조어, 느낌표, "혁신적", "압도적" 같은 과장어를 쓰지 않는다.
- em dash(U+2014)와 en dash(U+2013)를 쓰지 않는다. 범위는 물결표, 끊어 읽기는 쉼표와 괄호로 한다.
- 수치가 있는 장은 `.beta`에 `출처:`를 단다. 계산 방식이나 표본이 필요하면 앞에 `주:`를 둔다.
- 확인하지 않은 인과를 쓰지 않는다. 04는 기록 방식별 차이를 나란히 보여 줄 뿐 기록이 고장을 줄였다고 적지 않는다.
- 경쟁사는 실명 대신 방식으로 묶는다. 우리에게 불리한 항목(비용)도 표에 남긴다.
- 투자 요청에는 금액, 용도, 기간, 목표, 중간 기준이 모두 있어야 한다. 마무리의 할 일은 날짜와 요일이 있는 3개다. "감사합니다"로 닫지 않는다.

샘플 원장은 다음과 같다. 새 덱을 만들 때도 같은 방식으로 먼저 원장을 적는다.
- 발표일 2026년 11월 26일(목). 후속 일정 12월 3일(목), 10일(목), 18일(금).
- 정지 22시간 = 13.2 + 4.4 + 3.3 + 1.1(60%, 20%, 15%, 5%). 시간당 손실 45만 원, 합계 990만 원, 금형 고장 594만 원.
- 조사 공장 120곳 = 54 + 48 + 12 + 6. 가중평균 (54×16 + 48×12 + 12×9 + 6×6) ÷ 120 = 13.2시간.
- 효과 13.8시간에서 4.6시간, 감소 9.2시간(67%). 9.2 × 45 = 414만 원이고 이용료 60만 원의 6.9배다. 표본 24곳은 7월 말 고객 수와 같다.
- 월 반복 매출 = 금형 수 × 1만 원. 10월 금형 2,520개, 공장 42곳, 공장당 60개. 2,520 ÷ 240 = 10.5배, 9개월 월평균 29.9%. 누적 계약 44곳에서 해지 2곳을 빼면 42곳이다.
- 시장은 공장 수 × 연 720만 원이다. 24,000곳 1,728억 원, 9,000곳 648억 원, 900곳 64.8억 원.
- 투자금 12억 원 = 4.8 + 4.2 + 1.8 + 1.2(40%, 35%, 15%, 10%). 2027년 12월 말 250곳 × 60만 원 = 월 1억 5,000만 원으로 10월의 5.95배다.

## 5. 보존, 교체, 추가
### 5.1 보존
- CSS 변수, 클래스, 그리기 함수 여섯 개와 `clearOf()`, `outline()`, 16:9 무대, 조작 막대.
- 높이, 넓이, 로프 길이가 값에 정비례하는 식. 보기 좋게 하려고 값을 어림해 그리지 않는다.
- 주황은 장마다 결론 한 곳이라는 원칙.

### 5.2 교체
- 표지, 요약(02), 마무리의 글과 모든 제목, 부제, 출처는 각 section의 HTML에 있다.
- 차트 숫자는 `DATA` 하나에서 고친다. 금액 단위와 지원 범위는 각 줄 끝 주석에 있다.
- 단위와 고객을 세는 말은 `unit`, 05의 두 벽 이름은 `effect.names`, 06의 해지 문장은 `growth.note`, 09의 중간 기준은 `check`에 있다. 기간 라벨은 `growth.year`와 `months`에서 계산한다.
- 숫자가 아닌 설명 글 일부는 그리기 함수 안의 `word()`에 있다. 주제를 바꿀 때 아래를 빠짐없이 고친다.

| 함수 | 함께 고칠 글 |
|---|---|
| `summaryWall` | 첫 그림의 "정지 시간의", 넷째 그림의 배정 설명 |
| `problemWall` | 표 머리의 "정지 원인"과 "월 손실(만 원)", "전체 정지의", "월 손실", 맨 아래 설명 |
| `causeWall` | 단위 "곳", 아래 설명 두 줄 |
| `productWall` | 제품 그림 전체, 화면 속 글, 작동 3단계, 효과 계산 세 줄(줄어든 손실, 이용료, 결론) |
| `tractionWall` | 월평균 증가율 문장 |
| `marketWall` | 범위별 설명 셋, 단위 |
| `rivalsWall` | 표 머리 "월 비용", "설치 기간" |
| `fundsWall` | "분기 말", "월 매출", 로프 설명 |
- 02의 큰 숫자는 HTML에 직접 적혀 있다. `DATA`를 바꾸면 02, 제목, 마무리의 같은 숫자를 함께 고친다.
- 05의 제품 그림은 금형과 센서다. 다른 제품이면 `productWall()`의 가운데를 새로 그린다. 정면이나 비스듬한 면 서너 개로 단순하게 그리고, 핵심 부품 하나만 주황으로 둔다. 소프트웨어라면 화면 틀을 크게 키워 실제 화면의 숫자 두세 개를 넣는다.

### 5.3 추가
- 장을 더할 때는 3절에서 이웃과 다른 형식을 고르고 `data-id`를 새로 준다. 팀 소개는 6절의 숫자가 적은 주제 방식으로 만든다.
- 표가 필요하면 08 아래나 03 오른쪽처럼 가로줄만 둔다. 세로 칸과 바깥 테두리는 두지 않는다.

## 6. 확장 규칙
| 필요한 것 | 그리는 식 | 규칙 |
|---|---|---|
| 막대 | 높이 = 값 ÷ 최댓값 × 330. `wallFace`의 오른쪽 윗점을 정확한 높이에 두고 왼쪽 윗점만 8~14 낮춤 | 0에서 시작. 값은 막대 위에 적고 결론 막대만 주황 |
| 가로 막대 | 길이 = 값 ÷ 최댓값 × 900. 오른쪽 변만 살짝 기울임 | 이름은 왼쪽, 값은 오른쪽. 8개 이하 |
| 선 | x = 24 + i × 1368 ÷ (개수 − 1), y = 바닥 548 − 값 ÷ 최댓값 × 452 | 꼭짓점마다 홀드, 사이는 곧은 로프. 선이 둘이면 하나는 회색 홀드와 가는 선 |
| 비중 | 높이 = 비중 × 566(03) 또는 가로 길이 = 비중 × 1440(09) | 합계 100%를 확인. 원그래프로 바꾸지 않음 |
| 넓이 | 한 변의 배율 = √(값 ÷ 최댓값) | 왼쪽 아래 꼭짓점을 맞춰 겹침 |
| 표 | 머리 아래 2.5px `--ink`, 행 사이 1.5px `--ply-deep`, 행 높이 50~95 | 숫자는 오른쪽 맞춤, 결론 행만 6px 윗줄이나 주황 숫자 |
| 일정 | 가로축은 달, 카라비너는 날짜, 로프 구간은 작업 기간 | 구간 위에 작업, 아래에 담당. 결정일에만 테이프 |
| 단계 | 계단처럼 높아지는 벽면 3~5개 | 실제 순서가 있을 때만 씀. 순서가 없으면 같은 높이로 둠 |
- 차트가 필요 없는 주제: 02의 꺾인 벽면을 2~4개로 나눠 면마다 주장 하나와 근거 두 줄을 적는다. 작은 그림은 빼고 글자를 1.5cqw로 키운다. 벽면마다 홀드 하나를 두되 크기를 같게 해 값으로 읽히지 않게 한다.
- 숫자가 거의 없는 주제: 있는 숫자 하나를 06 왼쪽 위처럼 크게 쓰거나, 10처럼 왼쪽에 결론과 할 일, 오른쪽에 큰 홀드를 둔다. 빈칸을 채우려고 숫자를 지어내지 않는다. 다만 사용자가 가상 예시를 원하거나 주제만 준 경우에는 가안임을 밝히고 넣는다.
- 매출 전 단계의 팀: 06에 매출 대신 시험 고객 수, 대기 신청, 재사용률 가운데 실제로 잰 하나를 쓴다. 측정한 달이 5개보다 적으면 05의 막대 비교로 바꾼다.
- 데모데이가 아닌 발표: 분기 성과는 02, 06, 08, 10을 쓰고 09의 로프는 예산 배정으로 읽힌다.

## 7. 작업 절차
1. 청중, 요청 금액, 발표 시간을 정한다. 없으면 투자자 청중, 5분 발표로 가정한다.
2. 숫자 원장을 만든다. 합계, 비율, 증감률, 고객 수와 매출의 관계, 날짜와 요일을 맞춘다.
3. 장마다 결론을 한 문장으로 쓰고 3절에서 형식을 고른다.
4. `DATA`를 채우고 5.2의 표를 따라 HTML과 `word()`의 글을 바꾼다.
5. 표지 제목의 줄 수와 길이를 본다. 한 줄이 8자를 넘으면 `.summit-ttl`을 9cqw까지 줄인다. 그보다 길면 제목을 줄인다.
6. 주황이 결론 한 곳인지, 홀드 수와 높이가 데이터와 맞는지 확인한다.
7. 9절 점검표를 통과한 뒤 완성본을 낸다.

## 8. 자주 하는 실수
- 홀드를 장식으로 흩뿌리기. 표지와 마무리 밖에서는 홀드 하나가 데이터 하나다.
- 모든 홀드를 주황으로 칠하기. 결론이 보이지 않는다.
- 홀드를 같은 `seed`로 그려 도장처럼 보이게 하기.
- 시장 벽면의 한 변을 값에 비례시키기. 넓이가 제곱으로 과장된다.
- 구멍 격자 위에 글자를 그대로 얹기. `skip`으로 자리를 비운다.
- 밝은 벽 위에 `#F2612A` 글자를 쓰기. 대비가 모자라므로 `--route`나 `--route-ink`를 쓴다.
- 제목과 본문에 등반 비유를 넣기.
- `DATA`만 고치고 02, 제목, 마무리의 숫자를 그대로 두기.
- 제품이 바뀌었는데 05에 금형 그림을 남기기.
- 요청 금액만 있고 용도와 중간 기준이 없기.

## 9. 출력 계약과 점검표
- 기본 출력은 완성된 단일 HTML 하나다. 외부 요청은 Pretendard CDN뿐이다. 외부 이미지와 차트 라이브러리를 쓰지 않는다.
- 답변은 HTML 전체와 한두 줄 요약이다. 가안으로 넣은 숫자와 이름을 요약에 적는다. 중간에 멈춰 확인을 구하지 않는다.
- 답변이 길어 끊기면 끊긴 곳부터 이어서 `</html>`까지 낸다. 일부를 생략 표시로 대신하지 않는다.
- 답변은 높임말로, 슬라이드 글은 `~함`, `~임`으로 쓴다.

점검표:

1. 장이 모두 보이고 첫 장에만 `active`가 있는가.
2. 제목, 부제, 콘텐츠의 위치가 본문 장마다 같은가. 제목은 한 줄인가.
3. 15px보다 작은 본문 글자와 12px보다 작은 주석이 없는가.
4. 글자가 잘리거나 겹치지 않는가. 구멍이 글자를 가리지 않는가.
5. 막대와 벽 높이가 0에서 시작하고 값에 비례하는가.
6. 홀드 수가 데이터와 같은가. 08은 값 ÷ 4가 정수인가.
7. 비율의 합이 100%이고 합계가 다른 장과 같은가.
8. 날짜와 요일이 맞는가. 연도가 섞이지 않았는가.
9. 주황이 결론에만 있는가. 새 색과 새 글꼴이 없는가.
10. 수치가 있는 장에 `출처:`가 있는가.
11. em dash, en dash, 느낌표, 과장어, 등반 비유가 없는가.
12. 본보기의 회사 이름과 금형 이야기가 남아 있지 않은가.
13. 슬라이드 안에 쪽 번호가 없는가. 오른쪽 아래가 비어 있는가.
14. 넘김 키와 인쇄가 정상인가.

## 10. PPTX 출력 모드
- `python-pptx`로 만들고 크기는 13.333 × 7.5인치다. 1600×900의 120px이 1인치다. 슬라이드를 통째로 이미지로 넣지 않는다.
- 글꼴은 Pretendard이고 latin과 ea에 함께 지정한다. px에 0.6을 곱하면 pt다. 제목 28pt, 부제 14.5pt, 표지 제목 104pt, 본문 11~15pt, 출처 7.5pt다. 설치되지 않은 기기에서는 다른 글꼴로 보인다고 알린다.
- 색은 2.1의 값을 `RGBColor`로 옮긴다. 벽면은 `FreeformBuilder` 사각형이고 테두리는 없다. 구멍은 지름 0.05인치 원이며 한 면에 60개를 넘기지 않는다.
- 홀드는 9~12개 점의 자유형을 세 겹 겹쳐 묶는다. 모양 6개를 만들어 복제하고 회전값을 바꾼다. 로프는 굵은 곡선 연결선이고 카라비너는 둥근 사각형 테두리다.

| 장 | 편집할 수 있게 만드는 법 |
|---|---|
| 03 | 누적 세로 막대 기본 차트(계열 4개)와 기본 표. 옆모습의 기울기는 막대 뒤 벽면으로만 나타냄 |
| 04 | 홀드 도형 120개를 집단별로 묶고 정지 시간은 텍스트 상자로 둠 |
| 05 | 묶은 세로 막대 기본 차트(전, 후)와 제품 도형 묶음 |
| 06 | 꺾은선 기본 차트. 표식은 원형 14pt 주황, 선은 흰색 3pt. 데이터 라벨을 켜고 뒤에 벽면 도형을 둠 |
| 07 | 넓이가 비례하는 자유형 셋과 기본 표 |
| 08 | 세로 막대 기본 차트(최댓값 100)와 기본 표. 마지막 항목만 주황 |
| 09 | 100% 누적 가로 막대 기본 차트와 기본 표. 로프는 막대 위 도형으로 얹음 |
| 01, 02, 10 | 도형과 텍스트 상자 |
- 차트의 숫자는 엑셀 데이터에 넣어 사용자가 고칠 수 있게 한다. 격자선은 옅게 두고 범례 대신 항목 이름을 직접 적는다.
- 파일 이름은 `climb-wall-<주제>.pptx`다. 4절과 9절을 똑같이 적용한다.

## 11. 우선순위
1. 사용자가 준 사실과 숫자
2. 값에 비례하는 그림과 읽히는 글자
3. 이 문서의 디자인 시스템
4. 사용자의 취향 요청
5. 본보기의 구성과 순서

사용자가 색이나 구성을 바꿔 달라고 분명히 말하면 그 부분만 바꾼다. 16:9 무대, 조작 막대, 값에 비례하는 식, 강조색 하나라는 원칙은 그대로 둔다.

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
<title>데모데이 피치 - AI ROASTING</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css">
<style>
:root { --concrete: #D9DBDC; --ply: #E7E8E8; --ply-shade: #C6CACC; --ply-deep: #AEB3B7; --ink: #24272B; --wall: #2E3237; --wall-lit: #41474E; --muted: #4C5258; --chalk: #F6F6F4; --route: #DB4500; --route-ink: #9A2F00; --route-lit: #F2612A; --face-font: 'Pretendard Variable', Pretendard, system-ui, sans-serif; }
*, .slide svg { box-sizing: border-box; }
body { margin: 0; background: var(--concrete); color: var(--ink); font-family: var(--face-font); font-variant-numeric: tabular-nums; word-break: keep-all; }
h1, h2, p, dl, dd, dt, ol, li { margin: 0; padding: 0; }
.slide { position: absolute; inset: 0; opacity: 0; visibility: hidden; overflow: hidden; background: var(--concrete); }
.slide.active { opacity: 1; visibility: visible; }
.slide.night { background: var(--wall); color: var(--chalk); }
.gym { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
.climb-ttl { position: absolute; left: 5cqw; right: 5cqw; top: 6.4cqh; font-size: 2.9cqw; line-height: 1.16; font-weight: 800; letter-spacing: -0.03em; white-space: nowrap; }
.climb-sub { position: absolute; left: 5cqw; right: 5cqw; top: 13.6cqh; font-size: 1.5cqw; line-height: 1.25; font-weight: 700; letter-spacing: -0.015em; white-space: nowrap; }
.pitch { position: absolute; left: 5cqw; right: 5cqw; top: 22.2cqh; bottom: 6.9cqh; }
.pitch > svg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; overflow: visible; }
.beta { position: absolute; left: 5cqw; bottom: 2.7cqh; width: 74cqw; font-size: 0.8cqw; line-height: 1.35; font-weight: 500; color: var(--muted); }
.night .beta, .beta.on-dark { color: #C9CDD0; }
.summit-top { position: absolute; left: 5cqw; top: 6.6cqh; display: flex; align-items: flex-start; gap: 4.714cqw; white-space: nowrap; }
.summit-name { font-size: 1.75cqw; font-weight: 800; letter-spacing: -0.01em; }
.summit-date { margin-top: 0.45cqh; font-size: 1.3cqw; font-weight: 600; color: var(--muted); }
.summit-ttl { position: absolute; left: 4.6cqw; top: 12.6cqh; font-variant-numeric: proportional-nums; font-size: 10.8cqw; line-height: 1.08; font-weight: 900; letter-spacing: -0.055em; white-space: nowrap; }
.summit-sub { position: absolute; left: 5cqw; top: 57.4cqh; font-size: 1.6cqw; line-height: 1.4; font-weight: 700; letter-spacing: -0.015em; }
.facets { display: block; }
.facet { position: absolute; top: 4.6cqh; color: var(--ink); }
.facet dt { font-size: 1.35cqw; font-weight: 800; }
.facet .lift { font-variant-numeric: proportional-nums; font-size: 5cqw; line-height: 1.12; font-weight: 900; letter-spacing: -0.05em; margin-top: 0.7cqh; white-space: nowrap; }
.facet .lift small { font-size: 1.7cqw; font-weight: 800; letter-spacing: -0.02em; margin-left: 0.3cqw; }
.facet .say { font-size: 1.2cqw; line-height: 1.5; font-weight: 600; margin-top: 1.4cqh; }
.facet.top-out { color: var(--chalk); }
.facet.top-out .lift { color: var(--route-lit); }
.crux { position: absolute; left: 5cqw; top: 13cqh; width: 56cqw; font-size: 4.3cqw; line-height: 1.2; font-weight: 900; letter-spacing: -0.045em; }
.crux-sub { position: absolute; left: 5cqw; top: 33.8cqh; font-size: 1.5cqw; line-height: 1.45; font-weight: 600; color: #D6D9DB; }
.moves { position: absolute; left: 5cqw; top: 48cqh; width: 52cqw; list-style: none; }
.moves li { display: grid; grid-template-columns: 13.6cqw 1fr; column-gap: 1.6cqw; align-items: baseline; padding: 2.1cqh 0; border-top: 2px solid #626970; }
.moves .day { font-size: 1.75cqw; font-weight: 800; }
.moves .act { font-size: 1.5cqw; font-weight: 700; line-height: 1.35; }
.moves .act span { display: block; font-size: 1.1cqw; font-weight: 500; color: #D6D9DB; margin-top: 0.4cqh; }
@media print { .slide { position: relative; inset: auto; width: 1600px; height: 900px; opacity: 1; visibility: visible; break-after: page; break-inside: avoid; } .slide:last-of-type { break-after: auto; } }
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
  <svg class="gym" id="cover-wall" viewBox="0 0 1600 900" role="img" aria-label="각도가 다른 암벽 위로 주황 홀드 루트가 왼쪽 아래에서 오른쪽 위로 이어지는 그림"></svg>
  <div class="summit-top">
    <p class="summit-name">모루결</p>
    <p class="summit-date">데모데이 투자 발표 · 2026년 11월 26일(목)</p>
  </div>
  <h1 class="summit-ttl">금형 교체<br>알림 서비스</h1>
  <p class="summit-sub">공장 42곳이 쓰는 서비스로 12억 원 투자를 요청함</p>
</section>
<section class="slide" data-id="summary">
  <svg class="gym" id="summary-wall" viewBox="0 0 1600 900" aria-hidden="true"></svg>
  <h2 class="climb-ttl" data-hd="title">고객 공장을 250곳으로 늘리기 위해 12억 원을 요청함</h2>
  <p class="climb-sub" data-hd="sub">문제, 효과, 성과, 투자 요청의 핵심 수치(2026년 10월 말 기준)</p>
  <dl class="pitch facets" data-hd="body">
    <div class="facet" style="left:0;width:18.6cqw"><dt>문제</dt><dd class="lift">13.2<small>시간</small></dd><dd class="say">공장 한 곳이 금형 고장으로<br>매월 멈추는 시간임</dd></div>
    <div class="facet" style="left:26cqw;width:19cqw"><dt>효과</dt><dd class="lift">67<small>% 감소</small></dd><dd class="say">3개월 이상 쓴 공장 24곳의<br>금형 고장 정지 감소율임</dd></div>
    <div class="facet" style="left:51cqw;width:20cqw"><dt>성과</dt><dd class="lift">2,520<small>만 원</small></dd><dd class="say">2026년 10월 월 반복 매출로<br>1월 240만 원의 10.5배임</dd></div>
    <div class="facet top-out" style="left:73.2cqw;width:16.8cqw"><dt>투자 요청</dt><dd class="lift">12<small>억 원</small></dd><dd class="say">2027년 12월 말까지<br>고객 공장 250곳을 확보함</dd></div>
  </dl>
  <p class="beta" style="color:var(--ink)">출처: 모루결 공장 방문 조사(2026년 2~3월, 120곳), 모루결 고객 운영 기록(2026년 8~10월), 모루결 매출 원장(2026년 1~10월)</p>
</section>
<section class="slide" data-id="problem">
  <h2 class="climb-ttl" data-hd="title">공장 정지 월 22시간 중 13.2시간이 금형 고장 때문임</h2>
  <p class="climb-sub" data-hd="sub">원인별 월평균 정지 시간과 손실액(공장 1곳 기준, 2026년 2~3월 조사)</p>
  <div class="pitch" data-hd="body"><svg id="problem-wall" viewBox="0 0 1440 638" role="img" aria-label="정지 시간을 암벽 옆모습의 높이로 나타낸 그림과 원인별 표"></svg></div>
  <p class="beta">주: 손실액은 정지 1시간당 45만 원으로 계산함. 출처: 모루결 공장 방문 조사(2026년 2~3월, 직원 20~200명 사출·프레스 공장 120곳)</p>
</section>
<section class="slide" data-id="cause">
  <h2 class="climb-ttl" data-hd="title">공장 120곳 중 54곳은 금형 타수를 기록하지 않음</h2>
  <p class="climb-sub" data-hd="sub">타수 기록 방식별 공장 수와 월 금형 고장 정지 시간(2026년 2~3월 조사)</p>
  <div class="pitch" data-hd="body"><svg id="cause-wall" viewBox="0 0 1440 638" role="img" aria-label="공장 한 곳을 홀드 한 개로 표시한 120개 홀드 벽"></svg></div>
  <p class="beta">주: 타수는 금형이 제품을 찍은 횟수임. 네 집단의 가중평균은 13.2시간임. 출처: 모루결 공장 방문 조사(2026년 2~3월, 120곳)</p>
</section>
<section class="slide" data-id="product">
  <h2 class="climb-ttl" data-hd="title">타수 센서 도입 후 금형 고장 정지가 67% 감소함</h2>
  <p class="climb-sub" data-hd="sub">제품 작동 방식과 도입 전후 월평균 금형 고장 정지 시간(고객 공장 24곳)</p>
  <div class="pitch" data-hd="body"><svg id="product-wall" viewBox="0 0 1440 638" role="img" aria-label="금형에 붙인 타수 센서와 교체 알림 화면, 도입 전후 정지 시간 비교"></svg></div>
  <p class="beta">주: 도입 전은 계약 직전 3개월, 도입 후는 2026년 8~10월 평균임. 출처: 모루결 고객 운영 기록(3개월 이상 사용한 공장 24곳)</p>
</section>
<section class="slide night" data-id="traction">
  <svg class="gym" id="traction-back" viewBox="0 0 1600 900" aria-hidden="true"></svg>
  <h2 class="climb-ttl" data-hd="title">월 반복 매출이 10월 2,520만 원으로 1월의 10.5배임</h2>
  <p class="climb-sub" data-hd="sub">월 반복 매출과 월말 고객 공장 수(만 원, 곳, 2026년 1~10월)</p>
  <div class="pitch" data-hd="body"><svg id="traction-wall" viewBox="0 0 1440 638" role="img" aria-label="월 매출을 홀드 높이로 표시한 상승 루트"></svg></div>
  <p class="beta">주: 월 반복 매출은 관리 금형 수에 금형당 월 1만 원을 곱한 값임. 출처: 모루결 매출 원장(2026년 1~10월)</p>
</section>
<section class="slide" data-id="market">
  <h2 class="climb-ttl" data-hd="title">우선 공략할 중소 공장 시장은 연 648억 원 규모임</h2>
  <p class="climb-sub" data-hd="sub">대상 범위별 연간 이용료 시장 크기(억 원, 2026년 10월 자체 추정)</p>
  <div class="pitch" data-hd="body"><svg id="market-wall" viewBox="0 0 1440 638" role="img" aria-label="시장 크기를 벽면 넓이로 나타낸 그림"></svg></div>
  <p class="beta">주: 공장당 금형 60개, 금형당 연 이용료 12만 원을 적용함. 출처: 모루결 시장 추정(2026년 10월)</p>
</section>
<section class="slide" data-id="rivals">
  <h2 class="climb-ttl" data-hd="title">모루결의 타수 일치율은 96%로 네 방식 중 가장 높음</h2>
  <p class="climb-sub" data-hd="sub">관리 방식별 실제 타수 대비 기록 일치율(%, 2026년 9월 시험)</p>
  <div class="pitch" data-hd="body"><svg id="rivals-wall" viewBox="0 0 1440 638" role="img" aria-label="관리 방식별 일치율을 루트 높이로 비교한 그림"></svg></div>
  <p class="beta">주: 월 비용은 금형 60개 공장 기준이며 기록 인건비를 포함함. 출처: 모루결 비교 시험(2026년 9월, 금형 40개, 4주)</p>
</section>
<section class="slide" data-id="funds">
  <h2 class="climb-ttl" data-hd="title">투자금 12억 원 중 9억 원을 제품과 영업에 배정함</h2>
  <p class="climb-sub" data-hd="sub">용도별 투자금 배정과 분기 말 고객 공장 목표(억 원, 곳, 2027년 1~12월)</p>
  <div class="pitch" data-hd="body"><svg id="funds-wall" viewBox="0 0 1440 638" role="img" aria-label="투자금 용도를 로프 구간 길이로 나타낸 그림과 분기별 목표"></svg></div>
  <p class="beta">주: 월 반복 매출 목표는 고객 공장 수에 공장당 60만 원을 곱한 값임. 출처: 모루결 2027년 사업 계획(2026년 11월)</p>
</section>
<section class="slide night" data-id="close" data-hd-skip>
  <svg class="gym" id="close-wall" viewBox="0 0 1600 900" aria-hidden="true"></svg>
  <h2 class="crux">12억 원으로 고객 공장을<br>250곳까지 늘릴 계획임</h2>
  <p class="crux-sub">2027년 12월 월 반복 매출 목표는 1억 5,000만 원으로 2026년 10월의 약 6배임</p>
  <ol class="moves">
    <li><b class="day">12월 3일(목)</b><p class="act">실사 자료 공개<span>매출 원장, 고객 계약서, 센서 시험 성적서를 제공함</span></p></li>
    <li><b class="day">12월 10일(목)</b><p class="act">고객 공장 방문<span>도입 공장 2곳에서 센서와 알림 화면을 확인함</span></p></li>
    <li><b class="day">12월 18일(금)</b><p class="act">투자 참여 의사 접수 마감<span>참여 금액과 조건을 서면으로 접수함</span></p></li>
  </ol>
  <p class="beta">출처: 모루결 매출 원장(2026년 10월), 모루결 2027년 사업 계획(2026년 11월). 일정은 2026년 기준임</p>
</section>
</div>
<script>
/* 숫자는 모두 DATA에서 고친다. 단위와 지원 범위는 줄 끝 주석에 있다. */
const DATA = {
  costPerHour: 45, // 정지 1시간당 손실, 만 원
  fee: 60, // 공장당 월 이용료, 만 원
  stops: [['금형 고장', 13.2], ['자재 대기', 4.4], ['설비 고장', 3.3], ['기타', 1.1]], // 월 시간, 아래부터 쌓음, 3~5개
  records: [['기록하지 않음', 54, 16.0], ['종이 대장', 48, 12.0], ['엑셀', 12, 9.0], ['자동 집계', 6, 6.0]], // 이름, 공장 수(한 열에 6곳), 월 고장 정지 시간
  unit: { stop: '시간', time: '시간', client: '고객 공장', count: '곳', sales: '월 반복 매출' }, // stop은 stops와 records, time은 effect의 단위
  effect: { before: 13.8, after: 4.6, names: ['도입 전', '도입 후'] }, // unit.time 단위
  phone: { now: 48800, limit: 50000 }, // 타수
  growth: { year: 2026, note: '누적 계약 44곳 중 해지 2곳', months: ['1월', '2월', '3월', '4월', '5월', '6월', '7월', '8월', '9월', '10월'], sales: [240, 350, 490, 650, 880, 1130, 1420, 1760, 2110, 2520], shops: [4, 6, 8, 11, 15, 19, 24, 29, 35, 42] }, // 만 원, 곳, 6~12개월
  market: [['국내 전체 공장', 24000], ['직원 20~200명 공장', 9000], ['3년 확보 목표', 900]], // 공장 수, 큰 것부터 3개
  feePerYear: 720, // 공장당 연 이용료, 만 원
  rivals: [['종이 대장', 48, '12만 원', '없음'], ['엑셀 관리', 60, '18만 원', '2주'], ['설비 감시 시스템', 80, '140만 원', '3개월'], ['모루결', 96, '60만 원', '1일']], // 이름, 일치율(4의 배수), 월 비용, 설치 기간
  funds: [['제품 개발', 4.8, '알림 정확도 개선, 개발 인력 4명'], ['영업과 설치', 4.2, '영업 3명, 설치 3명 채용'], ['센서 재고', 1.8, '센서 1만 5,000개'], ['운영', 1.2, '사무실, 인증']], // 억 원, 합계 12
  check: '6월 말 고객 공장이 100곳 미만이면 하반기 영업 채용을 보류하고 투자금 집행 계획을 다시 정함', // 중간 기준
  goals: [['3월 말', 80], ['6월 말', 125], ['9월 말', 185], ['12월 말', 250]] // 2027년 분기 말 고객 공장
};
const TONE = { route: ['#A33300', '#DB4500', '#F0672A'], dark: ['#1B1E21', '#3B4147', '#5A6168'], mid: ['#555C63', '#7E858C', '#9DA3A8'], pale: ['#8E959A', '#B9BEC2', '#D8DBDC'], chalk: ['#A8ADB1', '#E3E5E5', '#FAFAF8'] };
const C = { concrete: '#D9DBDC', ply: '#E7E8E8', shade: '#C6CACC', deep: '#AEB3B7', ink: '#24272B', wall: '#2E3237', lit: '#41474E', muted: '#4C5258', chalk: '#F6F6F4', route: '#DB4500', routeInk: '#9A2F00' };
const svgOf = id => document.getElementById(id);
const toward = t => { const end = (t.charCodeAt(t.length - 1) - 0xAC00) % 28; return end && end !== 8 ? '으로' : '로'; };
const won = n => n.toLocaleString('ko-KR');

function put(parent, name, attrs) {
  const node = document.createElementNS('http://www.w3.org/2000/svg', name);
  for (const key in attrs) node.setAttribute(key, attrs[key]);
  parent.appendChild(node);
  return node;
}
/* 글자: size는 viewBox 단위이고 본문 그림에서는 1600×900의 px과 같다 */
function word(parent, x, y, str, size, o = {}) {
  const node = put(parent, 'text', { x, y, 'font-size': size, 'font-weight': o.w || 600, fill: o.c || C.ink, 'text-anchor': o.a || 'start', 'letter-spacing': size > 30 ? '-0.04em' : '-0.015em' });
  node.textContent = str;
  if (size > 30) node.setAttribute('style', 'font-variant-numeric:proportional-nums');
  if (o.unit) { const u = put(node, 'tspan', { dx: size * 0.06 + 4, 'font-size': o.unitSize || size * 0.45, 'font-weight': 800, 'letter-spacing': '-0.02em' }); u.textContent = o.unit; }
  return node;
}
const shape = pts => pts.map(p => p.map(v => +v.toFixed(1)).join(',')).join(' ');
const poly = (parent, pts, fill, more = {}) => put(parent, 'polygon', { points: shape(pts), fill, ...more });
const dash = (parent, x1, y1, x2, y2, color, width = 2, more = {}) => put(parent, 'line', { x1, y1, x2, y2, stroke: color, 'stroke-width': width, ...more });
function dice(seed) { let s = seed * 7919 + 13; return () => (s = (s * 48271) % 2147483647) / 2147483647; }

/* 글자가 놓일 네모([왼, 위, 오른, 아래]) 안에는 구멍과 결을 그리지 않는다 */
const clearOf = (...boxes) => p => boxes.some(b => p[0] > b[0] && p[0] < b[2] && p[1] > b[1] && p[1] < b[3]);
/* 벽면: 네 꼭짓점(왼위, 오위, 오아래, 왼아래) 안에 합판 결, 이음선, 나사 구멍 격자를 원근에 맞춰 놓는다 */
function wallFace(parent, quad, o) {
  const at = (u, v) => [0, 1].map(k => (1 - v) * ((1 - u) * quad[0][k] + u * quad[1][k]) + v * ((1 - u) * quad[3][k] + u * quad[2][k]));
  const g = put(parent, 'g', {}); poly(g, quad, o.fill);
  const rnd = dice(o.seed || 3), mark = o.mark || '#24272B';
  for (let k = 0; k < (o.grain || 0); k++) {
    const v = (k + rnd()) / o.grain, u0 = rnd() * 0.5, u1 = u0 + 0.2 + rnd() * 0.3, a = at(u0, v), b = at((u0 + u1) / 2, Math.min(1, v + 0.012)), c = at(u1, v);
    if (o.skip && [a, b, c].some(o.skip)) continue;
    put(g, 'path', { d: `M${a}Q${b} ${c}`, fill: 'none', stroke: mark, 'stroke-width': 1.2, opacity: 0.1 });
  }
  (o.joints || []).forEach(([axis, t]) => { const a = axis === 'u' ? at(t, 0) : at(0, t), b = axis === 'u' ? at(t, 1) : at(1, t); dash(g, a[0], a[1], b[0], b[1], mark, 1.6, { opacity: 0.28 }); });
  const r = o.hole || 3.4;
  for (let i = 0; i < (o.cols || 0); i++) for (let j = 0; j < o.rows; j++) {
    const p = at((i + 0.5) / o.cols, (j + 0.5) / o.rows);
    if (o.skip && o.skip(p)) continue;
    put(g, 'circle', { cx: p[0].toFixed(1), cy: p[1].toFixed(1), r, fill: mark, opacity: o.dim || 0.42 });
  }
  return at;
}
/* 홀드: 씨앗값마다 윤곽이 다른 덩어리. 반지름 r, 가로 비율 sx, 기울기 tilt, 색조 tone */
function outline(r, seed, sx, tilt) {
  const rnd = dice(seed), n = 9, pts = [];
  for (let k = 0; k < n; k++) {
    const a = k / n * Math.PI * 2 + (rnd() - 0.5) * 0.3, m = r * (0.84 + rnd() * 0.28), x = Math.cos(a) * m * sx, y = Math.sin(a) * m / Math.sqrt(sx), t = tilt * Math.PI / 180;
    pts.push([x * Math.cos(t) - y * Math.sin(t), x * Math.sin(t) + y * Math.cos(t)]);
  }
  let d = `M${pts[0].map(v => v.toFixed(1))}`;
  pts.forEach((p, k) => {
    const q = pts[(k + 1) % n], before = pts[(k + n - 1) % n], after = pts[(k + 2) % n];
    d += `C${[0, 1].map(i => (p[i] + (q[i] - before[i]) / 6).toFixed(1))} ${[0, 1].map(i => (q[i] - (after[i] - p[i]) / 6).toFixed(1))} ${q.map(v => v.toFixed(1))}`;
  });
  return d + 'Z';
}
function hold(parent, x, y, r, o = {}) {
  const [low, body, top] = TONE[o.tone || 'mid'], seed = o.seed || 1, d = outline(r, seed, o.sx || 1, o.tilt || 0), g = put(parent, 'g', { transform: `translate(${x.toFixed(1)} ${y.toFixed(1)})` });
  const layer = (fill, k, dx, dy, op = 1) => put(g, 'path', { d, fill, opacity: op, transform: `translate(${(dx * r).toFixed(1)} ${(dy * r).toFixed(1)}) scale(${k})` });
  layer('#0E1012', 1.02, 0.14, 0.2, 0.26);
  layer(low, 1, 0, 0);
  layer(body, 0.9, -0.04, -0.08);
  if (r > 12) layer(top, 0.56, -0.15, -0.24, 0.85);
  if (r > 44) {
    layer(body, 0.42, -0.1, -0.13);
    const rnd = dice(seed + 40);
    for (let k = 0; k < 26; k++) { const a = rnd() * 6.28, m = (0.3 + rnd() * 0.45) * r; put(g, 'circle', { cx: (Math.cos(a) * m * (o.sx || 1)).toFixed(1), cy: (Math.sin(a) * m).toFixed(1), r: (r * (0.008 + rnd() * 0.012)).toFixed(1), fill: rnd() > 0.5 ? low : top, opacity: 0.7 }); }
  }
  const b = Math.max(2.2, r * 0.15);
  put(g, 'circle', { cx: 0, cy: 0, r: b, fill: '#17191C' });
  if (r > 20) {
    put(g, 'circle', { cx: 0, cy: 0, r: b * 0.74, fill: '#A9AFB4' });
    poly(g, [0, 1, 2, 3, 4, 5].map(k => [Math.cos(k * 1.0472) * b * 0.4, Math.sin(k * 1.0472) * b * 0.4]), '#17191C');
  }
  return g;
}
/* 표시 테이프: 양 끝을 비스듬히 뜯은 흰 띠. 출발과 도착, 최댓값에만 붙인다 */
function tape(parent, x, y, label, o = {}) {
  const w = o.width || label.length * 19 + 34, h = 34, g = put(parent, 'g', { transform: `translate(${x} ${y}) rotate(${o.turn || 0})` });
  poly(g, [[5, 0], [w, 0], [w - 6, h * 0.35], [w - 1, h * 0.65], [w - 7, h], [0, h], [6, h * 0.6], [1, h * 0.3]], o.fill || C.chalk);
  word(g, w / 2, 24, label, 19, { w: 800, a: 'middle', c: o.color || C.ink });
}
/* 로프: 굵은 심 위에 꼬임 무늬를 얹는다 */
function rope(parent, d, o = {}) {
  const t = o.thick || 12;
  put(parent, 'path', { d, fill: 'none', stroke: '#17191C', 'stroke-width': t + 4, 'stroke-linecap': 'round', opacity: 0.9 });
  put(parent, 'path', { d, fill: 'none', stroke: o.color || '#ECEDEC', 'stroke-width': t, 'stroke-linecap': 'round' });
  put(parent, 'path', { d, fill: 'none', stroke: o.twist || '#7E858C', 'stroke-width': t, 'stroke-dasharray': '3 11', opacity: 0.75 });
}
/* 연결 고리: 벽 볼트판과 카라비너. (x, y)는 로프가 지나는 점 */
function clip(parent, x, y, k = 1, tint = '#6C737A') {
  const g = put(parent, 'g', { transform: `translate(${x} ${y}) scale(${k})` });
  put(g, 'path', { d: 'M-13 -80h26l5 30q-18 15 -36 0z', fill: '#9DA3A8', stroke: '#17191C', 'stroke-width': 2.5 });
  put(g, 'circle', { cx: 0, cy: -67, r: 6, fill: '#17191C' });
  put(g, 'path', { d: 'M-10 -46q12 -14 21 0l6 34q2 24 -17 24t-18 -22z', fill: 'none', stroke: '#17191C', 'stroke-width': 11 });
  put(g, 'path', { d: 'M-10 -46q12 -14 21 0l6 34q2 24 -17 24t-18 -22z', fill: 'none', stroke: tint, 'stroke-width': 6 });
  dash(g, 11, -42, 16, -12, '#ECEDEC', 4);
}

(function coverWall() {
  const s = svgOf('cover-wall'), a = [1090, 0], b = [960, 560], c = [0, 655], d = [600, 900], e = [1240, 900], f = [1600, 350];
  const inText = p => p[0] < 1060 && p[1] > 40 && p[1] < 590;
  wallFace(s, [[0, 0], a, b, c], { fill: C.ply, cols: 14, rows: 8, grain: 34, joints: [['v', 0.62]], hole: 4, seed: 5, skip: inText });
  wallFace(s, [a, [1600, 0], f, b], { fill: C.wall, cols: 8, rows: 7, mark: '#0D0F11', dim: 0.8, hole: 4.6, joints: [['u', 0.5]] });
  wallFace(s, [c, b, d, [0, 900]], { fill: C.deep, cols: 12, rows: 4, grain: 16, hole: 4.6, seed: 8 });
  wallFace(s, [b, f, e, d], { fill: '#1D2023', cols: 9, rows: 6, mark: '#5A6168', dim: 0.7, hole: 4.2 });
  poly(s, [f, [1600, 900], e], '#59616A');
  wallFace(s, [[1240, 340], [1600, 340], [1600, 900], [1240, 900]], { fill: 'none', cols: 6, rows: 9, mark: '#17191C', dim: 0.6, hole: 4.6, skip: p => p[0] < 1612 - (p[1] - 350) * 360 / 550 });
  [[a, b], [c, b], [b, d], [b, f], [f, e]].forEach(([p, q]) => { dash(s, p[0], p[1], q[0], q[1], '#0D0F11', 5, { opacity: 0.55 }); dash(s, p[0] - 2, p[1] - 3, q[0] - 2, q[1] - 3, '#FFFFFF', 2, { opacity: 0.45 }); });
  [[1190, 90, 40, 'mid', 4, 1.2], [1530, 250, 34, 'mid', 9, 1], [1010, 790, 46, 'mid', 12, 1.3], [1330, 560, 52, 'mid', 15, 1], [1440, 740, 44, 'dark', 21, 1.4], [860, 835, 30, 'dark', 23, 1], [400, 848, 34, 'dark', 25, 1.4], [60, 700, 26, 'dark', 27, 1], [1190, 700, 28, 'mid', 31, 1.5], [1560, 520, 30, 'dark', 33, 1]].forEach(([x, y, r, tone, seed, sx]) => hold(s, x, y, r, { tone, seed, sx, tilt: seed * 23 }));
  rope(s, 'M1452 128C1500 300 1405 420 1452 590S1560 800 1520 920', { thick: 13 });
  const way = [[140, 790, 72, 1.25, -12], [330, 706, 58, 1, 20], [540, 752, 66, 1.35, 8], [720, 640, 70, 1, 0], [905, 660, 56, 1.3, -24], [1060, 540, 82, 1.1, 14], [1215, 420, 64, 1.35, -30], [1235, 262, 60, 1, 0], [1385, 300, 46, 1.2, 20], [1452, 100, 96, 1.2, -16]];
  way.forEach(([x, y, r, sx, tilt], k) => hold(s, x, y, r, { tone: 'route', seed: k + 51, sx, tilt }));
  tape(s, 200, 850, '출발', { turn: -7 }); tape(s, 1262, 32, '완등', { turn: 9 });
})();

(function summaryWall() {
  const s = svgOf('summary-wall'), up = [0, 470, 836, 1222, 1600], dn = [0, 426, 878, 1186, 1600], top = [232, 200, 236, 200, 226], fills = [C.ply, C.shade, '#D2D5D6', C.wall];
  fills.forEach((fill, k) => wallFace(s, [[up[k], top[k]], [up[k + 1], top[k + 1]], [dn[k + 1], 900], [dn[k], 900]], { fill, cols: 7, rows: 12, hole: 2.8, dim: k === 3 ? 0.9 : 0.24, mark: k === 3 ? '#121416' : C.ink, seed: k + 2, grain: k === 3 ? 0 : 14, skip: p => p[1] < 470 || p[1] > 780 }));
  [1, 2, 3].forEach(k => dash(s, up[k], top[k], dn[k], 900, '#FFFFFF', 3, { opacity: 0.7 }));
  const base = 812, foot = 762, tall = 220, share = Math.round(DATA.stops[0][1] / DATA.stops.reduce((t, v) => t + v[1], 0) * 10);
  for (let k = 0; k < 10; k++) hold(s, 116 + (k % 4) * 74, 726 - Math.floor(k / 4) * 74, 29, { tone: k < share ? 'dark' : 'pale', seed: k + 5 });
  word(s, 80, base, `정지 시간의 ${Math.round(DATA.stops[0][1] / DATA.stops.reduce((t, v) => t + v[1], 0) * 100)}%가 ${DATA.stops[0][0]}`, 18, { w: 700 });
  const unit = tall / DATA.effect.before, two = (x, v, fill, name) => { const h = v * unit; poly(s, [[x, foot], [x + 116, foot], [x + 116, foot - h], [x, foot - h + 12]], fill); word(s, x + 58, foot - h - 12, v.toFixed(1) + DATA.unit.time, 26, { w: 800, a: 'middle' }); word(s, x + 58, base, name, 18, { w: 700, a: 'middle' }); };
  two(496, DATA.effect.before, '#7E858C', DATA.effect.names[0]); two(642, DATA.effect.after, C.ink, DATA.effect.names[1]);
  const m = DATA.growth.sales, pts = m.map((v, k) => [912 + k * 252 / (m.length - 1), foot - v / Math.max(...m) * tall]);
  put(s, 'polyline', { points: shape(pts), fill: 'none', stroke: C.ink, 'stroke-width': 3 });
  pts.forEach((p, k) => hold(s, p[0], p[1], k === m.length - 1 ? 22 : 12, { tone: 'dark', seed: k + 3 }));
  word(s, 896, base, `${DATA.growth.year}년 ${parseInt(DATA.growth.months[0])}~${DATA.growth.months.at(-1)} ${DATA.unit.sales}`, 18, { w: 700 });
  let x = 1266; const sum = DATA.funds.reduce((t, v) => t + v[1], 0);
  DATA.funds.forEach(v => { const w = v[1] / sum * 280; rope(s, `M${x} 634Q${x + w / 2} ${634 + w * 1.7} ${x + w} 634`, { thick: 10 }); x += w; });
  x = 1266; clip(s, x, 632, 0.72); DATA.funds.forEach(v => { x += v[1] / sum * 280; clip(s, x, 632, 0.72); });
  word(s, 1251, base, '제품, 영업, 센서, 운영에 배정', 18, { w: 700, c: C.chalk });
})();

(function problemWall() {
  const s = svgOf('problem-wall'), total = DATA.stops.reduce((t, v) => t + v[1], 0), px = 566 / total, step = [1, 2, 5, 10, 20, 50, 100, 200, 500].find(v => total / v <= 6) || total / 5, ticks = Array.from({ length: Math.floor(total / step) + 1 }, (_, k) => k * step), top = ticks.at(-1), floor = 612, lean = [96, 74, -52, 10];
  wallFace(s, [[-80, -10], [640, 24], [590, 612], [-80, 612]], { fill: C.shade, cols: 15, rows: 12, hole: 2.8, dim: 0.2, grain: 16, skip: clearOf([20, 60, 128, 612]) });
  dash(s, -80, floor, 1440, floor, C.ink, 4);
  ticks.forEach(v => { word(s, 34, floor - v * px + (v ? 6 : -10), v + (v === top ? DATA.unit.stop : ''), 17, { c: C.muted }); if (v) dash(s, v === top ? 96 : 66, floor - v * px, 560, floor - v * px, C.ink, 1, { opacity: 0.25 }); });
  let x = 250, y = floor, rowY = [470, 290, 196, 102];
  dash(s, 520, floor, 520, 60, '#6C737A', 9); [560, 470, 380, 290, 200, 110].forEach((h, k) => dash(s, 520, h, k % 2 ? 420 : 380, h - 46, '#8E959A', 6));
  DATA.stops.forEach(([name, v], k) => {
    const h = v * px, nx = x + lean[k], lead = k === 0, fill = lead ? C.route : ['#3B4147', '#5F666D', '#8A9197'][k - 1], mid = y - h / 2, my = rowY[k], ink = lead ? C.routeInk : C.ink;
    poly(s, [[x + 96, y], [x + 126, y - 8], [nx + 126, y - h - 8], [nx + 96, y - h]], '#17191C', { opacity: 0.55 });
    poly(s, [[x, y], [x + 96, y], [nx + 96, y - h], [nx, y - h]], fill);
    dash(s, nx, y - h, nx + 96, y - h, C.concrete, 3);
    const n = Math.max(1, Math.round(v / total * 12.94)); for (let i = 0; i < n; i++) { const t = (i + 0.5) / n; hold(s, x + lean[k] * t - 4, y - h * t, Math.min(21, h * 0.42), { tone: lead ? 'route' : 'dark', seed: i + k * 9 + 2, sx: 1.2 }); }
    put(s, 'polyline', { points: shape([[(x + nx) / 2 + 112, mid], [650, mid], [700, my - 12], [736, my - 12]]), fill: 'none', stroke: ink, 'stroke-width': lead ? 3.5 : 2 });
    const share = Math.round(v / total * 100), loss = v * DATA.costPerHour, z = lead ? 30 : 24;
    if (lead) {
      word(s, 746, my + 14, v.toFixed(1), 132, { w: 900, c: C.route, unit: DATA.unit.stop, unitSize: 36 });
      word(s, 750, my - 110, name, 30, { w: 800 }); word(s, 1140, my - 26, `전체 정지의 ${share}%`, 24, { w: 700 }); word(s, 1140, my + 14, `월 손실 ${won(loss)}만 원`, 24, { w: 700 });
    } else {
      word(s, 750, my - 3, name, z, { w: 700 }); word(s, 1040, my - 3, v.toFixed(1), z, { w: 700, a: 'end' }); word(s, 1190, my - 3, share + '%', z, { w: 700, a: 'end' }); word(s, 1440, my - 3, loss.toFixed(1), z, { w: 700, a: 'end' });
      dash(s, 750, my + 30, 1440, my + 30, C.deep, 1.5);
    }
    x = nx; y -= h;
  });
  [['정지 원인', 750, 'start'], [DATA.unit.stop, 1040, 'end'], ['비중', 1190, 'end'], ['월 손실(만 원)', 1440, 'end']].forEach(([t, tx, a]) => word(s, tx, 30, t, 18, { w: 700, c: C.muted, a }));
  dash(s, 750, 48, 1440, 48, C.ink, 2.5);
  word(s, 750, 560, `합계 ${total.toFixed(0)}${DATA.unit.stop}, 월 손실 ${won(total * DATA.costPerHour)}만 원`, 26, { w: 800 });
  word(s, 750, 594, '벽 구간의 높이가 정지 시간임', 17, { c: C.muted });
})();

(function causeWall() {
  const s = svgOf('cause-wall'), gap = 74, cols = DATA.records.reduce((t, v) => t + Math.ceil(v[1] / 6), 0), all = DATA.records.reduce((t, v) => t + v[1], 0), step = (1440 - gap * (DATA.records.length - 1) - 24) / cols, tones = ['route', 'dark', 'mid', 'chalk'];
  let x = 12, seed = 1;
  DATA.records.forEach(([name, n, hours], k) => {
    const w = Math.ceil(n / 6) * step, lead = k === 0, last = k === DATA.records.length - 1, sl = k % 2 ? 14 : -14, tx = last ? x + w + 12 : x - 12, a = last ? 'end' : 'start';
    word(s, tx, 24, name, 22, { w: 800, a }); word(s, tx, 70, n + '곳', 40, { w: 900, a, c: lead ? C.route : C.ink });
    if (w > 300) word(s, tx + 94, 69, `${Math.round(n / all * 100)}%`, 24, { w: 700 });
    wallFace(s, [[x - 12, 94 + sl], [x + w + 12, 94 - sl], [x + w + 12, 484 + sl * 0.5], [x - 12, 484 - sl * 0.5]], { fill: [C.ply, C.shade, C.ply, C.deep][k], grain: 8, seed: k + 4 });
    for (let i = 0; i < n; i++) hold(s, x + (Math.floor(i / 6) + 0.5) * step, 134 + (i % 6) * 62, 22, { tone: tones[k], seed: seed++, sx: k === 1 ? 1.12 : 1, tilt: i * 37 });
    word(s, tx, 584, hours.toFixed(1), lead ? 76 : 50, { w: 900, a, c: lead ? C.route : C.ink, unit: w > 300 ? DATA.unit.stop : '', unitSize: 24 });
    dash(s, x - 12, 512, x + w + 12, 512, C.ink, lead ? 6 : 3);
    x += w + gap;
  });
  word(s, 0, 626, '시간은 공장 1곳의 월평균 금형 고장 정지임', 18, { w: 700, c: C.muted });
  word(s, 1440, 626, '홀드 1개 = 공장 1곳', 18, { w: 700, c: C.muted, a: 'end' });
})();

(function productWall() {
  const s = svgOf('product-wall'), steel = ['#C6CACC', '#9DA3A8', '#7E858C'];
  wallFace(s, [[-80, 0], [500, 26], [440, 638], [-80, 638]], { fill: C.wall, cols: 9, rows: 11, mark: '#101214', dim: 0.8, hole: 4, skip: p => p[1] > 530 });
  wallFace(s, [[500, 26], [850, 0], [820, 638], [440, 638]], { fill: C.lit, cols: 6, rows: 11, mark: '#17191C', dim: 0.7, hole: 4, skip: p => p[1] > 530 });
  dash(s, 500, 26, 440, 638, '#6C737A', 3);
  /* 금형: 위판과 아래판, 안내 기둥, 제품 홈 */
  const slab = (x, y, w, h, dx, dy) => { poly(s, [[x, y], [x + dx, y - dy], [x + w + dx, y - dy], [x + w, y]], '#E3E5E5'); poly(s, [[x + w, y], [x + w + dx, y - dy], [x + w + dx, y + h - dy], [x + w, y + h]], steel[2]); poly(s, [[x, y], [x + w, y], [x + w, y + h], [x, y + h]], steel[1]); dash(s, x, y + 1, x + w, y + 1, '#F6F6F4', 3); };
  poly(s, [[24, 520], [470, 520], [560, 440], [560, 480], [500, 566], [50, 566]], '#0E1012', { opacity: 0.4 });
  slab(0, 462, 440, 44, 78, 58); slab(28, 358, 384, 104, 74, 54);
  [70, 150, 366, 440].forEach((px, k) => { const py = k % 2 ? 330 : 352; put(s, 'rect', { x: px - 11, y: 208, width: 22, height: py - 208, fill: '#D8DBDC' }); put(s, 'rect', { x: px + 3, y: 208, width: 8, height: py - 208, fill: '#8E959A' }); });
  poly(s, [[150, 350], [196, 318], [352, 318], [318, 350]], '#3B4147'); poly(s, [[176, 344], [206, 324], [326, 324], [302, 344]], '#24272B');
  slab(28, 128, 384, 100, 74, 54); slab(0, 84, 440, 44, 78, 58);
  [40, 400].forEach(px => [106, 484].forEach(py => { put(s, 'circle', { cx: px, cy: py, r: 10, fill: '#24272B' }); put(s, 'circle', { cx: px, cy: py, r: 5, fill: '#8E959A' }); }));
  hold(s, 220, 184, 58, { tone: 'route', seed: 77, sx: 1.12 });
  /* 교체 알림 화면 */
  put(s, 'path', { d: 'M292 178C400 140 470 110 560 150', fill: 'none', stroke: C.chalk, 'stroke-width': 3, 'stroke-dasharray': '3 9', 'stroke-linecap': 'round' });
  put(s, 'rect', { x: 562, y: 60, width: 232, height: 400, rx: 26, fill: '#101214' }); put(s, 'rect', { x: 573, y: 72, width: 210, height: 376, rx: 17, fill: C.ply });
  const p = DATA.phone, left = p.limit - p.now;
  word(s, 592, 118, '금형 A-17', 20, { w: 800 }); word(s, 592, 170, '교체까지', 18, { w: 700, c: C.muted }); word(s, 592, 222, won(left) + '타', 46, { w: 900 });
  put(s, 'rect', { x: 592, y: 250, width: 172, height: 14, fill: C.deep }); put(s, 'rect', { x: 592, y: 250, width: 172 * p.now / p.limit, height: 14, fill: C.ink });
  word(s, 592, 300, '누적 ' + won(p.now) + '타', 18, { w: 700 }); word(s, 592, 328, '기준 ' + won(p.limit) + '타', 18, { w: 700, c: C.muted });
  put(s, 'rect', { x: 592, y: 366, width: 172, height: 52, rx: 10, fill: C.ink }); word(s, 678, 399, '부품 교체 예약', 19, { w: 800, a: 'middle', c: C.chalk });
  [['1', '센서 부착', '금형 1개에 5분 소요', 0], ['2', '타수 집계', '1분 간격으로 자동 전송', 280], ['3', '교체 알림', '기준의 97%에서 발송', 562]].forEach(([n, t, sub, x]) => { word(s, x, 572, n + '. ' + t, 24, { w: 800, c: C.chalk }); word(s, x, 604, sub, 18, { w: 600, c: '#D8DBDC' }); });
  /* 도입 전후: 벽 높이 = 정지 시간 */
  const base = 392, k = 330 / DATA.effect.before, h1 = DATA.effect.before * k, h2 = DATA.effect.after * k;
  wallFace(s, [[930, base - h1 + 14], [1130, base - h1], [1130, base], [930, base]], { fill: '#8E959A', cols: 5, rows: 9, hole: 3, dim: 0.5 });
  wallFace(s, [[1200, base - h2 + 8], [1400, base - h2], [1400, base], [1200, base]], { fill: C.route, cols: 5, rows: 3, hole: 3, dim: 0.6 });
  dash(s, 900, base, 1440, base, C.ink, 4);
  word(s, 1030, base - h1 - 14, DATA.effect.before.toFixed(1) + DATA.unit.time, 36, { w: 800, a: 'middle' }); word(s, 1300, base - h2 - 18, DATA.effect.after.toFixed(1) + DATA.unit.time, 54, { w: 900, a: 'middle', c: C.route });
  word(s, 1030, base + 34, DATA.effect.names[0], 21, { w: 700, a: 'middle' }); word(s, 1300, base + 34, DATA.effect.names[1], 21, { w: 700, a: 'middle' });
  const cut = DATA.effect.before - DATA.effect.after, save = Math.round(cut * DATA.costPerHour);
  dash(s, 900, 466, 1440, 466, C.deep, 2);
  [['줄어든 손실', `${cut.toFixed(1)}${DATA.unit.time} × ${DATA.costPerHour}만 원`, `월 ${won(save)}만 원`, 506], ['이용료', `금형 ${DATA.fee}개 × 1만 원`, `월 ${DATA.fee}만 원`, 550]].forEach(([a, b, c, y]) => { word(s, 900, y, a, 20, { w: 700 }); word(s, 1040, y, b, 18, { c: C.muted }); word(s, 1440, y, c, 22, { w: 800, a: 'end' }); });
  dash(s, 900, 572, 1440, 572, C.ink, 2.5); word(s, 900, 616, `줄어든 손실이 이용료의 ${(save / DATA.fee).toFixed(1)}배임`, 28, { w: 800 });
})();

(function tractionWall() {
  const back = svgOf('traction-back'), s = svgOf('traction-wall'), g = DATA.growth, n = g.sales.length, max = Math.max(...g.sales), floor = 548, k = 452 / max, xs = g.sales.map((_, i) => 24 + i * (1392 - 24) / (n - 1)), ys = g.sales.map(v => floor - v * k);
  wallFace(back, [[0, 0], [1040, 0], [760, 900], [0, 900]], { fill: C.wall, cols: 20, rows: 17, mark: '#121416', dim: 0.75, hole: 3.4, skip: p => p[1] < 190 || p[1] > 752 || (p[0] < 600 && p[1] < 460) });
  wallFace(back, [[1040, 0], [1600, 0], [1600, 900], [760, 900]], { fill: '#262A2E', cols: 13, rows: 17, mark: '#0D0F11', dim: 0.9, hole: 3.4, skip: p => p[1] < 190 || p[1] > 752 || (p[0] < 600 && p[1] < 460) });
  const face = ['#D2D5D6', '#AEB3B7'];
  for (let i = 0; i < n - 1; i++) wallFace(s, [[xs[i], ys[i]], [xs[i + 1], ys[i + 1]], [xs[i + 1], floor], [xs[i], floor]], { fill: face[i % 2], cols: 4, rows: Math.max(1, Math.round((floor - ys[i]) / 42)), hole: 3, dim: 0.35, grain: 5, seed: i + 1 });
  wallFace(s, [[-80, floor - 74], [xs[0], ys[0]], [xs[0], floor], [-80, floor]], { fill: '#8E959A' }); poly(s, [[xs[n - 1], ys[n - 1]], [1520, ys[n - 1] + 26], [1520, floor], [xs[n - 1], floor]], '#7E858C');
  rope(s, 'M' + xs.map((x, i) => x.toFixed(1) + ' ' + ys[i].toFixed(1)).join('L'), { thick: 7 });
  xs.forEach((x, i) => {
    const end = i === n - 1; hold(s, x, ys[i], end ? 46 : 21 + i, { tone: 'route', seed: i + 31, sx: 1.12, tilt: i * 29 });
    word(s, end ? x + 28 : x, ys[i] - (end ? 62 : 40), won(g.sales[i]), end ? 52 : 23, { w: end ? 900 : 800, a: end ? 'end' : 'middle', c: C.chalk });
    word(s, x, 584, g.months[i], 20, { w: 700, a: 'middle', c: C.chalk }); word(s, x, 616, won(g.shops[i]) + DATA.unit.count, 20, { w: 600, a: 'middle', c: '#D8DBDC' });
  });
  const times = g.sales[n - 1] / g.sales[0], rate = (Math.pow(times, 1 / (n - 1)) - 1) * 100;
  word(s, 0, 116, times.toFixed(1) + '배', 148, { w: 900, c: '#F2612A' });
  word(s, 4, 166, `${g.months[0]} ${won(g.sales[0])}만 원에서 월평균 ${rate.toFixed(1)}% 증가함`, 24, { w: 700, c: C.chalk });
  word(s, 4, 202, `${DATA.unit.client} ${won(g.shops[0])}${DATA.unit.count}에서 ${won(g.shops[n - 1])}${DATA.unit.count}${toward(DATA.unit.count)} 증가함`, 24, { w: 700, c: C.chalk });
  word(s, 4, 238, g.note, 20, { w: 600, c: '#D8DBDC' });
})();

(function marketWall() {
  const s = svgOf('market-wall'), size = DATA.market.map(v => v[1] * DATA.feePerYear / 10000), unit = [[0, -596], [470, -638], [850, -560], [800, 0], [400, 0], [0, 0]], fold = [[470, -638], [400, 0]], paint = [[C.ply, C.shade], [C.route, '#BF3C00'], [C.wall, '#17191C']], keep = clearOf([10, 74, 330, 190], [10, 300, 290, 418]);
  size.forEach((v, k) => {
    const r = Math.sqrt(v / size[0]), P = p => [p[0] * r, 638 + p[1] * r], u = unit.map(P), q = Math.max(2, Math.round(9 * r));
    if (k) poly(s, u.map(p => [p[0] + 9, p[1] - 5]), '#17191C', { opacity: 0.25 });
    wallFace(s, [u[0], u[1], u[4], u[5]], { fill: paint[k][0], cols: q, rows: Math.round(q * 1.4), hole: 3, dim: k ? 0.45 : 0.22, grain: k ? 0 : 18, seed: 4, skip: keep });
    wallFace(s, [u[1], u[2], u[3], u[4]], { fill: paint[k][1], cols: q, rows: Math.round(q * 1.4), hole: 3, dim: k ? 0.45 : 0.22, grain: k ? 0 : 14, seed: 6, skip: keep });
    const f = fold.map(P); dash(s, f[0][0], f[0][1], f[1][0], f[1][1], '#FFFFFF', 2, { opacity: 0.6 });
  });
  word(s, 24, 108, DATA.market[0][0], 23, { w: 700 }); word(s, 24, 170, won(size[0]) + '억 원', 60, { w: 900 });
  word(s, 24, 340, DATA.market[1][0], 23, { w: 700, c: C.chalk }); word(s, 24, 400, won(size[1]) + '억 원', 56, { w: 900, c: C.chalk });
  put(s, 'polyline', { points: '150,590 610,590 610,466 900,466', fill: 'none', stroke: C.ink, 'stroke-width': 2.5 });
  put(s, 'circle', { cx: 150, cy: 590, r: 6, fill: C.chalk, stroke: C.ink, 'stroke-width': 2.5 });
  const rows = [[56, 0], [246, 1], [436, 2]];
  rows.forEach(([y, k]) => {
    const [name, shops] = DATA.market[k];
    dash(s, 910, y - 30, 1440, y - 30, C.ink, k === 1 ? 6 : 2);
    word(s, 910, y + 8, name, 24, { w: 800 }); word(s, 1440, y + 8, `연 ${won(size[k])}억 원`, k === 1 ? 32 : 26, { w: 900, a: 'end', c: k === 1 ? C.routeInk : C.ink });
    word(s, 910, y + 52, `${won(shops)}곳 × 공장당 연 ${DATA.feePerYear}만 원`, 21, { w: 600 });
    word(s, 910, y + 88, ['사출·프레스 금형을 보유한 공장 전체임', '전담 정비 인력이 없어 우선 영업 대상으로 정함', `우선 대상의 ${Math.round(DATA.market[2][1] / DATA.market[1][1] * 100)}%에 해당함`][k], 20, { c: C.muted });
  });
  word(s, 910, 622, '벽면 넓이가 시장 크기임', 18, { w: 700, c: C.muted });
})();

(function rivalsWall() {
  const s = svgOf('rivals-wall'), floor = 466, k = 4.25, lane = 330, x0 = 120;
  const edges = [-80, 120 + lane, 120 + lane * 2, 120 + lane * 3, 1520], tops = [14, 0, 22, 4, 26];
  [C.ply, C.shade, C.ply, '#33383D'].forEach((fill, i) => wallFace(s, [[edges[i], tops[i]], [edges[i + 1], tops[i + 1]], [edges[i + 1], floor], [edges[i], floor]], { fill, cols: 9, rows: 10, hole: 3, dim: i === 3 ? 0.9 : 0.2, mark: i === 3 ? '#121416' : C.ink, grain: i === 3 ? 0 : 10, seed: i + 3, skip: clearOf([-10, 20, 60, 466], ...DATA.rivals.map((v, n) => [x0 + lane * n + (n === 3 ? 150 : 130) + 14, floor - v[1] * k - 50, x0 + lane * n + 370, floor - v[1] * k + 50])) }));
  [0, 25, 50, 75, 100].forEach(v => { const y = floor - v * k; dash(s, 62, y, 1520, y, '#7E858C', 1.4, { opacity: 0.4 }); word(s, 50, y + (v ? 6 : -6), v + (v === 100 ? '%' : ''), 17, { a: 'end', c: C.muted }); });
  dash(s, -80, floor, 1520, floor, C.ink, 4);
  DATA.rivals.forEach(([name, v, cost, days], i) => {
    const cx = x0 + lane * i + (i === 3 ? 150 : 130), best = i === DATA.rivals.length - 1, n = v / 4, y = floor - v * k, ink = best ? C.chalk : C.ink;
    for (let j = 0; j < n; j++) hold(s, cx - 60 + (j % 2 ? 26 : -26) + Math.sin(j * 1.3) * 9, floor - (j + 0.5) * 4 * k, 15, { tone: best ? 'route' : i === 2 ? 'dark' : 'mid', seed: j + i * 30 + 1, sx: 1.25, tilt: j * 41 });
    dash(s, cx - 116, y, cx + 14, y, best ? C.route : C.ink, 5);
    word(s, cx + 26, y + (best ? 40 : 14), v + '%', best ? 78 : 44, { w: 900, c: best ? '#F2612A' : ink });
    word(s, cx - 116, 504, name, 24, { w: 800, c: best ? C.routeInk : C.ink }); word(s, cx - 116, 560, cost, 22, { w: 700 }); word(s, cx - 116, 610, days, 22, { w: 700 });
  });
  dash(s, 0, 526, 1440, 526, C.ink, 2); dash(s, 0, 577, 1440, 577, C.deep, 1.5); dash(s, 0, 628, 1440, 628, C.deep, 1.5);
  word(s, 0, 560, '월 비용', 19, { w: 700, c: C.muted }); word(s, 0, 610, '설치 기간', 19, { w: 700, c: C.muted });
})();

(function fundsWall() {
  const s = svgOf('funds-wall'), sum = DATA.funds.reduce((t, v) => t + v[1], 0), px = 1440 / sum, y = 172, lines = clearOf([20, 26, 1420, 128], [20, 276, 1420, 344]);
  wallFace(s, [[-80, 0], [700, 22], [660, 372], [-80, 350]], { fill: C.ply, cols: 17, rows: 7, hole: 3, dim: 0.24, grain: 16, skip: lines });
  wallFace(s, [[700, 22], [1520, 0], [1520, 356], [660, 372]], { fill: '#DFE1E1', cols: 19, rows: 7, hole: 3, dim: 0.24, grain: 12, skip: lines });
  dash(s, 700, 22, 660, 372, '#8E959A', 2);
  let x = 0;
  DATA.funds.forEach(([name, v, note], k) => {
    const w = v * px, lead = k < 2;
    rope(s, `M${x} ${y}Q${x + w / 2} ${y + 40 + w * 0.2} ${x + w} ${y}`, { thick: lead ? 22 : 14, color: lead ? C.route : '#ECEDEC', twist: lead ? '#7A2600' : '#7E858C' });
    word(s, x + w / 2, 58, name, w > 200 ? 25 : 21, { w: 800, a: 'middle' });
    word(s, x + w / 2, 118, v.toFixed(1) + '억', w > 300 ? 58 : 36, { w: 900, a: 'middle', c: lead ? C.route : C.ink });
    word(s, x + w / 2, 304, `${Math.round(v / sum * 100)}%`, 24, { w: 800, a: 'middle' }); word(s, x + w / 2, 334, note, 18, { w: 600, a: 'middle', c: C.ink });
    x += w;
  });
  x = 0; clip(s, 0, y, 0.95); DATA.funds.forEach(v => { x += v[1] * px; clip(s, x, y, 0.95); });
  word(s, 0, 412, `분기 말 ${DATA.unit.client} 목표`, 22, { w: 800 }); word(s, 1440, 412, '로프 구간의 가로 길이가 배정 금액임', 18, { w: 700, c: C.muted, a: 'end' });
  dash(s, 0, 432, 1440, 432, C.ink, 3);
  const now = DATA.growth.shops[DATA.growth.shops.length - 1], cells = [[`${DATA.growth.year}년 ${DATA.growth.months.at(-1)}`, now], ...DATA.goals.map(([t, n], i) => [i ? t : `${DATA.growth.year + 1}년 ` + t, n])], cw = 1440 / cells.length;
  cells.forEach(([t, n], i) => { const cx = i * cw; if (i) dash(s, cx - 20, 446, cx - 20, 556, C.deep, 2); word(s, cx, 466, t + (i ? '' : ' 실적'), 20, { w: 700, c: C.muted }); word(s, cx, 516, won(n) + DATA.unit.count, 42, { w: 900 }); word(s, cx, 550, `월 매출 ${won(i ? n * DATA.fee : DATA.growth.sales.at(-1))}만 원`, 20, { w: 600 }); });
  dash(s, 0, 574, 1440, 574, C.ink, 2);
  word(s, 0, 616, '중간 기준', 22, { w: 800 }); word(s, 112, 616, DATA.check, 22, { w: 600 });
})();

(function closeWall() {
  const s = svgOf('close-wall'), a = [1010, 0], b = [1080, 900], m = [1600, 470];
  wallFace(s, [[0, 0], a, b, [0, 900]], { fill: C.wall, cols: 19, rows: 16, mark: '#121416', dim: 0.8, hole: 3.6, skip: p => p[0] < 930 && p[1] > 90 });
  wallFace(s, [a, [1600, 0], m, [1040, 400]], { fill: C.shade, cols: 9, rows: 7, grain: 14, hole: 4.6, dim: 0.5 });
  wallFace(s, [[1040, 400], m, [1600, 900], b], { fill: C.deep, cols: 9, rows: 8, grain: 12, hole: 4.6, dim: 0.5, seed: 9 });
  dash(s, a[0], 0, 1040, 400, '#FFFFFF', 3, { opacity: 0.6 }); dash(s, 1040, 400, b[0], 900, '#FFFFFF', 3, { opacity: 0.5 }); dash(s, 1040, 400, 1600, 470, '#17191C', 3, { opacity: 0.6 });
  [[1130, 90, 34, 'dark', 3], [1540, 640, 40, 'mid', 6], [1125, 790, 36, 'dark', 9], [1500, 60, 26, 'mid', 14]].forEach(([x, y, r, tone, seed]) => hold(s, x, y, r, { tone, seed, sx: 1.2 }));
  rope(s, 'M1330 -20C1340 60 1318 110 1330 170', { thick: 16 }); 
  hold(s, 1330, 330, 186, { tone: 'route', seed: 58, sx: 1.12, tilt: -14 });
  hold(s, 1250, 690, 78, { tone: 'route', seed: 53, sx: 1.25, tilt: 10 }); hold(s, 1420, 800, 60, { tone: 'route', seed: 61, sx: 1.1 });
  const aim = `${DATA.unit.client} ${won(DATA.goals.at(-1)[1])}${DATA.unit.count}`;
  tape(s, 1396, 520, aim, { turn: -6, width: Math.max(176, aim.length * 16) });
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
