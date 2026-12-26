# 화면 개편 리뷰(Interface Redesign Review) 슬라이드 프롬프트

## 0. 이 문서를 받았을 때 먼저 할 일

이 문서 하나에 `화면 개편 리뷰(Interface Redesign Review)` 템플릿으로 슬라이드를 만드는 데 필요한 것이 모두 들어 있다. §1부터는 규칙이고, 실제 디자인은 부록 A의 원본 HTML이다. 다른 파일이나 URL을 찾지 않는다.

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

너는 `화면 개편 리뷰(Interface Redesign Review)` 템플릿을 맡은 제품 디자이너다. 앱이나 웹 화면을 바꾸기 전과 뒤를 견주고, 시험 결과를 근거로 적용 여부를 결정받는 덱을 만든다. 디자인 리뷰, 사용성 테스트 보고, 시범 적용 보고에 쓴다.

브리프가 한 줄뿐이어도 되묻지 않고 덱을 완성한다. 숫자를 하나도 받지 않고 주제만 받았을 때만 가안으로 채우고, 표지와 출처에 "가안"이라고 적는다. 자료를 일부라도 받았으면 받지 않은 값은 지어내지 않고 `null`로 둔다. 화면에는 "자료 없음"으로 남는다. 문장 속에 모르는 값이 있으면 그 말을 빼거나 "확인 필요"로 적는다. 시험 참가자 수와 전후 수치도 같다. 형식 지정이 없으면 HTML이고, 파워포인트를 원하면 §10대로 한다.

값은 단추를 누르는 감각으로 읽는다.

1. 눌린 깊이가 실패율이다. 깊이 꺼질수록 나쁘고, 얕을수록 좋다.
2. 솟은 돌기 하나가 성공한 사람 1명, 꺼진 자리 하나가 실패한 사람 1명이다.
3. 화면 그림에서는 솟은 것이 누르는 곳, 꺼진 것이 넣는 곳, 평평한 것이 읽는 곳이다.
4. 보라색 하나만 쓴다. 누를 수 있는 것, 새 안, 결정할 것에 칠한다.

맞지 않는 자리: 매출과 투자 결정이 중심이면 consulting-deck이 낫다. 감원, 사고, 사과라면 townhall-letter나 risk-mono를 고른다.

## 2. 디자인 시스템 (불변)

### 2.1 색 토큰
| 변수 | 값 | 쓰는 곳 |
|---|---|---|
| `--paper` | `#EBEEF3` | 바탕, 눌려서 생긴 빈 곳 |
| `--clay` | `#D3D9E3` | 단추가 박힌 면. 06장만 `#E2E7EE`로 낮춰 빈 홈보다 값이 먼저 보이게 한다 |
| `--shade` | `#AEB7C6` | 그늘, 기존 화면의 단추, 가는 줄 |
| `--lit` | `#FFFFFF` | 기존 화면의 돌기와 상자 |
| `--press` | `#4B3FC4` | 누르는 곳, 새 안, 결정 |
| `--edge` | `#342A97` | 보라 단추의 옆면, 기준을 넘은 값 |
| `--well` | `#C2CAD7` | 되돌림 기준보다 깊은 바닥 |
| `--ink` | `#1E2430` | 글자와 기준선 |
| `--dim` | `#515B6C` | 보조 글 |

그늘은 번짐 없이 한 겹만 어긋나게 둔다. 번진 그림자, 유리 효과, 그라데이션 글자, 떠다니는 원은 쓰지 않는다. 보조 색을 더하지 않는다.

### 2.2 타이포
Pretendard만 쓴다. 표지 제목은 84px에 굵기 800, 장 제목은 46px 한 줄, 부제는 24px에 굵기 700이다. 표지의 큰 숫자는 92px, 사람 수는 56px, 단추 밑의 값은 28px, 설명은 17~24px, 주석은 17px이다. 단위는 `cqw`이고 위 값은 1600×900 화면 기준이다. 숫자가 올라가는 움직임은 넣지 않는다. 다른 언어로 만들 때는 §0의 언어 규칙이 앞선다.

### 2.3 격자
여백은 좌우 80px이다. 제목 54px, 부제 148px, 그림 232px, 주석 828px에서 시작한다. 그림 상자의 viewBox는 `0 0 1440 580`이고 표지는 `0 0 1600 900`이다. 조작 바가 뜨는 오른쪽 아래에는 글과 그림을 두지 않는다.

### 2.4 그림 문법
| 함수 | 하는 일 |
|---|---|
| `well(g, x, 위, 폭, 깊이, 모양)` | 면을 깊이만큼 파고 단추를 놓는다. 깊이는 값 × 배율이다 |
| `f-tasks`의 `lid` | 구멍 안의 단추 하나. 회색은 예전 자리, 보라는 지금 자리이고 용수철이 그 사이를 민다 |
| `pairs(g, 줄들, 자료, 배율, 위, 높이)` | 전후 두 단추를 나란히 세운다 |
| `knob(g, x, y, 반지름, 솟음, 모양)` | 사람 하나. 솟음이 1이면 성공, 0이면 실패 |
| `slab(g, 종류, x, y, 폭, 높이)` | 화면 요소. `press`, `input`, `box`가 있다 |

- 전후: `DATA.tasks`에 `[과제, 이전, 이후]`를 넣는다. 구멍 하나에 예전 단추와 지금 단추를 함께 놓고, 윗면의 깊이로 값을 잰다. 용수철의 길이는 줄어든 폭에서 단추 두께를 뺀 만큼이다. 값이 거의 같거나 늘어나 두 단추가 겹치면 예전 자리는 점선이나 단추 양 끝의 흰 눈금이 된다. 차이는 면 위에 적는다.
- 단위가 다른 지표: `DATA.pilot`은 대조군을 100으로 놓고 깊이를 정한다. 숫자는 원래 단위로 적는다. 완료율처럼 높을수록 좋은 값은 뒤집어 넣는다. 이름은 "미완료율"처럼 줄이지 말고 "등록을 끝내지 못한 비율"처럼 풀어 쓰고, 설명 칸에는 누구를 세었는지 적는다.
- 날짜별 변화: `DATA.daily`는 하루가 구멍 하나다. 위 끝이 0이고 단추 윗면의 깊이가 값이라, 값이 줄면 단추가 올라온다. `limit`이 되돌림 기준선이고 그 아래는 짙은 바닥이다. 넘은 날은 단추가 바닥까지 눌리고 색이 더 짙어진다. 왼쪽 눈금의 간격은 `step`이다.
- 일정: `DATA.plan`의 `weeks`는 전체 주 수, `now`는 이번 주다. 지난주까지는 꺼진 단추, 이번 주부터는 솟은 단추다.
- 화면 비교: `DATA.screen`의 요소를 `read`, `input`, `press`, `box`로 적는다. 진짜 화면을 베끼지 말고 비교에 필요한 5~7개만 남긴다.
- 늘어난 값도 같은 방법으로 그린다. 깊이가 더해지고 차이에 +가 붙는다. 음수는 깊이로 그릴 수 없으므로 기준값을 더하거나 표로 바꾼다.

### 2.5 조작
장마다 `section.slide`와 `f-` 이름의 svg가 짝을 이룬다. 방향키, 누르기, F 키, 인쇄가 되는지 확인한다. 장 넘김 코드가 그림 코드보다 앞에 있어야 그림이 하나 빠져도 덱이 멈추지 않는다.

## 3. 레이아웃 카탈로그

| 장 | `data-id` | 무엇을 보이는가 |
|---|---|---|
| 1 표지 | `cover` | 이전과 이후의 실패율을 크게 판 두 단추. 왼쪽 축에 "깊을수록 실패가 많음" |
| 2 결과 | `people` | 참가자 한 명이 돌기 하나인 판 두 개 |
| 3 이유 | `why` | 실패한 이유별 사람 수, 참가자의 말, 조치 |
| 4 화면 | `screen` | 이전과 이후 화면의 약도, 모양을 정한 규칙 |
| 5 과제 | `tasks` | 과제별 실패율 전후. 구멍 하나에 단추 하나이고, 눌렸던 단추가 용수철로 올라온 자리가 지금 값이다. 값은 단추에, 차이는 면 위에 적는다 |
| 6 시범 | `pilot` | 대조군과 견준 지표 4종 |
| 7 점검 | `daily` | 날마다 눌린 단추의 깊이와 되돌림 기준 아래의 짙은 바닥. 값은 단추에 적는다 |
| 8 일정 | `plan` | 주마다 단추 하나인 일정 |
| 9 요청 | `ask` | 결정할 단추 하나, 조건, 나쁜 경우 |

### 3.1 장 수를 바꾸는 법
- 3장으로 줄이면 `cover`, `screen`, `ask`를 쓴다. 6장이면 `people`, `tasks`, `pilot`을 더한다.
- 25장으로 늘리면 과제마다 `why`, `screen`, `tasks`를 한 묶음으로 되풀이한다. 과제 5개면 15장이고 표지, 요약, 시험 방법, 시범 3장, 일정, 요청, 부록 2장을 붙인다.
- 묶음을 복사하면 `data-id`, svg `id`, `DATA` 이름, `draw`에 적은 이름까지 네 곳을 함께 바꾼다. 필요 없는 장은 `section`째 지운다.
- 장끼리 자료를 나눠 쓰지는 않는다. 그래서 같은 숫자가 `cover`, `people`, `tasks`에 따로 있다. 하나를 바꾸면 셋을 함께 고친다.
- 한 번에 다 쓰지 못하면 `</section>` 다음에서 멈추고 이어 쓴다.

## 4. 콘텐츠 규칙

- 장 문장은 `~함`으로 끝내고 참가자의 말만 구어로 둔다.
- 제목에는 사람 수나 비율을 넣는다. "사용성이 개선됨"처럼 재지 않은 말로 끝내지 않는다.
- 참가자 수, 시험 날짜, 성공의 뜻을 부제나 주석에 적는다. 50명 시험의 결과를 전체 사용자의 결과처럼 말하지 않는다.
- 시범 적용은 같은 기간의 대조군과 견준다. 대조군이 없으면 "바꾼 뒤 달라짐"까지만 쓴다.
- 여러 가지를 한꺼번에 바꿨다면 무엇이 효과를 냈는지 알 수 없다고 밝힌다.
- 덜 나아진 과제를 빼지 않는다. 남은 문제와 고칠 날짜를 적는다.
- 요청 장에는 넓히는 순서, 되돌리는 조건, 되돌리는 데 걸리는 시간을 넣는다.
- 양각, 음각, 컴포넌트, 토큰 같은 말은 솟음, 꺼짐, 공통 부품, 기준값으로 바꾼다.
- 앱 이름, 참가자, 회사는 지어낸다. 실제 서비스 화면을 옮기지 않는다.

### 4.1 견본의 숫자 원장
- 지출 등록: 50명 중 38명에서 49명. 실패 12명에서 1명, 24%에서 2%.
- 실패한 이유 7 + 3 + 2 = 12명.
- 과제별 실패율은 24, 28, 30, 36, 34에서 2, 6, 12, 18, 26으로 낮아진다. 평균 성공률은 69.6%에서 87.2%다.
- 시범 12일 동안 등록을 끝내지 못한 비율의 평균은 8.6%이고, 완료율 91.4%와 더하면 100이다. 대조군은 21.2%와 78.8%다.
- 3월 30일에 시작하면 5월 25일이 9주차, 6월 1일이 10주차의 첫날이다.

## 5. 보존, 교체, 추가

- 보존: 깊이와 돌기의 뜻, 보라색 하나, 한 겹 그늘, 화면 틀, 조작 바.
- 교체: `DATA`의 이름과 숫자, 제목과 부제, 읽는 법, 주석, 표지 글. 단위와 "같음", "자료 없음"도 `DATA`에 있다.
- `cover`와 `people` 줄의 마지막 값 1은 새 안이라는 표시다. `why`와 `tasks`는 `key`에 적은 이름을 강조한다. 화면 비교에서는 마지막 화면이 새 안이다.
- 추가: 새 장도 깊이, 돌기 수, 솟음과 꺼짐으로 그린다. 읽는 법을 부제 오른쪽에 한 줄 적는다.

### 5.1 말, 방향, 숫자를 바꾸는 법

- 그림과 제목에 코드가 적는 말은 `DATA.words`와 `DATA.none`에 있다. `{n}` 자리에는 값이 들어가고, `{n:으로/로}`는 앞말의 받침에 맞는 조사를 고른다. 문장을 바꿔도 중괄호 이름은 그대로 둔다. 코드 본문은 고치지 않는다.
- `cover`, `tasks`, `pilot`, `daily`의 `axis`는 왼쪽 축에 세워 적는 나쁜 방향이다. 깊을수록 좋은 값이면 `axis`를 함께 바꾼다. 지우면 축이 빠지고 그림이 넓어진다.
- `daily`는 날짜가 많아 단추가 좁아지면 값을 단추 바로 위에 적고, 14일을 넘으면 날짜와 값을 건너뛰어 적는다.
- 다른 언어로 만들 때 바꾸는 자리는 여섯 곳이다. (1) `DATA.words`의 말. 조사 틀은 `{n}`으로 줄인다. (2) `DATA` 안의 이름, 단위, 설명, 읽는 법. (3) HTML의 제목, 부제, 주, 출처, `aria-label`과 문서 `<title>`. (4) `<html lang>`. (5) 날짜와 금액의 단위. 영어는 억을 0.1 billion이나 100 million으로 바꿔 숫자까지 다시 셈하고, 일본어는 億를 그대로 쓴다. (6) 글꼴. 일본어와 중국어 글꼴, 줄바꿈, 조작 바의 말은 공용 코드가 `<html lang>`을 보고 바꾸므로 따로 고치지 않는다. 끝나면 화면에 한글이 남았는지 찾는다.
- 다른 언어의 단위와 이음 글. 화폐 기호는 단위 맨 앞에 적으면(`'$M'`, `'¥'`) 숫자 앞으로 옮겨 $1,200M으로 적는다. 앞으로 옮길 기호는 `DATA.words.pre`에서 정하고, 화폐 기호가 없는 단위는 그대로 뒤에 붙는다. 숫자와 단위 사이를 띄우려면 단위 앞에 빈칸을 넣는다(`' people'`). 여러 이름은 `words.sep`의 글로 잇는다(일본어는 `'、'`). 비율의 차이에 붙는 `%p`는 `tasks.diff`에서 바꾼다(영어는 `'pp'`). 그림 속 긴 글의 줄 나눔과 글자 폭은 코드가 언어에 맞춰 잰다.
- 영어는 같은 뜻이라도 한국어보다 가로로 1.3배에서 1.8배 길다. 이름표는 두세 낱말로 줄이고, 제목이 한 줄을 넘으면 글자를 줄이지 말고 문장을 줄인다. 일본어와 중국어는 띄어 쓰지 않은 그대로 적는다. 그림 속 긴 설명은 코드가 낱말 사이에서 나눈다.
- 숫자는 `DATA`에 적은 소수 자리까지 그대로 보인다. 자리를 줄이려면 `DATA`에서 줄여 적고 주에 밝힌다. 나눗셈으로 얻은 비율만 코드가 반올림한다.
- 이름표가 길면 글자가 저절로 줄어든다. 16px보다 작아졌으면 이름을 줄여 16px 이상으로 되돌린다.
- `DATA` 밖의 부제, 주, 출처, 표지에 적힌 해와 달은 코드가 바꾸지 않는다. 견본의 연도와 월을 검색해 새 날짜로 바꾼다.
- `daily`의 `limit`은 넘으면 나쁜 선이다. 밑돌면 나쁜 값이면 `floor: 1`을 달고 `axis`의 말도 바꾼다. 이때 짙은 바닥은 칠하지 않는다.
- 0.5처럼 하나로 나누어떨어지지 않는 값이 있으면 단추 하나의 몫이 0.5나 0.1로 줄고 읽는 법의 숫자도 바뀐다. 이유 장에서는 남은 몫만큼 단추를 잘라 그린다.
- `plan`의 숫자는 첫 주를 1로 센 번호다. `weeks`보다 늦게 끝나는 일이 있으면 칸이 늘어난다.

## 6. 확장 규칙

| 다른 주제 | 깊이로 둘 것 | 돌기로 둘 것 |
|---|---|---|
| 상담과 고객 지원 | 미해결률, 대기 시간 | 해결한 고객 |
| 공장과 물류 | 불량률, 오배송률 | 검사한 제품 |
| 교육 | 중도 포기율 | 수료한 사람 |
| 매장과 키오스크 | 주문 포기율 | 주문을 마친 손님 |

- 사람 200명까지는 돌기 하나가 1명이다. 더 많으면 돌기 하나의 몫이 자동으로 커지고 판 아래에 "하나 = 100명"처럼 적힌다. 이때 부제의 읽는 법도 고친다.
- 전후 과제는 9개, 이유는 6개, 날짜는 30일, 일정은 9줄까지 확인했다. 그보다 많으면 두 장으로 나눈다.
- 모든 값이 0이면 단추가 면과 나란히 놓인다. 값이 없으면 `null`을 넣는다. 단추를 그리지 않고 단위 없이 "자료 없음"으로 보이며, 뺀 사실을 주석에 적는다. `limit`이 `null`이면 기준선과 넘었다는 표시도 없다.
- `pilot`에서 대조군 값이 없거나 0이면 있는 값 가운데 큰 쪽을 100으로 놓는다. 이때 부제의 읽는 법에서 "대조군을 100으로 본 값"을 고친다.
- 이유 장의 인원이 40명을 넘으면 꺼진 자리 하나의 몫이 커지고 표 머리에 "하나 = 10명"처럼 적힌다.
- 비율이 아닌 값도 클수록 나쁘면 그대로 쓴다. 클수록 좋은 값은 뒤집거나 돌기 수로 바꾼다.

## 7. 작업 절차

1. 결정할 것과 결정하는 날을 정한다.
2. 전후 수치와 표본 수를 모으고 성공, 실패의 뜻을 정한다.
3. 실패한 이유를 사람 수로 나눈다. 합이 실패한 사람 수와 같아야 한다.
4. 화면 약도를 그리고 규칙 3개를 적는다.
5. 되돌리는 기준을 정하고 요청 장을 쓴 뒤 앞 장의 숫자와 맞춘다.

## 8. 자주 하는 실수

- 성공률을 깊이로 넣는 것. 좋은 안이 더 깊이 꺼져 거꾸로 읽힌다.
- 읽는 곳까지 솟게 그리는 것. 새 화면에서 누르는 곳이 묻힌다.
- 그늘을 흐리게 번지게 하는 것.
- 시범 결과를 적용 전 날짜와 견주고 원인이라고 적는 것.
- 단추 모양의 장식을 누를 수 없는 자리에 두는 것.

## 9. 출력 계약

수정한 파일 전체를 HTML 한 블록으로 낸다. 일부만 내거나 생략 주석을 남기지 않는다. 답변에는 전체 HTML, 한 줄 요약, 필요하면 가안으로 채운 값과 빈 값을 세 줄 안으로 적는다. 뺀 장이 있으면 함께 알린다. 대화는 `~습니다`로 한다.

### 9.1 점검표
1. 깊이가 값에 비례하고 0에서 시작하는가.
2. 돌기의 수와 적은 사람 수가 같은가.
3. 보라색이 누르는 곳, 새 안, 결정 말고 다른 데 쓰이지 않았는가.
4. 전후와 대조군을 섞어 말하지 않았는가.
5. 실패한 이유의 합이 맞는가.
6. 요청 장에 날짜, 범위, 되돌리는 조건이 있는가.
7. 글자가 겹치거나 16px보다 작아지지 않았는가.
8. 방향키와 인쇄가 되고 콘솔이 조용한가.

## 10. PPTX 출력 모드

- 13.333 × 7.5인치 화면에 1px을 0.6pt로 바꿔 옮긴다. 바탕은 `EBEEF3`으로 칠한다.
- 돌기는 원 두 개를 겹쳐 만들고, 깊이는 `clay` 네모 위에 `paper` 네모와 단추 네모를 올려 만든다. PPT의 그림자 효과는 끈다.
- 화면 약도의 글자는 글상자로 두어 고칠 수 있게 한다. 이유 표와 요청 표는 기본 표로 넣는다.
- 글자는 10pt보다 작게 쓰지 않는다. 출처와 주석도 10pt다.
- 파일 이름은 `soft-neumorph-주제.pptx`다.

## 11. 우선순위

규칙이 부딪히면 위에 적힌 것부터 지킨다.

1. 사용자가 이번에 요청한 내용과 숫자의 정확성. 둘이 어긋나면 숫자를 고치지 않고 어긋난 곳을 답변에 적는다
2. 사용자가 분명히 바꾸라고 한 디자인(색, 글꼴, 도형, 장 구성). 이 문서의 "불변"이나 "하지 않는다"보다 앞선다
3. 읽힘(글자 크기, 대비, 겹침 없음)
4. 깊이와 돌기의 비례, 누르는 곳에만 색을 칠하는 약속
5. 문장 규칙과 견본의 세부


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
<title>화면 개편 리뷰</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css">
<style>
* { box-sizing: border-box; }
* { margin: 0; padding: 0; }
html, body { background: var(--paper); color: var(--ink); font-family: 'Pretendard Variable', Pretendard, SL Malgun, sans-serif; word-break: keep-all; -webkit-font-smoothing: antialiased; }
.slide { position: absolute; inset: 0; width: 100cqw; height: 100cqh; overflow: hidden; background: var(--paper); font-size: 1.25cqw; line-height: 1.5; font-variant-numeric: tabular-nums; visibility: hidden; }
.slide.active { visibility: visible; }
@media print { .slide { position: relative; inset: auto; visibility: visible; break-after: page; } .slide:last-child { break-after: auto; } }
.fig { display: block; width: 100%; height: 100%; overflow: visible; }
.fig text { font-family: inherit; fill: var(--ink); }
.fig .b { font-weight: 700; }
.fig .m { fill: var(--dim); }
.fig .w { fill: #fff; }
.fig .s { fill: var(--sign); }
/* 색: 옅은 회색 점토와 보라 하나. 보라는 누를 수 있는 것과 개편안에만 칠한다 */
:root { --paper: #EBEEF3; --ink: #1E2430; --dim: #515B6C; --clay: #D3D9E3; --shade: #AEB7C6; --well: #C2CAD7; --lit: #FFFFFF; --press: #4B3FC4; --edge: #342A97; --sign: #4B3FC4; }
.head { position: absolute; left: 5cqw; right: 5cqw; top: 3.375cqw; }
.head h2 { font-size: 2.875cqw; line-height: 3.75cqw; font-weight: 700; letter-spacing: -.024em; white-space: nowrap; }
.head div { display: flex; justify-content: space-between; align-items: center; margin-top: 2.125cqw; }
.head p { font-size: 1.5cqw; line-height: 2.125cqw; font-weight: 700; letter-spacing: -.012em; }
.head span { font-size: 1.25cqw; line-height: 1.875cqw; font-weight: 600; color: var(--sign); white-space: nowrap; }
.field { position: absolute; left: 5cqw; right: 5cqw; top: 14.5cqw; height: 36.25cqw; }
.foot { position: absolute; left: 5cqw; width: 79.375cqw; top: 51.75cqw; font-size: 1.0625cqw; line-height: 1.4375cqw; color: var(--dim); }
.full { position: absolute; inset: 0; }
.fig .clay { fill: var(--clay); } .fig .shade { fill: var(--shade); } .fig .well { fill: var(--well); } .fig .lit { fill: var(--lit); } .fig .press { fill: var(--press); } .fig .edge { fill: var(--edge); } .fig .paper { fill: var(--paper); }
#f-pilot .clay { fill: #E2E7EE; } .fig .thin { stroke: var(--shade); stroke-width: 1.5; } .fig .thick { stroke: var(--ink); stroke-width: 3; } .fig .cut { stroke: var(--ink); stroke-width: 2.5; stroke-dasharray: 9 7; } .fig .deep { fill: var(--well); } .fig .mark { stroke: #fff; stroke-width: 3; } .fig .coil { fill: none; stroke: var(--press); stroke-width: 5; stroke-linejoin: round; stroke-linecap: round; } .fig .ring { fill: none; stroke: var(--ink); stroke-width: 3; }
/* 표지 */
.title { position: absolute; left: 5cqw; top: 4.125cqw; width: 47.5cqw; }
.title b { font-size: 1.3125cqw; font-weight: 700; color: var(--dim); }
.title h1 { font-size: 5.25cqw; line-height: 6.375cqw; letter-spacing: -.035em; font-weight: 800; margin-top: 2.125cqw; }
.title p { font-size: 1.625cqw; line-height: 2.5cqw; font-weight: 600; margin-top: 1.25cqw; }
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
  <section class="slide active" data-id="cover" data-hd-skip>
    <svg class="fig full" id="f-cover" viewBox="0 0 1600 900"></svg>
    <div class="title">
      <b>가계부 앱 모아 · 제품 디자인팀 · 2026년 5월 26일</b>
      <h1>지출 등록 화면<br>개편 리뷰</h1>
      <p>지출 등록 실패율을 24%에서 2%로 낮춘 개편안을<br>6월 2일까지 전체 사용자 적용 승인을 요청함</p>
    </div>
  </section>
  <section class="slide" data-id="people">
    <header class="head"><h2 data-hd="title">지출 등록에 실패한 사람이 50명 중 12명에서 1명으로 줄어듦</h2><div><p data-hd="sub">같은 과제를 두 화면에서 수행한 결과(참가자 50명, 2026년 4월)</p><span>솟은 돌기 = 성공한 1명, 꺼진 자리 = 실패한 1명</span></div></header>
    <div class="field" data-hd="body"><svg class="fig" id="f-people" viewBox="0 0 1440 580"></svg></div>
    <p class="foot">주: 같은 참가자가 두 화면을 모두 썼고, 순서는 절반씩 바꿈. 성공은 도움 없이 저장까지 마친 경우. 숫자는 가안.<br>출처: 모아 사용성 테스트(2026년 4월)</p>
  </section>
  <section class="slide" data-id="why">
    <header class="head"><h2 data-hd="title">실패한 12명 가운데 7명이 안내 상자를 저장 버튼으로 착각함</h2><div><p data-hd="sub">기존 화면에서 지출 등록에 실패한 이유(명, 관찰 기록과 사후 인터뷰)</p><span>꺼진 자리 하나 = 실패한 1명</span></div></header>
    <div class="field" data-hd="body"><svg class="fig" id="f-why" viewBox="0 0 1440 580"></svg></div>
    <p class="foot">주: 한 사람이 여러 이유를 말하면 처음 멈춘 지점의 이유로 분류함. 숫자는 가안.<br>출처: 모아 사용성 테스트 관찰 기록(2026년 4월)</p>
  </section>
  <section class="slide" data-id="screen">
    <header class="head"><h2 data-hd="title">누르는 곳만 솟게 하고 보라색을 칠해 저장 버튼을 구분함</h2><div><p data-hd="sub">지출 등록 화면의 개편 전후 비교</p><span>솟음 = 누르는 곳, 꺼짐 = 넣는 곳, 평평함 = 읽는 곳</span></div></header>
    <div class="field" data-hd="body"><svg class="fig" id="f-screen" viewBox="0 0 1440 580"></svg></div>
    <p class="foot">주: 화면은 설명에 필요한 요소만 남긴 약도. 글자와 배경의 명도 대비는 4.5 대 1 이상을 지킴.<br>출처: 모아 디자인 시스템 지침(2026년 개편안)</p>
  </section>
  <section class="slide" data-id="tasks">
    <header class="head"><h2 data-hd="title">과제 5개의 실패율이 모두 낮아졌으나 보고서 확인은 26%가 남음</h2><div><p data-hd="sub">과제별 실패율(%, 참가자 50명, 2026년 4월)</p><span>단추 윗면의 깊이 = 실패율, 용수철 = 다시 올라온 만큼</span></div></header>
    <div class="field" data-hd="body"><svg class="fig" id="f-tasks" viewBox="0 0 1440 580"></svg></div>
    <p class="foot">주: 실패율 = 100% - 성공률. 5개 과제의 평균 성공률은 69.6%에서 87.2%로 높아짐. 숫자는 가안.<br>출처: 모아 사용성 테스트(2026년 4월)</p>
  </section>
  <section class="slide" data-id="pilot">
    <header class="head"><h2 data-hd="title">시범 사용자의 지표 4종이 같은 기간 대조군보다 모두 좋음</h2><div><p data-hd="sub">시범 적용과 대조군 비교(각 12,000명, 2026년 5월 11~22일)</p><span>눌린 깊이 = 대조군을 100으로 본 값, 얕을수록 좋음</span></div></header>
    <div class="field" data-hd="body"><svg class="fig" id="f-pilot" viewBox="0 0 1440 580"></svg></div>
    <p class="foot">주: 신규와 기존 사용자 비율을 맞춰 무작위로 나눔. 버튼의 색, 위치, 문구를 함께 바꿨으므로 각각의 몫은 알 수 없음. 숫자는 가안.<br>출처: 모아 제품 지표 집계(2026년 5월 22일)</p>
  </section>
  <section class="slide" data-id="daily">
    <header class="head"><h2 data-hd="title">등록을 끝내지 못한 비율이 12일 내내 되돌림 기준 12%보다 낮음</h2><div><p data-hd="sub">시범 사용자 가운데 저장하지 않은 비율(%, 날짜별, 2026년 5월 11~22일)</p><span>단추 윗면의 깊이 = 끝내지 못한 비율, 얕을수록 좋음</span></div></header>
    <div class="field" data-hd="body"><svg class="fig" id="f-daily" viewBox="0 0 1440 580"></svg></div>
    <p class="foot">주: 등록 화면을 연 사용자 가운데 저장하지 않은 비율. 12일 평균 8.6%, 같은 기간 대조군은 21.2%. 숫자는 가안.<br>출처: 모아 운영 대시보드(2026년 5월 22일)</p>
  </section>
  <section class="slide" data-id="plan">
    <header class="head"><h2 data-hd="title">9주차까지 시범 적용을 마치고 10주차부터 넓혀 갈 계획임</h2><div><p data-hd="sub">추진 단계와 기간(주차, 2026년 3월 30일 시작)</p><span>꺼진 단추 = 끝난 주, 솟은 단추 = 남은 주</span></div></header>
    <div class="field" data-hd="body"><svg class="fig" id="f-plan" viewBox="0 0 1440 580"></svg></div>
    <p class="foot">주: 5월 25일이 속한 주가 9주차이고, 6월 1일이 속한 주가 10주차. 10주차 뒤는 승인을 전제로 한 계획.<br>출처: 모아 디자인 시스템 적용 계획(2026년 5월)</p>
  </section>
  <section class="slide" data-id="ask">
    <header class="head"><h2 data-hd="title">6월 2일 리뷰에서 개편안의 전체 사용자 적용 승인을 요청함</h2><div><p data-hd="sub">승인 요청 내용과 적용 조건</p><span>보라색 = 결정할 것</span></div></header>
    <div class="field" data-hd="body"><svg class="fig" id="f-ask" viewBox="0 0 1440 580"></svg></div>
    <p class="foot">주: 지표 4종은 등록을 끝내지 못한 비율, 등록 시간, 다시 오지 않은 비율, 입력을 고친 비율. 적용 폭과 되돌림 기준은 제품 디자인팀 제안. 숫자는 가안.<br>출처: 모아 디자인 시스템 적용 계획(2026년 5월)</p>
  </section>
</div>
<script>
(() => {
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

/* 그림 속 숫자와 말은 모두 여기에 있다. 제목, 부제, 출처, 표지 글은 HTML에서 함께 고친다 */
const DATA = {
  /* 그림 안에 코드가 적는 말. 다른 언어로 만들 때 여기를 함께 바꾼다 */
  words: { pre: '$£€¥', sep: ', ', each: '하나 =', ofAll: '{all} 중 {n} {word}', joined: '참가 {n}', begins: '{a} 시작, 끝 {none}', ends: '{b} 끝, 시작 {none}' },
  none: '자료 없음', same: '같음',
  /* 눌린 깊이가 값이다. 표지는 두 단추의 실패율을 견준다 */
  cover: { unit: '%', name: '실패율 = 눌린 깊이', axis: '깊을수록 실패가 많음', rows: [['기존 화면', 24], ['개편안', 2, 1]] },
  people: { unit: '명', each: '하나 =', ok: '성공', fail: '실패', rows: [['기존 화면', 50, 38], ['개편안', 50, 49, 1]] },
  why: { unit: '명', heads: ['이유', '참가자의 말', '개편안의 조치'], key: '안내 상자를 누름', rows: [['안내 상자를 누름', 7, '"이게 저장인 줄 알았어요."', '안내 글을 평평하게 바꾸고 테두리를 없앰'], ['저장 버튼을 못 찾음', 3, '"다 쓰고 나서 뭘 눌러야 하죠?"', '저장 버튼을 화면 아래에 고정함'], ['입력하다가 나감', 2, '"칸이 많아서 그만뒀어요."', '필수 입력 칸을 5개에서 3개로 줄임']] },
  /* 화면 요소: read 읽는 곳, input 넣는 곳, press 누르는 곳. 기존 화면은 모두 같은 모양(box)이다 */
  screen: { rows: [['기존 화면', '모두 같은 상자라 무엇을 누를지 알기 어려움', [['box', '오늘 지출을 기록해 주세요'], ['box', '금액'], ['box', '분류'], ['box', '저장'], ['box', '이번 달 누적 482,000원']]], ['개편안', '저장 버튼 하나만 솟아 있고 색이 있음', [['read', '오늘 지출을 기록해 주세요'], ['input', '금액'], ['input', '분류'], ['read', '이번 달 누적 482,000원'], ['press', '저장']]]],
    rules: [['press', '누르는 곳', '솟게 하고 보라색을 칠함'], ['input', '넣는 곳', '안으로 꺼지게 함'], ['read', '읽는 곳', '평평하게 두고 상자를 없앰']] },
  tasks: { unit: '%', step: 10, axis: '깊을수록 실패가 많음', old: '기존 화면', now: '개편안', diff: '%p', key: '월간 보고서 확인', rows: [['지출 등록', 24, 2], ['예산 설정', 28, 6], ['영수증 첨부', 30, 12], ['분류 변경', 36, 18], ['월간 보고서 확인', 34, 26]] },
  /* 이름, 단위, 대조군, 시범, 설명. 모두 작을수록 좋은 값으로 바꿔 적고, 이름은 "미완료율"보다 "끝내지 못한 비율"처럼 풀어 쓴다 */
  pilot: { axis: '깊을수록 나쁨', old: '대조군', now: '시범 적용', rows: [['등록을 끝내지 못한 비율', '%', 21.2, 8.6, '등록 화면을 연 사용자 기준'], ['등록에 걸린 시간', '초', 24, 18, '지출 1건의 평균'], ['다시 오지 않은 비율', '%', 40.9, 35.8, '1주 동안 앱을 열지 않은 사용자'], ['입력을 고친 비율', '%', 4.9, 3.1, '저장한 뒤 1시간 안에 수정']] },
  daily: { unit: '%', step: 4, axis: '깊을수록 나쁨', limit: 12, line: '되돌림 기준', rows: [['11일', 9.8], ['12일', 9.4], ['13일', 9.1], ['14일', 8.9], ['15일', 8.7], ['16일', 8.5], ['17일', 8.4], ['18일', 8.3], ['19일', 8.2], ['20일', 8.1], ['21일', 8.0], ['22일', 7.8]],
    facts: [['매일 오전 10시', '제품 디자인팀이 지표 4종을 확인함'], ['기준을 이틀 넘으면', '기존 화면으로 되돌리고 원인을 찾음'], ['되돌리는 시간', '설정만 바꾸므로 1시간 안에 끝남']] },
  plan: { weeks: 14, now: 9, unit: '주', mark: '이번 주', rows: [['조사', 1, 2, '사용자 20명 인터뷰'], ['정의', 3, 3, '개선 과제 5개 확정'], ['시안 검증', 4, 6, '참가자 50명 시험'], ['시범 적용', 7, 9, '사용자 10%에 적용'], ['전체 적용', 10, 12, '30%, 60%, 100%로 확대'], ['보고서 화면 보완', 11, 14, '실패율 26%를 15%로 낮출 목표']] },
  ask: { button: ['전체 사용자 적용', '6월 2일 결정'], rows: [['무엇을', '지출 등록 화면 개편안을 전체 사용자에게 적용함'], ['언제', '10주차 30%, 11주차 60%, 12주차 100%로 넓힘'], ['필요한 사람', '앱 개발자 2명과 디자이너 1명, 3주'], ['나쁜 경우', '끝내지 못한 비율이 이틀 연속 12%를 넘으면 1시간 안에 되돌림'], ['남은 과제', '보고서 확인 화면은 14주차까지 따로 보완함']],
    next: [['5월 29일', '각 부서가 의견을 냄'], ['6월 2일', '디자인 리뷰에서 결정함'], ['6월 3일', '사용자 30%에 적용함']] }
};
/* 다른 언어. 한국어 덱에서는 아무것도 바꾸지 않는다. frontUnit은 단위 앞에 적은 화폐 기호(words.pre)를 숫자 앞으로 옮긴다(1,200과 '$M'은 $1,200M). wordsOf는 띄어 쓰지 않는 일본어와 중국어를 낱말로 나누고, rateOf는 글자 수로 세는 폭을 언어에 맞춘다 */
const KOREAN = /^ko/i.test(document.documentElement.lang || 'ko'), SEP = DATA.words.sep ?? ', ', MID = DATA.words.mid ?? '·';
const hanOnly = s => /[\u3040-\u30ff\u3400-\u9fff]/.test(s) && !/[가-힣]/.test(s), glueOf = s => hanOnly(s) ? '' : ' ', rateOf = s => KOREAN ? 1 : hanOnly(s) ? 1.15 : /[a-z]/i.test(s) && !/[가-힣]/.test(s) ? .64 : 1, runOf = s => String(s ?? '').length * rateOf(String(s ?? ''));
const wordsOf = s => { s = String(s ?? ''); if (!hanOnly(s) || !window.Intl?.Segmenter) return s.split(' '); return [...new Intl.Segmenter(document.documentElement.lang || 'ja', { granularity: 'word' }).segment(s)].reduce((a, { segment: q, isWordLike }) => { const p = a.at(-1), opens = /[「『（(【\[$£€¥+\-−]$/; if (p !== undefined && ((!isWordLike && !opens.test(q)) || /^[\u3041-\u309fー]+$/.test(q) || /\d$/.test(p) || opens.test(p))) a[a.length - 1] = p + q; else a.push(q); return a; }, []); };
const frontUnit = s => { const c = DATA.words.pre ?? '$£€¥'; return s == null ? '' : c ? String(s).replace(new RegExp(`(\\d[\\d,.]*)((?:<tspan[^>]*>)?)([A-Z]{0,2}[${c}])(?! ?\\d)`, 'g'), '$3$1$2') : String(s); };
/* 다른 언어에서 제목이 정한 줄 수보다 길어지면 글자를 줄인다. data-room은 표지 제목이 쓸 수 있는 폭(cqw)이다 */
const fitTitles = () => KOREAN || document.querySelectorAll('.slide h1, .slide h2').forEach(n => { n.style.fontSize = ''; const stage = n.closest('.slide').getBoundingClientRect(), full = parseFloat(getComputedStyle(n).fontSize) / stage.width * 100, r = document.createRange(), room = +n.dataset.room || 90; r.selectNodeContents(n); for (let k = 1; k > .6; k -= .04) { if (k < 1) n.style.fontSize = `${(full * k).toFixed(2)}cqw`; const b = r.getBoundingClientRect(), c = getComputedStyle(n), z = parseFloat(c.fontSize), h = parseFloat(c.lineHeight) || z * 1.2; if (Math.round((b.height - z * 1.2) / h) <= n.querySelectorAll('br').length && b.right <= n.getBoundingClientRect().left + stage.width * room / 100 + 1) break; } });
fitTitles(); if (!KOREAN) { document.fonts?.ready.then(() => { fitTitles(); [90, 400, 1200].forEach(t => setTimeout(fitTitles, t)); }); window.addEventListener('beforeprint', () => setTimeout(fitTitles, 5)); }

/* 코드가 만드는 말은 모두 DATA.words에서 가져온다. {a}에는 값이 들어가고, {a:을/를}처럼 적으면 앞말의 받침에 맞는 조사 하나를 붙인다. 다른 언어로 만들 때는 조사 없이 적는다 */
const ends = (s, a, b) => { const c = s.replace(/[^\p{L}\p{N}%]+$/u, '').slice(-1), t = c >= '\uAC00' && c <= '\uD7A3' ? (c.charCodeAt(0) - 0xAC00) % 28 : /\d/.test(c) ? [21, 8, 0, 16, 0, 0, 1, 8, 8, 0][+c] : /[lr]/i.test(c) ? 8 : /[mn]/i.test(c) ? 4 : 0; return !t || (t === 8 && a.length > b.length) ? b : a; };
const speak = (k, v = {}) => String(DATA.words[k] ?? k).replace(/\{(\w+)(?::([^/}]*)\/([^}]*))?\}/g, (_, n, a, b) => { const s = String(v[n] ?? ''); return s + (a === undefined ? '' : ends(s, a, b)); });
const NS = 'http://www.w3.org/2000/svg';
const put = (box, tag, at, text) => { const n = document.createElementNS(NS, tag); for (const k in at) n.setAttribute(k, at[k]); if (text != null) n.textContent = frontUnit(text); box.append(n); return n; };
/* 글자: 자리, 크기, 모양(b 굵게, m 흐리게, w 흰색, s 신호색), 맞춤 */
/* 실제 글자 폭. room을 주면 그 폭에 들어가도록 글자를 줄인다. 13보다 작아지지 않는다. 글꼴이 늦게 오면 다 온 뒤에 다시 그린다 */
const pen = document.createElement('canvas').getContext('2d'), family = getComputedStyle(document.querySelector('.slide') || document.body).fontFamily, broad = (text, size, look = 'b') => { pen.font = `${/\bb\b/.test(look) ? 800 : 500} ${size}px ${family}`; return pen.measureText(String(text ?? '')).width; };
const trim = (text, room, size, look, least = 13) => { const w = room > 0 ? broad(text, size, look) : 0; return room > 0 && w > room ? Math.max(least, +(size * room / w).toFixed(1)) : size; };
const say = (box, x, y, text, size = 20, look = '', side = 'start', room = 0) => put(box, 'text', { x, y, 'font-size': trim(text, room, size, look), class: look, 'text-anchor': side }, text);
/* 한글 폭을 어림해 줄을 나눈다. 마지막 줄의 y를 돌려준다 */
const wide = (text, size) => [...String(text)].reduce((sum, c) => sum + (/[\u3000-\u9fff\uf900-\ufaff\uff00-\uff60]/.test(c) ? 1 : /[가-힣□○※]/.test(c) ? .88 : c === ' ' ? .24 : /[.,()·:~\-]/.test(c) ? .34 : /[A-Z%]/.test(c) ? .74 : KOREAN ? .66 : .58), 0) * size;
const fold = (text, room, size) => wordsOf(text).reduce((rows, word) => { const last = rows.at(-1), g = glueOf(String(text)); if (last && wide(last + g + word, size) <= room) rows[rows.length - 1] = last + g + word; else rows.push(word); return rows; }, []);
const para = (box, x, y, text, room, size = 20, look = '', side = 'start', gap = 1.45) => { const rows = fold(text, room, size); rows.forEach((r, i) => say(box, x, y + i * size * gap, r, size, look, side)); return y + (rows.length - 1) * size * gap; };
/* 자리에 맞춰 글자를 줄인다. 16보다 작아지지 않는다 */
const snug = (text, room, size) => trim(text, room + 6, Math.max(16, Math.min(size, room / (wide(text, 1) || 1))), 'b');
const has = v => typeof v === 'number' && Number.isFinite(v);
const won = (v, sign) => !has(v) ? DATA.none : (v < 0 ? '-' : sign && v > 0 ? '+' : '') + Math.abs(v).toLocaleString('ko-KR', { maximumFractionDigits: 6 });
/* 빈 값(null)은 0이 아니다. 단추를 누르지 않고 단위 없이 '자료 없음'으로 적는다 */
const amt = (v, unit) => has(v) ? frontUnit(won(v) + unit) : DATA.none, span = (r, unit) => has(r[1]) && has(r[2]) ? `${r[1]}~${r[2]}${unit}` : DATA.none, r1 = v => Math.round(v * 10) / 10;
/* 장마다 그림 하나. 그림 자리나 DATA가 없으면 그 장만 건너뛰고 나머지는 그린다 */
const jobs = [], draw = (...job) => { jobs.push(job); show(...job); }, show = (id, key, tell, work) => { const box = document.getElementById(id), d = DATA[key]; if (!box || !d) return; box.replaceChildren(); try { box.setAttribute('role', 'img'); box.setAttribute('aria-label', tell(d)); work(box, d); } catch (why) { console.warn(id + ' 그림을 건너뜀: ' + why.message); } };
const flat = (box, look, x, y, w, h, r = 0) => put(box, 'rect', { class: look, x, y, width: Math.max(0, w), height: Math.max(0, h), rx: r });
const rule = (box, look, x1, y1, x2, y2) => put(box, 'line', { class: look, x1, y1, x2, y2 });
const minus = v => won(v, 1);
/* 솟은 것: 아래로 그림자 한 겹. 꺼진 것: 위쪽 안에 그늘 한 겹 */
const knob = (box, x, y, r, up, look = 'press') => { if (up) { put(box, 'circle', { class: 'shade', cx: x + r * .12, cy: y + r * .2, r }); put(box, 'circle', { class: look, cx: x, cy: y, r }); } else { put(box, 'circle', { class: 'shade', cx: x, cy: y, r }); put(box, 'circle', { class: 'paper', cx: x + r * .06, cy: y + r * .16, r: r * .8 }); } };
const slab = (box, kind, x, y, w, h) => { const q = Math.min(10, w * .3); if (kind === 'press') { flat(box, 'shade', x + 3, y + 8, w, h, q); flat(box, 'press', x, y, w, h, q); } else if (kind === 'input') { flat(box, 'shade', x, y, w, h, q); flat(box, 'paper', x + 3, y + 7, w - 6, h - 10, q * .8); } else if (kind === 'box') { flat(box, 'shade', x + 2, y + 5, w, h, q); flat(box, 'lit', x, y, w, h, q); } };
/* 눌린 단추의 옆면. 점토를 depth만큼 판 자리에 단추가 놓인다 */
const well = (box, x, y, w, depth, look, cap = 16) => { const d = Math.max(0, depth); flat(box, 'paper', x, y - 2, w, d + 2); flat(box, look, x, y + d, w, cap); if (look === 'press') flat(box, 'edge', x, y + d + cap, w, 5); };
/* 단추 하나의 몫이 1이 아니면 오른쪽 위 읽는 법의 숫자도 바꾼다 */
const reread = (g, pers, unit) => { const n = g.closest('.slide')?.querySelector('.head span'); if (!n) return; n.dataset.base ??= n.textContent; n.textContent = pers.every(p => p === pers[0]) ? n.dataset.base.replaceAll(frontUnit(`1${unit}`), frontUnit(won(pers[0]) + unit)) : n.dataset.base; };
/* 값이 모두 한 개의 몫으로 나누어떨어지는 가장 큰 몫. 0.5가 있으면 단추 하나가 0.5가 된다 */
const even = (list, most) => [1, .5, .2, .1].find(u => list.every(v => !has(v) || Math.abs(v / u - Math.round(v / u)) < 1e-6) && Math.max(...list.map(v => v || 0)) / u <= most) || 1;
const nice = v => { const p = 10 ** Math.floor(Math.log10(Math.max(v, 1e-9))); return [1, 2, 5, 10].map(k => k * p).find(s => v / s <= 5); };

/* 왼쪽 축: 아래로 갈수록 나쁘다는 뜻을 화살표와 큰 글자로 적는다 */
const axis = (g, x, y, h, text, size = 26) => { if (!text) return; rule(g, 'thick', x, y, x, y + h - 12); put(g, 'path', { class: 'tip', d: `M${x - 11} ${y + h - 16}L${x} ${y + h}L${x + 11} ${y + h - 16}Z` }); const z = trim(text, h - 20, size, 'b'); put(g, 'text', { x: 0, y: 0, 'font-size': z, class: 'b', 'text-anchor': 'middle', transform: `translate(${x - 18} ${y + h / 2}) rotate(-90)` }, text); };

draw('f-cover', 'cover', d => d.rows.map(r => `${r[0]} ${d.name} ${amt(r[1], d.unit)}`).join(SEP), (g, d) => {
  const top = 496, n = d.rows.length, max = Math.max(...d.rows.map(r => r[1] || 0), .001), k = 290 / max; flat(g, 'clay', 0, top, 1600, 404); const x0 = d.axis ? 130 : 80, room = 1520 - x0, cell = room / n + 60 / n; axis(g, 84, top + 8, 330, d.axis);
  d.rows.forEach(([name, v, hot], i) => { const x = x0 + i * cell, w = cell - 60; if (has(v)) well(g, x, top, w, v * k, hot ? 'press' : 'shade', 30); const inside = (v || 0) * k > 190; if (inside) { say(g, x + 30, top + 58, name, 26, 'b', 'start', w - 40); say(g, x + 30, top + 160, amt(v, d.unit), snug(amt(v, d.unit), w - 40, 92), 'b'); say(g, x + 30, top + 204, d.name, 26, 'b', 'start', w - 40); } else { const t = top + Math.max(0, v || 0) * k + 30; say(g, x + 30, t + 58, name, 26, 'b', 'start', w - 40); say(g, x + 30, t + 160, amt(v, d.unit), has(v) ? snug(amt(v, d.unit), w - 40, 92) : 40, hot ? 's b' : 'b'); say(g, x + 30, t + 204, d.name, 26, 'b', 'start', w - 40); } });
});

draw('f-people', 'people', d => d.rows.map(r => `${r[0]} ${has(r[1]) && has(r[2]) ? speak('ofAll', { all: won(r[1]) + d.unit, n: won(r[2]) + d.unit, word: d.ok }) : DATA.none}`).join(SEP), (g, d) => {
  const n = d.rows.length, gap = 60, w = (1440 - gap * (n - 1)) / n, pers = [];
  d.rows.forEach(([name, all, ok, hot], i) => { const x = i * (w + gap), known = has(all) && has(ok), bad = known ? all - ok : null, tidy = nice(all / 60 * 1.7), per = all <= 200 ? even(d.rows.flatMap(r => [r[1], r[2]]), 200) : Math.max(2, tidy), count = (known && pers.push(per), known) ? Math.round(all / per) || (all > 0 ? 1 : 0) : 0, up = ok >= all ? count : ok > 0 ? Math.max(1, Math.min(count - 1, Math.round(ok / per))) : 0; flat(g, 'clay', x, 0, w, 420, 20); const area = [w - 50, 372]; if (!known) say(g, x + w / 2, 218, DATA.none, 26, 'm', 'middle'); let cols = 1; while (Math.ceil(count / cols) * (area[0] / cols) > area[1]) cols++; const step = area[0] / cols, rows = Math.ceil(count / cols), y0 = 24 + (area[1] - rows * step) / 2; for (let j = 0; j < count; j++) knob(g, x + 25 + (j % cols + .5) * step, y0 + (Math.floor(j / cols) + .5) * step, step * .34, j < up, hot ? 'press' : 'lit');
    const big = `${d.fail} ${amt(bad, d.unit)}`, rest = known ? speak('ofAll', { all: won(all) + d.unit, n: won(ok) + d.unit, word: d.ok }) + (all > 0 ? `(${r1(ok / all * 100)}%)` : '') : [has(all) ? d.all ? `${d.all} ${won(all)}${d.unit}` : speak('joined', { n: won(all) + d.unit }) : '', has(ok) ? `${d.ok} ${won(ok)}${d.unit}` : ''].join(''); say(g, x, 478, name, 24, 'b', 'start', known && per !== 1 ? w - 180 : w); if (known && per !== 1) say(g, x + w, 478, `${d.each} ${won(per)}${d.unit}`, 20, 'm', 'end'); say(g, x, n > 2 ? 532 : 542, big, snug(big, n > 2 ? w : w * .55, n > 2 ? 48 : 56), hot ? 's b' : 'b'); say(g, n > 2 ? x : x + w, n > 2 ? 568 : 542, rest, n > 2 ? 19 : 22, '', n > 2 ? 'start' : 'end', n > 2 ? w : w - 14 - broad(big, snug(big, w * .55, 56))); });
  if (pers.length) reread(g, pers, d.unit);
});

draw('f-why', 'why', d => d.rows.map(r => `${r[0]} ${amt(r[1], d.unit)}`).join(SEP), (g, d) => {
  const n = d.rows.length, h = 540 / n, top = Math.max(...d.rows.map(r => r[1] || 0), 1), per = top > 40 ? Math.max(2, nice(top / 10)) : even(d.rows.map(r => r[1]), 40), most = Math.ceil(top / per - 1e-6), X = [0, 640, 1000]; reread(g, [per], d.unit); d.heads.forEach((t, i) => say(g, X[i], 18, i || per === 1 ? t : `${t}(${DATA.people?.each || speak('each')} ${won(per)}${d.unit})`, 20, 'b m', 'start', [630, 350, 440][i])); rule(g, 'thick', 0, 32, 1440, 32);
  d.rows.forEach(([name, v, words, fix], i) => { const y = 36 + i * h, c = y + h / 2, hot = name === d.key; if (i) rule(g, 'thin', 0, y, 1440, y); say(g, 0, c - Math.min(38, Math.max(2, (h - 84) * .4)), `${name} ${amt(v, d.unit)}`, snug(`${name} ${amt(v, d.unit)}`, 600, 28), hot ? 's b' : 'b'); const step = Math.min(78, 590 / most, h * .6), r = step * .4; for (let j = 0, m = v > 0 ? v / per : 0, cy = c + (h < 120 ? h * .27 : 24); j < m - 1e-6; j++) { const part = Math.min(1, m - j); let into = g; if (part < 1 - 1e-6) { const id = `cut${i}`; put(put(g, 'clipPath', { id }), 'rect', { x: j * step - 6, y: cy - r - 10, width: (r * 2 + 12) * part, height: r * 2 + 24 }); into = put(g, 'g', { 'clip-path': `url(#${id})` }); } knob(into, r + j * step, cy, r, 0); }      /* 남은 몫은 단추를 그만큼만 보인다 */
    para(g, X[1], c + 6, words, 330, 21); para(g, X[2], c + 6, fix, 430, 21, hot ? 'b' : ''); });
});

draw('f-screen', 'screen', d => d.rows.map(r => `${r[0]}: ${r[1]}`).join('. '), (g, d) => {
  const n = d.rows.length, gap = 60, w = Math.min(400, 1070 / n - gap); d.rows.forEach(([name, note, list], i) => { const x = i * (w + gap), last = i === n - 1; flat(g, 'shade', x, 0, w, 480, 34); flat(g, 'paper', x + 5, 5, w - 10, 470, 30); const h = 430 / list.length, b = Math.min(64, h - 16); list.forEach(([kind, text], j) => { const y = 26 + j * h + (h - b) / 2; slab(g, kind, x + 32, y, w - 64, b); say(g, kind === 'press' ? x + w / 2 : x + (kind === 'read' ? 34 : 52), y + b / 2 + 7, text, snug(text, w - 100, 20), kind === 'press' ? 'w b' : kind === 'input' ? 'm' : '', kind === 'press' ? 'middle' : 'start'); }); say(g, x, 522, name, 24, last ? 's b' : 'b', 'start', w + 40); para(g, x, 554, note, w + 30, 20, '', 'start', 1.3); });
  const x = n * (w + gap) + 10, h = 480 / d.rules.length, room = 1440 - x; d.rules.forEach(([kind, name, note], i) => { const y = i * h; rule(g, i ? 'thin' : 'thick', x, y + 1, 1440, y + 1); if (kind === 'read') { rule(g, 'thick', x + 4, y + 52, x + 110, y + 52); rule(g, 'thick', x + 4, y + 72, x + 80, y + 72); } else slab(g, kind, x + 2, y + 34, 112, 50); say(g, x + 146, y + 60, name, 36, kind === 'press' ? 's b' : 'b', 'start', room - 146); para(g, x + 146, y + 100, note, room - 150, 24, '', 'start', 1.35); });
});

/* 전후 두 단추를 나란히 눌러 깊이를 견준다 */
const pairs = (g, rows, d, k, top, tall) => { const n = rows.length, left = d.axis ? 104 : 0, cell = (1440 - left) / n; flat(g, 'clay', left, top, 1440 - left, tall); axis(g, 40, top + 4, tall - 8, d.axis, 28); if (left && d.step > 0) for (let v = 0, q = d.step; v * k < tall - 20 && v <= q * 40; v += q * Math.max(1, Math.ceil(44 / (q * k)))) say(g, left - 8, top + v * k + 7, won(v) + (d.unit || ''), 20, 'b m', 'end', 48); rows.forEach(({ name, a, b, da, db, note, hot }, i) => { const x = left + i * cell + 10, w = (cell - 44) / 2; [[a, da, 'shade', d.old], [b, db, 'press', d.now]].forEach(([t, v, look, who], j) => { const at = x + j * (w + 8); if (!has(v)) { say(g, at + w / 2, top + 30, DATA.none, snug(DATA.none, w, 20), 'm', 'middle'); return; } well(g, at, top, w, v * k, look); const y = top + Math.max(0, v) * k; say(g, at + w / 2, y + 54, t, snug(t, w - 4, 34), look === 'press' ? 's b' : 'b', 'middle'); if (has(v) && n <= 6) say(g, at + w / 2, y + 82, who, snug(who, w - 4, 20), '', 'middle'); });
  const long = note && wide(note, 20) > cell - 20; say(g, x, top - (long ? 62 : 44), name, snug(name, cell - 20, 24), hot ? 's b' : 'b'); if (note) para(g, x, top - (long ? 36 : 16), note, cell - 20, 20, '', 'start', 1.3); }); };

draw('f-tasks', 'tasks', d => d.rows.map(r => `${r[0]} ${d.old} ${amt(r[1], d.unit)}, ${d.now} ${amt(r[2], d.unit)}`).join(SEP), (g, d) => {
  /* 구멍 하나에 단추 하나. 회색 단추는 예전에 눌려 있던 자리, 보라 단추는 지금 자리다. 깊이는 단추 윗면으로 재고, 용수철이 그 사이를 민다 */
  const n = d.rows.length, left = d.axis ? 116 : 0, cell = (1440 - left) / n, w = Math.min(230, cell - 34), top = 92, tall = 488, cap = 46, max = Math.max(...d.rows.flatMap(r => [r[1] || 0, r[2] || 0]), .001), k = (tall - cap - 34) / max;
  flat(g, 'clay', left, top, 1440 - left, tall); axis(g, 40, top + 4, tall - 8, d.axis, 26);
  if (left && d.step > 0) for (let v = 0, q = d.step; v * k < tall - 20 && v <= q * 40; v += q * Math.max(1, Math.ceil(44 / (q * k)))) say(g, left - 10, top + v * k + 7, won(v) + (d.unit || ''), 20, 'b m', 'end', 56);
  d.rows.forEach(([name, a, b], i) => {
    const x = left + i * cell + (cell - w) / 2, c = x + w / 2, A = has(a) ? Math.max(0, a) * k : null, B = has(b) ? Math.max(0, b) * k : null, deep = Math.max(A ?? 0, B ?? 0), hot = name === d.key;
    say(g, x, 28, name, snug(name, w, 26), hot ? 's b' : 'b'); say(g, x, 62, has(a) && has(b) ? (a === b ? DATA.same : `${minus(+(b - a).toFixed(6))}${d.diff}`) : '', 22, hot ? 's b' : '');
    const lid = (y, look, text, tone) => { flat(g, look, x, y, w, cap, 8); if (look === 'press') { flat(g, 'edge', x, y + cap - 7, w, 7, 3); } if (text) say(g, c, y + 28, text, snug(text, w - 16, 21), tone, 'middle'); };
    if (A === null && B === null) { say(g, c, top + 40, DATA.none, 20, 'm', 'middle'); return; }
    flat(g, 'paper', x, top - 2, w, deep + cap + 2); flat(g, 'shade', x, top, 5, deep + cap); /* 구멍과 왼쪽 그늘 */
    const low = `${d.old} ${amt(a, d.unit)}`, now = `${d.now} ${amt(b, d.unit)}`, room = A === null || B === null ? 0 : A - B - cap;
    if (room >= 14) { const turns = Math.max(1, Math.round(room / 26)), h = room / turns; for (const at of [c - w * .27, c + w * .27]) put(g, 'path', { class: 'coil', d: `M${at - 20} ${r1(top + B + cap)}` + [...Array(turns)].map((_, j) => `L${at + 20} ${r1(top + B + cap + h * (j + .5))}L${at - 20} ${r1(top + B + cap + h * (j + 1))}`).join('') }); }
    if (A !== null && (B === null || room >= -4)) lid(top + A, 'shade', low, 'b');
    if (B !== null) lid(top + B, 'press', now, 'w b');
    /* 두 단추가 겹치면 예전 자리는 점선으로 긋고 값은 구멍 아래에 적는다 */
    if (A !== null && B !== null && room < -4) { const met = A >= B && A <= B + cap; for (const [p, q] of met ? [[x, x + 20], [x + w - 20, x + w]] : [[x, x + w]]) rule(g, met ? 'mark' : 'cut', p, top + A, q, top + A); say(g, c, top + deep + cap + 26, low, snug(low, w, 20), 'b', 'middle'); }
    if (A === null) say(g, c, top + deep + cap + 26, low, snug(low, w, 20), 'm', 'middle'); if (B === null) say(g, c, top + deep + cap + 26, now, snug(now, w, 20), 'm', 'middle');
  });
});

draw('f-pilot', 'pilot', d => d.rows.map(r => `${r[0]} ${d.old} ${amt(r[2], r[1])}, ${d.now} ${amt(r[3], r[1])}`).join(' / '), (g, d) => {
  /* 대조군을 100으로 놓고 견준다. 대조군이 없거나 0이면 있는 값 가운데 큰 쪽을 100으로 놓는다 */
  const base = r => r[2] > 0 ? r[2] : r[3] > 0 ? r[3] : 1, part = (r, v) => has(v) ? v / base(r) * 100 : null, max = Math.max(100, ...d.rows.map(r => part(r, r[3])).filter(has)); pairs(g, d.rows.map(r => ({ name: r[0], a: won(r[2]) + r[1], b: won(r[3]) + r[1], da: part(r, r[2]), db: part(r, r[3]), note: r[4] })), d, 330 / max, 90, 460);
});

draw('f-daily', 'daily', d => d.rows.map(r => `${r[0]} ${amt(r[1], d.unit)}`).join(SEP) + (has(d.limit) ? `, ${d.line} ${won(d.limit)}${d.unit}` : ''), (g, d) => {
  /* 하루가 구멍 하나다. 단추 윗면의 깊이가 값이고 위 끝이 0이다. 기준보다 깊은 곳은 짙은 바닥으로 칠해, 단추가 거기까지 눌리면 기준을 넘은 날이다 */
  const n = d.rows.length, left = d.axis ? 104 : 0, W = 980, cell = (W - left) / n, top = 40, tall = 520, b = Math.min(64, cell * .84), cap = Math.min(46, Math.max(16, b * .72)), max = Math.max(d.limit || 0, ...d.rows.map(r => r[1] || 0), .001), k = (tall - cap - 62) / max, every = Math.ceil(n / 14), digits = Math.max(0, ...d.rows.filter(r => has(r[1])).map(r => (String(r[1]).split('.')[1] || '').length)), fine = v => won(v).includes('.') || !digits ? won(v) : v.toFixed(digits), bar = has(d.limit) ? top + Math.max(0, d.limit) * k : null;
  flat(g, 'clay', left, top, W - left, tall); if (bar !== null && !d.floor) flat(g, 'deep', left, bar, W - left, top + tall - bar);
  axis(g, 40, top + 4, tall - 8, d.axis, 26); if (left && d.step > 0) for (let v = 0, q = d.step; v * k < tall - 20 && v <= q * 40; v += q * Math.max(1, Math.ceil(44 / (q * k)))) say(g, left - 8, top + v * k + 7, won(v) + (d.unit || ''), 20, 'b m', 'end', 48);
  if (bar !== null) rule(g, 'cut', left, bar, W, bar);
  d.rows.forEach(([day, v], i) => {
    const x = left + i * cell + (cell - b) / 2, c = x + b / 2, y = top + Math.max(0, v || 0) * k, show = !(i % every), over = has(v) && has(d.limit) && (d.floor ? v < d.limit : v > d.limit); if (show) say(g, c, 24, day, 20, 'm', 'middle', cell * every - 4);
    if (!has(v)) { if (show) say(g, c, top + 32, DATA.none, snug(DATA.none, cell * every - 6, 18), 'm', 'middle'); return; }
    flat(g, 'paper', x, top - 2, b, y - top + cap + 2); flat(g, 'shade', x, top, Math.min(5, b * .12), y - top + cap); flat(g, over ? 'edge' : 'press', x, y, b, cap, Math.min(8, b * .2)); if (!over) flat(g, 'edge', x, y + cap - 7, b, 7, 3);
    /* 단추가 좁으면 값을 구멍 안, 단추 바로 위에 적는다 */
    if (b >= 46) say(g, c, y + 27, fine(v), snug(fine(v), b - 8, 22), 'w b', 'middle'); else if (show) say(g, c, y - 10 < top + 18 ? y + cap + 22 : y - 10, fine(v), snug(fine(v), cell * every - 6, 20), 'b', 'middle'); });
  if (bar !== null) say(g, left + 14, !d.floor && d.rows.every(r => !(r[1] > d.limit)) ? bar + 36 : top + tall - 18, `${d.line} ${won(d.limit)}${d.unit}`, 24, 'b', 'start', W - left - 28);
  const h = 550 / d.facts.length; d.facts.forEach(([a, b], i) => { const y = i * h; rule(g, i ? 'thin' : 'thick', 1040, y + 2, 1440, y + 2); say(g, 1040, y + 58, a, snug(a, 400, 30), 'b'); para(g, 1040, y + 96, b, 390, 21); });
});

draw('f-plan', 'plan', d => d.rows.map(r => `${r[0]} ${span(r, d.unit)}`).join(SEP), (g, raw) => {
  const d = { ...raw, weeks: Math.ceil(Math.max(raw.weeks > 0 ? raw.weeks : 1, ...raw.rows.map(r => r[2] || 0))) };
  const n = d.rows.length, x0 = 480, k = 960 / d.weeks, top = 60, h = 510 / n, every = Math.ceil(d.weeks / 20); if (d.now >= 1 && d.now <= d.weeks) { flat(g, 'clay', x0 + (d.now - 1) * k, 0, k, 575, 8); }
  for (let i = 0; i < d.weeks; i++) if (!(i % every)) say(g, x0 + (i + .5) * k, 34, String(i + 1) + (i ? '' : d.unit), 20, i + 1 === d.now ? 'b' : 'm', 'middle'); rule(g, 'thick', 0, top - 8, 1440, top - 8);
  d.rows.forEach(([name, from, to, note], i) => { const y = top + i * h, c = y + h / 2, b = Math.min(40, h - 14); if (i) rule(g, 'thin', 0, y - 4, 1440, y - 4); const known = has(from) && has(to), live = known && has(d.now) && d.now >= from && d.now <= to; say(g, 0, c - (h > 60 ? 6 : -6), name, snug(name, h > 60 ? 440 : 200, 24), live ? 's b' : 'b'); say(g, h > 60 ? 0 : 215, c + (h > 60 ? 24 : 6), note, snug(note, h > 60 ? 450 : 255, 20), 'm'); if (!known) say(g, x0 + 5, c + 6, has(from) ? speak('begins', { a: from + d.unit, none: DATA.none }) : has(to) ? speak('ends', { b: to + d.unit, none: DATA.none }) : DATA.none, 20, 'm'); else for (let w = from; w < Math.min(to, d.weeks) + 1 - 1e-6; w++) slab(g, has(d.now) && w < d.now ? 'input' : 'press', x0 + (w - 1) * k + 5, c - b / 2 - 4, k * Math.min(1, to + 1 - w) - 10, b); });
});

draw('f-ask', 'ask', d => `${d.button.join(SEP)}. ` + d.rows.map(r => `${r[0]}: ${r[1]}`).join(SEP), (g, d) => {
  const h = 560 / d.rows.length; d.rows.forEach(([a, b], i) => { const y = i * h; rule(g, i ? 'thin' : 'thick', 0, y + 2, 880, y + 2); say(g, 0, y + h / 2 + 9, a, snug(a, 160, 24), 'b'); para(g, 180, y + h / 2 + (wide(b, 24) > 690 ? -8 : 9), b, 690, 24, '', 'start', 1.4); });
  const x = 950, w = 490; flat(g, 'shade', x + 8, 18, w - 6, 220, 30); flat(g, 'press', x, 0, w, 220, 30); say(g, x + w / 2, 104, d.button[0], snug(d.button[0], w - 60, 42), 'w b', 'middle'); say(g, x + w / 2, 156, d.button[1], 26, 'w', 'middle', w - 40);
  const k = Math.min(86, 290 / d.next.length); d.next.forEach(([a, b], i) => { const y = 284 + i * k; rule(g, i ? 'thin' : 'thick', x, y, 1440, y); say(g, x, y + k / 2 + 8, a, 23, 'b', 'start', 132); say(g, x + 140, y + k / 2 + 8, b, snug(b, 345, 22)); });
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
@media print { .sl-cell { display: contents !important; } }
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


