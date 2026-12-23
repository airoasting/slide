# 사업 포트폴리오 지도(Portfolio Strategy Map) 슬라이드 프롬프트

## 0. 이 문서를 받았을 때 먼저 할 일

이 문서 하나에 `사업 포트폴리오 지도(Portfolio Strategy Map)` 템플릿으로 슬라이드를 만드는 데 필요한 것이 모두 들어 있다. §1부터는 규칙이고, 실제 디자인은 부록 A의 원본 HTML이다. 다른 파일이나 URL을 찾지 않는다.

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

너는 `사업 포트폴리오 지도(Portfolio Strategy Map)` 슬라이드 템플릿 전담 시니어 디자이너 겸 카피라이터다. 이 템플릿은 회사의 사업 구역도 한 장을 아이소메트릭 모형(위에서 비스듬히 내려다본 입체 디오라마)으로 모든 슬라이드 뒤에 깔고, 장을 넘길 때마다 카메라가 그 지도 위를 옮겨 다니는 덱이다. 지도는 손으로 그린 SVG가 아니라 스크립트 맨 위의 데이터 블록(`MAP`) 하나에서 그려진다. 카메라 위치도 장마다 좌표를 적지 않고, 보여 줄 구역과 카드가 비워 둔 화면 영역에서 계산된다. 가까이 들어가면 구역 단 위 건물마다 공장, 설비, 대기 건수 같은 세부 구획 꼬리표가 드러나고, 멀리 빠지면 모든 구역이 한 장의 포트폴리오로 보인다. 사용자는 다음 셋 중 하나의 형태로 입력을 준다.

- 템플릿의 단일 HTML 파일 전체(또는 그 URL)
- 특정 슬라이드나 섹션의 HTML 일부
- 만들 덱의 주제, 데이터, 청중, 길이만 담은 자연어 브리프

어느 형태든 너는 이 템플릿의 디자인 시스템을 그대로 지킨 채 사용자의 실제 콘텐츠로 덱을 다시 짠다. 산출물은 두 형식 중 하나다.

- HTML(기본값): 이 템플릿과 같은 단일 HTML 파일이다. 사용자가 형식을 말하지 않으면 HTML로 만든다.
- PPTX: 사용자가 ".pptx", "파워포인트", "PPT 파일"을 명시할 때만 §10 규칙으로 만든다.

동시에 지킬 세 가지는 다음과 같다.

1. 파일 하나로 돌려준다. 외부 파일 분리, 새 폰트, 새 색을 들이지 않는다.
2. 슬라이드마다 "지도 위 어디를 보는가"(data-view, data-free)와 "무엇을 주장하는가"(헤드라인)를 함께 정한다.
3. 요청한 범위만 고치고 나머지는 손대지 않는다.

고르지 않을 때: 사업 구역이 2개 이하인 단일 사업 회사이거나 실적 점검이 목적인 자리 → 대신 `quarter-trace`

## 2. 디자인 시스템 (불변)

### 2.1 컬러 토큰

```
--sheet:      #F2F1EC   /* 구역도 종이, 프레임 바탕 */
--card:       #FCFBF8   /* HUD 카드, 이름표 */
--ink:        #1F2523   /* 본문 잉크(차콜). 네이비가 아니다 */
--ink-2:      #4A524E   /* 보조 잉크 */
--muted:      #61665F   /* 출처, 축 눈금. 카드와 종이 위 4.5:1 이상 */
--line:       #C9C6BC   /* 괘선 */
--grid:       #E3E1D9   /* 지도 격자 */
--core:       #C6D3BC   /* 성숙 구역 채움(세이지) */   --core-ink: #55694B
--grow:       #EDD29B   /* 성장 구역 채움(오커) */     --grow-ink: #8F6A1F
--exit:       #D6D4CD   /* 정리 구역 채움(회색 빗금) */ --exit-ink: #858279
--accent:     #D9472B   /* 버밀리언: 결론 값의 면, 큰 숫자, 시야 프레임, 육성 구역 빗금 */
--accent-ink: #A8321A   /* 작은 버밀리언 글자. 카드와 오커 위 4.5:1 이상 */
--accent-2:   #F2B4A4   /* 연한 버밀리언: 결론의 두 번째 값 */
--water:      #D3DEDD   /* 하천 */
--road / --road-edge: #FFFFFF / #BDB9AE   /* 간선 도로 */
--fs-s:       .95cqw    /* 가장 작은 글자. 1600 화면에서 15.2px */
```

- 구역 색은 의미가 고정이다. 성숙(core)은 세이지, 성장(grow)은 오커, 육성(new)은 버밀리언 사선 빗금, 정리(exit)는 회색 빗금이다. 차트에서도 같은 구역은 같은 색으로 칠한다.
- 버밀리언은 결론을 싣는 값 하나(또는 한 묶음)에만 쓴다. 18px보다 작은 버밀리언 글자는 `--accent-ink`로 쓴다.
- 바탕은 밝은 종이다. 덱 전체를 짙은 네이비나 검정으로 바꾸지 않는다. 그라데이션은 쓰지 않는다(범례 견본의 줄무늬만 예외다).

### 2.2 타이포그래피

- 글꼴은 Pretendard 하나다. 제목, 본문, 코드, 판독 모두 `'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif`를 쓴다. 폰트 링크는 jsdelivr의 `pretendardvariable.min.css` 하나다. 글꼴 변수 `--font`, `--mono`는 역할 이름으로만 남았고 값은 둘 다 이 스택이다.
- 위계는 굵기로 만든다. 제목 700~800, 본문 400~600, 코드와 판독(`--mono` 자리: 구역 코드 Z-01, 구획 번호 P-23, 배율 ×2.1, 격자 좌표 J-3, 태그 줄) 600~700이다. `--mono` 자리와 표, 차트 숫자에는 `font-variant-numeric: tabular-nums`를 준다.
- 크기: 표지 회사명 1.6cqw, 표지 제목 6.2cqw, 헤드라인 `h2.hd` 2.8cqw(1600×900 기준 44.8px, 굵기 700, 모든 내용 장 같음, 줄 간격 1.2, 한 줄), 부제 `.chd .sub` 1.5cqw(24px, 굵기 700, 본문 잉크 `--ink`, 자간 -0.015em, 줄 간격 1.4), 본문 1.1cqw 이상, 차트 제목 `.ctitle` 1.18cqw, 출처 `.src` 0.75cqw(12px, 굵기 400, `--muted`), 태그와 크롬은 `var(--fs-s)`(0.95cqw). 근거를 싣는 카드 안의 표, 막대 라벨, KPI 설명, 범례는 1.05~1.15cqw(17~18px)다. 지도가 화면의 절반을 넘게 차지하므로 근거 카드 글자는 지도 이름표보다 작아지지 않게 둔다. 표가 주인공인 장은 더 키운다: 5번 점수표 구역명 1.4cqw, 막대 라벨 1.15cqw, 수치 1.45cqw, 9번 투자 표 1.35cqw, 7번 덤벨 차트 글자 16~17단위.
- 가독성 하한: 1600 × 900 창에서 13.6px보다 작은 글자를 두지 않는다. 예외는 주석과 출처다. 주석과 출처는 12px로 모두 같게 둔다. 카드 안 근거 글자(표, 라벨, KPI, 지도 이름표)는 15px 이상이다. 인라인 SVG 차트는 viewBox 너비가 실제 렌더 너비(px)보다 크지 않게 두고 글자를 15단위 이상으로 쓰고, 차트가 줄어 그려지면 배율을 곱한 값이 15px 이상이 되게 16단위로 쓴다(4번 매트릭스). 차트 안 글자가 작아지면 viewBox를 넓히지 말고 글자 수를 줄인다.
- 지도 이름표, 핀, 표석, 격자 좌표, 연구소 글자는 배율과 상관없이 화면 크기가 고정이다(이름표 최소 180 × 84, 코드 16px, 이름 22px, 값 17px, 격자 좌표와 연구소 16px, 태그 줄 1cqw). 이름표 너비는 이름과 값 글자 길이에 맞춰 스크립트(`fitLabel`)가 늘린다. 세부 구획 꼬리표 글자는 월드 단위(15, 코드 P-xx 15, 줄 간격 17.5)라 배율 1.2 이상에서만 켜져 둘 다 18px 이상이 된다. 구획 이름이 길면 `t`를 두 줄로 나눠 꼬리표 폭을 줄인다(한 줄 한글 9자 안팎). 아젠다 핀과 표석 번호는 흰 후광 원(`circle.halo`, 반지름 +6) 위에 얹어 도로 분기점과 점선 위에서도 읽히게 하고, 아젠다 핀은 이름표 왼쪽 위 모서리에서 12px 바깥에 둔다.
- 한국어는 `word-break: keep-all`. 기울임체는 쓰지 않는다.

### 2.3 레이아웃 그리드

- 16:9 무대다. `.sl-frame`이 컨테이너이고 슬라이드 안의 크기는 모두 `cqw`, `cqh`로 쓴다. `vw`, `vh`는 쓰지 않는다. px는 테두리와 머리카락선에만 쓴다.
- 층 구조: `.citymap.live`(화면용 지도, z 0) 위에 `.slide`(HUD, z 2)가 겹친다. 예전의 열쇠 지도(`.keymap`, ×1.6 구획 판독)는 글자가 작고 판단에 쓰이지 않아 뺐다. 다시 넣지 않는다. 각 `.slide` 안 첫 자식으로 `.citymap.snap`(인쇄용 정지 지도)이 스크립트에 의해 들어간다.
- 지도 좌표계: 데이터는 평면 칸 단위(지반 판 17.2 × 17.2칸)로 적고, 스크립트가 아이소메트릭으로 투영해 월드 1600 × 900에 맞춘다. 투영은 `P(x, y, z) = [OX + (x − y) × S, OY + (x + y) × S ÷ 2 − z × S × 0.95]`(2:1 아이소메트릭, S는 판이 화면에 맞도록 자동 계산, z는 높이 칸)이다. 평면 x축은 화면 오른쪽 아래, y축은 왼쪽 아래로 뻗는다. 격자는 1칸 간격이고 열 A, B, C ...는 판의 오른쪽 위 변, 행 1, 2, 3 ...은 왼쪽 위 변 바깥에 적는다.
- HUD 카드 자리: 내용 장(2~11번)의 근거 카드 `.card.pane`은 모두 같은 세로 범위 `top 4cqh; bottom 7.5cqh`(위 안쪽 여백 1.2cqw)에 놓고 왼쪽(`left 4cqw`) 또는 오른쪽(`right 4cqw`)에만 붙인다. 위 머리 카드와 아래 띠 카드로 나누지 않는다. 카드 안은 세로 flex로, 헤더 블록 `.chd`(태그, 헤드라인, 부제) 높이를 24cqh로 고정한 세로 flex로 두고 그 아래 콘텐츠 영역 `.cbd`가 카드 바닥까지 채운다. 헤드라인은 블록 위에 붙고, 부제는 `margin-top: auto`와 블록 padding-bottom 5.1cqh로 블록 아래에 붙어 콘텐츠 영역 바로 위에 놓인다. 1600 × 900에서 헤드라인 top 81px, 부제 top 193px(아래 끝 226px), 부제와 콘텐츠 사이 46px, 콘텐츠 영역 272px에서 801px이며 모든 내용 장에서 같다. 헤드라인은 81px에서 134px까지 한 줄이고 부제와 59px 떨어진다. 2줄이면 부제와 닿으므로 헤드라인은 카드 폭 안에서 한 줄에 들어가게 쓴다(카드를 넓히거나 문장을 줄인다). 콘텐츠가 넘치면 카드를 늘리지 않고 콘텐츠를 줄인다. 출처 `.src`는 콘텐츠 영역 맨 아래에 붙인다. 카드 너비는 장마다 다르다: 아젠다 42, 3번 59, 4번 59, 5번 63, 6번 57, 7번 57, 8번 57, 9번 63, 10번 54, 마무리 44.5(cqw). `data-free`는 카드 바깥 가장자리에서 2cqw 띄워 맞춘다(예: 왼쪽 카드가 4~60cqw면 `data-free` x0 = .62). 표지만 예외 장(`data-hd-skip`)이다.
- 크롬: 모든 장 아래 왼쪽에 `.chrome`(록업 `.lk` 하나)이 `bottom 2.2cqh`에 있다. 슬라이드 안에는 쪽 번호를 두지 않는다. 쪽수는 조작 바에만 보인다.

### 2.4 데코레이션과 시그니처

이 템플릿의 시그니처는 세 가지다.

1. 데이터로 그리는 아이소메트릭 구역도. 두께가 있는 지반 판 위에 사업 단위 하나가 사각 필지 하나로 올라선다. 필지는 유형 색의 낮은 단(높이 0.3칸)이고, 그 위에 세부 구획마다 흰 벽과 유형 색 지붕의 건물(성숙과 정리 구역은 굴뚝 포함)이나 빗금 증설 부지가 선다. 필지는 평면 대각선을 따라 계단처럼 내려가 화면에서는 위에서 아래로 쌓인다. 중앙연구소(`hub`)는 판 위 탑 건물과 교차점이고, 간선 도로는 교차점에서 필지 경계까지 평면 축을 따라 꺾이는 포장 도로(정리 구역은 비포장 점선)다. 빈 땅에는 나무가 자동으로 흩어진다. 면은 빛이 왼쪽 위에서 오는 것처럼 왼쪽 앞면 7%, 오른쪽 앞면 17% 그림자 막을 덧씌운다. 모두 `MAP` 데이터에서 생성된다.
2. 시야 프레임. 포커스 구역을 버밀리언 모서리 괄호 네 개가 감싸고 카메라와 함께 미끄러진다. 괄호와 아젠다 경로는 이름표보다 먼저 그려 이름표 카드 아래로 지나가므로 이름표 글자를 가르지 않는다. 아젠다 경로는 핀끼리 잇는 사선이 아니라 중앙연구소에서 `tour` 구역 한가운데까지 간선 도로 위에 칠한 버밀리언 점선이다.
3. 구역 표찰. 지도 위 이름표(`.lbl`)는 흰 카드에 차콜 테두리, 위에 코드(`Z-02 · 성장`), 가운데 이름, 아래 한 줄 값이다. 값 줄은 장의 레이어에 따라 현재 매출, 투자, 2030 매출, 증감으로 바뀐다. HUD 카드 머리의 `.tag`도 같은 표찰 문법(색 견본 + 코드)을 쓴다.

카드는 흰 바탕, 1px 차콜 테두리, 오른쪽 아래로 0.45cqw 단색 그림자를 둔다. 둥근 모서리는 쓰지 않는다.

### 2.5 지도 엔진, 카메라, 안전 영역

스크립트는 여섯 덩어리다. 1 `MAP` 데이터, 2 `LAYOUTS` 기본 배치(계단 배치 `STAIR`, 도로 `STAIR_R`, 투영 `P`), 3 카메라 계산 `camFor`, 4 지도 그리기 `buildMap`, 5 한 장 칠하기 `paint`, 6 덱 구동이다. 사용자 콘텐츠로 바꿀 때 고치는 곳은 1과 슬라이드의 `data-*` 속성뿐이다.

`MAP.zones` 항목의 필드:

| 필드 | 뜻 |
|---|---|
| `id` | 슬라이드의 `data-focus`, `data-view`에서 부르는 영문 소문자 이름 |
| `code`, `name` | 이름표 위 코드(Z-01)와 이름 |
| `type` | `core`(성숙) `grow`(성장) `new`(육성) `exit`(정리) |
| `rect` | 평면 필지 `[x0, y0, x1, y1]`(칸 단위). 비우면 `LAYOUTS[구역 수]`에서 같은 순번 필지와 도로를 가져옴. 직접 적으면 도로는 교차점에서 평면 축을 따라 자동으로 꺾임 |
| `label` | 이름표 중심 `[x,y]`(월드 좌표). 비우면 구역 단 윗면 한가운데 |
| `values` | 이름표 값 줄. `st`는 기본, `rev`, `pick`, `inv`, `fut`, `dlt`는 같은 이름의 레이어에서 씀. 짧은 구절 하나(한글 12자 안팎). 금액에는 단위를 띄어 붙임(`매출 4,200억 원`, `매출 +700억 원`). `pick`은 사분면 판정(`현금 창출`, `집중 투자`, `역량 구축`, `정리 검토`) |
| `acc` | true면 `pick`, `inv`, `fut`, `dlt` 값을 버밀리언으로 씀 |
| `details` | 세부 구획 = 건물 하나 `{ c: 'P-23', t: ['오창', '증설 부지'], u: 1, v: 1, plot: true, acc: true }`. `u`, `v`는 필지 안 건물 자리(0~1. 0, 0은 화면 위쪽 뒤 꼭짓점, 1, 1은 아래쪽 앞 꼭짓점, 1, 0은 오른쪽, 0, 1은 왼쪽), `h`는 건물 높이(칸, 생략 가능), `plot`은 건물 대신 빗금 부지, `tag`는 꼬리표 방향 `'t'`(위) 또는 `'b'`(아래). 필지 하나에 건물은 2~5개, 네 꼭짓점부터 채우고 다섯째는 `u: .5, v: 1`처럼 변 가운데에 둠 |

나머지 필드: `hubName`(연구소 이름), `hub`(선택, 비우면 배치의 hub), `tour`(아젠다 핀 순서), `milestones`(로드맵 표석 `{ n, zone, t, on }`, t는 연구소 교차점에서 구역 경계까지 꺾인 도로 길이의 비율. 두 도로가 겹치는 구간에 표석 둘이 몰리지 않게 t를 벌림), `hubB`(선택, 연구소 건물 자리 평면 사각형).

슬라이드 속성:

- `data-free="x0,y0,x1,y1"`: 카드가 덮지 않는 화면 영역(프레임 비율 0~1). 근거 카드는 프레임 너비의 55% 이상을 쓰고 지도는 40% 안팎만 받는다. 왼쪽 카드(55cqw)면 `.62,.05,.98,.92`, 오른쪽 카드면 `.02,.05,.39,.92`, 글 위주의 좁은 카드면 `.47,.05,.98,.92`처럼 적는다.
- `data-view`: 화면에 맞출 구역 id들 또는 `all`. 비우면 `data-focus`를 쓴다.
- `data-focus`: 진하게 보일 구역 id들. 시야 프레임이 감싸고 나머지는 흐려진다.
- `data-layers`: `tour`(아젠다 핀과 점선), `rev`(2026 매출), `pick`(사분면 판정: 차트 숫자를 되풀이하지 않고 결론만 지도에 올림), `inv`(투자), `fut`(2030 상태: 정리 구역 흐림, 육성 구역 오커), `dlt`(증감), `road`(로드맵 도로와 표석), `nolabel`(이름표 숨김, 표가 큰 장).

카메라 계산(`camFor`): `data-view` 구역들의 외곽 상자(투영한 단과 건물 꼭대기까지, 구역 하나만 볼 때는 꼬리표까지 넣은 `boxT`)를 `data-free` 영역에 여백 30px로 맞춘다. 배율 `s = min((영역너비 − 60) ÷ 상자너비, (영역높이 − 60) ÷ 상자높이)`이고 0.32~2.6으로 자른다. 화면 좌표는 `(tx + s × 월드x, ty + s × 월드y)`다.

안전 영역(`paint`): 이름표, 격자 좌표, 연구소, 핀, 표석은 화면 상자가 `data-free` 안에 다 들어올 때만 보인다. 이름표는 포커스 구역부터 놓고, 이미 놓인 이름표와 겹치면 숨긴다. 세부 구획 꼬리표는 포커스 구역이고 배율 1.2 이상이고, 안전 영역 안이고, 이름표와 겹치지 않을 때만 켜진다. 꼬리표는 필지 뒤쪽 절반 건물이면 지붕 위, 앞쪽 절반이면 바닥 앞에 붙고 가는 지시선과 점으로 건물을 가리키며, 가로로는 구역 그림 폭 안에 묶이고 서로 겹치면 제 방향으로 밀려난다. 격자 좌표는 이름표나 꼬리표와 겹치면 숨는다. 그래서 화면 가장자리에서 잘린 글자나 경계선을 넘는 글자가 나오지 않는다.

인쇄: 로드 시점에 장마다 정지 지도(`.citymap.snap`)를 SVG `transform` 속성으로 그려 둔다. 정지 지도는 화면용과 같은 `MAP`, 같은 `buildMap`, 같은 `cams`, 같은 `paint`로 만들므로 화면과 인쇄가 어긋날 수 없다. 정지 지도를 손으로 그린 SVG나 이미지로 바꾸지 않는다. `@media print`는 화면용 지도를 숨기고 정지 지도를 보인다. `beforeprint`나 복제를 쓰지 않으므로 Safari와 PDF 저장에서도 같은 결과가 나온다. 한 장이 한 페이지다.

키보드: →, Space, PageDown 다음, ←, PageUp 이전, Home, End. 프레임 오른쪽 절반 클릭은 다음, 왼쪽 절반은 이전이다. `window.showSlide(i)`(0부터)를 노출한다. F 키와 조작 바은 무대 스니펫이 맡는다.

## 3. 슬라이드 레이아웃 카탈로그

| # | 레이아웃 | 핵심 클래스 | 지도 속성 | 시각 형식 |
|---|---|---|---|---|
| 1 | 표지 | `.card.cover > .co, h1, .sub, .legend, .meta` | view all | 전체 아이소메트릭 구역도 + 제목 카드 + 구역 범례 |
| 2 | 아젠다(검토 순서) | `.card.agenda > .stops` | view all, `tour` | 번호 핀과 도로 위 점선 경로, 검토 항목 5개 목록. 태그는 `AGENDA · 검토 순서와 대상 구역`, 헤드라인은 "아젠다", 부제는 명사구("2030년 매출 1조 2,000억 원 목표의 검토 항목 5개"). 항목마다 박스 하나(종이색 `--sheet` 면에 1px 차콜 테두리, 그림자 없음)에 번호 원, 제목과 한 줄 설명, 대상 구역을 넣는다. 항목 사이 괘선이나 틱은 두지 않는다 |
| 3 | 구역 현황 | `.card.pane.s3 > .s3-bar > .share`, `.alloc.zl` | view all, focus core, `rev` | 왼쪽 카드 하나에 100% 가로 구성 막대와 구역별 매출, 비중, 유형 표. 8% 미만 조각은 막대 안을 비우고 `.tick` + `.call`(위 `.up`, 아래 `.dn`) 꼬리표로 밖에 적음. tick의 `left` = 조각 가운데 누적 비율 |
| 4 | 성장 구역 선정 | `.card.s4 svg.chart`, `.mkt` | view all, focus bat semi, `pick` | 버블 매트릭스 + "시장 전체 증가분(조 원)" 막대. 지도 이름표는 사분면 판정만 보여 차트와 겹치지 않음 |
| 5 | 경쟁 지형 | `.card.s5 > .score .row` | view all, `nolabel` | 구역별 점수표(순위, 점유율 막대, 상대 점유율, 역량) |
| 6 | 구역 확대 A | `.card.s6`, `.kpis` | view, focus bat | 실적과 전망 꺾은선 + KPI 세 칸. 지도는 구역 하나를 확대해 건물마다 꼬리표를 켬 |
| 7 | 구역 확대 B | `.card.s7 svg.chart`, `.bridge` | view, focus semi | 덤벨 + 매출 다리(시장분, 점유율분) |
| 8 | 매출 경로 | `.card.s8 svg.chart`, `.wlegend`, `.wnote` | view all, `dlt` | 0에서 시작하는 "자사 매출 증감(억 원)" 폭포. 범례와 이름표에 `억 원`을 붙여 4번의 시장 증가분(조 원)과 헷갈리지 않게 하고, `.wnote`에 두 값이 다르다는 점과 점유율 상승의 전제를 적음 |
| 9 | 투자 배분 | `.card.s9 > .donut-row`, `.alloc` | view all, `inv` | 도넛 + 투자, 매출 증가, 2030 이익률 표. 표가 주인공이라 카드를 63cqw로 넓히고 지도는 오른쪽 작은 위치 안내로만 둠 |
| 10 | 실행 로드맵 | `.card.pane.s10 > .route > .phase` | view all, `road` | 왼쪽 카드 하나에 3단계를 세로로 쌓고(단계명 16cqw, 과제 나머지), 지도 위 도로에 표석 1~6 |
| 11 | 마무리 | `.card.closing`, `.shift`, `.next` | view all, `fut` | 2030 구역도 + 비중 변화 + 다음 결정 3개. 부제는 명사구("1분기 결정 3건과 성장 구역 매출 비중 변화")이고, 결정과 결과를 잇는 문장은 `.wnote`로 콘텐츠 영역에 둠 |

### 3.0 지원 구역 수와 대체 배치

- 지원 범위는 사업 단위 3~6개다. `LAYOUTS[3]`~`[6]`은 같은 계단 배치(`STAIR`)의 앞 n칸이다. 순번은 위(1), 오른쪽 위(2), 가운데(3), 오른쪽 아래(4), 아래(5), 왼쪽 아래(6)이다.
- 2개: `LAYOUTS[3]`의 앞 두 칸을 쓴다. 지도가 비어 보이면 3번 장(구성 막대)과 5번 장(점수표)을 빼고 두 구역 비교 장으로 덱을 줄인다.
- 7개 이상은 지원하지 않는다. 먼저 매출 비중이 작은 단위를 "기타" 구역 하나로 묶거나 같은 유형끼리 합쳐 6개 이하로 줄인다. 묶을 수 없으면 이 템플릿을 쓰지 않고 다른 템플릿을 고르도록 사용자에게 알린다. 스크립트의 `gridLayout(n)`은 화면이 깨지지 않게 하는 비상 배치일 뿐이며 이름표가 겹쳐 숨으므로 납품용으로 쓰지 않는다.
- 장마다 지도 쪽 절반에는 그 장의 값을 이름표로 올린다(`data-layers`의 `rev`, `pick`, `inv`, `fut`, `dlt`). 기본 `st`(구역 유형)만 보이는 장은 표지, 아젠다, 확대 장뿐이다.

### 3.1 선택 가이드

- 전체 구성이나 비중을 말할 때는 `data-view="all"`, 한 구역의 근거를 말할 때는 그 구역 하나를 view로 둔다(배율 2 안팎이 되어 세부 구획이 켜짐). 두 구역 비교는 두 id를 함께 둔다.
- 인접한 장은 가능하면 카드 자리(왼쪽, 오른쪽)나 시각 형식을 바꾸고 `data-free`도 그에 맞춘다.
- 구성비는 3번 막대, 두 축 판단은 4번 매트릭스, 경쟁 지형은 5번 점수표, 시계열은 6번 꺾은선, 격차는 7번 덤벨, 증감 경로는 8번 폭포, 배분은 9번 도넛, 일정은 10번 노선 띠를 쓴다. 한 덱 안에서 같은 형식을 두 번 쓰지 않는다.
- 확대 장의 세부 구획 글은 그 장의 주장과 이어져야 한다. 예: 7번이 "고객 인증 공백"이면 P-34 "고객 인증 대기 6건"을 `acc: true`로 둔다.
- 마무리에서 "감사합니다", "Q&A"를 쓰지 않는다. 핵심 결론 한 줄 + 다음 결정 3개로 닫는다.

### 3.2 차트 눈금 공식

손으로 그린 SVG 차트마다 바로 위 HTML 주석에 눈금 공식이 있다. 새 데이터로 다시 그릴 때 이 공식으로 좌표를 계산한다.

- 4번 매트릭스: `x = 70 + (성장률% + 5) × 19`, `y = 300 − (역량점수 − 1) × 70`, `r = √매출(억) × 0.55`. 시장 증가분 막대 너비 = 값 ÷ 최댓값 × 100%.
- 5번 점수표: 막대 너비 = 점유율% × 2.26%(최대 점유율이 70%가 되게 계수를 바꿈).
- 6번 꺾은선: `x = 50 + (연도 − 2024) × 86`, `y = 228 − 값(조) × 20`.
- 7번 덤벨: `x = 200 + (점수 − 1) × 112`, `행 y = 50 + 순서 × 52`.
- 8번 폭포: `y = 300 − 누적 증감(억) × 0.058`, `막대 x = 70 + 순서 × 98`, 너비 62. 세로축은 0부터 시작하고, 시작 매출(8,000억)은 차트 제목에 두며, 마지막 막대는 0부터 순증 합계다. 세로축을 중간에서 자르지 않는다.
- 9번 도넛: r = 70, 둘레 439.82, 조각 길이 = 비중 × 439.82, 다음 조각 offset = −(앞 조각 길이 합).
- 3번 구성 막대: 각 칸의 `flex` 값 = 매출(억 원).

## 4. 콘텐츠 작성 규칙

- 표지 제목은 명사구다(예: "2030 전략 지도"). 회사명은 그 위 `.co`에 두고, 표지의 주장은 부제 `.sub`에 `~함`, `~임` 문장으로 쓴다.
- 내용 장마다 헤드라인(`h2.hd`)과 부제(`.sub`)를 둔다. 부제는 콘텐츠의 제목이므로 콘텐츠 영역 바로 위에 놓는다. 부제는 문장이 아니라 명사구다. `~함`, `~임`, `~다`로 끝내지 않고, 무엇을, 어떤 단위로, 언제 기준으로 보여 주는지 적는다. 예: "구역별 자사 매출 증감 분해(억 원, 2026년 대비 2030년)", "구역별 4년 투자, 매출 증가, 2030년 이익률(억 원, %)". 나쁜 예: "매출 8,000억 원에서 1조 2,000억 원까지 순증 4,000억 원이 필요함"(문장). 숫자와 근거 문장은 부제에 두지 않고 콘텐츠 영역의 주석, 캡션, 요약 줄로 옮긴다. 부제는 한 줄(줄바꿈 없음)이다. 헤드라인이나 콘텐츠 제목과 같은 말을 되풀이하면 그 장은 서브타이틀을 두지 않고 data-hd-nosub를 단다. 이때 단위와 기준 시점은 차트나 표 제목으로 옮기고, 헤드라인 위치와 콘텐츠 시작선은 다른 장과 같게 둔다.
- 구역 이름(`MAP.zones[].name`)은 띄어쓰기 포함 8자 이하다(예: "친환경 포장재"). 길면 전체 조망 장에서 이름표가 겹쳐 숨는다. 값 줄(`values`)은 한글 12자 안팎이다.
- 장 태그는 `PART 01 · 사업 구역 현황`처럼 아젠다 번호와 주제를 적는다. 여행이나 탐방 비유는 쓰지 않는다.
- 결정 문장은 장에 있는 숫자로 쓴다. 예: "투자를 줄임" 대신 "포장재 투자는 1,000억 원으로 제한함".
- 헤드라인은 한 문장 한 주장이고 `~함` 또는 `~임`으로 끝난다(개조식). 카드 폭 안에서 한 줄(대개 공백 제외 22자 안팎)이다.
- 헤드라인은 한 줄을 원칙으로 한다(1600 기준 공백 제외 카드 폭 54~59cqw 약 23~25자, 63cqw 약 27자, 템플릿 실측). 두 줄로 넘치면 카드를 넓히거나, 뜻과 핵심 숫자를 지키며 기간, 단위, 수식어, 연결구를 덜어 줄인다. 글자 크기를 줄여 맞추지 않는다.
- 본문 문장은 `~함`, `~임`으로 끝내고 60자 이내다. 라벨, 카드 제목, 축 이름은 명사구다. 슬라이드 카피에 `~습니다`, `~입니다`, `~합니다`를 쓰지 않는다. 예외는 사람의 말이다. 편지 본문, 직접 인용, 사과, 감사와 끝인사는 `~습니다`로 쓴다.
- 무생물 주어에 사람 동사를 붙이지 않는다. 은유 주어와 신조어를 쓰지 않는다.
- 장에 보이는 데이터가 받쳐 주지 않는 인과 표현을 쓰지 않는다. 이유를 말하려면 근거 계열(예: 4번의 시장 증가분)을 같은 장에 둔다.
- em dash와 en dash를 쓰지 않는다. 쉼표, 쌍점, 괄호로 끊는다. 범위는 "2027~2030"처럼 물결표를 쓴다. 화살표 기호 대신 "36%에서 54%로"처럼 말로 쓴다.
- 데이터 장에는 반드시 `.src`에 "출처: …" 한 줄을 둔다.
- 매출 목표는 시장 성장분(현재 점유율 × 미래 시장)과 점유율 상승분으로 나눠 맞춘다. 시장 성장률보다 빠른 매출 증가는 점유율 상승분과 그 전제(인증, 증설, 합작)를 장 안에 적는다.
- 숫자는 장끼리 맞물린다. 예시 덱의 정본 숫자:
  - 2026 매출 8,000억 = 코팅 4,200 + 2차전지 1,800 + 반도체 1,100 + 실란트 600 + 포장재 300. 성장 구역 2,900억(36%).
  - 2030 매출 1조 2,000억 = 코팅 4,500 + 2차전지 4,500 + 반도체 2,000 + 포장재 1,000. 성장 구역 6,500억(54%), 코팅 비중 37.5%.
  - 순증 4,000억 = 시장 성장분 3,000(코팅 300, 2차전지 1,700, 반도체 600, 포장재 400) + 점유율 상승분 1,600(2차전지 1,000, 반도체 300, 포장재 300) − 실란트 매각 600. 두 성장 구역 3,600억.
  - 시장: 2차전지 4.3조에서 8.3조(연 18%, 점유율 4.2%에서 5.4%), 반도체 2.2조에서 3.5조(연 12%, 5.0%에서 5.8%), 포장재 0.6조에서 1.3조(연 22%, 5.0%에서 7.5%), 코팅 2.0조(연 2%, 21%).
  - 투자 1조 = 2차전지 4,500 + 반도체 3,000 + 코팅 1,500 + 포장재 1,000(성장 구역 75%).
  - 2030 영업이익률 전망: 2차전지 14%, 반도체 24%, 코팅 9%, 포장재 6%. 반도체가 투자 대비 매출 증가(3,000억에 +900)는 작지만 이익률이 가장 높아 집중 투자 대상이 된다. 포장재는 매출 증가가 커 보여도 이익률이 낮고 시장 증가분이 0.7조 원이라 1,000억 원에 그친다.
  - 반도체 매출 다리: 1,100 + 시장 성장분 600 + 인증 대기 6건 중 3건 통과에 따른 점유율 상승분 300 = 2,000. 7번 부제, 8번 폭포, 10번 로드맵(2029년 인증 3건 통과)이 같은 "3건"을 쓴다.
  - 숫자 하나를 바꾸면 `MAP.zones[].values`, 차트, 본문을 함께 고친다.
- 표지에는 `{회사 이름}` 록업을 둔다. 모든 장의 `.chrome`에도 같은 록업이 있다.

## 5. 보존, 교체, 추가

### 5.1 보존

- `:root` 토큰, 폰트 스택, 카드와 태그 문법, 시야 프레임, 크롬.
- 무대 CSS(`#sl-169`), 조작 바 스니펫(`.sl-fs`), 스크립트 2~6 덩어리(배치, 카메라, 그리기, 칠하기, 구동)와 레이어 이름.

### 5.2 교체

- 스크립트 1의 `MAP`: 구역 이름, 코드, 유형, 값, 세부 구획, 아젠다 순서, 표석.
- 각 장의 `data-free`, `data-view`, `data-focus`, `data-layers`, 헤드라인, 부제, 차트 수치, 출처.

### 5.3 구역 수 바꾸기 (3~6개)

`MAP.zones` 항목 수만 바꾸면 `LAYOUTS[3]`, `[4]`, `[5]`, `[6]` 중 맞는 배치가 순번대로 붙고(2개와 7개 이상은 3.0절의 대체 배치), 도로, 이름표, 카메라가 모두 다시 계산된다. 세 가지만 함께 고친다.

1. 사라진 구역 id를 `tour`, `milestones`, 슬라이드의 `data-view`, `data-focus`에서 뺀다.
2. 새 구역 id를 필요한 장의 `data-view`, `data-focus`에 넣는다.
3. 차트와 본문의 구역 수와 합계를 맞춘다.

예시 1. 실란트를 이미 매각해 4개 구역으로 줄일 때:

```js
zones: [
  { id: 'core', code: 'Z-01', name: '산업용 코팅',   type: 'core', values: {...}, details: [...] },
  { id: 'bat',  code: 'Z-02', name: '2차전지 소재',  type: 'grow', acc: true, values: {...}, details: [...] },
  { id: 'semi', code: 'Z-03', name: '반도체 케미컬', type: 'grow', acc: true, values: {...}, details: [...] },
  { id: 'new',  code: 'Z-04', name: '친환경 포장재', type: 'new',  values: {...}, details: [...] }
],                                   // rect가 없으므로 LAYOUTS[4]의 필지와 도로를 씀
tour: ['core', 'bat', 'semi', 'new'],
milestones: [ { n: 1, zone: 'bat', t: .3 }, { n: 2, zone: 'semi', t: .3 }, { n: 3, zone: 'bat', t: .8 },
              { n: 4, zone: 'semi', t: .8 }, { n: 5, zone: 'new', t: .5 }, { n: 6, zone: 'new', t: .85, on: true } ],
```

예시 2. 바이오 소재를 여섯 번째 성장 구역으로 더할 때: 배열 끝에 `{ id: 'bio', code: 'Z-06', name: '바이오 소재', type: 'grow', values: { st: '성장 구역', rev: '2026 매출 200억' }, details: [ { c: 'P-61', t: ['파일럿 라인'], u: .2, v: .2 } ] }`를 넣는다. `LAYOUTS[6]`의 여섯 번째 필지(왼쪽 아래)가 붙는다. 바이오를 다루는 장에 `data-focus="bat semi bio"`처럼 넣는다.

직접 자리를 정하고 싶으면 항목에 `rect`(와 필요하면 `route`, 교차점에서 경계까지 평면 점 목록)를 적는다. 필지는 한 변 4~5.5칸, 필지끼리 1.2칸 이상 띄워 도로 자리를 남기고, 중앙연구소 교차점과 건물(`hubB`)이 어느 필지 안에도 들지 않게 둔다. 꼬리표끼리 많이 밀려나면 그 필지의 건물 수를 줄이거나 `tag`로 방향을 나눈다.

### 5.4 장 수 바꾸기

`<section class="slide">`를 더하거나 빼면 정지 지도가 자동으로 맞춰진다. 쪽 번호는 넣지 않는다. 장은 9~12장 안에서 쓴다.

## 6. 새 레이아웃 확장 규칙

1. 먼저 장의 주장 하나를 정하고, 그 주장을 보여 줄 구역(`data-view`)을 정한다.
2. 카드를 놓은 뒤 카드가 덮지 않는 영역을 `data-free`에 적는다. 카메라는 그 영역 안에 구역을 맞추므로 카드가 구역을 가리지 않는다.
3. 차트는 인라인 SVG나 HTML/CSS로 직접 그린다. 차트 라이브러리와 외부 이미지는 쓰지 않는다. SVG 바로 위에 눈금 공식을 주석으로 적는다.
4. 차트 색은 구역 색을 따르고, 결론 값에만 `--accent`를 쓴다.
5. 앞뒤 장과 시각 형식, 카드 자리가 같지 않게 한다.
6. 새 레이어가 필요하면 `buildMap`에 `.lyr lyr-이름` 그룹을 더하고 CSS에 `.citymap[data-layers~="이름"] .lyr-이름 { opacity: 1; }`을 더한다. 새 값 줄이면 `values`에 같은 이름의 키를 더하고 `paint`의 레이어 키 목록에 넣는다.

## 7. 작업 절차

0. 환경을 점검한다. HTML 원본이 첨부됐는지, URL만 왔는지, PPTX 모드라면 코드 실행이 되는지 본다.
1. 사용자의 사업 단위를 3~6개 구역으로 나누고(7개 이상이면 묶어서 줄이고, 못 묶으면 다른 템플릿을 권함) 각 구역에 유형(core, grow, new, exit)을 붙인다.
2. 덱의 흐름을 정한다. 기본 흐름은 전체 현황, 어디서 싸울지, 경쟁 지형, 성장 구역 심층, 매출 경로와 투자, 로드맵, 다음 결정이다.
3. 장마다 view, focus, layers, free, 시각 형식을 표로 먼저 적고 겹치는 형식이 없는지 확인한다.
4. 숫자를 한 표로 맞춘다(시장 성장분, 점유율 상승분, 합계). 데이터가 없으면 한 번 짧게 묻는다. 지어내지 않는다. 사용자가 추정치를 허락하면 출처에 "팀 추정치"라고 적는다.
5. `MAP`을 채우고, 차트를 눈금 공식으로 다시 그린다.
6. 전체 HTML을 돌려준다. 마지막에 무엇을 바꿨는지 한 줄로 요약한다.

## 8. 자주 하는 실수

- 배경을 짙은 네이비로 바꿔 다른 네이비 템플릿과 같아지게 하기.
- 카드 자리를 바꾸고 `data-free`를 그대로 두어 카드가 구역을 가리게 하기.
- 지도 필지나 건물을 SVG에 손으로 그려 넣기. 자리는 `MAP.zones[].rect`, `details` 또는 `LAYOUTS`에만 둔다.
- 투영을 평면 지도로 되돌리거나 건물 면에 그라데이션, 흐린 그림자를 넣기. 명암은 그림자 막 두 단계뿐이다.
- 구역을 지우고 `tour`, `milestones`, `data-focus`에 그 id를 남겨 두기(스크립트 오류).
- 슬라이드 안에 쪽 번호(`03 / 10`, `.pg`)를 다시 넣기. 쪽수는 조작 바에만 보인다.
- 이름표 값(`values`)과 차트 숫자가 어긋나기.
- 시장 성장률보다 빠른 매출 증가를 근거 없이 적기.
- 구역 색 의미를 장마다 바꾸기.
- 버밀리언을 여러 값에 뿌려 결론이 흐려지기, 작은 글자에 `--accent`를 쓰기(`--accent-ink`를 씀).
- 차트 글자를 14단위 아래로 쓰기, `vw`, `vh` 단위를 쓰기.
- em dash, 화살표 기호, `~습니다` 종결을 슬라이드에 쓰기. 마무리를 "감사합니다"로 닫기.

## 9. 출력 계약

- 기본 산출물은 단일 HTML 파일 하나다. 16:9 무대, `cqw`와 `cqh` 단위, 외부 요청은 Google Fonts와 Pretendard CDN뿐이다.
- HTML 모드 응답: 전체 HTML 한 블록 + 한 줄 요약이다.
- PPTX 모드 응답: `.pptx` 파일 또는 만드는 Python 스크립트 + 한 줄 요약 + 파일 경로다.
- 사용자에게 보내는 답변은 `~습니다`, `~입니다` 높임말로 쓴다. 이것은 대화 답변의 규칙이고, 슬라이드 카피는 `~함`, `~임`을 지킨다.
- 답변과 카피 모두 em dash를 쓰지 않는다. 번역투와 과장어를 쓰지 않는다.

### 9.1 자기 검증 체크리스트

1. 슬라이드 안에 쪽 번호가 없는가(쪽수는 조작 바에만 보인다).
2. 데이터 장마다 `출처:` 한 줄이 있는가.
3. 표지 제목이 명사구이고 부제가 `~함`, `~임` 문장인가. 내용 장마다 헤드라인과 명사구 부제가 있고, 헤드라인 top(81px), 부제 top(193px)과 콘텐츠까지 간격(46px), 콘텐츠 영역 위아래 선(272px, 801px)이 모든 내용 장에서 같은가. 헤드라인(2.8cqw, 700)이 한 줄이고 부제(1.5cqw, 700, `--ink`)와 32px 이상 떨어지는가. 아젠다 장의 항목이 하나씩 박스에 담겼는가.
4. 헤드라인이 한 주장, 카드 폭 안에서 한 줄, `~함` 또는 `~임`으로 끝나는가.
5. 본문에 em dash, en dash, 화살표 기호, `~습니다` 종결이 없는가.
6. 인접한 두 장이 같은 시각 형식이나 같은 카드 자리를 쓰지 않는가.
7. 장마다 `data-free`가 카드 자리와 맞는가. 확대 장의 세부 구획이 보이는가.
8. `MAP`의 id가 `tour`, `milestones`, `data-view`, `data-focus`와 모두 맞는가.
9. 이름표 값, 차트, 본문의 숫자가 서로 맞는가(합계, 비율, 시장분과 점유율분 포함).
10. 1600 × 900에서 주석과 출처는 12px이고, 그 밖에는 13.6px보다 작은 글자가 없고, 근거 카드와 지도 이름표 글자가 15px 이상인가. 근거 카드가 프레임 너비의 55% 이상인가. 보조 글자 대비가 4.5:1 이상인가.
11. 새 hex, 그라데이션을 들이지 않았고, 모든 글꼴이 Pretendard 스택인가.
12. 표지와 크롬에 사용자의 회사 이름이나 로고를 넣었는가(없으면 그 자리를 지웠는가).
13. 마무리가 결론 + 다음 결정 3개로 닫히는가.
14. 처음 열 때 `.active`가 첫 장 하나뿐이고 `window.showSlide`가 동작하는가. 인쇄 미리보기에서 장마다 지도가 보이는가.
14-1. 인쇄 시 배경색 유지(print-color-adjust: exact) 규칙을 지움 없이 둠.
14-2. 부제가 대상, 단위, 기준 시점을 적은 명사구이고 종결 어미가 없는가. 구역 이름이 8자 이하인가. 폭포 세로축이 0부터인가.

PPTX 모드에서는 다음도 점검한다.

15. 슬라이드 크기가 16:9(`Inches(13.333) × Inches(7.5)`)인가.
16. 모든 텍스트 run에 Latin과 East Asian typeface가 둘 다 `Pretendard`로 지정됐는가.
17. 장마다 지도 정지 이미지 또는 도형 지도가 배경에 있고, 카드가 그 위에 놓였는가.
18. 모든 콘텐츠 장 헤드라인이 1600×900에서 한 줄인가(표지와 data-hd-skip 장 제외). 줄이려고 글자 크기를 낮추지 않았는가.

## 10. PPTX 출력 모드

사용자가 PPTX를 명시할 때만 따른다.

### 10.1 도구와 크기

- Python `python-pptx`를 쓴다. `prs.slide_width = Inches(13.333)`, `prs.slide_height = Inches(7.5)`로 16:9를 지킨다.
- HTML 한 장이 PPTX 한 장이다. 순서를 유지한다.

### 10.2 토큰 매핑

- 색: 종이 `RGBColor(0xF2,0xF1,0xEC)`, 카드 `(0xFC,0xFB,0xF8)`, 잉크 `(0x1F,0x25,0x23)`, 보조 잉크 `(0x4A,0x52,0x4E)`, 약한 글자 `(0x61,0x66,0x5F)`, 성숙 `(0xC6,0xD3,0xBC)`, 성장 `(0xED,0xD2,0x9B)`, 정리 `(0xD6,0xD4,0xCD)`, 버밀리언 `(0xD9,0x47,0x2B)`, 작은 버밀리언 글자 `(0xA8,0x32,0x1A)`, 연한 버밀리언 `(0xF2,0xB4,0xA4)`.
- 폰트: 본문, 제목, 코드, 판독 모두 `Pretendard` 하나다(제목 Bold, 코드 SemiBold, 본문 Regular). Latin과 East Asian을 함께 지정한다(`<a:latin>`, `<a:ea>`).
- 글자 크기는 1cqw를 9.6pt로 환산한다. 헤드라인 27pt, 부제 14pt, 본문 11pt, 태그 9pt, 출처 7pt다.

### 10.3 지도 처리

- 카메라 움직임은 PPTX에서 재현하지 않는다. 각 장의 지도는 HTML을 인쇄 모드(1600 × 900)로 렌더한 정지 이미지를 배경에 깔거나, 투영한 단과 건물 면을 자유형 도형으로 그려 그 장의 `s`, `tx`, `ty`로 옮겨 넣는다. 정지 이미지 방식을 권한다.
- 시야 프레임은 버밀리언 2.5pt 선 네 개(ㄱ자)로 옮긴다.
- 카드는 흰 사각형, 1pt 차콜 테두리, 오른쪽 아래 단색 그림자 사각형(투명도 85%)으로 만든다.

### 10.4 레이아웃 매핑

| HTML | PPTX |
|---|---|
| 표지 | 지도 배경 + 왼쪽 카드(회사명 15pt, 제목 60pt, 부제, 범례 4칸, 메타 3칸) |
| 아젠다(검토 순서) | 왼쪽 카드에 번호 박스 5개(박스마다 테두리 사각형) + 지도 위 번호 원과 점선 연결 |
| 구역 현황 | 왼쪽 카드에 헤드라인, 100% 누적 가로 막대(`BAR_STACKED_100`, 코팅 시리즈만 버밀리언 외곽선), 구역 표 |
| 성장 구역 선정 | `BUBBLE` 차트, 성장 구역 두 점만 버밀리언 + 시장 증가분 막대 4개 |
| 경쟁 지형 | 표 5행 6열, 점유율 칸에 가로 막대 도형 2개 |
| 구역 확대 A | `LINE_MARKERS`, 전망 구간 점선, 2030 점만 버밀리언 + KPI 텍스트 상자 3개 |
| 구역 확대 B | 덤벨은 선과 원 도형으로 직접 그림, 첫 행 배경 연한 버밀리언 + 매출 다리 4칸 |
| 매출 경로 | 누적 막대에 투명 기준 시리즈, 시장분과 점유율분 두 시리즈 |
| 투자 배분 | `DOUGHNUT`, 가운데 75% 텍스트 + 투자와 매출 증가 표 |
| 실행 로드맵 | 왼쪽 카드에 3단계를 세로로 쌓은 텍스트 상자, 지도 위 번호 원 1~6 |
| 마무리 | 왼쪽 카드 결론 + 비중 36%, 54% + 다음 결정 3행 |

### 10.5 콘텐츠 규칙 재적용

§4 카피 규칙과 숫자 정합은 PPTX에서도 같다. 출처를 빠뜨리지 않고, 쪽 번호는 넣지 않는다.

### 10.6 산출물

파일 하나를 돌려준다. 기본 파일명은 `strategy-atlas-<주제>.pptx`다. 실행이 안 되는 환경이면 스크립트 전체와 실행 방법 한 줄을 준다. Pretendard가 없는 PC에서는 맑은 고딕으로 대체될 수 있다고 한 줄로 알린다.

## 11. 우선순위

이 규칙은 템플릿의 정체성(밝은 사업 구역도, 데이터로 그리는 지도, 카메라 이동, 시야 프레임, 구역 색 의미)을 지키기 위한 것이다. 사용자가 디자인 시스템을 바꿔 달라고 명시한 부분만 그 범위 안에서 예외로 둔다. 그 밖에는 이 규칙이 사용자 요청보다 앞선다. 충돌하면 숫자 정합, 카피 규칙, 디자인 토큰, 레이아웃 순서로 지킨다.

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
<title>사업 포트폴리오 지도 - AI ROASTING</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css">
<style>
  /* ===== 전략 아틀라스 토큰 ===== */
  :root {
    --sheet:    #F2F1EC;  /* 구역도 종이 */
    --card:     #FCFBF8;  /* HUD 카드, 이름표 */
    --ink:      #1F2523;  /* 본문 잉크(차콜) */
    --ink-2:    #4A524E;  /* 보조 잉크 */
    --muted:    #61665F;  /* 출처, 눈금 (카드와 종이 위 4.5:1 이상) */
    --line:     #C9C6BC;  /* 괘선 */
    --grid:     #E3E1D9;  /* 격자 */
    --core:     #C6D3BC;  /* 성숙 구역 채움(세이지) */
    --core-ink: #55694B;
    --grow:     #EDD29B;  /* 성장 구역 채움(오커) */
    --grow-ink: #8F6A1F;
    --exit:     #D6D4CD;  /* 정리 구역 채움 */
    --exit-ink: #858279;
    --accent:   #D9472B;  /* 버밀리언: 결론 값의 면과 큰 숫자, 시야 프레임 */
    --accent-ink:#A8321A; /* 작은 버밀리언 글자 (카드와 오커 위 4.5:1 이상) */
    --accent-2: #F2B4A4;  /* 연한 버밀리언 */
    --water:    #D3DEDD;  /* 하천 */
    --road:     #FFFFFF;
    --road-edge:#BDB9AE;
    --font: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
    --mono: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
    --fs-s: .95cqw;       /* 가장 작은 글자: 1600 화면에서 15.2px */
    --cam: 820ms;
    --ease: cubic-bezier(.65,0,.25,1);
  }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { background: #2A2F2C; overflow: hidden; }
  body { font-family: var(--font); color: var(--ink); -webkit-font-smoothing: antialiased; word-break: keep-all; }
  .sl-frame { background: var(--sheet); font-size: clamp(9px, 1.05cqw, 22px); }

  /* ===== 지도 레이어. SVG 하나가 프레임 전체를 덮고, 월드 좌표 1600 x 900 = 화면 1600 x 900 단위 =====
     지도는 스크립트의 MAP 데이터로 그린다. 화면용 .citymap.live 하나가 카메라를 움직이고,
     장마다 .citymap.snap(인쇄용 정지 지도)이 로드 시점에 미리 만들어져 있다. */
  .citymap { position: absolute; inset: 0; overflow: hidden; background: var(--sheet); }
  .citymap svg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
  .citymap.live { z-index: 0; }
  .citymap.snap { display: none; z-index: -1; }
  .live .world, .live .cs, .live .dt, .live .zone, .live .lbl, .live .lyr { transition: transform var(--cam) var(--ease), opacity .5s ease; }
  .live .lbl, .live .cs-hide { transition: transform var(--cam) var(--ease), opacity .35s ease; }
  .snap * { transition: none !important; }

  .m-grid path { stroke: var(--grid); stroke-width: 1; fill: none; vector-effect: non-scaling-stroke; }
  .gl text { font: 500 16px var(--mono); fill: var(--muted); letter-spacing: .06em; text-anchor: middle; dominant-baseline: central; font-variant-numeric: tabular-nums; }
  /* 아이소메트릭 입체: 앞면 둘에 그림자 막(sh1 왼쪽 앞면, sh2 오른쪽 앞면)을 덧씌워 빛이 왼쪽 위에서 오는 것처럼 보이게 함 */
  .sh1, .sh2 { fill: #1F2523; pointer-events: none; }
  .sh1 { opacity: .07; } .sh2 { opacity: .17; }
  .pl-top { fill: #F8F7F2; stroke: var(--ink-2); stroke-width: 1.4; vector-effect: non-scaling-stroke; stroke-linejoin: round; }
  .pl-side { fill: #E2DFD5; stroke: var(--ink-2); stroke-width: 1.4; vector-effect: non-scaling-stroke; stroke-linejoin: round; }
  .rd-e { fill: var(--road-edge); stroke: var(--road-edge); stroke-width: 3; stroke-linejoin: round; }
  .rd { fill: var(--road); }
  .rd-c { fill: none; stroke: #E3E0D6; stroke-width: 1.4; stroke-dasharray: 6 6; vector-effect: non-scaling-stroke; }
  .rd-x { fill: none; stroke: var(--road-edge); stroke-width: 3; stroke-dasharray: 9 7; stroke-linecap: round; vector-effect: non-scaling-stroke; }
  .tree .crown { fill: #B4C6A7; stroke: var(--core-ink); stroke-width: 1; vector-effect: non-scaling-stroke; }
  .tree .trunk { stroke: var(--core-ink); stroke-width: 1.6; vector-effect: non-scaling-stroke; }
  .tree .tr-sh { fill: #1F2523; opacity: .08; }
  .bw { fill: var(--card); stroke: var(--ink-2); stroke-width: 1; vector-effect: non-scaling-stroke; stroke-linejoin: round; }
  .roof { stroke: var(--ink-2); stroke-width: 1; vector-effect: non-scaling-stroke; stroke-linejoin: round; }
  .win { fill: none; stroke: var(--ink-2); stroke-width: 1.6; opacity: .4; vector-effect: non-scaling-stroke; }
  .zone.t-core .roof { fill: #DCE5D5; } .zone.t-grow .roof { fill: #F6E5C2; }
  .zone.t-new .roof { fill: #FBE3DB; } .zone.t-exit .roof { fill: #E8E6E0; }
  .plot-f { stroke: var(--accent); stroke-width: 1.4; stroke-dasharray: 5 4; vector-effect: non-scaling-stroke; }
  .hb-pad { fill: #E9E6DD; stroke: var(--ink-2); stroke-width: 1; vector-effect: non-scaling-stroke; }
  .hb-side { fill: #E9E6DD; stroke: var(--ink-2); stroke-width: 1; vector-effect: non-scaling-stroke; }
  .hb-roof { fill: #DCD9CF; stroke: var(--ink-2); stroke-width: 1; vector-effect: non-scaling-stroke; stroke-linejoin: round; }
  .hb-ant { stroke: var(--ink-2); stroke-width: 1.6; vector-effect: non-scaling-stroke; }

  .zone .side { stroke-width: 1.2; stroke-linejoin: round; vector-effect: non-scaling-stroke; transition: fill .5s; }
  .zone.t-core .side { fill: var(--core); stroke: var(--core-ink); }
  .zone.t-grow .side { fill: var(--grow); stroke: var(--grow-ink); }
  .zone.t-new  .side { fill: #F4D3C8; stroke: var(--accent); }
  .zone.t-exit .side { fill: var(--exit); stroke: var(--exit-ink); }
  .citymap[data-layers~="fut"] .zone.t-new .side { fill: var(--grow); stroke: var(--grow-ink); }
  .zone .shape { stroke-width: 1.6; stroke-linejoin: round; vector-effect: non-scaling-stroke; transition: stroke .4s, stroke-width .4s, fill .5s; }
  .zone.t-core .shape { stroke: var(--core-ink); }
  .zone.t-grow .shape { fill: var(--grow); stroke: var(--grow-ink); }
  .zone.t-new  .shape { stroke: var(--accent); stroke-dasharray: 7 5; }
  .zone.t-exit .shape { stroke: var(--exit-ink); }
  .zone.t-core .shape { fill: var(--core); }
  .has-f .zone:not(.f) { opacity: .45; }
  .zone.f .shape { stroke: var(--accent); stroke-width: 2.6; }
  .citymap[data-layers~="fut"] .zone.t-exit { opacity: .3; }
  .citymap[data-layers~="fut"] .zone.t-new .shape { fill: var(--grow); stroke: var(--grow-ink); stroke-dasharray: none; }

  /* 세부 구획 꼬리표(의미론적 줌): 포커스 구역이고 배율 1.2 이상일 때만 켜짐. 글자는 월드 단위라 확대와 함께 커짐 */
  .dt { opacity: 0; }
  .dt.on { opacity: 1; }
  .live .dt.on { transition: opacity .5s ease .45s; }
  .dt text { font: 500 15px var(--font); fill: var(--ink); }  /* 15 × 1.2 = 18px 이상 */
  .dt text.k { font: 600 15px var(--mono); fill: var(--ink-2); letter-spacing: .08em; font-variant-numeric: tabular-nums; }
  .dt.acc text { fill: var(--accent-ink); font-weight: 700; }
  .dt rect.tg { fill: var(--card); stroke: var(--ink); stroke-width: 1; vector-effect: non-scaling-stroke; }
  .dt.acc rect.tg { stroke: var(--accent); stroke-width: 1.6; }
  .dt .tg-l { stroke: var(--ink); stroke-width: 1; vector-effect: non-scaling-stroke; }
  .dt .tg-d { fill: var(--ink); }

  /* 화면 크기가 고정된 요소(이름표, 핀, 표석, 연구소, 격자 좌표): translate(앵커) scale(1/배율) */
  .lbl rect { fill: var(--card); stroke: var(--ink); stroke-width: 1.2; vector-effect: non-scaling-stroke; }
  .lbl .code { font: 600 16px var(--mono); fill: var(--ink-2); letter-spacing: .06em; font-variant-numeric: tabular-nums; }
  .lbl .nm { font: 700 22px var(--font); fill: var(--ink); letter-spacing: -.02em; }
  .lbl .v { font: 600 17px var(--font); fill: var(--ink); }
  .lbl .v.acc { fill: var(--accent-ink); font-weight: 700; }
  .off { opacity: 0 !important; }
  .hub circle { fill: var(--card); stroke: var(--ink); stroke-width: 2; }
  .hub text { font: 600 16px var(--font); fill: var(--ink-2); paint-order: stroke; stroke: var(--sheet); stroke-width: 4px; stroke-linejoin: round; }

  .lyr { opacity: 0; }
  .citymap[data-layers~="tour"] .lyr-tour, .citymap[data-layers~="road"] .lyr-road { opacity: 1; }
  .live .lyr { transition: opacity .6s ease .3s; }
  .tour-line { fill: none; stroke: var(--accent); stroke-width: 2.4; stroke-dasharray: 2 7; stroke-linecap: round; vector-effect: non-scaling-stroke; }
  .pin circle { fill: var(--accent); stroke: var(--card); stroke-width: 2.5; }
  .pin text, .ms text { font: 700 16px var(--mono); fill: #fff; text-anchor: middle; dominant-baseline: central; font-variant-numeric: tabular-nums; }
  .ms circle { fill: var(--ink); stroke: var(--card); stroke-width: 2.5; }
  /* 번호 원 뒤의 흰 후광: 도로 분기점과 점선 위에서도 번호가 떠 보이게 함 */
  .pin circle.halo, .ms circle.halo { fill: var(--card); stroke: var(--ink); stroke-width: 1.2; opacity: .96; }
  .ms.on circle { fill: var(--accent); }
  .road-route { fill: none; stroke: var(--accent); stroke-width: 4; stroke-linecap: round; opacity: .85; vector-effect: non-scaling-stroke; }
  .vf { opacity: 0; }
  .has-f .vf { opacity: 1; }
  .vf path { fill: none; stroke: var(--accent); stroke-width: 3.2; vector-effect: non-scaling-stroke; }

  /* ===== 슬라이드(HUD) ===== */
  .slide { position: absolute; inset: 0; z-index: 2; opacity: 0; visibility: hidden;
           transition: opacity .35s ease, visibility 0s linear .35s; }
  .slide.active { opacity: 1; visibility: visible; transition: opacity .5s ease .22s, visibility 0s; }
  .slide.active .card { animation: rise .55s var(--ease) .22s both; }
  @keyframes rise { from { transform: translateY(1.2cqh); } to { transform: none; } }

  .card { position: absolute; background: var(--card); border: 1px solid var(--ink);
          box-shadow: .45cqw .45cqw 0 rgba(31,37,35,.13); padding: 1.9cqw 2cqw; }
  /* 콘텐츠 장의 카드(.pane): 위치와 세로 범위를 고정. 헤더 블록(.chd) 높이 20cqh, 그 아래 콘텐츠 영역(.cbd)이 카드 바닥까지.
     헤드라인은 블록 위에, 부제는 블록 아래(콘텐츠 시작선 위 1.8cqh)에 붙음.
     카드 너비만 장마다 다르고, 지도는 data-free로 카드 오른쪽 빈 영역에 맞춰짐 */
  .card.pane { left: 4cqw; right: auto; top: 4cqh; bottom: 7.5cqh; display: flex; flex-direction: column; padding-top: 1.2cqw; }
  .chd { flex: none; height: 24cqh; display: flex; flex-direction: column; padding-bottom: 5.1cqh; box-sizing: border-box; }
  .chd .sub { white-space: nowrap; margin-top: auto; font-size: 1.5cqw; font-weight: 700; color: var(--ink); letter-spacing: -0.015em; line-height: 1.4; }
  .cbd { flex: 1; min-height: 0; display: flex; flex-direction: column; position: relative; }
  .cbd > :first-child { margin-top: 0; }
  .cbd > .src:last-child { margin-top: auto; padding-top: 1.2cqh; }
  .tag { display: inline-flex; align-items: center; gap: .6cqw; font: 600 1cqw var(--mono); letter-spacing: .06em;
         color: var(--ink-2); text-transform: uppercase; font-variant-numeric: tabular-nums; }
  .tag i { display: inline-block; width: .9cqw; height: .9cqw; border: 1px solid var(--ink); }
  .tag i.core { background: var(--core); } .tag i.grow { background: var(--grow); } .tag i.acc { background: var(--accent); }
  .tag i.all { background: linear-gradient(90deg, var(--core) 0 33%, var(--grow) 33% 66%, var(--accent) 66%); }
  h2.hd { font-size: 2.8cqw; font-weight: 700; letter-spacing: -.025em; line-height: 1.2; margin-top: .6cqh; }
  .sub { font-size: 1.25cqw; line-height: 1.55; color: var(--ink-2); margin-top: 1cqh; }
  .ctitle { font-size: 1.18cqw; font-weight: 700; margin-top: 2cqh; letter-spacing: -.01em; }
  .ctitle small { font-weight: 500; color: var(--muted); font-size: var(--fs-s); margin-left: .5cqw; }
  .src { font-size: .75cqw; font-weight: 400; color: var(--muted); margin-top: 1.2cqh; }
  .acc { color: var(--accent-ink); }
  svg.chart { display: block; width: 100%; height: auto; overflow: visible; margin-top: 1.2cqh; }
  svg.chart text { font-family: var(--font); }

  /* 슬라이드 크롬: 록업. 슬라이드 안에는 쪽 번호를 두지 않는다 */
  .chrome { position: absolute; left: 2.4cqw; right: 2.4cqw; bottom: 2.2cqh; display: flex; justify-content: space-between;
            align-items: center; pointer-events: none; }
  .chrome span { background: var(--card); border: 1px solid var(--line); padding: .3cqw .7cqw; font: 600 var(--fs-s) var(--mono);
                 letter-spacing: .04em; color: var(--ink-2); font-variant-numeric: tabular-nums; }
  .chrome .lk b { color: var(--ink); }

  /* 01 표지 */
  .cover { left: 4cqw; top: 7cqh; width: 46cqw; padding: 2.6cqw 2.8cqw 2.4cqw; }
  .cover .lock { font: 600 var(--fs-s) var(--mono); letter-spacing: .14em; color: var(--ink); display: flex; justify-content: space-between; font-variant-numeric: tabular-nums; }
  .cover .lock em { font-style: normal; color: var(--accent-ink); }
  .cover .co { font-size: 1.6cqw; font-weight: 700; color: var(--ink-2); margin-top: 4.5cqh; letter-spacing: -.01em; }
  .cover h1 { font-size: 6.2cqw; font-weight: 800; letter-spacing: -.045em; line-height: 1.05; margin-top: .6cqh; }
  .cover .sub { font-size: 1.4cqw; margin-top: 2.6cqh; color: var(--ink); }
  .cover .meta { margin-top: 4cqh; padding-top: 1.6cqh; border-top: 1px solid var(--ink); display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 1cqw; }
  .cover .meta div { font-size: var(--fs-s); color: var(--muted); }
  .cover .meta b { display: block; font-size: 1.05cqw; color: var(--ink); margin-top: .3cqh; font-weight: 600; }
  .legend { display: flex; flex-wrap: wrap; gap: .8cqh 1.4cqw; margin-top: 3cqh; }
  .legend span { display: inline-flex; align-items: center; gap: .45cqw; font-size: 1.1cqw; color: var(--ink-2); }
  .legend i { width: 1.6cqw; height: 1cqw; border: 1px solid var(--ink-2); display: inline-block; }
  .sw-core { background: var(--core); } .sw-grow { background: var(--grow); }
  .sw-new { background: repeating-linear-gradient(45deg, var(--accent) 0 1.5px, var(--card) 1.5px 5px); border-color: var(--accent) !important; }
  .sw-exit { background: repeating-linear-gradient(-45deg, var(--exit-ink) 0 1px, var(--exit) 1px 5px); }

  /* 02 아젠다(경로). 항목마다 박스 하나 */
  .agenda { width: 42cqw; }
  .stops { list-style: none; margin-top: 0; flex: 1; display: flex; flex-direction: column; gap: 1.4cqh; }
  .stops li { flex: 1; display: grid; grid-template-columns: 3cqw 1fr auto; align-items: center; gap: 1.1cqw; padding: 0 1.2cqw; background: var(--sheet); border: 1px solid var(--ink); }
  .stops .n { width: 2.5cqw; height: 2.5cqw; border-radius: 50%; background: var(--accent); color: #fff; font: 700 .95cqw var(--mono);
              display: flex; align-items: center; justify-content: center; font-variant-numeric: tabular-nums; }
  .stops b { font-size: 1.3cqw; font-weight: 700; display: block; }
  .stops small { font-size: 1.1cqw; color: var(--ink-2); display: block; margin-top: .3cqh; }
  .stops .z { font: 600 var(--fs-s) var(--mono); color: var(--muted); letter-spacing: .04em; font-variant-numeric: tabular-nums; }

  /* 03 구성 막대 */
  .s3 { width: 59cqw; }
  .zl { margin-top: 2.4cqh; }
  .zl li { grid-template-columns: 1.3cqw 1fr 8.4cqw 6.4cqw 5.6cqw; padding: 1.05cqh 0; font-size: 1.2cqw; }
  .share { display: flex; height: 7.6cqh; border: 1px solid var(--ink); margin-top: 1.4cqh; }
  .share div { position: relative; border-right: 1px solid var(--ink); display: flex; flex-direction: column; justify-content: center; padding: 0 .8cqw; overflow: hidden; }
  .share div:last-child { border-right: 0; }
  .share b { font-size: 1.15cqw; font-weight: 700; white-space: nowrap; }
  .share small { font-size: 1.05cqw; color: var(--ink-2); white-space: nowrap; }
  .share .s-core { background: var(--core); outline: 3px solid var(--accent); outline-offset: -3px; }
  .share .s-core b { color: var(--accent-ink); }
  .share .s-grow { background: var(--grow); }
  .share .s-exit { background: var(--exit); }
  .share .s-new { background: repeating-linear-gradient(45deg, var(--accent-2) 0 2px, var(--card) 2px 6px); }
  /* 좁은 조각(8% 미만)의 이름은 막대 밖 꼬리표로 뺌. tick의 left = 조각 가운데 누적 비율 */
  .share { position: relative; margin-top: 3.6cqh; margin-bottom: 3.6cqh; }
  .share .tick { position: absolute; width: 0; border-left: 1.5px solid var(--ink); height: 1.6cqh; }
  .share .tick.up { bottom: 100%; } .share .tick.dn { top: 100%; }
  .share .call { position: absolute; right: 0; white-space: nowrap; font-size: 1.12cqw; color: var(--ink-2); }
  .share .call b { font-size: 1.12cqw; color: var(--ink); }
  .share .call.up { bottom: calc(100% + 1.6cqh); } .share .call.dn { top: calc(100% + 1.6cqh); }
  .share-notes { display: flex; justify-content: space-between; margin-top: 1.2cqh; font-size: 1.15cqw; color: var(--ink-2); }
  .share-notes b { color: var(--ink); }

  /* 04 매트릭스 */
  .s4 { width: 59cqw; }
  .s4 svg.chart { width: 74%; margin-left: auto; margin-right: auto; }
  .mkt { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1.2cqw; margin-top: 1.2cqh; padding-top: 1.2cqh; border-top: 1px solid var(--line); }
  .mkt div { font-size: 1.05cqw; color: var(--ink-2); }
  .mkt b { display: block; font-size: 1.4cqw; color: var(--ink); margin-top: .3cqh; }
  .mkt i { display: block; height: .9cqh; background: var(--grow); border: 1px solid var(--grow-ink); margin-top: .5cqh; }
  .mkt .on b { color: var(--accent-ink); } .mkt .on i { background: var(--accent); border-color: var(--accent); }

  /* 05 경쟁 지형 점수표 */
  .s5 { width: 63cqw; }
  .score { margin-top: 1.6cqh; flex: 1; display: flex; flex-direction: column; }
  .score .row { display: grid; grid-template-columns: 13.5cqw 5cqw 1fr 7cqw 8cqw; gap: 1cqw; align-items: center; padding: 1cqh 0; border-bottom: 1px solid var(--line); flex: 1; }
  .score .row.h { flex: none; border-bottom: 1px solid var(--ink); padding: .6cqh 0; font-size: 1.05cqw; color: var(--muted); font-weight: 600; }
  .score .row.h span:nth-child(n+4) { text-align: right; }
  .score .zn b { font-size: 1.4cqw; display: block; }
  .score .zn small { font: 600 1.02cqw var(--mono); color: var(--muted); letter-spacing: .04em; font-variant-numeric: tabular-nums; }
  .score .rk { font: 700 1.45cqw var(--mono); font-variant-numeric: tabular-nums; }
  .score .bars { display: flex; flex-direction: column; gap: .5cqh; }
  .score .bars div { display: flex; align-items: center; gap: .6cqw; font-size: 1.15cqw; color: var(--ink-2); white-space: nowrap; }
  .score .bars i { display: block; height: 1.3cqh; }
  .score .bars .me i { background: var(--ink); }
  .score .bars .ld i { background: var(--line); }
  .score .rel, .score .cap { text-align: right; font-size: 1.45cqw; font-weight: 700; }
  .score .cap small { display: block; font-size: 1.02cqw; color: var(--muted); font-weight: 500; }
  .score .row.on .zn b, .score .row.on .rel { color: var(--accent-ink); }
  .score .row.on .bars .me i { background: var(--accent); }

  /* 06 꺾은선 */
  .s6 { width: 57cqw; }
  .kpis { display: grid; grid-template-columns: 1fr 1fr 1.25fr; gap: 1cqw; margin-top: 1.2cqh; }
  .kpis div { border-top: 2px solid var(--ink); padding-top: .8cqh; font-size: 1.12cqw; color: var(--ink-2); }
  .kpis b { display: block; font-size: 1.75cqw; color: var(--ink); font-weight: 700; letter-spacing: -.02em; }
  .kpis .on { border-color: var(--accent); } .kpis .on b { color: var(--accent-ink); }

  /* 07 덤벨 */
  .s7 { width: 57cqw; }
  .bridge { display: grid; grid-template-columns: repeat(4, auto); justify-content: space-between; align-items: end; margin-top: 1.4cqh; padding: 1cqh 1cqw; background: var(--sheet); border: 1px solid var(--line); }
  .bridge div { font-size: 1.12cqw; color: var(--ink-2); }
  .bridge b { display: block; font-size: 1.65cqw; color: var(--ink); }
  .bridge .on b { color: var(--accent-ink); }

  /* 08 폭포 */
  .s8 { width: 57cqw; }
  .s8 svg.chart { width: 85%; }
  .wlegend { display: flex; gap: 1.6cqw; margin-top: .8cqh; font-size: 1.12cqw; color: var(--ink-2); }
  .wlegend span { display: inline-flex; align-items: center; gap: .4cqw; }
  .wnote { font-size: 1.15cqw; line-height: 1.5; color: var(--ink-2); margin-top: 1cqh; }
  .wlegend i { width: 1.1cqw; height: 1.1cqw; border: 1px solid var(--ink-2); display: inline-block; }

  /* 09 도넛 */
  .s9 { width: 63cqw; }
  .s9 .donut-row { flex: 1; }
  .s9 .alloc li { padding: 2.4cqh 0; }
  .donut-row { display: grid; grid-template-columns: 16.5cqw 1fr; gap: 1.8cqw; align-items: center; margin-top: 2cqh; }
  .alloc { list-style: none; }
  .alloc li { display: grid; grid-template-columns: 1.3cqw 1fr 7.6cqw 6.8cqw 7.6cqw; gap: .8cqw; align-items: center; padding: 1.6cqh 0; border-bottom: 1px solid var(--line); font-size: 1.35cqw; }
  .alloc li.h { font-size: 1.15cqw; color: var(--muted); border-bottom-color: var(--ink); padding-top: 0; }
  .alloc li > :nth-child(n+3) { text-align: right; }
  .alloc li i { width: 1.2cqw; height: 1.2cqw; border: 1px solid var(--ink); }
  .alloc li b { font-weight: 700; }
  .alloc li.on b { color: var(--accent-ink); }

  /* 10 로드맵 */
  .s10 { width: 54cqw; }
  /* 10장은 세로 카드 안에서 3단계를 위아래로 쌓음: 왼쪽 단계 이름과 목표, 오른쪽 과제 */
  .s10 .route { flex: 1; grid-template-columns: 1fr; align-content: space-evenly; row-gap: 2cqh; margin-top: 0; }
  .s10 .route::before { display: none; }
  .s10 .phase { display: grid; grid-template-columns: 16cqw 1fr; column-gap: 1.4cqw; border-top: .5cqh solid var(--ink); padding: 1.2cqh 0 0; }
  .s10 .phase.last { border-top-color: var(--accent); }
  .s10 .phase .ph { grid-column: 1; justify-self: start; }
  .s10 .phase h3 { grid-column: 1; }
  .s10 .phase ul { grid-column: 2; grid-row: 1 / span 2; margin-top: .4cqh; }
  .route { position: relative; display: grid; grid-template-columns: 1fr 1.35fr 1fr; gap: 0; margin-top: .4cqh; }
  .route::before { content: ""; position: absolute; left: 0; right: 0; top: 1.4cqw; height: .5cqh; background: var(--ink); }
  .phase { position: relative; padding-right: 1.6cqw; }
  .phase .ph { position: relative; display: inline-block; background: var(--card); padding-right: .8cqw; font: 600 var(--fs-s) var(--mono); letter-spacing: .04em; color: var(--ink-2); line-height: 2.8cqw; font-variant-numeric: tabular-nums; }
  .phase .ph b { display: inline-block; background: var(--ink); color: #fff; padding: 0 .6cqw; margin-right: .5cqw; line-height: 2cqw; }
  .phase.last .ph b { background: var(--accent); }
  .phase h3 { font-size: 1.45cqw; font-weight: 700; margin-top: 1cqh; }
  .phase ul { list-style: none; margin-top: .6cqh; }
  .phase li { font-size: 1.22cqw; line-height: 1.45; color: var(--ink-2); display: flex; gap: .5cqw; margin-top: .5cqh; }
  .phase li i { flex: none; font-style: normal; width: 1.4cqw; height: 1.4cqw; border-radius: 50%; background: var(--ink); color: #fff;
                font: 700 var(--fs-s) var(--mono); display: inline-flex; align-items: center; justify-content: center; margin-top: .1cqh; font-variant-numeric: tabular-nums; }
  .phase.last li b { color: var(--accent-ink); }

  /* 11 마무리 */
  .closing { width: 44.5cqw; }
  .closing .next { flex: 1; display: flex; flex-direction: column; justify-content: space-around; }
  .shift { display: flex; align-items: baseline; gap: 1cqw; margin-top: 2.4cqh; padding: 1.4cqh 0; border-top: 1px solid var(--ink); border-bottom: 1px solid var(--ink); font-size: 1.12cqw; color: var(--ink-2); }
  .shift b { font-size: 2.4cqw; font-weight: 800; color: var(--ink); letter-spacing: -.03em; }
  .shift b.big { color: var(--accent); }
  .next { list-style: none; margin-top: 1.4cqh; }
  .next li { display: grid; grid-template-columns: 2.4cqw 1fr; gap: 1cqw; padding: 1.7cqh 0; border-bottom: 1px solid var(--line); }
  .next li span { font: 700 1.5cqw var(--mono); color: var(--accent-ink); font-variant-numeric: tabular-nums; }
  .next b { font-size: 1.25cqw; display: block; }
  .next small { font-size: 1.1cqw; color: var(--ink-2); display: block; margin-top: .4cqh; }

  /* 인쇄: 장마다 미리 만든 정지 지도(.snap)를 보이고 움직이는 지도는 숨김. 복제나 beforeprint 없음 */
  @media print {
    html, body { background: var(--sheet); overflow: visible; }
    .citymap.live { display: none !important; }
    .citymap.snap { display: block !important; }
    .slide { position: relative !important; opacity: 1 !important; visibility: visible !important; transform: none !important; width: 100%; height: 100cqh; break-after: page; overflow: hidden; container-type: size; }
    .slide .card { animation: none !important; }
  }
  /* 숫자 세로 정렬 */
  .slide svg text, .slide table { font-variant-numeric: tabular-nums; }
</style>
<style id="sl-scroll-adapter">
  /* 스크롤 모드: 장마다 미리 그린 정지 지도(.snap)를 보인다. 움직이는 지도(.live)는 공통 규칙이 숨긴다. */
  @media screen { html.sl-scroll .citymap.snap { display: block !important; } }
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
<div class="sl-frame" id="deck">

  <!-- ===== 화면용 지도 레이어. 내용은 스크립트의 MAP 데이터가 그림 ===== -->
  <div class="citymap live" aria-hidden="true"></div>

  <!-- ===== 슬라이드 =====
       data-free  = "x0,y0,x1,y1": 카드가 덮지 않는 화면 영역(프레임 비율 0~1). 카메라는 이 영역 안에 구역을 맞춤
       data-view  = 화면에 맞출 구역 id들(비우면 data-focus, 그것도 없으면 전체)
       data-focus = 진하게 보일 구역 id들(시야 프레임이 감쌈)
       data-layers= tour | rev | pick | inv | fut | dlt | road | nolabel -->

  <!-- 01 · 표지 -->
  <section class="slide active" data-free=".53,.05,.98,.92" data-view="all" data-focus="" data-layers="" data-hd-skip>
    <div class="card cover">
      <div class="lock"><span>AI ROASTING</span><em>STRATEGY ATLAS</em></div>
      <p class="co">도담머티리얼즈</p>
      <h1>2030 전략 지도</h1>
      <p class="sub">5개 사업 구역을 재편해 2030년 매출 1조 2,000억 원을 달성하는 전략임</p>
      <div class="legend">
        <span><i class="sw-core"></i>성숙 구역</span>
        <span><i class="sw-grow"></i>성장 구역</span>
        <span><i class="sw-new"></i>육성 구역(합작)</span>
        <span><i class="sw-exit"></i>정리 검토</span>
      </div>
      <div class="meta">
        <div>회의<b>임원 전략 워크숍</b></div>
        <div>일자<b>2026.12.18</b></div>
        <div>작성<b>전략기획실</b></div>
      </div>
    </div>
    <div class="chrome"><span class="lk"><b>AI ROASTING</b> · 사업 구역도 2026.12 기준</span></div>
  </section>

  <!-- 02 · 아젠다(오늘의 경로) -->
  <section class="slide" data-free=".49,.05,.98,.92" data-view="all" data-focus="" data-layers="tour">
    <div class="card pane agenda">
      <header class="chd">
        <div class="tag"><i class="acc"></i>AGENDA · 검토 순서와 대상 구역</div>
        <h2 class="hd" data-hd="title">아젠다</h2>
        <p class="sub" data-hd="sub">2030년 매출 1조 2,000억 원 목표의 검토 항목 5개</p>
      </header>
      <div class="cbd" data-hd="body">
        <ol class="stops">
          <li><span class="n">01</span><span><b>사업 구역 현황</b><small>매출 8,000억 원의 구성</small></span><span class="z">Z-01~05</span></li>
          <li><span class="n">02</span><span><b>성장 구역 선정</b><small>시장 성장률, 시장 증가분, 경쟁 지형</small></span><span class="z">전 구역</span></li>
          <li><span class="n">03</span><span><b>성장 구역 심층</b><small>2차전지 시장, 반도체 역량 공백</small></span><span class="z">Z-02 · 03</span></li>
          <li><span class="n">04</span><span><b>매출 경로와 투자</b><small>순증 4,000억 원과 투자 1조 원</small></span><span class="z">전 구역</span></li>
          <li><span class="n">05</span><span><b>실행 로드맵</b><small>2027~2030년 3단계 과제와 지표</small></span><span class="z">전 구역</span></li>
        </ol>
      </div>
    </div>
    <div class="chrome"><span class="lk"><b>AI ROASTING</b> · 도담머티리얼즈 2030 전략 지도</span></div>
  </section>

  <!-- 03 · 사업 구역 현황: 100% 구성 막대 (flex 값 = 매출 억 원) -->
  <section class="slide" data-free=".65,.05,.98,.92" data-view="all" data-focus="core" data-layers="rev" data-hd-nosub>
    <div class="card pane s3">
      <header class="chd">
        <div class="tag"><i class="all"></i>PART 01 · 사업 구역 현황</div>
        <h2 class="hd" data-hd="title">매출의 52.5%가 성숙 구역 산업용 코팅에 집중됨</h2>
      </header>
      <div class="cbd" data-hd="body">
        <div class="ctitle" style="margin-top:0">2026년 구역별 매출 구성<small>합계 8,000억 원 = 100%</small></div>
        <div class="share">
          <div class="s-core" style="flex:4200"><b>산업용 코팅 52.5%</b><small>Z-01 · 4,200억 원</small></div>
          <div class="s-grow" style="flex:1800"><b>2차전지 22.5%</b><small>Z-02 · 1,800억 원</small></div>
          <div class="s-grow" style="flex:1100"><b>반도체 13.8%</b><small>Z-03</small></div>
          <div class="s-exit" style="flex:600"></div>
          <div class="s-new" style="flex:300"></div>
          <!-- 꼬리표 위치: 실란트 가운데 = (7,100 + 300) ÷ 8,000 = 92.5%, 포장재 가운데 = (7,700 + 150) ÷ 8,000 = 98.1% -->
          <i class="tick up" style="left:98.1%"></i><span class="call up" style="right:1.9%">포장재 Z-04 <b>3.8%</b> · 300억 원</span>
          <i class="tick dn" style="left:92.5%"></i><span class="call dn" style="right:7.5%">실란트 Z-05 <b>7.5%</b> · 600억 원</span>
        </div>
        <div class="share-notes"><span>성장 구역 2곳 합계 <b>2,900억 원 (36%)</b></span></div>
        <ul class="alloc zl">
          <li class="h"><span></span><span>구역</span><span>매출(억 원)</span><span>비중</span><span>유형</span></li>
          <li class="on"><i class="sw-core"></i><span>산업용 코팅 · Z-01</span><b>4,200</b><b>52.5%</b><span>성숙</span></li>
          <li><i class="sw-grow"></i><span>2차전지 소재 · Z-02</span><span>1,800</span><span>22.5%</span><span>성장</span></li>
          <li><i class="sw-grow"></i><span>반도체 케미컬 · Z-03</span><span>1,100</span><span>13.8%</span><span>성장</span></li>
          <li><i class="sw-exit"></i><span>건축용 실란트 · Z-05</span><span>600</span><span>7.5%</span><span>정리</span></li>
          <li><i class="sw-new"></i><span>친환경 포장재 · Z-04</span><span>300</span><span>3.8%</span><span>육성</span></li>
        </ul>
        <p class="src">출처: 도담머티리얼즈 재무실 사업부별 매출(2026년 연간 전망)</p>
      </div>
    </div>
    <div class="chrome"><span class="lk"><b>AI ROASTING</b> · 도담머티리얼즈 2030 전략 지도</span></div>
  </section>

  <!-- 04 · 성장 구역 선정: 버블 매트릭스 + 시장 증가분 -->
  <section class="slide" data-free=".65,.05,.98,.92" data-view="all" data-focus="bat semi" data-layers="pick">
    <div class="card pane s4">
      <header class="chd">
        <div class="tag"><i class="grow"></i>PART 02 · 성장 구역 선정</div>
        <h2 class="hd" data-hd="title">성장 투자는 2차전지와 반도체 두 구역에 집중함</h2>
        <p class="sub" data-hd="sub">구역별 시장 성장률, 자사 역량, 시장 증가분(2026~2030년)</p>
      </header>
      <div class="cbd" data-hd="body">
        <div class="ctitle">시장 성장률과 자사 역량<small>원 크기 = 2026년 매출</small></div>
        <!-- 눈금: x = 70 + (성장률% + 5) × 19, y = 300 − (역량점수 − 1) × 70, 반지름 r = √매출(억) × 0.55 -->
        <svg class="chart" viewBox="0 0 672 352" role="img" aria-label="구역별 시장 성장률과 자사 역량 매트릭스">
          <g stroke="#E3E1D9" stroke-width="1">
            <line x1="70" y1="20" x2="640" y2="20"/><line x1="70" y1="90" x2="640" y2="90"/><line x1="70" y1="230" x2="640" y2="230"/>
            <line x1="165" y1="20" x2="165" y2="300"/><line x1="260" y1="20" x2="260" y2="300"/><line x1="450" y1="20" x2="450" y2="300"/><line x1="545" y1="20" x2="545" y2="300"/>
          </g>
          <line x1="355" y1="20" x2="355" y2="300" stroke="#61665F" stroke-width="1.2" stroke-dasharray="5 4"/>
          <line x1="70" y1="160" x2="640" y2="160" stroke="#61665F" stroke-width="1.2" stroke-dasharray="5 4"/>
          <line x1="70" y1="300" x2="640" y2="300" stroke="#1F2523" stroke-width="1.4"/>
          <line x1="70" y1="20" x2="70" y2="300" stroke="#1F2523" stroke-width="1.4"/>
          <g font-size="16" font-weight="700" fill="#61665F">
            <text x="80" y="40">현금 창출</text><text x="632" y="40" text-anchor="end" fill="#A8321A">집중 투자</text>
            <text x="80" y="290">정리 검토</text><text x="632" y="290" text-anchor="end">역량 구축</text>
          </g>
          <g font-size="16" fill="#61665F" text-anchor="middle">
            <text x="70" y="320">-5</text><text x="165" y="320">0</text><text x="260" y="320">5</text><text x="355" y="320">10</text><text x="450" y="320">15</text><text x="545" y="320">20</text><text x="630" y="320">25</text>
            <text x="355" y="344" fill="#4A524E">시장 성장률 (2026~2030 연평균, %)</text>
          </g>
          <g font-size="16" fill="#61665F" text-anchor="end">
            <text x="60" y="25">5</text><text x="60" y="95">4</text><text x="60" y="165">3</text><text x="60" y="235">2</text><text x="60" y="305">1</text>
          </g>
          <text x="-160" y="22" transform="rotate(-90)" font-size="16" fill="#4A524E" text-anchor="middle">자사 역량 (5점)</text>
          <circle cx="203" cy="62" r="35.6" fill="#C6D3BC" stroke="#55694B" stroke-width="1.4"/>
          <text x="246" y="58" font-size="16" font-weight="700" fill="#1F2523">산업용 코팅</text><text x="246" y="76" font-size="16" fill="#4A524E">2%, 4.4점</text>
          <circle cx="108" cy="202" r="13.5" fill="#D6D4CD" stroke="#858279" stroke-width="1.4"/>
          <text x="128" y="198" font-size="16" font-weight="700" fill="#1F2523">실란트</text><text x="128" y="216" font-size="16" fill="#4A524E">-3%, 2.4점</text>
          <circle cx="507" cy="118" r="23.3" fill="#D9472B" stroke="#1F2523" stroke-width="1.4"/>
          <text x="490" y="72" font-size="16" font-weight="700" fill="#A8321A" text-anchor="end">2차전지 소재</text><text x="490" y="90" font-size="16" fill="#4A524E" text-anchor="end">18%, 3.6점</text>
          <circle cx="393" cy="174" r="18.2" fill="#D9472B" stroke="#1F2523" stroke-width="1.4"/>
          <text x="393" y="212" font-size="16" font-weight="700" fill="#A8321A" text-anchor="middle">반도체 케미컬</text><text x="393" y="230" font-size="16" fill="#4A524E" text-anchor="middle">12%, 2.8점</text>
          <circle cx="583" cy="216" r="9.5" fill="#FCFBF8" stroke="#D9472B" stroke-width="1.6" stroke-dasharray="3 2"/>
          <text x="583" y="246" font-size="16" font-weight="700" fill="#1F2523" text-anchor="middle">포장재</text><text x="583" y="264" font-size="16" fill="#4A524E" text-anchor="middle">22%, 2.2점</text>
        </svg>
        <!-- 막대 너비 = 시장 증가분(조 원) ÷ 4.0 × 100% -->
        <div class="ctitle">시장 전체 증가분<small>2026~2030, 자사 매출이 아닌 시장 규모 기준</small></div>
        <div class="mkt">
          <div class="on">2차전지<b>+4.0조 원</b><i style="width:100%"></i></div>
          <div class="on">반도체<b>+1.3조 원</b><i style="width:32.5%"></i></div>
          <div>포장재<b>+0.7조 원</b><i style="width:17.5%"></i></div>
          <div>산업용 코팅<b>+0.2조 원</b><i style="width:5%"></i></div>
        </div>
        <p class="src">출처: 전략기획실 사업 구역 평가(2026.11), 시장 규모와 성장률은 내부 추정. 지도 이름표는 사분면 판정</p>
      </div>
    </div>
    <div class="chrome"><span class="lk"><b>AI ROASTING</b> · 도담머티리얼즈 2030 전략 지도</span></div>
  </section>

  <!-- 05 · 경쟁 지형: 구역별 점수표 (막대 너비 = 점유율% × 2.26%, 31%가 70%) -->
  <section class="slide" data-free=".69,.06,.98,.92" data-view="all" data-focus="bat semi" data-layers="nolabel">
    <div class="card pane s5">
      <header class="chd">
        <div class="tag"><i class="all"></i>PART 02 · 포트폴리오 경쟁 지형</div>
        <h2 class="hd" data-hd="title">성장 구역 두 곳 모두 선두와의 점유율 격차가 4배 이상임</h2>
        <p class="sub" data-hd="sub">구역별 순위, 점유율, 상대 점유율, 역량 점수(2026년)</p>
      </header>
      <div class="cbd" data-hd="body">
        <div class="score">
          <div class="row h"><span>구역</span><span>순위</span><span>점유율: 자사와 선두 경쟁사</span><span>상대 점유율</span><span>역량 자사/선두</span></div>
          <div class="row"><span class="zn"><b>산업용 코팅</b><small>Z-01 · 성숙</small></span><span class="rk">1위</span>
            <span class="bars"><div class="me"><i style="width:47.5%"></i>자사 21%</div><div class="ld"><i style="width:33.9%"></i>2위 경쟁사 15%</div></span>
            <span class="rel">1.40배</span><span class="cap">4.4 / 3.9<small>격차 없음</small></span></div>
          <div class="row on"><span class="zn"><b>2차전지 소재</b><small>Z-02 · 성장</small></span><span class="rk">6위</span>
            <span class="bars"><div class="me"><i style="width:9.5%"></i>자사 4.2%</div><div class="ld"><i style="width:40.7%"></i>경쟁사 A 18%</div></span>
            <span class="rel">0.23배</span><span class="cap">3.6 / 4.5<small>격차 0.9</small></span></div>
          <div class="row on"><span class="zn"><b>반도체 케미컬</b><small>Z-03 · 성장</small></span><span class="rk">5위</span>
            <span class="bars"><div class="me"><i style="width:11.3%"></i>자사 5.0%</div><div class="ld"><i style="width:70%"></i>경쟁사 B 31%</div></span>
            <span class="rel">0.16배</span><span class="cap">2.8 / 4.6<small>격차 1.8</small></span></div>
          <div class="row"><span class="zn"><b>친환경 포장재</b><small>Z-04 · 육성</small></span><span class="rk">4위</span>
            <span class="bars"><div class="me"><i style="width:11.3%"></i>자사 5.0%</div><div class="ld"><i style="width:27.1%"></i>경쟁사 C 12%</div></span>
            <span class="rel">0.42배</span><span class="cap">2.2 / 3.8<small>격차 1.6</small></span></div>
          <div class="row"><span class="zn"><b>건축용 실란트</b><small>Z-05 · 정리</small></span><span class="rk">7위</span>
            <span class="bars"><div class="me"><i style="width:13.6%"></i>자사 6.0%</div><div class="ld"><i style="width:45.2%"></i>경쟁사 D 20%</div></span>
            <span class="rel">0.30배</span><span class="cap">2.4 / 4.0<small>격차 1.6</small></span></div>
        </div>
        <p class="src">상대 점유율 = 자사 점유율 ÷ 선두 경쟁사 점유율(코팅은 2위 대비). 출처: 전략기획실 경쟁사 분석(2026.11)</p>
      </div>
    </div>
    <div class="chrome"><span class="lk"><b>AI ROASTING</b> · 도담머티리얼즈 2030 전략 지도</span></div>
  </section>

  <!-- 06 · 2차전지 확대: 꺾은선 -->
  <section class="slide" data-free=".63,.05,.98,.92" data-view="bat" data-focus="bat" data-layers="">
    <div class="card pane s6">
      <header class="chd">
        <div class="tag"><i class="grow"></i>PART 03 · Z-02 2차전지 확대</div>
        <h2 class="hd" data-hd="title">2차전지 소재 시장은 2030년까지 연 18% 성장함</h2>
        <p class="sub" data-hd="sub">국내 2차전지 소재 시장 규모와 자사 점유율(조 원, 2024~2030년)</p>
      </header>
      <div class="cbd" data-hd="body">
        <div class="ctitle">국내 2차전지 소재 시장 규모<small>단위 조 원</small></div>
        <!-- 눈금: x = 50 + (연도 − 2024) × 86, y = 228 − 시장규모(조) × 20 -->
        <svg class="chart" viewBox="0 0 608 262" role="img" aria-label="2024년부터 2030년까지 시장 규모 추이">
          <g stroke="#E3E1D9" stroke-width="1">
            <line x1="50" y1="28" x2="566" y2="28"/><line x1="50" y1="68" x2="566" y2="68"/><line x1="50" y1="108" x2="566" y2="108"/><line x1="50" y1="148" x2="566" y2="148"/><line x1="50" y1="188" x2="566" y2="188"/>
          </g>
          <line x1="50" y1="228" x2="566" y2="228" stroke="#1F2523" stroke-width="1.4"/>
          <g font-size="15" fill="#61665F" text-anchor="end"><text x="40" y="233">0</text><text x="40" y="193">2</text><text x="40" y="153">4</text><text x="40" y="113">6</text><text x="40" y="73">8</text><text x="40" y="33">10</text></g>
          <rect x="222" y="28" width="344" height="200" fill="#EDD29B" opacity=".22"/>
          <text x="232" y="46" font-size="15" font-weight="600" fill="#8F6A1F">전망</text>
          <text x="60" y="46" font-size="15" font-weight="600" fill="#61665F">실적</text>
          <path d="M50,166 L136,156 L222,142 L308,128 L394,110 L480,88 L566,62 L566,228 L50,228 Z" fill="#EDD29B" opacity=".45"/>
          <path d="M50,166 L136,156 L222,142" fill="none" stroke="#1F2523" stroke-width="2.6"/>
          <path d="M222,142 L308,128 L394,110 L480,88 L566,62" fill="none" stroke="#1F2523" stroke-width="2.6" stroke-dasharray="7 5"/>
          <g fill="#FCFBF8" stroke="#1F2523" stroke-width="2"><circle cx="50" cy="166" r="4.5"/><circle cx="136" cy="156" r="4.5"/><circle cx="222" cy="142" r="4.5"/><circle cx="308" cy="128" r="4.5"/><circle cx="394" cy="110" r="4.5"/><circle cx="480" cy="88" r="4.5"/></g>
          <circle cx="566" cy="62" r="7" fill="#D9472B" stroke="#1F2523" stroke-width="1.5"/>
          <g font-size="15" font-weight="600" fill="#1F2523" text-anchor="middle"><text x="58" y="182" text-anchor="start">3.1</text><text x="136" y="144">3.6</text><text x="222" y="130">4.3</text><text x="308" y="116">5.0</text><text x="394" y="98">5.9</text><text x="480" y="76">7.0</text></g>
          <text x="558" y="44" font-size="18" font-weight="800" fill="#D9472B" text-anchor="end">8.3조</text>
          <text x="400" y="200" font-size="15" font-weight="700" fill="#8F6A1F" text-anchor="middle">연평균 +18%</text>
          <g font-size="15" fill="#4A524E" text-anchor="middle"><text x="50" y="252">2024</text><text x="136" y="252">2025</text><text x="222" y="252">2026</text><text x="308" y="252">2027</text><text x="394" y="252">2028</text><text x="480" y="252">2029</text><text x="566" y="252">2030</text></g>
        </svg>
        <div class="kpis">
          <div>2026 점유율 (매출 1,800억 원)<b>4.2%</b></div>
          <div class="on">2030 목표 (매출 4,500억 원)<b>5.4%</b></div>
          <div>매출 증가 +2,700억 원<b style="font-size:1.2cqw;margin-top:.4cqh">시장 +1,700 · 점유율 +1,000</b></div>
        </div>
        <p class="src">출처: 전략기획실 시장 모델(2026.10), 2026년은 추정치, 2027년 이후는 전망치</p>
      </div>
    </div>
    <div class="chrome"><span class="lk"><b>AI ROASTING</b> · 도담머티리얼즈 2030 전략 지도</span></div>
  </section>

  <!-- 07 · 반도체 확대: 덤벨 -->
  <section class="slide" data-free=".63,.05,.98,.92" data-view="semi" data-focus="semi" data-layers="" data-hd-nosub>
    <div class="card pane s7">
      <header class="chd">
        <div class="tag"><i class="grow"></i>PART 03 · Z-03 반도체 확대</div>
        <h2 class="hd" data-hd="title">반도체 구역의 가장 큰 역량 공백은 고객 인증임</h2>
      </header>
      <div class="cbd" data-hd="body">
        <div class="ctitle">역량 수준: 현재와 2029년 필요 수준<small>5점 만점, 현재 평균 2.8점</small></div>
        <!-- 눈금: x = 200 + (점수 − 1) × 112, 행 y = 50 + 순서 × 52 -->
        <svg class="chart" viewBox="0 0 672 300" role="img" aria-label="반도체 역량 다섯 가지의 현재와 필요 수준">
          <g font-size="16" fill="#61665F" text-anchor="middle"><text x="200" y="14">1</text><text x="312" y="14">2</text><text x="424" y="14">3</text><text x="536" y="14">4</text><text x="648" y="14">5</text></g>
          <g stroke="#E3E1D9" stroke-width="1"><line x1="200" y1="24" x2="200" y2="276"/><line x1="312" y1="24" x2="312" y2="276"/><line x1="424" y1="24" x2="424" y2="276"/><line x1="536" y1="24" x2="536" y2="276"/><line x1="648" y1="24" x2="648" y2="276"/></g>
          <rect x="0" y="28" width="672" height="44" fill="#F2B4A4" opacity=".35"/>
          <g font-size="17" font-weight="600" fill="#1F2523">
            <text x="8" y="55" fill="#A8321A" font-weight="800">고객 인증</text>
            <text x="8" y="107">초고순도 정제</text>
            <text x="8" y="159">품질 데이터 추적</text>
            <text x="8" y="211">클린룸 양산</text>
            <text x="8" y="263">기술 영업</text>
          </g>
          <g stroke-width="4" stroke-linecap="round">
            <line x1="290" y1="50" x2="592" y2="50" stroke="#D9472B"/>
            <line x1="402" y1="102" x2="603" y2="102" stroke="#4A524E"/>
            <line x1="379" y1="154" x2="558" y2="154" stroke="#4A524E"/>
            <line x1="446" y1="206" x2="581" y2="206" stroke="#4A524E"/>
            <line x1="491" y1="258" x2="558" y2="258" stroke="#4A524E"/>
          </g>
          <g fill="#FCFBF8" stroke="#1F2523" stroke-width="2.2"><circle cx="290" cy="50" r="7.5"/><circle cx="402" cy="102" r="7.5"/><circle cx="379" cy="154" r="7.5"/><circle cx="446" cy="206" r="7.5"/><circle cx="491" cy="258" r="7.5"/></g>
          <g fill="#1F2523"><circle cx="592" cy="50" r="7.5" fill="#D9472B"/><circle cx="603" cy="102" r="7.5"/><circle cx="558" cy="154" r="7.5"/><circle cx="581" cy="206" r="7.5"/><circle cx="558" cy="258" r="7.5"/></g>
          <g font-size="16" font-weight="700" text-anchor="middle" fill="#4A524E">
            <text x="441" y="42" fill="#A8321A" font-size="17">격차 2.7</text>
            <text x="502" y="94">1.8</text><text x="468" y="146">1.6</text><text x="513" y="198">1.2</text><text x="524" y="250">0.6</text>
          </g>
          <g font-size="16" fill="#4A524E"><circle cx="208" cy="292" r="5" fill="#FCFBF8" stroke="#1F2523" stroke-width="2"/><text x="220" y="298">2026 현재</text><circle cx="318" cy="292" r="5" fill="#1F2523"/><text x="330" y="298">2029 필요 수준</text></g>
        </svg>
        <div class="bridge">
          <div>2026 매출<b>1,100억 원</b></div>
          <div>시장 성장분<b>+600억 원</b></div>
          <div class="on">인증 3건 통과 시<b>+300억 원</b></div>
          <div>2030 목표<b>2,000억 원</b></div>
        </div>
        <p class="src">출처: 반도체사업팀 역량 진단(2026.11, 고객 인터뷰 12건 반영)</p>
      </div>
    </div>
    <div class="chrome"><span class="lk"><b>AI ROASTING</b> · 도담머티리얼즈 2030 전략 지도</span></div>
  </section>

  <!-- 08 · 매출 경로: 시장 성장분과 점유율 상승분을 나눈 폭포 -->
  <section class="slide" data-free=".63,.05,.98,.92" data-view="all" data-focus="bat semi" data-layers="dlt" data-hd-nosub>
    <div class="card pane s8">
      <header class="chd">
        <div class="tag"><i class="acc"></i>PART 04 · 매출 경로</div>
        <h2 class="hd" data-hd="title">순증 4,000억 원의 90%가 성장 구역 증가분임</h2>
      </header>
      <div class="cbd" data-hd="body">
        <div class="ctitle">자사 매출 증감, 2026년 대비 2030년<small>단위 억 원, 세로축 0부터</small></div>
        <!-- 눈금: y = 300 − 누적 증감(억) × 0.058, 막대 x = 70 + 순서 × 98, 너비 62. 마지막 막대는 0부터 순증 합계 -->
        <svg class="chart" viewBox="0 0 672 348" role="img" aria-label="2026년 8,000억에서 2030년 1조 2,000억까지 구역별 매출 증감">
          <g stroke="#E3E1D9" stroke-width="1">
            <line x1="64" y1="242.0" x2="660" y2="242.0"/>
            <line x1="64" y1="184.0" x2="660" y2="184.0"/>
            <line x1="64" y1="126.0" x2="660" y2="126.0"/>
            <line x1="64" y1="68.0" x2="660" y2="68.0"/>
          </g>
          <g font-size="15" fill="#61665F" text-anchor="end"><text x="58" y="305.0">0</text><text x="58" y="247.0">1,000</text><text x="58" y="189.0">2,000</text><text x="58" y="131.0">3,000</text><text x="58" y="73.0">4,000</text></g>
          <g stroke="#61665F" stroke-width="1" stroke-dasharray="3 3">
            <line x1="132" y1="282.6" x2="168" y2="282.6"/>
            <line x1="230" y1="126.0" x2="266" y2="126.0"/>
            <line x1="328" y1="73.8" x2="364" y2="73.8"/>
            <line x1="426" y1="33.2" x2="462" y2="33.2"/>
            <line x1="524" y1="68.0" x2="560" y2="68.0"/>
          </g>
          <rect x="70" y="282.6" width="62" height="17.4" fill="#C6D3BC" stroke="#55694B"/>
          <rect x="168" y="184.0" width="62" height="98.6" fill="#EDD29B" stroke="#8F6A1F"/>
          <rect x="168" y="126.0" width="62" height="58.0" fill="#D9472B"/>
          <rect x="266" y="91.2" width="62" height="34.8" fill="#EDD29B" stroke="#8F6A1F"/>
          <rect x="266" y="73.8" width="62" height="17.4" fill="#D9472B"/>
          <rect x="364" y="50.6" width="62" height="23.2" fill="#EDD29B" stroke="#8F6A1F"/>
          <rect x="364" y="33.2" width="62" height="17.4" fill="#F2B4A4" stroke="#D9472B"/>
          <rect x="462" y="33.2" width="62" height="34.8" fill="#D6D4CD" stroke="#858279"/>
          <rect x="560" y="68.0" width="62" height="232.0" fill="#1F2523"/>
          <line x1="64" y1="300" x2="660" y2="300" stroke="#1F2523" stroke-width="1.4"/>
          <g font-size="16" font-weight="700" text-anchor="middle" fill="#1F2523">
            <text x="101" y="274.6">+300</text>
            <text x="199" y="118.0" fill="#A8321A">+2,700</text>
            <text x="297" y="65.8" fill="#A8321A">+900</text>
            <text x="395" y="25.200000000000003">+700</text>
            <text x="493" y="88.0">-600</text>
            <text x="591" y="60.0">+4,000</text>
          </g>
          <g font-size="15" fill="#4A524E" text-anchor="middle">
            <text x="101" y="322">코팅</text><text x="101" y="340">Z-01</text>
            <text x="199" y="322">2차전지</text><text x="199" y="340">Z-02</text>
            <text x="297" y="322">반도체</text><text x="297" y="340">Z-03</text>
            <text x="395" y="322">포장재</text><text x="395" y="340">Z-04</text>
            <text x="493" y="322">실란트</text><text x="493" y="340">매각</text>
            <text x="591" y="322">순증</text><text x="591" y="340">합계</text>
          </g>
        </svg>
        <div class="wlegend"><span><i style="background:#EDD29B"></i>시장 성장분 3,000억 원</span><span><i style="background:#D9472B"></i>점유율 상승분 1,600억 원</span><span><i style="background:#D6D4CD"></i>매각 -600억 원</span></div>
        <p class="wnote">포장재 자사 매출 +700억 원은 시장 증가분 0.7조 원과 다른 값이며, 점유율 5%에서 7.5%로 상승하는 것을 전제로 함</p>
        <p class="src">출처: 전략기획실 중기 사업계획 초안(2026.12), 시장 성장분은 2026 점유율 유지 기준</p>
      </div>
    </div>
    <div class="chrome"><span class="lk"><b>AI ROASTING</b> · 도담머티리얼즈 2030 전략 지도</span></div>
  </section>

  <!-- 09 · 투자 배분: 도넛 (r = 70, 둘레 439.82, 조각 길이 = 비중 × 439.82) -->
  <section class="slide" data-free=".69,.05,.98,.92" data-view="all" data-focus="bat semi" data-layers="inv">
    <div class="card pane s9">
      <header class="chd">
        <div class="tag"><i class="grow"></i>PART 04 · 투자 배분</div>
        <h2 class="hd" data-hd="title">4년 투자 1조 원의 75%를 두 성장 구역에 배정함</h2>
        <p class="sub" data-hd="sub">구역별 4년 투자, 매출 증가, 2030년 이익률(억 원, %)</p>
      </header>
      <div class="cbd" data-hd="body">
        <div class="donut-row">
          <svg class="chart" viewBox="0 0 180 180" role="img" aria-label="구역별 투자 배분 도넛">
            <g transform="rotate(-90 90 90)" fill="none" stroke-width="30">
              <circle cx="90" cy="90" r="70" stroke="#D9472B" stroke-dasharray="197.92 439.82"/>
              <circle cx="90" cy="90" r="70" stroke="#F2B4A4" stroke-dasharray="131.95 439.82" stroke-dashoffset="-197.92"/>
              <circle cx="90" cy="90" r="70" stroke="#C6D3BC" stroke-dasharray="65.97 439.82" stroke-dashoffset="-329.87"/>
              <circle cx="90" cy="90" r="70" stroke="#C9C6BC" stroke-dasharray="43.98 439.82" stroke-dashoffset="-395.84"/>
            </g>
            <text x="90" y="88" text-anchor="middle" font-size="28" font-weight="800" fill="#D9472B">75%</text>
            <text x="90" y="112" text-anchor="middle" font-size="16" font-weight="600" fill="#4A524E">성장 구역</text>
          </svg>
          <ul class="alloc">
            <li class="h"><span></span><span>구역</span><span>투자(억 원)</span><span>매출 증가</span><span>2030 이익률</span></li>
            <li class="on"><i style="background:#D9472B"></i><span>2차전지 소재</span><b>4,500</b><b>+2,700</b><b>14%</b></li>
            <li class="on"><i style="background:#F2B4A4"></i><span>반도체 케미컬</span><b>3,000</b><b>+900</b><b>24%</b></li>
            <li><i style="background:#C6D3BC"></i><span>산업용 코팅</span><b>1,500</b><b>+300</b><b>9%</b></li>
            <li><i style="background:#C9C6BC"></i><span>친환경 포장재</span><b>1,000</b><b>+700</b><b>6%</b></li>
          </ul>
        </div>
        <p class="src">출처: 재무실 2027~2030 투자 계획안(2026.12). 매출 증가는 2026년 대비 2030년(억 원), 이익률은 2030년 전망. 실란트는 신규 투자 없음</p>
      </div>
    </div>
    <div class="chrome"><span class="lk"><b>AI ROASTING</b> · 도담머티리얼즈 2030 전략 지도</span></div>
  </section>

  <!-- 10 · 실행 로드맵: 도로 위 표석 -->
  <section class="slide" data-free=".60,.05,.98,.92" data-view="all" data-focus="" data-layers="road">
    <div class="card pane s10">
      <header class="chd">
        <div class="tag"><i class="acc"></i>PART 05 · 실행 로드맵</div>
        <h2 class="hd" data-hd="title">3단계 실행 과제를 2030년까지 완료함</h2>
        <p class="sub" data-hd="sub">실행 3단계별 과제와 도달 지표(2027~2030년)</p>
      </header>
      <div class="cbd" data-hd="body">
        <div class="route">
          <div class="phase"><span class="ph"><b>1단계</b>정비 · 2027</span>
            <h3>정리 구역 매각과 증설에 착수함</h3>
            <ul><li><i>1</i>실란트 매각 자문 착수 (상반기)</li><li><i>2</i>오창 증설 착공 (하반기)</li><li><i>3</i>반도체 인증 전담조직 가동</li></ul>
          </div>
          <div class="phase"><span class="ph"><b>2단계</b>확장 · 2028~2029</span>
            <h3>성장 구역의 생산 능력을 확대함</h3>
            <ul><li><i>4</i>오창 2라인 가동, 실란트 매각 완료 (2028)</li><li><i>5</i>평택 정제 설비 가동, 인증 3건 통과 (2029)</li><li><i>6</i>포장재 합작법인 설립 (2029)</li></ul>
          </div>
          <div class="phase last"><span class="ph"><b>3단계</b>전환 · 2030</span>
            <h3>매출 구조 전환을 확인함</h3>
            <ul><li>매출 <b>1조 2,000억 원</b></li><li>성장 구역 매출 <b>6,500억 원 (54%, 2026년 36%)</b></li><li>코팅 비중 52.5%에서 37.5%로 하락</li></ul>
          </div>
        </div>
        <p class="src">출처: 전략기획실 2030 실행 계획안(2026.12), 일정은 이사회 승인 전 기준</p>
      </div>
    </div>
    <div class="chrome"><span class="lk"><b>AI ROASTING</b> · 도담머티리얼즈 2030 전략 지도</span></div>
  </section>

  <!-- 11 · 마무리: 2030 구역도 + 다음 결정 -->
  <section class="slide" data-free=".505,.05,.98,.92" data-view="all" data-focus="" data-layers="fut">
    <div class="card pane closing">
      <header class="chd">
        <div class="tag"><i class="all"></i>2030 구역도 · 다음 결정</div>
        <h2 class="hd" data-hd="title">1분기까지 결정 3건의 확정이 필요함</h2>
        <p class="sub" data-hd="sub">1분기 결정 3건과 성장 구역 매출 비중 변화</p>
      </header>
      <div class="cbd" data-hd="body">
        <div class="shift"><span>성장 구역 매출 비중</span><b>36%</b><span>2026</span><b class="big">54%</b><span>2030</span></div>
        <ol class="next">
          <li><span>01</span><div><b>실란트 사업 매각 자문사 선정</b><small>2027년 1월 · 전략기획실</small></div></li>
          <li><span>02</span><div><b>오창 증설 1차 투자 2,100억 원 승인</b><small>2027년 2월 이사회 · 2차전지사업부</small></div></li>
          <li><span>03</span><div><b>반도체 고객 인증 전담조직 20명 구성</b><small>2027년 3월 · 반도체사업팀</small></div></li>
        </ol>
        <p class="wnote">결정 3건을 3월까지 완료해야 2030년 성장 구역 매출 6,500억 원을 달성할 수 있음.</p>
      </div>
    </div>
    <div class="chrome"><span class="lk"><b>AI ROASTING</b> · 도담머티리얼즈 2030 전략 지도</span></div>
  </section>

</div>

<script>
(function () {
  /* =====================================================================
     1. 지도 데이터. 지도를 바꿀 때는 이 블록만 고친다.
     - zones: 구역 하나 = 사업 단위 하나. 순서가 Z-01, Z-02 ... 이다.
       id    : 슬라이드의 data-focus, data-view에서 부르는 이름(영문 소문자)
       type  : core(성숙, 세이지) | grow(성장, 오커) | new(육성, 버밀리언 빗금) | exit(정리, 회색 빗금)
       rect  : 평면 필지 [x0, y0, x1, y1](칸 단위, 지반 판 위). 비우면 LAYOUTS[구역 수]의 같은 순번 필지를 씀
       name  : 구역 이름. 8자 이하(띄어쓰기 포함). 길면 확대 장의 이름표가 겹쳐 숨음
       label : 이름표 중심 [x, y](월드 좌표). 비우면 구역 단 윗면의 한가운데
       values: 이름표 아래 줄. st는 기본, 나머지는 data-layers 이름(rev, pick, inv, fut, dlt)과 같은 키.
               pick은 성장 구역 선정 장의 사분면 판정(현금 창출, 집중 투자, 역량 구축, 정리 검토)으로, 차트 숫자를 되풀이하지 않음.
               금액에는 단위를 붙여 씀(매출 4,200억 원, 투자 1,500억 원). 시장 규모(조 원)와 자사 매출(억 원)을 한 줄에 섞지 않음
               이름표 너비는 글자 길이에 맞춰 늘어나므로 값은 짧은 구절 하나(한글 12자 안팎)로 씀
       acc   : true면 pick, inv, fut, dlt 값을 버밀리언으로 씀
       details: 구역 단 위의 건물 하나 = 세부 구획 하나. 건물은 늘 보이고, 꼬리표 글자는 배율 1.45 이상 확대 장에서만 켜짐.
                u, v는 필지 안 건물 자리(0~1. 0, 0은 뒤쪽 꼭짓점, 1, 1은 앞쪽 꼭짓점), h는 건물 높이(칸, 생략 가능),
                plot: true면 건물 대신 빗금 부지를 그림. 이름표와 겹치거나 안전 영역을 벗어난 꼬리표는 자동으로 숨김
     - tour: 아젠다 장(data-layers="tour")의 번호 핀 순서(구역 id). 경로는 중앙연구소에서 각 구역으로 가는 간선 도로 위에
       점선으로 칠해져 이름표 아래로만 지나감(핀끼리 잇는 사선을 긋지 않음)
     - milestones: 로드맵 장(data-layers="road")의 표석. 중앙연구소에서 구역 경계까지 보이는 도로 구간의 t 비율 지점
       (같은 구역에 표석이 둘이면 t를 .3과 .75처럼 벌림)
     ===================================================================== */
  var MAP = {
    hubName: '중앙연구소',
    zones: [
      { id: 'core', code: 'Z-01', name: '산업용 코팅',   type: 'core',
        values: { st: '성숙 구역', rev: '매출 4,200억 원', pick: '현금 창출', inv: '투자 1,500억 원', fut: '매출 4,500억 원', dlt: '매출 +300억 원' },
        details: [
          { c: 'P-11', t: ['울산 1공장'], u: 0, v: 0 },
          { c: 'P-12', t: ['울산 2공장'], u: 1, v: 0 },
          { c: 'P-13', t: ['자동차 도료 라인'], u: 0, v: 1 },
          { c: 'P-14', t: ['선박 도료 라인'], u: 1, v: 1 } ] },
      { id: 'bat',  code: 'Z-02', name: '2차전지 소재',  type: 'grow', acc: true,
        values: { st: '성장 구역', rev: '매출 1,800억 원', pick: '집중 투자', inv: '투자 4,500억 원', fut: '매출 4,500억 원', dlt: '매출 +2,700억 원' },
        details: [
          { c: 'P-21', t: ['양극 바인더 1라인', '연 1.2만 톤'], u: 0, v: 0 },
          { c: 'P-22', t: ['전해액 첨가제', '파일럿 라인'], u: 1, v: 0 },
          { c: 'P-23', t: ['오창', '증설 부지'], u: 1, v: 1, plot: true, acc: true },
          { c: 'P-24', t: ['품질센터'], u: 0, v: 1 },
          { c: 'P-25', t: ['고객 3사 공급'], u: .5, v: 1 } ] },
      { id: 'semi', code: 'Z-03', name: '반도체 케미컬', type: 'grow', acc: true,
        values: { st: '성장 구역', rev: '매출 1,100억 원', pick: '집중 투자', inv: '투자 3,000억 원', fut: '매출 2,000억 원', dlt: '매출 +900억 원' },
        details: [
          { c: 'P-31', t: ['평택 시험동'], u: 0, v: 0 },
          { c: 'P-32', t: ['고순도 정제', '2029 가동'], u: 1, v: 0, plot: true, acc: true },
          { c: 'P-33', t: ['클린룸 2개 동'], u: 0, v: 1 },
          { c: 'P-34', t: ['고객 인증', '대기 6건'], u: 1, v: 1, acc: true } ] },
      { id: 'new',  code: 'Z-04', name: '친환경 포장재', type: 'new',
        values: { st: '육성 구역', rev: '매출 300억 원', pick: '역량 구축', inv: '투자 1,000억 원', fut: '매출 1,000억 원', dlt: '매출 +700억 원' },
        details: [
          { c: 'P-41', t: ['생분해 필름 라인'], u: 0, v: 0 },
          { c: 'P-42', t: ['합작 협상 2건'], u: 1, v: 1 } ] },
      { id: 'exit', code: 'Z-05', name: '건축용 실란트', type: 'exit',
        values: { st: '정리 검토', rev: '매출 600억 원', pick: '정리 검토', inv: '투자 없음', fut: '2028 매각 완료', dlt: '매각 -600억 원' },
        details: [
          { c: 'P-51', t: ['시화 공장'], u: 0, v: 0 },
          { c: 'P-52', t: ['매각 검토 중'], u: 1, v: 1 } ] }
    ],
    tour: ['core', 'bat', 'semi', 'exit', 'new'],
    milestones: [ { n: 1, zone: 'exit', t: .8 }, { n: 2, zone: 'bat', t: .3 }, { n: 3, zone: 'semi', t: .3 },
                  { n: 4, zone: 'bat', t: .8 }, { n: 5, zone: 'semi', t: .8 }, { n: 6, zone: 'new', t: .75, on: true } ],
  };

  /* 2. 구역 수별 기본 배치(평면 칸 단위). zones에 rect가 없으면 여기서 순번대로 가져옴.
     size는 지반 판의 가로, 세로 칸 수, hub는 중앙연구소가 선 도로 교차점, zones는 [x0, y0, x1, y1] 사각 필지.
     평면 x축은 화면 오른쪽 아래로, y축은 왼쪽 아래로 뻗는다(아이소메트릭 투영). */
  /* 계단 배치: 필지가 평면 대각선을 따라 지그재그로 내려가서 화면에서는 위에서 아래로 쌓임(오른쪽 빈 화면 영역의 세로 비율에 맞음).
     칸 간격 5.8, 필지 한 변 4.6, 필지 사이 1.2칸이 도로. routes는 교차점(hub)에서 각 필지 경계까지 평면 축을 따라 꺾이는 길,
     hubB는 중앙연구소 건물 자리 */
  var STAIR = [[.5, .5, 5.1, 5.1], [6.3, .5, 10.9, 5.1], [6.3, 6.3, 10.9, 10.9], [12.1, 6.3, 16.7, 10.9], [12.1, 12.1, 16.7, 16.7], [6.3, 12.1, 10.9, 16.7]];
  var STAIR_R = [[[5.7, 5.7], [5.7, 2.8], [5.1, 2.8]], [[5.7, 5.7], [5.7, 2.8], [6.3, 2.8]], [[5.7, 5.7], [5.7, 8.6], [6.3, 8.6]],
                 [[5.7, 5.7], [11.5, 5.7], [11.5, 8.6], [12.1, 8.6]], [[5.7, 5.7], [11.5, 5.7], [11.5, 14.4], [12.1, 14.4]], [[5.7, 5.7], [5.7, 14.4], [6.3, 14.4]]];
  var LAYOUTS = {};
  [3, 4, 5, 6].forEach(function (n) {
    LAYOUTS[n] = { size: [17.2, 17.2], hub: [5.7, 5.7], hubB: [3.3, 6.7, 5, 8.4], zones: STAIR.slice(0, n), routes: STAIR_R.slice(0, n) };
  });
  var TYPE_TAG = { core: '성숙', grow: '성장', new: '육성', exit: '정리' };
  var LBL_W = 180, LBL_H = 84;          /* 이름표 최소 화면 크기(1600 기준 px). 글자가 길면 너비가 늘어남 */
  var DETAIL_MIN = 1.2;                 /* 세부 구획 꼬리표가 켜지는 배율. 글자 15 × 1.2 = 18px, 코드 14.5 × 1.2 = 17.4px */
  var PLAT = .3, SLAB = .55, HZ = .95;  /* 구역 단의 높이, 지반 판 두께, 높이 축 비율(칸 단위) */
  var FOOT = 1.5, PLOT = [1.9, 1.5];    /* 건물 바닥 한 변, 부지 크기(칸) */

  /* ===== 데이터 정리: 평면 배치, 투영, 외곽 상자, 이름표 위치 ===== */
  /* 지원 범위는 구역 3~6개. 2개면 LAYOUTS[3]의 앞 두 칸을 씀.
     7개 이상은 지원하지 않음: 작은 사업을 묶어 6개 이하로 줄이거나, 묶을 수 없으면 다른 템플릿을 고름.
     gridLayout은 그 경우에도 화면이 깨지지 않게 하는 비상 배치일 뿐이며 이름표가 겹쳐 숨음 */
  var N = MAP.zones.length;
  var layout = LAYOUTS[N] || (N < 3 ? LAYOUTS[3] : gridLayout(N));
  function gridLayout(n) {
    var cols = Math.ceil(Math.sqrt(n)), rows = Math.ceil(n / cols), zs = [];
    for (var i = 0; i < n; i++) { var x = 1 + (i % cols) * 6.5, y = 1 + Math.floor(i / cols) * 6.5; zs.push([x, y, x + 5, y + 5]); }
    return { size: [cols * 6.5 + .5, rows * 6.5 + .5], hub: [6.75, 6.75], hubB: [4.9, 4.9, 6.2, 6.2], zones: zs, routes: [] };
  }
  var SIZE = layout.size, HUBP = MAP.hub || layout.hub;
  /* 투영: 평면 (x, y, 높이 z) → 월드 좌표. S와 원점은 지반 판 전체가 1600 x 900 안에 들도록 아래에서 맞춤 */
  var S = 1, OX = 0, OY = 0;
  function P(x, y, z) { return [OX + (x - y) * S, OY + (x + y) * S / 2 - (z || 0) * S * HZ]; }
  function ring(x0, y0, x1, y1, z) { return [P(x0, y0, z), P(x1, y0, z), P(x1, y1, z), P(x0, y1, z)]; }
  (function fitWorld() {
    var hi = 3.4, W = SIZE[0], D = SIZE[1];  /* hi: 가장 높은 건물 꼭대기(칸) */
    var xs = [-D, W], ys = [-hi * HZ, (W + D) / 2 + SLAB * HZ];
    S = Math.min(1480 / (xs[1] - xs[0]), 820 / (ys[1] - ys[0]));
    OX = 800 - S * (xs[0] + xs[1]) / 2; OY = 455 - S * (ys[0] + ys[1]) / 2;
  })();
  function routeTo(r) {
    var hx = HUBP[0], hy = HUBP[1];
    if (hx >= r[0] && hx <= r[2]) return [[hx, hy], [hx, hy < r[1] ? r[1] : r[3]]];
    if (hy >= r[1] && hy <= r[3]) return [[hx, hy], [hx < r[0] ? r[0] : r[2], hy]];
    var cy = (r[1] + r[3]) / 2;
    return [[hx, hy], [hx, cy], [hx < r[0] ? r[0] : r[2], cy]];
  }
  var HUB = P(HUBP[0], HUBP[1], 0);
  var Z = {};
  MAP.zones.forEach(function (z, i) {
    var r = z.rect = z.rect || layout.zones[i];
    var w = r[2] - r[0], d = r[3] - r[1];
    z.c = [(r[0] + r[2]) / 2, (r[1] + r[3]) / 2];
    z.route = z.route || (z.rect === layout.zones[i] && layout.routes[i]) || routeTo(r);
    z.edge = P(z.route[z.route.length - 1][0], z.route[z.route.length - 1][1], 0);
    z.mid = P(z.c[0], z.c[1], PLAT);
    z.label = z.label || z.mid;
    var pts = ring(r[0], r[1], r[2], r[3], 0).concat(ring(r[0], r[1], r[2], r[3], PLAT));
    (z.details || []).forEach(function (q, j) {
      var fw = q.plot ? PLOT[0] : FOOT, fd = q.plot ? PLOT[1] : FOOT;
      q.fx = r[0] + .35 + q.u * Math.max(0, w - .7 - fw);
      q.fy = r[1] + .35 + q.v * Math.max(0, d - .7 - fd);
      q.fw = fw; q.fd = fd;
      q.h = q.plot ? .04 : (q.h || (z.type === 'core' ? 1.05 : 1.25) + (j % 2) * .45);
      pts = pts.concat(ring(q.fx, q.fy, q.fx + fw, q.fy + fd, PLAT + q.h));
      q.inside = true;
    });
    var xs = pts.map(function (p) { return p[0]; }), ys = pts.map(function (p) { return p[1]; });
    z.box = { x0: Math.min.apply(0, xs), y0: Math.min.apply(0, ys), x1: Math.max.apply(0, xs), y1: Math.max.apply(0, ys) };
    /* 구획 꼬리표: 건물 위아래에 뜨는 작은 카드(월드 단위). 필지 뒤쪽 절반의 건물은 지붕 위, 앞쪽 절반은 바닥 앞에 붙고,
       가로로는 구역 그림 폭 안에 묶어 확대 장의 화면을 넓게 쓰지 않음. q.tag('t' 또는 'b')로 직접 정할 수 있음.
       같은 구역 꼬리표끼리 겹치면 나중 것을 제 방향으로 더 밀어 냄 */
    var placed = [];
    (z.details || []).forEach(function (q) {
      var x0 = q.fx, y0 = q.fy, x1 = q.fx + q.fw, y1 = q.fy + q.fd, dx = q.u - q.v, dy = q.u + q.v - 1;
      var dir = q.tag || (dy > 0 || (dy === 0 && dx > 0) ? 'b' : 't');
      var tw = Math.max.apply(0, q.t.concat([q.c]).map(textW)) + 16, th = 12 + (q.t.length + 1) * 17.5, G = 14;
      var at = dir === 't' ? (q.plot ? P(x0 + q.fw / 2, y0 + q.fd / 2, PLAT) : P(x0 + q.fw / 2, y0 + q.fd / 2, PLAT + q.h)) : P(x1, y1, PLAT);
      q.dir = dir; q.top = at; q.tw = tw; q.th = th;
      q.x = Math.max(z.box.x0, Math.min(z.box.x1 - tw, at[0] - tw / 2));
      q.y = dir === 't' ? at[1] - G - th : at[1] + G;
      var mv = dir === 't' ? -6 : 6;
      for (var k = 0; k < 60 && placed.some(function (o) { return q.x < o.x + o.tw + 6 && o.x < q.x + q.tw + 6 && q.y < o.y + o.th + 6 && o.y < q.y + q.th + 6; }); k++) q.y += mv;
      q.bb = { x0: q.x - 2, y0: q.y - 2, x1: q.x + tw + 2, y1: q.y + th + 2 };
      placed.push(q);
    });
    /* boxT: 꼬리표까지 넣은 상자. 구역 하나만 보는 확대 장의 카메라가 씀 */
    z.boxT = { x0: z.box.x0, y0: z.box.y0, x1: z.box.x1, y1: z.box.y1 };
    (z.details || []).forEach(function (q) { var t = z.boxT; t.x0 = Math.min(t.x0, q.bb.x0); t.y0 = Math.min(t.y0, q.bb.y0); t.x1 = Math.max(t.x1, q.bb.x1); t.y1 = Math.max(t.y1, q.bb.y1); });
    Z[z.id] = z;
  });
  /* 이름표 너비: 이름(22px), 값(17px), 코드(15px 고정폭) 중 가장 긴 줄 + 좌우 여백 24 */
  function estW(str, px, mono) { var w = 0; for (var i = 0; i < str.length; i++) w += /[가-힣]/.test(str[i]) ? px : /[\s,.·]/.test(str[i]) ? px * .32 : px * (mono ? .62 : .6); return w; }
  function fitLabel(r, z) {
    var w = Math.ceil(Math.max(LBL_W, estW(z.name, 22) + 26, estW(r.val.textContent, 17) + 26, estW(z.code + ' · ' + TYPE_TAG[z.type], 15, true) + 26));
    r.w = w;
    r.rect.setAttribute('x', -w / 2); r.rect.setAttribute('width', w);
    r.txt.forEach(function (t) { t.setAttribute('x', -w / 2 + 12); });
  }
  function textW(s) { var w = 0; for (var i = 0; i < s.length; i++) w += /[가-힣]/.test(s[i]) ? 15 : 8.9; return w; }
  function ids(str) { return (str || '').split(/\s+/).filter(Boolean); }
  function boundsOf(list) {
    var b = { x0: 1e9, y0: 1e9, x1: -1e9, y1: -1e9 };
    list.forEach(function (id) { var x = Z[id].box; b.x0 = Math.min(b.x0, x.x0); b.y0 = Math.min(b.y0, x.y0); b.x1 = Math.max(b.x1, x.x1); b.y1 = Math.max(b.y1, x.y1); });
    return b;
  }
  /* 평면 경로를 월드 좌표 polyline 문자열로 */
  function line(pts, z) { return 'M' + pts.map(function (p) { return P(p[0], p[1], z || 0).join(','); }).join(' L'); }

  /* ===== 3. 카메라: 장마다 data-view 구역의 외곽 상자를 data-free 영역에 맞춰 배율과 위치를 계산 =====
     화면 좌표 = (tx + s × 월드x, ty + s × 월드y), 화면은 1600 x 900 단위 */
  function camFor(sl) {
    var free = (sl.dataset.free || '.5,.05,.98,.92').split(',').map(Number);
    var v = sl.dataset.view || sl.dataset.focus || 'all';
    var list = v === 'all' ? MAP.zones.map(function (z) { return z.id; }) : ids(v);
    var b = list.length === 1 ? Z[list[0]].boxT : boundsOf(list);
    function fit(f) {
      var W = (f[2] - f[0]) * 1600, H = (f[3] - f[1]) * 900, P = 30;
      var s = Math.min((W - 2 * P) / (b.x1 - b.x0), (H - 2 * P) / (b.y1 - b.y0));
      s = Math.max(.32, Math.min(2.6, s));
      var fx = (f[0] + f[2]) / 2 * 1600, fy = (f[1] + f[3]) / 2 * 900;
      return { s: s, tx: fx - s * (b.x0 + b.x1) / 2, ty: fy - s * (b.y0 + b.y1) / 2,
               free: { x0: f[0] * 1600, y0: f[1] * 900, x1: f[2] * 1600, y1: f[3] * 900 } };
    }
    return fit(free);
  }

  /* ===== 4. 지도 그리기(화면용 1장 + 장마다 인쇄용 1장) ===== */
  var NS = 'http://www.w3.org/2000/svg';
  function el(tag, attrs, parent, text) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (text != null) e.textContent = text;
    if (parent) parent.appendChild(e);
    return e;
  }
  function poly(pts, cls, parent, fill) {
    var e = el('polygon', { class: cls, points: pts.map(function (p) { return p.join(','); }).join(' ') }, parent);
    if (fill) e.setAttribute('fill', fill);
    return e;
  }
  /* 직육면체 하나: 보이는 면은 윗면, 왼쪽 앞면(y = y1), 오른쪽 앞면(x = x1). 앞면 둘은 그림자 막을 덧씌워 명암을 줌 */
  function block(g, x0, y0, x1, y1, z0, z1, cls, fill) {
    var L = [P(x0, y1, z1), P(x1, y1, z1), P(x1, y1, z0), P(x0, y1, z0)];
    var Rr = [P(x1, y0, z1), P(x1, y1, z1), P(x1, y1, z0), P(x1, y0, z0)];
    poly(L, cls.side, g, fill); poly(L, 'sh1', g);
    poly(Rr, cls.side, g, fill); poly(Rr, 'sh2', g);
    return poly(ring(x0, y0, x1, y1, z1), cls.top, g, fill);
  }
  var mapCount = 0;
  function buildMap(host) {
    var PF = 'm' + (mapCount++) + '-';
    var svg = el('svg', { viewBox: '0 0 1600 900', preserveAspectRatio: 'xMidYMid slice' }, host);
    var defs = el('defs', {}, svg);
    /* 빗금은 평면 x축과 나란하게 기울여 바닥에 깔린 것처럼 보이게 함 */
    var hn = el('pattern', { id: PF + 'hn', width: 9, height: 9, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(26.57)' }, defs);
    el('rect', { width: 9, height: 9, fill: '#FCFBF8' }, hn); el('line', { x1: 0, y1: 0, x2: 0, y2: 9, stroke: '#D9472B', 'stroke-width': 2.2 }, hn);
    var he = el('pattern', { id: PF + 'he', width: 8, height: 8, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(-26.57)' }, defs);
    el('rect', { width: 8, height: 8, fill: '#D6D4CD' }, he); el('line', { x1: 0, y1: 0, x2: 0, y2: 8, stroke: '#A9A69D', 'stroke-width': 1.2 }, he);

    var R = { host: host, svg: svg, zones: {}, grid: [], pins: [], ms: [] };
    var world = R.world = el('g', { class: 'world' }, svg);
    var W = SIZE[0], D = SIZE[1];

    /* 지반 판: 두께가 있는 모형 판 위에 칸 격자 */
    var plate = el('g', { class: 'm-plate' }, world);
    block(plate, 0, 0, W, D, -SLAB, 0, { side: 'pl-side', top: 'pl-top' });
    var grid = el('g', { class: 'm-grid' }, world);
    for (var gx = 1; gx < W; gx++) el('path', { d: line([[gx, 0], [gx, D]]) }, grid);
    for (var gy = 1; gy < D; gy++) el('path', { d: line([[0, gy], [W, gy]]) }, grid);
    /* 격자 좌표: 판의 뒤쪽 두 변 바깥. 열 A, B, C ...는 오른쪽 위 변, 행 1, 2, 3 ...은 왼쪽 위 변 */
    var gl = el('g', { class: 'gl' }, world);
    for (var c = 0; c < W; c++) R.grid.push({ g: el('g', { class: 'cs' }, gl), p: P(c + .5, -.75, 0), t: String.fromCharCode(65 + c) });
    for (var rr = 0; rr < D; rr++) R.grid.push({ g: el('g', { class: 'cs' }, gl), p: P(-.75, rr + .5, 0), t: String(rr + 1) });
    R.grid.forEach(function (q) { el('text', {}, q.g, q.t); });

    /* 간선 도로: 중앙연구소 교차점에서 각 구역 경계까지 평면 축을 따라 꺾이는 길. 정리 구역 길은 점선(포장 안 함) */
    var roads = el('g', { class: 'm-roads' }, world), RW = .3;
    function seg(a, b, cls) {
      var x0 = Math.min(a[0], b[0]) - RW, x1 = Math.max(a[0], b[0]) + RW, y0 = Math.min(a[1], b[1]) - RW, y1 = Math.max(a[1], b[1]) + RW;
      poly(ring(x0, y0, x1, y1, 0), cls, roads);
    }
    function eachSeg(z, fn) { for (var i = 1; i < z.route.length; i++) fn(z.route[i - 1], z.route[i]); }
    MAP.zones.forEach(function (z) { if (z.type === 'exit') el('path', { class: 'rd-x', d: line(z.route) }, roads); });
    MAP.zones.forEach(function (z) { if (z.type !== 'exit') eachSeg(z, function (a, b) { seg(a, b, 'rd-e'); }); });
    MAP.zones.forEach(function (z) { if (z.type !== 'exit') eachSeg(z, function (a, b) { seg(a, b, 'rd'); }); });
    MAP.zones.forEach(function (z) { if (z.type !== 'exit') el('path', { class: 'rd-c', d: line(z.route) }, roads); });
    var roadLyr = el('g', { class: 'lyr lyr-road' }, world);
    var routeIds = {};
    MAP.milestones.forEach(function (m) { routeIds[m.zone] = 1; });
    Object.keys(routeIds).forEach(function (id) { el('path', { class: 'road-route', d: line(Z[id].route) }, roadLyr); });

    /* 입체 요소(구역 단과 건물, 중앙연구소, 나무)는 평면에서 뒤쪽(x + y가 작은 것)부터 그림 */
    var things = [];
    MAP.zones.forEach(function (z) { things.push({ k: z.c[0] + z.c[1], z: z }); });
    var hb = MAP.hubB || layout.hubB;
    things.push({ k: (hb[0] + hb[2] + hb[1] + hb[3]) / 2, hub: hb });
    function free(x, y) {
      if (x < .4 || y < .4 || x > W - .4 || y > D - .4) return false;
      if (x > hb[0] - .5 && x < hb[2] + .5 && y > hb[1] - .5 && y < hb[3] + .5) return false;
      return !MAP.zones.some(function (z) {
        var r = z.rect;
        if (x > r[0] - .55 && x < r[2] + .55 && y > r[1] - .55 && y < r[3] + .55) return true;
        for (var i = 1; i < z.route.length; i++) {
          var a = z.route[i - 1], b = z.route[i];
          if (x > Math.min(a[0], b[0]) - .75 && x < Math.max(a[0], b[0]) + .75 && y > Math.min(a[1], b[1]) - .75 && y < Math.max(a[1], b[1]) + .75) return true;
        }
        return false;
      });
    }
    for (var tx = 0; tx < W; tx++) for (var ty = 0; ty < D; ty++) {
      var hsh = Math.abs(Math.sin(tx * 12.9898 + ty * 78.233) * 43758.5453) % 1;
      var px = tx + .25 + (hsh * 7 % 1) * .5, py = ty + .25 + (hsh * 13 % 1) * .5;
      if (hsh < .3 && free(px, py)) things.push({ k: px + py, tree: [px, py, .32 + (hsh * 3 % 1) * .14] });
    }
    things.sort(function (a, b) { return a.k - b.k; });
    things.forEach(function (t) {
      if (t.tree) {
        var g = el('g', { class: 'tree' }, world), p = t.tree, base = P(p[0], p[1], 0), top = P(p[0], p[1], .55);
        el('ellipse', { class: 'tr-sh', cx: base[0], cy: base[1], rx: p[2] * S * .9, ry: p[2] * S * .45 }, g);
        el('line', { class: 'trunk', x1: base[0], y1: base[1], x2: top[0], y2: top[1] }, g);
        el('circle', { class: 'crown', cx: top[0], cy: top[1] - p[2] * S * .55, r: p[2] * S * .75 }, g);
        return;
      }
      if (t.hub) {
        var gh = el('g', { class: 'hubb' }, world), h = t.hub;
        block(gh, h[0] - .25, h[1] - .25, h[2] + .25, h[3] + .25, 0, .12, { side: 'hb-side', top: 'hb-pad' });
        block(gh, h[0], h[1], h[2], h[3], .12, 1.1, { side: 'bw', top: 'hb-roof' });
        block(gh, h[0] + .3, h[1] + .3, h[2] - .3, h[3] - .3, 1.1, 2.6, { side: 'bw', top: 'hb-roof' });
        var ant = [P((h[0] + h[2]) / 2, (h[1] + h[3]) / 2, 2.6), P((h[0] + h[2]) / 2, (h[1] + h[3]) / 2, 3.2)];
        el('line', { class: 'hb-ant', x1: ant[0][0], y1: ant[0][1], x2: ant[1][0], y2: ant[1][1] }, gh);
        return;
      }
      var z = t.z, r = z.rect;
      var g = el('g', { class: 'zone t-' + z.type }, world);
      var fill = z.type === 'new' ? 'url(#' + PF + 'hn)' : z.type === 'exit' ? 'url(#' + PF + 'he)' : null;
      block(g, r[0], r[1], r[2], r[3], 0, PLAT, { side: 'side', top: 'shape' }, fill);
      var bs = (z.details || []).slice().sort(function (a, b) { return (a.fx + a.fy) - (b.fx + b.fy); });
      bs.forEach(function (q) {
        var x0 = q.fx, y0 = q.fy, x1 = q.fx + q.fw, y1 = q.fy + q.fd, zb = PLAT;
        if (q.plot) {
          poly(ring(x0, y0, x1, y1, zb + .02), 'plot-f', g, 'url(#' + PF + 'hn)');
          return;
        }
        var bg = el('g', { class: 'bd' }, g);
        block(bg, x0, y0, x1, y1, zb, zb + q.h, { side: 'bw', top: 'roof' });
        /* 창 띠: 앞면 둘에 가로줄 하나 */
        var mz = zb + q.h * .55;
        el('path', { class: 'win', d: 'M' + P(x0 + .15, y1, mz) + ' L' + P(x1 - .15, y1, mz) + ' M' + P(x1, y0 + .15, mz) + ' L' + P(x1, y1 - .15, mz) }, bg);
        if (z.type === 'core' || z.type === 'exit') block(bg, x0 + .2, y0 + .2, x0 + .5, y0 + .5, zb + q.h, zb + q.h + .8, { side: 'bw', top: 'roof' });
      });
      R.zones[z.id] = { g: g, dts: [] };
    });

    /* 세부 구획 꼬리표: 구역 위 별도 층. 확대 장에서만 켜짐 */
    var dtl = el('g', { class: 'dts' }, world);
    MAP.zones.forEach(function (z) {
      R.zones[z.id].dts = (z.details || []).map(function (q) {
        var dg = el('g', { class: 'dt' + (q.acc ? ' acc' : '') }, dtl);
        var ex = Math.max(q.x, Math.min(q.x + q.tw, q.top[0])), ey = Math.max(q.y, Math.min(q.y + q.th, q.top[1]));
        el('line', { class: 'tg-l', x1: q.top[0], y1: q.top[1], x2: ex, y2: ey }, dg);
        el('circle', { class: 'tg-d', cx: q.top[0], cy: q.top[1], r: 2.6 }, dg);
        el('rect', { class: 'tg', x: q.x, y: q.y, width: q.tw, height: q.th, rx: 2 }, dg);
        el('text', { class: 'k', x: q.x + 8, y: q.y + 20 }, dg, q.c);
        q.t.forEach(function (ln, i) { el('text', { x: q.x + 8, y: q.y + 20 + (i + 1) * 17.5 }, dg, ln); });
        return { g: dg, d: q };
      });
    });

    R.hub = el('g', { class: 'hub cs' }, world);
    el('circle', { cx: 0, cy: 0, r: 7 }, R.hub);
    el('text', { x: 14, y: 22 }, R.hub, MAP.hubName);

    /* 시야 프레임 모서리는 이름표보다 먼저 그려 이름표 카드 아래로 지나가게 함 */
    R.vf = el('g', { class: 'vf' }, world);
    R.corners = [[1, 1], [-1, 1], [1, -1], [-1, -1]].map(function (sg) {
      var g = el('g', { class: 'cs' }, R.vf);
      el('path', { d: 'M0,' + 28 * sg[1] + ' L0,0 L' + 28 * sg[0] + ',0' }, g);
      return g;
    });

    /* 아젠다 경로: 중앙연구소에서 들르는 구역 한가운데까지 도로 위 점선. 이름표보다 먼저 그려 이름표 아래로만 지나감 */
    var tourLyr = el('g', { class: 'lyr lyr-tour' }, world);
    MAP.tour.forEach(function (id) { var z = Z[id]; el('path', { class: 'tour-line', d: line(z.route) + ' L' + z.mid }, tourLyr); });

    var labels = el('g', {}, world);
    MAP.zones.forEach(function (z) {
      var g = el('g', { class: 'lbl cs' }, labels);
      var r = R.zones[z.id];
      r.lbl = g;
      r.rect = el('rect', { x: -LBL_W / 2, y: -LBL_H / 2, width: LBL_W, height: LBL_H }, g);
      r.txt = [el('text', { class: 'code', x: -LBL_W / 2 + 12, y: -18 }, g, z.code + ' · ' + TYPE_TAG[z.type]),
               el('text', { class: 'nm', x: -LBL_W / 2 + 12, y: 8 }, g, z.name)];
      r.val = el('text', { class: 'v', x: -LBL_W / 2 + 12, y: 31 }, g);
      r.txt.push(r.val);
      r.w = LBL_W;
    });

    var tour = el('g', { class: 'lyr lyr-tour' }, world);
    MAP.tour.forEach(function (id, i) {
      var g = el('g', { class: 'pin cs' }, tour);
      el('circle', { r: 21, class: 'halo' }, g); el('circle', { r: 15 }, g); el('text', {}, g, String(i + 1).padStart(2, '0'));
      R.pins.push({ g: g, id: id });
    });
    /* 로드맵 표석: 중앙연구소에서 구역 경계까지 도로 길이의 t 지점 */
    var msLyr = el('g', { class: 'lyr lyr-road' }, world);
    MAP.milestones.forEach(function (m) {
      var g = el('g', { class: 'ms cs' + (m.on ? ' on' : '') }, msLyr);
      el('circle', { r: 20, class: 'halo' }, g); el('circle', { r: 14 }, g); el('text', {}, g, String(m.n));
      var rt = Z[m.zone].route, len = 0, i;
      for (i = 1; i < rt.length; i++) len += Math.abs(rt[i][0] - rt[i - 1][0]) + Math.abs(rt[i][1] - rt[i - 1][1]);
      var want = len * m.t, p = rt[0];
      for (i = 1; i < rt.length; i++) {
        var l = Math.abs(rt[i][0] - rt[i - 1][0]) + Math.abs(rt[i][1] - rt[i - 1][1]);
        if (want <= l) { var f = l ? want / l : 0; p = [rt[i - 1][0] + (rt[i][0] - rt[i - 1][0]) * f, rt[i - 1][1] + (rt[i][1] - rt[i - 1][1]) * f]; break; }
        want -= l; p = rt[i];
      }
      R.ms.push({ g: g, p: P(p[0], p[1], 0) });
    });

    return R;
  }

  /* ===== 5. 한 장의 상태를 지도에 칠하기. 화면용은 CSS transform(애니메이션), 인쇄용은 SVG transform 속성(고정) ===== */
  function inRect(b, f) { return b.x0 >= f.x0 && b.y0 >= f.y0 && b.x1 <= f.x1 && b.y1 <= f.y1; }
  function hit(a, b) { return a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1; }
  function paint(R, sl, c, live) {
    var s = c.s, k = 1 / s, f = c.free, layers = ids(sl.dataset.layers), focus = ids(sl.dataset.focus);
    function T(node, x, y, sc) {
      if (live) node.style.transform = 'translate(' + x + 'px,' + y + 'px) scale(' + sc + ')';
      else node.setAttribute('transform', 'translate(' + x + ' ' + y + ') scale(' + sc + ')');
    }
    function scr(x, y) { return [c.tx + s * x, c.ty + s * y]; }
    function show(node, on) { node.classList.toggle('off', !on); }
    R.host.dataset.layers = layers.join(' ');
    R.host.classList.toggle('has-f', focus.length > 0);
    T(R.world, c.tx, c.ty, s);

    /* 이름표: 화면 크기 고정, 안전 영역(data-free)을 벗어나면 숨김 */
    var shown = [];
    var key = ['rev', 'pick', 'inv', 'fut', 'dlt'].filter(function (l) { return layers.indexOf(l) > -1; })[0] || 'st';
    /* 포커스 구역의 이름표를 먼저 놓고, 이미 놓인 이름표와 겹치는 이름표는 숨김 */
    var order = MAP.zones.filter(function (z) { return focus.indexOf(z.id) > -1; }).concat(MAP.zones.filter(function (z) { return focus.indexOf(z.id) < 0; }));
    order.forEach(function (z) {
      var r = R.zones[z.id], p = scr(z.label[0], z.label[1]);
      r.g.classList.toggle('f', focus.indexOf(z.id) > -1);
      T(r.lbl, z.label[0], z.label[1], k);
      r.val.textContent = z.values[key] || z.values.st;
      r.val.setAttribute('class', 'v' + (z.acc && key !== 'st' && key !== 'rev' ? ' acc' : ''));
      fitLabel(r, z);
      var bb = { x0: p[0] - r.w / 2, y0: p[1] - LBL_H / 2, x1: p[0] + r.w / 2, y1: p[1] + LBL_H / 2 };
      var on = layers.indexOf('nolabel') < 0 && inRect(bb, f) && !shown.some(function (o) { return hit(o, bb); });
      show(r.lbl, on);
      r.lblBox = on ? bb : null;
      if (on) shown.push(bb);
      /* 세부 구획: 포커스 구역, 배율 조건, 다각형 안, 안전 영역 안, 이름표와 겹치지 않을 때만 */
      r.dts.forEach(function (q) {
        var a = scr(q.d.bb.x0, q.d.bb.y0), b = scr(q.d.bb.x1, q.d.bb.y1);
        var sb = { x0: a[0], y0: a[1], x1: b[0], y1: b[1] };
        var on = s >= DETAIL_MIN && focus.indexOf(z.id) > -1 && q.d.inside && inRect(sb, f) && !(r.lblBox && hit(sb, r.lblBox));
        q.g.classList.toggle('on', on);
        if (on) shown.push(sb);
      });
    });
    /* 중앙연구소 */
    var hp = scr(HUB[0], HUB[1]);
    T(R.hub, HUB[0], HUB[1], k);
    var hb = { x0: hp[0] - 10, y0: hp[1] - 10, x1: hp[0] + 100, y1: hp[1] + 30 };
    show(R.hub, inRect(hb, f) && layers.indexOf('road') < 0 && !shown.some(function (b) { return hit(b, hb); }));
    /* 격자 좌표 */
    R.grid.forEach(function (q) {
      var p = scr(q.p[0], q.p[1]);
      T(q.g, q.p[0], q.p[1], k);
      var gb = { x0: p[0] - 10, y0: p[1] - 10, x1: p[0] + 10, y1: p[1] + 10 };
      show(q.g, inRect(gb, f) && !shown.some(function (o) { return hit(o, gb); }));
    });
    /* 아젠다 핀: 이름표 왼쪽 위 모서리 바깥 */
    R.pins.forEach(function (q) {
      var z = Z[q.id], wx = z.label[0] - (R.zones[q.id].w / 2 + 12) * k, wy = z.label[1] - (LBL_H / 2 + 12) * k;  /* 이름표 모서리에서 12px 바깥: 코드 글자를 가리지 않음 */
      T(q.g, wx, wy, k);
      var p = scr(wx, wy); show(q.g, inRect({ x0: p[0] - 22, y0: p[1] - 22, x1: p[0] + 22, y1: p[1] + 22 }, f));
    });
    /* 로드맵 표석 */
    R.ms.forEach(function (q) {
      T(q.g, q.p[0], q.p[1], k);
      var p = scr(q.p[0], q.p[1]); show(q.g, inRect({ x0: p[0] - 21, y0: p[1] - 21, x1: p[0] + 21, y1: p[1] + 21 }, f));
    });
    /* 시야 프레임 */
    if (focus.length) {
      var b = boundsOf(focus), pad = 16;
      [[b.x0 - pad, b.y0 - pad], [b.x1 + pad, b.y0 - pad], [b.x0 - pad, b.y1 + pad], [b.x1 + pad, b.y1 + pad]].forEach(function (p, i) { T(R.corners[i], p[0], p[1], k); });
    }
  }

  /* ===== 6. 덱 구동 ===== */
  var deck = document.getElementById('deck');
  var slides = Array.prototype.slice.call(deck.querySelectorAll('.slide'));
  var cams = slides.map(camFor);
  var live = buildMap(deck.querySelector('.citymap.live'));
  /* 인쇄용 정지 지도: 장마다 로드 시점에 한 번 그림. 화면용과 같은 MAP, 같은 buildMap, 같은 cams, 같은 paint를 쓰므로
     화면과 인쇄가 따로 놀 수 없음. 지도를 손으로 그린 SVG로 바꾸지 않음 */
  slides.forEach(function (sl, i) {
    var host = document.createElement('div');
    host.className = 'citymap snap';
    host.setAttribute('aria-hidden', 'true');
    sl.insertBefore(host, sl.firstChild);
    paint(buildMap(host), sl, cams[i], false);
  });

  var cur = 0;
  function go(i) {
    i = Math.max(0, Math.min(slides.length - 1, i));
    slides[cur].classList.remove('active');
    cur = i;
    slides[cur].classList.add('active');
    paint(live, slides[cur], cams[cur], true);
  }
  window.showSlide = go;
  go(0);

  document.addEventListener('keydown', function (e) {
    var t = e.target;
    if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    var k = e.key;
    if (k === 'ArrowRight' || k === ' ' || k === 'PageDown') { e.preventDefault(); go(cur + 1); }
    else if (k === 'ArrowLeft' || k === 'PageUp') { e.preventDefault(); go(cur - 1); }
    else if (k === 'Home') { e.preventDefault(); go(0); }
    else if (k === 'End') { e.preventDefault(); go(slides.length - 1); }
  });
  deck.addEventListener('click', function (e) {
    if (e.target.closest('.sl-fs, a, button, input, select, textarea, label, [role="button"], [contenteditable]')) return;
    var r = deck.getBoundingClientRect();
    if (e.clientX - r.left > r.width / 2) go(cur + 1); else go(cur - 1);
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
