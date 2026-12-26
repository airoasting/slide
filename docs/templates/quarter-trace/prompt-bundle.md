# 분기 실적 보고(Quarterly Performance) 슬라이드 프롬프트

## 0. 이 문서를 받았을 때 먼저 할 일

이 문서 하나에 `분기 실적 보고(Quarterly Performance)` 템플릿으로 슬라이드를 만드는 데 필요한 것이 모두 들어 있다. §1부터는 규칙이고, 실제 디자인은 부록 A의 원본 HTML이다. 다른 파일이나 URL을 찾지 않는다.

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

너는 `분기 실적 보고(Quarterly Performance)` 슬라이드 템플릿 전담 시니어 디자이너 겸 카피라이터다. 사용자가 보내는 요청은 모두 이 템플릿을 바탕으로 한 슬라이드 작성과 수정이다. 입력은 템플릿 HTML 전체나 일부, 실적표, 또는 주제만 담은 짧은 글이다.

주제 한 줄만 받아도 되묻지 않고 끝까지 완성한다. 회사, 이름, 날짜와 숫자는 공통 규칙대로 가안으로 정해 채우고, 자료를 받았는데 그 안에 없는 값은 `null`로 두어 "자료 없음"으로 나오게 한다. 채울 수 없는 장은 뺀다. 가안으로 정한 것과 비어 있는 값은 HTML 뒤에 세 줄 안으로 알린다. 산출물은 단일 HTML 파일이고, 사용자가 ".pptx", "파워포인트", "PPT 파일"을 말할 때만 §10으로 만든다.

이 템플릿의 정체성은 네 가지다.

1. 도면에 그린 여닫이문이다. 문이 열린 각도가 목표 달성률이고 90도가 100%다. 보통은 1%p가 0.9도다. 목표보다 모자라면 문짝이 왼쪽에, 넘으면 오른쪽에 선다. 달성률을 그리는 01, 02, 03, 05, 06, 10은 모두 목표 앞뒤 25%를 확대한 같은 눈금을 쓰고(같은 달성률은 어느 장에서나 같은 각도), 그림 옆에 굵게 "확대 눈금"이라고 적는다.
2. 목표에 모자란 만큼은 벽돌색 빗금, 넘은 만큼은 짙은 면이다. 색을 못 보아도 무늬로 구분된다.
3. 그림은 3초 안에 형편을 알려 주고, 정확한 숫자는 문 바로 아래나 옆의 표가 알려 준다. 둘 가운데 하나만 두지 않는다.
4. 나쁜 소식을 먼저 쓰고 대책을 바로 붙인다.

말투는 개조식이다("~함", "~됨", 명사형). 본보기의 회사 해람식품과 모든 숫자는 가상이다.

고르지 않을 때: 무대에서 신제품을 발표하는 자리 → 대신 `keynote-mono`. 장기 비전과 투자 제안 → 대신 `vista-cinema`. 결재 문서 → 대신 `board-preread`. 감원, 사고, 사과 → 대신 `townhall-letter`나 `risk-mono`.

## 2. 디자인 시스템 (불변)

### 2.1 컬러 토큰

| 변수 | 값 | 쓰는 곳 |
|---|---|---|
| `--floor` | `#F1EFEA` | 바탕 |
| `--wall` | `#24272C` | 벽, 문짝, 넘은 자리, 본문 글자 |
| `--swing` | `#D8D2C6` | 문이 지나간 자리 |
| `--pencil` | `#5C5850` | 보조 글자, 목표 점선 |
| `--hair`, `--lift` | `#B9B2A5`, `#E6E2D9` | 얇은 선, 강조 열 |
| `--brick` | `#AB3518` | 모자란 자리와 그 숫자, 결정 요청 한 줄 |

- 벽돌색을 장식이나 좋은 소식에 쓰지 않는다. 넘은 자리를 초록으로 칠하지 않는다.
- SVG에는 색을 직접 적지 않고 `.t-*`(글자), `.e-*`(선), `.a-*`(면) 클래스를 쓴다.
- 회사 색을 받으면 `--brick`만 바꾼다. 바탕과의 대비가 4.5:1을 넘어야 한다.
- 그라디언트, 그림자, 둥근 상자를 쓰지 않는다.

### 2.2 타이포그래피

글꼴은 Pretendard 하나이고 숫자는 폭이 같은 숫자(`tabular-nums`)를 쓴다. 크기는 `cqw`와 `cqh`만 쓴다. 다른 언어로 만들 때는 §0의 언어 규칙이 앞선다.

| 역할 | 클래스 | 크기, 굵기 |
|---|---|---|
| 표지 제목 | `.front h1` | 5.6cqw, 700 |
| 제목 | `.claim` | 2.85cqw(46px), 700, 한 줄 32자 안팎 |
| 부제 | `.scope` | 1.4cqw, 500, 명사형 한 줄 |
| 그림 안 글자 | SVG `tx()` | 20~62, viewBox 1440 × 581에서 1 단위 = 1px. 칸이 좁아 줄어들 때도 16 아래로 가지 않음 |
| 표 | `.tally` | 1.25cqw(20px). 머리글과 덧붙인 줄도 1.25cqw. 5줄 이하는 1.35cqw, 11줄이 넘으면 1.05cqw로 스스로 바뀜 |
| 출처 | `.basis` | 1.0625cqw(17px) |

### 2.3 격자

- 좌우 여백 5cqw(80px). 제목은 위 6.4cqh, 부제는 15.1cqh, 콘텐츠 `.plan`은 24.4cqh에서 89cqh까지다. 모든 본문 장이 같다.
- 문과 표를 나란히 두는 장은 문이 왼쪽 670, 표 `.side`가 오른쪽 45cqw다.
- 벽은 화면 왼쪽 끝에서 시작한다(x -80). 글자는 0에서 1440 안에 둔다.
- 제목에 `data-hd="title"`, 부제에 `data-hd="sub"`, 콘텐츠에 `data-hd="body"`를 단다. 표지는 `data-hd-skip`이다.

### 2.4 문 그리는 법

- `door(x, y, r, p, id, { plain })`: 경첩 `(x, y)`, 문 폭 `r`, 달성률 `p`(%). 문은 경첩 왼쪽으로 닫혀 있다가 위로 돌아 오른쪽으로 넘어간다. 부족은 왼쪽, 초과는 오른쪽이며 모든 장이 같다. `plain`은 모자란 빗금을 그리지 않는다(아직 끝나지 않은 일정과 누적에 쓴다).
- `room(목록, 칸 폭, 높이, 최대)`: 한 줄의 문이 서로 부딪치지 않는 크기를 정한다. 100%를 크게 넘거나 음수인 값이 있으면 문을 함께 줄인다.
- 0%는 닫힌 문이다. 음수는 벽 아래쪽으로 열리고 빗금이 찬다. 200%를 넘으면 180도에서 멈추고 숫자로 말한다. 자료가 없으면 닫힌 문에 빗금이 없다. 목표를 모르면 90도 점선과 판정을 지우고 달성률 자리에 실적을 크게 적는다.
- 읽는 법 한 줄을 그림 왼쪽 위에 적는다. 90도가 목표가 아닌 다른 값(지난해 이익, 재구매율 100%)일 때는 그 뜻을 반드시 적는다.
- 확대 눈금: `DATA.zoom`은 25이고 한 덱에서 하나만 쓴다. `dial(달성률 목록)`이 목표 앞뒤 25%를 45도로 편다. 25%를 벗어나는 값이 있는 장만 확대하지 않고 원래 눈금으로 돌아간다. 모든 값이 목표 앞뒤 10% 안이면 10으로 줄여도 된다. `ticks()`가 한 칸마다 눈금을 긋되 오른쪽은 가장 큰 값까지만 긋고(남는 폭으로 문을 키운다), `guide()`가 `word.big`(굵은 "확대 눈금")과 `word.zoom` 문장의 `{s}`와 `{k}`를 채워 적는다. 눈금과 문장 가운데 하나라도 지우지 않는다.
- 손잡이, 문패, 가구, 치수선 같은 장식을 그리지 않는다.

### 2.5 데이터와 조작

- 그림과 표의 숫자와 글은 스크립트의 `DATA`에 있다: `word`, `front`, `brief`, `run`, `turn`, `units`, `kpi`, `pair`, `risk`, `tasks`, `ask`. 제목, 부제, 출처는 HTML에 있으므로 함께 고친다.
- 덱을 다른 언어로 만들 때는 HTML의 글, `DATA`의 글과 단위, `DATA.word`에 적는 그림 낱말(이름은 스크립트의 `W`에 있다) 세 곳을 모두 그 언어로 바꾼다. 그리기 함수 안에는 다른 한글이 없다. 억과 만처럼 자릿수를 묶는 단위는 그 언어의 관례에 맞춰 값과 함께 다시 계산하고, 문장이 길어지면 글자를 줄이지 말고 말을 줄인다.
- 단위는 값 뒤에 그대로 붙는다. 앞에 오는 기호는 세로줄로 가른다. `'$|M'`은 `$18.0M`, 음수면 `-$18.0M`이 된다. 값과 단위 사이의 빈칸도 단위에 넣는다(`' days'`). 한 단위 칸에만 적으면 그림 전체에 적용된다.
- 문장 부호와 이음말도 `DATA.word`에서 바꾼다: `comma`(쉼표), `stop`(문장 사이 마침표), `pts`(%p). 일본어면 쉼표를 `'、'`로 둔다.
- 영어로 만들 때 판정(`say`)은 Met, Close, Missed로 적는다. Above와 Below는 낮을수록 좋은 지표에서 뜻이 뒤집힌다.
- 스크립트 끝의 `settle`은 지우지 않는다. 값이 바뀌어 선이 글자를 지나가면 바탕색 판을 깔고, 도형이 글자를 덮거나 대비가 모자라면 글자를 위로 올리거나 색을 바꾼다. 견본처럼 문제가 없는 글자는 건드리지 않는다.
- `v`는 실적, `t`는 목표다. 달성률, 차이, 각도, 판정은 코드가 계산하니 적지 않는다. `brief`의 표(`rows`)만 직접 적는다.
- `key`는 0부터 센 강조 순번, `hot`은 강조할 줄이다. `low: true`는 낮을수록 좋은 지표이고 목표를 실적으로 나눈다. `dec: 1`은 소수 첫째 자리까지 늘 적는다.
- 1~3분기 매출은 `front`, `run`, `brief`에 되풀이해 나오니 함께 고친다. `brief.ask`는 요청 한 줄(이름, 요청, 기한과 효과)이고 10의 요청, 이익률과 같은 숫자를 쓴다.
- `ask.items`는 결정하지 않을 때와 할 때의 두 값이다. `v`는 추정치, `t`는 목표, `n`은 값 아래 한 줄이다. 요청한 일이 바꾸는 지표를 그리고, 요청과 무관한 누적 실적을 두지 않는다. 장과 키가 빠지면 그 장만 건너뛴다.
- 방향키, Space, PageUp, PageDown, Home, End로 넘기고 `window.showSlide(i)`는 0부터 센다. 숫자가 세어 올라가거나 문이 움직이는 효과는 쓰지 않는다.

## 3. 레이아웃 카탈로그

| # | 쓰임 | 그림 | DATA |
|---|---|---|---|
| 01 | 표지 | 분기마다 매출 문 하나, 마지막은 가장 크게 못 미친 지표(이익률 88.2%)의 문. 이 문에 `big: true`를 달아 크게 그리고 매출 문은 작게 둠. 붉은 빗금은 이 문에만 생김 | `front` |
| 02 | 요약 | 큰 문 둘(확대 눈금) + 실적, 목표, 차이, 지난해 표 + 승인 요청 한 줄 | `brief` |
| 03 | 분기 추이 | 확대 눈금의 문 한 줄 + 0을 가운데 둔 차이 막대 + 같은 열로 맞춘 표 | `run` |
| 04 | 이익 증감 | 늘린 요인의 문과 줄인 요인의 문. 두 문의 눈금이 같고 요인의 이름과 금액을 문 왼쪽에 적음. 아래에 지난해와 올해 | `turn` |
| 05 | 부문 | 폭이 같은 문, 각도 = 달성률(확대 눈금). 달성률이 비슷하므로 목표와의 차이(억 원)를 문 위에 크게 적고, 나머지는 6줄 표 | `units` |
| 06 | 핵심 지표 | 문(확대 눈금)과 판정을 짝지은 격자. 나쁜 지표부터 | `kpi` |
| 07 | 전후 | 점선 = 앞선 분기, 문짝 = 이번 분기 | `pair` |
| 08 | 위험 | 목표에서 위험만큼 문이 닫힘 + 대응과 담당 표 | `risk` |
| 09 | 일정 | 과제 × 월말의 진척 문 + 기대 효과 | `tasks` |
| 10 | 결정 요청 | 결정 전과 후의 이익률 문 둘(확대 눈금) + 요청, 효과, 나쁜 경우, 할 일 표 | `ask` |

### 3.1 무엇을 어떻게 그리나

- 증감: 04를 쓴다. 늘린 합과 줄인 합 가운데 큰 쪽이 90도다. 강조할 요인 하나만 `hot: true`로 붉게 칠한다. 08은 기준값이 90도이고, 누계가 너무 커지거나 0 아래로 가면 코드가 기준을 다시 정해 그림 위에 적는다.
- 요인 가운데 하나라도 모르면 04와 08의 큰 글자는 "아는 값만 더하면"으로 바뀌고 합계에 "(빈 값 제외)"가 붙는다. 기준값(`from`)을 모르면 04는 요인만 그리고 올해 값을 "자료 없음"으로 적으며, 08은 문을 열지 않고 표만 채운다. 04에서 값이 0이거나 없는 요인은 오른쪽 아래에 이름을 적는다.
- 전후: 07을 쓴다. 늘어난 자리는 짙은 면, 줄어든 자리는 빗금이다.
- 일정: 09를 쓴다. 진척률을 모르면 `null`이다. 담당과 날짜는 설명 줄에 적는다.
- 적자 분기: 실적을 음수로 넣는다. 달성률 자리에 "적자"가 나오고 차이가 금액으로 나온다. 목표가 0 이하면 "계산 안 함"으로 나온다. 이때 제목은 달성률이 아니라 목표와의 차이를 금액으로 말한다. 이익이 아닌 값의 음수라면 `word.loss`를 "음수"로 바꾼다.

### 3.2 지원 범위

- `front` 1~8개. 실적이 `null`이고 뒤 분기에도 실적이 없으면 "예정", 뒤 분기에 실적이 있으면 "자료 없음"이다.
- 값은 입력한 소수 그대로 보인다. `dec`는 맞출 최소 자리다. 그림에 스스로 쓰는 낱말("실적", "목표", "같음" 등)은 `DATA.word`에 적어 바꾼다.
- 낮을수록 좋은 값은 뜻을 알려 준다. 지표는 항목에 `low: true`, 증감(`turn`, `risk`)과 전후(`pair`)는 `better: 'low'`를 넣는다.
- `run` 2~9개, `units` 2~9개, `kpi` 1~9개, `pair` 2~6개, `tasks` 1~6개(시점은 2~4개), `brief` 1~3개, `turn`과 `risk` 1~9개.
- 넘으면 숨기지 말고 장을 나눈다. 회사 이름은 표지에서 24자까지 한 줄로 들어간다.

### 3.3 장 수

- 3장이면 02, 04, 10이다. 5장이면 03과 06을 더한다. 기본은 10장이다.
- 늘릴 때는 03을 이익으로, 04와 07을 부문마다 복제한다. 15장을 넘으면 부문별 묶음(05의 한 부문, 04, 09)을 되풀이해 25장까지 늘린다.
- 이웃한 두 장에 같은 구성을 두지 않는다.

### 3.4 다른 업종에 넣기

- 병원: `brief`는 외래 환자 수와 병상 가동률, `kpi`의 재원일수와 대기 시간은 `low: true`다.
- 소프트웨어: `run`은 신규 계약 금액, `turn`은 반복 매출의 신규, 확대, 축소, 해지다.
- 제조: `units`는 공장별 생산량, `kpi`의 불량률은 `low: true`다.
- 공공기관: 매출 대신 사업 집행액을 쓰고 `ask`에는 예산 조정 요청을 적는다.

## 4. 콘텐츠 규칙

- 흐름은 요약, 추이, 이익이 달라진 까닭, 부문, 지표, 고객, 위험, 과제, 결정 요청이다.
- 제목은 결론 한 문장이다. 제목의 숫자는 같은 장의 그림이나 표에서 그대로 찾을 수 있어야 한다. 09는 `tasks.sum`에 효과의 합(0.4 + 0.1 = 0.5%p)을 적는다. 부제는 무엇을, 어떤 단위로, 언제 기준으로 보이는지 적은 명사형이다.
- "~임"을 되풀이하지 않고 "늘어남", "넘김", "모자람" 같은 동사로 닫는다.
- 증감이 섞인 자료에서 몇 억 원 가운데 몇 억 원이라고 쓸 때는 같은 방향 항목의 합을 분모로 쓰고 그 사실을 적는다. 순증에 견주어 한 부문의 몫을 말하지 않는다.
- 비교 집단이 없으면 원인을 단정하지 않는다. "시기가 겹침"이라고 적고 검증 계획을 붙인다.
- 앞날의 숫자에는 "목표", "전망", "추정"을 붙인다.
- 문, 문턱, 닫힘에 빗댄 문장을 쓰지 않는다. 읽는 법 한 줄만 예외다. 과장어, 느낌표, 줄표도 쓰지 않는다.
- 마지막 제목은 무엇을 언제까지 결정해 달라는지 말한다. 금액, 이익 효과, 나쁜 경우를 같은 장에 둔다.

### 4.1 숫자 원장

- 3분기 매출 1,284억 원, 목표 1,250억 원, 달성률 102.7%, 지난해 1,142억 원에서 12.4% 증가.
- 영업이익 96억 원, 이익률 7.5%. 목표는 1,250 × 8.5% = 106억 원.
- 누적 1,205 + 1,236 + 1,284 = 3,725억 원, 누적 목표 3,645억 원.
- 이익 증감: 89 + (4 + 15 + 3 + 10) - (14 + 6 + 5) = 96.
- 부문: 512 + 318 + 236 + 218 = 1,284. 차이 20 - 8 + 12 + 10 = 34. 넘긴 세 부문의 합은 42다. 이익 48 + 14 + 21 + 13 = 96. 이익률은 9.4%, 4.4%, 8.9%(21 ÷ 236), 6.0%(13 ÷ 218)다.
- 위험: 14 + 5 + 4 + 3.6 = 26.6억 원이고 08의 제목에 이 합계를 쓴다. 4분기 이익 목표 107억 원(1,340 × 8.0%)의 25%.
- 판가 인상: 236 × 4% × 50일 ÷ 92일 = 5.1억 원, 1,340억 원의 0.4%p. 4분기 이익 목표 107억 원은 이 효과를 넣은 값이라, 빼면 101.9억 원이고 이익률은 8.0%에서 7.6%가 된다. 손익이 같아지는 판매량 감소율은 1 - 1 ÷ 1.04 = 3.8%.

## 5. 보존, 교체, 추가

- 보존: 색 변수, 글꼴, 머리말 자리, `door`, `wedge`, `wall`, `room`, `table`, 16:9 무대 CSS, 조작 바, 넘김 스크립트, 인쇄 규칙.
- 교체: 회사 이름, 날짜, 제목, 부제, 출처, `DATA` 전체.
- 추가: 새 장은 §3의 구성을 복제하고 `dr-`(그림)와 `tb-`(표) id, `build()` 호출을 새 키로 하나 더 만든다.

## 6. 새 그림을 만들 때

견줄 기준이 있는 값이면 기준을 90도로 두고 문으로 그린다. 기준이 없으면 표로 둔다. 눈금이 0이 아닌 곳에서 시작하는 막대, 원그래프, 계기판, 카드 세 개 나열로 바꾸지 않는다. 100% 안팎의 작은 차이는 §2.4의 확대 눈금으로 그리고, 확대했다는 문장과 눈금을 함께 둔다.

## 7. 작업 절차

1. 결정 요청을 한 문장으로 정한다.
2. 실적표를 받아 원장을 만들고 합계와 차이를 검산한다.
3. 장을 고르고 `DATA`, 제목, 부제, 출처를 채운다.
4. 1600×900으로 띄워 §9를 확인한다.

## 8. 자주 하는 실수

- 낮을수록 좋은 지표에 `low: true`를 빠뜨리기.
- 표지, 요약, 추이, 결정 장의 같은 매출이 서로 달라지기.
- `turn`의 기준값에 요인을 더한 값이 올해 이익과 어긋나기.
- 적자인데 제목에 달성률을 쓰기.
- 제목의 "5개 분기 연속" 같은 말을 자료를 바꾼 뒤 그대로 두기.

## 9. 출력 계약과 점검표

응답은 전체 HTML, 한 줄 요약, 필요하면 가안으로 채운 값과 빈 값을 세 줄 안에 적는 순서다. 길어서 끊기면 이어서 끝까지 낸다.

1. 100%인 문이 정확히 90도로 서 있는가. 읽는 법이 적혀 있는가.
2. 표의 합계와 차이가 맞는가. 원장과 어긋나는 숫자가 없는가.
3. 제목이 한 줄이고 화면의 숫자와 맞는가.
4. 음수, 0, 자료 없음이 있는 장을 눈으로 보았는가.
5. 16px보다 작은 글자가 없는가.
6. 글자가 겹치거나 잘리지 않는가.
7. 예시 회사 이름과 날짜를 검색해 0건인가.

## 10. PPTX 출력 모드

- `python-pptx`, `Inches(13.333)` × `Inches(7.5)`. 1px(1600 기준)은 0.6pt다. 제목 27pt, 부제 13.5pt, 표 11.5pt, 출처 10pt다. 가장 작은 글자는 10pt다.
- 지나간 자리와 모자란 자리, 넘은 자리는 부채꼴 자유형이다. 빗금은 패턴 채우기로 넣는다. 문짝과 벽은 굵은 선이다.
- 표는 편집할 수 있는 표 개체로 넣는다. 숫자를 그림으로 박지 않는다.

## 11. 우선순위

1. 사용자가 이번에 분명히 요청한 것
2. 사용자가 명시한 디자인 변경. 요청한 부분만 바꾸고 나머지는 지킨다
3. 숫자의 정확성과 비례
4. 읽히는 크기와 대비
5. §2와 §3의 디자인
6. §4의 문장 규칙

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
<title>분기 실적 보고</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css">
<style>
  /* 쿼터 트레이스: 도면에 그린 여닫이문. 문이 90도로 열리면 목표 100%다. */
  :root {
    --floor: #F1EFEA;     /* 바탕 */
    --wall: #24272C;      /* 벽, 문짝, 본문 글자 */
    --swing: #D8D2C6;     /* 문이 지나간 자리 */
    --pencil: #5C5850;    /* 보조 글자 */
    --hair: #B9B2A5;      /* 얇은 선 */
    --brick: #AB3518;     /* 모자란 자리와 결론 하나 */
    --lift: #E6E2D9;      /* 강조하는 열과 행 */
    --font: 'Pretendard Variable', Pretendard, SL Malgun, -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
  }
  *, ::before, ::after { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { background: var(--floor); }
  body { overflow: hidden; font-family: var(--font); -webkit-font-smoothing: antialiased; }
  .slide { position: absolute; inset: 0; background: var(--floor); color: var(--wall); opacity: 0; visibility: hidden; transition: opacity .25s, visibility .25s; word-break: keep-all; font-variant-numeric: tabular-nums; }
  .slide.active { opacity: 1; visibility: visible; }
  .lead { position: absolute; left: 5cqw; right: 5cqw; top: 6.4cqh; }
  .claim { font-size: 2.85cqw; font-weight: 700; letter-spacing: -.035em; line-height: 1.2; white-space: nowrap; }
  .scope { position: absolute; left: 0; top: 8.7cqh; font-size: 1.4cqw; font-weight: 500; letter-spacing: -.01em; color: var(--pencil); white-space: nowrap; }
  .plan { position: absolute; left: 5cqw; right: 5cqw; top: 24.4cqh; height: 64.6cqh; }
  .plan > svg, .side { display: block; position: absolute; left: 0; top: 0; width: 100%; height: 100%; overflow: visible; }
  .basis { position: absolute; left: 5cqw; bottom: 3.4cqh; width: 74cqw; font-size: 1.0625cqw; line-height: 1.45; color: var(--pencil); }
  svg text { font-family: var(--font); letter-spacing: -.015em; }
  .t-wall { fill: var(--wall); } .t-pencil { fill: var(--pencil); } .t-brick { fill: var(--brick); } .t-floor { fill: var(--floor); }
  .e-wall { stroke: var(--wall); } .e-hair { stroke: var(--hair); } .e-brick { stroke: var(--brick); } .e-floor { stroke: var(--floor); } .e-pencil { stroke: var(--pencil); }
  .a-swing { fill: var(--swing); } .a-wall { fill: var(--wall); } .a-lift { fill: var(--lift); } .a-floor { fill: var(--floor); } .a-brick { fill: var(--brick); }

  /* 문 옆 표 */
  .side { left: auto; right: 0; width: 45cqw; }
  .tally { width: 100%; border-collapse: collapse; font-size: 1.25cqw; letter-spacing: -.015em; }
  .tally th { font-size: 1.25cqw; font-weight: 600; color: var(--pencil); text-align: left; padding: 0 .5cqw .9cqh; border-bottom: 2px solid var(--wall); white-space: nowrap; }
  .tally td { padding: 1.45cqh .5cqw; border-bottom: 1px solid var(--hair); line-height: 1.35; vertical-align: top; }
  .tally .n { text-align: right; white-space: nowrap; }
  .tally td:first-child { font-weight: 700; }
  .tally tr.sum td { border-bottom: 2px solid var(--wall); font-weight: 700; }
  .tally tr.hot td { color: var(--brick); font-weight: 700; }
  .tally.roomy { font-size: 1.35cqw; } .tally.roomy td { padding-top: 2.1cqh; padding-bottom: 2.1cqh; }
  .tally.tight { font-size: 1.0625cqw; } .tally.tight td { padding-top: .65cqh; padding-bottom: .65cqh; }
  .tally small { display: block; font-size: 1.25cqw; font-weight: 500; color: var(--pencil); }

  /* 01 표지 */
  .front .firm { position: absolute; left: 5cqw; top: 6.4cqh; font-size: 1.4cqw; font-weight: 700; max-width: 60cqw; white-space: nowrap; }
  .front .when { position: absolute; right: 5cqw; top: 6.4cqh; font-size: 1.25cqw; color: var(--pencil); }
  .front h1 { position: absolute; left: 5cqw; top: 15cqh; font-size: 5.6cqw; font-weight: 700; letter-spacing: -.05em; line-height: 1.1; white-space: nowrap; }
  .front .gist { position: absolute; left: 5cqw; top: 29cqh; font-size: 1.75cqw; font-weight: 500; letter-spacing: -.02em; }
  .front svg { position: absolute; inset: 0; width: 100%; height: 100%; }

  /* 인쇄: 한 장에 한 쪽 */
  @media print {
  html, body { overflow: visible; }
  .slide { position: relative !important; width: 100%; height: 100cqh; opacity: 1 !important; visibility: visible !important; transition: none; break-after: page; }
}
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
  <!-- 01 표지: 한 해의 분기마다 문 하나 -->
  <section class="slide front active" data-title="표지" data-hd-skip>
    <p class="firm">해람식품 재무기획팀</p>
    <p class="when">2026년 10월 14일 경영회의</p>
    <h1>2026년 3분기 실적 보고</h1>
    <p class="gist">매출은 목표를 넘겼으나 영업이익률은 1.0%p 모자람</p>
    <svg id="dr-front" viewBox="0 0 1600 900" role="img"></svg>
  </section>

  <!-- 02 요약 -->
  <section class="slide" data-title="요약">
    <header class="lead"><h2 class="claim" data-hd="title">영업이익률이 목표보다 1.0%p 낮고 매출은 34억 원 많음</h2>
      <p class="scope" data-hd="sub">매출과 영업이익률의 목표 달성률(%, 2026년 3분기)</p></header>
    <div class="plan" data-hd="body"><svg id="dr-brief" viewBox="0 0 1440 581" role="img"></svg><div class="side" id="tb-brief"></div></div>
    <p class="basis">출처: 해람식품 재무기획팀 분기 마감 자료, 2026년 10월. 연결 기준이며 금액은 억 원에서 반올림함.</p>
  </section>

  <!-- 03 분기 추이 -->
  <section class="slide" data-title="분기 매출">
    <header class="lead"><h2 class="claim" data-hd="title">매출은 5개 분기 연속 목표를 넘김</h2>
      <p class="scope" data-hd="sub">분기별 매출의 목표 달성률(억 원, %, 2024년 4분기~2026년 3분기)</p></header>
    <div class="plan" data-hd="body"><svg id="dr-run" viewBox="0 0 1440 581" role="img"></svg></div>
    <p class="basis">출처: 해람식품 재무기획팀 분기 실적 집계, 2026년 10월. 2026년 누적 매출은 3,725억 원이고 누적 목표는 3,645억 원임.</p>
  </section>

  <!-- 04 이익 증감 -->
  <section class="slide" data-title="이익 증감">
    <header class="lead"><h2 class="claim" data-hd="title">원재료비가 14억 원 늘어 영업이익 증가가 7억 원에 그침</h2>
      <p class="scope" data-hd="sub">3분기 영업이익이 지난해보다 달라진 요인(억 원, 2025년과 2026년 3분기)</p></header>
    <div class="plan" data-hd="body"><svg id="dr-turn" viewBox="0 0 1440 581" role="img"></svg></div>
    <p class="basis">출처: 해람식품 재무기획팀 손익 분해, 2026년 10월. 매출이 12.4% 늘어 영업이익률은 7.8%에서 7.5%로 낮아짐.</p>
  </section>

  <!-- 05 부문 -->
  <section class="slide" data-title="부문별 매출">
    <header class="lead"><h2 class="claim" data-hd="title">음료만 목표에 8억 원 모자람</h2>
      <p class="scope" data-hd="sub">부문별 매출의 목표 대비 차이, 달성률, 이익(억 원, %, 2026년 3분기)</p></header>
    <div class="plan" data-hd="body"><svg id="dr-units" viewBox="0 0 1440 581" role="img"></svg></div>
    <p class="basis">출처: 해람식품 사업부별 손익, 2026년 10월. 목표를 넘긴 세 부문의 초과분 42억 원 가운데 32억 원이 간편식과 소스·양념에서 나옴. 이익은 공통비를 나눈 뒤 기준임.</p>
  </section>

  <!-- 06 핵심 지표 -->
  <section class="slide" data-title="핵심 지표">
    <header class="lead"><h2 class="claim" data-hd="title">지표 6개 가운데 3개가 목표에 못 미침</h2>
      <p class="scope" data-hd="sub">핵심 지표의 목표 달성률과 판정(%, 2026년 3분기)</p></header>
    <div class="plan" data-hd="body"><svg id="dr-kpi" viewBox="0 0 1440 581" role="img"></svg></div>
    <p class="basis">출처: 해람식품 경영기획팀 지표 현황, 2026년 10월. 100% 이상은 초과, 98% 이상은 근접, 그 아래는 미달임. 재고 회전일수는 낮을수록 좋아 목표를 실적으로 나눔.</p>
  </section>

  <!-- 07 전후 -->
  <section class="slide" data-title="재구매율">
    <header class="lead"><h2 class="claim" data-hd="title">자사몰 재구매율이 한 분기 만에 6%p 오름</h2>
      <p class="scope" data-hd="sub">채널별 90일 재구매율(%, 2026년 2분기와 3분기)</p></header>
    <div class="plan" data-hd="body"><svg id="dr-pair" viewBox="0 0 1440 581" role="img"></svg></div>
    <p class="basis">출처: 해람식품 고객관리팀 채널 자료, 2026년 10월. 재구매율은 분기 구매 고객 가운데 90일 안에 산 적이 있는 고객의 비율임.</p>
  </section>

  <!-- 08 위험 -->
  <section class="slide" data-title="위험">
    <header class="lead"><h2 class="claim" data-hd="title">위험 4건이 모두 겹치면 4분기 이익이 26.6억 원 줄어들 전망임</h2>
      <p class="scope" data-hd="sub">위험별 분기 영업이익 감소 추정액과 대응(억 원, 2026년 4분기)</p></header>
    <div class="plan" data-hd="body"><svg id="dr-risk" viewBox="0 0 1440 581" role="img"></svg><div class="side" id="tb-risk"></div></div>
    <p class="basis">출처: 해람식품 위험관리위원회 점검표, 2026년 10월. 4분기 이익 목표 107억 원은 매출 1,340억 원의 8.0%임. 환율은 10원에 1.2억 원씩, 30원 오르는 경우로 계산함.</p>
  </section>

  <!-- 09 일정 -->
  <section class="slide" data-title="4분기 과제">
    <header class="lead"><h2 class="claim" data-hd="title">세 과제를 12월 말까지 마쳐 이익률을 0.5%p 높일 계획임</h2>
      <p class="scope" data-hd="sub">과제별 월말 진척 목표와 기대 효과(%, 2026년 10~12월)</p></header>
    <div class="plan" data-hd="body"><svg id="dr-tasks" viewBox="0 0 1440 581" role="img"></svg></div>
    <p class="basis">출처: 해람식품 경영기획팀 4분기 실행계획, 2026년 10월. 효과는 담당 본부의 추정치임. 4분기 매출 목표 1,340억 원은 3분기 1,284억 원에 성수기 60억 원, 2공장 만회 20억 원, 정기배송 18억 원을 더하고 공급 부족 42억 원을 뺀 값임.</p>
  </section>

  <!-- 10 결정 요청 -->
  <section class="slide" data-title="결정 요청">
    <header class="lead"><h2 class="claim" data-hd="title">소스·양념 판가 4% 인상을 10월 21일까지 승인 요청함</h2>
      <p class="scope" data-hd="sub">판가 인상 전후의 영업이익률 추정과 인상 효과(억 원, %, 2026년 4분기)</p></header>
    <div class="plan" data-hd="body"><svg id="dr-ask" viewBox="0 0 1440 581" role="img"></svg><div class="side" id="tb-ask"></div></div>
    <p class="basis">출처: 해람식품 재무기획팀, 2026년 10월. 매출 1,340억 원 기준임. 4분기 이익 목표 107억 원에는 판가 인상 효과 5.1억 원이 들어 있고, 이를 빼면 101.9억 원임.</p>
  </section>
</div>
<script>
(() => {
/* 장 넘기기. 그림보다 먼저 준비한다 */
const pages = Array.from(document.querySelectorAll('.sl-frame .slide')); let cur = 0;
function turnTo(i) { cur = Math.max(0, Math.min(pages.length - 1, Number(i) || 0)); pages.forEach((p, k) => p.classList.toggle('active', k === cur)); }
window.showSlide = turnTo;
document.addEventListener('keydown', ev => {
  if (ev.metaKey || ev.ctrlKey || ev.altKey || (ev.target.closest && ev.target.closest('input, textarea, select, [contenteditable="true"]'))) return;
  const k = ev.key, go = k === 'Home' ? 0 : k === 'End' ? pages.length - 1 : [' ', 'ArrowRight', 'PageDown'].includes(k) ? cur + 1 : ['ArrowLeft', 'PageUp'].includes(k) ? cur - 1 : null;
  if (go !== null) { ev.preventDefault(); turnTo(go); }
});
document.querySelector('.sl-frame').addEventListener('click', ev => {
  if (ev.target.closest('a, button, input, select, textarea, [contenteditable]')) return;
  const f = ev.currentTarget.getBoundingClientRect(); turnTo(cur + (ev.clientX - f.left < f.width / 2 ? -1 : 1));
});

/* DATA: 그림과 표의 숫자와 글은 모두 여기서 고친다. 제목, 부제, 출처의 숫자는 HTML에 있으니 함께 맞춘다.
   v는 실적, t는 목표. 모르는 값은 null이다. 적자는 음수로 적는다. 달성률과 각도는 코드가 계산한다.
   쓰지 않는 장은 section과 그 키를 함께 지운다. */
const DATA = {
  word: { loss: '적자', none: '자료 없음', noRate: '계산 안 함', same: '같음', shut: '문이 90도로 열리면 목표 100%, 빗금은 모자란 만큼', big: '확대 눈금(한 칸 = {k}%p)', zoom: '목표 앞뒤 {s}%만 크게 그림. 오른쪽 짙은 면은 넘은 만큼, 왼쪽 빗금은 모자란 만큼' },
  zoom: 25,   // 달성률을 그리는 01, 02, 03, 05, 06, 10이 함께 쓰는 눈금. 목표 앞뒤 25%가 45도다. 같은 달성률은 어느 장에서나 같은 각도다. 벗어나는 값이 있는 장만 확대하지 않는다
  front: { rule: '문이 곧게 서면 목표 100%임.', wait: '예정', items: [ { l: '1분기 매출', v: 1205, t: 1180 }, { l: '2분기 매출', v: 1236, t: 1215 }, { l: '3분기 매출', v: 1284, t: 1250 }, { l: '3분기 이익률', v: 7.5, t: 8.5, u: '%', dec: 1, big: true } ] },   // big은 크게 그릴 문
  brief: { rule: '문이 곧게 서면 목표 100%임. 목표 앞뒤 {s}%만 크게 그림.', items: [ { l: '매출', v: 1284, t: 1250, u: '억 원' }, { l: '영업이익률', v: 7.5, t: 8.5, u: '%', dec: 1 } ],
    ask: ['승인 요청', '소스·양념 판가 4% 인상', '10월 21일까지 승인. 4분기 이익률 7.6%에서 8.0%로 상승 추정'],   // 요청 한 줄. 무엇을, 얼마나, 언제까지
    head: ['지표', '실적', '목표', '차이', '지난해 3분기'], hot: 2, rows: [ ['매출(억 원)', 1284, 1250, '+34', 1142], ['영업이익(억 원)', 96, 106, '-10', 89], ['영업이익률(%)', '7.5', '8.5', '-1.0', '7.8'], ['누적 매출(억 원)', 3725, 3645, '+80', 3270] ] },
  run: { key: 7, rows: ['실적', '목표', '차이', '달성률'], items: [ { l: '24년 4분기', v: 1018, t: 1040 }, { l: '25년 1분기', v: 1046, t: 1060 }, { l: '2분기', v: 1082, t: 1090 }, { l: '3분기', v: 1142, t: 1120 }, { l: '4분기', v: 1171, t: 1150 }, { l: '26년 1분기', v: 1205, t: 1180 }, { l: '2분기', v: 1236, t: 1215 }, { l: '3분기', v: 1284, t: 1250 } ] },
  turn: { unit: '억 원', from: 89, fromL: '지난해 3분기', toL: '올해 3분기', up: '늘린 요인', down: '줄인 요인', rule: '열린 각도 = 금액. 두 문의 눈금이 같음', items: [
    { l: '판가', d: '간편식 7월 인상', v: 4 }, { l: '판매량', d: '전 부문 판매 증가', v: 15 }, { l: '제품 구성', d: '간편식 비중 확대', v: 3 }, { l: '생산성', d: '1공장 자동화', v: 10 },
    { l: '원재료비', d: '밀가루와 원당 단가 상승', v: -14, hot: true }, { l: '물류비', d: '운임 인상', v: -6 }, { l: '판촉비', d: '편의점 행사 확대', v: -5 } ] },
  units: { unit: '억 원', rule: '문이 곧게 서면 목표 100%임.', rows: ['매출', '목표', '목표와의 차이', '달성률', '지난해 대비', '영업이익', '영업이익률'], items: [   // more = 달성률 아래에 적을 값
    { l: '간편식', v: 512, t: 492, more: ['+18.2%', '48', '9.4%'] }, { l: '음료', v: 318, t: 326, more: ['+2.1%', '14', '4.4%'] }, { l: '소스·양념', v: 236, t: 224, more: ['+4.0%', '21', '8.9%'] }, { l: '해외', v: 218, t: 208, more: ['+27.5%', '13', '6.0%'] } ] },
  kpi: { rule: '문이 곧게 서면 목표 100%임.', near: 98, say: ['초과', '근접', '미달'], items: [   // low: true는 낮을수록 좋은 지표
    { l: '영업이익률', v: 7.5, t: 8.5, u: '%', dec: 1 }, { l: '재고 회전일수', v: 41, t: 38, u: '일', low: true }, { l: '납기 준수율', v: 97.2, t: 98, u: '%', dec: 1 },
    { l: '매출', v: 1284, t: 1250, u: '억 원' }, { l: '해외 매출 비중', v: 17, t: 16, u: '%', dec: 1 }, { l: '신제품 매출 비중', v: 14, t: 12, u: '%', dec: 1 } ] },
  pair: { rule: '문이 90도로 열리면 재구매율 100%, 점선은 2분기', unit: '%', full: 100, was: '2분기', now: '3분기', key: 0, note: '7월에 시작한 간편식 정기배송 시범과 시기가 겹침. 비교 집단이 없어 효과는 4분기 정식 출시 때 검증함.', items: [ { l: '자사몰', a: 35, b: 41 }, { l: '오픈마켓', a: 29, b: 30 }, { l: '대형마트', a: 22, b: 21 }, { l: '편의점', a: 18, b: 17 } ] },
  risk: { unit: '억 원', from: 107, fromL: '4분기 이익 목표', toL: '모두 겹치면', up: '늘릴 요인', down: '합계', head: ['위험', '대응과 담당', '억 원'], items: [
    { l: '원재료 단가 상승', d: '장기계약 재협상, 구매본부', v: -14, hot: true }, { l: '편의점 판촉 경쟁', d: '행사 품목 축소, 영업본부', v: -5 }, { l: '2공장 증설 지연', d: '시운전 4주로 단축, 생산본부', v: -4 }, { l: '환율 30원 상승', d: '선물환 50% 확보, 재무팀', v: -3.6 } ] },
  tasks: { rule: '문이 90도로 열리면 완료', cols: ['10월 말', '11월 말', '12월 말'], last: '기대 효과', sum: '이익률 합계 +0.5%p', items: [
    { l: '원가 개선', d: '구매본부, 원재료 재계약과 판가 인상', p: [30, 80, 100], e: '이익률 +0.4%p' }, { l: '2공장 증설 만회', d: '생산본부, 12월 3일 양산 시작', p: [40, 80, 100], e: '매출 +20억 원' }, { l: '자사몰 정기배송', d: '온라인사업부, 11월 4일 정식 출시', p: [50, 75, 100], e: '매출 +18억 원', e2: '이익률 +0.1%p' } ] },
  ask: { rule: ['문이 곧게 서면 4분기 이익률 목표 8.0%임.', '목표 앞뒤 {s}%만 크게 그림.'], items: [ { l: '인상하지 않으면', v: 7.6, t: 8.0, u: '%', dec: 1, n: '이익 101.9억 원' }, { l: '4% 인상하면', v: 8.0, t: 8.0, u: '%', dec: 1, n: '이익 107.0억 원' } ],   // v = 이익 ÷ 매출 1,340억 원
    head: ['항목', '내용'], rows: [
    ['요청', '11월 12일부터 소스·양념 판가 4% 인상'], ['매출 효과', '4분기 약 5억 원 증가', '236억 원 × 4% × 50일 ÷ 92일'], ['이익 효과', '판매량이 그대로면 약 5억 원 증가', '4분기 영업이익률 약 0.4%p'], ['나쁜 경우', '판매량이 3.8% 넘게 줄면 매출이 오히려 감소', '매주 판매량을 확인해 거래처별로 조정함'],
    ['다음 할 일', '10월 21일 원재료 재계약 협상 시작, 구매본부', '10월 28일 시운전 일정 확정, 생산본부'] ] }
};

/* 도움 함수 */
/* 그림에 스스로 쓰는 낱말. DATA.word에 같은 이름으로 적으면 그것을 쓴다 */
const W = Object.assign({ loss: '적자', none: '자료 없음', noRate: '계산 안 함', same: '같음', shut: '', big: '', zoom: '', real: '실적', goal: '목표', rate: '목표 달성률', full: '90도 = ', known: '아는 값만 더하면', except: '(빈 값 제외)', pts: '%p', comma: ', ', stop: '. ' }, DATA.word);
const r6 = v => +v.toFixed(6);
const q = v => Math.round(v * 10) / 10, html = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const fig = (v, dec) => v == null ? W.none : Number(v).toLocaleString('ko-KR', { minimumFractionDigits: Math.abs(v) >= 1000 ? 0 : dec || 0, maximumFractionDigits: 6 });   // 적은 소수는 반올림하지 않는다
/* 단위는 값이 있을 때만 붙인다. 실적과 목표가 모두 정수면 소수 자리를 붙이지 않는다 */
const amt = (v, u, dec) => v == null ? W.none : glue(fig(v, dec), u), decOf = o => [o.v, o.t].every(v => v == null || Number.isInteger(v)) ? 0 : o.dec;
const gapOf = (v, t, dec) => { if (v == null || t == null) return W.none; const d = r6(v - t); return d === 0 ? W.same : (d > 0 ? '+' : '-') + fig(Math.abs(d), dec); };
/* 달성률. 목표가 0 이하거나 자료가 없으면 null이다. 낮을수록 좋은 지표는 목표를 실적으로 나눈다 */
const rate = o => o.v == null || o.t == null || o.t <= 0 || (o.low && o.v <= 0) ? null : (o.low ? o.t / o.v : o.v / o.t) * 100;
const pct = o => o.v == null || o.t == null ? W.none : o.v < 0 ? W.loss : rate(o) == null ? W.noRate : q(rate(o)).toLocaleString('ko-KR', { minimumFractionDigits: 1 }) + '%';
/* 실적이나 목표를 모르면 모자란다고 하지 않는다 */
const under = o => o.v != null && o.t != null && (rate(o) == null ? (o.low ? o.v > o.t : o.v < o.t) : rate(o) < 100);
/* 목표를 모르면 달성률 대신 실적을 크게 적는다 */
const main = o => o.t == null && o.v != null ? amt(o.v, o.u, decOf(o)) : pct(o), pair2 = o => `${W.real} ${o.t == null ? amt(o.v, o.u, decOf(o)) : fig(o.v, decOf(o))}${W.comma}${W.goal} ${amt(o.t, o.u, decOf(o))}`, aim = o => ({ blind: !(o.t > 0) });
/* 단위를 숫자에 붙인다. '$|M'처럼 |를 넣어 적으면 | 앞은 숫자 앞(부호 뒤)에, | 뒤는 숫자 뒤에 붙는다. 값과 단위 사이의 빈칸도 단위에 적는다. plain은 단위만 따로 적을 때 쓴다 */
const glue = (t, u) => { const [a, b] = String(u ?? '').split('|'); return b === undefined ? t + a : /\d/.test(t) ? String(t).replace(/^[+\-−]?/, s => s + a) + b : t; }, plain = u => String(u ?? '').replace('|', '');
/* 한자와 가나는 글자 크기만큼 넓고 빈칸 없이 이어진다. pieces는 줄을 나눌 토막과 토막을 잇는 글자를 돌려준다 */
const FULL = /[\u3000-\u9fff\uf900-\ufaff\uff00-\uff60]/, pieces = s => { s = String(s); if (!FULL.test(s) || /[가-힣]/.test(s) || !Intl.Segmenter) return [s.split(' '), ' ']; const L = []; for (const { segment: q } of new Intl.Segmenter(document.documentElement.lang || 'ja', { granularity: 'word' }).segment(s)) { const z = L[L.length - 1]; if (z && (/^[\s、。，．・：；！？）」』】〉》ー〜％%),.:;!?]/.test(q) || /[（「『【〈《(]$/.test(z) || (/[0-9][万亿億兆千百]?$/.test(z) && !/^[ぁ-んァ-ヶ]/.test(q)))) L[L.length - 1] += q; else L.push(q); } return [L, '']; };
const em = t => [...String(t)].reduce((a, c) => a + (/[MWmw]/.test(c) ? .88 : /[ -~]/.test(c) ? .57 : FULL.test(c) ? 1 : .92), 0);
const tx = (x, y, t, s, o = {}) => `<text x="${q(x)}" y="${q(y)}" font-size="${q(o.max ? Math.max(16, Math.min(s, o.max / em(t))) : s)}" font-weight="${o.w || 500}" text-anchor="${o.a || 'start'}" class="t-${o.c || 'wall'}">${html(t)}</text>`;
/* 16px로 줄여도 넘치는 글은 쉼표에서, 쉼표가 없으면 낱말에서 두 줄로 나눈다. o.up만큼 첫 줄을 올린다 */
const tx2 = (x, y, t, s, o) => { if (em(t) * 16 <= o.max) return tx(x, y, t, s, o); const [bits, sp] = pieces(t), cut = W.comma.trim() ? t.indexOf(W.comma) : -1; let a = t.slice(0, cut + W.comma.trimEnd().length), b = t.slice(cut + W.comma.length); if (cut < 0) for (let i = 1, best = 1e9; i < bits.length; i++) { const p = bits.slice(0, i).join(sp), q = bits.slice(i).join(sp), far = Math.max(em(p), em(q)); if (far < best) [best, a, b] = [far, p, q]; } if (!a || !b) return tx(x, y, t, s, o); return tx(x, y - (o.up || 0), a, 16, o) + tx(x, y - (o.up || 0) + 18, b, 16, o); };
const mid = { a: 'middle' };

/* 문. 경첩 (x, y)에서 왼쪽으로 닫혀 있고 위로 돌아 오른쪽으로 열린다. 목표보다 모자라면 왼쪽, 넘으면 오른쪽이다 */
const at = (x, y, r, g) => [q(x - r * Math.cos(g * Math.PI / 180)), q(y - r * Math.sin(g * Math.PI / 180))];
const wedge = (x, y, r, a, b, r0 = 0) => { const [lo, hi] = a < b ? [a, b] : [b, a], big = hi - lo > 180 ? 1 : 0, p = at(x, y, r, lo), s = at(x, y, r, hi), i = at(x, y, r0, hi), j = at(x, y, r0, lo); return `M${j}L${p}A${q(r)} ${q(r)} 0 ${big} 1 ${s}L${i}` + (r0 ? `A${q(r0)} ${q(r0)} 0 ${big} 0 ${j}Z` : 'Z'); };
const lines = id => `<defs><pattern id="${id}" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V9" class="e-brick" stroke-width="3.4"/></pattern></defs>`;
const turnOf = p => p == null ? 0 : Math.max(-100, Math.min(200, p)) * .9;   // 1%p = 0.9도. 200%보다 크면 다 열린 채로 두고 숫자로 말한다
const leaf = (x, y, r, g, k = 1) => `<path d="M${q(x)} ${q(y)}L${at(x, y, r, g)}" class="e-wall" stroke-width="${7 * k}"/><circle cx="${q(x)}" cy="${q(y)}" r="${6.5 * k}" class="a-wall"/>`;
/* 목표 앞뒤만 크게 보는 눈금. span %p가 45도다. 값이 벗어나면 넓히고, 25를 넘으면 0에서 시작하는 원래 눈금으로 돌아간다 */
const dial = ps => { const far = Math.max(0, ...ps.filter(p => p != null).map(p => Math.abs(p - 100))), span = [5, 10, 25].filter(s => s >= (DATA.zoom || 10)).find(s => far <= s + 1e-9) || 50, top = Math.max(1, Math.min(5, Math.ceil((Math.max(100, ...ps.filter(p => p != null)) - 100) / span * 5 - 1e-9))); return { span, turn: p => p == null ? 0 : span === 50 ? turnOf(p) : 90 + (p - 100) / span * 45, big: span === 50 ? '' : W.big.replace('{k}', span / 5), say: span === 50 ? W.shut : W.zoom.replace('{s}', span).replace('{k}', span / 5), top, ends: [100 + top * span / 5] }; };
/* 읽는 법 한 줄. 확대한 눈금이면 그 말을 앞에 굵게 적는다 */
const guide = (x, y, z, rule) => { const w = z.big ? em(z.big) * 24 + 18 : 0; return (z.big ? tx(x, y, z.big, 24, { w: 700 }) : '') + tx(x + w, y, `${rule} ${z.say}`.trim(), 20, { c: 'pencil', max: 1440 - w }); };
/* top은 오른쪽으로 그을 눈금 수다. 가장 큰 값까지만 긋고 남는 폭은 문을 키우는 데 쓴다. named는 숫자를 적을 자리다. 1 = 100%, 2 = 왼쪽 끝, 4 = 오른쪽 끝. ends는 왼쪽 끝을 첫 문에, 오른쪽 끝을 마지막 문에 적게 한다 */
const ends = (ps, i) => (i === ps.findIndex(p => p != null) ? 3 : 0) + (i === ps.length - 1 - [...ps].reverse().findIndex(p => p != null) ? 4 : 0);
const ticks = (x, y, r, span, named, top = 5) => { let s = ''; for (let i = -5; i <= top; i++) { const g = 90 + i * 9, a = at(x, y, r + 5, g), b = at(x, y, r + (i % 5 ? 11 : 18), g); s += `<path d="M${a}L${b}" class="e-pencil" stroke-width="${i % 5 ? 1.5 : 2.5}"/>`; if (i % 5 === 0 && named & (i ? (i < 0 ? 2 : 4) : 1)) { const c = at(x, y, r + 26, g); s += tx(c[0] + Math.sign(i) * 6, c[1] + (i ? -18 : -2), 100 + i * span / 5 + '%', 20, { a: i ? (i > 0 ? 'end' : 'start') : 'middle', w: 600, c: 'pencil' }); } } return s; };
function door(x, y, r, p, id, o = {}) {
  const g = (o.turn || turnOf)(p), k = Math.max(.6, Math.min(1, r / 200)); let s = `<path d="${wedge(x, y, r, 0, 90)}" class="a-floor"/>`;
  if (g > 0) s += `<path d="${wedge(x, y, r, 0, Math.min(90, g))}" class="a-swing"/>`;
  if (p != null && g < 90 && !o.plain) s += `<path d="${wedge(x, y, r, Math.max(0, g), 90)}" fill="url(#${id})" opacity="${g > 0 ? 1 : .45}"/>`;
  if (g > 90) s += `<path d="${wedge(x, y, r, 90, g)}" class="a-wall"/>`;
  if (g < 0) s += `<path d="${wedge(x, y, r, g, 0)}" fill="url(#${id})"/><path d="M${at(x, y, r, 0)}A${q(r)} ${q(r)} 0 0 0 ${at(x, y, r, g)}" fill="none" class="e-brick" stroke-width="2"/>`;
  s += `<path d="M${at(x, y, r, 0)}A${q(r)} ${q(r)} 0 0 1 ${at(x, y, r, Math.max(90, g))}" fill="none" class="e-hair" stroke-width="1.5"/>` + (o.blind ? '' : `<path d="M${q(x)} ${q(y)}V${q(y - r)}" class="e-pencil" stroke-width="2" stroke-dasharray="3 5"/>`);
  return s + leaf(x, y, r, g, k);
}
/* 벽. holes는 [경첩 x, 문 폭] 목록. 문은 경첩 왼쪽을 막는다 */
const wall = (y, a, b, holes) => { let s = '', x = a; [...holes, [b, 0]].forEach(([h, r]) => { if (h - r > x) s += `<path d="M${q(x)} ${q(y)}H${q(h - r)}" class="e-wall" stroke-width="13"/>`; x = h; }); return s; };
/* 같은 줄의 문이 서로 부딪치지 않는 크기. L은 90도를 지나 오른쪽으로 넘어간 비율, D는 벽 아래로 열린 비율 */
const room = (ps, col, h, max, turn = turnOf) => { const g = ps.map(turn), L = Math.max(0, ...g.map(a => a > 90 ? -Math.cos(a * Math.PI / 180) : 0)), D = Math.max(0, ...g.map(a => a < 0 ? Math.sin(-a * Math.PI / 180) : 0)); return { L, D, r: Math.min(max, col / (1 + L), h / (1 + D)) }; };
const build = (key, fn) => { const s = document.getElementById('dr-' + key), d = DATA[key]; if (!s || !d) return; try { const [body, label] = fn(d, 'no-' + key); s.innerHTML = lines('no-' + key) + body; s.setAttribute('aria-label', label); } catch (e) { console.warn(key, e); } };
/* HTML 표. 숫자 칸은 오른쪽에 맞춘다 */
function table(key, head, rows, num, cls) {
  const el = document.getElementById('tb-' + key); if (!el) return; const c = i => num.includes(i) ? ' class="n"' : '';
  el.innerHTML = `<table class="tally${rows.length > 11 ? ' tight' : rows.length < 6 ? ' roomy' : ''}"><thead><tr>${head.map((h, i) => `<th${c(i)}>${html(h)}</th>`).join('')}</tr></thead><tbody>${rows.map((r, k) => `<tr class="${cls ? cls(k) : ''}">${r.map((v, i) => `<td${c(i)}>${typeof v === 'object' && v ? v.html : html(typeof v === 'number' ? fig(v) : v == null ? W.none : v)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
}

build('front', (d, id) => {
  const n = d.items.length, bigs = d.items.filter(o => o.big).length, even = !bigs || bigs === n, wide = 1440 / (n + (even ? 0 : bigs * .3)), colOf = o => wide * (!even && o.big ? 1.3 : 1), ps = d.items.map(rate), z = dial(ps), sizeOf = o => room([...ps, ...z.ends], colOf(o) * .9, 330, even ? 250 : o.big ? 320 : 190, z.turn), y = 740 - sizeOf({ big: true }).r * sizeOf({}).D; let left = 110; const known = d.items.map(o => o.v != null), told = (o, i) => o.v != null ? main(o) : known.includes(true) && !known.slice(i).includes(true) ? d.wait : W.none; let s = '', holes = [];   // 뒤에 실적이 있는데 비어 있으면 예정이 아니라 자료 없음
  d.items.forEach((o, i) => { const x0 = left, col = colOf(o), f = sizeOf(o), x = x0 + f.r, grow = !even && o.big; left += col; const last = o.v != null && (i >= n - 2 || d.items[i + 1].v == null); holes.push([x, f.r]); s += door(x, y, f.r, ps[i], id, { ...aim(o), turn: z.turn }) + (ps[i] == null ? '' : ticks(x, y, f.r, z.span, even ? ends(ps, i) : grow ? 7 : 0, z.top)); const ly = 740 + (grow ? 56 : 48), ls = grow ? 30 : 26, vs = grow ? 52 : 30, side = Math.max(90, em(o.l) * ls + 18), free = col - 20, slim = side + em(told(o, i)) * vs > free; s += slim ? tx(x0, ly - 10, o.l, 24, { w: 600, max: free }) + tx(x0, ly + 22, told(o, i), 28, { w: 700, max: free, c: under(o) ? 'brick' : last ? 'wall' : 'pencil' }) : tx(x0, ly, o.l, ls, { w: grow ? 700 : 600, max: col * .5 }) + tx(x0 + side, ly, told(o, i), vs, { w: 700, c: under(o) ? 'brick' : last ? 'wall' : 'pencil' }); });
  return [wall(y, 0, 1600, holes) + s + guide(80, 846, z, d.rule), d.items.map((o, i) => `${o.l} ${told(o, i)}`).join(W.comma)];
});

build('brief', (d, id) => {
  const n = d.items.length, col = 650 / n, ps = d.items.map(rate), z = dial(ps), f = room([...ps, ...z.ends], col * .88, 310, 270, z.turn), y = 112 + f.r; let s = z.big ? tx(0, 18, z.big, 24, { w: 700 }) + tx(0, 48, (d.rule || '').replace('{s}', z.span), 20, { c: 'pencil', max: 650 }) : tx(0, 18, W.shut, 20, { c: 'pencil', max: 650 }), holes = [];
  d.items.forEach((o, i) => { const x0 = i * col, x = x0 + f.r, b = y + f.r * f.D; holes.push([x, f.r]); const bad = under(o); s += door(x, y, f.r, ps[i], id, { ...aim(o), turn: z.turn }) + (ps[i] == null ? '' : ticks(x, y, f.r, z.span, i ? 1 : 3, z.top)) + tx(x0, b + 52, o.l, 26, { w: 700, max: col * .9 }) + tx(x0, b + 116, main(o), 62, { w: 700, c: bad ? 'brick' : 'wall', max: col * .9 }) + tx2(x0, b + 154, pair2(o), 20, { c: 'pencil', max: col * .92 }); });
  table('brief', d.head, d.rows, [1, 2, 3, 4], k => k === d.hot ? 'hot' : '');
  if (d.ask) { const x = 718; s += `<path d="M${x} 402H1440" class="e-wall" stroke-width="2"/>` + tx(x + 8, 438, d.ask[0], 20, { w: 700, c: 'brick' }) + tx(x + 8, 480, d.ask[1], 32, { w: 700, max: 710 }) + tx(x + 8, 516, d.ask[2], 21, { c: 'pencil', max: 710 }); }
  return [wall(y, -80, 670, holes) + s, d.items.map(o => `${o.l} ${o.t == null ? W.real : W.rate} ${main(o)}`).join(W.comma)];
});

/* 문 아래로 표의 열을 맞춘 줄. 03과 05가 함께 쓴다 */
function ranks(x0, col, y, step, labels, cols, key, hotRow) {
  let s = ''; if (key != null && key >= 0) s += `<rect x="${q(x0 + key * col)}" y="${y - step * .72}" width="${q(col)}" height="${step * labels.length + 6}" class="a-lift"/>`;
  labels.forEach((l, j) => { const yy = y + j * step; s += (j ? `<path d="M0 ${yy - step * .7}H1440" class="e-hair" stroke-width="1"/>` : '') + tx(0, yy, l, 20, { w: 600, c: 'pencil', max: x0 - 10 }); cols.forEach((c, i) => s += tx(x0 + i * col + col - 22, yy, c[j] == null ? W.none : c[j], j === hotRow ? 23 : 21, { a: 'end', w: i === key || j === hotRow ? 700 : 500, max: col - 26, c: c.bad && j === hotRow ? 'brick' : 'wall' })); });
  return s;
}
build('run', (d, id) => {
  const it = d.items, n = it.length, x0 = 100, col = 1340 / n, ps = it.map(rate), z = dial(ps), f = room([...ps, ...z.ends], col * .86, 300, 170, z.turn), y = 80 + f.r, b = y + f.r * f.D, key = d.key; let s = '', holes = [];
  it.forEach((o, i) => { const x = x0 + i * col + (col - f.r * (1 + f.L)) / 2 + f.r; holes.push([x, f.r]); s += door(x, y, f.r, ps[i], id, { ...aim(o), turn: z.turn }) + (ps[i] == null ? '' : ticks(x, y, f.r, z.span, i === ps.findIndex(p => p != null) ? 1 : 0, z.top)) + tx(x0 + i * col + col - 22, b + 44, o.l, 21, { a: 'end', w: i === key ? 700 : 600, max: col - 24 }); });
  /* 목표와의 차이. 가운데 선이 0이고 위가 넘은 만큼이다 */
  const gaps = it.map(o => o.v == null || o.t == null ? null : r6(o.v - o.t)), big = Math.max(...gaps.map(v => Math.abs(v || 0))) || 1, zero = b + 144, tall = 46, bw = Math.min(64, col * .42);
  s += tx(0, zero + 6, d.rows[2], 20, { w: 600, c: 'pencil', max: x0 - 10 }) + `<path d="M${x0} ${q(zero)}H1440" class="e-wall" stroke-width="2"/>`;
  gaps.forEach((v, i) => { const r = x0 + i * col + col - 22, h = Math.abs(v || 0) / big * tall, bad = it[i].low ? v > 0 : v < 0; if (v) s += `<rect x="${q(r - bw)}" y="${q(v > 0 ? zero - h : zero)}" width="${q(bw)}" height="${q(h)}" ${bad ? `fill="url(#${id})" class="e-brick" stroke-width="1.5"` : 'class="a-wall"'}/>`; s += tx(r, v == null ? zero - 10 : v < 0 ? zero + h + 24 : zero - h - 10, gapOf(it[i].v, it[i].t), i === key ? 28 : 23, { a: 'end', w: 700, max: col - 10, c: bad ? 'brick' : v == null ? 'pencil' : 'wall' }); });
  const from = zero + tall + 74, step = Math.min(56, (581 - from) / 2), cols = it.map(o => { const c = [fig(o.v), fig(o.t), pct(o)]; c.bad = under(o); return c; });
  return [guide(0, 18, z, '') + ranks(x0, col, from, step, [d.rows[0], d.rows[1], d.rows[3]], cols, key, 2) + wall(y, -80, 1520, holes) + s, it.map((o, i) => `${o.l} ${pct(o)}${W.comma}${d.rows[2]} ${gapOf(o.v, o.t)}`).join(W.comma)];
});

/* 요인마다 문을 더 열거나 닫는다. 바깥 고리 = 늘린 요인, 안쪽 빗금 고리 = 줄인 요인 */
function push(key) {
  build(key, (d, id) => {
    const ups = d.items.filter(p => p.v > 0), dns = d.items.filter(p => p.v < 0), sum = a => a.reduce((t, p) => t + p.v, 0), open = d.items.some(p => p.v == null), blind = d.from == null, peak = d.from + sum(ups), end = peak + sum(dns), base = Math.max(d.from, peak / 1.7, -end, -d.from, 1), g = v => v / base * 90;
    const lo = Math.min(0, g(end), g(d.from)), hi = Math.max(90, g(peak)), D = Math.sin(-lo * Math.PI / 180), L = Math.max(0, -Math.cos(hi * Math.PI / 180)), r = Math.min(350, 560 / (1 + L), 400 / (1 + D)), x = r, y = 66 + r;
    const dec = Math.max(0, ...[d.from, ...d.items.map(p => p.v)].map(v => v == null ? 0 : (String(r6(v)).split('.')[1] || '').length)); const same = blind || base === d.from; let s = tx(0, 18, `${same ? W.full + d.fromL + ' ' : W.full}${blind ? W.none : glue(fig(r6(base), dec), d.unit)}`, 20, { c: 'pencil' }) + `<path d="${wedge(x, y, r, 0, g(d.from))}" class="a-swing"/>`, a = g(d.from), no = 0;
    const num = {}, ring = (list, r1, r0, solid) => list.forEach((p, i) => { const b = a + g(p.v), m = (a + b) / 2, rr = r0 + (r1 - r0) * (list.length < 3 ? .5 : solid || ups.length ? (i % 2 ? .28 : .74) : (i % 2 ? .52 : .82)), c = at(x, y, rr, m), wide = Math.abs(b - a) * Math.PI / 180 * rr; no++; num[d.items.indexOf(p)] = no;
      s += `<path d="${wedge(x, y, r1, a, b, r0)}" ${solid ? 'class="a-wall e-floor"' : `fill="url(#${id})" class="e-brick"`} stroke-width="2"/>`; if (!solid && !ups.length) { const w2 = Math.abs(b - a) * Math.PI / 180 * (r1 + 20), o = at(x, y, r1 + (w2 < 14 && i % 2 ? 42 : 20), m); if (w2 > 9) s += tx(o[0], o[1] + 6, no, 20, { a: 'middle', w: 700, c: 'brick' }); } else if (wide > 13) s += (solid ? '' : `<circle cx="${c[0]}" cy="${c[1]}" r="${q(Math.min(13, wide / 2 + 1))}" class="a-floor"/>`) + tx(c[0], c[1] + 6, no, 20, { a: 'middle', w: 700, c: solid ? 'floor' : 'brick' }); a = b; });
    if (blind) { let k = 0; [...ups, ...dns].forEach(p => num[d.items.indexOf(p)] = ++k); } else { ring(ups, r, r * .73, true); ring(dns, ups.length ? r * .7 : r, ups.length ? r * .4 : r * .5, false); }   // 기준값을 모르면 문을 닫아 둠
    s += `<path d="M${at(x, y, r, Math.min(0, lo))}A${q(r)} ${q(r)} 0 0 1 ${at(x, y, r, hi)}" fill="none" class="e-hair" stroke-width="1.5"/>` + (blind ? '' : `<path d="M${q(x)} ${q(y)}L${at(x, y, r + 14, g(d.from))}" class="e-pencil" stroke-width="2.5" stroke-dasharray="4 6"/>`) + leaf(x, y, r, blind ? 0 : g(end));
    const some = ups.length + dns.length > 0, told = blind || (open && !some) ? `${d.toL} ${W.none}` : open ? `${W.known} ${glue(fig(r6(end), dec), d.unit)}` : `${d.toL} ${glue(fig(r6(end), dec), d.unit)}`; const ty = y + r * Math.max(0, D) + 50; s += tx(x - r, ty, `${d.fromL} ${amt(d.from, d.unit, dec)}`, 22, { c: 'pencil', w: 600 }) + tx(x - r, ty + 50, told, 40, { w: 700, c: !blind && (d.better === 'low' ? end > d.from : end < d.from) ? 'brick' : 'wall', max: 600 });
    const row = p => [{ html: `${num[d.items.indexOf(p)] || ''}&ensp;${html(p.l)}` }, p.d, p.v == null ? null : p.v === 0 ? W.same : (p.v > 0 ? '+' : '-') + fig(Math.abs(p.v), dec)], rows = [], cls = [], add = (list, l, t) => { if (!list.length) return; list.forEach(p => { rows.push(row(p)); cls.push(p.hot ? 'hot' : ''); }); rows.push([l + (open ? W.except : ''), '', (t > 0 ? '+' : '-') + fig(Math.abs(r6(t)), dec)]); cls.push('sum'); };
    add(ups, d.up, sum(ups)); add(dns, d.down, sum(dns)); d.items.filter(p => !p.v).forEach(p => { rows.push(row(p)); cls.push(''); }); table(key, d.head, rows, [2], k => cls[k]);
    return [wall(y, -80, 650, [[x, r]]) + s, `${d.fromL} ${amt(d.from, d.unit, dec)}${W.comma}${told}`];
  });
}
push('risk');

/* 04 늘린 요인의 문과 줄인 요인의 문. 같은 눈금으로 요인마다 문을 더 열고, 이름과 금액을 그 자리에 적는다 */
build('turn', (d, id) => {
  const add = a => r6(a.reduce((t, p) => t + Math.abs(p.v), 0)), ups = d.items.filter(p => p.v > 0), dns = d.items.filter(p => p.v < 0), gone = d.items.filter(p => p.v == null), same = d.items.filter(p => p.v === 0), U = add(ups), M = add(dns), top = Math.max(U, M) || 1, r = 300, hinge = 672, y = 68 + r, dec = Math.max(0, ...[d.from, ...d.items.map(p => p.v)].map(v => v == null ? 0 : (String(r6(v)).split('.')[1] || '').length));
  const end = d.from == null ? null : r6(d.from + U - M), low = d.better === 'low', left = gone.length ? W.except : ''; let s = tx(0, 18, `${d.rule}${W.comma}${W.full}${glue(fig(top, dec), d.unit)}`, 20, { c: 'pencil' });
  [[ups, U, 0, d.up, '+', low], [dns, M, 760, d.down, '-', !low]].forEach(([list, sum, x0, name, sign, bad]) => {
    const x = x0 + hinge, step = Math.min(68, (r + 20) / Math.max(1, list.length)), lx = x - r - 62, wide = 1440 / 2 - r - 110, big = Math.min(34, step * .62); let g = sum / top * 90; s += `<path d="${wedge(x, y, r, 0, 90)}" class="a-floor"/>`;
    const spots = list.map(p => { const a = g - Math.abs(p.v) / top * 90, m = (a + g) / 2; s += `<path d="${wedge(x, y, r, a, g)}" ${p.hot ? 'class="a-brick e-floor"' : bad ? `fill="url(#${id})" class="e-brick"` : 'class="a-wall e-floor"'} stroke-width="2.5"/>`; g = a; return { p, m, y: y - r * Math.sin(m * Math.PI / 180) + 10 }; });
    /* 이름은 제 조각 높이에 두고, 붙으면 아래로 밀었다가 벽을 넘으면 위로 되민다 */
    spots.forEach((o, i) => o.y = Math.max(o.y, i ? spots[i - 1].y + step : 68)); for (let i = list.length - 1; i >= 0; i--) spots[i].y = Math.min(spots[i].y, i === list.length - 1 ? y - 40 : spots[i + 1].y - step);
    s += `<path d="M${at(x, y, r, 0)}A${r} ${r} 0 0 1 ${at(x, y, r, 90)}" fill="none" class="e-hair" stroke-width="1.5"/>` + leaf(x, y, r, sum / top * 90);
    spots.forEach(({ p, m, y: v }) => { const e = at(x, y, r + 5, m), c = p.hot || bad ? 'brick' : 'wall', t = sign + fig(Math.abs(p.v), dec), room = wide - Math.max(84, em(t) * big + 14); s += `<path d="M${e}L${q(lx + 26)} ${q(v - 10)}H${q(lx + 8)}" fill="none" class="e-pencil" stroke-width="1.5"/>` + tx(lx, v + 2, t, big, { a: 'end', w: 700, c }) + tx(x0, v - (step > 46 ? 8 : 0), p.l, Math.min(23, step * .6), { w: 700, c: p.hot ? 'brick' : 'wall', max: room }) + (p.d ? (step > 46 ? tx(x0, v + 17, p.d, 20, { c: 'pencil', max: room }) : tx(x0 + em(p.l) * Math.min(23, step * .6) + 12, v, p.d, 16, { c: 'pencil', max: Math.max(60, room - em(p.l) * 23) })) : ''); });
    s += tx(x0, y + 58, `${name} ${glue((list.length ? sign : '') + fig(sum, dec), d.unit)}${left}`, 40, { w: 700, max: 640, c: bad ? 'brick' : 'wall' });
  });
  const told = end == null ? `${d.toL} ${W.none}` : gone.length ? `${W.known} ${glue(fig(end, dec), d.unit)}` : `${d.toL} ${glue(fig(end, dec), d.unit)}${d.from == null || end === d.from ? '' : ` (${end > d.from ? '+' : '-'}${fig(r6(Math.abs(end - d.from)), dec)})`}`, first = `${d.fromL} ${amt(d.from, d.unit, dec)}`, a = em(first) * 26 + 40, more = [gone.length ? `${W.none}: ${gone.map(p => p.l).join(W.comma)}` : '', same.length ? `${W.same}: ${same.map(p => p.l).join(W.comma)}` : ''].filter(Boolean).join(W.stop);
  s += `<path d="M0 ${y + 100}H1440" class="e-wall" stroke-width="2"/>` + tx(0, y + 156, first, 26, { w: 600, c: 'pencil' }) + `<path d="M${q(a - 14)} ${y + 147}h44m-11 -9l11 9l-11 9" fill="none" class="e-wall" stroke-width="3"/>` + tx(a + 52, y + 160, told, 44, { w: 700, max: 620, c: end != null && (low ? end > d.from : end < d.from) ? 'brick' : 'wall' }) + (more ? tx(1440, y + 156, more, 20, { a: 'end', c: 'pencil', max: 640 }) : '');
  return [wall(y, -80, 1520, [[hinge, r], [760 + hinge, r]]) + s, `${first}${W.comma}${d.up} ${ups.map(p => p.l + ' ' + fig(p.v, dec)).join(W.comma)}${W.comma}${d.down} ${dns.map(p => p.l + ' ' + fig(p.v, dec)).join(W.comma)}${W.comma}${told}`];
});

build('units', (d, id) => {
  const it = d.items, n = it.length, x0 = 130, col = 1310 / n, ps = it.map(rate), z = dial(ps), f = room([...ps, ...z.ends], col * .9, 300, 172, z.turn), r = f.r, y = 134 + r, names = d.rows.filter((_, j) => j !== 2), step = Math.min(36, (581 - y - r * f.D - 62) / names.length); let s = tx(0, 74, d.rows[2], 22, { w: 700, max: x0 + 40 }), holes = [];   // 목표와의 차이는 문 위에 크게 적고 표에는 다시 적지 않는다
  it.forEach((o, i) => { const x = x0 + i * col + (col - r * (1 + f.L)) / 2 + r; holes.push([x, r]); s += door(x, y, r, ps[i], id, { ...aim(o), turn: z.turn }) + (ps[i] == null ? '' : ticks(x, y, r, z.span, ends(ps, i), z.top)) + tx(x0 + i * col + col - 22, y + r * f.D + 46, o.l, 24, { a: 'end', w: 700, max: col - 26 }) + tx(x, 74, glue(gapOf(o.v, o.t), d.unit), 40, { a: 'middle', w: 700, max: col - 20, c: under(o) ? 'brick' : o.v == null || o.t == null ? 'pencil' : 'wall' }); });
  const cols = it.map(o => { const c = [fig(o.v), fig(o.t), pct(o), ...(o.more || [])]; c.bad = under(o); return c; });
  return [guide(0, 18, z, d.rule) + wall(y, -80, 1520, holes) + s + ranks(x0, col, y + r * f.D + 46 + step, step, names, cols, null, 2), it.map(o => `${o.l} ${pct(o)}${W.comma}${d.rows[2]} ${gapOf(o.v, o.t)}`).join(W.comma)];
});

build('kpi', (d, id) => {
  const it = d.items, n = it.length, m = n <= 4 ? 2 : 3, rows = Math.ceil(n / m), cw = 1440 / m, ch = 545 / rows, ps = it.map(rate), dl = dial(ps), f = room(ps, cw * (m === 3 ? .5 : .46), ch - 62, 200, dl.turn); let s = guide(0, 18, dl, d.rule || '');
  it.forEach((o, i) => { const cx = (i % m) * cw, z = ch < 220 ? .82 : 1, y = 40 + Math.floor(i / m) * ch + Math.max(f.r + 20, 166 * z), x = cx + f.r, p = ps[i], tier = p == null ? null : p >= 100 ? 0 : d.near != null && p >= d.near ? 1 : 2, tX = cx + f.r * (1 + f.L) + 38, w = cx + cw - tX - 10, bad = tier === 2 || o.v < 0, gp = gapOf(o.v, o.t, decOf(o));
    s += wall(y, cx, cx + cw - 34, [[x, f.r]]) + door(x, y, f.r, p, id, { ...aim(o), turn: dl.turn }) + (p == null ? '' : ticks(x, y, f.r, dl.span, 0, Math.max(1, Math.min(5, Math.ceil((p - 100) / dl.span * 5 - 1e-9))))) + tx(tX, y - 150 * z, o.l, 24 * z, { w: 700, max: w }) + tx(tX, y - 101 * z, main(o), 46 * z, { w: 700, max: w - 20, c: bad ? 'brick' : 'wall' }) + tx(tX, y - 70 * z, `${W.real} ${o.t == null ? amt(o.v, o.u, decOf(o)) : fig(o.v, decOf(o))}`, 20 * z, { c: 'pencil', max: w }) + tx(tX, y - 45 * z, `${W.goal} ${amt(o.t, o.u, decOf(o))}`, 20 * z, { c: 'pencil', max: w }) + tx(tX, y - 18, `${tier == null ? '' : ['▲ ', '● ', '▼ '][tier] + d.say[tier] + ' '}${gp === W.none ? '' : o.v == null || o.t == null || gp === W.same ? gp : glue(gp, o.u === '%' ? W.pts : o.u)}`, 20 * z, { w: 700, max: w, c: bad ? 'brick' : 'wall' }); });
  return [s, it.map(o => `${o.l} ${main(o)}`).join(W.comma)];
});

build('pair', (d, id) => {
  const it = d.items, n = it.length, col = 1440 / n, full = d.full || 100, big = it.flatMap(o => [o.a, o.b]).map(v => v == null ? null : v / full * 100), f = room(big, col * .95, 345, 345), y = 44 + f.r; let s = tx(0, 18, d.rule, 20, { c: 'pencil' }), holes = [];
  it.forEach((o, i) => { const x0 = i * col, x = x0 + f.r, ga = turnOf(o.a == null ? null : o.a / full * 100), gb = turnOf(o.b == null ? null : o.b / full * 100), on = i === d.key, both = o.a != null && o.b != null, df = both ? r6(o.b - o.a) : null, bad = d.better === 'low' ? df > 0 : df < 0, b = y + f.r * f.D; holes.push([x, f.r]);
    s += `<path d="${wedge(x, y, f.r, 0, o.a == null ? gb : o.b == null ? ga : Math.min(ga, gb))}" class="a-swing"/>` + (both && df ? `<path d="${wedge(x, y, f.r, ga, gb)}" ${!bad ? 'class="a-wall"' : `fill="url(#${id})"`}/>` : '') + `<path d="M${at(x, y, f.r, 0)}A${q(f.r)} ${q(f.r)} 0 0 1 ${at(x, y, f.r, 90)}" fill="none" class="e-hair" stroke-width="1.5"/>` + (o.a == null ? '' : `<path d="M${q(x)} ${y}L${at(x, y, f.r + 10, ga)}" class="e-pencil" stroke-width="2.5" stroke-dasharray="4 6"/>`) + (o.b == null ? '' : leaf(x, y, f.r, gb));
    s += tx(x0, b + 48, o.l, 25, { w: 700, max: col * .9 }) + tx(x0, b + 104, df == null ? W.none : df === 0 ? W.same : glue((df > 0 ? '+' : '-') + fig(Math.abs(df)), d.unit === '%' ? W.pts : d.unit), on ? 56 : 40, { w: 700, max: col * .9, c: bad ? 'brick' : 'wall' }) + tx2(x0, b + 138, `${d.was} ${o.a == null ? W.none : glue(fig(o.a), d.unit)}${W.comma}${d.now} ${o.b == null ? W.none : glue(fig(o.b), d.unit)}`, 20, { c: 'pencil', max: col * .92 }); });
  return [wall(y, -80, 1520, holes) + s + tx(0, 574, d.note, 22, { w: 600, max: 1440 }), it.map(o => `${o.l} ${d.was} ${amt(o.a, d.unit)}${W.comma}${d.now} ${amt(o.b, d.unit)}`).join(W.comma)];
});

build('tasks', (d, id) => {
  const it = d.items.map(o => ({ ...o, p: d.cols.map((_, j) => o.p[j] ?? null) })), n = it.length, c = d.cols.length, x0 = 440, xe = 1200, col = (xe - x0) / c, h = Math.min(190, 530 / n), f = room(it.flatMap(o => o.p), Math.min(col * .56, 190), h - 40, 140); let s = tx(0, 18, d.rule, 20, { c: 'pencil' }) + d.cols.map((t, i) => tx(x0 + i * col, 18, t, 21, { w: 700, max: col - 10 })).join('') + tx(xe, 18, d.last, 21, { w: 700 }) + (d.sum ? tx(xe, 50, d.sum, 22, { w: 700, max: 240 }) : '');
  it.forEach((o, i) => { const y = 34 + (i + 1) * h - 10; s += wall(y, x0 - 20, xe - 30, o.p.map((_, j) => [x0 + j * col + f.r, f.r])); const t = y - f.r * .5;
    s += tx(0, t - 6, o.l, 28, { w: 700, max: 400 }) + tx(0, t + 26, o.d, 20, { c: 'pencil', max: 405 }) + tx(xe, t + (o.e2 ? -6 : 8), o.e, 26, { w: 700, max: 240 }) + (o.e2 ? tx(xe, t + 28, o.e2, 26, { w: 700, max: 240 }) : '');
    o.p.forEach((p, j) => { const x = x0 + j * col + f.r; s += door(x, y, f.r, p, id, { plain: true }) + tx(x + f.r * f.L + 14, y - 16, p == null ? W.none : amt(p, '%'), 23, { w: 700, max: col - f.r - 40 }); }); });
  return [s, it.map(o => `${o.l} ${o.p.map((p, j) => `${d.cols[j]} ${amt(p, '%')}`).join(W.comma)}${W.comma}${o.e}`).join('. ')];
});

/* 결정 앞뒤의 문 두 짝. 눈금은 다른 장과 같은 확대 눈금이고 읽는 법은 두 줄로 적는다 */
build('ask', (d, id) => {
  const it = d.items, n = it.length, col = 650 / n, ps = it.map(rate), z = dial(ps), f = room([...ps, ...z.ends], col * .92, 300, 200, z.turn), y = 128 + f.r; let s = (z.big ? tx(0, 18, z.big, 24, { w: 700 }) : tx(0, 18, W.shut, 20, { c: 'pencil', max: 650 })) + tx(0, 50, d.rule[0] + (z.big ? ' ' + d.rule[1].replace('{s}', z.span) : ''), 20, { c: 'pencil', max: 650 }), holes = [];
  it.forEach((o, i) => { const x0 = i * col, x = x0 + f.r, b = y + f.r * f.D, bad = under(o); holes.push([x, f.r]); s += door(x, y, f.r, ps[i], id, { ...aim(o), turn: z.turn }) + (ps[i] == null || !z.big ? '' : ticks(x, y, f.r, z.span, i ? 1 : 3, z.top)) + tx(x0, b + 50, o.l, 26, { w: 700, max: col * .9 }) + tx(x0, b + 114, amt(o.v, o.u, o.dec), 62, { w: 700, c: bad ? 'brick' : 'wall', max: col * .9 }) + tx(x0, b + 152, o.n || '', 20, { c: 'pencil', max: col * .92 }); });
  table('ask', d.head, d.rows.map(r => [r[0], { html: html(r[1]) + (r[2] ? `<small>${html(r[2])}</small>` : '') }]), [], k => k ? '' : 'hot');
  return [wall(y, -80, 650, holes) + s, it.map(o => `${o.l} ${W.rate} ${pct(o)}${W.comma}${amt(o.v, o.u, o.dec)}`).join(W.comma)];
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


