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

이 덱은 배가 지나는 갑문을 읽는 장치로 삼는다.

1. 쌓인 양과 점수는 물높이다. 해마다 쌓인 돈, 단계별 누적 효과, 현재 점수를 물의 높이로 견준다.
2. 따로따로 견줄 금액은 문이 올라간 높이다. 요약, 효과, 과제 장에서는 문이 높이 열릴수록 금액이 크고, 값은 문짝에 적는다.
   검증, 단계, 일정 장의 문은 통과 조건이다. 올라가면 통과, 내려와 있으면 막힘이다. 한 장에 두 뜻을 섞지 않고, 어느 쪽인지 읽는 법에 적는다.
3. 주황 점선이 넘어야 할 선이다. 회수 장에서는 원금, 진단 장에서는 목표, 민감도 장에서는 기준안이다.
4. 배는 표지와 마지막 장에 한 척씩만 가는 선으로 둔다. 설명에 "항해", "순항", "물길을 열다" 같은 비유를 쓰지 않는다.

고르지 않을 자리: 감원, 사고, 사과를 알리는 글은 townhall-letter나 risk-mono가 맞다. 금액도 조건도 없는 소개나 교육 자료에도 맞지 않는다.

## 2. 디자인 시스템 (불변)

### 2.1 색 토큰
| 변수 | 값 | 쓰는 곳 |
|---|---|---|
| `--paper` | `#F7F5F0` | 본문 바탕, 문 안의 카드 |
| `--ink` | `#211D17` | 글자, 수문, 바닥선 |
| `--dim` | `#5F574A` | 출처와 보조 글 |
| `--water` | `#17679E` | 이번 값, 마지막 장의 바탕 |
| `--deep` | `#0C446C` | 수면선, 옅은 물 위 글자, 읽는 법 |
| `--shoal` | `#BCDDEE` | 앞에서 쌓인 물, 비교 대상, 좋은 경우 |
| `--stone` | `#E2DDD2` | 빈 갑실 |
| `--pier` | `#A69C8A` | 칸을 나누는 벽 |
| `--sign` | `#A3370B` | 넘어야 할 선, 막힌 판정, 모자란 양, 나쁜 경우의 문짝 |

물은 맑은 파랑이다. 갈색이나 황토색으로 바꾸면 흙탕물로 보이니 쓰지 않는다. `--sign`은 나쁜 소식과 기준선에만 쓴다. 좋은 결과를 강조할 때는 진한 물과 굵기로 충분하다. 그라데이션과 그림자는 쓰지 않는다(읽는 법 옆의 작은 표시만 예외다).

### 2.2 타이포
Pretendard 하나만 쓴다. 다른 언어로 만들 때는 §0의 언어 규칙이 앞선다. 1600×900에서 잰 크기다.

| 자리 | 크기와 굵기 |
|---|---|
| 표지 제목 `.mast h1` | 88px, 800, 두 줄 |
| 본문 제목 `.head h2` | 46px, 750, 한 줄 |
| 부제 `.head p` | 24px, 700, 본문 잉크색 |
| 읽는 법 `.head span` | 20px, 600 |
| 그림의 큰 숫자 | 26~40px, 700 |
| 그림의 설명 | 16~22px |
| 주석과 출처 `.foot` | 17px, 두 줄까지 |

CSS는 `cqw`와 `cqh`로 적고 px 상한은 두지 않는다. 그림의 글자는 viewBox 1단위가 1px이다.

### 2.3 격자
좌우 여백은 80px이다. 제목은 위에서 52px, 부제는 146px, 그림 상자 `.field`는 228px에서 시작해 높이 580px, 주석은 824px이다. 그림의 viewBox는 `0 0 1440 580`, 표지와 마지막 장은 `0 0 1600 900`이다. 오른쪽 아래 x 1370, y 830부터는 조작 바 자리라 비운다.

### 2.4 그림 문법
| 함수 | 하는 일 |
|---|---|
| `gauge(값들, 위, 바닥)` | 값을 y로 바꾸는 자를 만든다. 0을 늘 포함하고 음수가 있으면 0선이 올라간다 |
| `pool(g, x, 폭, 위, 바닥, 모양)` | 물 한 칸. 모양은 `water`나 `shoal` |
| `raise(칸, x, 폭, 값, y, 위, 문짝 높이, 글, {look, hot, size})` | 문이 올라간 높이가 값인 칸. 글은 문짝에 적는다. `look`은 물의 색, `hot`은 주황 문짝, `size`는 글자 크기 |
| `lift(g, x, 위, 바닥, 열림, 폭)` | 통과 조건을 나타내는 수문. 열림은 1 통과, 0.5 조건부, 0 막힘 |
| `pier`, `flat`, `rule` | 벽, 네모, 선 |
| `say`, `para`, `snug` | 글자, 줄바꿈 글, 칸에 맞춘 글자 크기 |
| `won(값, 1)` | 쉼표를 넣은 숫자. 둘째 값이 1이면 늘어난 값에 +를 붙인다 |
| `amount(값, 1, 단위)` | 숫자가 있을 때만 단위를 붙인다. 없으면 "자료 없음"만 적는다 |
| `level(값들)` | 한 그림의 소수 자리를 가장 긴 입력에 맞춘다. 모두 정수면 `.0`을 붙이지 않는다 |

- 항목별 금액: `DATA.value`에 `start`를 주지 않으면 항목마다 문 하나를 세우고 합계와 큰 묶음의 비중을 오른쪽에 적는다.
- 증감: `DATA.value`에 `start`를 주면 앞 값에서 이어지는 계단이 된다. 앞에서 쌓인 물은 옅게, 그 항목의 몫은 진하게 칠한다. 줄어든 항목은 주황 점선 칸으로 보인다. 전년 매출처럼 시작값이 있으면 `start: { name: '2025년 매출', value: 2700 }`으로 준다. 시작값이 증감 절댓값의 합보다 5배 이상 크면 바닥을 끊고 끊은 높이를 적는다.
- 스크립트 끝의 `settle`은 지우지 않는다. 값이 바뀌어 선이 글자를 지나가면 바탕색 판을 깔고, 도형이 글자를 덮거나 대비가 모자라면 글자를 위로 올리거나 색을 바꾼다. 견본처럼 문제가 없는 글자는 건드리지 않는다.
- 전후와 비교: `DATA.gap`을 쓴다. 두 칸 사이의 문이 차이를 가리키고 위에 차이를 숫자로 적는다.
- 목표와 현재: `DATA.ready`를 쓴다. 현재는 물, 목표는 주황 점선이다. 목표를 넘으면 "목표 도달"로 바뀐다.
- 일정: `DATA.plan`을 쓴다. `months`에 전체 달 수를, `quarters`에 칸 이름을 적으면 6개월이든 36개월이든 폭을 다시 나눈다. 점검 시점은 `gates`의 `[지난 달 수, 이름, [조건들]]`이다.
- 물 위를 지나는 주황 점선에는 바탕색 실선(`halo`)을 먼저 깔아 파란 물 위에서도 보이게 한다.
- 막대는 0에서 시작한다. 바닥을 끊는 곳은 시작값이 큰 증감 장뿐이다.

### 2.5 조작
`<section class="slide" data-id="...">`마다 그림이 하나 있고 첫 장에만 `active`를 단다. 방향키, 화면 좌우 누르기, F 키, 인쇄가 작동해야 한다. `window.showSlide`는 그림보다 먼저 정의되어 있으므로 순서를 바꾸지 않는다. 움직임은 넣지 않는다.

## 3. 레이아웃 카탈로그

| 장 | `data-id` | 그림과 데이터 |
|---|---|---|
| 1 표지 | `cover` | 연말 누적 순현금이 물높이인 갑문. `DATA.cash`를 회수 장과 함께 쓴다 |
| 2 요약 | `ask` | 투자, 이익, 순현재가치, 나쁜 경우를 문이 올라간 높이로 견준 네 칸과 정할 것 3개 |
| 3 배경 | `gap` | 우리와 비교 대상의 연도별 값, 차이, 바깥 압력 3개 |
| 4 검증 | `proof` | 가설마다 수문 하나. 통과, 조건부, 막힘. 막힘만 두 배로 크게 적는다 |
| 5 효과 | `value` | 항목별 효과만큼 올라간 문과 합계, 큰 묶음의 비중 |
| 6 진단 | `ready` | 영역별 현재 점수와 목표 문턱 |
| 7 과제 | `tasks` | 과제의 가치만큼 올라간 문. 묶음 사이는 세로선 |
| 8 단계 | `stages` | 단계별 착수 조건, 누적 효과, 투자. 한 단계라도 물이 얕으면 모든 단계의 투자를 물 위, 누적 옆에 한 줄로 적는다 |
| 9 조직 | `team` | 사람 수가 폭인 두 층과 책임 구분 |
| 10 위험 | `risk` | 위험마다 통제 3개를 문 세 짝으로 둔 표(HTML에서 고침) |
| 11 회수 | `cash` | 연말 누적, 연도별 효과와 지출 |
| 12 민감도 | `stress` | 조건별 나쁜 경우와 좋은 경우, 기준안 선 |
| 13 일정 | `plan` | 과제별 기간과 점검 시점의 통과 기준 |
| 14 요청 | `close` | 물이 찬 바탕에 요청 문 3개와 금액, 이익, 회수, 나쁜 경우 |

### 3.1 장 수를 바꾸는 법
- 3장이면 표지, 근거 하나(보통 `cash`), 요청이다. 7장이면 표지, 요약, 단계, 효과, 회수, 민감도, 요청의 순서로 남긴다. 요약(`ask`), 효과(`value`), 과제(`tasks`)는 모두 값만큼 올라간 문이라 이웃해 놓지 않는다. 장을 빼서 둘이 붙으면 사이에 단계나 배경을 옮겨 넣는다.
- 25장이면 표지 1, 요약 1, 장 구분 4, 근거 17, 결정할 내용 1, 요청 1로 짠다. 장 구분은 `<section class="slide brim" data-hd-skip>`에 `h2` 장 제목과 `p` 한 문장을 넣고, 그 장에서 다룰 제목 2~4개를 `ol` 목록으로 붙인다.
- 같은 그림을 두 번 쓰려면 `section`을 복사해 `data-id`와 svg의 `id`를 바꾸고, `DATA`에 새 이름의 자료를 더한 뒤 `draw('f-새이름', '새이름', ...)`을 한 벌 더 둔다. 같은 그림이 세 장 이어지지 않게 한다.
- 장을 뺄 때는 `<section`부터 `</section>`까지 통째로 지운다. 짝이 되는 `DATA`나 함수가 남아 있어도 그 장만 건너뛴다. `cash`는 표지도 쓰므로 회수 장을 빼도 자료는 남긴다.
- 답변이 길어 끊길 것 같으면 `</section>` 뒤에서 끊고, 이어서 다음 장부터 쓴다.

## 4. 콘텐츠 규칙

- 결재권자가 읽는 개조식이다. 문장은 `~함`, `~음`처럼 동사로 닫는다. "880억 원임"처럼 숫자에 바로 붙이는 문장을 되풀이하지 않는다.
- 제목은 한 줄, 한 주장이다. "아젠다", "현황"처럼 내용이 없는 제목은 쓰지 않는다.
- 나쁜 소식을 먼저 쓰고 곧바로 대책을 붙인다. 손실이 날 조건도 숫자로 적는다.
- 앞일을 적은 숫자에는 목표, 전망, 계획, 요청 가운데 맞는 말을 붙인다.
- 비중을 말할 때는 분모를 문장이나 주석에 적는다. 비교 집단이 없으면 원인이라고 단정하지 않는다.
- 순현재가치처럼 어려운 말은 처음 나올 때 풀어 쓴다. 영어 약어만 홀로 두지 않는다.
- 요청 장 제목에는 언제, 누구에게, 무엇을, 얼마를 요청하는지 모두 넣는다.
- 본문 한 장은 공백을 빼고 450자 안팎이다. 위험 표만 조금 더 길어도 된다.
- 회사 이름과 사람은 모두 지어낸 것이어야 한다. 실제 회사의 숫자를 견본처럼 쓰지 않는다.

### 4.1 견본의 숫자 원장
- 투자 1,350 = 설비 600 + 운영비 750 = 공통 기반 520 + 단계별 300 + 250 + 280. 연도별 지출은 620, 430, 300이다.
- 총효과 1,180 = 310 + 260 + 230 + 170 + 140 + 70 = 1단계 490 + 2단계 300 + 3단계 390. 운영비 300을 빼면 연 이익 880이다.
- 누적 순현금은 -424, -185, +509, +1,389, +2,269다. 원금 회수는 2029년 4월, 착수 27개월 뒤다.
- 순현재가치(할인율 9%)는 1,543이다. 효과가 80%면 921, 60%면 298, 60%에 지출 20% 초과가 겹치면 -16이다.

새 덱에서도 원장을 먼저 만들고, 같은 숫자가 나오는 장을 모두 맞춘다.

## 5. 보존, 교체, 추가

- 보존: 색 변수, `.head`와 `.field`의 위치, 그림 함수, `sl-169`와 조작 바, 장 넘김 스크립트.
- 교체: `DATA`의 값과 말, HTML의 제목, 부제, 읽는 법, 주석, 표지 문장, 위험 표. `DATA`를 고치면 제목의 숫자도 같이 고친다.
- 강조는 이름으로 지정한다. `ask.key`, `gap.key`, `tasks.key`, `cash.cross.key`에 적은 이름이 자료에 없으면 강조만 사라진다.
- 값은 입력한 소수 그대로 보인다. 반올림할 값은 `DATA`에 반올림해 적는다.
- `team.count`는 큰 숫자가 세는 것을 고른다. 두 줄의 사람이 서로 다르면 `'sum'`이고, 같은 사람의 전과 후처럼 겹치면 `'core'`나 `'crew'`, 또는 수를 직접 적는다.
- `gap`과 `ready`는 높을수록 좋은 값을 전제로 한다. 비용, 불량률, 처리 시간처럼 낮을수록 좋은 값이면 `better: 'low'`를 넣어 색과 모자란 양을 뒤집고, `ready.short`를 "초과"처럼 바꾼다.
- 단위와 "자료 없음", "같음", "0원" 같은 말도 `DATA`에 있다. 값이 없으면 `null`로 둔다. 빈 값은 물도 문도 그리지 않고 합계, 비중, 효과율에서 짝이 되는 값까지 함께 뺀다. `cash`에서 어느 해의 효과나 지출이 `null`이면 그해부터 누적도 "자료 없음"이 된다. `proof`의 셋째 값이 `null`이면 판정하지 않은 것이라 문을 세우지 않는다. `stress.base`가 `null`이면 기준선이 사라진다. 점검 시점을 모르면 `plan.gates`에서 빼고 `note`에 적는다.
- 추가: 새 그림도 물높이, 폭, 문이 올라간 높이 가운데 하나로 값을 재야 한다. 새 색과 외부 그림은 더하지 않는다.

### 5.1 다른 언어로 만드는 법

- 그리기 함수는 한글을 만들지 않는다(콘솔 경고만 한글이다). 한글은 HTML의 글과 `aria-label`, `DATA` 두 곳에만 있다.
- `DATA`에서는 이름과 설명 말고도 `unit`, `gapUnit`, `none`, `same`, `sum`, `zero`, `short`, `scale`처럼 짧은 말을 모두 옮긴다. 영어는 `none: 'No data'`, `same: 'No change'`, `scale: 'Gate height = amount'`, 일본어는 `データなし`, `同じ`, `上がった高さ＝金額`이다.
- 단위는 값 뒤에 붙는다. 값 앞에 올 말이 있으면 숫자 자리를 `#`으로 적는다. `'$#M'`은 `$4.4M`, 음수는 `-$4.4M`이 된다. 영어처럼 값과 단위를 띄우면 `' units'`처럼 빈칸을 단위 글에 넣는다. 통화를 바꾸면 값도 함께 환산하고 환율과 기준일을 적는다.
- 글자 폭, 줄 나눔, 쉼표는 `<html lang>`과 글자를 보고 스스로 맞춘다. 일본어와 중국어는 낱말 단위로 줄을 나누므로 빈칸을 넣지 않는다. 정규식과 `pieces`, `joined`는 고치지 않는다.
- 영어 이름은 한글보다 길어 글자가 16px까지 줄어든다. 나란한 이름은 가장 긴 것에 맞춰 함께 줄어드므로 두세 낱말로 짧게 쓰고, 고친 뒤 표지와 이름이 긴 장을 눈으로 본다. 정식 이름은 주석에 적는다.
- 본문과 마지막 장의 제목은 한 줄에 들어갈 만큼 스스로 줄어든다. 줄어든 제목은 다른 장과 크기가 달라 보이므로 영어는 60자 안팎으로 쓴다. `fitHeads`는 고치지 않는다.

## 6. 확장 규칙

| 다른 업종 | 물높이로 둘 것 | 문으로 둘 것 |
|---|---|---|
| 제조 설비 | 누적 절감액, 가동률 | 시운전 합격, 품질 기준 |
| 병원과 공공 | 누적 예산, 이용자 수 | 심의 통과, 안전 점검 |
| 소프트웨어 | 반복 매출, 이용률 | 출시 기준, 보안 점검 |
| 인수합병 | 누적 투자, 통합 효과 | 실사, 규제 승인 |

- 표지는 첫해 물이 높거나 누적이 모두 음수면 제목을 덮지 않게 눈금을 스스로 낮춘다. 표지에 보일 연도 수는 `coverYears`이고 6개까지다.
- 요약 장 첫 문 옆의 자에는 `ask.scale`의 말("올라간 높이가 금액임")을 적는다. 읽는 법은 이 문 하나에만 붙인다.
- 연도는 1~9개, 효과 항목은 1~8개, 결론 숫자(`ask.tanks`)는 6개, 정할 것과 요청(`gates`)은 4개, 가설은 8개, 진단 영역은 8개, 단계는 4개, 조직의 묶음은 8개, 민감도 조건은 9개, 과제는 묶음을 합쳐 14개, 일정은 10행까지 한 장에 담는다. 더 많으면 장을 나누고 제목에 (1), (2)를 붙인다. 넘치는 항목을 몰래 빼지 않는다.
- 회사 이름이 길면 표지의 `.mast b`와 범례에서 줄이 넘치지 않는지 본다. 24자까지 확인했다.
- 금액이 거의 없는 주제는 사람 수, 건수, 점수로 물높이를 정한다. 잴 값이 하나도 없으면 다른 템플릿을 고른다.

## 7. 작업 절차

1. 누가 무엇을 승인하는지 한 문장으로 적는다.
2. 금액, 이익, 회수 시점, 나쁜 경우를 원장으로 만들고 검산한다.
3. 장마다 결론을 쓰고 §3에서 그림을 고른다.
4. `DATA`를 채운 뒤 제목, 부제, 읽는 법, 주석을 맞춘다.
5. 1600×900에서 모든 장을 보고 §9.1로 확인한다.

## 8. 자주 하는 실수

- 큰 시작값을 0에서 그려 증가분이 실처럼 가늘어지는 것. `start`를 쓰면 바닥이 끊긴다.
- 문을 장식으로 세우는 것. 조건이나 판단 시점이 없으면 문을 그리지 않는다.
- 18개월 일정을 6개월로 줄이면서 `months`만 고치고 `quarters`를 그대로 두는 것.
- 배, 물결, 갈매기를 더하는 것.
- 회수 시점을 고치고 표지, 요약, 마지막 장의 날짜를 남겨 두는 것.

## 9. 출력 계약

완성한 HTML 전체를 코드 블록 하나로 낸다. "나머지는 같음"으로 줄이지 않는다. 응답은 전체 HTML, 한 줄 요약, 필요하면 가안으로 채운 값과 빈 값을 세 줄 안에 적는 순서다. 사용자에게는 `~습니다`로 말한다.

### 9.1 점검표
1. 요청한 장 수와 `section` 수가 같은가.
2. 금액, 이익, 회수, 나쁜 경우가 요약과 마지막 장에 함께 있는가.
3. 물높이와 문이 올라간 높이가 `DATA`에서 계산되고 0에서 시작하는가. 끊었으면 끊었다고 적었는가.
4. 같은 숫자가 표지, 본문, 요청에서 일치하는가.
5. 그림마다 읽는 법이 한 줄 있는가.
6. 16px보다 작은 글자, 겹친 글자, 잘린 글자가 없는가.
7. 주황 말고도 말이나 모양으로 나쁜 상태를 알 수 있는가.
8. 콘솔에 오류가 없고 인쇄하면 한 장이 한 쪽인가.

## 10. PPTX 출력 모드

- 13.333 × 7.5인치로 만들고 1px을 0.6pt로 옮긴다. 제목 27.5pt, 부제 14.5pt, 설명 11~13pt, 주석과 출처 10pt다. 10pt보다 작은 글자는 쓰지 않는다.
- 물과 벽과 문은 네모 도형으로, 기준선은 점선으로 그린다. 장을 통째로 그림으로 붙이지 않는다.
- `cash`와 `gap`은 PPT 기본 세로 막대로 넣어 값을 고칠 수 있게 하고, 문은 그 위에 도형으로 얹는다. `ask`, `value`, `tasks`는 네모 도형으로 문틀, 물, 문짝을 그리고 값을 발표자 노트에도 적는다.
- 위험 표와 연도별 효과 표는 기본 표를 쓴다. 파일 이름은 `consulting-deck-주제.pptx`다.

## 11. 우선순위

1. 사용자 요청의 사실과 숫자. 사용자가 준 값은 바꾸지 않는다.
2. 사용자가 명시한 디자인 변경. 요청한 부분만 바꾸고 나머지는 지킨다.
3. 승인에 필요한 네 가지(금액, 이익, 회수, 나쁜 경우)와 정직한 비례.
4. 읽기 쉬움(대비, 글자 크기, 겹침 없음).
5. 물높이와 수문의 약속, 색과 격자, 문장 다듬기.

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
* { box-sizing: border-box; }
* { margin: 0; padding: 0; }
html, body { background: var(--paper); color: var(--ink); font-family: 'Pretendard Variable', Pretendard, SL Malgun, sans-serif; word-break: keep-all; -webkit-font-smoothing: antialiased; }
.slide { position: absolute; inset: 0; width: 100cqw; height: 100cqh; overflow: hidden; background: var(--paper); font-size: 1.125cqw; line-height: 1.5; font-variant-numeric: tabular-nums; visibility: hidden; }
.slide.active { visibility: visible; }
@media print { .slide { position: relative; inset: auto; visibility: visible; break-after: page; } .slide:last-child { break-after: auto; } }
.fig { display: block; width: 100%; height: 100%; overflow: visible; }
.fig text { font-family: inherit; fill: var(--ink); }
.fig .b { font-weight: 700; }
.fig .m { fill: var(--dim); }
.fig .w { fill: #fff; }
.fig .s { fill: var(--sign); }
/* 색: 콘크리트 회색 위에 맑은 푸른 물 하나. 신호색은 원금선, 막힌 문, 모자란 양에만 쓴다 */
:root { --paper: #F7F5F0; --ink: #211D17; --dim: #5F574A; --water: #17679E; --deep: #0C446C; --shoal: #BCDDEE; --stone: #E2DDD2; --pier: #A69C8A; --sign: #A3370B; }
.head { position: absolute; left: 5cqw; right: 5cqw; top: 3.25cqw; }
.head h2 { font-size: var(--fit, 2.875cqw); line-height: 3.75cqw; font-weight: 750; letter-spacing: -.022em; white-space: nowrap; }
.head div { display: flex; justify-content: space-between; align-items: flex-end; margin-top: 2.125cqw; }
.head p { font-size: var(--fit, 1.5cqw); line-height: 2.125cqw; font-weight: 700; letter-spacing: -.012em; }
.head span { font-size: 1.25cqw; line-height: 1.75cqw; color: var(--deep); font-weight: 600; padding-left: 1.625cqw; position: relative; white-space: nowrap; }
.head span::before { content: ''; position: absolute; left: 0; top: 0.3125cqw; width: 1cqw; height: 1.125cqw; border: 0.125cqw solid var(--ink); border-top: 0; background: linear-gradient(var(--paper) 45%, var(--water) 45%); }
.field { position: absolute; left: 5cqw; right: 5cqw; top: 14.25cqw; height: 36.25cqw; }
.foot { position: absolute; left: 5cqw; width: 79.375cqw; top: 51.5cqw; font-size: 1.0625cqw; line-height: 1.4375cqw; color: var(--dim); }
.full { position: absolute; inset: 0; }
.fig .stone { fill: var(--stone); } .fig .pier { fill: var(--pier); } .fig .water { fill: var(--water); } .fig .shoal { fill: var(--shoal); } .fig .card { fill: var(--paper); }
.fig .face { stroke: var(--deep); stroke-width: 4; } .fig .door { fill: var(--ink); } .fig .alarm { fill: var(--sign); } .fig .flow { stroke: #fff; stroke-opacity: .5; stroke-width: 2; } .fig .gauge { stroke: #fff; stroke-width: 3; fill: none; } .fig .bed { stroke: var(--ink); stroke-width: 3; }
.fig .line { stroke: var(--ink); stroke-width: 1.5; fill: none; } .fig .hair { stroke: var(--pier); stroke-width: 1; }
.fig .halo { stroke: var(--paper); stroke-width: 5.5; fill: none; } .fig .mark { stroke: var(--sign); stroke-width: 3.5; stroke-dasharray: 11 7; fill: none; } .fig .d { fill: var(--deep); }
.fig .boat { fill: var(--paper); stroke: var(--ink); stroke-width: 3; stroke-linejoin: round; }
/* 표지 */
.mast { position: absolute; left: 5cqw; top: 4.125cqw; width: 70cqw; }
.mast b { font-size: 1.25cqw; font-weight: 700; }
.mast h1 { font-size: 5.5cqw; line-height: 6.5cqw; letter-spacing: -.035em; font-weight: 800; margin-top: 2.125cqw; }
.mast p { font-size: 1.5625cqw; line-height: 2.375cqw; font-weight: 500; margin-top: 1.5cqw; }
/* 위험 표: 행마다 문 세 짝 */
.gates { display: grid; grid-template-columns: 14.75cqw repeat(3, 1fr) 15.625cqw; grid-template-rows: 1.875cqw; grid-auto-rows: 1fr; column-gap: 1.25cqw; row-gap: 0.75cqw; height: 31.75cqw; }
.gates > em { font-style: normal; font-size: 1.25cqw; font-weight: 700; color: var(--dim); }
.gates .risk { border-top: 0.125cqw solid var(--ink); padding-top: 0.5625cqw; }
.gates b { display: block; font-size: 1.375cqw; line-height: 1.875cqw; font-weight: 700; }
.gates .risk span, .gates .left span { font-size: 1.25cqw; line-height: 1.5625cqw; display: block; color: var(--dim); }
.gates .door { background: var(--stone); border: 0.5cqw solid var(--ink); border-bottom: 0; padding: 0 1cqw; display: flex; align-items: center; font-size: 1.25cqw; line-height: 1.625cqw; text-wrap: balance; }
.gates .left { background: var(--water); color: #fff; padding: 0.625cqw 1.125cqw; display: flex; flex-direction: column; justify-content: center; }
.gates .left span { color: #fff; }
.after { margin-top: 1.125cqw; font-size: 1.25cqw; line-height: 1.75cqw; } .after b { color: var(--deep); }
/* 마지막 장과 장 구분: 물이 가득 찬 갑실 */
.brim { background: var(--water); color: #fff; }
.brim h2 { position: absolute; left: 5cqw; top: 4.125cqw; font-size: var(--fit, 3cqw); line-height: 3.875cqw; font-weight: 750; letter-spacing: -.022em; }
.brim p { position: absolute; left: 5cqw; top: 9.125cqw; font-size: 1.5cqw; font-weight: 600; }
.brim ol { position: absolute; left: 5cqw; right: 5cqw; top: 16.25cqw; font-size: 2cqw; line-height: 4.75cqw; font-weight: 600; list-style-position: inside; }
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
    <div class="mast">
      <b>세온산업 이사회 보고 · 2026년 12월</b>
      <h1>AI 전환 3개년<br>투자안</h1>
      <p>1,350억 원을 투자해 2029년 2분기에 회수하고,<br>2030년부터 이익을 연 880억 원 높이는 계획임</p>
    </div>
  </section>
  <section class="slide" data-id="ask">
    <header class="head"><h2 data-hd="title">1,350억 원을 투자해 2030년부터 이익을 연 880억 원 높일 계획임</h2><div><p data-hd="sub">2026년 12월 이사회 승인 요청 3건과 투자의 결과(억 원)</p><span>문이 올라간 높이 = 금액, 네 문의 눈금이 같음</span></div></header>
    <div class="field" data-hd="body"><svg class="fig" id="f-ask" viewBox="0 0 1440 580"></svg></div>
    <p class="foot">주: 이익은 총효과 1,180억 원에서 운영비 300억 원을 뺀 세전 금액. 순현재가치(NPV)는 5년간 현금을 지금 가치로 바꾼 합(할인율 9%).<br>출처: 팀 재무 모델(2026년 11월). 가상 기업의 예시 수치</p>
  </section>
  <section class="slide" data-id="gap">
    <header class="head"><h2 data-hd="title">영업이익률이 4년 연속 떨어져 선도 기업보다 2.8%p 낮아짐</h2><div><p data-hd="sub">영업이익률 비교와 바깥에서 오는 압력 3가지(%, 2021~2025년)</p><span>물높이 = 영업이익률, 0%에서 시작함</span></div></header>
    <div class="field" data-hd="body"><svg class="fig" id="f-gap" viewBox="0 0 1440 580"></svg></div>
    <p class="foot">주: 선도 기업은 동종 5개사 평균(가정치). 매출은 2025년 3조 2,000억 원으로 늘었으나 이익률은 내려감.<br>출처: 세온산업 재무제표(2021~2025년), 고객 인터뷰(2026년 10월, 18곳), 업무 시간 조사(2026년 9월, 1,240명)</p>
  </section>
  <section class="slide" data-id="proof">
    <header class="head"><h2 data-hd="title">AI 투자는 값어치가 있으나 데이터 정비가 먼저임</h2><div><p data-hd="sub">가설 6개의 검증 결과와 근거(2026년 11월 기준)</p><span>문이 올라가면 검증됨, 반쯤이면 조건부, 내려오면 막힘</span></div></header>
    <div class="field" data-hd="body"><svg class="fig" id="f-proof" viewBox="0 0 1440 580"></svg></div>
    <p class="foot">주: 시범 과제 9개를 기능별로 따로 운영했고 전사로 넓힌 과제는 없음. 조건부는 전담 인력과 통제를 갖춰야 성립하는 가설.<br>출처: 기능별 워크숍(2026년 10~11월), AI 성숙도 진단(2026년 10월), 팀 재무 모델</p>
  </section>
  <section class="slide" data-id="value">
    <header class="head"><h2 data-hd="title">연 1,180억 원 가운데 48%를 영업과 연구개발에서 얻을 전망임</h2><div><p data-hd="sub">기능별 연간 총효과(억 원, 2030년 연환산, 운영비 차감 전)</p><span>문이 올라간 높이 = 그 기능의 총효과</span></div></header>
    <div class="field" data-hd="body"><svg class="fig" id="f-value" viewBox="0 0 1440 580"></svg></div>
    <p class="foot">주: 효과율은 2025년 관련 비용(인건비와 운영비) 대비 총효과. 구매는 간접 구매 지출, 생산·품질은 제조 간접비 기준.<br>출처: 기능별 워크숍(2026년 10~11월), 업무 시간 조사(2026년 9월), 팀 분석</p>
  </section>
  <section class="slide" data-id="ready">
    <header class="head"><h2 data-hd="title">관리 체계와 데이터가 목표보다 2점 이상 모자람</h2><div><p data-hd="sub">AI 성숙도 5개 영역의 현재와 목표(5점 척도, 모자란 순서)</p><span>물높이 = 현재 점수, 신호선이 목표 문턱</span></div></header>
    <div class="field" data-hd="body"><svg class="fig" id="f-ready" viewBox="0 0 1440 580"></svg></div>
    <p class="foot">주: 1점은 시범, 5점은 전사 운영 단계. 목표는 3단계 과제를 넓히는 데 필요한 2028년 말 수준. 선도 기업 수준은 가정치.<br>출처: AI 성숙도 진단(2026년 10월, 임원 인터뷰 32명), 팀 분석</p>
  </section>
  <section class="slide" data-id="tasks">
    <header class="head"><h2 data-hd="title">실행이 쉬운 5개 과제부터 착수해 총효과의 42%를 확보할 계획임</h2><div><p data-hd="sub">과제 12개의 연간 가치와 실행 용이성(억 원, 5점 척도, 쉬운 순서)</p><span>문이 올라간 높이 = 과제의 연간 가치(2030년 연환산)</span></div></header>
    <div class="field" data-hd="body"><svg class="fig" id="f-tasks" viewBox="0 0 1440 580"></svg></div>
    <p class="foot">주: 실행 용이성은 데이터 준비도, 기술 난도, 업무 변화 폭, 규제 부담의 평균 점수.<br>출처: 과제 평가 워크숍(2026년 11월, 기능 임원 14명), 팀 분석</p>
  </section>
  <section class="slide" data-id="stages">
    <header class="head"><h2 data-hd="title">앞 단계의 조건을 통과해야 다음 단계 예산을 집행함</h2><div><p data-hd="sub">3단계의 착수 조건과 누적 총효과, 투자 배분(억 원)</p><span>물높이 = 누적 총효과, 문 = 착수 조건</span></div></header>
    <div class="field" data-hd="body"><svg class="fig" id="f-stages" viewBox="0 0 1440 580"></svg></div>
    <p class="foot">주: 총효과는 운영비 차감 전 2030년 연환산. 투자 합계 = 공통 기반 520 + 단계별 300 + 250 + 280 = 1,350억 원.<br>출처: 과제 평가 워크숍(2026년 11월), 팀 재무 모델</p>
  </section>
  <section class="slide" data-id="team">
    <header class="head"><h2 data-hd="title">전략실 45명이 기준을 세우고 전담팀 6개가 과제를 실행함</h2><div><p data-hd="sub">AI 전담 인력 87명의 배치와 역할(명, 2027년 말 계획)</p><span>물의 넓이 = 사람 수, 위와 아래의 눈금이 같음</span></div></header>
    <div class="field" data-hd="body"><svg class="fig" id="f-team" viewBox="0 0 1440 580"></svg></div>
    <p class="foot">주: 전략실은 내부 전환 27명과 외부 채용 18명. 전담팀은 책임자 1, 업무 전문가 2, 데이터 과학자 2, 엔지니어 2명.<br>출처: 팀 조직 설계안(2026년 11월)</p>
  </section>
  <section class="slide" data-id="risk">
    <header class="head"><h2 data-hd="title">위험 4가지를 통제 12개로 막고 4개 관문에서 확인함</h2><div><p data-hd="sub">위험별 통제 3개와 관리 기준(2028년 말 기준)</p><span>문 세 짝을 모두 지나야 과제를 운영함</span></div></header>
    <div class="field" data-hd="body">
      <div class="gates">
        <em>위험</em><em>첫째 문</em><em>둘째 문</em><em>셋째 문</em><em>통과 후 관리 기준과 책임</em>
        <div class="risk"><b>정확성</b><span>잘못된 결과와 오판<br>가능성 높음, 영향 중간</span></div><div class="door">고객용 결과물은 담당자가 검토함</div><div class="door">정확도 기준으로 출시 전에 시험함</div><div class="door">답변에 근거 문서를 붙임</div><div class="left"><b>오류율 2% 이하</b><span>AI 전략실</span></div>
        <div class="risk"><b>정보보안</b><span>설계와 고객 정보 유출<br>가능성 중간, 영향 높음</span></div><div class="door">외부 학습을 막은 사내 환경만 씀</div><div class="door">데이터 등급별로 권한을 나눔</div><div class="door">입출력 기록을 분기마다 감사함</div><div class="left"><b>유출 사고 0건</b><span>정보보호실</span></div>
        <div class="risk"><b>규제와 책임</b><span>개인정보, 저작권, 기술 보호<br>가능성 중간, 영향 높음</span></div><div class="door">시범 승인 전에 법무 검토를 마침</div><div class="door">배포물마다 책임자를 지정함</div><div class="door">규제 변화를 분기마다 반영함</div><div class="left"><b>사전 검토율 100%</b><span>법무팀</span></div>
        <div class="risk"><b>조직 수용</b><span>현장 미사용, 고용 불안<br>가능성 높음, 영향 높음</span></div><div class="door">재배치 원칙을 착수 전에 공개함</div><div class="door">2,800명을 직무별로 교육함</div><div class="door">사용률을 임원 평가에 반영함</div><div class="left"><b>주간 사용률 70% 이상</b><span>인사팀, 기능 임원</span></div>
      </div>
      <p class="after">모든 과제는 <b>아이디어 심사, 시범 승인, 확산 승인, 운영 이관</b>의 4개 관문에서 위 통제를 갖췄는지 확인받음</p>
    </div>
    <p class="foot">주: 주간 사용률 70%는 2028년 말 전사 기준이고, 2단계 착수 조건(2027년 6월, 1단계 사용률 60%)과 다름.<br>출처: AI 성숙도 진단(2026년 10월), 정보보호실과 법무팀 인터뷰(2026년 11월)</p>
  </section>
  <section class="slide" data-id="cash">
    <header class="head"><h2 data-hd="title">누적 현금은 2028년까지 적자이고 2029년 2분기에 회수할 전망임</h2><div><p data-hd="sub">연말 누적 순현금과 연도별 효과, 지출(억 원, 2027~2031년)</p><span>물높이 = 연말 누적 순현금</span></div></header>
    <div class="field" data-hd="body"><svg class="fig" id="f-cash" viewBox="0 0 1440 580"></svg></div>
    <p class="foot">주: 세전 기준. 효과 실현율은 2027년부터 1단계 40, 90, 100%, 2단계 0, 50, 90%, 3단계 0, 20, 60%. 2030년부터 지출은 운영비뿐임.<br>출처: 팀 재무 모델(2026년 11월)</p>
  </section>
  <section class="slide" data-id="stress">
    <header class="head"><h2 data-hd="title">효과가 계획의 60%에 그쳐도 순현재가치 298억 원이 남을 전망임</h2><div><p data-hd="sub">조건이 바뀔 때의 5년 순현재가치(억 원, 기준안 1,543억 원)</p><span>진한 물 = 나쁜 경우, 옅은 물 = 좋은 경우</span></div></header>
    <div class="field" data-hd="body"><svg class="fig" id="f-stress" viewBox="0 0 1440 580"></svg></div>
    <p class="foot">주: 다른 조건은 기준안 그대로 둠. 지출 변동은 2030~2031년 운영비에도 적용함. 효과가 계획의 50.4%면 0이 됨.<br>출처: 팀 재무 모델(2026년 11월)</p>
  </section>
  <section class="slide" data-id="plan">
    <header class="head"><h2 data-hd="title">2027년 6월과 12월, 2028년 6월에 문을 열지 다시 판단함</h2><div><p data-hd="sub">18개월 실행 일정과 관문별 통과 기준(2027년 1월~2028년 6월)</p><span>물길의 길이 = 기간, 세로 문 = 점검 시점</span></div></header>
    <div class="field" data-hd="body"><svg class="fig" id="f-plan" viewBox="0 0 1440 580"></svg></div>
    <p class="foot">주: 연환산 효과는 해당 월의 총효과를 12개월로 환산한 목표치. 연도 합계 목표는 2027년 196억 원, 2028년 669억 원.<br>출처: 팀 실행 계획안(2026년 11월), 팀 재무 모델</p>
  </section>
  <section class="slide brim" data-id="close" data-hd-skip>
    <svg class="fig full" id="f-close" viewBox="0 0 1600 900"></svg>
    <h2>12월 이사회에 3년 투자 1,350억 원의 승인을 요청함</h2>
    <p>승인하면 2027년 1월에 1단계 문을 열고, 2029년 2분기에 회수할 전망임</p>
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
  unit: '억 원', none: '자료 없음', same: '같음', sum: '누적', zero: '0원',
  /* 표지와 회수 장이 함께 쓴다. into 들어온 효과, out 나간 지출. 누적은 계산한다. cross.key는 원금선을 넘는 칸 */
  cash: { start: '착수 전', zero: '원금 회복선', end: ' 말', coverYears: 4, cross: { key: '2029년', text: '2029년 4월에 넘음', note: '착수 27개월 뒤' },
    years: [{ year: '2027년', into: 196, out: 620 }, { year: '2028년', into: 669, out: 430 }, { year: '2029년', into: 994, out: 300 }, { year: '2030년', into: 1180, out: 300 }, { year: '2031년', into: 1180, out: 300 }],
    rows: ['효과', '지출', '그해 순현금'], facts: [['1,350억 원', '3년 지출(설비 600, 운영비 750)'], ['1,543억 원', '5년 순현재가치(할인율 9%)'], ['107%', '내부수익률(IRR)']] },
  ask: { key: '나쁜 경우', scale: '올라간 높이가 금액임', tanks: [['3년 투자', 1350, '2027~2029년 지출'], ['연 이익 개선', 880, '2030년부터 매년'], ['5년 순현재가치', 1543, '계획대로일 때'], ['나쁜 경우', 298, '효과가 계획의 60%일 때']],
    pass: '2029년 2분기에 회수(전망)', title: '오늘 정할 3가지',
    gates: [['예산', '3년 1,350억 원, 2027년 620억 원'], ['조직', '최고 AI 책임자 선임, 전략실 45명'], ['정책', '승인 관문 4개와 통제 12개']] },
  gap: { us: '세온산업', them: '선도 기업 5개사 평균', gapUnit: '%p', key: '2025년', rows: [['2021년', 8.6, 7.9], ['2022년', 8.4, 8.1], ['2023년', 7.5, 8.3], ['2024년', 6.8, 8.6], ['2025년', 6.1, 8.9]],
    side: [['5곳 중 4곳', '주요 경쟁사가 전사 AI 조직을 둠'], ['10일을 3일로', '고객사가 견적 응답을 앞당기라고 요구함'], ['31%', 'AI로 줄일 수 있는 사무·기술직 업무 시간']] },
  proof: { words: ['검증됨', '조건부', '막힘'], groups: ['값어치', '실행할 힘', '회수와 위험'], note: '막힌 문은 하나임. 공통 기반에 520억 원을 먼저 넣어 데이터 점수를 2027년 말까지 2.5점으로 올리는 계획임',
    /* 셋째 값은 문이 열린 정도: 1 검증, 0.5 조건부, 0 막힘 */
    items: [['운영비를 빼고도 이익이 연 800억 원 넘게 늘어남', '연 880억 원', 1], ['쉬운 과제 5개만으로 490억 원을 냄', '총효과의 42%', 1], ['지금 데이터로 전사에 넓힐 수 있음', '데이터 1.8점', 0], ['현업이 맡을 전담 조직을 꾸릴 수 있음', '전담 87명 필요', .5], ['3년 안에 투자를 회수함', '2029년 2분기', 1], ['보안, 규제 등 4대 위험을 다룰 수 있음', '통제 12개 필요', .5]] },
  /* start를 { name, value }로 주면 그 값에서 시작하는 증감 도표가 된다. 시작값이 증감 합의 5배를 넘으면 바닥을 끊고 표시한다 */
  value: { start: null, total: '합계', cut: '바닥을 끊음, 아래 끝', cost: '관련 비용', rate: '효과율', net: '운영비 300을 빼면 연 이익 880', lead: { count: 2, text: '영업과 연구개발', share: '총효과의' }, rows: [['영업', 310, 2580], ['연구개발', 260, 2170], ['생산·품질', 230, 4600], ['구매', 170, 6800], ['고객 서비스', 140, 700], ['재무·지원', 70, 560]] },
  ready: { full: 5, unit: '점', hot: 2, now: '현재', goal: '목표', peer: '선도 기업', short: '모자람', done: '목표 도달', note: '칸 높이 = 5점', rows: [['관리 체계', '정책, 승인 절차, 위험 통제', 1.5, 4.0, 3.3], ['데이터', '품질, 통합, 접근 권한', 1.8, 3.8, 3.4], ['기술 플랫폼', '모델 운영 환경과 보안', 2.2, 3.9, 3.5], ['인재', '전문 인력과 현업 활용', 1.9, 3.6, 3.2], ['전략과 리더십', '목표와 투자 우선순위', 2.6, 4.0, 3.6]] },
  tasks: { key: '1단계', note: '문 아래 숫자는 용이성 점수임. 가치가 가장 큰 시뮬레이션 대리 모델은 가장 어려워 마지막 단계에 둠', groups: [
    { name: '1단계', gate: '용이성 3.5점 이상', rows: [['기술 문의 상담 보조', 90, 4.4], ['견적·제안서 자동 작성', 120, 4.3], ['설계 문서 검색', 100, 4.1], ['결산·보고 자동화', 70, 4.0], ['간접 구매 분석', 110, 3.9]] },
    { name: '2단계', gate: '3.0~3.4점', rows: [['비전 품질 검사', 140, 3.4], ['클레임 원인 분석', 50, 3.3], ['영업 기회 발굴', 110, 3.0]] },
    { name: '3단계', gate: '3.0점 미만', rows: [['공급사 위험 감지', 60, 2.8], ['설비 예지 정비', 90, 2.6], ['가격 최적화', 80, 2.4], ['시뮬레이션 대리 모델', 160, 1.9]] }] },
  stages: { base: ['공통 기반', 520, '플랫폼, 데이터, 관리 체계. 세 단계가 함께 쓰는 바닥으로, 2027년 1월부터 만듦'], add: '투자', rows: [
    { name: '1단계', what: '쉬운 과제 5개', value: 490, invest: 300, when: '2027년 1월', gate: ['이사회 승인', '3건 의결'] },
    { name: '2단계', what: '데이터를 넓히는 과제 3개', value: 300, invest: 250, when: '2027년 7월', gate: ['1단계 효과 검증', '사용률 60% 이상'] },
    { name: '3단계', what: '난도가 높은 과제 4개', value: 390, invest: 280, when: '2028년 1월', gate: ['2단계 확산 승인', '데이터 2.5점 이상'] }] },
  /* count: 오른쪽 큰 숫자가 세는 것. 'sum'은 두 줄의 사람이 서로 다를 때의 합계, 'core'나 'crew'는 같은 사람의 전과 후처럼 한 줄만 셀 때다. 수를 직접 적어도 된다 */
  team: { count: 'sum', board: ['AI 운영위원회', '대표이사 주재, 분기마다 관문을 열지 정하고 예산 집행을 승인함'], head: 'AI 전략실', crew: '기능별 전담팀', unit: '명', core: [['플랫폼과 데이터', 20], ['모델과 운영', 12], ['관리와 위험', 6], ['교육과 변화', 7]], teams: [['영업', 7], ['연구개발', 7], ['생산·품질', 7], ['구매', 7], ['고객 서비스', 7], ['재무·지원', 7]],
    note: 'AI 전담 인력, 임직원 5,900명의 1.5%', duty: [['전략실이 정하는 것', ['플랫폼과 모델의 사용 기준', '데이터 접근 권한과 보안', '관문 4개와 통제 12개']], ['전담팀이 책임지는 것', ['과제 선정과 효과 달성', '업무 절차를 새로 짜고 적용', '주간 사용률과 품질 지표']]] },
  stress: { base: 1543, baseName: '기준안', alarm: '손실로 바뀜', note: '가장 크게 흔드는 것은 효과 크기임. 6개월마다 효과를 확인하고, 조건에 못 미치면 다음 단계 예산을 집행하지 않음',
    /* 이름, 조건, 나쁜 경우, 좋은 경우(없으면 null) */
    rows: [['할인율', '11%, 7%', 1421, 1678], ['지출', '20% 초과, 10% 절감', 1229, 1700], ['효과가 늦게 나옴', '6개월 지연', 1052, null], ['효과 크기', '계획의 80%, 120%', 921, 2166], ['효과가 60%에 그침', '단일 조건 중 최저', 298, null], ['두 가지가 겹침', '효과 60%, 지출 20% 초과', -16, null]] },
  /* months는 전체 달 수, quarters의 칸 수는 자유. 구간은 [시작 전까지 지난 달, 끝나는 달, 이름, 짙기 0 준비 1 시범 2 확산] */
  plan: { months: 18, quarters: ['2027년 1분기', '2분기', '3분기', '4분기', '2028년 1분기', '2분기'], note: ['통과 기준', '미달이면 문을 닫고', '다음 예산을 보류함'],
    rows: [['관리 체계', [[0, 3, 'AI 정책과 관문 수립', 1], [3, 18, '운영위원회 분기 점검', 0]]], ['플랫폼과 데이터', [[0, 6, '플랫폼 1단계 구축', 1], [6, 15, '데이터 통합 2단계', 2]]], ['1단계 과제 5개', [[0, 2, '설계', 0], [2, 6, '시범', 1], [6, 12, '전사 확산', 2]]], ['2단계 과제 3개', [[6, 12, '설계와 시범', 1], [12, 18, '전사 확산', 2]]], ['3단계 과제 4개', [[12, 18, '설계와 시범', 1]]], ['교육', [[2, 18, '사무·기술직 2,800명 직무별 교육', 0]]]],
    gates: [[6, '2027년 6월', ['1단계 효과 검증', '사용률 60% 이상']], [12, '2027년 12월', ['연환산 효과 375억 원', '데이터 성숙도 2.5점']], [18, '2028년 6월', ['연환산 효과 641억 원', '데이터 성숙도 3.0점']]] },
  close: { gates: [['예산', '3년 투자 1,350억 원', '2027년분 620억 원부터 집행하고, 2단계와 3단계는 조건을 통과할 때 집행함', '2027년 1월 플랫폼 발주'], ['조직', '최고 AI 책임자와 전략실 45명', '대표이사 직속으로 두고, 전담팀 6개의 기준과 플랫폼을 맡김', '2027년 1월 선임과 발령'], ['정책', 'AI 이용 정책과 위험 기준', '승인 관문 4개와 통제 12개를 전사 규정으로 정함', '2027년 3월 시행']],
    facts: [['금액', '1,350억 원'], ['이익 개선', '연 880억 원(2030년부터)'], ['회수', '2029년 2분기'], ['나쁜 경우', '효과 60%면 298억 원']], note: '주: 가상 기업의 예시 수치. 나쁜 경우는 5년 순현재가치 기준. 출처: 팀 재무 모델, 실행 계획안(2026년 11월)' }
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
/* 갑실의 물: 윗면 선은 정확히 값의 높이에 놓인다 */
const pool = (box, x, w, top, bed, look = 'water') => { flat(box, look, x, Math.min(top, bed), w, Math.abs(bed - top)); if (bed - top > 3) rule(box, 'face', x, top, x + w, top); };
const pier = (box, x, top, bed, w = 14) => flat(box, 'pier', x - w / 2, top, w, bed - top);
/* 값만큼 올라간 문. 바닥에서 문 아래까지가 값이고 그 틈으로 물이 흐른다. 값은 문짝에 적는다. 음수면 문이 바닥 아래로 내려간다 */
const raise = (box, x, w, v, y, top, tall, told, o = {}) => { const zero = y(0), m = x + w / 2, post = Math.min(8, w * .06); [x, x + w - post].forEach(q => flat(box, 'pier', q, top, post, zero - top)); flat(box, 'pier', x, top, w, 6);
  if (!has(v)) return say(box, m, zero - 18, told, snug(told, w - 24, 24), 'b', 'middle'); const a = x + post, r = w - post * 2, high = y(v);
  if (v > 0) { flat(box, o.look || 'water', a, high, r, zero - high); for (let k = 1; k < 4; k++) if (zero - high > 30 * k) rule(box, 'flow', a + r * (.1 + .16 * (k % 3)), zero - 9 * k, a + r * (.62 + .1 * k), zero - 9 * k); }
  if (v < 0) { flat(box, 'door', a, zero, r, high - zero); return say(box, m, zero - 14, told, snug(told, r - 6, o.size), 's b', 'middle'); }
  flat(box, o.hot ? 'alarm' : 'door', a, high - tall, r, tall); const fs = snug(told, r - 10, o.size); say(box, m, high - tall / 2 + fs * .36, told, fs, 'w b', 'middle'); };
/* 들어 올리는 문: open 0은 닫힘, 1은 다 열림 */
const lift = (box, x, top, bed, open, w = 12) => { const tall = (bed - top) / 2; rule(box, 'line', x - w / 2 - 4, top - 8, x - w / 2 - 4, bed); rule(box, 'line', x + w / 2 + 4, top - 8, x + w / 2 + 4, bed); rule(box, 'line', x - w / 2 - 10, top - 8, x + w / 2 + 10, top - 8); flat(box, 'door', x - w / 2, bed - tall - open * tall, w, tall); };
const boat = (box, x, y, k = 1) => put(box, 'path', { class: 'boat', d: 'M-46-12H50L38 10H-36ZM-30-12V-32H-2V-12M8-12V-24H26V-12', transform: `translate(${x} ${y}) scale(${k})` });
/* 값의 범위를 높이에 맞춘다. 0이 언제나 들어간다 */
const gauge = (values, top, bed) => { const real = values.filter(has), hi = Math.max(0, ...real), lo = Math.min(0, ...real), k = (bed - top) / (hi - lo || 1); if (hi === lo) return () => bed; return v => top + (hi - (has(v) ? v : 0)) * k; };
/* into나 out이 null인 해는 순현금을 모르므로 그해부터 누적도 비운다. 아예 적지 않은 쪽은 0으로 본다 */
const flow = d => d.into === null || d.out === null || (d.into === undefined && d.out === undefined) ? null : (d.into || 0) - (d.out || 0);
const running = years => { let sum = 0; return years.map(d => sum = sum === null || flow(d) === null ? null : +(sum + flow(d)).toFixed(6)); };
/* 빈 값은 빼고 더한다. 모두 비었으면 null이다 */
const total = rows => rows.some(r => has(r[1])) ? rows.reduce((a, r) => a + (r[1] || 0), 0) : null;

draw('f-cover', 'cash', d => d.zero + ': ' + running(d.years.slice(0, d.coverYears ?? 4)).map((v, i) => `${d.years[i].year} ${amount(v, 1)}`).join(', '), (g, d) => {
  const years = d.years.slice(0, d.coverYears ?? 4), sums = [0, ...running(years)], w = 1600 / sums.length, bed = 900; let from = 300, y = gauge(sums, from, 806);
  /* 왼쪽 칸이나 0선이 높아 제목을 덮으면 눈금 전체를 낮춘다 */
  while (from < 540 && (y(0) < 530 || sums.some((v, i) => i && i * w < 700 && has(v) && Math.min(y(v), y(sums[i - 1])) < 490))) y = gauge(sums, from += 10, 806);
  const zero = y(0);
  sums.forEach((v, i) => { if (has(v)) pool(g, i * w, w, y(v), bed); });
  sums.forEach((v, i) => { if (!i || !has(v)) return; const a = y(v), b = y(sums[i - 1]), top = Math.min(a, b) - 34; flat(g, 'pier', i * w - 9, top, 18, bed - top); flat(g, 'door', i * w - 5, top, 10, Math.abs(a - b) + 60); });
  rule(g, 'halo', 0, zero, 1600, zero); rule(g, 'mark', 0, zero, 1600, zero);
  sums.forEach((v, i) => { const x = i ? i * w + 30 : 80, dark = has(v) ? 'w' : ''; let t = Math.min(y(v) + 40, 836); if (i && zero > t - 24 && zero < t + 50) t = zero + 36; say(g, x, t, i ? years[i - 1].year + d.end : d.start, 20, dark); const big = i && v !== 0 ? amount(v, 1) : DATA.zero; say(g, x, t + 40, big, snug(big, i === sums.length - 1 ? w - 128 : w - 50, has(v) ? 34 : 26), dark + ' b'); });
  const zs = snug(d.zero, w - 205, 20); say(g, 80, zero - 58, d.zero, zs, 's b');
  const at = d.cross ? years.findIndex(r => r.year === d.cross.key) : -1; if (at >= 0 && has(sums[at + 1]) && zero - y(sums[at + 1]) > 105) say(g, (at + 1) * w + 30, Math.max(zero + 34, y(sums[at + 1]) + 128), d.cross.text, snug(d.cross.text, at === sums.length - 2 ? w - 110 : w - 50, 20), 'w');
  /* 이름이 길면 배를 오른쪽으로 밀고, 기둥에 닿으면 줄인다. 줄여도 자리가 없으면 이름 아래 제자리에 둔다 */ const tail = 80 + wide(d.zero, zs) + 6, roomy = tail + 50 <= w * .72 || (w - 14 - tail) / 97 < .6, size = roomy ? 1.15 : Math.max(.6, Math.min(1.15, (w - 14 - tail) / 97)); boat(g, roomy ? w * .72 : tail + 46 * size, zero - 11, size);
});

draw('f-ask', 'ask', d => d.tanks.map(t => `${t[0]} ${amount(t[1])}`).join(', ') + '. ' + d.pass, (g, d) => {
  const n = d.tanks.length, w = 900 / n, top = 72, tall = 66, y = gauge(d.tanks.map(t => t[1]), top + tall + 12, 470), zero = y(0), ns = even(d.tanks.map(t => t[0]), w - 12, 22);
  d.tanks.forEach(([name, v, note], i) => { const x = i * w + 8, r = w - 16, m = x + r / 2; raise(g, x, r, v, y, top, tall, won(v), { hot: name === d.key, size: 44 }); say(g, m, 512, name, ns, 'b', 'middle'); para(g, m, 542, note, w - 14, 20, 'm', 'middle', 1.3); });
  const first = d.tanks.findIndex(t => t[1] > 0 && zero - y(t[1]) > 120); /* 첫 값에 높이 재는 자를 붙인다 */ if (first >= 0) { const v = d.tanks[first][1], x = first * w + 40, t = y(v) + 8, b = zero - 4; put(g, 'path', { class: 'gauge', d: `M${x - 9} ${t}h18M${x} ${t}V${b}M${x - 9} ${b}h18` }); para(g, x + 20, (t + b) / 2 - 4, d.scale, w - 78, snug(d.scale, (w - 78) * 1.8, 21), 'w b'); }
  rule(g, 'bed', -7, zero, 907, zero); say(g, 0, 40, d.pass, 24, 'd b'); say(g, 900, 40, caption(DATA.unit), 20, 'm', 'end');
  say(g, 990, 40, d.title, 24, 'b'); const gap = 500 / d.gates.length;
  d.gates.forEach(([name, text], i) => { const t = 70 + i * gap; const up = fold(text, 360, 20).length > 2 ? 18 : 0; /* 설명이 세 줄이면 위로 올려 구분선을 비운다 */ lift(g, 1024, t + 18, t + gap - 34, 0, 34); say(g, 1080, t + gap / 2 - 18 - up, name, 30, 'b'); para(g, 1080, t + gap / 2 + 14 - up, text, 360, 20); rule(g, 'hair', 990, t + gap - 14, 1440, t + gap - 14); });
});

draw('f-gap', 'gap', d => d.rows.map(r => `${r[0]} ${d.us} ${won(r[1])}, ${d.them} ${won(r[2])}`).join(' / '), (g, d) => {
  const n = d.rows.length, w = 980 / n, bed = 520, y = gauge(d.rows.flatMap(r => [r[1], r[2]]), 128, bed), zero = y(0), one = level(d.rows.flatMap(r => [r[1], r[2]]));
  flat(g, 'water', 0, 8, 22, 18); say(g, 32, 24, d.us, 20, 'b'); const x2 = 60 + wide(d.us, 20); flat(g, 'shoal', x2, 8, 22, 18); say(g, x2 + 32, 24, d.them, 20);
  d.rows.forEach(([name, a, b], i) => { const x = i * w + 6, h = (w - 26) / 2, hot = name === d.key, m = x + h + 7;
    [[a, x, 'water', 'w b'], [b, x + h + 14, 'shoal', 'd b']].forEach(([v, px, look, ink]) => { if (v < 0) flat(g, look, px, zero, h, y(v) - zero); else pool(g, px, h, y(v), zero, look); const small = Math.abs(y(v) - zero) < 46; say(g, px + h / 2, small ? Math.min(y(v), zero) - 12 : v < 0 ? y(v) - 14 : y(v) + 36, one(v), snug(one(v), h - 4, 24), small ? 'b' : ink, 'middle'); });
    if (has(a) && has(b)) lift(g, m, Math.min(y(a), y(b)) - 14, zero, 0, 8); say(g, m, bed + 34, name, 19, hot ? 'b' : '', 'middle');
    if (has(a) && has(b)) { const dif = +(a - b).toFixed(6), told = dif ? joined(won(dif, 1), d.gapUnit) : DATA.same; say(g, m, 78, told, snug(told, w - 6, hot ? 30 : 20), (d.better === 'low' ? -dif : dif) < 0 ? 's b' : 'd b', 'middle'); } });
  rule(g, 'bed', 0, zero, 980, zero);
  const gap = 540 / (d.side.length || 1); d.side.forEach(([big, text], i) => { const t = i * gap + 8; rule(g, 'line', 1060, t, 1440, t); say(g, 1060, t + 62, big, snug(big, 375, 38), 'b'); para(g, 1060, t + 100, text, 370, 20); });
});

draw('f-proof', 'proof', d => d.items.map(r => `${r[0]}: ${has(r[2]) ? d.words[r[2] === 1 ? 0 : r[2] ? 1 : 2] : DATA.none}`).join(' / '), (g, d) => {
  const n = d.items.length, w = 1440 / n, bed = 396, per = n / d.groups.length;
  if (Number.isInteger(per)) d.groups.forEach((t, i) => { const x = i * per * w; rule(g, 'line', x + 6, 30, x + per * w - 22, 30); say(g, x + 6, 18, t, 20, 'b'); });
  d.items.forEach(([text, proof, open], i) => { const x = i * w, m = x + w / 2, known = has(open), shut = open === 0, whole = open === 1; /* 판정이 null이면 문을 세우지 않는다 */
    para(g, x + 6, 66, text, w - 26, n > 7 ? 18 : 20, shut ? 'b' : '', 'start', 1.4);
    pool(g, x, w / 2, 286, bed); if (open) pool(g, m, w / 2, whole ? 286 : 344, bed, whole ? 'water' : 'shoal'); else if (shut) rule(g, 'mark', m + 14, 286, x + w - 8, 286);
    if (known) lift(g, m, 216, bed, open, 20);
    const told = known ? d.words[whole ? 0 : open ? 1 : 2] : DATA.none; say(g, m, bed + 56, told, shut ? snug(told, w - 12, 54) : known ? 25 : 21, !known ? 'm' : shut ? 's b' : whole ? 'd b' : 'b', 'middle'); para(g, m, bed + 94, proof, w - 10, snug(proof, w - 10, 20), '', 'middle', 1.2); });
  for (let i = 0; i <= n; i++) pier(g, i * w, 256, bed, 8);
  rule(g, 'bed', 0, bed, 1440, bed); rule(g, 'hair', 0, bed + 134, 1440, bed + 134); say(g, 0, bed + 168, d.note, snug(d.note, 1440, 21), 'b');
});

draw('f-value', 'value', d => (d.start ? `${d.start.name} ${won(d.start.value)}, ` : '') + d.rows.map(r => `${r[0]} ${won(r[1], 1)}`).join(', ') + `, ${d.total} ${amount(d.start && !has(d.start.value) ? null : has(total(d.rows)) || d.start ? total(d.rows) + (d.start ? d.start.value : 0) : null)}`, (g, d) => {
  if (!d.start) { /* 항목마다 문 하나, 오른쪽에 합계. lead.count만큼을 진한 물로 강조한다 */
    const n = d.rows.length, W = 1070, w = W / n, bed = 452, top = 6, tall = 58, y = gauge(d.rows.map(r => r[1]), top + tall + 12, bed), zero = y(0), sum = total(d.rows), full = sum > 0 && d.rows.every(r => has(r[1])), lead = d.lead && d.lead.count < n ? d.lead.count : 0;
    d.rows.forEach(([name, v, c], i) => { const x = i * w + 7, m = i * w + w / 2; raise(g, x, w - 14, v, y, top, tall, won(v), { size: 38, look: i < lead ? 'water' : 'shoal' }); say(g, m, bed + 36, name, snug(name, w - 8, 22), 'b', 'middle'); if (has(c)) { say(g, m, bed + 68, `${d.cost} ${won(c)}`, snug(`${d.cost} ${won(c)}`, w - 6, 20), 'm', 'middle'); if (has(v) && c) say(g, m, bed + 98, `${d.rate} ${(v / c * 100).toFixed(1)}%`, snug(`${d.rate} ${(v / c * 100).toFixed(1)}%`, w - 6, 20), '', 'middle'); } });
    rule(g, 'bed', 0, zero, W, zero); let t = 6; const block = (name, big, more, hot) => { rule(g, 'line', 1116, t, 1440, t); say(g, 1116, t + 36, name, snug(name, 320, 22), 'b'); say(g, 1116, t + 96, big, snug(big, 320, hot ? 60 : 44), hot ? 'd b' : 'b'); if (more) para(g, 1116, t + 134, more, 320, 20, 'm'); t += 194; };
    block(d.total, amount(sum), full ? d.net : ''); if (lead && full) { const part = total(d.rows.slice(0, lead)); block(d.lead.text, amount(part)); block(d.lead.share, Math.round(part / sum * 100) + '%', '', 1); }
    return; }
  const lost = d.start && !has(d.start.value), first = d.start && !lost ? d.start.value : 0, add = total(d.rows), all = lost || (!d.start && add === null) ? null : first + add, move = d.rows.reduce((a, r) => a + Math.abs(r[1] || 0), 0), n = d.rows.length + (d.start ? 2 : 1), w = 1440 / n, bed = 452;
  const steps = []; let run = first; d.rows.forEach(r => { steps.push([run, run += r[1] || 0]); });
  const cut = move > 0 && first >= move * 5 ? first - move : 0, edge = steps.flat().concat(first, all ?? 0).map(v => v - cut), y0 = gauge(edge, 70, bed), y = v => y0(v - cut), zero = cut ? bed : y(0), one = (x, v, name, note) => { if (!has(v)) { say(g, x + w / 2, zero - 18, DATA.none, snug(DATA.none, w - 8, 24), 'b', 'middle'); say(g, x + w / 2, bed + 36, name, snug(name, w - 8, 21), 'b', 'middle'); return; } if (v < 0) flat(g, 'door', x, zero, w, y(v) - zero); else pool(g, x, w, y(v), zero); say(g, x + w / 2, Math.min(y(v), zero) - 18, won(v), snug(won(v), w - 8, 40), 'd b', 'middle'); say(g, x + w / 2, bed + 36, name, snug(name, w - 8, 21), 'b', 'middle'); if (note && zero - y(v) > 130) para(g, x + w / 2, y(v) + 60, note, w - 40, 20, 'w', 'middle'); };
  let at = 0; if (d.start) { one(0, lost ? null : first, d.start.name); at = 1; }
  d.rows.forEach(([name, v, c], i) => { const x = (at + i) * w, m = x + w / 2, [was, now] = steps[i], down = v < 0; flat(g, 'shoal', x, y(Math.min(was, now)), w, Math.max(0, zero - y(Math.min(was, now)))); if (down) { put(g, 'rect', { class: 'mark', x: x + 6, y: y(was), width: w - 12, height: y(now) - y(was) }); rule(g, 'face', x, y(now), x + w, y(now)); } else pool(g, x, w, y(now), y(was));
    say(g, m, y(Math.max(was, now)) - 18, won(v, 1), snug(won(v, 1), w - 8, has(v) ? 32 : 22), down ? 's b' : 'b', 'middle'); if (has(v) && i && !cut && !lost && zero - y(was) > 40) say(g, m, zero - 18, `${DATA.sum} ${won(now)}`, 20, 'd', 'middle');
    say(g, m, bed + 36, name, snug(name, w - 8, 21), 'b', 'middle'); if (has(c)) { say(g, m, bed + 68, `${d.cost} ${won(c)}`, snug(`${d.cost} ${won(c)}`, w - 6, 20), 'm', 'middle'); if (has(v) && c) say(g, m, bed + 98, `${d.rate} ${(v / c * 100).toFixed(1)}%`, snug(`${d.rate} ${(v / c * 100).toFixed(1)}%`, w - 6, 20), '', 'middle'); } });
  const paid = d.rows.filter(r => has(r[1])), cost = paid.length && paid.every(r => has(r[2])) ? paid.reduce((a, r) => a + r[2], 0) : null; one(1440 - w, all, d.total, d.net); if (cost) { say(g, 1440 - w / 2, bed + 68, `${d.cost} ${won(cost)}`, 17, 'm', 'middle'); say(g, 1440 - w / 2, bed + 98, `${d.rate} ${(add / cost * 100).toFixed(1)}%`, 20, '', 'middle'); }
  for (let i = 0; i < n; i++) { const s = steps[i - at], v = s ? Math.max(...s) : i ? all ?? 0 : first; pier(g, i * w, y(v) - 10, bed, 10); }
  rule(g, 'bed', 0, zero, 1440, zero); if (cut) { put(g, 'path', { class: 'line', d: 'M0 ' + (bed - 14) + Array.from({ length: 48 }, (_, i) => `q15 ${i % 2 ? 12 : -12} 30 0`).join('') }); say(g, 0, 24, `${d.cut} ${won(cut)}`, 17, 'm'); }
  if (d.lead && d.lead.count && !d.start && d.rows.length > d.lead.count && all > 0 && d.rows.every(r => has(r[1]))) { const part = total(d.rows.slice(0, d.lead.count)); say(g, 12, 40, `${d.lead.text} ${amount(part)}`, 24, 'd b'); say(g, 12, 70, `${d.lead.share} ${Math.round(part / all * 100)}%`, 20); }
});

draw('f-ready', 'ready', d => d.rows.map(r => `${r[0]} ${d.now} ${amount(r[2], 0, d.unit)}, ${d.goal} ${amount(r[3], 0, d.unit)}`).join(' / '), (g, d) => {
  const n = d.rows.length, w = 1440 / n, bed = 470, full = d.full || Math.max(1, ...d.rows.flatMap(r => r.slice(2)).filter(has)), y = v => bed - (v || 0) / full * 410, f = full / 5, one = level(d.rows.flatMap(r => r.slice(2)));   /* f: 가까운 값을 가르는 기준을 눈금에 맞춘다 */
  d.rows.forEach(([name, note, now, goal, peer], i) => { const x = i * w + 16, r = w - 40, lack = has(goal) && has(now) ? +((goal - now) * (d.better === 'low' ? -1 : 1)).toFixed(6) : null, hot = lack >= d.hot && lack !== null, under = lack === null || goal > now, slim = r < 170;
    flat(g, 'stone', x, y(full), r, bed - y(full)); if (has(now)) pool(g, x, r, y(now), bed);
    if (has(goal)) { rule(g, 'mark', x, y(goal), x + r, y(goal)); say(g, x + 10, Math.max(20, Math.min(bed - 6, y(goal) + (under ? -12 : 24))), `${d.goal} ${one(goal)}`, 19, under ? 's b' : 'w b'); }
    const gapText = lack > 0 ? `${joined(one(lack), d.unit)} ${d.short}` : d.done; if (lack === null) ; else if (lack > .45 * f) say(g, x + r / 2, y(now) - 18, gapText, snug(gapText, r - 16, hot ? 32 : 25), hot ? 's b' : 'b', 'middle'); else say(g, x + 14, y(Math.min(now, goal)) + 74, gapText, snug(gapText, r - 24, 20), 'w b');
    say(g, x + 14, !has(now) ? bed - 20 : now < .7 * f ? Math.min(y(now), bed) - 54 : (under ? y(now) : y(goal) + 12) + 40, `${d.now} ${one(now)}`, snug(has(now) ? d.now + ' 0.0' : `${d.now} ${DATA.none}`, r - 24, has(now) ? 26 : 20), !has(now) || now < .7 * f ? 'b' : 'w b'); if (has(peer) && !slim && (!has(goal) || Math.abs(peer - goal) > .2 * f)) { rule(g, 'line', x + r - 26, y(peer), x + r, y(peer)); say(g, x + r - 32, y(peer) + 6, `${d.peer} ${one(peer)}`, 20, 'm', 'end'); }
    pier(g, x, y(full), bed, 10); pier(g, x + r, y(full), bed, 10); say(g, x, bed + 40, name, snug(name, r + 10, 24), 'b'); para(g, x, bed + 72, note, r + 14, 20, 'm', 'start', 1.35); });
  rule(g, 'bed', 0, bed, 1440, bed); say(g, 0, 32, d.note, 20, 'm');
});

draw('f-tasks', 'tasks', d => d.groups.map(s => `${s.name} ${s.rows.length}, ${amount(total(s.rows))}`).join(', '), (g, d) => {
  const rows = d.groups.flatMap(s => s.rows), all = total(rows), whole = all > 0 && rows.every(r => has(r[1])), one = level(rows.map(r => r[2])), sill = 56, w = (1440 - sill * (d.groups.length - 1)) / rows.length, bed = 430, top = 108, tall = 42, y = gauge(rows.map(r => r[1]), top + tall + 10, bed), zero = y(0); let x = 0;
  d.groups.forEach((s, k) => { const sum = total(s.rows), from = x, hot = s.name === d.key;
    s.rows.forEach(([name, v, ease]) => { const m = x + w / 2; raise(g, x + 4, w - 8, v, y, top, tall, won(v), { size: 27, look: hot ? 'water' : 'shoal' }); if (has(ease) && zero - y(v) > 62) say(g, m, y(v) + 30, one(ease), 21, hot ? 'w b' : 'd b', 'middle'); para(g, m, bed + 32, name, w - 8, 20, '', 'middle', 1.35); x += w; });
    rule(g, 'line', from + 4, 84, x - 4, 84); say(g, from + 4, 28, `${s.name} · ${s.gate}`, snug(`${s.name} · ${s.gate}`, x - from + 40, 20), 'b'); const t = amount(sum) + (whole ? `, ${Math.round(sum / all * 100)}%` : ''); say(g, from + 4, 66, t, snug(t, x - from + 30, hot ? 32 : 26), hot ? 'd b' : 'b');
    if (k < d.groups.length - 1) { rule(g, 'line', x + sill / 2, 14, x + sill / 2, bed + 96); x += sill; } });
  rule(g, 'bed', 0, zero, 1440, zero); say(g, 0, bed + 134, d.note, snug(d.note, 1440, 20), 'm');
});

draw('f-stages', 'stages', d => d.rows.map(r => `${r.name}: ${r.when}, ${r.gate.join(', ')}, ${amount(r.value)}`).join(' / '), (g, d) => {
  const n = d.rows.length, sill = Math.min(220, 660 / n), w = (1440 - sill * n) / n, bed = 474, all = d.rows.reduce((a, r) => a + Math.max(0, r.value), 0), y = gauge([all], 92, bed), tight = n > 4 ? 17 : 20; let x = 0, sum = 0, sure = true;
  /* 투자액은 모든 물이 넉넉히 깊을 때만 물 안에 적는다. 하나라도 얕으면 모두 물 위의 누적 옆에 한 줄로 적는다 */
  const roomy = d.rows.every(r => bed - y(Math.max(0, r.value)) > (wide(r.what, 16) <= w - 36 ? 110 : 130));
  d.rows.forEach(r => { const was = sum, m = x + sill * .92; sum += Math.max(0, r.value); sure = sure && has(r.value); const top = y(sum), deep = y(was) - top;
    flat(g, 'shoal', x, was ? y(was) : bed - 20, m - x, was ? bed - y(was) : 20); flat(g, 'shoal', m, y(was), x + sill + w - m, bed - y(was)); pool(g, m, x + sill + w - m, top, y(was)); lift(g, m, top - 14, bed, 0, 22);
    const deepGate = r.gate.reduce((a, s) => a + 27 + (fold(s, Math.max(100, sill * .92 - 30), tight).length - 1) * tight * 1.3, 13); /* 조건 글이 길면 아래 물에 닿지 않게 올린다 */ const t = Math.max(26, Math.min(y(was) - Math.max(92, deepGate), top + 6)), side = m - 30; say(g, side, t, r.when, snug(r.when, sill * .92 - 34, 21), 's b', 'end'); let low = t + 3; r.gate.forEach((s, k) => { low = para(g, side, low + 27, s, Math.max(100, sill * .92 - 30), tight, k ? '' : 'b', 'end', 1.3); });
    const tx = m + 38, room = w - 36; if (sure) say(g, tx, top - 18, `${DATA.sum} ${won(sum)}`, 22, 'd b'); const shallow = deep < 48; say(g, tx, shallow ? top - (sure ? 48 : 18) : top + 36, `${r.name} ${won(r.value, 1)}`, snug(`${r.name} ${won(r.value, 1)}`, room, shallow ? 24 : 30), shallow ? 'b' : 'w b'); let ly = top + 64; if (deep > 74) { if (wide(r.what, 16) <= room) say(g, tx, ly, r.what, snug(r.what, room, 20), 'w'); else if (deep > 96) ly = para(g, tx, ly - 4, r.what, room, 16, 'w', 'start', 1.25); else say(g, tx, ly, r.what, Math.max(12, room / wide(r.what, 1)), 'w'); } const cost = `${d.add} ${won(r.invest)}`; if (roomy) say(g, tx, ly + 26, cost, 20, 'w'); else { /* 물이 얕으면 투자를 물 위로 뺀다. 누적 글 옆에 자리가 없으면 한 줄 더 올린다 */ const past = sure ? wide(`${DATA.sum} ${won(sum)}`, 22) + 16 : room, beside = wide(cost, 20) <= room - past; say(g, tx + (beside ? past : 0), beside ? top - 18 : top - (shallow ? 78 : 48) + (sure ? 0 : 30 * !shallow), cost, 20, 'b'); }
    x += sill + w; });
  flat(g, 'door', 0, bed, 1440, 76); const t = `${d.base[0]} ${amount(d.base[1])}`; say(g, 24, bed + 47, t, 26, 'w b'); say(g, 60 + wide(t, 26), bed + 46, d.base[2], 20, 'w');
});

draw('f-team', 'team', d => `${d.head} ${amount(total(d.core), 0, d.unit)}, ${d.crew} ${amount(total(d.teams), 0, d.unit)}`, (g, d) => {
  const core = total(d.core), crew = total(d.teams), W = 920, gap = 12, blank = 100, voids = list => list.filter(r => !(r[1] > 0)).length * blank, k = Math.min((W - voids(d.core)) / (core || 1), (W - gap * (d.teams.length - 1) - voids(d.teams)) / (crew || 1)), span = v => v > 0 ? v * k : blank, all = has(d.count) ? d.count : d.count === 'core' ? core : d.count === 'crew' ? crew : has(core) || has(crew) ? core + crew : null, tall = 128, t1 = 150, t2 = 392, card = (x, t, w, name, v, look, ink) => { const told = amount(v, 0, d.unit); if (v > 0) pool(g, x, w, t, t + tall, look); else { flat(g, 'stone', x + 2, t, w - 4, tall); ink = ''; } say(g, x + 12, t + 48, told, snug(told, w - 16, 28), ink + ' b'); para(g, x + 12, t + 80, name, w - 16, 20, ink, 'start', 1.3); };
  flat(g, 'door', 0, 4, W, 74); say(g, 22, 34, d.board[0], 21, 'w b'); say(g, 22, 62, d.board[1], 20, 'w');
  say(g, 0, t1 - 18, `${d.head} ${amount(core, 0, d.unit)}`, 26, 'b'); let x = 0;
  d.core.forEach(([name, v], i) => { card(x, t1, span(v), name, v, 'water', 'w'); if (i) flat(g, 'card', x - 1, t1, 2, tall); x += span(v); }); const edge = x;
  x = 0; d.teams.forEach(([name, v]) => { const w = span(v), m = x + w / 2; if (m + 14 < edge) { flat(g, 'shoal', m - 14, t1 + tall, 28, t2 - t1 - tall); lift(g, m, t1 + tall + 34, t1 + tall + 82, 1, 28); } card(x, t2, w, name, v, 'shoal', 'd'); x += w + gap; });
  say(g, 0, t2 + tall + 40, `${d.crew} ${amount(crew, 0, d.unit)}`, 26, 'b');
  say(g, 1000, 58, amount(all, 0, d.unit), has(all) ? 64 : 40, 'd b'); say(g, 1000, 96, d.note, 20); let y = 160;
  d.duty.forEach(([t, list]) => { rule(g, 'line', 1000, y, 1440, y); say(g, 1000, y + 38, t, 22, 'b'); list.forEach((s, i) => say(g, 1000, y + 76 + i * 34, s, 20)); y += 208; });
});

draw('f-cash', 'cash', d => running(d.years).map((v, i) => `${d.years[i].year} ${DATA.sum} ${amount(v, 1)}`).join(', '), (g, d) => {
  const sums = running(d.years), n = d.years.length, left = Math.max(130, Math.min(220, wide(d.zero, 16) + 26)), w = (1440 - left) / n, bed = 440, y = gauge(sums, 44, bed - 34), zero = y(0);
  sums.forEach((v, i) => { const x = left + i * w; if (has(v)) pool(g, x, w, y(v), bed); say(g, x + w / 2, Math.min(y(v), zero) - 16, won(v, 1), snug(won(v, 1), w - 28, has(v) ? 34 : 22), v < 0 ? 's b' : 'd b', 'middle'); });
  sums.forEach((v, i) => { if (!has(v)) return; const was = i ? sums[i - 1] : 0, top = Math.min(y(v), y(was)) - 16, x = left + i * w; pier(g, x, top, bed, 12); flat(g, 'door', x - 4, top, 8, Math.abs(y(v) - y(was)) + 34); });
  rule(g, 'halo', left, zero, 1440, zero); rule(g, 'mark', 0, zero, 1440, zero); const line = fold(d.zero, left - 20, 16); if (line.length > 1) line.forEach((t, i) => say(g, 0, zero - 14 - (line.length - 1 - i) * 20, t, 16, 's b')); else say(g, 0, zero - 14, d.zero, snug(d.zero, left - 26, 20), 's b'); say(g, 0, zero + 28, DATA.zero, 20, 's b');
  const at = d.cross ? d.years.findIndex(r => r.year === d.cross.key) : -1; if (at >= 0 && has(sums[at]) && zero - y(sums[at]) > 74) { const m = left + (at + .5) * w; say(g, m, y(sums[at]) + 36, d.cross.text, snug(d.cross.text, w - 16, 20), 'w b', 'middle'); say(g, m, y(sums[at]) + 62, d.cross.note, snug(d.cross.note, w - 16, 20), 'w', 'middle'); }
  rule(g, 'bed', 0, bed, 1440, bed); d.rows.forEach((t, k) => say(g, 0, bed + 68 + k * 32, t, 18, k === 2 ? 'b' : 'm'));
  d.years.forEach((r, i) => { const m = left + (i + .5) * w; say(g, m, bed + 34, r.year, 20, 'b', 'middle'); [won(r.into), won(has(r.out) ? -r.out : null), won(flow(r), 1)].forEach((t, k) => say(g, m, bed + 68 + k * 32, t, 19, k === 2 ? 'b' : '', 'middle')); });
  /* 왼쪽 칸의 물이 낮을 때만 위쪽 빈자리에 요약 숫자를 얹는다 */
  const facts = (d.facts || []).slice(0, 3), roof = 42 + facts.length * 56; if (sums.every((v, i) => left + i * w > 600 || Math.min(y(v), zero) - 54 > roof)) { const fx = Math.max(200, ...facts.map(f => wide(f[0], 30) + 24)); facts.forEach(([big, text], i) => { say(g, 0, 42 + i * 56, big, 30, 'b'); say(g, fx, 40 + i * 56, text, 20); }); }
});

draw('f-stress', 'stress', d => `${d.baseName} ${won(d.base)}. ` + d.rows.map(r => `${r[0]}(${r[1]}) ${won(r[2])}`).join(', '), (g, d) => {
  const n = d.rows.length, left = 110, w = (1440 - left) / n, y = gauge([d.base, ...d.rows.flatMap(r => [r[2], r[3]])], 54, 420), zero = y(0), b = y(d.base);
  d.rows.forEach(([name, note, low, high], i) => { const x = left + i * w + 10, r = w - 20, m = x + r / 2;
    flat(g, 'stone', x, 20, r, zero - 20); if (has(high)) { const t = low < 0 ? Math.min(y(high) - 12, zero - 92) : y(high) - 12; flat(g, 'shoal', x, y(high), r, zero - y(high)); rule(g, 'line', x, y(high), x + r, y(high)); say(g, m, has(d.base) && t > b - 26 && t < b + 20 ? b - 16 : t, won(high), 21, 'd b', 'middle'); }
    if (!has(low)) say(g, m, zero - 20, DATA.none, 22, 'b', 'middle'); else if (low < 0) { flat(g, 'door', x, zero, r, y(low) - zero); say(g, m, zero - 52, won(low), 36, 's b', 'middle'); say(g, m, zero - 20, d.alarm, 20, 's b', 'middle'); } else { pool(g, x, r, y(low), zero); if (zero - y(low) > 70) say(g, m, y(low) + 44, won(low), snug(won(low), r - 8, 32), 'w b', 'middle'); else { const t = y(low) - 16; say(g, m, has(d.base) && b > t - 34 && b < t + 8 ? b - 12 : t, won(low), 36, 'b', 'middle'); } }
    pier(g, x, 20, zero, 8); pier(g, x + r, 20, zero, 8); say(g, m, 468, name, snug(name, r + 14, 21), 'b', 'middle'); para(g, m, 498, note, r + 6, 20, 'm', 'middle', 1.3); });
  if (has(d.base)) { rule(g, 'halo', left, b, 1440, b); rule(g, 'mark', 0, b, 1440, b); say(g, 0, b - 12, d.baseName, 20, 's b'); say(g, 0, b + 30, won(d.base), 24, 's b'); } rule(g, 'bed', left, zero, 1440, zero); say(g, 0, 566, d.note, 20, 'b');
});

draw('f-plan', 'plan', d => d.gates.map(r => `${r[1]}: ${r[2].join(', ')}`).join(' / '), (g, d) => {
  /* 시점이 없는 점검은 자리를 정할 수 없어 그리지 않는다 */
  const gates = d.gates.filter(r => has(r[0])), months = d.months || Math.max(1, ...gates.map(r => r[0]), ...d.rows.flatMap(r => r[1].map(s => s[1] || 0))), left = 190, k = (1440 - left - 14) / months, n = d.rows.length, top = 44, h = Math.min(62, 378 / n), end = top + n * h, part = months / d.quarters.length, size = h < 48 ? 16 : 20, ns = even(d.rows.map(r => r[0]), left - 10, 20);
  d.quarters.forEach((t, i) => { const x = left + i * part * k; say(g, x + 6, 24, t, snug(t, part * k - 8, 20), 'b'); rule(g, 'hair', x, 34, x, end); });
  d.rows.forEach(([name, runs], i) => { const y = top + i * h, pad = h / 6; const open = runs.some(r => !has(r[0]) || !has(r[1])); say(g, 0, y + h / 2 + (open ? -2 : 7), name, ns, 'b'); if (open) say(g, 0, y + h / 2 + 17, `${runs.filter(r => !has(r[0]) || !has(r[1])).map(r => r[2])[0]} ${DATA.none}`, 16, 'm'); rule(g, 'hair', 0, y, 1440, y); runs.forEach(([a, b, text, deep]) => { if (!has(a) || !has(b)) return; const x = left + a * k + 1, w = (b - a) * k - 2; flat(g, deep ? 'water' : 'shoal', x, y + pad, w, h - pad * 2); if (deep === 1) flat(g, 'shoal', x, y + h - pad - 6, w, 6); const cuts = [a, ...gates.map(r => r[0]).filter(m => m > a && m < b), b], spot = cuts.findIndex((m, j) => j < cuts.length - 1 && (cuts[j + 1] - m) * k > wide(text, size) + 26); if (spot >= 0) { say(g, left + cuts[spot] * k + 14, y + h / 2 + 5, text, size, deep ? 'w b' : 'd'); return; }
      /* 막대 안에 한 줄로 들어가지 않으면 오른쪽 빈자리, 줄인 글자, 두 줄 순서로 자리를 찾는다 */
      const next = Math.min(1440, ...runs.filter(r => r[0] >= b && r[2] !== text).map(r => left + r[0] * k)), wall = Math.min(next, ...gates.map(r => left + r[0] * k - 6).filter(q => q > x + w + 12)), long = cuts.slice(1).map((m, j) => [(m - cuts[j]) * k, cuts[j]]).sort((p, q) => q[0] - p[0])[0], fit = (long[0] - 22) / wide(text, 1);
      if (x + w + 12 + wide(text, size) <= wall) say(g, x + w + 12, y + h / 2 + 5, text, size, 'd'); else if (fit >= 16) say(g, left + long[1] * k + 10, y + h / 2 + 5, text, Math.min(size, fit), deep ? 'w b' : 'd'); else { const rows = fold(text, long[0] - 18, 16); rows.slice(0, 2).forEach((q, j) => say(g, left + long[1] * k + 10, y + h / 2 + (rows.length > 1 ? (deep === 1 ? -7 : -4) + j * 17 : 5), q, 16, deep ? 'w b' : 'd')); } }); });
  rule(g, 'hair', 0, end, 1440, end); let from = left;
  gates.forEach(([m, when, list]) => { const x = left + m * k, room = Math.min(x - from - 24, 400); flat(g, 'door', x - 5, 34, 10, end - 14); rule(g, 'line', x - 5, end + 20, x - room, end + 20); say(g, x - 14, end + 54, when, snug(when, room, 24), 's b', 'end'); list.forEach((t, j) => say(g, x - 14, end + 84 + j * 28, t, snug(t, room, 20), '', 'end')); from = x; });
  d.note.forEach((t, i) => say(g, 0, end + 54 + i * 29, t, 20, i ? 'm' : 'b'));
});

draw('f-close', 'close', d => d.gates.map(r => `${r[0]}: ${r[1]}, ${r[3]}`).join(' / '), (g, d) => {
  const top = 226, w = 1440 / d.gates.length, fs = even(d.gates.map(r => r[3]), w - 108, 21);
  d.gates.forEach(([name, ask, how, first], i) => { const x = 80 + i * w, r = w - 28; flat(g, 'card', x, top, r, 352); flat(g, 'door', x, top - 12, 12, 438); flat(g, 'door', x + r - 12, top - 12, 12, 438); flat(g, 'door', x, top - 12, r, 14);
    say(g, x + 40, top + 68, name, 44, 'b'); const y = para(g, x + 40, top + 114, ask, r - 70, 24, 'd b', 'start', 1.3); para(g, x + 40, y + 44, how, r - 80, 20); rule(g, 'line', x + 40, top + 290, x + r - 40, top + 290); say(g, x + 40, top + 324, first, fs, 'b'); });
  rule(g, 'face', 0, 652, 1600, 652); const f = 1440 / d.facts.length;
  d.facts.forEach(([name, v], i) => { say(g, 80 + i * f, 716, name, 20, 'w'); say(g, 80 + i * f, 754, v, snug(v, f - 20, 27), 'w b'); });
  boat(g, 1550, 643, .75); say(g, 80, 838, d.note, 17, 'w');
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


