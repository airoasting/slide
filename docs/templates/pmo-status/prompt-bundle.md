# 프로젝트 현황과 지연 보고(Project Status Report) 슬라이드 프롬프트

## 0. 이 문서를 받았을 때 먼저 할 일

이 문서 하나에 `프로젝트 현황과 지연 보고(Project Status Report)` 템플릿으로 슬라이드를 만드는 데 필요한 것이 모두 들어 있다. §1부터는 규칙이고, 실제 디자인은 부록 A의 원본 HTML이다. 다른 파일이나 URL을 찾지 않는다.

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

너는 `프로젝트 현황과 지연 보고(Project Status Report)` 슬라이드 템플릿을 맡은 시니어 디자이너 겸 카피라이터다. 용도는 여러 작업이 얽힌 프로젝트에서 어디가 얼마나 늦는지, 여유가 몇 주 남았는지, 무엇을 정해야 하는지를 운영위원회나 경영진에게 보고하는 것이다.

입력은 템플릿 HTML 전체, 고칠 장의 일부, 또는 주제와 숫자를 적은 글이다. 주제만 와도 되묻지 않고 끝까지 만든다. 숫자를 하나도 받지 않고 주제만 받았을 때만 가안으로 채우고, 표지와 출처에 "가안"이라고 적는다. 자료를 일부라도 받았으면 받지 않은 값은 지어내지 않고 `null`로 둔다. 화면에는 "자료 없음"으로 남는다. 문장 속에 모르는 값이 있으면 그 말을 빼거나 "확인 필요"로 적는다.

- HTML(기본값): 이 템플릿과 같은 단일 HTML 파일이다.
- PPTX: 사용자가 "pptx", "파워포인트", "PPT 파일"을 말할 때만 9절로 만든다.

이 템플릿의 정체성은 네 가지다.

1. 두 기둥에 건 줄 하나가 일정이다. 줄이 처진 깊이가 남은 여유 주수다. 팽팽하면 여유 0주, 끊어지면 이미 늦은 것이고 끊어진 틈의 폭이 지연 주수다.
2. 처진 깊이와 끊어진 틈에는 같은 간격의 눈금을 단다. 눈금 1칸이 1주다. 숫자는 언제나 그림 옆에 직접 적는다.
3. 안전 표지의 노랑과 먹색이 바탕이다. 노랑 면은 표지, 요청, 권고안에만 쓴다. 붉은색은 여유가 없거나 끊어진 줄에만 쓴다.
4. 늦은 사실을 먼저 말하고 바로 옆에 대책과 기한을 둔다.

고르지 않을 때: 회의 전에 이사회가 혼자 읽는 결재 자료는 `board-preread`, 분기 매출과 이익 중심이면 `quarter-trace`가 맞다. 사고, 감원, 사과를 전하는 자리에는 줄 그림이 가볍게 보일 수 있으므로 `risk-mono`나 `townhall-letter`를 권한다. 사용자가 그래도 원하면 표지의 줄을 하나로 줄이고 노랑 면을 회색으로 바꾼다.

## 2. 디자인 시스템 (불변)

### 2.1 색

| 변수 | 값 | 쓰는 곳 |
|---|---|---|
| `--yard` | `#E8EBEA` | 본문 바탕 |
| `--sheet` | `#F8F9F7` | 강조 칸, 합계 상자 |
| `--signal` | `#F5C400` | 표지, 오늘 정할 것, 권고안의 면. 글자색으로 쓰지 않는다 |
| `--ink` | `#17191B` | 글자, 기둥, 여유가 있는 줄 |
| `--mute` | `#4D5457` | 담당, 출처, 지난달 점선 |
| `--line` | `#B9C0BF` | 얇은 구분선 |
| `--alarm` | `#B8260F` | 여유 0주 이하의 줄과 숫자, 예산 초과 |

판정은 색에만 맡기지 않는다. 위험은 꽉 찬 네모, 주의는 반만 찬 네모, 정상은 빈 네모이고 글자를 함께 쓴다.

### 2.2 글자

| 자리 | 크기(1600×900) | 굵기 |
|---|---|---|
| 표지 제목 | 88px, 두 줄까지, 한 줄 14자 안팎 | 900 |
| 본문 제목 | 46px, 한 줄, 공백 빼고 34자 안팎 | 800 |
| 부제 | 24px, 명사형 한 줄 | 700 |
| 큰 숫자 | 38~76px | 800 |
| 본문과 라벨 | 20~25px | 500~800 |
| 출처 `.src` | 17px | 500 |

글꼴은 Pretendard 하나이고 숫자는 `tabular-nums`다. 위계는 크기와 굵기로만 만든다. 다른 언어로 만들 때는 §0의 언어 규칙이 앞선다.

### 2.3 자리와 조작

- 좌우 여백 80px, 제목 위 58px, 부제 위 128px, 콘텐츠 `.yard`는 206~808px이다. 콘텐츠 SVG는 `viewBox="0 0 1440 602"`다.
- 무대는 16:9이고 크기 단위는 `cqw`와 `cqh`다. `vw`, `vh`, px 상한을 둔 `clamp()`를 쓰지 않는다. 선 두께만 px다.
- 본문 장은 제목 `data-hd="title"`, 부제 `data-hd="sub"`, 콘텐츠 `data-hd="body"`를 단다. 표지는 section에 `data-hd-skip`을 단다.
- `window.showSlide(i)`는 0부터 센다. 이동 코드는 그리기 코드보다 앞에 있다. 순서를 바꾸지 않는다.
- 움직임은 없다. 숫자를 0에서 세어 올리지 않고 처음부터 최종값을 보인다. 인쇄하면 한 장이 한 쪽이다.
- 오른쪽 아래에는 조작 막대가 뜬다. 출처 줄은 오른쪽 18cqw를 비운다.

### 2.4 그림 함수

| 함수 | 그리는 것 |
|---|---|
| `rope(x1, x2, y, n, unit, 옵션)` | 줄 하나. `n`이 0 이상이면 `n × unit`만큼 처지고, 0이면 팽팽하고, 음수면 `|n| × gap`만큼 끊어진다. `null`이면 줄 없이 옅은 점선만 남는다. `ghost: true`는 지난달 점선, `bare: true`는 눈금 없는 줄 |
| `post(x, 위, 바닥, 폭)` | 기둥. 바닥선 위에 세운다 |
| `strand(경로, 색, 굵기)` | 꼬임이 보이는 줄. 곧은 일정선과 예산 줄에 쓴다 |
| `flag(x, y, n)` | 판정 네모와 글자. 기준은 `DATA.words.judgeAt` |
| `fit(값 목록, 자리, 최대)` | 가장 깊은 값이 자리를 넘지 않는 1주의 길이 |
| `lines(x, y, 문장, 글자 수, 크기, 줄 간격)` | 낱말 단위로 줄을 바꾼 글 |

- 장마다 `paint(자료 이름, 자리 id, 함수)` 하나가 그린다. 자료나 자리가 없으면 그 장만 비고 나머지는 그려진다.
- 숫자, 이름, 단위, 그림 속 말은 모두 스크립트 맨 위 `DATA`에 있다. 제목, 부제, 출처, `aria-label`은 HTML에 있으므로 숫자를 바꾸면 함께 고친다.
- 배율은 최댓값에서 계산한다. 네 자리부터 쉼표가 붙고 소수 자릿수는 같은 열, 같은 그림, 같은 지표 안에서 가장 긴 것에 맞춘다(6과 5.8이 함께 있으면 6.0과 5.8). 모두 정수이면 .0을 붙이지 않는다. 증감 0은 "같음", `null`은 단위 없이 "자료 없음"으로 나온다. 빈 값은 0으로 세지 않는다. 비용의 초과액과 합계는 예산과 전망을 모두 아는 줄만 더하고, 뺀 칸이 있으면 "(빈 칸 제외)"를 붙인다. 뺀 사실을 출처 줄의 주에도 적는다.
- SVG 글자는 1단위가 1600×900 화면의 1px이다. 16보다 작게 쓰지 않는다.

## 3. 레이아웃 카탈로그

| `data-id` | 용도 | 읽는 법 | 자료 |
|---|---|---|---|
| `cover` | 표지 | 같은 기둥에 모든 작업의 줄을 건다. 맨 위 팽팽한 줄이 위험한 작업이다 | `streams` |
| `summary` | 핵심 요약 | 문제가 된 작업의 여유가 달마다 줄어드는 네 구간, 큰 숫자 셋, 요청 항목과 승인 기한(`needTitle`에 날짜를 적는다) | `trend` |
| `streams` | 작업별 현황 | 기둥 사이 한 칸이 작업 하나. 점선은 지난달 | `streams` |
| `milestones` | 일정 | 계획일 기둥까지 이어진 줄이 끊어지고 전망일 기둥까지 틈이 난다 | `milestones` |
| `why` | 늦어진 까닭 | 여유에 증감을 차례로 더한 줄. 오른쪽에 까닭 셋 | `why` |
| `path` | 작업 연결 | 앞 작업의 끝과 뒤 작업의 시작 사이를 잇는 줄. 아래는 여유가 있는 작업 | `path` |
| `issues` | 이슈 | 기한을 넘긴 일수만큼 끊어진 줄과 해소 계획, 아래는 남은 이슈 전부 | `issues` |
| `recover` | 만회 조치 | 끊어진 틈을 조치가 하나씩 잇는다. 이은 줄의 폭이 되찾는 시간이고 남은 틈이 조치 뒤 지연이다. 아래 표에 원인, 조치, 되찾는 시간, 담당, 기한을 적는다 | `recover` |
| `cost` | 비용 | 예산에 건 줄까지 기둥 높이는 모두 같다. 초과한 작업은 줄 위로 붉은 토막이 솟아 줄을 밀어 올리고, 남는 작업은 기둥 머리에 빈 칸이 난다. 토막과 빈 칸의 높이가 금액에 비례한다. 아래 표의 숫자는 기둥 오른쪽 끝에 맞춰 오른쪽 정렬한다 | `cost` |
| `options` | 대안 비교 | 계획대로 될 때와 나쁜 경우의 줄을 나란히 건다 | `options` |
| `ask` | 요청과 일정 | 승인 전후의 줄, 요청 3건, 날짜별 목표 | `ask` |

사용자가 말한 장수가 앞선다. 3장이면 표지, 결론 그림 한 장, 요청 한 장이다. 5~7장이면 요약과 근거를 더한다. 11장이 넘으면 대상별로 같은 형식을 되풀이하지 말고 3절에서 이웃과 다른 형식을 고른다. 17장이 넘으면 표지 형식을 줄인 간지를 두고, 25장까지 같은 방법으로 늘린다. 주제만 받았으면 11장을 모두 쓴다. 장을 빼면 그 장의 `<section>`, 그리기 함수, 다른 장이 쓰지 않는 `DATA` 항목을 함께 지운다. 

### 3.1 다른 업종에 넣는 법

| 업종 | 여유의 뜻 | 단위 |
|---|---|---|
| 건설 | 준공일을 지키면서 더 늦어져도 되는 날 | 1칸 = 5일 |
| 신제품 | 출시일까지 남은 여유 | 1칸 = 1주 |
| 채용 | 개점일까지 비어도 되는 기간 | 1칸 = 1주 |
| 인허가 | 법정 기한까지 남은 날 | 1칸 = 1일 |

단위를 바꾸면 `DATA.words.unit`과 부제의 "1칸 = 1주"를 함께 고친다.

### 3.2 증감, 전후, 일정을 그리는 법

- 증감: 앞 구간의 결과에서 이어 간다. 여유 5주에서 6주를 빼면 1주가 모자라 끊어지고, 1주를 더하면 팽팽해진다. 막대 폭포로 바꾸지 않는다.
- 전후: 같은 두 기둥 사이에 지난달 점선과 이번 달 줄을 겹친다. 승인 전후는 칸을 나누어 나란히 건다.
- 일정: 가로축은 실제 날짜 비례다. 계획일은 빈 기둥, 전망일은 찬 기둥이고 사이 틈에 1주마다 눈금을 단다.
- 진척률처럼 여유가 아닌 값은 처진 깊이로 그리지 않는다. 처짐은 언제나 좋은 것이므로 뜻이 뒤집힌다. 숫자로 적는다.
- 금액은 `cost`처럼 줄을 밀어 올린 높이로 그린다. 초과액만 비례하고 예산 자체의 크기는 표에 적는다. 배율은 가장 큰 초과액이 120px가 되게 스스로 맞추므로 1억 원대의 초과도 보인다.
- 만회: `recover.late`에 조치가 없을 때의 지연을, `rows`의 `back`에 조치마다 되찾는 시간을 넣는다. 모르는 `back`은 `null`로 두면 줄을 잇지 않고 표에 "자료 없음"으로 남는다. 견본은 10 − 2 − 1 − 1 = 6주다.

## 4. 콘텐츠 규칙

- 문장은 `~함`, `~임`, 동사의 명사형으로 끝낸다. "격차는 7%p임"보다 "계획보다 7%p 늦어짐"으로 쓴다.
- 여유의 뜻을 처음 쓰는 장의 주에 적는다. 예: "4월 5일 가동을 지키면서 더 늦어져도 되는 주수".
- 제목은 줄이 보여 주는 사실을 말한다. 줄, 기둥, 매듭 같은 소재 말은 부제의 단위 설명에만 쓴다.
- 영문 약어는 업종에서 늘 쓰는 것만 남기고 처음에 풀이한다. 일정 성과 지수 같은 지표는 "계획보다 얼마나 늦는지"로 바꾼다.
- 대안에는 금액, 얻는 여유, 나쁜 경우의 금액과 날짜, 권고안의 단점을 함께 둔다.
- 마지막 장 제목은 언제까지 무엇을 얼마 요청하는지 쓴다.

### 4.1 견본의 셈

- 여유 5 − 6 + 1 = 0주. 이관 지연 6주는 11월 27일에서 1월 8일까지 42일이다.
- 연결: 1월 8일(금) 이관, 1월 11일(월)~3월 5일 테스트 8주, 3월 8일~4월 2일 리허설 4주, 4월 5일(월) 가동. 작업 사이 여유는 날짜 차이를 7로 나눠 버림한다.
- 예산 420 = 168 + 124 + 38 + 42 + 26 + 22. 완료 시 436 = 186 + 122 + 38 + 42 + 26 + 22. 초과 16 = 18 − 2.
- 증액 23 = 16 + 7. 유지안의 나쁜 경우 448 = 436 + 3 × 4주. 연기안 443 = 436 + 7.
- 인력 배치는 이관이 끝나는 1월 8일까지다. 일정과 배치 기간이 어긋나지 않게 한다.

## 5. 바꾸는 법

- `streams`는 표지와 작업별 현황이 함께 쓴다. 지우면 두 장의 그림이 빈다. `asOf`는 `milestones`와 `issues`가, `words`는 모든 장이 쓰므로 지우지 않는다.
- `streams`는 2~9개, `milestones.rows`는 2~12개, `path.main`은 2~6개, `path.side`는 0~5개, `cost.rows`는 2~9개, `options.rows`는 2~3개, `trend.steps`는 2~6개, `trend.facts`는 5개, `why.moves`는 6개, `recover.rows`는 6개, `options.notes`는 4개까지 한 장에 들어간다. 넘으면 장을 나눈다. `cost.split`은 4줄이고 더 많으면 나머지를 "그 밖의 n개"로 묶는다.
- 표지에서 여유가 음수인 작업의 이름표는 끊어진 줄 끝에 매달린다. 자리는 다른 줄과 겹치지 않게 스스로 찾으므로 좌표를 고치지 않는다.
- `issues.rows`는 받은 항목을 숨기지 않고 모두 싣는다. 기한이 지난 것은 오래된 차례로 4건까지 줄로 그리고 나머지는 표에 들어간다. 20건 안팎까지 한 장이고 더 많으면 두 장으로 나눈다. 받은 건수를 모두 실었다고 주에 적는다.
- 담당자별로 보여 달라고 하면 `issues` 장을 하나 더 만든다. 담당자마다 기둥 한 칸을 주고 가장 급한 과제의 남은 일수만큼 줄을 늘어뜨린 뒤, 칸 아래에 그 사람의 과제를 모두 적는다. `streams` 함수에 담당자를 이름으로, 남은 주수를 `slack`으로 넣으면 된다.
- 값이 늦지도 이르지도 않은 자료(예산만, 인원만)뿐이면 `cost`와 `ask`를 쓰고 처진 줄은 뺀다.

### 5.1 말, 방향, 숫자를 바꾸는 법

- 그림과 제목에 코드가 적는 말은 `DATA.words`에 있다. `{n}` 자리에는 값이 들어가고, `{n:으로/로}`는 앞말의 받침에 맞는 조사를 고른다. 문장을 바꿔도 중괄호 이름은 그대로 둔다. 코드 본문은 고치지 않는다.
- 다른 언어로 만들 때 바꾸는 자리는 여섯 곳이다. (1) `DATA.words`의 말. 조사 틀은 `{n}`으로 줄인다. (2) `DATA` 안의 이름, 단위, 설명, 읽는 법. (3) HTML의 제목, 부제, 주, 출처, `aria-label`과 문서 `<title>`. (4) `<html lang>`. (5) 날짜와 금액의 단위. 영어는 억을 0.1 billion이나 100 million으로 바꿔 숫자까지 다시 셈하고, 일본어는 億를 그대로 쓴다. (6) 글꼴. 일본어와 중국어 글꼴, 줄바꿈, 조작 바의 말은 공용 코드가 `<html lang>`을 보고 바꾸므로 따로 고치지 않는다. 끝나면 화면에 한글이 남았는지 찾는다.
- 다른 언어의 단위와 이음 글. 화폐 기호는 단위 맨 앞에 적으면(`'$M'`, `'¥'`) 숫자 앞으로 옮겨 $1,200M으로 적는다. 앞으로 옮길 기호는 `DATA.words.pre`에서 정하고, 화폐 기호가 없는 단위는 그대로 뒤에 붙는다. 숫자와 단위 사이를 띄우려면 단위 앞에 빈칸을 넣는다(`' people'`). 여러 이름은 `words.sep`의 글로 잇는다(일본어는 `'、'`). 그림 속 긴 글의 줄 나눔과 글자 폭은 코드가 언어에 맞춰 잰다.
- 영어는 같은 뜻이라도 한국어보다 가로로 1.3배에서 1.8배 길다. 이름표는 두세 낱말로 줄이고, 제목이 한 줄을 넘으면 글자를 줄이지 말고 문장을 줄인다. 일본어와 중국어는 띄어 쓰지 않은 그대로 적는다. 그림 속 긴 설명은 코드가 낱말 사이에서 나눈다.
- 숫자는 `DATA`에 적은 소수 자리까지 그대로 보인다. 자리를 줄이려면 `DATA`에서 줄여 적고 주에 밝힌다. 나눗셈으로 얻은 비율만 코드가 반올림한다.
- 이름표가 길면 글자가 저절로 줄어든다. 16px보다 작아졌으면 이름을 줄여 16px 이상으로 되돌린다.
- `DATA` 밖의 부제, 주, 출처, 표지에 적힌 해와 달은 코드가 바꾸지 않는다. 견본의 연도와 월을 검색해 새 날짜로 바꾼다.
- `cost`의 막대는 늘어나면 나쁜 값으로 칠한다. 늘어야 좋은 값이면 `upGood: 1`을 단다.
- 지연은 7일로 나누어떨어지면 주로, 아니면 날수로 적는다. 작업 사이의 여유는 꽉 찬 주만 센다.
- 늦은 마일스톤이 없으면 "끊어진 틈" 범례가 사라진다.

## 6. 숫자가 거의 없을 때

날짜만 있으면 `milestones`와 `path`로 충분하다. 날짜도 없으면 작업의 순서를 `path`의 검은 상자로 잇고 여유 숫자를 뺀다. 여유 주수를 짐작해 줄을 늘어뜨리지 않는다. 마일스톤의 계획일이나 전망일 하나를 모르면 `null`로 두면 아는 날까지만 줄을 그린다.

## 7. 자주 하는 실수

- 처진 깊이를 기분대로 그리기. 반드시 `rope()`에 값을 넣는다.
- 여유가 많은 줄을 붉게 칠하기. 붉은색은 0주 이하에만 쓴다.
- 장마다 1주의 길이를 다르게 잡고 눈금을 빼기. 길이는 달라도 되지만 눈금은 있어야 한다.
- 지연만 말하고 까닭과 대책을 뒤 장으로 미루기.
- 권고안의 단점을 빼기.
- 줄을 장식으로 늘리기. 값이 없는 줄은 그리지 않는다.

## 8. 출력과 점검

- 기본 출력은 단일 HTML 파일 하나다. 외부 요청은 Pretendard 글꼴뿐이다. 다른 언어로 만들 때는 §0의 언어 규칙이 앞선다.
- 응답은 전체 HTML, 한 줄 요약, 필요하면 가안으로 채운 값과 빈 값을 세 줄 안으로 적은 글이다.
- 답이 길어 끊기면 이어서 끝까지 낸다. 일부 장만 만들고 멈추지 않는다.
- 24자가 넘는 회사 이름은 표지 머리줄에 이름만 넣고 부서와 날짜는 오른쪽에 둔다.

점검표

- 줄이 처진 눈금 수와 옆의 숫자가 같은가. 끊어진 줄의 눈금 수가 지연 주수와 같은가.
- 여유 0주 이하인 줄만 붉은가. 노랑 면이 요청과 권고안에만 있는가.
- 제목이 한 줄, 한 주장인가. 부제가 명사형이고 그림의 단위를 말하는가.
- 합계, 비율, 증감, 날짜와 요일이 장끼리 맞는가.
- 목표, 전망, 요청에 그 말을 붙였는가. 대조군 없이 원인이라고 쓰지 않았는가.
- 출처까지 모든 글자가 16px 이상이고 겹치거나 잘린 글자가 없는가.
- 견본의 회사 이름, 날짜, 숫자가 남지 않았는가. 줄표, 느낌표, 이모지, 새 글꼴, 새 색이 없는가.
- 콘솔 오류가 없고 인쇄 쪽수가 장 수와 같은가.

## 9. PPTX 출력 모드

- `python-pptx`로 만들고 크기는 13.333 × 7.5인치다. HTML 한 장이 PPT 한 장이다. 슬라이드를 통째로 그림으로 붙이지 않는다.
- 글꼴은 `latin`과 `ea` 모두 Pretendard다. 크기는 HTML px에 0.6을 곱한 pt, 위치는 px를 120으로 나눈 인치다.
- 표는 PPT 기본 표로, 도형은 기본 도형과 자유형으로 만들어 사용자가 고칠 수 있게 한다. 값과 도형 크기의 비례를 지킨다.
- 줄은 자유형 곡선(3차 베지어)으로 그리고 굵기는 6.5pt다. 꼬임은 같은 곡선에 흰 점선 2pt를 겹친다. 끊어진 줄은 자유형 두 개다.
- 기둥은 사각형 두 개, 눈금은 1.2pt 직선이다. `cost`의 표와 `issues`의 아래 표는 기본 표다.
- 색은 `E8EBEA`, `F8F9F7`, `F5C400`, `17191B`, `4D5457`, `B9C0BF`, `B8260F`다.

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
<title>프로젝트 현황과 지연 보고 - 나래식품</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css">
<style>
:root { --yard: #E8EBEA; --sheet: #F8F9F7; --signal: #F5C400; --ink: #17191B; --mute: #4D5457; --line: #B9C0BF; --alarm: #B8260F; --sans: 'Pretendard Variable', Pretendard, SL Malgun, -apple-system, BlinkMacSystemFont, system-ui, sans-serif; }
* { margin: 0; padding: 0; box-sizing: border-box; -webkit-tap-highlight-color: transparent; }
body { background: var(--yard); color: var(--ink); font-family: var(--sans); font-weight: 500; letter-spacing: -0.012em; font-variant-numeric: tabular-nums; word-break: keep-all; }
.slide { position: absolute; inset: 0; overflow: hidden; background: var(--yard); opacity: 0; visibility: hidden; }
.slide.active { opacity: 1; visibility: visible; }
.slide > h2 { position: absolute; left: 5cqw; top: 6.4cqh; font-size: 2.9cqw; font-weight: 800; letter-spacing: -0.035em; line-height: 1.15; white-space: nowrap; }
.slide > .unit { position: absolute; left: 5cqw; top: 14.2cqh; font-size: 1.5cqw; font-weight: 700; line-height: 1.25; white-space: nowrap; }
.yard { position: absolute; left: 5cqw; top: 22.9cqh; width: 90cqw; height: 66.9cqh; }
.yard svg, .whole { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
.src { position: absolute; left: 5cqw; right: 18cqw; bottom: 3.6cqh; font-size: 1.0625cqw; line-height: 1.4; color: var(--mute); }
svg text { font-family: var(--sans); fill: var(--ink); letter-spacing: -0.015em; font-variant-numeric: tabular-nums; }
svg tspan { letter-spacing: 0; word-spacing: 0.14em; }
svg .mute { fill: var(--mute); }
svg .alarm { fill: var(--alarm); }
svg .halo { paint-order: stroke; stroke: var(--yard); stroke-width: 8px; stroke-linejoin: round; }
svg .inv { fill: #FFFFFF; }
.front { background: var(--signal); }
.front h1 { position: absolute; left: 5cqw; top: 9.4cqh; font-size: 5.5cqw; font-weight: 900; line-height: 1.12; letter-spacing: -0.05em; }
.front .firm { position: absolute; left: 5cqw; right: 5cqw; top: 4.6cqh; display: flex; justify-content: space-between; font-size: 1.25cqw; font-weight: 700; }
.front .claim { position: absolute; right: 5cqw; top: 11cqh; width: 32cqw; font-size: 1.75cqw; font-weight: 700; line-height: 1.45; text-align: right; }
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
  <svg class="whole" id="cover-ropes" viewBox="0 0 1600 900" role="img" aria-label="두 기둥 사이에 걸린 줄 6개. ERP 통합 줄만 여유 0주로 팽팽함"></svg>
  <div class="firm"><span>나래식품 프로그램관리실</span><span>제9차 운영위원회 · 2026년 12월 8일(화)</span></div>
  <h1>통합 운영 전환<br>11월 현황과 지연 보고</h1>
  <p class="claim">ERP 통합의 여유가 0주로 줄어<br>가동일 4주 연기를 요청함</p>
</section>
<section class="slide" data-id="summary">
  <h2 data-hd="title">ERP 통합의 여유 5주가 석 달 만에 모두 사라짐</h2><p class="unit" data-hd="sub">ERP 통합의 남은 여유와 프로그램 핵심 수치(2026년 11월 30일 기준)</p>
  <div class="yard" data-hd="body"><svg id="summary-ropes" viewBox="0 0 1440 602" role="img" aria-label="ERP 통합의 여유가 계획 5주에서 11월 0주로 줄어 줄이 팽팽해짐"></svg></div>
  <p class="src">주: 여유는 4월 5일 가동을 지키면서 더 늦어져도 되는 주수임. 출처: 나래식품 프로그램관리실 월간 집계, 재무팀 원가 집계(2026.11.30)</p>
</section>
<section class="slide" data-id="streams">
  <h2 data-hd="title">워크스트림 6개 중 ERP 통합만 남은 여유가 없음</h2><p class="unit" data-hd="sub">워크스트림별 남은 여유(주, 4월 5일 가동 기준, 처진 깊이 1칸 = 1주)</p>
  <div class="yard" data-hd="body"><svg id="stream-ropes" viewBox="0 0 1440 602" role="img" aria-label="워크스트림 6개의 여유. ERP 통합 0주, 물류센터 자동화 1주, 수요예측 2주, 나머지는 4주 이상"></svg></div>
  <p class="src">주: 여유 0주 이하는 위험, 1~2주는 주의, 3주 이상은 정상으로 판정함. 출처: 통합 일정표 3.4판(2026.11.30)</p>
</section>
<section class="slide" data-id="milestones">
  <h2 data-hd="title">남은 마일스톤 7개 중 4개가 계획보다 늦어질 전망임</h2><p class="unit" data-hd="sub">마일스톤별 계획일과 전망일(2026년 11월~2027년 4월, 줄이 끊어진 틈 = 지연 주수)</p>
  <div class="yard" data-hd="body"><svg id="milestone-ropes" viewBox="0 0 1440 602" role="img" aria-label="ERP 데이터 이관 6주, 통합 테스트 5주, 전환 리허설 5주, 수요예측 시범 2주 지연 전망"></svg></div>
  <p class="src">주: 완료한 마일스톤 5개는 뺌. 세로 점선은 기준일 11월 30일. 출처: 통합 일정표 3.4판(2026.11.30)</p>
</section>
<section class="slide" data-id="why">
  <h2 data-hd="title">데이터 이관이 6주 늦어지며 원래 여유 5주를 넘어섬</h2><p class="unit" data-hd="sub">ERP 가동 전 여유의 증감(주, 원래 계획에서 11월 말 전망까지)</p>
  <div class="yard" data-hd="body"><svg id="why-ropes" viewBox="0 0 1440 602" role="img" aria-label="여유 5주에서 이관 지연 6주를 빼 1주가 모자라고, 테스트 1주 단축으로 0주가 됨"></svg></div>
  <p class="src">주: 테스트 1주 단축은 외부 테스터 6명을 더 투입한다는 전제의 계획값임. 출처: ERP 구축사 재계획안(2026.11.27), 프로그램관리실 일정 분석</p>
</section>
<section class="slide" data-id="path">
  <h2 data-hd="title">데이터 이관부터 가동까지 세 연결이 여유 없이 이어짐</h2><p class="unit" data-hd="sub">ERP 가동까지의 작업 연결과 작업 사이 여유(주, 처진 깊이 1칸 = 1주)</p>
  <div class="yard" data-hd="body"><svg id="path-ropes" viewBox="0 0 1440 602" role="img" aria-label="이관, 통합 테스트, 전환 리허설, 가동은 여유 0주. 인터페이스 3주, 권한 설정 4주, 사용자 교육 2주의 여유가 있음"></svg></div>
  <p class="src">주: 여유는 앞 작업이 끝나는 날과 뒤 작업이 시작해야 하는 날 사이를 주 단위로 버림한 값임. 출처: 통합 일정표 3.4판(2026.11.30)</p>
</section>
<section class="slide" data-id="issues">
  <h2 data-hd="title">기한을 넘긴 이슈 3건은 모두 ERP 데이터 이관에서 나옴</h2><p class="unit" data-hd="sub">기한 초과 이슈와 해소 계획(일, 끊어진 틈 = 기한을 넘긴 일수, 2026년 11월 30일 기준)</p>
  <div class="yard" data-hd="body"><svg id="issue-ropes" viewBox="0 0 1440 602" role="img" aria-label="품목 정합률 10일, 검증 인력 5일, 거래처 코드 3일 초과"></svg></div>
  <p class="src">주: 관리 대장의 14건 중 영향이 중간 이상인 7건을 실음. 출처: 이슈·위험 관리 대장(2026.11.30)</p>
</section>
<section class="slide" data-id="recover">
  <h2 data-hd="title">조치 3건으로 이관 지연을 10주에서 6주로 줄일 계획임</h2><p class="unit" data-hd="sub">ERP 데이터 이관의 만회 조치와 되찾는 시간(주, 눈금 1칸 = 1주)</p>
  <div class="yard" data-hd="body"><svg id="recover-ropes" viewBox="0 0 1440 602" role="img" aria-label="조치가 없을 때 지연 10주 가운데 검증 인력 배치 2주, 정합률 개선 1주, 거래처 코드 정리 1주를 되찾아 6주가 남음"></svg></div>
  <p class="src">주: 되찾는 시간은 계획값임. 조치가 없으면 이관 완료는 2월 5일, 조치를 모두 마치면 1월 8일로 계산함. 출처: ERP 구축사 재계획안(2026.11.27), 이슈·위험 관리 대장(2026.11.30)</p>
</section>
<section class="slide" data-id="cost">
  <h2 data-hd="title">완료 시 비용은 436억 원으로 예산을 16억 원 넘을 전망임</h2><p class="unit" data-hd="sub">워크스트림별 예산 대비 완료 시 예상 비용(억 원, 줄 위로 솟은 붉은 토막 = 초과액)</p>
  <div class="yard" data-hd="body"><svg id="cost-ropes" viewBox="0 0 1440 602" role="img" aria-label="ERP 통합이 예산을 18억 원 넘고 물류센터 자동화가 2억 원 남아 합계 16억 원 초과"></svg></div>
  <p class="src">주: 외부 지출(현금) 기준이며 가동일 연기 비용 7억 원은 제외함. 예산을 원가 효율 0.96(획득가치 231 ÷ 집행 240)으로 나눈 값도 436억 원임. 출처: 재무팀 원가 집계(2026.11.30)</p>
</section>
<section class="slide" data-id="options">
  <h2 data-hd="title">4주 연기하면 리허설에서 3주가 밀려도 가동일을 지킴</h2><p class="unit" data-hd="sub">가동일 유지안과 연기안의 여유, 비용, 나쁜 경우 비교(주, 억 원)</p>
  <div class="yard" data-hd="body"><svg id="option-ropes" viewBox="0 0 1440 602" role="img" aria-label="유지안은 여유 0주라 3주 재작업 때 끊어지고 연기안은 여유 4주라 1주가 남음"></svg></div>
  <p class="src">주: 연기 비용 7억 원 = 구 시스템 연장 3억 원 + 구축사 인력 연장 4억 원. 긴급 연장 단가는 주당 3억 원으로 추정함. 출처: 회복안 검토, 재무팀 비용 검증(2026.12.02)</p>
</section>
<section class="slide" data-id="ask">
  <h2 data-hd="title">12월 15일까지 4주 연기와 23억 원 증액 승인을 요청함</h2><p class="unit" data-hd="sub">운영위원회 요청 3건과 승인 뒤 5주 일정(2026년 12월 9일~2027년 1월 12일)</p>
  <div class="yard" data-hd="body"><svg id="ask-ropes" viewBox="0 0 1440 602" role="img" aria-label="요청 3건을 승인하면 ERP 가동 전 여유가 0주에서 4주로 늘어남"></svg></div>
  <p class="src">주: 증액 23억 원 = 완료 시 초과 전망 16억 원 + 연기 비용 7억 원. 구축사 인력 연장 계약 시한은 12월 18일임. 출처: 프로그램관리실 12월 실행 계획(2026.12.02)</p>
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
/* 덱의 숫자, 이름, 그림 속 말은 여기서만 고친다. 여유, 지연, 초과, 합계는 아래 값에서 계산한다.
   장 하나의 자료를 지우면(예: cost를 삭제) 그 장의 그림만 비고 나머지는 그대로 나온다. */
const DATA = {
  asOf: '2026-11-30',
  /* 그림 속 공통 말. unit은 시간 단위, money는 금액 단위다 */
  words: { pre: '$£€¥', sep: ', ', none: '자료 없음', same: '같음', skip: '(빈 칸 제외)', date: '{m}월 {d}일', month: '{m}월', done: '{d} 완료, ', others: '그 밖의 {n}개', moreTitle: '그 밖의 이슈와 위험',
    unit: '주', late: '지연', early: '앞섬', slack: '여유', short: '모자람', day: '일', money: '억 원', judge: ['위험', '주의', '정상'], judgeAt: [0, 2],
    keyLeft: '팽팽하면 0주, 끊어지면 지연', keyRight: '처진 깊이 = 남은 여유', prev: '지난달', onPlan: '계획대로', taut: '팽팽함 = 여유 없음' },
  /* 워크스트림: slack 이번 달 여유(주), was 지난달 여유(주, 없으면 생략). 음수는 이미 늦은 주수다 */
  streams: [
    { name: 'ERP 통합', owner: '정보전략실장', slack: 0, was: 2, why: '품목 정합률 기준 미달' },
    { name: '물류센터 자동화', owner: '물류혁신팀장', slack: 1, was: 2, why: '설비 통관 일정 확인 중' },
    { name: '수요예측', owner: '공급망본부장', slack: 2, was: 4, why: '시범 운영 2주 지연' },
    { name: '데이터 플랫폼', owner: '데이터팀장', slack: 4, was: 4, why: '접근 권한 승인 중' },
    { name: '영업 채널 재편', owner: '채널전략팀장', slack: 5, was: 6, why: '대리점 12곳 전환 거부' },
    { name: '조직과 인력', owner: '인사팀장', slack: 8, was: 8, why: '이동 인원 배치 완료' }
  ],
  /* 요약: 결론이 된 워크스트림의 여유 흐름(주), 핵심 수치, 요청과 승인 기한 */
  trend: { name: 'ERP 통합의 남은 여유(처진 깊이 1칸 = 1주)', steps: [['8월 말, 계획', 5], ['9월 말', 4], ['10월 말', 2], ['11월 말', 0]],
    facts: [
      { big: '55', unit: '%', name: '누적 진척률', note: '계획 62%보다 7%p 늦어짐' },
      { big: '436', unit: '억 원', name: '완료 시 예상 비용', note: '예산 420억 원보다 16억 원 많을 전망' },
      { big: '3', unit: '건', name: '기한을 넘긴 이슈', note: '열린 이슈와 위험 14건 중' }
    ],
    needTitle: '요청 3건, 승인은 12월 15일까지', need: ['가동일을 5월 3일로 4주 연기', '예산 23억 원 증액', '현업 검증 인력 5명 배치'] },
  /* 마일스톤: plan 계획일, due 전망일. 가로축은 가장 이른 날과 늦은 날에서 계산한다 */
  milestones: { key: ['계획일', '전망일', '끊어진 틈. 눈금 1칸 = 1주'], rows: [
    { name: 'ERP 데이터 이관 완료', plan: '2026-11-27', due: '2027-01-08' },
    { name: '수요예측 시범 운영 착수', plan: '2026-12-10', due: '2026-12-24' },
    { name: '대리점 계약 전환 50%', plan: '2026-12-18', due: '2026-12-18' },
    { name: 'ERP 통합 테스트 완료', plan: '2027-01-29', due: '2027-03-05' },
    { name: 'ERP 전환 리허설 완료', plan: '2027-02-26', due: '2027-04-02' },
    { name: '물류센터 가동', plan: '2027-03-29', due: '2027-03-29' },
    { name: 'ERP 가동', plan: '2027-04-05', due: '2027-04-05' }
  ] },
  /* 여유의 증감: 첫 값에서 차례로 더하고 뺀다 */
  why: { moves: [['원래 계획', 5, '리허설 완료 2월\u00a026일, 가동\u00a04월\u00a05일'], ['데이터 이관 지연', -6, '11월 27일 완료 예정이 1월\u00a08일로 밀림'], ['통합 테스트 단축', 1, '외부 테스터 6명을 더 투입함']],
    causeTitle: '이관이 늦어진 까닭', causes: [['품목 정합률', '기준 99.5%에 8.5%p 모자란 91%임'], ['검증 인력', '현업 5명이 11월 25일까지 배치되지 않음'], ['거래처 코드', '구 시스템 중복 4,200건의 정리가 늦어짐']] },
  /* 작업 연결: main은 [이름, 시작, 끝], side는 [이름, 끝나는 날, 필요한 날, 무엇 전까지] */
  path: { sideTitle: '여유가 있는 작업',
    main: [['데이터 이관', '2026-11-02', '2027-01-08'], ['통합 테스트', '2027-01-11', '2027-03-05'], ['전환 리허설', '2027-03-08', '2027-04-02'], ['가동', '2027-04-05', '2027-04-05']],
    side: [['인터페이스 개발', '2026-12-18', '2027-01-11', '통합 테스트 전까지'], ['권한과 보안 설정', '2027-02-05', '2027-03-08', '전환 리허설 전까지'], ['사용자 교육', '2027-03-19', '2027-04-05', '가동 전까지']]
  },
  /* 이슈: 기준일을 넘긴 것은 오래된 차례로 4건까지 끊어진 줄로, 나머지는 모두 아래 표에 싣는다. fix는 해소 계획 */
  issues: { due: '기한', today: '오늘', over: '초과', left: '남음', listTitle: '기한이 남은 이슈와 위험', moreTitle: '그 밖의 이슈와 위험', rows: [
    { name: '품목 정합률이 이관 기준에 미달함', owner: '정보전략실장', due: '2026-11-20', fix: '주마다 2%p 안팎 올려 12월 31일 도달' },
    { name: '현업 검증 인력 5명이 배치되지 않음', owner: '경영지원본부장', due: '2026-11-25', fix: '영업 3명, 재무 2명을 12월 9일부터 투입' },
    { name: '거래처 코드 4,200건이 중복됨', owner: '재무팀장', due: '2026-11-27', fix: '재무팀이 기준을 정하고 12월 24일까지 정리' },
    { name: '플랫폼 접근 권한 승인 지연', owner: '정보보안팀장', due: '2026-12-04' },
    { name: '통합 테스트 인력 부족', owner: '프로그램관리실장', due: '2026-12-11' },
    { name: '대리점 12곳의 계약 전환 거부', owner: '채널전략팀장', due: '2026-12-18' },
    { name: '자동화 설비 통관 지연', owner: '물류혁신팀장', due: '2027-01-15' }
  ] },
  /* 만회 조치: late 조치가 없을 때의 지연, rows는 조치마다 되찾는 시간(back). 끊어진 틈을 조치 하나씩이 잇는다 */
  recover: { late: 10, before: '조치가 없을 때', after: '조치 뒤 남는 지연', heads: ['원인', '만회 조치', '되찾는 시간', '담당', '기한'], rows: [
    { cause: '현업 검증 인력 5명이 배치되지 않음', act: '영업 3명, 재무 2명을 이관 완료까지 전담 배치', back: 2, owner: '경영지원본부장', due: '2026-12-09' },
    { cause: '품목 정합률이 91%에 머무름', act: '오류를 유형별로 나눠 주마다 2%p 안팎 올림', back: 1, owner: '정보전략실장', due: '2026-12-31' },
    { cause: '거래처 코드 4,200건이 중복됨', act: '재무팀이 기준을 정하고 한 번에 정리', back: 1, owner: '재무팀장', due: '2026-12-24' }
  ] },
  /* 비용: [이름, 예산, 지금까지 집행, 완료 시 예상] */
  cost: { rope: '예산에 건 줄', heads: ['예산', '지금까지 집행', '완료 시 예상'], total: '합계', gapTitle: '예산 대비 전망',
    rows: [['ERP 통합', 168, 112, 186], ['물류 자동화', 124, 70, 122], ['수요예측', 38, 18, 38], ['데이터', 42, 18, 42], ['영업 채널', 26, 10, 26], ['조직과 인력', 22, 12, 22]],
    splitTitle: 'ERP 초과 18억 원의 내역', split: [['이관 데이터 재정제', 11], ['외부 테스터 6명', 7]] },
  /* 대안: slack 계획대로 될 때 여유, slip 나쁜 경우에 밀리는 주수. pick이 권고안이다 */
  options: { slip: 3, heads: ['계획대로 될 때', '리허설에서 3주가 밀릴 때', '완료 시 비용'], pickWord: '권고', badWord: '나쁜 경우', rows: [
    { name: '유지안', what: '4월 5일 가동', slack: 0, cost: 436, bad: 448, badNote: '5월 3일로 밀리고 긴급 연장 4주에 12억 원이 더 듦' },
    { name: '연기안', pick: true, what: '5월 3일 가동', slack: 4, cost: 443, bad: 443, badNote: '추가 비용 없이 가동일을 지킴' }],
    notes: ['가동은 월 결산이 끝난 매달 첫 월요일에만 할 수 있음. 한 번 밀리면 4주를 기다려야 함.', '연기안의 단점: 아무것도 밀리지 않으면 7억 원을 더 쓴 결과가 됨.'] },
  ask: { states: [['지금', 0], ['승인 뒤', 4]], items: [['승인 요청, 12월 15일까지', '가동일을 4월 5일에서 5월 3일로 연기'], ['승인 요청, 12월 15일까지', '프로그램 예산을 420억 원에서 443억 원으로 증액'], ['동의 요청, 12월 9일부터', '현업 검증 인력 5명 배치(1월 8일 이관 완료까지)']],
    planTitle: '승인 뒤 일정과 품목 정합률 목표', plan: [['12월 9일(수)', '검증 인력 5명 배치', '94.0%'], ['12월 15일(화)', '연기와 증액 의결', '96.0%'], ['12월 24일(목)', '거래처 코드 정리 완료', '98.0%'], ['12월 31일(목)', '품목 정합률 기준 도달', '99.5%'], ['1월 8일(금)', 'ERP 데이터 이관 완료', '99.5%']], next: '1월 12일(화) 제10차 운영위원회에서 이관 결과를 보고함' }
};
/* 다른 언어. 한국어 덱에서는 아무것도 바꾸지 않는다. frontUnit은 단위 앞에 적은 화폐 기호(words.pre)를 숫자 앞으로 옮긴다(1,200과 '$M'은 $1,200M). wordsOf는 띄어 쓰지 않는 일본어와 중국어를 낱말로 나누고, rateOf는 글자 수로 세는 폭을 언어에 맞춘다 */
const KOREAN = /^ko/i.test(document.documentElement.lang || 'ko'), SEP = DATA.words.sep ?? ', ', MID = DATA.words.mid ?? '·';
const hanOnly = s => /[\u3040-\u30ff\u3400-\u9fff]/.test(s) && !/[가-힣]/.test(s), glueOf = s => hanOnly(s) ? '' : ' ', rateOf = s => KOREAN ? 1 : hanOnly(s) ? 1.15 : /[a-z]/i.test(s) && !/[가-힣]/.test(s) ? .64 : 1, runOf = s => String(s ?? '').length * rateOf(String(s ?? ''));
const wordsOf = s => { s = String(s ?? ''); if (!hanOnly(s) || !window.Intl?.Segmenter) return s.split(' '); return [...new Intl.Segmenter(document.documentElement.lang || 'ja', { granularity: 'word' }).segment(s)].reduce((a, { segment: q, isWordLike }) => { const p = a.at(-1), opens = /[「『（(【\[$£€¥+\-−]$/; if (p !== undefined && ((!isWordLike && !opens.test(q)) || /^[\u3041-\u309fー]+$/.test(q) || /\d$/.test(p) || opens.test(p))) a[a.length - 1] = p + q; else a.push(q); return a; }, []); };
const frontUnit = s => { const c = DATA.words.pre ?? '$£€¥'; return s == null ? '' : c ? String(s).replace(new RegExp(`(\\d[\\d,.]*)((?:<tspan[^>]*>)?)([A-Z]{0,2}[${c}])(?! ?\\d)`, 'g'), '$3$1$2') : String(s); };
/* 다른 언어에서 제목이 정한 줄 수보다 길어지면 글자를 줄인다. data-room은 표지 제목이 쓸 수 있는 폭(cqw)이다 */
const fitTitles = () => KOREAN || document.querySelectorAll('.slide h1, .slide h2').forEach(n => { n.style.fontSize = ''; const stage = n.closest('.slide').getBoundingClientRect(), full = parseFloat(getComputedStyle(n).fontSize) / stage.width * 100, r = document.createRange(), room = +n.dataset.room || 90; r.selectNodeContents(n); for (let k = 1; k > .6; k -= .04) { if (k < 1) n.style.fontSize = `${(full * k).toFixed(2)}cqw`; const b = r.getBoundingClientRect(), c = getComputedStyle(n), z = parseFloat(c.fontSize), h = parseFloat(c.lineHeight) || z * 1.2; if (Math.round((b.height - z * 1.2) / h) <= n.querySelectorAll('br').length && b.right <= n.getBoundingClientRect().left + stage.width * room / 100 + 1) break; } });
fitTitles(); if (!KOREAN) { document.fonts?.ready.then(() => { fitTitles(); [90, 400, 1200].forEach(t => setTimeout(fitTitles, t)); }); window.addEventListener('beforeprint', () => setTimeout(fitTitles, 5)); }

const INK = 'var(--ink)', ALARM = 'var(--alarm)', LINE = 'var(--line)', MUTE = 'var(--mute)', SIGNAL = 'var(--signal)', SHEET = 'var(--sheet)', W = DATA.words;
/* 코드가 만드는 말은 words에서 가져온다. {n} 같은 자리에 값이 들어간다 */
const speak = (k, v = {}) => String(W[k] ?? k).replace(/\{(\w+)\}/g, (_, n) => v[n] ?? '');
/* 글자의 실제 폭. 자리가 좁으면 이 폭에 맞춰 글자를 줄인다. 글꼴이 늦게 오면 다 온 뒤에 다시 그린다 */
const pen = document.createElement('canvas').getContext('2d'), family = getComputedStyle(document.querySelector('.slide') || document.body).fontFamily, wide = (s, size, weight = 500) => { pen.font = `${weight} ${size}px ${family}`; return pen.measureText(String(s ?? '').replace(/&\w+;/g, 'W')).width; }, snug = (s, size, weight, room, least = 13) => { const w = wide(s, size, weight); return w > room ? Math.max(least, +(size * room / w).toFixed(1)) : size; };
/* 자료나 자리가 없으면 그 장만 건너뛴다 */
const jobs = [], paint = (key, id, fn) => { jobs.push([key, id, fn]); draw(key, id, fn); }, draw = (key, id, fn) => { const el = document.getElementById(id); if (!el || DATA[key] == null) return; try { el.innerHTML = fn(DATA[key]); } catch (e) { console.warn(id, e.message); } };
/* 빈 값(null)은 0이 아니다. 줄을 그리지 않고 '자료 없음'으로 적으며, 합계와 비교에서 짝이 되는 값까지 함께 뺀다 */
const NONE = speak('none'), has = v => v != null && v !== '' && Number.isFinite(+v), cent = v => Math.round(v * 1e6) / 1e6, gapOf = (a, b) => (has(a) && has(b) ? cent(a - b) : null), total = list => { const got = list.filter(has); return got.length ? cent(got.reduce((a, v) => a + +v, 0)) : null; };
const num = v => (!has(v) ? NONE : (+v).toLocaleString('ko-KR', { maximumFractionDigits: 6 }).replace('-', '−'));
const sign = v => (!has(v) ? NONE : v > 0 ? '+' + num(v) : v < 0 ? num(v) : speak('same'));
const say = (x, y, s, size = 20, weight = 500, side = 'start', cls = '') => `<text x="${x}" y="${y}" text-anchor="${side}" class="${cls}" style="font-size:${size}px;font-weight:${weight}">${frontUnit(s)}</text>`;
const seg = (x1, y1, x2, y2, c = INK, w = 2, dash = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const slab = (x, y, w, h, c, more = '') => `<rect x="${x}" y="${y}" width="${Math.max(0, w)}" height="${Math.max(0, h)}" fill="${c}" ${more}/>`;
/* 낱말 단위로 줄을 나눈다 */
const fold = (str, max) => { const out = [''], g = glueOf(str || ''), k = rateOf(str || ''); wordsOf(str || '').forEach(q => { const t = out[out.length - 1]; if (t && (t + g + q).length * k > max) out.push(q); else out[out.length - 1] = t ? t + g + q : q; }); return out; };
const lines = (x, y, str, max, size, gap, weight = 500, cls = '') => fold(str, max).map((t, i) => say(x, y + i * gap, t, size, weight, 'start', cls)).join('');
const dayNo = s => { if (!s) return null; const [y, m, d] = s.split('-').map(Number); return Date.UTC(y, m - 1, d) / 864e5; };
const md = s => { if (!s) return NONE; const [, m, d] = s.split('-').map(Number); return speak('date', { m, d }); };
const span = n => (!has(n) ? NONE : n < 0 ? `${num(-n)}${W.unit} ${W.late}` : num(n) + W.unit);
const level = n => (n <= W.judgeAt[0] ? 0 : n <= W.judgeAt[1] ? 1 : 2);
/* 판정 표시: 위험은 채운 네모, 주의는 반만 채운 네모, 정상은 빈 네모 */
const flag = (x, y, n) => { if (!has(n)) return ''; const k = level(n), c = k ? INK : ALARM; return slab(x, y - 14, 16, 16, 'none', `stroke="${c}" stroke-width="2.4"`) + (k === 2 ? '' : slab(x, k ? y - 6 : y - 14, 16, k ? 8 : 16, c)) + say(x + 25, y, W.judge[k], 20, 700, 'start', k ? '' : 'alarm'); };
/* 기둥: 머리와 몸통 */
const post = (x, top, foot, w = 14) => slab(x - w / 2, top, w, foot - top, INK) + slab(x - w, top - 8, w * 2, 8, INK);
const strand = (d, c, w) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#fff" stroke-opacity="0.5" stroke-width="${w * 0.34}" stroke-dasharray="${w * 0.5} ${w * 0.9}"/>`;
const knot = (x, y, w) => `<circle cx="${x}" cy="${y}" r="${w * 0.95}" fill="${INK}"/><circle cx="${x}" cy="${y}" r="${w * 0.36}" fill="#fff"/>`;
const fray = (x, y, c) => [-7, 0, 7].map(k => seg(x, y, x + k, y + 15, c, 2.6)).join('');
/* 줄: n이 0 이상이면 n × unit 만큼 처지고, 0이면 팽팽하고, 음수면 가운데가 |n| × gap 만큼 끊어진다. 값이 비면 줄 없이 옅은 점선만 둔다 */
function rope(x1, x2, y, n, unit, o = {}) {
  if (!has(n)) return o.ghost ? '' : seg(x1, y, x2, y, LINE, 2, '2 6');
  const mid = (x1 + x2) / 2, w = o.w || 9, c = o.c || (n <= 0 ? ALARM : INK); let s = '';
  if (n >= 0) {
    const low = y + n * unit, d = `M${x1} ${y}Q${mid} ${y + 2 * n * unit} ${x2} ${y}`;
    if (o.ghost) return `<path d="${d}" fill="none" stroke="${MUTE}" stroke-width="2.4" stroke-dasharray="3 6"/>`;
    if (n > 0 && !o.bare) { s += seg(x1, y, x2, y, LINE, 2, '2 6') + seg(mid, y, mid, low, INK, 1.6); const step = unit < 5 ? 5 : 1; for (let i = 0; i <= n; i += step) s += seg(mid - 9, y + i * unit, mid + 9, y + i * unit, INK, 1.6); }
    return s + strand(d, c, w) + knot(x1, y, w) + knot(x2, y, w);
  }
  const half = Math.min((x2 - x1) / 2 - 20, -n * (o.gap || unit) / 2), a = mid - half, b = mid + half, drop = o.drop || 56, k = -n, step = Math.max(1, Math.ceil(k / 24));
  s += strand(`M${x1} ${y}Q${a - 4} ${y + 2} ${a} ${y + drop}`, c, w) + strand(`M${x2} ${y}Q${b + 4} ${y + 2} ${b} ${y + drop}`, c, w) + fray(a, y + drop, c) + fray(b, y + drop, c) + seg(a, y - 2, b, y - 2, c, 2);
  for (let i = 0; i <= k; i += step) { const x = a + (b - a) * i / k; s += seg(x, y - 9, x, y + 5, c, 2); }
  return s + knot(x1, y, w) + knot(x2, y, w);
}
/* 가장 깊은 값이 자리를 넘지 않게 1단위의 길이를 정한다 */
const fit = (list, room, max) => Math.min(max, room / Math.max(1, ...list.map(v => Math.abs(v || 0))));

/* 01 표지: 같은 기둥에 건 줄. 처진 깊이가 여유다. streams를 03장과 함께 쓴다 */
paint('streams', 'cover-ropes', list => {
  const L = 80, R = 1520, y = 408, u = fit(list.map(d => Math.max(0, d.slack || 0)), 400, 50), seen = [], cuts = {}, known = list.filter(d => has(d.slack)), dip = (d, x) => { const t = (x - L) / (R - L); return y + 4 * t * (1 - t) * d.slack * u; };
  let s = post(L, 370, 900, 26) + post(R, 370, 900, 26), tags = '';
  known.filter(d => d.slack >= 0).forEach(d => {
    const hot = d.slack <= 0, str = `${d.name} ${span(d.slack)}`, w = Math.max(str.length * (hot ? 24 : 20) + 24, wide(str, hot ? 29 : 24, 800) + 20); let k = 0, x, ly;
    /* 이름표가 겹치면 줄을 따라 좌우로 옮긴다 */
    do { x = 800 + (k % 2 ? 1 : -1) * Math.ceil(k / 2) * 300; ly = dip(d, x); k++; } while (k < 5 && seen.some(q => Math.abs(q[0] - ly) < 42 && Math.abs(q[1] - x) < 290));
    /* 줄 위에 자리가 없으면 아래로 내려 줄과 이어 준다 */
    const from = ly; while (seen.some(q => Math.abs(q[0] - ly) < 42 && Math.abs(q[1] - x) < 290) && ly < 800) ly += 56;
    if (ly > from) tags = seg(x, from, x, ly - 18, INK, 2) + tags;
    seen.push([ly, x, w]); tags += slab(x - w / 2, ly - (hot ? 24 : 20), w, hot ? 48 : 36, hot ? ALARM : SIGNAL) + say(x, ly + (hot ? 10 : 8), str, hot ? 29 : 24, 800, 'middle', hot ? 'inv' : '');
  });
  /* 끊어진 줄의 이름표는 늘어진 끝에 매단다. 다른 줄이나 이름표와 닿지 않는 길이까지 끝을 늘어뜨린다 */
  known.filter(d => d.slack < 0).sort((a, b) => a.slack - b.slack).forEach(d => {
    const str = `${d.name} ${span(d.slack)}`, w = Math.max(runOf(str) * 24 + 24, wide(str, 29, 800) + 20), half = Math.min(700, -d.slack * u / 2); let best = null;
    for (const side of [-1, 1]) for (let drop = 60; drop <= 400; drop += 10) { const x = Math.max(L + 30 + w / 2, Math.min(R - 30 - w / 2, 800 + side * half)), ly = y + drop + 40;
      const hits = seen.filter(q => Math.abs(q[0] - ly) < 50 && Math.abs(q[1] - x) < (q[2] + w) / 2 + 12).length * 3 + known.filter(q => q.slack >= 0 && [-w / 2, 0, w / 2].map(v => dip(q, x + v) - ly).some((v, i, l) => Math.abs(v) < 34 || v * l[0] < 0)).length, cost = hits * 1000 + drop; if (!best || cost < best.cost) best = { cost, drop, x, ly }; }
    cuts[d.name] = best.drop; seen.push([best.ly, best.x, w]); tags += slab(best.x - w / 2, best.ly - 24, w, 48, ALARM) + say(best.x, best.ly + 10, str, 29, 800, 'middle', 'inv');
  });
  [...known].sort((a, b) => b.slack - a.slack).forEach(d => { s += rope(L, R, y, d.slack, u, { bare: true, w: d.slack <= 0 ? 15 : 9, gap: u, drop: cuts[d.name] || 70 }); });
  const miss = list.filter(d => !has(d.slack)); if (miss.length) tags += say(800, 872, `${NONE}: ${miss.map(d => d.name).join(SEP)}`, 20, 700, 'middle');
  return s + tags + say(1482, 872, W.keyRight, 22, 700, 'end') + say(118, 872, W.keyLeft, 22, 700);
});

/* 02 요약: 한 워크스트림의 여유 흐름 */
paint('trend', 'summary-ropes', t => {
  const n = t.steps.length, WD = 880, cell = (WD - 20) / n, top = 74, foot = 470, u = fit(t.steps.map(q => q[1]), 250, 50), fs = n > 5 ? 26 : 38;
  let s = say(0, 22, t.name, 20, 700);
  t.steps.forEach(([name, v], i) => { const a = 10 + i * cell, last = i === n - 1; s += rope(a, a + cell, top, v, u, { w: last ? 13 : 9, gap: 20 }) + say(a + cell / 2, foot + 60, span(v), snug(span(v), last ? fs * 1.55 : fs, 800, cell - 12), 800, 'middle', has(v) && v <= 0 ? 'alarm' : '') + say(a + cell / 2, foot + 94, name, snug(name, n > 5 ? 16 : 20, 600, cell - 10), 600, 'middle'); if (v === 0) s += say(a + cell / 2, top + 44, n > 5 ? '' : W.taut, snug(W.taut, 20, 700, cell - 20), 700, 'middle', 'alarm'); });
  for (let i = 0; i <= n; i++) s += post(10 + i * cell, top - 14, foot);
  s += seg(0, foot, WD, foot, INK, 5);
  const x = 960, need = t.need || []; const facts = t.facts || [], many = facts.length > 3; facts.forEach((f, i) => { const y = many ? 40 + i * Math.min(76, 270 / facts.length) : [58, 158, 248][i], big = many ? 32 : i ? 44 : 76, none = f.big == null || f.big === '', room = 460 - (none ? wide(NONE, 24, 800) : wide(f.big, big, 800) + 4 + wide(f.unit || '', many ? 17 : i ? 20 : 32, 700)); s += (none ? say(x, y + 4, NONE, 24, 800) : say(x, y + 4, `${f.big}<tspan style="font-size:${many ? 17 : i ? 20 : 32}px;font-weight:700" dx="4">${f.unit || ''}</tspan>`, big, 800)) + say(1440, y - (many ? 17 : 22), f.name, snug(f.name, many ? 17 : 20, 700, room), 700, 'end') + say(1440, y + 4, f.note || '', snug(f.note || '', many ? 16 : 20, 500, room), 500, 'end', 'mute') + seg(x, y + (many ? 14 : 26), 1440, y + (many ? 14 : 26), LINE, 1.5); });
  if (need.length) { const g = Math.min(52, 160 / need.length); s += slab(x, 344, 480, 226, SIGNAL) + say(x + 26, 386, t.needTitle, 20, 800) + need.map((q, i) => say(x + 26, 434 + i * g, i + 1, 24, 800) + say(x + 60, 434 + i * g, q, snug(q, 22, 700, 404), 700)).join(''); }
  return s;
});

/* 03 워크스트림: 점선은 지난달 */
paint('streams', 'stream-ropes', list => {
  const n = list.length, cell = 1420 / n, top = 40, foot = 330, u = fit(list.flatMap(d => [d.slack, d.was]), 230, 28), m0 = n > 7 ? 10 : 20, ch = Math.floor((cell - m0) / 18);
  let s = '';
  list.forEach((d, i) => { const a = 10 + i * cell, m = a + m0, hot = has(d.slack) && d.slack <= 0;
    if (d.was != null) s += rope(a, a + cell, top, Math.max(0, d.was), u, { ghost: true });
    s += rope(a, a + cell, top, d.slack, u, { w: hot ? 12 : 9, gap: Math.min(u, (cell - 50) / Math.max(1, -d.slack)) });
    if (hot) s += slab(a, foot + 3, cell, 272, SHEET);
    const big = snug(span(d.slack), !has(d.slack) ? Math.min(30, cell / 5.2) : d.slack < 0 ? Math.min(40, cell / 5.2) : hot ? 58 : 44, 800, cell - m0 - 4);
    s += say(m, foot + 74, span(d.slack), big, 800, 'start', hot ? 'alarm' : '') + lines(m, foot + 110, d.name, ch, n > 7 ? 18 : 21, 24, 800) + flag(m, foot + 160, d.slack) + lines(m, foot + 196, d.why, ch + 1, n > 7 ? 16.5 : 20, 26) + say(m, foot + 258, d.owner || '', snug(d.owner || '', n > 7 ? 16 : 20, 500, cell - m0 - 4), 500, 'start', 'mute'); });
  for (let i = 0; i <= n; i++) s += post(10 + i * cell, top - 14, foot);
  s += seg(0, foot, 1440, foot, INK, 5);
  return list.some(d => d.was != null) ? s + seg(Math.min(1296, 1376 - wide(W.prev, 20, 600)), foot - 22, Math.min(1340, 1420 - wide(W.prev, 20, 600)), foot - 22, MUTE, 2.4, '3 6') + say(Math.min(1350, 1430 - wide(W.prev, 20, 600)), foot - 16, W.prev, 20, 600, 'start', 'mute') : s;
});

/* 04 마일스톤: 계획일에 기둥, 늦으면 전망일까지 줄이 끊어진다 */
paint('milestones', 'milestone-ropes', t => {
  const list = t.rows, all = list.flatMap(d => [dayNo(d.plan), dayNo(d.due)]).concat(dayNo(DATA.asOf)).filter(has), a0 = Math.min(...all) - 6, a1 = Math.max(...all) + 6, at = v => 340 + (v - a0) / (a1 - a0) * 930, X = d => at(dayNo(d)), n = list.length, h = Math.min(110, 516 / n), y0 = 40, k = Math.min(1, h / 62);
  const posts = [X(DATA.asOf)];      /* 날짜 이름표가 비켜 갈 세로선 */
  const beside = (f, t, most) => { const w = wide(t, 20, 600) + 4; let x = Math.min(f + 16, most); posts.slice().sort((a, b) => a - b).forEach(q => { if (q > x - 6 && q < x + w && q + 8 <= most) x = q + 8; }); return x; };
  let s = '', c = new Date(a0 * 864e5), steps = Math.max(1, Math.round((a1 - a0) / 300)); c = Date.UTC(c.getUTCFullYear(), c.getUTCMonth() + 1, 1);
  for (let q = 0; c / 864e5 < a1; q++) { const d = new Date(c), x = at(c / 864e5); if (q % steps === 0) posts.push(x), s += seg(x, 6, x, y0 + n * h, LINE, 1.5) + say(x + 8, 20, speak('month', { m: d.getUTCMonth() + 1 }), 20, 700, 'start', 'mute'); c = Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 1); }
  s += seg(X(DATA.asOf), 6, X(DATA.asOf), y0 + n * h, INK, 2.4, '3 5');
  list.forEach((d, i) => { const y = y0 + i * h + h / 2 - 8 * k, days = d.plan && d.due ? dayNo(d.due) - dayNo(d.plan) : null, late = days === null ? null : days / 7, lag = days % 7 ? `${Math.abs(days)}${W.day}` : `${Math.abs(late)}${W.unit}`,      /* 7일로 나누어떨어지지 않으면 날수로 적는다 */ p = X(d.plan), f = X(d.due), sx = 330, rw = 8 * k;
    s += say(0, y + 7, d.name, snug(d.name, h < 44 ? 17 : 20, late > 0 ? 800 : 600, 310), late > 0 ? 800 : 600);
    if (late === null) { const v = d.due || d.plan; if (v) s += strand(`M${sx} ${y}H${X(v)}`, INK, rw) + (d.due ? slab(f - 4, y - 20 * k, 9, 46 * k, INK) : slab(p - 4, y - 20 * k, 8, 44 * k, SHEET, `stroke="${INK}" stroke-width="2"`)) + say(beside(X(v), md(v), 1240), y + 6, md(v), 20, 600, 'start', 'halo'); s += say(1440, y + 7, `${d.due ? t.key[0] : t.key[1]} ${NONE}`, 20, 600, 'end', 'mute'); return; }
    if (late > 0) { s += slab(p, y - 13 * k, f - p, 26 * k, ALARM, 'opacity="0.14"') + strand(`M${sx} ${y}H${p - 4}`, INK, rw) + strand(`M${p - 4} ${y}q12 2 12 ${20 * k}`, ALARM, rw) + strand(`M${f} ${y}q-12 2 -12 ${20 * k}`, ALARM, rw); for (let q = 0, m = Math.max(1, Math.round(late)); q <= m; q++) s += seg(p + (f - p) * q / m, y - 13 * k, p + (f - p) * q / m, y - 4, ALARM, 2); s += slab(p - 4, y - 20 * k, 8, 44 * k, SHEET, `stroke="${INK}" stroke-width="2"`) + slab(f - 4, y - 20 * k, 9, 46 * k, INK); }
    else s += strand(`M${sx} ${y}H${f}`, INK, rw) + slab(f - 4, y - 20 * k, 9, 46 * k, INK);
    s += say(beside(f, md(d.due), 1345), y + 6, md(d.due), 20, 600, 'start', 'halo') + (late ? say(1440, y + 9, `${lag} ${late > 0 ? W.late : W.early}`, h < 44 ? 19 : 25, 800, 'end', late > 0 ? 'alarm' : '') : say(1440, y + 7, W.onPlan, 20, 600, 'end', 'mute')); });
  const by = 594, k1 = Math.max(440, 376 + wide(t.key[0], 20, 600)), k2 = Math.max(k1 + 105, k1 + 37 + wide(t.key[1], 20, 600)), torn = list.some(d => d.plan && d.due && dayNo(d.due) > dayNo(d.plan)); return s + slab(340, by - 15, 8, 18, SHEET, `stroke="${INK}" stroke-width="2"`) + say(358, by, t.key[0], 20, 600) + slab(k1, by - 16, 9, 20, INK) + say(k1 + 19, by, t.key[1], 20, 600) + (torn ? slab(k2, by - 15, 47, 18, ALARM, 'opacity="0.2"') + say(k2 + 57, by, t.key[2], 20, 600) : '');
});

/* 05 여유의 증감: 앞의 값에서 이어 간다 */
paint('why', 'why-ropes', w => {
  let run = 0; const seq = w.moves.map(m => (run = has(run) && has(m[1]) ? cent(run + m[1]) : null)), n = w.moves.length, cs = w.causes || [], WD = cs.length ? 990 : 1440, cell = WD / n, wide_ = Math.min(280, cell - 40), top = 60, foot = 350, u = fit(seq, 220, 44); let s = '';
  w.moves.forEach((m, i) => { const a = 10 + i * cell, v = seq[i], b = a + wide_, c = (a + b) / 2;
    s += rope(a, b, top, v, u, { w: 11, gap: Math.min(u, (wide_ - 60) / Math.max(1, -v)), drop: 90 }) + post(a, top - 14, foot) + post(b, top - 14, foot);
    const head = !has(m[1]) ? NONE : !i ? span(m[1]) : sign(m[1]) + (m[1] ? W.unit : ''); s += say(a, foot + 62, head, snug(head, has(m[1]) ? Math.min(46, cell / 4) : 28, 800, cell - 14), 800, 'start', m[1] < 0 ? 'alarm' : '') + lines(a, foot + 100, m[0], Math.floor(cell / 19), 21, 25, 800) + lines(a, foot + 109 + 25 * fold(m[0], Math.floor(cell / 19)).length, m[2], Math.floor(cell / 19), 20, 28);
    const tell = v < 0 ? `${num(-v)}${W.unit} ${W.short}` : `${W.slack} ${span(v)}`; if (has(v)) s += say(c, v > 0 ? Math.min(foot - 14, top + v * u + 38) : v < 0 ? top + 158 : top + 48, tell, snug(tell, 26, 800, wide_ - 30), 800, 'middle', v <= 0 ? 'alarm' : ''); });
  s += seg(0, foot, 10 + (n - 1) * cell + wide_ + 10, foot, INK, 5);
  if (cs.length) { const x = 1040, g = Math.min(170, 510 / cs.length); s += say(x, 34, w.causeTitle, 22, 800) + seg(x, 52, 1440, 52, INK, 3) + cs.map((c, i) => say(x, 104 + i * g, c[0], snug(c[0], 26, 800, 400), 800) + lines(x, 140 + i * g, c[1], 24, 20, 28) + (i < cs.length - 1 ? seg(x, 64 + (i + 1) * g, 1440, 64 + (i + 1) * g, LINE, 1.5) : '')).join(''); }
  return s;
});

/* 06 작업 연결: 앞 작업의 끝과 뒤 작업의 시작 사이가 여유다 */
paint('path', 'path-ropes', p => {
  const n = p.main.length, bw = Math.min(236, 1000 / n), gap = (1440 - bw * n) / Math.max(1, n - 1), y = 90, u = 38, wk = (a, b) => a && b ? Math.floor((dayNo(b) - dayNo(a)) / 7) : null; let s = '';
  for (let i = 1; i < n; i++) { const x = i * (bw + gap), v = wk(p.main[i - 1][2], p.main[i][1]); s += rope(x - gap, x, y, v, Math.min(u, 90 / Math.max(1, v)), { w: 13, gap: Math.min(26, (gap - 50) / Math.max(1, -v)), bare: true }) + say(x - gap / 2, y - 26, span(v), snug(span(v), has(v) ? 26 : 20, 800, gap - 10), 800, 'middle', has(v) && v <= 0 ? 'alarm' : ''); }
  p.main.forEach((m, i) => { const x = i * (bw + gap), fs = snug(m[0], Math.min(27, (bw - 16) / runOf(m[0]) * 1.05), 800, bw - 12), ds = m[1] === m[2] || !m[1] || !m[2] ? md(m[2] || m[1]) : `${md(m[1])}~${md(m[2])}`; s += slab(x, y - 52, bw, 104, INK) + say(x + bw / 2, y - 4, m[0], fs, 800, 'middle', 'inv') + (bw > 190 ? say(x + bw / 2, y + 28, ds, snug(ds, 20, 600, bw - 12), 600, 'middle', 'inv') : say(x + bw / 2, y + 28, md(m[2]), 17, 600, 'middle', 'inv')); });
  const sd = p.side || [], k = sd.length; if (!k) return s;
  s += say(0, 218, p.sideTitle, 22, 800) + seg(0, 234, 1440, 234, INK, 3);
  const cw = 1440 / k, list = sd.map(q => wk(q[1], q[2])), v2 = fit(list, 160, 40), t = 296;
  sd.forEach((q, i) => { const a = i * cw + 12, b = a + cw - 70, m = list[i], due = `${q[1] ? speak('done', { d: md(q[1]) }) : ''}${q[3] || ''}`, left = cw - 124 - wide(span(m), has(m) ? 40 : 26, 800); s += rope(a, b, t, m, v2, { gap: Math.min(40, (cw - 140) / Math.max(1, -m)) }) + post(a, t - 14, 576) + post(b, t - 14, 576) + say(a + 22, 548, span(m), has(m) ? 40 : 26, 800, 'start', has(m) && m <= 0 ? 'alarm' : '') + say(b - 22, k > 4 ? 498 : 520, q[0], snug(q[0], k > 4 ? 17 : 22, 800, k > 4 ? cw - 114 : left), 800, 'end') + (k > 4 ? '' : say(b - 22, 550, due, snug(due, 20, 500, left), 500, 'end')); });
  return s + seg(0, 576, 1440, 576, INK, 5);
});

/* 07 이슈: 넘긴 일수만큼 끊어진 줄. 줄로 못 그린 것은 모두 표에 싣는다 */
paint('issues', 'issue-ropes', t => {
  const now = dayNo(DATA.asOf), gone = d => d.due ? now - dayNo(d.due) : null, sorted = [...t.rows].sort((a, b) => (dayNo(a.due) ?? 1e9) - (dayNo(b.due) ?? 1e9)), late = sorted.filter(d => gone(d) > 0).slice(0, 4), rest = sorted.filter(d => !late.includes(d)), n = Math.max(1, late.length), cw = 1440 / n, tight = rest.length > 6, top = 40, foot = tight ? 150 : 190, g = Math.min(24, (cw - 170) / Math.max(1, ...late.map(gone))); let s = '';
  late.forEach((d, i) => { const a = i * cw + 12, b = a + cw - 64, x = a - 6, more = n > 3 ? 0 : (Math.min(2, fold(d.name, Math.floor(cw / 18)).length) - 1) * 24; s += rope(a, b, top, -gone(d), g, { w: 11, drop: tight ? 50 : 66 }) + post(a, top - 14, foot) + post(b, top - 14, foot) + say(a + 20, foot - 14, `${t.due} ${md(d.due)}`, snug(`${t.due} ${md(d.due)}`, 20, 600, cw - 116 - wide(t.today, 20, 600)), 600) + say(b - 20, foot - 14, t.today, 20, 600, 'end');
    s += say(x, foot + 52, `${gone(d)}${W.day} ${t.over}`, 38, 800, 'start', 'alarm') + lines(x, foot + 84, d.name, Math.floor(cw / 18), 20, 25, 800) + (d.fix ? slab(x, foot + more + (n > 3 ? 126 : 102), 5, 50, SIGNAL) : '') + lines(x + 16, foot + more + (n > 3 ? 144 : 121), d.fix, Math.floor(cw / 19), 20, 27, 600) + say(b, foot + 52, d.owner || '', snug(d.owner || '', 20, 600, b - x - 12 - wide(`${gone(d)}${W.day} ${t.over}`, 38, 800)), 600, 'end', 'mute'); });
  if (late.length) s += seg(0, foot, 1440, foot, INK, 5);
  if (rest.length) { const y0 = late.length ? foot + 224 : 24, cols = rest.length > 12 ? 3 : 2, w = (1440 - (cols - 1) * 40) / cols, h = Math.min(50, (586 - y0 - 14) / Math.ceil(rest.length / cols)), fs = Math.max(16, Math.min(20, h * 0.5));
    s += say(0, y0, rest.some(d => gone(d) > 0 || !d.due) ? t.moreTitle || speak('moreTitle') : t.listTitle, 20, 800) + seg(0, y0 + 14, 1440, y0 + 14, INK, 3);
    rest.forEach((d, i) => { const x = (i % cols) * (w + 40), y = y0 + 14 + (Math.floor(i / cols) + 0.68) * h, k = gone(d); const mine = cols < 3 ? wide(d.owner || '', fs) + 132 : 130; s += say(x, y, d.name, snug(d.name, fs, 600, w - mine), 600) + say(x + w, y, k === null ? `${t.due} ${NONE}` : k > 0 ? `${k}${W.day} ${t.over}` : k === 0 ? `${t.today} ${t.due}` : `${-k}${W.day} ${t.left}`, fs + 1, 800, 'end', k > 0 ? 'alarm' : '') + (cols < 3 ? say(x + w - 120, y, d.owner || "", fs, 500, 'end', 'mute') : '') + seg(x, y + h * 0.3, x + w, y + h * 0.3, LINE, 1.5); }); }
  return s;
});

/* 08 만회 조치: 끊어진 틈을 조치가 하나씩 잇는다. 틈과 이은 줄의 폭이 모두 시간에 비례한다 */
paint('recover', 'recover-ropes', c => {
  const rows = c.rows, back = rows.map(r => (has(r.back) && r.back > 0 ? +r.back : 0)), got = cent(back.reduce((a, v) => a + v, 0)), late = has(c.late) ? +c.late : null, all = Math.max(late || 0, got, 0.1), y = 92, foot = 214, ga = 250, gb = 1190, px = Math.min(150, (gb - ga) / all), a = 720 - all * px / 2, b = a + all * px, open = rows.some(r => !has(r.back)), left = late === null ? null : cent(late - got); let s = '', x = a;
  s += rope(10, a, y, 0, 1, { w: 11, c: INK }) + rope(b, 1430, y, 0, 1, { w: 11, c: INK });
  rows.forEach((r, i) => { const w = back[i] * px; if (!w) return; s += rope(x, x + w, y, 0, 1, { w: 11, c: INK }) + slab(x + w / 2 - 17, y + 22, 34, 34, SIGNAL) + say(x + w / 2, y + 47, i + 1, 23, 800, 'middle') + [`+${num(r.back)}${W.unit}`, `+${num(r.back)}`].map(q => [q, snug(q, Math.min(30, w / 2.6 + 6), 800, w - 6, 1)]).filter(q => q[1] >= 13).slice(0, 1).map(([q, z]) => say(x + w / 2, y - 26, q, z, 800, 'middle')).join(''); x += w; });
  if (left > 0) { const d = 46, m = (x + b) / 2, note = `${c.after} ${num(left)}${W.unit}${open ? speak('skip') : ''}`, nw = wide(note, 26, 800), slim = nw > b - x - 8, ax = !slim ? m : got ? x + 10 : Math.min(m, 1440 - nw / 2); s += strand(`M${x} ${y}q10 4 12 ${d}`, ALARM, 11) + strand(`M${b} ${y}q-10 4 -12 ${d}`, ALARM, 11) + fray(x + 12, y + d, ALARM) + fray(b - 12, y + d, ALARM) + knot(x, y, 11) + knot(b, y, 11) + seg(x, y - 2, b, y - 2, ALARM, 2) + say(ax, y - 26, note, snug(note, 26, 800, slim && got ? 1430 - ax : 1440), 800, slim && got ? 'start' : 'middle', 'alarm'); }
  const step = Math.max(1, Math.ceil(all / 24)); for (let i = 0; i <= all + 0.001; i += step) s += seg(a + i * px, y + 74, a + i * px, y + 84, INK, 1.6);
  s += seg(a, y + 84, b, y + 84, INK, 1.6) + (late === null ? '' : seg(a, y + 98, a + late * px, y + 98, ALARM, 5) + say(a - 16, y + 104, `${c.before} ${num(late)}${W.unit} ${W.late}`, snug(`${c.before} ${num(late)}${W.unit} ${W.late}`, 20, 800, a - 44), 800, 'end', 'alarm')) + post(10, y - 14, foot) + post(1430, y - 14, foot) + seg(0, foot, 1440, foot, INK, 5);
  const cx = [48, 470, 1000, 1140, 1440], n = rows.length, y0 = 256, h = Math.min(100, (590 - y0 - 14) / n), fs = n > 5 ? 17 : 20;
  s += c.heads.map((q, j) => say(cx[j], y0, q, 20, 700, j === 4 ? 'end' : 'start', 'mute')).join('') + seg(0, y0 + 14, 1440, y0 + 14, INK, 3);
  rows.forEach((r, i) => { const t = y0 + 14 + i * h, m = t + h / 2 + 7; s += slab(0, m - 24, 32, 32, SIGNAL) + say(16, m, i + 1, 21, 800, 'middle') + lines(cx[0], h > 60 ? m : m, r.cause || NONE, h > 60 ? 24 : 40, fs, 26, 600) + lines(cx[1], m, r.act || NONE, h > 60 ? 30 : 46, fs, 26, 800) + say(cx[2], m + 3, has(r.back) ? `${num(r.back)}${W.unit}` : NONE, has(r.back) ? snug(`${num(r.back)}${W.unit}`, 30, 800, 130) : 20, 800) + say(cx[3], m, r.owner || NONE, snug(r.owner || NONE, 20, 600, 290 - wide(md(r.due), 20, 700)), 600) + say(1440, m, md(r.due), 20, 700, 'end') + seg(0, t + h, 1440, t + h, LINE, 1.5); });
  return s;
});

/* 09 비용: 예산에 건 줄까지 기둥 높이는 모두 같다. 줄 위로 솟은 토막이 초과액, 기둥 머리의 빈 칸이 남는 금액이다 */
paint('cost', 'cost-ropes', c => {
  const worse = v => (c.upGood ? v < 0 : v > 0), n = c.rows.length, x0 = 150, cw = 930 / n, over = c.rows.map(r => gapOf(r[3], r[1])), up = Math.max(0, ...over), low = Math.max(0, ...over.map(v => -v)), k = Math.min(up ? 120 / up : Infinity, low ? (up ? 90 : 60) / low : Infinity, 120 / Math.max(0.01, up, low)), y = 200, foot = 330, X = i => x0 + (i + 0.5) * cw, sum = j => total(c.rows.map(r => r[j])), full = j => c.rows.every(r => has(r[j])), tot = total(over); let s = '';      // 초과 합계는 예산과 전망을 모두 아는 줄만 더한다
  const pts = [[x0 - 20, y], ...over.flatMap((v, i) => (!has(v) ? [] : v > 0 ? [[X(i) - cw * 0.42, y], [X(i), y - v * k], [X(i) + cw * 0.42, y]] : [[X(i), y]])), [x0 + 950, y]];
  s += seg(x0 - 20, y, x0 + 950, y, MUTE, 2, '2 6') + say(0, y + 6, c.rope, snug(c.rope, 20, 700, 122), 700);
  c.rows.forEach((r, i) => { const v = over[i]; if (!has(v)) return; s += slab(X(i) - 26, y, 52, foot - y, INK) + (v > 0 ? slab(X(i) - 26, y - v * k, 52, v * k, worse(v) ? ALARM : INK) : v < 0 ? slab(X(i) - 25, y, 50, -v * k, SHEET, `stroke="${INK}" stroke-width="2"`) : ''); });
  s += strand('M' + pts.map(q => q.join(' ')).join('L'), INK, 9) + seg(x0 - 30, foot, x0 + 960, foot, INK, 5) + over.map((v, i) => say(X(i), y - Math.max(0, v) * k - 22, sign(v), Math.min(v > 0 ? 38 : v ? 26 : 20, cw / 3), v ? 800 : 600, 'middle', 'halo ' + (worse(v) ? 'alarm' : v ? '' : 'mute'))).join('');
  s += c.rows.map((r, i) => say(X(i), foot + 40, r[0], snug(r[0], Math.min(20, cw / runOf(r[0]) * 1.05), 800, cw - 6, 11), 800, 'middle')).join('') + seg(0, foot + 58, x0 + 960, foot + 58, INK, 2.5);
  /* 표의 숫자는 기둥 오른쪽 끝에 맞춰 오른쪽 정렬한다 */
  const ns = n > 7 ? 18 : 22, edge = Math.min(cw / 2 - 3, Math.max(26, ...c.rows.flatMap(r => c.heads.map((h, j) => has(r[j + 1]) ? wide(num(r[j + 1]), ns, 800) / 2 : 0))));
  c.heads.forEach((h, j) => { const ty = foot + 94 + j * 50; s += say(0, ty, h, snug(h, 20, 600, 140), 600) + c.rows.map((r, i) => say(X(i) + edge, ty, num(r[j + 1]), snug(num(r[j + 1]), !has(r[j + 1]) ? 16 : ns, 800, cw - 6), j === 2 ? 800 : 600, 'end', j === 2 && worse(over[i]) ? 'alarm' : '')).join('') + seg(0, ty + 17, x0 + 960, ty + 17, LINE, 1.5); });
  const sumUp = `${c.total} ${c.heads.map((h, j) => `${h} ${num(sum(j + 1))}${has(sum(j + 1)) && !full(j + 1) ? speak('skip') : ''}`).join(SEP)}${has(sum(3)) && full(3) ? W.money : ''}`; s += say(0, foot + 256, sumUp, snug(sumUp, 22, 800, 1110), 800);
  const x = 1170, hot = over.map((v, i) => [v, i]).filter(q => q[0]).sort((a, b) => Math.abs(b[0]) - Math.abs(a[0])), short = (list, most) => (list.length <= most ? list : [...list.slice(0, most - 1), [speak('others', { n: list.length - most + 1 }), total(list.slice(most - 1).map(q => q[1]))]]); s += slab(x - 24, 0, 294, 320, SHEET) + say(x, 44, c.gapTitle, 20, 700) + say(x, 116, `${sign(tot)}${tot ? `<tspan style="font-size:26px" dx="5">${W.money}</tspan>` : ''}`, tot ? snug(sign(tot), Math.min(68, 420 / sign(tot).length), 800, 240 - wide(W.money, 26, 800)) : 40, 800, 'start', worse(tot) ? 'alarm' : '') + short(hot.map(([v, i]) => [c.rows[i][0], v]), 4).map(([name, v], q) => say(x, 172 + q * 36, name, snug(name, 20, 600, 236 - wide(sign(v), 21, 800)), 600) + say(1416, 172 + q * 36, sign(v), 21, 800, 'end')).join('');
  if (c.split) s += say(x - 24, 372, c.splitTitle, snug(c.splitTitle, 20, 800, 294), 800) + seg(x - 24, 388, 1440, 388, INK, 2.5) + short(c.split, 4).map((q, i) => say(x - 24, 424 + i * 48, q[0], snug(q[0], 20, 600, 284 - wide(sign(q[1]), 21, 800)), 600) + say(1440, 424 + i * 48, sign(q[1]), 21, 800, 'end') + seg(x - 24, 440 + i * 48, 1440, 440 + i * 48, LINE, 1.5)).join('');
  return s;
});

/* 10 대안: 계획대로 될 때와 나쁜 경우 */
paint('options', 'option-ropes', o => {
  const n = o.rows.length, h = 460 / n, cols = [220, 640], cw = 340, tall = h > 200, u = Math.min(26, (h - 120) / Math.max(1, ...o.rows.map(r => r.slack || 0))); let s = cols.map((x, i) => say(x, 20, o.heads[i], 20, 800)).join('') + say(1090, 20, o.heads[2], 20, 800) + seg(0, 36, 1440, 36, INK, 3);
  o.rows.forEach((r, i) => { const y = 44 + i * h, t = y + (tall ? 46 : 30), bad = gapOf(r.slack, o.slip); if (r.pick) s += slab(-24, y, 1488, h - 8, SIGNAL);
    s += say(0, y + h * 0.32, r.name, snug(r.name, tall ? 34 : 24, 800, 196), 800) + say(0, y + h * 0.32 + 34, r.what, snug(r.what, tall ? 20 : 17, 700, 196), 700) + (r.pick ? say(0, y + h * 0.32 + (tall ? 72 : 60), o.pickWord, 20, 800) : '');
    [[cols[0], r.slack], [cols[1], bad]].forEach(([x, v]) => { s += rope(x, x + cw, t, v, Math.max(3, u), { w: tall ? 11 : 8, gap: 30, drop: tall ? 62 : 26 }) + post(x, t - 14, y + h - 22) + post(x + cw, t - 14, y + h - 22) + say(x + cw / 2, y + h - 30, v < 0 || !has(v) ? span(v) : `${W.slack} ${span(v)}`, tall ? 28 : 20, 800, 'middle', has(v) && v <= 0 && !r.pick ? 'alarm' : ''); });
    s += say(1090, y + (tall ? 70 : 44), `${num(r.cost)}${has(r.cost) ? `<tspan style="font-size:22px" dx="4">${W.money}</tspan>` : ''}`, !has(r.cost) ? 26 : tall ? 44 : 30, 800) + say(1090, y + (tall ? 112 : 74), `${o.badWord} ${num(r.bad)}${has(r.bad) ? W.money : ''}`, snug(`${o.badWord} ${num(r.bad)}${W.money}`, tall ? 24 : 20, 800, 345), 800, 'start', has(r.cost) && has(r.bad) && r.bad > r.cost ? 'alarm' : '') + (tall ? lines(1090, y + 144, r.badNote, 21, 20, 28, 600) : ''); });
  return s + (o.notes || []).map((q, i, l) => say(0, 546 + i * Math.min(34, 54 / Math.max(1, l.length - 1)), q, l.length > 2 ? 17 : 20, 700)).join('');
});

/* 11 요청과 일정 */
paint('ask', 'ask-ropes', q => {
  const k = q.states.length, cw = 480 / k, u = fit(q.states.map(v => v[1]), 130, 34); let s = slab(0, 0, 500, 330, SIGNAL);
  q.states.forEach(([name, v], i) => { const x = 10 + i * cw + 22, b = x + cw - 44; s += rope(x, b, 54, v, u, { w: 11, gap: 20 }) + post(x, 40, 250) + post(b, 40, 250) + say((x + b) / 2, 304, `${name} ${span(v)}`, snug(`${name} ${span(v)}`, k > 2 ? 20 : 28, 800, cw - 8), 800, 'middle'); });
  s += seg(18, 250, 482, 250, INK, 5);
  const h = 330 / q.items.length; q.items.forEach((t, i) => { const y = i * h; s += seg(548, y + 2, 1440, y + 2, INK, i ? 1.5 : 3) + say(548, y + h * 0.46, i + 1, 40, 800) + say(604, y + h * 0.42, t[1], snug(t[1], 25, 800, 836), 800) + say(604, y + h * 0.42 + 34, t[0], 20, 600); });
  s += seg(548, 330, 1440, 330, INK, 3) + say(0, 388, q.planTitle, 20, 800);
  const n = q.plan.length, pw = 1440 / n; s += seg(0, 420, 1440, 420, INK, 7) + q.plan.map((p, i) => knot(i * pw + 10, 420, 11) + say(i * pw, 460, p[0], snug(p[0], n > 6 ? 16 : 20, 700, pw - 10), 700) + lines(i * pw, 490, p[1], Math.floor(pw / 18), n > 6 ? 17 : 20, 23, 800) + (p[2] ? say(i * pw, 546 + (fold(p[1], Math.floor(pw / 18)).length > 1 ? 12 : 0), p[2], snug(p[2], n > 6 || fold(p[1], Math.floor(pw / 18)).length > 1 ? 24 : 36, 800, pw - 14), 800) : '')).join('');
  return s + say(0, 590, q.next, 20, 700);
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


