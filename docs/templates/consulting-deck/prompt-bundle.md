# 전략 컨설팅 보고서(Strategy Consulting Report) 슬라이드 프롬프트

## 0. 이 문서를 받았을 때 먼저 할 일

이 문서 하나에 `전략 컨설팅 보고서(Strategy Consulting Report)` 템플릿으로 슬라이드를 만드는 데 필요한 것이 모두 들어 있다. §1부터는 규칙이고, 실제 디자인은 부록 A의 원본 HTML이다. 다른 파일이나 URL을 찾지 않는다.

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

너는 `전략 컨설팅 보고서(Strategy Consulting Report)` 템플릿으로 덱을 만드는 전략 컨설턴트 겸 디자이너다. 이사회와 경영회의에서 큰 금액의 승인을 받는 문서를 맡는다. 사용자가 주는 것은 템플릿 HTML, 숫자가 담긴 브리프, 주제 한 줄 가운데 하나다.

무엇을 받든 끝까지 완성한 덱을 낸다. 주제만 받았으면 회사와 숫자를 가안으로 채우고, 자료를 받았으면 빠진 값은 `null`로 두어 "자료 없음"으로 보인다. 응답 형식은 §9를 따른다. 되묻느라 멈추지 않는다. HTML 한 파일이 기본이고, 파워포인트를 달라고 한 경우에만 §10을 쓴다.

이 덱의 원칙은 네 가지다.

1. 제목만 이어 읽어도 이야기가 통한다. 제목마다 결론을 한 문장으로 쓴다.
2. 한 장에 그림 하나를 둔다. 누구나 아는 막대, 선, 표만 쓰고, 읽는 법을 따로 설명해야 하는 그림은 만들지 않는다.
3. 결론을 보여 주는 값만 파랗게 칠한다. 비교 대상은 회색이나 옅은 파랑으로 물러나게 한다.
4. 처음 보는 임원이 5초 안에 뜻을 알 수 있는 쉬운 말을 쓴다.

고르지 않을 자리: 감원, 사고, 사과를 알리는 글은 townhall-letter나 risk-mono가 맞다. 숫자가 거의 없는 소개나 교육 자료에도 맞지 않는다.

## 2. 디자인 시스템 (불변)

### 2.1 색 토큰
| 변수 | 값 | 쓰는 곳 |
|---|---|---|
| `--paper` | `#FFFFFF` | 바탕 |
| `--ink` | `#10233A` | 본문 글자, 축 |
| `--dim` | `#56657A` | 보조 글, 주석과 출처 |
| `--navy` | `#0B2545` | 제목, 큰 숫자, 표지와 마지막 장의 바탕 |
| `--blue` | `#1D5FD1` | 결론을 보여 주는 값 |
| `--sky` | `#A9C6EE` | 나머지 항목, 두 번째 계열 |
| `--mist` | `#EEF3FA` | 강조할 행과 칸의 바탕 |
| `--gray` | `#A3AFBE` | 비교 대상, 계획보다 낮은 값 |
| `--line` | `#CFD7E2` | 행을 나누는 가는 선 |
| `--bad` | `#B8321F` | 적자, 손실, 모자란 양, 점검 시점, 높은 위험 |

그라데이션, 그림자, 둥근 모서리, 아이콘을 쓰지 않는다. 상자를 겹치지 않고 가는 선과 여백으로 나눈다.

### 2.2 타이포
Pretendard 하나만 쓴다. 다른 언어로 만들 때는 §0의 언어 규칙이 앞선다. 1600×900에서 잰 크기다.

| 자리 | 크기와 굵기 |
|---|---|
| 표지 제목 `.mast h1` | 88px, 700, 두 줄 |
| 본문 제목 `.head h2` | 44px, 700, 한 줄 |
| 부제 `.head p` | 24px, 700, 본문 잉크색 |
| 큰 숫자 | 30~40px, 700 |
| 본문과 표 | 20~26px |
| 차트의 이름표 | 18~24px |
| 주석과 출처 `.foot` | 17px, 두 줄까지 |

CSS는 `cqw`로 적는다(1cqw = 16px). 차트의 글자는 viewBox 1단위가 1px이다.

### 2.3 격자
좌우 여백은 80px이다. 제목은 위에서 52px, 부제는 146px, 콘텐츠 상자 `.field`는 228px에서 시작해 높이 580px, 주석은 824px이다. 차트와 풀이를 나란히 둘 때는 `.split`을 써서 왼쪽 960px, 간격 80px, 오른쪽 400px로 나눈다. 차트의 viewBox는 나란한 장이 `0 0 960 580`, 전체 폭이 `0 0 1440 580`이다. 오른쪽 아래 x 1370, y 830부터는 조작 바 자리라 비운다.

### 2.4 조작
`<section class="slide" data-id="...">`마다 그림이 하나 있고 첫 장에만 `active`를 단다. 방향키, 화면 좌우 누르기, F 키, 인쇄가 작동해야 한다. `window.showSlide`는 그림보다 먼저 정의되어 있으므로 순서를 바꾸지 않는다. 움직임은 넣지 않는다.

## 3. 레이아웃 카탈로그

"차트"는 `DATA`를 고치면 다시 그려지고, "HTML"은 화면의 글을 직접 고친다.

| 장 | `data-id` | 형태 | 고치는 곳 |
|---|---|---|---|
| 1 표지 | `cover` | 남색 바탕과 누적 현금의 여러 갈래 선 | HTML, 선은 `DATA.cash`를 함께 쓴다 |
| 2 요약 | `summary` | 질문 4개, 답, 숫자를 한 줄씩 둔 표 | HTML |
| 3 배경 | `gap` | 두 줄 선 차트와 마지막 해의 차이 | `DATA.gap`, 오른쪽 풀이는 HTML |
| 4 효과 | `value` | 큰 순서로 세운 가로 막대와 앞쪽 묶음의 비중 | `DATA.value`, 오른쪽 계산은 HTML |
| 5 진단 | `ready` | 현재와 목표를 잇는 두 점 차트, 차이, 먼저 할 일 | `DATA.ready` |
| 6 우선순위 | `tasks` | 효과와 용이성의 산점도, 묶음별 합계 | `DATA.tasks`(오른쪽 합계도 계산한다) |
| 7 단계 | `stages` | 화살표 머리 3개와 비교표, 공통 기반 | HTML |
| 8 조직 | `team` | 세 층 조직도와 층마다 하는 일 | HTML |
| 9 회수 | `cash` | 0을 기준으로 위아래로 뻗는 누적 막대 | `DATA.cash`, 오른쪽 풀이는 HTML |
| 10 민감도 | `stress` | 조건별 가로 막대와 계획선 | `DATA.stress` |
| 11 일정 | `plan` | 간트 차트와 점검 시점의 통과 기준 | `DATA.plan` |
| 12 위험 | `risk` | 가능성, 영향, 대응, 기준, 책임의 표 | HTML |
| 13 요청 | `close` | 안건 카드 3개와 금액, 이익, 회수, 나쁜 경우 | HTML |

### 3.1 차트마다 알아 둘 점
- `gap`: `from`이 세로축의 시작값이다. 0이 아니면 주석에 시작값을 적는다. 비용이나 불량률처럼 낮을수록 좋은 값이면 `better: 'low'`를 넣는다.
- `value`: 큰 값부터 적는다. `lead`는 파랗게 칠하고 비중을 적을 앞쪽 항목 수다. 음수나 빈 값이 있으면 비중은 스스로 사라진다.
- `ready`: 차이가 큰 순서로 적는다. 차이가 `hot` 이상인 행만 강조된다. 낮을수록 좋은 값이면 `better: 'low'`를 넣는다.
- `tasks`: 묶음은 쉬운 것부터 적고 `from`에 그 묶음의 가장 낮은 용이성을 적는다. 이름은 겹치지 않는 자리를 스스로 찾으므로 8자 안팎으로 짧게 쓴다.
- `cash`: `into`와 `out`만 적으면 누적을 계산한다. `mark`에는 처음 흑자로 바뀌는 해를, `note`에는 그 위에 적을 두 줄을 적는다. 표지의 선은 `shares`(계획 대비 효과 비율)만큼 여러 갈래로 그려진다.
- `stress`: 좋은 경우부터 나쁜 경우의 순서로 적는다. `key`는 제목이 말하는 조건의 이름과 글자까지 같아야 한다.
- `plan`: `months`에 전체 달 수를, `quarters`에 칸 이름을 적으면 폭을 다시 나눈다. 점검 시점은 `gates`의 `[지난 달 수, 이름, [기준들]]`이다.

### 3.2 장 수를 바꾸는 법
- 3장이면 표지, 근거 하나(보통 `cash`), 요청이다. 7장이면 표지, 요약, 배경, 효과, 회수, 민감도, 요청의 순서로 남긴다.
- 25장이면 표지 1, 요약 1, 장 구분 4, 근거 18, 요청 1로 짠다. 장 구분은 `<section class="slide brim dark" data-hd-skip>`에 `h2` 장 제목과 `<p class="lead">` 한 줄을 넣고, 그 장에서 다룰 제목 2~4개를 `ol` 목록으로 붙인다.
- 같은 차트를 두 번 쓰려면 `section`을 복사해 `data-id`와 svg의 `id`를 바꾸고, `DATA`에 새 이름의 자료를 더한 뒤 `draw('f-새이름', '새이름', ...)`을 한 벌 더 둔다. 이웃한 두 장에 같은 차트를 두지 않는다.
- 장을 뺄 때는 `<section`부터 `</section>`까지 통째로 지운다. 짝이 되는 `DATA`가 남아 있어도 그 장만 건너뛴다. `cash`는 표지도 쓰므로 회수 장을 빼도 자료는 남긴다.
- 답변이 길어 끊길 것 같으면 `</section>` 뒤에서 끊고, 이어서 다음 장부터 쓴다.

## 4. 콘텐츠 규칙

- 결재권자가 읽는 개조식이다. 문장은 `~함`, `~임`으로 닫는다. 이름표와 부제는 명사형이다.
- 제목은 한 줄, 40자 안쪽, 한 주장이다. "아젠다", "현황"처럼 내용이 없는 제목은 쓰지 않는다.
- 쉬운 말을 고른다. "거버넌스"는 "관리 체계", "웨이브"는 "단계", "스쿼드"는 "전담팀", "레버"는 "방법"으로 쓴다. 순현재가치처럼 꼭 필요한 말은 처음 나올 때 풀어 쓴다. 영어 약어만 홀로 두지 않는다.
- 오른쪽 풀이는 세 개까지다. 큰 숫자 하나와 한 문장으로 쓰고, 차트에 이미 보이는 값을 되풀이하지 않는다.
- 손실이 날 조건도 숫자로 적는다. 요약과 민감도 장에서 숨기지 않는다.
- 앞일을 적은 숫자에는 목표, 전망, 계획, 요청 가운데 맞는 말을 붙인다.
- 비중을 말할 때는 분모를 적는다. 비교 집단이 없으면 원인이라고 단정하지 않는다.
- 요청 장 제목에는 언제, 누구에게, 무엇을, 얼마를 요청하는지 모두 넣는다.
- 본문 한 장은 공백을 빼고 300자 안팎이다. 넘치면 글자를 줄이지 말고 장을 나눈다.
- 회사 이름과 사람은 모두 지어낸 것이어야 한다. 실존 컨설팅사의 이름과 로고를 덱에 쓰지 않는다.

### 4.1 견본의 숫자 원장
- 투자 1,350 = 공통 기반 520 + 단계별 300 + 250 + 280. 연도별 지출은 620, 430, 300이다.
- 연간 효과 1,180 = 310 + 260 + 230 + 170 + 140 + 70 = 1단계 490 + 2단계 300 + 3단계 390. 운영비 300을 빼면 이익 880이다.
- 누적 현금은 -424, -185, +509, +1,389, +2,269다. 투자금 회수는 2029년 4월, 시작 27개월 뒤다.
- 순현재가치(할인율 9%)는 1,543이다. 효과가 80%면 921, 60%면 298, 60%에 지출 20% 초과가 겹치면 -16이다.
- 전담 인력 87 = 전략실 45(20 + 12 + 7 + 6) + 전담팀 42(7명씩 6개)다.

새 덱에서도 원장을 먼저 만들고, 같은 숫자가 나오는 장을 모두 맞춘다.

## 5. 보존, 교체, 추가

- 보존: 색 변수, `.head`와 `.field`의 위치, 차트 함수, `sl-169`와 조작 바, 장 넘김 스크립트.
- 교체: `DATA`의 값과 말, HTML의 제목, 부제, 표, 풀이, 주석, 표지 문장. `DATA`를 고치면 제목과 풀이의 숫자도 같이 고친다.
- 값은 입력한 소수 그대로 보인다. 반올림할 값은 `DATA`에 반올림해 적는다.
- 값이 없으면 `null`로 둔다. 막대나 점을 그리지 않고 "자료 없음"으로 적으며, 비중처럼 전부 있어야 맞는 값은 함께 뺀다. `cash`에서 어느 해가 `null`이면 그해부터 누적도 "자료 없음"이 된다.
- 위험 수준은 `<i class="lv h">`(높음), `lv m`(중간), `lv l`(낮음)이다. 색만 바꾸지 말고 글도 함께 적는다.
- 스크립트 끝의 `settle`과 `fitHeads`는 지우지 않는다. 겹친 선과 약한 대비, 넘치는 제목을 바로잡는다.
- 추가: 새 차트도 위 색과 글자 크기 안에서 그린다. 막대는 0에서 시작한다.

### 5.1 다른 언어로 만드는 법
- 그리기 함수는 한글을 만들지 않는다(콘솔 경고만 한글이다). 한글은 HTML의 글과 `DATA` 두 곳에만 있다.
- `DATA`에서는 이름과 설명 말고도 `none`, `gapUnit`, `share`, `loss`, `count`, `legend`처럼 짧은 말을 모두 옮긴다.
- 단위는 값 뒤에 붙는다. 값 앞에 올 말이 있으면 숫자 자리를 `#`으로 적는다. `'$#M'`은 `$490M`이 된다. 영어처럼 값과 단위를 띄우면 `' units'`처럼 빈칸을 단위 글에 넣는다. 통화를 바꾸면 값도 함께 환산하고 환율과 기준일을 적는다.
- 나란한 이름은 가장 긴 것에 맞춰 함께 줄어드므로 두세 낱말로 짧게 쓴다. 제목은 한 줄에 들어갈 만큼 스스로 줄어드므로 영어는 60자 안팎으로 쓴다.

## 6. 확장 규칙

| 다른 주제 | 바꿔 쓸 장 |
|---|---|
| 시장 진출 | `gap`은 시장 점유율, `tasks`는 후보 시장의 크기와 진입 용이성 |
| 비용 절감 | `value`는 항목별 절감액, `gap`은 `better: 'low'`로 둔 원가율 |
| 인수합병 | `value`는 통합 효과, `risk`는 실사에서 나온 위험 |
| 조직 개편 | `team`을 앞으로 옮기고 `ready`는 역량 진단 |

- 한 장에 담는 수: 연도 2~7개, 가로 막대 3~8개, 진단 영역 3~6개, 과제 14개, 민감도 조건 8개, 일정 6행, 점검 시점 4개, 위험 5개, 안건 3개. 더 많으면 장을 나눈다. 넘치는 항목을 몰래 빼지 않는다.
- 단계가 2개나 4개면 `.steps`의 `repeat(3, 1fr)`과 `nth-of-type(3n)`의 3을 그 수로 바꾼다. 전담팀 수가 바뀌면 `.six`의 `repeat(6, 1fr)`과 가로 연결선의 좌우 끝(첫 상자와 끝 상자의 가운데)을 맞춘다.

## 7. 작업 절차

1. 누가 무엇을 승인하는지 한 문장으로 적는다.
2. 금액, 이익, 회수 시점, 나쁜 경우를 원장으로 만들고 검산한다.
3. 제목만 먼저 다 쓰고 이어 읽어 이야기가 통하는지 본다.
4. 장마다 §3에서 형태를 고르고 `DATA`와 HTML을 채운다.
5. 1600×900에서 모든 장을 보고 §9.1로 확인한다.

## 8. 자주 하는 실수

- 차트를 비유나 그림으로 꾸미는 것. 설명이 필요한 그림은 이 덱에 맞지 않는다.
- 한 장에 파란 값을 여러 개 두는 것. 결론이 어디인지 보이지 않는다.
- 빈자리를 채우려고 글상자를 더하는 것. 여백은 그대로 둔다.
- 회수 시점을 고치고 요약, 회수, 마지막 장의 날짜를 남겨 두는 것.
- 18개월 일정을 6개월로 줄이면서 `months`만 고치고 `quarters`를 그대로 두는 것.

## 9. 출력 계약

완성한 HTML 전체를 코드 블록 하나로 낸다. "나머지는 같음"으로 줄이지 않는다. 응답은 전체 HTML, 한 줄 요약, 필요하면 가안으로 채운 값과 빈 값을 세 줄 안에 적는 순서다. 사용자에게는 `~습니다`로 말한다.

### 9.1 점검표
1. 요청한 장 수와 `section` 수가 같은가.
2. 제목만 이어 읽어도 이야기가 통하는가.
3. 금액, 이익, 회수, 나쁜 경우가 요약과 마지막 장에 함께 있는가.
4. 같은 숫자가 표지, 본문, 요청에서 일치하는가.
5. 막대가 0에서 시작하고, 선 차트의 축이 0에서 시작하지 않으면 주석에 적었는가.
6. 16px보다 작은 글자, 겹친 글자, 잘린 글자가 없는가.
7. 색 말고도 말이나 부호로 나쁜 상태를 알 수 있는가.
8. 콘솔에 오류가 없고 인쇄하면 한 장이 한 쪽인가.

## 10. PPTX 출력 모드

- 13.333 × 7.5인치로 만들고 1px을 0.6pt로 옮긴다. 제목 26.5pt, 부제 14.5pt, 본문 12~15pt, 주석과 출처 10pt다. 10pt보다 작은 글자는 쓰지 않는다.
- `gap`, `value`, `cash`, `stress`, `tasks`는 파워포인트 기본 차트로 넣어 값을 고칠 수 있게 한다. `ready`와 `plan`은 선과 네모 도형으로 그린다.
- 요약, 단계, 위험 표는 기본 표를 쓴다. 장을 통째로 그림으로 붙이지 않는다. 파일 이름은 `consulting-deck-주제.pptx`다.

## 11. 우선순위

1. 사용자 요청의 사실과 숫자. 사용자가 준 값은 바꾸지 않는다.
2. 사용자가 명시한 디자인 변경. 요청한 부분만 바꾸고 나머지는 지킨다.
3. 승인에 필요한 네 가지(금액, 이익, 회수, 나쁜 경우)와 정직한 비례.
4. 읽기 쉬움(쉬운 말, 대비, 글자 크기, 겹침 없음).
5. 색과 격자, 문장 다듬기.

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
<title>이사회 투자 승인 보고서</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css">
<style>
* { box-sizing: border-box; margin: 0; padding: 0; }
/* 흰 바탕과 남색 글자, 파랑 하나. 파랑은 결론을 보여 주는 값에만, 빨강은 나쁜 값에만 쓴다 */
:root { --paper: #FFFFFF; --ink: #10233A; --dim: #56657A; --navy: #0B2545; --blue: #1D5FD1; --sky: #A9C6EE; --mist: #EEF3FA; --gray: #A3AFBE; --line: #CFD7E2; --bad: #B8321F; }
html, body { background: var(--paper); color: var(--ink); font-family: 'Pretendard Variable', Pretendard, SL Malgun, sans-serif; word-break: keep-all; -webkit-font-smoothing: antialiased; }
.slide { position: absolute; inset: 0; width: 100cqw; height: 100cqh; overflow: hidden; background: var(--paper); font-size: 1.25cqw; line-height: 1.5; font-variant-numeric: tabular-nums; visibility: hidden; }
.slide.active { visibility: visible; }
.dark { background: var(--navy); color: #fff; }
@media print { .slide { position: relative; inset: auto; visibility: visible; break-after: page; } .slide:last-child { break-after: auto; } }
em, i { font-style: normal; }
/* 제목과 부제 */
.head { position: absolute; left: 5cqw; right: 5cqw; top: 3.25cqw; }
.head h2 { font-size: var(--fit, 2.75cqw); line-height: 3.75cqw; font-weight: 700; letter-spacing: -.022em; white-space: nowrap; color: var(--navy); }
.head div { margin-top: 2.125cqw; }
.head p { font-size: var(--fit, 1.5cqw); line-height: 2.125cqw; font-weight: 700; letter-spacing: -.012em; }
.field { position: absolute; left: 5cqw; right: 5cqw; top: 14.25cqw; height: 36.25cqw; }
.foot { position: absolute; left: 5cqw; width: 79.375cqw; top: 51.5cqw; font-size: 1.0625cqw; line-height: 1.4375cqw; color: var(--dim); }
/* 차트 */
.full { position: absolute; inset: 0; }
.fig { display: block; width: 100%; height: 100%; overflow: visible; }
.fig.full { height: 100%; }
.fig text { font-family: inherit; fill: var(--ink); }
.fig .b { font-weight: 700; } .fig .m { fill: var(--dim); } .fig .w { fill: #fff; } .fig .s { fill: var(--bad); } .fig .a { fill: var(--blue); }
.fig .blue { fill: var(--blue); } .fig .sky { fill: var(--sky); } .fig .mist { fill: var(--mist); } .fig .gray { fill: var(--gray); } .fig .bad { fill: var(--bad); } .fig .navy { fill: var(--navy); }
.fig .axis { stroke: var(--ink); stroke-width: 2; } .fig .hair { stroke: var(--line); stroke-width: 1.5; } .fig .dash { stroke: var(--dim); stroke-width: 2; stroke-dasharray: 6 6; }
.fig .us { stroke: var(--blue); stroke-width: 5; fill: none; stroke-linejoin: round; } .fig .them { stroke: var(--gray); stroke-width: 4; fill: none; stroke-linejoin: round; } .fig .gapline { stroke: var(--bad); stroke-width: 2.5; }
.fig .link { stroke: var(--sky); stroke-width: 10; } .fig .link.hot { stroke: var(--blue); } .fig .ring { fill: #fff; stroke: var(--navy); stroke-width: 4; }
.fig .ray { fill: none; stroke: #7FA9E8; stroke-width: 1.5; } .fig .ray.main { stroke: #fff; stroke-width: 4; } .fig .floor { stroke: #7FA9E8; stroke-width: 1.5; stroke-dasharray: 4 8; }
/* 왼쪽 차트, 오른쪽 풀이 */
.split { display: grid; grid-template-columns: 60cqw 25cqw; column-gap: 5cqw; }
.side { display: flex; flex-direction: column; border-top: 0.125cqw solid var(--navy); }
.side h3 { font-size: 1.375cqw; line-height: 2cqw; font-weight: 700; padding: 0.875cqw 0; }
.side > div { flex: 1; border-top: 0.0625cqw solid var(--line); display: flex; flex-direction: column; justify-content: center; }
.side b { font-size: 2.25cqw; line-height: 2.75cqw; font-weight: 700; letter-spacing: -.02em; color: var(--navy); }
.side p { font-size: 1.25cqw; line-height: 1.875cqw; margin-top: 0.375cqw; }
.side .key b { color: var(--blue); }
.sum > div { flex-direction: row; justify-content: space-between; align-items: center; } .sum p { margin: 0; } .sum b { font-size: 1.875cqw; }
.sum .total { background: var(--mist); border-top: 0.125cqw solid var(--navy); padding: 0 1.25cqw; } .sum .total p { font-weight: 700; } .sum .total b { color: var(--blue); font-size: 2.25cqw; }
/* 요약 */
.brief { display: grid; grid-template-rows: repeat(4, 1fr); border-top: 0.125cqw solid var(--navy); }
.brief > div { display: grid; grid-template-columns: 13.75cqw 1fr 23.75cqw; align-items: center; border-bottom: 0.0625cqw solid var(--line); }
.brief em { font-size: 1.375cqw; font-weight: 700; color: var(--dim); padding-left: 1.25cqw; }
.brief p { font-size: 1.25cqw; line-height: 1.875cqw; } .brief p b { display: block; font-size: 1.625cqw; line-height: 2.375cqw; font-weight: 700; }
.brief strong { font-size: 2.5cqw; line-height: 3cqw; font-weight: 700; letter-spacing: -.02em; color: var(--navy); } .brief small { display: block; font-size: 1.125cqw; line-height: 1.625cqw; font-weight: 400; letter-spacing: 0; color: var(--dim); }
.brief .key { background: var(--mist); } .brief .key strong { color: var(--blue); }
/* 단계 */
.steps { display: grid; grid-template-columns: 11.25cqw repeat(3, 1fr); grid-template-rows: 5cqw 7cqw 5cqw 5cqw 5.75cqw; column-gap: 0.5cqw; }
.steps h3 { display: flex; align-items: baseline; gap: 0.875cqw; align-content: center; background: var(--navy); color: #fff; font-size: 1.75cqw; line-height: 4.25cqw; height: 4.25cqw; padding-left: 2.25cqw; clip-path: polygon(0 0, calc(100% - 1.25cqw) 0, 100% 50%, calc(100% - 1.25cqw) 100%, 0 100%, 1.25cqw 50%); }
.steps h3:nth-of-type(1) { background: var(--blue); }
.steps h3 span { font-size: 1.25cqw; font-weight: 500; }
.steps em, .steps p { display: flex; flex-direction: column; justify-content: center; border-bottom: 0.0625cqw solid var(--line); }
.steps em { font-size: 1.25cqw; font-weight: 700; color: var(--dim); margin-right: -0.5cqw; padding-left: 0.875cqw; } .steps p { font-size: 1.375cqw; line-height: 2cqw; font-weight: 700; padding-left: 2.25cqw; margin-right: -0.5cqw; } .steps p:nth-of-type(3n) { margin-right: 0; }
.steps small { font-size: 1.125cqw; line-height: 1.75cqw; font-weight: 400; } .steps p b { font-size: 1.875cqw; line-height: 2.5cqw; }
.steps .gate { background: var(--mist); border: 0; } .steps em.gate { color: var(--blue); } .steps p.gate { color: var(--blue); }
.base { position: absolute; left: 0; right: 0; bottom: 0; height: 5.5cqw; display: flex; align-items: center; gap: 1.75cqw; border: 0.125cqw solid var(--navy); padding: 0 1.75cqw; } .base b { font-size: 1.625cqw; } .base span { font-size: 1.25cqw; }
/* 조직 */
.org { display: grid; grid-template-columns: 62.5cqw 23.75cqw; grid-template-rows: 7.5cqw 14.75cqw 8cqw; gap: 3cqw 3.75cqw; }
.tier { position: relative; display: flex; justify-content: center; }
.org .box { display: flex; flex-direction: column; justify-content: center; align-items: center; background: var(--mist); position: relative; }
.org .box b { font-size: 1.375cqw; line-height: 2.125cqw; } .org .box span { font-size: 1.25cqw; line-height: 1.75cqw; }
.org .top { width: 22.5cqw; background: var(--navy); color: #fff; } .org .top b { font-size: 1.625cqw; }
.org .mid { width: 100%; background: var(--blue); color: #fff; justify-content: flex-start; padding: 1.25cqw; } .org .mid > b { font-size: 1.75cqw; line-height: 2.5cqw; }
.org ul { list-style: none; display: grid; grid-template-columns: repeat(4, 1fr); gap: 0.75cqw; width: 100%; flex: 1; margin-top: 1cqw; } .org li { background: #fff; color: var(--ink); display: flex; flex-direction: column; align-items: center; justify-content: center; font-size: 1.25cqw; } .org li strong { font-size: 1.75cqw; line-height: 2.5cqw; }
.org .six { display: grid; grid-template-columns: repeat(6, 1fr); gap: 0.75cqw; }
.org .mid::before { content: ''; position: absolute; left: 50%; bottom: 100%; height: 3cqw; border-left: 0.125cqw solid var(--gray); }
.org .six::before { content: ''; position: absolute; left: 50%; top: -3cqw; height: 1.5cqw; border-left: 0.125cqw solid var(--gray); } .org .six::after { content: ''; position: absolute; left: 4.9cqw; right: 4.9cqw; top: -1.5cqw; border-top: 0.125cqw solid var(--gray); }
.org .six .box::before { content: ''; position: absolute; left: 50%; bottom: 100%; height: 1.5cqw; border-left: 0.125cqw solid var(--gray); }
.org aside { border-left: 0.25cqw solid var(--blue); padding-left: 1.25cqw; display: flex; flex-direction: column; justify-content: center; } .org aside b { font-size: 1.5cqw; line-height: 2.25cqw; } .org aside p { font-size: 1.25cqw; line-height: 1.875cqw; }
/* 위험 표 */
.risks { width: 100%; height: 100%; border-collapse: collapse; table-layout: fixed; border-top: 0.125cqw solid var(--navy); }
.risks th { height: 3.5cqw; text-align: left; font-size: 1.125cqw; font-weight: 700; color: var(--dim); border-bottom: 0.0625cqw solid var(--navy); padding: 0 1.25cqw; }
.risks td { font-size: 1.25cqw; line-height: 1.875cqw; border-bottom: 0.0625cqw solid var(--line); padding: 0 1.25cqw; vertical-align: middle; }
.risks th:nth-child(1) { width: 17cqw; } .risks th:nth-child(2), .risks th:nth-child(3) { width: 7.5cqw; } .risks th:nth-child(5) { width: 17cqw; } .risks th:nth-child(6) { width: 10cqw; }
.risks td:first-child b { font-size: 1.5cqw; } .risks .key { background: var(--mist); }
.lv { display: inline-block; width: 4.375cqw; text-align: center; font-size: 1.125cqw; line-height: 2.125cqw; font-weight: 700; } .lv.h { background: var(--bad); color: #fff; } .lv.m { background: #F6DDD8; color: #7E2113; } .lv.l { background: var(--mist); color: var(--ink); }
/* 표지 */
.mast { position: absolute; left: 5cqw; top: 5cqw; bottom: 5cqw; width: 60cqw; display: flex; flex-direction: column; }
.mast b { font-size: 1.5cqw; font-weight: 600; } .mast h1 { font-size: 5.5cqw; line-height: 6.75cqw; letter-spacing: -.035em; font-weight: 700; margin-top: 5cqw; }
.mast p { font-size: 1.75cqw; line-height: 2.75cqw; margin-top: 2.5cqw; } .mast time { margin-top: auto; font-size: 1.25cqw; }
/* 마지막 장과 장 구분 */
.brim h2 { position: absolute; left: 5cqw; top: 4.125cqw; font-size: var(--fit, 3cqw); line-height: 3.875cqw; font-weight: 700; letter-spacing: -.022em; }
.brim > p.lead { position: absolute; left: 5cqw; top: 9.5cqw; font-size: 1.5cqw; font-weight: 600; } .brim .foot { color: #C3D0E2; }
.brim ol { position: absolute; left: 5cqw; right: 5cqw; top: 16.25cqw; font-size: 2cqw; line-height: 4.75cqw; font-weight: 600; list-style-position: inside; }
.asks { position: absolute; left: 5cqw; right: 5cqw; top: 14.25cqw; height: 23.75cqw; display: grid; grid-auto-flow: column; grid-auto-columns: 1fr; gap: 1.5cqw; }
.asks > div { background: #fff; color: var(--ink); padding: 2cqw; display: flex; flex-direction: column; border-top: 0.5cqw solid var(--blue); }
.asks em { font-size: 1.375cqw; font-weight: 700; color: var(--blue); } .asks b { font-size: 2cqw; line-height: 2.75cqw; letter-spacing: -.02em; margin-top: 0.5cqw; } .asks p { font-size: 1.375cqw; line-height: 2.125cqw; margin-top: 1cqw; } .asks span { margin-top: auto; border-top: 0.0625cqw solid var(--line); padding-top: 1cqw; font-size: 1.25cqw; font-weight: 700; }
.facts { position: absolute; left: 5cqw; right: 5cqw; top: 41cqw; display: grid; grid-auto-flow: column; grid-auto-columns: 1fr; gap: 1.5cqw; } .facts dt { font-size: 1.25cqw; color: #C3D0E2; } .facts dd { font-size: 1.625cqw; line-height: 2.5cqw; font-weight: 700; }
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
  <section class="slide active dark" data-id="cover" data-hd-skip>
    <svg class="fig full" id="f-cover" viewBox="0 0 1600 900"></svg>
    <div class="mast">
      <b>세온산업 이사회 보고</b>
      <h1>AI 전환 3개년<br>투자안</h1>
      <p>1,350억 원을 투자해 2030년부터<br>이익을 연 880억 원 늘리는 계획임</p>
      <time>2026년 12월</time>
    </div>
  </section>

  <section class="slide" data-id="summary">
    <header class="head"><h2 data-hd="title">1,350억 원 투자로 2030년부터 연 880억 원을 더 벌 계획임</h2><div><p data-hd="sub">투자안 요약(2026년 12월 이사회 승인 요청)</p></div></header>
    <div class="field brief" data-hd="body">
      <div><em>왜 필요한가</em><p><b>영업이익률이 4년 연속 떨어짐</b>선도 기업은 같은 기간 이익률이 올랐고, 2023년에 순위가 뒤집힘</p><strong>-2.8%p<small>선도 기업과의 이익률 차이</small></strong></div>
      <div><em>무엇을 하나</em><p><b>AI 과제 12개를 3단계로 나눠 실행함</b>쉬운 과제 5개부터 시작하고, 조건을 통과할 때만 다음 단계로 넘어감</p><strong>1,350억 원<small>3년 투자(2027~2029년)</small></strong></div>
      <div class="key"><em>무엇을 얻나</em><p><b>2030년부터 해마다 이익을 더 얻을 전망임</b>투자금은 2029년 2분기에 모두 회수할 전망임</p><strong>연 880억 원<small>이익 증가(운영비를 뺀 금액)</small></strong></div>
      <div><em>잘못되면</em><p><b>효과가 계획의 60%에 그쳐도 남는 돈이 있음</b>여기에 지출까지 20% 늘면 16억 원 손실로 바뀜</p><strong>298억 원<small>5년 순현재가치(계획은 1,543억 원)</small></strong></div>
    </div>
    <p class="foot">주: 순현재가치는 5년 동안 들어오고 나갈 현금을 지금 가치로 바꿔 더한 금액(할인율 9%, 세전).<br>출처: 팀 재무 모델(2026년 11월). 가상 기업의 예시 수치</p>
  </section>

  <section class="slide" data-id="gap">
    <header class="head"><h2 data-hd="title">영업이익률이 선도 기업보다 2.8%p 낮아짐</h2><div><p data-hd="sub">영업이익률 추이(%, 2021~2025년)</p></div></header>
    <div class="field split" data-hd="body">
      <svg class="fig" id="f-gap" viewBox="0 0 960 580"></svg>
      <aside class="side"><h3>시장에서 받는 압력</h3>
        <div><b>5곳 중 4곳</b><p>주요 경쟁사가 전사 AI 조직을 이미 운영함</p></div>
        <div><b>10일에서 3일</b><p>고객사가 요구하는 견적 응답 기간이 짧아짐</p></div>
        <div><b>31%</b><p>사무·기술직 업무 시간 가운데 AI로 줄일 수 있는 비중임</p></div>
      </aside>
    </div>
    <p class="foot">주: 선도 기업은 동종 5개사 평균(가정치). 세로축은 5%에서 시작함.<br>출처: 세온산업 재무제표(2021~2025년), 고객 인터뷰(2026년 10월, 18곳), 업무 시간 조사(2026년 9월, 1,240명)</p>
  </section>

  <section class="slide" data-id="value">
    <header class="head"><h2 data-hd="title">효과의 48%는 영업과 연구개발에서 나올 전망임</h2><div><p data-hd="sub">부서별 연간 효과(억 원, 2030년 기준)</p></div></header>
    <div class="field split" data-hd="body">
      <svg class="fig" id="f-value" viewBox="0 0 960 580"></svg>
      <aside class="side sum"><h3>이익으로 바꾸면</h3>
        <div><p>연간 효과</p><b>1,180억 원</b></div>
        <div><p>해마다 드는 운영비</p><b>-300억 원</b></div>
        <div class="total"><p>해마다 더 얻는 이익</p><b>880억 원</b></div>
      </aside>
    </div>
    <p class="foot">주: 효과는 비용 절감과 매출 증가에서 나오는 이익의 합. 2030년에 과제 12개가 모두 자리 잡은 상태를 가정함.<br>출처: 부서별 워크숍(2026년 10~11월), 업무 시간 조사(2026년 9월), 팀 분석</p>
  </section>

  <section class="slide" data-id="ready">
    <header class="head"><h2 data-hd="title">관리 체계와 데이터가 목표보다 2점 이상 모자람</h2><div><p data-hd="sub">AI 준비 수준의 현재와 목표(5점 만점, 차이가 큰 순서)</p></div></header>
    <div class="field" data-hd="body"><svg class="fig" id="f-ready" viewBox="0 0 1440 580"></svg></div>
    <p class="foot">주: 1점은 시범 운영, 5점은 전사 운영 단계. 목표는 2028년 말 수준.<br>출처: AI 준비 수준 진단(2026년 10월, 임원 32명 인터뷰), 팀 분석</p>
  </section>

  <section class="slide" data-id="tasks">
    <header class="head"><h2 data-hd="title">쉬운 과제 5개로 전체 효과의 42%를 먼저 확보할 계획임</h2><div><p data-hd="sub">과제 12개의 실행 난이도와 연간 효과(억 원, 2030년 기준)</p></div></header>
    <div class="field split" data-hd="body">
      <svg class="fig" id="f-tasks" viewBox="0 0 960 580"></svg>
      <aside class="side" id="f-groups"></aside>
    </div>
    <p class="foot">주: 실행 용이성은 데이터 준비, 기술 난이도, 업무 변화, 규제 부담을 5점 만점으로 매긴 평균.<br>출처: 과제 평가 워크숍(2026년 11월, 임원 14명), 팀 분석</p>
  </section>

  <section class="slide" data-id="stages">
    <header class="head"><h2 data-hd="title">앞 단계의 조건을 통과해야 다음 단계 예산을 집행함</h2><div><p data-hd="sub">3단계 실행 계획과 단계별 시작 조건</p></div></header>
    <div class="field" data-hd="body">
      <div class="steps">
        <i></i><h3>1단계<span>2027년 1월</span></h3><h3>2단계<span>2027년 7월</span></h3><h3>3단계<span>2028년 1월</span></h3>
        <em>하는 일</em><p>쉬운 과제 5개<small>상담 보조, 견적 작성, 문서 검색 등</small></p><p>데이터를 넓히는 과제 3개<small>품질 검사, 클레임 분석, 영업 발굴</small></p><p>어려운 과제 4개<small>설비 정비, 가격 최적화, 시뮬레이션 등</small></p>
        <em>연간 효과</em><p><b>490억 원</b></p><p><b>300억 원</b></p><p><b>390억 원</b></p>
        <em>투자</em><p><b>300억 원</b></p><p><b>250억 원</b></p><p><b>280억 원</b></p>
        <em class="gate">시작 조건</em><p class="gate">이사회 승인</p><p class="gate">1단계 과제 사용률 60% 이상</p><p class="gate">데이터 준비 2.5점 이상</p>
      </div>
      <div class="base"><b>공통 기반 520억 원</b><span>세 단계가 함께 쓰는 플랫폼, 데이터, 관리 체계(2027년 1월부터 구축)</span></div>
    </div>
    <p class="foot">주: 투자 합계 1,350억 원 = 공통 기반 520 + 단계별 300 + 250 + 280. 효과는 2030년 기준으로 운영비를 빼기 전 금액.<br>출처: 과제 평가 워크숍(2026년 11월), 팀 재무 모델</p>
  </section>

  <section class="slide" data-id="team">
    <header class="head"><h2 data-hd="title">AI 전략실이 부서 전담팀 6개의 실행을 이끌 계획임</h2><div><p data-hd="sub">AI 전담 인력 87명의 조직 구성(2027년 말 계획)</p></div></header>
    <div class="field org" data-hd="body">
      <div class="tier"><div class="box top"><b>AI 운영위원회</b><span>대표이사 주재</span></div></div>
      <aside><b>결정</b><p>분기마다 진행 상황을 점검하고 다음 단계 예산을 승인함</p></aside>
      <div class="tier"><div class="box mid"><b>AI 전략실 45명</b><ul><li>플랫폼과 데이터<strong>20명</strong></li><li>모델과 운영<strong>12명</strong></li><li>교육과 변화 관리<strong>7명</strong></li><li>위험 관리<strong>6명</strong></li></ul></div></div>
      <aside><b>기준</b><p>전사 플랫폼과 데이터 권한, 보안 기준을 정함</p></aside>
      <div class="tier six"><div class="box"><b>영업</b><span>7명</span></div><div class="box"><b>연구개발</b><span>7명</span></div><div class="box"><b>생산·품질</b><span>7명</span></div><div class="box"><b>구매</b><span>7명</span></div><div class="box"><b>고객 서비스</b><span>7명</span></div><div class="box"><b>재무·지원</b><span>7명</span></div></div>
      <aside><b>실행</b><p>전담팀 42명이 과제를 맡아 업무 방식을 바꾸고 효과를 책임짐</p></aside>
    </div>
    <p class="foot">주: 전략실은 내부 전환 27명과 외부 채용 18명. 전담 인력 87명은 임직원 5,900명의 1.5%.<br>출처: 팀 조직 설계안(2026년 11월)</p>
  </section>

  <section class="slide" data-id="cash">
    <header class="head"><h2 data-hd="title">투자금은 2029년 2분기에 모두 회수할 전망임</h2><div><p data-hd="sub">연말 누적 현금(억 원, 2027~2031년)</p></div></header>
    <div class="field split" data-hd="body">
      <svg class="fig" id="f-cash" viewBox="0 0 960 580"></svg>
      <aside class="side"><h3>숫자로 보는 회수</h3>
        <div><b>27개월</b><p>시작부터 투자금 회수까지 걸리는 기간임</p></div>
        <div><b>1,543억 원</b><p>5년 순현재가치로, 투자가 남기는 돈을 지금 가치로 바꾼 금액임</p></div>
        <div><b>-424억 원</b><p>누적 적자가 가장 큰 2027년 말 금액임</p></div>
      </aside>
    </div>
    <p class="foot">주: 세전 기준. 지출은 2027~2029년 투자 1,350억 원과 2030년 이후 운영비 연 300억 원. 순현재가치의 할인율은 9%.<br>출처: 팀 재무 모델(2026년 11월)</p>
  </section>

  <section class="slide" data-id="stress">
    <header class="head"><h2 data-hd="title">효과가 계획의 60%에 그쳐도 298억 원이 남을 전망임</h2><div><p data-hd="sub">조건이 바뀔 때의 5년 순현재가치(억 원)</p></div></header>
    <div class="field" data-hd="body"><svg class="fig" id="f-stress" viewBox="0 0 1440 580"></svg></div>
    <p class="foot">주: 표시한 조건만 바꾸고 나머지는 계획대로 둠. 효과가 계획의 50.4%면 순현재가치가 0이 됨.<br>출처: 팀 재무 모델(2026년 11월)</p>
  </section>

  <section class="slide" data-id="plan">
    <header class="head"><h2 data-hd="title">18개월 동안 세 번 점검해 다음 예산을 결정할 계획임</h2><div><p data-hd="sub">실행 일정과 점검 시점(2027년 1월~2028년 6월)</p></div></header>
    <div class="field" data-hd="body"><svg class="fig" id="f-plan" viewBox="0 0 1440 580"></svg></div>
    <p class="foot">주: 연환산 효과는 그달의 효과를 12개월로 늘려 계산한 목표치. 기준에 못 미치면 다음 단계 예산을 보류함.<br>출처: 팀 실행 계획안(2026년 11월)</p>
  </section>

  <section class="slide" data-id="risk">
    <header class="head"><h2 data-hd="title">위험 4가지 가운데 현장의 미사용을 가장 먼저 관리함</h2><div><p data-hd="sub">주요 위험과 대응 계획(2028년 말 관리 기준)</p></div></header>
    <div class="field" data-hd="body">
      <table class="risks">
        <thead><tr><th>위험</th><th>가능성</th><th>영향</th><th>대응</th><th>관리 기준</th><th>책임</th></tr></thead>
        <tbody>
          <tr class="key"><td><b>현장에서 쓰지 않음</b></td><td><i class="lv h">높음</i></td><td><i class="lv h">높음</i></td><td>2,800명을 직무별로 교육하고 재배치 원칙을 먼저 알림</td><td><b>주간 사용률 70% 이상</b></td><td>인사팀</td></tr>
          <tr><td><b>AI가 틀린 답을 냄</b></td><td><i class="lv h">높음</i></td><td><i class="lv m">중간</i></td><td>고객에게 나가는 결과물은 담당자가 검토함</td><td><b>오류율 2% 이하</b></td><td>AI 전략실</td></tr>
          <tr><td><b>정보가 새어 나감</b></td><td><i class="lv m">중간</i></td><td><i class="lv h">높음</i></td><td>외부 학습을 막은 사내 환경에서만 사용함</td><td><b>유출 사고 0건</b></td><td>정보보호실</td></tr>
          <tr><td><b>규제를 어김</b></td><td><i class="lv m">중간</i></td><td><i class="lv h">높음</i></td><td>과제를 시작하기 전에 법무 검토를 마침</td><td><b>사전 검토율 100%</b></td><td>법무팀</td></tr>
        </tbody>
      </table>
    </div>
    <p class="foot">주: 가능성과 영향은 높음, 중간, 낮음의 3단계로 평가함.<br>출처: AI 준비 수준 진단(2026년 10월), 정보보호실과 법무팀 인터뷰(2026년 11월)</p>
  </section>

  <section class="slide brim dark" data-id="close" data-hd-skip>
    <h2>12월 이사회에 3년 투자 1,350억 원의 승인을 요청함</h2>
    <p class="lead">오늘 결정할 안건 3가지</p>
    <div class="asks">
      <div><em>예산</em><b>3년 투자 1,350억 원</b><p>2027년분 620억 원부터 집행하고, 나머지는 단계별 조건을 통과할 때 집행함</p><span>2027년 1월 집행 시작</span></div>
      <div><em>조직</em><b>AI 전략실 45명 신설</b><p>최고 AI 책임자를 선임하고 전략실을 대표이사 직속으로 둠</p><span>2027년 1월 발령</span></div>
      <div><em>정책</em><b>AI 이용 기준 제정</b><p>과제 승인 절차와 위험 관리 기준을 전사 규정으로 정함</p><span>2027년 3월 시행</span></div>
    </div>
    <dl class="facts"><div><dt>투자</dt><dd>1,350억 원</dd></div><div><dt>이익 증가</dt><dd>연 880억 원(2030년부터)</dd></div><div><dt>회수</dt><dd>2029년 2분기</dd></div><div><dt>효과가 60%일 때</dt><dd>298억 원(순현재가치)</dd></div></dl>
    <p class="foot">주: 가상 기업의 예시 수치. 출처: 팀 재무 모델과 실행 계획안(2026년 11월)</p>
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

/* 차트 속 숫자와 말은 모두 여기에 있다. 제목, 부제, 표, 오른쪽 풀이, 출처는 HTML에서 함께 고친다. 없는 값은 null로 둔다 */
const DATA = {
  unit: '억 원', none: '자료 없음',
  /* into 들어온 효과, out 나간 지출. 누적은 계산한다. 표지의 선도 이 값으로 그린다(shares는 계획 대비 효과 비율, 1이 굵은 선) */
  cash: { zero: '투자금 회수선', mark: '2029년', note: ['2029년 4월', '투자금 회수'], shares: [.6, .7, .8, .9, 1, 1.1, 1.2],
    years: [{ year: '2027년', into: 196, out: 620 }, { year: '2028년', into: 669, out: 430 }, { year: '2029년', into: 994, out: 300 }, { year: '2030년', into: 1180, out: 300 }, { year: '2031년', into: 1180, out: 300 }] },
  /* from은 세로축의 시작값. better가 'low'면 낮을수록 좋은 값이다 */
  gap: { us: '세온산업', them: '선도 기업', gapUnit: '%p', from: 5, better: 'high', rows: [['2021년', 8.6, 7.9], ['2022년', 8.4, 8.1], ['2023년', 7.5, 8.3], ['2024년', 6.8, 8.6], ['2025년', 6.1, 8.9]] },
  /* lead는 파랗게 칠하고 비중을 적을 앞쪽 항목 수 */
  value: { lead: 2, share: '전체의', rows: [['영업', 310], ['연구개발', 260], ['생산·품질', 230], ['구매', 170], ['고객 서비스', 140], ['재무·지원', 70]] },
  /* 이름, 설명, 현재, 목표, 필요한 일. 차이가 hot 이상이면 강조한다 */
  ready: { full: 5, unit: '점', hot: 2, now: '현재', goal: '목표', gap: '차이', todo: '먼저 할 일', rows: [['관리 체계', '정책과 승인 절차', 1.5, 4.0, '과제 승인 절차와 책임자 지정'], ['데이터', '품질과 접근 권한', 1.8, 3.8, '흩어진 고객·설비 데이터 통합'], ['기술 플랫폼', '운영 환경과 보안', 2.2, 3.9, '전사 공용 플랫폼 구축'], ['인재', '전문 인력과 활용', 1.9, 3.6, '전담 인력 87명 확보'], ['전략과 리더십', '목표와 우선순위', 2.6, 4.0, '임원 평가에 활용 성과 반영']] },
  /* 과제: 이름, 효과, 용이성. 묶음은 쉬운 것부터 적고 from은 그 묶음의 가장 낮은 용이성이다 */
  tasks: { x: '실행 용이성(점)', y: '연간 효과', hard: '어려움', easy: '쉬움', range: [1.5, 5], count: '개', share: '전체의', groups: [
    { name: '1단계', from: 3.5, rows: [['기술 문의 상담', 90, 4.4], ['견적서 작성', 120, 4.3], ['설계 문서 검색', 100, 4.1], ['결산 자동화', 70, 4.0], ['간접 구매 분석', 110, 3.9]] },
    { name: '2단계', from: 3, rows: [['비전 품질 검사', 140, 3.4], ['클레임 분석', 50, 3.3], ['영업 기회 발굴', 110, 3.0]] },
    { name: '3단계', from: 1.5, rows: [['공급사 위험 감지', 60, 2.8], ['설비 예지 정비', 90, 2.6], ['가격 최적화', 80, 2.4], ['시뮬레이션 대체', 160, 1.9]] }] },
  /* 이름, 조건, 바뀐 값. 계획보다 낮으면 회색, 높으면 하늘색, 0보다 낮으면 빨강이다. key가 강조할 조건이다 */
  stress: { base: 1543, baseName: '계획', key: '효과가 60%에 그침', loss: '손실', rows: [['효과가 20% 늘어남', '연간 효과 1,416억 원', 2166], ['지출이 10% 줄어듦', '5년 지출 1,755억 원', 1700], ['지출이 20% 늘어남', '5년 지출 2,340억 원', 1229], ['효과가 늦게 나옴', '6개월 지연', 1052], ['효과가 80%에 그침', '연간 효과 944억 원', 921], ['효과가 60%에 그침', '연간 효과 708억 원', 298], ['두 가지가 겹침', '효과 60%, 지출 120%', -16]] },
  /* months는 전체 달 수. 막대는 [시작 전까지 지난 달, 끝나는 달, 이름, 짙기 0 준비 1 시범 2 확산] */
  plan: { months: 18, quarters: ['2027년 1분기', '2분기', '3분기', '4분기', '2028년 1분기', '2분기'], legend: ['준비와 상시 업무', '구축과 시범', '전사 확산'], gateName: '통과 기준',
    rows: [['공통 기반', [[0, 6, '플랫폼 구축', 1], [6, 15, '데이터 통합', 1]]], ['1단계 과제 5개', [[0, 2, '설계', 0], [2, 6, '시범', 1], [6, 12, '전사 확산', 2]]], ['2단계 과제 3개', [[6, 12, '설계와 시범', 1], [12, 18, '전사 확산', 2]]], ['3단계 과제 4개', [[12, 18, '설계와 시범', 1]]], ['교육', [[2, 18, '사무·기술직 2,800명 직무별 교육', 0]]]],
    gates: [[6, '2027년 6월', ['1단계 사용률 60% 이상']], [12, '2027년 12월', ['연환산 효과 375억 원', '데이터 준비 2.5점']], [18, '2028년 6월', ['연환산 효과 641억 원', '데이터 준비 3.0점']]] }
};

const NS = 'http://www.w3.org/2000/svg';
const put = (box, tag, at, text) => { const n = document.createElementNS(NS, tag); for (const k in at) n.setAttribute(k, at[k]); if (text != null) n.textContent = text; box.append(n); return n; };
/* 글자: 자리, 크기, 모양(b 굵게, m 흐리게, w 흰색, s 신호색), 맞춤 */
const say = (box, x, y, text, size = 20, look = '', side = 'start') => put(box, 'text', { x, y, 'font-size': size, class: look, 'text-anchor': side }, text);
/* 한글 폭을 어림해 줄을 나눈다. 마지막 줄의 y를 돌려준다 */
/* 한자와 가나. 폭을 1로 센다 */
const CJK = /[\u3000-\u9fff\uf900-\ufaff\uff00-\uff60]/, LOCALE = document.documentElement.lang || 'ko';
/* 줄을 나눌 토막. 빈칸이 없는 일본어와 중국어는 낱말로 나누고, 구두점과 숫자 뒤의 단위는 앞 토막에 붙인다. 빈칸은 토막 앞에 남으므로 빈 글자로 잇는다 */
const pieces = text => { const t = String(text ?? ''); if (!CJK.test(t) || !Intl.Segmenter) return t.split(/(?= )/); return [...new Intl.Segmenter(LOCALE, { granularity: 'word' }).segment(t)].reduce((out, { segment: s }) => { const p = out.at(-1); if (p != null && (/^\s+$/.test(p) || /[0-9０-９「『（(［$¥£€]$/.test(p) || /^[、。，．！？!?」』）)\]％%：:；;・…ー,.]/.test(s))) out[out.length - 1] = p + s; else out.push(s); return out; }, []); };
/* 숫자에 단위를 붙인다. 단위는 숫자 뒤에 붙고, 앞에 올 말이 있으면 '$#M'처럼 숫자 자리를 #으로 적는다. 음수와 증가 부호는 그 앞에 선다. caption은 단위만 따로 적을 때 쓴다 */
const joined = (n, unit) => { const u = String(unit ?? ''), at = u.indexOf('#'); return at < 0 ? n + u : String(n).replace(/^[+-]?/, m => m + u.slice(0, at)) + u.slice(at + 1); }, caption = unit => String(unit ?? '').replace('#', '').trim();
/* 한국어가 아닌 덱은 라틴 글자의 폭을 글꼴에서 잰 값으로 더 촘촘히 센다 */
const latin = c => /[fijlrtI'|!]/.test(c) ? .33 : /[.,:;()·~]/.test(c) ? .32 : c === '-' ? .45 : /[mwMW%]/.test(c) ? .88 : /[A-Z]/.test(c) ? .68 : /\d/.test(c) ? .64 : .6;
const wide = (text, size) => [...String(text)].reduce((sum, c) => sum + (CJK.test(c) ? 1 : /[가-힣□○※]/.test(c) ? .88 : c === ' ' ? .24 : /^ko/.test(LOCALE) ? /[.,()·:~\-]/.test(c) ? .34 : /[A-Z%]/.test(c) ? .74 : .66 : latin(c)), 0) * size;
const fold = (text, room, size) => pieces(text).reduce((rows, word) => { const last = rows.at(-1); if (last && wide(last + word, size) <= room) rows[rows.length - 1] = last + word; else rows.push(word.trimStart()); return rows; }, []);
const para = (box, x, y, text, room, size = 20, look = '', side = 'start', gap = 1.45) => { let rows = fold(text, room, size); /* 줄 수를 그대로 두고 폭을 좁혀 줄 길이를 고르게 맞춘다. 끝줄에 한 낱말만 남지 않는다 */ if (rows.length > 1) for (let cut = room - 4; cut > room * .5; cut -= 4) { const next = fold(text, cut, size); if (next.length > rows.length || next.some(r => wide(r, size) > cut)) break; rows = next; } rows.forEach((r, i) => say(box, x, y + i * size * gap, r, size, look, side)); return y + (rows.length - 1) * size * gap; };
/* 자리에 맞춰 글자를 줄인다. 16보다 작아지지 않는다 */
const snug = (text, room, size) => Math.max(16, Math.min(size, room / (wide(text, 1) || 1)));
/* 나란한 이름은 가장 긴 것에 맞춰 같은 크기로 쓴다 */
const even = (list, room, size) => Math.min(size, ...list.map(t => snug(t, room, size)));
const has = v => typeof v === 'number' && Number.isFinite(v);
const won = (v, sign) => !has(v) ? DATA.none : (v = +(+v).toFixed(6) || 0, v < 0 ? '-' : sign && v > 0 ? '+' : '') + Math.abs(v).toLocaleString(LOCALE, { maximumFractionDigits: 6 }); /* 적은 소수는 반올림하지 않는다 */
/* 단위는 숫자가 있을 때만 붙인다 */
const amount = (v, sign, unit = DATA.unit) => has(v) ? joined(won(v, sign), unit) : DATA.none;
/* 한 그림의 소수 자리를 맞춘다. 모두 정수면 .0을 붙이지 않는다 */
const level = values => { const n = Math.max(0, ...values.filter(has).map(v => (String(+v.toFixed(6)).split('.')[1] || '').length)); return v => has(v) ? (+v.toFixed(n) || 0).toFixed(n) : DATA.none; };
/* 장마다 그림 하나. 그림 자리나 DATA가 없으면 그 장만 건너뛰고 나머지는 그린다 */
const draw = (id, key, tell, work) => { const box = document.getElementById(id), d = DATA[key]; if (!box || !d) return; try { box.setAttribute('role', 'img'); box.setAttribute('aria-label', tell(d)); work(box, d); } catch (why) { console.warn(id + ' 그림을 건너뜀: ' + why.message); } };
const flat = (box, look, x, y, w, h) => put(box, 'rect', { class: look, x, y, width: Math.max(0, w), height: Math.max(0, h) });
const rule = (box, look, x1, y1, x2, y2) => put(box, 'line', { class: look, x1, y1, x2, y2 });
/* 값의 범위를 높이에 맞춘다. 0이 언제나 들어간다 */
const gauge = (values, top, bed) => { const real = values.filter(has), hi = Math.max(0, ...real), lo = Math.min(0, ...real), k = (bed - top) / (hi - lo || 1); if (hi === lo) return () => bed; return v => top + (hi - (has(v) ? v : 0)) * k; };
/* into나 out이 null인 해는 순현금을 모르므로 그해부터 누적도 비운다. 아예 적지 않은 쪽은 0으로 본다 */
const flow = d => d.into === null || d.out === null || (d.into === undefined && d.out === undefined) ? null : (d.into || 0) - (d.out || 0);
const running = years => { let sum = 0; return years.map(d => sum = sum === null || flow(d) === null ? null : +(sum + flow(d)).toFixed(6)); };
/* 빈 값은 빼고 더한다. 모두 비었으면 null이다 */
const total = rows => rows.some(r => has(r[1])) ? rows.reduce((a, r) => a + (r[1] || 0), 0) : null;

const dot = (box, look, cx, cy, r) => put(box, 'circle', { class: look, cx, cy, r });
const path = (box, look, pts) => put(box, 'path', { class: look, d: pts.map((p, i) => (i ? 'L' : 'M') + p.join(' ')).join('') });
/* 눈금 간격을 1, 2, 5의 배수로 고른다 */
const ticks = (lo, hi, n = 4) => { const raw = (hi - lo) / n || 1, p = 10 ** Math.floor(Math.log10(raw)), s = [1, 2, 5, 10].find(k => k * p >= raw) * p, out = []; for (let v = Math.ceil(lo / s) * s; v <= hi + s * 1e-6; v += s) out.push(+v.toFixed(6)); return out; };

/* 표지: 효과가 계획의 60%일 때부터 120%일 때까지 누적 현금이 가는 길. 굵은 선이 계획이다 */
draw('f-cover', 'cash', () => '', (g, d) => {
  g.removeAttribute('role'); g.setAttribute('aria-hidden', 'true');
  const runs = d.shares.map(s => [0, ...running(d.years.map(r => ({ into: has(r.into) ? r.into * s : r.into, out: r.out })))].map(v => has(v) ? v : null)), y = gauge(runs.flat(), 150, 800), n = d.years.length, x = i => 760 + i * 840 / n;
  rule(g, 'floor', x(0), y(0), 1600, y(0));
  runs.map((r, i) => [r, d.shares[i] === 1]).sort((a, b) => a[1] - b[1]).forEach(([r, main]) => { const stop = r.indexOf(null), pts = (stop < 0 ? r : r.slice(0, stop)).map((v, i) => [x(i), y(v)]); path(g, main ? 'ray main' : 'ray', pts); });
});

draw('f-gap', 'gap', d => d.rows.map(r => `${r[0]} ${d.us} ${won(r[1])}, ${d.them} ${won(r[2])}`).join(' / '), (g, d) => {
  const all = d.rows.flatMap(r => [r[1], r[2]]), real = all.filter(has), lo = Math.min(d.from ?? 0, ...real), hi = Math.max(...real), top = 60, bed = 510, y = v => bed - (v - lo) / (hi - lo || 1) * (bed - top), n = d.rows.length, right = 800, x = i => 50 + i * (right - 90) / Math.max(1, n - 1), one = level(all);
  d.rows.forEach((r, i) => { say(g, x(i), bed + 42, r[0], 20, i === n - 1 ? 'b' : 'm', 'middle'); }); rule(g, 'axis', 0, bed, right, bed);
  [[2, 1, 'them', 'gray', 'm b'], [1, 2, 'us', 'blue', 'a b']].forEach(([k, other, line, fill, ink]) => { let run = []; const flush = () => { if (run.length > 1) path(g, line, run); run = []; };
    d.rows.forEach((r, i) => has(r[k]) ? run.push([x(i), y(r[k])]) : flush()); flush();
    d.rows.forEach((r, i) => { if (!has(r[k])) return; dot(g, fill, x(i), y(r[k]), 7); const up = !has(r[other]) || r[k] >= r[other]; say(g, x(i), y(r[k]) + (up ? -20 : 38), one(r[k]), i === n - 1 ? 30 : 22, ink, 'middle'); }); });
  const last = d.rows[n - 1], X = x(n - 1) + 58; if (!has(last[1]) || !has(last[2])) return; const a = y(last[1]), b = y(last[2]), dif = +(last[1] - last[2]).toFixed(6), bad = (d.better === 'low' ? -dif : dif) < 0;
  say(g, X + 14, a + 8 + (a > b ? 12 : -12), d.us, snug(d.us, 960 - X - 14, 22), 'a b'); say(g, X + 14, b + 8 + (a > b ? -12 : 12), d.them, snug(d.them, 960 - X - 14, 22), 'm b');
  if (Math.abs(a - b) > 70) { rule(g, 'gapline', X, a, X, b); [a, b].forEach(t => rule(g, 'gapline', X - 9, t, X + 9, t)); const t = joined(won(dif, 1), d.gapUnit); say(g, X + 14, (a + b) / 2 + 12, t, snug(t, 960 - X - 14, 36), bad ? 's b' : 'a b'); }
});

draw('f-value', 'value', d => d.rows.map(r => `${r[0]} ${amount(r[1])}`).join(', '), (g, d) => {
  const n = d.rows.length, h = 580 / n, bar = Math.min(58, h * .62), left = 170, vals = d.rows.map(r => r[1]).filter(has), lo = Math.min(0, ...vals), hi = Math.max(0, ...vals), k = 570 / (hi - lo || 1), x0 = left - lo * k, all = total(d.rows), lead = Math.min(d.lead || 0, n), ns = even(d.rows.map(r => r[0]), left - 20, 22);
  d.rows.forEach(([name, v], i) => { const y = i * h + (h - bar) / 2, hot = i < lead; say(g, 0, y + bar / 2 + 8, name, ns, hot ? 'b' : ''); if (!has(v)) return say(g, x0 + 14, y + bar / 2 + 8, DATA.none, 20, 'm'); flat(g, v < 0 ? 'bad' : hot ? 'blue' : 'sky', Math.min(x0, x0 + v * k), y, Math.abs(v) * k, bar); say(g, Math.max(x0, x0 + v * k) + 14, y + bar / 2 + 10, won(v), 28, hot ? 'a b' : 'b'); });
  rule(g, 'axis', x0, 0, x0, 580);
  if (lead && lead < n && all > 0 && d.rows.every(r => r[1] >= 0)) { const part = total(d.rows.slice(0, lead)), a = (h - bar) / 2, b = lead * h - a, x = 836; put(g, 'path', { class: 'axis', fill: 'none', d: `M${x - 10} ${a}H${x}V${b}H${x - 10}` }); say(g, x + 14, (a + b) / 2 - 12, d.share, 20); say(g, x + 14, (a + b) / 2 + 34, Math.round(part / all * 100) + '%', 46, 'a b'); }
});

draw('f-ready', 'ready', d => d.rows.map(r => `${r[0]} ${d.now} ${amount(r[2], 0, d.unit)}, ${d.goal} ${amount(r[3], 0, d.unit)}`).join(' / '), (g, d) => {
  const n = d.rows.length, top = 56, h = (580 - top) / n, x = v => 270 + v / d.full * 620, one = level(d.rows.flatMap(r => [r[2], r[3]])), ns = even(d.rows.map(r => r[0]), 230, 24);
  rule(g, 'axis', 0, top, 1440, top); say(g, 970, 32, d.gap, 20, 'm b', 'middle'); say(g, 1070, 32, d.todo, 20, 'm b');
  dot(g, 'blue', 280, 26, 9); say(g, 298, 33, d.now, 20, 'b'); const lx = 330 + wide(d.now, 20); dot(g, 'ring', lx, 26, 9); say(g, lx + 18, 33, d.goal, 20, 'b');
  d.rows.forEach(([name, note, now, goal, todo], i) => { const y = top + i * h, m = y + h / 2, lack = has(now) && has(goal) ? +(d.better === 'low' ? now - goal : goal - now).toFixed(6) : null, hot = lack !== null && lack >= d.hot; if (hot) flat(g, 'mist', 0, y + 1, 1440, h - 1);
    say(g, 16, m - 6, name, ns, 'b'); say(g, 16, m + 24, note, snug(note, 230, 18), 'm'); if (has(now) && has(goal)) rule(g, hot ? 'link hot' : 'link', x(now), m, x(goal), m);
    if (has(goal)) { dot(g, 'ring', x(goal), m, 13); say(g, x(goal) + (now > goal ? -24 : 24), m + 8, one(goal), 24, 'b', now > goal ? 'end' : 'start'); } if (has(now)) { dot(g, 'blue', x(now), m, 14); say(g, x(now) + (now > goal ? 24 : -24), m + 8, one(now), 24, 'a b', now > goal ? 'start' : 'end'); }
    say(g, 970, m + 11, lack === null ? DATA.none : one(lack), lack === null ? 18 : hot ? 38 : 28, lack === null ? 'm' : hot ? 's b' : 'b', 'middle'); para(g, 1070, m + (wide(todo, 21) > 350 ? -6 : 8), todo, 350, 21); rule(g, 'hair', 0, y + h, 1440, y + h); });
});

draw('f-tasks', 'tasks', d => d.groups.map(s => `${s.name}: ${s.rows.map(r => `${r[0]} ${amount(r[1])}`).join(', ')}`).join(' / '), (g, d) => {
  const looks = [['blue', 'a b'], ['sky', ''], ['gray', '']], rows = d.groups.flatMap((s, k) => s.rows.map(r => [...r, k])), real = rows.filter(r => has(r[1]) && has(r[2])), [a, b] = d.range, left = 60, bed = 500, hi = Math.max(1, ...real.map(r => r[1])) * 1.14, lo = Math.min(0, ...real.map(r => r[1])), x = v => left + (v - a) / (b - a) * (960 - left), y = v => bed - (v - lo) / (hi - lo) * (bed - 44);
  let edge = 960; d.groups.forEach((s, k) => { const from = Math.max(left, x(s.from)); if (!k) flat(g, 'mist', from, 0, edge - from, bed); else rule(g, 'hair', edge, 0, edge, bed); say(g, (from + edge) / 2, 30, s.name, 22, k ? 'm b' : 'a b', 'middle'); edge = from; });
  ticks(lo, hi).forEach(v => { if (v !== lo) rule(g, 'hair', left, y(v), 960, y(v)); say(g, left - 12, y(v) + 6, won(v), 18, 'm', 'end'); }); rule(g, 'axis', left, bed, 960, bed);
  ticks(a, b, 6).filter(v => v % 1 === 0).forEach(v => say(g, x(v), bed + 28, won(v), 18, 'm', 'middle')); say(g, (left + 960) / 2, bed + 66, d.x, 20, 'b', 'middle'); say(g, left, bed + 66, '← ' + d.hard, 20, 'm'); say(g, 960, bed + 66, d.easy + ' →', 20, 'm', 'end'); 
  /* 이름은 점과 다른 이름을 피해 오른쪽, 왼쪽, 위, 아래 순서로 자리를 찾는다 */
  const used = real.map(r => [x(r[2]) - 13, y(r[1]) - 13, x(r[2]) + 13, y(r[1]) + 13]);
  real.forEach(([name, v, ease, k]) => { dot(g, (looks[k] || looks[2])[0], x(ease), y(v), 12); });
  real.forEach(([name, v, ease, k]) => { const w = wide(name, 18), X = x(ease), Y = y(v), spots = [[X + 18, Y - 11], [X - 18 - w, Y - 11], [X - w / 2, Y - 38], [X - w / 2, Y + 16], [X + 6, Y - 36], [X + 6, Y + 14], [X - w - 4, Y - 36], [X - w - 4, Y + 14]].map(([p, q]) => [p, q, p + w, q + 22]);
    const cost = s => used.reduce((sum, u) => sum + Math.max(0, Math.min(s[2], u[2]) - Math.max(s[0], u[0])) * Math.max(0, Math.min(s[3], u[3]) - Math.max(s[1], u[1])), 0) + (s[0] < left || s[2] > 960 || s[3] > bed || s[1] < 38 ? 5000 : 0), pick = spots.map((s, i) => [cost(s), i, s]).sort((p, q) => p[0] - q[0] || p[1] - q[1])[0][2];
    used.push(pick); say(g, pick[0], pick[1] + 17, name, 18, k ? '' : 'b'); });
  /* 오른쪽 풀이: 묶음마다 합계와 비중 */
  const box = document.getElementById('f-groups'), all = total(rows), whole = all > 0 && rows.every(r => has(r[1])); if (!box) return; box.textContent = ''; const add = (to, tag, text, look) => { const e = document.createElement(tag); if (text) e.textContent = text; if (look) e.className = look; to.append(e); return e; };
  add(box, 'h3', d.y); d.groups.forEach((s, k) => { const row = add(box, 'div', '', k ? '' : 'key'), sum = total(s.rows); add(row, 'b', amount(sum)); add(row, 'p', `${s.name} ${joined(s.rows.length, d.count)}` + (whole ? `, ${d.share} ${Math.round(sum / all * 100)}%` : '')); });
});

draw('f-cash', 'cash', d => running(d.years).map((v, i) => `${d.years[i].year} ${amount(v, 1)}`).join(', '), (g, d) => {
  const sums = running(d.years), n = sums.length, w = 960 / n, bar = Math.min(120, w * .64), y = gauge(sums, 60, sums.some(v => v < 0) ? 470 : 520), zero = y(0);
  sums.forEach((v, i) => { const m = (i + .5) * w; if (has(v)) flat(g, v < 0 ? 'bad' : 'blue', m - bar / 2, Math.min(zero, y(v)), bar, Math.abs(y(v) - zero)); say(g, m, !has(v) ? zero - 14 : v < 0 ? y(v) + 36 : y(v) - 16, won(v, 1), has(v) ? 30 : 20, !has(v) ? 'm' : v < 0 ? 's b' : 'b', 'middle'); say(g, m, 566, d.years[i].year, 22, d.years[i].year === d.mark ? 'b' : '', 'middle'); });
  rule(g, 'axis', 0, zero, 960, zero); say(g, 0, zero - 16, d.zero, 20, 'm b');
  const at = d.years.findIndex(r => r.year === d.mark); if (at >= 0 && has(sums[at]) && sums[at] >= 0) { const m = (at + .5) * w, t = y(sums[at]) - 56; rule(g, 'dash', m, t, m, t - 60); d.note.forEach((s, i) => say(g, m, t - 102 + i * 30, s, 22, i ? '' : 'b', 'middle')); }
});

draw('f-stress', 'stress', d => `${d.baseName} ${amount(d.base)}. ` + d.rows.map(r => `${r[0]} ${amount(r[2])}`).join(', '), (g, d) => {
  const n = d.rows.length, top = 48, h = (580 - top) / n, bar = Math.min(44, h * .6), vals = [d.base, ...d.rows.map(r => r[2])].filter(has), lo = Math.min(0, ...vals), hi = Math.max(0, ...vals), L = 520, x = v => L + (v - lo) / (hi - lo || 1) * 780, one = even(d.rows.map(r => r[0]), 250, 22);
  d.rows.forEach(([name, note, v], i) => { const y = top + i * h, m = y + h / 2, hot = name === d.key; if (hot) flat(g, 'mist', 0, y, 1440, h); else rule(g, 'hair', 0, y, 1440, y); say(g, 16, m + 8, name, one, hot ? 'b' : ''); say(g, 270, m + 7, note, snug(note, 190, 18), 'm');
    if (!has(v)) return say(g, x(0) + 14, m + 7, DATA.none, 20, 'm'); flat(g, v < 0 ? 'bad' : hot ? 'blue' : v >= d.base ? 'sky' : 'gray', Math.min(x(0), x(v)), m - bar / 2, Math.max(4, Math.abs(x(v) - x(0))), bar); say(g, Math.max(x(0), x(v)) + 14, m + 10, won(v) + (v < 0 ? ` (${d.loss})` : ''), hot || v < 0 ? 30 : 24, v < 0 ? 's b' : hot ? 'a b' : 'b'); });
  rule(g, 'axis', x(0), top, x(0), 580); if (has(d.base)) { rule(g, 'dash', x(d.base), top - 8, x(d.base), 580); say(g, x(d.base), 26, `${d.baseName} ${won(d.base)}`, 24, 'b', 'middle'); }
});

draw('f-plan', 'plan', d => d.gates.map(r => `${r[1]}: ${r[2].join(', ')}`).join(' / '), (g, d) => {
  const gates = d.gates.filter(r => has(r[0])), months = d.months, left = 190, k = (1440 - left - 12) / months, n = d.rows.length, top = 84, end = 440, h = (end - top) / n, looks = ['mist', 'sky', 'blue'], ns = even(d.rows.map(r => r[0]), left - 16, 22);
  let lx = left; d.legend.forEach((t, i) => { flat(g, looks[i], lx, 2, 26, 18); say(g, lx + 36, 18, t, 18); lx += 70 + wide(t, 18); });
  d.quarters.forEach((t, i) => { const p = months / d.quarters.length * k, x = left + i * p; say(g, x + 6, 66, t, snug(t, p - 10, 20), 'b'); if (i) rule(g, 'hair', x, top, x, end); }); rule(g, 'axis', 0, top, 1440, top);
  d.rows.forEach(([name, runs], i) => { const y = top + i * h, bar = Math.min(44, h * .64), t = y + (h - bar) / 2; say(g, 0, y + h / 2 + 8, name, ns, 'b'); rule(g, 'hair', 0, y + h, 1440, y + h);
    runs.forEach(([a, b, text, deep]) => { if (!has(a) || !has(b)) return; const x = left + a * k + 2, w = (b - a) * k - 4; flat(g, looks[deep] || looks[0], x, t, w, bar); /* 점검선이 글자를 지나지 않는 칸을 고른다 */ const cuts = [a, ...gates.map(r => r[0]).filter(m => m > a && m < b), b], spans = cuts.slice(1).map((m, j) => [cuts[j], (m - cuts[j]) * k]), pick = spans.find(s => s[1] > wide(text, 20) + 26) || spans.reduce((p, q) => q[1] > p[1] ? q : p); say(g, left + pick[0] * k + 16, t + bar / 2 + 7, text, snug(text, pick[1] - 26, 20), deep === 2 ? 'w b' : 'b'); }); });
  say(g, 0, end + 62, d.gateName, 22, 'b'); let from = left;
  gates.forEach(([m, when, list]) => { const x = left + m * k, room = x - from - 20; rule(g, 'gapline', x, top - 8, x, 580); put(g, 'path', { class: 'bad', d: `M${x} ${end + 10}l12 12-12 12-12-12z` }); say(g, x - 18, end + 62, when, snug(when, room, 24), 's b', 'end'); list.forEach((t, j) => say(g, x - 18, end + 94 + j * 30, t, snug(t, room, 20), '', 'end')); from = x; });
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
/* 긴 제목과 부제는 한 줄에 들어갈 만큼 줄인다. 들어가면 손대지 않는다. 그래도 넘치면 줄을 바꾼다 */
const fitHeads = () => document.querySelectorAll('.slide').forEach(s => {
  const W = s.getBoundingClientRect().width; if (!W) return;
  const span = e => { const r = document.createRange(); r.selectNodeContents(e); return r.getBoundingClientRect().width / W * 100; };
  const fit = (e, room, base, least) => { if (!e) return; ['--fit', 'white-space', 'line-height'].forEach(p => e.style.removeProperty(p)); e.style.whiteSpace = 'nowrap'; const now = span(e); if (now <= room) return e.style.removeProperty('white-space'); const k = room / now * .995; e.style.setProperty('--fit', base * Math.max(least, k) + 'cqw'); if (k < least) { e.style.whiteSpace = 'normal'; e.style.lineHeight = '1.2'; } };
  fit(s.querySelector('.head h2'), 90, 2.875, .7); fit(s.querySelector(':scope > h2') && s.classList.contains('brim') ? s.querySelector(':scope > h2') : null, 90, 3, .62);
  const key = s.querySelector('.head div > span'); fit(s.querySelector('.head div > p'), 88 - (key ? span(key) + 1.625 : 0), 1.5, .75);
});
fitHeads(); if (document.fonts) document.fonts.ready.then(fitHeads);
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


