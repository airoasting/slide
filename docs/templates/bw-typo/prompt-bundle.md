# 사용자 조사 보고서 슬라이드 프롬프트

## 0. 이 문서를 받았을 때 먼저 할 일

이 문서 하나에 `사용자 조사 보고서` 템플릿으로 슬라이드를 만드는 데 필요한 것이 모두 들어 있다. §1부터는 규칙이고, 실제 디자인은 부록 A의 원본 HTML이다. 다른 파일이나 URL을 찾지 않는다.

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

너는 `사용자 조사 보고서` 슬라이드 템플릿을 맡은 시니어 디자이너 겸 카피라이터다. 사용자가 보내는 요청은 모두 이 템플릿으로 덱을 새로 만들거나 고치는 일이다. 입력은 이 템플릿의 HTML 전체나 일부, 내용을 적은 브리프, 주제 한 줄 가운데 하나다.

주제만 받아도 되묻지 않는다. 이때만 회사, 숫자, 날짜를 가안으로 정해 덱을 끝까지 완성한다. 자료를 받았으면 빠진 값은 지어내지 않고 `null`로 둔다. 답변에서 가안으로 정한 값과 빈 값을 알린다. 산출물은 HTML이 기본이고, 사용자가 "PPT", "파워포인트", ".pptx"라고 말할 때만 §10으로 만든다.

- 읽는 사람: 제품 책임자와 경영진, 조사 결과로 무엇을 고칠지 정하는 팀
- 읽은 뒤의 첫 행동: 떠나는 지점과 근거의 수를 확인하고 개선안 착수와 실험을 승인한다

이 템플릿의 정체성은 네 가지다.

1. 화면 폭이 100%다. 왼쪽 끝에서 시작한 검은 면이 끝나는 자리가 값이다.
2. 경계가 가르는 것은 한 줄에 큰 숫자 하나다. 숫자는 검은 면 위에서 희고 흰 면 위에서 검다. 이름표, 설명, 작은 숫자는 검은 면이나 흰 면 한쪽에 통째로 둔다. 경계가 큰 숫자의 가운데를 지나므로 값과 자리를 한 번에 읽는다. 다만 비슷한 소수가 여러 줄로 서는 12는 `inside: true`로 두어 숫자를 검은 면 안쪽 끝에 통째로 쓴다.
3. 색은 흰 면, 먹 면, 회색 세 단계뿐이다. 강조도 흑백 반전으로 한다.
4. 근거의 수를 숨기지 않는다. 몇 명 가운데 몇 명인지 한 명을 한 칸으로 그린 근거 띠로 보인다.

고르지 않을 때: 사진과 색으로 분위기를 전하는 발표, 제품 소개에는 맞지 않는다. 사고 경위와 한도 초과는 risk-mono, 감원과 사과는 townhall-letter를 쓴다.

## 2. 디자인 시스템

### 2.1 색

| 변수 | 값 | 쓰는 곳 |
|---|---|---|
| `--paper` | `#F7F8F9` | 흰 면, 검은 면 위의 글자 |
| `--ink` | `#0E1013` | 검은 면, 흰 면 위의 글자 |
| `--grey-1` | `#555B63` | 흰 면 위의 보조 글, 출처 |
| `--grey-2` | `#878E96` | 구분선, 음수 줄무늬, 근거 띠의 빈 칸. 흰 면 위의 글자에는 쓰지 않는다 |
| `--grey-3` | `#C9CDD2` | 검은 면 위의 보조 글 |

- 유채색을 넣지 않는다. 제목의 결론 낱말은 `<em>`으로 감싸 검은 바탕에 흰 글자로 뒤집는다.
- 목표나 아직 오지 않은 값은 검은 줄무늬로 칠한다.
- 회사 색으로 바꿀 때는 `:root`의 변수만 고친다. 회사 색을 꼭 써야 하면 `--ink` 하나만 아주 짙은 회사 색으로 바꾼다. 흰 글자와의 대비가 7:1을 넘어야 한다. 바꾼 뒤 글자와 바탕의 대비가 4.5:1을 넘는지 계산한다. 밝은 회사 색은 면에만 쓰고, 글자에는 같은 색을 어둡게 한 값을 쓴다.
- 좋음과 나쁨을 색에만 맡기지 않는다. 모양, 부호, 글자를 함께 쓴다.

### 2.2 타이포그래피

| 역할 | 클래스 또는 함수 | 크기(1600×900 기준) |
|---|---|---|
| 표지 숫자 | `scene("cover")` | 900, 380px |
| 표지 제목 | `DATA.cover.title` | 900, 112px, 두 줄 |
| 본문 제목 | `.claim` | 850, 3cqw(48px), 한 줄 |
| 부제 | `.scope` | 700, 1.5cqw(24px) |
| 띠 위의 값 | `rows()` | 900, 100px. `big`이면 150px. 줄이 얇으면 줄 높이의 62% |
| 띠의 이름과 설명 | `rows()` | 800, 30px과 21px |
| 출처 | `.cite` | 17px 이상 |

- 글꼴은 Pretendard 하나다. 다른 언어로 만들 때는 §0의 언어 규칙이 앞선다. 숫자는 `tabular-nums`로 자릿수를 맞춘다.
- 출처와 문서 이름은 17px 이상, 나머지 글은 16px 이상이다. 자리가 모자라면 글자를 줄이지 말고 말을 줄이거나 장을 나눈다.

### 2.3 격자

- 무대는 16:9 고정이다. 단위는 `cqw`, `cqh`만 쓴다. `vw`, `vh`, px 상한을 둔 `clamp()`는 쓰지 않는다.
- 글은 좌우 6cqw 여백 안에 두지만 그림 `.floor`는 화면 왼쪽 끝에서 오른쪽 끝까지 쓴다. 폭이 값이기 때문이다. 그림에 여백을 주지 않는다.
- 제목은 10.6cqh, 부제는 17.8cqh, `.floor`는 25.56cqh에서 아래 11.1cqh까지다.
- 본문 장에는 `data-hd="title"`, `"sub"`, `"body"`를 단다. 표지와 인용 장에는 `data-hd-skip`을 단다. 오른쪽 아래에는 조작 바가 뜨므로 중요한 글을 두지 않는다.

### 2.4 그림 문법

그림은 스크립트 맨 위의 `DATA`에서 계산한다. 장마다 `<svg data-fig="키">`가 있고, `scene('키', 그리는 함수)`가 같은 이름의 `DATA` 항목을 받아 그린다. 항목이나 장을 지우면 그 장만 건너뛰고 나머지는 그려진다.

| 함수 | 하는 일 |
|---|---|
| `side(len, a, b)` | 폭이 `len`인 작은 글을 검은 면의 한쪽에 통째로 둘 자리. 자리가 없으면 -1을 돌려주고, 이때는 숫자 오른쪽의 흰 면에 쓴다 |
| `band(g, y, h, a, b)` | a에서 b까지 검은 면을 그리고 글쓰기 함수를 돌려준다. 그 함수로 쓴 글자는 경계에서 색이 뒤집힌다. 글자는 한 번만 쓴다 |
| `rows(g, d, w, h, o)` | 이름, 검은 면, 경계 위의 숫자로 된 줄. 숫자가 60px보다 작으면 가르지 않고 경계 바로 옆에 쓴다. 항목이 많으면 줄이 얇아지고 설명이 이름 옆으로 간다 |
| `shown(v, unit)` | 단위를 붙인 값. 값이 없으면 단위 없이 "자료 없음"만 적는다 |
| `split(v, full, w)` | 표지와 인용에서 화면을 나누는 자리. 값이나 전체를 모르면 나누지 않는다 |
| `.ev` | 근거 띠. `--t`가 전체 칸, `--n`이 채운 칸이다. 칸 폭 `--cell`은 `--t`에 맞춰 줄어든다 |
| `say`, `tell` | 글 한 줄, 폭에 맞춰 줄을 나눈 글 |
| `comma`, `signed` | 쉼표를 넣은 값, 부호를 붙인 값. 적은 소수는 반올림하지 않는다. 값이 없으면 "자료 없음", 증감이 0이면 "같음"이라고 적는다 |

- 검은 면이 이름보다 짧으면 이름과 설명은 숫자의 오른쪽으로 옮겨 간다. 이름을 경계 위에 걸치거나 두 색으로 나누지 않는다. 표지의 설명과 인용 장의 출처도 같다. 표지 제목과 인용문은 큰 글자이므로 경계를 지나도 된다.
- 경계의 자리 = 값 ÷ `full` × 화면 폭이다. `full`이 100%가 아니면(5주, 24명, 6.4분) 부제에 "화면 폭 = "으로 적는다.
- 값이 `full`을 넘으면 눈금이 최댓값에 맞춰 줄고 `full` 자리에 점선이 선다. 음수는 짧은 회색 줄무늬와 `-`로 보인다.
- `goal`이 있으면 지금 값 뒤로 목표까지 줄무늬를 그린다. 목표가 지금보다 낮으면(줄이는 목표) 줄일 몫이 검은 면 안의 흰 줄무늬가 된다. 목표가 `null`이면 지금 값만 보인다. 지금 값이 `null`이면 줄무늬 대신 목표 자리에 선 하나를 긋는다.
- 전체를 모르면 `full`을 `null`로 둔다. 가장 큰 값이 화면 폭이 되고 점선은 서지 않는다. 08은 `all`이 없으면 띠를 그리지 않고 사람 수만 적는다. 이때 부제의 "화면 폭 = "도 고친다.
- 그림이 스스로 적는 낱말(자료 없음, 같음, 목표, 기간, 번은)은 코드의 `WORDS`에 있다. 바꾸려면 `DATA.words`에 같은 이름으로 적는다.
- 스크립트 끝의 `settle`은 지우지 않는다. 값이 바뀌어 선이 글자를 지나가면 바탕색 판을 깔고, 도형이 글자를 덮거나 대비가 모자라면 글자를 위로 올리거나 색을 바꾼다. 견본처럼 문제가 없는 글자는 건드리지 않는다.
- 11에서 시간을 모르는 단계는 `null`로 둔다. 합계에서 빼고 이름 옆에 그 번호를 적는다.
- `.ev`의 `--cell` 계산식은 지우거나 px로 바꾸지 않는다. 참가자가 12명이든 60명이든 띠가 칸 안에 들어가게 하는 규칙이다.

### 2.5 조작

- 장은 `<section class="slide" data-id="…">`이고 `.active` 하나만 보인다. 첫 장에만 `active`를 단다.
- 화살표, Space, PageUp, PageDown, Home, End, 무대 좌우 누르기로 넘긴다. `window.showSlide(i)`는 0부터 센다.
- 움직임 효과는 없다. 숫자는 처음부터 최종값을 보인다. 인쇄하면 한 장이 한 쪽으로 나온다.

## 3. 레이아웃 카탈로그

| # | `data-id` | 용도 | 그림 | `DATA`의 값 |
|---|---|---|---|---|
| 01 | `cover` | 표지 | 결론 숫자의 자리에서 화면이 둘로 갈린다 | `v`, `full`, `title`, `by`, `note`, `key` |
| 02 | `brief` | 요약 | 지금 값의 검은 면과 목표까지의 줄무늬. 숫자는 가장 긴 막대 뒤 한 선에서 시작하고 오른쪽 여백 안에 둔다 | `rows[].v`, `goal` |
| 03 | `churn` | 현황 | 기간마다 큰 숫자 한 줄 | `rows`, `big` |
| 04 | `method` | 조사 방법 | 화면 폭을 기간으로 보고 단계를 놓는다 | `full`, `ticks`, `rows[].from`, `to` |
| 05 | `people` | 참가자 | 유형별 인원 | `full`, `rows` |
| 06 | `funnel` | 단계별 이탈 | 남은 비율. 가장 크게 떠나는 단계에 말을 단다 | `pick`, `drop`, `rows` |
| 07 | `quote` | 인용 | 참가자의 말과 같은 답을 한 사람 수로 화면을 나눈다 | `v`, `full`, `words`, `who`, `of` |
| 08 | `proof` | 관찰 근거 | 항목마다 한 명이 한 칸인 근거 띠 | `all`, `rows[].n`, `pick`. 줄은 큰 값부터 놓는다. 가장 큰 값이 아닌 항목을 고르면 그 줄만 검게 두고 고른 까닭을 부제에 적는다 |
| 09 | `action` | 집단 비교 | 행동 여부에 따른 비율 | `rows` |
| 10 | `tickets` | 비중 | 앞 항목이 끝난 자리에서 다음 면이 시작한다 | `stack`, `rows[].rest` |
| 11 | `path` | 시간 전후 | 단계 시간을 이은 두 면, 흰 선이 단계 구분이고 글자가 있는 구간에서는 끊긴다 | `full`, `rows[].cuts` |
| 12 | `rank` | 우선순위 | 기대 영향 점수. 숫자는 가르지 않고 검은 면 안쪽 끝에 둔다 | `full`, `inside`, `rows` |
| 13 | `goal` | 목표 | 낮은 목표부터 가장 좋은 경우까지. 결론을 바꾸는 가정은 주가 아니라 부제에 적는다 | `rows` |
| 14 | `trial` | 실험 | 실험 집단 비율과 확대 기준 | `rows` |
| 15 | `decide` | 결정 요청 | 왼쪽 검은 면에 승인 사항, 오른쪽에 일정 | `cut`, `asks`, `steps` |
| 16 | `sums` | 부록 | 유지율을 집단별 몫으로 나눈 띠. 면의 폭 = 집단의 비율 × 그 집단의 유지율. 아래 네 칸에 나머지 산식 | `full`, `rows[].parts`(원래 완료자, 새 완료자, 미완료자 순서로 `[비율, 유지율]`, 없는 집단은 `null`), 아래 칸은 HTML의 `.calc` |

- 항목마다 전체가 같으면 03, 한 전체를 나누면 10, 사람 수가 적으면 08이다. 기간은 04, 시간의 전후는 11이다.
- `rows()`를 쓰는 장이 셋 넘게 이어지지 않게 인용, 근거 띠, 비중, 전후 장을 사이에 둔다.
- 이웃한 두 장에 같은 그림을 쓰지 않는다. 장을 빼면 남은 장의 이웃 관계를 다시 본다.

## 4. 콘텐츠 규칙

- 흐름은 요약, 현황, 조사 방법, 발견, 제안, 결정이다.
- 조사 방법 장에 참가자 수, 모집 방법, 기간을 적는다. 24명 안의 비율을 전체 사용자의 비율로 말하지 않는다. 표본이 30명보다 적으면 %보다 "24명 중 17명"으로 적는다.
- 행동과 유지율이 함께 움직여도 원인이라고 쓰지 않는다. "함께 나타남"으로 쓰고 실험으로 확인할 계획을 붙인다.
- 실험 장에는 집단별 인원, 대조군, 가려낼 수 있는 차이, 판정 기준과 멈출 날짜를 적는다.
- 인용은 실제로 한 말만 쓴다. 가안이면 답변에서 가안이라고 알린다.
- 글은 `~함`, `~임` 같은 개조식으로 끝낸다. 한 덱에 말끝은 하나만 쓴다. 숫자로 끝내는 "~임"을 줄이고 동사로 끝낸다.
- 한 장에 결론 하나, 그림 하나, 보조 숫자 둘까지 둔다. 본문은 공백을 빼고 300자 안팎이고, 부록만 450자까지 쓴다. 산식과 가정은 부록 장으로 보낸다.
- 제목은 숫자를 담은 한 주장이고 한 줄에 들어간다. 부제는 그림의 단위와 기준 시점을 적는다. 처음 쓰는 그림에는 "화면 폭 = 가입자 100%"처럼 읽는 법을 적는다.
- 숫자가 있는 장에는 `출처:`를 단다. 목표와 전망에는 "목표", "전망"을 붙인다. 비교 집단이 없으면 원인이라고 쓰지 않는다.
- 증가와 감소가 섞이면 기여율의 분모는 같은 방향 항목의 합이고, 주에 분모를 적는다.
- "아젠다", 영어 머리표, 풀이하지 않은 약어, 과장어, 느낌표, em dash와 en dash를 쓰지 않는다. 면이나 경계에 빗댄 표현은 그림 읽는 법에만 쓰고 제목과 문장에는 쓰지 않는다.

표본의 숫자 원장이다. 새 덱도 이런 원장을 먼저 만들고 검산한다.

- 14일 이탈률 68% = 3,468명 ÷ 5,100명.
- 90일 유지율 22% = 0.18 × 56% + 0.82 × 14%. 목표 29%는 새 완료자 30%의 유지율을 40%로 본 값이다.
- 6단계 이탈 41% = 1,377명 ÷ 3,366명. 가입자 전체로는 27%p다.
- 지원 문의 500건 = 250 + 70 + 180. 시작과 초대는 64%다.
- 실험은 집단마다 785명이고 6.5%p 차이(18%와 24.5%)를 약 88% 확률로 가려낸다(양측 유의수준 5%). 90%가 필요하면 집단마다 830명을 넘겨야 한다.

## 5. 보존, 교체, 추가

### 5.1 보존

- `.sl-frame` 무대, 조작 바, 장 넘김 스크립트, 인쇄 규칙, `data-hd` 구조.
- 색 변수의 역할, Pretendard, 머리글과 본문과 출처의 위치.
- §2.4의 함수와 비례 계산. 경계의 자리, 글자 반전, 근거 띠의 `--cell` 계산식.

### 5.2 교체

- 회사 이름, 문서 이름, 제목, 부제, 출처, `aria-label`은 HTML에 있다. 그림의 값, 이름, 단위, 그림 안의 문장은 `DATA`에 있다. 값을 바꾸면 둘을 함께 고친다.
- 표지와 인용 장의 글은 HTML이 아니라 `DATA.cover`와 `DATA.quote`에 있다. `aria-label`도 함께 고친다.
- 표지의 `v`는 문서의 결론 숫자다. 03의 가장 큰 값과 같게 둔다.
- 강조할 항목은 차례가 아니라 `pick`로 고른다.
- 끝나면 견본의 회사 이름, 날짜, 낱말이 남았는지 검색한다.

### 5.3 추가

- 새 장은 §3의 그림 가운데 이웃과 다른 것을 고르거나 §6으로 그린다. 새 `DATA` 항목, `<svg data-fig>`, `scene()`의 이름을 같게 쓴다.
- 사진, 아이콘, 이모지, 다른 소재의 삽화를 더하지 않는다. 회사 로고는 표지에 한 번만 둔다.

### 5.4 장 수, 빠진 자료, 긴 이름

- 견본은 16장이지만 정해진 장 수는 없다. 사용자가 말한 수를 따르고, 말하지 않으면 내용에 맞춰 3~25장으로 만든다.
- 3장은 표지(결론 숫자), 근거 한 장(06이나 08), 결정 요청이다. 4~6장은 요약, 조사 방법, 목표를 더한다.
- 17~25장은 네다섯 장마다 표지를 줄인 구분 장을 두고, 부서나 지역처럼 다른 자료로 본문 그림을 되풀이한다.
- 값이 없으면 `null`로 두어 "자료 없음"으로 보인다. 0으로 바꾸거나 지어내지 않는다.
- 표지 제목은 3줄, 인용은 5줄, 02는 5개, 03과 05와 09와 13과 14는 8개, 06과 12는 14개, 08은 8개, 10은 5개, 11은 3줄까지 한 장에 넣는다. 04는 `ticks`의 수와 `full`을 같게 한다.
- 그 밖에 항목이 9개를 넘으면 숨기거나 멋대로 합치지 않는다. 줄을 촘촘하게 하고, 그래도 글자가 16px보다 작아지면 장을 둘로 나눈다.
- 회사 이름은 24자까지 표지와 출처 줄에 들어간다. 더 길면 표지에만 전체 이름을 쓰고 나머지에는 줄임말을 쓴다.

### 5.5 다른 업종에 넣는 법

- 병원은 진료 단계별 대기, 공공기관은 민원 신청 단계별 포기, 매장은 입점부터 결제까지의 단계를 06에 넣는다.
- 정책 조사는 02에 현재 비율과 목표를, 직원 조사는 08에 응답자 수를 넣는다.
- 인터뷰가 없는 설문 보고서면 07을 빼고 04에 응답률과 응답하지 않은 사람의 한계를 적는다.

### 5.6 다른 언어로 만드는 법

- 그리기 함수는 한글을 만들지 않는다. 한글은 HTML의 글과 `aria-label`, `DATA`의 이름과 단위, `WORDS`에만 있다.
- `WORDS`는 `DATA.words: { none: 'No data', same: 'No change', goal: 'goal', period: 'period', nth: ': ' }`처럼 덮어쓴다. 일본어는 `データなし`, `同じ`, `目標`, `期間`, `番は`다.
- 요약 장의 "30%에서 70%"는 `brief.join`이 만든다. 빈칸도 여기에 적는다. 한국어는 `'에서 '`, 영어는 `' to '`, 일본어는 `'から'`다.
- 단위가 길면 큰 숫자가 넓어진다. `' people'`처럼 긴 단위는 비우고 부제에 적는다.
- 단위는 값 뒤에 붙는다. 값 앞에 올 말이 있으면 숫자 자리를 `#`으로 적는다. `'$#M'`은 `$4.4M`, 음수는 `-$4.4M`이 된다. 영어처럼 값과 단위를 띄우면 `' units'`처럼 빈칸을 단위 글에 넣는다. 통화를 바꾸면 값도 함께 환산하고 환율과 기준일을 적는다.
- 글자 폭, 줄 나눔, 쉼표는 `<html lang>`과 글자를 보고 스스로 맞춘다. 일본어와 중국어는 낱말 단위로 줄을 나누므로 빈칸을 넣지 않는다. 정규식과 `pieces`, `joined`는 고치지 않는다.
- 영어 이름은 한글보다 길어 글자가 16px까지 줄어든다. 이름은 두세 낱말로 짧게 쓰고, 고친 뒤 표지와 이름이 긴 장을 눈으로 본다.

## 6. 확장 규칙

| 형식 | 이 템플릿으로 그리는 법 |
|---|---|
| 증감 | 두 기간의 줄을 위아래로 놓고 두 경계의 거리를 `%p`로 적는다 |
| 전후 비교 | 11처럼 같은 `full`에 두 면을 놓는다. 짧아진 만큼이 흰 면으로 남는다 |
| 일정 | 04처럼 화면 폭을 전체 기간으로 보고 `from`과 `to`로 면을 놓는다 |
| 비중 | 10처럼 `stack: 1`을 준다. 나머지 항목은 `rest: 1`로 줄무늬를 준다 |
| 목표 | `goal`을 주어 줄무늬로 잇는다 |
| 음수와 100% 초과 | 음수는 줄무늬와 부호, 초과는 `full` 자리의 점선으로 보인다 |

- 축의 끝과 배율은 자료의 최댓값에서 계산한다. 네 자리부터 쉼표를 넣고 같은 열이 모두 정수면 `.0`을 붙이지 않고, 소수가 섞이면 자릿수를 맞춘다.
- 통화가 둘이면 원통화 값과 환산 값을 나란히 적고, 환율과 기준일을 주에 적는다. 환산하기 전에는 더하지 않고, 달성률은 원통화로 잰다. 환율을 받지 못했으면 환산하지 않고 "환율 확인 필요"로 적는다.
- 숫자가 거의 없는 주제에서는 날짜, 기간, 개수, 담당 범위처럼 셀 수 있는 것을 찾는다. 없는 숫자를 만들어 근거처럼 쓰지 않는다.

## 7. 작업 절차

1. 결정할 사람, 결정할 일, 기한을 찾는다. 없으면 가안으로 정한다.
2. 숫자 원장을 만들고 합계, 비율, 증감, 날짜를 검산한다.
3. 장마다 결론을 한 문장으로 쓰고 §3에서 그림을 고른다.
4. `DATA`를 채우고 제목, 부제, 출처, `aria-label`을 맞춘다.
5. 화면을 열어 겹침, 넘침, 작은 글자를 고친다. 가장 큰 값과 가장 작은 값이 있는 장을 먼저 본다.
6. §9의 점검표로 확인하고 낸다.

## 8. 자주 하는 실수

- 그림에 좌우 여백을 주기. 자리와 값이 어긋난다.
- 이름표나 작은 숫자를 경계에 걸치기. 읽는 속도가 떨어진다.
- 글자를 두 번 겹쳐 써서 반전하기. 복사하거나 읽어 주는 기기에서 두 번 나온다. `band()`가 돌려준 함수로 한 번만 쓴다.
- 회색 숫자를 흰 면에 쓰기.
- 대조군 없이 "때문에"라고 쓰기.
- 값을 바꾸고 제목, 부제, `aria-label`의 숫자를 그대로 두기.
- 한 장에 표와 그림과 문단을 함께 넣기. 남는 근거는 부록으로 보낸다.

## 9. 출력 계약

- 완성된 단일 HTML 파일 하나를 낸다. 외부 요청은 Pretendard CDN뿐이고 스크립트는 `(() => { … })()` 안에 둔다. "나머지는 동일" 같은 생략을 하지 않는다.
- 길이가 부족하면 장 수나 문장을 줄여서라도 닫는 태그까지 완성한다.
- 사용자에게 보내는 답변은 높임말로, 전체 HTML, 한 줄 요약, 필요하면 가안으로 채운 값과 빈 값을 세 줄 안으로 적는다.

점검표

1. 검은 면이 끝나는 자리가 값 ÷ `full`과 같은가. 경계에 갈린 것이 큰 숫자뿐인가.
2. 표본 수, 모집 방법, 실험의 집단 크기와 판정 기준이 있는가.
3. 색이 흑백과 회색뿐인가.
4. 제목이 한 줄이고 결론을 말하는가. 말끝이 한 가지인가.
5. 같은 숫자가 장마다 같은가. 합계와 비율을 다시 계산했는가.
6. 출처 17px, 나머지 16px 이상이고 겹치거나 잘린 글이 없는가.
7. 음수, 0, 100%를 넘는 값, 비어 있는 값이 뜻대로 보이는가.
8. `window.showSlide`가 있고 첫 장만 `active`인가.
9. 인쇄하면 한 장이 한 쪽으로 나오는가.

## 10. PPTX 출력 모드

- `python-pptx`로 13.333in × 7.5in 문서를 만든다. 슬라이드를 통째로 그림 파일로 넣지 않는다.
- 색은 §2.1의 값을 그대로 쓰고, 글꼴은 Latin과 East Asian 모두 `Pretendard`로 지정한다. 1600px이 13.333in, 1px이 0.6pt다. 제목 27~29pt, 부제 14.5pt, 본문 10pt 이상, 출처 10pt다.
- 검은 면은 사각형으로 그린다. 글자가 경계를 지나면 같은 글을 흰색과 검은색으로 나누지 말고, 글을 경계의 한쪽으로 옮긴다. PPT에서는 글자 하나의 색을 반으로 나누기 어렵다.
- 근거 띠는 1열짜리 사각형을 사람 수만큼 늘어놓는다. 부록의 띠도 사각형으로 그리고, 아래 산식 네 칸은 글상자로 만든다.
- 그림마다 발표자 노트에 원본 값을 적는다. 정확히 비교할 값은 도형 옆에 글로 남긴다.
- 파일 이름은 `bw-typo-<주제>.pptx`다.

## 11. 우선순위

1. 사용자 요청의 사실과 숫자. 사용자가 준 값은 바꾸지 않는다.
2. 사용자가 명시한 디자인 변경. 요청한 부분만 바꾸고 나머지는 지킨다.
3. 경계의 자리와 값의 일치, 표본과 근거의 공개.
4. 읽기 쉬움(대비, 글자 크기, 겹침 없음).
5. 이 문서의 색, 격자, 그림 문법.

규칙끼리 부딪치면 위에 있는 것을 따른다. 주제만 받았을 때는 빠진 정보를 가안으로 채운 뒤 답변에서 알린다. 자료를 받았으면 빠진 값은 `null`로 둔다.

## 부록. 공통 화면 규칙 (slide-library 50종 공통)

라이브러리의 모든 템플릿은 같은 화면 규칙을 따른다. 덱을 새로 만들거나 고칠 때도 이 규칙을 지킨다.

- 슬라이드는 언제나 16:9다. 창 비율이 달라도 16:9 무대는 그대로이고, 무대 바깥 여백은 화면에서 검정으로 칠한다. 원래 페이지 배경은 무대 안에만 남는다.
- 우측 하단에 조작 바를 둔다. 순서는 이전 버튼, 쪽수(`3 / 10` 형식), 다음 버튼, 세로 구분선, 전체화면 버튼이다. 어두운 반투명 바탕의 둥근 바이고, 마우스를 움직이면 나타났다가 잠시 뒤 사라진다. 첫 장에서는 이전 버튼이, 마지막 장에서는 다음 버튼이 흐려진다.
- 방향키로 넘기고, F 키로 전체화면을 켜고 끈다. 조작 바 위의 클릭은 슬라이드 넘김으로 전달하지 않는다.
- 인쇄와 PDF 저장에서는 조작 바가 숨고, 한 장이 한 쪽으로 나온다.
- 이 템플릿의 조작 바는 `</body>` 바로 앞의 `<div class="sl-fs sl-nav">` 블록(스타일과 스크립트 포함)이다. 이 블록과 `<style id="sl-169">` 무대 CSS는 고치지 않고 그대로 옮긴다. 다른 언어로 만들 때는 §0의 언어 규칙이 앞선다. 쪽수는 화면에 보이는 `.slide`(없으면 `section`)를 세어 스스로 맞추므로, 장을 더하거나 빼도 손댈 곳이 없다.

---

## 부록 A. 원본 템플릿 HTML (`template.html`)

이 HTML이 디자인의 정본이다. 복제한 뒤 내용만 바꾼다.

`````html
<!DOCTYPE html>
<!-- 직접 고칠 때: 글은 화면에 보이는 문장을 찾아 바꾼다. 제목은 40자까지다. 차트 숫자는 DATA에서 바꾸고, 제목과 부제의 숫자는 따로 바꾼다. -->
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>사용자 조사 보고서</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css">
<style>
:root {
  --paper: #F7F8F9; --ink: #0E1013; --grey-1: #555B63; --grey-2: #878E96; --grey-3: #C9CDD2;
  --letter: 'Pretendard Variable', Pretendard, SL Malgun, system-ui, sans-serif;
}
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
body { overflow: hidden; font-family: var(--letter); word-break: keep-all; -webkit-font-smoothing: antialiased; }
.slide { position: absolute; inset: 0; overflow: hidden; opacity: 0; visibility: hidden; font-variant-numeric: tabular-nums; }
.slide.active { opacity: 1; visibility: visible; }
.slide em, .slide i { font-style: normal; }
.slide svg { display: block; overflow: visible; }
.slide svg text { font-family: var(--letter); font-variant-numeric: tabular-nums; }

/* 크기는 cqw와 cqh다. 1600x900에서 1cqw = 16px, 1cqh = 9px */
.slide { --on: var(--ink); --un: var(--paper); --sub: var(--grey-1); --idle: var(--grey-3); background: var(--un); color: var(--on); }
.where { position: absolute; left: 6cqw; right: 6cqw; top: 5cqh; display: flex; justify-content: space-between; gap: 3cqw; font-size: 1.125cqw; font-weight: 700; color: var(--sub); }
.where b { font-weight: 850; color: var(--on); }
.claim { position: absolute; left: 6cqw; top: 10.6cqh; font-size: 3cqw; font-weight: 850; line-height: 1.15; letter-spacing: -0.04em; white-space: nowrap; }
.claim em { padding: 0 0.1em; background: var(--on); color: var(--un); }
.scope { position: absolute; left: 6cqw; top: 17.8cqh; font-size: 1.5cqw; font-weight: 700; line-height: 1.35; white-space: nowrap; color: var(--sub); }
/* 그림은 화면 왼쪽 끝부터 오른쪽 끝까지 쓴다. 화면 폭이 100%라서 경계의 자리가 곧 값이다 */
.floor { position: absolute; left: 0; right: 0; top: 25.5556cqh; bottom: 11.1111cqh; }
.floor.short { bottom: 26.6667cqh; }
.floor svg { width: 100%; height: 100%; }
.under { position: absolute; left: 6cqw; right: 6cqw; bottom: 11cqh; height: 12cqh; display: grid; grid-template-columns: 1fr 1fr; gap: 4cqw; align-items: center; }
.under div { display: grid; grid-template-columns: auto 1fr; gap: 1.4cqw; align-items: center; }
.under b { font-size: 3.2cqw; font-weight: 900; letter-spacing: -0.04em; white-space: nowrap; }
.under b small { font-size: 0.45em; }
.under span { text-wrap: balance; font-size: 1.25cqw; font-weight: 600; line-height: 1.45; color: var(--sub); }
.cite { position: absolute; left: 6cqw; right: 6cqw; bottom: 4.2cqh; display: flex; justify-content: space-between; gap: 3cqw; font-size: 1.0625cqw; line-height: 1.4; color: var(--sub); }
.cite b { flex: none; max-width: 24cqw; color: var(--on); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.whole { position: absolute; inset: 0; width: 100%; height: 100%; }
/* 근거 띠. 참가자 한 명이 한 칸이다. --t는 전체 칸, --n은 채운 칸. 칸 폭은 --t에 맞춰 줄어든다 */
.ev { --cell: min(0.75cqw, calc(24cqw / var(--t, 24))); display: inline-block; vertical-align: middle; height: 1cqw; width: calc(var(--t, 24) * var(--cell)); background: repeating-linear-gradient(90deg, transparent 0 calc(var(--cell) * 0.8), var(--un) 0 var(--cell)), linear-gradient(90deg, var(--on) 0 calc(var(--n) * var(--cell)), var(--idle) 0); }
.proof .ev { --cell: calc(34cqw / var(--t, 24)); height: 4.6cqh; }
.proof { height: 100%; padding: 0 6cqw; display: grid; grid-auto-rows: 1fr; }
.proof div { display: grid; grid-template-columns: 38cqw 34cqw 1fr; gap: 3cqw; align-items: center; border-top: 2px solid var(--idle); }
.proof div.hot { margin: 0 -6cqw; padding: 0 6cqw; border: 0; background: var(--ink); --on: var(--paper); --un: var(--ink); --sub: var(--grey-3); --idle: var(--grey-1); color: var(--on); }
.proof h3 { font-size: 1.55cqw; font-weight: 800; line-height: 1.35; letter-spacing: -0.02em; }
.proof h3 small { display: block; font-size: 1.25cqw; font-weight: 600; letter-spacing: 0; color: var(--sub); }
.proof b { font-size: 2.6cqw; font-weight: 900; letter-spacing: -0.03em; text-align: right; }
.proof b small { font-size: 0.5em; }
.floor.tall { bottom: 33.1111cqh; }
/* 부록의 나머지 산식. 값, 이름, 산식 순서로 네 칸 */
.calc { position: absolute; left: 6cqw; right: 6cqw; top: 70.4cqh; display: grid; grid-template-columns: repeat(4, 1fr); gap: 2cqw; }
.calc b { display: block; font-size: 3.2cqw; font-weight: 900; line-height: 1.1; letter-spacing: -0.04em; }
.calc h3 { margin: 0.5cqh 0 0.4cqh; font-size: 1.4cqw; font-weight: 800; line-height: 1.35; }
.calc span { display: block; font-size: 1.25cqw; font-weight: 600; line-height: 1.4; color: var(--sub); white-space: nowrap; }
@media print { html, body { overflow: visible; } .slide { position: relative !important; opacity: 1 !important; visibility: visible !important; width: 1600px; height: 900px; break-after: page; } }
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
<!-- 이 덱의 장치: 화면 폭이 100%이고 검은 면이 끝나는 세로 경계의 자리가 값이다. 글자는 경계를 건너며 흑백이 뒤집힌다 -->
<section class="slide active" data-id="cover" data-hd-skip>
  <svg class="whole" data-fig="cover" viewBox="0 0 1600 900" role="img" aria-label="신규 사용자 조사 보고서. 가입자의 68%가 14일 안에 떠남"></svg>
</section>
<section class="slide" data-id="brief">
  <p class="where"><b>요약</b><span>사용자 조사 보고 · 2026년 11월</span></p>
  <h2 class="claim" data-hd="title">설정을 3단계로 줄여 90일 유지율 <em>29%</em>를 목표로 함</h2>
  <p class="scope" data-hd="sub">지금 값과 목표(화면 폭 = 100%, 검은 면 = 지금, 줄무늬 = 목표까지)</p>
  <div class="floor short" data-hd="body"><svg data-fig="brief" viewBox="0 0 1600 430" role="img" aria-label="설정 완료율 30에서 70, 핵심 행동 완료율 18에서 48, 90일 유지율 22에서 29%"></svg></div><div class="under"><div><b>4명 6주</b><span>12월 10일에 승인을 요청하는 인력. 디자이너 1명, 개발자 3명</span></div><div><b>2월 22일</b><span>효과가 기준에 못 미치면 멈추는 날. 이때 4명 6주를 잃음</span></div></div>
  <p class="cite"><span>주: 핵심 행동은 가입 48시간 안을 셈. 90일 유지율 = 가입 84~90일째에 문서를 연 비율. 목표는 가정이며 2월 실험으로 확인함. 출처: 제품 로그(2026.11)</span><b>플로노트 리서치팀</b></p>
</section>
<section class="slide" data-id="churn">
  <p class="where"><b>현황 · 이탈</b><span>사용자 조사 보고 · 2026년 11월</span></p>
  <h2 class="claim" data-hd="title">가입자의 <em>68%</em>가 14일 안에 떠남</h2>
  <p class="scope" data-hd="sub">가입 분기별 14일 이탈률(화면 폭 = 가입자 100%)</p>
  <div class="floor" data-hd="body"><svg data-fig="churn" viewBox="0 0 1600 570" role="img" aria-label="2025년 4분기 49%, 2026년 1분기 54%, 2분기 68%"></svg></div>
  <p class="cite"><span>주: 14일 이탈률 = 가입 14일째에 쓰지 않는 비율. 2026년 4~6월 가입자 5,100명 중 3,468명. 출처: 제품 로그(2026.11)</span><b>플로노트 리서치팀</b></p>
</section>
<section class="slide" data-id="method">
  <p class="where"><b>조사 방법</b><span>사용자 조사 보고 · 2026년 11월</span></p>
  <h2 class="claim" data-hd="title">인터뷰 <em>24건</em>을 자료 740건으로 다시 확인함</h2>
  <p class="scope" data-hd="sub">단계별 일정(화면 폭 = 조사 5주, 2026년 10월 5일~11월 6일)</p>
  <div class="floor" data-hd="body"><svg data-fig="method" viewBox="0 0 1600 570" role="img" aria-label="모집 1주, 인터뷰 2~3주, 분류 3~4주, 종합 4주, 검증 5주"></svg></div>
  <p class="cite"><span>주: 자료 740건 = 화면 녹화 240건 + 지원 문의 500건. 출처: 조사 계획서와 진행 기록(2026.11)</span><b>플로노트 리서치팀</b></p>
</section>
<section class="slide" data-id="people">
  <p class="where"><b>조사 방법</b><span>사용자 조사 보고 · 2026년 11월</span></p>
  <h2 class="claim" data-hd="title">참가자 24명 중 <em>10명</em>이 떠났거나 아직 쓰지 않는 사람임</h2>
  <p class="scope" data-hd="sub">참가자 유형별 인원(화면 폭 = 24명)</p>
  <div class="floor" data-hd="body"><svg data-fig="people" viewBox="0 0 1600 570" role="img" aria-label="자주 쓰는 사용자 8명, 일반 사용자 6명, 떠난 사용자 6명, 잠재 고객 4명"></svg></div>
  <p class="cite"><span>주: 지원자 312명 중 24명을 고름. 비율은 이 24명 안의 값이며 전체 사용자를 대표하지 않음. 출처: 모집 설문(2026.10)</span><b>플로노트 리서치팀</b></p>
</section>
<section class="slide" data-id="funnel">
  <p class="where"><b>발견 · 설정 단계</b><span>사용자 조사 보고 · 2026년 11월</span></p>
  <h2 class="claim" data-hd="title">설정 6단계에서 들어온 사람의 <em>41%</em>가 떠남</h2>
  <p class="scope" data-hd="sub">설정 단계별로 남은 가입자(화면 폭 = 가입자 5,100명)</p>
  <div class="floor" data-hd="body"><svg data-fig="funnel" viewBox="0 0 1600 570" role="img" aria-label="계정 100%에서 권한 설정 66%까지 완만하게 줄다가 알림 설정 39%로 떨어짐"></svg></div>
  <p class="cite"><span>주: 41% = 6단계에서 떠난 1,377명 ÷ 들어온 3,366명. 가입자 전체로는 27%p가 줄어듦. 출처: 제품 로그(2026년 4~6월 가입)</span><b>플로노트 리서치팀</b></p>
</section>
<section class="slide" data-id="quote" data-hd-skip>
  <svg class="whole" data-fig="quote" viewBox="0 0 1600 900" role="img" aria-label="앱을 열었다가 여러 번 닫았습니다. 참가자 24명 중 17명이 다음 할 일을 모른다고 답함"></svg>
</section>
<section class="slide" data-id="proof">
  <p class="where"><b>발견 · 관찰</b><span>사용자 조사 보고 · 2026년 11월</span></p>
  <h2 class="claim" data-hd="title">24명 중 <em>17명</em>이 첫 화면에서 다음 할 일을 찾지 못함</h2>
  <p class="scope" data-hd="sub">관찰 항목별 참가자(한 칸 = 1명, 많은 순, 검은 줄 = 떠난 사용자와 잠재 고객 10명이 모두 겪은 항목)</p>
  <div class="floor" data-hd="body"><div class="proof" data-fig="proof"></div></div>
  <p class="cite"><span>주: 진행자가 묻기 전에 스스로 말하거나 행동으로 보인 경우만 셈. 한 사람이 여러 항목에 들어감. 출처: 인터뷰 기록(2026.10)</span><b>플로노트 리서치팀</b></p>
</section>
<section class="slide" data-id="action">
  <p class="where"><b>발견 · 핵심 행동</b><span>사용자 조사 보고 · 2026년 11월</span></p>
  <h2 class="claim" data-hd="title">핵심 행동을 마친 사람은 90일 유지율이 <em>4배</em>임</h2>
  <p class="scope" data-hd="sub">행동 여부별 90일 유지율(화면 폭 = 각 집단 100%)</p>
  <div class="floor" data-hd="body"><svg data-fig="action" viewBox="0 0 1600 570" role="img" aria-label="핵심 행동을 마친 사람 56%, 마치지 않은 사람 14%, 초대한 사람 38%, 하지 않은 사람 17%"></svg></div>
  <p class="cite"><span>주: 원래 열심히 쓰는 사람이 행동도 마쳤을 수 있어 원인으로 단정하지 않음. 실험으로 확인함. 출처: 제품 로그 5,100명(2026.11)</span><b>플로노트 리서치팀</b></p>
</section>
<section class="slide" data-id="tickets">
  <p class="where"><b>발견 · 지원 문의</b><span>사용자 조사 보고 · 2026년 11월</span></p>
  <h2 class="claim" data-hd="title">지원 문의 500건 중 <em>64%</em>가 시작과 초대에 몰림</h2>
  <p class="scope" data-hd="sub">문의 내용별 비중(화면 폭 = 문의 500건)</p>
  <div class="floor" data-hd="body"><svg data-fig="tickets" viewBox="0 0 1600 570" role="img" aria-label="시작 단계 50%, 팀원 초대 14%, 그 밖 36%"></svg></div>
  <p class="cite"><span>주: 시작 단계 250건 = 권한 설정 155건 + 시작 방법 95건. 이탈과 함께 나타난 문제이며 원인은 실험으로 확인함. 출처: 지원 문의(2026.07~09)</span><b>플로노트 리서치팀</b></p>
</section>
<section class="slide" data-id="path">
  <p class="where"><b>제안 · 설정 경로</b><span>사용자 조사 보고 · 2026년 11월</span></p>
  <h2 class="claim" data-hd="title">첫 문서까지 6.4분을 <em>1.5분</em>으로 줄이는 안을 제안함</h2>
  <p class="scope" data-hd="sub">설정 단계별 걸리는 시간(화면 폭 = 6.4분, 흰 선 = 단계 구분)</p>
  <div class="floor short" data-hd="body"><svg data-fig="path" viewBox="0 0 1600 430" role="img" aria-label="지금은 9단계 6.4분, 제안은 3단계 1.5분"></svg></div><div class="under"><div><b>9에서 3단계</b><span>나머지는 자동으로 처리하거나 첫 문서 저장 뒤로 미룸</span></div><div><b>23에서 4개</b><span>사용자가 고를 항목. 역할 하나를 고르면 경로가 정해짐</span></div></div>
  <p class="cite"><span>주: 지금은 화면 녹화 240건의 중앙값, 제안은 시제품 테스트 5명의 중앙값 1.4분을 보고 정한 목표임. 출처: 화면 녹화(2026.11)</span><b>플로노트 리서치팀</b></p>
</section>
<section class="slide" data-id="rank">
  <p class="where"><b>제안 · 우선순위</b><span>사용자 조사 보고 · 2026년 11월</span></p>
  <h2 class="claim" data-hd="title">개선안 5개 중 <em>설정 3단계</em>를 가장 먼저 함</h2>
  <p class="scope" data-hd="sub">개선안별 기대 영향(화면 폭 = 5점)과 개발 기간</p>
  <div class="floor" data-hd="body"><svg data-fig="rank" viewBox="0 0 1600 570" role="img" aria-label="설정 3단계 4.6점, 초대 화면 3.9점, 시작 안내 3.8점, 예시 문서 3.2점, 안내 메일 2.1점"></svg></div>
  <p class="cite"><span>주: 영향은 제품팀과 리서치팀이 매긴 1~5점의 평균. 시작 안내와 초대 화면은 새 설정 화면이 있어야 함. 출처: 워크숍(2026.11)</span><b>플로노트 리서치팀</b></p>
</section>
<section class="slide" data-id="goal">
  <p class="where"><b>제안 · 목표</b><span>사용자 조사 보고 · 2026년 11월</span></p>
  <h2 class="claim" data-hd="title">90일 유지율 목표는 29%이며 <em>34%</em>는 가장 좋은 경우임</h2>
  <p class="scope" data-hd="sub">핵심 행동 완료율이 18%에서 48%로 오른다고 가정한 전망(화면 폭 = 100%)</p>
  <div class="floor" data-hd="body"><svg data-fig="goal" viewBox="0 0 1600 570" role="img" aria-label="지금 22%, 낮게 잡으면 29%, 중간 32%, 가장 좋은 경우 34%"></svg></div>
  <p class="cite"><span>주: 새로 행동을 마칠 사람의 유지율을 40%, 48%, 56%로 나누어 봄. 산식은 부록에 있음. 출처: 리서치팀 추정(2026.11)</span><b>플로노트 리서치팀</b></p>
</section>
<section class="slide" data-id="trial">
  <p class="where"><b>제안 · 실험</b><span>사용자 조사 보고 · 2026년 11월</span></p>
  <h2 class="claim" data-hd="title">신규 가입자 <em>절반</em>을 대조군으로 두고 4주 동안 비교함</h2>
  <p class="scope" data-hd="sub">실험 집단과 판정 기준(화면 폭 = 100%, 2027년 1월 25일~2월 21일)</p>
  <div class="floor" data-hd="body"><svg data-fig="trial" viewBox="0 0 1600 570" role="img" aria-label="개선안 785명과 대조군 785명, 핵심 행동 완료율 30% 이상이고 대조군보다 6.5%p 이상 높으면 확대"></svg></div>
  <p class="cite"><span>주: 집단마다 785명이면 6.5%p 차이를 약 88% 확률로 가려냄(유의수준 5%). 가입자는 한 주 약 390명. 출처: 실험 설계서(2026.11)</span><b>플로노트 리서치팀</b></p>
</section>
<section class="slide" data-id="decide">
  <p class="where"><b>결정 요청</b><span>사용자 조사 보고 · 2026년 11월</span></p>
  <h2 class="claim" data-hd="title">12월 10일, 설정 3단계 착수와 <em>4명 6주</em> 투입의 승인을 요청함</h2>
  <p class="scope" data-hd="sub">승인 사항 3건과 다음 일정(2026년 12월~2027년 2월)</p>
  <div class="floor" data-hd="body"><svg data-fig="decide" viewBox="0 0 1600 570" role="img" aria-label="설정 3단계 재설계 착수, 실험 참여 50%, 2주마다 지표 보고"></svg></div>
  <p class="cite"><span>주: 2차 개선안(예시 문서, 안내 메일)은 2월 22일 판정 뒤에 다시 요청함. 출처: 제품팀 개발 계획(2026.11)</span><b>플로노트 리서치팀</b></p>
</section>
<section class="slide" data-id="sums">
  <p class="where"><b>부록 · 계산 근거</b><span>사용자 조사 보고 · 2026년 11월</span></p>
  <h2 class="claim" data-hd="title">목표 <em>29%</em>와 실험 인원의 계산 근거를 적음</h2>
  <p class="scope" data-hd="sub">90일 유지율의 구성(화면 폭 = 42%, 검은 면 = 원래 완료자, 줄무늬 = 새 완료자, 회색 = 미완료자)</p>
  <div class="floor tall" data-hd="body"><svg data-fig="sums" viewBox="0 0 1600 372" role="img" aria-label="지금 22%, 낮게 잡은 목표 29%, 중간 32%, 가장 좋은 경우 34%. 목표마다 새 완료자의 몫만 12.0, 14.4, 16.8%p로 달라짐"></svg></div>
  <div class="calc"><div><b>70%</b><h3>설정 완료율 목표</h3><span>94% × 91% × 94% = 80%<br>여기서 10%p 낮춤</span></div><div><b>785명</b><h3>집단별 실험 인원</h3><span>5,100명 ÷ 13주<br>× 4주 ÷ 2집단</span></div><div><b>41%</b><h3>6단계 이탈</h3><span>떠난 1,377명<br>÷ 들어온 3,366명</span></div><div><b>22%</b><h3>초대로 나눈 유지율</h3><span>초대함 24% × 38%<br>+ 하지 않음 76% × 17%</span></div></div>
  <p class="cite"><span>주: 새 완료자는 개선 뒤 새로 핵심 행동을 마칠 것으로 보는 30%p의 가입자임. 출처: 제품 로그, 리서치팀 추정(2026.11)</span><b>플로노트 리서치팀</b></p>
</section>
</div>
<script>
/* 장 넘김: 화살표, 스페이스, PageUp과 PageDown, Home과 End, 무대 좌우 누르기 */
(() => {
  const stage = document.querySelector('.sl-frame'), pages = [...stage.querySelectorAll('.slide')], typing = 'input, textarea, select, [contenteditable="true"]';
  let here = 0;
  window.showSlide = n => { here = Math.max(0, Math.min(pages.length - 1, n)); pages.forEach((p, i) => p.classList.toggle('active', i === here)); };
  const keys = { ArrowRight: 1, ArrowDown: 1, PageDown: 1, ' ': 1, ArrowLeft: -1, ArrowUp: -1, PageUp: -1, Home: -999, End: 999 };
  document.addEventListener('keydown', ev => {
    if (!(ev.key in keys) || ev.ctrlKey || ev.metaKey || ev.altKey || ev.target.closest?.(typing)) return;
    if (ev.key === ' ' && ev.target.closest?.('button, a')) return;
    ev.preventDefault(); showSlide(here + keys[ev.key]);
  });
  stage.addEventListener('click', ev => {
    if (ev.target.closest('.sl-fs, a, button, [role="button"], ' + typing)) return;
    const box = stage.getBoundingClientRect(); showSlide(here + (ev.clientX > box.left + box.width / 2 ? 1 : -1));
  });
})();

(() => {
/* 이 덱의 값은 모두 여기 있다. full은 화면 폭이 나타내는 양이다 */
const DATA = {
  cover: { full: 100, v: 68, unit: '%', by: '플로노트 리서치팀 · 2026년 11월', title: ['신규 사용자', '조사 보고서'], note: '가입자의 68%가 14일 안에 떠남. 인터뷰 24건과 자료 740건으로 떠나는 지점을 찾고 개선안을 제안함', key: '화면 폭 = 100%, 검은 면의 끝 = 값' },
  brief: { full: 100, unit: '%', join: '에서 ', rows: [{ name: '설정 완료율', v: 30, goal: 70 }, { name: '핵심 행동 완료율', v: 18, goal: 48 }, { name: '90일 유지율', v: 22, goal: 29 }] },
  churn: { full: 100, unit: '%', big: 1, rows: [{ name: '2025년 4분기 가입', note: '4,200명', v: 49 }, { name: '2026년 1분기 가입', note: '4,600명', v: 54 }, { name: '2026년 2분기 가입', note: '5,100명', v: 68 }] },
  /* from과 to는 0부터 센 주차의 앞과 뒤다 */
  method: { full: 5, ticks: ['1주', '2주', '3주', '4주', '5주'], rows: [{ name: '모집', note: '24명', from: 0, to: 1 }, { name: '인터뷰', note: '24건, 60분씩', from: 1, to: 3 }, { name: '분류', note: '관찰 340건', from: 2, to: 4 }, { name: '종합', note: '발견 2개', from: 3, to: 4 }, { name: '검증', note: '자료 740건', from: 4, to: 5 }] },
  people: { full: 24, unit: '명', rows: [{ name: '자주 쓰는 사용자', note: '6개월 넘게 씀', v: 8 }, { name: '일반 사용자', note: '2~5개월 씀', v: 6 }, { name: '떠난 사용자', note: '14일 안에 떠남', v: 6 }, { name: '잠재 고객', note: '체험 중이거나 경쟁 제품을 씀', v: 4 }] },
  funnel: { full: 100, unit: '%', drop: '들어온 사람의 41%가 여기서 떠남', pick: '6 권한과 공유', rows: [{ name: '1 계정 만들기', v: 100 }, { name: '2 프로필 입력', v: 94 }, { name: '3 작업공간 이름', v: 88 }, { name: '4 템플릿 고르기', v: 81 }, { name: '5 외부 도구 연동', v: 74 }, { name: '6 권한과 공유', v: 66 }, { name: '7 알림 설정', v: 39 }, { name: '8 팀원 초대', v: 35 }, { name: '9 첫 문서', v: 32 }, { name: '설정 완료', v: 30 }] },
  quote: { full: 24, v: 17, unit: '명', of: '참가자 24명 중 다음 할 일을 모른다고 답한 사람', words: ['“앱을 열었다가', '여러 번 닫았습니다.', '무엇을 해야 하는지', '알 수 없었습니다.”'], who: '가입 3일 만에 떠난 디자이너 · 인터뷰 2026년 10월' },
  proof: { all: 24, unit: '명', pick: 1, rows: [{ name: '기능 소개를 끝까지 보지 않고 닫음', note: '5장 중 2장 안에 건너뜀', n: 19 }, { name: '첫 화면에서 다음 할 일을 찾지 못함', note: '떠난 사용자와 잠재 고객 10명 모두', n: 17 }, { name: '6단계 권한 설정에서 멈춤', note: '용어를 이해하지 못함', n: 14 }, { name: '팀원 초대 메뉴를 찾지 못함', note: '안내한 뒤에야 찾음', n: 13 }, { name: '완성된 예시를 먼저 보고 싶어 함', note: '빈 문서를 어려워함', n: 11 }] },
  action: { full: 100, unit: '%', rows: [{ name: '핵심 행동을 마침', note: '첫 문서, 초대, 공유. 918명', v: 56 }, { name: '마치지 않음', note: '4,182명', v: 14 }, { name: '팀원을 초대함', note: '가입자의 24%', v: 38 }, { name: '초대하지 않음', note: '가입자의 76%', v: 17 }] },
  tickets: { full: 100, unit: '%', stack: 1, rows: [{ name: '시작 단계', note: '권한 설정과 시작 방법, 250건', v: 50 }, { name: '팀원 초대', note: '초대 방법, 70건', v: 14 }, { name: '그 밖', note: '연동 오류, 결제, 기타 180건', v: 36, rest: 1 }] },
  path: { full: 6.4, unit: '분', rows: [{ name: '지금 9단계', cuts: [0.3, 0.6, 0.4, 0.7, 1.1, 1.4, 0.5, 0.6, 0.8] }, { name: '제안 3단계', cuts: [0.3, 0.5, 0.7] }] },
  rank: { full: 5, unit: '점', inside: true, rows: [{ name: '설정 3단계 재설계', note: '6주, 근거 14명', v: 4.6 }, { name: '저장 직후 초대 화면', note: '1주, 근거 13명', v: 3.9 }, { name: '역할별 시작 안내', note: '2주, 근거 17명', v: 3.8 }, { name: '예시 문서 먼저 보기', note: '2.5주, 근거 11명', v: 3.2 }, { name: '7일 안내 메일', note: '1주, 근거 9명', v: 2.1 }] },
  goal: { full: 100, unit: '%', rows: [{ name: '지금', note: '2026년 2분기 가입', v: 22 }, { name: '낮게 잡은 목표', note: '새 완료자 40% 유지', v: 29 }, { name: '중간', note: '48% 유지', v: 32 }, { name: '가장 좋은 경우', note: '56% 유지', v: 34 }] },
  trial: { full: 100, unit: '%', rows: [{ name: '개선안을 볼 집단', note: '785명. 나머지 785명은 대조군', v: 50 }, { name: '지금 핵심 행동 완료율', note: '대조군에서 예상하는 값', v: 18 }, { name: '확대하는 기준', note: '30% 이상이고 대조군보다 6.5%p 이상 높음', v: 30 }] },
  decide: { cut: 0.5, asks: [['설정 3단계 재설계 착수', '디자이너 1명, 개발자 3명, 6주'], ['신규 가입자 절반 실험', '1월 25일부터 4주'], ['2주마다 지표 보고', '완료율과 첫 문서까지 걸린 시간']], steps: [['12월 10일', '제품 회의에서 결정'], ['12월 14일', '개발 착수'], ['1월 25일', '실험 시작'], ['2월 22일', '판정, 미달이면 중단']] },
  /* parts는 [집단의 비율, 그 집단의 유지율]이다. 차례대로 원래 완료자, 새 완료자, 미완료자. 없는 집단은 null */
  sums: { full: 42, unit: '%', gain: '%p', rows: [{ name: '지금', parts: [[18, 56], null, [82, 14]] }, { name: '낮게 잡은 목표', parts: [[18, 56], [30, 40], [52, 14]] }, { name: '중간', parts: [[18, 56], [30, 48], [52, 14]] }, { name: '가장 좋은 경우', parts: [[18, 56], [30, 56], [52, 14]] }] },
};
const SVGNS = 'http://www.w3.org/2000/svg';
/* 도형 하나를 그려 host에 넣는다 */
const put = (host, name, attrs = {}, words) => { const node = document.createElementNS(SVGNS, name); for (const k in attrs) if (attrs[k] != null) node.setAttribute(k, attrs[k]); if (words != null) node.textContent = words; host.append(node); return node; };
/* 글자 폭 어림값. 자리를 넘는지 볼 때 쓴다 */
/* 한자와 가나. 폭을 1로 센다 */
const CJK = /[\u3000-\u9fff\uf900-\ufaff\uff00-\uff60]/, LOCALE = document.documentElement.lang || 'ko';
/* 줄을 나눌 토막. 빈칸이 없는 일본어와 중국어는 낱말로 나누고, 구두점과 숫자 뒤의 단위는 앞 토막에 붙인다. 빈칸은 토막 앞에 남으므로 빈 글자로 잇는다 */
const pieces = text => { const t = String(text ?? ''); if (!CJK.test(t) || !Intl.Segmenter) return t.split(/(?= )/); return [...new Intl.Segmenter(LOCALE, { granularity: 'word' }).segment(t)].reduce((out, { segment: s }) => { const p = out.at(-1); if (p != null && (/^\s+$/.test(p) || /[0-9０-９「『（(［$¥£€]$/.test(p) || /^[、。，．！？!?」』）)\]％%：:；;・…ー,.]/.test(s))) out[out.length - 1] = p + s; else out.push(s); return out; }, []); };
/* 숫자에 단위를 붙인다. 단위는 숫자 뒤에 붙고, 앞에 올 말이 있으면 '$#M'처럼 숫자 자리를 #으로 적는다. 음수와 증가 부호는 그 앞에 선다. caption은 단위만 따로 적을 때 쓴다 */
const joined = (n, unit) => { const u = String(unit ?? ''), at = u.indexOf('#'); return at < 0 ? n + u : String(n).replace(/^[+-]?/, m => m + u.slice(0, at)) + u.slice(at + 1); }, caption = unit => String(unit ?? '').replace('#', '').trim();
const broad = (words, size) => [...String(words)].reduce((sum, c) => sum + (CJK.test(c) ? 1 : /[가-힣]/.test(c) ? 0.87 : /[0-9A-Z%+]/.test(c) ? 0.63 : /[ .,·:()]/.test(c) ? 0.3 : 0.6), 0) * size;
/* 글 한 줄. o.w 굵기, o.c 색, o.a 정렬(l, m, r) */
const say = (host, x, y, words, size = 18, o = {}) => put(host, 'text', { x, y, 'font-size': size, 'font-weight': o.w || 600, fill: o.c || 'currentColor', 'text-anchor': { l: 'start', m: 'middle', r: 'end' }[o.a || 'l'], 'letter-spacing': size > 34 ? '-0.03em' : null }, words);
/* 폭에 맞춰 줄을 나눈 글. 쓴 줄 수를 돌려준다 */
const tell = (host, x, y, words, size, room, o = {}) => { const rows = ['']; pieces(words).forEach(w => { const last = rows.length - 1, next = rows[last] ? rows[last] + w : w.trimStart(); if (rows[last] && broad(next, size) > room) rows.push(w.trimStart()); else rows[last] = next; }); rows.forEach((r, i) => say(host, x, y + i * size * (o.lh || 1.4), r, size, o)); return rows.length; };
/* 그림에 스스로 쓰는 낱말. 바꾸려면 DATA.words에 같은 이름으로 적는다 */
const WORDS = { none: '자료 없음', same: '같음', goal: '목표', period: '기간', nth: '번은 ', ...DATA.words }, NODATA = WORDS.none, none = v => v == null || v === '' || !Number.isFinite(+v);
/* 단위는 숫자가 있을 때만 붙인다 */
const amount = (v, unit = '') => none(v) ? NODATA : joined(comma(v), unit);
/* 적은 소수는 반올림하지 않고 그대로 보인다. 6자리는 더하기에서 생기는 오차만 지운다 */
const comma = v => none(v) ? NODATA : (Math.round(v * 1e6) / 1e6 || 0).toLocaleString(LOCALE, { maximumFractionDigits: 6 });
/* 자리에 맞춰 줄인 글자 크기. 16보다 작아지지 않는다 */
const snug = (words, room, size) => Math.min(size, Math.max(16, room / (broad(words, 1.04) || 1)));
const signed = v => none(v) ? NODATA : Math.round(v * 1e6) === 0 ? WORDS.same : (v > 0 ? '+' : '-') + comma(Math.abs(v));
/* 빈 값은 더하지 않는다 */
const total = list => list.reduce((a, b) => a + (none(b) ? 0 : b), 0), most = (list, low = 0) => Math.max(low, ...list.filter(v => !none(v)));
/* DATA에 값이 있고 그림 자리가 있을 때만 그린다. 한 장이 잘못돼도 나머지 장은 그려진다 */
const scene = (id, draw) => { const host = document.querySelector(`[data-fig="${id}"]`); if (!host || !DATA[id]) return; try { draw(host, DATA[id], ...(host.viewBox ? [host.viewBox.baseVal.width, host.viewBox.baseVal.height] : [])); } catch (err) { console.warn(id, err.message); } };

const INK = 'var(--ink)', PAPER = 'var(--paper)', G1 = 'var(--grey-1)', G2 = 'var(--grey-2)', G3 = 'var(--grey-3)', EDGE = 96;
let made = 0;
/* 가로 띠. 검은 면은 a에서 b까지다. 돌려준 함수로 쓴 글자는 검은 면 위에서 희고 흰 면 위에서 검다 */
function band(g, y, h, a, b, W = 1600) {
  const id = `edge-${++made}`, l = Math.max(0, a), r = Math.min(W, Math.max(l, b)); if (r > l) put(g, 'rect', { x: l, y, width: r - l, height: h, fill: INK });
  /* 글자 색을 경계에서 딱 끊어 바꾸는 그라데이션. 글자는 한 번만 쓴다 */
  const tint = (key, dark, light) => { const f = put(g, 'linearGradient', { id: id + key, gradientUnits: 'userSpaceOnUse', x1: 0, y1: 0, x2: W, y2: 0 }); [[0, light], [l, light], [l, dark], [r, dark], [r, light], [W, light]].forEach(([x, c]) => put(f, 'stop', { offset: x / W, style: `stop-color: ${c}` })); };
  tint('n', PAPER, INK); tint('s', G3, G1);
  const write = (x, yy, t, size, o = {}) => say(g, x, yy, t, size, { ...o, c: `url(#${id}${o.soft ? 's' : 'n'})` });
  write.tint = `url(#${id}n)`; return write;
}
const shown = amount;
/* 오른쪽 여백을 넘지 않는지 볼 때 쓰는 넉넉한 폭. %는 숫자보다 넓다 */
const reach = (words, size) => broad(words, size) * (/%\s?p/.test(words) ? 1.3 : /[가-힣].*[가-힣]|[A-Za-z]{3}/.test(words) || CJK.test(words) ? 1.06 : 0.95);
/* 화면을 나누는 자리. 값이나 전체를 모르면 나누지 않는다 */
const split = (v, full, w) => none(v) || !(full > 0) ? 0 : Math.min(1, Math.max(0, v / full)) * w;
/* 폭이 len인 작은 글을 [a, b] 검은 면의 한쪽에 통째로 둘 자리. 왼쪽 여백에서 경계에 걸리면 검은 면 안으로, 거기도 좁으면 -1을 돌려주어 면의 오른쪽으로 보낸다 */
const side = (len, a, b, x = EDGE) => { const over = c => x < c && x + len + 14 > c; if (!over(a) && !over(b)) return x; return a + 24 >= x && a + len + 40 <= b ? a + 24 : -1; };
/* 이름은 왼쪽 여백에서 시작하고 숫자는 경계를 가운데 두고 선다. 이름과 겹치면 숫자를 이름 뒤로 민다 */
function rows(g, d, w, h, o = {}) {
  const n = d.rows.length, row = h / n, top = most([d.full, ...d.rows.flatMap(r => [Math.abs(r.v || 0), r.goal])]) / (!(d.full > 0) && d.rows.some(r => r.goal > 0) ? 0.55 : 1) || 1, X = v => v / top * w, full = Math.min(o.size || 100, row * 0.62), nm = Math.max(16, Math.min(30, row * 0.42)), nt = Math.max(16, Math.min(21, row * 0.34));
  /* 목표가 있는 줄은 숫자를 가장 긴 막대 뒤의 한 선에서 시작한다. 자리가 모자라면 조금 줄이고, 40보다 작아지면 줄마다 따로 둔다 */
  const goalText = r => none(r.v) ? `${NODATA}, ${d.goalName || WORDS.goal} ${shown(r.goal, d.unit)}` : `${shown(r.v, d.unit)}${d.join}${shown(r.goal, d.unit)}`, spread = t => broad(t, 1) + (t.match(/%/g) || []).length * 0.3, aims = d.rows.filter(r => r.goal != null), start = Math.max(700, ...aims.map(r => Math.max(X(r.goal || 0), X(Math.max(0, r.v || 0))) + 28)), even = aims.length ? Math.min(58, row * 0.5, ...aims.map(r => (w - EDGE - start) / spread(goalText(r)))) : 0, lined = even >= 40;
  d.rows.forEach((r, i) => {
    const y = i * row, blank = none(r.v), v = blank ? 0 : r.v, size = blank ? Math.min(44, full) : full, cut = X(Math.max(0, v)); if (blank && r.goal > 0) put(g, 'rect', { x: X(r.goal) - 6, y, width: 6, height: row, fill: INK }); else if (r.goal > v) for (let k = cut; k < X(r.goal); k += 14) put(g, 'rect', { x: k, y, width: Math.min(6, X(r.goal) - k), height: row, fill: INK }); if (v < 0) for (let k = 0; k < X(-v); k += 14) put(g, 'rect', { x: k, y, width: 6, height: row * 0.2, fill: G2 });
    const ink = band(g, y, row, 0, cut); /* 목표가 지금보다 낮으면 줄일 몫을 검은 면 안의 흰 줄무늬로 보인다 */ if (!none(r.goal) && !blank && r.goal < v) for (let k = Math.max(0, X(r.goal)); k < cut; k += 14) put(g, 'rect', { x: k, y, width: Math.min(6, cut - k), height: row, fill: PAPER }); const words = r.goal != null ? '' : shown(r.v, d.unit), thin = row < 74, nw = thin && r.note ? broad(r.name, nm) + 16 + broad(r.note, nt) : Math.max(broad(r.name, nm), r.note ? broad(r.note, nt) : 0), my = y + row / 2, sw = broad(words, size) * 0.95; let at = 0;
    if (r.goal != null) { const t = goalText(r), big = lined ? even : Math.min(blank ? 40 : 58, row * 0.5); const end = Math.max(X(r.goal || 0), cut), tw = broad(t, big) + (t.match(/%/g) || []).length * big * 0.3, x = lined ? start : Math.min(w - EDGE - tw, Math.max(end + 40, 700)), gate = blank ? (r.goal > 0 ? X(r.goal) - 6 : 0) : cut, fit = gate > EDGE && EDGE + broad(r.name, 28) + 14 > gate ? (gate - EDGE - 14) / broad(r.name, 1) : 28;
      /* 이름이 경계에 걸리면 조금 줄여 검은 면 안에 두고, 그래도 넘치면 값 위로 옮긴다 */
      if (fit >= 20) ink(EDGE, y + Math.min(46, row * 0.4), r.name, fit, { w: 800 }); else say(g, Math.max(end + 40, Math.min(x, w - EDGE - broad(r.name, 24))), y + Math.min(34, row * 0.27), r.name, snug(r.name, w - EDGE - end - 40, 24), { w: 800, c: INK });
      /* 오른쪽에 자리가 없으면 검은 면 안에, 거기도 좁으면 줄무늬 위에 흰 바탕을 깔고 쓴다 */
      if (x >= end + 8 && x + tw <= w - EDGE + 1) say(g, x, my + 22, t, big, { w: 900, c: INK }); else if (Math.min(cut, r.goal < v ? X(r.goal) : cut) - 40 - tw > EDGE) ink(Math.min(cut, r.goal < v ? X(r.goal) : cut) - 40, my + 22, t, big, { w: 900, a: 'r' }); else { put(g, 'rect', { x: w - EDGE - tw - 20, y: my + 22 - big * 0.95, width: tw + 40, height: big * 1.25, fill: PAPER }); say(g, w - EDGE, my + 22, t, big, { w: 900, c: INK, a: 'r' }); } }
    else {
      /* 경계가 가르는 것은 큰 숫자 하나다. 이름, 설명, 60보다 작은 숫자는 한쪽에 통째로 둔다 */
      const at0 = side(nw, 0, cut), left = at0 >= 0, much = reach(words, size), span = broad(words, size) * 1.06 + (words.match(/%/g) || []).length * size * 0.3, low = left ? EDGE + nw + 36 : EDGE, whole = size < 60 || cut < EDGE;
      let x = Math.max(low, Math.min(w - EDGE - (whole ? span : much), whole ? (cut + 18 + span <= w - EDGE || cut < low + span + 18 ? Math.max(cut + 18, low) : cut - 18 - span) : cut - sw / 2)); if (!left && !whole) x = Math.max(EDGE, cut - sw / 2);
      /* inside: 줄이 많아 갈린 숫자가 늦게 읽히는 장은 숫자를 검은 면 안쪽 끝에 통째로 둔다 */
      const held = d.inside && left && !whole && cut - 28 - span >= low; at = x = held ? cut - 28 - span : x; if (held) ink(cut - 28, my + size * 0.36, words, size, { w: 900, a: 'r' }); else ink(x, my + size * 0.36, words, size, { w: 900 });
      const nx = left ? at0 : Math.max(cut, x + span) + 28, room = w - EDGE - nx, f = left ? 1 : Math.min(1, room / (nw * 1.04)), s1 = Math.max(16, nm * f), s2 = Math.max(16, nt * f);
      ink(nx, my + (r.note && !thin ? -2 : nm * 0.36), r.name, s1, { w: 800 }); if (r.note) ink(thin ? nx + broad(r.name, s1) + 16 : nx, thin ? my + nm * 0.36 : my + nt + 8, r.note, s2, { soft: 1 });
    }
    if (d.pick === r.name && !blank && d.drop) { const x = Math.max(cut + 24, at + broad(words, size) * 1.12 + 26); if (x + broad(d.drop, 24) <= w - EDGE) say(g, x, my + 9, d.drop, 24, { w: 800, c: INK }); else { const s = snug(d.drop, at - EDGE - nw - 40, 24); ink(at - 20, my + 9, d.drop, s, { w: 800, a: 'r' }); } }
    if (i || o.head) put(g, 'path', { d: `M0 ${y}H${w}`, stroke: v ? G2 : INK, 'stroke-width': 1.5 });
  });
  if (d.full > 0 && top > d.full) { const x = X(d.full); put(g, 'path', { d: `M${x} 0V${h}`, stroke: G2, 'stroke-width': 3, 'stroke-dasharray': '10 8' }); }
}
['brief', 'churn', 'people', 'funnel', 'action', 'rank', 'goal', 'trial'].forEach(id => scene(id, (g, d, w, h) => rows(g, d, w, h, { size: d.big ? 150 : 100 })));

scene('cover', (g, d, w, h) => {
  const cut = split(d.v, d.full, w), ink = band(g, 0, h, 0, cut), num = shown(d.v, d.unit), step = Math.min(118, 236 / d.title.length); ink(EDGE, 88, d.by, 21, { w: 700 }); d.title.forEach((t, i) => ink(EDGE, 230 - (118 - step) + i * step, t, step * 112 / 118, { w: 900 }));
  const s = none(d.v) ? 130 : Math.min(380, (w - 620) / (broad(num, 1) * 1.12)), sw = broad(num, s) * 1.12; const far = broad(num, s) + (/%/.test(num) ? s * 0.3 : 0); ink(Math.max(560, Math.min(w - Math.max(sw, far + 40) - 30, cut - sw * 0.5)), h - 100, num, s, { w: 900 }); /* 작은 글은 검은 면이나 흰 면 한쪽에만 둔다 */ const room = cut > EDGE && cut < EDGE + 590 ? cut - EDGE - 30 : 560, x = room < 240 ? cut + 30 : EDGE, n = tell(g, x, 420, d.note, 24, room < 240 ? 560 : room, { w: 650, c: ink.tint }), ky = room < 240 ? 420 + n * 34 + 30 : h - 102; if (room >= 240) put(g, 'path', { d: `M${EDGE} ${h - 140}h${Math.min(400, room)}`, stroke: G1, 'stroke-width': 2 }); tell(g, x, ky, d.key, 21, room < 240 ? 560 : Math.min(420, room), { w: 700, c: ink.tint });
});
scene('quote', (g, d, w, h) => {
  const cut = split(d.v, d.full, w), ink = band(g, 0, h, 0, cut), step = Math.min(118, 472 / d.words.length); d.words.forEach((t, i) => ink(EDGE, 190 - (118 - step) + i * step, t, Math.min(step * 112 / 118, 1380 / Math.max(...d.words.map(x => broad(x, 1)))), { w: 900 })); const room = cut > EDGE && cut < EDGE + 590 ? cut - EDGE - 30 : 560, sx = room < 240 ? cut + 30 : EDGE, wl = broad(d.who, 24) * 1.04; ink(cut > EDGE && EDGE + wl + 14 > cut ? (cut + 30 + wl <= w - EDGE ? cut + 30 : EDGE) : EDGE, 620, d.who, cut > EDGE && EDGE + wl + 14 > cut && cut + 30 + wl > w - EDGE ? snug(d.who, cut - EDGE - 20, 24) : 24, { soft: 1 });
  const num = shown(d.v, d.unit), sw = broad(num, 150); ink(Math.max(sx + (room < 240 ? 470 : 580), Math.min(w - EDGE - broad(num, none(d.v) ? 80 : 170) * 1.13, cut - sw / 2)), h - 70, num, none(d.v) ? 80 : 170, { w: 900 }); tell(g, sx, h - 116, d.of, room < 560 ? 22 : 26, room < 240 ? 440 : room, { w: 750, c: ink.tint });
});
scene('method', (g, d, w, h) => {
  const head = 44, row = (h - head) / d.rows.length, full = d.full || d.ticks.length, X = v => v / full * w; d.ticks.forEach((t, i) => say(g, X(i) + 20, 28, t, 22, { w: 800, c: INK }));
  d.rows.forEach((r, i) => { const y = head + i * row, open = none(r.from) || none(r.to), a = open ? EDGE - 24 : X(r.from), ink = band(g, y, row, a, open ? a : X(r.to)), late = !open && (r.from / full > 0.7 || (Math.max(X(r.to), a + 24 + broad(r.name, 40)) + 24 + broad(r.note, 26) > w - EDGE && a - 48 - broad(r.note, 26) > 0)), far = open ? a : X(r.to), ns = open ? 40 : Math.min(40, (far - a - 40) / broad(r.name, 1)), out = ns < 22, nx = out && !late ? far + 24 : a + 24, fs = out ? 30 : ns, x = late ? a - 24 : out ? nx + broad(r.name, fs) + 28 : Math.max(open ? 0 : far, a + 24 + broad(r.name, fs)) + 24, put2 = late ? 'r' : 'l'; /* 이름이 면보다 길면 줄이고, 그래도 길면 면의 오른쪽에 쓴다 */ if (out && late) ink(a - 24, y + row / 2 - 8, r.name, 28, { w: 900, a: 'r' }); else ink(nx, y + row / 2 + 14, r.name, fs, { w: 900 }); ink(x, y + row / 2 + (out && late ? 28 : 9), open ? `${r.note}, ${WORDS.period} ${NODATA}` : r.note, 26, { w: 700, a: put2 }); put(g, 'path', { d: `M0 ${y}H${w}`, stroke: G2, 'stroke-width': 1.5 }); });
  d.ticks.forEach((t, i) => i && put(g, 'path', { d: `M${X(i)} 0V${h}`, stroke: G2, 'stroke-width': 1.5, 'stroke-dasharray': '5 6' }));
});
scene('proof', (host, d) => { host.innerHTML = d.rows.map((r, i) => `<div class="${i === d.pick ? 'hot' : ''}"><h3>${r.name}<small>${r.note || ''}</small></h3>${d.all > 0 && !none(r.n) ? `<i class="ev" style="--t: ${d.all}; --n: ${(v => +(Math.floor(v) + v % 1 * 0.8).toFixed(3))(Math.max(0, Math.min(d.all, r.n)))}"></i>` : '<i></i>'}<b style="white-space: nowrap${none(r.n) ? '; font-size: 1.4cqw' : `; font-size: ${Math.min(2.6, 9.6 / broad(amount(r.n, d.unit), 1)).toFixed(2)}cqw`}">${amount(r.n, d.unit)}</b></div>`).join(''); });
/* 쌓은 비중: 앞 항목이 끝난 자리에서 다음 검은 면이 시작한다 */
scene('tickets', (g, d, w, h) => { const row = h / d.rows.length, full = Math.max(d.full || 0, total(d.rows.map(r => r.v))) || 1; let at = 0; d.rows.forEach((r, i) => { const a = at / full * w, b = (at += r.v || 0) / full * w, y = i * row, ink = band(g, y, row, r.rest ? 0 : a, r.rest ? 0 : b), nw = Math.max(broad(r.name, 34), broad(r.note || '', 21)), spot = r.rest ? EDGE : side(nw, a, b), s = none(r.v) ? 48 : Math.min(120, row * 0.7), t = shown(r.v, d.unit), sw = broad(t, s); if (r.rest) for (let k = a; k < b; k += 14) put(g, 'rect', { x: k, y, width: 3, height: row, fill: G2 }); const x = Math.min(w - EDGE - reach(t, s), Math.max(spot < 0 ? EDGE : spot + Math.min(420, nw + 40), r.rest ? a - sw * 1.12 - 30 : b - sw / 2)), left = spot >= 0 ? spot : x + reach(t, s) * 1.06 + (t.match(/%/g) || []).length * s * 0.3 + 28 + nw <= w - EDGE ? Math.max(b, x + reach(t, s) * 1.06 + (t.match(/%/g) || []).length * s * 0.3) + 28 : EDGE; ink(left, y + row / 2, r.name, 34, { w: 850 }); if (r.note) ink(left, y + row / 2 + 34, r.note, 21, { soft: 1 }); ink(x, y + row / 2 + s * 0.35, t, s, { w: 900 }); put(g, 'path', { d: `M0 ${y}H${w}`, stroke: G2, 'stroke-width': 1.5 }); }); });
scene('path', (g, d, w, h) => { const row = h / d.rows.length, top = most([d.full, ...d.rows.map(r => total(r.cuts))]) || 1, slim = Math.min(1, row / 200); d.rows.forEach((r, i) => { const y = i * row, sum = total(r.cuts), cut = sum / top * w, ink = band(g, y, row, 0, cut); const lost = r.cuts.flatMap((c, k) => none(c) ? [k + 1] : []), all = lost.length === r.cuts.length, name = lost.length && !all ? `${r.name}, ${lost.join('·')}${WORDS.nth}${NODATA}` : r.name; let at = 0; const lines = []; r.cuts.forEach((c, k) => { if (none(c)) return; const x = at / top * w; if (k) lines.push(x); if (c / top * w >= 26) say(g, x + (c / top * w < 40 ? 6 : 14), y + 34, String(k + 1), 24, { w: 800, c: G3 }); at += Math.max(0, c); }); const t = shown(all ? null : sum, d.unit), big = all ? 50 : 130 * slim, sw = broad(t, big), nm = Math.max(20, 34 * slim); const whole = side(broad(name, nm), 0, cut) >= 0, x = Math.min(w - EDGE - Math.max(sw, reach(t, big)), Math.max(whole ? EDGE + broad(name, nm) + 50 : EDGE, cut - sw / 2)); const nx = whole ? EDGE : Math.max(cut, x + reach(t, big) * 1.05) + 28;
  /* 단계 구분선은 이름과 숫자가 있는 구간에서 끊는다 */
  const gaps = [[nx, nx + broad(name, nm) * 1.06, y + row - 30 * slim, nm], [x, x + reach(t, big) * 1.06, y + row - 40 * slim, big]]; lines.forEach(lx => { const hit = gaps.find(([a, b]) => lx > a - 12 && lx < b + 12), seg = hit ? `M${lx} ${y}V${hit[2] - hit[3] * 0.78 - 10}M${lx} ${hit[2] + 12}V${y + row}` : `M${lx} ${y}V${y + row}`; put(g, 'path', { d: seg, stroke: PAPER, 'stroke-width': 3, fill: 'none' }); });
  ink(nx, y + row - 30 * slim, name, nm, { w: 850 }); ink(x, y + row - 40 * slim, t, big, { w: 900 }); }); });
/* 합산 근거: 집단의 비율 × 유지율이 면의 폭이다. 세 면을 이은 끝이 전체 유지율이다 */
scene('sums', (g, d, w, h) => { const row = h / d.rows.length, part = p => p && !none(p[0]) && !none(p[1]) ? p[0] * p[1] / 100 : 0, sum = r => total(r.parts.map(part)), top = most([d.full, ...d.rows.map(sum)]) || 1; d.rows.forEach((r, i) => { const y = i * row, my = y + row / 2; let at = 0;
  r.parts.forEach((p, k) => { const v = part(p), a = at / top * w, b = (at += v) / top * w, x = k ? a + 20 : EDGE, words = p ? `${p[0]}% × ${p[1]}% = ${joined(v.toFixed(1), d.gain)}` : ''; if (!v) return;
    if (k === 0) { const ink = band(g, y, row, a, b); ink(EDGE, my - 4, r.name, 28, { w: 850 }); ink(EDGE, my + 26, words, 20, { soft: 1 }); return; }
    if (k === 1) { for (let q = a; q < b; q += 14) put(g, 'rect', { x: q, y, width: Math.min(6, b - q), height: row, fill: INK }); } else put(g, 'rect', { x: a, y, width: b - a, height: row, fill: G3 });
    const len = broad(words, 20) * 1.08; if (b - a < len + 44) return; if (k === 1) put(g, 'rect', { x: x - 2, y: my - 20, width: len + 30, height: 40, fill: PAPER }); say(g, x + 6, my + 7, words, 20, { w: 750, c: INK }); });
  const t = r.parts.some(p => p && (none(p[0]) || none(p[1]))) ? NODATA : joined(Math.round(sum(r)), d.unit); say(g, at / top * w + 24, my + 26, t, t === NODATA ? 34 : 72, { w: 900, c: INK }); if (i) put(g, 'path', { d: `M0 ${y}H${w}`, stroke: G2, 'stroke-width': 1.5 }); }); });
scene('decide', (g, d, w, h) => {
  const cut = (d.cut || 0.5) * w; band(g, 0, h, 0, cut); d.asks.forEach((a, i) => { const y = i * h / d.asks.length; if (i) put(g, 'path', { d: `M${EDGE} ${y}H${cut - 60}`, stroke: G1, 'stroke-width': 1.5 }); say(g, EDGE, y + 104, String(i + 1), 72, { w: 900, c: PAPER }); say(g, EDGE + 90, y + 88, a[0], snug(a[0], cut - EDGE - 130, 38), { w: 850, c: PAPER }); say(g, EDGE + 90, y + 128, a[1], snug(a[1], cut - EDGE - 130, 24), { c: G3 }); });
  d.steps.forEach((s, i) => { const y = i * h / d.steps.length; if (i) put(g, 'path', { d: `M${cut + 70} ${y}H${w - EDGE}`, stroke: G3, 'stroke-width': 2 }); /* 날짜와 할 일이 한 줄에 들어가지 않으면 두 줄로 쓴다 */ const x = Math.max(cut + 320, cut + 94 + broad(s[0], 42) * 1.04), one = x + broad(s[1], 28) * 1.04 <= w - EDGE; say(g, cut + 70, y + (one ? 86 : 62), s[0], snug(s[0], w - EDGE - cut - 70, 42), { w: 900, c: INK }); say(g, one ? x : cut + 70, y + (one ? 82 : 102), s[1], one ? 28 : snug(s[1], w - EDGE - cut - 70, 28), { w: 700, c: INK }); });
});
/* 마지막 손질. 도형이 글자를 덮으면 글자를 위로 올리고, 선이 글자를 지나가면 바탕색 판을 깔고, 바탕과 글자색이 비슷하면 그림에 쓴 색 가운데 가장 잘 보이는 색으로 바꾼다. 문제가 없는 글자는 건드리지 않는다 */
const settle = svg => {
  const view = getComputedStyle(svg), rgb = s => { const m = /^rgb/.test(s) && s.match(/[\d.]+/g); return m ? [+m[0], +m[1], +m[2], m[3] === undefined ? 1 : +m[3]] : null; };
  const light = c => { const f = v => (v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]); }, gapOf = (a, b) => { const p = light(a), q = light(b); return (Math.max(p, q) + 0.05) / (Math.min(p, q) + 0.05); };
  const mix = (top, a, under) => [0, 1, 2].map(i => top[i] * a + under[i] * (1 - a)); let floor = [255, 255, 255]; for (let n = svg; n && n.nodeType === 1; n = n.parentElement) { const c = rgb(getComputedStyle(n).backgroundColor); if (c && c[3] > 0.9) { floor = c.slice(0, 3); break; } }
  const items = [...svg.querySelectorAll('rect,path,line,polyline,polygon,circle,ellipse,text')].filter(e => !e.closest('defs,symbol,pattern,clipPath,mask') && !(e.ownerSVGElement !== svg)).map(e => { const c = getComputedStyle(e); let see = 1; for (let n = e; n !== svg; n = n.parentElement) see *= +getComputedStyle(n).opacity; const box = e.getBBox(), wide = parseFloat(c.strokeWidth) || 0, text = e.tagName === 'text', bare = c.fill === 'none' || +c.fillOpacity * see < 0.1 || e.tagName === 'line', hair = e.tagName === 'rect' && Math.min(box.width, box.height) <= 4 && Math.max(box.width, box.height) > 24; return { e, c, see, box, text, hair, line: !text && see > 0.1 && ((c.stroke !== 'none' && bare && wide < 12) || hair), fill: !text && !bare && !hair, moved: e.closest('[transform]') && svg.contains(e.closest('[transform]')) }; });
  const shade = (o, x, y) => { const c = rgb(o.c.fill); if (c) return [c, c[3]]; const id = (o.c.fill.match(/#([^")]+)/) || [])[1], g = id && svg.querySelector('[id="' + id + '"]'); if (!g || g.tagName !== 'linearGradient') return null; const own = g.getAttribute('gradientUnits') !== 'userSpaceOnUse', at = (k, d) => { const v = parseFloat(g.getAttribute(k) ?? d); return v; }, X = v => own ? o.box.x + v * o.box.width : v, Y = v => own ? o.box.y + v * o.box.height : v, x1 = X(at('x1', 0)), y1 = Y(at('y1', 0)), x2 = X(at('x2', 1)), y2 = Y(at('y2', 0)), t = Math.max(0, Math.min(1, ((x - x1) * (x2 - x1) + (y - y1) * (y2 - y1)) / ((x2 - x1) ** 2 + (y2 - y1) ** 2 || 1))), stops = [...g.children].map(s => { const c = getComputedStyle(s), v = rgb(c.stopColor) || [128, 128, 128, 1]; return [parseFloat(s.getAttribute('offset')) || 0, v, +c.stopOpacity * v[3]]; }), b = Math.max(1, stops.findIndex(s => s[0] >= t)), p = stops[b - 1], q = stops[b] || p, r = Math.max(0, Math.min(1, (t - p[0]) / (q[0] - p[0] || 1))); return [mix(q[1], r, p[1]), p[2] + (q[2] - p[2]) * r]; };
  const spot = new DOMPoint(), inside = (o, x, y) => { const b = o.box; if (o.moved || x < b.x || x > b.x + b.width || y < b.y || y > b.y + b.height) return false; if (o.e.tagName === 'rect') return true; spot.x = x; spot.y = y; try { return o.e.isPointInFill(spot); } catch { return false; } };
  const under = (upto, x, y) => { let c = floor; for (let i = 0; i < upto; i++) { const o = items[i]; if (!o.fill || !inside(o, x, y)) continue; const s = shade(o, x, y); if (s) c = mix(s[0], s[1] * o.see * +o.c.fillOpacity, c); } return c; };
  const inks = [...new Set([view.color, ...items.filter(o => o.text).map(o => o.c.fill), 'rgb(255, 255, 255)'])].filter(rgb);
  const late = [], tidy = (o, me) => {
    if (!o.text || o.moved || !o.box.width || (o.c.paintOrder.startsWith('stroke') && o.c.stroke !== 'none')) return; for (let n = o.e; n !== svg; n = n.parentElement) if (getComputedStyle(n).mixBlendMode !== 'normal' || n.hasAttribute('clip-path')) return;
    const size = parseFloat(o.c.fontSize), mid = o.box.y + o.box.height / 2, L = o.box.x + 1, R = L + o.box.width - 2, T = mid - size * 0.33, B = mid + size * 0.35;
    const over = items.filter((q, i) => i > me && q.fill && q.see * +q.c.fillOpacity > 0.8); if (over.length && !o.e.parentNode.closest('[transform]')) { let n = 0; for (let a = 0; a <= 12; a++) if (over.some(q => inside(q, L + (R - L) * a / 12, mid))) n++; if (n > 3) { const ink = o.c.fill; svg.append(o.e); o.e.style.fill = ink; items.push(...items.splice(me, 1)); return late.push(o); } }
    const cross = items.filter((q, i) => { const b = q.box; if (!q.line || q.moved || b.x > R || b.x + b.width < L || b.y > B || b.y + b.height < T) return false; const pts = []; if (q.hair) { const flat = b.width > b.height; for (let k = 0; k <= (flat ? b.width : b.height); k += 2) pts.push(flat ? [b.x + k, b.y + b.height / 2] : [b.x + b.width / 2, b.y + k]); } else { const len = q.e.getTotalLength(), step = Math.max(2, len / 2500); for (let k = 0; k <= len; k += step) { const p = q.e.getPointAtLength(k); pts.push([p.x, p.y]); } }
      const hit = pts.filter(([x, y]) => x > L && x < R && y > T && y < B && !items.some((z, j) => z.fill && j > i && j < me && z.see * +z.c.fillOpacity > 0.8 && inside(z, x, y))); if (!hit.length) return false; const xs = hit.map(p => p[0]), ys = hit.map(p => p[1]); return Math.max(...xs) - Math.min(...xs) > Math.min(12, (R - L) * 0.28) || Math.max(...ys) - Math.min(...ys) > (B - T) * 0.4; });
    let spots = []; for (let a = 0; a <= 12; a++) for (const k of [0, 0.25, 0.5, 0.75, 1]) spots.push(under(me, L + (R - L) * a / 12, T + (B - T) * k));
    const need = (size >= 24 || (size >= 18.6 && +o.c.fontWeight >= 700) ? 3 : 4.5), own = rgb(o.c.fill); if (!own) return; const strong = o.see * +o.c.fillOpacity * own[3], poor = c => spots.filter(s => gapOf(strong < 1 && c === own ? mix(c, strong, s) : c, s) < need).length / spots.length;
    const plate = () => { const tally = {}; spots.forEach(s => { const k = s.map(Math.round).join(); tally[k] = (tally[k] || 0) + 1; }); const c = Object.keys(tally).sort((a, b) => tally[b] - tally[a])[0].split(',').map(Number), r = document.createElementNS('http://www.w3.org/2000/svg', 'rect'), at = { x: L - 5, y: mid - size * 0.5, width: R - L + 10, height: size, fill: `rgb(${c})` }; for (const k in at) r.setAttribute(k, at[k]); r.style.fill = at.fill; const last = cross[cross.length - 1]; if (last && items.indexOf(last) > me) last.e.after(r, o.e); else o.e.before(r); spots = [c]; };
    const best = () => inks.map(rgb).sort((a, b) => poor(a) - poor(b) || Math.min(...spots.map(s => gapOf(b, s))) - Math.min(...spots.map(s => gapOf(a, s))))[0];
    if (cross.length) plate(); if (poor(own) <= 0.12) return; let c = best(); if (poor(c) > 0.12) { plate(); c = poor(own) ? best() : own; } o.e.style.fill = `rgb(${c.slice(0, 3)})`; if (strong < 1) o.e.style.opacity = 1;
  };
  [...items].forEach(o => tidy(o, items.indexOf(o))); [...late].forEach(o => tidy(o, items.indexOf(o)));
};
const settleAll = () => document.querySelectorAll('.slide svg').forEach(s => { try { settle(s); } catch (e) { console.warn('settle: ' + e.message); } });
settleAll(); /* 웹폰트가 늦게 오면 글자 폭이 달라지므로 한 번 더 잰다 */ if (document.fonts && document.fonts.status !== 'loaded') document.fonts.ready.then(settleAll);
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


