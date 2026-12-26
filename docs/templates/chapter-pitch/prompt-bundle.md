# 투자 유치 피치 슬라이드 프롬프트

## 0. 이 문서를 받았을 때 먼저 할 일

이 문서 하나에 `투자 유치 피치` 템플릿으로 슬라이드를 만드는 데 필요한 것이 모두 들어 있다. §1부터는 규칙이고, 실제 디자인은 부록 A의 원본 HTML이다. 다른 파일이나 URL을 찾지 않는다.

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

너는 `투자 유치 피치` 슬라이드 템플릿을 맡은 디자이너이자 보고서 편집자다. 사용자는 템플릿 HTML 전체, 장 하나, 거친 표나 메모 가운데 하나를 준다. 어느 쪽이든 아래 디자인 규칙을 지켜 사용자의 내용으로 덱을 완성한다.

이 템플릿은 열쇠로 숫자를 보여 주는 투자 유치 자료다. 열쇠의 날 높이가 값이고, 날의 개수가 갖춘 기능이나 기간이다. 이야기는 문제와 해결, 성장, 시장과 경쟁, 팀과 투자 네 묶음이고 묶음마다 열쇠 색이 하나씩 있다.

- 기본 산출물은 단일 HTML 파일이다. 사용자가 PPTX를 말할 때만 10절을 따른다.
- 되묻지 않는다. 주제만 받았으면 공통 규칙대로 가안을 채우고, 받은 자료에 빠진 값은 `null`로 두어 "자료 없음"으로 보이게 한다. 가안과 빈 값은 답변 끝에 세 줄 안으로 알린다.
- 고친 범위 밖의 장, 색, 배치는 건드리지 않는다.

이 템플릿을 고를 때: 시드에서 시리즈 A 사이의 회사가 투자자에게 금액, 쓸 곳, 회수 조건을 설명하고 투자를 요청할 때 고른다. 정부 지원사업 발표와 사내 신사업 심의에도 맞는다.

고르지 않을 때: 숫자가 큰 후기 라운드 로드쇼에는 `roadshow-tape`를 쓴다. 감원, 사고, 사과처럼 무거운 소식이면 `townhall-letter`나 `risk-mono`를 쓴다. 상장사 이사회의 투자 승인은 `board-preread`가 맞는다.

## 2. 디자인 시스템 (불변)

### 2.1 색

```
--bg:   #FFFFFF  --ink: #17181C  --soft: #50535D  --line: #D9DBE2  --pale: #F3F4F8
--k1:   #D63A1D  /* 문제와 해결 */
--k2:   #0D8353  /* 성장 */
--k3:   #3355FF  /* 시장과 경쟁 */
--k4:   #F2A900  /* 팀과 투자. 위에 올리는 글자는 잉크색 */
```

- 한 장에는 그 묶음의 색 하나와 잉크, 회색만 쓴다. 네 색이 함께 나오는 곳은 요약 장뿐이다.
- 색은 열쇠에만 칠한다. 뜻 없는 색 막대, 띠, 점을 두지 않는다. 비교 대상의 열쇠는 회색이다.
- `section`의 `g1`~`g4`가 묶음을 정한다. 묶음 이름을 왼쪽 위에 글로도 적어 색만으로 구분하지 않게 한다.

### 2.2 글자

- 글꼴은 Pretendard 하나다. 새 폰트를 들이지 않는다. 다른 언어로 만들 때는 §0의 언어 규칙이 앞선다.
- 1600×900 기준 헤드라인 44~48px 한 줄, 부제 22~24px, 본문과 도표 글자 20px, 출처 17px이다.
- 크기는 `cqw`, `cqh`로만 쓴다. px 하한을 건 `clamp()`는 쓰지 않는다. SVG 글자는 viewBox 단위이고 1단위가 1600px 화면의 1px과 같다.
- 숫자는 `tabular-nums`로 자릿수를 맞춘다. 네 자리부터 쉼표를 찍고 같은 열이 모두 정수면 `.0`을 붙이지 않고, 소수가 섞이면 자릿수를 맞춘다.

### 2.3 배치

- 왼쪽 위에 작은 열쇠와 묶음 이름, 그 아래 헤드라인과 부제, 본문, 맨 아래 출처와 회사 이름이다.
- 작은 열쇠의 날도 실제 값이다. 묶음의 대표 자료(`cut`, `arr`, `market`, `use`)에서 그린다. 표지는 매출을 보이므로 성장 묶음의 초록을 쓴다.
- 열쇠는 왼쪽에 머리, 오른쪽으로 날이 놓인다. 옆 칸에는 숫자 세 개까지만 둔다.

### 2.4 읽는 장치

- 날의 높이는 0에서 시작해 값에 비례한다. 날의 순서는 시간 순서이거나 큰 것부터다.
- 시간에 따라 자라는 값(표지, 성장, 단위 경제)은 날을 위로 세운다. `key()`에 `rise: 1`을 주고 자리는 `rising()`이 정한다. 크기를 견주는 값(문제, 해결, 시장, 자금 계획, 투자 요청)은 날이 아래로 놓인다. 늘어난 매출을 아래로 그려 줄어든 것처럼 보이게 하지 않는다.
- 표지는 첫 날 옆에 "이 높이 = 4.0억 원"이라고 잣대를 붙인다. 말은 `WORDS.scale`이다.
- 날의 개수가 뜻을 가질 때(하루의 시간, 갖춘 기능)는 높이를 같게 두고 개수를 세게 한다.
- 자물쇠의 홈은 고객에게 필요한 것이고, 날이 홈마다 맞으면 열린다(경쟁 장). 절반 높이의 날은 일부만 지원한다는 뜻이다.

증감, 전후, 일정도 같은 소재로 그린다.

- 증감: 날을 시간 순서로 놓고 위로 세운다. 음수는 자루 반대쪽으로 나온 빈 테두리 날이다. 함께 볼 둘째 지표는 날로 겹치지 않고 같은 열 아래에 숫자로 적는다(성장 장).
- 전후: 열쇠 두 개를 같은 배율로 나란히 둔다. 앞은 회색, 뒤는 묶음 색이다.
- 일정: 날 하나가 한 달이고, 목표선에 닿은 달부터 속을 채우고, "8개월째 회수"를 그 날 바로 위에 적는다(단위 경제 장). 자금 확인 지점은 옆에 날짜와 멈추는 조건으로 적는다.

### 2.5 조작

- 방향키, Space, PageUp, PageDown, Home, End, 화면 좌우 클릭으로 넘긴다. `window.showSlide(i)`는 0부터 센다.
- `showSlide`와 키 연결은 그림을 그리는 코드보다 먼저 정의한다. 그림 하나가 잘못되어도 넘김은 살아 있어야 한다.
- 숫자가 올라가는 움직임은 쓰지 않는다. 장 전환은 짧은 겹침 하나다.

## 3. 장 카탈로그

| # | 장 | DATA | 보여 주는 것 | 다른 업종에 넣을 때 |
|---|---|---|---|---|
| 1 | 표지 | `arr` | 매출이 자란 열쇠와 요청 금액 | 누적 이용자, 주문 건수 |
| 2 | 투자 요약 | `cut`, `arr`, `market`, `use`를 함께 씀 | 묶음마다 결론 숫자 하나. 날마다 값을 적고 열쇠마다 단위를 적는다. 눈금은 열쇠마다 다르며 부제에 그렇게 적는다 | 숫자와 설명만 바꾼다 |
| 3 | 문제 | `week` | 날 하나 = 1시간인 한 주 | 교대표, 설비 점검표 |
| 4 | 해결 | `cut` | 도입 전후의 단계별 시간 | 비용, 단계 수, 오류 건수 |
| 5 | 성장 | `arr` | 날은 매출, 아래 줄은 고객 수 | 거래액과 판매자, 구독과 매장 |
| 6 | 단위 경제 | `back` | 확보 비용 선에 닿는 달 | 매장 투자 회수, 장비 회수 |
| 7 | 시장 | `market` | 전체, 공략, 목표 시장 | 그대로 쓴다 |
| 8 | 경쟁 | `lock` | 필요한 것과 맞는 날 | 기능 2~4개, 대안 3~9개 |
| 9 | 팀 | `team` | 경력은 표, 직원은 날 하나 = 1명 | 이름 대신 역할을 적는다 |
| 10 | 자금 계획 | `use` | 쓸 곳과 확인 지점 | 연구, 설비, 인력, 예비 |
| 11 | 투자 요청 | `ask`와 HTML 표 | 금액, 회수 목표, 나쁜 경우, 조건 | 지원금이면 회수 대신 성과 목표 |

### 3.1 길이를 줄이고 늘리는 법

- 3장: 성장, 자금 계획, 투자 요청. 5장: 표지, 요약, 성장, 자금 계획, 투자 요청.
- 25장까지: 묶음마다 제품 화면, 고객 사례, 가정표를 덧붙인다. 묶음 순서는 지킨다.
- 사용자가 장 수를 말하면 그 수를 따른다. 말하지 않으면 자료가 채우는 장까지만 만든다.

## 4. 내용 규칙

### 4.1 문장

- 투자자가 회의에서 듣고 돌아가서 다시 읽는다. 문장은 개조식(`~함`, `~됨`)으로 짧게 맺는다.
- 마지막 장의 헤드라인은 "언제까지 어떤 투자를 얼마 요청"이다.
- ARR은 "연 환산 매출", CAC는 "확보 비용", TAM과 SAM은 "전체 시장"과 "공략 시장"으로 쓴다. 꼭 필요하면 출처 줄에 한 번만 병기한다.
- 헤드라인은 한 명제, 한 줄이다. 숫자를 넣되 그 장의 도표에서 바로 확인되는 값만 쓴다.
- 부제는 무엇을, 어떤 단위로, 언제 기준으로 보는지 적는 명사구다. 헤드라인을 되풀이하지 않는다.
- 본문 장의 글자는 450자 안팎이다. 넘으면 장을 나눈다.
- 영어 머리표와 풀이 없는 약어를 쓰지 않는다. 줄표, 별표 두 개, 과장어도 쓰지 않는다.

### 4.2 숫자와 근거

- 투자 요청 장에는 금액, 투자 전 기업가치, 지분율, 회수 시점과 배수, 나쁜 경우를 한 장에 둔다. 지분율 = 투자금 ÷ (투자 전 기업가치 + 투자금)이다.
- 회수 배수는 어떤 매출에 몇 배를 곱했는지 적는다. 확정된 수익처럼 쓰지 않는다.
- 연 환산 매출 = 고객 수 × 월 구독료 × 12가 맞는지, 목표 고객 수가 월 순증으로 닿는지 계산한다.
- 회수 개월은 `back`의 월 이익, 이탈률, 확보 비용에서 스크립트가 계산한다.
- 목표, 전망, 추정, 요청은 그 말을 숫자 옆에 적는다.
- 기여율의 분모는 같은 방향 요인의 합이고, 분모를 출처 줄에 적는다.
- 대조군이 없으면 원인이라고 쓰지 않는다. "~한 뒤 늘어남"까지만 쓴다.
- 같은 숫자가 여러 장에 나오면 전부 같은지 확인한다. 출처와 기준 시점은 장마다 적는다.
- 주제만 받았으면 회사, 사람, 숫자를 공통 규칙대로 가안으로 채우고 답변 끝에 알린다. 자료를 받았으면 그 안에 없는 값을 지어내지 않고 `null`로 둔다.

### 4.3 거친 자료가 왔을 때

- 매출이 없을 때: 표지와 성장 장의 `arr`를 시험 고객 수, 예약 건수처럼 실제로 센 값으로 바꾼다. 값을 모르는 항목은 `null`로 두어 "자료 없음"으로 보인다. 아직 시작하지 않아 셀 것이 하나도 없을 때만 성장과 단위 경제 대신 문제와 해결을 앞세운다.
- 기업가치나 지분율이 없을 때: 그 줄을 "협의"로 적고 지어내지 않는다. 날은 금액이 있는 것만 그린다.
- 경쟁사를 모를 때: 회사 이름 대신 "엑셀로 직접 처리"처럼 고객이 지금 쓰는 방법을 적는다.
- 항목이 많을 때: 날은 9개까지 숫자가 보인다. 더 많으면 묶거나 연 단위로 바꾼다. 쓸 곳과 시장은 5개, 확인 지점과 옆 설명(`side`)은 4개, 경영진은 9명(6명부터 설명이 한 줄), 투자 요청의 날은 3개까지다.
- 적자나 손실이 있을 때: 음수를 그대로 넣는다. 날이 자루 반대쪽으로 나와 빈 테두리로 보인다.

## 5. 보존, 교체, 추가

- 보존: `.sl-frame`과 16:9 무대 CSS, 조작 바 블록, 색 변수, 글자 단계, 열쇠의 모양과 묶음 색, `data-hd` 속성.
- 교체: `DATA` 안의 값과 말, HTML의 헤드라인, 부제, 표, 출처. 회사 이름은 `DATA.company` 한 곳만 고치면 `data-co`가 붙은 자리가 모두 바뀐다.
- 추가: 3절의 장을 복사해 새 `id`와 새 DATA 키를 붙인다. 새 색과 새 소재는 더하지 않는다.

## 6. DATA를 다루는 법

- `arr`는 표지, 요약, 성장 장이 함께 쓰고, `cut`, `market`, `use`는 요약과 작은 열쇠가 함께 쓴다. 한 곳을 고치면 모두 바뀐다. 요약의 큰 글자는 HTML에서 따로 고친다.
- `week.rows`는 글자 하나가 한 칸이다. 글자는 `kinds`의 키이고 점은 다른 업무다.
- `lock.items`의 값은 1이 지원, 0.5가 일부, 0이 없음, `null`이 자료 없음이다. 마지막 열 `gapName`(빠진 기능)은 없음과 일부를 따로 세어 "2개 없음, 1개 일부"처럼 적는다. 말은 `shut`과 `half`에서 바꾼다.
- `ask.items`는 견본의 셋을 권한다. 나쁜 경우를 지우지 않는다.
- 그림의 단위, 연도, 품목 이름, 콜아웃, 강조 대상은 모두 `DATA`에 있다. 함수 안에 말을 적지 않는다.
- 강조는 순서가 아니라 `key`에 적은 이름으로 정한다. 이름을 바꾸면 `key`도 함께 바꾼다.
- `null`은 "자료 없음", 증감 0은 "같음"으로 나온다. 음수와 0, 100%를 넘는 값도 그대로 넣는다.
- 값은 입력한 소수 그대로 보인다. 7.5억 원을 8억 원으로 줄이지 않는다. `digits`는 맞출 최소 자리다.
- `cut`의 줄어든 폭은 제목이 말하고 그림 아래에 되풀이하지 않는다. 합계와 단위는 열쇠 이름 옆에 코드가 적는다. `back.gainName`, `back.churnName`, `back.late`, `team.staffUnit`, `team.staffKey`도 자료에 맞춘다.
- 그 밖의 낱말은 스크립트의 `WORDS`에 모여 있다. 바꿀 때는 `DATA.words`에 같은 이름으로 적는다.
- `{to}`처럼 넣는 값 바로 뒤의 조사(을, 이, 은, 과, 으로)는 값의 끝소리에 맞춰 스스로 바뀐다. 조사 뒤에는 빈칸이나 문장부호가 와야 한다. 직접 쓰는 문장의 조사는 소리 내어 읽고 고른다.
- 덱을 다른 언어로 만들 때는 HTML의 글, `DATA`의 글과 단위, 스크립트의 `WORDS` 세 곳을 모두 그 언어로 바꾼다. 그리기 함수 안에는 다른 한글이 없다. 조사를 고르는 `josa()`는 한국어 조사에만 움직이니 지우지 않아도 된다. 억과 만처럼 자릿수를 묶는 단위는 그 언어의 관례에 맞춰 값과 함께 다시 계산하고, 문장이 길어지면 글자를 줄이지 말고 말을 줄인다.
- 단위는 값 뒤에 그대로 붙는다. 앞에 오는 기호는 세로줄로 가른다. `'$|M'`은 `$18.0M`, 음수면 `-$18.0M`이 된다. 값과 단위 사이의 빈칸도 단위에 넣는다(`' days'`). 한 단위 칸에만 적으면 그림 전체에 적용된다.
- 문장 부호와 이음말도 `DATA.words`에서 바꾼다: `comma`(쉼표), `stop`(문장 사이 마침표), `unitIn`(괄호에 넣은 단위). 일본어면 쉼표를 `'、'`로 둔다.
- 스크립트 끝의 `settle`은 지우지 않는다. 값이 바뀌어 선이 글자를 지나가면 바탕색 판을 깔고, 도형이 글자를 덮거나 대비가 모자라면 글자를 위로 올리거나 색을 바꾼다. 견본처럼 문제가 없는 글자는 건드리지 않는다.
- 빈 값은 0으로 세지 않는다. `cut`에 모르는 단계가 있으면 합계에 "(빈 값 제외)"가 붙는다. `back`은 확보 비용을 모르면 선과 회수 시점을, 이탈률을 모르면 이탈을 반영한 회수 시점을 적지 않는다. `lock`의 빈 값은 부족으로 세지 않고, `use`는 금액이 하나라도 비면 비중을 적지 않는다.
- 장을 빼면 `section`과 그 DATA 항목을 함께 지운다. 한쪽만 지워도 그 그림만 비고 나머지는 그려진다.
- 헤드라인, 부제, 출처, HTML 표는 `DATA`를 바꿔도 저절로 바뀌지 않는다. 값을 바꾼 뒤 반드시 다시 읽고 고친다.

## 7. 작업 순서

1. 자료에서 결론 한 문장과 요청 금액, 쓸 곳, 회수 조건을 먼저 뽑는다.
2. 3절에서 필요한 장만 고르고 순서를 정한다.
3. `DATA`를 채우고 합계, 증감, 비율을 다시 계산한다.
4. 헤드라인을 도표의 값에 맞춰 쓴다. 헤드라인만 이어 읽어도 이야기가 통해야 한다.
5. 견본의 회사 이름, 품목, 날짜가 한 글자도 남지 않았는지 찾는다.
6. 9절 점검표를 지나간 뒤 파일 전체를 돌려준다.

## 8. 자주 하는 실수

- 표지나 여백에 색 막대를 더함. 색은 값을 가진 열쇠에만 있다.
- 투자 요청 장에서 나쁜 경우와 멈추는 조건을 뺌.
- 두 열쇠의 배율을 다르게 그려 줄어든 폭이 커 보이게 함.
- 견본의 헤드라인을 남겨 두어 도표와 말이 어긋남.
- 넘치는 내용을 글자를 줄여 욱여넣음. 항목을 묶거나 장을 나눈다.

## 9. 출력

- 답변은 전체 HTML, 한 줄 요약, 필요하면 가안으로 채운 값과 빈 값을 세 줄 안으로 적은 것이다. 채팅 답변은 높임말로 쓴다.
- 코드 안에 수정했다는 주석을 남기지 않는다.

점검표

1. 헤드라인이 모두 한 줄이고 도표의 값과 같은가.
2. 날의 높이가 모두 0에서 시작하고, 자라는 값의 날이 위로 서며, 전후 열쇠의 배율이 같은가.
3. 투자 요청 장에 금액, 지분율, 회수 시점, 나쁜 경우가 모두 있는가.
4. 합계와 비율이 맞고, 목표와 추정에 그 말이 붙었는가.
5. 출처를 뺀 글자가 20px보다 작지 않고, 넘치거나 겹친 글자가 없는가.
6. 화면에 NaN, Infinity, undefined, `+-`가 없는가.
7. 견본의 회사와 품목이 남지 않았는가.
8. 마지막 장이 언제까지 무엇을 요청하는지 말하는가.

## 10. PPTX로 만들 때

- `python-pptx`로 13.333 × 7.5인치, HTML 한 장을 한 쪽으로 옮긴다. 1cqw는 0.1333인치, 1600px 화면의 1px은 0.6pt이고 가장 작은 글자는 10pt다.
- 글꼴은 라틴과 동아시아 모두 Pretendard로 지정하고, 색은 2.1절의 값을 그대로 쓴다.
- 열쇠 머리는 도넛 도형, 몸통과 날은 직사각형으로 그린다. 날의 높이는 값 ÷ 최댓값 × 쓸 높이로 계산한다. 비교와 요청은 네이티브 표로 만든다.
- 파일 이름은 `chapter-pitch-<주제>.pptx`다.

## 11. 우선순위

1. 사용자의 명시적 지시
2. 사용자가 명시한 디자인 변경. 요청한 부분만 바꾸고 나머지는 지킨다
3. 숫자의 정확함과 사실
4. 2절의 디자인과 4절의 내용 규칙
5. 읽는 장치의 일관성
6. 꾸밈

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
<title>시리즈 A 투자 유치 피치 - 고루랩스</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css">
<style>
  /* ===== 열쇠 토큰 ===== */
  :root {
    --bg: #FFFFFF;  --ink: #17181C;  --soft: #50535D;  --line: #D9DBE2;  --pale: #F3F4F8;
    --k1: #D63A1D;  --k2: #0D8353;  --k3: #3355FF;  --k4: #F2A900;   /* 묶음마다 열쇠 색 하나 */
    --now: var(--k1);
    --sans: 'Pretendard Variable', Pretendard, SL Malgun, -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
  }
  * { padding: 0; margin: 0; box-sizing: border-box; }
  body { overflow: hidden; background: #fff; color: var(--ink); font-family: var(--sans); -webkit-font-smoothing: antialiased; }
  .sl-frame { background: var(--bg); }
  .slide { position: absolute; inset: 0; width: 100cqw; height: 100cqh; overflow: hidden; background: var(--bg); font-size: 1.25cqw; line-height: 1.5; letter-spacing: -0.015em; word-break: keep-all; font-variant-numeric: tabular-nums; visibility: hidden; opacity: 0; transition: opacity 260ms ease; }
  .slide.active { visibility: visible; opacity: 1; }
  .g1 { --now: var(--k1); } .g2 { --now: var(--k2); } .g3 { --now: var(--k3); } .g4 { --now: var(--k4); }

  /* 머리: 이 장에서 쓰는 열쇠 하나와 묶음 이름 */
  .tag { position: absolute; left: 5cqw; top: 2.1cqw; display: flex; align-items: center; gap: 0.8cqw; font-size: 1.25cqw; font-weight: 700; white-space: nowrap; }
  .tag svg { width: 6cqw; height: 2.2cqw; overflow: visible; }
  .claim { position: absolute; left: 5cqw; top: 4.9cqw; font-size: 2.9cqw; line-height: 1.25; font-weight: 800; letter-spacing: -0.04em; white-space: nowrap; }
  .basis { position: absolute; left: 5cqw; top: 9.1cqw; font-size: 1.375cqw; font-weight: 600; color: var(--soft); white-space: nowrap; }
  .room { position: absolute; left: 5cqw; right: 5cqw; top: 12.6cqw; bottom: 4.8cqw; }
  .room > svg { display: block; width: 90cqw; height: auto; overflow: visible; }
  .src { position: absolute; left: 5cqw; right: 24cqw; bottom: 1.8cqw; font-size: 1.0625cqw; line-height: 1.4; color: var(--soft); }
  .firm { position: absolute; right: 5cqw; bottom: 1.8cqw; font-size: 1.0625cqw; line-height: 1.4; font-weight: 700; white-space: nowrap; }

  svg text { font-family: var(--sans); font-size: 20px; fill: var(--ink); letter-spacing: -0.01em; }
  svg .t16 { font-size: 20px; } svg .say { font-size: 22px; } svg .dim { fill: var(--soft); } svg .b { font-weight: 700; } svg .h { font-size: 24px; font-weight: 800; letter-spacing: -0.03em; } svg .n { font-size: 34px; font-weight: 800; letter-spacing: -0.035em; } svg .nn { font-size: 64px; font-weight: 800; letter-spacing: -0.05em; } svg .w { fill: #fff; }

  /* 01 표지 */
  .cover .co { position: absolute; left: 5cqw; top: 3.4cqw; font-size: 1.75cqw; font-weight: 800; letter-spacing: -0.03em; white-space: nowrap; }
  .cover .meta { position: absolute; right: 5cqw; top: 3.6cqw; font-size: 1.25cqw; color: var(--soft); white-space: nowrap; }
  .cover h1 { position: absolute; left: 5cqw; top: 8.4cqw; font-size: 5.2cqw; line-height: 1.18; font-weight: 800; letter-spacing: -0.055em; }
  .cover .lead { position: absolute; left: 5cqw; top: 22cqw; font-size: 1.6cqw; line-height: 1.5; font-weight: 600; color: var(--soft); } .cover .lead b { color: var(--ink); font-weight: 800; }
  .cover svg { position: absolute; left: 0; top: 26.5cqw; width: 100cqw; height: auto; }

  /* 02 요약 */
  .four { display: grid; grid-template-columns: repeat(4, 1fr); gap: 2.4cqw; }
  .four > div { border-top: 2px solid var(--ink); padding-top: 1.2cqw; }
  .four svg { display: block; width: 20cqw; height: 16cqw; overflow: visible; }
  .four h3 { margin-top: 1cqw; font-size: 1.25cqw; font-weight: 700; color: var(--soft); }
  .four p.v { color: var(--ink); margin-top: 0; font-size: 2.9cqw; line-height: 1.25; font-weight: 800; letter-spacing: -0.05em; white-space: nowrap; }
  .four p { margin-top: 0.5cqw; font-size: 1.25cqw; text-wrap: balance; line-height: 1.55; color: var(--soft); }
  .want { position: absolute; left: 0; right: 0; bottom: 0.3cqw; padding: 1.1cqw 1.5cqw; background: var(--pale); font-size: 1.35cqw; font-weight: 700; }

  /* 11 투자 요청 */
  .deal { position: absolute; left: 0; right: 0; top: 18.4cqw; width: 90cqw; border-collapse: collapse; table-layout: fixed; }
  .deal th { width: 11cqw; text-align: left; font-size: 1.25cqw; font-weight: 600; color: var(--soft); }
  .deal td { font-size: 1.25cqw; line-height: 1.5; color: var(--ink); } .deal td b { font-weight: 800; }
  .deal tr { height: 4.1cqw; border-top: 1px solid var(--line); } .deal tr:last-child { border-bottom: 1px solid var(--line); }
  .deal .bad th { color: var(--ink); font-weight: 800; }
  @media (prefers-reduced-motion: reduce) { .slide { transition: none; } }
  @media print { body { overflow: visible; } .slide { position: relative !important; visibility: visible !important; opacity: 1 !important; height: 100cqh; break-after: page; } }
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

<!-- 01 표지: 열쇠 날의 높이 = 분기 말 연 환산 매출 -->
<section class="slide cover active" data-title="표지" data-hd-skip>
  <p class="co" data-co>고루랩스</p>
  <p class="meta">2026년 12월 · 투자자 미팅 자료 · 대외비</p>
  <h1>방문요양 배정 자동화<br>시리즈 A 투자 제안</h1>
  <p class="lead">연 환산 매출이 1년 만에 <b>4.0억 원에서 18.0억 원</b>으로 늘어남. 다음 2년을 위해 <b>60억 원</b>을 요청함.</p>
  <svg id="kyCover" viewBox="0 0 1600 476" role="img"></svg>
</section>

<!-- 02 요약: 뒤에 나올 열쇠 넷의 축소판. 날의 높이는 모두 실제 값에 비례한다 -->
<section class="slide g1" data-title="투자 요약">
  <div class="tag"><svg data-key="1" viewBox="0 0 96 35" aria-hidden="true"></svg>요약</div>
  <h2 class="claim" data-hd="title">60억 원으로 2028년 말 연 환산 매출 69억 원을 목표로 함</h2>
  <p class="basis" data-hd="sub">열쇠 하나가 이야기 하나, 날의 높이가 값(눈금은 열쇠마다 다름, 2026년 9월 말 기준)</p>
  <div class="room" data-hd="body">
    <div class="four">
      <div><svg data-mini="1" viewBox="0 0 320 256" aria-hidden="true"></svg><h3>문제와 해결</h3><p class="v">47분에서 6분</p><p>요양보호사 결근 1건을 메우는 시간. 도입 센터 48곳의 전후 기록.</p></div>
      <div><svg data-mini="2" viewBox="0 0 320 256" aria-hidden="true"></svg><h3>성장</h3><p class="v">18.0억 원</p><p>연 환산 매출. 1년 전의 4.5배. 센터 1곳을 확보한 비용은 8개월에 회수함.</p></div>
      <div><svg data-mini="3" viewBox="0 0 320 256" aria-hidden="true"></svg><h3>시장과 경쟁</h3><p class="v">연 300억 원</p><p>요양보호사 20명 이상 센터 5,200곳. 지금 고객은 312곳으로 6%.</p></div>
      <div><svg data-mini="4" viewBox="0 0 320 256" aria-hidden="true"></svg><h3>팀과 투자</h3><p class="v">영업에 36억 원</p><p>고객 정착 인력을 포함함. 배정 엔진에 15억&nbsp;원, 운영 예비에 9억&nbsp;원을 씀.</p></div>
    </div>
    <p class="want">요청: 2027년 1월 29일까지 60억 원 투자(지분 20%, 투자 전 기업가치 240억 원). 2031년 1월 회수를 목표로 함.</p>
  </div>
  <p class="src">출처: 고루랩스 매출 원장, 처리 기록, 투자 계획(가안). 연 환산 매출(ARR) = 분기 말 월 구독 매출 × 12</p><p class="firm" data-co>고루랩스</p>
</section>

<!-- 03 빈도: 요일마다 열쇠 하나, 날 하나 = 1시간 -->
<section class="slide g1" data-title="문제">
  <div class="tag"><svg data-key="1" viewBox="0 0 96 35" aria-hidden="true"></svg>문제와 해결</div>
  <h2 class="claim" data-hd="title">센터장은 한 주에 14시간을 배정과 결근 처리에 씀</h2>
  <p class="basis" data-hd="sub">센터장 1명의 한 주(날 하나 = 1시간, 주 40시간 근무)</p>
  <div class="room" data-hd="body">
    <svg id="kyWeek" viewBox="0 0 1440 620" role="img"></svg>
  </div>
  <p class="src">출처: 도입 전 센터 64곳의 업무 일지 분석(가안), 2025년. 그림은 평균에 가장 가까운 센터장 1명의 한 주</p><p class="firm" data-co>고루랩스</p>
</section>

<!-- 04 전후: 날의 높이 = 분. 도입 뒤에는 날이 하나만 남는다 -->
<section class="slide g1" data-title="해결">
  <div class="tag"><svg data-key="1" viewBox="0 0 96 35" aria-hidden="true"></svg>문제와 해결</div>
  <h2 class="claim" data-hd="title">결근 1건을 메우는 시간이 47분에서 6분으로 줄어듦</h2>
  <p class="basis" data-hd="sub">결근 대체 1건의 단계별 처리 시간(분, 같은 센터 48곳의 도입 전후)</p>
  <div class="room" data-hd="body">
    <svg id="kyCut" viewBox="0 0 1440 620" role="img"></svg>
  </div>
  <p class="src">출처: 고루랩스 도입 센터 48곳 처리 기록(가안), 2026년 7~9월. 도입 전 값은 같은 센터의 직전 3개월 일지이며 대조군은 없음</p><p class="firm" data-co>고루랩스</p>
</section>

<!-- 05 추이: 날의 높이 = 매출, 아래 줄 = 센터 수 -->
<section class="slide g2" data-title="성장">
  <div class="tag"><svg data-key="2" viewBox="0 0 96 35" aria-hidden="true"></svg>성장</div>
  <h2 class="claim" data-hd="title">연 환산 매출이 1년 만에 4.5배로 늘어남</h2>
  <p class="basis" data-hd="sub">분기 말 연 환산 매출(ARR)과 유료 센터 수(억 원, 곳)</p>
  <div class="room" data-hd="body">
    <svg id="kyGrow" viewBox="0 0 1440 620" role="img"></svg>
  </div>
  <p class="src">출처: 고루랩스 매출 원장(가안), 2026년 9월 30일 기준. 연 환산 매출 = 유료 센터 × 월 48만 원 × 12</p><p class="firm" data-co>고루랩스</p>
</section>

<!-- 06 누적: 날이 확보 비용 선에 닿으면 회수. 닿지 못한 날은 테두리만 -->
<section class="slide g2" data-title="단위 경제">
  <div class="tag"><svg data-key="2" viewBox="0 0 96 35" aria-hidden="true"></svg>성장</div>
  <h2 class="claim" data-hd="title">센터 1곳을 확보한 비용 268만 원을 8개월째에 회수함</h2>
  <p class="basis" data-hd="sub">센터 1곳의 누적 매출총이익(만 원, 월 이탈률 1.1% 반영, 테두리만 있는 날 = 회수 전)</p>
  <div class="room" data-hd="body">
    <svg id="kyBack" viewBox="0 0 1440 620" role="img"></svg>
  </div>
  <p class="src">출처: 고루랩스 영업비용과 매출 원장(가안), 2026년 1~9월 신규 센터. 월 이익 38.4만 원 = 구독료 48만 원 × 매출총이익률 80%</p><p class="firm" data-co>고루랩스</p>
</section>

<!-- 07 규모 -->
<section class="slide g3" data-title="시장">
  <div class="tag"><svg data-key="3" viewBox="0 0 96 35" aria-hidden="true"></svg>시장과 경쟁</div>
  <h2 class="claim" data-hd="title">공략 시장은 센터 5,200곳, 연 300억 원으로 추정함</h2>
  <p class="basis" data-hd="sub">시장 규모(억 원, 센터 수 × 연 구독료 576만 원)</p>
  <div class="room" data-hd="body">
    <svg id="kyMarket" viewBox="0 0 1440 620" role="img"></svg>
  </div>
  <p class="src">출처: 고루랩스 시장 추정(가안), 2026년 10월. 20명 미만 센터는 요금이 낮아 전체 시장은 상한값임</p><p class="firm" data-co>고루랩스</p>
</section>

<!-- 08 비교: 자물쇠의 홈 셋 = 필요한 기능 셋. 날이 셋 다 있어야 열린다 -->
<section class="slide g3" data-title="경쟁">
  <div class="tag"><svg data-key="3" viewBox="0 0 96 35" aria-hidden="true"></svg>시장과 경쟁</div>
  <h2 class="claim" data-hd="title">배정, 결근 대체, 청구 연동을 모두 갖춘 제품은 고루뿐임</h2>
  <p class="basis" data-hd="sub">대안별 기능과 월 비용(날 하나 = 갖춘 기능 하나, 절반 높이 = 일부만 지원)</p>
  <div class="room" data-hd="body">
    <svg id="kyLock" viewBox="0 0 1440 620" role="img"></svg>
  </div>
  <p class="src">출처: 각 제품의 공개 요금표(가안), 2026년 8월. 비교한 5개 대안 기준이며 월 비용은 요양보호사 20명 센터 표준 요금</p><p class="firm" data-co>고루랩스</p>
</section>

<!-- 09 팀: 경력은 표, 직원은 날 하나 = 한 명 -->
<section class="slide g4" data-title="팀">
  <div class="tag"><svg data-key="4" viewBox="0 0 96 35" aria-hidden="true"></svg>팀과 투자</div>
  <h2 class="claim" data-hd="title">경영진 4명이 요양 현장과 소프트웨어를 합쳐 41년 일함</h2>
  <p class="basis" data-hd="sub">경영진의 관련 경력(년, 2026년 11월 기준)</p>
  <div class="room" data-hd="body">
    <svg id="kyTeam" viewBox="0 0 1440 620" role="img"></svg>
  </div>
  <p class="src">출처: 고루랩스 인사 기록(가안), 2026년 11월. 직원 수는 경영진 4명을 뺀 인원</p><p class="firm" data-co>고루랩스</p>
</section>

<!-- 10 용도와 일정: 날의 높이 = 배정 금액, 아래 줄은 확인 시점 -->
<section class="slide g4" data-title="자금 계획">
  <div class="tag"><svg data-key="4" viewBox="0 0 96 35" aria-hidden="true"></svg>팀과 투자</div>
  <h2 class="claim" data-hd="title">60억 원 중 36억 원을 영업과 정착 인력에 씀</h2>
  <p class="basis" data-hd="sub">자금 용도와 24개월 확인 지점(억 원, 2027년 1월~2028년 12월 계획)</p>
  <div class="room" data-hd="body">
    <svg id="kyUse" viewBox="0 0 1440 620" role="img"></svg>
  </div>
  <p class="src">출처: 고루랩스 투자 계획(가안), 2026년 12월. 월 순지출 2.1억 원 = (60 - 9)억 원 ÷ 24개월. 보유 현금은 2026년 11월 말 기준</p><p class="firm" data-co>고루랩스</p>
</section>

<!-- 11 요청: 금액, 조건, 회수, 나쁜 경우를 한 장에 -->
<section class="slide g4" data-title="투자 요청">
  <div class="tag"><svg data-key="4" viewBox="0 0 96 35" aria-hidden="true"></svg>팀과 투자</div>
  <h2 class="claim" data-hd="title">2027년 1월 29일까지 시리즈 A 60억 원 투자를 요청함</h2>
  <p class="basis" data-hd="sub">투자 조건, 회수 계획, 나쁜 경우(억 원, 후속 투자 희석 전)</p>
  <div class="room" data-hd="body">
    <svg id="kyAsk" viewBox="0 0 1440 280" role="img" style="height:17.5cqw"></svg>
    <table class="deal">
      <tr><th>조건</th><td>투자 전 기업가치 <b>240억 원</b>, 투자 뒤 300억 원, 지분 <b>20%</b>. 전환상환우선주, 매각 때 투자 원금을 먼저 돌려받는 권리 1배.</td></tr>
      <tr><th>이익</th><td>2028년 말 연 환산 매출 69억 원, 2029년 3분기 월 흑자 전환을 목표로 함.</td></tr>
      <tr><th>회수</th><td>2031년 1월 매각 또는 상장 목표. 연 환산 매출 180억 원의 5배인 900억 원에 회수하면 지분 가치는 <b>180억 원</b>.</td></tr>
      <tr class="bad"><th>나쁜 경우</th><td>월 순증이 지금의 20곳에 머물면 2028년 말 852곳, 49억 원. 231억 원에 매각하면 우선권으로 <b>60억 원을 먼저 회수</b>함.</td></tr>
      <tr><th>다음 일정</th><td>12월 10일 자료 공개, 12월 22일 도입 센터 방문, <b>2027년 1월 29일 납입</b>.</td></tr>
    </table>
  </div>
  <p class="src">출처: 고루랩스 투자 계획(가안). 나쁜 경우 매각가 = 2030년 말 연 환산 매출 77억 원(연 25% 성장) × 3배</p><p class="firm" data-co>고루랩스</p>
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
  /* ===== DATA: 숫자, 이름, 그림 안의 말은 여기서 고친다. 제목과 02, 11장 문장은 HTML에서 함께 고친다 =====
     읽는 법: 열쇠 날의 높이 = 값, 날의 개수 = 항목이나 갖춘 기능의 수. 배율은 최댓값에서 계산한다
     장을 빼면 그 항목도 지운다. 항목이 없으면 그 그림만 건너뛴다. 모르는 값은 null(자료 없음)
     arr는 01, 02, 05장이, cut, market, use는 02장과 머리 열쇠가 함께 쓴다 */
  const DATA = {
    company: '고루랩스',
    arr: { unit: '억 원', digits: 1, key: '2026년 3분기', topName: '유료 센터', botName: '연 환산 매출', topUnit: '곳', legend: '날의 높이 = 분기 말 연 환산 매출',
      items: [['2025년 3분기', 4.0, 70], ['2025년 4분기', 6.1, 106], ['2026년 1분기', 8.9, 155], ['2026년 2분기', 12.6, 219], ['2026년 3분기', 18.0, 312]],   /* 이름, 매출, 센터 수 */
      side: [['센터당 월 구독료', '48만 원'], ['월 이탈률', '1.1%'], ['최근 1년 월 순증', '20곳']] },
    week: { hours: ['9시', '10시', '11시', '12시', '13시', '14시', '15시', '16시'], unit: '시간', total: '주 40시간의 {p}%', off: '날이 없는 자리는 다른 업무나 휴게 시간임.',
      kinds: { a: '배정표 작성', b: '결근 대체', c: '기록과 정산' }, short: { a: '배정', b: '결근', c: '기록' },
      rows: [['월', 'aa...b..'], ['화', 'a...c...'], ['수', 'a.b....b'], ['목', 'a.....c.'], ['금', 'bba....c']] },       /* 글자 하나 = 1시간, 점 = 다른 업무 */
    cut: { unit: '분', legend: '날의 높이 = 걸린 시간', side: ['센터장은 추천받은', '3명 가운데 1명을 고름.', '가족 연락과 기록은', '자동으로 처리됨.'],
      before: { name: '도입 전', items: [['결원 확인', 3], ['대체 인력 전화 9통', 28], ['가족 연락', 8], ['기록 수정', 8]] }, after: { name: '도입 뒤', items: [['알림과 승인', 6]] } },
    back: { gain: 38.4, churn: 1.1, gainName: '월 이익', churnName: '이탈률', goal: 268, months: 12, unit: '만 원', goalName: '확보 비용', hit: '{m}개월째 회수', plain: '이탈을 빼고 계산하면 {m}개월째에 회수함.', late: '{n}개월 안에 회수하지 못함', month: '개월' },
    market: { unit: '억 원', key: '공략 시장', items: [['전체 시장', 922, '전국 방문요양센터 16,000곳'], ['공략 시장', 300, '요양보호사 20명 이상 5,200곳'], ['2028년 목표', 69, '유료 센터 1,200곳']],
      side: [['20명 이상 센터의 비중', '33%', '2023년 22%에서 늘어남'], ['센터 1곳의 결근 대체', '월 28건', '일지 64곳 평균'], ['공략 시장 안 점유', '6%에서 23%', '312곳에서 1,200곳으로(목표)']] },
    lock: { needs: ['자동 배정', '결근 대체 추천', '청구 연동'], costName: '월 비용', gapName: '빠진 기능', open: '빠진 기능 없음', shut: '{n}개 없음', half: '{n}개 일부', part: '일부', none: '없음', full: '지원', key: '고루', lockName: '센터가 필요한 것',
      items: [['엑셀과 전화', '센터장이 직접 처리', [0, 0, 0], '0원'], ['시프트판', '범용 근무표 앱', [.5, 0, 0], '15만 원'], ['케어빌', '장기요양 청구 프로그램', [0, 0, 1], '22만 원'], ['요양노트', '청구와 근무표 묶음', [.5, 0, 1], '31만 원'], ['고루', '배정, 대체, 청구 연동', [1, 1, 1], '48만 원']] },   /* 1 = 지원, .5 = 일부, 0 = 없음 */
    team: { unit: '년', total: '합계 {n}년', items: [['대표', 9, ['방문요양센터 3곳 운영', '요양보호사 220명 배정 총괄']], ['기술 책임', 12, ['일정 최적화 엔진 개발', '물류 배차 시스템 설계']], ['운영 책임', 9, ['요양보호사 교육기관 운영', '센터 정착 절차 설계']], ['제품 책임', 11, ['헬스케어 앱 기획', '고령 사용자 화면 설계']]],
      staffName: '직원 {n}명', staffUnit: '명', staffKey: '날 하나 = 1명', staff: [['개발', 14], ['고객 정착', 8], ['영업', 4]], side: '요양 현장 18년, 소프트웨어 23년' },
    use: { unit: '억 원', key: '영업과 정착 인력', items: [['영업과 정착 인력', 36, '영업 4명을 12명으로'], ['배정 엔진', 15, '후보 추천, 이동 경로'], ['운영 예비', 9, '보유 현금 8억 원과 별도']],
      steps: [['2027년 말', '유료 센터 690곳', '월 순증 30곳 미만이면 영업 채용을 멈춤'], ['2028년 6월', '유료 센터 930곳', '이탈률 1.1% 이하 확인'], ['2028년 말', '유료 센터 1,200곳', '연 환산 매출 69억 원(목표)']] },
    ask: { unit: '억 원', key: '회수 목표', items: [['이번 투자', 60, '2027년 1월'], ['회수 목표', 180, '2031년 1월, 3.0배'], ['나쁜 경우', 60, '우선권 행사, 1.0배']] }
  };

  /* 그림에 스스로 쓰는 낱말. 바꾸려면 DATA.words에 같은 이름으로 적는다 */
  const WORDS = { scale: '이 높이 = {v}', role: '역할', years: '관련 경력', did: '맡았던 일', none: '자료 없음', left: '(빈 값 제외)', unknown: '{n}개 자료 없음', staff: '직원 수', total: '합계', seeCut: '{a} {n}단계, {b} {m}단계', seeLock: '{k} {n}개 지원', seeBack: '회수 시점', comma: ', ', stop: '. ', unitIn: '({u})', unitOf: '단위: {u}', ...DATA.words };
  const NONE = WORDS.none, INK = '#17181C', SOFT = '#50535D', LINE = '#D9DBE2', HUE = { 1: '#D63A1D', 2: '#0D8353', 3: '#3355FF', 4: '#F2A900' }, END = 'text-anchor="end"', MID = 'text-anchor="middle"';
  const r6 = v => Math.round(v * 1e6) / 1e6 || 0;
  /* 적은 소수는 반올림하지 않는다. d는 맞출 소수 자리이고, 계산한 값만 rd로 반올림한다 */
  const rd = (v, d = 0) => v == null ? v : Math.sign(v) * Math.round(Math.abs(v) * 10 ** d + 1e-6) / 10 ** d;
  const num = (v, d = 0) => v == null ? NONE : r6(v).toLocaleString('ko-KR', { minimumFractionDigits: d, maximumFractionDigits: 6 });
  /* 단위는 값이 있을 때만 붙인다. LEFT는 합계에서 빈 값을 뺐다는 표시다 */
  const amt = (v, u = '', d = 0) => v == null || !isFinite(v) ? NONE : glue(num(v, d), u), LEFT = WORDS.left, gone = L => L.some(v => v == null);
  const dec = L => Math.max(0, ...L.map(v => v == null ? 0 : (String(r6(v)).split('.')[1] || '').length));   /* 나란히 놓이는 값은 가장 긴 소수 자리에 맞춘다 */
  const sumText = (L, u) => L.every(v => v == null) ? NONE : glue(num(L.reduce((a, v) => a + (v || 0), 0), dec(L)), u) + (gone(L) ? LEFT : '');
  /* 넣은 값의 끝소리에 맞춰 뒤의 조사를 고른다. %는 퍼센트, 숫자는 한자어로 읽는다 */
  const josa = (v, p) => { const c = String(v).trim().replace(/\([^)]*\)$/, '').slice(-1), n = c.charCodeAt(0) - 0xAC00, end = n >= 0 && n < 11172 ? n % 28 : /\d/.test(c) ? [21, 8, 0, 16, 0, 0, 1, 8, 8, 0][c] : /[lr]/i.test(c) ? 8 : /[mn]/i.test(c) ? 16 : 0, pair = [['을', '를'], ['이', '가'], ['은', '는'], ['과', '와'], ['으로', '로']].find(q => q.includes(p)); return pair[end && !(p.endsWith('로') && end === 8) ? 0 : 1]; };
  const say = (s, o) => String(s || '').replace(/\{(\w+)\}(?:(으로|[을를이가은는과와로])(?=[\s.,)]|$))?/g, (_, k, p) => (o[k] ?? '') + (p ? josa(o[k] ?? '', p) : ''));
  const top = (vs, floor = 1e-6) => Math.max(floor, ...vs.map(v => Math.abs(v || 0)));
  const txt = (x, y, s, c = '', a = '') => `<text x="${x}" y="${y}" class="${c}" ${a}>${s}</text>`;
  const bar = (x, y, w, h, c, more = '') => `<rect x="${x}" y="${y}" width="${Math.max(0, w)}" height="${Math.max(0, h)}" fill="${c}" ${more}/>`;
  /* 글자가 칸보다 넓으면 한 단계씩 작은 글자를 쓴다 */
  /* 단위를 숫자에 붙인다. '$|M'처럼 |를 넣어 적으면 | 앞은 숫자 앞(부호 뒤)에, | 뒤는 숫자 뒤에 붙는다. 값과 단위 사이의 빈칸도 단위에 적는다. plain은 단위만 따로 적을 때 쓴다 */
  const glue = (t, u) => { const [a, b] = String(u ?? '').split('|'); return b === undefined ? t + a : /\d/.test(t) ? String(t).replace(/^[+\-−]?/, s => s + a) + b : t; }, plain = u => String(u ?? '').replace('|', '');
  /* 한자와 가나는 글자 크기만큼 넓고 빈칸 없이 이어진다. pieces는 줄을 나눌 토막과 토막을 잇는 글자를 돌려준다 */
  const FULL = /[\u3000-\u9fff\uf900-\ufaff\uff00-\uff60]/, pieces = s => { s = String(s); if (!FULL.test(s) || /[가-힣]/.test(s) || !Intl.Segmenter) return [s.split(' '), ' ']; const L = []; for (const { segment: q } of new Intl.Segmenter(document.documentElement.lang || 'ja', { granularity: 'word' }).segment(s)) { const z = L[L.length - 1]; if (z && (/^[\s、。，．・：；！？）」』】〉》ー〜％%),.:;!?]/.test(q) || /[（「『【〈《(]$/.test(z) || (/[0-9][万亿億兆千百]?$/.test(z) && !/^[ぁ-んァ-ヶ]/.test(q)))) L[L.length - 1] += q; else L.push(q); } return [L, '']; };
  const wide = (s, px) => [...String(s)].reduce((a, c) => a + (FULL.test(c) ? 1 : c > '~' ? .86 : /[MWmw]/.test(c) ? .88 : /[., ]/.test(c) ? .28 : .6), 0) * px;
  const wrap = (s, w, px) => { const [bits, sp] = pieces(s); return bits.reduce((L, q) => { const z = L[L.length - 1]; if (z && wide(z + sp + q, px) > w) L.push(q); else L[L.length - 1] = z ? z + sp + q : q; return L; }, ['']); };
  const fit = (s, w, big = 'n') => wide(s, big === 'n' ? 34 : 24) <= w ? big : wide(s, 24) <= w ? 'h' : 't16 b';
  const seg = (x1, y1, x2, y2, c = INK, w = 1, more = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" ${more}/>`;
  const fill = (el, make, label) => { try { el.innerHTML = make(); if (label) el.setAttribute('aria-label', label()); } catch (e) { el.innerHTML = ''; } };
  /* 요소나 DATA 항목이 없으면 그 그림만 건너뛴다 */
  const put = (id, key, make, label) => { const el = document.getElementById(id), d = DATA[key]; if (el && d) fill(el, () => make(d), label && (() => label(d))); };
  document.querySelectorAll('[data-co]').forEach(e => { if (DATA.company) e.textContent = DATA.company; });

  /* 열쇠 하나. (x, y) = 자루 왼쪽 위, len = 자루 길이, t = 자루 두께, R = 머리 반지름
     teeth = [{ at, w, h, ghost, up }]. 음수는 반대쪽으로 나온 빈 날이고, ghost는 테두리만(아직 못 미친 값) 그린다. rise면 날이 위로 선다(시간에 따라 자라는 값) */
  const key = ({ x, y, len, t, R, c, teeth = [], rise }) => {
    const cy = y + t / 2;
    let o = `<path fill="${c}" fill-rule="evenodd" d="M${x - R * 2} ${cy}a${R} ${R} 0 1 1 ${R * 2} 0a${R} ${R} 0 1 1 ${-R * 2} 0ZM${x - R * 1.62} ${cy}a${R * .42} ${R * .42} 0 1 0 ${R * .84} 0a${R * .42} ${R * .42} 0 1 0 ${-R * .84} 0Z"/>` + bar(x - 4, y, len + 4, t, c);
    teeth.forEach(b => {
      const h = Math.abs(b.h), above = rise ? b.h >= 0 : b.h < 0;
      if (h < .5) return;
      o += b.ghost || b.h < 0 ? bar(x + b.at + 1.5, above ? y - h : y + t, b.w - 3, h - 1.5, '#fff', `stroke="${b.c || c}" stroke-width="3"`) : bar(x + b.at, above ? y - h : y + t - 1, b.w, h + 1, b.c || c);
    });
    return o;
  };
  /* 값 n개를 자루에 고르게 놓는다 */
  const lay = (vs, len, maxH, { gap = .28, pad = 0, mx = top(vs) } = {}) => { const W = (len - pad) / vs.length; return vs.map((v, i) => ({ at: pad + i * W + W * gap / 2, w: W * (1 - gap), h: (v || 0) / mx * maxH })); };
  /* 위로 자라는 날의 자리. 0이 자루에 놓이고 음수가 있으면 그만큼 자루를 올린다 */
  const rising = (vs, y0, H) => { const up = Math.max(0, ...vs.map(v => v || 0)), dn = Math.max(0, ...vs.map(v => -(v || 0))), U = H / (up + dn || 1); return { y: y0 + up * U, U }; };
  const pick = d => ({ 1: () => DATA.cut && DATA.cut.before.items.map(i => i[1]), 2: () => DATA.arr && DATA.arr.items.map(i => i[1]), 3: () => DATA.market && DATA.market.items.map(i => i[1]), 4: () => DATA.use && DATA.use.items.map(i => i[1]) })[d]();

  /* 02장 열쇠의 날마다 값을 적고 자루 옆에 단위를 적는다. 좁아서 들어가지 않는 숫자는 빼고, 모르는 값은 자루에 '-'로 둔다 */
  const marks = (g, vs, T, x, y, t, rise) => { const d = DATA[{ 1: 'cut', 2: 'arr', 3: 'market', 4: 'use' }[g]] || {}, pitch = 202 / vs.length, n = dec(vs), S = vs.map(v => v == null ? '-' : num(v, n)), z = Math.max(16, Math.min(22, ...S.map(q => (pitch - 3) / wide(q, 1))));
    return S.map((q, i) => { const h = Math.abs(T[i].h), up = rise ? T[i].h >= 0 : T[i].h < 0; return wide(q, z) > pitch + 2 ? '' : txt(x + T[i].at + T[i].w / 2, up ? y - h - 7 : y + t + h + z, q, 'b', `${MID} style="font-size:${z}px"`); }).join('') + (d.unit ? txt(x + 230, rise ? y + t + 22 : y - 10, say(WORDS.unitOf, { u: plain(d.unit).trim() }), 'dim', `${END} style="font-size:20px"`) : ''); };
  /* 머리의 작은 열쇠와 02장의 열쇠 넷 */
  document.querySelectorAll('svg[data-key], svg[data-mini]').forEach(el => {
    const mini = el.dataset.mini, g = mini || el.dataset.key, vs = pick(g) || [1, 1, 1];
    const rise = g === '2', at = rising(vs, 26, 160), low = rising(vs, -2, 22);
    fill(el, () => { if (mini) { const y = rise ? Math.max(34, at.y) : 34, T = lay(vs, 226, rise ? at.U * top(vs) : 176, { pad: 24 }); return key({ x: 86, y, len: 234, t: 18, R: 42, c: HUE[g], rise, teeth: T }) + (pick(g) ? marks(g, vs, T, 86, y, 18, rise) : ''); } return key({ x: 32, y: rise ? Math.max(8, low.y) : 8, len: 64, t: 6, R: 15, c: HUE[g], rise, teeth: lay(vs, 62, rise ? low.U * top(vs) : 22, { pad: 6 }) }); });
  });

  /* 01 표지: 열쇠 하나가 화면을 가로지른다 */
  put('kyCover', 'arr', d => {
    const vs = d.items.map(i => i[1]), t = 44, x = 270, { y, U } = rising(vs, 44, 316), T = lay(vs, 1220, U * top(vs), { pad: 60, gap: .16 }), f = vs.findIndex(v => v != null && v !== 0);
    let o = key({ x, y, len: 1240, t, R: 84, c: HUE[2], teeth: T, rise: 1 });
    d.items.forEach((it, i) => { const a = T[i], h = Math.abs(a.h), big = h > 60, v = num(it[1], d.digits), q = a.h < 0 ? y + t + (big ? h - 18 : h + 38) : y - h + (big ? 44 : -14); o += txt(x + a.at + 16, q, v, fit(v, a.w - 20) + (big && a.h > 0 ? ' w' : '')) + txt(x + a.at + 16, y + 29, it[0], 'b w'); });
    if (f >= 0) { const a = T[f], x0 = x + a.at - 16, y1 = a.h < 0 ? y + t : y, y2 = a.h < 0 ? y1 + Math.abs(a.h) : y1 - a.h; o += seg(x0, y1, x0, y2, INK, 2) + seg(x0 - 6, y1, x0 + 6, y1, INK, 2) + seg(x0 - 6, y2, x0 + 6, y2, INK, 2) ; const s = say(d.scale || WORDS.scale, { v: amt(vs[f], d.unit, d.digits) }), at = Math.min(y1, y2) + (y > 250 ? 6 : 22), hit = x0 - 14 - wide(s, 20) < x - 30 && at > y + t / 2 - 104 && at < y + t / 2 + 100; o += txt(x0 - 14, hit ? y + t / 2 - 104 : at, s, 'b', END); }
    return o + txt(80, y > 250 ? 96 : 440, d.legend + say(WORDS.unitIn, { u: plain(d.unit) }), 'dim');
  }, d => d.items.map(i => `${i[0]} ${amt(i[1], d.unit, d.digits)}`).join(WORDS.comma));

  /* 03 요일마다 열쇠 하나 */
  put('kyWeek', 'week', d => {
    const n = d.rows.length, H = Math.min(118, 560 / n), m = d.hours.length, x = 560, len = 880, W = len / m, t = Math.min(12, H * .12), h = H * .52, tone = { a: HUE[1], b: '#8E2513', c: '#fff' };
    const cnt = {}; d.rows.forEach(r => [...r[1]].slice(0, d.hours.length).forEach(c => { if (d.kinds[c]) cnt[c] = (cnt[c] || 0) + 1; }));
    const all = Object.values(cnt).reduce((a, b) => a + b, 0), room = n * m;
    let o = d.hours.map((s, j) => txt(x + (j + .5) * W, 20, s, 't16 dim', MID)).join('');
    d.rows.forEach(([k, s], i) => {
      const y = 40 + i * H;
      o += key({ x, y, len, t, R: Math.min(26, H * .24), c: HUE[1] }) + txt(x - 72, y + t / 2 + 7, k, 'h', END);
      [...s].slice(0, m).forEach((c, j) => { if (d.kinds[c]) o += bar(x + j * W + 8, y + t - 1, W - 16, h, tone[c] || SOFT, `stroke="${HUE[1]}" stroke-width="${c === 'c' ? 2.5 : 0}"`) + txt(x + (j + .5) * W, y + t + h / 2 + 5, d.short[c], 't16 b' + (c === 'c' ? '' : ' w'), MID); });
    });
    o += txt(0, 96, glue(num(all), d.unit), 'nn') + txt(0, 134, say(d.total, { p: Math.round(all / room * 100) }), 'dim');
    Object.keys(d.kinds).forEach((c, i) => { const y = 210 + i * 54; o += bar(1, y - 20, 26, 26, tone[c] || SOFT, `stroke="${HUE[1]}" stroke-width="2"`) + txt(42, y, d.kinds[c], 'b') + txt(330, y, glue(cnt[c] || 0, d.unit), 'h', END) + seg(0, y + 20, 330, y + 20, LINE); });
    return o + txt(0, 210 + Object.keys(d.kinds).length * 54 + 14, d.off, 't16 dim');
  }, d => d.rows.map(r => `${r[0]} ${glue([...r[1]].filter(c => d.kinds[c]).length, d.unit)}`).join(WORDS.comma));

  /* 04 전후: 같은 배율의 열쇠 둘 */
  put('kyCut', 'cut', d => {
    const A = d.before.items, B = d.after.items, mx = top([...A, ...B].map(i => i[1])), n = Math.max(A.length, 1) + Math.max(B.length, 1), U = Math.min(204, 1020 / n), hm = 440, y = 96, t = 30, va = A.map(i => i[1]), vb = B.map(i => i[1]);
    const one = (L, name, x, c) => { const T = lay(L.map(i => i[1]), U * L.length, hm, { mx, gap: .2 }); return txt(x - 104, 30, `${name} ${sumText(L.map(i => i[1]), d.unit)}`, 'n') + key({ x, y, len: U * L.length + 8, t, R: 52, c, teeth: T }) + L.map((i, k) => { const q = T[k], h = Math.abs(q.h), big = h > 56, cx = x + q.at + 12; return txt(cx, y + t + (big ? h - 18 : h + 34), amt(i[1], d.unit), fit(amt(i[1], d.unit), q.w - 14) + (big ? ' w' : '')) + wrap(i[0], U - 14, 17).map((s, j) => txt(cx, y + t + h + (big ? 32 : 64) + j * 24, s, 'dim')).join(''); }).join(''); };
    const x2 = 104 + U * A.length + 200;
    let o = one(A, d.before.name, 104, '#666A75') + one(B, d.after.name, x2, HUE[1]);
    const deep = top(vb) / mx * hm > 200, sx = deep ? 1190 : x2 - 104;   /* 뒤쪽 날이 길면 글을 열쇠 오른쪽에 둔다 */
    d.side.forEach((s, i) => o += txt(sx, 360 + i * 34, s, 'say'));
    return o + txt(1440, 28, d.legend, 'dim', END);
  }, d => say(WORDS.seeCut, { a: d.before.name, n: d.before.items.length, b: d.after.name, m: d.after.items.length }));

  /* 05 날의 높이 = 매출. 센터 수는 같은 열 아래에 숫자로 적는다 */
  put('kyGrow', 'arr', d => {
    const vs = d.items.map(i => i[1]), len = 1000, x = 130, t = 40, { y, U } = rising(vs, 44, 390), A = lay(vs, len, U * top(vs)), two = d.items.some(i => i[2] != null);
    let o = key({ x, y, len: len + 14, t, R: 65, c: HUE[2], teeth: A, rise: 1 });
    d.items.forEach((it, i) => {
      const a = A[i], h = Math.abs(a.h), cx = x + a.at + a.w / 2, on = it[0] === d.key, big = h > 60, v = num(it[1], d.digits), q = a.h < 0 ? y + t + (big ? h - 18 : h + 34) : y - h + (big ? 42 : -14);
      o += txt(cx, y + 27, it[0], 't16 b w', MID) + txt(cx, q, v, fit(v, a.w - 8, on ? 'n' : 'h') + (big && a.h > 0 ? ' w' : ''), MID);
      if (two) o += txt(cx, 596, amt(it[2], d.topUnit), on ? 'h' : 'b', MID);
    });
    if (two) o += seg(0, 560, 1144, 560, LINE) + txt(0, 596, d.topName, 'b');
    o += txt(0, 30, d.botName, 'b') + txt(0, 56, plain(d.unit), 'dim');
    const gapS = Math.min(140, 540 / d.side.length); d.side.forEach(([k, v], i) => { const q = 70 + i * gapS; o += seg(1210, q, 1440, q, INK, 2) + txt(1210, q + 34, k, 'dim') + txt(1210, q + 76, v, 'n'); });
    return o;
  }, d => d.items.map(i => `${i[0]} ${amt(i[1], d.unit, d.digits)}`).join(WORDS.comma));

  /* 06 누적 이익이 확보 비용 선에 닿는 달부터 날을 채운다. 회수 시점은 계산값 */
  put('kyBack', 'back', d => {
    const cum = [], k = 1 - (d.churn || 0) / 100, N = d.months || 12, aim = d.goal != null; let s = 0;
    if (d.gain == null) return txt(0, 60, `${d.gainName} ${NONE}`, 'n') + txt(0, 100, `${d.goalName} ${amt(d.goal, d.unit)}`, 'b');
    for (let m = 0; m < N; m++) cum.push(s += d.gain * k ** m);
    const x = 130, t = 34, { y, U } = rising([...cum, d.goal], 84, 386), hit = aim ? cum.findIndex(v => v >= d.goal - 1e-9) : -1, T = lay(cum, 1290, U * top(cum), { gap: .2 }), gy = y - d.goal * U, every = N > 14 ? 3 : 1;
    let o = key({ x, y, len: 1300, t, R: 65, c: HUE[2], rise: 1, teeth: T.map((b, i) => ({ ...b, ghost: hit < 0 || i < hit })) });
    T.forEach((b, i) => { const cx = x + b.at + b.w / 2, on = i === hit; if (i % every === 0 || on) o += txt(cx, y + 23, i + 1 + (i ? '' : d.month), 't16 b w', MID); if (i % every === 0 || on) o += txt(cx, b.h < 0 ? y + t - b.h + 24 : y - b.h + (on ? -12 : b.h > 44 ? 26 : -10), num(rd(cum[i])), (on ? 'h' : 't16') + (!on && b.h > 44 && hit >= 0 && i >= hit ? ' w' : ''), MID); });
    if (aim) o += seg(0, gy, 1440, gy, INK, 2.5, 'stroke-dasharray="10 6"') + txt(0, Math.min(gy, y - 100) - 14, d.goalName, 'b') + txt(0, Math.min(gy, y - 100) + 32, glue(num(d.goal), d.unit), 'h');
    if (hit >= 0) {   /* 회수한 달은 그 날 바로 위에 적는다. 왼쪽 자리가 모자라면 맨 위로 올려 선으로 잇는다 */
      const b = T[hit], s = say(d.hit, { m: hit + 1 }), edge = x + b.at + b.w, lift = wide(s, 34) > edge - 10, q = lift ? 40 : y - b.h - 46;
      o += (lift ? seg(edge - b.w / 2, 52, edge - b.w / 2, y - b.h - 38, INK, 1.5) : '') + txt(lift ? Math.max(0, edge - b.w) : edge, q, s, 'n', lift ? '' : END);
    }
    const flat = aim && d.gain > 0 ? Math.ceil(d.goal / d.gain - 1e-9) : null;
    if (!aim) return o + txt(0, 600, `${d.goalName} ${NONE}`, 'n');
    if (d.churn == null) return o + txt(0, 600, flat ? say(d.plain, { m: flat }) : say(d.late, { n: N }), 'n') + txt(1440, 598, `${d.churnName} ${NONE}`, 'dim', END);
    return o + (hit < 0 ? txt(0, 600, say(d.late, { n: N }), 'n') : '') + (flat ? txt(1440, 598, say(d.plain, { m: flat }), 'dim', END) : '');
  }, d => `${WORDS.seeBack}${WORDS.stop}${d.goalName} ${amt(d.goal, d.unit)}`);

  /* 07 규모 */
  put('kyMarket', 'market', d => {
    const len = 850, x = 130, y = 40, t = 40, T = lay(d.items.map(i => i[1]), len, 430, { gap: .12 }), sm = d.items.length > 4;
    return key({ x, y, len: len + 12, t, R: 65, c: HUE[3], teeth: T.map((b, i) => ({ ...b, c: d.items[i][0] === d.key ? HUE[3] : '#A9B8FF' })) }) + d.items.map((it, i) => {
      const b = T[i], h = Math.abs(b.h), big = h > 100, w = big && it[0] === d.key ? ' w' : '', cx = x + b.at + 16, q = y + t + (big ? 44 : h + 40);
      return txt(cx, y + 27, it[0], 'b w') + txt(cx, q, amt(it[1], d.unit, dec(d.items.map(i => i[1]))), (sm ? fit(amt(it[1], d.unit, dec(d.items.map(i => i[1]))), b.w - 18, 'h') : 'n') + w) + (sm ? '' : wrap(it[2] || '', b.w - 18, 20).map((s, j) => txt(cx, q + 36 + j * 28, s, 't16' + w)).join(''));
    }).join('') + d.side.map(([k, v, s], i) => { const q = 40 + i * Math.min(168, 560 / d.side.length); return seg(1080, q, 1440, q, INK, 2) + txt(1080, q + 36, k, 'dim') + txt(1080, q + 80, v, 'n') + txt(1080, q + 112, s, 't16 dim'); }).join('');
  }, d => d.items.map(i => `${i[0]} ${amt(i[1], d.unit)}`).join(WORDS.comma));

  /* 08 자물쇠와 열쇠: 홈마다 날이 있어야 열린다 */
  put('kyLock', 'lock', d => {
    const m = d.needs.length, n = d.items.length, x = 420, W = Math.min(220, 660 / m), len = W * m, H = Math.min(170, 510 / n), t = Math.min(18, H * .15), h = H * .5;
    let o = bar(x - 80, 0, len + 94, 66, INK) + txt(0, 41, d.lockName, 'b') + txt(1210, 41, d.costName, 'dim', END) + txt(1440, 41, d.gapName || '', 'dim', END);
    d.needs.forEach((s, j) => o += bar(x + j * W + 20, 24, W - 40, 43, '#fff') + txt(x + (j + .5) * W, 53, s, 'b', MID));
    d.items.forEach(([k, s, raw, c], i) => {
      const f = d.needs.map((_, j) => raw[j] ?? null), lost = f.filter(v => v == null).length;
      const y = 78 + H * .14 + i * H, on = k === d.key, col = on ? HUE[3] : '#666A75', zero = f.filter(v => v != null && v <= 0).length, some = f.filter(v => v > 0 && v < 1).length, told = [zero ? say(d.shut, { n: zero }) : '', some ? say(d.half || d.shut, { n: some }) : '', lost ? say(WORDS.unknown, { n: lost }) : ''].filter(Boolean).join(WORDS.comma);   /* 모르는 기능은 부족으로 세지 않는다 */
      if (on) o += bar(-16, y - H * .2, 1472, H, '#EEF1FF');
      o += txt(0, y + (H < 76 ? 10 : 20), k, H < 76 ? 'b' : 'h') + txt(0, y + (H < 76 ? 30 : 46), s, 't16 dim') + key({ x, y: y + 2, len, t, R: Math.min(44, H * .3), c: col, teeth: f.map((v, j) => ({ at: j * W + 20, w: W - 40, h: (v || 0) * h })) });
      f.forEach((v, j) => { const cx = x + (j + .5) * W; o += txt(cx, y + t + (v >= 1 ? h * .5 + 8 : v > 0 ? v * h + 20 : 24), v == null ? NONE : v >= 1 ? d.full : v > 0 ? d.part : d.none, 't16' + (v >= 1 ? ' b w' : ' dim'), MID); });
      o += txt(1210, y + 30, c, on ? 'h' : 'b', END) + txt(1440, y + 30, told || d.open, told ? 'dim' : fit(d.open, 210), END);
    });
    return o;
  }, d => d.items.map(i => say(WORDS.seeLock, { k: i[0], n: i[2].filter(v => v >= 1).length })).join(WORDS.comma));

  /* 09 경력은 표로, 직원은 날 하나 = 한 명 */
  put('kyTeam', 'team', d => {
    const vs = d.items.map(i => i[1]), n = vs.length, all = vs.reduce((a, b) => a + (b || 0), 0), H = Math.min(82, 328 / n), sz = H < 50 ? 'b' : 'h';
    let o = txt(0, 24, WORDS.role, 'dim') + txt(420, 24, WORDS.years, 'dim', END) + txt(500, 24, WORDS.did, 'dim') + seg(0, 42, 1440, 42, INK, 2);
    d.items.forEach((it, i) => { const y = 42 + i * H, q = y + H / 2 + (H < 50 ? 6 : 9); o += txt(0, q, it[0], sz) + txt(420, q, amt(it[1], d.unit, dec(d.items.map(i => i[1]))), H < 50 || it[1] == null ? sz : 'n', END) + (it[2] || []).slice(0, H < 60 ? 1 : 2).map((s, k, L) => txt(500, y + H / 2 + 6 + (k - (L.length - 1) / 2) * 27, s, k ? 'dim' : 'b')).join('') + seg(0, y + H, 1440, y + H, LINE); });
    o += txt(1440, 24, (vs.every(v => v == null) ? `${WORDS.total} ${NONE}` : say(d.total, { n: num(all) }) + (gone(vs) ? LEFT : '')) + WORDS.stop + d.side, 'b', END);
    const nums = d.staff.map(s => s[1]), S = nums.reduce((a, v) => a + (v || 0), 0), y0 = 490, x = 260, names = d.staff.map(s => `${s[0]} ${amt(s[1], d.staffUnit)}`);
    /* 날 하나 = 한 명. 부서마다 자리를 띄우고, 이름이 더 길면 이름만큼 자리를 준다 */
    const W = Math.min(40, (1170 - d.staff.length * 34) / Math.max(1, S)), teeth = [], spots = []; let at = 24;
    d.staff.forEach(([, c], i) => { spots.push(at); for (let j = 0; j < Math.ceil(c || 0); j++) teeth.push({ at: at + j * W, w: W * .7 * Math.min(1, c - j), h: 40 }); at += Math.max((c || 0) * W + 24, wide(names[i], 20) + 24); });
    o += txt(0, y0 + 2, nums.every(v => v == null) ? `${WORDS.staff} ${NONE}` : say(d.staffName, { n: num(S) }) + (gone(nums) ? LEFT : ''), 'h') + (d.staffKey ? txt(0, y0 + 32, d.staffKey, 't16 dim') : '');
    return o + key({ x, y: y0 - 20, len: at, t: 22, R: 34, c: HUE[4], teeth }) + names.map((s, i) => txt(x + spots[i], y0 + 72, s, 'b')).join('');
  }, d => d.items.map(i => `${i[0]} ${amt(i[1], d.unit)}`).join(WORDS.comma));

  /* 10 용도는 날, 확인 시점은 자루 아래 눈금 */
  put('kyUse', 'use', d => {
    const len = 800, x = 130, y = 58, t = 40, T = lay(d.items.map(i => i[1]), len, 420, { gap: .12 }), tot = d.items.reduce((a, i) => a + (i[1] || 0), 0), loss = d.items.some(i => i[1] < 0 || i[1] == null);
    let o = key({ x, y, len: len + 10, t, R: 65, c: HUE[4], teeth: T });
    d.items.forEach((it, i) => { const b = T[i], h = Math.abs(b.h), big = h > 110, cx = x + b.at + 16, q = y + t + (big ? 46 : h + 40), p = tot ? Math.round(it[1] / tot * 100) : 0; o += txt(cx, y + 27, it[0], 'b') + txt(cx, q, amt(it[1], d.unit, dec(d.items.map(i => i[1]))), fit(amt(it[1], d.unit, dec(d.items.map(i => i[1]))), b.w - 20)) + [...(loss ? [] : [p + '%']), ...wrap(it[2], Math.max(b.w - 24, 90), 20)].map((s, j) => txt(cx, q + 36 + j * 28, s, 't16')).join(''); });
    const s = d.steps.length, H = Math.min(190, 540 / s);
    d.steps.forEach(([k, a, b], i) => { const q = 58 + i * H; o += seg(1020, q, 1440, q, INK, 2) + txt(1020, q + 34, k, 'dim') + txt(1020, q + 74, a, fit(a, 416)) + (wide(b, 20) > 420 ? wrap(b, 420, 20) : [b]).slice(0, 3).map((s, j) => txt(1020, q + 108 + j * 28, s, 't16')).join(''); });
    return o;
  }, d => d.items.map(i => `${i[0]} ${amt(i[1], d.unit)}`).join(WORDS.comma));

  /* 11 투자금과 회수액을 같은 배율로 */
  put('kyAsk', 'ask', d => {
    const n = d.items.length, len = 1290, T = lay(d.items.map(i => i[1]), len, 176, { gap: .1 }), x = 130, y = 48, t = 40;
    return key({ x, y, len: len + 14, t, R: 65, c: HUE[4], teeth: T.map((b, i) => ({ ...b, c: d.items[i][0] === d.key || i === 0 ? HUE[4] : '#FBE3AE' })) }) + d.items.map((it, i) => { const b = T[i], cx = x + b.at + 18, h = Math.abs(b.h), v = amt(it[1], d.unit, dec(d.items.map(i => i[1]))), size = n > 4 ? 'h' : fit(v, b.w - 24), low = n > 4 || wide(v, 34) + 40 + wide(it[2], 20) > b.w, L = low ? wrap(it[2], b.w - 24, 20) : [it[2]], q = y + t + (h > (low && n <= 4 ? 44 + L.length * 26 : 50) ? 44 : h + 40);   /* 덧붙인 말이 날 폭을 넘으면 값 아래로 내린다 */
      return txt(cx, y + 27, it[0], 'b') + txt(cx, q, v, size) + L.map((s, j) => txt(cx + (low ? 0 : wide(v, 34) + 22), low ? q + 28 + j * 24 : q, s, 'b')).join(''); }).join('');
  }, d => d.items.map(i => `${i[0]} ${amt(i[1], d.unit)}`).join(WORDS.comma));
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


