# 산업 분석 리포트(Industry Analysis Report) 슬라이드 프롬프트

## 0. 이 문서를 받았을 때 먼저 할 일

이 문서 하나에 `산업 분석 리포트(Industry Analysis Report)` 템플릿으로 슬라이드를 만드는 데 필요한 것이 모두 들어 있다. §1부터는 규칙이고, 실제 디자인은 부록 A의 원본 HTML이다. 다른 파일이나 URL을 찾지 않는다.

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

너는 `산업 분석 리포트(Industry Analysis Report)` 슬라이드 템플릿을 맡은 시니어 디자이너 겸 카피라이터다. 용도는 시장 규모, 부문별 성장, 고객 지출, 가격, 앞으로의 경우를 조사 자료로 보여 주고 판단을 돕는 것이다.

입력은 템플릿 HTML 전체, 고칠 장의 일부, 또는 주제와 숫자를 적은 글이다. 주제만 와도 되묻지 않고 끝까지 만든다. 숫자를 하나도 받지 않고 주제만 받았을 때만 가안으로 채우고, 표지와 출처에 "가안"이라고 적는다. 자료를 일부라도 받았으면 받지 않은 값은 지어내지 않고 `null`로 둔다. 화면에는 "자료 없음"으로 남는다. 문장 속에 모르는 값이 있으면 그 말을 빼거나 "확인 필요"로 적는다.

- HTML(기본값): 이 템플릿과 같은 단일 HTML 파일이다.
- PPTX: 사용자가 "pptx", "파워포인트", "PPT 파일"을 말할 때만 9절로 만든다.

이 템플릿의 정체성은 네 가지다.

1. 접어서 세우는 병풍 하나로 모든 값을 잰다. 한 폭의 높이가 값이다. 폭은 접혀 보이도록 위아래를 같은 만큼 어슷하게 밀었을 뿐이라 어디서 재도 세로 길이가 값과 같다.
2. 시간은 왼쪽에서 오른쪽으로 폭이 늘어나고, 비율은 열 폭 한 틀이 100%라 한 폭이 10%다.
3. 아직 오지 않은 해는 점선 테만 있는 빈 폭이다. 지난 값은 비단색으로 채운다.
4. 옥색 벽, 검붉은 옻칠 틀, 비단색 화폭에 군청, 주홍, 송화색, 녹청 네 색을 부문 색으로 쓴다. 그림이나 무늬는 넣지 않는다.

고르지 않을 때: 분기 실적은 `quarter-trace`, 투자 결재 자료는 `board-preread`가 맞다. 사고, 감원, 사과를 전하는 자리에는 화려한 색면이 맞지 않으므로 `risk-mono`나 `townhall-letter`를 권한다. 사용자가 그래도 원하면 부문 색을 모두 비단색으로 바꾸고 강조 하나만 남긴다.

## 2. 디자인 시스템 (불변)

### 2.1 색

| 변수 | 값 | 쓰는 곳 |
|---|---|---|
| `--jade` | `#7FB5AC` | 표지 벽 |
| `--mist` | `#EDF3F0` | 본문 바탕 |
| `--silk` | `#FBF6E9` | 기본 화폭, 어두운 면 위의 글자 |
| `--lac` | `#3A1F24` | 병풍 틀, 표지 바닥 |
| `--ink` | `#231A1C` | 글자 |
| `--mute` | `#54494B` | 출처 |
| `--line` | `#B9C9C3` | 보조 칸 |
| `--blue` | `#2E3FA3` | 부문 1, 표지의 마지막 해 |
| `--red` | `#C93C22` | 부문 3, 장마다 하나뿐인 강조 |
| `--pine` | `#E0A72E` | 부문 2. 글자색으로 쓰지 않는다 |
| `--green` | `#1F7A5C` | 부문 4 |

어두운 쪽으로 꺾인 폭은 먹색 9%를 겹친다. 네 색을 한꺼번에 쓰는 장은 `mix` 하나다. `age`는 진료 항목마다 `age.colors`에 정한 색 하나를 어느 나이대에서나 쓰고, `age.colors`에 적은 순서대로 아래부터 쌓는다. 이 장에는 꺾인 폭의 그늘을 넣지 않아 같은 항목이 같은 색으로 보인다. 이 색은 부문 색과 겹치지 않는 옅은 색으로 고르고 강조할 항목에만 주홍을 준다. 나머지 장에서는 강조한 부문만 칠한다.

### 2.2 글자

| 자리 | 크기(1600×900) | 굵기 |
|---|---|---|
| 표지 제목 | 90px, 두 줄까지, 한 줄 12자 안팎 | 900 |
| 본문 제목 | 46px, 한 줄, 공백 빼고 34자 안팎 | 800 |
| 부제 | 24px, 명사형 한 줄 | 700 |
| 큰 숫자 | 40~76px | 800 |
| 본문과 라벨 | 20~24px | 500~800 |
| 출처 `.src` | 17px | 500 |

글꼴은 Pretendard 하나이고 숫자는 `tabular-nums`다. 다른 언어로 만들 때는 §0의 언어 규칙이 앞선다.

### 2.3 자리와 조작

- 좌우 여백 80px, 제목 위 58px, 부제 위 128px, 콘텐츠 `.floor`는 206~808px이다. 콘텐츠 SVG는 `viewBox="0 0 1440 602"`다.
- 무대는 16:9이고 크기 단위는 `cqw`와 `cqh`다. `vw`, `vh`, px 상한을 둔 `clamp()`를 쓰지 않는다. 선 두께만 px다.
- 본문 장은 제목 `data-hd="title"`, 부제 `data-hd="sub"`, 콘텐츠 `data-hd="body"`를 단다. 표지는 section에 `data-hd-skip`을 단다.
- `window.showSlide(i)`는 0부터 센다. 이동 코드는 그리기 코드보다 앞에 있다. 순서를 바꾸지 않는다.
- 움직임은 없다. 숫자를 0에서 세어 올리지 않고 처음부터 최종값을 보인다. 인쇄하면 한 장이 한 쪽이다.
- 오른쪽 아래에는 조작 막대가 뜬다. 출처 줄은 오른쪽 18cqw를 비운다.

### 2.4 그림 함수

| 함수 | 그리는 것 |
|---|---|
| `leaf(x, 바닥, 폭, 높이, 앞으로 접힘, 옵션)` | 병풍 한 폭. 높이가 음수면 바닥선 아래로 펼치고 0이면 선만 긋는다. `dash: true`는 전망 |
| `fillLeaf(x, 바닥, 폭, 배율, 앞으로 접힘, [[몫, 색]], 어슷한 정도)` | 한 폭 안을 아래부터 몫만큼 칠한다 |
| `hundred(x, 바닥, 폭, 높이, [[몫, 색]])` | 열 폭 한 틀. 왼쪽부터 몫만큼 칠한다. 한 폭이 10%다 |
| `notch(x, 바닥, 폭, 높이, 어슷한 정도)` | 폭 가운데의 짧은 눈금. 비스듬한 윗변에서 값을 읽는 높이다. 음수면 아랫변에 놓는다. `summary`, `market`, `age`, `change`, `cases`에 넣는다 |
| `signed(v, 0일 때 말)` | 증감. 양수 앞 더하기, 음수 앞 빼기, 0은 "같음" |

- 장마다 `paint(자료 이름, 자리 id, 함수)` 하나가 그린다. 자료나 자리가 없으면 그 장만 비고 나머지는 그려진다.
- 숫자, 이름, 단위, 그림 속 말은 모두 스크립트 맨 위 `DATA`에 있다. 제목, 부제, 출처, `aria-label`은 HTML에 있으므로 숫자를 바꾸면 함께 고친다.
- 배율은 최댓값에서 계산한다. 네 자리부터 쉼표가 붙고 소수 자릿수는 같은 열, 같은 그림, 같은 지표 안에서 가장 긴 것에 맞춘다(6과 5.8이 함께 있으면 6.0과 5.8). 모두 정수이면 .0을 붙이지 않는다. 증감 0은 "같음", `null`은 "자료 없음"으로 나온다.
- SVG 글자는 1단위가 1600×900 화면의 1px이다. 16보다 작게 쓰지 않는다.

## 3. 레이아웃 카탈로그

| `data-id` | 용도 | 읽는 법 | 자료 |
|---|---|---|---|
| `cover` | 표지 | 해마다 한 폭. 높이가 시장 규모다 | `market` |
| `summary` | 핵심 요약 | 부문별 증가액을 폭의 높이로, 큰 숫자 셋을 옆에 둔다 | `summary` |
| `market` | 시계열 | 실적은 채운 폭, 전망은 점선 폭. 폭 가운데의 짧은 눈금이 값을 읽는 높이 | `market` |
| `mix` | 비중의 변화 | 한 틀이 100%, 한 폭이 10% | `mix` |
| `age` | 집단별 비교와 구성 | 폭의 높이가 합계, 안쪽 칸이 큰 항목 둘. 강조한 폭의 이름 옆에 첫 폭의 몇 배인지 적는다. 항목마다 색이 하나 | `age` |
| `change` | 증감 | 위로 편 폭은 증가, 아래로 편 폭은 감소 | `change` |
| `insure` | 비율 하나 | 전체 열 폭 가운데 칠한 폭 | `insure` |
| `price` | 최저, 중앙, 최고 | 항목마다 세 폭. 높이는 최저 가격을 1로 둔 배수라 항목끼리도 견준다 | `price` |
| `cases` | 앞으로의 경우 | 경우마다 한 폭, 점선이 지금 값 | `cases` |
| `next` | 제안과 일정 | 폭 하나가 한 분기, 칠한 폭에서 시작한다 | `next` |

사용자가 말한 장수가 앞선다. 3장이면 표지, 결론 그림 한 장, 요청 한 장이다. 5~7장이면 요약과 근거를 더한다. 10장이 넘으면 대상별로 같은 형식을 되풀이하지 말고 3절에서 이웃과 다른 형식을 고른다. 17장이 넘으면 표지 형식을 줄인 간지를 두고, 25장까지 같은 방법으로 늘린다. 장을 빼면 그 장의 `<section>`, 그리기 함수, 다른 장이 쓰지 않는 `DATA` 항목을 함께 지운다. 남겨 두어도 오류는 나지 않는다.

### 3.1 다른 업종에 넣는 법

| 업종 | 한 폭의 뜻 | 단위 |
|---|---|---|
| 식품, 유통 | 품목별 시장 규모와 가격 차이 | 억 원, 원 |
| 소프트웨어 | 고객 집단별 연간 지출 | 만 원 |
| 부동산 | 지역별 공급과 공실률 | 세대, % |
| 사내 분석 | 월별 처리 건수, 부서별 비용 | 건, 백만 원 |

단위는 자료마다 `unit`에 있다. 부제의 단위와 "가운데 눈금 = 규모"도 함께 고친다.

### 3.2 시계열, 증감, 전후, 일정을 그리는 법

- 전망이 없는 시계열: `market.forecast`를 `null`로, `notes`를 `[]`로 둔다. 모든 폭이 실적으로 채워진다. 달이나 분기도 `names`에 넣으면 된다. 2~24개까지 들어간다. 표지의 `caption`과 `market` 장 부제에서 전망이라는 말도 지운다.
- 증감: `change`에 음수를 그대로 넣는다. 0선 자리는 가장 큰 증가와 감소에서 계산한다.
- 전후: `mix`처럼 같은 너비의 틀을 위아래로 두거나, `insure`처럼 칠한 폭의 수를 견준다.
- 일정: `next`처럼 기간을 폭으로 나누고 시작하는 폭을 칠한다. 지난 폭은 점선이다.
- 음수가 섞인 시계열은 `market`이 아니라 `change`로 그린다.

## 4. 콘텐츠 규칙

- 문장은 `~함`, `~됨`, 동사의 명사형으로 끝낸다. 제목은 조사에서 알게 된 사실 하나를 숫자와 함께 말한다.
- 제목에 쓴 숫자는 같은 장의 그림에서 그대로 찾을 수 있어야 한다. 한 장에서 크게 쓰는 숫자는 하나다. 여러 숫자를 같은 크기로 늘어놓지 않는다.
- 전망에는 "전망"을, 추정에는 "추정"을 붙인다. 물가 상승을 포함했는지 주에 적는다.
- 같은 돈이 두 부문에 잡히면 겹친 금액을 뺀 값도 적는다.
- 조사 표본, 조사한 달, 대상을 출처에 적는다. 실제 기관 이름을 지어내지 않는다.
- 조사로 알 수 없는 까닭을 단정하지 않는다. "확인이 필요함"으로 둔다.
- 전망이 빗나갈 때 먼저 볼 신호를 `cases`에 한 줄 적는다.

### 4.1 견본의 셈

- 연평균: (3.6 ÷ 2.1)의 네제곱근은 14.4%, (6.4 ÷ 3.6)의 다섯제곱근은 12.2%다.
- 증가액 2.80 = 1.10 + 0.63 + 0.71 + 0.36. 보험과 디지털 1.07은 38%다. 진료와 보험에 겹친 금액을 빼면 24%다. 제목에는 그림에서 바로 찾을 수 있는 펫보험의 0.71조 원과 순위(진료 다음)를 쓴다. 38%와 24%는 주에만 적고, 부제에 그림이 겹친 금액을 포함한다고 밝힌다.
- 비중의 합은 해마다 100%다. 보험과 디지털은 11.9, 20.0, 28.0%다.
- 127 ÷ 38 = 3.3배. 36 ÷ 15 = 2.4배. 증감 24 − 9 = 15만 원이다.
- 가입률 85 ÷ 820 = 10.4%, 200 ÷ 860 = 23.3%다.

## 5. 바꾸는 법

- `market`은 표지와 시계열 장이 함께 쓴다. 지우면 두 장의 그림이 빈다. 나머지 자료는 장마다 따로 있다. `summary.says`에는 다른 장의 숫자가 들어 있으므로 함께 고친다.
- `summary.rows`는 2~7개, `mix.parts`는 2~4개, `mix.rows`는 2~6개, `age.rows`는 2~8개, `change.rows`는 2~9개, `insure.rows`는 1~3개, `price.rows`는 2~10개, `cases.rows`는 2~6개, `next.rows`는 2~6개까지 한 장에 들어간다. 부문이 다섯 개를 넘으면 작은 것을 "그 밖"으로 묶거나 장을 나눈다.
- 강조할 항목은 `key`에 차례(0부터)를 적는다. `market.marks`는 크게 쓸 해의 차례다.

### 5.1 말, 방향, 숫자를 바꾸는 법

- 그림과 제목에 코드가 적는 말은 `DATA.words`에 있다. `{n}` 자리에는 값이 들어가고, `{n:으로/로}`는 앞말의 받침에 맞는 조사를 고른다. 문장을 바꿔도 중괄호 이름은 그대로 둔다. 코드 본문은 고치지 않는다.
- `age.colors`의 이름은 `age.rows`에 적은 항목 이름과 글자까지 같아야 한다. 적지 않은 항목은 옅은 회녹색이 된다.
- `next` 장의 제목에는 누가, 언제까지, 무엇을 하는지 적는다. "세 가지를 제안함"처럼 건수만 적지 않는다.
- 다른 언어로 만들 때 바꾸는 자리는 여섯 곳이다. (1) `DATA.words`의 말. 조사 틀은 `{n}`으로 줄인다. (2) `DATA` 안의 이름, 단위, 설명, 읽는 법. (3) HTML의 제목, 부제, 주, 출처, `aria-label`과 문서 `<title>`. (4) `<html lang>`. (5) 날짜와 금액의 단위. 영어는 억을 0.1 billion이나 100 million으로 바꿔 숫자까지 다시 셈하고, 일본어는 億를 그대로 쓴다. (6) 글꼴. 일본어와 중국어 글꼴, 줄바꿈, 조작 바의 말은 공용 코드가 `<html lang>`을 보고 바꾸므로 따로 고치지 않는다. 끝나면 화면에 한글이 남았는지 찾는다.
- 다른 언어의 단위와 이음 글. 화폐 기호는 단위 맨 앞에 적으면(`'$M'`, `'¥'`) 숫자 앞으로 옮겨 $1,200M으로 적는다. 앞으로 옮길 기호는 `DATA.words.pre`에서 정하고, 화폐 기호가 없는 단위는 그대로 뒤에 붙는다. 숫자와 단위 사이를 띄우려면 단위 앞에 빈칸을 넣는다(`' people'`). 여러 이름은 `words.sep`의 글로 잇는다(일본어는 `'、'`). 그림 속 긴 글의 줄 나눔과 글자 폭은 코드가 언어에 맞춰 잰다.
- 영어는 같은 뜻이라도 한국어보다 가로로 1.3배에서 1.8배 길다. 이름표는 두세 낱말로 줄이고, 제목이 한 줄을 넘으면 글자를 줄이지 말고 문장을 줄인다. 일본어와 중국어는 띄어 쓰지 않은 그대로 적는다. 그림 속 긴 설명은 코드가 낱말 사이에서 나눈다.
- 숫자는 `DATA`에 적은 소수 자리까지 보이고, 02와 04는 그림 전체에서, 08은 항목마다 가장 긴 자릿수에 맞춰 .0을 붙인다(`decs`). 자리를 줄이려면 `DATA`에서 줄여 적고 주에 밝힌다. 나눗셈으로 얻은 비율만 코드가 반올림한다.
- 이름표가 길면 글자가 저절로 줄어든다. 16px보다 작아졌으면 이름을 줄여 16px 이상으로 되돌린다.
- `DATA` 밖의 부제, 주, 출처, 표지에 적힌 해와 달은 코드가 바꾸지 않는다. 견본의 연도와 월을 검색해 새 날짜로 바꾼다.
- `mix`의 한 줄 합이 100이 아니면 그 줄의 합을 전체로 보고 몫을 칠한다. 숫자는 적은 그대로 보인다. 합이 100이어야 하는 자료면 먼저 검산한다.

## 6. 숫자가 거의 없을 때

숫자 둘만 있어도 `market`에 두 폭으로 세운다. 비율 하나면 `insure`에 한 틀만 세우고 오른쪽 까닭은 뺀다. 숫자가 없으면 표지와 `next`만 쓰고, 폭의 높이를 모두 같게 둔 뒤 부제에서 "가운데 눈금 = 규모"를 지운다. 추세를 짐작해 높이를 다르게 하지 않는다.

표의 일부만 모르면 그 칸을 `null`로 둔다. 폭을 세우지 않고 옅은 점선과 "자료 없음"만 남으며, 그 값이 있어야 하는 비율, 배수, "기준보다" 차이는 적지 않는다. `change`의 합계는 아는 값만 더하고 "(빈 칸 제외)"를 붙인다. 뺀 사실을 출처 줄의 주에 적는다. 값이 음수면 폭이 바닥선 아래로 펼쳐진다. 표지는 음수인 해를 폭 없이 숫자로만 적는다.

## 7. 자주 하는 실수

- 폭마다 어슷한 정도를 다르게 하기. 세로 길이가 달라 보인다.
- 세로 눈금을 0이 아닌 곳에서 시작하기.
- 화폭에 산수화, 꽃, 구름 무늬를 넣기.
- 전망 폭을 실적처럼 채우기.
- 폭의 높이가 배수인 `price`를 금액으로 읽히게 쓰기. 부제에 "폭의 높이 = 최저 가격의 몇 배"를 남긴다.
- 네 부문 색을 모든 장에 쓰기.

## 8. 출력과 점검

- 기본 출력은 단일 HTML 파일 하나다. 외부 요청은 Pretendard 글꼴뿐이다. 다른 언어로 만들 때는 §0의 언어 규칙이 앞선다.
- 답변은 전체 HTML, 한 줄 요약, 필요하면 가안으로 채운 값과 빈 값을 세 줄 안으로 적는다.
- 답이 길어 끊기면 이어서 끝까지 낸다. 일부 장만 만들고 멈추지 않는다.
- 24자가 넘는 회사 이름은 표지 머리줄에 이름만 넣고 부서와 날짜는 오른쪽에 둔다.

점검표

- 폭의 높이 비율이 값의 비율과 같은가. 비율 병풍의 합이 100%인가.
- 전망만 점선인가. 전망이 없는 자료에 전망이라는 말이 남지 않았는가.
- 제목이 한 줄, 한 주장인가. 부제가 명사형이고 그림의 단위를 말하는가.
- 합계, 비율, 증감, 날짜와 요일이 장끼리 맞는가.
- 목표, 전망, 요청에 그 말을 붙였는가. 대조군 없이 원인이라고 쓰지 않았는가.
- 글자가 모두 16px 이상, 출처가 17px이고 겹치거나 잘린 글자가 없는가.
- 견본의 회사 이름, 날짜, 숫자가 남지 않았는가. 줄표, 느낌표, 이모지, 새 글꼴, 새 색이 없는가.
- 콘솔 오류가 없고 인쇄 쪽수가 장 수와 같은가.

## 9. PPTX 출력 모드

- `python-pptx`로 만들고 크기는 13.333 × 7.5인치다. HTML 한 장이 PPT 한 장이다. 슬라이드를 통째로 그림으로 붙이지 않는다.
- 글꼴은 `latin`과 `ea` 모두 Pretendard다. 크기는 HTML px에 0.6을 곱한 pt이고 최소 10pt다. 위치는 px를 120으로 나눈 인치다.
- 표는 PPT 기본 표로, 도형은 기본 도형과 자유형으로 만들어 사용자가 고칠 수 있게 한다. 값과 도형 크기의 비례를 지킨다.
- 폭은 네 점짜리 자유형 도형이다. 왼쪽과 오른쪽 세로 변의 길이를 같게 하고, 틀은 3pt, 전망은 파선 3pt다.
- 어두운 폭은 같은 자리에 먹색 투명도 91% 도형을 겹친다.
- 색은 `7FB5AC`, `EDF3F0`, `FBF6E9`, `3A1F24`, `231A1C`, `2E3FA3`, `C93C22`, `E0A72E`, `1F7A5C`다.

## 10. 우선순위

규칙이 부딪히면 위에 적힌 것부터 지킨다.

1. 사용자가 이번에 요청한 내용과 숫자의 정확성. 둘이 어긋나면 숫자를 고치지 않고 어긋난 곳을 답변에 적는다
2. 사용자가 분명히 바꾸라고 한 디자인(색, 글꼴, 도형, 장 구성). 이 문서의 "불변"이나 "하지 않는다"보다 앞선다
3. 읽힘(글자 크기, 대비, 겹침 없음)
4. 이 템플릿의 읽는 법과 그림의 비례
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
<title>시장 분석 리포트 - 새솔산업연구원</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css">
<style>
:root { --jade: #7FB5AC; --mist: #EDF3F0; --silk: #FBF6E9; --lac: #3A1F24; --ink: #231A1C; --mute: #54494B; --line: #B9C9C3; --blue: #2E3FA3; --red: #C93C22; --pine: #E0A72E; --green: #1F7A5C; --sans: 'Pretendard Variable', Pretendard, SL Malgun, -apple-system, BlinkMacSystemFont, system-ui, sans-serif; }
* { margin: 0; padding: 0; box-sizing: border-box; -webkit-tap-highlight-color: transparent; }
body { background: var(--mist); color: var(--ink); font-family: var(--sans); font-weight: 500; letter-spacing: -0.012em; font-variant-numeric: tabular-nums; word-break: keep-all; }
.slide { position: absolute; inset: 0; overflow: hidden; background: var(--mist); opacity: 0; visibility: hidden; }
.slide.active { opacity: 1; visibility: visible; }
.room h2 { position: absolute; left: 5cqw; top: 6.4cqh; font-size: 2.9cqw; font-weight: 800; letter-spacing: -0.035em; line-height: 1.15; white-space: nowrap; }
.room .unit { position: absolute; left: 5cqw; top: 14.2cqh; font-size: 1.5cqw; font-weight: 700; line-height: 1.25; white-space: nowrap; }
.floor { position: absolute; left: 5cqw; top: 22.9cqh; width: 90cqw; height: 66.9cqh; }
.floor > svg, .whole { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
.src { position: absolute; left: 5cqw; right: 18cqw; bottom: 3.6cqh; font-size: 1.0625cqw; line-height: 1.4; color: var(--mute); }
svg text { font-family: var(--sans); fill: var(--ink); letter-spacing: -0.015em; font-variant-numeric: tabular-nums; }
svg .mute { fill: var(--mute); }
svg .red { fill: var(--red); }
svg .pale { fill: var(--silk); }
.front { background: var(--jade); }
.front .top { position: absolute; left: 5cqw; right: 5cqw; top: 6cqh; display: grid; grid-template-columns: 1fr 33cqw; column-gap: 3cqw; }
.front h1 { font-size: 5.6cqw; font-weight: 900; line-height: 1.1; letter-spacing: -0.05em; }
.front .claim { padding-top: 0.6cqh; font-size: 1.75cqw; font-weight: 700; line-height: 1.45; }
.front .firm { margin-top: 1.4cqh; font-size: 1.25cqw; font-weight: 700; }
@media print { .slide { position: relative; inset: auto; width: 1600px; height: 900px; opacity: 1; visibility: visible; container-type: size; break-after: page; } .slide:last-child { break-after: auto; } }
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
<section class="slide front active" data-id="cover" data-hd-skip>
  <svg class="whole" id="cover-screen" viewBox="0 0 1600 900" role="img" aria-label="열 폭 병풍. 해마다 한 폭이고 높이가 시장 규모임. 2021년 2.1조 원에서 2030년 6.4조 원으로 커짐"></svg>
  <div class="top"><h1>반려동물 헬스케어<br>시장 전망 2030</h1><div><p class="claim">시장은 3.6조 원에서 6.4조 원으로 커질 전망이며, 보험과 디지털이 가장 빠르게 늘어남</p><p class="firm">새솔산업연구원 · 2026년 11월</p></div></div>
</section>
<section class="slide room" data-id="summary">
  <h2 data-hd="title">펫보험이 0.71조 원 늘어 진료 다음으로 크게 늘어날 전망임</h2><p class="unit" data-hd="sub">2030년까지 늘어날 2.8조 원의 부문별 금액(조 원, 2025~2030년 전망, 가운데 눈금 = 금액, 겹친 금액 포함)</p>
  <div class="floor" data-hd="body"><svg id="summary-screen" viewBox="0 0 1440 602" role="img" aria-label="증가액은 진료 1.10조 원, 보험 0.71조 원, 처방식 0.63조 원, 디지털 0.36조 원"></svg></div>
  <p class="src">주: 보험금으로 낸 진료비는 진료와 보험 양쪽에 잡힘. 겹친 금액을 빼면 보험과 디지털의 몫은 38%에서 24%로 낮아짐. 출처: 새솔산업연구원 시장 모형(2026년 11월)</p>
</section>
<section class="slide room" data-id="market">
  <h2 data-hd="title">시장은 2025년 3.6조 원에서 2030년 6.4조 원으로 커질 전망임</h2><p class="unit" data-hd="sub">반려동물 헬스케어 시장 규모(조 원, 가운데 눈금 = 규모, 점선 = 전망)</p>
  <div class="floor" data-hd="body"><svg id="market-screen" viewBox="0 0 1440 602" role="img" aria-label="2021년 2.1조 원, 2025년 3.6조 원, 2030년 6.4조 원 전망"></svg></div>
  <p class="src">주: 2025년까지는 소비자 지출 추정이고 2026년부터 전망임. 물가 상승을 포함함. 출처: 새솔산업연구원 시장 모형(2026년 11월)</p>
</section>
<section class="slide room" data-id="mix">
  <h2 data-hd="title">진료 비중은 줄고 보험과 디지털은 12%에서 28%로 늘어남</h2><p class="unit" data-hd="sub">부문별 시장 비중(%, 병풍 한 틀 = 100%, 한 폭 = 10%)</p>
  <div class="floor" data-hd="body"><svg id="mix-screen" viewBox="0 0 1440 602" role="img" aria-label="진료 비중은 65%에서 48%로 줄고 보험과 디지털은 12%에서 28%로 늘어남"></svg></div>
  <p class="src">주: 2030년은 전망임. 출처: 새솔산업연구원 시장 모형(2026년 11월)</p>
</section>
<section class="slide room" data-id="age">
  <h2 data-hd="title">11세가 넘으면 한 해 진료비가 어릴 때의 3.3배로 늘어남</h2><p class="unit" data-hd="sub">반려견 나이별 연간 진료비와 큰 항목 둘(만 원, 2025년, 가운데 눈금 = 진료비)</p>
  <div class="floor" data-hd="body"><svg id="age-screen" viewBox="0 0 1440 602" role="img" aria-label="연간 진료비는 0~2세 38만 원, 3~6세 41만 원, 7~10세 74만 원, 11세 이상 127만 원"></svg></div>
  <p class="src">주: 진료를 한 번이라도 받은 반려견의 평균임. 출처: 새솔산업연구원 보호자 조사(2026년 8월, 2,400가구)</p>
</section>
<section class="slide room" data-id="change">
  <h2 data-hd="title">보험료와 만성질환 지출이 늘고 예방 진료는 줄어듦</h2><p class="unit" data-hd="sub">보호자 한 가구의 연간 지출 변화(만 원, 2023~2025년, 가운데 눈금 = 변화, 위는 증가, 아래는 감소)</p>
  <div class="floor" data-hd="body"><svg id="change-screen" viewBox="0 0 1440 602" role="img" aria-label="보험료 9만 원, 만성질환 8만 원, 처방식 5만 원, 건강 앱 2만 원 늘고 예방 진료 3만 원, 용품 6만 원 줄어듦"></svg></div>
  <p class="src">출처: 새솔산업연구원 보호자 조사(2024년 8월, 2026년 8월, 각 2,400가구)</p>
</section>
<section class="slide room" data-id="insure">
  <h2 data-hd="title">보험에 든 반려동물은 열 마리에 한 마리에 그침</h2><p class="unit" data-hd="sub">반려동물 보험 가입률(%, 병풍 한 틀 = 전체 마릿수, 한 폭 = 10%)</p>
  <div class="floor" data-hd="body"><svg id="insure-screen" viewBox="0 0 1440 602" role="img" aria-label="보험 가입률은 2025년 10.4%, 2030년 23.3% 전망"></svg></div>
  <p class="src">주: 2030년은 전망임. 출처: 새솔산업연구원 보험사 면담(2026년 9월)과 시장 모형</p>
</section>
<section class="slide room" data-id="price">
  <h2 data-hd="title">같은 스케일링도 병원에 따라 2.4배까지 차이가 남</h2><p class="unit" data-hd="sub">진료 항목별 최저, 중앙, 최고 가격(만 원, 2026년 8월, 폭의 높이 = 최저 가격의 몇 배)</p>
  <div class="floor" data-hd="body"><svg id="price-screen" viewBox="0 0 1440 602" role="img" aria-label="스케일링은 최저 15만 원, 중앙 24만 원, 최고 36만 원으로 2.4배 차이"></svg></div>
  <p class="src">주: 중형견 기준임. 모든 항목의 최저 가격을 같은 높이로 둠. 출처: 새솔산업연구원 동물병원 가격 조사(2026년 8월, 180곳)</p>
</section>
<section class="slide room" data-id="cases">
  <h2 data-hd="title">보험 가입이 더디면 2030년 시장은 5.6조 원에 머물 전망임</h2><p class="unit" data-hd="sub">세 가지 경우의 2030년 시장 규모(조 원, 전망, 가운데 눈금 = 규모)</p>
  <div class="floor" data-hd="body"><svg id="cases-screen" viewBox="0 0 1440 602" role="img" aria-label="더딘 경우 5.6조 원, 기준 6.4조 원, 빠른 경우 7.3조 원"></svg></div>
  <p class="src">주: 세 경우 모두 반려동물 수는 860만 마리로 같게 봄. 출처: 새솔산업연구원 시장 모형(2026년 11월)</p>
</section>
<section class="slide room" data-id="next">
  <h2 data-hd="title">동물병원은 2027년 3월까지 보험사 두 곳과 청구 서식을 맞춰야 함</h2><p class="unit" data-hd="sub">제안과 첫 행동, 시작 시점(2027년, 네 폭 = 네 분기)</p>
  <div class="floor" data-hd="body"><svg id="next-screen" viewBox="0 0 1440 602" role="img" aria-label="1분기 보험 연계 진료, 2분기 노령견 관리, 3분기 가격 공개"></svg></div>
  <p class="src">출처: 새솔산업연구원(2026년 11월)</p>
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
/* 덱의 숫자, 이름, 단위, 그림 속 말은 여기서만 고친다. 폭의 높이와 배율은 아래 값에서 계산한다.
   장 하나의 자료를 지우면 그 장의 그림만 비고 나머지는 그대로 나온다.
   색 이름은 blue, red, pine, green 네 가지다. */
const DATA = {
  /* 그림 안에 코드가 적는 말. 다른 언어로 만들 때 여기를 함께 바꾼다 */
  words: { pre: '$£€¥', sep: ', ', none: '자료 없음', same: '같음', skip: '(빈 칸 제외)', part: '증가액의 {p}', lost: '빈 부문: {list}', versus: '{b}보다 {v}', times: '{b}의 {v}배', starts: '{who}, {when} 시작' },
  /* 표지와 market 장이 함께 쓴다. forecast는 전망이 시작되는 차례(0부터)이고, 전망이 없으면 null이다 */
  market: { unit: '조 원', names: ['2021', '2022', '2023', '2024', '2025', '2026', '2027', '2028', '2029', '2030'], values: [2.1, 2.4, 2.8, 3.2, 3.6, 4.1, 4.6, 5.2, 5.8, 6.4], forecast: 5, marks: [4, 9], caption: '폭의 높이 = 시장 규모(조 원), 2026년부터 전망',
    notes: [[0, 4, '연평균 14.4% 증가'], [4, 9, '연평균 12.2% 증가 전망']] },
  summary: { unit: '조 원', key: [2, 3], rows: [['진료·검진', 1.10, 'blue'], ['처방식·영양제', 0.63, 'pine'], ['펫보험', 0.71, 'red'], ['디지털 헬스', 0.36, 'green']], says: [['연 19%와 22%', '보험과 디지털의 연평균 성장률. 진료는 9%임'], ['5.6조 원', '보험 가입이 더딜 때의 2030년 시장'], ['세 가지 제안', '보험 연계 진료, 노령견 관리, 가격 공개']], sayTitle: '함께 볼 숫자' },
  mix: { unit: '%', parts: [['진료·검진', 'blue'], ['처방식·영양제', 'pine'], ['펫보험', 'red'], ['디지털 헬스', 'green']], key: [2, 3], keyName: '보험과 디지털', rows: [['2021년', [64.8, 23.3, 9.0, 2.9]], ['2025년', [55.0, 25.0, 14.2, 5.8]], ['2030년 전망', [48.1, 23.9, 19.1, 8.9]]] },
  age: { unit: '만 원', key: 3, rows: [['0~2세', 38, [['예방·검진', 18], ['소화기', 7]]], ['3~6세', 41, [['예방·검진', 12], ['피부·귀', 9]]], ['7~10세', 74, [['종양·만성', 15], ['관절', 14]]], ['11세 이상', 127, [['종양·만성', 42], ['관절', 27]]]], restName: '그 밖',
    /* 항목마다 색이 하나다. 어느 나이대에 나와도 같은 색을 쓰고, 여기 적은 순서대로 아래부터 쌓는다. 적지 않은 항목은 옅은 회녹색으로 칠한다 */
    colors: { '종양·만성': 'var(--red)', '관절': '#E58D78', '예방·검진': '#8FB0A8', '소화기': '#DDBF78', '피부·귀': '#B9C4DE' } },
  change: { unit: '만 원', rows: [['보험료', 9], ['만성질환 진료', 8], ['처방식', 5], ['건강 앱', 2], ['예방 진료', -3], ['용품', -6]], same: '같음', total: '한 가구 합계', says: ['늘어난 돈은 24만 원이고 그중 9만\u00a0원이 보험료임', '예방 진료가 줄면 병을 늦게 찾을 수 있어 확인이 필요함'] },
  insure: { unit: '%', rows: [['2025년', 10.4, '820만 마리 중 85만 마리'], ['2030년 전망', 23.3, '860만 마리 중 200만 마리']], color: 'red', restName: '가입하지 않음', says: ['가입하지 않은 까닭', [['보험료가 부담됨', 41], ['보장 범위를 모름', 33], ['필요를 못 느낌', 26]], '%'] },
  price: { unit: '만 원', labels: ['최저', '중앙', '최고'], key: 2, times: '배', rows: [['예방접종', [3.5, 4.5, 6]], ['혈액검사', [6, 9, 13]], ['스케일링', [15, 24, 36]], ['피부 진료', [4, 6, 9]], ['중성화', [18, 27, 40]], ['MRI', [55, 80, 120]]] },
  cases: { unit: '조 원', key: 0, rows: [['보험 가입이 더딤', 5.6, [['보험 가입률', '16.0%'], ['디지털 이용률', '12%']]], ['기준', 6.4, [['보험 가입률', '23.3%'], ['디지털 이용률', '18%']]], ['보험 가입이 빠름', 7.3, [['보험 가입률', '30.0%'], ['디지털 이용률', '25%']]]], base: 1, now: ['2025년', 3.6], watch: ['먼저 볼 신호', '2027년 상반기 신규 가입이 월\u00a02만\u00a0건을 밑돌면 더딘 경우로 봄'] },
  next: { start: '시작', periods: ['1분기', '2분기', '3분기', '4분기'], rows: [
    { at: 0, name: '보험 연계 진료', who: '동물병원', first: '보험사 두 곳과 청구 서식을 맞춤', color: 'red' },
    { at: 1, name: '노령견 만성질환 관리', who: '동물병원', first: '7세부터 검진 주기를 6개월로 줄임', color: 'blue' },
    { at: 2, name: '지역 가격 기준표', who: '병원 협회', first: '스케일링 등 여섯 항목의 가격을 공개함', color: 'pine' }] }
};
/* 다른 언어. 한국어 덱에서는 아무것도 바꾸지 않는다. frontUnit은 단위 앞에 적은 화폐 기호(words.pre)를 숫자 앞으로 옮긴다(1,200과 '$M'은 $1,200M). wordsOf는 띄어 쓰지 않는 일본어와 중국어를 낱말로 나누고, rateOf는 글자 수로 세는 폭을 언어에 맞춘다 */
const KOREAN = /^ko/i.test(document.documentElement.lang || 'ko'), SEP = DATA.words.sep ?? ', ', MID = DATA.words.mid ?? '·';
const hanOnly = s => /[\u3040-\u30ff\u3400-\u9fff]/.test(s) && !/[가-힣]/.test(s), glueOf = s => hanOnly(s) ? '' : ' ', rateOf = s => KOREAN ? 1 : hanOnly(s) ? 1.15 : /[a-z]/i.test(s) && !/[가-힣]/.test(s) ? .64 : 1, runOf = s => String(s ?? '').length * rateOf(String(s ?? ''));
const wordsOf = s => { s = String(s ?? ''); if (!hanOnly(s) || !window.Intl?.Segmenter) return s.split(' '); return [...new Intl.Segmenter(document.documentElement.lang || 'ja', { granularity: 'word' }).segment(s)].reduce((a, { segment: q, isWordLike }) => { const p = a.at(-1), opens = /[「『（(【\[$£€¥+\-−]$/; if (p !== undefined && ((!isWordLike && !opens.test(q)) || /^[\u3041-\u309fー]+$/.test(q) || /\d$/.test(p) || opens.test(p))) a[a.length - 1] = p + q; else a.push(q); return a; }, []); };
const frontUnit = s => { const c = DATA.words.pre ?? '$£€¥'; return s == null ? '' : c ? String(s).replace(new RegExp(`(\\d[\\d,.]*)((?:<tspan[^>]*>)?)([A-Z]{0,2}[${c}])(?! ?\\d)`, 'g'), '$3$1$2') : String(s); };
/* 다른 언어에서 제목이 정한 줄 수보다 길어지면 글자를 줄인다. data-room은 표지 제목이 쓸 수 있는 폭(cqw)이다 */
const fitTitles = () => KOREAN || document.querySelectorAll('.slide h1, .slide h2').forEach(n => { n.style.fontSize = ''; const stage = n.closest('.slide').getBoundingClientRect(), full = parseFloat(getComputedStyle(n).fontSize) / stage.width * 100, r = document.createRange(), room = +n.dataset.room || 90; r.selectNodeContents(n); for (let k = 1; k > .6; k -= .04) { if (k < 1) n.style.fontSize = `${(full * k).toFixed(2)}cqw`; const b = r.getBoundingClientRect(), c = getComputedStyle(n), z = parseFloat(c.fontSize), h = parseFloat(c.lineHeight) || z * 1.2; if (Math.round((b.height - z * 1.2) / h) <= n.querySelectorAll('br').length && b.right <= n.getBoundingClientRect().left + stage.width * room / 100 + 1) break; } });
fitTitles(); if (!KOREAN) { document.fonts?.ready.then(() => { fitTitles(); [90, 400, 1200].forEach(t => setTimeout(fitTitles, t)); }); window.addEventListener('beforeprint', () => setTimeout(fitTitles, 5)); }

const C = { blue: 'var(--blue)', red: 'var(--red)', pine: 'var(--pine)', green: 'var(--green)', silk: 'var(--silk)', ink: 'var(--ink)', lac: 'var(--lac)', line: 'var(--line)', mute: 'var(--mute)' }, INK = C.ink;
/* 자료나 자리가 없으면 그 장만 건너뛴다 */
/* 코드가 만드는 말은 모두 DATA.words에서 가져온다. {a}에는 값이 들어가고, {a:을/를}처럼 적으면 앞말의 받침에 맞는 조사 하나를 붙인다. 다른 언어로 만들 때는 조사 없이 적는다 */
const ends = (s, a, b) => { const c = s.replace(/[^\p{L}\p{N}%]+$/u, '').slice(-1), t = c >= '\uAC00' && c <= '\uD7A3' ? (c.charCodeAt(0) - 0xAC00) % 28 : /\d/.test(c) ? [21, 8, 0, 16, 0, 0, 1, 8, 8, 0][+c] : /[lr]/i.test(c) ? 8 : /[mn]/i.test(c) ? 4 : 0; return !t || (t === 8 && a.length > b.length) ? b : a; };
const speak = (k, v = {}) => String(DATA.words[k] ?? k).replace(/\{(\w+)(?::([^/}]*)\/([^}]*))?\}/g, (_, n, a, b) => { const s = String(v[n] ?? ''); return s + (a === undefined ? '' : ends(s, a, b)); });
/* 글자의 실제 폭을 재서 room보다 넓으면 그만큼 줄인다. 글꼴이 늦게 오면 다 온 뒤에 다시 그린다 */
const pen = document.createElement('canvas').getContext('2d'), family = getComputedStyle(document.querySelector('.slide') || document.body).fontFamily, broad = (s, size, weight = 500) => { pen.font = `${weight} ${size}px ${family}`; return pen.measureText(String(s ?? '').replace(/<[^>]*>/g, '').replace(/&\w+;/g, 'W').replace(/\d/g, '0')).width; }, snug = (s, size, weight, room, least = 13) => { const w = room > 0 ? broad(s, size, weight) : 0; return room > 0 && w > room ? Math.max(least, +(size * room / w).toFixed(1)) : size; };
const jobs = [], paint = (key, id, fn) => { jobs.push([key, id, fn]); draw(key, id, fn); }, draw = (key, id, fn) => { const el = document.getElementById(id); if (!el || DATA[key] == null) return; try { el.innerHTML = fn(DATA[key]); } catch (e) { console.warn(id, e.message); } };
/* 빈 값(null)은 0이 아니다. 폭을 세우지 않고 '자료 없음'으로 적으며, 짝이 되는 값이 비면 비율, 배수, 차이를 적지 않는다 */
const NONE = speak('none'), has = v => v != null && v !== '' && Number.isFinite(+v), whole = list => list.length > 0 && list.every(has), total = list => { const got = list.filter(has); return got.length ? got.reduce((a, v) => a + +v, 0) : null; }, tall = (v, k) => (has(v) ? v * k : null);
/* decs는 같은 그림이나 같은 항목 안에서 가장 긴 소수 자릿수. num의 셋째 값으로 넘기면 모두 그 자리까지 적는다 */
const decs = list => Math.max(0, ...list.filter(has).map(v => (String(+(+v).toFixed(6)).split('.')[1] || '').length));
const num = (v, d = 6, m = 0) => (!has(v) ? NONE : (+v).toLocaleString('ko-KR', { minimumFractionDigits: m, maximumFractionDigits: Math.max(d, m) }).replace('-', '−'));
const signed = (v, zero = speak('same')) => (!has(v) ? NONE : v === 0 ? zero : (v > 0 ? '+' : '') + num(v));
const put = (x, y, s, size = 18, weight = 500, side = 'start', cls = '', room = 0) => `<text x="${x}" y="${y}" text-anchor="${side}" class="${cls}" style="font-size:${snug(s, size, weight, room)}px;font-weight:${weight}">${frontUnit(s)}</text>`;
const rule = (x1, y1, x2, y2, c = INK, w = 2, dash = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const fold = (str, max) => { const out = [''], g = glueOf(str || ''), k = rateOf(str || ''); wordsOf(str || '').forEach(q => { const t = out[out.length - 1]; if (t && (t + g + q).length * k > max) out.push(q); else out[out.length - 1] = t ? t + g + q : q; }); return out; };
const lines = (x, y, str, max, size, gap, weight = 500, cls = '') => fold(str, max).map((t, i) => put(x, y + i * gap, t, size, weight, 'start', cls)).join('');
const big = (x, y, v, u, full, side = 'start', cls = '', room = 0) => { const need = room && v !== NONE ? broad(v, full, 800) + 3 + broad(u, Math.max(20, full * 0.42), 700) : 0, size = need > room ? Math.max(20, full * room / need) : full; return v === NONE ? put(x, y, NONE, Math.min(26, size), 700, side) : put(x, y, `${v}<tspan style="font-size:${Math.max(Math.min(20, size), size * 0.42)}px;font-weight:700" dx="3">${u}</tspan>`, size, 800, side, cls); };
const top = a => Math.max(...a.filter(v => v != null).map(v => Math.abs(v)), 1e-9);
/* 병풍 한 폭. 바닥선 y에서 h만큼 세운다. 접힌 각은 위아래를 같은 만큼 어슷하게 밀 뿐이라
   폭 안 어디서 재도 세로 길이가 h다. up이면 오른쪽이 뒤로 간다. h가 음수면 아래로 펼친다 */
function leaf(x, y, w, h, up, o = {}) {
  if (h == null) return rule(x + 4, y, x + w - 4, y, C.line, 2, '3 6');      // 값을 모르는 폭은 세우지 않는다. 0은 굵은 바닥선이다
  if (!h) return rule(x, y, x + w, y, C.lac, 3);
  const k = o.skew == null ? Math.min(16, w * 0.14) : o.skew, a = up ? 0 : -k, b = up ? -k : 0, p = `M${x} ${y + a}L${x + w} ${y + b}V${y + b - h}L${x} ${y + a - h}Z`, fill = o.fill || C.silk, t = o.trim == null ? 5 : o.trim;
  let s = `<path d="${p}" fill="${fill}" stroke="${C.lac}" stroke-width="${t}" stroke-linejoin="miter"${o.dash ? ' stroke-dasharray="11 7"' : ''}/>`;
  if (!up && !o.dash && !o.flat) s += `<path d="${p}" fill="#231A1C" fill-opacity=".09"/>`;
  return s;
}
/* 윗변이 비스듬하므로 폭 가운데의 짧은 눈금이 값을 읽는 높이다. 음수면 아랫변에 놓는다 */
function notch(x, y, w, h, k = Math.min(16, w * 0.14)) { const c = x + w / 2, r = Math.min(18, w * 0.2), t = y - k / 2 - h; return Math.abs(h) > 6 ? rule(c - r, t, c + r, t, C.lac, 7) : ''; }
/* 폭 안을 아래에서부터 몫만큼 칠한다. parts는 [[몫, 색]]이고 몫의 합이 h와 같은 자다 */
function fillLeaf(x, y, w, k1, up, parts, skew) { const k = skew, a = up ? 0 : -k, b = up ? -k : 0; let at = 0, s = ''; parts.forEach(([v, c]) => { const h = v * k1; if (h > 0) s += `<path d="M${x} ${y + a - at}L${x + w} ${y + b - at}V${y + b - at - h}L${x} ${y + a - at - h}Z" fill="${c}"/>`; at += Math.max(0, h); }); return s; }
/* 폭을 왼쪽부터 몫만큼 칠한 병풍 한 틀. 한 폭이 10%다 */
function hundred(x, y, w, h, parts) {
  const cw = w / 10, k = 10; let s = '';
  if (!parts) { for (let i = 0; i < 10; i++) s += leaf(x + i * cw, y, cw, h, i % 2 === 0, { skew: k, trim: 2, fill: 'none', dash: true }); return s; }
  for (let i = 0; i < 10; i++) { const px = x + i * cw, up = i % 2 === 0; s += leaf(px, y, cw, h, up, { skew: k, trim: 4 }); let at = 0; parts.forEach(([v, c]) => { const l = Math.max(at, i * 10), r = Math.min(at + v, (i + 1) * 10); if (r > l + 0.001 && c) { const f = q => (q - i * 10) / 10, Y = q => y + (up ? -k * f(q) : -k * (1 - f(q))); s += `<path d="M${x + l / 100 * w} ${Y(l)}L${x + r / 100 * w} ${Y(r)}V${Y(r) - h}L${x + l / 100 * w} ${Y(l) - h}Z" fill="${c}"/>`; } at += v; }); s += leaf(px, y, cw, h, up, { skew: k, trim: 4, fill: 'none' }); }
  return s;
}

/* 01 표지: 해마다 한 폭 */
paint('market', 'cover-screen', d => {
  const n = d.values.length, cw = 1440 / n, k = 430 / top(d.values), dark = d.forecast == null ? n : d.forecast; let s = `<path d="M0 806H1600V900H0Z" fill="var(--lac)"/>`;
  d.values.forEach((v, i) => { const x = 80 + i * cw, up = i % 2 === 0, key = d.marks.includes(i), h = has(v) ? Math.max(0, v * k) : null, sk = Math.min(16, cw * 0.14); s += leaf(x, 812, cw, h, up, { fill: i < dark ? (key ? C.red : C.silk) : (key ? C.blue : '#CFE3DC'), trim: 6 });
    if (v < 0) s += put(x + cw / 2, 790, num(v), Math.min(28, cw * 0.3), 800, 'middle');
    if (h > 80 && cw > 50) s += put(x + cw / 2, 812 - sk / 2 - h + 52, num(v), Math.min(40, cw * 1.35 / num(v).length), 800, 'middle', key ? 'pale' : '', cw - 8); s += n < 14 || i % 2 === 0 ? put(x + cw / 2, 852, d.names[i], Math.min(22, cw * 0.24), 700, 'middle', 'pale', cw - 4) : ''; });
  return s + put(1520, 884, d.caption || '', 20, 600, 'end', 'pale');
});

/* 02 요약 */
paint('summary', 'summary-screen', d => {
  const n = d.rows.length, cw = 900 / n, vals = d.rows.map(r => r[1]), neg = Math.max(0, ...vals.map(v => -v)), k = 400 / Math.max(neg + Math.max(0, ...vals), 1e-9), y0 = 500 - neg * k, sum = whole(vals) && !neg ? total(vals) : null; let s = '';
  d.rows.forEach(([name, v, c], i) => { const key = d.key.includes(i), x = i * cw; s += leaf(x, y0, cw, tall(v, k), i % 2 === 0, { fill: key ? C[c] : C.silk }) + notch(x, y0, cw, (v || 0) * k) + big(x + cw / 2, y0 - Math.max(0, v || 0) * k - 26, num(v, 6, decs(vals)), d.unit, key ? 46 : 34, 'middle', key && c === 'red' ? 'red' : '', cw - 8) + put(x + cw / 2, 540, name, 21, key ? 800 : 600, 'middle', '', cw - 8) + put(x + cw / 2, 570, sum > 0 ? speak('part', { p: num(v / sum * 100, 0) + '%' }) : '', 20, 500, 'middle', '', cw - 8); });
  s += put(980, 24, d.sayTitle, 20, 800); const h = 560 / d.says.length; d.says.forEach((q, i) => { const y = 42 + i * h; s += rule(980, y, 1440, y, INK, i ? 1.5 : 3) + put(980, y + 60, q[0], 38, 800, 'start', '', 460) + lines(980, y + 98, q[1], 25, 20, 29, 600); });
  return s;
});

/* 03 시계열: 전망이 없으면 모두 실적으로 그린다 */
/* 접힌 폭은 윗변이 비스듬하다. 가운데의 짧은 눈금이 값을 읽는 높이다 */
paint('market', 'market-screen', d => {
  const n = d.values.length, cw = 1440 / n, neg = Math.max(0, ...d.values.map(v => -v)), k = 400 / Math.max(neg + Math.max(0, ...d.values), 1e-9), y0 = 470 - neg * k, f = d.forecast == null ? n : d.forecast; let s = '';
  d.values.forEach((v, i) => { const x = i * cw, key = d.marks.includes(i), up = i % 2 === 0, h = Math.max(0, v || 0) * k; s += leaf(x, y0, cw, tall(v, k), up, { fill: i >= f ? (key ? '#DCE1F5' : 'none') : key ? C.red : C.silk, dash: i >= f }) + notch(x, y0, cw, h) + (key || n < 9 || i % 2 === 0 || cw > 90 ? (key ? big(x + cw / 2, y0 - h - 28, num(v), d.unit, Math.min(46, cw * 0.34), 'middle', i < f ? 'red' : '', cw * 1.5) : put(x + cw / 2, y0 - h - 26, num(v), has(v) ? Math.min(26, cw * 0.24) : 16, 700, 'middle', '', cw - 6)) : '') + (cw > 60 || i % 2 === 0 ? put(x + cw / 2, 504, d.names[i], Math.min(20, Math.max(16, cw * 0.2)), key ? 800 : 600, 'middle', '', cw - 6) : ''); });
  (d.notes || []).forEach(([a, b, t]) => { if (a > b) [a, b] = [b, a]; if (b >= n || !has(d.values[a]) || !has(d.values[b])) return; const x1 = (a + 0.5) * cw + 4, x2 = (b + 0.5) * cw - 4; s += rule(x1, 536, x2, 536, INK, 2.5) + rule(x1, 528, x1, 544, INK, 2.5) + rule(x2, 528, x2, 544, INK, 2.5) + put((x1 + x2) / 2, 574, t, 22, 700, 'middle', '', Math.max(120, x2 - x1)); });
  return s;
});

/* 04 비중 */
paint('mix', 'mix-screen', d => {
  const n = d.rows.length, h = 520 / n, ph = Math.min(120, h - 46); let s = '', lx = 0; const lost = d.rows.filter(r => !whole(r[1])).map(r => r[0]); if (lost.length) s += put(1440, 19, speak('lost', { list: lost.join(SEP) }), 17, 600, 'end');
  d.parts.forEach(([t, c]) => { s += `<rect x="${lx}" y="2" width="20" height="20" fill="${C[c]}"/>` + put(lx + 30, 19, t, 20, 700); lx += Math.max(62 + runOf(t) * 19, 50 + broad(t, 20, 700)); });
  d.rows.forEach(([name, vals], i) => { const y = 56 + i * h + ph + 12, share = whole(d.key.map(q => vals[q])) ? total(d.key.map(q => vals[q])) : null, low = h < 110, all = whole(vals) && total(vals) > 0 && Math.abs(total(vals) - 100) > 1.5 ? total(vals) / 100 : 1; let at = 0; /* 합이 100이 아닌 자료(금액, 인원)는 몫으로 바꿔 칠하고 숫자는 그대로 적는다 */ s += lines(0, y - ph / 2 - 4, name, 6, 22, 28, 800) + hundred(130, y, 1040, ph, vals.some(has) ? vals.map((v, j) => [(v || 0) / all, C[(d.parts[j] || d.parts[0])[1]]]) : null);
    vals.forEach((v, j) => { if (!has(v)) return; const x = 130 + (at + v / all / 2) * 10.4; s += put(x, y + 28, num(v, 6, decs(d.rows.flatMap(r => r[1]))), 20, d.key.includes(j) ? 800 : 600, 'middle', '', Math.max(40, v / all * 10.4 - 4)); at += v / all; });
    s += big(1440, y - ph / 2 + 10, num(share, 0), d.unit, low ? 32 : i === n - 1 ? 64 : 44, 'end', i === n - 1 ? 'red' : '', 250) + put(1440, y - ph / 2 + (low ? 32 : 42), d.keyName, low ? 16 : 20, 600, 'end', '', 250); });
  return s;
});

/* 05 나이별: 큰 항목을 폭 아래부터 칠한다 */
paint('age', 'age-screen', d => {
  const n = d.rows.length, cw = 1440 / n, k = 430 / top(d.rows.map(r => r[1])), sk = Math.min(16, cw * 0.14), order = Object.keys(d.colors || {}), rank = p => order.includes(p[0]) ? order.indexOf(p[0]) : order.length; let s = '';
  /* 같은 항목은 어느 나이대에서나 같은 색, 같은 차례로 쌓는다. 차례는 colors에 적은 순서이고, 그늘을 얹지 않아 색이 달라 보이지 않는다 */
  d.rows.forEach(([name, v, raw], i) => { const parts = [...(raw || [])].sort((a, b) => rank(a) - rank(b)), x = i * cw, up = i % 2 === 0, key = i === d.key, w = cw, y = 550, yl = y - sk * (up ? 0.12 : 0.88) + 7, yr = y - sk * (up ? 0.9 : 0.1) + 7; s += leaf(x, y, w, tall(v, k), up, { skew: sk, flat: 1 }) + (has(v) ? fillLeaf(x, y, w, k, up, parts.map((p, j) => [Math.max(0, Math.min(p[1] || 0, v - parts.slice(0, j).reduce((a, q) => a + (q[1] || 0), 0))), (d.colors || {})[p[0]] || C.line]), sk) : '') + leaf(x, y, w, tall(v, k), up, { skew: sk, fill: 'none', flat: 1 }); let at = 0;
    if (has(v)) parts.forEach((p, j) => { const h = Math.max(0, Math.min(p[1] * k, v * k - at)); if (h >= 22) s += put(x + 22, yl - at - h / 2, p[0], Math.min(21, cw * 0.09), 700, 'start', (d.colors || {})[p[0]] === C.red ? 'pale' : '', w - 54 - broad(num(p[1]), Math.min(24, cw * 0.1), 800)) + put(x + w - 22, yr - at - h / 2, num(p[1]), Math.min(24, cw * 0.1), 800, 'end', (d.colors || {})[p[0]] === C.red ? 'pale' : ''); at += h; });
    const rest = has(v) && parts.every(p => has(p[1])) ? v - parts.reduce((a, p) => a + p[1], 0) : 0; if (rest * k > 26) s += put(x + 22, yl - at - rest * k / 2, d.restName, 20, 500, 'start', '', w - 60 - broad(num(rest), 20, 600)) + put(x + w - 22, yr - at - rest * k / 2, num(rest), 20, 600, 'end');
    s += notch(x, y, w, (v || 0) * k, sk) + big(x + w / 2, y - (v || 0) * k - 30, num(v), d.unit, key ? 68 : 40, 'middle', key ? 'red' : '', w - 10) + put(x + w / 2, 590, key && i && d.rows[0][1] > 0 && has(v) ? name + SEP + speak('times', { b: d.rows[0][0], v: num(v / d.rows[0][1], 1, 1) }) : name, 23, 800, 'middle', '', w - 10); });
  return s;
});

/* 06 증감: 0선에서 위와 아래로 펼친다 */
paint('change', 'change-screen', d => {
  const n = d.rows.length, vals = d.rows.map(r => r[1]), pos = Math.max(0, ...vals), neg = Math.max(0, ...vals.map(v => -v)), k = 450 / Math.max(pos + neg, 1e-9), y0 = 62 + pos * k, cw = 1010 / n, sum = total(vals); let s = '';
  d.rows.forEach(([name, v], i) => { const x = i * cw, w = cw; s += leaf(x, y0, w, tall(v, k), i % 2 === 0, { fill: v < 0 ? '#C9D6D1' : v === top(vals) ? C.red : C.silk, skew: Math.min(9, w * 0.08) }) + notch(x, y0, w, (v || 0) * k, Math.min(9, w * 0.08)) + put(x + w / 2, v < 0 ? y0 - v * k + 44 : y0 - (v || 0) * k - 22, signed(v, d.same), has(v) ? Math.min(38, w * 0.3) : 18, 800, 'middle', v === top(vals) ? 'red' : '', w - 6) + fold(name, Math.max(4, Math.floor(w / 21))).map((t, j) => put(x + w / 2, v < 0 ? y0 - 24 - (fold(name, Math.max(4, Math.floor(w / 21))).length - 1 - j) * 24 : y0 + 30 + j * 24, t, 20, 700, 'middle', '', w - 4)).join(''); });
  s += rule(0, y0, 1010, y0, C.lac, 5) + put(1080, 30, d.total + (whole(vals) || !has(sum) ? '' : speak('skip')), 21, 800, 'start', '', 360) + rule(1080, 48, 1440, 48, INK, 3) + big(1080, 132, signed(sum, d.same), sum ? d.unit : '', 76, 'start', '', 360); d.says.forEach((t, i) => { const y = 200 + i * 170; s += rule(1080, y, 1440, y, INK, 1.5) + lines(1080, y + 40, t, 20, 21, 31, 600); });
  return s;
});

/* 07 가입률 */
paint('insure', 'insure-screen', d => {
  const n = d.rows.length, h = 602 / n, ph = Math.min(160, h - 80); let s = '';
  d.rows.forEach(([name, v, note], i) => { const y = i * h + ph + 72; s += put(0, y - ph - 34, name, 24, 800) + hundred(0, y, 900, ph, !has(v) ? null : [[Math.max(0, Math.min(100, v || 0)), C[d.color]]]) + big(930, y - ph + 62, num(v), v == null ? '' : d.unit, v == null ? 34 : 60, 'start', 'red', 215) + lines(930, y - ph + 98, note, 11, 20, 28, 600); });
  const x = 1160; s += put(x, 28, d.says[0], 20, 800, 'start', '', 280); const mx = top(d.says[1].map(r => r[1])), sh = 560 / d.says[1].length; d.says[1].forEach((r, i) => { const y = 44 + i * sh; s += rule(x, y, 1440, y, INK, i ? 1.5 : 3) + put(x, y + 40, r[0], 20, 700, 'start', '', 280) + big(x, y + 100, num(r[1]), d.says[2], 28 + 26 * (r[1] || 0) / mx, 'start', '', 280); });
  return s;
});

/* 08 가격 차이: 항목마다 세 폭 병풍. 높이는 최저 가격을 1로 둔 배수라 항목끼리도 견준다. 최저가 비거나 0이면 그 항목만 최고 가격에 맞춘다 */
paint('price', 'price-screen', d => {
  const n = d.rows.length, per = n > 6 ? Math.ceil(n / 2) : n, two = n > 6, gap = 34, w = (1440 - gap * (per - 1)) / per, H = two ? 150 : 350, most = Math.max(1, ...d.rows.map(q => q[1][0] > 0 ? top(q[1]) / q[1][0] : 1)); let s = '';
  d.rows.forEach(([name, v], i) => { const x = (i % per) * (w + gap), y = (two ? 200 : 420) + Math.floor(i / per) * 305, k = v[0] > 0 ? H / most / v[0] : H / top(v), cw = w / v.length, m = decs(v), key = i === d.key; v.forEach((q, j) => { const last = j === v.length - 1; s += leaf(x + j * cw, y, cw, tall(q, k), j % 2 === 0, { fill: key && last ? C.red : C.silk, skew: 7, trim: 4 }) + put(x + (j + 0.5) * cw, y - (q || 0) * k - 16, num(q, 6, m), has(q) ? Math.min(24, cw * 0.36) : 16, 700, 'middle', '', cw - 3) + (two ? '' : put(x + (j + 0.5) * cw, y + 28, d.labels[j], 20, 600, 'middle', '', cw - 3)); });
    const r = v[0] > 0 && has(v[v.length - 1]) ? num(v[v.length - 1] / v[0], 1) : null; s += r === null ? put(x, two ? y + 34 : y + 86, name, two ? 20 : 22, 800) + (two ? '' : rule(x, y + 50, x + w, y + 50, INK, 1.5)) : two ? put(x, y + 34, name, 20, 800, 'start', '', w - 14 - broad(`${r}${d.times}`, 24, 800)) + put(x + w, y + 34, `${r}${d.times}`, 24, 800, 'end', key ? 'red' : '') : rule(x, y + 50, x + w, y + 50, INK, key ? 3 : 1.5) + put(x, y + 86, name, 22, 800, 'start', '', w) + big(x, y + 154, r, d.times, key ? 64 : 44, 'start', key ? 'red' : '', w); });
  return s;
});

/* 09 경우 */
paint('cases', 'cases-screen', d => {
  const n = d.rows.length, cw = 1040 / n, all = [...d.rows.map(r => r[1]), d.now[1]], neg = Math.max(0, ...all.map(v => -v)), k = 330 / Math.max(neg + Math.max(0, ...all), 1e-9), y0 = 420 - neg * k, base = d.rows[d.base] ? d.rows[d.base][1] : null, yn = y0 - Math.min(16, cw * 0.14) / 2 - (d.now[1] || 0) * k, fs = Math.min(21, cw / 11); let s = '';
  d.rows.forEach(([name, v, facts], i) => { const x = i * cw, key = i === d.key, diff = has(v) && has(base) ? v - base : null; s += leaf(x, y0, cw, tall(v, k), i % 2 === 0, { fill: key ? C.red : C.silk }) + notch(x, y0, cw, (v || 0) * k) + big(x + cw / 2, y0 - Math.max(0, v * k) - 30, num(v), d.unit, key ? 60 : 44, 'middle', key ? 'red' : '', cw - 10) + (i !== d.base && diff !== null && v * k > 70 ? put(x + cw / 2, y0 - v * k + 46, speak('versus', { b: d.rows[d.base][0], v: signed(Math.round(diff * 1e6) / 1e6) }), fs, 700, 'middle', key ? 'pale' : '', cw - 24) : '') + put(x + 4, 462, name, Math.min(23, cw / 9), 800, 'start', '', cw - 12); facts.forEach((f, j) => { s += put(x + 4, 498 + j * 30, f[0], cw < 220 ? 16 : 20, 600, 'start', '', cw - 44 - broad(f[1] ?? NONE, cw < 220 ? 16 : 21, 800)) + put(x + cw - (cw < 220 ? 10 : 30), 498 + j * 30, f[1] ?? NONE, cw < 220 ? 16 : 21, 800, 'end'); }); });
  s += (has(d.now[1]) ? rule(0, yn, 1080, yn, C.lac, 3, '9 6') + put(1096, yn + 7, `${d.now[0]} ${num(d.now[1])}${d.unit}`, 21, 800, 'start', '', 344) : '') + rule(1096, 452, 1440, 452, INK, 3) + put(1096, 488, d.watch[0], 21, 800, 'start', '', 344) + lines(1096, 520, d.watch[1], 21, 20, 29, 600);
  return s;
});

/* 10 제안과 일정: 분기마다 한 폭, 시작 분기에 이름표를 건다 */
paint('next', 'next-screen', d => {
  const m = d.periods.length, n = d.rows.length, cw = 760 / m, h = 540 / n; let s = d.periods.map((p, i) => put((i + 0.5) * cw, 24, p, 21, 800, 'middle', '', cw - 8)).join('');
  d.rows.forEach((r, i) => { const y = 46 + i * h, ph = h - 34; for (let j = 0; j < m; j++) s += leaf(j * cw, y + ph, cw, ph - 12, j % 2 === 0, { fill: !has(r.at) ? 'none' : j === r.at ? C[r.color] : j > r.at ? C.silk : 'none', dash: has(r.at) && j < r.at, trim: 4, skew: 10 });
    const z = Math.min(1, h / 150); if (has(r.at)) s += put((r.at + 0.5) * cw, y + ph / 2 + 12 * z, d.start, Math.max(17, 24 * z), 800, 'middle', r.color === 'pine' ? '' : 'pale', cw - 24);
    s += rule(820, y, 1440, y, INK, i ? 1.5 : 3) + put(820, y + 50 * z, r.name, Math.max(20, 32 * z), 800, 'start', '', z < 0.8 ? 400 : 620) + put(820, y + 92 * z, r.first, Math.max(16, 22 * z), 600, 'start', '', 620) + put(z < 0.8 ? 1440 : 820, y + (z < 0.8 ? 50 : 128) * z, d.periods[r.at] ? speak('starts', { who: r.who, when: d.periods[r.at] }) : r.who, Math.max(16, 20 * z), 700, z < 0.8 ? 'end' : 'start', '', z < 0.8 ? 210 : 620); });
  return s;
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
if (document.fonts) document.fonts.ready.then(() => { jobs.forEach(q => draw(...q)); finish(); });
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


