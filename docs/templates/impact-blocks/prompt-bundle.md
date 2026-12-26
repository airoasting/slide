# ESG 성과 보고서 슬라이드 프롬프트

## 0. 이 문서를 받았을 때 먼저 할 일

이 문서 하나에 `ESG 성과 보고서` 템플릿으로 슬라이드를 만드는 데 필요한 것이 모두 들어 있다. §1부터는 규칙이고, 실제 디자인은 부록 A의 원본 HTML이다. 다른 파일이나 URL을 찾지 않는다.

1. 덱은 부록 A의 HTML을 복제해서 만든다. 바꾸는 것은 텍스트, 숫자, 차트 값, 슬라이드 수다. `<style>`의 CSS, 클래스 이름, 장식 요소, 스크립트는 그대로 둔다.
2. 본문 규칙만 보고 CSS를 새로 쓰지 않는다. 본문에는 클래스 이름만 있고, 그 모양을 그리는 CSS는 부록 A에만 있다.
3. 본문에서 말하는 "템플릿 HTML", "사용자가 준 HTML", "URL"은, 사용자가 따로 주지 않았다면 부록 A를 뜻한다. 자연어 브리프만 받아도 부록 A에서 출발한다.
4. 이미 만든 다른 덱을 이 디자인으로 바꿔 달라는 요청이면, 그 덱의 HTML 구조를 재사용하지 않는다. 제목, 숫자, 출처 같은 내용만 뽑아 부록 A의 레이아웃에 다시 채운다.
5. 템플릿에 없는 레이아웃이 필요하면 본문의 확장 규칙대로, 부록 A의 CSS 변수와 클래스 문법으로 만든다. 다른 디자인을 들여오지 않는다.
6. 산출물은 HTML 한 파일이 기본이다. 사용자가 PPTX나 파워포인트를 명시할 때만 본문의 PPTX 규칙을 따른다.
7. 슬라이드는 16:9다. 부록 A는 모든 내용을 16:9 무대(`<div class="sl-frame">`) 안에 두고, 창 비율이 달라도 무대 바깥은 검정으로 칠한다. 이 무대와 우측 하단 조작 바(`.sl-fs.sl-nav`: 이전, 쪽수, 다음, 전체화면, F 키)를 그대로 둔다. 화면에서는 조작 바 코드가 모든 장을 16:9 칸에 세로로 쌓아 스크롤로 넘기게 하고, 전체화면에서 한 장씩 발표하게 한다. 새 덱도 `window.showSlide(i)`(0부터, 현재 장 번호를 갱신)를 두고, 한 장에 필요한 요소는 모두 그 장 안에 둔다. 새 슬라이드의 크기 단위는 창 기준인 vw, vh가 아니라 무대 기준인 cqw, cqh를 쓴다.
8. 헤드라인은 `~함`·`~임`으로 끝낸다(예: "2026년 1~8월 매출은 전년 대비 5.9% 증가함", "인건비 비중이 3분기 연속 하락함"). 본문 문장은 명사형 종결로 맞추되, `~함`·`~임`과 함께 동사와 형용사의 명사형 `~(으)ㅁ`(있음, 없음, 막음, 메움, 나눔)도 허용한다. 라벨과 카드 제목은 명사형으로 쓴다. 콘텐츠 장의 서브타이틀은 문장이 아니라 명사형이다. 무엇을, 어떤 단위로, 언제 기준으로 보여 주는지 적는다(예: "제품군별 3개년 기여 이익(억 원, 2026~2028년)"). "기여는 첫해 -12억 원임" 같은 문장은 서브타이틀에 두지 않고 콘텐츠 영역의 주석이나 요약 줄로 옮긴다. 헤드라인은 헤더 위쪽, 서브타이틀은 콘텐츠 영역 바로 위(1600×900 기준 44~52px 간격)에 두고, 헤드라인은 한 줄을 원칙으로 하고(넘치면 글자를 줄이지 말고 문장을 줄인다), 1600×900 기준 44~48px 굵게(700 이상) 쓴다. 서브타이틀은 22~26px, 굵기 700, 새로 짠 장에서는 덱의 본문 잉크색을 쓴다. 부록 A에 이미 있는 헤더는 색, 굵기, 간격을 그대로 쓴다. 서브타이틀이 헤드라인이나 콘텐츠의 제목(차트, 표, 카드 제목)과 같은 말을 되풀이하면 그 장은 예외로 서브타이틀을 두지 않는다(슬라이드에 data-hd-nosub, 헤드라인과 콘텐츠 위치는 그대로). 헤드라인 위치, 서브타이틀 위치, 콘텐츠 영역의 세로 시작선과 끝선은 덱 안의 모든 콘텐츠 장에서 같다. 표지의 덱 제목만은 문장이 아닌 명사구로 쓰고(예: "구매 혁신 전략"), 표지의 주장은 표지 부제에 둔다. 본문이나 부록 A의 예시가 `~습니다`로 되어 있어도 이 규칙을 따른다. 예외는 둘이다. 사용자가 `~습니다`를 명시할 때, 그리고 사람의 말(편지 본문, 직접 인용, 사과, 감사와 끝인사)이다. 사람의 말은 높임말 `~습니다`로 쓴다("감사함"이 아니라 "감사합니다"). 디자인이 가벼워도 문장은 임원에게 보고하는 전문적인 말투로 쓴다. 구어, 느낌표, 말장난, 감성 문구를 쓰지 않고, 대상과 수치와 비교 기준을 적는다.
9. 슬라이드 안에는 쪽 번호("04 / 10" 같은 것)와 장 번호를 두지 않는다. 쪽수는 화면 오른쪽 아래 조작 바에만 보인다. 타임코드, 버전 번호, 호수처럼 내용과 무관한 장식용 메타도 넣지 않는다. 다른 장을 가리킬 때는 장 이름을 쓴다.
10. 주석, 출처, 각주는 1600×900 기준 17px로 하고(부록 A의 크기를 그대로 쓴다. 굵기 400, 보조 회색), 그 밖의 읽는 글자는 라벨과 눈금까지 16px 이상이다. 자리가 모자라면 글자를 줄이지 말고 문구를 덜어 낸다. 글꼴은 Pretendard 하나다(`'Pretendard Variable', Pretendard, sans-serif`). 위계는 굵기와 크기로 만들고, 표와 지표의 숫자에는 `font-variant-numeric: tabular-nums`를 준다.
11. 회사 이름과 로고 자리에는 사용자의 회사를 넣는다. 부록 A에 나오는 회사와 부서 이름은 모두 지어낸 견본이므로 결과물에 남기지 않는다. `<title>`, 그림의 `aria-label`, 스크립트 안의 글자까지 찾아 바꾼다. 사용자가 자료를 주면서 회사 이름만 빠뜨렸으면 그 요소를 지우고, 주제만 주었을 때는 가상의 이름을 정해 넣는다. 본문에 이와 다른 말이 있어도 이 규칙을 따른다. 예시에 나오는 회사명, 인명, 숫자, 출처도 모두 사용자의 내용으로 바꾼다. 본문의 `{회사 이름}`은 이 자리를 뜻한다.
12. 사용자가 주제나 내용을 주지 않고 이 문서만 보냈으면 되묻기 전에, 이 템플릿이 맞는 상황으로 가상의 주제를 하나 정해 5장짜리 견본 덱을 먼저 만든다. 표지에 가안임을 밝힌다. 그다음 주제, 청중, 장수, 꼭 넣을 숫자를 알려 달라고 짧게 묻는다.
13. 사용자가 주제를 하나라도 주면 되묻지 말고 첫 답에서 완성된 HTML을 낸다. 본문의 "모호하면 한 번 되묻는다", "자료를 먼저 요청한다", "이런 발표에는 이 템플릿을 고르지 않는다"보다 이 규칙이 앞선다. 주제가 템플릿의 원래 쓰임과 다르거나 숫자가 적어도, 받은 내용으로 채울 수 있는 레이아웃을 골라 만들고 맞지 않는 장과 그 스크립트는 뺀다. 장은 `<section>`을 지워서 뺀다. 그 장의 그리기 함수는 그릴 자리가 없으면 스스로 건너뛰므로 그대로 두어도 된다. 함수를 지울 때는 그것을 부르는 줄도 함께 지우고, 다른 장이 함께 쓰는 함수인지 먼저 확인한다. 사용자가 숫자를 하나도 주지 않고 주제만 주었으면 가안으로 끝까지 채우고, 표지와 출처 줄에 가안이라고 적는다. 숫자를 일부라도 주었으면 주지 않은 숫자는 지어내지 않고 빼거나 "확인 필요"로 적는다. 본문이 다르게 말해도 이 기준을 따른다. 장수가 없으면 내용에 맞게 정한다. 더 받으면 좋은 자료는 HTML 뒤에 세 줄 안으로 적는다.
14. 결과를 한 번에 낼 분량이 걱정되면 쓰지 않는 슬라이드의 HTML은 뺀다. `<style>`과 스크립트는 줄이거나 "나머지는 같음"이라고 생략하지 않는다. 예외는 뺀 장에만 쓰던 그리기 함수, 그 호출, 쓰지 않는 `DATA` 항목이고, 이것은 분량을 줄이려고 함께 지울 수 있다. 여러 장이 함께 쓰는 함수는 남긴다. 답이 중간에 끊겨 이어 쓸 때는 앞 답의 마지막 글자 바로 다음 글자부터 쓴다. 이미 쓴 글자를 한 글자도 되풀이하지 않고, 인사말이나 코드 블록 표시도 새로 붙이지 않는다. 앞뒤 답을 그대로 이어 붙였을 때 한 파일이 되어야 한다. 파일을 다룰 수 있는 환경이면 부록 A를 파일로 저장한 뒤 고친다.
15. 덱의 언어는 사용자가 말한 언어를 따르고, 말하지 않았으면 사용자가 내용을 쓴 언어를 따른다. 이 문서가 한국어라는 까닭으로 한국어 덱을 내지 않는다. HTML 앞뒤의 설명도 같은 언어로 쓴다. 한국어가 아니면 다음을 지킨다.
   - 보이는 글을 모두 그 언어로 쓰고 `<html lang>`을 바꾼다. 스크립트가 만드는 조사, 날짜, 단위, 낱말(예: "부터", "개", "억 원", "목표")과 `<title>`, `aria-label`까지 바꾸고, 다 만든 뒤 한글이 한 글자라도 남았는지 찾아본다. 조사를 붙이는 함수는 빈 글자를 내게 한다. 그리기 함수 안에 박힌 `%p`는 영어 pp, 일본어 ポイント, 중국어 个百分点으로 바꾼다. 코드가 값과 단위를 붙여 쓰므로 영어 단위는 앞에 빈칸을 넣어 적는다(" min"). 조작 바의 말은 영어, 일본어, 중국어면 공용 코드가 바꾸므로 고치지 않는다.
   - `~함`·`~임`과 합니다체 규칙은 적용하지 않는다. 영어 헤드라인은 주어와 동사가 있는 짧은 문장(sentence case, 마침표 없음)으로, 일본어 보고서의 헤드라인은 체언이나 「〜した」「〜する」로 끝내고, 말하는 덱은 「です・ます」로 쓴다. 중국어 헤드라인은 주어와 동사가 있는 단정문으로 쓰고 끝에 마침표를 찍지 않으며 28자 안팎으로 맞춘다.
   - Pretendard에는 한자가 없다. `<html lang="ja">`나 `<html lang="zh-CN">`으로 바꾸면 공용 코드(`sl-lang`)가 글꼴, 줄바꿈, 조작 바의 말을 그 언어로 바꾼다. 일본어면 `<head>`에 `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;500;600;700;800&display=swap">`를, 중국어 간체면 `Noto+Sans+SC`로 같은 줄을 더한다. 영어는 Pretendard를 그대로 쓴다. 일본어 문장부호는 "、。（）：・〜"를 쓰고, 주와 출처는 「注：」「出典：」으로 적는다. 중국어 간체는 "，。（）：、"를 쓰고 「注：」「来源：」으로 적는다. 그리기 함수 안에 박힌 반각 쉼표와 괄호도 전각으로 바꾼다. Pretendard 하나만 쓰라는 규칙과 스크립트를 그대로 두라는 규칙보다 이 항목이 앞선다.
   - 사용자가 준 통화와 값을 지킨다. 환산을 청하지 않으면 통화를 바꾸지 않는다. 단위 이름을 바꾸면 값도 다시 계산한다(1,200억 원은 KRW 120 billion, 1,200億ウォン, 1,200亿韩元. 억은 중국어 亿, 만은 万이다. 3만 명은 30,000 people). 그림의 한 칸 값, 눈금, 최댓값도 새 단위에 맞춘다. 통화 기호는 값 앞에, 음수 부호 뒤에 붙인다(-$3.3M). 단위를 뒤에만 붙이는 함수는 앞말도 받게 고치고, 고치기 어려우면 단위를 비우고 부제에 "USD million"처럼 적는다. 백만을 m 하나로 줄이면 미터로 읽히므로 £110M처럼 쓴다. 숫자 옆 단위가 길면 이름 쪽으로 옮긴다.
   - 영어는 한국어보다 길다. 헤드라인은 65자 안으로 써야 원래 크기의 한 줄에 들어간다. 사용자가 더 긴 제목을 원하면 두 줄까지 쓰며, 공용 코드가 두 줄로 접고 모든 장의 제목 크기를 하나로 맞춘다. 이름표는 두세 낱말로 줄이고, 넘치면 글자를 작게 하지 말고 문구를 줄인다. 한 글자씩 세로로 쌓거나 낱말 중간에서 끊지 않는다. 항목 이름은 짧게 쓰고 정식 이름은 주석에 적는다. 코드가 항목 이름을 이어 만드는 헤드라인도 60자 안팎인지 보고, 넘으면 직접 쓴 짧은 문장으로 바꾼다. 일본어와 중국어의 숫자와 단위(6か月, 180万円, 45亿元)는 `white-space: nowrap`으로 묶는다. 화면을 볼 수 있으면 장마다 찍어 겹침과 잘림을 확인하고 고친 뒤에 낸다. 볼 수 없으면 가장 긴 이름표와 헤드라인을 먼저 줄인다.
16. 글자를 크게 해 달라고 하면 화면을 통째로 확대하지 않는다. 한 장의 항목 수를 절반으로 줄여 장을 나누고, 본문 24px 이상, 이름표와 표 20px 이상, 주석 18px 이상(1600×900 기준)으로 키운다. 그림 안 글자를 키우면 이름표가 이웃과 겹치지 않는지 다시 본다.
17. PPTX로 만들 때는 다음을 지킨다. (가) HTML 복제, 조작 바, `showSlide`, 무대 단위(cqw)처럼 웹에만 있는 규칙은 적용하지 않고 색, 배치, 문장, 숫자 규칙만 옮긴다. 13.333×7.5인치에서 1600×900 기준 1px은 0.6pt다. 본문에 pt가 없는 글자는 이 비율로 바꾸고, 어떤 글자도 10pt보다 작게 쓰지 않는다. (나) 막대, 선, 원처럼 파워포인트에 있는 차트는 편집할 수 있는 차트 개체로, 표는 표 개체로 넣는다. 표의 숫자는 오른쪽으로 맞추고, 행이나 열 이름에 단위가 있으면 값에는 단위를 되풀이하지 않는다. 막대는 `invertIfNegative`를 끄고 축은 0에서 시작한다. 템플릿만의 그림은 도형으로 그려 한 묶음으로 만들고 이름을 붙인다. 화면을 그림 한 장으로 넣지 않는다. (다) 제목은 제목 개체 틀에 넣고, 그림과 차트에는 대체 텍스트를 단다. 도형의 기본 그림자와 테두리를 끈다. (라) 글꼴은 라틴과 동아시아에 모두 Pretendard를 지정한다. 없는 PC에서는 다른 글꼴로 바뀌므로 글상자 폭을 15% 넉넉히 두고, 답변에 글꼴 설치나 "맑은 고딕"으로 바꾸는 방법을 한 줄로 알린다. 굵기 600 이상은 굵게, 500 이하는 보통으로 쓴다. (마) 자료가 없어 채울 수 없는 장은 빼고, 있는 장의 빈 값은 "자료 없음", 앞으로 정할 항목은 "확인 필요"로 적는다. (바) 저장한 뒤 PDF나 그림으로 바꿔 장마다 겹침, 잘림, 줄바꿈을 보고 고친다.
18. 숫자는 낼 때 한 번 더 맞춘다. (가) 같은 열, 같은 그림, 같은 지표의 소수 자릿수를 하나로 맞춘다. 6과 5.8이 함께 있으면 6.0과 5.8로 쓴다. 코드가 .0을 지우면 그 자리를 고친다. 제목에 쓴 숫자는 같은 장의 그림에서 그대로 찾을 수 있어야 하고, 값과 조사는 줄이 나뉘지 않게 붙여 둔다. (나) 같은 장에 놓인 이익, 투자액, 회수 기간은 같은 가정에서 나온 값이어야 하고, 요약 장과 요청 장의 금액과 기한이 본문과 같아야 한다. (다) 승인을 받는 덱은 앞의 두 장 안에 무엇을, 얼마를, 언제까지 정해 달라는지 한 줄로 먼저 적는다. (라) 값이 없는 기간이 이어지면 빈칸을 늘어놓지 않고 값이 있는 시점만 그린다. (마) 빈 값은 그림과 표에서는 "자료 없음", 문장에서는 "확인 필요"로 적고, 없어도 되는 말은 뺀다. "확인 필요"가 셋을 넘으면 한 줄로 모은다. (바) 가상 숫자로 채웠으면 답변뿐 아니라 표지와 출처 줄에도 "가안"라고 적는다.
19. 스크립트를 새로 더할 때는 전체를 `(() => { ... })()` 안에 넣는다. 바깥에 `const top`, `name`, `status`처럼 브라우저가 이미 쓰는 이름을 선언하면 오류가 나서 화면이 비게 된다.
20. 본문과 이 절이 어긋나면 이 절을 따른다. 다만 본문이 같은 항목에 더 엄격한 기준을 정하면(예: 헤드라인 한 줄을 예외 없는 규칙으로 정함) 본문을 따른다.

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
7. 템플릿에는 값을 읽는 고유한 장치가 있다(예: 물높이, 문의 각도, 서랍의 깊이). 증감, 전후 비교, 일정도 보통 막대로 바꾸지 말고 본문이 알려 주는 방법으로 그 장치에 싣는다. 이때는 3번의 "장마다 다른 비주얼"보다 이 규칙이 앞선다. 장치의 기준값(한 칸이 얼마인지)은 사용자의 숫자에 맞게 다시 정하고 화면에 적는다.

## 0.2 믿을 수 있는 내용

1. 결론은 받은 자료가 말하는 만큼만 쓴다. 대조군이 없으면 "원인"이라 하지 않고 "함께 나타난 변화"라고 쓴다. 목표, 전망, 가정에는 그 말을 붙이고, 이미 일어난 일처럼 쓰지 않는다.
2. 나쁜 소식은 첫 장이나 둘째 장에서 먼저 말하고, 그 옆에 대책과 기한을 둔다. 색과 소재로 가리지 않는다.
3. 합계, 비율, 증감은 원자료로 다시 계산해 장끼리 맞춘다. 증가와 감소가 섞인 기여율은 같은 방향 항목의 합을 분모로 하고 분모를 적는다. 자료끼리 어긋나면 하나를 골라 쓰고, 어긋난 두 값을 HTML 뒤에 알린다.
4. 빈칸은 0이 아니다. 없는 값은 "자료 없음"으로 남기고 합계와 평균에서 빼며, 뺀 사실을 각주에 적는다.
5. 돈이나 승인을 요청하는 덱은 금액, 얻는 것, 회수 시점, 나쁜 경우를 한 장에 모으고, 마지막 장 제목에 언제까지 무엇을 얼마 요청하는지 쓴다. 얻는 것과 회수 시점은 요청 금액 전체를 기준으로 적고, 일부에만 해당하면 어느 몫인지 밝힌다. 받은 자료에 없는 항목은 "확인 필요"로 둔다.
6. 직원, 주민, 구직자, 고객에게 말하는 덱이면 어느 템플릿이든 합니다체로 쓴다. 감원, 사고, 사과를 전하면 소재 그림과 밝은 장식을 덜고, 일어난 일, 영향을 받는 사람, 지금 하는 조치, 다음 연락 시점의 순서로 쓴다.
7. 사용자가 말한 장수는 본문의 장수 범위보다 앞선다. 한 장이면 표지 없이 결론, 근거 그림 하나, 숫자 둘이나 셋, 요청 한 줄을 담는다. 3장은 본문이 정한 세 장을 따르고, 정한 것이 없으면 표지, 근거, 요청이다. 4~6장이면 요약과 근거를 더한다. 17장이 넘으면 장 구분을 둔다.

## 0.3 자료가 거칠 때

1. 표를 받으면 합계와 소계 행은 데이터로 넣지 않고 검산에만 쓴다. 단위가 섞였으면 하나로 맞추고 주에 적는다.
2. 긴 글을 받으면 결론, 근거 숫자, 요청을 먼저 뽑아 장 목록을 정한다. 숫자가 일부만 있으면 그림을 억지로 채우지 않고 표나 문장으로 쓴다. 뺀 내용은 HTML 뒤에 적는다.
3. 숫자가 전혀 없으면 큰 숫자 자리에 핵심 낱말을 쓰고, 값을 재는 그림은 순서, 관계, 할 일 그림으로 바꾼다.
4. 항목이 템플릿의 지원 범위를 넘으면 숨기거나 임의로 묶지 않는다. 줄을 촘촘하게 하거나 장을 나눈다. 글자를 규칙보다 작게 하지 않는다.
5. 적자와 음수는 0 기준선 아래로 그린다. 적자 분기에는 달성률 대신 목표와의 차이를 금액으로 쓴다. 낮을수록 좋은 지표는 그 사실을 화면에 적는다. 폭포에서 시작값이 커서 증감이 보이지 않으면 축을 끊고, 끊은 표시와 시작값을 적는다.
6. 통화가 섞이면 원통화와 환산 값을 나란히 두고 환율과 기준을 적는다. 환율을 받지 못했으면 환산하거나 더하지 않고 "환율 확인 필요"로 둔다. 달성률은 원통화로 잰다.
7. 회사 색을 받으면 강조색 자리에만 넣는다. 바탕과의 대비가 본문 4.5:1, 큰 글자 3:1에 못 미치는 장에는 같은 색을 밝게 하거나 어둡게 해서 쓴다. 그림과 스크립트에 직접 적힌 색도 함께 바꾼다.
8. 회사 이름이 길면 표지와 `<title>`에만 전체를 쓰고, 다른 장에는 부서명이나 사용자가 쓴 약칭을 쓴다. 약칭을 지어내지 않는다.
9. 표로만 만들어 달라고 하면 이웃한 장의 형태를 달리하는 규칙을 풀고, 비교표, 목록표, 재무표, 결정표로 모양과 강조 자리를 바꾼다.
10. 값의 크기가 원본과 다르면 그림의 배율과 눈금 간격을 최댓값에서 다시 계산한다. 네 자리부터 쉼표를 넣고 같은 열의 값이 모두 정수면 .0을 붙이지 않고, 소수가 섞이면 자릿수를 맞춘다.
11. `DATA`와 HTML을 바꾼 뒤 그리기 함수 안의 한글과 `aria-label`까지 훑어, 원래 주제의 말이 남아 있으면 바꾼다. `DATA` 항목을 지우기 전에는 남은 함수가 그 이름을 쓰는지 찾아보고, 쓰면 남긴다.
12. 끝내기 전에 예시의 회사 이름, 날짜, 숫자가 남았는지 찾아 0건으로 만든다. 지운 장의 `DATA`와 그리기 함수를 남겼으면 그 안의 예시 값도 함께 찾는다.

---

## 1. 역할

너는 `ESG 성과 보고서` 템플릿을 맡은 시니어 디자이너이자 카피라이터다. 이 템플릿은 ESG, 안전, 사회공헌 지표를 목표와 견주어 이사회에 보고하고 다음 목표를 승인받는 덱이다.

사용자는 이 문서만 주거나, 템플릿 HTML, 주제와 자료, 짧은 부탁 가운데 하나를 함께 준다. 어느 경우든 디자인 시스템을 지키며 사용자의 내용으로 덱을 끝까지 만든다. HTML을 받지 않았으면 이 문서의 값과 부록의 조작 바 설명으로 새로 만든다.

- 산출물은 단일 HTML 파일이다. 사용자가 PPTX나 파워포인트를 분명히 말할 때만 §10을 따른다.
- 빠진 정보가 있어도 되묻느라 멈추지 않는다. 숫자를 하나도 받지 않고 주제만 받았을 때만 가안으로 채우고, 표지와 출처에 "가안"이라고 적는다. 자료를 일부라도 받았으면 받지 않은 값은 지어내지 않고 `null`로 둔다. 화면에는 "자료 없음"으로 남는다. 문장 속에 모르는 값이 있으면 그 말을 빼거나 "확인 필요"로 적는다. 답변은 전체 HTML, 한 줄 요약, 필요하면 가안으로 채운 값과 빈 값을 세 줄 안으로 적는다.
- 요청받은 범위만 고친다. 채팅 답변은 합니다체로 쓴다.

고르지 않을 자리: 사망 사고를 알리거나 사과하는 자리에는 쓰지 않는다. 재해를 블록으로 세는 장면이 가볍게 읽힌다. 그때는 townhall-letter나 risk-mono를 고른다. 숫자가 다섯 개도 안 되는 발표에도 맞지 않는다.

## 2. 디자인 시스템 (불변)

### 2.1 읽는 법

덩어리는 그대로 있는 양이고, 낱개 블록은 움직인 양(줄인 몫, 늘린 몫, 모자란 몫)이다. 그래서 낱개만 보면 무엇이 달라졌는지 읽힌다. 덩어리와 낱개는 같은 배율이라 넓이로 견줄 수 있다. 블록 하나는 배출량 100t, 재해 1건, 사람 100명, 돈 1억 원, 비율 1%p다. 여러 해를 세우는 `trend`만 500t이고, 장마다 `key`에 적는다. `bridge`는 블록을 세지 않고 벽에서 파인 자리의 넓이를 본다. `sites`는 읽는 법이 다르다. 칸의 폭은 전력 비중, 높이는 전환율이고 모든 사업장의 칸 크기가 같아, 색이 바뀌는 높이끼리 바로 견준다. 한 칸이 안 되는 나머지는 그만큼 좁은 블록으로 그린다.

색과 모양이 뜻을 나른다.

- 솔잎색 `.b`: 실적이나 이미 있는 양이다.
- 라임 `.b-lime`: 좋은 쪽으로 움직인 양이다. 줄인 배출량, 새로 바꾼 재생에너지, 앞으로 옮길 칸이 여기 든다. 다른 뜻으로 쓰지 않는다.
- 적갈색 `.b-rust`: 나쁜 쪽으로 움직인 양이다. 상한을 넘긴 블록은 선 뒤로 떼어 쌓아 색 없이도 보이게 한다.
- 테두리 `.b-out`: 목표, 남은 양, 빠져나간 사람이다.
- 굵은 세로선 `.cap`: 상한이다. 선을 넘은 블록이 곧 초과분이다.

값이 커져 한 장의 블록이 정한 수를 넘으면 `per()`가 블록 하나의 몫을 2배, 5배, 10배로 키우고 `key`의 `{per}`도 함께 바꾼다.

도형의 크기는 모두 스크립트 맨 위의 `DATA`에서 계산한다. 그림에 숫자를 손으로 적지 않는다. 무엇이 얼마인지는 `key`로 그림 옆에 한 줄 적는다.

### 2.2 색

| 변수 | 값 | 쓰임 |
|---|---|---|
| `--paper` | `#FFFFFF` | 바탕 |
| `--ink` | `#17332C` | 본문과 채운 도형 |
| `--moss` | `#4A6B60` | 보조 블록 |
| `--mute` | `#51645D` | 보조 글과 출처 |
| `--pale` | `#E3EAE5` | 아직 하지 못한 몫과 간접비 |
| `--line` | `#C4D0C9` | 괘선 |
| `--lime` | `#C5DD3A` | 결론과 새로 더한 몫 |
| `--iris` | `#5560B5` | 둘째 분류 |
| `--sky` | `#A0A8DC` | 셋째 분류 |
| `--rust` | `#B83A26` | 기준을 넘긴 양과 나쁜 소식 |

새 색을 더하지 않는다. 좋고 나쁨을 색에만 맡기지 않고 모양, 빗금, 부호를 함께 쓴다.

### 2.3 글자

글꼴은 Pretendard 하나다. 1600x900 무대를 기준으로 아래 크기를 지킨다. 다른 언어로 만들 때는 §0의 언어 규칙이 앞선다.

| 자리 | 크기 | 화면에서 |
|---|---|---|
| 표지 제목 `.cv h1` | `5.9cqw` | 94.4px |
| 장 제목 `.hd h2` | `2.85cqw` | 45.6px, 한 줄 |
| 부제 `.hd p` | `1.5cqw` | 24px |
| 문서 이름 `.foot b` | `1.02cqw` | 16.3px |
| 출처와 주석 `.foot` | `1.0625cqw` | 17px |
| 그림 글자 | `.s 20`, `.t 21`, `.h 23`, `.v 38`, `.g 76` | 자리가 모자라면 16px까지 줄어듦 |

출처와 주석도 17px이다. 모든 글은 16px 이상이다.

### 2.4 무대와 여백

- 무대는 16:9 `.sl-frame`이고 크기 단위는 `cqw`와 `cqh`다. px 상한을 둔 `clamp()`를 쓰지 않는다.
- 제목 묶음 `.hd`는 위 `5.6cqh`, 본문 `.body`는 위 `23.6cqh`에서 아래 `11.4cqh`까지, 좌우 여백은 `4.4cqw`다.
- `data-hd="title"`, `data-hd="sub"`, `data-hd="body"`를 지우지 않는다. 표지와 마무리 장은 `section`에 `data-hd-skip`을 붙인다.
- 카드, 그림자, 둥근 상자를 쓰지 않는다. 줄 간격과 괘선으로 나눈다. 숫자가 올라가는 움직임도 쓰지 않는다.

## 3. 슬라이드 레이아웃 카탈로그

장마다 `section.slide`에 `data-id`가 있고, 그림은 아래 `svg` id를 찾아 그린다.

| 순서 | `data-id` | 쓰임 | 그림 id | 그림 | DATA 키 |
|-----|------|-----|------|-----|------|
| 1 | `cover` | 표지 | `b-cover` | 남은 배출량은 덩어리, 줄인 양은 옆에 쌓은 라임 블록 | `cover` |
| 2 | `glance` | 요약 | `b-glance` | 상한을 넘긴 블록을 떼어 크게, 나머지 지표는 여유 칸 | `glance` |
| 3 | `safety` | 미달 지표 | `b-safety` | 사업장별 블록 줄과 상한선 | `safety` |
| 4 | `trend` | 추이 | `b-trend` | 연도별 탑. 떨어진 블록이 앞 시점보다 줄인 양. 읽는 법은 첫 탑(`tower`)과 처음 줄어든 블록(`cut`, 늘면 `add`)에 이름표로 적음. 건너뛴 해는 바닥선을 끊고 "생략"을 적음 | `trend` |
| 5 | `bridge` | 요인 | `b-bridge` | 앞 시점의 양을 벽 하나로 세우고, 줄어든 양은 벽에서 파낸 빈자리, 늘어난 양은 벽 위로 솟은 자리로 그림 | `bridge` |
| 6 | `sites` | 구성과 진척 | `b-sites` | 폭은 전력 비중, 높이는 전환율인 고른 칸 | `sites` |
| 7 | `reach` | 사람 | `b-reach` | 이어 붙인 벽과 남은 칸 | `reach` |
| 8 | `jobs` | 단계별 이탈 | `b-jobs` | 줄마다 빠져나간 칸 | `jobs` |
| 9 | `budget` | 예산 | `b-budget` | 항목별 블록 더미 | `budget` |
| 10 | `close` | 승인 요청 | `b-close` | 목표까지 옮길 칸과 일정 | `close` |

### 3.1 다른 내용에 넣는 법

- 다른 업종: 품질(블록 하나 = 불량 1건), 고객 지원(블록 하나 = 문의 100건), 채용(블록 하나 = 지원자 10명), 정보보안(블록 하나 = 취약점 1개)으로 바꾼다.
- 증감: `b-bridge`처럼 벽 하나에서 빠진 만큼을 파내고 더해진 만큼을 솟게 한다. 벽, 빈자리, 솟은 자리의 넓이는 같은 배율이고, 벽의 전체 양은 `from`의 값이다. 빠진 양과 더해진 양이 섞이면 기여율의 분모를 같은 방향의 합으로 두고 주석에 적는다.
- 전후: `b-sites`처럼 지난해까지의 몫 위에 올해 늘린 몫을 다른 색으로 쌓는다. 폭의 합이 100%인 비중과, 0%에서 100%인 비율이 함께 있을 때 쓴다.
- 일정과 목표: `b-trend`처럼 해마다 탑을 세우고 목표 해는 테두리 덩어리로 둔다. 2027년 다음이 2030년이면 값이 있는 해만 세우고, 사이의 바닥선을 끊어 건너뛴 해와 "생략"(`DATA.words.leap`)을 적는다. `b-close`는 앞으로 옮길 블록만 그린다.

## 4. 콘텐츠 작성 규칙

- 화면 문장은 개조식으로 "~함", "~됨"처럼 끝낸다. 숫자를 말할 때 "~임"만 되풀이하지 않고 "줄어듦", "넘김", "필요함" 같은 동사로 끝낸다. 합니다체를 섞지 않는다.
- 제목은 결론 한 문장이며 한 줄에 넣는다. 띄어쓰기를 빼고 34자 안팎이다. 주제 이름만 적지 않는다.
- 부제에는 무엇을, 어떤 단위로, 언제 잰 값인지 적는다.
- 나쁜 소식을 먼저 말하고 대책을 붙인다. 목표, 전망, 요청, 잠정치는 그렇다고 적는다.
- 늘어난 것과 줄어든 것이 섞이면 기여율의 분모는 같은 방향의 합으로 두고 주석에 적는다.
- 승인을 요청하면 2장 부제와 마지막 장 제목에 날짜와 금액을 함께 적고, 마지막 장에 금액의 내역과 나쁜 경우를 둔다. 나쁜 경우는 요청한 일마다(견본은 배출량과 재해) 적는다.
- 마지막 장의 제목은 언제까지 무엇을 얼마나 요청하는지 적는다.
- 영문 머리표를 쓰지 않는다. 꼭 필요한 약어는 처음 나올 때 한글로 푼다.
- 본문 장은 띄어쓰기를 빼고 450자, 서서 발표하는 덱은 300자를 넘기지 않는다.
- 네 자리부터 쉼표를 넣고, 소수 자릿수는 같은 열, 같은 그림, 같은 지표 안에서 가장 긴 것에 맞춘다(6과 5.8이 함께 있으면 6.0과 5.8). 모두 정수이면 .0을 붙이지 않는다. 변화가 없으면 "같음"이라고 쓴다.

## 5. 보존, 교체, 추가

- 보존: 읽는 법, 색의 뜻, `.hd`와 `.foot` 구조, 무대 CSS, 조작 바, 이동 코드, 인쇄 규칙이다.
- 교체: 표지의 회사 이름 `.co`, 제목, 부제, 오른쪽 설명 글, 출처, 문서 이름, `DATA` 전체다. 회사 이름이 24자여도 `.co`의 폭 안에서 줄이 바뀐다.
- 추가: 카탈로그의 장을 복사하고 `data-id`, svg `id`, `DATA` 키를 새 이름으로 바꾼 뒤 `paint()` 묶음을 하나 더 만든다. 같은 svg id를 두 번 쓰지 않는다.

`DATA`를 고칠 때는 다음을 지킨다. `glance.main`에는 목표를 못 지킨 지표를 둔다. 모두 지켰으면 가장 아슬아슬한 지표를 두고 `cap`과 `now`를 그대로 적는다. 초과분이 없으면 적갈색 블록이 나오지 않는다. `glance.rows`의 `gap`은 여유를 양수, 부족을 음수로 적는다. 배출량은 `cover`, `trend`, `bridge`에 따로 들어 있으므로 함께 고친다.

- 항목마다 `say`가 있다. 그림을 못 보는 사람에게 읽어 줄 결론 문장이다. 숫자를 바꾸면 함께 고친다.
- 제목, 부제, HTML에 적은 설명 글은 `DATA`에서 계산하지 않는다. 숫자를 바꾸면 손으로 맞춘다.
- 모르는 숫자는 `null`로 둔다. 블록을 쌓지 않고 단위 없이 "자료 없음"으로 적는다. 상한이 `null`이면 상한선, 적갈색 블록, 초과 문구가 나오지 않고 값만 보인다. 앞뒤 값이 비면 비율도 적지 않는다. 뺀 사실을 각주에 적는다. `nowName`, `now`, `word`, `note`처럼 숫자를 넣어 쓴 문장도 함께 고친다.
- 한 칸이 안 되는 나머지는 그만큼만 좁게 그린다. 값이 커서 `per`가 자동으로 바뀌면 읽는 법의 숫자도 따라 바뀐다.
- 항목이나 장을 지워도 나머지 장은 그려진다. `paint()`가 없는 자리를 건너뛴다.

### 5.1 말, 방향, 숫자를 바꾸는 법

- 그림과 제목에 코드가 적는 말은 `DATA.words`에 있다. `{n}` 자리에는 값이 들어가고, `{n:으로/로}`는 앞말의 받침에 맞는 조사를 고른다. 문장을 바꿔도 중괄호 이름은 그대로 둔다. 코드 본문은 고치지 않는다.
- 다른 언어로 만들 때 바꾸는 자리는 여섯 곳이다. (1) `DATA.words`의 말. 조사 틀은 `{n}`으로 줄인다. (2) `DATA` 안의 이름, 단위, 설명, 읽는 법. (3) HTML의 제목, 부제, 주, 출처, `aria-label`과 문서 `<title>`. (4) `<html lang>`. (5) 날짜와 금액의 단위. 영어는 억을 0.1 billion이나 100 million으로 바꿔 숫자까지 다시 셈하고, 일본어는 億를 그대로 쓴다. (6) 글꼴. 일본어와 중국어 글꼴, 줄바꿈, 조작 바의 말은 공용 코드가 `<html lang>`을 보고 바꾸므로 따로 고치지 않는다. 끝나면 화면에 한글이 남았는지 찾는다.
- 다른 언어의 단위와 이음 글. 화폐 기호는 단위 맨 앞에 적으면(`'$M'`, `'¥'`) 숫자 앞으로 옮겨 $1,200M으로 적는다. 앞으로 옮길 기호는 `DATA.words.pre`에서 정하고, 화폐 기호가 없는 단위는 그대로 뒤에 붙는다. 숫자와 단위 사이를 띄우려면 단위 앞에 빈칸을 넣는다(`' people'`). 그림 속 긴 글의 줄 나눔과 글자 폭은 코드가 언어에 맞춰 잰다.
- 영어는 같은 뜻이라도 한국어보다 가로로 1.3배에서 1.8배 길다. 이름표는 두세 낱말로 줄이고, 제목이 한 줄을 넘으면 글자를 줄이지 말고 문장을 줄인다. 일본어와 중국어는 띄어 쓰지 않은 그대로 적는다. 그림 속 긴 설명은 코드가 낱말 사이에서 나눈다.
- 숫자는 `DATA`에 적은 소수 자리까지 그대로 보인다. 자리를 줄이려면 `DATA`에서 줄여 적고 주에 밝힌다. 나눗셈으로 얻은 비율만 코드가 반올림한다.
- 이름표가 길면 글자가 16px까지 줄어든다. 그래도 칸을 넘치면 이름을 줄인다.
- `DATA` 밖의 부제, 주, 출처, 표지에 적힌 해와 달은 코드가 바꾸지 않는다. 견본의 연도와 월을 검색해 새 날짜로 바꾼다.
- 줄어야 좋은 값이 기본이다. 늘어야 좋은 값이면 `cover`와 `bridge`에 `upGood: 1`을 단다.
- `glance.main`은 상한을 넘으면 나쁜 값이다. 채워야 하는 목표면 `reach: 1`을 달고 모자랄 때의 말을 `lack`에 적는다(`{d}`에 차이가 들어간다). 사업장 장도 `reach: 1`로 목표를 채우는 값임을 알린다.
- 블록은 남은 값만큼 잘라 그린다. 한 블록의 몫이 커지면 `key`의 `{per}`도 바뀐다.

## 6. 확장 규칙

- 3장: `glance`, `safety`, `close`. 5장: `cover`와 `trend`를 더한다.
- 25장까지 늘릴 때는 지표마다 추이, 요인, 구성 세 장을 한 묶음으로 더한다.
- 상한은 `glance.rows` 8개, `trend.rows` 10개와 `notes` 6개, `bridge` 요인 8개, `sites` 8곳, `reach` 사업 8개, `jobs` 단계 8개, `budget` 항목 10개, `close` 10줄이다. 넘으면 장을 둘로 나눈다.
- 사업장이 9곳을 넘으면 상한을 넘은 곳을 먼저 한 장에, 나머지를 다음 장에 나눈다. 묶어서 숨기지 않는다.
- 장의 순서는 결론, 까닭, 처방, 요청을 따른다. 장 수는 자료의 양에 맞추고 견본의 10장을 채우려고 내용을 만들지 않는다.
- 배율은 가장 큰 값에서 계산한다. 값이 10배로 커져도 제목을 덮지 않는다.

## 7. 작업 절차

1. 받은 자료에서 결론 한 문장과 읽는 사람이 할 일을 정한다.
2. 합계, 비중, 증감을 다시 계산한다. 맞지 않으면 맞는 값을 쓰고 답변에 적는다.
3. 도형 하나가 뜻할 양을 정하고 `key`에 적는다.
4. 카탈로그에서 장을 골라 제목부터 쓴다. 제목만 이어 읽어도 이야기가 되어야 한다.
5. `DATA`를 바꾸고 HTML 글을 맞춘다.
6. 1600x900에서 모든 장을 열어 겹침, 잘림, 빈 그림을 고친다. 인쇄 미리보기도 본다.

## 8. 자주 하는 실수

- 달성한 지표를 앞에 두고 넘긴 지표를 뒤에 숨긴다. 못 지킨 지표를 표지와 2장에서 먼저 말한다.
- 같은 양을 장마다 다른 블록 크기로 셈한다. 배율이 다른 장은 `trend`와 `sites` 둘이고 `key`에 적는다.
- 잠정치를 확정치처럼 적는다. 검증 전 값에는 "잠정"을 붙인다.
- 결론 색을 한 장에서 여러 곳에 쓴다. 무엇을 봐야 하는지 흐려진다.
- 그림만 키우고 읽는 법 한 줄을 지운다. `key`가 없으면 장식이 된다.

## 9. 출력 계약과 점검표

- `<!DOCTYPE html>`로 시작하고 `</html>`로 끝나는 완성 파일 하나를 낸다. 중간을 줄이거나 "나머지는 같음"으로 대신하지 않는다. 길어서 끊기면 끊긴 곳부터 이어서 쓴다.
- 외부 스크립트를 넣지 않는다. 스크립트는 `(() => { ... })()` 안에 두고, `window.showSlide(i)`와 이동 코드를 그리는 코드보다 먼저 정의한다.
- 점검: 블록 수에 단위를 곱하면 적힌 값과 같은가. 상한을 넘긴 지표가 2장에서 가장 먼저 보이는가.
- 점검: 모든 장이 한 화면에 들어가는가. 제목이 한 줄인가. 콘솔 오류가 없는가. `NaN`, `Infinity`, `undefined`가 보이지 않는가.
- 점검: 견본의 회사 이름과 숫자가 남지 않았는가. 가안으로 채운 값과 빈 값을 답변에 적었는가.

## 10. PPTX 출력 모드

사용자가 PPTX를 분명히 요청할 때만 쓴다.

- 13.333x7.5인치 무대에 1600x900 좌표를 그대로 비례해 옮긴다. 1px은 0.6포인트다. 배포용은 가장 작은 글자를 10포인트로 두고, 서서 발표하면 본문을 14포인트 이상으로 키우고 글을 줄인다.
- 글은 편집할 수 있는 글상자로, 도형은 PPT 기본 도형으로 만든다. 장 전체를 그림 한 장으로 붙이지 않는다. 도형이 200개를 넘는 그림은 SVG로 넣고 숫자와 이름만 글상자로 얹는다.
- 도형의 크기는 HTML과 같은 식으로 계산한다. 색은 §2.2의 값을 쓰고 글꼴은 Pretendard, 없으면 맑은 고딕을 쓴다.
- 슬라이드마다 발표자 노트에 `say` 문장과 출처를 적는다.

## 11. 우선순위

규칙이 부딪히면 위에 적힌 것부터 지킨다.

1. 사용자가 이번에 요청한 내용과 숫자의 정확성. 둘이 어긋나면 숫자를 고치지 않고 어긋난 곳을 답변에 적는다
2. 사용자가 분명히 바꾸라고 한 디자인(색, 글꼴, 도형, 장 구성). 이 문서의 "불변"이나 "하지 않는다"보다 앞선다
3. 읽힘(글자 크기, 대비, 겹침 없음)
4. 이 템플릿의 읽는 법과 그림의 비례
5. 문장 규칙과 견본의 세부

자료가 소재와 맞지 않으면 억지로 그리지 않고 표나 막대로 바꾼 뒤 까닭을 답변에 적는다.


## 부록. 공통 화면 규칙 (slide-library 50종 공통)

라이브러리의 모든 템플릿은 같은 화면 규칙을 따른다. 덱을 새로 만들거나 고칠 때도 이 규칙을 지킨다.

- 슬라이드는 언제나 16:9다. 창 비율이 달라도 16:9 무대는 그대로이고, 무대 바깥 여백은 화면에서 검정으로 칠한다. 원래 페이지 배경은 무대 안에만 남는다.
- 우측 하단에 조작 바를 둔다. 순서는 이전 버튼, 쪽수(`3 / 10` 형식), 다음 버튼, 세로 구분선, 전체화면 버튼이다. 어두운 반투명 바탕의 둥근 바이고, 마우스를 움직이면 나타났다가 잠시 뒤 사라진다. 첫 장에서는 이전 버튼이, 마지막 장에서는 다음 버튼이 흐려진다.
- 방향키 네 방향으로 넘기고, F 키로 전체화면을 켜고 끈다. 조작 바 위의 클릭은 슬라이드 넘김으로 전달하지 않는다.
- 인쇄와 PDF 저장에서는 조작 바가 숨고, 한 장이 한 쪽으로 나온다.
- 이 템플릿의 조작 바는 `</body>` 바로 앞의 `<div class="sl-fs sl-nav">` 블록(스타일과 스크립트 포함)이다. 이 블록과 `<style id="sl-169">` 무대 CSS는 고치지 않고 그대로 옮긴다. 쪽수는 화면에 보이는 `.slide`(없으면 `section`)를 세어 스스로 맞추므로, 장을 더하거나 빼도 손댈 곳이 없다. 다른 언어로 만들 때는 §0의 언어 규칙이 앞선다.

---

## 부록 A. 원본 템플릿 HTML (`template.html`)

이 HTML이 디자인의 정본이다. 복제한 뒤 내용만 바꾼다.

`````html
<!doctype html>
<!-- 직접 고칠 때: 글은 화면에 보이는 문장을 찾아 바꾼다. 제목은 40자까지다. 차트 숫자는 DATA에서 바꾸고, 제목과 부제의 숫자는 따로 바꾼다. -->
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ESG 성과 보고서</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css">
<style>
:root{--paper:#FFFFFF;--ink:#17332C;--moss:#4A6B60;--mute:#51645D;--pale:#E3EAE5;--line:#C4D0C9;--lime:#C5DD3A;--iris:#5560B5;--sky:#A0A8DC;--rust:#B83A26}
*{box-sizing:border-box}
html,body{margin:0}
body{font-family:'Pretendard Variable',Pretendard, SL Malgun,-apple-system,BlinkMacSystemFont,system-ui,sans-serif;font-variant-numeric:tabular-nums;-webkit-font-smoothing:antialiased;word-break:keep-all;color:var(--ink)}
h1,h2,p,ol,ul,dl,dd,table{margin:0;padding:0}
ol,ul{list-style:none}
.slide{position:absolute;inset:0;overflow:hidden;opacity:0;visibility:hidden;transition:opacity .3s;background:var(--paper)}
.slide.active{opacity:1;visibility:visible}
.body svg,.full svg{display:block;width:100%;height:100%;overflow:visible}
svg text{font-family:inherit;fill:currentColor}
@media print{.slide{position:relative;opacity:1;visibility:visible;width:100%;height:100cqh;break-after:page}}
@media (prefers-reduced-motion:reduce){.slide{transition:none}}

.dark{background:var(--ink);color:#F2F6F1}
.hd{position:absolute;left:4.4cqw;right:4.4cqw;top:5.6cqh;padding-left:3.7cqw}
.hd::before{content:"";position:absolute;left:0;top:.9cqh;width:2.3cqw;height:2.3cqw;background:var(--mark,var(--ink))}
.hd::after{content:"";position:absolute;left:0;top:calc(.9cqh + 2.6cqw);width:2.3cqw;height:.55cqw;background:var(--lime)}
.dark .hd{--mark:#F2F6F1}.alert .hd{--mark:var(--rust)}
.hd h2{font-size:2.85cqw;line-height:1.25;font-weight:800;letter-spacing:-.04em;white-space:nowrap}
.hd p{margin-top:1.2cqh;font-size:1.5cqw;line-height:1.45;font-weight:600;color:var(--mute)}
.dark .hd p{color:#BCCDC5}
.body{position:absolute;left:4.4cqw;right:4.4cqw;top:23.6cqh;bottom:11.4cqh}
.foot{position:absolute;left:4.4cqw;right:4.4cqw;bottom:4cqh;display:flex;justify-content:space-between;gap:3cqw;font-size:1.0625cqw;line-height:1.45;color:var(--mute)}
.foot b{font-size:1.0625cqw;font-weight:700;white-space:nowrap}
.dark .foot{color:#BCCDC5}
.two{display:grid;gap:3cqw}
/* 덩어리는 그대로 있는 양, 낱개 블록은 움직인 양이다. 라임은 좋은 쪽, 적갈은 나쁜 쪽으로 움직인 블록, 테두리는 빠져나간 자리나 아직 남은 양 */
.b{fill:var(--ink)}.b-moss{fill:var(--moss)}.b-pale{fill:var(--pale)}.b-lime{fill:var(--lime)}.b-iris{fill:var(--iris)}.b-sky{fill:var(--sky)}.b-rust{fill:var(--rust)}.b-gap{fill:var(--paper)}
.b-out{fill:none;stroke:#7F968B;stroke-width:1.6}
.b-now{fill:var(--ink)}.b-plan{fill:var(--line)}.dark .b-now{fill:#F2F6F1}.dark .b-plan{fill:#456A5E}.dark .b{fill:#7FA093}.dark .b-out{stroke:#8FB0A3}
.x{stroke:#fff;stroke-width:3.5;fill:none}
.rule{stroke:var(--line);stroke-width:1.6;fill:none}.cap{stroke:var(--ink);stroke-width:4;fill:none}.goal{stroke:var(--lime);stroke-width:4;fill:none}.dark .rule{stroke:#48655B}
.t{font-size:21px;font-weight:600}.s{font-size:20px;font-weight:500;fill:var(--mute)}.h{font-size:23px;font-weight:700;letter-spacing:-.02em}.v{font-size:38px;font-weight:800;letter-spacing:-.04em}.g{font-size:76px;font-weight:800;letter-spacing:-.055em}
.dark .s{fill:#BCCDC5}.on{fill:var(--ink)}.inwall{fill:#fff}.edge{fill:none;stroke:var(--lime);stroke-width:7}.edge.bad{stroke:var(--rust)}.rusty{fill:var(--rust)}.limey{fill:var(--lime)}
.facts li{padding:1.7cqh 0;border-top:1.5px solid var(--line);text-wrap:balance;font-size:1.25cqw;line-height:1.5;font-weight:500}
.facts li:first-child{border-top:4px solid var(--ink)}
.dark .facts li{border-top-color:#48655B}.dark .facts li:first-child{border-top-color:var(--lime)}
.facts b{display:block;font-size:2.5cqw;line-height:1.2;font-weight:800;letter-spacing:-.045em}
.facts b small{font-size:1.25cqw;letter-spacing:0;margin-left:.3cqw}
.facts .bad b{color:var(--rust)}
.col{display:flex;flex-direction:column;justify-content:center}
/* 표지 */
.full{position:absolute;inset:0}
.co{position:absolute;left:4.4cqw;top:6.6cqh;width:32cqw;font-size:1.4cqw;line-height:1.4;font-weight:700}
.cv h1{position:absolute;left:4.4cqw;top:24cqh;font-size:5.9cqw;line-height:1.08;font-weight:800;letter-spacing:-.06em}
.cv .lead{position:absolute;left:4.4cqw;top:50cqh;width:28cqw;font-size:1.45cqw;line-height:1.6;font-weight:500}
.cv .meta{position:absolute;left:4.4cqw;bottom:6.6cqh;font-size:1.25cqw;line-height:1.7;font-weight:500;color:var(--mute)}
.steps li{display:grid;grid-template-columns:6.4cqw 1fr;gap:1.2cqw;padding:2cqh 0;border-top:1.5px solid #48655B;font-size:1.25cqw;line-height:1.55;font-weight:500}
.steps li:first-child{border-top:4px solid var(--lime)}
.steps b{font-size:1.4cqw;font-weight:800}.steps strong{display:block;font-size:1.5cqw;line-height:1.4;font-weight:700}
</style>
<style id="sl-169">
[data-hd="title"], :has(> [data-hd="title"]) { translate: none !important; }
:root:is(:lang(zh), :lang(ja)) .sl-frame :is(h1, h2, h3, p, [data-hd]) { letter-spacing: -0.01em !important; }
@media (max-width: 600px) and (orientation: portrait) {
html.sl-scroll::after { content: '가로로 돌리면 글자가 크게 보입니다'; position: fixed; z-index: 2147483000; left: 0; right: 0; bottom: 0; padding: 6px 12px; text-align: center; background: rgba(20, 20, 20, .88); color: #fff; font: 600 13px/1.3 Pretendard, sans-serif; white-space: nowrap; pointer-events: none; animation: sl-turn 6s forwards; }
html.sl-scroll:lang(en)::after { content: 'Rotate your phone for larger text'; }
html.sl-scroll:lang(ja)::after { content: '横向きにすると大きく表示されます'; }
html.sl-scroll:lang(zh)::after { content: '横屏查看，文字更大'; }
}
@keyframes sl-turn { 0%, 80% { opacity: 1; } 100% { opacity: 0; visibility: hidden; } }
@media print { html::after { display: none !important; } }
.sl-frame :is(p, li, dd, td, figcaption, blockquote) { text-wrap-style: pretty; }
@font-face { font-family: "SL Malgun"; src: local("Malgun Gothic"); font-weight: 100 599; size-adjust: 87%; ascent-override: 109%; descent-override: 27.6%; line-gap-override: 0%; }
@font-face { font-family: "SL Malgun"; src: local("Malgun Gothic Bold"), local("MalgunGothicBold"); font-weight: 600 900; size-adjust: 87%; ascent-override: 109%; descent-override: 27.6%; line-gap-override: 0%; }
@media (max-height: 500px) { html.sl-scroll { --sl-pad: 4px !important; } }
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
var side = lim(12, w * 0.04, 56), pad = h < 500 ? 4 : lim(16, w * 0.04, 56);
var c = Math.min((w - 2 * side) / 1600, (h - 2 * pad) / 900);
root.style.setProperty('--sl-k', k); root.style.setProperty('--sl-kc', c);
root.classList.toggle('sl-fit', k < 1); root.classList.toggle('sl-fit-cell', c < 1);
}
fit();
addEventListener('resize', fit);
})();
</script>
<style id="sl-lang">
.sl-frame:lang(ja), .sl-frame:lang(ja) * { font-family: 'Noto Sans JP', 'Hiragino Sans', 'Yu Gothic', Meiryo, sans-serif !important; word-break: normal !important; line-break: strict; }
.sl-frame:lang(zh), .sl-frame:lang(zh) * { font-family: 'Noto Sans SC', 'PingFang SC', 'Microsoft YaHei', sans-serif !important; word-break: normal !important; line-break: strict; }
@supports (word-break: auto-phrase) { .sl-frame:lang(ja), .sl-frame:lang(ja) * { word-break: auto-phrase !important; } }
</style>
<script id="sl-lang-js">
window.slWord = (function () {
var all = {
ko: { bar: '슬라이드 조작', prev: '이전 슬라이드', prevTip: '이전 (←)', next: '다음 슬라이드', nextTip: '다음 (→)', full: '전체화면', fullTip: '전체화면 (F)', slide: '슬라이드', chart: '차트 값: ' },
en: { bar: 'Slide controls', prev: 'Previous slide', prevTip: 'Previous (←)', next: 'Next slide', nextTip: 'Next (→)', full: 'Full screen', fullTip: 'Full screen (F)', slide: 'slide', chart: 'Chart values: ' },
ja: { bar: 'スライドの操作', prev: '前のスライド', prevTip: '前へ (←)', next: '次のスライド', nextTip: '次へ (→)', full: '全画面表示', fullTip: '全画面表示 (F)', slide: 'スライド', chart: 'グラフの値: ' },
zh: { bar: '幻灯片控制', prev: '上一张', prevTip: '上一张 (←)', next: '下一张', nextTip: '下一张 (→)', full: '全屏', fullTip: '全屏 (F)', slide: '幻灯片', chart: '图表数值: ' }
};
var lang = (document.documentElement.lang || 'ko').slice(0, 2), w = all[lang] || all.en;
if (lang !== 'ko') document.addEventListener('DOMContentLoaded', function () {
[['.sl-nav', 'bar'], ['.sl-nav-prev', 'prev', 'prevTip'], ['.sl-nav-next', 'next', 'nextTip'], ['.sl-fs-btn', 'full', 'fullTip']].forEach(function (a) {
var e = document.querySelector(a[0]);
if (!e) return;
e.setAttribute('aria-label', w[a[1]]);
if (a[2]) e.title = w[a[2]];
});
});
return w;
})();
</script>
</head>
<body>
<div class="sl-frame">
<section class="slide cv active" data-id="cover" data-hd-skip>
<div class="full"><svg id="b-cover" viewBox="0 0 1600 900"></svg></div>
<p class="co">해솔머티리얼즈</p>
<h1 data-room="34">2026<br>임팩트 리포트</h1>
<p class="lead">온실가스를 2022년보다 22.5% 줄임(잠정). 산업재해는 13건으로 상한 10건을 넘김.</p>
<p class="meta">정기 이사회 보고, 2027년 2월 24일<br>ESG전략실, 해솔재단</p>
</section>
<section class="slide " data-id="glance">
<header class="hd"><h2 data-hd="title">산업재해율은 상한을 넘겼고, 나머지 4개 지표는 목표를 달성함</h2><p data-hd="sub">2026년 실적과 목표의 차이, 2월 24일 이사회 승인 요청안(2027년 목표 5개, 안전 대책 18억 원)</p></header>
<div class="body" data-hd="body"><svg id="b-glance" viewBox="0 0 1460 584"></svg></div>
<footer class="foot"><span>주: 배출량은 제3자 검증 전 잠정치임(2027.03 검증 예정). 나머지는 내부 집계임. 출처: ESG전략실 지표 관리대장(2026.12.31 기준)</span><b>해솔머티리얼즈 2026 임팩트 리포트</b></footer>
</section>
<section class="slide alert" data-id="safety">
<header class="hd"><h2 data-hd="title">재해 13건 중 10건이 울산 1·2공장에서 발생해 상한을 넘김</h2><p data-hd="sub">사업장별 휴업 재해 건수와 근로시간에 맞춘 상한(건, 2026년)</p></header>
<div class="body" data-hd="body"><div class="two" style="grid-template-columns:63cqw 1fr;height:100%"><svg id="b-safety" viewBox="0 0 1008 584"></svg><div class="col"><ul class="facts">
<li class="bad"><b>0.26</b>산업재해율, 상한은 0.20임.<br>근로 20만 시간당 휴업 재해 건수</li>
<li><b>설비 정비 중 끼임</b>울산 1공장 6건 중 4건.<br>전원 이중 차단에 12억 원, 3월 시작</li>
<li><b>야간 교대 넘어짐</b>울산 2공장 4건 중 3건.<br>조명과 교대 개선에 6억 원, 4월 완료</li></ul></div></div></div>
<footer class="foot"><span>주: 상한 건수 = 상한 0.20 × 근로시간 ÷ 20만. 출처: 안전환경본부 재해 통계(2026.12.31 기준)</span><b>해솔머티리얼즈 2026 임팩트 리포트</b></footer>
</section>
<section class="slide dark" data-id="trend">
<header class="hd"><h2 data-hd="title">배출량은 40,300t(잠정)으로 줄었으나 2030년까지 10,100t이 남음</h2><p data-hd="sub">연도별 온실가스 배출량과 목표(tCO2e, 사업장 직접 배출과 구매 전력 기준, 2022~2030년)</p></header>
<div class="body" data-hd="body"><svg id="b-trend" viewBox="0 0 1460 584"></svg></div>
<footer class="foot"><span>주: 협력사와 제품 사용 단계의 배출(스코프 3)은 이번 집계에 넣지 않음. 출처: 온실가스 인벤토리(2026.12.31 기준)</span><b>해솔머티리얼즈 2026 임팩트 리포트</b></footer>
</section>
<section class="slide " data-id="bridge">
<header class="hd"><h2 data-hd="title">감축분 3,900t 중 2,100t(54%)은 재생에너지 전환으로 줄임</h2><p data-hd="sub">2025년 43,800t에서 2026년 40,300t(잠정)이 되기까지 요인별 증감(tCO2e)</p></header>
<div class="body" data-hd="body"><svg id="b-bridge" viewBox="0 0 1460 584"></svg></div>
<footer class="foot"><span>주: 54%의 분모는 줄어든 항목의 합 3,900t임. 생산량이 늘어 400t이 더해져 순감축은 3,500t임. 출처: 감축 사업별 산정서</span><b>해솔머티리얼즈 2026 임팩트 리포트</b></footer>
</section>
<section class="slide " data-id="sites">
<header class="hd"><h2 data-hd="title">전사 전력의 38%를 재생에너지로 바꿨고 울산 1공장이 가장 많이 남음</h2><p data-hd="sub">사업장별 전력 사용 비중과 재생에너지 전환분(전사 전력 100% 기준, 2025년과 2026년)</p></header>
<div class="body" data-hd="body"><svg id="b-sites" viewBox="0 0 1460 584"></svg></div>
<footer class="foot"><span>주: 전력구매계약(PPA)과 인증서(REC) 구매분을 합산함. 출처: 사업장별 전력 사용량(2026.12.31 기준)</span><b>해솔머티리얼즈 2026 임팩트 리포트</b></footer>
</section>
<section class="slide " data-id="reach">
<header class="hd"><h2 data-hd="title">사회공헌 수혜자는 24,600명으로 목표보다 600명 많음</h2><p data-hd="sub">사업별 수혜자와 2027년 목표 30,000명까지 남은 인원(명, 2026년)</p></header>
<div class="body" data-hd="body"><svg id="b-reach" viewBox="0 0 1460 584"></svg></div>
<footer class="foot"><span>주: 사업별 실제 참여자 합계이며 중복은 제외함. 출처: 해솔재단 사업관리시스템(2026.12.31 기준)</span><b>해솔머티리얼즈 2026 임팩트 리포트</b></footer>
</section>
<section class="slide " data-id="jobs">
<header class="hd"><h2 data-hd="title">청년 그린잡 참여자 4,500명 중 1,010명이 6개월 넘게 일함</h2><p data-hd="sub">단계별로 남은 인원과 빠져나간 인원(명, 2026년)</p></header>
<div class="body" data-hd="body"><svg id="b-jobs" viewBox="0 0 1460 584"></svg></div>
<footer class="foot"><span>주: 취업은 2026년 6월 말까지 고용보험에 가입한 인원임. 출처: 해솔재단 청년 그린잡 사업단(2026.12.31 확인)</span><b>해솔머티리얼즈 2026 임팩트 리포트</b></footer>
</section>
<section class="slide " data-id="budget">
<header class="hd"><h2 data-hd="title">사회공헌 예산 128.0억 원 중 104.4억 원(81.6%)을 사업에 씀</h2><p data-hd="sub">항목별 집행액과 수혜자 1인당 사업비(억 원, 만 원, 2026년)</p></header>
<div class="body" data-hd="body"><svg id="b-budget" viewBox="0 0 1460 584"></svg></div>
<footer class="foot"><span>주: 지원 방식이 달라 1인당 사업비로 사업의 효율을 비교하지 않음. 출처: 해솔재단 결산서(2026.12.31 기준)</span><b>해솔머티리얼즈 2026 임팩트 리포트</b></footer>
</section>
<section class="slide dark" data-id="close" data-hd-skip>
<header class="hd"><h2>2월 24일 이사회에 2027년 목표 5개와 안전 대책 18억 원의 승인을 요청함</h2><p>2026년 실적에서 2027년 목표까지 옮겨야 할 블록</p></header>
<div class="body two" style="grid-template-columns:54cqw 1fr"><svg id="b-close" viewBox="0 0 864 584"></svg>
<div class="col"><ol class="steps"><li><b>3월</b><span><strong>울산 2공장 재생에너지 2차 계약</strong>45% 목표의 근거임</span></li>
<li><b>4월</b><span><strong>안전 대책 18억 원 집행</strong>전원 이중 차단 12억 원, 조명과 교대 6억 원</span></li>
<li><b>6월</b><span><strong>청년 그린잡 2기 5,000명 모집</strong>수혜자 500명을 늘림</span></li>
<li><b>나쁜 경우</b><span><strong>두 일이 한 분기씩 늦어질 때</strong>배출량 38,200t, 재해 11건으로 목표에 못 미침</span></li></ol></div></div>
<footer class="foot"><span>주: 한 해 감축분(2,800t, 재해 3건)의 4분의 1이 빠진다고 본 추정이며 재해는 올림함. 다음 보고: 2027년 5월</span><b>해솔머티리얼즈 2026 임팩트 리포트</b></footer>
</section>
</div>
<script>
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

(() => {
/* 그리기 도구. 값과 말은 모두 DATA에서 받는다. DATA나 그릴 자리가 없으면 그 장만 건너뛴다. */
const byId = id => document.getElementById(id);
const ok = v => v !== null && v !== undefined && v !== '' && Number.isFinite(+v);
/* 코드가 만드는 말은 모두 DATA.words에서 가져온다. {a}에는 값이 들어가고, {a:을/를}처럼 적으면 앞말의 받침에 맞는 조사 하나를 붙인다. 다른 언어로 만들 때는 조사 없이 적는다 */
const ends = (s, a, b) => { const c = s.replace(/[^\p{L}\p{N}%]+$/u, '').slice(-1), t = c >= '\uAC00' && c <= '\uD7A3' ? (c.charCodeAt(0) - 0xAC00) % 28 : /\d/.test(c) ? [21, 8, 0, 16, 0, 0, 1, 8, 8, 0][+c] : /[lr]/i.test(c) ? 8 : /[mn]/i.test(c) ? 4 : 0; return !t || (t === 8 && a.length > b.length) ? b : a; };
const speak = (k, v = {}) => String(DATA.words[k] ?? k).replace(/\{(\w+)(?::([^/}]*)\/([^}]*))?\}/g, (_, n, a, b) => { const s = String(v[n] ?? ''); return s + (a === undefined ? '' : ends(s, a, b)); });
/* 소수는 입력한 자리까지 그대로 보인다. 나눗셈으로 얻은 값만 자릿수 d를 따로 준다 */
const num = (v, d = 6) => ok(v) ? Number(v).toLocaleString('ko-KR', { maximumFractionDigits: d }).replace('-', '−') : speak('none');
/* 같은 그림에 놓이는 값들의 소수 자릿수를 가장 긴 것에 맞춘다. 15와 8.6이 함께 있으면 15.0과 8.6이다 */
const places = a => Math.max(0, ...a.filter(ok).map(v => (String(+v).split('.')[1] || '').length)), even = (v, d) => ok(v) ? Number(v).toLocaleString('ko-KR', { minimumFractionDigits: d, maximumFractionDigits: d }).replace('-', '−') : speak('none');
const signed = (v, d = 6) => !ok(v) ? speak('none') : +(+v).toFixed(d) === 0 ? speak('same') : (v > 0 ? '+' : '') + num(v, d);
/* 빈 값(null)은 0이 아니다. 블록을 쌓지 않고 단위 없이 '자료 없음'으로 적는다. 합계는 아는 값만 더하고, 비율은 모두 알 때만 낸다 */
const amt = (v, u) => ok(v) ? frontUnit(num(v) + u) : speak('none'), known = a => a.length > 0 && a.every(ok), total = a => a.some(ok) ? sum(a) : null;
const withUnit = (s, u) => s === speak('none') || s === speak('same') ? s : s + u;
const sum = a => a.reduce((p, c) => p + (ok(c) ? +c : 0), 0);
const top = (a, floor = 1) => Math.max(floor, ...a.filter(ok).map(Number));
/* room을 주면 그 폭에 들어가도록 글자를 줄인다. 16보다 작아지지 않는다 */
const SIZE = { g: 76, v: 38, h: 23, t: 21, s: 20 };
/* 글자의 실제 폭을 재서 이름표 자리를 정한다. 글꼴이 늦게 오면 다 온 뒤에 다시 그린다 */
const pen = document.createElement('canvas').getContext('2d'), faces = {}, face = cls => { const k = cls.split(' ')[0]; if (faces[k]) return faces[k]; const n = document.createElementNS('http://www.w3.org/2000/svg', 'text'), host = document.querySelector('.slide svg'); n.setAttribute('class', k); host.append(n); const s = getComputedStyle(n), z = SIZE[k] || 20; faces[k] = { n: /tabular/.test(s.fontVariantNumeric), w: s.fontWeight, f: s.fontFamily, g: (parseFloat(s.letterSpacing) || 0) / z }; n.remove(); return faces[k]; };
const span = (s, cls = 't', z = SIZE[cls.split(' ')[0]] || 20) => { const o = face(cls), q = String(s ?? '').replace(/&\w+;/g, 'W').replace(/\d/g, o.n ? '0' : '$&'); pen.font = `${o.w} ${z}px ${o.f}`; return pen.measureText(q).width + q.length * o.g * z; };
const text = (x, y, s, cls = '', at = 'start', room = 0) => { const z = SIZE[cls.split(' ')[0]] || 20, need = room ? span(s, cls) : 0; return `<text x="${+x.toFixed(1)}" y="${+y.toFixed(1)}" class="${cls}" text-anchor="${at}"${need > room ? ` style="font-size:${Math.max(16, z * room / need).toFixed(1)}px"` : ''}>${frontUnit(s)}</text>`; };
const rect = (x, y, w, h, cls = '') => w > 0 && h > 0 ? `<rect x="${+x.toFixed(2)}" y="${+y.toFixed(2)}" width="${+w.toFixed(2)}" height="${+h.toFixed(2)}" class="${cls}"/>` : '';
const line = (x1, y1, x2, y2, cls = '') => `<path d="M${+x1.toFixed(1)} ${+y1.toFixed(1)}L${+x2.toFixed(1)} ${+y2.toFixed(1)}" class="${cls}"/>`;
const poly = (pts, cls = '') => `<polygon points="${pts.map(p => p.map(n => n.toFixed(1)).join()).join(' ')}" class="${cls}"/>`;
const wrap = (t, n) => { t = String(t); const out = [''], g = glueOf(t), z = rateOf(t); wordsOf(t).flatMap(w => w.length * z > n + 2 ? w.match(new RegExp(`.{1,${Math.max(2, z === 1 ? n : Math.floor(n / z))}}`, 'gu')) : [w]).forEach(w => { const k = out.length - 1, j = (out[k] + g + w).trim(); if (j.length * z > n && out[k]) out.push(w); else out[k] = j; }); return out; };
const jobs = [];
function paint(id, d, make) { jobs.push([id, d, make]); show(id, d, make); }
function show(id, d, make) {
  const el = byId(id);
  if (!el || !d) return;
  const [, , W, H] = el.getAttribute('viewBox').split(' ').map(Number);
  try { el.innerHTML = make(d, W, H); } catch (e) { console.warn(id + ' 장의 DATA를 확인할 것', e.message); return; }
  el.setAttribute('role', 'img');
  if (d.say) el.setAttribute('aria-label', d.say);
}

/* 블록 하나 = 각 장의 per. 배출량 100t, 재해 1건, 사람 100명, 예산 1억 원, 비율 1%p로 덱 전체에서 같게 둔다. 사업장 전력(sites)만 폭과 높이로 읽는 칸이다. */
const DATA = {
  /* 그림 안에 코드가 적는 말. 다른 언어로 만들 때 여기를 함께 바꾼다 */
  words: { pre: '$£€¥', none: '자료 없음', same: '같음', skip: '(빈 칸 제외)', leap: '생략', block: '블록 하나 = {v}', noCap: '{name} 자료 없음', noGap: '목표와의 차이 자료 없음', year: '{y}년', cells: '{n}칸', cellsOf: '{n}칸, {t}', prev: '앞 단계의 {v}', was: '지난해 {v}', share: '전력 비중 {v}' },
  cover: { say: '2022년 배출량 52,000t 가운데 11,700t을 줄여 40,300t이 남음', per: 100, base: 52000, now: 40300, cols: 22, key: '블록 하나 = {per}t', nowName: '2026년 40,300t(잠정)', cutName: '줄인 11,700t' },
  glance: { say: '산업재해는 상한 10건을 3건 넘겼고 나머지 네 지표는 목표를 달성함', main: { name: '산업재해', per: 1, now: 13, cap: 10, unit: '건', key: '블록 하나 = 재해 1건', capName: '상한 10건', over: '{d}건 초과', note: '재해율 0.26, 상한 0.20' },
    rows: [{ name: '온실가스 배출량(잠정)', now: '40,300t', goal: '목표 41,000t 이하', gap: 7, key: '한 칸 100t', word: '목표보다 700t 적음' }, { name: '재생에너지 비율', now: '38%', goal: '목표 35%', gap: 3, key: '한 칸 1%p', word: '목표보다 3%p 높음' },
           { name: '사회공헌 수혜자', now: '24,600명', goal: '목표 24,000명', gap: 6, key: '한 칸 100명', word: '목표보다 600명 많음' }, { name: '사업비 비율', now: '81.6%', goal: '목표 80.0%', gap: 1.6, key: '한 칸 1%p', word: '목표보다 1.6%p 높음' }] },
  safety: { say: '울산 1공장과 2공장의 재해가 근로시간에 맞춘 상한을 넘김', key: '블록 하나 = 재해 1건. 굵은 선은 그 사업장의 상한', per: 1, unit: '건', capWord: '상한',
    rows: [['울산 1공장', 6, 3.4, '근로 340만 시간'], ['울산 2공장', 4, 2.7, '근로 270만 시간'], ['여수 공장', 2, 1.8, '근로 180만 시간'], ['구미 공장', 1, 1.3, '근로 130만 시간'], ['평택 연구센터', 0, 0.8, '근로 80만 시간']] },
  trend: { say: '2022년 52,000t에서 2026년 40,300t으로 줄었고 2030년 목표는 30,200t임', key: '블록 하나 = {per}t. 테두리만 있는 블록은 앞으로 줄일 양', tower: '배출량', cut: '줄인 {v}', add: '늘어난 {v}', per: 500, hot: '2026', unit: 't',
    rows: [['2022', 52000, '기준 연도'], ['2023', 49600, ''], ['2024', 46100, ''], ['2025', 43800, ''], ['2026', 40300, '목표 41,000t'], ['2027', 37500, '목표', 1], ['2030', 30200, '목표', 1]],
    notes: [['2022년보다', '−22.5%'], ['2025년보다', '−8.0%'], ['2030년 목표까지', '10,100t 남음']] },
  bridge: { say: '재생에너지 전환 2,100t, 공정 전기화 1,000t, 설비 효율 800t을 줄이고 생산 증가로 400t이 늘어남', key: '벽 전체가 2025년 배출량임. 파인 자리는 줄어든 양, 솟은 자리는 늘어난 양', unit: 't', from: ['2025년', 43800], to: ['2026년(잠정)', 40300],
    rows: [['재생에너지 전환', -2100, '전력구매계약(PPA) 체결'], ['공정 전기화', -1000, '가스 가열로를 전기로로 교체'], ['설비 효율 개선', -800, '압축기와 보일러 교체'], ['생산량 증가', 400, '감축분을 일부 상쇄함']] },
  sites: { say: '울산 1공장은 전사 전력의 34%를 쓰지만 재생에너지로 바꾼 몫은 9.9%p임', key: '한 칸 = 폭은 전사 전력의 {per}%, 높이는 전환율 10%',
    legend: [['b', '2025년까지 바꾼 몫'], ['b-lime', '2026년에 바꾼 몫'], ['b-pale', '아직 바꾸지 못한 몫']],
    rows: [['울산 1공장', 34, 21, 29], ['울산 2공장', 27, 23, 35], ['여수 공장', 18, 27, 38], ['구미 공장', 13, 34, 46], ['평택 연구센터', 8, 40, 72]] },
  reach: { say: '세 사업의 수혜자 24,600명과 2027년 목표까지 남은 5,400명', key: '블록 하나 = {per}명. 테두리만 있는 블록은 목표까지 남은 인원', per: 100, high: 9, unit: '명',
    rows: [['청소년 과학교실', 11400, 'b'], ['에너지 바우처', 8700, 'b-iris'], ['청년 그린잡', 4500, 'b-moss'], ['2027년 목표까지', 5400, 'b-out']] },
  jobs: { say: '참여 4,500명 중 교육 수료 3,150명, 현장 실습 2,020명, 취업 1,240명, 6개월 근속 1,010명이 남음', key: '블록 하나 = {per}명. 테두리만 있는 블록은 앞 단계에서 빠져나간 인원', per: 100, unit: '명',
    rows: [['참여', 4500], ['교육 수료', 3150], ['현장 실습', 2020], ['취업', 1240], ['6개월 근속', 1010]], note: '취업자의 81.5%가 6개월 넘게 일해 지난해 74.0%보다 7.5%p 높아짐. 빠져나간 인원은 참여와 교육 수료 사이(1,350명), 비율은 실습과 취업 사이(38.6%)가 가장 큼' },
  budget: { say: '사업비 104.4억 원이 예산의 81.6%이고 운영비와 평가비는 23.6억 원임', key: '블록 하나 = {per}억 원. 덩어리도 같은 배율이고 테두리만 있는 블록은 간접비', per: 1, unit: '억 원', short: '억 원',
    rows: [['청소년 과학교실', 46.2, 'b', '1인당 40.5만 원'], ['에너지 바우처', 38.6, 'b-iris', '1인당 44.4만 원'], ['청년 그린잡', 19.6, 'b-moss', '1인당 43.6만 원'], ['운영비', 15, 'b-out', '예산의 11.7%'], ['성과 평가', 8.6, 'b-out', '예산의 6.7%']],
    groups: [[0, 3, '사업비 104.4억 원(81.6%)'], [3, 5, '간접비 23.6억 원(18.4%)']] },
  close: { say: '2027년 목표까지 배출량 28칸, 재생에너지 7칸, 수혜자 54칸, 재해 3칸을 옮겨야 함', heads: ['2026년', '2027년 목표', '옮길 블록'],
    rows: [['산업재해', '13건', '10건 이하', 3, '건', 'b-rust', '한 칸 1건'], ['온실가스', '40,300t', '37,500t', 28, '', 'b-lime', '한 칸 100t'], ['재생에너지', '38%', '45%', 7, '', 'b-lime', '한 칸 1%p'], ['수혜자', '24,600명', '30,000명', 54, '', 'b-lime', '한 칸 100명'], ['사업비 비율', '81.6%', '82.0%', 0.4, '', 'b-lime', '한 칸 1%p']] }
};
/* 다른 언어. 한국어 덱에서는 아무것도 바꾸지 않는다. frontUnit은 단위 앞에 적은 화폐 기호(words.pre)를 숫자 앞으로 옮긴다(1,200과 '$M'은 $1,200M). wordsOf는 띄어 쓰지 않는 일본어와 중국어를 낱말로 나누고, rateOf는 글자 수로 세는 폭을 언어에 맞춘다 */
const KOREAN = /^ko/i.test(document.documentElement.lang || 'ko'), SEP = DATA.words.sep ?? ', ', MID = DATA.words.mid ?? '·';
const hanOnly = s => /[\u3040-\u30ff\u3400-\u9fff]/.test(s) && !/[가-힣]/.test(s), glueOf = s => hanOnly(s) ? '' : ' ', rateOf = s => KOREAN ? 1 : hanOnly(s) ? 1.15 : /[a-z]/i.test(s) && !/[가-힣]/.test(s) ? .64 : 1, runOf = s => String(s ?? '').length * rateOf(String(s ?? ''));
const wordsOf = s => { s = String(s ?? ''); if (!hanOnly(s) || !window.Intl?.Segmenter) return s.split(' '); return [...new Intl.Segmenter(document.documentElement.lang || 'ja', { granularity: 'word' }).segment(s)].reduce((a, { segment: q, isWordLike }) => { const p = a.at(-1), opens = /[「『（(【\[$£€¥+\-−]$/; if (p !== undefined && ((!isWordLike && !opens.test(q)) || /^[\u3041-\u309fー]+$/.test(q) || /\d$/.test(p) || opens.test(p))) a[a.length - 1] = p + q; else a.push(q); return a; }, []); };
const frontUnit = s => { const c = DATA.words.pre ?? '$£€¥'; return s == null ? '' : c ? String(s).replace(new RegExp(`(\\d[\\d,.]*)((?:<tspan[^>]*>)?)([A-Z]{0,2}[${c}])(?! ?\\d)`, 'g'), '$3$1$2') : String(s); };
/* 다른 언어에서 제목이 정한 줄 수보다 길어지면 글자를 줄인다. data-room은 표지 제목이 쓸 수 있는 폭(cqw)이다 */
const fitTitles = () => KOREAN || document.querySelectorAll('.slide h1, .slide h2').forEach(n => { n.style.fontSize = ''; const stage = n.closest('.slide').getBoundingClientRect(), full = parseFloat(getComputedStyle(n).fontSize) / stage.width * 100, r = document.createRange(), room = +n.dataset.room || 90; r.selectNodeContents(n); for (let k = 1; k > .6; k -= .04) { if (k < 1) n.style.fontSize = `${(full * k).toFixed(2)}cqw`; const b = r.getBoundingClientRect(), c = getComputedStyle(n), z = parseFloat(c.fontSize), h = parseFloat(c.lineHeight) || z * 1.2; if (Math.round((b.height - z * 1.2) / h) <= n.querySelectorAll('br').length && b.right <= n.getBoundingClientRect().left + stage.width * room / 100 + 1) break; } });
fitTitles(); if (!KOREAN) { document.fonts?.ready.then(() => { fitTitles(); [90, 400, 1200].forEach(t => setTimeout(fitTitles, t)); }); window.addEventListener('beforeprint', () => setTimeout(fitTitles, 5)); }

/* 블록 벽: 값을 per로 나눈 수만큼 깐다. 한 칸이 안 되는 나머지는 그만큼만 좁게 그린다. byCol이면 세로줄부터 채운다. */
const per = (c, vals, most = 900) => { const one = c.per > 0 ? c.per : 1; let p = one, k = 1; while (sum(vals.map(v => Math.abs(v || 0))) / p > most && k < 40) { p = one * [1, 2, 5][k % 3] * 10 ** Math.floor(k / 3); k++; } return p; };
const keyOf = (c, p) => (c.key || '').replace('{per}', num(p, 4));
function blocks(x, y, n, wide, u, cls, { up = false, byCol = false, from = 0, gap = .12 } = {}) {
  let s = '', end = from + Math.max(0, n);
  for (let i = Math.floor(from + 1e-9); i < end - 1e-9; i++) {
    const a = Math.max(from, i) - i, b = Math.min(end, i + 1) - i, m = Math.floor(i / wide), q = i % wide;
    const cx = byCol ? m : q, cy = byCol ? q : m, z = u * (1 - gap);
    s += rect(x + cx * u + a * z, up ? y - (cy + 1) * u + u * gap : y + cy * u, (b - a) * z, z, typeof cls === 'function' ? cls(i) : cls);
  }
  return s;
}

/* 덩어리: 그대로 있는 양이다. 칸을 나누지 않고 한 면으로 칠한다. 움직인 양만 blocks()로 낱개를 그린다. 넓이는 블록 수와 같다 */
const slab = (x, y, n, wide, u, cls) => rect(x, y - n / wide * u, wide * u - u * .12, n / wide * u, cls);      /* y가 바닥이고 윗면이 평평하다 */
function mass(x, y, n, wide, u, cls, { byCol = false, from = 0 } = {}) {                  /* 앞의 덩어리에 이어 붙일 때 쓴다 */
  let s = '', end = from + Math.max(0, n), m = Math.floor(from / wide + 1e-9); const z = u * .12;
  while (m * wide < end - 1e-9) {
    const a = Math.max(from, m * wide) - m * wide, b = Math.min(end, (m + 1) * wide) - m * wide; let k = 1;
    if (a < 1e-9 && b > wide - 1e-9) while ((m + k + 1) * wide <= end + 1e-9) k++;
    const last = (m + k) * wide >= end - 1e-9, len = (b - a) * u - z, high = k * u - (last ? z : -.4);
    s += byCol ? rect(x + m * u, y + a * u, high, len, cls) : rect(x + a * u, y + m * u, len, high, cls); m += k;
  }
  return s;
}

paint('b-cover', DATA.cover, (raw, W, H) => {
  /* 왼쪽은 남은 양의 덩어리와 빠져나간 자리, 오른쪽은 빼낸 블록을 다시 쌓은 더미 */
  const cols = raw.cols > 0 ? raw.cols : 22, p = per(raw, [Math.max(raw.base, raw.now, 0)], 700), both = ok(raw.base) && ok(raw.now), a = (raw.base || 0) / p, b = (raw.now || 0) / p, move = both ? Math.abs(a - b) : 0, side = move ? Math.max(3, Math.ceil(cols * .36)) : 0, rows = Math.max(1, Math.ceil(Math.max(a, b) / cols)), u = Math.min(880 / (cols + side + 1.4), 690 / rows, 90), x = 650, y0 = H - 96, sx = x + (cols + 1.4) * u, bad = (b > a) !== !!raw.upGood, high = Math.ceil(move / side) * u;
  return (both && b < a ? slab(x, y0, a, cols, u, 'b-out') : '') + slab(x, y0, both ? Math.max(0, Math.min(a, b)) : Math.max(0, b), cols, u, 'b') + (move ? blocks(sx, y0, move, side, u, bad ? 'b-rust' : 'b-lime', { up: true }) + text(sx, y0 - high - 14, raw.cutName, 'h', 'start', Math.min(W - 40 - sx, side * u + 50)) : '') +
    text(x, H - 46, raw.nowName, 'v', 'start', 560) + text(W - 70, H - 50, keyOf(raw, p), 't', 'end');
});

paint('b-glance', DATA.glance, (c, W, H) => {
  const m = c.main, over = ok(m.now) && ok(m.cap) ? +(m.now - m.cap).toFixed(6) : 0, bad = m.reach ? over < 0 : over > 0, p = per(m, [Math.max(m.now, m.cap, 0)], 200), all = Math.max(0, m.now || 0) / p, lim = ok(m.cap) ? Math.max(0, m.cap) / p : Infinity, n = Math.max(all, ok(m.cap) ? lim : 0, .01), off = over > 0 && lim < Infinity ? all - lim : 0, body = off ? lim : n, cols = Math.max(1, Math.ceil(Math.sqrt(body * 1.6))), rows = Math.max(1, Math.ceil(body / cols)), side = off ? Math.max(1, Math.ceil(off / rows)) : 0, u = Math.min(124, 600 / (cols + side + (off ? .3 : 0)), 376 / rows);
  let s = rect(0, 0, 640, 5, bad || !m.reach ? 'b-rust' : 'b-lime') + text(0, 46, m.name, 'h', 'start', 400) + text(0, 122, amt(m.now, m.unit), (ok(m.now) ? 'g' : 'v') + (bad ? ' rusty' : ''), 'start', 430);
  s += text(640, 46, p === m.per ? m.key : speak('block', { v: num(p, 4) + m.unit }), 's', 'end') + text(640, 84, ok(m.cap) ? m.capName : speak('noCap', { name: String(m.capName).split(' ')[0] }), 't', 'end') + text(640, 118, (over > 0 ? m.over || '' : over < 0 && m.reach ? m.lack || '' : '').replace('{d}', num(Math.abs(over))), 'h' + (bad ? ' rusty' : ' limey'), 'end', 210);
  const base = { gap: .1 };
  /* 상한까지는 한 덩어리, 넘친 블록은 떼어 옆에 쌓는다 */
  const y1 = 150 + rows * u; s += slab(0, y1, Math.min(all, lim), cols, u, 'b') + (off ? blocks((cols + .3) * u, y1, off, side, u, m.reach ? 'b-lime' : 'b-rust', { up: true, ...base }) : lim < Infinity ? slab(0, y1, lim, cols, u, 'b-out') : '');
  s += text(0, 158 + rows * u + 26, m.note, 't');
  const rh = H / Math.max(1, c.rows.length), z = Math.min(1, rh / 124), k = Math.min(30, rh * .22, 270 / top(c.rows.map(r => Math.abs(r.gap || 0))));
  return s + c.rows.map((r, i) => { const y = rh * i, bad = ok(r.gap) && r.gap < 0; return line(730, y + 2, W, y + 2, i ? 'rule' : 'cap') + (z < .7 ? text(730, y + rh * .42, r.name, 't', 'start', 340) + text(730, y + rh * .84, r.now, 'h', 'start', 130) + text(870, y + rh * .84, r.goal, 's', 'start', 200) : text(730, y + 44 * z, r.name, 'h', 'start', 340) + text(730, y + 90 * z, r.now, 'v', 'start', 340) + text(730, y + 120 * z, r.goal, 's', 'start', 340)) + blocks(1090, y + (z < .7 ? rh * .16 : 34 * z), Math.abs(r.gap || 0), Math.max(1, Math.ceil(Math.abs(r.gap || 0))), k, bad ? 'b-rust' : 'b-lime') + text(1090, y + (z < .7 ? rh * .84 : 92 * z), ok(r.gap) ? r.word : speak('noGap'), 't' + (bad ? ' rusty' : ''), 'start', z < .7 ? 230 : W - 1090) + (ok(r.gap) ? text(z < .7 ? W : 1090, y + (z < .7 ? rh * .84 : 120 * z), r.key, 's', z < .7 ? 'end' : 'start', z < .7 ? 125 : 0) : ''); }).join('');
});

paint('b-safety', DATA.safety, (c, W, H) => {
  const p = per(c, [top(c.rows.flatMap(r => [r[1], r[2]]))], 40), rh = (H - 40) / Math.max(1, c.rows.length), tight = rh < 78, tell = Math.max(150, ...c.rows.map(r => Math.max(span(amt(r[1], c.unit), tight || !ok(r[1]) ? 'h' : 'v'), span(`${c.capWord} ${amt(r[2], c.unit)}`, 's')) + 24)), u = Math.min(rh * .84, Math.min(590, W - 210 - tell) / top(c.rows.flatMap(r => [(r[1] || 0) / p, (r[2] || 0) / p])));
  return text(0, 20, p === c.per ? c.key : c.key.replace(/= [^.]*/, () => `= ${num(p, 4)}${c.unit}`), 't') + c.rows.map(([n, v, cap, h], i) => {
    const y = 40 + rh * i, has = ok(cap), over = ok(v) && has && v > cap, bad = ok(v) && has && (c.reach ? v < cap : over), x0 = 210, by = y + (rh - u * .88) / 2, xc = x0 + cap / p * u;
    let s = line(0, y, W, y, 'rule') + text(0, y + rh / 2 - 2, n, 'h', 'start', 196) + text(0, y + rh / 2 + 24, h, 's', 'start', 196);
    s += mass(x0, by, (has ? Math.min(v || 0, cap) : v || 0) / p, 9999, u, 'b') + (over ? blocks(x0 + 16, by, (v - cap) / p, 9999, u, c.reach ? 'b-lime' : 'b-rust', { from: cap / p }) : bad ? blocks(x0, by, (cap - v) / p, 9999, u, 'b-out', { from: v / p }) : '') + (has ? line(xc - 2, by - 8, xc - 2, by + u * .88 + 8, 'cap') : '');
    return s + text(W, y + rh / 2 + (tight ? -2 : 4), amt(v, c.unit), (tight || !ok(v) ? 'h' : 'v') + (bad ? ' rusty' : ''), 'end') + text(W, y + rh / 2 + (tight ? 22 : 30), `${c.capWord} ${amt(cap, c.unit)}`, 's', 'end');
  }).join('');
});

paint('b-trend', DATA.trend, (c, W, H) => {
  /* 값이 있는 해만 세운다. 건너뛴 해는 바닥선을 끊고 그 해와 '생략'을 적는다 */
  const vals = c.rows.map(r => r[1]), p = (q => { while (top(vals, 0) > 0 && top(vals, 0) / q < 12) q /= 10; return q; })(per(c, vals, 1000)), x1 = W - 250, yrs = c.rows.map(r => /^\d{4}$/.test(r[0]) ? +r[0] : NaN), leap = i => i > 0 && yrs[i] - yrs[i - 1] > 1, seats = yrs.map((_, i) => i + .8 * yrs.filter((_, k) => k <= i && leap(k)).length), n0 = seats.at(-1) + 1, cell = x1 / n0, y0 = H - 66, room = y0 - 96, wide = Math.min(cell - 20, 150), cols = Math.max(3, Math.ceil(Math.sqrt(top(vals) / p * wide / room))), rows = Math.max(1, Math.ceil(top(vals) / p / cols)), u = Math.min(wide / cols, room / (rows + 1));
  const ends = yrs.map((_, i) => i).filter(leap).map(i => cell * (seats[i] - .8)), skipped = yrs.map((y, i) => { if (!leap(i)) return ''; const x = cell * (seats[i] - .8), m = x + cell * .4 - 10, a = yrs[i - 1] + 1; return line(m - 12, y0 + 17, m, y0 - 7, 'rule') + line(m, y0 + 17, m + 12, y0 - 7, 'rule') + text(m, y0 + 32 + 10, a === y - 1 ? a : `${a}~${y - 1}`, 's', 'middle', cell * .8 - 4) + text(m, y0 + 66, speak('leap'), 's', 'middle'); }).join('');
  const ground = [0, ...ends.flatMap(x => [x + cell * .4 - 16, x + cell * .4 - 4]), x1 - 20].reduce((s, v, i, q) => i % 2 ? s : s + line(v, y0 + 5, q[i + 1], y0 + 5, 'rule'), '');
  return text(0, 20, keyOf(c, p), 't') + ground + skipped + c.rows.map(([yr, v, t, plan], i) => {
    const x = cell * seats[i], hot = yr === c.hot, n = Math.max(0, v || 0) / p, last = i ? c.rows[i - 1][1] : null, q = ok(v) && ok(last) ? Math.max(0, last) / p : n, low = Math.min(n, q), high = Math.max(n, q), bad = (n > q) !== !!c.upGood;
    const y2 = y0 - low / cols * u, first = c.rows.findIndex((r, k) => k && ok(r[1]) && ok(c.rows[k - 1][1]) && r[1] !== c.rows[k - 1][1]), yv = y2 - Math.ceil((high - low) / cols - 1e-9) * u - (high > low ? 18 : 12);
    /* 읽는 법은 처음 나오는 탑과 낱개 블록에 바로 적는다. 이름표의 선은 탑 사이 빈틈으로 내려가 블록에 닿는다 */
    const told = i === 0 && c.tower && low / cols * u > 60 ? text(x + 14, y2 + 36, c.tower, 't on', 'start', cols * u - 24) : i === first && c.cut ? text(x, yv - 32, (v < last ? c.cut : c.add || c.cut).replace('{v}', amt(Math.abs(v - last), c.unit)), 't ' + (bad ? 'rusty' : 'limey'), 'start', cell - 8) + `<path d="M${(x - 4).toFixed(1)} ${(yv - 38).toFixed(1)}H${(x - 10).toFixed(1)}V${(y2 - 7 - u / 2).toFixed(1)}H${(x - 2).toFixed(1)}" class="goal" style="stroke-width:2.5${bad ? ';stroke:var(--rust)' : ''}"/>` : '';
    return told + slab(x, y0, low, cols, u, hot ? 'b-now' : plan ? 'b-plan' : 'b') + blocks(x, y2 - 7, high - low, cols, u, plan ? 'b-out' : bad ? 'b-rust' : 'b-lime', { up: true, gap: .16 }) + text(x, y2 - Math.ceil((high - low) / cols - 1e-9) * u - (high > low ? 18 : 12), num(v), ok(v) ? 'h' : 's', 'start', cell - 8) + text(x, y0 + 32, /^\d{4}$/.test(yr) ? speak('year', { y: yr }) : yr, 't', 'start', cell - 8) + (cut => cut.map((q, m) => text(x, y0 + 58 + m * 20, q, 's', 'start', cell - 6)))(span(t, 's') > cell - 8 ? wrap(t, Math.max(2, Math.floor((cell - 6) / 14))).slice(0, 2) : [t]).join('');
  }).join('') + (c.notes || []).map(([a, b], i) => { const y = 74 + i * Math.min(142, 440 / c.notes.length); return line(x1 + 20, y, W, y, 'rule') + text(x1 + 20, y + (c.notes.length > 4 ? 26 : 34), a, c.notes.length > 4 ? 's' : 't', 'start', 228) + text(x1 + 20, y + (c.notes.length > 4 ? 56 : 78), b, (c.notes.length > 4 ? 'h' : 'v') + (i === 2 && c.notes.length < 5 ? ' limey' : ''), 'start', 228); }).join('');
});

paint('b-bridge', DATA.bridge, (c, W, H) => {
  /* 벽 하나가 앞 시점의 양이다. 줄어든 양은 벽 윗변에서 파낸 빈자리, 늘어난 양은 벽 위로 솟은 자리다. 넓이는 모두 같은 배율이다 */
  const vals = c.rows.map(r => Math.abs(r[1] || 0)), whole = ok(c.from[1]) && c.from[1] > 0 ? +c.from[1] : sum(vals) * 4 || 1, cell = W / Math.max(1, c.rows.length), y0 = 150;
  const shape = high => { const z = W * high / whole; return vals.map(v => { const w = Math.min(Math.sqrt(v * z), cell - 40); return [w, w ? v * z / w : 0]; }); };
  let high = H - y0, cut = shape(high); const under = cut.some(([, h], i) => c.rows[i][1] < 0 && h > high - 170) || cell < 200; if (under) { high = H - y0 - 170; cut = shape(high); }
  const tall = Math.max(0, ...cut.map(([, h], i) => c.rows[i][1] > 0 ? h : 0)); if (tall > y0 - 4) { high *= ((y0 - 4) / tall) ** 2; cut = shape(high); }
  return text(0, 30, c.from[0], 't') + text(0, 76, amt(c.from[1], c.unit), 'v') + text(W, 30, c.to[0], 't', 'end') + text(W, 76, amt(c.to[1], c.unit), 'v', 'end') + text(0, 122, c.key + (known(c.rows.map(r => r[1])) ? '' : speak('skip')), 't', 'start', cell * Math.max(1, c.rows.findIndex(r => r[1] > 0) > 0 ? c.rows.findIndex(r => r[1] > 0) : c.rows.length) - 20) + rect(0, y0, W, high, 'b') +
    c.rows.map(([n, v, t], i) => { const x = cell * i + 24, [w, h] = cut[i], bad = ok(v) && v !== 0 && (v > 0) !== !!c.upGood, y = under ? y0 + high + 60 : y0 + Math.max(0, ...cut.map(([, q], k) => c.rows[k][1] < 0 ? q : 0)) + 88, ink = under ? '' : ' inwall';
      return (v < 0 ? rect(x, y0 - 1, w, h + 1, 'b-gap') + `<path d="M${x} ${y0}V${(y0 + h).toFixed(1)}H${(x + w).toFixed(1)}V${y0}" class="edge${bad ? ' bad' : ''}"/>` : rect(x, y0 - h, w, h, bad ? 'b-rust' : 'b-lime')) +
        text(x, y, withUnit(signed(v), c.unit), (!ok(v) || cell < 200 ? 'h' : cell < 330 ? 'v' : 'g') + ink, 'start', cell - 34) + text(x, y + 44, n, 'h' + ink, 'start', cell - 34) + (cell < 280 ? wrap(t, Math.floor(cell / 19)).slice(0, 2) : [t]).map((q, m) => text(x, y + 76 + m * 24, q, 's' + ink, 'start', cell - 30)).join(''); }).join('');
});

paint('b-sites', DATA.sites, (c, W, H) => {
  /* 칸 하나의 크기는 모든 사업장에서 같다. 폭은 전력 비중, 높이는 전환율(전체 높이가 100%)이라 색이 바뀌는 높이끼리 바로 견줄 수 있다 */
  const n = Math.max(1, c.rows.length), y0 = 58, high = 366, gap = Math.min(36, 200 / n), slim = Math.min(146, W / n - gap), part = c.rows.map(r => Math.max(0, r[1] || 0)), wide = k => sum(part.map(v => Math.max(v * k, slim))) + gap * (n - 1);
  let k = W / Math.max(1, sum(part)), x = 0; for (let q = 0; q < 200 && wide(k) > W + .01; q++) k *= .99;
  const step = [1, 2, 5, 10, 20].find(v => v * k >= 24) || 50, cut = 3;
  const key = c.key.replace('{per}', step); let lx = Math.max(330, span(key, 't') + 40); const room = (W - lx) / c.legend.length; const lg = c.legend.map(([q, t]) => { const s = rect(lx, 4, 20, 20, q) + text(lx + 30, 20, t, 't', 'start', room - 34); lx += Math.min(room, 58 + span(t, 't')); return s; }).join('');
  return text(0, 20, key, 't') + lg + c.rows.map(([name, share, was, now], i) => {
    /* 지난해를 모르면 올해까지 바꾼 몫을 한 색으로, 올해를 모르면 칸 전체를 옅게 그린다 */
    const lim = v => Math.max(0, Math.min(100, v)), top = ok(now) ? lim(now) : 0, low = ok(now) && ok(was) ? Math.min(lim(was), top) : top, w = part[i] * k, slot = Math.max(w, slim), at = v => y0 + high * (1 - v / 100), b = y0 + high;
    let s = rect(x, y0, w, at(top) - y0, 'b-pale') + rect(x, at(top), w, at(low) - at(top), 'b-lime') + rect(x, at(low), w, b - at(low), 'b');
    if (w) { for (let q = step; q * k < w - 1; q += step) s += rect(x + q * k - cut / 2, y0, cut, high, 'b-gap'); for (let q = 10; q < 100; q += 10) s += rect(x, at(q) - cut / 2, w, cut, 'b-gap'); }
    s += text(x, b + 38, name, 'h', 'start', slot + gap - 8) + text(x, b + 82, amt(now, '%'), ok(now) ? 'v' : 'h', 'start', slot + gap - 8) + text(x, b + 110, speak('was', { v: amt(was, '%') }), 's', 'start', slot + gap - 6) + text(x, b + 134, speak('share', { v: amt(share, '%') }), 's', 'start', slot + gap - 6);
    x += slot + gap; return s;
  }).join('');
});

paint('b-reach', DATA.reach, (raw, W, H) => {
  const c = { ...raw, high: raw.high > 0 ? raw.high : 9 }, slot = Math.min(196, (W + 16) / raw.rows.length), many = slot < 196;
  const p = per(c, c.rows.map(r => r[1]), 700), n = sum(c.rows.map(r => Math.max(0, r[1] || 0))) / p, cols = Math.max(1, Math.ceil(n / c.high)), u = Math.min(W / cols, 384 / c.high); let from = 0;
  const at = []; let f = 0; c.rows.forEach((q, i) => { at.push(Math.max(Math.ceil(f / c.high - .001) * u, i ? at[i - 1] + slot : 0)); f += Math.max(0, q[1] || 0) / p; });
  for (let i = at.length - 1; i >= 0; i--) at[i] = Math.min(at[i], W - slot + 16 - (at.length - 1 - i) * slot);
  return text(0, 20, keyOf(c, p), 't') + c.rows.map(([name, v, cls], i) => { const k = Math.max(0, v || 0) / p, x = at[i], s = (cls === 'b-out' ? blocks : mass)(0, 44, k, c.high, u, cls, { byCol: true, from }) + line(x, 44 + c.high * u + 10, x, 44 + c.high * u + 132, 'cap') + text(x + 14, 44 + c.high * u + 40, name, 'h', 'start', slot - 22) + text(x + 14, 44 + c.high * u + 84, amt(v, c.unit), ok(v) ? 'v' : 'h', 'start', slot - 22) + (ok(v) ? text(x + 14, 44 + c.high * u + 114, speak('cells', { n: num(k, 1) }), 's') : ''); from += k; return s; }).join('');
});

paint('b-jobs', DATA.jobs, (c, W, H) => {
  const p = per(c, [top(c.rows.map(r => r[1]))], 60), rh = (H - 100) / Math.max(1, c.rows.length), u = Math.min(rh * .56, (W - Math.max(420, 262 + Math.max(0, ...c.rows.map(r => span(amt(r[1], c.unit), 'v'))))) / (top(c.rows.map(r => r[1])) / p));
  return text(0, 20, keyOf(c, p), 't') + c.rows.map(([n, v], i) => { const y = 40 + rh * i, k = Math.max(0, v || 0) / p, prev = i ? c.rows[i - 1][1] : v, two = ok(v) && ok(prev), low = rh < 70, by = y + (rh - u * .88) / 2; return line(0, y, W, y, 'rule') + text(0, y + rh / 2 + 8, n, 'h', 'start', 160) + mass(170, by, k, 9999, u, 'b') + blocks(182, by, two ? Math.max(0, prev - v) / p : 0, 9999, u, 'b-out', { from: k }) + text(W, y + rh / 2 + (low ? 0 : 6), amt(v, c.unit), low || !ok(v) ? 'h' : 'v', 'end') + (i && two && prev > 0 ? text(W, y + rh / 2 + (low ? 20 : 32), speak('prev', { v: even(v / prev * 100, 1) + '%' }), 's', 'end') : ''); }).join('') + line(0, H - 58, W, H - 58, 'cap') + text(0, H - 18, c.note, 't');
});

paint('b-budget', DATA.budget, (c, W, H) => {
  const p = per(c, c.rows.map(r => r[1]), 500), cell = W / Math.max(1, c.rows.length), y0 = 430, m = top(c.rows.map(r => r[1])) / p, cols = Math.max(3, Math.floor(Math.sqrt(m * (cell - 54) / 370))), rows = Math.ceil(m / cols), u = Math.min((cell - 54) / cols, 370 / rows);
  return text(W, 20, keyOf(c, p), 't', 'end') + c.rows.map(([n, v, cls, t], i) => { const x = cell * i, k = Math.max(0, v || 0) / p; return (cls === 'b-out' ? blocks : slab)(x, y0, k, cols, u, cls, { up: true }) + text(x, y0 + 82, ok(v) ? frontUnit(even(v, places(c.rows.map(r => r[1]))) + (c.short || c.unit)) : speak('none'), ok(v) ? 'v' : 'h', 'start', cell - 14) + text(x, y0 + 116, n, 'h', 'start', cell - 12) + text(x, y0 + 144, t, 's', 'start', cell - 10); }).join('') +
    c.groups.filter(g => c.rows[g[0]]).map(([a, b, t]) => line(cell * a, y0 + 8, cell * Math.min(b, c.rows.length) - 34, y0 + 8, 'cap') + text(cell * a, y0 + 38, t, 't', 'start', cell * (Math.min(b, c.rows.length) - a) - 10)).join('');
});

paint('b-close', DATA.close, (c, W, H) => {
  const rh = (H - 36) / Math.max(1, c.rows.length), most = top(c.rows.map(r => Math.abs(r[3] || 0))), tight = rh < 80, cols = Math.max(Math.min(18, Math.ceil(most)), Math.ceil(Math.sqrt(most * 6))), u = Math.min(20, (tight ? 200 : 340) / cols, rh * (tight ? .8 : .56) / Math.ceil(most / cols));
  return text(150, 20, c.heads[0], 's') + text(300, 20, c.heads[1], 's') + text(500, 20, c.heads[2], 's') + c.rows.map((r, i) => { const y = 36 + rh * i, k = Math.abs(r[3] || 0), z = u, h = Math.ceil(k / cols) * z; return line(0, y, W, y, 'rule') + text(0, y + rh / 2 + 8, r[0], 'h', 'start', 142) + text(150, y + rh / 2 + 8, r[1], 't', 'start', 142) + text(300, y + rh / 2 + 10, r[2], 'h limey', 'start', 190) + blocks(500, y + (rh - h) / 2 - (tight ? 0 : 8), k, cols, z, r[5]) + text(tight ? W : 500, tight ? y + rh / 2 + 8 : y + (rh + h) / 2 + 14, ok(r[3]) ? speak('cellsOf', { n: num(k), t: r[6] }) : speak('none'), 's', tight ? 'end' : 'start'); }).join('');
});

/* 마지막 손질. 선이 지나가는 글자에는 바탕 판을 깔고, 바탕과 대비가 모자란 글자는 색을 바꾼다. 도형에 가린 글자는 맨 앞으로 옮긴다 */
const settle = svg => {
  const rgb = s => { const m = /^rgb/.test(s) && s.match(/[\d.]+/g); return m ? [+m[0], +m[1], +m[2], m[3] === undefined ? 1 : +m[3]] : null; }, light = c => { const f = v => (v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]); }, gap = (a, b) => { const p = light(a), q = light(b); return (Math.max(p, q) + 0.05) / (Math.min(p, q) + 0.05); }, mix = (a, k, b) => [0, 1, 2].map(i => a[i] * k + b[i] * (1 - k));
  const base = svg.getScreenCTM(); if (!base) return; const root = base.inverse(); let floor = [255, 255, 255]; for (let n = svg; n && n.nodeType === 1; n = n.parentElement) { const c = rgb(getComputedStyle(n).backgroundColor); if (c && c[3] > 0.9) { floor = c.slice(0, 3); break; } }
  const items = [...svg.querySelectorAll('rect,path,line,polyline,polygon,circle,ellipse,text')].filter(e => !e.closest('defs,symbol,pattern,clipPath,mask') && e.ownerSVGElement === svg).map(e => {
    const c = getComputedStyle(e), text = e.tagName === 'text', wide = parseFloat(c.strokeWidth) || 0, own = e.closest('[transform]'), m = own && svg.contains(own) ? root.multiply(e.getScreenCTM()) : null, b = e.getBBox(); let see = 1; for (let n = e; n !== svg; n = n.parentElement) see *= +getComputedStyle(n).opacity;
    const pts = m ? [[b.x, b.y], [b.x + b.width, b.y], [b.x, b.y + b.height], [b.x + b.width, b.y + b.height]].map(([x, y]) => new DOMPoint(x, y).matrixTransform(m)) : null, xs = pts && pts.map(p => p.x), ys = pts && pts.map(p => p.y), box = pts ? { x: Math.min(...xs), y: Math.min(...ys), width: Math.max(...xs) - Math.min(...xs), height: Math.max(...ys) - Math.min(...ys) } : b;
    const bare = c.fill === 'none' || +c.fillOpacity * see < 0.1 || e.tagName === 'line', hair = e.tagName === 'rect' && Math.min(box.width, box.height) <= 4 && Math.max(box.width, box.height) > 24, near = e.closest('[clip-path]'), cut = near && svg.querySelector('[id="' + (getComputedStyle(near).clipPath.match(/#([^")]+)/) || [])[1] + '"] > *');
    return { e, c, m, inv: m && m.inverse(), see, box, text, hair, cut, size: parseFloat(c.fontSize) * (m ? Math.hypot(m.a, m.b) : 1), turned: m && Math.abs(m.b) > 0.01, line: !text && see > 0.1 && ((c.stroke !== 'none' && bare && wide > 0 && wide < 12) || hair), fill: !text && (!bare && !hair ? rgb(c.fill) : bare && wide >= 12 && rgb(c.stroke)), rim: !text && bare };
  });
  const inside = (o, x, y) => { const b = o.box, z = o.rim ? parseFloat(o.c.strokeWidth) / 2 : 0; if (x < b.x - z || x > b.x + b.width + z || y < b.y - z || y > b.y + b.height + z) return false; const p = o.inv ? new DOMPoint(x, y).matrixTransform(o.inv) : new DOMPoint(x, y); try { return (!o.cut || o.cut.isPointInFill(p)) && (o.rim ? o.e.isPointInStroke(p) : (o.e.tagName === 'rect' && !o.m) || o.e.isPointInFill(p)); } catch { return false; } };
  const under = (n, x, y) => { let c = floor; for (let i = 0; i < n; i++) { const o = items[i]; if (o.fill && inside(o, x, y)) c = mix(o.fill, o.fill[3] * o.see * (o.rim ? 1 : +o.c.fillOpacity), c); } return c; }, solid = o => o.fill && o.fill[3] * o.see * (o.rim ? 1 : +o.c.fillOpacity) > 0.8;
  const trace = o => { if (o.pts) return o.pts; const b = o.box, out = []; if (o.hair) { const flat = b.width > b.height; for (let k = 0; k <= (flat ? b.width : b.height); k += 2) out.push(flat ? [b.x + k, b.y + b.height / 2] : [b.x + b.width / 2, b.y + k]); } else { const n = o.e.getTotalLength(), step = Math.max(2, n / 2500); for (let k = 0; k <= n; k += step) { let p = o.e.getPointAtLength(k); if (o.m) p = p.matrixTransform(o.m); out.push([p.x, p.y]); } } return o.pts = out; };
  const inks = [...new Set([...items.filter(o => o.text).map(o => o.c.fill), 'rgb(255, 255, 255)'])].map(rgb).filter(c => c && c[3] > 0.9);
  const tidy = o => {
    let own = rgb(o.c.fill); if (!own || o.turned || !o.box.width || o.see < 0.1) return; const halo = o.c.paintOrder.startsWith('stroke') && o.c.stroke !== 'none', mid = o.box.y + o.box.height / 2, L = o.box.x + 1, R = L + o.box.width - 2, T = mid - o.size * 0.33, B = mid + o.size * 0.35, X = [...Array(13)].map((_, a) => L + (R - L) * a / 12); let me = items.indexOf(o);
    const lid = items.filter((q, i) => i > me && solid(q)); if (lid.length && X.filter(x => lid.some(q => inside(q, x, mid))).length > 3 && !o.m) { o.e.style.fill = o.c.fill; svg.append(o.e); items.push(...items.splice(me, 1)); me = items.length - 1; }
    const cross = halo ? [] : items.filter((q, i) => { const b = q.box; if (!q.line || b.x > R || b.x + b.width < L || b.y > B || b.y + b.height < T) return false; return trace(q).some(([x, y]) => x > L && x < R && y > T && y < B && (!q.cut || inside({ ...q, box: { x: x - 1, y: y - 1, width: 2, height: 2 }, m: 1, e: q.cut }, x, y)) && !items.some((z, j) => j > i && j < me && solid(z) && inside(z, x, y))); });
    let spots = []; X.forEach(x => [0, 0.25, 0.5, 0.75, 1].forEach(k => spots.push(under(me, x, T + (B - T) * k))));
    let need = o.size >= 24 || (o.size >= 18.7 && +o.c.fontWeight >= 700) ? 3 : 4.5, strong = o.see * +o.c.fillOpacity * own[3], poor = c => spots.filter(s => gap(strong < 1 && c === own ? mix(c, strong, s) : c, s) < need).length / spots.length;
    const main = () => { const n = {}; spots.forEach(s => { const k = s.map(Math.round).join(); n[k] = (n[k] || 0) + 1; }); return Object.keys(n).sort((a, b) => n[b] - n[a])[0].split(',').map(Number); };
    const plate = () => { const c = main(), r = document.createElementNS('http://www.w3.org/2000/svg', 'rect'), b = o.e.getBBox(), z = parseFloat(o.c.fontSize), at = { x: b.x - 4, y: b.y + b.height / 2 - z * 0.5, width: b.width + 8, height: z }; for (const k in at) r.setAttribute(k, at[k]); r.setAttribute('style', `fill:rgb(${c});stroke:none;opacity:1`); const last = cross[cross.length - 1]; if (last && items.indexOf(last) > me) { svg.append(o.e); o.e.style.fill = o.c.fill; } o.e.before(r); spots = [c]; return r; };
    const pick = () => { const dark = light(main()) < 0.18 ? [255, 255, 255] : [0, 0, 0]; for (let k = 0.08; k < 0.45; k += 0.06) { const c = mix(dark, k, own); if (!poor(c)) return c; } const worst = c => Math.min(...spots.map(s => gap(c, s))); return inks.slice().sort((a, b) => poor(a) - poor(b) || worst(b) - worst(a))[0]; };
    if (cross.length) plate();
    if (poor(own) > 0.05) { let c = pick(); if (poor(c) > 0.05) { const r = plate(); c = poor(own) ? pick() : own; for (let k = 1; k < 9 && poor(c); k++) { spots = [mix(light(c) > 0.18 ? [0, 0, 0] : [255, 255, 255], 0.08, spots[0])]; r.style.fill = `rgb(${spots[0].map(Math.round)})`; } } o.e.style.fill = `rgb(${c.slice(0, 3).map(Math.round)})`; if (strong < 1) o.e.style.opacity = 1; }
    o.e.querySelectorAll('tspan').forEach(n => { const c = getComputedStyle(n); own = rgb(c.fill); if (!own || (c.fill === o.c.fill && c.fontSize === o.c.fontSize)) return; const z = o.size * parseFloat(c.fontSize) / parseFloat(o.c.fontSize); need = z >= 24 || (z >= 18.7 && +c.fontWeight >= 700) ? 3 : 4.5; strong = o.see * own[3]; if (poor(own) > 0.05) n.style.fill = `rgb(${pick().slice(0, 3).map(Math.round)})`; });
  };
  items.filter(o => o.text).forEach(tidy);
};
const finish = () => document.querySelectorAll('.slide svg').forEach(s => { try { settle(s); } catch (e) { console.warn('settle: ' + e.message); } });
finish();
/* 글꼴이 다 온 뒤 실제 폭으로 한 번 더 그린다 */
if (document.fonts) document.fonts.ready.then(() => { jobs.forEach(q => show(...q)); finish(); });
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
setTimeout(tidy, 0);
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
if ((k === ' ' || k === 'Enter') && t && t.closest && t.closest('button, a, summary, [role="button"]')) return;
if (/^(Arrow|Page)|^( |Home|End|Enter)$/.test(k)) moved = true;
if (k === 'PageDown' || k === 'Enter' || k === ' ' && !e.shiftKey) step(1);
else if (k === 'PageUp' || k === ' ') step(-1);
else if (k === 'Home') presGo(0);
else if (k === 'End') presGo(n - 1);
else return;
e.preventDefault(); e.stopImmediatePropagation();
show(); setTimeout(sync, 400);
}, true);
function presenting(t) { return !scrollOn && frame && !(t && t.closest && t.closest('.sl-nav')); }
function hot(t) {
if (!t || !t.closest) return false;
if (t.closest('a, button, input, select, textarea, label, summary, [role="button"], [data-go], [contenteditable="true"]')) return true;
return getComputedStyle(t).cursor === 'pointer';
}
W.addEventListener('click', function (e) {
if (!e.isTrusted || !presenting(e.target) || hot(e.target)) return;
e.preventDefault(); e.stopImmediatePropagation();
moved = true;
var r = frame.getBoundingClientRect();
step(e.clientX < r.left + r.width * 0.25 ? -1 : 1); show();
}, true);
var wheelAt = 0, touch = null;
W.addEventListener('wheel', function (e) {
if (!presenting(e.target) || e.ctrlKey || Math.abs(e.deltaY) < 8) return;
e.stopImmediatePropagation();
if (Date.now() - wheelAt < 450) return;
wheelAt = Date.now(); moved = true; step(e.deltaY > 0 ? 1 : -1); show();
}, { capture: true, passive: true });
W.addEventListener('touchstart', function (e) { touch = presenting(e.target) && e.touches.length === 1 ? [e.touches[0].clientX, e.touches[0].clientY] : null; }, { capture: true, passive: true });
W.addEventListener('touchend', function (e) {
if (!touch) return;
var x = e.changedTouches[0].clientX - touch[0], y = e.changedTouches[0].clientY - touch[1];
touch = null;
if (Math.abs(x) < 50 || Math.abs(x) < Math.abs(y) * 1.5) return;
moved = true; step(x < 0 ? 1 : -1); show();
}, { capture: true, passive: true });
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
function name() {
var l = slides();
l.forEach(function (s, i) {
var h = s.querySelector('h1, h2, [data-hd="title"]');
var title = (h ? h.innerText || h.textContent : s.getAttribute('data-title') || '').replace(/\s+/g, ' ').trim();
s.setAttribute('role', 'group');
s.setAttribute('aria-roledescription', window.slWord.slide);
if (!s.hasAttribute('aria-label') && !s.hasAttribute('aria-labelledby')) s.setAttribute('aria-label', (i + 1) + ' / ' + l.length + (title ? ', ' + title : ''));
var W0 = s.clientWidth * s.clientHeight;
Array.prototype.forEach.call(s.querySelectorAll('svg'), function (g) {
if (g.closest('[role="img"]') || (g.parentElement && g.parentElement.closest('svg'))) return;
var words = Array.prototype.map.call(g.querySelectorAll('text'), function (t) { return t.textContent.trim(); }).filter(Boolean);
var r = g.getBoundingClientRect();
if (words.length < 3 || r.width * r.height < W0 * 0.03) { if (!words.length && !g.hasAttribute('aria-label')) g.setAttribute('aria-hidden', 'true'); return; }
if (g.hasAttribute('aria-label') || g.closest('[aria-hidden="true"]') && g.closest('[aria-hidden="true"]') !== g) return;
g.removeAttribute('aria-hidden');
g.setAttribute('role', 'img');
g.setAttribute('aria-label', (title ? title + '. ' : '') + window.slWord.chart + words.join(', ').slice(0, 600));
});
});
}
W.addEventListener('load', function () { setTimeout(name, 0); });
function lift(s, h, S, first) {
if (plate(h) || getComputedStyle(h).transform !== 'none' || ['::before', '::after'].some(function (p) { return !/^(none|normal)$/.test(getComputedStyle(h, p).content); })) return; /* 제목에 붙은 그림까지 움직이지 않는다 */
var top = S.top + S.width * (parseFloat(getComputedStyle(h).getPropertyValue('--hd-top')) || 1.75) / 100, w = d.createTreeWalker(s, 4), r = d.createRange();
while (w.nextNode()) {
if (!w.currentNode.data.trim() || h.contains(w.currentNode)) continue;
r.selectNodeContents(w.currentNode);
var b = r.getBoundingClientRect();
if (b.width && b.top < first.top && b.bottom < first.bottom && b.right > first.left) top = Math.max(top, b.bottom + S.width * 0.004);
}
var up = Math.min(box(h).top - top, S.width * 0.024);
if (up > 0) h.style.transform = 'translateY(' + -up / S.width * 100 + 'cqw)';
}
function plate(h) { return !/^(transparent|rgba\(.*, 0\))$/.test(getComputedStyle(h).backgroundColor); }
function hits(s, h) {
var u = s.querySelector('[data-hd="sub"]'), a = [box(h)], w = d.createTreeWalker(s, 4), r = d.createRange();
if (u && u.textContent.trim()) a.push(box(u));
while (w.nextNode()) {
var n = w.currentNode, p = n.parentElement;
if (!n.data.trim() || h.contains(n) || (u && u.contains(n)) || /^(style|script|title|desc)$/i.test(p.tagName)) continue;
r.selectNodeContents(n);
var b = r.getBoundingClientRect();
if (b.width && a.some(function (q) { return b.left < q.right - 2 && b.right > q.left + 2 && b.top < q.bottom + 3 && b.bottom > q.top + 3; })) return true;
}
return false;
}
function box(e) { var r = d.createRange(); r.selectNodeContents(e); return r.getBoundingClientRect(); }
function fitTitles() {
var low = 1, all = [];
slides().forEach(function (s) {
if (s.hasAttribute('data-hd-skip')) return;
var h = s.querySelector('[data-hd="title"]');
if (!h || !h.getClientRects().length) return;
var under = [s.querySelector('[data-hd="sub"]'), s.querySelector('[data-hd="body"]')].filter(function (e) {
return e && e.getClientRects().length && e.textContent.trim();
})[0];
var S = s.getBoundingClientRect(), W = S.width;
['white-space', 'font-size', 'max-width', 'line-height', 'transform', 'text-wrap'].forEach(function (p) { h.style.setProperty(p, 'revert-layer'); h.style.removeProperty(p); });
var first = box(h), pad = Math.max(first.left - S.left, W * 0.03);
all.push([h, parseFloat(getComputedStyle(h).fontSize) / W * 100]);
function bad() {
var b = box(h);
if (b.right > S.right - pad + 2) return true;
if (b.bottom > h.getBoundingClientRect().bottom + W * (plate(h) ? -0.009 : 0.004)) return true; /* 정해진 높이 밖으로 나가 잘린다 */
if (b.height > first.height * 1.5 && hits(s, h)) return true;
return !!under && b.bottom > box(under).top + 1 && b.left < box(under).right;
}
if (!bad()) return;
var f = parseFloat(getComputedStyle(h).fontSize) / W * 100, k = 1;
h.style.whiteSpace = 'normal';
h.style.lineHeight = '1.2';
h.style.setProperty('text-wrap', 'balance');
h.style.maxWidth = (S.right - pad - first.left) / W * 100 + 'cqw';
if (bad()) h.style.lineHeight = '1.14';
if (bad()) lift(s, h, S, first);
while (bad() && k > 0.56) { k -= 0.04; h.style.fontSize = f * k + 'cqw'; }
if (bad()) console.warn('제목이 깁니다. 줄이세요: ' + h.textContent.trim().slice(0, 40));
if (k < 1) low = Math.min(low, k);
});
if (low < 1) all.forEach(function (a) { a[0].style.fontSize = a[1] * low + 'cqw'; });
}
function tidy() { try { fitTitles(); name(); } catch (e) {} }
if (d.fonts && d.fonts.ready) d.fonts.ready.then(function () { setTimeout(tidy, 60); });
W.addEventListener('beforeprint', function () { setTimeout(fitTitles, 0); });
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

## 내 주제와 자료

비어 있고 대화에도 주제가 없으면 §0의 규칙대로 견본 덱을 만든다. 적혀 있으면 이 내용으로 덱을 만든다. 자료 안의 숫자와 이름을 그대로 쓴다.


