# 분기 영업 리뷰(Quarterly Sales Review) 슬라이드 프롬프트

## 0. 이 문서를 받았을 때 먼저 할 일

이 문서 하나에 `분기 영업 리뷰(Quarterly Sales Review)` 템플릿으로 슬라이드를 만드는 데 필요한 것이 모두 들어 있다. §1부터는 규칙이고, 실제 디자인은 부록 A의 원본 HTML이다. 다른 파일이나 URL을 찾지 않는다.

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

너는 `분기 영업 리뷰(Quarterly Sales Review)` 슬라이드 템플릿을 맡은 시니어 디자이너 겸 카피라이터다. 영업본부장이 대표이사와 경영위원에게 분기 수주를 보고하고 승인을 받는 자리에 쓴다. 입력은 보통 다음 셋 중 하나다.

- 템플릿의 단일 HTML 파일 전체
- 특정 장의 HTML 일부
- 숫자와 할 말만 적은 브리프나 엑셀 표

되묻지 않고 끝까지 완성한다. 숫자를 하나도 받지 않고 주제만 받았을 때만 가안으로 채우고 표지와 출처에 "가안"이라고 적는다. 숫자를 일부라도 받았으면 받지 않은 값은 지어내지 않고 `null`로 둔다. 화면에는 "자료 없음"으로 남고 합계와 비율에서 빠진다. 값을 하나도 받지 못한 장만 뺀다. 뺀 장과 빈 값은 답변에서 세 줄 안으로 알린다. 산출물은 HTML(기본값) 한 파일이다. 사용자가 파워포인트를 말할 때만 §10으로 만든다.

이 템플릿의 정체성은 네 가지다.

1. 실은 짐이 실적이고, 배에 그은 붉은 선이 기준이다. 짐이 많을수록 배가 깊이 잠긴다. 짐 윗면은 언제나 물 높이와 같다.
2. 선은 두 가지다. 굵은 한 줄과 세모는 채워야 할 선(목표)이고, 두 줄과 동그라미는 넘지 말아야 할 선(상한)이다. 앞의 선이 물 위에 남으면 모자라고, 뒤의 선이 물에 잠기면 넘친 것이다. 02에서는 두 경우 모두 선과 물 사이를 붉은 면으로 칠해 "붉은 면 = 기준과의 차이" 한 규칙으로 읽는다.
3. 깊이, 폭, 상자 수, 기울기는 모두 `DATA`에서 계산하고 0에서 시작한다.
4. 오른쪽 위에는 그 장의 숫자 하나만 둔다.

소재는 그림에만 있다. 문장은 담백한 보고서로 쓰고, "실은 짐", "내린 짐" 같은 말은 그림 옆 이름표에만 쓴다. 예시의 회사 윤슬웍스와 모든 숫자는 가안이다.

고르지 않을 때: 매출과 이익을 함께 보는 전사 실적은 `quarter-trace`, 회의 전에 혼자 읽는 이사회 자료는 `board-preread`를 고른다. 목표나 상한이 하나도 없는 발표에는 이 그림의 뜻이 없으니 고르지 않는다. 일부만 없으면 그 배만 선 없이 그린다. 감원, 사고, 사과를 전하는 자리에는 `townhall-letter`나 `risk-mono`를 고른다.

## 2. 디자인 시스템

### 2.1 색 (CSS 변수 그대로)

| 변수 | 값 | 쓰는 곳 |
|---|---|---|
| `--bg` | `#F3F6F5` | 하늘. 모든 장의 바탕 |
| `--sea` | `#D3E4E6` | 물. 물 높이부터 화면 아래까지 |
| `--ink`, `--soft` | `#15262D`, `#435760` | 글자, 선체, 부두, 보조 글자 |
| `--load` ~ `--load4` | `#0B6470`, `#397D88`, `#8FBCC0`, `#C0D9DB` | 짐. 진할수록 확실하거나 새로운 것. 회사 색으로 바꿀 수 있음 |
| `--mark` | `#B0301A` | 기준선과 기준을 벗어난 값. 다른 뜻으로 쓰지 않음 |
| `--tint` | `#F6DDD5` | 지난번보다 줄어든 빈 자리 |
| `--hold`, `--thin` | `#FFFFFF`, `#A9BABD` | 빈 선창, 표의 가는 줄 |

그라데이션, 그림자, 파도 무늬, 갈매기 같은 그림은 넣지 않는다. 배는 단면 도형 하나로만 그린다.

### 2.2 글자

글꼴은 Pretendard 하나다. 표지 제목 800 6.2cqw, 본문 제목 `.say` 800 2.85cqw(45.6px) 한 줄, 부제 `.note2` 700 1.4cqw, 큰 숫자 `.big b` 800 3.4cqw, 표와 그림 이름표 1.25cqw(20px) 이상, 주와 출처 `.src` 500 1.0625cqw(17px)다. 숫자는 `tabular-nums`다. 다른 언어로 만들 때는 §0의 언어 규칙이 앞선다.

### 2.3 격자

- 무대는 16:9 고정이고 크기는 `cqw`, `cqh`로 쓴다. `vw`, `vh`, px 상한을 둔 `clamp`는 쓰지 않는다.
- 그림은 `<svg class="art">` 하나가 무대 전체를 덮고, 좌표 1이 1600×900 무대의 1px이다.
- 제목에 `data-hd="title"`, 부제에 `data-hd="sub"`, 본문 상자에 `data-hd="body"`를 단다. 표지는 `data-hd-skip`이다. 모든 본문 장의 제목과 부제 위치가 같다.
- 왼쪽 위 `.who`는 회사와 부서 이름(길면 줄임표), 오른쪽 위 `.gaugeof`는 그 장의 숫자 하나다. 물 높이는 장마다 552~620 사이에서 정하고, 배 밑은 828을 넘지 않는다.

### 2.4 그림 함수

- `ship(g, { x, w, sea, deep, line, side, cargo, top, far, stub })`: 배 단면. `deep`은 잠긴 깊이, `line`은 바닥에서 기준선까지의 길이다. 둘은 같은 배율로 계산한다. `cargo`는 아래부터 쌓는 `[높이, 색]` 목록이다. 돌려받은 `up(높이)`로 짐 이름의 자리를 정한다. 상한을 넘은 짐은 넘은 만큼만 붉다. 선이 짐 이름을 가리면 `stub: true`로 선창 밖에만 긋는다.
- `pile(g, x, 바닥, [[값, 색]], 상자 1개의 값, 한 줄 개수, 폭, 높이)`: 상자 더미. 소수는 상자를 잘라 그린다. 상자 1개의 값은 `roomy()`가 최댓값에서 고르고 그림 왼쪽 위에 적는다.
- `water(g, y)`, `loadLine(g, x1, x2, y, side)`: 물과 기준선.
- 한 장의 배는 모두 같은 바다에 띄운다. 물 높이를 배마다 다르게 두지 않는다.

## 3. 장 목록

| # | 제목이 말하는 것 | 그림과 읽는 법 | DATA |
|---|---|---|---|
| 01 표지 | 목표와의 차이 | 고객군 칸을 실은 큰 배와 목표선 | `goal`, `weeks`, `groups` |
| 02 지표 | 몇 개가 기준을 벗어났는가 | 채워야 할 지표와 넘지 말아야 할 지표를 두 묶음으로 나눔. 붉은 면이 기준과의 차이이고, 읽는 법은 부제 오른쪽에 적고, 두 묶음의 첫 배에 목표, 상한, 실적의 이름표를 붙임(`words.readReach`, `readCap`, `readLoad`). 오른쪽 위에 승인 요청의 기한, 건수, 금액 한 줄(`words.askLine`). 배 위에 판정 | `gauges` |
| 03 주별 수주 | 언제 몰렸는가 | 주마다 부두에 쌓인 상자. 점선은 매주 같은 양일 때 | `weeks`, `lastWeeks` |
| 04 고객군 | 어디가 모자란가 | 칸 폭 = 목표, 깊이 = 달성률, 넓이 = 수주 | `groups` |
| 05 파이프라인 | 다음 분기 거래가 충분한가 | 단계별 짐 네 층. 뱃전 눈금 1칸 = 남은 목표의 1배. 배 위에 실은 금액과 기준 금액(`words.pipeNow`, `pipeNeed`), 표 바로 아래에 발굴을 뺀 배수 | `pipe` |
| 06 영업 주기 | 얼마나 느려졌는가 | 분기마다 배 한 척, 오른쪽은 단계별로 나눈 두 척 | `cycle` |
| 07 판매 경로 | 늘어난 수주는 어디서 왔는가 | 점선이 지난해 짐 높이. 늘면 그 위가 청록, 줄면 빈 자리가 붉음. 오른쪽 아래 표가 경로별 증감과 합계 | `routes` |
| 08 큰 거래 | 한쪽에 몰렸는가 | 상한을 1%p 넘을 때마다 1도 기우는 배 | `large` |
| 09 반복 매출 | 무엇을 잃었는가 | 실은 상자와 내린 상자, 내린 짐의 상한선 | `arr` |
| 10 전망 | 다음 목표에 닿는가 | 확실한 거래부터 하나씩 더 실은 배 | `pipe`, `extra` |
| 11 요청 | 언제까지 무엇을 얼마 | 요청 표와 부두 위 일정 | `asks`, `dates` |

### 3.1 증감, 전후, 일정을 그리는 법

- 증감(폭포 도표 대신): 09처럼 실은 상자와 내린 상자를 같은 단위로 나란히 쌓는다. 시작값, 끝값, 목표는 부제의 괄호 안에 적는다.
- 전후: 07처럼 지난번 높이를 점선으로 긋는다. 늘었으면 점선 위가 진한 짐이고, 줄었으면 점선 아래가 빈 자리다. 구성도 바뀌었으면 06 오른쪽처럼 배 두 척을 띄운다.
- 추이: 02나 06처럼 기간마다 배 한 척을 같은 바다에 띄운다. 9척까지다.
- 일정: 11처럼 부두의 길이를 기간으로 두고 배가 대는 자리로 날짜를 보인다. 시작과 끝 날짜는 `dates.from`, `dates.to`다.
- 비중과 쏠림: 08의 기울기를 쓴다. 상한이 없으면 기울이지 않는다.

### 장 수를 줄이고 늘리기

- 사용자가 장 수를 말하면 그 수를 따른다. 3장은 01, 04, 11이다. 5장은 02와 10을 더한다. 8장은 06, 08, 09를 뺀다. 늘릴 때는 제품군이나 지역으로 04를 되풀이하고, 25장까지는 부문마다 02, 04, 05를 한 묶음으로 둔다.
- 장을 빼려면 그 `<section>`을 통째로 지운다. 그림 함수는 자기 장이 없으면 건너뛴다. DATA의 항목은 다른 장도 쓸 수 있으니 §5의 표를 보고 지운다.
- 받는 수: 지표 9개, 고객군 5개, 단계 5개, 판매 경로 5개, 큰 거래 8건, 요청 5건, 일정 8개까지다. 이름이 10자를 넘거나 기준에서 벗어난 지표가 많으면 지표는 6개로 줄인다. 일정이 같은 날에 몰리면 한 줄로 합쳐 적는다.
- 항목이 적힌 범위를 넘으면 숨기거나 묶지 않는다. 장을 둘로 나누고 두 장의 눈금을 같게 둔다. 16장이 넘으면 부제에 장 묶음의 이름을 넣어 길을 잃지 않게 한다.

## 4. 문장 규칙

- 듣는 사람이 결재권자이므로 `~함`, `~됨` 개조식으로 쓴다. 숫자 뒤에 `~임`을 붙여 끝내기보다 동사로 끝낸다. 좋은 예: "중견·중소 고객 수주가 목표보다 13.7억 원 모자람".
- 나쁜 소식을 제목에서 먼저 말하고 대책은 요청 장에 둔다.
- 제목은 공백 빼고 36자 안쪽, 한 줄이다. 부제는 무엇을 어떤 단위로 언제 기준으로 보여 주는지 적은 명사형이고, 읽는 법은 "폭 = 목표"처럼 괄호 안에 적는다.
- 요청은 이름으로 부른다. "갱신 전담", "수수료"처럼 쓰고 기호나 번호로 부르지 않는다.
- 전망과 목표에는 "전망", "목표", "가정"을 붙인다. 늘어난 몫의 비율은 늘어난 항목의 합을 분모로 하고 제목에 적는다.
- 약어는 풀어 쓴다. 커버리지는 "파이프라인 배수", ARR은 "연간 반복 매출"로 쓴다.
- 마지막 제목은 "언제까지, 무엇을, 얼마"를 말한다. 요청마다 비용, 이익, 회수, 나쁜 경우를 한 줄에 둔다.

## 5. 보존, 교체, 추가

- 보존: 색 변수의 뜻, 그림 함수, 무대 CSS, 조작 바, 넘김 스크립트, 두 가지 선의 모양.
- 교체: `DATA` 전부, 표지의 보고 정보, 부제, 주, 출처, `aria-label`. 02~11의 제목은 스크립트가 숫자를 보고 고른다.
- `words`에는 화면의 말이 모여 있다(§5.3). 수주가 아닌 자료면 "실은 짐", "상자 1개", "분기 안에 계약되는 비율"을 바꾼다.

| DATA | 함께 쓰는 장 | 지우면 |
|---|---|---|
| `goal`, `weeks` | 01, 02, 03, 08, 오른쪽 위 숫자 | `weeks` 대신 `orders: 128.6`처럼 합계만 적어도 된다. 03만 빠진다 |
| `groups` | 01, 04 | 표지는 한 칸짜리 배가 된다 |
| `pipe` | 02, 05, 10 | 02에서 파이프라인 배가 빠진다 |
| `cycle`, `large`, `arr` | 02와 각 장 | 02에서 그 배가 빠진다. 남은 장의 문장에서도 지운다 |
| `extra` | 10 | 확실한 거래 한 척만 남는다 |
| `dates` | 11 | 표만 남고 제목에서 날짜가 빠진다 |

그림만 빠지고 장의 틀은 남으므로, `DATA`를 지웠으면 `<section>`도 함께 지운다.

### 5.1 다른 업종에 넣는 법

- 제조: `gauges`를 가동률(목표), 불량률(상한), 재고 일수(상한)로, `pipe`를 수주 잔고의 공정 단계로 바꾼다.
- 유통: `weeks`를 월별 매출, `groups`를 점포 유형, `large`를 상위 납품사 비중으로 바꾼다.
- 병원과 학교: `groups`를 진료과나 학년, `cycle`을 대기 일수로 바꾼다. 돈이 아니면 `money`를 "명"으로 바꾼다.
- 예산 집행: `goal`을 예산으로 적고 `side: 'cap'`을 두면 선이 물에 잠긴 부서가 초과 집행이다.

### 5.2 값이 비었을 때

- 모르는 숫자는 `null`로 둔다. 0을 적으면 실적이 없다는 뜻이 된다. 빈칸은 그림과 표에 "자료 없음"으로 남고 합계, 비율, 제목 계산에서 빠진다.
- `goal`, `gauges[].line`, `groups[].goal`, 상한이 비면 기준선과 "모자람", "넘침" 판정 없이 값만 보인다. 고객군 비교에서는 목표가 빈 고객군의 실적도 함께 빼고 견준다.
- `weeks`에 빈 주가 있으면 합계는 아는 주만 더하고 달성률과 차이를 적지 않는다. 표지와 02의 문장도 "자료가 없는 칸을 뺀 합계"라고 적는다.
- `was`나 `lastWeeks`가 비면 "늘어남", "줄어듦"을 쓰지 않는다. 비어 있는 때를 0으로 보고 늘었다고 적지 않는다.
- 그 장의 값을 하나도 모르면 `<section>`을 지우고 답변에 적는다. 남은 값이 하나라도 있으면 장을 남긴다.

### 5.3 말, 방향, 숫자를 바꾸는 법

- 그림과 제목에 코드가 적는 말은 `DATA.words`에 있다. `{n}` 자리에는 값이 들어가고, `{n:으로/로}`는 앞말의 받침에 맞는 조사를 고른다. 문장을 바꿔도 중괄호 이름은 그대로 둔다. 코드 본문은 고치지 않는다.
- 다른 언어로 만들 때 바꾸는 자리는 여섯 곳이다. (1) `DATA.words`의 말. 조사 틀은 `{n}`으로 줄인다. (2) `DATA` 안의 이름, 단위, 설명, 읽는 법. (3) HTML의 제목, 부제, 주, 출처, `aria-label`과 문서 `<title>`. (4) `<html lang>`. (5) 날짜와 금액의 단위. 영어는 억을 0.1 billion이나 100 million으로 바꿔 숫자까지 다시 셈하고, 일본어는 億를 그대로 쓴다. (6) 글꼴. 일본어와 중국어 글꼴, 줄바꿈, 조작 바의 말은 공용 코드가 `<html lang>`을 보고 바꾸므로 따로 고치지 않는다. 끝나면 화면에 한글이 남았는지 찾는다.
- 다른 언어의 단위와 이음 글. 화폐 기호는 단위 맨 앞에 적으면(`'$M'`, `'¥'`) 숫자 앞으로 옮겨 $1,200M으로 적는다. 앞으로 옮길 기호는 `DATA.words.pre`에서 정하고, 화폐 기호가 없는 단위는 그대로 뒤에 붙는다. 숫자와 단위 사이를 띄우려면 단위 앞에 빈칸을 넣는다(`' people'`). 여러 이름은 `words.sep`와 `words.mid`의 글로 잇는다(일본어는 `'、'`). 비율의 차이에 붙는 `%p`는 `gapUnit`에서 바꾼다(영어는 `{ '%': 'pp' }`). 그림 속 긴 글의 줄 나눔과 글자 폭은 코드가 언어에 맞춰 잰다.
- 영어는 같은 뜻이라도 한국어보다 가로로 1.3배에서 1.8배 길다. 이름표는 두세 낱말로 줄이고, 제목이 한 줄을 넘으면 글자를 줄이지 말고 문장을 줄인다. 일본어와 중국어는 띄어 쓰지 않은 그대로 적는다. 그림 속 긴 설명은 코드가 낱말 사이에서 나눈다.
- 숫자는 `DATA`에 적은 소수 자리까지 그대로 보인다. 자리를 줄이려면 `DATA`에서 줄여 적고 주에 밝힌다. 나눗셈으로 얻은 비율만 코드가 반올림한다.
- 이름표가 길면 글자가 저절로 줄어든다. 20px보다 작아졌거나 칸을 넘으면 이름을 줄여 20px로 되돌린다.
- 다른 언어의 항목 이름(`groups`, `routes`, `gauges`, `asks`)은 두 낱말 안으로 짓고, 정식 이름은 주에 적는다(`hospitals`, 주에 "Hospitals include diagnostic laboratories").
- 다른 언어에서는 `DATA`가 만드는 제목도 60자 안이다. `groupLow`, `askPay`처럼 이름을 이어 붙이는 제목이 60자를 넘으면 코드가 `groupLowSome`, `askMany`로 개수를 말한다. 두 틀도 함께 옮긴다(`'{k} of {all} {team} fell {n} short of target'`).
- 영어의 `words` 낱말과 항목 이름은 고유 명사가 아니면 소문자로 적는다. 이름표와 문장의 첫 글자는 코드가 대문자로 바꾼다. 날짜는 `<html lang="en">`이면 코드가 "Oct 16"으로 적으므로 `date`를 고치지 않아도 된다.
- `DATA` 밖의 부제, 주, 출처, 표지에 적힌 해와 달은 코드가 바꾸지 않는다. 견본의 연도와 월을 검색해 새 날짜로 바꾼다.
- `words`의 앞 여덟 낱말(`sold` 수주, `buyer` 고객, `team` 고객군, `by` 고객 규모별, `path` 경로, `open` 파이프라인, `pace` 평균 영업 주기, `lostName` 해지)을 바꾸면 제목, 부제, 오른쪽 위 꼬리표가 함께 바뀐다. 매출이면 `sold: '매출'`로, 대상이 지점이면 `buyer`와 `team`을 "지점"으로 적는다.
- `side`는 `'reach'`(목표를 채워야 좋음)가 기본이고, 예산 집행이나 비용처럼 목표를 넘으면 나쁜 값은 `'cap'`으로 둔다. 01, 04, 10의 선 모양, 붉은색, 판정 문장이 함께 바뀐다. `cycle.side`도 같다. 가동률처럼 높을수록 좋은 값이면 `'reach'`로 둔다.
- 03의 제목은 마지막 몇 주의 비중을 보고 "몰림", "고르게 이어짐", "그침" 가운데 하나를 고른다.
- 비율끼리의 차이에 붙는 단위는 `gapUnit`이다. 요청의 종류는 `words.kinds`에 적은 말만 쓰고, 첫째 말이 승인을 받는 요청이다.
- 일정이 `dates.from`과 `dates.to` 밖에 있으면 부두가 그 날짜까지 늘어난다.

## 6. 새 장을 그릴 때

1. 값이 하나의 기준과 비교되면 배, 셀 수 있으면 상자, 날짜면 부두로 그린다.
2. 배율은 `쓸 수 있는 높이 ÷ 최댓값`으로 계산하고 숫자를 그림 옆에 적는다.
3. 달성률이 200%를 넘으면 배는 200%에서 멈추고 숫자만 정확히 적는다. 이때 부제에 "200%까지 그림"이라고 적는다.
4. 음수는 배에 실을 수 없다. 빈 배로 두고 숫자를 붉게 적거나, 09처럼 내린 상자로 그린다.
5. 표만 원하면 `.led`(숫자 표)와 `.plea`(요청 표)를 쓴다.

## 7. 작업 절차

1. 듣는 사람과 받아야 할 결정이나 행동을 한 줄로 적는다.
2. 받은 숫자를 `DATA`에 옮긴다. 합계와 소계 행은 넣지 않고 검산에만 쓴다. 단위가 섞였으면 하나로 바꾸고 주에 적는다.
3. 주별 합계 = 고객군 합계 = 경로 합계 = 분기 수주인지, 반복 매출의 증가 합이 분기 수주와 같은 기준인지 본다. 예시의 검산: 64.3 + 41.5 + 22.8 = 128.6, 38.4 + 61.0 + 104.0 + 142.0 = 345.4, 1,180.0 + 81.2 + 47.4 − 26.4 − 9.8 = 1,272.4, 104.2 + 28.0 + 6.0 = 138.2.
4. 장마다 결론 한 문장을 쓰고, 이웃한 두 장의 그림이 같으면 순서를 바꾼다.
5. `DATA` 밖의 글(제목 일부, 부제, 주, 출처, `aria-label`)을 새 내용으로 바꾼다. 예시 회사 이름과 예시 날짜를 검색해 0건인지 본다.
6. 1600×900으로 띄워 §9의 점검표를 눈으로 확인한다.

## 8. 자주 하는 실수

- 배마다 물 높이를 다르게 두기. 바다는 하나다.
- 목표선과 상한선의 모양을 바꿔 쓰기. `side`를 틀리면 좋고 나쁨이 뒤집힌다.
- 붉은색을 강조색으로 쓰기. 붉은색은 기준과 기준을 벗어난 값에만 쓴다.
- 오른쪽 위에 지표를 여러 개 늘어놓기.
- 승인받을 비용을 `cost`에 넣지 않고 `costWord`에만 적기. 제목의 합계가 달라진다.

## 9. 출력 계약과 점검표

- 기본 출력은 단일 HTML 파일 하나다. 외부 요청은 Pretendard 글꼴 하나뿐이고, 스크립트는 즉시 실행 함수 안에 둔다. 다른 언어로 만들 때는 §0의 언어 규칙이 앞선다.
- 파일을 만들 수 있으면 파일로 낸다. 아니면 전체 HTML을 코드 블록 하나로 낸다. 끊기면 끊긴 자리부터 이어서 끝까지 낸다. "나머지는 같음"으로 줄이지 않는다.
- 응답은 전체 HTML, 한 줄 요약, 필요하면 가안으로 채운 값과 빈 값을 세 줄 안으로 적은 글이다. 뺀 장이 있으면 빈 값과 함께 적는다. 답변은 `~습니다`로 쓴다.

점검표:

1. 배의 깊이와 기준선이 같은 배율인가.
2. `gauges`의 `side`가 지표의 뜻과 맞는가.
3. 상자 1개의 값이 그림 옆에 적혀 있는가.
4. 마지막 제목이 기한, 요청, 금액을 말하는가.
5. 무대가 16:9이고 `vw`, `vh`를 새로 쓰지 않았는가.
6. `.slide.active`가 처음에 한 장뿐이고 `window.showSlide`가 있는가.
7. 글자가 본문 20px, 주와 출처 17px보다 작지 않은가.
8. 제목이 한 줄이고 한 가지 결론을 말하는가.
9. 장끼리 같은 숫자가 같은가. 합계와 차이가 맞는가.
10. `NaN`, `Infinity`, `+−`, 빈 그림이 없는가.
11. 예시 회사 이름, 예시 날짜, 예시 출처가 남지 않았는가.
12. 줄표(U+2014, U+2013), 느낌표, 이모지가 없는가.
13. 색을 지워도 좋고 나쁨이 부호, 글자, 모양으로 읽히는가.

## 10. PPTX 출력

- `python-pptx`로 13.333 × 7.5인치에 만든다. 1cqw는 약 9.6pt다. 제목 27pt, 부제 13.5pt, 본문 11~12pt, 주 10pt다. 장 전체를 그림 한 장으로 넣지 않는다.
- 배는 사각형 세 개(짐, 빈 선창, 선체 테두리)와 선 하나, 바다는 전체 폭 사각형이다. 짐 높이는 HTML과 같은 식으로 계산한다. 08의 배는 묶은 뒤 회전 값으로 기울인다.
- 표와 숫자는 편집할 수 있는 표와 텍스트 상자로 만든다. 글꼴은 라틴과 동아시아 모두 Pretendard로 지정한다.

## 11. 우선순위

규칙이 부딪히면 위에 적힌 것부터 지킨다.

1. 사용자가 이번에 요청한 내용과 숫자의 정확성. 둘이 어긋나면 숫자를 고치지 않고 어긋난 곳을 답변에 적는다
2. 사용자가 분명히 바꾸라고 한 디자인(색, 글꼴, 도형, 장 구성). 이 문서의 "불변"이나 "하지 않는다"보다 앞선다
3. 읽힘(글자 크기, 대비, 겹침 없음)
4. 이 템플릿의 읽는 법과 그림의 비례
5. 문장 규칙과 견본의 세부

회사 색을 받으면 §2.1에 "바꿀 수 있음"으로 적은 변수에만 넣는다. 바탕과의 대비가 4.5:1에 못 미치면 같은 색을 더 어둡게 해서 쓴다.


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
<title>분기 영업 리뷰 - 윤슬웍스</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css">
<style>
:root { --bg: #F3F6F5; --ink: #15262D; --soft: #435760; --hold: #FFFFFF; --sea: #D3E4E6; --load: #0B6470; --load2: #397D88; --load3: #8FBCC0; --load4: #C0D9DB; --mark: #B0301A; --tint: #F6DDD5; --thin: #A9BABD; --white: #FFFFFF; --face: 'Pretendard Variable', Pretendard, SL Malgun, -apple-system, BlinkMacSystemFont, system-ui, sans-serif; }
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
.slide { position: absolute; inset: 0; overflow: hidden; background: var(--bg); visibility: hidden; opacity: 0; }
.slide.active { visibility: visible; opacity: 1; }
.art { position: absolute; inset: 0; width: 100%; height: 100%; }
.art text { font-family: var(--face); font-variant-numeric: tabular-nums; }

body { overflow: hidden; background: var(--bg); color: var(--ink); font-family: var(--face); font-variant-numeric: tabular-nums; word-break: keep-all; }
.who { position: absolute; left: 5cqw; top: 4.1cqh; width: 44cqw; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 1.25cqw; font-weight: 600; color: var(--soft); }
.gaugeof { position: absolute; right: 5cqw; top: 3.3cqh; font-size: 1.25cqw; font-weight: 600; white-space: nowrap; }
.gaugeof b { font-size: 1.6cqw; font-weight: 800; margin: 0 0.35cqw; }
.gaugeof i { font-style: normal; font-weight: 800; color: var(--mark); }
.say { position: absolute; left: 5cqw; top: 9.1cqh; width: 90cqw; font-size: 2.85cqw; line-height: 1.16; font-weight: 800; letter-spacing: -0.03em; white-space: nowrap; }
.halo { paint-order: stroke; stroke: var(--bg); stroke-width: 7px; stroke-linejoin: round; }
.note2 { position: absolute; left: 5cqw; top: 16.8cqh; width: 90cqw; font-size: 1.4cqw; line-height: 1.3; font-weight: 700; letter-spacing: -0.01em; white-space: nowrap; }
.room { position: absolute; left: 0; top: 24cqh; width: 100cqw; height: 70cqh; pointer-events: none; }
.room > * { position: absolute; }
.src { position: absolute; left: 5cqw; bottom: 2.7cqh; width: 88cqw; font-size: 1.0625cqw; line-height: 1.36; font-weight: 500; color: var(--ink); }
.led { border-collapse: collapse; font-size: 1.3cqw; }
.led th { font-size: 1.25cqw; font-weight: 700; color: var(--soft); text-align: right; padding: 0 0 0.9cqh 1cqw; white-space: nowrap; }
.led td { text-align: right; padding: 1.35cqh 0 1.35cqh 1cqw; border-top: 1px solid var(--thin); font-weight: 600; white-space: nowrap; }
.led th:first-child, .led td:first-child { text-align: left; padding-left: 0; }
.led tr.end td { border-top: 3px solid var(--ink); font-weight: 800; }
.led i { display: inline-block; width: 1.1cqw; height: 1.1cqw; margin-right: 0.6cqw; vertical-align: -0.12cqw; outline: 1px solid var(--ink); outline-offset: -1px; }
.big { font-size: 1.25cqw; font-weight: 600; line-height: 1.45; }
.big b { display: block; font-size: 3.4cqw; line-height: 1.1; font-weight: 800; letter-spacing: -0.03em; margin: 0.6cqh 0 0.8cqh; }
.big b small { font-size: 1.4cqw; letter-spacing: 0; margin-left: 0.2cqw; }
.heard { font-size: 1.35cqw; line-height: 1.45; font-weight: 700; border-left: 4px solid var(--mark); padding-left: 1.1cqw; }
.heard span { display: block; margin-top: 0.7cqh; font-size: 1.25cqw; font-weight: 500; color: var(--soft); }
.plea { border-collapse: collapse; width: 90cqw; font-size: 1.25cqw; line-height: 1.35; table-layout: fixed; }
.plea th { text-align: left; font-size: 1.25cqw; font-weight: 700; color: var(--soft); padding: 0 1.2cqw 0.8cqh 0; }
.plea td { vertical-align: top; padding: var(--gap, 1.15cqh) 1.2cqw var(--gap, 1.15cqh) 0; border-top: 1px solid var(--thin); font-weight: 500; }
.plea tr:nth-child(2) td { border-top: 3px solid var(--ink); }
.plea td b { font-weight: 800; }
.plea td:first-child b { display: block; font-size: 1.35cqw; }
.plea .kind { display: inline-block; margin-top: 0.4cqh; padding: 0.1cqh 0.6cqw; font-weight: 700; border: 1.5px solid var(--ink); }
.plea .kind.yes { background: var(--ink); color: var(--white); }
.front h1 { position: absolute; left: 5cqw; top: 12cqh; width: 60cqw; font-size: 6.2cqw; line-height: 1.08; font-weight: 800; letter-spacing: -0.045em; }
.front .gist { position: absolute; left: 5cqw; top: 38cqh; font-size: 1.9cqw; font-weight: 700; line-height: 1.4; }
.front dl { position: absolute; right: 5cqw; top: 13.6cqh; display: grid; grid-template-columns: auto auto; gap: 1cqh 1.6cqw; font-size: 1.25cqw; }
.front dt { color: var(--soft); font-weight: 600; }
.front dd { font-weight: 700; }
@media print { html, body { width: 1600px; height: auto; overflow: visible; } .slide { position: relative; inset: auto; width: 1600px; height: 900px; container-type: size; visibility: visible; opacity: 1; break-after: page; } .slide:last-of-type { break-after: auto; } }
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
<section class="slide front active" id="s-front" data-hd-skip>
  <svg class="art" id="a-front" role="img" aria-label="고객군 셋의 수주를 실은 배가 목표선보다 얕게 잠겨 11.4억 원이 모자란 모습"></svg>
  <p class="who" data-k="firm">윤슬웍스 영업본부</p>
  <h1>2026년 4분기<br>영업 리뷰</h1>
  <p class="gist"><span data-k="sold">수주</span> <span data-k="orders">128.6</span><span data-k="money">억 원</span>, <span data-k="underWord">목표보다 11.4억 원 모자람</span></p>
  <dl><dt>보고</dt><dd>영업본부장</dd><dt>대상</dt><dd>대표이사, 경영위원 6명</dd><dt>보고일</dt><dd>2027년 1월 8일</dd><dt>실적 기준일</dt><dd>2026년 12월 31일</dd></dl>
</section>

<section class="slide" id="s-gauges">
  <svg class="art" id="a-gauges" role="img" aria-label="지표 여섯 척이 모두 기준을 벗어남. 붉은 면이 기준과의 차이로, 목표 셋은 물 위에 모자란 만큼, 상한 셋은 물속에 넘친 만큼 보임"></svg>
  <p class="who" data-k="firm">윤슬웍스 영업본부</p><p class="gaugeof"><span data-k="soldTag">4분기 수주</span> <b><span data-k="orders">128.6</span><span data-k="money">억 원</span></b> <i>목표의 <span data-k="reach">91.9%</span></i></p>
  <h2 class="say" data-hd="title" data-none="핵심 지표의 실적과 기준"><span data-k="gaugeHead">핵심 지표 6개가 모두 기준을 벗어남</span></h2>
  <p class="note2" data-hd="sub">지표별 실적과 기준(2026년 4분기 말, 금액은 억 원, 파이프라인은 2027년 1월 7일)</p>
  <div class="room" data-hd="body"></div>
  <p class="src">주: 배 바닥에서 붉은 선까지가 기준임. 연간 반복 매출 = 구독 계약의 1년 치 금액. 파이프라인 배수 = 진행 중인 거래 ÷ 남은 목표.<br>출처: 고객관리 시스템 수주 대장, 재무팀 반복 매출 원장</p>
</section>

<section class="slide" id="s-weeks">
  <svg class="art" id="a-weeks" role="img" aria-label="13주의 수주 상자 더미. 마지막 3주에 62.2억 원이 쌓임"></svg>
  <p class="who" data-k="firm">윤슬웍스 영업본부</p><p class="gaugeof"><span data-k="soldTag">4분기 수주</span> <b><span data-k="orders">128.6</span><span data-k="money">억 원</span></b> <i>목표의 <span data-k="reach">91.9%</span></i></p>
  <h2 class="say" data-hd="title" data-none="주별 수주"><span data-k="weekHead">분기 수주의 48.4%가 마지막 3주에 몰림</span></h2>
  <p class="note2" data-hd="sub">주별 <span data-k="sold">수주</span>(억 원, 2026년 10월 1일~12월 31일)</p>
  <div class="room" data-hd="body"><div class="big" style="left:77cqw;top:2cqh;width:18.5cqw">마지막 <span data-k="lateN">3</span>주<b><span data-k="late">62.2</span><small data-k="money">억 원</small></b><span data-if><span data-k="lateLine">주 평균 20.7억 원으로, 앞선 10주 평균의 3.1배 수준</span></span></div><div class="big" style="left:77cqw;top:28cqh;width:18.5cqw">첫 <span data-k="earlyN">10</span>주<b><span data-k="early">66.4</span><small data-k="money">억 원</small></b><span data-if><span data-k="earlyLine">매주 같은 양을 채울 때의 107.7억 원과 비교하면 61.7% 수준</span></span></div></div>
  <p class="src">주: 분기 첫날부터 7일씩 나누고 남는 하루는 13주에 넣음. 계약 서명일 기준.<br>출처: 고객관리 시스템 수주 대장(2026년 12월 31일 마감)</p>
</section>

<section class="slide" id="s-groups">
  <svg class="art" id="a-groups" role="img" aria-label="대기업은 목표선을 넘고 중견과 중소는 선까지 잠기지 못함"></svg>
  <p class="who" data-k="firm">윤슬웍스 영업본부</p><p class="gaugeof"><span data-k="soldTag">4분기 수주</span> <b><span data-k="orders">128.6</span><span data-k="money">억 원</span></b> <i>목표의 <span data-k="reach">91.9%</span></i></p>
  <h2 class="say" data-hd="title" data-none="고객군별 수주"><span data-k="groupHead">중견·중소 고객 수주가 목표보다 13.7억 원 모자람</span></h2>
  <p class="note2" data-hd="sub"><span data-k="groupSub">고객 규모별 목표와 실적(억 원, 칸 폭 = 목표, 잠긴 깊이 = 달성률, 짐의 넓이 = 수주)</span></p>
  <div class="room" data-hd="body"></div>
  <p class="src">주: 대기업은 연 매출 5,000억 원 이상, 중견은 500억 원 이상 5,000억 원 미만, 중소는 500억 원 미만인 고객.<br>출처: 고객관리 시스템 수주 대장, 영업기획팀 목표 배분표(2026년 9월)</p>
</section>

<section class="slide" id="s-pipe">
  <svg class="art" id="a-pipe" role="img" aria-label="네 단계의 거래 345.4억 원을 실은 배가 3배 선보다 90.2억 원 얕게 잠김"></svg>
  <p class="who" data-k="firm">윤슬웍스 영업본부</p><p class="gaugeof"><span data-k="openTag">1분기 파이프라인</span> <b><span data-k="cover">2.4</span>배</b> <i>기준 <span data-k="times">3.0</span>배</i></p>
  <h2 class="say" data-hd="title" data-none="다음 분기 파이프라인"><span data-k="coverHead">1분기 파이프라인은 남은 목표의 2.4배로 기준 3.0배에 못 미침</span></h2>
  <p class="note2" data-hd="sub">1분기에 계약할 수 있는 거래(억 원, 2027년 1월 7일<span data-if><span data-k="restLine">, 1배 = 1분기에 남은 목표 145.2억 원</span></span>)</p>
  <div class="room" data-hd="body"><table class="led" id="t-pipe" style="left:58cqw;top:0;width:37cqw"></table><p class="big" style="left:58cqw;top:36cqh;width:37cqw;font-size:1.5cqw;font-weight:700">계약까지 먼 <span data-k="lastStep">발굴</span> 단계를 빼면 <span data-k="noEarly">1.4</span>배로 내려감</p></div>
  <p class="src">주: 파이프라인 = 아직 계약하지 않은 진행 중인 거래. 기준 3.0배는 최근 4개 분기 평균 승률 33.5%를 거꾸로 셈한 값. 1분기 목표 150.0억 원 중 4.8억 원은 이미 계약함.<br>출처: 영업기획팀(2027년 1월 7일)</p>
</section>

<section class="slide" id="s-cycle">
  <svg class="art" id="a-cycle" role="img" aria-label="영업 주기가 79일에서 97일로 늘어 상한선이 물에 잠김. 제안 단계가 9일 늘어 가장 큼"></svg>
  <p class="who" data-k="firm">윤슬웍스 영업본부</p><p class="gaugeof"><span data-k="paceTag">평균 영업 주기</span> <b><span data-k="cycle">97</span>일</b> <i>상한 <span data-k="cycleCap">90</span>일</i></p>
  <h2 class="say" data-hd="title" data-none="평균 영업 주기"><span data-k="cycleHead">평균 영업 주기가 4개 분기 연속 길어져 97일로 상한 90일을 넘김</span></h2>
  <p class="note2" data-hd="sub">첫 만남부터 계약까지 걸린 날(일<span data-if>, 늘어난 날 중 <span data-k="slow">제안</span> 단계 = <span data-k="slowPct">50%</span></span>)</p>
  <div class="room" data-hd="body"></div>
  <p class="src">주: 그 분기에 계약한 거래의 평균. 상한 90일은 사내 관리 기준.<br>출처: 고객관리 시스템 거래 이력(2026년 12월 31일 마감)</p>
</section>

<section class="slide" id="s-routes">
  <svg class="art" id="a-routes" role="img" aria-label="파트너 배에 새로 실은 짐이 13.4억 원으로 가장 많음"></svg>
  <svg class="art" id="a-routes-sum" role="img" aria-label="경로별 늘어난 금액. 직접 영업 5.9, 파트너 13.4, 온라인 셀프서비스 0.3, 합계 19.6억 원"></svg>
  <p class="who" data-k="firm">윤슬웍스 영업본부</p><p class="gaugeof"><span data-k="routeTag">파트너 수주 비중</span> <b><span data-k="routeIs">27.4%</span></b> <i>전년 동기 <span data-k="routeWas">20.0%</span></i></p>
  <h2 class="say" data-hd="title" data-none="판매 경로별 수주"><span data-k="routeHead">늘어난 수주 19.6억 원의 68.4%가 파트너 경로에서 나옴</span></h2>
  <p class="note2" data-hd="sub">판매 경로별 <span data-k="sold">수주</span>(억 원, 2025년 4분기와 2026년 4분기, 점선 = 지난해 짐의 높이)</p>
  <div class="room" data-hd="body"><div class="big" style="left:78cqw;top:3cqh;width:17cqw"><span data-k="routeTurn">늘어난 19.6억 원 중</span><b><span data-k="routePct">68.4</span><small data-k="routeUnit">%</small></b>수수료는 계약 금액의 15%임.<br>금액은 수수료를 빼기 전임</div></div>
  <p class="src">주: 한 거래는 계약을 이끈 경로 한 곳에만 넣음.<br>출처: 고객관리 시스템 수주 대장, 파트너 정산 대장(2026년 12월 31일)</p>
</section>

<section class="slide" id="s-large">
  <svg class="art" id="a-large" role="img" aria-label="큰 거래 다섯 건이 한쪽에 쌓여 배가 5도 기욺"></svg>
  <p class="who" data-k="firm">윤슬웍스 영업본부</p><p class="gaugeof">큰 거래 비중 <b><span data-k="topShare">35.0</span>%</b> <i>상한 <span data-k="topCap">30</span>%</i></p>
  <h2 class="say" data-hd="title" data-none="금액이 큰 거래"><span data-k="topHead">큰 거래 5건이 수주의 35.0%로 상한 30%를 5.0%p 넘김</span></h2>
  <p class="note2" data-hd="sub">4분기 <span data-k="sold">수주</span> 86건의 구성(억 원, 상자 넓이 = 계약 금액)</p>
  <div class="room" data-hd="body"><p class="big" style="left:73.75cqw;top:44cqh;width:21.25cqw">1분기에 가능성이 높은 제안도 상위 3건이 54.3%(15.2억 원)를 차지함. 이 3건에 경영진이 함께 가는 안을 요청함</p></div>
  <p class="src">주: 고객 이름은 업종과 머리글자로 적음. 큰 거래 5건을 뺀 81건의 평균은 1.0억 원.<br>출처: 고객관리 시스템 수주 대장(2026년 12월 31일 마감)</p>
</section>

<section class="slide" id="s-arr">
  <svg class="art" id="a-arr" role="img" aria-label="실은 짐 128.6억 원, 내린 짐 36.2억 원. 내린 짐이 상한 29.5억 원을 넘음"></svg>
  <p class="who" data-k="firm">윤슬웍스 영업본부</p><p class="gaugeof">해지·축소율 <b><span data-k="lostRate">3.1</span>%</b> <i>상한 <span data-k="lossCap">2.5</span>%</i></p>
  <h2 class="say" data-hd="title" data-none="해지 금액의 고객군별 구성"><span data-k="goneHead">4분기 해지 26.4억 원의 58.3%가 중소 고객에서 나옴</span></h2>
  <p class="note2" data-hd="sub">연간 반복 매출의 증가와 감소(억 원<span data-if>, <span data-k="arrTurn">1,180.0에서 1,272.4로 +92.4, 목표 1,290.5</span></span>)</p>
  <div class="room" data-hd="body"><p class="heard" style="left:63.1cqw;top:41cqh;width:31.9cqw">"담당자가 바뀐 뒤로 석 달 동안 연락이 없었습니다."<span>4분기에 해지한 중소 고객의 면담 기록(가안)</span></p></div>
  <p class="src">주: 연간 반복 매출 = 구독 계약의 1년 치 금액. 4분기 계약이 모두 4분기에 시작한 것으로 계산함. 목표 = 분기 초 + 수주 목표 − 해지·축소 상한.<br>출처: 재무팀 반복 매출 원장(2026년 12월 31일)</p>
</section>

<section class="slide" id="s-next">
  <svg class="art" id="a-next" role="img" aria-label="확실한 거래 104.2, 제안을 더해 132.2, 수수료 인상을 더해 138.2억 원으로 목표선에 11.8억 원 모자람"></svg>
  <p class="who" data-k="firm">윤슬웍스 영업본부</p><p class="gaugeof"><span data-k="bestTag">1분기 최대 전망</span> <b><span data-k="best">138.2</span><span data-k="money">억 원</span></b> <i>목표 <span data-k="nextGoal">150.0</span><span data-k="money">억 원</span></i></p>
  <h2 class="say" data-hd="title" data-none="다음 분기 수주 전망"><span data-k="leftHead">모두 더 실어도 1분기 목표 150.0억 원에 11.8억 원 모자람</span></h2>
  <p class="note2" data-hd="sub">1분기 <span data-k="sold">수주</span> 전망(억 원, 2027년 1월 7일, 왼쪽부터 확실한 거래 순서로 더한 값)</p>
  <div class="room" data-hd="body"><div class="big" style="left:79cqw;top:3cqh;width:16.5cqw">나쁜 경우의 전망<b><span data-k="weighted">95.1</span><small data-k="money">억 원</small></b>단계마다 최근 4개 분기의 계약 비율을 곱함. 새 거래는 평균 97일이 걸려 3월 31일 안에 계약하기 어려움</div></div>
  <p class="src">주: 계약 비율은 계약 검토 80%, 협상 55%, 제안 25%. 발굴 단계는 전망에서 뺌. 수수료 인상 효과 6.0억 원은 가정임(다음 장).<br>출처: 영업기획팀 1분기 전망(2027년 1월 7일)</p>
</section>

<section class="slide" id="s-ask">
  <svg class="art" id="a-dates" role="img" aria-label="1월 20일 승인 기한부터 4월 13일 다음 리뷰까지의 일정을 부두 위 날짜 간격대로 놓음"></svg>
  <p class="who" data-k="firm">윤슬웍스 영업본부</p><p class="gaugeof">승인 요청 <b><span data-k="askN">2</span>건</b><span data-if> 1분기 비용 <b><span data-k="askCost">1.3</span><span data-k="money">억 원</span></b></span></p>
  <h2 class="say" data-hd="title"><span data-k="askHead">1월 20일까지 갱신 전담과 파트너 수수료, 비용 1.3억 원의 승인을 요청함</span></h2>
  <p class="note2" data-hd="sub"><span data-k="askSub">승인 2건, 참석 1건, 공유 1건(금액은 억 원)</span></p>
  <div class="room" data-hd="body"><table class="plea" id="t-asks" style="left:5cqw;top:0"></table></div>
  <p class="src">주: 갱신 전담의 이익 = 4분기 중소 해지 15.4억 원 × 30%. 수수료 비용 = 4분기 파트너 수주 35.2억 원 × 2%.<br>출처: 영업기획팀, 재무팀(2027년 1월 7일)</p>
</section>

</div>
<script>
(() => {
/* ---------- 장 넘기기 ---------- */
const pages = [...document.querySelectorAll('.slide')];
let here = 0;
const turn = to => {
  here = Math.min(pages.length - 1, Math.max(0, Number(to) || 0));
  pages.forEach((page, k) => page.classList.toggle('active', k === here));
};
window.showSlide = turn;
const keys = { ArrowRight: () => here + 1, ArrowDown: () => here + 1, ' ': () => here + 1, PageDown: () => here + 1, ArrowLeft: () => here - 1, ArrowUp: () => here - 1, PageUp: () => here - 1, Home: () => 0, End: () => pages.length - 1 };
document.addEventListener('keydown', ev => {
  const go = keys[ev.key];
  if (!go || ev.metaKey || ev.ctrlKey || ev.altKey || ev.target.closest?.('input, textarea, select, [contenteditable]')) return;
  ev.preventDefault(); turn(go());
});
const stage = document.querySelector('.sl-frame');
stage.addEventListener('click', ev => {
  if (ev.target.closest('a, button, input, select, textarea, [role="button"]')) return;
  const area = stage.getBoundingClientRect();
  turn(here + (ev.clientX > area.left + area.width / 2 ? 1 : -1));
});

/* =====================================================================
   DATA: 숫자, 이름, 그림 안의 말은 여기서만 고친다. 배가 잠긴 깊이와 상자 수는 모두 여기서 계산한다.
   읽는 법: 실은 짐이 실적이고, 짐이 많을수록 배가 깊이 잠긴다. 붉은 선이 기준이다.
   side: 'reach' = 채워야 할 선(목표), 'cap' = 넘지 말아야 할 선(상한)
   항목을 통째로 지우면 그 장의 그림만 빠진다. 모르는 값은 null로 둔다("자료 없음"으로 적힌다).
   ===================================================================== */
const DATA = {
  firm: '윤슬웍스 영업본부', now: '4분기', next: '1분기', money: '억 원',
  gapUnit: { '%': '%p' },                                    // 비율끼리의 차이에 붙이는 단위
  side: 'reach',                                            // 'reach' = 목표를 채워야 좋은 값, 'cap' = 목표를 넘으면 나쁜 값(예산 집행, 비용)
  goal: 140.0,                                              // 이번 분기 수주 목표
  weeks: [4.1, 5.3, 6.0, 7.2, 5.8, 6.4, 7.5, 6.9, 8.2, 9.0, 18.6, 20.4, 23.2],   // 주별 수주. 합계가 분기 수주다
  weekUnit: '주', lastWeeks: 3,
  // 핵심 지표(2~9개). from을 쓰면 아래 자료에서 계산하고, 아니면 v와 line을 직접 적는다. d = 소수 자리
  gauges: [
    { name: '분기 수주', from: 'orders', unit: '억 원', side: 'reach', lineName: '목표' },
    { name: '파이프라인 배수', from: 'cover', unit: '배', d: 1, side: 'reach', lineName: '기준' },
    { name: '연간 반복 매출', from: 'arr', unit: '억 원', side: 'reach', lineName: '목표' },
    { name: '평균 영업 주기', from: 'cycle', unit: '일', d: 0, side: 'cap', lineName: '상한' },
    { name: '큰 거래 5건 비중', from: 'top', unit: '%', d: 1, side: 'cap', lineName: '상한' },
    { name: '해지·축소율', from: 'loss', unit: '%', d: 1, side: 'cap', lineName: '상한' }
  ],
  // 고객군별 목표와 실적(1~5개). 실적 합계 = 분기 수주
  groups: [ { name: '대기업', goal: 62.0, got: 64.3 }, { name: '중견', goal: 48.0, got: 41.5 }, { name: '중소', goal: 30.0, got: 22.8 } ],
  // 다음 분기에 계약할 수 있는 거래(2~5단계). 아래 칸부터 싣는다. rate = 분기 안에 계약되는 비율(%), firm = 거의 확정으로 보는 단계, counted = 나쁜 경우 전망에 넣는 단계
  pipe: { goal: 150.0, booked: 4.8, times: 3.0, steps: [
    { name: '계약 검토', deals: 9, sum: 38.4, rate: 80, firm: true }, { name: '협상', deals: 15, sum: 61.0, rate: 55, firm: true },
    { name: '제안', deals: 26, sum: 104.0, rate: 25, counted: true }, { name: '발굴', deals: 31, sum: 142.0, rate: 10 } ] },
  // 평균 영업 주기(2~9개 분기)와 단계별 소요일. was = 전년 동기, is = 이번 분기
  // side를 'reach'로 두면 cap이 채워야 할 선이 된다(가동률처럼 높을수록 좋은 값)
  cycle: { cap: 90, side: 'cap', unit: '일', days: [81, 79, 83, 88, 92, 97], names: ['25년 3분기', '4분기', '26년 1분기', '2분기', '3분기', '4분기'], pair: ['2025년 4분기', '2026년 4분기'],
    steps: [ { name: '발굴', was: 20, is: 21 }, { name: '제안', was: 25, is: 34 }, { name: '협상', was: 21, is: 27 }, { name: '계약 검토', was: 13, is: 15 } ] },
  // 판매 경로(1~5개). was = 전년 동기, is = 이번 분기. key = 제목에 쓰는 경로
  routes: [ { name: '직접 영업', was: 74.1, is: 80.0 }, { name: '파트너', was: 21.8, is: 35.2, key: true }, { name: '온라인 셀프서비스', was: 13.1, is: 13.4 } ],
  // 금액이 큰 거래(2~8건)와 전체 건수, 상한(%)
  large: { cap: 30, deals: 86, list: [ ['유통 A사', 12.8], ['제약 B사', 9.6], ['식품 C사', 8.4], ['물류 D사', 7.9], ['화학 E사', 6.3] ] },
  // 연간 반복 매출의 증가와 감소. cap = 분기 초 금액에 대한 해지·축소 상한(%). left = 해지를 고객군으로 나눈 값(1~5개)
  arr: { start: 1180.0, plus: [ ['신규', 81.2], ['확장', 47.4] ], less: [ ['해지', 26.4], ['축소', 9.8] ], cap: 2.5,
    left: [ { name: '중소', sum: 15.4, base: 230.0 }, { name: '중견', sum: 6.8, base: 340.0 }, { name: '대기업', sum: 4.2, base: 610.0 } ] },
  // 다음 분기 전망에 더 실을 수 있는 짐(1~3개)
  extra: [ { name: '가능성 높은 제안', sum: 28.0 }, { name: '수수료 인상', sum: 6.0 } ],
  // 요청(1~5개). kind = words.kinds에 적은 말 가운데 하나이고, 첫째 말이 승인을 받는 요청이다. cost = 이번에 승인받을 금액(없으면 생략)
  asks: [
    { name: '갱신 전담', kind: '승인', cost: 0.6, act: '중소 고객 갱신 담당 3명을 2월\u00a01일에 배치', costWord: '분기당 0.6억 원', gain: '해지 30% 감소로 분기마다 반복 매출 4.6억 원을 지킴', back: '2분기부터 분기 매출 1.2억\u00a0원으로 비용을 넘음', bad: '분기당 0.6억 원 손실, 7월에 중단' },
    { name: '파트너 수수료', kind: '승인', cost: 0.7, act: '1분기만 17%로 2%p 인상', costWord: '0.7억 원(추정)', gain: '제안 거래 20.0억 원의 30%, 6.0억 원이 협상으로 넘어감', back: '계약되면 첫해 6.0억 원 회수', bad: '0.7억 원을 쓰고 3월 말 종료' },
    { name: '경영진 미팅', kind: '참석', act: '가능성 높은 제안 상위 3건에 대표이사 동행, 2월 10일까지', costWord: '일정 3회', gain: '15.2억 원의 60%, 9.1억 원이 협상으로 넘어감', back: '최대 전망에 이미 들어 있음', bad: '넘어가지 않으면 전망에서 뺌' },
    { name: '목표 재판단', kind: '공유', act: '1분기 목표를 유지할지 2월\u00a015일에 다시 정함', costWord: '없음', gain: '모자란 11.8억 원 대책 보고', back: '해당 없음', bad: '2분기로 넘기는 안을 올림' }
  ],
  // 일정(1~8개)과 부두의 시작, 끝 날짜. key = 강조할 날짜
  dates: { from: '2027-01-08', to: '2027-04-16', list: [ { day: '2027-01-20', name: '승인 기한', key: true }, { day: '2027-02-01', name: '전담 3명 배치' }, { day: '2027-02-15', name: '목표 재판단' }, { day: '2027-03-31', name: '1분기 마감' }, { day: '2027-04-13', name: '다음 리뷰' } ] },
  // 그림 안의 말
  /* 화면에 나오는 말은 모두 여기에 있다. 앞의 여덟 낱말(sold~lostName)만 바꿔도 제목, 부제, 꼬리표가 함께 바뀐다. {n} 자리에는 값이 들어가고, {n:으로/로}는 앞말의 받침에 맞는 조사를 고른다. 다른 언어로 만들 때는 조사 없이 적는다 */
  words: { pre: '$£€¥', sep: ', ', mid: '·', sold: '수주', buyer: '고객', team: '고객군', by: '고객 규모별', path: '경로', open: '파이프라인', pace: '평균 영업 주기', lostName: '해지',
    none: '자료 없음', same: '변화 없음', date: '{m}월 {d}일', until: '{day}까지 ', kinds: ['승인', '참석', '공유'], kindCount: '{kind} {k}건',
    marks: '핵심 지표', marksSome: '기준이 있는 지표', headPlain: '{marks} {k}개의 실적', headGood: '{set} {k}개가 모두 기준을 지킴', headBad: '{set} {k}개가 모두 기준을 벗어남', headSome: '{set} {k}개 중 {bad}개가 기준을 벗어남',
    partial: '자료가 없는 칸을 뺀 합계', noGoal: '목표 자료 없음', than: '목표보다 {n} {side}', goalSame: '목표와 같음',
    weekHigh: '분기 {sold}의 {pct:이/가} 마지막 {k}주에 몰림', weekFlat: '주별 {sold:이/가} 고르게 이어짐', weekLow: '마지막 {k}주의 {sold:이/가} 분기의 {pct}에 그침', lateLine: '주 평균 {n:으로/로}, 앞선 {k}주 평균의 {x}배 수준', earlyLine: '매주 같은 양을 채울 때의 {n:과/와} 비교하면 {pct} 수준',
    groupLow: '{names} {buyer} {sold:이/가} 목표보다 {n} 모자람', groupLowMany: '{team} {k}개의 {sold:이/가} 목표보다 {n} 모자람', groupLowSome: '{team} {all}개 중 {k}개의 {sold:이/가} 목표보다 {n} 모자람', groupOverSome: '{team} {all}개 중 {k}개의 {sold:이/가} 목표보다 {n} 넘침', groupOver: '{names} {buyer} {sold:이/가} 목표보다 {n} 넘침', groupOverMany: '{team} {k}개의 {sold:이/가} 목표보다 {n} 넘침', groupMet: '모든 {team:이/가} {sold} 목표를 {did}', groupMetSome: '목표가 있는 {team} {k}개가 모두 {sold} 목표를 {did}', did: '채움', didCap: '넘지 않음', groupMost: '{name} {buyer} {sold:이/가} {n:으로/로} 가장 많음',
    groupSub: '{by} 목표와 실적({money}, 칸 폭 = 목표, 잠긴 깊이 = 달성률, 짐의 넓이 = {sold})', groupSubPlain: '{by} 실적({money}, 칸 폭 = {sold})',
    pipeNow: '진행 중인 거래 {n}', pipeNeed: '기준 {m}배를 채우는 금액 {n}', coverPlain: '{next} {open:은/는} 남은 목표의 {n}배임', coverLow: '{next} {open:은/는} 남은 목표의 {n}배로 기준 {m}배에 못 미침', coverMet: '{next} {open:은/는} 남은 목표의 {n}배로 기준 {m}배를 채움', coverDone: '이미 계약한 금액이 {next} 목표를 채움', coverSum: '{next} {open:은/는} {n}임', restLine: ', 1배 = {next}에 남은 목표 {n}',
    leftLow: '{next} 목표 {goal}에 {n} 모자람', leftLowMore: '모두 더 실어도 {next} 목표 {goal}에 {n} 모자람', leftMet: '{next} 목표 {goal:을/를} 채울 전망', leftOver: '{next} 목표 {goal:을/를} {n} 넘길 전망', leftKept: '{next} 목표 {goal} 안에 들 전망', leftBest: '{next} 최대 전망은 {n}임', leftPart: '{next} 전망은 아는 값만 더해 {n}임', bestTag: '{next} 최대 전망',
    longer: '{k}개 분기 연속 길어져 ', shorter: '{k}개 분기 연속 짧아져 ', cycleOver: '{pace:이/가} {run}{n:으로/로} 상한 {line:을/를} 넘김', cycleIn: '{pace:이/가} {run}{n:으로/로} 상한 {line} 안에 듦', cycleLow: '{pace:이/가} {run}{n:으로/로} 목표 {line}에 못 미침', cycleMet: '{pace:이/가} {run}{n:으로/로} 목표 {line:을/를} 채움', cyclePlain: '{pace:이/가} {n}임', cycleRun: '{pace:이/가} {run}{n:이/가} 됨',
    shareMove: '{share} {a}에서 {b:으로/로}', turnAll: '늘어난 {n} 중', turnSome: '견줄 수 있는 {n} 중', turnPlain: '전년 동기 대비', routeUp: '늘어난 {sold} {n}의 {pct:이/가} {name} {path}에서 나옴', routeDown: '{name} {sold:이/가} 전년 동기보다 {n} 줄어듦', routeEven: '{name} {sold:이/가} 전년 동기와 같음', routeShare: '{name} {path:이/가} {sold}의 {pct:을/를} 차지함', routeTag: '{name} {sold} 비중',
    topPlain: '큰 거래 {k}건이 {sold}의 {pct:을/를} 차지함', topOver: '큰 거래 {k}건이 {sold}의 {pct:으로/로} 상한 {line:을/를} {n} 넘김', topIn: '큰 거래 {k}건이 {sold}의 {pct:으로/로} 상한 {line} 안에 듦',
    arrMove: '{a}에서 {b:으로/로} {n}', arrLow: '{a}에서 {b:으로/로} {n}, 목표 {goal}', arrMet: '{a}에서 {b:으로/로} {n}, 목표 {goal}', gone: '{now} {lostName} {n}의 {pct:이/가} {name} {buyer}에서 나옴', goneNone: '{now}에 {lostName}한 금액이 없음',
    askPair: '{a:과/와} {b}', askMany: '요청 {k}건', askPay: '{when}{what}, 비용 {n}의 승인을 요청함', askFree: '{when}{what} 승인을 요청함', askShare: '{when}결정할 사항을 공유함', askSub: '{list}(금액은 {money})',
    short: '모자람', over: '넘김', room: '여유', less: '적음', even: '기준과 같음', gapKey: '붉은 면 = 기준과의 차이', readLoad: ['실은 짐', '= 실적'], readReach: '한 줄 = 목표', readCap: '두 줄 = 상한', askLine: '{when}승인 요청 {k}건, {n}', askLineFree: '{when}승인 요청 {k}건', reach: '채워야 할 선', reachHint: '선이 물 위에 보이면 모자람', cap: '넘지 말아야 할 선', capHint: '선이 물에 잠기면 넘침', deepBad: ['깊을수록', '나쁨'], deepGood: ['깊을수록', '좋음'],
    goal: '목표', limit: '상한', rate: '달성률', gap: '목표와의 차이', sum: '합계', moved: '전년 대비 증감', box: '상자 1개', evenLoad: '매주 같은 양이라면', times: '배', byQuarter: '분기별 평균', byStep: '단계별로 나눈 날', before: '전년', share: '비중', fresh: '새로 실은', others: '나머지', bigDeals: '금액이 큰 거래', deals: '건',
    tilt: '기울기', degree: '도', tiltRule: '상한 초과 1%p = 1도', tiltMax: '14도까지만 기울임', level: '기울지 않음', loaded: '실은 짐', unloaded: '내린 짐', leftBy: '해지 금액을 고객군으로 나누면', ofBase: '분기 초 금액 대비 해지', firm: '계약했거나 곧 계약할 거래', asks: ['요청', '하려는 일', '비용', '기대하는 이익(가정)', '회수', '나쁜 경우'], pipeHead: ['단계', '건수', '금액', '분기 안에 계약되는 비율'] }
};
/* 다른 언어. 한국어 덱에서는 아무것도 바꾸지 않는다. frontUnit은 단위 앞에 적은 화폐 기호(words.pre)를 숫자 앞으로 옮긴다(1,200과 '$M'은 $1,200M). wordsOf는 띄어 쓰지 않는 일본어와 중국어를 낱말로 나누고, rateOf는 글자 수로 세는 폭을 언어에 맞춘다 */
const KOREAN = /^ko/i.test(document.documentElement.lang || 'ko'), SEP = DATA.words.sep ?? ', ', MID = DATA.words.mid ?? '·';
const hanOnly = s => /[\u3040-\u30ff\u3400-\u9fff]/.test(s) && !/[가-힣]/.test(s), glueOf = s => hanOnly(s) ? '' : ' ', rateOf = s => KOREAN ? 1 : hanOnly(s) ? 1.15 : /[a-z]/i.test(s) && !/[가-힣]/.test(s) ? .64 : 1, runOf = s => String(s ?? '').length * rateOf(String(s ?? ''));
const wordsOf = s => { s = String(s ?? ''); if (!hanOnly(s) || !window.Intl?.Segmenter) return s.split(' '); return [...new Intl.Segmenter(document.documentElement.lang || 'ja', { granularity: 'word' }).segment(s)].reduce((a, { segment: q, isWordLike }) => { const p = a.at(-1), opens = /[「『（(【\[$£€¥+\-−]$/; if (p !== undefined && ((!isWordLike && !opens.test(q)) || /^[\u3041-\u309fー]+$/.test(q) || /\d$/.test(p) || opens.test(p))) a[a.length - 1] = p + q; else a.push(q); return a; }, []); };
const frontUnit = s => { const c = DATA.words.pre ?? '$£€¥'; return s == null ? '' : c ? String(s).replace(new RegExp(`(\\d[\\d,.]*)((?:<tspan[^>]*>)?)([A-Z]{0,2}[${c}])(?! ?\\d)`, 'g'), '$3$1$2') : String(s); };
/* 다른 언어에서 제목이 정한 줄 수보다 길어지면 글자를 줄인다. data-room은 표지 제목이 쓸 수 있는 폭(cqw)이다 */
const fitTitles = () => KOREAN || document.querySelectorAll('h1').forEach(n => { n.style.fontSize = ''; const stage = n.closest('.slide').getBoundingClientRect(), full = parseFloat(getComputedStyle(n).fontSize) / stage.width * 100, r = document.createRange(), room = +n.dataset.room || 90; r.selectNodeContents(n); for (let k = 1; k > .6; k -= .04) { if (k < 1) n.style.fontSize = `${(full * k).toFixed(2)}cqw`; const b = r.getBoundingClientRect(), c = getComputedStyle(n), z = parseFloat(c.fontSize), h = parseFloat(c.lineHeight) || z * 1.2; if (Math.round((b.height - z * 1.2) / h) <= n.querySelectorAll('br').length && b.right <= n.getBoundingClientRect().left + stage.width * room / 100 + 1) break; } });
fitTitles(); if (!KOREAN) { document.fonts?.ready.then(() => { fitTitles(); [90, 400, 1200].forEach(t => setTimeout(fitTitles, t)); }); window.addEventListener('beforeprint', () => setTimeout(fitTitles, 5)); }
/* 숫자와 단위가 다른 칸에 있을 때도 화폐 기호를 숫자 앞으로 옮긴다 */
const frontSpans = () => document.querySelectorAll('[data-k="money"], [data-k="capUnit"], [data-k="gainUnit"]').forEach(n => { const p = n.previousElementSibling, m = p && p.dataset.k && p.nextSibling === n && frontUnit('0' + n.textContent).match(/^(.+?)0(.*)$/); if (m && /\d/.test(p.textContent)) { p.textContent = p.textContent.replace(/\d/, d => m[1] + d); n.textContent = m[2]; } });

/* ---------- 그리기 도우미: 그림 좌표 1은 1600×900 무대의 1px이다 ---------- */
const add = (box, tag, at = {}, words) => {
  const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
  Object.entries(at).forEach(([key, v]) => node.setAttribute(key, v));
  if (words !== undefined) node.textContent = frontUnit(words);
  return box.appendChild(node);
};
/* 다른 언어: 이름과 말은 DATA에 소문자로 적고, 이름표와 문장의 첫 글자만 코드가 대문자로 바꾼다 */
const upper = s => KOREAN ? s : String(s ?? '').replace(/^\p{Ll}/u, c => c.toUpperCase());
const put = (g, x, y, words, size = 18, weight = 600, ink = 'ink', side = 'start', wide = 0) => {
  const node = add(g, 'text', { x, y, 'font-size': size, 'font-weight': weight, fill: `var(--${ink})`, 'text-anchor': side }, upper(words));
  if (wide) while (size > (KOREAN ? 16 : 16) && node.getComputedTextLength() > wide + (size > 16 ? 0 : 12)) node.setAttribute('font-size', --size);   // 칸보다 길면 13까지(다른 언어는 16까지) 줄인다
  return node;
};
const block = (g, x, y, w, h, ink, more = {}) => add(g, 'rect', { x, y, width: Math.max(0, w), height: Math.max(0, h), fill: ink ? `var(--${ink})` : 'none', ...more });
const rule = (g, x1, y1, x2, y2, ink = 'ink', w = 2, more = {}) => add(g, 'line', { x1, y1, x2, y2, stroke: `var(--${ink})`, 'stroke-width': w, ...more });
/* 긴 말을 폭에 맞게 여러 줄로 적는다. 돌려주는 값은 다음 줄의 y다 */
const flow = (g, x, y, words, wide, size = 18, weight = 500, ink = 'ink', side = 'start', gap = 1.4) => {
  let line = '', node = put(g, x, y, '', size, weight, ink, side); const glue = glueOf(String(words));
  wordsOf(frontUnit(words)).forEach(w => {
    const next = line ? line + glue + w : w; node.textContent = next;
    if (line && node.getComputedTextLength() > wide) { node.textContent = line; y += size * gap; node = put(g, x, y, '', size, weight, ink, side); node.textContent = line = w; } else line = next;
  });
  return y + size * gap;
};
/* ---------- 숫자. 값이 비었으면(null) "자료 없음", 늘고 줆이 0이면 "변화 없음" ---------- */
/* 코드가 만드는 말은 모두 DATA.words에서 가져온다. {a}에는 값이 들어가고, {a:을/를}처럼 적으면 앞말의 받침에 맞는 조사 하나를 붙인다. 다른 언어로 만들 때는 조사 없이 적는다 */
const ends = (s, a, b) => { const c = s.replace(/[^\p{L}\p{N}%]+$/u, '').slice(-1), t = c >= '\uAC00' && c <= '\uD7A3' ? (c.charCodeAt(0) - 0xAC00) % 28 : /\d/.test(c) ? [21, 8, 0, 16, 0, 0, 1, 8, 8, 0][+c] : /[lr]/i.test(c) ? 8 : /[mn]/i.test(c) ? 4 : 0; return !t || (t === 8 && a.length > b.length) ? b : a; };
const speak = (k, v = {}) => String(DATA.words[k] ?? k).replace(/\{(\w+)(?::([^/}]*)\/([^}]*))?\}/g, (_, n, a, b) => { const s = String(v[n] ?? DATA.words[n] ?? ''); return s + (a === undefined ? '' : ends(s, a, b)); });
const NONE = speak('none'), SAME = speak('same'), MINUS = '\u2212';
const has = v => v !== null && v !== undefined && Number.isFinite(Number(v));
const total = (list, pick = v => v) => { const got = (list || []).map(v => pick(v)).filter(has); return got.length ? got.reduce((s, v) => s + Number(v), 0) : null; };   // 빈 값은 빼고 더한다. 아는 값이 하나도 없으면 null
const whole = (list, pick = v => v) => !!list && list.length > 0 && list.every(v => has(pick(v)));
let DP = 1;                                                       // 금액의 소수 자리. DATA가 모두 정수면 0이 된다
const near = (v, d = 6) => Math.round((Number(v) + 1e-9 * Math.sign(v)) * 10 ** d) / 10 ** d;
/* 입력한 소수는 적은 자리까지 그대로 보인다. 나눗셈처럼 끝없이 이어지는 값만 자릿수 d에서 반올림한다 */
const own = (v, d = DP) => { for (let k = d; k <= 6; k++) if (Math.abs(v * 10 ** k - Math.round(v * 10 ** k)) < 1e-4) return k; return d; }, seen = (v, d = DP) => near(v, own(v, d));
const num = (v, d = DP) => !has(v) ? NONE : Math.abs(seen(v, d)).toLocaleString('ko-KR', { minimumFractionDigits: d, maximumFractionDigits: 6 });
const amt = (v, unit = '', d = DP) => has(v) ? frontUnit((seen(v, d) < 0 ? MINUS : '') + num(v, d) + unit) : NONE;
const diff = (v, unit = '', d = DP) => !has(v) ? NONE : seen(v, d) === 0 ? SAME : frontUnit((seen(v, d) > 0 ? '+' : MINUS) + num(v, d) + unit);
const pct = (a, b, d = 1) => has(a) && has(b) && b ? near(a / b * 100, d) : null;
const decimals = o => JSON.stringify(o).match(/:?-?\d+\.\d+/) ? 1 : 0;
const roomy = (most, room) => [0.1, 0.2, 0.5, 1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000, 1e4, 1e5, 1e6].find(u => most / u <= room) || most / room;
/* 그 장이나 그 장의 DATA가 없으면 건너뛰고, 한 장에서 오류가 나도 나머지 장은 그린다 */
const jobs = [], draw = (...job) => { jobs.push(job); show(...job); };
const show = (id, need, paint) => {
  const g = document.getElementById(id);
  if (!g || need.some(v => v === undefined || v === null)) return;
  if (g.namespaceURI.endsWith('svg') && !g.getAttribute('viewBox')) g.setAttribute('viewBox', '0 0 1600 900');
  g.replaceChildren(); try { paint(g); } catch (err) { console.warn('그리지 못한 그림:', id, err.message); }
};
/* <span data-k="이름">에 계산한 값을 채운다 */
/* 값이 비면 그 값이 든 문장을 통째로 숨기고, data-none이 있으면 그 말로 바꾼다. 견본 숫자가 남지 않는다 */
const fillIn = book => document.querySelectorAll('[data-k]').forEach(node => {
  const v = book[node.dataset.k]; if (v !== undefined && v !== null && v !== NONE) { const line = document.createRange(), host = node.closest('h1,h2,p,td,dd,.big') || node.parentNode; line.setStart(host, 0); line.setEndBefore(node); node.textContent = frontUnit(/(^|[.?!]\s)$/.test(line.toString().replace(/^\s+/, '')) ? upper(v) : v); return; }
  const box = node.closest('[data-if], i, .big, .gaugeof, .gist, [data-hd]'); if (!box) node.textContent = NONE; else if (box.dataset.none) box.textContent = box.dataset.none; else box.style.display = 'none';
});
const LANG = document.documentElement.lang || 'ko', EN = /^en/i.test(LANG);
const dayOf = s => EN ? new Date(s + 'T00:00:00Z').toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' }) : speak('date', { m: +s.slice(5, 7), d: +s.slice(8) });
/* 제목이 한 줄을 넘칠 만큼 길면 글자를 줄인다(2.1cqw까지) */
const fitHeads = base => { const c = document.createElement('canvas').getContext('2d'), run = () => document.querySelectorAll('.slide:not(.quiet) [data-hd="title"]').forEach(node => { c.font = `800 100px ${getComputedStyle(node).fontFamily}`; const t = node.textContent, em = c.measureText(t).width / 100 - t.length * 0.03; node.style.fontSize = em * base > 90 ? `${Math.max(2.1, 90 / em)}cqw` : ''; }); run(); document.fonts?.ready.then(run); };

/* ---------- 계산 ---------- */
if (EN) ['sold', 'buyer', 'team', 'by', 'path', 'open', 'pace', 'lostName'].forEach(k => { DATA.words[k] = String(DATA.words[k] ?? '').replace(/^[A-Z](?=[a-z])/, c => c.toLowerCase()); });      // 문장 가운데의 낱말은 소문자다
/* 다른 언어에서 이름을 이어 붙인 제목이 60자를 넘으면 개수로 말하는 틀을 쓴다 */
const brief = (long, make) => { const s = !KOREAN && long.length > 60 ? make() : null; return s || long; };
const D = DATA, W = D.words, K = { firm: D.firm, money: D.money, soldTag: `${D.now} ${W.sold}`, openTag: `${D.next} ${W.open}`, paceTag: W.pace, bestTag: speak('bestTag', { next: D.next }) }, CAP = D.side === 'cap', cash = v => num(v) + D.money, gapUnit = u => D.gapUnit?.[u] ?? u; DP = D.digits ?? decimals([D.goal, D.weeks, D.groups, D.pipe, D.routes, D.large, D.arr]);
/* 빈 값(null)은 0으로 세지 않는다. 합계와 비율은 아는 값끼리만 내고, 목표나 상한이 비면 판정하는 말을 만들지 않는다 */
const orders = whole(D.weeks) ? total(D.weeks) : whole(D.groups, g => g.got) ? total(D.groups, g => g.got) : D.orders ?? total(D.weeks) ?? total(D.groups, g => g.got);
const partial = has(orders) && !whole(D.weeks) && !whole(D.groups, g => g.got) && !has(D.orders);          // 빈 칸을 뺀 합계라 목표와 견주지 않는다
const P = D.pipe, A = D.arr, C = D.cycle, L = D.large, both = (a, b, make) => has(a) && has(b) ? make(a, b) : null;
const pipeSum = P && total(P.steps, s => s.sum), rest = P && both(P.goal, P.booked, (a, b) => a - b), cover = P && whole(P.steps, s => s.sum) && rest > 0 ? pipeSum / rest : null;
const lost = A && total(A.less, p => p[1]), lostCap = A && both(A.start, A.cap, (a, b) => near(a * b / 100, DP)), arrEnd = A && has(A.start) && whole([...A.plus, ...A.less], p => p[1]) ? A.start + total(A.plus, p => p[1]) - lost : null, topSum = L && total(L.list, p => p[1]);
const known = {
  orders: [orders, partial ? null : D.goal], cover: P && [cover, P.times], arr: A && [arrEnd, has(D.goal) && has(lostCap) ? A.start + D.goal - lostCap : null],
  cycle: C && [C.days.at(-1), C.cap], top: L && [whole(L.list, p => p[1]) ? pct(topSum, orders) : null, L.cap], loss: A && [whole(A.less, p => p[1]) ? pct(lost, A.start) : null, A.cap]
};
const gauges = (D.gauges || []).filter(g => !g.from || known[g.from]).map(g => { const [v, line] = g.from ? known[g.from] : [g.v, g.line]; return { ...g, d: g.d ?? DP, v, line }; });
const gapOf = g => has(g.v) && has(g.line) ? near(seen(g.v, g.d) - seen(g.line, g.d)) : null;       // 화면에 보이는 자릿수로 뺀다
const off = g => gapOf(g) !== null && (g.side === 'cap' ? gapOf(g) > 0 : gapOf(g) < 0);
const gapWord = g => { const gap = gapOf(g); return gap === null ? '' : gap === 0 ? W.even : `${num(gap, g.d)}${gapUnit(g.unit)} ${gap > 0 ? W.over : g.side === 'cap' ? W.room : W.short}`; };
const cut = v => has(v) ? near(v, DP) : v, short = v => near(v) > 0 ? CAP ? W.room : W.short : W.over, poor = v => CAP ? near(v) < 0 : near(v) > 0, judged = gauges.filter(g => gapOf(g) !== null), bad = judged.filter(off).length;
if (gauges.length) K.gaugeHead = !judged.length ? speak('headPlain', { k: gauges.length }) : speak(!bad ? 'headGood' : bad === judged.length ? 'headBad' : 'headSome', { set: judged.length < gauges.length ? W.marksSome : W.marks, k: judged.length, bad });
if (has(orders)) Object.assign(K, { orders: num(orders), goal: amt(D.goal), reach: partial ? null : amt(pct(orders, D.goal), '%', 1), underWord: partial ? W.partial : !has(D.goal) ? W.noGoal : near(D.goal - orders) ? speak('than', { n: cash(D.goal - orders), side: CAP && orders < D.goal ? W.less : short(D.goal - orders) }) : W.goalSame });
if (D.weeks && has(D.lastWeeks)) {
  const n = Math.max(0, D.weeks.length - D.lastWeeks), a = D.weeks.slice(0, n), b = D.weeks.slice(n), late = total(b), early = total(a), pace = has(D.goal) && whole(a) ? D.goal * n / D.weeks.length : null, one = l => has(total(l)) ? total(l) / l.filter(has).length : null;
  Object.assign(K, { late: whole(b) ? num(late) : null, latePct: whole(D.weeks) && n ? amt(pct(late, orders), '%', 1) : null, lateN: b.length, earlyN: n, early: whole(a) ? num(early) : null, lateLine: one(a) > 0 && has(one(b)) ? speak('lateLine', { n: cash(one(b)), k: n, x: num(near(one(b) / one(a), 1), 1) }) : null, earlyLine: has(pace) && early !== null ? speak('earlyLine', { n: cash(pace), pct: amt(pct(early, pace), '%', 1) }) : null });
  if (has(K.lateN) && K.latePct) { const rate = pct(late, orders), even = b.length / D.weeks.length * 100; K.weekHead = speak(rate > even * 1.1 ? 'weekHigh' : rate < even * 0.9 ? 'weekLow' : 'weekFlat', { pct: K.latePct, k: b.length }); }
}
if (D.groups) {
  const fair = D.groups.filter(g => has(g.got) && has(g.goal)), low = fair.filter(g => CAP ? near(g.got) > near(g.goal) : near(g.got) < near(g.goal)), got = D.groups.filter(g => has(g.got)), most = [...got].sort((a, b) => b.got - a.got)[0], did = CAP ? W.didCap : W.did;
  const say = { names: low.map(g => g.name).join(MID), k: low.length, all: fair.length, n: cash(total(low, g => g.goal - g.got)) }, tpl = CAP ? 'groupOver' : 'groupLow';
  K.groupHead = low.length ? brief(speak(tpl + (low.length > 3 ? 'Many' : ''), say), () => speak(W[tpl + 'Some'] ? tpl + 'Some' : tpl + 'Many', say)) : fair.length === D.groups.length ? speak('groupMet', { did }) : fair.length ? speak('groupMetSome', { k: fair.length, did }) : most && got.length > 1 ? speak('groupMost', { name: most.name, n: cash(most.got) }) : null;
  K.groupSub = speak(fair.length ? 'groupSub' : 'groupSubPlain', { money: D.money });
  if (whole(D.weeks) && whole(D.groups, g => g.got) && near(total(D.groups, g => g.got)) !== near(orders)) console.warn('고객군 실적 합계가 분기 수주와 다름');
}
const firmSum = P ? total([P.booked, ...P.steps.filter(s => s.firm).map(s => s.sum)]) : null, best = P ? total([firmSum, ...(D.extra || []).map(e => e.sum)]) : null;
if (P) {
  const all = whole([P.booked, ...P.steps.filter(s => s.firm).map(s => s.sum), ...(D.extra || []).map(e => e.sum)]), left = all ? both(P.goal, best, (a, b) => a - b) : null, c = cover === null ? null : near(cover, 1);
  Object.assign(K, { cover: num(c, 1), times: num(P.times, 1), restLine: rest > 0 ? speak('restLine', { next: D.next, n: cash(rest) }) : null, lastStep: P.steps.at(-1).name, noEarly: P.steps.length > 1 && rest > 0 && whole(P.steps.slice(0, -1), s => s.sum) ? num(total(P.steps.slice(0, -1), s => s.sum) / rest, 1) : null, nextGoal: num(P.goal), best: num(best), left: num(left),
    coverHead: has(cover) ? speak(!has(P.times) ? 'coverPlain' : c < near(P.times) ? 'coverLow' : 'coverMet', { next: D.next, n: num(c, 1), m: num(P.times, 1) }) : has(rest) && rest <= 0 ? speak('coverDone', { next: D.next }) : has(pipeSum) ? speak('coverSum', { next: D.next, n: cash(pipeSum) }) : null,
    weighted: num(cut(total([P.booked, ...P.steps.filter(s => s.firm || s.counted).map(s => both(s.sum, s.rate, (a, b) => a * b / 100))]))),
    leftHead: has(left) ? speak(CAP ? near(left) < 0 ? 'leftOver' : 'leftKept' : near(left) > 0 ? D.extra ? 'leftLowMore' : 'leftLow' : 'leftMet', { next: D.next, goal: cash(P.goal), n: cash(left) }) : has(best) ? speak(all ? 'leftBest' : 'leftPart', { next: D.next, n: cash(best) }) : null });
}
if (C) {
  const d = C.days, n = d.length - 1; const way = has(d[n]) && has(d[n - 1]) ? Math.sign(d[n] - d[n - 1]) : 0, wide = v => num(v, 0) + C.unit, up = C.side === 'reach'; let run = 0; while (way && run < n && has(d[n - run]) && has(d[n - run - 1]) && Math.sign(d[n - run] - d[n - run - 1]) === way) run++;
  const pairs = (C.steps || []).filter(s => has(s.is) && has(s.was)), slow = pairs.filter(s => s.is > s.was).sort((a, b) => b.is - b.was - a.is + a.was)[0];
  Object.assign(K, { cycle: num(d[n], 0), cycleCap: num(C.cap, 0), slow: slow && slow.name, slowPct: slow && amt(pct(slow.is - slow.was, total(pairs.filter(s => s.is > s.was), s => s.is - s.was), 0), '%', 0),
    cycleHead: has(d[n]) ? speak(!has(C.cap) ? run > 1 ? 'cycleRun' : 'cyclePlain' : up ? d[n] < C.cap ? 'cycleLow' : 'cycleMet' : d[n] > C.cap ? 'cycleOver' : 'cycleIn', { run: run > 1 ? speak(way > 0 ? 'longer' : 'shorter', { k: run }) : '', n: wide(d[n]), line: wide(C.cap) }) : null });
}
if (D.routes) {
  const key = D.routes.find(r => r.key) || D.routes[0], pairs = D.routes.filter(r => has(r.is) && has(r.was)), is = total(D.routes, r => r.is), was = total(D.routes, r => r.was), gain = total(pairs.filter(r => r.is > r.was), r => r.is - r.was), rise = both(key.is, key.was, (a, b) => a - b), all = pairs.length === D.routes.length;
  Object.assign(K, { routeIs: amt(pct(key.is, is), '%', 1), routeWas: amt(pct(key.was, was), '%', 1), routeTag: speak('routeTag', { name: key.name }) });
  if (has(rise)) Object.assign(K, { routeTurn: rise > 0 ? speak(all ? 'turnAll' : 'turnSome', { n: cash(gain) }) : W.turnPlain, routePct: rise > 0 ? amt(pct(rise, gain), '', 1) : diff(rise), routeUnit: rise > 0 ? '%' : near(rise) ? D.money : '',
    routeHead: speak(rise > 0 ? 'routeUp' : near(rise) ? 'routeDown' : 'routeEven', { name: key.name, n: cash(rise > 0 ? gain : rise), pct: amt(pct(rise, gain), '%', 1) }) });
  else if (has(pct(key.is, is))) K.routeHead = speak('routeShare', { name: key.name, pct: amt(pct(key.is, is), '%', 1) });
}
if (L && has(pct(topSum, orders))) {
  const share = pct(topSum, orders), over = whole(L.list, p => p[1]) ? both(share, L.cap, (a, b) => near(a - b)) : null, n = L.list.filter(p => has(p[1])).length;
  Object.assign(K, { topShare: num(share, 1), topCap: num(L.cap, 0), topHead: speak(over === null ? 'topPlain' : over > 0 ? 'topOver' : 'topIn', { k: n, pct: `${num(share, 1)}%`, line: `${num(L.cap, 0)}%`, n: num(over, 1) + gapUnit('%') }) });
}
if (A) {
  const left = (A.left || []).filter(l => has(l.sum)), most = [...left].sort((a, b) => b.sum - a.sum)[0], gone = total(left, l => l.sum), goal = known.arr[1];
  Object.assign(K, { arrTurn: has(arrEnd) ? speak(!has(goal) ? 'arrMove' : near(arrEnd) < near(goal) ? 'arrLow' : 'arrMet', { a: num(A.start), b: num(arrEnd), n: diff(arrEnd - A.start), goal: num(goal) }) : null, lostRate: num(known.loss[0], 1), lossCap: num(A.cap, 1), goneHead: gone > 0 ? speak('gone', { now: D.now, n: cash(gone), pct: amt(pct(most.sum, gone), '%', 1), name: most.name }) : gone === 0 ? speak('goneNone', { now: D.now }) : null });
}
if (D.asks) {
  const yes = D.asks.filter(a => a.kind === W.kinds[0]), due = D.dates && (D.dates.list.find(d => d.key) || D.dates.list[0]), when = due ? speak('until', { day: dayOf(due.day) }) : '', cost = total(yes, a => a.cost), ask = what => speak(cost ? 'askPay' : 'askFree', { when, what, n: cash(cost) });
  Object.assign(K, { askN: yes.length, askCost: num(cost), askHead: yes.length ? brief(ask(yes.length === 2 ? speak('askPair', { a: yes[0].name, b: yes[1].name }) : yes.length === 1 ? yes[0].name : speak('askMany', { k: yes.length })), () => yes.length > 1 && ask(speak('askMany', { k: yes.length }))) : speak('askShare', { when }), askLine: yes.length ? speak(cost ? 'askLine' : 'askLineFree', { when, k: yes.length, n: cash(cost) }) : null, askSub: speak('askSub', { list: W.kinds.map(k => [k, D.asks.filter(a => a.kind === k).length]).filter(p => p[1]).map(p => speak('kindCount', { kind: p[0], k: p[1] })).join(SEP), money: D.money }) });
}
K.sold = W.sold; fillIn(K); frontSpans();
/* 오른쪽 위의 둘째 값은 기준을 벗어났을 때만 붉다 */
{ const calm = (key, fine) => { if (fine) document.querySelectorAll(`.gaugeof i [data-k="${key}"]`).forEach(n => { n.closest('i').style.color = 'var(--soft)'; }); }, met = (v, line, high) => has(v) && has(line) && (high ? near(v) <= near(line) : near(v) >= near(line)), route = D.routes && (D.routes.find(r => r.key) || D.routes[0]);
  calm('reach', met(orders, D.goal, CAP)); if (P) { calm('times', met(has(cover) ? near(cover, 1) : null, P.times)); calm('nextGoal', met(best, P.goal, CAP)); } if (C) calm('cycleCap', met(C.days.at(-1), C.cap, C.side !== 'reach')); if (L) calm('topCap', met(pct(topSum, orders), L.cap, true)); if (A) calm('lossCap', met(known.loss[0], A.cap, true));
  if (route) calm('routeWas', met(pct(route.is, total(D.routes, r => r.is)), pct(route.was, total(D.routes, r => r.was)), CAP)); } fitHeads(2.85);

/* ---------- 배 단면. 짐 윗면이 물 높이와 같고, 선까지의 높이는 기준값이다 ----------
   x, w = 선창의 왼쪽과 폭, sea = 물 높이, deep = 잠긴 깊이(px). 음수면 배 바닥이 그만큼 물 위로 떠오른다, line = 바닥에서 기준선까지(px), side = 선의 종류,
   cargo = 아래부터 쌓는 [높이, 색] 목록, top = 뱃전 높이(생략하면 계산) */
const ship = (g, o) => {
  const deep = o.deep || 0, keel = o.sea + deep, mark = has(o.line) ? keel - o.line : null, rim = o.top ?? Math.min(o.sea, keel, mark ?? o.sea) - 26, t = 12;
  add(g, 'path', { d: `M${o.x - t} ${rim}H${o.x}V${keel}H${o.x + o.w}V${rim}H${o.x + o.w + t}V${keel - 4}L${o.x + o.w - 6} ${keel + t}H${o.x + 6}L${o.x - t} ${keel - 4}Z`, fill: 'var(--ink)' });
  block(g, o.x, rim, o.w, keel - rim, 'hold');
  let y = keel;
  (o.cargo || [[Math.max(0, deep), 'load']]).forEach(([h, ink], k) => { y -= h; block(g, o.x, y, o.w, h, ink); if (k) rule(g, o.x, y + h, o.x + o.w, y + h, 'hold', 2); });
  if (mark !== null) {
    if (mark < o.sea - 1 && o.side !== 'cap' && o.solid) block(g, o.x, mark, o.w, Math.min(o.sea, keel) - mark, 'mark');      // 모자란 만큼을 붉은 면으로 칠한다
    else if (mark < o.sea - 1 && o.side !== 'cap') for (let a = mark - o.sea; a < o.w; a += 14) { const x1 = Math.max(0, a), x2 = Math.min(o.w, a + o.sea - mark); if (x2 > x1) rule(g, o.x + x1, o.sea - x1 + a, o.x + x2, o.sea - x2 + a, 'mark', 1.5, { opacity: 0.55 }); }
    if (o.side === 'cap' && !o.stub && mark > o.sea + 1) { const over = Math.min(mark, keel) - o.sea; block(g, o.x, o.sea, o.w, over, 'mark'); }      // 넘지 말 선을 넘은 짐은 붉게 칠한다
    const far = o.far || 30;
    if (o.stub) { loadLine(g, o.x - far, o.x - 1, mark, o.side); [-3.5, 3.5].forEach(k => rule(g, o.x + o.w + 1, mark + k, o.x + o.w + far, mark + k, 'mark', 2.5)); }   // 짐 이름을 가리지 않게 선창 밖에만 긋는다
    else loadLine(g, o.x - far, o.x + o.w + far, mark, o.side);
  }
  return { keel, mark, rim, up: v => keel - v };
};
/* 채울 선은 굵은 한 줄과 세모, 넘지 말 선은 두 줄과 동그라미 */
const loadLine = (g, x1, x2, y, side) => {
  if (side === 'cap') { rule(g, x1, y - 3.5, x2, y - 3.5, 'mark', 2.5); rule(g, x1, y + 3.5, x2, y + 3.5, 'mark', 2.5); add(g, 'circle', { cx: x1, cy: y, r: 8, fill: 'var(--bg)', stroke: 'var(--mark)', 'stroke-width': 3 }); }
  else { rule(g, x1, y, x2, y, 'mark', 4); add(g, 'path', { d: `M${x1 - 10} ${y - 9}L${x1 + 6} ${y}L${x1 - 10} ${y + 9}Z`, fill: 'var(--mark)' }); }
};
const water = (g, y) => { block(g, 0, y, 1600, 900 - y, 'sea'); rule(g, 0, y, 1600, y, 'load', 2); };
/* 상자 더미. 1상자 = each, 한 줄에 wide개, 상자 크기 bw×bh. 소수는 폭으로 자른다. parts = [값, 색]을 아래부터 이어 쌓는다. 돌려주는 값은 꼭대기 y */
const pile = (g, x, floor, parts, each, wide, bw, bh) => {
  const all = total(parts, p => p[0]) / each;
  for (let k = 0; k < Math.ceil(all - 1e-6); k++) {
    let run = 0; const y = floor - (Math.floor(k / wide) + 1) * bh;
    parts.forEach(([v, ink]) => { const a = Math.max(k, run), b = Math.min(k + 1, run + v / each); if (b - a > 1e-6) block(g, x + (k % wide + a - k) * bw + (a === k ? 1 : 0), y + 1, (b - a) * bw - (a === k ? 1 : 0) - 1, bh - 2, ink); run += v / each; });
  }
  return floor - Math.ceil(all / wide - 1e-6) * bh;
};
/* 기준선이 글자 위를 지나면 같은 층 안에서 선의 위나 아래로 비킨다. y = 글자의 밑줄, h = 층의 두께 */
const clear = (y, h, mark) => { const c = y - 8; if (mark === null || Math.abs(c - mark) > 15) return y; const up = mark - 8, down = mark + 26, top = c - h / 2, foot = c + h / 2; return up - 18 > top ? up : down + 3 < foot ? down : y; };
const boxRule = each => `${W.box} = ${each < 1 ? num(each, 1) : num(each, 0)}${D.money}`;

/* 표지: 고객군의 짐을 실은 배의 옆모습 */
draw('a-front', [orders], g => {
  const own = (D.groups || []).filter(s => s.got > 0), set = own.length ? own : [{ name: D.now, got: Math.max(orders, 0) }], px = 262 / Math.max(D.goal || 0, orders, 0.1), sea = 596, deep = Math.max(0, orders) * px, keel = sea + deep, x = 96, w = 1290, line = has(D.goal) && !partial ? keel - D.goal * px : null, rim = Math.min(sea, line ?? sea) - 34;
  water(g, sea);
  add(g, 'path', { d: `M${x - 18} ${rim}H${x + w + 96}L${x + w + 30} ${keel - 26}Q${x + w + 22} ${keel + 16} ${x + w - 20} ${keel + 16}H${x + 14}Q${x - 18} ${keel + 16} ${x - 18} ${keel - 20}Z`, fill: 'var(--ink)' });
  let at = x; const inks = ['load', 'load2', 'load3', 'load4'], roomW = w - 12 * (set.length - 1);
  set.forEach((s, k) => {
    const wide = roomW * (s.got / total(set, q => q.got) || 1), c = k % 4 < 2 ? 'white' : 'ink';
    block(g, at, rim, wide, keel - rim, 'hold'); block(g, at, sea, wide, deep, inks[k % 4]);
    if (wide > 90) { put(g, at + 20, keel - 84, s.name, 22, 700, c, 'start', wide - 30); put(g, at + 20, keel - 38, num(own.length ? s.got : orders), 40, 800, c, 'start', wide - 30); } at += wide + 12;
  });
  if (line === null) return;
  loadLine(g, x - 44, x + w + 116, line, CAP ? 'cap' : 'reach');
  put(g, 1510, Math.min(line, rim) - 14, `${W.goal} ${num(D.goal)}${D.money}`, 20, 800, 'mark', 'end');
});
/* 지표: 기준선까지의 높이를 모든 배에서 같게 두고 같은 바다에 띄운다.
   값이 음수면 빈 배의 바닥이 물 위로 떠올라 선이 그만큼 높아진다. 기준이 0이면 선이 배 바닥에 있고, 견줄 비율이 없어 깊이는 정해진 높이로 두고 숫자로 읽는다.
   기준이 비면 선과 판정을 그리지 않고 옅은 짐과 값만 둔다 */
draw('a-gauges', [D.gauges], g => {
  const sea = 575, part = o => !has(o.v) ? 0 : !has(o.line) || o.line < 0 ? Math.sign(o.v) * 0.6 : o.line === 0 ? Math.sign(o.v) * 0.6 : Math.max(-1, Math.min(2, o.v / o.line)), rise = o => (has(o.line) && o.line >= 0 ? o.line > 0 ? 1 : 0 : 0) - part(o),
    full = Math.min(244 / Math.max(1.3, ...gauges.map(part)), 100 / Math.max(0.1, ...gauges.filter(o => has(o.v)).map(rise))), step = 1440 / gauges.length, w = Math.min(126, step * 0.56), set = ['reach', 'cap'].flatMap(s => gauges.filter(o => (o.side === 'cap' ? 'cap' : 'reach') === s));
  water(g, sea);
  set.forEach((o, k) => {
    const cx = 80 + step * (k + 0.5), wide = step - 10, deep = part(o) * full, line = has(o.v) && has(o.line) && o.line >= 0 ? (o.line > 0 ? full : 0) : null;
    ship(g, { x: cx - w / 2, w, sea, deep, line, side: o.side, solid: true, cargo: [[Math.max(0, deep), line === null ? 'load3' : 'load']] });
    put(g, cx, 316, o.name, 20, 700, 'ink', 'middle', wide);
    put(g, cx, 362, amt(o.v, o.unit === D.money ? '' : o.unit, o.d), has(o.v) ? 42 : 26, 800, o.v < 0 && off(o) ? 'mark' : 'ink', 'middle', wide);
    put(g, cx, 392, `${o.lineName} ${amt(o.line, o.unit, o.d)}`, 20, 500, 'soft', 'middle', wide);
    if (off(o)) block(g, cx - wide / 2 + 6, 406, wide - 12, 38, 'mark'); put(g, cx, 433, (off(o) ? '✕ ' : gapOf(o) === null ? '' : '○ ') + gapWord(o), 22, 800, off(o) ? 'white' : 'load', 'middle', wide - 26);
  });
  /* 읽는 법은 두 묶음의 첫 배에 직접 적는다 */
  [['reach', W.readReach], ['cap', W.readCap]].forEach(([side, name], n) => {
    const k = set.findIndex(o => (o.side === 'cap' ? 'cap' : 'reach') === side && has(o.v) && has(o.line) && o.line > 0); if (k < 0) return;
    const cx = 80 + step * (k + 0.5), deep = part(set[k]) * full; put(g, cx, Math.min(sea, sea + deep - full) - 44, name, 20, 800, 'mark', 'middle', step - 16);
    if (deep > 120) W.readLoad.forEach((t, j) => put(g, cx, sea + deep / 2 + 12 + j * 28, t, 20, 700, 'white', 'middle', w - 12));
  });
  [['reach', W.reach], ['cap', W.cap]].forEach(([side, a]) => {
    const own = set.map((o, k) => (o.side === 'cap') === (side === 'cap') ? k : -1).filter(k => k >= 0); if (!own.length) return;
    const x1 = 80 + step * own[0], x2 = own.at(-1) === set.length - 1 ? 1520 : 80 + step * (own.at(-1) + 1) - 20;
    put(g, x1, 256, a, 32, 800, 'ink', 'start', x2 - x1); rule(g, x1, 276, x2, 276, 'ink', 4);
  });
  /* 읽는 법은 하나다. 부제 오른쪽에 적고, 부제가 길면 다음 줄로 내린다 */
  if (K.askLine) { const head = document.querySelector('#s-gauges [data-hd="title"]'), t = put(g, 1520, 128, K.askLine, 24, 800, 'ink', 'end', 700), line = document.createRange(); if (head) { line.selectNodeContents(head); const f = stage.getBoundingClientRect(); if ((line.getBoundingClientRect().right - f.left) / (f.width || 1) * 1600 > 1520 - t.getComputedTextLength() - 24) { t.setAttribute('x', 80); t.setAttribute('y', 214); t.setAttribute('text-anchor', 'start'); } } }
  if (judged.length) { const key = put(g, 1520, 175, W.gapKey, 22, 800, 'mark', 'end', 700), sub = document.querySelector('#s-gauges [data-hd="sub"]'), line = document.createRange(); let left = 1520 - key.getComputedTextLength() - 38; if (sub) { line.selectNodeContents(sub); const f = stage.getBoundingClientRect(); if ((line.getBoundingClientRect().right - f.left) / (f.width || 1) * 1600 > left - 24) { key.setAttribute('y', 214); } } block(g, left, +key.getAttribute('y') - 19, 28, 22, 'mark'); }
});
/* 기간별: 기간마다 부두에 쌓은 상자 */
draw('a-weeks', [D.weeks], g => {
  const most = Math.max(...D.weeks, D.goal ? D.goal / D.weeks.length : 0, 0.1), n = D.weeks.length, step = 1090 / n, each = roomy(most, 26), rows = Math.ceil(most / each / 2), bw = Math.min(34, (step - 10) / 2), bh = Math.min(38, 428 / Math.max(rows, 1)), quay = 776;
  block(g, 0, quay, 1600, 124, 'sea'); block(g, 60, quay, 1130, 12, 'ink');
  if (D.goal) { const even = D.goal / n, y = quay - even / each / 2 * bh; rule(g, 60, y, 1190, y, 'mark', 3, { 'stroke-dasharray': '10 7' }); put(g, 330, 252, `${W.evenLoad} ${num(even)}${D.money}`, 20, 700, 'mark'); rule(g, 284, 246, 320, 246, 'mark', 3, { 'stroke-dasharray': '10 7' }); }
  D.weeks.forEach((v, k) => {
    const x = 84 + step * k, even = has(D.goal) ? quay - D.goal / n / each / 2 * bh : null, top = pile(g, x, quay, [[Math.max(0, v || 0), k >= n - D.lastWeeks ? 'load' : 'load3']], each, 2, bw, bh);
    put(g, x + bw, even !== null && top - 32 < even && top - 4 > even ? even - 9 : top - 12, amt(v), 20, 800, v < 0 ? 'mark' : 'ink', 'middle', step - 2).setAttribute('class', 'halo'); put(g, x + bw, quay + 38, `${k + 1}${D.weekUnit}`, 20, 600, 'ink', 'middle', step);
  });
  put(g, 80, 252, boxRule(each), 20, 700);
});
/* 고객군: 칸 폭 = 목표, 잠긴 깊이 = 달성률. 그래서 짐의 넓이가 실적이다.
   목표가 비면 칸 폭을 실적으로 잡고 선 없이 비중을 적는다 */
draw('a-groups', [D.groups], g => {
  const set = D.groups.map(s => ({ ...s, fair: s.goal > 0 && has(s.got), base: s.goal > 0 ? s.goal : Math.max(0, s.got || 0) })), sum = total(set, s => s.base) || 1, gotSum = total(set, s => s.got), rateOf = s => s.base > 0 && has(s.got) ? s.got / s.base : 0, seen = set.filter(s => s.fair).map(rateOf);
  const full = Math.min(264 / Math.max(1.18, Math.min(2, ...[Math.max(1, ...seen)])), 146 / Math.max(0.1, 1 - Math.max(0, Math.min(1, ...seen)))), sea = 552, gap = Math.min(90, 330 / set.length), roomW = 1130 - gap * (set.length - 1), least = Math.min(70, roomW / set.length), unit = (roomW - least * set.length) / sum; let x = 116;
  const thin = set.every(s => s.base * roomW / sum >= 46) ? s => roomW * s.base / sum : s => least + unit * s.base;      // 아주 작은 칸이 있으면 모든 칸에 같은 폭을 먼저 준다
  const shareOf = s => pct(s.got, gotSum), note = s => s.fair ? diff(s.got - s.goal, D.money) : !has(s.got) ? NONE : `${W.share} ${amt(shareOf(s), '%', 1)}`;
  water(g, sea);
  set.forEach(s => {
    const w = thin(s), rate = rateOf(s), low = s.fair && (CAP ? near(s.got) > near(s.goal) : near(s.got) < near(s.goal)), deep = Math.max(0, Math.min(2, rate)) * full, ink = deep > 96 && s.fair ? 'white' : 'ink', wide = w + gap - 20;
    ship(g, { x, w, sea, deep, line: s.fair ? full : null, side: CAP ? 'cap' : 'reach', cargo: [[deep, s.fair ? 'load' : 'load3']] });
    if (deep > 96) { put(g, x + w / 2, sea + deep - 62, amt(s.got), 44, 800, ink, 'middle', w - 12); if (w > 100) put(g, x + w / 2, sea + deep - 28, s.fair ? `${W.rate} ${num(rate * 100, 1)}%` : note(s), 20, 600, ink, 'middle', w - 8); }
    put(g, x - 12, 300, s.name, 26, 800, 'ink', 'start', wide); if (set.some(q => q.goal > 0)) put(g, x - 12, 332, `${W.goal} ${amt(s.goal > 0 ? s.goal : null)}`, 20, 600, 'soft', 'start', wide);
    put(g, x - 12, 364, s.fair || deep <= 96 ? (deep <= 96 && has(s.got) ? `${amt(s.got)}, ` : '') + note(s) : '', 24, 800, low ? 'mark' : 'load', 'start', wide);
    x += w + gap;
  });
  const a = 1330, b = 1520, any = set.some(s => s.fair); let y = 284; put(g, a, y, any ? W.gap : W.share, 20, 800); rule(g, a, y + 14, b, y + 14, 'ink', 3);
  set.forEach(s => { y += Math.min(50, 190 / set.length); if (KOREAN) put(g, a, y, s.name, 20, 600, 'ink', 'start', 100); else { const t = put(g, a, y, s.name, 20, 600); if (t.getComputedTextLength() > 126) { t.remove(); let words = String(s.name).split(' '), cut = s.name; for (;;) { const from = g.childNodes.length; flow(g, a, y - 9, cut, 126, 16, 600, 'ink', 'start', 1.15); if (g.childNodes.length - from < 3 || words.length < 2) break; while (g.childNodes.length > from) g.lastChild.remove(); words = words.slice(0, -1); cut = words.join(' ') + '…'; } } } put(g, b, y, any ? diff(s.fair ? s.got - s.goal : null) : amt(shareOf(s), '%', 1), any && !s.fair ? 20 : 22, 800, 'ink', 'end', 90); });
  const all = any ? total(set.filter(s => s.fair), s => s.got - s.goal) : gotSum; rule(g, a, y + 16, b, y + 16, 'ink', 2); put(g, a, y + 50, W.sum, 20, 800, 'ink', 'start', 90); put(g, b, y + 50, any ? diff(all) : amt(all), 25, 800, any && poor(-all) ? 'mark' : 'load', 'end', 150);
});
/* 다음 분기의 짐. 뱃전의 눈금 한 칸이 남은 목표의 1배 */
draw('a-pipe', [P, pipeSum], g => {
  const free = !has(cover), have = free ? 1 : cover, tall = Math.max(free ? 0 : P.times || 0, have, 0.1), one = 366 / tall, sea = 800 - have * one, x = 190, w = 560, px = one / (free ? pipeSum || 1 : rest), inks = ['load', 'load2', 'load3', 'load4', 'hold'];   // 남은 목표를 모르면 눈금과 선 없이 금액만 쌓는다
  water(g, sea);
  const s = ship(g, { x, w, sea, deep: pipeSum * px, line: free || !has(P.times) ? null : P.times * one, side: 'reach', cargo: P.steps.map((p, k) => [Math.max(0, p.sum || 0) * px, inks[k % 5]]) }), jump = roomy(tall, 8) < 1 ? 1 : roomy(tall, 8);
  if (!free) for (let k = 0; k <= tall + 0.01; k += jump) { rule(g, x - 12, s.up(k * one), x - 40, s.up(k * one), 'ink', 3); put(g, x - 52, s.up(k * one) + 7, `${k}${W.times}`, 20, 800, 'ink', 'end'); }
  /* 배 위의 빈자리에 실은 금액과 기준 금액을 적는다 */
  if (!free) { const y = s.up(tall * one) - 72; put(g, x, y - 34, speak('pipeNow', { n: cash(pipeSum) }), 32, 800, 'ink', 'start', w); if (has(P.times)) put(g, x, y, speak('pipeNeed', { m: num(P.times, 1), n: cash(P.times * rest) }), 22, 700, 'mark', 'start', w); }
  let up = 0;
  P.steps.forEach((p, k) => { const h = Math.max(0, p.sum || 0) * px, mid = s.up(up + h / 2) + 8; up += h; if (h > 24) { const at = clear(mid, h, s.mark); put(g, x + 24, at, p.name, 21, 700, k < 2 ? 'white' : 'ink', 'start', w - 200); put(g, x + w - 24, at, num(p.sum), 24, 800, k < 2 ? 'white' : 'ink', 'end'); } });
  if (s.mark === null) return; const lack = near(P.times * rest) - near(pipeSum);
  if (sea - s.mark > 46) { block(g, x + w / 2 - 140, (s.mark + sea) / 2 - 21, 280, 42, 'hold'); put(g, x + w / 2, (s.mark + sea) / 2 + 9, `${num(lack)}${D.money} ${W.short}`, 26, 800, 'mark', 'middle', 270); }
});
draw('t-pipe', [P], t => {
  t.innerHTML = `<tr>${W.pipeHead.map(h => `<th>${h}</th>`).join('')}</tr>` + P.steps.map((s, k) => `<tr><td><i style="background:var(--${['load', 'load2', 'load3', 'load4', 'hold'][k % 5]})"></i>${upper(s.name)}</td><td>${amt(s.deals, W.deals, 0)}</td><td>${amt(s.sum)}</td><td>${amt(s.rate, '%', 0)}</td></tr>`).reverse().join('') + `<tr class="end"><td>${W.sum}</td><td>${amt(total(P.steps, s => s.deals), W.deals, 0)}</td><td>${num(pipeSum)}</td><td></td></tr>`;
});
/* 기간: 분기마다 잠기는 깊이와, 단계별로 나눠 실은 두 배 */
draw('a-cycle', [C], g => {
  const up = C.side === 'reach', beyond = v => has(C.cap) && has(v) && (up ? v < C.cap : v > C.cap), kind = up ? 'reach' : 'cap', px = 236 / Math.max(...C.days, C.cap, total(C.steps, s => s.was), total(C.steps, s => s.is), 0.1), sea = 560, n = C.days.length, half = !C.steps, step = (half ? 1440 : 740) / n, w = Math.min(72, step * 0.48);
  water(g, sea); const y = 430;
  C.days.forEach((v, k) => {
    const cx = 72 + step * (k + 0.5), over = beyond(v);
    ship(g, { x: cx - w / 2, w, sea, deep: (v || 0) * px, line: has(v) && has(C.cap) ? C.cap * px : null, side: kind, far: Math.min(22, (step - w) / 2 - 4), cargo: [[(v || 0) * px, over ? 'load' : 'load3']] });
    put(g, cx, y, amt(v, C.unit, 0), 28, 800, over ? 'mark' : 'ink', 'middle', step - 8); put(g, cx, y - 36, C.names[k] || '', 20, 600, 'soft', 'middle', step);
  });
  put(g, 80, 262, W.byQuarter, 20, 800); rule(g, 80, 280, half ? 1520 : 850, 280, 'ink', 2);
  if (has(C.cap)) put(g, 80, 312, `${up ? W.goal : W.limit} ${num(C.cap, 0)}${C.unit}: ${up ? W.reachHint : W.capHint}`, 20, 600, 'mark');
  if (half) return;
  [...(up ? W.deepGood : W.deepBad)].forEach((t, k) => put(g, 826, sea + 34 + k * 28, t, 20, 800, up ? 'load' : 'mark', 'start', 90));      // 다른 장의 배와 뜻이 반대라 수면 옆에 방향을 적는다
  put(g, 948, 262, W.byStep, 20, 800); rule(g, 948, 280, 1520, 280, 'ink', 2);
  const inks = ['load4', 'load3', 'load2', 'load'], wide = 178, xs = [960, 1240];
  ['was', 'is'].forEach((t, k) => {
    const all = whole(C.steps, s => s[t]), sum = all ? total(C.steps, s => s[t]) : null, px1 = total(C.steps, s => s[t]) || 0; let up = 0;
    const s = ship(g, { x: xs[k], w: wide, sea, deep: px1 * px, line: has(sum) && has(C.cap) ? C.cap * px : null, side: kind, stub: true, cargo: C.steps.map((p, j) => [(p[t] || 0) * px, inks[j % 4]]) });
    put(g, xs[k] + wide / 2, y, amt(sum, C.unit, 0), 28, 800, beyond(sum) ? 'mark' : 'ink', 'middle', wide + 60); put(g, xs[k] + wide / 2, y - 36, C.pair[k], 20, 600, 'soft', 'middle', wide + 80);
    if (all || k) C.steps.forEach((p, j) => {
      const h = (p[t] || 0) * px, mid = s.up(up + h / 2) + 6; up += h;
      if (h > 20) put(g, xs[k] + 16, mid, `${p.name} ${p[t]}`, 20, 700, j % 4 > 1 ? 'white' : 'ink', 'start', wide - 24);
      if (k && has(p.is) && has(p.was)) put(g, xs[1] + wide + 46, mid, diff(both(p.is, p.was, (a, b) => a - b), C.unit, 0), p.name === K.slow ? 26 : 20, p.name === K.slow ? 800 : 600, p.name === K.slow ? 'mark' : 'ink', 'start', 78);
    });
  });
});
/* 전후: 점선이 지난해 짐의 높이, 그 위의 진한 짐이 새로 실은 몫. 줄었으면 빈 자리를 옅게 칠한다 */
draw('a-routes', [D.routes], g => {
  const most = Math.max(...D.routes.map(r => r.is || 0), 0.1), drop = Math.max(0, ...D.routes.map(r => has(r.is) && has(r.was) ? r.was - r.is : 0)), px = Math.min(320 / most, 340 / (most + drop)), sea = 800 - most * px,      // 줄어든 만큼 물 위에 자리를 둔다
    n = D.routes.length, step = 1130 / n, w = Math.min(276, step * 0.74), a = total(D.routes, r => r.was), b = total(D.routes, r => r.is);
  water(g, sea);
  D.routes.forEach((r, k) => {
    const x = 80 + step * k + 20, is = Math.max(0, r.is || 0), was = Math.max(0, r.was || 0), pair = has(r.is) && has(r.was), up = pair ? is - was : 0;      // 지난해 값이 없으면 새로 실은 몫을 나누지 않는다
    const s = ship(g, { x, w, sea, deep: is * px, top: sea - Math.max(30, -up * px + 26), cargo: up > 0 ? [[was * px, 'load3'], [up * px, 'load']] : [[is * px, 'load3']] });
    if (up < 0) block(g, x, s.up(was * px), w, -up * px, 'tint');
    if (pair) rule(g, x - 22, s.up(was * px), x + w + 22, s.up(was * px), 'ink', 3, { 'stroke-dasharray': '9 6' });
    const wide = step - 24; put(g, x - 12, 290, r.name, 24, 800, 'ink', 'start', wide); put(g, x - 12, 334, amt(r.is, D.money), 34, 800, 'ink', 'start', wide);
    put(g, x - 12, 368, `${W.before} ${amt(r.was)}${pair ? `, ${diff(r.is - r.was)}` : ''}`, 20, 700, pair && (CAP ? r.is > r.was : r.is < r.was) ? 'mark' : r.key ? 'load' : 'ink', 'start', wide); put(g, x - 12, 398, has(pct(r.was, a)) && has(pct(r.is, b)) ? speak('shareMove', { a: amt(pct(r.was, a), '%', 1), b: amt(pct(r.is, b), '%', 1) }) : `${W.share} ${amt(pct(r.is, b), '%', 1)}`, 20, 500, 'soft', 'start', wide);
    if (up * px > 26) put(g, x + w / 2, sea + up * px / 2 + 8, `${W.fresh} ${num(up)}`, 20, 800, 'white', 'middle', w - 10);
  });
});
/* 경로마다 늘거나 준 금액. 물속의 빈 오른쪽에 놓아 제목의 합계와 비율을 확인하게 한다 */
draw('a-routes-sum', [D.routes], g => {
  const own = D.routes.filter(r => has(r.is) && has(r.was)); if (own.length < 2) return;
  const a = 1248, b = 1520, gap = Math.min(46, 190 / own.length); let y = 540;
  put(g, a, y, W.moved, 20, 800, 'ink', 'start', 180); put(g, b, y, D.money, 20, 600, 'soft', 'end'); rule(g, a, y + 14, b, y + 14, 'ink', 3); y += 10;
  own.forEach(r => { y += gap; const big = r.key; put(g, a, y, r.name, 20, big ? 800 : 600, 'ink', 'start', 190); put(g, b, y, diff(r.is - r.was), 22, 800, 'ink', 'end'); });
  rule(g, a, y + 16, b, y + 16, 'ink', 2); put(g, a, y + 50, W.sum, 20, 800); put(g, b, y + 50, diff(total(own, r => r.is - r.was)), 26, 800, 'load', 'end');
});
/* 쏠림: 큰 거래가 한쪽에 몰리면 배가 기운다. 상한을 1%p 넘을 때마다 1도(최대 14도) */
draw('a-large', [L, orders > 0 ? topSum : null], g => {
  const over = has(L.cap) && whole(L.list, p => p[1]) ? near(pct(topSum, orders) - L.cap) : 0, deals = L.list.filter(p => p[1] > 0), tilt = Math.max(0, Math.min(14, over)), sea = 606, w = 760, x = 110, small = Math.max(0, orders - topSum), bh = 66;
  const each = 96000 / Math.max(orders, topSum), base = small * each / w, keel = sea + 176; let rows = 1, used = 0; deals.forEach(([, v]) => { const bw = v * each / bh; if (used && used + bw > w * 0.45) { rows++; used = 0; } used += bw; });
  const rim = keel - base - Math.max(3, rows) * bh - 30; water(g, sea);
  const t = add(g, 'g', { transform: `rotate(${tilt} ${x + w / 2} ${sea})` });
  add(t, 'path', { d: `M${x - 14} ${rim}H${x}V${keel}H${x + w}V${rim}H${x + w + 14}V${keel - 6}L${x + w - 8} ${keel + 14}H${x + 8}L${x - 14} ${keel - 6}Z`, fill: 'var(--ink)' });
  block(t, x, rim, w, keel - rim, 'hold'); block(t, x, keel - base, w, base, 'load3');
  put(t, x + 24, base > 32 ? keel - base / 2 + 8 : keel - base - 12, `${W.others} ${has(L.deals) ? `${num(L.deals - L.list.length, 0)}${W.deals} ` : ''}${num(small)}${D.money}`, 22, 700, 'ink', 'start', base > 32 ? w - 48 : w / 2 - 20);
  let floor = keel - base; used = 0;
  deals.forEach(([, v]) => { const bw = v * each / bh; if (used && used + bw > w * 0.45) { floor -= bh; used = 0; } block(t, x + w - used - bw + 1.5, floor - bh + 1.5, bw - 3, bh - 3, 'load'); if (bw > 54) put(t, x + w - used - bw / 2, floor - bh / 2 + 9, num(v), 24, 800, 'white', 'middle', bw - 8); used += bw; });
  if (tilt) { const x0 = x + w + 30, r = tilt * Math.PI / 180; rule(g, x0, sea, x0 + 200, sea, 'ink', 2); rule(g, x0, sea, x0 + 200 * Math.cos(r), sea + 200 * Math.sin(r), 'mark', 3); put(g, x0 + 10, sea - 18, `${W.tilt} ${num(tilt, 1)}${W.degree}`, 26, 800, 'mark'); put(g, x0 + 10, sea - 52, W.tiltRule + (over > 14 ? `, ${W.tiltMax}` : ''), 20, 600, 'soft'); }
  else if (has(L.cap) && whole(L.list, p => p[1])) put(g, x + w + 40, sea - 18, W.level, 24, 800, 'load');
  const a = 1180, b = 1520, gap = Math.min(38, 200 / L.list.length); let y = 262; put(g, a, y, `${W.bigDeals} ${L.list.length}${W.deals}`, 20, 800, 'ink', 'start', 260); put(g, b, y, D.money, 20, 600, 'soft', 'end'); rule(g, a, y + 14, b, y + 14, 'ink', 3); y += 8;
  L.list.forEach(([name, v]) => { y += gap; put(g, a, y, name, 20, 600, 'ink', 'start', 230); put(g, b, y, amt(v), 20, 800, 'ink', 'end'); });
});
/* 증감: 실은 상자와 내린 상자를 같은 단위로 쌓는다 */
draw('a-arr', [A], g => {
  const inn = total(A.plus, p => p[1]), each = roomy(Math.max(inn, lost, 0.1), 140), wide = 10, bw = 32, bh = 26, quay = 772, a = 84, b = 520;
  block(g, 0, quay, 1600, 128, 'sea'); block(g, 60, quay, 1480, 12, 'ink');
  const y1 = pile(g, a, quay, A.plus.map((p, k) => [p[1], ['load', 'load2', 'load3'][k % 3]]), each, wide, bw, bh), y2 = Math.min(pile(g, b, quay, A.less.map((p, k) => [p[1], ['mark', 'ink', 'soft'][k % 3]]), each, wide, bw, bh), quay - (lostCap || 0) / each / wide * bh - 6);
  put(g, a, y1 - 52, `${W.loaded} ${amt(inn)}`, 30, 800); put(g, a, y1 - 22, A.plus.map(p => `${p[0]} ${amt(p[1])}`).join(SEP), 20, 600, 'soft', 'start', 400);
  put(g, b, y2 - 56, `${W.unloaded} ${amt(lost)}`, 30, 800, 'mark'); put(g, b, y2 - 26, A.less.map(p => `${p[0]} ${amt(p[1])}`).join(SEP), 20, 600, 'soft', 'start', 440);
  if (has(lostCap)) { const yc = quay - lostCap / each / wide * bh; loadLine(g, b - 24, b + wide * bw + 20, yc, 'cap'); put(g, b + wide * bw + 34, yc + 7, `${W.limit} ${num(lostCap)}`, 20, 800, 'mark'); } put(g, a, 252, boxRule(each), 20, 700);
  if (!A.left || !A.left.length) return;
  const l = 1010, r = 1520, gone = total(A.left, q => q.sum), most = Math.max(...A.left.map(q => q.sum || 0), 0.1), per = roomy(most, 16), gap = Math.min(82, 250 / A.left.length); let y = 306;
  put(g, l, 258, W.leftBy, 20, 800); rule(g, l, 276, r, 276, 'ink', 3);
  const nameW = KOREAN ? 80 : 124, boxW = KOREAN ? 17 : 14;      // 다른 언어는 이름 자리를 넓힌다
  A.left.forEach(q => { const top = q.sum === most; put(g, l, y + 12, q.name, 20, 700, 'ink', 'start', nameW - 8); pile(g, l + nameW, y + 22, [[Math.max(0, q.sum || 0), top ? 'mark' : 'thin']], per, 16, boxW, 26); put(g, r, y + 12, has(pct(q.sum, gone)) ? `${num(q.sum)} (${amt(pct(q.sum, gone), '%', 1)})` : amt(q.sum), 20, 800, top ? 'mark' : 'ink', 'end'); if (gap > 60) put(g, l + nameW, y + 44, `${W.ofBase} ${amt(pct(q.sum, q.base), '%', 1)}`, 20, 500, 'soft'); y += gap; });
});
/* 전망: 짐을 하나씩 더 실을수록 선에 가까워진다 */
draw('a-next', [P, best], g => {
  const loads = [{ name: W.firm, sum: firmSum }].concat(D.extra || []), px = 262 / Math.max(P.goal || 0, best, 0.1), sea = 552, n = loads.length, step = 1150 / n, w = Math.min(270, step * 0.68), inks = ['load', 'load2', 'load3', 'load4'];
  water(g, sea);
  loads.forEach((l, k) => {
    const x = 116 + step * k, sum = total(loads.slice(0, k + 1), q => q.sum), left = has(P.goal) && whole(loads.slice(0, k + 1), q => q.sum) && has(P.booked) && whole(P.steps.filter(s => s.firm), s => s.sum) ? near(P.goal) - near(sum) : null, wide = step - 26;
    const s = ship(g, { x, w, sea, deep: sum * px, line: has(P.goal) ? P.goal * px : null, side: CAP ? 'cap' : 'reach', cargo: loads.slice(0, k + 1).map((q, j) => [Math.max(0, q.sum || 0) * px, inks[j % 4]]) });
    put(g, x - 12, 290, k ? `${l.name} ${diff(l.sum)}` : l.name, 20, 700, 'ink', 'start', wide); put(g, x - 12, 334, amt(sum, D.money), 36, 800, 'ink', 'start', wide);
    if (left !== null) put(g, x - 12, 368, near(left) ? `${num(left)}${D.money} ${short(left)}` : W.even, 21, 800, poor(left) ? 'mark' : 'load', 'start', wide);
    let up = 0; loads.slice(0, k + 1).forEach((q, j) => { const h = Math.max(0, q.sum || 0) * px, m = s.up(up + h / 2) + 8; up += h; if (h > 17) { const z = Math.min(24, Math.max(13, Math.floor(h - 1))); put(g, x + w / 2, clear(m - (24 - z) / 3, h, s.mark), num(q.sum), z, 800, j % 4 > 1 ? 'ink' : 'white', 'middle', w - 12); } });
  });
});
/* 요청 표와 일정. 부두의 길이가 기간이고 배가 대는 자리가 날짜다 */
draw('t-asks', [D.asks], t => { t.innerHTML = `<colgroup><col style="width:12%"><col style="width:19%"><col style="width:11%"><col style="width:20%"><col style="width:19%"><col style="width:19%"></colgroup><tr>${W.asks.map(h => `<th>${h}</th>`).join('')}</tr>` + D.asks.map(a => `<tr><td><b>${upper(a.name)}</b><span class="kind${a.kind === W.kinds[0] ? ' yes' : ''}">${a.kind}</span></td><td>${a.act}</td><td><b>${a.costWord}</b></td><td>${a.gain}</td><td>${a.back}</td><td>${a.bad}</td></tr>`).join('');
  t.querySelectorAll('td b').forEach(b => { let z = 1; b.style.whiteSpace = 'nowrap'; const box = getComputedStyle(b.parentNode), room = b.parentNode.clientWidth - parseFloat(box.paddingLeft) - parseFloat(box.paddingRight); const line = document.createRange(); line.selectNodeContents(b); const long = () => line.getBoundingClientRect().width > room + 1; while (z > 0.7 && long()) b.style.fontSize = `${z -= 0.05}em`; if (long()) b.style.whiteSpace = ''; });      // 이름과 비용은 한 줄에 들어가게 줄인다
  /* 표가 짧으면 줄 사이를 넓혀 일정 바로 위까지 채운다 */
  const stage = t.closest('.slide').clientHeight, room = stage * 0.6, rows = t.rows.length - 1, high = t.offsetHeight; t.style.setProperty('--gap', high && rows > 0 ? `${Math.max(1.15, Math.min(2.6, 1.15 + (room - high) / rows / 2 / stage * 100)).toFixed(2)}cqh` : '');
});
draw('a-dates', [D.dates], g => {
  const day = s => Date.parse(s + 'T00:00:00Z') / 864e5, on = D.dates.list.map(d => day(d.day)), a = Math.min(...on, D.dates.from ? day(D.dates.from) : 1e9), z = Math.max(...on, D.dates.to ? day(D.dates.to) : 0), quay = 806; let last = -1e3, low = false;
  block(g, 0, quay, 1600, 94, 'sea'); block(g, 80, quay, 1440, 8, 'ink');
  D.dates.list.forEach(d => { const x = 100 + 1400 * (day(d.day) - a) / (z - a || 1), end = x > 1400 ? 'end' : 'start', tx = end === 'end' ? x + 20 : x - 20; low = x - last < (KOREAN || end === 'start' ? 130 : 240) && !low; last = x; const y = quay - (low ? 100 : 52); add(g, 'path', { d: `M${x - 20} ${quay - 18}H${x + 20}L${x + 12} ${quay - 2}H${x - 12}Z`, fill: d.key ? 'var(--mark)' : 'var(--load)' }); if (low) rule(g, x, quay - 18, x, y + 28, 'thin', 2); put(g, tx, y, dayOf(d.day), 20, 800, d.key ? 'mark' : 'ink', end); put(g, tx, y + 23, d.name, 20, 600, 'ink', end); });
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


