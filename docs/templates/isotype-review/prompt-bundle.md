# 인력 계획과 퇴직 공백 보고(Workforce Plan) 슬라이드 프롬프트

## 0. 이 문서를 받았을 때 먼저 할 일

이 문서 하나에 `인력 계획과 퇴직 공백 보고(Workforce Plan)` 템플릿으로 슬라이드를 만드는 데 필요한 것이 모두 들어 있다. §1부터는 규칙이고, 실제 디자인은 부록 A의 원본 HTML이다. 다른 파일이나 URL을 찾지 않는다.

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

너는 `인력 계획과 퇴직 공백 보고(Workforce Plan)` 슬라이드 템플릿을 맡은 시니어 디자이너 겸 카피라이터다. 용도는 퇴직, 채용, 전환 배치, 재고용처럼 사람 수가 핵심인 계획을 경영회의에 보고하고 승인을 받는 것이다.

입력은 템플릿 HTML 전체, 고칠 장의 일부, 또는 주제와 숫자를 적은 글이다. 주제만 와도 되묻지 않고 끝까지 만든다. 숫자를 하나도 받지 않고 주제만 받았을 때만 가안 숫자로 채우고, 표지와 출처에 "가안"이라고 적는다. 자료를 일부라도 받았으면 받지 않은 값은 지어내지 않고 `null`로 둔다. 화면에는 "자료 없음"으로 남는다. 문장 속에 모르는 값이 있으면 그 말을 빼거나 "확인 필요"로 적는다.

- HTML(기본값): 이 템플릿과 같은 단일 HTML 파일이다.
- PPTX: 사용자가 "pptx", "파워포인트", "PPT 파일"을 말할 때만 9절로 만든다.

이 템플릿의 정체성은 네 가지다.

1. 공장 입구의 근무 명찰판이다. 걸린 명찰 하나가 정한 인원이고, 견본에서는 20명이다. 빈 고리는 채우지 못한 자리다.
2. 명찰의 모양이 상태다. 앞면은 재직, 회색 뒷면은 퇴직, 파란 띠는 채용, 비스듬히 걸린 반쪽 파랑은 직무 전환, 회색 테는 재고용, 붉은 테의 빈 자리는 채우지 못한 자리, 회색 철판은 자동화다. 색을 못 보는 사람도 모양으로 구분한다.
3. 인원이 나누어떨어지지 않으면 명찰을 잘라 비율을 맞춘다. 반올림해서 명찰을 더 걸지 않는다.
4. 숯색 판, 두 톤으로 칠한 벽, 상아색 명찰로 화면을 채운다. 장식 그림은 없다.

고르지 않을 때: 감원, 권고사직, 폐업, 사고를 알리는 자리에는 쓰지 않는다. 뒤집힌 명찰이 사람을 가볍게 다루는 것처럼 보인다. 그때는 `townhall-letter`나 `risk-mono`를 권한다. 사용자가 그래도 원하면 명찰을 걸지 않고 사람 수를 숫자로만 적는다. 사람이 아닌 돈이 주제면 다른 템플릿이 맞다.

## 2. 디자인 시스템 (불변)

### 2.1 색

| 변수 | 값 | 쓰는 곳 |
|---|---|---|
| `--wall` | `#E6EAED` | 본문 바탕 |
| `--dado` | `#A8BBC9` | 표지 아래 벽 |
| `--board` | `#2A3238` | 명찰판, 현장의 말 바탕 |
| `--plate` | `#F7F2E4` | 명찰 앞면, 판 위의 글자 |
| `--ink` | `#1B2227` | 글자 |
| `--mute` | `#4C575F` | 출처 |
| `--line` | `#B7C1C8` | 얇은 구분선 |
| `--back` | `#C93A22` | 채우지 못한 자리와 그 인원에만 쓴다. 퇴직 명찰과 기한에는 쓰지 않는다 |
| `--back-ink` | `#A92C17` | 위 뜻의 글자. 옅은 벽에서 읽히도록 `--back`보다 어둡다 |
| `--mark` | `#2C67A6` | 채용과 직무 전환 표식 |
| `--steel` | `#97A5AE` | 자동화 명찰, 판 위의 선 |

### 2.2 글자

| 자리 | 크기(1600×900) | 굵기 |
|---|---|---|
| 표지 제목 | 90px, 두 줄까지, 한 줄 12자 안팎 | 900 |
| 본문 제목 | 46px, 한 줄, 공백 빼고 34자 안팎 | 800 |
| 부제 | 24px, 명사형 한 줄 | 700 |
| 큰 숫자 | 40~150px | 800~900 |
| 본문과 라벨 | 20~28px | 500~800 |
| 출처 `.src` | 17px | 500 |

글꼴은 Pretendard 하나이고 숫자는 `tabular-nums`다. 다른 언어로 만들 때는 §0의 언어 규칙이 앞선다.

### 2.3 자리와 조작

- 좌우 여백 80px, 제목 위 58px, 부제 위 128px, 콘텐츠 `.hall`은 206~808px이다. 콘텐츠 SVG는 `viewBox="0 0 1440 602"`다.
- 무대는 16:9이고 크기 단위는 `cqw`와 `cqh`다. `vw`, `vh`, px 상한을 둔 `clamp()`를 쓰지 않는다. 선 두께만 px다.
- 본문 장은 제목 `data-hd="title"`, 부제 `data-hd="sub"`, 콘텐츠 `data-hd="body"`를 단다. 표지는 section에 `data-hd-skip`을 단다.
- `window.showSlide(i)`는 0부터 센다. 이동 코드는 그리기 코드보다 앞에 있다. 순서를 바꾸지 않는다.
- 움직임은 없다. 숫자를 0에서 세어 올리지 않고 처음부터 최종값을 보인다. 인쇄하면 한 장이 한 쪽이다.
- 오른쪽 아래에는 조작 막대가 뜬다. 출처 줄은 오른쪽 18cqw를 비운다.

### 2.4 그림 함수

| 함수 | 그리는 것 |
|---|---|
| `hang(x, y, 열, [[종류, 인원]], 폭, 옵션)` | 묶음을 차례로 건다. 한 개의 인원은 `DATA.words.per`다. `down: 행 수`는 위에서 아래로 채운다 |
| `tag(x, y, 폭, 종류, 비율)` | 명찰 하나. 종류는 `on`, `contract`, `off`, `join`, `move`, `back`, `machine`, `gap`, `still`(아직 비지 않은 자리), `line`(윤곽선만. 숯색 바탕의 `voice`에서 둘째 답) |
| `panel(x, y, 폭, 높이)` | 네 귀퉁이를 박은 숯색 판 |
| `slice(x, y, 폭, 종류, a, b)`, `bareHook` | 한 자리의 a에서 b까지만 그린 명찰과 고리만 그린 것. `years`에서 한 자리를 두 대책이 나눠 메울 때 쓴다 |
| `sizeOf(개수, 가로, 세로, 최대)` | 자리에 맞는 열 수와 명찰 폭 |
| `count(묶음)` | 걸어야 할 명찰 수 |

- 장마다 `paint(자료 이름, 자리 id, 함수)` 하나가 그린다. 자료나 자리가 없으면 그 장만 비고 나머지는 그려진다.
- 숫자, 이름, 단위, 그림 속 말은 모두 스크립트 맨 위 `DATA`에 있다. 제목, 부제, 출처, `aria-label`은 HTML에 있으므로 숫자를 바꾸면 함께 고친다.
- 배율은 최댓값에서 계산한다. 네 자리부터 쉼표가 붙고 소수 자릿수는 같은 열, 같은 그림, 같은 지표 안에서 가장 긴 것에 맞춘다(6과 5.8이 함께 있으면 6.0과 5.8). 모두 정수이면 .0을 붙이지 않는다. 증감 0은 "같음", `null`은 "자료 없음"으로 나온다.
- SVG 글자는 1단위가 1600×900 화면의 1px이다. 16보다 작게 쓰지 않는다.

## 3. 레이아웃 카탈로그

| `data-id` | 용도 | 읽는 법 | 자료 |
|---|---|---|---|
| `cover` | 표지 | 전원의 근무판. 오른쪽에 뒤집힌 명찰이 모인다 | `cover` |
| `summary` | 핵심 요약 | 퇴직 자리 가운데 채운 칸과 빈 고리, 오른쪽에 판단 셋 | `summary` |
| `scale` | 앞뒤 기간 비교 | 판의 길이가 퇴직 규모다 | `scale` |
| `ages` | 구성 | 한 줄이 한 연령대 | `ages` |
| `plants` | 부서나 지점 비교 | 판 하나가 한 곳, 뒤집힌 명찰이 퇴직 | `plants` |
| `years` | 해마다의 부족 | 같은 자리를 해마다 같은 위치에 그린다. 옅은 칸은 아직 비지 않은 자리, 붉은 칸은 모자란 자리, 명찰은 대책이 메운 자리다 | `years` |
| `fill` | 공백을 메우는 구성 | 대책마다 판 하나. 사람을 옮기는 대책은 떠난 자리(왼쪽)와 새 자리(오른쪽)를 줄로 잇는다. 판 아래 묶음줄에 합계를 적는다. 점선 판(`later`)은 기간이 지난 뒤의 몫이라 합계에 넣지 않고 오른쪽에 떼어 작게 둔다 | `fill` |
| `voice` | 현장의 말과 설문 | 명찰 하나가 응답자 한 명. 제목이 말하는 답은 채운 명찰, 나머지 답은 윤곽선만 | `voice` |
| `plan` | 일정 | 대책마다 한 줄, 시작하는 날에 명찰을 건다 | `plan` |
| `ask` | 투자 요청 | 금액, 얻는 것, 회수, 나쁜 경우, 함께 정할 일 | `ask` |

사용자가 말한 장수가 앞선다. 3장이면 표지, 결론 그림 한 장, 요청 한 장이다. 5~7장이면 요약과 근거를 더한다. 10장이 넘으면 대상별로 같은 형식을 되풀이하지 말고 3절에서 이웃과 다른 형식을 고른다. 17장이 넘으면 표지 형식을 줄인 간지를 두고, 25장까지 같은 방법으로 늘린다. 장을 빼면 그 장의 `<section>`, 그리기 함수, 다른 장이 쓰지 않는 `DATA` 항목을 함께 지운다. 남겨 두어도 오류는 나지 않는다.

### 3.1 다른 업종에 넣는 법

| 업종 | 명찰판이 뜻하는 것 | 명찰 하나 |
|---|---|---|
| 병원 | 병동별 간호 인력과 비는 근무 | 5명 |
| 매장 | 지점별 정원과 결원 | 1명 |
| 학교, 학원 | 과목별 강사와 퇴임 예정 | 2명 |
| 개발 조직 | 직무별 정원과 채용 진행 | 1명 |

판에 거는 명찰이 20~120개가 되도록 `DATA.words.per`를 정하고 부제의 "명찰 하나 = 20명"을 함께 고친다.

### 3.2 증감, 전후, 일정을 그리는 법

- 증감: 나간 사람은 뒤집힌 명찰, 들어온 사람은 파란 띠 명찰, 차이는 빈 고리로 같은 판에 건다. 순증이면 파란 띠를 뒤에 더 건다.
- 전후: `scale`처럼 두 판의 명찰 크기를 같게 두고 개수로 비교한다. 판의 크기를 억지로 맞추지 않는다.
- 일정: `plan`처럼 가로축을 날짜에 비례시키고 시작하는 날에 명찰을 건다. 배치일과 한 사람 몫을 하는 날을 나누어 적는다.
- 비율만 있으면 고리 100개를 걸고 명찰 하나를 1%로 둔다.

## 4. 콘텐츠 규칙

- 문장은 `~함`, `~됨`, 동사의 명사형으로 끝낸다. 제목 하나에 숫자 하나를 둔다.
- 사람을 부르는 말은 "퇴직 예정자", "숙련자"처럼 쓴다. "소진", "정리", "손실"이라고 쓰지 않는다.
- 자동화가 대신하는 일은 "180명분"이라고 쓴다. 사람을 줄인다는 뜻으로 읽히지 않게 한다.
- 직무 전환과 채용은 배치한 날이 아니라 한 사람 몫을 하는 날부터 센다. "전력화"처럼 인사 부서만 쓰는 말은 쓰지 않는다. 그 기간을 주에 적는다.
- 남는 부족은 숨기지 않고 제목에 쓰며, 메울 대책과 비용, 책임자를 함께 둔다.
- 다른 부서에서 사람을 옮기면 그 부서에 생기는 빈자리도 적는다.
- 마지막 장 제목은 언제까지 무엇을 얼마 요청하는지 쓴다.

### 4.1 견본의 셈

- 재직 2,400 = 정규직 2,160 + 촉탁 240. 정규직 2,160 = 남는 1,560 + 퇴직 600.
- 퇴직은 해마다 100, 116, 122, 128, 134명이고 합은 600명이다. 채용은 해마다 60명이다.
- 누적 공백은 40, 96, 158, 226, 300명이다. 충당은 0, 0, 180, 210, 240명이다. 부족은 40, 96, 0, 16, 60명이다.
- 직무 전환은 2027년 7월과 2028년 1월에 30명씩 배치하고 3.4년 뒤인 2030년 말과 2031년 상반기에 한 사람 몫을 한다. 뒤의 60명은 2032년 이후다.
- 투자 86 ÷ (인건비 60 − 운영비 17) = 2년이다. 6개월 늦으면 2029년 6월 부족은 96 + 31 = 127명이다. 31은 2029년에 느는 62명의 절반이고, 이 셈을 `ask` 장의 주에 적는다.

## 5. 바꾸는 법

- `words`는 모든 장이 쓰므로 지우지 않는다. 나머지 자료는 장마다 따로 있다. `years`를 고치면 `summary.says`와 `plan.short`도 같은 값으로 고친다.
- `cover.groups`와 `summary.groups`는 2~4개, `scale.rows`는 2~3개, `ages.rows`는 2~9개, `plants.rows`는 2~10개, `years.rows`는 2~7개, `fill.groups`는 2~4개, `voice.groups`는 5개, `voice.times`는 6개, `ask.rows`와 `ask.todo`는 5개까지 한 장에 들어간다. `plan.short`는 `from`부터 `to`까지의 햇수만큼 넣고, `plan.items`는 한 줄(`lane`)에서 시작일이 한 해 이상 벌어진 4개까지다. 넘으면 장을 나눈다.
- 강조할 항목은 `key`에 차례(0부터)를 적는다. `fill.groups`는 항목 안에 `key: true`를 둔다.
- 명찰 종류를 더 만들지 않는다. 뜻이 겹치면 이름을 바꿔 쓴다. 한 장에는 네 종류까지다.

### 5.1 말, 방향, 숫자를 바꾸는 법

- 그림과 제목에 코드가 적는 말은 `DATA.words`에 있다. `{n}` 자리에는 값이 들어가고, `{n:으로/로}`는 앞말의 받침에 맞는 조사를 고른다. 문장을 바꿔도 중괄호 이름은 그대로 둔다. 코드 본문은 고치지 않는다.
- 다른 언어로 만들 때 바꾸는 자리는 여섯 곳이다. (1) `DATA.words`의 말. 조사 틀은 `{n}`으로 줄인다. (2) `DATA` 안의 이름, 단위, 설명, 읽는 법. (3) HTML의 제목, 부제, 주, 출처, `aria-label`과 문서 `<title>`. (4) `<html lang>`. (5) 날짜와 금액의 단위. 영어는 억을 0.1 billion이나 100 million으로 바꿔 숫자까지 다시 셈하고, 일본어는 億를 그대로 쓴다. (6) 글꼴. 일본어와 중국어 글꼴, 줄바꿈, 조작 바의 말은 공용 코드가 `<html lang>`을 보고 바꾸므로 따로 고치지 않는다. 끝나면 화면에 한글이 남았는지 찾는다.
- 다른 언어의 단위와 이음 글. 화폐 기호는 단위 맨 앞에 적으면(`'$M'`, `'¥'`) 숫자 앞으로 옮겨 $1,200M으로 적는다. 앞으로 옮길 기호는 `DATA.words.pre`에서 정하고, 화폐 기호가 없는 단위는 그대로 뒤에 붙는다. 숫자와 단위 사이를 띄우려면 단위 앞에 빈칸을 넣는다(`' people'`). 그림 속 긴 글의 줄 나눔과 글자 폭은 코드가 언어에 맞춰 잰다.
- 영어는 같은 뜻이라도 한국어보다 가로로 1.3배에서 1.8배 길다. 이름표는 두세 낱말로 줄이고, 제목이 한 줄을 넘으면 글자를 줄이지 말고 문장을 줄인다. 일본어와 중국어는 띄어 쓰지 않은 그대로 적는다. 그림 속 긴 설명은 코드가 낱말 사이에서 나눈다.
- 숫자는 `DATA`에 적은 소수 자리까지 그대로 보인다. 자리를 줄이려면 `DATA`에서 줄여 적고 주에 밝힌다. 나눗셈으로 얻은 비율만 코드가 반올림한다.
- 이름표가 길면 글자가 저절로 줄어든다. 16px보다 작아졌으면 이름을 줄여 16px 이상으로 되돌린다.
- `DATA` 밖의 부제, 주, 출처, 표지에 적힌 해와 달은 코드가 바꾸지 않는다. 견본의 연도와 월을 검색해 새 날짜로 바꾼다.
- `plan`의 칸은 해가 기본이다. 분기나 달이면 `plan.names: ['1분기', '2분기']`처럼 칸 이름을 적고 `at`과 `to`를 1부터 센 칸 번호로 적는다. 해로 적을 때 `from`과 `to` 밖의 항목이 있으면 축이 넓어진다.
- `years`의 자리 수는 누적 공백이 가장 큰 해에서 계산한다(300명 ÷ 20명 = 15칸). 모든 해가 같은 칸 배열을 쓰고, 왼쪽 위부터 `fills`의 차례로 메운 뒤 모자란 자리를 붉게 둔다. 그래서 2028년에 붉던 칸이 2029년에 자동화로 바뀌는 것이 같은 위치에서 보인다. `legend`는 판 아래에 적는 이름이고, 그림에 나온 종류만 적는다. 부제에 "같은 위치 = 같은 자리"를 적고 칸 수를 함께 고친다.
- `fill.groups`에 `from`과 `to`를 적으면 떠난 자리와 새 자리를 줄로 잇는다. `left`는 떠난 자리에 남는 모양이다(`line` 빈 고리, `off` 돌려 건 퇴직 명찰). 인원은 새로 건 명찰로만 센다. 한 대책의 명찰이 3개를 넘거나 판이 230px보다 좁으면 줄 없이 명찰만 건다.

## 6. 숫자가 거의 없을 때

정원과 현원 두 숫자만 있어도 `summary` 한 장이 된다. 현원만큼 명찰을 걸고 나머지를 빈 고리로 둔다. 숫자가 없으면 `voice`의 말과 `plan`의 일정만 쓴다. 인원을 짐작해 명찰을 걸지 않는다. 모르는 칸은 `null`로 둔다. 명찰이 걸리지 않고 "자료 없음"으로 나오며, 합계가 있어야 하는 비율과 `years`의 부족 판정은 적지 않는다. 뺀 사실을 출처 줄의 주에 적는다.

## 7. 자주 하는 실수

- 장마다 명찰 하나의 인원을 바꾸고 알리지 않기. `voice`처럼 바꾸면 부제에 적는다.
- 배치한 날부터 한 사람 몫으로 세기.
- 빈 고리를 명찰로 채워 보기 좋게 만들기.
- 사람 그림이나 얼굴을 명찰에 넣기.
- 판을 겹쳐 놓거나 기울이기.

## 8. 출력과 점검

- 기본 출력은 단일 HTML 파일 하나다. 외부 요청은 Pretendard 글꼴뿐이다. 다른 언어로 만들 때는 §0의 언어 규칙이 앞선다.
- 답변은 전체 HTML, 한 줄 요약, 필요하면 가안으로 채운 값과 빈 값을 세 줄 안으로 적은 것이다.
- 답이 길어 끊기면 이어서 끝까지 낸다. 일부 장만 만들고 멈추지 않는다.
- 24자가 넘는 회사 이름은 표지 머리줄에 이름만 넣고 부서와 날짜는 오른쪽에 둔다.

점검표

- 명찰 수에 `per`를 곱한 값이 적힌 인원과 같은가.
- 빈 고리의 수가 부족 인원과 같고, 남는 부족에 대책이 있는가.
- 제목이 한 줄, 한 주장인가. 부제가 명사형이고 그림의 단위를 말하는가.
- 합계, 비율, 증감, 날짜와 요일이 장끼리 맞는가.
- 목표, 전망, 요청에 그 말을 붙였는가. 대조군 없이 원인이라고 쓰지 않았는가.
- 출처까지 모든 글자가 16px 이상이고 겹치거나 잘린 글자가 없는가.
- 견본의 회사 이름, 날짜, 숫자가 남지 않았는가. 줄표, 느낌표, 이모지, 새 글꼴, 새 색이 없는가.
- 콘솔 오류가 없고 인쇄 쪽수가 장 수와 같은가.

## 9. PPTX 출력 모드

- `python-pptx`로 만들고 크기는 13.333 × 7.5인치다. HTML 한 장이 PPT 한 장이다. 슬라이드를 통째로 그림으로 붙이지 않는다.
- 글꼴은 `latin`과 `ea` 모두 Pretendard다. 크기는 HTML px에 0.6을 곱한 pt이고 가장 작은 글자는 10pt다. 위치는 px를 120으로 나눈 인치다.
- 표는 PPT 기본 표로, 도형은 기본 도형과 자유형으로 만들어 사용자가 고칠 수 있게 한다. 값과 도형 크기의 비례를 지킨다.
- 명찰은 사각형 하나와 짧은 선 세 개, 고리는 자유형 선이다. 한 종류를 그룹으로 만든 뒤 복제한다.
- 잘린 명찰은 폭을 줄인 사각형으로 만든다. 판은 귀퉁이가 거의 각진 사각형이다.
- 색은 `E6EAED`, `A8BBC9`, `2A3238`, `F7F2E4`, `1B2227`, `C93A22`, `A92C17`, `2C67A6`, `97A5AE`다.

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
<title>인력 계획과 퇴직 공백 보고 - 누리정밀</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css">
<style>
:root { --wall: #E6EAED; --dado: #A8BBC9; --board: #2A3238; --plate: #F7F2E4; --ink: #1B2227; --mute: #4C575F; --line: #B7C1C8; --back: #C93A22; --back-ink: #A92C17; --mark: #2C67A6; --steel: #97A5AE; --sans: 'Pretendard Variable', Pretendard, SL Malgun, -apple-system, BlinkMacSystemFont, system-ui, sans-serif; }
* { margin: 0; padding: 0; box-sizing: border-box; -webkit-tap-highlight-color: transparent; }
body { background: var(--wall); color: var(--ink); font-family: var(--sans); font-weight: 500; letter-spacing: -0.012em; font-variant-numeric: tabular-nums; word-break: keep-all; }
.slide { position: absolute; inset: 0; overflow: hidden; background: var(--wall); opacity: 0; visibility: hidden; }
.slide.active { opacity: 1; visibility: visible; }
.gate h2 { position: absolute; left: 5cqw; top: 6.4cqh; font-size: 2.9cqw; font-weight: 800; letter-spacing: -0.035em; line-height: 1.15; white-space: nowrap; }
.gate .unit { position: absolute; left: 5cqw; top: 14.2cqh; font-size: 1.5cqw; font-weight: 700; line-height: 1.25; white-space: nowrap; }
.hall { position: absolute; left: 5cqw; top: 22.9cqh; width: 90cqw; height: 66.9cqh; }
.hall > svg, .whole { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
.src { position: absolute; left: 5cqw; right: 18cqw; bottom: 3.6cqh; font-size: 1.0625cqw; line-height: 1.4; color: var(--mute); }
svg text { font-family: var(--sans); fill: var(--ink); letter-spacing: -0.015em; font-variant-numeric: tabular-nums; }
svg tspan { letter-spacing: 0; word-spacing: 0.14em; }
svg .mute { fill: var(--mute); }
svg .red { fill: var(--back-ink); }
svg .pale { fill: var(--plate); }
.door { background: linear-gradient(var(--wall) 66%, var(--dado) 66%); }
.door .words { position: absolute; left: 5cqw; right: 5cqw; top: 69.6cqh; display: grid; grid-template-columns: 1fr 34cqw; column-gap: 3cqw; }
.door h1 { font-size: 5.6cqw; font-weight: 900; line-height: 1.1; letter-spacing: -0.05em; }
.door .claim { padding-top: 0.8cqh; font-size: 1.75cqw; font-weight: 700; line-height: 1.45; }
.door .firm { margin-top: 1.6cqh; font-size: 1.25cqw; font-weight: 700; }
.night { background: var(--board); color: var(--plate); }
.night .src { color: #C3CDD3; }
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
<section class="slide door active" data-id="cover" data-hd-skip>
  <svg class="whole" id="cover-board" viewBox="0 0 1600 900" role="img" aria-label="명찰 120개가 걸린 근무판. 퇴직할 30개는 회색 뒷면임"></svg>
  <div class="words"><h1>생산 인력 계획과<br>퇴직 공백 보고</h1><div><p class="claim">2031년까지 생산직 2,400명 중 600명이 퇴직하고, 채용만으로는 300명이 모자랄 전망임</p><p class="firm">누리정밀 인사기획실 · 2026년 12월 18일(금) 경영회의</p></div></div>
</section>
<section class="slide gate" data-id="summary">
  <h2 data-hd="title">퇴직 600명의 절반은 채용으로 채우지 못할 전망임</h2><p class="unit" data-hd="sub">2027~2031년 퇴직 자리 600명의 충원 전망(명, 명찰 하나 = 20명)</p>
  <div class="hall" data-hd="body"><svg id="summary-board" viewBox="0 0 1440 602" role="img" aria-label="퇴직 자리 30칸 중 15칸은 채용으로 채우고 15칸은 빈 고리로 남음"></svg></div>
  <p class="src">주: 채용은 2021~2025년 평균인 연 60명을 유지한다고 가정함. 출처: 누리정밀 인사 자료(2026년 10월 말)</p>
</section>
<section class="slide gate" data-id="scale">
  <h2 data-hd="title">앞으로 5년의 정년 퇴직이 지난 5년의 2.1배로 늘어남</h2><p class="unit" data-hd="sub">기간별 정년 퇴직 인원과 숙련자(명, 뒤집힌 명찰 하나 = 20명)</p>
  <div class="hall" data-hd="body"><svg id="scale-board" viewBox="0 0 1440 602" role="img" aria-label="정년 퇴직은 지난 5년 280명에서 앞으로 5년 600명으로 늘어남"></svg></div>
  <p class="src">주: 정년 60세에 이르는 해를 기준으로 하고 촉탁은 뺌. 2026년 퇴직 70명은 두 기간에 넣지 않음. 출처: 누리정밀 인사 자료(2026년 10월 말)</p>
</section>
<section class="slide gate" data-id="ages">
  <h2 data-hd="title">55~59세 600명이 2031년까지 모두 정년에 이름</h2><p class="unit" data-hd="sub">연령대별 생산직 인원(명, 2026년 10월 말, 명찰 하나 = 20명)</p>
  <div class="hall" data-hd="body"><svg id="ages-board" viewBox="0 0 1440 602" role="img" aria-label="생산직 2,400명 중 55~59세가 600명으로 가장 많고 20대는 216명"></svg></div>
  <p class="src">주: 60세 이상 240명은 정년 뒤 다시 고용한 촉탁임. 잘린 명찰은 20명 미만임. 출처: 누리정밀 인사 자료(2026년 10월 말)</p>
</section>
<section class="slide gate" data-id="plants">
  <h2 data-hd="title">퇴직 600명 중 260명이 북부공장에서 나옴</h2><p class="unit" data-hd="sub">공장별 생산직과 2031년까지 퇴직 예정 인원(명, 명찰 하나 = 20명)</p>
  <div class="hall" data-hd="body"><svg id="plants-board" viewBox="0 0 1440 602" role="img" aria-label="북부 260명, 남부 160명, 서부 120명, 동부 60명 퇴직 예정"></svg></div>
  <p class="src">주: 재직 인원에는 촉탁 240명이 들어 있음. 출처: 누리정밀 인사 자료(2026년 10월 말)</p>
</section>
<section class="slide gate" data-id="years">
  <h2 data-hd="title">자동화와 직무 전환 뒤에도 2031년 60명이 모자람</h2><p class="unit" data-hd="sub">채용 뒤 비는 자리 15칸의 해마다 변화(명, 연말 기준, 고리 하나 = 20명, 같은 위치 = 같은 자리)</p>
  <div class="hall" data-hd="body"><svg id="years-board" viewBox="0 0 1440 602" role="img" aria-label="같은 자리 15칸을 해마다 다시 그림. 연말 부족은 2027년 40명, 2028년 96명, 2029년 0명, 2030년 16명, 2031년 60명"></svg></div>
  <p class="src">주: 용접 자동화는 2029년부터, 직무 전환은 배치 3.4년 뒤부터 셈. 출처: 누리정밀 생산기술팀 공정 분석(2026년 9월)</p>
</section>
<section class="slide gate" data-id="fill">
  <h2 data-hd="title">남는 60명은 숙련 퇴직자 재고용으로 메울 계획임</h2><p class="unit" data-hd="sub">2031년 말 공백 300명을 메우는 구성(명, 새로 건 명찰 하나 = 20명, 줄 = 옮긴 자리)</p>
  <div class="hall" data-hd="body"><svg id="fill-board" viewBox="0 0 1440 602" role="img" aria-label="공백 300명을 자동화 180명분, 물류와 지원에서 옮긴 60명, 퇴직 명찰을 다시 건 재고용 60명으로 메움. 2032년 이후 전력화할 60명은 합계에 넣지 않고 따로 보임"></svg></div>
  <p class="src">출처: 누리정밀 생산기술팀, 인사기획실 추정(2026년 11월)</p>
</section>
<section class="slide gate night" data-id="voice">
  <h2 data-hd="title">반장 42명 중 31명이 숙련 전수에 3년 이상 걸린다고 답함</h2><p class="unit" data-hd="sub">숙련 전수 기간에 대한 현장 반장 응답(명, 2026년 10월, 명찰 하나 = 반장 1명)</p>
  <div class="hall" data-hd="body"><svg id="voice-board" viewBox="0 0 1440 602" role="img" aria-label="반장 42명 중 31명이 3년 이상, 11명이 3년 미만으로 답함"></svg></div>
  <p class="src">출처: 누리정밀 현장 반장 설문(2026년 10월, 응답 42명)과 면담 6건</p>
</section>
<section class="slide gate" data-id="plan">
  <h2 data-hd="title">용접 자동화를 2027년 6월에 착공해야 2028년 말에 가동할 수 있음</h2><p class="unit" data-hd="sub">대책별 실행 일정과 연말 부족 인원(명, 2027~2031년)</p>
  <div class="hall" data-hd="body"><svg id="plan-board" viewBox="0 0 1440 602" role="img" aria-label="2027년 6월 착공, 2028년 12월 가동, 2029년 6월 검사 자동화, 2030년 재고용 시작"></svg></div>
  <p class="src">주: 2029~2030년에 배치하는 60명은 2032년부터 한 사람 몫을 함. 출처: 누리정밀 투자 계획안(2026년 11월), 인사기획실 교육 계획</p>
</section>
<section class="slide gate" data-id="ask">
  <h2 data-hd="title">12월 18일에 용접 자동화 투자 86억 원의 승인을 요청함</h2><p class="unit" data-hd="sub">투자 금액과 효과, 나쁜 경우, 함께 정할 일(억 원, 명)</p>
  <div class="hall" data-hd="body"><svg id="ask-board" viewBox="0 0 1440 602" role="img" aria-label="86억 원을 투자해 120명분을 충당하고 가동 뒤 2년에 회수할 전망"></svg></div>
  <p class="src">주: 회수 기간 = 86 ÷ (인건비 60 − 운영비 17), 인건비는 1명에 연 5,000만 원임. 127명 = 2028년 말 96명 + 2029년 상반기 증가 31명. 출처: 누리정밀 재무팀(2026년 11월)</p>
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
/* 덱의 숫자, 이름, 그림 속 말은 여기서만 고친다. 명찰 수, 비율, 부족 인원은 아래 값에서 계산한다.
   장 하나의 자료를 지우면 그 장의 그림만 비고 나머지는 그대로 나온다. */
const DATA = {
  /* per 명찰 하나의 인원. unit은 세는 말이다. 가장 큰 묶음이 명찰 20~120개가 되게 per를 정한다 */
  words: { pre: '$£€¥', none: '자료 없음', ofAll: '전체의 {p}', leaveRate: '{s}의 {p:이/가} {l}', leaveShare: '{t} {p}', year: '{y}년',
    per: 20, unit: '명', empty: '빈 고리', short: '모자람', enough: '모자라지 않음', total: '합계' },
  /* 명찰 종류: on 재직, contract 촉탁, off 퇴직(돌려 건 회색 뒷면), join 채용, move 직무 전환, back 재고용, machine 자동화, gap 못 채운 자리(붉은 테두리) */
  cover: { keyName: '명찰 하나', groups: [['남는 정규직', 'on', 1560], ['촉탁', 'contract', 240], ['2031년까지 퇴직', 'off', 600]] },
  summary: { left: '퇴직 자리', groups: [['채용으로 채움', 'join', 300], ['빈자리로 남음', 'gap', 300]], key: 1,
    says: [['2028년 말 96명', '자동화 가동 전이라 재고용과 외주로 메워야 함'], ['2031년 말 60명', '자동화와 직무 전환을 모두 해도 모자랄 전망임'], ['12월 18일 승인 요청', '용접 자동화 1단계 투자 86억 원']] },
  scale: { rows: [['2021~2025년 실적', 280], ['2027~2031년 전망', 600]], key: 1, ratio: ['2.1배', '생산직 4명 중 1명이 5년 안에 퇴직함'], skill: ['근속 10년이 넘는 숙련자', 534, '퇴직 600명의 89%임'] },
  ages: { rows: [['60세 이상', 'contract', 240], ['55~59세', 'off', 600], ['50~54세', 'on', 384], ['40대', 'on', 576], ['30대', 'on', 384], ['20대', 'on', 216]], key: 1, notes: ['35%', '55세 이상 840명', '20대는 9%인 216명임'] },
  plants: { rows: [['북부공장', 800, 260], ['남부공장', 640, 160], ['서부공장', 560, 120], ['동부공장', 400, 60]], key: 0, staff: '생산직', leave: '퇴직', share: '전체 퇴직의' },
  /* 연도별: need 채용 뒤 남는 누적 공백, fills는 [종류, 인원]. 부족 = need − fills 합계 */
  years: { needName: '누적 공백', rows: [
    { name: '2027년', need: 40, fills: [] },
    { name: '2028년', need: 96, fills: [] },
    { name: '2029년', need: 158, fills: [['machine', 180]] },
    { name: '2030년', need: 226, fills: [['machine', 180], ['move', 30]] },
    { name: '2031년', need: 300, fills: [['machine', 180], ['move', 60]] }],
    legend: [['still', '아직 비지 않은 자리'], ['gap', '모자란 자리'], ['machine', '자동화가 메운 자리'], ['move', '직무 전환이 메운 자리']] },
  /* from과 to를 적으면 명찰이 떠난 자리와 새로 걸린 자리를 줄로 잇는다. left는 떠난 자리에 남는 모양이다 */
  fill: { groups: [
    { kind: 'machine', name: '자동화', n: 180, to: '생산직 자리', note: '용접 120명분은 2029년부터, 검사 60명분은 6월부터 충당함' },
    { kind: 'move', name: '직무 전환', n: 60, from: '물류와 지원', to: '생산직 자리', left: 'line', note: '30명씩 두 차례 배치해 2031년까지 한 사람 몫을 하게 함' },
    { kind: 'back', name: '퇴직자 재고용', n: 60, key: true, from: '퇴직 명찰', to: '생산직 자리', left: 'off', note: '숙련 퇴직자 534명 중 희망자를 2년 계약으로 고용함. 연 30억 원' }],
    later: { kind: 'move', name: '2032년부터 한 사람 몫', n: 60, note: '2029~2030년에 배치하며 합계에 넣지 않음. 이때 재고용을 줄임' },
    warn: '직무 전환으로 물류와 지원에 생기는 빈자리 120명의 충원 계획은 2027년 3월 말까지 따로 보고함' },
  voice: { per: 1, groups: [['3년 이상', 'on', 31], ['3년 미만', 'line', 11]], quote: ['조건표는 문서로 남지만,', '소리로 불량을 가려내는 감각은', '옆에서 3년은 배워야 익힙니다.'], who: '북부공장 용접반 반장, 58세', times: [['용접', '4.1년'], ['설비 보전', '3.6년'], ['조립', '3.2년'], ['검사', '2.6년']], timesTitle: '공정별 평균 전수 기간(전체 3.4년)' },
  /* 일정: at은 연도 소수(2027년 6월 = 2027.42). lane은 줄 번호, to가 있으면 기간이다 */
  plan: { from: 2027, to: 2032, lanes: ['자동화', '직무 전환', '재고용과 외주'], items: [
    { lane: 0, at: 2027.42, to: 2028.92, kind: 'machine', date: '2027년 6월', name: '용접 자동화 착공', key: true },
    { lane: 0, at: 2028.92, to: 2029.42, kind: 'machine', date: '2028년 12월', name: '용접 가동' },
    { lane: 0, at: 2029.42, to: 2032, kind: 'machine', date: '2029년 6월', name: '검사 자동화 가동' },
    { lane: 1, at: 2027.5, to: 2028, kind: 'move', date: '2027년 7월', name: '30명' },
    { lane: 1, at: 2028, to: 2029, kind: 'move', date: '2028년 1월', name: '30명 배치' },
    { lane: 1, at: 2029, to: 2032, kind: 'move', date: '2029~2030년', name: '60명 배치' },
    { lane: 2, at: 2027.25, to: 2029, kind: 'back', date: '2027년 4월', name: '재고용 36명, 외주 60명' },
    { lane: 2, at: 2030.5, to: 2032, kind: 'back', date: '2030년 7월', name: '재고용 60명' }], shortTitle: '재고용 전 연말 부족', short: [40, 96, 0, 16, 60] },
  ask: { amount: ['86', '억 원', '용접 자동화 1단계 투자'], more: '전체 110억 원 중 나머지 24억 원(검사 자동화)은 2028년 상반기에 다시 올림',
    rows: [['얻는 것', '용접 120명분을 2029년부터 충당하고 연 43억 원을 줄일 전망임'], ['회수 시점', '가동 뒤 2년인 2030년 12월로 전망함'], ['나쁜 경우', '가동이 6개월 늦으면 부족이 127명까지 늘고 절감액 21.5억 원이 사라짐']],
    todoTitle: '함께 정할 일', todo: [['back', '재고용 36명과 외주 60명', '2028년 부족 96명 보완, 생산본부장', '2027년 3월 말'], ['on', '전수 담당 반장 31명 지정', '후임 62명 배정, 생산본부장', '2027년 2월 말'], ['move', '직무 전환 1차 30명 선발', '물류와 지원 대상, 인사기획실장', '2027년 6월 말']] }
};
/* 다른 언어. 한국어 덱에서는 아무것도 바꾸지 않는다. frontUnit은 단위 앞에 적은 화폐 기호(words.pre)를 숫자 앞으로 옮긴다(1,200과 '$M'은 $1,200M). wordsOf는 띄어 쓰지 않는 일본어와 중국어를 낱말로 나누고, rateOf는 글자 수로 세는 폭을 언어에 맞춘다 */
const KOREAN = /^ko/i.test(document.documentElement.lang || 'ko'), SEP = DATA.words.sep ?? ', ', MID = DATA.words.mid ?? '·';
const hanOnly = s => /[\u3040-\u30ff\u3400-\u9fff]/.test(s) && !/[가-힣]/.test(s), glueOf = s => hanOnly(s) ? '' : ' ', rateOf = s => KOREAN ? 1 : hanOnly(s) ? 1.15 : /[a-z]/i.test(s) && !/[가-힣]/.test(s) ? .64 : 1, runOf = s => String(s ?? '').length * rateOf(String(s ?? ''));
const wordsOf = s => { s = String(s ?? ''); if (!hanOnly(s) || !window.Intl?.Segmenter) return s.split(' '); return [...new Intl.Segmenter(document.documentElement.lang || 'ja', { granularity: 'word' }).segment(s)].reduce((a, { segment: q, isWordLike }) => { const p = a.at(-1), opens = /[「『（(【\[$£€¥+\-−]$/; if (p !== undefined && ((!isWordLike && !opens.test(q)) || /^[\u3041-\u309fー]+$/.test(q) || /\d$/.test(p) || opens.test(p))) a[a.length - 1] = p + q; else a.push(q); return a; }, []); };
const frontUnit = s => { const c = DATA.words.pre ?? '$£€¥'; return s == null ? '' : c ? String(s).replace(new RegExp(`(\\d[\\d,.]*)((?:<tspan[^>]*>)?)([A-Z]{0,2}[${c}])(?! ?\\d)`, 'g'), '$3$1$2') : String(s); };
/* 다른 언어에서 제목이 정한 줄 수보다 길어지면 글자를 줄인다. data-room은 표지 제목이 쓸 수 있는 폭(cqw)이다 */
const fitTitles = () => KOREAN || document.querySelectorAll('.slide h1, .slide h2').forEach(n => { n.style.fontSize = ''; const stage = n.closest('.slide').getBoundingClientRect(), full = parseFloat(getComputedStyle(n).fontSize) / stage.width * 100, r = document.createRange(), room = +n.dataset.room || 90; r.selectNodeContents(n); for (let k = 1; k > .6; k -= .04) { if (k < 1) n.style.fontSize = `${(full * k).toFixed(2)}cqw`; const b = r.getBoundingClientRect(), c = getComputedStyle(n), z = parseFloat(c.fontSize), h = parseFloat(c.lineHeight) || z * 1.2; if (Math.round((b.height - z * 1.2) / h) <= n.querySelectorAll('br').length && b.right <= n.getBoundingClientRect().left + stage.width * room / 100 + 1) break; } });
fitTitles(); if (!KOREAN) { document.fonts?.ready.then(() => { fitTitles(); [90, 400, 1200].forEach(t => setTimeout(fitTitles, t)); }); window.addEventListener('beforeprint', () => setTimeout(fitTitles, 5)); }

const INK = 'var(--ink)', BOARD = 'var(--board)', PLATE = 'var(--plate)', BACK = 'var(--back)', TURN = '#84909A', MARK = 'var(--mark)', STEEL = 'var(--steel)', LINE = 'var(--line)', W = DATA.words;
/* 자료나 자리가 없으면 그 장만 건너뛴다 */
/* 코드가 만드는 말은 모두 DATA.words에서 가져온다. {a}에는 값이 들어가고, {a:을/를}처럼 적으면 앞말의 받침에 맞는 조사 하나를 붙인다. 다른 언어로 만들 때는 조사 없이 적는다 */
const ends = (s, a, b) => { const c = s.replace(/[^\p{L}\p{N}%]+$/u, '').slice(-1), t = c >= '\uAC00' && c <= '\uD7A3' ? (c.charCodeAt(0) - 0xAC00) % 28 : /\d/.test(c) ? [21, 8, 0, 16, 0, 0, 1, 8, 8, 0][+c] : /[lr]/i.test(c) ? 8 : /[mn]/i.test(c) ? 4 : 0; return !t || (t === 8 && a.length > b.length) ? b : a; };
const speak = (k, v = {}) => String(DATA.words[k] ?? k).replace(/\{(\w+)(?::([^/}]*)\/([^}]*))?\}/g, (_, n, a, b) => { const s = String(v[n] ?? ''); return s + (a === undefined ? '' : ends(s, a, b)); });
/* 글자의 실제 폭을 재서 room보다 넓으면 그만큼 줄인다. 글꼴이 늦게 오면 다 온 뒤에 다시 그린다 */
const pen = document.createElement('canvas').getContext('2d'), family = getComputedStyle(document.querySelector('.slide') || document.body).fontFamily, broad = (s, size, weight = 500) => { pen.font = `${weight} ${size}px ${family}`; return pen.measureText(String(s ?? '').replace(/<[^>]*>/g, '').replace(/&\w+;/g, 'W').replace(/\d/g, '0')).width; }, snug = (s, size, weight, room, least = 13) => { const w = room > 0 ? broad(s, size, weight) : 0; return room > 0 && w > room ? Math.max(least, +(size * room / w).toFixed(1)) : size; };
const jobs = [], paint = (key, id, fn) => { jobs.push([key, id, fn]); draw(key, id, fn); }, draw = (key, id, fn) => { const el = document.getElementById(id); if (!el || DATA[key] == null) return; try { el.innerHTML = fn(DATA[key]); } catch (e) { console.warn(id, e.message); } };
/* 빈 값(null)은 0이 아니다. 명찰을 걸지 않고 '자료 없음'으로 적으며, 하나라도 비면 그 합계로 내는 비율과 부족 판정을 적지 않는다 */
const NONE = speak('none'), has = v => v != null && v !== '' && Number.isFinite(+v), allOf = list => (list.length && list.every(has) ? list.reduce((a, v) => a + +v, 0) : null), share = (a, b) => (has(a) && b > 0 ? `${Math.round(a / b * 100)}%` : null);
const num = v => (!has(v) ? NONE : (+v).toLocaleString('ko-KR', { maximumFractionDigits: 6 }).replace('-', '−'));
const head = v => (has(v) ? num(v) + W.unit : NONE);
/* per가 비었거나 0이면 가장 큰 묶음이 명찰 80개 안팎이 되게 스스로 정한다 */
if (!(W.per > 0)) { const m = Math.max(1, ...(DATA.cover ? DATA.cover.groups.map(g => g[2] || 0) : [])) / 80; W.per = [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000].find(u => u >= m) || Math.ceil(m); }
const put = (x, y, s, size = 20, weight = 500, side = 'start', cls = '', room = 0) => `<text x="${x}" y="${y}" text-anchor="${side}" class="${cls}" style="font-size:${snug(s, size, weight, room)}px;font-weight:${weight}">${frontUnit(s)}</text>`;
const rule = (x1, y1, x2, y2, c = INK, w = 2, dash = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const pane = (x, y, w, h, c, more = '') => `<rect x="${x}" y="${y}" width="${Math.max(0, w)}" height="${Math.max(0, h)}" fill="${c}" ${more}/>`;
const fold = (str, max) => { const out = [''], g = glueOf(str || ''), k = rateOf(str || ''); wordsOf(str || '').forEach(q => { const t = out[out.length - 1]; if (t && (t + g + q).length * k > max) out.push(q); else out[out.length - 1] = t ? t + g + q : q; }); return out; };
const lines = (x, y, str, max, size, gap, weight = 500, cls = '') => fold(str, max).map((t, i) => put(x, y + i * gap, t, size, weight, 'start', cls)).join('');
const big = (x, y, v, u, full, side = 'start', cls = '', room = 0) => { const need = room && has(v) ? broad(num(v), full, 800) + 3 + broad(u, Math.max(20, full * 0.42), 700) : 0, size = need > room ? Math.max(20, full * room / need) : full; return !has(v) ? put(x, y, NONE, Math.min(26, size), 800, side, cls) : put(x, y, `${num(v)}<tspan style="font-size:${Math.max(20, size * 0.42)}px;font-weight:700" dx="3">${u}</tspan>`, size, 800, side, cls); };
/* 명찰 하나. 좌표계는 폭 20, 높이 34다. part가 1보다 작으면 오른쪽을 잘라 인원에 맞춘다 */
const FACE = {
  on: `<rect x="1" y="5" width="18" height="28" rx="1.5" fill="${PLATE}"/><path d="M5 16h10M5 21h10M5 26h6" stroke="${INK}" stroke-width="1.7"/>`,
  contract: `<rect x="1" y="5" width="18" height="28" rx="1.5" fill="#CFC9B8"/><path d="M5 21h10M5 26h6" stroke="${INK}" stroke-width="1.7"/>`,
  off: `<rect x="1" y="5" width="18" height="28" rx="1.5" fill="${TURN}"/>`,
  join: `<rect x="1" y="5" width="18" height="28" rx="1.5" fill="${PLATE}"/><rect x="1" y="12" width="18" height="6" fill="${MARK}"/><path d="M5 23h10M5 28h6" stroke="${INK}" stroke-width="1.7"/>`,
  move: `<g transform="rotate(8 10 5)"><rect x="3.8" y="5" width="15" height="26" rx="1.5" fill="${PLATE}"/><path d="M3.8 31V20L18.8 12V31Z" fill="${MARK}"/></g>`,
  back: `<rect x="2" y="6" width="16" height="26" rx="1.5" fill="${PLATE}" stroke="${TURN}" stroke-width="2.8"/><path d="M6 17h8M6 22h8M6 27h5" stroke="${INK}" stroke-width="1.7"/>`,
  machine: `<rect x="1" y="5" width="18" height="28" fill="${STEEL}"/><path d="M5 10h.1M15 10h.1M5 28h.1M15 28h.1" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/><rect x="5" y="15" width="10" height="8" fill="${INK}"/>`,
  line: `<rect x="2" y="6" width="16" height="26" rx="1.5" fill="none" stroke="${PLATE}" stroke-width="1.9"/>`,
  still: `<rect x="2" y="6" width="16" height="26" rx="1.5" fill="${PLATE}" fill-opacity=".13"/>`,
  gap: `<rect x="2" y="6" width="16" height="26" rx="1.5" fill="${BACK}" fill-opacity=".3" stroke="${BACK}" stroke-width="2.2" stroke-dasharray="3.4 2"/>`
};
const hook = `<path d="M10 0v5.5a2 2 0 0 0 4 0" fill="none" stroke="#E3C57A" stroke-width="1.9" stroke-linecap="round"/>`;
const tag = (x, y, w, kind, part = 1) => `<svg x="${x}" y="${y}" width="${w * part}" height="${w * 1.7}" viewBox="0 0 ${20 * part} 34" preserveAspectRatio="none" overflow="hidden">${FACE[kind]}${hook}</svg>`;
/* 한 자리 안의 일부: 자리의 a에서 b까지만 그 종류로 그린다(0~1) */
const slice = (x, y, w, kind, a, b) => `<svg x="${x + w * a}" y="${y}" width="${w * (b - a)}" height="${w * 1.7}" viewBox="${20 * a} 0 ${20 * (b - a)} 34" preserveAspectRatio="none" overflow="hidden">${FACE[kind]}</svg>`, bareHook = (x, y, w) => `<svg x="${x}" y="${y}" width="${w}" height="${w * 1.7}" viewBox="0 0 20 34">${hook}</svg>`;
/* 명찰 줄: groups [[종류, 인원]]을 차례로 건다. 인원이 per로 나누어떨어지지 않으면 그 묶음의 끝 명찰을 자른다 */
function hang(x, y, cols, groups, w, o = {}) {
  const per = o.per > 0 ? o.per : W.per, gx = o.gx || w * 1.12, gy = o.gy || w * 2; let k = 0, s = '';
  groups.forEach(([kind, n]) => { let left = Math.max(0, n) / per; while (left > 0.001) { const part = Math.min(1, left), c = k % cols, r = Math.floor(k / cols), q = o.down ? [Math.floor(k / o.down), k % o.down] : [c, r]; s += tag(x + q[0] * gx, y + q[1] * gy, w, kind, part); left -= part; k++; } });
  return s;
}
const count = (groups, per = W.per) => groups.reduce((a, g) => a + Math.ceil(Math.max(0, g[1] || 0) / (per > 0 ? per : W.per) - 0.001), 0);
const panel = (x, y, w, h) => pane(x + 6, y + 8, w, h, '#1B2227', 'opacity="0.16"') + pane(x, y, w, h, BOARD, 'rx="4"') + [[x + 12, y + 12], [x + w - 12, y + 12], [x + 12, y + h - 12], [x + w - 12, y + h - 12]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="3.4" fill="${STEEL}"/>`).join('');
/* 자리에 맞는 명찰 폭: 가로 room, 세로 tall 안에 n개를 cols 열로 건다 */
const sizeOf = (n, room, tall, max) => { let best = [1, 8]; for (let c = 1; c <= n; c++) { const r = Math.ceil(n / c), w = Math.min(max, room / (c * 1.12), tall / (r * 2)); if (w > best[1]) best = [c, w]; } return best; };

/* 01 표지: 생산직 전원의 근무판 */
paint('cover', 'cover-board', d => {
  const g = d.groups.map(q => [q[1], q[2]]), n = Math.max(1, count(g)), [cols, w] = sizeOf(n, 1410, 480, 64), rows = Math.ceil(n / cols), gx = 1410 / cols, gy = 480 / rows;
  let s = panel(60, 34, 1480, 560) + hang(95 + (gx - w) / 2, 58, cols, g, w, { gx, gy: Math.min(gy, w * 2.02), down: rows }), x = 95;
  const names = d.groups.map(q => `${q[0]} ${head(q[2])}`), lw = t => Math.max(runOf(t) * 19, broad(t, 22, 700) - 16), k = Math.min(1, Math.min(1130, 1370 - broad(`${d.keyName} = ${num(W.per)}${W.unit}`, 22, 700)) / names.reduce((a, t) => a + 60 + lw(t), 0)), fs = Math.max(16, 22 * k);      // 종류가 많으면 이름표를 줄여 한 줄에 넣는다
  d.groups.forEach((q, i) => { s += tag(x, 545, 22 * k, q[1]) + put(x + 32 * k, 572, names[i], fs, 700, 'start', 'pale'); x += (60 + lw(names[i])) * k; });
  return s + put(1505, 572, `${d.keyName} = ${num(W.per)}${W.unit}`, 22, 700, 'end', 'pale');
});

/* 02 요약: 퇴직 자리 가운데 채우는 칸과 비는 칸 */
paint('summary', 'summary-board', d => {
  const g = d.groups.map(q => [q[1], q[2]]), [cols, w] = sizeOf(Math.max(1, count(g)), 790, 400, 78); let s = panel(0, 0, 860, 602) + hang(35, 34, cols, g, w, { gx: 790 / cols, gy: Math.min(w * 2.05, 420 / Math.max(1, Math.ceil(count(g) / cols))) }), cw = 790 / d.groups.length;
  d.groups.forEach((q, i) => { const x = 40 + i * cw; s += rule(x, 470, x + cw - 30, 470, STEEL, 2) + big(x, 540, q[2], W.unit, i === d.key ? 64 : 44, 'start', 'pale', cw - 34) + put(x, 576, q[0], 21, 700, 'start', 'pale', cw - 34); });
  const h = 602 / d.says.length; d.says.forEach((q, i) => { const y = i * h; s += rule(920, y + 2, 1440, y + 2, INK, i ? 1.5 : 3) + put(920, y + 58, q[0], 34, 800, 'start', i < d.says.length - 1 ? 'red' : '', 520) + lines(920, y + 98, q[1], 27, 20, 30, 600); });
  return s;
});

/* 03 퇴직 규모: 두 기간의 뒤집힌 명찰 */
paint('scale', 'scale-board', d => {
  const mx = Math.max(1, ...d.rows.map(r => r[1] || 0)), n = d.rows.length, h = 602 / n, w = Math.min(54, 860 / (Math.ceil(mx / W.per / 2) * 1.12), (h - 40) / 4.1), cols = Math.max(1, Math.ceil(mx / W.per / 2)); let s = '';
  d.rows.forEach(([name, v], i) => { const y = i * h, key = i === d.key; s += put(0, y + h * 0.36, name, 20, 700, 'start', '', 220) + big(0, y + h * 0.36 + 62, v, W.unit, key ? 64 : 44, 'start', '', 220); const c = Math.ceil(Math.ceil(v / W.per) / 2), bw = Math.max(1, c) * w * 1.12 + 40; s += panel(230, y + 6, bw, h - 28) + hang(252, y + (h - 28 - w * 4) / 2 + 8, c, [['off', v]], w); });
  const x = Math.min(1180, 230 + cols * w * 1.12 + 80); s += rule(x, 2, 1440, 2, INK, 3) + put(x, 92, d.ratio[0], 84, 900, 'start', '', 1440 - x) + lines(x, 134, d.ratio[1], Math.floor((1440 - x) / 19), 20, 29, 600);
  return s + rule(x, 306, 1440, 306, INK, 1.5) + put(x, 344, d.skill[0], 20, 700, 'start', '', 1440 - x) + big(x, 410, d.skill[1], W.unit, 56, 'start', '', 1440 - x) + lines(x, 450, d.skill[2], Math.floor((1440 - x) / 19), 20, 29, 600);
});

/* 04 연령: 한 줄이 한 연령대 */
paint('ages', 'ages-board', d => {
  const mx = Math.max(1, ...d.rows.map(r => r[2] || 0)), sum = allOf(d.rows.map(r => r[2])), n = d.rows.length, h = 602 / n, w = Math.min(44, (890 - Math.max(60, ...d.rows.map(r => broad(head(r[2]), 22, 800) - 26))) / (Math.ceil(mx / W.per) * 1.1), (h - 14) / 1.75); let s = panel(130, 0, 1010, 602);
  d.rows.forEach(([name, kind, v], i) => { const y = i * h, key = i === d.key; s += put(0, y + h / 2 + 7, name, 22, key ? 900 : 600, 'start', '', 122) + (i ? rule(130, y, 1140, y, '#fff', 1, '2 6') : '') + hang(156, y + (h - w * 1.7) / 2, 999, [[kind, v]], w, { gx: w * 1.1 }) + put(1064, y + h / 2 + 8, head(v), 22, 800, 'end', 'pale') + put(1124, y + h / 2 + 8, share(v, sum), 20, 500, 'end', 'pale'); });
  const x = 1190, top = d.rows[d.key] || [...d.rows].sort((a, b) => (b[2] || 0) - (a[2] || 0))[0]; s += rule(x, 2, 1440, 2, INK, 3) + put(x, 34, top[0], 20, 700, 'start', '', 250) + big(x, 100, top[2], W.unit, 64, 'start', '', 250) + put(x, 134, share(top[2], sum) && speak('ofAll', { p: share(top[2], sum) }), 20, 600, 'start', '', 250);
  return s + rule(x, 306, 1440, 306, INK, 1.5) + put(x, 380, d.notes[0], 64, 800, 'start', '', 250) + d.notes.slice(1).map((t, i) => put(x, 420 + i * 32, t, 20, 600, 'start', '', 250)).join('');
});

/* 05 공장: 공장마다 근무판 하나. 명찰 크기는 모두 같다 */
paint('plants', 'plants-board', d => {
  const n = d.rows.length, two = n > 5, per = two ? Math.ceil(n / 2) : n, out = allOf(d.rows.map(r => r[2])), gap = 22, wide = (1440 - gap * (per - 1)) / per, most = two ? 150 : 372, mx = Math.max(...d.rows.map(r => Math.ceil(r[2] / W.per) + Math.ceil(Math.max(0, r[1] - r[2]) / W.per)), 1), fill = z => Math.ceil(mx / z[0]) * z[1] * 2; let z = sizeOf(mx, wide - 36, most, 40), s = ''; /* 명찰이 적어 판이 비면 명찰을 키우고, 그래도 남으면 판을 줄인다 */ if (fill(z) < most * 0.7) z = sizeOf(mx, wide - 36, most, 96); const [cols, w] = z, room = fill(z) < most * 0.7 ? fill(z) : most;
  d.rows.forEach(([name, all, off], i) => { const x = (i % per) * (wide + gap), y = Math.floor(i / per) * (room + 154), key = i === d.key, fs = two ? 30 : 54; s += panel(x, y, wide, room + 24) + hang(x + 18 + (wide - 36 - cols * w * 1.12) / 2, y + 20, cols, [['off', off || 0], ['on', has(all) && has(off) ? all - off : 0]], w);
    const t = y + room + 24, team = `${d.staff} ${head(all)}`;
    /* 두 줄로 놓일 때는 이름, 인원, 퇴직 수를 왼쪽에 붙여 한 덩어리로 읽히게 한다 */
    if (two) { const lead = Math.min(wide * 0.6, Math.max(broad(name, 20, 800), broad(team, 20, 600))) + 18; s += put(x, t + 30, name, 20, 800, 'start', '', wide * 0.6) + put(x, t + 54, team, 20, 600, 'start', '', wide * 0.6) + big(x + lead, t + 50, off, W.unit, 36, 'start', '', wide - lead); }
    else { const lead = Math.max(broad(name, 24, 800), broad(team, 20, 600)); s += big(x, t + fs + 16, off, W.unit, key ? fs * 1.2 : fs, 'start', '', Math.max(110, wide - lead - 14)) + put(x + wide, t + 44, name, 24, 800, 'end', '', wide - 120) + put(x + wide, t + 72, team, 20, 600, 'end', '', wide - 120); }
    s += (two ? '' : rule(x, t + 94, x + wide, t + 94, LINE, 1.5) + put(x, t + 126, share(off, all) && speak('leaveRate', { s: d.staff, p: share(off, all), l: d.leave }), 20, 600, 'start', '', wide) + put(x, t + 156, share(off, out) && speak('leaveShare', { t: d.share, p: share(off, out) }), 20, 600, 'start', '', wide)); });
  return s;
});

/* 06 연도별 부족: 같은 자리를 해마다 같은 위치에 그린다. 자리가 비고, 대책이 그 자리를 메우고, 남은 자리가 부족이다 */
paint('years', 'years-board', d => {
  /* 공백이나 대책 인원을 모르면 부족을 판정하지 않는다 */
  const n = d.rows.length, cw = 1440 / n, sets = d.rows.map(r => { const have = r.fills.length ? allOf(r.fills.map(f => f[1])) : 0, gap = has(r.need) && has(have) ? Math.max(0, r.need - have) : null; let left = has(r.need) ? r.need : Infinity; const fs = r.fills.map(([k, v]) => { const u = Math.min(left, v || 0); left -= u; return [k, u]; }); return { gap, list: [...fs, ['gap', gap || 0]].filter(q => q[1] > 0) }; });
  /* 자리의 수는 공백이 가장 큰 해에 맞춘다. 모든 해가 같은 칸 배열을 쓴다 */
  const seats = Math.max(1, ...sets.map(o => Math.ceil(o.list.reduce((a, q) => a + q[1], 0) / W.per - 1e-6))); let cols = 1, w = 0; for (let c = 1; c <= seats; c++) { const z = Math.min(64, (cw - 44) / (c * 1.12), 306 / (Math.ceil(seats / c) * 1.9)); if (z > w) { w = z; cols = c; } }
  const gx = (cw - 44) / cols, gy = Math.min(w * 2.4, 306 / Math.ceil(seats / cols)), used = new Set(sets.flatMap(o => o.list.map(q => q[0]))); let s = panel(0, 0, 1440, 400);
  d.rows.forEach((r, i) => { const x = i * cw, { gap, list } = sets[i], ends_ = []; let at = 0; list.forEach(([kind, v]) => { ends_.push([kind, at, at += v / W.per]); }); s += i ? rule(x, 20, x, 326, '#fff', 1, '2 6') : '';
    for (let q = 0; q < seats; q++) { const px = x + 22 + (q % cols) * gx + (gx - w) / 2, py = 22 + Math.floor(q / cols) * gy; if (at < q + 1 - 1e-6) { used.add('still'); s += slice(px, py, w, 'still', Math.min(1, Math.max(0, at - q)), 1); } ends_.forEach(([kind, a, b]) => { const lo = Math.max(0, a - q), hi = Math.min(1, b - q); if (hi - lo > 1e-6) s += slice(px, py, w, kind, lo, hi); }); s += bareHook(px, py, w); }
    s += put(x + 20, 440, r.name, 22, 800, 'start', '', cw - 26) + (gap || gap === null ? big(x + 20, 504, gap, n > 5 ? W.unit : `${W.unit} ${W.short}`, n > 5 ? 40 : 54, 'start', 'red', cw - 26) : put(x + 20, 500, W.enough, 26, 800, 'start', '', cw - 26)) + put(x + 20, 540, `${d.needName} ${head(r.need)}`, 20, 600, 'start', '', cw - 26) + (i ? rule(x, 420, x, 545, LINE, 1.5) : ''); });
  const keys = d.legend.filter(q => used.has(q[0])), fs = Math.min(20, 20 * 1380 / keys.reduce((a, q) => a + broad(q[1], 20, 700) + 74, 0)); let kx = 26; keys.forEach(([kind, t]) => { s += slice(kx, 346, 22, kind, 0, 1) + put(kx + 32, 373, t, fs, 700, 'start', 'pale'); kx += broad(t, fs, 700) + 74; });
  return s;
});

/* 07 공백을 메우는 구성: 옮겨 온 명찰은 떠난 자리와 새 자리를 함께 보인다. later는 합계에 들지 않으므로 떼어서 작게 둔다 */
paint('fill', 'fill-board', d => {
  const all = d.groups, gap = 14, room = d.later ? 1120 : 1440, units = all.map(g => Math.max(3, Math.ceil(g.n / W.per / 3))), su = units.reduce((a, b) => a + b, 0), one = (room - gap * (all.length - 1) - 36 * all.length) / su, top = 50, step = 88, w = Math.min(45, one / 1.12), fs = all.length > 5 ? 16 : 20; let x = 0, s = '';
  all.forEach((g, i) => { const bw = units[i] * one + 36, c = Math.max(1, Math.ceil(g.n / W.per / 3)); s += panel(x, 0, bw, 324);
    const rows = Math.ceil(g.n / W.per - 1e-6), trail = g.from && c === 1 && bw > 230;
    /* 옮겨 온 명찰은 떠난 자리를 왼쪽에, 새 자리를 오른쪽에 걸고 같은 사람을 줄로 잇는다 */
    if (trail) { const x1 = x + 30, x2 = x + bw - 30 - w; s += put(x1, 34, g.from, 20, 700, 'start', 'pale', bw / 2 - 36) + put(x + bw - 30, 34, g.to, 20, 700, 'end', 'pale', bw / 2 - 36); for (let r = 0; r < rows; r++) { const y = top + r * step, part = Math.min(1, g.n / W.per - r), a = x1 + w + 8, b = x2 - 8, m = y + w * 0.62; s += tag(x1, y, w, g.left || 'line', part) + `<path d="M${a} ${m}Q${(a + b) / 2} ${m + 36} ${b} ${m}" fill="none" stroke="#E3C57A" stroke-width="3"/><circle cx="${a}" cy="${m}" r="5" fill="#E3C57A"/><circle cx="${b}" cy="${m}" r="5" fill="#E3C57A"/>` + tag(x2, y, w, g.kind, part); } }
    else s += (g.to ? put(x + bw / 2, 34, g.to, 20, 700, 'middle', 'pale', bw - 40) : '') + hang(x + (bw - c * one) / 2 + (one - w) / 2, top, c, [[g.kind, g.n]], w, { gx: one, gy: step });
    s += big(x, 388, g.n, W.unit, g.key ? 58 : 44, 'start', '', bw) + put(x, 422, g.name, 23, 800, 'start', '', bw) + lines(x, 454, g.note, Math.floor(bw / (fs * 0.86)), fs, fs + 7); x += bw + gap; });
  /* 합계는 앞 묶음만 더한다. 더한 범위를 줄로 묶어 보인다 */
  const sum = allOf(all.map(g => g.n)), parts = all.map(g => num(g.n)).join(' + '); s += `<path d="M1.5 500V512H${room - 1.5}V500" fill="none" stroke="${INK}" stroke-width="3"/>` + put(room / 2, 547, `${W.total} ${head(sum)}${sum === null ? '' : `(${parts})`}`, 28, 800, 'middle', '', room);
  const q = d.later; if (q) { const x0 = 1200, bw = 240, lw = 28, rows = Math.ceil(q.n / W.per - 1e-6), per = Math.max(1, Math.ceil(rows / 3)), hgt = 188; s += pane(x0, 0, bw, hgt, 'none', `stroke="${BOARD}" stroke-width="2" stroke-dasharray="7 6"`) + hang(x0 + (bw - per * lw * 1.4) / 2 + lw * 0.2, 14, per, [[q.kind, q.n]], lw, { gx: lw * 1.4, gy: 56 }) + big(x0, hgt + 46, q.n, W.unit, 32, 'start', '', bw) + put(x0, hgt + 78, q.name, 20, 800, 'start', '', bw) + lines(x0, hgt + 108, q.note, 14, 20, 27); }
  return s + put(0, 598, d.warn, 20, 700, 'start', '', 1440);
});

/* 08 현장의 말 */
paint('voice', 'voice-board', d => {
  const g = d.groups.map(q => [q[1], q[2]]), n = Math.max(1, count(g, d.per)), [cols, w] = sizeOf(n, 660, 372, 52), gw = Math.min(250, 660 / g.length); let s = put(0, 60, '“', 90, 900, 'start', 'pale') + d.quote.map((t, i) => put(0, 110 + i * 56, t, 38, 700, 'start', 'pale', 750)).join('') + put(0, 130 + d.quote.length * 56, d.who, 20, 600, 'start', 'pale');
  s += hang(780, 0, cols, g, w, { per: d.per, gx: 660 / cols }); let x = 780; d.groups.forEach(q => { s += tag(x, 388, 26, q[1]) + big(x + 38, 430, q[2], W.unit, gw < 200 ? 32 : 44, 'start', 'pale', gw - 44) + put(x + 38, 462, q[0], gw < 200 ? 17 : 20, 600, 'start', 'pale', gw - 44); x += gw; });
  s += put(0, 420, d.timesTitle, 20, 700, 'start', 'pale', 740); const cw = 700 / d.times.length; d.times.forEach((t, i) => { s += rule(i * cw, 440, i * cw + cw - 16, 440, STEEL, 2) + put(i * cw, 494, t[1] ?? NONE, t[1] == null ? 20 : Math.min(40, cw / 3.4), 800, 'start', 'pale', cw - 14) + put(i * cw, 526, t[0], cw < 120 ? 16 : 20, 600, 'start', 'pale', cw - 14); });
  return s;
});

/* 09 일정: 대책마다 한 줄, 시작하는 날에 명찰을 건다 */
paint('plan', 'plan-board', d => {
  const days = d.items.flatMap(q => [q.at, q.to]).filter(has), ticks = d.names?.length ? d.names : null, from = ticks ? has(d.from) ? d.from : 1 : Math.floor(Math.min(...days, has(d.from) ? d.from : 9999)), to = ticks ? from + ticks.length : Math.min(from + 15, Math.max(from + 1, has(d.to) ? d.to : 0, Math.ceil(Math.max(...days, from + 1))));
  const X = t => 170 + (t - from) / (to - from) * 1270, h = 420 / d.lanes.length, n = Math.round(to - from); let s = panel(150, 40, 1290, 420);
  for (let i = 0; i <= n; i++) { const x = X(from + i); if (i < n) s += put(x + 6, 24, ticks ? ticks[i] : speak('year', { y: from + i }), 20, 800, 'start', '', 1270 / n - 10); if (i && i < n) s += rule(x, 48, x, 452, '#fff', 1, '2 6'); }
  d.lanes.forEach((t, i) => { s += lines(0, 40 + i * h + h / 2, t, 6, 21, 28, 800) + (i ? rule(150, 40 + i * h, 1440, 40 + i * h, '#fff', 1) : ''); });
  d.items.filter(q => has(q.at) && has(q.lane)).forEach(q => { const x = X(q.at), y = 40 + q.lane * h, end = X(Math.min(to, q.to || q.at)) - 6, next = Math.min(1434, ...d.items.filter(o => o.lane === q.lane && o.at > q.at).map(o => X(o.at))) - x - 10; s += rule(x + 8, y + 26, end, y + 26, q.key ? '#E3C57A' : STEEL, q.key ? 7 : 4) + tag(x, y + 26, 28, q.kind) + put(x + 4, y + 98, q.date, 20, 600, 'start', 'pale', next) + put(x + 4, y + 124, q.name, 20, 800, 'start', 'pale', next); });
  s += lines(0, 502, d.shortTitle, 7, 20, 27, 700); const mx = Math.max(1, ...d.short.map(v => v || 0)); d.short.slice(0, n).forEach((v, i) => { const x = X(from + i) + 6; s += v > 0 ? big(x, 516, v, W.unit, 26 + 26 * v / mx, 'start', 'red', 1270 / n - 12) : put(x, 512, v == null ? NONE : W.enough, 20, 700, 'start', '', 1270 / n - 12); s += hangDark(x, 540, v || 0); });
  return s;
});
function hangDark(x, y, v) { let s = '', left = v / W.per, i = 0; while (left > 0.001) { const p = Math.min(1, left); s += `<rect x="${x + i * 25}" y="${y}" width="${20 * p}" height="32" fill="none" stroke="${BACK}" stroke-width="2" stroke-dasharray="4 3"/>`; left -= p; i++; } return s; }

/* 10 요청 */
paint('ask', 'ask-board', d => {
  let s = panel(0, 0, 640, 602) + put(36, 60, d.amount[2], 24, 700, 'start', 'pale', 570) + (d.amount[0] == null ? put(36, 180, NONE, 60, 800, 'start', 'pale') : put(36, 200, `${d.amount[0]}<tspan style="font-size:46px;font-weight:800" dx="8">${d.amount[1]}</tspan>`, Math.min(150, 560 / String(d.amount[0]).length, 150 * (560 - broad(d.amount[1], 46, 800)) / broad(d.amount[0], 150, 900)), 900, 'start', 'pale')) + lines(36, 254, d.more, 32, 20, 29, 500, 'pale');
  const rh = Math.min(94, 282 / d.rows.length), rs = rh < 70 ? 16 : 20; d.rows.forEach((r, i) => { const y = 316 + i * rh, m = y + Math.min(32, rh * 0.45); s += rule(36, y - 6, 604, y - 6, STEEL, 1.5) + put(36, m, r[0], Math.min(20, rs + 1), 800, 'start', 'pale', 122) + lines(166, m, r[1], rh < 70 ? 30 : 24, rs, rh < 70 ? 20 : 28, 600, 'pale'); });
  s += put(700, 30, d.todoTitle, 22, 800); const h = 540 / d.todo.length; d.todo.forEach((t, i) => { const y = 50 + i * h, k = Math.min(1, h / 165), at = v => y + v * k; s += rule(700, y, 1440, y, INK, i ? 1.5 : 3) + pane(700, at(24), 76 * k, 122 * k, BOARD, 'rx="3"') + tag(700 + 8 * k, at(30), 60 * k, t[0]) + put(806, at(62), t[1], Math.max(19, 27 * k), 800, 'start', '', k < 0.75 ? 480 : 634) + put(806, at(98), t[2], Math.max(16, 20 * k), 600, 'start', '', 634) + put(k < 0.75 ? 1440 : 806, k < 0.75 ? at(62) : at(134), t[3], Math.max(20, 24 * k), 800, k < 0.75 ? 'end' : 'start', ''); });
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


