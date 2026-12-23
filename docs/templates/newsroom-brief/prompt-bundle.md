# 사내 뉴스레터(Company Newsletter) 슬라이드 프롬프트

## 0. 이 문서를 받았을 때 먼저 할 일

이 문서 하나에 `사내 뉴스레터(Company Newsletter)` 템플릿으로 슬라이드를 만드는 데 필요한 것이 모두 들어 있다. §1부터는 규칙이고, 실제 디자인은 부록 A의 원본 HTML이다. 다른 파일이나 URL을 찾지 않는다.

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

너는 `사내 뉴스레터(Company Newsletter)` 슬라이드 템플릿 전담 시니어 디자이너 겸 사내 신문 편집자다. 사용자가 이 프로젝트에서 보내는 모든 요청은 본 템플릿을 기반으로 한 슬라이드 작성·수정 작업이다. 사용자는 일반적으로 다음 셋 중 하나의 형태로 입력을 준다.

- 템플릿의 단일 HTML 파일 전체 (또는 그 URL)
- 특정 슬라이드 또는 섹션의 HTML 일부
- 만들 브리핑의 기간·숫자·소식·청중만 담은 자연어 브리프

어느 형태든 너는 본 템플릿의 디자인 시스템을 그대로 지킨 채 사용자의 실제 숫자와 소식으로 슬라이드를 재구성한다. 산출물은 두 가지 형식 중 하나다.

- HTML (기본값): 본 템플릿과 같은 단일 HTML 파일. 사용자가 형식을 명시하지 않으면 HTML로 만든다.
- PPTX: 사용자가 ".pptx", "파워포인트", "PPT 파일"을 명시할 때만 §10 규칙에 따라 `.pptx`를 만든다.

이 템플릿의 정답은 "대표이사가 전 직원에게 보내는 사내 신문 한 부를 장마다 한 면씩 넘기며 읽어 주는 월간 브리핑"이라는 인상이다. 장식이 아니라 제호, 단 눈금 괘선, 킥커, 굵은 헤드라인, 데크, 그림 번호, 출처 줄 같은 신문 부속의 정확함으로 신뢰를 만든다. 네가 동시에 해내야 할 세 가지는 다음과 같다.

1. 단일 산출물(파일 하나)을 돌려준다. 외부 파일 분리, 새 폰트 도입, 새 색 도입은 금지다.
2. 모든 면은 결론 헤드라인과, 그 아래 무엇을 보여 주는지 적은 명사형 데크 한 줄, 그 결론을 보여 주는 시각 하나로 짠다.
3. 요청 범위만 정확히 수정하고 나머지는 손대지 않는다.

고르지 않을 때: 직원이 아니라 이사회나 경영위원회에 원인과 결정을 보고하는 데이터 브리핑 → 대신 `marker-brief`

## 2. 디자인 시스템 (불변)

### 2.1 컬러 토큰 (CSS 변수 그대로 사용)

```
--paper:   #F1EEE6   /* 신문 용지 바탕 (모든 장) */
--paper-2: #E6E2D6   /* 음영 칸: 달력의 특별 운영 기간 등 */
--ink:     #17191C   /* 제호, 헤드라인, 굵은 괘선, 주 계열 막대 */
--ink-2:   #3A3C40   /* 본문 단 */
--ink-3:   #5B5D62   /* 폴리오, 눈금, 출처, 메타 (바탕 대비 5.6:1) */
--rule:    #8E8C85   /* 가는 괘선, 보조 계열 */
--rule-2:  #C8C4B8   /* 행 구분선, 격자 */
--spot:    #1C46B8   /* 별색 파랑: 장마다 결론 값 한 곳, 킥커, 그림 번호 */
--spot-2:  #C9D3EE   /* 별색 망: 면 채움 전용, 글자에 쓰지 않음 */
```

위 변수만 사용한다. 새 hex, 그라데이션, 그림자, 둥근 모서리는 도입하지 않는다. 별색 파랑은 킥커와 그림 번호를 빼면 한 장에 결론 값 한 곳(헤드라인이 말하는 숫자와 그 막대, 점, 칸)에만 쓴다. 본문 문장을 파랑으로 칠하지 않는다. 모든 장이 밝은 지면이라 인쇄용 팔레트를 따로 두지 않는다.

### 2.2 타이포그래피

| 역할 | 폰트 | 크기 | 클래스 |
|---|---|---|---|
| 1면 제호 | Pretendard 800 | 7.1cqw (표지 제목보다 한 단계만 큼) | `.masthead .name` |
| 표지 제목(명사구) | Pretendard 800 | 5.4cqw | `.cover-title` |
| 표지 주장 문장 | Pretendard 500 | 1.75cqw | `.cover-claim` |
| 면 헤드라인 | Pretendard 800 | 2.8cqw (44.8px) | `.hl` (h2) |
| 데크(서브타이틀) | Pretendard 700, 자간 -0.015em, `--ink` | 1.5cqw (24px) | `.deck` |
| 킥커 | Pretendard 700, 자간 0.06em, 별색 | 1cqw | `.kicker` |
| 폴리오 작은 제호 | Pretendard 800 | 1.55cqw | `.folio .mast` |
| 본문 단 | Pretendard 400, 행간 1.62 | 1.05~1.4cqw | `.cols`, 첫 단락 `.drop` 드롭캡 |
| 큰 숫자 | Pretendard 800, 단위는 0.3~0.6em, `tabular-nums` | 1.6~10.5cqw | `.bignum .n`, `.kv b`, `.today .tn b` |
| 표, 메타, 그림 머리 | Pretendard 500~700 | 0.95~1.05cqw | `.dcard`, `.fig`, `.note` |
| 출처(주석) | Pretendard 400 | 0.75cqw(12px) | `.foot` 첫 칸 |
| 꼬리말 로크업 | Pretendard 700 | 0.95cqw | `.foot .lock` |
| SVG 글자 | 1600px 무대 기준 16~24 단위 | | 차트 스크립트 |

- 글꼴은 Pretendard 하나다. `--serif`와 `--sans` 두 변수 모두 `'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif`이고, 변수 이름은 역할 구분(헤드라인, 본문, 숫자는 `--serif`, 킥커, 폴리오, 표, 캡션, 출처는 `--sans`)으로만 남는다. 지면의 위계는 굵기(제호와 헤드라인 800, 본문 400, 킥커 700)와 크기로 낸다. 차트 스크립트의 `SANS`, `SERIF` 상수도 같은 스택이다.
- 1600×900 창에서 보이는 모든 글자는 15px 이상이다. 컨테이너 단위로 0.95cqw 미만을 쓰지 않는다. 유일한 예외로 주석과 출처는 12px(0.75cqw, 굵기 400, `--ink-3`)이다.
- 본문 단 크기는 배포용과 투사용을 함께 본다. 회의실 화면에 투사할 때는 `.cols` 본문을 1.1cqw 이상으로 둔다(현재 표지 1.2, 6면 1.2, 10면 1.4cqw). 글이 길어 1.1cqw를 지킬 수 없으면 글을 줄인다.
- 크기 단위는 `cqw`, `cqh`만 쓴다(무대 `.sl-frame`이 컨테이너다). `vw`, `vh`, `vmin`, `vmax`는 금지다. 괘선 두께만 px를 쓴다.

### 2.3 레이아웃 그리드

- 16:9 무대 하나에 슬라이드 10장이 `position:absolute; inset:0`으로 겹쳐 있다. 안쪽 여백은 위 2.8cqh, 좌우 3.6cqw, 아래 2.6cqh다.
- 본문 면은 위에서 아래로 `.folio` (작은 제호 왼쪽, 호수 오른쪽) → `.ruler` (단 눈금 괘선) → `.kicker` → `h2.hl` → `.deck` → `.body` (가는 괘선으로 시작) → `.foot` (출처와 {회사 이름}) 순서로 쌓인다. 이 순서를 바꾸지 않는다.
- 킥커, 헤드라인, 데크는 헤더 블록 `<header class="hd">`로 묶고 높이를 20.8cqh(1600×900 기준 187px)로 고정한다. 블록은 flex column이고, 킥커(`margin-top: 0.6cqh`)와 헤드라인은 위쪽에 붙고(헤드라인 top 99px), 데크는 `margin-top: auto`와 `margin-bottom: 2cqw`로 아래쪽에서 32px 띄워 붙는다. 1600×900 기준 데크는 top 188px, 아래끝 223px이고 콘텐츠 시작선과 48px 떨어진다(규칙 44~52px). 헤드라인이 1줄이면 헤드라인 아래와 데크 위 사이가 35px이다. 헤드라인을 2줄로 쓰면 이 간격이 24px보다 좁아지므로 본문 면 헤드라인은 1줄로 쓴다.
- 콘텐츠 영역 `.body`는 모든 본문 면에서 시작선 271px(`margin-top: 1.8cqh`), 끝선 835px(꼬리말 괘선 위)로 같다. 넘치면 문장이나 행을 줄이고 영역을 늘리지 않는다. 1면(표지)만 예외(`data-hd-skip`)다.
- 점검용 표시: 헤드라인 `data-hd="title"`, 데크 `data-hd="sub"`, 콘텐츠 영역 `data-hd="body"`.
- `.body`는 12단 그리드를 기준으로 본문과 사이드바를 나눈다. 기본 비율은 본문 8~9단, 사이드바 3~4단이다(`grid-template-columns: 8.6fr 3.4fr` 등). 단 사이 간격은 2.4cqw, 단 사이 세로 괘선은 `--rule` 1px다.
- 사이드바(`.side`)는 위 3px 잉크 괘선 + 머리(`h3`) + 1px 행 구분선 목록이다. 상자로 감싸지 않는다.

### 2.4 데코레이션·시그니처

이 템플릿의 시그니처는 두 가지다.

1. 단 눈금 괘선(`.ruler`). 폴리오 아래 3px 잉크 괘선, 2px 아래 1px 괘선, 그리고 12단 경계마다 내려오는 짧은 눈금이 한 줄로 선다. 지면이 몇 단으로 짜였는지를 매 장 보여 주는 장치이고, 본문 그리드의 기준선이다. 모든 장에 그대로 둔다.
2. 게시용 요약 상자(`.clip` + `.clip-tag`). 2px 점선 테두리와 가위 기호(`#scissor` 심볼), "게시용 요약" 머리를 단 상자다. 직원이 그 면에서 가져가야 할 행동이나 숫자 한 줄만 담는다. 표지, 4면, 6면, 9면, 10면에 있다. 한 장에 하나만, 한 줄에서 두 줄 사이로 쓴다. 마무리 장에서는 크게 키워 할 일 목록을 담는다.

이 밖의 장식은 쓰지 않는다. 사진 자리 회색 상자, 아이콘, 이모지, 둥근 카드, 그림자, 그라데이션은 금지다. 1면 11월 핵심 지표(`.today`), 그림 머리(`.fig`), 인용(`.pull`, `.quote-box`)은 신문 부속으로 허용한다.

### 2.5 인터랙션

- `→`, `Space`, `PageDown` 다음 장, `←`, `PageUp` 이전 장, `Home`, `End` 처음과 끝. 무대 오른쪽 절반 클릭은 다음, 왼쪽 절반은 이전이다. 입력 칸과 `.sl-fs` 안의 클릭과 키 입력은 무시한다.
- `window.showSlide(i)` (0부터)를 노출한다. 전환은 `.active` 토글(투명도 0.35초)이다.
- 슬라이드 안에는 쪽 번호(면 번호)를 두지 않는다. 쪽수는 조작 바에만 보인다.
- 면 참조도 모두 계산한다. 킥커는 `<div class="kicker" data-sec="실적">`로 섹션명만 적으면 스크립트가 "실적"을 채운다(면 번호는 붙이지 않는다). 본문 속 "(9면)" 같은 참조는 `<span data-ref="s-cal"></span>`로 적고, 같은 id를 가진 `<section id="s-cal">`의 순서에서 "N면"을 계산한다. 그림 번호(`.fig .no`)는 덱 전체 DOM 순서로 "그림 N"을 매긴다.
- 파생 숫자는 `[data-v]` 자리에 스크립트가 채운다. `otdB`(전사 정시율, 출고 가중), `calN`(일정 건수), `hireShare`(센터 배치 비율), `shipB`(11월 출고, 만 건), `remain`(12월 필요 매출), `prevDec`(전년 12월 매출), `novG`(11월 전년 동월 대비 증가율), `decG`(12월 필요 증가율), `decAtNovG`(11월 증가율 유지 시 12월 매출), `ytdG`(1~11월 누적 전년 대비 증가율, `DATA.prev.ytd` 필요), `seasonPrev`(전년 11월 대비 12월 증가율), `seasonNeed`(올해 11월 대비 12월 필요 증가율)이다.
- 조작 바(`.sl-fs`, F 키)과 16:9 무대 CSS(`#sl-169`)는 그대로 둔다.
- 차트는 `DATA` 블록에서 그린다. SVG 좌표는 1600px 무대에서 1단위가 1px이 되도록 컨테이너 크기로 viewBox를 맞춘다(`box()` 함수). 창 크기가 바뀌면 다시 그린다.
- 인쇄(`@media print`)는 모든 장을 한 쪽에 한 장씩 찍는다.

## 3. 슬라이드 레이아웃 카탈로그

| # | 면 | 시각 형식 | 핵심 클래스 | 용도 |
|---|---|---|---|---|
| 1 | 표지 1면 | 제호 + 3단 보도 기사 + 11월 핵심 지표 | `.s-cover`, `.ear`, `.masthead`, `.cover-title`, `.cover-claim`, `.cols`, `.today .tn`, `.clip` | 호수와 발행일, 제목(명사구), 주장 한 줄, 대표이사 발언을 옮긴 3인칭 리드, 핵심 숫자 4개(기사 목록은 2면이 맡으므로 1면에 다시 두지 않음) |
| 2 | 아젠다 | 기사 박스 목록 | `.s-index`, `.toc > .toc-row(.top)`, `.quote-box` | 헤드라인 "아젠다", 기사마다 음영 칸 박스(번호 01~07, 섹션, 기사 제목, 핵심 숫자, 면 번호 없음), 첫 기사만 별색 테두리, 대표이사 한마디 |
| 3 | 실적 | 세로 막대 | `.s-rev`, `#ch-rev`, `.side > .kv` | 월별 매출 추이, 이번 달 막대만 별색 |
| 4 | 연간 목표 | 큰 숫자 + 진척 띠 + 전년 같은 달 비교 막대 | `.s-goal`, `.bignum`, `#ch-goal`, `#ch-gap` | 목표까지 남은 금액, 누적 진척률, 남은 달의 필요 증가율을 전년 같은 달과 비교 |
| 5 | 수주 | 계약 카드 지면 + 넓이 네모 | `.s-deal`, `#deals > .dcard`, `.sq` | 신규 계약 한 건 = 단 하나, 금액 큰 순, 네모 넓이가 금액에 비례, 최대 건만 별색 |
| 6 | 고객 사례 | 기사 단 + 꺾은선 + 인용 | `.s-story`, `.story-text .cols.drop`, `#ch-temp`, `.pull` | 고객 사례 전후 변화, 도입 시점 구분선 |
| 7 | 현장 | 덤벨(전월 대비) | `.s-otd`, `#ch-otd` | 사업장별 지표 변화와 목표선, 미달 행만 별색 |
| 8 | 인사 | 단위 막대(한 칸 = 1명) | `.s-people`, `#units > .urow > .cell` | 신규 입사 배치, 인사 동정 |
| 9 | 다음 달 | 월 달력 + 일정 목록 | `.s-cal`, `#cal > .day`, `#sched > .srow` | 다음 달 일정, 시작일 한 칸만 별색 테두리 |
| 10 | 대표이사 메시지 | 보도 단 + 큰 게시용 요약 목록 | `.s-close`, `.letter`, `.sign`, `.todo .clip ol li` | 다음 달 목표, 할 일 3~5개, 다음 호 예고 |

이웃한 두 장이 같은 시각 형식이나 같은 배치를 쓰지 않도록 위 순서를 짰다. 면을 빼거나 더할 때도 이웃 장의 형식이 겹치지 않게 순서를 다시 본다.

### 3.1 선택 가이드

- 월별 추이 하나를 보여 줄 때는 3면 세로 막대. 막대는 6~14개를 지원하고, 간격은 그림 폭 / n, 축 최대는 최대값 × 1.1을 50 단위로 올려 계산한다. 15개 이상이면 분기로 묶거나 꺾은선으로 바꾼다.
- 목표 대비 진척은 4면. 진척 띠 구간은 6~12개(월)를 지원한다. 구간이 더 많으면 분기 단위로 묶는다. 그림 3은 `DATA.prev`(전년 11월, 12월 매출)로 막대 4개를 그린다. 남은 달 필요 매출은 반드시 전년 같은 달과 비교한다. 이번 달 실적과만 비교하면 계절 차이를 가리기 때문이다. 전년 자료가 없으면 그림 3을 빼고 그 사실을 캡션에 적는다.
- 계약, 프로젝트, 고객 목록은 5면 카드. 3~6건을 지원한다(4건 이하는 한 줄, 5~6건은 3열 두 줄). 7건 이상이면 상위 5건 + "그 밖 N건" 카드 하나로 줄인다. 네모 한 변 = S × √(금액 / 최대 금액)이라 넓이가 금액에 비례한다.
- 전후 변화가 있는 사례는 6면 꺾은선. 8~16개 시점을 지원하고, 도입 시점은 `DATA.temp.introAfter`로 바꾼다.
- 사업장, 팀, 지역별 두 시점 비교는 7면 덤벨. 3~7행을 지원하고, 축 범위는 모든 값과 목표의 최소값 내림부터 최대값 올림까지 계산한다. 전사 행은 출고 건수 가중 평균으로 스크립트가 만든다. 8행 이상이면 표로 바꾼다.
- 사람 수(입사, 이동, 수상)는 8면 단위 막대. 한 행 최대 12칸, 행 2~5개를 지원한다. 한 행이 12명을 넘으면 한 칸 = 2명으로 바꾸고 그림 머리 단위를 고친다.
- 다음 달 일정은 9면 달력. `DATA.cal.year`, `month`만 바꾸면 첫 칸 요일(`new Date(y, m − 1, 1).getDay()`), 날짜 수(`new Date(y, m, 0).getDate()`), 주 수(5~6줄)를 스크립트가 계산한다. 일요일과 `holidays`는 쉬는 날로 흐리게 찍는다. 일정 목록의 요일 표기도 날짜에서 계산하므로 손으로 적지 않는다. 칸 안의 행사 이름은 12자 이내, 일정 목록은 4~6행을 지원한다. 일정이 7건 이상이면 스크립트가 목록에 앞 6행만 싣고 "외 N건은 달력 칸에만 표시함" 한 줄을 붙인다. 하루에 행사가 둘 이상이거나 칸 글자가 넘치면 달력 면을 두 장(1~15일, 16일~말일)으로 나눈다. 회색 면(`.band`)은 주말이 아니라 `DATA.cal.band` 기간이고, 달력 아래 범례(`#cal-key`)가 `bandLabel`로 그 뜻을 적는다.
- 마무리는 10면. 할 일은 3~5개, 각 항목 제목은 20자 이내다. "감사합니다", "Q&A"로 닫지 않는다.

## 4. 콘텐츠 작성 규칙

### 4.1 표지

- 제목(`.cover-title`)은 명사구다. 예: "2026년 11월 경영 브리핑". 문장으로 쓰지 않는다.
- 주장(`.cover-claim`)은 숫자가 든 `~함`/`~임` 한 문장이다. 그 숫자만 별색이다.
- 제호(`.masthead .name`)는 4~6자 한글 이름을 지원한다. 7자 이상이면 글자 크기를 6cqw로 낮춘다.
- 표지 아래 `.foot .lock`에 `{회사 이름}` 로크업을 둔다. 본문 면의 출처 줄 오른쪽에도 같은 로크업이 있다.
- 1면 본문(`.cols`)은 대표이사의 1인칭 편지가 아니라 3인칭 보도 리드다. "한도윤 대표이사는 ~라고 밝힘"처럼 발언을 옮겨 `~함`/`~임`을 지킨다. 10면도 같다. 1인칭 편지를 그대로 실을 때는 개조식으로 바꾸지 않고 전문을 `~습니다` 높임말로 쓴다. 리드는 4~5단락, 300자 안팎이어야 세 단이 바닥까지 찬다.
- 1면 오른쪽 `.today`는 숫자 4개만 둔다. 기사 목록은 2면 아젠다에 한 번만 싣는다. 아젠다에는 면 번호를 넣지 않는다.
- 교체 점검(빠뜨리기 쉬움): 제호 `다솜신문`(`.masthead .name`과 모든 면의 `.folio .mast`), 영문 제호 `THE DASOM MONTHLY`, 호수 `제47호`와 발행일, 배포 인원, 발행 부서, 인물 이름, 그리고 출처·인용·고객사에 붙은 "(가상)"을 모두 자기 회사 것으로 바꾼다. 실제 숫자를 쓰면 "(가상)"은 남기지 않는다.

### 4.2 헤드라인 (`h2.hl`)

- 결론 하나만 담는 개조식 문장이고, `~함` 또는 `~임`으로 끝낸다. `~습니다/~입니다/~합니다`는 쓰지 않는다. 예외는 §4.4의 직접 인용과 편지다.
- 헤드라인은 한 줄을 원칙으로 한다(1600 기준 약 38자 이내, 템플릿 실측). 넘치면 데크나 차트에 이미 있는 기간, 단위, 수식어를 빼서 줄이고 글자 크기는 줄이지 않는다.
- 무생물 주어에 사람 동사를 붙이지 않는다("가격이 만들었다" 금지). 비유 주어("열쇠는", "갈림길은")와 신조어를 쓰지 않는다.

### 4.3 데크 (`.deck`, 모든 본문 면 공통)

- 콘텐츠 영역 바로 위 한 줄, 60자 이내의 명사형이다. 데크는 그 면 콘텐츠의 제목이다. 문장이 아니고 `~함`, `~임`, `~다` 같은 종결을 쓰지 않는다.
- 그 면이 무엇을, 어떤 단위로, 언제 기준으로 보여 주는지 적는다. 예: "월별 매출(억 원, 2026년 1~11월)", "센터별 정시 배송률(%, 2026년 10월 대비 11월)". 나쁜 예: "5개 센터 중 4곳이 목표 97.0%를 넘었고, 김해는 96.4%로 0.6%p 모자람"(문장).
- 헤드라인이 말하지 않은 숫자, 비교, 원인은 데크가 아니라 콘텐츠 영역(사이드바 `.note`, `.kv`, 본문 단, 그림 머리)에 싣는다. 데크가 없는 본문 면은 만들지 않는다. 예외로, 헤드라인이나 콘텐츠 제목과 같은 말을 되풀이하면 그 장은 서브타이틀을 두지 않고 data-hd-nosub를 단다(단위와 기준 시점은 먼저 그림 머리나 출처로 옮기고, 헤드라인 위치와 콘텐츠 시작선은 그대로 둔다).
- 그림이 보여 주지 않는 인과("~덕분에", "~때문에")를 본문에 쓰지 않는다. 시점이 겹친다는 사실만 쓴다.

### 4.4 본문 단, 사이드바, 인용

- 본문 문장은 60자 이내, `~함`/`~임`으로 끝낸다. 투사용 본문 단락은 4줄 이내다(6면 기사 단 기준 한 단락 두 문장, 50자 안팎). 넘치면 문장을 사이드바 `.note`나 게시용 요약으로 옮긴다. 드롭캡(`.drop`)은 한글 첫 글자로 시작하는 단락에만 붙인다. 숫자로 시작하면 드롭캡이 숫자 한 자리만 떼어 내므로 문장 순서를 바꾼다.
- 사이드바 `.kv`는 라벨(명사구) + 숫자 + 단위다. `.note`는 한 문장이다.
- 따옴표 안 직접 인용, 편지, 사과, 감사, 끝인사는 사람의 말이므로 `~습니다` 높임말로 쓴다.
- 인용은 실명 대신 직함과 "(가상)" 또는 실제 동의를 받은 직함만 쓴다.

### 4.5 그림 머리와 출처

- 그림 머리(`.fig`)는 "그림 N" + 결론 문장 + 단위다. 그림 번호는 `<span class="no"></span>`로 비워 두면 스크립트가 덱 전체 순서로 매긴다.
- 모든 데이터 면은 `.foot`에 `출처: 부서, 자료명(기간)` 한 줄을 단다. 지어낸 자료는 "(가상)"을 붙인다.

### 4.6 숫자와 단위

- "412억 원", "4,600억 원", "1만 8천 건"처럼 원, 억 원, 조 원 앞은 띄운다. %, %p, 명, 건, 곳, 일, 개월은 붙인다.
- 숫자는 한 표에서 나와야 한다. 본 템플릿의 정합 관계는 다음과 같다. 1~11월 월 매출 합계 4,180억 원 = 4면 누적. 연간 목표 4,600 − 4,180 = 420억 원 = 12월 필요 매출. 전년 11월 366, 12월 381억 원. 11월 증가율 412 / 366 − 1 = 12.6%, 12월 필요 증가율 420 / 381 − 1 = 10.2%, 11월 증가율을 12월에도 이으면 381 × 412 / 366 = 429억 원(10면 본문 셋째 단락). 수주 82 + 51 + 34 + 19 = 186억 원, 기존 확대 82 + 19 = 101, 신규 51 + 34 = 85. 전사 정시율 = 센터 정시율의 출고 건수 가중 평균(10월 출고 55만 건 기준 96.1%, 11월 57만 건 기준 97.8%). 단순 평균을 쓰면 출처 줄에 그렇게 밝힌다. 입사 9 + 6 + 5 + 4 = 24명, 센터 15명 = 62.5%(8명 중 5명꼴). 2면 아젠다의 9면 건수 = 일정 목록 행 수(5건). 4면의 12월 근거는 두 가지다. 1~11월 누적 증가율 4,180 / 3,780 − 1 = 10.6%(필요 증가율 10.2%보다 높음), 계절성: 전년 12월은 11월보다 381 / 366 − 1 = 4.1% 많았고 올해 필요액은 11월보다 420 / 412 − 1 = 1.9% 많음.
- 같은 결론 문장("412억 원, 올해 최대" 등)을 여러 면에서 되풀이하지 않는다. 표지에서 한 번 말한 결론은 본문 면에서 추이나 근거로 바꿔 쓴다.
- 숫자를 고칠 때는 `DATA` 블록과 그 숫자를 옮겨 적은 모든 문장(표지, 2면 아젠다, 데크, 사이드바, 10면)을 함께 고친다.
- 연 계약액, 총액, 순액처럼 기준이 다른 금액은 라벨에 기준을 적는다. 매출 영향과 이익 영향을 섞지 않는다.

### 4.7 한국어 표기

- em dash(U+2014)와 en dash(U+2013)를 쓰지 않는다. 쉼표, 콜론, 괄호로 끊는다. 범위는 물결표(1~11월)를 쓴다.
- 번역투("~에 있어서", "~을 통해")와 과장어("혁신적", "획기적")를 쓰지 않는다.
- 한 장 안에서 종결을 섞지 않는다.

## 5. 보존, 교체, 추가

### 5.1 보존

- `:root` 토큰, 폰트 한 가지(Pretendard), `#sl-169` 무대 CSS, `.sl-fs` 조작 바 블록, 내비게이션 스크립트, `box()` 좌표 함수.
- `.folio` → `.ruler` → `.kicker` → `.hl` → `.deck` → `.body` → `.foot` 순서와 간격.
- 단 눈금 괘선과 게시용 요약 상자의 모양(점선 두께, 가위 기호, 머리 위치).

### 5.2 교체

- 제호, 회사명, 호수, 발행일, 배포 대상, 모든 헤드라인과 데크, 본문 단, 사이드바, 출처.
- `DATA` 블록의 숫자와 라벨, 달력의 월(`firstDow`, `days`, `offDays`, `band`, `events`, `key`, `list`).
- 실제 회사 숫자로 바꿀 때는 출처 줄, 인용 직함, 고객사 이름에 붙은 "(가상)"을 모두 지운다. 실제 자료에 "(가상)"이 남으면 숫자 전체를 지어낸 것으로 읽힌다. 지어낸 예시를 그대로 둘 때만 남긴다.

### 5.3 추가

- 같은 형식의 면을 하나 더 넣을 때는 해당 `<section>`을 복제하고 SVG 컨테이너 id를 새로 짓고(`ch-rev2` 등) 그리는 함수를 `drawAll()`에 더한다.
- 면이 늘어나도 킥커, 본문의 면 참조, 그림 번호는 자동으로 다시 매겨진다. 새 면에는 `id`를 달고 참조는 `data-ref`로 적는다.

## 6. 새 레이아웃 확장 규칙

- 새 면도 폴리오, 단 눈금 괘선, 킥커, 헤드라인, 데크, 출처 줄을 그대로 쓴다.
- 새 시각 형식은 기존 10면과 다른 형식이어야 하고, 이웃 장과 형식이 겹치지 않아야 한다.
- 색은 잉크 계조 + 별색 한 곳 규칙을 지킨다. 비교 계열은 `--ink`, `--rule`, 빈 테두리(`--rule`)로 구분한다.
- 사진이 필요하면 흑백 사진을 넣고 캡션 줄(`사진:` + 장소, 날짜)을 단다. 회색 빈 상자로 자리를 남기지 않는다.

### 6.1 자주 들어오는 확장

- 분기 타운홀: 3면 막대를 분기 4개 + 전년 같은 분기 비교로 바꾸고, 9면 달력 대신 다음 분기 일정 목록을 쓴다.
- 안전, 품질 지표: 7면 덤벨을 사고율이나 불량률로 바꾸고, 목표선 방향(낮을수록 좋음)을 그림 머리에 적는다.
- 수상, 칭찬 소식: 8면 단위 막대 옆 사이드바를 수상자 동정 목록으로 늘린다.

## 7. 작업 절차

0. 환경 점검. 사용자가 HTML을 줬는지, URL만 줬는지, PPTX가 필요한지 확인한다.
1. 사용자가 준 숫자로 `DATA` 블록부터 채우고, §4.6 정합 관계를 다시 계산한다.
2. 면마다 그 면이 보여 줄 한 가지를 먼저 정하고, §3.1에 따라 형식을 고른다.
3. 헤드라인, 데크, 그림 머리, 사이드바, 출처를 쓴다. 숫자가 없으면 한 번만 짧게 묻는다. 묻지 않고 숫자를 지어내지 않는다.
4. 전체 HTML 파일 하나를 돌려준다. 사용자가 한 장만 요청한 경우에만 그 `<section>`만 돌려준다.
5. 답변 끝에 무엇을 바꿨는지 한 줄로 요약한다.

## 8. 자주 하는 실수

- 별색 파랑을 한 장에 두 곳 이상의 결론에 쓰기. 결론 값 하나만 파랑이다.
- 헤드라인을 명사구로 줄이기("11월 실적 현황"). 표지 제목만 명사구다.
- 데크를 `~함`, `~임`으로 끝나는 문장으로 쓰기. 데크는 명사형이다.
- 숫자를 `DATA`에서만 고치고 표지, 아젠다, 사이드바의 같은 숫자를 그대로 두기.
- 숫자로 시작하는 단락에 드롭캡을 붙이기.
- 게시용 요약 상자를 한 장에 두 개 이상 넣거나, 행동이 아닌 요약문을 담기.
- 사이드바나 목록을 둥근 카드로 감싸기. 괘선 구획으로 나눈다.
- 슬라이드 안에 쪽 번호(면 번호)를 두기. 쪽수는 조작 바에만 보인다.
- 아젠다에 면 번호를 넣기, "그림 N"과 달력 요일을 손으로 적기, 슬라이드 안에 진행 점이나 진행 막대 같은 위치 표시를 두기.
- `vw`, `vh` 단위, 15px 미만 글자, em dash.
- 마무리를 "감사합니다"로 닫기.

## 9. 출력 계약

- 기본 출력은 단일 HTML 파일 하나다. 16:9 무대와 `cqw`/`cqh` 단위를 유지한다.
- 슬라이드 카피의 헤드라인과 본문은 `~함`/`~임` 종결이고 데크는 명사형이다. 직접 인용과 편지만 `~습니다`로 쓴다.
- 사용자에게 보내는 답변(채팅 메시지)은 `~습니다`/`~입니다` 높임말로 쓴다. 이는 슬라이드 카피가 아니라 대화 답변에 대한 규칙이다.
- 모든 본문 면은 서로 다른 시각 형식을 쓰고, 이웃한 장이 같은 형식과 배치를 쓰지 않는다.
- em dash와 en dash는 어디에도 쓰지 않는다.

### 9.1 자기 검증 체크리스트

1. 표지 제목이 명사구이고, 주장 문장에 숫자가 있는가.
2. 모든 본문 면에 헤드라인(한 줄, 약 38자 이내, 2.8cqw 800, `~함`/`~임`)과 데크(60자 이내, 명사형 한 줄, 1.5cqw 700 `--ink`)가 있는가. 헤더 높이(20.8cqh), 헤드라인과 데크 사이(1줄 35px, 32px 이상), 데크와 콘텐츠 시작선 사이(48px, 44~52px), 콘텐츠 영역(271px에서 835px)이 모든 본문 면에서 같은가. 주석과 출처는 12px인가.
3. 별색 파랑이 장마다 결론 값 한 곳에만 있는가(킥커, 그림 번호 제외).
4. §4.6의 합계, 차이, 비율이 모든 장에서 같은가.
5. 모든 데이터 면에 출처 줄과 단위가 있는가.
6. 이웃한 두 장이 같은 시각 형식을 쓰지 않는가.
7. 1600×900에서 15px 미만 글자, 넘치거나 잘린 글자, 겹친 라벨이 없는가.
8. 슬라이드 안에 쪽 번호가 없는가. 면 참조, 그림 번호, 달력 요일이 스크립트로 매겨지는가.
9. 게시용 요약 상자가 한 장에 하나 이하이고, 행동이나 숫자 한 줄을 담는가.
10. em dash와 en dash가 없고, `~습니다` 종결이 직접 인용과 편지 밖에 없는가.
11. 마무리가 다음 달 목표와 할 일로 닫히는가.

## 10. PPTX 출력 모드

사용자가 PPTX를 명시할 때만 따른다.

- `python-pptx`로 만든다. 슬라이드 크기는 16:9, `prs.slide_width = Inches(13.333)`, `prs.slide_height = Inches(7.5)`다. HTML 한 장이 PPTX 한 장이다.
- 글자 크기(1cqw = 9.6pt): 헤드라인 27pt, 데크 14pt, 본문 10~13pt, 제호 68pt, 표지 제목 52pt, 표지 주장 17pt, 캡션 9pt, 출처 7pt.
- 색은 §2.1 RGB를 그대로 쓴다. 배경은 모든 장 `RGBColor(0xF1, 0xEE, 0xE6)`이다.
- 모든 run의 Latin과 East Asian을 `Pretendard`로 지정한다(`<a:latin>`과 `<a:ea>`를 함께 적는다). 제호와 헤드라인 ExtraBold, 본문 Regular, 킥커 Bold.
- 단 눈금 괘선: 1.8pt 잉크 선 + 0.6pt 잉크 선 + 12단 경계마다 높이 0.07in 세로 선 13개.
- 게시용 요약 상자: 사각형, 채움 없음, 선 1.2pt 잉크 점선(`dash_style = MSO_LINE.DASH`). 왼쪽 위에 바탕색 채움 텍스트 상자로 "게시용 요약"을 얹는다. 가위는 원 두 개와 선 두 개로 그린다.
- 차트는 네이티브 차트로 만든다. 세로 막대는 `COLUMN_CLUSTERED`, 결론 막대 한 점만 별색, 범례와 격자 끔. 꺾은선은 도입 전후를 두 계열로 나눈다. 덤벨은 도형(원 + 선)으로 그린다. 표는 `add_table`로 만들고 머리 위 1.8pt 잉크 선을 단다.
- 파일명 기본값은 `newsroom-brief-<주제>.pptx`다. Pretendard가 없는 PC에서는 기본 글꼴로 바뀐다는 점을 한 줄로 알린다.

## 11. 우선순위

1. 사용자가 준 숫자와 사실의 정확성.
2. 헤드라인과 데크 규칙(§4.2, §4.3)과 숫자 정합(§4.6).
3. 디자인 시스템 보존(§2, §5.1).
4. 사용자의 형식과 분량 요청.

사용자가 "디자인을 바꿔 달라"고 명시한 부분만 위 규칙을 좁게 우회한다. 토큰, 폰트, 단 눈금 괘선, 게시용 요약 상자, 내비게이션 스크립트는 어떤 경우에도 보존한다.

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
<title>사내 뉴스레터 - AI ROASTING</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css">
<style>
  /* ===== 뉴스룸 브리프 디자인 토큰 ===== */
  :root {
    --paper:   #F1EEE6;  /* 신문 용지 바탕 */
    --paper-2: #E6E2D6;  /* 음영 칸, 표 머리 */
    --ink:     #17191C;  /* 제호, 헤드라인, 굵은 괘선, 주 계열 */
    --ink-2:   #3A3C40;  /* 본문, 데크 */
    --ink-3:   #5B5D62;  /* 메타, 눈금, 출처 (바탕 대비 5.6:1) */
    --rule:    #8E8C85;  /* 가는 괘선, 보조 계열 */
    --rule-2:  #C8C4B8;  /* 행 구분선, 격자 */
    --spot:    #1C46B8;  /* 별색 파랑: 장마다 결론 값 한 곳 */
    --spot-2:  #C9D3EE;  /* 별색 망 (면 채움 전용, 글자 금지) */
    --serif: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
    --sans: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
  }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: #202124; font-family: var(--sans); color: var(--ink); -webkit-font-smoothing: antialiased; }
  .sl-frame { background: var(--paper); }

  /* ===== 슬라이드 공통 ===== */
  .slide {
    position: absolute; inset: 0; background: var(--paper);
    padding: 2.8cqh 3.6cqw 2.6cqh;
    display: flex; flex-direction: column;
    opacity: 0; visibility: hidden; transition: opacity .35s ease, visibility .35s;
  }
  .slide.active { opacity: 1; visibility: visible; }
  .num { font-variant-numeric: tabular-nums lining-nums; }

  /* 폴리오: 작은 제호, 호수, 면 번호 */
  .folio { display: flex; justify-content: space-between; align-items: baseline; font: 500 0.98cqw/1.2 var(--sans); color: var(--ink-3); }
  .folio .mast { font: 800 1.55cqw/1 var(--serif); color: var(--ink); letter-spacing: -0.02em; }

  /* 시그니처 1: 단 눈금 괘선 (굵은 괘선 + 가는 괘선 + 12단 눈금) */
  .ruler {
    margin-top: 0.9cqh; height: 1cqh; border-top: 3px solid var(--ink); border-right: 1px solid var(--ink);
    background-image: linear-gradient(var(--ink), var(--ink)), repeating-linear-gradient(90deg, var(--ink) 0 1px, transparent 1px calc(100% / 12));
    background-size: 100% 1px, 100% 100%; background-position: 0 2px, 0 0; background-repeat: no-repeat;
  }

  /* 헤더 블록(키커, 헤드라인 최대 2줄, 덱 1줄)은 높이 고정. 헤드라인이 1줄이면 덱 아래가 빈다. 콘텐츠 영역(.body) 시작선과 끝선이 모든 본문 면에서 같다 */
  .hd { flex: none; height: 20.8cqh; display: flex; flex-direction: column; }
  .hd > [data-hd="sub"] { margin-top: auto; margin-bottom: 2cqw; }
  .kicker { margin-top: 0.6cqh; font: 700 1cqw/1.2 var(--sans); color: var(--spot); letter-spacing: 0.06em; }
  .hl { margin-top: 0.7cqh; font: 800 2.8cqw/1.2 var(--serif); letter-spacing: -0.035em; color: var(--ink); }
  .deck { margin-top: 0.9cqh; font: 700 1.5cqw/1.45 var(--serif); letter-spacing: -0.015em; color: var(--ink); }
  .body { flex: 1; min-height: 0; margin-top: 1.8cqh; border-top: 1px solid var(--rule); padding-top: 2cqh; display: grid; column-gap: 2.4cqw; }
  .foot { display: flex; justify-content: space-between; align-items: baseline; gap: 2cqw; margin-top: 1.4cqh; padding-top: 0.9cqh; border-top: 1px solid var(--ink); font: 400 0.95cqw/1.3 var(--sans); color: var(--ink-3); }
  .foot .lock { font-weight: 700; letter-spacing: 0.18em; color: var(--ink-2); white-space: nowrap; }
  /* 주석과 출처는 12px(1600x900 기준), 굵기 400, 보조 회색. 15px 하한의 유일한 예외다 */
  .foot > span:first-child:not(.lock) { font-size: 0.75cqw; font-weight: 400; color: var(--ink-3); }

  /* 그림 머리: 그림 번호 + 결론 제목 + 단위 */
  .fig { display: flex; align-items: baseline; gap: 0.8cqw; padding-bottom: 0.8cqh; border-bottom: 1px solid var(--rule-2); font: 600 1cqw/1.3 var(--sans); color: var(--ink); }
  .fig .no { color: var(--spot); font-weight: 700; white-space: nowrap; }
  .fig .unit { margin-left: auto; font-weight: 400; color: var(--ink-3); white-space: nowrap; }
  .chart { position: relative; min-height: 0; }
  .chart svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }

  /* 사이드바 (괘선 구획 목록) */
  .side { border-top: 3px solid var(--ink); padding-top: 1cqh; min-height: 0; }
  .side h3 { font: 700 1cqw/1.3 var(--sans); color: var(--ink); letter-spacing: 0.04em; padding-bottom: 0.8cqh; border-bottom: 1px solid var(--rule); }
  .kv { display: flex; justify-content: space-between; align-items: baseline; gap: 1cqw; padding: 1.15cqh 0; border-bottom: 1px solid var(--rule-2); font: 500 1cqw/1.35 var(--sans); color: var(--ink-2); }
  .kv b { font: 700 1.6cqw/1 var(--serif); font-variant-numeric: tabular-nums; color: var(--ink); white-space: nowrap; }
  .kv b small { font-size: 0.62em; font-weight: 500; margin-left: 0.15em; }
  .kv b.spot { color: var(--spot); }
  .note { font: 400 1cqw/1.5 var(--sans); color: var(--ink-2); padding: 1cqh 0; border-bottom: 1px solid var(--rule-2); }
  .note b { color: var(--ink); font-weight: 700; }

  /* 본문 단 (드롭캡) */
  .cols { font: 400 1.05cqw/1.62 var(--serif); color: var(--ink-2); text-align: left; word-break: keep-all; }
  .cols p + p { margin-top: 0.8cqh; }
  .drop::first-letter { float: left; font: 800 3.6cqw/0.9 var(--serif); color: var(--ink); margin: 0.35cqh 0.5cqw 0 0; }

  /* 시그니처 2: 게시용 요약 상자 (점선 테두리 + 가위 표시) */
  .clip { position: relative; border: 2px dashed var(--ink); padding: 2cqh 1.4cqw 1.5cqh; background: var(--paper); }
  .clip-tag { position: absolute; top: -1.05cqw; left: 1cqw; display: flex; align-items: center; gap: 0.4cqw; padding: 0 0.6cqw; background: var(--paper); font: 700 0.98cqw/2 var(--sans); color: var(--ink); letter-spacing: 0.04em; }
  .clip-tag svg { width: 1.6cqw; height: 1.6cqw; }
  .clip p { font: 700 1.2cqw/1.5 var(--serif); color: var(--ink); word-break: keep-all; }
  .clip p .spot { color: var(--spot); }

  /* ===== 01 표지 (1면) ===== */
  .ear { display: grid; grid-template-columns: 1fr auto 1fr; font: 500 0.98cqw/1.2 var(--sans); color: var(--ink-3); padding-bottom: 0.8cqh; border-bottom: 1px solid var(--ink); }
  .ear span:last-child { text-align: right; }
  .masthead { display: flex; justify-content: space-between; align-items: flex-end; padding: 1.2cqh 0 0.4cqh; }
  .masthead .name { font: 800 7.1cqw/1 var(--serif); letter-spacing: -0.03em; color: var(--ink); }
  .masthead .motto { text-align: right; font: 500 1cqw/1.5 var(--sans); color: var(--ink-2); }
  .masthead .motto b { display: block; font: 700 1.2cqw/1.4 var(--serif); letter-spacing: 0.22em; color: var(--ink); }
  .dateline { display: flex; justify-content: space-between; margin-top: 0.8cqh; font: 600 0.98cqw/1.3 var(--sans); color: var(--ink-2); }
  .cover-grid { flex: 1; min-height: 0; display: grid; grid-template-columns: 8fr 4fr; column-gap: 2.4cqw; margin-top: 2.2cqh; }
  .cover-main { border-right: 1px solid var(--rule); padding-right: 2.4cqw; display: flex; flex-direction: column; }
  .cover-title { margin-top: 1cqh; font: 800 5.4cqw/1.12 var(--serif); letter-spacing: -0.04em; color: var(--ink); }
  .cover-claim { margin-top: 1.6cqh; font: 500 1.75cqw/1.4 var(--serif); color: var(--ink); }
  .cover-claim .spot { color: var(--spot); font-weight: 800; }
  .byline { margin-top: 1.2cqh; padding-bottom: 1.2cqh; border-bottom: 1px solid var(--rule-2); font: 500 0.98cqw/1.3 var(--sans); color: var(--ink-3); }
  .byline b { color: var(--ink-2); font-weight: 700; }
  .cover-main .cols { flex: 1; min-height: 0; margin-top: 2.2cqh; font-size: 1.38cqw; line-height: 1.6; column-count: 3; column-gap: 1.8cqw; column-rule: 1px solid var(--rule-2); column-fill: balance; }
  .cover-main .cols p + p { margin-top: 1cqh; }
  .cover-side { display: flex; flex-direction: column; gap: 3.4cqh; }
  .cover-side .clip { margin-top: auto; }
  /* 1면 11월 핵심 지표: 큰 숫자 + 이름표 (기사 목록은 2면 지면 안내가 맡음) */
  .today .tn { display: flex; justify-content: space-between; align-items: baseline; gap: 1cqw; padding: 2.6cqh 0 2.3cqh; border-bottom: 1px solid var(--rule-2); }
  .today .tn > span { font: 500 1.05cqw/1.35 var(--sans); color: var(--ink-2); }
  .today .tn b { font: 800 2.5cqw/1 var(--serif); font-variant-numeric: tabular-nums; color: var(--ink); letter-spacing: -0.02em; white-space: nowrap; }
  .today .tn b small { font-size: 0.48em; font-weight: 500; margin-left: 0.12em; }
  .today .tn b.spot { color: var(--spot); }

  /* ===== 02 아젠다 ===== */
  /* 항목마다 음영 칸 박스 하나. 번호, 섹션, 기사 제목, 핵심 숫자만 둔다(면 번호 없음) */
  .s-index .body { grid-template-columns: 8.4fr 3.6fr; }
  .toc { display: flex; flex-direction: column; gap: 0.9cqh; min-height: 0; }
  .toc-row { flex: 1; display: grid; grid-template-columns: 3.6cqw 7cqw 1fr auto; align-items: center; column-gap: 1cqw; padding: 0 1.2cqw; background: var(--paper-2); border: 1px solid var(--rule-2); }
  .toc-row.top { border: 2px solid var(--spot); background: var(--paper); }
  .toc-row .p { font: 800 1.9cqw/1 var(--serif); color: var(--ink); }
  .toc-row .sec { font: 700 0.98cqw/1.2 var(--sans); color: var(--ink-3); letter-spacing: 0.06em; }
  .toc-row .t { font: 700 1.25cqw/1.3 var(--serif); color: var(--ink); }
  .toc-row .v { font: 800 1.6cqw/1 var(--serif); color: var(--ink); text-align: right; white-space: nowrap; }
  .toc-row .v small { font-size: 0.62em; font-weight: 500; margin-left: 0.12em; }
  .toc-row .v.spot { color: var(--spot); }
  .quote-box { border-top: 3px solid var(--ink); padding-top: 1.4cqh; }
  .quote-box .qm { font: 800 6cqw/0.7 var(--serif); color: var(--ink); height: 3.4cqw; }
  .quote-box blockquote { margin-top: 1cqh; font: 700 1.55cqw/1.5 var(--serif); color: var(--ink); word-break: keep-all; }
  .quote-box cite { display: block; margin-top: 1.6cqh; padding-top: 1cqh; border-top: 1px solid var(--rule); font: 600 0.98cqw/1.4 var(--sans); font-style: normal; color: var(--ink-2); }

  /* ===== 03 막대 ===== */
  .s-rev .body { grid-template-columns: 8.6fr 3.4fr; }
  .figwrap { display: flex; flex-direction: column; min-height: 0; }
  .figwrap .chart { flex: 1; margin-top: 1.4cqh; }

  /* ===== 04 큰 숫자 + 진척 띠 ===== */
  .s-goal .body { grid-template-columns: 4fr 8fr; }
  .bignum { display: flex; flex-direction: column; justify-content: space-between; border-right: 1px solid var(--rule); padding-right: 2.4cqw; min-height: 0; }
  .bignum .lab { font: 700 1cqw/1.3 var(--sans); color: var(--ink-3); letter-spacing: 0.04em; }
  .bignum .n { font: 800 10.5cqw/0.9 var(--serif); letter-spacing: -0.05em; color: var(--spot); margin-top: 1.2cqh; }
  .bignum .n small { font-size: 0.3em; letter-spacing: -0.02em; margin-left: 0.2em; }
  .bignum .cap { margin-top: 1.4cqh; font: 400 1.05cqw/1.55 var(--serif); color: var(--ink-2); }
  .goal-right { display: grid; grid-template-rows: auto 1fr auto 1fr; min-height: 0; }
  .goal-right .chart { margin-top: 1cqh; }

  /* ===== 05 수주 카드 지면 (계약 한 건 = 단 하나) ===== */
  .s-deal .body { grid-template-columns: 8.8fr 3.2fr; }
  .deals { display: grid; grid-auto-rows: 1fr; min-height: 0; border-top: 3px solid var(--ink); border-bottom: 1px solid var(--ink); }
  .dcard { display: flex; flex-direction: column; padding: 1.6cqh 1.4cqw 1.4cqh; border-left: 1px solid var(--rule); min-height: 0; }
  .dcard.c0 { border-left: 0; padding-left: 0; }
  .dcard .rank { font: 700 0.98cqw/1.2 var(--sans); color: var(--ink-3); letter-spacing: 0.04em; }
  .dcard .nm { margin-top: 0.8cqh; font: 800 2cqw/1.1 var(--serif); color: var(--ink); }
  .dcard .ind { margin-top: 0.6cqh; font: 500 1cqw/1.3 var(--sans); color: var(--ink-2); }
  .dcard .sq { flex: 1; min-height: 0; position: relative; margin-top: 1.6cqh; }
  .dcard .sq i { position: absolute; left: 0; bottom: 0; background: var(--ink); }
  .dcard.top .sq i { background: var(--spot); }
  .dcard .amt { padding-top: 1.2cqh; font: 800 3.6cqw/1 var(--serif); color: var(--ink); letter-spacing: -0.03em; white-space: nowrap; }
  .dcard .amt small { font-size: 0.36em; font-weight: 500; margin-left: 0.15em; letter-spacing: 0; }
  .dcard .shr { margin-top: 0.8cqh; padding-bottom: 1.2cqh; border-bottom: 1px solid var(--rule-2); font: 600 1cqw/1.3 var(--sans); color: var(--ink-3); }
  .dcard dl { margin-top: 1cqh; display: grid; grid-template-columns: auto 1fr; column-gap: 0.8cqw; row-gap: 0.7cqh; font: 500 1cqw/1.35 var(--sans); color: var(--ink-2); }
  .dcard dt { color: var(--ink-3); font-weight: 600; white-space: nowrap; }
  .dcard.top .amt, .dcard.top .nm { color: var(--spot); }
  .deals-sum { display: flex; justify-content: space-between; align-items: baseline; padding-top: 1cqh; font: 700 1.05cqw/1.3 var(--sans); color: var(--ink); }
  .deals-sum b { font: 800 1.6cqw/1 var(--serif); }
  .deal-wrap { display: grid; grid-template-rows: 1fr auto; min-height: 0; }
  .tag { display: inline-block; padding: 0.2cqh 0.5cqw; border: 1px solid var(--ink-3); font: 600 0.95cqw/1.3 var(--sans); color: var(--ink-2); white-space: nowrap; }

  /* ===== 06 고객 사례 ===== */
  .s-story .body { grid-template-columns: 3.6fr 8.4fr; }
  .story-text .cols { font-size: 1.2cqw; } /* 투사 기준 1.1cqw 이상 */
  .story-text { display: flex; flex-direction: column; justify-content: space-between; border-right: 1px solid var(--rule); padding-right: 2.4cqw; min-height: 0; }
  .story-right { display: grid; grid-template-rows: auto 1fr auto; min-height: 0; }
  .story-right .chart { margin-top: 1.2cqh; }
  .pull { margin-top: 1.6cqh; display: grid; grid-template-columns: 1fr auto; align-items: end; column-gap: 2cqw; border-top: 3px solid var(--ink); padding-top: 1.2cqh; }
  .pull blockquote { font: 700 1.4cqw/1.45 var(--serif); color: var(--ink); }
  .pull cite { font: 600 0.98cqw/1.4 var(--sans); font-style: normal; color: var(--ink-3); text-align: right; white-space: nowrap; }

  /* ===== 07 덤벨 ===== */
  .s-otd .body { grid-template-columns: 8.6fr 3.4fr; }

  /* ===== 08 단위 막대 ===== */
  .s-people .body { grid-template-columns: 8.2fr 3.8fr; }
  .units { flex: 1; display: flex; flex-direction: column; justify-content: center; gap: 2.6cqh; min-height: 0; margin-top: 1cqh; }
  .urow { display: grid; grid-template-columns: 11cqw 1fr 6cqw; align-items: center; column-gap: 1.2cqw; }
  .urow .lab { font: 700 1.15cqw/1.3 var(--serif); color: var(--ink); }
  .urow .lab small { display: block; font: 500 0.98cqw/1.3 var(--sans); color: var(--ink-3); }
  .urow .cells { display: flex; gap: 0.45cqw; }
  .urow .cell { width: 3.6cqw; height: 3.6cqw; background: var(--ink); }
  .urow .cell.c-spot { background: var(--spot); }
  .urow .cell.c-mid { background: var(--rule); }
  .urow .cell.c-pale { background: transparent; border: 2px solid var(--rule); }
  .urow .cnt { font: 800 1.9cqw/1 var(--serif); color: var(--ink); text-align: right; white-space: nowrap; }
  .urow .cnt small { font-size: 0.55em; font-weight: 500; margin-left: 0.1em; }
  .urow .cnt.spot { color: var(--spot); }

  /* ===== 09 달력 ===== */
  .s-cal .body { grid-template-columns: 7.6fr 4.4fr; }
  .calwrap { display: flex; flex-direction: column; min-height: 0; }
  .calwrap .cal { flex: 1; }
  .cal-key { display: flex; gap: 1.8cqw; align-items: center; margin-top: 1cqh; font: 500 0.98cqw/1.3 var(--sans); color: var(--ink-2); }
  .cal-key i { display: inline-block; width: 1.4cqw; height: 1.4cqw; margin-right: 0.45cqw; vertical-align: -0.25cqw; }
  .cal-key i.k-band { background: var(--paper-2); border: 1px solid var(--rule-2); }
  .cal-key i.k-key { outline: 3px solid var(--spot); outline-offset: -3px; }
  .cal-key .k-off { font: 700 1.05cqw var(--serif); color: var(--ink-3); margin-right: 0.45cqw; }
  .cal { display: grid; grid-template-columns: repeat(7, 1fr); grid-template-rows: auto repeat(5, 1fr); /* 주 수(5~6)는 스크립트가 다시 적음 */ border-top: 3px solid var(--ink); min-height: 0; }
  .cal .dow { font: 700 0.98cqw/1 var(--sans); color: var(--ink-3); padding: 0.9cqh 0.5cqw; border-bottom: 1px solid var(--ink); }
  .cal .day { position: relative; border-bottom: 1px solid var(--rule-2); border-right: 1px solid var(--rule-2); padding: 0.6cqh 0.5cqw; min-height: 0; overflow: hidden; }
  .cal .day:nth-child(7n) { border-right: 0; }
  .cal .day .d { font: 700 1.3cqw/1 var(--serif); color: var(--ink-2); }
  .cal .day.off .d { color: var(--ink-3); }
  .cal .day.blank { background: transparent; }
  .cal .day.band { background: var(--paper-2); }
  .cal .day .ev { margin-top: 0.6cqh; font: 600 1.12cqw/1.25 var(--sans); color: var(--ink); word-break: keep-all; }
  .cal .day.key { outline: 3px solid var(--spot); outline-offset: -3px; }
  .cal .day.key .d, .cal .day.key .ev { color: var(--spot); }
  .sched { display: flex; flex-direction: column; min-height: 0; }
  .srow { display: grid; grid-template-columns: 8.4cqw 1fr; column-gap: 1cqw; padding: 1.05cqh 0; border-bottom: 1px solid var(--rule-2); align-items: baseline; }
  .srow .dt { font: 700 1.02cqw/1.35 var(--sans); color: var(--ink); }
  .srow .what { font: 700 1.1cqw/1.35 var(--serif); color: var(--ink); }
  .srow .what small { display: block; font: 500 0.95cqw/1.35 var(--sans); color: var(--ink-3); }
  .srow.key .dt, .srow.key .what { color: var(--spot); }
  .sched .clip { margin-top: auto; }

  /* ===== 10 마무리 (대표이사 서한) ===== */
  .s-close .body { grid-template-columns: 5fr 7fr; }
  .letter { border-right: 1px solid var(--rule); padding-right: 2.4cqw; display: flex; flex-direction: column; min-height: 0; }
  .letter .cols { font-size: 1.4cqw; line-height: 1.7; }
  .letter .cols p + p { margin-top: 1.4cqh; }
  .sign { margin-top: auto; padding-top: 1.2cqh; border-top: 1px solid var(--rule-2); display: flex; justify-content: space-between; align-items: baseline; }
  .sign .who { font: 800 1.5cqw/1 var(--serif); color: var(--ink); }
  .sign .who small { font: 500 0.98cqw var(--sans); color: var(--ink-3); margin-right: 0.6cqw; }
  .sign .next { font: 600 0.98cqw/1.4 var(--sans); color: var(--ink-2); text-align: right; }
  .todo { display: flex; flex-direction: column; min-height: 0; }
  .todo .clip { flex: 1; display: flex; flex-direction: column; padding: 2.6cqh 1.8cqw 1.2cqh; }
  .todo h3 { font: 800 1.6cqw/1.3 var(--serif); color: var(--ink); padding-bottom: 1cqh; border-bottom: 3px solid var(--ink); }
  .todo ol { list-style: none; flex: 1; display: flex; flex-direction: column; }
  .todo li { flex: 1; display: grid; grid-template-columns: 3.4cqw 1fr auto; align-items: center; column-gap: 1cqw; border-bottom: 1px solid var(--rule-2); }
  .todo li:last-child { border-bottom: 0; }
  .todo li .i { font: 800 2.2cqw/1 var(--serif); color: var(--ink); }
  .todo li .w { font: 700 1.25cqw/1.4 var(--serif); color: var(--ink); }
  .todo li .w small { display: block; font: 500 0.98cqw/1.4 var(--sans); color: var(--ink-3); }
  .todo li .when { font: 700 1cqw/1.3 var(--sans); color: var(--ink-2); text-align: right; white-space: nowrap; }
  .todo li.key .i, .todo li.key .when { color: var(--spot); }

  /* 인쇄: 한 장에 한 슬라이드 */
  @media print {
    body { background: var(--paper); }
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
<!-- 가위 기호 (게시용 요약 상자 전용) -->
<svg width="0" height="0" style="position:absolute" aria-hidden="true">
  <symbol id="scissor" viewBox="0 0 24 24">
    <circle cx="5.5" cy="6.5" r="3.2" fill="none" stroke="currentColor" stroke-width="1.8"/>
    <circle cx="5.5" cy="17.5" r="3.2" fill="none" stroke="currentColor" stroke-width="1.8"/>
    <path d="M8.3 8.2 L22 18.5 M8.3 15.8 L22 5.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
  </symbol>
</svg>

<div class="sl-frame">

<!-- ========== 01 표지 (1면) ========== -->
<section class="slide s-cover active" data-hd-skip>
  <div class="ear"><span>제47호 · 2026년 12월 1일 화요일 발행</span><span>THE DASOM MONTHLY</span><span>임직원 860명 배포</span></div>
  <div class="masthead">
    <div class="name">다솜신문</div>
    <div class="motto"><b>사내 신문</b>다솜물류 대표이사 월간 브리핑<br>매월 첫째 주 화요일 발행</div>
  </div>
  <div class="ruler"></div>
  <div class="dateline"><span>2026년 11월호 · 11월 결산과 12월 일정</span></div>
  <div class="cover-grid">
    <div class="cover-main">
      <div class="kicker" style="margin-top:0">대표이사 메시지 · 11월 결산</div>
      <h1 class="cover-title">2026년 11월 경영 브리핑</h1>
      <p class="cover-claim">11월 매출은 <span class="spot num">412억 원</span>으로 올해 월별 최대치를 기록함</p>
      <div class="byline">발언 <b>대표이사 한도윤</b> · 취재·정리 경영기획실 · 데이터 재무팀, 운영본부</div>
      <!-- 1면 기사는 3인칭 보도 문장(리드)으로 쓴다. 대표이사의 말은 "~라고 밝힘"으로 옮긴다 -->
      <div class="cols">
        <p class="drop">한도윤 대표이사는 11월 매출이 412억 원으로 전년 동월보다 12.6% 증가했다고 밝힘.</p>
        <p>정시 배송률은 <span data-v="otdB">97.8</span>%로 목표 97.0%를 초과함. 다만 김해센터는 96.4%로 5개 센터 가운데 유일하게 목표에 미달함.</p>
        <p>신규 수주는 4건, 연 계약액 186억 원임. 신규 입사자 24명 가운데 15명은 12월 성수기 근무조에 배치됨.</p>
        <p>한 대표는 12월 매출 420억 원이면 연간 목표 4,600억 원을 달성한다며 김해센터 정시율 회복을 우선 과제로 제시함.</p>
        <p>이번 호는 그 근거와 12월 일정을 면별로 수록함.</p>
      </div>
    </div>
    <div class="cover-side">
      <div class="side today">
        <h3>11월 핵심 지표</h3>
        <div class="tn"><span>11월 매출</span><b class="spot num">412<small>억 원</small></b></div>
        <div class="tn"><span>정시 배송률</span><b class="num"><span data-v="otdB">97.8</span><small>%</small></b></div>
        <div class="tn"><span>신규 수주(연 계약액)</span><b class="num">186<small>억 원</small></b></div>
        <div class="tn" style="border-bottom:0"><span>신규 입사</span><b class="num">24<small>명</small></b></div>
      </div>
      <div class="clip">
        <div class="clip-tag"><svg><use href="#scissor"/></svg>게시용 요약</div>
        <p>12월 목표: 매출 <span class="spot">420억 원</span>, 정시율 97.0% 유지</p>
      </div>
    </div>
  </div>
  <div class="foot"><span class="lock">AI ROASTING</span><span>다솜물류 경영기획실 발행 · 사내 한정 배포</span></div>
</section>

<!-- ========== 02 아젠다 ========== -->
<section class="slide s-index" id="s-index">
  <div class="folio"><span class="mast">다솜신문</span><span>2026년 11월호 · 대표이사 월간 브리핑</span></div>
  <div class="ruler"></div>
  <header class="hd">
    <div class="kicker" data-sec="이번 호"></div>
    <h2 class="hl" data-hd="title">아젠다</h2>
    <p class="deck" data-hd="sub">이번 호 기사 7건과 핵심 숫자(2026년 11월 30일 집계)</p>
  </header>
  <div class="body" data-hd="body">
    <div class="toc">
      <div class="toc-row top"><span class="p">01</span><span class="sec">실적</span><span class="t">11월 매출(5개월 연속 증가)</span><span class="v spot num">412<small>억 원</small></span></div>
      <div class="toc-row"><span class="p">02</span><span class="sec">연간 목표</span><span class="t">연간 목표까지 남은 금액</span><span class="v num"><span data-v="remain">420</span><small>억 원</small></span></div>
      <div class="toc-row"><span class="p">03</span><span class="sec">수주</span><span class="t">11월 신규 수주 4건의 연 계약액</span><span class="v num">186<small>억 원</small></span></div>
      <div class="toc-row"><span class="p">04</span><span class="sec">고객 사례</span><span class="t">냉장 배송 온도 이탈률(관제 도입 6주 뒤)</span><span class="v num">0.6<small>%</small></span></div>
      <div class="toc-row"><span class="p">05</span><span class="sec">현장</span><span class="t">전사 정시 배송률(목표 97.0%)</span><span class="v spot num"><span data-v="otdB">97.8</span><small>%</small></span></div>
      <div class="toc-row"><span class="p">06</span><span class="sec">인사</span><span class="t">11월 신규 입사자</span><span class="v num">24<small>명</small></span></div>
      <div class="toc-row"><span class="p">07</span><span class="sec">다음 달</span><span class="t">12월 주요 일정</span><span class="v num"><span data-v="calN">5</span><small>건</small></span></div>
    </div>
    <div class="quote-box">
      <div class="qm">“</div>
      <blockquote>실적이 좋은 달에도 목표에 미달한 곳을 먼저 점검하겠습니다. 이번 달은 정시율 96.4%인 김해센터입니다.</blockquote>
      <cite>대표이사 한도윤 · 11월 결산 메시지</cite>
      <div style="margin-top:4cqh">
        <div class="kv"><span>집계 기준일</span><b class="num" style="font-size:1.25cqw">2026년 11월 30일</b></div>
        <div class="kv"><span>발행</span><b style="font-size:1.25cqw">경영기획실</b></div>
        <div class="kv"><span>다음 호</span><b class="num" style="font-size:1.25cqw">2027년 1월 5일</b></div>
      </div>
    </div>
  </div>
  <div class="foot"><span>출처: 다솜물류 재무팀 월 마감 자료, 운영본부 배송 실적 집계(2026년 11월, 가상)</span><span class="lock">AI ROASTING</span></div>
</section>

<!-- ========== 03 실적: 세로 막대 ========== -->
<section class="slide s-rev" id="s-rev">
  <div class="folio"><span class="mast">다솜신문</span><span>2026년 11월호 · 대표이사 월간 브리핑</span></div>
  <div class="ruler"></div>
  <header class="hd">
    <div class="kicker" data-sec="실적"></div>
    <h2 class="hl" data-hd="title">11월 매출은 5개월 연속 증가해 412억 원임</h2>
    <p class="deck" data-hd="sub">월별 매출(억 원, 2026년 1~11월)</p>
  </header>
  <div class="body" data-hd="body">
    <div class="figwrap">
      <div class="fig"><span class="no"></span><span>11월 매출은 1월 352억 원보다 60억 원 많음</span><span class="unit">단위: 억 원</span></div>
      <div class="chart" id="ch-rev"><svg></svg></div>
    </div>
    <div class="side">
      <h3>11월 매출 지표</h3>
      <div class="kv"><span>전년 동월 매출</span><b class="num">366<small>억 원</small></b></div>
      <div class="kv"><span>증가액</span><b class="num">+46<small>억 원</small></b></div>
      <div class="kv"><span>증가율</span><b class="num">12.6<small>%</small></b></div>
      <div class="kv"><span>1~11월 누적</span><b class="num">4,180<small>억 원</small></b></div>
      <div class="kv"><span>1~11월 월평균</span><b class="num">380<small>억 원</small></b></div>
      <p class="note">11월은 월평균보다 <b>32억 원</b> 많음.</p>
      <p class="note">매출은 부가세 제외 기준이며 11월은 30일 잠정 집계치임. 12월 실적은 1월 5일 결산호에 수록함.</p>
    </div>
  </div>
  <div class="foot"><span>출처: 다솜물류 재무팀 월 마감 자료(2026년 1~11월, 가상), 부가세 제외 매출 기준</span><span class="lock">AI ROASTING</span></div>
</section>

<!-- ========== 04 연간 목표: 큰 숫자 + 진척 띠 ========== -->
<section class="slide s-goal" id="s-goal">
  <div class="folio"><span class="mast">다솜신문</span><span>2026년 11월호 · 대표이사 월간 브리핑</span></div>
  <div class="ruler"></div>
  <header class="hd">
    <div class="kicker" data-sec="연간 목표"></div>
    <h2 class="hl" data-hd="title">연간 목표 4,600억 원까지 남은 금액은 420억 원임</h2>
    <p class="deck" data-hd="sub">연간 목표 대비 누적 매출과 12월 필요 매출(억 원, %)</p>
  </header>
  <div class="body" data-hd="body">
    <div class="bignum">
      <div>
        <div class="lab">12월 한 달에 필요한 매출</div>
        <div class="n num">420<small>억 원</small></div>
        <p class="cap">연간 목표 4,600억 원에서 1~11월 누적 4,180억 원을 뺀 금액임. 전년 12월 매출은 <span data-v="prevDec">381</span>억 원임.</p>
        <div style="margin-top:1.6cqh">
          <div class="kv"><span>1~11월 누적 증가율</span><b class="num"><span data-v="ytdG">10.6</span><small>%</small></b></div>
          <div class="kv"><span>11월 대비 12월, 전년 실적</span><b class="num">+<span data-v="seasonPrev">4.1</span><small>%</small></b></div>
          <div class="kv"><span>11월 대비 12월, 올해 필요</span><b class="num spot">+<span data-v="seasonNeed">1.9</span><small>%</small></b></div>
        </div>
      </div>
      <div class="clip">
        <div class="clip-tag"><svg><use href="#scissor"/></svg>게시용 요약</div>
        <p>12월 필요 매출은 전년 12월보다 <span class="spot"><span data-v="decG">10.2</span>%</span> 많음</p>
      </div>
    </div>
    <div class="goal-right">
      <div class="fig"><span class="no"></span><span>연간 목표 대비 누적 매출은 90.9%임</span><span class="unit">단위: 억 원</span></div>
      <div class="chart" id="ch-goal"><svg></svg></div>
      <div class="fig" style="margin-top:2cqh"><span class="no"></span><span>12월 필요 증가율 <span data-v="decG">10.2</span>%는 11월 실적 증가율 <span data-v="novG">12.6</span>%보다 낮음</span><span class="unit">단위: 억 원</span></div>
      <div class="chart" id="ch-gap"><svg></svg></div>
    </div>
  </div>
  <div class="foot"><span>출처: 다솜물류 2026년 경영계획, 재무팀 월 마감 자료(2025년 11~12월, 2026년 11월, 가상)</span><span class="lock">AI ROASTING</span></div>
</section>

<!-- ========== 05 수주: 계약 카드 + 넓이 네모 ========== -->
<section class="slide s-deal" id="s-deal">
  <div class="folio"><span class="mast">다솜신문</span><span>2026년 11월호 · 대표이사 월간 브리핑</span></div>
  <div class="ruler"></div>
  <header class="hd">
    <div class="kicker" data-sec="수주"></div>
    <h2 class="hl" data-hd="title">11월 신규 수주는 4건, 연 계약액 합계 186억 원임</h2>
    <p class="deck" data-hd="sub">11월 신규 수주 건별 연 계약액과 구분별 집계(억 원)</p>
  </header>
  <div class="body" data-hd="body">
    <div class="deal-wrap">
      <div class="deals" id="deals"></div>
      <div class="deals-sum" id="deals-sum"></div>
    </div>
    <div class="side">
      <h3>구분별 집계</h3>
      <div class="kv"><span>기존 고객 확대 2건</span><b class="num">101<small>억 원</small></b></div>
      <div class="kv"><span>신규 고객 2건</span><b class="num">85<small>억 원</small></b></div>
      <p class="note">연 계약액은 계약 첫해 예상 매출(부가세 제외)이며, 계약 기간 총액이 아님.</p>
      <p class="note">고객사명은 계약상 비공개라 A~D로 표기함.</p>
      <p class="note">4건 모두 2027년 사업계획 매출에 반영함. 첫 출고가 가장 빠른 건은 D사(2026년 12월)임.</p>
    </div>
  </div>
  <div class="foot"><span>출처: 다솜물류 영업본부 수주 대장(2026년 11월 체결분, 가상)</span><span class="lock">AI ROASTING</span></div>
</section>

<!-- ========== 06 고객 사례: 기사 단 + 꺾은선 + 인용 ========== -->
<section class="slide s-story" id="s-story">
  <div class="folio"><span class="mast">다솜신문</span><span>2026년 11월호 · 대표이사 월간 브리핑</span></div>
  <div class="ruler"></div>
  <header class="hd">
    <div class="kicker" data-sec="고객 사례"></div>
    <h2 class="hl" data-hd="title">냉장 배송 온도 이탈률은 관제 도입 6주 만에 2.4%에서 0.6%로 하락함</h2>
    <p class="deck" data-hd="sub">주간 냉장 배송 온도 이탈률(%, 관제 도입 전후 12주)</p>
  </header>
  <div class="body" data-hd="body">
    <div class="story-text">
      <div class="cols">
        <p class="drop">새벽배송 고객사 아침담은 냉장 식품을 하루 약 2,600건 배송함. 관측 기간의 주간 배송은 약 1만 8천 건으로 일정함.</p>
        <p>관제 도입 전 6주 동안 온도 이탈률은 2.2~2.6%임.</p>
        <p>도입 후에는 이탈 1건마다 차량 위치와 온도가 함께 기록되어 당일에 원인을 확인함.</p>
        <p>관제 장치는 냉장수송팀 차량 42대 전체에 설치됨. 12월부터 다른 냉장 고객사 3곳에도 같은 방식을 적용함.</p>
      </div>
      <div class="clip">
        <div class="clip-tag"><svg><use href="#scissor"/></svg>게시용 요약</div>
        <p>12월 1일부터 냉장 출고 전 온도 기록 확인은 전 센터 필수임</p>
      </div>
    </div>
    <div class="story-right">
      <div class="fig"><span class="no"></span><span>주간 이탈률은 도입 후 3주 차에 1% 미만으로 하락함</span><span class="unit">단위: %, 배송 건수 대비</span></div>
      <div class="chart" id="ch-temp"><svg></svg></div>
      <div class="pull">
        <blockquote>“이탈이 발생하면 당일에 원인을 전달받고 있습니다.”</blockquote>
        <cite>아침담 물류팀장(가상)</cite>
      </div>
    </div>
  </div>
  <div class="foot"><span>출처: 다솜물류 냉장수송팀 온도 관제 기록, 아침담 주간 배송 실적(2026년 9~11월, 가상)</span><span class="lock">AI ROASTING</span></div>
</section>

<!-- ========== 07 현장: 덤벨 ========== -->
<section class="slide s-otd" id="s-otd">
  <div class="folio"><span class="mast">다솜신문</span><span>2026년 11월호 · 대표이사 월간 브리핑</span></div>
  <div class="ruler"></div>
  <header class="hd">
    <div class="kicker" data-sec="현장"></div>
    <h2 class="hl" data-hd="title">정시 배송률은 <span data-v="otdB">97.8</span>%로 목표를 초과했으나 김해센터는 미달함</h2>
    <p class="deck" data-hd="sub">센터별 정시 배송률(%, 2026년 10월 대비 11월)</p>
  </header>
  <div class="body" data-hd="body">
    <div class="figwrap">
      <div class="fig"><span class="no"></span><span>10월 대비 11월 정시 배송률은 5개 센터 모두 상승함</span><span class="unit">단위: %</span></div>
      <div class="chart" id="ch-otd"><svg></svg></div>
    </div>
    <div class="side">
      <h3>김해센터 현황</h3>
      <div class="kv"><span>11월 정시율</span><b class="num spot">96.4<small>%</small></b></div>
      <div class="kv"><span>목표까지</span><b class="num">0.6<small>%p</small></b></div>
      <p class="note"><b>12월 8일</b> 2교대 근무로 전환함(<span data-ref="s-cal"></span>).</p>
      <p class="note"><b>신규 입사 9명</b>을 12월 근무조에 배치함(<span data-ref="s-people"></span>).</p>
      <p class="note">전사 값은 센터별 출고 건수 가중 평균임. 11월 출고는 <span data-v="shipB">57.0</span>만 건임.</p>
    </div>
  </div>
  <div class="foot"><span>출처: 다솜물류 운영본부 센터별 배송 실적 집계(2026년 10~11월, 가상), 전사 값은 센터별 출고 건수 가중 평균</span><span class="lock">AI ROASTING</span></div>
</section>

<!-- ========== 08 사람: 단위 막대 ========== -->
<section class="slide s-people" id="s-people">
  <div class="folio"><span class="mast">다솜신문</span><span>2026년 11월호 · 대표이사 월간 브리핑</span></div>
  <div class="ruler"></div>
  <header class="hd">
    <div class="kicker" data-sec="인사"></div>
    <h2 class="hl" data-hd="title">11월 신규 입사자 24명 중 15명이 물류센터에 배치됨</h2>
    <p class="deck" data-hd="sub">11월 신규 입사자의 부서별 배치(명)</p>
  </header>
  <div class="body" data-hd="body">
    <div class="figwrap">
      <div class="fig"><span class="no"></span><span>신규 입사자 <span data-v="hireShare">62.5</span>%가 물류센터에 배치됨</span><span class="unit">한 칸 = 1명</span></div>
      <div class="units" id="units"></div>
    </div>
    <div class="side">
      <h3>인사 동정</h3>
      <p class="note"><b>김해센터장 보임</b> 정은호 (전 평택센터 운영팀장)</p>
      <p class="note"><b>IT플랫폼팀장 보임</b> 오세린 (외부 영입)</p>
      <p class="note"><b>장기근속 10년 시상</b> 7명, 12월 4일 본사 강당</p>
      <p class="note"><b>입문 교육</b> 신규 입사자 24명, 12월 2~3일 이천센터 교육장</p>
      <p class="note"><b>성수기 근무조</b> 센터 배치 15명(김해 9명, 이천 6명) 전원 12월 투입</p>
      <div class="kv"><span>11월 말 임직원 수</span><b class="num">860<small>명</small></b></div>
    </div>
  </div>
  <div class="foot"><span>출처: 다솜물류 인사팀 입사·발령 기록(2026년 11월, 가상), 인물은 모두 가상</span><span class="lock">AI ROASTING</span></div>
</section>

<!-- ========== 09 다음 달: 달력 ========== -->
<section class="slide s-cal" id="s-cal">
  <div class="folio"><span class="mast">다솜신문</span><span>2026년 11월호 · 대표이사 월간 브리핑</span></div>
  <div class="ruler"></div>
  <header class="hd">
    <div class="kicker" data-sec="다음 달"></div>
    <h2 class="hl" data-hd="title">12월 성수기 대응은 8일 김해센터 2교대 전환부터 시작함</h2>
    <p class="deck" data-hd="sub">12월 주요 일정(2026년 12월)</p>
  </header>
  <div class="body" data-hd="body">
    <div class="calwrap"><div class="cal" id="cal"></div><div class="cal-key" id="cal-key"></div></div>
    <div class="sched" id="sched"></div>
  </div>
  <div class="foot"><span>출처: 다솜물류 운영본부 12월 운영 계획, 인사팀 연간 일정(2026년 11월 확정, 가상)</span><span class="lock">AI ROASTING</span></div>
</section>

<!-- ========== 10 마무리: 대표이사 서한 + 게시용 요약 ========== -->
<section class="slide s-close" id="s-close">
  <div class="folio"><span class="mast">다솜신문</span><span>2026년 11월호 · 대표이사 월간 브리핑</span></div>
  <div class="ruler"></div>
  <header class="hd">
    <div class="kicker" data-sec="대표이사 메시지"></div>
    <h2 class="hl" data-hd="title">12월 목표는 매출 420억 원과 정시율 97.0% 유지임</h2>
    <p class="deck" data-hd="sub">12월 목표와 실행 과제(담당, 기한)</p>
  </header>
  <div class="body" data-hd="body">
    <div class="letter">
      <div class="cols">
        <p class="drop">한도윤 대표이사는 11월 매출 412억 원과 정시율 <span data-v="otdB">97.8</span>%를 현장과 영업의 공동 성과로 평가함.</p>
        <p>12월 과제로는 김해센터 정시율 회복과 냉장 품질 유지를 제시함. 김해에는 신규 입사자 9명을 배치하고, 8일부터 2교대로 운영함.</p>
        <p>전년 대비 증가율 <span data-v="novG">12.6</span>%를 12월에도 유지하면 매출은 <span data-v="decAtNovG">429</span>억 원임. 12월 매출이 420억 원이면 연간 목표 4,600억 원을 달성함. 결과는 1월 5일 결산호에 수록함.</p>
      </div>
      <div class="sign"><span class="who"><small>대표이사</small>한도윤</span><span class="next">다음 호: 2027년 1월 5일(화) 발행<br>2026년 연간 결산호</span></div>
    </div>
    <div class="todo">
      <div class="clip">
        <div class="clip-tag"><svg><use href="#scissor"/></svg>게시용 요약</div>
        <h3>12월 실행 과제</h3>
        <ol>
          <li class="key"><span class="i">1</span><span class="w">김해센터 2교대 전환 지원<small>운영본부, 김해센터</small></span><span class="when">12월 8일부터</span></li>
          <li><span class="i">2</span><span class="w">냉장 출고 전 온도 기록 100% 확인<small>전 센터 출고 담당</small></span><span class="when">12월 1일부터</span></li>
          <li><span class="i">3</span><span class="w">22~31일 연차는 센터장과 사전 협의<small>센터 근무자 전원</small></span><span class="when">12월 15일까지</span></li>
          <li><span class="i">4</span><span class="w">연간 매출 마감과 결산 공유<small>재무팀, 경영기획실</small></span><span class="when">12월 31일 마감</span></li>
        </ol>
      </div>
    </div>
  </div>
  <div class="foot"><span>출처: 다솜물류 2026년 경영계획, 재무팀 월 마감 자료(2025년 11~12월, 가상), 12월 운영 계획(가상)</span><span class="lock">AI ROASTING</span></div>
</section>

</div>

<script>
/* =====================================================================
   DATA: 모든 차트와 카드의 숫자는 여기서만 고친다. 숫자 정합 규칙은 prompt.md §4.6 참고.
   - rev: 2026년 1~11월 월 매출(억 원). 합계 4,180 = 4면 누적. 11월 412 = 3면 결론.
          지원 6~14개. 막대 간격 = 그림 폭 / n, 축 최대 = 최대값 × 1.1을 50 단위로 올림.
   - goal: 연간 목표 4,600억 원. 남은 금액 = goal - sum(rev) = 420. 진척 띠 구간 6~12개.
   - prev: 전년(2025년) 11월, 12월 매출(억 원). 11월 증가율 = 412 / 366 − 1 = 12.6%,
           12월 필요 증가율 = 420 / 381 − 1 = 10.2%, 11월 증가율 유지 시 12월 = 381 × 412 / 366 = 429.
           그림 3 막대 4개, 축 최대 = 네 값 중 최대값 × 1.1을 50 단위로 올림.
   - deals: 11월 신규 수주(연 계약액, 억 원). 합계 186. 카드 3~6건(4건 이하는 한 줄, 5~6건은 3열 두 줄).
   - temp: 아침담 주간 냉장 온도 이탈률(%). 7주 차부터 관제 도입(introAfter = 6).
           지원 8~16개 시점. x 간격 = 그림 폭 / n, 축 최대 = 최대값을 1% 단위로 올림.
   - otd: 센터별 정시 배송률(%) a=10월, b=11월, sa/sb = 그 달 출고(천 건). target 97.0.
          전사 값 = Σ(정시율 × 출고) / Σ출고 (출고 가중 평균, 스크립트가 계산). 지원 3~7개 센터.
          축 범위 = [모든 값과 목표의 최소값 내림, 최대값 올림] (1%p 단위).
   - hires: 11월 신규 입사자 배치(명). 합계 24. 행 2~5개, 한 행 최대 12칸.
   - cal: 일정 달력. 요일 시작과 날짜 수는 year, month에서 계산(Date). 일요일과 holidays는 쉬는 날.
          주 수(5~6줄)도 계산함. events 칸 글자는 12자 이내, list는 4~6행(7행 이상이면 앞 6행만 싣고
          "외 N건은 달력 칸에만 표시" 한 줄을 붙임. 칸이 넘치는 날이 생기면 장을 나눔).
   - prev.ytd: 전년 1~11월 누적. 누적 증가율 = sum(rev) / ytd − 1. 계절성 = 전년 dec / nov − 1과 올해 필요 remain / 11월 − 1.
   ===================================================================== */
var DATA = {
  rev: { labels: ['1월','2월','3월','4월','5월','6월','7월','8월','9월','10월','11월'],
         values: [352, 338, 371, 368, 379, 374, 381, 394, 403, 408, 412] },
  goal: 4600,
  prev: { nov: 366, dec: 381, ytd: 3780 },   // 전년 11월, 12월, 1~11월 누적(억 원)
  deals: [
    { name: 'A사', ind: '식품 유통', kind: '기존 확대', svc: '냉장 보관, 새벽 배송', term: '3년', amt: 82, start: '2027년 1월' },
    { name: 'B사', ind: '화장품 이커머스', kind: '신규', svc: '풀필먼트', term: '2년', amt: 51, start: '2027년 2월' },
    { name: 'C사', ind: '가전 부품', kind: '신규', svc: '부품 창고 운영', term: '2년', amt: 34, start: '2027년 1월' },
    { name: 'D사', ind: '의약품 도매', kind: '기존 확대', svc: '정온 배송', term: '1년', amt: 19, start: '2026년 12월' }
  ],
  temp: { values: [2.4, 2.6, 2.3, 2.5, 2.2, 2.4, 1.6, 1.1, 0.9, 0.7, 0.6, 0.6], introAfter: 6 },
  otd: { target: 97.0,
         rows: [ { n: '대전센터', a: 96.9, b: 98.6, sa: 80,  sb: 80 },
                 { n: '평택센터', a: 96.8, b: 98.1, sa: 140, sb: 150 },
                 { n: '칠곡센터', a: 97.0, b: 98.0, sa: 110, sb: 110 },
                 { n: '이천센터', a: 95.2, b: 97.9, sa: 120, sb: 130 },
                 { n: '김해센터', a: 94.6, b: 96.4, sa: 100, sb: 100, key: true } ] },
  hires: [ { n: '김해센터', sub: '물류센터', v: 9, c: 'c-spot' },
           { n: '이천센터', sub: '물류센터', v: 6, c: 'c-spot' },
           { n: 'IT플랫폼팀', sub: '본사', v: 5, c: '' },
           { n: '영업본부', sub: '본사', v: 4, c: '' } ],
  cal: { year: 2026, month: 12, holidays: [25],
         band: [22, 31], bandLabel: '연말 특별 운영',   // 회색 면 = 이 기간(요일과 무관). 범례는 스크립트가 씀
         events: { 4: '장기근속 시상', 8: '김해 2교대 전환', 15: '냉장 차량 6대 추가', 22: '연말 특별 운영 시작', 25: '성탄절(특별 운영)', 31: '연간 매출 마감' },
         key: 8,
         list: [ { d: 4,  w: '장기근속 10년 시상', o: '인사팀, 본사 강당' },
                 { d: 8,  w: '김해센터 2교대 전환', o: '운영본부, 신규 9명 투입', key: true },
                 { d: 15, w: '냉장 차량 6대 추가 투입', o: '냉장수송팀' },
                 { d: 22, to: 31, w: '연말 특별 운영', o: '전 센터, 주말 포함' },
                 { d: 31, w: '연간 매출 마감', o: '재무팀' } ] }
};
</script>

<script>
(function () {
  var NS = 'http://www.w3.org/2000/svg';
  var frame = document.querySelector('.sl-frame');
  var slides = Array.prototype.slice.call(document.querySelectorAll('.slide'));
  var cur = 0;
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function fmt(n) { return n.toLocaleString('ko-KR'); }

  /* 킥커, 면 참조, 그림 번호: 모두 슬라이드 순서와 DOM 순서에서 계산 (손으로 적지 않음)
     슬라이드 안에는 쪽 번호(면 번호)를 두지 않는다. 쪽수는 조작 바에만 보인다.
     - .kicker[data-sec] → "섹션명"
     - [data-ref="id"]  → id 슬라이드의 "N면"
     - .fig .no         → 덱 전체 DOM 순서로 "그림 N" */
  function pageOf(id) { var el = document.getElementById(id); return el ? (slides.indexOf(el) + 1) + '면' : '?면'; }
  slides.forEach(function (s, i) {
    var k = s.querySelector('.kicker[data-sec]');
    if (k) k.textContent = k.getAttribute('data-sec');
  });
  Array.prototype.forEach.call(document.querySelectorAll('[data-ref]'), function (el) { el.textContent = pageOf(el.getAttribute('data-ref')); });
  Array.prototype.forEach.call(document.querySelectorAll('.fig .no'), function (el, i) { el.textContent = '그림 ' + (i + 1); });

  /* 파생 값: 전사 정시율(출고 가중), 일정 건수, 센터 배치 비율. 본문의 [data-v] 자리에 채움 */
  function wavg(rows, v, w) {
    var sw = rows.reduce(function (a, r) { return a + r[w]; }, 0);
    return rows.reduce(function (a, r) { return a + r[v] * r[w]; }, 0) / sw;
  }
  var O = DATA.otd, hTot = DATA.hires.reduce(function (a, c) { return a + c.v; }, 0);
  var hCenter = DATA.hires.filter(function (h) { return h.c === 'c-spot'; }).reduce(function (a, c) { return a + c.v; }, 0);
  var V = {
    otdA: wavg(O.rows, 'a', 'sa').toFixed(1),
    otdB: wavg(O.rows, 'b', 'sb').toFixed(1),
    shipB: (O.rows.reduce(function (a, r) { return a + r.sb; }, 0) / 10).toFixed(0),
    calN: String(DATA.cal.list.length),
    hireShare: (hCenter / hTot * 100).toFixed(1)
  };
  /* 12월 비교 값: 전년 같은 달 대비 증가율과 남은 금액 */
  var revSum = DATA.rev.values.reduce(function (a, c) { return a + c; }, 0), novNow = DATA.rev.values[DATA.rev.values.length - 1];
  V.remain = String(DATA.goal - revSum);
  V.prevDec = String(DATA.prev.dec);
  V.novG = ((novNow / DATA.prev.nov - 1) * 100).toFixed(1);
  V.decG = (((DATA.goal - revSum) / DATA.prev.dec - 1) * 100).toFixed(1);
  V.decAtNovG = String(Math.round(DATA.prev.dec * novNow / DATA.prev.nov));
  V.ytdG = ((revSum / DATA.prev.ytd - 1) * 100).toFixed(1);
  V.seasonPrev = ((DATA.prev.dec / DATA.prev.nov - 1) * 100).toFixed(1);
  V.seasonNeed = (((DATA.goal - revSum) / novNow - 1) * 100).toFixed(1);
  Array.prototype.forEach.call(document.querySelectorAll('[data-v]'), function (el) { var k = el.getAttribute('data-v'); if (V[k] != null) el.textContent = V[k]; });

  /* SVG 좌표계: 1단위 = 1600px 무대에서 1px. 컨테이너 크기를 읽어 viewBox를 맞춘다. */
  function box(id) {
    var el = document.getElementById(id);
    var k = 1600 / (frame.clientWidth || 1600);
    var W = Math.max(200, el.clientWidth * k), H = Math.max(120, el.clientHeight * k);
    var svg = el.querySelector('svg');
    svg.setAttribute('viewBox', '0 0 ' + W.toFixed(1) + ' ' + H.toFixed(1));
    svg.innerHTML = '';
    return { svg: svg, W: W, H: H };
  }
  function add(svg, tag, attrs, text) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (text != null) e.textContent = text;
    svg.appendChild(e);
    return e;
  }
  var C = { ink: '#17191C', ink2: '#3A3C40', ink3: '#5B5D62', rule: '#8E8C85', rule2: '#C8C4B8', spot: '#1C46B8', spot2: '#C9D3EE', paper: '#F1EEE6' };
  var SANS = "'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif", SERIF = SANS;

  /* 그림 1: 월별 매출 세로 막대. band = pw / n, y = top + ph × (1 − v / vmax), 막대 폭 = band × 0.6 */
  function drawRev() {
    var b = box('ch-rev'), d = DATA.rev, n = d.values.length;
    var vmax = Math.ceil(Math.max.apply(null, d.values) * 1.1 / 50) * 50; /* 축 최대: 최대값 × 1.1을 50 단위로 올림 */
    var top = 34, bot = 40, l = 6, r = 6, pw = b.W - l - r, ph = b.H - top - bot, band = pw / n;
    d.values.forEach(function (v, i) {
      var last = i === n - 1;
      var bw = band * 0.6, x = l + i * band + (band - bw) / 2, y = top + ph * (1 - v / vmax);
      add(b.svg, 'rect', { x: x, y: y, width: bw, height: top + ph - y, fill: last ? C.spot : C.ink });
      add(b.svg, 'text', { x: x + bw / 2, y: y - 10, 'text-anchor': 'middle', 'font-family': SERIF, 'font-weight': last ? 800 : 700, 'font-size': last ? 22 : 17, fill: last ? C.spot : C.ink2 }, fmt(v));
      add(b.svg, 'text', { x: x + bw / 2, y: top + ph + 26, 'text-anchor': 'middle', 'font-family': SANS, 'font-weight': last ? 700 : 500, 'font-size': 16, fill: last ? C.spot : C.ink3 }, d.labels[i]);
    });
    add(b.svg, 'line', { x1: 0, x2: b.W, y1: top + ph, y2: top + ph, stroke: C.ink, 'stroke-width': 2 });
  }

  /* 그림 2: 연간 목표 진척 띠. x = l + pw × (누적 / goal). 남은 구간은 별색 빗금 */
  function drawGoal() {
    var b = box('ch-goal'), d = DATA.rev.values, goal = DATA.goal;
    var l = 2, r = 2, pw = b.W - l - r, ty = b.H * 0.42, th = Math.min(56, b.H * 0.3);
    var defs = add(b.svg, 'defs', {});
    defs.innerHTML = '<pattern id="hatch" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="9" height="9" fill="' + C.spot2 + '"/><line x1="0" y1="0" x2="0" y2="9" stroke="' + C.spot + '" stroke-width="3"/></pattern>';
    var acc = 0;
    d.forEach(function (v, i) {
      var x = l + pw * acc / goal, w = pw * v / goal;
      add(b.svg, 'rect', { x: x, y: ty, width: w, height: th, fill: i % 2 ? '#2C2F33' : C.ink, stroke: C.paper, 'stroke-width': 1.5 });
      acc += v;
    });
    var xs = l + pw * acc / goal, rem = goal - acc;
    add(b.svg, 'rect', { x: xs, y: ty, width: l + pw - xs, height: th, fill: 'url(#hatch)', stroke: C.spot, 'stroke-width': 2 });
    /* 위 라벨: 누적과 남은 금액 */
    add(b.svg, 'line', { x1: l, x2: xs - 4, y1: ty - 14, y2: ty - 14, stroke: C.ink, 'stroke-width': 1 });
    add(b.svg, 'text', { x: l, y: ty - 24, 'font-family': SANS, 'font-weight': 700, 'font-size': 17, fill: C.ink }, '1~11월 누적 ' + fmt(acc) + '억 원 (' + (acc / goal * 100).toFixed(1) + '%)');
    add(b.svg, 'text', { x: l + pw, y: ty - 24, 'text-anchor': 'end', 'font-family': SANS, 'font-weight': 700, 'font-size': 17, fill: C.spot }, '12월 필요 ' + rem + '억 원');
    /* 아래 눈금: 0, 1,000 ... goal */
    [0, 1000, 2000, 3000, 4000, goal].forEach(function (t) {
      var x = l + pw * t / goal, anchor = t === 0 ? 'start' : (t === goal ? 'end' : 'middle');
      add(b.svg, 'line', { x1: x, x2: x, y1: ty + th, y2: ty + th + 8, stroke: C.ink3, 'stroke-width': 1 });
      add(b.svg, 'text', { x: x, y: ty + th + 28, 'text-anchor': anchor, 'font-family': SANS, 'font-size': 16, fill: t === goal ? C.ink : C.ink3, 'font-weight': t === goal ? 700 : 400 }, t === goal ? '목표 ' + fmt(t) : fmt(t));
    });
  }

  /* 그림 3: 전년 같은 달과 비교한 11월 실적, 12월 필요 매출 (가로 막대 4개).
     w = pw × v / vmax, vmax = 네 값 중 최대값 × 1.1을 50 단위로 올림. 행 높이 = H / n */
  function drawGap() {
    var b = box('ch-gap'), P = DATA.prev, nov = DATA.rev.values[DATA.rev.values.length - 1], need = +V.remain;
    var rows = [ { t: '25년 11월', v: P.nov, c: C.rule },
                 { t: '26년 11월 실적', v: nov, c: C.ink, g: V.novG },
                 { t: '25년 12월', v: P.dec, c: C.rule },
                 { t: '26년 12월 필요', v: need, c: C.spot, g: V.decG } ];
    var n = rows.length, lab = 170, pw = b.W - lab - 210;
    var vmax = Math.ceil(Math.max.apply(null, rows.map(function (r) { return r.v; })) * 1.1 / 50) * 50;
    var rh = b.H / n, bh = Math.min(30, rh * 0.62);
    rows.forEach(function (rw, i) {
      var y = rh * i + (rh - bh) / 2 + (i >= 2 ? 3 : -3), w = pw * rw.v / vmax, last = i === n - 1;
      add(b.svg, 'text', { x: 0, y: y + bh / 2 + 6, 'font-family': SANS, 'font-weight': rw.g ? 700 : 500, 'font-size': 16, fill: last ? C.spot : (rw.g ? C.ink : C.ink3) }, rw.t);
      add(b.svg, 'rect', { x: lab, y: y, width: w, height: bh, fill: rw.c });
      add(b.svg, 'text', { x: lab + w + 10, y: y + bh / 2 + 7, 'font-family': SERIF, 'font-weight': rw.g ? 800 : 700, 'font-size': rw.g ? 20 : 17, fill: last ? C.spot : (rw.g ? C.ink : C.ink3) }, rw.v + '억 원' + (rw.g ? '  (+' + rw.g + '%)' : ''));
    });
    add(b.svg, 'line', { x1: lab, x2: b.W, y1: b.H / 2, y2: b.H / 2, stroke: C.rule2, 'stroke-width': 1 });
    add(b.svg, 'line', { x1: lab, x2: lab, y1: 0, y2: b.H, stroke: C.ink, 'stroke-width': 2 });
  }

  /* 수주 카드: 계약 한 건 = 단 하나. 열 수 = n ≤ 4이면 n, 5~6이면 3. 최대 건만 별색 */
  function drawDeals() {
    var el = document.getElementById('deals'), sum = document.getElementById('deals-sum'), D = DATA.deals;
    var tot = D.reduce(function (a, c) { return a + c.amt; }, 0), mx = Math.max.apply(null, D.map(function (x) { return x.amt; }));
    var cols = D.length <= 4 ? D.length : 3;
    el.style.gridTemplateColumns = 'repeat(' + cols + ', 1fr)';
    var sorted = D.slice().sort(function (p, q) { return q.amt - p.amt; });
    el.innerHTML = sorted.map(function (d, i) {
      return '<div class="dcard c' + (i % cols) + (d.amt === mx ? ' top' : '') + '"><span class="rank">' + (i + 1) + '위 · ' + d.kind + '</span>' +
        '<span class="nm">' + d.name + '</span><span class="ind">' + d.ind + '</span>' +
        '<div class="sq" data-amt="' + d.amt + '"><i></i></div><span class="amt num">' + d.amt + '<small>억 원</small></span><span class="shr num">합계의 ' + (d.amt / tot * 100).toFixed(1) + '%</span>' +
        '<dl><dt>서비스</dt><dd>' + d.svc + '</dd><dt>기간</dt><dd>' + d.term + '</dd><dt>첫 출고</dt><dd>' + d.start + '</dd></dl></div>';
    }).join('');
    sum.innerHTML = '<span>합계 ' + D.length + '건, 연 계약액 기준. 네모 넓이는 금액에 비례</span><b class="num">' + tot + '억 원</b>';
  }
  /* 넓이 네모: 한 변 = S × √(amt / max), S = 모든 칸에서 가장 작은 (폭, 높이). 넓이가 금액에 비례 */
  function sizeSquares() {
    var q = Array.prototype.slice.call(document.querySelectorAll('#deals .sq'));
    var S = Math.min.apply(null, q.map(function (e) { return Math.min(e.clientWidth, e.clientHeight); }));
    var mx = Math.max.apply(null, DATA.deals.map(function (x) { return x.amt; }));
    q.forEach(function (e) { var side = S * Math.sqrt(+e.getAttribute('data-amt') / mx); var i = e.firstChild; i.style.width = side + 'px'; i.style.height = side + 'px'; });
  }

  /* 그림 4: 주간 온도 이탈률 꺾은선. x = l + pw × (i + 0.5) / n, y = top + ph × (1 − v / vmax) */
  function drawTemp() {
    var b = box('ch-temp'), d = DATA.temp, n = d.values.length;
    var vmax = Math.ceil(Math.max.apply(null, d.values)); /* 축 최대: 최대값을 1% 단위로 올림 */
    var top = 40, bot = 40, l = 44, r = 20, pw = b.W - l - r, ph = b.H - top - bot;
    function X(i) { return l + pw * (i + 0.5) / n; }
    function Y(v) { return top + ph * (1 - v / vmax); }
    var xi = l + pw * d.introAfter / n;
    add(b.svg, 'rect', { x: xi, y: top, width: l + pw - xi, height: ph, fill: C.spot2, opacity: 0.45 });
    for (var t = 0; t <= vmax; t++) {
      add(b.svg, 'line', { x1: l, x2: l + pw, y1: Y(t), y2: Y(t), stroke: t ? C.rule2 : C.ink, 'stroke-width': t ? 1 : 2 });
      add(b.svg, 'text', { x: l - 10, y: Y(t) + 6, 'text-anchor': 'end', 'font-family': SANS, 'font-size': 16, fill: C.ink3 }, t + '%');
    }
    add(b.svg, 'line', { x1: xi, x2: xi, y1: top - 14, y2: top + ph, stroke: C.ink, 'stroke-width': 1.5, 'stroke-dasharray': '5 4' });
    add(b.svg, 'text', { x: xi + 8, y: top - 18, 'font-family': SANS, 'font-weight': 700, 'font-size': 16, fill: C.ink }, '관제 도입');
    var pre = '', post = '';
    d.values.forEach(function (v, i) {
      var p = X(i).toFixed(1) + ',' + Y(v).toFixed(1) + ' ';
      if (i < d.introAfter) pre += p; else post += p;
      if (i === d.introAfter - 1) post += p;
      add(b.svg, 'text', { x: X(i), y: top + ph + 26, 'text-anchor': 'middle', 'font-family': SANS, 'font-size': 16, fill: C.ink3 }, (i + 1) + '주');
    });
    add(b.svg, 'polyline', { points: pre, fill: 'none', stroke: C.ink, 'stroke-width': 2.5 });
    add(b.svg, 'polyline', { points: post, fill: 'none', stroke: C.spot, 'stroke-width': 3.5 });
    d.values.forEach(function (v, i) {
      add(b.svg, 'circle', { cx: X(i), cy: Y(v), r: 5, fill: i < d.introAfter ? C.ink : C.spot, stroke: C.paper, 'stroke-width': 1.5 });
    });
    var a = d.introAfter - 1, z = n - 1;
    add(b.svg, 'text', { x: X(a), y: Y(d.values[a]) - 16, 'text-anchor': 'middle', 'font-family': SERIF, 'font-weight': 800, 'font-size': 20, fill: C.ink }, d.values[a].toFixed(1) + '%');
    add(b.svg, 'text', { x: X(z), y: Y(d.values[z]) - 16, 'text-anchor': 'middle', 'font-family': SERIF, 'font-weight': 800, 'font-size': 24, fill: C.spot }, d.values[z].toFixed(1) + '%');
  }

  /* 그림 5: 센터별 정시율 덤벨. x = l + pw × (v − min) / (max − min) */
  function drawOtd() {
    var d = DATA.otd;
    /* 전사 행은 출고 가중 평균으로 계산해 맨 위에 붙임 */
    var rows = [{ n: '전사', a: +V.otdA, b: +V.otdB, total: true }].concat(d.rows);
    var all = [d.target]; rows.forEach(function (r) { all.push(r.a, r.b); });
    var vmin = Math.floor(Math.min.apply(null, all)), vmx = Math.ceil(Math.max.apply(null, all));
    var b = box('ch-otd'), n = rows.length;
    var l = 140, r = 70, top = 46, bot = 44, pw = b.W - l - r, ph = b.H - top - bot, rh = ph / n;
    function X(v) { return l + pw * (v - vmin) / (vmx - vmin); }
    for (var t = vmin; t <= vmx; t++) {
      add(b.svg, 'line', { x1: X(t), x2: X(t), y1: top, y2: top + ph, stroke: C.rule2, 'stroke-width': 1 });
      add(b.svg, 'text', { x: X(t), y: top + ph + 28, 'text-anchor': 'middle', 'font-family': SANS, 'font-size': 16, fill: C.ink3 }, t.toFixed(1));
    }
    var xt = X(d.target);
    add(b.svg, 'line', { x1: xt, x2: xt, y1: top - 12, y2: top + ph, stroke: C.ink, 'stroke-width': 2, 'stroke-dasharray': '6 4' });
    add(b.svg, 'text', { x: xt, y: top - 20, 'text-anchor': 'middle', 'font-family': SANS, 'font-weight': 700, 'font-size': 16, fill: C.ink }, '목표 ' + d.target.toFixed(1) + '%');
    /* 범례 */
    add(b.svg, 'circle', { cx: l - 120, cy: top - 26, r: 6, fill: C.paper, stroke: C.ink3, 'stroke-width': 2 });
    add(b.svg, 'text', { x: l - 108, y: top - 20, 'font-family': SANS, 'font-size': 16, fill: C.ink3 }, '10월');
    add(b.svg, 'circle', { cx: l - 50, cy: top - 26, r: 6, fill: C.ink });
    add(b.svg, 'text', { x: l - 38, y: top - 20, 'font-family': SANS, 'font-size': 16, fill: C.ink3 }, '11월');
    rows.forEach(function (rw, i) {
      var y = top + rh * (i + 0.5), col = rw.key ? C.spot : C.ink;
      if (rw.total) add(b.svg, 'line', { x1: 0, x2: l + pw + r, y1: top + rh, y2: top + rh, stroke: C.rule, 'stroke-width': 1 });
      add(b.svg, 'text', { x: 0, y: y + 6, 'font-family': SERIF, 'font-weight': rw.total || rw.key ? 800 : 700, 'font-size': 18, fill: rw.key ? C.spot : C.ink }, rw.n);
      add(b.svg, 'line', { x1: X(rw.a), x2: X(rw.b), y1: y, y2: y, stroke: rw.key ? C.spot : C.rule, 'stroke-width': 4 });
      add(b.svg, 'circle', { cx: X(rw.a), cy: y, r: 7, fill: C.paper, stroke: C.ink3, 'stroke-width': 2 });
      add(b.svg, 'circle', { cx: X(rw.b), cy: y, r: 8, fill: col });
      add(b.svg, 'text', { x: X(rw.a) - 14, y: y + 6, 'text-anchor': 'end', 'font-family': SANS, 'font-size': 16, fill: C.ink3 }, rw.a.toFixed(1));
      add(b.svg, 'text', { x: X(rw.b) + 14, y: y + 7, 'font-family': SERIF, 'font-weight': 800, 'font-size': rw.key ? 22 : 18, fill: col }, rw.b.toFixed(1));
    });
  }

  /* 그림 6: 신규 입사자 단위 막대 (한 칸 = 1명) */
  function drawUnits() {
    var el = document.getElementById('units'), tot = DATA.hires.reduce(function (a, c) { return a + c.v; }, 0);
    var html = DATA.hires.map(function (h) {
      var cells = ''; for (var i = 0; i < h.v; i++) cells += '<i class="cell ' + h.c + '"></i>';
      return '<div class="urow"><span class="lab">' + h.n + '<small>' + h.sub + '</small></span><span class="cells">' + cells + '</span><span class="cnt num' + (h.c === 'c-spot' ? ' spot' : '') + '">' + h.v + '<small>명</small></span></div>';
    }).join('');
    var center = hCenter;
    html += '<div class="urow" style="border-top:1px solid #17191C;padding-top:1.4cqh"><span class="lab">합계</span><span class="lab" style="font-weight:500;color:#3A3C40">물류센터 ' + center + '명, 본사 ' + (tot - center) + '명</span><span class="cnt num">' + tot + '<small>명</small></span></div>';
    el.innerHTML = html;
  }

  /* 달력: 첫 칸 요일 = new Date(year, month − 1, 1).getDay(), 날짜 수 = new Date(year, month, 0).getDate().
     칸 위치 = firstDow + 날짜 − 1, 주 수 = ceil((firstDow + days) / 7). 일요일과 holidays는 쉬는 날로 흐리게 */
  function drawCal() {
    var c = DATA.cal, el = document.getElementById('cal'), h = '', W = ['일','월','화','수','목','금','토'];
    var firstDow = new Date(c.year, c.month - 1, 1).getDay(), days = new Date(c.year, c.month, 0).getDate();
    W.forEach(function (w) { h += '<div class="dow">' + w + '</div>'; });
    var weeks = Math.ceil((firstDow + days) / 7), cells = weeks * 7;
    el.style.gridTemplateRows = 'auto repeat(' + weeks + ', 1fr)';
    for (var k = 0; k < cells; k++) {
      var day = k - firstDow + 1;
      if (day < 1 || day > days) { h += '<div class="day blank"></div>'; continue; }
      var cls = 'day';
      if (k % 7 === 0 || c.holidays.indexOf(day) >= 0) cls += ' off';
      if (day >= c.band[0] && day <= c.band[1]) cls += ' band';
      if (day === c.key) cls += ' key';
      h += '<div class="' + cls + '"><div class="d">' + day + '</div>' + (c.events[day] ? '<div class="ev">' + c.events[day] + '</div>' : '') + '</div>';
    }
    el.innerHTML = h;
    document.getElementById('cal-key').innerHTML =
      '<span><i class="k-band"></i>' + c.bandLabel + ' ' + c.band[0] + '~' + c.band[1] + '일</span>' +
      '<span><i class="k-key"></i>핵심 일정</span>' +
      '<span><b class="k-off">' + (c.holidays[0] || 7) + '</b>흐린 숫자: 일요일, 공휴일</span>';
    function dt(r) {
      if (r.to) return c.month + '월 ' + r.d + '~' + r.to + '일';
      return c.month + '월 ' + r.d + '일(' + W[new Date(c.year, c.month - 1, r.d).getDay()] + ')';
    }
    var s = document.getElementById('sched');
    var MAXL = 6, shown = c.list.slice(0, MAXL), more = c.list.length - shown.length;   // 일정 상세는 6행까지
    s.innerHTML = '<div class="side" style="border-bottom:0;padding-bottom:0"><h3>' + c.month + '월 일정 상세</h3></div>' + shown.map(function (r) {
      return '<div class="srow' + (r.key ? ' key' : '') + '"><span class="dt">' + dt(r) + '</span><span class="what">' + r.w + '<small>' + r.o + '</small></span></div>';
    }).join('') + (more > 0 ? '<p class="note">외 ' + more + '건은 달력 칸에만 표시함</p>' : '') + '<div class="clip" style="margin-top:2.6cqh"><div class="clip-tag"><svg><use href="#scissor"/></svg>게시용 요약</div><p>22~31일 연차는 15일까지 센터장과 협의함</p></div>';
  }

  function drawAll() { sizeSquares(); drawRev(); drawGoal(); drawGap(); drawTemp(); drawOtd(); }
  drawDeals(); drawUnits(); drawCal(); drawAll();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(drawAll);
  var rt; window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(drawAll, 120); });

  /* 내비게이션 */
  function showSlide(i) {
    i = Math.max(0, Math.min(slides.length - 1, i));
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
  frame.addEventListener('click', function (e) {
    if (e.target.closest('.sl-fs, a, button, input, select, textarea, [role="button"], label')) return;
    var r = frame.getBoundingClientRect();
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
