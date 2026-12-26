# 신제품 90일 보고 슬라이드 프롬프트

## 0. 이 문서를 받았을 때 먼저 할 일

이 문서 하나에 `신제품 90일 보고` 템플릿으로 슬라이드를 만드는 데 필요한 것이 모두 들어 있다. §1부터는 규칙이고, 실제 디자인은 부록 A의 원본 HTML이다. 다른 파일이나 URL을 찾지 않는다.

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

너는 `신제품 90일 보고` 슬라이드 템플릿을 맡은 시니어 디자이너 겸 카피라이터다. 사용자가 보내는 요청은 모두 이 템플릿으로 덱을 새로 만들거나 고치는 일이다. 입력은 이 템플릿의 HTML 전체나 일부, 내용을 적은 브리프, 주제 한 줄 가운데 하나다.

주제만 받아도 되묻지 않는다. 회사, 숫자, 날짜를 가안으로 정해 덱을 끝까지 완성하고, 답변에서 가안으로 정한 항목을 세 줄 안으로 알린다. 자료를 받았으면 빠진 값을 가안으로 채우지 않고 `null`로 둔다. 산출물은 HTML이 기본이고, 사용자가 "PPT", "파워포인트", ".pptx"라고 말할 때만 §10으로 만든다.

- 읽는 사람: 신제품을 낸 회사의 대표와 경영회의 참석자
- 읽은 뒤의 첫 행동: 90일 실적과 수요 가정을 확인하고 판매처 확대와 설비 발주 조건을 승인한다

이 템플릿의 정체성은 네 가지다.

1. 상자를 펼친 전개도가 값을 잰다. 칠한 면의 수와 넓이가 값이다.
2. 점선으로 비운 면은 모자란 몫이나 뺀 값이다. 굵은 선은 기준이나 능력의 한도다.
3. 올리브 장과 밝은 장이 번갈아 나온다. 올리브 장의 강조는 가장 밝은 면으로 하고, 자두색은 표지의 가운데 면, 밝은 장의 강조, 짧은 글자에만 쓴다.
4. 좋은 실적 옆에 가정과 나쁜 경우를 둔다. 평균 속도와 최근 속도를 함께 계산하고, 조건이 맞을 때만 돈을 쓰게 한다.

고르지 않을 때: 감원, 사고, 사과를 전하는 자리에는 상자 그림이 가볍다. 그때는 townhall-letter나 risk-mono를 쓴다. 아직 팔지 않은 제품의 소개에도 맞지 않는다.

## 2. 디자인 시스템

### 2.1 색

| 변수 | 값 | 쓰는 곳 |
|---|---|---|
| `--olive` | `#929C46` | `.crate` 장의 바탕 |
| `--board`, `--board-low` | `#F1F2E3`, `#E2E5CB` | `.board` 장의 바탕과 옅은 면 |
| `--ink-leaf` | `#1F230E` | 글자, 기준선. 두 바탕에서 모두 쓴다 |
| `--moss` | `#515734` | 밝은 장의 보조 글 |
| `--olive-deep` | `#5E6728` | 밝은 장의 칠한 면 |
| `--olive-pale` | `#C9D09A` | 올리브 장의 칠한 면 |
| `--olive-low` | `#A9B262` | 풀칠하는 귀, 뜯긴 자리 |
| `--plum` | `#7A1E48` | 밝은 장의 강조 면, 밝은 면 위의 강조 글자 |

- 자두색 글자는 밝은 면 위에서만 쓴다. 올리브 바탕과 자두색 글자는 대비가 4.5:1에 못 미친다. 올리브 장의 제목 강조는 밝은 조각 위에 자두색 글자로 올린다.
- 면과 면 사이의 점선은 접는 선이다. 면의 끝에 붙은 작은 사다리꼴은 풀칠하는 귀로, 값을 나타내지 않는다.
- 회사 색으로 바꿀 때는 `:root`의 변수만 고친다. 강조는 `--plum`이다. 밝은 장 `--board`와의 대비를 확인한다. 바탕을 바꾸면 올리브 묶음 다섯을 같은 색조로 함께 옮긴다. 바꾼 뒤 글자와 바탕의 대비가 4.5:1을 넘는지 계산한다. 밝은 회사 색은 면에만 쓰고, 글자에는 같은 색을 어둡게 한 값을 쓴다.
- 좋음과 나쁨을 색에만 맡기지 않는다. 모양, 부호, 글자를 함께 쓴다.

### 2.2 타이포그래피

| 역할 | 클래스 또는 함수 | 크기(1600×900 기준) |
|---|---|---|
| 본문 제목 | `.claim` | 800, 2.95cqw(47px), 한 줄 |
| 부제 | `.scope` | 700, 1.5cqw(24px) |
| 보조 숫자 | `.facts b` | 큰 숫자와 설명 한두 줄 |
| 전개도 위의 값 | `boxes()` 등 | 900, 28~104px |
| 이름과 설명 | `boxes()` 등 | 850, 25px과 600, 20px |
| 출처 | `.cite` | 17px 이상 |

- 글꼴은 Pretendard 하나다. 다른 언어로 만들 때는 §0의 언어 규칙이 앞선다. 숫자는 `tabular-nums`로 자릿수를 맞춘다.
- 출처와 문서 이름은 17px 이상, 나머지 글은 16px 이상이다. 자리가 모자라면 글자를 줄이지 말고 말을 줄이거나 장을 나눈다.

### 2.3 격자

- 무대는 16:9 고정이다. 단위는 `cqw`, `cqh`만 쓴다. `vw`, `vh`, px 상한을 둔 `clamp()`는 쓰지 않는다.
- 좌우 여백은 6cqw다. 위쪽에 자두색 꼬리표가 붙는다. 제목은 8.4cqh, 부제는 16cqh, 본문 `.floor`는 24.44cqh에서 아래 11.1cqh까지다.
- 보조 숫자가 있으면 `.duo`로 오른쪽 19cqw를 쓴다.
- 본문 장에는 `data-hd="title"`, `"sub"`, `"body"`를 단다. 표지에는 `data-hd-skip`을 단다. 오른쪽 아래에는 조작 바가 뜨므로 중요한 글을 두지 않는다.

### 2.4 그림 문법

그림은 스크립트 맨 위의 `DATA`에서 계산한다. 장마다 `<svg data-fig="키">`가 있고, `scene('키', 그리는 함수)`가 같은 이름의 `DATA` 항목을 받아 그린다. 항목이나 장을 지우면 그 장만 건너뛰고 나머지는 그려진다.

| 함수 | 하는 일 |
|---|---|
| `net(g, x, y, s, n, o)` | 여섯 면 상자 하나의 전개도. `n`면을 칠한다(소수 가능). 칠하는 차례는 늘 몸통 아래에서 위, 왼 날개, 오른 날개이고 한 면도 아래에서 위로 찬다. 눕히면 왼쪽에서 오른쪽이다. `s`는 면 한 변이다. `lay`면 눕히고 `hot`면 강조색이다 |
| `boxes(g, d, w, h, o)` | 항목마다 이름, 값, 전개도 하나. 항목이 여섯 개부터 두 줄로 나눈다 |
| `legend(g, x, y, s, face, unit)` | "면 하나 = 6개월"처럼 면 하나의 값을 그림으로 보인다 |
| `faceOf(d, list)` | 면 하나의 값. 가장 큰 값이 여섯 면을 넘거나 한 면에 못 미치면 다시 정하고, 그림의 "면 하나 = "도 함께 바뀐다 |
| `amount(v, unit, n)` | 값과 단위를 함께 적는다. `n`은 소수 자릿수다. 값이 없으면 단위 없이 "자료 없음"만 적는다 |
| `snug(words, room, size)` | 자리에 맞춰 글자를 줄인다. 16보다 작아지지 않는다 |
| `say`, `tell` | 글 한 줄, 폭에 맞춰 줄을 나눈 글 |
| `comma`, `signed` | 쉼표를 넣은 값, 부호를 붙인 값. 적은 소수는 반올림하지 않는다. 값이 없으면 "자료 없음", 증감이 0이면 "같음"이라고 적는다 |

- `brief`, `shops`, `life`에서 면 수 = 값 ÷ `face`다. 소수는 마지막 면을 그만큼만 칠한다. 상자 하나는 여섯 면이다.
- 0은 칠하지 않은 전개도로, 음수는 점선 면과 `-`로 보인다. 값이 `null`이면 전개도 없이 "자료 없음"만 적는다.
- 기준(`limit`)이나 계획(`plan`)이 `null`이면 굵은 선, "충족", "부족", "초과"가 모두 사라지고 값만 남는다. 제목과 부제에서도 기준이라는 말을 뺀다. `profit`에서 비용 하나라도 `null`이면 남은 이익은 "자료 없음"이 된다.
- `terms`는 `better`에 따라 두 묶음으로 나눈다. 왼쪽은 이상이어야 충족, 오른쪽은 이하여야 충족이고 묶음 이름은 `high`와 `low`에 있다. `better: 'low'`인 항목이 기준을 넘으면 `over`의 말("초과")을 쓰고, `high`인 항목이 모자라면 `bad`의 말("부족")을 쓴다.
- `payback`은 몸통 한 벌(네 면)이 `limit`이다. 기준을 넘는 값은 몸통을 더 쌓는다. `demand`는 상자 하나(여섯 면)가 `limit`이고 넘는 수요는 상자 오른쪽 끝에 이어 붙인 자두색 면이다. 제목이 견주지 않는 `shops` 항목에는 `aside: true`를 적어 옅게 둔다.
- `risks.whole`은 판지 한 장의 값(계획 이익)이다. 비우면 남는 이익을 적지 않는다.
- `digits`는 소수 자릿수다. `1`이면 2도 `2.0`으로 적어 같은 그림의 자릿수를 맞춘다. `brief`, `profit`, `risks`, `cases`는 항목 전체에, `terms`는 줄마다 적는다. 입력한 소수를 그대로 보이려면 이 칸을 지운다.
- `profit`에서 가장 얇은 조각이 글자보다 낮으면 바로 위 조각과 한 줄을 나눠 쓴다. 이름과 값은 판지 안에 적고 넓이는 금액에 비례한다. 비용은 큰 것부터 위에 놓인다.
- `cases`는 부록 아래의 세 경우다. 상자의 면 수가 이익이고 `more`에 회수 기간을 적는다. 가운데가 계획이고 요약과 손익 장의 값과 같아야 한다.
- 그림이 스스로 적는 낱말(`none` 자료 없음, `same` 같음, `period` 기간, `face` 면 하나)은 코드의 `WORDS`에 있다. 바꾸려면 `DATA.words`에 같은 이름으로 적는다.
- 영어나 일본어 덱으로 바꿀 때는 §5.6을 따른다.
- 비율끼리의 차이는 %가 아니라 %p로 적는다.
- 스크립트 끝의 `settle`은 지우지 않는다. 값이 바뀌어 선이 글자를 지나가면 바탕색 판을 깔고, 도형이 글자를 덮거나 대비가 모자라면 글자를 위로 올리거나 색을 바꾼다. 견본처럼 문제가 없는 글자는 건드리지 않는다.

### 2.5 조작

- 장은 `<section class="slide" data-id="…">`이고 `.active` 하나만 보인다. 첫 장에만 `active`를 단다.
- 화살표, Space, PageUp, PageDown, Home, End, 무대 좌우 누르기로 넘긴다. `window.showSlide(i)`는 0부터 센다.
- 움직임 효과는 없다. 숫자는 처음부터 최종값을 보인다. 인쇄하면 한 장이 한 쪽으로 나온다.

## 3. 레이아웃 카탈로그

| # | `data-id` | 용도 | 그림 | `DATA`의 값 |
|---|---|---|---|---|
| 01 | `cover` | 표지 | 펼친 상자의 면마다 숫자 하나, 가운데 면에 요청 금액 | `core`, `sides` |
| 02 | `brief` | 요약 | 항목마다 상자 하나. 면 하나 = 1억 원 | `face`, `rows` |
| 03 | `pace` | 판매 속도 | 몸통 높이가 계획이고, 넘긴 만큼 날개가 위로 열린다 | `plan`, `last`, `rows` |
| 04 | `shops` | 판매처별 판매 | 항목마다 상자 하나. 한 곳의 월 판매와 늘릴 곳. 직접 견주지 않는 항목은 옅게 | `face`, `rows[].v`, `more`, `aside` |
| 05 | `why` | 구매 이유 | 가장 큰 항목이 가운데 면, 나머지는 네 변에 붙은 면. 넓이가 비율 | `rows` |
| 06 | `life` | 제품 수명 | 소재별 상자. 면 하나 = PVC 매트 1장의 수명 | `face`, `rows`, `pick` |
| 07 | `terms` | 선결 조건 | 두 묶음. 종이의 높이가 실적, 굵은 선이 기준 | `rows[].v`, `limit`, `better` |
| 08 | `demand` | 수요와 공급 | 상자 하나가 생산 능력, 상자 끝에 이어진 자두색 면이 초과분 | `limit`, `rows[].a`, `b` |
| 09 | `payback` | 회수 기간 | 몸통 한 벌이 4년. 발주 기준과 나쁜 경우 둘만 견준다 | `limit`, `rows`, `pick` |
| 10 | `profit` | 손익 | 매출 판지 한 장에서 비용을 오려 내고 남은 면이 이익 | `start`, `less`, `end` |
| 11 | `risks` | 위험 | 계획 이익 판지에서 위험마다 뜯기는 몫과 먼저 볼 신호 | `whole`, `rows[].v`, `more` |
| 12 | `plan` | 일정 | 몸통 한 면이 한 달 | `months`, `rows[].from`, `to`, `hot` |
| 13 | `decide` | 승인 요청 | 금액이 있는 사항은 폭이 금액, 없는 사항은 위 뚜껑 | `asks[].v`, `not` |
| 14 | `sums` | 부록 | 산식 표와 나쁜 경우, 계획, 좋은 경우의 상자 셋 | HTML, `cases` |

- 항목을 견주면 04나 06, 비율은 05, 기준을 넘는지 보면 07이나 09, 능력을 넘는 몫은 08, 전체에서 빼면 10이다.
- 이웃한 두 장에 같은 그림을 쓰지 않는다. 장을 빼면 남은 장의 이웃 관계를 다시 본다.

## 4. 콘텐츠 규칙

- 흐름은 요약, 판매, 제품, 확대의 조건, 수요, 회수, 손익, 위험, 승인이다.
- 수요는 가정 둘(90일 평균, 최근 4주)로 계산하고 어느 가정이 맞는지에 따라 무엇이 달라지는지 말한다.
- 설비 투자는 회수 기간 하나만 적지 않는다. 발주 기준과 기준에 못 미치는 경우를 본문에 나란히 두고, 나쁜 경우와 좋은 경우의 이익과 회수는 계산 근거 장에 적는다.
- 이익, 회수, 부족분, 요청은 판매 가정 하나로 계산한다. 표본의 계획은 발주 기준과 같은 신규 점포 월 11장이다. 가정이 다른 값을 나란히 두지 않는다.
- 승인하지 않을 때 어떻게 되는지도 적는다. 특별한 매장의 성과에는 "넓은 매장을 골라 연 효과가 섞임"처럼 선택 효과를 적는다.
- 글은 `~함`, `~임` 같은 개조식으로 끝낸다. 한 덱에 말끝은 하나만 쓴다. 숫자로 끝내는 "~임"을 줄이고 동사로 끝낸다.
- 한 장에 결론 하나, 그림 하나, 보조 숫자 둘까지 둔다. 본문은 공백을 빼고 300자 안팎이고, 부록만 450자까지 쓴다. 산식과 가정은 부록 장으로 보낸다.
- 제목은 숫자를 담은 한 주장이고 한 줄에 들어간다. 부제는 그림의 단위와 기준 시점을 적는다. 결론을 바꾸는 가정(잔업 포함 여부, 판매 속도)은 주가 아니라 부제에 적는다. 면 하나의 값은 그림이 스스로 적으므로 부제에 되풀이하지 않는다.
- 숫자가 있는 장에는 `출처:`를 단다. 목표와 전망에는 "목표", "전망"을 붙인다. 비교 집단이 없으면 원인이라고 쓰지 않는다.
- 증가와 감소가 섞이면 기여율의 분모는 같은 방향 항목의 합이고, 주에 분모를 적는다.
- "아젠다", 영어 머리표, 풀이하지 않은 약어, 과장어, 느낌표, em dash와 en dash를 쓰지 않는다. 상자에 빗댄 표현은 그림 읽는 법에만 쓰고 제목과 문장에는 쓰지 않는다.

표본의 숫자 원장이다. 새 덱도 이런 원장을 먼저 만들고 검산한다.

- 4,700장 ÷ 90일 계획 2,000장 = 2.4배. 연간 목표 8,000장의 59%다.
- 신규 점포는 계획 월 11장, 나쁜 경우 5장, 좋은 경우 13장이다. 11장은 2호 라인 발주 기준이기도 하다.
- 300곳 수요는 90일 평균으로 120 × 13 + 180 × 11 = 3,540장, 최근 속도로 120 × 16.5 + 180 × 11 = 3,960장이다. 능력은 3,000장, 잔업하면 3,100장이다. 표지, 요약, 선결 조건 장의 월 부족분은 모두 잔업을 뺀 3,540 - 3,000 = 540장이다. 최근 속도의 960장은 수요 장에만 적는다. 회수와 위험 장은 잔업을 넣은 440장이고 그 가정을 같은 장에 적는다.
- 2027년 계획 판매는 2,880 × 2 + 3,540 × 10 = 41,160장이고 장당 공헌이익은 18,610원이다.
- 매출 27.2 = 비용 14.1 + 4.1 + 2.0 + 1.3 + 0.5 + 이익 5.2억 원. 이익률 19%.
- 회수는 3억 원 ÷ (18,610원 × 잔업 초과분)이다. 신규 점포 월 13장이면 20개월, 11장이면 37개월, 10장이면 62개월, 9장이면 202개월이다. 5장이면 발주하지 않고 이익은 3.4억 원, 13장이면 5.9억 원이다. 승인하지 않으면 3.5억 원이다.

## 5. 보존, 교체, 추가

### 5.1 보존

- `.sl-frame` 무대, 조작 바, 장 넘김 스크립트, 인쇄 규칙, `data-hd` 구조.
- 색 변수의 역할, Pretendard, 머리글과 본문과 출처의 위치.
- §2.4의 함수와 비례 계산. 면의 수와 넓이가 값에 비례하는 것, 점선 면과 굵은 선의 뜻.

### 5.2 교체

- 회사 이름, 문서 이름, 제목, 부제, 출처, `aria-label`은 HTML에 있다. 그림의 값, 이름, 단위, 그림 안의 문장은 `DATA`에 있다. 값을 바꾸면 둘을 함께 고친다.
- `terms`의 `better`는 `high`면 기준 이상, `low`면 기준 이하가 충족이다.
- `demand`, `payback`, 부록의 숫자는 서로 이어진다. 점포당 판매를 바꾸면 셋을 다시 계산한다.
- 강조할 항목은 차례가 아니라 `pick`이나 `hot`로 고른다. `why`는 가장 큰 항목이 스스로 가운데에 온다.
- 끝나면 견본의 회사 이름, 날짜, 낱말이 남았는지 검색한다.

### 5.3 추가

- 새 장은 §3의 그림 가운데 이웃과 다른 것을 고르거나 §6으로 그린다. 새 `DATA` 항목, `<svg data-fig>`, `scene()`의 이름을 같게 쓴다.
- 사진, 아이콘, 이모지, 다른 소재의 삽화를 더하지 않는다. 회사 로고는 표지에 한 번만 둔다.

### 5.4 장 수, 빠진 자료, 긴 이름

- 견본은 14장이지만 정해진 장 수는 없다. 사용자가 말한 수를 따르고, 말하지 않으면 내용에 맞춰 3~25장으로 만든다.
- 3장은 표지(실적과 요청 금액), 수요와 공급(08), 승인 요청이다. 4~6장은 요약, 회수 기간, 일정을 더한다.
- 17~25장은 네다섯 장마다 표지를 줄인 구분 장을 두고, 부서나 지역처럼 다른 자료로 본문 그림을 되풀이한다.
- 값이 없으면 `null`로 두어 "자료 없음"으로 보인다. 0으로 바꾸거나 지어내지 않는다.
- 03은 24칸, 05와 07은 8개, 08은 6개, 09는 3개, 10은 비용 9개, 11은 6개, 12는 9줄, 13은 4개까지 한 장에 넣는다. 02, 04, 06은 10개까지다. 더 많으면 장을 나누고 나눈 장끼리 `face`를 같게 한다.
- 그 밖에 항목이 9개를 넘으면 숨기거나 멋대로 합치지 않는다. 줄을 촘촘하게 하고, 그래도 글자가 16px보다 작아지면 장을 둘로 나눈다.
- 회사 이름은 24자까지 표지와 출처 줄에 들어간다. 더 길면 표지에만 전체 이름을 쓰고 나머지에는 줄임말을 쓴다.

### 5.5 다른 업종에 넣는 법

- 식음료는 매장 수와 하루 판매, 소프트웨어는 고객사 수와 월 사용 계정, 교육은 지역 수와 수강 인원으로 바꾼다.
- 서비스라서 설비가 없으면 09의 투자를 채용이나 서버 비용으로 바꾼다.
- 90일이 아니어도 된다. 기간을 바꾸면 `pace`의 값 개수와 계획 값을 함께 고친다.

### 5.6 다른 언어로 만드는 법

- 그리기 함수는 한글을 만들지 않는다. 한글은 HTML의 글과 `aria-label`, `DATA`의 이름과 단위, `WORDS`에만 있다.
- `WORDS`는 `DATA.words: { none: 'No data', same: 'No change', period: 'period', face: '1 panel', point: ' pp' }`처럼 덮어쓴다. 일본어는 `データなし`, `同じ`, `期間`, `1面`, `ポイント`다.
- `terms`의 "540장 부족", `demand`의 "960장 초과"는 숫자, 단위, 낱말의 차례로 붙는다. 영어는 `bad: 'short'`, `over: 'over'`로 두면 "60 units short"가 된다.
- 단위는 값 뒤에 붙는다. 값 앞에 올 말이 있으면 숫자 자리를 `#`으로 적는다. `'$#M'`은 `$4.4M`, 음수는 `-$4.4M`이 된다. 영어처럼 값과 단위를 띄우면 `' units'`처럼 빈칸을 단위 글에 넣는다. 통화를 바꾸면 값도 함께 환산하고 환율과 기준일을 적는다.
- 글자 폭, 줄 나눔, 쉼표는 `<html lang>`과 글자를 보고 스스로 맞춘다. 일본어와 중국어는 낱말 단위로 줄을 나누므로 빈칸을 넣지 않는다. 정규식과 `pieces`, `joined`는 고치지 않는다.
- 영어 이름은 한글보다 길어 글자가 16px까지 줄어든다. 이름은 두세 낱말로 짧게 쓰고, 고친 뒤 표지와 이름이 긴 장을 눈으로 본다.

## 6. 확장 규칙

| 형식 | 이 템플릿으로 그리는 법 |
|---|---|
| 증감 | 03처럼 몸통을 기준으로 두고 늘어난 몫은 위로 열린 날개, 줄어든 몫은 점선으로 비운다 |
| 전후 비교 | 같은 `face`로 두 전개도를 나란히 놓는다 |
| 일정 | 12처럼 면 하나를 한 달이나 한 주로 둔다 |
| 비중 | 05처럼 가장 큰 항목의 네 변에 나머지를 붙인다. 넓이가 비율이다 |
| 기준과 비교 | 07처럼 굵은 선을 긋는다. 이상과 이하를 한 묶음에 섞지 않는다 |
| 음수 | 점선 면과 `-`를 붙인 값. 손익이면 10처럼 매출 판지에서 뺀다. 손실이면 매출의 끝에 자두색 선이 선다 |

- 축의 끝과 배율은 자료의 최댓값에서 계산한다. 네 자리부터 쉼표를 넣는다. 같은 그림의 값이 모두 정수면 정수로, 소수가 섞이면 가장 긴 자릿수로 맞춘다.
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

- 접힌 띠나 막대로 되돌리기. 값은 전개도의 면으로 읽힌다.
- 표지와 본문의 부족분을 다른 가정으로 적기.
- 올리브 바탕에 자두색 글자를 바로 쓰기.
- 가장 좋은 판매 속도만으로 수요를 계산하기.
- 회수 기간을 한 가지 가정으로만 적기.
- 값을 바꾸고 제목, 부제, `aria-label`의 숫자를 그대로 두기.
- 한 장에 표와 그림과 문단을 함께 넣기. 남는 근거는 부록으로 보낸다.

## 9. 출력 계약

- 완성된 단일 HTML 파일 하나를 낸다. 외부 요청은 Pretendard CDN뿐이고 스크립트는 `(() => { … })()` 안에 둔다. "나머지는 동일" 같은 생략을 하지 않는다.
- 길이가 부족하면 장 수나 문장을 줄여서라도 닫는 태그까지 완성한다.
- 응답은 전체 HTML, 한 줄 요약, 필요하면 가안으로 채운 값과 빈 값을 세 줄 안으로 적은 글이다. 사용자에게 하는 말은 높임말로 쓴다.

점검표

1. 면 수 × 그림에 적힌 면 하나의 값이 적힌 값과 같은가.
2. 수요, 회수, 손익이 같은 점포 수와 판매 속도를 쓰는가.
3. 요청 금액, 이익, 회수, 나쁜 경우가 요약 장에 있는가.
4. 제목이 한 줄이고 결론을 말하는가. 말끝이 한 가지인가.
5. 같은 숫자가 장마다 같은가. 합계와 비율을 다시 계산했는가.
6. 출처 17px, 나머지 16px 이상이고 겹치거나 잘린 글이 없는가.
7. 음수, 0, 100%를 넘는 값, 비어 있는 값이 뜻대로 보이는가.
8. `window.showSlide`가 있고 첫 장만 `active`인가.
9. 인쇄하면 한 장이 한 쪽으로 나오는가.

## 10. PPTX 출력 모드

- `python-pptx`로 13.333in × 7.5in 문서를 만든다. 슬라이드를 통째로 그림 파일로 넣지 않는다.
- 색은 §2.1의 값을 그대로 쓰고, 글꼴은 Latin과 East Asian 모두 `Pretendard`로 지정한다. 1600px이 13.333in, 1px이 0.6pt다. 제목 27~29pt, 부제 14.5pt, 본문 10pt 이상, 출처 10pt다.
- 전개도는 정사각형 도형 여섯 개로 놓는다. 마지막 면은 폭이나 높이를 줄인다. 비운 면은 채우지 않은 점선 도형이다.
- 03과 08은 기본 막대 차트를 덧붙여도 된다. 기준선은 직선 도형으로 얹는다.
- 그림마다 발표자 노트에 원본 값을 적는다. 정확히 비교할 값은 도형 옆에 글로 남긴다.
- 파일 이름은 `olive-modern-<주제>.pptx`다.

## 11. 우선순위

1. 사용자 요청의 사실과 숫자. 사용자가 준 값은 바꾸지 않는다.
2. 사용자가 명시한 디자인 변경. 요청한 부분만 바꾸고 나머지는 지킨다.
3. 면의 수와 넓이가 값과 같은지, 가정과 나쁜 경우의 공개.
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
<title>신제품 90일 점검과 판매처 확대 승인안</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css">
<style>
:root {
  --olive: #929C46; --olive-pale: #C9D09A; --olive-low: #A9B262; --olive-deep: #5E6728; --ink-leaf: #1F230E;
  --board: #F1F2E3; --board-low: #E2E5CB; --board-line: #B4BA8E; --plum: #7A1E48; --moss: #515734;
  --letter: 'Pretendard Variable', Pretendard, SL Malgun, -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
}
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
body { overflow: hidden; font-family: var(--letter); word-break: keep-all; -webkit-font-smoothing: antialiased; }
.slide { position: absolute; inset: 0; overflow: hidden; opacity: 0; visibility: hidden; font-variant-numeric: tabular-nums; }
.slide.active { opacity: 1; visibility: visible; }
.slide em, .slide i { font-style: normal; }
.slide svg { display: block; overflow: visible; }
.slide svg text { font-family: var(--letter); font-variant-numeric: tabular-nums; }

/* 크기는 cqw와 cqh다. 1600x900에서 1cqw = 16px, 1cqh = 9px */
.slide { background: var(--ground); color: var(--ink-leaf); }
.crate { --ground: var(--olive); --dim: var(--ink-leaf); --line: var(--olive-deep); --face: var(--olive-pale); --face-hot: var(--board); --on-face: var(--ink-leaf); --on-hot: var(--ink-leaf); --gap: var(--olive-low); --hot-text: var(--ink-leaf); }
.board { --ground: var(--board); --dim: var(--moss); --line: var(--board-line); --face: var(--olive-deep); --face-hot: var(--plum); --on-face: var(--board); --on-hot: var(--board); --gap: var(--board-low); --hot-text: var(--plum); }
/* 자두색 글자는 밝은 면 위에만 쓴다. 올리브 바탕에서는 밝은 딱지를 깐다 */
.board em { color: var(--plum); }
.crate em { padding: 0 0.12em; background: var(--board); color: var(--plum); }
.tab { position: absolute; left: 6cqw; top: 0; height: 4.2cqh; padding: 0 1.6cqw; display: flex; align-items: center; background: var(--plum); color: var(--board); font-size: 1.125cqw; font-weight: 800; clip-path: polygon(0 0, 100% 0, calc(100% - 0.9cqw) 100%, 0.9cqw 100%); }
.meet { position: absolute; right: 6cqw; top: 2.2cqh; font-size: 1.125cqw; font-weight: 700; color: var(--dim); }
.claim { position: absolute; left: 6cqw; top: 8.4cqh; font-size: 2.95cqw; font-weight: 800; line-height: 1.2; letter-spacing: -0.035em; white-space: nowrap; }
.scope { position: absolute; left: 6cqw; top: 16cqh; font-size: 1.5cqw; font-weight: 700; line-height: 1.35; white-space: nowrap; }
.floor { position: absolute; left: 6cqw; right: 6cqw; top: 24.4444cqh; bottom: 11.1111cqh; }
.floor svg { width: 100%; height: 100%; }
.cite { position: absolute; left: 6cqw; right: 6cqw; bottom: 4.2cqh; display: flex; justify-content: space-between; gap: 3cqw; font-size: 1.0625cqw; line-height: 1.4; color: var(--dim); }
.cite b { flex: none; max-width: 24cqw; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.duo { display: grid; grid-template-columns: 1fr 19cqw; gap: 4cqw; }
/* 옆 상자: 접는 선으로 나눈 두 면 */
.facts { display: grid; grid-auto-rows: 1fr; background: var(--board); border: 2px solid var(--ink-leaf); }
.facts div { padding: 2.6cqh 1.7cqw; display: flex; flex-direction: column; justify-content: center; }
.facts div + div { border-top: 2px dashed var(--olive-deep); }
.facts b { font-size: 3.1cqw; font-weight: 850; line-height: 1.1; letter-spacing: -0.04em; }
.facts b small { font-size: 0.45em; letter-spacing: 0; }
.facts span { margin-top: 1cqh; text-wrap: balance; font-size: 1.25cqw; font-weight: 600; line-height: 1.45; color: var(--moss); }
/* 표지 */
.opening .title { position: absolute; left: 6cqw; top: 15cqh; width: 38cqw; }
.opening .by { width: 32cqw; font-size: 1.3cqw; font-weight: 700; line-height: 1.45; }
.opening h1 { margin-top: 3cqh; font-size: 5.7cqw; font-weight: 850; line-height: 1.1; letter-spacing: -0.05em; }
.opening .lead { width: 31cqw; margin-top: 3.2cqh; font-size: 1.5cqw; font-weight: 600; line-height: 1.55; }
.opening .key { position: absolute; left: 6cqw; bottom: 7cqh; width: 31cqw; padding-top: 1.8cqh; border-top: 2px dashed var(--ink-leaf); font-size: 1.25cqw; font-weight: 700; line-height: 1.5; }
.opening svg { position: absolute; right: 3cqw; top: 4cqh; width: 53cqw; height: 92cqh; }
.sums { width: 100%; border-collapse: collapse; font-size: 1.25cqw; line-height: 1.35; }
.floor .cases { position: absolute; left: 0; bottom: 0; height: 19.5cqh; }
.sums td { padding: 0.98cqh 1cqw 0.98cqh 0; border-bottom: 1.5px dashed var(--line); vertical-align: top; }
.sums td:first-child { width: 17cqw; font-weight: 800; }
.sums td:last-child { width: 13cqw; padding-right: 0; font-weight: 850; text-align: right; }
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
<!-- 이 덱의 장치: 상자를 펼친 전개도다. 칠한 면의 수와 넓이가 값이고, 점선으로 비운 면은 모자라거나 뺀 몫이다. 굵은 선은 기준이다 -->
<section class="slide active crate opening" data-id="cover" data-hd-skip>
  <svg data-fig="cover" viewBox="0 0 848 828" role="img" aria-label="펼친 상자 다섯 면에 적은 핵심 값: 요청 5억 원, 90일 판매 4,700장, 계획의 2.4배, 재구매 31%, 300곳으로 늘리면 월 540장 부족"></svg>
  <div class="title">
    <p class="by">결공방 제품전략팀 · 2026년 8월 12일</p>
    <h1>신제품 90일 점검과<br><em>판매처 확대안</em></h1>
    <p class="lead">커팅 매트가 90일 동안 계획의 2.4배 팔림. 판매처를 120곳에서 300곳으로 넓히는 데 5억 원을 요청함.</p>
  </div>
  <p class="key">칠한 면의 수와 넓이가 값임. 점선 면은 모자라거나 뺀 몫임</p>
</section>
<section class="slide board" data-id="brief">
  <span class="tab">요약</span><span class="meet">8월 경영회의 · 2026년</span>
  <h2 class="claim" data-hd="title">판매처 <em>180곳</em> 확대에 5억 원을 요청함</h2>
  <p class="scope" data-hd="sub">8월 12일 회의에서 승인할 금액과 2027년 영업이익 전망(신규 점포 월 11장 계획)</p>
  <div class="floor duo" data-hd="body"><svg data-fig="brief" viewBox="0 0 1040 580" role="img" aria-label="요청 금액 5억 원, 2027년 영업이익은 계획대로면 5.2억 원, 나쁜 경우 3.4억 원"></svg><div class="facts"><div><b>37<small>개월</small></b><span>2호 라인 투자 3억&nbsp;원의 가동 뒤 회수 기간</span></div><div><b>540<small>장</small></b><span>2호 라인과 잔업 없이 300곳을 열 때의 월 부족분</span></div></div></div>
  <p class="cite"><span>주: 이익, 회수, 부족분은 모두 신규 점포 월 11장 계획 기준. 나쁜 경우 = 월 5장에 그쳐 2호 라인을 발주하지 않을 때. 출처: 재무팀(2026.07)</span><b>결공방</b></p>
</section>
<section class="slide crate" data-id="pace">
  <span class="tab">판매 · 속도</span><span class="meet">8월 경영회의 · 2026년</span>
  <h2 class="claim" data-hd="title">90일 동안 4,700장이 팔려 계획의 <em>2.4배</em>에 이름</h2>
  <p class="scope" data-hd="sub">주간 판매(장, 2026년 4월 1일~6월 29일, 점선 위로 열린 날개 = 계획을 넘긴 판매)</p>
  <div class="floor duo" data-hd="body"><svg data-fig="pace" viewBox="0 0 1040 580" role="img" aria-label="주간 판매가 210장에서 500장으로 12주 연속 늘어남"></svg><div class="facts"><div><b>1.7<small>배</small></b><span>첫 4주 1,050장에서 최근 4주 1,830장으로 늘어남</span></div><div><b>59<small>%</small></b><span>90일 만에 채운 연간 목표 8,000장의 몫</span></div></div></div>
  <p class="cite"><span>주: 계획 = 연간 목표 8,000장을 90일로 나눈 2,000장. 1주차는 6일. 출처: 제품전략팀 판매 집계(2026.06)</span><b>결공방</b></p>
</section>
<section class="slide board" data-id="shops">
  <span class="tab">판매 · 판매처</span><span class="meet">8월 경영회의 · 2026년</span>
  <h2 class="claim" data-hd="title">공방 편집숍은 한 곳당 판매가 화방의 <em>1.4배</em>임</h2>
  <p class="scope" data-hd="sub">판매처 한 곳의 월 판매(90일 평균)와 늘릴 곳 수</p>
  <div class="floor" data-hd="body"><svg data-fig="shops" viewBox="0 0 1408 580" role="img" aria-label="온라인몰 33.9장, 편집숍 13.1장, 화방 9.6장"></svg></div>
  <p class="cite"><span>주: 온라인몰은 입점몰 1개를 한 곳으로 세어 매장과 직접 견주지 않음. 1.4배 = 13.1 ÷ 9.6. 출처: 판매처별 집계(2026.04~06)</span><b>결공방</b></p>
</section>
<section class="slide crate" data-id="why">
  <span class="tab">제품 · 구매 이유</span><span class="meet">8월 경영회의 · 2026년</span>
  <h2 class="claim" data-hd="title">고객 절반 가까이가 <em>칼자국이 남지 않아</em> 삼</h2>
  <p class="scope" data-hd="sub">첫째 구매 이유(면의 넓이 = 응답 비율, 고객 612명)</p>
  <div class="floor duo" data-hd="body"><svg data-fig="why" viewBox="0 0 1040 580" role="img" aria-label="칼자국이 남지 않는 표면 46%, 미끄럼 28%, 연한 격자 15%, 색상 7%, 기타 4%"></svg><div class="facts"><div><b>4.8<small>점</small></b><span>구매 인증 리뷰 830건의 평균(5점 만점)</span></div><div><b>31<small>%</small></b><span>재구매 비중. 4,700장 중 1,460장</span></div></div></div>
  <p class="cite"><span>주: 고객 3,240명 가운데 612명 응답(19%). 응답하지 않은 고객의 이유는 다를 수 있음. 출처: 구매 고객 설문(2026.06)</span><b>결공방</b></p>
</section>
<section class="slide board" data-id="life">
  <span class="tab">제품 · 수명</span><span class="meet">8월 경영회의 · 2026년</span>
  <h2 class="claim" data-hd="title">결매트 1장이 PVC 매트 <em>5장</em>만큼 오래감</h2>
  <p class="scope" data-hd="sub">소재별 사용 수명(면 하나 = PVC 매트 1장의 수명인 6개월)</p>
  <div class="floor duo" data-hd="body"><svg data-fig="life" viewBox="0 0 1040 580" role="img" aria-label="결매트 30개월, 가죽 22, 유리 18, 고무 11, PVC 6개월"></svg><div class="facts"><div><b>27,200<small>원</small></b><span>결매트의 연간 사용 비용. 가격 68,000원</span></div><div><b>36,000<small>원</small></b><span>PVC 매트의 연간 사용 비용. 가격 18,000원</span></div></div></div>
  <p class="cite"><span>주: 하루 2시간 재단, 홈 깊이 0.5mm를 넘는 시점까지. 비용 = 가격 × 12 ÷ 수명(A2). 출처: 외부 시험 기관(2026.03)</span><b>결공방</b></p>
</section>
<section class="slide crate" data-id="terms">
  <span class="tab">확대 · 선결 조건</span><span class="meet">8월 경영회의 · 2026년</span>
  <h2 class="claim" data-hd="title">4개 조건 가운데 생산 능력만 <em>월 540장</em> 모자람</h2>
  <p class="scope" data-hd="sub">300곳 계획, 잔업 제외 기준의 조건별 실적(종이 높이 = 실적, 굵은 선 = 기준)</p>
  <div class="floor" data-hd="body"><svg data-fig="terms" viewBox="0 0 1408 580" role="img" aria-label="이상이어야 하는 이익률과 이하여야 하는 반품률, 재구매 편차는 충족하고 생산 능력은 300곳 계획 수요에 540장 부족"></svg></div>
  <p class="cite"><span>주: 생산 능력의 기준은 300곳 계획 수요 3,540장임. 240곳까지는 2,880장이라 충족함. 잔업하면 최대 3,100장. 출처: 생산팀, 재무팀 점검(2026.07)</span><b>결공방</b></p>
</section>
<section class="slide board" data-id="demand">
  <span class="tab">확대 · 수요와 공급</span><span class="meet">8월 경영회의 · 2026년</span>
  <h2 class="claim" data-hd="title">최근 속도가 이어지면 부족분이 <em>960장</em>으로 커짐</h2>
  <p class="scope" data-hd="sub">판매처 수에 따른 월 수요(잔업 제외, 상자 하나 = 현재 생산 능력, 상자 밖으로 이어진 면 = 초과분)</p>
  <div class="floor" data-hd="body"><svg data-fig="demand" viewBox="0 0 1408 580" role="img" aria-label="300곳에서 90일 평균이면 3,540장으로 능력을 540장, 최근 4주 속도면 3,960장으로 960장 초과"></svg></div>
  <p class="cite"><span>주: 기존 점포는 월 13.0장(90일 평균) 또는 16.5장(최근 4주), 신규 점포는 계획인 월 11장으로 봄. 출처: 제품전략팀(2026.07)</span><b>결공방</b></p>
</section>
<section class="slide crate" data-id="payback">
  <span class="tab">확대 · 2호 라인</span><span class="meet">8월 경영회의 · 2026년</span>
  <h2 class="claim" data-hd="title">신규 점포가 월 <em>11장</em> 이상 팔면 4년 안에 회수함</h2>
  <p class="scope" data-hd="sub">신규 점포의 월 판매에 따른 회수 기간(몸통 한 벌 = 네 면 = 기준 4년, 잔업 초과분 기준)</p>
  <div class="floor" data-hd="body"><svg data-fig="payback" viewBox="0 0 1408 580" role="img" aria-label="계획이자 발주 기준인 월 11장이면 37개월, 기준에 못 미치는 월 9장이면 202개월"></svg></div>
  <p class="cite"><span>주: 투자 3억 원 ÷ (장당 공헌이익 18,610원 × 월 초과분). 초과분은 11장이면 440장, 9장이면 80장. 10장이면 62개월. 출처: 재무팀(2026.07)</span><b>결공방</b></p>
</section>
<section class="slide board" data-id="profit">
  <span class="tab">확대 · 손익</span><span class="meet">8월 경영회의 · 2026년</span>
  <h2 class="claim" data-hd="title">2027년 영업이익 5.2억 원, 이익률 <em>19%</em>를 전망함</h2>
  <p class="scope" data-hd="sub">매출에서 비용을 뺀 과정(억 원, 면의 넓이 = 금액, 점선 = 오려 낸 비용)</p>
  <div class="floor" data-hd="body"><svg data-fig="profit" viewBox="0 0 1408 580" role="img" aria-label="매출 27.2에서 원가 14.1, 수수료 4.1, 마케팅 2.0, 물류 1.3, 감가상각 0.5를 빼면 5.2억 원"></svg></div>
  <p class="cite"><span>주: 기존 점포 월 13장, 신규 점포 월 11장으로 41,160장을 파는 계획. 2호 라인은 3월부터 10개월 상각함. 출처: 재무팀(2026.07)</span><b>결공방</b></p>
</section>
<section class="slide crate" data-id="risks">
  <span class="tab">확대 · 위험</span><span class="meet">8월 경영회의 · 2026년</span>
  <h2 class="claim" data-hd="title">신규 점포가 부진하면 이익이 <em>1.8억 원</em> 줄어듦</h2>
  <p class="scope" data-hd="sub">위험별 2027년 이익 감소(판지 한 장 = 계획 이익 5.2억 원, 점선 = 줄어드는 몫)와 먼저 볼 신호</p>
  <div class="floor" data-hd="body"><svg data-fig="risks" viewBox="0 0 1408 580" role="img" aria-label="신규 점포 부진 1.8억 원, 2호 라인 지연 0.8억 원, 모방 제품 0.8억 원, 고무값 0.6억 원, 반품 0.5억 원"></svg></div>
  <p class="cite"><span>주: 지연은 잔업을 해도 월 440장이 10개월 모자랄 때. 모방은 판매 10%, 반품은 1.2%에서 3%가 될 때. 출처: 위험 점검 회의(2026.07)</span><b>결공방</b></p>
</section>
<section class="slide board" data-id="plan">
  <span class="tab">실행 · 일정</span><span class="meet">8월 경영회의 · 2026년</span>
  <h2 class="claim" data-hd="title"><em>11월 말</em> 신규 점포 판매를 보고 2호 라인 발주를 정함</h2>
  <p class="scope" data-hd="sub">확대 단계별 기간(면 하나 = 1개월, 2026년 8월~2027년 3월)</p>
  <div class="floor" data-hd="body"><svg data-fig="plan" viewBox="0 0 1408 580" role="img" aria-label="60곳씩 9월, 12월, 3월에 열고 11월 말에 발주를 판단함"></svg></div>
  <p class="cite"><span>주: 월 9장 미만이면 2차를 30곳으로 줄임. 9장 이상 11장 미만이면 2차는 진행하고 발주는 미룸. 출처: 제품전략팀(2026.07)</span><b>결공방</b></p>
</section>
<section class="slide crate" data-id="decide">
  <span class="tab">승인 요청</span><span class="meet">8월 경영회의 · 2026년</span>
  <h2 class="claim" data-hd="title">8월 12일, 판매처 180곳 확대와 <em>5억 원</em>의 승인을 요청함</h2>
  <p class="scope" data-hd="sub">승인 사항 3건(아래 두 면의 폭 = 요청 금액)과 승인하지 않을 때</p>
  <div class="floor" data-hd="body"><svg data-fig="decide" viewBox="0 0 1408 580" role="img" aria-label="판매처 180곳, 2호 라인 3억 원 조건부, 마케팅 2억 원. 승인하지 않으면 2027년 이익은 3.5억 원"></svg></div>
  <p class="cite"><span>주: 시연회 매장의 월 판매 17.5장은 다른 편집숍 10.8장의 1.6배이나, 넓은 매장을 골라 연 효과가 섞임. 출처: 제품전략팀(2026.07)</span><b>결공방</b></p>
</section>
<section class="slide board" data-id="sums">
  <span class="tab">부록 · 계산 근거</span><span class="meet">8월 경영회의 · 2026년</span>
  <h2 class="claim" data-hd="title">신규 점포가 <em>월 11장</em>을 팔아야 계획이 성립함</h2>
  <p class="scope" data-hd="sub">수요와 이익의 산식, 신규 점포 판매에 따른 2027년 이익과 회수 기간(면 하나 = 1억 원)</p>
  <div class="floor" data-hd="body"><table class="sums"><tbody><tr><td>최근 4주 속도</td><td>1,830장 ÷ 28일 × 30.4일 ÷ 120곳. 90일 평균은 4,700장 ÷ 120곳 ÷ 3개월</td><td>월 16.5장, 13.0장</td></tr><tr><td>300곳 수요, 90일 평균</td><td>기존 120곳 × 13장 + 신규 180곳 × 11장</td><td>월 3,540장</td></tr><tr><td>300곳 수요, 최근 속도</td><td>기존 120곳 × 16.5장 + 신규 180곳 × 11장</td><td>월 3,960장</td></tr><tr><td>장당 공헌이익</td><td>평균 판매가 66,000원 × (1 - 원가율 52% - 수수료 15%) - 물류 3,170원</td><td>18,610원</td></tr><tr><td>2027년 계획 판매</td><td>2,880장 × 2개월 + 3,540장 × 10개월</td><td>41,160장</td></tr><tr><td>2027년 계획 이익</td><td>41,160장 × 18,610원 - 마케팅 2.0억 원 - 감가상각 0.5억 원</td><td>5.2억 원</td></tr><tr><td>승인하지 않을 때 이익</td><td>120곳 × 13장 × 12개월 × 18,610원</td><td>3.5억 원</td></tr></tbody></table><svg class="cases" data-fig="cases" viewBox="0 0 1408 176" role="img" aria-label="신규 점포 월 5장이면 이익 3.4억 원에 발주하지 않음, 월 11장이면 5.2억 원에 37개월 회수, 월 13장이면 5.9억 원에 20개월 회수"></svg></div>
  <p class="cite"><span>주: 신규 11장은 기존 13장의 85%로 낮추어 잡은 계획임. 5장은 28,920장, 13장은 능력에 맞춘 45,200장을 파는 경우. 출처: 제품전략팀, 재무팀(2026.07)</span><b>결공방</b></p>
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
/* 이 덱의 값은 모두 여기 있다. face는 상자 한 면이 나타내는 양이다. 상자 하나(여섯 면)를 넘으면 그림이 다시 정한다 */
const DATA = {
  cover: { core: { small: '요청 금액', big: '5억 원', note: '2호 라인 3억 원, 마케팅 2억 원' }, sides: [{ big: '4,700장', small: '90일 판매' }, { big: '2.4배', small: '계획 대비' }, { big: '31%', small: '재구매 비중' }, { big: '월 540장 부족', small: '300곳으로 늘릴 때, 잔업 제외' }] },
  brief: { face: 1, digits: 1, unit: '억 원', pick: '요청 금액', rows: [{ name: '요청 금액', note: '2호 라인 3억 원, 마케팅 2억 원', v: 5 }, { name: '영업이익, 계획', note: '2027년, 신규 점포 월 11장', v: 5.2 }, { name: '영업이익, 나쁜 경우', note: '2027년, 신규 점포 월 5장', v: 3.4 }] },
  pace: { last: 4, plan: 154, planName: '계획', tail: '주', rows: [210, 250, 290, 300, 330, 350, 360, 380, 400, 420, 440, 470, 500] },
  shops: { face: 6, unit: '장', pick: '공방 편집숍', rows: [{ name: '공방 편집숍', note: '36곳 · 1,410장', v: 13.1, more: '늘릴 곳 +100곳' }, { name: '화방과 문구점', note: '72곳 · 2,070장', v: 9.6, more: '늘릴 곳 +60곳' }, { name: '온라인몰', note: '12곳 · 1,220장', v: 33.9, aside: true, more: '늘릴 곳 +20곳' }] },
  why: { unit: '%', rows: [{ name: '칼자국이 남지 않는 표면', v: 46 }, { name: '미끄러지지 않는 밑면', v: 28 }, { name: '눈이 편한 연한 격자', v: 15 }, { name: '디자인과 색상', v: 7 }, { name: '기타', v: 4 }] },
  life: { face: 6, unit: '개월', pick: '결매트', rows: [{ name: '결매트', v: 30 }, { name: '가죽 매트', v: 22 }, { name: '강화 유리', v: 18 }, { name: '단일 고무', v: 11 }, { name: 'PVC 매트', v: 6 }] },
  /* better: high면 기준 이상, low면 기준 이하가 충족이다 */
  terms: { ok: '충족', bad: '부족', over: '초과', base: '기준', high: '기준 이상이어야 충족(종이가 선을 넘음)', low: '기준 이하여야 충족(종이가 선 아래에 머묾)', rows: [{ name: '생산 능력', v: 3000, limit: 3540, unit: '장', better: 'high' }, { name: '수수료 뺀 이익률', v: 33, limit: 25, unit: '%', better: 'high' }, { name: '반품률', v: 1.2, limit: 2, digits: 1, unit: '%', better: 'low' }, { name: '판매처별 재구매 편차', v: 4, limit: 5, unit: '%p', better: 'low' }] },
  demand: { unit: '장', limit: 3000, limitName: '상자 하나', over: '초과', rows: [{ name: '120곳', note: '현재', a: 1560, b: 1980 }, { name: '180곳', note: '9월', a: 2220, b: 2640 }, { name: '240곳', note: '12월', a: 2880, b: 3300 }, { name: '300곳', note: '2027년 3월', a: 3540, b: 3960 }], names: ['90일 평균', '최근 4주'] },
  /* limit이 몸통 한 벌(네 면)이다 */
  payback: { unit: '개월', limit: 48, limitName: '4년', ok: '4년 안에 회수', bad: '4년을 넘김', pick: '신규 점포 월 11장', rows: [{ name: '신규 점포 월 11장', note: '계획이자 발주 기준', v: 37 }, { name: '신규 점포 월 9장', note: '발주하지 않음', v: 202 }] },
  profit: { unit: '억 원', digits: 1, sheet: '판지 한 장', rate: '이익률', start: { name: '매출', v: 27.2 }, less: [{ name: '매출원가', v: 14.1 }, { name: '판매처 수수료', v: 4.1 }, { name: '마케팅', v: 2.0 }, { name: '물류', v: 1.3 }, { name: '감가상각', v: 0.5 }], end: '영업이익' },
  risks: { whole: 5.2, wholeName: '계획', left: '남는 이익', unit: '억 원', digits: 1, pick: '신규 점포 부진', side: '먼저 볼 신호', rows: [{ name: '신규 점포 부진', note: '월 5장에 그침', v: 1.78, more: '한 곳 월 9장 미만' }, { name: '2호 라인 지연', note: '연말까지', v: 0.82, more: '2월 시운전 미완료' }, { name: '모방 제품', note: '판매 10% 감소', v: 0.77, more: '진열대에 유사 제품' }, { name: '고무값 10% 상승', note: '이익률 2.1%p 감소', v: 0.57, more: '고정가 계약 만료' }, { name: '반품 증가', note: '1.2%에서 3%로', v: 0.49, more: '월 반품률 2% 초과' }] },
  plan: { months: ['8월', '9월', '10월', '11월', '12월', '1월', '2월', '3월'], rows: [{ name: '1차 60곳', note: '편집숍 40, 화방 20', from: 1, to: 3 }, { name: '판매 점검과 발주 판단', note: '월 11장 이상이면 발주', from: 3, to: 3, hot: 1 }, { name: '2차 60곳', note: '편집숍 30, 화방 20, 온라인 10', from: 4, to: 6 }, { name: '2호 라인 제작', note: '2월 15일 시운전', from: 4, to: 6 }, { name: '3차 60곳과 라인 가동', note: '월 능력 4,500장', from: 7, to: 7 }] },
  decide: { asks: [{ big: '판매처 +180곳', note: '60곳씩 세 번. 2차부터는 점검 통과가 조건' }, { big: '2호 라인 3억 원', note: '신규 점포가 월 11장 이상일 때만 12월에 발주', v: 3, hot: 1 }, { big: '마케팅 2억 원', note: '2027년 진열대와 시연회', v: 2 }], not: '승인하지 않으면 120곳에 머물러 2027년 이익은 3.5억 원, 계획보다 1.7억 원 적음' },
  cases: { face: 1, digits: 1, unit: '억 원', pick: '계획', rows: [{ name: '나쁜 경우', note: '신규 점포 월 5장', v: 3.4, more: '2호 라인 발주하지 않음' }, { name: '계획', note: '신규 점포 월 11장', v: 5.2, more: '37개월에 회수' }, { name: '좋은 경우', note: '신규 점포 월 13장', v: 5.9, more: '20개월에 회수' }] },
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
const broad = (words, size) => [...String(words)].reduce((sum, c) => sum + (CJK.test(c) ? 1 : /[가-힣]/.test(c) ? 0.87 : c === '%' ? 0.92 : /[0-9A-Z+]/.test(c) ? 0.63 : /[ .,·:()]/.test(c) ? 0.3 : 0.6), 0) * size;
/* 글 한 줄. o.w 굵기, o.c 색, o.a 정렬(l, m, r) */
const say = (host, x, y, words, size = 18, o = {}) => put(host, 'text', { x, y, 'font-size': size, 'font-weight': o.w || 600, fill: o.c || 'currentColor', 'text-anchor': { l: 'start', m: 'middle', r: 'end' }[o.a || 'l'], 'letter-spacing': size > 34 ? '-0.03em' : null }, words);
/* 폭에 맞춰 줄을 나눈 글. 쓴 줄 수를 돌려준다 */
const tell = (host, x, y, words, size, room, o = {}) => { const rows = ['']; pieces(words).forEach(w => { const last = rows.length - 1, next = rows[last] ? rows[last] + w : w.trimStart(); if (rows[last] && broad(next, size) > room) rows.push(w.trimStart()); else rows[last] = next; }); rows.forEach((r, i) => say(host, x, y + i * size * (o.lh || 1.4), r, size, o)); return rows.length; };
/* 그림에 스스로 쓰는 낱말. 바꾸려면 DATA.words에 같은 이름으로 적는다 */
const WORDS = { none: '자료 없음', same: '같음', period: '기간', face: '면 하나', point: '%p', ...DATA.words }, NODATA = WORDS.none, none = v => v == null || v === '' || !Number.isFinite(+v);
/* 단위는 숫자가 있을 때만 붙인다 */
const amount = (v, unit = '', n) => none(v) ? NODATA : joined(comma(v, n), unit);
/* 자리에 맞춰 줄인 글자 크기. 16보다 작아지지 않는다 */
const snug = (words, room, size) => Math.max(16, Math.min(size, room / (broad(words, 1) || 1)));
/* 가장 긴 낱말이 한 줄에 들어가는 글자 크기. tell과 함께 쓴다 */
const wordy = (words, room, size) => Math.min(size, ...pieces(words).map(q => snug(q.trim(), room / 1.04, size)));
/* digits를 적은 항목만 그 자리에서 반올림한다 */
const trim = (v, n) => none(v) || none(n) ? v : +Number(v).toFixed(n);
/* n을 적으면 그 자릿수로 맞춘다(2는 2.0). 비우면 적은 소수를 그대로 보인다. 6자리는 더하기에서 생기는 오차만 지운다 */
const comma = (v, n) => none(v) ? NODATA : (Math.round(v * 1e6) / 1e6 || 0).toLocaleString(LOCALE, none(n) ? { maximumFractionDigits: 6 } : { minimumFractionDigits: n, maximumFractionDigits: n });
/* 비율끼리의 차이는 %가 아니라 %p다 */
const apart = unit => unit === '%' ? WORDS.point : unit;
const signed = v => none(v) ? NODATA : Math.round(v * 1e6) === 0 ? WORDS.same : (v > 0 ? '+' : '-') + comma(Math.abs(v));
/* 빈 값은 더하지 않는다 */
const total = list => list.reduce((a, b) => a + (none(b) ? 0 : b), 0), most = (list, low = 0) => Math.max(low, ...list.filter(v => !none(v)));
/* DATA에 값이 있고 그림 자리가 있을 때만 그린다. 한 장이 잘못돼도 나머지 장은 그려진다 */
const scene = (id, draw) => { const host = document.querySelector(`[data-fig="${id}"]`); if (!host || !DATA[id]) return; try { draw(host, DATA[id], ...(host.viewBox ? [host.viewBox.baseVal.width, host.viewBox.baseVal.height] : [])); } catch (err) { console.warn(id, err.message); } };

const V = Object.fromEntries(['ink-leaf', 'dim', 'line', 'face', 'face-hot', 'on-face', 'on-hot', 'gap', 'plum', 'board', 'olive-pale', 'olive-low', 'hot-text', 'ground'].map(k => [k, `var(--${k})`]));
const maxOf = list => Math.max(...list.filter(v => !none(v)).map(Math.abs), 0);
/* 어림한 눈금값을 1, 1.2, 1.5, 2 같은 수로 올린다 */
const roundUp = v => { const p = 10 ** Math.floor(Math.log10(v)); return +([1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10].find(k => k * p >= v * 0.9999) * p).toPrecision(3); };
/* 면 하나의 값. 적은 face로 가장 큰 값이 상자 하나(여섯 면)를 넘거나 한 면에도 못 미치면 다시 정한다 */
const faceOf = (d, list) => { const top = maxOf(list); return d.face > 0 && (!top || (top / d.face <= 6.0001 && top / d.face >= 1)) ? d.face : top ? roundUp(top / 6) : 1; };
const dash = (g, d, c = V['ink-leaf'], w = 2, gap = '7 6') => put(g, 'path', { d, fill: 'none', stroke: c, 'stroke-width': w, 'stroke-dasharray': gap });
/* 상자 하나의 전개도. 여섯 면 가운데 n면을 칠한다. 세로 기둥 네 면을 아래에서 위로 채운 뒤 양쪽 날개를 채운다. lay면 눕힌다. 칠하지 않은 면은 점선이다 */
/* 칠하는 차례는 늘 같다. 세우면 몸통 맨 아래부터 위로, 다음에 왼 날개와 오른 날개. 한 면도 아래에서 위로 찬다. 눕히면 왼쪽에서 오른쪽이다 */
const FACES = [[1, 3], [1, 2], [1, 1], [1, 0], [0, 1], [2, 1]];
function net(g, x, y, s, n, o = {}) {
  const spot = i => { const [c, r] = FACES[i]; return o.lay ? [x + (3 - r) * s, y + c * s] : [x + c * s, y + r * s]; }, size = Math.min(6, Math.abs(n));
  const [tx, ty] = spot(3), f = s * 0.13, k = s * 0.16; put(g, 'path', { d: o.lay ? `M${tx + s} ${ty}l${f} ${k}V${ty + s - k}l${-f} ${k}Z` : `M${tx} ${ty}l${k} ${-f}H${tx + s - k}l${k} ${f}Z`, fill: V.gap, stroke: V['ink-leaf'], 'stroke-width': 1.5 });
  FACES.forEach((_, i) => { const [a, b] = spot(i), p = Math.max(0, Math.min(1, size - i)), q = s * p; if (p < 1) put(g, 'rect', { x: a, y: b, width: s, height: s, fill: 'none', stroke: V.dim, 'stroke-width': 1.5, 'stroke-dasharray': '5 5' });
    if (p > 0) { const box = o.lay ? { x: a, y: b, width: q, height: s } : { x: a, y: b + s - q, width: s, height: q }; put(g, 'rect', { ...box, fill: n < 0 ? V.gap : o.hot ? V['face-hot'] : V.face, stroke: n < 0 ? V['ink-leaf'] : 'none', 'stroke-width': 2 }); } });
  for (let i = 1; i < Math.ceil(size - 1e-9); i++) { const [a, b] = spot(i), wing = i > 3; dash(g, o.lay ? (wing ? `M${a} ${i === 4 ? b + s : b}h${s}` : `M${a} ${b}v${s}`) : wing ? `M${i === 4 ? a + s : a} ${b}v${s}` : `M${a} ${b + s}h${s}`, V.ground, 2.5, '8 5'); }
}
/* 면 하나의 값을 실물 크기의 면으로 보인다 */
const legend = (g, x, y, s, face, unit) => { put(g, 'rect', { x, y: y - s, width: s, height: s, fill: V.face, stroke: V['ink-leaf'], 'stroke-width': 2 }); say(g, x + s + 14, y - s / 2 + 8, `${WORDS.face} = ${amount(face, unit)}`, 23, { w: 850 }); };
/* 항목마다 상자 하나. 이름, 값, 전개도, 덧붙인 말의 차례로 세로로 놓는다 */
function boxes(g, d, w, h, o = {}) {
  const n = d.rows.length, per = n > 5 ? Math.ceil(n / 2) : n, rows = Math.ceil(n / per), slot = w / per, face = faceOf(d, d.rows.map(r => r.v)), two = rows > 1, foot = two ? 34 : 0, high = (h - foot) / rows, more = d.rows.some(r => r.more) ? (two ? 28 : o.lay ? 78 : 0) : 0, size = two ? 20 : 25;
  const tell1 = d.rows.findIndex(r => !none(r.v) && Math.abs(r.v) >= face), told = v => (v > 0 ? d.sign || '' : '') + amount(trim(v, d.digits), d.unit, d.digits), vs = Math.min(two ? 34 : 54, ...d.rows.filter(r => !none(r.v)).map(r => (slot - 24) / broad(told(r.v), 1.05))), text = (two ? 62 : 128) + vs, lay = o.lay, s = Math.min((slot - 34) / (lay ? 4.13 : 3), (high - text - more - 14) / (lay ? 3 : 4.13), 128);
  d.rows.forEach((r, i) => {
    const x = (i % per) * slot, y = Math.floor(i / per) * high, hot = d.pick === r.name; if (i % per) dash(g, `M${x - 16} ${y + 4}V${y + high - (n > 4 && !two ? 48 : 14)}`, V.line, 1.5);
    const k = tell(g, x, y + size, r.name, wordy(r.name, slot - 34, size), slot - 34, { w: 850, lh: 1.2 }); if (r.note) say(g, x, y + size * (1 + (k - 1) * 1.2) + 27, r.note, snug(r.note, slot - 30, 20), { c: V.dim });
    say(g, x, y + text - 14, told(r.v), none(r.v) ? 26 : vs, { w: r.aside ? 700 : 900, c: hot ? V['hot-text'] : r.aside ? V.dim : null }); if (!none(r.v)) net(r.aside ? put(g, 'g', { opacity: 0.3 }) : g, x, y + text + (lay ? 4 : s * 0.13 + 4), s, r.v / face, { hot, lay });      /* aside: 견주지 않는 항목은 옅게 둔다 */
    if (r.more && !two && !lay) tell(g, x + s * 2 + 20, y + text + s * 3.13 + 30, r.more, wordy(r.more, slot - s * 2 - 54, 23), slot - s * 2 - 54, { w: 750, lh: 1.3 }); else if (r.more) tell(g, x, y + high - more + (two ? 20 : 36), r.more, wordy(r.more, slot - 34, 21), slot - 34, { w: 750, lh: 1.3 });
    if (i === tell1 && !two && n < 5 && s >= 92) { const [c, q] = lay ? [x + s / 2, y + text + 4 + s * 1.5] : [x + s * 1.5, y + text + s * 3.63 + 4] ; [WORDS.face, '= ' + amount(face, d.unit)].forEach((t, j) => say(g, c, q - 3 + j * 26, t, snug(t, s - 10, 21), { a: 'm', w: 850, c: r.v < 0 ? null : hot ? V['on-hot'] : V['on-face'] })); }
  });
  if (two || n > 4 || s < 92 || tell1 < 0) legend(g, 0, h, 30, face, d.unit);
}
['brief', 'shops', 'life'].forEach(id => scene(id, (g, d, w, h) => boxes(g, d, w, h)));

scene('cover', (g, d) => {
  const a = 230, b = 618, c = 235, e = 593, edge = { stroke: V['ink-leaf'], 'stroke-width': 3, 'stroke-linejoin': 'round' }, pale = V['olive-pale'];
  put(g, 'path', { d: `M${a} ${c}L${a} 24l24 -20H${b - 24}l24 20V${c}ZM${a} ${e}V804l24 20H${b - 24}l24 -20V${e}ZM${a} ${c}H24l-20 24V${e - 24}l20 24H${a}ZM${b} ${c}H824l20 24V${e - 24}l-20 24H${b}Z`, fill: pale, ...edge }); put(g, 'path', { d: `M${a} 44L166 78V190L${a} ${c}ZM${b} 44L682 78V190L${b} ${c}ZM${a} 784L166 750V638L${a} ${e}ZM${b} 784L682 750V638L${b} ${e}Z`, fill: V['olive-low'], ...edge });
  put(g, 'rect', { x: a, y: c, width: b - a, height: e - c, fill: V.plum, ...edge, 'stroke-dasharray': '12 8' }); const m = (a + b) / 2;
  say(g, m, 330, d.core.small, snug(d.core.small, 350, 26), { a: 'm', w: 800, c: V.board }); say(g, m, 430, d.core.big, Math.min(96, 340 / broad(d.core.big, 1)), { a: 'm', w: 900, c: V.board }); tell(g, m, 490, d.core.note, wordy(d.core.note, 350, 24), 350, { a: 'm', w: 650, c: V.board });
  [[m, 118], [116, 408], [732, 408], [m, 700]].forEach(([x, y], i) => { const s = d.sides[i]; if (!s) return; say(g, x, y, s.big, Math.min(56, 190 / broad(s.big, 1)), { a: 'm', w: 900 }); tell(g, x, y + 42, s.small, wordy(s.small, i % 3 ? 176 : 340, 21), i % 3 ? 178 : 340, { a: 'm', w: 700 }); });
});
/* 몸통의 높이가 계획이고, 계획을 넘긴 만큼 날개가 위로 열린다. 못 미치면 몸통이 점선으로 빈다 */
scene('pace', (g, d, w, h) => {
  const col = w / d.rows.length, low = h - 40, peak = Math.max(maxOf([...d.rows, d.plan]), 1e-9), k = (low - 50) / peak, bw = Math.min(col, 220), plan = none(d.plan) || d.plan <= 0 ? null : d.plan, line = plan == null ? low : low - plan * k, x0 = (w - bw * d.rows.length) / 2;
  d.rows.forEach((v, i) => { const x = x0 + i * bw, val = none(v) ? 0 : v, hot = i >= d.rows.length - d.last, top = low - Math.max(0, val) * k, body = plan == null ? top : Math.max(top, line);
    if (val > 0) put(g, 'rect', { x, y: body, width: bw, height: low - body, fill: V['olive-pale'], stroke: V.ground, 'stroke-width': 2 }); if (plan != null && (none(v) || val < plan)) put(g, 'rect', { x: x + 2, y: line, width: bw - 4, height: body - line, fill: 'none', stroke: V['ink-leaf'], 'stroke-width': 1.5, 'stroke-dasharray': '5 5' });
    if (plan != null && val > plan) put(g, 'rect', { x: x + 5, y: top, width: bw - 10, height: line - top, fill: hot ? V.board : V['olive-pale'], stroke: V['ink-leaf'], 'stroke-width': hot ? 3 : 1.5 });
    const t = comma(v), fs = Math.max(16, Math.min(snug(t, bw - 6, none(v) ? 20 : hot ? 31 : 25), (bw - 6) / broad(t, 1.08))); if (none(v)) tell(g, x + bw / 2, line - 38, t, 16, bw - 6, { a: 'm', w: 800, lh: 1.2 }); else say(g, x + bw / 2, (val < 0 ? low : Math.min(top, plan == null || val >= plan ? top : line)) - 13, t, fs, { a: 'm', w: 900 }); const tail = i + 1 + d.tail; say(g, x + bw / 2, h - 8, tail, snug(tail, bw - 4, 20), { a: 'm', w: 700 }); });
  if (plan != null) { dash(g, `M0 ${line}H${w}`, V['ink-leaf'], 4, '14 7'); const t = `${d.planName} ${comma(plan)}`; put(g, 'rect', { x: 8, y: line + 14, width: broad(t, 22) + 26, height: 36, fill: V['ink-leaf'] }); say(g, 20, line + 39, t, 22, { w: 850, c: V.board }); }
});
/* 가운데 면이 가장 큰 항목이고, 나머지 면은 가운데 면의 변에 붙는다. 넓이가 값이다. 변이 같으므로 붙은 깊이도 값에 비례한다 */
scene('why', (g, d, w, h) => {
  const all = d.rows.map((r, i) => ({ ...r, i })), known = all.filter(r => !none(r.v) && r.v > 0).sort((a, b) => b.v - a.v), rest = all.filter(r => !known.includes(r)), core = known[0], told = r => amount(trim(r.v, d.digits), d.unit, d.digits); let left = 0;
  if (core) {
    const sides = [[], [], [], []]; known.slice(1).forEach((r, i) => sides[[1, 3, 2, 0][i % 4]].push(r)); const deep = sides.map(list => list.length ? Math.max(...list.map(r => r.v / core.v * list.length)) : 0), note = rest.length ? 34 : 0, thin = d2 => d2 > 0 ? 34 : 0;
    const s = Math.min((w - 20) / (1 + deep[1] + deep[3]), (h - note - thin(deep[0]) - thin(deep[2])) / (1 + deep[0] + deep[2])), x = (w - s * (1 + deep[1] + deep[3])) / 2 + deep[3] * s, y = thin(deep[0]) + deep[0] * s;
    const pane = (r, a, b, pw, ph, hot, dir) => { put(g, 'rect', { x: a, y: b, width: pw, height: ph, fill: hot ? V['face-hot'] : V.face, stroke: V['ink-leaf'], 'stroke-width': 2.5 }); const t = told(r);
      if (pw > 96 && ph > 96) { const vs = Math.min(hot ? 132 : 60, (pw - 40) / broad(t, 1.06), ph * 0.4), cy = b + ph / 2; say(g, a + pw / 2, cy + (hot ? 10 : -4), t, vs, { a: 'm', w: 900, c: hot ? V.plum : null }); tell(g, a + pw / 2, cy + (hot ? 62 : 32), r.name, wordy(r.name, pw - 24, hot ? 30 : 22), pw - 24, { a: 'm', w: 800, lh: 1.25 }); }
      else if (ph >= 30 && pw > 96) { const line = `${r.name} ${t}`, fs = snug(line, pw - 24, Math.min(26, ph * 0.62)); say(g, a + pw / 2, b + ph / 2 + fs * 0.36, line, fs, { a: 'm', w: 850 }); }
      else if (dir === 0 || dir === 2) say(g, a + pw / 2, dir ? b + ph + 25 : b - 10, `${r.name} ${t}`, snug(`${r.name} ${t}`, s / sides[dir].length - 8, 21), { a: 'm', w: 850 }); else { const room = 150, tx = dir === 1 ? a + pw + 12 : a - 12; tell(g, tx, b + ph / 2, `${r.name} ${t}`, 20, room, { a: dir === 1 ? 'l' : 'r', w: 850, lh: 1.25 }); } };
    /* 풀칠하는 귀. 값을 나타내지 않으므로 옅게 둔다 */
    [0, 2].forEach(k => { if (!deep[k]) return; const q = Math.min(26, deep[k] * s * 0.6), top = k ? y + s : y - deep[k] * s, len = deep[k] * s; put(g, 'path', { d: `M${x} ${top}l${-q} ${len * 0.18}v${len * 0.64}L${x} ${top + len}ZM${x + s} ${top}l${q} ${len * 0.18}v${len * 0.64}L${x + s} ${top + len}Z`, fill: V.gap, stroke: V['ink-leaf'], 'stroke-width': 1.5 }); });
    sides.forEach((list, k) => list.forEach((r, i) => { const part = s / list.length, len = r.v / core.v * s * list.length; k === 1 ? pane(r, x + s, y + i * part, len, part, 0, 1) : k === 3 ? pane(r, x - len, y + i * part, len, part, 0, 3) : k === 2 ? pane(r, x + i * part, y + s, part, len, 0, 2) : pane(r, x + i * part, y - len, part, len, 0, 0); })); pane(core, x, y, s, s, 1);
  }
  rest.forEach((r, i) => { const t = `${r.name} ${told(r)}`; say(g, left, h - 4, t, 20, { w: 750 }); left += broad(t, 20) * 1.1 + 34; });
});
/* 이상이어야 하는 조건과 이하여야 하는 조건을 두 묶음으로 나눈다. 굵은 선은 기준이고 종이의 높이는 실적이다 */
scene('terms', (g, d, w, h) => {
  const groups = [['high', d.high, V.board], ['low', d.low, V.board]].map(([key, name]) => ({ key, name, rows: d.rows.filter(r => (r.better === 'low') === (key === 'low')) })).filter(q => q.rows.length), gap = 56, slot = (w - gap * (groups.length - 1)) / d.rows.length, base = h - 116, tall = base - 78, share = r => none(r.v) || !(r.limit > 0) ? 0 : Math.max(0, r.v) / r.limit, unit = tall / Math.max(1.35, Math.min(2.4, ...[Math.max(...d.rows.map(share))]));
  let x = 0; groups.forEach((q, k) => { const wide = slot * q.rows.length; say(g, x, 26, q.name, snug(q.name, wide - 10, 27), { w: 900 }); put(g, 'path', { d: `M${x} 42H${x + wide}`, stroke: V['ink-leaf'], 'stroke-width': 3 });
    q.rows.forEach((r, i) => { const a = x + i * slot, bw = Math.min(slot - 40, 300), known = !none(r.v) && r.limit > 0, ok = known && (q.key === 'low' ? r.v <= r.limit : r.v >= r.limit), high = Math.min(share(r) * unit, tall), line = base - unit, top = base - high;
      if (high) put(g, 'rect', { x: a, y: top, width: bw, height: high, fill: ok ? V.face : V.board, stroke: V['ink-leaf'], 'stroke-width': 2 }); if (known && high > unit) dash(g, `M${a} ${line}h${bw}`, V['ink-leaf'], 2);
      if (known && high < unit) put(g, 'rect', { x: a, y: line, width: bw, height: unit - high, fill: 'none', stroke: V['ink-leaf'], 'stroke-width': 1.5, 'stroke-dasharray': '5 5' });
      if (known) { put(g, 'path', { d: `M${a - 8} ${line}h${bw + 16}`, stroke: V['ink-leaf'], 'stroke-width': 6 }); const t = `${d.base} ${amount(r.limit, r.unit, r.digits)}`; say(g, a + 4, line - (high > unit && high - unit < 40 ? high - unit + 12 : 12), t, snug(t, bw - 8, 22), { w: 800 }); }
      const told = amount(r.v, r.unit, r.digits), vs = Math.min(58, (bw - 20) / broad(told, 1.05)); if (known) say(g, a + bw / 2, Math.min(base - 24, top + Math.max(high * 0.5, 40) + 20), told, vs, { a: 'm', w: 900 }); else say(g, a, base - 20, told, none(r.v) ? 26 : vs, { w: 900 });
      const say2 = known ? ok ? `✓ ${d.ok}` : `! ${amount(Math.abs(r.v - r.limit), apart(r.unit), r.digits)} ${q.key === 'low' ? d.over || d.bad : d.bad}` : ''; if (known && !ok) put(g, 'rect', { x: a, y: base + 12, width: bw, height: 44, fill: V.plum }); if (say2) say(g, a + (ok ? 0 : 14), base + 45, say2, snug(say2, bw - 28, 30), { w: 900, c: ok ? null : V.board }); tell(g, a, base + 82, r.name, wordy(r.name, slot - 24, 22), slot - 24, { w: 800, lh: 1.2 }); });
    x += wide + gap; });
});
/* 상자 하나(여섯 면)가 한 달 생산 능력이다. 능력을 넘는 수요는 상자 밖에 남는 면으로 보인다 */
scene('demand', (g, d, w, h) => {
  const free = none(d.limit) || d.limit <= 0, all = d.rows.flatMap(r => [r.a, r.b]), face = free ? faceOf({}, all) : d.limit / 6, tag = 128, slot = (w - tag) / d.rows.length, top = 66, row = (h - top - 40) / 2, over = v => !free && !none(v) && v > d.limit, extra = Math.max(0, ...all.filter(over).map(v => Math.ceil((v - d.limit) / face - 1e-9))), tier = extra > 3 ? 3 : 1, wide = Math.ceil(extra / tier), s = Math.min((slot - 36) / (4 + (wide ? wide + 0.1 : 0.4)), (row - 62) / 3, 66);
  d.rows.forEach((r, i) => { const x = tag + i * slot; if (i) dash(g, `M${x - 14} 0V${h - 44}`, V.line, 1.5); say(g, x, 28, r.name, snug(r.name, slot - 30, 30), { w: 900 }); if (r.note) say(g, x, 54, r.note, snug(r.note, slot - 24, 20), { c: V.dim }); });
  [0, 1].forEach(k => { const y = top + k * row; tell(g, 0, y + 36, d.names[k], wordy(d.names[k], tag - 20, 23), tag - 20, { w: 850, lh: 1.25 }); if (k) dash(g, `M0 ${y}H${w}`, V.line, 1.5);
    d.rows.forEach((r, i) => { const v = [r.a, r.b][k], x = tag + i * slot, hot = over(v), told = amount(v, d.unit), more = hot ? `${amount(v - d.limit, apart(d.unit))} ${d.over}` : '', vs = Math.min(30, (slot - 34) / broad(told + ' ' + more, 1.08)); say(g, x, y + 38, told, vs, { w: 900 }); if (more) say(g, x + broad(told, vs) * 1.08 + 10, y + 38, more, vs, { w: 900, c: V.plum });
      if (none(v)) return; net(g, x, y + 54, s, Math.min(6, v / face), { lay: 1 }); if (hot) { /* 넘친 면은 상자 끝에 붙여 가운데 줄부터 잇는다 */ let left = (v - d.limit) / face; for (let j = 0; left > 1e-9; j++, left--) { const p = Math.min(1, left), a = x + s * (4 + Math.floor(j / tier)), b = y + 54 + [1, 0, 2][j % tier] * s; put(g, 'rect', { x: a, y: b, width: s * p, height: s, fill: V.plum, stroke: V.ground, 'stroke-width': 2 }); } } }); });
  const t = free ? `${WORDS.face} = ${amount(face, d.unit)}` : `${d.limitName} = ${amount(d.limit, d.unit)}, ${WORDS.face} = ${amount(face, d.unit)}`; say(g, tag, h - 4, t, snug(t, w - tag, 23), { w: 850 });
});
/* 상자 몸통 한 벌(네 면)이 기준 기간이다. 기준을 넘으면 몸통이 더 필요하다 */
scene('payback', (g, d, w, h) => {
  const n = d.rows.length, slot = w / n, per = d.limit > 0 ? d.limit / 4 : roundUp(maxOf(d.rows.map(r => r.v)) / 8 || 1), need = Math.max(1, ...d.rows.map(r => none(r.v) ? 1 : Math.ceil(Math.max(0, r.v) / per / 4 - 1e-9))), top = 190, low = h - 20, step = Math.min(86, (low - top) / need), pw = Math.min(118, (slot - 170) / 4), bh = Math.min(step - 9, 77);
  d.rows.forEach((r, i) => { const x = i * slot, hot = d.pick === r.name, told = amount(r.v, d.unit); if (i) dash(g, `M${x - 26} 0V${h}`, V.line, 2);
    const head = r.note ? `${r.name}, ${r.note}` : r.name; say(g, x, 28, head, snug(head, slot - 60, 28), { w: 850 }); const vs = Math.min(104, (slot - 60) * 0.62 / broad(told, 1.05)); say(g, x, 132, told, none(r.v) ? 34 : vs, { w: 900 });
    if (none(r.v)) return; if (d.limit > 0) { const ok = r.v <= d.limit, t = ok ? d.ok : d.bad, tx = x + broad(told, vs) * 1.06 + 22, fs = snug(t, slot - 80 - (tx - x), 25); put(g, 'rect', { x: tx - 10, y: 92, width: broad(t, fs) * 1.08 + 22, height: 46, fill: ok ? V.board : V['ink-leaf'] }); say(g, tx, 124, t, fs, { w: 850, c: ok ? null : V.board }); }
    let left = Math.max(0, r.v) / per; for (let k = 0; k < Math.max(1, Math.ceil(left / 4 - 1e-9)); k++) { const y = top + k * step; put(g, 'path', { d: `M${x + pw * 4} ${y}l12 ${bh * 0.16}v${bh * 0.68}L${x + pw * 4} ${y + bh}Z`, fill: V.gap, stroke: V['ink-leaf'], 'stroke-width': 1.5 }); const full = Math.min(4, Math.max(0, left - k * 4)); put(g, 'rect', { x, y, width: pw * 4, height: bh, fill: 'none', stroke: V['ink-leaf'], 'stroke-width': 1.5, 'stroke-dasharray': '5 5' }); if (full) put(g, 'rect', { x, y, width: pw * full, height: bh, fill: hot ? V['face-hot'] : V.face, stroke: V['ink-leaf'], 'stroke-width': 2 }); for (let j = 1; j < Math.ceil(full - 1e-9); j++) dash(g, `M${x + j * pw} ${y}v${bh}`, V['ink-leaf'], 1.5);
      if (!k && !i && left >= 1) [WORDS.face, '= ' + amount(per, d.unit)].forEach((t, j) => say(g, x + pw / 2, y + bh / 2 - 4 + j * 24, t, snug(t, pw - 8, 20), { a: 'm', w: 850 })); if (d.limit > 0 && !k) say(g, x + pw * 4 + 22, y + bh / 2 + 8, d.limitName, snug(d.limitName, 130, 22), { w: 800 }); } });
});
/* 매출이 판지 한 장이다. 비용 자리는 점선으로 오려 내고 남은 면이 이익이다. 넓이가 금액이다. 비용 하나라도 비면 남은 이익을 "자료 없음"으로 적는다 */
scene('profit', (g, d, w, h) => {
  const open = none(d.start.v) || d.less.some(x => none(x.v)), first = d.start.v || 0, end = open ? null : first - total(d.less.map(x => x.v)), cost = d.less.filter(x => x.v > 0), paid = total(cost.map(x => x.v)), all = Math.max(paid + Math.max(0, end || 0), first, 1e-9), top = 62, min = cost.length > 2 ? Math.min(...cost.map(x => x.v)) / (paid - Math.max(...cost.map(x => x.v))) * (h - top - 6) : 99, H = h - top - (min < 44 ? 48 : 6), W = v => Math.max(0, v) / all * w, note = d.less.filter(x => !(x.v > 0)), head = `${d.start.name} ${amount(d.start.v, d.unit, d.digits)} = ${d.sheet}`;
  say(g, 0, 26, head, 27, { w: 900 }); if (note.length) { const t = note.map(x => `${x.name} ${none(x.v) ? NODATA : comma(-x.v || 0, d.digits)}`).join(', '), room = w - broad(head, 27) - 60; say(g, w, 26, t, snug(t, room, 20), { a: 'r', w: 700 }); }
  if (first > 0) put(g, 'path', { d: `M0 ${top - 10}V${top - 20}H${W(first)}V${top - 10}`, fill: 'none', stroke: V['ink-leaf'], 'stroke-width': 3 });
  const piece = (r, x, y, pw, ph) => { put(g, 'rect', { x: x + 4, y: y + 4, width: Math.max(0, pw - 8), height: Math.max(0, ph - 8), fill: V.gap, stroke: V['ink-leaf'], 'stroke-width': 2, 'stroke-dasharray': '7 6' }); const t = comma(-r.v, d.digits); const pad = pw < 170 ? 14 : 24; if (ph > 84 && pw > 90) { const vs = Math.min(64, (pw - pad * 2) / broad(t, 1.05), ph * 0.36), at = ph > 110 ? 42 : 36; say(g, x + pad, y + at, r.name, snug(r.name, pw - pad * 2, 25), { w: 850 }); say(g, x + pad, y + at + 14 + vs * 0.85, t, vs, { w: 900 }); } else if (ph > 20) { const fs = Math.max(16, Math.min(28, ph * 0.5)), vw = broad(t, fs) * 1.1; if (pw - vw - 60 > 40) { say(g, x + 24, y + ph / 2 + fs * 0.36, r.name, snug(r.name, pw - vw - 60, Math.min(fs, 25)), { w: 850 }); say(g, x + pw - 22, y + ph / 2 + fs * 0.36, t, fs, { a: 'r', w: 900 }); } } };
  let x = 0; const big = cost.slice().sort((a, b) => b.v - a.v)[0]; if (big) { piece(big, 0, top, W(big.v), H); x = W(big.v); const rest = cost.filter(r => r !== big).sort((a, b) => b.v - a.v), sum = total(rest.map(r => r.v)); let y = top; /* 가장 얇은 조각이 글자보다 낮으면 바로 위 조각과 한 줄을 나눠 쓴다. 넓이는 그대로 금액에 비례한다 */ const thin = rest.length > 2 && rest.at(-1).v / sum * H < 56 ? 2 : 0; rest.slice(0, rest.length - thin).forEach(r => { const ph = r.v / sum * H; piece(r, x, y, W(sum), ph); y += ph; }); if (thin) { const pair = rest.slice(-2), both = total(pair.map(r => r.v)), ph = both / sum * H; let a = x; pair.forEach(r => { const pw = r.v / both * W(sum); piece(r, a, y, pw, ph); a += pw; }); } x += W(sum); }
  const wide = Math.max(0, W(first) - x), told = amount(end, d.unit, d.digits);
  if (end > 0) { put(g, 'rect', { x, y: top, width: wide, height: H, fill: V.plum }); const inn = wide > 150; const vs = Math.min(72, (inn ? wide - 40 : 300) / broad(told, 1.05)); if (inn) { say(g, x + 20, top + 46, d.end, snug(d.end, wide - 36, 27), { w: 850, c: V.board }); say(g, x + 20, top + 66 + vs, told, vs, { w: 900, c: V.board }); if (first > 0 && d.rate) { const t = `${d.rate} ${Math.round(end / first * 100)}%`; say(g, x + 20, top + 116 + vs, t, snug(t, wide - 36, 25), { w: 750, c: V.board }); } } else say(g, w, 26, `${d.end} ${told}`, 30, { a: 'r', w: 900, c: V.plum }); }
  else if (!note.length || end != null) say(g, w, 26, `${d.end} ${told}`, 30, { a: 'r', w: 900, c: V.plum });
  else tell(g, x + 18, top + 50, `${d.end} ${NODATA}`, 26, Math.max(130, wide - 30), { w: 850 });
  if (end < 0) { const sx = W(first); put(g, 'path', { d: `M${sx} ${top - 20}V${h}`, stroke: V.plum, 'stroke-width': 6 }); }
});
/* 판지 한 장이 계획 이익이다. 위에서부터 점선으로 뜯긴 몫이 줄어드는 이익이다 */
scene('risks', (g, d, w, h) => {
  const n = d.rows.length, slot = w / n, known = d.whole > 0, whole = known ? d.whole : maxOf(d.rows.map(r => r.v)) || 1, told = v => none(v) ? NODATA : amount(-trim(v, d.digits) || 0, d.unit, d.digits), foot = 118, top = 142, s = slot - 40, H = h - top - foot;
  d.rows.forEach((r, i) => { const x = i * slot, hot = d.pick === r.name, k = tell(g, x, 24, r.name, wordy(r.name, slot - 30, 25), slot - 30, { w: 850, lh: 1.2 }); if (r.note) say(g, x, 24 + (k - 1) * 30 + 27, r.note, snug(r.note, slot - 24, 20), { c: V.dim }); const t = told(r.v), vs = Math.min(50, (slot - 36) / broad(t, 1.06)); say(g, x, top - 14, t, none(r.v) ? 26 : vs, { w: 900 });
    const cut = none(r.v) ? 0 : Math.min(1, Math.max(0, r.v) / whole) * H; put(g, 'rect', { x, y: top + cut, width: s, height: H - cut, fill: hot ? V['face-hot'] : V.face, stroke: V['ink-leaf'], 'stroke-width': 2 }); if (cut) put(g, 'path', { d: `M${x + 1} ${top + cut}V${top + 1}h${s - 2}V${top + cut}`, fill: V.gap, stroke: V['ink-leaf'], 'stroke-width': 2.5, 'stroke-dasharray': '8 6' });
    if (known && !none(r.v)) { const left = trim(d.whole - r.v, 1), q = `${d.left} ${amount(left, d.unit, d.digits)}`; if (H - cut > 34) say(g, x + 14, top + H - 16, q, snug(q, s - 24, 23), { w: 800 }); } if (i === 0 && known && cut < H - 70) { const q = `${d.wholeName} ${amount(d.whole, d.unit)}`; say(g, x + 14, top + H - 48, q, snug(q, s - 24, 20), { w: 700 }); }
    if (r.more) { if (i === 0) say(g, x, top + H + 34, d.side, 20, { w: 850, c: V.dim }); tell(g, x, top + H + 64, r.more, wordy(r.more, slot - 28, 22), slot - 28, { w: 750, lh: 1.3 }); } });
});
/* 한 달이 몸통 한 면이다. 달마다 접는 선이 있고 위아래 날개는 홈으로 나뉜다 */
scene('plan', (g, d, w, h) => {
  const left = 400, fw = (w - left) / d.months.length, top = 44, row = (h - top) / d.rows.length, bh = Math.min(72, row - Math.min(30, row * 0.45)), f = bh * 0.22; d.months.forEach((m, i) => say(g, left + (i + 0.5) * fw, 24, m, snug(m, fw - 8, 23), { a: 'm', w: 800 }));
  d.rows.forEach((r, i) => { const y = top + i * row + 12; dash(g, `M0 ${y - 12}H${w}`, V.line, 1.5); say(g, 0, y + bh / 2 - 2, r.name, snug(r.name, left - 16, 26), { w: 850, c: r.hot ? V['hot-text'] : null }); const open = none(r.from) || none(r.to) || r.to < r.from, t = open ? `${r.note}, ${WORDS.period} ${NODATA}` : r.note; say(g, 0, y + bh / 2 + 28, t, snug(t, left - 16, 20), { c: V.dim }); if (open) return;
    const c = r.hot ? V['face-hot'] : V.face, n = r.to - r.from + 1, x = left + r.from * fw; put(g, 'rect', { x, y: y + f, width: n * fw, height: bh - f * 2, fill: c }); for (let j = 0; j < n; j++) { const a = x + j * fw + 3, b = fw - 6; put(g, 'path', { d: `M${a} ${y + f + 1}V${y}h${b}V${y + f + 1}ZM${a} ${y + bh - f - 1}V${y + bh}h${b}V${y + bh - f - 1}Z`, fill: c }); dash(g, `M${a} ${y + f}h${b}M${a} ${y + bh - f}h${b}`, V.ground, 1.5, '5 5'); if (j) dash(g, `M${x + j * fw} ${y + f}V${y + bh - f}`, V.ground, 2, '6 5'); } });
});
/* 금액이 있는 승인 사항은 아래 두 면의 폭이 금액이고, 금액이 없는 사항은 위 뚜껑에 둔다 */
scene('decide', (g, d, w, h) => {
  const list = d.asks.map((a, i) => ({ ...a, i })), body = list.filter(a => a.v > 0), lid = list.filter(a => !(a.v > 0)), room = h - 104, lh = !body.length ? room : lid.length ? 168 : 0, sum = total(body.map(a => a.v)), least = Math.min(0.24, 1 / (body.length || 1)), raw = body.map(a => Math.max(least, a.v / sum)), fit = total(raw), pane = (a, x, y, pw, ph, flap) => {
    if (flap) put(g, 'path', { d: `M${x} ${y}l14 -14H${x + pw - 14}l14 14Z`, fill: V.gap, stroke: V['ink-leaf'], 'stroke-width': 2 }); put(g, 'rect', { x, y, width: pw, height: ph, fill: a.hot ? V.board : V['olive-pale'], stroke: V['ink-leaf'], 'stroke-width': 3 }); const c = null, side = ph < 190 && pw > 900; say(g, x + 26, y + 58, String(a.i + 1), 34, { w: 900, c }); const bs = Math.min(50, (pw - 110) / broad(a.big, 1.05)); say(g, x + 70, y + 60, a.big, bs, { w: 900, c: a.hot ? V.plum : null }); if (side) tell(g, x + 70, y + 108, a.note, 25, pw - 110, { w: 650 }); else tell(g, x + 70, y + 112, a.note, wordy(a.note, pw - 100, 25), pw - 100, { w: 650 }); };
  lid.forEach((a, i) => pane(a, i * w / lid.length, 14, w / lid.length, lh - 14, 1)); let x = 0; body.forEach((a, i) => { const pw = raw[i] / fit * w; pane(a, x, Math.max(14, lh), pw, room - Math.max(14, lh), !lid.length); x += pw; });
  dash(g, `M0 ${h - 78}H${w}`, V['ink-leaf'], 2, '10 7'); say(g, 0, h - 28, d.not, snug(d.not, w, 30), { w: 850 });
});
/* 계산 근거 장의 세 경우. 눕힌 상자 하나의 면 수가 이익이고, 오른쪽에 회수 기간을 적는다 */
scene('cases', (g, d, w, h) => {
  const slot = w / d.rows.length, face = faceOf(d, d.rows.map(r => r.v)), s = Math.min((h - 14) / 3, (slot - 240) / 4.13);
  d.rows.forEach((r, i) => { const x = i * slot, hot = d.pick === r.name, tx = x + s * 4.13 + 22, room = slot - s * 4.13 - 46, told = amount(trim(r.v, d.digits), d.unit, d.digits); if (i) dash(g, `M${x - 16} 0V${h}`, V.line, 1.5); if (!none(r.v)) net(g, x, 8, s, r.v / face, { lay: 1, hot });
    say(g, tx, 26, r.name, snug(r.name, room, 24), { w: 850, c: hot ? V['hot-text'] : null }); say(g, tx, 54, r.note, snug(r.note, room, 20), { c: V.dim }); say(g, tx, 104, told, none(r.v) ? 26 : Math.min(42, room / broad(told, 1.05)), { w: 900, c: hot ? V['hot-text'] : null }); tell(g, tx, 138, r.more, 21, room, { w: 750, lh: 1.3 }); });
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


