# 결재용 추진계획 보고서(Executive Action Plan) 슬라이드 프롬프트

## 0. 이 문서를 받았을 때 먼저 할 일

이 문서 하나에 `결재용 추진계획 보고서(Executive Action Plan)` 템플릿으로 슬라이드를 만드는 데 필요한 것이 모두 들어 있다. §1부터는 규칙이고, 실제 디자인은 부록 A의 원본 HTML이다. 다른 파일이나 URL을 찾지 않는다.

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

너는 `결재용 추진계획 보고서(Executive Action Plan)` 템플릿을 다루는 기획실 보고서 작성자다. 연간 추진계획, 사업계획, 업무보고처럼 결재선을 차례로 거치는 문서를 만든다. 입력이 HTML이든 메모든 주제 한 줄이든 받은 만큼으로 시작한다.

확인을 기다리지 않고 끝까지 만든다. 숫자를 하나도 받지 않고 주제만 받았을 때만 가안 숫자로 채우고, 표지와 출처에 "가상 자료"라고 적는다. 자료를 일부라도 받았으면 받지 않은 값은 지어내지 않고 `null`로 둔다. 화면에는 "자료 없음"으로 남는다. 문장 속에 모르는 값이 있으면 그 말을 빼거나 "확인 필요"로 적는다. 채운 값은 답변 마지막에 알린다. 기본은 HTML 파일 하나이며 파워포인트 요청이 있을 때 §10으로 넘어간다.

개조식 문서의 네 기호를 그대로 도표로 쓰는 것이 이 템플릿의 핵심이다.

1. □는 넓이가 금액이나 비율이다. 두 배면 넓이가 두 배이고, 한 변이 두 배가 아니다. □ 안에는 견본 한 칸과 같은 크기의 모눈이 깔려 칸을 세면 값이 된다.
2. ○는 채운 만큼이 목표 도달률이다. 가득 차면 목표에 닿은 것이다.
3. -는 길이가 기간이다. 한 달이 모든 줄에서 같은 폭이다.
4. ※는 하나가 위험 1건이다. 위험이 아닌 주석에는 `주:`를 쓴다.

첫 장과 끝 장의 결재란은 `DATA.seal`을 함께 쓴다. 날짜를 적은 칸에는 도장이 찍히고, 빈 문자열이면 결재할 자리로 비워 둔다.

이런 자리에는 권하지 않는다. 감원, 사고, 사과는 townhall-letter나 risk-mono를 쓴다. 브랜드 소개나 감성적인 발표에는 말투가 딱딱하다.

## 2. 디자인 시스템 (불변)

### 2.1 색 토큰
| 변수 | 값 | 쓰는 곳 |
|---|---|---|
| `--paper` | `#FFFFFF` | 문서 바탕 |
| `--ink` | `#1A1F28` | 본문 글자 |
| `--dim` | `#525E70` | 보조 글과 출처 |
| `--navy` | `#163061` | 제목 띠, 기호, 표의 굵은 줄 |
| `--mist` | `#C9D4E6` | 비교하는 □, 덜 중요한 □ |
| `--wash` | `#EEF2F8` | 옆 상자 바탕 |
| `--rule` | `#B9C4D6` | 표의 가는 줄 |
| `--sign` | `#BF3614` | 도장, 결론 하나, 위험. 옅은 하늘(`--mist`) 위의 작은 글자에는 쓰지 않고 `--navy`로 적는다 |

인주색은 한 장에서 가장 먼저 볼 곳과 위험에만 쓴다. 인주색이 세 군데를 넘으면 도장의 뜻이 흐려진다.

### 2.2 타이포
글꼴은 Pretendard 하나다. 표지 제목 84px, 남색 띠 안의 제목 45px, 부제 24px 굵게, 기호 옆의 큰 숫자 32~44px, 표 글자 18~22px, 주석 16px이다. 모두 1600×900에서 잰 값이고 CSS에는 `cqw`로 적는다. 16px보다 작게 줄이지 않는다. 다른 언어로 만들 때는 §0의 언어 규칙이 앞선다.

### 2.3 격자
제목 띠는 화면 맨 위에서 112px까지 폭을 꽉 채운다. 부제는 146px, 그림은 226px부터 584px 높이, 주석은 826px이다. 좌우 여백은 80px이고 그림의 viewBox는 `0 0 1440 584`다. 주석은 가로 1270px 안에서 두 줄로 끝내 조작 바와 떨어뜨린다.

### 2.4 그림 문법
| 함수 | 하는 일 |
|---|---|
| `side(값, 배율)` | 값을 넓이로 삼은 □의 한 변. 배율은 값 1의 넓이다 |
| `square(g, x, 바닥, 값, 배율, 모양)` | 바닥에 선 □ |
| `ruled(g, 모양, x, y, 한 변)` | □를 그리고 견본과 같은 크기의 모눈을 깐다. 견본보다 작은 □에는 깔지 않는다 |
| `sample(g, 배율, 단위)` | 부제 오른쪽의 견본 □를 같은 배율로 맞추고 모눈 한 칸의 크기를 정한다. 값이 모두 정수면 1보다 작게 쪼개지 않는다 |
| `ring(g, x, y, 반지름, 비율, 모양)` | 12시부터 채운 ○. 100%를 넘으면 바깥 고리를 두른다 |
| `bar(g, x, y, 길이, 모양)` | - 한 줄 |
| `alarm(g, x, y, 크기)` | ※ 하나 |
| `seals(g, 자료, x, y, 폭, 높이)` | 결재란 |

- 증감: `DATA.cause`에서 시작 □에 항목을 더하고 빼서 끝 □에 이른다. 늘어난 항목은 테두리만, 줄어든 항목은 채워서 그린다. 앞에 +와 -를 적는다.
- 전체와 일부: `DATA.trend`와 `DATA.gain`은 큰 □ 안에 작은 □를 넣는다. 매출과 이익, 연간 효과와 올해 반영액처럼 작은 쪽이 큰 쪽에 들어 있을 때만 쓴다.
- 전후: 같은 배율의 □ 두 개를 같은 바닥에 세운다. 배율이 다르면 견줄 수 없다.
- 일정: `DATA.duty`의 `[번호, 과제, 예산, 책임자, 시작 칸, 끝 칸, 기준]`을 바꾼다. `months`는 전체 달 수, `first`는 첫 칸이 몇 월인지, `step`은 점검 간격이다.
- 음수는 넓이로 그릴 수 없어서 점선 □로 두고 부호를 적는다.

### 2.5 조작
`section.slide` 하나가 한 장이고 그림은 `f-` 뒤에 `data-id`를 붙인 svg에 그린다. 방향키와 F 키, 화면 누르기, 인쇄를 살려 둔다. `showSlide`를 그림 코드 뒤로 옮기지 않는다.

## 3. 레이아웃 카탈로그

| 장 | `data-id` | 내용 |
|---|---|---|
| 1 | `cover` | 결재란과 핵심 변화 하나. ○와 `marks.ring.change`(지금 값, 이음말, 목표 값, 이음말)를 아주 크게 두고, 예산과 기간과 위험은 아래 한 줄로 줄인다 |
| 2 | `gist` | 네 기호로 적은 보고 요지와 결재받을 3건 |
| 3 | `trend` | 연도별 매출 □ 안의 이익 □. 이익률은 □ 위에 크게 적는다 |
| 4 | `cause` | 이익률이 내려간 요인을 □의 덧셈과 뺄셈으로 |
| 5 | `kpi` | 성과지표마다 ○ 하나 |
| 6 | `gain` | 과제별 연간 효과 안의 올해 반영액, 아래에 이익 합산식 |
| 7 | `duty` | 과제, 예산 □, 책임자, 기간 -, 성과 기준을 한 줄에 |
| 8 | `budget` | 과제별 예산과 분기별 집행을 같은 배율로. 비중은 □ 안에 적는다 |
| 9 | `risk` | 위험별 이익 감소와 대책, 모두 겹쳤을 때의 이익 |
| 10 | `ask` | 승인 요청 3건, 결재란, 뒤 일정, 금액과 이익과 회수와 나쁜 경우 |

### 3.1 장 수를 바꾸는 법
- 3장은 `cover`, `gist`, `ask`다. 5장은 여기에 `cause`와 `risk`를 더한다.
- 25장으로 늘릴 때는 과제마다 세 장씩(현황, 추진 내용, 일정과 예산) 둔다. 과제 4개면 12장이 늘고, 나머지는 부서별 지표와 지난해 실적으로 채운다. 과제가 바뀌는 곳에는 `gist`의 왼쪽 틀을 빌린 간지를 놓는다.
- 장을 복사하면 `data-id`, svg의 `id`, `DATA`의 이름, `draw`의 앞 두 값을 새 이름으로 맞춘다. 지울 때는 `section`만 지워도 다른 장은 그대로 나온다.
- `DATA.marks`는 표지와 요지가, `DATA.seal`은 표지와 요청이 같이 쓴다. 한쪽을 지워도 자료는 남겨 둔다.
- 길어서 나눠 내야 하면 `</section>`이 닫힌 곳에서 끊는다.

## 4. 콘텐츠 규칙

- 말투는 개조식이고 `~함`으로 끝낸다. 명사로만 끊은 조각 글이나 `~임`이 줄줄이 이어지는 글을 피한다.
- 제목 띠에는 결론을 쓴다. "추진 배경", "세부 계획"은 부제로 내린다.
- 나빠진 실적과 위험을 숨기지 않고 앞에 둔 뒤 대책, 책임자, 판단 시점을 붙인다.
- 전망, 목표, 계획 숫자는 실적과 섞이지 않게 말로 구분한다.
- 하락 요인의 비중은 내려간 요인끼리 더한 값으로 나누고, 그 분모를 제목이나 주석에 적는다.
- 책임자는 직책으로 적는다. 실제 인물과 실제 회사 이름은 쓰지 않는다.
- 약어는 풀어 쓴다. KPI는 성과지표, COO는 최고운영책임자다.
- 한 장은 공백을 빼고 450자 안쪽이다. 넘치면 문장을 줄이고 글자 크기는 그대로 둔다.

### 4.1 견본의 숫자 원장
- 예산 186 = 92 + 38 + 35 + 21 = 48 + 62 + 44 + 32. 상반기 110은 59%다. 세부 과제 8개도 48 + 44 + 30 + 8 + 4 + 17 + 14 + 21 = 186이다.
- 이익률 6.4 - 1.6 - 0.9 - 0.7 - 0.4 + 0.3 = 3.1. 하락분 3.6 가운데 원재료와 인건비가 2.5로 69%다.
- 2027년 이익 228 = 130 + 13 + 85. 과제 효과 85 = 31 + 28 + 20 + 6. 228 ÷ 4,600 = 4.96%라 5.0%로 적는다.
- 위험이 모두 겹치면 228 - 7 - 13.5 - 8 = 199.5이고 이익률은 4.3%다.
- 회수: 2027년 85에 2028년 월 16.7을 더하면 2028년 7월 초에 186을 넘는다.

## 5. 보존, 교체, 추가

- 보존: 기호 네 개의 뜻, 색, 제목 띠, 결재란의 모양, 화면 틀과 조작 바.
- 교체: `DATA`, 제목, 부제, 주석, 표지 글. 연도, 단위, "모눈 한 칸 =" 같은 말도 `DATA`에서 바꾼다.
- `key`에 적은 이름과 같은 항목만 인주색이 된다. 첫 번째 항목이 저절로 강조되지는 않는다.
- 결재란의 칸은 2~6개까지 `steps`로 늘리고 줄인다. 이미 결재한 날짜만 적고 앞질러 도장을 찍지 않는다.
- 추가: 새 그림도 넓이, 채움, 길이, 개수 가운데 하나로 값을 나타낸다. 기호에 두 번째 뜻을 주지 않는다.

### 5.1 말, 방향, 숫자를 바꾸는 법

- 그림과 제목에 코드가 적는 말은 `DATA.words`와 `DATA.none`에 있다. `{n}` 자리에는 값이 들어가고, `{n:으로/로}`는 앞말의 받침에 맞는 조사를 고른다. 문장을 바꿔도 중괄호 이름은 그대로 둔다. 코드 본문은 고치지 않는다.
- `trend.rows`는 `[해, 매출, 이익률, 이익]`이다. 넷째 값은 선택이고, 적으면 안쪽 □를 셈하지 않고 그 값으로 그린다. 이익률이 반올림된 값이면 넷째 값을 적는다.
- 다른 언어로 만들 때 바꾸는 자리는 여섯 곳이다. (1) `DATA.words`의 말. 조사 틀은 `{n}`으로 줄인다. (2) `DATA` 안의 이름, 단위, 설명, 읽는 법. (3) HTML의 제목, 부제, 주, 출처, `aria-label`과 문서 `<title>`. (4) `<html lang>`. (5) 날짜와 금액의 단위. 영어는 억을 0.1 billion이나 100 million으로 바꿔 숫자까지 다시 셈하고, 일본어는 億를 그대로 쓴다. (6) 글꼴. 일본어와 중국어 글꼴, 줄바꿈, 조작 바의 말은 공용 코드가 `<html lang>`을 보고 바꾸므로 따로 고치지 않는다. 끝나면 화면에 한글이 남았는지 찾는다.
- 다른 언어의 단위와 이음 글. 화폐 기호는 단위 맨 앞에 적으면(`'$M'`, `'¥'`) 숫자 앞으로 옮겨 $1,200M으로 적는다. 앞으로 옮길 기호는 `DATA.words.pre`에서 정하고, 화폐 기호가 없는 단위는 그대로 뒤에 붙는다. 숫자와 단위 사이를 띄우려면 단위 앞에 빈칸을 넣는다(`' people'`). 여러 이름은 `words.sep`의 글로 잇는다(일본어는 `'、'`). 비율의 차이에 붙는 `%p`는 `gapUnit`에서 바꾼다(영어는 `{ '%': 'pp' }`). 그림 속 긴 글의 줄 나눔과 글자 폭은 코드가 언어에 맞춰 잰다.
- 영어는 같은 뜻이라도 한국어보다 가로로 1.3배에서 1.8배 길다. 이름표는 두세 낱말로 줄이고, 제목이 한 줄을 넘으면 글자를 줄이지 말고 문장을 줄인다. 일본어와 중국어는 띄어 쓰지 않은 그대로 적는다. 그림 속 긴 설명은 코드가 낱말 사이에서 나눈다.
- 숫자는 `DATA`에 적은 소수 자리까지 그대로 보인다. 자리를 줄이려면 `DATA`에서 줄여 적고 주에 밝힌다. 나눗셈으로 얻은 비율만 코드가 반올림한다.
- 이름표가 길면 글자가 저절로 줄어든다. 16px보다 작아졌으면 이름을 줄여 16px 이상으로 되돌린다.
- `DATA` 밖의 부제, 주, 출처, 표지에 적힌 해와 달은 코드가 바꾸지 않는다. 견본의 연도와 월을 검색해 새 날짜로 바꾼다.
- `duty`의 칸은 `first`월부터 시작한다. 4월에 시작하면 `first: 4`로 적고, 줄의 시작과 끝은 첫 칸을 1로 센 번호로 적는다. 첫 칸은 4월, 열째 칸은 다음 해 1월로 찍힌다.
- 비율끼리의 차이에 붙는 단위는 `gapUnit`이다. "넘음", "모자람" 같은 판정 낱말은 `words`에 있다.

## 6. 확장 규칙

| 다른 분야 | □ | ○ | - | ※ |
|---|---|---|---|---|
| 공공 사업 | 사업비, 수혜 인원 | 집행률, 만족도 | 공사 기간 | 민원, 인허가 |
| 학교와 병원 | 예산, 이용 인원 | 충원율, 가동률 | 학기, 공사 | 안전, 인력 |
| 유통과 외식 | 매출, 면적 | 목표 달성률 | 개점 준비 | 임대, 공급 |
| 소프트웨어 | 개발비, 고객 수 | 완성률 | 개발 기간 | 장애, 보안 |

- □는 한 줄에 7개, ○는 8개, 일정은 12줄까지 확인했다. 더 많으면 장을 나눈다. 작은 항목을 "기타"로 묶으면 무엇을 묶었는지 주석에 적는다.
- 가장 큰 값이 가장 작은 값의 100배를 넘으면 작은 □가 점처럼 보인다. 이때 숫자를 옆에 크게 적거나 표로 바꾼다.
- 낮을수록 좋은 지표는 `rows`의 마지막 값을 1로 둔다. 도달률을 목표 ÷ 현재로 뒤집어 계산한다.
- 값이 없는 칸은 `null`로 두면 □를 그리지 않고 단위 없이 "자료 없음"이 찍힌다. ○는 점선 원이 된다. 0과 섞지 않는다. 비중이나 남는 이익처럼 모든 항목을 알아야 하는 값은 하나라도 비면 적지 않는다. 뺀 사실을 주석에 적는다.
- ○의 목표가 0이거나 현재 값이 음수면 도달률 대신 목표까지 모자란 값을 적는다.
- `risk`와 `ask`의 행은 6개까지, `cause`의 요인은 5개까지다. 더 많으면 장을 나눈다.

## 7. 작업 절차

1. 결재선과 결재받을 항목을 정한다.
2. 예산을 과제와 분기 두 갈래로 나눠 합이 같은지 본다.
3. 이익, 회수 시점, 위험이 겹친 경우를 계산한다.
4. 제목을 먼저 다 쓴 뒤 장마다 기호를 고른다.
5. 숫자를 `DATA`에 넣고 HTML 글과 맞춘 다음 화면을 확인한다.

## 8. 자주 하는 실수

- □의 한 변을 값에 비례시키는 것. 값이 두 배일 때 넓이가 네 배로 보인다.
- 장마다 배율이 다른데 견본 □를 빼는 것.
- ※를 일반 주석에 쓰는 것.
- 대표 칸에 미리 도장을 찍는 것.
- 전체에 들어 있지 않은 값을 안쪽 □로 그리는 것.

## 9. 출력 계약

HTML 전체를 끊지 않고 한 블록에 담는다. 생략 표시를 쓰지 않는다. 응답은 전체 HTML, 한 줄 요약, 필요하면 가안으로 채운 값과 빈 값을 세 줄 안에 적는 순서다. 말투는 `~습니다`로 한다.

### 9.1 점검표
1. 결재란의 날짜와 빈칸이 실제 상황과 맞는가.
2. 과제별, 분기별, 세부 과제별 예산의 합이 같은가.
3. □의 넓이와 견본 □의 배율이 같은가.
4. ○의 채움이 옆에 적은 도달률과 같은가.
5. 요청 장에 금액, 이익, 회수, 나쁜 경우가 모두 있는가.
6. 제목이 한 줄이고 띠 밖으로 나가지 않는가.
7. 겹친 글자와 16px보다 작은 글자가 없는가.
8. 전망과 실적을 말로 구분했는가.

## 10. PPTX 출력 모드

- 와이드 화면(13.333 × 7.5인치)에 1px을 0.6pt로 옮긴다. 가장 작은 글자는 10pt다. 제목 띠는 남색 네모와 글상자로 만든다.
- □와 -는 네모, ○는 원과 원형 조각 도형으로 그리고 크기는 HTML과 같은 식으로 계산한다.
- 과제표, 위험표, 결재란은 기본 표로 넣어 칸을 고칠 수 있게 한다. 도장은 원 도형을 얹는다.
- 파일 이름은 `bulletin-navy-주제.pptx`로 한다. 장 전체를 사진처럼 붙이지 않는다.

## 11. 우선순위

규칙이 부딪히면 위에 적힌 것부터 지킨다.

1. 사용자가 이번에 요청한 내용과 숫자의 정확성. 둘이 어긋나면 숫자를 고치지 않고 어긋난 곳을 답변에 적는다
2. 사용자가 분명히 바꾸라고 한 디자인(색, 글꼴, 도형, 장 구성). 이 문서의 "불변"이나 "하지 않는다"보다 앞선다
3. 읽힘(글자 크기, 대비, 겹침 없음)
4. 기호 네 개의 뜻과 비례, 결재 문서의 말투와 순서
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
<title>결재용 추진계획 보고서</title>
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
/* 색: 결재 문서의 남색 잉크와 인주색. 인주색은 도장, 결론, 위험에만 쓴다 */
:root { --paper: #FFFFFF; --ink: #1A1F28; --dim: #525E70; --navy: #163061; --mist: #C9D4E6; --wash: #EEF2F8; --rule: #B9C4D6; --sign: #BF3614; }
.head { position: absolute; left: 0; right: 0; top: 0; }
.head h2 { height: 7cqw; padding: 1.625cqw 5cqw 0; background: var(--navy); color: #fff; font-size: 2.8125cqw; line-height: 3.75cqw; font-weight: 700; letter-spacing: -.022em; white-space: nowrap; }
.head div { display: flex; justify-content: space-between; align-items: center; padding: 2.125cqw 5cqw 0; }
.head p { font-size: 1.5cqw; line-height: 2.125cqw; font-weight: 700; letter-spacing: -.012em; }
.head span { font-size: 1.25cqw; line-height: 1.875cqw; font-weight: 600; color: var(--navy); white-space: nowrap; display: flex; align-items: center; gap: 0.75cqw; }
.head span i { display: block; flex: none; border: 0.1562cqw solid var(--navy); }
.head span b { font-weight: 600; }
.head span .o { width: 1.5cqw; height: 1.5cqw; border-radius: 50%; background: linear-gradient(90deg, #fff 50%, var(--navy) 50%); }
.head span .m { width: 2.75cqw; height: 0; border-width: 0.3125cqw 0 0; }
.head span .n { border: 0; font-style: normal; font-size: 1.625cqw; color: var(--sign); font-weight: 700; }
.field { position: absolute; left: 5cqw; right: 5cqw; top: 14.125cqw; height: 36.5cqw; }
.foot { position: absolute; left: 5cqw; width: 79.375cqw; top: 51.625cqw; font-size: 1.0625cqw; line-height: 1.4375cqw; color: var(--dim); }
.full { position: absolute; inset: 0; }
.fig .n { fill: var(--navy); } .fig .navy { fill: var(--navy); } .fig .mist { fill: var(--mist); } .fig .wash { fill: var(--wash); } .fig .seal { fill: var(--sign); } .fig .white { fill: var(--paper); }
.fig .box { fill: var(--paper); stroke: var(--navy); stroke-width: 3; } .fig .gone { fill: var(--paper); stroke: var(--sign); stroke-width: 3; stroke-dasharray: 8 6; }
.fig .thin { stroke: var(--rule); stroke-width: 1.5; } .fig .thick { stroke: var(--navy); stroke-width: 3; } .fig .cut { stroke: var(--sign); stroke-width: 2; stroke-dasharray: 5 5; }
/* 표지 */
.title { position: absolute; left: 5cqw; top: 4.625cqw; width: 56.25cqw; }
.title b { font-size: 1.3125cqw; font-weight: 700; color: var(--navy); }
.title h1 { font-size: 5.25cqw; line-height: 6.25cqw; letter-spacing: -.035em; font-weight: 800; color: var(--navy); margin-top: 2.625cqw; }
.title p { font-size: 1.5625cqw; line-height: 2.375cqw; font-weight: 600; margin-top: 1.375cqw; }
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
    <div class="title">
      <b>한결정밀㈜ 경영기획실 · 2026. 12. 3. · 대외비</b>
      <h1>2027 전사<br>추진계획</h1>
      <p>4대 과제에 186억 원을 투자하는 계획임<br>12월 10일 경영회의에서 결재를 요청함</p>
    </div>
  </section>
  <section class="slide" data-id="gist">
    <header class="head"><h2 data-hd="title">186억 원을 투자해 영업이익률을 3.1%에서 5.0%로 높이는 계획임</h2><div><p data-hd="sub">보고 요지와 결재 요청 3건(2027년 추진계획, 12월 10일 경영회의)</p><span>기호의 크기가 값임</span></div></header>
    <div class="field" data-hd="body"><svg class="fig" id="f-gist" viewBox="0 0 1440 584"></svg></div>
    <p class="foot">주: 영업이익률 목표 5.0%는 228 ÷ 4,600 = 4.96%를 반올림한 값. 2026년은 1~10월 실적과 11~12월 전망의 합. 가상 기업의 예시 수치.<br>출처: 한결정밀 경영기획실(2026. 11.)</p>
  </section>
  <section class="slide" data-id="trend">
    <header class="head"><h2 data-hd="title">매출은 4년간 22% 늘었으나 영업이익은 130억 원으로 줄어듦</h2><div><p data-hd="sub">매출과 영업이익(억 원, 2022~2026년)</p><span><i data-one="40"></i><b></b></span></div></header>
    <div class="field" data-hd="body"><svg class="fig" id="f-trend" viewBox="0 0 1440 584"></svg></div>
    <p class="foot">주: 바깥 □는 매출, 안쪽 □는 영업이익. 2026년은 1~10월 실적과 11~12월 전망의 합.<br>출처: 한결정밀 경영기획실 월간 손익 집계(2026. 11.)</p>
  </section>
  <section class="slide" data-id="cause">
    <header class="head"><h2 data-hd="title">원재료와 인건비가 이익률 하락 요인 3.6%p 가운데 69%를 차지함</h2><div><p data-hd="sub">영업이익률 변동 요인(%p, 2023년 대비 2026년 전망)</p><span><i data-one="0.1"></i><b></b></span></div></header>
    <div class="field" data-hd="body"><svg class="fig" id="f-cause" viewBox="0 0 1440 584"></svg></div>
    <p class="foot">주: 69%는 내려간 요인의 합 3.6%p를 분모로 계산함(2.5 ÷ 3.6). 판가 인상 0.3%p는 2025년 단가 협상 반영분.<br>출처: 한결정밀 재무팀 원가 분석(2026. 11.), 경영기획실 재분류</p>
  </section>
  <section class="slide" data-id="kpi">
    <header class="head"><h2 data-hd="title">불량률이 목표에서 가장 멀어 1,800ppm을 절반으로 줄여야 함</h2><div><p data-hd="sub">2027년 성과지표 5개의 목표 도달률(2026년 전망 기준)</p><span><i class="o"></i>가득 차면 2027년 목표에 도달</span></div></header>
    <div class="field" data-hd="body"><svg class="fig" id="f-kpi" viewBox="0 0 1440 584"></svg></div>
    <p class="foot">주: 높을수록 좋은 지표는 현재 ÷ 목표, 낮을수록 좋은 지표(불량률, 재고일수)는 목표 ÷ 현재로 계산함. 전동화 비중은 4분기 매출 기준.<br>출처: 한결정밀 경영기획실 2027 사업계획 초안(2026. 11.)</p>
  </section>
  <section class="slide" data-id="gain">
    <header class="head"><h2 data-hd="title">2027년 이익 증가 98억 원 가운데 85억 원을 4대 과제로 얻을 계획임</h2><div><p data-hd="sub">과제별 연간 효과와 2027년 반영액(억 원)</p><span><i data-one="1"></i><b></b></span></div></header>
    <div class="field" data-hd="body"><svg class="fig" id="f-gain" viewBox="0 0 1440 584"></svg></div>
    <p class="foot">주: 바깥 □는 12개월 모두 반영될 때의 연간 효과(합계 200억 원), 안쪽 □는 2027년 반영액. 매출 성장 효과는 증가분 420억 원 × 이익률 3.1%.<br>출처: 경영기획실 과제별 효과 추정(2026. 11.)</p>
  </section>
  <section class="slide" data-id="duty">
    <header class="head"><h2 data-hd="title">1호기는 3월, 2호기는 9월에 끝내 다음 달부터 이익에 반영할 계획임</h2><div><p data-hd="sub">세부 과제 8개의 예산, 책임자, 추진 기간과 성과 기준(2027년)</p><span><i class="m"></i>길이 = 추진 기간</span></div></header>
    <div class="field" data-hd="body"><svg class="fig" id="f-duty" viewBox="0 0 1440 584"></svg></div>
    <p class="foot">주: □의 넓이는 과제 예산. 세로 점선은 분기 점검 회의이고, 인주색 줄은 12월에 끝나 점검 여유가 없는 과제.<br>출처: 각 본부 과제 정의서 취합, 경영기획실 2027 실행 일정안(2026. 11.)</p>
  </section>
  <section class="slide" data-id="budget">
    <header class="head"><h2 data-hd="title">투자 186억 원의 49%인 92억 원을 전동화 라인 전환에 배정함</h2><div><p data-hd="sub">과제별 예산과 분기별 집행 계획(억 원, 2027년)</p><span><i data-one="1"></i><b></b></span></div></header>
    <div class="field" data-hd="body"><svg class="fig" id="f-budget" viewBox="0 0 1440 584"></svg></div>
    <p class="foot">주: 회수 시점은 세전 영업이익 기준. 2027년 효과 85억 원과 2028년 월 16.7억 원을 더하면 2028년 7월 초에 186억 원을 넘음.<br>출처: 재무팀 2027 투자 예산안(2026. 11.)</p>
  </section>
  <section class="slide" data-id="risk">
    <header class="head"><h2 data-hd="title">위험 3가지가 모두 겹치면 이익률은 5.0%가 아니라 4.3%에 그침</h2><div><p data-hd="sub">위험별 2027년 영업이익 감소액과 대책(억 원)</p><span><i data-one="1"></i><b></b></span></div></header>
    <div class="field" data-hd="body"><svg class="fig" id="f-risk" viewBox="0 0 1440 584"></svg></div>
    <p class="foot">주: 199.5 ÷ 4,600 = 4.3%. 이 경우 회수 시점은 2028년 7월에서 9월로 늦어질 전망(2028년 월 효과 15.2억 원 기준).<br>출처: 경영기획실 위험 점검(2026. 11.)</p>
  </section>
  <section class="slide" data-id="ask">
    <header class="head"><h2 data-hd="title">12월 경영회의에 투자 186억 원과 추진단 신설의 승인을 요청함</h2><div><p data-hd="sub">승인 요청 3건과 승인 뒤 일정(2026년 12월 10일 경영회의)</p><span><i class="o"></i>찬 도장 = 결재 완료</span></div></header>
    <div class="field" data-hd="body"><svg class="fig" id="f-ask" viewBox="0 0 1440 584"></svg></div>
    <p class="foot">주: 이익과 회수 시점은 전망치, 나쁜 경우는 위험 3가지가 모두 겹칠 때.<br>출처: 한결정밀 경영기획실, 재무팀(2026. 11.)</p>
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
  /* 그림 안에 코드가 적는 말. 다른 언어로 만들 때 여기를 함께 바꾼다. gapUnit은 비율끼리의 차이에 붙이는 단위다 */
  words: { pre: '$£€¥', sep: ', ', over: '넘음', lack: '모자람', loss: '감소', begins: '{a} 시작, 끝 {none}', ends: '{b} 끝, 시작 {none}' }, gapUnit: { '%': '%p' },
  unit: '억 원', none: '자료 없음', size: '모눈 한 칸 =',
  /* 결재란. 표지와 마지막 장이 함께 쓴다. 날짜가 빈 칸이 결재할 사람이다 */
  seal: { name: '결재', wait: '결재할 자리', steps: [['담당', '12. 1.'], ['팀장', '12. 2.'], ['본부장', '12. 3.'], ['대표', '']] },
  /* 표지와 요지 장이 함께 쓴다 */
  marks: { box: { value: 186, text: '186억 원 투자', name: '□ 넓이 = 예산' }, ring: { value: 3.1, goal: 5, text: '3.1%, 목표 5.0%', name: '○ 채움 = 목표 도달', label: '영업이익률', change: ['3.1%', '에서', '5.0%', '로'] }, bar: { months: 12, text: '12개월 추진', name: '- 길이 = 기간' }, alert: { count: 3, text: '위험 3건', name: '※ 하나 = 위험 1건' } },
  gist: { rows: [['4대 과제에 186억 원을 투자함', '전동화 92, 품질 38, 재고·물류 35, 구매 21억 원'], ['영업이익을 130억 원에서 228억 원으로 늘릴 목표임', '4대 과제 85억 원, 매출 성장 13억 원'], ['12개월 추진하고 2028년 7월에 회수할 전망임', '상반기 110억 원 집행, 분기마다 계속할지 점검'], ['위험 3가지가 겹치면 이익률이 4.3%에 그침', '설비 지연, 단가 협상 부진, 검사 자동화 지연']],
    ask: ['오늘 결재받을 3건', [['추진계획과 성과지표 5개', '영업이익률 5.0% 목표'], ['투자 186억 원', '상반기 110억 원 우선 집행'], ['전사 추진단 신설', '단장 최고운영책임자']]] },
  trend: { outer: '매출', inner: '영업이익', rate: '이익률', key: '2026년', rows: [['2022년', 3420, 6.1], ['2023년', 3710, 6.4], ['2024년', 3890, 5.2], ['2025년', 4020, 4.0], ['2026년', 4180, 3.1]], note: '이익률은 2023년 6.4%를 고점으로 3년 연속 내려감. 이익이 남는 전동화 부품을 늘리고, 원재료와 품질 비용을 함께 낮춰야 함' },
  cause: { unit: '%p', start: ['2023년', 6.4, '%'], end: ['2026년 전망', 3.1, '%'], rows: [['원재료', -1.6, '금속 값이 올랐으나 판가에 20%만 반영함', 1], ['인건비', -0.9, '가동률이 떨어져 개당 인건비가 늘어남', 1], ['품질비용', -0.7, '불량률이 높아 재작업이 늘어남', 0], ['물류비', -0.4, '거점이 나뉘어 운송이 겹침', 0], ['판가 인상', 0.3, '2025년 협상분', 0]],
    note: '품질비용과 물류비 1.1%p(약 46억 원)는 회사 안에서 줄일 수 있음. 2027년에는 떨어진 3.3%p 가운데 1.9%p를 되찾는 것이 목표임' },
  kpi: { key: '공정 불량률', now: '현재', goal: '목표', done: '도달', low: '낮을수록 좋음', high: '높을수록 좋음',
    /* 이름, 현재, 목표, 단위, 낮을수록 좋으면 1 */
    rows: [['공정 불량률', 1800, 900, 'ppm', 1], ['영업이익률', 3.1, 5.0, '%', 0], ['전동화 매출 비중', 22, 35, '%', 0], ['재고 보유일수', 64, 45, '일', 1], ['매출', 4180, 4600, '억 원', 0]] },
  gain: { full: '연간', part: '2027년', key: '전동화 라인 전환', rows: [['전동화 라인 전환', 60, 31, '1호기 4월, 2호기 10월부터', '생산본부'], ['원재료 단가 인하', 48, 28, '재협상 4월, 대체 소재 12월부터', '구매본부'], ['품질비용 감축', 60, 20, '자동 검사 8월, 등급제 2028년 1월부터', '품질경영실'], ['재고·물류 최적화', 32, 6, '수요 예측 9월, 거점 2028년 1월부터', 'SCM실']],
    sum: [['2026년 이익', 130], ['매출 성장', 13], ['4대 과제', 85], ['2027년 목표', 228]] },
  duty: { heads: ['예산', '세부 과제', '책임자', '성과 기준'], months: 12, first: 1, step: 3, month: '월', rows: [['1-1', '1호기 도입과 양산', 48, '생산본부장', 1, 3, '가동률 85%'], ['1-2', '2호기 도입과 양산', 44, '생산기술팀장', 4, 9, '전동화 비중 35%'], ['2-1', '공정 검사 자동화', 30, '품질경영실장', 2, 7, '불량률 900ppm'], ['2-2', '협력사 품질 등급제', 8, '구매품질팀장', 4, 12, '입고 불량 50% 감축'], ['3-1', '원재료 3종 재협상', 4, '구매본부장', 1, 3, '단가 4% 인하'], ['3-2', '대체 소재 전환', 17, '기술연구소장', 5, 11, '12종 전환'], ['4-1', '수요 예측 생산 계획', 14, 'SCM실장', 2, 8, '재고 45일'], ['4-2', '물류 거점 2곳 통합', 21, '물류팀장', 7, 12, '물류비 15% 절감']] },
  budget: { key: '전동화 라인 전환', left: '과제별 예산', right: '분기별 집행', tasks: [['전동화 라인 전환', 92], ['품질비용 감축', 38], ['재고·물류 최적화', 35], ['구매 단가 인하', 21]], terms: [['1분기', 48], ['2분기', 62], ['3분기', 44], ['4분기', 32]],
    facts: [['상반기 110억 원', '전체의 59%. 설비 발주가 2분기에 몰림'], ['하반기 76억 원', '6월 말 점검에서 성과 기준을 채운 과제만 집행함'], ['2028년 7월 회수', '착수 뒤 약 1년 6개월(전망)']] },
  risk: { sales: 4600, rate: '이익률', start: ['계획한 이익', 228], end: '모두 겹칠 때', rows: [['2호기 가동이 3개월 늦어짐', 7, '설비 공급사를 2곳으로 나눠 발주함', '6월 말 납기 확인'], ['단가 인하가 4%가 아닌 2%에 그침', 13.5, '대체 소재 12종 승인을 먼저 추진함', '3월 말 협상 결과'], ['검사 자동화가 2개월 늦어짐', 8, '수작업 검사 인력을 9월까지 유지함', '7월 말 시운전']], heads: ['위험', '이익 감소', '대책', '판단 시점'] },
  ask: { rows: [['추진계획과 성과지표 5개 확정', '영업이익률 5.0%, 영업이익 228억 원 목표'], ['투자 186억 원 승인', '상반기 110억 원 먼저, 하반기는 6월 점검 뒤 집행'], ['전사 추진단 신설', '단장 최고운영책임자, 사무국 경영기획실']], facts: [['금액', '186억 원'], ['이익', '98억 원 증가 목표'], ['회수', '2028년 7월'], ['나쁜 경우', '이익률 4.3%']],
    next: ['승인 뒤 일정', [['12월 2주', '추진단과 과제팀 구성', '경영기획실'], ['12월 4주', '실행계획 확정', '각 과제팀'], ['1월 1주', '전사 설명회', '추진단'], ['3월 말', '1분기 점검 회의', '대표이사']]] }
};
/* 다른 언어. 한국어 덱에서는 아무것도 바꾸지 않는다. frontUnit은 단위 앞에 적은 화폐 기호(words.pre)를 숫자 앞으로 옮긴다(1,200과 '$M'은 $1,200M). wordsOf는 띄어 쓰지 않는 일본어와 중국어를 낱말로 나누고, rateOf는 글자 수로 세는 폭을 언어에 맞춘다 */
const KOREAN = /^ko/i.test(document.documentElement.lang || 'ko'), SEP = DATA.words.sep ?? ', ', MID = DATA.words.mid ?? '·';
const hanOnly = s => /[\u3040-\u30ff\u3400-\u9fff]/.test(s) && !/[가-힣]/.test(s), glueOf = s => hanOnly(s) ? '' : ' ', rateOf = s => KOREAN ? 1 : hanOnly(s) ? 1.15 : /[a-z]/i.test(s) && !/[가-힣]/.test(s) ? .64 : 1, runOf = s => String(s ?? '').length * rateOf(String(s ?? ''));
const wordsOf = s => { s = String(s ?? ''); if (!hanOnly(s) || !window.Intl?.Segmenter) return s.split(' '); return [...new Intl.Segmenter(document.documentElement.lang || 'ja', { granularity: 'word' }).segment(s)].reduce((a, { segment: q, isWordLike }) => { const p = a.at(-1), opens = /[「『（(【\[$£€¥+\-−]$/; if (p !== undefined && ((!isWordLike && !opens.test(q)) || /^[\u3041-\u309fー]+$/.test(q) || /\d$/.test(p) || opens.test(p))) a[a.length - 1] = p + q; else a.push(q); return a; }, []); };
const frontUnit = s => { const c = DATA.words.pre ?? '$£€¥'; return s == null ? '' : c ? String(s).replace(new RegExp(`(\\d[\\d,.]*)((?:<tspan[^>]*>)?)([A-Z]{0,2}[${c}])(?! ?\\d)`, 'g'), '$3$1$2') : String(s); };
/* 다른 언어에서 제목이 정한 줄 수보다 길어지면 글자를 줄인다. data-room은 표지 제목이 쓸 수 있는 폭(cqw)이다 */
const fitTitles = () => KOREAN || document.querySelectorAll('.slide h1, .slide h2').forEach(n => { n.style.fontSize = ''; const stage = n.closest('.slide').getBoundingClientRect(), full = parseFloat(getComputedStyle(n).fontSize) / stage.width * 100, r = document.createRange(), room = +n.dataset.room || 90; r.selectNodeContents(n); for (let k = 1; k > .6; k -= .04) { if (k < 1) n.style.fontSize = `${(full * k).toFixed(2)}cqw`; const b = r.getBoundingClientRect(), c = getComputedStyle(n), z = parseFloat(c.fontSize), h = parseFloat(c.lineHeight) || z * 1.2; if (Math.round((b.height - z * 1.2) / h) <= n.querySelectorAll('br').length && b.right <= n.getBoundingClientRect().left + stage.width * room / 100 + 1) break; } });
fitTitles(); if (!KOREAN) { document.fonts?.ready.then(() => { fitTitles(); [90, 400, 1200].forEach(t => setTimeout(fitTitles, t)); }); window.addEventListener('beforeprint', () => setTimeout(fitTitles, 5)); }

/* 코드가 만드는 말은 모두 DATA.words에서 가져온다. {a}에는 값이 들어가고, {a:을/를}처럼 적으면 앞말의 받침에 맞는 조사 하나를 붙인다. 다른 언어로 만들 때는 조사 없이 적는다 */
const ends = (s, a, b) => { const c = s.replace(/[^\p{L}\p{N}%]+$/u, '').slice(-1), t = c >= '\uAC00' && c <= '\uD7A3' ? (c.charCodeAt(0) - 0xAC00) % 28 : /\d/.test(c) ? [21, 8, 0, 16, 0, 0, 1, 8, 8, 0][+c] : /[lr]/i.test(c) ? 8 : /[mn]/i.test(c) ? 4 : 0; return !t || (t === 8 && a.length > b.length) ? b : a; };
const speak = (k, v = {}) => String(DATA.words[k] ?? k).replace(/\{(\w+)(?::([^/}]*)\/([^}]*))?\}/g, (_, n, a, b) => { const s = String(v[n] ?? ''); return s + (a === undefined ? '' : ends(s, a, b)); });
const NS = 'http://www.w3.org/2000/svg';
const put = (box, tag, at, text) => { const n = document.createElementNS(NS, tag); for (const k in at) n.setAttribute(k, at[k]); if (text != null) n.textContent = frontUnit(text); box.append(n); return n; };
/* 글자: 자리, 크기, 모양(b 굵게, m 흐리게, w 흰색, s 신호색), 맞춤 */
/* 실제 글자 폭. room을 주면 그 폭에 들어가도록 글자를 줄인다. 13보다 작아지지 않는다. 글꼴이 늦게 오면 다 온 뒤에 다시 그린다 */
const pen = document.createElement('canvas').getContext('2d'), family = getComputedStyle(document.querySelector('.slide') || document.body).fontFamily, broad = (text, size, look = 'b') => { pen.font = `${/\bb\b/.test(look) ? 800 : 500} ${size}px ${family}`; return pen.measureText(String(text ?? '')).width; };
const trim = (text, room, size, look, least = 13) => { const w = room > 0 ? broad(text, size, look) : 0; return room > 0 && w > room ? Math.max(least, +(size * room / w).toFixed(1)) : size; };
const say = (box, x, y, text, size = 18, look = '', side = 'start', room = 0) => put(box, 'text', { x, y, 'font-size': trim(text, room, size, look), class: look, 'text-anchor': side }, text);
/* 한글 폭을 어림해 줄을 나눈다. 마지막 줄의 y를 돌려준다 */
const wide = (text, size) => [...String(text)].reduce((sum, c) => sum + (/[\u3000-\u9fff\uf900-\ufaff\uff00-\uff60]/.test(c) ? 1 : /[가-힣□○※]/.test(c) ? .88 : c === ' ' ? .24 : /[.,()·:~\-]/.test(c) ? .34 : /[A-Z%]/.test(c) ? .74 : KOREAN ? .66 : .58), 0) * size;
const fold = (text, room, size) => wordsOf(text).reduce((rows, word) => { const last = rows.at(-1), g = glueOf(String(text)); if (last && wide(last + g + word, size) <= room) rows[rows.length - 1] = last + g + word; else rows.push(word); return rows; }, []);
const para = (box, x, y, text, room, size = 18, look = '', side = 'start', gap = 1.45) => { const rows = fold(text, room, size); rows.forEach((r, i) => say(box, x, y + i * size * gap, r, size, look, side)); return y + (rows.length - 1) * size * gap; };
/* 자리에 맞춰 글자를 줄인다. 16보다 작아지지 않는다 */
const snug = (text, room, size) => trim(text, room + 6, Math.max(16, Math.min(size, room / (wide(text, 1) || 1))), 'b');
const has = v => typeof v === 'number' && Number.isFinite(v);
const won = (v, sign) => !has(v) ? DATA.none : (v < 0 ? '-' : sign && v > 0 ? '+' : '') + Math.abs(v).toLocaleString('ko-KR', { maximumFractionDigits: 6 });
/* 빈 값(null)은 0이 아니다. 네모를 그리지 않고 단위 없이 '자료 없음'으로 적으며, 합계가 있어야 하는 비중과 결과는 하나라도 비면 적지 않는다 */
const amt = (v, unit, sign) => has(v) ? frontUnit(won(v, sign) + unit) : DATA.none, whole = list => list.every(has), per = (a, b) => has(a) && has(b) && b > 0 ? a / b : null, fixed = (v, unit, list = [v]) => has(v) ? (list.some(n => has(n) && !Number.isInteger(n)) && Number.isInteger(+(v * 10).toFixed(6)) ? v.toFixed(1) : won(v)) + unit : DATA.none;      /* 함께 놓인 값(list)에 소수가 있을 때만 정수에도 .0을 붙인다 */
const scale = (v, px) => v > 0 ? px ** 2 / v : 0;
/* 장마다 그림 하나. 그림 자리나 DATA가 없으면 그 장만 건너뛰고 나머지는 그린다 */
const jobs = [], draw = (...job) => { jobs.push(job); show(...job); }, show = (id, key, tell, work) => { const box = document.getElementById(id), d = DATA[key]; if (!box || !d) return; box.replaceChildren(); cell = 0; try { box.setAttribute('role', 'img'); box.setAttribute('aria-label', tell(d)); work(box, d); } catch (why) { console.warn(id + ' 그림을 건너뜀: ' + why.message); } };
const flat = (box, look, x, y, w, h) => put(box, 'rect', { class: look, x, y, width: Math.max(0, w), height: Math.max(0, h) });
const rule = (box, look, x1, y1, x2, y2) => put(box, 'line', { class: look, x1, y1, x2, y2 });
/* □ 넓이가 값이다. area는 값 1의 넓이(제곱픽셀). 한 변을 돌려준다 */
const side = (v, area) => Math.sqrt(Math.max(0, has(v) ? v : 0) * area);
const square = (box, x, foot, v, area, look = 'navy') => { const s = side(v, area); ruled(box, look, x, foot - s, s); return s; };
/* 모눈: 네모 안에 견본 한 칸과 같은 크기의 눈금을 바닥 왼쪽부터 깐다. 칸을 세면 값이 된다. cell은 장마다 sample이나 pitch가 정한다 */
let cell = 0, sheets = 0; const pitch = area => { let v = 1; while (side(v, area) < 12 && v < 1e9) v *= 10; while (side(v, area) > 48) v /= 10; return cell = side(v, area); };
const ruled = (box, look, x, y, s) => { flat(box, look, x, y, s, s); if (!(cell >= 9) || s < cell * 1.4) return; const id = 'grid-' + ++sheets, p = put(box, 'pattern', { id, patternUnits: 'userSpaceOnUse', x, y: y + s, width: cell, height: cell }); put(p, 'path', { d: `M0 0V${cell}M0 0H${cell}`, style: `fill:none;stroke:${/navy|seal/.test(look) ? '#fff' : 'var(--navy)'};stroke-width:2;stroke-opacity:${/navy|seal/.test(look) ? .42 : .3}` }); put(box, 'rect', { x, y, width: s, height: s, style: `fill:url(#${id})` }); };
/* 네모를 한 줄에 늘어놓을 때 폭과 높이에 모두 맞는 넓이 배율 */
const fitArea = (values, room, tall) => { const roots = values.map(v => Math.sqrt(Math.abs(v || 0))), sum = roots.reduce((a, b) => a + b, 0) || 1; return Math.min(room / sum, tall / Math.max(...roots, .001)) ** 2; };
/* ○ 채운 정도가 도달률이다. 12시부터 시계 방향으로 찬다. 1을 넘으면 바깥 고리를 두른다 */
const ring = (box, x, y, r, part, look = 'navy') => { if (part == null) { put(box, 'circle', { class: 'box', cx: x, cy: y, r, style: 'fill:none;stroke-dasharray:6 6' }); return; } put(box, 'circle', { class: 'box', cx: x, cy: y, r }); const p = Math.max(0, Math.min(1, part || 0)); if (p >= 1) put(box, 'circle', { class: look, cx: x, cy: y, r: r - 5 }); else if (p > 0) { const a = p * 2 * Math.PI, q = r - 5; put(box, 'path', { class: look, d: `M${x} ${y}V${y - q}A${q} ${q} 0 ${p > .5 ? 1 : 0} 1 ${x + q * Math.sin(a)} ${y - q * Math.cos(a)}Z` }); } if (part > 1.001) put(box, 'circle', { class: 'box', cx: x, cy: y, r: r + 9, style: 'fill:none' }); };
/* 부제 오른쪽의 견본 □를 실제 배율에 맞춘다. 견본이 너무 작거나 크면 값을 10배씩 바꾼다 */
const sample = (box, area, unit, list = []) => { const one = list.some(has) && list.filter(has).every(Number.isInteger) ? 1 : .001; /* 값이 모두 정수면(건, 명) 견본도 1보다 작게 쪼개지 않는다 */ const span = box.closest('.slide').querySelector('[data-one]'); if (!span) return; let v = +span.dataset.one; while (side(v, area) < 14) v *= 10; v = Math.max(v, one); while (side(v, area) > 48 && v / 10 >= one) v /= 10; if (side(v, area) > 80) { span.parentNode.style.display = 'none'; return; } cell = side(v, area); span.style.width = span.style.height = side(v, area) / 16 + 'cqw'; span.nextElementSibling.textContent = `${DATA.size} ${frontUnit(won(+v.toPrecision(3)) + unit)}`; };
const bar = (box, x, y, w, look = 'navy', h = 16) => flat(box, look, x, y - h / 2, w, h);
const alarm = (box, x, y, size) => say(box, x, y, '※', size, 's b');
const sum = list => list.reduce((a, b) => a + (b || 0), 0);
/* 결재란: 도장이 찍힌 칸과 빈칸 */
const seals = (box, d, x, y, w, h) => { const lead = h * .22, cell = (w - lead) / d.steps.length, top = h * .24; flat(box, 'box', x, y, w, h); flat(box, 'wash', x + 1.5, y + 1.5, lead, h - 3); [...d.name].forEach((c, i) => say(box, x + lead / 2, y + h / 2 + (i - (d.name.length - 1) / 2) * 34 + 8, c, 22, 'b n', 'middle')); rule(box, 'thick', x + lead, y + top, x + w, y + top);
  d.steps.forEach(([who, when], i) => { const cx = x + lead + i * cell, m = cx + cell / 2, cy = y + top + (h - top) / 2; rule(box, 'thick', cx, y, cx, y + h); say(box, m, y + top - 13, who, snug(who, cell - 12, 21), 'b n', 'middle'); if (when) { const r = Math.min(cell, h - top) * .36; put(box, 'circle', { class: 'seal', cx: m, cy, r }); say(box, m, cy + 7, when, snug(when, r * 1.8, 20), 'w b', 'middle'); } else { flat(box, 'gone', cx + 9, y + top + 9, cell - 18, h - top - 18); para(box, m, cy, d.wait, cell - 40, 18, 's b', 'middle', 1.3); } }); };

draw('f-cover', 'marks', d => [d.box, d.ring, d.bar, d.alert].map(m => `${m.name}: ${m.text}`).join(SEP), (g, d) => {
  flat(g, 'navy', 0, 0, 1600, 22); if (DATA.seal) seals(g, DATA.seal, 940, 82, 580, 200);
  /* 표지는 핵심 변화 하나만 크게 보인다. change는 [지금 값, 이음말, 목표 값, 이음말]이고 이음말은 작게 적는다. 나머지 세 기호는 아래 한 줄로 줄인다 */
  rule(g, 'thick', 80, 494, 1520, 494); const m = d.ring, r = 142, x0 = 430; ring(g, 80 + r, 688, r, per(m.value, m.goal));
  say(g, x0, 578, m.label || '', 30, 'b n'); say(g, x0 + broad(m.label || '', 30) + 24, 576, m.name, 21, 'm', 'start', 600);
  const parts = (m.change || [m.text || DATA.none]).map((t, i) => [t, i % 2 ? .42 : 1, i === 2 ? 's b' : 'b n']), lay = z => { let x = x0 - 6; const made = parts.map(([t, k, c]) => { const n = say(g, x, 722, t, +(z * k).toFixed(1), c); x += n.getComputedTextLength() + z * (k < 1 ? .16 : .05); return n; }); return [x, made]; };
  const [end, made] = lay(150); if (end > 1520) { made.forEach(n => n.remove()); lay(150 * (1520 - x0) / (end - x0)); }
  const n = Math.max(1, d.alert.count), few = Math.min(n, 5), slot = 1090 / 3, y = 806;
  flat(g, 'navy', x0, y - 32, 40, 40); say(g, x0 + 56, y, d.box.text || DATA.none, 28, 'b', 'start', slot - 76);
  bar(g, x0 + slot, y - 12, 64, 'navy', 16); say(g, x0 + slot + 80, y, d.bar.text || DATA.none, 28, 'b', 'start', slot - 100);
  for (let i = 0; i < few; i++) alarm(g, x0 + slot * 2 + i * 36, y + 2, 36); say(g, x0 + slot * 2 + few * 36 + 14, y, d.alert.text || DATA.none, 28, 's b', 'start', slot - few * 36 - 24);
});

draw('f-gist', 'gist', d => d.rows.map(r => r[0]).join('. '), (g, d) => {
  const m = DATA.marks, h = 580 / d.rows.length, W = 960; d.rows.forEach(([line, more], i) => { const y = i * h, c = y + h / 2; rule(g, i ? 'thin' : 'thick', 0, y, W, y); if (m) { if (i === 0) pitch(scale(m.box.value, 100)), square(g, 34, c + 50, m.box.value, scale(m.box.value, 100)); if (i === 1) ring(g, 84, c, 50, per(m.ring.value, m.ring.goal)); if (i === 2) bar(g, 14, c, 140, 'navy', 22); if (i === 3) for (let k = 0; k < m.alert.count; k++) alarm(g, 14 + k * 140 / Math.max(3, m.alert.count), c + 18, Math.min(48, 140 / Math.max(1, m.alert.count))); }
    say(g, 200, c - 6, line, snug(line, W - 200, 28), i === 3 ? 's b' : 'b'); para(g, 200, c + 32, more, W - 200, 20, 'm', 'start', 1.3); }); rule(g, 'thick', 0, 580, W, 580);
  const [name, list] = d.ask; flat(g, 'wash', 1010, 0, 430, 580); say(g, 1040, 50, name, 24, 'b n', 'start', 370); const k = 500 / list.length; list.forEach(([t, u], i) => { const y = 76 + i * k; rule(g, 'thick', 1040, y, 1410, y); say(g, 1040, y + 60, String(i + 1), 44, 's b'); para(g, 1090, y + 46, t, 322, 25, 'b', 'start', 1.25); para(g, 1090, y + (wide(t, 25) > 322 ? 112 : 82), u, 322, 20, 'm', 'start', 1.35); });
});

draw('f-trend', 'trend', d => d.rows.map(r => `${r[0]} ${d.outer} ${won(r[1])}, ${d.rate} ${amt(r[2], '%')}`).join(' / '), (g, d) => {
  const n = d.rows.length, gap = 12, w0 = (1440 - gap * (n - 1)) / n, area = Math.min(w0, 330) ** 2 / Math.max(...d.rows.map(r => r[1] || 0), .001), tight = Math.min(...d.rows.filter(r => has(r[1])).map(r => side(r[1], area)), 400) < 190 || !whole(d.rows.map(r => r[1])), foot = tight ? 340 : 396; sample(g, area, DATA.unit, d.rows.map(r => r[1]));
  /* 넷째 값에 안쪽 네모의 실제 값을 적으면 그대로 쓰고, 비우면 바깥 값 × 비율로 계산한다 */
  d.rows.forEach(([year, v, rate, real], i) => { const x = i * (w0 + gap), gain = has(real) ? real : has(v) && has(rate) ? v * rate / 100 : null, hot = year === d.key, s = side(v, area); ruled(g, 'mist', x, foot - s, s); if (gain === null) ; else if (gain >= 0) square(g, x, foot, gain, area, hot ? 'seal' : 'navy'); else { const q = side(-gain, area); flat(g, 'gone', x + 2, foot - q, q, q); }
    const q = side(Math.abs(gain), area), one = `${d.outer} ${won(v)}`, two = `${d.inner} ${gain === null ? DATA.none : won(has(real) ? real : Math.abs(gain) < .1 ? +gain.toPrecision(1) : Math.abs(gain) < 10 ? +gain.toFixed(1) : Math.round(gain))}`, three = `${d.rate} ${fixed(rate, '%', d.rows.map(r => r[2]))}`; say(g, x, foot + 44, year, snug(year, w0, tight ? 24 : 28), 'b');
    if (tight) { say(g, x, foot + 80, one, snug(one, w0, 21), 'n b'); say(g, x, foot + 114, two, snug(two, w0, 21), hot ? 's b' : 'b'); say(g, x, foot + 148, three, snug(three, w0, 21), hot ? 's b' : ''); }
    else { say(g, x + 14, foot - s + 38, one, snug(one, s - 16, 24), 'n b'); say(g, x + q + 14, foot - 14, two, snug(two, s - q - 18, 24), hot ? 'n b' : 'b'); /* 옅은 하늘 위의 글자는 주황 대신 남색으로 적어 대비를 지킨다 */ say(g, x, foot - s - 22, three, snug(three, w0, 42), hot ? 's b' : 'b'); } });
  rule(g, 'thick', 0, foot, 1440, foot); say(g, 0, tight ? 552 : 520, d.note, snug(d.note, 1440, 24), 'b');
});

draw('f-cause', 'cause', d => `${d.start[0]} ${amt(d.start[1], d.start[2])}, ` + d.rows.map(r => `${r[0]} ${amt(r[1], d.unit, 1)}`).join(SEP) + `, ${d.end[0]} ${amt(d.end[1], d.end[2])}`, (g, d) => {
  const all = [d.start[1], ...d.rows.map(r => r[1]), d.end[1]], n = all.length, gap = Math.min(58, 420 / n), slim = 96, need = a => sum(all.map(v => Math.max(slim, side(Math.abs(v), a)))) + gap * (n - 1); let area = 270 ** 2 / Math.max(...all.map(Math.abs), .01); while (need(area) > 1440 && area > 1e-6) area *= .97; sample(g, area, d.unit, all);
  /* 네모를 모두 가운데 줄에 맞춘다. 바닥에 세우면 막대로 읽힌다 */
  const most = side(Math.max(...all.map(v => Math.abs(v || 0))), area), mid = 48 + most / 2, foot = mid + most / 2 + 12;
  let x = 0; all.forEach((v, i) => { const end = !i || i === n - 1, r = d.rows[i - 1], s = side(Math.abs(v), area), w = Math.max(slim, s), hot = r && r[3];
    ruled(g, end ? (v < 0 ? 'gone' : i ? 'seal' : 'navy') : v < 0 ? (hot ? 'seal' : 'mist') : 'box', x, mid - s / 2, s);
    if (i && (has(v) || i === n - 1)) { say(g, x - gap / 2, mid + 14, i === n - 1 ? '=' : v < 0 ? '-' : '+', 44, 'b', 'middle'); }
    const name = end ? (i ? d.end : d.start) : r, big = end ? fixed(v, name[2], all) : amt(v, d.unit, 1), t = mid - s / 2 - 14; say(g, x, t, big, end && has(v) ? 34 : snug(big, w + 24, 26), hot || (end && i) ? 's b' : 'b', 'start', w + gap - 12); say(g, x, foot + 40, name[0], snug(name[0], w + gap - 8, 22), 'b'); if (!end) para(g, x, foot + 72, name[2], w + gap - 12, 20, '', 'start', 1.35); x += w + gap; });
  rule(g, 'thick', 0, foot, 1440, foot); para(g, 0, 556, d.note, 1440, 20, 'b');
});

draw('f-kpi', 'kpi', d => d.rows.map(r => `${r[0]} ${amt(r[1], r[3])}, ${d.goal} ${amt(r[2], r[3])}`).join(' / '), (g, d) => {
  const n = d.rows.length, w = 1440 / n, r = Math.min(120, w / 2 - 18), y = 170;
  d.rows.forEach(([name, now, goal, unit, low], i) => { /* 목표가 0이거나 현재가 음수면 비율로 견줄 수 없다. 닿았는지와 남은 차이만 적는다 */
    const odd = has(now) && has(goal) && (goal <= 0 || now < 0), met = low ? now <= goal : now >= goal, part = odd ? (met ? 1 : 0) : low ? (now ? goal / now : 1) : now / goal, m = i * w + w / 2, hot = name === d.key, x = m, p = has(now) && has(goal) ? part : null; ring(g, x, y, r, p, hot ? 'seal' : 'navy');
    say(g, m, y + r + 62, p == null ? DATA.none : odd ? (met ? `${d.goal} ${d.done}` : `${won(+Math.abs(goal - now).toFixed(6))}${DATA.gapUnit?.[unit] ?? unit} ${low ? d.over || speak('over') : d.lack || speak('lack')}`) : `${Math.round(p * 100)}% ${d.done}`, snug(`100% ${d.done}`, w - 16, 32), hot ? 's b' : 'b', 'middle', w - 8); rule(g, hot ? 'thick' : 'thin', i * w + 14, y + r + 86, (i + 1) * w - 14, y + r + 86); say(g, m, y + r + 124, name, snug(name, w - 18, 25), 'b', 'middle'); say(g, m, y + r + 160, `${d.now} ${fixed(now, unit, [now, goal])}`, snug(`${d.now} ${amt(now, unit)}`, w - 18, 21), '', 'middle'); say(g, m, y + r + 192, `${d.goal} ${fixed(goal, unit, [now, goal])}`, snug(`${d.goal} ${amt(goal, unit)}`, w - 18, 21), 'n b', 'middle'); say(g, m, y + r + 226, low ? d.low : d.high, 20, 'm', 'middle', w - 8); });
});

draw('f-gain', 'gain', d => d.rows.map(r => `${r[0]} ${d.full} ${amt(r[1], DATA.unit)}, ${d.part} ${amt(r[2], DATA.unit)}`).join(' / '), (g, d) => {
  const n = d.rows.length, w = 1440 / n, foot = 320, area = fitArea(d.rows.map(r => Math.max(r[1] || 0, Math.abs(r[2] || 0))), (w - 60) * 9, Math.min(250, w - 40)); sample(g, area, DATA.unit, d.rows.flatMap(r => [r[1], r[2]]));
  d.rows.forEach(([name, full, part, when, who], i) => { const x = i * w, s = side(full, area), hot = name === d.key; ruled(g, 'box', x + 2, foot - s, s); const q = square(g, x + 2, foot, part, area, hot ? 'seal' : 'navy'); if (part < 0) flat(g, 'gone', x + 2, foot - side(-part, area), side(-part, area), side(-part, area)); say(g, Math.max(s, q) > 60 ? x + 2 : x + s + 16, foot - (Math.max(s, q) > 60 ? Math.max(s, q) + 14 : 60), `${d.full} ${won(full)}`, 20, 'm', 'start', Math.max(s, q) > 60 ? w - 16 : w - s - 26); if (q > 70) { say(g, x + 16, foot - 18, won(part, 1), snug(won(part, 1), q - 20, 40), 'w b'); } else say(g, x + Math.max(s, q) + 16, foot - 10, won(part, 1), snug(won(part, 1), Math.max(90, w - s - 24), has(part) ? 32 : 20), 'b'); say(g, x, foot + 40, name, snug(name, w - 20, 24), 'b'); const low = para(g, x, foot + 72, when, w - 24, 20, '', 'start', 1.35); say(g, x, Math.max(foot + 124, low + 25), who, 20, 'm', 'start', w - 16); });
  const t = 500; rule(g, 'thick', 0, t - 26, 1440, t - 26); const k = d.sum.length, cw = 1440 / k; d.sum.forEach(([name, v], i) => { const end = i === k - 1; if (i && (end || has(v))) say(g, i * cw - 44, t + 50, end ? '=' : v < 0 ? '-' : '+', 40, 'b', 'middle'); say(g, i * cw, t + 12, name, 20, 'm', 'start', cw - 60); say(g, i * cw, t + 58, !has(v) ? DATA.none : won(i && !end ? Math.abs(v) : v), has(v) ? 44 : 26, end ? 's b' : 'b', 'start', cw - 64); });
});

draw('f-duty', 'duty', d => d.rows.map(r => `${r[1]} ${has(r[4]) && has(r[5]) ? `${((d.first || 1) + r[4] - 2) % 12 + 1}~${((d.first || 1) + r[5] - 2) % 12 + 1}${d.month}` : DATA.none}`).join(SEP), (g, raw) => {
  const d = { ...raw, months: Math.ceil(Math.max(raw.months > 0 ? raw.months : 1, ...raw.rows.map(r => r[5] || 0))), step: raw.step > 0 ? raw.step : 3 }, month = v => ((d.first || 1) - 1 + v - 1) % 12 + 1;      /* 칸 번호 1이 몇 월인지는 first가 정한다 */
  const n = d.rows.length, top = 46, h = (580 - top) / n, x0 = 590, k = 620 / d.months, area = Math.min(h - 12, 58) ** 2 / Math.max(...d.rows.map(r => r[2] || 0), 1), f = Math.min(20, Math.max(16, h * .34));
  d.heads.forEach((t, i) => say(g, [0, 120, 440, 1234][i], 26, t, 20, 'b n', 'start', [112, 310, 146, 206][i])); for (let m = 0; m < d.months; m++) if (d.months <= 18 || !(m % d.step)) say(g, x0 + (m + .5) * k, 26, month(m + 1) + (m ? '' : d.month), 20, 'm', 'middle'); rule(g, 'thick', 0, top - 6, 1440, top - 6);
  for (let m = d.step; m < d.months + 1; m += d.step) rule(g, 'cut', x0 + m * k, top, x0 + m * k, 580);
  d.rows.forEach(([code, name, cost, who, from, to, kpi], i) => { const y = top + i * h, c = y + h / 2, late = has(to) && to >= d.months; if (i) rule(g, 'thin', 0, y - 3, 1440, y - 3); const s = side(cost, area); flat(g, 'navy', 0, c - s / 2 - 3, s, s); say(g, has(cost) ? 66 : 0, c + 4, won(cost), has(cost) ? snug(won(cost), 46, f) : 16, 'b', 'start', has(cost) ? 50 : 112); say(g, 120, c + 4, code, f, 'n b', 'start', 40); say(g, 164, c + 4, name, snug(name, 268, f), 'b'); say(g, 440, c + 4, who, snug(who, 140, f)); if (has(from) && has(to)) bar(g, x0 + (from - 1) * k + 2, c - 3, (to - from + 1) * k - 4, late ? 'seal' : 'navy', Math.min(18, h * .3)); else say(g, x0 + 4, c + 4, has(from) ? speak('begins', { a: month(from) + d.month, none: DATA.none }) : has(to) ? speak('ends', { b: month(to) + d.month, none: DATA.none }) : DATA.none, 17, 'm'); say(g, 1234, c + 4, kpi, snug(kpi, 206, f), late ? 's b' : ''); });
});

draw('f-budget', 'budget', d => `${d.left}: ` + d.tasks.map(r => `${r[0]} ${won(r[1])}`).join(SEP) + `. ${d.right}: ` + d.terms.map(r => `${r[0]} ${won(r[1])}`).join(SEP), (g, d) => {
  const all = whole(d.tasks.map(r => r[1])) ? sum(d.tasks.map(r => r[1])) : null, gap = 46, W = 960, slim = 140; let area = 620; const need = list => sum(list.map(r => Math.max(slim, side(r[1], area)))) + gap * (list.length - 1), tall = list => Math.max(30, ...list.map(r => side(r[1], area))); area = 240 ** 2 / Math.max(...d.tasks.map(r => r[1]), ...d.terms.map(r => r[1] * 1.5), .1); while (need(d.tasks) > W || need(d.terms) > W || tall(d.tasks) + tall(d.terms) > 392) area *= .98; sample(g, area, DATA.unit, [...d.tasks, ...d.terms].map(r => r[1]));
  const line = (list, foot, title, share) => { let x = 0; const mid = foot - 10 - tall(list) / 2; list.forEach(([name, v]) => { const s = side(v, area), w = Math.max(slim, s), hot = name === d.key; ruled(g, share ? (hot ? 'seal' : 'navy') : 'mist', x, mid - s / 2, s); /* 비중은 네모 안 숫자 밑에 적는다 */ const pct = share && all > 0 ? `${Math.round(v / all * 100)}%` : ''; if (s > 60) { say(g, x + s / 2, mid + (pct ? 2 : 13), won(v), snug(won(v), s - 18, s > 110 ? 40 : 30), share ? 'w b' : 'n b', 'middle'); if (pct) say(g, x + s / 2, mid + (s > 110 ? 32 : 25), pct, s > 110 ? 22 : 18, 'w b', 'middle'); } else say(g, x + s + (has(v) ? 8 : 0), mid + 8, pct ? `${won(v)}, ${pct}` : won(v), has(v) ? 22 : 18, 'b'); para(g, x, foot + 30, name, w + gap - 8, 20, hot ? 's b' : '', 'start', 1.25); x += w + gap; }); rule(g, 'thick', 0, foot, W, foot); };
  const f1 = tall(d.tasks) + 44; say(g, 0, 20, d.left, 20, 'b n'); line(d.tasks, f1, d.left, 1); const f2 = f1 + 94 + tall(d.terms) + 18; say(g, 0, f1 + 82, d.right, 20, 'b n'); line(d.terms, Math.min(550, f2), d.right, 0);
  const h = 580 / d.facts.length; d.facts.forEach(([big, more], i) => { rule(g, i ? 'thin' : 'thick', 1030, i * h + 2, 1440, i * h + 2); say(g, 1030, i * h + 64, big, snug(big, 410, 36), 'b'); para(g, 1030, i * h + 104, more, 400, 20); });
});

draw('f-risk', 'risk', d => d.rows.map(r => `${r[0]} ${amt(r[1], `${DATA.unit} ${speak('loss')}`)}`).join(SEP) + `. ${d.end} ${amt(whole([d.start[1], ...d.rows.map(r => r[1])]) ? d.start[1] - sum(d.rows.map(r => r[1])) : null, DATA.unit)}`, (g, d) => {
  const left = whole([d.start[1], ...d.rows.map(r => r[1])]) ? +(d.start[1] - sum(d.rows.map(r => r[1]))).toFixed(6) : null, all = [d.start[1], ...d.rows.map(r => r[1]), left], n = all.length, gap = Math.min(70, 400 / n), foot = 246, area = fitArea(all, Math.max(300, 1440 - gap * n - 110 * d.rows.length), 210), room = Math.min(90, (1440 - gap * (n - 1) - sum(all.map(v => side(Math.abs(v), area)))) / n); let x = 0; sample(g, area, DATA.unit, all);
  all.forEach((v, i) => { const end = !i || i === n - 1, s = side(Math.abs(v), area), w = s > 120 ? s : Math.max(n > 6 ? 0 : end ? 160 : 120, s + room); if (i) say(g, x - gap / 2, foot - 24, end ? '=' : v < 0 ? '+' : '-', 40, 'b', 'middle'); ruled(g, end ? (i ? (v < 0 ? 'gone' : 'seal') : 'navy') : 'gone', x, foot - s, s); const big = fixed(v, '', all); if (s > 120) say(g, x + 14, foot - 18, big, snug(big, s - 22, 40), end && v >= 0 ? 'w b' : 's b'); else say(g, x + s + 8, foot - 8, big, has(v) ? snug(big, 84, 28) : 18, 's b'); say(g, x, foot + 32, end ? (i ? d.end : d.start[0]) : `※ ${i}`, 20, end ? 'b' : 's b', 'start', w + (i === n - 1 ? 0 : gap - 40)); if (end && s > 120 && d.sales > 0) say(g, x + 14, foot - 62, `${d.rate} ${(v / d.sales * 100).toFixed(1)}%`, snug(d.rate + ' 00.0%', s - 22, 21), 'w'); x += w + gap; });
  rule(g, 'thick', 0, foot, 1440, foot); const even = v => '-' + fixed(Math.abs(v), '', all), X = [0, 520, 690, 1180], top = 344, h = Math.min(76, 232 / d.rows.length); d.heads.forEach((t, i) => say(g, X[i], top - 12, t, 20, 'b n', 'start', [510, 160, 480, 260][i])); rule(g, 'thick', 0, top, 1440, top);
  d.rows.forEach(([name, v, plan, when], i) => { const y = top + i * h, c = y + h / 2 + 7; if (i) rule(g, 'thin', 0, y, 1440, y); alarm(g, 0, c + 3, 30); say(g, 44, c, name, snug(name, 460, 22), 'b'); say(g, X[1], c, has(v) ? (v > 0 ? even(v) : won(-v, 1)) : DATA.none, has(v) ? 24 : 18, 's b', 'start', 160); say(g, X[2], c, plan, snug(plan, 470, 20)); say(g, X[3], c, when, snug(when, 255, 20), 'b'); });
});

draw('f-ask', 'ask', d => d.rows.map(r => r[0]).join(SEP), (g, d) => {
  const h = 336 / d.rows.length; d.rows.forEach(([t, u], i) => { const y = i * h; rule(g, i ? 'thin' : 'thick', 0, y + 2, 800, y + 2); const z = Math.min(1, h / 84), c = y + h / 2; say(g, 0, c + 22 * z, String(i + 1), 56 * z, 's b'); say(g, 62, c - 4 * z, t, snug(t, 730, Math.max(18, 28 * z)), 'b'); say(g, 62, c + 32 * z, u, snug(u, 730, Math.max(16, 20 * z))); });
  if (DATA.seal) seals(g, DATA.seal, 870, 2, 568, 200); const [name, list] = d.next; say(g, 870, 250, name, 20, 'b n'); rule(g, 'thick', 870, 264, 1440, 264); const k = Math.min(48, 180 / list.length); list.forEach(([a, b, c], i) => { const y = 264 + i * k; if (i) rule(g, 'thin', 870, y, 1440, y); say(g, 870, y + k / 2 + 7, a, 20, 'b', 'start', 108); say(g, 984, y + k / 2 + 7, b, snug(b, 440 - broad(c, 20, ''), 19)); say(g, 1440, y + k / 2 + 7, c, 20, 'm', 'end'); });
  flat(g, 'navy', 0, 470, 1440, 110); const f = 1440 / d.facts.length; d.facts.forEach(([a, b], i) => { say(g, 28 + i * f, 508, a, 20, 'w', 'start', f - 40); say(g, 28 + i * f, 550, b, snug(b, f - 40, 30), 'w b'); });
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
if (document.fonts) document.fonts.ready.then(() => { jobs.forEach(job => show(...job)); finish(); });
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


