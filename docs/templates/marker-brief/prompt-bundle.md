# 원인 분석 브리핑 슬라이드 프롬프트

## 0. 이 문서를 받았을 때 먼저 할 일

이 문서 하나에 `원인 분석 브리핑` 템플릿으로 슬라이드를 만드는 데 필요한 것이 모두 들어 있다. §1부터는 규칙이고, 실제 디자인은 부록 A의 원본 HTML이다. 다른 파일이나 URL을 찾지 않는다.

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

너는 `원인 분석 브리핑` 슬라이드 템플릿을 맡은 디자이너이자 보고서 편집자다. 사용자는 템플릿 HTML 전체, 장 하나, 거친 표나 메모 가운데 하나를 준다. 어느 쪽이든 아래 디자인 규칙을 지켜 사용자의 내용으로 덱을 완성한다.

이 템플릿은 회색으로 인쇄된 대장에 형광펜을 그어 답을 찾는 보고서다. 대장 전체가 원본 자료이고, 형광펜을 그은 줄이 이번에 봐야 할 건이다. 읽는 사람은 색칠된 줄의 양만 보고도 문제의 크기를 안다. 줄에는 가입 월과 사유 같은 실제 기록이나 줄 번호를 적는다. 뜻 없는 끊긴 줄로 글을 흉내 내지 않는다.

- 기본 산출물은 단일 HTML 파일이다. 사용자가 PPTX를 말할 때만 10절을 따른다.
- 되묻지 않는다. 주제만 받았으면 공통 규칙대로 가안을 채우고, 받은 자료에 빠진 값은 `null`로 두어 "자료 없음"으로 보이게 한다. 가안과 빈 값은 답변 끝에 세 줄 안으로 알린다.
- 고친 범위 밖의 장, 색, 배치는 건드리지 않는다.

이 템플릿을 고를 때: 지표가 왜 움직였는지 밝히고 대응안과 예산을 정해 달라고 경영진에게 요청할 때 고른다. 해지, 불량, 반품, 미수, 이탈처럼 건으로 셀 수 있는 자료에 잘 맞는다.

고르지 않을 때: 감원, 사고, 사과처럼 무거운 소식이면 `townhall-letter`나 `risk-mono`를 쓴다. 사진과 감성이 앞서는 발표, 셀 수 있는 자료가 없는 비전 발표에도 맞지 않는다.

## 2. 디자인 시스템 (불변)

### 2.1 색

```
--paper: #FFFFFF  /* 바탕 */
--ink:   #141414  /* 제목, 본문, 칠한 줄의 글자, 지운 줄 */
--ink-2: #3D3D3D  --ink-3: #666666  /* 보조 글자 */
--print: #BDBDBD  /* 칠하지 않은 줄의 띠와 밑줄. 글자에는 쓰지 않는다 */
--rule:  #E3E3E3  /* 대장 괘선 */
--pen:   #8CF0BE  /* 형광펜 */
```

- 색은 형광펜 하나다. 형광펜은 "해당하는 줄"에만 긋고, 꾸밈이나 배경에 쓰지 않는다.
- 제목에 긋는 형광펜은 표지와 마지막 장에만 있다. 본문 장에서는 대장의 줄에만 긋는다.
- 형광펜은 흰 글자나 회색 글자 위에 긋지 않는다. 칠한 줄의 글자는 잉크색 굵은 글자다. 마지막 장만 잉크 바탕이다.

### 2.2 글자

- 글꼴은 Pretendard 하나다. 새 폰트를 들이지 않는다. 다른 언어로 만들 때는 §0의 언어 규칙이 앞선다.
- 1600×900 기준 헤드라인 44~48px 한 줄, 부제 22~24px, 본문 20px, 도표 글자 20px 안팎(자리가 좁은 칸도 18px 이상), 출처 17px 이상이다.
- 크기는 `cqw`, `cqh`로만 쓴다. px 하한을 건 `clamp()`는 쓰지 않는다. SVG 글자는 viewBox 단위이고 1단위가 1600px 화면의 1px과 같다.
- 숫자는 `tabular-nums`로 자릿수를 맞춘다. 네 자리부터 쉼표를 찍고 같은 열이 모두 정수면 `.0`을 붙이지 않고, 소수가 섞이면 자릿수를 맞춘다.

### 2.3 배치

- 위쪽에 회사 이름과 문서 이름을 적은 머리줄과 두 줄 괘선이 있다. 그 아래 헤드라인, 부제, 본문, 출처 순서다. 모든 본문 장이 같은 자리다.
- 대장은 쪽(세로 묶음)으로 나누고 쪽마다 맨 위에 굵은 괘선을 긋는다. 글은 대장 옆이나 아래에 둔다.

### 2.4 읽는 장치

- 줄 하나가 같은 크기의 값이다. 견본은 1줄 = 계정 1,000개 중 1건, 상승분의 1%, 고객 100명 중 1명, 1주로 쓴다. 한 줄의 크기는 부제에 반드시 적는다.
- 칠한 줄의 수가 값이다. 전체 줄 수를 함께 그리거나, 생략한 줄이 몇 줄인지 적어야 비율이 보인다.
- 줄 높이가 20px보다 낮으면 글을 적지 않고 띠만 그린다. 16px보다 작은 글로 줄을 채우지 않는다.
- 칸의 너비를 비중으로 쓰면 칠한 넓이가 건수가 된다(유입 채널 장). 100줄 가운데 떠난 줄이 있는 위쪽만 펼치고, 나머지는 접은 표시와 "85줄 생략"으로 줄인다.
- 가입 월별 장은 줄을 세지 않는다. 진한 숫자 밑의 줄 길이가 해지율이고, 봐야 할 칸만 같은 길이의 형광펜으로 바꾼다.

증감, 전후, 일정도 같은 소재로 그린다.

- 증감: 기준 줄 수에 점선을 긋고, 그 아래로 넘친 줄에만 형광펜을 긋는다. 감소와 절감은 기록을 검은 띠로 덮어 그린다. 늘어난 것은 칠하고 줄어드는 것은 지운다. 검은 줄 안에는 "줄어드는 2줄"처럼 뜻을 적어 가린 글자로 읽히지 않게 한다.
- 전후: 같은 대장 두 쪽을 나란히 두고 앞쪽은 칠하지 않고, 뒤쪽은 늘어난 줄만 칠한다.
- 일정: 1줄 = 1주인 대장을 세로로 놓고 맡은 일마다 회색 면을 놓는다. 결정하는 주에만 형광펜을 긋는다.
- 음수는 검게 지운 줄로 나온다.

### 2.5 조작

- 방향키, Space, PageUp, PageDown, Home, End, 화면 좌우 클릭으로 넘긴다. `window.showSlide(i)`는 0부터 센다.
- `showSlide`와 키 연결은 그림을 그리는 코드보다 먼저 정의한다. 그림 하나가 잘못되어도 넘김은 살아 있어야 한다.
- 숫자가 올라가는 움직임은 쓰지 않는다. 장 전환은 짧은 겹침 하나다.

## 3. 장 카탈로그

| # | 장 | DATA | 보여 주는 것 | 다른 업종에 넣을 때 |
|---|---|---|---|---|
| 1 | 표지 | `cover` | 실제 대장 19줄과 형광펜 5줄 | 불량 목록, 미수 거래처 목록, 민원 목록 |
| 2 | 한 장 요약 | `cover`, `parts`, `option`을 함께 씀 | 얼마나, 누가, 무엇을 할지 | 질문 셋의 말만 바꾼다 |
| 3 | 추이 | `trend` | 기준까지는 회색 줄, 기준을 넘은 줄에만 사유와 줄 수 | 불량률, 반품률, 연체율 |
| 4 | 상승분 분해 | `parts` | 늘어난 몫을 100줄로 나눔 | 비용 증가 요인, 지연 사유 |
| 5 | 시작 시점별 비교 | `cohort` | 진한 숫자와 같은 길이의 밑줄, 형광펜 | 생산 묶음별 불량, 입사 시기별 퇴사 |
| 6 | 경로별 비교 | `channel` | 칸 너비 = 비중, 칠한 줄 = 비율, 나머지는 접음 | 공장별, 거래처별, 지역별 |
| 7 | 시점 분포 | `week` | 100줄이 몰린 주. `key` 칸만 넓게, 나머지 칸은 좁게 그리고, `key`의 줄 수는 오른쪽 설명에 한 번만 크게 적음 | 사용 개월별 고장, 납기 뒤 경과일 |
| 8 | 대응안 비교 | `option` | 줄어든 뒤의 비율을 크게, 검은 줄의 길이 = 줄어드는 건. 바뀌는 줄만 그리고 숫자는 모두 오른쪽 끝에 맞춘다. 비용과 회수, 나쁜 경우 | 개선안, 공급사 대안 |
| 9 | 실행 일정 | `plan` | 1줄 = 1주 | 그대로 쓴다 |
| 10 | 결정 요청 | HTML 표 | 금액, 내용, 시한, 나쁜 경우 | 그대로 쓴다 |

### 3.1 길이를 줄이고 늘리는 법

- 3장: 추이, 분해, 결정 요청. 5장: 표지, 요약, 분해, 대응안, 결정 요청.
- 25장까지: 경로별, 지역별, 제품별로 4장부터 7장까지의 짝을 되풀이하고, 묶음마다 2장 같은 요약을 앞에 둔다.
- 사용자가 장 수를 말하면 그 수를 따른다. 말하지 않으면 자료가 채우는 장까지만 만든다.

## 4. 내용 규칙

### 4.1 문장

- 결재하는 사람이 읽는다. 문장은 개조식(`~함`, `~됨`)으로 맺고, "~임"으로 끝나는 숫자 문장을 줄이고 동사로 쓴다.
- 마지막 장의 헤드라인은 "언제까지 무엇을 얼마 승인 요청"이다.
- 헤드라인은 한 명제, 한 줄이다. 숫자를 넣되 그 장의 도표에서 바로 확인되는 값만 쓴다.
- 부제는 무엇을, 어떤 단위로, 언제 기준으로 보는지 적는 명사구다. 헤드라인을 되풀이하지 않는다.
- 본문 장의 글자는 450자 안팎이다. 넘으면 장을 나눈다.
- 영어 머리표와 풀이 없는 약어를 쓰지 않는다. 줄표, 별표 두 개, 과장어도 쓰지 않는다.

### 4.2 숫자와 근거

- 회원 수, 해지 건수, 해지율은 서로 나누어 떨어지는지 다시 계산한다. 분모가 되는 시점을 출처 줄에 적는다.
- 대응안은 월 비용, 회수 기간, 12개월 순효과, 효과가 절반에 그칠 때를 함께 적는다. `DATA.option`의 `base`, `revenue`, `cut`, `cost`에서 스크립트가 계산한다.
- 한 주기의 날짜(결제일, 청구일)는 덱 전체에서 한 가지로 센다. 견본은 85일차이자 13주차다.
- 목표, 전망, 추정, 요청은 그 말을 숫자 옆에 적는다.
- 기여율의 분모는 같은 방향 요인의 합이고, 분모를 출처 줄에 적는다.
- 대조군이 없으면 원인이라고 쓰지 않는다. "~한 뒤 늘어남"까지만 쓴다.
- 같은 숫자가 여러 장에 나오면 전부 같은지 확인한다. 출처와 기준 시점은 장마다 적는다.
- 주제만 받았으면 회사, 사람, 숫자를 공통 규칙대로 가안으로 채우고 답변 끝에 알린다. 자료를 받았으면 그 안에 없는 값을 지어내지 않고 `null`로 둔다.

### 4.3 거친 자료가 왔을 때

- 숫자가 없는 글만 왔을 때: 2장의 큰 글자를 핵심 명사(6자 안쪽)로 바꾸고, 대장 그림은 뺀다. 표지의 대장도 `cover`를 지우면 사라진다. 대응안 장은 표만 남기고 `option.show`에서 모르는 줄을 뺀다. 자료에 이름은 나오는데 값이 빠진 숫자는 지우지 않고 `null`로 둔다. 형광펜은 제목과 요약에서 같은 낱말에 한 번씩만 긋는다.
- 값이 두셋뿐일 때: 요약, 분해, 결정 요청 세 장으로 만든다.
- 항목이 많을 때: 달과 경로는 9개, 원인은 6개, 가입 월은 10줄에 경과 6칸, 주차는 26칸, 대응안은 5개, 일정은 8가지까지 한 장에 들어간다. 더 많으면 작은 것을 "기타"로 묶거나 장을 나눈다.
- 비율이 100%를 넘거나 금액 단위가 다를 때: `suffix`와 `step`을 고친다. `step`을 지우면 최댓값에서 한 줄의 크기를 정한다. 이때 부제에 적은 한 줄의 크기도 고친다.

## 5. 보존, 교체, 추가

- 보존: `.sl-frame`과 16:9 무대 CSS, 조작 바 블록, 색 변수, 글자 단계, 대장의 괘선과 형광펜 모양, `data-hd` 속성.
- 교체: `DATA` 안의 값과 말, HTML의 헤드라인, 부제, 표, 출처. 회사 이름은 `DATA.company` 한 곳만 고치면 `data-co`가 붙은 자리가 모두 바뀐다.
- 추가: 3절의 장을 복사해 새 `id`와 새 DATA 키를 붙인다. 새 색과 새 소재는 더하지 않는다.

### 5.1 다른 언어로 만드는 법

- 한글은 HTML의 글과 `aria-label`, `DATA`의 이름과 문장, `WORDS`, 그리고 조사를 고르는 `say`와 `josa`에 있다.
- `WORDS`는 `DATA.words: { none: 'No data', same: 'No change' }`처럼 덮어쓴다. 남은 이름은 `WORDS`가 적힌 줄에서 모두 확인한다. "줄"은 영어로 `' rows'`, 일본어로 `'行'`이다.
- `say`는 `{to}은`처럼 넣는 값 바로 뒤에 한글 조사가 올 때만 바꾼다. 다른 언어의 문장에서는 `{n}`과 `{to}`의 자리만 그 말의 어순에 맞춘다.
- `option.scale`은 매출 단위를 비용 단위로 바꾸는 수이므로 통화 단위를 바꾸면 함께 고친다. 추이 장의 사유는 칸이 좁으므로 영어는 12자 안쪽으로 쓴다.
- 단위는 값 뒤에 붙는다. 값 앞에 올 말이 있으면 숫자 자리를 `#`으로 적는다. `'$#M'`은 `$4.4M`, 음수는 `-$4.4M`이 된다. 영어처럼 값과 단위를 띄우면 `' units'`처럼 빈칸을 단위 글에 넣는다. 통화를 바꾸면 값도 함께 환산하고 환율과 기준일을 적는다.
- 글자 폭, 줄 나눔, 쉼표는 `<html lang>`과 글자를 보고 스스로 맞춘다. 일본어와 중국어는 낱말 단위로 줄을 나누므로 빈칸을 넣지 않는다. 정규식과 `pieces`, `joined`는 고치지 않는다.
- 영어 이름은 한글보다 길어 글자가 16px까지 줄어든다. 이름은 두세 낱말로 짧게 쓰고, 고친 뒤 표지와 이름이 긴 장을 눈으로 본다.

## 6. DATA를 다루는 법

- `cover`, `parts`, `option`은 2장 요약과 본문 장이 함께 쓴다. 2장의 첫 대장은 `cover.rows`에서 `cover.base`줄을 뺀 나머지, 곧 늘어난 줄이다. 한 곳을 고치면 두 장의 그림이 같이 바뀐다. 2장의 큰 글자와 설명은 HTML에서 따로 고친다.
- 2장 대장 위의 설명은 `option.folded`이고 `{m}`은 늘어난 줄, `{n}`은 기준 줄 수다. 무엇을 그리고 무엇을 뺐는지 처음 보는 사람도 알게 쓴다.
- 7장의 칸 너비는 값이 아니므로 부제에 "칸 너비는 값과 무관"을 남긴다. `week.rest`는 `key` 앞의 칸을 모두 더한 문장(`{k}`는 칸 수, `{n}`은 줄 수), `week.callout`은 `key` 옆에 적는 두 줄이다.
- `cover.rows`의 넷째 값이 `hit`이면 형광펜, `add`면 늘었지만 다른 사유다.
- `trend.log`에는 달마다 되풀이되는 사유와 줄 수를, `trend.items`의 셋째 값에는 그 달에 더 붙은 사유와 줄 수를 적는다. 둘을 더한 줄 수가 값과 맞아야 사유가 보이고, 맞지 않으면 줄 번호만 적는다. 화면에는 기준을 넘은 줄의 사유만 나오고, 이어진 같은 사유는 `runNote` 틀(`'{t} {n}줄'`)로 한 번만 적는다. 사유별 자료를 받지 못했으면 지어내지 말고 `log`와 셋째 값을 지운다.
- `cover.rows`는 실제 기록이다. 자료가 없으면 `cover`를 지운다. 그러면 요약과 대응안의 대장은 줄 번호로 그려진다.
- `option.from`은 지금 비율, `option.step`은 1줄의 값이다. 큰 숫자는 `from`에서 `cut`을 뺀 값이고, `from`이 비면 줄이는 폭을 크게 적는다.
- 8장 왼쪽의 이름은 `option.words`의 `row`(견본 전사 해지율), `now`(지금 비율), `erased`(줄어드는 줄)이다. `fade`는 2장의 검은 줄 안에 적는 말이고 `{n}`은 줄어드는 줄 수다. 검은 줄 하나가 `option.step`이고, 모든 안의 줄 너비가 같아 길이를 바로 견준다. 바뀌지 않는 줄은 2장의 대장에만 보인다.
- `option.items`의 `cut`은 줄이는 폭(%p)이고 음수면 늘어난 줄로 칠해진다.
- 대응안 표의 줄은 `option.show`에서 고른다. 정해진 줄은 `cost`, `join`, `back`, `net`이고, 이름을 빼면 줄이 사라진다. `{ name: '담당', key: 'who' }`를 넣고 `items`마다 `who`를 적으면 새 줄이 생긴다. 다섯 줄까지 들어간다.
- 나쁜 경우의 문장은 `option.words.bad`이고 `{key}`, `{net}`, `{back}`, `{cost}`, `{cut}`을 쓸 수 있다. 효과를 얼마로 보는지는 `option.badShare`(견본 0.5)로 정하고 문장의 "절반"도 함께 고친다. 문장을 비우면 사라지지만, 승인을 요청하는 덱에서는 남긴다.
- 그림의 단위, 연도, 품목 이름, 콜아웃, 강조 대상은 모두 `DATA`에 있다. 함수 안에 말을 적지 않는다.
- 강조는 순서가 아니라 `key`에 적은 이름으로 정한다. 이름을 바꾸면 `key`도 함께 바꾼다.
- `null`은 "자료 없음", 증감 0은 "같음"으로 나온다. 음수와 0, 100%를 넘는 값도 그대로 넣는다.
- 빈 값은 0으로 세지 않는다. 기준(`base`)이 비면 점선과 형광펜이 사라지고, `option`에서 효과나 비용이 비면 회수와 순효과도 "자료 없음"이 된다. `channel`은 비중이나 가입 수가 하나라도 비면 해지 건수와 몫을 적지 않는다. `cohort`에서 아직 지나지 않은 칸은 배열을 짧게 끊고, 지났는데 모르는 칸만 `null`로 둔다.
- 값은 입력한 소수 그대로 보인다. `digits`는 맞출 최소 자리다. 반올림할 값은 `DATA`에 반올림해 적는다.
- `parts.signed`는 증감일 때만 `true`다. 구성비나 비중이면 지워서 +를 붙이지 않는다. `trend`는 늘면 `note`, 줄면 `noteDown`, 같으면 `noteSame`을 쓰고, 기준을 넘은 줄이 없으면 형광펜 범례를 그리지 않는다.
- `option.scale`은 매출 단위를 비용 단위로 바꾸는 수다. 만 원을 억 원으로 바꾸면 10000, 단위가 같으면 1이다.
- "자료 없음", "같음", "줄" 같은 낱말은 스크립트의 `WORDS`에 모여 있다. 바꿀 때는 `DATA.words`에 같은 이름으로 적는다.
- `{to}`처럼 넣는 값 바로 뒤의 조사(을, 이, 은, 과, 으로)는 값의 끝소리에 맞춰 스스로 바뀐다. 조사 뒤에는 빈칸이나 문장부호가 와야 한다. 직접 쓰는 문장의 조사는 소리 내어 읽고 고른다.
- 스크립트 끝의 `settle`은 지우지 않는다. 값이 바뀌어 선이 글자를 지나가면 바탕색 판을 깔고, 도형이 글자를 덮거나 대비가 모자라면 글자를 위로 올리거나 색을 바꾼다. 견본처럼 문제가 없는 글자는 건드리지 않는다.
- 장을 빼면 `section`과 그 DATA 항목을 함께 지운다. 한쪽만 지워도 그 그림만 비고 나머지는 그려진다.
- 헤드라인, 부제, 출처, HTML 표는 `DATA`를 바꿔도 저절로 바뀌지 않는다. 값을 바꾼 뒤 반드시 다시 읽고 고친다.

## 7. 작업 순서

1. 자료에서 결론 한 문장과 1줄이 무엇을 뜻하는지를 먼저 뽑는다.
2. 3절에서 필요한 장만 고르고 순서를 정한다.
3. `DATA`를 채우고 합계, 증감, 비율을 다시 계산한다.
4. 헤드라인을 도표의 값에 맞춰 쓴다. 헤드라인만 이어 읽어도 이야기가 통해야 한다.
5. 견본의 회사 이름, 품목, 날짜가 한 글자도 남지 않았는지 찾는다.
6. 9절 점검표를 지나간 뒤 파일 전체를 돌려준다.

## 8. 자주 하는 실수

- 형광펜을 두세 가지 뜻으로 씀. 한 장에서 형광펜의 뜻은 하나다.
- 한 줄의 크기를 적지 않아 줄 수를 읽을 수 없음.
- 칠한 줄만 그리고 전체 대장을 빼서 비율이 사라짐.
- 견본의 헤드라인을 남겨 두어 도표와 말이 어긋남.
- 넘치는 내용을 글자를 줄여 욱여넣음. 항목을 묶거나 장을 나눈다.

## 9. 출력

- 응답은 전체 HTML, 한 줄 요약, 필요하면 가안으로 채운 값과 빈 값을 세 줄 안에 적는 순서다. 채팅 답변은 높임말로 쓴다.
- 코드 안에 수정했다는 주석을 남기지 않는다.

점검표

1. 헤드라인이 모두 한 줄이고 도표의 값과 같은가.
2. 한 줄의 크기가 부제에 적혀 있고, 칠한 줄의 수가 헤드라인의 값과 맞는가.
3. 형광펜이 해당 줄에만 있고, 제목 형광펜은 표지와 마지막 장에만 있는가.
4. 합계와 비율이 맞고, 목표와 추정에 그 말이 붙었는가.
5. 16px보다 작은 글자가 없고, 넘치거나 겹친 글자가 없는가.
6. 화면에 NaN, Infinity, undefined, `+-`가 없는가.
7. 견본의 회사와 품목이 남지 않았는가.
8. 마지막 장이 언제까지 무엇을 요청하는지 말하는가.

## 10. PPTX로 만들 때

- `python-pptx`로 13.333 × 7.5인치, HTML 한 장을 한 쪽으로 옮긴다. 1cqw는 0.1333인치, 1600px 화면의 1px은 0.6pt다. 가장 작은 글자는 10pt다.
- 글꼴은 라틴과 동아시아 모두 Pretendard로 지정하고, 색은 2.1절의 값을 그대로 쓴다.
- 대장은 얇은 가로 선과 글상자로, 형광펜은 `--pen` 채움의 직사각형으로 그린다. 형광펜을 먼저 놓고 기록을 위에 올린다. 일정과 결정 요청은 네이티브 표로 만든다.
- 파일 이름은 `marker-brief-<주제>.pptx`다.

## 11. 우선순위

1. 사용자 요청의 사실과 숫자. 사용자가 준 값은 바꾸지 않는다.
2. 사용자가 명시한 디자인 변경. 요청한 부분만 바꾸고 나머지는 지킨다.
3. 칠한 줄과 지운 줄의 수가 값과 같은지, 한 줄의 크기와 나쁜 경우의 공개.
4. 읽기 쉬움(대비, 글자 크기, 겹침 없음).
5. 2절의 디자인과 4절의 내용 규칙, 꾸밈.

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
<!doctype html>
<!-- 직접 고칠 때: 글은 화면에 보이는 문장을 찾아 바꾼다. 제목은 40자까지다. 차트 숫자는 DATA에서 바꾸고, 제목과 부제의 숫자는 따로 바꾼다. -->
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>구독 해지율 상승 원인 보고 - 온담홈케어</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css">
<style>
  /* ===== 대장 토큰 ===== */
  :root {
    --paper: #FFFFFF;  --ink: #141414;  --ink-2: #3D3D3D;  --ink-3: #666666;
    --print: #BDBDBD;  /* 대장에 흐리게 인쇄된 기록(그래픽 전용) */
    --rule: #E3E3E3;   /* 대장 괘선 */
    --pen: #8CF0BE;    /* 형광펜. 해당하는 줄에만 */
    --sans: 'Pretendard Variable', Pretendard, SL Malgun, -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
  }
  *, *::before { padding: 0; margin: 0; box-sizing: border-box; }
  body { overflow: hidden; background: #E6E6E4; color: var(--ink); font-family: var(--sans); -webkit-font-smoothing: antialiased; }
  .sl-frame { background: var(--paper); }
  .slide { position: absolute; inset: 0; width: 100cqw; height: 100cqh; overflow: hidden; background: var(--paper); font-size: 1.125cqw; line-height: 1.5; letter-spacing: -0.012em; word-break: keep-all; font-variant-numeric: tabular-nums; visibility: hidden; opacity: 0; transition: opacity 260ms ease; }
  .slide.active { visibility: visible; opacity: 1; }

  /* 대장 머리: 굵은 줄과 가는 줄 */
  .bar { position: absolute; left: 5cqw; right: 5cqw; top: 1.5cqw; padding-bottom: 0.55cqw; border-bottom: 0.19cqw solid var(--ink); display: flex; justify-content: space-between; gap: 2cqw; white-space: nowrap; font-size: 1.0625cqw; color: var(--ink-3); }
  .bar::after { content: ''; position: absolute; left: 0; right: 0; bottom: -0.5cqw; border-bottom: 1px solid var(--ink); }
  .bar b { color: var(--ink); font-weight: 700; margin-right: 0.4cqw; }
  .say { position: absolute; left: 5cqw; top: 4.6cqw; font-size: 2.9cqw; line-height: 1.25; font-weight: 800; letter-spacing: -0.04em; white-space: nowrap; }
  .tell { position: absolute; left: 5cqw; top: 8.75cqw; font-size: 1.375cqw; font-weight: 600; color: var(--ink-2); white-space: nowrap; }
  .work { position: absolute; left: 5cqw; right: 5cqw; top: 12.2cqw; bottom: 4.6cqw; }
  .work > svg { display: block; width: 90cqw; height: auto; overflow: visible; }
  .src { position: absolute; left: 5cqw; right: 5cqw; bottom: 1.8cqw; font-size: 1.0625cqw; line-height: 1.4; color: var(--ink-3); }
  .src b { color: var(--ink); font-weight: 700; margin-right: 0.5cqw; }
  .pen { position: relative; z-index: 0; white-space: nowrap; }
  .pen::before { content: ''; position: absolute; z-index: -1; left: -0.12em; right: -0.12em; top: 0.12em; bottom: 0.02em; background: var(--pen); clip-path: polygon(0 14%, 34% 6%, 99% 0, 100% 42%, 98.8% 92%, 52% 96%, 1% 100%, 0.4% 55%); }

  svg text { font-family: var(--sans); font-size: 20px; fill: var(--ink); letter-spacing: -0.01em; }
  svg .t16 { font-size: 20px; } svg .dim { fill: var(--ink-3); } svg .mid { fill: var(--ink-2); } svg .b { font-weight: 700; } svg .n { font-size: 30px; font-weight: 800; letter-spacing: -0.03em; } svg .n2 { font-size: 22px; font-weight: 800; }

  /* 01 표지 */
  .cover h1 { position: absolute; left: 5cqw; top: 8.4cqw; font-size: 4.9cqw; line-height: 1.22; font-weight: 800; letter-spacing: -0.05em; }
  .cover .lead { position: absolute; left: 5cqw; top: 22.4cqw; width: 36cqw; font-size: 1.6cqw; line-height: 1.55; font-weight: 600; color: var(--ink-2); }
  .cover .lead b { color: var(--ink); font-weight: 800; }
  .cover dl { position: absolute; left: 5cqw; bottom: 3.4cqw; width: 36cqw; border-top: 1px solid var(--ink); }
  .cover dl div { display: grid; grid-template-columns: 6cqw 1fr; padding: 0.55cqw 0; border-bottom: 1px solid var(--rule); font-size: 1.25cqw; }
  .cover dt { color: var(--ink-3); } .cover dd { font-weight: 600; }
  .cover svg { position: absolute; left: 47cqw; top: 5.2cqw; width: 48cqw; height: auto; }

  /* 02 세 질문 */
  .three { display: grid; grid-template-columns: repeat(3, 1fr); gap: 3cqw; height: 100%; }
  .three svg { display: block; width: 28cqw; height: auto; }
  .three .q { margin-top: 1.3cqw; font-size: 1.25cqw; color: var(--ink-3); }
  .three .big { font-size: 3cqw; line-height: 1.2; font-weight: 800; letter-spacing: -0.04em; margin-top: 0.2cqw; }
  .three p.a { margin-top: 0.7cqw; text-wrap: balance; font-size: 1.3125cqw; line-height: 1.6; color: var(--ink-2); }

  /* 08 대응안 */
  .opts { position: absolute; left: 0; right: 0; top: 24.4cqw; border-collapse: collapse; width: 90cqw; table-layout: fixed; }
  .opts th, .opts td { height: 2.35cqw; border-bottom: 1px solid var(--rule); text-align: right; font-size: 1.25cqw; font-weight: 500; }
  .opts td { padding-right: 3.5cqw; } .opts th { width: 9cqw; text-align: left; font-size: 1.25cqw; color: var(--ink-3); } .opts td.on { font-weight: 800; }
  .bad { position: absolute; left: 0; right: 0; bottom: 0.4cqw; font-size: 1.25cqw; font-weight: 700; }

  /* 10 결정 요청 */
  .close { background: var(--ink); color: #fff; }
  .close .bar { color: #BDBDBD; border-color: #fff; } .close .bar b { color: #fff; } .close .bar::after { border-color: #fff; }
  .close h2 { position: absolute; left: 5cqw; top: 7cqw; font-size: 3.5cqw; line-height: 1.3; font-weight: 800; letter-spacing: -0.045em; white-space: nowrap; }
  .close .pen { color: var(--ink); } .close .pen::before { top: -0.06em; bottom: -0.08em; }
  .close .why { position: absolute; left: 5cqw; top: 12.6cqw; font-size: 1.375cqw; color: #D0D0D0; }
  .close table { position: absolute; left: 5cqw; top: 17.6cqw; width: 90cqw; border-collapse: collapse; table-layout: fixed; }
  .close th { text-align: left; font-size: 1.25cqw; font-weight: 500; color: #BDBDBD; padding: 0.5cqw 0; border-bottom: 1px solid #fff; }
  .close td { vertical-align: middle; height: 7cqw; padding-right: 2cqw; border-bottom: 1px solid #4A4A4A; text-wrap: balance; font-size: 1.3125cqw; line-height: 1.5; color: #D9D9D9; }
  .close td:first-child { font-size: 1.7cqw; font-weight: 800; letter-spacing: -0.03em; color: #fff; }
  .close td b { color: #fff; font-weight: 700; }
  .close .risk { position: absolute; left: 5cqw; right: 5cqw; bottom: 4.4cqw; font-size: 1.25cqw; line-height: 1.55; color: #D9D9D9; } .close .risk b { color: #fff; }
  @media (prefers-reduced-motion: reduce) { .slide { transition: none; } }
  @media print { body { overflow: visible; background: #fff; } .slide { position: relative !important; visibility: visible !important; opacity: 1 !important; height: 100cqh; break-after: page; } }
/* 긴 제목이 머리 선 위로 올라가지 않는 자리(cqw) */
[data-hd="title"] { --hd-top: 4.6; }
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

<!-- 01 표지: 9월 해지 대장 19줄. 1줄 = 활성 계정 1,000개 중 해지 1건 -->
<section class="slide cover active" data-title="표지" data-hd-skip>
  <div class="bar"><span><b data-co>온담홈케어</b>3분기 구독 해지율</span><span>2026.10.14 경영위원회 · 대외비</span></div>
  <h1>3분기 <span class="pen">해지율</span><br>상승 원인 보고</h1>
  <p class="lead">월 해지율이 6월 1.2%에서 9월 1.9%로 오름.<br>늘어난 7줄 가운데 <b>5줄이 가입 3개월 이내 고객</b>임.</p>
  <dl>
    <div><dt>받는 분</dt><dd>대표이사, 경영위원회</dd></div>
    <div><dt>보내는 곳</dt><dd>전략데이터팀</dd></div>
    <div><dt>요청</dt><dd>10월 23일까지 시범 예산 2,500만 원 승인</dd></div>
  </dl>
  <svg id="lgCover" viewBox="0 0 768 790" role="img"></svg>
</section>

<!-- 02 세 질문: 대장에서 6월보다 늘어난 줄만 펼쳐 보인다 -->
<section class="slide" data-title="한 장 요약">
  <div class="bar"><span><b data-co>온담홈케어</b>3분기 구독 해지율</span><span>한 장 요약 · 대외비</span></div>
  <h2 class="say" data-hd="title">첫 정상 요금이 청구되기 전에 안내해 해지율을 1.7%로 낮출 계획임</h2>
  <p class="tell" data-hd="sub">세 가지 질문과 답(2026년 1~9월, 구독 계정 기준)</p>
  <div class="work" data-hd="body">
    <div class="three">
      <div><svg id="lgQ1" viewBox="0 0 448 320" role="img"></svg><p class="q">얼마나 올랐나</p><p class="big">1.2%에서 1.9%</p><p class="a">1줄 = 계정 1,000개 중 해지 1건. 월&nbsp;해지는 1,116건에서 2,367건으로 늘어남.</p></div>
      <div><svg id="lgQ2" viewBox="0 0 448 320" role="img"></svg><p class="q">누가, 언제 떠났나</p><p class="big">상승분의 71%</p><p class="a">칠한 길이 = 상승분의 몫. 가입 3개월 이내 고객이 71%이고, 첫 정상 요금을 청구한 13주차에 몰림.</p></div>
      <div><svg id="lgQ3" viewBox="0 0 448 320" role="img"></svg><p class="q">무엇을 할 것인가</p><p class="big">1.9%에서 1.7%</p><p class="a">청구 2주 전에 안내하고 단계 요금을 제안하는 B안을 권고함. 해지율 0.20%p, 대장의 2줄이 줄어듦(추정).</p></div>
    </div>
  </div>
  <p class="src"><b>출처</b>구독 계정 원장, 2026년 1~9월. 해지율 = 당월 해지 ÷ 월초 활성 계정</p>
</section>

<!-- 03 추이: 달마다 한 쪽. 인쇄된 줄 = 해지율, 형광펜 = 기준을 넘은 줄 -->
<section class="slide" data-title="해지율 추이">
  <div class="bar"><span><b data-co>온담홈케어</b>3분기 구독 해지율</span><span>얼마나 올랐나 · 대외비</span></div>
  <h2 class="say" data-hd="title">해지율이 7월부터 석 달 연속 올라 9월에 1.9%가 됨</h2>
  <p class="tell" data-hd="sub">월별 해지율(1줄 = 계정 1,000개 중 해지 1건, 2026년 1~9월)</p>
  <div class="work" data-hd="body">
    <svg id="lgTrend" viewBox="0 0 1440 630" role="img"></svg>
  </div>
  <p class="src"><b>출처</b>구독 계정 원장. 월초 활성 계정은 6월 93,000개, 9월 124,600개</p>
</section>

<!-- 04 증감 분해: 상승분을 100줄로 놓고 원인마다 줄 수를 나눈다 -->
<section class="slide" data-title="상승분 분해">
  <div class="bar"><span><b data-co>온담홈케어</b>3분기 구독 해지율</span><span>누가 떠났나 · 대외비</span></div>
  <h2 class="say" data-hd="title">상승분 0.7%p를 100줄로 놓으면 71줄이 가입 3개월 이내 고객임</h2>
  <p class="tell" data-hd="sub">9월 해지율 상승분의 구성(1줄 = 상승분의 1%, 6월 대비)</p>
  <div class="work" data-hd="body">
    <svg id="lgParts" viewBox="0 0 1440 630" role="img"></svg>
  </div>
  <p class="src"><b>출처</b>해지 사유 코드와 가입일. 네 항목이 모두 증가라 상승분 합계 0.70%p를 분모로 씀</p>
</section>

<!-- 05 가입 월별: 숫자 밑의 줄 길이가 해지율이고, 봐야 할 칸에만 형광펜을 긋는다 -->
<section class="slide" data-title="가입 월별 비교">
  <div class="bar"><span><b data-co>온담홈케어</b>3분기 구독 해지율</span><span>누가 떠났나 · 대외비</span></div>
  <h2 class="say" data-hd="title">4월 이후 가입한 고객은 3개월차에 떠나는 비율이 3배로 높아짐</h2>
  <p class="tell" data-hd="sub">가입 월과 경과 개월별 해지율(%, 밑줄과 칠한 길이 = 해지율)</p>
  <div class="work" data-hd="body">
    <svg id="lgCohort" viewBox="0 0 1440 630" role="img"></svg>
  </div>
  <p class="src"><b>출처</b>구독 계정 원장, 9월 말 관측분까지. 4월에 홈쇼핑 할인 편성을 시작했으나 대조군이 없어 원인으로 단정하지 않음</p>
</section>

<!-- 06 비교: 칸 너비 = 신규 가입 비중, 형광펜 줄 = 해지율. 떠난 줄이 있는 위쪽만 펼치고 나머지는 접는다 -->
<section class="slide" data-title="유입 채널">
  <div class="bar"><span><b data-co>온담홈케어</b>3분기 구독 해지율</span><span>누가 떠났나 · 대외비</span></div>
  <h2 class="say" data-hd="title">홈쇼핑으로 가입한 고객은 100명 중 15명이 석 달 안에 떠남</h2>
  <p class="tell" data-hd="sub">유입 채널별 석 달 누적 해지율(1줄 = 고객 100명 중 1명, 칸 너비 = 신규 가입 비중)</p>
  <div class="work" data-hd="body">
    <svg id="lgChannel" viewBox="0 0 1440 630" role="img"></svg>
  </div>
  <p class="src"><b>출처</b>가입 채널 코드, 4~6월 신규 가입 32,000계정. 비중으로 가중한 전체 평균은 8.2%</p>
</section>

<!-- 07 시점: 주마다 한 쪽. 13쪽을 모두 합치면 100줄 -->
<section class="slide" data-title="해지 시점">
  <div class="bar"><span><b data-co>온담홈케어</b>3분기 구독 해지율</span><span>언제 떠났나 · 대외비</span></div>
  <h2 class="say" data-hd="title">해지 100건 중 76건이 첫 정상 요금을 청구한 13주차에 몰림</h2>
  <p class="tell" data-hd="sub">가입 뒤 석 달 안에 해지한 2,614건의 주차별 분포(1줄 = 해지 100건 중 1건, 칸 너비는 값과 무관)</p>
  <div class="work" data-hd="body">
    <svg id="lgWeek" viewBox="0 0 1440 630" role="img"></svg>
  </div>
  <p class="src"><b>출처</b>해지 신청 기록, 4~6월 가입 고객. 4주마다 청구하며 1~3회차는 할인가, 4회차(85일차)부터 정상 요금</p>
</section>

<!-- 08 전후: 검은 줄로 지운 만큼 해지율이 내려간다 -->
<section class="slide" data-title="대응안 비교">
  <div class="bar"><span><b data-co>온담홈케어</b>3분기 구독 해지율</span><span>무엇을 할 것인가 · 대외비</span></div>
  <h2 class="say" data-hd="title">B안은 월 0.4억 원으로 해지율을 0.20%p 낮출 전망임</h2>
  <p class="tell" data-hd="sub">대응안 3개의 효과와 비용(검은 1줄 = 계정 1,000개 중 해지 1건 감소, 전 채널 확대 뒤 추정)</p>
  <div class="work" data-hd="body">
    <svg id="lgOption" viewBox="0 0 1440 380" role="img"></svg>
    <table class="opts" id="tbOption"></table>
    <p class="bad" id="badCase"></p>
  </div>
  <p class="src"><b>출처</b>전략데이터팀 추정. 12개월 순효과 = 유지 계정의 누적 매출(월 3.1만 원) - 비용. 유지한 계정이 1년 안에 다시 해지하지 않는다고 가정함</p>
</section>

<!-- 09 일정: 1줄 = 1주. 위에서 아래로 읽는다 -->
<section class="slide" data-title="실행 일정">
  <div class="bar"><span><b data-co>온담홈케어</b>3분기 구독 해지율</span><span>무엇을 할 것인가 · 대외비</span></div>
  <h2 class="say" data-hd="title">11월에 3,600계정으로 시작해 2월 넷째 주에 확대 여부를 정함</h2>
  <p class="tell" data-hd="sub">부서별 시범 일정(1줄 = 1주, 2026년 11월~2027년 2월)</p>
  <div class="work" data-hd="body">
    <svg id="lgPlan" viewBox="0 0 1440 630" role="img"></svg>
  </div>
  <p class="src"><b>출처</b>부서별 협의안(2026년 10월 기준). 확대 기준: 청구 뒤 4주 해지율이 대조군보다 30% 이상 낮음(대조군 13.0% 예상, 9.1% 이하)</p>
</section>

<!-- 10 결정 요청 -->
<section class="slide close" data-title="결정 요청" data-hd-skip>
  <div class="bar"><span><b data-co>온담홈케어</b>3분기 구독 해지율</span><span>결정 요청 · 대외비</span></div>
  <h2>10월 23일까지 <span class="pen">시범 예산 2,500만 원</span> 승인을 요청함</h2>
  <p class="why">승인하면 11월 1주에 시작하고 2027년 2월 25일 경영위원회에서 확대 여부를 정함.</p>
  <table>
    <colgroup><col style="width:27%"><col style="width:51%"><col style="width:22%"></colgroup>
    <thead><tr><th>정할 것</th><th>내용</th><th>시한</th></tr></thead>
    <tbody>
      <tr><td>B안 시범 예산</td><td>홈쇼핑 가입 고객 3,600계정에 적용하고 1,800계정과 비교함. 안내 전화 500만 원, 요금 차액 800만 원, 요금제 설정 1,200만 원.</td><td><b>2026년 10월 23일</b></td></tr>
      <tr><td>홈쇼핑 고지 협의 위임</td><td>영업본부가 판매사와 협의해 13주차부터 월 3만 3,900원임을 방송에서 알림.</td><td>2026년 11월 4주</td></tr>
      <tr><td>확대 판정 기준</td><td>청구 뒤 4주 해지율이 대조군보다 30% 이상 낮으면 전 채널로 넓힘.<br>확대 비용은 월 0.4억 원으로 추정함.</td><td>2027년 2월 25일</td></tr>
    </tbody>
  </table>
  <p class="risk"><b>기대와 위험</b> 전 채널로 넓히면 12개월 순효과 1.2억 원, 비용 회수 10개월을 예상함. 효과가 절반에 그치면 12개월에 1.8억 원 손실이므로, 시범 결과가 기준에 못 미치면 확대하지 않음.</p>
</section>
</div>

<script>
/* ===== 장 넘김 ===== */
(() => {
  const deck = [...document.querySelectorAll('.slide')];
  const stage = document.querySelector('.sl-frame');
  let at = 0;
  window.showSlide = i => {
    deck[at].classList.remove('active');
    at = Math.min(deck.length - 1, Math.max(0, i));
    deck[at].classList.add('active');
  };
  const moves = { ArrowRight: 1, ArrowDown: 1, PageDown: 1, ' ': 1, ArrowLeft: -1, ArrowUp: -1, PageUp: -1 };
  addEventListener('keydown', e => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.target.closest && e.target.closest('input, textarea, select, [contenteditable]')) return;
    const to = e.key === 'Home' ? 0 : e.key === 'End' ? deck.length - 1 : e.key in moves ? at + moves[e.key] : null;
    if (to === null) return;
    e.preventDefault(); window.showSlide(to);
  });
  stage.addEventListener('click', e => {
    if (e.target.closest('.sl-fs, a, button, input, select, textarea, label')) return;
    const b = stage.getBoundingClientRect();
    window.showSlide(at + (e.clientX - b.left < b.width / 2 ? -1 : 1));
  });
})();

(() => {
  /* ===== DATA: 숫자, 이름, 도표 안의 말은 여기서 고친다. 제목과 02, 10장 문장은 HTML에서 함께 고친다 =====
     읽는 법: 글자가 적힌 줄 = 대장의 기록, 형광펜 줄 = 해당하는 건, 검은 줄로 지운 줄 = 줄어드는 건
     장을 빼면 그 항목도 지운다. 항목이 없으면 그 그림만 건너뛴다. 값을 모르면 null로 둔다(자료 없음) */
  const DATA = {
    company: '온담홈케어',
    cover: {                                  /* 표지 대장. 넷째 값: hit = 형광펜, add = 늘었지만 다른 사유 */
      title: '9월 해지 대장', unit: '1줄 = 활성 계정 1,000개 중 해지 1건',
      cols: ['가입 월', '가입 경로', '해지 때 고른 사유'],
      rows: [
        ['2025.03', '방문 판매', '이사'], ['2025.07', '직영 매장', '사용하지 않음'], ['2026.06', '홈쇼핑', '요금 부담'],
        ['2025.11', '온라인 제휴몰', '다른 제품 이용'], ['2025.05', '방문 판매', '사용하지 않음'], ['2026.07', '온라인 제휴몰', '단순 변심'],
        ['2025.09', '방문 판매', '해외 이주'], ['2026.06', '방문 판매', '요금 부담'], ['2025.12', '직영 매장', '다른 제품 이용'],
        ['2025.04', '온라인 제휴몰', '사용하지 않음'], ['2026.01', '방문 판매', '이사'], ['2025.08', '재가입', '사용하지 않음'],
        ['2026.06', '홈쇼핑', '요금 부담', 'hit'], ['2026.06', '홈쇼핑', '요금 부담', 'hit'], ['2026.06', '온라인 제휴몰', '요금 부담', 'hit'],
        ['2025.10', '방문 판매', '필터 구독료 인상', 'add'], ['2026.06', '홈쇼핑', '요금 부담', 'hit'], ['2026.06', '방문 판매', '요금 부담', 'hit'],
        ['2025.06', '직영 매장', '이사', 'add'] ],
      base: 12, baseNote: '6월에도 있던 {n}줄', addNote: '6월보다 늘어난 {n}줄', hitNote: '형광 = 가입 3개월 이내'
    },
    trend: { step: 0.1, digits: 1, suffix: '%', base: 1.2, from: '6월', to: '9월',      /* step을 지우면 최댓값에서 정한다 */
      baseNote: '6월 기준 {n}줄', overNote: '기준을 넘은 줄', runNote: '{t} {n}줄', note: '{from} {a}에서 {to} {b}까지 {d}줄이 늘어남.', noteDown: '{from} {a}에서 {to} {b}까지 {d}줄이 줄어듦.', noteSame: '{from}과 {to} 모두 {a}로 같음.', side: '1~6월에는 12줄과 13줄 사이를 오감.',
      /* log: 줄마다 적을 사유와 줄 수. 위에서부터 적는다. more는 그 달에 더 붙은 줄이다. 기준선 위의 줄은 글자 없이 회색 줄로 두고, 넘은 줄에는 사유를 한 번만 줄 수와 함께 적는다. 사유를 모르면 log와 more를 지운다. 그러면 줄 번호만 적는다 */
      log: [['사용 안 함', 4], ['타사 이용', 2], ['요금 부담', 2], ['이사', 2], ['단순 변심', 1], ['해외 이주', 1]],
      items: [['1월', 1.3, [['이사', 1]]], ['2월', 1.2], ['3월', 1.3, [['이사', 1]]], ['4월', 1.2], ['5월', 1.3, [['이사', 1]]], ['6월', 1.2], ['7월', 1.4, [['요금 부담', 2]]], ['8월', 1.6, [['요금 부담', 3], ['필터 인상', 1]]], ['9월', 1.9, [['요금 부담', 5], ['필터 인상', 1], ['이사', 1]]]] },
    parts: { signed: true, unit: '%p', digits: 2,      /* signed: 증감이면 true로 +를 붙인다. 구성비면 지운다 */
      key: '가입 3개월 이내',
      note: ['형광펜 줄의 대책을 이번에 요청하고,', '필터 구독료는 12월에 따로 보고함.'],
      items: [['가입 3개월 이내', 0.50], ['필터 구독료 인상', 0.10], ['이사, 해외 이주', 0.04], ['기타 사유', 0.06]] },
    cohort: { step: 1, suffix: '%', digits: 1, key: '3개월차', keyNote: '3개월차 = 첫 정상 요금 청구', keyRows: ['4월 가입', '5월 가입', '6월 가입'], none: '관측 전',
      cols: ['1개월차', '2개월차', '3개월차', '4개월차', '5개월차'],
      rows: [['1월 가입', [0.4, 0.7, 2.1, 1.4, 1.2]], ['2월 가입', [0.4, 0.8, 2.2, 1.3, 1.2]], ['3월 가입', [0.5, 0.7, 2.2, 1.4, 1.3]],
        ['4월 가입', [0.4, 0.7, 6.6, 1.9, 1.6]], ['5월 가입', [0.4, 0.7, 7.0, 2.0]], ['6월 가입', [0.4, 0.8, 7.4]], ['7월 가입', [0.4, 0.8]]] },
    channel: { base: 32000, key: '홈쇼핑', suffix: '%', digits: 1, shareWord: '비중', countWord: '해지 {n}건', rest: '{n}줄 생략', note: '칠한 넓이가 해지 건수임. 전체 해지의 {p}%가 {key} 고객에게서 나옴.',
      items: [['홈쇼핑', 15.0, 34], ['온라인 제휴몰', 6.1, 22], ['방문 판매', 4.2, 27], ['직영 매장', 3.7, 12], ['재가입', 3.0, 5]] },   /* 이름, 석 달 해지율 %, 신규 비중 % */
    week: { line: '줄', key: '13주', items: [['1주', 24], ['2주', 28], ['3주', 32], ['4주', 36], ['5주', 48], ['6주', 52], ['7주', 56], ['8주', 60], ['9주', 62], ['10주', 68], ['11주', 76], ['12주', 92], ['13주', 1980]],
      bands: [[0, 12, '할인 요금 월 1만 9,900원'], [12, 13, '정상 요금 3만 3,900원', 1]],              /* 시작 칸, 끝 칸, 이름, 강조 */
      rest: '1주부터 {k}주까지 모두 합쳐 {n}줄',
      callout: ['85일차에 월 요금이', '1만 4,000원 오름'] },
    option: { digits: 2, suffix: '%', from: 1.9, step: 0.1, folded: '늘어난 {m}줄만 그림(6월의 {n}줄은 뺌)', unit: '%p', base: 124600, revenue: 3.1, scale: 10000, months: 12, key: 'B안', tag: '권고',   /* 월초 계정, 계정당 월 매출(만 원). scale은 매출 단위를 비용 단위(억 원)로 바꾸는 수. from은 지금 비율, step은 1줄의 값 */
      /* 표에 보일 줄과 차례. 정해진 줄은 cost, join, back, net이고, { name: '담당', key: 'who' }처럼 items에 적은 칸을 더할 수 있다. badShare는 나쁜 경우의 효과 비율, bad 문장에는 {key} {net} {back} {cost} {cut}을 쓴다. bad를 비우면 문장이 사라진다 */
      show: ['cost', 'join', 'back', 'net'], badShare: 0.5,
      items: [{ k: 'A안', t: '홈쇼핑 할인 편성을 절반으로 줄임', cut: 0.08, cost: 0, join: '22% 감소' },
        { k: 'B안', t: '청구 2주 전 안내, 4~6회차 단계 요금', cut: 0.20, cost: 0.4, join: '영향 없음' },
        { k: 'C안', t: '12개월 약정 때 월 3,000원 할인', cut: 0.15, cost: 1.3, join: '8% 감소' }],
      words: { row: '전사 해지율', now: '지금 {a}', erased: '줄어드는 줄', fade: '줄어드는 {n}줄', gone: '{n}줄이 줄어듦', more: '{n}줄이 늘어남', change: '{a}에서 {b}', cost: '월 비용', join: '신규 가입', back: '비용 회수', net: '12개월 순효과', money: '억 원', month: '개월', none: '없음', na: '해당 없음', never: '회수 못 함', lost: '가입 감소분 별도',
        bad: '{key}의 효과가 절반에 그치면 12개월 순효과는 {net}이 됨. 그래서 3,600계정으로 먼저 시험함.' } },
    plan: { unit: '주', months: ['11월', '12월', '1월', '2월'], per: 4, decide: 15, decideNote: '2월 25일 경영위원회에서 확대 여부 결정',
      tasks: [['요금제와 안내문 준비', '상품기획팀', 0, 3], ['홈쇼핑 고지 협의', '영업본부', 0, 4], ['3,600계정 안내 전화', '고객경험팀', 2, 8], ['첫 정상 요금 청구', '청구팀', 4, 10], ['청구 뒤 4주 관찰', '전략데이터팀', 4, 14]] }   /* 시작 주, 끝 주(0 = 첫 주) */
  };

  const INK = '#141414', PRINT = '#BDBDBD', RULE = '#E3E3E3', PEN = '#8CF0BE';
  /* 그림에 스스로 쓰는 낱말. 바꾸려면 DATA.words에 같은 이름으로 적는다 */
  const WORDS = { none: '자료 없음', same: '같음', line: '줄', range: '{a}~{b}줄', known: '100줄은 값을 아는 항목끼리 나눈 몫임.', share: '비중', span: '기간', halfOpen: '{key}의 효과가 절반에 그칠 때는 계산할 자료가 없음.',
    seeCover: '{title} {n}줄 가운데 형광펜 {h}줄', seeTrend: '{to}의 대장', seeParts: '100줄 중 {key} 줄에 형광펜', seeOption: '{key}이 줄이는 줄', ...DATA.words }, NONE = WORDS.none;
  /* 한자와 가나. 폭을 1로 센다 */
  const CJK = /[\u3000-\u9fff\uf900-\ufaff\uff00-\uff60]/, LOCALE = document.documentElement.lang || 'ko';
  /* 줄을 나눌 토막. 빈칸이 없는 일본어와 중국어는 낱말로 나누고, 구두점과 숫자 뒤의 단위는 앞 토막에 붙인다. 빈칸은 토막 앞에 남으므로 빈 글자로 잇는다 */
  const pieces = text => { const t = String(text ?? ''); if (!CJK.test(t) || !Intl.Segmenter) return t.split(/(?= )/); return [...new Intl.Segmenter(LOCALE, { granularity: 'word' }).segment(t)].reduce((out, { segment: s }) => { const p = out.at(-1); if (p != null && (/^\s+$/.test(p) || /[0-9０-９「『（(［$¥£€]$/.test(p) || /^[、。，．！？!?」』）)\]％%：:；;・…ー,.]/.test(s))) out[out.length - 1] = p + s; else out.push(s); return out; }, []); };
  /* 숫자에 단위를 붙인다. 단위는 숫자 뒤에 붙고, 앞에 올 말이 있으면 '$#M'처럼 숫자 자리를 #으로 적는다. 음수와 증가 부호는 그 앞에 선다. caption은 단위만 따로 적을 때 쓴다 */
  const joined = (n, unit) => { const u = String(unit ?? ''), at = u.indexOf('#'); return at < 0 ? n + u : String(n).replace(/^[+-]?/, m => m + u.slice(0, at)) + u.slice(at + 1); }, caption = unit => String(unit ?? '').replace('#', '').trim();
  const fix = v => Math.round(v * 1e6) / 1e6 || 0;
  /* 적은 소수는 반올림하지 않는다. d는 맞출 소수 자리이고, 계산한 값만 rd로 반올림한다 */
  const rd = (v, d = 0) => v == null ? v : Math.sign(v) * Math.round(Math.abs(v) * 10 ** d + 1e-6) / 10 ** d;
  const num = (v, d = 0) => v == null ? NONE : fix(v).toLocaleString(LOCALE, { minimumFractionDigits: d, maximumFractionDigits: 6 });
  /* 단위는 값이 있을 때만 붙인다. LEFT는 합계에서 빈 값을 뺐다는 표시다 */
  const amt = (v, u = '', d = 0) => v == null || !isFinite(v) ? NONE : joined(num(v, d), u), gone = L => L.some(v => v == null);
  /* 넣은 값의 끝소리에 맞춰 뒤의 조사를 고른다. %는 퍼센트, 숫자는 한자어로 읽는다 */
  const josa = (v, p) => { const c = String(v).trim().replace(/\([^)]*\)$/, '').slice(-1), n = c.charCodeAt(0) - 0xAC00, end = n >= 0 && n < 11172 ? n % 28 : /\d/.test(c) ? [21, 8, 0, 16, 0, 0, 1, 8, 8, 0][c] : /[lr]/i.test(c) ? 8 : /[mn]/i.test(c) ? 16 : 0, pair = [['을', '를'], ['이', '가'], ['은', '는'], ['과', '와'], ['으로', '로']].find(q => q.includes(p)); return pair[end && !(p.endsWith('로') && end === 8) ? 0 : 1]; };
  const say = (s, o) => String(s || '').replace(/\{(\w+)\}(?:(으로|[을를이가은는과와로])(?=[\s.,)]|$))?/g, (_, k, p) => (o[k] ?? '') + (p ? josa(o[k] ?? '', p) : ''));
  const nice = v => { const p = 10 ** Math.floor(Math.log10(v)); return [1, 2, 5, 10].map(k => k * p).find(k => k >= v * .999) || v; };
  const txt = (x, y, s, c = '', a = '') => `<text x="${x}" y="${y}" class="${c}" ${a}>${s}</text>`;
  const END = 'text-anchor="end"';
  const wide = (s, px) => [...String(s)].reduce((a, c) => a + (CJK.test(c) ? 1 : c > '~' ? .88 : /[., ]/.test(c) ? .28 : .6), 0) * px;
  const wrap = (s, w, px) => pieces(s).reduce((L, q) => { const z = L[L.length - 1]; if (z && wide(z + q, px) > w) L.push(q.trimStart()); else L[L.length - 1] = z ? z + q : q.trimStart(); return L; }, ['']);
  const seg = (x1, y1, x2, y2, c = INK, w = 1, more = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" ${more}/>`;
  /* 요소나 DATA 항목이 없으면 그 그림만 건너뛴다 */
  const put = (id, key, make, label) => {
    const el = document.getElementById(id), d = DATA[key];
    if (!el || !d) return;
    try { el.innerHTML = make(d); if (label) el.setAttribute('aria-label', label(d)); } catch (e) { el.innerHTML = ''; }
  };
  document.querySelectorAll('[data-co]').forEach(e => { if (DATA.company) e.textContent = DATA.company; });

  /* 형광펜 한 획. 양 끝이 살짝 어긋난 사변형이고, 너비가 값에 비례한다 */
  const pen = (x, y, w, h) => `<path fill="${PEN}" d="M${x} ${y + h * .1}L${x + w * .4} ${y}L${x + w} ${y + h * .04}L${x + w - Math.min(4, w * .1)} ${y + h}L${x + w * .5} ${y + h * .94}L${x + Math.min(3, w * .1)} ${y + h}Z"/>`;
  /* 대장 한 쪽. rows = 괘선 수, value = 기록된 줄(소수면 마지막 줄의 형광펜이나 지운 선이 그만큼 짧다), label(i) = 그 줄에 적힌 글, mark(i) = 'pen' | 'cut' | 'band' | ''. 글자가 들어갈 높이가 안 되면 글 없이 띠만 그린다 */
  const sheet = ({ x, y, w, rows, gap, value, label = i => i + 1, mark = () => '', head = 3, size = 20, blank = true, struck = () => false, fill = .72, line = [RULE, 1] }) => {
    let o = ''; const full = Math.abs(fix(value || 0)), minus = value < 0, roomy = gap >= 20 && w > 34, px = Math.max(16, Math.min(size, gap * fill));
    for (let i = 0; i < rows; i++) {
      const top = y + i * gap, part = Math.min(1, Math.max(0, full - i)), m = part > 0 ? (minus ? 'cut' : mark(i)) : '', base = top + gap / 2 + px * .36;
      if (part > .02) {
        if (m === 'pen') o += roomy ? pen(x + 2, top + gap * .1, (w - 4) * part, gap * .84) : `<rect x="${x}" y="${top + gap * .1}" width="${w * part}" height="${gap * .8}" fill="${PEN}"/>`;
        else if (m === 'band' || !roomy) o += `<rect x="${x}" y="${top + gap * .1}" width="${w * part}" height="${gap * .8}" fill="${m === 'cut' ? INK : PRINT}"/>`;
        if (roomy) { const cells = [].concat(label(i)).slice(w < 220 ? -1 : 0), t = cells[0] ?? '', bare = m === 'cut' || struck(i); /* 지운 줄은 글자를 남기지 않고 검은 띠로 덮는다 */ if (!bare) { o += txt(x + 8, base, t, m === 'pen' ? 'b' : 'mid', `style="font-size:${Math.max(16, Math.min(px, (w - 14 - (cells[1] ? w * .36 : 0)) / (wide(t, 1) || 1)))}px"`); if (cells[1]) o += txt(x + w * .36, base, cells[1], m === 'pen' ? 'b' : 'mid', `style="font-size:${Math.max(16, Math.min(px, w * .6 / (wide(cells[1], 1) || 1)))}px"`); }
          if (m === 'cut') o += seg(x + 2, top + gap / 2, x + 2 + (w - 4) * part, top + gap / 2, INK, Math.min(20, gap * .56)); }
      }
      if (roomy && (blank || part > 0)) o += seg(x, top + gap, x + w, top + gap, ...line);
    }
    return seg(x, y, x + w, y, INK, head) + o;
  };
  /* 표지 대장에서 기준보다 늘어난 줄. 가입 월과 사유를 그대로 쓴다. 표지 자료가 없으면 줄 번호만 적는다 */
  const added = () => { const c = DATA.cover; return !c || c.base == null ? [] : c.rows.slice(c.base).map(q => [[q[0] ?? NONE, q[2] ?? NONE], q[3] === 'hit']); };
  /* 늘어난 줄만 펼친 대장에서 cut만큼을 아래에서부터 지운다. 줄일 줄이 더 많으면 줄 번호로 그린다. 음수면 형광펜 줄을 덧붙인다 */
  const trimmed = (d, p, x, y, w, h, size, room = 0) => {
    const more = added(), step = d.step || 1, n = Math.abs(p.cut || 0) / step, up = p.cut < 0, own = more.length >= n && more.length > 0 && !up, big = Math.ceil(n - 1e-6), rows = own ? more.length : up ? more.length + big : Math.max(1, big), gap = Math.min(40, (h - 34) / Math.max(rows, room)), from = rows - big; let o = '';
    const list = own || up ? more.map(q => q[0]) : [], hits = own ? more.map((q, i) => [q[1], i]).filter(q => q[0]).map(q => q[1]).reverse() : [], order = own ? [...hits, ...more.map((_, i) => i).filter(i => !hits.includes(i)).reverse()] : Array.from({ length: rows }, (_, i) => i), gone = i => Math.min(1, Math.max(0, n - order.indexOf(i)));
    const head = DATA.cover && DATA.cover.base != null && (own || up); if (head) o += txt(x + 8, y + 22, say(d.folded, { n: DATA.cover.base, m: more.length }), 't16 dim'); const y0 = y + 34;
    o += seg(x, y0, x + w, y0, INK, 3) + sheet({ x, y: y0, w, rows, gap, value: rows, size, label: i => list[i] ?? i + 1, struck: i => own && gone(i) > .02, mark: i => up && i >= from ? 'pen' : !own && !up && p.cut ? 'band' : '' });
    if (own) for (let i = 0; i < rows; i++) if (gone(i) > .02) { const th = Math.min(30, gap * .76); o += `<rect x="${x + 2}" y="${y0 + (i + .5) * gap - th / 2}" width="${(w - 4) * gone(i)}" height="${th}" fill="${INK}"/>`; } /* 검은 줄이 가린 글자로 보이지 않게 몇 줄이 줄어드는지 첫 줄 안에 적는다 */
    const first = own ? Array.from({ length: rows }, (_, i) => i).find(i => gone(i) > .02) : -1, fade = d.words && d.words.fade ? say(d.words.fade, { n: num(n) }) : ''; if (first >= 0 && fade && gap >= 28 && wide(fade, 20) < (w - 20) * gone(first)) o += txt(x + 10, y0 + (first + .5) * gap + 7, fade, 'b', 'style="fill:#fff;font-size:20px"');
    return o;
  };
  /* 비율을 100줄로 나눈다. 큰 나머지부터 한 줄씩 더해 합을 100으로 맞춘다 */
  const hundred = vs => {
    const a = vs.map(v => Math.abs(v || 0)), T = a.reduce((p, q) => p + q, 0);
    if (!T) return a.map(() => 0);
    const raw = a.map(v => v / T * 100), n = raw.map(v => Math.floor(v + 1e-9));
    raw.map((r, i) => [r - n[i], i]).sort((p, q) => q[0] - p[0]).slice(0, 100 - n.reduce((p, q) => p + q, 0)).forEach(([, i]) => n[i]++);
    return n;
  };
  const stepOf = d => d.step || nice(Math.max(...d.items.map(t => Math.abs(t[1] || 0)), Math.abs(d.base || 0), 1e-6) / 20);

  /* 01 표지 대장. 줄이 많으면 줄 높이를 줄인다 */
  put('lgCover', 'cover', d => {
    const n = d.rows.length, gap = Math.min(36, 690 / n), top = 92, X = [44, 158, 330], hits = d.rows.filter(r => r[3] === 'hit').length;
    let o = txt(0, 24, d.title, 'n2') + txt(768, 24, d.unit, 'dim', END) + seg(0, 44, 768, 44, INK, 3);
    d.cols.forEach((c, i) => o += txt(X[i], 74, c, 't16 dim'));
    o += seg(0, top - 4, 516, top - 4, INK, 1);
    d.rows.forEach((r, i) => {
      const y = top + i * gap, hit = r[3] === 'hit', last = i + 1 === d.base;
      if (hit) o += pen(36, y + 3, 480, gap - 5);
      o += txt(24, y + gap * .68, i + 1, 't16 dim', END);
      for (let k = 0; k < 3; k++) o += txt(X[k], y + gap * .68, r[k] ?? NONE, hit ? 'b' : 'dim');
      o += seg(0, y + gap, 516, y + gap, last ? INK : RULE, last ? 1.5 : 1);
    });
    const brace = (a, b, s, t, c) => { if (b <= a) return ''; const p = top + a * gap + 6, q = top + b * gap - 6, m = (p + q) / 2; return `<path d="M528 ${p}h10V${q}h-10" fill="none" stroke="${INK}" stroke-width="1.5"/>` + (S => S.map((q, i) => txt(552, m + (t ? -4 : 6) - (S.length - 1) * 12 + i * 24, q, c)).join('') + (t ? wrap(t, 212, 20).map((q, i) => txt(552, m + 22 + (S.length - 1) * 12 + i * 22, q, 't16')).join('') : ''))(wrap(s, 212, 20)); };
    if (d.base == null) return o + txt(552, top + 24, say(d.hitNote, { n: hits }), 't16');   /* 기준 줄 수를 모르면 늘었다고 하지 않는다 */
    return o + brace(0, d.base, say(d.baseNote, { n: d.base }), '', 'dim') + brace(d.base, n, say(d.addNote, { n: n - d.base }), say(d.hitNote, { n: hits }), 'b');
  }, d => say(WORDS.seeCover, { title: d.title, n: d.rows.length, h: d.rows.filter(r => r[3] === 'hit').length }));

  /* 02 대장 셋. 01, 04, 08장의 DATA를 함께 쓴다 */
  put('lgQ1', 'cover', d => { const more = added(); if (!more.length) return txt(0, 160, NONE, 'dim'); const n = more.length, gap = Math.min(40, 276 / n); return txt(8, 22, say((DATA.option || {}).folded || d.baseNote, { n: d.base, m: n }), 't16 dim') + sheet({ x: 0, y: 34, w: 448, rows: n, gap, value: n, size: 21, label: i => more[i][0], mark: i => more[i][1] ? 'pen' : '' }); }, d => say(d.addNote, { n: added().length }));
  put('lgQ2', 'parts', d => { if (d.items.every(p => !p[1])) return txt(0, 160, NONE, 'dim'); const n = hundred(d.items.map(p => p[1])), H = 280 / d.items.length; return seg(0, 34, 448, 34, INK, 3) + d.items.map(([k, v], i) => { const y = 34 + i * H, on = k === d.key, len = 448 * n[i] / 100, bh = Math.min(H - 12, 58); return (on ? pen(0, y + (H - bh) / 2, len, bh) : v ? `<rect x="0" y="${y + H - 9}" width="${len}" height="7" fill="${PRINT}"/>` : '') + txt(8, y + H / 2 + 7, k, on ? 'b' : 'mid', `style="font-size:${Math.min(21, Math.max(16, 320 / wide(k, 1)))}px"`) + txt(446, y + H / 2 + 8, v == null ? NONE : n[i] + '%', on ? 'n' : 'n2', END) + seg(0, y + H, 448, y + H, RULE, 1); }).join(''); }, d => d.items.map(p => `${p[0]} ${amt(p[1], d.unit, d.digits)}`).join(', '));
  put('lgQ3', 'option', d => { const p = d.items.find(q => q.k === d.key) || d.items[0]; return p.cut == null ? txt(0, 160, `${p.k} ${NONE}`, 'dim') : trimmed(d, p, 0, 0, 448, 314, 21); }, d => say(WORDS.seeOption, d));

  /* 03 항목마다 한 쪽: 줄 수 = 값 ÷ step */
  put('lgTrend', 'trend', d => {
    const n = d.items.length, s = stepOf(d), W = 1280 / n, sp = Math.min(26, W * .16), base = d.base == null ? 1e9 : d.base / s, pct = v => amt(v, d.suffix, d.digits);
    const mx = Math.max(d.base == null ? 0 : base, ...d.items.map(t => Math.abs(t[1] || 0) / s)), rows = Math.ceil(mx - 1e-6) + 1, gap = Math.min(27, 500 / rows), y0 = 70, floor = d.base == null ? 0 : Math.round(base);
    const names = more => [...(d.log || []), ...(more || [])].flatMap(([t, c]) => Array(Math.max(0, c || 0)).fill(t));
    let o = '';
    d.items.forEach(([k, v, more], i) => {
      const x = i * W, on = k === d.to, list = names(more), exact = v != null && list.length === Math.round(Math.abs(v) / s);   /* 사유의 줄 수가 값과 맞을 때만 사유를 적는다 */
      o += txt(x, 22, k, on ? 'b' : 'dim') + txt(x, 54, pct(v), v == null ? 't16 dim' : on && W > 110 ? 'n' : W > 90 ? 'n2' : 'b');
      o += sheet({ x, y: y0, w: W - sp, rows, gap, value: v == null ? 0 : fix(v / s), blank: false, size: 21, fill: .84, line: ['#B4B9B6', 1.5], label: j => { if (j < floor) return ''; if (!exact) return j + 1; if (j > floor && list[j] === list[j - 1]) return ''; let q = 1; while (list[j + q] === list[j]) q++; return q > 1 ? say(d.runNote, { t: list[j], n: q }) : list[j]; }, mark: j => j >= Math.round(base) ? 'pen' : '' });
    });
    if (d.base != null) { const by = y0 + base * gap; o += seg(0, by, 1280, by, INK, 1.5, 'stroke-dasharray="6 5"') ;
      const L = wrap(say(d.baseNote, { n: num(rd(base, 1)) }), 148, 20);
      o += L.map((s, i) => txt(1292, by - 8 - (L.length - 1 - i) * 22, s, 'b')).join('');
      if (d.items.some(t => fix(Math.abs(t[1] || 0) / s) > Math.round(base))) o += pen(1292, by + 14, 56, 16) + wrap(d.overNote, 148, 20).map((s, i) => txt(1292, by + 54 + i * 21, s, 't16')).join('');   /* 넘은 줄이 없으면 범례도 없다 */
    }
    const A = d.items.find(t => t[0] === d.from), B = d.items.find(t => t[0] === d.to), yb = y0 + rows * gap + 46;
    if (A && B && A[1] != null && B[1] != null) o += txt(0, yb, say(B[1] === A[1] ? d.noteSame : B[1] < A[1] ? d.noteDown : d.note, { from: A[0], a: pct(A[1]), to: B[0], b: pct(B[1]), d: num(Math.abs(Math.round((B[1] - A[1]) / s))) }), 'n2');
    return o + txt(1280 - sp, yb, d.side || '', 'dim', END);
  }, d => d.items.map(t => `${t[0]} ${amt(t[1], d.suffix, d.digits)}`).join(', '));

  /* 04 100줄을 원인별로 나눈다. 감소 항목은 지운 줄로 그린다 */
  put('lgParts', 'parts', d => {
    const cnt = hundred(d.items.map(p => p[1])), gap = 26, col = 200, g = 20, at = i => [Math.floor(i / 20) * (col + g), 34 + (i % 20) * gap];
    let o = '', from = 0;
    for (let c = 0; c < 5; c++) o += txt(c * (col + g), 20, say(WORDS.range, { a: c * 20 + 1, b: c * 20 + 20 }), 't16 dim') + seg(c * (col + g), 32, c * (col + g) + col, 32, INK, 3);
    d.items.forEach(([k, v], q) => {
      const on = k === d.key;
      for (let i = from; i < from + cnt[q]; i++) {
        const [x, y] = at(i), last = i === from + cnt[q] - 1;
        if (on) o += pen(x + 2, y + 3, col - 4, gap - 5);
        o += i === from ? txt(x + 8, y + 19, k, 't16 b') : txt(x + 8, y + 19, i + 1, 't16 ' + (on ? 'mid' : 'dim')) + (v < 0 ? seg(x + 4, y + 14, x + col - 4, y + 14, INK, 4) : '');
        o += seg(x, y + gap, x + col, y + gap, last ? INK : RULE, last ? 2 : 1);
      }
      from += cnt[q];
    });
    const X = 1120, h = Math.min(92, 460 / d.items.length); let y = 32;
    o += seg(X, y, 1440, y, INK, 3);
    d.items.forEach(([k, v], q) => {
      const on = k === d.key, a = y + h * .44;
      if (on) o += pen(X, a - 26, 96, 34);
      o += (v == null ? '' : txt(X + 6, a, joined(cnt[q], WORDS.line), on ? 'n' : 'n2')) + txt(1440, a, v == null ? NONE : v === 0 && d.signed ? WORDS.same : joined((v < 0 ? '-' : d.signed ? '+' : '') + num(Math.abs(v), d.digits), d.unit), 'n2', END) + txt(X + 6, y + h * .8, k, on ? 'b' : 'dim') + seg(X, y + h, 1440, y + h, RULE, 1);
      y += h;
    });
    [...(gone(d.items.map(p => p[1])) ? [WORDS.known] : []), ...d.note].flatMap(s => wrap(s, 326, 20)).forEach((s, i) => o += txt(X, y + 44 + i * 26, s, 'b'));
    return o;
  }, d => d.items.map(p => `${p[0]} ${amt(p[1], d.unit, d.digits)}`).join(', '));

  /* 05 칸마다 숫자 하나. 밑줄의 길이가 값이고, 봐야 할 칸은 형광펜의 길이가 값이다 */
  put('lgCohort', 'cohort', d => {
    const all = d.rows.flatMap(r => r[1]).filter(v => v != null), mx = Math.max(1e-6, ...all.map(Math.abs)), H = Math.min(82, 580 / d.rows.length), cw = 1310 / d.cols.length, lw = cw - 34, big = Math.min(34, H * .5), told = v => amt(v, d.suffix, d.digits);
    let o = seg(0, 34, 1440, 34, INK, 3);
    d.cols.forEach((c, j) => { const on = c === d.key, t = on && wide(d.keyNote, 20) <= cw - 6 ? d.keyNote : c; o += txt(130 + j * cw, 20, t, on ? 'b' : 'mid'); });
    d.rows.forEach(([k, v], i) => {
      const y = 36 + i * H, late = d.keyRows.includes(k), ty = y + H * .5 + big * .3;
      o += txt(0, ty - 3, k, late ? 'b' : 'mid', `style="font-size:${Math.max(16, Math.min(20, 118 / wide(k, 1)))}px"`) + seg(0, y + H, 1440, y + H, RULE, 1);
      d.cols.forEach((c, j) => {
        const x = 130 + j * cw;
        if (v[j] == null) { o += txt(x, ty - 3, v[j] === null ? NONE : d.none, 't16 dim'); return; }   /* 칸이 없으면 아직 볼 수 없는 때, null이면 자료 없음 */
        const hit = late && c === d.key, len = Math.abs(v[j]) / mx * lw;
        o += (hit ? pen(x - 6, y + H * .12, Math.max(4, len), H * .74) : len > .5 ? `<rect x="${x}" y="${y + H - 10}" width="${len}" height="6" fill="${v[j] < 0 ? INK : PRINT}"/>` : '') + txt(x, ty, told(v[j]), 'b', `style="font-size:${hit ? big : Math.min(24, big)}px;font-weight:${hit ? 850 : 700}"`);
      });
    });
    return o;
  }, d => `${d.keyNote}. ` + d.rows.map(r => `${r[0]} ${amt(r[1][d.cols.indexOf(d.key)], d.suffix, d.digits)}`).join(', '));

  /* 06 너비 = 비중, 줄 = 해지율. 칠한 넓이 = 건수. 이름과 값은 모든 칸에서 왼쪽에 맞춘다 */
  put('lgChannel', 'channel', d => {
    const n = d.items.length, known = d.items.filter(c => c[2] != null), lost = n - known.length, S = known.reduce((a, c) => a + c[2], 0) || 1, sp = 18, tail = d.items.every(c => c[2] != null) ? Math.max(0, 1440 - (n - 1) * sp) * (d.items[n - 1]?.[2] || 0) / (known.reduce((a, c) => a + c[2], 0) || 1) : 110, spare = tail < 100 ? Math.min(60, 100 - tail) : 0 /* 마지막 칸이 좁으면 그만큼 오른쪽을 비워 이름과 값을 다른 칸처럼 왼쪽에 맞춘다 */, room = 1440 - (n - 1) * sp - spare, slot = known.length ? Math.min(130, room / n) : room / n, W = room - lost * slot, show = Math.min(100, Math.max(3, Math.ceil(Math.max(0, ...d.items.map(c => Math.abs(c[1] || 0))) - 1e-6) + 1)), y0 = 96, gap = Math.min(25, 370 / show), fold = y0 + show * gap, open = lost > 0 || d.base == null, cnt = d.items.map(c => open || c[1] == null ? null : d.base * c[2] / S * c[1] / 100), all = cnt.reduce((a, b) => a + (b || 0), 0), kI = d.items.findIndex(c => c[0] === d.key);
    let x = 0, o = '';
    d.items.forEach(([k, v, s], i) => {
      const w = s == null ? slot : W * s / S, tight = w < 110, last = i === n - 1, hang = last ? spare : 0, right = tight && last && wide(k, 20) > w + hang, ax = right ? x + w + hang : x, a = right ? END : '';
      o += txt(ax, 26, tight && !last ? k.slice(0, Math.max(2, Math.floor(w / 16))) : k, 'b', a) + txt(ax, tight && !last ? 86 : 66, amt(v, d.suffix, d.digits), v == null ? 't16 dim' : i === kI ? 'n' : tight ? 'b' : 'n2', a);
      if (s != null) { o += sheet({ x, y: y0, w, rows: show, gap, value: v || 0, mark: () => 'pen', fill: .8 });   /* 비중을 모르면 너비를 그릴 수 없으므로 대장을 비운다 */
        /* 떠난 줄이 없는 아래쪽은 세 줄로 접는다 */
        if (v != null && show < 100) { for (let k = 0; k < 3; k++) o += `<path d="M${x} ${fold + 6 + k * 12}h${w}l-6 6H${x + 6}Z" fill="${k % 2 ? RULE : '#F0F0F0'}" stroke="${PRINT}"/>`; const t = say(d.rest, { n: Math.round(100 - Math.min(100, Math.abs(v))) }); if (wide(t, 20) < w + hang) o += txt(x, fold + 64, t, 'mid', 'style="font-size:20px"'); } }
      if (!tight || last) o += txt(ax, fold + 88, s == null ? `${WORDS.share} ${NONE}` : `${d.shareWord} ${num(s)}%`, 't16 dim', a) + (cnt[i] == null ? '' : txt(ax, fold + 111, say(d.countWord, { n: num(Math.round(cnt[i])) }), 't16', a));
      x += w + sp;
    });
    return o + (all && kI >= 0 && !gone(cnt) ? txt(0, 628, say(d.note, { p: Math.round(cnt[kI] / all * 100), key: d.key }), 'b') : '');
  }, d => d.items.map(c => `${c[0]} ${amt(c[1], d.suffix, d.digits)}`).join(', '));

  /* 07 칸마다 한 쪽, 모두 합쳐 100줄 */
  put('lgWeek', 'week', d => {
    /* key 칸만 넓게 두고 나머지 칸은 좁힌다. key 칸의 줄 수는 칸 위에 적지 않고 오른쪽 설명에 한 번만 크게 적는다 */
    const n = d.items.length, y0 = 40, ls = hundred(d.items.map(t => t[1])), rows = Math.max(...ls, 8) + 2, gap = 456 / rows, kI = d.items.findIndex(t => t[0] === d.key), side = kI >= 0 && d.callout ? 330 : 0, big = kI < 0 ? 0 : Math.min(520, 1440 - side - (n - 1) * 46), W = (1440 - side - big) / (kI < 0 ? n : n - 1), at = i => i * W + (kI < 0 || i < kI ? 0 : i > kI ? big + side - W : 14), wide1 = i => (i === kI ? big - 42 : W - 10), bottom = y0 + rows * gap;
    let o = '';
    d.items.forEach(([k, v], i) => {
      const x = at(i), w = wide1(i), hit = i === kI;
      o += (hit && side ? '' : txt(x, 26, v == null ? NONE : joined(ls[i], d.line), hit ? 'n2' : 'b')) + sheet({ x, y: y0, w, rows, gap, value: ls[i], blank: false, label: () => '', mark: () => hit ? 'pen' : 'band' }) + seg(x, bottom, x + w, bottom, RULE, 1) + txt(x, y0 + 484, k, hit ? 'b' : 'dim', hit ? '' : `style="font-size:${Math.max(16, Math.min(20, (W - 4) / wide(k, 1)))}px"`);
    });
    /* 좁은 칸들의 빈자리에는 그 칸을 모두 더한 값을 적는다 */
    if (kI > 5 && d.rest && !gone(d.items.map(t => t[1]))) o += wrap(say(d.rest, { k: kI, n: ls.slice(0, kI).reduce((a, v) => a + v, 0) }), kI * W - 40, 26).map((t, i) => txt(0, 262 + i * 38, t, 'mid', 'style="font-size:26px"')).join('');
    let upto = -99;
    (d.bands || []).filter(b => b[0] != null && b[1] != null && b[0] < n && b[1] > b[0]).forEach(([a, z, s, on]) => { const b = Math.min(z, n) - 1, x = at(a), end = at(b) + wide1(b), from = Math.min(x, 1436 - wide(s, 20)), low = from < upto + 12, ty = low ? 614 : 586; if (!low) upto = from + wide(s, 20);   /* 앞 이름과 겹치면 한 줄 내린다 */
      o += `<rect x="${x}" y="${on ? 538 : 544}" width="${end - x}" height="${on ? 18 : 6}" fill="${on ? INK : PRINT}"/>` + txt(from, ty, s, on ? 'b' : 'dim'); });
    if (side) {
      const cx = kI * W + big, fs = Math.max(18, Math.min(30, ...d.callout.map(t => (side - 8) / wide(t, 1))));
      o += txt(cx, 116, d.items[kI][1] == null ? NONE : joined(ls[kI], d.line), 'n', 'style="font-size:88px"') + d.callout.map((t, i) => txt(cx, 180 + i * fs * 1.45, t, 'b', `style="font-size:${fs}px"`)).join('');
    }
    return o;
  }, d => { const n = hundred(d.items.map(t => t[1])); return d.items.map((t, i) => `${t[0]} ${t[1] == null ? NONE : joined(n[i], WORDS.line)}`).join(', '); });

  /* 08 지운 줄 = 낮추는 값. 회수와 순효과는 계산값. cut이 음수면 형광펜 줄로 늘어남을 보인다 */
  const calc = (p, d) => {
    if ([p.cut, p.cost, d.base, d.revenue].some(v => v == null)) return { open: true };     /* 하나라도 모르면 회수와 순효과를 계산하지 않는다 */
    const m = d.base * p.cut / 100 * d.revenue / (d.scale || 10000);     /* 달마다 새로 유지하는 계정의 월 매출(억 원) */
    return { back: m > 0 && p.cost ? Math.max(1, Math.ceil(2 * p.cost / m - 1)) : null, net: d.months == null ? null : m * d.months * (d.months + 1) / 2 - p.cost * d.months };
  };
  const money = (v, w) => v == null ? NONE : joined((v < -.04 ? '-' : v > .04 ? '+' : '') + num(rd(Math.abs(v), 1), 1), w.money);
  put('lgOption', 'option', d => {
    /* 숫자는 칸의 오른쪽 끝에 맞춘다. 대장은 바뀌는 줄만 남기고, 세 안의 줄 너비가 같아 검은 줄의 길이를 바로 견준다 */
    const n = d.items.length, W = (1440 - 144) / n, w = W - Math.min(56, W * .14), after = p => rd(d.from - p.cut, 2), places = Math.max(0, ...[d.from, ...d.items.filter(p => p.cut != null && d.from != null).map(after)].map(v => (String(v ?? '').split('.')[1] || '').length)), pct = v => joined(num(fix(v), places), d.suffix);
    const turned = p => d.step ? Math.abs(p.cut || 0) / d.step : 0, rows = Math.max(1, ...d.items.map(p => Math.ceil(turned(p) - 1e-6))), gap = Math.min(46, 124 / rows), y0 = 246, fit = (s, px) => `style="font-size:${Math.max(16, Math.min(px, w / wide(s, 1.04)))}px"`;
    return d.items.map((p, i) => {
      const x = 144 + i * W, end = x + w, on = p.k === d.key, up = p.cut < 0, lines = turned(p);
      const change = p.cut == null ? NONE : d.from == null ? (p.cut ? joined((up ? '+' : '-') + num(Math.abs(p.cut), d.digits), d.unit) : WORDS.same) : pct(after(p)), delta = p.cut == null || d.from == null ? '' : p.cut ? joined((up ? '+' : '-') + num(Math.abs(p.cut), d.digits), d.unit) : WORDS.same, told = say(up ? d.words.more : d.words.gone, { n: num(rd(lines, 1), d.items.every(q => fix(rd(turned(q), 1)) % 1 === 0) ? 0 : 1) });
      let o = txt(x, 28, p.k + (on ? ' ' + d.tag : ''), on ? 'n' : 'n2') + txt(x, 62, p.t, on ? 'b' : 'mid', fit(p.t, 20));
      o += txt(end, 136, change, 'b', `${END} style="font-size:${p.cut == null ? 22 : Math.min(on ? 64 : 48, w / wide(change, 1.16))}px;font-weight:850;letter-spacing:-0.03em"`) + (delta ? txt(end, 176, delta, on ? 'n2' : 'b', `${END} style="font-size:${Math.min(on ? 26 : 22, w / wide(delta, 1))}px"`) : '');
      if (!lines) return o;
      o += txt(end, 220, told, on ? 'b' : 'mid', `${END} style="font-size:${Math.max(16, Math.min(20, w / wide(told, 1.04)))}px"`) + seg(x, y0, end, y0, INK, 3);
      for (let k = 0; k < rows; k++) { const part = Math.min(1, Math.max(0, lines - k)), top = y0 + k * gap; o += (part > .02 ? up ? pen(x, top + gap * .14, w * part, gap * .72) : `<rect x="${x}" y="${top + gap * .16}" width="${w * part}" height="${gap * .68}" fill="${INK}"/>` : '') + seg(x, top + gap, end, top + gap, RULE, 1); }
      return o;
    }).join('') + [[136, d.words.row, d.from == null ? '' : say(d.words.now, { a: joined(num(d.from), d.suffix) })], [y0 + 28, d.words.erased, '']].map(([y, k, v]) => wrap(k, 134, 20).map((s, j) => txt(0, y + j * 26, s, 'b')).join('') + (v ? txt(0, y + 28, v, 'mid') : '')).join('');
  }, d => d.items.map(p => `${p.k} ${amt(p.cut, d.unit, d.digits)}`).join(', '));
  put('tbOption', 'option', d => {
    const w = d.words, r = d.items.map(p => calc(p, d)), kinds = { cost: p => p.cost == null ? NONE : p.cost ? joined(num(p.cost, d.items.every(q => (q.cost ?? 0) % 1 === 0) ? 0 : 1), w.money) : w.none, join: p => p.join ?? NONE, back: (p, c) => p.cost === 0 ? w.na : c.open ? NONE : c.back ? joined(c.back, w.month) : w.never, net: (p, c) => p.cost === 0 ? w.lost : money(c.net, w) };
    const row = (h, f) => `<tr><th>${h}</th>${d.items.map((p, i) => `<td class="${p.k === d.key ? 'on' : ''}">${f(p, r[i])}</td>`).join('')}</tr>`;
    return (d.show || Object.keys(kinds)).slice(0, 5).map(q => typeof q === 'string' ? kinds[q] ? row(w[q], kinds[q]) : '' : row(q.name, p => p[q.key] == null || p[q.key] === '' ? NONE : p[q.key])).join('');
  });
  put('badCase', 'option', d => { const p = d.items.find(q => q.k === d.key), part = d.badShare ?? .5; if (!p || !d.words.bad) return ''; const c = calc({ cut: p.cut == null ? null : p.cut * part, cost: p.cost }, d), need = { net: c.net, back: c.back, cost: p.cost, cut: p.cut }; if (['net', 'back', 'cost', 'cut'].some(k => d.words.bad.includes('{' + k + '}') && k !== 'back' && need[k] == null) || c.open) return say(WORDS.halfOpen, { key: p.k }); return say(d.words.bad, { key: p.k, net: money(c.net, d.words), back: c.back ? joined(c.back, d.words.month) : d.words.never, cost: joined(num(p.cost, 1), d.words.money), cut: joined(num(rd(p.cut * part, 3), 0), d.unit) }); });

  /* 09 위에서 아래로 읽는 일정. 줄 하나가 한 주 */
  put('lgPlan', 'plan', d => {
    const per = d.per || 4, N = d.months.length * per, gap = Math.min(33, 556 / N), y0 = 64, n = d.tasks.length, W = 1320 / n, few = gap < 20;
    let o = seg(0, y0, 1440, y0, INK, 3);
    for (let i = 0; i < N; i++) {
      const y = y0 + i * gap, end = (i + 1) % per === 0, on = i === d.decide;
      if (on) o += pen(120, y + 2, 1318, gap - 4) + txt(132, y + gap * .69, d.decideNote, 'b');
      if (!few || i % per === 0) o += txt(0, y + Math.max(17, gap * .69), few ? d.months[i / per] : `${d.months[Math.floor(i / per)]} ${joined(i % per + 1, d.unit)}`, on ? 'b' : 't16 dim', on ? '' : `style="font-size:${Math.min(20, Math.max(16, 112 / wide(`${d.months[Math.floor(i / per)]} ${joined(i % per + 1, d.unit)}`, 1)))}px"`);
      o += seg(0, y + gap, 1440, y + gap, end ? INK : RULE, 1);
    }
    d.tasks.forEach(([k, who, a, b], j) => {
      const x = 120 + j * W;
      o += txt(x, 22, k, n > 6 ? 't16 b' : 'b') + txt(x, 48, who, 't16 dim');
      if (a == null || b == null) { o += txt(x, y0 + 24, `${WORDS.span} ${NONE}`, 't16 dim'); return; }
      for (let i = a; i < b; i++) o += `<rect x="${x}" y="${y0 + i * gap + 1}" width="${W - 26}" height="${gap - 2}" fill="#D9D9D9"/>`;
      if (d.decide == null || b < d.decide || b >= d.decide + 1) o += txt(x, y0 + b * gap + Math.max(18, gap * .7), joined(num(b - a), d.unit), 't16 b');
    });
    return o;
  }, d => d.decideNote);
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


