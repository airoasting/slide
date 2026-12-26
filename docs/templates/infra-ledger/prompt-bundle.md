# 펀드 운용 보고서 슬라이드 프롬프트

## 0. 이 문서를 받았을 때 먼저 할 일

이 문서 하나에 `펀드 운용 보고서` 템플릿으로 슬라이드를 만드는 데 필요한 것이 모두 들어 있다. §1부터는 규칙이고, 실제 디자인은 부록 A의 원본 HTML이다. 다른 파일이나 URL을 찾지 않는다.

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

너는 `펀드 운용 보고서` 템플릿을 맡은 시니어 디자이너이자 카피라이터다. 이 템플릿은 자산 여러 개를 담은 펀드의 한 해 실적, 분배, 순자산, 내년 계획을 출자자에게 보고하는 덱이다.

사용자는 이 문서만 주거나, 템플릿 HTML, 주제와 자료, 짧은 부탁 가운데 하나를 함께 준다. 어느 경우든 디자인 시스템을 지키며 사용자의 내용으로 덱을 끝까지 만든다. HTML을 받지 않았으면 이 문서의 값과 부록의 조작 바 설명으로 새로 만든다.

- 산출물은 단일 HTML 파일이다. 사용자가 PPTX나 파워포인트를 분명히 말할 때만 §10을 따른다.
- 빠진 정보가 있어도 되묻느라 멈추지 않는다. 숫자를 하나도 받지 않고 주제만 받았을 때만 가안으로 채우고, 표지와 출처에 "가안"이라고 적는다. 자료를 일부라도 받았으면 받지 않은 값은 지어내지 않고 `null`로 둔다. 화면에는 "자료 없음"으로 남는다. 문장 속에 모르는 값이 있으면 그 말을 빼거나 "확인 필요"로 적는다. 가안으로 채운 값과 빈 값은 답변 끝에 세 줄 안으로 적는다.
- 요청받은 범위만 고친다. 채팅 답변은 합니다체로 쓴다.

고르지 않을 자리: 원금 손실, 환매 중단, 사고를 알리는 자리에는 쓰지 않는다. 그때는 risk-mono를 고른다. 자산이 하나뿐이면 방이 나뉘지 않아 장치가 일하지 않는다.

## 2. 디자인 시스템 (불변)

### 2.1 읽는 법

방 하나는 자산 하나이고, 방의 넓이는 투자금이다. 같은 평면도가 표지부터 마지막 장까지 같은 자리에 다시 나와서 청중은 방의 위치를 한 번만 익히면 된다. 평면은 `rooms()`가 투자금에서 계산한다. 큰 자산부터 줄을 세우며, 같은 값이면 언제나 같은 평면이 나온다.

- 회색 바닥 `.floor`: 차 있는 몫이다.
- 적갈 빗금 `.hatch`: 비어 있거나 목표에 모자란 몫이다. 방 넓이에 빈 비율을 곱한 만큼이다.
- 초록 바닥 `.floor-hot`: 그 장의 결론이다.
- 옅은 초록 바닥 `.floor-mint`: 견줘 볼 나머지다.
- 점선 벽 `.wall-new`: 앞으로 지을 몫이나 목표다.
- 먹색 빗금 `.hatch-line`: 빠져나간 금액이다.

도형의 크기는 모두 스크립트 맨 위의 `DATA`에서 계산한다. 그림에 숫자를 손으로 적지 않는다. 무엇이 얼마인지는 `key`로 그림 옆에 한 줄 적는다.

### 2.2 색

| 변수 | 값 | 쓰임 |
|---|---|---|
| `--paper` | `#F4F3EE` | 바탕 |
| `--ink` | `#1B1D1C` | 본문과 채운 도형 |
| `--mute` | `#565A56` | 보조 글과 출처 |
| `--line` | `#B9BAB2` | 괘선 |
| `--tile` | `#DDDED4` | 찬 바닥 |
| `--green` | `#0E6B4C` | 결론 방과 좋은 변화 |
| `--mint` | `#CFE3D8` | 견줘 볼 방 |
| `--warn` | `#A33B1F` | 빈 몫과 미달 |

새 색을 더하지 않는다. 좋고 나쁨을 색에만 맡기지 않고 모양, 빗금, 부호를 함께 쓴다.

### 2.3 글자

글꼴은 Pretendard 하나다. 1600x900 무대를 기준으로 아래 크기를 지킨다. 다른 언어로 만들 때는 §0의 언어 규칙이 앞선다.

| 자리 | 크기 | 화면에서 |
|---|---|---|
| 표지 제목 `.cv h1` | `4.9cqw` | 78.4px |
| 장 제목 `.hd h2` | `2.8cqw` | 44.8px, 한 줄 |
| 부제 `.hd p` | `1.5cqw` | 24px |
| 문서 이름 `.foot b` | `1.0625cqw` | 17px, 본문 오른쪽 끝에 맞춤 |
| 표와 설명 글 | `1.25cqw`에서 `1.3cqw` | 20px 안팎 |
| 출처와 주석 `.foot` | `1.0625cqw` | 17px |
| 그림 글자 | `.s 20`, `.t 20`, `.h 23`, `.v 36`, `.g 66` | 가장 작은 글자 20px |

출처와 주석도 17px이다. 모든 글은 16px 이상이다.

### 2.4 무대와 여백

- 무대는 16:9 `.sl-frame`이고 크기 단위는 `cqw`와 `cqh`다. px 상한을 둔 `clamp()`를 쓰지 않는다.
- 제목 묶음 `.hd`는 위 `6cqh`, 본문 `.body`는 위 `23.6cqh`에서 아래 `12.6cqh`까지, 좌우 여백은 `5cqw`다.
- `data-hd="title"`, `data-hd="sub"`, `data-hd="body"`를 지우지 않는다. 표지와 마무리 장은 `section`에 `data-hd-skip`을 붙인다.
- 카드, 그림자, 둥근 상자를 쓰지 않는다. 줄 간격과 괘선으로 나눈다. 숫자가 올라가는 움직임도 쓰지 않는다.

## 3. 슬라이드 레이아웃 카탈로그

장마다 `section.slide`에 `data-id`가 있고, 그림은 아래 `svg` id를 찾아 그린다.

| 순서 | `data-id` | 쓰임 | 그림 id | 그림 | DATA 키 |
|------|-------|------|-------|------|-------|
| 1 | `cover` | 표지 | `p-cover` | 자산 평면도와 빈 몫. 바깥벽의 초록 문은 폭이 그 자산의 한 해 이익에 비례함 | `cover`(`door`는 문을 읽는 법), `assets` |
| 2 | `summary` | 요약 | `p-sum` | 지표마다 방 하나. 방의 폭 = 목표, 찬 바닥 = 실적. 넘긴 몫은 문밖의 초록 바닥, 모자란 몫은 붉은 테두리를 두른 빗금(아주 얇으면 붉은 칸) | `summary` |
| 3 | `assets` | 자산별 이익 | `p-assets` | 방 안에 같은 축척의 이익 바닥 | `profit`, `assets` |
| 4 | `occupancy` | 가동률 | `p-occ` | 방마다 빗금으로 남은 빈 몫 | `occ`, `assets` |
| 5 | `cash` | 현금의 쓰임 | `p-cash` | 현금이익을 나눈 방. 이름이 벽에 닿을 만큼 좁은 방은 벽 밖 아래로 선을 빼서 적음 | `cash` |
| 6 | `payout` | 분배 추이 | `p-pay` | 투자금 바닥에서 해마다 돌려준 폭. 합이 작으면 10% 단위로 잘라 넓게 그리고 오른쪽 벽을 비움. 빈 바닥에 남은 몫을 적음 | `pay` |
| 7 | `nav` | 순자산 변화 | `p-nav` | 더해진 방과 빠진 방 | `nav` |
| 8 | `risk` | 민감도 | `p-risk` | 기준 벽이 밀린 거리 | `risk` |
| 9 | `plan` | 신규 투자 | `p-plan` | 기존 평면 옆 점선 방. 이름, 금액, 상태는 방 밖 오른쪽에 적음 | `plan`, `assets` |
| 10 | `close` | 다음 조치 | `p-close` | 채워야 할 방 하나 | `close`, `assets` |

### 3.1 다른 내용에 넣는 법

- 다른 업종: 점포 여러 곳(넓이 = 매장 면적, 빗금 = 공실), 공장(넓이 = 생산 능력, 빗금 = 쉬는 설비), 병원(넓이 = 병상 수, 빗금 = 빈 병상), 예산(넓이 = 부서 예산, 빗금 = 미집행액)으로 바꾼다.
- 증감: `p-nav`처럼 더해진 방과 빠진 방을 같은 축척으로 나란히 놓는다.
- 전후: 같은 평면에서 빗금의 폭만 바꾼다. 방의 넓이는 그대로 둔다.
- 일정과 계획: `p-plan`처럼 기존 평면 옆에 점선 방을 붙인다. 넓이는 기존 방과 같은 축척이다.
- 기준값이 흔들리는 폭은 `p-risk`처럼 벽이 밀린 거리로 그린다.

## 4. 콘텐츠 작성 규칙

- 화면 문장은 개조식으로 "~함", "~됨"처럼 끝낸다. 숫자를 말할 때 "~임"만 되풀이하지 않고 "줄어듦", "넘김", "필요함" 같은 동사로 끝낸다. 합니다체를 섞지 않는다.
- 제목은 결론 한 문장이며 한 줄에 넣는다. 띄어쓰기를 빼고 34자 안팎이다. 주제 이름만 적지 않는다.
- 부제에는 무엇을, 어떤 단위로, 언제 잰 값인지 적는다.
- 나쁜 소식을 먼저 말하고 대책을 붙인다. 목표, 전망, 요청, 잠정치는 그렇다고 적는다.
- 늘어난 것과 줄어든 것이 섞이면 기여율의 분모는 같은 방향의 합으로 두고 주석에 적는다.
- 돈을 요청하면 금액, 얻는 이익, 회수 시점, 나쁜 경우를 한 장에 둔다.
- 마지막 장의 제목은 언제까지 무엇을 얼마나 요청하는지 적는다.
- 영문 머리표를 쓰지 않는다. 꼭 필요한 약어는 처음 나올 때 한글로 푼다.
- 본문 장은 띄어쓰기를 빼고 450자, 서서 발표하는 덱은 300자를 넘기지 않는다.
- 네 자리부터 쉼표를 넣고, 소수 자릿수는 같은 열, 같은 그림, 같은 지표 안에서 가장 긴 것에 맞춘다(6과 5.8이 함께 있으면 6.0과 5.8). 모두 정수이면 .0을 붙이지 않는다. 변화가 없으면 "같음"이라고 쓴다.

## 5. 보존, 교체, 추가

- 보존: 읽는 법, 색의 뜻, `.hd`와 `.foot` 구조, 무대 CSS, 조작 바, 이동 코드, 인쇄 규칙이다.
- 교체: 표지의 회사 이름 `.co`, 제목, 부제, 오른쪽 설명 글, 출처, 문서 이름, `DATA` 전체다. 회사 이름이 24자여도 `.co`의 폭 안에서 줄이 바뀐다.
- 추가: 카탈로그의 장을 복사하고 `data-id`, svg `id`, `DATA` 키를 새 이름으로 바꾼 뒤 `paint()` 묶음을 하나 더 만든다. 같은 svg id를 두 번 쓰지 않는다.

`DATA`를 고칠 때는 다음을 지킨다. `assets`를 여섯 장이 함께 쓴다. 투자금, 이익, 가동률, 목표를 여기서만 고친다. 표 `t-assets`와 `t-occ`도 `assets`에서 합계와 비중을 계산한다. `profit.hot`, `close.hot`, `cash.hot`, `risk.hot`에는 이름을 그대로 적는다. 모르는 숫자는 `null`로 두고, 화면에는 단위 없이 "자료 없음"이 나온다. 투자금을 모르는 자산은 평면도에 방을 그리지 못하므로 그림 위에 "방 없음"으로 이름을 남기고 표에는 그대로 둔다. 가동률을 모르는 방은 색 없이 비워 두고, 전체 가동률은 아는 자산만으로 계산해 "(빈 칸 제외)"를 붙인다. 이익이 하나라도 비면 비중을 적지 않는다. 목표가 없는 지표는 막대와 넘김, 부족 판정 없이 값만 보인다. 뺀 사실을 각주에 적고, 숫자를 넣어 쓴 `total`, `word`, `now` 문장도 함께 고친다. 금액 단위는 `unit`과 줄임말 `short`에서 바꾼다.

- 항목마다 `say`가 있다. 그림을 못 보는 사람에게 읽어 줄 결론 문장이다. 숫자를 바꾸면 함께 고친다.
- 제목, 부제, HTML에 적은 설명 글은 `DATA`에서 계산하지 않는다. 숫자를 바꾸면 손으로 맞춘다.
- 항목이나 장을 지워도 나머지 장은 그려진다. `paint()`가 없는 자리를 건너뛴다.

### 5.1 말, 방향, 숫자를 바꾸는 법

- 그림과 제목에 코드가 적는 말은 `DATA.words`에 있다. `{n}` 자리에는 값이 들어가고, `{n:으로/로}`는 앞말의 받침에 맞는 조사를 고른다. 문장을 바꿔도 중괄호 이름은 그대로 둔다. 코드 본문은 고치지 않는다.
- 다른 언어로 만들 때 바꾸는 자리는 여섯 곳이다. (1) `DATA.words`의 말. 조사 틀은 `{n}`으로 줄인다. (2) `DATA` 안의 이름, 단위, 설명, 읽는 법. (3) HTML의 제목, 부제, 주, 출처, `aria-label`과 문서 `<title>`. (4) `<html lang>`. (5) 날짜와 금액의 단위. 영어는 억을 0.1 billion이나 100 million으로 바꿔 숫자까지 다시 셈하고, 일본어는 億를 그대로 쓴다. (6) 글꼴. 일본어와 중국어 글꼴, 줄바꿈, 조작 바의 말은 공용 코드가 `<html lang>`을 보고 바꾸므로 따로 고치지 않는다. 끝나면 화면에 한글이 남았는지 찾는다.
- 다른 언어의 단위와 이음 글. 화폐 기호는 단위 맨 앞에 적으면(`'$M'`, `'¥'`) 숫자 앞으로 옮겨 $1,200M으로 적는다. 앞으로 옮길 기호는 `DATA.words.pre`에서 정하고, 화폐 기호가 없는 단위는 그대로 뒤에 붙는다. 숫자와 단위 사이를 띄우려면 단위 앞에 빈칸을 넣는다(`' people'`). 여러 이름은 `words.sep`의 글로 잇는다(일본어는 `'、'`). 비율의 차이에 붙는 `%p`는 `gapUnit`에서 바꾼다(영어는 `{ '%': 'pp' }`). 그림 속 긴 글의 줄 나눔과 글자 폭은 코드가 언어에 맞춰 잰다.
- 영어는 같은 뜻이라도 한국어보다 가로로 1.3배에서 1.8배 길다. 이름표는 두세 낱말로 줄이고, 제목이 한 줄을 넘으면 글자를 줄이지 말고 문장을 줄인다. 일본어와 중국어는 띄어 쓰지 않은 그대로 적는다. 그림 속 긴 설명은 코드가 낱말 사이에서 나눈다.
- 숫자는 `DATA`에 적은 소수 자리를 따른다. 가동률 표와 평면도, `pay`, `risk`, `summary`의 실적과 목표는 함께 읽는 값 가운데 가장 긴 자릿수로 코드가 맞춘다(6과 5.8은 6.0과 5.8). 자리를 줄이려면 `DATA`에서 줄여 적고 주에 밝힌다. 나눗셈으로 얻은 비율만 코드가 반올림한다.
- 이름표가 길면 글자가 저절로 줄어든다. 16px보다 작아졌으면 이름을 줄여 16px 이상으로 되돌린다.
- `DATA` 밖의 부제, 주, 출처, 표지에 적힌 해와 달은 코드가 바꾸지 않는다. 견본의 연도와 월을 검색해 새 날짜로 바꾼다.
- `summary`의 방은 목표의 1.34배까지만 문밖으로 그린다. 그보다 크면 숫자로 읽는다. 모자란 몫이 아주 작아도 빗금은 6px로 보인다. 값이나 목표가 비면 빈 방에 "자료 없음"을 적는다.
- `summary.rows`는 높을수록 좋은 값이 기본이다. 낮을수록 좋은 값에는 `low: 1`을 단다. `word`를 빼면 목표와의 차이와 판정 낱말을 코드가 적는다. `word`를 직접 적었으면 숫자를 바꿀 때 함께 고친다.
- `pay`는 돌려준 몫의 합보다 조금 넓게(예시는 31.9%라 40%까지) 그린다. `cut`은 어디까지 그렸는지, `left`는 빈 바닥에 크게 적는 남은 몫이고 `{v}`에 값이 들어간다. `leftNote`는 그 아래 두 줄이며 목표를 바꾸면 함께 고친다.
- `occ`와 `pay`의 단위는 `unit`이다. `risk`의 비율은 `of`에 적은 단위로 보이고, `of`가 없으면 `unit`을 따른다. 비율끼리의 차이에 붙는 단위는 `gapUnit`이다.
- 비중을 셈할 수 없는 표에서는 비중 열이 사라진다.

## 6. 확장 규칙

- 3장: `summary`, `occupancy`, `close`. 5장: `cover`와 `cash`를 더한다.
- 25장까지 늘릴 때는 자산마다 한 장을 더하고, 평면도에서 그 방만 `.floor-hot`으로 칠해 위치를 알린다.
- 자산이 10개를 넘으면 투자금이 가장 작은 몇 곳은 방 안에 이름을 적지 못하고 그림 위에 "작은 방"으로 적는다. 이때는 권역이나 종류로 나눠 평면도를 두 장으로 만든다. 표에는 모든 자산이 남는다.
- 장의 순서는 결론, 까닭, 처방, 요청을 따른다. 장 수는 자료의 양에 맞추고 견본의 10장을 채우려고 내용을 만들지 않는다.
- 상한은 자산 12개, `summary` 지표 8개, `cash` 항목 10개, `pay` 12년, `risk` 변수 10개, `plan`의 새 방 4개다. 넘으면 장을 나눈다.
- 배율은 가장 큰 값에서 계산한다. 값이 10배로 커져도 제목을 덮지 않는다.

## 7. 작업 절차

1. 받은 자료에서 결론 한 문장과 읽는 사람이 할 일을 정한다.
2. 합계, 비중, 증감을 다시 계산한다. 맞지 않으면 맞는 값을 쓰고 답변에 적는다.
3. 도형 하나가 뜻할 양을 정하고 `key`에 적는다.
4. 카탈로그에서 장을 골라 제목부터 쓴다. 제목만 이어 읽어도 이야기가 되어야 한다.
5. `DATA`를 바꾸고 HTML 글을 맞춘다.
6. 1600x900에서 모든 장을 열어 겹침, 잘림, 빈 그림을 고친다. 인쇄 미리보기도 본다.

## 8. 자주 하는 실수

- 11월 말 순자산과 12월 분배금을 따로 적어 두 번 센 것처럼 보이게 한다. 순자산이 미지급 분배금을 이미 뺀 값인지 그 장에 적는다.
- 약어를 풀이 없이 쓴다. 처음 나오는 장에 한글 이름과 풀이를 둔다.
- 지표 넷 중 하나가 모자란데 "모두 달성"으로 묶는다. 모자란 지표의 이름과 차이를 제목에 적는다.
- 결론 색을 한 장에서 여러 곳에 쓴다. 무엇을 봐야 하는지 흐려진다.
- 그림만 키우고 읽는 법 한 줄을 지운다. `key`가 없으면 장식이 된다.

## 9. 출력 계약과 점검표

- 응답은 전체 HTML, 한 줄 요약, 필요하면 가안으로 채운 값과 빈 값을 세 줄 안으로 적은 글이다. HTML은 `<!DOCTYPE html>`로 시작하고 `</html>`로 끝나는 완성 파일 하나다. 중간을 줄이거나 "나머지는 같음"으로 대신하지 않는다. 길어서 끊기면 끊긴 곳부터 이어서 쓴다.
- 외부 스크립트를 넣지 않는다. 스크립트는 `(() => { ... })()` 안에 두고, `window.showSlide(i)`와 이동 코드를 그리는 코드보다 먼저 정의한다.
- 점검: 평면도 방 넓이의 합이 투자금 합계와 맞는가. 분배금과 순자산의 관계를 적었는가. 투자 권유로 읽히는 문장이 없는가.
- 점검: 모든 장이 한 화면에 들어가는가. 제목이 한 줄인가. 콘솔 오류가 없는가. `NaN`, `Infinity`, `undefined`가 보이지 않는가.
- 점검: 견본의 회사 이름과 숫자가 남지 않았는가. 가안으로 채운 값을 답변에 적었는가.

## 10. PPTX 출력 모드

사용자가 PPTX를 분명히 요청할 때만 쓴다.

- 13.333x7.5인치 무대에 1600x900 좌표를 그대로 비례해 옮긴다. 1px은 0.6pt다. 배포용은 가장 작은 글자를 10pt로 두고, 서서 발표하면 본문을 14pt 이상으로 키우고 글을 줄인다.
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
<title>펀드 운용 보고서</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css">
<style>
:root{--paper:#F4F3EE;--ink:#1B1D1C;--mute:#565A56;--line:#B9BAB2;--tile:#DDDED4;--green:#0E6B4C;--mint:#CFE3D8;--warn:#A33B1F}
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

.hd{position:absolute;left:5cqw;right:5cqw;top:6cqh}
.hd h2{font-size:2.8cqw;line-height:1.25;font-weight:700;letter-spacing:-.035em;white-space:nowrap}
.hd p{margin-top:1.2cqh;font-size:1.5cqw;line-height:1.45;font-weight:600;color:var(--mute)}
.body{position:absolute;left:5cqw;right:5cqw;top:23.6cqh;bottom:12.6cqh}
/* 표제란: 도면 아래 칸처럼 출처와 문서 이름을 나눠 적는다 */
.foot{position:absolute;left:5cqw;right:5cqw;bottom:3.2cqh;min-height:5.4cqh;display:grid;grid-template-columns:1fr auto;border-top:3px solid var(--ink);font-size:1.0625cqw;line-height:1.45;color:var(--mute)}
.foot span{padding-top:1cqh}.foot b{margin:1cqh 0 0 2cqw;padding-left:1.4cqw;border-left:1.5px solid var(--ink);font-size:1.0625cqw;font-weight:700;color:var(--ink);white-space:nowrap}
.two{display:grid;gap:3.4cqw}
/* 평면도: 벽, 찬 바닥, 빈 바닥(빗금), 결론 방 */
.wall{fill:none;stroke:var(--ink);stroke-width:9}.wall-in{fill:none;stroke:var(--ink);stroke-width:5}.wall-new{fill:none;stroke:var(--green);stroke-width:5;stroke-dasharray:14 9}
.floor{fill:var(--tile)}.floor-hot{fill:var(--green)}.floor-mint{fill:var(--mint)}.void{fill:#FBFAF6}.hatch{stroke:var(--warn);stroke-width:2.4}.lack{fill:none;stroke:var(--warn);stroke-width:6}.hatch-line{stroke:var(--mute);stroke-width:1.6}
.thin{stroke:var(--line);stroke-width:1.6;fill:none}.thick{stroke:var(--ink);stroke-width:4;fill:none}.dim{stroke:var(--ink);stroke-width:1.6;fill:none}
.t{font-size:20px;font-weight:600}.s{font-size:20px;font-weight:500;fill:var(--mute)}.h{font-size:23px;font-weight:700;letter-spacing:-.02em}.v{font-size:36px;font-weight:700;letter-spacing:-.04em}.g{font-size:66px;font-weight:700;letter-spacing:-.055em}
.on{fill:#fff}.gr{fill:var(--green)}.wa{fill:var(--warn)}
.col{display:flex;flex-direction:column;justify-content:center}
.lst li{display:flex;justify-content:space-between;align-items:baseline;gap:1.4cqw;padding:1.45cqh 0;border-bottom:1.5px solid var(--line);font-size:1.3cqw;font-weight:500;line-height:1.5}
.lst{border-top:4px solid var(--ink)}.lst b{font-size:1.4cqw;font-weight:700;white-space:nowrap}.lst .key b{font-size:2.5cqw;line-height:1.15;color:var(--green);letter-spacing:-.04em}.lst .bad b{color:var(--warn)}
.say{margin-top:2.4cqh;font-size:1.3cqw;line-height:1.6;font-weight:500}
.terms{position:absolute;left:0;right:0;bottom:0;display:grid;grid-template-columns:repeat(4,1fr);gap:2cqw;border-top:1.5px solid var(--line);padding-top:1.4cqh}
.terms div{font-size:1.25cqw;line-height:1.45;color:var(--mute);font-weight:500}.terms dt{font-size:1.3cqw;font-weight:700;color:var(--ink)}.terms dd{margin:0;text-wrap:balance}
.tb{width:100%;border-collapse:collapse;font-size:1.25cqw;font-weight:500}
.tb th{font-size:1.15cqw;font-weight:600;color:var(--mute);text-align:right;padding:0 0 1cqh;border-bottom:4px solid var(--ink)}
.tb td{padding:1.5cqh 0;text-align:right;border-bottom:1.5px solid var(--line)}
.tb th:first-child,.tb td:first-child{text-align:left}.tb .on td{font-weight:700;color:var(--green)}.tb .low td{font-weight:700;color:var(--warn)}.tb .all td{font-weight:700;border-bottom:0}
.acts li{display:grid;grid-template-columns:6.4cqw 1fr;gap:1.2cqw;padding:1.9cqh 0;border-bottom:1.5px solid var(--line);font-size:1.26cqw;line-height:1.55;font-weight:500}
.acts{border-top:4px solid var(--ink)}.acts b{font-size:1.3cqw;font-weight:700}.acts strong{display:block;font-size:1.5cqw;line-height:1.4;font-weight:700}
/* 표지 */
.full{position:absolute;inset:0}
.co{position:absolute;left:5cqw;top:7cqh;width:31cqw;font-size:1.35cqw;line-height:1.4;font-weight:700}
.cv h1{position:absolute;left:5cqw;top:24cqh;font-size:4.9cqw;line-height:1.16;font-weight:700;letter-spacing:-.055em}
.cv .lead{position:absolute;left:5cqw;top:47cqh;width:29cqw;font-size:1.4cqw;line-height:1.65;font-weight:500}
.cv .meta{position:absolute;left:5cqw;bottom:7cqh;font-size:1.1cqw;line-height:1.75;color:var(--mute);font-weight:500}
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
<div class="full"><svg id="p-cover" viewBox="0 0 1600 900"></svg></div>
<p class="co">한빛인프라자산운용</p>
<h1 data-room="33">코어인프라 2호<br>2026 운용 보고</h1>
<p class="lead">분배수익률은 6.0%로 목표 5.8%를 넘김. 가동률은 물류센터 공실 때문에 목표에 0.4%p 부족함.</p>
<p class="meta">출자자 연례 총회, 2026년 12월 4일<br>기준일 2026년 11월 30일</p>
</section>
<section class="slide " data-id="summary">
<header class="hd"><h2 data-hd="title">핵심 지표 4개 중 3개를 달성했고 가동률은 목표에 0.4%p 부족함</h2><p data-hd="sub">핵심 지표의 2026년 실적과 연초 목표(2026년 11월 30일 기준)</p></header>
<div class="body" data-hd="body"><div style="position:absolute;left:0;right:0;top:0;height:74%"><svg id="p-sum" viewBox="0 0 1440 424"></svg></div><dl class="terms"><div><dt>상환여력(DSCR)</dt><dd>빚 갚을 현금을 원리금으로 나눈 배수</dd></div><div><dt>영업현금이익(EBITDA)</dt><dd>이자, 세금, 감가상각을 빼기 전 이익</dd></div><div><dt>순자산(NAV)</dt><dd>자산 시가에서 빚과 미지급금을 뺀 금액</dd></div><div><dt>누적 성과</dt><dd>순 내부수익률 8.2%, 분배 0.25배, 순자산까지 더해 1.41배</dd></div></dl></div>
<footer class="foot"><span>출처: 한빛인프라자산운용 운용 원장(2026.11.30 기준). 누적 성과는 보수를 뺀 뒤의 값이며 배수의 분모는 납입 투자금임</span><b>코어인프라 2호 2026 운용 보고</b></footer>
</section>
<section class="slide " data-id="assets">
<header class="hd"><h2 data-hd="title">도로와 데이터센터 두 곳이 영업현금이익의 59.7%를 냄</h2><p data-hd="sub">자산별 투자금과 한 해 영업현금이익(억 원, 2026년 1~11월 연환산)</p></header>
<div class="body" data-hd="body"><div class="two" style="grid-template-columns:49cqw 1fr;height:100%"><svg id="p-assets" viewBox="0 0 784 574"></svg><div class="col"><table class="tb" id="t-assets"></table></div></div></div>
<footer class="foot"><span>주: 영업현금이익은 펀드 지분 몫임(데이터센터 70%, 연료전지 60%). 출처: 자산별 관리회계(2026.01~11)</span><b>코어인프라 2호 2026 운용 보고</b></footer>
</section>
<section class="slide " data-id="occupancy">
<header class="hd"><h2 data-hd="title">빈 바닥의 절반이 당진 물류센터 한 곳에서 생김</h2><p data-hd="sub">자산별 가동률과 목표(%, 2026년 1~11월 평균, 물류센터와 데이터센터는 임대율)</p></header>
<div class="body" data-hd="body"><div class="two" style="grid-template-columns:49cqw 1fr;height:100%"><svg id="p-occ" viewBox="0 0 784 574"></svg><div class="col"><table class="tb" id="t-occ"></table><p class="say">7월에 임차인 1곳의 계약이 끝남. 후속 2곳과 협의 중이며 2027년 6월까지 95% 회복이 목표임.</p></div></div></div>
<footer class="foot"><span>주: 전체 가동률 97.1%는 투자금 가중 평균임(목표 97.5%). 출처: 자산별 운영 월보(2026.01~11)</span><b>코어인프라 2호 2026 운용 보고</b></footer>
</section>
<section class="slide " data-id="cash">
<header class="hd"><h2 data-hd="title">영업현금이익 880억 원 중 432억 원을 12월에 출자자에게 분배함</h2><p data-hd="sub">한 해 영업현금이익이 나뉘는 곳(억 원, 2026년 연환산)</p></header>
<div class="body" data-hd="body"><div class="two" style="grid-template-columns:53cqw 1fr;height:100%"><svg id="p-cash" viewBox="0 0 848 574"></svg><div class="col"><ul class="lst"><li class="key"><span>상환여력(DSCR)</span><b>2.35배</b></li><li><span>빚 갚는 데 쓸 수 있는 현금</span><b>777억 원</b></li><li><span>갚은 원금과 이자</span><b>330억 원</b></li><li><span>대출 약정이 정한 하한</span><b>1.20배</b></li></ul><p class="say">분배금 432억 원은 12월 21일에 지급할 예정임. 11월 30일 순자산 8,403억 원은 이 미지급 분배금을 이미 뺀 금액임.</p></div></div></div>
<footer class="foot"><span>주: 777억 원은 영업현금이익에서 유지 투자 68억 원과 법인세 35억 원을 뺀 값임. 출처: 펀드 현금흐름 원장</span><b>코어인프라 2호 2026 운용 보고</b></footer>
</section>
<section class="slide " data-id="payout">
<header class="hd"><h2 data-hd="title">분배수익률이 4년 동안 4.1%에서 6.0%로 오름</h2><p data-hd="sub">납입 투자금 대비 연간 분배수익률(%, 2022~2026년 실적과 2027년 목표)</p></header>
<div class="body" data-hd="body"><svg id="p-pay" viewBox="0 0 1440 574"></svg></div>
<footer class="foot"><span>주: 해마다 납입액이 달라 누적 분배 배수는 0.25배임. 2027년 목표에는 신규 투자 800억 원의 효과를 넣지 않음. 출처: 분배 결의 원장</span><b>코어인프라 2호 2026 운용 보고</b></footer>
</section>
<section class="slide " data-id="nav">
<header class="hd"><h2 data-hd="title">순자산이 7,950억 원에서 8,403억 원으로 453억 원 늘어남</h2><p data-hd="sub">기초 순자산에서 기말 순자산까지 더해진 금액과 빠진 금액(억 원, 2026년)</p></header>
<div class="body" data-hd="body"><svg id="p-nav" viewBox="0 0 1440 574"></svg></div>
<footer class="foot"><span>주: 운용 수익 470억 원과 평가 변동 115억 원의 합 585억 원은 기초 순자산의 7.4%임. 3월 납입분을 반영하면 7.2%임. 출처: 외부 평가기관, 펀드 원장</span><b>코어인프라 2호 2026 운용 보고</b></footer>
</section>
<section class="slide " data-id="risk">
<header class="hd"><h2 data-hd="title">전력 단가가 10% 내리면 2027년 분배수익률이 5.86%로 떨어질 전망임</h2><p data-hd="sub">변수가 나빠지거나 좋아질 때 2027년 분배수익률의 변화(%p, 기준 6.1%)</p></header>
<div class="body" data-hd="body"><svg id="p-risk" viewBox="0 0 1440 574"></svg></div>
<footer class="foot"><span>주: 변수는 하나씩만 바뀐다고 가정함. 금리와 통행량이 함께 나빠지면 0.36%p 떨어짐. 출처: 2027년 사업계획 모델</span><b>코어인프라 2호 2026 운용 보고</b></footer>
</section>
<section class="slide " data-id="plan">
<header class="hd"><h2 data-hd="title">남은 약정 800억 원을 2027년 5월까지 두 곳에 투자할 계획임</h2><p data-hd="sub">신규 투자 두 건의 규모와 진행 상태(억 원, 2027년)</p></header>
<div class="body" data-hd="body"><div class="two" style="grid-template-columns:53cqw 1fr;height:100%"><svg id="p-plan" viewBox="0 0 848 574"></svg><div class="col"><ul class="acts"><li><b>1월</b><span><strong>김포 데이터센터 2기 350억 원</strong>승인됨. 1월 200억 원, 5월 150억 원 납입</span></li><li><b>3월</b><span><strong>평택 전력저장장치 450억 원</strong>1~2월 실사 뒤 심의. 통과하면 5월 납입</span></li><li><b>보류</b><span><strong>울산 수소충전 280억 원</strong>남은 약정이 없어 후속 펀드에서 검토함</span></li></ul><p class="say">평택 건이 부결되면 450억 원은 부르지 않고 약정으로 남김.</p></div></div></div>
<footer class="foot"><span>주: 펀드 약정 8,000억 원 중 7,200억 원을 투자함. 두 건의 수익은 2028년부터 반영할 전망임. 출처: 투자위원회 안건 목록(2026.11)</span><b>코어인프라 2호 2026 운용 보고</b></footer>
</section>
<section class="slide" data-id="close" data-hd-skip>
<header class="hd"><h2>물가 연동과 물류센터 회복으로 2027년 분배 6.1%를 목표로 함</h2><p>목표를 지키기 위해 2027년 상반기에 마칠 일</p></header>
<div class="body two" style="grid-template-columns:46cqw 1fr"><svg id="p-close" viewBox="0 0 736 574"></svg>
<div class="col"><ul class="acts"><li><b>1월</b><span><strong>변동금리 차입 1,000억 원을 고정금리로 전환</strong>금리 1%p 상승 영향 0.29%p에서 0.15%p로 축소. 재무팀</span></li><li><b>3월</b><span><strong>평택 전력저장장치 투자심의</strong>450억 원, 투자팀</span></li><li><b>6월</b><span><strong>당진 물류센터 임대율 95% 회복</strong>임차 협의 결과를 매달 공지함. 자산관리팀</span></li><li><b>나쁜 경우</b><span><strong>물류센터와 물가 연동이 모두 빗나가면 5.95%</strong>물류센터만 빗나가면 6.07%. 5월에 다시 보고함</span></li></ul></div></div>
<footer class="foot"><span>주: 2026년 6.00% + 물가 연동 0.12 + 물류 회복 0.07 − 고정금리 전환 이자 0.05 = 6.14%. 회사와 수치는 모두 가안이며 투자 권유가 아님</span><b>코어인프라 2호 2026 운용 보고</b></footer>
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
/* 함께 읽는 값끼리 가장 긴 자릿수로 맞춘다(6과 5.8은 6.0과 5.8). 모두 정수면 정수로 둔다 */
const places = a => Math.max(0, ...a.filter(ok).map(v => (String(+(+v).toFixed(6)).split('.')[1] || '').length));
const fixed = (v, n) => ok(v) ? Number(v).toLocaleString('ko-KR', { minimumFractionDigits: n, maximumFractionDigits: n }).replace('-', '−') : speak('none');
const amtTo = (v, u, n) => ok(v) ? frontUnit(fixed(v, n) + u) : speak('none');
const signed = (v, d = 6) => !ok(v) ? speak('none') : +(+v).toFixed(d) === 0 ? speak('same') : (v > 0 ? '+' : '') + num(v, d);
/* 빈 값(null)은 0이 아니다. 방과 막대를 그리지 않고 단위 없이 '자료 없음'으로 적는다. 합계는 아는 값만 더하고, 비율은 모두 알 때만 낸다 */
const amt = (v, u) => ok(v) ? frontUnit(num(v) + u) : speak('none'), known = a => a.length > 0 && a.every(ok), total = a => a.some(ok) ? sum(a) : null;
const withUnit = (s, u) => s === speak('none') || s === speak('same') ? s : s + u;
const sum = a => a.reduce((p, c) => p + (ok(c) ? +c : 0), 0);
const top = (a, floor = 1) => Math.max(floor, ...a.filter(ok).map(Number));
/* room을 주면 그 폭에 들어가도록 글자를 줄인다. 15보다 작아지지 않는다 */
const SIZE = { g: 66, v: 36, h: 23, t: 20, s: 18 };
/* 글자의 실제 폭을 재서 이름표 자리를 정한다. 글꼴이 늦게 오면 다 온 뒤에 다시 그린다 */
const pen = document.createElement('canvas').getContext('2d'), faces = {}, face = cls => { const k = cls.split(' ')[0]; if (faces[k]) return faces[k]; const n = document.createElementNS('http://www.w3.org/2000/svg', 'text'), host = document.querySelector('.slide svg'); n.setAttribute('class', k); host.append(n); const s = getComputedStyle(n), z = SIZE[k] || 20; faces[k] = { n: /tabular/.test(s.fontVariantNumeric), w: s.fontWeight, f: s.fontFamily, g: (parseFloat(s.letterSpacing) || 0) / z }; n.remove(); return faces[k]; };
const span = (s, cls = 't', z = SIZE[cls.split(' ')[0]] || 20) => { const o = face(cls), q = String(s ?? '').replace(/&\w+;/g, 'W').replace(/\d/g, o.n ? '0' : '$&'); pen.font = `${o.w} ${z}px ${o.f}`; return pen.measureText(q).width + q.length * o.g * z; };
const text = (x, y, s, cls = '', at = 'start', room = 0) => { const z = SIZE[cls.split(' ')[0]] || 20, need = room ? span(s, cls) : 0; return `<text x="${+x.toFixed(1)}" y="${+y.toFixed(1)}" class="${cls}" text-anchor="${at}"${need > room ? ` style="font-size:${Math.max(15, z * room / need).toFixed(1)}px"` : ''}>${frontUnit(s)}</text>`; };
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

/* 방 하나 = 자산 하나, 방의 넓이 = 투자금. assets를 여섯 장이 함께 쓰므로 여기만 고치면 모든 평면도가 같이 바뀐다. */
const DATA = {
  /* 그림 안에 코드가 적는 말. 다른 언어로 만들 때 여기를 함께 바꾼다 */
  words: { pre: '$£€¥', sep: ', ', none: '자료 없음', same: '같음', skip: '(빈 칸 제외)', more: '{list} 외 {n}개', noRoom: '방 없음: {list}', small: '작은 방: {list}', goal: '목표 {v}', over: '{d} 넘김', short: '{d} 부족', under: '{d} 낮음', even: '목표와 같음', profit: '이익 {v}', all: '전체', since: '{a}년부터 {v}', base: '기준 {v}', add: '새 투자 {v}' },
  gapUnit: { '%': '%p' }, /* 비율끼리의 차이에 붙이는 단위 */
  assets: [
    { name: '경춘 연결도로', invest: 1800, profit: 270, occ: 99.3, goal: 99 },
    { name: '김포 데이터센터', invest: 1700, profit: 255, occ: 98.6, goal: 98 },
    { name: '새만금 태양광', invest: 1100, profit: 121, occ: 97.8, goal: 97 },
    { name: '남양주 하수처리', invest: 1000, profit: 85, occ: 99, goal: 98.5 },
    { name: '당진 물류센터', invest: 900, profit: 72, occ: 88.6, goal: 95 },
    { name: '오창 연료전지', invest: 700, profit: 77, occ: 95.2, goal: 95 }
  ],
  unit: '억 원', short: '억 원',
  cover: { say: '여섯 자산의 투자금 7,200억 원을 방의 넓이로 그린 평면도. 당진 물류센터의 빈 바닥이 가장 넓고 경춘 연결도로의 문이 가장 넓음', key: '방의 넓이 = 투자금, 빗금 = 비어 있는 몫', door: '초록 문의 폭 = 한 해 영업현금이익', total: '투자금 합계 7,200억 원' },
  summary: { say: '분배수익률, 상환여력, 순자산 수익률은 목표를 넘고 가동률은 0.4%p 부족함', key: '방 하나 = 목표. 바닥이 벽까지 차면 달성, 문밖으로 나간 초록 바닥은 넘긴 몫, 붉은 칸은 모자란 몫',
    rows: [{ name: '가동률', now: 97.1, goal: 97.5, unit: '%', word: '0.4%p 부족' }, { name: '분배수익률', now: 6, goal: 5.8, unit: '%', word: '0.2%p 넘김' }, { name: '상환여력(DSCR)', now: 2.35, goal: 2, unit: '배', word: '0.35배 넘김' }, { name: '순자산 수익률', now: 7.4, goal: 7, unit: '%', word: '0.4%p 넘김' }] },
  profit: { say: '도로와 데이터센터 두 방에 놓인 이익 바닥이 가장 넓음', key: '초록 바닥의 넓이 = 한 해 영업현금이익(투자금과 같은 축척)', hot: ['경춘 연결도로', '김포 데이터센터'], heads: ['자산', '투자금', '현금이익', '비중'], total: '합계' },
  occ: { say: '당진 물류센터의 빈 바닥이 전체 빈 바닥의 절반을 차지함', key: '빗금 넓이 = 비어 있는 몫에 해당하는 투자금', heads: ['자산', '가동률', '목표', '빈 몫'], word: ['빈 몫'] },
  cash: { say: '880억 원 가운데 432억 원이 출자자 분배, 330억 원이 원리금 상환에 쓰임', key: '방의 넓이 = 금액. 전체 880억 원', hot: '출자자 분배', rows: [['출자자 분배', 432], ['이자', 210], ['원금 상환', 120], ['유지 투자', 68], ['법인세', 35], ['적립금', 15]] },
  pay: { say: '해마다 돌려준 몫이 4.1%에서 6.0%로 넓어졌고 다섯 해를 더하면 25.8%임', key: '바닥의 폭 = 납입 투자금. 방 하나의 폭 = 그해 분배수익률', done: '5년 동안 투자금의 {t}%를 돌려줌', left: '남은 {v}%', leftNote: ['앞으로 회수할 몫', '2027년 목표 6.1% 포함'], cut: '100% 중 {v}%까지만 그림', rows: [['2022', 4.1], ['2023', 4.8], ['2024', 5.3], ['2025', 5.6], ['2026', 6], ['2027', 6.1, '목표']] },
  nav: { say: '더해진 금액 980억 원에서 빠진 금액 527억 원을 빼면 453억 원이 늘어남', key: '두 평면도는 같은 축척임. 방의 넓이 = 금액', from: ['기초 순자산', 7950], to: ['기말 순자산', 8403], names: ['더해진 금액', '빠진 금액'],
    rows: [['운용 수익', 470], ['추가 납입', 300], ['데이터센터 평가', 210], ['분배(미지급 포함)', -432], ['물류 평가', -95]] },
  risk: { say: '전력 판매단가와 도로 통행량이 분배수익률을 가장 크게 움직임', base: 6.1, of: '%', unit: '%p', key: '가운데 굵은 벽 = 기준 6.1%. 벽이 밀린 거리 = 분배수익률의 변화', bad: '나빠질 때', good: '좋아질 때', hot: '전력 판매단가',
    rows: [['전력 판매단가', '10% 변동', -0.24, 0.20], ['도로 통행량', '5% 변동', -0.21, 0.19], ['금리(고정 전환 뒤)', '1%p 변동', -0.15, 0.15], ['물류 임대율', '5%p 변동', -0.12, 0.10], ['데이터센터 전력비', '10% 변동', -0.08, 0.07]], side: ['고정금리로 바꾸지 않으면', '금리 1%p 상승에 0.29%p 떨어짐'] },
  plan: { say: '기존 투자 7,200억 원 옆에 350억 원과 450억 원의 새 방이 붙음', key: '점선 방 = 새로 지을 몫. 넓이는 기존 방과 같은 축척임', now: '기존 투자 7,200억 원', rows: [['김포 2기', 350, '승인'], ['평택 저장장치', 450, '3월 심의']] },
  close: { say: '당진 물류센터의 빈 바닥을 6월까지 채우면 분배수익률에 0.07%p가 더해짐', hot: '당진 물류센터', key: '초록 방의 빗금을 95%까지 채우면 0.07%p가 더해짐' }
};
/* 다른 언어. 한국어 덱에서는 아무것도 바꾸지 않는다. frontUnit은 단위 앞에 적은 화폐 기호(words.pre)를 숫자 앞으로 옮긴다(1,200과 '$M'은 $1,200M). wordsOf는 띄어 쓰지 않는 일본어와 중국어를 낱말로 나누고, rateOf는 글자 수로 세는 폭을 언어에 맞춘다 */
const KOREAN = /^ko/i.test(document.documentElement.lang || 'ko'), SEP = DATA.words.sep ?? ', ', MID = DATA.words.mid ?? '·';
const hanOnly = s => /[\u3040-\u30ff\u3400-\u9fff]/.test(s) && !/[가-힣]/.test(s), glueOf = s => hanOnly(s) ? '' : ' ', rateOf = s => KOREAN ? 1 : hanOnly(s) ? 1.15 : /[a-z]/i.test(s) && !/[가-힣]/.test(s) ? .64 : 1, runOf = s => String(s ?? '').length * rateOf(String(s ?? ''));
const wordsOf = s => { s = String(s ?? ''); if (!hanOnly(s) || !window.Intl?.Segmenter) return s.split(' '); return [...new Intl.Segmenter(document.documentElement.lang || 'ja', { granularity: 'word' }).segment(s)].reduce((a, { segment: q, isWordLike }) => { const p = a.at(-1), opens = /[「『（(【\[$£€¥+\-−]$/; if (p !== undefined && ((!isWordLike && !opens.test(q)) || /^[\u3041-\u309fー]+$/.test(q) || /\d$/.test(p) || opens.test(p))) a[a.length - 1] = p + q; else a.push(q); return a; }, []); };
const frontUnit = s => { const c = DATA.words.pre ?? '$£€¥'; return s == null ? '' : c ? String(s).replace(new RegExp(`(\\d[\\d,.]*)((?:<tspan[^>]*>)?)([A-Z]{0,2}[${c}])(?! ?\\d)`, 'g'), '$3$1$2') : String(s); };
/* 다른 언어에서 제목이 정한 줄 수보다 길어지면 글자를 줄인다. data-room은 표지 제목이 쓸 수 있는 폭(cqw)이다 */
const fitTitles = () => KOREAN || document.querySelectorAll('.slide h1, .slide h2').forEach(n => { n.style.fontSize = ''; const stage = n.closest('.slide').getBoundingClientRect(), full = parseFloat(getComputedStyle(n).fontSize) / stage.width * 100, r = document.createRange(), room = +n.dataset.room || 90; r.selectNodeContents(n); for (let k = 1; k > .6; k -= .04) { if (k < 1) n.style.fontSize = `${(full * k).toFixed(2)}cqw`; const b = r.getBoundingClientRect(), c = getComputedStyle(n), z = parseFloat(c.fontSize), h = parseFloat(c.lineHeight) || z * 1.2; if (Math.round((b.height - z * 1.2) / h) <= n.querySelectorAll('br').length && b.right <= n.getBoundingClientRect().left + stage.width * room / 100 + 1) break; } });
fitTitles(); if (!KOREAN) { document.fonts?.ready.then(() => { fitTitles(); [90, 400, 1200].forEach(t => setTimeout(fitTitles, t)); }); window.addEventListener('beforeprint', () => setTimeout(fitTitles, 5)); }

const every = DATA.assets || [], assets = every.filter(a => ok(a.invest) && a.invest > 0), U = DATA.short ?? DATA.unit ?? '';
/* 금액을 모르거나 0 이하라 방을 못 그린 항목과, 방이 작아 이름을 못 적은 항목을 그림 위에 글로 남긴다 */
let hid = [];
const some = a => a.length > 4 ? speak('more', { list: a.slice(0, 3).join(SEP), n: a.length - 3 }) : a.join(SEP);
const rest = (list, x, y, room, u = U) => { const gone = list.filter(r => !(r.v > 0)).map(r => `${r.name} ${amt(r.v, u)}`), small = hid; hid = []; return gone.length + small.length ? text(x, y, [gone.length ? speak('noRoom', { list: some(gone) }) : '', small.length ? speak('small', { list: some(small) }) : ''].filter(Boolean).join('. '), 's', 'end', room) : ''; };
const missing = () => every.map(a => ({ name: a.name, v: a.invest }));
/* 방 나누기: 큰 값부터 긴 변에 줄을 세우고, 방이 가장 네모나게 나오는 데서 줄을 바꾼다. 같은 값이면 늘 같은 평면이 나온다. */
function rooms(list, x, y, w, h) {
  const a = list.filter(r => r.v > 0).sort((p, q) => q.v - p.v), k = w * h / Math.max(1e-9, sum(a.map(r => r.v))), out = [];
  let i = 0;
  while (i < a.length) {
    const side = Math.min(w, h); let row = [a[i]], best = Infinity, j = i + 1;
    const worst = r => { const s = sum(r.map(q => q.v)) * k, d = s / side; return Math.max(...r.map(q => { const l = q.v * k / d; return Math.max(l / d, d / l); })); };
    best = worst(row);
    while (j < a.length) { const t = worst([...row, a[j]]); if (t > best) break; row.push(a[j]); best = t; j++; }
    const d = sum(row.map(q => q.v)) * k / side; let at = 0;
    row.forEach(q => { const l = q.v * k / d; out.push(w >= h ? { ...q, x, y: y + at, w: d, h: l } : { ...q, x: x + at, y, w: l, h: d }); at += l; });
    if (w >= h) { x += d; w -= d; } else { y += d; h -= d; }
    i = j;
  }
  return out;
}
const hatch = (x, y, w, h, cls = 'hatch', gap = 11) => { let s = ''; for (let t = gap / 2; t < w + h; t += gap) { const x1 = Math.min(t, w), y1 = t - x1, y2 = Math.min(t, h), x2 = t - y2; s += line(x + x1, y + y1, x + x2, y + y2, cls); } return s; };
const frame = (x, y, w, h, cls) => `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" class="${cls}"/>`;
const label = (r, a, b, cls = '', big = 'h') => { const small = r.w < 130 || r.h < 74, n = String(a).length * (small ? 17 : 22) > r.w - 20 ? wrap(a, Math.max(2, Math.floor((r.w - 20) / 19))) : [a], pad = r.w < 80 ? 9 : 14, back = r.back && r.w > 130 ? rect(r.x + 7, r.y + 7, Math.min(r.w - 14, Math.max(24 + runOf(a) * 21, 18 + span(a, 'h'))), Math.min(r.h - 14, 84), 'void') : ''; const fits = Math.max(...n.map(q => span(q, 't', 15)), 0) <= r.w - pad - 4 && n.length * 26 + 8 <= r.h; if (r.w < 60 || r.h < 34 || !fits) { hid.push(b ? `${a} ${b}` : a); return ''; } return back + n.map((q, i) => text(r.x + pad, r.y + 32 + i * 26, q, (small ? 't' : big) + cls, 'start', r.w - pad - 4)).join('') + (b && r.h > 60 + n.length * 26 ? text(r.x + pad, r.y + (r.w < 150 ? 32 : 46) + n.length * 27, b, (r.w < 150 ? 't' : 'v') + cls, 'start', r.w - pad * 2) : ''); };
/* 이름이 벽에 닿을 만큼 좁은 방은 벽 밖 아래로 선을 빼서 이름과 금액을 적는다. to는 글 줄의 y다 */
const drop = (r, b, to) => `<path d="M${r.x + r.w / 2} ${r.y + r.h / 2}V${to - 7}H${r.x + r.w / 2 - 16}" class="dim"/><circle cx="${r.x + r.w / 2}" cy="${r.y + r.h / 2}" r="5"/>` + text(r.x + r.w / 2 - 26, to, `${r.name} ${b}`, 't', 'end');
const plan = (list, x, y, w, h, body, lab) => { const rs = rooms(list, x, y, w, h); return rs.map(body).join('') + rs.map(r => frame(r.x, r.y, r.w, r.h, 'wall-in')).join('') + frame(x, y, w, h, 'wall') + rs.map(lab).join(''); };
/* 바깥벽의 초록 문은 그 방에서 나오는 현금이다. 문의 폭은 모든 방이 같은 배율로 이익에 비례한다. 바깥벽에 닿지 않는 방에는 문을 달지 않는다 */
const doors = (list, x, y, w, h) => {
  const rs = rooms(list, x, y, w, h).filter(r => r.profit > 0).map(r => ({ ...r, side: r.x < x + 1 ? 'l' : r.x + r.w > x + w - 1 ? 'r' : r.y + r.h > y + h - 1 ? 'b' : r.y < y + 1 ? 't' : '' })), long = r => 'lr'.includes(r.side) ? r.h : r.w, k = Math.min(...rs.map(r => long(r) * 0.6 / r.profit), 130 / top(rs.map(r => r.profit)));
  return rs.map(r => { const l = r.profit * k, d = 20, a = r.x + r.w / 2 - l / 2, b = r.y + r.h / 2 - l / 2; return !r.side ? '' : r.side === 'l' ? rect(x - 15, b, d, l, 'floor-hot') : r.side === 'r' ? rect(x + w - 5, b, d, l, 'floor-hot') : r.side === 'b' ? rect(a, y + h - 5, l, d, 'floor-hot') : rect(a, y - 15, l, d, 'floor-hot'); }).join('');
};
const byAsset = () => assets.map(a => ({ ...a, v: a.invest, back: ok(a.occ) && a.occ < 60 }));
/* 빈 몫은 방의 오른쪽(좁은 방은 아래쪽)에 빗금으로 남긴다. */
const lived = (r, cls = 'floor') => { if (!ok(r.occ)) return rect(r.x, r.y, r.w, r.h, 'void'); const f = Math.min(1, Math.max(0, r.occ / 100)), wide = r.w >= r.h, e = wide ? r.w * (1 - f) : r.h * (1 - f); return rect(r.x, r.y, r.w, r.h, 'void') + (wide ? rect(r.x, r.y, r.w - e, r.h, cls) + hatch(r.x + r.w - e, r.y, e, r.h) : rect(r.x, r.y, r.w, r.h - e, cls) + hatch(r.x, r.y + r.h - e, r.w, e)); };
const occN = () => places(every.flatMap(a => [a.occ, a.goal]));
const low = a => ok(a.occ) && ok(a.goal) && a.occ < a.goal;
const table = (id, d, heads, rows) => { const el = byId(id), thin = rows.length > 8 ? ` style="padding-top:${(5.6 / rows.length).toFixed(2)}cqh;padding-bottom:${(5.6 / rows.length).toFixed(2)}cqh"` : ''; if (el && d) el.innerHTML = `<thead><tr>${heads.map(q => `<th>${q}</th>`).join('')}</tr></thead><tbody>${rows.map(([c, ...r]) => `<tr class="${c}">${r.map(q => `<td${thin}>${q}</td>`).join('')}</tr>`).join('')}</tbody>`; };

if (assets.length) paint('p-cover', DATA.cover, (c, W, H) => plan(byAsset(), 640, 96, 880, 692, r => lived(r), r => label(r, r.name, num(r.invest) + U)) + doors(byAsset(), 640, 96, 880, 692) + text(640, 66, c.total, 'h') + text(640, 844, c.key + (c.door && assets.some(a => a.profit > 0) ? SEP + c.door : ''), 't', 'start', 880) + rest(missing(), 1520, 878, 480));

paint('p-sum', DATA.summary, (c, W, H) => {
  /* 방 하나가 지표 하나다. 방의 폭이 목표이고, 바닥이 찬 폭이 실적이다. 넘긴 몫은 오른쪽 벽의 문으로 나간다 */
  const n = Math.max(1, c.rows.length), cols = n > 6 ? 3 : n > 1 ? 2 : 1, lines = Math.ceil(n / cols), cw = W / cols, gapY = lines > 2 ? 14 : 20, rh = (H - 34 - gapY * (lines - 1)) / lines, most = 1.34, rw = (cw - 34) / most, z = rh < 120;
  return text(0, 18, c.key, 't', 'start', W) + c.rows.map((r, i) => {
    const x = (i % cols) * cw + 4, y = 34 + Math.floor(i / cols) * (rh + gapY), h = rh - 4, both = ok(r.now) && ok(r.goal), dn = places([r.now, r.goal]), bar = both && r.goal > 0, k = bar ? r.now / r.goal : 0, gap = both ? Math.abs(+(r.now - r.goal).toFixed(6)) : 0, bad = both && gap > 0 && (r.low ? r.now > r.goal : r.now < r.goal), word = r.word || (gap ? speak(r.now > r.goal ? 'over' : r.low ? 'under' : 'short', { d: fixed(gap, dn) + (DATA.gapUnit?.[r.unit] ?? r.unit) }) : speak('even'));
    const w = rw * Math.min(most, Math.max(0, k)), miss = bad && k < 1 ? Math.max(6, rw - w) : 0, out = Math.max(0, w - rw), door = h * .42, dy = y + h * .52, tw = rw - 40, side = tw / 2, edge = x + rw - 20 - (miss > 40 ? 0 : miss);
    /* 글자가 빗금 위에 놓이면 글자 뒤만 비운다 */
    const note = (tx, ty, q, cls, at, room) => { const l = Math.min(room, span(q, cls)), size = SIZE[cls.split(' ')[0]] || 20, a = at === 'end' ? tx - l : tx; return (miss > 40 && a + l > x + rw - miss - 6 ? rect(a - 7, ty - size, l + 14, size * 1.32, 'void') : '') + text(tx, ty, q, cls, at, room); };
    return rect(x, y, rw, h, 'void') + (bar ? rect(x, y, Math.max(0, Math.min(w, rw) - (miss && rw - w < 6 ? 6 : 0)), h, 'floor') + (miss ? hatch(x + rw - miss, y, miss, h) : '') : '') + frame(x, y, rw, h, 'wall-in') + (miss ? rect(x + rw - miss, y, miss, h, 'lack') : '') + (out ? rect(x + rw - 4, dy, out + 4, door, bad ? 'void' : 'floor-hot') + (bad ? hatch(x + rw, dy, out, door) : '') : '') +
      note(x + 22, y + (z ? h * .42 : 40), r.name, 'h' + (bad ? ' wa' : ''), 'start', side + 40) + note(x + 22, y + (z ? h * .86 : h / 2 + 30), amtTo(r.now, r.unit, dn), (ok(r.now) ? 'v' : 'h') + (bad ? ' wa' : ''), 'start', side - 10) + (both ? note(edge, y + (z ? h * .86 : h / 2 + 30), word, 'h' + (bad ? ' wa' : ' gr'), 'end', side - 10) : '') + note(edge, y + (z ? h * .42 : 40), speak('goal', { v: amtTo(r.goal, r.unit, dn) }), 's', 'end', side - 50);
  }).join('');
});

if (assets.length) paint('p-assets', DATA.profit, (c, W, H) => plan(byAsset(), 6, 40, W - 12, H - 46, r => { const f = Math.sqrt(Math.min(1, Math.max(0, r.profit / r.invest || 0))), hot = c.hot.includes(r.name); return rect(r.x, r.y, r.w, r.h, 'void') + rect(r.x, r.y + r.h * (1 - f), r.w * f, r.h * f, hot ? 'floor-hot' : 'floor-mint') + (r.profit > 0 && r.w * f > 44 && r.h > 130 ? text(r.x + 10, r.y + r.h - 14, num(r.profit), 't' + (hot ? ' on' : '')) : !(r.profit > 0) && r.h > 120 ? text(r.x + 10, r.y + r.h - 14, speak('profit', { v: num(r.profit) }), r.profit < 0 ? 't wa' : 's', 'start', r.w - 14) : ''); }, r => label({ ...r, back: false }, r.name, num(r.invest) + U, r.profit / r.invest > .5 && c.hot.includes(r.name) ? ' on' : '')) + text(0, 18, c.key, 't') + rest(missing(), W, 18, W - 460));
if (DATA.profit) { const c = DATA.profit, t = total(every.map(a => a.profit)), full = known(every.map(a => a.profit)) && every.every(a => a.profit >= 0) && t > 0, part = k => known(every.map(a => a[k])) || !every.some(a => ok(a[k])) ? '' : `<br><small>${speak('skip')}</small>`; /* 비중을 셈할 수 없으면 그 열을 통째로 뺀다 */ const cut = r => full ? r : r.slice(0, -1); table('t-assets', c, cut(c.heads), [...every.map(a => [c.hot.includes(a.name) ? 'on' : '', a.name, num(a.invest), num(a.profit), full ? fixed(a.profit / t * 100, 1) + '%' : '']).map(cut), ['all', c.total, num(total(every.map(a => a.invest))) + part('invest'), num(t) + part('profit'), full ? '100.0%' : '']].map((r, i, l) => i === l.length - 1 ? cut(r) : r)); }

if (assets.length) paint('p-occ', DATA.occ, (c, W, H) => plan(byAsset(), 6, 40, W - 12, H - 46, r => lived(r, low(r) ? 'floor-mint' : 'floor'), r => label(r, r.name, amtTo(r.occ, '%', occN()), low(r) ? ' wa' : '')) + text(0, 18, c.key, 't') + rest(missing(), W, 18, W - 400));
if (DATA.occ) { const gap = a => ok(a.occ) && ok(a.invest) ? a.invest * (100 - a.occ) / 100 : null, seen = assets.filter(a => ok(a.occ)), t = total(seen.map(gap)); table('t-occ', DATA.occ, DATA.occ.heads, [...every.map(a => [low(a) ? 'low' : '', a.name, amtTo(a.occ, '%', occN()), amtTo(a.goal, '%', occN()), withUnit(num(gap(a), 0), U)]), ['all', seen.length === every.length ? speak('all') : speak('all') + speak('skip'), seen.length ? num(100 - t / sum(seen.map(a => a.invest)) * 100, 1) + '%' : speak('none'), '', withUnit(num(t, 0), U)]]); }

paint('p-cash', DATA.cash, (c, W, H) => {
  /* 이름이 벽에 닿을 만큼 좁은 방이 하나이면 벽 밖 아래로 선을 빼서 이름을 적는다. 둘이 넘으면 그림 위에 모아 적는다 */
  const list = c.rows.map(([name, v]) => ({ name, v })), h = H - 88, slim = rooms(list, 6, 40, W - 12, h).filter(r => r.w < 110 && r.y + r.h > 38 + h), out = slim.length === 1 ? slim[0] : null;
  return plan(list, 6, 40, W - 12, h, r => rect(r.x, r.y, r.w, r.h, r.name === c.hot ? 'floor-hot' : 'floor'), r => out && r.name === out.name ? '' : label(r, r.name, num(r.v) + U, r.name === c.hot ? ' on' : '')) + (out ? drop(out, num(out.v) + U, H - 7) : '') + text(0, 18, c.key, 't') + rest(list, W, 18, W - 330); });

paint('p-pay', DATA.pay, (c, W, H) => {
  const tot = sum(c.rows.map(r => Math.max(0, r[1] || 0))), full = Math.max(100, tot), wide = Math.min(full, Math.ceil((tot + 6) / 10) * 10), pn = places(c.rows.map(r => r[1])), shown = wide < full && wide > 0 ? wide : full, none = known(c.rows.filter(r => !r[2]).map(r => r[1])) ? '' : speak('skip'), uu = c.unit ?? '%', k = (W - 12) / shown, y = 96, h = 330; let x = 6;
  const done = total(c.rows.filter(r => !r[2]).map(r => r[1])), cells = c.rows.filter(r => r[1] > 0).map(r => { const w = Math.max(0, r[1] || 0) * k, q = { r, x, w }; x += w; return q; });
  const tilt = cells.some(q => q.w < Math.max(58, span(amtTo(q.r[1], uu, pn), 'h') + 14, span(q.r[0], 't') + 14)), base = y + h, said = done === null ? speak('since', { a: c.rows[0][0], v: speak('none') }) : c.done.replace('{t}', num(done)) + none, left = done === null ? '' : c.left.replace('{v}', num(full - done, 1));
  return text(0, 18, c.key, 't') + rest(c.rows.map(([name, v]) => ({ name, v })), W, 18, W - 700, uu) + rect(6, y, W - 12, h, 'void') + cells.map((q, i) => { const plan = q.r[2], last = !plan && q.r === c.rows.filter(r => !r[2]).at(-1), up = tilt && i % 2 ? 26 : 0; return rect(q.x, y, q.w, h, last ? 'floor-hot' : plan ? 'void' : 'floor') + frame(q.x, y, q.w, h, plan ? 'wall-new' : 'wall-in') + text(q.x + q.w / 2, y - 18 - up, amtTo(q.r[1], uu, pn), (ok(q.r[1]) ? 'h' : 's') + (last ? ' gr' : ''), 'middle') + text(q.x + q.w / 2, y + h + 34 + up, up && plan ? q.r[0] + ' ' + plan : q.r[0], 't', 'middle') + (plan && !up ? text(q.x + q.w / 2, y + h + 60, plan, 's', 'middle') : ''); }).join('') + (shown < full ? `<path d="M${W - 6} ${y}H6V${base}H${W - 6}" class="wall"/>` : frame(6, y, W - 12, h, 'wall')) +
    /* 다 그리지 않은 바닥은 오른쪽 벽을 비우고 어디까지 그렸는지 적는다 */
    (shown < full && W - x > 150 ? (left ? text(x + 28, y + 128, left, 'g', 'start', W - x - 60) + (c.leftNote || []).map((q, i) => text(x + 28, y + 172 + i * 31, q, 'h', 'start', W - x - 40)).join('') : '') + text(x + 28, y + h - 28, c.cut.replace('{v}', num(shown)), 's', 'start', W - x - 40) : '') + line(6, base + 86, 6 + Math.max(0, done || 0) * k, base + 86, 'thick') + text(6, base + 130, said, 'v', 'start', W * .6) + (left && !(shown < full && W - x > 150) ? text(6 + Math.min(W * .6, span(said, 'v')) + 36, base + 128, left, 't', 'start', W * .36) : '');
});

paint('p-nav', DATA.nav, (c, W, H) => {
  const up = c.rows.filter(r => r[1] > 0), dn = c.rows.filter(r => r[1] < 0), a = sum(up.map(r => r[1])), b = sum(dn.map(r => -r[1])), all = known(c.rows.map(r => r[1])), diff = all ? a - b : ok(c.from[1]) && ok(c.to[1]) ? c.to[1] - c.from[1] : null, off = c.rows.filter(r => !ok(r[1])).map(r => r[0]), h = 370, y = 164, k = (W - 90) * h / Math.max(1, a + b), wa = a * k / h, wb = b * k / h;
  const part = (list, x, w, cls, lab) => w > 1 ? plan(list.map(([name, v]) => ({ name, v: Math.abs(v), raw: v })), x, y, w, h, r => rect(r.x, r.y, r.w, r.h, cls) + (cls === 'void' ? hatch(r.x, r.y, r.w, r.h, 'hatch-line', 16) + (r.w < 110 ? '' : rect(r.x + 6, r.y + 6, Math.min(r.w - 12, Math.max(250, span(r.name, 'h') + 24)), Math.min(r.h - 12, 104), 'void')) : ''), r => r.w < 110 && r.w >= 40 && list.filter(q => Math.abs(q[1]) * k / h < 110).length === 1 ? drop(r, signed(r.raw) + U, y + h + 34) : label(r, r.name, signed(r.raw) + U, lab)) : '';
  return text(0, 22, c.from[0], 't') + text(0, 86, amt(c.from[1], U), ok(c.from[1]) ? 'g' : 'v') + text(W, 22, c.to[0], 't', 'end') + text(W, 86, amt(c.to[1], U), (ok(c.to[1]) ? 'g' : 'v') + (diff > 0 ? ' gr' : diff < 0 ? ' wa' : ''), 'end') + line(340, 58, W - 340, 58, 'dim') + text(W / 2, 46, withUnit(signed(diff), U), 'v', 'middle') + text(W / 2, 88, c.key, 't', 'middle') +
    text(6, y - 20, `${c.names[0]} ${num(a)}${U}`, 'h') + (hid = [], '') + part(up, 6, wa, 'floor-mint', '') + text(wb > 260 ? Math.max(300, wa + 84) : W - 6, y - 20, `${c.names[1]} ${num(b)}${U}`, 'h', wb > 260 ? 'start' : 'end') + part(dn, wa + 84, wb, 'void', '') + rest(off.map(name => ({ name, v: null })), W, H - 8, W - 20);
});

paint('p-risk', DATA.risk, (c, W, H) => {
  const xc = 800, k = 380 / Math.max(.0001, ...c.rows.flatMap(r => [Math.abs(r[2] || 0), Math.abs(r[3] || 0)])), y0 = 74, rh = (H - y0 - 64) / Math.max(1, c.rows.length);
  /* 나쁜 쪽 값이 양수인 자료(비용, 불량률)는 좌우 이름을 바꿔 단다 */
  const rn = places(c.rows.flatMap(r => [r[2], r[3]])), flip = c.rows.filter(r => r[2] > 0).length > c.rows.filter(r => r[2] < 0).length;
  let s = text(0, 18, c.key, 't') + text(xc - (flip ? -20 : 20), 58, c.bad, 't wa', flip ? 'start' : 'end') + text(xc + (flip ? -20 : 20), 58, c.good, 't gr', flip ? 'end' : 'start');
  const side = j => 'M' + c.rows.map((r, i) => { const x = xc + (r[j] || 0) * k; return `${x} ${y0 + rh * i}L${x} ${y0 + rh * (i + 1)}`; }).join('L');
  c.rows.forEach((r, i) => { const y = y0 + rh * i, hot = r[0] === c.hot, end = v => xc + (v || 0) * k, tip = (v, j) => { const left = ok(v) && v !== 0 ? v < 0 : (j === 2) !== flip, twin = ok(r[2]) && ok(r[3]) && r[2] * r[3] > 0; return text(end(v) + (left ? -16 : 16), y + rh / 2 + 9 + (twin ? (j === 2 ? -13 : 13) : 0), !ok(v) || v === 0 ? signed(v) : (v > 0 ? '+' : '') + fixed(v, rn), ok(v) ? 'h' + (v === 0 ? '' : j === 2 ? ' wa' : ' gr') : 's', left ? 'end' : 'start'); }, bar = (v, j) => { const w = Math.abs(v || 0) * k, x = v < 0 ? xc - w : xc; return j === 2 ? rect(x, y, w, rh, 'void') + hatch(x, y, w, rh) : rect(x, y, w, rh, 'floor-mint'); }; s += bar(r[2], 2) + bar(r[3], 3) + text(0, y + rh / 2 + (rh < 52 ? -3 : 2), r[0], (rh < 52 ? 't' : 'h') + (hot ? ' wa' : ''), 'start', 330) + text(0, y + rh / 2 + (rh < 52 ? 16 : 26), r[1], 's') + tip(r[2], 2) + tip(r[3], 3); });
  s += `<path d="${side(2)}" class="wall-in"/><path d="${side(3)}" class="wall-in"/>` + line(xc, y0 - 6, xc, H - 54, 'wall') + text(xc, H - 18, speak('base', { v: amt(c.base, c.of ?? c.unit ?? '') }), 'h', 'middle');
  return s + text(W, H - 44, c.side[0], 't', 'end') + text(W, H - 16, c.side[1], 't', 'end');
});

if (assets.length) paint('p-plan', DATA.plan, (c, W, H) => {
  const old = sum(assets.map(a => a.invest)), add = sum(c.rows.map(r => Math.max(0, r[1] || 0))), h = H - 90, side = Math.min(180, W * .22), w = W - 24 - side, wOld = w * old / Math.max(1, old + add), y = 40;
  let yy = y, s = text(0, 18, c.key, 't') + plan(byAsset(), 6, y, wOld, h, r => rect(r.x, r.y, r.w, r.h, 'floor'), r => label(r, r.name, num(r.invest) + U)), tiny = hid;
  hid = [];
  c.rows.forEach(r => { if (!(r[1] > 0)) return; const q = h * Math.max(0, r[1] || 0) / Math.max(1, add), x = 6 + wOld + 10, ww = Math.max(4, w - wOld - 4), tx = x + ww + 16, room = W - tx, mid = yy + q / 2; if (q <= 90) hid.push(`${r[0]} ${amt(r[1], U)}`); s += rect(x, yy, ww, q, 'floor-mint') + frame(x, yy, ww, q, 'wall-new') + (q > 90 ? /* 새 방은 폭이 좁아 이름과 금액을 방 밖 오른쪽에 적는다 */ text(tx, mid - 30, r[0], 'h gr', 'start', room) + text(tx, mid + 12, num(r[1]) + U, 'v', 'start', room) + text(tx, mid + 42, r[2], 't', 'start', room) : ''); yy += q; });
  return s + text(6, H - 8, c.now, 't') + text(W, H - 8, speak('add', { v: amt(total(c.rows.map(r => r[1])), DATA.unit) }) + (add > 0 && !known(c.rows.map(r => r[1])) ? speak('skip') : ''), 't gr', 'end') + (hid = [...tiny, ...hid], rest([...missing(), ...c.rows.map(([name, v]) => ({ name, v }))], W, 18, W - 540));
});

if (assets.length) paint('p-close', DATA.close, (c, W, H) => plan(byAsset(), 6, 8, W - 12, H - 62, r => r.name === c.hot ? lived(r, 'floor-hot') : rect(r.x, r.y, r.w, r.h, 'floor'), r => label(r, r.name, r.name === c.hot ? amtTo(r.occ, '%', occN()) : '', r.name === c.hot && ok(r.occ) ? ' on' : '')) + text(0, H - 10, c.key, 't') + (hid = [], ''));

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


