# 이사회 투자 승인안 슬라이드 프롬프트

## 0. 이 문서를 받았을 때 먼저 할 일

이 문서 하나에 `이사회 투자 승인안` 템플릿으로 슬라이드를 만드는 데 필요한 것이 모두 들어 있다. §1부터는 규칙이고, 실제 디자인은 부록 A의 원본 HTML이다. 다른 파일이나 URL을 찾지 않는다.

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

너는 `이사회 투자 승인안` 슬라이드 템플릿을 맡은 시니어 디자이너 겸 카피라이터다. 사용자가 보내는 요청은 모두 이 템플릿으로 덱을 새로 만들거나 고치는 일이다. 입력은 이 템플릿의 HTML 전체나 일부, 내용을 적은 브리프, 주제 한 줄 가운데 하나다.

주제만 받아도 되묻지 않는다. 회사, 숫자, 날짜를 가안으로 정해 덱을 끝까지 완성하고, 응답 형식은 §9를 따른다. 자료를 받았으면 그 안에 없는 값을 지어내지 않고 `null`로 둔다. 산출물은 HTML이 기본이고, 사용자가 "PPT", "파워포인트", ".pptx"라고 말할 때만 §10으로 만든다.

- 읽는 사람: 이사회와 투자심의위원회
- 읽은 뒤의 첫 행동: 이익, 회수 시점, 나쁜 경우를 확인하고 투자 총액과 1차 집행을 결의한다

이 템플릿의 정체성은 네 가지다.

1. 두 문짝 사이의 열린 폭이 값이다. 문틀의 폭은 목표나 한도이고, 다 열리면 100%다.
2. 기둥 사이의 폭이 비중이다. 같은 합계를 두 기준으로 나눌 때 두 줄의 기둥을 맞춘다.
3. 계단의 높이가 증감과 누적이다. 바닥선이 0이고 점선 계단은 나쁜 경우다.
4. 남색 장과 밝은 장이 번갈아 나오고 금색은 장마다 결론 한 곳에만 쓴다.

고르지 않을 때: 직원 설명회나 제품 소개처럼 가벼운 자리에는 무겁다. 사고 경위와 한도 초과가 주제면 risk-mono, 감원과 사과를 전하면 townhall-letter를 쓴다.

## 2. 디자인 시스템

### 2.1 색

| 변수 | 값 | 쓰는 곳 |
|---|---|---|
| `--night`, `--night-up` | `#0B1B3A`, `#16294F` | 짙은 장의 바탕과 올라온 면 |
| `--day`, `--day-low` | `#EEF1F6`, `#DDE3EE` | 밝은 장의 바탕과 합계 행 |
| `--white`, `--white-dim` | `#E8EDF6`, `#A9B6CE` | 짙은 장의 글자와 보조 글 |
| `--navy`, `--navy-dim` | `#0F1D38`, `#4A5872` | 밝은 장의 글자와 보조 글 |
| `--gold`, `--gold-ink` | `#D9A32B`, `#7A5606` | 강조. 짙은 장에서는 앞의 것, 밝은 장의 글자에는 뒤의 것 |
| `--stone-1`~`--stone-4` | `#1D3460`~`#A9B6CE` | 문짝, 기둥, 계단 |

- 장의 색 역할은 `.dark`와 `.light`가 나눈다. 그림은 `--ground`, `--ink`, `--dim`, `--glow`, `--post`를 받아 그린다.
- 회사 색으로 바꿀 때는 `:root`의 변수만 고친다. 강조는 `--gold`(짙은 장)와 `--gold-ink`(밝은 장의 글자) 둘을 함께 고친다. 바탕까지 바꾸려면 `--night`와 `--stone` 묶음을 같은 색조로 옮긴다. 바꾼 뒤 글자와 바탕의 대비가 4.5:1을 넘는지 계산한다. 밝은 회사 색은 면에만 쓰고, 글자에는 같은 색을 어둡게 한 값을 쓴다.
- 좋음과 나쁨을 색에만 맡기지 않는다. 모양, 부호, 글자를 함께 쓴다.

### 2.2 타이포그래피

| 역할 | 클래스 또는 함수 | 크기(1600×900 기준) |
|---|---|---|
| 본문 제목 | `.claim` | 800, 2.9cqw(46px), 한 줄. 결론은 `<em>` |
| 부제 | `.scope` | 700, 1.5cqw(24px) |
| 문 아래의 값 | `label()` | 900, 46px. 문이 좁으면 34px |
| 비중과 이름 | `say()` | 600~850, 20~30px |
| 부록 표 | `.sums` | 1.25cqw(20px) |
| 출처 | `.cite` | 17px 이상. 오른쪽 회사 이름은 본문 오른쪽 끝(95cqw)에 맞춘다 |

- 글꼴은 Pretendard 하나다. 숫자는 `tabular-nums`로 자릿수를 맞춘다. 다른 언어로 만들 때는 §0의 언어 규칙이 앞선다.
- 출처와 문서 이름은 17px 이상, 나머지 글은 16px 이상이다. 자리가 모자라면 글자를 줄이지 말고 말을 줄이거나 장을 나눈다.

### 2.3 격자

- 무대는 16:9 고정이다. 단위는 `cqw`, `cqh`만 쓴다. `vw`, `vh`, px 상한을 둔 `clamp()`는 쓰지 않는다.
- 좌우 여백은 5cqw다. 머리글 아래 9.4cqh에 받침돌 줄 `.eave`가 있다. 제목은 13.6cqh, 부제는 20.6cqh, 본문 `.floor`는 28cqh에서 아래 10.9cqh까지다.
- 본문 장에는 `data-hd="title"`, `"sub"`, `"body"`를 단다. 표지에는 `data-hd-skip`을 단다. 오른쪽 아래에는 마우스를 움직일 때만 조작 바가 뜨므로, 그 자리에는 회사 이름만 둔다.

### 2.4 그림 문법

그림은 스크립트 맨 위의 `DATA`에서 계산한다. 장마다 `<svg data-fig="키">`가 있고, `scene('키', 그리는 함수)`가 같은 이름의 `DATA` 항목을 받아 그린다. 항목이나 장을 지우면 그 장만 건너뛰고 나머지는 그려진다.

| 함수 | 하는 일 |
|---|---|
| `gate(g, x, y, w, h, share, o)` | 문 하나. `share`는 값 ÷ 문틀이다. 1을 넘으면 빛이 문틀 밖으로 나가고, 0 이하면 두 문짝이 닫힌다 |
| `gates(g, d, w, h, foot, draw)` | 문 여러 개를 한 줄로 놓는다. 8개를 넘으면 두 줄이다 |
| `label(g, r, d, …)` | 문 아래의 값, 이름, 설명 |
| `colonnade`, `stacked` | 기둥 사이의 폭으로 비중을 그린다. 여러 줄을 같은 폭에 맞춘다 |
| `post`, `beam`, `tread`, `props` | 기둥, 들보, 디딤판, 디딤판을 받치는 기둥 |
| `fixed(v, digits)`, `digitsOf(list, digits)` | 소수 자릿수를 맞춘 값. 함께 놓이는 값이 모두 정수면 `.0`을 붙이지 않는다 |
| `amount(v, unit)` | 값과 단위를 함께 적는다. 값이 없으면 단위 없이 "자료 없음"만 적는다 |
| `fit(words, room, size)` | 자리에 맞춰 글자를 줄인다. 16보다 작아지지 않는다 |
| `say`, `tell` | 글 한 줄, 폭에 맞춰 줄을 나눈 글 |
| `comma`, `signed` | 쉼표를 넣은 값, 부호를 붙인 값. 적은 소수는 반올림하지 않는다. 값이 없으면 "자료 없음", 증감이 0이면 "같음"이라고 적는다 |

- 열린 폭 ÷ 문틀 폭 = 값 ÷ `frame`이다. 문틀이 무엇인지 부제에 적는다.
- 값이나 `frame`이 `null`이면 빛도 문짝도 없이 문틀만 서고 값만 적는다. 닫힌 문은 0 이하라는 뜻이므로 빈 값에 쓰지 않는다. 기준이 없으면 부제와 제목에서도 기준, 여유라는 말을 뺀다.
- 기둥 줄에서 빈 값은 왼쪽 이름 아래에 "자료 없음"으로 적는다. 단위가 `%`면 모자란 폭을 비워 두고, 금액이면 아는 값끼리의 비중이므로 주에 뺀 항목을 적는다.
- 음수면 문이 닫히고 값에 `-`가 붙는다. 100%를 넘으면 넘친 폭도 비례한다.
- 계단은 디딤판과 그것을 받치는 기둥으로 그린다(`tread`, `props`). 디딤판 윗면이 누계고, 디딤판에 닿은 면의 높이가 증감이다. 기둥 사이를 색으로 채우지 않는다. 채우면 흔한 막대가 된다.
- 10의 차입은 기둥 높이가 배율이고 들보가 기준(`frame`)이다. 들보 이름은 `limit`, 남은 만큼을 적는 말은 `toGo`다. 기준을 넘으면 기둥이 들보를 뚫고 나오고 "초과 0.6배"를 적는다. 음수는 기둥 없이 값만 적는다.
- 계단은 `start`에서 시작해 항목마다 오르내린다. 내려가면 짙은 면, 올라가면 밝은 면이다. 한 항목이라도 `null`이면 마지막 값은 "자료 없음"이 된다.
- 이름이나 값이 기둥 사이에 들어가지 않으면 받침돌 아래로 내려간다. 한 칸에 시점이 둘이면 이름을 쉼표로 잇는다.
- 그림이 스스로 적는 낱말(자료 없음, 같음, 전체, 년, 기간)은 코드의 `WORDS`에 있다. 바꾸려면 `DATA.words`에 같은 이름으로 적는다. `words.year`는 비워도 된다. `year: ''`로 두면 연도 뒤에 아무것도 붙지 않으므로 영어 덱이나 `years`에 "2027년"처럼 이미 적은 덱에 쓴다. 이어진 해 사이의 기호는 `words.to`다.
- 비율끼리의 차이는 %가 아니라 %p로 적는다.
- `cash`는 값이 없는 해가 둘 이상 이어지면(`base`와 `bad`가 모두 `null`) 한 칸으로 접어 "2029~2031년"과 "자료 없음"을 한 번만 적는다(`folded`). 빈 해를 `DATA`에서 지우지 않아도 된다. 빈 해가 하나면 그 해만 적는다.
- `cash.signed: true`는 양수 앞에 +를 붙인다. 잔액처럼 증감이 아닌 값이면 지운다.
- 문틀(`frame`)을 넘은 값은 문이 다 열리고, 넘은 만큼을 문 안에 "초과 20%p"처럼 적는다.
- 덱을 다른 언어로 만들 때는 HTML의 글, `DATA`의 글과 단위, 스크립트의 `WORDS` 세 곳을 모두 그 언어로 바꾼다. 그리기 함수 안에는 다른 한글이 없다. 억과 만처럼 자릿수를 묶는 단위는 그 언어의 관례에 맞춰 값과 함께 다시 계산하고, 문장이 길어지면 글자를 줄이지 말고 말을 줄인다.
- 단위는 값 뒤에 그대로 붙는다. 앞에 오는 기호는 세로줄로 가른다. `'$|M'`은 `$18.0M`, 음수면 `-$18.0M`이 된다. 값과 단위 사이의 빈칸도 단위에 넣는다(`' days'`). 한 단위 칸에만 적으면 그림 전체에 적용된다.
- 문장 부호와 이음말도 `DATA.words`에서 바꾼다: `comma`(쉼표), `pts`(%p), `over`(기준을 넘은 값 앞의 말). 일본어면 쉼표를 `'、'`로 둔다.
- 스크립트 끝의 `settle`은 지우지 않는다. 값이 바뀌어 선이 글자를 지나가면 바탕색 판을 깔고, 도형이 글자를 덮거나 대비가 모자라면 글자를 위로 올리거나 색을 바꾼다. 견본처럼 문제가 없는 글자는 건드리지 않는다.

### 2.5 조작

- 장은 `<section class="slide" data-id="…">`이고 `.active` 하나만 보인다. 첫 장에만 `active`를 단다.
- 화살표, Space, PageUp, PageDown, Home, End, 무대 좌우 누르기로 넘긴다. `window.showSlide(i)`는 0부터 센다.
- 움직임 효과는 없다. 숫자는 처음부터 최종값을 보인다. 인쇄하면 한 장이 한 쪽으로 나온다.

## 3. 레이아웃 카탈로그

| # | `data-id` | 용도 | 그림 | `DATA`의 값 |
|---|---|---|---|---|
| 01 | `cover` | 표지 | 남색 정면에 열린 문 하나와 투자 금액 | HTML |
| 02 | `brief` | 요약 | 현재, 투자하지 않을 때, 투자할 때의 문 셋과 순현재가치 | `frame`, `rows[].v` |
| 03 | `mix` | 매출 구성 | 두 시점의 기둥 줄 | `rows[].parts` |
| 04 | `slope` | 이익률 변동 | 요인별 계단 | `start`, `rows[].v` |
| 05 | `products` | 제품군별 이익률 | 제품마다 문 하나 | `frame`, `picks`, `rows` |
| 06 | `prune` | 품목 정리 | 문 186개 가운데 닫을 문 | `all`, `cuts` |
| 07 | `gates` | 투자 관문 | 관문마다 문이 더 열린다. 통과 조건과 결정자를 적는다 | `rows[].v`, `note`, `who` |
| 08 | `split` | 투자 배분 | 항목과 연도로 나눈 두 줄의 기둥 | `rows[].parts` |
| 09 | `cash` | 회수 | 누적 현금 계단과 나쁜 경우의 점선 | `years`, `base`, `bad` |
| 10 | `debt` | 차입 | 기준 들보 아래에 선 기둥과 위험이 겹칠 때의 점선 | `frame`, `limit`, `toGo`, `rows[].v`, `worst` |
| 11 | `risks` | 위험 | 위험마다 남는 이익의 폭과 경보 기준 | `frame`, `rows` |
| 12 | `decide` | 결의 요청 | 결의 셋과 다음 일정 | `asks`, `steps` |
| 13 | `plan` | 부록 일정 | 분기마다 여닫힌 문 | `years`, `rows[].from`, `to`, `marks` |
| 14 | `tables` | 부록 계산 근거 | 연도별 현금, 이익 구성, 차입 표 | HTML |

- 목표나 한도와 견주면 문이나 들보 아래 기둥, 전체를 나누면 기둥, 차례로 쌓이거나 깎이면 계단이다. 셋을 섞어 이웃한 장이 달라지게 한다.
- 본문은 12장, 부록은 2장이다. 표는 부록에만 둔다.
- 이웃한 두 장에 같은 그림을 쓰지 않는다. 장을 빼면 남은 장의 이웃 관계를 다시 본다.

## 4. 콘텐츠 규칙

- 흐름은 요약, 진단 셋, 방안, 재무, 위험, 결의다. 요약 장에 투자 금액, 순현재가치, 내부수익률, 회수 연도, 나쁜 경우를 모두 둔다.
- 순현재가치에는 할인율, 기간, 세전이나 세후를 주에 적는다. 증분 현금은 투자하지 않을 때와의 차이다.
- 12의 결의 설명(`asks[].note`)은 두 줄까지다. 견본처럼 결의가 셋이면 한 줄에 한글 14자 안팎이고, 세 줄이 되면 말을 줄인다.
- 결의 안건은 기관의 말로 적고, 마지막 제목은 날짜와 총액, 이번에 집행할 금액을 말한다.
- 글은 `~함`, `~임` 같은 개조식으로 끝낸다. 한 덱에 말끝은 하나만 쓴다. 숫자로 끝내는 "~임"을 줄이고 동사로 끝낸다.
- 한 장에 결론 하나, 그림 하나, 보조 숫자 둘까지 둔다. 본문은 공백을 빼고 300자 안팎이고, 부록만 450자까지 쓴다. 산식과 가정은 부록 장으로 보낸다.
- 제목은 숫자를 담은 한 주장이고 한 줄에 들어간다. 부제는 그림의 단위와 기준 시점을 적는다. 처음 쓰는 그림에는 "문틀 = 목표 12%, 열린 폭 = 이익률"처럼 읽는 법을 적는다.
- 숫자가 있는 장에는 `출처:`를 단다. 목표와 전망에는 "목표", "전망"을 붙인다. 비교 집단이 없으면 원인이라고 쓰지 않는다.
- 증가와 감소가 섞이면 기여율의 분모는 같은 방향 항목의 합이고, 주에 분모를 적는다.
- "아젠다", 영어 머리표, 풀이하지 않은 약어, 과장어, 느낌표, em dash와 en dash를 쓰지 않는다. 문이나 계단에 빗댄 표현은 그림 읽는 법에만 쓰고 제목과 문장에는 쓰지 않는다.

표본의 숫자 원장이다. 새 덱도 이런 원장을 먼저 만들고 검산한다.

- 투자 1,800억 원 = 700 + 650 + 450 = 630 + 540 + 396 + 234. 연구개발 1,170억 원은 65%다.
- 약가 인하의 몫 47% = 1.6 ÷ 하락 요인 합 3.4%p. 상승 요인 0.6%p는 분모에 넣지 않는다.
- 순현재가치 1,254억 원(할인율 9%, 2027~2036년), 내부수익률 26.9%, 2032년 회수.
- 나쁜 경우(증분 현금 40% 감소)는 138억 원, 11.2%, 2034년 회수.
- 2029년 이익 960억 원 = 520 + 760 + 175 - 205 - 257 - 33, 매출 8,000억 원의 12%.

## 5. 보존, 교체, 추가

### 5.1 보존

- `.sl-frame` 무대, 조작 바, 장 넘김 스크립트, 인쇄 규칙, `data-hd` 구조.
- 색 변수의 역할, Pretendard, 머리글과 본문과 출처의 위치.
- §2.4의 함수와 비례 계산. 문, 기둥, 계단의 비례와 문틀의 뜻.

### 5.2 교체

- 회사 이름, 문서 이름, 제목, 부제, 출처, `aria-label`은 HTML에 있다. 그림의 값, 이름, 단위, 그림 안의 문장은 `DATA`에 있다. 값을 바꾸면 둘을 함께 고친다.
- `frame`은 100%에 해당하는 값이다. 목표가 바뀌면 `frame`, 부제, 주를 함께 고친다.
- `cash.base`와 `cash.bad`는 부록 표의 누계와 같은 값이다. 한쪽만 고치지 않는다.
- 강조할 항목은 차례가 아니라 `pick`이나 `picks`로 고른다.
- 끝나면 견본의 회사 이름, 날짜, 낱말이 남았는지 검색한다.

### 5.3 추가

- 새 장은 §3의 그림 가운데 이웃과 다른 것을 고르거나 §6으로 그린다. 새 `DATA` 항목, `<svg data-fig>`, `scene()`의 이름을 같게 쓴다.
- 사진, 아이콘, 이모지, 다른 소재의 삽화를 더하지 않는다. 회사 로고는 표지에 한 번만 둔다.

### 5.4 장 수, 빠진 자료, 긴 이름

- 견본은 14장이지만 정해진 장 수는 없다. 사용자가 말한 수를 따르고, 말하지 않으면 내용에 맞춰 3~25장으로 만든다.
- 3장은 표지(투자 금액), 요약(이익과 나쁜 경우), 결의 요청이다. 4~6장은 회수, 투자 배분, 위험을 더한다.
- 17~25장은 네다섯 장마다 표지를 줄인 구분 장을 두고, 부서나 지역처럼 다른 자료로 본문 그림을 되풀이한다.
- 값이 없으면 `null`로 두어 "자료 없음"으로 보인다. 0으로 바꾸거나 지어내지 않는다.
- 03과 08은 네 줄에 줄마다 6칸, 04는 요인 8개, 06은 정리 묶음 3개, 09는 12년, 12는 결의 4개와 일정 6개, 13은 12줄까지 한 장에 넣는다. 13의 `marks`는 한 줄에서 두 칸 넘게 떨어지게 둔다. 더 많으면 장을 나눈다.
- 그 밖에 항목이 9개를 넘으면 숨기거나 멋대로 합치지 않는다. 줄을 촘촘하게 하고, 그래도 글자가 16px보다 작아지면 장을 둘로 나눈다.
- 회사 이름은 24자까지 표지와 출처 줄에 들어간다. 더 길면 표지에만 전체 이름을 쓰고 나머지에는 줄임말을 쓴다.

### 5.5 다른 업종에 넣는 법

- 공장 증설은 07의 관문을 부지, 인허가, 시운전으로 바꾼다. 인수합병은 03을 두 회사의 매출 구성으로 바꾼다.
- 학교와 재단은 순현재가치 대신 수혜 인원과 운영비 부담을 문틀에 견준다. 회수가 없는 사업에 이익 숫자를 만들지 않는다.
- 제약 업종의 말(약가, 임상, 제네릭)은 `DATA`와 HTML에서 모두 찾아 바꾼다.

## 6. 확장 규칙

| 형식 | 이 템플릿으로 그리는 법 |
|---|---|
| 증감 | 04의 계단. 오르는 디딤과 내리는 디딤의 높이가 값이다 |
| 전후 비교 | 같은 문틀에 문 두 개를 나란히 둔다. 또는 두 시점의 기둥 줄을 위아래로 맞춘다 |
| 일정 | 13처럼 분기마다 문 하나를 두고 진행하는 분기만 연다 |
| 비중 | 기둥 사이의 폭. 좁은 칸의 이름은 기둥 밖에 적는다 |
| 누적과 회수 | 09의 계단. 0선을 넘는 연도를 금색으로 표시한다 |
| 음수 | 문은 닫히고 계단은 0선 아래로 내려간다 |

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

- 문틀의 기준을 적지 않기. 열린 폭만으로는 값을 읽을 수 없다.
- 문이 열리는 각도로 값을 나타내기. 이 템플릿은 폭만 쓴다.
- 나쁜 경우를 부록에만 두기.
- 표를 본문에 넣기.
- 값을 바꾸고 제목, 부제, `aria-label`의 숫자를 그대로 두기.
- 한 장에 표와 그림과 문단을 함께 넣기. 남는 근거는 부록으로 보낸다.

## 9. 출력 계약

- 완성된 단일 HTML 파일 하나를 낸다. 외부 요청은 Pretendard CDN뿐이고 스크립트는 `(() => { … })()` 안에 둔다. "나머지는 동일" 같은 생략을 하지 않는다.
- 길이가 부족하면 장 수나 문장을 줄여서라도 닫는 태그까지 완성한다.
- 응답은 전체 HTML, 한 줄 요약, 필요하면 가안으로 채운 값과 빈 값을 세 줄 안에 적는 순서다. 사용자에게는 높임말로 쓴다.

점검표

1. 열린 폭의 비율이 값 ÷ `frame`과 같은가.
2. 요약, 회수, 부록 표의 누계와 연도가 같은가.
3. 요약 장에 금액, 이익, 회수, 나쁜 경우가 모두 있는가.
4. 제목이 한 줄이고 결론을 말하는가. 말끝이 한 가지인가.
5. 같은 숫자가 장마다 같은가. 합계와 비율을 다시 계산했는가.
6. 출처 17px, 나머지 16px 이상이고 겹치거나 잘린 글이 없는가.
7. 음수, 0, 100%를 넘는 값, 비어 있는 값이 뜻대로 보이는가.
8. `window.showSlide`가 있고 첫 장만 `active`인가.
9. 인쇄하면 한 장이 한 쪽으로 나오는가.

## 10. PPTX 출력 모드

- `python-pptx`로 13.333in × 7.5in 문서를 만든다. 슬라이드를 통째로 그림 파일로 넣지 않는다.
- 색은 §2.1의 값을 그대로 쓰고, 글꼴은 Latin과 East Asian 모두 `Pretendard`로 지정한다. 1600px이 13.333in, 1px이 0.6pt다. 제목 27~29pt, 부제 14.5pt, 본문 10pt 이상, 출처 10pt다. 가장 작은 글자는 10pt다.
- 문은 문틀 선, 빛이 든 가운데 사각형, 양쪽 문짝 사각형으로 그린다. 가운데 사각형의 너비만 바꾸면 값이 바뀐다.
- 기둥 줄은 100% 누적 막대로, 계단은 얇은 디딤판과 기둥 사각형으로, 부록 표는 기본 표로 만든다.
- 그림마다 발표자 노트에 원본 값을 적는다. 정확히 비교할 값은 도형 옆에 글로 남긴다.
- 파일 이름은 `navy-gold-<주제>.pptx`다.

## 11. 우선순위

1. 사용자의 요청과 사용자가 준 값. 준 값은 바꾸지 않는다.
2. 사용자가 명시한 디자인 변경. 요청한 부분만 바꾸고 나머지는 지킨다.
3. 사실과 숫자의 정확성.
4. 폭과 값의 일치, 나쁜 경우의 공개.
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
<title>이사회 투자 승인안</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css">
<style>
:root {
  --night: #0B1B3A; --night-up: #16294F; --deep: #071226; --day: #EEF1F6; --day-low: #DDE3EE;
  --white: #E8EDF6; --white-dim: #A9B6CE; --navy: #0F1D38; --navy-dim: #4A5872; --gold: #D9A32B; --gold-ink: #7A5606;
  --stone-1: #1D3460; --stone-2: #3C558A; --stone-3: #6C84B3; --stone-4: #A9B6CE;
  --letter: 'Pretendard Variable', Pretendard, SL Malgun, -apple-system, system-ui, sans-serif;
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
.dark { --ground: var(--night); --ink: var(--white); --dim: var(--white-dim); --glow: var(--gold); --line: var(--stone-2); --post: var(--stone-3); --leaf: var(--stone-1); --leaf-in: var(--stone-2); --light: var(--stone-4); --patch: var(--night-up); }
.light { --ground: var(--day); --ink: var(--navy); --dim: var(--navy-dim); --glow: var(--gold-ink); --line: var(--stone-4); --post: var(--stone-2); --leaf: var(--stone-3); --leaf-in: var(--stone-4); --light: #FFFFFF; --patch: var(--day-low); }
.slide em { color: var(--glow); }
/* 처마: 넓은 돌 한 장과 받침돌 줄 */
.eave { position: absolute; left: 5cqw; right: 5cqw; top: 9.4cqh; height: 1.5cqh; background: linear-gradient(var(--post) 45%, transparent 45%), repeating-linear-gradient(90deg, var(--post) 0 0.7cqw, transparent 0.7cqw 1.4cqw); }
.where { position: absolute; left: 5cqw; right: 5cqw; top: 5cqh; display: flex; justify-content: space-between; gap: 3cqw; font-size: 1.125cqw; font-weight: 700; color: var(--dim); }
.where b { color: var(--glow); }
.claim { position: absolute; left: 5cqw; top: 13.6cqh; font-size: 2.9cqw; font-weight: 800; line-height: 1.15; letter-spacing: -0.03em; white-space: nowrap; }
.scope { position: absolute; left: 5cqw; top: 20.6cqh; font-size: 1.5cqw; font-weight: 700; line-height: 1.35; white-space: nowrap; }
.floor { position: absolute; left: 5cqw; right: 5cqw; top: 28cqh; bottom: 10.8889cqh; }
.floor svg { width: 100%; height: 100%; }
.cite { position: absolute; left: 5cqw; right: 5cqw; bottom: 4.2cqh; display: flex; justify-content: space-between; gap: 3cqw; font-size: 1.0625cqw; line-height: 1.4; color: var(--dim); }
.cite b { flex: none; max-width: 24cqw; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.duo { display: grid; grid-template-columns: 1fr 20cqw; gap: 4cqw; }
.facts { display: grid; grid-auto-rows: 1fr; }
.facts div { padding-top: 2cqh; border-top: 3px solid var(--post); }
.facts b { display: block; font-size: 3.3cqw; font-weight: 850; line-height: 1.1; letter-spacing: -0.04em; }
.facts b small { font-size: 0.45em; letter-spacing: 0; }
.facts span { display: block; margin-top: 1cqh; font-size: 1.25cqw; font-weight: 600; line-height: 1.45; color: var(--dim); }
/* 표지 */
.front-art { position: absolute; inset: 0; width: 100%; height: 100%; }
.stamp { position: absolute; left: 5cqw; top: 6.4cqh; padding: 0.7cqh 1cqw; border: 2px solid var(--gold); font-size: 1.25cqw; font-weight: 700; color: var(--gold); white-space: nowrap; }
.opening .title { position: absolute; left: 5cqw; top: 19cqh; width: 46cqw; }
.opening .by { max-width: 43cqw; font-size: 1.3cqw; font-weight: 700; line-height: 1.45; color: var(--dim); }
.opening h1 { margin-top: 2.6cqh; font-size: 5.6cqw; font-weight: 850; line-height: 1.12; letter-spacing: -0.045em; white-space: nowrap; }
.opening .lead { width: 41cqw; margin-top: 3cqh; font-size: 1.5cqw; font-weight: 600; line-height: 1.55; }
.opening .key { position: absolute; left: 5cqw; bottom: 9cqh; width: 41cqw; padding-top: 2.2cqh; border-top: 2px solid var(--line); font-size: 1.25cqw; font-weight: 700; line-height: 1.5; color: var(--dim); }
/* 부록 표 */
.sums { width: 100%; border-collapse: collapse; font-size: 1.25cqw; line-height: 1.35; }
.sums th, .sums td { padding: 0.8cqh 0.8cqw; border-bottom: 1.5px solid var(--line); text-align: right; }
.sums th { font-size: 1.25cqw; font-weight: 700; color: var(--dim); }
.sums th:first-child, .sums td:first-child { padding-left: 0; text-align: left; }
.sums td:not(:first-child):not(:last-child) { white-space: nowrap; }
.sums tr.hot td { font-weight: 850; background: var(--patch); }
.sums caption { padding-bottom: 1cqh; font-size: 1.25cqw; font-weight: 800; text-align: left; }
.two { display: grid; grid-template-columns: 0.72fr 1fr; gap: 4cqw; align-items: start; }
@media print { html, body { overflow: visible; } .slide { position: relative !important; opacity: 1 !important; visibility: visible !important; width: 1600px; height: 900px; break-after: page; } }
/* 긴 제목이 머리 선 위로 올라가지 않는 자리(cqw) */
[data-hd="title"] { --hd-top: 6.4; }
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
<!-- 이 덱의 장치: 두 문짝 사이의 열린 폭이 값이고 문틀 폭이 기준(100%)이다. 비중은 기둥 사이의 폭으로, 증감은 계단의 높이로 읽는다 -->
<section class="slide active dark opening" data-id="cover" data-hd-skip>
  <svg class="front-art" data-bleed viewBox="0 0 1600 900" aria-hidden="true"><path d="M838 196H1600V812H838z" fill="var(--deep)"/><path d="M860.6 772.0L906.2 276.0L1000.4 276.0L967.8 772.0z" fill="var(--stone-4)" fill-opacity="1"/><path d="M936.7 772.0L973.1 276.0L1000.4 276.0L967.8 772.0z" fill="var(--night)" fill-opacity="0.34"/><path d="M860.6 772.0L906.2 276.0L919.4 276.0L875.6 772.0z" fill="var(--night)" fill-opacity="0.16"/><path d="M879.5 764.0L921.0 290.0" stroke="var(--night)" stroke-opacity=".42" stroke-width="3" stroke-linecap="round"/><path d="M893.4 764.0L933.3 290.0" stroke="var(--night)" stroke-opacity=".42" stroke-width="3" stroke-linecap="round"/><path d="M907.9 764.0L946.0 290.0" stroke="var(--night)" stroke-opacity=".42" stroke-width="3" stroke-linecap="round"/><path d="M922.3 764.0L958.8 290.0" stroke="var(--night)" stroke-opacity=".42" stroke-width="3" stroke-linecap="round"/><path d="M937.3 764.0L972.0 290.0" stroke="var(--night)" stroke-opacity=".42" stroke-width="3" stroke-linecap="round"/><path d="M952.3 764.0L985.3 290.0" stroke="var(--night)" stroke-opacity=".42" stroke-width="3" stroke-linecap="round"/><path d="M896.7 232.0L1016.7 232.0L1016.7 250.0L1003.7 276.0L909.7 276.0L896.7 250.0z" fill="var(--stone-4)"/><path d="M896.7 250.0L1016.7 250.0L1003.7 276.0L909.7 276.0z" fill="var(--night)" fill-opacity=".3"/><path d="M852 772h120v14h8v18h-136v-18h8z" fill="var(--stone-4)"/><path d="M844 795h136v9h-136z" fill="var(--night)" fill-opacity=".3"/><path d="M1022.5 772.0L1048.4 276.0L1142.5 276.0L1129.7 772.0z" fill="var(--gold)" fill-opacity="1"/><path d="M1098.6 772.0L1115.2 276.0L1142.5 276.0L1129.7 772.0z" fill="var(--night)" fill-opacity="0.34"/><path d="M1022.5 772.0L1048.4 276.0L1061.5 276.0L1037.5 772.0z" fill="var(--night)" fill-opacity="0.16"/><path d="M1041.1 764.0L1063.7 290.0" stroke="var(--night)" stroke-opacity=".42" stroke-width="3" stroke-linecap="round"/><path d="M1055.0 764.0L1076.0 290.0" stroke="var(--night)" stroke-opacity=".42" stroke-width="3" stroke-linecap="round"/><path d="M1069.4 764.0L1088.8 290.0" stroke="var(--night)" stroke-opacity=".42" stroke-width="3" stroke-linecap="round"/><path d="M1083.9 764.0L1101.5 290.0" stroke="var(--night)" stroke-opacity=".42" stroke-width="3" stroke-linecap="round"/><path d="M1098.9 764.0L1114.8 290.0" stroke="var(--night)" stroke-opacity=".42" stroke-width="3" stroke-linecap="round"/><path d="M1113.9 764.0L1128.0 290.0" stroke="var(--night)" stroke-opacity=".42" stroke-width="3" stroke-linecap="round"/><path d="M1037.2 232.0L1157.2 232.0L1157.2 250.0L1144.2 276.0L1050.2 276.0L1037.2 250.0z" fill="var(--gold)"/><path d="M1037.2 250.0L1157.2 250.0L1144.2 276.0L1050.2 276.0z" fill="var(--night)" fill-opacity=".3"/><path d="M1015 772h120v14h8v18h-136v-18h8z" fill="var(--gold)"/><path d="M1007 795h136v9h-136z" fill="var(--night)" fill-opacity=".3"/><path d="M1184.3 772.0L1190.5 276.0L1284.7 276.0L1291.6 772.0z" fill="var(--stone-4)" fill-opacity="1"/><path d="M1260.5 772.0L1257.4 276.0L1284.7 276.0L1291.6 772.0z" fill="var(--night)" fill-opacity="0.34"/><path d="M1184.3 772.0L1190.5 276.0L1203.7 276.0L1199.4 772.0z" fill="var(--night)" fill-opacity="0.16"/><path d="M1202.6 764.0L1206.4 290.0" stroke="var(--night)" stroke-opacity=".42" stroke-width="3" stroke-linecap="round"/><path d="M1216.6 764.0L1218.7 290.0" stroke="var(--night)" stroke-opacity=".42" stroke-width="3" stroke-linecap="round"/><path d="M1231.0 764.0L1231.5 290.0" stroke="var(--night)" stroke-opacity=".42" stroke-width="3" stroke-linecap="round"/><path d="M1245.5 764.0L1244.2 290.0" stroke="var(--night)" stroke-opacity=".42" stroke-width="3" stroke-linecap="round"/><path d="M1260.5 764.0L1257.5 290.0" stroke="var(--night)" stroke-opacity=".42" stroke-width="3" stroke-linecap="round"/><path d="M1275.4 764.0L1270.7 290.0" stroke="var(--night)" stroke-opacity=".42" stroke-width="3" stroke-linecap="round"/><path d="M1177.6 232.0L1297.6 232.0L1297.6 250.0L1284.6 276.0L1190.6 276.0L1177.6 250.0z" fill="var(--stone-4)"/><path d="M1177.6 250.0L1297.6 250.0L1284.6 276.0L1190.6 276.0z" fill="var(--night)" fill-opacity=".3"/><path d="M1178 772h120v14h8v18h-136v-18h8z" fill="var(--stone-4)"/><path d="M1170 795h136v9h-136z" fill="var(--night)" fill-opacity=".3"/><path d="M1346.2 772.0L1332.7 276.0L1426.9 276.0L1453.5 772.0z" fill="var(--stone-4)" fill-opacity="1"/><path d="M1422.4 772.0L1399.6 276.0L1426.9 276.0L1453.5 772.0z" fill="var(--night)" fill-opacity="0.34"/><path d="M1346.2 772.0L1332.7 276.0L1345.9 276.0L1361.3 772.0z" fill="var(--night)" fill-opacity="0.16"/><path d="M1364.2 764.0L1349.1 290.0" stroke="var(--night)" stroke-opacity=".42" stroke-width="3" stroke-linecap="round"/><path d="M1378.1 764.0L1361.4 290.0" stroke="var(--night)" stroke-opacity=".42" stroke-width="3" stroke-linecap="round"/><path d="M1392.6 764.0L1374.2 290.0" stroke="var(--night)" stroke-opacity=".42" stroke-width="3" stroke-linecap="round"/><path d="M1407.0 764.0L1387.0 290.0" stroke="var(--night)" stroke-opacity=".42" stroke-width="3" stroke-linecap="round"/><path d="M1422.0 764.0L1400.2 290.0" stroke="var(--night)" stroke-opacity=".42" stroke-width="3" stroke-linecap="round"/><path d="M1437.0 764.0L1413.4 290.0" stroke="var(--night)" stroke-opacity=".42" stroke-width="3" stroke-linecap="round"/><path d="M1318.0 232.0L1438.0 232.0L1438.0 250.0L1425.0 276.0L1331.0 276.0L1318.0 250.0z" fill="var(--stone-4)"/><path d="M1318.0 250.0L1438.0 250.0L1425.0 276.0L1331.0 276.0z" fill="var(--night)" fill-opacity=".3"/><path d="M1341 772h120v14h8v18h-136v-18h8z" fill="var(--stone-4)"/><path d="M1333 795h136v9h-136z" fill="var(--night)" fill-opacity=".3"/><path d="M1508.1 772.0L1474.9 276.0L1569.1 276.0L1615.4 772.0z" fill="var(--stone-4)" fill-opacity="1"/><path d="M1584.3 772.0L1541.7 276.0L1569.1 276.0L1615.4 772.0z" fill="var(--night)" fill-opacity="0.34"/><path d="M1508.1 772.0L1474.9 276.0L1488.0 276.0L1523.1 772.0z" fill="var(--night)" fill-opacity="0.16"/><path d="M1525.8 764.0L1491.9 290.0" stroke="var(--night)" stroke-opacity=".42" stroke-width="3" stroke-linecap="round"/><path d="M1539.7 764.0L1504.2 290.0" stroke="var(--night)" stroke-opacity=".42" stroke-width="3" stroke-linecap="round"/><path d="M1554.2 764.0L1516.9 290.0" stroke="var(--night)" stroke-opacity=".42" stroke-width="3" stroke-linecap="round"/><path d="M1568.6 764.0L1529.7 290.0" stroke="var(--night)" stroke-opacity=".42" stroke-width="3" stroke-linecap="round"/><path d="M1583.6 764.0L1542.9 290.0" stroke="var(--night)" stroke-opacity=".42" stroke-width="3" stroke-linecap="round"/><path d="M1598.6 764.0L1556.2 290.0" stroke="var(--night)" stroke-opacity=".42" stroke-width="3" stroke-linecap="round"/><path d="M1458.4 232.0L1578.4 232.0L1578.4 250.0L1565.4 276.0L1471.4 276.0L1458.4 250.0z" fill="var(--stone-4)"/><path d="M1458.4 250.0L1578.4 250.0L1565.4 276.0L1471.4 276.0z" fill="var(--night)" fill-opacity=".3"/><path d="M1504 772h120v14h8v18h-136v-18h8z" fill="var(--stone-4)"/><path d="M1496 795h136v9h-136z" fill="var(--night)" fill-opacity=".3"/><path d="M842 196H1640V232H842z" fill="var(--stone-3)"/><path d="M842 226H1640V232H842z" fill="var(--night)" fill-opacity=".4"/><path d="M842 196L786 108H1600V196z" fill="var(--stone-1)"/><path d="M852 196H894L853.8 120H806.9z" fill="var(--stone-2)"/><path d="M932 196H974L943.3 120H896.3z" fill="var(--stone-2)"/><path d="M1012 196H1054L1032.7 120H985.7z" fill="var(--stone-2)"/><path d="M1092 196H1134L1122.1 120H1075.2z" fill="var(--stone-2)"/><path d="M1172 196H1214L1211.5 120H1164.6z" fill="var(--stone-2)"/><path d="M1252 196H1294L1301.0 120H1254.0z" fill="var(--stone-2)"/><path d="M1332 196H1374L1390.4 120H1343.4z" fill="var(--stone-2)"/><path d="M1412 196H1454L1479.8 120H1432.9z" fill="var(--stone-2)"/><path d="M1492 196H1534L1569.2 120H1522.3z" fill="var(--stone-2)"/><path d="M1572 196H1614L1658.6 120H1611.7z" fill="var(--stone-2)"/><path d="M786 70H1600V108H786z" fill="var(--stone-4)"/><path d="M786 98H1600V108H786z" fill="var(--night)" fill-opacity=".34"/><path d="M770 50H1600V70H770z" fill="var(--white)"/><path d="M826 804H1600v24H826z" fill="var(--stone-4)"/><path d="M808 828H1600v24H808z" fill="var(--stone-3)"/><path d="M790 852H1600v24H790z" fill="var(--stone-2)"/><path d="M772 876H1600v24H772z" fill="var(--stone-1)"/></svg>
  <span class="stamp">기밀 · 이사회 안건 제3호</span>
  <div class="title">
    <p class="by">청운제약 전략기획실 · 2026년 12월 18일</p>
    <h1>개량신약 투자<br><em>1,800억 원</em> 승인안</h1>
    <p class="lead">12월 18일 이사회에 투자 1,800억 원과 1차 집행 700억 원의 승인을 요청함. 2029년 이익률 12% 회복이 목표임.</p>
  </div>
  <p class="key">문이 열린 폭 = 값, 문틀 = 기준. 비중은 기둥 사이의 폭, 증감은 계단의 높이</p>
</section>
<section class="slide light" data-id="brief">
  <p class="where"><b>요약</b><span>이사회 보고 · 2026년 12월</span></p>
  <div class="eave" aria-hidden="true"></div>
  <h2 class="claim" data-hd="title">1,800억 원을 투자해 2029년 이익률 <em>12%</em> 회복을 목표로 함</h2>
  <p class="scope" data-hd="sub">영업이익률의 현재와 2029년 전망(문틀 = 목표 12%, 열린 폭 = 이익률)</p>
  <div class="floor duo" data-hd="body"><svg data-fig="brief" viewBox="0 0 1056 550" role="img" aria-label="현재 8.4%, 투자하지 않으면 6.5%, 투자하면 12.0%"></svg><div class="facts"><div><b>1,254<small>억 원</small></b><span>순현재가치<br>내부수익률 26.9%, 2032년 회수</span></div><div><b>138<small>억 원</small></b><span>나쁜 경우의 순현재가치<br>내부수익률 11.2%, 2034년 회수</span></div></div></div>
  <p class="cite"><span>주: 할인율 9%, 2027~2036년 세후 증분 현금 기준. 나쁜 경우 = 증분 현금이 40% 적을 때. 출처: 중기 손익 계획(2026.11)</span><b>청운제약</b></p>
</section>
<section class="slide dark" data-id="mix">
  <p class="where"><b>진단 · 매출 구성</b><span>이사회 보고 · 2026년 12월</span></p>
  <div class="eave" aria-hidden="true"></div>
  <h2 class="claim" data-hd="title">매출의 <em>58%</em>가 약가 인하 대상인 제네릭임</h2>
  <p class="scope" data-hd="sub">제품군별 매출 비중(기둥 사이의 폭 = 비중, 2022년과 2026년)</p>
  <div class="floor" data-hd="body"><svg data-fig="mix" viewBox="0 0 1440 550" role="img" aria-label="제네릭 비중은 70%에서 58%로 줄고 개량신약은 8%에서 24%로 늘어남"></svg></div>
  <p class="cite"><span>주: 2027년 평균 인하율 4%를 적용하면 영업이익이 144억 원 줄어듦(3,600억 원 × 4%). 출처: 재무팀 매출 집계(2026.11)</span><b>청운제약</b></p>
</section>
<section class="slide light" data-id="slope">
  <p class="where"><b>진단 · 이익률</b><span>이사회 보고 · 2026년 12월</span></p>
  <div class="eave" aria-hidden="true"></div>
  <h2 class="claim" data-hd="title">약가 인하가 이익률 하락 요인 3.4%p의 <em>47%</em>를 차지함</h2>
  <p class="scope" data-hd="sub">영업이익률 변동(계단 높이 = %p, 2023년 실적과 2026년 전망)</p>
  <div class="floor" data-hd="body"><svg data-fig="slope" viewBox="0 0 1440 550" role="img" aria-label="11.2%에서 약가 1.6, 원료 0.9, 경쟁 0.7, 판관비 0.2%p가 내려가고 개량신약이 0.6%p 올려 8.4%가 됨"></svg></div>
  <p class="cite"><span>주: 47% = 1.6 ÷ 하락 요인 합 3.4%p. 개량신약 +0.6%p를 더한 순하락은 2.8%p임. 출처: 재무팀 손익 집계(2026.11)</span><b>청운제약</b></p>
</section>
<section class="slide dark" data-id="products">
  <p class="where"><b>진단 · 제품군</b><span>이사회 보고 · 2026년 12월</span></p>
  <div class="eave" aria-hidden="true"></div>
  <h2 class="claim" data-hd="title">개량신약의 이익률은 15.2%로 제네릭의 <em>1.9배</em>임</h2>
  <p class="scope" data-hd="sub">제품군별 영업이익률(문틀 = 20%, 열린 폭 = 이익률, 2026년 전망)</p>
  <div class="floor" data-hd="body"><svg data-fig="products" viewBox="0 0 1440 550" role="img" aria-label="당뇨 개량신약 16.0%, 고혈압 개량신약 14.2%, 만성질환 제네릭 10.5%, 일반 6.0%, 저마진 1.2%, 기타 0.5%"></svg></div>
  <p class="cite"><span>주: 개량신약 226억 원 ÷ 1,490억 원 = 15.2%, 제네릭 288억 원 ÷ 3,600억 원 = 8.0%. 공통비 배부 뒤 기준. 출처: 제품군별 손익(2026.11)</span><b>청운제약</b></p>
</section>
<section class="slide light" data-id="prune">
  <p class="where"><b>방안 · 품목 정리</b><span>이사회 보고 · 2026년 12월</span></p>
  <div class="eave" aria-hidden="true"></div>
  <h2 class="claim" data-hd="title">이익이 거의 없는 품목 <em>42개</em>를 2028년까지 정리함</h2>
  <p class="scope" data-hd="sub">판매 품목 186개와 정리 순서(문 하나 = 품목 1개, 닫힌 문 = 정리)</p>
  <div class="floor duo" data-hd="body"><svg data-fig="prune" viewBox="0 0 1056 550" role="img" aria-label="186개 가운데 2027년에 20개, 2028년에 22개를 닫아 144개가 남음"></svg><div class="facts"><div><b>410<small>억 원</small></b><span>42개 품목의 매출. 전체의 6.6%</span></div><div><b>5<small>억 원</small></b><span>42개 품목의 영업이익. 전체의 1%</span></div></div></div>
  <p class="cite"><span>주: 정리 기준은 영업이익률 3% 미만 제네릭. 대체 처방이 없는 품목은 제외함. 출처: 제품군별 손익(2026.11)</span><b>청운제약</b></p>
</section>
<section class="slide dark" data-id="gates">
  <p class="where"><b>방안 · 투자 관문</b><span>이사회 보고 · 2026년 12월</span></p>
  <div class="eave" aria-hidden="true"></div>
  <h2 class="claim" data-hd="title">관문 <em>4개</em>를 통과할 때마다 품목 예산을 더 집행함</h2>
  <p class="scope" data-hd="sub">관문별 누적 집행 한도(문틀 = 품목 예산 100%, 열린 폭 = 집행 한도)</p>
  <div class="floor" data-hd="body"><svg data-fig="gates" viewBox="0 0 1440 550" role="img" aria-label="누적 10%, 25%, 70%, 100%까지 집행함"></svg></div>
  <p class="cite"><span>주: 통과하지 못하면 그 관문의 누적 한도에서 집행을 멈춤. 출처: 투자 심사 기준안(2026.11)</span><b>청운제약</b></p>
</section>
<section class="slide light" data-id="split">
  <p class="where"><b>재무 · 투자 배분</b><span>이사회 보고 · 2026년 12월</span></p>
  <div class="eave" aria-hidden="true"></div>
  <h2 class="claim" data-hd="title">투자의 <em>65%</em>를 연구개발에 배정함</h2>
  <p class="scope" data-hd="sub">1,800억 원의 항목별, 연도별 배분(기둥 사이의 폭 = 금액, 억 원)</p>
  <div class="floor" data-hd="body"><svg data-fig="split" viewBox="0 0 1440 550" role="img" aria-label="후기 임상 630, 초기 임상 540, 공장 자동화 396, 해외 판매망 234억 원"></svg></div>
  <p class="cite"><span>주: 연구개발 = 후기 임상 630 + 초기 임상 540 = 1,170억 원. 반올림으로 비중 합이 100%임. 출처: 투자 계획안(2026.11)</span><b>청운제약</b></p>
</section>
<section class="slide dark" data-id="cash">
  <p class="where"><b>재무 · 수익성</b><span>이사회 보고 · 2026년 12월</span></p>
  <div class="eave" aria-hidden="true"></div>
  <h2 class="claim" data-hd="title">투자금은 <em>2032년</em>에 모두 회수할 전망임</h2>
  <p class="scope" data-hd="sub">무대응 대비 누적 증분 현금(디딤판의 높이 = 누적액, 억 원, 굵은 선 = 0)</p>
  <div class="floor" data-hd="body"><svg data-fig="cash" viewBox="0 0 1440 550" role="img" aria-label="2029년 -1,260억 원까지 내려갔다가 2032년 +560억 원으로 올라섬"></svg></div>
  <p class="cite"><span>주: 세후 증분 현금에서 투자액을 뺀 누계. 점선은 증분 현금이 40% 적은 나쁜 경우임. 연도별 값은 부록에 있음. 출처: 중기 손익 계획(2026.11)</span><b>청운제약</b></p>
</section>
<section class="slide light" data-id="debt">
  <p class="where"><b>재무 · 차입</b><span>이사회 보고 · 2026년 12월</span></p>
  <div class="eave" aria-hidden="true"></div>
  <h2 class="claim" data-hd="title">차입 배율은 최고 <em>2.2배</em>로 내부 기준 2.5배 안에 머묾</h2>
  <p class="scope" data-hd="sub">상각 전 영업이익 대비 순차입금(기둥 높이 = 배율, 들보 = 기준 2.5배, 점선 = 위험이 겹칠 때)</p>
  <div class="floor" data-hd="body"><svg data-fig="debt" viewBox="0 0 1440 550" role="img" aria-label="2027년 2.2배가 가장 높고, 위험 5건이 겹쳐도 2.4배임"></svg></div>
  <p class="cite"><span>주: 점선은 위험 5건이 동시에 일어날 때의 높이. 2027년에 한 번에 집행하면 3.1배로 기준을 넘음. 출처: 자금 계획(2026.11)</span><b>청운제약</b></p>
</section>
<section class="slide dark" data-id="risks">
  <p class="where"><b>재무 · 위험</b><span>이사회 보고 · 2026년 12월</span></p>
  <div class="eave" aria-hidden="true"></div>
  <h2 class="claim" data-hd="title">위험 5건이 겹쳐도 이익률 <em>7.7%</em>로 무대응 6.5%보다 높음</h2>
  <p class="scope" data-hd="sub">위험별 2029년 영업이익(문틀 = 목표 960억 원, 열린 폭 = 남는 이익)</p>
  <div class="floor" data-hd="body"><svg data-fig="risks" viewBox="0 0 1440 550" role="img" aria-label="허가 지연이 가장 커서 770억 원이 남고 모두 겹치면 535억 원이 남음"></svg></div>
  <p class="cite"><span>주: 7.7% = 535억 원 ÷ 6,979억 원. 경보 기준을 넘으면 2주 안에 대응안을 확정함. 출처: 위험 분석(2026.11)</span><b>청운제약</b></p>
</section>
<section class="slide dark" data-id="decide">
  <p class="where"><b>결의 요청</b><span>이사회 보고 · 2026년 12월</span></p>
  <div class="eave" aria-hidden="true"></div>
  <h2 class="claim" data-hd="title">12월 18일, 투자 <em>1,800억 원</em>과 1차 집행 700억 원의 승인을 요청함</h2>
  <p class="scope" data-hd="sub">결의 사항 3건과 승인 뒤 일정(2027~2028년)</p>
  <div class="floor" data-hd="body"><svg data-fig="decide" viewBox="0 0 1440 550" role="img" aria-label="투자 총액, 1차 집행, 분기 보고 체계의 승인을 요청함"></svg></div>
  <p class="cite"><span>주: 결의 2의 700억 원은 결의 1의 1,800억 원에 포함됨. 2차 집행은 2027년 12월 이사회에 관문 결과와 함께 올림</span><b>청운제약</b></p>
</section>
<section class="slide light" data-id="plan">
  <p class="where"><b>부록 1 · 일정</b><span>이사회 보고 · 2026년 12월</span></p>
  <div class="eave" aria-hidden="true"></div>
  <h2 class="claim" data-hd="title">첫 신약은 <em>2028년 2분기</em> 출시를 목표로 함</h2>
  <p class="scope" data-hd="sub">과제별 기간(열린 문 = 진행하는 분기, 마름모 = 주요 시점)</p>
  <div class="floor" data-hd="body"><svg data-fig="plan" viewBox="0 0 1440 550" role="img" aria-label="일곱 과제의 분기별 기간"></svg></div>
  <p class="cite"><span>주: 당뇨 3제는 타당성 관문을 통과해야 착수함. 출처: 실행 계획안(2026.11)</span><b>청운제약</b></p>
</section>
<section class="slide light" data-id="tables">
  <p class="where"><b>부록 2 · 계산 근거</b><span>이사회 보고 · 2026년 12월</span></p>
  <div class="eave" aria-hidden="true"></div>
  <h2 class="claim" data-hd="title">순현재가치 <em>1,254억 원</em>과 이익률 12%의 계산 근거를 적음</h2>
  <p class="scope" data-hd="sub">할인율 9%, 연말 현금 기준(2026년 11월 추정)</p>
  <div class="floor" data-hd="body"><div class="two"><table class="sums"><caption>연도별 증분 현금(억 원)</caption><thead><tr><th>연도</th><th>투자</th><th>증분 현금</th><th>누계</th><th>나쁜 경우 누계</th></tr></thead><tbody><tr><td>2027</td><td>700</td><td>0</td><td>-700</td><td>-700</td></tr><tr><td>2028</td><td>650</td><td>120</td><td>-1,230</td><td>-1,278</td></tr><tr><td>2029</td><td>450</td><td>420</td><td>-1,260</td><td>-1,476</td></tr><tr><td>2030</td><td>0</td><td>560</td><td>-700</td><td>-1,140</td></tr><tr><td>2031</td><td>0</td><td>620</td><td>-80</td><td>-768</td></tr><tr class=hot><td>2032</td><td>0</td><td>640</td><td>560</td><td>-384</td></tr><tr><td>2033</td><td>0</td><td>640</td><td>1,200</td><td>0</td></tr><tr><td>2034</td><td>0</td><td>640</td><td>1,840</td><td>384</td></tr><tr><td>2035</td><td>0</td><td>600</td><td>2,440</td><td>744</td></tr><tr><td>2036</td><td>0</td><td>560</td><td>3,000</td><td>1,080</td></tr></tbody></table><div><table class="sums"><caption>2029년 영업이익 960억 원의 구성(2026년 520억 원 대비, 억 원)</caption><thead><tr><th>요인</th><th>금액</th><th>근거</th></tr></thead><tbody><tr><td>개량신약 매출 증가</td><td>+760</td><td>매출 증가 2,110억 원 × 36%</td></tr><tr><td>품목 정리, 자동화, 해외</td><td>+175</td><td>51 + 60 + 64</td></tr><tr><td>약가 인하</td><td>-205</td><td>재평가 144 + 연 1% 61</td></tr><tr><td>연구개발과 상각</td><td>-257</td><td>180 + 77</td></tr><tr><td>원료 단가</td><td>-33</td><td>8월 인상분의 연간 반영</td></tr><tr class=hot><td>합계</td><td>+440</td><td>520 + 440 = 960</td></tr></tbody></table><div style="height: 2cqh"></div><table class="sums"><caption>차입 배율(배)</caption><thead><tr><th>구분</th><th>2026</th><th>2027</th><th>2028</th><th>2029</th><th>2030</th></tr></thead><tbody><tr><td>순차입금(억 원)</td><td>1,498</td><td>1,774</td><td>1,920</td><td>1,713</td><td>1,212</td></tr><tr><td>상각 전 영업이익(억 원)</td><td>1,070</td><td>815</td><td>1,080</td><td>1,587</td><td>1,673</td></tr><tr class=hot><td>배율</td><td>1.4</td><td>2.2</td><td>1.8</td><td>1.1</td><td>0.7</td></tr></tbody></table></div></div></div>
  <p class="cite"><span>주: 순현재가치는 연도별 순현금(증분 현금 - 투자)을 9%로 할인한 합. 2037년 이후 가치는 넣지 않음. 출처: 중기 손익 계획, 자금 계획(2026.11)</span><b>청운제약</b></p>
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
/* 이 덱의 값은 모두 여기 있다. frame은 문틀 폭이 나타내는 기준값이다 */
const DATA = {
  brief: { frame: 12, unit: '%', digits: 1, pick: '투자할 때', rows: [{ name: '현재', note: '2026년 전망', v: 8.4 }, { name: '투자하지 않을 때', note: '2029년 전망', v: 6.5 }, { name: '투자할 때', note: '2029년 목표', v: 12.0 }] },
  mix: { unit: '%', pick: '제네릭', rows: [
    { name: '2022년', note: '매출 5,300억 원', parts: [{ name: '제네릭', v: 70 }, { name: '기타', v: 22 }, { name: '개량신약', v: 8 }] },
    { name: '2026년', note: '매출 6,200억 원', parts: [{ name: '제네릭', v: 58 }, { name: '기타', v: 18 }, { name: '개량신약', v: 24 }] } ] },
  slope: { start: 11.2, startName: '2023년', endName: '2026년 전망', unit: '%', step: '%p', pick: '약가 인하', rows: [{ name: '약가 인하', v: -1.6 }, { name: '원료 단가', v: -0.9 }, { name: '경쟁사 인하', v: -0.7 }, { name: '판매관리비', v: -0.2 }, { name: '개량신약 증가', v: 0.6 }] },
  products: { frame: 20, unit: '%', digits: 1, picks: ['당뇨 개량신약', '고혈압 개량신약'], rows: [{ name: '당뇨 개량신약', note: '매출 820억 원', v: 16.0 }, { name: '고혈압 개량신약', note: '670억 원', v: 14.2 }, { name: '만성질환 제네릭', note: '2,050억 원', v: 10.5 }, { name: '일반 제네릭', note: '1,140억 원', v: 6.0 }, { name: '저마진 42개', note: '410억 원', v: 1.2 }, { name: '기타', note: '1,110억 원', v: 0.5 }] },
  prune: { all: 186, unit: '개', keep: '유지', cuts: [{ name: '2027년 정리', n: 20 }, { name: '2028년 정리', n: 22 }] },
  gates: { frame: 100, unit: '%', head: '누적', pick: '임상과 허가', rows: [{ name: '후보 발굴', note: '처방 시장 500억 원 이상, 특허 회피', who: '경영위원회 · 3개월', v: 10 }, { name: '타당성 검토', note: '5년 이익이 개발비의 2배 이상', who: '경영위원회 · 6개월', v: 25 }, { name: '임상과 허가', note: '허가 성공 확률 70% 이상', who: '이사회 · 24~36개월', v: 70 }, { name: '출시와 점검', note: '출시 3년 안에 이익률 12%', who: '이사회 · 분기 보고', v: 100 }] },
  split: { unit: '억 원', pick: '후기 임상', rows: [
    { name: '항목', note: '3년 합계', parts: [{ name: '후기 임상', v: 630 }, { name: '초기 임상', v: 540 }, { name: '공장 자동화', v: 396 }, { name: '해외 판매망', v: 234 }] },
    { name: '연도', note: '집행 시점', parts: [{ name: '2027년', v: 700 }, { name: '2028년', v: 650 }, { name: '2029년', v: 450 }] } ] },
  /* signed: true면 양수 앞에 +를 붙인다. 잔액처럼 증감이 아닌 값이면 지운다 */
  cash: { unit: '억 원', signed: true, years: [2027, 2028, 2029, 2030, 2031, 2032, 2033, 2034], base: [-700, -1230, -1260, -700, -80, 560, 1200, 1840], bad: [-700, -1278, -1476, -1140, -768, -384, 0, 384], badName: '나쁜 경우', backName: '회수' },
  debt: { frame: 2.5, limit: '내부 기준', toGo: '기준까지', unit: '배', digits: 1, pick: '2027년', whatIf: '위험 시', rows: [{ name: '2026년', v: 1.4, worst: 1.4 }, { name: '2027년', v: 2.2, worst: 2.4 }, { name: '2028년', v: 1.8, worst: 2.3 }, { name: '2029년', v: 1.1, worst: 1.7 }, { name: '2030년', v: 0.7, worst: 1.1 }] },
  risks: { frame: 960, unit: '억 원', alarm: '경보 기준', pick: '모두 겹칠 때', rows: [{ name: '허가 1년 지연', note: '보완 요구 2회 이상', v: 770 }, { name: '제형 추가 지연', note: '시험 1분기 이상 지연', v: 870 }, { name: '약가 2% 추가 인하', note: '재평가 예고 고시', v: 899 }, { name: '원료 단가 10% 상승', note: '2분기 연속 5% 상승', v: 908 }, { name: '해외 판매 부진', note: '매출 목표 50% 미만', v: 928 }, { name: '모두 겹칠 때', note: '이익 425억 원 감소', v: 535 }] },
  decide: { asks: [{ no: '결의 1', big: '1,800억 원', note: '2027~2029년 투자 총액', w: 1800 }, { no: '결의 2', big: '700억 원', note: '2027년 1차 집행', w: 700 }, { no: '결의 3', big: '분기 보고', note: '품목 손익과 관문 결과', w: 700 }],
    steps: [{ when: '2027년 1분기', what: '1차 집행' }, { when: '2분기', what: '첫 분기 보고' }, { when: '4분기', what: '품목 20개 정리' }, { when: '2028년 2분기', what: '첫 신약 출시' }] },
  /* from과 to는 quarters의 칸 번호(0부터), marks는 주요 시점 */
  plan: { years: ['2027년', '2028년', '2029년'], per: 4, pick: '고혈압 복합제 허가와 출시', rows: [{ name: '고혈압 복합제 허가와 출시', from: 0, to: 5, marks: [[5, '출시']] }, { name: '당뇨 3제 임상 3상', from: 1, to: 11, marks: [[1, '관문']] }, { name: '초기 임상 2개', from: 0, to: 11, marks: [[7, '2상 완료']] }, { name: '제형 추가 3건', from: 0, to: 7, marks: [[2, '1건'], [4, '2건'], [6, '3건']] }, { name: '공장 자동화', from: 2, to: 9, marks: [[7, '1단계'], [9, '2단계']] }, { name: '품목 42개 정리', from: 0, to: 7, marks: [[3, '20개'], [7, '22개']] }, { name: '해외 3개국 진출', from: 3, to: 11, marks: [[6, '첫 출시']] }] },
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
const WORDS = { none: '자료 없음', same: '같음', all: '전체', year: '년', period: '기간', over: '초과', pts: '%p', comma: ', ', to: '~', ...DATA.words }, NODATA = WORDS.none, none = v => v == null || v === '' || !Number.isFinite(+v);
/* 단위는 숫자가 있을 때만 붙인다 */
const amount = (v, unit = '') => none(v) ? NODATA : glue(comma(v), unit);
/* 적은 소수는 반올림하지 않고 그대로 보인다. 6자리는 더하기에서 생기는 오차만 지운다 */
const comma = v => none(v) ? NODATA : (Math.round(v * 1e6) / 1e6 || 0).toLocaleString('ko-KR', { maximumFractionDigits: 6 });
const signed = v => none(v) ? NODATA : Math.round(v * 1e6) === 0 ? WORDS.same : (v > 0 ? '+' : '-') + comma(Math.abs(v));
/* 빈 값은 더하지 않는다 */
const total = list => list.reduce((a, b) => a + (none(b) ? 0 : b), 0), most = (list, low = 0) => Math.max(low, ...list.filter(v => !none(v)));
/* DATA에 값이 있고 그림 자리가 있을 때만 그린다. 한 장이 잘못돼도 나머지 장은 그려진다 */
const scene = (id, draw) => { const host = document.querySelector(`[data-fig="${id}"]`); if (!host || !DATA[id]) return; try { draw(host, DATA[id], ...(host.viewBox ? [host.viewBox.baseVal.width, host.viewBox.baseVal.height] : [])); } catch (err) { console.warn(id, err.message); } };

const V = Object.fromEntries(['ink', 'dim', 'glow', 'line', 'post', 'leaf', 'leaf-in', 'light', 'patch', 'gold', 'navy', 'ground', 'white'].map(k => [k, `var(--${k})`]));
const fixed = (v, n) => none(v) ? NODATA : n ? (+Number(v).toFixed(n) || 0).toFixed(n) : comma(v);
/* 함께 놓이는 값의 소수 자리를 가장 긴 쪽에 맞춘다. 모두 정수면 .0을 붙이지 않는다 */
const digitsOf = list => Math.max(0, ...list.filter(v => !none(v)).map(v => (String(+Number(v).toFixed(6)).split('.')[1] || '').length));
/* 자리에 맞춰 줄인 글자 크기. 16보다 작아지지 않는다 */
const fit = (words, room, size) => Math.max(16, Math.min(size, room / (broad(words, 1) || 1)));
/* 한 줄 이름. 16까지 줄여도 넘치면 두 줄로 나눈다. y2는 두 줄일 때 첫 줄의 자리다 */
const title = (g, x, y, y2, words, room, size, o) => { const s = fit(words, room / 1.04, size); if (broad(words, s) * 1.02 <= room) say(g, x, y, words, s, o); else tell(g, x, y2, words, 16, room, { ...o, lh: 1.2 }); };
/* 기둥 하나: 머릿돌, 몸통, 받침돌 */
function post(g, x, y, w, h, hue = V.post) { put(g, 'rect', { x: x - w * 0.22, y, width: w * 1.44, height: 9, fill: hue }); put(g, 'rect', { x, y: y + 9, width: w, height: h - 20, fill: hue }); [0.32, 0.62].forEach(k => put(g, 'path', { d: `M${x + w * k} ${y + 18}V${y + h - 18}`, stroke: V.ground, 'stroke-width': 1.5, opacity: 0.45 })); put(g, 'rect', { x: x - w * 0.28, y: y + h - 11, width: w * 1.56, height: 11, fill: hue }); }
/* 계단을 받치는 기둥 둘. 디딤판 아래에서 바닥까지 세운다. 낮으면 두지 않는다 */
function props(g, x, top, w, deep, hue = V.post) { const pw = Math.max(8, Math.min(18, w * 0.1)); if (deep < 44) return; (w > 70 ? [x + 9, x + w - pw - 9] : [x + (w - pw) / 2]).forEach(px => post(g, px, top, pw, deep, hue)); }
/* 디딤판: 앞으로 나온 두꺼운 돌. 윗면이 값의 자리다 */
function tread(g, x, y, w, hue) { put(g, 'rect', { x: x - 7, y, width: w + 14, height: 8, fill: hue }); put(g, 'rect', { x: x - 2, y: y + 8, width: w + 4, height: 5, fill: hue, opacity: 0.6 }); }
/* 들보: 넓은 돌과 받침돌 줄 */
function beam(g, x, y, w, hue = V.post) { put(g, 'rect', { x, y, width: w, height: 14, fill: hue }); for (let k = x + 4; k < x + w - 8; k += 18) put(g, 'rect', { x: k, y: y + 16, width: 9, height: 7, fill: hue }); }
/* 문 하나. share = 값 ÷ 문틀. 1을 넘으면 빛이 문틀 밖으로 새고, 0 이하면 두 문짝이 닫힌다. 값이나 기준이 없으면 빛도 문짝도 없이 문틀만 선다. 문틀 안쪽 폭을 돌려준다 */
function gate(g, x, y, w, h, share, o = {}) {
  const pw = Math.max(9, Math.min(20, w * 0.07)), in0 = x + pw + 6, iw = w - 2 * pw - 12, top = y + 26, ih = h - 34, s = none(share) ? 0 : share, open = Math.max(0, Math.min(1, s)) * iw, side = (iw - open) / 2, hue = o.hot ? V.gold : V.light;
  if (s > 1) { const more = Math.min((s - 1) * iw / 2, w * 0.16, o.spill ?? w); put(g, 'rect', { x: x - more, y: top + 8, width: w + more * 2, height: ih - 8, fill: hue, opacity: 0.35 }); }
  put(g, 'rect', { x: in0, y: top, width: iw, height: ih, fill: none(share) ? V.patch : hue });
  if (side > 0.5 && !none(share)) [in0, in0 + iw - side].forEach((lx, n) => { put(g, 'rect', { x: lx, y: top, width: side, height: ih, fill: V.leaf }); if (side > 22) [[0.07, 0.36], [0.5, 0.42]].forEach(([a, b]) => put(g, 'rect', { x: lx + 7, y: top + ih * a, width: side - 14, height: ih * b, fill: 'none', stroke: V['leaf-in'], 'stroke-width': 2 })); put(g, 'path', { d: `M${n ? lx : lx + side} ${top}V${top + ih}`, stroke: V.ink, 'stroke-width': 2 }); });
  if (!none(o.worst)) { const wo = Math.max(0, Math.min(1.1, o.worst)) * iw; [-1, 1].forEach(k => put(g, 'path', { d: `M${x + w / 2 + k * wo / 2} ${top}V${top + ih}`, stroke: V.ink, 'stroke-width': 3, 'stroke-dasharray': '7 6' })); }
  post(g, x, y + 24, pw, h - 24); post(g, x + w - pw, y + 24, pw, h - 24); beam(g, x - 8, y, w + 16);
  put(g, 'rect', { x: x - 12, y: y + h, width: w + 24, height: 8, fill: V.post }); return { open, iw };
}
/* 문 여러 개를 한 줄로. 항목이 많으면 문 폭이 줄고, 8개를 넘으면 두 줄로 나눈다 */
function gates(g, d, w, h, foot, draw) {
  d.even = d.digits ? digitsOf(d.rows.flatMap(r => [r.v, r.worst])) : 0; const lines = d.rows.length > 8 ? 2 : 1, per = Math.ceil(d.rows.length / lines), col = w / Math.max(per, 2), rowH = h / lines, gw = Math.min(col - 44, 400);
  d.rows.forEach((r, i) => { const x = (i % per) * col + 12, y = Math.floor(i / per) * rowH, hot = d.pick === r.name || (d.picks || []).includes(r.name); gate(g, x, y + 4, gw, rowH - foot - 14, none(r.v) || !(d.frame > 0) ? null : r.v / d.frame, { hot, spill: (col - gw) / 2 - 12, worst: none(r.worst) || !(d.frame > 0) ? null : r.worst / d.frame }); if (d.frame > 0 && r.v > d.frame) { /* 문틀보다 큰 값은 문이 다 열려 빈칸처럼 보이므로 넘은 만큼 안에 적는다 */ const t = `${WORDS.over} ${amount(r.v - d.frame, d.unit === '%' ? WORDS.pts : d.unit)}`; say(g, x + gw / 2, y + 4 + (rowH - foot - 14) * 0.56, t, fit(t, gw - 76, 26), { a: 'm', w: 850, c: V.navy }); } draw(r, x, y + rowH - foot + 14, gw, hot); });
}
const label = (g, r, d, x, y, room, hot) => { say(g, x, y + 40, none(r.v) ? NODATA : glue(fixed(r.v, d.even), d.unit), none(r.v) ? 24 : fit(glue(fixed(r.v, d.even), d.unit), room + 26, room < 170 ? 34 : 46), { w: 900, c: hot ? V.glow : V.ink }); title(g, x, y + 74, y + 66, r.name, room + 32, room < 170 ? 20 : 24, { w: 800 }); };

scene('brief', (g, d, w, h) => gates(g, d, w, h, 142, (r, x, y, room, hot) => { label(g, r, d, x, y, room, hot); say(g, x, y + 108, r.note, fit(r.note || '', room + 30, 20), { c: V.dim }); }));
scene('products', (g, d, w, h) => gates(g, d, w, h, 142, (r, x, y, room, hot) => { label(g, r, d, x, y, room, hot); say(g, x, y + 106, r.note, fit(r.note || '', room + 30, 20), { c: V.dim }); }));
/* 들보가 기준이고 기둥 높이가 배율이다. 점선은 위험이 겹칠 때의 높이, 들보를 뚫고 나온 만큼이 초과다 */
scene('debt', (g, d, w, h) => {
  const L = d.rows, even = d.digits ? digitsOf(L.flatMap(r => [r.v, r.worst])) : 0, has = d.frame > 0, base = h - 146, peak = Math.max(has ? d.frame : 0, ...L.flatMap(r => [r.v, r.worst]).filter(v => !none(v))) || 1, over = has && peak > d.frame, H = v => Math.max(0, v) / peak * (base - (over ? 30 : 62)), col = w / Math.max(L.length, 3), cw = Math.min(118, col * 0.46), by = has ? base - H(d.frame) : 0;
  if (has) { beam(g, 0, by - 23, w); const t = `${d.limit} ${amount(d.frame, d.unit)}`; if (!over) say(g, 0, by - 34, t, 22, { w: 850 }); else say(g, w, by + 26, t, 22, { a: 'r', w: 850 }); }
  L.forEach((r, i) => {
    const mid = (i + 0.5) * col, x = mid - cw / 2, hot = r.name === d.pick, H1 = none(r.v) ? 0 : H(r.v), y = base - H1, hue = hot ? V.gold : V.post;
    if (!none(r.worst) && H(r.worst) > H1 + 1) put(g, 'rect', { x: x + 6, y: base - H(r.worst), width: cw - 12, height: H(r.worst) - H1, fill: 'none', stroke: V.ink, 'stroke-width': 2.5, 'stroke-dasharray': '7 6' });
    /* 기준을 조금 넘은 점선은 들보에 묻히므로 넘은 만큼을 들보 위에 적는다 */ if (has && r.worst > d.frame && H(r.worst) - H(d.frame) < 40) { const t = `${WORDS.over} ${amount(r.worst - d.frame, d.unit === '%' ? WORDS.pts : d.unit)}`; say(g, mid, Math.min(by - 23, base - H(r.worst)) - 10, t, fit(t, col - 12, 19), { a: 'm', w: 800 }); }
    if (H1 > 44) { put(g, 'rect', { x: x - 10, y, width: cw + 20, height: 12, fill: hue }); put(g, 'rect', { x, y: y + 12, width: cw, height: H1 - 26, fill: hue }); [0.18, 0.39, 0.61, 0.82].forEach(k => put(g, 'path', { d: `M${x + cw * k} ${y + 22}V${base - 22}`, stroke: V.ground, 'stroke-width': 2.5, opacity: 0.5 })); put(g, 'rect', { x: x - 12, y: base - 14, width: cw + 24, height: 14, fill: hue }); }
    else if (H1 > 0) put(g, 'rect', { x: x - 10, y, width: cw + 20, height: H1, fill: hue });
    if (hot && has && !none(r.v) && r.v !== d.frame) { const up = r.v > d.frame, bx = x + cw + 26, a = Math.min(y, by), b = Math.max(y, by), m = up ? (a + b) / 2 : (a + b) / 2; put(g, 'path', { d: `M${bx - 8} ${a}H${bx + 8}M${bx} ${a}V${b}M${bx - 8} ${b}H${bx + 8}`, stroke: V.ink, 'stroke-width': 2, fill: 'none' }); const t = `${up ? WORDS.over : d.toGo} ${amount(Math.abs(d.frame - r.v), d.unit)}`, wide = col - cw - 48; tell(g, bx + 14, m + 6 + (b - a < 24 && !up ? 14 : 0), t, Math.max(16, Math.min(20, wide / Math.max(...pieces(t)[0].map(q => broad(q, 1))))), wide, { w: 800 }); }
    const told = none(r.v) ? NODATA : glue(fixed(r.v, even), d.unit); say(g, mid, base + 56, told, none(r.v) ? 24 : fit(told, col - 16, 46), { a: 'm', w: 900, c: hot ? V.glow : V.ink }); title(g, mid, base + 90, base + 82, r.name, col - 12, 23, { a: 'm', w: 800 });
    if (r.worst !== undefined) { const q = `${d.whatIf} ${none(r.worst) ? NODATA : glue(fixed(r.worst, even), d.unit)}`; say(g, mid, base + 122, q, fit(q, col - 10, 20), { a: 'm', c: V.dim }); }
  });
  put(g, 'rect', { x: -10, y: base, width: w + 20, height: 9, fill: V.post });
});
scene('gates', (g, d, w, h) => gates(g, d, w, h, 226, (r, x, y, room, hot) => { say(g, x, y + 40, `${d.head} ${amount(r.v, d.unit)}`, fit(`${d.head} ${amount(r.v, d.unit)}`, room + 24, 38), { w: 900, c: hot ? V.glow : V.ink }); say(g, x, y + 80, r.name, fit(r.name, room + 30, 26), { w: 850 }); const n = tell(g, x, y + 116, r.note, 21, room + 10, { w: 650 }); say(g, x, y + 116 + n * 30 + 8, r.who, 20, { c: V.dim }); }));
scene('risks', (g, d, w, h) => gates(g, d, w, h, 190, (r, x, y, room, hot) => { label(g, r, d, x, y, room, hot); say(g, x, y + 122, hot ? '' : d.alarm, 20, { c: V.dim }); tell(g, x, y + (hot ? 126 : 148), r.note, 20, room + 26, { w: 650, c: hot ? V.ink : V.dim }); }));

/* 기둥 줄: 기둥 사이의 폭이 비중이다 */
function colonnade(g, r, d, x, y, w, h) {
  const pw = 18, list = r.parts.filter(p => p.v > 0), known = total(list.map(p => p.v)), gap = r.parts.some(p => none(p.v)), sum = gap && d.unit === '%' ? Math.max(100, known) : known, net = w - pw * (list.length + 1); let at = x; /* 비율(%)인데 빈 값이 있으면 모자란 만큼 자리를 비워 둔다 */
  beam(g, x - 8, y, w + 16); post(g, at, y + 24, pw, h - 24); at += pw;
  list.forEach(p => { const bay = net * p.v / sum, hot = p.name === d.pick; put(g, 'rect', { x: at + 4, y: y + 26, width: Math.max(1, bay - 8), height: h - 26, fill: hot ? V.gold : V.patch }); const c = hot ? V.navy : V.ink, tall = Math.min(1, h / 130), big = (bay > 150 ? 46 : 28) * tall;
    /* 값이나 이름이 기둥 사이에 들어가지 않으면 받침돌 아래에 적는다 */
    const told = amount(p.v, d.unit), ns = Math.max(16, (bay > 150 ? 23 : 18) * tall), longest = Math.max(...pieces(p.name)[0].map(q => broad(q, 1))), size = fit(told, bay - 34, big);
    if (bay > 74 && broad(told, size) <= bay - 28 && longest * 16 <= bay - 24) { say(g, at + 22, y + h * 0.58, told, size, { w: 900, c }); tell(g, at + 22, y + h * 0.58 + 36 * tall, p.name, Math.max(16, Math.min(ns, (bay - 22) / longest)), bay - 30, { w: 750, c }); } else { const t = `${p.name} ${told}`; say(g, Math.min(at + bay / 2, x + w + 12 - broad(t, 20) * 0.53), y + h + 30, t, 20, { a: 'm' }); }
    at += bay; post(g, at, y + 24, pw, h - 24); at += pw; });
  put(g, 'rect', { x: x - 12, y: y + h, width: w + 24, height: 8, fill: V.post });
}
const stacked = (g, d, w, h) => { const row = h / d.rows.length; d.rows.forEach((r, i) => { const y = i * row; say(g, 0, y + row * 0.44, r.name, fit(r.name, 168, 30), { w: 850 }); title(g, 0, y + row * 0.44 + 32, y + row * 0.44 + 26, r.note || '', 172, 20, { c: V.dim }); const rest = r.parts.filter(p => !(p.v > 0)); if (rest.length) tell(g, 0, y + row * 0.44 + 62, rest.map(p => `${p.name} ${amount(p.v, d.unit)}`).join(WORDS.comma), 16, 165, { c: V.dim }); colonnade(g, r, d, 190, y + 4, w - 204, row - 52); }); };
scene('mix', stacked); scene('split', stacked);

/* 계단: 윗면이 누계다. 내려가는 디딤은 짙은 면, 올라가는 디딤은 밝은 면 */
scene('slope', (g, d, w, h) => {
  /* 시작값이나 한 항목이라도 비면 마지막 값을 알 수 없다. 그때는 아는 증감만 그리고 끝을 "자료 없음"으로 적는다 */
  const steps = [{ name: d.startName, end: 1 }, ...d.rows, { name: d.endName, end: 1 }], lost = none(d.start), broken = lost || d.rows.some(r => none(r.v)); let run = d.start || 0; const tops = steps.map(s => (run += s.v || 0)), high = Math.max(0, ...tops), low0 = Math.min(0, ...tops), low = h - 66, k = (low - 66) / (high - low0 || 1), Y = v => low - (v - low0) * k, col = w / steps.length, even = digitsOf([d.start, tops[tops.length - 1], ...d.rows.map(r => r.v)]), room = col - 18;
  steps.forEach((s, i) => {
    const y = Y(tops[i]), x = i * col, hot = s.name === d.pick, blind = s.end && (i ? broken : lost); if (!blind) { put(g, 'rect', { x, y: Math.min(y, Y(0)), width: col - 3, height: Math.abs(Y(0) - y), fill: s.end ? 'var(--stone-2)' : 'none' }); if (!s.end) props(g, x, Math.min(y, Y(0)) + 13, col - 3, Math.abs(Y(0) - y) - 13); tread(g, x, y, col - 3, s.end ? 'var(--stone-2)' : V.post); }
    if (s.v) { const y0 = Y(tops[i] - s.v), t = glue((s.v > 0 ? '+' : '') + fixed(s.v, even), d.step); put(g, 'rect', { x, y: Math.min(y0, y), width: col - 3, height: Math.max(3, Math.abs(y - y0)), fill: hot ? V.gold : s.v > 0 ? V.light : 'var(--stone-3)', stroke: s.v > 0 ? V.post : 'none', 'stroke-width': 2 }); if (s.v < 0 || y0 - y > 26) tread(g, x, y, col - 3, V.post); say(g, x + col / 2, Math.min(y, y0) - 16, t, fit(t, room, hot ? 38 : 28), { a: 'm', w: 900, c: hot ? V.glow : V.ink }); }
    else if (!s.end) say(g, x + col / 2, y - 16, signed(s.v), fit(signed(s.v), room, 22), { a: 'm', w: 800 });
    if (!i) put(g, 'rect', { x: -10, y: Y(0), width: w + 20, height: 6, fill: V.post });
    if (s.end) { const t = blind ? NODATA : glue(fixed(tops[i], even), d.unit); say(g, x + col / 2, y - 16, t, fit(t, room, blind ? 24 : 42), { a: 'm', w: 900 }); } title(g, x + col / 2, low + 36, low + 28, s.name, room * 1.04, 22, { a: 'm', w: 800 });
  });
});

scene('prune', (g, d, w, h) => {
  if (none(d.all)) { say(g, 4, h / 2, `${WORDS.all} ${NODATA}`, 30, { w: 850 }); d.cuts.forEach((c, i) => say(g, 4, h / 2 + 48 + i * 38, `${c.name} ${amount(c.n, d.unit)}`, 25, { w: 850 })); return; }
  const cut = Math.min(d.all, total(d.cuts.map(c => c.n))), sure = d.cuts.every(c => !none(c.n)), cols = Math.ceil(Math.sqrt(d.all * w / (h - 60) * 1.75)), lines = Math.ceil(d.all / cols), cw = w / cols, ch = (h - 56) / lines; let from = d.all - cut;
  const edges = d.cuts.reduce((L, c) => [...L, L[L.length - 1] + (c.n || 0)], [from]), kind = i => { i += 1e-6; if (i < d.all - cut) return -1; let a = d.all - cut; for (let n = 0; n < d.cuts.length; n++) { a += d.cuts[n].n || 0; if (i < a) return n; } return 0; };
  /* 소수는 문 하나를 그 몫만큼 나눠 칠한다 */ for (let n = 0; n < d.all - 1e-6; n++) for (const i of [n, ...edges.filter(v => v > n + 1e-6 && v < Math.min(d.all, n + 1) - 1e-6)]) { const till = Math.min(d.all, n + 1, ...edges.filter(v => v > i + 1e-6)), wide = Math.max(1, cw - Math.min(10, cw * 0.4)), x = (n % cols) * cw + 4 + (i - n) * wide, y = Math.floor(n / cols) * ch + 3, k = kind(i), a = wide * (till - i), b = Math.max(1, ch - Math.min(12, ch * 0.4)); put(g, 'rect', { x, y, width: a, height: b, fill: k < 0 ? V.light : k ? 'var(--stone-2)' : 'var(--stone-1)', stroke: V.post, 'stroke-width': 2 }); if (k >= 0) put(g, 'path', { d: `M${x + a / 2} ${y}V${y + b}`, stroke: V.ground, 'stroke-width': 2.5 }); }
  const marks = [{ name: d.keep, n: sure ? d.all - cut : null }, ...d.cuts], size = Math.min(25, (w - marks.length * 80) / broad(marks.map(c => `${c.name} ${amount(c.n, d.unit)}`).join(''), 1)); let x = 4; marks.forEach((c, i) => { const t = `${c.name} ${amount(c.n, d.unit)}`; put(g, 'rect', { x, y: h - 32, width: 20, height: 26, fill: i ? (i > 1 ? 'var(--stone-2)' : 'var(--stone-1)') : V.light, stroke: V.post, 'stroke-width': 2 }); say(g, x + 32, h - 10, t, size, { w: 850 }); x += 80 + broad(t, size); });
});

/* 값이 없는 해가 둘 이상 이어지면 한 칸으로 접어 "2029~2031년"과 "자료 없음"을 한 번만 적는다 */
const folded = d => { const bad = d.bad || [], blind = i => none(d.base[i]) && none(bad[i]), out = { ...d, years: [], base: [], bad: [] }; for (let i = 0; i < d.years.length; i++) { let j = i; if (blind(i)) while (j + 1 < d.years.length && blind(j + 1)) j++; out.years.push(j > i ? `${d.years[i]}${WORDS.to}${d.years[j]}` : d.years[i]); out.base.push(d.base[i]); out.bad.push(bad[i]); i = j; } return out; };
scene('cash', (g, raw, w, h) => {
  const d = folded(raw);
  const all = [...d.base, ...(d.bad || []), 0].filter(v => !none(v)), hi = Math.max(...all), lo = Math.min(...all), top = 50, low = h - 46, Y = v => top + (hi - v) / (hi - lo || 1) * (low - top), col = w / d.years.length, back = d.base.findIndex((v, i) => !none(v) && v >= 0 && i && d.base[i - 1] < 0), year = yr => none(yr) ? yr ?? '' : yr + WORDS.year, even = digitsOf(d.base);
  d.years.forEach((yr, i) => { const v = d.base[i], x = i * col, y = Y(v), z = Y(0), hot = i === back; if (none(v)) { say(g, x + col / 2, z - 14, year(yr), fit(year(yr), col - 6, 21), { a: 'm', w: 750, c: V.dim }); say(g, x + col / 2, z + 34, NODATA, fit(NODATA, col - 6, 20), { a: 'm', c: V.dim }); return; } const n = fixed(v, even), t = d.signed && v > 0 ? '+' + n : n, size = fit(t, col - 6, hot ? 40 : 28); put(g, 'rect', { x, y: Math.min(y, z), width: col - 3, height: Math.max(3, Math.abs(z - y)), fill: hot ? V.gold : V.patch }); const deep = Math.abs(z - y); if (v < 0) { if (col > 130) props(g, x, z, col - 3, deep, V.post); tread(g, x, y, col - 3, V.light); } else { props(g, x, y + 5, col - 3, deep - 5, hot ? V.navy : V.post); tread(g, x, y - 8, col - 3, hot ? V.gold : V.light); }
    say(g, x + col / 2, v < 0 ? (y - z > 60 ? y - 18 : y - z > 44 ? y - 14 : y + 38) : y - 20, t, size, { a: 'm', w: 900, c: hot ? V.glow : V.ink }); say(g, x + col / 2, v < 0 ? z - 14 : z + 34, year(yr), fit(year(yr), col - 6, 21), { a: 'm', w: 750, c: hot ? V.glow : V.dim }); });
  put(g, 'path', { d: `M0 ${Y(0)}H${w}`, stroke: V.ink, 'stroke-width': 4 });
  const seen = (d.bad || []).flatMap((v, i) => none(v) ? [] : [i]); if (seen.length) { const spot = seen.includes(3) ? 3 : seen[seen.length - 1]; put(g, 'path', { d: d.bad.map((v, i) => none(v) ? '' : `${i && !none(d.bad[i - 1]) ? 'V' : `M${i * col} `}${Y(v)}H${(i + 1) * col}`).join(''), fill: 'none', stroke: V.gold, 'stroke-width': 3, 'stroke-dasharray': '8 6' }); const bx = Math.min((spot + 0.1) * col, w - broad(d.badName, 21)), at = Math.min(d.base.length - 1, Math.floor(bx / col)), to = Math.min(d.base.length - 1, Math.floor((bx + broad(d.badName, 21)) / col)), v = [at, to].flatMap(i => { const b = d.base[i]; return none(b) ? [] : [Y(0) + (b < 0 ? -14 : 34), b < 0 ? (Y(b) - Y(0) > 60 ? Y(b) - 18 : Y(b) - Y(0) > 44 ? Y(b) - 14 : Y(b) + 38) : Y(b) - 20]; }), line = Y(d.bad[spot]);
      /* 연도나 값과 겹치지 않는 첫 자리에 이름을 적는다 */ const by = [Math.min(h - 6, line + 40), line - 14, line + 70, line - 50].find(q => q < h && q > 24 && v.every(o => Math.abs(o - q) > 26)) ?? Math.min(h - 6, line + 40); say(g, bx, by, d.badName, 21, { w: 800, c: V.glow }); }
});

scene('decide', (g, d, w, h) => {
  const row = 330, col = w / d.asks.length; beam(g, 0, 0, w);
  d.asks.forEach((a, i) => { const x = i * col; post(g, x + 2, 24, 22, row - 24); put(g, 'rect', { x: x + 32, y: 26, width: col - 40, height: row - 26, fill: i ? V.patch : V.gold }); const c = i ? V.ink : V.navy; say(g, x + 62, 92, a.no, 24, { w: 800, c: i ? V.glow : V.navy }); say(g, x + 62, 190, a.big, fit(a.big, col - 82, 60), { w: 900, c }); tell(g, x + 62, 250, a.note, 25, col - 100, { w: 700, c }); });
  post(g, w - 24, 24, 22, row - 24); put(g, 'rect', { x: -6, y: row, width: w + 12, height: 10, fill: V.post });
  const n = d.steps.length, sw = w / n, base = h; d.steps.forEach((s, i) => { const up = 74 + (n > 1 ? i / (n - 1) : 0) * 84, x = i * sw; put(g, 'rect', { x, y: base - up, width: sw - 3, height: up, fill: V.patch }); put(g, 'rect', { x: x - 3, y: base - up, width: sw + 3, height: 7, fill: V.post }); say(g, x + 18, base - up + 34, s.when, 20, { c: V.glow, w: 750 }); say(g, x + 18, base - up + 62, s.what, fit(s.what, sw - 24, 24), { w: 850 }); });
});

scene('plan', (g, d, w, h) => {
  const left = 330, per = d.per || 4, n = d.years.length * per, k = (w - left) / n, top = 40, row = (h - top) / d.rows.length; d.years.forEach((y, i) => { say(g, left + i * per * k + 6, 24, y, 21, { w: 800 }); if (i) put(g, 'path', { d: `M${left + i * per * k} 6V${h}`, stroke: V.line, 'stroke-width': 2 }); });
  d.rows.forEach((r, i) => { const y = top + i * row, hot = r.name === d.pick, b = row - Math.min(26, row * 0.36), open = none(r.from) || none(r.to), lost = [...(open ? [WORDS.period] : []), ...r.marks.filter(m => none(m[0])).map(m => m[1])]; if (lost.length) say(g, 0, y + b / 2 + 20, `${lost.join(WORDS.comma)} ${NODATA}`, 16, { c: V.dim }); say(g, 0, y + b / 2 + (lost.length ? -2 : 8), r.name, fit(r.name, left - 16, Math.min(23, row * 0.5)), { w: 800, c: hot ? V.glow : V.ink }); put(g, 'rect', { x: left, y, width: w - left, height: b, fill: V.leaf }); if (!open) put(g, 'rect', { x: left + r.from * k, y, width: Math.max(0, Math.min(n, r.to + 1) - r.from) * k, height: b, fill: hot ? V.gold : V.light, stroke: V.ink, 'stroke-width': 2 });
    /* 같은 칸에 든 시점은 이름을 이어 한 번만 적는다 */ const spots = new Map(); r.marks.forEach(([q, t]) => none(q) || spots.set(q, spots.has(q) ? `${spots.get(q)}${WORDS.comma}${t}` : t));
    let edge = 0; [...spots].sort((a, b) => a[0] - b[0]).forEach(([q, t]) => { const mx = left + (q + 0.5) * k, my = y + b / 2; put(g, 'path', { d: `M${mx - 26} ${my - 10}l10 10l-10 10l-10 -10z`, fill: V.navy }); /* 이름이 막대 밖으로 나가면 표시의 왼쪽에 적는다 */ const long = broad(t, 20) * 1.04, out = !open && mx - 10 + long > left + Math.min(n, r.to + 1) * k, past = out && mx - 44 - long > edge; say(g, past ? mx - 44 : mx - 10, my + 7, t, 20, { w: 800, a: past ? 'r' : 'l', c: open ? V.ink : V.navy }); edge = past ? mx : mx - 10 + long; }); });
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


