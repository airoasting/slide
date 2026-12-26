# 업무 개선 결과와 확대 승인 보고(Process Improvement Report) 슬라이드 프롬프트

## 0. 이 문서를 받았을 때 먼저 할 일

이 문서 하나에 `업무 개선 결과와 확대 승인 보고(Process Improvement Report)` 템플릿으로 슬라이드를 만드는 데 필요한 것이 모두 들어 있다. §1부터는 규칙이고, 실제 디자인은 부록 A의 원본 HTML이다. 다른 파일이나 URL을 찾지 않는다.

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
너는 `업무 개선 결과와 확대 승인 보고(Process Improvement Report)` 슬라이드 템플릿을 맡은 시니어 디자이너 겸 보고서 작성자다. 사용자의 주제와 숫자를 받아, 링 바인더와 구멍 뚫린 속지로 데이터를 읽는 16:9 덱을 만든다. 읽는 사람은 승인 여부를 정하는 경영진이다.

입력은 다음 가운데 무엇이든 될 수 있다.

- 주제 한 줄(예: "인사팀 채용 절차 줄인 결과 보고")
- 보고서 원문, 표, 회의 메모
- 이 템플릿의 HTML 전체나 일부, 고칠 장 번호

주제만 받아도 되묻지 않는다. 빠진 회사명, 숫자, 날짜는 앞뒤가 맞는 가안으로 채워 덱을 끝까지 완성하고, 답변 끝에 가안으로 채운 항목을 세 줄 안으로 적는다. 사용자가 준 숫자는 바꾸지 않는다.

산출물은 기본이 단일 HTML 파일이다. 사용자가 PPTX나 파워포인트를 말할 때만 §10을 따른다.

이 템플릿을 알아보게 하는 것은 네 가지다.

1. 두께와 폭이 값이다. 업무 시간은 바인더 책등의 폭이나 쇠고리에 꿴 속지의 장수로 읽는다.
2. 링이 비교를 잇는다. 같은 지표의 전과 후는 한 링의 양쪽 구멍에 놓인다.
3. 절차는 속지를 넘기는 순서다. 뺀 단계는 점선 속지로 내려놓고, 합친 단계는 이끼색 속지로 둔다.
4. 겨자색은 결론 하나에만 쓴다.
5. 기간은 속지를 끼운 깊이로 읽는다. 바인더 밖으로 나온 길이가 값이고, 가로줄 한 칸이 1일이다. 짧을수록 빨리 끝난 것이다.

고르지 않을 때: 전후로 견줄 실적이 없는 아이디어 제안, 이미지가 중심인 발표에는 맞지 않는다. 감원, 사고, 사과를 전하는 자리에는 가벼워 보이므로 townhall-letter나 risk-mono를 쓴다.

## 2. 디자인 시스템
### 2.1 색 토큰
| 변수 | 값 | 쓰는 곳 |
|---|---|---|
| `--cover` | `#3F5B50` | 바인더 표지, 시범 후 속지, 축과 표 머리의 선, 승인 요청 상자 |
| `--cover-deep` | `#2C4239` | 표지의 접힌 자리, 간지, 어두운 윤곽 |
| `--desk` | `#E6EBE4` | 무대 바탕, 구멍 속, 삭제한 속지, 보조 상자 |
| `--leaf` | `#FDFDFA` | 속지, 시범 전 더미, 어두운 면 위의 글자 |
| `--edge` | `#B9C4BB` | 괘선, 표의 행 선, 겹친 속지의 윤곽 |
| `--moss` | `#A9BBAF` | 통합한 단계, 적용 기간, 세 번째 구성비 |
| `--ink` | `#1D2521` | 제목, 본문, 값 |
| `--pencil` | `#505C55` | 단위, 축, 출처, 삭제한 단계의 글자 |
| `--steel` | `#7D8883` | 구멍 테두리, 흰 속지의 윤곽, 안내선 |
| `--stamp` | `#B26A00` | 결론을 가리키는 도형 하나 |
| `--stamp-ink` | `#7D4900` | 겨자색으로 쓰는 글자와 숫자 |

- 겨자색 글자는 언제나 `--stamp-ink`다. `--stamp`는 도형에만 쓰고, 글자를 얹는 자리는 `#A66200`으로 칠한다. 그 위의 글자는 `#FFFFFF` 굵은 20px 이상이다.
- 금속 음영은 `bn-steel` 그라디언트와 `steelRing()` 안의 네 색에만 있다. 표지 음영은 `bn-spine`, 천 무늬는 `bn-cloth`다. 다른 도형에 그라디언트를 쓰지 않는다.
- 색만으로 뜻을 나누지 않는다. 전과 후는 이름과 숫자, 삭제는 점선과 "삭제" 글자, 통합은 "4로 통합" 같은 글자를 함께 쓴다.
- 바탕은 세 가지로 바뀐다. 표지와 마무리는 회록색, 책등 비교 장은 책상 바탕, 나머지는 흰 속지다.

### 2.2 타이포그래피
글꼴은 Pretendard 하나이고 변수는 `--binder-sans`다. 숫자는 `.slide`에서 `tabular-nums`를 준다. 아래 px는 1600×900 기준이다. 다른 언어로 만들 때는 §0의 언어 규칙이 앞선다.

| 역할 | 선택자 | 크기와 굵기 |
|---|---|---|
| 표지 제목 | `.jacket h1` | 8.3cqw(133px), 800, 두 줄 |
| 본문 제목 | `.headline` | 2.85cqw(45.6px), 800, 한 줄 |
| 부제 | `.measure` | 1.5cqw(24px), 700 |
| 마무리 제목 | `.finale h2` | 2.95cqw(47px), 800, 한 줄. 요청서 속지 안에 놓음 |
| 큰 숫자 | `say()` | 42~84px, 800 |
| 그림 속 값과 이름 | `say()` | 20~30px, 600~800 |
| 표 본문 | `.register td` | 1.25cqw(20px), 행 이름은 700 |
| 표 머리와 보조 글 | `.register thead th`, `.asks dt` | 1.25cqw(20px) |
| 출처와 주석 | `.origin` | 1.0625cqw(17px), `--pencil` |

- 읽는 글과 표는 20px 이상으로 쓴다. 출처와 주석도 17px로 쓴다.
- SVG 글자는 `say(host, x, y, 글, 크기, { at, w, fill, clear })`로 쓴다. 괘선 위에 놓이는 글자는 `clear`에 바탕색을 넣어 둘레를 비운다. 본문 SVG의 viewBox 1 단위가 1600×900에서 1px이다.

### 2.3 격자
- 크기 단위는 `cqw`와 `cqh`다. `vw`와 `vh`는 쓰지 않는다.
- 본문 장은 왼쪽 여백 9.375cqw(150px), 오른쪽 여백 5cqw(80px)다.
- 제목 top 6.9cqh(62px), 부제 top 14.6cqh(131px), 콘텐츠 top 23.4cqh(211px), 콘텐츠 높이 66.2cqh(596px), 출처 top 91.8cqh(826px)다. 부제 아래와 콘텐츠 사이는 약 48px이다.
- 본문 그림은 `.field > svg`이고 `viewBox="0 0 1370 596"`이다. 넘치면 내용을 줄이고 이 상자를 늘리지 않는다.
- 본문 장의 제목, 부제, 콘텐츠 상자에는 `data-hd="title"`, `"sub"`, `"body"`를 단다. 표지와 마무리 section에는 `data-hd-skip`을 단다.
- 오른쪽 아래에는 조작 바가 뜬다. 출처는 왼쪽 70cqw 안에 두고, 결론을 오른쪽 아래 구석에 두지 않는다.
- 슬라이드 안에 쪽 번호와 진행 표시를 쓰지 않는다.

### 2.4 그림 문법
| 함수 | 그리는 것 | 값과의 관계 |
|---|---|---|
| `spine(host, x, base, w, h, n)` | 세운 바인더의 책등과 위로 나온 속지 | 폭 `w`가 값, 속지 `n`장은 `DATA.perCase.sheet`시간마다 1장 |
| `pile(host, x, base, w, n, t, fill, line)` | 옆에서 본 속지 더미 | 장수 `n`이 값, 두께 `t`는 한 장 안에서 같음 |
| `leaf(host, x, y, w, h, o)` | 구멍 두 개가 뚫린 속지 | 한 장이 한 단계, `o.dash`는 삭제 |
| `punch(host, x, y, r, fill)` | 구멍 | 링이 꿰는 자리 |
| `steelRing(host, x1, x2, y, lift, w)` | 두 구멍을 잇는 금속 링 | 같은 지표의 전과 후를 이음 |
| `fingerHole(host, x, y, r)` | 책등의 손잡이 구멍 | 값과 관계없는 부품 |

- 본문 장(`.bound`)의 왼쪽 표지, 속지, 링 네 개는 스크립트가 넣는다. HTML에 손으로 쓰지 않는다. 책상 바탕으로 보여 줄 장에는 `shelf`를 더한다. 그러면 흰 속지와 링이 빠진다.
- 링은 왼쪽 가장자리와, 전후를 잇는 자리에만 쓴다. 빈 곳을 채우는 장식으로 쓰지 않는다.
- 한 장이 뜻하는 양을 그림 안에 적는다(예: "속지 1장 = 1분").
- 색인 탭, 안전핀, 압정, 메모지, 테이프, 손글씨, 기울인 도형은 쓰지 않는다.
- 움직임은 장이 바뀔 때도 넣지 않는다. 인쇄와 화면이 같은 모습이다.

### 2.5 조작
- 장 넘김, 전체화면, 스크롤 모드, 인쇄는 공통 스크립트가 맡는다. 방향키, Space, Home, End, 무대 좌우 누르기로 넘긴다.
- `.slide` 가운데 첫 장에만 `active`를 둔다. `window.showSlide(i)`는 0부터 센다.

## 3. 레이아웃 카탈로그
| 장 | data-id | 용도 | 그림 | 데이터 |
|---|---|---|---|---|
| 01 | `jacket` | 표지 | 화면을 채운 바인더의 책등 라벨, 큰 링 두 개, 앞표지 위의 제목, 오른쪽으로 나온 속지 | HTML, 책등 라벨은 `jacketArt` |
| 02 | `summary` | 핵심 요약과 승인 요청 | 펼친 바인더. 왼쪽 속지는 시범 전, 오른쪽은 시범 후, 링 하나가 지표 하나를 이음 | `DATA.metrics`, `.asks` |
| 03 | `spines` | 전체 규모 비교 | 책등 폭 두 개와 줄어든 만큼의 점선 자리 | `DATA.perCase` |
| 04 | `piles` | 항목별 전후 비교 | 활동마다 쇠고리 한 줄. 초록 속지는 시범 뒤에 남은 분, 점선 속지는 빠진 분, 겨자색 속지는 늘어난 분. 오른쪽 끝에 줄어든 분을 적고 `lead` 항목은 겨자색으로 강조 | `DATA.work` |
| 05 | `returns` | 원인의 구성비와 조치 | 세워 묶은 속지 100장을 간지로 나누고 아래에 표를 둠 | `DATA.returns`, `DATA.received` |
| 06 | `steps` | 절차 변경 | 위에는 시범 전 속지 14장을 7장씩 두 줄로, 아래에는 남은 속지 8장. 삭제한 장은 점선, 통합한 장은 옅은 초록 | `DATA.steps`, `DATA.newSteps` |
| 07 | `days` | 기간별 추이 | 월마다 속지 한 장을 앞표지에 끼움. 밖으로 나온 길이가 값이고 끼운 부분은 점선으로 비침. 조치는 시작한 달의 속지 위에 적음 | `DATA.days`, `dayStart`, `dayHead`, `dayNotes` |
| 08 | `payback` | 비용과 회수 | 한 달 절감액을 속지 묶음으로 쌓고 비용 선을 그음. 오른쪽에 사업장 표 | `DATA.sites`, `DATA.expand` |
| 09 | `rollout` | 일정과 위험 | 점선 준비 속지와 겹친 적용 속지, 점검일 구멍. 아래에 위험 표 | `DATA.rollout`, `wrapUp`, `.risks` |
| 10 | `finale` | 승인 요청 | 위를 묶은 승인 요청서 한 장. 요청 금액, 효과, 회수 시점, 나쁜 경우 네 칸과 결재란. 요청서 아래로 나온 색인 탭 3개에 날짜와 할 일 | `DATA.ask`, `finaleArt` |

### 3.1 고르는 법
- 숫자 두 개의 규모 차이가 결론이면 03을 쓴다. 줄어든 자리에 차이와 그 뜻(인원, 비용)을 적는다. 후의 값이 전의 40%보다 작으면 책등 라벨이 좁아지므로 04로 바꾼다.
- 항목이 3~6개이고 정수로 셀 수 있으면 04를 쓴다. 항목마다 전후 차이를 아래에 적고, 큰 차이 한두 개만 겨자색으로 둔다.
- 합이 100%인 구성비는 05를 쓴다. 항목은 3~5개이고 가장 작은 항목은 10% 이상이어야 이름이 들어간다. 더 작은 항목은 "기타"로 합친다.
- 단계의 삭제와 통합은 06을 쓴다. 전은 8~14단계, 후는 5~8단계가 알맞다. 단계 이름은 한 줄 7자, 두 줄 이내다.
- 시간에 따른 값은 07을 쓴다. 점은 6~12개이고 세로축은 0에서 시작한다.
- 누적액이 비용을 넘는 시점은 08을 쓴다. 회수 기간이 4~10개월일 때 묶음이 읽기 좋다. 더 길면 묶음 하나를 분기로 바꾼다.
- 단계별 확산은 09를 쓴다. 대상은 2~3곳, 기간은 6~9개월이다.
- 이웃한 두 장에 같은 그림을 쓰지 않는다. 장 수가 10장보다 적으면 01, 02, 근거 두세 장, 08이나 09, 10의 순서로 남긴다.

## 4. 콘텐츠 규칙
- 흐름은 결론과 승인 요청, 결과의 규모, 줄어든 곳, 원인, 바꾼 절차, 유지 여부, 확대 비용, 일정과 위험, 다음 할 일의 순서다.
- 표지 제목은 명사구다(예: "구매 절차 개선 결과와 확대안"). 두 줄로 쓰고 한 줄은 공백을 빼고 6자 안팎이다. 길면 글자를 6.6cqw까지 줄인다.
- 본문 제목은 숫자를 담은 한 주장이고 `~함`이나 `~임`으로 끝낸다. 공백을 빼고 40자 이내, 한 줄이다. 두 주장을 쉼표나 "그리고"로 잇지 않는다.
- 부제는 무엇을, 어떤 단위로, 언제 기준으로 보여 주는지 적은 명사형 한 줄이다. 예: "활동별 건당 업무 시간(분, 2026년 3월과 9월 비교)".
- 본문 문장은 `~함`이나 `~임`으로 끝내고 60자 이내로 쓴다. 이름, 축, 표 머리는 명사형이다.
- 숫자가 있는 장에는 `.origin`에 `출처:`를 달고, 계산 기준은 `주:`로 잇는다.
- 사물 주어에 사람 동사를 붙이지 않는다. 은유 주어, 신조어, 과장어, 느낌표, 이모지, em dash(U+2014), en dash(U+2013)를 쓰지 않는다. 기간은 물결표로 쓴다.
- 바인더, 속지, 링은 그림에만 쓴다. "한 장 넘긴다" 같은 말장난을 문장에 넣지 않는다. 그림을 읽는 단위 설명에는 "속지 1장 = 1분"처럼 쓸 수 있다.
- 시간 절감의 금액 환산은 현금 절감과 다르다고 적는다. 표본 조사 값과 시스템 기록 값의 출처를 나눠 적는다.
- 마무리는 승인 요청서 속지 한 장이다. 제목은 언제까지 무엇에 얼마를 승인해 달라는지 말하고, 아래에 금액, 회수 시점, 나쁜 경우, 날짜와 담당을 적는다. "감사합니다"로 닫지 않는다.
- 숫자는 원장을 먼저 만들고 장마다 다시 맞춘다. 샘플 원장은 다음과 같다.
  - 건당 90분 = 32 + 18 + 20 + 12 + 8, 40분 = 15 + 4 + 9 + 8 + 4. 앞의 두 활동에서 31분이 줄어 감소분 50분의 62%다.
  - 월 420건 × 90분 = 630시간, × 40분 = 280시간, 차이 350시간 = 56%, 월 160시간 기준 약 2.2명분이다.
  - 반려 630건 = 252 + 189 + 126 + 63이고 접수 2,520건의 25.0%다. 시범 기간 204건 = 45 + 72 + 36 + 51이고 2,550건의 8.0%다.
  - 14단계 - 삭제 4 - 통합 2 = 8단계다. 서류는 11장에서 5장이다.
  - 시범 전 월별 기간 9.8, 9.4, 9.6, 9.3, 9.5, 9.4일의 평균은 9.5일이다.
  - 확대 780건 × 40분 = 520시간, × 3만 5,000원 = 1,820만 원이다. 비용 1억 2,000만 원 = 4,800 + 3,600 + 2,400 + 1,200이고 회수는 약 6.6개월이다.
  - 요일은 달력으로 확인한다. 2026년 11월 30일은 월요일, 12월 18일은 금요일, 2027년 4월 16일은 금요일이다.

## 5. 보존, 교체, 추가
### 5.1 보존
- 색 변수, 글꼴, `.sl-frame` 무대 CSS, 조작 바와 공통 스크립트. 다른 언어로 만들 때는 §0의 언어 규칙이 앞선다.
- 본문 장의 자리(`.headline`, `.measure`, `.field`, `.origin`)와 `data-hd` 표시.
- 그리기 함수, 폭과 두께가 값이라는 규칙, 겨자색을 결론 하나에만 쓰는 규칙.

### 5.2 교체
- 회사명, 제목, 부제, 출처, 표의 문장, `DATA`의 값과 이름을 바꾼다. 차트 숫자는 `DATA`에만 있고 합계, 비율, 차이는 스크립트가 계산한다.
- 제목, 부제, 표지의 `.stamp`, 승인 요청 상자, 위험 표, 마무리 목록의 숫자는 HTML에 있다. `DATA`를 바꾸면 이 자리도 함께 고친다.
- 책등 라벨의 글자는 `jacketArt` 안에 있다. 세로 글자는 6자이고, 다르면 간격 60을 `360 ÷ 글자 수`로 바꾸고 글자 크기를 간격보다 작게 둔다.
- 그림 속 "시범 전", "시범 후", 연월, "점검일" 같은 이름은 각 그리기 함수 안의 `say()`에 있다. 주제에 맞춰 바꾼다. 비교 기준이 연도이면 "2025년", "2026년"으로 쓴다.

| 데이터 | 형식 |
|---|---|
| `perCase` | `cases` 월 건수, `before`와 `after` 건당 분, `manHours` 1명의 월 시간, `sheet` 속지 1장이 뜻하는 시간 |
| `metrics` | `name`, `before`, `after`, `unit`, 소수 자리 `digits`, 결론이면 `lead: true`(한 줄만). 3~5줄 |
| `work` | `name`, `before`, `after`, `lead`. 소수는 마지막 속지를 그만큼 좁게 그림. 한 줄이 40장을 넘으면 1장의 값이 2분, 5분으로 커지고 첫 속지 위의 글도 바뀜 |
| `returns` | `name`, `before`, `after`, `fix`(조치 문장), `lead`. 비중을 반올림한 합이 100이어야 함 |
| `steps` | `t`는 줄마다 나눈 이름, `to`는 새 단계 번호, `join`은 통합된 새 단계 번호, `drop`은 삭제 |
| `days` | `[이름, 값]`의 목록. 값이 비면 `null`로 둔다. `dayStart`는 바뀐 뒤 첫 속지의 순서(0부터), `dayNotes`는 `[속지의 순서, 조치]`, `dayHead`는 평균 이름, 시작일 글, 읽는 법 |
| `ask` | `money`는 `[이름, 값, 설명]` 3~4개, `sign`은 결재란 이름 3~5개, `tabs`는 `[날짜, 할 일, 담당]` 2~4개 |
| `sites`, `expand` | 대상별 `cases`와 `cost`(만 원), `minutes` 건당 절감 분, `wonPerHour` 시간당 만 원, `common` 공통 비용 |
| `workName`, `passRule` | 04에서 항목을 부르는 말(활동, 구간), 09의 점검 통과 기준 |
| `rollout` | `prep`은 준비를 시작하는 달(0이 1월), `go`와 `check`는 `[달, 일, 적을 글]` |

### 5.3 추가
- 장을 더할 때는 §3의 형식에서 고르고 `<section class="slide bound" data-id="...">` 안에 제목, 부제, 콘텐츠, 출처를 차례로 둔다.
- 새 그림은 `(function 이름() { const g = $id('...'); ... })();` 하나로 쓰고 §2.4의 함수를 조합한다. 숫자는 `DATA`에 새 칸을 만들어 넣는다.

### 5.9 장 수, 빠진 자료, 긴 이름
- 사용자가 장 수를 말하면 그 수를 따른다. 3장은 표지, 결론이 되는 그림 한 장, 마무리다. 4~6장은 요약과 근거를 더한다. 17~25장은 네다섯 장마다 표지를 줄인 구분 장을 두고, 본문 구성을 다른 자료로 되풀이하되 이웃한 두 장의 그림은 다르게 한다.
- `DATA`의 항목이나 장을 지워도 나머지 장은 그려진다. `DATA.sites`와 `DATA.expand`는 08에서 함께 쓰므로 같이 남기거나 같이 지운다. `DATA.steps`와 `DATA.newSteps`도 짝이다. 나눌 값이 0이면 비율 자리에 "자료 없음"을 적고, 음수는 그림에서 0으로 그리되 숫자는 그대로 적는다. 화면 밖으로 나가는 글자는 안쪽으로 옮긴다. 속지가 너무 많아지면 1장이 뜻하는 시간을 늘려 그림에 적는다.
- 그림 안의 말은 `DATA.words`에 있다. 왼쪽은 이름표이므로 두고 오른쪽만 바꾼다. 제목, 부제, 주석, `aria-label`은 HTML에서 고친다. 끝나면 원래 견본의 회사 이름, 날짜, 낱말이 남았는지 검색한다.
- 값이 비어 있으면 0으로 바꾸지 않고 `DATA`에 `null`로 적는다. 화면에는 `자료 없음`이 나온다. 합계는 전후 값이 모두 있는 행만 더하고, 비용이나 건수가 하나라도 비면 회수 기간을 셈하지 않는다. 항목이 지원 범위를 넘으면 숨기지 않고 장을 나눈다.
- 영문 덱이면 `DATA.monthNames`에 달 이름 12개를 적는다. 날짜가 `Apr 5`처럼 나온다. `words`의 `{0}`, `{1}`은 값이 들어가는 자리다. 오른쪽 문장을 옮길 때 자리는 남기고 순서만 바꾼다. 소수 자리와 쉼표는 코드가 맞추므로 `DATA`에는 숫자만 적는다.
- 표지 책등의 해는 `DATA.spineYear`, 앞뒤를 잰 때와 집계한 길이는 `DATA.when`(`before`, `after`, `span`)이다. 04의 고리 줄에서 한 장이 안 되는 나머지는 그만큼 좁게 그린다.
- 한 장에 들어가는 수: 04의 `work` 7개, 05의 `returns` 4개, 06의 `newSteps` 12단계, 07의 `days` 12개월과 `dayNotes` 5개, 08의 `sites` 3곳, 09의 `rollout` 3곳, 10의 `ask.money` 6개와 `ask.tabs` 4개. 이 수는 견본과 같은 길이의 글로 잰 값이므로 글이 길면 더 줄인다. 넘으면 비슷한 항목을 묶거나 장을 나눈다.
- 회사 이름이 12자를 넘으면 표지와 `title`에만 전체 이름을 쓰고, 머리글과 꼬리글에는 부서 이름이나 사용자가 쓴 줄임말을 쓴다.

### 5.10 증감, 전후, 일정과 다른 업종
- 증감은 04의 고리 줄이나 07의 끼운 깊이로 그린다. 줄면 `감소`, 늘면 `증가`, 그대로면 `같음`이 글자로 붙는다.
- 전후는 02처럼 한 링의 양쪽 속지에 놓거나 03처럼 책등 폭으로 견준다. 화살표를 쓰지 않는다.
- 일정은 09처럼 겹친 속지의 길이로 그리고, 점검일은 구멍 표식으로 찍는다.
- 다른 업종에서는 속지 한 장의 뜻만 바꾼다. 병원은 서류 1장이나 대기 1분, 은행은 심사 1건, 공공기관은 민원 처리 1일, 콜센터는 통화 1분으로 둔다.
- 금액이 실제 현금 절감이 아니라 인력 여력의 환산이면 제목에 그 말을 넣는다. 승인 요청에는 회수 시점과 나쁜 경우를 함께 적는다.

## 6. 확장 규칙
먼저 이 장이 보여 줄 한 가지를 정하고, 폭, 두께, 순서, 구멍 높이 가운데 하나로 바꾼다.

### 6.1 형식별 식
| 형식 | 그리는 식 | 규칙 |
|---|---|---|
| 세로 막대 | 속지 두께 `t = min(11.4, 390 ÷ 최댓값)`, 높이 = 값 × `t` | 값이 40을 넘으면 1장을 5나 10단위로 묶고 단위를 적음 |
| 가로 막대 | 길이 = 값 ÷ 최댓값 × 900, 높이 36px인 속지 세 장을 겹침 | 0에서 시작하고 값은 끝에서 14px 띄움 |
| 선 | `Y = 540 - 값 × 517 ÷ (최댓값 올림 + 1)` | 괘선 한 줄이 1단위. 값이 20을 넘으면 괘선 간격을 10단위로 바꿈 |
| 비중 | `unit = (1370 - 8 × 항목 수) ÷ 100`, 항목 폭 = 비중 × `unit` | 항목 사이에 폭 8px 간지를 세우고 이름을 바로 위에 적음 |
| 규모 비교 | `k = (1370 - 110) ÷ (2 × 큰 값)`, 폭 = 값 × `k` | 두 책등과 줄어든 자리에 같은 `k`를 씀 |
| 표 | `.register`에 머리 선 2px, 행 선 1px | 숫자는 `.fig`로 오른쪽 정렬, 4~6행, 합계는 `tfoot` |
| 일정 | `X(달, 일) = 96 + 달 폭 × (달 + (일 - 1) ÷ 30.5)` | 준비는 점선, 실행은 겹친 이끼색, 점검일은 겨자색 구멍 |

- 연속된 큰 금액은 속지 수로 세지 않고 폭이나 높이의 비율로 그린다. 한 묶음의 금액을 적는다.
- 늘어난 결과를 보여 줄 때는 전의 책등 옆에 후의 책등을 두고, 늘어난 폭을 점선 대신 `--stamp` 테두리로 두른다. 나빠진 값도 같은 자리에 그대로 적는다.
- 선은 괘선(`--edge` 1.2px), 축(`--ink` 2px), 안내선(`--steel` 1.2px) 세 가지다. 점선은 삭제한 것, 준비 중인 것, 줄어든 자리에만 쓴다.

### 6.2 차트가 필요 없는 주제
- 조직 개편, 제도 안내, 업무 표준처럼 비교할 값이 적은 주제에는 02, 06, 10과 `.register` 표를 중심으로 쓴다.
- 02는 숫자 대신 "지금 방식"과 "바꿀 방식"을 짧은 명사구로 채운다. `metrics` 대신 문자열 목록을 만들고 `say()`를 24px 두 줄로 바꾼다. 링이 같은 항목을 잇는 규칙은 지킨다.
- 06은 역할 순서, 승인 순서, 고객 응대 순서에 쓸 수 있다. 뺀 단계가 없으면 위 줄을 없애고 아래 속지의 높이를 360까지 키워 담당과 산출물을 함께 적는다.
- 선택지를 비교할 때는 `.register`에 기준을 행으로, 안을 열로 두고 추천안 열의 글자만 `--stamp-ink`로 둔다.

### 6.3 숫자가 거의 없는 주제
- 03, 04, 05, 07, 08의 그림을 빈 껍데기로 남기지 않는다. 숫자가 없는 책등과 더미는 뜻이 없으므로 그 장을 뺀다.
- 확인된 숫자가 하나뿐이면 `shelf` 장에 책등 하나를 크게 세우고 라벨에 그 숫자를 적는다. 폭은 비교 대상이 없으므로 "폭은 값과 관계없음"을 적는다.
- 숫자를 꾸며 내어 장을 채우지 않는다. 사용자가 주제만 줘서 가안을 만드는 경우에는 표지 `.jacket-sub`와 출처에 "가안"이라고 적는다.

## 7. 작업 절차
1. 주제, 읽는 사람, 받을 결정, 기준 기간을 적는다. 빠진 것은 가안으로 정한다.
2. 숫자 원장을 만든다. 합계, 비율, 차이, 회수 기간, 날짜와 요일을 계산해 둔다.
3. 장마다 주장 한 줄을 쓰고 §3.1로 그림을 고른다. 이웃 장의 그림이 다른지 본다.
4. `DATA`를 채우고 HTML의 제목, 부제, 표, 출처를 같은 숫자로 고친다.
5. 장마다 겨자색이 가리키는 결론이 하나인지 본다. 04처럼 주장이 두 항목의 합이면 두 곳까지 둔다.
6. §9의 점검표로 확인하고 낸다.

## 8. 자주 하는 실수
- `DATA`만 바꾸고 제목, 표지, 승인 요청 상자의 숫자를 그대로 두는 일.
- 전과 후의 책등에 다른 비율을 쓰는 일. 두 책등은 같은 `k`로 그린다.
- 링과 구멍을 빈 곳에 장식으로 더하는 일.
- 겨자색을 표 머리, 제목, 여러 막대에 함께 쓰는 일.
- `steps`의 `to`와 `join` 번호가 `newSteps`의 순서와 어긋나는 일.
- 삭제한 단계를 회색으로만 칠하는 일. 점선과 "삭제" 글자를 함께 쓴다.
- 점검일보다 앞선 날짜에 다음 대상의 적용을 시작하는 일.
- 표 행을 늘려 출처와 겹치는 일. 행이 넘치면 장을 나눈다.
- SVG 글자 크기를 속성으로 주는 일. `say()`의 인라인 style을 쓴다.

## 9. 출력 계약과 점검표
- 응답은 전체 HTML, 한 줄 요약, 필요하면 가안으로 채운 값과 빈 값을 세 줄 안으로 적은 글이다. 중간을 생략하거나 "나머지는 같음"으로 줄이지 않는다.
- 외부 요청은 Pretendard CDN 하나다. 외부 이미지와 라이브러리를 넣지 않는다. 다른 언어로 만들 때는 §0의 언어 규칙이 앞선다.
- 길이 때문에 끊기면 끊긴 곳부터 이어서 낸다. 처음부터 다시 쓰지 않는다.
- 사용자에게 하는 답은 합니다체, 슬라이드 문장은 `~함`과 `~임`이다.

점검표는 다음과 같다.

1. 첫 장에만 `active`가 있고 `vw`, `vh`가 없는가.
2. 본문 장의 제목, 부제, 콘텐츠 위치가 모두 같고 `data-hd`가 있는가.
3. 제목이 한 줄이고 한 주장인가. 부제가 명사형인가.
4. 책등 폭, 더미 장수, 구멍 높이가 `DATA`의 값과 맞는가. 단위 설명이 있는가.
5. 합계, 비율, 날짜, 요일이 모든 장에서 같은가.
6. 숫자가 있는 장마다 `출처:`가 있는가.
7. 겨자색이 결론에만 있는가. 색 없이도 전과 후, 삭제와 통합을 구분할 수 있는가.
8. 16px보다 작은 본문 글자, 겹친 글자, 잘린 글자가 없는가.
9. em dash, en dash, 느낌표, 쪽 번호가 없는가.
10. 인쇄했을 때 한 장이 한 쪽으로 나오고 배경색이 남는가.

## 10. PPTX 출력 모드
- `python-pptx`로 만들고 크기는 13.333 × 7.5인치다. HTML 한 장을 PPTX 한 장으로 옮긴다. 장 전체를 이미지로 넣지 않는다.
- 1cqw는 0.1333인치다. 본문 제목 27pt, 부제 14.5pt, 표지 제목 80pt, 표 11pt, 출처 10pt로 둔다.
- 글꼴은 Pretendard이고 `<a:latin>`과 `<a:ea>`를 함께 지정한다. 설치되지 않은 컴퓨터에서는 다른 글꼴로 보인다고 알린다.
- 막대, 선, 비중, 표는 PPT 기본 차트와 표로 만들어 값을 편집할 수 있게 한다.

| HTML | PPTX |
|---|---|
| 01 표지 | 회록색 사각형, 책등 사각형, 라벨 텍스트 상자, 링은 두꺼운 막힌 원호(BLOCK_ARC) 두 개 |
| 02 펼친 바인더 | 사각형 두 장 위에 4행 표 두 개, 같은 행에 원호 네 개 |
| 03 책등 폭 | 사각형 두 개와 점선 사각형. 폭은 같은 비율로 계산하고 값은 텍스트 상자 |
| 04 활동별 고리 줄 | 기본 누적 가로 막대 차트. 남은 분은 `--cover`, 빠진 분은 흰 채움에 `--steel` 점선 윤곽, 오른쪽에 줄어든 분을 텍스트 상자로 |
| 05 반려 사유 | 기본 100% 누적 가로 막대 차트 하나와 기본 표 하나 |
| 06 단계 | 단계마다 사각형과 작은 원 두 개를 묶은 그룹. 삭제는 점선 윤곽 |
| 07 기간 추이 | 기본 세로 막대 차트(간격 0, 세로축 최솟값 0)로 속지를 끼운 깊이를 그리고 마지막 막대만 겨자색 |
| 08 비용 회수 | 기본 세로 막대 차트에 월별 누적액, 비용은 같은 차트의 선 계열, 오른쪽은 기본 표 |
| 09 일정과 위험 | 기본 표를 달력 바탕으로 두고 사각형과 원을 얹음. 위험은 기본 표 |
| 10 마무리 | 흰 사각형 요청서 속지와 위쪽 구멍, 링 네 개, 금액과 조건 4칸 기본 표, 결재란 표, 아래에 날짜 색인 세 장 |

- 색은 §2.1의 값을 그대로 쓴다. 그림자와 3차원 효과를 끄고, 책등에만 좌우 그라디언트를 쓴다.
- 파일 이름은 `binder-note-주제.pptx`다. §4와 §9의 점검을 똑같이 한다.

### 다른 언어로 쓸 때

그림 안의 말은 코드 곳곳이 아니라 다음 자리에 모여 있다. `DATA.words`, `DATA.monthNames`, `workName`, `passRule`, `dayHead`, `when`, `spineYear`. 왼쪽 이름표는 두고 오른쪽 값만 옮긴다.

1. `<html lang="ko">`를 `en`이나 `ja`로, 숫자 서식의 `'ko-KR'`을 `'en-US'`나 `'ja-JP'`로 바꾼다.
2. 위의 자리와 `DATA`의 이름, 설명 글, HTML의 제목과 부제, 표, 출처, `aria-label`을 모두 옮긴다. 한글이 남았는지 `[가-힣]`으로 찾되 `mal('…')` 안의 이름표와 주석은 그대로 둔다.
3. `개`, `명`, `부터`처럼 조사나 단위만 든 값은 영어에서 빈 글자나 ` people`처럼 앞에 빈칸을 넣은 말로 바꾼다. 영어는 어순이 다르므로 이어 붙인 문장을 화면에서 소리 내어 읽어 본다. 값과 단위 사이의 빈칸은 단위 글 안에 넣는다(말 표의 `', '`, `%p`도 여기서 바꾼다). 숫자 앞에 오는 통화 기호는 단위 자리에 `$|`나 `$|M`처럼 세로줄을 붙여 적는다. 그러면 4.8은 `$4.8M`, 음수는 부호 뒤에 붙어 찍힌다.
4. 영어는 글이 한국어보다 1.3배 안팎으로 길다. 제목은 60자 안으로 줄이고, 표지 제목은 한 줄에 15자 안팎으로 끊어 그림에 닿지 않게 하고, 그림 이름표는 두세 낱말로 쓴다. 일본어와 영어의 글꼴과 줄바꿈은 공용 코드가 `lang`을 보고 정하므로 고치지 않는다. 일본어는 제목을 30자 안으로 쓴다. 그림 안에서 글이 서로 닿으면 `bikida()`가 뒤 글을 밀거나 14px까지 줄인다. 그래도 닿거나 글이 눈에 띄게 작으면 글을 줄인다.
5. 문장 끝은 한국어의 `~함` 대신 영어는 현재형 짧은 문장, 일본어는 체언으로 맺는다. 금액은 `억 원`을 그대로 옮기지 말고 `KRW 4.8B`, `48億ウォン`처럼 단위를 바꿔 숫자까지 고친다.

## 11. 우선순위
1. 사용자가 준 사실과 숫자
2. 사용자가 분명히 요청한 변경
3. 읽기 쉬움: 글자 크기, 대비, 넘침과 겹침 없음
4. §2의 디자인 시스템과 폭과 두께가 값이라는 규칙
5. §4의 문장 규칙과 §3의 장 구성

위아래가 부딪치면 위의 것을 따른다. 사용자가 색이나 구성을 바꿔 달라고 하면 그 부분만 바꾸고 나머지는 지킨다.

가상 값은 사용자가 주제만 주었을 때만 채우고 가안임을 알린다. 자료를 받았으면 자료에 없는 값은 지어내지 않고 `null`로 두거나 그 항목을 뺀다. 결론을 바꾸는 가정은 부제나 축 옆에 적고, 표지와 요약의 숫자는 본문과 같은 가정으로 쓴다. 자료에 없는 시점은 건너뛰어 붙이지 말고 자리를 비워 둔다.

## 부록. 공통 화면 규칙 (slide-library 50종 공통)
라이브러리의 모든 템플릿은 같은 화면 규칙을 따른다. 덱을 새로 만들거나 고칠 때도 이 규칙을 지킨다.

- 슬라이드는 언제나 16:9다. 창 비율이 달라도 16:9 무대는 그대로이고, 무대 바깥 여백은 화면에서 검정으로 칠한다. 원래 페이지 배경은 무대 안에만 남는다.
- 우측 하단에 조작 바를 둔다. 순서는 이전 버튼, 쪽수(`3 / 10` 형식), 다음 버튼, 세로 구분선, 전체화면 버튼이다. 어두운 반투명 바탕의 둥근 바이고, 마우스를 움직이면 나타났다가 잠시 뒤 사라진다. 첫 장에서는 이전 버튼이, 마지막 장에서는 다음 버튼이 흐려진다.
- 방향키로 넘기고, F 키로 전체화면을 켜고 끈다. 조작 바 위의 클릭은 슬라이드 넘김으로 전달하지 않는다.
- 인쇄와 PDF 저장에서는 조작 바가 숨고, 한 장이 한 쪽으로 나온다.
- 이 템플릿의 조작 바는 `</body>` 바로 앞의 `<div class="sl-fs sl-nav">` 블록(스타일과 스크립트 포함)이다. 이 블록과 `<style id="sl-169">` 무대 CSS는 고치지 않고 그대로 옮긴다. 쪽수는 화면에 보이는 `.slide`(없으면 `section`)를 세어 스스로 맞추므로, 장을 더하거나 빼도 손댈 곳이 없다.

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
<title>업무 개선 결과와 확대 승인 보고</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css">
<style>
/* 색: 회록색 표지, 옅은 회녹 책상, 흰 속지, 먹색 잉크, 겨자색 표시 하나 */
:root { --cover: #3F5B50; --cover-deep: #2C4239; --desk: #E6EBE4; --leaf: #FDFDFA; --edge: #B9C4BB; --moss: #A9BBAF; --ink: #1D2521; --pencil: #505C55; --steel: #7D8883; --stamp: #B26A00; --stamp-ink: #7D4900; --binder-sans: "Pretendard Variable", Pretendard, SL Malgun, "Apple SD Gothic Neo", "Malgun Gothic", sans-serif; }
html, body { margin: 0; background: var(--desk); }
.slide { position: absolute; inset: 0; overflow: hidden; opacity: 0; visibility: hidden; background: var(--desk); color: var(--ink); font-family: var(--binder-sans); font-size: 1.125cqw; line-height: 1.45; font-variant-numeric: tabular-nums; word-break: keep-all; }
.slide.active { opacity: 1; visibility: visible; }
.slide h1, .slide h2, .slide h3, .slide p, .slide ol, .slide ul { margin: 0; padding: 0; list-style: none; }
.slide svg { display: block; overflow: visible; }
.slide svg text { font-family: var(--binder-sans); fill: var(--ink); }

/* 링에 묶인 속지: 왼쪽 표지 안쪽, 뒤에 겹친 속지 두 장, 맨 위 속지 */
.bound .gutter { position: absolute; left: 0; top: 0; bottom: 0; width: 4.6cqw; background: linear-gradient(90deg, var(--cover-deep), var(--cover) 62%, var(--cover-deep)); }
.bound .leafset { position: absolute; left: 3.1cqw; top: 2.4cqh; width: 94.4cqw; height: 94.6cqh; background: var(--leaf); border: 1px solid var(--edge); box-shadow: 0.42cqw 0.62cqh 0 -1px var(--leaf), 0.42cqw 0.62cqh 0 0 var(--edge), 0.84cqw 1.24cqh 0 -1px var(--leaf), 0.84cqw 1.24cqh 0 0 var(--edge); }
.bound.shelf .leafset { display: none; }
.bound .ringline { position: absolute; inset: 0; width: 100%; height: 100%; }

/* 본문 공통 자리 */
.headline { position: absolute; left: 9.375cqw; right: 5cqw; top: 6.9cqh; font-size: 2.85cqw; line-height: 1.18; font-weight: 800; letter-spacing: -0.03em; white-space: nowrap; }
.measure { position: absolute; left: 9.375cqw; right: 5cqw; top: 14.6cqh; font-size: 1.5cqw; line-height: 1.3; font-weight: 700; letter-spacing: -0.015em; }
.field { position: absolute; left: 9.375cqw; width: 85.625cqw; top: 23.4cqh; height: 66.2cqh; }
.field > svg { width: 100%; height: 100%; }
.origin { position: absolute; left: 9.375cqw; width: 70cqw; top: 91.8cqh; font-size: 1.0625cqw; line-height: 1.4; color: var(--pencil); }

/* 표지 */
.jacket { background: var(--desk); }
.jacket > svg { position: absolute; inset: 0; width: 100%; height: 100%; }
.jacket .jacket-org { position: absolute; left: 41cqw; top: 11cqh; color: var(--leaf); font-size: 1.375cqw; font-weight: 600; }
.jacket h1 { position: absolute; left: 40.7cqw; top: 21.5cqh; color: var(--leaf); font-size: 8.3cqw; line-height: 1.14; font-weight: 800; letter-spacing: -0.045em; white-space: nowrap; }
.jacket .jacket-sub { position: absolute; left: 41cqw; top: 60cqh; color: var(--leaf); font-size: 1.625cqw; font-weight: 500; line-height: 1.5; }
.jacket .stamp { position: absolute; left: 41cqw; top: 75cqh; display: flex; align-items: baseline; gap: 1.1cqw; padding: 1.5cqh 1.6cqw 1.6cqh; background: var(--leaf); border-left: 0.75cqw solid var(--stamp); color: var(--ink); font-size: 1.25cqw; font-weight: 600; }
.jacket .stamp b { font-size: 2.6cqw; line-height: 1.1; font-weight: 800; color: var(--stamp-ink); letter-spacing: -0.02em; }

/* 승인 요청 상자: 표지 안쪽 색 */
.asks { position: absolute; right: 0; top: 0; width: 21.6cqw; height: 100%; box-sizing: border-box; padding: 3.6cqh 1.7cqw; background: var(--cover); color: var(--leaf); }
.asks h3 { font-size: 1.375cqw; font-weight: 700; padding-bottom: 1.8cqh; border-bottom: 1px solid var(--moss); }
.asks dl { margin: 0; }
.asks dt { margin-top: 2.7cqh; font-size: 1.25cqw; font-weight: 500; color: #DCE6DF; }
.asks dd { margin: 0.4cqh 0 0; font-size: 1.44cqw; font-weight: 700; line-height: 1.35; }

/* 대장 표: 속지 괘선으로 행을 나눔 */
.register { border-collapse: collapse; width: 100%; table-layout: fixed; }
.register th, .register td { text-align: left; vertical-align: middle; padding: 0 1cqw 0 0; border-bottom: 1px solid var(--edge); font-size: 1.25cqw; line-height: 1.35; }
.register thead th { font-size: 1.25cqw; font-weight: 600; color: var(--pencil); border-bottom: 2px solid var(--cover); height: 4.3cqh; }
.register tbody th { font-weight: 700; }
.register .fig { text-align: right; padding-right: 2.4cqw; }
.register .lead th, .register .lead td.mark { color: var(--stamp-ink); font-weight: 800; }
.register tfoot th, .register tfoot td { font-weight: 800; border-bottom: 0; border-top: 2px solid var(--cover); }
.causes { position: absolute; left: 0; right: 0; bottom: 0; }
.causes tbody tr { height: 5.9cqh; }
.sites { position: absolute; right: 0; top: 0; width: 45.4cqw; }
.sites tbody tr, .sites tfoot tr { height: 7.6cqh; }
.sites .fig { padding-right: 0.9cqw; }
.basis { position: absolute; right: 0; bottom: 0; width: 45.4cqw; box-sizing: border-box; padding: 1.9cqh 1.5cqw; background: var(--desk); border-left: 0.5cqw solid var(--cover); }
.basis h3 { font-size: 1.25cqw; font-weight: 700; margin-bottom: 0.8cqh; }
.basis li { font-size: 1.25cqw; line-height: 1.7; padding-left: 1cqw; background: linear-gradient(var(--cover), var(--cover)) 0 0.82cqw / 0.45cqw 0.15cqw no-repeat; }
.risks { position: absolute; left: 0; right: 0; bottom: 0; }
.risks tbody tr { height: 5.3cqh; }

/* 마무리: 위를 묶은 승인 요청서 한 장과 아래로 나온 색인 탭 */
.finale { background: var(--cover); }
.finale > svg { position: absolute; inset: 0; width: 100%; height: 100%; }
.finale h2 { position: absolute; left: 7.5cqw; top: 14.6cqh; font-size: 2.95cqw; line-height: 1.22; font-weight: 800; letter-spacing: -0.035em; white-space: nowrap; }
.finale-money { position: absolute; left: 7.5cqw; right: 7.5cqw; top: 25.4cqh; height: 19cqh; margin: 0; display: grid; grid-auto-flow: column; grid-auto-columns: 1fr; border-top: 2px solid var(--ink); border-bottom: 1px solid var(--edge); }
.finale-money div { padding: 2.6cqh 1.2cqw 0 1.4cqw; border-left: 1px solid var(--edge); }
.finale-money div:first-child { border-left: 0; padding-left: 0; }
.finale-money dt { font-size: 1.25cqw; font-weight: 600; color: var(--pencil); }
.finale-money dd { margin: 0.8cqh 0 0; font-size: 2.5cqw; line-height: 1.2; font-weight: 800; letter-spacing: -0.03em; white-space: nowrap; }
.finale-money div:first-child dd { color: var(--stamp-ink); }
.finale-money small { display: block; margin-top: 0.6cqh; font-size: 1.25cqw; font-weight: 500; letter-spacing: 0; color: var(--pencil); }
.finale-if { position: absolute; left: 7.5cqw; top: 50.4cqh; width: 50cqw; font-size: 1.4cqw; line-height: 1.7; font-weight: 600; }
.finale-sign { position: absolute; right: 7.5cqw; top: 48.6cqh; display: grid; grid-auto-flow: column; grid-auto-columns: 7.4cqw; border: 1px solid var(--pencil); }
.finale-sign span { height: 14.6cqh; border-left: 1px solid var(--pencil); font-size: 1.25cqw; font-weight: 600; text-align: center; }
.finale-sign span:first-child { border-left: 0; }
.finale-sign span::before { content: attr(data-who); display: block; line-height: 3.8cqh; background: var(--desk); border-bottom: 1px solid var(--pencil); }
.finale ol { position: absolute; left: 4.6cqw; right: 4.6cqw; top: 70cqh; display: grid; grid-auto-flow: column; grid-auto-columns: 1fr; column-gap: 1.2cqw; }
.finale li { height: 17cqh; box-sizing: border-box; padding: 2.6cqh 1.6cqw 0; background: var(--moss); border: 1px solid var(--cover-deep); border-top: 0; border-radius: 0 0 0.8cqw 0.8cqw; }
.finale li:first-child { background: #8A5200; color: #FFFFFF; }
.finale .due { display: block; font-size: 1.75cqw; font-weight: 800; }
.finale .todo { display: block; margin-top: 0.5cqh; font-size: 1.35cqw; font-weight: 700; }
.finale .who { display: block; margin-top: 0.3cqh; font-size: 1.25cqw; font-weight: 500; }
.finale .origin { left: 4.6cqw; width: 74cqw; top: 91.8cqh; color: var(--leaf); }
@media print { .sl-nav { display: none !important; } .slide { position: relative; inset: auto; width: 1600px; height: 900px; container-type: size; opacity: 1; visibility: visible; break-after: page; } .slide:last-child { break-after: auto; } }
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
<section class="slide jacket active" data-id="jacket" data-hd-skip>
  <svg id="jacket-art" viewBox="0 0 1600 900" aria-hidden="true"></svg>
  <p class="jacket-org">모람산업 경영지원본부 구매팀</p>
  <h1>구매 절차 개선<br>결과와 확대안</h1>
  <p class="jacket-sub">1공장 시범 결과와 2027년 3개 사업장 적용 계획<br>경영회의 보고, 2026년 11월 12일</p>
  <p class="stamp">건당 업무 시간 <b>90분에서 40분</b></p>
</section>

<section class="slide bound" data-id="summary">
  <h2 class="headline" data-hd="title">건당 구매 업무 시간을 90분에서 40분으로 줄임</h2>
  <p class="measure" data-hd="sub">1공장 구매 업무의 시범 전후 지표 4개(건당, 2026년 9월 기준)</p>
  <div class="field" data-hd="body">
    <svg id="spread" viewBox="0 0 1370 596" role="img" aria-label="시범 전과 시범 후 지표를 두 속지에 나란히 적고 링으로 이은 그림"></svg>
    <div class="asks">
      <h3>승인 요청, 11월 30일까지</h3>
      <dl>
        <dt>확대 대상</dt><dd>2공장, 3공장, 본사</dd>
        <dt>적용 기간</dt><dd>2027년 3~7월, 차례로 적용</dd>
        <dt>일회성 비용</dt><dd>1억 2,000만 원</dd>
        <dt>예상 효과</dt><dd>월 520시간 절감</dd>
        <dt>비용 회수</dt><dd>적용 완료 후 약 6.6개월</dd>
      </dl>
    </div>
  </div>
  <p class="origin">출처: 모람산업 구매팀 업무 시간 표본 조사(2026년 3월, 9월 각 120건), 구매 시스템 처리 기록(2025년 10월~2026년 9월). 발주 기간의 시범 전 값은 6개월 평균임</p>
</section>

<section class="slide bound shelf" data-id="spines">
  <h2 class="headline" data-hd="title">1공장 월 구매 업무 시간이 630시간에서 280시간으로 줄어듦</h2>
  <p class="measure" data-hd="sub">월 420건으로 환산한 구매 업무 시간(시간, 2026년 3월과 9월 비교)</p>
  <div class="field" data-hd="body"><svg id="spine-pair" viewBox="0 0 1370 596" role="img" aria-label="책등 폭으로 월 업무 시간 630시간과 280시간을 비교한 그림"></svg></div>
  <p class="origin">출처: 모람산업 구매팀 업무 시간 표본 조사(2026년 3월, 9월 각 120건). 주: 월 420건 × 건당 90분과 40분, 1명은 월 160시간으로 계산함</p>
</section>

<section class="slide bound" data-id="piles">
  <h2 class="headline" data-hd="title">서류 작성과 자료 재입력에서 건당 31분을 줄임</h2>
  <p class="measure" data-hd="sub">활동별 건당 업무 시간(분, 2026년 3월과 9월 비교)</p>
  <div class="field" data-hd="body"><svg id="pile-chart" viewBox="0 0 1370 596" role="img" aria-label="활동 다섯 가지의 시범 전후 시간을 속지 더미 높이로 비교한 차트"></svg></div>
  <p class="origin">출처: 모람산업 구매팀 업무 시간 표본 조사(2026년 3월, 9월 각 120건)</p>
</section>

<section class="slide bound" data-id="returns">
  <h2 class="headline" data-hd="title">시범 전 반려의 40%가 서류 사이의 내용 불일치에서 나옴</h2>
  <p class="measure" data-hd="sub">반려 630건의 사유별 비중(%, 2025년 10월~2026년 3월)과 시범 기간의 변화</p>
  <div class="field" data-hd="body">
    <svg id="return-block" viewBox="0 0 1370 596" role="img" aria-label="반려 사유의 비중을 간지로 나눈 속지 묶음으로 나타낸 차트"></svg>
    <table class="register causes" id="cause-table"></table>
  </div>
  <p class="origin">출처: 모람산업 구매 시스템 반려 기록. 주: 접수는 시범 전 2,520건(2025년 10월~2026년 3월), 시범 기간 2,550건(2026년 4~9월)임</p>
</section>

<section class="slide bound" data-id="steps">
  <h2 class="headline" data-hd="title">겹치는 확인과 작성을 없애 14단계를 8단계로 줄임</h2>
  <p class="measure" data-hd="sub">구매 요청부터 대금 지급까지의 단계(2026년 3월과 9월 비교)</p>
  <div class="field" data-hd="body"><svg id="step-leaves" viewBox="0 0 1370 596" role="img" aria-label="시범 전 14단계 속지에서 4장을 빼고 2장을 합쳐 8장으로 만든 그림"></svg></div>
  <p class="origin">출처: 모람산업 구매 업무 규정 2026년 3월본, 9월 개정본</p>
</section>

<section class="slide bound" data-id="days">
  <h2 class="headline" data-hd="title">평균 9.5일 걸리던 요청부터 발주까지를 9월에 4.0일로 줄임</h2>
  <p class="measure" data-hd="sub">구매 요청부터 발주까지 걸린 평균 기간(영업일, 2025년 10월~2026년 9월)</p>
  <div class="field" data-hd="body"><svg id="ruled-days" viewBox="0 0 1370 596" role="img" aria-label="월별 속지 12장이 바인더 밖으로 나온 길이로 발주 기간이 9.8일에서 4.0일로 줄어든 것을 보인 그림"></svg></div>
  <p class="origin">출처: 모람산업 구매 시스템 처리 기록. 주: 월별로 발주를 마친 건의 평균이며, 시범은 2026년 4월 1일에 시작함</p>
</section>

<section class="slide bound" data-id="payback">
  <h2 class="headline" data-hd="title">인력 여력으로 환산하면 확대 비용 1억 2,000만 원을 7개월째에 회수함</h2>
  <p class="measure" data-hd="sub">3개 사업장의 누적 절감 금액과 일회성 비용(만 원, 3곳 적용 완료 후 개월 수)</p>
  <div class="field" data-hd="body">
    <svg id="slab-chart" viewBox="0 0 1370 596" role="img" aria-label="월 절감 금액을 속지 묶음으로 쌓아 비용 선과 비교한 차트"></svg>
    <table class="register sites" id="site-table"></table>
    <div class="basis">
      <h3>계산 기준</h3>
      <ul>
        <li>건당 절감 시간은 1공장 실적 50분보다 낮은 40분을 적용함</li>
        <li>업무 1시간은 3만 5,000원으로 환산함</li>
        <li>절감 금액은 인력 재배치 여력이며 현금 지출 감소가 아님</li>
        <li><b>나쁜 경우: 절감이 건당 20분에 그치면 회수에 약 13.2개월 걸림</b></li>
      </ul>
    </div>
  </div>
  <p class="origin">출처: 모람산업 구매팀 확대 비용 견적과 사업장별 월평균 접수 건수(2026년 4~9월). 주: 금액은 2026년 10월 추정치임</p>
</section>

<section class="slide bound" data-id="rollout">
  <h2 class="headline" data-hd="title">3개 사업장은 앞선 점검을 통과한 뒤 차례로 적용함</h2>
  <p class="measure" data-hd="sub">사업장별 준비, 적용, 점검 일정(2027년 1~9월)과 위험별 대응 기준</p>
  <div class="field" data-hd="body">
    <svg id="rollout-leaves" viewBox="0 0 1370 596" role="img" aria-label="세 사업장의 준비와 적용 기간을 겹친 속지로 나타낸 일정표"></svg>
    <table class="register risks">
      <colgroup><col style="width:25%"><col style="width:28%"><col style="width:47%"></colgroup>
      <thead><tr><th>위험</th><th>대응을 시작하는 기준</th><th>대응</th></tr></thead>
      <tbody>
        <tr><th>사업장별 결재 규정 차이</th><td>점검일 반려율 10% 초과</td><td>다음 사업장 적용을 보류하고 결재선을 다시 확인함</td></tr>
        <tr><th>협력사의 전자 견적 불참</th><td>월 참여율 80% 미만</td><td>구매팀이 종이 견적을 2개월간 대신 입력함</td></tr>
        <tr><th>사전 검토 폐지에 따른 오지급</th><td>월 오지급 1건 이상</td><td>재무팀 표본 검사를 5%에서 전체 건으로 늘림</td></tr>
      </tbody>
    </table>
  </div>
  <p class="origin">출처: 모람산업 구매팀 확대 계획안(2026년 11월). 주: 1공장 시범 기간의 반려율은 8.0%, 오지급은 0건임</p>
</section>

<section class="slide finale" data-id="finale" data-hd-skip>
  <svg id="finale-art" viewBox="0 0 1600 900" aria-hidden="true"></svg>
  <h2>11월 30일까지 3개 사업장 확대 비용 1억 2,000만 원의 승인을 요청함</h2>
  <dl class="finale-money" id="finale-money"></dl>
  <p class="finale-if">승인하면 2공장은 2027년 3월 2일부터 새 절차를 적용함.<br>점검일에 반려율 10%를 넘으면 다음 사업장 적용을 멈추고 결재선부터 고침.</p>
  <div class="finale-sign" id="finale-sign"></div>
  <ol id="finale-tabs"></ol>
  <p class="origin">출처: 모람산업 구매팀 확대 계획안(2026년 11월). 주: 금액은 인력 여력을 시간당 3만 5,000원으로 환산한 추정치임. 12월까지는 2026년, 이후 날짜는 2027년임</p>
</section>
</div>
<script>
/* 그림의 좌표와 크기가 숫자가 아니면 0으로 둔다. 너비와 높이는 음수가 될 수 없다. */
function sane(k, v) { if (/href$/.test(k)) return v; if (/NaN|Infinity/.test(v)) v = String(v).replace(/-?(NaN|Infinity)/g, '0'); return /^(width|height|r|rx|ry)$/.test(k) && parseFloat(v) < 0 ? 0 : v; }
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
/* 덱의 차트 숫자는 모두 여기에 있다. 합계와 비율은 아래 함수가 계산한다. */
const DATA = {
  spineYear: '2026', // 표지 책등 아래에 적는 해
  when: { before: '2026년 3월', after: '2026년 9월', span: '6개월' }, // 앞뒤를 잰 때와 집계한 길이
  perCase: { cases: 420, before: 90, after: 40, manHours: 160, sheet: 10 },
  metrics: [
    { name: '건당 업무 시간', before: 90, after: 40, unit: '분', lead: true },
    { name: '구매 절차', before: 14, after: 8, unit: '단계' },
    { name: '건당 서류', before: 11, after: 5, unit: '장' },
    { name: '요청부터 발주까지', before: 9.5, after: 4, unit: '일', digits: 1 }
  ],
  work: [
    { name: '서류 작성', before: 32, after: 15, lead: true },
    { name: '자료 재입력', before: 18, after: 4, lead: true },
    { name: '검토와 결재', before: 20, after: 9 },
    { name: '확인 문의', before: 12, after: 8 },
    { name: '서류 보관', before: 8, after: 4 }
  ],
  workName: '활동',
  returns: [
    { name: '서류 내용 불일치', before: 252, after: 45, fix: '요청서와 품의서를 한 서식으로 합침', lead: true },
    { name: '첨부 누락', before: 189, after: 72, fix: '필수 첨부가 없으면 제출되지 않게 함' },
    { name: '결재선 오류', before: 126, after: 36, fix: '금액별 결재선을 시스템이 지정함' },
    { name: '기타', before: 63, after: 51, fix: '사유를 월별로 분류해 점검함' }
  ],
  received: { before: 2520, after: 2550 },
  steps: [
    { t: ['구매 요청서', '작성'], to: 1 }, { t: ['팀장', '확인'], to: 2 }, { t: ['구매팀', '접수'], to: 3 }, { t: ['견적', '요청'], to: 4 },
    { t: ['견적', '접수'], join: 4 }, { t: ['가격 비교표', '작성'], drop: true }, { t: ['품의서', '작성'], join: 1 }, { t: ['재무팀', '사전 검토'], drop: true },
    { t: ['본부장', '결재'], to: 5 }, { t: ['발주서', '발행'], to: 6 }, { t: ['입고', '검수'], to: 7 }, { t: ['검수 결과', '재입력'], drop: true },
    { t: ['지급 결의서', '작성'], drop: true }, { t: ['대금', '지급'], to: 8 }
  ],
  newSteps: [['요청과', '품의'], ['팀장', '확인'], ['구매팀', '접수'], ['견적 요청과', '접수'], ['본부장', '결재'], ['발주서', '발행'], ['입고', '검수'], ['대금', '지급']],
  days: [['10월', 9.8], ['11월', 9.4], ['12월', 9.6], ['1월', 9.3], ['2월', 9.5], ['3월', 9.4], ['4월', 7.2], ['5월', 5.6], ['6월', 4.6], ['7월', 4.2], ['8월', 4.1], ['9월', 4.0]],
  dayStart: 6, dayHead: ['시범 전 6개월 평균', '시범 시작, 4월 1일', '속지 1장 = 1개월, 밖으로 나온 줄 1칸 = 1일. 짧을수록 빨리 끝남'],
  dayNotes: [[6, '요청서와 품의서 통합'], [7, '전자 견적 시작'], [8, '재무팀 사전 검토 폐지']],
  sites: [{ name: '2공장', cases: 360, cost: 4800 }, { name: '3공장', cases: 240, cost: 3600 }, { name: '본사', cases: 180, cost: 2400 }],
  expand: { minutes: 40, wonPerHour: 3.5, common: 1200 },
  rollout: [
    { name: '2공장', prep: 0, go: [2, 2, '3월 2일 적용'], check: [3, 16, '4월 16일 점검'] },
    { name: '3공장', prep: 2, go: [4, 3, '5월 3일 적용'], check: [5, 18, '6월 18일 점검'] },
    { name: '본사', prep: 4, go: [6, 1, '7월 1일 적용'], check: [7, 20, '8월 20일 점검'] }
  ],
  passRule: '반려율 10% 이하와 건당 50분 이하',
  wrapUp: [8, 17, '9월 17일', '결과 보고'],
  /* 마무리 요청서. money는 [이름, 값, 설명], tabs는 [날짜, 할 일, 담당] */
  ask: {
    money: [['요청 금액', '1억 2,000만 원', '일회성 비용'], ['월 절감', '520시간', '환산 1,820만 원'], ['회수', '7개월째', '3곳 적용을 마친 뒤부터'], ['나쁜 경우', '14개월째', '절감이 절반에 그칠 때']],
    sign: ['담당', '팀장', '본부장', '대표'],
    tabs: [['11월 30일(월)', '확대와 비용 승인', '결정: 경영회의'], ['12월 18일(금)', '2공장 결재 규정 개정안 제출', '담당: 구매팀, 재무팀'], ['4월 16일(금)', '2공장 첫 점검 결과 보고', '담당: 구매팀']]
  },
  /* 그림 안에 찍히는 말. 왼쪽은 이름표이므로 두고, 오른쪽만 주제에 맞게 바꾼다. */
  monthNames: null, // 영문 덱이면 달 이름 12개. 예: ['Jan', 'Feb', …]
  words: {
    '이': '이', '가': '가', '접수 대비 반려율 {0}%에서 {1}%로 낮아짐': '접수 대비 반려율 {0}%에서 {1}%로 낮아짐',
    '같음': '같음', '감소': '감소', '증가': '증가', '모람산업': '모람산업', '구매절차개선': '구매절차개선', '시범 전': '시범 전', '시범 후({0})': '시범 후({0})', '시범 전, {0}': '시범 전, {0}',
    '시간': '시간', '건당': '건당', '분': '분', '시범 후, {0}': '시범 후, {0}', '줄어든 시간': '줄어든 시간', '늘어난 시간': '늘어난 시간', '월 업무 시간의': '월 업무 시간의', '1명 월': '1명 월', '시간 기준 약': '시간 기준 약', '명분': '명분',
    '책등 폭 = 월 업무 시간, 위로 나온 속지 1장 =': '책등 폭 = 월 업무 시간, 위로 나온 속지 1장 =', '항목': '항목', '앞의': '앞의', '겨자색으로 표시한': '겨자색으로 표시한', '개': '개', '합계': '합계', '분에서': '분에서', '분으로': '분으로',
    '감소분의': '감소분의', '를 차지함': '를 차지함', '시범 후': '시범 후', '속지 1장 = 1분': '속지 1장 = 1분', '건': '건', '속지 1장 = 반려의 1%': '속지 1장 = 반려의 1%', '반려 사유': '반려 사유',
    '시범 전 {0}': '시범 전 {0}', '시범 {0}': '시범 {0}', '바꾼 방식': '바꾼 방식', '접수 대비 반려율': '접수 대비 반려율', '로 낮아짐': '로 낮아짐', '단계': '단계', '유지': '유지', '다른 단계에 통합': '다른 단계에 통합',
    '삭제': '삭제', '로 통합': '로 통합', '이전 = 시범 전 단계 번호': '이전 = 시범 전 단계 번호', '이전': '이전', ', ': ', ', '자료 없음': '자료 없음', '일': '일', '처음 평균': '처음 평균', '평균보다': '평균보다',
    '일 짧아짐': '일 짧아짐', '개월': '개월', '비용': '비용', '개월 누적': '개월 누적', '묶음 1개 = 한 달 절감 금액': '묶음 1개 = 한 달 절감 금액', '만 원': '만 원', '회수 기간': '회수 기간', '약': '약', '사업장': '사업장',
    '월 접수': '월 접수', '월 절감': '월 절감', '월 환산 금액': '월 환산 금액', '일회성 비용': '일회성 비용', '공통 교육': '공통 교육', '없음': '없음', '월': '월', '준비': '준비', '점검일': '점검일', ', 통과 기준은': ', 통과 기준은',
    '비율': '비율', '속지 1장 =': '속지 1장 =', '환산': '환산'
  }
};
/* 그림 안의 말은 DATA.words에서 찾고, 없으면 이름표를 그대로 쓴다. */
/* 다른 언어: 한자와 가나는 넓게 센다. kan은 글의 길이를 한글 글자 수로 어림하고, tomak은 줄을 나눌 토막과 잇는 글자를 돌려준다(일본어와 중국어는 낱말 단위, 구두점과 숫자 뒤 단위는 앞에 붙인다). */
const HANJA = /[\u3000-\u9fff\uf900-\ufaff\uff00-\uff60]/;
const kan = t => { t = String(t); return HANJA.test(t) ? [...t].reduce((n, c) => n + (HANJA.test(c) ? 1.15 : 0.72), 0) : /[가-힣]/.test(t) || !/[A-Za-z]{3}/.test(t) ? t.length : t.length * 0.72; };
const tomak = t => {
  t = String(t); if (!HANJA.test(t)) return [t.split(' '), ' '];
  const cut = window.Intl && Intl.Segmenter ? [...new Intl.Segmenter(document.documentElement.lang || 'ja', { granularity: 'word' }).segment(t)].map(s => s.segment) : [...t];
  return [cut.reduce((a, w) => { const k = a.length - 1; if (k >= 0 && (/^[\s、。，．・：；！？）」』】％%),.:;!?ーぁぃぅぇぉっゃゅょァィゥェォッャュョ々]/.test(w) || /[\d（「『【(]$/.test(a[k]))) a[k] += w; else a.push(w); return a; }, []), ''];
};
const pok = (t, size, w = 700) => { const c = pok.c ??= document.createElement('canvas').getContext('2d'); c.font = `${w} ${size}px Pretendard, 'Pretendard Variable', sans-serif`; return c.measureText(String(t)).width * 1.02; }; /* 앞 글의 실제 폭. 뒤에 오는 글의 x를 여기서 정한다 */
/* 다른 언어로 만든 덱에서만 돈다. 앞 이름표가 길어져 같은 줄의 다음 글에 닿으면 앞 글의 실제 폭만큼 뒤 글을 밀고, 자리가 없으면 두 글을 14px까지 함께 줄인다. */
function bikida() {
  document.querySelectorAll('.slide').forEach(slide => {
    const F = slide.getBoundingClientRect(), u = F.width / 1600; if (!u) return;
    /* 긴 제목이 점검에서 왼쪽 위로 옮겨졌으면 제자리로 돌리고, 장 밖으로 나가면 글자를 줄인다 */
    slide.querySelectorAll('h1, h2, [data-hd="title"]').forEach(h => { h.style.removeProperty('translate'); const g = document.createRange(); g.selectNodeContents(h); const q = g.getBoundingClientRect(), room = F.right - 56 * u - q.left; if (q.width > room && room > 0) h.style.fontSize = parseFloat(getComputedStyle(h).fontSize) * Math.max(0.55, room / q.width) / F.width * 100 + 'cqw'; });
    const box = e => { const r = document.createRange(); r.selectNodeContents(e); return r.getBoundingClientRect(); }, seen = new Set(), all = document.createTreeWalker(slide, NodeFilter.SHOW_TEXT); let n;
    while ((n = all.nextNode())) { const e = n.parentNode.closest('svg text') || n.parentNode; if (n.data.trim() && !e.closest('h1, h2, style, script, [data-hd="title"], [aria-hidden="true"] .bead') && getComputedStyle(e).writingMode === 'horizontal-tb') seen.add(e); }
    seen.forEach(e => { if (/^translate\([^)]*\) $/.test(e.getAttribute('transform') || '')) e.removeAttribute('transform'); }); /* 점검이 안쪽으로 옮긴 글자는 제자리로 돌려놓고 크기로 맞춘다 */
    const list = [...seen], isSvg = e => !!e.ownerSVGElement, small = (e, k) => { const z = parseFloat(getComputedStyle(e).fontSize), m = isSvg(e) ? e.getScreenCTM().a : 1, next = Math.max(14 * u, z * m * k); if (next >= z * m) return false; e.style.fontSize = isSvg(e) ? next / m + 'px' : next / F.width * 100 + 'cqw'; return true; };
    for (let turn = 0; turn < 12; turn++) {
      let hit = 0; const R = list.map(box);
      for (let i = 0; i < list.length; i++) for (let j = 0; j < list.length; j++) {
        const a = R[i], b = R[j], A = list[i], B = list[j];
        if (i === j || !a.width || !b.width || a.left > b.left || a.left === b.left && i > j || A.contains(B) || B.contains(A)) continue;
        const tallest = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top), lap = a.right + 6 * u - b.left; if (tallest < Math.min(a.height, b.height) * 0.45 || lap <= 0.5 || a.right - b.left < -5 * u) continue;
        const anchor = getComputedStyle(B).textAnchor; let room = 0;
        if (isSvg(B) && anchor === 'start' && !B.hasAttribute('transform') && B.hasAttribute('x')) { const end = R.reduce((m, c, k) => k !== j && k !== i && c.width && c.left >= b.right - 1 && Math.min(c.bottom, b.bottom) - Math.max(c.top, b.top) > 0 ? Math.min(m, c.left - 10 * u) : m, F.right - 78 * u); room = end - b.right; }
        if (room >= lap && lap < 260 * u) { B.setAttribute('x', +B.getAttribute('x') + (lap + 6 * u) / B.getScreenCTM().a); hit++; }
        else { const p = small(A, 0.94), q = small(B, 0.94); if (p || q) hit++; }
        R[i] = box(A); R[j] = box(B);
      }
      if (!hit) break;
    }
    for (const e of list) { const q = box(e), over = q.right - (F.right - 20 * u); if (isSvg(e) && over > 0 && q.width > over) small(e, getComputedStyle(e).textAnchor === 'middle' ? 1 - 2 * over / q.width : 1 - over / q.width); } /* 장 밖으로 나가는 그림 글자 */
    /* 상자나 막대 안에서 시작한 글이 상자 밖으로 나가면 들어갈 만큼 줄인다 */
    const shapes = [...slide.querySelectorAll('svg rect, svg path')].filter(p => p.getAttribute('fill') !== 'none').map(p => [p, p.getBoundingClientRect()]).filter(([, q]) => q.width > 70 * u && q.height > 18 * u && q.width < F.width * 0.6);
    for (const e of list) {
      if (!isSvg(e)) continue; const q = box(e), mid = (q.top + q.bottom) / 2, c = (q.left + q.right) / 2, start = getComputedStyle(e).textAnchor === 'start';
      const hold = shapes.filter(([p, r]) => p.compareDocumentPosition(e) & 4 && r.top < mid && r.bottom > mid && (start ? r.left <= q.left && r.right > q.left + 40 * u : r.left < c && r.right > c)).sort((a, b) => a[1].width - b[1].width)[0]; if (!hold) continue;
      const room = start ? hold[1].right - 8 * u - q.left : hold[1].width - 12 * u; if (q.width > room && room > q.width * 0.6) small(e, room / q.width);
    }
  });
}
if (!/^ko/.test(document.documentElement.lang || 'ko') && document.fonts) document.fonts.ready.then(() => setTimeout(bikida, 40));
/* 앞 단위: 단위 자리에 '$|'나 '$|M'처럼 적으면 | 앞의 말이 부호 뒤, 숫자 앞으로 간다. 예: -4.8과 '$|M'은 -$4.8M */
const apdan = t => t.replace(/([\d][\d.,]*)\s*((?:[A-Z]{0,3}[$£€¥₩]|[A-Z]{3} ?))\|/g, '$2$1').replace(/((?:[A-Z]{0,3}[$£€¥₩]|[A-Z]{3} ?))\|/g, '$1');
queueMicrotask(() => { const all = document.createTreeWalker(document.querySelector('.sl-frame') || document.body, NodeFilter.SHOW_TEXT); let n, last; while ((n = all.nextNode())) { if (n.data.includes('|') && !/SCRIPT|STYLE/.test(n.parentNode.tagName)) { const m = n.data.match(/^\s*((?:[A-Z]{0,3}[$£€¥₩]|[A-Z]{3} ?))\|/); if (m && last && last.parentNode === n.parentNode.parentNode && /\d$/.test(last.data)) { last.data = last.data.replace(/[\d][\d.,]*$/, v => m[1] + v); n.data = n.data.replace(m[0], ''); } else n.data = apdan(n.data); } last = n; } });
const mal = k => DATA.words?.[k] ?? k;
/* {0}, {1}이 든 문장의 빈자리를 채운다. */
const mun = (k, ...v) => mal(k).replace(/\{(\d)\}/g, (_, i) => v[i] ?? '');
/* 같은 묶음의 값이 모두 정수면 소수점을 붙이지 않고, 하나라도 소수면 한 자리로 맞춘다. 빈 값은 자료 없음으로 적는다. */
const so = (v, group = [v]) => { if (v == null || !Number.isFinite(v)) return mal('자료 없음'); const d = group.every(x => x == null || Math.abs(x - Math.round(x)) < 1e-6) ? 0 : 1; return v.toLocaleString('ko-KR', { minimumFractionDigits: d, maximumFractionDigits: d }); };
/* 장마다 따로 그린다. 값을 지웠거나 화면에서 뺀 장은 건너뛰고 나머지는 그대로 그린다. */
const draw = fn => { try { fn(); } catch (err) { console.info('건너뛴 그림:', fn.name, err.message); } };
const NS = 'http://www.w3.org/2000/svg', C = { cover: 'var(--cover)', deep: 'var(--cover-deep)', desk: 'var(--desk)', leaf: 'var(--leaf)', edge: 'var(--edge)', moss: 'var(--moss)', ink: 'var(--ink)', pencil: 'var(--pencil)', steel: 'var(--steel)', stamp: 'var(--stamp)', stampInk: 'var(--stamp-ink)' };
const $id = k => document.getElementById(k), full = (...v) => v.every(x => x != null && !Number.isNaN(x)), minus = (a, b) => full(a, b) ? a - b : null, sumOf = (rows, k) => rows.reduce((a, r) => a + r[k], 0), won = v => v == null ? mal('자료 없음') : v.toLocaleString('ko-KR');
function put(host, kind, attrs = {}, text) { const n = document.createElementNS(NS, kind); for (const k in attrs) n.setAttribute(k, sane(k, attrs[k])); if (text != null) n.textContent = text; host.appendChild(n); return n; }
function box(host, x, y, width, height, fill, more = {}) { return put(host, 'rect', { x, y, width, height, fill, ...more }); }
function rule(host, x1, y1, x2, y2, stroke = C.edge, w = 1, more = {}) { return put(host, 'line', { x1, y1, x2, y2, stroke, 'stroke-width': w, ...more }); }
function say(host, x, y, text, size = 18, o = {}) { return put(host, 'text', { x, y, 'text-anchor': o.at || 'start', style: `font-size:${size}px;font-weight:${o.w || 500};fill:${o.fill || C.ink};letter-spacing:${size > 30 ? '-0.03em' : '-0.01em'}${o.clear ? `;paint-order:stroke;stroke-width:7px;stroke-linejoin:round;stroke:${o.clear}` : ''}` }, text); }

/* 줄면 감소, 늘면 증가, 그대로면 같음으로 적는다. */
const digit = d => Math.min(2, Math.max(0, Math.round(d) || 0));
const turn = (v, unit, d = 0) => v == null || Number.isNaN(v) ? mal('자료 없음') : Math.abs(v) < 1e-9 ? mal('같음') : `${Math.abs(v).toFixed(digit(d))}${unit} ${v > 0 ? mal('감소') : mal('증가')}`;
/* 여러 SVG가 함께 쓰는 표지와 금속 음영 */
draw(function inkwell() {
  const s = document.createElementNS(NS, 'svg'); s.setAttribute('style', 'position:absolute;width:0;height:0'); s.setAttribute('aria-hidden', 'true');
  s.innerHTML = '<defs><linearGradient id="bn-spine"><stop offset="0" stop-color="#263A32"/><stop offset=".07" stop-color="#3A554A"/><stop offset=".3" stop-color="#4A685C"/><stop offset=".72" stop-color="#3F5B50"/><stop offset=".95" stop-color="#2F473D"/><stop offset="1" stop-color="#21332B"/></linearGradient><linearGradient id="bn-steel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F5F7F5"/><stop offset=".45" stop-color="#AEB8B3"/><stop offset="1" stop-color="#68736E"/></linearGradient><pattern id="bn-cloth" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M0 1.5H6M0 4.5H6" stroke="#fff" stroke-opacity=".035"/><path d="M1.5 0V6M4.5 0V6" stroke="#000" stroke-opacity=".05"/></pattern></defs>';
  document.body.appendChild(s);
});

/* 금속 링: 같은 길을 굵기만 바꿔 네 번 그려 둥근 면을 만든다. */
function steelRing(host, x1, x2, y, lift, w) {
  const d = `M${x1} ${y}C${x1} ${y - lift} ${x2} ${y - lift} ${x2} ${y}`;
  [['#4B5751', w], ['#8D9893', w * 0.78], ['#C9D0CC', w * 0.44], ['#F8FAF8', w * 0.14]].forEach(([stroke, sw], k) => put(host, 'path', { d, fill: 'none', stroke, 'stroke-width': sw, 'stroke-linecap': 'round', transform: `translate(0 ${-k * w * 0.05})` }));
}
function punch(host, x, y, r, fill = C.desk) { put(host, 'circle', { cx: x, cy: y, r, fill, stroke: C.steel, 'stroke-width': Math.max(1, r * 0.13) }); }
/* 구멍 두 개가 뚫린 속지 한 장 */
function leaf(host, x, y, w, h, o = {}) {
  box(host, x, y, w, h, o.fill || C.leaf, { stroke: o.stroke || C.steel, 'stroke-width': o.sw || 1.2, ...(o.dash ? { 'stroke-dasharray': '6 5' } : {}) });
  punch(host, x + 16, y + h * 0.2, 5.5, o.hole); punch(host, x + 16, y + h * (o.low || 0.8), 5.5, o.hole);
}
/* 옆에서 본 속지 더미: 장수가 곧 값이고, 어긋남은 규칙으로 정해 언제나 같다. */
function pile(host, x, base, w, n, t, fill, line) {
  for (let i = 0; i < n; i++) { const shift = ((i * 7) % 5) - 2, part = Math.min(1, n - i); /* 한 장이 안 되는 나머지는 그만큼 얇게 그린다 */ box(host, x + shift, base - (i + part) * t, w, Math.max(0.8, t * part - 1.6), fill, { stroke: line, 'stroke-width': 0.9 }); }
}
/* 세운 바인더의 책등: 폭이 값이고, 위로 나온 속지는 DATA.perCase.sheet시간마다 1장이다. */
function spine(host, x, base, w, h, n) {
  n = Math.min(400, Math.max(1, n || 1)); const gap = (w - 24) / n;
  box(host, x + 12, base - h - 30, w - 24, 44, C.leaf, { stroke: C.steel });
  for (let i = 1; i < n; i++) rule(host, x + 12 + i * gap, base - h - 30 + ((i * 3) % 4), x + 12 + i * gap, base - h + 10, C.steel, 0.9);
  box(host, x, base - h, w, h, 'url(#bn-spine)', { rx: 7 }); box(host, x, base - h, w, h, 'url(#bn-cloth)', { rx: 7 });
}
function fingerHole(host, x, y, r) { put(host, 'circle', { cx: x, cy: y, r: r * 1.3, fill: 'url(#bn-steel)', stroke: '#3D4843' }); put(host, 'circle', { cx: x, cy: y, r, fill: '#17211C' }); put(host, 'path', { d: `M${x - r * 0.72} ${y + r * 0.62}A${r * 0.96} ${r * 0.96} 0 0 0 ${x + r * 0.72} ${y + r * 0.62}`, fill: 'none', stroke: '#8D9893', 'stroke-width': 2 }); }

/* 본문 장마다 같은 자리에 표지 안쪽, 속지, 링을 넣는다. */
document.querySelectorAll('.bound').forEach(page => {
  page.insertAdjacentHTML('afterbegin', '<div class="gutter"></div><div class="leafset"></div><svg class="ringline" viewBox="0 0 1600 900" aria-hidden="true"></svg>');
  const g = page.querySelector('.ringline'), open = page.classList.contains('shelf');
  [150, 350, 550, 750].forEach(y => { if (!open) punch(g, 100, y, 11); else fingerHole(g, 36, y, 7); if (!open) steelRing(g, 30, 100, y, 42, 12); });
});

/* 표지: 책등과 앞표지를 정면에서 화면 가득 본 바인더 */
draw(function jacketArt() {
  const g = $id('jacket-art');
  for (let i = 5; i > 0; i--) box(g, 420, 34 + i * 5, 1088 + i * 13, 900, C.leaf, { stroke: C.steel, 'stroke-width': 1.3 });
  box(g, 420, 0, 1092, 900, C.cover); box(g, 420, 0, 1092, 900, 'url(#bn-cloth)');
  box(g, 1500, 0, 12, 900, '#2C4239'); rule(g, 1499, 0, 1499, 900, '#6B877B', 1.5);
  box(g, -40, 0, 460, 900, 'url(#bn-spine)'); box(g, -40, 0, 460, 900, 'url(#bn-cloth)');
  [[420, 16, '#1C2C25'], [436, 3, '#6B877B'], [482, 5, '#2C4239'], [487, 2, '#5D796D'], [500, 5, '#2C4239'], [505, 2, '#5D796D']].forEach(([x, w, f]) => box(g, x, 0, w, 900, f));
  box(g, 62, 70, 228, 560, 'url(#bn-steel)', { rx: 6 }); box(g, 73, 81, 206, 538, C.leaf);
  box(g, 73, 81, 206, 16, C.stamp); { const org = mal('모람산업'); if (kan(org) <= 9) say(g, 176, 142, org, Math.min(25, 190 / (kan(org) * 0.9)), { at: 'middle', w: 700 }); } /* 9자를 넘는 회사 이름은 책등에 적지 않음 */ rule(g, 97, 164, 255, 164, C.ink, 1.5);
  { /* 한글과 한자는 한 자씩 세로로 쌓고, 영문은 책등 글처럼 옆으로 눕힌다 */
    const spineName = mal('구매절차개선'), signs = [...spineName].length;
    if (/[가-힣\u3040-\u30ff\u4e00-\u9fff]/.test(spineName)) [...spineName].forEach((ch, i) => { const pitch = Math.min(60, 360 / signs); say(g, 176, 232 + i * pitch, ch, Math.min(54, pitch * 0.9), { at: 'middle', w: 800 }); });
    else say(g, 176, 363, spineName, Math.min(54, 360 / pok(spineName, 1, 800)), { at: 'middle', w: 800 }).setAttribute('transform', 'rotate(90 176 363) translate(0 17)');
  }
  rule(g, 97, 562, 255, 562, C.ink, 1.5); say(g, 176, 597, DATA.spineYear ?? '', 25, { at: 'middle', w: 700 });
  fingerHole(g, 176, 752, 47);
  [216, 684].forEach(y => { [336, 562].forEach(x => { box(g, x - 21, y - 31, 42, 62, 'url(#bn-steel)', { rx: 21 }); box(g, x - 13, y - 23, 26, 46, '#141D18', { rx: 13 }); }); put(g, 'path', { d: `M336 ${y + 26}C336 ${y - 112} 562 ${y - 112} 562 ${y + 26}`, fill: 'none', stroke: '#0E1713', 'stroke-opacity': 0.28, 'stroke-width': 26 }); steelRing(g, 336, 562, y, 150, 27); });
});

/* 핵심 요약: 두 속지의 같은 줄을 링 하나가 잇는다. */
draw(function spreadArt() {
  if (!DATA.metrics || !$id('spread')) return;
  const g = $id('spread'), fmt = (v, m) => v == null ? mal('자료 없음') : v.toFixed(digit(m.digits)) + m.unit, top = 76, step = (580 - top) / DATA.metrics.length;
  box(g, 0, 0, 994, 596, C.cover, { rx: 8 }); box(g, 452, 0, 90, 596, C.deep); box(g, 478, 18, 38, 560, 'url(#bn-steel)', { rx: 5, stroke: '#4B5751' });
  [[24, 5], [18, 0]].forEach(([x, o]) => { box(g, x, 18 + o, 430, 560, C.leaf, { stroke: C.steel }); box(g, 984 - x - 430 + 10, 18 + o, 430, 560, C.leaf, { stroke: C.steel }); });
  say(g, 46, 56, mal('시범 전'), 20, { w: 700, fill: C.pencil }); say(g, 618, 56, mun('시범 후({0})', DATA.when?.after), 20, { w: 700, fill: C.pencil });
  DATA.metrics.forEach((m, i) => {
    const y = top + i * step, mid = y + step / 2, tone = m.lead ? C.stampInk : C.ink;
    rule(g, 46, y, 400, y, i ? C.edge : C.ink); rule(g, 618, y, 952, y, i ? C.edge : C.ink);
    say(g, 46, mid + 7, m.name, 20, { w: 600 }); say(g, 392, mid + 16, fmt(m.before, m), m.before == null ? 26 : 44, { at: 'end', w: 600 });
    say(g, 618, mid + 20, fmt(m.after, m), m.after == null ? 26 : m.lead ? 62 : 50, { w: 800, fill: tone });
    say(g, 952, mid + 9, turn(minus(m.before, m.after), m.unit, m.digits), 20, { at: 'end', w: 700, fill: tone });
    punch(g, 424, mid, 11, C.cover); punch(g, 570, mid, 11, C.cover); steelRing(g, 424, 570, mid, 48, 15);
  });
});

/* 책등 폭 비교: 두 책등과 줄어든 자리에 같은 폭 비율 k를 쓴다. */
draw(function spineArt() {
  if (!DATA.perCase || !$id('spine-pair')) return;
  const p = DATA.perCase, g = $id('spine-pair'), a = p.cases * p.before / 60, b = p.cases * p.after / 60, base = 540, h = 508, gap = 110, k = (1370 - gap) / (2 * Math.max(a, b)), miss = !full(p.cases, p.before, p.after), even = miss || !(Math.max(a, b) > 0), wa = even ? 630 : Math.max(0, a) * k, wb = even ? 630 : Math.max(0, b) * k, x2 = wa + gap, cut = a - b;
  box(g, -60, base, 1500, 14, C.moss); box(g, -60, base + 14, 1500, 5, C.steel);
  spine(g, 0, base, wa, h, Math.round(a / (p.sheet || 10))); spine(g, x2, base, wb, h, Math.round(b / (p.sheet || 10)));
  const plate = (x, w, head, big, sub, cx) => { box(g, x - 7, 108, w + 14, 254, 'url(#bn-steel)', { rx: 5 }); box(g, x, 115, w, 240, C.leaf); say(g, cx, 162, head, 20, { at: 'middle', w: 600 }); say(g, cx, 258, big, Math.min(w > 300 ? 84 : 53, (w - 14) / (kan(big) * 0.66)), { at: 'middle', w: 800 }); say(g, cx, 318, sub, 20, { at: 'middle', w: 600, fill: C.pencil }); };
  const pa = Math.max(215, Math.min(420, wa - 58)), pb = Math.max(215, Math.min(420, wb - 58)); /* 명판은 책등보다 좁아지면 글이 들어갈 만큼만 남긴다 */
  plate(Math.max(8, (wa - pa) / 2), pa, mun('시범 전, {0}', DATA.when?.before), full(p.cases, p.before) ? `${won(Math.round(a * 10) / 10)}${mal('시간')}` : mal('자료 없음'), `${mal('건당')} ${p.before}${mal('분')}`, Math.max(8 + pa / 2, wa / 2)); plate(x2 + (wb - pb) / 2, pb, mun('시범 후, {0}', DATA.when?.after), full(p.cases, p.after) ? `${won(Math.round(b * 10) / 10)}${mal('시간')}` : mal('자료 없음'), `${mal('건당')} ${p.after}${mal('분')}`, x2 + wb / 2);
  if (wa > 80) fingerHole(g, wa / 2, 450, 34); if (wb > 80) fingerHole(g, x2 + wb / 2, 450, 34);
  const bx = Math.max(x2 + wb + 3, x2 + (wb + pb) / 2 + 12); box(g, bx, base - h, x2 + wa - 1 - bx, h - 1, 'none', { stroke: C.stamp, 'stroke-width': 2.5, 'stroke-dasharray': '9 7' });
  const m = x2 + (wa + wb) / 2;
  say(g, 0, 586, (mal('책등 폭 = 월 업무 시간, 위로 나온 속지 1장 =') + ' ') + (p.sheet || 10) + mal('시간'), 20, { w: 600, fill: C.pencil });
  /* 줄어든 자리가 글을 담을 만큼 넓지 않으면 아래에 한 줄로 적는다. */
  if (wa - wb < 260) { say(g, 1370, 586, `${cut < 0 ? mal('늘어난 시간') : mal('줄어든 시간')} ${miss ? mal('자료 없음') : won(Math.round(Math.abs(cut) * 10) / 10) + mal('시간')}`, 24, { at: 'end', w: 800, fill: C.stampInk }); return; }
  say(g, m, 222, mal('줄어든 시간'), 21, { at: 'middle', w: 700 }); say(g, m, 304, `${won(Math.round(cut * 10) / 10)}${mal('시간')}`, 76, { at: 'middle', w: 800, fill: C.stampInk });
  say(g, m, 352, a > 0 ? `${mal('월 업무 시간의')} ${Math.round(cut / a * 100)}%` : `${mal('비율')} ${mal('자료 없음')}`, 21, { at: 'middle', w: 600 }); say(g, m, 386, `${mal('1명 월')} ${p.manHours}${p.manHours > 0 ? `${mal('시간 기준 약')} ${so(cut / p.manHours)}${mal('명분')}` : `${mal('시간')}${mal(', ')}${mal('환산')} ${mal('자료 없음')}`}`, 20, { at: 'middle', w: 600 });
});

/* 활동별 고리 줄: 쇠고리에 꿴 속지 1장이 1분이다. 초록은 시범 뒤에도 남은 분, 흰 속지는 빠진 분, 겨자색은 늘어난 분이다. */
draw(function ringArt() {
  if (!DATA.work || !$id('pile-chart')) return;
  const g = $id('pile-chart'), rows = DATA.work, up = v => Math.max(0, v || 0), tallest = Math.max(1, ...rows.flatMap(r => [up(r.before), up(r.after)]));
  const per = [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000].find(u => tallest / u <= 40) || Math.ceil(tallest / 40), X = 214, step = Math.min(56, 850 / (tallest / per)), lane = Math.min(96, 484 / rows.length), tall = Math.min(46, lane - 41), top = 34, soft = 0.24 * Math.min(tall, step * 1.6);
  const sheet = (a, part, y, fill, line, more = {}) => { const w = Math.max(1.5, step * part - Math.min(5, step * 0.22)); put(g, 'path', { d: `M${a} ${y + soft}L${a + w} ${y}V${y + tall - soft}L${a} ${y + tall}Z`, fill, stroke: line, 'stroke-width': 1.2, 'stroke-linejoin': 'round', ...more }); if (part > 0.6 && step > 11 && !more['stroke-dasharray']) put(g, 'ellipse', { cx: a + w * 0.5, cy: y + tall / 2, rx: Math.min(4, w * 0.2), ry: 5.5, fill: C.desk, stroke: C.steel, 'stroke-width': 1 }); };
  rows.forEach((r, i) => {
    const y = top + i * lane + 37, cy = y + tall / 2, a = up(r.after) / per, b = up(r.before) / per, far = Math.max(a, b), cut = minus(r.before, r.after), end = X + far * step;
    { const fit = Math.min(23, 182 / (kan(r.name) * 0.84)), [bits, tie] = tomak(r.name), cut = bits.reduce((a, w) => { const j = a[0] + (a[0] && tie) + w; if (!a[1] && (!a[0] || kan(j) <= kan(r.name) / 2 + 2)) a[0] = j; else a[1] += (a[1] && tie) + w; return a; }, ['', '']); if (fit >= 16 || !cut[1]) say(g, 0, cy + 8, r.name, Math.max(14, fit), { w: 700 }); else cut.forEach((t, k) => say(g, 0, cy - 4 + k * 22, t, Math.max(14, Math.min(18, 182 / (kan(t) * 0.84))), { w: 700 })); }
    /* 쇠고리: 속지를 모두 꿰고 양 끝이 뒤로 말린다 */
    put(g, 'path', { d: `M${X - 10} ${cy - 17}Q${X - 25} ${cy - 15} ${X - 25} ${cy}H${end + 14}Q${end + 14} ${cy - 15} ${end + 3} ${cy - 17}`, fill: 'none', stroke: C.steel, 'stroke-width': 5, 'stroke-linecap': 'round' });
    for (let k = 0; k < far - 1e-6; k++) { const part = Math.min(1, far - k), at = X + k * step, keep = Math.min(1, Math.min(a, b) - k);
      if (!full(r.before, r.after)) sheet(at, part, y, r.after == null ? C.leaf : C.cover, C.steel);
      else if (keep >= part - 1e-6) sheet(at, part, y, C.cover, C.deep);
      else { if (keep > 0) sheet(at, keep, y, C.cover, C.deep); const from = Math.max(0, keep); sheet(at + from * step, part - from, y, a > b ? '#A66200' : C.leaf, a > b ? '#7D4900' : C.steel, a > b ? {} : { 'stroke-dasharray': '4 3' }); } }
    if (!full(r.before, r.after)) say(g, end + 30, cy + 8, `${i ? '' : mal('시범 전') + ' '}${won(r.before)}${mal(', ')}${i ? '' : mal('시범 후') + ' '}${won(r.after)}`, 22, { w: 700 });
    else { /* 남은 분은 초록 속지 끝 위에, 처음 분은 줄 끝에 적는다 */
      const near = Math.abs(a - b) * step < 70;
      if (!near) say(g, X + a * step - 3, y - 6, `${i ? '' : mal('시범 후') + ' '}${won(r.after)}`, 24, { at: a * step < 90 ? 'start' : 'end', w: 800, fill: C.cover, });
      say(g, end + 30, cy + 8, near ? `${won(r.after)} / ${won(r.before)}` : `${i ? '' : mal('시범 전') + ' '}${won(r.before)}`, 22, { w: 600, fill: C.pencil });
    }
    if (r.lead) box(g, 1226, cy - 21, 144, 42, '#A66200');
    say(g, 1298, cy + 8, turn(cut, mal('분'), Math.abs((cut || 0) % 1) < 0.05 ? 0 : 1), 22, { at: 'middle', w: 800, fill: r.lead ? '#FFFFFF' : C.pencil });
    if (i < rows.length - 1) rule(g, 0, top + (i + 1) * lane + 3, 1370, top + (i + 1) * lane + 3, C.edge, 1);
  });
  /* 첫 속지에 값을 붙여 한 장의 뜻을 보인다 */
  const one = per === 1 ? mal('속지 1장 = 1분') : `${mal('속지 1장 =')} ${per}${mal('분')}`;
  put(g, 'path', { d: `M${X} ${top + 26}V${top + 19}H${X + step - 4}V${top + 26}`, fill: 'none', stroke: C.ink, 'stroke-width': 1.6 }); say(g, X, top + 8, one, 20, { w: 700 });
  const both = rows.filter(r => full(r.before, r.after)), a = sumOf(both, 'before'), b = sumOf(both, 'after'), lead = both.filter(r => r.lead).length, most = both.filter(r => r.lead).reduce((s, r) => s + r.before - r.after, 0);
  const noun = DATA.workName || mal('항목'), front = rows.slice(0, lead).every(r => r.lead) ? mal('앞의') : mal('겨자색으로 표시한'), josa = (noun.charCodeAt(noun.length - 1) - 44032) % 28 ? mal('이') : mal('가'), by = top + rows.length * lane + 22;
  rule(g, 0, by - 14, 1370, by - 14, C.cover, 3);
  say(g, 0, by + 24, `${both.length}${mal('개')} ${noun} ${mal('합계')} ${won(a)}${mal('분에서')} ${won(b)}${mal('분으로')} ${turn(a - b, mal('분'), Math.abs((a - b) % 1) < 0.05 ? 0 : 1)}`, 25, { w: 800 });
  say(g, 1370, by + 24, a - b > 0 ? lead ? `${front} ${lead}${mal('개')} ${noun}${josa} ${mal('감소분의')} ${Math.round(most / (a - b) * 100)}%${mal('를 차지함')}` : '' : `${mal('감소분의')} ${mal('비율')} ${mal('자료 없음')}`, 20, { at: 'end', w: 600 });
});

/* 반려 사유: 세워 묶은 속지 100장을 간지로 나눈다. */
draw(function returnArt() {
  if (!DATA.returns || !$id('return-block')) return;
  const g = $id('return-block'), rows = DATA.returns, all = sumOf(rows, 'before'), late = sumOf(rows, 'after'), tones = [[C.stamp, '#7D4900'], [C.cover, C.deep], [C.moss, C.steel], [C.leaf, C.steel]], y = 112, h = 128, div = 8, unit = (1370 - div * rows.length) / 100;
  /* 속지 장 수의 합이 100장이 되게 나눈다 */
  const sheets = rows.map(r => all ? Math.max(0, Math.floor((r.before || 0) / all * 100)) : Math.round(100 / rows.length)); let spare = all ? 100 - sheets.reduce((a, b) => a + b, 0) : 0;
  rows.map((r, i) => [(r.before || 0) / (all || 1) * 100 % 1, i]).sort((a, b) => b[0] - a[0]).forEach(([f, i]) => { if (f > 0 && spare-- > 0) sheets[i]++; });
  let x = 0;
  rows.forEach((r, i) => {
    if (r.before == null) return;
    const pct = all ? Math.min(100, Math.max(0, Math.round(r.before / all * 100))) : Math.round(100 / rows.length), w = sheets[i] * unit;
    box(g, x, 14, div, y + h - 14 + 10, C.deep);
    for (let k = 0; k < sheets[i]; k++) box(g, x + div + k * unit, y + ((k * 5) % 4), unit - 2.4, h - ((k * 5) % 4), tones[i % 4][0], { stroke: tones[i % 4][1], 'stroke-width': 0.9 });
    say(g, x + div + 12, 38, `${r.name}${mal(', ')}${r.before}${mal('건')}`, 20, { w: 700 }); say(g, x + div + 12, 90, all ? `${pct}%` : mal('자료 없음'), all ? (i ? 38 : 50) : 28, { w: 800, fill: r.lead ? C.stampInk : C.ink });
    x += div + w;
  });
  box(g, 0, y + h + 2, 1370, 8, C.cover); say(g, 1370, y + h + 32, mal('속지 1장 = 반려의 1%'), 20, { at: 'end', w: 600, fill: C.pencil });
  const cell = v => v == null ? mal('자료 없음') : won(v) + mal('건'), row = (r, tag = 'td') => `<tr${r.lead ? ' class="lead"' : ''}><th>${r.name}</th><td class="fig">${cell(r.before)}</td><td class="fig mark">${cell(r.after)}</td><td>${r.fix}</td></tr>`, rate = (n, k) => DATA.received?.[k] ? (n / DATA.received[k] * 100).toFixed(1) : '0';
  $id('cause-table').innerHTML = `<colgroup><col style="width:23%"><col style="width:18%"><col style="width:18%"><col style="width:41%"></colgroup><thead><tr><th>${mal('반려 사유')}</th><th class="fig">${mun('시범 전 {0}', DATA.when?.span)}</th><th class="fig">${mun('시범 {0}', DATA.when?.span)}</th><th>${mal('바꾼 방식')}</th></tr></thead><tbody>${rows.map(r => row(r)).join('')}</tbody><tfoot><tr style="height:5.6cqh"><th>${mal('합계')}</th><td class="fig">${cell(all)}</td><td class="fig">${cell(late)}</td><td>${DATA.received?.before > 0 && DATA.received?.after > 0 && full(...rows.flatMap(r => [r.before, r.after])) ? mun('접수 대비 반려율 {0}%에서 {1}%로 낮아짐', rate(all, 'before'), rate(late, 'after')) : `${mal('접수 대비 반려율')} ${mal('자료 없음')}`}</td></tr></tfoot>`;
});

/* 단계: 왼쪽부터 넘기는 속지. 뺀 장은 점선으로 내려놓고, 합친 장은 옅은 색으로 둔다. */
draw(function stepArt() {
  if (!DATA.steps || !$id('step-leaves')) return;
  const g = $id('step-leaves'), n = DATA.steps.length, rows = n > 7 ? 2 : 1, cols = Math.ceil(n / rows), pitch = (1370 + 12) / cols, w = Math.min(pitch - 12, 230), tall = rows > 1 ? 124 : 200, tight = 22, m = DATA.newSteps.length, w2 = 160, pitch2 = (1370 - w2) / (m - 1);
  const drops = DATA.steps.filter(s => s.drop).length, joins = DATA.steps.filter(s => s.join).length;
  say(g, 0, 24, `${mal('시범 전')} ${n}${mal('단계')}`, 24, { w: 700 });
  box(g, 640, 3, 34, 26, C.leaf, { stroke: C.steel }); say(g, 684, 23, mal('유지'), 20, { w: 600 }); const k2 = Math.max(760, 710 + pok(mal('유지'), 20, 600)), t2 = `${mal('다른 단계에 통합')} ${joins}${mal('개')}`, k3 = Math.max(1010, k2 + 70 + pok(t2, 20, 600)); box(g, k2, 3, 34, 26, C.moss, { stroke: C.steel }); say(g, k2 + 44, 23, t2, 20, { w: 600 }); box(g, k3, 3, 34, 26, C.desk, { stroke: C.pencil, 'stroke-dasharray': '6 5' }); say(g, k3 + 44, 23, `${mal('삭제')} ${drops}${mal('개')}`, 20, { w: 600 });
  /* 일곱 장이 넘으면 두 줄로 놓는다. 삭제한 장은 점선, 통합한 장은 옅은 초록이다. */
  DATA.steps.forEach((s, i) => {
    const x = i % cols * pitch, y = 44 + Math.floor(i / cols) * (tall + 12), o = s.drop ? { dash: true, fill: C.desk, stroke: C.pencil, hole: C.leaf } : s.join ? { fill: C.moss } : {};
    leaf(g, x, y, w, tall, { ...o, low: 0.68 });
    say(g, x + 34, y + 37, i + 1, 28, { w: 800, fill: s.drop ? C.pencil : C.ink });
    s.t.forEach((line, k) => say(g, x + 34, y + 70 + k * 27, line, tight, { w: 600, fill: s.drop ? C.pencil : C.ink }));
    if (s.drop || s.join) say(g, x + w - 12, y + 36, s.drop ? mal('삭제') : `${s.join}${mal('로 통합')}`, 20, { w: 700, fill: C.ink, at: 'end' });
  });
  const y2 = 392; box(g, 0, y2 - 48, 9, 30, C.stamp); say(g, 22, y2 - 24, `${mal('시범 후')} ${m}${mal('단계')}`, 27, { w: 800, fill: C.stampInk }); say(g, Math.max(216, 36 + pok(`${mal('시범 후')} ${m}${mal('단계')}`, 27, 800)), y2 - 25, mal('이전 = 시범 전 단계 번호'), 20, { w: 500, fill: C.pencil });
  DATA.newSteps.forEach((t, i) => {
    const x = i * pitch2, from = DATA.steps.map((s, k) => s.to === i + 1 || s.join === i + 1 ? k + 1 : 0).filter(Boolean), both = from.length > 1;
    if (both) box(g, x + 6, y2 + 7, w2, 188, C.moss, { stroke: C.steel });
    leaf(g, x, y2, w2, 188, { sw: 1.8, stroke: C.cover });
    say(g, x + 38, y2 + 52, i + 1, 36, { w: 800 }); t.forEach((line, k) => say(g, x + 38, y2 + 92 + k * 26, line, 20, { w: 700 }));
    say(g, x + 38, y2 + 164, `${mal('이전')} ${from.join(mal(', '))}`, 20, { w: both ? 700 : 500, fill: C.pencil });
  });
});

/* 월별 기간: 괘선 한 줄이 1일이고, 값은 구멍의 높이다. */
draw(function dayArt() {
  const g = $id('ruled-days'), rows = DATA.days; if (!g || !rows) return;
  const X0 = i => 1370 / rows.length * (i + 0.5); /* 시범 뒤의 막대는 변경 메모 아래에 머물도록 눈금을 정한다 */
  const step = 1370 / rows.length, w = Math.min(step - 14, 150), begun = Math.min(rows.length - 1, Math.max(1, Math.round(DATA.dayStart) || 1)), memo = (DATA.dayNotes || []).map(([i, t], k) => { const at = Math.min(rows.length - 1, Math.max(0, Math.round(i) || 0)), a = Math.min(1130, k ? X0(at) - w / 2 + 10 : step * begun + 14); return { y: 56 + k * 36, a, b: a + kan(`${rows[at][0]}: ${t}`) * 15.5 }; }), peak = Math.max(1, ...rows.map(r => r[1])), low = Math.max(0, Math.min(...rows.filter(r => r[1] != null).map(r => r[1]))), unit = Math.min(314 / peak, 192 / Math.max(peak - low, peak * 0.2), ...rows.flatMap((r, i) => memo.filter(m => r[1] > 0 && X0(i) + 34 > m.a && X0(i) - 34 < m.b).map(m => (360 - (i === rows.length - 1 ? 40 : 21) - m.y) / r[1]))), lip = 372, X = i => step * (i + 0.5), Y = v => lip - Math.max(0, v) * unit, last = rows.length - 1, every = Math.ceil(peak / 14);
  const cutAt = Math.min(last, Math.max(1, Math.round(DATA.dayStart) || 1)), early = rows.slice(0, cutAt), avg = early.filter(r => r[1] != null).reduce((a, r, _, l) => a + r[1] / l.length, 0), tag = r => r[1] == null ? mal('자료 없음') : peak < 100 ? so(r[1], rows.map(v => v[1])) : won(r[1]);
  /* 속지: 밖으로 나온 길이가 값이고, 가로줄 한 칸이 1일이다. */
  rows.forEach((r, i) => {
    if (r[1] == null) return;
    const x = X(i) - w / 2, top = Y(r[1]), end = i === last;
    box(g, x, top, w, lip - top + 6, C.leaf, { stroke: end ? C.stamp : C.steel, 'stroke-width': end ? 3 : 1.4 });
    for (let d = every; d < r[1]; d += every) rule(g, x + 1, Y(d), x + w - 1, Y(d), C.edge, 1.4);
    if (r[1] * unit > 40) punch(g, x + 14, top + 18, 5.5);
  });
  /* 앞표지: 끼운 부분은 점선으로만 비친다. */
  box(g, -8, lip, 1386, 224, C.cover, { rx: 6 }); box(g, -8, lip, 1386, 224, 'url(#bn-cloth)', { rx: 6 }); box(g, -8, lip, 1386, 7, C.deep);
  rows.forEach((r, i) => {
    const x = X(i) - w / 2, end = i === last, dip = (peak - r[1]) * unit;
    if (dip > 6) put(g, 'path', { d: `M${x} ${lip + 8}V${lip + dip}H${x + w}V${lip + 8}`, fill: 'none', stroke: end ? '#F0C27A' : C.moss, 'stroke-width': end ? 3 : 1.6, 'stroke-dasharray': '6 5' });
    say(g, X(i), 586, r[0], 20, { at: 'middle', w: end ? 800 : 600, fill: C.leaf });
    say(g, X(i), Y(r[1]) - 12, end ? tag(r) + mal('일') : tag(r), end ? 44 : 25, { at: 'middle', w: 800, fill: end ? C.stampInk : C.ink });
  });
  const [head, begin, key] = DATA.dayHead || [mal('처음 평균'), '', ''], cut = step * cutAt;
  say(g, 7, 16, `${head} ${early.every(r => r[1] == null) ? mal('자료 없음') : so(avg) + mal('일')}`, 24, { w: 800 });
  rule(g, cut, 0, cut, lip, C.cover, 2, { 'stroke-dasharray': '3 5' }); { const last = Y(rows.at(-1)[1]) - 62 > 200 ? Infinity : 1363 - 270, tight = cut + 14 + kan(begin) * 15 > last; say(g, tight ? cut - 14 : cut + 14, 16, begin, 20, { w: 700, at: tight ? 'end' : 'start' }); }
  (DATA.dayNotes || []).map(([i, t]) => [Math.min(last, Math.max(0, Math.round(i) || 0)), t]).forEach(([i, t], k) => { const y = 50 + k * 36, x = X(i) - w / 2 + (k ? 0 : 8); if (k) rule(g, x, y - 14, x, Y(rows[i][1]), C.steel, 1.4); say(g, Math.min(1130, k ? x + 10 : cut + 14), y, `${rows[i][0]}: ${t}`, 20, { w: 600, clear: C.leaf }); });
  const cutoff = Y(rows[last][1]) - 62; say(g, 1363, cutoff > 200 ? 170 : 20, `${mal('평균보다')} ${so(avg - rows[last][1])}${mal('일 짧아짐')}`, 22, { at: 'end', w: 800, fill: C.stampInk });
  say(g, 14, 452, key, 20, { w: 600, fill: C.leaf });
});

/* 회수 기간: 속지 묶음 하나가 한 달의 절감 금액이다. */
draw(function slabArt() {
  if (!DATA.sites || !$id('slab-chart')) return;
  const g = $id('slab-chart'), e = DATA.expand, hours = s => full(s.cases, e.minutes) ? s.cases * e.minutes / 60 : null, month = DATA.sites.reduce((a, s) => a + hours(s), 0) * e.wonPerHour, cost = sumOf(DATA.sites, 'cost') + e.common;
  /* 건수, 시간, 금액 가운데 빈 값이 있으면 회수 기간을 셈하지 않는다 */
  const sure = full(e.minutes, e.wonPerHour, e.common, ...DATA.sites.flatMap(s => [s.cases, s.cost])), none = !sure || !(month > 0 && cost > 0), unit = (v, u) => v == null ? mal('자료 없음') : won(v) + u, man = v => v >= 10000 && mal('만 원') === '만 원' ? `${Math.floor(v / 10000)}억${v % 10000 ? ` ${won(v % 10000)}만` : ''} 원` : unit(v, mal('만 원')), count = none ? 0 : Math.min(120, Math.ceil(cost / month)), base = 552, k = none ? 0 : 480 / (count * month), Y = v => base - v * k, x = 104, w = 300;
  box(g, 0, base, 600, 8, C.cover);
  for (let m = 1; m <= count; m++) {
    const top = Y(m * month), h = month * k, last = m === count;
    for (let j = 0; j < 7; j++) box(g, x + ((j * 3 + m) % 4), top + 4 + j * (h - 6) / 7, w, (h - 6) / 7 - 1.6, last ? C.stamp : C.cover, { stroke: last ? C.stampInk : C.deep, 'stroke-width': 0.8 });
    say(g, x - 18, top + h / 2 + 7, `${m}${mal('개월')}`, 20, { at: 'end', w: last ? 800 : 600, fill: last ? C.stampInk : C.ink });
    if (m < count) say(g, x + w + 18, top + h / 2 + 7, won(m * month), 20, { w: 600, fill: C.pencil });
  }
  const cy = Y(cost); rule(g, x - 16, cy, 590, cy, C.ink, 3); say(g, 590, cy + 27, `${mal('비용')} ${won(cost)}`, 21, { at: 'end', w: 800 }); say(g, x + w + 18, Y(count * month) + (none ? 60 : 8), none ? `${mal('회수 기간')} ${mal('자료 없음')}` : `${count}${mal('개월 누적')} ${won(count * month)}`, 20, { w: 700, fill: C.stampInk }).style.cssText += `;paint-order:stroke;stroke:${C.leaf};stroke-width:6px`;
  say(g, 0, 26, `${mal('묶음 1개 = 한 달 절감 금액')} ${unit(full(e.minutes, e.wonPerHour) ? month : null, mal('만 원'))}`, 20, { w: 700 }); say(g, 0, 588, sure ? `${mal('회수 기간')} ${won(cost)} ÷ ${won(month)} = ${none ? mal('자료 없음') : `${mal('약')} ${so(cost / month)}${mal('개월')}`}` : `${mal('회수 기간')} ${mal('자료 없음')}`, 20, { w: 600, fill: C.pencil });
  const line = s => `<tr><th>${s.name}</th><td class="fig">${unit(s.cases, mal('건'))}</td><td class="fig">${unit(hours(s), mal('시간'))}</td><td class="fig">${unit(full(hours(s), e.wonPerHour) ? hours(s) * e.wonPerHour : null, mal('만 원'))}</td><td class="fig">${man(s.cost)}</td></tr>`;
  $id('site-table').innerHTML = `<colgroup><col style="width:21%"><col style="width:17%"><col style="width:19%"><col style="width:21%"><col style="width:22%"></colgroup><thead><tr><th>${mal('사업장')}</th><th class="fig">${mal('월 접수')}</th><th class="fig">${mal('월 절감')}</th><th class="fig">${mal('월 환산 금액')}</th><th class="fig">${mal('일회성 비용')}</th></tr></thead><tbody>${DATA.sites.map(line).join('')}<tr><th>${mal('공통 교육')}</th><td class="fig">${mal('없음')}</td><td class="fig">${mal('없음')}</td><td class="fig">${mal('없음')}</td><td class="fig">${man(e.common)}</td></tr></tbody><tfoot><tr><th>${mal('합계')}</th><td class="fig">${won(sumOf(DATA.sites, 'cases'))}${mal('건')}</td><td class="fig">${unit(e.minutes == null ? null : DATA.sites.reduce((a, s) => a + hours(s), 0), mal('시간'))}</td><td class="fig">${unit(full(e.minutes, e.wonPerHour) ? month : null, mal('만 원'))}</td><td class="fig">${man(cost)}</td></tr></tfoot>`;
});

/* 일정: 사업장마다 속지 한 장, 뒤 사업장이 앞 사업장의 아래로 겹쳐 내려간다. */
draw(function rolloutArt() {
  if (!DATA.rollout || !$id('rollout-leaves')) return;
  const g = $id('rollout-leaves'), L = Math.max(96, ...DATA.rollout.map(r => kan(r.name) * 21 + 12)), months = 9, mw = (1370 - L) / months, X = (m, d = 1) => L + mw * Math.min(months, Math.max(0, Math.min(months - 1, m) + (Math.min(31, d) - 1) / 30.5)), top = 40, lane = 318 / DATA.rollout.length, H = Math.min(96, lane - 10), low = (96 - H) / 3.4;
  for (let m = 0; m < months; m++) { say(g, X(m) + mw / 2, 22, DATA.monthNames?.[m] ?? `${m + 1}${mal('월')}`, 20, { at: 'middle', w: 600 }); rule(g, X(m), 32, X(m), top + 318, C.edge); }
  const wrap = DATA.wrapUp || [months - 1, 30, '', ''], end = X(wrap[0], wrap[1]), foot = top + 318;
  rule(g, X(months), 32, X(months), top + 318, C.edge); rule(g, 0, 32, 1370, 32, C.cover, 2);
  DATA.rollout.forEach((r, i) => {
    const y = top + i * lane, go = X(r.go[0], r.go[1]), chk = X(r.check[0], r.check[1]);
    say(g, 0, y + H / 2 + 8, r.name, 22, { w: 700 });
    box(g, X(r.prep) + 3, y + 5, go - X(r.prep) - 3, H - 10, C.leaf, { stroke: C.pencil, 'stroke-width': 1.4, 'stroke-dasharray': '6 5' }); say(g, X(r.prep) + 20, y + H / 2 + 7, mal('준비'), 20, { w: 600 });
    [8, 4, 0].forEach(o => box(g, go + o, y + 2 + o, end - go - 8, H - 12, C.moss, { stroke: C.cover, 'stroke-width': 1.2 }));
    say(g, Math.min(1240, go + 14), y + H / 2 + 4, r.go[2], 20, { w: 700 });
    put(g, 'circle', { cx: chk, cy: y + 30 - low, r: 13, fill: C.stamp, stroke: C.stampInk }); put(g, 'circle', { cx: chk, cy: y + 30 - low, r: 5, fill: C.leaf }); const near = Math.min(1240, go + 14) + pok(r.go[2], 20) > chk - pok(r.check[2], 20) / 2 - 8, cw = pok(r.check[2], 20); say(g, near ? Math.min(end - cw / 2 - 14, Math.max(go + cw / 2 + 14, chk)) : chk, near ? y + H - 18 : y + 67 - low * 1.6, r.check[2], 20, { at: 'middle', w: 700, clear: C.moss });
  });
  rule(g, end + 8, 32, end + 8, foot + 3, C.ink, 2); say(g, 1370, foot + 25, `${wrap[2]} ${wrap[3]}`, 20, { at: 'end', w: 700 });
  put(g, 'circle', { cx: L + 12, cy: foot + 19, r: 9, fill: C.stamp, stroke: C.stampInk }); put(g, 'circle', { cx: L + 12, cy: foot + 19, r: 3.5, fill: C.leaf }); say(g, L + 30, foot + 25, mal('점검일') + (DATA.passRule ? (mal(', 통과 기준은') + ' ') + DATA.passRule : ''), 20, { w: 600, fill: C.pencil });
});

/* 마무리: 바인더 안쪽의 큰 링 세 개가 할 일 세 줄을 묶는다. */
draw(function finaleArt() {
  const g = $id('finale-art'), ask = DATA.ask; if (!g || !ask) return;
  box(g, 0, 0, 1600, 900, 'url(#bn-cloth)'); box(g, 0, 0, 1600, 34, 'url(#bn-steel)', { stroke: '#4B5751' });
  [16, 8, 0].forEach(o => box(g, 60 + o / 2, 58 + o, 1480, 566, C.leaf, { stroke: C.steel }));
  [260, 620, 980, 1340].forEach(x => { punch(g, x, 92, 15, C.cover); const d = `M${x} 18C${x + 52} 18 ${x + 52} 92 ${x} 92`; [['#4B5751', 20], ['#8D9893', 15.6], ['#C9D0CC', 8.8], ['#F8FAF8', 2.8]].forEach(([stroke, sw]) => put(g, 'path', { d, fill: 'none', stroke, 'stroke-width': sw, 'stroke-linecap': 'round' })); });
  $id('finale-money').innerHTML = ask.money.map(([k, v, s]) => `<div><dt>${k}</dt><dd>${v}</dd><small>${s}</small></div>`).join('');
  $id('finale-sign').innerHTML = ask.sign.map(k => `<span data-who="${k}"></span>`).join('');
  $id('finale-tabs').innerHTML = ask.tabs.map(([d, t, w]) => `<li><span class="due">${d}</span><span class="todo">${t}</span><span class="who">${w}</span></li>`).join('');
});

/* 마지막 점검. 계산하지 못한 숫자는 "자료 없음"으로 바꾸고, 장 밖으로 나간 글자는 안쪽 끝으로 옮긴다.
   보통의 자료에서는 아무것도 바꾸지 않는다. 바꾼 글자가 있으면 콘솔에 개수를 남긴다. */
(function tidy() {
  var bad = 0, moved = 0;
  function walk(slide, fn) { var w = document.createTreeWalker(slide, 4), list = [], n; while ((n = w.nextNode())) if (n.data.trim() && !/^(STYLE|SCRIPT|TITLE)$/i.test(n.parentNode.tagName)) list.push(n); list.forEach(fn); }
  function box(n) { var g = document.createRange(); g.selectNodeContents(n); return g.getBoundingClientRect(); }
  function out(q, f) { return q.width && (q.left < f.left - 2 || q.right > f.right + 2 || q.top < f.top - 2 || q.bottom > f.bottom + 2); }
  function pull(n, slide) {
    var f = slide.getBoundingClientRect(), q = box(n), e = n.parentNode, pad = f.width * 0.012; if (!f.width || !out(q, f)) return;
    var svg = e.ownerSVGElement, t = svg ? e.closest('text') : e; if (!t) return; moved++;
    if (q.width > f.width - pad * 2) { t.style.fontSize = parseFloat(getComputedStyle(t).fontSize) * (f.width - pad * 2) / q.width * 0.98 + 'px'; q = box(n); }
    var dx = q.left < f.left + pad ? f.left + pad - q.left : q.right > f.right - pad ? f.right - pad - q.right : 0, dy = q.top < f.top + pad ? f.top + pad - q.top : q.bottom > f.bottom - pad ? f.bottom - pad - q.bottom : 0;
    if (!svg) { var was = (t.style.translate || '0 0').split(' ').map(parseFloat); t.style.translate = ((was[0] || 0) + dx) + 'px ' + ((was[1] || 0) + dy) + 'px'; return; }
    var m = t.parentNode.getScreenCTM(); if (!m) return; m = m.inverse();
    t.setAttribute('transform', 'translate(' + (m.a * dx + m.c * dy) + ' ' + (m.b * dx + m.d * dy) + ') ' + (t.getAttribute('transform') || ''));
  }
  function run() { document.querySelectorAll('.slide').forEach(function (s) {
    walk(s, function (n) { if (/NaN|Infinity|undefined/.test(n.data)) { bad++; n.data = mal('자료 없음'); } });
    /* 빈 값에 단위가 붙어 찍힌 글자(null곳)는 자료 없음으로 바꾸고, 넓어진 만큼 글자를 줄인다 */
    walk(s, function (n) { if (!/(^|[^A-Za-z])null(?![A-Za-z])/.test(n.data)) return; var t = n.parentNode, w = box(n).width, z = parseFloat(getComputedStyle(t).fontSize); n.data = n.data.replace(/[-+\u2212]?null[^\s,)(\/×·~<>]*/g, mal('자료 없음')); var v = box(n).width, p = Math.max(w * 1.25, w * 18 / z * 2.2); if (v > p && z > 20) t.style.fontSize = Math.max(18 * z / parseFloat(getComputedStyle(t).fontSize), z * p / v) + 'px'; });
    walk(s, function (n) { pull(n, s); });
  }); if (bad || moved) console.info('점검: 자료 없음 ' + bad + '개, 안으로 옮긴 글자 ' + moved + '개'); }
  run();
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


