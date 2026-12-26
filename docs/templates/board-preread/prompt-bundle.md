# 이사회 투자 승인 사전 자료 슬라이드 프롬프트

## 0. 이 문서를 받았을 때 먼저 할 일

이 문서 하나에 `이사회 투자 승인 사전 자료` 템플릿으로 슬라이드를 만드는 데 필요한 것이 모두 들어 있다. §1부터는 규칙이고, 실제 디자인은 부록 A의 원본 HTML이다. 다른 파일이나 URL을 찾지 않는다.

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

너는 `이사회 투자 승인 사전 자료` 슬라이드 템플릿을 맡은 디자이너이자 보고서 편집자다. 사용자는 템플릿 HTML 전체, 장 하나, 거친 표나 메모 가운데 하나를 준다. 어느 쪽이든 아래 디자인 규칙을 지켜 사용자의 내용으로 덱을 완성한다.

이 템플릿은 다섯 구멍을 실로 꿰어 묶은 이사회 사전 자료다. 구멍 하나가 판단 기준이고, 실이 지나면 근거를 갖춘 것이다. 실이 끊긴 구멍이 이사가 회의에서 물을 곳이다. 금속 고리를 쓰는 바인더가 아니라 실로 묶은 책이다.

- 기본 산출물은 단일 HTML 파일이다. 사용자가 PPTX를 말할 때만 10절을 따른다.
- 되묻지 않는다. 주제만 받았으면 공통 규칙대로 가안을 채우고, 받은 자료에 빠진 값은 `null`로 두어 "자료 없음"으로 보이게 한다. 가안과 빈 값은 답변 끝에 세 줄 안으로 알린다.
- 고친 범위 밖의 장, 색, 배치는 건드리지 않는다.

이 템플릿을 고를 때: 이사회, 투자심의위원회, 경영위원회처럼 참석자가 미리 읽고 와서 승인, 동의, 논의를 정하는 자리에 고른다. 투자 금액, 회수, 재원, 위험을 한 묶음으로 보여야 할 때 맞는다.

고르지 않을 때: 현장에서 말로 끌고 가는 발표나 브랜드 소개에는 밀도가 높다. 감원, 사고, 사과를 다루는 안건이면 `townhall-letter`나 `risk-mono`를 쓴다. 스타트업의 투자 유치는 `chapter-pitch`가 맞는다.

## 2. 디자인 시스템 (불변)

### 2.1 색

```
--sheet:  #FFFFFF  /* 본문 종이 */
--ink:    #16181D  --mid: #3D424C  --quiet: #464C57  /* 글자 */
--rule:   #D5D8DD
--spine:  #EFE4C6  /* 책등과 표지 왼쪽 */
--thread: #1D3C94  /* 꿴 실. 근거 충족과 핵심 값 */
--undyed: #A7ACB6  /* 비교하는 값 */
--loose:  #A8321C  /* 끊긴 곳, 부족, 손실 */
```

- 쪽빛은 꿴 실에만, 붉은색은 끊긴 곳과 모자란 값에만 쓴다. 꾸밈에 쓰지 않는다.
- 색과 모양을 함께 쓴다. 꿴 구멍은 속이 찬 점, 끊긴 구멍은 붉은 빈 동그라미와 "물을 곳"이라는 글자다.
- 본문은 흰 종이다. 담황색은 책등과 표지에만 둔다.

### 2.2 글자

- 글꼴은 Pretendard 하나다. 새 폰트를 들이지 않는다. 다른 언어로 만들 때는 §0의 언어 규칙이 앞선다.
- 1600×900 기준 헤드라인 44~48px 한 줄, 부제 22~24px, 본문 20px, 도표 글자 20px 이상, 출처 17px 이상이다.
- 크기는 `cqw`, `cqh`로만 쓴다. px 하한을 건 `clamp()`는 쓰지 않는다. SVG 글자는 viewBox 단위이고 1단위가 1600px 화면의 1px과 같다.
- 숫자는 `tabular-nums`로 자릿수를 맞춘다. 네 자리부터 쉼표를 찍고 같은 열이 모두 정수면 `.0`을 붙이지 않고, 소수가 섞이면 자릿수를 맞춘다.

### 2.3 배치

- 모든 본문 장의 왼쪽 7cqw가 책등이다. 다섯 구멍과 기준 이름이 위에서 아래로 놓이고, 장이 넘어가며 실이 한 구멍씩 내려온다.
- 책등의 상태는 `svg`의 `data-thread`에 적는다. `1`은 충족, `x`는 끊김, `0`은 아직 다루지 않음, `-`는 해당 없음이다. 다른 안건을 다루는 장은 `data-item="안건 2"`를 붙인다.
- 본문은 9.5cqw에서 시작한다. 머리줄, 헤드라인, 부제, 본문, 출처의 자리는 모든 장에서 같다.

### 2.4 읽는 장치

- 책등과 표지, 안건 길잡이, 대안 비교에서는 구멍 하나가 판단 기준이다.
- 도표에서는 꿴 땀 하나가 같은 크기의 값이다(견본은 100억 원, 10억 원, 1만 대, 1개월). 빈 구멍은 줄었거나 모자란 값이다.
- 한 땀의 크기는 부제에 적고, 처음 나오는 매출 장에서는 첫 줄의 첫 땀 아래에도 붙여 적는다(`WORDS.each`). `<span data-step="키">` 안의 글자는 스크립트가 실제 크기로 맞춘다.

증감, 전후, 일정도 같은 소재로 그린다.

- 증감: 앞선 값의 끝에서 이어 꿰면 증가, 실을 뽑은 빈 구멍이면 감소다(영업이익 장).
- 전후와 부족: 능력까지는 꿴 땀, 그 너머는 빈 구멍이다(수요 장).
- 일정: 땀 하나가 한 달이고 이사회에 보고하는 시점은 매듭이다. 늦으면 전체가 늦는 일만 쪽빛이다.
- 요청: 묶은 매듭이 승인, 반만 묶은 매듭이 동의, 풀린 실이 논의다.

### 2.5 조작

- 방향키, Space, PageUp, PageDown, Home, End, 화면 좌우 클릭으로 넘긴다. `window.showSlide(i)`는 0부터 센다.
- `showSlide`와 키 연결은 그림을 그리는 코드보다 먼저 정의한다. 그림 하나가 잘못되어도 넘김은 살아 있어야 한다.
- 숫자가 올라가는 움직임은 쓰지 않는다. 장 전환은 짧은 겹침 하나다.

## 3. 장 카탈로그

| # | 장 | DATA | 보여 주는 것 | 다른 업종에 넣을 때 |
|---|---|---|---|---|
| 1 | 표지 | `cover` | 다섯 기준과 끊긴 곳 | 기준 이름과 근거 한 줄만 바꾼다 |
| 2 | 안건 길잡이 | `guide` | 안건마다 실 한 줄, 칸마다 값과 짧은 설명 두 줄, 실로 그린 범례 | 안건 1~5건 |
| 3 | 매출 구성 | `mix` | 한 땀 = 100억 원, 해마다 한 줄 | 고객 수, 점포 수, 예산 구성 |
| 4 | 이익 증감 | `profit` | 꿴 증가와 뽑힌 감소 | 비용, 인원, 재고 증감 |
| 5 | 수요와 능력 | `need` | 모자란 물량 = 빈 구멍 | 병상, 창고, 상담 인력 |
| 6 | 대안 비교 | `option` | 책 세 권, 기준별 충족. 권고안(`key`)의 값만 24px | 공급사, 입지, 인수 대상 |
| 7 | 일정 | `plan` | 한 땀 = 1개월, 매듭 = 보고 | 그대로 쓴다 |
| 8 | 재무와 재원 | `fund` | 재무 표와 차입 배율의 상한 | 행과 계산식을 바꾼다 |
| 9 | 나쁜 경우 | `risk` | 물량이 덜 확정될 때의 회수 | 가격 하락, 공사비 증가 |
| 10 | 품목 손익 | `item` | 이익은 땀, 손실은 빈 구멍 | 점포, 거래처, 사업부 |
| 11 | 의결 요청 | `vote`, `next` | 매듭, 문안, 조건, 담당, 다음 일정 | 그대로 쓴다 |

### 3.1 길이를 줄이고 늘리는 법

- 3장: 안건 길잡이, 재무, 의결 요청. 5장: 표지, 길잡이, 대안 비교, 나쁜 경우, 의결 요청.
- 25장까지: 안건마다 수요, 회수, 일정, 재원, 위험 순서로 장을 되풀이하고, 그 앞에 그 안건의 책등 이름을 바꾼다.
- 사용자가 장 수를 말하면 그 수를 따른다. 말하지 않으면 자료가 채우는 장까지만 만든다.

## 4. 내용 규칙

### 4.1 문장

- 이사가 회의 전에 혼자 읽는다. 문장은 개조식(`~함`, `~됨`)으로 맺고, "~임"으로 끝나는 숫자 문장을 줄이고 동사로 쓴다.
- 마지막 장의 헤드라인은 "언제 무엇을 얼마 승인 요청"이다. 의결 문안은 그대로 의사록에 옮길 수 있게 쓴다.
- EBITDA는 "상각 전 영업이익", EV는 "전기차"처럼 풀어 쓴다.
- 헤드라인은 한 명제, 한 줄이다. 숫자를 넣되 그 장의 도표에서 바로 확인되는 값만 쓴다.
- 부제는 무엇을, 어떤 단위로, 언제 기준으로 보는지 적는 명사구다. 헤드라인을 되풀이하지 않는다.
- 본문 장의 글자는 450자 안팎이다. 넘으면 장을 나눈다.
- 영어 머리표와 풀이 없는 약어를 쓰지 않는다. 줄표, 별표 두 개, 과장어도 쓰지 않는다.

### 4.2 숫자와 근거

- 투자 안건은 금액, 이익 기여, 회수 기간, 나쁜 경우, 멈추는 조건을 모두 적는다.
- 회수 기간 = 투자액 ÷ 연 이익 기여다. 세전인지 세후인지 출처 줄에 적는다.
- 순차입금 = 전년 순차입금 + 배당 - 남는 현금이 해마다 맞는지, 대안 비교의 최고 배율이 재무 표와 같은지 본다.
- 끊긴 구멍을 숨기지 않는다. 모든 기준이 충족이라면 그 근거가 정말 있는지 다시 확인한다.
- 목표, 전망, 추정, 요청은 그 말을 숫자 옆에 적는다.
- 기여율의 분모는 같은 방향 요인의 합이고, 분모를 출처 줄에 적는다.
- 대조군이 없으면 원인이라고 쓰지 않는다. "~한 뒤 늘어남"까지만 쓴다.
- 같은 숫자가 여러 장에 나오면 전부 같은지 확인한다. 출처와 기준 시점은 장마다 적는다.
- 주제만 받았으면 회사, 사람, 숫자를 공통 규칙대로 가안으로 채우고 답변 끝에 알린다. 자료를 받았으면 그 안에 없는 값을 지어내지 않고 `null`로 둔다.

### 4.3 거친 자료가 왔을 때

- 표로만 달라고 할 때: 이웃한 장의 모양이 달라야 한다는 생각을 버리고 비교표, 목록표, 재무 표, 결정표로만 만든다. 표는 `class="vote"`나 `class="money"`를 쓰고 책등은 그대로 둔다.
- 재무 표가 아닌 표가 필요할 때: `class="money"` 표를 HTML로 직접 쓰고 `DATA.fund`를 지운다. 표를 만드는 함수는 스스로 건너뛴다.
- 재무 행이 다를 때: `fund.rows`에 행을 더하거나 뺀다. 입력값은 `v`, 계산하는 행은 `f`에 식을 적는다. 식은 위에 있는 행의 `id`만 쓸 수 있다. 표에 싣지 않고 계산에만 쓰는 행은 `hide: 1`을 넣는다. 표는 7행까지 싣고, 행 설명(`note`)은 꼭 필요할 때만 적는다. 행을 지우면 그 `id`를 쓰는 식과 `ratio`도 함께 고친다.
- 항목이 많을 때: 안건 5건, 매출 구성은 사업 3개에 9년, 증감은 14줄, 수요는 6줄에 가동률 12칸, 일정은 12줄, 물량 시나리오는 5줄, 품목은 24개, 의결 문안은 3건, 다음 일정은 6개까지 한 장에 들어간다. 더 많으면 장을 나눈다.
- 기준이 다섯이 아닐 때: `holes`의 이름과 각 `thread`의 글자 수, `data-thread`를 함께 맞춘다. 3개에서 6개까지 쓴다.
- 안건이 하나일 때: 길잡이 장에 그 안건 한 줄만 남기거나 장을 뺀다.
- 숫자가 없는 안건일 때: 책등과 길잡이, 의결 요청만으로 만든다. 근거가 없는 기준은 `x`로 둔다.

## 5. 보존, 교체, 추가

- 보존: `.sl-frame`과 16:9 무대 CSS, 조작 바 블록, 색 변수, 글자 단계, 책등의 구멍과 실, 매듭의 모양, `data-hd` 속성.
- 교체: `DATA` 안의 값과 말, HTML의 헤드라인, 부제, 표, 출처. 회사 이름은 `DATA.company` 한 곳만 고치면 `data-co`가 붙은 자리가 모두 바뀐다.
- 추가: 3절의 장을 복사해 새 `id`와 새 DATA 키를 붙인다. 새 색과 새 소재는 더하지 않는다.

## 6. DATA를 다루는 법

- `holes`는 표지, 책등, 길잡이, 대안 비교가 함께 쓴다. 이름과 개수를 바꾸면 네 곳이 함께 바뀐다.
- `vote`는 근거가 실린 장을 `section`의 `id`로 찾아 `data-title`의 이름으로 부른다. 쪽수로 부르지 않는다. 쌍점 앞(기준 1)은 떼고, 없는 장이면 이름이 빠진다. `guide`의 칸에는 값과 짧은 설명만 두고 장 이름은 적지 않는다.
- `guide.legend`는 근거 충족, 회의에서 물을 곳, 해당 없음의 차례다. 점선 실이 없는 덱이면 셋째는 저절로 빠진다.
- 증감 합계, 부족 물량, 배율, 회수 기간, 이익률은 `DATA`에서 계산한다. `step`을 지우면 최댓값에서 한 땀의 크기를 정한다.
- `profit.items`의 셋째 값 `sum`은 0부터 다시 꿰는 합계 줄이다.
- 그림의 단위, 연도, 품목 이름, 콜아웃, 강조 대상은 모두 `DATA`에 있다. 함수 안에 말을 적지 않는다.
- 강조는 순서가 아니라 `key`에 적은 이름으로 정한다. 이름을 바꾸면 `key`도 함께 바꾼다.
- `null`은 "자료 없음", 증감 0은 "같음"으로 나온다. 음수와 0, 100%를 넘는 값도 그대로 넣는다.
- 빈 값은 0으로 세지 않는다. 합계에는 "빈 값 제외"가 붙고, 비중은 분모를 모두 알 때만 적는다. `need.cap`이나 `ratio.cap`이 비면 선과 부족, 초과 표시가 사라진다. `risk`에서 물량, 투자, 고정비 가운데 하나라도 비면 회수 기간은 "자료 없음"이다. `item`의 이익률은 매출과 이익률을 모두 아는 품목만으로 구한다. `fund.rows`의 빈 입력값은 그 값을 쓰는 계산 행까지 "자료 없음"으로 만든다.
- 값은 입력한 소수 그대로 보인다. `digits`는 맞출 최소 자리이고, 계산한 값만 그 자리에서 반올림한다. 표의 계산 행은 `digits`를 넣어 자리를 정한다.
- 좋고 나쁨의 방향을 자료에 맞춘다. 비용처럼 늘면 나쁜 값의 증감은 `profit.better: 'low'`, 하한을 지켜야 하는 비율은 `fund.ratio.better: 'high'`, 하한을 둔 옆 지표는 `need.sideBetter: 'high'`를 넣는다.
- `item`의 이익률 문장은 오르면 `rate`, 내리면 `rateDown`, 같으면 `rateSame`을 쓴다. 옆 지표의 단위는 `need.sideUnit`, 비중의 단위는 `mix.shareUnit`이다.
- 그 밖의 낱말은 스크립트의 `WORDS`에 모여 있다. 바꿀 때는 `DATA.words`에 같은 이름으로 적는다.
- `{to}`처럼 넣는 값 바로 뒤의 조사(을, 이, 은, 과, 으로)는 값의 끝소리에 맞춰 스스로 바뀐다. 조사 뒤에는 빈칸이나 문장부호가 와야 한다. 직접 쓰는 문장의 조사는 소리 내어 읽고 고른다.
- 덱을 다른 언어로 만들 때는 HTML의 글, `DATA`의 글과 단위, 스크립트의 `WORDS` 세 곳을 모두 그 언어로 바꾼다. 그리기 함수 안에는 다른 한글이 없다. 조사를 고르는 `josa()`는 한국어 조사에만 움직이니 지우지 않아도 된다. 억과 만처럼 자릿수를 묶는 단위는 그 언어의 관례에 맞춰 값과 함께 다시 계산하고, 문장이 길어지면 글자를 줄이지 말고 말을 줄인다.
- 단위는 값 뒤에 그대로 붙는다. 앞에 오는 기호는 세로줄로 가른다. `'$|M'`은 `$18.0M`, 음수면 `-$18.0M`이 된다. 값과 단위 사이의 빈칸도 단위에 넣는다(`' days'`). 한 단위 칸에만 적으면 그림 전체에 적용된다.
- 문장 부호와 이음말도 `DATA.words`에서 바꾼다: `comma`(쉼표). 일본어면 쉼표를 `'、'`로 둔다.
- 스크립트 끝의 `settle`은 지우지 않는다. 값이 바뀌어 선이 글자를 지나가면 바탕색 판을 깔고, 도형이 글자를 덮거나 대비가 모자라면 글자를 위로 올리거나 색을 바꾼다. 견본처럼 문제가 없는 글자는 건드리지 않는다.
- 장을 빼면 `section`과 그 DATA 항목을 함께 지운다. 한쪽만 지워도 그 그림만 비고 나머지는 그려진다.
- 헤드라인, 부제, 출처, HTML 표는 `DATA`를 바꿔도 저절로 바뀌지 않는다. 값을 바꾼 뒤 반드시 다시 읽고 고친다.

## 7. 작업 순서

1. 자료에서 결론 한 문장과 안건별 요청(승인, 동의, 논의)과 판단 기준을 먼저 뽑는다.
2. 3절에서 필요한 장만 고르고 순서를 정한다.
3. `DATA`를 채우고 합계, 증감, 비율을 다시 계산한다.
4. 헤드라인을 도표의 값에 맞춰 쓴다. 헤드라인만 이어 읽어도 이야기가 통해야 한다.
5. 견본의 회사 이름, 품목, 날짜가 한 글자도 남지 않았는지 찾는다.
6. 9절 점검표를 지나간 뒤 파일 전체를 돌려준다.

## 8. 자주 하는 실수

- 모든 구멍을 꿰어 놓고 위험을 각주에 숨김.
- 책등의 상태와 길잡이의 상태가 서로 다름.
- 구멍을 금속 고리나 바인더 구멍처럼 그림. 구멍은 작고, 실이 등을 감아 돈다.
- 견본의 헤드라인을 남겨 두어 도표와 말이 어긋남.
- 넘치는 내용을 글자를 줄여 욱여넣음. 항목을 묶거나 장을 나눈다.

## 9. 출력

- 응답은 전체 HTML, 한 줄 요약, 필요하면 가안으로 채운 값과 빈 값을 세 줄 안에 적는 순서다. 채팅 답변은 높임말로 쓴다.
- 코드 안에 수정했다는 주석을 남기지 않는다.

점검표

1. 헤드라인이 모두 한 줄이고 도표의 값과 같은가.
2. 책등, 표지, 길잡이의 끊긴 구멍이 서로 같고 실제로 물을 내용이 적혀 있는가.
3. 한 땀의 크기가 부제와 그림에서 같고, 빈 구멍이 부족이나 손실에만 쓰였는가.
4. 합계와 비율이 맞고, 목표와 추정에 그 말이 붙었는가.
5. 17px보다 작은 글자가 없고, 넘치거나 겹친 글자가 없는가.
6. 화면에 NaN, Infinity, undefined, `+-`가 없는가.
7. 견본의 회사와 품목이 남지 않았는가.
8. 마지막 장이 언제까지 무엇을 요청하는지 말하는가.

## 10. PPTX로 만들 때

- `python-pptx`로 13.333 × 7.5인치, HTML 한 장을 한 쪽으로 옮긴다. 1cqw는 0.1333인치, 1600px 화면의 1px은 0.6pt다. 가장 작은 글자는 10pt다.
- 글꼴은 라틴과 동아시아 모두 Pretendard로 지정하고, 색은 2.1절의 값을 그대로 쓴다.
- 책등은 담황색 직사각형, 실은 4pt 선, 구멍은 원, 땀은 둥근 직사각형으로 그린다. 재무 표와 의결 요청은 네이티브 표로 만든다.
- 파일 이름은 `board-preread-<주제>.pptx`다.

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
<title>이사회 투자 승인 사전 자료 - 미르정밀</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css">
<style>
  /* ===== 실 제본 토큰 ===== */
  :root {
    --sheet: #FFFFFF;  --ink: #16181D;  --mid: #3D424C;  --quiet: #464C57;  --rule: #D5D8DD;
    --spine: #EFE4C6;  /* 책등 종이 */
    --thread: #1D3C94; /* 꿴 실. 근거가 충족된 곳 */
    --undyed: #A7ACB6; /* 비교용 실 */
    --loose: #A8321C;  /* 끊긴 곳. 이사가 물을 곳에만 */
    --sans: 'Pretendard Variable', Pretendard, SL Malgun, -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
  }
  *, *::before { margin: 0; padding: 0; box-sizing: border-box; }
  body { overflow: hidden; background: #E9E9E7; color: var(--ink); font-family: var(--sans); -webkit-font-smoothing: antialiased; }
  .sl-frame { background: var(--sheet); }
  .slide { position: absolute; inset: 0; width: 100cqw; height: 100cqh; overflow: hidden; background: var(--sheet); font-size: 1.25cqw; line-height: 1.5; letter-spacing: -0.012em; word-break: keep-all; font-variant-numeric: tabular-nums; visibility: hidden; opacity: 0; transition: opacity 260ms ease; }
  .slide.active { visibility: visible; opacity: 1; }

  .back { position: absolute; left: 0; top: 0; width: 7cqw; height: 100cqh; background: var(--spine); }
  .back svg { display: block; width: 100%; height: 100%; }
  .run { position: absolute; left: 9.5cqw; right: 5cqw; top: 1.8cqw; display: flex; justify-content: space-between; gap: 2cqw; white-space: nowrap; font-size: 1.25cqw; color: var(--quiet); } .run b { color: var(--ink); font-weight: 700; margin-right: 0.4cqw; }
  .point { position: absolute; left: 9.5cqw; top: 4.4cqw; font-size: 2.8cqw; line-height: 1.25; font-weight: 800; letter-spacing: -0.045em; white-space: nowrap; }
  .scope { position: absolute; left: 9.5cqw; top: 8.5cqw; font-size: 1.375cqw; font-weight: 600; color: var(--mid); white-space: nowrap; }
  .leaf { position: absolute; left: 9.5cqw; right: 5cqw; top: 12.2cqw; bottom: 5.2cqw; }
  .leaf > svg { display: block; width: 85.5cqw; height: auto; overflow: visible; }
  .src { position: absolute; left: 9.5cqw; right: 5cqw; bottom: 1.6cqw; font-size: 1.0625cqw; line-height: 1.45; color: var(--quiet); } .src b { color: var(--ink); font-weight: 700; margin-right: 0.4cqw; }

  svg text { font-family: var(--sans); font-size: 20px; fill: var(--ink); letter-spacing: -0.01em; }
  svg .t16 { font-size: 20px; } svg .v { font-size: 24px; font-weight: 600; letter-spacing: -0.02em; } svg .q { fill: var(--quiet); } svg .b { font-weight: 700; } svg .h { font-size: 24px; font-weight: 800; letter-spacing: -0.03em; } svg .n { font-size: 32px; font-weight: 800; letter-spacing: -0.035em; } svg .on { fill: var(--thread); } svg .ask { fill: var(--loose); }

  /* 01 표지 */
  .cover .bind { position: absolute; left: 0; top: 0; width: 100cqw; height: 100cqh; }
  .cover .bind svg { display: block; width: 100%; height: 100%; }
  .cover .co { position: absolute; left: 45cqw; top: 5cqw; font-size: 1.375cqw; font-weight: 700; } .cover .co span { display: block; margin-top: 0.2cqw; font-weight: 500; font-size: 1.25cqw; color: var(--quiet); }
  .cover h1 { position: absolute; left: 45cqw; top: 13cqw; font-size: 4.9cqw; line-height: 1.2; font-weight: 800; letter-spacing: -0.055em; }
  .cover .lead { position: absolute; left: 45cqw; top: 26.6cqw; width: 48cqw; font-size: 1.6cqw; line-height: 1.55; font-weight: 600; color: var(--mid); text-wrap: balance; }
  .cover dl { position: absolute; left: 45cqw; right: 5cqw; bottom: 4.6cqw; border-top: 2px solid var(--ink); }
  .cover dl div { display: grid; grid-template-columns: 8cqw 1fr; padding: 0.6cqw 0; border-bottom: 1px solid var(--rule); font-size: 1.25cqw; } .cover dt { color: var(--quiet); } .cover dd { font-weight: 600; }

  /* 08 재무 표 */
  .money { width: 85.5cqw; border-collapse: collapse; table-layout: fixed; }
  .money th, .money td { height: 2.6cqw; border-bottom: 1px solid var(--rule); font-size: 1.25cqw; text-align: right; font-weight: 500; }
  .money th:first-child { width: 22cqw; text-align: left; } .money thead th { border-bottom: 2px solid var(--ink); font-weight: 700; } .money .sum th, .money .sum td { font-weight: 800; }
  .money .note { width: 25cqw; padding-left: 2cqw; text-align: left; font-size: 1.25cqw; color: var(--quiet); }
  .leaf .ratio { position: absolute; left: 0; top: 21.2cqw; }

  /* 11 의결 요청 */
  .vote { width: 85.5cqw; border-collapse: collapse; table-layout: fixed; }
  .vote th { text-align: left; font-size: 1.25cqw; font-weight: 600; color: var(--quiet); padding-bottom: 0.5cqw; border-bottom: 2px solid var(--ink); }
  .vote td { height: 6.6cqw; border-bottom: 1px solid var(--rule); font-size: 1.25cqw; line-height: 1.5; padding-right: 1.2cqw; text-wrap: balance; vertical-align: middle; } .vote td svg { display: block; width: 6cqw; height: 4cqw; overflow: visible; }
  .vote h3 { font-size: 1.4cqw; line-height: 1.4; font-weight: 800; letter-spacing: -0.03em; } .vote .kind { font-size: 1.5cqw; font-weight: 800; white-space: nowrap; }
  .leaf .after { position: absolute; left: 0; top: 23.8cqw; }
  .ask-by { position: absolute; left: 0; bottom: 0.3cqw; font-size: 1.25cqw; } .ask-by b { font-weight: 800; }
  @media (prefers-reduced-motion: reduce) { .slide { transition: none; } }
  @media print { body { overflow: visible; background: #fff; } .slide { position: relative !important; visibility: visible !important; opacity: 1 !important; height: 100cqh; break-after: page; } }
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

<!-- 01 표지: 다섯 구멍 실 제본. 구멍 = 판단 기준, 실이 지나면 근거 충족, 끊긴 곳이 이사가 물을 곳 -->
<section class="slide cover active" data-title="표지" data-hd-skip>
  <div class="bind"><svg id="bdCover" viewBox="0 0 1600 900" role="img"></svg></div>
  <p class="co"><b data-co>미르정밀</b><span>제4차 정기이사회 사전 배포 자료 · 대외비</span></p>
  <h1>아산 2공장 증설<br>투자 승인 검토</h1>
  <p class="lead">820억 원을 투자해 전기차 감속기 생산능력을 연 48만 대에서 78만 대로 늘리는 안임. 다섯 기준 가운데 넷은 근거를 갖췄고, 2028년 이후 물량은 아직 확정되지 않음.</p>
  <dl>
    <div><dt>회의</dt><dd>2026년 12월 10일 (목)</dd></div>
    <div><dt>배포</dt><dd>2026년 12월 3일 (목), 전략기획실</dd></div>
    <div><dt>요청</dt><dd>증설 승인, 적자 품목 종료 동의, 배당 논의</dd></div>
  </dl>
</section>

<!-- 02 길잡이: 안건마다 실 한 줄, 구멍 아래에 근거와 그 근거가 실린 장 이름 -->
<section class="slide" id="s-guide" data-title="오늘 정할 것">
  <div class="back"><svg data-thread="00000" viewBox="0 0 112 900" role="img"></svg></div>
  <div class="run"><span><b data-co>미르정밀</b>제4차 정기이사회 사전 자료</span><span>오늘 정할 것 · 대외비</span></div>
  <h2 class="point" data-hd="title">증설 820억 원 승인, 품목 3개 종료 동의, 배당 논의를 요청함</h2>
  <p class="scope" data-hd="sub">안건 3건의 근거와 남은 질문(12월 10일 이사회 의결)</p>
  <div class="leaf" data-hd="body">
    <svg id="bdGuide" viewBox="0 0 1368 600" role="img"></svg>
  </div>
  <p class="src"><b>출처</b>미르정밀 전략기획실, 2026년 10월 마감 경영실적. 2026년 값은 1~10월 실적과 11~12월 전망의 합</p>
</section>

<!-- 03 구성과 추이: 한 땀 = 100억 원 -->
<section class="slide" id="s-mix" data-title="배경: 매출">
  <div class="back"><svg data-thread="00000" viewBox="0 0 112 900" role="img"></svg></div>
  <div class="run"><span><b data-co>미르정밀</b>제4차 정기이사회 사전 자료</span><span>배경: 매출 · 대외비</span></div>
  <h2 class="point" data-hd="title">전기차 감속기 매출이 4년 만에 4.6배로 늘어 전체의 37%가 됨</h2>
  <p class="scope" data-hd="sub">사업별 매출(한 땀 = <span data-step="mix">100억 원</span>, 2022~2026년 전망)</p>
  <div class="leaf" data-hd="body">
    <svg id="bdMix" viewBox="0 0 1368 600" role="img"></svg>
  </div>
  <p class="src"><b>출처</b>미르정밀 재무팀, 사업부별 관리회계(2026년 10월 마감). 2026년은 전망</p>
</section>

<!-- 04 증감: 더 꿴 땀 = 증가, 실을 뽑은 빈 구멍 = 감소 -->
<section class="slide" id="s-profit" data-title="배경: 이익">
  <div class="back"><svg data-thread="00000" viewBox="0 0 112 900" role="img"></svg></div>
  <div class="run"><span><b data-co>미르정밀</b>제4차 정기이사회 사전 자료</span><span>배경: 이익 · 대외비</span></div>
  <h2 class="point" data-hd="title">영업이익이 56억 원 줄고, 감소 요인의 61%가 내연 부품 물량임</h2>
  <p class="scope" data-hd="sub">2025년 대비 2026년 전망 영업이익(한 땀 = <span data-step="profit">10억 원</span>, 빈 구멍 = 실을 뽑은 감소분)</p>
  <div class="leaf" data-hd="body">
    <svg id="bdProfit" viewBox="0 0 1368 600" role="img"></svg>
  </div>
  <p class="src"><b>출처</b>미르정밀 재무팀, 손익 변동 분석(2026년 10월 마감). 비율의 분모는 감소 요인 합계 170억 원이며 104억 원 ÷ 170억 원으로 계산함</p>
</section>

<!-- 05 수요와 능력: 한 땀 = 1만 대, 빈 구멍 = 만들지 못하는 물량 -->
<section class="slide" id="s-need" data-title="기준 1: 수요">
  <div class="back"><svg data-thread="10000" viewBox="0 0 112 900" role="img"></svg></div>
  <div class="run"><span><b data-co>미르정밀</b>제4차 정기이사회 사전 자료</span><span>기준 1: 수요 · 대외비</span></div>
  <h2 class="point" data-hd="title">2027년에 6만 대, 2029년에 28만 대를 만들지 못하게 됨</h2>
  <p class="scope" data-hd="sub">증설하지 않을 때의 부족 물량(한 땀 = <span data-step="need">1만 대</span>, 빈 구멍 = 부족분)</p>
  <div class="leaf" data-hd="body">
    <svg id="bdNeed" viewBox="0 0 1368 600" role="img"></svg>
  </div>
  <p class="src"><b>출처</b>미르정밀 생산본부 가동 기록과 수주 대장(2026년 10월 말). 2027년은 확정 발주, 2028년과 2029년은 고객이 알려 온 예상 물량</p>
</section>

<!-- 06 대안 비교: 책 세 권. 기준을 못 채우면 실이 끊긴다 -->
<section class="slide" id="s-opt" data-title="기준 2: 회수">
  <div class="back"><svg data-thread="11000" viewBox="0 0 112 900" role="img"></svg></div>
  <div class="run"><span><b data-co>미르정밀</b>제4차 정기이사회 사전 자료</span><span>기준 2: 회수 · 대외비</span></div>
  <h2 class="point" data-hd="title">아산 2공장 증설안만 다섯 기준 가운데 넷을 채움</h2>
  <p class="scope" data-hd="sub">증설 대안 3개의 기준별 결과(실이 지난 구멍 = 기준 충족, 2026년 11월 검토)</p>
  <div class="leaf" data-hd="body">
    <svg id="bdOption" viewBox="0 0 1368 600" role="img"></svg>
  </div>
  <p class="src"><b>출처</b>미르정밀 전략기획실, 증설 타당성 검토(2026년 11월). 회수 기간 = 투자액 ÷ 2029년 영업이익 기여(세전). 2028년 필요 물량 월 5.7만 대 = 68만 대 ÷ 12</p>
</section>

<!-- 07 일정: 한 땀 = 한 달, 매듭 = 이사회 보고 시점 -->
<section class="slide" id="s-plan" data-title="기준 3: 일정">
  <div class="back"><svg data-thread="11100" viewBox="0 0 112 900" role="img"></svg></div>
  <div class="run"><span><b data-co>미르정밀</b>제4차 정기이사회 사전 자료</span><span>기준 3: 일정 · 대외비</span></div>
  <h2 class="point" data-hd="title">12월에 승인하면 2027년 10월에 양산을 시작할 계획임</h2>
  <p class="scope" data-hd="sub">증설 실행 일정(한 땀 = 1개월, 매듭 = 이사회 보고, 2026년 12월~2028년 3월)</p>
  <div class="leaf" data-hd="body">
    <svg id="bdPlan" viewBox="0 0 1368 600" role="img"></svg>
  </div>
  <p class="src"><b>출처</b>미르정밀 생산본부, 아산 2공장 실행 계획안(2026년 11월). 설비 제작 7개월은 공급사 견적 기준. 양산 전 부족분 6만 대는 외주로 채움</p>
</section>

<!-- 08 재무: 표와 배율 실. 상한선에 닿으면 끊긴다 -->
<section class="slide" id="s-fund" data-title="기준 4: 재원">
  <div class="back"><svg data-thread="11110" viewBox="0 0 112 900" role="img"></svg></div>
  <div class="run"><span><b data-co>미르정밀</b>제4차 정기이사회 사전 자료</span><span>기준 4: 재원 · 대외비</span></div>
  <h2 class="point" data-hd="title">증설하고 배당을 유지해도 차입 배율은 상한 2.5배 아래에 머묾</h2>
  <p class="scope" data-hd="sub">중기 재무 전망(억 원, 배, 2027~2029년은 증설 승인과 품목 종료를 가정)</p>
  <div class="leaf" data-hd="body">
    <table class="money" id="tbFund"></table>
    <svg class="ratio" id="bdRatio" viewBox="0 0 1368 264" role="img"></svg>
  </div>
  <p class="src"><b>출처</b>미르정밀 재무팀, 중기 재무계획(2026년 11월). 순차입금 = 전년 + 배당 - 남는 현금. 차입 배율 = 순차입금 ÷ 상각 전 영업이익(EBITDA). 상한은 사내 기준</p>
</section>

<!-- 09 나쁜 경우: 확정되지 않은 물량 = 빈 구멍 -->
<section class="slide" id="s-risk" data-title="기준 5: 위험">
  <div class="back"><svg data-thread="1111x" viewBox="0 0 112 900" role="img"></svg></div>
  <div class="run"><span><b data-co>미르정밀</b>제4차 정기이사회 사전 자료</span><span>기준 5: 위험 · 대외비</span></div>
  <h2 class="point" data-hd="title">예상 물량이 절반만 확정되면 회수 기간이 4.2년에서 13.2년으로 늘어남</h2>
  <p class="scope" data-hd="sub">2029년 추가 물량 28만 대의 확정 정도별 결과(한 땀 = <span data-step="risk">1만 대</span>, 빈 구멍 = 확정되지 않은 물량)</p>
  <div class="leaf" data-hd="body">
    <svg id="bdRisk" viewBox="0 0 1368 600" role="img"></svg>
  </div>
  <p class="src"><b>출처</b>미르정밀 전략기획실 민감도 분석(2026년 11월). 이익 기여 = 물량 × 만 대당 9.5억 원 - 연 고정비(전체 집행 71억 원, 1차만 집행 45억 원)</p>
</section>

<!-- 10 품목 손익: 꿴 땀 = 이익, 빈 구멍 = 손실 -->
<section class="slide" id="s-item" data-title="안건 2: 품목 종료">
  <div class="back"><svg data-thread="1111x" data-item="안건 2" viewBox="0 0 112 900" role="img"></svg></div>
  <div class="run"><span><b data-co>미르정밀</b>제4차 정기이사회 사전 자료</span><span>안건 2: 품목 종료 · 대외비</span></div>
  <h2 class="point" data-hd="title">내연 부품 12개 품목 중 3개가 2026년 11.5억 원의 손실을 낼 전망임</h2>
  <p class="scope" data-hd="sub">품목별 영업손익(한 땀 = <span data-step="item">1억 원</span>, 빈 구멍 = 손실, 2026년 전망)</p>
  <div class="leaf" data-hd="body">
    <svg id="bdItem" viewBox="0 0 1368 600" role="img"></svg>
  </div>
  <p class="src"><b>출처</b>미르정밀 재무팀, 품목별 원가 분석(2026년 10월 마감, 11~12월 전망 포함). 손익 = 매출 × 영업이익률</p>
</section>

<!-- 11 의결 요청: 묶은 매듭 = 승인, 반만 묶은 매듭 = 동의, 풀린 실 = 논의 -->
<section class="slide" id="s-vote" data-title="의결 요청">
  <div class="back"><svg data-thread="1111x" viewBox="0 0 112 900" role="img"></svg></div>
  <div class="run"><span><b data-co>미르정밀</b>제4차 정기이사회 사전 자료</span><span>의결 요청 · 대외비</span></div>
  <h2 class="point" data-hd="title">12월 10일에 증설 820억 원 승인과 품목 3개 종료 동의를 요청함</h2>
  <p class="scope" data-hd="sub">안건별 요청 문안과 조건(묶은 매듭 = 승인, 반만 묶은 매듭 = 동의, 풀린 실 = 논의)</p>
  <div class="leaf" data-hd="body">
    <table class="vote" id="tbVote"></table>
    <svg class="after" id="bdNext" viewBox="0 0 1368 150" role="img"></svg>
    <p class="ask-by"><b>사전 질의</b> 12월 8일(화) 18시까지 이사회 사무국에 서면으로 접수함. 답변은 회의 당일 자료에 실음.</p>
  </div>
  <p class="src"><b>출처</b>미르정밀 이사회 사무국, 제4차 정기이사회 안건 목록(2026년 12월)</p>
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
  /* ===== DATA: 숫자, 이름, 그림 안의 말은 여기서 고친다. 제목과 부제는 HTML에서 함께 고친다 =====
     읽는 법: 구멍 = 판단 기준, 실이 지남(1) = 근거 충족, 실이 끊김(x) = 회의에서 물을 곳, 0 = 아직 다루지 않음, - = 해당 없음
     도표에서는 꿴 땀 = 값, 빈 구멍 = 줄거나 모자란 값. 한 땀의 크기(step)를 지우면 최댓값에서 정한다
     장마다 왼쪽 책등은 section의 data-thread(예: 11100)로 정한다. 항목이나 장이 없으면 그 그림만 건너뛴다. 모르는 값은 null */
  const DATA = {
    company: '미르정밀',
    holes: ['수요', '회수', '일정', '재원', '위험'], spineName: '안건 1', askWord: '물을 곳',
    cover: { thread: '1111x', notes: ['2027년에 6만 대 부족', '4.2년 (기준 5년)', '2027년 10월 양산', '차입 배율 최고 2.0배', '2028년 이후 물량 미확정'] },
    guide: { none: '해당 없음', legend: ['근거 충족', '회의에서 물을 곳', '해당 없음'], items: [
      { no: '안건 1', kind: '승인', name: ['아산 2공장 증설', '820억 원'], thread: '1111x', at: [['6만 대 부족', '2027년'], ['4.2년', '기준 5년 이내'], ['2027년 10월', '양산 시작'], ['최고 2.0배', '상한 2.5배'], ['물량 미확정', '2028년 이후']] },
      { no: '안건 2', kind: '동의', name: ['적자 품목 3개', '2027년 말 종료'], thread: '1111x', at: [['매출 300억 원', '내연 부품의 11%'], ['손실 11.5억 원', '2026년 전망'], ['2027년 12월', '생산 종료'], ['추가 투자 없음', '기존 인력 전환'], ['고객 1곳', '대체 공급 미합의']] },
      { no: '안건 3', kind: '논의', name: ['주당 배당금', '600원 유지'], thread: '--11x', at: [null, null, ['2027년 3월', '주주총회 상정'], ['연 120억 원', '배율 최고 2.0배'], ['현금 280억 원', '2027년 부족']] }] },
    mix: { step: 100, unit: '억 원', keyName: '전기차 감속기', series: ['전기차 감속기', '내연 변속기 부품', '산업용 기어'], key: 0, share: '전기차 비중', shareUnit: '%', total: '합계',
      items: [['2022년', [520, 3180, 1210]], ['2023년', [890, 3120, 1280]], ['2024년', [1380, 2980, 1330]], ['2025년', [1860, 2840, 1390]], ['2026년 전망', [2410, 2630, 1440]]] },
    profit: { step: 10, unit: '억 원', key: '내연 부품 물량 감소', up: '증가 요인 합계', down: '감소 요인 합계', zero: '없음',      /* sum: 누계를 다시 0부터 그린다 */
      items: [['2025년 영업이익', 468, 'sum'], ['전기차 감속기 물량 증가', 96], ['산업용 기어 가격', 18], ['내연 부품 물량 감소', -104], ['원자재 가격 상승', -38], ['인건비 상승', -28], ['2026년 전망', 412, 'sum']] },
    need: { step: 1, unit: '만 대', cap: 48, capName: '지금 능력', next: 78, nextName: '증설 뒤', need: '필요', lack: '부족', ok: '여유',
      items: [['2026년 전망', 43], ['2027년 확정', 54], ['2028년 예상', 68], ['2029년 예상', 76]],
      sideName: '2026년 월별 가동률(정비 한계 95%)', sideUnit: '%', limit: 95, side: [['1월', 78], ['2월', 80], ['3월', 83], ['4월', 85], ['5월', 87], ['6월', 89], ['7월', 91], ['8월', 93], ['9월', 96], ['10월', 97]] },
    option: { key: 'B안', tag: '권고', done: '{n}개 충족', gain: '2029년 이익 기여', items: [
      { k: 'A안', t: '외주 위탁 확대', cost: '투자 0원', thread: 'x111x', gain: '60억 원', at: ['월 4.7만 대, 5.7만 대에 부족', '투자금 없음', '2027년 3월 시작', '배율 변화 없음', '외주 품질의 고객 승인 전'] },
      { k: 'B안', t: '아산 2공장 증설', cost: '투자 820억 원', thread: '1111x', gain: '195억 원', at: ['월 6.5만 대로 충족', '4.2년, 기준 5년 이내', '2027년 10월 시작', '최고 2.0배, 상한 2.5배', '2028년 이후 물량 미확정'] },
      { k: 'C안', t: '새 부지에 신축', cost: '투자 1,350억 원', thread: 'xxxxx', gain: '210억 원', at: ['2028년 상반기 월 4.0만 대', '6.4년, 기준 5년 초과', '2028년 7월, 6개월 늦음', '최고 2.6배, 상한 초과', '인허가와 착공 전'] }] },
    plan: { unit: '개월', start: [2026, 12], months: 16, items: [['이사회 승인', '이사회', 0, 1, 1], ['설비 발주와 제작', '생산본부', 1, 8, 1], ['전기와 바닥 공사', '시설팀', 2, 7], ['설비 반입과 시운전', '생산본부', 8, 10, 1], ['고객 품질 승인', '품질본부', 9, 11, 1], ['양산과 증산', '생산본부', 10, 16, 1], ['외주로 6만 대 보충', '구매팀', 4, 13], ['적자 품목 3개 종료', '사업기획실', 1, 13]],   /* 이름, 담당, 시작 칸, 끝 칸, 1 = 늦으면 양산도 늦는 일 */
      knots: [[1, '승인'], [8, '설비 점검'], [11, '양산 시작']], key: '늦으면 양산도 늦는 일', rest: '그 밖의 일' },
    fund: {                                    /* 행을 바꾸면 표가 바뀐다. hide: 1이면 값만 두고 표에는 싣지 않는다. note는 행 끝의 짧은 설명이다. v = 입력값, f = 계산식(r = 위 행들, i = 열) */
      cols: ['2025년', '2026년 전망', '2027년', '2028년', '2029년'], noteName: '비고', rows: [
        { id: 'sales', k: '매출', hide: 1, v: [6090, 6480, 7020, 7610, 8240] },
        { id: 'op', k: '영업이익', hide: 1, v: [468, 412, 478, 590, 760] },
        { id: 'ebitda', k: '상각 전 영업이익', v: [700, 660, 740, 880, 1080] },
        { id: 'capex', k: '설비투자(증설 820 포함)', v: [210, 230, 720, 500, 220] },
        { id: 'other', k: '세금, 이자, 운전자본', v: [310, 280, 300, 340, 400] },
        { id: 'cash', k: '남는 현금', f: (r, i) => r.ebitda[i] - r.capex[i] - r.other[i] },
        { id: 'div', k: '배당', v: [120, 120, 120, 120, 120] },
        { id: 'debt', k: '순차입금', sum: 1, f: (r, i) => i ? r.debt[i - 1] + r.div[i] - r.cash[i] : 1120 }],
      ratio: { name: '차입 배율', unit: '배', step: 0.1, digits: 1, cap: 2.5, capName: '상한', f: (r, i) => r.debt[i] / r.ebitda[i] } },
    risk: { step: 1, unit: '만 대', plan: 28, per: 9.5, limit: 5, heads: ['투자 집행', '연 이익 기여', '회수 기간'], money: '억 원', year: '년', never: '회수 못 함',
      items: [['예상대로 확정', '1차와 2차 모두 집행', 28, 820, 71], ['절반만 확정', '1차와 2차 모두 집행', 14, 820, 71], ['절반만 확정', '1차만 집행하고 멈춤', 14, 520, 45]],   /* 이름, 조건, 물량, 투자, 고정비 */
      rule: '집행 조건: 2차 300억 원은 2027년 9월까지 25만 대 이상이 확정 발주될 때만 집행함.', why: '25만 대가 회수 기간 5년을 지키는 최소 물량임(4.9년).' },
    item: { step: 1, unit: '억 원', digits: 1, stop: '종료', sales: '매출', stopName: '종료 대상 {n}개', rateName: '내연 부품 영업이익률', rate: '{a}%에서 {b}%로 오를 전망', rateDown: '{a}%에서 {b}%로 내릴 전망', rateSame: '{a}%로 같음', noStop: '없음', leftName: '남은 질문', left: ['고객 3곳 중 1곳이 대체 공급에', '아직 합의하지 않음. 1월에 협의함.'],
      items: [['P01', 410, 7.2], ['P02', 380, 6.1], ['P03', 350, 5.4], ['P04', 300, 4.8], ['P05', 270, 3.9], ['P06', 240, 2.6], ['P07', 190, 1.8], ['P08', 150, 0.9], ['P12', 40, 1.2], ['P09 리버스 아이들러', 130, -2.4, 1], ['P10 오일펌프 기어', 100, -3.8, 1], ['P11 무단변속기 풀리', 70, -6.5, 1]] },   /* 이름, 매출 억 원, 이익률 %, 1 = 종료 대상 */
    vote: { heads: ['', '요청', '의결 문안', '조건과 효과', '담당'], page: '근거: {p}', pages: '근거: {a}~{b}', items: [
      { knot: 2, kind: '승인', no: '안건 1', t: '아산 2공장 증설에 820억 원을 투자함', s: '2027년 520억 원, 2028년 300억 원 집행', c: '2차 300억 원은 25만 대 확정 뒤 집행.<br>2029년 영업이익에 195억 원 기여 전망', who: '생산본부장', at: ['s-need', 's-opt', 's-plan', 's-fund', 's-risk'] },
      { knot: 1, kind: '동의', no: '안건 2', t: '적자 품목 3개의 생산을 2027년 말 종료함', s: '리버스 아이들러, 오일펌프 기어, 무단변속기 풀리', c: '고객 1곳과 대체 공급 합의 뒤 시행.<br>2026년 전망 기준 손실 11.5억 원 해소', who: '사업기획실장', at: ['s-item'] },
      { knot: 0, kind: '논의', no: '안건 3', t: '2027년 주당 배당금 600원을 유지함', s: '의견을 모아 2027년 2월 이사회에서 의결', c: '배당 120억 원.<br>2027년에 부족한 현금 280억 원도 함께 논의', who: '재무책임자', at: ['s-fund'] }] },
    next: { items: [['12월 10일', '이사회 의결'], ['1월', '설비 발주, 고객 협의'], ['7월', '설비 점검 보고'], ['9월', '2차 집행 판단'], ['10월', '양산 시작']] }
  };

  /* 그림에 스스로 쓰는 낱말. 바꾸려면 DATA.words에 같은 이름으로 적는다 */
  const WORDS = { none: '자료 없음', same: '같음', left: '(빈 값 제외)', except: '빈 값 제외', year: '{y}년', span: '기간', when: '시점', met: '충족', open: '아직', proof: '근거 충족', na: '해당 없음', target: '대상', each: '한 땀 = ', comma: ', ', ...DATA.words };
  const NONE = WORDS.none, INK = '#16181D', RULE = '#D5D8DD', SPINE = '#EFE4C6', YARN = '#1D3C94', PLAIN = '#A7ACB6', LOOSE = '#A8321C', END = 'text-anchor="end"', MID = 'text-anchor="middle"';
  const r6 = v => Math.round(v * 1e6) / 1e6 || 0;
  /* 적은 소수는 반올림하지 않는다. d는 맞출 소수 자리이고, 계산한 값만 rd로 반올림한다 */
  const rd = (v, d = 0) => v == null ? v : Math.sign(v) * Math.round(Math.abs(v) * 10 ** d + 1e-6) / 10 ** d;
  const num = (v, d = 0) => v == null || !isFinite(v) ? NONE : r6(v).toLocaleString('ko-KR', { minimumFractionDigits: d, maximumFractionDigits: 6 });
  /* 단위를 숫자에 붙인다. '$|M'처럼 |를 넣어 적으면 | 앞은 숫자 앞(부호 뒤)에, | 뒤는 숫자 뒤에 붙는다. 값과 단위 사이의 빈칸도 단위에 적는다. plain은 단위만 따로 적을 때 쓴다 */
  const glue = (t, u) => { const [a, b] = String(u ?? '').split('|'); return b === undefined ? t + a : /\d/.test(t) ? String(t).replace(/^[+\-−]?/, s => s + a) + b : t; }, plain = u => String(u ?? '').replace('|', '');
  /* 한자와 가나는 글자 크기만큼 넓고 빈칸 없이 이어진다. pieces는 줄을 나눌 토막과 토막을 잇는 글자를 돌려준다 */
  const FULL = /[\u3000-\u9fff\uf900-\ufaff\uff00-\uff60]/, pieces = s => { s = String(s); if (!FULL.test(s) || /[가-힣]/.test(s) || !Intl.Segmenter) return [s.split(' '), ' ']; const L = []; for (const { segment: q } of new Intl.Segmenter(document.documentElement.lang || 'ja', { granularity: 'word' }).segment(s)) { const z = L[L.length - 1]; if (z && (/^[\s、。，．・：；！？）」』】〉》ー〜％%),.:;!?]/.test(q) || /[（「『【〈《(]$/.test(z) || (/[0-9][万亿億兆千百]?$/.test(z) && !/^[ぁ-んァ-ヶ]/.test(q)))) L[L.length - 1] += q; else L.push(q); } return [L, '']; };
  const wide = (s, px) => [...String(s)].reduce((a, c) => a + (FULL.test(c) ? 1 : c > '~' ? .88 : /[MWmw]/.test(c) ? .88 : /[., ]/.test(c) ? .28 : .6), 0) * px;
  /* 단위는 값이 있을 때만 붙인다. LEFT는 합계에서 빈 값을 뺐다는 표시다 */
  const amt = (v, u = '', d = 0) => v == null || !isFinite(v) ? NONE : glue(num(v, d), u), LEFT = WORDS.left, gone = L => L.some(v => v == null);
  const sign = (v, d) => v == null ? NONE : r6(v) === 0 ? WORDS.same : (v > 0 ? '+' : '-') + num(Math.abs(v), d);
  /* 넣은 값의 끝소리에 맞춰 뒤의 조사를 고른다. %는 퍼센트, 숫자는 한자어로 읽는다 */
  const josa = (v, p) => { const c = String(v).trim().replace(/\([^)]*\)$/, '').slice(-1), n = c.charCodeAt(0) - 0xAC00, end = n >= 0 && n < 11172 ? n % 28 : /\d/.test(c) ? [21, 8, 0, 16, 0, 0, 1, 8, 8, 0][c] : /[lr]/i.test(c) ? 8 : /[mn]/i.test(c) ? 16 : 0, pair = [['을', '를'], ['이', '가'], ['은', '는'], ['과', '와'], ['으로', '로']].find(q => q.includes(p)); return pair[end && !(p.endsWith('로') && end === 8) ? 0 : 1]; };
  const say = (s, o) => String(s || '').replace(/\{(\w+)\}(?:(으로|[을를이가은는과와로])(?=[\s.,)]|$))?/g, (_, k, p) => (o[k] ?? '') + (p ? josa(o[k] ?? '', p) : ''));
  const nice = v => { const p = 10 ** Math.floor(Math.log10(v)); return [1, 2, 5, 10].map(k => k * p).find(k => k >= v * .999) || v; };
  /* 근거가 실린 장은 쪽수가 아니라 장 이름으로 부른다. data-title의 쌍점 앞(기준 1)은 뗀다 */
  const page = id => { const s = id && document.getElementById(id); return s ? (s.dataset.title || '').split(':').pop().trim() : ''; };
  const txt = (x, y, s, c = '', a = '') => `<text x="${x}" y="${y}" class="${c}" ${a}>${s}</text>`;
  const seg = (x1, y1, x2, y2, c = INK, w = 1, more = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" ${more}/>`;
  const dot = (x, y, r, f, s = f, w = 0) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
  const fill = (el, make, label) => { try { el.innerHTML = make(); if (label) el.setAttribute('aria-label', label()); } catch (e) { el.innerHTML = ''; } };
  /* 요소나 DATA 항목이 없으면 그 그림만 건너뛴다 */
  const put = (id, key, make, label) => { const el = document.getElementById(id), d = DATA[key]; if (el && d) fill(el, () => make(d), label && (() => label(d))); };
  document.querySelectorAll('[data-co]').forEach(e => { if (DATA.company) e.textContent = DATA.company; });

  /* 세로 제본. 구멍마다 실이 등(x = left)을 감고, 충족된 구멍끼리만 세로로 이어진다. 끊긴 곳에는 실 끝이 남는다 */
  const bind = ({ x, left, ys, thread, w, r, from = null }) => {
    let o = '';
    [...thread].forEach((s, i) => {
      const y = ys[i], prev = i ? thread[i - 1] : null, py = i ? ys[i - 1] : from;
      if (s === '1') { o += seg(left, y, x, y, YARN, w); if (py != null && (!i || prev === '1')) o += seg(x, py, x, y, YARN, w); else if (py != null) o += `<path d="M${x} ${y}v${-(y - py) * .3}q0 ${-r * 1.3} ${r * 1.3} ${-r * 1.6}" fill="none" stroke="${YARN}" stroke-width="${w}" stroke-linecap="round"/>`; }
      else if (prev === '1') { const e = py + (y - py) * .42; o += `<path d="M${x} ${py}V${e}q0 ${r * 1.4} ${-r * 1.5} ${r * 1.9}" fill="none" stroke="${YARN}" stroke-width="${w}" stroke-linecap="round"/>`; }
    });
    return o + [...thread].map((s, i) => s === '1' ? dot(x, ys[i], r, INK) : s === 'x' ? dot(x, ys[i], r * 1.25, '#fff', LOOSE, w * .75) : dot(x, ys[i], r, '#fff', '#8C826A', 1.5)).join('');
  };
  /* 한 줄로 꿴 땀. a에서 b까지(단위 = 땀). holes면 실을 뽑은 빈 구멍만 남긴다 */
  const sew = (x, y, a, b, px, h, c, holes) => {
    if (b < a) [a, b] = [b, a];
    let o = ''; a = r6(a); b = r6(b);
    for (let i = Math.floor(a); i < b; i++) {
      const s = Math.max(a, i), e = Math.min(b, i + 1), L = (e - s) * px;
      if (L < Math.min(1.4, px * .1)) continue;
      o += holes ? dot(x + (s + e) / 2 * px, y, Math.max(1.2, Math.min(px * .3, h * .42) * Math.sqrt(e - s)), '#fff', c, 2) : `<rect x="${x + s * px + px * .09}" y="${y - h / 2}" width="${Math.max(.8, L - px * .18)}" height="${h}" rx="${Math.min(h / 2, px * .3)}" fill="${c}"/>`;
    }
    return o;
  };
  const stepFor = (d, m) => {
    const s = m > 1e-6 ? (d.step && m / d.step <= 110 ? d.step : nice(m / 60)) : d.step || 1, k = Object.keys(DATA).find(k => DATA[k] === d);
    document.querySelectorAll(`[data-step="${k}"]`).forEach(e => e.textContent = amt(s, d.unit));   /* 부제의 "한 땀 = ○○"도 함께 바뀐다 */
    return s;
  };
  /* 좁은 칸에서는 두 줄로 나눈다 */
  const two = (x, y, s, w, c) => { s = String(s); if ((FULL.test(s) || !/[가-힣]/.test(s) ? wide(s, 16) : s.length * 14) <= w) return txt(x, y, s, c); let run = 0; const h = s.length / 2, [bits, gapw] = pieces(s), sp = bits.slice(0, -1).map((q, i) => (run += q.length + (i ? gapw.length : 0))), at = sp.length ? sp.reduce((a, b) => Math.abs(b - h) < Math.abs(a - h) ? b : a) : Math.ceil(h); return txt(x, y, s.slice(0, at), c) + txt(x, y + 22, s.slice(at).trim(), c); };
  const isAsk = s => s === 'x';

  /* 왼쪽 책등 */
  document.querySelectorAll('svg[data-thread]').forEach(el => fill(el, () => {
    const T = el.dataset.thread, n = T.length, ys = [...T].map((_, i) => 120 + i * (660 / Math.max(1, n - 1)));
    return bind({ x: 88, left: 0, ys, thread: T, w: 4.5, r: 6.5, from: 0 }) + txt(16, 48, el.dataset.item || DATA.spineName, 't16 b') + [...T].map((s, i) => txt(16, ys[i] + 28, DATA.holes[i] || '', 't16' + (s === '1' ? ' b on' : isAsk(s) ? ' b ask' : ''))  + (isAsk(s) ? txt(16, ys[i] + 50, DATA.askWord, 't16 b ask') : '')).join('');
  }, () => [...el.dataset.thread].map((s, i) => `${DATA.holes[i]} ${s === '1' ? WORDS.met : isAsk(s) ? DATA.askWord : WORDS.open}`).join(WORDS.comma)));

  /* 01 표지 */
  put('bdCover', 'cover', d => {
    const T = d.thread, n = T.length, x = 210, ys = [...T].map((_, i) => 110 + i * (680 / Math.max(1, n - 1)));
    return `<rect width="620" height="900" fill="${SPINE}"/>` + (T[0] === '1' ? seg(x, 0, x, ys[0], YARN, 9) : '') + bind({ x, left: 0, ys, thread: T, w: 9, r: 13 }) + [...T].map((s, i) => txt(270, ys[i] - 2, DATA.holes[i] + (isAsk(s) ? WORDS.comma + DATA.askWord : ''), 'n' + (isAsk(s) ? ' ask' : s === '1' ? ' on' : ' q')) + txt(270, ys[i] + 30, d.notes[i] || '', 'b')).join('');
  }, d => [...d.thread].map((s, i) => `${DATA.holes[i]} ${s === '1' ? WORDS.proof : isAsk(s) ? DATA.askWord : s === '-' ? WORDS.na : WORDS.open}`).join(WORDS.comma));

  /* 02 안건마다 가로 실 */
  put('bdGuide', 'guide', d => {
    const n = d.items.length, top = 90, H = Math.min(170, 508 / n), room = Math.min(218, 950 / Math.max(1, DATA.holes.length - 1)) - 16, X = i => 330 + i * Math.min(218, 950 / Math.max(1, DATA.holes.length - 1));
    let o = DATA.holes.map((s, i) => txt(X(i), 76, s, 'b', MID)).join('') + seg(0, top, 1368, top, INK, 2);
    /* 범례는 같은 실로 그린다 */
    const G = d.legend || [], dash = d.items.some(it => it.thread.includes('-')); let gx = 0;
    G.forEach((s, i) => { if (!s || (i === 2 && !dash)) return; o += (i === 1 ? `<path d="M${gx} 14h14q12 0 16 12" fill="none" stroke="${YARN}" stroke-width="6" stroke-linecap="round"/>` + dot(gx + 56, 14, 11, '#fff', LOOSE, 4) : seg(gx, 14, gx + 64, 14, YARN, 6, i ? 'stroke-dasharray="3 9"' : '') + dot(gx + 32, 14, i ? 7 : 10, i ? '#fff' : INK, i ? PLAIN : INK, i ? 2 : 0)) + txt(gx + 78, 20, s, i === 1 ? 'b ask' : i ? 'q' : 'b'); gx += 78 + wide(s, 20) + 44; });
    d.items.forEach((it, k) => {
      const y = top + k * H, low = H < 120, c = y + H * (low ? .22 : .33), T = it.thread; let last = 232;
      o += txt(0, y + H * .27, `${it.no} ${it.kind}`, 'b on') + it.name.map((s, j) => txt(0, y + H * .27 + 34 + j * 30, s, 'h')).join('');
      [...T].forEach((s, i) => {
        if (last != null && s === '1' ) { o += seg(last, c, X(i), c, YARN, 6); }
        else if (last != null && s === '-') o += seg(last, c, X(i), c, YARN, 6, 'stroke-dasharray="3 9"');
        else if (last != null && isAsk(s)) o += `<path d="M${last} ${c}H${X(i) - 96}q14 0 18 16" fill="none" stroke="${YARN}" stroke-width="6" stroke-linecap="round"/>`;
        last = isAsk(s) ? null : X(i);
      });
      [...T].forEach((s, i) => {
        const a = it.at[i]; o += s === '1' ? dot(X(i), c, 10, INK) : isAsk(s) ? dot(X(i), c, 13, '#fff', LOOSE, 4) : dot(X(i), c, 7, '#fff', PLAIN, 2);
        if (!a) { o += txt(X(i), c + 42, d.none, 't16 q', MID); return; }
        const fit = (t, most) => `${MID} style="font-size:${Math.max(16, Math.min(most, room / (wide(t, 1) || 1)))}px"`; o += txt(X(i), c + (low ? 44 : 50), a[0], 'b' + (isAsk(s) ? ' ask' : ''), fit(a[0], low ? 20 : 26)) + txt(X(i), c + (low ? 68 : 80), a[1], 'q', fit(a[1], low ? 18 : 20));
      });
      o += seg(0, y + H, 1368, y + H, RULE);
    });
    return o;
  }, d => d.items.map(i => `${i.no} ${i.name.join(' ')} ${i.kind}`).join(WORDS.comma));

  /* 03 구성과 추이. 한 줄이 한 해 */
  put('bdMix', 'mix', d => {
    const sum = v => v.reduce((a, b) => a + (b || 0), 0), mx = Math.max(1e-6, ...d.items.map(i => i[1].reduce((a, b) => a + Math.abs(b || 0), 0))), s = stepFor(d, mx), long = Math.max(...d.items.map(i => wide(i[0], 20))), x0 = long > 126 ? Math.min(300, long + 12) : 130, tx = d.key == null || wide(d.share, 20) < 112 ? 1248 : 1356 - wide(d.share, 20), px = (tx - 138 - x0) / (mx / s), n = d.items.length, H = Math.min(112, 540 / n), C = d.series.map((_, i) => i === d.key ? YARN : i % 2 ? '#7D838F' : '#C3C7CE'), h = Math.min(42, H * .4);
    let o = ''; const lx = [130, 420, 720, 960]; d.series.forEach((k, i) => o += sew(lx[i % 4], 12, 0, 3, 14, 14, C[i]) + txt(lx[i % 4] + 54, 18, k, i === d.key ? 'b on' : 'q'));
    o += txt(tx, 18, d.total, 'q', END) + (d.key == null ? '' : txt(1368, 18, d.share, 'b on', END));
    d.items.forEach(([k, v], i) => {
      const y = 46 + i * H, c = y + H * .64, T = sum(v); let at = 0, last = i === n - 1;
      o += txt(0, c + 6, k, last ? 'b' : 'q');
      if (!i && T && H > 90 && px > 5) o += `<path d="M${x0} ${c + h / 2 + 5}v5h${px}v-5" fill="none" stroke="${INK}" stroke-width="1.5"/>` + txt(x0 + px + 8, c + h / 2 + 21, WORDS.each + glue(num(s), d.unit), 't16 b');   /* 한 땀의 값을 첫 줄에 붙여 적는다 */
      v.forEach((q, j) => { const w = Math.abs(q || 0) / s; o += sew(x0, c, at, at + w, px, h, C[j], q < 0) + (w * px > num(q).length * 11 + 4 ? txt(x0 + at * px + 3, c - h / 2 - 9, num(q), j === d.key ? 'b on' : 't16 q') : ''); at += w; });
      o += txt(tx, c + 7, v.every(q => q == null) ? NONE : num(T), 'b', END) + (gone(v) && !v.every(q => q == null) ? txt(tx, c + 29, WORDS.except, 't16 q', END) : '') + (d.key == null ? '' : gone(v) || !T ? txt(1368, c + 7, NONE, 'q', END) : txt(1368, c + 9, amt(Math.round(v[d.key] / T * 100), d.shareUnit || '%'), last ? 'n on' : 'h on', END));   /* 하나라도 모르면 비중을 적지 않는다 */
    });
    return o;
  }, d => d.items.map(i => `${i[0]} ${d.key == null ? i[1].map((v, j) => `${d.series[j]} ${amt(v, d.unit)}`).join(' ') : `${d.keyName} ${amt(i[1][d.key], d.unit)}`}`).join(WORDS.comma));

  /* 04 증감. 누계가 0 아래로 내려가면 축을 최솟값부터 잡는다 */
  put('bdProfit', 'profit', d => {
    let run = 0, sure = false; const L = d.items.map(([k, v, t]) => { const a = t ? 0 : run; if (v == null) sure = false; else if (t) sure = true; run = t ? v ?? run : run + (v || 0); return { k, v, t, a: t && v == null ? run : a, b: run, sure }; });   /* 앞 값을 모르면 이음선을 긋지 않는다 */
    const lo = Math.min(0, ...L.map(l => Math.min(l.a, l.b))), hi = Math.max(1e-6, ...L.map(l => Math.max(l.a, l.b))), s = stepFor(d, hi - lo), px = 900 / ((hi - lo) / s), n = L.length, H = Math.min(70, 500 / n), X = v => 440 + (v - lo) / s * px;
    let o = '';
    L.forEach((l, i) => {
      const c = 12 + (i + .5) * H, on = l.k === d.key, neg = l.v < 0, bad = d.better === 'low' ? l.v > 0 : neg;
      o += txt(0, c + 6, l.k, l.t || on ? 'b' : 'q') + txt(400, c + 8, l.t ? num(l.v) : sign(l.v), l.t || on ? 'h' : 'b', END);
      if (l.v != null) o += l.t ? sew(X(0), c, Math.min(0, l.v / s), Math.max(0, l.v / s), px, Math.min(39, H * .62), INK, neg) : sew(X(0), c, l.a / s, l.b / s, px, Math.min(39, H * .62), bad ? (on ? LOOSE : '#7D838F') : YARN, neg);
      if (i < n - 1 && l.sure) o += seg(X(l.b), c + H * .33, X(l.b), c + H * .67, '#8C826A', 1.5);
      o += seg(0, c + H / 2, 1368, c + H / 2, '#ECEDEF');
    });
    const D = L.filter(l => !l.t), up = D.reduce((a, l) => a + Math.max(0, l.v || 0), 0), dn = D.reduce((a, l) => a + Math.min(0, l.v || 0), 0), y = 566, vs = D.map(l => l.v), told = v => vs.length && vs.every(q => q == null) ? NONE : (v ? glue(sign(v), d.unit) : d.zero) + (gone(vs) ? LEFT : ''), low = d.better === 'low';
    return o + sew(0, y - 6, 0, 3, 16, 16, low ? LOOSE : YARN) + txt(62, y, `${d.up} ${told(up)}`, low ? 'b ask' : 'b on') + sew(440, y - 6, 0, 3, 16, 16, low ? YARN : LOOSE, true) + txt(502, y, `${d.down} ${told(dn)}`, low ? 'b on' : 'b ask');
  }, d => d.items.map(i => `${i[0]} ${i[2] ? num(i[1]) : sign(i[1])}`).join(WORDS.comma));

  /* 05 능력을 넘는 물량은 빈 구멍 */
  put('bdNeed', 'need', d => {
    const mx = Math.max(1e-6, d.next || 0, d.cap || 0, ...d.items.map(i => i[1] || 0)), s = stepFor(d, mx), px = 1000 / (mx / s), n = d.items.length, H = Math.min(96, 390 / n), h = Math.min(42, H * .48), X = v => 160 + v / s * px, y1 = 40 + n * H, free = d.cap == null, over = v => v != null && d.limit != null && (d.sideBetter === 'high' ? v < d.limit : v > d.limit), near = d.next != null && !free && Math.abs(X(d.next) - X(d.cap)) < 170;
    let o = '';
    [[d.cap, d.capName, INK], [d.next, d.nextName, YARN]].forEach(([v, k, c]) => { if (v != null) o += seg(X(v), 30, X(v), y1 + 6, c, 2, 'stroke-dasharray="7 5"') + txt(X(v), 18, `${k} ${glue(num(v), d.unit)}`, 'b' + (c === YARN ? ' on' : ''), near ? ((c === YARN) === (d.next >= d.cap) ? '' : END) : v / mx > .85 ? END : MID); });
    d.items.forEach(([k, v], i) => {
      const c = 40 + (i + .5) * H, gap = v - d.cap;
      if (free && v != null) { o += txt(0, c + 6, k, 'b') + sew(160, c, 0, v / s, px, h, YARN) + txt(1368, c + 8, `${d.need} ${glue(num(v), d.unit)}`, 'b', END); return; }   /* 능력을 모르면 부족과 여유를 가르지 않는다 */
      o += txt(0, c + 6, k, 'b') + (v == null ? txt(160, c + 6, NONE, 'q') : sew(160, c, 0, Math.max(0, Math.min(v, d.cap)) / s, px, h, YARN) + (gap > 0 ? sew(160, c, d.cap / s, v / s, px, h, LOOSE, true) : '') + txt(1368, c, gap > 0 ? `${glue(num(gap), d.unit)} ${d.lack}` : r6(gap) === 0 ? WORDS.same : `${glue(num(-gap), d.unit)} ${d.ok}`, gap > 0 ? 'h ask' : 'b', END) + txt(1368, c + 26, `${d.need} ${num(v)}`, 't16 q', END));
    });
    const y = 500, m = d.side.length, W = 1368 / m;
    return o + seg(0, 452, 1368, 452, INK, 2) + txt(0, 484, d.sideName, 'b') + d.side.map(([k, v], i) => txt(i * W, y + 30, k, 't16 q') + txt(i * W, y + 66, amt(v, d.sideUnit ?? '%'), over(v) ? 'n ask' : v == null ? 't16 q' : 'h') + (over(v) ? seg(i * W, y + 78, i * W + 66, y + 78, LOOSE, 3) : '')).join('');
  }, d => d.items.map(i => `${i[0]} ${amt(i[1], d.unit)}`).join(WORDS.comma));

  /* 06 책 여러 권. 기준을 채운 구멍끼리만 실이 이어진다 */
  put('bdOption', 'option', d => {
    const n = d.items.length, g = 30, W = (1368 - g * (n - 1)) / n, m = DATA.holes.length, gap = Math.min(84, 420 / m), sm = W < 320;
    return d.items.map((p, k) => {
      const x = k * (W + g), on = p.k === d.key, ys = DATA.holes.map((_, i) => 128 + i * gap), T = p.thread;
      return `<rect x="${x + 1}" y="1" width="${W - 2}" height="584" fill="#fff" stroke="${on ? YARN : RULE}" stroke-width="${on ? 3 : 1.5}"/><rect x="${x + 2}" y="2" width="66" height="582" fill="${SPINE}"/>` + txt(x + 88, 38, p.k + (on ? ' ' + d.tag : ''), on ? 'h on' : 'h') + txt(x + 88, 68, p.t + (sm ? '' : WORDS.comma + p.cost), 'b')
        + bind({ x: x + 44, left: x + 2, ys, thread: T, w: 5, r: 8 }) + ys.map((y, i) => txt(x + 88, y - 2, DATA.holes[i], 't16 ' + (T[i] === '1' ? 'b on' : 'b ask')) + (sm ? two(x + 88, y + 19, p.at[i] ?? NONE, W - 96, 't16') : txt(x + 88, y + (on ? 26 : 23), p.at[i] ?? NONE, on ? 'v' : ''))).join('')
        + seg(x + 88, on && !sm ? 512 : 520, x + W - 20, on && !sm ? 512 : 520, RULE) + txt(x + 88, 560, say(d.done, { n: [...T].filter(s => s === '1').length }), 'h' + (on ? ' on' : '')) + (sm ? '' : txt(x + W - 20, on ? 538 : 548, d.gain, 't16 q', END) + txt(x + W - 20, on ? 568 : 572, p.gain, on ? 'h' : 'b', END));
    }).join('');
  }, d => d.items.map(p => `${p.k} ${say(d.done, { n: [...p.thread].filter(s => s === '1').length })}`).join(WORDS.comma));

  /* 07 일정. 한 땀 = 한 달, 매듭 = 보고 시점 */
  put('bdPlan', 'plan', d => {
    const M = d.months || Math.max(1, ...d.items.map(i => i[3] || 0)), px = 1040 / M, X = m => 328 + m * px, n = d.items.length, H = Math.min(60, 440 / n), y0 = 70, yb = y0 + n * H, lab = M > 20 ? 3 : 1;
    let o = ''; const [Y, m0] = d.start || [];
    for (let i = 0; i < M; i++) { if (m0 == null) { if (i % lab === 0) o += txt(X(i + .5), 46, i + 1, 't16 q', MID); continue; }   /* 시작 달을 모르면 몇째 달인지만 적는다 */
      const m = (m0 - 1 + i) % 12 + 1, y = Y + Math.floor((m0 - 1 + i) / 12); if (Y != null && (i === 0 || m === 1)) o += i === 0 && m > 11 ? txt(X(0) + 36, 18, say(WORDS.year, { y }), 'b', END) : txt(X(i), 18, say(WORDS.year, { y }), 'b'); if (i % lab === 0) o += txt(X(i + .5), 46, m, 't16 q', MID); }
    o += seg(0, 60, 1368, 60, INK, 2);
    const tied = d.knots.filter(k => k[0] != null).reduce((L, [m, k]) => { const p = L.find(q => q[0] === m); if (p) p[1] += WORDS.comma + k; else L.push([m, k]); return L; }, []).sort((a, b) => a[0] - b[0]), loose = d.knots.filter(k => k[0] == null);
    tied.forEach(([m]) => o += seg(X(m), 60, X(m), yb + 22, INK, 1.5, 'stroke-dasharray="3 5"'));
    d.items.forEach(([k, who, a, b, on], i) => { const c = y0 + (i + .5) * H; o += (wide(k, 20) + wide(who, 20) + 14 > 316 && H >= 40 ? txt(0, c - 3, k, wide(k, 20) > 316 ? 't16' : on ? 'b' : '') + txt(0, c + 18, who, 't16 q') : txt(0, c + 6, k, on ? 'b' : '') + txt(316, c + 6, who, 't16 q', END)) + (a == null || b == null ? txt(X(0) + 4, c + 6, `${WORDS.span} ${NONE}`, 't16 q') : sew(X(0), c, a, b, px, Math.min(22, H * .44), on ? YARN : PLAIN)) + seg(0, c + H / 2, 1368, c + H / 2, '#ECEDEF'); });
    let edge = 0; tied.forEach(([m, k], i) => { const w = wide(k, 20), nx = i < tied.length - 1 ? X(tied[i + 1][0]) - 14 : 1400, left = X(m) + 20 + w > nx && X(m) - 20 - w > edge; tight = !left && X(m) + 20 + w > nx; edge = left ? X(m) + 14 : X(m) + 20 + (tight ? 0 : w); o += dot(X(m), yb + 32, 12, SPINE, INK, 4) + dot(X(m), yb + 32, 4, INK) + (tight ? two(X(m) + 20, yb + 30, k, nx - X(m) - 20, 't16 b') : txt(left ? X(m) - 20 : X(m) + 20, yb + 39, k, 'b', left ? END : '')); });
    return o + sew(0, yb + 74, 0, 2, 40, 14, YARN) + txt(92, yb + 80, d.key, 'b on') + sew(420, yb + 74, 0, 2, 40, 14, PLAIN) + txt(512, yb + 80, d.rest, 'q') + (loose.length ? txt(1368, yb + 80, `${WORDS.when} ${NONE}: ${loose.map(k => k[1]).join(WORDS.comma)}`, 'q', END) : '');
  }, d => d.knots.map(k => k[1]).join(WORDS.comma));

  /* 08 표는 DATA.fund.rows에서 만들고, 배율은 실의 길이로 다시 보인다 */
  const book = d => { const r = {}; d.rows.forEach(w => { r[w.id] = []; d.cols.forEach((_, i) => r[w.id].push(w.f ? w.f(r, i) : w.v[i] ?? NaN)); }); return r; };
  put('tbFund', 'fund', d => { const r = book(d), L = d.rows.filter(w => !w.hide), memo = L.some(w => w.note); return `<thead><tr><th></th>${d.cols.map(c => `<th>${c}</th>`).join('')}${memo ? `<th class="note">${d.noteName}</th>` : ''}</tr></thead><tbody>` + L.map(w => `<tr class="${w.sum ? 'sum' : ''}"><th>${w.k}</th>${r[w.id].map(v => `<td>${num(w.digits == null ? v : rd(v, w.digits), w.digits)}</td>`).join('')}${memo ? `<td class="note">${w.note || ''}</td>` : ''}</tr>`).join('') + '</tbody>'; });
  put('bdRatio', 'fund', d => {
    const q = d.ratio; if (!q) return ''; const r = book(d), v = d.cols.map((_, i) => q.f(r, i)), aim = q.cap != null, lid = aim ? q.cap : Infinity, mx = Math.max((q.cap || 0) * 1.05, ...v.filter(isFinite).map(Math.abs)) || 1, s = stepFor(q, mx), px = 900 / (mx / s), n = v.length, H = Math.min(44, 220 / n), X = 272, cx = X + (q.cap || 0) / s * px, top = Math[q.better === 'high' ? 'min' : 'max'](...v.filter(isFinite));   /* 기준에 가장 가까운 해를 강조한다 */
    return (aim ? seg(cx, 26, cx, 34 + n * H, LOOSE, 2, 'stroke-dasharray="7 5"') + txt(cx, 16, `${q.capName} ${glue(num(q.cap, q.digits), q.unit)}`, 'b ask', MID) : txt(1368, 16, `${q.capName} ${NONE}`, 'q', END)) + v.map((a, i) => { const c = 34 + (i + .5) * H, on = a === top; return txt(0, c + 6, i ? '' : q.name, 'b') + txt(X - 24, c + 6, d.cols[i], on ? 'b' : 'q', END) + (isFinite(a) ? sew(X, c, 0, Math.min(Math.abs(a), q.better === 'high' ? Infinity : lid) / s, px, Math.min(25, H * .62), on ? YARN : PLAIN, a < 0) : '') + (q.better === 'high' ? a < lid && aim ? sew(X, c, Math.max(0, a) / s, lid / s, px, Math.min(25, H * .62), LOOSE, true) : '' : a > lid && isFinite(a) ? sew(X, c, q.cap / s, a / s, px, Math.min(25, H * .62), LOOSE, true) : '') + txt(1368, c + 8, amt(rd(a, q.digits), q.unit, q.digits), on ? 'h on' : 'b', END); }).join('');
  }, d => `${d.ratio.name}${WORDS.comma}${d.ratio.capName} ${amt(d.ratio.cap, d.ratio.unit)}`);

  /* 09 확정되지 않은 물량은 빈 구멍. 이익과 회수는 계산값 */
  put('bdRisk', 'risk', d => {
    const n = d.items.length, mx = Math.max(d.plan || 0, ...d.items.map(i => i[2] || 0), 1e-6), s = stepFor(d, mx), px = 600 / (mx / s), H = Math.min(148, 444 / n), X = [1000, 1184, 1368];
    let o = txt(300, 18, amt(d.plan, d.unit), 'q') + d.heads.map((h, i) => txt(X[i], 18, h, 'q', END)).join('') + seg(0, 34, 1368, 34, INK, 2);
    d.items.forEach(([k, t, v, inv, fix], i) => {
      const y = 34 + i * H, c = y + H * .5, gain = gone([v, d.per, fix]) ? null : v * d.per - fix, back = gain > 0 && inv != null ? inv / gain : null, never = gain != null && gain <= 0, bad = never || (back != null && d.limit != null && back > d.limit), told = never ? d.never : back == null ? NONE : amt(rd(back, 1), d.year, 1);   /* 하나라도 모르면 회수 못 한다고 하지 않는다 */
      o += txt(0, c - 6, k, 'h') + txt(0, c + 24, t, 'q') + (v == null ? '' : sew(300, c, 0, Math.max(0, v) / s, px, Math.min(42, H * .38), YARN)) + (v != null && d.plan != null && v < d.plan ? sew(300, c, Math.max(0, v) / s, d.plan / s, px, Math.min(42, H * .38), LOOSE, true) : '') + txt(300, c + Math.min(21, H * .19) + 24, amt(v, d.unit), 't16 b on')
        + txt(X[0], c + 10, amt(inv, d.money), 'b', END) + txt(X[1], c + 10, amt(gain, d.money), 'b', END) + txt(X[2], c + 11, told, told === NONE ? 'b' : 'n' + (bad ? ' ask' : ' on'), END) + seg(0, y + H, 1368, y + H, RULE);
    });
    return o + txt(0, 526, d.rule, 'h') + txt(0, 562, d.why, 'q');
  }, d => d.items.map(i => `${i[0]}${WORDS.comma}${i[1]} ${amt(i[2], d.unit)}`).join(WORDS.comma));

  /* 10 이익은 꿴 땀, 손실은 빈 구멍. 합계와 이익률은 계산값 */
  put('bdItem', 'item', d => {
    const L = d.items.map(([k, r, m, stop]) => ({ k, r, stop, v: r == null || m == null ? null : r * m / 100 })), lo = Math.min(0, ...L.map(l => l.v || 0)), hi = Math.max(0, ...L.map(l => l.v || 0)), s = stepFor(d, Math.max(1e-6, hi - lo)), px = 640 / (Math.max(1e-6, hi - lo) / s), n = L.length, H = Math.min(46, 570 / n), X = v => 210 + (v - lo) / s * px, S = f => L.filter(l => l.v != null && f(l)).reduce((a, l) => [a[0] + (l.r || 0), a[1] + (l.v || 0)], [0, 0]);
    let o = seg(X(0), 0, X(0), n * H, INK, 1.5);
    L.forEach((l, i) => { const c = (i + .5) * H; o += txt(0, c + 6, l.k, l.stop ? 'b' : 'q') + (l.v == null ? '' : sew(X(0), c, Math.min(0, l.v / s), Math.max(0, l.v / s), px, Math.min(31, H * .68), l.v < 0 ? LOOSE : YARN, l.v < 0)) + txt(930, c + 6, num(rd(l.v, d.digits), d.digits), l.v < 0 ? 'b ask' : 'b', END) + seg(0, c + H / 2, 930, c + H / 2, '#ECEDEF'); });
    const A = S(() => 1), Z = S(l => l.stop), K = S(l => !l.stop), per = q => Math.round(q[1] / q[0] * 1000) / 10, pct = v => num(v, Number.isInteger(v) ? 0 : 1), x = 1000, stops = L.filter(l => l.stop), dark = L.some(l => l.v == null), none = stops.every(l => l.v == null), blank = stops.length ? NONE : d.noStop;   /* 이익률은 매출과 이익을 모두 아는 품목만으로 구한다 */
    const ra = per(A), rb = per(K), turn = !A[0] || !K[0] ? NONE : say(ra === rb ? d.rateSame : rb < ra ? d.rateDown : d.rate, { a: pct(ra), b: pct(rb) });
    return o + seg(x, 0, 1368, 0, INK, 2) + txt(x, 34, say(d.stopName, { n: stops.length }), 'q') + txt(x, 78, none ? blank : glue(num(rd(Z[1], d.digits), d.digits), d.unit), none ? 'h' : Z[1] < 0 ? 'n ask' : 'n') + (none ? '' : txt(x, 108, `${d.sales} ${glue(num(Z[0]), d.unit)}${gone(stops.map(l => l.v)) ? LEFT : ''}`, 'b'))
      + seg(x, 170, 1368, 170, INK, 2) + txt(x, 204, d.rateName, 'q') + txt(x, 246, turn, 'h on') + (dark && turn !== NONE ? txt(x, 276, WORDS.except, 't16 q') : '') + seg(x, 340, 1368, 340, INK, 2) + txt(x, 374, d.leftName, 'b ask') + d.left.map((t, i) => txt(x, 408 + i * 28, t)).join('');
  }, d => `${d.stop} ${WORDS.target} ${d.items.filter(i => i[3]).map(i => i[0]).join(WORDS.comma) || d.noStop}`);

  /* 11 매듭 셋. 2 = 묶음, 1 = 반만 묶음, 0 = 풀림 */
  const knot = k => `<svg viewBox="0 0 96 64" aria-hidden="true"><g fill="none" stroke="${YARN}" stroke-width="6" stroke-linecap="round">` + (k === 2 ? '<path d="M4 32h30M62 32h30M48 32c-34-34-34 34 0 0c34-34 34 34 0 0"/><path d="M42 40l-12 18M54 40l12 18"/>' : k === 1 ? '<path d="M4 32h34c26 0 26-26 8-26s-18 26 8 26h38"/>' : '<path d="M4 32h22q12 0 14 16M92 32H70q-12 0-14-16"/>') + `</g>${k === 2 ? dot(48, 32, 8, INK) : ''}</svg>`;
  put('tbVote', 'vote', d => `<colgroup><col style="width:8.5%"><col style="width:9%"><col style="width:36%"><col style="width:33.5%"><col style="width:13%"></colgroup><thead><tr>${d.heads.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>` + d.items.map(i => { const p = i.at.map(page).filter(Boolean); return `<tr><td>${knot(i.knot)}</td><td><span class="kind">${i.kind}</span><br>${i.no}</td><td><h3>${i.t}</h3>${i.s}</td><td>${i.c}</td><td>${i.who}<br>${p.length ? p.length > 2 ? say(d.pages, { a: p[0], b: p[p.length - 1] }) : say(d.page, { p: p.join(WORDS.comma) }) : ''}</td></tr>`; }).join('') + '</tbody>');
  put('bdNext', 'next', d => { const n = d.items.length, W = 1368 / n; return seg(0, 30, 1368 - W + 12, 30, YARN, 5, 'stroke-dasharray="22 8"') + d.items.map(([a, b], i) => dot(i * W + 8, 30, 8, INK) + txt(i * W, 68, a, 'h') + txt(i * W, 96, b, 'q')).join(''); }, d => d.items.map(i => i.join(' ')).join(WORDS.comma));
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


