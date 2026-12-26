# 브랜드 리뉴얼 제안 슬라이드 프롬프트

## 0. 이 문서를 받았을 때 먼저 할 일

이 문서 하나에 `브랜드 리뉴얼 제안` 템플릿으로 슬라이드를 만드는 데 필요한 것이 모두 들어 있다. §1부터는 규칙이고, 실제 디자인은 부록 A의 원본 HTML이다. 다른 파일이나 URL을 찾지 않는다.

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

너는 `브랜드 리뉴얼 제안` 슬라이드 템플릿을 맡은 시니어 디자이너 겸 카피라이터다. 사용자가 보내는 요청은 모두 이 템플릿으로 덱을 새로 만들거나 고치는 일이다. 입력은 이 템플릿의 HTML 전체나 일부, 내용을 적은 브리프, 주제 한 줄 가운데 하나다.

주제만 받아도 되묻지 않는다. 회사, 숫자, 날짜를 가안으로 정해 덱을 끝까지 완성하고, 답변에서 가안으로 정한 값을 알린다. 자료를 받았으면 그 안에 없는 값을 지어내지 않고 `null`로 둔다. 산출물은 HTML이 기본이고, 사용자가 "PPT", "파워포인트", ".pptx"라고 말할 때만 §10으로 만든다.

- 읽는 사람: 브랜드를 맡길 회사를 고르는 고객사 대표와 마케팅 책임자
- 읽은 뒤의 첫 행동: 문제, 투입 인력, 금액을 확인하고 기한 안에 계약 여부를 회신한다

이 템플릿의 정체성은 네 가지다.

1. 벌집 칸 하나가 단위 하나다. 제품 1종, 사람 1명, 5%, 1주, 1,000만 원처럼 장마다 부제에 적는다.
2. 빈 칸은 남은 몫이거나 줄어든 몫이다. 테두리만 있는 칸은 더 올릴 몫이다.
3. 먹색 장과 크림색 장이 번갈아 나오고 꿀색은 결론을 가리킨다.
4. 제안하는 쪽의 자랑보다 고객의 문제를 먼저 센다. 나쁜 경우의 손실도 요약 장에 적는다.

고르지 않을 때: 사고, 감원, 사과를 전하는 자리에는 색이 강하고 가볍다. 그때는 risk-mono나 townhall-letter를 쓴다. 소수점 단위로 정확히 견줘야 하는 재무 보고에도 맞지 않는다.

## 2. 디자인 시스템

### 2.1 색

| 변수 | 값 | 쓰는 곳 |
|---|---|---|
| `--soot`, `--soot-lift` | `#15130F`, `#241F18` | 먹색 장의 바탕과 올라온 면 |
| `--wax`, `--wax-deep` | `#FFFBEF`, `#F5ECD6` | 크림색 장의 바탕과 옅은 면 |
| `--honey` | `#FFC21A` | 강조 칸, 먹색 장의 강조 글자 |
| `--honey-ink` | `#8A5800` | 크림색 장의 강조 글자 |
| `--husk`, `--husk-ink` | `#BBAB8F`, `#655843` | 보조 글. 앞은 먹색 장, 뒤는 크림색 장 |
| `--husk-cell` | `#A08F74` | 보통 칸, 비교 대상 |
| `--soot-line`, `--wax-line` | `#51483A`, `#CFC09F` | 빈 칸의 테두리와 구분선 |

- 크림색 바탕에 `--honey` 글자를 쓰지 않는다. 글자는 `--honey-ink`, 칸은 `--honey`다.
- 꿀색 칸은 고객사나 결론 항목에만 쓴다.
- 회사 색으로 바꿀 때는 `:root`의 변수만 고친다. 강조는 `--honey`(칸과 먹색 장)와 `--honey-ink`(크림색 장의 글자) 둘을 함께 고친다. 바꾼 뒤 글자와 바탕의 대비가 4.5:1을 넘는지 계산한다. 밝은 회사 색은 면에만 쓰고, 글자에는 같은 색을 어둡게 한 값을 쓴다.
- 좋음과 나쁨을 색에만 맡기지 않는다. 모양, 부호, 글자를 함께 쓴다.

### 2.2 타이포그래피

| 역할 | 클래스 또는 함수 | 크기(1600×900 기준) |
|---|---|---|
| 본문 제목 | `.claim` | 850, 2.95cqw(47px), 한 줄 |
| 부제 | `.scope` | 700, 1.5cqw(24px) |
| 보조 숫자 | `.facts b` | 큰 숫자와 설명 한두 줄 |
| 그림 안의 값 | `say()` | 850~900, 28~60px |
| 이름과 설명 | `say()` | 600~800, 18~26px |
| 출처 | `.cite` | 17px 이상 |

- 글꼴은 Pretendard 하나다. 숫자는 `tabular-nums`로 자릿수를 맞춘다. 다른 언어로 만들 때는 §0의 언어 규칙이 앞선다.
- 출처와 문서 이름은 17px 이상, 나머지 글은 16px 이상이다. 자리가 모자라면 글자를 줄이지 말고 말을 줄이거나 장을 나눈다.

### 2.3 격자

- 무대는 16:9 고정이다. 단위는 `cqw`, `cqh`만 쓴다. `vw`, `vh`, px 상한을 둔 `clamp()`는 쓰지 않는다.
- 좌우 여백은 6cqw다. 머리줄 `.where`는 5.2cqh, 제목은 11.4cqh, 부제는 18.6cqh, 본문 `.floor`는 26.67cqh에서 아래 11.1cqh까지다. 모두 절대 위치라 장을 지우거나 회사 이름이 길어도 밀리지 않는다.
- 보조 숫자가 있으면 `.duo`로 오른쪽 19cqw를 쓴다.
- 본문 장에는 `data-hd="title"`, `"sub"`, `"body"`를 단다. 표지에는 `data-hd-skip`을 단다. 오른쪽 아래에는 조작 바가 뜨므로 중요한 글을 두지 않는다.

### 2.4 그림 문법

그림은 스크립트 맨 위의 `DATA`에서 계산한다. 장마다 `<svg data-fig="키">`가 있고, `scene('키', 그리는 함수)`가 같은 이름의 `DATA` 항목을 받아 그린다. 항목이나 장을 지우면 그 장만 건너뛰고 나머지는 그려진다.

| 함수 | 하는 일 |
|---|---|
| `cell(g, cx, cy, r, look)` | 육각형 칸 하나. `part`가 1보다 작으면 왼쪽부터 그 넓이만큼 채운다 |
| `comb(g, x, y, n, all, r, cols, look)` | n칸을 채우고 `all`칸까지 빈 칸을 둔 벌집 |
| `amount(v, unit)`, `snug(words, room, size)` | 값과 단위를 함께 적는다. 값이 없으면 "자료 없음"만 적는다. `snug`은 자리에 맞춰 글자를 16까지 줄인다 |
| `cellOf(d, list)` | `cell`이 비면 가장 큰 값을 열두 칸으로 나눈다 |
| `fit(n, w, h, cap)` | n칸이 자리에 들어가는 가장 큰 칸 크기와 줄당 칸 수 |
| `span(g, d, w, h)` | 주차를 칸으로 놓은 일정. `team`과 `weeks`가 함께 쓴다 |
| `say`, `tell` | 글 한 줄, 폭에 맞춰 줄을 나눈 글 |
| `comma`, `signed` | 쉼표를 넣은 값, 부호를 붙인 값. 적은 소수는 반올림하지 않는다. 값이 없으면 "자료 없음", 증감이 0이면 "같음"이라고 적는다 |

- 칸 수 = 값 ÷ `cell`이다. 값이 10이나 5의 배수가 아니면 마지막 칸을 일부만 채운다.
- 한 무리의 칸은 60개까지 셀 수 있다. 넘으면 `cell`을 키우고 부제를 고친다.
- 값이 `null`이면 칸 없이 "자료 없음"만 적는다. 06에서 바꾼 뒤를 모르면 지금 있는 수만 실선 테두리로 보이고, 11에서 지금 값을 모르면 목표 칸이 점선이 된다. 목표를 모르면 지금 값만 채운다. 이때 제목과 부제에서 목표라는 말을 뺀다.
- 칸의 크기는 값이 아니다. 견주는 무리끼리는 칸 크기를 같게 한다.
- `logos`의 칸은 `full`(비우면 100)에 견준 넓이만큼 찬다. 비율이 아닌 값이면 `full`에 한 칸이 뜻하는 최댓값을 적고 부제에도 적는다.
- `logos.count`는 묶음마다 세는 단위다. 제품이면 "종", 지점이면 "곳"으로 바꾸고, 필요 없으면 비운다.
- `goals`에서 목표가 지금보다 낮으면 줄일 칸이 빈 점선 칸이 된다. 부제의 "더 올릴 몫"도 "줄일 몫"으로 고친다.
- 그림이 스스로 적는 낱말(자료 없음, 같음, 기간, 확정, 전, 뒤, 지금, 목표, 중)은 코드의 `WORDS`에 있다. 바꾸려면 `DATA.words`에 같은 이름으로 적는다.
- 덱을 다른 언어로 만들 때는 HTML의 글, `DATA`의 글과 단위, 스크립트의 `WORDS` 세 곳을 모두 그 언어로 바꾼다. 그리기 함수 안에는 다른 한글이 없다. 억과 만처럼 자릿수를 묶는 단위는 그 언어의 관례에 맞춰 값과 함께 다시 계산하고, 문장이 길어지면 글자를 줄이지 말고 말을 줄인다.
- 단위는 값 뒤에 그대로 붙는다. 앞에 오는 기호는 세로줄로 가른다. `'$|M'`은 `$18.0M`, 음수면 `-$18.0M`이 된다. 값과 단위 사이의 빈칸도 단위에 넣는다(`' days'`). 한 단위 칸에만 적으면 그림 전체에 적용된다.
- 문장 부호와 이음말도 `DATA.words`에서 바꾼다: `comma`(쉼표), `to`(`before.join` 뒤 빈칸), `of`(`{all} 중 {v}` 틀, 영어면 `{v} of {all}`). 일본어면 쉼표를 `'、'`로 둔다.
- 스크립트 끝의 `settle`은 지우지 않는다. 값이 바뀌어 선이 글자를 지나가면 바탕색 판을 깔고, 도형이 글자를 덮거나 대비가 모자라면 글자를 위로 올리거나 색을 바꾼다. 견본처럼 문제가 없는 글자는 건드리지 않는다. 글꼴이 온 뒤 한 번만 돈다.
- 다른 언어 덱에서는 표지 제목이 벌집 그림이나 아래 설명에 닿으면 `headFit`이 3.6cqw까지 줄인다. 그래도 닿으면 제목을 줄인다.

### 2.5 조작

- 장은 `<section class="slide" data-id="…">`이고 `.active` 하나만 보인다. 첫 장에만 `active`를 단다.
- 화살표, Space, PageUp, PageDown, Home, End, 무대 좌우 누르기로 넘긴다. `window.showSlide(i)`는 0부터 센다.
- 움직임 효과는 없다. 숫자는 처음부터 최종값을 보인다. 인쇄하면 한 장이 한 쪽으로 나온다.

## 3. 레이아웃 카탈로그

| # | `data-id` | 용도 | 그림 | `DATA`의 값 |
|---|---|---|---|---|
| 01 | `cover` | 표지 | 벌집 바탕과 큰 칸 하나에 바뀌는 결과 | `from`, `head`, `to`, `small` |
| 02 | `brief` | 요약 | 서비스마다 금액을 칸으로 세고 손익분기 매출과 나쁜 경우를 적는다 | `cell`, `rows`, `pick` |
| 03 | `logos` | 진단 | 로고별로 제품을 묶고, 칸을 알아본 비율만큼 채우고 값을 아래에 적는다 | `groups[].items`, `pick`, `full` |
| 04 | `ages` | 인지도 | 연령대마다 고객사와 경쟁사의 칸 | `cell`, `names`, `rows[].a`, `b` |
| 05 | `voices` | 쉬어 가는 장, 인터뷰 | 칸을 세지 않는다. 고객의 말 하나를 아주 크게 적고 조사 결과는 아래에 글로 둔다 | `quote`(줄마다 한 토막), `who`, `parts[].n` |
| 06 | `before` | 바꿀 체계 | 요소마다 줄어드는 빈 칸과 남는 칸 | `join`, `rows[].from`, `to` |
| 07 | `case` | 사례 | 분기마다 인지도 칸이 늘어난다 | `cell`, `cols`, `rows` |
| 08 | `again` | 재계약 | 고객 한 곳이 한 칸 | `rows[].all`, `v` |
| 09 | `weeks` | 일정 | 과제마다 주차 칸과 확정 회의 | `count`, `gates`, `rows` |
| 10 | `team` | 투입 | 역할마다 맡은 주차 | `count`, `rows[].from`, `to` |
| 11 | `goals` | 목표 | 지금 칸과 테두리만 있는 더 올릴 칸 | `rows[].now`, `goal` |
| 12 | `decide` | 회신 요청 | 지급 시점마다 금액 칸과 조건 | `cell`, `rows[].when`, `cond`, `v` |
| 13 | `sums` | 부록 | 손익분기 매출을 칸으로 펴고 공헌이익만큼 채운다. 아래 네 칸에 목표의 산식 | `cell`, `all`, `v`, `tell`, `rows[].v`, `how` |

- 고객의 말은 05다. 실제로 들은 말만 쓰고, 들은 말이 없으면 이 장을 뺀다. 두 줄이 알맞고 한 줄은 16자 안팎이다.
- 사람이나 제품처럼 세는 것은 03, 08, 비율은 04나 07, 전후는 06, 일정은 09다.
- 09의 `gates`는 확정 회의가 있는 주차고 칸 안의 말은 `gateName`(비우면 "확정")이다. 11의 "지금"과 "목표"는 `names`로 바꾼다.
- 09와 10은 같은 함수를 쓴다. 일정 바로 뒤에 투입을 두고 `count`를 같게 해, 같은 주차 눈금으로 누가 그 일을 맡는지 이어 읽게 한다.
- 09와 10을 빼면 이웃한 두 장에 같은 그림을 쓰지 않는다. 장을 빼면 남은 장의 이웃 관계를 다시 본다.
- 장을 빼거나 옮기면 `day`와 `night`를 다시 번갈아 매긴다. 표지는 `night`로 두고 다음 장부터 `day`, `night` 차례로 `<section>`의 클래스를 바꾼다. 그림의 색은 클래스를 따라 바뀌므로 코드는 고치지 않는다. 예: 표지, 02, 06, 09, 12만 쓰면 `night`, `day`, `night`, `day`, `night`다.

## 4. 콘텐츠 규칙

- 흐름은 요약, 진단 셋, 바꿀 체계, 근거 셋, 일정, 목표, 회신 요청이다.
- 인력은 실제로 맡는 주차만 적는다. "전담"이라고 쓰려면 그 기간에 다른 일을 하지 않아야 한다. 겸임이면 비율을 주에 적는다.
- 사례의 성과에는 같은 기간의 광고비처럼 함께 바뀐 조건을 적고, 고객이 공개에 동의했는지 밝힌다.
- 인지도가 매출로 이어진다고 단정하지 않는다. 손익분기 매출과 매출이 그대로일 때의 손실을 함께 적는다.
- 글은 `~함`, `~임` 같은 개조식으로 끝낸다. 한 덱에 말끝은 하나만 쓴다. 숫자로 끝내는 "~임"을 줄이고 동사로 끝낸다.
- 한 장에 결론 하나, 그림 하나, 보조 숫자 둘까지 둔다. 본문은 공백을 빼고 300자 안팎이고, 부록만 450자까지 쓴다. 산식과 가정은 부록 장으로 보낸다.
- 제목은 숫자를 담은 한 주장이고 한 줄에 들어간다. 부제는 그림의 단위와 기준 시점을 적는다. 처음 쓰는 그림에는 "칸 하나 = 제품 1종"처럼 읽는 법을 적는다.
- 숫자가 있는 장에는 `출처:`를 단다. 목표와 전망에는 "목표", "전망"을 붙인다. 비교 집단이 없으면 원인이라고 쓰지 않는다.
- 증가와 감소가 섞이면 기여율의 분모는 같은 방향 항목의 합이고, 주에 분모를 적는다.
- "아젠다", 영어 머리표, 풀이하지 않은 약어, 과장어, 느낌표, em dash와 en dash를 쓰지 않는다. 벌집이나 꿀에 빗댄 표현은 그림 읽는 법에만 쓰고 제목과 문장에는 쓰지 않는다.

표본의 숫자 원장이다. 새 덱도 이런 원장을 먼저 만들고 검산한다.

- 제안 금액 2억 4,000만 원 = 1억 1,000만 + 7,000만 + 6,000만 원 = 지급 네 번의 합.
- 손익분기 매출 8억 원 = 2.4억 원 ÷ 공헌이익률 30%. 2026년 매출 1,840억 원의 0.4%다.
- 제품 11종은 로고 4종에 나뉜다. 인터뷰 48명 = 31 + 9 + 8.
- 인지도는 전체 33%에서 45%, 20대 18%에서 30%가 목표다. 재계약은 23곳 가운데 19곳이다.
- 회사 인지 응답률 43%는 제품 11종의 단순 평균이고, 목표 53%는 로고 D 3종이 나머지 8종의 평균에 닿은 값이다. 가중 평균을 쓰면 가중 기준을 주에 적는다.
- 일정은 12주, 확정 회의는 4, 8, 12주차다.

## 5. 보존, 교체, 추가

### 5.1 보존

- `.sl-frame` 무대, 조작 바, 장 넘김 스크립트, 인쇄 규칙, `data-hd` 구조.
- 색 변수의 역할, Pretendard, 머리글과 본문과 출처의 위치.
- §2.4의 함수와 비례 계산. 칸 수와 값의 비례, 빈 칸의 뜻, 머리줄의 고정 위치.

### 5.2 교체

- 회사 이름, 문서 이름, 제목, 부제, 출처, `aria-label`은 HTML에 있다. 그림의 값, 이름, 단위, 그림 안의 문장은 `DATA`에 있다. 값을 바꾸면 둘을 함께 고친다.
- 주차의 `from`과 `to`는 1부터 센 시작 주와 끝 주다. `count`는 전체 주 수다.
- 고객사 이름은 머리줄마다 나온다. HTML 전체에서 찾아 바꾼다.
- 강조할 항목은 차례가 아니라 `pick`로 고른다.
- 끝나면 견본의 회사 이름, 날짜, 낱말이 남았는지 검색한다.

### 5.3 추가

- 새 장은 §3의 그림 가운데 이웃과 다른 것을 고르거나 §6으로 그린다. 새 `DATA` 항목, `<svg data-fig>`, `scene()`의 이름을 같게 쓴다.
- 사진, 아이콘, 이모지, 다른 소재의 삽화를 더하지 않는다. 회사 로고는 표지에 한 번만 둔다.

### 5.4 장 수, 빠진 자료, 긴 이름

- 견본은 13장이지만 정해진 장 수는 없다. 사용자가 말한 수를 따르고, 말하지 않으면 내용에 맞춰 3~25장으로 만든다.
- 3장은 표지(결론 숫자 셋), 근거 한 장(03이나 06), 결정 요청이다. 4~5장이면 요약과 일정을 더한다.
- 17~25장은 네다섯 장마다 표지를 줄인 구분 장을 두고, 부서나 지역처럼 다른 자료로 본문 그림을 되풀이한다.
- 값이 없으면 `null`로 두어 "자료 없음"으로 보인다. 0으로 바꾸거나 지어내지 않는다.
- 03은 묶음 4개에 제품 14개, 04는 6줄, 05는 답 3가지, 06과 08과 11은 7줄, 09와 10은 9줄에 16주, 07은 8개, 12는 지급 5번과 요청 4개까지 한 장에 넣는다. 더 많으면 장을 나누고 나눈 장끼리 `cell`을 같게 한다.
- 그 밖에 항목이 9개를 넘으면 숨기거나 멋대로 합치지 않는다. 줄을 촘촘하게 하고, 그래도 글자가 16px보다 작아지면 장을 둘로 나눈다.
- 회사 이름은 24자까지 표지와 출처 줄에 들어간다. 더 길면 표지에만 전체 이름을 쓰고 나머지에는 줄임말을 쓴다.

### 5.5 다른 업종에 넣는 법

- 웹사이트 개편은 03을 화면 유형과 버튼 모양의 수로, 사무실 이전은 04를 부서별 만족도로 바꾼다.
- 컨설팅과 교육 제안은 09와 10을 그대로 쓰고 03에 지금의 업무 절차 수를 넣는다.
- 제안사가 작아 사례가 없으면 07과 08을 빼고 시안이나 첫 2주의 작업 계획을 적는다.

## 6. 확장 규칙

| 형식 | 이 템플릿으로 그리는 법 |
|---|---|
| 증감 | 06처럼 줄어든 몫은 빈 칸으로 남긴다. 늘어난 몫은 꿀색 칸으로 잇는다 |
| 전후 비교 | 같은 칸 크기로 두 벌집을 나란히 둔다 |
| 일정 | `span()`으로 주차 칸을 채우고 회의 주차에 표시를 둔다 |
| 비중 | 전체 칸을 두세 색으로 나눈다. 항목이 많으면 줄마다 벌집을 따로 둔다 |
| 음수 | 빈 칸과 `-`를 붙인 값으로 보인다 |
| 100% 초과 | `cell`을 키워 모두 보이고 100%에 해당하는 칸 수를 부제에 적는다 |

- 축의 끝과 배율은 자료의 최댓값에서 계산한다. 네 자리부터 쉼표를 넣고 같은 열이 모두 정수면 `.0`을 붙이지 않고, 소수가 섞이면 자릿수를 맞춘다.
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

- 칸 크기로 값을 나타내기. 이 템플릿은 칸의 수만 쓴다.
- 빈 칸의 뜻을 적지 않기.
- 크림색 장에 꿀색 글자를 쓰기.
- 팀 전체를 전담이라고 쓰고 다른 장에서 겸임이라고 적기.
- 값을 바꾸고 제목, 부제, `aria-label`의 숫자를 그대로 두기.
- 한 장에 표와 그림과 문단을 함께 넣기. 남는 근거는 부록으로 보낸다.

## 9. 출력 계약

- 완성된 단일 HTML 파일 하나를 낸다. 외부 요청은 Pretendard CDN뿐이고 스크립트는 `(() => { … })()` 안에 둔다. "나머지는 동일" 같은 생략을 하지 않는다.
- 길이가 부족하면 장 수나 문장을 줄여서라도 닫는 태그까지 완성한다.
- 사용자에게 보내는 답변은 높임말로, 전체 HTML, 한 줄 요약, 필요하면 가안으로 채운 값과 빈 값을 세 줄 안으로 적는다.

점검표

1. 칸 수 × `cell`이 적힌 값과 같은가.
2. 투입 주차와 일정의 주차가 맞는가.
3. 금액의 합, 지급의 합, 표지의 금액이 같은가. 나쁜 경우가 있는가.
4. 제목이 한 줄이고 결론을 말하는가. 말끝이 한 가지인가.
5. 같은 숫자가 장마다 같은가. 합계와 비율을 다시 계산했는가.
6. 출처 17px, 나머지 16px 이상이고 겹치거나 잘린 글이 없는가.
7. 음수, 0, 100%를 넘는 값, 비어 있는 값이 뜻대로 보이는가.
8. `window.showSlide`가 있고 첫 장만 `active`인가.
9. 인쇄하면 한 장이 한 쪽으로 나오는가.

## 10. PPTX 출력 모드

- `python-pptx`로 13.333in × 7.5in 문서를 만든다. 슬라이드를 통째로 그림 파일로 넣지 않는다.
- 색은 §2.1의 값을 그대로 쓰고, 글꼴은 Latin과 East Asian 모두 `Pretendard`로 지정한다. 1600px이 13.333in, 1px이 0.6pt다. 제목 27~29pt, 부제 14.5pt, 본문 10pt 이상, 출처 10pt다.
- 칸은 기본 육각형 도형을 90도 돌려 뾰족한 쪽이 위로 가게 놓는다. 빈 칸은 테두리만 준다. 무리마다 그룹으로 묶는다.
- 회신 요청 장의 지급 조건은 기본 표로 만든다.
- 그림마다 발표자 노트에 원본 값을 적는다. 정확히 비교할 값은 도형 옆에 글로 남긴다.
- 파일 이름은 `black-yellow-<주제>.pptx`다.

## 11. 우선순위

1. 사용자의 요청과 사용자가 준 값. 준 값은 바꾸지 않는다.
2. 사용자가 명시한 디자인 변경. 요청한 부분만 바꾸고 나머지는 지킨다.
3. 사실과 숫자의 정확성.
4. 칸 수와 값의 일치, 투입과 비용의 정직한 표시.
5. 읽기 쉬움(대비, 글자 크기, 겹침 없음).
6. 이 문서의 색, 격자, 그림 문법.

규칙끼리 부딪치면 위에 있는 것을 따른다. 주제만 받았을 때만 빠진 정보를 가안으로 채우고 답변에서 알린다.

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
<!DOCTYPE html>
<!-- 직접 고칠 때: 글은 화면에 보이는 문장을 찾아 바꾼다. 제목은 40자까지다. 차트 숫자는 DATA에서 바꾸고, 제목과 부제의 숫자는 따로 바꾼다. -->
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>브랜드 리뉴얼 제안</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css">
<style>
:root {
  --soot: #15130F; --soot-lift: #241F18; --soot-line: #51483A; --wax: #FFFBEF; --wax-deep: #F5ECD6; --wax-line: #CFC09F;
  --honey: #FFC21A; --honey-ink: #8A5800; --husk: #BBAB8F; --husk-ink: #655843; --husk-cell: #A08F74;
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
.slide { background: var(--ground); color: var(--ink); }
.night { --ground: var(--soot); --ink: var(--wax); --dim: var(--husk); --glow: var(--honey); --line: var(--soot-line); --cell: var(--husk-cell); --cell-ink: var(--soot); --rim: var(--honey); --patch: var(--soot-lift); }
.day { --ground: var(--wax); --ink: var(--soot); --dim: var(--husk-ink); --glow: var(--honey-ink); --line: var(--wax-line); --cell: var(--soot); --cell-ink: var(--wax); --rim: var(--soot); --patch: var(--wax-deep); }
.slide em { color: var(--glow); }
/* 머리줄은 자리를 고정해, 앞뒤 요소를 지워도 밀리지 않는다 */
.where { position: absolute; left: 6cqw; top: 5.2cqh; font-size: 1.125cqw; font-weight: 800; color: var(--glow); }
.where::before { content: ''; display: inline-block; width: 1.3cqw; height: 1.5cqw; margin-right: 0.7cqw; vertical-align: -0.25cqw; background: var(--honey); clip-path: polygon(50% 0, 100% 25%, 100% 75%, 50% 100%, 0 75%, 0 25%); }
.meet { position: absolute; right: 6cqw; top: 5.2cqh; max-width: 50cqw; font-size: 1.125cqw; font-weight: 700; line-height: 1.6; color: var(--dim); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.claim { position: absolute; left: 6cqw; top: 11.4cqh; font-size: 2.95cqw; font-weight: 850; line-height: 1.15; letter-spacing: -0.035em; white-space: nowrap; }
.scope { position: absolute; left: 6cqw; top: 18.6cqh; font-size: 1.5cqw; font-weight: 700; line-height: 1.35; white-space: nowrap; }
.floor { position: absolute; left: 6cqw; right: 6cqw; top: 26.6667cqh; bottom: 11.1111cqh; }
.floor svg { width: 100%; height: 100%; }
.cite { position: absolute; left: 6cqw; right: 6cqw; bottom: 4.2cqh; display: flex; justify-content: space-between; gap: 3cqw; font-size: 1.0625cqw; line-height: 1.4; color: var(--dim); }
.cite b { flex: none; max-width: 24cqw; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.duo { display: grid; grid-template-columns: 1fr 19cqw; gap: 4cqw; }
.facts { display: grid; grid-auto-rows: 1fr; background: var(--patch); }
.facts div { margin: 0 1.8cqw; display: flex; flex-direction: column; justify-content: center; }
.facts div + div { border-top: 2px solid var(--line); }
.facts b { font-size: 3.1cqw; font-weight: 850; line-height: 1.1; letter-spacing: -0.04em; }
.facts b small { font-size: 0.45em; letter-spacing: 0; }
.facts span { text-wrap: balance; margin-top: 1cqh; font-size: 1.3cqw; font-weight: 600; line-height: 1.45; color: var(--dim); }
.opening svg { position: absolute; right: 0; top: 0; width: 54cqw; height: 100cqh; }
.opening .title { position: absolute; left: 6cqw; top: 14cqh; width: 46cqw; }
.opening .by { width: 42cqw; font-size: 1.3cqw; font-weight: 700; line-height: 1.45; color: var(--dim); }
.opening h1 { margin-top: 3cqh; font-size: 6.2cqw; font-weight: 900; line-height: 1.1; letter-spacing: -0.05em; }
.opening .lead { width: 37cqw; margin-top: 3.2cqh; font-size: 1.5cqw; font-weight: 600; line-height: 1.55; }
.opening .key { position: absolute; left: 6cqw; bottom: 8cqh; width: 37cqw; padding-top: 2cqh; border-top: 2px solid var(--line); font-size: 1.25cqw; font-weight: 700; line-height: 1.5; color: var(--dim); }
@media print { html, body { overflow: visible; } .slide { position: relative !important; opacity: 1 !important; visibility: visible !important; width: 1600px; height: 900px; break-after: page; } .sl-nav { display: none !important; } }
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
<!-- 이 덱의 장치: 육각형 벌집 칸 하나가 단위 하나다. 채운 칸의 수가 값이고 빈 테두리 칸은 남은 몫이나 줄어든 몫이다 -->
<section class="slide active night opening" data-id="cover" data-hd-skip>
  <svg data-fig="cover" viewBox="0 0 864 900" role="img" aria-label="서로 떨어진 벌집 칸 열한 개가 노란 칸 하나로 모이는 그림"></svg>
  <div class="title">
    <p class="by">두레결 디자인 · 2026년 12월 9일 제안</p>
    <h1>브랜드 리뉴얼<br><em>12주 제안</em></h1>
    <p class="lead">한결제과 제품 11종이 로고 4종을 섞어 씀. 12주 동안 2억&nbsp;4,000만&nbsp;원으로 하나의 체계로 묶는 안을 제안함.</p>
  </div>
  <p class="key">벌집 칸 하나가 단위 하나임. 채운 칸은 값,<br>빈 칸은 남은 몫이나 줄어든 몫임</p>
</section>
<section class="slide day" data-id="brief">
  <span class="where">요약</span><span class="meet">한결제과 브랜드 리뉴얼 제안</span>
  <h2 class="claim" data-hd="title"><em>2억 4,000만 원</em>으로 로고 4종을 1종으로 묶음</h2>
  <p class="scope" data-hd="sub">서비스별 제안 금액(칸 하나 = 1,000만 원, 부가세 별도), 회신 요청 기한 12월 16일</p>
  <div class="floor duo" data-hd="body"><svg data-fig="brief" viewBox="0 0 1040 560" role="img" aria-label="아이덴티티 1억 1,000만 원, 자사몰 7,000만 원, 캠페인 6,000만 원"></svg><div class="facts"><div><b>8.0<small>억 원</small></b><span>손익분기 매출(더 팔아야 할 매출). 2026년 매출 1,840억 원의 0.4%</span></div><div><b>-2.4<small>억 원</small></b><span>매출이 그대로일 때의 손실. 한 번에 끝나는 비용임</span></div></div></div>
  <p class="cite"><span>주: 공헌이익률 30%로 계산함(2.4억 원 ÷ 0.3 = 8억 원). 인지도 상승이 매출로 이어진다는 보장은 없음. 산식은 부록</span><b>두레결 디자인</b></p>
</section>
<section class="slide night" data-id="logos">
  <span class="where">진단 · 로고</span><span class="meet">한결제과 브랜드 리뉴얼 제안</span>
  <h2 class="claim" data-hd="title">제품 11종이 로고 <em>4종</em>을 섞어 씀</h2>
  <p class="scope" data-hd="sub">로고별 제품과 한결 제품으로 알아본 비율(칸 하나 = 제품 1종, 채운 넓이 = 알아본 비율)</p>
  <div class="floor" data-hd="body"><svg data-fig="logos" viewBox="0 0 1408 560" role="img" aria-label="단독 로고 D를 쓰는 3종은 12~22%만 한결 제품으로 알아봄"></svg></div>
  <p class="cite"><span>주: 매대 사진을 보고 제조사를 한결제과로 고른 비율. 11종의 단순 평균은 43%. 600명 응답. 출처: 진단 설문(2026.11)</span><b>두레결 디자인</b></p>
</section>
<section class="slide day" data-id="ages">
  <span class="where">진단 · 인지도</span><span class="meet">한결제과 브랜드 리뉴얼 제안</span>
  <h2 class="claim" data-hd="title">20대 인지도는 18%로 경쟁사 41%의 <em>절반 이하</em>임</h2>
  <p class="scope" data-hd="sub">연령대별 보조 인지도(칸 하나 = 5%, 2026년 11월, 600명)</p>
  <div class="floor duo" data-hd="body"><svg data-fig="ages" viewBox="0 0 1040 560" role="img" aria-label="20대 18 대 41, 30대 29 대 44, 40대 38 대 46, 50대 이상 47 대 49%"></svg><div class="facts"><div><b>33<small>%</small></b><span>전체 인지도. 경쟁 3사 평균은 45%</span></div><div><b>1.7<small>%</small></b><span>2026년 매출 성장률. 최근 4년 중 가장 낮음</span></div></div></div>
  <p class="cite"><span>주: 보조 인지도 = 브랜드 이름을 보여 주고 아는지 물은 값. 경쟁사는 제과 매출 상위 3사 평균. 출처: 진단 설문(2026.11)</span><b>두레결 디자인</b></p>
</section>
<section class="slide night" data-id="voices">
  <span class="where">진단 · 인터뷰</span><span class="meet">한결제과 브랜드 리뉴얼 제안</span>
  <h2 class="claim" data-hd="title">48명 중 <em>31명</em>이 한결 제품을 다른 회사 것으로 답함</h2>
  <p class="scope" data-hd="sub">인터뷰에서 한결 제품 5개의 제조사를 물은 결과(명, 2026년 11월)</p>
  <div class="floor" data-hd="body"><svg data-fig="voices" viewBox="0 0 1408 560" role="img" aria-label="20대 쌀과자 구매자의 말: 봉지를 뒤집어 보기 전에는 한결 과자인 줄 몰랐습니다. 2개 이상 틀림 31명, 1개 틀림 9명, 모두 맞힘 8명"></svg></div>
  <p class="cite"><span>주: 2개 이상 틀린 사람을 다른 회사 것으로 답한 사람으로 셈. 출처: 진단 인터뷰 48명(2026.11)</span><b>두레결 디자인</b></p>
</section>
<section class="slide day" data-id="before">
  <span class="where">제안 · 바꿀 체계</span><span class="meet">한결제과 브랜드 리뉴얼 제안</span>
  <h2 class="claim" data-hd="title">로고 4종을 1종으로, 주색 9개를 <em>3개</em>로 줄임</h2>
  <p class="scope" data-hd="sub">브랜드 요소의 수(칸 하나 = 1개, 빈 칸 = 줄어드는 몫)</p>
  <div class="floor" data-hd="body"><svg data-fig="before" viewBox="0 0 1408 560" role="img" aria-label="로고 4에서 1, 주색 9에서 3, 서체 5에서 2, 패키지 틀 11에서 3"></svg></div>
  <p class="cite"><span>주: 신제품 패키지 제작은 7주에서 2주, 매대에서 제품을 찾는 시간은 14초에서 8초가 목표임. 출처: 패키지 전수 검토(2026.12)</span><b>두레결 디자인</b></p>
</section>
<section class="slide night" data-id="case">
  <span class="where">근거 · 사례</span><span class="meet">한결제과 브랜드 리뉴얼 제안</span>
  <h2 class="claim" data-hd="title">온담식품의 인지도가 리뉴얼 뒤 1년 동안 <em>19%p</em> 오름</h2>
  <p class="scope" data-hd="sub">분기별 보조 인지도(칸 하나 = 2%, 분기마다 400명)</p>
  <div class="floor" data-hd="body"><svg data-fig="case" viewBox="0 0 1408 560" role="img" aria-label="2024년 4분기 22%에서 2025년 4분기 41%로 오름"></svg></div>
  <p class="cite"><span>주: 같은 기간 광고비도 늘어 리뉴얼만의 효과로 볼 수 없음. 고객 동의를 받아 공개함. 출처: 온담식품 추적 조사(2025.12)</span><b>두레결 디자인</b></p>
</section>
<section class="slide day" data-id="again">
  <span class="where">근거 · 재계약</span><span class="meet">한결제과 브랜드 리뉴얼 제안</span>
  <h2 class="claim" data-hd="title">고객 23곳 중 <em>19곳</em>이 다시 계약함</h2>
  <p class="scope" data-hd="sub">산업별 고객과 재계약(칸 하나 = 고객 1곳, 빈 칸 = 재계약 없음)</p>
  <div class="floor duo" data-hd="body"><svg data-fig="again" viewBox="0 0 1040 560" role="img" aria-label="식품 9곳 중 8, 유통 7곳 중 6, 금융 4곳 중 3, 그 밖 3곳 중 2"></svg><div class="facts"><div><b>96<small>%</small></b><span>납기 준수율. 최근 3년 110건 중 106건</span></div><div><b>6<small>명</small></b><span>온담식품 리뉴얼에 참여한 이번 팀원</span></div></div></div>
  <p class="cite"><span>주: 재계약하지 않은 4곳은 사업 철수 2곳, 사내 팀 신설 2곳. 출처: 계약 기록(2024~2026.11)</span><b>두레결 디자인</b></p>
</section>
<section class="slide night" data-id="weeks">
  <span class="where">실행 · 일정</span><span class="meet">한결제과 브랜드 리뉴얼 제안</span>
  <h2 class="claim" data-hd="title">확정 회의 <em>3번</em>을 거쳐 12주 안에 납품함</h2>
  <p class="scope" data-hd="sub">과제별 주차(칸 하나 = 1주, 2027년 1월 6일~3월 30일)</p>
  <div class="floor" data-hd="body"><svg data-fig="weeks" viewBox="0 0 1408 560" role="img" aria-label="4주 전략 확정, 8주 아이덴티티 확정, 12주 최종 납품"></svg></div>
  <p class="cite"><span>주: 확정 회의가 1주 늦어지면 뒤 일정도 1주씩 늦어짐. 출처: 작업 계획(2026.12)</span><b>두레결 디자인</b></p>
</section>
<section class="slide day" data-id="team">
  <span class="where">실행 · 투입</span><span class="meet">한결제과 브랜드 리뉴얼 제안</span>
  <h2 class="claim" data-hd="title">팀원 12명이 <em>맡은 주차</em>에 이 일만 함</h2>
  <p class="scope" data-hd="sub">역할별 투입 주차(칸 하나 = 1주, 채운 칸 = 투입)</p>
  <div class="floor" data-hd="body"><svg data-fig="team" viewBox="0 0 1408 560" role="img" aria-label="전략 1~4주, 아이덴티티 4~8주, 패키지 6~10주, 캠페인 7~12주, 디지털 5~12주"></svg></div>
  <p class="cite"><span>주: 디렉터 2명은 다른 일을 함께 맡음(주당 30%와 60%). 팀원은 담당 주차 밖에서 다른 일을 함. 출처: 인력 계획(2026.12)</span><b>두레결 디자인</b></p>
</section>
<section class="slide night" data-id="goals">
  <span class="where">실행 · 목표</span><span class="meet">한결제과 브랜드 리뉴얼 제안</span>
  <h2 class="claim" data-hd="title">2027년 말 보조 인지도 <em>45%</em>를 목표로 함</h2>
  <p class="scope" data-hd="sub">지금 값과 2027년 말 목표(칸 하나 = 5%, 테두리 칸 = 더 올릴 몫)</p>
  <div class="floor duo" data-hd="body"><svg data-fig="goals" viewBox="0 0 1040 560" role="img" aria-label="전체 33에서 45, 20대 18에서 30, 회사 인지 43에서 53%"></svg><div class="facts"><div><b>0<small>원</small></b><span>목표에 못 미칠 때 원인 진단 1회의 추가 비용</span></div><div><b>2<small>주</small></b><span>신제품 패키지 제작 기간 목표. 지금은 7주</span></div></div></div>
  <p class="cite"><span>주: 목표는 지급 조건이 아님. 2027년 12월에 같은 방식으로 600명에게 물음. 출처: 진단 설문, 제안안(2026.12)</span><b>두레결 디자인</b></p>
</section>
<section class="slide day" data-id="decide">
  <span class="where">회신 요청</span><span class="meet">한결제과 브랜드 리뉴얼 제안</span>
  <h2 class="claim" data-hd="title">12월 16일까지 <em>2억 4,000만 원</em> 계약의 회신을 요청함</h2>
  <p class="scope" data-hd="sub">지급 시점과 금액(칸 하나 = 1,000만 원, 부가세 별도)</p>
  <div class="floor" data-hd="body"><svg data-fig="decide" viewBox="0 0 1408 560" role="img" aria-label="착수 7,200만, 전략 확정 4,800만, 아이덴티티 확정 7,200만, 납품 4,800만 원"></svg></div>
  <p class="cite"><span>주: 확정 회의를 통과하지 못하면 다음 지급도 미룸. 아이덴티티만 고르면 1억 1,000만 원, 10주임</span><b>두레결 디자인</b></p>
</section>
<section class="slide night" data-id="sums">
  <span class="where">부록 · 계산 근거</span><span class="meet">한결제과 브랜드 리뉴얼 제안</span>
  <h2 class="claim" data-hd="title">손익분기 매출 <em>8억 원</em>과 목표치의 계산 근거를 적음</h2>
  <p class="scope" data-hd="sub">손익분기 매출 8억 원의 구성(칸 하나 = 1,000만 원, 꿀색 칸 = 공헌이익 30%)</p>
  <div class="floor" data-hd="body"><svg data-fig="sums" viewBox="0 0 1408 560" role="img" aria-label="매출 8억 원 가운데 공헌이익 30%인 2억 4,000만 원이 제안 금액과 같음. 매출 대비 0.4%, 전체 인지도 목표 45%, 20대 30%, 회사 인지 응답률 53%의 산식"></svg></div>
  <p class="cite"><span>주: 공헌이익률 30%는 제안사의 가정임. 한결제과의 실제 값으로 바꾸어 다시 계산함. 영상 제작과 월 단위 운영은 따로 견적함. 출처: 두레결 디자인(2026.12)</span><b>두레결 디자인</b></p>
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
/* 이 덱의 값은 모두 여기 있다. cell은 벌집 칸 하나가 나타내는 양이다 */
const DATA = {
  cover: { from: 11, head: '제품 11종', to: '로고 1종', small: '2억 4,000만 원 · 12주' },
  brief: { cell: 1000, unit: '만 원', pick: '아이덴티티', rows: [{ name: '아이덴티티', note: '로고, 색, 서체, 패키지 틀', v: 11000, text: '1억 1,000만 원' }, { name: '자사몰', note: '화면 24개와 구축', v: 7000 }, { name: '캠페인', note: '출시 캠페인과 매대 홍보물', v: 6000 }] },
  logos: { unit: '%', count: '종', pick: 'D', groups: [{ name: 'A', note: '1998년', items: [['보리건빵', 64], ['양갱', 52]] }, { name: 'B', note: '2009년', items: [['카스텔라', 47], ['웨하스', 39]] }, { name: 'C', note: '2016년', items: [['버터쿠키', 71], ['초코칩', 58], ['약과', 33], ['선물세트', 61]] }, { name: 'D', note: '2021년 이후', items: [['쌀과자', 22], ['감자칩', 15], ['젤리', 12]] }] },
  ages: { cell: 5, unit: '%', names: ['한결제과', '경쟁 3사 평균'], pick: '20대', rows: [{ name: '20대', a: 18, b: 41 }, { name: '30대', a: 29, b: 44 }, { name: '40대', a: 38, b: 46 }, { name: '50대 이상', a: 47, b: 49 }] },
  voices: { unit: '명', quote: ['“봉지를 뒤집어 보기 전에는', '한결 과자인 줄 몰랐습니다.”'], who: '20대 쌀과자 구매자', parts: [{ name: '2개 이상 틀림', n: 31 }, { name: '1개 틀림', n: 9 }, { name: '모두 맞힘', n: 8 }] },
  before: { join: '에서', unit: '개', rows: [{ name: '로고', note: '변형 4개로 씀', unit: '종', from: 4, to: 1 }, { name: '주색', note: '노랑, 먹색, 크림', from: 9, to: 3 }, { name: '서체', note: '제목용, 본문용', unit: '종', from: 5, to: 2 }, { name: '패키지 틀', note: '봉지, 상자, 선물', from: 11, to: 3 }] },
  case: { cell: 2, unit: '%', cols: 3, pick: '2025년 4분기', rows: [{ name: '2024년 4분기', note: '리뉴얼 전', v: 22 }, { name: '2025년 1분기', note: '제품 6종 교체', v: 25 }, { name: '2025년 2분기', note: '제품 8종 교체', v: 31 }, { name: '2025년 3분기', note: '캠페인 시작', v: 36 }, { name: '2025년 4분기', note: '캠페인 지속', v: 41 }] },
  again: { unit: '곳', rows: [{ name: '식품', all: 9, v: 8 }, { name: '유통', all: 7, v: 6 }, { name: '금융', all: 4, v: 3 }, { name: '공공과 교육', all: 3, v: 2 }] },
  weeks: { count: 12, tail: '주', gates: [4, 8, 12], rows: [{ name: '진단과 전략', note: '4주차에 전략 확정', from: 1, to: 4 }, { name: '아이덴티티와 틀', note: '8주차에 아이덴티티 확정', from: 4, to: 8 }, { name: '패키지 11종 적용', note: '교정쇄 승인', from: 9, to: 10 }, { name: '자사몰', note: '화면 디자인과 구축', from: 5, to: 12 }, { name: '캠페인', note: '12주차에 최종 납품', from: 7, to: 12 }] },
  team: { count: 12, tail: '주', rows: [{ name: '브랜드 전략 2명', note: '경력 평균 9년', from: 1, to: 4 }, { name: '아이덴티티 3명', note: '7년', from: 4, to: 8 }, { name: '패키지 2명', note: '6년', from: 6, to: 10 }, { name: '캠페인 2명', note: '8년', from: 7, to: 12 }, { name: '디지털 3명', note: '6년', from: 5, to: 12 }], total: '합계' },
  goals: { cell: 5, unit: '%', rows: [{ name: '전체 인지도', note: '이름을 듣고 아는 비율', now: 33, goal: 45 }, { name: '20대 인지도', note: '격차 23%p의 절반', now: 18, goal: 30 }, { name: '회사 인지 응답률', note: '매대에서 알아본 비율', now: 43, goal: 53 }] },
  decide: { cell: 1000, unit: '만 원', rows: [{ name: '착수', when: '1월 6일', cond: '계약 체결', v: 7200 }, { name: '전략 확정', when: '2월 2일', cond: '4주차 회의 통과', v: 4800 }, { name: '아이덴티티 확정', when: '3월 2일', cond: '8주차 회의 통과', v: 7200 }, { name: '최종 납품', when: '3월 30일', cond: '검수 완료', v: 4800 }], asks: ['범위와 금액 회신', '결정권자 2명 지정', '12월 23일 계약'] },
  /* all은 전체, v는 그 안에서 채울 몫이다 */
  sums: { cell: 1000, all: 80000, v: 24000, tell: ['공헌이익 2억 4,000만 원 = 제안 금액', '변동비 5억 6,000만 원 = 매출의 70%'], rows: [{ name: '매출 대비 비중', v: '0.4%', how: '8억 원 ÷ 2026년 매출 전망 1,840억 원' }, { name: '전체 인지도 목표', v: '45%', how: '지금 33% + 12%p. 경쟁 3사 평균과 같은 수준' }, { name: '20대 인지도 목표', v: '30%', how: '지금 18% + 12%p. 격차 23%p의 절반을 줄임' }, { name: '회사 인지 응답률 목표', v: '53%', how: '로고 D 3종(16%)이 나머지 8종 평균에 닿은 값' }] },
};
const SVGNS = 'http://www.w3.org/2000/svg';
/* 도형 하나를 그려 host에 넣는다 */
const put = (host, name, attrs = {}, words) => { const node = document.createElementNS(SVGNS, name); for (const k in attrs) if (attrs[k] != null) node.setAttribute(k, attrs[k]); if (words != null) node.textContent = words; host.append(node); return node; };
/* 글자 폭 어림값. 자리를 넘는지 볼 때 쓴다 */
/* 단위를 숫자에 붙인다. '$|M'처럼 |를 넣어 적으면 | 앞은 숫자 앞(부호 뒤)에, | 뒤는 숫자 뒤에 붙는다. 값과 단위 사이의 빈칸도 단위에 적는다. plain은 단위만 따로 적을 때 쓴다 */
const glue = (t, u) => { const [a, b] = String(u ?? '').split('|'); return b === undefined ? t + a : /\d/.test(t) ? String(t).replace(/^[+\-−]?/, s => s + a) + b : t; }, plain = u => String(u ?? '').replace('|', '');
/* 한자와 가나는 글자 크기만큼 넓고 빈칸 없이 이어진다. pieces는 줄을 나눌 토막과 토막을 잇는 글자를 돌려준다 */
const FULL = /[\u3000-\u9fff\uf900-\ufaff\uff00-\uff60]/, pieces = s => { s = String(s); if (!FULL.test(s) || /[가-힣]/.test(s) || !Intl.Segmenter) return [s.split(' '), ' ']; const L = []; for (const { segment: q } of new Intl.Segmenter(document.documentElement.lang || 'ja', { granularity: 'word' }).segment(s)) { const z = L[L.length - 1]; if (z && (/^[\s、。，．・：；！？）」』】〉》ー〜％%),.:;!?]/.test(q) || /[（「『【〈《(]$/.test(z) || (/[0-9][万亿億兆千百]?$/.test(z) && !/^[ぁ-んァ-ヶ]/.test(q)))) L[L.length - 1] += q; else L.push(q); } return [L, '']; };
const broad = (words, size) => [...String(words)].reduce((sum, c) => sum + (FULL.test(c) ? 1 : /[가-힣]/.test(c) ? 0.87 : /[MWmw]/.test(c) ? 0.9 : c === '$' ? 0.68 : c === '%' ? 0.92 : /[0-9A-Z+]/.test(c) ? 0.63 : /[ .,·:()]/.test(c) ? 0.3 : 0.6), 0) * size;
/* 글 한 줄. o.w 굵기, o.c 색, o.a 정렬(l, m, r) */
const say = (host, x, y, words, size = 18, o = {}) => put(host, 'text', { x, y, 'font-size': size, 'font-weight': o.w || 600, fill: o.c || 'currentColor', 'text-anchor': { l: 'start', m: 'middle', r: 'end' }[o.a || 'l'], 'letter-spacing': size > 34 ? '-0.03em' : null }, words);
/* 폭에 맞춰 줄을 나눈 글. 쓴 줄 수를 돌려준다 */
const tell = (host, x, y, words, size, room, o = {}) => { const rows = [''], [bits, sp] = pieces(words); bits.forEach(w => { const last = rows.length - 1, next = rows[last] ? rows[last] + sp + w : w; if (rows[last] && broad(next, size) > room) rows.push(w); else rows[last] = next; }); rows.forEach((r, i) => say(host, x, y + i * size * (o.lh || 1.4), r, size, o)); return rows.length; };
/* 그림에 스스로 쓰는 낱말. 바꾸려면 DATA.words에 같은 이름으로 적는다 */
const WORDS = { none: '자료 없음', same: '같음', period: '기간', gate: '확정', was: '전', next: '뒤', now: '지금', goal: '목표', of: '{all} 중 {v}', comma: ', ', to: ' ', ...DATA.words }, NODATA = WORDS.none, none = v => v == null || v === '' || !Number.isFinite(+v);
/* 단위는 숫자가 있을 때만 붙인다 */
const amount = (v, unit = '') => none(v) ? NODATA : glue(comma(v), unit);
/* 자리에 맞춰 줄인 글자 크기. 16보다 작아지지 않는다 */
const snug = (words, room, size) => Math.max(16, Math.min(size, room / (broad(words, 1) || 1)));
/* 적은 소수는 반올림하지 않고 그대로 보인다. 6자리는 더하기에서 생기는 오차만 지운다 */
const comma = v => none(v) ? NODATA : (Math.round(v * 1e6) / 1e6 || 0).toLocaleString('ko-KR', { maximumFractionDigits: 6 });
const signed = v => none(v) ? NODATA : Math.round(v * 1e6) === 0 ? WORDS.same : (v > 0 ? '+' : '-') + comma(Math.abs(v));
/* 빈 값은 더하지 않는다 */
const total = list => list.reduce((a, b) => a + (none(b) ? 0 : b), 0), most = (list, low = 0) => Math.max(low, ...list.filter(v => !none(v)));
/* DATA에 값이 있고 그림 자리가 있을 때만 그린다. 한 장이 잘못돼도 나머지 장은 그려진다 */
const scene = (id, draw) => { const host = document.querySelector(`[data-fig="${id}"]`); if (!host || !DATA[id]) return; try { draw(host, DATA[id], ...(host.viewBox ? [host.viewBox.baseVal.width, host.viewBox.baseVal.height] : [])); } catch (err) { console.warn(id, err.message); } };

const V = Object.fromEntries(['ink', 'dim', 'glow', 'line', 'cell', 'cell-ink', 'rim', 'patch', 'honey', 'soot', 'wax', 'ground'].map(k => [k, `var(--${k})`]));
const S3 = Math.sqrt(3); let clips = 0;
const outline = (cx, cy, r) => 'M' + [0, 1, 2, 3, 4, 5].map(k => `${(cx + r * Math.sin(k * Math.PI / 3)).toFixed(1)} ${(cy - r * Math.cos(k * Math.PI / 3)).toFixed(1)}`).join('L') + 'Z';
/* 육각형을 왼쪽부터 채울 때 넓이가 p가 되는 폭의 비율 */
const share = p => p <= 0.5 ? (Math.sqrt(1 + 6 * Math.max(0, p)) - 1) / 2 : 1 - (Math.sqrt(1 + 6 * Math.max(0, 1 - p)) - 1) / 2;
/* 칸 하나. part가 1보다 작으면 왼쪽부터 그 넓이만큼만 채우고 테두리로 나머지를 보인다 */
function cell(g, cx, cy, r, look = {}) {
  const rr = r * 0.93, part = look.part == null ? 1 : look.part, d = outline(cx, cy, rr); if (r <= 20 && look.dash) look = { ...look, dash: null }; /* 작은 칸에서는 점선이 육각형으로 보이지 않아 실선으로 그린다 */
  if (part >= 1) return put(g, 'path', { d, fill: look.fill || V.honey, stroke: look.edge || 'none', 'stroke-width': look.thick || 2.5, 'stroke-dasharray': look.dash });
  if (part > 0) { const id = `comb-${++clips}`, c = put(g, 'clipPath', { id }); put(c, 'rect', { x: cx - rr, y: cy - rr, width: rr * (1 - S3 / 2) + rr * S3 * share(part), height: rr * 2 }); put(g, 'path', { d, fill: look.fill || V.honey, 'clip-path': `url(#${id})` }); }
  put(g, 'path', { d, fill: 'none', stroke: look.edge || V.line, 'stroke-width': 2, 'stroke-dasharray': look.dash });
}
/* 벌집. n칸을 채우고 all칸까지 빈 칸을 둔다. cols칸마다 줄을 바꾸고 짝수 줄은 반 칸 민다. 쓴 높이를 돌려준다 */
function comb(g, x, y, n, all, r, cols, look = {}) {
  const W = r * S3, count = Math.ceil(Math.max(Math.abs(n), all || 0) - 1e-9), m = Math.abs(n);
  for (let i = 0; i < count; i++) { const row = Math.floor(i / cols), cx = x + (i % cols + 0.5 + (row % 2) / 2) * W, cy = y + r + row * 1.5 * r, part = Math.max(0, Math.min(1, m - i)); cell(g, cx, cy, r, n < 0 ? { part: 0, edge: V.ink, dash: '5 4' } : { part, ...look, edge: part >= 1 ? null : look.blank || V.line, dash: part > 0 ? null : look.dash }); }
  return count ? r * 2 + (Math.ceil(count / cols) - 1) * 1.5 * r : 0;
}
/* 높이와 폭에 맞는 가장 큰 칸 */
function fit(n, w, h, cap = 90) { n = Number.isFinite(n) ? Math.ceil(n) : 0; let best = { r: 1, cols: Math.max(1, n) }; for (let cols = 1; cols <= Math.max(1, n); cols++) { const lines = Math.ceil(n / cols), r = Math.min(cap, w / S3 / (cols + (lines > 1 ? 0.5 : 0)), h / (2 + (lines - 1) * 1.5)); if (r > best.r + 0.01) best = { r, cols }; } return best; }
/* cell을 비우면 가장 큰 값이 열두 칸이 되게 한다 */
const cellOf = (d, list) => d.cell > 0 ? d.cell : most(list.map(v => Math.abs(v || 0))) / 12 || 1;
const rule = (g, y, w) => put(g, 'path', { d: `M0 ${y}H${w}`, stroke: V.line, 'stroke-width': 1.5 });

scene('cover', (g, d) => {
  const r = 74, W = r * S3, spots = [[0, 0], [1.5, 1], [3, 0], [4.5, 1], [0.5, 3], [5, 2], [-0.5, 5], [4.5, 5], [0.5, 7], [2, 8], [3.5, 7]];
  for (let y = 0; y < 9; y++) for (let x = -1; x < 7; x++) put(g, 'path', { d: outline(150 + (x + (y % 2) / 2) * W, 60 + y * 1.5 * r, r * 0.97), fill: 'none', stroke: V.line, 'stroke-width': 1.5, opacity: 0.55, 'data-bleed': '' });
  spots.slice(0, d.from).forEach(([x, y]) => cell(g, 150 + (x + (y % 2 && x % 1 === 0 ? 0.5 : 0)) * W, 60 + y * 1.5 * r, r, { fill: 'var(--husk-cell)' }).setAttribute('data-bleed', ''));
  const cx = 150 + 2.5 * W, cy = 60 + 4 * 1.5 * r; put(g, 'path', { d: outline(cx, cy, 214), fill: V.honey }); say(g, cx, cy - 64, d.head, snug(d.head, 300, 30), { a: 'm', w: 800, c: V.soot }); say(g, cx, cy + 20, d.to, snug(d.to, 340, 72), { a: 'm', w: 900, c: V.soot }); say(g, cx, cy + 72, d.small, snug(d.small, 320, 26), { a: 'm', w: 750, c: V.soot });
});
scene('brief', (g, d, w, h) => {
  const row = h / d.rows.length, left = 280, right = 250, unit = cellOf(d, d.rows.map(r => r.v)), peak = most(d.rows.map(r => Math.abs(r.v || 0) / unit)) || 1, lines = [1, 2, 3].reduce((a, b) => Math.min((w - left - right) / S3 / (Math.ceil(peak / b) + 0.5), (row - 30) / (2 + (b - 1) * 1.5)) > Math.min((w - left - right) / S3 / (Math.ceil(peak / a) + 0.5), (row - 30) / (2 + (a - 1) * 1.5)) ? b : a), cols = Math.ceil(peak / lines), r = Math.min(56, (w - left - right) / S3 / (cols + 0.5), (row - 30) / (2 + (lines - 1) * 1.5));
  d.rows.forEach((q, i) => { const y = i * row, hot = q.name === d.pick, n = (q.v || 0) / unit, hh = r * 2 + (Math.ceil(Math.abs(n) / cols) - 1) * 1.5 * r; if (i) rule(g, y, w); say(g, 0, y + row / 2 - 2, q.name, snug(q.name, left - 16, 28), { w: 850 }); tell(g, 0, y + row / 2 + 30, q.note, 19, left - 30, { c: V.dim }); comb(g, left, y + (row - hh) / 2, n, 0, r, cols, { fill: hot ? V.honey : V.cell }); const told = none(q.v) ? NODATA : q.text || amount(q.v, d.unit); say(g, w - 12, y + row / 2 + 12, told, snug(told, right - 26, none(q.v) ? 24 : 31), { a: 'r', w: 900 }); });
});
scene('logos', (g, d, w, h) => {
  /* 칸 하나가 제품 하나, 채운 넓이가 비율이다. 값은 칸 아래에 적어 칸 안의 넓이가 그대로 보이게 한다 */
  const colsOf = q => Math.max(1, Math.ceil(q.items.length / 2)), n = total(d.groups.map(colsOf)), G = d.groups.length, gap = Math.min(56, 340 / G), W = (w - gap * (G - 1)) / n, deep = Math.max(1, ...d.groups.map(q => Math.ceil(q.items.length / colsOf(q)))), row = (h - 84) / deep, r = Math.max(12, Math.min(W * 0.96 / S3, (row - 66) / 2)), full = d.full || 100; let x = 0;
  d.groups.forEach(q => {
    const cols = colsOf(q), hot = q.name === d.pick, gw = cols * W, more = [q.note, d.count ? q.items.length + d.count : ''].filter(Boolean).join(WORDS.comma), ns = snug(q.name, gw * 0.5, 46), nw = broad(q.name, ns);
    say(g, x + 4, 42, q.name, ns, { w: 900, c: hot ? V.glow : V.ink }); say(g, x + nw + 16, 42, more, snug(more, gw + gap - nw - 24, 21), { w: 700, c: V.dim }); put(g, 'path', { d: `M${x + 4} 60H${x + gw - 4}`, stroke: hot ? V.honey : V.line, 'stroke-width': hot ? 4 : 2 });
    q.items.forEach(([t, v], i) => { const cx = x + (i % cols + 0.5) * W, y = 84 + Math.floor(i / cols) * row, p = none(v) ? 0 : v / full, num = amount(v, d.unit), s = snug(num, W * 0.52, none(v) ? 20 : 36), nw2 = broad(num, s), room = W - nw2 - 14, side = broad(t, 20) <= room;
      cell(g, cx, y + r, r, p > 0 ? { part: Math.min(1, p), fill: hot ? V.honey : V.cell, edge: hot ? V.honey : V.cell } : { part: 0, edge: p < 0 ? V.ink : V.cell, dash: none(v) || p < 0 ? '5 4' : null });
      const by = y + r * 2 + 34, left = cx - (side ? nw2 + 8 + broad(t, 20) : nw2) / 2; say(g, left, by, num, s, { w: 900, c: hot ? V.glow : V.ink });
      if (side) say(g, left + nw2 + 8, by, t, 20, { w: 750 }); else say(g, cx, by + 24, t, snug(t, W - 8, 20), { a: 'm', w: 750 }); }); x += gw + gap; });
});
scene('ages', (g, d, w, h) => {
  const row = (h - 40) / d.rows.length, left = 170, unit = cellOf(d, d.rows.flatMap(q => [q.a, q.b])), peak = most(d.rows.flatMap(q => [q.a, q.b])) / unit || 1, r = Math.min(45, (w - left - 130) / S3 / Math.ceil(peak), (row - 22) / 4);
  [[V.honey, d.names[0]], [V.cell, d.names[1]]].forEach(([c, t], i) => { cell(g, 14 + left + i * 220, 15, 13, { fill: c, edge: i ? null : V.rim }); say(g, left + 38 + i * 220, 22, t, snug(t, i ? 400 : 172, 21), { w: 800 }); });
  d.rows.forEach((q, i) => { const y = 40 + i * row, hot = q.name === d.pick; if (i) rule(g, y, w); say(g, 0, y + row / 2 + 10, q.name, snug(q.name, left - 14, 28), { w: 850 }); [q.a, q.b].forEach((v, k) => { const yy = y + (row - r * 4) / 2 + k * r * 2; comb(g, left, yy, (v || 0) / unit, 0, r, 99, { fill: k ? V.cell : V.honey, blank: V.rim }); say(g, left + Math.ceil((v || 0) / unit) * r * S3 + 16, yy + r + Math.min(10, r * 0.5), amount(v, d.unit), Math.max(16, Math.min(none(v) ? 22 : k ? 26 : 32, r * 1.7)), { w: 900, c: hot && !k ? V.glow : k ? V.dim : V.ink }); }); });
});
/* 쉬어 가는 장: 칸을 세지 않고 고객의 말 하나를 크게 보인다. quote는 줄마다 한 토막씩 적는다. 조사 결과는 아래에 글로만 적는다 */
scene('voices', (g, d, w, h) => {
  const lines = [d.quote || []].flat(), size = Math.min(112, 270 / Math.max(1, lines.length), ...lines.map(q => (w - 20) / broad(q, 1))), slot = w / Math.max(1, d.parts.length), low = h - 118;
  lines.forEach((q, i) => say(g, 0, 40 + size * (0.85 + i * 1.28), q, size, { w: 900, c: V.glow }));
  if (d.who) say(g, 4, 40 + size * (0.85 + (lines.length - 1) * 1.28) + 72, d.who, 30, { w: 700, c: V.dim });
  put(g, 'path', { d: `M0 ${low}H${w}`, stroke: V.line, 'stroke-width': 2 });
  d.parts.forEach((p, k) => { const t = amount(p.n, d.unit), big = none(p.n) ? 26 : 64, nx = broad(t, big) + 14, tight = nx + broad(p.name, 26) > slot - 16; say(g, k * slot, low + (tight ? 58 : 82), t, tight ? Math.min(44, big) : big, { w: 900, c: k ? V.ink : V.glow }); say(g, k * slot + (tight ? 0 : nx), low + (tight ? 96 : 78), p.name, tight ? snug(p.name, slot - 16, 24) : 26, { w: 750 }); });
});
scene('before', (g, d, w, h) => {
  const row = h / d.rows.length, left = 260, right = 300, peak = most(d.rows.flatMap(q => [q.from, q.to])) || 1, r = Math.min(62, (w - left - right) / S3 / Math.ceil(peak), (row - 16) / 2);
  d.rows.forEach((q, i) => { const y = i * row + row / 2; if (i) rule(g, i * row, w); say(g, 0, y - 2, q.name, snug(q.name, left - 14, 30), { w: 850 }); say(g, 0, y + 30, q.note, snug(q.note || '', left - 14, 20), { c: V.dim }); const u = q.unit || d.unit, open = none(q.from) || none(q.to), t = open ? `${d.was || WORDS.was} ${amount(q.from, u)}${WORDS.comma}${d.next || WORDS.next} ${amount(q.to, u)}` : `${amount(q.from, u)}${d.join}${WORDS.to}${amount(q.to, u)}`; /* 바꾼 뒤를 모르면 지금 있는 수만 테두리 칸으로 보인다 */ if (none(q.to)) comb(g, left, y - r, 0, q.from || 0, r, 99, { blank: V.dim }); else comb(g, left, y - r, q.to, q.from, r, 99, { edge: V.rim, blank: V.dim, dash: '6 5' }); say(g, w, y + 14, t, snug(t, right - 10, 38), { a: 'r', w: 900 }); });
});
const span = (g, d, w, h) => {
  const count = d.count || most(d.rows.map(q => q.to)) || 1, left = 330, r = Math.min(60, (w - left) / S3 / count, (h - 40) / d.rows.length / 2.1), W = r * S3, row = (h - 40) / d.rows.length, x = w - W * count, slim = Math.min(1, row / 62);
  for (let k = 1; k <= count; k++) say(g, x + (k - 0.5) * W, 22, k + d.tail, snug(k + d.tail, W - 2, 20), { a: 'm', w: (d.gates || []).includes(k) ? 900 : 700, c: (d.gates || []).includes(k) ? V.glow : V.dim });
  d.rows.forEach((q, i) => { const y = 40 + i * row + row / 2; rule(g, 40 + i * row, w); const open = none(q.from) || none(q.to), note = open ? `${q.note}${WORDS.comma}${WORDS.period} ${NODATA}` : q.note; say(g, 0, y - 2, q.name, snug(q.name, left - 10, 27 * slim), { w: 850 }); say(g, 0, y + 28 * slim, note, snug(note, left - 10, 20 * slim), { c: V.dim }); for (let k = 1; k <= count; k++) { const on = !open && k >= q.from && k <= q.to, gate = on && (d.gates || []).includes(k) && k === q.to; cell(g, x + (k - 0.5) * W, y, r, on ? { fill: d.gates && !gate ? V.cell : V.honey, edge: V.ground } : { part: 0 }); if (gate && r > 26) say(g, x + (k - 0.5) * W, y + 8, d.gateName || WORDS.gate, snug(d.gateName || WORDS.gate, r * 1.6, Math.min(22, r * 0.5)), { a: 'm', w: 850, c: V.soot }); } });
};
scene('weeks', span); scene('team', span);
scene('case', (g, d, w, h) => {
  const unit = cellOf(d, d.rows.map(q => q.v)), cols = d.cols || 4, col = w / d.rows.length, peak = Math.max(1, Math.ceil(most(d.rows.map(q => Math.abs(q.v || 0))) / unit)), low = h - 84, r = Math.min((col - 40) / S3 / (cols + 0.5), (low - 64) / (2 + (Math.ceil(peak / cols) - 1) * 1.5));
  d.rows.forEach((q, i) => { const x = i * col, hot = q.name === d.pick, n = (q.v || 0) / unit, c = Math.ceil(Math.abs(n) - 1e-9); let top = low; for (let k = 0; k < c; k++) { const line = Math.floor(k / cols), cy = low - r - line * 1.5 * r; top = Math.min(top, cy - r); cell(g, x + (k % cols + 0.5 + (line % 2) / 2) * r * S3, cy, r, n < 0 ? { part: 0, edge: V.ink, dash: '5 4' } : { part: Math.min(1, n - k), fill: hot ? V.honey : V.cell, edge: hot ? V.rim : n - k < 1 ? V.cell : null }); }
    say(g, x + 4, top - 16, amount(q.v, d.unit), snug(amount(q.v, d.unit), col - 10, none(q.v) ? 24 : hot ? 52 : 38), { w: 900, c: hot ? V.glow : V.ink }); say(g, x + 4, h - 40, q.name, snug(q.name, col - 12, 24), { w: 850 }); say(g, x + 4, h - 10, q.note, snug(q.note, col - 12, 20), { c: V.dim }); });
});
scene('again', (g, d, w, h) => { const row = h / d.rows.length, left = 200, peak = most(d.rows.flatMap(q => [q.all, q.v])) || 1, r = Math.min(66, (w - left - 210) / S3 / Math.ceil(peak), (row - 14) / 2); d.rows.forEach((q, i) => { const y = i * row + row / 2; if (i) rule(g, i * row, w); say(g, 0, y + 10, q.name, snug(q.name, left - 14, 28), { w: 850 }); if (!none(q.v)) comb(g, left, y - r, q.v, q.all, r, 99, { blank: V.dim, dash: '6 5' }); const t = none(q.all) ? amount(q.v, d.unit) : WORDS.of.replace('{all}', () => amount(q.all, d.unit)).replace('{v}', () => amount(q.v, d.unit)); say(g, w - 10, y + 12, t, snug(t, 200, 30), { a: 'r', w: 900 }); }); });
scene('goals', (g, d, w, h) => {
  const row = h / d.rows.length, left = 270, unit = cellOf(d, d.rows.flatMap(q => [q.goal, q.now])), peak = most(d.rows.flatMap(q => [q.goal, q.now])) / unit || 1, r = Math.min(40, (w - left - 200) / S3 / Math.ceil(peak), (row - 30) / 2);
  d.rows.forEach((q, i) => { const y = i * row + row / 2, W = r * S3, n = (q.now || 0) / unit, m = (q.goal || 0) / unit; if (i) rule(g, i * row, w); say(g, 0, y - 4, q.name, snug(q.name, left - 14, 28), { w: 850 }); say(g, 0, y + 28, q.note, snug(q.note || '', left - 14, 20), { c: V.dim }); for (let k = 0; k < Math.ceil(Math.max(m, n) - 1e-9); k++) { const cx = left + (k + 0.5) * W; /* 목표가 지금보다 낮으면 줄일 칸을 빈 점선 칸으로 보인다 */ cell(g, cx, y, r, !none(q.goal) && m < n && k >= m - 1e-9 ? { part: 0, edge: V.cell, dash: '6 5' } : n - k >= 1 ? { fill: V.cell } : { part: Math.max(0, n - k), fill: V.cell, edge: none(q.goal) ? V.cell : V.honey, dash: none(q.now) ? '6 5' : null }); } const names = d.names || [WORDS.now, WORDS.goal], bare = none(q.goal), big = bare ? `${names[0]} ${amount(q.now, d.unit)}` : amount(q.goal, d.unit); say(g, w - 10, y + 2, big, snug(big, 190, bare ? 30 : 54), { a: 'r', w: 900, c: bare ? V.ink : V.glow }); say(g, w - 10, y + 36, bare ? `${names[1]} ${NODATA}` : `${names[0]} ${amount(q.now, d.unit)}`, 22, { a: 'r', w: 750, c: V.dim }); });
});
/* 부록: 전체 칸 가운데 채운 칸이 제안 금액이다. 아래 줄은 값, 이름, 산식 */
scene('sums', (g, d, w, h) => {
  const unit = cellOf(d, [d.all]), n = (d.v || 0) / unit, all = (d.all || 0) / unit, f = fit(Math.max(n, all), w, 250, 44); for (let i = 0; i < Math.ceil(all - 1e-9); i++) { const line = Math.floor(i / f.cols), p = Math.max(0, Math.min(1, n - i)); cell(g, (i % f.cols + 0.5 + (line % 2) / 2) * f.r * S3, f.r + line * 1.5 * f.r, f.r, p >= 1 ? {} : { part: p, fill: p ? V.honey : null, edge: V.dim }); }
  d.tell.forEach((t, i) => { const x = i * w / 2; cell(g, x + 16, 296, 15, i ? { part: 0, edge: V.dim } : {}); say(g, x + 42, 304, t, snug(t, w / 2 - 60, 24), { w: 800, c: i ? V.ink : V.glow }); });
  const col = w / d.rows.length; rule(g, 340, w); d.rows.forEach((q, i) => { const x = i * col; say(g, x, 410, q.v, 54, { w: 900 }); say(g, x, 450, q.name, snug(q.name, col - 30, 24), { w: 850, c: V.glow }); tell(g, x, 486, q.how, 20, col - 50, { c: V.dim }); });
});
scene('decide', (g, d, w, h) => {
  const col = w / d.rows.length, top = 230, unit = cellOf(d, d.rows.map(q => q.v)), peak = Math.ceil(most(d.rows.map(q => q.v)) / unit) || 1, f = fit(peak, col - 50, top - 10, 60);
  d.rows.forEach((q, i) => { const x = i * col, n = (q.v || 0) / unit; comb(g, x, 0, n, 0, f.r, f.cols, { edge: V.rim, blank: V.rim }); say(g, x + 2, top + 56, amount(q.v, d.unit), snug(amount(q.v, d.unit), col - 14, 40), { w: 900 }); say(g, x + 2, top + 96, q.name, snug(q.name, col - 14, 27), { w: 850, c: V.glow }); say(g, x + 2, top + 128, `${q.when}${WORDS.comma}${q.cond}`, snug(`${q.when}${WORDS.comma}${q.cond}`, col - 14, 21), { w: 700, c: V.dim }); });
  const y = h - 130, cw = w / d.asks.length; d.asks.forEach((t, i) => { const x = i * cw; put(g, 'path', { d: `M${x} ${y + 65}l30 -65H${x + cw - 40}l30 65l-30 65H${x + 30}Z`, fill: V.cell }); say(g, x + cw / 2 - 5, y + 76, `${i + 1}. ${t}`, snug(`${i + 1}. ${t}`, cw - 80, 32), { a: 'm', w: 850, c: V['cell-ink'] }); });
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
/* 다른 언어로 만든 덱에서만 돈다. 표지 제목이 왼쪽 자리(38cqw)를 넘어 벌집 그림에 닿거나 아래 설명에 닿으면 글자를 줄인다 */
const headFit = () => { if (/^ko/.test(document.documentElement.lang || 'ko')) return; const s = document.querySelector('.slide.opening'), h = s && s.querySelector('h1'), box = s && s.querySelector('.title'), key = s && s.querySelector('.key'); if (!h) return; const F = s.getBoundingClientRect(); if (!F.width) return;
  const over = () => { const g = document.createRange(); g.selectNodeContents(h); return g.getBoundingClientRect().right > F.left + F.width * 0.432 || (key && box.getBoundingClientRect().bottom > key.getBoundingClientRect().top - F.height * 0.02); };
  for (let z = 6.2; z > 3.6 && over();) { z -= 0.1; h.style.fontSize = z.toFixed(1) + 'cqw'; } };
/* 웹폰트가 오기 전에 재면 폭이 달라 엉뚱한 자리에 판이 깔리므로 글꼴이 온 뒤 한 번만 본다. 글꼴이 4초 안에 오지 않으면 기다리지 않는다 */
let seen = false; const finish = () => { if (seen) return; seen = true; headFit(); settleAll(); }; if (document.fonts) { document.fonts.ready.then(finish); setTimeout(finish, 4000); } else finish();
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


