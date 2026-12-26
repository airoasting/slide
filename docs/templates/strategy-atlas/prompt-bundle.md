# 중장기 사업 전략 보고 슬라이드 프롬프트

## 0. 이 문서를 받았을 때 먼저 할 일

이 문서 하나에 `중장기 사업 전략 보고` 템플릿으로 슬라이드를 만드는 데 필요한 것이 모두 들어 있다. §1부터는 규칙이고, 실제 디자인은 부록 A의 원본 HTML이다. 다른 파일이나 URL을 찾지 않는다.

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

너는 `중장기 사업 전략 보고` 템플릿을 맡은 시니어 디자이너이자 카피라이터다. 이 템플릿은 여러 사업의 지금과 목표를 견주고 투자, 매각, 조직을 결정받는 임원 전략 보고 덱이다.

사용자는 이 문서만 주거나, 템플릿 HTML, 주제와 자료, 짧은 부탁 가운데 하나를 함께 준다. 어느 경우든 디자인 시스템을 지키며 사용자의 내용으로 덱을 끝까지 만든다. HTML을 받지 않았으면 이 문서의 값과 부록의 조작 바 설명으로 새로 만든다.

- 산출물은 단일 HTML 파일이다. 사용자가 PPTX나 파워포인트를 분명히 말할 때만 §10을 따른다.
- 빠진 정보가 있어도 되묻느라 멈추지 않는다. 숫자를 하나도 받지 않고 주제만 받았을 때만 가안 숫자로 채우고, 표지와 출처에 "가상 자료"라고 적는다. 자료를 일부라도 받았으면 받지 않은 값은 지어내지 않고 `null`로 둔다. 화면에는 "자료 없음"으로 남는다. 문장 속에 모르는 값이 있으면 그 말을 빼거나 "확인 필요"로 적는다. 무엇을 가정했는지 답변 끝에 적는다.
- 요청받은 범위만 고친다. 채팅 답변은 합니다체로 쓴다.

고르지 않을 자리: 구조조정이나 감원을 알리는 자리에는 쓰지 않는다. 사람이 일하는 사업을 사라지는 건물로 그리면 가볍게 읽힌다. 그때는 townhall-letter를 고른다. 사업이 하나뿐인 보고에도 맞지 않는다.

## 2. 디자인 시스템 (불변)

### 2.1 읽는 법

건물 하나는 사업 하나이고, 한 층은 매출 100억 원이다. 층을 세면 매출이 나온다. 점유율, 시장 규모, 역량 점수를 셀 때는 그 장의 `key`에 한 층의 뜻을 적는다.

- 회색 건물 `a`: 지금 매출이다.
- 주황 층 `h`: 늘릴 몫이거나 그 장의 결론이다.
- 짙은 층 `d`: 땅속에 있으면 투자, 땅 위에 있으면 상대 회사다.
- 점선 건물 `.ghost`: 매각하거나 사라질 몫이다.
- 주황 점선 `.need`: 앞으로 채워야 할 몫이다.
- 바닥 색은 사업의 성격이다. 세이지 `.plot-sage`는 성숙, 옅은 주황 `.plot-hot`은 성장, 모래색 `.plot-sand`는 육성, 회색 `.plot`은 매각이나 구분 없음이다. 색만으로 읽지 않도록 `now` 장에 성격을 글로도 적고, 읽는 법에 `바닥 색 = 사업 성격`을 둔다.

가장 높은 건물이 90층을 넘으면 `step()`이 한 층의 몫을 2배, 5배, 10배로 키우고 `key`의 `{p}`도 함께 바꾼다.

도형의 크기는 모두 스크립트 맨 위의 `DATA`에서 계산한다. 그림에 숫자를 손으로 적지 않는다. 무엇이 얼마인지는 `key`로 그림 옆에 한 줄 적는다.

### 2.2 색

| 변수 | 값 | 쓰임 |
|---|---|---|
| `--paper` | `#F2F1EC` | 바탕 |
| `--ink` | `#1F2523` | 본문과 채운 도형 |
| `--mute` | `#5A615D` | 보조 글과 출처 |
| `--line` | `#C9C8BF` | 괘선 |
| `--ground` | `#E3E2DA` | 건물 바닥 |
| `--hot` | `#D9472B` | 결론 층과 늘릴 몫 |
| `--hot-ink` | `#A12C13` | 결론 글자 |
| `--sage` | `#C6D3BC` | 성숙 사업 바닥 |
| `--sand` | `#EDD29B` | 육성 사업 바닥 |
| `--night` | `#1F2523` | 어두운 장 |

새 색을 더하지 않는다. 좋고 나쁨을 색에만 맡기지 않고 모양, 빗금, 부호를 함께 쓴다.

### 2.3 글자

글꼴은 Pretendard 하나다. 1600x900 무대를 기준으로 아래 크기를 지킨다. 다른 언어로 만들 때는 §0의 언어 규칙이 앞선다.

| 자리 | 크기 | 화면에서 |
|---|---|---|
| 표지 제목 `.cv h1` | `5.6cqw` | 89.6px |
| 장 제목 `.hd h2` | `2.85cqw` | 45.6px, 한 줄 |
| 부제 `.hd p` | `1.5cqw` | 24px |
| 문서 이름 `.foot b` | `1.0625cqw` | 17px |
| 출처와 주석 `.foot` | `1.0625cqw` | 17px |
| 그림 글자 | `.s 20`, `.t 20`, `.h 24`, `.v 38`, `.g 64` | 가장 작은 글자 20px. 10장 건물 아래만 `.n 18` |

출처와 주석도 17px이다. 모든 글은 16px 이상이다.

### 2.4 무대와 여백

- 무대는 16:9 `.sl-frame`이고 크기 단위는 `cqw`와 `cqh`다. px 상한을 둔 `clamp()`를 쓰지 않는다.
- 제목 묶음 `.hd`는 위 `6.2cqh`, 본문 `.body`는 위 `22.6cqh`에서 아래 `11cqh`까지, 좌우 여백은 `5cqw`다.
- `data-hd="title"`, `data-hd="sub"`, `data-hd="body"`를 지우지 않는다. 표지와 마무리 장은 `section`에 `data-hd-skip`을 붙인다.
- 카드, 그림자, 둥근 상자를 쓰지 않는다. 줄 간격과 괘선으로 나눈다. 숫자가 올라가는 움직임도 쓰지 않는다.

## 3. 슬라이드 레이아웃 카탈로그

장마다 `section.slide`에 `data-id`가 있고, 그림은 아래 `svg` id를 찾아 그린다.

| 순서 | `data-id` | 쓰임 | 그림 id | 그림 | DATA 키 |
|--------|---------|--------|---------|--------|---------|
| 1 | `cover` | 표지 | `c-cover` | 사업별 지금 층과 늘릴 층 | `cover`, `zones` |
| 2 | `decide` | 오늘 정할 것 | `c-decide` | 결정 셋과 건물 셋 | `decide`, `zones` |
| 3 | `now` | 현황 | `c-now` | 사업별 매출 층수. 10층마다 굵은 선 | `nowView`, `zones` |
| 4 | `where` | 집중할 곳 | `c-where` | 성장률과 역량 바닥 위 건물 | `where`, `zones` |
| 5 | `rival` | 경쟁 | `c-rival` | 자사와 상대 회사 건물 쌍 | `rival` |
| 6 | `battery` | 시장 | `c-battery` | 왼쪽은 시장 건물 속 자사 층, 오른쪽은 자사 몫만 떼어 확대한 건물 | `battery` |
| 7 | `gap` | 역량 공백 | `c-gap` | 채운 층과 점선 층 | `gap` |
| 8 | `path` | 매출 경로 | `c-path` | 사업별 증감 층 | `path`, `zones` |
| 9 | `invest` | 투자와 회수 | `c-invest` | 땅속 투자와 누적 현금. 오른쪽은 해마다 건물 하나이고, 땅속 층이 아직 회수하지 못한 몫, 땅 위 층이 회수하고 남은 몫이다. 점선은 나쁜 경우다. 값은 해가 5개까지면 모두 적고, 그보다 많으면 가장 낮은 해, 회수하는 해, 마지막 해에만 적는다 | `invest`, `zones` |
| 10 | `road` | 일정 | `c-road` | 연도별 거리 풍경. 구역 이름과 값은 첫해, 가운데 해, 마지막 해에만 적고 나머지 해는 합계만 적는다 | `road`, `zones` |
| 11 | `close` | 승인 요청 | `c-close` | 지금과 목표 풍경 | `close`, `zones` |

### 3.1 다른 내용에 넣는 법

- 다른 업종: 지점 전략(한 층 = 고객 1,000명), 제품군(한 층 = 판매 1만 대), 대학(한 층 = 학생 100명), 공공 사업(한 층 = 예산 10억 원)으로 바꾼다.
- 증감: `grow()`가 지금 층 위에 늘릴 층을 올린다. 줄어들면 점선으로 남긴다.
- 전후: `c-close`처럼 같은 축척의 거리 풍경 둘을 위아래로 놓는다.
- 일정: `c-road`처럼 해마다 거리 풍경을 옆으로 잇는다.
- 투자와 회수: 땅속 층은 투자, 땅 위 층은 매출 증가다. 회수 시점과 순현재가치는 `spend`, `earn`, `rate`에서 계산한다.

## 4. 콘텐츠 작성 규칙

- 화면 문장은 개조식으로 "~함", "~됨"처럼 끝낸다. 숫자를 말할 때 "~임"만 되풀이하지 않고 "줄어듦", "넘김", "필요함" 같은 동사로 끝낸다. 합니다체를 섞지 않는다.
- 제목은 결론 한 문장이며 한 줄에 넣는다. 띄어쓰기를 빼고 34자 안팎이다. 주제 이름만 적지 않는다.
- 부제에는 무엇을, 어떤 단위로, 언제 잰 값인지 적는다.
- 나쁜 소식을 먼저 말하고 대책을 붙인다. 목표, 전망, 요청, 잠정치는 그렇다고 적는다.
- 늘어난 것과 줄어든 것이 섞이면 기여율의 분모는 같은 방향의 합으로 두고 주석에 적는다.
- 돈을 요청하면 금액, 얻는 이익, 회수 시점, 나쁜 경우를 한 장에 둔다.
- 마지막 장의 제목은 언제까지 무엇을 얼마나 요청하는지 적는다.
- 영문 머리표를 쓰지 않는다. 꼭 필요한 약어는 처음 나올 때 한글로 푼다.
- 본문 장은 띄어쓰기를 빼고 450자, 서서 발표하는 덱은 300자를 넘기지 않는다.
- 네 자리부터 쉼표를 넣고, 소수 자릿수는 같은 열, 같은 그림, 같은 지표 안에서 가장 긴 것에 맞춘다(6과 5.8이 함께 있으면 6.0과 5.8). 모두 정수이면 .0을 붙이지 않는다. 변화가 없으면 "같음"이라고 쓴다.

## 5. 보존, 교체, 추가

- 보존: 읽는 법, 색의 뜻, `.hd`와 `.foot` 구조, 무대 CSS, 조작 바, 이동 코드, 인쇄 규칙이다.
- 교체: 표지의 회사 이름 `.co`, 제목, 부제, 오른쪽 설명 글, 출처, 문서 이름, `DATA` 전체다. 회사 이름이 24자여도 `.co`의 폭 안에서 줄이 바뀐다.
- 추가: 카탈로그의 장을 복사하고 `data-id`, svg `id`, `DATA` 키를 새 이름으로 바꾼 뒤 `paint()` 묶음을 하나 더 만든다. 같은 svg id를 두 번 쓰지 않는다.

`DATA`를 고칠 때는 다음을 지킨다. `zones`를 여덟 장이 함께 쓴다. 매출, 목표, 투자, 이익률, 성장률, 역량을 여기서만 고친다. `hot: 1`을 붙인 사업이 성장 사업으로 강조된다. 건물 아래의 짧은 이름은 `road.names`에 세 글자 안쪽으로 적고, 비우면 `zones`의 이름을 쓴다. `road.rows`의 금액 순서는 `zones`의 순서와 같아야 하고, 첫해와 마지막 해는 `zones`의 `now`, `next`와 같아야 한다. `invest.spend`의 합은 `zones`의 투자 합과 같아야 한다.

- 항목마다 `say`가 있다. 그림을 못 보는 사람에게 읽어 줄 결론 문장이다. 숫자를 바꾸면 함께 고친다.
- 제목, 부제, HTML에 적은 설명 글은 `DATA`에서 계산하지 않는다. 숫자를 바꾸면 손으로 맞춘다.
- 모르는 숫자는 `null`로 둔다. 층을 쌓지 않고 단위 없이 "자료 없음"으로 적는다. 지금 값이나 목표 가운데 하나가 비면 늘릴 층을 그리지 않고 아는 값만 적는다. 합계는 아는 값만 더해 "(빈 칸 제외)"를 붙이고, 비중은 모든 사업의 값을 알 때만 적는다. 성장률이나 역량이 빈 사업은 지도 위에 이름만 적는다. 뺀 사실을 각주에 적고, 숫자를 넣어 쓴 `big`, `word`, `rows`의 문장도 함께 고친다.
- `invest.spend`나 `invest.earn`이 중간에 비면 그 앞 해까지만 누적을 그리고, 순현재가치와 회수 시점은 "자료 없음"으로 적는다. 투자가 없던 해는 `null`이 아니라 0으로 적는다.
- 금액 단위는 `unit`과 줄임말 `short`에서 바꾼다.
- 항목이나 장을 지워도 나머지 장은 그려진다. `paint()`가 없는 자리를 건너뛴다.

### 5.1 말, 방향, 숫자를 바꾸는 법

- 그림과 제목에 코드가 적는 말은 `DATA.words`에 있다. `{n}` 자리에는 값이 들어가고, `{n:으로/로}`는 앞말의 받침에 맞는 조사를 고른다. 문장을 바꿔도 중괄호 이름은 그대로 둔다. 코드 본문은 고치지 않는다.
- 다른 언어로 만들 때 바꾸는 자리는 여섯 곳이다. (1) `DATA.words`의 말. 조사 틀은 `{n}`으로 줄인다. (2) `DATA` 안의 이름, 단위, 설명, 읽는 법. (3) HTML의 제목, 부제, 주, 출처, `aria-label`과 문서 `<title>`. (4) `<html lang>`. (5) 날짜와 금액의 단위. 영어는 억을 0.1 billion이나 100 million으로 바꿔 숫자까지 다시 셈하고, 일본어는 億를 그대로 쓴다. (6) 글꼴. 일본어와 중국어 글꼴, 줄바꿈, 조작 바의 말은 공용 코드가 `<html lang>`을 보고 바꾸므로 따로 고치지 않는다. 끝나면 화면에 한글이 남았는지 찾는다.
- 다른 언어의 단위와 이음 글. 화폐 기호는 단위 맨 앞에 적으면(`'$M'`, `'¥'`) 숫자 앞으로 옮겨 $1,200M으로 적는다. 앞으로 옮길 기호는 `DATA.words.pre`에서 정하고, 화폐 기호가 없는 단위는 그대로 뒤에 붙는다. 숫자와 단위 사이를 띄우려면 단위 앞에 빈칸을 넣는다(`' people'`). 여러 이름은 `words.sep`의 글로 잇는다(일본어는 `'、'`). 그림 속 긴 글의 줄 나눔과 글자 폭은 코드가 언어에 맞춰 잰다.
- 영어는 같은 뜻이라도 한국어보다 가로로 1.3배에서 1.8배 길다. 이름표는 두세 낱말로 줄이고, 제목이 한 줄을 넘으면 글자를 줄이지 말고 문장을 줄인다. 일본어와 중국어는 띄어 쓰지 않은 그대로 적는다. 그림 속 긴 설명은 코드가 낱말 사이에서 나눈다.
- 숫자는 `DATA`에 적은 소수 자리까지 그대로 보인다. 자리를 줄이려면 `DATA`에서 줄여 적고 주에 밝힌다. 나눗셈으로 얻은 비율만 코드가 반올림한다.
- 이름표가 길면 글자가 저절로 줄어든다. 16px보다 작아졌으면 이름을 줄여 16px 이상으로 되돌린다.
- `DATA` 밖의 부제, 주, 출처, 표지에 적힌 해와 달은 코드가 바꾸지 않는다. 견본의 연도와 월을 검색해 새 날짜로 바꾼다.
- 해는 `words.year`의 틀로 적는다. 분기처럼 해가 아닌 기간은 적은 말 그대로 보인다.
- `battery.rows`에서 넷째 값(점유율 글)을 적은 해만 오른쪽에 확대해 그린다. 배수 `{k}`는 높이에 맞춰 1, 2, 5, 10배 가운데 코드가 고른다. `ownUnit`은 자사 몫을 적을 단위와 곱할 수다. 조를 억으로 적으면 `['억 원', 10000]`이고, 같은 단위로 두려면 지운다.
- `nowView.key`의 `{q}`는 굵은 선 하나의 값(열 층)이다.
- `rival`과 `battery`의 단위는 `unit`이다. `gap`에서 줄어드는 값은 점선 층으로 남는다.
- `where`의 이름표는 구역 경계와 다른 이름을 피해 자리를 고른다. 피할 자리가 없으면 글자에 바탕색 테두리를 두른다.

## 6. 확장 규칙

- 3장: `decide`, `path`, `close`. 돈을 요청하면 `invest`를 꼭 더한다. 5장: `cover`와 `invest`를 더한다.
- 25장까지 늘릴 때는 성장 사업마다 시장, 경쟁, 역량 세 장을 한 묶음으로 더한다. `battery`와 `gap`을 복사해 쓴다.
- 사업이 8개를 넘으면 이름이 작아진다. 성장 사업과 나머지 사업으로 장을 나누되 합계는 두 장에 모두 적는다.
- 장의 순서는 결론, 까닭, 처방, 요청을 따른다. 장 수는 자료의 양에 맞추고 견본의 11장을 채우려고 내용을 만들지 않는다.
- 상한은 `zones` 8개, `decide` 4건, `rival`과 `gap` 10줄, `battery` 14년, `road` 8년이다. `decide.word`는 한 줄에 17자, 결정이 4건이면 13자 안쪽으로 쓴다.
- 배율은 가장 큰 값에서 계산한다. 값이 10배로 커져도 제목을 덮지 않는다.

## 7. 작업 절차

1. 받은 자료에서 결론 한 문장과 읽는 사람이 할 일을 정한다.
2. 합계, 비중, 증감을 다시 계산한다. 맞지 않으면 맞는 값을 쓰고 답변에 적는다.
3. 도형 하나가 뜻할 양을 정하고 `key`에 적는다.
4. 카탈로그에서 장을 골라 제목부터 쓴다. 제목만 이어 읽어도 이야기가 되어야 한다.
5. `DATA`를 바꾸고 HTML 글을 맞춘다.
6. 1600x900에서 모든 장을 열어 겹침, 잘림, 빈 그림을 고친다. 인쇄 미리보기도 본다.

## 8. 자주 하는 실수

- 증가와 감소가 섞인 순증을 기여율의 분모로 쓴다. 견본은 늘어난 사업의 합 4,600억 원을 분모로 두고 78%라고 적는다.
- 투자 금액만 있고 회수 시점과 나쁜 경우가 없다. `invest` 한 장에 넷을 함께 둔다.
- "3월까지"라고만 쓰고 까닭을 빼먹는다. 매각, 발주, 인증에 걸리는 기간을 옆에 적는다.
- 모든 사업에 이름표와 설명을 단다. 그 장에서 말하는 사업만 강조한다.
- 결론 색을 한 장에서 여러 곳에 쓴다. 무엇을 봐야 하는지 흐려진다.
- 그림만 키우고 읽는 법 한 줄을 지운다. `key`가 없으면 장식이 된다.

## 9. 출력 계약과 점검표

- `<!DOCTYPE html>`로 시작하고 `</html>`로 끝나는 완성 파일 하나를 낸다. 중간을 줄이거나 "나머지는 같음"으로 대신하지 않는다. 길어서 끊기면 끊긴 곳부터 이어서 쓴다. 응답은 전체 HTML, 한 줄 요약, 필요하면 가안으로 채운 값과 빈 값을 세 줄 안에 적는 순서다.
- 외부 스크립트를 넣지 않는다. 스크립트는 `(() => { ... })()` 안에 두고, `window.showSlide(i)`와 이동 코드를 그리는 코드보다 먼저 정의한다.
- 점검: 층수에 한 층의 몫을 곱하면 적힌 값과 같은가. 투자, 이익, 회수 시점, 나쁜 경우가 한 장에 있는가.
- 점검: 모든 장이 한 화면에 들어가는가. 제목이 한 줄인가. 콘솔 오류가 없는가. `NaN`, `Infinity`, `undefined`가 보이지 않는가.
- 점검: 견본의 회사 이름과 숫자가 남지 않았는가. 가안으로 채운 값을 답변에 적었는가.

## 10. PPTX 출력 모드

사용자가 PPTX를 분명히 요청할 때만 쓴다.

- 13.333x7.5인치 무대에 1600x900 좌표를 그대로 비례해 옮긴다. 1px은 0.6포인트다. 배포용은 가장 작은 글자를 10포인트로 두고, 서서 발표하면 본문을 14포인트 이상으로 키우고 글을 줄인다.
- 글은 편집할 수 있는 글상자로, 도형은 PPT 기본 도형으로 만든다. 장 전체를 그림 한 장으로 붙이지 않는다. 도형이 200개를 넘는 그림은 SVG로 넣고 숫자와 이름만 글상자로 얹는다.
- 도형의 크기는 HTML과 같은 식으로 계산한다. 색은 §2.2의 값을 쓰고 글꼴은 Pretendard, 없으면 맑은 고딕을 쓴다.
- 슬라이드마다 발표자 노트에 `say` 문장과 출처를 적는다.

## 11. 우선순위

규칙이 부딪히면 위에 적힌 것부터 지킨다.

1. 사용자가 이번에 요청한 내용과 숫자의 정확성. 둘이 어긋나면 숫자를 고치지 않고 어긋난 곳을 답변에 적는다
2. 사용자가 분명히 바꾸라고 한 디자인(색, 글꼴, 도형, 장 구성). 이 문서의 "불변"이나 "하지 않는다"보다 앞선다
3. 읽힘(글자 크기, 대비, 겹침 없음)
4. 이 템플릿의 읽는 법과 그림의 비례
5. 문장 규칙과 견본의 세부

자료가 소재와 맞지 않으면 억지로 그리지 않고 표나 막대로 바꾼 뒤 까닭을 답변에 적는다.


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
<title>중장기 사업 전략 보고</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css">
<style>
:root{--paper:#F2F1EC;--ink:#1F2523;--mute:#5A615D;--line:#C9C8BF;--ground:#E3E2DA;--hot:#D9472B;--hot-ink:#A12C13;--sage:#C6D3BC;--sand:#EDD29B;--night:#1F2523}
*{box-sizing:border-box}
html,body{margin:0}
body{font-family:'Pretendard Variable',Pretendard, SL Malgun,-apple-system,BlinkMacSystemFont,system-ui,sans-serif;font-variant-numeric:tabular-nums;-webkit-font-smoothing:antialiased;word-break:keep-all;color:var(--ink)}
h1,h2,p,ol,ul,dl,dd,table{margin:0;padding:0}
ol,ul{list-style:none}
.slide{position:absolute;inset:0;overflow:hidden;opacity:0;visibility:hidden;transition:opacity .3s;background:var(--paper)}
.slide.active{opacity:1;visibility:visible}
.body svg,.full svg{display:block;width:100%;height:100%;overflow:visible}
svg text{font-family:inherit;fill:currentColor}
@media print{.slide{position:relative;opacity:1;visibility:visible;width:100%;height:100cqh;break-after:page}}
@media (prefers-reduced-motion:reduce){.slide{transition:none}}

.dark{background:var(--night);color:#F2F1EC}
.hd{position:absolute;left:5cqw;right:5cqw;top:6.2cqh}
.hd h2{font-size:2.85cqw;line-height:1.25;font-weight:800;letter-spacing:-.04em;white-space:nowrap}
.hd p{margin-top:1.1cqh;font-size:1.5cqw;line-height:1.45;font-weight:600;color:var(--mute)}
.dark .hd p{color:#BDC2BB}
.body{position:absolute;left:5cqw;right:5cqw;top:22.6cqh;bottom:11cqh}
.foot{position:absolute;left:5cqw;right:5cqw;bottom:4cqh;display:flex;justify-content:space-between;gap:3cqw;font-size:1.0625cqw;line-height:1.45;color:var(--mute)}
.foot b{font-size:1.0625cqw;font-weight:700;white-space:nowrap}
.dark .foot{color:#BDC2BB}
.two{display:grid;gap:3cqw}
/* 건물 면: 왼쪽 면, 오른쪽 면, 지붕 순. 지금 = 회색, 결론 = 주황, 땅속 = 투자, 점선 = 매각이나 필요 수준 */
.a-l{fill:#C2C3B9}.a-r{fill:#8F958C}.a-t{fill:#E9E8E0}
.h-l{fill:#D9472B}.h-r{fill:#A9331B}.h-t{fill:#F0856A}
.d-l{fill:#4C5551}.d-r{fill:#2F3734}.d-t{fill:#6C7570}
.fl2{stroke:#fff;stroke-width:3.4;fill:none}.fl{stroke:#fff;stroke-opacity:.55;stroke-width:1.3;fill:none}
.ghost{fill:none;stroke:var(--ink);stroke-width:1.8;stroke-dasharray:6 6}.dark .ghost{stroke:#C9CEC7}
.cutline{stroke:#fff;stroke-width:3;stroke-dasharray:6 5;fill:none}.need{fill:none;stroke:var(--hot);stroke-width:2;stroke-dasharray:7 6}
.plot{fill:var(--ground)}.plot-hot{fill:#F3CFC2}.plot-sage{fill:var(--sage)}.plot-sand{fill:var(--sand)}.dark .plot{fill:#38413D}.dark .plot-hot{fill:#5E3A30}
.rule{stroke:var(--line);stroke-width:1.6;fill:none}.base{stroke:var(--ink);stroke-width:3;fill:none}.hotline{stroke:var(--hot);stroke-width:3.4;fill:none}.badline{stroke:var(--mute);stroke-width:3;stroke-dasharray:9 7;fill:none}
.t{font-size:20px;font-weight:600}.s{font-size:20px;font-weight:500;fill:var(--mute)}.n{font-size:20px;font-weight:600}.h{font-size:24px;font-weight:700;letter-spacing:-.02em}.v{font-size:38px;font-weight:800;letter-spacing:-.045em}.g{font-size:64px;font-weight:800;letter-spacing:-.055em}
.dark .s{fill:#BDC2BB}.dark .t,.dark .h,.dark .v{fill:#F2F1EC}
.ho{fill:var(--hot-ink)}.dark .ho{fill:#F58F75}
.col{display:flex;flex-direction:column;justify-content:center}
.lst{border-top:4px solid var(--ink)}
.lst li{padding:1.7cqh 0;border-bottom:1.5px solid var(--line);font-size:1.25cqw;line-height:1.55;font-weight:500}
.lst b{display:block;font-size:2.4cqw;line-height:1.2;font-weight:800;letter-spacing:-.045em}.lst .key b{color:var(--hot-ink)}
.stage{position:absolute;left:0;right:0;bottom:0;display:grid;grid-template-columns:repeat(3,1fr);gap:2.4cqw}
.stage div{border-top:4px solid var(--ink);padding-top:1.4cqh;font-size:1.25cqw;line-height:1.6;font-weight:500}.stage div:last-child{border-top-color:var(--hot)}
.stage b{display:block;font-size:1.5cqw;line-height:1.45;font-weight:700}
.ask{border-top:4px solid var(--hot)}
.ask li{display:grid;grid-template-columns:6cqw 1fr;gap:1.4cqw;padding:2cqh 0;border-bottom:1.5px solid #48514C;font-size:1.25cqw;line-height:1.6;font-weight:500}
.ask b{font-size:1.5cqw;font-weight:800;color:#F58F75}.ask strong{display:block;font-size:1.6cqw;line-height:1.4;font-weight:700}
/* 표지 */
.full{position:absolute;inset:0}
.co{position:absolute;left:5cqw;top:7cqh;width:30cqw;font-size:1.35cqw;line-height:1.45;font-weight:700}
.cv h1{position:absolute;left:5cqw;top:22cqh;font-size:5.6cqw;line-height:1.1;font-weight:800;letter-spacing:-.06em}
.cv .lead{position:absolute;left:5cqw;top:47cqh;width:25cqw;font-size:1.45cqw;line-height:1.65;font-weight:500}
.cv .meta{position:absolute;left:5cqw;bottom:7cqh;font-size:1.25cqw;line-height:1.75;font-weight:500;color:var(--mute)}
svg .halo{paint-order:stroke;stroke:var(--paper);stroke-width:6px;stroke-linejoin:round}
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
<section class="slide cv active" data-id="cover" data-hd-skip>
<div class="full"><svg id="c-cover" viewBox="0 0 1600 900"></svg></div>
<p class="co">도담머티리얼즈</p>
<h1 data-room="32">2030<br>전략 지도</h1>
<p class="lead">실란트를 매각하고<br>2차전지와 반도체에 투자해<br>2030년 매출 1조 2,000억 원 목표</p>
<p class="meta">임원 전략 회의, 2026년 12월 18일<br>전략기획실</p>
</section>
<section class="slide " data-id="decide">
<header class="hd"><h2 data-hd="title">3월까지 1차 투자, 실란트 매각, 인증 조직 세 가지를 정해야 함</h2><p data-hd="sub">오늘 검토할 결정 3건과 각 결정이 바꾸는 매출(억 원)</p></header>
<div class="body" data-hd="body"><svg id="c-decide" viewBox="0 0 1440 596"></svg></div>
<footer class="foot"><span>출처: 전략기획실 2030 실행 계획안(2026.12). 일정은 이사회 승인 전 기준임</span><b>도담머티리얼즈 2030 전략 지도</b></footer>
</section>
<section class="slide " data-id="now">
<header class="hd"><h2 data-hd="title">매출의 52.5%가 연 2% 성장하는 산업용 코팅에서 나옴</h2><p data-hd="sub">사업 구역별 매출과 비중(억 원, 2026년 연간 전망)</p></header>
<div class="body" data-hd="body"><svg id="c-now" viewBox="0 0 1440 596"></svg></div>
<footer class="foot"><span>출처: 재무실 사업부별 매출(2026년 연간 전망)</span><b>도담머티리얼즈 2030 전략 지도</b></footer>
</section>
<section class="slide " data-id="where">
<header class="hd"><h2 data-hd="title">성장 투자는 2차전지와 반도체 두 구역에 집중함</h2><p data-hd="sub">시장 성장률과 자사 역량으로 놓은 사업 구역(2026~2030년 연평균 %, 5점 만점)</p></header>
<div class="body" data-hd="body"><div class="two" style="grid-template-columns:66cqw 1fr;height:100%"><svg id="c-where" viewBox="0 0 1056 596"></svg><div class="col"><ul class="lst"><li class="key"><b>+4조 원</b>2차전지 시장이 2030년까지 늘어나는 규모임</li><li class="key"><b>+1.3조 원</b>반도체 케미컬 시장이 늘어나는 규모임</li><li>포장재는 시장이 22% 성장하지만 역량이 2.2점이라 합작으로 시작함</li></ul></div></div></div>
<footer class="foot"><span>출처: 전략기획실 사업 구역 평가(2026.11). 시장 규모와 성장률은 내부 추정임</span><b>도담머티리얼즈 2030 전략 지도</b></footer>
</section>
<section class="slide " data-id="rival">
<header class="hd"><h2 data-hd="title">성장 구역 두 곳은 선두의 점유율이 자사의 4배를 넘음</h2><p data-hd="sub">구역별 자사와 상대 회사의 점유율(%, 2026년)</p></header>
<div class="body" data-hd="body"><svg id="c-rival" viewBox="0 0 1440 596"></svg></div>
<footer class="foot"><span>주: 코팅은 자사가 1위라 2위 회사와 비교함. 출처: 전략기획실 경쟁사 분석(2026.11)</span><b>도담머티리얼즈 2030 전략 지도</b></footer>
</section>
<section class="slide " data-id="battery">
<header class="hd"><h2 data-hd="title">2차전지 매출 4,500억 원은 점유율이 5.4%로 올라야 가능함</h2><p data-hd="sub">국내 2차전지 소재 시장과 자사 몫(조 원, 2024~2030년)</p></header>
<div class="body" data-hd="body"><svg id="c-battery" viewBox="0 0 1440 596"></svg></div>
<footer class="foot"><span>주: 매출 증가 2,700억 원은 시장 성장 1,700억 원과 점유율 상승 1,000억 원의 합임. 출처: 전략기획실 시장 모델(2026.10)</span><b>도담머티리얼즈 2030 전략 지도</b></footer>
</section>
<section class="slide " data-id="gap">
<header class="hd"><h2 data-hd="title">반도체의 가장 큰 공백은 고객 인증이며 2.7점을 올려야 함</h2><p data-hd="sub">반도체 케미컬의 역량 수준(5점 만점, 2026년 현재와 2029년 필요 수준)</p></header>
<div class="body" data-hd="body"><svg id="c-gap" viewBox="0 0 1440 596"></svg></div>
<footer class="foot"><span>주: 인증 3건을 통과하면 매출 300억 원이 더해질 전망임. 출처: 반도체사업팀 역량 진단(2026.11, 고객 인터뷰 12건)</span><b>도담머티리얼즈 2030 전략 지도</b></footer>
</section>
<section class="slide " data-id="path">
<header class="hd"><h2 data-hd="title">매출 증가분 4,600억 원 중 78%(3,600억 원)를 성장 구역에서 냄</h2><p data-hd="sub">사업 구역별 매출 변화(억 원, 2026년 대비 2030년 목표)</p></header>
<div class="body" data-hd="body"><svg id="c-path" viewBox="0 0 1440 596"></svg></div>
<footer class="foot"><span>주: 78%의 분모는 늘어난 네 구역의 합 4,600억 원임. 실란트 매각 600억 원을 빼면 순증은 4,000억 원임. 출처: 중기 사업계획 초안(2026.12)</span><b>도담머티리얼즈 2030 전략 지도</b></footer>
</section>
<section class="slide " data-id="invest">
<header class="hd"><h2 data-hd="title">4년 동안 1조 원을 투자해 2034년에 회수할 전망임</h2><p data-hd="sub">구역별 투자와 매출 증가, 투자금의 누적 회수(억 원, 2027~2036년)</p></header>
<div class="body" data-hd="body"><svg id="c-invest" viewBox="0 0 1440 596"></svg></div>
<footer class="foot"><span>주: 할인율 9%, 2036년까지의 현금흐름 가정임. 영업현금은 감가상각을 더한 값임. 출처: 재무실 2027~2030 투자 계획안(2026.12)</span><b>도담머티리얼즈 2030 전략 지도</b></footer>
</section>
<section class="slide " data-id="road">
<header class="hd"><h2 data-hd="title">실란트는 2028년에 매각하고 증설 공장은 2028년부터 가동함</h2><p data-hd="sub">연도별 매출 구성과 단계별 실행 과제(2026~2030년 계획)</p></header>
<div class="body" data-hd="body"><div style="position:absolute;left:0;right:0;top:0;height:78%"><svg id="c-road" viewBox="0 0 1440 465"></svg></div><div class="stage"><div><b>2027년, 정비</b>상반기 매각 자문 시작, 하반기 오창 증설 공장 착공</div><div><b>2028~2029년, 확장</b>오창 2라인과 평택 정제 설비 가동, 고객 인증 3건 통과</div><div><b>2030년, 전환</b>성장 구역 매출 비중 36%에서 54%로 상승</div></div></div>
<footer class="foot"><span>출처: 전략기획실 2030 실행 계획안(2026.12). 2027년 이후는 모두 계획임</span><b>도담머티리얼즈 2030 전략 지도</b></footer>
</section>
<section class="slide dark" data-id="close" data-hd-skip>
<header class="hd"><h2>2027년 3월까지 1차 투자 2,100억 원과 결정 2건의 승인을 요청함</h2><p>세 결정이 3월을 넘기면 2028년 가동과 2030년 목표가 함께 늦어짐</p></header>
<div class="body two" style="grid-template-columns:43cqw 1fr"><svg id="c-close" viewBox="0 0 688 596"></svg>
<div class="col"><ol class="ask"><li><b>1월</b><span><strong>실란트 매각 자문사 선정</strong>매각에 18개월이 걸려 2028년 안에 마치려면 1월에 시작해야 함</span></li>
<li><b>2월</b><span><strong>오창 증설 1차 투자 2,100억 원 승인</strong>설비 발주에 5개월이 걸려 하반기 착공의 전제임</span></li>
<li><b>3월</b><span><strong>반도체 고객 인증 전담조직 20명 구성</strong>인증 한 건에 24개월이 걸려 2029년 통과의 전제임</span></li>
<li><b>나쁜 경우</b><span><strong>영업현금이 20% 줄면 회수가 2035년으로 늦어짐</strong>2028년 말 점유율이 4.6%에 못 미치면 2단계 투자를 멈춤</span></li></ol></div></div>
<footer class="foot"><span>주: 회사와 수치는 모두 가상임. 출처: 전략기획실 2030 실행 계획안, 재무실 투자 계획안(2026.12)</span><b>도담머티리얼즈 2030 전략 지도</b></footer>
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
/* 그리기 도구. 값과 말은 모두 DATA에서 받는다. DATA나 그릴 자리가 없으면 그 장만 건너뛴다. */
const byId = id => document.getElementById(id);
const ok = v => v !== null && v !== undefined && v !== '' && Number.isFinite(+v);
/* 코드가 만드는 말은 모두 DATA.words에서 가져온다. {a}에는 값이 들어가고, {a:을/를}처럼 적으면 앞말의 받침에 맞는 조사 하나를 붙인다. 다른 언어로 만들 때는 조사 없이 적는다 */
const ends = (s, a, b) => { const c = s.replace(/[^\p{L}\p{N}%]+$/u, '').slice(-1), t = c >= '\uAC00' && c <= '\uD7A3' ? (c.charCodeAt(0) - 0xAC00) % 28 : /\d/.test(c) ? [21, 8, 0, 16, 0, 0, 1, 8, 8, 0][+c] : /[lr]/i.test(c) ? 8 : /[mn]/i.test(c) ? 4 : 0; return !t || (t === 8 && a.length > b.length) ? b : a; };
const speak = (k, v = {}) => String(DATA.words[k] ?? k).replace(/\{(\w+)(?::([^/}]*)\/([^}]*))?\}/g, (_, n, a, b) => { const s = String(v[n] ?? ''); return s + (a === undefined ? '' : ends(s, a, b)); });
/* 소수는 입력한 자리까지 그대로 보인다. 나눗셈으로 얻은 값만 자릿수 d를 따로 준다 */
/* 한 그림의 소수 자리는 가장 긴 값에 맞춘다(5와 4.2가 있으면 5.0과 4.2). m이 그 자릿수다 */
const places = a => Math.max(0, ...a.filter(ok).map(v => (String(v).split('.')[1] || '').length));
const num = (v, d = 6, m = 0) => ok(v) ? Number(v).toLocaleString('ko-KR', { minimumFractionDigits: m, maximumFractionDigits: Math.max(d, m) }).replace('-', '−') : speak('none');
const signed = (v, d = 6) => !ok(v) ? speak('none') : +(+v).toFixed(d) === 0 ? speak('same') : (v > 0 ? '+' : '') + num(v, d);
/* 빈 값(null)은 0이 아니다. 층을 쌓지 않고 단위 없이 '자료 없음'으로 적는다. 합계는 아는 값만 더하고, 비율은 모두 알 때만 낸다 */
const amt = (v, u, m = 0) => ok(v) ? /^억/.test(u) && v >= 1e4 && Number.isInteger(v) ? `${num(Math.floor(v / 1e4))}조${v % 1e4 ? ' ' + num(v % 1e4) + u : u.slice(1)}` : frontUnit(num(v, 6, m) + u) : speak('none'), known = a => a.length > 0 && a.every(ok), total = a => a.some(ok) ? sum(a) : null;
const withUnit = (s, u) => s === speak('none') || s === speak('same') ? s : s + u;
const sum = a => a.reduce((p, c) => p + (ok(c) ? +c : 0), 0);
const top = (a, floor = 1) => Math.max(floor, ...a.filter(ok).map(Number));
/* room을 주면 그 폭에 들어가도록 글자를 줄인다. 15보다 작아지지 않는다 */
const SIZE = { g: 64, v: 38, h: 24, t: 20, s: 20, n: 20 };
/* 글자의 실제 폭을 재서 이름표 자리를 정한다. 글꼴이 늦게 오면 다 온 뒤에 다시 그린다 */
const pen = document.createElement('canvas').getContext('2d'), faces = {}, face = cls => { const k = cls.split(' ')[0]; if (faces[k]) return faces[k]; const n = document.createElementNS('http://www.w3.org/2000/svg', 'text'), host = document.querySelector('.slide svg'); n.setAttribute('class', k); host.append(n); const s = getComputedStyle(n), z = SIZE[k] || 20; faces[k] = { n: /tabular/.test(s.fontVariantNumeric), w: s.fontWeight, f: s.fontFamily, g: (parseFloat(s.letterSpacing) || 0) / z }; n.remove(); return faces[k]; };
const span = (s, cls = 't', z = SIZE[cls.split(' ')[0]] || 20) => { const o = face(cls), q = String(s ?? '').replace(/&\w+;/g, 'W').replace(/\d/g, o.n ? '0' : '$&'); pen.font = `${o.w} ${z}px ${o.f}`; return pen.measureText(q).width + q.length * o.g * z; };
const text = (x, y, s, cls = '', at = 'start', room = 0) => { const z = SIZE[cls.split(' ')[0]] || 20, need = room ? span(s, cls) : 0; return `<text x="${+x.toFixed(1)}" y="${+y.toFixed(1)}" class="${cls}" text-anchor="${at}"${need > room ? ` style="font-size:${Math.max(15, z * room / need).toFixed(1)}px"` : ''}>${frontUnit(s)}</text>`; };
const rect = (x, y, w, h, cls = '') => w > 0 && h > 0 ? `<rect x="${+x.toFixed(2)}" y="${+y.toFixed(2)}" width="${+w.toFixed(2)}" height="${+h.toFixed(2)}" class="${cls}"/>` : '';
const line = (x1, y1, x2, y2, cls = '') => `<path d="M${+x1.toFixed(1)} ${+y1.toFixed(1)}L${+x2.toFixed(1)} ${+y2.toFixed(1)}" class="${cls}"/>`;
const poly = (pts, cls = '') => `<polygon points="${pts.map(p => p.map(n => n.toFixed(1)).join()).join(' ')}" class="${cls}"/>`;
const wrap = (t, n) => { t = String(t); const out = [''], g = glueOf(t), z = rateOf(t); wordsOf(t).flatMap(w => w.length * z > n + 2 ? w.match(new RegExp(`.{1,${Math.max(2, z === 1 ? n : Math.floor(n / z))}}`, 'gu')) : [w]).forEach(w => { const k = out.length - 1, j = (out[k] + g + w).trim(); if (j.length * z > n && out[k]) out.push(w); else out[k] = j; }); return out; };
const jobs = [];
function paint(id, d, make) { jobs.push([id, d, make]); show(id, d, make); }
function show(id, d, make) {
  const el = byId(id);
  if (!el || !d) return;
  const [, , W, H] = el.getAttribute('viewBox').split(' ').map(Number);
  try { el.innerHTML = make(d, W, H); } catch (e) { console.warn(id + ' 장의 DATA를 확인할 것', e.message); return; }
  el.setAttribute('role', 'img');
  if (d.say) el.setAttribute('aria-label', d.say);
}

/* 건물 하나 = 사업 구역 하나, 한 층 = 매출 100억 원. 땅속 층은 투자, 점선은 매각하거나 앞으로 채울 몫이다.
   zones를 표지와 2, 3, 4, 8, 9, 11장이 함께 쓰므로 매출과 투자를 고치면 모든 건물이 같이 바뀐다. */
const DATA = {
  /* 그림 안에 코드가 적는 말. 다른 언어로 만들 때 여기를 함께 바꾼다 */
  words: { pre: '$£€¥', sep: ', ', none: '자료 없음', same: '같음', skip: '(빈 칸 제외)', pair: '{a}에서 {b}', half: '지금 {a}, 목표 {b}', off: '성장률이나 역량 자료 없음: {list}', spot: '{x}%, {y}점', share: '{p}%, {k}', year: '{y}년', nth: '{y}년째', noOwn: '자사 몫 자료 없음', noInvest: '투자 자료 없음: {list}', more: '{list} 외 {n}곳', cutAt: '{y} 금액 자료 없음, 그 앞 해까지만 그림', back: '{y} 회수', never: '기간 안에 회수 못 함', deep: '최대 {v}까지 줄어듦' },
  per: 100, unit: '억 원', short: '억 원', now: '2026년', goal: '2030년',
  zones: [
    { key: 'coat', name: '산업용 코팅', kind: '성숙', plot: 'plot-sage', now: 4200, next: 4500, invest: 1500, margin: 9, growth: 2, power: 4.4 },
    { key: 'cell', name: '2차전지 소재', kind: '성장', plot: 'plot-hot', now: 1800, next: 4500, invest: 4500, margin: 14, growth: 18, power: 3.6, hot: 1 },
    { key: 'semi', name: '반도체 케미컬', kind: '성장', plot: 'plot-hot', now: 1100, next: 2000, invest: 3000, margin: 24, growth: 12, power: 2.8, hot: 1 },
    { key: 'pack', name: '친환경 포장재', kind: '육성', plot: 'plot-sand', now: 300, next: 1000, invest: 1000, margin: 6, growth: 22, power: 2.2 },
    { key: 'seal', name: '건축용 실란트', kind: '매각', plot: 'plot', now: 600, next: 0, invest: 0, margin: null, growth: -3, power: 2.4 }
  ],
  cover: { say: '회색은 지금 매출, 주황은 2030년까지 늘릴 매출, 점선은 매각할 매출임', key: '한 층 = 매출 {p}억 원. 회색은 지금, 주황은 2030년까지 늘릴 몫, 점선은 매각할 몫' },
  decide: { say: '1차 투자 2,100억 원, 실란트 매각 600억 원, 인증 조직 20명을 정해야 함', key: '한 층 = {p}억 원', invest: '땅속 = 투자',
    rows: [{ zone: 'cell', invest: 2100, big: '2,100억 원', name: '오창 증설 1차 투자', word: ['2차전지 매출을 2030년까지', '2,700억 원 늘리는 첫 투자임'] }, { zone: 'seal', gone: 1, big: '600억 원', name: '실란트 사업 매각', word: ['시장이 해마다 3% 줄어', '2028년까지 매각을 마침'] }, { zone: 'semi', add: 900, big: '20명', name: '고객 인증 전담조직', word: ['반도체 매출을 900억 원', '늘리는 데 필요한 조직임'] }] },
  nowView: { say: '산업용 코팅 4,200억 원이 전체 매출 8,000억 원의 52.5%임', key: '한 층 = 매출 {p}억 원, 굵은 선 = {q}억 원마다, 바닥 색 = 사업 성격', hot: 'coat', total: '합계 {t}억 원' },
  where: { say: '2차전지와 반도체가 성장률 10% 이상이면서 역량을 갖춘 구역임', x: ['시장 성장률(%)', -5, 25, 5], y: ['자사 역량(점)', 1, 5, 1], from: 10, area: '연 10% 넘게 성장하는 시장', key: '한 층 = 매출 {p}억 원' },
  rival: { say: '2차전지는 4.2% 대 18.0%, 반도체는 5.0% 대 31.0%로 선두와 차이가 큼', key: '한 층 = 점유율 {p}%p. 왼쪽 자사, 오른쪽 상대 회사', per: 1, rows: [['산업용 코팅', 21, 15, '자사가 1.4배'], ['2차전지 소재', 4.2, 18, '선두가 4.3배', 1], ['반도체 케미컬', 5, 31, '선두가 6.2배', 1], ['친환경 포장재', 5, 12, '선두가 2.4배'], ['건축용 실란트', 6, 20, '선두가 3.3배']] },
  battery: { say: '시장이 4.3조 원에서 8.3조 원으로 커지고 자사 점유율은 4.2%에서 5.4%로 올라야 함', key: '건물 하나 = 시장 전체, 한 층 = {p}조 원', zoom: '자사 몫만 {k}배로 확대', ownUnit: ['억 원', 10000], per: 0.1, unit: '조 원', rows: [['2024', 3.1], ['2025', 3.6], ['2026', 4.3, 0.18, '점유율 4.2%'], ['2027', 5], ['2028', 5.9], ['2029', 7], ['2030', 8.3, 0.45, '점유율 5.4%']], from: 3, plan: '전망' },
  gap: { say: '고객 인증 1.8점을 4.5점까지 올려야 해서 공백이 가장 큼', key: '한 층 = {p}점. 회색은 현재, 점선 층은 2029년까지 채울 몫', per: 1, full: 5, unit: '점', hot: '고객 인증', rows: [['고객 인증', 1.8, 4.5], ['초고순도 정제', 2.8, 4.6], ['품질 데이터 추적', 2.6, 4.2], ['클린룸 양산', 3.2, 4.4], ['기술 영업', 3.6, 4.2]] },
  path: { say: '2차전지 2,700억 원과 반도체 900억 원이 증가분 4,600억 원의 78%임', key: '한 층 = 매출 {p}억 원. 주황은 늘릴 몫, 점선은 매각할 몫' },
  invest: { say: '누적 현금은 2030년에 7,450억 원까지 줄었다가 2034년에 회수를 마침', key: '한 층 = {p}억 원. 땅속은 투자, 땅 위는 매출 증가', words: ['투자', '매출 증가', '이익률'], start: 2027, spend: [2600, 3000, 2700, 1700, 0, 0, 0, 0, 0, 0], earn: [0, 250, 800, 1500, 1900, 2100, 2200, 2200, 2200, 2200], rate: 9, bad: 20,
    title: '누적 현금. 한 층 = {p}억 원, 땅속은 아직 회수하지 못한 몫', names: ['기준 전망', '점선 = 영업현금이 20% 적을 때'], facts: ['순현재가치(NPV)', '회수 시점'] },
  road: { say: '실란트가 2029년에 사라지고 2차전지와 반도체가 해마다 높아짐', key: '한 층 = 매출 {p}억 원. 건물 순서는 해마다 같음(매출 단위 억 원)', names: ['코팅', '전지', '반도체', '포장재', '실란트'], rows: [['2026년', [4200, 1800, 1100, 300, 600]], ['2027년', [4200, 2000, 1200, 300, 600]], ['2028년', [4300, 2700, 1400, 400, 300]], ['2029년', [4400, 3600, 1700, 700, 0]], ['2030년', [4500, 4500, 2000, 1000, 0]]] },
  close: { say: '성장 구역 매출 비중이 2026년 36%에서 2030년 54%로 높아지는 목표임', key: '한 층 = 매출 {p}억 원', names: ['지금', '2030년 목표'], word: '성장 구역 {s}%' }
};
/* 다른 언어. 한국어 덱에서는 아무것도 바꾸지 않는다. frontUnit은 단위 앞에 적은 화폐 기호(words.pre)를 숫자 앞으로 옮긴다(1,200과 '$M'은 $1,200M). wordsOf는 띄어 쓰지 않는 일본어와 중국어를 낱말로 나누고, rateOf는 글자 수로 세는 폭을 언어에 맞춘다 */
const KOREAN = /^ko/i.test(document.documentElement.lang || 'ko'), SEP = DATA.words.sep ?? ', ', MID = DATA.words.mid ?? '·';
const hanOnly = s => /[\u3040-\u30ff\u3400-\u9fff]/.test(s) && !/[가-힣]/.test(s), glueOf = s => hanOnly(s) ? '' : ' ', rateOf = s => KOREAN ? 1 : hanOnly(s) ? 1.15 : /[a-z]/i.test(s) && !/[가-힣]/.test(s) ? .64 : 1, runOf = s => String(s ?? '').length * rateOf(String(s ?? ''));
const wordsOf = s => { s = String(s ?? ''); if (!hanOnly(s) || !window.Intl?.Segmenter) return s.split(' '); return [...new Intl.Segmenter(document.documentElement.lang || 'ja', { granularity: 'word' }).segment(s)].reduce((a, { segment: q, isWordLike }) => { const p = a.at(-1), opens = /[「『（(【\[$£€¥+\-−]$/; if (p !== undefined && ((!isWordLike && !opens.test(q)) || /^[\u3041-\u309fー]+$/.test(q) || /\d$/.test(p) || opens.test(p))) a[a.length - 1] = p + q; else a.push(q); return a; }, []); };
const frontUnit = s => { const c = DATA.words.pre ?? '$£€¥'; return s == null ? '' : c ? String(s).replace(new RegExp(`(\\d[\\d,.]*)((?:<tspan[^>]*>)?)([A-Z]{0,2}[${c}])(?! ?\\d)`, 'g'), '$3$1$2') : String(s); };
/* 다른 언어에서 제목이 정한 줄 수보다 길어지면 글자를 줄인다. data-room은 표지 제목이 쓸 수 있는 폭(cqw)이다 */
const fitTitles = () => KOREAN || document.querySelectorAll('.slide h1, .slide h2').forEach(n => { n.style.fontSize = ''; const stage = n.closest('.slide').getBoundingClientRect(), full = parseFloat(getComputedStyle(n).fontSize) / stage.width * 100, r = document.createRange(), room = +n.dataset.room || 90; r.selectNodeContents(n); for (let k = 1; k > .6; k -= .04) { if (k < 1) n.style.fontSize = `${(full * k).toFixed(2)}cqw`; const b = r.getBoundingClientRect(), c = getComputedStyle(n), z = parseFloat(c.fontSize), h = parseFloat(c.lineHeight) || z * 1.2; if (Math.round((b.height - z * 1.2) / h) <= n.querySelectorAll('br').length && b.right <= n.getBoundingClientRect().left + stage.width * room / 100 + 1) break; } });
fitTitles(); if (!KOREAN) { document.fonts?.ready.then(() => { fitTitles(); [90, 400, 1200].forEach(t => setTimeout(fitTitles, t)); }); window.addEventListener('beforeprint', () => setTimeout(fitTitles, 5)); }

const zones = (DATA.zones || []).filter(z => z && z.name), zone = k => zones.find(z => z.key === k);
/* 층 단위: 가장 높은 건물이 most층을 넘으면 한 층이 뜻하는 값을 키우고 설명 글도 함께 바꾼다. */
const U = DATA.short ?? DATA.unit ?? '', skip = speak('skip');
const step = (base, vals, most = 90) => { base = base > 0 ? base : 1; let p = base, i = 0; while (top(vals, 0) / p > most && i < 40) { i++; p = base * [1, 2, 5][i % 3] * 10 ** Math.floor(i / 3); } return p; };
const keyOf = (c, p) => (c.key || '').replace('{p}', num(p, 4)).replace('{q}', num(p * 10, 4));
/* 등각 건물. x는 바닥 가운데, y는 바닥 앞 모서리, w는 반폭, a층부터 b층까지, u는 한 층 높이. 음수 층은 땅속이다. */
function block(x, y, w, a, b, u, m, line2 = 'fl') {
  if (!(b > a)) return '';
  const q = w / 2, f = n => y - n * u, pts = l => l.map(p => p.map(v => v.toFixed(1)).join(',')).join(' ');
  if (m === 'ghost' || m === 'need') return `<polygon points="${pts([[x - w, f(a) - q], [x, f(a)], [x + w, f(a) - q], [x + w, f(b) - q], [x, f(b) - w], [x - w, f(b) - q]])}" class="${m}"/>` + line(x - w, f(b) - q, x, f(b), m) + line(x, f(b), x + w, f(b) - q, m) + line(x, f(a), x, f(b), m);
  let s = `<polygon points="${pts([[x - w, f(a) - q], [x, f(a)], [x, f(b)], [x - w, f(b) - q]])}" class="${m}-l"/><polygon points="${pts([[x + w, f(a) - q], [x, f(a)], [x, f(b)], [x + w, f(b) - q]])}" class="${m}-r"/>`;
  s += `<polygon points="${pts([[x - w, f(b) - q], [x, f(b)], [x + w, f(b) - q], [x, f(b) - w]])}" class="${m}-t"/>`;
  const gap = u >= 3.6 ? 1 : u >= .8 && line2 !== 'fl2' ? 5 : 10; /* fl2는 10층마다 굵은 선을 긋는다 */ for (let n = Math.ceil((a + 1e-6) / gap) * gap; n < b - 1e-6; n += gap) s += `<polyline points="${pts([[x - w, f(n) - q], [x, f(n)], [x + w, f(n) - q]])}" class="${line2 === 'fl2' && n % 10 ? 'fl' : line2}"/>`;
  return s;
}
const plot = (x, y, w, cls = 'plot') => { const q = w * 1.34, d = q / 2, c = y - w / 2; return `<polygon points="${x - q},${c} ${x},${c + d} ${x + q},${c} ${x},${c - d}" class="${cls}"/>`; };
const pos = v => Math.max(0, v || 0);
/* 지금 층 위에 늘릴 층을 올리고, 줄어드는 몫은 점선으로 남긴다. */
const grow = (x, y, w, a, b, u) => b >= a ? block(x, y, w, 0, a, u, 'a') + block(x, y, w, a, b, u, 'h') : block(x, y, w, 0, b, u, 'a') + block(x, y, w, b, a, u, 'ghost');
const next = z => ok(z.now) && ok(z.next) ? z.next : z.now; /* 목표가 비면 지금 높이만 그린다. 지금 값이 비면 얼마가 늘어나는지 모르므로 층을 그리지 않는다 */
const up2 = z => ok(z.now) && ok(z.next) ? pos(z.next - z.now) : 0, pair = (a, b, u) => ok(a) && ok(b) ? speak('pair', { a: num(a) + u, b: num(b) + u }) : !ok(a) && !ok(b) ? speak('none') : speak('half', { a: amt(a, u), b: amt(b, u) });
const nm = (z, cw, cls) => z.name.length * (cls[0] === 'h' ? 23 : 19) > cw && span(z.name, cls) > cw - 8 ? cls.replace(/^[ht]/, 's') : cls;
const year = y => /^\d{2,4}$/.test(y) ? speak('year', { y }) : y; /* 해가 아닌 기간(1분기, FY27)은 적은 그대로 보인다 */
const all = () => zones.flatMap(z => [z.now, z.next]);

if (zones.length) paint('c-cover', DATA.cover, (c, W, H) => {
  const p = step(DATA.per, all()), x0 = 600, cw = (W - x0 - 30) / zones.length, w = Math.min(84, cw * .38), y = 742, u = Math.min(12, 560 / Math.max(1, top(all()) / p));
  return zones.map((z, i) => { const x = x0 + cw * (i + .5); return plot(x, y, w, z.plot) + grow(x, y, w, pos(z.now) / p, pos(next(z)) / p, u) + text(x, y + 62, z.name, nm(z, cw, z.hot ? 'h ho' : 't'), 'middle', Math.min(cw - 8, 2 * (W - 64 - x))) + (ok(z.now) ? '' : text(x, y - 6, speak('none'), 's', 'middle', cw - 8)); }).join('') + text(x0 + 20, H - 48, keyOf(c, p), 't', 'start', W - x0 - 60);
});

paint('c-decide', DATA.decide, (c, W, H) => {
  const rows = c.rows.filter(r => zone(r.zone)), cw = W / Math.max(1, rows.length), p = step(DATA.per, rows.flatMap(r => [pos(zone(r.zone).now) + pos(r.add) + pos(r.invest)]), 60), u = Math.min(20, 216 / Math.max(1, top(rows.map(r => pos(zone(r.zone).now) + pos(r.add)), 0) / p), 284 / Math.max(1, (top(rows.map(r => pos(zone(r.zone).now) + pos(r.add)), 0) + top(rows.map(r => pos(r.invest)), 0)) / p)), y = 40 + 62 + u * top(rows.map(r => (pos(zone(r.zone).now) + pos(r.add)) / p)), w = Math.min(74, cw * .17);
  return rows.map((r, i) => { const z = zone(r.zone), x = cw * i + w * 1.4, n = pos(z.now) / p, tx = cw * i + w * 3; const under = r.invest ? block(x, y, w, -r.invest / p, 0, u, 'h') : '', thin = r.invest / p * u < w * .17 + 14; /* 투자가 작으면 바닥판에 가리므로 판 위에 그린다 */ return (thin ? '' : under) + plot(x, y, w, z.plot) + (thin ? under : '') + (!ok(z.now) ? '' : r.gone ? block(x, y, w, 0, n, u, 'ghost') : block(x, y, w, 0, n, u, 'a')) + (r.add && ok(z.now) ? block(x, y, w, n, n + r.add / p, u, 'h') : '') + text(tx, y - 20, z.name, 't', 'start', cw - w * 3 - 10) + text(tx, y + 8, amt(z.now, DATA.unit), 's') + (i ? '' : text(tx, y + 38, keyOf(c, p), 's', 'start', cw - w * 3 - 10)) + (r.invest ? text(tx, y + 78, c.invest, 't ho') : '') +
    line(cw * i, 418, cw * (i + 1) - 40, 418, 'base') + text(cw * i, 474, r.big, 'v ho', 'start', cw - 24) + text(cw * i, 510, r.name, 'h', 'start', cw - 24) + r.word.map((q, k) => text(cw * i, 544 + k * 28, q, 't', 'start', cw - 16)).join(''); }).join('');
});

if (zones.length) paint('c-now', DATA.nowView, (c, W, H) => {
  let u = 1; const p = step(DATA.per, zones.map(z => z.now)), cw = W / zones.length, w = Math.min(92, cw * .34), y = 452, t = total(zones.map(z => ok(z.now) ? pos(z.now) : null)), full = known(zones.map(z => z.now)) && t > 0;
  u = Math.min(9.4, (y - w - 44) / Math.max(1, top(zones.map(z => z.now)) / p));
  /* 오른쪽 끝 건물이 높으면 합계를 왼쪽에 적고, 양쪽이 다 높으면 건물을 낮춘다 */
  const high = z => y - w - pos(z.now) / p * u < 78, left = high(zones.at(-1)) && !high(zones[0]); if (high(zones.at(-1)) && high(zones[0])) u = (y - w - 84) / Math.max(1, top(zones.map(z => z.now)) / p);
  return zones.map((z, i) => { const x = cw * (i + .5), hot = z.key === c.hot; return plot(x, y, w, z.plot) + block(x, y, w, 0, pos(z.now) / p, u, hot ? 'h' : 'a', 'fl2') + text(x, y + 66, z.name, nm(z, cw, 'h'), 'middle', cw - 8) + text(x, y + 106, amt(z.now, U), (ok(z.now) ? 'v' : 'h') + (hot ? ' ho' : ''), 'middle', cw - 8) + text(x, y + 134, full ? speak('share', { p: num(z.now / t * 100, 1, 1), k: z.kind }) : z.kind, 't', 'middle', cw - 8); }).join('') + text(left ? 0 : W, 20, keyOf(c, p), 't', left ? 'start' : 'end') + text(left ? 0 : W, 60, c.total.replace(ok(t) ? '{t}' : /\{t\}.*/, num(t)) + (ok(t) && !known(zones.map(z => z.now)) ? skip : ''), 'h', left ? 'start' : 'end');
});

if (zones.length) paint('c-where', DATA.where, (c, W, H) => {
  const or = (v, d) => ok(v) ? v : d, [xn, x1, x2] = [c.x[0], or(c.x[1], 0), or(c.x[2], 10)], [yn, y1, y2] = [c.y[0], or(c.y[1], 0), or(c.y[2], 5)], xs = c.x[3] > 0 ? c.x[3] : 5, ys = c.y[3] > 0 ? c.y[3] : 1, off = zones.filter(z => !ok(z.growth) || !ok(z.power)).map(z => z.name), lo = Math.min(x1, ...zones.map(z => z.growth).filter(ok)), hi = Math.max(x2, ...zones.map(z => z.growth).filter(ok)), P = (g, q) => { const a = (g - lo) / Math.max(1e-6, hi - lo), b = Math.min(1.05, Math.max(0, (q - y1) / Math.max(1e-6, y2 - y1))); return [54 + a * 800 + b * 180, H - 54 - b * 300]; };
  const quad = (g1, g2) => { const r = [P(g1, y1), P(g2, y1), P(g2, y2), P(g1, y2)]; return r.map(v => v.map(n => n.toFixed(1)).join(',')).join(' '); };
  const p = step(DATA.per, zones.map(z => z.now)), u = Math.min(4.6, 210 / Math.max(1, top(zones.map(z => z.now)) / p)), gs = Math.max(xs, Math.ceil((hi - lo) / 12 / xs) * xs);
  const marks = ok(c.from) && c.from < hi ? [[P(hi, y2)[0] - span(c.area, 't'), P(hi, y2)[1] - 32, P(hi, y2)[0], P(hi, y2)[1] - 8]] : [], fence = []; /* 이름표가 피할 눈금 글자와 구역 경계 */
  let s = `<polygon points="${quad(lo, hi)}" class="plot"/>` + (ok(c.from) && c.from < hi ? `<polygon points="${quad(Math.max(lo, c.from), hi)}" class="plot-hot"/>` : '');
  [lo, hi, ...(ok(c.from) && c.from < hi && c.from > lo ? [c.from] : [])].forEach(g => fence.push([P(g, y1), P(g, y2)])); fence.push([P(lo, y1), P(hi, y1)], [P(lo, y2), P(hi, y2)]);
  for (let g = Math.ceil(lo / gs) * gs; g <= hi; g += gs) { const [a, b] = P(g, y1), [d, e] = P(g, y2); s += line(a, b, d, e, 'rule') + text(a, b + 26, num(g), 's', 'middle'); marks.push([a - 16, b + 8, a + 16, b + 32]); }
  for (let q = y1; q <= y2; q += ys) { const [a, b] = P(lo, q), [d, e] = P(hi, q); s += line(a, b, d, e, 'rule') + text(a - 14, b + 6, num(q), 's', 'end'); marks.push([a - 34, b - 12, a - 10, b + 12]); }
  s += text(P(hi, y1)[0], H - 4, xn, 't', 'end') + text(0, P(lo, y2)[1] - 14, yn, 't') + text(P(hi, y2)[0], P(hi, y2)[1] - 14, ok(c.from) && c.from < hi ? c.area : '', 't ho', 'end') + text(0, 20, keyOf(c, p), 't') + (off.length ? text(0, 46, speak('off', { list: off.join(SEP) }), 's', 'start', W) : '');
  const placed = [];
  return s + zones.filter(z => ok(z.growth) && ok(z.power)).sort((a, b) => b.power - a.power).map((z, i, list) => {
    /* 이름은 건물 오른쪽에 두고, 다른 건물과 이름, 눈금 글자, 구역 경계에 닿으면 왼쪽, 아래, 위, 더 먼 자리 순서로 옮긴다 */
    const [x, y] = P(z.growth, z.power), name = z.name, more = speak('spot', { x: num(z.growth, 6, places(zones.map(q => q.growth))), y: num(z.power, 6, places(zones.map(q => q.power))) }), wd = Math.max(span(name, z.hot ? 'h' : 't'), span(more, 's')), tall = pos(z.now) / p * u;
    if (!i) { placed.length = 0; list.forEach(q => { const [a, b] = P(q.growth, q.power); placed.push([a - 30, b + 14 - 28 - pos(q.now) / p * u, a + 30, b + 14, q]); }); }
    const spots = [[x + 38, y + 4, 'start'], [x - 38, y + 4, 'end'], [x, y + 42, 'middle'], [x, y - tall - 52, 'middle'], ...[-1, 1, -2, 2, -3, 3].flatMap(k => [[x + 38, y + 4 + k * 40, 'start'], [x - 38, y + 4 + k * 40, 'end']])], box = ([a, b, at]) => { const l = at === 'start' ? a : at === 'end' ? a - wd : a - wd / 2; return [l, b - 20, l + wd, b + 28]; };
    const meet = (m, o) => m[0] < o[2] && m[2] > o[0] && m[1] < o[3] && m[3] > o[1], cross = (m, [[a, b], [d, e]]) => { for (let k = 0; k <= 60; k++) { const px = a + (d - a) * k / 60, py = b + (e - b) * k / 60; if (px > m[0] - 2 && px < m[2] + 2 && py > m[1] && py < m[3]) return true; } return false; };
    const cost = (q, k) => { const m = box(q); return (m[0] < 0 || m[2] > W + 4 || m[1] < 30 || m[3] > H ? 1000 : 0) + placed.filter(o => o[4] !== z && meet(m, o)).length * 100 + marks.filter(o => meet(m, o)).length * 60 + fence.filter(o => cross(m, o)).length * 12 + k; };
    const spot = spots.map((q, k) => [cost(q, k), q]).sort((a, b) => a[0] - b[0])[0][1], halo = fence.some(o => cross(box(spot), o)) ? ' halo' : '';
    placed.push([...box(spot), null]);
    return [block(x, y + 14, 28, 0, pos(z.now) / p, u, z.hot ? 'h' : 'a'), text(spot[0], spot[1], name, (z.hot ? 'h ho' : 't') + halo, spot[2]) + text(spot[0], spot[1] + 24, more, 's' + halo, spot[2])];
  }).reduce((a, q) => [a[0] + q[0], a[1] + q[1]], ['', '']).join('');
});

paint('c-rival', DATA.rival, (c, W, H) => {
  const v = c.rows.flatMap(r => [r[1], r[2]]), m = places(v), p = step(c.per, v, 60), cw = W / Math.max(1, c.rows.length), w = Math.min(50, cw * .17), y = 462, u = Math.min(12, (y - w - 60) / Math.max(1, top(v) / p));
  return text(0, 20, keyOf(c, p), 't') + c.rows.map(([n, a, b, t, hot], i) => { const x = cw * (i + .5), xa = x - w * 1.25, xb = x + w * 1.25, tip = (q, xx, cls) => text(xx, y - w - pos(q) / p * u - 12, amt(q, c.unit ?? '%', m), (ok(q) ? 'h' : 's') + cls, 'middle', w * 2.4); return plot(xa, y, w) + plot(xb, y, w) + block(xa, y, w, 0, pos(a) / p, u, hot ? 'h' : 'a') + block(xb, y, w, 0, pos(b) / p, u, 'd') + tip(a, xa, hot ? ' ho' : '') + tip(b, xb, '') + text(x, y + 60, n, 'h', 'middle', cw - 8) + (ok(a) && ok(b) ? text(x, y + 100, t, hot ? 'h ho' : 't', 'middle', cw - 8) : ''); }).join('');
});

paint('c-battery', DATA.battery, (c, W, H) => {
  /* 자사 몫은 시장 건물 안에서 얇은 층이라, 오른쪽에 같은 폭의 건물로 떼어 k배 높이로 다시 세운다 */
  const mine = c.rows.filter(r => r[3]), known2 = mine.filter(r => ok(r[1]) && ok(r[2])), wz = mine.length ? Math.min(460, 90 + mine.length * 170) : 0, area = W - (wz ? wz + 50 : 0), v = c.rows.map(r => r[1]), p = step(c.per, v), cw = area / Math.max(1, c.rows.length), w = Math.min(58, cw * .36), y = 478, u = Math.min(9, (y - w - 74) / Math.max(1, top(v) / p)), big = top(known2.map(r => r[2]), 0), k = big > 0 ? [100, 50, 20, 10, 5, 2, 1].find(q => big * q / p * u <= y - 84 - 94) || 1 : 1, [ou, om] = c.ownUnit || [c.unit, 1];
  let s = text(0, 20, keyOf(c, p), 't', 'start', area) + c.rows.map(([yr, t, own], i) => { const x = cw * (i + .5), n = pos(t) / p, o = Math.min(n, pos(own) / p); return plot(x, y, w) + (o ? block(x, y, w, 0, o, u, 'h') : '') + block(x, y, w, o, n, u, 'a') + text(x, y - w - n * u - 14, amt(t, c.unit, places(v)), ok(t) ? 'h' : 's', 'middle', cw - 6) + text(x, y + 62, year(yr), 't', 'middle', cw - 6) + text(x, y + 88, ok(c.from) && i >= c.from ? c.plan : '', 's', 'middle'); }).join('');
  if (!wz) return s;
  const x0 = W - wz, cz = wz / mine.length, wb = Math.min(74, cz * .34);
  s += line(x0 - 26, 0, x0 - 26, y + 96, 'rule') + text(x0, 20, c.zoom.replace('{k}', num(k)), 'h ho', 'start', wz);
  return s + mine.map(([yr, t, own, word], j) => { const x = x0 + cz * (j + .5), good = ok(own) && ok(t), h = good ? pos(own) / p * k : 0; return plot(x, y, wb) + block(x, y, wb, 0, h, u, 'h') + text(x, y - wb - h * u - 16, good ? num(own * om) + ou : speak('noOwn'), good ? 'v ho' : 's', 'middle', cz - 6) + text(x, y + 62, year(yr), 't', 'middle', cz - 6) + (good ? text(x, y + 94, word, 'h ho', 'middle', cz - 6) : ''); }).join('');
});

paint('c-gap', DATA.gap, (c, W, H) => {
  const v = c.rows.flatMap(r => [r[1], r[2]]), p = step(c.per, v, 30), cw = W / Math.max(1, c.rows.length), w = Math.min(78, cw * .33), y = 452, u = Math.min(68, (y - w - 60) / Math.max(1, top(v) / p));
  return text(0, 20, keyOf(c, p), 't') + c.rows.map(([n, a, b], i) => { const x = cw * (i + .5), hot = n === c.hot, lo = pos(a) / p, hi = pos(b) / p, d = ok(a) && ok(b) ? b - a : null; let g = ''; if (d !== null) for (let f = lo; f < hi - 1e-6; f = Math.min(hi, Math.floor(f + 1e-6) + 1)) g += block(x, y, w, f, Math.min(hi, Math.floor(f + 1e-6) + 1), u, 'need'); return plot(x, y, w) + block(x, y, w, 0, d < 0 ? hi : lo, u, hot ? 'h' : 'a') + (d < 0 ? block(x, y, w, hi, lo, u, 'ghost') : '') + g + text(x, y + 66, n, 'h', 'middle', cw - 8) + (d === null ? '' : text(x, y + 106, withUnit(signed(d), c.unit), 'v' + (hot ? ' ho' : ''), 'middle', cw - 8)) + text(x, y + 134, pair(a, b, c.unit), 't', 'middle', cw - 6); }).join('');
});

if (zones.length) paint('c-path', DATA.path, (c, W, H) => {
  const p = step(DATA.per, all()), cw = W / zones.length, w = Math.min(90, cw * .34), y = 456, u = Math.min(8.4, (y - w - 40) / Math.max(1, top(all()) / p));
  return zones.map((z, i) => { const x = cw * (i + .5), d = ok(z.now) && ok(z.next) ? z.next - z.now : null; return plot(x, y, w, z.plot) + grow(x, y, w, pos(z.now) / p, pos(next(z)) / p, u) + text(x, y + 64, z.name, nm(z, cw, 'h'), 'middle', cw - 8) + (d === null ? '' : text(x, y + 106, withUnit(signed(d), U), 'v' + (z.hot ? ' ho' : ''), 'middle', cw - 8)) + text(x, y + 134, pair(z.now, z.next, ''), 't', 'middle', cw - 6); }).join('') + text(W, 20, keyOf(c, p), 't', 'end');
});

paint('c-invest', DATA.invest, (c, W, H) => {
  const list = zones.filter(z => pos(z.invest) > 0), v = list.flatMap(z => [z.invest, up2(z)]), lost = zones.filter(z => !ok(z.invest)).map(z => z.name), p = step(DATA.per, v, 60), L = 700, cw = L / Math.max(1, list.length), w = Math.min(56, cw * .32), up = Math.max(0, ...list.map(up2)) / p, dn = Math.max(0, ...list.map(z => z.invest)) / p, u = Math.min(5.6, 356 / Math.max(1, up + dn)), y = 72 + w + up * u;
  let s = text(0, 20, keyOf(c, p), 't') + (lost.length ? text(L - 10, 20, speak('noInvest', { list: lost.length > 2 ? speak('more', { list: lost[0], n: lost.length - 1 }) : lost.join(SEP) }), 's', 'end', 270) : '') + list.map((z, i) => { const x = cw * (i + .5), a = up2(z) / p; return block(x, y, w, -z.invest / p, 0, u, 'd') + plot(x, y, w, z.plot) + block(x, y, w, 0, a, u, z.hot ? 'h' : 'a') + text(x, y - w - a * u - 10, withUnit(signed(ok(z.next) && ok(z.now) ? z.next - z.now : null), U), 'h' + (z.hot ? ' ho' : ''), 'middle', cw - 4) + text(x, y + z.invest / p * u + 32, num(z.invest) + U, 'h', 'middle', cw - 4) + text(x, 562, z.name, nm(z, cw, 't'), 'middle', cw - 6) + text(x, 588, `${c.words[2]} ${amt(z.margin, '%')}`, 's', 'middle', cw - 4); }).join('');
  /* 어느 해든 금액이 비면 그 뒤의 누적은 알 수 없으므로 앞 해까지만 그리고 회수와 순현재가치는 적지 않는다 */
  const holes = c.spend.map((q, i) => q === null || c.earn[i] === null), end = holes.includes(true) ? holes.indexOf(true) : c.spend.length, sure = end === c.spend.length, at = i => ok(c.start) ? c.start + i : i + 1, when = y => ok(c.start) ? year(y) : speak('nth', { y });
  const run = k => { let a = 0, npv = 0, back = null; const path = c.spend.slice(0, end).map((q, i) => { const f = (c.earn[i] || 0) * k - (q || 0), was = a; a += f; npv += f / (1 + c.rate / 100) ** (i + 1); if (was < 0 && a >= 0 && back === null) back = at(i); return a; }); return { path, npv: sure && ok(c.rate) ? npv : null, back }; };
  const base = run(1), bad = ok(c.bad) ? run(1 - c.bad / 100) : { path: [], npv: null, back: null, none: 1 }, x0 = 800, n = c.spend.length, k = (W - x0) / Math.max(1, n);
  /* 해마다 건물 하나. 땅속 층은 아직 회수하지 못한 돈, 땅 위 층은 회수하고 남은 돈이다. 점선은 나쁜 경우가 닿는 깊이나 높이다 */
  const both = [...base.path, ...bad.path], hi = Math.max(0, ...both), lo = Math.max(0, ...both.map(q => -q)), q2 = step(DATA.per, [hi, lo], 30), w2 = Math.min(26, k * .37), y1 = sure ? 72 : 92, y2 = 376, u2 = Math.min(18, (y2 - y1 - w2) / Math.max(1, (hi + lo) / q2)), g0 = y1 + w2 + hi / q2 * u2;
  const deepest = base.path.indexOf(Math.min(0, ...base.path)), turn = base.path.findIndex((q, i) => i && q >= 0 && base.path[i - 1] < 0), few = n <= 5; /* 해가 여섯을 넘으면 가장 낮은 해, 회수하는 해, 마지막 해에만 값을 적는다 */
  s += text(x0, 20, c.title.replace('{p}', num(q2)), 't', 'start', W - x0) + (sure ? '' : text(W, 46, speak('cutAt', { y: when(at(end)) }), 's', 'end')) + base.path.map((q, i) => {
    const x = x0 + k * (i + .5), foot = n => `M${(x - w2).toFixed(1)} ${(g0 - Math.min(0, a) * u2 - w2 / 2).toFixed(1)}V${(g0 - n * u2 - w2 / 2).toFixed(1)}L${x.toFixed(1)} ${(g0 - n * u2).toFixed(1)}L${(x + w2).toFixed(1)} ${(g0 - n * u2 - w2 / 2).toFixed(1)}V${(g0 - Math.min(0, a) * u2 - w2 / 2).toFixed(1)}`, a = q / q2, d = bad.path.length ? bad.path[i] / q2 : a, lowest = Math.min(0, a, d), highest = Math.max(0, a, d);
    return block(x, g0, w2, a, 0, u2, 'd') + (d < Math.min(0, a) ? `<path d="${foot(d)}" class="ghost"/>` : '') + plot(x, g0, w2) + block(x, g0, w2, 0, a, u2, 'h') + (d > a ? block(x, g0, w2, Math.max(0, a), d, u2, 'ghost') : a > 0 && d > 0 && d < a ? line(x - w2, g0 - d * u2 - w2 / 2, x, g0 - d * u2, 'cutline') + line(x, g0 - d * u2, x + w2, g0 - d * u2 - w2 / 2, 'cutline') : '') +
      (few || [deepest, turn, base.path.length - 1].includes(i) ? text(x, q < 0 ? g0 - lowest * u2 + 24 : g0 - highest * u2 - w2 - 10, signed(q), 't' + (q < 0 ? '' : ' ho'), 'middle', few ? k - 4 : k * 1.8) : '') + text(x, 430, ok(c.start) ? k > 44 ? year(String(c.start + i).slice(2)) : String(c.start + i).slice(2) : `${i + 1}`, 's', 'middle');
  }).join('');
  [[c.names[0], base, 'ho'], [c.names[1], bad, '']].forEach(([t, r, cls], i) => { const x = x0 + i * 330; s += line(x, 452, x + 300, 452, i ? 'badline' : 'hotline') + text(x, 482, t, 't', 'start', 310) + text(x, 526, r.none || (!sure && !r.back) ? speak('none') : r.back ? speak('back', { y: when(r.back) }) : speak('never'), (r.back ? 'v ' : 'h ') + cls) + text(x, 562, `${c.facts[0]} ${withUnit(signed(r.npv, 0), DATA.unit)}`, 't', 'start', 310); });
  const deep = -Math.min(0, ...base.path);
  return s + (sure && deep > 0 && !base.back ? text(x0, 590, speak('deep', { v: num(deep) + DATA.unit }), 's') : '');
});

paint('c-road', DATA.road, (c, W, H) => {
  const v = c.rows.flatMap(r => r[1]), p = step(DATA.per, v), n = c.rows.length, full = i => n <= 3 || i === 0 || i === n - 1 || i === Math.floor((n - 1) / 2), few = c.rows.filter((_, i) => !full(i)).length, slim = few ? W / n * .67 : 0, wide = (W - slim * few) / Math.max(1, n - few), wd = i => full(i) ? wide : slim, m = Math.max(1, ...c.rows.map(r => r[1].length)), w = Math.min(24, ((slim || wide) - 16) / m * .5), y = H - 104, u = Math.min(6, (y - w - 52) / Math.max(1, top(v) / p));
  return text(0, 20, keyOf(c, p), 't') + c.rows.map(([n, l], i) => { /* 이름과 값은 첫해, 가운데 해, 마지막 해에만 적고 그 칸을 넓힌다 */ const cw = wd(i), bw = (cw - 16) / m, x0 = c.rows.slice(0, i).reduce((a, _, k) => a + wd(k), 0); return l.map((q, j) => { const x = x0 + bw * (j + .5), was = !ok(q) ? 0 : i ? pos(c.rows[i - 1][1][j]) : pos(q), hot = zones[j] && zones[j].hot; return plot(x, y, w) + (pos(q) ? block(x, y, w, 0, q / p, u, hot ? 'h' : 'a') : was ? block(x, y, w, 0, was / p, u, 'ghost') : '') + (!full(i) ? '' : text(x, y + 34, (c.names || [])[j] ?? zones[j]?.name ?? '', 'n' + (hot ? ' ho' : ''), 'middle', bw - 5) + text(x, y + 59, num(q), 'n' + (hot ? ' ho' : ''), 'middle', bw - 5)); }).join('') + line(x0, H - 33, x0 + cw - 20, H - 33, 'rule') + text(x0, H - 4, `${n} ${amt(total(l), U)}${l.some(ok) && !known(l) ? skip : ''}`, (full(i) ? 'h' : 't') + (i === c.rows.length - 1 ? ' ho' : ''), 'start', full(i) ? cw - 12 : cw - 26); }).join('');
});

if (zones.length) paint('c-close', DATA.close, (c, W, H) => {
  const p = step(DATA.per, all()), half = (H - 40) / 2, bw = W / zones.length, w = Math.min(38, bw * .32), u = Math.min(4.2, (half - w - 62) / Math.max(1, top(all()) / p));
  return text(W, 20, keyOf(c, p), 's', 'end') + ['now', 'next'].map((k, r) => { const y = 34 + half * (r + 1) - 56, full = known(zones.map(z => z[k])), t = total(zones.map(z => ok(z[k]) ? pos(z[k]) : null)), g = sum(zones.filter(z => z.hot).map(z => pos(z[k]))); return zones.map((z, i) => plot(bw * (i + .5), y, w, z.hot ? 'plot-hot' : 'plot') + block(bw * (i + .5), y, w, 0, pos(z[k]) / p, u, z.hot ? 'h' : 'a')).join('') + text(0, y + 48, `${c.names[r]} ${amt(t, DATA.unit)}${ok(t) && !full ? skip : ''}`, 'h', 'start', W * .62) + text(W, y + 48, full && t > 0 ? c.word.replace('{s}', num(g / t * 100, 0)) : '', 'h ho', 'end'); }).join('');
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
if (document.fonts) document.fonts.ready.then(() => { jobs.forEach(q => show(...q)); finish(); });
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
if (k === 'PageDown' || k === 'Enter' || k === ' ' && !e.shiftKey) step(1);
else if (k === 'PageUp' || k === ' ') step(-1);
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


