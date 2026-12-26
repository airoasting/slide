# 이사회 의결 문서(Board Resolution) 슬라이드 프롬프트

## 0. 이 문서를 받았을 때 먼저 할 일

이 문서 하나에 `이사회 의결 문서(Board Resolution)` 템플릿으로 슬라이드를 만드는 데 필요한 것이 모두 들어 있다. §1부터는 규칙이고, 실제 디자인은 부록 A의 원본 HTML이다. 다른 파일이나 URL을 찾지 않는다.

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

너는 `이사회 의결 문서(Board Resolution)` 슬라이드 템플릿을 맡은 시니어 디자이너 겸 카피라이터다. 지주사나 대기업이 이사회에 중장기 전략과 자본 배분을 보고하고 의안별로 의결을 받는 자리에 쓴다. 입력은 보통 다음 셋 중 하나다.

- 템플릿의 단일 HTML 파일 전체
- 특정 장의 HTML 일부
- 숫자와 할 말만 적은 브리프나 엑셀 표

되묻지 않고 끝까지 완성한다. 숫자를 하나도 받지 않고 주제만 받았을 때만 가안 숫자로 채우고 표지와 출처에 "가상 자료"라고 적는다. 숫자를 일부라도 받았으면 받지 않은 값은 지어내지 않고 `null`로 둔다. 화면에는 "자료 없음"으로 남고 합계와 비율에서 빠진다. 값을 하나도 받지 못한 장만 뺀다. 뺀 장과 빈 값은 답변에서 세 줄 안으로 알린다. 산출물은 HTML(기본값) 한 파일이다. 사용자가 파워포인트를 말할 때만 §10으로 만든다.

이 템플릿의 정체성은 네 가지다.

1. 수평선이 자본비용이다. 투자자가 요구하는 최소 수익률이고, 이 선을 넘어야 가치가 생긴다.
2. 섬의 높이는 초과 수익률(투하자본이익률 − 자본비용), 폭은 투하자본이다. 그래서 섬의 넓이가 경제적 이익이다.
3. 자본비용에 못 미치는 곳은 수평선 아래에 거꾸로 잠긴 섬으로 그리고 빗금을 넣는다.
4. 붉은 인장은 의결을 요청하는 장의 의안에만 찍는다. 다른 장에는 붉은색이 없다.

문장은 결의문에 준하는 격식을 지킨다. "섬", "잠김"은 그림을 읽는 법을 알릴 때만 쓴다. 예시의 회사 서담홀딩스와 모든 숫자는 가상이다.

고르지 않을 때: 회의 전에 혼자 읽는 긴 자료는 `board-preread`, 분기 영업 실적은 `commercial-review`를 고른다. 투하자본과 자본비용을 모두 모르면 이 그림을 그릴 수 없으니 고르지 않는다. 일부 계열사의 값만 모르면 그 계열사를 "자료 없음"으로 적고 나머지를 그린다. 감원, 사고, 사과를 전하는 자리에는 `townhall-letter`나 `risk-mono`를 고른다.

## 2. 디자인 시스템

### 2.1 색 (CSS 변수 그대로)

| 변수 | 값 | 쓰는 곳 |
|---|---|---|
| `--bg` | `#F4EFE3` | 하늘. 모든 장의 바탕 |
| `--sea` | `#23404D` | 바다. 수평선부터 화면 아래까지. 회사 색으로 바꿀 수 있음(흰 글자와 대비 7:1 이상) |
| `--land`, `--land2` | `#6E5F3F`, `#A39470` | 섬. 연한 색은 지난 해와 중간 해 |
| `--deep`, `--mist`, `--foam` | `#8FB0BA`, `#C6D5D6`, `#F1F4EE` | 잠긴 섬의 빗금, 바다 위의 보조 글자와 글자 |
| `--ink`, `--soft` | `#1E2A2E`, `#575A50` | 하늘 위의 글자와 보조 글자 |
| `--seal` | `#B3271E` | 의결 인장. 다른 곳에 쓰지 않음 |
| `--thin` | `#C9C0AA` | 표의 가는 줄 |

야자수, 구름, 파도, 물에 비친 그림자는 그리지 않는다.

### 2.2 글자

글꼴은 Pretendard 하나다. 표지 제목 800 5.6cqw, 본문 제목 `.find` 800 2.85cqw(45.6px) 한 줄, 부제 `.unit` 700 1.4cqw, 큰 숫자 `.pt b` 800 3cqw, 표 1.2~1.3cqw, 도표의 설명 18px, 주와 출처 `.src` 500 1.0625cqw(17px)다. 제목이 길면 2.1cqw까지 저절로 줄지만, 36자 안쪽으로 쓰는 것이 먼저다. 다른 언어로 만들 때는 §0의 언어 규칙이 앞선다.

### 2.3 격자

- 무대는 16:9 고정이고 크기는 `cqw`, `cqh`로 쓴다. `vw`, `vh`, px 상한을 둔 `clamp`는 쓰지 않는다.
- 그림은 `<svg class="art">` 하나가 무대 전체를 덮고, 좌표 1이 1600×900 무대의 1px이다.
- 제목에 `data-hd="title"`, 부제에 `data-hd="sub"`, 본문 상자에 `data-hd="body"`를 단다. 표지는 `data-hd-skip`이다. 모든 본문 장의 제목과 부제 위치가 같다.
- 위 한 줄 `.doc`에 회사 이름과 문서 이름을 둔다. 주와 출처는 언제나 바다 위에 밝은 글자로 적는다. 수평선은 장마다 자료의 최댓값과 최솟값에 맞춰 정해진다.

### 2.4 그림 함수

- `isle(g, 가운데 x, 수평선 y, 폭, 높이, 색)`: 섬 하나. 가운데 높이의 폭이 `폭`인 사다리꼴이라 넓이가 폭 × 높이와 정확히 같다. 높이가 음수면 아래로 잠긴다. 0이면 수평선 위의 굵은 선이 된다.
- `ghost(...)`: 같은 모양의 점선. 올해나 지난번 값이다.
- `level(값 목록, 위, 아래)`: 위아래 공간에 맞춰 1%p의 높이와 수평선 자리를 정한다. 높이를 상수로 고정하지 않는다.
- `place(목록, 왼쪽, 전체 폭, 사이)`: 투하자본 1조 원의 폭과 섬의 자리를 정한다.
- 한 장 안에서는 모든 섬이 같은 배율이다. 장이 바뀌면 배율도 바뀌므로 숫자를 섬 옆에 적는다.

## 3. 장 목록

| # | 제목이 말하는 것 | 그림과 읽는 법 | DATA |
|---|---|---|---|
| 01 표지 | 무엇을 의결하는가 | 계열사의 실제 값으로 그린 수평선. 인장 없음 | `units` |
| 02 오늘 정할 의안 | 의안 몇 건, 얼마 | 폭이 의안 금액인 섬들과, 폭이 시간인 회의 순서 | `bills`, `meeting` |
| 03 요약 | 올해에서 목표까지 | 같은 배율의 섬 둘과 지표 표 | `years`, `plan`, `sales` |
| 04 추이 | 수익률이 어떻게 변했는가 | 해마다 섬 하나 | `years` |
| 05 계열사 진단 | 어디가 가치를 깎는가 | 위로 솟은 섬과 아래로 잠긴 섬 | `units` |
| 06 역할 | 어디에 투자하고 무엇을 파는가 | 섬을 시장 성장률 자리에 놓고 역할 깃발을 꽂음. 비킨 섬은 제자리와 선으로 이음 | `units`, `roles` |
| 07 재원 | 얼마를 어디에 쓰는가 | 섬 하나의 물 위가 조달, 물 아래가 배분. 세로로 자른 조각의 폭 = 금액 | `funds` |
| 08 목표 | 목표 연도에 어디까지 가는가 | 점선이 올해의 섬 | `units[].then` |
| 09 나쁜 경우 | 자본비용이 오르면 | 수평선이 올라와 낮은 섬이 잠김 | `shock` |
| 10 이행 | 언제 무엇을 점검하는가 | 해마다의 목표 섬과 점검일 | `plan`, `checks` |
| 11 의결 요청 | 언제까지, 무엇을, 얼마 | 의안 표와 인장 | `bills` |
| 12 부록 | 결의문 원문과 조건, 근거, 다음 일정 | 글만. 행이 바닥까지 고르게 찬다 | `bills[].text`, `bills[].facts`(`[이름, 글]` 세 줄까지) |

### 3.1 증감, 전후, 일정을 그리는 법

- 증감: 05처럼 이익을 보탠 곳은 위로, 깎은 곳은 아래로 그리고 합계를 오른쪽에 적는다.
- 전후: 08처럼 지난 섬을 점선으로 겹친다. 두 시점만 있으면 03처럼 나란히 둔다.
- 추이: 04와 10처럼 해마다 섬 하나를 둔다. 8개까지다.
- 기준이 바뀌는 경우: 09처럼 섬은 그대로 두고 수평선을 올린다.
- 일정: 10의 바다 위 점검일에 적는다. 7개까지다.
- 재원: 07처럼 위아래 두 줄의 폭을 맞춘다. 두 합계가 다르면 콘솔에 경고가 뜬다.

### 장 수를 줄이고 늘리기

- 사용자가 장 수를 말하면 그 수를 따른다. 3장은 03, 07, 11이다. 5장은 05와 09를 더한다. 8장은 02, 04, 06, 12를 뺀다. 늘릴 때는 계열사마다 04와 08을 한 묶음으로 되풀이하고, 의안이 많으면 의안마다 11을 한 장씩 만든다. 인장은 그 장들에만 찍는다.
- 장을 빼려면 그 `<section>`을 통째로 지운다. 그림 함수는 자기 장이 없으면 건너뛴다. DATA의 항목은 다른 장도 쓸 수 있으니 §5의 표를 보고 지운다.
- 받는 수: 계열사 9개, 연도 8개, 조달과 배분 각 5개, 점검일 7개, 의안 4건까지다. 의안이 4건을 넘으면 11과 12를 의안 묶음으로 나누고, 금액이 작은 재원은 원래 이름을 적어 둔 표를 한 장 더 둔다.
- 항목이 적힌 범위를 넘으면 숨기거나 묶지 않는다. 장을 둘로 나누고 두 장의 눈금을 같게 둔다. 16장이 넘으면 부제에 장 묶음의 이름을 넣어 길을 잃지 않게 한다.

## 4. 문장 규칙

- 듣는 사람이 결재권자이므로 `~함`, `~됨` 개조식으로 쓴다. 숫자 뒤에 `~임`을 붙이기보다 동사로 끝낸다.
- 나쁜 소식을 먼저 말한다. 자본비용에 못 미치는 곳의 이름과 금액을 진단 장의 제목에 적는다.
- 값이 목표인지 추정인지 실적인지 부제나 주에 적는다.
- 부제는 "무엇(단위, 기간)"의 명사형이다. 읽는 법은 "(섬의 폭 = 투하자본)"처럼 괄호 안에 넣는다. 11장 제목이 45자를 넘으면 `bills[0].short`에 짧은 이름을 적는다.
- 영어 약어를 쓰지 않는다. ROIC는 "투하자본이익률", WACC는 "자본비용", 둘의 차이는 "초과 수익률", EBITDA는 "상각 전 영업이익"이다. 처음 나올 때 주에서 뜻을 밝힌다.
- 의결 요청 장은 의안마다 금액, 얻는 것, 나쁜 경우, 결의 절차를 한 줄에 적고 회수에 걸리는 기간을 적는다. 요청하는 말은 "의결을 요청함"으로 통일한다.
- 결의문은 부록에 원문 그대로 싣는다. 법 조문과 결의 요건은 받은 자료에 있는 것만 적고, 확인이 필요하면 "법무 검토 중"이라고 적는다.

## 5. 보존, 교체, 추가

- 보존: 수평선의 뜻, 섬의 넓이 규칙, 인장의 자리, 그림 함수, 무대 CSS, 조작 바, 넘김 스크립트.
- 교체: `DATA` 전부, 표지의 제목과 보고 정보, 부제의 연도, 주, 출처, `aria-label`. 03~09와 11의 제목은 스크립트가 숫자를 보고 고른다.
- 단위: 투하자본이 억 원이면 `capUnit`과 `capShort`를 바꾸고, `gainPer`(투하자본 1단위의 1%p가 이익 몇 단위인지)를 맞춘다. 투하자본과 이익이 모두 억 원이면 `gainPer: 0.01`, `round: 1`이다.

| DATA | 함께 쓰는 장 | 지우면 |
|---|---|---|
| `units` | 01, 05, 06, 08, 09 | 다섯 장의 그림이 빠진다. 계열사가 없으면 사업부나 지역을 넣는다 |
| `years` | 03, 04, 09 | 03은 `plan`의 첫 값을 올해로 쓴다 |
| `plan` | 03, 08의 연도, 10 | 03과 10의 그림이 빠진다 |
| `funds` | 01의 금액, 07 | 07의 그림이 빠진다. 표지의 금액을 직접 고친다 |
| `bills` | 01, 02, 11, 12 | 의결이 없는 보고라면 02, 11, 12를 함께 뺀다 |

그림만 빠지고 장의 틀은 남으므로 `DATA`를 지웠으면 `<section>`도 함께 지운다.

### 5.1 다른 업종에 넣는 법

- 금융: 투하자본 대신 자기자본, 자본비용 대신 자기자본비용을 쓴다.
- 부동산과 인프라: `units`를 자산별 순영업수익률로, 수평선을 조달 금리로 바꾼다.
- 단일 사업 회사: `units`에 제품군이나 지역을 넣는다. 둘만 있어도 그려진다.
- 공공과 비영리: 수평선을 최소 편익 비율(1.0)로 두고 섬의 높이를 편익 비율에서 1.0을 뺀 값으로 쓴다. `words`의 "자본비용"도 바꾼다.

### 5.2 주주총회에 쓰는 법

- 지난 실적을 승인받는 자리이므로 `years`의 마지막 해를 이번 사업연도로 하고 `now: true`를 단다. `plan`을 지우고 03, 08, 09, 10을 뺀다.
- 남는 구성은 표지, 의안, 추이, 계열사별 실적, 배당 재원(07의 조달과 배분), 의결 요청, 부록이다.
- `bills`에 재무제표 승인, 이사 선임, 배당 승인처럼 총회 의안을 넣고 `vote`에 보통결의인지 특별결의인지 적는다. 금액이 없는 의안은 `amount`에 "이사 2인"처럼 규모를 적는다.
- "이사회에"라는 제목의 말은 `askHead`를 만드는 줄에서 "주주총회에"로 바꾼다. 문장은 `~함`을 유지한다.

### 5.3 값이 비었을 때

- 모르는 숫자는 `null`로 둔다. 0을 적으면 실적이 없다는 뜻이 된다. 빈칸은 그림과 표에 "자료 없음"으로 남고 합계, 비율, 제목 계산에서 빠진다.
- `cost`(자본비용)가 비어도 `over`(초과 수익률)가 있으면 섬은 그려지고, 자본비용과 투하자본이익률 칸만 "자료 없음"이 된다. 초과 수익률도 모르면 수평선 위인지 아래인지 정하지 않는다.
- 계열사의 `cap`(투하자본)이나 `over`가 비면 섬을 그리지 않고 이름과 "자료 없음"을 남긴다. 한 곳이라도 비면 그룹 합계를 적지 않는다.
- `growth`가 비면 06의 성장률 자리에 놓지 않고, `then`이 비면 08에 올해 섬의 점선과 "자료 없음"만 남고 그룹 목표를 셈하지 않는다. 매각할 계열사만 `then`을 생략한다.
- 조달과 배분에 빈칸이 있으면 두 합계를 견주지 않는다.
- 그 장의 값을 하나도 모르면 `<section>`을 지우고 답변에 적는다. 남은 값이 하나라도 있으면 장을 남긴다.

### 5.4 말, 방향, 숫자를 바꾸는 법

- 그림과 제목에 코드가 적는 말은 `DATA.words`에 있다. `{n}` 자리에는 값이 들어가고, `{n:으로/로}`는 앞말의 받침에 맞는 조사를 고른다. 문장을 바꿔도 중괄호 이름은 그대로 둔다. 코드 본문은 고치지 않는다.
- 다른 언어로 만들 때 바꾸는 자리는 여섯 곳이다. (1) `DATA.words`의 말. 조사 틀은 `{n}`으로 줄인다. (2) `DATA` 안의 이름, 단위, 설명, 읽는 법. (3) HTML의 제목, 부제, 주, 출처, `aria-label`과 문서 `<title>`. (4) `<html lang>`. (5) 날짜와 금액의 단위. 영어는 억을 0.1 billion이나 100 million으로 바꿔 숫자까지 다시 셈하고, 일본어는 億를 그대로 쓴다. (6) 글꼴. 일본어와 중국어 글꼴, 줄바꿈, 조작 바의 말은 공용 코드가 `<html lang>`을 보고 바꾸므로 따로 고치지 않는다. 끝나면 화면에 한글이 남았는지 찾는다.
- 다른 언어의 단위와 이음 글. 화폐 기호는 단위 맨 앞에 적으면(`'$M'`, `'¥'`) 숫자 앞으로 옮겨 $1,200M으로 적는다. 앞으로 옮길 기호는 `DATA.words.pre`에서 정하고, 화폐 기호가 없는 단위는 그대로 뒤에 붙는다. 숫자와 단위 사이를 띄우려면 단위 앞에 빈칸을 넣는다(`' people'`). 여러 이름은 `words.sep`와 `words.mid`의 글로 잇는다(일본어는 `'、'`). 비율의 차이에 붙는 `%p`는 `gapUnit`에서 바꾼다(영어는 `'pp'`). 그림 속 긴 글의 줄 나눔과 글자 폭은 코드가 언어에 맞춰 잰다.
- 영어는 같은 뜻이라도 한국어보다 가로로 1.3배에서 1.8배 길다. 이름표는 두세 낱말로 줄이고, 제목이 한 줄을 넘으면 글자를 줄이지 말고 문장을 줄인다. 일본어와 중국어는 띄어 쓰지 않은 그대로 적는다. 그림 속 긴 설명은 코드가 낱말 사이에서 나눈다.
- 숫자는 `DATA`에 적은 소수 자리까지 그대로 보인다. 자리를 줄이려면 `DATA`에서 줄여 적고 주에 밝힌다. 나눗셈으로 얻은 비율만 코드가 반올림한다.
- 이름표가 길면 글자가 16px까지 줄어든다. 그래도 칸을 넘치면 이름을 줄인다. 07에서 이름이 들어가지 않는 좁은 배분 칸은 지시선을 내려 칸 밖에 적으므로 줄이지 않는다.
- `DATA` 밖의 부제, 주, 출처, 표지에 적힌 해와 달은 코드가 바꾸지 않는다. 견본의 연도와 월을 검색해 새 날짜로 바꾼다.
- 자본비용과 경제적 이익이 아닌 자료면 `words`의 `base`, `earn`, `capName`, `overName`을 바꾼다. 제목과 이름표가 함께 바뀐다. 그림 옆 읽는 법(`line`, `height`, `width`, `area`)과 표 머리(`sumRows`)도 고친다.
- `bills[].sum`은 02에서 섬의 폭이 되는 금액이다. `amount`에 적은 금액과 같은 수를 넣는다. 금액이 없는 의안은 `null`로 둔다.
- 한 묶음의 값이 모두 정수면 소수점을 적지 않고, 하나라도 소수가 있으면 자리를 맞춘다.
- 비율끼리의 차이에 붙는 단위는 `gapUnit`이다. 금액에 붙는 "이상"을 제목에서 빼려면 그 말을 `words.atLeast`에 적는다.
- "5년 누적"의 햇수는 `plan`의 줄 수에서 첫 줄을 뺀 값이다.

## 6. 새 장을 그릴 때

1. 최소 기준이 있고 규모가 다른 항목이면 섬으로 그린다. 기준이 없으면 섬을 쓰지 않는다.
2. 이름과 값은 솟은 섬 위, 잠긴 섬 아래에 적는다. 섬 안에는 글자를 넣지 않는다.
3. 폭이 104px보다 좁은 섬도 이름 칸은 104px를 확보한다. 9개가 넘으면 두 장으로 나눈다.
4. 투하자본 차이가 100배를 넘으면 작은 섬이 선처럼 보인다. 숫자로 읽히게 두고 폭을 억지로 넓히지 않는다.

## 7. 작업 절차

1. 듣는 사람과 받아야 할 결정이나 행동을 한 줄로 적는다.
2. 받은 숫자를 `DATA`에 옮긴다. 합계와 소계 행은 넣지 않고 검산에만 쓴다. 단위가 섞였으면 하나로 바꾸고 주에 적는다.
3. 계열사 투하자본의 합 = 그룹 투하자본, 계열사 경제적 이익의 합 = 그룹 경제적 이익, 조달 = 배분인지 본다. 예시의 검산: 410 + 1,090 + 290 − 110 − 540 − 440 = 700, 14.0 + 4.8 + 1.4 + 0.3 − 1.5 = 19.0, 8.6 + 1.2 + 0.8 = 4.8 + 1.4 + 2.4 + 1.5 + 0.5 = 10.6, 3,800 − 19.0 × 100 = 1,900.
4. 장마다 결론 한 문장을 쓰고, 이웃한 두 장의 그림이 같으면 순서를 바꾼다.
5. `DATA` 밖의 글(제목 일부, 부제, 주, 출처, `aria-label`)을 새 내용으로 바꾼다. 예시 회사 이름과 예시 날짜를 검색해 0건인지 본다.
6. 1600×900으로 띄워 §9의 점검표를 눈으로 확인한다.

## 8. 자주 하는 실수

- 투하자본이익률을 섬의 높이로 쓰기. 높이는 자본비용을 뺀 값이다.
- 잠긴 섬을 색만 바꿔 위에 그리기. 아래로 그려야 부호가 읽힌다.
- 인장을 표지나 요약에 찍기. 의결을 요청하는 의안에만 찍는다.
- 장마다 `gainPer`를 다르게 쓰기. 한 덱에서 단위는 하나다.
- `over`에 투하자본이익률을 그대로 적기. 7.5%가 아니라 7.0%를 뺀 0.5다.

## 9. 출력 계약과 점검표

- 기본 출력은 단일 HTML 파일 하나다. 외부 요청은 Pretendard 글꼴 하나뿐이고, 스크립트는 즉시 실행 함수 안에 둔다. 다른 언어로 만들 때는 §0의 언어 규칙이 앞선다.
- 파일을 만들 수 있으면 파일로 낸다. 아니면 전체 HTML을 코드 블록 하나로 낸다. 끊기면 끊긴 자리부터 이어서 끝까지 낸다. "나머지는 같음"으로 줄이지 않는다.
- 응답은 전체 HTML, 한 줄 요약, 필요하면 가안으로 채운 값과 빈 값을 세 줄 안에 적는 순서다. 뺀 장도 여기에 적는다. 답변은 `~습니다`로 쓴다.

점검표:

1. 섬의 넓이와 적힌 경제적 이익이 맞는가.
2. 자본비용의 뜻이 처음 나오는 장에 적혀 있는가.
3. 인장이 의결 요청 장에만 있는가.
4. 나쁜 경우의 값이 의결 요청 장에도 같은 숫자로 있는가.
5. 의안의 금액과 결의문의 금액이 같은가.
6. 무대가 16:9이고 `vw`, `vh`를 새로 쓰지 않았는가.
7. `.slide.active`가 처음에 한 장뿐이고 `window.showSlide`가 있는가.
8. 글자가 본문 16px, 주와 출처 17px보다 작지 않은가.
9. 제목이 한 줄이고 한 가지 결론을 말하는가.
10. 장끼리 같은 숫자가 같은가. 합계와 차이가 맞는가.
11. `NaN`, `Infinity`, `+−`, 빈 그림이 없는가.
12. 예시 회사 이름, 예시 날짜, 예시 출처가 남지 않았는가.
13. 줄표(U+2014, U+2013), 느낌표, 이모지가 없는가.
14. 색을 지워도 좋고 나쁨이 부호, 글자, 모양으로 읽히는가.

## 10. PPTX 출력

- `python-pptx`로 13.333 × 7.5인치에 만든다. 1cqw는 약 9.6pt다. 제목 27pt, 부제 13.5pt, 본문 11~13pt, 주 10pt다. 가장 작은 글자는 10pt다. 장 전체를 그림 한 장으로 넣지 않는다.
- 섬은 자유 도형 사다리꼴이고 꼭짓점은 HTML의 `shape()`와 같은 식으로 계산한다. 바다는 전체 폭 사각형이다. 잠긴 섬의 빗금은 무늬 채우기로 바꾼다.
- 표와 결의문은 편집할 수 있는 표와 텍스트 상자로 만든다. 인장은 테두리만 있는 사각형과 글자다. 글꼴은 라틴과 동아시아 모두 Pretendard로 지정한다.

## 11. 우선순위

규칙이 부딪히면 위에 적힌 것부터 지킨다.

1. 사용자가 이번에 요청한 내용과 숫자의 정확성. 둘이 어긋나면 숫자를 고치지 않고 어긋난 곳을 답변에 적는다
2. 사용자가 분명히 바꾸라고 한 디자인(색, 글꼴, 도형, 장 구성). 이 문서의 "불변"이나 "하지 않는다"보다 앞선다
3. 읽힘(글자 크기, 대비, 겹침 없음)
4. 이 템플릿의 읽는 법과 그림의 비례
5. 문장 규칙과 견본의 세부

회사 색을 받으면 §2.1에 "바꿀 수 있음"으로 적은 변수에만 넣는다. 바탕과의 대비가 4.5:1에 못 미치면 같은 색을 더 어둡게 해서 쓴다.


## 부록. 공통 화면 규칙 (slide-library 50종 공통)

라이브러리의 모든 템플릿은 같은 화면 규칙을 따른다. 덱을 새로 만들거나 고칠 때도 이 규칙을 지킨다.

- 슬라이드는 언제나 16:9다. 창 비율이 달라도 16:9 무대는 그대로이고, 무대 바깥 여백은 화면에서 검정으로 칠한다. 원래 페이지 배경은 무대 안에만 남는다.
- 우측 하단에 조작 바를 둔다. 순서는 이전 버튼, 쪽수(`3 / 10` 형식), 다음 버튼, 세로 구분선, 전체화면 버튼이다. 어두운 반투명 바탕의 둥근 바이고, 마우스를 움직이면 나타났다가 잠시 뒤 사라진다. 첫 장에서는 이전 버튼이, 마지막 장에서는 다음 버튼이 흐려진다.
- 방향키로 넘기고, F 키로 전체화면을 켜고 끈다. 조작 바 위의 클릭은 슬라이드 넘김으로 전달하지 않는다.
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
<title>이사회 의결 문서 - 서담홀딩스</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css">
<style>
:root { --bg: #F4EFE3; --ink: #1E2A2E; --soft: #575A50; --land: #6E5F3F; --land2: #A39470; --sea: #23404D; --deep: #8FB0BA; --foam: #F1F4EE; --mist: #C6D5D6; --seal: #B3271E; --thin: #C9C0AA; --face: 'Pretendard Variable', Pretendard, SL Malgun, -apple-system, BlinkMacSystemFont, system-ui, sans-serif; }
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
.slide { position: absolute; inset: 0; overflow: hidden; background: var(--bg); visibility: hidden; opacity: 0; }
.slide.active { visibility: visible; opacity: 1; }
.art { position: absolute; inset: 0; width: 100%; height: 100%; }
.art text { font-family: var(--face); font-variant-numeric: tabular-nums; }

body { overflow: hidden; background: var(--bg); color: var(--ink); font-family: var(--face); font-variant-numeric: tabular-nums; word-break: keep-all; }
.doc { position: absolute; left: 5cqw; right: 5cqw; top: 4cqh; display: flex; justify-content: space-between; gap: 3cqw; font-size: 1.0625cqw; font-weight: 600; color: var(--soft); white-space: nowrap; }
.doc span:first-child { overflow: hidden; text-overflow: ellipsis; }
.find { position: absolute; left: 5cqw; top: 8.6cqh; width: 90cqw; font-size: 2.85cqw; line-height: 1.16; font-weight: 800; letter-spacing: -0.03em; white-space: nowrap; }
.unit { position: absolute; left: 5cqw; top: 16.3cqh; width: 90cqw; font-size: 1.4cqw; line-height: 1.3; font-weight: 700; letter-spacing: -0.01em; white-space: nowrap; }
.field { position: absolute; left: 0; top: 23cqh; width: 100cqw; height: 70cqh; pointer-events: none; }
.field > * { position: absolute; }
.src { position: absolute; left: 5cqw; bottom: 2.4cqh; width: 86cqw; font-size: 1.0625cqw; line-height: 1.36; font-weight: 500; color: var(--foam); }
.sum { border-collapse: collapse; font-size: 1.3cqw; }
.sum th { font-size: 1.25cqw; font-weight: 700; color: var(--soft); text-align: right; padding: 0 0 0.9cqh 1cqw; }
.sum td { text-align: right; padding: 1.25cqh 0 1.25cqh 1cqw; border-top: 1px solid var(--thin); font-weight: 600; white-space: nowrap; }
.sum th:first-child, .sum td:first-child { text-align: left; padding-left: 0; white-space: normal; }
.sum tr:last-child td { border-top: 3px solid var(--ink); font-weight: 800; }
.pt { font-size: 1.28cqw; line-height: 1.5; font-weight: 600; text-wrap: balance; }
.pt b { display: block; white-space: nowrap; font-size: 3cqw; line-height: 1.15; font-weight: 800; letter-spacing: -0.03em; }
.pt b small { font-size: 1.4cqw; letter-spacing: 0; margin-left: 0.2cqw; }
.pt + .pt { margin-top: 2.2cqh; padding-top: 1.8cqh; border-top: 1px solid var(--thin); }
.wet { color: var(--foam); }
.wet .pt + .pt { border-color: var(--deep); }
.bills { width: 90cqw; border-collapse: collapse; table-layout: fixed; font-size: 1.28cqw; line-height: 1.42; }
.bills p { text-wrap: balance; }
.bills th { text-align: left; font-size: 1.25cqw; font-weight: 700; color: var(--soft); padding: 0 1.4cqw 0.8cqh 0; }
.bills td { vertical-align: top; padding: 1.7cqh 1.4cqw 1.7cqh 0; border-top: 1px solid var(--thin); font-weight: 500; height: 16.5cqh; }
.bills tr:nth-child(2) td { border-top: 3px solid var(--ink); }
.bills td b { display: block; font-size: 1.4cqw; font-weight: 800; }
.bills td:nth-child(2) b { font-size: 2.1cqw; line-height: 1.2; letter-spacing: -0.02em; }
.bills td:last-child { padding-right: 0; }
.stamp { display: block; margin-left: auto; width: 7cqw; height: 7cqw; border: 0.32cqw solid var(--seal); color: var(--seal); font-size: 1.9cqw; line-height: 1.12; font-weight: 800; letter-spacing: 0.06em; text-align: center; padding-top: 1.1cqw; }
.deed { width: 90cqw; height: 63cqh; display: grid; grid-auto-rows: 1fr; }
.deed li { list-style: none; display: grid; grid-template-columns: 19cqw 1fr; padding-top: 2.3cqh; border-top: 1px solid var(--thin); font-size: 1.3125cqw; line-height: 1.5; font-weight: 600; color: var(--soft); }
.deed li:first-child { border-top: 3px solid var(--ink); }
.deed b { display: block; font-size: 1.75cqw; font-weight: 800; color: var(--ink); }
.deed q { display: block; margin-bottom: 0.9cqh; quotes: none; font-size: 1.75cqw; font-weight: 800; letter-spacing: -0.015em; color: var(--ink); }
.deed span { display: grid; grid-template-columns: 4cqw 1fr; font-weight: 500; }
.deed em { font-style: normal; font-weight: 800; color: var(--ink); }
.front h1 { position: absolute; left: 5cqw; top: 13cqh; font-size: 5.6cqw; line-height: 1.12; font-weight: 800; letter-spacing: -0.045em; }
.front .gist { position: absolute; left: 5cqw; top: 40cqh; font-size: 1.7cqw; font-weight: 700; }
.front dl { position: absolute; left: 5cqw; bottom: 5cqh; display: flex; gap: 4cqw; font-size: 1.28cqw; color: var(--foam); }
.front dt { font-weight: 500; color: var(--mist); }
.front dd { margin-top: 0.4cqh; font-weight: 700; }
.slide:not(.front) { background: linear-gradient(to top, var(--sea) 12%, var(--bg) 12%); }
/* 수평선이 높아져도 옆 글이 읽히도록 제 바탕을 깐다 */
.field > div:not(.wet) { background: var(--bg); box-shadow: 0 0 0 1cqw var(--bg); }
.field > .wet { background: var(--sea); box-shadow: 0 0 0 0.6cqw var(--sea); }
@media print { html, body { width: 1600px; height: auto; overflow: visible; } .slide { position: relative; inset: auto; width: 1600px; height: 900px; container-type: size; visibility: visible; opacity: 1; break-after: page; } .slide:last-of-type { break-after: auto; } }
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
<section class="slide front active" id="s-front" data-hd-skip>
  <svg class="art" id="a-front" role="img" aria-label="계열사 여섯 곳을 섬으로 그린 수평선. 셋은 물 위에, 셋은 물 아래에 있음"></svg>
  <p class="doc"><span data-k="firm">서담홀딩스</span><span data-k="doc">2026년 제12차 정기 이사회 의안 보고</span></p>
  <h1>2027~2031 중장기 전략과<br>자본 배분 계획</h1>
  <p class="gist" data-none="5개년 재원의 배분과 의안의 의결을 요청함">5개년 재원 <span data-k="fund">10.6조 원</span>의 배분과 의안 <span data-k="billN">3</span>건의 의결을 요청함</p>
  <dl><div><dt>보고일</dt><dd>2026년 12월 10일</dd></div><div><dt>보고</dt><dd>전략기획실, 재무실</dd></div><div><dt>배포</dt><dd>대외비, 이사 한정</dd></div><div><dt>수치 기준</dt><dd>2026년 11월 말, 2026년은 연간 추정치</dd></div></dl>
</section>

<section class="slide" id="s-agenda">
  <svg class="art" id="a-agenda" role="img" aria-label="의안 3건의 금액과 보고 25분, 질의 20분, 의결 10분의 순서"></svg>
  <p class="doc"><span data-k="firm">서담홀딩스</span><span data-k="doc">2026년 제12차 정기 이사회 의안 보고</span></p>
  <h2 class="find" data-hd="title">오늘 정할 의안은 <span data-k="billN">3</span>건임</h2>
  <p class="unit" data-hd="sub">의안별 금액과 회의 순서(조 원, 분, 섬의 폭 = 금액, 칸의 폭 = 시간)</p>
  <div class="field" data-hd="body"></div>
  <p class="src">주: 제3호의 1.5조 원은 제1호의 가용 재원 10.6조 원에 들어 있음. 표결은 의안별로 진행함.<br>출처: 이사회 사무국 안건표(2026년 12월)</p>
</section>

<section class="slide" id="s-sum">
  <svg class="art" id="a-sum" role="img" aria-label="2026년의 낮은 섬 700억 원과 2031년의 높은 섬 3,800억 원"></svg>
  <p class="doc"><span data-k="firm">서담홀딩스</span><span data-k="doc">2026년 제12차 정기 이사회 의안 보고</span></p>
  <h2 class="find" data-hd="title" data-none="경제적 이익의 올해 값과 목표"><span data-k="planHead">경제적 이익을 2031년까지 700억 원에서 3,800억 원으로 늘리는 계획임</span></h2>
  <p class="unit" data-hd="sub">경제적 이익의 현재와 목표(억 원, 투하자본 × 초과 수익률<span data-if>, 자본비용 <span data-k="cost">7.0</span>%</span>)</p>
  <div class="field" data-hd="body"><table class="sum" id="t-sum" style="left:60cqw;top:1cqh;width:35cqw"></table></div>
  <p class="src">주: 자본비용은 투자자가 요구하는 최소 수익률. 초과 수익률 = 투하자본이익률(세후 영업이익 ÷ 투하자본) − 자본비용. 2026년은 11월 말 기준 연간 추정치, 2031년은 목표.<br>출처: 재무실 자본효율 분석, 전략기획실 중장기 계획(2026년 11월)</p>
</section>

<section class="slide" id="s-past">
  <svg class="art" id="a-past" role="img" aria-label="섬이 2023년 1.4%p에서 2026년 0.5%p로 해마다 낮아짐"></svg>
  <p class="doc"><span data-k="firm">서담홀딩스</span><span data-k="doc">2026년 제12차 정기 이사회 의안 보고</span></p>
  <h2 class="find" data-hd="title" data-none="자본비용을 넘는 수익률의 추이"><span data-k="pastHead">자본비용을 넘는 수익률이 3년 연속 낮아져 0.5%p만 남음</span></h2>
  <p class="unit" data-hd="sub">그룹의 경제적 이익(억 원, <span data-k="span">2023~2026년</span>, 섬의 폭 = 투하자본, 높이 = 초과 수익률)</p>
  <div class="field" data-hd="body"><div style="left:72cqw;top:1cqh;width:23cqw"><div class="pt"><b><span data-k="capDiff">+2.8</span><small data-k="capUnit">조 원</small></b><span data-k="capLine">투하자본은 11.2조 원에서 14.0조 원으로 늘어남</span></div><div class="pt">늘어난 자본 중 1.9조 원을 에너지 설비와 리빙 점포에 투입함</div></div></div>
  <p class="src">주: 자본비용 7.0%는 재무위원회 승인값. 2026년은 11월 말 기준 연간 추정치.<br>출처: 재무실 자본효율 분석(2026년 11월)</p>
</section>

<section class="slide" id="s-units">
  <svg class="art" id="a-units" role="img" aria-label="헬스케어, 소재, 물류는 물 위에 있고 푸드, 에너지, 리빙은 물 아래에 잠김"></svg>
  <p class="doc"><span data-k="firm">서담홀딩스</span><span data-k="doc">2026년 제12차 정기 이사회 의안 보고</span></p>
  <h2 class="find" data-hd="title" data-none="계열사별 경제적 이익"><span data-k="unitHead">푸드·에너지·리빙 사업이 자본비용에 못 미쳐 경제적 이익 1,090억 원을 깎음</span></h2>
  <p class="unit" data-hd="sub">계열사별 경제적 이익(억 원, 2026년, 잠긴 섬 = 자본비용에 못 미치는 곳)</p>
  <div class="field" data-hd="body"><div style="left:79cqw;top:1cqh;width:16cqw"><div class="pt">그룹 합계<b><span data-k="allGain">700</span><small data-k="gainUnit">억 원</small></b><span data-if><span data-k="split">수평선 위 +1,790억 원, 아래 −1,090억 원</span></span></div></div><p class="pt wet" style="left:79cqw;top:45cqh;width:16cqw"><span data-k="lowLine">잠긴 곳의 투하자본은 6.3조 원으로 그룹의 45%임</span></p></div>
  <p class="src">주: 경제적 이익 = 투하자본 × 초과 수익률, 10억 원 단위 반올림. 2026년 연간 추정치.<br>출처: 재무실 계열사 관리회계(2026년 11월 마감)</p>
</section>

<section class="slide" id="s-roles">
  <svg class="art" id="a-roles" role="img" aria-label="성장이 빠르고 수익률이 높은 소재와 헬스케어는 성장, 성장이 가장 느린 리빙은 매각"></svg>
  <p class="doc"><span data-k="firm">서담홀딩스</span><span data-k="doc">2026년 제12차 정기 이사회 의안 보고</span></p>
  <h2 class="find" data-hd="title" data-none="계열사별 역할(안)"><span data-k="roleHead">헬스케어·소재에 투자하고 리빙은 매각하는 안임</span></h2>
  <p class="unit" data-hd="sub">계열사별 역할 안(가로 자리 = 시장 성장률, 섬의 높이 = 초과 수익률)</p>
  <div class="field" data-hd="body"></div>
  <p class="src">주: 시장 성장률은 2027~2031년 연평균 전망치. 섬의 폭은 2026년 투하자본.<br>출처: 전략기획실 시장 전망, 재무실 자본효율 분석(2026년 11월)</p>
</section>

<section class="slide" id="s-funds">
  <svg class="art" id="a-funds" role="img" aria-label="조달 10.6조 원과 배분 10.6조 원. 성장 투자 4.8조 원과 인수 1.4조 원이 58%를 차지함"></svg>
  <p class="doc"><span data-k="firm">서담홀딩스</span><span data-k="doc">2026년 제12차 정기 이사회 의안 보고</span></p>
  <h2 class="find" data-hd="title" data-none="5개년 재원의 조달과 배분"><span data-k="fundHead">가용 재원 10.6조 원의 58%인 6.2조 원을 성장에 배분함</span></h2>
  <p class="unit" data-hd="sub">5개년 재원의 조달과 배분(조 원, 2027~2031년 누적, 위 = 조달, 아래 = 배분, 폭 = 금액)</p>
  <div class="field" data-hd="body"><div class="wet" style="left:36cqw;top:61.4cqh;width:59cqw"><p class="pt">밝은 칸이 성장 몫임. 점선 칸은 제2호 의안이 부결되면 빠지는 재원으로, 이때 가용 재원은 <span data-k="fundLess">9.4조 원</span>으로 줄어듦</p></div></div>
  <p class="src">주: 리빙 매각은 하한가 기준. 순차입금은 상각 전 영업이익의 2.5배 이하로 유지함.<br>출처: 재무실 5개년 재원 계획(2026년 11월)</p>
</section>

<section class="slide" id="s-then">
  <svg class="art" id="a-then" role="img" aria-label="잠겨 있던 푸드와 에너지가 물 위로 올라오고 소재와 헬스케어의 섬이 넓어짐"></svg>
  <p class="doc"><span data-k="firm">서담홀딩스</span><span data-k="doc">2026년 제12차 정기 이사회 의안 보고</span></p>
  <h2 class="find" data-hd="title" data-none="계열사별 2031년 목표"><span data-k="thenHead">2031년에는 남은 5개사가 모두 자본비용을 넘는 것이 목표임</span></h2>
  <p class="unit" data-hd="sub">계열사별 경제적 이익 목표(억 원, 2031년, 점선 = 올해의 섬)</p>
  <div class="field" data-hd="body"></div>
  <p class="src">주: 헬스케어는 인수 2건을 포함함. 에너지의 투하자본 0.3조 원 증가는 유지 투자에서 나옴. 리빙은 2027년 말 매각 종결을 가정함.<br>출처: 전략기획실 중장기 계획(2026년 11월)</p>
</section>

<section class="slide" id="s-bad">
  <svg class="art" id="a-bad" role="img" aria-label="수평선이 1%p 올라 푸드와 에너지가 잠기고 경제적 이익이 1,900억 원으로 줄어듦"></svg>
  <p class="doc"><span data-k="firm">서담홀딩스</span><span data-k="doc">2026년 제12차 정기 이사회 의안 보고</span></p>
  <h2 class="find" data-hd="title" data-none="자본비용이 오른 경우의 목표"><span data-k="badHead">자본비용이 1%p 오르면 목표는 1,900억 원으로 줄어듦</span></h2>
  <p class="unit" data-hd="sub">나쁜 경우의 2031년 경제적 이익(억 원, 올라온 수평선 = 오른 자본비용)</p>
  <div class="field" data-hd="body"><div style="left:77cqw;top:1cqh;width:18cqw"><div class="pt">자본비용 <span data-k="newCost">8.0</span>%일 때<b><span data-k="hurt">1,900</span><small data-k="gainUnit">억 원</small></b><span data-k="hurtNote">목표 3,800억 원의 50%이며, 올해 700억 원보다는 많음</span></div></div><p class="pt wet" style="left:77cqw;top:46cqh;width:18cqw"><span data-if>잠기는 곳: <span data-k="sunkN">푸드·에너지</span>. </span>해마다 12월 이사회에서 배분을 다시 정함</p></div>
  <p class="src">주: 투하자본과 투하자본이익률은 목표대로 달성하고 자본비용만 오른 경우의 계산.<br>출처: 재무실 민감도 분석(2026년 11월)</p>
</section>

<section class="slide" id="s-plan">
  <svg class="art" id="a-plan" role="img" aria-label="섬이 2026년 700억 원에서 2031년 3,800억 원까지 해마다 높아짐"></svg>
  <p class="doc"><span data-k="firm">서담홀딩스</span><span data-k="doc">2026년 제12차 정기 이사회 의안 보고</span></p>
  <h2 class="find" data-hd="title">2027년 1월부터 집행하고 해마다 12월에 실적을 보고함</h2>
  <p class="unit" data-hd="sub">그룹의 경제적 이익 목표와 이행 일정(억 원, 2026년은 추정치<span data-if><span data-k="stack">, 5년 누적 목표 11,580억 원</span></span>)</p>
  <div class="field" data-hd="body"></div>
  <p class="src">주: 2027년 투하자본은 리빙 매각으로 줄어듦. 해마다 목표에 못 미치면 다음 해 배분을 다시 상정함.<br>출처: 전략기획실 중장기 계획(2026년 11월)</p>
</section>

<section class="slide" id="s-ask">
  <svg class="art" id="a-ask" role="img" aria-label="의안 3건마다 의결 요청 인장을 찍음"></svg>
  <p class="doc"><span data-k="firm">서담홀딩스</span><span data-k="doc">2026년 제12차 정기 이사회 의안 보고</span></p>
  <h2 class="find" data-hd="title"><span data-k="askHead">12월 10일 이사회에 10.6조 원 자본 배분 등 의안 3건의 의결을 요청함</span></h2>
  <p class="unit" data-hd="sub">의안별 금액, 얻는 것, 나쁜 경우, 결의 절차</p>
  <div class="field" data-hd="body"><table class="bills" id="t-bills" style="left:5cqw;top:0"></table></div>
  <p class="src">주: 결의 요건은 재적 이사 과반 출석, 출석 이사 과반 찬성(상법 제391조 제1항). 이사 9인 중 사외이사 5인.<br>출처: 이사회 규정, 이사회 사무국(2026년 12월)</p>
</section>

<section class="slide" id="s-deed">
  <svg class="art" id="a-deed" role="img" aria-label="의안 3건의 결의문과 조건, 근거, 다음 일정"></svg>
  <p class="doc"><span data-k="firm">서담홀딩스</span><span data-k="doc">2026년 제12차 정기 이사회 의안 보고</span></p>
  <h2 class="find" data-hd="title">부록. 의안별 결의문 원문</h2>
  <p class="unit" data-hd="sub">표결에 부치는 문장과 조건, 근거, 다음 일정</p>
  <div class="field" data-hd="body"><ul class="deed" id="t-deed" style="left:5cqw;top:1cqh"></ul></div>
  <p class="src">주: 영업의 중요한 일부 양도에 해당하면 제2호는 주주총회 특별결의도 거침.<br>출처: 이사회 사무국(2026년 12월)</p>
</section>

</div>
<script>
(() => {
/* ---------- 장 넘기기 ---------- */
const pages = [...document.querySelectorAll('.slide')];
let here = 0;
const turn = to => {
  here = Math.min(pages.length - 1, Math.max(0, Number(to) || 0));
  pages.forEach((page, k) => page.classList.toggle('active', k === here));
};
window.showSlide = turn;
const keys = { ArrowRight: () => here + 1, ArrowDown: () => here + 1, ' ': () => here + 1, PageDown: () => here + 1, ArrowLeft: () => here - 1, ArrowUp: () => here - 1, PageUp: () => here - 1, Home: () => 0, End: () => pages.length - 1 };
document.addEventListener('keydown', ev => {
  const go = keys[ev.key];
  if (!go || ev.metaKey || ev.ctrlKey || ev.altKey || ev.target.closest?.('input, textarea, select, [contenteditable]')) return;
  ev.preventDefault(); turn(go());
});
const stage = document.querySelector('.sl-frame');
stage.addEventListener('click', ev => {
  if (ev.target.closest('a, button, input, select, textarea, [role="button"]')) return;
  const area = stage.getBoundingClientRect();
  turn(here + (ev.clientX > area.left + area.width / 2 ? 1 : -1));
});

/* =====================================================================
   DATA: 숫자, 이름, 그림 안의 말은 여기서만 고친다. 섬의 높이, 폭, 넓이는 모두 여기서 계산한다.
   읽는 법: 수평선이 자본비용이다. 섬의 높이는 초과 수익률(투하자본이익률 − 자본비용), 폭은 투하자본, 넓이는 경제적 이익이다.
   수평선 아래로 잠긴 섬은 자본비용에 못 미치는 곳이다.
   cap = 투하자본(조 원), over = 초과 수익률(%p). 항목을 통째로 지우면 그 장의 그림만 빠진다. 모르는 값은 null로 둔다.
   ===================================================================== */
const DATA = {
  firm: '서담홀딩스', doc: '2026년 제12차 정기 이사회 의안 보고', meet: '12월 10일',
  capUnit: '조 원', capShort: '조', gainUnit: '억 원', gainPer: 100, round: 10,      // 1조 원의 1%p = 100억 원. 경제적 이익은 10억 원 단위로 반올림한다
  gapUnit: '%p',                                                    // 비율끼리의 차이에 붙이는 단위
  cost: 7.0,                                                        // 자본비용(%)
  // 그룹의 해마다 값(1~8개). now = 올해, end = 목표 연도
  years: [ { name: '2023', cap: 11.2, over: 1.4 }, { name: '2024', cap: 12.1, over: 1.0 }, { name: '2025', cap: 13.2, over: 0.7 }, { name: '2026', cap: 14.0, over: 0.5, now: true } ],
  plan: [ { name: '2026', cap: 14.0, over: 0.5 }, { name: '2027', cap: 13.9, over: 0.6 }, { name: '2028', cap: 15.4, over: 1.0 }, { name: '2029', cap: 16.8, over: 1.4 }, { name: '2030', cap: 18.0, over: 1.7 }, { name: '2031', cap: 19.0, over: 2.0 } ],
  sales: [18.4, 26.0],                                               // 매출 [올해, 목표]
  // 계열사(1~9개). growth = 시장 성장률(%), role = roles의 이름, then = 목표 연도 값(매각이면 생략)
  units: [
    { name: '헬스케어', cap: 0.9, over: 4.6, growth: 11, role: '성장', then: { cap: 4.0, over: 3.2 } },
    { name: '소재', cap: 4.2, over: 2.6, growth: 6.5, role: '성장', then: { cap: 7.3, over: 2.7 } },
    { name: '물류', cap: 2.6, over: 1.1, growth: 3.5, role: '유지', then: { cap: 2.6, over: 1.3 } },
    { name: '푸드', cap: 1.8, over: -0.6, growth: 2, role: '개선', then: { cap: 1.8, over: 0.6 } },
    { name: '에너지', cap: 3.0, over: -1.8, growth: 8.5, role: '개선', then: { cap: 3.3, over: 0.3 } },
    { name: '리빙', cap: 1.5, over: -2.9, growth: 0.5, role: '매각' }
  ],
  invest: '성장', sell: '매각',                                      // 제목과 깃발에서 투자, 매각으로 부를 역할 이름
  roles: [ { name: '성장', does: '재원을 먼저 배분함' }, { name: '유지', does: '유지 투자 범위에서 운영함' }, { name: '개선', does: '2028년 말 역할을 다시 정함' }, { name: '매각', does: '지분 100% 매각을 추진함' } ],
  // 재원의 조달과 배분. 두 합계가 같아야 한다. key = 제목에 쓰는 묶음, risk = 부결되면 빠지는 재원
  funds: { in: [ ['영업현금흐름', 8.6], ['리빙 매각(하한가)', 1.2, 'risk'], ['차입 여력', 0.8] ], out: [ ['성장 투자', 4.8, 'key', '소재 3.1, 헬스케어 1.7'], ['인수', 1.4, 'key', '헬스케어 인접 2건'], ['유지 투자', 2.4, '', '전 계열사'], ['주주환원', 1.5, '', '배당과 자기주식'], ['재무 완충', 0.5, '', '차입 상환'] ], keyName: '성장' },
  shock: 1.0,                                                        // 나쁜 경우에 오르는 자본비용(%p)
  // 이행 일정(1~7개)
  checks: [ { day: '2027.01', name: '배분 집행 시작' }, { day: '2027.03', name: '리빙 매각 주관사 선정' }, { day: '2027.07', name: '상반기 점검' }, { day: '2027.12', name: '첫 연차 보고' }, { day: '2028.12', name: '푸드·에너지 역할 재판단' } ],
  // 의안(1~4개). amount = 화면에 적는 금액, sum = 그 숫자(섬의 폭), text = 결의문 원문
  bills: [
    { no: '제1호', name: '5개년 자본 배분 계획', short: '자본 배분', amount: '10.6조 원', sum: 10.6, what: '2027~2031년 가용 재원', gain: '2031년 경제적 이익 3,800억 원. 5년 누적 목표는 11,580억 원', bad: '자본비용이 8%면 2031년 1,900억 원. 배분은 해마다 다시 정함', vote: '이사회 결의. 주주총회 상정 대상 아님', text: '2027~2031 자본 배분 계획(가용 재원 10.6조 원)을 원안대로 승인함.', facts: [['배분', '성장 투자 4.8조 원, 인수 1.4조 원, 유지 투자 2.4조 원, 주주환원 1.5조 원, 재무 완충 0.5조 원'], ['근거', '경제적 이익을 2026년 700억 원에서 2031년 3,800억 원으로 늘리는 목표임'], ['일정', '2027년 1월에 배분을 시작하고 해마다 12월 이사회에 실적을 보고함']] },
    { no: '제2호', name: '서담리빙 지분 100% 매각', amount: '1.2조 원 이상', sum: 1.2, what: '투하자본 대비 −0.3조 원', gain: '해마다 440억 원씩 나던 손실이 멈춤. 매각 차액 0.3조 원을 약 7년에 회수', bad: '부결되거나 유찰되면 재원이 9.4조 원으로 줄어 제1호를 다시 상정함', vote: '이사회 결의. 주주총회 대상인지 법무 검토 중', text: '서담리빙 지분 100%를 1.2조 원 이상에 매각하는 절차 착수를 승인함.', facts: [['조건', '서담리빙 대표이사를 겸직하는 사내이사 1인은 표결에서 의결권을 행사하지 않음(상법 제391조 제3항)'], ['근거', '2026년 경제적 이익이 −440억 원이고 투하자본 1.5조 원이 묶여 있음'], ['일정', '2027년 3월까지 매각 주관사를 선정함']] },
    { no: '제3호', name: '주주환원 정책 개정', amount: '1.5조 원', sum: 1.5, what: '5년 환원 총액, 제1호에 포함', gain: '배당성향을 30%에서 35%로 올리고 자기주식 매입을 함께 진행함', bad: '이익이 줄면 환원 총액이 1.5조 원에 못 미칠 수 있음', vote: '이사회 결의. 연차 배당은 2027년 3월 정기 주주총회 결의', text: '배당성향 35%, 5년 환원 총액 1.5조 원의 주주환원 정책을 승인함.', facts: [['조건', '순차입금은 상각 전 영업이익의 2.5배 이하로 유지함'], ['근거', '환원 총액 1.5조 원은 가용 재원 10.6조 원의 14%임'], ['일정', '2027년 3월 정기 주주총회에서 연차 배당을 결의함']] }
  ],
  meeting: [ ['보고', 25], ['질의', 20], ['의결', 10] ],              // 회의 시간(분)
  // 그림 안의 말
  /* 화면에 나오는 말은 모두 여기에 있다. {n} 자리에는 값이 들어가고, {n:으로/로}는 앞말의 받침에 맞는 조사를 고른다. 다른 언어로 만들 때는 조사 없이 적는다 */
  words: { pre: '$£€¥', sep: ', ', mid: '·', none: '자료 없음', same: '변화 없음', earn: '경제적 이익', base: '자본비용', capName: '투하자본', overName: '초과 수익률', year: '{y}년', span: '{a}~{b}년', targetOf: '{y}년 {target}', skip: '(빈 칸 제외)', many: '{k}개사',
    planUp: '{earn:을/를} {y}년까지 {a}에서 {b:으로/로} 늘리는 계획임', planDown: '{earn:을/를} {y}년까지 {a}에서 {b:으로/로} 줄이는 계획임', planNew: '{earn:을/를} {y}년까지 {b:으로/로} 만드는 계획임',
    pastEven: '수익률이 {base:과/와} 같아짐', pastLow: '수익률이 {base}보다 {n} 낮음', pastRun: '{base:을/를} 넘는 수익률이 {k}년 연속 낮아져 {n}만 남음', pastOver: '수익률이 {base:을/를} {n} 넘음', capUp: '{capName:은/는} {a}에서 {b:으로/로} 늘어남', capDown: '{capName:은/는} {a}에서 {b:으로/로} 줄어듦', capEven: '{capName:은/는} {a}에서 {b:으로/로} 이어짐',
    unitLow: '{names} 사업이 {base}에 못 미쳐 {earn} {n:을/를} 깎음', unitLowMany: '{names:이/가} {base}에 못 미쳐 {earn} {n:을/를} 깎음', unitLowPlain: '{names} 사업이 {base}에 못 미침', unitLowManyPlain: '{names:이/가} {base}에 못 미침', unitAll: '모든 계열사가 {base:을/를} 넘음', unitSome: '수익률을 아는 {k}개사가 모두 {base:을/를} 넘음', split: '수평선 위 {a}, 아래 {b}', lowFull: '잠긴 곳의 {capName:은/는} {n:으로/로} 그룹의 {pct}임', lowPlain: '잠긴 곳의 {capName:은/는} {n}임',
    thenLow: '{y}년에도 {names} 사업은 {base:을/를} 넘지 못할 전망임', thenMet: '{y}년에는 남은 {k}개사가 모두 {base:을/를} 넘는 것이 목표임', thenSome: '{y}년에는 목표가 있는 {k}개사가 모두 {base:을/를} 넘는 것이 목표임',
    roleBoth: '{a}에 투자하고 {b:은/는} 매각하는 안임', roleIn: '{a}에 투자하는 안임', roleOut: '{b:은/는} 매각하는 안임', fundFull: '가용 재원 {all}의 {pct}인 {n:을/를} {name}에 배분함', fundKey: '{n:을/를} {name}에 배분함', fundAll: '가용 재원은 {all}임',
    badLoss: '{base:이/가} {s} 오르면 목표는 {n} 손실로 바뀜', badLess: '{base:이/가} {s} 오르면 목표는 {n:으로/로} 줄어듦', hurtLoss: '목표를 모두 잃고 손실이 남', hurtPct: '목표 {goal}의 {pct}', hurtGoal: '목표는 {goal}', hurtMore: '{a}이며, 올해 {was}보다는 많음', hurtEven: '{a}이며, 올해 {was:과/와} 같음', hurtLess: '{a}이며, 올해 {was}에도 못 미침',
    stack: ', {k}년 누적 목표 {n}', atLeast: ' 이상', ask: '{meet} 이사회에 {cash}{name} 등 의안 {k}건의 의결을 요청함', askOne: '{meet} 이사회에 {cash}{name}의 의결을 요청함',
    line: '수평선 = 자본비용', height: '높이 = 초과 수익률', width: '폭 = 투하자본', area: '넓이 = 경제적 이익', target: '목표', growth: '시장 성장률(연평균, %)', source: '조달', use: '배분', min: '분', bill: '의안', seal: '의결|요청', billHead: ['의안', '금액', '얻는 것(목표)', '나쁜 경우', '결의 절차', '요청'], sumHead: ['지표', '올해', '목표'], sumRows: ['매출(조 원)', '투하자본(조 원)', '투하자본이익률(%)', '초과 수익률(%p)', '경제적 이익(억 원)'], sunk: '잠김', thisYear: '올해', checks: '점검과 보고', meeting: '회의', nobody: '없음' }
};
/* 다른 언어. 한국어 덱에서는 아무것도 바꾸지 않는다. frontUnit은 단위 앞에 적은 화폐 기호(words.pre)를 숫자 앞으로 옮긴다(1,200과 '$M'은 $1,200M). wordsOf는 띄어 쓰지 않는 일본어와 중국어를 낱말로 나누고, rateOf는 글자 수로 세는 폭을 언어에 맞춘다 */
const KOREAN = /^ko/i.test(document.documentElement.lang || 'ko'), SEP = DATA.words.sep ?? ', ', MID = DATA.words.mid ?? '·';
const hanOnly = s => /[\u3040-\u30ff\u3400-\u9fff]/.test(s) && !/[가-힣]/.test(s), glueOf = s => hanOnly(s) ? '' : ' ', rateOf = s => KOREAN ? 1 : hanOnly(s) ? 1.15 : /[a-z]/i.test(s) && !/[가-힣]/.test(s) ? .64 : 1, runOf = s => String(s ?? '').length * rateOf(String(s ?? ''));
const wordsOf = s => { s = String(s ?? ''); if (!hanOnly(s) || !window.Intl?.Segmenter) return s.split(' '); return [...new Intl.Segmenter(document.documentElement.lang || 'ja', { granularity: 'word' }).segment(s)].reduce((a, { segment: q, isWordLike }) => { const p = a.at(-1), opens = /[「『（(【\[$£€¥+\-−]$/; if (p !== undefined && ((!isWordLike && !opens.test(q)) || /^[\u3041-\u309fー]+$/.test(q) || /\d$/.test(p) || opens.test(p))) a[a.length - 1] = p + q; else a.push(q); return a; }, []); };
const frontUnit = s => { const c = DATA.words.pre ?? '$£€¥'; return s == null ? '' : c ? String(s).replace(new RegExp(`(\\d[\\d,.]*)((?:<tspan[^>]*>)?)([A-Z]{0,2}[${c}])(?! ?\\d)`, 'g'), '$3$1$2') : String(s); };
/* 다른 언어에서 제목이 정한 줄 수보다 길어지면 글자를 줄인다. data-room은 표지 제목이 쓸 수 있는 폭(cqw)이다 */
const fitTitles = () => KOREAN || document.querySelectorAll('h1').forEach(n => { n.style.fontSize = ''; const stage = n.closest('.slide').getBoundingClientRect(), full = parseFloat(getComputedStyle(n).fontSize) / stage.width * 100, r = document.createRange(), room = +n.dataset.room || 90; r.selectNodeContents(n); for (let k = 1; k > .6; k -= .04) { if (k < 1) n.style.fontSize = `${(full * k).toFixed(2)}cqw`; const b = r.getBoundingClientRect(), c = getComputedStyle(n), z = parseFloat(c.fontSize), h = parseFloat(c.lineHeight) || z * 1.2; if (Math.round((b.height - z * 1.2) / h) <= n.querySelectorAll('br').length && b.right <= n.getBoundingClientRect().left + stage.width * room / 100 + 1) break; } });
fitTitles(); if (!KOREAN) { document.fonts?.ready.then(() => { fitTitles(); [90, 400, 1200].forEach(t => setTimeout(fitTitles, t)); }); window.addEventListener('beforeprint', () => setTimeout(fitTitles, 5)); }
/* 숫자와 단위가 다른 칸에 있을 때도 화폐 기호를 숫자 앞으로 옮긴다 */
const frontSpans = () => document.querySelectorAll('[data-k="money"], [data-k="capUnit"], [data-k="gainUnit"]').forEach(n => { const p = n.previousElementSibling, m = p && p.dataset.k && p.nextSibling === n && frontUnit('0' + n.textContent).match(/^(.+?)0(.*)$/); if (m && /\d/.test(p.textContent)) { p.textContent = p.textContent.replace(/\d/, d => m[1] + d); n.textContent = m[2]; } });

/* ---------- 그리기 도우미: 그림 좌표 1은 1600×900 무대의 1px이다 ---------- */
const add = (box, tag, at = {}, words) => {
  const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
  Object.entries(at).forEach(([key, v]) => node.setAttribute(key, v));
  if (words !== undefined) node.textContent = frontUnit(words);
  return box.appendChild(node);
};
const put = (g, x, y, words, size = 18, weight = 600, ink = 'ink', side = 'start', wide = 0) => {
  const node = add(g, 'text', { x, y, 'font-size': size, 'font-weight': weight, fill: `var(--${ink})`, 'text-anchor': side }, words);
  if (wide) while (size > 16 && node.getComputedTextLength() > wide) node.setAttribute('font-size', --size);   // 칸보다 길면 16까지 줄인다
  return node;
};
const block = (g, x, y, w, h, ink, more = {}) => add(g, 'rect', { x, y, width: Math.max(0, w), height: Math.max(0, h), fill: ink ? `var(--${ink})` : 'none', ...more });
const rule = (g, x1, y1, x2, y2, ink = 'ink', w = 2, more = {}) => add(g, 'line', { x1, y1, x2, y2, stroke: `var(--${ink})`, 'stroke-width': w, ...more });
/* 긴 말을 폭에 맞게 여러 줄로 적는다. 돌려주는 값은 다음 줄의 y다 */
const flow = (g, x, y, words, wide, size = 18, weight = 500, ink = 'ink', side = 'start', gap = 1.4) => {
  let line = '', node = put(g, x, y, '', size, weight, ink, side); const glue = glueOf(String(words));
  wordsOf(frontUnit(words)).forEach(w => {
    const next = line ? line + glue + w : w; node.textContent = next;
    if (line && node.getComputedTextLength() > wide) { node.textContent = line; y += size * gap; node = put(g, x, y, w, size, weight, ink, side); line = w; } else line = next;
  });
  return y + size * gap;
};
/* ---------- 숫자. 값이 비었으면(null) "자료 없음", 늘고 줆이 0이면 "변화 없음" ---------- */
/* 코드가 만드는 말은 모두 DATA.words에서 가져온다. {a}에는 값이 들어가고, {a:을/를}처럼 적으면 앞말의 받침에 맞는 조사 하나를 붙인다. 다른 언어로 만들 때는 조사 없이 적는다 */
const ends = (s, a, b) => { const c = s.replace(/[^\p{L}\p{N}%]+$/u, '').slice(-1), t = c >= '\uAC00' && c <= '\uD7A3' ? (c.charCodeAt(0) - 0xAC00) % 28 : /\d/.test(c) ? [21, 8, 0, 16, 0, 0, 1, 8, 8, 0][+c] : /[lr]/i.test(c) ? 8 : /[mn]/i.test(c) ? 4 : 0; return !t || (t === 8 && a.length > b.length) ? b : a; };
const speak = (k, v = {}) => String(DATA.words[k] ?? k).replace(/\{(\w+)(?::([^/}]*)\/([^}]*))?\}/g, (_, n, a, b) => { const s = String(v[n] ?? DATA.words[n] ?? ''); return s + (a === undefined ? '' : ends(s, a, b)); });
const NONE = speak('none'), SAME = speak('same'), MINUS = '\u2212';
const has = v => v !== null && v !== undefined && Number.isFinite(Number(v));
const total = (list, pick = v => v) => { const got = (list || []).map(v => pick(v)).filter(has); return got.length ? got.reduce((s, v) => s + Number(v), 0) : null; };   // 빈 값은 빼고 더한다. 아는 값이 하나도 없으면 null
const whole = (list, pick = v => v) => !!list && list.length > 0 && list.every(v => has(pick(v)));
const both = (a, b, make) => has(a) && has(b) ? make(Number(a), Number(b)) : null;       // 둘 다 있을 때만 셈한다
let DP = 1, DR = 1;                                               // 금액과 비율의 소수 자리. 그 묶음이 모두 정수면 0이 된다
const near = (v, d = 6) => Math.round((Number(v) + 1e-9 * Math.sign(v)) * 10 ** d) / 10 ** d;
/* 입력한 소수는 적은 자리까지 그대로 보인다. 나눗셈처럼 끝없이 이어지는 값만 자릿수 d에서 반올림한다 */
const own = (v, d = DP) => { for (let k = d; k <= 6; k++) if (Math.abs(v * 10 ** k - Math.round(v * 10 ** k)) < 1e-4) return k; return d; }, seen = (v, d = DP) => near(v, own(v, d));
const num = (v, d = DP) => !has(v) ? NONE : Math.abs(seen(v, d)).toLocaleString('ko-KR', { minimumFractionDigits: d, maximumFractionDigits: 6 });
const amt = (v, unit = '', d = DP) => has(v) ? frontUnit((seen(v, d) < 0 ? MINUS : '') + num(v, d) + unit) : NONE;
const diff = (v, unit = '', d = DP) => !has(v) ? NONE : seen(v, d) === 0 ? SAME : frontUnit((seen(v, d) > 0 ? '+' : MINUS) + num(v, d) + unit);
const pct = (a, b, d = 1) => has(a) && has(b) && b ? near(a / b * 100, d) : null;
const decimals = o => JSON.stringify(o).match(/:?-?\d+\.\d+/) ? 1 : 0;
const roomy = (most, room) => [0.1, 0.2, 0.5, 1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000, 1e4, 1e5, 1e6].find(u => most / u <= room) || most / room;
/* 그 장이나 그 장의 DATA가 없으면 건너뛰고, 한 장에서 오류가 나도 나머지 장은 그린다 */
const jobs = [], draw = (...job) => { jobs.push(job); show(...job); };
const show = (id, need, paint) => {
  const g = document.getElementById(id);
  if (!g || need.some(v => v === undefined || v === null)) return;
  if (g.namespaceURI.endsWith('svg') && !g.getAttribute('viewBox')) g.setAttribute('viewBox', '0 0 1600 900');
  g.replaceChildren(); try { paint(g); } catch (err) { console.warn('그리지 못한 그림:', id, err.message); }
};
/* <span data-k="이름">에 계산한 값을 채운다 */
/* 값이 비면 그 값이 든 문장을 통째로 숨기고, data-none이 있으면 그 말로 바꾼다. 견본 숫자가 남지 않는다 */
/* 1.2조 원, 700억 원이 줄 끝에서 끊기지 않게 숫자와 원을 붙인다 */
const glued = s => String(s ?? '').replace(/(\d[조억만]) 원/g, '$1\u00a0원');
const fillIn = book => document.querySelectorAll('[data-k]').forEach(node => {
  const v = book[node.dataset.k]; if (v !== undefined && v !== null && v !== NONE) { node.textContent = glued(frontUnit(v)); return; }
  const box = node.closest('[data-none], [data-if], .pt, .gist, [data-hd]'); if (!box) node.textContent = NONE; else if (box.dataset.none) box.textContent = box.dataset.none; else box.style.display = 'none';
});
const wideOf = (g, words, size, weight) => { const n = put(g, 0, 0, words, size, weight), w = n.getComputedTextLength(); n.remove(); return w; };      // 자리를 잡기 전에 글자 폭을 잰다
/* 제목이 한 줄을 넘칠 만큼 길면 글자를 줄인다(2.1cqw까지) */
const fitHeads = base => { const c = document.createElement('canvas').getContext('2d'), run = () => document.querySelectorAll('.slide:not(.quiet) [data-hd="title"]').forEach(node => { c.font = `800 100px ${getComputedStyle(node).fontFamily}`; const t = node.textContent, em = c.measureText(t).width / 100 - t.length * 0.03; node.style.fontSize = em * base > 90 ? `${Math.max(2.1, 90 / em)}cqw` : ''; }); run(); document.fonts?.ready.then(run); };

/* ---------- 계산 ---------- */
const D = DATA, W = D.words, K = { firm: D.firm, doc: D.doc, capUnit: D.capUnit, gainUnit: D.gainUnit, cost: '' }, U = D.units && D.units.map(u => u.then || u.role === D.sell || !D.units.some(q => q.then) ? u : { ...u, then: { cap: null, over: null } }), F = D.funds;
{ const list = [D.years, D.plan, D.units, (D.units || []).map(u => u.then)].flat().filter(Boolean), flat = v => decimals(v.filter(has)); DP = flat([...list.map(o => o.cap), ...(D.sales || []), ...(F ? [...F.in, ...F.out].map(p => p[1]) : [])]); DR = flat([...list.map(o => o.over), D.cost, D.shock]); K.cost = num(D.cost, DR); }
/* 빈 값(null)은 0으로 세지 않는다. 투하자본과 초과 수익률 가운데 하나라도 비면 경제적 이익도 비고, 그 섬은 그리지 않는다. 합계와 비율은 모든 값을 알 때만 적는다 */
const gain = o => has(o.cap) && has(o.over) && has(D.gainPer) && D.round > 0 ? near(o.cap * o.over * D.gainPer / D.round, 0) * D.round : null, won = (v, unit = '') => amt(v, unit, 0), up = (v, unit = '') => has(v) && near(v, 0) === 0 ? '0' + unit : diff(v, unit, 0), sign = (v, unit = '') => has(v) && near(v) === 0 ? '0' + unit : diff(v, unit, unit === (D.gapUnit) ? DR : DP);
const PP = D.gapUnit, josa = names => names.length > 3 ? speak('many', { k: names.length }) : names.join(MID), allOf = (list, pick) => whole(list, pick) ? total(list, pick) : null;
const facts = (o, unit) => has(o.cap) && has(o.over) ? `${num(o.cap)}${unit} × ${sign(o.over, PP)}` : has(o.cap) ? `${W.capName} ${num(o.cap)}${unit}` : has(o.over) ? `${W.overName} ${sign(o.over, PP)}` : '';
const now = (D.years || []).find(y => y.now) || (D.years || []).at(-1) || (D.plan || [])[0], end = (D.plan || []).at(-1);
if (now) Object.assign(K, { nowGain: won(gain(now)), nowOver: num(now.over, DR) });
if (now && end && end !== now && has(gain(end))) K.planHead = speak(!has(gain(now)) ? 'planNew' : gain(end) >= gain(now) ? 'planUp' : 'planDown', { y: end.name, a: won(gain(now), D.gainUnit), b: won(gain(end), D.gainUnit) });
if (D.years) {
  const o = D.years.map(y => y.over), n = o.length - 1; let run = 0; while (run < n && has(o[n - run]) && has(o[n - run - 1]) && o[n - run] < o[n - run - 1]) run++;
  K.pastHead = !has(o[n]) ? null : speak(near(o[n]) === 0 ? 'pastEven' : o[n] < 0 ? 'pastLow' : run > 1 ? 'pastRun' : 'pastOver', { k: run, n: num(o[n], DR) + PP });
  const a = D.years[0].cap, b = D.years[n].cap; Object.assign(K, { span: n ? speak('span', { a: D.years[0].name, b: D.years[n].name }) : speak('year', { y: D.years[0].name }), capLine: has(a) && has(b) ? speak(near(b) < near(a) ? 'capDown' : near(b) === near(a) ? 'capEven' : 'capUp', { a: num(a) + D.capUnit, b: num(b) + D.capUnit }) : null, capDiff: n ? both(a, b, (p, q) => sign(q - p)) : null });
}
if (U) {
  const seen = U.filter(u => has(u.over)), all = seen.length === U.length, low = seen.filter(u => u.over < 0), high = seen.filter(u => u.over >= 0), stay = U.filter(u => u.then), aim = stay.filter(u => has(u.then.over)), wet = aim.filter(u => u.then.over <= 0), lost = allOf(low, gain), part = list => !all ? null : list.length ? allOf(list, gain) : 0;
  const lowCap = all ? allOf(low, u => u.cap) : null, lowPct = pct(allOf(low, u => u.cap), allOf(U, u => u.cap), 0), names = josa(low.map(u => u.name)), y = end ? end.name : '';
  Object.assign(K, { split: all && has(part(low)) && has(part(high)) ? speak('split', { a: up(part(high), D.gainUnit), b: won(part(low), D.gainUnit) }) : null, allGain: won(allOf(U, gain)), lowLine: has(lowCap) ? speak(has(lowPct) ? 'lowFull' : 'lowPlain', { n: num(lowCap) + D.capUnit, pct: amt(lowPct, '%', 0) }) : null,
    unitHead: low.length ? speak('unitLow' + (low.length > 3 ? 'Many' : '') + (has(lost) ? '' : 'Plain'), { names, n: num(lost, 0) + D.gainUnit }) : !seen.length ? null : speak(all ? 'unitAll' : 'unitSome', { k: seen.length }),
    thenHead: wet.length ? speak('thenLow', { y, names: josa(wet.map(u => u.name)) }) : !aim.length ? null : speak(aim.length < stay.length ? 'thenSome' : 'thenMet', { y, k: aim.length }) });
  const goes = U.filter(u => u.role === D.invest).map(u => u.name), out = U.filter(u => u.role === D.sell).map(u => u.name);
  if (goes.length || out.length) K.roleHead = speak(goes.length && out.length ? 'roleBoth' : goes.length ? 'roleIn' : 'roleOut', { a: josa(goes), b: josa(out) });
}
if (F) {
  const all = allOf(F.in, p => p[1]), key = allOf(F.out.filter(p => p[2] === 'key'), p => p[1]), used = allOf(F.out, p => p[1]), risk = allOf(F.in.filter(p => p[2] === 'risk'), p => p[1]); if (has(all) && has(used) && near(all) !== near(used)) console.warn('조달과 배분의 합계가 다름');
  Object.assign(K, { fund: has(all) ? num(all) + D.capUnit : null, keyFund: num(key), keyPct: amt(pct(key, all, 0), '%', 0), fundHead: has(key) ? speak(has(pct(key, all, 0)) ? 'fundFull' : 'fundKey', { all: num(all) + D.capUnit, pct: amt(pct(key, all, 0), '%', 0), n: num(key) + D.capUnit, name: F.keyName }) : has(all) ? speak('fundAll', { all: num(all) + D.capUnit }) : null, fundLess: has(all) && has(risk) ? num(all - risk) + D.capUnit : null });
}
const stays = U ? U.filter(u => u.then) : [], goal = allOf(stays, u => gain(u.then)), hurt = has(goal) && has(D.shock) ? near(goal - total(stays, u => u.then.cap) * D.shock * D.gainPer, 0) : null;
if (U && has(D.shock)) {
  const v = has(hurt) ? near(hurt / D.round, 0) * D.round : null, was = now ? gain(now) : null, sunk = stays.filter(u => has(u.then.over) && near(u.then.over - D.shock) < 0).map(u => u.name);
  Object.assign(K, { goal: won(goal), hurt: won(v), newCost: num(both(D.cost, D.shock, (a, b) => a + b), DR), sunkN: sunk.join(MID) || (whole(stays, u => u.then.over) ? W.nobody : null),
    badHead: !has(v) ? null : speak(v < 0 ? 'badLoss' : 'badLess', { s: num(D.shock, 0) + PP, n: num(v, 0) + D.gainUnit }) });
  if (has(v)) { const a = speak(has(pct(v, goal, 0)) ? 'hurtPct' : 'hurtGoal', { goal: won(goal, D.gainUnit), pct: amt(pct(v, goal, 0), '%', 0) }); K.hurtNote = v < 0 ? W.hurtLoss : !has(was) ? a : speak(v > was ? 'hurtMore' : v === was ? 'hurtEven' : 'hurtLess', { a, was: won(was, D.gainUnit) }); } else K.hurtNote = null;
}
if (D.plan) { const sum = allOf(D.plan.slice(1), gain); K.stack = has(sum) ? speak('stack', { k: D.plan.length - 1, n: won(sum, D.gainUnit) }) : null; }
if (D.bills) { const b = D.bills[0], money = String(b.amount || ''), cash = !money ? '' : (W.atLeast && money.endsWith(W.atLeast) ? money.slice(0, -W.atLeast.length) : money) + ' '; K.billN = D.bills.length; K.askHead = speak(D.bills.length === 1 ? 'askOne' : 'ask', { meet: D.meet, cash, name: b.short || b.name, k: D.bills.length }); }
fillIn(K); frontSpans(); fitHeads(2.85);

/* ---------- 섬과 수평선 ----------
   isle: 가운데 높이의 폭이 w인 사다리꼴이라 넓이가 정확히 w × |h|다. h가 음수면 수평선 아래에 거꾸로 잠긴다 */
const shape = (cx, y, w, h) => { const s = Math.min(Math.abs(h) * 0.18, w * 0.13); return `M${cx - w / 2 - s} ${y}L${cx - w / 2 + s} ${y - h}H${cx + w / 2 - s}L${cx + w / 2 + s} ${y}Z`; };
const isle = (g, cx, y, w, h, ink = 'land') => {
  if (h === null || !(w > 0)) return;                             // 값이 비면 섬을 그리지 않는다. 0인 섬(수평선 위의 선)과 구분한다
  if (Math.abs(h) < 0.5) return rule(g, cx - w / 2, y, cx + w / 2, y, ink === 'land2' ? 'land2' : 'land', 6);
  const p = add(g, 'path', { d: shape(cx, y, w, h), fill: h < 0 ? 'none' : `var(--${ink})`, stroke: h < 0 ? 'var(--deep)' : 'none', 'stroke-width': 2.5 });
  if (h < 0) { const id = `m${Math.round(cx)}${Math.round(y)}${g.id}`; add(add(g, 'clipPath', { id }), 'path', { d: shape(cx, y, w, h) }); const s = add(g, 'g', { 'clip-path': `url(#${id})`, 'data-bleed': '' }); for (let k = y + 9; k < y - h; k += 11) rule(s, cx - w, k, cx + w, k, 'deep', 2); }
  return p;
};
const ghost = (g, cx, y, w, h) => { if (h === null || !(w > 0)) return; if (h > 0) add(g, 'path', { d: shape(cx, y, w, h), fill: 'none', stroke: 'var(--bg)', 'stroke-width': 3.5 }); return add(g, 'path', { d: shape(cx, y, w, h), fill: 'none', stroke: `var(--${h < 0 ? 'deep' : 'ink'})`, 'stroke-width': 2, 'stroke-dasharray': '6 5' }); };
const sea = (g, y) => block(g, 0, y, 1600, 900 - y, 'sea', { 'data-bleed': '' });
/* 위아래 공간에 맞춰 1%p의 높이를 정한다. 돌려주는 값은 { y 수평선, k 1%p의 px } */
const high = (o, k) => has(o.over) && has(o.cap) ? o.over * k : null;                  // 섬의 높이. 폭이나 높이를 모르면 null이다
const level = (all, top, floor) => { const list = all.filter(has), hi = Math.max(0, ...list), lo = Math.max(0, ...list.map(v => -v)), k = Math.min(260, (floor - top) / Math.max(0.1, hi + lo)); return { k, y: Math.min(floor, top + hi * k) }; };
/* 폭의 배율. 섬 사이를 띄우고 이름이 들어갈 칸도 남긴다 */
const place = (list, x, wide, gap) => { gap = Math.min(gap, wide / list.length * 0.24); const least = Math.min(104, (wide - gap * (list.length - 1)) / list.length * 0.8), m = Math.min(130, (wide - gap * (list.length - 1)) / (total(list, o => o.cap) || 1)); let unit = m, w; for (let i = 0; i < 40; i++) { w = list.map(o => Math.max(least, (o.cap || 0) * unit)); if (total(w) + gap * (list.length - 1) <= wide) break; unit *= 0.95; } const free = (wide - total(w) - gap * (list.length - 1)) / list.length; let at = x; return { unit, cx: w.map(v => { const c = at + (v + free) / 2; at += v + free + gap; return c; }), room: w.map(v => v + free + gap - 14) }; };
const legend = (g, y, list, ink = 'soft') => put(g, 80, y, list.join(SEP), 20, 700, ink);

/* 표지: 실제 계열사 값을 같은 배율로 그린 수평선 */
draw('a-front', [U], g => {
  const L = level(U.map(u => u.over), 440, 760), y = 610, k = Math.min(L.k, 34, 150 / Math.max(0.1, ...U.map(u => u.over || 0)), 120 / Math.max(0.1, ...U.map(u => -(u.over || 0)))); sea(g, y); const P = place(U, 80, 1440, 44);
  U.forEach((u, i) => { const h = high(u, k); isle(g, P.cx[i], y, u.cap * P.unit, h); if (h >= 0) put(g, P.cx[i], y - h - 14, u.name, 20, 700, 'ink', 'middle', P.room[i]); else put(g, P.cx[i], y - h + 28, u.name, 20, 700, 'foam', 'middle', P.room[i]); });
});
/* 오늘 정할 것: 의안의 금액과, 폭이 시간인 회의 순서 */
draw('a-agenda', [D.bills], g => {
  const n = D.bills.length, col = 1440 / n, y = 584; let low = 0; sea(g, y);
  D.bills.forEach((b, i) => { const x = 80 + col * i; rule(g, x, 262, x + col - 40, 262, 'ink', 3); put(g, x, 306, `${b.no} ${W.bill}`, 20, 700, 'soft'); put(g, x, 366, b.amount, 46, 800, 'ink', 'start', col - 44); const z = flow(g, x, 412, b.name, col - 48, 24, 800); low = Math.max(low, flow(g, x, z + 4, b.what, col - 48, 20, 500)); });
  /* 섬의 폭이 의안 금액이다. 높이는 모두 같다. 금액을 모르면 섬을 그리지 않는다 */
  const h = Math.min(104, y - low + 6), most = Math.max(...D.bills.map(b => b.sum || 0)); if (h > 24 && most > 0) D.bills.forEach((b, i) => { if (!(b.sum > 0)) return; const w = (col - 84) * b.sum / most; isle(g, 80 + col * i + w / 2 + Math.min(h * 0.18, w * 0.13), y, w, h); });
  if (!D.meeting) return; const all = allOf(D.meeting, m => m[1]), size = m => all ? m : 1, whole1 = total(D.meeting, m => size(m[1])); let x = 80;   // 시간을 하나라도 모르면 칸 폭을 같게 둔다
  put(g, 80, 632, `${W.meeting} ${all ? num(all, 0) + W.min : ''}`, 20, 700, 'foam'); D.meeting.forEach(([name, m], i) => { const w = 1440 * size(m) / whole1; block(g, x, 652, w - 6, 80, i === D.meeting.length - 1 ? 'foam' : '', { stroke: 'var(--deep)', 'stroke-width': 2 }); put(g, x + 18, 701, `${name} ${amt(m, W.min, 0)}`, 24, 800, i === D.meeting.length - 1 ? 'ink' : 'foam', 'start', w - 26); x += w; });
});
/* 섬 하나의 이름표: 물 위면 섬 위에, 잠겼으면 섬 아래에 적는다 */
const tag = (g, cx, y, h, o, wide, extra) => { const ink = h < 0 ? 'foam' : 'ink', t = h < 0 ? y - h + 34 : y - h - 74; put(g, cx, t, o.name, 21, 700, ink, 'middle', wide); put(g, cx, t + 32, up(gain(o)), has(gain(o)) ? 30 : 22, 800, ink, 'middle', wide); put(g, cx, t + 57, extra, 20, 600, h < 0 ? 'mist' : 'soft', 'middle', wide + 20); };
/* 요약: 올해와 목표를 같은 배율로 */
draw('a-sum', [now, end], g => {
  const two = [{ ...now, name: speak('year', { y: now.name }) }, { ...end, name: speak('targetOf', { y: end.name }) }], L = level(two.map(o => o.over), 420, two.some(o => o.over < 0) ? 720 : 650); if (two.every(o => !(o.over < 0))) L.y = Math.max(L.y, 560); sea(g, L.y); const P = place(two, 90, 780, 84);
  two.forEach((o, i) => { isle(g, P.cx[i], L.y, o.cap * P.unit, high(o, L.k), i ? 'land' : 'land2'); tag(g, P.cx[i], L.y, high(o, L.k), o, P.room[i], facts(o, D.capUnit)); });
  if (two.every(o => !(o.over < 0))) { put(g, 80, L.y + 44, W.line, 20, 800, 'foam'); put(g, 80, L.y + 74, [W.height, W.width, W.area].join(SEP), 20, 600, 'foam'); }
});
draw('t-sum', [now, end], t => { const r = [D.sales || [null, null], [now.cap, end.cap], [both(D.cost, now.over, (a, b) => a + b), both(D.cost, end.over, (a, b) => a + b)], [now.over, end.over]].map((p, i) => p.map(v => amt(v, '', i > 1 ? DR : DP))).concat([[won(gain(now)), won(gain(end))]]); t.innerHTML = `<tr><th>${W.sumHead[0]}</th><th>${speak('year', { y: now.name })}</th><th>${speak('targetOf', { y: end.name })}</th></tr>` + r.map((p, i) => `<tr><td>${W.sumRows[i]}</td><td>${p[0]}</td><td>${p[1]}</td></tr>`).join(''); });
/* 추이 */
const row = (id, list, top, floor, foot) => draw(id, [list], g => { const wide = foot ? 1440 : 1040, L = level(list.map(o => o.over), top, list.some(o => o.over < 0) ? floor : foot ? 560 : 640); if (list.every(o => !(o.over < 0))) L.y = Math.max(L.y, 540); sea(g, L.y); const P = place(list, 90, wide - 20, 56);
  list.forEach((o, i) => { isle(g, P.cx[i], L.y, o.cap * P.unit, high(o, L.k), i === list.length - 1 ? 'land' : 'land2'); tag(g, P.cx[i], L.y, high(o, L.k), { ...o, name: speak('year', { y: o.name }) }, P.room[i], facts(o, D.capShort)); });
  if (foot) foot(g, L.y, P); else if (list.every(o => !(o.over < 0))) put(g, 80, L.y + 40, [W.line, W.area + `(${D.gainUnit})`].join(SEP), 20, 700, 'foam'); });
row('a-past', D.years, 330, 720);
/* 계열사: 물 위와 물 아래 */
draw('a-units', [U], g => {
  const L = level(U.map(u => u.over), 335, 700); sea(g, L.y); const P = place(U, 80, 1160, 34);
  U.forEach((u, i) => { const h = high(u, L.k); isle(g, P.cx[i], L.y, u.cap * P.unit, h); tag(g, P.cx[i], L.y, h, u, P.room[i], facts(u, D.capShort)); });
});
/* 역할: 같은 섬을 시장 성장률 자리에 놓고 역할 깃발을 꽂는다 */
draw('a-roles', [U, D.roles], g => {
  const set = U.filter(u => has(u.growth) && has(u.over)), hi = Math.max(1, ...set.map(u => u.growth)), lo = Math.min(0, ...set.map(u => u.growth)), jump = roomy(hi - lo, 7), L = level(set.map(u => u.over), 360, 690), x = v => 130 + 880 * (v - lo) / (hi - lo); let unit = Math.min(40, 880 / (total(set, u => u.cap) || 1) * 0.7); sea(g, L.y); const taken = [];
  /* 성장률이 비슷한 섬은 폭의 배율을 함께 줄이고, 그래도 닿으면 옆으로 비킨 뒤 제 성장률 자리에 점과 선을 잇는다 */
  set.sort((a, b) => a.growth - b.growth); const span = u => u.cap * unit * 1.28 + 20, seat = set.map(u => x(u.growth)); let fit = 1; set.forEach((u, i) => { if (i && has(u.cap) && has(set[i - 1].cap)) fit = Math.min(fit, (seat[i] - seat[i - 1]) / ((span(u) + span(set[i - 1])) / 2)); }); unit *= Math.max(0.6, fit);
  for (let k = 0; k < 200; k++) set.forEach((u, i) => { if (!i) return; const lack = (span(u) + span(set[i - 1])) / 2 - (seat[i] - seat[i - 1]); if (lack > 0.5) { seat[i - 1] -= lack / 2; seat[i] += lack / 2; } }); const spot = new Map(set.map((u, i) => [u, Math.max(60, Math.min(1060, seat[i]))]));
  for (let v = Math.ceil(lo / jump) * jump; v <= hi + 0.01; v += jump) { rule(g, x(v), 764, x(v), 772, 'mist', 2); put(g, x(v), 794, amt(v, '', jump % 1 ? 1 : 0), 20, 600, 'mist', 'middle'); } rule(g, x(lo), 764, x(hi), 764, 'mist', 2); put(g, x(hi) + 30, 794, W.growth, 20, 600, 'mist');
  set.forEach(u => { const cx = spot.get(u), h = u.over * L.k, sell = u.role === D.sell; isle(g, cx, L.y, u.cap * unit, h); if (Math.abs(cx - x(u.growth)) > 3) { rule(g, cx, L.y + Math.max(0, -h) + 6, x(u.growth), 758, 'mist', 1.5); add(g, 'circle', { cx: x(u.growth), cy: 764, r: 5, fill: 'var(--foam)' }); }
    const flag = Math.max(58, wideOf(g, u.role, 20, 800) + 20), l = cx - 8 - wideOf(g, u.name, 20, 800), r = cx + flag; let t = h >= 0 ? L.y - h - 62 : L.y - 62;
    for (let i = 0; i < 12; i++) { const peak = Math.max(0, ...set.filter(q => q !== u && q.over > 0 && spot.get(q) + q.cap * unit / 2 > l - 8 && spot.get(q) - q.cap * unit / 2 < r + 8).map(q => q.over * L.k)); if (t + 12 > L.y - peak && peak) { t = L.y - peak - 22; continue; } if (taken.some(q => (Math.abs(q[3] - cx) < 124 || q[0] < r + 10 && q[1] > l - 10) && Math.abs(q[2] - t) < 38)) t -= 40; else break; } taken.push([l, r, t, cx]);
    rule(g, cx, h >= 0 ? L.y - h : L.y, cx, t + 4, 'ink', 2); block(g, cx, t - 22, flag, 30, sell ? 'bg' : 'ink', { stroke: 'var(--ink)', 'stroke-width': 2 }); put(g, cx + flag / 2, t, u.role, 20, 800, sell ? 'ink' : 'bg', 'middle'); put(g, cx - 8, t, u.name, 20, 800, 'ink', 'end'); });
  const miss = U.filter(u => !set.includes(u)); if (miss.length) put(g, 80, 262, `${NONE}: ${miss.map(u => u.name).join(SEP)}`, 20, 600, 'soft', 'start', 1060);
  const first = g.childNodes.length, col = 1190 + Math.min(150, Math.max(60, ...D.roles.map(r => wideOf(g, r.name, 21, 800) + 14))); let y = 262; D.roles.forEach(r => { const own = [...set, ...miss].filter(u => u.role === r.name); rule(g, 1190, y - 24, 1520, y - 24, 'thin', 1.5); put(g, 1190, y + 4, r.name, 21, 800, 'ink', 'start', col - 1200); const z = flow(g, col, y + 4, own.map(u => u.name).join(SEP) || W.nobody, 1520 - col, 20, 700); y = flow(g, col, z, r.does, 1520 - col, 20, 500, 'soft') + 20; });
  if (y - 44 > L.y) g.insertBefore(block(g, 1170, 232, 430, y - 236, 'bg'), g.childNodes[first]);      // 수평선이 높으면 역할 표가 물에 걸치지 않게 바탕을 깐다
});
/* 재원: 물 위가 조달, 물 아래가 배분. 두 줄의 폭이 같다 */
draw('a-funds', [F], g => {
  const sum = list => { const s = total(list, p => p[1]); return !has(s) ? NONE : num(s) + D.capUnit + (whole(list, p => p[1]) ? '' : W.skip); }, most = Math.max(total(F.in, p => p[1]) || 0, total(F.out, p => p[1]) || 0) || 1, blank = 120;   // 금액을 모르는 칸은 정해진 폭의 점선 칸으로 둔다
  const u = Math.min(...[F.in, F.out].map(l => { const n = l.filter(p => !(p[1] > 0)).length; return (1396 - blank * n) / (n ? total(l, p => p[1]) || 1 : most); }), 1396 / most), y = 474, side = [], span = v => v > 0 ? v * u : blank, tight = l => l.some(p => span(p[1]) < 150) && l.length > 4 || l.some(p => wideOf(g, p[0], 16, 700) > span(p[1]) - 4); sea(g, y); let x = 102;
  /* 한 섬의 물 위가 조달, 물 아래가 배분이다. 칸은 섬을 세로로 자른 조각이고, 양 끝만 비탈이라 가운데 높이의 폭이 금액이다 */
  const edge = k => Math.min(22, ...[F.in, F.out].map(l => span(l.at(k)[1]) * 0.3)), sl = edge(0), sr = edge(-1), piece = (list, i, x, w, h, ink, more) => { const a = i ? 0 : sl, b = i === list.length - 1 ? sr : 0, r = x + w - (b ? 0 : 4); return add(g, 'path', { d: `M${x - a} ${y}L${x + a} ${y + h}H${r - b}L${r + b} ${y}Z`, fill: `var(--${ink})`, ...more }); };
  put(g, 80, 256, `${W.source} ${sum(F.in)}`, 24, 800);   F.in.forEach(([name, v, kind], i) => { const w = span(v); piece(F.in, i, x, w, -128, kind === 'risk' || !(v > 0) ? 'bg' : 'land', { stroke: 'var(--land)', 'stroke-width': 2, ...(kind === 'risk' || !(v > 0) ? { 'stroke-dasharray': '7 5' } : {}) }); put(g, x + w / 2 - 2, y - 52, amt(v), 34, 800, kind === 'risk' || !(v > 0) ? 'ink' : 'bg', 'middle', w - 10); put(g, x, y - 146 - (tight(F.in) && i % 2 ? 26 : 0), name, 20, 700, 'ink', 'start', tight(F.in) ? (i + 2 < F.in.length ? w + span(F.in[i + 1][1]) : 1520 - x) - 10 : w - 4); x += w; }); x = 102; let low = 738;
  F.out.forEach(([name, v, kind, more], i) => { const w = span(v), key = kind === 'key'; piece(F.out, i, x, w, 128, key ? 'foam' : 'sea', { stroke: 'var(--deep)', 'stroke-width': 2 }); put(g, x + w / 2 - 2, y + 76, amt(v), 34, 800, key ? 'ink' : 'foam', 'middle', w - 10); if (wideOf(g, name, 20, 800) > w - 6) { side.push([x + w / 2, name, more]); x += w; return; } put(g, x, y + 164, name, 20, 800, 'foam'); const z = flow(g, x, y + 192, more || '', w - 6, 20, 500, 'mist'); if (x < 340) low = Math.max(low, z + 10); x += w; });
  /* 이름이 들어가지 않는 좁은 칸은 지시선을 내려 칸 밖에 적는다. 오른쪽 칸부터 한 줄씩 내려간다 */
  side.reverse().forEach(([cx, name, more], i) => { const t = y + 232 + i * 28, right = cx > 800, tip = right ? cx - 10 : cx + 10, text = put(g, tip, t, name, 20, 800, 'foam', right ? 'end' : 'start'); if (more) add(text, 'tspan', { dx: 10, 'font-size': 18, 'font-weight': 500, fill: 'var(--mist)' }, more); add(g, 'path', { d: `M${cx} ${y + 132}V${t - 7}H${right ? tip + 4 : tip - 4}`, fill: 'none', stroke: 'var(--mist)', 'stroke-width': 2 }); });
  put(g, 80, Math.min(low, 812), `${W.use} ${sum(F.out)}`, 24, 800, 'foam');
});
/* 목표: 점선이 올해의 섬 */
draw('a-then', [U], g => {
  const most = [...U.map(u => u.over), ...U.filter(u => u.then).map(u => u.then.over)].filter(has), set = U.map(u => ({ ...u, cap: Math.max(u.cap || 0, u.then ? u.then.cap || 0 : 0) })), L = level(most, 335, 772); sea(g, L.y); const P = place(set, 90, 1420, 46);
  U.forEach((u, i) => { const cx = P.cx[i], a = high(u, L.k); if (u.then) isle(g, cx, L.y, u.then.cap * P.unit, high(u.then, L.k)); ghost(g, cx, L.y, u.cap * P.unit, a);
    if (u.then) { const h = Math.max(high(u.then, L.k), a, 0); put(g, cx, L.y - h - 74, u.name, 21, 700, 'ink', 'middle', P.room[i]); put(g, cx, L.y - h - 42, up(gain(u.then)), has(gain(u.then)) ? 30 : 22, 800, 'ink', 'middle', P.room[i]); put(g, cx, L.y - h - 17, facts(u.then, D.capShort), 20, 600, 'soft', 'middle', P.room[i] + 14); }
    else put(g, cx, L.y - 18, `${u.name} ${u.role}`, 21, 700, 'soft', 'middle', P.room[i]);
    put(g, cx, L.y + Math.max(0, -(a || 0), u.then ? -(high(u.then, L.k) || 0) : 0) + 34, `${W.thisYear} ${up(gain(u))}`, 20, 700, 'foam', 'middle', P.room[i]); });
});
/* 나쁜 경우: 자본비용이 오른 만큼 수평선이 올라온다 */
draw('a-bad', [U, D.shock], g => {
  const set = U.filter(u => u.then), hi = Math.max(D.shock, ...set.map(u => u.then.over || 0), 0.1), k = 230 / hi, y = 610, rise = D.shock * k, P = place(set.map(u => u.then), 90, 990, 44); sea(g, y);
  set.forEach((u, i) => isle(g, P.cx[i], y, u.then.cap * P.unit, high(u.then, k))); block(g, 0, y - rise, 1120, rise, 'sea', { opacity: 0.62 }); rule(g, 0, y - rise, 1120, y - rise, 'ink', 4); rule(g, 0, y, 1120, y, 'mist', 2, { 'stroke-dasharray': '7 5' });
  set.forEach((u, i) => { const v = both(u.then.over, D.shock, (a, b) => near(a - b)), t = y - Math.max(u.then.over * k, rise) - 50; put(g, P.cx[i], t, u.name, 21, 700, 'ink', 'middle', P.room[i]); put(g, P.cx[i], t + 31, v < 0 ? `${W.sunk} ${diff(v, PP, DR)}` : sign(v, PP), has(v) ? 25 : 20, 800, 'ink', 'middle', P.room[i]); put(g, P.cx[i], y + Math.max(0, -(high(u.then, k) || 0)) + 34, up(gain({ cap: u.then.cap, over: v }), D.gainUnit), 20, 700, 'foam', 'middle', P.room[i]); });
  put(g, 1132, Math.min(y - rise + 6, y - 38), amt(both(D.cost, D.shock, (a, b) => a + b), '%', DR), 20, 800, 'ink'); put(g, 1132, y - 10, amt(D.cost, '%', DR), 20, 800, 'ink');
});
/* 이행: 해마다의 목표 섬과 점검일 */
row('a-plan', D.plan, 330, 600, (g, y) => { const c = D.checks || [], w = 1440 / Math.max(1, c.length); c.forEach((o, i) => { const x = 80 + w * i; rule(g, x, y + 84, x + w - 24, y + 84, 'deep', 2); add(g, 'circle', { cx: x + 5, cy: y + 84, r: 7, fill: 'var(--foam)' }); put(g, x, y + 124, o.day, 24, 800, 'foam'); flow(g, x, y + 154, o.name, w - 30, 20, 600, 'foam'); }); put(g, 80, y + 46, W.checks, 20, 800, 'foam'); });
/* 의결 요청: 인장은 이 장에만 둔다 */
draw('t-bills', [D.bills], t => { const w = [17, 17, 23, 21, 14, 8], long = KOREAN ? 0 : Math.max(...W.seal.split('|').map(runOf)), stampFit = long > 2.6 ? ` style="font-size:${(1.9 * 2.6 / long).toFixed(2)}cqw"` : ''; t.innerHTML = `<colgroup>${w.map(v => `<col style="width:${v}%">`).join('')}</colgroup><tr>${W.billHead.map(h => `<th>${h}</th>`).join('')}</tr>` + D.bills.map(b => `<tr><td><b>${b.no} ${W.bill}</b><p>${b.name}</p></td><td><b>${b.amount}</b><p>${glued(b.what)}</p></td><td><p>${glued(b.gain)}</p></td><td><p>${glued(b.bad)}</p></td><td><p>${b.vote}</p></td><td><span class="stamp"${stampFit}>${W.seal.replace('|', '<br>')}</span></td></tr>`).join('');
  t.querySelectorAll('td b').forEach(b => { let z = 1; b.style.whiteSpace = 'nowrap'; const box = getComputedStyle(b.parentNode), room = b.parentNode.clientWidth - parseFloat(box.paddingLeft) - parseFloat(box.paddingRight), line = document.createRange(); line.selectNodeContents(b); const long = () => line.getBoundingClientRect().width > room + 1; while (z > 0.7 && long()) b.style.fontSize = `${z -= 0.05}em`; if (long()) b.style.whiteSpace = ''; });      // 의안 번호와 금액은 한 줄에 들어가게 줄인다
});
draw('t-deed', [D.bills], t => { t.innerHTML = D.bills.map(b => `<li><p><b>${b.no} ${W.bill}</b>${b.name}</p><div><q>「${b.text}」</q>${(b.facts || []).map(([k, v]) => `<span><em>${k}</em>${v}</span>`).join('')}</div></li>`).join(''); });
['a-ask', 'a-deed'].forEach(id => draw(id, [D.bills], g => sea(g, 790)));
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
if (document.fonts) document.fonts.ready.then(() => { jobs.forEach(job => show(...job)); finish(); });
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
if (k === 'PageDown' || k === 'ArrowDown' || k === 'Enter' || k === ' ' && !e.shiftKey) step(1);
else if (k === 'PageUp' || k === 'ArrowUp' || k === ' ') step(-1);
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


