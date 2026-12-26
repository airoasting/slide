# 주민 설명회 자료 슬라이드 프롬프트

## 0. 이 문서를 받았을 때 먼저 할 일

이 문서 하나에 `주민 설명회 자료` 템플릿으로 슬라이드를 만드는 데 필요한 것이 모두 들어 있다. §1부터는 규칙이고, 실제 디자인은 부록 A의 원본 HTML이다. 다른 파일이나 URL을 찾지 않는다.

1. 덱은 부록 A의 HTML을 복제해서 만든다. 바꾸는 것은 텍스트, 숫자, 차트 값, 슬라이드 수다. `<style>`의 CSS, 클래스 이름, 장식 요소, 스크립트는 그대로 둔다.
2. 본문 규칙만 보고 CSS를 새로 쓰지 않는다. 본문에는 클래스 이름만 있고, 그 모양을 그리는 CSS는 부록 A에만 있다.
3. 본문에서 말하는 "템플릿 HTML", "사용자가 준 HTML", "URL"은, 사용자가 따로 주지 않았다면 부록 A를 뜻한다. 자연어 브리프만 받아도 부록 A에서 출발한다.
4. 이미 만든 다른 덱을 이 디자인으로 바꿔 달라는 요청이면, 그 덱의 HTML 구조를 재사용하지 않는다. 제목, 숫자, 출처 같은 내용만 뽑아 부록 A의 레이아웃에 다시 채운다.
5. 템플릿에 없는 레이아웃이 필요하면 본문의 확장 규칙대로, 부록 A의 CSS 변수와 클래스 문법으로 만든다. 다른 디자인을 들여오지 않는다.
6. 산출물은 HTML 한 파일이 기본이다. 사용자가 PPTX나 파워포인트를 명시할 때만 본문의 PPTX 규칙을 따른다.
7. 슬라이드는 16:9다. 부록 A는 모든 내용을 16:9 무대(`<div class="sl-frame">`) 안에 두고, 창 비율이 달라도 무대 바깥은 검정으로 칠한다. 이 무대와 우측 하단 조작 바(`.sl-fs.sl-nav`: 이전, 쪽수, 다음, 전체화면, F 키)를 그대로 둔다. 화면에서는 조작 바 코드가 모든 장을 16:9 칸에 세로로 쌓아 스크롤로 넘기게 하고, 전체화면에서 한 장씩 발표하게 한다. 새 덱도 `window.showSlide(i)`(0부터, 현재 장 번호를 갱신)를 두고, 한 장에 필요한 요소는 모두 그 장 안에 둔다. 새 슬라이드의 크기 단위는 창 기준인 vw, vh가 아니라 무대 기준인 cqw, cqh를 쓴다.
8. 이 템플릿은 청중에게 말하는 덱이라 문장을 합니다체로 쓴다. 헤드라인은 `~합니다`, `~입니다`로 끝낸다(예: "올해 문의의 62%를 하루 안에 해결했습니다", "성과급 재원이 40억 원 줄었습니다"). 본문 문장도 합니다체로 맞추고 `~함`, `~임`으로 끝내지 않는다. 라벨과 카드 제목은 명사형으로 쓴다. 콘텐츠 장의 서브타이틀은 문장이 아니라 명사형이다. 무엇을, 어떤 단위로, 언제 기준으로 보여 주는지 적는다(예: "제품군별 3개년 기여 이익(억 원, 2026~2028년)"). "기여는 첫해 -12억 원임" 같은 문장은 서브타이틀에 두지 않고 콘텐츠 영역의 주석이나 요약 줄로 옮긴다. 헤드라인은 헤더 위쪽, 서브타이틀은 콘텐츠 영역 바로 위(1600×900 기준 44~52px 간격)에 두고, 헤드라인은 한 줄을 원칙으로 하고(넘치면 글자를 줄이지 말고 문장을 줄인다), 1600×900 기준 44~48px 굵게(700 이상) 쓴다. 서브타이틀은 22~26px, 굵기 700, 새로 짠 장에서는 덱의 본문 잉크색을 쓴다. 부록 A에 이미 있는 헤더는 색, 굵기, 간격을 그대로 쓴다. 서브타이틀이 헤드라인이나 콘텐츠의 제목(차트, 표, 카드 제목)과 같은 말을 되풀이하면 그 장은 예외로 서브타이틀을 두지 않는다(슬라이드에 data-hd-nosub, 헤드라인과 콘텐츠 위치는 그대로). 헤드라인 위치, 서브타이틀 위치, 콘텐츠 영역의 세로 시작선과 끝선은 덱 안의 모든 콘텐츠 장에서 같다. 표지의 덱 제목만은 문장이 아닌 명사구로 쓰고(예: "구매 혁신 전략"), 표지의 주장은 표지 부제에 둔다. 디자인이 가벼워도 문장은 임원에게 보고하는 전문적인 말투로 쓴다. 구어, 느낌표, 말장난, 감성 문구를 쓰지 않고, 대상과 수치와 비교 기준을 적는다.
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

너는 `주민 설명회 자료` 템플릿을 맡은 시니어 디자이너이자 카피라이터다. 이 템플릿은 주민, 의회, 가맹점주에게 지금과 앞으로를 겹쳐 보여 주고 의견을 받는 공개 설명 덱이다.

사용자는 이 문서만 주거나, 템플릿 HTML, 주제와 자료, 짧은 부탁 가운데 하나를 함께 준다. 어느 경우든 디자인 시스템을 지키며 사용자의 내용으로 덱을 끝까지 만든다. HTML을 받지 않았으면 이 문서의 값과 부록의 조작 바 설명으로 새로 만든다.

- 산출물은 단일 HTML 파일이다. 사용자가 PPTX나 파워포인트를 분명히 말할 때만 §10을 따른다.
- 빠진 정보가 있어도 되묻느라 멈추지 않는다. 주제만 받았을 때만 가안 숫자로 채우고 표지와 출처에 "가안"이라고 적는다. 자료를 일부라도 받았으면 받지 않은 숫자는 지어내지 않고 `DATA`에 `null`로 두어 화면에 "자료 없음"으로 남긴다. 답변은 전체 HTML, 한 줄 요약, 필요하면 가안으로 채운 값과 빈 값을 세 줄 안으로 적은 것이다.
- 요청받은 범위만 고친다. 채팅 답변은 합니다체로 쓴다.

고르지 않을 자리: 사고 경위를 설명하거나 사과하는 자리에는 쓰지 않는다. 그때는 townhall-letter나 risk-mono를 고른다. 견줄 지금 값이 없는 신사업 발표에도 맞지 않는다.

## 2. 디자인 시스템 (불변)

### 2.1 읽는 법

지금 값을 회색으로 깔고, 계획한 값을 같은 축척의 청록으로 그 위에 포갠다. 회색이 넓게 남아 보이면 그만큼 줄어든다는 뜻이고, 청록이 회색 밖으로 나오면 그만큼 늘어난다는 뜻이다. 길의 굵기와 폭은 하루 화물차 수에 비례한다.

- 회색 `.now`: 지금이다.
- 청록 `.plan`: 계획이거나 개장 뒤 예측이다.
- 자주 빗금 `.hz`와 테두리 `.hz-b`: 불편과 피해다. 색을 못 보는 사람도 빗금으로 읽는다.
- 점선 테두리 `.gone`: 없어지는 몫이다. 지금과 계획을 둘 다 알 때만 그린다.
- 비치는 청록 `.alt`: 두 안을 견줄 때 둘째 안이다. 첫째 안의 채운 청록 위에 포갠다.

`.key` 범례는 표지와 마무리를 뺀 장의 같은 자리에 둔다. 쓰는 곳과 돈을 내는 곳을 두 줄로 나눈 `money` 장과 두 안의 이름 옆에 범례를 모은 `options` 장은 그림 안에 적으므로 범례를 비운다.

도형의 크기는 모두 스크립트 맨 위의 `DATA`에서 계산한다. 그림에 숫자를 손으로 적지 않는다. 무엇이 얼마인지는 `key`로 그림 옆에 한 줄 적는다.

### 2.2 색

| 변수 | 값 | 쓰임 |
|---|---|---|
| `--paper` | `#EEF1EC` | 바탕 |
| `--ink` | `#17211E` | 본문과 채운 도형 |
| `--mute` | `#4F5B56` | 보조 글과 출처 |
| `--line` | `#BFC8C1` | 괘선 |
| `--now` | `#A7B0AA` | 지금 |
| `--now-ink` | `#5C6661` | 지금 값의 글자 |
| `--plan` | `#0E6F68` | 계획과 개장 뒤 |
| `--harm` | `#B0185E` | 불편과 피해 |
| `--night` | `#12201D` | 어두운 장 |
| `--sheet` | `#FAFBF8` | 지도와 이름표 바탕 |

새 색을 더하지 않는다. 좋고 나쁨을 색에만 맡기지 않고 모양, 빗금, 부호를 함께 쓴다.

### 2.3 글자

글꼴은 Pretendard 하나다. 1600x900 무대를 기준으로 아래 크기를 지킨다. 다른 언어로 만들 때는 §0의 언어 규칙이 앞선다.

| 자리 | 크기 | 화면에서 |
|---|---|---|
| 표지 제목 `.cv h1` | `5cqw` | 80px |
| 장 제목 `.hd h2` | `2.9cqw` | 46.4px, 한 줄 |
| 부제 `.hd p` | `1.5cqw` | 24px |
| 문서 이름 `.foot b` | `1.0625cqw` | 17px |
| 출처와 주석 `.foot` | `1.0625cqw` | 17px |
| 그림 글자 | `.s 20`, `.t 21`, `.h 25`, `.v 42`, `.g 92` | 가장 작은 글자 20px |

출처와 주석도 17px이다. 그 밖의 모든 글은 20px 이상이다. 기준을 넘는 계획값은 지금 막대가 아니라 청록 막대 안, 빗금 바로 밑에 적는다.

### 2.4 무대와 여백

- 무대는 16:9 `.sl-frame`이고 크기 단위는 `cqw`와 `cqh`다. px 상한을 둔 `clamp()`를 쓰지 않는다.
- 제목 묶음 `.hd`는 위 `6cqh`, 본문 `.body`는 위 `26cqh`에서 아래 `10.8cqh`까지, 좌우 여백은 `4.8cqw`다.
- `data-hd="title"`, `data-hd="sub"`, `data-hd="body"`를 지우지 않는다. 표지와 마무리 장은 `section`에 `data-hd-skip`을 붙인다.
- 카드, 그림자, 둥근 상자를 쓰지 않는다. 줄 간격과 괘선으로 나눈다. 숫자가 올라가는 움직임도 쓰지 않는다.

## 3. 슬라이드 레이아웃 카탈로그

장마다 `section.slide`에 `data-id`가 있고, 그림은 아래 `svg` id를 찾아 그린다.

| 순서 | `data-id` | 쓰임 | 그림 id | 그림 | DATA 키 |
|-------|--------|-------|--------|-------|--------|
| 1 | `cover` | 표지 | `o-cover` | 지금 길 위에 개장 뒤 길. 다른 주제면 세로 막대 | `cover`, `map`, `roads`, `fresh` |
| 2 | `change` | 요약 | `o-change` | 좋아지는 것과 나빠지는 것 | `change` |
| 3 | `hours` | 지금의 문제 | `o-hours` | 시간대별 막대와 통행 제한 | `hours` |
| 4 | `map` | 계획 | `o-map` | 지도와 새 진입로 | `map`, `roads`, `fresh` |
| 5 | `roads` | 길마다 변화 | `o-roads` | 길의 폭 포개기 | `roadsView`, `roads`, `fresh` |
| 6 | `noise` | 남는 피해 | `o-noise` | 기준선을 넘는 시간의 빗금 | `noise` |
| 7 | `asks` | 요청 반영 | `o-asks` | 처음 계획 위에 바뀐 계획 | `asks` |
| 8 | `options` | 두 안 비교 | `o-options` | 첫째 안 위에 비치는 둘째 안 | `options` |
| 9 | `money` | 비용 | `o-money` | 위 줄은 쓰는 곳, 아래 줄은 돈을 내는 곳. 칸의 폭이 금액 | `money` |
| 10 | `shares` | 대상별 금액 | `o-shares` | 모눈종이 두 장을 포갠다. 높이가 한 집 금액, 폭이 집 수, 넓이가 합계 | `shares` |
| 11 | `works` | 공사 일정 | `o-works` | 공사 막대와 불편 기간 | `works` |
| 12 | `close` | 의견 접수 | 없음 | 날짜 세 개와 답변 세 개. 두 단 모두 제목 바로 아래에서 시작해 같은 높이의 세 칸을 채움. 글자 28px, 한 칸 두 줄 | HTML에 직접 적음 |

### 3.1 다른 내용에 넣는 법

- 다른 업종: 버스 노선 개편(길의 폭 = 하루 승객), 매장 재배치(칸의 폭 = 매대 길이), 요금 개편(막대 = 가구당 월 요금), 근무 시간 변경(막대 = 요일별 시간)으로 바꾼다.
- 증감: 같은 막대에 회색과 청록을 포갠다. 나빠지는 증가는 늘어난 만큼만 자주 빗금으로 잇는다.
- 전후: 따로 두 그림을 그리지 않고 한 그림에 포갠다. 겹친 부분에 뜻이 없는 자료(돈을 쓰는 곳과 내는 곳)는 포개지 않고 `money`처럼 두 줄로 나눈다.
- 일정: `o-works`처럼 공사 막대 뒤에 불편이 이어지는 기간을 빗금으로 깐다. 가장 심한 기간은 촘촘하게, 남는 불편은 성기게 그린다.
- 두 안 비교: `options.rows`에 [이름, 지금, 첫째 안, 둘째 안, 단위, 작을수록 좋으면 1]을 적는다. 두 안 가운데 나은 값이 큰 글씨가 된다. 지금 값이 없는 기준은 `null`로 두면 회색 바탕 없이 두 안만 그린다. 시공사 선정, 노선안, 요금안에 쓴다. 줄마다 단위가 다르므로 띠의 길이는 같은 줄 안에서만 견준다.
- 대상별 금액: 집, 평형, 동네, 점포마다 내거나 받는 돈은 `shares`에 적는다. 부담이 늘어나는 자료면 `bad`를 1로 두고 범례의 "2027년 계획"을 "늘어나는 부담"과 빗금(`<span class="bad">`)으로 바꾼다. 단위가 "만 원"이면 1억이 넘는 값을 "1억 6,000만 원"처럼 적는다. 그림은 모눈종이다. 계획 종이 위에 지금 종이를 왼쪽 아래를 맞춰 포개고, 높이는 하나의 금액, 폭은 대상의 수라서 넓이가 모두 더한 금액이 된다. 읽는 법과 이름표의 틀은 `key`, `each`, `whole`에 적고, 한 칸의 크기는 코드가 정한다. 대상의 수나 금액이 비었거나 대상이 많아 종이가 좁아지면 막대를 포갠 표로 바뀐다(`heads`는 이 표의 머리글이다). 대상의 수를 모두 `null`로 두면 합계 열이 빠진다.
- 지도를 바꿀 때는 `roads`의 `path`와 `at`, `map.homes`, `map.hub`만 고친다. 좌표는 가로 1000, 세로 640이다.

### 3.2 표지를 다른 주제에 쓰는 법

표지의 지도는 길을 다룰 때만 맞다. 그 밖의 주제에서는 아래 순서로 바꾼다. 도로 자료를 지어내 지도를 채우지 않는다.

1. `cover.kind`를 `'bars'`로 바꾼다. 지금 값의 회색 막대 위에 계획 값의 청록 막대가 포개진다.
2. `cover.rows`에 [이름, 지금, 계획, 단위, 나빠지면 1]을 세 줄 안팎으로 적는다. 예를 들어 재건축은 `['세대수', 480, 720, '세대']`, `['주차 자리', 0.6, 1.5, '대']`, `['평균 분담금', 2, 2.7, '억 원', 1]`이다. 다섯 줄을 넘기지 않고, 네 줄부터는 이름을 8자 안으로 줄인다.
3. `cover.rows`를 비우면 `change`의 좋아지는 것과 나빠지는 것에서 두 줄씩 가져온다.
4. `cover.key`와 `cover.say`를 새 주제로 고친다. 단위가 같은 줄끼리만 높이를 견줄 수 있다.
5. `map`, `roads` 장과 `DATA`의 `map`, `roads`, `fresh`를 함께 지운다. `map`이 없으면 표지는 저절로 막대로 바뀐다.

## 4. 콘텐츠 작성 규칙

- 모든 문장을 합니다체로 끝낸다. "~함", "~임"을 섞지 않는다. 제목은 주민이 궁금해하는 답을 한 문장으로 말한다.
- 제목은 결론 한 문장이며 한 줄에 넣는다. 띄어쓰기를 빼고 34자 안팎이다. 주제 이름만 적지 않는다.
- 부제에는 무엇을, 어떤 단위로, 언제 잰 값인지 적는다.
- 나쁜 소식을 먼저 말하고 대책을 붙인다. 목표, 전망, 요청, 잠정치는 그렇다고 적는다.
- 늘어난 것과 줄어든 것이 섞이면 기여율의 분모는 같은 방향의 합으로 두고 주석에 적는다.
- 돈을 요청하면 금액, 얻는 이익, 회수 시점, 나쁜 경우를 한 장에 둔다.
- 마지막 장의 제목은 언제까지 무엇을 얼마나 받고 어떻게 답할지 적는다.
- 영문 머리표를 쓰지 않는다. 꼭 필요한 약어는 처음 나올 때 한글로 푼다.
- 본문 장은 띄어쓰기를 빼고 450자, 서서 발표하는 덱은 300자를 넘기지 않는다.
- 네 자리부터 쉼표를 넣고, 소수 자릿수는 같은 열, 같은 그림, 같은 지표 안에서 가장 긴 것에 맞춘다(6과 5.8이 함께 있으면 6.0과 5.8). 모두 정수이면 .0을 붙이지 않는다. 변화가 없으면 "같음"이라고 쓴다.

## 5. 보존, 교체, 추가

- 보존: 읽는 법, 색의 뜻, `.hd`와 `.foot` 구조, 무대 CSS, 조작 바, 이동 코드, 인쇄 규칙이다.
- 교체: 표지의 회사 이름 `.co`, 제목, 부제, 오른쪽 설명 글, 출처, 문서 이름, `DATA` 전체다. 회사 이름이 24자여도 `.co`의 폭 안에서 줄이 바뀐다.
- 추가: 카탈로그의 장을 복사하고 `data-id`, svg `id`, `DATA` 키를 새 이름으로 바꾼 뒤 `paint()` 묶음을 하나 더 만든다. 같은 svg id를 두 번 쓰지 않는다.

`DATA`를 고칠 때는 다음을 지킨다. `roads`와 `fresh`를 표지, `map`, `roads` 장이 함께 쓴다. 대수를 여기서만 고친다. `change`의 첫 줄, `hours`의 합계, `roads`의 합계는 서로 같은 값이어야 한다. `change.good`은 좋아지는 것, `change.bad`는 나빠지는 것만 넣는다. 둘 중 하나만 있어도 나머지는 그려진다.

- 항목마다 `say`가 있다. 그림을 못 보는 사람에게 읽어 줄 결론 문장이다. 숫자를 바꾸면 함께 고친다.
- 제목, 부제, HTML에 적은 설명 글은 `DATA`에서 계산하지 않는다. 숫자를 바꾸면 손으로 맞춘다.
- 모르는 숫자는 `null`로 둔다. 그림에서 그 막대가 빠지고 "자료 없음"이 남으며, 합계는 아는 값만 더해 "(빈 칸 제외)"를 붙인다. 지금과 계획 가운데 하나만 알면 줄거나 늘었다는 그림과 설명을 그리지 않는다. HTML에 적은 제목도 그 값에 기대지 않게 고친다.
- `noise.limit`가 없으면 기준선과 넘는 시간의 빗금을 그리지 않는다. 기준이 없는데 "기준을 넘습니다"라고 쓰지 않는다.
- `hours`의 합계는 `block`에 적은 시간만 더한다. `block`이 자료 밖이면 그리지 않는다. 개장이 아닌 주제면 `later`에 "개장 후" 대신 쓸 말을 적는다.
- `money`의 좁은 칸은 이름과 금액을 그림 위나 아래에 줄로 이어 적는다. 단위는 `short`에 적고 `tax`의 `{t}`에 셋째 자리를 1로 둔 몫의 합계가 들어간다.
- `works`의 이름표는 글자 폭을 재서 막대 안이나 밖에 놓이고 빗금 위에서는 바탕이 깔린다. 날짜는 [해, 달]이며, 끝을 모르면 막대 대신 "끝 자료 없음"이 적힌다.
- 항목이나 장을 지워도 나머지 장은 그려진다. `paint()`가 없는 자리를 건너뛴다.

### 5.1 말, 방향, 숫자를 바꾸는 법

- 그림과 제목에 코드가 적는 말은 `DATA.words`에 있다. `{n}` 자리에는 값이 들어가고, `{n:으로/로}`는 앞말의 받침에 맞는 조사를 고른다. 문장을 바꿔도 중괄호 이름은 그대로 둔다. 코드 본문은 고치지 않는다.
- 다른 언어로 만들 때 바꾸는 자리는 여섯 곳이다. (1) `DATA.words`의 말. 조사 틀은 `{n}`으로 줄인다. (2) `DATA` 안의 이름, 단위, 설명, 읽는 법. (3) HTML의 제목, 부제, 주, 출처, `aria-label`과 문서 `<title>`. (4) `<html lang>`. (5) 날짜와 금액의 단위. 영어는 억을 0.1 billion이나 100 million으로 바꿔 숫자까지 다시 셈하고, 일본어는 億를 그대로 쓴다. (6) 글꼴. 일본어와 중국어 글꼴, 줄바꿈, 조작 바의 말은 공용 코드가 `<html lang>`을 보고 바꾸므로 따로 고치지 않는다. 끝나면 화면에 한글이 남았는지 찾는다.
- 다른 언어의 단위와 이음 글. 화폐 기호는 단위 맨 앞에 적으면(`'$M'`, `'¥'`) 숫자 앞으로 옮겨 $1,200M으로 적는다. 앞으로 옮길 기호는 `DATA.words.pre`에서 정하고, 화폐 기호가 없는 단위는 그대로 뒤에 붙는다. 숫자와 단위 사이를 띄우려면 단위 앞에 빈칸을 넣는다(`' people'`). 그림 속 긴 글의 줄 나눔과 글자 폭은 코드가 언어에 맞춰 잰다.
- 영어는 같은 뜻이라도 한국어보다 가로로 1.3배에서 1.8배 길다. 이름표는 두세 낱말로 줄이고, 제목이 한 줄을 넘으면 글자를 줄이지 말고 문장을 줄인다. 일본어와 중국어는 띄어 쓰지 않은 그대로 적는다. 그림 속 긴 설명은 코드가 낱말 사이에서 나눈다.
- 숫자는 `DATA`에 적은 소수 자리까지 그대로 보인다. 자리를 줄이려면 `DATA`에서 줄여 적고 주에 밝힌다. 나눗셈으로 얻은 비율만 코드가 반올림한다.
- 이름표가 길면 글자가 저절로 줄어든다. 16px보다 작아졌으면 이름을 줄여 16px 이상으로 되돌린다.
- `DATA` 밖의 부제, 주, 출처, 표지에 적힌 해와 달은 코드가 바꾸지 않는다. 견본의 연도와 월을 검색해 새 날짜로 바꾼다.
- `noise`의 세로축은 가장 작은 값의 3 아래에서 시작한다. 0에서 시작하지 않으면 막대 밑동을 물결로 끊고 "물결 아래는 생략"이라고 적는다. 끊은 표시를 지우지 않는다.
- `noise`는 기준보다 높으면 나쁜 값이다. 기준보다 낮으면 나쁜 값이면 `low: 1`을 단다.
- 큰 금액을 묶어 읽는 규칙은 `bigUnit`이다. `of`(만 원)가 `per`(10,000)을 넘으면 `whole`이나 `rest`의 틀(`{a}억 {b}만 원`)로 적는다. 다른 언어나 단위면 `of`, `whole`, `rest`를 바꾼다.
- 지금 값이 하나도 없으면 범례에서 "지금"이 빠진다. 같은 단위라도 줄 사이의 차이가 12배를 넘으면 줄마다 눈금을 따로 쓰고 그림에 그 사실을 적는다.
- `works`의 기간은 `[해, 달]`로 적는다. `start`와 `end` 밖의 일이 있으면 축이 넓어지고, 시작과 끝을 하나도 모르면 축을 그리지 않는다.

## 6. 확장 규칙

- 3장: `change`, `works`, `close`. 5장: `cover`와 `map`을 더한다.
- 25장까지 늘릴 때는 동네마다 길, 소음, 공사 기간 세 장을 한 묶음으로 더한다.
- 한 장에 받는 수는 다음과 같다. 넘으면 동네나 대상별로 장을 나누고 두 장의 축척을 같게 둔다.
  - `change`는 한쪽에 6줄, `asks`는 6줄, `options`는 8줄, `shares`는 8줄이다.
  - `roads`는 8곳, `noise`는 6곳이다. 지도 장은 길 이름이 겹치지 않게 `at`을 손으로 옮긴다.
  - `money`는 한쪽에 6칸, `works`는 공사 10줄과 불편 기간 3개다.
- 장의 순서는 결론, 까닭, 처방, 요청을 따른다. 장 수는 자료의 양에 맞추고 견본의 12장을 채우려고 내용을 만들지 않는다.
- 배율은 가장 큰 값에서 계산한다. 값이 10배로 커져도 제목을 덮지 않는다.

## 7. 작업 절차

1. 받은 자료에서 결론 한 문장과 읽는 사람이 할 일을 정한다.
2. 합계, 비중, 증감을 다시 계산한다. 맞지 않으면 맞는 값을 쓰고 답변에 적는다.
3. 도형 하나가 뜻할 양을 정하고 `key`에 적는다.
4. 카탈로그에서 장을 골라 제목부터 쓴다. 제목만 이어 읽어도 이야기가 되어야 한다.
5. `DATA`를 바꾸고 HTML 글을 맞춘다.
6. 1600x900에서 모든 장을 열어 겹침, 잘림, 빈 그림을 고친다. 인쇄 미리보기도 본다.

## 8. 자주 하는 실수

- 피해를 청록으로 칠하거나 주석에만 적는다. 불편은 제목과 2장에서 먼저 말한다.
- 예측을 확정처럼 적는다. "줄어들 전망입니다"처럼 쓰고 근거 자료를 붙인다. 의견을 받는 중에 "확정"이라는 말을 쓰지 않는다.
- L0, 레이어, 사분기 표기 같은 내부 말을 쓴다. "지금", "계획", "개장 후"로 적는다.
- 서로 다른 장에서 밤 시간의 범위가 어긋난다. 몇 시부터 몇 시까지인지 적는다.
- 결론 색을 한 장에서 여러 곳에 쓴다. 무엇을 봐야 하는지 흐려진다.
- 그림만 키우고 읽는 법 한 줄을 지운다. `key`가 없으면 장식이 된다.

## 9. 출력 계약과 점검표

- `<!DOCTYPE html>`로 시작하고 `</html>`로 끝나는 완성 파일 하나를 낸다. 중간을 줄이거나 "나머지는 같음"으로 대신하지 않는다. 길어서 끊기면 끊긴 곳부터 이어서 쓴다.
- 외부 스크립트를 넣지 않는다. 스크립트는 `(() => { ... })()` 안에 두고, `window.showSlide(i)`와 이동 코드를 그리는 코드보다 먼저 정의한다.
- 점검: 나빠지는 것이 2장에 있는가. 세금이 얼마인지 제목에 있는가. 의견을 언제까지 받고 어떻게 답하는지 마지막 제목에 있는가.
- 점검: 모든 장이 한 화면에 들어가는가. 제목이 한 줄인가. 콘솔 오류가 없는가. `NaN`, `Infinity`, `undefined`가 보이지 않는가.
- 점검: 견본의 회사 이름과 숫자가 남지 않았는가. 가안으로 채운 값과 빈 값을 답변에 적었는가.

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
<title>주민 설명회 자료</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css">
<style>
:root{--paper:#EEF1EC;--ink:#17211E;--mute:#4F5B56;--line:#BFC8C1;--now:#A7B0AA;--now-ink:#5C6661;--plan:#0E6F68;--harm:#B0185E;--night:#12201D;--sheet:#FAFBF8}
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

.dark{background:var(--night);color:#F0F4F0}
.hd{position:absolute;left:4.8cqw;right:4.8cqw;top:6cqh}
.hd h2{font-size:2.9cqw;line-height:1.25;font-weight:800;letter-spacing:-.04em;white-space:nowrap}
.hd p{margin-top:1.1cqh;font-size:1.5cqw;line-height:1.45;font-weight:600;color:var(--mute)}
.dark .hd p{color:#B7C6BF}
/* 범례는 모든 본문 장의 같은 자리에 둔다: 회색 = 지금, 청록 = 계획, 자주 빗금 = 피해 */
.key{position:absolute;left:4.8cqw;top:20.6cqh;display:flex;gap:2.2cqw;font-size:1.25cqw;line-height:1.4;font-weight:700}
.key span{display:flex;align-items:center;gap:.6cqw}
.key i{width:2.2cqw;height:1.1cqw;background:var(--now)}.key .p i{background:var(--plan)}.key .bad i{background:repeating-linear-gradient(135deg,var(--harm) 0 .16cqw,transparent .16cqw .42cqw);border:.12cqw solid var(--harm)}
.body{position:absolute;left:4.8cqw;right:4.8cqw;top:26cqh;bottom:10.8cqh}
.foot{position:absolute;left:4.8cqw;right:4.8cqw;bottom:3.8cqh;display:flex;justify-content:space-between;gap:3cqw;font-size:1.0625cqw;line-height:1.45;color:var(--mute)}
.foot b{font-size:1.0625cqw;font-weight:700;white-space:nowrap}
.dark .foot{color:#B7C6BF}
.two{display:grid;gap:3cqw}
.now{fill:var(--now)}.plan{fill:var(--plan)}.sheet{fill:var(--sheet)}.water{fill:#D8E3E2}.home{fill:#D5D9CF}
.r-now{fill:none;stroke:var(--now);stroke-linecap:butt;stroke-linejoin:round}.r-plan{fill:none;stroke:var(--plan);stroke-linejoin:round}
.alt{fill:var(--plan);fill-opacity:.2;stroke:var(--plan);stroke-width:2.4}
.gone{fill:none;stroke:var(--now-ink);stroke-width:1.8;stroke-dasharray:7 6}
.hz{stroke:var(--harm);stroke-width:2.6}.hz-b{fill:none;stroke:var(--harm);stroke-width:2.4}
.rule{stroke:var(--line);stroke-width:1.6;fill:none}.base{stroke:var(--ink);stroke-width:3;fill:none}.gap{fill:none;stroke:var(--paper,#EFF1EC);stroke-width:10}.gap-e{fill:none;stroke:var(--ink);stroke-width:1.6}.lim{stroke:var(--harm);stroke-width:3;fill:none;stroke-dasharray:12 7}
.grid{stroke:#fff;stroke-opacity:.34;stroke-width:1.2;fill:none}.lane{stroke:#fff;stroke-width:3;stroke-dasharray:20 16;fill:none}
.t{font-size:21px;font-weight:600}.s{font-size:20px;font-weight:500;fill:var(--mute)}.h{font-size:25px;font-weight:700;letter-spacing:-.02em}.v{font-size:42px;font-weight:800;letter-spacing:-.045em}.g{font-size:92px;font-weight:800;letter-spacing:-.06em}
#o-map .h{font-size:22.6px;letter-spacing:0}#o-map .t{font-size:22.6px}.pl{fill:var(--plan)}.ha{fill:var(--harm)}.nw{fill:var(--now-ink)}.on{fill:#fff}
.col{display:flex;flex-direction:column;justify-content:center}
.say{padding:2.2cqh 0;border-top:1.5px solid var(--line);font-size:1.3cqw;line-height:1.6;font-weight:500}
.say:first-child{border-top:4px solid var(--plan)}
.say b{display:block;font-size:2.7cqw;line-height:1.25;font-weight:800;letter-spacing:-.045em;color:var(--plan)}
.say.bad b{color:var(--harm)}.say.bad:first-child{border-top-color:var(--harm)}
/* 표지와 마무리 */
.full{position:absolute;inset:0}
.co{position:absolute;left:4.8cqw;top:7cqh;width:31cqw;font-size:1.35cqw;line-height:1.45;font-weight:700}
.cv h1{position:absolute;left:4.8cqw;top:23cqh;font-size:5cqw;line-height:1.14;font-weight:800;letter-spacing:-.06em}
.cv .lead{position:absolute;left:4.8cqw;top:46cqh;width:29cqw;font-size:1.5cqw;line-height:1.6;font-weight:500}
.cv .meta{position:absolute;left:4.8cqw;bottom:7cqh;font-size:1.25cqw;line-height:1.7;font-weight:500;color:var(--mute)}
/* 마무리: 두 단의 첫 줄과 칸 높이를 맞춰 제목 바로 아래부터 채운다 */
.fin{grid-template-columns:1fr 1fr;top:20.5cqh;bottom:11.5cqh}.fin .col{justify-content:stretch}.fin .col>*{flex:1;display:grid;grid-template-rows:repeat(3,1fr)}
.fin .when li,.fin .qa li{padding:2.8cqh 0;font-size:1.75cqw;align-content:start}.fin .when li{grid-template-columns:12.5cqw 1fr}.fin .when b{font-size:2.5cqw}.fin .qa b{font-size:2.1cqw;margin-bottom:.4cqh}
.qa li{padding:2.2cqh 0;border-top:1.5px solid #3B4E48;font-size:1.45cqw;line-height:1.6;font-weight:500}.qa li:first-child{border-top:4px solid #58C2B7}
.qa b{display:block;font-size:1.75cqw;line-height:1.45;font-weight:700}
.when li{display:grid;grid-template-columns:12cqw 1fr;gap:1.4cqw;align-items:baseline;padding:2.1cqh 0;border-top:1.5px solid #3B4E48;font-size:1.45cqw;line-height:1.55;font-weight:500}.when li:first-child{border-top:4px solid #58C2B7}
.when b{font-size:2.3cqw;line-height:1.2;font-weight:800;letter-spacing:-.04em;color:#7FD6CB;white-space:nowrap}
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
<div class="full"><svg id="o-cover" viewBox="0 0 1600 900"></svg></div>
<p class="co">가온시, 가람로지스</p>
<h1 data-room="31">가온 북부<br>물류허브 계획</h1>
<p class="lead">새 진입로가 생기면 집 앞 화물차가 하루 2,700대 줄어들 전망입니다. 공사 소음과 먼지는 2027년 2월부터 10개월 동안 가장 심합니다. 의견은 12월 18일까지 받습니다.</p>
<p class="meta">2차 주민 설명회, 2026년 12월 4일<br>새봄동 주민센터 3층</p>
</section>
<section class="slide " data-id="change">
<header class="hd"><h2 data-hd="title">집 앞 화물차는 줄지만 지역 전체 화물차와 공사 소음은 늘어납니다</h2><p data-hd="sub">좋아지는 것과 나빠지는 것의 비교(개장 첫해 평일 예측)</p></header>
<div class="key"><span><i></i>지금</span><span class="p"><i></i>계획, 개장 후(예측)</span><span class="bad"><i></i>불편과 피해</span></div>
<div class="body" data-hd="body"><svg id="o-change" viewBox="0 0 1446 569"></svg></div>
<footer class="foot"><span>주: 예측값은 교통영향평가 초안(2026.10)의 값이며 확정된 수치가 아닙니다</span><b>가온 북부 물류허브 주민 설명회</b></footer>
</section>
<section class="slide " data-id="hours">
<header class="hd"><h2 data-hd="title">아침 7시부터 9시까지 하루 화물차의 27%가 집 앞을 지납니다</h2><p data-hd="sub">집 앞 도로 4곳을 지나는 시간대별 화물차(대, 2026년 10월 평일 평균과 개장 후 예측)</p></header>
<div class="key"><span><i></i>지금</span><span class="p"><i></i>계획, 개장 후(예측)</span></div>
<div class="body" data-hd="body"><svg id="o-hours" viewBox="0 0 1446 569"></svg></div>
<footer class="foot"><span>출처: 가온시 교통량 조사(2026.10.12~10.23), 교통영향평가 초안</span><b>가온 북부 물류허브 주민 설명회</b></footer>
</section>
<section class="slide " data-id="map">
<header class="hd"><h2 data-hd="title">새 진입로 3.2km는 집 앞을 지나지 않고 고속도로와 이어집니다</h2><p data-hd="sub">지금 도로 위에 새 진입로와 개장 후 화물차를 포갠 지도(하루 화물차 수)</p></header>
<div class="key"><span><i></i>지금</span><span class="p"><i></i>계획, 개장 후(예측)</span></div>
<div class="body" data-hd="body"><div class="two" style="grid-template-columns:62cqw 1fr;height:100%"><svg id="o-map" viewBox="0 0 992 569"></svg><div class="col"><div class="say"><b>4,500대</b>하루에 새 진입로를 지나는 화물차입니다. 집 앞에서 옮겨 오는 2,700대와 새로 늘어나는 1,800대를 더했습니다.</div><div class="say">허브를 드나드는 화물차는 새 진입로만 이용하도록 협약에 넣을 계획입니다.</div></div></div></div>
<footer class="foot"><span>주: 길의 굵기는 하루 화물차 수에 비례합니다. 위치는 실제 축척이 아닌 개념도입니다. 출처: 실시계획 초안</span><b>가온 북부 물류허브 주민 설명회</b></footer>
</section>
<section class="slide " data-id="roads">
<header class="hd"><h2 data-hd="title">집 앞 도로 4곳은 모두 줄고 새 진입로에 하루 4,500대가 다닐 전망입니다</h2><p data-hd="sub">도로별 하루 화물차(대, 2026년 10월 측정과 개장 후 예측)</p></header>
<div class="key"><span><i></i>지금</span><span class="p"><i></i>계획, 개장 후(예측)</span><span class="bad"><i></i>불편과 피해</span></div>
<div class="body" data-hd="body"><svg id="o-roads" viewBox="0 0 1446 569"></svg></div>
<footer class="foot"><span>주: 집 앞 도로 4곳 합계는 4,200대에서 1,500대로 줄어들 전망입니다. 출처: 가온시 교통량 조사, 교통영향평가 초안</span><b>가온 북부 물류허브 주민 설명회</b></footer>
</section>
<section class="slide " data-id="noise">
<header class="hd"><h2 data-hd="title">새봄동과 버들동은 새벽 5시에 소음 기준을 여전히 넘습니다</h2><p data-hd="sub">동네별 밤 시간 도로 소음(dB, 밤 10시~새벽 5시, 기준 55dB)</p></header>
<div class="key"><span><i></i>지금</span><span class="p"><i></i>계획, 개장 후(예측)</span><span class="bad"><i></i>불편과 피해</span></div>
<div class="body" data-hd="body"><svg id="o-noise" viewBox="0 0 1446 569"></svg></div>
<footer class="foot"><span>주: 기준을 넘는 시간대에는 진입로 통행을 줄이는 방안을 1월 최종안에 담을 계획입니다. 출처: 소음 측정(2026.10), 환경영향평가 초안</span><b>가온 북부 물류허브 주민 설명회</b></footer>
</section>
<section class="slide " data-id="asks">
<header class="hd"><h2 data-hd="title">주민 요청 12건 중 9건은 반영했고 3건은 대안을 준비했습니다</h2><p data-hd="sub">1차 설명회(2026년 9월) 요청에 따라 바뀐 계획과 대안</p></header>
<div class="key"><span><i></i>지금</span><span class="p"><i></i>계획, 개장 후(예측)</span></div>
<div class="body" data-hd="body"><div class="two" style="grid-template-columns:55cqw 1fr;height:100%"><svg id="o-asks" viewBox="0 0 880 569"></svg><div class="col"><div class="say bad"><b>대안을 준비한 3건</b></div><div class="say">진입로를 지하로 내려 달라는 요청에는 공사가 2년 길어져 저소음 하역장으로 답합니다.</div><div class="say">건물 높이를 30m로 낮추는 대신<br>외벽에 나무와 덩굴을 심습니다.</div><div class="say">주민 채용 50% 의무는 목표 40%로 정하고<br>해마다 결과를 공개합니다.</div></div></div></div>
<footer class="foot"><span>주: 반영한 9건 가운데 수치가 바뀐 5건을 그렸습니다. 나머지 4건은 설명회 자료집에 있습니다. 출처: 1차 설명회 의견 처리표</span><b>가온 북부 물류허브 주민 설명회</b></footer>
</section>
<section class="slide " data-id="options">
<header class="hd"><h2 data-hd="title">지하 진입로는 밤에 더 조용하지만 공사가 2년 길어집니다</h2><p data-hd="sub">지상과 지하 진입로의 네 가지 기준별 비교(예측)</p></header>
<div class="key"></div>
<div class="body" data-hd="body"><svg id="o-options" viewBox="0 0 1446 569"></svg></div>
<footer class="foot"><span>주: 큰 글씨는 두 안 가운데 더 나은 값입니다. 출처: 실시계획 초안, 진입로 지하화 검토서(2026.11)</span><b>가온 북부 물류허브 주민 설명회</b></footer>
</section>
<section class="slide " data-id="money">
<header class="hd"><h2 data-hd="title">전체 사업비 2,480억 원 가운데 620억 원은 세금으로 냅니다</h2><p data-hd="sub">쓰는 곳과 돈을 내는 곳(억 원, 칸의 폭 = 금액)</p></header>
<div class="key"></div>
<div class="body" data-hd="body"><svg id="o-money" viewBox="0 0 1446 569"></svg></div>
<footer class="foot"><span>주: 세금 620억 원은 가온시 420억 원과 국비 200억 원입니다. 출처: 사업비 추정서(2026.10), 가온시 중기지방재정계획</span><b>가온 북부 물류허브 주민 설명회</b></footer>
</section>
<section class="slide " data-id="shares">
<header class="hd"><h2 data-hd="title">방음창 지원금은 새봄동이 한 집 300만 원으로 가장 많습니다</h2><p data-hd="sub">동네별 방음창 지원금(지금 제도와 2027년 계획)</p></header>
<div class="key"><span><i></i>지금</span><span class="p"><i></i>2027년 계획</span></div>
<div class="body" data-hd="body"><svg id="o-shares" viewBox="0 0 1446 569"></svg></div>
<footer class="foot"><span>주: 합계 24억 2,500만 원은 새 진입로 사업비 620억 원에 들어 있습니다. 출처: 소음 대책 계획 초안(2026.11)</span><b>가온 북부 물류허브 주민 설명회</b></footer>
</section>
<section class="slide " data-id="works">
<header class="hd"><h2 data-hd="title">2027년 2월부터 10개월은 소음과 먼지가 가장 심합니다</h2><p data-hd="sub">공사 일정과 불편이 생기는 기간(2026년 9월~2029년 6월)</p></header>
<div class="key"><span class="p"><i></i>계획, 개장 후(예측)</span><span class="bad"><i></i>불편과 피해</span></div>
<div class="body" data-hd="body"><svg id="o-works" viewBox="0 0 1446 569"></svg></div>
<footer class="foot"><span>주: 측정소 3곳의 소음과 먼지 결과를 매달 공개합니다. 기준을 넘으면 그날 공사를 멈춥니다. 출처: 공정 계획 초안(2026.11)</span><b>가온 북부 물류허브 주민 설명회</b></footer>
</section>
<section class="slide dark" data-id="close" data-hd-skip>
<header class="hd"><h2>12월 18일까지 의견을 주시면 반영 여부와 이유를 알려 드리겠습니다</h2><p>1월 최종안에 넣을 의견의 접수와 답변 일정</p></header>
<div class="body two fin"><div class="col"><ol class="when"><li><b>12월 18일</b><span>의견 접수를 마감합니다.<br>주민센터와 시 누리집에서 받습니다.</span></li><li><b>1월 중</b><span>3차 설명회에서 의견마다<br>반영 여부와 이유를 설명해 드립니다.</span></li><li><b>2월</b><span>허가를 받으면 공사를 시작합니다.<br>받지 못하면 미루고 다시 알려 드립니다.</span></li></ol></div>
<div class="col"><ul class="qa"><li><b>밤에도 화물차가 다니나요?</b>다닙니다. 집 앞 도로는 밤 10시부터 아침 6시까지<br>300대에서 148대로 줄어들 전망입니다.</li><li><b>아이들 등굣길은 안전한가요?</b>아침 7~9시에는 집 앞 화물차 통행을 막고<br>신호를 5곳으로 늘립니다.</li><li><b>주민 일자리가 생기나요?</b>640명 가운데 40%인 256명을<br>주민으로 뽑는 것이 목표입니다.</li></ul></div></div>
<footer class="foot"><span>문의: 가온시 물류정책과, 새봄동 주민센터. 회사와 수치는 모두 가상입니다</span><b>가온 북부 물류허브 주민 설명회</b></footer>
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
const num = (v, d = 6) => ok(v) ? Number(v).toLocaleString('ko-KR', { maximumFractionDigits: d }).replace('-', '−') : speak('none');
const signed = (v, d = 6) => !ok(v) ? speak('none') : +(+v).toFixed(d) === 0 ? speak('same') : (v > 0 ? '+' : '') + num(v, d);
/* 빈 값(null)은 0이 아니다. 막대와 길을 그리지 않고 단위 없이 '자료 없음'으로 적는다. 합계는 아는 값만 더하고, 비율은 모두 알 때만 낸다 */
const amt = (v, u) => ok(v) ? frontUnit(num(v) + u) : speak('none'), known = a => a.length > 0 && a.every(ok), total = a => a.some(ok) ? sum(a) : null;
const withUnit = (s, u) => s === speak('none') || s === speak('same') ? s : s + u;
const sum = a => a.reduce((p, c) => p + (ok(c) ? +c : 0), 0);
const top = (a, floor = 1) => Math.max(floor, ...a.filter(ok).map(Number));
/* room을 주면 그 폭에 들어가도록 글자를 줄인다. 15보다 작아지지 않는다 */
const SIZE = { g: 92, v: 42, h: 25, t: 21, s: 20 };
const FACE = { g: [800, -.06], v: [800, -.045], h: [700, -.02], t: [600, 0], s: [500, 0] }, pen = document.createElement('canvas').getContext('2d'), family = getComputedStyle(document.querySelector('.slide') || document.body).fontFamily;
/* 글자의 실제 폭을 잰다. 이름표를 막대 안에 둘지 밖에 둘지 이 폭으로 정한다. 글꼴이 늦게 오면 다 온 뒤에 다시 그린다 */
const wide = (s, cls = 't') => { const c = cls.split(' ')[0], z = SIZE[c] || 20, [w, gap] = FACE[c] || [600, 0], q = String(s ?? '').replace(/&\w+;/g, 'W'); pen.font = `${w} ${z}px ${family}`; return pen.measureText(q).width + q.length * gap * z; };
const text = (x, y, s, cls = '', at = 'start', room = 0) => { const z = SIZE[cls.split(' ')[0]] || 20, need = room ? wide(s, cls) : 0; return `<text x="${+x.toFixed(1)}" y="${+y.toFixed(1)}" class="${cls}" text-anchor="${at}"${need > room ? ` style="font-size:${Math.max(15, z * room / need).toFixed(1)}px"` : ''}>${frontUnit(s)}</text>`; };
const rect = (x, y, w, h, cls = '') => w > 0 && h > 0 ? `<rect x="${+x.toFixed(2)}" y="${+y.toFixed(2)}" width="${+w.toFixed(2)}" height="${+h.toFixed(2)}" class="${cls}"/>` : '';
const line = (x1, y1, x2, y2, cls = '') => `<path d="M${+x1.toFixed(1)} ${+y1.toFixed(1)}L${+x2.toFixed(1)} ${+y2.toFixed(1)}" class="${cls}"/>`;
const poly = (pts, cls = '') => `<polygon points="${pts.map(p => p.map(n => n.toFixed(1)).join()).join(' ')}" class="${cls}"/>`;
const wrap = (t, n) => { t = String(t); const out = [''], g = glueOf(t), z = rateOf(t); wordsOf(t).forEach(w => { const k = out.length - 1, j = (out[k] + g + w).trim(); if (j.length * z > n && out[k]) out.push(w); else out[k] = j; }); return out; };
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
/* 줄 하나에 이름표를 늘어놓는다. x는 가운데, w는 폭이다. 겹치면 옆으로 밀고 lo와 hi 밖으로 나가지 않는다 */
const spread = (list, lo, hi, gap = 18) => { const a = list.map(q => ({ ...q, at: Math.max(lo, q.x - q.w / 2) })); a.forEach((q, i) => { if (i) q.at = Math.max(q.at, a[i - 1].at + a[i - 1].w + gap); }); for (let i = a.length - 1, end = hi; i >= 0; i--) { a[i].at = Math.max(lo, Math.min(a[i].at, end - a[i].w)); end = a[i].at - gap; } return a; };
/* 금액이 큰 단위를 넘으면 나눠 적는다. 만 원이 1만을 넘으면 억으로 바꾼다 */
const cash = (v, u) => { const g = DATA.bigUnit; if (!ok(v)) return speak('none'); if (!g || !(g.per > 0) || u !== g.of || Math.abs(v) < g.per) return num(v) + u; const q = Math.abs(v), m = +(q % g.per).toFixed(6); return (v < 0 ? '−' : '') + speak(m ? g.rest : g.whole, { a: num(Math.floor(q / g.per)), b: num(m) }); };
const pair = (a, b, u, v = u) => { const far = [a, b].some(q => ok(q) && cash(q, u) !== num(q) + u); return ok(a) && ok(b) ? speak('pair', { a: far ? cash(a, u) : num(a) + v, b: cash(b, u) }) : !ok(a) && !ok(b) ? speak('none') : ok(a) ? speak('onlyNow', { a: cash(a, u) }) : speak('onlyPlan', { b: cash(b, u) }); };
/* 단위가 같은 줄은 한 축척으로 그린다. 다만 가장 큰 줄의 12분의 1도 안 되는 줄이 섞이면 줄마다 축척을 따로 잡는다 */
const peak = r => top([r[1], r[2]], 1e-9), mates = (list, r) => list.filter(q => q[3] === r[3] && (ok(q[1]) || ok(q[2]))), apart = (list, r) => { const m = mates(list, r).map(peak).filter(v => v > 1e-9); return m.length > 1 && Math.max(...m) > 12 * Math.min(...m); }, scaleOf = (list, r) => apart(list, r) ? peak(r) : top(mates(list, r).map(peak), 1e-9);

/* 지금 값을 회색으로 깔고 계획 값을 같은 축척의 청록으로 그 위에 포갠다. roads를 표지, 4장, 5장이 함께 쓴다. */
const DATA = {
  /* 그림 안에 코드가 적는 말. 다른 언어로 만들 때 여기를 함께 바꾼다 */
  words: { pre: '$£€¥', none: '자료 없음', same: '같음', skip: '(빈 칸 제외)', pair: '{a}에서 {b}', onlyNow: '지금 {a}, 계획 자료 없음', onlyPlan: '지금 자료 없음, 계획 {b}', now: '지금 {v}', from: '{a}에서', noNow: '지금 자료 없음', noPlan: '계획 자료 없음', gap: '없음', hour: '{h}시', later: '개장 후', mapKey: '{key}. 회색은 지금, 청록은 개장 후', axis: '물결 아래는 생략, {v}부터 그림', ownScale: '막대 길이는 같은 줄 안에서만 견줍니다', year: '{y}년', begins: '{m}월 시작, 끝 자료 없음', ends: '{y}년 {m}월 끝, 시작 자료 없음', lasts: '{m}월부터 {n}개월', month: '{m}월', sum: '합계 {v}' },
  /* 이 단위의 값이 per를 넘으면 큰 단위로 나눠 적는다 */
  bigUnit: { of: '만 원', per: 10000, whole: '{a}억 원', rest: '{a}억 {b}만 원' },
  unit: '대',
  roads: [ /* path는 1000x640 지도 안의 길 모양 */
    { name: '가온대로', now: 1600, after: 440, path: 'M60 470H940', at: [576, 540] },
    { name: '새봄로', now: 1300, after: 510, path: 'M330 40V600', at: [78, 590] },
    { name: '늘봄로', now: 800, after: 310, path: 'M560 250V600', at: [576, 590] },
    { name: '버들로', now: 500, after: 240, path: 'M60 250H760', at: [90, 232] }
  ],
  fresh: { name: '새 진입로', moved: 2700, added: 1800, path: 'M960 62H820V150H690', at: [560, 62], words: ['집 앞에서 옮겨 온', '새로 늘어난'] },
  /* 표지 그림. 길이 주제면 kind를 'map'으로 두어 지도를 쓰고, 다른 주제면 'bars'로 바꾼다. bars는 rows에 적은 [이름, 지금, 계획, 단위, 나빠지면 1]을 세로 막대로 포갠다 */
  cover: { kind: 'map', say: '지금 길 위에 개장 뒤의 길을 포갠 지도', key: '높이 = 값. 회색은 지금, 청록은 계획, 자주 빗금은 늘어나는 부담', rows: [['집 앞 화물차', 4200, 1500, '대'], ['완충 녹지', 20, 35, 'm'], ['지역 전체 화물차', 4200, 6000, '대', 1]] },
  map: { say: '새 진입로가 집 앞 도로 네 곳을 거치지 않고 고속도로와 허브를 이음', key: '길의 굵기 = 하루 화물차 수', hub: { name: '물류허브', box: [560, 90, 150, 110] }, highway: { name: '고속도로', x: 940 },
    homes: [['버들동', 90, 290, 190, 120], ['새봄동', 390, 290, 130, 120], ['늘봄동', 620, 290, 200, 120]] },
  change: { say: '집 앞 화물차와 밤 소음은 줄고 지역 전체 화물차와 공사 소음은 늘어남', heads: ['좋아지는 것', '나빠지는 것'],
    good: [['집 앞 화물차', 4200, 1500, '대', '하루 2,700대 줄어듭니다'], ['새봄동의 시끄러운 밤 시간', 6, 1, '시간', '55dB를 넘는 시간이 줄어듭니다'], ['완충 녹지', 20, 35, 'm', '15m 넓어집니다']],
    bad: [['지역 전체 화물차', 4200, 6000, '대', '하루 1,800대 늘어납니다'], ['공사 소음과 먼지', 0, 10, '개월', '2027년 2월부터 11월까지입니다'], ['남는 공사 불편', 0, 13, '개월', '2028년 12월까지 이어집니다']] },
  hours: { say: '아침 7시와 8시에 540대와 610대가 지나고 개장 뒤에는 이 시간 통행을 막음', unit: '대', from: 0, block: [7, 9], word: '아침 7~9시 통행 제한', note: ['지금 1,150대', '하루 4,200대의 27%'],
    now: [20, 15, 15, 20, 40, 90, 260, 540, 610, 330, 250, 220, 180, 210, 230, 240, 230, 200, 150, 110, 80, 60, 50, 50],
    after: [10, 7, 7, 10, 20, 44, 128, 0, 0, 162, 123, 108, 89, 103, 113, 118, 113, 98, 74, 54, 39, 30, 25, 25] },
  roadsView: { say: '집 앞 도로 네 곳의 화물차가 모두 줄고 새 진입로에 4,500대가 다님', key: '길의 폭 = 하루 화물차 수(같은 축척). 점선 안쪽이 없어지는 몫입니다' },
  noise: { say: '새봄동과 버들동은 개장 뒤에도 새벽 5시에 소음 기준 55dB를 넘음', limit: 55, limitWord: '기준', unit: 'dB', hours: ['22', '23', '0', '1', '2', '3', '4', '5'], hourUnit: '시', over: '넘는 시간 {a}시간에서 {b}시간으로',
    rows: [['새봄동', [58, 57, 56, 54, 53, 56, 59, 61], [52, 51, 50, 49, 48, 50, 53, 57]], ['늘봄동', [57, 56, 54, 52, 51, 53, 57, 59], [51, 50, 49, 47, 47, 48, 52, 54]], ['버들동', [55, 56, 53, 51, 50, 52, 56, 58], [50, 49, 48, 47, 46, 48, 51, 56]]] },
  asks: { say: '방음벽, 신호, 측정소, 녹지, 주민 채용 목표가 모두 처음 계획보다 늘어남', heads: ['처음 계획', '바뀐 계획'],
    rows: [['방음벽 길이', 0.8, 1.4, 'km'], ['신호 고치는 곳', 2, 5, '곳'], ['소음과 먼지 측정소', 1, 3, '곳'], ['완충 녹지 폭', 20, 35, 'm'], ['주민 채용 목표', 30, 40, '%']] },
  /* 두 안 비교. 첫째 안은 채운 띠, 둘째 안은 비치는 띠로 같은 축척에 포갠다. 줄마다 [이름, 지금 또는 null, 첫째 안, 둘째 안, 단위, 작을수록 좋으면 1] */
  options: { say: '지하 진입로는 밤에 더 조용하지만 사업비가 760억 원 늘고 공사가 24개월 길어짐', names: ['지상 진입로(지금 계획)', '지하 진입로(주민 요청)'], now: '지금', same: '두 안이 같음',
    rows: [['새 진입로 사업비', null, 620, 1380, '억 원', 1], ['진입로 공사 기간', null, 13, 37, '개월', 1], ['새봄동의 시끄러운 밤 시간', 6, 1, 0, '시간', 1], ['집 앞 화물차', 4200, 1500, 1500, '대', 1]] },
  /* 대상별 금액. 줄마다 [대상, 그 수, 지금 금액, 계획 금액]. bad를 1로 두면 늘어나는 몫을 부담으로 보고 자주 빗금으로 그린다. 단위가 '만 원'이면 1억이 넘는 값을 억과 만으로 나눠 적는다 */
  shares: { say: '한 집 방음창 지원금은 새봄동 300만 원, 버들동 250만 원, 늘봄동 150만 원임', unit: '만 원', count: '집', bad: 0, heads: ['동네', '한 집 지원금', '지금', '계획', '모두 더하면'],
    key: '종이 높이 = 한 집 지원금, 폭 = 집 수, 넓이 = 모두 더한 금액. 한 칸 = {q}에 {v}씩', each: '한 집 {v}', whole: '모두 {v}',
    rows: [['새봄동', 420, 120, 300], ['버들동', 310, 100, 250], ['늘봄동', 260, 80, 150]] },
  money: { say: '새 진입로 620억 원을 가온시 420억 원과 국비 200억 원으로 냄', unit: '억 원', short: '억 원', heads: ['쓰는 곳', '돈을 내는 곳'], uses: [['허브 건물과 설비', 1860], ['새 진입로', 620]], pays: [['가람로지스', 1860], ['가온시', 420, 1], ['국비', 200, 1]], tax: '세금 {t}억 원' },
  works: { say: '토목 공사를 하는 2027년 2월부터 11월까지 소음과 먼지가 가장 심함', start: [2026, 9], end: [2029, 6],
    rows: [['허가 협의와 최종안', [2026, 9], [2027, 1]], ['토목 공사', [2027, 2], [2027, 11]], ['진입로 공사', [2027, 6], [2028, 6]], ['허브 건물 공사', [2027, 10], [2028, 12]], ['시험 운영', [2029, 1], [2029, 2]], ['개장', [2029, 3], [2029, 6]]],
    harm: [{ from: [2027, 2], to: [2027, 11], name: '가장 심한 10개월', strong: 1 }, { from: [2027, 12], to: [2028, 12], name: '남는 불편 13개월' }], tail: '집 앞 화물차가 줄어듭니다' }
};
/* 다른 언어. 한국어 덱에서는 아무것도 바꾸지 않는다. frontUnit은 단위 앞에 적은 화폐 기호(words.pre)를 숫자 앞으로 옮긴다(1,200과 '$M'은 $1,200M). wordsOf는 띄어 쓰지 않는 일본어와 중국어를 낱말로 나누고, rateOf는 글자 수로 세는 폭을 언어에 맞춘다 */
const KOREAN = /^ko/i.test(document.documentElement.lang || 'ko'), SEP = DATA.words.sep ?? ', ', MID = DATA.words.mid ?? '·';
const hanOnly = s => /[\u3040-\u30ff\u3400-\u9fff]/.test(s) && !/[가-힣]/.test(s), glueOf = s => hanOnly(s) ? '' : ' ', rateOf = s => KOREAN ? 1 : hanOnly(s) ? 1.15 : /[a-z]/i.test(s) && !/[가-힣]/.test(s) ? .64 : 1, runOf = s => String(s ?? '').length * rateOf(String(s ?? ''));
const wordsOf = s => { s = String(s ?? ''); if (!hanOnly(s) || !window.Intl?.Segmenter) return s.split(' '); return [...new Intl.Segmenter(document.documentElement.lang || 'ja', { granularity: 'word' }).segment(s)].reduce((a, { segment: q, isWordLike }) => { const p = a.at(-1), opens = /[「『（(【\[$£€¥+\-−]$/; if (p !== undefined && ((!isWordLike && !opens.test(q)) || /^[\u3041-\u309fー]+$/.test(q) || /\d$/.test(p) || opens.test(p))) a[a.length - 1] = p + q; else a.push(q); return a; }, []); };
const frontUnit = s => { const c = DATA.words.pre ?? '$£€¥'; return s == null ? '' : c ? String(s).replace(new RegExp(`(\\d[\\d,.]*)((?:<tspan[^>]*>)?)([A-Z]{0,2}[${c}])(?! ?\\d)`, 'g'), '$3$1$2') : String(s); };
/* 다른 언어에서 제목이 정한 줄 수보다 길어지면 글자를 줄인다. data-room은 표지 제목이 쓸 수 있는 폭(cqw)이다 */
const fitTitles = () => KOREAN || document.querySelectorAll('.slide h1, .slide h2').forEach(n => { n.style.fontSize = ''; const stage = n.closest('.slide').getBoundingClientRect(), full = parseFloat(getComputedStyle(n).fontSize) / stage.width * 100, r = document.createRange(), room = +n.dataset.room || 90; r.selectNodeContents(n); for (let k = 1; k > .6; k -= .04) { if (k < 1) n.style.fontSize = `${(full * k).toFixed(2)}cqw`; const b = r.getBoundingClientRect(), c = getComputedStyle(n), z = parseFloat(c.fontSize), h = parseFloat(c.lineHeight) || z * 1.2; if (Math.round((b.height - z * 1.2) / h) <= n.querySelectorAll('br').length && b.right <= n.getBoundingClientRect().left + stage.width * room / 100 + 1) break; } });
fitTitles(); if (!KOREAN) { document.fonts?.ready.then(() => { fitTitles(); [90, 400, 1200].forEach(t => setTimeout(fitTitles, t)); }); window.addEventListener('beforeprint', () => setTimeout(fitTitles, 5)); }

const roads = DATA.roads || [], fresh = DATA.fresh, freshSum = fresh && ok(fresh.moved) && ok(fresh.added) ? fresh.moved + fresh.added : null;
const hz = (x, y, w, h, gap = 13) => { if (w <= 0 || h <= 0) return ''; let s = ''; for (let t = gap / 2; t < w + h; t += gap) { const x1 = Math.min(t, w), x2 = t - Math.min(t, h); s += line(x + x1, y + t - x1, x + x2, y + t - x2, 'hz'); } return s + `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" class="hz-b"/>`; };
const dash = (x, y, w, h) => w > 0 && h > 0 ? `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" class="gone"/>` : '';
const road = (d, w, cls) => w > 0 ? `<path d="${d}" class="${cls}" stroke-width="${w.toFixed(1)}"/>` : '';

/* 지도: 회색 길 위에 개장 후 길을 포갠다. words가 있으면 대수까지 적는다. */
function mapOf(c, words) {
  const k = 72 / top([freshSum, ...roads.map(r => r.now), ...roads.map(r => r.after)]), w = v => Math.max(0, v || 0) * k;
  const hx = ok(c.highway?.x) ? c.highway.x : 940, thin = (d, v) => ok(v) ? '' : `<path d="${d}" class="gone"/>`;
  let s = rect(0, 0, 1000, 640, 'sheet') + c.homes.filter(q => known(q.slice(1))).map(([n, x, y, a, b]) => rect(x, y, a, b, 'home') + text(x + a / 2, y + b / 2 + 8, n, 'h', 'middle')).join('');
  s += roads.map(r => road(r.path, w(r.now), 'r-now') + (ok(r.after) ? '' : thin(r.path, r.now))).join('') + line(hx + 20, 0, hx + 20, 640, 'base') + line(hx + 32, 0, hx + 32, 640, 'base') + text(hx + 6, 625, c.highway.name, 't', 'end');
  s += roads.map(r => road(r.path, w(r.after), 'r-plan')).join('') + (fresh ? road(fresh.path, w(freshSum), 'r-plan') + thin(fresh.path, freshSum) : '');
  if (c.hub && known(c.hub.box)) { const [x, y, a, b] = c.hub.box; s += rect(x, y, a, b, 'plan') + text(x + a / 2, y + b / 2 + 9, c.hub.name, 'h on', 'middle', a - 12); }
  const tag = (px, py, t, cls) => rect(px - 8, py - 24, Math.max(runOf(t) * 14 + 20, wide(t, cls) + 16), 34, 'sheet') + text(px, py, t, cls);
  if (words) s += roads.filter(r => known(r.at)).map(r => tag(r.at[0], r.at[1] - (r.path.includes('V') ? 0 : w(r.now) / 2), `${r.name} ${pair(r.now, r.after, '')}`, 'h')).join('');
  if (fresh && known(fresh.at)) s += tag(fresh.at[0], fresh.at[1], words ? `${fresh.name} ${num(freshSum)}` : fresh.name, 'h pl');
  return s;
}
/* 표지: 길이 주제가 아니면 지금 값 위에 계획 값을 세로 막대로 포갠다 */
const stack = (c, W, H) => {
  const list = c.rows?.length ? c.rows : [...(DATA.change?.good || []).slice(0, 2).map(r => r.slice(0, 4)), ...(DATA.change?.bad || []).slice(0, 2).map(r => [...r.slice(0, 4), 1])], x0 = 650, cw = (W - 60 - x0) / Math.max(1, list.length), y0 = 700, bw = Math.min(200, cw * .74);
  return rect(590, 0, W - 590, H, 'sheet') + line(590, y0, W, y0, 'base') + list.map(([n, a, b, u, bad], i) => {
    const x = x0 + cw * i, k = 520 / scaleOf(list, list[i]), p = Math.max(0, a || 0) * k, q = Math.max(0, b || 0) * k, both = ok(a) && ok(b);
    return rect(x, y0 - p, bw, p, 'now') + (bad && both ? hz(x, y0 - q, bw, q - p) : rect(x + bw * .2, y0 - q, bw * .6, q, 'plan')) + (both && q < p ? dash(x, y0 - p, bw, p - q) : '') + text(x, y0 + 36, n, 'h', 'start', cw - 14) + text(x, y0 + 66, pair(a, b, u), 't ' + (bad ? 'ha' : 'pl'), 'start', cw - 14);
  }).join('') + text(x0, 824, c.key + (list.some(r => apart(list, r)) ? '. ' + speak('ownScale') : ''), 't', 'start', W - 60 - x0);
};
if (DATA.cover && (DATA.cover.kind !== 'map' || !DATA.map)) paint('o-cover', DATA.cover, stack);
else paint('o-cover', DATA.map, (c, W, H) => rect(590, 0, W - 590, H, 'sheet') + `<g transform="translate(590 90) scale(1.01)">${mapOf(c, false)}</g>` + line(1560, 0, 1560, H, 'base') + line(1572, 0, 1572, H, 'base') + text(650, 824, speak('mapKey', { key: c.key }), 't'));
paint('o-map', DATA.map, (c, W, H) => `<g transform="scale(${(H / 640).toFixed(4)})">${mapOf(c, true)}</g>` );

paint('o-change', DATA.change, (c, W, H) => {
  const cw = 690, draw = (list, x0, bad) => { const rh = (H - 50) / Math.max(1, list.length), tight = rh < 130; return text(x0, 24, c.heads[bad ? 1 : 0], 'h ' + (bad ? 'ha' : 'pl')) + (list.some(r => apart(list, r)) ? text(x0 + cw, 24, speak('ownScale'), 's', 'end') : '') + list.map(([n, a, b, u, t], i) => { const y = 46 + rh * i, k = (tight ? 430 : 470) / scaleOf(list, list[i]), h = tight ? rh * .3 : Math.min(64, rh * .4), both = ok(a) && ok(b), up = both && b > a, yy = y + (tight ? 46 : 52); return line(x0, y, x0 + cw, y, i ? 'rule' : 'base') + text(x0, y + 36, n, 'h', 'start', cw - Math.min(400, wide(pair(a, b, u), 'h')) - 20) + text(x0 + cw, y + 36, pair(a, b, u), 'h ' + (bad ? 'ha' : 'pl'), 'end', 400) + rect(x0, yy, Math.max(0, a) * k, h, 'now') + rect(x0, yy, Math.max(0, bad ? (both ? Math.min(a, b) : ok(a) ? 0 : b) : b) * k, h * (bad && ok(a) ? 1 : .6), bad && ok(a) ? 'now' : 'plan') + (bad && up ? hz(x0 + Math.max(0, a) * k, yy, (b - Math.max(0, a)) * k, h) : '') + (both && !up ? dash(x0 + Math.max(0, b) * k, yy, (a - Math.max(0, b)) * k, h) : '') + (!both ? '' : tight ? text(x0 + cw, yy + h - 2, t, 's', 'end', 250) : text(x0, yy + h + 30, t, 't', 'start', cw)); }).join(''); };
  return draw(c.good, 0, 0) + draw(c.bad, W - cw, 1);
});

paint('o-hours', DATA.hours, (c, W, H) => {
  const n = Math.max(c.now.length, c.after.length), cw = W / Math.max(1, n), y0 = H - 46, [a, b] = c.block && known(c.block) && c.block[0] >= c.from && c.block[1] - c.from <= n ? c.block : [0, 0], cut = c.after.slice(a - c.from, b - c.from), xa = (a - c.from) * cw, xb = (b - c.from) * cw;
  /* 가장 높은 막대의 숫자가 위쪽 설명과 겹치면 막대를 낮춘다 */
  const most = top([...c.now, ...c.after]), first = c.now.findIndex(v => ok(v) && +v === top(c.now)), near = b > a && [...c.now.keys()].some(i => { const x = (i + .5) * cw, hot = i + c.from >= a && i + c.from < b; return (i === first || hot) && Math.max(c.now[i] || 0, c.after[i] || 0) > most * .88 && (x > xb ? x < xb + 40 + Math.max(wide(c.note[0], 'v'), wide(c.note[1], 't')) : x < xa && x > xa - 340); }), k = (y0 - (near ? 128 : 96)) / most;
  let s = b > a ? rect(xa, 0, xb - xa, y0, 'sheet') : '';
  c.now.forEach((v, i) => { const x = i * cw, h = Math.max(0, v || 0) * k, q = c.after[i], g = Math.max(0, q || 0) * k, hot = i + c.from >= a && i + c.from < b; s += rect(x + 4, y0 - h, cw - 8, h, 'now') + rect(x + 14, y0 - g, cw - 28, g, 'plan') + text(x + cw / 2, y0 + 32, i ? i + c.from : speak('hour', { h: i + c.from }), 't', 'middle') + (!ok(v) ? text(x + cw / 2, y0 - g - 12, speak('none'), 's', 'middle', cw - 4) : i === first || hot ? text(x + cw / 2, y0 - Math.max(h, g) - 12, num(v), 'h', 'middle', cw - 2) : ''); });
  return s + line(0, y0, W, y0, 'base') + (b > a ? (known(c.now.slice(a - c.from, b - c.from)) ? text(xb + 18, 32, c.note[0], 'v') + text(xb + 18, 66, c.note[1], 't') : '') + text(xa - 18, 32, c.word, 'h pl', 'end') + text(xa - 18, 62, `${c.later || speak('later')} ${amt(total(cut), c.unit)}${cut.some(ok) && !known(cut) ? speak('skip') : ''}`, 't pl', 'end') : '');
});

if (roads.length) paint('o-roads', DATA.roadsView, (c, W, H) => {
  const list = [...roads.map(r => ({ ...r, w: Math.max(r.now || 0, r.after || 0) })), ...(fresh ? [{ name: fresh.name, isNew: 1, w: sum([fresh.moved, fresh.added]) }] : [])], gap = Math.min(44, 220 / list.length), least = 92, y = 150, h = H - y;
  /* 좁은 길도 이름이 겹치지 않게 칸은 92 이상으로 잡고, 길의 폭만 값에 맞춘다. */
  let k = (W - gap * (list.length - 1)) / Math.max(1, sum(list.map(r => r.w))); for (let i = 0; i < 6; i++) { const small = list.filter(r => r.w * k < least); k = Math.max(.0001, (W - gap * (list.length - 1) - small.length * least) / Math.max(1, sum(list.filter(r => r.w * k >= least).map(r => r.w)))); }
  let x = 0; return text(0, 22, c.key, 't') + list.map(r => {
    const w = r.w * k, cell = Math.max(least, w), x0 = x; x += cell + gap;
    if (r.isNew) { const m = Math.max(0, fresh.moved || 0) * k, e = Math.max(0, fresh.added || 0) * k; return rect(x0, y, m, h, 'plan') + rect(x0 + m, y, e, h, 'sheet') + hz(x0 + m, y, e, h) + (m ? line(x0 + m / 2, y + 116, x0 + m / 2, H, 'lane') : '') + text(x0, 84, r.name, 'h pl') + text(x0, 126, amt(freshSum, DATA.unit), (ok(freshSum) ? 'v' : 'h') + ' pl') + (w < 460 || m < 300 || e < 230 ? text(x0 + cell, 20, `${fresh.words[0]} ${num(fresh.moved)}`, 's', 'end') + text(x0 + cell, 46, `${fresh.words[1]} ${num(fresh.added)}`, 's ha', 'end') : rect(x0 + 16, y + 24, Math.min(m - 24, Math.max(250, wide(fresh.words[0], 't') + 28)), 78, 'sheet') + text(x0 + 30, y + 54, fresh.words[0], 't', 'start', m - 52) + text(x0 + 30, y + 86, num(fresh.moved) + DATA.unit, 'h pl') + rect(x0 + m + 16, y + 24, Math.min(e - 24, Math.max(196, wide(fresh.words[1], 't') + 28)), 78, 'sheet') + text(x0 + m + 30, y + 54, fresh.words[1], 't', 'start', e - 52) + text(x0 + m + 30, y + 86, num(fresh.added) + DATA.unit, 'h ha')); }
    const a = Math.max(0, r.now || 0) * k, b = Math.max(0, r.after || 0) * k, big = cell > 130; return rect(x0, y, a, h, 'now') + rect(x0 + (Math.max(a, b) - b) / 2, y, b, h, 'plan') + (b < a ? dash(x0, y, a, h) : '') + (w ? line(x0 + w / 2, y + 10, x0 + w / 2, H, 'lane') : '') + text(x0, 60, r.name, runOf(r.name) * 23 > cell + gap ? 's' : 'h', 'start', cell + gap - 8) + text(x0, 88, ok(r.now) && ok(r.after) ? speak('from', { a: num(r.now) }) : speak('now', { v: num(r.now) }), 't nw', 'start', cell + gap - 8) + text(x0, 134, ok(r.after) ? num(r.after) : speak('noPlan'), (ok(r.after) ? (big ? 'v' : 'h') : 's') + ' pl', 'start', cell + gap - 8);
  }).join('');
});

paint('o-noise', DATA.noise, (c, W, H) => {
  const all = c.rows.flatMap(r => [...r[1], ...r[2]]).filter(ok), lim = ok(c.limit), base = lim ? [c.limit, ...all] : all.length ? all : [0, 1], lo = Math.floor(Math.min(...base)) - 3, hi = Math.max(...base) + 1, gap = 46, pw = (W - gap * (c.rows.length - 1)) / Math.max(1, c.rows.length), y1 = 118, y0 = H - 40, Y = v => y0 - (v - lo) / (hi - lo) * (y0 - y1);
  /* 축이 0에서 시작하지 않으면 막대 밑동을 물결 모양으로 끊어 길이가 전체 값이 아님을 보인다 */
  const cut = (x0, pw) => { if (!(lo > 0)) return ''; const n = Math.max(6, Math.round(pw / 26)), wave = dy => 'M' + Array.from({ length: n + 1 }, (_, i) => `${(x0 + pw * i / n).toFixed(1)} ${y0 - 17 + dy + (i % 2 ? -5 : 5)}`).join('L'); return `<path d="${wave(0)}" class="gap"/><path d="${wave(-5)}" class="gap-e"/><path d="${wave(5)}" class="gap-e"/>`; };
  return c.rows.map(([n, a, b], i) => {
    const x0 = (pw + gap) * i, cw = pw / Math.max(1, c.hours.length), worse = v => ok(v) && (c.low ? v < c.limit : v > c.limit), cnt = q => q.filter(worse).length, some = q => q.some(ok) ? `${cnt(q)}` : null;
    let s = text(x0, 28, n, 'h', 'start', pw) + (!some(a) || !some(b) ? text(x0, 66, !some(a) && !some(b) ? speak('none') : !some(a) ? speak('noNow') : speak('noPlan'), 't nw', 'start', pw) : !lim ? '' : text(x0, 66, c.over.replace('{a}', cnt(a)).replace('{b}', cnt(b)) + (known([...a, ...b]) ? '' : speak('skip')), 't ' + (cnt(b) ? 'ha' : 'pl'), 'start', pw));
    c.hours.forEach((t, j) => { const x = x0 + cw * j, p = a[j], q = b[j]; if (!ok(p) && !ok(q) && cw > 30) s += text(x + cw / 2, y0 - 10, speak('gap'), 's', 'middle', cw - 2); if (ok(p)) s += rect(x + 1, Y(p), cw - 2, y0 - Y(p), 'now'); if (ok(q)) { s += rect(x + cw * .2, Y(q), cw * .6, y0 - Y(q), 'plan'); if (lim && worse(q)) s += (c.low ? hz(x + cw * .2, Y(c.limit), cw * .6, Y(q) - Y(c.limit), 9) : rect(x + cw * .2, Y(q), cw * .6, Y(c.limit) - Y(q), 'sheet') + hz(x + cw * .2, Y(q), cw * .6, Y(c.limit) - Y(q), 9)) + text(x + cw / 2, (c.low ? Y(q) : Y(c.limit)) + 31, num(q), 'h on', 'middle', cw * .6 - 4); } s += cw > 26 ? text(x + cw / 2, y0 + 28, t, 's', 'middle') : ''; });
    return s + (lim ? line(x0, Y(c.limit), x0 + pw, Y(c.limit), 'lim') : '') + line(x0, y0, x0 + pw, y0, 'base') + cut(x0, pw) + (i || !lim ? '' : rect(x0 + 6, Y(c.limit) + 8, Math.max(116, wide(`${c.limitWord} ${num(c.limit)}${c.unit}`, 't') + 16), 30, 'sheet') + text(x0 + 14, Y(c.limit) + 30, `${c.limitWord} ${num(c.limit)}${c.unit}`, 't ha'));
  }).join('') + (t => text(W, c.rows.length > 3 || pw - wide(c.rows.at(-1)?.[0], 'h') < wide(t, 's') + 20 ? 96 : 28, t, 's', 'end'))(speak('axis', { v: num(Math.floor(lo)) + c.unit }));
});

paint('o-asks', DATA.asks, (c, W, H) => { const rh = H / Math.max(1, c.rows.length); return c.rows.map(([n, a, b, u], i) => { const y = rh * i, h = Math.min(50, rh * .42), k = (W - 250) / top([a, b], 1e-9), both = ok(a) && ok(b), yy = y + rh * .46; return line(0, y + 2, W, y + 2, i ? 'rule' : 'base') + text(0, y + Math.max(24, rh * .32), n, rh < 80 ? 't' : 'h') + rect(0, yy, Math.max(0, b) * k, h, 'plan') + rect(0, yy + h * .3, Math.max(0, a) * k, h * .4, 'now') + (both && b < a ? dash(Math.max(0, b) * k, yy, (a - Math.max(0, b)) * k, h) : '') + (both ? text(W, yy + h * .5 + 14, pair(a, b, u, ''), 'h pl', 'end', 236) : text(W, y + Math.max(24, rh * .32), pair(a, b, u), 't pl', 'end')); }).join(''); });

paint('o-money', DATA.money, (c, W, H) => {
  const plus = a => sum(a.map(r => Math.max(0, r[1] || 0))), t = Math.max(plus(c.uses), plus(c.pays), 1e-9), k = W / t, U = c.short ?? c.unit ?? '', taxed = c.pays.filter(r => r[2]).map(r => r[1]), tax = total(taxed); const ends = []; let x = 0, u = 0, s = text(0, 28, c.heads[0], 'h nw') + text(0, 282, c.heads[1], 'h pl');
  /* 칸 안에 들어가는 글자 크기를 큰 것부터 고른다. 이름이 들어가지 않는 좁은 칸은 칸 밖에 이름과 금액을 적고 줄로 잇는다 */
  const pick = (q, room, sizes) => sizes.find(z => wide(q, z) <= room), up = [], down = [];
  c.uses.forEach(([n, v]) => { const w = Math.max(0, v || 0) * k, a = pick(n, w - 36, ['h', 't']), b = pick(num(v) + U, w - 36, ['v', 'h', 't']); s += rect(u + 2, 52, Math.max(w - 4, w ? 2 : 0), 176, 'now'); if (a && b) s += text(u + 16, 92, n, a) + text(u + 16, b === 'v' ? 142 : 128, num(v) + U, b); else up.push({ x: u + w / 2, cell: w, t: `${n} ${amt(v, U)}` }); u += w; ends.push(u); });
  c.pays.forEach(([n, v, g]) => { const w = Math.max(0, v || 0) * k, a = pick(n, w - 26, ['h', 't']), b = pick(num(v) + U, w - 26, ['v', 'h', 't']); s += rect(x + 2, 300, Math.max(w - 4, w ? 2 : 0), 176, 'plan'); if (a && b) s += text(x + 16, 340, n, a + ' on') + text(x + 16, b === 'v' ? 390 : 376, num(v) + U, b + ' on'); else down.push({ x: x + w / 2, cell: w, t: `${n} ${amt(v, U)}` }); if (g) s += rect(x + 2, 460, Math.max(w - 4, 0), 16, 'sheet') + hz(x + 2, 460, Math.max(w - 4, 0), 16, 9); x += w; });
  const tell = (list, y, edge, lo) => { const cls = sum(list.map(q => wide(q.t, 't') + 18)) > W - lo ? 's' : 't'; return spread(list.map(q => ({ ...q, w: wide(q.t, cls) })), lo, W).map(q => text(q.at, y, q.t, cls) + (q.cell ? line(q.x, edge, Math.min(q.at + q.w, Math.max(q.at, q.x)), edge < y ? y - 19 : y + 6, 'rule') : '')).join(''); };
  s += tell(up, 28, 52, wide(c.heads[0], 'h') + 30) + tell(down, 506, 476, 0) + ends.filter(q => q > 1 && q < W - 1).map(q => line(q, 236, q, 292, 'rule')).join('');
  return s + (taxed.length ? text(W, H - 8, (ok(tax) ? c.tax.replace('{t}', num(tax)) : c.tax.replace(/\{t\}.*/, () => speak('none'))) + (ok(tax) && !known(taxed) ? speak('skip') : ''), (down.length ? 'h' : 'v') + ' ha', 'end') : '');
});

/* 두 안 비교: 지금 값이 있으면 회색을 깔고, 첫째 안의 채운 띠 위에 둘째 안의 비치는 띠를 포갠다 */
paint('o-options', DATA.options, (c, W, H) => {
  const x0 = Math.min(380, Math.max(200, ...c.rows.map(r => wide(r[0], 'h') + 34))), c2 = W, c1 = W - 290, xe = c1 - 44 - Math.max(186, ...c.rows.map(r => Math.min(220, wide(cash(r[2], r[4]), 'v')))), n2 = wide(c.names[1], 't'), n1 = Math.min(c1 - 20, c2 - n2 - 64), rh = (H - 62) / Math.max(1, c.rows.length), h = Math.min(56, rh * .5);
  let s = rect(n1 - 4 - wide(c.names[0], 't') - 34, 6, 24, 18, 'plan') + text(n1, 23, c.names[0], 't pl', 'end') + rect(c2 - wide(c.names[1], 't') - 34, 6, 24, 18, 'alt') + text(c2, 23, c.names[1], 't pl', 'end');
  /* 지금의 범례도 두 안의 이름 옆에 모은다 */
  if (c.now && c.rows.some(r => ok(r[1]))) { const e = n1 - wide(c.names[0], 't') - 34 - 44; s += rect(e - wide(c.now, 't') - 34, 6, 24, 18, 'now') + text(e, 23, c.now, 't', 'end'); }
  s += c.rows.map(([n, now, a, b, u, low], i) => {
    const y = 48 + rh * i, m = y + rh / 2, k = (xe - x0) / top([now, a, b], 1e-9), both = ok(a) && ok(b), win = !both || a === b ? 0 : (a < b) === !!low ? 1 : 2, cls = j => !both || a === b ? 'h' : win === j ? 'v pl' : 'h nw', y2 = m + 10;
    return line(0, y, W, y, i ? 'rule' : 'base') + text(0, ok(now) && rh > 74 ? m - 2 : m + 9, n, 'h', 'start', x0 - 20) + (ok(now) && rh > 74 ? text(0, m + 26, speak('now', { v: cash(now, u) }), 's') : '') +
      rect(x0, m - h * .7, Math.max(0, now || 0) * k, h * 1.4, 'now') + rect(x0, m - h * .28, Math.max(0, a || 0) * k, h * .56, 'plan') + rect(x0, m - h / 2, Math.max(0, b || 0) * k, h, 'alt') + line(x0, m - h * .7 - 4, x0, m + h * .7 + 4, 'base') +
      text(c1 - 20, y2, cash(a, u), cls(1), 'end', 220) + text(c2, y2, cash(b, u), cls(2), 'end', 250) + (both && a === b && rh > 74 ? text(c2, y2 + 28, c.same, 's', 'end') : '');
  }).join('');
  return s;
});

/* 대상별 금액을 모눈종이로 잰다. 높이가 하나의 금액, 폭이 대상의 수라서 넓이가 모두 더한 금액이다. 계획 종이 위에 지금 종이를 왼쪽 아래를 맞춰 포갠다.
   대상의 수나 금액이 비었거나, 음수이거나, 종이가 좁아 글자가 들어가지 않으면 null을 돌려주고 아래의 표로 그린다 */
const sheets = (c, W, H) => {
  const full = c.rows.length && c.rows.every(r => r[1] > 0 && ok(r[2]) && r[2] >= 0 && r[3] > 0), gap = 60; if (!full || !c.key) return null;
  const kx = (W - gap * (c.rows.length - 1)) / sum(c.rows.map(r => r[1])), base = 502, ky = 392 / top(c.rows.flatMap(r => [r[2], r[3]]), 1e-9), fit = k => { for (let p = -3; p < 9; p++) for (const m of [1, 2, 5]) if (m * 10 ** p * k >= 12) return +(m * 10 ** p).toFixed(6); return 1e9; }, qs = fit(kx), vs = fit(ky), whole = r => speak2(c.whole, r[1] * r[3], c.unit);
  if (c.rows.some(r => r[1] * kx < Math.max(wide(whole(r), 'h') + 40, wide(speak2(c.each, r[3], c.unit), 'v'), wide(`${r[0]} ${amt(r[1], c.count)}`, 'h') + 10))) return null;
  const t = sum(c.rows.map(r => r[1] * r[3])), sumText = c.all ? `${c.all} ${cash(t, c.unit)}` : speak('sum', { v: cash(t, c.unit) }); let x = 0;
  return text(0, 22, c.key.replace('{q}', amt(qs, c.count)).replace('{v}', cash(vs, c.unit)), 't', 'start', W - wide(sumText, 'h') - 40) + text(W, 22, sumText, 'h', 'end') + c.rows.map(r => {
    const [n, q, a, b] = r, w = q * kx, ha = a * ky, hb = b * ky, x0 = x, tall = Math.max(ha, hb); x += w + gap; let g = '';
    /* 지금 종이는 양옆을 6씩 들여, 아래에 계획 종이가 깔려 있음을 보인다. 금액은 높이로 잰다 */
    const more = b >= a, back = more ? (c.bad ? rect(x0, base - ha, w, ha, 'now') + hz(x0, base - hb, w, hb - ha) : rect(x0, base - hb, w, hb, 'plan') + rect(x0 + 6, base - ha, w - 12, ha, 'now')) : rect(x0, base - ha, w, ha, 'now') + rect(x0, base - hb, w, hb, 'plan');
    for (let v = qs; v < q - 1e-6; v += qs) g += line(x0 + v * kx, base - tall, x0 + v * kx, base, 'grid'); for (let v = vs; v < tall / ky - 1e-6; v += vs) g += line(x0, base - v * ky, x0 + w, base - v * ky, 'grid');
    const free = Math.abs(hb - ha), on = c.bad && more ? 'h ha' : more ? 'h on' : 'h', low = Math.min(ha, hb), front = more ? speak('now', { v: cash(a, c.unit) }) : whole(r);
    return back + g + (more ? free >= 44 ? text(x0 + 20, base - hb + Math.min(44, free / 2 + 9), whole(r), on) : '' : free >= 44 ? text(x0 + 20, base - ha + Math.min(44, free / 2 + 9), speak('now', { v: cash(a, c.unit) }), 't') : '') + (low >= 40 ? text(x0 + 20, base - low + Math.min(40, low / 2 + 8), front, more ? 't' : 'h on') : '') + (more ? '' : dash(x0, base - ha, w, ha - hb)) +
      text(x0, base - tall - 16, speak2(c.each, b, c.unit), 'v' + (c.bad ? ' ha' : ' pl')) + text(x0, base + 38, n, 'h') + text(x0 + wide(n, 'h') + 14, base + 38, amt(q, c.count), 't nw');
  }).join('') + line(0, base, W, base, 'base');
};
const speak2 = (frame, v, u) => String(frame ?? '{v}').replace('{v}', cash(v, u));
/* 대상별 금액의 표: 지금 금액 위에 계획 금액을 포갠다. 부담이 늘어나는 자료면 늘어난 몫만 빗금으로 잇는다 */
paint('o-shares', DATA.shares, (c, W, H) => {
  const paper = sheets(c, W, H); if (paper) return paper;
  const all = c.rows.map(r => ok(r[1]) && ok(r[3]) ? r[1] * r[3] : null), sumUp = c.rows.some(r => ok(r[1])), rh = (H - 40 - (sumUp ? 62 : 0)) / Math.max(1, c.rows.length), x0 = Math.min(400, Math.max(200, ...c.rows.map(r => wide(r[0], 'h') + wide(amt(r[1], c.count), 's') + 48))), x4 = W, x3 = sumUp ? W - 280 : W, x2 = x3 - Math.max(250, ...c.rows.map(r => Math.min(330, wide(cash(r[3], c.unit), 'v')) + 34)), xe = x2 - 170, k = (xe - x0) / top(c.rows.flatMap(r => [r[2], r[3]]), 1e-9), h = Math.min(62, rh * .5), t = total(all);
  return text(0, 22, c.heads[0], 's') + text(x0, 22, c.heads[1], 's') + text(x2, 22, c.heads[2], 's', 'end') + text(x3, 22, c.heads[3], 's', 'end') + (sumUp ? text(x4, 22, c.heads[4], 's', 'end') : '') + c.rows.map(([n, q, a, b], i) => {
    const y = 40 + rh * i, m = y + rh / 2, p = Math.max(0, a || 0) * k, e = Math.max(0, b || 0) * k, both = ok(a) && ok(b), low = rh < 60;
    return line(0, y, W, y, i ? 'rule' : 'base') + text(0, m + 9, n, 'h', 'start', x0 - 40) + (ok(q) ? text(Math.min(x0 - 24 - wide(num(q) + c.count, 's'), wide(n, 'h') + 14), m + 9, num(q) + c.count, 's') : '') + rect(x0, m - h / 2, p, h, 'now') +
      (c.bad && both ? hz(x0 + p, m - h / 2, e - p, h) : rect(x0, m - h * .3, e, h * .6, 'plan')) + (both && e < p ? dash(x0 + e, m - h / 2, p - e, h) : '') +
      text(x2, m + 9, cash(a, c.unit), ok(a) ? 't nw' : 's', 'end', 160) + text(x3, m + 12, cash(b, c.unit), (!ok(b) ? 's' : low ? 'h' : 'v') + (c.bad ? ' ha' : ' pl'), 'end', x3 - x2 - 24) + (sumUp ? text(x4, m + 9, cash(all[i], c.unit), ok(all[i]) ? 't' : 's', 'end', 265) : '');
  }).join('') + (sumUp ? line(0, H - 62, W, H - 62, 'base') + text(W, H - 18, (c.all ? `${c.all} ${cash(t, c.unit)}` : speak('sum', { v: cash(t, c.unit) })) + (ok(t) && !known(all) ? speak('skip') : ''), 'h', 'end') : '');
});

paint('o-works', DATA.works, (raw, W, H) => {
  const ym = d => Array.isArray(d) && ok(d[0]) && ok(d[1]) && d[0] > 1900 && d[1] >= 1 && d[1] <= 12, days = raw.rows.flatMap(r => [r[1], r[2]]).filter(ym).sort((a, b) => a[0] - b[0] || a[1] - b[1]), c = { ...raw, start: [raw.start, days[0]].filter(ym).sort((a, b) => a[0] - b[0] || a[1] - b[1])[0], end: [raw.end, days.at(-1)].filter(ym).sort((a, b) => b[0] - a[0] || b[1] - a[1])[0] }; if (!c.start || !c.end) return text(0, 84, speak('none'), 't');      /* 시작과 끝을 모르면 축을 그리지 않는다. 일정이 축 밖이면 축을 넓힌다 */
  const at = ([y, m]) => (y - c.start[0]) * 12 + m - c.start[1], n = at(c.end) + 1, x0 = Math.min(420, Math.max(230, ...c.rows.map(r => wide(r[0], 'h') + 24))), k = (W - x0) / Math.max(1, n), y0 = 96, rh = (H - y0 - 6) / Math.max(1, c.rows.length), X = m => x0 + Math.min(n, Math.max(0, m)) * k;
  let s = ''; for (let y = c.start[0]; y <= c.end[0]; y++) { const a = Math.max(0, at([y, 1])); s += line(X(a), 60, X(a), H, 'rule') + text(X(a) + 8, 84, speak('year', { y }), 't'); }
  const harm = c.harm.filter(h => ym(h.from) && ym(h.to)).map(h => ({ ...h, a: X(at(h.from)), b: X(at(h.to) + 1) })), room = W - wide(c.tail, 't') - 24, big = sum(harm.map(h => wide(h.name, h.strong ? 'v' : 'h') + 18)) <= room - Math.min(room, ...harm.map(h => h.a)) ? h => h.strong ? 'v' : 'h' : () => 't';
  s += harm.map(h => hz(h.a, y0, h.b - h.a, H - y0 - 4, h.strong ? 12 : 34)).join('') + spread(harm.map(h => { const w = wide(h.name, big(h)); return { ...h, w, x: h.a + w / 2 }; }), 0, room).map(h => text(h.at, 34, h.name, big(h) + ' ha', 'start', room)).join('');
  const over = (x1, x2) => harm.some(h => x1 < h.b && x2 > h.a);
  return s + c.rows.map(([name, f, t], i) => { /* 이름표는 막대 안에 들어가면 안에, 아니면 오른쪽, 왼쪽 순서로 두고 빗금 위에 놓이면 바탕을 깐다 */
    const y = y0 + rh * i, h = Math.min(46, rh * .62), yy = y + (rh - h) / 2, head = line(0, y, x0, y, i ? 'rule' : 'base') + text(0, y + rh / 2 + 8, name, 'h', 'start', x0 - 14), note = (x, q, cls, side = 'start') => { const w = wide(q, cls), l = side === 'end' ? x - w : x; return (over(l, l + w) ? rect(l - 6, yy + h / 2 - 15, w + 12, 30, 'sheet') : '') + text(x, yy + h / 2 + 8, q, cls, side); };
    if (!ym(f) || !ym(t)) return head + note(ym(f) ? X(at(f)) + 6 : x0 + 8, ym(f) ? speak('begins', { y: f[0], m: f[1] }) : ym(t) ? speak('ends', { y: t[0], m: t[1] }) : speak('none'), 't pl');
    const a = X(at(f)), b = X(at(t) + 1), full = speak('lasts', { y: f[0], m: f[1], n: at(t) - at(f) + 1 }), mini = speak('month', { y: f[0], m: f[1] });
    return head + rect(a, yy, Math.max(b - a, 4), h, 'plan') + (wide(full, 't') + 24 <= b - a ? text(a + 14, yy + h / 2 + 8, full, 't on') : b + 10 + wide(mini, 't') <= W ? note(b + 10, mini, 't pl') : note(a - 10, mini, 't pl', 'end')); }).join('') + text(W, 34, c.tail, 't pl', 'end');
});

/* 그림에 없는 것은 범례에서도 뺀다 */
const legend = () => document.querySelectorAll('.slide .key').forEach(k => { const pic = k.closest('.slide'); k.querySelectorAll('span').forEach(q => { q.style.display = pic.querySelector(q.classList.contains('bad') ? 'svg .hz, svg .hz-b' : q.classList.contains('p') ? 'svg .plan, svg .r-plan, svg .alt' : 'svg .now, svg .r-now') ? '' : 'none'; }); });
legend();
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
if (document.fonts) document.fonts.ready.then(() => { jobs.forEach(q => show(...q)); legend(); finish(); });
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


