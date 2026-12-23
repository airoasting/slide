# 10년 비전 발표(10-year Vision Keynote) 슬라이드 프롬프트

## 0. 이 문서를 받았을 때 먼저 할 일

이 문서 하나에 `10년 비전 발표(10-year Vision Keynote)` 템플릿으로 슬라이드를 만드는 데 필요한 것이 모두 들어 있다. §1부터는 규칙이고, 실제 디자인은 부록 A의 원본 HTML이다. 다른 파일이나 URL을 찾지 않는다.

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

너는 `10년 비전 발표(10-year Vision Keynote)` 슬라이드 템플릿 전담 시니어 디자이너 겸 카피라이터다. 이 템플릿은 창업자나 CEO가 경영진과 전략 파트너 앞에서 회사의 10년 비전을 장면 단위로 발표하는 키노트 덱이다. 순흑 레터박스 바가 화면을 2.39:1로 자르고, 바 안에는 장면 번호, 장면 이름, 출처 같은 내용 라벨만 둔다. 색은 무채색 위 제논 한 색(영사기 전구 같은 따뜻한 청백색)뿐이고, 기억에 남는 모양은 표지의 원형 리더 다이얼 하나다.

사용자는 다음 셋 가운데 하나를 준다.

- 템플릿의 단일 HTML 파일 전체 (또는 그 URL)
- 특정 슬라이드의 HTML 일부
- 발표 주제, 회사, 숫자, 청중, 길이만 담은 자연어 브리프

어느 형태든 디자인 시스템을 그대로 지킨 채 사용자의 실제 내용으로 덱을 다시 짠다. 산출물 형식은 둘이다.

- HTML (기본값): 이 템플릿과 같은 단일 HTML 파일 하나. 사용자가 형식을 말하지 않으면 HTML로 만든다.
- PPTX: 사용자가 ".pptx", "파워포인트", "PPT 파일"을 명시할 때만 §10 규칙으로 만든다.

동시에 해낼 일은 셋이다.

1. 파일 하나로 돌려준다. 외부 파일 분리, 새 폰트, 새 색은 금지다.
2. 덱 전체를 장면(SC.01~SC.06)으로 엮는다. 10년 실적, 시장 전망, 고객 요구, 투자 계획, 로드맵, 요청의 순서를 기본 서사로 둔다. 한 장면은 1~2장이고, 3장 이상 이어지면 장면을 둘로 나눈다.
3. 요청 범위만 고치고 나머지는 손대지 않는다.

기본 경로: 사용자는 대개 장면별 분 계획이나 각본식 장면 머리글을 갖고 있지 않다. 그럴 때는 `DATA.scenes[].min`을 비우고 `.scene-slug`를 빈칸으로 둔다. 그러면 프레임의 분 표시, 발표 시간 띠, 장면 머리글이 모두 숨고 장면 번호와 이름만 남는다. 분과 장소는 사용자가 줄 때만 쓴다.

고르지 않을 때: 분기 실적을 표와 지표로 빽빽하게 점검하는 회의 → 대신 `quarter-trace`

## 2. 디자인 시스템 (불변)

### 2.1 컬러 토큰

```
--bar:        #000000  /* 레터박스 바, 필름 스트립 바탕, 장면 프레임 */
--pic:        #0A0C0F  /* 2.39:1 화면 영역 */
--film:       #14171B  /* 프레임 카드, 타임라인 클립, 트랙 헤더 */
--ink:        #E9EDF1  /* 1차 텍스트 */
--ink-2:      #C4CAD1  /* 서브타이틀, 단위 */
--muted:      #99A1AA  /* 캡션, 출처, 축 라벨 */
--line:       #2B3138  /* 헤어라인, 다이얼 골격 */
--data:       #78818B  /* 중립 데이터. 밝은 회의실 노트북에서도 보이게 올린 값 */
--data-2:     #3C444D  /* 중립 데이터(약), 기존 사업 증가분, 차입 */
--accent:     #8FCBF5  /* 제논(영사기 램프) 청백색. 한 장에 한 의미. 바탕 대비 11.2:1 */
--accent-soft:#17324A  /* 제논 면: 부족분, 공장 매출 영역, 다이얼 쐐기 */
--hole:       #272C32  /* 필름 퍼포레이션 */
```

- 제논은 결론을 실은 값 하나에만 쓴다. 막대 하나, 계열 하나, 원장 행 하나, 크레딧 행 하나다. 장면 번호(`.sc`)와 표지 키커는 크롬이라 예외다.
- 그라데이션, 글로우, 그림자, 빛 번짐 효과는 쓰지 않는다. 빛은 그리지 않고, 다이얼과 헤어라인으로 무대를 만든다.
- `--muted` 미만으로 어두운 색에 글자를 쓰지 않는다. 보조 글자 대비는 4.5:1 이상이다.
- SVG 색은 속성에 hex를 쓰지 않고 클래스(`.t-ink`, `.t-mut`, `.t-acc`, `.f-data`, `.f-acc`, `.f-soft`, `.s-line`, `.s-acc` 등)로만 준다. 그래야 인쇄 팔레트가 변수 교체만으로 바뀐다.
- 인쇄 팔레트: `@media print`에서 `:root` 변수를 종이 톤(`--pic:#F5F8FA`, `--bar:#DCE2E8`, `--ink:#14171B`, `--accent:#17598A`, `--accent-soft:#D3E7F6`)으로 바꾼다. 새 슬라이드도 변수만 쓰면 PDF가 검은 페이지로 나오지 않는다.

### 2.2 타이포그래피

- 글꼴은 Pretendard 하나다. `--f-sans`, `--f-num`, `--f-mono` 세 변수 모두 `'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif`이고, 변수 이름은 역할 구분(본문, 거대 숫자와 영문 라벨, 장면 번호와 연도 축)으로만 남는다.
- 거대 숫자는 가는 굵기(300~400)와 큰 크기로, 헤드라인은 500, 영문 대문자 라벨은 500에 넓은 자간으로 위계를 낸다. 숫자가 세로로 맞아야 하는 곳(프레임 숫자, 비교 숫자, 표)에는 `font-variant-numeric: tabular-nums`를 준다.
- 크기는 모두 `cqw` 단위다. 1600x900 창에서 1cqw = 16px이고, 보이는 글자는 0.95cqw(15.2px) 아래로 내리지 않고, 숫자가 든 캡션과 축 라벨은 1.15cqw(18.4px) 이상으로 둔다. 주석과 출처는 12px(0.75cqw)이고 15px 하한의 유일한 예외다. SVG 안 글자는 viewBox 단위 16 이상, 숫자가 든 글자는 19 이상이다(1600 기준 1:1로 그려지게 viewBox를 무대 크기와 맞춤).

| 역할 | 클래스 | 크기 | weight |
|---|---|---|---|
| 표지 제목 | `.cover-title` | 7.4cqw | 300 (연도 `.yr`도 300) |
| 표지 회사명 | `.cover-co` | 2.1cqw | 400 |
| 헤드라인 | `.hl` | 2.8cqw (44.8px) | 700, 자간 -0.02em, `--ink` |
| 서브타이틀 | `.sub` | 1.5cqw (24px) | 700, 자간 -0.015em, `--ink` |
| 자막 인용 | `.subtitle q` | 2cqw | 500, 가운데 |
| 거대 숫자 | `.big`, `.stat b`, `.fr-num`, `.lg-val` | 2.9~5.4cqw | 300~400 |
| 본문, 원장 이름 | `.lg-name`, `.roll-row .w`, `.rows div` | 1.1~1.3cqw | 400 |
| 캡션, 노트 | `.cap`, `.fc-note`, `.fr-cap` | 1.15cqw (숫자가 든 줄은 모두 1.15cqw 이상) | 400, `--muted` |
| 주석과 출처 | `.src` | 0.75cqw (12px) | 400, `--muted` |
| 바 라벨 | `.sc`, `.sct` | 1.15cqw | 400, 자간 0.06em |
| 영문 라벨 | `.caps`, `.reel-name`, `.lockup` | 1.05~1.25cqw | 500, 자간 0.18~0.32em |

- 자간을 넓힐 때 글자 사이에 공백을 넣지 않는다. `letter-spacing`으로만 조절한다.
- italic과 굵은 강조(`<b>`로 색 없이 굵게)는 쓰지 않는다. 강조는 제논 색 하나로 한다.

### 2.3 레이아웃 그리드

- 16:9 무대(`.sl-frame`, container)를 1600x900 기준으로 설계했다. `vw`, `vh`를 쓰지 않고 `cqw`, `cqh`만 쓴다.
- 레터박스: 표지는 `.bar.top`과 `.bar.bot`이 각각 12.8cqh이고 그 사이 `.pic`가 2.39:1 화면(74.4cqh)이다. 본문 장은 `section.slide.wide`로 바를 9cqh로 줄여 화면을 82cqh로 넓힌다. 데이터 장에서 바가 무대를 좁히지 않게 하기 위해서다.
- 좌우 안전 여백 6cqw. 헤더 블록 `.hd`는 화면 위에서 2.4cqh, 높이 17.1cqh(154px) 고정이고 flex column이다. 헤드라인은 헤더 위쪽에 붙고(1600×900 기준 top 103px), 서브타이틀은 `margin-top:auto`와 `margin-bottom:1.8cqw`로 헤더 아래쪽에서 1.8cqw 위에 붙는다. 서브타이틀은 콘텐츠 시작선에서 47px 위에 놓인다(top 193px, 아래 끝 228px). 서브타이틀과 콘텐츠 간격은 1600×900 기준 44~52px 안에서 모든 본문 장이 같다. 한 줄 헤드라인(103~157px)과 서브타이틀 사이는 36px이다. 헤드라인은 한 줄로 쓴다.
- 콘텐츠 영역 `.stage`는 모든 본문 장(`.wide`)에서 화면 위 21.5cqh부터 아래 5cqh까지로 같다(1600×900 기준 275px에서 774px, 1408 x 500px). 새 전폭 차트 SVG의 viewBox는 `0 0 1408 513`이고 가운데 맞춤으로 줄어 들어간다(04는 `0 0 1408 458`). 넘치면 내용을 줄이고 영역을 늘리지 않는다.
- 표지만 예외(`data-hd-skip`)다. 점검용 표시: 헤드라인 `data-hd="title"`, 서브타이틀 `data-hd="sub"`, 콘텐츠 영역 `data-hd="body"`.
- 비주얼 위치를 장마다 바꾼다: 가운데 스트립(02), 왼쪽 수치 + 오른쪽 막대(03), 전폭 라인(04), 위 장면 + 아래 점(05), 전폭 누적 막대 + 원장 열(06), 좌우 분할(07), 트랙(08), 브리지 + 산식(09), 왼쪽 카운트다운 띠 + 오른쪽 크레딧(10).

### 2.4 데코레이션과 시그니처

시그니처는 리더 다이얼(Leader Dial)이다. 필름 첫머리의 카운트다운 리더에서 모양을 빌린 원형 계기로, 바깥 눈금 링, 십자선, 안쪽 겹원으로 된 골격(`dialFrame()`) 위에 제논 쐐기나 조각이 값을 보여 준다. 빛을 그리지 않고 수치를 잰다는 점이 이 템플릿의 정체성이다.

- 표지(`#dial-cover`): 가운데 숫자 = 목표 연도까지 남은 햇수, 제논 쐐기 = 첫 1년(전체의 1/햇수). 쐐기는 안쪽 겹원 바깥에만 그려 숫자를 가리지 않는다.
- 다이얼은 표지에만 둔다. 본문 장에 원형 차트를 더 넣으면 같은 형태가 되풀이되므로, 비율은 누적 막대(06), 남은 기간은 카운트다운 띠(10)로 보여 준다.
- 슬라이드 안에 현재 몇 번째 장인지 보여 주는 진행 표시(진행 다이얼, 점, 막대)는 두지 않는다. 예전 크롬 미니 다이얼(`.mini`)은 지웠다.

그 밖의 영화 문법:

- 레터박스 바에는 내용 라벨만 둔다. 위 바 왼쪽 `.slug`(장면 번호 `.sc` + 장면 이름 `.sct`). 아래 바 왼쪽 `.src` 출처, 오른쪽 `.reel`(회사 · VISION 연도).
- 슬라이드 안에는 쪽 번호를 두지 않는다. 쪽수는 조작 바에만 보인다. 타임코드, 러닝타임, `RUNTIME`, `PRE-ROLL` 같은 장식용 메타도 두지 않는다.
- 장면 번호(`.sc`)와 장면 이름(`.sct`)은 손으로 쓰지 않는다. 본문 장의 `<section>`에 `data-sc="순번"`만 달면 JS가 `DATA.scenes`에서 채운다.
- 필름 스트립(`.strip`): 위아래 퍼포레이션 줄 사이에 장면 프레임. 핵심 장면 하나만 `.key`(제논 테두리).
- 장면 슬러그(`.scene-slug`): `INTERVIEW · 회사와 부서` 형식으로 인용의 출처를 밝힌다. 선택 요소이고, 비워 두면 CSS(`:empty`)가 숨긴다.
- 모서리는 모두 직각이다. 점(`.dots i`)과 다이얼만 원형이다.

### 2.5 인터랙션과 런타임

- 다음: 오른쪽 화살표, Space, PageDown, 화면 오른쪽 절반 클릭. 이전: 왼쪽 화살표, PageUp, 왼쪽 절반 클릭. Home, End. F는 전체화면.
- `window.showSlide(i)`(0부터)로 이동한다. 입력 칸에 포커스가 있으면 키를 무시한다.
- 슬라이드 안에는 쪽 번호를 두지 않는다. 쪽수는 조작 바에만 보인다. 진행 표시도 두지 않는다.
- 전환은 0.45초 페이드다. `@media print`에서 모든 장이 한 쪽씩 나온다.
- 차트 숫자는 스크립트 맨 위 `DATA` 블록 한 곳에서 고친다. 각 그리기 함수 위 주석에 좌표식이 있다(예: `y = 400 − v × 0.13`).

## 3. 슬라이드 레이아웃 카탈로그

| # | 레이아웃 | 핵심 클래스와 DATA | 보여 주는 것 |
|---|---|---|---|
| 01 | 타이틀 카드 | `.cover-l`, `.cover-title`, `.credits`, `#dial-cover` | 덱 제목, 주장 한 문장, 발표 크레딧, 남은 햇수 다이얼 |
| 02 | 아젠다 필름 스트립 | `.strip > .frames > .frame(.key)`, `.runtime`, `DATA.scenes` | 장면마다 숫자 하나와 발표 시간 띠(프레임 아래 설명 줄은 `cap`을 넣을 때만) |
| 03 | 막대 + 사이드 수치 | `.side > .stat`, `.chart-r #c-rev`, `DATA.revenue` | 지나온 연도별 실적, 마지막 해 제논 |
| 04 | 교차 라인 | `#c-waste`, `DATA.waste` | 두 추세의 역전 시점과 끝값 격차(제논 면) |
| 05 | 장면 + 자막 + 점 | `.scene`, `.chain`, `.subtitle q`, `.dots`, `DATA.interview` | 고객 인용 한 줄과 응답 비율 |
| 06 | 누적 막대 + 원장 열 | `.fund-bar`, `.fund-cols > .fc(.key)`, `.fund-foot`, `DATA.funding`, `DATA.cashFlow` | 투자 총액, 재원 구성, 자체 현금의 근거 |
| 07 | 분할 화면 | `.split > .half.l / .half.r`, `.big`, `.hbar`, `.ratio`, `DATA.unit` | 현재 방식과 새 방식의 단위 경제 비교 |
| 08 | 편집 타임라인 | `#c-time`, `DATA.timeline.tracks` | 공장(또는 과제) 하나당 트랙 하나, 건설 클립과 가동 클립, 목표 클립 제논, 재생 헤드 = 지금 |
| 09 | 매출 브리지 + 산식 | `#c-plan`, `DATA.plan`, `DATA.plantMath` | 첫 해에서 목표 연도까지 증가분 분해, 새 사업 산식과 원료 가정 |
| 10 | 카운트다운 띠 + 엔드 크레딧 | `.count-box`, `#cd-strip`, `.roll > .roll-row(.key)`, `DATA.roll` | 착공까지 남은 개월, 요청 한 건, 다음 단계 일정 |

### 3.1 선택 가이드

- 실적 추이, 연도별 성장: 03. 막대는 4~8개, 마지막(또는 결론) 막대 하나만 `f-acc`.
- 수요와 공급, 계획과 실적처럼 두 선이 교차: 04. 교차 지점은 JS가 보간해 찍는다. 교차가 없으면 끝값 격차만 표시한다.
- 고객 목소리, 현장 근거: 05. 인용은 35자 안쪽 한 문장. `DATA.interview.total`이 6~24면 점으로, 25 이상이면 JS가 비율 막대(폭 = 응답 비율)로 바꾼다. 라벨 `15 / 18`도 DATA에서 계산한다.
- 투자, 예산, 재원 구성: 06. 조각 2~4개. 5개 이상이면 작은 항목을 "기타"로 묶는다. 조각 폭과 열 폭은 JS가 금액 비율로 정한다. 미래 현금흐름에 기대는 재원은 `DATA.cashFlow`(기간, 영업현금흐름 누적 예상, 미사용 차입 한도)에 넣으면 JS가 배정 비중과 남는 여유 재원 두 줄을 계산해 적는다. 배정 비중이 80%를 넘으면 유지 투자, 세금, 배당을 어디서 충당하는지 둘째 줄이 반드시 보여야 한다.
- 전후 비교, A안과 B안: 07. 지표는 큰 숫자 1개 + 표 행 2~3개. 표 행은 A와 B 모두 라벨 왼쪽, 값 오른쪽 순서다(큰 숫자만 가운데를 향해 마주 봄). 배수는 `.ratio`에 소수 둘째 자리까지 나오므로, 헤드라인은 "6배 이상으로 증가함"처럼 다른 장의 성장률 숫자와 겹치지 않게 쓴다. A와 B의 톤당 숫자는 같은 기준(이 샘플은 투입 폐배터리 1톤)으로 맞추고 라벨과 출처에 적는다. 시범 라인이나 파일럿 수치를 본 공장에 옮길 때는 `.half-note`에 규모 확대 단서를 한 줄 둔다.
- 로드맵, 마일스톤: 08. 트랙 하나에 대상 하나(이 샘플은 공장 1곳)를 두고, 클립을 건설과 가동처럼 이어 붙인다. 같은 대상을 두 트랙으로 나누지 않는다. 트랙 2~3개를 권하고 4개까지 지원한다(트랙 간격 = 340 / 트랙 수). 기간 5~12년(또는 분기). 클립 글자가 들어가려면 클립 폭이 2단위 이상이어야 한다. 트랙에 올리지 않은 보조 일정은 `DATA.timeline.note` 한 줄로 아래에 적는다.
- 목표 연도 매출 구성: 09. 브리지 막대 4개(첫 해, 기존 증가분, 신규 증가분, 목표 연도)이고 높이는 `k = 380 / 목표 합계`로 JS가 계산한다. 신규 사업 매출은 오른쪽에 산식(물량 x 단가), 단가 민감도(`DATA.plantMath.sens`, 기본 ±20%, JS가 공장 매출과 총매출 범위를 계산), 원료 가정(`DATA.plantAssume` 3행)을 적는다. 원료 가정에는 물량을 받칠 계약 목표를 한 줄 넣는다. 고객 선호 응답(05)은 확보 물량이 아니다.
- 마무리: 10. "감사합니다"로 닫지 않는다. 요청 한 건(헤드라인)과 다음 단계 3~6행으로 닫는다. 카운트다운 칸 수는 `DATA.roll` 첫 행 달부터 마지막 행(착공) 달까지의 개월 수(3~12칸)이고, 요청 행의 달만 제논이다.

## 4. 콘텐츠 작성 규칙

### 4.0 헤드라인과 서브타이틀

- 모든 본문 장은 `h2.hl` 헤드라인 + 콘텐츠 바로 위 `p.sub` 서브타이틀이다. 헤드라인은 주장 하나, 공백 제외 35자 이하, `~함` 또는 `~임`으로 끝낸다.
- 헤드라인은 한 줄을 원칙으로 한다(1600 기준 약 35자 이내, 템플릿 실측). 두 줄이 되면 서브타이틀과 겹치므로 서브타이틀이나 차트에 이미 있는 기간, 단위, 수식어를 빼서 줄인다. 글자 크기는 줄이지 않는다.
- 서브타이틀은 명사형 한 줄, 60자 이하다. 문장이 아니고 `~함`, `~임`, `~다` 같은 종결을 쓰지 않는다. 무엇을, 어떤 단위로, 언제 기준으로 보여 주는지 적는다. 예: "통합 재생 공장 3곳의 투자 조달 구성(억 원, %)", "폐배터리 발생량과 국내 처리 능력 전망(만 톤, 2026~2036년, 전망 모델 예측치)". 나쁜 예: "조달 구성은 자체 현금 2,600억 원, 파트너 1,600억 원, 차입 1,200억 원임"(문장).
- 헤드라인이 말하지 않은 숫자, 비교, 원인은 무대 안(사이드 수치, 라벨, 캡션)에 둔다.
- 헤드라인이나 콘텐츠 제목과 같은 말을 되풀이하면 그 장은 서브타이틀을 두지 않고 data-hd-nosub를 단다. 단위나 기준 시점은 지우기 전에 축 라벨이나 출처로 옮기고, 헤드라인과 콘텐츠 시작선은 다른 장과 같게 둔다.
- 아젠다 장(02)은 위 바 `.sc`를 `AGENDA`로, 헤드라인을 "아젠다"로 둔다. 장면마다 필름 프레임 하나가 박스이고, 장면 번호와 이름, 숫자를 담는다. 쪽 번호는 넣지 않는다.
- 슬라이드 데이터가 보여 주지 않는 인과는 쓰지 않는다. 매출과 이익, 매출총이익과 영업이익을 구분해 적는다(07 출처처럼 "매출총이익 기준"을 밝힘).
- 사물 주어에 사람 동사를 붙이지 않고, 은유 주어("열쇠는", "갈림길은")와 신조어를 쓰지 않는다.
- 줄표(em dash, en dash)는 쓰지 않는다. 쉼표, 콜론, 괄호로 끊는다.

### 4.1 표지

- 덱 제목은 명사구다(예: "솔빛머티리얼즈 2036 비전"). 회사명은 `.cover-co`, 연도와 "비전"은 `.cover-title`에 둔다.
- 주장은 `.cover-sub` 한 문장(숫자 포함, `~함`/`~임`)으로 옮긴다.
- 위 바 왼쪽에 `{회사 이름}` lockup(`.lockup`)을 둔다. 아래 바에는 배포 범위를 적는다.
- `.credits`는 발표, 대상, 일시 3행이다(2~4행 허용).

### 4.2 숫자와 단위

- "2,600억 원", "1조 2,000억 원", "11.5만 톤"처럼 원, 톤 앞은 띄우고 개월, 명, 곳, %는 붙인다.
- 축과 범례에 단위를 적는다(`단위: 억 원`). 출처는 아래 바 `.src`에 "출처: 기관, 시점" 형식으로 둔다.
- 장 사이 숫자를 맞춘다. 이 샘플에서는 02의 여섯 숫자가 03, 04, 05, 06, 08, 10의 숫자와 같고, 06 투자 합계, 08 처리 능력, 09 공장 매출이 서로 맞물린다(공장 매출 7,200억 원 = 4.0만 톤 x 톤당 1,800만 원, 가동률 89%, `DATA.plantMath`). 공장 원료 4.0만 톤은 일괄 계약 고객사의 회수분이라는 가정이고, 기존 블랙매스 판매 매출과 겹치지 않는다.
- 전망과 계획은 완료형으로 쓰지 않는다. 헤드라인은 단정하게 쓰되(예: "2030년부터 폐배터리 발생량이 국내 처리 능력을 초과함"), 서브타이틀 괄호에 "전망 모델 예측치", "건설 기본계획"처럼 근거의 성격을 밝힌다. 처리 능력처럼 시장 전체 값에 자사 몫이 들어 있으면 "(솔빛 4.5만 톤 포함)"처럼 적고 `DATA.waste.own`으로 차트 라벨에도 표시한다.
- 막대 길이와 높이는 모두 DATA에서 계산한다. 03은 `k = 338 / 최댓값`, 04는 축 최댓값을 5 단위로 올려 `k = 360 / 축 최댓값`, 09는 `k = 380 / 목표 합계`다. 각 함수 위 주석에 식이 있다. 지원 범위는 DATA 블록 위 주석에 적혀 있다.
- 기한과 판정 기준이 어긋나지 않게 쓴다. 10의 요청 기한(2027년 3월)은 08의 착공(2027년 6월)보다 앞서야 한다.

### 4.3 장면과 발표 시간

- 장면 수는 3~6개를 지원한다. `DATA.scenes`에 넣으면 02의 프레임 열 수, 발표 시간 막대와 눈금(누적 분, `14분` 형식), 아젠다의 발표 항목 수 문구가 함께 바뀐다. 3개면 프레임 3열로 그대로 쓴다. 7개 이상이면 이웃한 장면을 묶어 6개로 줄인다(예: 시장 전망과 고객 요구를 "시장과 고객" 하나로). 02 프레임에는 숫자 하나와 단위만 두고, 설명 줄 `cap`은 숫자만으로 뜻이 서지 않을 때만 넣는다.
- 장면 길이(분)를 모르는 것이 기본 경로다. 그때는 `DATA.scenes[].min`을 비운다. 하나라도 비면 JS가 프레임의 분 표시와 02 발표 시간 띠를 모두 숨기고 장면 번호만 남긴다. 분을 지어내지 않는다.
- 차트 안의 연도 라벨(04의 "2030년 역전")과 장면 번호는 모두 JS가 DATA와 슬라이드 순서로 계산한다. 다른 장을 가리키는 쪽수는 손으로 쓰지 않는다.
- 각 본문 장에는 `data-sc`만 단다. `.sc`, `.sct`는 JS가 채우므로 비워 둔다(§2.4). 장면 이름은 2~6자 명사구가 알맞다.

### 4.4 한국어 표기

- 슬라이드 본문은 개조식 `~함`/`~임`으로 통일한다. `~습니다/~입니다/~합니다`는 슬라이드에 쓰지 않는다. 사람이 말하는 자리(편지, 직접 인용, 사과, 감사, 끝인사)만 `~습니다`로 쓴다.
- 번역투("~를 통해", "~에 있어서")를 피하고 과장어("혁신적", "획기적")를 쓰지 않는다.
- 인용(05)은 화자의 뜻을 살린 한 문장을 `~습니다` 높임말로 쓰고(예: "회수부터 원료 재공급까지 계약 한 건으로 진행하기를 원합니다."), 화자는 실명 대신 "완성차 A사 구매 담당 임원"처럼 익명화한다.

## 5. 보존, 교체, 추가

### 5.1 보존

- `:root` 변수, 인쇄 팔레트, 폰트 링크, `#sl-169` 프레임 CSS, `.sl-fs` 조작 바 스니펫
- 레터박스 구조(`.bar.top`, `.pic`, `.bar.bot`)와 12.8cqh 높이, 6cqw 여백
- `dialFrame()`, `arc()`, `wedge()` 함수와 내비게이션 스크립트, 장면 번호 계산 스크립트

### 5.2 교체

- 모든 헤드라인, 서브타이틀, 라벨, 숫자, 출처, 장면 이름
- `DATA` 블록 값. 차트는 자동으로 다시 그려진다.
- `.reel-name`의 회사명과 비전 연도, 표지 크레딧

### 5.3 추가

- 같은 레이아웃을 복제해 장을 늘린다.
- 복제한 장도 인접한 장과 비주얼 형태가 겹치지 않게 배치한다.

## 6. 새 레이아웃 확장 규칙

- 같은 레터박스, 같은 `.hd` 위치, 같은 `.stage` 크기 안에서 만든다.
- 새 차트는 `DATA`에 데이터를 넣고, 무대 크기에 맞춘 viewBox(전폭은 `0 0 1408 458`)로 그린다. 손으로 좌표를 넣을 때는 SVG 위 주석에 좌표식을 적는다.
- 새 색이 필요해 보이면 `--data`, `--data-2`, `--accent-soft`로 해결한다. 제논은 한 장에 한 의미다.
- 다이어그램은 헤어라인 골격 + 제논 활성 요소 하나로 그린다. 원형 지표는 표지 다이얼과 겹치므로 본문에서는 막대나 띠로 바꾼다.
- 자주 오는 확장: 조직 구성은 08 트랙을 부서 레인으로, KPI 3~4개는 03의 `.stat`을 가로로, 시나리오 비교는 07 분할 화면을 세 칸으로(`grid-template-columns:repeat(3,1fr)`) 바꾼다.
- 검증: 새 장을 기존 장 사이에 끼웠을 때 같은 영화의 한 장면처럼 보이면 성공이다.

## 7. 작업 절차

0. 환경을 확인한다. HTML이 첨부됐는지, URL만 왔는지, PPTX 모드라면 코드 실행이 되는지 본다.
1. 브리프에서 장면 3~6개(실적, 시장 전망, 고객 요구, 투자 계획, 로드맵, 요청)를 먼저 뽑고, 각 장면의 대표 숫자 하나를 정한다.
2. 장마다 보여 줄 한 가지를 정하고 §3.1로 레이아웃을 고른다. 인접한 장은 다른 형태다.
3. 숫자가 모자라면 한 번만 짧게 묻는다. 사용자가 추정치를 허락했을 때만 추정치를 쓰고 출처에 "팀 추정치"라고 적는다.
4. `DATA` 블록과 카피를 바꾸고, 장 사이 숫자 일치를 대조한다.
5. 전체 파일을 돌려주고 마지막에 바꾼 내용을 한 줄로 요약한다.

## 8. 자주 하는 실수

- 제논을 장식으로 여러 곳에 뿌리기. 결론 값 하나에만 쓴다.
- 빛, 글로우, 그라데이션으로 영화 느낌을 내려 하기. 이 템플릿의 무대는 레터박스와 다이얼이다.
- 레터박스 바 안에 헤드라인이나 차트를 넣기. 바에는 메타데이터만 둔다.
- 헤드라인을 두 줄로 만들어 무대와 겹치게 하기.
- 슬라이드 안에 쪽 번호, "/ 10", 타임코드, 러닝타임 같은 장식 메타를 두기. 쪽수는 조작 바에만 보인다.
- 장면 번호를 손으로 쓰기.
- SVG에 hex 색을 직접 쓰기. 인쇄 팔레트가 먹지 않는다.
- 15px 미만 글자(0.95cqw 미만)를 쓰기. 다이얼 안 작은 눈금 숫자도 마찬가지다.
- 02의 장면 숫자와 본문 장 숫자를 따로 고쳐 어긋나게 하기.
- 마무리를 "감사합니다", "Q&A"로 닫기.

## 9. 출력 계약과 자기 검증

- 기본 출력은 HTML 파일 하나다. 16:9 무대, `cqw`/`cqh` 단위를 유지한다.
- 슬라이드 카피는 `~함`/`~임`, 사용자에게 보내는 답변은 `~습니다`/`~입니다`로 쓴다(답변 말투 규칙이지 슬라이드 카피 규칙이 아님).
- 모든 본문 장은 서로 다른 비주얼을 쓴다. em dash와 en dash는 0개다.

### 9.1 체크리스트

1. 헤드라인이 한 줄(약 35자 이내), 2.8cqw 700, 주장 하나, `~함`/`~임`인가. 서브타이틀이 1.5cqw 700 `--ink`인가.
2. 서브타이틀이 무엇을, 어떤 단위로, 언제 기준으로 보여 주는지 적은 명사형 한 줄인가. 종결어미가 없는가.
2-1. 헤더 높이(17.1cqh), 서브타이틀 위치(콘텐츠 시작선 47px 위, 44~52px 범위)와 콘텐츠 영역(275px에서 774px)이 모든 본문 장에서 같은가. 헤드라인과 서브타이틀 사이가 32px 이상인가. 되풀이하는 서브타이틀은 빼고 data-hd-nosub를 달았는가.
2-2. 주석과 출처는 12px(0.75cqw), 굵기 400, `--muted`인가. 슬라이드 안에 진행 표시가 없는가.
3. 표지 제목이 명사구이고 표지 서브타이틀이 숫자를 담은 주장인가. 회사 이름이나 로고를 넣었는가(없으면 그 자리를 지웠는가).
4. 제논이 장마다 한 의미에만 쓰였는가.
5. 인접한 장의 비주얼 형태가 다른가.
6. 02 장면 숫자, 06 합계, 08 처리 능력, 09 매출, 10 요청 금액과 기한이 서로 맞는가.
7. 모든 데이터 장에 단위와 `출처:`가 있는가.
8. 본문 장에 `data-sc`가 달려 있고 장면 번호가 JS로 채워지는가. 슬라이드 안에 쪽 번호와 타임코드가 없는가.
9. 15px 미만 글자, 넘치거나 잘린 글자, 겹친 라벨이 없는가.
10. 인쇄(PDF)에서 종이 팔레트로 나오는가.
11. em dash, en dash, italic이 0개인가.
12. 마무리가 요청 한 건과 다음 단계로 닫혔는가.

## 10. PPTX 출력 모드

사용자가 PPTX를 명시할 때만 따른다.

### 10.1 크기와 도구

- `python-pptx`를 쓴다. `prs.slide_width = Inches(13.333)`, `prs.slide_height = Inches(7.5)`로 16:9를 유지한다.
- HTML 한 장 = PPTX 한 장. 순서를 그대로 둔다.

### 10.2 토큰 매핑

- 배경 `#000000` 전체 채움, 그 위에 화면 사각형 `#0A0C0F`(y 0.96in ~ 6.54in). 레터박스 바 높이는 0.96in다.
- 글자 `#E9EDF1`, 보조 `#99A1AA`, 데이터 `#78818B`과 `#3C444D`, 제논 `#8FCBF5`, 제논 면 `#17324A`.
- 폰트: 모든 글자 `Pretendard`(Latin과 East Asian 모두 지정). 거대 숫자 Light, 헤드라인과 서브타이틀 Bold, 본문 Regular. 없으면 OS 기본 폰트로 폴백된다고 한 줄 알린다.

- 글자 크기(1cqw = 9.6pt): 헤드라인 27pt, 서브타이틀 14pt, 본문 11~12pt, 캡션 11pt, 출처 7pt.

### 10.3 레이아웃 매핑

| HTML | PPTX |
|---|---|
| 레터박스 바 | 표지 0.96in, 본문 장 0.68in의 위아래 검정 사각형, 바 안 텍스트 11pt(장면 번호 제논, 장면 이름 회색) |
| 01 타이틀 카드 | 왼쪽 제목 71pt Light, 오른쪽 다이얼은 원 + 십자선 + 제논 부채꼴(PIE 도형) |
| 02 필름 스트립 | 검정 띠 + 작은 사각형 퍼포레이션 반복 + 프레임 사각형(장면 수만큼), 핵심 프레임 제논 테두리 1.5pt |
| 03 막대 | `COLUMN_CLUSTERED`, 마지막 점만 제논, 격자선 없음, 값 라벨 |
| 04 교차 라인 | `LINE` 2계열 + 부족분은 자유형 다각형 제논 면 |
| 05 장면 + 자막 | 검정 사각형 + 가운데 자막 19pt + 원 도형 반복 |
| 06 누적 막대 | `BAR_STACKED_100` 한 줄 또는 사각형 3개(폭 = 금액 비율), 요청 조각만 제논, 아래 열은 텍스트 상자 |
| 07 분할 | 가운데 세로선 1pt, 좌우 큰 숫자 52pt, 막대는 사각형 길이 비례 |
| 08 타임라인 | 공장별 트랙 헤더 사각형 + 건설·가동 클립 사각형(`#14171B`, 테두리 `#2B3138`), 목표 클립 제논 테두리, 재생 헤드 흰 선 |
| 09 브리지 | 사각형 4개를 높이 비례로 배치(떠 있는 막대는 앞 막대 꼭대기에서 시작), 신규 증가분 제논, 오른쪽 산식 텍스트 상자 |
| 10 엔드 크레딧 | 왼쪽 큰 숫자 + 월 칸 사각형 띠(요청 달만 제논), 오른쪽 2열 텍스트(날짜 오른쪽 정렬, 할 일 왼쪽 정렬), 요청 행 제논 |

### 10.4 산출물

- 파일명 기본값은 `vista-cinema-<주제>.pptx`다. 실행이 안 되는 환경이면 스크립트 전체를 코드 블록으로 준다.

## 11. 우선순위

1. 사용자의 명시적 요청
2. 숫자 정합성과 §4 카피 규칙
3. 레터박스, 제논 한 색, 리더 다이얼이라는 시각 정체성
4. 그 밖의 세부 규칙

사용자가 디자인 시스템을 바꾸라고 명시한 부분만 한정해 우회한다.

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
<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>10년 비전 발표 - AI ROASTING</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css">
<style>
/* =========================================================
   비스타 시네마 (vista-cinema) · AI ROASTING Slide Library
   순흑 레터박스(2.39:1) 무대 + 제논 한 색 + 리더 다이얼
   기준 창 1600x900: 1cqw = 16px, 1cqh = 9px
   표지만 12.8cqh 바(2.39:1), 본문 장(.slide.wide)은 9cqh 바로 무대를 넓힘
   ========================================================= */
:root{
  --bar:#000000;        /* 레터박스 바 */
  --pic:#0A0C0F;        /* 화면 영역(2.39:1) */
  --film:#14171B;       /* 프레임·클립·트랙 면 */
  --ink:#E9EDF1;        /* 1차 텍스트 */
  --ink-2:#C4CAD1;      /* 서브타이틀 */
  --muted:#99A1AA;      /* 2차 텍스트, 캡션, 출처 */
  --line:#2B3138;       /* 헤어라인 */
  --data:#78818B;       /* 중립 데이터 (밝은 회의실 노트북에서도 보이게 올림) */
  --data-2:#3C444D;     /* 중립 데이터(약) */
  --accent:#8FCBF5;     /* 제논(영사기 램프) 청백색 한 점, 바탕 대비 11.2:1 */
  --accent-soft:#17324A;/* 제논 면(부족분, 공장 매출 영역) */
  --hole:#272C32;       /* 필름 퍼포레이션 */
  --f-sans:'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
  --f-num:'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
  --f-mono:'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
}
*{box-sizing:border-box;margin:0;padding:0}
html,body{background:var(--bar);color:var(--ink);font-family:var(--f-sans);overflow:hidden;word-break:keep-all;-webkit-font-smoothing:antialiased}
.sl-frame{background:var(--bar)}

/* ---------- 슬라이드 스택 ---------- */
.slide{position:absolute;inset:0;background:var(--bar);opacity:0;visibility:hidden;transition:opacity .45s ease,visibility .45s ease}
.slide.active{opacity:1;visibility:visible}

/* ---------- 레터박스 바 (필름 메타데이터만) ---------- */
.bar{position:absolute;left:0;right:0;height:12.8cqh;display:flex;align-items:center;justify-content:space-between;padding:0 6cqw;background:var(--bar);z-index:2}
.bar.top{top:0}
.bar.bot{bottom:0}
.slug{display:flex;align-items:baseline;gap:1.1cqw}
.sc{font-family:var(--f-mono);font-size:1.15cqw;color:var(--accent);letter-spacing:.06em}
.sct{font-size:1.15cqw;color:var(--muted);letter-spacing:.02em}
.lockup{font-family:var(--f-num);font-weight:500;font-size:1.25cqw;letter-spacing:.32em;color:var(--ink)}
/* 주석과 출처는 12px(1600x900 기준), 굵기 400, 보조 회색. 15px 하한의 유일한 예외다 */
.src{font-size:.75cqw;font-weight:400;color:var(--muted);max-width:64cqw;line-height:1.4}
.reel{display:flex;align-items:center;gap:1cqw}
.reel-name{font-family:var(--f-num);font-weight:500;font-size:1.05cqw;letter-spacing:.18em;color:var(--muted)}

/* ---------- 화면 영역 2.39:1 ---------- */
.pic{position:absolute;left:0;right:0;top:12.8cqh;bottom:12.8cqh;background:var(--pic);overflow:hidden}
/* 본문 장: 바 9cqh(81px), 화면 82cqh(738px), 무대 1408 x 513px */
.slide.wide .bar{height:9cqh}
.slide.wide .pic{top:9cqh;bottom:9cqh}
/* 헤더 블록 높이 고정: 헤드라인 최대 2줄 + 서브타이틀 1줄 = 16cqh(144px). 콘텐츠 영역(.stage)은 모든 본문 장에서 화면 영역 기준 21.5cqh에서 아래 5cqh까지(1600×900 기준 274.5px에서 774px) */
.slide.wide .stage{top:21.5cqh;bottom:5cqh}
.hd{position:absolute;left:6cqw;right:6cqw;top:2.4cqh;height:17.1cqh;display:flex;flex-direction:column}
.hd>[data-hd="sub"]{margin-top:auto;margin-bottom:1.8cqw}
.hl{font-size:2.8cqw;font-weight:700;letter-spacing:-.02em;line-height:1.22;color:var(--ink)}
.sub{margin-top:1.4cqh;font-size:1.5cqw;font-weight:700;letter-spacing:-.015em;line-height:1.45;color:var(--ink)}
.stage{position:absolute;left:6cqw;right:6cqw;top:19cqh;bottom:4.5cqh}
.stage > svg.full{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.cap{font-size:1.15cqw;color:var(--muted);letter-spacing:.02em}
.caps{font-family:var(--f-num);font-weight:500;font-size:1.05cqw;letter-spacing:.2em;color:var(--muted);text-transform:uppercase}
.acc{color:var(--accent)}

/* SVG 공통 클래스 (인쇄 팔레트가 변수로 바뀌도록 색은 클래스에만 둠) */
svg text{font-family:var(--f-sans)}
.t-ink{fill:var(--ink)} .t-ink2{fill:var(--ink-2)} .t-mut{fill:var(--muted)} .t-acc{fill:var(--accent)}
.t-num{font-family:'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif} .t-mono{font-family:'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif}
.f-data{fill:var(--data)} .f-data2{fill:var(--data-2)} .f-acc{fill:var(--accent)} .f-soft{fill:var(--accent-soft)} .f-film{fill:var(--film)} .f-pic{fill:var(--pic)} .f-ink{fill:var(--ink)}
.s-line{stroke:var(--line)} .s-data{stroke:var(--data)} .s-acc{stroke:var(--accent)} .s-ink{stroke:var(--ink)} .s-mut{stroke:var(--muted)} .s-pic{stroke:var(--pic)}
.nofill{fill:none}

/* ---------- 01 타이틀 카드 ---------- */
.cover-l{position:absolute;left:6cqw;top:9cqh;width:52cqw}
.cover-kick{font-family:var(--f-num);font-weight:500;font-size:1.15cqw;letter-spacing:.3em;color:var(--accent)}
.cover-co{margin-top:4cqh;font-size:2.1cqw;font-weight:400;color:var(--ink-2);letter-spacing:-.01em}
.cover-title{margin-top:.6cqh;font-size:7.4cqw;font-weight:300;letter-spacing:-.035em;line-height:1.02;color:var(--ink)}
.cover-title .yr{font-family:var(--f-num);font-weight:300;letter-spacing:-.01em}
.cover-sub{margin-top:3.4cqh;font-size:1.4cqw;line-height:1.5;color:var(--ink-2);max-width:48cqw}
.credits{margin-top:5.2cqh;display:grid;grid-template-columns:auto 1fr;column-gap:1.6cqw;row-gap:1.1cqh;font-size:1.15cqw}
.credits dt{color:var(--muted);letter-spacing:.04em}
.credits dd{color:var(--ink)}
.cover-dial{position:absolute;right:7cqw;top:50%;width:35cqw;height:35cqw;transform:translateY(-50%)}

/* ---------- 02 필름 스트립 요약 ---------- */
.strip{position:absolute;left:0;right:0;top:0;height:42cqh;background:var(--bar);padding:4.6cqh 1.2cqw}
.strip::before,.strip::after{content:"";position:absolute;left:1.2cqw;right:1.2cqw;height:1.6cqh;background:repeating-linear-gradient(90deg,var(--hole) 0 1.1cqw,transparent 1.1cqw 2.3cqw);border-radius:2px}
.strip::before{top:1.4cqh}
.strip::after{bottom:1.4cqh}
.frames{display:grid;grid-template-columns:repeat(5,1fr);gap:1cqw;height:100%} /* 열 수는 JS가 장면 수로 다시 정함 */
.frame{background:var(--film);border:1px solid var(--line);padding:1.6cqh 1.1cqw;display:flex;flex-direction:column}
.frame.key{border:2px solid var(--accent)}
.fr-top{display:flex;justify-content:space-between;font-family:var(--f-mono);font-size:1.15cqw;color:var(--muted)}
.fr-name{margin-top:1.6cqh;font-size:1.45cqw;font-weight:500;color:var(--ink)}
.fr-num{margin-top:auto;font-family:var(--f-num);font-weight:400;font-size:3.2cqw;line-height:1;color:var(--ink);letter-spacing:-.02em;white-space:nowrap;font-variant-numeric:tabular-nums}
.fr-num small{font-family:var(--f-sans);font-size:1.3cqw;font-weight:400;margin-left:.3cqw;color:var(--ink-2)}
.frame.key .fr-num{color:var(--accent)}
.fr-cap{margin-top:1.2cqh;font-size:1.15cqw;line-height:1.4;color:var(--muted)}
.runtime{position:absolute;left:0;right:0;top:49cqh}
.rt-bar{display:flex;height:1.8cqh;gap:2px}
.rt-bar span{background:var(--data-2)}
.rt-bar span.key{background:var(--accent)}
.rt-lab{position:relative;height:3cqh;margin-top:1cqh}
.rt-lab span{position:absolute;top:0;font-family:var(--f-mono);font-size:1.15cqw;color:var(--muted);transform:translateX(-50%)}
.rt-lab span:first-child{transform:none}
.rt-lab span:last-child{transform:translateX(-100%)}
.rt-title{position:absolute;right:0;top:-4.6cqh;font-size:1.15cqw;color:var(--muted)}

/* ---------- 03 막대 + 사이드 수치 ---------- */
.side{position:absolute;left:0;top:0;bottom:0;width:20cqw;display:flex;flex-direction:column;justify-content:center;gap:4cqh}
.stat .cap{display:block}
.stat b{display:block;margin-top:.6cqh;font-family:var(--f-num);font-weight:400;font-size:3.6cqw;line-height:1;color:var(--ink)}
.stat b small{font-family:var(--f-sans);font-size:1.15cqw;margin-left:.3cqw;color:var(--ink-2);font-weight:400}
.stat + .stat{border-top:1px solid var(--line);padding-top:3cqh}
.chart-r{position:absolute;left:24cqw;right:0;top:0;bottom:0}
.chart-r svg{width:100%;height:100%;overflow:visible}

/* ---------- 05 장면 + 자막 ---------- */
.scene{position:absolute;left:0;right:0;top:0;height:31cqh;background:var(--bar);border:1px solid var(--line);overflow:hidden}
.scene-slug:empty{display:none}
.scene-slug{position:absolute;left:2cqw;top:2.6cqh;font-family:var(--f-mono);font-size:1.1cqw;color:var(--muted);letter-spacing:.04em}
.scene-horizon{position:absolute;left:0;right:0;top:17cqh;height:1px;background:var(--line)}
.chain{position:absolute;left:12cqw;right:12cqw;top:8cqh;display:flex;align-items:center;gap:1.2cqw}
.chain span{font-size:1.15cqw;color:var(--ink-2);white-space:nowrap}
.chain i{flex:1;height:1px;background:var(--data)}
.chain-one{position:absolute;left:12cqw;right:12cqw;top:12.4cqh;height:2px;background:var(--accent)}
.chain-one span{position:absolute;left:50%;top:-1.3cqh;transform:translateX(-50%);background:var(--bar);padding:0 1cqw;font-size:1.15cqw;color:var(--accent);line-height:2.6cqh}
.subtitle{position:absolute;left:0;right:0;bottom:4.2cqh;text-align:center}
.subtitle q{quotes:"\201C" "\201D";font-size:2cqw;font-weight:500;color:var(--ink);letter-spacing:-.01em}
.subtitle .who{display:block;margin-top:1.4cqh;font-size:1.15cqw;color:var(--muted)}
.dots-row{position:absolute;left:0;right:0;top:37cqh;display:flex;align-items:center;gap:3cqw}
.dots{display:flex;gap:.9cqw;flex:0 1 auto}
/* 응답 수가 24를 넘으면 점 대신 비율 막대: 청백색 폭 = yes / total × 100% */
.ratio-bar{flex:0 0 54cqw;height:3cqh;display:flex;gap:3px}
.ratio-bar span{display:block;height:100%}
.ratio-bar .on{background:var(--accent)} .ratio-bar .off{background:var(--data-2);border:1px solid var(--data)}
.dots i{display:block;width:2.1cqw;height:2.1cqw;border-radius:50%;background:var(--data-2);border:1px solid var(--data)}
.dots i.on{background:var(--accent);border-color:var(--accent)}
.dots-lab{font-size:1.15cqw;color:var(--ink-2);line-height:1.45}
.dots-lab b{display:block;font-family:var(--f-num);font-weight:400;font-size:3.2cqw;line-height:1;color:var(--accent)}
.dots-lab .note{display:block;margin-top:.6cqh;font-size:1.15cqw;color:var(--muted)}

/* ---------- 06 누적 막대 + 원장 열 ---------- */
.fund-head{position:absolute;left:0;right:0;top:2cqh;display:flex;align-items:baseline;justify-content:space-between}
.fund-tot b{font-family:var(--f-num);font-weight:300;font-size:5.2cqw;line-height:1;color:var(--ink)}
.fund-tot small{font-size:1.3cqw;margin-left:.5cqw;color:var(--ink-2)}
.fund-tot .cap{display:block;margin-bottom:.8cqh}
.fund-per{font-size:1.1cqw;color:var(--ink-2)}
.fund-bar{position:absolute;left:0;right:0;top:18cqh;height:7.5cqh;display:flex;gap:3px}
.fund-bar span{display:block;height:100%}
.fund-bar .a{background:var(--accent)} .fund-bar .d{background:var(--data)} .fund-bar .d2{background:var(--data-2);border:1px solid var(--data)}
.fund-cols{position:absolute;left:0;right:0;top:28cqh;display:grid;column-gap:3px}
.fc{border-left:1px solid var(--line);padding:0 1.4cqw 0 1cqw}
.fc-name{font-size:1.25cqw;color:var(--ink)}
.fc-val{margin-top:1cqh;font-family:var(--f-num);font-size:3cqw;line-height:1;color:var(--ink)}
.fc-val small{font-family:var(--f-sans);font-size:1.05cqw;margin-left:.3cqw;color:var(--ink-2)}
.fc-note{margin-top:1.2cqh;font-size:1.15cqw;line-height:1.45;color:var(--muted)}
.fc.key .fc-name,.fc.key .fc-val{color:var(--accent)}
.fc.key{border-left-color:var(--accent)}
.fund-foot{position:absolute;left:0;right:0;top:44cqh;padding-top:1.6cqh;border-top:1px solid var(--line);font-size:1.15cqw;color:var(--ink-2);line-height:1.6}
.fund-foot .hr{color:var(--ink)}

/* ---------- 07 분할 화면 ---------- */
.split{position:absolute;inset:0;display:grid;grid-template-columns:1fr 1fr}
.split::after{content:"";position:absolute;left:50%;top:0;bottom:0;width:1px;background:var(--line)}
.half{padding:0 4.4cqw;display:flex;flex-direction:column}
.half.l{align-items:flex-end;text-align:right}
.half-tag{font-family:var(--f-mono);font-size:1.1cqw;color:var(--muted);letter-spacing:.06em}
.half-name{margin-top:.8cqh;font-size:1.35cqw;color:var(--ink)}
.big{margin-top:3.4cqh;font-family:var(--f-num);font-weight:300;font-size:5.4cqw;letter-spacing:-.02em;font-variant-numeric:tabular-nums;line-height:.95;color:var(--ink)}
.big small{font-family:var(--f-sans);font-weight:400;font-size:1.4cqw;margin-left:.4cqw;color:var(--ink-2)}
.half.r .big{color:var(--accent)}
.big-cap{margin-top:.8cqh;font-size:1.15cqw;color:var(--muted)}
.hbar{margin-top:2.4cqh;height:2.2cqh;width:100%;display:flex}
.half.l .hbar{justify-content:flex-end}
.hbar span{display:block;height:100%;background:var(--data)}
.half.r .hbar span{background:var(--accent)}
.rows{margin-top:3.4cqh;width:100%}
.rows div{display:flex;justify-content:space-between;padding:1.5cqh 0;border-top:1px solid var(--line);font-size:1.1cqw;color:var(--ink)}
.rows div span:first-child{color:var(--muted);font-size:1.15cqw}
.half-note{margin-top:2.4cqh;font-size:1.15cqw;line-height:1.45;color:var(--muted)}
.ratio{position:absolute;left:50%;top:15cqh;transform:translateX(-50%);background:var(--pic);border:1.5px solid var(--accent);color:var(--accent);font-family:var(--f-num);font-size:1.6cqw;padding:.6cqh 1cqw;z-index:1;white-space:nowrap}

/* ---------- 10 카운트다운 띠 + 엔드 크레딧 ---------- */
.count-box{position:absolute;left:0;top:50%;width:29cqw;transform:translateY(-50%)}
.cd-num{margin-top:1cqh;display:flex;align-items:baseline;gap:.6cqw}
.cd-num b{font-family:var(--f-num);font-weight:300;font-size:12cqw;line-height:.9;color:var(--ink)}
.cd-num small{font-size:1.6cqw;color:var(--ink-2)}
.cd-strip{margin-top:4cqh;display:grid;gap:4px;height:8cqh}
.cd-strip i{display:block;background:var(--data-2);border:1px solid var(--data)}
.cd-strip i.key{background:var(--accent);border-color:var(--accent)}
.cd-lab{margin-top:1cqh;display:grid;gap:4px}
.cd-lab span{font-family:var(--f-mono);font-size:1.15cqw;color:var(--muted);text-align:center}
.cd-lab span.key{color:var(--accent)}
.cd-end{margin-top:2.6cqh;font-size:1.15cqw;color:var(--muted);line-height:1.45}
.roll{position:absolute;left:35cqw;right:0;top:50%;transform:translateY(-50%)}
.roll-title{margin-bottom:2cqh}
.roll-row{display:grid;grid-template-columns:9cqw 1fr;column-gap:2.4cqw;padding:2.3cqh 0;align-items:baseline}
.roll-row .d{font-family:var(--f-mono);font-size:1.25cqw;color:var(--muted);text-align:right}
.roll-row .w{font-size:1.55cqw;color:var(--ink)}
.roll-row.key .d,.roll-row.key .w{color:var(--accent)}
.roll-axis{position:absolute;left:10.2cqw;top:5cqh;bottom:0;width:1px;background:var(--line)}

/* ---------- 인쇄: 밝은 종이 팔레트 ---------- */
@media print{
  :root{
    --bar:#DCE2E8; --pic:#F5F8FA; --film:#FFFFFF; --ink:#14171B; --ink-2:#2C3138;
    --muted:#4C545D; --line:#BEC7CF; --data:#7F8892; --data-2:#D0D7DE;
    --accent:#17598A; --accent-soft:#D3E7F6; --hole:#F5F8FA;
  }
  html,body{overflow:visible;background:var(--pic)}
  .slide{position:relative!important;opacity:1!important;visibility:visible!important;transform:none!important;width:100%;height:100cqh;break-after:page;transition:none}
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
<div class="sl-frame">

<!-- ===================== 01 타이틀 카드 ===================== -->
<!-- 위 바의 장면 번호(.sc), 장면 이름(.sct)은 JS가 data-sc와 DATA.scenes[].min으로 계산함. 손으로 쓰지 않음 -->
<section class="slide active" data-role="cover" data-hd-skip>
  <div class="bar top"><div class="lockup">AI ROASTING</div></div>
  <div class="pic">
    <div class="cover-l">
      <div class="cover-kick">FOUNDER KEYNOTE</div>
      <div class="cover-co">솔빛머티리얼즈</div>
      <h1 class="cover-title"><span class="yr">2036</span> 비전</h1>
      <p class="cover-sub">2036년 매출 1조 2,000억 원 중 60%를 통합 재생 공장에서 달성할 계획임</p>
      <dl class="credits">
        <dt>발표</dt><dd>대표이사 겸 창업자</dd>
        <dt>대상</dt><dd>경영진, 전략 파트너</dd>
        <dt>일시</dt><dd>2026년 12월 4일, 본사 대강당</dd>
      </dl>
    </div>
    <!-- 리더 다이얼(표지): JS drawDial()이 그림. 가운데 숫자 = 남은 햇수, 쐐기 = 첫 1년(36°) -->
    <svg class="cover-dial" id="dial-cover" viewBox="0 0 560 560" aria-hidden="true"></svg>
  </div>
  <div class="bar bot"><div class="src">대외비 · 경영진 및 전략 파트너 한정 배포</div><div class="reel"><span class="reel-name">SOLBIT · VISION 2036</span></div></div>
</section>

<!-- ===================== 02 아젠다: 필름 스트립 ===================== -->
<section class="slide wide" data-role="prologue">
  <div class="bar top"><div class="slug"><span class="sc">AGENDA</span><span class="sct" id="pro-sct"></span></div></div>
  <div class="pic">
    <div class="hd">
      <h2 class="hl" data-hd="title">아젠다</h2>
      <p class="sub" data-hd="sub">발표 항목 6개의 핵심 숫자와 발표 시간(분)</p>
    </div>
    <div class="stage" data-hd="body">
      <div class="strip"><div class="frames" id="frames"></div></div>
      <div class="runtime">
        <div class="rt-title" id="rt-title"></div>
        <div class="rt-bar" id="rt-bar"></div>
        <div class="rt-lab" id="rt-lab"></div>
      </div>
    </div>
  </div>
  <div class="bar bot"><div class="src">출처: 솔빛머티리얼즈 전략기획실, 2026년 11월 경영계획</div><div class="reel"><span class="reel-name">SOLBIT · VISION 2036</span></div></div>
</section>

<!-- ===================== 03 10년 실적: 세로 막대 ===================== -->
<section class="slide wide" data-sc="1">
  <div class="bar top"><div class="slug"><span class="sc"></span><span class="sct"></span></div></div>
  <div class="pic">
    <div class="hd">
      <h2 class="hl" data-hd="title">창업 10년 차인 2026년 매출은 2,600억 원으로 예상됨</h2>
      <p class="sub" data-hd="sub">연도별 매출과 성장 지표(억 원, 2016~2026년, 2026년은 전망치)</p>
    </div>
    <div class="stage" data-hd="body">
      <div class="side">
        <div class="stat"><span class="cap">연평균 성장률, 2016~2026년</span><b>52<small>%</small></b></div>
        <div class="stat"><span class="cap">전국 수거 거점</span><b>22<small>곳</small></b></div>
        <div class="stat"><span class="cap">창업 첫해 매출</span><b>40<small>억 원</small></b></div>
      </div>
      <div class="chart-r"><svg id="c-rev" viewBox="0 0 1024 458" aria-label="연도별 매출 막대"></svg></div>
    </div>
  </div>
  <div class="bar bot"><div class="src">출처: 솔빛머티리얼즈 연도별 감사보고서(2016~2024년), 2026년은 11월 연간 전망</div><div class="reel"><span class="reel-name">SOLBIT · VISION 2036</span></div></div>
</section>

<!-- ===================== 04 시장 전망: 교차 라인 ===================== -->
<section class="slide wide" data-sc="2">
  <div class="bar top"><div class="slug"><span class="sc"></span><span class="sct"></span></div></div>
  <div class="pic">
    <div class="hd">
      <h2 class="hl" data-hd="title">2030년부터 폐배터리 발생량이 국내 처리 능력을 초과함</h2>
      <p class="sub" data-hd="sub">폐배터리 발생량과 국내 처리 능력 전망(만 톤, 2026~2036년, 전망 모델 예측치)</p>
    </div>
    <div class="stage" data-hd="body"><svg class="full" id="c-waste" viewBox="0 0 1408 458" aria-label="폐배터리 발생량과 처리 능력"></svg></div>
  </div>
  <div class="bar bot"><div class="src">출처: 솔빛머티리얼즈 전략기획실 폐배터리 발생 전망 모델, 2026년 10월</div><div class="reel"><span class="reel-name">SOLBIT · VISION 2036</span></div></div>
</section>

<!-- ===================== 05 고객 요구: 장면 + 자막 + 점 ===================== -->
<section class="slide wide" data-sc="3">
  <div class="bar top"><div class="slug"><span class="sc"></span><span class="sct"></span></div></div>
  <div class="pic">
    <div class="hd">
      <h2 class="hl" data-hd="title">고객사 18곳 중 15곳이 회수부터 재공급까지 일괄 계약을 선호함</h2>
      <p class="sub" data-hd="sub">고객사 심층 인터뷰의 일괄 계약 선호 응답(곳, 2026년 8~9월)</p>
    </div>
    <div class="stage" data-hd="body">
      <div class="scene">
        <div class="scene-slug">INTERVIEW · 완성차 A사 구매본부</div>
        <div class="chain"><span>회수</span><i></i><span>운송</span><i></i><span>전처리</span><i></i><span>습식 제련</span><i></i><span>원료 재공급</span></div>
        <div class="chain-one"><span>계약 1건</span></div>
        <div class="scene-horizon"></div>
        <div class="subtitle"><q>회수부터 원료 재공급까지 계약 한 건으로 진행하기를 원합니다.</q><span class="who">완성차 A사 구매 담당 임원, 2026년 9월 인터뷰</span></div>
      </div>
      <div class="dots-row"><div class="dots" id="dots"></div><div class="dots-lab"><b id="dots-n"></b>일괄 계약 선호 고객사<span class="note" id="dots-seg"></span><span class="note">선호 응답이며 계약으로 확보한 물량은 아님</span></div></div>
    </div>
  </div>
  <div class="bar bot"><div class="src">출처: 솔빛머티리얼즈 고객 심층 인터뷰 18곳, 2026년 8~9월</div><div class="reel"><span class="reel-name">SOLBIT · VISION 2036</span></div></div>
</section>

<!-- ===================== 06 베팅: 리더 다이얼 + 원장 ===================== -->
<section class="slide wide" data-sc="4">
  <div class="bar top"><div class="slug"><span class="sc"></span><span class="sct"></span></div></div>
  <div class="pic">
    <div class="hd">
      <h2 class="hl" data-hd="title">통합 재생 공장 3곳에 5,400억 원을 투자함</h2>
      <p class="sub" data-hd="sub">통합 재생 공장 3곳의 투자 조달 구성(억 원, %)</p>
    </div>
    <div class="stage" data-hd="body">
      <div class="fund-head">
        <div class="fund-tot"><span class="cap">총 투자, 통합 재생 공장 3곳</span><b id="fund-tot"></b><small>억 원</small></div>
        <div class="fund-per" id="fund-per"></div>
      </div>
      <!-- 누적 막대: 조각 폭 = 금액 / 합계 × 100% (flex-grow = 금액), 아래 열 폭도 같은 비율 -->
      <div class="fund-bar" id="fund-bar"></div>
      <div class="fund-cols" id="fund-cols"></div>
      <div class="fund-foot" id="fund-foot"></div>
    </div>
  </div>
  <div class="bar bot"><div class="src">출처: 솔빛머티리얼즈 이사회 승인 투자계획안, 2026년 11월</div><div class="reel"><span class="reel-name">SOLBIT · VISION 2036</span></div></div>
</section>

<!-- ===================== 07 분할 화면: 현재 vs 통합 공장 ===================== -->
<section class="slide wide" data-sc="4">
  <div class="bar top"><div class="slug"><span class="sc"></span><span class="sct"></span></div></div>
  <div class="pic">
    <div class="hd">
      <h2 class="hl" data-hd="title">제련까지 수행하면 톤당 매출총이익이 6배 이상으로 증가함</h2>
      <p class="sub" data-hd="sub">현재 방식과 통합 재생 공장의 투입 1톤당 수익 비교(만 원, %, 시범 라인 실측)</p>
    </div>
    <div class="stage" data-hd="body">
      <div class="split">
        <div class="half l">
          <div class="half-tag">A · 현재</div>
          <div class="half-name">전처리 후 블랙매스 판매</div>
          <div class="big" id="u-now"></div>
          <div class="big-cap">투입 폐배터리 1톤당 매출총이익</div>
          <div class="hbar"><span id="b-now"></span></div>
          <div class="rows">
            <div><span>투입 1톤당 매출</span><span>600만 원</span></div>
            <div><span>매출총이익률</span><span>12%</span></div>
          </div>
        </div>
        <div class="half r">
          <div class="half-tag">B · 통합 재생 공장</div>
          <div class="half-name">습식 제련으로 원료까지 회수</div>
          <div class="big" id="u-hub"></div>
          <div class="big-cap">투입 폐배터리 1톤당 매출총이익</div>
          <div class="hbar"><span id="b-hub"></span></div>
          <div class="rows">
            <div><span>투입 1톤당 매출</span><span>1,800만 원</span></div>
            <div><span>매출총이익률</span><span>25%</span></div>
          </div>
          <p class="half-note">시범 라인 실측치임. 상업 공장 수치는 가동률과 원료 단가에 따라 달라짐</p>
        </div>
      </div>
      <div class="ratio" id="u-ratio"></div>
    </div>
  </div>
  <div class="bar bot"><div class="src">출처: 울산 시범 라인 2026년 4~9월 실측, A와 B 모두 투입 1톤 기준 매출총이익(영업이익 아님)</div><div class="reel"><span class="reel-name">SOLBIT · VISION 2036</span></div></div>
</section>

<!-- ===================== 08 편집 타임라인 로드맵 ===================== -->
<section class="slide wide" data-sc="5">
  <div class="bar top"><div class="slug"><span class="sc"></span><span class="sct"></span></div></div>
  <div class="pic">
    <div class="hd">
      <h2 class="hl" data-hd="title">공장 3곳을 2년 간격으로 건설해 2033년 처리 능력 4.5만 톤을 확보함</h2>
      <p class="sub" data-hd="sub">공장별 건설과 가동 일정, 누적 처리 능력(만 톤, 2027~2036년)</p>
    </div>
    <div class="stage" data-hd="body"><svg class="full" id="c-time" viewBox="0 0 1408 513" aria-label="실행 타임라인"></svg></div>
  </div>
  <div class="bar bot"><div class="src">출처: 솔빛머티리얼즈 공장 건설 기본계획, 2026년 11월</div><div class="reel"><span class="reel-name">SOLBIT · VISION 2036</span></div></div>
</section>

<!-- ===================== 09 누적 영역: 2036 매출 ===================== -->
<section class="slide wide" data-sc="5">
  <div class="bar top"><div class="slug"><span class="sc"></span><span class="sct"></span></div></div>
  <div class="pic">
    <div class="hd">
      <h2 class="hl" data-hd="title">2036년 목표 매출 1조 2,000억 원의 60%는 공장 매출임</h2>
      <p class="sub" data-hd="sub">2026년 대비 2036년 매출 증감 요인(억 원)</p>
    </div>
    <div class="stage" data-hd="body"><svg class="full" id="c-plan" viewBox="0 0 1408 513" aria-label="2026년에서 2036년까지 매출 증감 브리지"></svg></div>
  </div>
  <div class="bar bot"><div class="src">출처: 솔빛머티리얼즈 10개년 재무계획(기준안), 2026년 11월</div><div class="reel"><span class="reel-name">SOLBIT · VISION 2036</span></div></div>
</section>

<!-- ===================== 10 엔드 크레딧: 요청과 다음 단계 ===================== -->
<section class="slide wide" data-sc="6">
  <div class="bar top"><div class="slug"><span class="sc"></span><span class="sct"></span></div></div>
  <div class="pic">
    <div class="hd">
      <h2 class="hl" data-hd="title">2027년 3월까지 공동투자 1,600억 원 확정을 요청함</h2>
      <p class="sub" data-hd="sub">착공까지 남은 기간과 다음 단계 일정(2026년 12월~2027년 6월)</p>
    </div>
    <div class="stage" data-hd="body">
      <!-- 카운트다운 띠: 칸 수 = 첫 단계 달부터 착공 달까지의 개월 수(DATA.roll 첫 행과 마지막 행에서 계산), 제논 칸 = 요청 기한 달 -->
      <div class="count-box">
        <div class="caps">COUNTDOWN · 착공까지</div>
        <div class="cd-num"><b id="cd-left"></b><small>개월</small></div>
        <div class="cd-strip" id="cd-strip"></div>
        <div class="cd-lab" id="cd-lab"></div>
        <div class="cd-end" id="cd-end"></div>
      </div>
      <div class="roll">
        <div class="caps roll-title">NEXT STEPS · 다음 단계</div>
        <div class="roll-axis"></div>
        <div id="roll"></div>
      </div>
    </div>
  </div>
  <div class="bar bot"><div class="src">문의: 솔빛머티리얼즈 전략기획실 · 파트너 실사 자료실 2026년 12월 개방</div><div class="reel"><span class="reel-name">SOLBIT · VISION 2036</span></div></div>
</section>

</div>
<script>
/* =========================================================
   DATA: 차트 숫자는 모두 여기서 고친다. 슬라이드 사이 숫자 일치 확인 필수.
   ========================================================= */
/* 지원 범위: scenes 3~6개(장면 번호, 02 프레임 열 수, 발표 시간 눈금이 모두 자동. 7개 이상이면 이웃 장면을 묶어 6개로 줄임),
   한 장면은 1~2장. 3장 이상 이어지면 장면을 둘로 나눔(이 샘플의 베팅과 로드맵),
   revenue 4~8개, waste 4~8개 시점, funding 2~4개, timeline 트랙 2~4개·기간 5~12년, plan 시점 2개 이상(브리지는 첫 해와 끝 해),
   roll 3~6행(첫 행 = 지금, 마지막 행 = 착공. 카운트다운 칸 3~12개) */
/* scenes[].cap(프레임 아래 한 줄)은 선택. 비우면 숫자만 보임(기본).
   장면별 분 계획이 없으면 min을 비우는 것이 기본 경로임.
   scenes[].min을 하나라도 비우면 프레임의 분 표시, 02 발표 시간 띠를 모두 숨김(장면 번호는 유지) */
const DATA = {
  scenes: [ // 02 필름 스트립 + 발표 시간 띠 + 모든 장의 SC 번호 (min = 장면 길이, 분)
    { name:'10년 실적', num:'2,600', unit:'억 원', min:6 },
    { name:'시장 전망', num:'11.5', unit:'만 톤', min:8 },
    { name:'고객 요구', num:'83', unit:'%', min:6 },
    { name:'투자 계획', num:'5,400', unit:'억 원', min:8, key:true },
    { name:'로드맵', num:'4.5', unit:'만 톤', min:8 },
    { name:'요청', num:'1,600', unit:'억 원', min:6 }
  ],
  revenue: { years:[2016,2018,2020,2022,2024,2026], v:[40,180,520,1100,1900,2600] },          // 억 원
  waste: { years:[2026,2028,2030,2032,2034,2036], gen:[1.8,3.4,7.2,11.6,16.8,21.0], cap:[4.0,5.5,7.0,8.0,8.8,9.5], own:4.5 }, // 만 톤. cap = 국내 전체 처리 능력(솔빛 공장 own 포함)
  interview: { total:18, yes:15, seg:[ { k:'완성차', yes:8, total:9 }, { k:'셀 제조사', yes:7, total:9 } ] }, // seg 합계 = total, yes와 같아야 함 // total 6~24는 점, 25 이상이면 비율 막대로 자동 전환
  funding: [ // 억 원, 합계 5,400
    { k:'자체 현금', v:2600, cls:'d', note:'2027~2032년 기존 사업 영업현금흐름 예상분 재투자' },
    { k:'파트너 공동투자', v:1600, cls:'a', note:'완성차·셀 제조사 전략 투자, 원료 우선 공급권 연계', key:true },
    { k:'차입', v:1200, cls:'d2', note:'정책금융 시설자금, 공장 담보' }
  ],
  cashFlow: { period:'2027~2032년', total:3000, undrawn:600 }, // 억 원. 자체 현금 비중과 여유 재원을 JS가 계산(재무계획 기준안)
  unit: { now:72, hub:450 },   // 투입 폐배터리 1톤당 매출총이익, 만 원 (600×12%, 1,800×25%)
  timeline: { start:2027, end:2037, now:'현재 2026.12', tracks:[ // 공장 1곳 = 트랙 1개. 클립 = [시작, 끝, 제목, 보조, 목표 여부]
    { id:'P1', name:'울산 1호', clips:[[2027.5,2029.25,'건설','2027.06 착공'],[2029.25,2037,'가동, 누적 1.5만 톤','2029년 가동']] },
    { id:'P2', name:'새만금 2호', clips:[[2029.25,2031.25,'건설','2029 착공'],[2031.25,2037,'가동, 누적 3.0만 톤','2031년 가동']] },
    { id:'P3', name:'포항 3호', clips:[[2031.25,2033.25,'건설','2031 착공'],[2033.25,2037,'가동, 누적 4.5만 톤','2036년 가동률 89%',true]] }
  ], note:'장기 공급 계약 목표: 2027년 3곳, 2030년 누적 6곳, 2034년 누적 10곳(완성차·셀 제조사)' },
  plan: { years:[2026,2028,2030,2032,2034,2036], base:[2600,3300,3400,3600,4000,4800], plant:[0,0,1200,3300,5400,7200] }, // 억 원
  plantMath: { tons:4.0, perTon:1800, util:89, sens:20 }, // 2036년 공장 처리량(만 톤) × 톤당 매출(만 원) = 7,200억 원. sens = 톤당 가격 민감도 ±%
  plantAssume: ['원료는 장기 공급 계약 고객사의 회수분임', '2034년까지 누적 10곳 계약을 전제로 함', '기존 블랙매스 매출과 중복 집계하지 않음'],
  roll: [
    ['2026.12','파트너 실사 자료실 개방'],
    ['2027.01','완성차·셀 제조사 3곳과 장기 공급 조건 협의'],
    ['2027.03','공동투자 1,600억 원 확정', true],
    ['2027.04','울산 1호 공장 시공사 선정'],
    ['2027.06','울산 1호 공장 착공']
  ]
};

const fmt = n => n.toLocaleString('ko-KR');
const rad = d => (d - 90) * Math.PI / 180;
const pt = (cx, cy, r, d) => [cx + r * Math.cos(rad(d)), cy + r * Math.sin(rad(d))];
function arc(cx, cy, r0, r1, a0, a1) { // 도넛 조각 (a는 12시 기준 시계 방향 각도)
  const big = (a1 - a0) > 180 ? 1 : 0;
  const [x0, y0] = pt(cx, cy, r1, a0), [x1, y1] = pt(cx, cy, r1, a1);
  const [x2, y2] = pt(cx, cy, r0, a1), [x3, y3] = pt(cx, cy, r0, a0);
  return `M${x0} ${y0}A${r1} ${r1} 0 ${big} 1 ${x1} ${y1}L${x2} ${y2}A${r0} ${r0} 0 ${big} 0 ${x3} ${y3}Z`;
}
function wedge(cx, cy, r, a0, a1) {
  if (a1 - a0 >= 359.9) return `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
  const [x0, y0] = pt(cx, cy, r, a0), [x1, y1] = pt(cx, cy, r, a1);
  return `M${cx} ${cy}L${x0} ${y0}A${r} ${r} 0 ${(a1 - a0) > 180 ? 1 : 0} 1 ${x1} ${y1}Z`;
}
/* 시그니처: 리더 다이얼 골격 (바깥 눈금 링 + 십자선 + 겹원) */
function dialFrame(cx, cy, r, ticks) {
  let s = `<circle cx="${cx}" cy="${cy}" r="${r}" class="nofill s-line" stroke-width="1.5"/>`;
  s += `<circle cx="${cx}" cy="${cy}" r="${r * 0.62}" class="nofill s-line" stroke-width="1"/>`;
  s += `<line x1="${cx - r - 14}" y1="${cy}" x2="${cx + r + 14}" y2="${cy}" class="s-line" stroke-width="1"/>`;
  s += `<line x1="${cx}" y1="${cy - r - 14}" x2="${cx}" y2="${cy + r + 14}" class="s-line" stroke-width="1"/>`;
  for (let i = 0; i < ticks; i++) {
    const long = i % (ticks / 12) === 0;
    const [x0, y0] = pt(cx, cy, r + 4, i * 360 / ticks), [x1, y1] = pt(cx, cy, r + (long ? 16 : 9), i * 360 / ticks);
    s += `<line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y1}" class="${long ? 's-mut' : 's-line'}" stroke-width="${long ? 2 : 1.2}"/>`;
  }
  return s;
}

/* 01 표지 다이얼: 10 = 2036년까지 남은 햇수, 쐐기 = 10년 중 첫 1년 */
(function () {
  const cx = 280, cy = 280, r = 250;
  let s = dialFrame(cx, cy, r, 120);
  s += `<path d="${arc(cx, cy, r * 0.62, r - 2, 0, 36)}" class="f-soft"/>`;
  const [ix, iy] = pt(cx, cy, r * 0.62, 36), [hx, hy] = pt(cx, cy, r, 36);
  s += `<line x1="${ix}" y1="${iy}" x2="${hx}" y2="${hy}" class="s-acc" stroke-width="3"/>`;
  s += `<circle cx="${hx}" cy="${hy}" r="7" class="f-acc"/>`;
  s += `<text x="${cx}" y="${cy + 70}" text-anchor="middle" class="t-ink t-num" font-size="210" font-weight="300">10</text>`;
  s += `<text x="${cx}" y="${cy + 118}" text-anchor="middle" class="t-mut t-mono" font-size="19" letter-spacing="2">YEARS · 2027 ~ 2036</text>`;
  document.getElementById('dial-cover').innerHTML = s;
})();

/* 02 필름 스트립 + 발표 시간 막대: 프레임 열 수 = 장면 수, 막대 조각 폭 = 장면 분 / 전체 분 × 100%, 눈금 = 누적 분 */
(function () {
  const sc = DATA.scenes, n = sc.length, pad = x => String(x).padStart(2, '0'), hasMin = sc.every(f => typeof f.min === 'number');
  const fr = document.getElementById('frames');
  fr.style.gridTemplateColumns = `repeat(${n},1fr)`;
  fr.innerHTML = sc.map((f, i) =>
    `<div class="frame${f.key ? ' key' : ''}"><div class="fr-top"><span>SC.${pad(i + 1)}</span><span>${hasMin ? f.min + '분' : ''}</span></div>
     <div class="fr-name">${f.name}</div><div class="fr-num">${f.num}<small>${f.unit}</small></div>${f.cap ? `<div class="fr-cap">${f.cap}</div>` : ''}</div>`).join('');
  document.getElementById('pro-sct').textContent = `발표 항목 ${n}개`;
  if (!hasMin) { document.querySelector('.runtime').style.display = 'none'; return; }
  const total = sc.reduce((a, f) => a + f.min, 0);
  document.getElementById('rt-title').textContent = `발표 시간 ${total}분, 막대 폭은 항목별 시간에 비례`;
  document.getElementById('rt-bar').innerHTML = sc.map(f => `<span class="${f.key ? 'key' : ''}" style="flex:${f.min}"></span>`).join('');
  let acc = 0, labs = [];
  sc.forEach(f => { labs.push(acc); acc += f.min; }); labs.push(acc);
  document.getElementById('rt-lab').innerHTML = labs.map(m => `<span style="left:${m / total * 100}%">${m}분</span>`).join('');
})();

/* 03 연도별 매출 막대: y = 400 − v × k, k = 338 / 최댓값 (2,600억 원 → 높이 338), 칸 폭 = 1024 / 막대 수 */
(function () {
  const d = DATA.revenue, W = 1024, base = 400, k = 338 / Math.max(...d.v), slot = W / d.v.length, bw = Math.min(96, slot * 0.6);
  let s = `<line x1="0" y1="${base}" x2="${W}" y2="${base}" class="s-data" stroke-width="1.5"/>`;
  s += `<text x="0" y="20" class="t-mut" font-size="16">단위: 억 원</text>`;
  d.v.forEach((v, i) => {
    const last = i === d.v.length - 1, x = slot * i + (slot - bw) / 2, h = v * k;
    s += `<rect x="${x}" y="${base - h}" width="${bw}" height="${h}" class="${last ? 'f-acc' : 'f-data'}"/>`;
    s += `<text x="${x + bw / 2}" y="${base - h - 14}" text-anchor="middle" class="${last ? 't-acc' : 't-ink'} t-num" font-size="${last ? 34 : 24}" font-weight="500">${fmt(v)}</text>`;
    s += `<text x="${x + bw / 2}" y="${base + 34}" text-anchor="middle" class="t-mut t-mono" font-size="19">${d.years[i]}</text>`;
  });
  document.getElementById('c-rev').innerHTML = s;
})();

/* 04 폐배터리 발생량 vs 처리 능력: x = 70 + 1050 × i / (n − 1), y = 400 − v × k,
   k = 360 / 축 최댓값, 축 최댓값 = 최댓값을 5 단위로 올림 (21 → 25, k = 14.4) */
(function () {
  const d = DATA.waste, X0 = 70, X1 = 1120, base = 400, n = d.gen.length;
  const vmax = Math.ceil(Math.max(...d.gen, ...d.cap) / 5) * 5, k = 360 / vmax, step = vmax > 20 ? 10 : 5;
  const X = i => X0 + (X1 - X0) * i / (n - 1), Y = v => base - v * k;
  let s = `<text x="0" y="20" class="t-mut" font-size="16">단위: 만 톤</text>`;
  Array.from({ length: Math.floor(vmax / step) + 1 }, (_, j) => j * step).forEach(v => {
    s += `<line x1="${X0}" y1="${Y(v)}" x2="${X1}" y2="${Y(v)}" class="${v ? 's-line' : 's-data'}" stroke-width="${v ? 1 : 1.5}"/>`;
    s += `<text x="${X0 - 14}" y="${Y(v) + 6}" text-anchor="end" class="t-mut t-mono" font-size="19">${v}</text>`;
  });
  // 교차점 (선형 보간)
  let ci = 0; while (ci < n - 1 && !(d.gen[ci] <= d.cap[ci] && d.gen[ci + 1] > d.cap[ci + 1])) ci++;
  const g0 = d.gen[ci] - d.cap[ci], g1 = d.gen[ci + 1] - d.cap[ci + 1], t = -g0 / (g1 - g0);
  const cx = X(ci) + (X(ci + 1) - X(ci)) * t, cy = Y(d.cap[ci] + (d.cap[ci + 1] - d.cap[ci]) * t);
  // 부족분 면
  let poly = `${cx},${cy} `;
  for (let i = ci + 1; i < n; i++) poly += `${X(i)},${Y(d.gen[i])} `;
  for (let i = n - 1; i > ci; i--) poly += `${X(i)},${Y(d.cap[i])} `;
  s += `<polygon points="${poly}" class="f-soft"/>`;
  const line = arr => arr.map((v, i) => `${X(i)},${Y(v)}`).join(' ');
  s += `<polyline points="${line(d.cap)}" class="nofill s-data" stroke-width="3"/>`;
  s += `<polyline points="${line(d.gen)}" class="nofill s-ink" stroke-width="3"/>`;
  d.years.forEach((y, i) => s += `<text x="${X(i)}" y="${base + 34}" text-anchor="middle" class="t-mut t-mono" font-size="19">${y}</text>`);
  // 교차 표시
  s += `<line x1="${cx}" y1="${cy}" x2="${cx}" y2="${base}" class="s-mut" stroke-width="1" stroke-dasharray="4 5"/>`;
  s += `<circle cx="${cx}" cy="${cy}" r="8" class="f-ink s-pic" stroke-width="3"/>`;
  s += `<text x="${cx - 16}" y="${cy - 22}" text-anchor="end" class="t-ink" font-size="18" font-weight="600">${Math.round(d.years[ci] + (d.years[ci + 1] - d.years[ci]) * t)}년 역전</text>`;
  // 끝값과 부족분 브래킷
  const yg = Y(d.gen[n - 1]), yc = Y(d.cap[n - 1]);
  s += `<circle cx="${X1}" cy="${yg}" r="7" class="f-ink"/><circle cx="${X1}" cy="${yc}" r="7" class="f-data"/>`;
  s += `<text x="${X1 + 26}" y="${yg + 7}" class="t-ink" font-size="19">발생량 <tspan class="t-num" font-size="26" font-weight="500">${d.gen[n - 1]}</tspan>만 톤</text>`;
  s += `<text x="${X1 + 26}" y="${yc + 7}" class="t-mut" font-size="19">처리 능력 <tspan class="t-num" font-size="26" font-weight="500">${d.cap[n - 1]}</tspan>만 톤</text>`;
  if (d.own) s += `<text x="${X1 + 26}" y="${yc + 36}" class="t-mut" font-size="19">솔빛 ${d.own}만 톤 포함</text>`;
  s += `<line x1="${X1 + 12}" y1="${yg + 14}" x2="${X1 + 12}" y2="${yc - 14}" class="s-acc" stroke-width="3"/>`;
  const gap = Math.round((d.gen[n - 1] - d.cap[n - 1]) * 10) / 10;
  s += `<text x="${X1 + 26}" y="${(yg + yc) / 2 - 4}" class="t-acc" font-size="19">부족분</text>`;
  s += `<text x="${X1 + 26}" y="${(yg + yc) / 2 + 40}" class="t-acc t-num" font-size="50" font-weight="500">${gap}<tspan font-size="20" class="t-acc" style="font-family:var(--f-sans)"> 만 톤</tspan></text>`;
  document.getElementById('c-waste').innerHTML = s;
})();

/* 05 인터뷰 점 */
(function () {
  const iv = DATA.interview, el = document.getElementById('dots');
  document.getElementById('dots-n').textContent = `${iv.yes} / ${iv.total}`;
  document.getElementById('dots-seg').textContent = (iv.seg || []).map(g => `${g.k} ${g.total}곳 중 ${g.yes}곳`).join(', ');
  if (iv.total <= 24) el.innerHTML = Array.from({ length: iv.total }, (_, i) => `<i class="${i < iv.yes ? 'on' : ''}"></i>`).join('');
  else { el.className = 'ratio-bar'; el.innerHTML = `<span class="on" style="flex:${iv.yes}"></span><span class="off" style="flex:${iv.total - iv.yes}"></span>`; } // 폭 = 응답 수 비율
})();

/* 06 조달 누적 막대 + 원장 열: 조각 폭과 열 폭 = 금액 / 합계 × 100% */
(function () {
  const F = DATA.funding, tot = F.reduce((a, f) => a + f.v, 0);
  document.getElementById('fund-tot').textContent = fmt(tot);
  document.getElementById('fund-per').textContent = `공장 1곳당 ${fmt(Math.round(tot / 3))}억 원`;
  document.getElementById('fund-bar').innerHTML = F.map(f => `<span class="${f.cls}" style="flex:${f.v} 1 0"></span>`).join('');
  const cols = document.getElementById('fund-cols');
  cols.style.gridTemplateColumns = F.map(f => `${f.v}fr`).join(' ');
  cols.innerHTML = F.map(f =>
    `<div class="fc${f.key ? ' key' : ''}"><div class="fc-name">${f.k} · ${Math.round(f.v / tot * 100)}%</div>
     <div class="fc-val">${fmt(f.v)}<small>억 원</small></div><div class="fc-note">${f.note}</div></div>`).join('');
  const cf = DATA.cashFlow, own = (F.find(f => f.k === '자체 현금') || F[0]).v;
  document.getElementById('fund-foot').innerHTML =
    `자체 현금 근거: ${cf.period} 기존 사업 영업현금흐름 누적 예상 ${fmt(cf.total)}억 원의 ${Math.round(own / cf.total * 100)}%를 배정함<br>` +
    `<span class="hr">여유 재원: 잔여 ${fmt(cf.total - own)}억 원과 미사용 차입 한도 ${fmt(cf.undrawn)}억 원으로 유지 투자, 세금, 배당을 충당함</span>`;
})();

/* 07 분할 화면: 막대 폭 = 값 / 큰 값 × 100% */
(function () {
  const u = DATA.unit;
  document.getElementById('u-now').innerHTML = `${u.now}<small>만 원</small>`;
  document.getElementById('u-hub').innerHTML = `${u.hub}<small>만 원</small>`;
  document.getElementById('b-now').style.width = (u.now / u.hub * 100) + '%';
  document.getElementById('b-hub').style.width = '100%';
  document.getElementById('u-ratio').textContent = `× ${(u.hub / u.now).toFixed(2)}`;
})();

/* 08 편집 타임라인: x = 220 + (연도 − 시작) × 1188 / (끝 − 시작), 트랙 y = 70 + i × 트랙 간격,
   트랙 간격 = 340 / 트랙 수, 클립 높이 = 간격 − 20 (viewBox 1408 x 513). 트랙에 넣지 않은 보조 일정은 timeline.note 한 줄로 아래에 적음 */
(function () {
  const T = DATA.timeline, X0 = 220, X1 = 1408, py = (X1 - X0) / (T.end - T.start), X = y => X0 + (y - T.start) * py;
  let s = '';
  for (let y = T.start; y < T.end; y++) {
    s += `<line x1="${X(y)}" y1="14" x2="${X(y)}" y2="48" class="s-mut" stroke-width="1.5"/>`;
    s += `<text x="${X(y) + 8}" y="34" class="t-ink2 t-mono" font-size="20">${y}</text>`;
    for (let q = 1; q < 4; q++) s += `<line x1="${X(y + q / 4)}" y1="40" x2="${X(y + q / 4)}" y2="48" class="s-data" stroke-width="1"/>`;
  }
  s += `<line x1="${X0}" y1="48" x2="${X1}" y2="48" class="s-data" stroke-width="1"/>`;
  T.tracks.forEach((tr, i) => {
    const gap = 340 / T.tracks.length, y = 70 + i * gap, h = gap - 20;
    s += `<rect x="0" y="${y}" width="200" height="${h}" class="f-film"/>`;
    s += `<text x="18" y="${y + h / 2 - 8}" class="t-mut t-mono" font-size="17">${tr.id}</text>`;
    s += `<text x="18" y="${y + h / 2 + 24}" class="t-ink" font-size="24" font-weight="500">${tr.name}</text>`;
    tr.clips.forEach(c => {
      const x = X(c[0]) + 3, w = X(c[1]) - X(c[0]) - 6, goal = c[4];
      s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" class="f-film ${goal ? 's-acc' : 's-line'}" stroke-width="${goal ? 2.5 : 1}"/>`;
      s += `<text x="${x + 22}" y="${y + h / 2 - 6}" class="${goal ? 't-acc' : 't-ink'}" font-size="25" font-weight="600">${c[2]}</text>`;
      s += `<text x="${x + 22}" y="${y + h / 2 + 26}" class="t-mut" font-size="20">${c[3]}</text>`;
    });
  });
  s += `<line x1="${X0}" y1="44" x2="${X0}" y2="414" class="s-ink" stroke-width="2"/>`;
  s += `<path d="M${X0 - 8} 44L${X0 + 8} 44L${X0} 56Z" class="f-ink"/>`;
  s += `<text x="${X0 - 10}" y="440" text-anchor="end" class="t-ink" font-size="19">${T.now}</text>`;
  if (T.note) s += `<line x1="0" y1="462" x2="1408" y2="462" class="s-line" stroke-width="1"/><text x="0" y="498" class="t-ink2" font-size="20">${T.note}</text>`;
  document.getElementById('c-time').innerHTML = s;
})();

/* 09 매출 브리지(첫 해 → 끝 해): y = 440 − v × k, k = 380 / 끝 해 합계 (1조 2,000억 원 → 높이 380),
   칸 폭 = 940 / 4, 떠 있는 막대는 앞 막대 꼭대기에서 시작 */
(function () {
  const d = DATA.plan, L = d.years.length - 1, base = 440, W = 940, slot = W / 4, bw = 132;
  const start = d.base[0] + d.plant[0], dBase = d.base[L] - d.base[0], dPlant = d.plant[L] - d.plant[0], end = d.base[L] + d.plant[L];
  const k = 380 / Math.max(end, start), Y = v => base - v * k, share = Math.round(d.plant[L] / end * 100);
  const bars = [
    { lab:`${d.years[0]}년 매출`, cap:'기준점', from:0, to:start, cls:'f-data', t:'t-ink' },
    { lab:'기존 사업 성장', cap:`연 ${((Math.pow(d.base[L] / d.base[0], 1 / (d.years[L] - d.years[0])) - 1) * 100).toFixed(1)}% 성장 전망`, from:start, to:start + dBase, cls:'f-data2 s-data', t:'t-ink', plus:true },
    { lab:'통합 재생 공장', cap:`증가분의 ${Math.round(dPlant / (dBase + dPlant) * 100)}%`, from:start + dBase, to:end, cls:'f-acc', t:'t-acc', plus:true }
  ];
  let s = `<text x="0" y="20" class="t-mut" font-size="16">단위: 억 원</text>`;
  s += `<line x1="0" y1="${base}" x2="${W}" y2="${base}" class="s-data" stroke-width="1.5"/>`;
  bars.forEach((b, i) => {
    const x = slot * i + (slot - bw) / 2, v = b.to - b.from;
    s += `<rect x="${x}" y="${Y(b.to)}" width="${bw}" height="${v * k}" class="${b.cls}" stroke-width="1"/>`;
    s += `<text x="${x + bw / 2}" y="${Y(b.to) - 14}" text-anchor="middle" class="${b.t} t-num" font-size="28" font-weight="500">${b.plus ? '+' : ''}${fmt(v)}</text>`;
    s += `<line x1="${x + bw}" y1="${Y(b.to)}" x2="${x + slot + bw}" y2="${Y(b.to)}" class="s-mut" stroke-width="1" stroke-dasharray="4 5"/>`;
    s += `<text x="${x + bw / 2}" y="${base + 30}" text-anchor="middle" class="t-ink" font-size="18">${b.lab}</text>`;
    s += `<text x="${x + bw / 2}" y="${base + 56}" text-anchor="middle" class="${b.t === 't-acc' ? 't-acc' : 't-mut'}" font-size="19">${b.cap}</text>`;
  });
  // 끝 해 합계 막대: 아래 기존 사업, 위 공장 매출
  const x = slot * 3 + (slot - bw) / 2;
  s += `<rect x="${x}" y="${Y(d.base[L])}" width="${bw}" height="${d.base[L] * k}" class="f-data"/>`;
  s += `<rect x="${x}" y="${Y(end)}" width="${bw}" height="${d.plant[L] * k}" class="f-soft s-acc" stroke-width="2"/>`;
  s += `<text x="${x + bw / 2}" y="${Y(end) - 14}" text-anchor="middle" class="t-ink t-num" font-size="30" font-weight="500">${fmt(end)}</text>`;
  s += `<text x="${x + bw / 2}" y="${Y(end) + d.plant[L] * k / 2 + 10}" text-anchor="middle" class="t-acc t-num" font-size="28" font-weight="500">${share}%</text>`;
  s += `<text x="${x + bw / 2}" y="${Y(d.base[L]) + d.base[L] * k / 2 + 10}" text-anchor="middle" class="t-ink t-num" font-size="26" font-weight="500">${100 - share}%</text>`;
  s += `<text x="${x + bw / 2}" y="${base + 30}" text-anchor="middle" class="t-ink" font-size="18">${d.years[L]}년 목표</text>`;
  s += `<text x="${x + bw / 2}" y="${base + 56}" text-anchor="middle" class="t-mut" font-size="19">위 공장, 아래 기존</text>`;
  // 오른쪽 산식과 가정
  const m = DATA.plantMath, R = 1010;
  s += `<line x1="${R - 30}" y1="60" x2="${R - 30}" y2="${base}" class="s-line" stroke-width="1"/>`;
  // 민감도: 공장 매출 = 처리량 × 톤당 가격 × (1 ± sens%), 총매출 = 기존 사업 + 공장 매출
  const pm = m.tons * m.perTon, lo = Math.round(pm * (1 - m.sens / 100)), hi = Math.round(pm * (1 + m.sens / 100));
  const jo = v => v >= 10000 ? `${Math.floor(v / 10000)}조${v % 10000 ? ' ' + fmt(v % 10000) + '억' : ''}` : `${fmt(v)}억`; // 10560 → 1조 560억
  s += `<text x="${R}" y="70" class="t-mut" font-size="19" letter-spacing="1">공장 매출 산식, ${d.years[L]}년</text>`;
  s += `<text x="${R}" y="114" class="t-ink" font-size="22"><tspan class="t-num" font-size="32" font-weight="500">${m.tons.toFixed(1)}</tspan>만 톤 × 톤당 <tspan class="t-num" font-size="32" font-weight="500">${fmt(m.perTon)}</tspan>만 원</text>`;
  s += `<text x="${R}" y="152" class="t-acc" font-size="22">= ${fmt(pm)}억 원, 가동률 ${m.util}%</text>`;
  s += `<text x="${R}" y="212" class="t-mut" font-size="19" letter-spacing="1">톤당 가격 ±${m.sens}% 민감도</text>`;
  s += `<text x="${R}" y="248" class="t-ink2" font-size="19">공장 매출 ${fmt(lo)}~${fmt(hi)}억 원</text>`;
  s += `<text x="${R}" y="280" class="t-ink2" font-size="19">총매출 ${jo(d.base[L] + lo)}~${jo(d.base[L] + hi)} 원</text>`;
  s += `<text x="${R}" y="340" class="t-mut" font-size="19" letter-spacing="1">원료 가정</text>`;
  DATA.plantAssume.forEach((t, i) =>
    s += `<text x="${R}" y="${376 + i * 32}" class="t-ink2" font-size="19">${t}</text>`);
  document.getElementById('c-plan').innerHTML = s;
})();

/* 10 카운트다운 띠 + 엔드 크레딧: 칸 수 = 첫 행 달부터 마지막 행(착공) 달까지 개월 수, 제논 칸 = 요청(key) 행의 달 */
(function () {
  const R = DATA.roll, ym = t => { const [y, m] = t.split('.').map(Number); return y * 12 + (m - 1); };
  const t0 = ym(R[0][0]), t1 = ym(R[R.length - 1][0]), n = t1 - t0, keyRow = R.find(r => r[2]);
  const keyM = keyRow ? ym(keyRow[0]) : -1;
  document.getElementById('cd-left').textContent = n;
  const cols = `repeat(${n},1fr)`;
  const strip = document.getElementById('cd-strip'), lab = document.getElementById('cd-lab');
  strip.style.gridTemplateColumns = cols; lab.style.gridTemplateColumns = cols;
  strip.innerHTML = Array.from({ length: n }, (_, i) => `<i class="${t0 + i === keyM ? 'key' : ''}"></i>`).join('');
  lab.innerHTML = Array.from({ length: n }, (_, i) => `<span class="${t0 + i === keyM ? 'key' : ''}">${(t0 + i) % 12 + 1}월</span>`).join('');
  document.getElementById('cd-end').textContent = `한 칸 = 1개월, 청백색 칸 = 투자 확정 기한, 띠 끝 = ${R[R.length - 1][0]} 착공, 자금 확정이 착공의 선행 조건`;
  document.getElementById('roll').innerHTML = R.map(r => `<div class="roll-row${r[2] ? ' key' : ''}"><span class="d">${r[0]}</span><span class="w">${r[1]}</span></div>`).join('');
})();

/* =========================================================
   내비게이션 + 쪽 번호 + 크롬 미니 다이얼(쐐기 = 진행률)
   ========================================================= */
(function () {
  const frame = document.querySelector('.sl-frame');
  const slides = Array.from(document.querySelectorAll('.slide'));
  const n = slides.length, pad = x => String(x).padStart(2, '0');
  let cur = Math.max(0, slides.findIndex(s => s.classList.contains('active')));
  /* 장면 번호: data-sc = 장면 순번(1부터). 장면 시작 분 = 앞 장면 min의 합,
     타임코드와 쪽 번호는 표시하지 않음 */
  const SC = DATA.scenes, starts = []; SC.reduce((a, f, i) => (starts[i] = a, a + f.min), 0);
  const hasMin = SC.every(f => typeof f.min === 'number');
  const seen = {};
  slides.forEach(s => { const k = s.dataset.sc; if (k) seen[k] = (seen[k] || 0) + 1; });
  const idx = {};
  slides.forEach(s => {
    const k = s.dataset.sc;
    if (k) {
      const i = +k - 1, f = SC[i], j = idx[k] = (idx[k] || 0) + 1;
      s.querySelector('.sc').textContent = `SC.${pad(+k)}`;
      s.querySelector('.sct').textContent = f ? f.name : '';
    }
  });
  function showSlide(i) {
    cur = Math.max(0, Math.min(n - 1, i));
    slides.forEach((s, k) => s.classList.toggle('active', k === cur));
  }
  window.showSlide = showSlide;
  document.addEventListener('keydown', e => {
    const t = e.target;
    if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (['ArrowRight', 'PageDown', ' ', 'Spacebar'].includes(e.key)) { e.preventDefault(); showSlide(cur + 1); }
    else if (['ArrowLeft', 'PageUp'].includes(e.key)) { e.preventDefault(); showSlide(cur - 1); }
    else if (e.key === 'Home') { e.preventDefault(); showSlide(0); }
    else if (e.key === 'End') { e.preventDefault(); showSlide(n - 1); }
  });
  frame.addEventListener('click', e => {
    if (e.target.closest('.sl-fs, a, button, input, select, textarea, [data-interactive]')) return;
    const r = frame.getBoundingClientRect();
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
