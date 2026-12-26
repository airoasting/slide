# 리스크와 사고 보고 슬라이드 프롬프트

## 0. 이 문서를 받았을 때 먼저 할 일

이 문서 하나에 `리스크와 사고 보고` 템플릿으로 슬라이드를 만드는 데 필요한 것이 모두 들어 있다. §1부터는 규칙이고, 실제 디자인은 부록 A의 원본 HTML이다. 다른 파일이나 URL을 찾지 않는다.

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

너는 `리스크와 사고 보고` 슬라이드 템플릿을 맡은 시니어 디자이너 겸 카피라이터다. 사용자가 보내는 요청은 모두 이 템플릿으로 덱을 새로 만들거나 고치는 일이다. 입력은 이 템플릿의 HTML 전체나 일부, 내용을 적은 브리프, 주제 한 줄 가운데 하나다.

주제만 받아도 되묻지 않는다. 회사, 숫자, 날짜를 가안으로 정해 덱을 끝까지 완성하고, 응답 형식은 §9를 따른다. 자료를 받았으면 그 안에 없는 값을 지어내지 않고 `null`로 둔다. 산출물은 HTML이 기본이고, 사용자가 "PPT", "파워포인트", ".pptx"라고 말할 때만 §10으로 만든다.

- 읽는 사람: 리스크관리위원회, 감사위원회, 사고를 보고받는 경영진
- 읽은 뒤의 첫 행동: 한도를 넘은 곳을 확인하고 예산과 한시 승인을 의결한다

이 템플릿의 정체성은 네 가지다.

1. 여유 꺾쇠. 지금 값에서 한도까지 남은 거리를 꺾쇠의 길이로 잰다. 모든 장의 그림이 이 방법 하나로 읽힌다.
2. 초과는 모양으로도 보인다. 한도를 넘으면 꺾쇠가 한도 밖에 생기고 붉은 두 줄이 되며 "초과"라고 적는다.
3. 흰 바탕, 먹색, 회색에 신호색 하나다. 신호색은 기준을 넘은 값에만 쓴다.
4. 나쁜 소식을 먼저 말한다. 사고는 시각과 기준으로 적고 대책, 담당, 기한을 붙인다.

고르지 않을 때: 신제품 소개, 브랜드 캠페인, 채용처럼 기대를 키우는 자리에는 무겁다. 감원이나 사과를 직원에게 직접 전하는 글이면 townhall-letter를 쓴다. 이 템플릿은 사고 경위와 재발 방지를 위원회나 경영진에게 보고할 때 쓴다.

## 2. 디자인 시스템

### 2.1 색

| 변수 | 값 | 쓰는 곳 |
|---|---|---|
| `--paper` | `#FFFFFF` | 바탕 |
| `--ink` | `#0B0B0B` | 글자, 막대, 한도선, 여유 꺾쇠, 왼쪽 기둥 |
| `--g1`, `--g2` | `#3A3A3A`, `#5E5E5E` | 보조 글, 출처 |
| `--g3`, `--g4` | `#A8A8A8`, `#E4E4E2` | 비교 막대, 줄 구분선. 흰 바탕의 글자에는 쓰지 않는다 |
| `--signal` | `#D23B1E` | 기준을 넘은 값, 붉은 꺾쇠, 초과 배지 |
| `--signal-lit` | `#FF7A5E` | 먹색 바탕 위의 신호색 |

- 왼쪽 기둥의 칸 세 개(`.lv[data-lv]`)가 심각도다. 1은 정상, 2는 주의, 3은 경보, 4는 초과이고 4에서만 붉다. 오른쪽 위 `.badge`의 글과 단계를 맞춘다.
- 회사 색으로 바꿀 때는 `:root`의 변수만 고친다. 강조는 `--signal`이다. 회사 색이 파랑이나 초록이어도 초과를 알리는 색은 붉은 계열로 남긴다. 바꾼 뒤 글자와 바탕의 대비가 4.5:1을 넘는지 계산한다. 밝은 회사 색은 면에만 쓰고, 글자에는 같은 색을 어둡게 한 값을 쓴다.
- 좋음과 나쁨을 색에만 맡기지 않는다. 모양, 부호, 글자를 함께 쓴다.

### 2.2 타이포그래피

| 역할 | 클래스 또는 함수 | 크기(1600×900 기준) |
|---|---|---|
| 표지 제목 | `h1` | 두 줄 |
| 본문 제목 | `.claim` | 850, 2.9cqw(46px), 한 줄 |
| 부제 | `.scope` | 700, 1.5cqw(24px) |
| 보조 숫자 | `.facts b` | 850, 3.4cqw(54px) |
| 그림 안의 값 | `say()` | 800~850, 20~34px |
| 그림 안의 설명 | `say()` | 600, 18px |
| 출처 | `.cite` | 17px 이상 |
| 왼쪽 기둥의 회의 이름 | `.spine span` | 700, 1.375cqw(22px), 흰색 |

- 글꼴은 Pretendard 하나다. 숫자는 `tabular-nums`로 자릿수를 맞춘다. 다른 언어로 만들 때는 §0의 언어 규칙이 앞선다.
- 출처와 문서 이름은 17px 이상, 나머지 글은 16px 이상이다. 자리가 모자라면 글자를 줄이지 말고 말을 줄이거나 장을 나눈다.

### 2.3 격자

- 무대는 16:9 고정이다. 단위는 `cqw`, `cqh`만 쓴다. `vw`, `vh`, px 상한을 둔 `clamp()`는 쓰지 않는다.
- 왼쪽 5.2cqw는 먹색 기둥 `.spine`이다. 내용은 왼쪽 9.2cqw, 오른쪽 4cqw 여백 안에 둔다.
- 제목은 11.4cqh, 부제는 18.2cqh, 본문 `.floor`는 26.67cqh에서 아래 10cqh까지다. 보조 숫자가 있으면 `.duo`로 오른쪽 19.5cqw를 쓴다.
- 본문 장에는 `data-hd="title"`, `"sub"`, `"body"`를 단다. 표지에는 `data-hd-skip`을 단다. 오른쪽 아래에는 조작 바가 뜨므로 중요한 글을 두지 않는다.

### 2.4 그림 문법

그림은 스크립트 맨 위의 `DATA`에서 계산한다. 장마다 `<svg data-fig="키">`가 있고, `scene('키', 그리는 함수)`가 같은 이름의 `DATA` 항목을 받아 그린다. 항목이나 장을 지우면 그 장만 건너뛰고 나머지는 그려진다.

| 함수 | 하는 일 |
|---|---|
| `clamp(host, at, edge, base, o)` | 지금 값(at)에서 한도(edge)까지 꺾쇠를 그린다. `upright`면 세로, `over`면 붉은 두 줄이다 |
| `amount(v, unit)` | 값과 단위를 함께 적는다. 값이 없으면 단위 없이 "자료 없음"만 적는다 |
| `spare(v, limit, better)`, `slack(v, unit, high)` | 기준까지 남은 만큼을 구하고 "여유 12억 원", "초과 13억 원", "미달 5%"로 바꾼다. 말은 `DATA.words`에서 받는다 |
| `versus(g, r, …)` | 한 기준에 이전 값과 이후 값을 위아래로 견준다. 0과 기준을 아래에, 눈금의 끝값을 막대 오른쪽 끝 옆에 "눈금 끝 25분"처럼 적는다. `prevent`와 `decide`가 함께 쓴다 |
| `say`, `tell` | 글 한 줄, 폭에 맞춰 줄을 나눈 글 |
| `comma`, `signed` | 쉼표를 넣은 값, 부호를 붙인 값. 값이 없으면 "자료 없음", 증감이 0이면 "같음"이라고 적는다 |

- 한도, 기준, 임계, 하한이 없으면 그 칸을 `null`로 둔다. 그러면 한도선, 꺾쇠, "여유"와 "초과", 비율이 사라지고 값만 남는다. 0은 기준이 0이라는 뜻이라 선을 그린다. 값이 `null`이면 "자료 없음"이라고 적고 합계와 누계에서 뺀다. 07에서는 걸린 시간을 모르는 단계부터 시각을 적지 않는다.
- 한도를 비운 장은 제목, 부제, 배지, 주에서도 한도, 여유, 초과라는 말을 뺀다. 05에서 시작값을 비우면 0에서 시작해 증감의 합만 보인다.
- 꺾쇠의 길이는 언제나 한도와 값의 차이에 비례한다. 줄마다 눈금이 다르면 주에 "줄마다 눈금이 다름"이라고 적고, `scale()`로 0과 눈금의 끝값을 줄마다 적으며, 줄 사이를 검은 선으로 나눈다. 회색 바탕이 0부터 끝값까지이고 끝값은 `tidy()`가 고른다.
- `DATA.limits.better`는 `low`가 기본이고 한도를 넘으면 붉다. 달성률처럼 높을수록 좋은 값은 `high`로 바꾼다. 그러면 미달이 붉어지고 "미달", "초과"로 적힌다. `cover`와 `course`, `brief`와 `prevent`와 `decide`의 각 줄에도 같은 칸 `better: 'high'`를 적을 수 있다. 적지 않으면 낮을수록 좋은 값으로 읽는다.
- `DATA.words`의 "여유, 초과, 미달, 충족, 기준, 눈금 끝"은 여러 장이 함께 쓴다. 장을 빼도 이 항목은 남긴다. 그림이 스스로 적는 "자료 없음", "같음", "누계"도 `none`, `same`, `total`로 이 표에 적어 바꾼다. 적은 소수는 반올림하지 않는다.
- 비율끼리의 차이는 %가 아니라 %p로 적는다.
- `plan.rows`의 `cost`를 아예 적지 않으면 비용 자리가 비고, `null`로 적으면 "자료 없음"이 나온다.
- 덱을 다른 언어로 만들 때는 HTML의 글, `DATA`의 글과 단위, 스크립트의 `WORDS` 세 곳을 모두 그 언어로 바꾼다. 그리기 함수 안에는 다른 한글이 없다. 억과 만처럼 자릿수를 묶는 단위는 그 언어의 관례에 맞춰 값과 함께 다시 계산하고, 문장이 길어지면 글자를 줄이지 말고 말을 줄인다.
- 단위는 값 뒤에 그대로 붙는다. 앞에 오는 기호는 세로줄로 가른다. `'$|M'`은 `$18.0M`, 음수면 `-$18.0M`이 된다. 값과 단위 사이의 빈칸도 단위에 넣는다(`' days'`). 한 단위 칸에만 적으면 그림 전체에 적용된다.
- 문장 부호와 이음말도 `DATA.words`에서 바꾼다: `comma`(쉼표), `pts`(%p). 일본어면 쉼표를 `'、'`로 둔다.
- 스크립트 끝의 `settle`은 지우지 않는다. 값이 바뀌어 선이 글자를 지나가면 바탕색 판을 깔고, 도형이 글자를 덮거나 대비가 모자라면 글자를 위로 올리거나 색을 바꾼다. 견본처럼 문제가 없는 글자는 건드리지 않는다.

### 2.5 조작

- 장은 `<section class="slide" data-id="…">`이고 `.active` 하나만 보인다. 첫 장에만 `active`를 단다.
- 화살표, Space, PageUp, PageDown, Home, End, 무대 좌우 누르기로 넘긴다. `window.showSlide(i)`는 0부터 센다.
- 움직임 효과는 없다. 숫자는 처음부터 최종값을 보인다. 인쇄하면 한 장이 한 쪽으로 나온다.

## 3. 레이아웃 카탈로그

| # | `data-id` | 용도 | 그림 | `DATA`의 값 |
|---|---|---|---|---|
| 01 | `cover` | 표지 | 가장 먼저 알릴 두 곳(한도 초과, 사고 손실)을 큰 숫자와 막대, 꺾쇠로 보이고 전사 한도는 아래 한 줄로 적는다. 여유처럼 안심시키는 숫자를 가장 크게 두지 않는다 | `items[].now`, `limit`, `part`, `used`, `limit` |
| 02 | `brief` | 요약 | 기준을 넘은 세 곳의 막대와 붉은 꺾쇠, 아래에 요청 한 줄 | `rows[].now`, `limit`, `ask` |
| 03 | `limits` | 한도 점검 | 유형별 소진율 막대, 세모는 이전 값, 꺾쇠는 남은 금액 | `rows[].used`, `limit`, `before`, `warn`, `max` |
| 04 | `risks` | 상위 리스크 | 점수를 칸으로 세고 임계까지 남은 칸을 꺾쇠로 잰다 | `rows[].odds`, `harm`, `limit` |
| 05 | `stress` | 스트레스 테스트 | 충격마다 줄어드는 기둥과 하한까지 남은 세로 꺾쇠 | `start`, `floor`, `rows[].v` |
| 06 | `losses` | 손실 사건 | 사건을 이은 띠와 분기 허용액까지 남은 꺾쇠. 사람이 다친 사건은 `note`에 상태를 한 줄 적는다 | `limit`, `rows[].v`, `note` |
| 07 | `course` | 사고 경위 | 시각 순서대로 걸린 시간과 단계별 기준 | `start`, `rows[].took`, `limit` |
| 08 | `prevent` | 원인과 재발 방지 | 같은 기준에 사고 당시와 조치 뒤 목표를 견준다. 조치, 담당, 기한을 붙인다 | `rows[].was`, `goal`, `limit`, `act`, `who` |
| 09 | `controls` | 통제 점검 | 영역별 통제를 칸으로 세고 허용 개수를 넘은 만큼 붉은 꺾쇠를 단다 | `rows[].bad`, `weak`, `good`, `limit` |
| 10 | `plan` | 개선 계획 | 과제 기간 막대와 기한까지 남은 개월 | `months`, `due`, `rows[].from`, `to`, `cost` |
| 11 | `decide` | 의결 요청 | 의결 사항마다 현재와 목표를 같은 한도에 견준다 | `rows[].ask`, `now`, `goal`, `limit` |
| 더함 | `known` | 확인된 것과 모르는 것 | 기준이 없는 사고 보고. 검은 칸 아래에 확인된 값을, 빈칸 아래에 모르는 것과 알게 될 때를 늘어놓는다 | `rows[].name`, `v`, `unit`, `note`, `when` |

- `known`은 견본 장에는 없지만 그리는 함수와 `DATA.known`이 들어 있다. 쓸 때는 아래 장을 넣고 회사 이름과 글을 바꾼다. `v`가 있으면 왼쪽 "확인된 것"으로, `null`이면 오른쪽 "아직 모르는 것"으로 스스로 갈린다. 한쪽에 6개까지 넣는다. 쓰지 않으면 `DATA.known`과 `scene('known', …)`을 함께 지운다.

```html
<section class="slide" data-id="known">
  <aside class="spine" aria-hidden="true"><div class="lv" data-lv="3"><i></i><i></i><i></i></div><span>{회사 이름} {회의 이름}</span></aside>
  <p class="where"><span>확인 현황</span><span class="badge near">조사 중</span></p>
  <h2 class="claim" data-hd="title">피해 네 가지는 확인했고 두 가지는 아직 조사 중임</h2>
  <p class="scope" data-hd="sub">확인된 값과 아직 모르는 것의 확인 예정일(2026년 12월 10일 기준)</p>
  <div class="floor" data-hd="body"><svg data-fig="known" viewBox="0 0 1389 570" role="img" aria-label="확인된 것 4건과 아직 모르는 것 2건"></svg></div>
  <p class="cite"><span>주: 검은 칸 = 확인된 값, 빈칸 = 아직 모르는 것. 출처: {출처}</span><b>{회사 이름} · {문서 이름}</b></p>
</section>
```

- 한도와 견줄 때는 03, 여러 사건이 한 한도를 나눠 쓸 때는 06, 값이 차례로 깎일 때는 05다.
- 사고 보고만 하면 01, `known`, 07, 08, 10, 11에 손실이 있으면 06을 더한다. 정기 위원회 보고에서 사고가 없으면 07과 08을 뺀다.
- 이웃한 두 장에 같은 그림을 쓰지 않는다. 장을 빼면 남은 장의 이웃 관계를 다시 본다.

## 4. 콘텐츠 규칙

- 흐름은 표지, 요약, 한도, 위험, 손실, 사고, 재발 방지, 계획, 의결이다.
- 사고 보고에는 발생 시각, 알게 된 시각, 피해, 아직 모르는 것을 적는다. 조사 중인 내용은 "추정", "조사 중"이라고 쓴다. 책임자의 실명은 적지 않고 부서로 적는다.
- 마지막 제목은 언제, 얼마와 어떤 조건의 의결을 요청하는지 말한다.
- 글은 `~함`, `~임` 같은 개조식으로 끝낸다. 한 덱에 말끝은 하나만 쓴다. 숫자로 끝내는 "~임"을 줄이고 동사로 끝낸다.
- 한 장에 결론 하나, 그림 하나, 보조 숫자 둘까지 둔다. 본문은 공백을 빼고 300자 안팎이고, 부록만 450자까지 쓴다. 산식과 가정은 부록 장으로 보낸다.
- 제목은 숫자를 담은 한 주장이고 한 줄에 들어간다. 부제는 그림의 단위와 기준 시점을 적는다. 처음 쓰는 그림에는 "꺾쇠의 길이 = 한도까지 남은 여유"처럼 읽는 법을 적는다.
- 숫자가 있는 장에는 `출처:`를 단다. 목표와 전망에는 "목표", "전망"을 붙인다. 비교 집단이 없으면 원인이라고 쓰지 않는다.
- 증가와 감소가 섞이면 기여율의 분모는 같은 방향 항목의 합이고, 주에 분모를 적는다.
- "아젠다", 영어 머리표, 풀이하지 않은 약어, 과장어, 느낌표, em dash와 en dash를 쓰지 않는다. 꺾쇠에 빗댄 표현은 그림 읽는 법에만 쓰고 제목과 문장에는 쓰지 않는다.

표본의 숫자 원장이다. 새 덱도 이런 원장을 먼저 만들고 검산한다.

- 전사 사용 1,020억 원 ÷ 한도 1,200억 원 = 85%. 유형 여섯의 합도 1,020억 원과 1,200억 원이다.
- 공급망 163 ÷ 150 = 109%, 초과 13억 원. 두 달 전(9월 말) 98%에서 11%p 올랐다.
- 스트레스 1,480 - 420 - 310 - 260 - 150 = 340억 원, 감소 77%, 하한 200억 원까지 140억 원.
- 손실 27 + 1 + 6 + 3 + 1 = 38억 원, 허용 40억 원. 화재의 비중은 71%.
- 화재 168분 = 23 + 2 + 9 + 38 + 96. 개선 예산 54억 원 = 28 + 14 + 6 + 4 + 2.

## 5. 보존, 교체, 추가

### 5.1 보존

- `.sl-frame` 무대, 조작 바, 장 넘김 스크립트, 인쇄 규칙, `data-hd` 구조.
- 색 변수의 역할, Pretendard, 머리글과 본문과 출처의 위치.
- §2.4의 함수와 비례 계산. 꺾쇠와 값의 비례, 초과의 두 줄 모양.

### 5.2 교체

- 회사 이름, 문서 이름, 제목, 부제, 출처, `aria-label`은 HTML에 있다. 그림의 값, 이름, 단위, 그림 안의 문장은 `DATA`에 있다. 값을 바꾸면 둘을 함께 고친다.
- 한도의 이름은 `limitName`, `edgeName`, `floorName`이다. 허용치, 목표, 법정 기준처럼 자리에 맞게 바꾼다.
- 장마다 `.spine`의 `data-lv`와 `.badge`를 새 판정에 맞춘다.
- 강조할 항목은 차례가 아니라 기준을 넘었는지로 고른다.
- 끝나면 견본의 회사 이름, 날짜, 낱말이 남았는지 검색한다.

### 5.3 추가

- 새 장은 §3의 그림 가운데 이웃과 다른 것을 고르거나 §6으로 그린다. 새 `DATA` 항목, `<svg data-fig>`, `scene()`의 이름을 같게 쓴다.
- 사진, 아이콘, 이모지, 다른 소재의 삽화를 더하지 않는다. 회사 로고는 표지에 한 번만 둔다.

### 5.4 장 수, 빠진 자료, 긴 이름

- 견본은 11장이지만 정해진 장 수는 없다. 사용자가 말한 수를 따르고, 말하지 않으면 내용에 맞춰 3~25장으로 만든다.
- 3장은 표지(가장 큰 초과나 손실), 근거 한 장(02), 의결 요청(11)이다. 4~6장은 한도 점검, 사고 경위, 재발 방지를 더한다.
- 17~25장은 네다섯 장마다 표지를 줄인 구분 장을 두고, 부서나 지역처럼 다른 자료로 본문 그림을 되풀이한다.
- 값이 없으면 `null`로 두어 "자료 없음"으로 보인다. 0으로 바꾸거나 지어내지 않는다.
- 05의 충격은 6개까지, 02는 6개까지, 08과 11은 8개까지 한 장에 넣는다. 더 많으면 장을 나눈다.
- 그 밖의 장은 항목이 9개를 넘으면 숨기거나 멋대로 합치지 않는다. 줄을 촘촘하게 하고, 그래도 글자가 16px보다 작아지면 장을 둘로 나눈다.
- 회사 이름은 24자까지 표지와 출처 줄에 들어간다. 더 길면 표지에만 전체 이름을 쓰고 나머지에는 줄임말을 쓴다.

### 5.5 다른 업종에 넣는 법

- 병원은 응급실 대기 시간과 기준, 감염 건수와 허용치를 넣는다. 정보보호는 탐지 시간과 복구 목표 시간을 07에 넣는다.
- 건설은 공정 지연 일수와 계약 기한, 공공기관은 민원 처리 일수와 법정 기한, 식품은 회수 진행률(`better: "high"`)이다.
- 기준이 없는 값은 기준을 지어내지 않고 `null`로 두어 값만 보인다. 기준이 하나도 없는 보고는 `known`과 07을 중심으로 짠다.

## 6. 확장 규칙

| 형식 | 이 템플릿으로 그리는 법 |
|---|---|
| 증감 | 05처럼 기둥이 차례로 바뀐다. 줄어든 몫은 점선이고, 늘어난 몫은 이전 높이에서 위로 그려 `+`를 붙인다 |
| 전후 비교 | `versus()`로 같은 기준에 두 막대를 견준다. 두 꺾쇠의 길이가 좋아진 정도다 |
| 일정 | 10처럼 기간 막대를 그리고 기한까지 남은 달을 꺾쇠로 잰다. 기한을 넘으면 붉은 두 줄이다 |
| 비중 | 06처럼 한 띠에 이어 놓고 전체 한도까지의 여유를 잰다 |
| 달성률 | `better`를 `high`로 바꾼다. 미달이 붉고 초과 달성은 회색이다 |
| 음수 | 05에서는 0선 아래로 기둥이 내려가고 하한과의 거리를 초과로 적는다 |
| 통화 둘 | 한도 금액은 원통화로 적고 `name`이나 `note`에 환산 값을 괄호로 적는다 |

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

- 한도까지 여유가 있는 값을 붉게 칠하기. 신호색의 뜻이 사라진다.
- 꺾쇠를 장식으로 달기. 기준이 없는 자리에는 그리지 않는다.
- 사고의 원인을 조사 전에 단정하기.
- 대책에 담당과 기한을 빼기.
- 값을 바꾸고 제목, 부제, `aria-label`의 숫자를 그대로 두기.
- 한 장에 표와 그림과 문단을 함께 넣기. 남는 근거는 부록으로 보낸다.

## 9. 출력 계약

- 완성된 단일 HTML 파일 하나를 낸다. 외부 요청은 Pretendard CDN뿐이고 스크립트는 `(() => { … })()` 안에 둔다. "나머지는 동일" 같은 생략을 하지 않는다.
- 길이가 부족하면 장 수나 문장을 줄여서라도 닫는 태그까지 완성한다.
- 응답은 전체 HTML, 한 줄 요약, 필요하면 가안으로 채운 값과 빈 값을 세 줄 안에 적는 순서다. 사용자에게는 높임말로 쓴다.

점검표

1. 모든 꺾쇠의 길이가 값과 한도의 차이에 비례하는가.
2. 신호색이 기준을 넘은 값에만 있는가. 기둥, 배지, 본문의 판정이 같은가.
3. 제목이 한 줄이고 결론을 말하는가. 말끝이 한 가지인가.
4. 같은 숫자가 장마다 같은가. 합계와 비율을 다시 계산했는가.
5. 출처 17px, 나머지 16px 이상이고 겹치거나 잘린 글이 없는가.
6. 음수, 0, 100%를 넘는 값, 비어 있는 값이 뜻대로 보이는가.
7. `window.showSlide`가 있고 첫 장만 `active`인가.
8. 인쇄하면 한 장이 한 쪽으로 나오는가.

## 10. PPTX 출력 모드

- `python-pptx`로 13.333in × 7.5in 문서를 만든다. 슬라이드를 통째로 그림 파일로 넣지 않는다.
- 색은 §2.1의 값을 그대로 쓰고, 글꼴은 Latin과 East Asian 모두 `Pretendard`로 지정한다. 1600px이 13.333in, 1px이 0.6pt다. 제목 27~29pt, 부제 14.5pt, 본문 10pt 이상, 출처 10pt다. 가장 작은 글자는 10pt다.
- 막대는 기본 가로 막대 차트나 사각형으로, 꺾쇠는 세 선분으로 만든 자유형 도형으로 그린다. 초과 꺾쇠는 두 겹이다.
- 의결 장과 재발 방지 장은 기본 표를 바탕에 두고 막대를 얹는다.
- 그림마다 발표자 노트에 원본 값을 적는다. 정확히 비교할 값은 도형 옆에 글로 남긴다.
- 파일 이름은 `risk-mono-<주제>.pptx`다.

## 11. 우선순위

1. 사용자의 요청과 사용자가 준 값. 준 값은 바꾸지 않는다.
2. 사용자가 명시한 디자인 변경. 요청한 부분만 바꾸고 나머지는 지킨다.
3. 사실과 숫자의 정확성.
4. 꺾쇠 길이와 값의 일치, 초과의 정직한 표시.
5. 읽기 쉬움(대비, 글자 크기, 겹침 없음).
6. 이 문서의 색, 격자, 그림 문법.

규칙끼리 부딪치면 위에 있는 것을 따른다. 주제만 받았을 때만 빠진 정보를 가안으로 채우고 답변에서 알린다.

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
<!DOCTYPE html>
<!-- 직접 고칠 때: 글은 화면에 보이는 문장을 찾아 바꾼다. 제목은 40자까지다. 차트 숫자는 DATA에서 바꾸고, 제목과 부제의 숫자는 따로 바꾼다. -->
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>리스크와 사고 보고</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css">
<style>
:root { --ink: #0B0B0B; --g1: #3A3A3A; --g2: #5E5E5E; --g3: #A8A8A8; --g4: #E4E4E2; --paper: #FFFFFF; --signal: #D23B1E; --signal-lit: #FF7A5E; --letter: 'Pretendard Variable', Pretendard, SL Malgun, -apple-system, BlinkMacSystemFont, system-ui, sans-serif; }
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
body { overflow: hidden; font-family: var(--letter); word-break: keep-all; -webkit-font-smoothing: antialiased; }
.slide { position: absolute; inset: 0; overflow: hidden; opacity: 0; visibility: hidden; font-variant-numeric: tabular-nums; }
.slide.active { opacity: 1; visibility: visible; }
.slide em, .slide i { font-style: normal; }
.slide svg { display: block; overflow: visible; }
.slide svg text { font-family: var(--letter); font-variant-numeric: tabular-nums; }

/* 크기는 cqw와 cqh다. 1600x900에서 1cqw = 16px, 1cqh = 9px */
.slide { background: var(--paper); color: var(--ink); }
/* 왼쪽 기둥: 칸 세 개로 그 장의 심각도를 알린다 */
.spine { position: absolute; inset: 0 auto 0 0; width: 5.2cqw; padding: 4.6cqh 0; background: var(--ink); color: var(--paper); display: flex; flex-direction: column; align-items: center; justify-content: space-between; }
.lv { display: grid; gap: 0.35cqw; }
.lv i { width: 1.1cqw; height: 1.1cqw; border: 2px solid currentColor; }
.lv[data-lv="1"] i:nth-child(3), .lv[data-lv="2"] i:nth-child(n+2), .lv[data-lv="3"] i { background: currentColor; }
.lv[data-lv="4"] i { background: var(--signal); border-color: var(--signal); }
.spine span { writing-mode: vertical-rl; font-size: 1.375cqw; font-weight: 700; letter-spacing: 0.06em; color: var(--paper); }
.where { position: absolute; left: 9.2cqw; right: 4cqw; top: 5cqh; display: flex; justify-content: space-between; align-items: center; font-size: 1.25cqw; font-weight: 700; color: var(--g2); }
.where span:first-child { max-width: 68cqw; }
.badge { flex: none; white-space: nowrap; padding: 0.45cqh 0.8cqw; border: 2px solid var(--ink); font-weight: 800; color: var(--ink); }
.badge.over { background: var(--signal); border-color: var(--signal); color: var(--paper); }
.badge.near { background: var(--ink); color: var(--paper); }
.claim { position: absolute; left: 9.2cqw; top: 11.4cqh; font-size: 2.9cqw; font-weight: 850; line-height: 1.15; letter-spacing: -0.03em; white-space: nowrap; }
.scope { position: absolute; left: 9.2cqw; right: 4cqw; top: 18.2cqh; padding-bottom: 1.5cqh; font-size: 1.5cqw; font-weight: 700; line-height: 1.35; border-bottom: 0.7cqh solid var(--ink); white-space: nowrap; }
.floor { position: absolute; left: 9.2cqw; right: 4cqw; top: 26.6667cqh; bottom: 10cqh; }
.floor svg { width: 100%; height: 100%; }
.duo { display: grid; grid-template-columns: 1fr 19.5cqw; gap: 3.5cqw; }
.facts { display: grid; grid-auto-rows: 1fr; align-content: stretch; }
.facts div { border-top: 2px solid var(--ink); padding-top: 1.8cqh; }
.facts b { display: block; font-size: 3.4cqw; font-weight: 850; line-height: 1.1; letter-spacing: -0.04em; }
.facts b small { font-size: 0.45em; letter-spacing: 0; margin-left: 0.15em; }
.facts span { display: block; text-wrap: balance; margin-top: 1cqh; font-size: 1.25cqw; font-weight: 600; line-height: 1.45; color: var(--g1); }
.over { color: var(--signal); }
.cite { position: absolute; left: 9.2cqw; right: 4cqw; bottom: 4.2cqh; display: flex; justify-content: space-between; gap: 3cqw; font-size: 1.0625cqw; line-height: 1.4; color: var(--g2); }
.cite b { flex: none; max-width: 24cqw; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font-weight: 700; }
/* 표지 */
.front .where { color: var(--ink); }
.front h1 { position: absolute; left: 9.2cqw; top: 15cqh; font-size: 6cqw; font-weight: 900; line-height: 1.06; letter-spacing: -0.045em; }
.front .lead { position: absolute; left: 9.2cqw; top: 38.5cqh; font-size: 1.6cqw; font-weight: 600; line-height: 1.5; color: var(--g1); }
.front .floor { top: 51cqh; bottom: 12cqh; }
/* 마무리 */
.end { background: var(--ink); color: var(--paper); }
.end .spine { border-right: 1px solid var(--g1); }
.end .where, .end .cite { color: var(--g3); }
.end .scope { border-color: var(--paper); }
.end .badge { border-color: var(--paper); color: var(--paper); }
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
<!-- 이 덱의 장치: 꺾쇠의 길이가 한도까지 남은 여유다. 한도를 넘으면 붉은 꺾쇠가 한도 밖에 생긴다 -->
<section class="slide active front" data-id="cover" data-hd-skip>
  <aside class="spine" aria-hidden="true"><div class="lv" data-lv="4"><i></i><i></i><i></i></div><span>세온정밀 리스크관리위원회</span></aside>
  <p class="where"><span>세온정밀 전사리스크관리팀 · 2026년 12월 10일</span><span class="badge">대외비</span></p>
  <h1>2026년 4분기<br>리스크와 사고 보고</h1>
  <p class="lead">공급망이 한도를 13억 원 초과하고 10월 화재로 27억 원의 손실이 발생함.<br>재발 방지를 위한 개선 예산 54억 원의 승인을 요청함.</p>
  <div class="floor"><svg data-fig="cover" viewBox="0 0 1389 333" role="img" aria-label="공급망은 한도 150억 원을 13억 원 초과하고, 화재 손실 27억 원은 분기 허용액 40억 원의 대부분을 차지함"></svg></div>
  <p class="cite"><span>꺾쇠의 길이 = 한도까지 남은 여유. 붉은 꺾쇠 = 한도를 넘은 만큼. 두 막대는 한도가 달라 눈금도 다름</span></p>
</section>
<section class="slide " data-id="brief">
  <aside class="spine" aria-hidden="true"><div class="lv" data-lv="4"><i></i><i></i><i></i></div><span>세온정밀 리스크관리위원회</span></aside>
  <p class="where"><span>요약</span><span class="badge over">초과 3건</span></p>
  <h2 class="claim" data-hd="title">공급망이 한도를 9% 넘어 조치가 필요함</h2>
  <p class="scope" data-hd="sub">이번 분기에 기준을 넘은 세 곳과 요청 사항(2026년 11월 30일 기준)</p>
  <div class="floor" data-hd="body"><svg data-fig="brief" viewBox="0 0 1389 570" role="img" aria-label="공급망 한도, 화재 인지 시간, 미흡 통제 수가 모두 기준을 넘음"></svg></div>
  <p class="cite"><span>주: 줄마다 단위가 달라 눈금도 다름. 회색 바탕 = 눈금의 끝까지, 굵은 세로선 = 한도. 출처: 한도 모니터링, 화재 조사 보고, 내부감사(2026.11)</span><b>세온정밀 · 2026년 4분기</b></p>
</section>
<section class="slide " data-id="limits">
  <aside class="spine" aria-hidden="true"><div class="lv" data-lv="4"><i></i><i></i><i></i></div><span>세온정밀 리스크관리위원회</span></aside>
  <p class="where"><span>한도 점검</span><span class="badge over">초과 1건</span></p>
  <h2 class="claim" data-hd="title">공급망 소진율이 두 달 새 11%p 올라 109%에 이름</h2>
  <p class="scope" data-hd="sub">리스크 유형 6개의 한도 대비 소진율(%, 세모는 9월 말, 꺾쇠는 남은 여유 억 원)</p>
  <div class="floor" data-hd="body"><svg data-fig="limits" viewBox="0 0 1389 570" role="img" aria-label="공급망은 13억 원 초과, 원자재는 18억 원, 운영·안전은 22억 원만 남음"></svg></div>
  <p class="cite"><span>주: 소진율 = 위험자본 사용액 ÷ 한도. 전사 1,020억 원 ÷ 1,200억 원 = 85%(9월 말 81%). 출처: 한도 모니터링(2026.11.30)</span><b>세온정밀 · 2026년 4분기</b></p>
</section>
<section class="slide " data-id="risks">
  <aside class="spine" aria-hidden="true"><div class="lv" data-lv="3"><i></i><i></i><i></i></div><span>세온정밀 리스크관리위원회</span></aside>
  <p class="where"><span>상위 리스크</span><span class="badge near">경보</span></p>
  <h2 class="claim" data-hd="title">상위 리스크 8개 중 4개가 임계 15점에 닿거나 넘음</h2>
  <p class="scope" data-hd="sub">리스크별 점수와 임계까지 남은 여유(점, 점수 = 가능성 × 영향, 한 칸 = 1점)</p>
  <div class="floor" data-hd="body"><svg data-fig="risks" viewBox="0 0 1389 570" role="img" aria-label="니켈 전구체 단일 공급은 20점으로 임계를 5점 넘음"></svg></div>
  <p class="cite"><span>주: 화재 뒤 R4의 가능성을 2점에서 3점으로 올려 10점이 15점이 됨. 출처: 리스크 자가평가(2026년 4분기)</span><b>세온정밀 · 2026년 4분기</b></p>
</section>
<section class="slide " data-id="stress">
  <aside class="spine" aria-hidden="true"><div class="lv" data-lv="3"><i></i><i></i><i></i></div><span>세온정밀 리스크관리위원회</span></aside>
  <p class="where"><span>스트레스 테스트</span><span class="badge near">경보</span></p>
  <h2 class="claim" data-hd="title">충격 네 개가 겹치면 영업이익이 77% 줄어듦</h2>
  <p class="scope" data-hd="sub">2027년 영업이익과 하한 200억 원까지 남은 여유(억 원, 네 충격 동시 발생 가정)</p>
  <div class="floor" data-hd="body"><svg data-fig="stress" viewBox="0 0 1389 570" role="img" aria-label="1,480억 원에서 340억 원으로 줄고 하한까지 여유는 140억 원만 남음"></svg></div>
  <p class="cite"><span>주: 네 충격의 상호작용은 제외하고 단순 합산함. 1,140 ÷ 1,480 = 77%. 출처: 스트레스 테스트 모형(2026.11)</span><b>세온정밀 · 2026년 4분기</b></p>
</section>
<section class="slide " data-id="losses">
  <aside class="spine" aria-hidden="true"><div class="lv" data-lv="3"><i></i><i></i><i></i></div><span>세온정밀 리스크관리위원회</span></aside>
  <p class="where"><span>손실 사건</span><span class="badge near">경보</span></p>
  <h2 class="claim" data-hd="title">두 달 손실 38억 원으로 분기 허용액까지 2억 원만 남음</h2>
  <p class="scope" data-hd="sub">사건별 손실과 분기 허용액 40억 원까지 남은 여유(억 원, 2026년 10~11월)</p>
  <div class="floor duo" data-hd="body"><svg data-fig="losses" viewBox="0 0 1021 570" role="img" aria-label="화재 27억 원을 포함한 5건의 누적 손실이 38억 원임"></svg><div class="facts"><div><b>71<small>%</small></b><span>손실 38억 원 가운데 화재의 몫</span></div><div><b>27<small>억 원</small></b><span>설비 손상 19억&nbsp;원, 가동&nbsp;중단(3일) 8억&nbsp;원</span></div></div></div>
  <p class="cite"><span>주: 손실액은 보험 회수 전 기준. 보험금은 2027년 1월 확정 예정. 출처: 손실 사건 대장(2026.11.30)</span><b>세온정밀 · 2026년 4분기</b></p>
</section>
<section class="slide " data-id="course">
  <aside class="spine" aria-hidden="true"><div class="lv" data-lv="4"><i></i><i></i><i></i></div><span>세온정밀 리스크관리위원회</span></aside>
  <p class="where"><span>사고 경위 · 구미 2공장 화재</span><span class="badge over">초과 20분</span></p>
  <h2 class="claim" data-hd="title">화재를 23분 뒤에야 알아 기준 3분을 넘김</h2>
  <p class="scope" data-hd="sub">2026년 10월 7일 새벽, 발화부터 완진까지 단계별 소요와 기준(분)</p>
  <div class="floor duo" data-hd="body"><svg data-fig="course" viewBox="0 0 1021 570" role="img" aria-label="인지 단계만 기준을 20분 넘고 나머지 네 단계는 기준 안에서 끝남"></svg><div class="facts"><div><b>0<small>명</small></b><span>사망과 중상.<br>연기를 마신 1명은 당일 귀가함</span></div><div><b class=over>20<small>분</small></b><span>인지 단계의 초과. 감지기가 작동하지 않아 순찰 직원이 발견함</span></div></div></div>
  <p class="cite"><span>주: 발화 시각은 화재 조사 추정. 총 168분 = 23 + 2 + 9 + 38 + 96. 출처: 소방 기록, 공장 출입 기록, 화재 조사 보고(2026.11)</span><b>세온정밀 · 2026년 4분기</b></p>
</section>
<section class="slide " data-id="prevent">
  <aside class="spine" aria-hidden="true"><div class="lv" data-lv="3"><i></i><i></i><i></i></div><span>세온정밀 리스크관리위원회</span></aside>
  <p class="where"><span>원인과 재발 방지</span><span class="badge near">경보</span></p>
  <h2 class="claim" data-hd="title">감지기를 7개월간 점검하지 않아 네 가지 조치를 시행함</h2>
  <p class="scope" data-hd="sub">사고 당시 값과 조치 뒤 목표(굵은 세로선 = 기준, 회색 바탕 = 눈금 끝까지)</p>
  <div class="floor" data-hd="body"><svg data-fig="prevent" viewBox="0 0 1389 570" role="img" aria-label="네 지표 모두 사고 당시 기준을 넘었고 조치 뒤 기준 안으로 들어옴"></svg></div>
  <p class="cite"><span>주: 줄마다 눈금 끝이 다름. 조치 뒤 값은 목표이며 2027년 3월 위원회에서 실측값으로 보고함. 출처: 화재 조사 보고, 재발 방지 계획(2026.12)</span><b>세온정밀 · 2026년 4분기</b></p>
</section>
<section class="slide " data-id="controls">
  <aside class="spine" aria-hidden="true"><div class="lv" data-lv="3"><i></i><i></i><i></i></div><span>세온정밀 리스크관리위원회</span></aside>
  <p class="where"><span>통제 점검</span><span class="badge near">경보</span></p>
  <h2 class="claim" data-hd="title">미흡 통제 7개 중 5개가 공급망과 공장 안전에 몰림</h2>
  <p class="scope" data-hd="sub">핵심 통제 42개의 판정과 영역별 허용 기준(개, 영역마다 미흡 1개까지 허용)</p>
  <div class="floor" data-hd="body"><svg data-fig="controls" viewBox="0 0 1389 570" role="img" aria-label="공급망은 허용보다 2개, 공장 안전은 1개 많음"></svg></div>
  <p class="cite"><span>주: 미흡 7 = 허용 안의 검은 칸 4 + 허용을 넘은 빨간 칸 3, 회색 칸 = 보완 필요 6, 빈칸 = 적정 29. 출처: 내부감사실 핵심 통제 테스트(2026.11)</span><b>세온정밀 · 2026년 4분기</b></p>
</section>
<section class="slide " data-id="plan">
  <aside class="spine" aria-hidden="true"><div class="lv" data-lv="2"><i></i><i></i><i></i></div><span>세온정밀 리스크관리위원회</span></aside>
  <p class="where"><span>개선 계획</span><span class="badge ">주의</span></p>
  <h2 class="claim" data-hd="title">개선 과제 5개 중 2개는 기한까지 여유가 없음</h2>
  <p class="scope" data-hd="sub">과제별 기간과 기한 2027년 6월 30일까지 남는 개월(예산 합계 54억 원)</p>
  <div class="floor" data-hd="body"><svg data-fig="plan" viewBox="0 0 1389 570" role="img" aria-label="공급처 이원화와 헤지 정책은 기한과 같은 달에 끝나 여유가 0임"></svg></div>
  <p class="cite"><span>주: 막대 = 과제 기간, 꺾쇠 = 기한까지 남는 개월. 여유가 없는 두 과제는 매월 위원장에게 보고함. 출처: 전사리스크관리팀(2026.12)</span><b>세온정밀 · 2026년 4분기</b></p>
</section>
<section class="slide end" data-id="decide">
  <aside class="spine" aria-hidden="true"><div class="lv" data-lv="4"><i></i><i></i><i></i></div><span>세온정밀 리스크관리위원회</span></aside>
  <p class="where"><span>의결 요청</span><span class="badge ">의결 3건</span></p>
  <h2 class="claim" data-hd="title">12월 10일, 개선 예산 54억 원과 조건 2건의 의결을 요청함</h2>
  <p class="scope" data-hd="sub">의결 사항별 현재와 실행 뒤 목표(굵은 세로선 = 한도, 2027년 6월까지)</p>
  <div class="floor" data-hd="body"><svg data-fig="decide" viewBox="0 0 1389 570" role="img" aria-label="세 안건 모두 실행 뒤 한도 안으로 들어올 전망임"></svg></div>
  <p class="cite"><span>주: 공급망 위험자본 163억 원에서 2차 공급사 계약 21억 원, 안전재고 10억 원을 줄여 132억 원(88%). 출처: 재무실 추정(2026.12)</span><b>세온정밀 · 2026년 4분기</b></p>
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
/* 이 덱의 값은 모두 여기 있다. 항목을 더하거나 빼면 줄 높이와 눈금이 다시 계산된다 */
const DATA = {
  /* 여유와 초과를 부르는 말. 달성률처럼 높을수록 좋은 값은 limits.better를 'high'로 바꾸면 미달이 붉어진다 */
  words: { room: '여유', over: '초과', short: '미달', met: '충족', limit: '기준', end: '눈금 끝' },
  cover: { used: 1020, limit: 1200, unit: '억 원', roomName: '한도까지 남은 여유', overName: '한도를 넘은 만큼', usedName: '사용', limitName: '전사 한도',
    /* 가장 먼저 알릴 두 곳. part가 있으면 그 값을 크게 적고, 없으면 한도와의 차이를 크게 적는다. items를 지우면 전사 한도 하나만 크게 그린다 */
    items: [ { name: '공급망 한도 초과', now: 163, limit: 150, nowName: '사용', limitName: '한도' },
      { name: '10월 화재 손실', part: 27, restName: '그 밖', now: 38, limit: 40, nowName: '분기 누적 손실', limitName: '허용액' } ] },
  brief: {
    rows: [
      { name: '공급망 위험자본', now: 163, limit: 150, unit: '억 원', limitName: '한도' },
      { name: '화재 인지 시간', now: 23, limit: 3, unit: '분', limitName: '기준' },
      { name: '미흡 통제', now: 7, limit: 5, unit: '개', limitName: '허용' },
    ],
    ask: '12월 10일 의결 요청: 개선 예산 54억 원, 헤지 비율 하한 상향, 공급망 초과의 2027년 3월까지 한시 승인',
  },
  limits: { max: 120, warn: 90, unit: '억 원', short: '억 원', better: 'low', edgeName: '한도 100%', warnName: '경보', rows: [
    { name: '공급망', used: 163, limit: 150, before: 98 }, { name: '원자재 가격', used: 282, limit: 300, before: 88 },
    { name: '운영·안전', used: 228, limit: 250, before: 84 }, { name: '환율', used: 146, limit: 200, before: 76 },
    { name: '거래처 신용', used: 121, limit: 180, before: 70 }, { name: 'IT·사이버', used: 80, limit: 120, before: 62 } ] },
  risks: { limit: 15, max: 25, unit: '점', limitName: '임계', rows: [
    { id: 'R1', name: '니켈 전구체 단일 공급 중단', odds: 4, harm: 5 }, { id: 'R2', name: '원자재 가격 급등', odds: 4, harm: 4 },
    { id: 'R3', name: '주요 완성차 고객 감산', odds: 3, harm: 5 }, { id: 'R4', name: '공장 화재와 산업재해', odds: 3, harm: 5 },
    { id: 'R5', name: '환율 급변', odds: 3, harm: 3 }, { id: 'R6', name: '생산 시스템 랜섬웨어', odds: 2, harm: 4 },
    { id: 'R7', name: '탄소 국경 조정 비용', odds: 4, harm: 2 }, { id: 'R8', name: '품질 결함 리콜', odds: 2, harm: 3 } ] },
  stress: { start: 1480, startName: '2027년 계획', startNote: '영업이익', floor: 200, floorName: '하한', rows: [
    { name: '원자재 가격', note: '30% 상승', v: -420 }, { name: '고객 감산', note: '물량 18% 감소', v: -310 },
    { name: '공급 중단', note: '6주', v: -260 }, { name: '원화 강세', note: '15%', v: -150 } ] },
  losses: { limit: 40, limitName: '분기 허용액', rows: [
    { day: '10.07', name: '구미 2공장 화재', v: 27 }, { day: '10.21', name: '랜섬웨어 차단', v: 1 }, { day: '11.04', name: '니켈 납기 지연', v: 6 },
    { day: '11.12', name: '셀 케이스 불량 반품', v: 3 }, { day: '11.25', name: '협력사 작업자 부상', note: '경상 1명, 11월 30일 복귀함', v: 1 } ] },
  course: { start: '02:14', startName: '발화(추정)', unit: '분', rows: [
    { name: '인지', took: 23, limit: 3 }, { name: '신고와 대피', took: 2, limit: 3 }, { name: '소방 도착', took: 9, limit: 10 },
    { name: '초진', took: 38, limit: 40 }, { name: '완진', took: 96, limit: 100 } ] },
  prevent: { wasName: '사고 당시', goalName: '조치 뒤', rows: [
    { name: '화재 인지 시간', unit: '분', was: 23, goal: 1, limit: 3, act: '이중 감지기와 24시간 관제', who: '생산본부 · 2027년 3월' },
    { name: '감지기 점검 간격', unit: '개월', was: 7, goal: 1, limit: 3, act: '점검 누락 자동 알림', who: '안전환경팀 · 2026년 12월' },
    { name: '전해액 보관량', unit: '톤', was: 13, goal: 8, limit: 10, act: '저장소 두 곳으로 분리', who: '생산본부 · 2027년 2월' },
    { name: '야간 대응 훈련 간격', unit: '개월', was: 14, goal: 3, limit: 6, act: '분기마다 야간 훈련', who: '안전환경팀 · 2027년 1월' } ] },
  controls: { limit: 1, unit: '개', limitName: '허용', countName: '통제', rows: [
    { name: '공급망', bad: 3, weak: 2, good: 3 }, { name: '공장 안전', bad: 2, weak: 1, good: 7 }, { name: '원자재 헤지', bad: 1, weak: 1, good: 4 },
    { name: 'IT·정보보호', bad: 1, weak: 1, good: 6 }, { name: '재무 보고', bad: 0, weak: 1, good: 9 } ] },
  /* from과 to는 months의 칸 번호(0부터). to는 끝나는 달 */
  plan: { months: ['26.12', '27.01', '02', '03', '04', '05', '06'], due: 6, unit: '개월', money: '억 원', dueName: '기한 6월 30일', rows: [
    { name: '공급처 이원화와 안전재고', who: '구매본부', cost: 28, from: 0, to: 6 }, { name: '감지·소화 설비 교체', who: '생산본부', cost: 14, from: 0, to: 3 },
    { name: '생산 데이터 백업 분산', who: 'IT실', cost: 6, from: 1, to: 5 }, { name: '작업허가 전산화', who: '안전환경팀', cost: 4, from: 1, to: 4 },
    { name: '헤지 정책 개정', who: '재무실', cost: 2, from: 0, to: 6 } ] },
  known: { knownName: '확인된 것', openName: '아직 모르는 것', countUnit: '건', rows: [
    { name: '총 대응 시간', v: 168, unit: '분', note: '발화 추정 02:14부터 완진까지' }, { name: '재산 손실', v: 27, unit: '억 원', note: '보험 회수 전 기준' },
    { name: '가동 중단', v: 3, unit: '일', note: '구미 2공장 2라인' }, { name: '연기 흡입', v: 1, unit: '명', note: '당일 귀가함' },
    { name: '보험 회수액', v: null, note: '보험사 산정 중', when: '2027년 1월' }, { name: '감지기가 멈춘 시점', v: null, note: '제조사 기록 분석 중', when: '2026년 12월 20일' } ] },
  decide: { wasName: '현재', goalName: '목표', rows: [
    { no: '1', ask: '개선 예산 54억 원 승인', name: '미흡 통제', unit: '개', now: 7, goal: 0, limit: 5 },
    { no: '2', ask: '헤지 비율 하한 40%를 60%로 상향', name: '원자재 소진율', unit: '%', now: 94, goal: 81, limit: 100 },
    { no: '3', ask: '공급망 초과를 2027년 3월까지 한시 승인', name: '공급망 소진율', unit: '%', now: 109, goal: 88, limit: 100 } ] },
};
const SVGNS = 'http://www.w3.org/2000/svg';
/* 도형 하나를 그려 host에 넣는다 */
const put = (host, name, attrs = {}, words) => { const node = document.createElementNS(SVGNS, name); for (const k in attrs) if (attrs[k] != null) node.setAttribute(k, attrs[k]); if (words != null) node.textContent = words; host.append(node); return node; };
/* 글자 폭 어림값. 자리를 넘는지 볼 때 쓴다 */
/* 단위를 숫자에 붙인다. '$|M'처럼 |를 넣어 적으면 | 앞은 숫자 앞(부호 뒤)에, | 뒤는 숫자 뒤에 붙는다. 값과 단위 사이의 빈칸도 단위에 적는다. plain은 단위만 따로 적을 때 쓴다 */
const glue = (t, u) => { const [a, b] = String(u ?? '').split('|'); return b === undefined ? t + a : /\d/.test(t) ? String(t).replace(/^[+\-−]?/, s => s + a) + b : t; }, plain = u => String(u ?? '').replace('|', '');
/* 한자와 가나는 글자 크기만큼 넓고 빈칸 없이 이어진다. pieces는 줄을 나눌 토막과 토막을 잇는 글자를 돌려준다 */
const FULL = /[\u3000-\u9fff\uf900-\ufaff\uff00-\uff60]/, pieces = s => { s = String(s); if (!FULL.test(s) || /[가-힣]/.test(s) || !Intl.Segmenter) return [s.split(' '), ' ']; const L = []; for (const { segment: q } of new Intl.Segmenter(document.documentElement.lang || 'ja', { granularity: 'word' }).segment(s)) { const z = L[L.length - 1]; if (z && (/^[\s、。，．・：；！？）」』】〉》ー〜％%),.:;!?]/.test(q) || /[（「『【〈《(]$/.test(z) || (/[0-9][万亿億兆千百]?$/.test(z) && !/^[ぁ-んァ-ヶ]/.test(q)))) L[L.length - 1] += q; else L.push(q); } return [L, '']; };
const broad = (words, size) => [...String(words)].reduce((sum, c) => sum + (FULL.test(c) ? 1 : /[가-힣]/.test(c) ? 0.87 : /[MWmw]/.test(c) ? 0.9 : c === '$' ? 0.68 : c === '%' ? 0.92 : /[0-9A-Z+]/.test(c) ? 0.63 : /[ .,·:()]/.test(c) ? 0.3 : 0.6), 0) * size;
/* 글 한 줄. o.w 굵기, o.c 색, o.a 정렬(l, m, r) */
const say = (host, x, y, words, size = 18, o = {}) => put(host, 'text', { x, y, 'font-size': size, 'font-weight': o.w || 600, fill: o.c || 'currentColor', 'text-anchor': { l: 'start', m: 'middle', r: 'end' }[o.a || 'l'], 'letter-spacing': size > 34 ? '-0.03em' : null }, words);
/* 폭에 맞춰 줄을 나눈 글. 줄 수가 같으면 줄 길이를 고르게 맞춰 끝줄에 한 낱말만 남지 않는다. 쓴 줄 수를 돌려준다 */
const tell = (host, x, y, words, size, room, o = {}) => { const rows = [''], [bits, sp] = pieces(words); bits.forEach(w => { const last = rows.length - 1, next = rows[last] ? rows[last] + sp + w : w; if (rows[last] && broad(next, size) > room) rows.push(w); else rows[last] = next; }); if (rows.length > 1 && !o.even) { for (let cut = room - 6; cut > room * 0.5; cut -= 6) { let n = 1, at = ''; bits.forEach(w => { const next = at ? at + sp + w : w; if (at && broad(next, size) > cut) { n++; at = w; } else at = next; }); if (n > rows.length) return tell(host, x, y, words, size, cut + 6, { ...o, even: true }); } } rows.forEach((r, i) => say(host, x, y + i * size * (o.lh || 1.4), r, size, o)); return rows.length; };
/* 그림에 스스로 쓰는 낱말. 바꾸려면 DATA.words에 같은 이름으로 적는다 */
const WORDS = { none: '자료 없음', same: '같음', total: '누계', pts: '%p', comma: ', ', end: '눈금 끝', ...DATA.words }, NODATA = WORDS.none, none = v => v == null || v === '' || !Number.isFinite(+v);
/* 단위는 숫자가 있을 때만 붙인다 */
const amount = (v, unit = '') => none(v) ? NODATA : glue(comma(v), unit);
/* 적은 소수는 반올림하지 않고 그대로 보인다. 6자리는 더하기에서 생기는 오차만 지운다 */
const comma = v => none(v) ? NODATA : (Math.round(v * 1e6) / 1e6 || 0).toLocaleString('ko-KR', { maximumFractionDigits: 6 });
/* 자리에 맞춰 줄인 글자 크기. 16보다 작아지지 않는다 */
const snug = (words, room, size) => Math.min(size, Math.max(16, room / (broad(words, 1.04) || 1)));
/* 한 줄 글. 16까지 줄여도 자리보다 길면 두 줄로 나눈다 */
const line = (g, x, y, words, size, room, o) => { const s = Math.min(size, room / (broad(words, 1) || 1)); if (s >= 16) say(g, x, y, words, broad(words, size) <= room ? size : s, o); else tell(g, x, y - 9, words, 16, room, { ...o, lh: 1.15 }); };
const signed = v => none(v) ? NODATA : Math.round(v * 1e6) === 0 ? WORDS.same : (v > 0 ? '+' : '-') + comma(Math.abs(v));
/* 빈 값은 더하지 않는다 */
const total = list => list.reduce((a, b) => a + (none(b) ? 0 : b), 0), most = (list, low = 0) => Math.max(low, ...list.filter(v => !none(v)));
/* DATA에 값이 있고 그림 자리가 있을 때만 그린다. 한 장이 잘못돼도 나머지 장은 그려진다 */
const scene = (id, draw) => { const host = document.querySelector(`[data-fig="${id}"]`); if (!host || !DATA[id]) return; try { draw(host, DATA[id], ...(host.viewBox ? [host.viewBox.baseVal.width, host.viewBox.baseVal.height] : [])); } catch (err) { console.warn(id, err.message); } };

/* 색은 CSS 변수에서 받는다. 회사 색으로 바꿀 때는 :root의 --signal 한 곳만 고친다 */
const C = Object.fromEntries(['ink', 'g1', 'g2', 'g3', 'g4', 'paper', 'signal'].map(k => [k, `var(--${k})`]));
/* 꺾쇠: 지금 값(at)에서 한도(edge)까지. 한도 안이면 먹색으로 아래가 닫히고, 넘으면 붉은색으로 한도 밖에 생기며 두 줄이 된다.
   sense -1은 하한처럼 값이 클수록 여유가 큰 경우, upright는 세로 꺾쇠 */
function clamp(host, at, edge, base, o = {}) {
  const over = o.over ?? (at > edge + 1e-6), hue = over ? C.signal : o.hue || C.ink, d = o.depth || 16, t = o.thick || 4, a = Math.min(at, edge), b = Math.max(at, edge);
  const line = inset => o.upright ? `M${base} ${a + inset}H${base + d - inset}V${b - inset}H${base}` : `M${a + inset} ${base}V${base + d - inset}H${b - inset}V${base}`;
  if (b - a < 1) { put(host, 'path', { d: o.upright ? `M${base} ${a}H${base + d}` : `M${a} ${base}V${base + d}`, stroke: hue, 'stroke-width': t * 1.6, fill: 'none' }); return; }
  put(host, 'path', { d: line(0), fill: 'none', stroke: hue, 'stroke-width': t });
  if (over && b - a > 26) put(host, 'path', { d: line(d * 0.45), fill: 'none', stroke: hue, 'stroke-width': t / 2 });
}
/* 줄마다 단위가 다른 그림의 눈금. 끝값은 가장 큰 값을 넘는 깔끔한 수이고, 회색 바탕이 0부터 끝값까지다. 0은 바탕 왼쪽 아래에, 끝값은 바탕 오른쪽 끝에서 내린 짧은 선 옆에 "눈금 끝 25분"처럼 적는다 */
const tidy = v => { const p = 10 ** Math.floor(Math.log10(v || 1)); return (Math.round([1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10].find(m => m * p >= v - 1e-9) * p * 1e6) / 1e6); };
const scale = (g, x, span, y, end, unit, hue, ink, foot) => { say(g, x, y, '0', 20, { c: hue }); put(g, 'path', { d: `M${x + span} ${foot}V${y}`, stroke: ink, 'stroke-width': 2 }); say(g, x + span + 24, y, `${WORDS.end} ${amount(end, unit)}`, 20, { w: 700, c: ink }); };
/* 여유를 말로. v는 좋은 쪽으로 남은 만큼이라 음수면 기준을 어긴 것이다. high는 높을수록 좋은 값이다 */
const slack = (v, unit, high) => none(v) ? NODATA : `${v < 0 ? (high ? WORDS.short : WORDS.over) : high ? WORDS.over : WORDS.room} ${amount(Math.abs(v), unit === '%' ? WORDS.pts : unit)}`; /* 비율끼리의 차이는 %p */
/* 기준까지 남은 만큼. better가 'high'면 기준보다 높은 쪽이 여유다 */
const spare = (v, limit, better) => none(v) || none(limit) ? null : better === 'high' ? v - limit : limit - v;
/* 반올림해서 100%가 되는 값은 소수 한 자리를 남긴다 */
const percent = p => (Math.round(p) === 100 && p !== 100 ? p.toFixed(1) : Math.round(p)) + '%';

/* 한도(limit)가 null이면 어느 장이든 한도선, 꺾쇠, 판정을 그리지 않고 값만 적는다 */
scene('cover', (g, d, w) => {
  if (d.items?.length) {
    const gap = 70, col = (w - gap * (d.items.length - 1)) / d.items.length;
    d.items.forEach((r, i) => {
      const x0 = i * (col + gap), free = none(r.limit), room = spare(r.now, r.limit, r.better), over = room < 0, k = col / (most([r.now, r.part, r.limit]) || 1), x = x0 + Math.max(0, r.now || 0) * k, e = free ? x : x0 + r.limit * k, cut = none(r.part) ? null : x0 + r.part * k, fill = (a, b, c) => { if (b - a > 0.5) put(g, 'rect', { x: a, y: 92, width: b - a, height: 60, fill: c }); };
      const big = none(r.part) ? (room == null ? amount(r.now, d.unit) : amount(Math.abs(room), d.unit)) : amount(r.part, d.unit), size = Math.min(84, col / (broad(big, 1) + broad(r.name, 1) * 0.31 + 0.3));
      say(g, x0 - 3, 66, big, size, { w: 900, c: none(r.part) && over ? C.signal : C.ink }); say(g, x0 + col, 64, r.name, Math.min(26, size), { a: 'r', w: 800 });
      put(g, 'rect', { x: x0, y: 92, width: col, height: 60, fill: C.g4 }); fill(x0, Math.min(cut ?? x, e), C.ink); if (cut != null) fill(cut, Math.min(x, e), C.g3); fill(e, x, over ? C.signal : C.g3);
      if (cut != null && Math.min(x, e) - cut > 130) say(g, cut + 16, 129, `${r.restName} ${amount(r.now - r.part, d.unit)}`, 20, { w: 700 });
      if (!free) put(g, 'path', { d: `M${e} 82V194`, stroke: C.ink, 'stroke-width': 6 }); if (room != null) clamp(g, x, e, 164, { depth: 26, thick: 8, over });
      say(g, x0, 190, `${r.nowName} ${amount(r.now, d.unit)}${free ? '' : WORDS.comma + `${r.limitName} ${amount(r.limit, d.unit)}`}`, 22, { w: 700, c: C.g1 });
    });
    const room = spare(d.used, d.limit, d.better); put(g, 'path', { d: `M0 250H${w}`, stroke: C.ink, 'stroke-width': 2 });
    say(g, 0, 294, `${none(d.limit) ? '' : `${d.limitName} ${amount(d.limit, d.unit)}${WORDS.comma}`}${d.usedName} ${amount(d.used, d.unit)}${d.limit > 0 && !none(d.used) ? `(${percent(d.used / d.limit * 100)})` : ''}`, 24, { w: 700 });
    if (room != null) say(g, w, 294, slack(room, d.unit, d.better === 'high'), 24, { a: 'r', w: 800, c: room < 0 ? C.signal : C.ink });
    return;
  }
  const k = w / (most([d.used, d.limit]) || 1), at = Math.max(0, d.used || 0) * k, free = none(d.limit), edge = free ? at : Math.max(0, d.limit) * k, room = spare(d.used, d.limit, d.better), over = room < 0, hue = over ? C.signal : C.ink;
  if (!free) say(g, 0, 26, `${d.usedName} ${amount(d.used, d.unit)}`, 24, { w: 800 }); if (!free) say(g, w, 26, `${d.limitName} ${amount(d.limit, d.unit)}`, 24, { a: 'r', w: 800 });
  if (at > 0) put(g, 'rect', { x: 0, y: 48, width: Math.min(at, edge), height: 96, fill: C.ink }); if (!free && at > edge) put(g, 'rect', { x: edge, y: 48, width: at - edge, height: 96, fill: over ? C.signal : C.g3 });
  if (room != null && d.limit > 0) { const inside = at > 170; say(g, inside ? 26 : at + 20, 113, percent(d.used / d.limit * 100), 50, { w: 850, c: inside ? C.paper : C.ink }); }
  put(g, 'rect', { x: 2, y: 50, width: w - 4, height: 92, fill: 'none', stroke: C.ink, 'stroke-width': 4 });
  if (room != null) clamp(g, at, edge, 160, { depth: 60, thick: 14, over });
  const big = room == null ? amount(d.used, d.unit) : `${glue(comma(Math.abs(room)), d.unit)}`;
  say(g, w, 304, big, 72, { a: 'r', w: 900, c: hue }); say(g, w - broad(big, 72) - 20, 304, room == null ? d.usedName : over ? d.overName : d.roomName, 26, { a: 'r', w: 700, c: C.g1 });
});

scene('brief', (g, d, w, h) => {
  const foot = 84, row = (h - foot) / d.rows.length, left = 300, span = 700;
  d.rows.forEach((r, i) => {
    const y = i * row, free = none(r.limit), end = tidy(most([r.now, (r.limit || 0) * 1.02])), k = span / (end || 1), high = r.better === 'high', room = spare(r.now, r.limit, r.better), over = room < 0;
    if (i) put(g, 'path', { d: `M0 ${y}H${w}`, stroke: C.ink, 'stroke-width': 2 });
    say(g, 0, y + row * (free ? 0.5 : 0.42), r.name, snug(r.name, left - 16, Math.min(28, row * 0.3)), { w: 800 }); if (!free) say(g, 0, y + row * 0.42 + Math.min(34, row * 0.36), `${r.limitName} ${amount(r.limit, r.unit)}`, 20, { c: C.g2 });
    const x = left + Math.max(0, r.now || 0) * k, e = free ? x : left + Math.max(0, r.limit) * k, top = y + row * 0.2, bar = row * 0.3;
    /* 줄마다 단위가 달라서 견줄 한도가 없으면 막대를 그리지 않는다 */
    if (!free) { put(g, 'rect', { x: left, y: top, width: span, height: bar, fill: C.g4 }); scale(g, left, span, y + row * 0.85, end, r.unit, C.g2, C.ink, top + bar); put(g, 'rect', { x: left, y: top, width: Math.min(x, e) - left, height: bar, fill: C.ink }); }
    if (!free && x > e) put(g, 'rect', { x: e, y: top, width: x - e, height: bar, fill: over ? C.signal : C.g3 });
    if (!free) put(g, 'path', { d: `M${e} ${top - 12}V${top + bar + Math.min(34, row * 0.3)}`, stroke: C.ink, 'stroke-width': 6 });
    if (room != null) clamp(g, x, e, top + bar + 10, { depth: Math.min(22, row * 0.2), thick: 5, over });
    say(g, w, y + row * (room == null ? 0.58 : 0.5), amount(r.now, r.unit), Math.min(none(r.now) ? 32 : 52, row * 0.36), { a: 'r', w: 850, c: over ? C.signal : C.ink }); if (room != null) say(g, w, y + row * 0.5 + Math.min(36, row * 0.36), slack(room, r.unit, high), Math.min(22, row * 0.24), { a: 'r', w: 800, c: over ? C.signal : C.ink });
  });
  put(g, 'rect', { x: 0, y: h - 64, width: w, height: 64, fill: C.ink }); say(g, 26, h - 24, d.ask, 23, { w: 700, c: C.paper });
});

scene('limits', (g, d, w, h) => {
  const rate = r => none(r.used) || !(r.limit > 0) ? null : r.used / r.limit * 100, any = d.rows.some(r => r.limit > 0), left = 210, right = 170, top = 34, max = most([d.max, 100, ...d.rows.map(r => none(rate(r)) ? null : rate(r) * 1.08)]), k = (w - left - right) / max, row = (h - top) / d.rows.length, edge = left + 100 * k;
  if (any) [0, 50, d.warn].filter(v => !none(v)).forEach(v => say(g, left + v * k, 18, v + '%' + (v === d.warn ? ' ' + d.warnName : ''), 20, { a: v ? 'r' : 'l', c: C.g2 })); if (any) say(g, edge + 8, 18, d.edgeName, 20, { w: 800 });
  if (any && !none(d.warn)) put(g, 'path', { d: `M${left + d.warn * k} ${top}V${h}`, stroke: C.g2, 'stroke-width': 2, 'stroke-dasharray': '6 6' });
  d.rows.forEach((r, i) => {
    const y = top + i * row, p = rate(r), high = d.better === 'high', room = spare(r.used, r.limit, d.better), x = left + Math.max(0, p || 0) * k, over = room < 0, bar = row * 0.4, by = y + row * 0.17;
    if (i) put(g, 'path', { d: `M0 ${y}H${w}`, stroke: C.g4, 'stroke-width': 2 });
    say(g, 0, y + row * 0.44, r.name, snug(r.name, left - 14, Math.min(23, row * 0.44)), { w: 800 }); if (!none(r.limit)) say(g, 0, y + row * 0.44 + Math.min(25, row * 0.42), `${comma(r.used)} / ${amount(r.limit, d.unit)}`, snug(`${comma(r.used)} / ${amount(r.limit, d.unit)}`, left - 14, 20), { c: C.g2 });
    if (none(p)) { if (!any && r.used > 0) put(g, 'rect', { x: left, y: by, width: r.used / most(d.rows.map(q => q.used)) * (w - left - right - 20), height: bar, fill: C.ink }); say(g, w, y + row * 0.6, amount(r.used, d.short), none(r.used) ? 24 : 34, { a: 'r', w: 850, c: none(r.used) ? C.g2 : C.ink }); return; }
    put(g, 'rect', { x: left, y: by, width: Math.min(x, edge) - left, height: bar, fill: (high ? over : !none(d.warn) && p >= d.warn) ? C.ink : C.g3 });
    if (x > edge) put(g, 'rect', { x: edge, y: by, width: x - edge, height: bar, fill: high ? C.g3 : C.signal });
    if (!none(r.before)) { const px = left + r.before * k; put(g, 'path', { d: `M${px - 8} ${y + 3}H${px + 8}L${px} ${y + 14}Z`, fill: C.g2 }); }
    clamp(g, x, edge, y + row * 0.62, { depth: 15, over });
    const told = slack(room, d.short, high);
    line(g, Math.max(x, edge) + 14, y + row * 0.72, told, 20, w - broad(percent(p), 40) - Math.max(x, edge) - 22, { w: 800, c: over ? C.signal : C.ink });
    say(g, w, y + row * 0.6, percent(p), 40, { a: 'r', w: 850, c: over ? C.signal : C.ink });
  });
  if (any) put(g, 'path', { d: `M${edge} ${top - 6}V${h}`, stroke: C.ink, 'stroke-width': 5 });
});

scene('risks', (g, d, w, h) => {
  const score = r => none(r.odds) || none(r.harm) ? null : r.odds * r.harm, free = none(d.limit), left = 390, right = 150, max = most([d.max, d.limit, ...d.rows.map(score)]) || 1, k = (w - left - right) / max, row = (h - 24) / d.rows.length, edge = left + (d.limit || 0) * k;
  if (!free) say(g, edge, 12, `${d.limitName} ${amount(d.limit, d.unit)}`, 20, { a: 'm', w: 800 });
  d.rows.forEach((r, i) => {
    const y = 24 + i * row, p = score(r), blank = none(p), room = free || blank ? null : d.limit - p, x = left + (p || 0) * k, hot = room != null && room <= 0;
    if (i) put(g, 'path', { d: `M0 ${y}H${w}`, stroke: C.g4, 'stroke-width': 1.5 });
    say(g, 0, y + row * 0.6, r.id, 20, { w: 850 }); const sum = `${comma(r.odds)} × ${comma(r.harm)}`; say(g, 50, y + row * 0.6, r.name, snug(r.name, left - 82 - broad(sum, 20), 21), { w: 700 }); if (!blank) say(g, left - 20, y + row * 0.6, sum, 20, { a: 'r', c: C.g2 });
    for (let c = 0; c < p; c++) put(g, 'rect', { x: left + c * k + 1.5, y: y + row * 0.16, width: Math.max(1, k * Math.min(1, p - c) - 3), height: row * 0.38, fill: !free && c >= d.limit ? C.signal : hot ? C.ink : C.g3 });
    if (room != null) clamp(g, x, edge, y + row * 0.62, { depth: 12 });
    line(g, w, y + row * 0.62, room == null ? amount(p, d.unit) : slack(room, d.unit), 22, w - Math.max(x, edge) - 16, { a: 'r', w: 800, c: blank ? C.g2 : room < 0 ? C.signal : C.ink });
  });
  if (!free) put(g, 'path', { d: `M${edge} 24V${h}`, stroke: C.ink, 'stroke-width': 5 });
});

/* 시작값(start)이 없으면 0에서 시작해 증감만 쌓고, 마지막 기둥에 증감의 합을 적는다. 하한(floor)이 없으면 선과 여유를 뺀다 */
scene('stress', (g, d, w, h) => {
  const fit = Math.min(1, w / (d.rows.length + 1) / 200), steps = [{ name: d.startName, note: d.startNote, v: 0 }, ...d.rows], low = h - 66, top = 40, lost = none(d.start), dark = lost && d.rows.every(r => none(r.v)), free = lost || none(d.floor); let level = d.start || 0; const levels = steps.map(s => (level += s.v || 0));
  const base = Math.min(0, free ? 0 : d.floor, ...levels), peak = Math.max(0, d.start || 0, free ? 0 : d.floor, ...levels), Y = v => low - (v - base) / (peak - base || 1) * (low - top), col = w / steps.length, fy = free ? 0 : Y(d.floor), told = v => lost ? signed(v) : comma(v);
  steps.forEach((s, i) => {
    const x = i * col + 24, wide = col * 0.42, y = Y(levels[i]), room = free ? null : levels[i] - d.floor, last = i === steps.length - 1, over = room < 0, blank = i ? none(s.v) : lost;
    put(g, 'rect', { x, y: Math.min(y, Y(0)), width: wide, height: Math.abs(Y(0) - y), fill: last ? C.ink : C.g3 });
    if (blank) say(g, x + wide / 2, Math.min(y, Y(0)) - 12, NODATA, 20, { a: 'm', w: 800, c: C.g2 });
    if (s.v) { const y0 = Y(levels[i] - s.v); put(g, 'rect', { x: x + 1.5, y: Math.min(y0, y), width: wide - 3, height: Math.abs(y - y0), fill: 'none', stroke: C.ink, 'stroke-width': 3, 'stroke-dasharray': '8 6' }); /* 0을 가로지르는 칸은 채운 면과 글자가 겹치므로 위로 뺀다 */ const tight = Math.abs(y - y0) < 30 || (last && levels[i] < 0); say(g, x + wide / 2, tight ? Math.min(y0, y) - 10 : (y0 + y) / 2 + 8, signed(s.v), snug(signed(s.v), wide - 6, Math.max(17, 24 * fit)), { a: 'm', w: 800 }); }
    else if (i && !blank) say(g, x + wide / 2, y - 12, signed(s.v), 24, { a: 'm', w: 800 });
    if (!free) {
      clamp(g, y, fy, x + wide + 10, { upright: true, depth: 22, thick: 5, over });
      /* 여유가 좁으면 글을 꺾쇠 위(미달이면 아래)로 뺀다. 하한선과 겹치지 않게 한다 */
      const gap = Math.abs(y - fy), ty = gap > 90 ? (y + fy) / 2 + 2 : over ? Math.max(y, fy) + 54 : y - 40, tx = x + wide + (gap > 90 ? 26 + 16 * fit : 10);
      say(g, tx, ty, over ? WORDS.short : WORDS.room, 20, { c: C.g2 }); say(g, tx, ty + 32, comma(Math.abs(room)), snug(comma(Math.abs(room)), x + col - tx - 4, Math.max(20, 34 * fit)), { w: 850, c: over ? C.signal : C.ink });
    }
    if (!i && !blank) say(g, x + wide / 2, y - 12, comma(levels[i]), 26, { a: 'm', w: 850 });
    if (last && !dark) { const deep = free ? 0 : fy - y, tall = Math.abs(Y(0) - y); if (tall < 60 || steps.length === 1) { if (steps.length > 1) say(g, x + wide + 10, y + 12, told(levels[i]), 34, { w: 850 }); } else say(g, x + wide / 2, levels[i] < 0 ? y - 14 : free ? y + 44 : deep > 56 || fy < y ? y + 44 : fy + 42, told(levels[i]), snug(told(levels[i]), wide - 6, 34), { a: 'm', w: 850, c: C.paper }); }
    say(g, x, low + 32, s.name, Math.max(17, Math.min(22, 22 * (fit + 0.15))), { w: 800 }); say(g, x, low + 58, s.note, Math.max(16, Math.min(20, 20 * (fit + 0.15))), { c: C.g2 });
  });
  if (base < 0 || lost) put(g, 'path', { d: `M0 ${Y(0)}H${w}`, stroke: C.ink, 'stroke-width': 2 });
  if (!free) { put(g, 'path', { d: `M0 ${fy}H${w}`, stroke: C.ink, 'stroke-width': 5 }); say(g, w, fy + 28, `${d.floorName} ${comma(d.floor)}`, 20, { a: 'r', w: 800 }); }
});

scene('losses', (g, d, w, h) => {
  const left = 285, right = 120, free = none(d.limit), sums = []; let run = 0; d.rows.forEach(r => sums.push(run += r.v || 0));
  const k = (w - left - right) / (most([d.limit, ...sums]) || 1), row = (h - 34) / d.rows.length, edge = left + (d.limit || 0) * k; run = 0;
  if (!free) say(g, edge, 16, `${d.limitName} ${comma(d.limit)}`, 20, { a: 'm', w: 800 });
  d.rows.forEach((r, i) => {
    const y = 34 + i * row, x0 = left + Math.max(0, run) * k; run += r.v || 0; const x = left + Math.max(0, run) * k, room = free ? null : d.limit - run, bar = row * 0.4, a = Math.min(x0, x), len = Math.abs(x - x0), back = r.v < 0;
    if (i) put(g, 'path', { d: `M0 ${y}H${w}`, stroke: C.g4, 'stroke-width': 2 });
    if (row > 70) { say(g, 0, y + row * 0.36, r.day, 20, { c: C.g2, w: 700 }); say(g, 0, y + row * 0.36 + 30, r.name, snug(r.name, left - 14, 22), { w: 800 }); if (r.note && row > 98) say(g, 0, y + row * 0.36 + 57, r.note, snug(r.note, left - 14, 20), { c: C.g1 }); } else { say(g, 0, y + row * 0.55, r.day, 16, { c: C.g2, w: 700 }); say(g, 58, y + row * 0.55, r.name, snug(r.name, left - 70, 18), { w: 800 }); }
    put(g, 'rect', { x: left, y: y + row * 0.14, width: a - left, height: bar, fill: C.g4 }); put(g, 'rect', { x: a, y: y + row * 0.14, width: len, height: bar, fill: back ? 'none' : room < 0 ? C.signal : C.ink, stroke: back ? C.ink : null, 'stroke-width': back ? 3 : null, 'stroke-dasharray': back ? '8 6' : null });
    const inside = !back && len > 60, near = a - left < (none(r.v) ? 130 : 70); say(g, inside ? a + 16 : near ? Math.max(x0, x) + 12 : a - 10, y + row * 0.14 + bar / 2 + 9, comma(r.v), none(r.v) ? 20 : Math.min(26, row * 0.42), { w: 850, c: inside ? C.paper : C.ink, a: inside || near ? 'l' : 'r' });
    if (none(r.v)) return;
    if (!free) clamp(g, x, edge, y + row * 0.62, { depth: 16 }); const thin = row < 70, sum = comma(free ? run : Math.abs(room)), big = thin ? 22 : 34; say(g, w, y + row * (thin ? 0.55 : 0.5), sum, big, { a: 'r', w: 850, c: room < 0 ? C.signal : C.ink }); say(g, thin ? w - broad(sum, big) - 10 : w, thin ? y + row * 0.55 : y + row * 0.5 + 25, free ? d.sumName || WORDS.total : room < 0 ? WORDS.over : WORDS.room, 20, { a: 'r', c: C.g2 });
  });
  if (!free) put(g, 'path', { d: `M${edge} 26V${h}`, stroke: C.ink, 'stroke-width': 5 });
});

scene('course', (g, d, w, h) => {
  const left = 270, right = 130, k = (w - left - right) / (most(d.rows.flatMap(r => [r.took, r.limit])) || 1), head = 48, row = (h - head) / d.rows.length;
  const clock = m => { const [a, b] = d.start.split(':').map(Number), t = Math.round(a * 60 + b + m) % 1440; return String(Math.floor(t / 60)).padStart(2, '0') + ':' + String(t % 60).padStart(2, '0'); };
  /* 이름은 시각의 폭을 재서 그 뒤에 놓는다 */ const nx = Math.max(86, broad('00:00', 26) + 12); say(g, 0, 24, d.start, 26, { w: 850 }); say(g, nx, 24, d.startName, 20, { w: 700, c: C.g1 }); let run = 0;
  d.rows.forEach((r, i) => {
    /* 걸린 시간을 모르면 그 단계부터는 시각을 계산할 수 없으므로 적지 않는다 */
    run = run == null || none(r.took) ? null : run + r.took; const y = head + i * row, free = none(r.limit), x = left + Math.max(0, r.took || 0) * k, e = free ? x : left + r.limit * k, high = (r.better || d.better) === 'high', room = spare(r.took, r.limit, r.better || d.better), over = room < 0, bar = row * 0.36;
    put(g, 'path', { d: `M0 ${y}H${w}`, stroke: C.g4, 'stroke-width': 2 });
    if (run != null) say(g, 0, y + row * 0.56, clock(run), 26, { w: 850, c: over ? C.signal : C.ink }); say(g, nx, y + row * 0.56, r.name, snug(r.name, left - nx - 12, Math.min(23, row * 0.44)), { w: 800 });
    put(g, 'rect', { x: left, y: y + row * 0.16, width: Math.min(x, e) - left, height: bar, fill: C.ink }); if (!free && x > e) put(g, 'rect', { x: e, y: y + row * 0.16, width: x - e, height: bar, fill: over ? C.signal : C.g3 });
    if (!free) put(g, 'path', { d: `M${e} ${y + row * 0.08}V${y + row * 0.86}`, stroke: C.ink, 'stroke-width': 4 }); if (room != null) clamp(g, x, e, y + row * 0.6, { depth: 14, over });
    if (!free) {
      const far = Math.max(x, e) + 14, tag = `${WORDS.limit} ${amount(r.limit, d.unit)}` + (room == null ? '' : WORDS.comma + slack(room, d.unit, high)), flip = far + broad(tag, 20) > w - right + 40;
      say(g, flip ? Math.min(x, e) - 14 : far, y + row * 0.62 + 12, tag, 20, { w: 700, a: flip ? 'r' : 'l', c: over ? C.signal : C.g1 });
    }
    say(g, w, y + row * 0.58, amount(r.took, d.unit), none(r.took) ? 24 : 34, { a: 'r', w: 850, c: over ? C.signal : C.ink });
  });
});

/* 한 기준에 두 값(이전, 이후)을 위아래로 견준다. 재발 방지와 의결 장이 함께 쓴다. end는 값 글자의 오른쪽 끝이고, 값이 길면 막대를 그만큼 줄인다 */
function versus(g, r, x0, y, most0, end, row, tone) {
  const span = Math.min(most0, end - x0 - 24 - Math.max(...[r.a, r.b].map(v => broad(amount(v, r.unit), none(v) ? 22 : 28))) * 1.12), free = none(r.limit), end1 = tidy(most([r.a, r.b, (r.limit || 0) * 1.02])), k = span / (end1 || 1), e = x0 + (r.limit || 0) * k, bar = row * 0.18;
  [[r.a, r.an, 0.05], [r.b, r.bn, 0.43]].forEach(([v, label, at], n) => {
    const top = y + row * at, x = x0 + Math.max(0, v || 0) * k, over = spare(v, r.limit, r.better) < 0;
    put(g, 'rect', { x: x0, y: top, width: span, height: bar, fill: tone.track }); if (v > 0) put(g, 'rect', { x: x0, y: top, width: (free ? x : Math.min(x, e)) - x0, height: bar, fill: n ? tone.ink : tone.soft }); if (!free && x > e) put(g, 'rect', { x: e, y: top, width: x - e, height: bar, fill: over ? C.signal : n ? tone.ink : tone.soft });
    if (!free && !none(v)) clamp(g, x, e, top + bar + 4, { depth: 12, hue: tone.ink, over });
    say(g, x0 - 16, top + bar - 4, label, 20, { a: 'r', w: 700, c: tone.dim }); say(g, x0 + span + 24, top + bar - 1, amount(v, r.unit), none(v) ? 22 : 28, { w: 850, c: over ? tone.hot : none(v) ? tone.dim : tone.ink });
  });
  if (!free) { put(g, 'path', { d: `M${e} ${y}V${y + row * 0.76}`, stroke: tone.ink, 'stroke-width': 4 }); const tag = `${WORDS.limit} ${amount(r.limit, r.unit)}`, tight = e + 20 + broad(tag, 20) > x0 + span;
    say(g, tight ? e - 8 : e + 8, y + row * 0.85, tag, 20, { c: tone.ink, w: 700, a: tight ? 'r' : 'l' }); }
  scale(g, x0, span, y + row * 0.85, end1, r.unit, tone.dim, tone.ink, y + row * 0.61);
}
scene('prevent', (g, d, w, h) => {
  const row = h / d.rows.length;
  d.rows.forEach((r, i) => {
    const y = i * row; if (i) put(g, 'path', { d: `M0 ${y - 1}H${w}`, stroke: C.ink, 'stroke-width': 2 });
    say(g, 0, y + row * 0.44, r.name, snug(r.name, 326 - Math.max(broad(d.wasName, 20), broad(d.goalName, 20)), Math.min(24, row * 0.44)), { w: 800 });
    versus(g, { a: r.was, an: d.wasName, b: r.goal, bn: d.goalName, limit: r.limit, unit: r.unit, better: r.better }, 350, y + 6, 430, 946, row - 8, { ink: C.ink, soft: C.g3, dim: C.g2, hot: C.signal, track: C.g4 });
    say(g, 960, y + row * 0.42, r.act, 24, { w: 800 }); say(g, 960, y + row * 0.42 + Math.min(32, row * 0.36), r.who, Math.min(20, Math.max(16, row * 0.27)), { c: C.g2 });
  });
});

scene('controls', (g, d, w, h) => {
  const free = none(d.limit), parts = r => [r.bad, r.weak, r.good], left = 220, right = 190, cell = Math.min(82, (w - left - right) / (most(d.rows.map(r => total(parts(r)))) || 1)), row = (h - 30) / d.rows.length, edge = left + (d.limit || 0) * cell;
  if (!free) say(g, edge, 16, `${d.limitName} ${amount(d.limit, d.unit)}`, 20, { a: 'm', w: 800 });
  d.rows.forEach((r, i) => {
    const y = 30 + i * row, side = Math.max(2, Math.min(cell - 10, row * 0.56)), all = total(parts(r)), bad = r.bad || 0, room = free || none(r.bad) ? null : d.limit - r.bad; if (i) put(g, 'path', { d: `M0 ${y}H${w}`, stroke: C.g4, 'stroke-width': 2 });
    say(g, 0, y + row * 0.44, r.name, snug(r.name, left - 14, Math.min(24, row * 0.44)), { w: 800 }); say(g, 0, y + row * 0.44 + Math.min(28, row * 0.42), `${d.countName} ${amount(parts(r).some(none) ? null : all, d.unit)}`, 20, { c: C.g2 });
    /* 소수는 칸을 나눠 그 몫만큼만 칠한다 */ const cuts = [bad, bad + (r.weak || 0), all, free ? 0 : d.limit]; for (let c = 0; c < all - 1e-6; c++) [c, ...cuts.filter(v => v > c + 1e-6 && v < c + 1 - 1e-6).sort((p, q) => p - q)].forEach((a, n, L) => { if (a >= all - 1e-6) return; const b = L[n + 1] ?? c + 1; put(g, 'rect', { x: left + c * cell + 5 + (a - c) * side, y: y + row * 0.12, width: side * (b - a), height: side, fill: a < bad - 1e-6 ? (free || a < d.limit ? C.ink : C.signal) : a < cuts[1] - 1e-6 ? C.g3 : C.paper, stroke: a < bad - 1e-6 ? 'none' : C.ink, 'stroke-width': 2 }); });
    if (room != null) clamp(g, left + bad * cell, edge, y + row * 0.76, { depth: 14 });
    line(g, w, y + row * 0.56, room == null ? amount(r.bad, d.unit) : slack(room, d.unit), none(r.bad) ? 22 : 28, w - left - all * cell - 14, { a: 'r', w: 850, c: room < 0 ? C.signal : C.ink });
  });
  if (!free) put(g, 'path', { d: `M${edge} 24V${h}`, stroke: C.ink, 'stroke-width': 5 });
});

scene('plan', (g, d, w, h) => {
  const free = none(d.due), left = 420, right = 130, k = (w - left - right) / d.months.length, row = (h - 40) / d.rows.length, edge = left + ((d.due || 0) + 1) * k;
  d.months.forEach((m, i) => { const x = left + i * k + 4, wall = Math.min(x + k - 8, free ? w : w - broad(d.dueName, 20) - 16); if (wall - x > 14) say(g, x, 18, m, snug(m, wall - x, 20), { c: C.g2, w: 700 }); }); if (!free) say(g, w, 18, d.dueName, 20, { a: 'r', w: 800 });
  d.rows.forEach((r, i) => {
    const y = 40 + i * row, open = none(r.from) || none(r.to), x0 = left + (r.from || 0) * k, x = left + ((r.to || 0) + 1) * k, room = free || none(r.to) ? null : d.due - r.to; put(g, 'path', { d: `M0 ${y}H${w}`, stroke: C.g4, 'stroke-width': 2 });
    say(g, 0, y + row * 0.44, r.name, snug(r.name, left - 44 - (r.cost === undefined ? 0 : broad(amount(r.cost, d.money), none(r.cost) ? 18 : 24) * 1.04), Math.min(23, row * 0.44)), { w: 800 }); say(g, 0, y + row * 0.44 + Math.min(28, row * 0.42), r.who, 20, { c: C.g2 }); if (r.cost !== undefined) say(g, left - 30, y + row * 0.5, amount(r.cost, d.money), none(r.cost) ? 18 : 24, { a: 'r', w: 850 });
    if (!open) put(g, 'rect', { x: x0, y: y + row * 0.2, width: Math.max(0, x - x0), height: row * 0.34, fill: free || room > 0 ? C.g3 : C.ink }); if (room != null) clamp(g, x, edge, y + row * 0.6, { depth: 18, thick: 5 });
    line(g, w, y + row * 0.58, room != null ? slack(room, d.unit) : amount(open ? null : r.to - r.from + 1, d.unit), 24, free ? right : w - edge - 12, { a: 'r', w: 850, c: room < 0 ? C.signal : C.ink });
  });
  if (!free) put(g, 'path', { d: `M${edge} 30V${h}`, stroke: C.ink, 'stroke-width': 5 });
});

/* 기준이 없는 사고 보고에 쓴다. 견본 장에는 없고, 쓰는 법은 prompt.md §3에 있다. v가 있으면 확인된 것(검은 칸), null이면 모르는 것(빈칸)으로 스스로 갈린다 */
scene('known', (g, d, w, h) => {
  const sides = [[d.knownName, d.rows.filter(r => !none(r.v)), 0, 760], [d.openName, d.rows.filter(r => none(r.v)), 830, w]];
  sides.forEach(([head, list, a, b], n) => {
    put(g, 'rect', { x: a + 2, y: 4, width: 26, height: 26, fill: n ? 'none' : C.ink, stroke: C.ink, 'stroke-width': 4, 'stroke-dasharray': n ? '7 5' : null }); say(g, a + 44, 27, `${head} ${glue(list.length, d.countUnit)}`, 26, { w: 850 });
    const row = Math.min(150, (h - 52) / Math.max(1, list.length)), top = 52, big = Math.min(56, row * 0.5);
    list.forEach((r, i) => { const y = top + i * row, mid = y + row * 0.5; put(g, 'path', { d: `M${a} ${y}H${b}`, stroke: i ? C.g4 : C.ink, 'stroke-width': i ? 2 : 5 });
      if (n) { say(g, a, mid - 4, r.name, Math.min(28, row * 0.34), { w: 800 }); say(g, a, mid + Math.min(28, row * 0.34), r.note, Math.min(20, Math.max(16, row * 0.24)), { c: C.g2 }); say(g, b, mid + 8, r.when, Math.min(24, Math.max(17, row * 0.3)), { a: 'r', w: 850 }); }
      else { say(g, a + 300, mid + big * 0.36, amount(r.v, r.unit), big, { a: 'r', w: 850 }); say(g, a + 330, mid - 4, r.name, Math.min(26, row * 0.34), { w: 800 }); say(g, a + 330, mid + Math.min(28, row * 0.34), r.note, Math.min(20, Math.max(16, row * 0.24)), { c: C.g2 }); } });
  });
});

scene('decide', (g, d, w, h) => {
  const row = h / d.rows.length;
  d.rows.forEach((r, i) => {
    const y = i * row; if (i) put(g, 'path', { d: `M0 ${y - 8}H${w}`, stroke: 'var(--g2)', 'stroke-width': 2 });
    say(g, 0, y + row * 0.5, r.no, Math.min(64, row * 0.5), { w: 900, c: C.paper }); tell(g, 80, y + row * 0.36, r.ask, row < 130 ? 21 : 27, 430, { w: 800, c: C.paper, lh: row < 130 ? 1.25 : 1.4 });
    say(g, 560, y + row * 0.2, r.name, 20, { w: 700, c: C.g3 });
    versus(g, { a: r.now, an: d.wasName, b: r.goal, bn: d.goalName, limit: r.limit, unit: r.unit, better: r.better }, 800, y + 14, 440, w, row * 0.84, { ink: C.paper, soft: C.g3, dim: C.g3, hot: 'var(--signal-lit)', track: C.g1 });
  });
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
settleAll(); if (document.fonts) document.fonts.ready.then(settleAll);   /* 웹폰트가 늦게 오면 글자 폭이 달라지므로 한 번 더 본다 */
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


