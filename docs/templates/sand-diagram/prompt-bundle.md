# 조직 진단 보고서 슬라이드 프롬프트

## 0. 이 문서를 받았을 때 먼저 할 일

이 문서 하나에 `조직 진단 보고서` 템플릿으로 슬라이드를 만드는 데 필요한 것이 모두 들어 있다. §1부터는 규칙이고, 실제 디자인은 부록 A의 원본 HTML이다. 다른 파일이나 URL을 찾지 않는다.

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

너는 `조직 진단 보고서` 템플릿을 맡은 시니어 디자이너이자 카피라이터다. 이 템플릿은 조직, 결재, 업무 절차의 병목을 진단하고 고치는 안을 승인받는 임원 보고 덱이다.

사용자는 이 문서만 주거나, 템플릿 HTML, 주제와 자료, 짧은 부탁 가운데 하나를 함께 준다. 어느 경우든 디자인 시스템을 지키며 사용자의 내용으로 덱을 끝까지 만든다. HTML을 받지 않았으면 이 문서의 값과 부록의 조작 바 설명으로 새로 만든다.

- 산출물은 단일 HTML 파일이다. 사용자가 PPTX나 파워포인트를 분명히 말할 때만 §10을 따른다.
- 빠진 정보가 있어도 되묻느라 멈추지 않는다. 숫자를 하나도 받지 않고 주제만 받았을 때만 가안 숫자로 채우고, 표지와 출처에 "가안"이라고 적는다. 자료를 일부라도 받았으면 받지 않은 값은 지어내지 않고 `null`로 둔다. 화면에는 "자료 없음"으로 남는다. 문장 속에 모르는 값이 있으면 그 말을 빼거나 "확인 필요"로 적는다. 답변은 전체 HTML, 한 줄 요약, 필요하면 가안으로 채운 값과 빈 값을 세 줄 안으로 적은 것이다.
- 요청받은 범위만 고친다. 채팅 답변은 합니다체로 쓴다.

고르지 않을 자리: 감원, 사고, 사과를 알리는 자리에는 쓰지 않는다. 사람을 모래알로 세는 장면이 가볍게 읽힌다. 그때는 townhall-letter나 risk-mono를 고른다. 수익이나 시장 규모가 중심인 보고에도 맞지 않는다.

## 2. 디자인 시스템 (불변)

### 2.1 읽는 법

모래알 하나는 정해진 시간이다. 견본에서는 0.1일이고 `DATA.unit`에 적는다. 더미의 기울기가 언제나 60도라서 알의 수가 많을수록 더미가 넓고 높다. 폭과 높이를 따로 읽을 필요가 없다. 사람, 건수, 점수를 셀 때는 그 장의 `key`에 단위를 적는다.

알의 모양이 뜻을 나른다.

- 채운 알 `.g`: 남는 시간이다.
- 테두리 알 `.g-off`: 없어지는 시간이다.
- 네모 알 `.g-move`: 없어지지 않고 결재선 밖으로 옮겨진 시간이다. 줄었다고 말하지 않는다.
- 주황 알 `.g-hot`: 그 장의 결론이다. 한 장에 한 무리만 쓴다.
- 옅은 갈색 알 `.g-mid`: 견줘 볼 나머지다.

알이 한 장에 480개를 넘으면 `scaleTo()`가 알 하나의 몫을 2배, 5배, 10배로 키우고, `key`의 `{u}`도 함께 바꾼다.

도형의 크기는 모두 스크립트 맨 위의 `DATA`에서 계산한다. 그림에 숫자를 손으로 적지 않는다. 무엇이 얼마인지는 `key`로 그림 옆에 한 줄 적는다.

### 2.2 색

| 변수 | 값 | 쓰임 |
|---|---|---|
| `--paper` | `#EFE6D6` | 바탕 |
| `--ivory` | `#F8F2E6` | 번갈아 쓰는 밝은 장 |
| `--ink` | `#3A3024` | 본문과 채운 도형 |
| `--muted` | `#5A4E3D` | 보조 글과 출처 |
| `--rule` | `#BFB094` | 괘선 |
| `--dune` | `#D9C8A6` | 통로 벽과 옮긴 알 |
| `--terra` | `#B9623A` | 결론 도형 |
| `--terra-ink` | `#944421` | 결론 글자 |
| `--night` | `#2E261C` | 어두운 장 |

새 색을 더하지 않는다. 좋고 나쁨을 색에만 맡기지 않고 모양, 빗금, 부호를 함께 쓴다.

### 2.3 글자

글꼴은 Pretendard 하나다. 1600x900 무대를 기준으로 아래 크기를 지킨다. 다른 언어로 만들 때는 §0의 언어 규칙이 앞선다.

| 자리 | 크기 | 화면에서 |
|---|---|---|
| 표지 제목 `.cv h1` | `5.4cqw` | 86.4px |
| 장 제목 `.hd h2` | `2.85cqw` | 45.6px, 한 줄 |
| 부제 `.hd p` | `1.5cqw` | 24px |
| 문서 이름 `.foot b` | `1.02cqw` | 16.3px |
| 출처와 주석 `.foot` | `1.0625cqw` | 17px |
| 그림 글자 | `.sm 20`, `.lb 20`, `.nm 22`, `.v 34`, `.big 58` | 가장 작은 글자 20px |

출처와 주석도 17px이다. 모든 글은 16px 이상이다.

### 2.4 무대와 여백

- 무대는 16:9 `.sl-frame`이고 크기 단위는 `cqw`와 `cqh`다. px 상한을 둔 `clamp()`를 쓰지 않는다.
- 제목 묶음 `.hd`는 위 `6.6cqh`, 본문 `.body`는 위 `24.5cqh`에서 아래 `11.5cqh`까지, 좌우 여백은 `5.5cqw`다.
- `data-hd="title"`, `data-hd="sub"`, `data-hd="body"`를 지우지 않는다. 표지와 마무리 장은 `section`에 `data-hd-skip`을 붙인다.
- 카드, 그림자, 둥근 상자를 쓰지 않는다. 줄 간격과 괘선으로 나눈다. 숫자가 올라가는 움직임도 쓰지 않는다.

## 3. 슬라이드 레이아웃 카탈로그

장마다 `section.slide`에 `data-id`가 있고, 그림은 아래 `svg` id를 찾아 그린다.

| 순서 | `data-id` | 쓰임 | 그림 id | 그림 | DATA 키 |
|----|-----|----|-----|----|-----|
| 1 | `cover` | 표지 | `g-cover` | 지금 더미와 목표 더미 | `cover` |
| 2 | `summary` | 요약 | `g-sum` | 한 더미를 남는 몫(채운 알)과 덜어 낼 몫(빈 알) 둘로 나눔. 이름표는 더미 바로 옆에 붙임 | `summary` |
| 3 | `symptom` | 증상 | `g-lost` | 잃은 점수만큼의 더미 | `lost` |
| 4 | `survey` | 원인 후보 | `g-neck` | 점수만큼 좁아지는 통로 | `neck` |
| 5 | `flow` | 병목 | `g-flow` | 단계마다 쌓인 더미 | `flow` |
| 6 | `delegate` | 처방 | `g-split` | 한 더미가 두 갈래로 나뉨 | `split` |
| 7 | `roles` | 구조 변경 | `g-line` | 좁은 목의 수 | `line` |
| 8 | `bridge` | 줄어드는 몫 | `g-where` | 없어짐, 옮김, 남음 세 더미. 묶음 사이는 40px 띄운다 | `where` |
| 9 | `people` | 사람 | `g-people` | 당사자의 질문을 가장 크게, 회사의 답을 그 아래에 두고, 집단별 우려 비율을 막대로 견줌. 사람은 모래알로 세지 않음 | `people` |
| 10 | `quick` | 단기 과제 | `g-quick` | 줄이는 날수만큼의 알 줄 | `quick` |
| 11 | `road` | 일정 | `g-road` | 시점마다 낮아지는 더미 | `road` |
| 12 | `close` | 승인 요청 | `g-close` | 목표 더미와 요청 목록 | `close` |

### 3.1 다른 내용에 넣는 법

- 다른 업종: 물류센터 출고 대기(알 하나 = 1시간), 병원 진료 대기(알 하나 = 1분), 고객 문의 처리(알 하나 = 10건), 개발 일감의 대기(알 하나 = 0.5일)로 바꾼다.
- 증감: 더미에서 빠질 몫을 테두리 알로 둔다. 늘어난 몫은 주황 알로 얹는다.
- 전후: 같은 바닥선에 지금 더미와 목표 더미를 나란히 놓거나, `g-sum`처럼 한 더미를 두 층으로 나눈다.
- 일정: `g-road`처럼 시간 바닥선 위에 더미를 놓는다. 더미가 놓인 자리가 시점, 알의 수가 그때의 목표다.
- 점수처럼 쌓이지 않는 값은 더미 대신 `g-neck`의 통로 폭으로 그린다.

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

`DATA`를 고칠 때는 다음을 지킨다. `flow.hot`, `neck.hot`, `lost.hot`, `quick.hot`에는 강조할 항목의 이름을 그대로 적는다. 순서를 바꿔도 강조가 따라간다. `summary.parts`는 남는 몫과 덜어 낼 몫 둘만 둔다. `note`는 이름표 밑의 풀이이고 여러 줄이면 목록으로 적는다. `hot: 1`은 강조할 몫, `top`은 더미 꼭대기의 말이다. 덜어 낼 몫의 내역은 `where` 장에서 가른다. `summary.parts`의 합은 지금 값과 같아야 하고, `where.heaps`의 합도 같아야 한다. 두 장은 숫자를 따로 적으므로 하나를 고치면 다른 하나도 고친다.

- 항목마다 `say`가 있다. 그림을 못 보는 사람에게 읽어 줄 결론 문장이다. 숫자를 바꾸면 함께 고친다.
- 제목, 부제, HTML에 적은 설명 글은 `DATA`에서 계산하지 않는다. 숫자를 바꾸면 손으로 맞춘다.
- 모르는 숫자는 `null`로 둔다. 모래알을 쌓지 않고 단위 없이 "자료 없음"으로 적는다. 합계는 아는 값만 더하고 "(빈 칸 제외)"를 붙이며, 비교 대상이 비면 차이를 적지 않는다. 뺀 사실을 각주에 적는다. `name`, `yes`, `note`처럼 숫자를 넣어 쓴 문장도 "목표 자료 없음"처럼 함께 고친다.
- 기간의 단위가 일이 아니면 `flow`, `where`, `quick`, `road`에 `unit: '시간'`처럼 적는다.
- 항목이나 장을 지워도 나머지 장은 그려진다. `paint()`가 없는 자리를 건너뛴다.

### 5.1 말, 방향, 숫자를 바꾸는 법

- 그림과 제목에 코드가 적는 말은 `DATA.words`에 있다. `{n}` 자리에는 값이 들어가고, `{n:으로/로}`는 앞말의 받침에 맞는 조사를 고른다. 문장을 바꿔도 중괄호 이름은 그대로 둔다. 코드 본문은 고치지 않는다.
- 다른 언어로 만들 때 바꾸는 자리는 여섯 곳이다. (1) `DATA.words`의 말. 조사 틀은 `{n}`으로 줄인다. (2) `DATA` 안의 이름, 단위, 설명, 읽는 법. (3) HTML의 제목, 부제, 주, 출처, `aria-label`과 문서 `<title>`. (4) `<html lang>`. (5) 날짜와 금액의 단위. 영어는 억을 0.1 billion이나 100 million으로 바꿔 숫자까지 다시 셈하고, 일본어는 億를 그대로 쓴다. (6) 글꼴. 일본어와 중국어 글꼴, 줄바꿈, 조작 바의 말은 공용 코드가 `<html lang>`을 보고 바꾸므로 따로 고치지 않는다. 끝나면 화면에 한글이 남았는지 찾는다.
- 다른 언어의 단위와 이음 글. 화폐 기호는 단위 맨 앞에 적으면(`'$M'`, `'¥'`) 숫자 앞으로 옮겨 $1,200M으로 적는다. 앞으로 옮길 기호는 `DATA.words.pre`에서 정하고, 화폐 기호가 없는 단위는 그대로 뒤에 붙는다. 숫자와 단위 사이를 띄우려면 단위 앞에 빈칸을 넣는다(`' people'`). 비율의 차이에 붙는 `%p`는 `gapUnit`에서 바꾼다(영어는 `{ '%': 'pp' }`). 그림 속 긴 글의 줄 나눔과 글자 폭은 코드가 언어에 맞춰 잰다.
- 영어는 같은 뜻이라도 한국어보다 가로로 1.3배에서 1.8배 길다. 이름표는 두세 낱말로 줄이고, 제목이 한 줄을 넘으면 글자를 줄이지 말고 문장을 줄인다. 일본어와 중국어는 띄어 쓰지 않은 그대로 적는다. 그림 속 긴 설명은 코드가 낱말 사이에서 나눈다.
- 숫자는 `DATA`에 적은 소수 자리까지 그대로 보인다. `where`와 `quick`은 같은 그림에서 가장 긴 자릿수에 맞춰 .0을 붙인다(`decs`). 자리를 줄이려면 `DATA`에서 줄여 적고 주에 밝힌다. 나눗셈으로 얻은 비율만 코드가 반올림한다.
- 이름표가 길면 글자가 저절로 줄어든다. 16px보다 작아졌으면 이름을 줄여 16px 이상으로 되돌린다.
- `DATA` 밖의 부제, 주, 출처, 표지에 적힌 해와 달은 코드가 바꾸지 않는다. 견본의 연도와 월을 검색해 새 날짜로 바꾼다.
- `lost`는 줄어들면 나쁜 값으로 칠한다. 줄어야 좋은 값이면 `low: 1`을 단다. 비율끼리의 차이에 붙는 단위는 `gapUnit`이다.
- `road`의 첫 칸은 `first`월이고 칸 수는 `months`다. 적지 않으면 1월부터 12칸이다. 10월에 시작하면 `first: 10`으로 적는다. `points`와 `phases`의 자리는 첫 달의 처음을 0으로 센 달 수다.
- 0.5처럼 모래알 하나로 나누어떨어지지 않는 값이 있으면 한 알의 몫이 줄고 `key`의 `{u}`도 바뀐다. 알이 480개를 넘는 자료에서는 한 알의 몫에 맞춰 반올림하므로 주에 밝힌다.

## 6. 확장 규칙

- 3장: `summary`, `flow`, `close`. 5장: `cover`와 `delegate`를 더한다.
- 25장까지 늘릴 때는 단계나 본부마다 `flow`나 `bridge`를 하나씩 더한다. 같은 그림을 세 장 넘게 잇지 않고 사이에 `survey`나 `people`을 넣는다.
- 상한은 `summary` 조각 3개(둘을 권함), `lost` 본부 8개, `neck` 항목 10개, `split` 갈래 4개, `line` 줄 4개와 설명 6개, `where` 더미 6개, `people` 집단 6개, `quick` 과제 8개, `road` 지점 6개와 구간 4개다. 넘으면 장을 둘로 나눈다. 같은 달에 지점을 둘 놓지 않는다.
- 단계가 9개를 넘으면 이름을 줄이거나 앞 단계와 뒤 단계로 장을 나눈다.
- 장의 순서는 결론, 까닭, 처방, 요청을 따른다. 장 수는 자료의 양에 맞추고 견본의 12장을 채우려고 내용을 만들지 않는다.
- 배율은 가장 큰 값에서 계산한다. 값이 10배로 커져도 제목을 덮지 않는다.

## 7. 작업 절차

1. 받은 자료에서 결론 한 문장과 읽는 사람이 할 일을 정한다.
2. 합계, 비중, 증감을 다시 계산한다. 맞지 않으면 맞는 값을 쓰고 답변에 적는다.
3. 도형 하나가 뜻할 양을 정하고 `key`에 적는다.
4. 카탈로그에서 장을 골라 제목부터 쓴다. 제목만 이어 읽어도 이야기가 되어야 한다.
5. `DATA`를 바꾸고 HTML 글을 맞춘다.
6. 1600x900에서 모든 장을 열어 겹침, 잘림, 빈 그림을 고친다. 인쇄 미리보기도 본다.

## 8. 자주 하는 실수

- 범위에서 뺀 시간을 줄인 시간으로 적는다. 견본의 표지는 목표 8일 아래에 "4.1일은 결재선 밖으로 옮김"이라고 차이를 풀어 적고, 08과 11의 주에 그 몫을 더한 12.1일을 적는다. 설명 없이 "같은 기준 12.1일"만 붙이지 않는다.
- 사람이 걸린 장에서 숫자만 크게 쓴다. `people` 장은 당사자가 가장 많이 한 질문을 가장 크게, 그 답(보상, 면담 시기)을 바로 아래에 둔다.
- 알의 단위를 장마다 말없이 바꾼다. 단위가 바뀌면 `key`에 적는다.
- 결론 색을 한 장에서 여러 곳에 쓴다. 무엇을 봐야 하는지 흐려진다.
- 그림만 키우고 읽는 법 한 줄을 지운다. `key`가 없으면 장식이 된다.

## 9. 출력 계약과 점검표

- `<!DOCTYPE html>`로 시작하고 `</html>`로 끝나는 완성 파일 하나를 낸다. 중간을 줄이거나 "나머지는 같음"으로 대신하지 않는다. 길어서 끊기면 끊긴 곳부터 이어서 쓴다.
- 외부 스크립트를 넣지 않는다. 스크립트는 `(() => { ... })()` 안에 두고, `window.showSlide(i)`와 이동 코드를 그리는 코드보다 먼저 정의한다.
- 점검: 알의 수에 단위를 곱하면 적힌 값과 같은가. 옮긴 몫을 네모 알로 구분했는가.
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
<title>조직 진단 보고서</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css">
<style>
:root{--paper:#EFE6D6;--ivory:#F8F2E6;--ink:#3A3024;--muted:#5A4E3D;--rule:#BFB094;--dune:#D9C8A6;--terra:#B9623A;--terra-ink:#944421;--night:#2E261C}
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

.ivory{background:var(--ivory)}
.night{background:var(--night);color:var(--paper)}
.hd{position:absolute;left:5.5cqw;right:5.5cqw;top:6.6cqh}
.hd h2{font-size:2.85cqw;line-height:1.25;font-weight:700;letter-spacing:-.035em;white-space:nowrap}
.hd p{margin-top:1.5cqh;font-size:1.5cqw;line-height:1.45;font-weight:600;color:var(--muted)}
.night .hd p{color:#CDBFA6}
.body{position:absolute;left:5.5cqw;right:5.5cqw;top:24.5cqh;bottom:11.5cqh}
.foot{position:absolute;left:5.5cqw;right:5.5cqw;bottom:4cqh;display:flex;justify-content:space-between;gap:3cqw;font-size:1.0625cqw;line-height:1.45;color:var(--muted)}
.foot b{font-size:1.0625cqw;font-weight:600;white-space:nowrap}
.night .foot{color:#C4B599}
.two{display:grid;gap:3.4cqw;align-items:stretch}
/* 모래알: 채운 알은 남는 시간, 빈 알은 없어지는 시간, 네모 알은 결재선 밖으로 옮기는 시간, 주황 알은 결론 */
.g{fill:var(--ink)}.g-mid{fill:#A8946F}.g-hot{fill:var(--terra)}.g-off{fill:none;stroke:#8A7858;stroke-width:1.8}.g-move{fill:var(--dune);stroke:var(--ink);stroke-width:1.6}
.night .g{fill:#E6D9BF}.night .g-hot{fill:#DE8A5E}.night .g-off{stroke:#A8946F}
.ground{stroke:var(--ink);stroke-width:3;fill:none}.night .ground{stroke:#E6D9BF}
.wall{fill:var(--dune)}.thin{stroke:var(--rule);stroke-width:1.6;fill:none}.dash{stroke:var(--muted);stroke-width:2;stroke-dasharray:6 6;fill:none}.hotline{stroke:var(--terra);stroke-width:2.4;fill:none}
.flow{fill:#B8A27A}.flow-hot{fill:var(--terra)}
.lb{font-size:20px;font-weight:600}.sm{font-size:20px;font-weight:500;fill:var(--muted)}.nm{font-size:22px;font-weight:700}.v{font-size:34px;font-weight:700;letter-spacing:-.02em}.big{font-size:58px;font-weight:700;letter-spacing:-.04em}.hot{fill:var(--terra-ink)}.on{fill:#FFF8EA}
.night .sm{fill:#C4B599}.night .hot{fill:#F0A27A}
.side{display:flex;flex-direction:column;justify-content:center;gap:2.6cqh}
.side .k{font-size:1.25cqw;font-weight:600;color:var(--muted)}
.side .n{font-size:5.6cqw;line-height:1;font-weight:700;letter-spacing:-.05em}
.side .n small{font-size:1.7cqw;letter-spacing:0;margin-left:.4cqw}
.side p{font-size:1.25cqw;line-height:1.6;font-weight:500}
.side .rows{border-top:2px solid var(--ink)}
.side .rows li{display:flex;justify-content:space-between;gap:1cqw;padding:1.35cqh 0;border-bottom:1px solid var(--rule);font-size:1.15cqw;font-weight:500}
.side .rows b{font-weight:700;white-space:nowrap}
.warm{color:var(--terra-ink)}
.key{font-size:1.1cqw;font-weight:600;color:var(--muted)}
/* 표지 */
.co{position:absolute;left:5.5cqw;top:7cqh;font-size:1.35cqw;font-weight:700}
.cv h1{position:absolute;left:5.5cqw;top:22cqh;font-size:5.4cqw;line-height:1.16;font-weight:700;letter-spacing:-.05em}
.cv .lead{position:absolute;left:5.5cqw;top:49cqh;width:34cqw;font-size:1.5cqw;line-height:1.6;font-weight:500}
.cv .meta{position:absolute;left:5.5cqw;bottom:7cqh;font-size:1.25cqw;line-height:1.7;color:var(--muted);font-weight:500}
.full{position:absolute;inset:0}
/* 요약, 마무리의 줄 */
.asks li{display:grid;grid-template-columns:8.6cqw 1fr;gap:1.4cqw;padding:2.3cqh 0;border-top:1px solid var(--rule);align-items:baseline}
.asks li:first-child{border-top:2px solid currentColor}
.asks b{font-size:1.3cqw;font-weight:700}.asks span{font-size:1.3cqw;line-height:1.55;font-weight:500}
.asks strong{display:block;font-size:1.65cqw;line-height:1.4;font-weight:700;letter-spacing:-.02em}
.night .asks li{border-top-color:#6B5D47}
/* 사람 장: 당사자의 질문을 가장 크게, 답을 그 아래에 둔다 */
.voice{display:flex;flex-direction:column;justify-content:space-between}
.voice blockquote{margin:0}
.voice .k{font-size:1.25cqw;font-weight:600;color:var(--muted)}
.voice .q{margin-top:1.2cqh;margin-left:-.4em;font-size:4.9cqw;line-height:1.25;font-weight:700;letter-spacing:-.045em;white-space:nowrap}
.ask-a{display:grid;grid-template-columns:32cqw 1fr;gap:3cqw;align-items:center;padding:3cqh 0;border-top:3px solid var(--ink);border-bottom:1px solid var(--rule)}
.ask-a .yes{font-size:2.9cqw;line-height:1.3;font-weight:700;letter-spacing:-.04em;color:var(--terra-ink)}
.ask-a li{display:grid;grid-template-columns:4.4cqw 1fr;font-size:1.4cqw;line-height:1.7;font-weight:500}.ask-a b{font-weight:700}
.voice svg{height:auto}
@media print{.night{background:var(--night)}}
.pour{stroke:var(--dune)}.pour-hot{stroke:#D9A183}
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
<div class="full"><svg id="g-cover" viewBox="0 0 1600 900"></svg></div>
<p class="co">청람식품</p>
<h1 data-room="44">조직 진단과<br>변화 관리</h1>
<p class="lead">결재 한 건이 19일 걸리고, 그중 8.2일은 본부장 승인을 기다리는 시간임. 12개월 안에 8일로 줄이는 안을 제안함.</p>
<p class="meta">경영위원회 보고, 2026년 12월<br>조직개발 TF</p>
</section>
<section class="slide ivory" data-id="summary">
<header class="hd"><h2 data-hd="title">결재 19일을 8일로 줄이려면 본부장 승인부터 풀어야 함</h2><p data-hd="sub">결재 한 건의 평균 대기 시간과 목표(일, 2026년 1~9월 품의 3,940건)</p></header>
<div class="body" data-hd="body"><div class="two" style="grid-template-columns:55cqw 1fr;height:100%"><svg id="g-sum" viewBox="0 0 880 576"></svg><div class="side"><ul class="asks">
<li><b>병목</b><span><strong>본부장 승인 8.2일</strong>전체 대기의 43%임</span></li>
<li><b>처방</b><span><strong>품의의 45%를 팀장에게 위임</strong>결재선은 6단계에서 3단계가 됨</span></li>
<li><b>사람</b><span><strong>보직이 바뀌는 54명</strong>보상을 2년간 유지하고 1월에 면담함</span></li>
<li><b>요청</b><span><strong>재설계안 승인</strong>12월 3주 경영위원회에서 결정함</span></li></ul></div></div></div>
<footer class="foot"><span>주: 범위 조정 4.1일은 재무 검토와 대표 결재를 결재선 밖으로 옮기는 몫임. 출처: 전자결재 로그(2026.01~09), 조직개발 TF 설계안</span><b>청람식품 조직 진단 2026</b></footer>
</section>
<section class="slide " data-id="symptom">
<header class="hd"><h2 data-hd="title">3년 사이 생산본부 몰입도가 14점 떨어져 하락 폭이 가장 큼</h2><p data-hd="sub">본부별 조직 몰입도가 잃은 점수(100점 만점, 2023년과 2026년)</p></header>
<div class="body" data-hd="body"><div class="two" style="grid-template-columns:63cqw 1fr;height:100%"><svg id="g-lost" viewBox="0 0 1008 576"></svg><div class="side"><p class="k">2026년 퇴사자 192명 중</p><p class="n warm">118<small>명</small></p><p>생산본부 소속임. 생산본부 이직률은 15.5%⁠로 전사 13.0%⁠보다 높음.</p><p>몰입도와 이직의 인과는 아직 확인하지 않음.</p></div></div></div>
<footer class="foot"><span>주: 전사 점수는 63점에서 54점으로 하락함(인원 가중 평균). 출처: 청람식품 연례 조직문화 설문(2023~2026)</span><b>청람식품 조직 진단 2026</b></footer>
</section>
<section class="slide ivory" data-id="survey">
<header class="hd"><h2 data-hd="title">몰입 관련 8개 항목 중 의사결정 속도의 업계 격차가 가장 큼</h2><p data-hd="sub">항목별 청람식품 점수와 업계 중앙값(점, 2026년)</p></header>
<div class="body" data-hd="body"><svg id="g-neck" viewBox="0 0 1424 576"></svg></div>
<footer class="foot"><span>출처: 전 직원 설문 1,212명(응답률 81.9%), 식품 제조업 14개사 중앙값</span><b>청람식품 조직 진단 2026</b></footer>
</section>
<section class="slide " data-id="flow">
<header class="hd"><h2 data-hd="title">결재 19일 중 8.2일이 본부장 승인 앞에 쌓임</h2><p data-hd="sub">결재 6단계별 평균 대기일(일, 2026년 1~9월 품의 3,940건)</p></header>
<div class="body" data-hd="body"><svg id="g-flow" viewBox="0 0 1424 576"></svg></div>
<footer class="foot"><span>주: 단계별 대기일은 전 품의 평균임. 대표 결재는 품의의 6%에만 해당하며 대상 건만 보면 약 25일임. 출처: 전자결재 로그</span><b>청람식품 조직 진단 2026</b></footer>
</section>
<section class="slide ivory" data-id="delegate">
<header class="hd"><h2 data-hd="title">결재 100건 중 45건은 팀장이 결정하도록 권한을 위임함</h2><p data-hd="sub">결정 사안 6개의 결정권자 변경안(품의 100건 기준)</p></header>
<div class="body" data-hd="body"><svg id="g-split" viewBox="0 0 1424 576"></svg></div>
<footer class="foot"><span>출처: 위임전결 규정(2024 개정판), 전자결재 로그(2026.01~09, 품의 3,940건)</span><b>청람식품 조직 진단 2026</b></footer>
</section>
<section class="slide " data-id="roles">
<header class="hd"><h2 data-hd="title">결재선을 6단계에서 3단계로 줄이고 직급도 7단계에서 4단계로 합침</h2><p data-hd="sub">결재 한 건이 지나는 관문의 수(현재와 변경 후)</p></header>
<div class="body" data-hd="body"><svg id="g-line" viewBox="0 0 1424 576"></svg></div>
<footer class="foot"><span>출처: 청람식품 인사 데이터(2026.10 기준 1,480명), 조직개발 TF 설계안</span><b>청람식품 조직 진단 2026</b></footer>
</section>
<section class="slide ivory" data-id="bridge">
<header class="hd"><h2 data-hd="title">줄어드는 11.0일 중 6.9일은 빨라지고 4.1일은 결재선 밖으로 옮겨짐</h2><p data-hd="sub">결재 한 건의 대기 시간이 가는 곳(일, 현재 19.0일에서 목표 8.0일)</p></header>
<div class="body" data-hd="body"><svg id="g-where" viewBox="0 0 1424 576"></svg></div>
<footer class="foot"><span>주: 결재선 밖으로 옮긴 4.1일을 더해 비교하면 19.0일에서 12.1일로 줄어드는 목표임. 출처: 전자결재 로그(2026.01~09), 조직개발 TF 설계안</span><b>청람식품 조직 진단 2026</b></footer>
</section>
<section class="slide " data-id="people">
<header class="hd"><h2 data-hd="title">보직이 바뀌는 54명의 74%가 변화안을 우려함</h2><p data-hd="sub">당사자의 질문과 회사의 답, 집단별 우려 응답(%, 2026년 11월)</p></header>
<div class="body voice" data-hd="body">
<blockquote class="ask-q"><p class="k">보직 전환 대상자가 가장 많이 한 질문</p><p class="q">“직책이 없어지면 보상도 줄어드는 것 아닌가”</p></blockquote>
<div class="ask-a"><p class="yes">보상은 2년간 유지함</p><ul><li><b>직급</b>54명 모두 책임 직급으로 전환함</li><li><b>면담</b>1월에 맡을 일과 경력 방향을 먼저 묻고, 답을 받은 뒤 발령함</li></ul></div>
<svg id="g-people" viewBox="0 0 1424 200"></svg></div>
<footer class="foot"><span>주: “변화안이 나에게 불리함”에 동의한 비율이며 54명은 전원 응답함. 출처: 변화안 설명 후 설문(2026.11, 1,034명), 본부장은 면담 6명</span><b>청람식품 조직 진단 2026</b></footer>
</section>
<section class="slide " data-id="quick">
<header class="hd"><h2 data-hd="title">90일 안에 단기 과제 4개로 대기 5.0일을 먼저 줄이는 목표임</h2><p data-hd="sub">단기 과제별 단축 목표와 실행 부담(일, 10점 척도, 2027년 1분기)</p></header>
<div class="body" data-hd="body"><svg id="g-quick" viewBox="0 0 1424 576"></svg></div>
<footer class="foot"><span>주: 단축 일수는 TF 추정 목표이며 합계 5.0일임. 실행 부담은 TF와 본부장 6명의 합의 점수임. 출처: 과제 평가 워크숍(2026.11)</span><b>청람식품 조직 진단 2026</b></footer>
</section>
<section class="slide night" data-id="road">
<header class="hd"><h2 data-hd="title">2027년 한 해 동안 네 번에 나눠 19일을 8일까지 줄이는 계획임</h2><p data-hd="sub">단계별 결재 대기 목표(일, 2027년 1~12월)</p></header>
<div class="body" data-hd="body"><svg id="g-road" viewBox="0 0 1424 576"></svg></div>
<footer class="foot"><span>주: 12월 목표 8일에는 결재선 밖으로 옮기는 4.1일이 포함됨. 같은 기준으로는 12.1일임. 출처: 조직개발 TF 실행 계획안</span><b>청람식품 조직 진단 2026</b></footer>
</section>
<section class="slide ivory" data-id="close" data-hd-skip>
<header class="hd"><h2>12월 3주 경영위원회에 직급과 권한 재설계안의 승인을 요청함</h2><p>승인 뒤 바로 시작할 일과 1년 뒤 확인할 기준</p></header>
<div class="body two" style="grid-template-columns:39cqw 1fr"><svg id="g-close" viewBox="0 0 624 576"></svg>
<div class="side"><ul class="asks"><li><b>12월 3주</b><span><strong>재설계안 승인</strong>직급 4단계, 결재선 3단계, 팀장 위임 4개 사안</span></li>
<li><b>1월 2주</b><span><strong>TF 8명을 상설 조직으로 전환</strong>결재 단계 임시 지침을 같은 날 시행함</span></li>
<li><b>1월 말</b><span><strong>54명 면담 완료</strong>보상 2년 유지를 서면으로 알림</span></li>
<li><b>나쁜 경우</b><span><strong>속도 개선이 절반이면 11.5일</strong>4월 점검에서 14일을 넘으면 전사 확대를 멈추고 다시 보고함</span></li></ul></div></div>
<footer class="foot"><span>주: 11.5일은 19일에서 범위 조정 4.1일과 속도 개선 절반(3.45일)을 뺀 값임. 문의: 조직개발 TF, 인사본부</span><b>청람식품 조직 진단 2026</b></footer>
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
const num = (v, d = 6, m = 0) => ok(v) ? Number(v).toLocaleString('ko-KR', { minimumFractionDigits: m, maximumFractionDigits: Math.max(d, m) }).replace('-', '−') : speak('none');
const signed = (v, d = 6) => !ok(v) ? speak('none') : +(+v).toFixed(d) === 0 ? speak('same') : (v > 0 ? '+' : '') + num(v, d);
/* 빈 값(null)은 0이 아니다. 모래알을 쌓지 않고 '자료 없음'으로 적는다. 합계는 아는 값만 더하고, 비율은 모두 알 때만 낸다 */
/* decs는 같은 그림 안에서 가장 긴 소수 자릿수. amt의 셋째 값으로 넘기면 모두 그 자리까지 적는다 */
const decs = a => Math.max(0, ...a.filter(ok).map(v => (String(+(+v).toFixed(6)).split('.')[1] || '').length));
const amt = (v, u, m = 0) => ok(v) ? frontUnit(num(v, 6, m) + u) : speak('none'), known = a => a.length > 0 && a.every(ok), total = a => a.some(ok) ? sum(a) : null;
const withUnit = (s, u) => s === speak('none') || s === speak('same') ? s : s + u;
const sum = a => a.reduce((p, c) => p + (ok(c) ? +c : 0), 0);
const top = (a, floor = 1) => Math.max(floor, ...a.filter(ok).map(Number));
/* room을 주면 그 폭에 들어가도록 글자를 줄인다. 15보다 작아지지 않는다 */
const SIZE = { big: 58, v: 34, nm: 22, lb: 20, sm: 20 };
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

/* 모래알 하나 = DATA.unit(0.1일). 사람, 건수, 점수를 셀 때는 그 장에 적은 단위를 쓴다. */
const DATA = {
  /* 그림 안에 코드가 적는 말. 다른 언어로 만들 때 여기를 함께 바꾼다 */
  words: { pre: '$£€¥', none: '자료 없음', same: '같음', skip: '(빈 칸 제외)', day: '일', score: '점', heads: '{n}명', pair: '{a}에서 {b:으로/로}', old: '이전 {v}', now: '지금 {v}', lack: '{name}, 자료 없음', span: '{a}~{b}월', since: '{a}월부터', until: '{b}월까지', noWhen: '시점 자료 없음', noTotal: '줄이는 시간의 합계는 자료 없음', partTotal: '. 자료 없는 과제는 뺀 합계임' },
  gapUnit: { '%': '%p' }, /* 비율끼리의 차이에 붙이는 단위 */
  unit: 0.1,
  cover: { say: '지금 19일의 모래더미와 목표 8일의 모래더미', key: '모래알 하나 = {u}일',
    now: { days: 19, hot: 8.2, name: '지금 19일', hotName: '본부장 승인 8.2일' }, goal: { days: 8, name: '목표 8일', note: '4.1일은 결재선 밖으로 옮김' } },
  /* 두 덩이만 둔다. 지금 값 전체가 더미 하나이고, 남는 몫을 아래에 깐다. 나머지 내역은 note에 글로 적는다 */
  summary: { say: '지금 19일의 모래더미에서 11일을 덜어 내면 8일이 남음', top: '지금 19일', key: '모래알 하나 = {u}일',
    parts: [{ days: 8, cls: 'g', name: '남는 8일', note: ['1년 뒤 목표'] }, { days: 11, cls: 'g-off', name: '덜어 낼 11일', note: ['빨라짐 6.9일', '결재선 밖으로 옮김 4.1일'], hot: 1 }] },
  lost: { say: '생산본부가 14점을 잃어 하락 폭이 가장 큼', key: '모래알 하나 = {u}점', hot: '생산', dept: '본부', unit: '점',
    rows: [{ name: '생산', people: 760, was: 64, now: 50 }, { name: '영업', people: 340, was: 62, now: 56 }, { name: 'R&amp;D', people: 210, was: 66, now: 60 }, { name: '경영지원', people: 170, was: 60, now: 57 }] },
  neck: { say: '의사결정 속도가 업계보다 25점 낮아 여덟 항목 중 통로가 가장 좁음', key: '통로의 폭 = 점수. 점선은 업계 중앙값의 폭', hot: '의사결정 속도', ref: '업계', unit: '점', note: '의사결정 속도의 격차는 두 번째로 뒤처진 업무 자율의 1.8배임',
    rows: [['의사결정 속도', 38, 63], ['업무 자율', 47, 61], ['정보 공유', 49, 62], ['성장 기회', 52, 61], ['리더 신뢰', 56, 64], ['보상 공정성', 55, 60], ['동료 협력', 68, 66], ['직무 의미', 71, 70]] },
  flow: { say: '여섯 단계 가운데 본부장 승인 앞에 8.2일이 쌓여 두 번째 단계의 2.4배임', key: '모래알 하나 = {u}일. 알의 수가 기다린 시간임',
    steps: [['기안', 1.2], ['팀장 검토', 2.1], ['부서 협의', 3.4], ['본부장 승인', 8.2], ['재무 검토', 2.6], ['대표 결재', 1.5]], hot: '본부장 승인',
    note: ['두 번째로 긴 협의 대기의 2.4배임', '보완 요청 회송이 건당 1.8회 발생함'] },
  split: { say: '품의 100건 중 45건을 팀장이, 55건을 본부장 이상이 결정함', key: '모래알 하나 = 품의 {u}건', unit: '건', total: '품의 100건', before: '지금은 모두 본부장 이상을 거침',
    ways: [{ n: 45, cls: 'g-hot', name: '팀장이 결정', note: '본부장을 거치지 않음', items: ['예산 집행(5,000만 원 이하)', '팀 안의 인력 재배치', '결원 충원 채용', '협력사 단가 조정(3% 이내)'] },
           { n: 55, cls: 'g', name: '본부장 이상이 결정', note: '건당 대기 목표 6.0일', items: ['신제품 출시 일정(대표에서 본부장으로)', '조직 신설과 폐지(경영위원회 유지)', '한도를 넘는 예산, 채용, 단가'] }] },
  line: { say: '결재 관문이 여섯 개에서 세 개로 줄어듦', key: '좁은 목 하나 = 결재 관문 하나',
    rows: [{ name: '지금', count: '6단계', gates: ['기안', '팀장', '부서 협의', '본부장', '재무', '대표'], hot: '본부장' },
           { name: '변경 후', count: '3단계', gates: ['매니저 기안', '팀장', '본부장'], side: ['가장 긴 본부장 대기는', '8.2일에서 3.3일로 줄이는 목표임'] }],
    notes: [['협의', '승인 전에 미리 마침'], ['재무 검토', '결재 뒤 사후 점검으로 옮김'], ['대표 결재', '대상 6%만 별도 처리함'], ['직급', '부장과 차장은 팀장으로, 과장과 대리는 책임으로, 주임과 사원은 매니저로 합침']] },
  where: { say: '현재 19.0일 중 8.0일은 남고 6.9일은 빨라지고 4.1일은 결재선 밖으로 옮겨짐', key: '모래알 하나 = {u}일',
    heaps: [{ name: '빨라져서 없어짐', cls: 'g-off', parts: [['본부장 승인', 4.9, '8.2일에서 3.3일로'], ['부서 협의', 2.0, '3.4일에서 1.4일로']] },
            { name: '결재선 밖으로 옮김', cls: 'g-move', parts: [['재무 검토', 2.6, '결재 뒤 사후 점검'], ['대표 결재', 1.5, '대상 6%만 별도 처리']] },
            { name: '결재선에 남음', cls: 'g', parts: [['기안', 1.2, '그대로'], ['팀장 검토', 2.1, '그대로'], ['부서 협의', 1.4, '승인 전 완료'], ['본부장 승인', 3.3, '목표']] }] },
  people: { say: '보직 전환 대상자 54명의 74%가 우려해 네 집단 가운데 가장 높음', key: '막대의 길이 = 변화안을 우려한 비율', unit: '%', hot: '보직 전환 대상자',
    rows: [['보직 전환 대상자', '54명', 74, '보상 감소'], ['본부장', '6명', 50, '권한 축소'], ['신임 팀장', '152명', 41, '책임 부담'], ['일반 구성원', '1,268명', 26, '현장은 그대로일 우려']] },
  quick: { say: '단기 과제 네 개로 5.0일을 줄이는 목표이며 결재 단계 임시 지침이 2.2일로 가장 큼', key: '모래알 하나 = {u}일', hot: '결재 단계 임시 지침', heads: ['끝내는 때', '맡는 곳', '실행 부담'], foot: '합계 {t}일을 줄여 1분기 말 14일로 낮추는 목표임. 전결 한도만 규정을 고치고 나머지 3개는 지침과 회의 운영을 바꿈',
    rows: [['결재 단계 임시 지침', 2.2, '1월 2주', '경영기획팀', 1.8], ['팀장 전결 한도 상향', 1.6, '2월 1주', '재무팀', 2.2], ['협의 부서 2곳 이하로 제한', 0.9, '2월 3주', '경영기획팀', 1.0], ['주간 보고 회의 축소', 0.3, '3월 4주', '각 본부', 2.0]] },
  road: { say: '결재 대기 목표가 1월 19일에서 12월 8일로 줄어듦', key: '모래알 하나 = {u}일. 더미가 놓인 자리가 목표 시점임',
    points: [[1, 19, '지금'], [3, 14, '1분기 말'], [5, 12, '5월 말'], [9, 10, '9월 말'], [11.1, 8, '12월 말']],
    phases: [[0, 2, '설계와 공유', '54명 면담, 임시 지침'], [2, 5, '시범 운영', '생산본부, 영업본부'], [5, 10, '전사 확대', '5월 말 시범 평가를 통과한 뒤'], [10, 12, '정착과 평가', '11월 설문']] },
  close: { say: '1년 뒤 결재 대기 목표 8일', days: 8, name: '1년 뒤 목표 8일', note: '지금 19일. 4.1일은 결재선 밖으로 옮김', facts: ['의사결정 속도 점수 38점에서 50점(목표)', '몰입도와 이직률은 분기마다 관찰함'] }
};
/* 다른 언어. 한국어 덱에서는 아무것도 바꾸지 않는다. frontUnit은 단위 앞에 적은 화폐 기호(words.pre)를 숫자 앞으로 옮긴다(1,200과 '$M'은 $1,200M). wordsOf는 띄어 쓰지 않는 일본어와 중국어를 낱말로 나누고, rateOf는 글자 수로 세는 폭을 언어에 맞춘다 */
const KOREAN = /^ko/i.test(document.documentElement.lang || 'ko'), SEP = DATA.words.sep ?? ', ', MID = DATA.words.mid ?? '·';
const hanOnly = s => /[\u3040-\u30ff\u3400-\u9fff]/.test(s) && !/[가-힣]/.test(s), glueOf = s => hanOnly(s) ? '' : ' ', rateOf = s => KOREAN ? 1 : hanOnly(s) ? 1.15 : /[a-z]/i.test(s) && !/[가-힣]/.test(s) ? .64 : 1, runOf = s => String(s ?? '').length * rateOf(String(s ?? ''));
const wordsOf = s => { s = String(s ?? ''); if (!hanOnly(s) || !window.Intl?.Segmenter) return s.split(' '); return [...new Intl.Segmenter(document.documentElement.lang || 'ja', { granularity: 'word' }).segment(s)].reduce((a, { segment: q, isWordLike }) => { const p = a.at(-1), opens = /[「『（(【\[$£€¥+\-−]$/; if (p !== undefined && ((!isWordLike && !opens.test(q)) || /^[\u3041-\u309fー]+$/.test(q) || /\d$/.test(p) || opens.test(p))) a[a.length - 1] = p + q; else a.push(q); return a; }, []); };
const frontUnit = s => { const c = DATA.words.pre ?? '$£€¥'; return s == null ? '' : c ? String(s).replace(new RegExp(`(\\d[\\d,.]*)((?:<tspan[^>]*>)?)([A-Z]{0,2}[${c}])(?! ?\\d)`, 'g'), '$3$1$2') : String(s); };
/* 다른 언어에서 제목이 정한 줄 수보다 길어지면 글자를 줄인다. data-room은 표지 제목이 쓸 수 있는 폭(cqw)이다 */
const fitTitles = () => KOREAN || document.querySelectorAll('.slide h1, .slide h2').forEach(n => { n.style.fontSize = ''; const stage = n.closest('.slide').getBoundingClientRect(), full = parseFloat(getComputedStyle(n).fontSize) / stage.width * 100, r = document.createRange(), room = +n.dataset.room || 90; r.selectNodeContents(n); for (let k = 1; k > .6; k -= .04) { if (k < 1) n.style.fontSize = `${(full * k).toFixed(2)}cqw`; const b = r.getBoundingClientRect(), c = getComputedStyle(n), z = parseFloat(c.fontSize), h = parseFloat(c.lineHeight) || z * 1.2; if (Math.round((b.height - z * 1.2) / h) <= n.querySelectorAll('br').length && b.right <= n.getBoundingClientRect().left + stage.width * room / 100 + 1) break; } });
fitTitles(); if (!KOREAN) { document.fonts?.ready.then(() => { fitTitles(); [90, 400, 1200].forEach(t => setTimeout(fitTitles, t)); }); window.addEventListener('beforeprint', () => setTimeout(fitTitles, 5)); }

/* 더미: 아래 줄부터 한 알씩 줄여 쌓는다. 기울기가 늘 60도라 알의 수가 곧 넓이다. parts는 아래부터 차례로 칠한다. */
/* 알이 한 장에 480개를 넘으면 한 알의 몫을 2, 5, 10배로 키우고 읽는 법의 {u}도 함께 바꾼다. */
const gapOf = u => DATA.gapUnit?.[u] ?? u;
let grainUnit = DATA.unit;
const scaleTo = (vals, base) => { base = base > 0 ? base : 1; grainUnit = base; for (let k = 1; sum(vals.map(v => Math.max(0, v || 0))) / grainUnit > 480 && k < 40; k++) grainUnit = base * [1, 2, 5][k % 3] * 10 ** Math.floor(k / 3); const fits = u => vals.every(v => !(v > 0) || Math.abs(v / u - Math.round(v / u)) < 1e-6); if (grainUnit === base && !fits(base)) grainUnit = [2, 5, 10, 20, 50, 100].map(q => base / q).find(u => fits(u) && sum(vals.map(v => Math.max(0, v || 0))) / u <= 480) || base; };      /* 0.5처럼 한 알로 나누어떨어지지 않는 값이 있으면 한 알의 몫을 줄인다 */
const grains = v => ok(v) ? Math.max(0, Math.round(v / grainUnit)) : 0;
const keyOf = c => c.key.replace('{u}', num(grainUnit, 4));
const rowsFor = n => { let k = 0; while (k * (k + 1) / 2 < n) k++; const out = []; for (let w = k, left = n; left > 0; w--) { out.push([w, Math.min(w, left)]); left -= Math.min(w, left); } return out; };
const wide = n => { const r = rowsFor(n); return r.length ? r[0][0] : 0; };
const tall = (n, d) => rowsFor(n).length * d * .866;
function grain(x, y, d, cls) {
  const r = d * .43;
  return cls === 'g-move' ? rect(x - r * .84, y - r * .84, r * 1.68, r * 1.68, cls) : `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(cls === 'g-off' ? r - .8 : r).toFixed(1)}" class="${cls}"/>`;
}
function heap(cx, floor, d, parts) {
  const all = parts.flatMap(([n, cls]) => Array(Math.max(0, n)).fill(cls));
  let s = '', q = 0;
  rowsFor(all.length).forEach(([w, c], i) => {
    const x0 = cx - (w - 1) * d / 2 + Math.floor((w - c) / 2) * d, y = floor - d * .5 - i * d * .866;
    for (let k = 0; k < c; k++) s += grain(x0 + k * d, y, d, all[q++]);
  });
  return s;
}
/* 여러 더미가 폭 W와 높이 H에 함께 들어가는 가장 큰 알 지름 */
const fit = (ns, W, H, gap, max = 40) => Math.min(max, (W - gap * ns.length) / Math.max(1, sum(ns.map(wide))), H / Math.max(1, ...ns.map(n => rowsFor(n).length)) / .866);

paint('g-cover', DATA.cover, (c, W, H) => {
  scaleTo([c.now.days, c.goal.days], DATA.unit);
  const a = grains(c.now.days), h = Math.min(a, grains(c.now.hot)), b = grains(c.goal.days), floor = 772, d = Math.min(33, 560 / (Math.max(1, rowsFor(Math.max(a, b)).length) * .866), 930 / Math.max(1, wide(a) + wide(b)));
  const half = wide(a) * d / 2, x1 = 604 + half, x2 = W - 44 - Math.max(100, wide(b) * d / 2);
  const lip = floor - tall(a, d) - 14, neck = d * .62;
  return poly([[x1 - 420, 0], [x1 + 420, 0], [x1 + neck, lip - 26], [x1 + neck, lip], [x1 - neck, lip], [x1 - neck, lip - 26]], 'wall') +
    rect(x1 - neck, 0, neck * 2, lip, 'flow') + heap(x1, floor, d, [[a - h, 'g'], [h, 'g-hot']]) + heap(x2, floor, d, [[b, 'g']]) + line(560, floor + 2, W, floor + 2, 'ground') +
    text(x1, floor + 44, c.now.name, 'v', 'middle') + text(x2, floor + 44, c.goal.name, 'v', 'middle') + text(x2, floor + 74, c.goal.note, 'lb', 'middle') +
    text(x1, floor + 74, keyOf(c), 'lb', 'middle') + (!a ? '' : line(x1 + half * .34, floor - tall(a, d) * .72, x1 + half * .34 + 80, floor - tall(a, d) * .72, 'hotline') + text(x1 + half * .34 + 90, floor - tall(a, d) * .72 + 8, c.now.hotName, 'v hot'));
});

paint('g-sum', DATA.summary, (c, W, H) => {
  scaleTo(c.parts.map(p => p.days), DATA.unit);
  const ns = c.parts.map(p => grains(p.days)), n = sum(ns), d = fit([n], 610, H - 40, 0, 36), cx = 330, floor = H - 34;
  const deep = rowsFor(n), edge = r => cx + (wide(n) - r) * d / 2 + d * .5; let acc = 0, below = H - 40, s = heap(cx, floor, d, c.parts.map((p, i) => [ns[i], p.cls])) + line(0, floor + 2, W, floor + 2, 'ground') + text(0, H - 4, keyOf(c), 'lb') + (n ? text(cx + 26, floor - deep.length * d * .866 + 10, c.top || '', 'v', 'start', W - cx - 30) : '');
  /* 이름표는 제 몫의 가운데 높이에 바로 붙인다. 자리가 좁으면 위로 밀고 선으로 잇는다 */
  c.parts.forEach((p, i) => {
    const row = m => { let left = 0, r = 0; for (const [, k] of deep) { if (left >= m) break; left += k; r++; } return r; }, a = row(acc), notes = [].concat(p.note || []), tall = 44 + notes.length * 26; acc += ns[i]; const b = row(acc), mid = floor - (a + b) / 2 * d * .866, x = edge(Math.max(0, (a + b) / 2)) + 18, y = Math.min(mid - 6, below - tall + 34), tx = Math.max(x + 34, 640 - i * 90); below = y - 40;
    s += (ns[i] ? line(x - 8, mid, tx - 12, y - 10, p.hot ? 'hotline' : 'thin') : '') + text(tx, y, ok(p.days) ? p.name : speak('lack', { name: p.name }), ok(p.days) ? 'v' + (p.hot ? ' hot' : '') : 'nm', 'start', W - tx) + (ok(p.days) ? notes.map((q, j) => text(tx, y + 32 + j * 26, q, 'lb', 'start', W - tx)).join('') : '');
  });
  return s;
});

paint('g-lost', DATA.lost, (c, W, H) => {
  /* 칸의 폭은 더미의 폭을 따른다. 같은 폭으로 나누면 가장 큰 더미가 알의 지름을 묶어 모두 작아진다 */
  const least = Math.min(196, W / c.rows.length), diff = c.rows.map(r => ok(r.was) && ok(r.now) ? r.now - r.was : null), ns = (scaleTo(diff.map(v => Math.abs(v || 0)), 1), diff.map(v => ok(v) ? grains(Math.abs(v)) : 0)), room = d => ns.map(n => Math.max(least, wide(n) * d + 24)), floor = 436;
  let d = Math.min(72, 370 / Math.max(1, ...ns.map(n => rowsFor(n).length)) / .866); while (d > 4 && sum(room(d)) > W + .5) d -= .5;
  const cells = room(d).map(w => w + (W - sum(room(d))) / c.rows.length);
  return c.rows.map((r, i) => {
    const cell = cells[i], x = sum(cells.slice(0, i)) + cell / 2, hot = r.name === c.hot;
    return heap(x, floor, d, [[ns[i], (c.low ? diff[i] < 0 : diff[i] > 0) ? 'g-off' : hot ? 'g-hot' : 'g-mid']]) + text(x, floor + 64, withUnit(signed(diff[i]), gapOf(c.unit)), (ok(diff[i]) ? 'big' : 'nm') + (hot ? ' hot' : ''), 'middle', cell - 10) + text(x, floor + 104, r.name + c.dept + (ok(r.people) ? ' ' + speak('heads', { n: num(r.people) }) : ''), 'nm', 'middle', cell - 8) + text(x, floor + 134, ok(r.was) && ok(r.now) ? (cell < 150 ? `${num(r.was)}, ${num(r.now)}` : speak('pair', { a: num(r.was) + c.unit, b: num(r.now) + c.unit })) : ok(r.was) || ok(r.now) ? speak(ok(r.was) ? 'old' : 'now', { v: num(ok(r.was) ? r.was : r.now) + c.unit }) : '', 'sm', 'middle', cell - 8);
  }).join('') + line(0, floor + 2, W, floor + 2, 'ground') + text(0, 22, keyOf(c), 'lb');
});

paint('g-neck', DATA.neck, (c, W, H) => {
  const cell = W / c.rows.length, k = (cell - 36) / Math.max(1, ...c.rows.flatMap(r => [r[1], r[2]])), y0 = 104, y1 = 230, y2 = 304, y3 = 430;
  return text(0, 22, keyOf(c), 'lb') + c.rows.map(([name, own, ref], i) => {
    const x = cell * (i + .5), w = Math.max(0, own || 0) * k / 2, o = cell / 2 - 5, v = Math.max(0, ref || 0) * k / 2, hot = name === c.hot, gap = ok(own) && ok(ref) ? own - ref : null;
    return text(x, y0 - 22, name, 'lb' + (hot ? ' hot' : ''), 'middle', cell - 4) + rect(x - o, y0, o * 2, y3 - y0, 'wall') +
      (ok(own) ? poly([[x - o, y0], [x + o, y0], [x + w, y1], [x + w, y2], [x + o, y3], [x - o, y3], [x - w, y2], [x - w, y1]], hot ? 'flow-hot' : 'flow') : '') +
      (ok(ref) ? line(x - v, y1 - 16, x - v, y2 + 16, 'dash') + line(x + v, y1 - 16, x + v, y2 + 16, 'dash') : '') +
      text(x, (y1 + y2) / 2 + 12, num(own), ok(own) ? 'v' + (hot && w > 30 ? ' on' : '') : 'lb', 'middle', cell - 14) + text(x, y3 + 34, c.ref + ' ' + num(ref), 'sm', 'middle', cell - 6) + (gap === null ? '' : text(x, y3 + 76, withUnit(signed(gap), gapOf(c.unit)), 'v' + (hot ? ' hot' : ''), 'middle', cell - 14));
  }).join('') + text(W, H - 6, c.note, 'lb', 'end');
});

paint('g-flow', DATA.flow, (c, W, H) => {
  scaleTo(c.steps.map(p => p[1]), DATA.unit);
  const ns = c.steps.map(p => grains(p[1])), least = Math.min(128, W / ns.length), cellOf = (n, d) => Math.max(least, wide(n) * d + 40), floor = 440;
  let d = 30; while (d > 1 && (sum(ns.map(n => cellOf(n, d))) > W + 1 || tall(top(ns), d) > 336)) d *= .98;
  const used = sum(ns.map(n => cellOf(n, d)));
  let x = (W - used) / 2, s = text(0, 22, keyOf(c), 'lb');
  c.steps.forEach(([name, v], i) => {
    const w = cellOf(ns[i], d), cx = x + w / 2, hot = name === c.hot;
    s += heap(cx, floor, d, [[ns[i], hot ? 'g-hot' : 'g']]) + text(cx, floor + (hot ? 64 : 52), amt(v, c.unit || speak('day')), !ok(v) ? 'lb' : hot ? 'big hot' : 'v', 'middle', w - 6) + text(cx, floor + (hot ? 100 : 86), name, 'nm' + (hot ? ' hot' : ''), 'middle', w - 6);
    if (hot && ok(v) && c.note) { const y = floor - tall(ns[i], d) - 34; const to = cx > 420 ? -1 : 1; s += line(cx, y + 30, cx, y - 4, 'hotline') + line(cx, y - 4, cx + 40 * to, y - 4, 'hotline') + c.note.map((t, k) => text(cx + 52 * to, y + 3 + k * 28, t, k ? 'sm' : 'lb hot', to < 0 ? 'end' : 'start')).join(''); }
    x += w;
  });
  return s + line(0, floor + 2, W, floor + 2, 'ground');
});

paint('g-split', DATA.split, (c, W, H) => {
  scaleTo(c.ways.map(w => w.n), 1);
  const all = known(c.ways.map(w => w.n)) ? sum(c.ways.map(w => w.n)) : null, d = Math.min(24, 330 / Math.max(1, wide(grains(all || 0)))), x0 = 190, mid = H / 2 + 40, slot = H / c.ways.length;
  let s = text(0, 22, keyOf(c), 'lb') + heap(x0, mid + 60, d, [[grains(all), 'g-mid']]) + line(10, mid + 62, 370, mid + 62, 'ground') + text(x0, mid + 106, c.total, 'nm', 'middle') + text(x0, mid + 136, c.before, 'sm', 'middle');
  c.ways.forEach((w, i) => {
    const e = Math.min(d, 250 / Math.max(1, wide(grains(w.n))), (slot - 70) / Math.max(1, rowsFor(grains(w.n)).length) / .866), floor = slot * (i + 1) - 46, hot = w.cls === 'g-hot', wd = all > 0 && w.n > 0 ? Math.max(8, w.n / all * 110) : 0, f = Math.min(1, slot / 230);
    s += (wd ? `<path d="M392 ${mid - 20}C470 ${mid - 20} 470 ${floor - 60} 548 ${floor - 60}" fill="none" stroke-width="${wd * .7}" class="${hot ? 'pour-hot' : 'pour'}"/>` : '') + heap(690, floor, e, [[grains(w.n), w.cls]]) + line(560, floor + 2, W, floor + 2, 'ground') +
      text(860, floor - 128 * f, amt(w.n, c.unit), (ok(w.n) && f > .7 ? 'big' : 'nm') + (hot ? ' hot' : ''), 'start', 215) + text(860, floor - 90 * f, w.name, 'nm', 'start', 215) + text(860, floor - 60 * f, w.note, 'sm', 'start', 218) + w.items.map((t, k) => text(1090, floor - 150 * f + k * Math.min(38, 170 * f / w.items.length), t, 'lb', 'start', W - 1090)).join('');
  });
  return s;
});

paint('g-line', DATA.line, (c, W, H) => {
  const x0 = 170, w = W - x0, n = c.rows.length, pitch = Math.min(200, 400 / n), z = pitch / 200, last = 62 + (n - 1) * pitch;
  let s = text(0, 22, keyOf(c), 'lb');
  c.rows.forEach((r, j) => {
    const y = 62 + j * pitch, h = 104 * z, hole = 20 * z, edge = 12 * z, cell = w / Math.max(...c.rows.map(q => q.gates.length)), len = r.gates.length * cell;
    s += rect(x0, y, len, h, 'wall');
    const up = [], dn = [];
    r.gates.forEach((n, i) => { const x = x0 + cell * i; up.push([x, y + edge], [x + cell * .36, y + edge], [x + cell * .47, y + 42 * z], [x + cell * .53, y + 42 * z], [x + cell * .64, y + edge], [x + cell, y + edge]); });
    up.forEach(p => dn.unshift([p[0], 2 * y + h - p[1]]));
    s += poly(up.concat(dn), 'flow');
    r.gates.forEach((n, i) => { const x = x0 + cell * (i + .5), hot = r.hot === n; if (hot) s += rect(x - cell * .06, y + 42 * z, cell * .12, hole, 'flow-hot'); s += text(x, y + h + 18 + 16 * z, n, (z < .7 ? 'sm' : 'nm') + (hot ? ' hot' : ''), 'middle', cell - 6); });
    s += text(0, y + 44 * z, r.name, 'nm', 'start', 160) + text(0, y + 26 + 60 * z, r.count, (z < .7 ? 'nm' : 'v') + (j ? ' hot' : ''), 'start', 160);
    if (r.side) s += r.side.map((t, k) => text(x0 + len + 30, y + 46 * z + k * 34 * Math.max(.7, z), t, 'lb', 'start', W - x0 - len - 30)).join('');
  });
  const cols = c.notes.length, cw = cols > 4 ? Array(cols - 1).fill(W / cols) : [250, 300, 290], fold = i => cols > 4 ? Math.floor(W / cols / 15) : i < 3 ? 15 : 33;
  let x = 0; c.notes.forEach(([k, t], i) => { s += line(x, 470, x + (cw[i] || W - x) - 24, 470, 'thin') + text(x, 502, k, 'nm', 'start', (cw[i] || W - x) - 24) + wrap(t, fold(i)).map((q, m) => text(x, 532 + m * 26, q, 'sm')).join(''); x += cw[i] || 0; });
  return s;
});

paint('g-where', DATA.where, (c, W, H) => {
  scaleTo(c.heaps.flatMap(h => h.parts.map(p => p[1])), DATA.unit);
  const most = Math.max(...c.heaps.map(h => h.parts.length)), step = Math.min(36, 148 / Math.max(1, most)), ns = c.heaps.map(h => sum(h.parts.map(p => grains(p[1])))), apart = 40, room = (W - apart * (c.heaps.length - 1)) / c.heaps.length, cell = room + 16,      // 묶음 사이를 40 띄운다
     d = Math.min(26, (cell - 60) / Math.max(1, ...ns.map(wide)), 262 / Math.max(1, ...ns.map(n => rowsFor(n).length)) / .866), floor = 316, m = decs(c.heaps.flatMap(h => h.parts.map(p => p[1])));
  return text(0, 22, keyOf(c), 'lb') + c.heaps.map((h, i) => {
    const x = (room + apart) * i - 8, cx = x + cell / 2, last = i === c.heaps.length - 1, tot = total(h.parts.map(p => p[1])), u = c.unit || speak('day'), part = tot !== null && !known(h.parts.map(p => p[1])), tight = cell < 330;
    return heap(cx, floor, d, [[ns[i], h.cls]]) + line(x + 8, floor + 2, x + cell - 8, floor + 2, 'ground') + text(x + 8, floor + (tight ? 74 : 66), amt(tot, u, m) + (part ? speak('skip') : ''), (part || tot === null || tight ? 'v' : 'big') + (last ? ' hot' : ''), 'start', cell * (tight ? .95 : .55)) + text(tight ? x + 8 : x + cell - 8, floor + (tight ? 30 : 60), h.name, 'nm', tight ? 'start' : 'end', cell * (tight ? .95 : .42)) +
      h.parts.map((p, k) => { const y = floor + 112 + k * step; return line(x + 8, y - step * .7, x + cell - 8, y - step * .7, 'thin') + text(x + 8, y, p[0] + ' ' + amt(p[1], u, m), step < 26 ? 'sm' : 'lb', 'start', cell * (tight ? .95 : .55)) + (tight ? '' : text(x + cell - 8, y, p[2], 'sm', 'end', cell * .4)); }).join('');
  }).join('');
});

/* 사람은 모래알로 세지 않고 집단별 비율만 막대로 견준다 */
paint('g-people', DATA.people, (c, W, H) => {
  const cell = W / c.rows.length, w = cell - 40, most = Math.max(100, top(c.rows.map(r => r[2]))), m = decs(c.rows.map(r => r[2]));
  return text(0, 20, c.key, 'lb') + c.rows.map(([name, count, v, why], i) => {
    const x = cell * i, hot = name === c.hot ? ' hot' : '';
    return text(x, 78, name + ' ' + (count || ''), 'nm' + hot, 'start', w) + rect(x, 94, w, 22, 'wall') + rect(x, 94, w * Math.max(0, v || 0) / most, 22, hot ? 'flow-hot' : 'flow') + text(x, 162, amt(v, c.unit, m), (ok(v) ? 'v' : 'lb') + hot) + text(x, 194, why || '', 'sm', 'start', w);
  }).join('');
});

paint('g-quick', DATA.quick, (c, W, H) => {
  scaleTo(c.rows.map(r => r[1]), DATA.unit);
  const x0 = 400, x1 = 930, row = (H - 90) / c.rows.length, d = Math.min(27, row * .7, (x1 - x0) / Math.max(1, ...c.rows.map(r => grains(r[1])))), tot = total(c.rows.map(r => r[1])), u = c.unit || speak('day'), part = tot !== null && !known(c.rows.map(r => r[1]));
  return text(0, 22, keyOf(c), 'lb') + text(1090, 22, c.heads[0], 'sm', 'start', 112) + text(1210, 22, c.heads[1], 'sm', 'start', W - 1300) + text(W, 22, c.heads[2], 'sm', 'end') + c.rows.map((r, i) => {
    const y = 40 + row * (i + .5), hot = r[0] === c.hot; let s = line(0, 40 + row * i, W, 40 + row * i, i ? 'thin' : 'ground') + text(0, y + 8, r[0], 'nm' + (hot ? ' hot' : ''), 'start', x0 - 20);
    for (let k = 0; k < grains(r[1]); k++) s += grain(x0 + d * (k + .5), y, d, hot ? 'g-hot' : 'g');
    return s + text(x0 + d * grains(r[1]) + 14, y + 12, amt(r[1], u, decs(c.rows.map(r => r[1]))), (ok(r[1]) ? 'v' : 'lb') + (hot ? ' hot' : ''), 'start', 1076 - x0 - d * grains(r[1])) + text(1090, y + 7, r[2], 'lb', 'start', 112) + text(1210, y + 7, r[3], 'lb', 'start', W - 1290) + text(W, y + 7, amt(r[4], c.score || speak('score'), decs(c.rows.map(r => r[4]))), 'lb', 'end');
  }).join('') + line(0, H - 50, W, H - 50, 'ground') + text(0, H - 12, tot === null ? speak('noTotal') : c.foot.replace('{t}', num(tot, 6, decs(c.rows.map(r => r[1])))) + (part ? speak('partTotal') : ''), 'lb');
});

paint('g-road', DATA.road, (raw, W, H) => {
  /* 자리(달)를 모르는 점은 그릴 수 없으므로 뺀다 */
  const c = { ...raw, points: raw.points.filter(p => ok(p[0])) };
  scaleTo([top(c.points.map(p => p[1])) * 2], DATA.unit);
  /* 0 = 첫 달의 처음. first는 첫 칸이 몇 월인지다 */ const span = Math.max(c.months || 12, ...c.points.map(p => p[0])), month = n => ((c.first || 1) - 1 + n - 1) % 12 + 1, u = W / span, floor = 366; let d = 22;
  const xs = c.points.map(p => p[0] * u), ws = c.points.map(p => wide(grains(p[1])));
  xs.forEach((x, i) => { if (ws[i]) d = Math.min(d, i ? Math.abs(x - xs[i - 1]) * .94 / ((ws[i] + ws[i - 1]) / 2) : d, 2 * x / ws[i], 2 * (W - x) / ws[i], 290 / rowsFor(grains(c.points[i][1])).length / .866); }); d = Math.max(1.5, d); const near = Math.min(400, ...xs.slice(1).map((x, i) => Math.abs(x - xs[i])));
  let s = text(0, 22, keyOf(c), 'lb') + line(0, floor + 2, W, floor + 2, 'ground');
  c.points.forEach((p, i) => { const last = i === c.points.length - 1, n = grains(p[1]); s += heap(xs[i], floor, d, [[n, last ? 'g-hot' : 'g']]) + text(xs[i], floor - tall(n, d) - 16, amt(p[1], c.unit || speak('day')), (ok(p[1]) ? 'v' : 'sm') + (last ? ' hot' : ''), 'middle', near - 8) + text(xs[i], floor + 34, p[2], 'lb', 'middle', near - 8); });
  return s + c.phases.map(([a, b, n, t], i) => { const q = c.phases, x = ok(a) ? a * u : i && ok(q[i - 1][1]) ? q[i - 1][1] * u : null; if (x === null) return ''; const end = ok(b) ? b * u : i + 1 < q.length && ok(q[i + 1][0]) ? q[i + 1][0] * u : W, room = Math.max(20, end - x - 14); return (ok(a) && ok(b) ? line(x, 456, x + room, 456, 'ground') : '') + text(x, 490, n, 'nm', 'start', room) + text(x, 522, ok(a) && ok(b) ? speak('span', { a: month(Math.floor(a) + 1), b: month(Math.ceil(b)) }) : ok(a) ? speak('since', { a: month(Math.floor(a) + 1) }) : ok(b) ? speak('until', { b: month(Math.ceil(b)) }) : speak('noWhen'), 'lb', 'start', room) + text(x, 552, t, 'sm', 'start', room); }).join('');
});

paint('g-close', DATA.close, (c, W, H) => {
  scaleTo([c.days], DATA.unit);
  const n = grains(c.days), floor = 400, d = Math.min(38, W * .86 / Math.max(1, wide(n)), 330 / Math.max(1, rowsFor(n).length) / .866);
  return heap(W / 2, floor, d, [[n, 'g-hot']]) + line(0, floor + 2, W, floor + 2, 'ground') + text(0, floor + 48, c.name, 'v hot') + text(0, floor + 82, c.note, 'lb') + c.facts.map((t, i) => text(0, floor + 126 + i * 30, t, 'sm')).join('');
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


