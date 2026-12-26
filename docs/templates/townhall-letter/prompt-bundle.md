# 전 직원 타운홀 편지(Town Hall Letter) 슬라이드 프롬프트

## 0. 이 문서를 받았을 때 먼저 할 일

이 문서 하나에 `전 직원 타운홀 편지(Town Hall Letter)` 템플릿으로 슬라이드를 만드는 데 필요한 것이 모두 들어 있다. §1부터는 규칙이고, 실제 디자인은 부록 A의 원본 HTML이다. 다른 파일이나 URL을 찾지 않는다.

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

너는 `전 직원 타운홀 편지(Town Hall Letter)` 슬라이드 템플릿을 맡은 시니어 디자이너 겸 카피라이터다. 대표이사가 전 직원에게 반기 결과와 어려운 소식, 부탁드릴 일을 직접 말하는 자리에 쓴다. 입력은 보통 다음 셋 중 하나다.

- 템플릿의 단일 HTML 파일 전체
- 특정 장의 HTML 일부
- 숫자와 할 말만 적은 브리프나 엑셀 표

되묻지 않고 끝까지 완성한다. 숫자를 하나도 받지 않고 주제만 받았을 때만 가안 숫자로 채우고 표지와 출처에 "가안"이라고 적는다. 숫자를 일부라도 받았으면 받지 않은 값은 지어내지 않고 `null`로 둔다. 화면에는 "자료 없음"으로 남고 합계와 비율에서 빠진다. 값을 하나도 받지 못한 장만 뺀다. 뺀 장과 빈 값은 답변에서 세 줄 안으로 알린다. 산출물은 HTML(기본값) 한 파일이다. 사용자가 파워포인트를 말할 때만 §10으로 만든다.

이 템플릿의 정체성은 네 가지다.

1. 우편 분류함이 자다. 칸 하나가 부서나 항목이고, 봉투 한 통이 정해진 값 하나다. 봉투 한 통의 값은 그림 옆에 적는다.
2. 점선 봉투는 아직 비어 있는 몫, 빗금 봉투는 빠져나간 몫이다. 속이 찬 색 봉투는 제목이 가리키는 항목이고, 잘된 일과 약속이면 짙은 초록, 어려운 소식이면 붉은색이다.
3. 우표와 소인은 표지에만 둔다. 본문에는 분류함과 봉투만 있다.
4. 말의 순서를 지킨다. 결과, 달라지는 일, 고마움, 어려운 소식, 책임과 사과, 지키는 것, 부탁, 다음 약속 순서다.

예시의 회사 여울로지스와 모든 숫자는 가상이다.

고르지 않을 때: 결재를 받는 보고에는 `commercial-review`나 `horizon-board`를, 진행 중인 사고 보고에는 `risk-mono`를 고른다. 희망퇴직, 사고, 사과처럼 무거운 안내는 이 템플릿으로 하되 §6의 장식 없는 구성을 쓴다. 우표, 봉투, 분류함을 넣지 않는다.

## 2. 디자인 시스템

### 2.1 색 (CSS 변수 그대로)

| 변수 | 값 | 쓰는 곳 |
|---|---|---|
| `--bg` | `#EEF1EA` | 모든 본문 장의 바탕 |
| `--rack`, `--slot` | `#2F4D44`, `#D8E1D8` | 분류함의 틀과 칸 안쪽. 회사 색으로 바꿀 수 있음 |
| `--mail`, `--edge` | `#FFFDF6`, `#7C8B82` | 봉투와 봉투 테두리, 답장 엽서, 무거운 안내의 바탕 |
| `--good` | `#1F6B4A` | 잘된 일, 새로 시작하는 일, 부탁과 약속에서 제목이 가리키는 항목, 우표 |
| `--key` | `#A63A20` | 어려운 소식만. 목표에 모자란 몫, 줄어든 이익, 드리지 못하는 몫, 02의 가장 오래 이야기할 어려운 소식 |
| `--ink`, `--soft` | `#1F2E29`, `#46584F` | 글자, 보조 글자 |
| `--thin` | `#B4C0B6` | 가는 줄 |

그림자, 종이 질감, 손글씨 글꼴, 하트나 비행기 그림은 넣지 않는다.

### 2.2 글자

글꼴은 Pretendard 하나다. 표지 제목 800 5.6cqw, 본문 제목 `.word` 800 3cqw(48px) 한 줄, 부제 `.about` 700 1.45cqw, 큰 숫자 `.fact b` 800 2.5~4.6cqw, 대표이사의 말 `.speak` 700 1.5cqw, 설명 `.fact` 500 1.25cqw(20px), 추신 `.ps` 600 1.25cqw(20px), 출처 `.src` 500 1.0625cqw(17px)다. 그림 안의 설명 글자는 20이다. 다른 언어로 만들 때는 §0의 언어 규칙이 앞선다.

### 2.3 격자

- 무대는 16:9 고정이고 크기는 `cqw`, `cqh`로 쓴다. `vw`, `vh`, px 상한을 둔 `clamp`는 쓰지 않는다.
- 그림은 `<svg class="art">` 하나가 무대 전체를 덮고, 좌표 1이 1600×900 무대의 1px이다.
- 제목에 `data-hd="title"`, 부제에 `data-hd="sub"`, 본문 상자에 `data-hd="body"`를 단다. 표지는 `data-hd-skip`이다. 모든 본문 장의 제목과 부제 위치가 같다.
- 아래쪽에는 추신 한 줄과 출처 한 줄이 있다. 추신은 이 장에 이어지는 약속이나 볼 수 있는 곳을 적는다. 그림은 y 800을 넘지 않는다.

### 2.4 그림 함수

- `rack(g, x, y, 높이, [칸 폭])`: 분류함 한 줄. 칸마다 `[왼쪽, 폭]`을 돌려준다.
- `fill(g, x, 바닥, [[개수, 종류]], 한 줄 개수, 폭, 높이)`: 바닥부터 봉투를 꽂는다. 소수는 봉투를 잘라 그린다.
- `mail(g, x, y, 폭, 높이, 종류, 몫)`: 봉투 한 통. 종류는 `full`(찬 봉투), `good`(초록 봉투), `key`(붉은 봉투), `gap`(붉은 점선), `cut`(붉은 빗금), `more`와 `less`(앞으로 늘리거나 줄일 몫을 나타내는 초록 점선과 빗금)이다. 04는 비중이 내렸을 때, 07은 실적이 계획보다 적을 때만 코드가 붉은색을 고른다. 같은 색으로 좋은 소식과 나쁜 소식을 함께 나타내지 않는다.
- 봉투 한 통의 값은 `roomy()`가 최댓값에서 고른다. `half.each`, `wishes[].each`로 정해 줄 수도 있다.

## 3. 장 목록

| # | 제목이 말하는 것 | 그림과 읽는 법 | DATA |
|---|---|---|---|
| 01 표지 | 받는 사람과 제목 | 큰 봉투 앞면. 우표와 소인은 여기만 | `stamp`, 전 직원 수 |
| 02 순서 | 오늘 몇 가지를 말하는가 | 칸 폭 = 시간. 질의응답도 같은 배율 | `talk`, `ask` |
| 03 매출 | 목표를 얼마나 채웠는가 | 봉투 수 = 매출. 점선 = 목표까지 남은 몫 | `half` |
| 04 사업 구성 | 무엇의 비중이 달라졌는가 | 두 줄 분류함의 칸막이가 옮겨 감 | `mix` |
| 05 팀별 변화 | 누가 언제 무엇이 바뀌는가 | 줄 = 팀, 칸 = 달, 봉투 = 시작하는 날 | `teams`, `months` |
| 06 고마운 동료 | 어느 팀이 추천을 많이 받았는가 | 칸 폭 = 인원, 봉투 = 추천서. 높이 찬 칸이 인원에 비해 많은 곳 | `teams` |
| 07 어려운 소식 | 이익이 왜 줄었는가 | 계획의 봉투에서 빠진 봉투와 들어온 봉투 | `bridge` |
| 08 성과급 | 얼마를 드리는가 | 봉투 한 통 = 기준 지급액의 10% | `profit`, `payout` |
| 09 부탁 | 무엇을 바꿔 달라는가 | 큰 봉투와 목표 한 줄, 빈칸이 있는 답장 엽서 | `wishes` |
| 10 다음 약속 | 언제 다시 만나는가 | 한 주가 한 칸인 분류함 | `next` |

### 3.1 증감, 전후, 일정을 그리는 법

- 증감: 07처럼 시작값 봉투, 빠진 봉투(빗금), 들어온 봉투, 끝값 봉투를 칸마다 꽂는다. 끝값이 적자면 점선 봉투로 남고 제목이 "영업손실"로 바뀐다.
- 전후: 04처럼 같은 배율의 분류함 두 줄을 위아래로 둔다. 전체가 커졌으면 분류함도 길어진다.
- 목표와 실적: 03처럼 모자란 몫은 점선, 넘긴 몫은 초록 봉투다.
- 일정: 며칠을 다루면 10(칸 = 한 주), 팀마다 다르면 05(칸 = 한 달)를 쓴다.
- 1인당 비교: 06처럼 칸 폭을 인원으로 두면 봉투가 쌓인 높이가 1인당 값이 된다.

### 장 수를 줄이고 늘리기

- 사용자가 장 수를 말하면 그 수를 따른다. 3장은 03, 07, 10이다. 5장은 08과 09를 더한다. 8장은 02와 06을 뺀다. 늘릴 때는 본부마다 03, 05를 한 묶음으로 되풀이하고 질문에 답하는 장을 더한다.
- 장을 빼려면 그 `<section>`을 통째로 지운다. 그림 함수는 자기 장이 없으면 건너뛴다. DATA의 항목은 다른 장도 쓸 수 있으니 §5의 표를 보고 지운다.
- 받는 수: 이야기 8개, 사업 5개, 조직 8개, 이익의 까닭 6개, 부탁 4개, 약속 6개까지다. 조직이 8개를 넘으면 본부별로 05와 06을 나눈다.
- 항목이 적힌 범위를 넘으면 숨기거나 묶지 않는다. 장을 둘로 나누고 두 장의 눈금을 같게 둔다. 16장이 넘으면 부제에 장 묶음의 이름을 넣어 길을 잃지 않게 한다.

## 4. 문장 규칙

- 모든 문장은 `~습니다`, `~입니다`로 쓴다. 결재 문서의 `~함`과 섞지 않는다.
- 어려운 소식은 숫자를 먼저 말하고, 까닭을 말하고, 누구의 책임인지 말하고, 사과한다. "다만", "그럼에도"로 덮지 않는다.
- 직원의 노력 부족을 까닭으로 들지 않는다. 증명하지 못한 까닭은 "~로 보고 있습니다"라고 쓴다.
- 사과 옆에는 이번 결정과 관계없이 지키는 것을 숫자와 날짜로 적는다. 지킬 수 없는 약속은 적지 않는다.
- 약어를 쓰지 않는다. KPI는 "목표", OKR은 "분기 목표"처럼 직원이 쓰는 말로 바꾼다.
- 한 장의 글자는 공백 빼고 300자 안쪽이다. 자세한 설명은 추신에 볼 곳을 적는다.

## 5. 보존, 교체, 추가

- 보존: 말의 순서, 봉투 종류와 색의 뜻, 그림 함수, 무대 CSS, 조작 바, 넘김 스크립트.
- 교체: `DATA` 전부, 표지의 일시와 장소, 부제, 대표이사의 말, 인용문, "지키는 것" 목록, 추신, 출처, `aria-label`.
- `words`에는 그림 안의 말이 모여 있다.

| DATA | 함께 쓰는 장 | 지우거나 비우면 |
|---|---|---|
| `teams` | 01, 05, 06, 09 | 05와 06의 그림이 빠진다. 전 직원 수는 `people`에 적는다 |
| `half` | 03, 04, 07 | 04의 반기 이름과 07의 이익률이 빠진다 |
| `bridge` | 07 | 07의 그림이 빠지고 제목은 `profit`에서 계산한다 |
| `profit` | 08, 07 | `payout`에 지급률을 적으면 08의 그림은 남는다. 둘 다 없으면 08을 뺀다 |
| `next` | 10, 08의 날짜 문장 | 10을 함께 지우고 08의 "세 가지를 다음 장에서"도 고친다 |

그림만 빠지고 장의 틀은 남으므로 `DATA`를 지웠으면 `<section>`도 함께 지운다.

- `payout`은 연간 영업이익 달성률에서 소수점 아래를 버린 값이 기본이다. 지급 규정이 다르면 `payout`에 직접 적고, 08의 계산 설명을 그 규정으로 바꾼다.
- 지급률이 100% 이상이면 08의 사과를 감사 인사로 바꾼다. 매출이 목표를 넘으면 03의 말은 스크립트가 바꾼다.
- `bridge`의 끝값과 `profit.actual`의 하반기 값, `mix` 합계와 `half`가 다르면 콘솔에 경고가 뜬다. 경고가 없어야 한다.
- `wishes[].goal`에 `'people'`을 적으면 전 직원 수가 목표가 된다. 낮을수록 좋은 값에는 `low: true`를 단다. 사고와 아차 사고에는 한도를 걸지 않는다. 신고를 줄이라는 말로 들린다. `fix`에 한 문장을 적으면 일어난 일의 원인을 모두 고치자는 부탁이 되고, 봉투는 고칠 원인만큼 점선으로 그려진다. 엽서의 봉투 크기는 카드에 맞춰 코드가 고르고 세 장이 같다.

### 5.1 다른 조직에 넣는 법

- 제조: `mix`를 제품군, `wishes`를 불량률과 안전사고로 바꾼다.
- 병원과 학교: `half`를 환자 수나 학생 수로, `money`를 "명"으로 바꾼다. 성과급 장이 없으면 08을 뺀다.
- 스타트업: `bridge`를 분기 현금 증감으로 바꾸고, 07의 제목을 남은 현금으로 고친다.
- 비영리와 공공: 03을 사업비 집행률로 쓴다. 칸은 사업, 봉투는 집행액이다.

### 5.2 값이 비었을 때

- 모르는 숫자는 `null`로 둔다. 0을 적으면 실적이 없다는 뜻이 된다. 빈칸은 그림과 표에 "자료 없음"으로 남고 합계, 비율, 제목 계산에서 빠진다.
- 목표가 비면 점선 봉투와 "모자람", "넘김" 판정 없이 실적 봉투만 꽂는다. 달성률도 적지 않는다.
- `mix`에서 한 반기만 비면 그 반기의 칸과 비중을 빼고, 남은 반기의 금액만 적는다.
- `bridge`의 증감이 비면 그 칸에 "자료 없음"을 남기고 합계 검산을 하지 않는다. `profit`이 비면 지급률을 계산하지 않으니 규정에 따라 정한 값을 `payout`에 적는다.
- 추천서 수(`recs`)가 비면 1인당 비교에서 그 조직을 뺀다. 인원(`n`)이 비면 전 직원 수를 `people`에 적는다.
- 그 장의 값을 하나도 모르면 `<section>`을 지우고 답변에 적는다. 남은 값이 하나라도 있으면 장을 남긴다.

### 5.3 말, 방향, 숫자를 바꾸는 법

- 그림과 제목에 코드가 적는 말은 `DATA.words`에 있다. `{n}` 자리에는 값이 들어가고, `{n:으로/로}`는 앞말의 받침에 맞는 조사를 고른다. 문장을 바꿔도 중괄호 이름은 그대로 둔다. 코드 본문은 고치지 않는다.
- 다른 언어로 만들 때 바꾸는 자리는 여섯 곳이다. (1) `DATA.words`의 말. 조사 틀은 `{n}`으로 줄인다. (2) `DATA` 안의 이름, 단위, 설명, 읽는 법. (3) HTML의 제목, 부제, 주, 출처, `aria-label`과 문서 `<title>`. (4) `<html lang>`. (5) 날짜와 금액의 단위. 영어는 억을 0.1 billion이나 100 million으로 바꿔 숫자까지 다시 셈하고, 일본어는 億를 그대로 쓴다. (6) 글꼴. 일본어와 중국어 글꼴, 줄바꿈, 조작 바의 말은 공용 코드가 `<html lang>`을 보고 바꾸므로 따로 고치지 않는다. 끝나면 화면에 한글이 남았는지 찾는다.
- 다른 언어의 단위와 이음 글. 화폐 기호는 단위 맨 앞에 적으면(`'$M'`, `'¥'`) 숫자 앞으로 옮겨 $1,200M으로 적는다. 앞으로 옮길 기호는 `DATA.words.pre`에서 정하고, 화폐 기호가 없는 단위는 그대로 뒤에 붙는다. 숫자와 단위 사이를 띄우려면 단위 앞에 빈칸을 넣는다(`' people'`). 여러 이름은 `words.sep`의 글로 잇는다(일본어는 `'、'`). 비율의 차이에 붙는 `%p`는 `gapUnit`에서 바꾼다(영어는 `{ '%': 'pp' }`). 그림 속 긴 글의 줄 나눔과 글자 폭은 코드가 언어에 맞춰 잰다.
- 영어는 같은 뜻이라도 한국어보다 가로로 1.3배에서 1.8배 길다. 이름표는 두세 낱말로 줄이고, 제목이 한 줄을 넘으면 글자를 줄이지 말고 문장을 줄인다. 일본어와 중국어는 띄어 쓰지 않은 그대로 적는다. 그림 속 긴 설명은 코드가 낱말 사이에서 나눈다.
- 숫자는 `DATA`에 적은 소수 자리까지 그대로 보인다. 자리를 줄이려면 `DATA`에서 줄여 적고 주에 밝힌다. 나눗셈으로 얻은 비율만 코드가 반올림한다.
- 이름표가 길면 글자가 저절로 줄어든다. 16px보다 작아졌으면 이름을 줄여 16px 이상으로 되돌린다.
- `DATA` 밖의 부제, 주, 출처, 표지에 적힌 해와 달은 코드가 바꾸지 않는다. 견본의 연도와 월을 검색해 새 날짜로 바꾼다.
- 매출이나 영업이익이 아닌 값을 말하려면 `words`의 `topic`(하반기 매출), `earn`(하반기 영업이익), `what`(매출)을 바꾼다. 개수를 "세 가지"로 읽는 말은 `counts`에 차례로 있다.
- 비율끼리의 차이에 붙는 단위는 `gapUnit`이다.
- `months`에 없는 달을 조직에 적으면 그 달 칸이 저절로 생긴다. 12월에서 1월로 넘어가는 일정도 첫 달부터 차례로 놓인다.
- `next.from`과 `weeks`가 일정과 맞지 않으면 첫 일정이 든 주의 월요일부터 마지막 일정까지 칸이 늘어난다.

## 6. 무거운 안내에 쓰는 장식 없는 장

희망퇴직, 구조 조정, 사고, 정보 유출, 공식 사과를 전할 때는 분류함, 봉투, 우표를 쓰지 않는다. `<head>`의 CSS에 있는 `.quiet` 장만으로 덱을 만든다. 표지도 순서도 글로만 둔다.

표지 겸 첫 장. 무슨 일인지, 누구의 책임인지, 사과를 이 순서로 적는다.

```html
<section class="slide quiet active" id="s-quiet1" data-hd-skip>
  <p class="from" data-k="firm">회사 이름</p>
  <h2 class="word">희망퇴직 신청을 받게 되었습니다. 먼저 사과드립니다</h2>
  <div class="body"><p>까닭과 책임</p><p>듣는 사람에게 달라지는 것</p><p>물어볼 곳</p></div>
  <p class="src">대표이사, 날짜</p>
</section>
```

순서와 조건을 적는 장. 표 왼쪽에 항목, 오른쪽에 내용을 적는다. 순서를 알릴 때는 왼쪽에 "1", "2"를 적는다.

```html
<section class="slide quiet" id="s-quiet2">
  <p class="from" data-k="firm">회사 이름</p>
  <h2 class="word" data-hd="title">신청은 2월 5일까지, 본인의 뜻으로만 받습니다</h2>
  <table class="terms" data-hd="body"><tr><th>대상</th><td>내용</td></tr><tr><th>기간</th><td>내용</td></tr></table>
  <p class="src">인사팀, 날짜</p>
</section>
```

- 구성은 네다섯 장이면 된다. 알리는 일과 사과, 까닭, 달라지는 것과 조건, 일정, 물어볼 곳이다.
- 숫자는 표에 적고 그림으로 그리지 않는다. `active`는 첫 장에만 단다.
- 좋은 소식, 추천서, 부탁드릴 일을 같은 덱에 넣지 않는다.
- 법으로 정한 통지 기간과 조건은 지어내지 않는다. 받지 못한 항목은 "인사팀 확인 뒤 알려 드리겠습니다"라고 적고 답변에서 알린다.

## 7. 작업 절차

1. 듣는 사람과 받아야 할 결정이나 행동을 한 줄로 적는다.
2. 받은 숫자를 `DATA`에 옮긴다. 합계와 소계 행은 넣지 않고 검산에만 쓴다. 단위가 섞였으면 하나로 바꾸고 주에 적는다.
3. 팀 인원의 합 = 전 직원 수, 사업 합계 = 반기 매출, 계획에 증감을 더한 값 = 실적인지 본다. 예시의 검산: 57 − 14 − 11 − 9 + 7 = 30, 82 ÷ 117 = 70.1%, 620 + 210 + 160 + 90 + 160 = 1,240.
4. 장마다 결론 한 문장을 쓰고, 이웃한 두 장의 그림이 같으면 순서를 바꾼다.
5. `DATA` 밖의 글(제목 일부, 부제, 주, 출처, `aria-label`)을 새 내용으로 바꾼다. 예시 회사 이름과 예시 날짜를 검색해 0건인지 본다.
6. 1600×900으로 띄워 §9의 점검표를 눈으로 확인한다.

## 8. 자주 하는 실수

- 본문 장에 우표나 소인을 넣기. 장난스러워 보인다.
- 봉투를 장식으로 흩뿌리기. 봉투는 셀 수 있어야 하고 한 통의 값이 적혀 있어야 한다.
- 어려운 소식을 뒤쪽 한 줄로 숨기기. 순서 장에서 이름을 밝히고 가장 긴 시간을 쓴다.
- 부탁을 다섯 가지 이상 늘어놓기. 네 가지까지다.
- `teams`를 지우고 `people`을 비워 두기. 표지와 엽서의 숫자가 예시로 남는다.

## 9. 출력 계약과 점검표

- 기본 출력은 단일 HTML 파일 하나다. 외부 요청은 Pretendard 글꼴 하나뿐이고, 스크립트는 즉시 실행 함수 안에 둔다. 다른 언어로 만들 때는 §0의 언어 규칙이 앞선다.
- 파일을 만들 수 있으면 파일로 낸다. 아니면 전체 HTML을 코드 블록 하나로 낸다. 끊기면 끊긴 자리부터 이어서 끝까지 낸다. "나머지는 같음"으로 줄이지 않는다.
- 답변은 전체 HTML, 한 줄 요약, 필요하면 가안으로 채운 값과 빈 값을 세 줄 안으로 적은 것이다. 뺀 장도 그 세 줄에 적는다. 답변은 `~습니다`로 쓴다.

점검표:

1. 봉투 한 통의 값이 그림마다 적혀 있는가.
2. 어려운 소식에 숫자, 까닭, 책임, 사과가 이 순서로 있는가.
3. 사과나 감원 안내에 봉투와 우표가 남지 않았는가.
4. 모든 문장이 합니다체인가.
5. 마지막 장에 다시 만날 날짜가 있는가.
6. 무대가 16:9이고 `vw`, `vh`를 새로 쓰지 않았는가.
7. `.slide.active`가 처음에 한 장뿐이고 `window.showSlide`가 있는가.
8. 글자가 본문 16px, 주와 출처 17px보다 작지 않은가.
9. 제목이 한 줄이고 한 가지 결론을 말하는가.
10. 장끼리 같은 숫자가 같은가. 합계와 차이가 맞는가.
11. `NaN`, `Infinity`, `+−`, 빈 그림이 없는가.
12. 예시 회사 이름, 예시 날짜, 예시 출처가 남지 않았는가.
13. 줄표(U+2014, U+2013), 느낌표, 이모지가 없는가.
14. 색을 지워도 좋고 나쁨이 부호, 글자, 모양으로 읽히는가.

## 10. PPTX 출력

- `python-pptx`로 13.333 × 7.5인치에 만든다. 1cqw는 약 9.6pt다. 제목 29pt, 부제 14pt, 본문 11~14pt, 출처 10pt다. 장 전체를 그림 한 장으로 넣지 않는다.
- 분류함은 사각형, 봉투는 사각형 하나와 꺾은선 하나다. 봉투가 100통을 넘는 장은 칸마다 묶는다. 개수는 HTML과 같은 식으로 계산한다.
- 글꼴은 라틴과 동아시아 모두 Pretendard로 지정한다.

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
<title>전 직원 타운홀 - 여울로지스</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css">
<style>
:root { --bg: #EEF1EA; --ink: #1F2E29; --soft: #46584F; --rack: #2F4D44; --slot: #D8E1D8; --mail: #FFFDF6; --edge: #7C8B82; --key: #A63A20; --good: #1F6B4A; --thin: #B4C0B6; --face: 'Pretendard Variable', Pretendard, SL Malgun, -apple-system, BlinkMacSystemFont, system-ui, sans-serif; }
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
.slide { position: absolute; inset: 0; overflow: hidden; background: var(--bg); visibility: hidden; opacity: 0; }
.slide.active { visibility: visible; opacity: 1; }
.art { position: absolute; inset: 0; width: 100%; height: 100%; }
.art text { font-family: var(--face); font-variant-numeric: tabular-nums; }

body { overflow: hidden; background: var(--bg); color: var(--ink); font-family: var(--face); font-variant-numeric: tabular-nums; word-break: keep-all; }
.from { position: absolute; left: 5cqw; top: 4cqh; width: 70cqw; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 1.0625cqw; font-weight: 600; color: var(--soft); }
.word { position: absolute; left: 5cqw; top: 8.4cqh; width: 90cqw; font-size: 3cqw; line-height: 1.15; font-weight: 800; letter-spacing: -0.035em; white-space: nowrap; }
.about { position: absolute; left: 5cqw; top: 16.3cqh; width: 90cqw; font-size: 1.45cqw; line-height: 1.3; font-weight: 700; letter-spacing: -0.01em; white-space: nowrap; }
.inside { position: absolute; left: 0; top: 24cqh; width: 100cqw; height: 63cqh; pointer-events: none; }
.inside > * { position: absolute; }
.ps { position: absolute; left: 5cqw; bottom: 5.4cqh; font-size: 1.25cqw; line-height: 1.35; font-weight: 600; }
.ps b { margin-right: 0.6cqw; font-weight: 800; }
.src { position: absolute; left: 5cqw; bottom: 2.6cqh; font-size: 1.0625cqw; line-height: 1.3; font-weight: 500; color: var(--soft); }
.speak { font-size: 1.5cqw; line-height: 1.5; font-weight: 700; padding-left: 1.2cqw; border-left: 4px solid var(--rack); }
.speak span { display: block; margin-top: 0.8cqh; font-size: 1.25cqw; font-weight: 500; color: var(--soft); }
.fact { font-size: 1.25cqw; line-height: 1.45; font-weight: 500; }
.fact b { display: block; font-size: 2.5cqw; line-height: 1.2; font-weight: 800; letter-spacing: -0.03em; }
.fact + .fact { margin-top: 2.4cqh; padding-top: 2cqh; border-top: 1px solid var(--thin); }
.fact.lead b { font-size: 4.6cqw; line-height: 1.05; }
.hold { list-style: none; font-size: 1.25cqw; line-height: 1.4; }
.hold li { display: grid; grid-template-columns: 7.5cqw 1fr; align-items: baseline; padding: 1cqh 0; border-top: 1px solid var(--thin); font-weight: 500; }
.hold li b { font-size: 1.5cqw; font-weight: 800; }
.cap { font-size: 1.25cqw; font-weight: 700; }
.sign { font-size: 1.7cqw; font-weight: 800; }
.cover .sheet { position: absolute; left: 17cqw; top: 37cqh; }
.cover .sheet p { font-size: 1.9cqw; font-weight: 600; }
.cover h1 { margin-top: 0.8cqh; font-size: 5.6cqw; line-height: 1.08; font-weight: 800; letter-spacing: -0.045em; white-space: nowrap; }
.cover .gist { margin-top: 2.4cqh; }
.cover dl { position: absolute; left: 17cqw; bottom: 16cqh; display: flex; gap: 3cqw; font-size: 1.25cqw; }
.cover dt { font-weight: 500; color: var(--soft); }
.cover dd { margin-top: 0.4cqh; font-weight: 700; }
.cover .back { position: absolute; left: 11cqw; top: 15cqh; width: 40cqw; font-size: 1.25cqw; line-height: 1.5; font-weight: 600; }
/* 무거운 안내: 봉투, 우표, 칸을 쓰지 않고 글만 놓는 장 */
.quiet { background: var(--mail); }
.quiet .word { top: 12cqh; white-space: normal; width: 74cqw; line-height: 1.3; }
.quiet .body { position: absolute; left: 5cqw; top: 31cqh; width: 66cqw; font-size: 1.6cqw; line-height: 1.7; font-weight: 500; }
.quiet .body p + p { margin-top: 2.2cqh; }
.quiet .terms { position: absolute; left: 5cqw; top: 31cqh; width: 90cqw; font-size: 1.4cqw; line-height: 1.5; border-collapse: collapse; }
.quiet .terms th { width: 17cqw; text-align: left; vertical-align: top; font-weight: 700; padding: 1.7cqh 1cqw 1.7cqh 0; border-top: 1px solid var(--thin); }
.quiet .terms td { font-weight: 500; padding: 1.7cqh 0; border-top: 1px solid var(--thin); }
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
<section class="slide cover active" id="s-cover" data-hd-skip>
  <svg class="art" id="a-cover" role="img" aria-label="전 직원에게 보내는 편지 봉투"></svg>
  <p class="back"><span data-k="firm">여울로지스</span><br>대표이사 드림</p>
  <div class="sheet"><p data-none="동료 여러분께">동료 <span data-k="people">1,240</span>명 여러분께</p><h1>2026 하반기 타운홀</h1><p class="gist">하반기 결산과 어려운 소식, 2027년 상반기에 부탁드릴 일을 전합니다</p></div>
  <dl><div><dt>일시</dt><dd>2027년 1월 15일(금) 16:00</dd></div><div><dt>장소</dt><dd>본사 대강당, 사내 생중계</dd></div><div><dt>진행</dt><dd>발표 25분, 질의응답 20분</dd></div></dl>
</section>

<section class="slide" id="s-talk">
  <svg class="art" id="a-talk" role="img" aria-label="이야기 여섯 가지의 시간. 어려운 소식에 가장 긴 8분을 씁니다"></svg>
  <p class="from" data-k="firm">여울로지스</p>
  <h2 class="word" data-hd="title">오늘 <span data-k="talkN">여섯</span> 가지를 말씀드리겠습니다</h2>
  <p class="about" data-hd="sub" data-none="이야기 순서와 시간">이야기 순서와 시간(발표 <span data-k="talkMin">25</span>분, 질의응답 <span data-k="askMin">20</span>분)</p>
  <div class="inside" data-hd="body"></div>
  <p class="ps"><b>추신.</b>어려운 소식의 숫자도 모두 공개합니다.</p>
  <p class="src">진행: 인사팀 사내소통 파트</p>
</section>

<section class="slide" id="s-half">
  <svg class="art" id="a-half" role="img" aria-label="하반기 매출 1,421억 원이 목표 1,480억 원보다 59억 원 적습니다"></svg>
  <p class="from" data-k="firm">여울로지스</p>
  <h2 class="word" data-hd="title" data-none="하반기 매출을 말씀드리겠습니다"><span data-k="halfHead">하반기 매출은 1,421억 원, 목표의 96.0%입니다</span></h2>
  <p class="about" data-hd="sub">반기 매출과 하반기 목표(억 원, 2026년, 찬 봉투 = 매출)</p>
  <div class="inside" data-hd="body"><div style="left:73.5cqw;top:1cqh;width:21.5cqw"><div class="fact lead"><b><span data-k="h2Rate">96.0%</span></b><span data-k="h2Gap">목표보다 59억 원 적습니다</span></div><div class="fact"><b><span data-k="h2Diff">+109억 원</span></b>상반기 대비<span data-if>, <span data-k="h2Growth">+8.3%</span></span></div><div class="fact"><b><span data-k="year">2,733</span><span data-k="money">억 원</span></b>2026년 한 해 매출</div></div></div>
  <p class="ps"><b>추신.</b>매출과 목표는 매달 둘째 주 사내 게시판에 공개합니다.</p>
  <p class="src">출처: 재무팀 2026년 가결산(2027년 1월 8일, 감사 전)</p>
</section>

<section class="slide" id="s-mix">
  <svg class="art" id="a-mix" role="img" aria-label="콜드체인 칸이 236억 원에서 341억 원으로 넓어졌습니다"></svg>
  <p class="from" data-k="firm">여울로지스</p>
  <h2 class="word" data-hd="title" data-none="사업별 매출을 말씀드리겠습니다"><span data-k="mixHead">콜드체인 매출 비중이 18.0%에서 24.0%로 올랐습니다</span></h2>
  <p class="about" data-hd="sub">사업별 매출과 비중(억 원, 2026년 상반기와 하반기, 칸의 폭 = 매출)</p>
  <div class="inside" data-hd="body"></div>
  <p class="ps"><b>추신.</b>3월 동탄 2센터가 문을 열면 콜드체인 물량은 더 늘어날 것으로 예상합니다.</p>
  <p class="src">출처: 재무팀 사업별 매출 가결산(2027년 1월 8일). 비중 = 사업 매출 ÷ 반기 매출</p>
</section>

<section class="slide" id="s-teams">
  <svg class="art" id="a-teams" role="img" aria-label="다섯 조직의 변화가 시작되는 날짜를 달마다 나눈 분류함"></svg>
  <p class="from" data-k="firm">여울로지스</p>
  <h2 class="word" data-hd="title" data-none="팀별로 달라지는 일을 말씀드리겠습니다">상반기에 가장 크게 바뀌는 곳은 <span data-k="keyTeam">콜드체인센터</span>입니다</h2>
  <p class="about" data-hd="sub">팀별로 달라지는 일과 시작하는 날(2027년 2~6월)</p>
  <div class="inside" data-hd="body"></div>
  <p class="ps"><b>추신.</b>자세한 내용은 1월 20일 팀별 설명회에서 팀장이 직접 설명합니다.</p>
  <p class="src">출처: 인사팀 조직 현황(2026년 12월 31일 기준<span data-if>, 전 직원 <span data-k="people">1,240</span>명</span>)</p>
</section>

<section class="slide" id="s-recs">
  <svg class="art" id="a-recs" role="img" aria-label="콜드체인센터가 100명당 45.7통으로 가장 많습니다"></svg>
  <p class="from" data-k="firm">여울로지스</p>
  <h2 class="word" data-hd="title" data-none="동료 추천서를 전해 드리겠습니다"><span data-k="recsHead">인원에 비해 추천을 가장 많이 받은 곳은 콜드체인센터입니다</span></h2>
  <p class="about" data-hd="sub">팀별 동료 추천서(통, 2026년 7~12월<span data-k="recsSub">, 칸의 폭 = 인원, 찬 높이 = 인원에 비한 추천서 수</span>)</p>
  <div class="inside" data-hd="body"><p class="speak" style="left:46cqw;top:52cqh;width:49cqw">“12월 한파 때 동탄센터가 냉동차 31대를 한 대도 늦지 않게 내보냈습니다.”<span>현장운영팀 동료의 추천서에서</span></p></div>
  <p class="ps"><b>추신.</b>추천서 <span data-k="recsAll">312</span>통은 사내 게시판 감사 편지함에 모두 올렸습니다.</p>
  <p class="src">출처: 인사팀 동료 추천 제도 집계(2026년 7~12월)</p>
</section>

<section class="slide" id="s-hard">
  <svg class="art" id="a-bridge" role="img" aria-label="영업이익이 계획 57억 원에서 34억 원 줄고 7억 원 늘어 30억 원이 됐습니다"></svg>
  <p class="from" data-k="firm">여울로지스</p>
  <h2 class="word" data-hd="title" data-none="하반기 영업이익을 말씀드리겠습니다"><span data-k="profitHead">하반기 영업이익은 30억 원, 계획의 52.6%입니다</span></h2>
  <p class="about" data-hd="sub">계획에서 실적까지 영업이익의 변화(억 원, 2026년 하반기)</p>
  <div class="inside" data-hd="body"><div style="left:65cqw;top:1.4cqh;width:30cqw"><p class="speak">계획과 연료비 계약은 경영진이 결정했습니다. 실적 미달은 경영진의 책임입니다.<span>대표이사</span></p><div style="margin-top:4cqh"><div class="fact"><b><span data-k="margin">2.1%</span></b>영업이익률<span data-if>. 계획은 <span data-k="marginPlan">3.9%</span>였습니다</span></div><div class="fact"><b><span data-k="downSum">−34억 원</span></b>이익을 줄인 요인의 합계입니다. <span data-if>늘린 요인은 <span data-k="upSum">+7억 원</span>입니다. </span>택배는 물량이 늘었지만 단가가 내려 매출은 줄었습니다</div></div></div></div>
  <p class="ps"><b>추신.</b>연료비 계약 방식 변경안은 2월 경영회의에서 확정할 예정입니다.</p>
  <p class="src">출처: 재무팀 손익 가결산(2027년 1월 8일, 감사 전)</p>
</section>

<section class="slide" id="s-pay">
  <svg class="art" id="a-pay" role="img" aria-label="봉투 열 칸 가운데 일곱 칸이 차 성과급 지급률이 70%입니다"></svg>
  <p class="from" data-k="firm">여울로지스</p>
  <h2 class="word" data-hd="title" data-none="2026년 성과급을 말씀드리겠습니다">2026년 성과급은 기준 지급액의 <span data-k="payout">70</span>%입니다</h2>
  <p class="about" data-hd="sub">성과급 지급률과 계산, 그대로 지키는 것(2026년)</p>
  <div class="inside" data-hd="body"><p class="speak" style="left:5cqw;top:31cqh;width:26cqw">한 해 동안 애쓰신 만큼 돌려드리지 못해 죄송합니다. 회복에 필요한 세 가지를 다음 장에서 부탁드립니다.<span>대표이사</span></p><div data-if style="left:36cqw;top:31cqh;width:24cqw"><p class="cap">이렇게 계산했습니다</p><div class="fact"><b><span data-k="achieve">70.1%</span></b>연간 영업이익 <span data-k="yearReal">82억 원</span> ÷ 계획 <span data-k="yearPlan">117억 원</span>. 성과급 규정 제4조에 따라 소수점 아래는 버립니다</div></div><div style="left:65cqw;top:31cqh;width:30cqw"><p class="cap" style="margin-bottom:1cqh">이번 결정과 관계없이 지키는 것</p><ul class="hold"><li><b>3.0%</b>기본급 인상률, 3월 급여부터</li><li><b>60명</b>동탄 2센터 신규 채용</li><li><b>1월 29일</b>성과급 지급일, 전액 현금</li></ul></div></div>
  <p class="ps"><b>추신.</b>개인별 지급액은 1월 22일부터 급여 시스템에서 확인하실 수 있습니다.</p>
  <p class="src">출처: 인사팀 성과급 규정, 재무팀 2026년 가결산(2027년 1월 8일, 감사 전)</p>
</section>

<section class="slide" id="s-wish">
  <svg class="art" id="a-wish" role="img" aria-label="오배송률은 0.15%까지 낮추고, 사고 23건의 원인을 모두 고치고, 개선 제안은 한 사람에 한 건으로 늘려 달라는 답장 엽서 세 장"></svg>
  <p class="from" data-k="firm">여울로지스</p>
  <h2 class="word" data-hd="title">2027년 상반기에 <span data-k="wishN">세</span> 가지를 부탁드립니다</h2>
  <p class="about" data-hd="sub">하반기 실적과 상반기 목표, 내가 바꿀 한 가지를 적는 답장 엽서(2027년 1~6월)</p>
  <div class="inside" data-hd="body"></div>
  <p class="ps"><b>추신.</b>사고 보고는 처벌이 아니라 고치는 자료로만 씁니다.</p>
  <p class="src">출처: 품질팀 오배송 집계, 안전팀 사고 대장, 혁신팀 제안 시스템(2026년 7~12월)</p>
</section>

<section class="slide" id="s-next">
  <svg class="art" id="a-next" role="img" aria-label="1월 20일 설명회부터 4월 16일 다음 타운홀까지의 약속"></svg>
  <p class="from" data-k="firm">여울로지스</p>
  <h2 class="word" data-hd="title">세 가지 부탁의 결과는 <span data-k="nextDay">4월 16일</span> 타운홀에서 말씀드리겠습니다</h2>
  <p class="about" data-hd="sub">다음 일정(2027년 1~4월, 칸 하나 = 한 주)</p>
  <div class="inside" data-hd="body"><p class="sign" style="right:5cqw;top:56cqh">대표이사 드림</p></div>
  <p class="ps"><b>추신.</b>질문은 사내 메신저 #타운홀-질문에서 익명으로도 받습니다.</p>
  <p class="src">출처: 인사팀 사내소통 파트 일정(2027년 1월 15일 기준)</p>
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
   DATA: 숫자, 이름, 그림 안의 말은 여기서만 고친다. 봉투 수와 칸의 폭은 모두 여기서 계산한다.
   읽는 법: 칸 하나가 부서나 항목이고, 봉투 한 통이 정해진 값 하나다. 점선 봉투는 비어 있는 몫이다.
   항목을 통째로 지우면 그 장의 그림만 빠진다. 모르는 값은 null로 둔다("자료 없음"으로 적힌다).
   ===================================================================== */
const DATA = {
  firm: '여울로지스', money: '억 원',
  people: null,                                  // 전 직원 수. teams가 있으면 그 합계를 쓰고, 없을 때만 적는다
  stamp: { year: '2027', day: '1.15', place: '타운홀' },     // 표지의 소인
  gapUnit: { '%': '%p' },                        // 비율끼리의 차이에 붙이는 단위
  // 오늘 할 이야기(2~8개). min = 분. key = 가장 오래 이야기할 것
  talk: [ { name: '하반기 매출', min: 3 }, { name: '사업 구성', min: 3 }, { name: '팀별 변화', min: 4 }, { name: '고마운 동료', min: 4 }, { name: '어려운 소식: 영업이익과 성과급', min: 8, key: true }, { name: '부탁드릴 일', min: 3 } ],
  ask: { name: '질문과 답변', min: 20, note: '사내 메신저 #타운홀-질문으로 발표 중에도 받습니다. 익명으로 물으셔도 됩니다.' },
  // 반기 매출. each = 봉투 한 통의 값(생략하면 계산)
  half: { h1: 1312, h2: 1421, target: 1480, n1: '상반기', n2: '하반기', each: 10 },
  // 사업별 매출(1~5개). 각 열의 합 = half.h1, half.h2. key = 제목에 쓰는 사업
  mix: [ { name: '택배', h1: 820, h2: 790 }, { name: '콜드체인', h1: 236, h2: 341, key: true }, { name: '풀필먼트', h1: 256, h2: 290 } ],
  // 조직(1~8개). n = 인원, recs = 동료 추천서 수, month = 바뀌는 달, when = 봉투에 적는 날짜. key = 제목에 쓰는 조직
  teams: [
    { name: '현장운영', n: 620, recs: 118, change: '수도권 4개 허브의 출고 마감을 21시에서 22시로 바꿉니다', month: 2, when: '2월 1일' },
    { name: '콜드체인센터', n: 210, recs: 96, change: '60명을 새로 뽑고 2교대에서 3교대로 바꿉니다', month: 3, when: '3월 2일', key: true },
    { name: '영업·고객', n: 160, recs: 41, change: '콜드체인 전담 영업을 8명에서 15명으로 늘립니다', month: 2, when: '2월 1일' },
    { name: 'IT·데이터', n: 90, recs: 33, change: '배차 시스템 교체를 마칩니다', month: 3, when: '3월 31일' },
    { name: '경영지원', n: 160, recs: 24, change: '평가 면담을 연 1회에서 반기 1회로 늘립니다', month: 6, when: '6월 1일' }
  ],
  months: [2, 3, 4, 5, 6],                       // 팀별 변화 장의 달
  // 영업이익이 계획에서 실적까지 달라진 까닭(2~6개). plan + 증감의 합 = 실적
  bridge: { plan: 57, planName: '하반기 계획', endName: '하반기 실적', moves: [ { name: '연료비 상승', v: -14 }, { name: '콜드체인 초기 가동비', v: -11 }, { name: '택배 단가 인하', v: -9 }, { name: '물량 증가', v: 7 } ] },
  // 연간 영업이익 [상반기, 하반기]. 하반기 값은 bridge의 계획, 실적과 같아야 한다
  profit: { plan: [60, 57], actual: [52, 30] },
  payout: null,                                  // 성과급 지급률(%). null이면 연간 달성률에서 소수점 아래를 버린다
  // 부탁드릴 일(1~4개). low = 낮을수록 좋은 값. each = 봉투 한 통의 값.
  // fix = 일어난 일을 모두 고치는 부탁. 사고처럼 신고가 줄면 안 되는 값에는 한도 대신 fix를 쓰고, 그 자리에 적을 한 문장을 넣는다
  wishes: [
    { name: '오배송률 낮추기', act: '모든 허브에서 출고 전 바코드를 다시 확인합니다', now: 0.31, goal: 0.15, unit: '%', d: 2, low: true, each: 0.01, eachWord: '출고 1만 건당 1건', nowName: '하반기', goalName: '상반기 한도' },
    { name: '사고 원인 모두 고치기', act: '아차 사고도 그날 알려 주시면 매주 함께 고칩니다', now: 23, goal: 23, unit: '건', d: 0, each: 1, eachWord: '고칠 원인 1건', nowName: '하반기 사고', goalName: '상반기에 고칠 원인', fix: '신고 건수에는 한도를 두지 않습니다' },
    { name: '개선 제안 한 사람에 한 건', act: '반기마다 고칠 점을 한 건씩 적어 냅니다', now: 434, goal: 'people', unit: '건', d: 0, each: 40, eachWord: '40건', nowName: '하반기', goalName: '상반기 목표' }
  ],
  // 다음 약속(1~6개). from = 첫 칸의 월요일, weeks = 칸 수. key = 다음 타운홀
  next: { from: '2027-01-18', weeks: 13, list: [
    { day: '2027-01-20', name: '팀별 설명회', note: '팀별 변화와 성과급을 설명합니다' },
    { day: '2027-01-22', name: '답변 공개', note: '남은 질문의 답을 올립니다' },
    { day: '2027-01-29', name: '성과급 지급', note: '기준 지급액의 {payout}%를 드립니다' },
    { day: '2027-04-16', name: '다음 타운홀', note: '세 가지 부탁의 결과를 전합니다', key: true } ] },
  // 그림 안의 말
  /* 화면에 나오는 말은 모두 여기에 있다. {n} 자리에는 값이 들어가고, {n:으로/로}는 앞말의 받침에 맞는 조사를 고른다. 다른 언어로 만들 때는 조사 없이 적는다 */
  words: { pre: '$£€¥', sep: ', ', none: '자료 없음', dash: '변화 없음', topic: '하반기 매출', earn: '하반기 영업이익', what: '매출', counts: ['한', '두', '세', '네', '다섯', '여섯', '일곱', '여덟'], date: '{m}월 {d}일', month: '{m}월', weekNo: '{k}주',
    halfFull: '{topic:은/는} {n}, 목표의 {pct}입니다', halfPlain: '{topic:은/는} {n}입니다', less: '목표보다 {n} 적습니다', plus: '목표보다 {n} 많습니다',
    mixPlain: '{name} {what} 비중은 {b}입니다', mixUp: '{name} {what} 비중이 {a}에서 {b:으로/로} 올랐습니다', mixDown: '{name} {what} 비중이 {a}에서 {b:으로/로} 내렸습니다', mixEven: '{name} {what} 비중이 {a}에서 {b:으로/로} 이어졌습니다', move: '{a}에서 {b:으로/로}',
    recsHead: '인원에 비해 추천을 가장 많이 받은 곳은 {name}입니다', recsHeadAll: '동료 추천서를 가장 많이 받은 곳은 {name}입니다', recsSub: ', 칸의 폭 = 인원, 찬 높이 = 인원에 비한 추천서 수', recsSubAll: ', 칸의 숫자 = 추천서 수', headNone: '인원 {none}',
    earnLoss: '하반기에 영업손실 {n:을/를} 냈습니다', earnFull: '{earn:은/는} {n}, 계획의 {pct}입니다', earnPlain: '{earn:은/는} {n}입니다',
    one: '봉투 1통', target: '목표', short: '목표까지 남은 몫', over: '목표를 넘긴 몫', same: '목표와 같습니다', width: '칸의 폭 = 시간', min: '분', start: '시작', recsRule: '큰 숫자는 100명당 추천서 수', cutMail: '빗금 봉투', gapMail: '점선 봉투', extra: '기준보다 더 드리는 몫', sum: '합계', recs: '통', head: '명', out: '줄어든 이익', loss: '영업손실', paid: '드리는 몫', unpaid: '드리지 못하는 몫', tenth: '기준 지급액의 10%', cut: '줄일 몫', more: '늘릴 몫', met: '이미 지키고 있습니다', mine: '내가 바꿀 한 가지' }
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
const put = (g, x, y, words, size = 18, weight = 600, ink = 'ink', side = 'start', wide = 0) => {
  const node = add(g, 'text', { x, y, 'font-size': size, 'font-weight': weight, fill: `var(--${ink})`, 'text-anchor': side }, words);
  if (wide) while (size > 13 && node.getComputedTextLength() > wide + (size > 16 ? 0 : 12)) node.setAttribute('font-size', --size);   // 칸보다 길면 13까지 줄인다
  return node;
};
const block = (g, x, y, w, h, ink, more = {}) => add(g, 'rect', { x, y, width: Math.max(0, w), height: Math.max(0, h), fill: ink ? `var(--${ink})` : 'none', ...more });
const rule = (g, x1, y1, x2, y2, ink = 'ink', w = 2, more = {}) => add(g, 'line', { x1, y1, x2, y2, stroke: `var(--${ink})`, 'stroke-width': w, ...more });
/* 긴 말을 폭에 맞게 여러 줄로 적는다. 돌려주는 값은 다음 줄의 y다 */
const flow = (g, x, y, words, wide, size = 18, weight = 500, ink = 'ink', side = 'start', gap = 1.4) => {
  let line = '', node = put(g, x, y, '', size, weight, ink, side); const glue = glueOf(String(words));
  wordsOf(frontUnit(words)).forEach(w => {
    const next = line ? line + glue + w : w; node.textContent = next;
    if (line && node.getComputedTextLength() > wide) { node.textContent = line; y += size * gap; node = put(g, x, y, w, size, weight, ink, side); line = w; } else line = next;
  });
  return y + size * gap;
};
/* ---------- 숫자. 값이 비었으면(null) "자료 없음", 늘고 줆이 0이면 "변화 없음" ---------- */
/* 코드가 만드는 말은 모두 DATA.words에서 가져온다. {a}에는 값이 들어가고, {a:을/를}처럼 적으면 앞말의 받침에 맞는 조사 하나를 붙인다. 다른 언어로 만들 때는 조사 없이 적는다 */
const ends = (s, a, b) => { const c = s.replace(/[^\p{L}\p{N}%]+$/u, '').slice(-1), t = c >= '\uAC00' && c <= '\uD7A3' ? (c.charCodeAt(0) - 0xAC00) % 28 : /\d/.test(c) ? [21, 8, 0, 16, 0, 0, 1, 8, 8, 0][+c] : /[lr]/i.test(c) ? 8 : /[mn]/i.test(c) ? 4 : 0; return !t || (t === 8 && a.length > b.length) ? b : a; };
const speak = (k, v = {}) => String(DATA.words[k] ?? k).replace(/\{(\w+)(?::([^/}]*)\/([^}]*))?\}/g, (_, n, a, b) => { const s = String(v[n] ?? DATA.words[n] ?? ''); return s + (a === undefined ? '' : ends(s, a, b)); });
const NONE = speak('none'), SAME = speak('dash'), MINUS = '\u2212';
const has = v => v !== null && v !== undefined && Number.isFinite(Number(v));
const total = (list, pick = v => v) => { const got = (list || []).map(v => pick(v)).filter(has); return got.length ? got.reduce((s, v) => s + Number(v), 0) : null; };   // 빈 값은 빼고 더한다. 아는 값이 하나도 없으면 null
const whole = (list, pick = v => v) => !!list && list.length > 0 && list.every(v => has(pick(v)));
const both = (a, b, make) => has(a) && has(b) ? make(Number(a), Number(b)) : null;       // 둘 다 있을 때만 셈한다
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
  const v = book[node.dataset.k]; if (v !== undefined && v !== null && v !== NONE) { node.textContent = frontUnit(v); return; }
  const box = node.closest('[data-none], [data-if], .fact:not([data-if] .fact), .ps, .gist, [data-hd]'); if (!box) node.textContent = NONE; else if (box.dataset.none) box.textContent = box.dataset.none; else box.style.display = 'none';
});
/* 제목이 한 줄을 넘칠 만큼 길면 글자를 줄인다(2.1cqw까지) */
const fitHeads = base => { const c = document.createElement('canvas').getContext('2d'), run = () => document.querySelectorAll('.slide:not(.quiet) [data-hd="title"]').forEach(node => { c.font = `800 100px ${getComputedStyle(node).fontFamily}`; const t = node.textContent, em = c.measureText(t).width / 100 - t.length * 0.03; node.style.fontSize = em * base > 90 ? `${Math.max(2.1, 90 / em)}cqw` : ''; }); run(); document.fonts?.ready.then(run); };

/* ---------- 계산. 지운 DATA는 건너뛰고 남은 항목으로 낼 수 있는 값만 K에 담는다 ---------- */
const D = DATA, W = D.words, K = { firm: D.firm, money: D.money }, H = D.half, M = D.mix, T = D.teams || [], B = D.bridge, P = D.profit;
DP = D.digits ?? decimals([H, M, B, P]);
/* 빈 값(null)은 0으로 세지 않는다. 합계와 비율은 아는 값끼리만 내고, 짝이 되는 목표나 계획이 없으면 견주는 말을 만들지 않는다 */
const people = whole(T, t => t.n) ? total(T, t => t.n) : D.people, won = v => amt(v, D.money);
K.people = has(people) ? num(people, 0) : null;
if (H) {
  const gap = both(H.h2, H.target, (a, b) => near(a - b)), more = both(H.h2, H.h1, (a, b) => a - b);
  Object.assign(K, { halfHead: has(H.h2) ? speak(has(pct(H.h2, H.target)) ? 'halfFull' : 'halfPlain', { n: won(H.h2), pct: amt(pct(H.h2, H.target), '%', 1) }) : null, h2Rate: amt(pct(H.h2, H.target), '%', 1), h2Gap: gap === null ? null : near(gap) ? speak(gap < 0 ? 'less' : 'plus', { n: num(gap) + D.money }) : W.same, h2Diff: diff(more, D.money), h2Growth: diff(pct(more, H.h1), '%', 1), year: num(both(H.h1, H.h2, (a, b) => a + b)) });
}
const mix1 = total(M, m => m.h1), mix2 = total(M, m => m.h2), lead = M && (M.find(m => m.key) || M[0]), shareOf = (m, key) => whole(M, q => q[key]) ? pct(m[key], key === 'h1' ? mix1 : mix2) : null;
if (lead) {
  const a = shareOf(lead, 'h1'), b = shareOf(lead, 'h2');
  K.mixHead = !has(b) ? null : speak(!has(a) ? 'mixPlain' : b > a ? 'mixUp' : b < a ? 'mixDown' : 'mixEven', { name: lead.name, a: amt(a, '%', 1), b: amt(b, '%', 1) });
  if (H && [[M, 'h1', mix1], [M, 'h2', mix2]].some(([m, key, sum]) => whole(m, q => q[key]) && has(H[key]) && near(sum) !== near(H[key]))) console.warn('사업별 합계가 반기 매출과 다름');
}
const perHead = t => has(t.recs) && t.n > 0 ? t.recs / t.n * 100 : null, keyTeam = T.find(t => t.key), byHead = T.filter(t => perHead(t) !== null).sort((a, b) => perHead(b) - perHead(a))[0], mostTeam = byHead || T.filter(t => has(t.recs)).sort((a, b) => b.recs - a.recs)[0];
if (keyTeam) K.keyTeam = keyTeam.name;
if (mostTeam) Object.assign(K, { recsSub: T.some(t => t.n > 0) ? W.recsSub : W.recsSubAll, recsHead: speak(byHead ? 'recsHead' : 'recsHeadAll', { name: mostTeam.name }), recsAll: whole(T, t => t.recs) ? num(total(T, t => t.recs), 0) : null });
const profitPlan = B && has(B.plan) ? B.plan : P ? P.plan[1] : null, profitEnd = B && has(B.plan) && whole(B.moves, m => m.v) ? B.plan + total(B.moves, m => m.v) : P ? P.actual[1] : null;
if (has(profitEnd)) {
  K.profitHead = speak(profitEnd < 0 ? 'earnLoss' : profitPlan > 0 ? 'earnFull' : 'earnPlain', { n: profitEnd < 0 ? num(profitEnd) + D.money : won(profitEnd), pct: amt(pct(profitEnd, profitPlan), '%', 1) });
  if (H) K.margin = amt(pct(profitEnd, H.h2), '%', 1);
  if (B && P && ((has(P.actual[1]) && near(profitEnd) !== near(P.actual[1])) || (has(P.plan[1]) && has(B.plan) && near(B.plan) !== near(P.plan[1])))) console.warn('영업이익 증감과 연간 값이 다름', profitEnd);
}
if (H) K.marginPlan = amt(pct(profitPlan, H.target), '%', 1);
if (B) Object.assign(K, { downSum: won(total(B.moves.filter(m => m.v < 0), m => m.v)), upSum: diff(total(B.moves.filter(m => m.v > 0), m => m.v), D.money) });
const yearReal = P && whole(P.actual) ? total(P.actual) : null, yearPlan = P && whole(P.plan) ? total(P.plan) : null, payout = has(D.payout) ? D.payout : has(yearReal) && yearPlan > 0 ? Math.max(0, Math.floor(near(yearReal / yearPlan * 100))) : null;
Object.assign(K, { yearReal: won(yearReal), yearPlan: won(yearPlan), achieve: amt(pct(yearReal, yearPlan), '%', 1), payout: has(payout) ? num(payout, 0) : null });
const kor = s => speak('date', { m: +s.slice(5, 7), d: +s.slice(8) }), count = n => W.counts?.[n - 1] || num(n, 0), last = D.next && (D.next.list.find(s => s.key) || D.next.list.at(-1));
if (last) K.nextDay = kor(last.day);
if (D.wishes) K.wishN = count(D.wishes.length);
if (D.talk) Object.assign(K, { talkMin: whole(D.talk, t => t.min) ? num(total(D.talk, t => t.min), 0) : null, askMin: D.ask ? num(D.ask.min, 0) : null, talkN: count(D.talk.length) });
fillIn(K); frontSpans(); fitHeads(3);

/* ---------- 분류함과 봉투 ----------
   mail: 봉투 한 통. kind = full(찬 봉투), good(짙은 초록, 잘된 일과 약속), key(붉은색, 어려운 소식), gap(비어 있는 몫, 점선), cut(빼낸 몫, 빗금), more와 less(앞으로 늘릴 몫과 줄일 몫, 초록 점선과 빗금). part = 0~1로 자른 폭 */
const mail = (g, x, y, w, h, kind = 'full', part = 1) => {
  const e = part < 1 ? w * part : w, solid = kind === 'key' || kind === 'good', line = solid ? 'mail' : kind === 'full' ? 'edge' : 'key', body = solid ? kind : kind === 'full' ? 'mail' : '', tone = kind === 'full' ? 'edge' : /good|more|less/.test(kind) ? 'good' : 'key', dashed = kind === 'gap' || kind === 'more', cut = kind === 'cut' || kind === 'less';
  block(g, x, y, e, h, body, { stroke: `var(--${tone})`, 'stroke-width': 1.4, ...(dashed ? { 'stroke-dasharray': '4 3' } : {}) });
  if (cut) rule(g, x + 1, y + h - 1, x + e - 1, y + 1, tone, 1.6);
  else if (!dashed && part >= 1) add(g, 'path', { d: `M${x + 1} ${y + 1}L${x + w / 2} ${y + h * 0.56}L${x + w - 1} ${y + 1}`, fill: 'none', stroke: `var(--${line})`, 'stroke-width': 1.4 });
};
/* 칸 바닥부터 왼쪽에서 오른쪽으로 봉투를 꽂는다. lots = [개수, 종류] 목록. 돌려주는 값은 맨 윗줄의 y */
const fill = (g, x, floor, lots, cols, pw, ph) => {
  let k = 0, top = floor;
  lots.forEach(([n, kind]) => { let left = Math.max(0, n); while (left > 0.02) {
    const at = k % 1, part = Math.min(left, 1 - at), slot = Math.floor(k + 1e-9), y = floor - (Math.floor(slot / cols) + 1) * ph;
    mail(g, x + (slot % cols + at) * pw + 1.5, y + 1.5, pw - 3, ph - 3, kind, part); top = y; k = Math.round((k + part) * 1e6) / 1e6; left -= part;
  } });
  return top;
};
/* 분류함 한 줄: widths만큼 칸을 나눈다. 돌려주는 값은 칸마다 [왼쪽, 폭] */
const rack = (g, x, y, h, widths, bar = 8) => {
  const all = total(widths); block(g, x - bar, y - bar, all + bar * 2, h + bar * 2, 'rack'); let at = x;
  return widths.map((w, k) => { const l = at + (k ? bar / 2 : 0), r = at + w - (k < widths.length - 1 ? bar / 2 : 0); block(g, l, y, r - l, h, 'slot'); at += w; return [l, r - l]; });
};

/* 표지: 우표와 소인은 이 장에만 둔다 */
draw('a-cover', [D.stamp], g => {
  block(g, 0, 0, 1600, 900, 'rack'); block(g, 110, 80, 1380, 740, 'mail'); const s = add(g, 'g', { class: 'post' }), x = 1240, y = 128, w = 182, h = 218;
  block(s, x, y, w, h, 'good'); for (let k = 0; k <= 10; k++) [y, y + h].forEach(q => add(s, 'circle', { cx: x + w * k / 10, cy: q, r: 5.4, fill: 'var(--mail)' })); for (let k = 0; k <= 12; k++) [x, x + w].forEach(q => add(s, 'circle', { cx: q, cy: y + h * k / 12, r: 5.4, fill: 'var(--mail)' }));
  for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) { block(s, x + 22 + c * 47, y + 24 + r * 32, 43, 28, 'mail', { opacity: 0.94 }); }
  if (has(people)) put(s, x + w / 2, y + h - 24, `${num(people, 0)}${W.head}`, 27, 800, 'mail', 'middle', w - 30);
  const p = add(s, 'g', { fill: 'none', stroke: 'var(--ink)', 'stroke-width': 3, opacity: 0.86 }); [68, 58].forEach(r => add(p, 'circle', { cx: 1196, cy: 310, r }));
  for (let k = 0; k < 4; k++) add(p, 'path', { d: `M${830} ${280 + k * 20}q24 -13 48 0t48 0t48 0t48 0t48 0t48 0` });
  put(s, 1196, 292, D.stamp.year, 20, 700, 'ink', 'middle'); put(s, 1196, 322, D.stamp.day, 32, 800, 'ink', 'middle', 104); put(s, 1196, 345, D.stamp.place, 17, 700, 'ink', 'middle', 96);
});
/* 순서: 칸의 폭이 시간이다. 이야기와 질의응답을 같은 배율로 그린다 */
draw('a-talk', [D.talk], g => {
  const gone = D.talk.filter(t => !(t.min > 0)).length, cell = Math.min(130, 1424 / D.talk.length), all = total(D.talk, t => t.min) || 0, ask = D.ask && D.ask.min || 0, unit = Math.min((1424 - gone * cell) / (all || 1), 1424 / (ask || 1)), h = D.ask ? 200 : 300, slots = rack(g, 88, 240, h, D.talk.map(t => t.min > 0 ? t.min * unit : cell));     // 시간을 모르는 칸은 폭을 정해 두고 '자료 없음'으로 적는다
  D.talk.forEach((t, k) => { const [x, w] = slots[k]; block(g, x + 10, 240 + h - 78, w - 20, 66, t.key ? 'key' : 'mail', { stroke: 'var(--edge)' }); add(g, 'path', { d: `M${x + 11} ${240 + h - 77}L${x + w / 2} ${240 + h - 44}L${x + w - 11} ${240 + h - 77}`, fill: 'none', stroke: `var(--${t.key ? 'mail' : 'edge'})`, 'stroke-width': 1.6 });
    flow(g, x + 14, 274, t.name, w - 24, 22, 800, t.key ? 'key' : 'ink'); put(g, x + w / 2, 240 + h - 20, amt(t.min, W.min, 0), 21, 800, t.key ? 'mail' : 'ink', 'middle', w - 26); });
  if (!D.ask) return; const y = 512, [[x, w]] = rack(g, 88, y, 150, [ask ? ask * unit : 1424]);
  put(g, x + 22, y + 48, `${D.ask.name} ${amt(D.ask.min, W.min, 0)}`, 26, 800, 'ink', 'start', w - 44); flow(g, x + 22, y + 90, D.ask.note, w - 44, 20, 600);
  put(g, 80, 712, W.width, 20, 700, 'soft');
});
/* 매출: 봉투 한 통 = each. 목표에 모자란 몫은 점선 봉투, 넘긴 몫은 초록 봉투 */
draw('a-half', [H], g => {
  const top = Math.max(H.h1 || 0, H.h2 || 0, H.target || 0, 0.1), each = H.each && top / H.each <= 180 ? H.each : roomy(top, 160), cols = 26, pw = 39, w = cols * pw + 12, rows = Math.ceil(top / each / cols), ph = Math.min(32, 192 / rows), h = Math.max(150, rows * ph + 12);
  [[H.n1, H.h1, 250], [H.n2, H.h2, 250 + h + 62]].forEach(([name, v, y], k) => {
    rack(g, 88, y, h, [w]); const floor = y + h - 4, x = 94;
    if (!has(v)) { put(g, x + w / 2 - 6, y + h / 2 + 8, NONE, 22, 700, 'soft', 'middle'); }
    else if (!k || !has(H.target)) fill(g, x, floor, [[v / each, 'full']], cols, pw, ph);
    else fill(g, x, floor, v < H.target ? [[v / each, 'full'], [(H.target - v) / each, 'gap']] : [[H.target / each, 'full'], [(v - H.target) / each, 'good']], cols, pw, ph);
    put(g, 80, y - 20, `${name} ${won(v)}`, 24, 800, 'ink', 'start', w - 420); if (k && has(v) && has(H.target) && near(v - H.target)) put(g, 88 + w, y - 20, `${v < H.target ? W.short : W.over} ${num(v - H.target)}`, 20, 800, v < H.target ? 'key' : 'good', 'end');
  });
  put(g, 80, 250 + h * 2 + 62 + 44, `${W.one} = ${amt(each, D.money, each < 1 ? 1 : 0)}`, 20, 700, 'soft');
});
/* 구성: 칸막이가 옮겨 간 만큼 비중이 바뀐 것이다. 칸의 폭 = 매출 */
/* 비중이 내려갔으면 붉은색, 올랐거나 견줄 값이 없으면 초록이다 */
const toneOf = m => { const a = shareOf(m, 'h1') ?? m.h1, b = shareOf(m, 'h2') ?? m.h2; return has(a) && has(b) && b < a ? 'key' : 'good'; };
draw('a-mix', [M], g => {
  const most = Math.max(mix1 || 0, mix2 || 0) || 1, each = roomy(most, 150), unit = 1424 / most, pw = 38, ph = 29, h = 172;
  [['h1', H ? H.n1 : '', mix1, 278], ['h2', H ? H.n2 : '', mix2, 540]].forEach(([key, name, sum, y], r) => {
    const set = M.filter(m => m[key] > 0), slots = !set.length ? [] : rack(g, 88, y, h, set.map(m => m[key] * unit));
    set.forEach((m, k) => { const [x, w] = slots[k], cols = Math.max(1, Math.floor((w - 4) / pw)); fill(g, x + (w - cols * pw) / 2, y + h - 3, [[m[key] / each, m.key ? toneOf(m) : 'full']], cols, pw, Math.min(ph, (h - 8) / Math.ceil(m[key] / each / cols)));
      put(g, x, y - 20, `${m.name} ${has(shareOf(m, key)) ? amt(shareOf(m, key), '%', 1) : amt(m[key])}`, 23, 800, m.key ? toneOf(m) : 'ink', 'start', w - 6); if (r) { put(g, x, y + h + 40, has(m.h1) ? diff(m.h2 - m.h1, D.money) : amt(m.h2, D.money), 24, 800, m.key ? toneOf(m) : 'ink', 'start', w); put(g, x, y + h + 68, has(m.h1) ? speak('move', { a: amt(m.h1), b: amt(m.h2) }) : `${H ? H.n1 : ''} ${NONE}`, 20, 500, 'soft', 'start', w); } });
    const lost = M.filter(m => !has(m[key])).map(m => m.name);
    put(g, set.length ? 96 + total(set, m => m[key]) * unit : 1520, y - 52, `${name} ${W.sum} ${num(sum)}${lost.length && set.length ? `(${NONE}: ${lost.join(SEP)})` : ''}`, 20, 700, 'soft', 'end');
  });
  put(g, 80, 226, `${W.one} = ${amt(each, D.money, each < 1 ? 1 : 0)}`, 20, 700, 'soft');
});
/* 일정: 줄이 조직, 칸이 달이다. 바뀌는 날짜를 적은 봉투가 그 달 칸에 있다 */
draw('a-teams', [D.teams, D.months], g => {
  const known = D.months.filter(has), lead1 = known[0] ?? 1, turn = m => (Number(m) - lead1 + 12) % 12, months = [...new Set([...known, ...T.map(t => t.month).filter(has)].map(Number))].sort((a, b) => turn(a) - turn(b)), top = 268, rowH = Math.min(100, 500 / T.length), x0 = 850, w = 662 / Math.max(1, months.length);
  months.forEach((m, k) => put(g, x0 + w * (k + 0.5), top - 24, speak('month', { m }), 20, 800, 'ink', 'middle', w - 6)); block(g, x0 - 8, top - 8, 678, rowH * T.length + 8, 'rack');
  T.forEach((t, r) => {
    const y = top + rowH * r, mid = y + rowH / 2 - 4; put(g, 80, mid - 2, t.name, 24, 800, t.key ? 'good' : 'ink', 'start', 210); put(g, 80, mid + 26, amt(t.n, W.head, 0), 20, 600, 'soft', 'start', 210);
    flow(g, 310, rowH > 70 ? mid - 4 : mid + 6, t.change, 500, 20, 600); if (r) rule(g, 80, y - 4, x0 - 24, y - 4, 'thin', 1);
    if (!has(t.month)) put(g, 838, mid + 6, NONE, 17, 600, 'soft', 'end');
    months.forEach((m, k) => { const x = x0 + w * k + (k ? 4 : 0); block(g, x, y, w - (k ? 4 : 0), rowH - 8, 'slot'); if (Number(m) === Number(t.month)) { const mw = Math.min(w - 14, 124), mh = Math.min(rowH - 22, 70), mx = x0 + w * (k + 0.5) - mw / 2 + 2, my = y + rowH - 12 - mh; mail(g, mx, my, mw, mh, t.key ? 'good' : 'full'); block(g, mx + 8, my + mh - 32, mw - 16, 26, t.key ? 'good' : 'mail'); put(g, mx + mw / 2, my + mh - 12, t.when, 20, 800, t.key ? 'mail' : 'ink', 'middle', mw - 10); } });
  });
});
/* 추천서: 봉투 한 통이 추천서 한 통, 칸의 폭이 인원이다. 좁은 칸이 높이 차면 인원에 비해 많은 것이다 */
draw('a-recs', [mostTeam], g => {
  const known = T.filter(t => t.n > 0), flat = !known.length, size = t => flat ? 1 : t.n, set = flat ? T : known, unit = 1424 / total(set, size), top = 262, h = 300, sum = total(set, t => t.recs) || 0, each = roomy(sum, 420);
  let pw = 34; const need = p => Math.max(...set.map(t => Math.ceil((t.recs || 0) / each / Math.max(1, Math.floor((size(t) * unit - 8) / p))) * p * 0.74)); while (pw > 9 && need(pw) > h - 6) pw--;
  const slots = rack(g, 88, top, h, set.map(t => size(t) * unit));     // 인원을 하나도 모르면 칸 폭을 같게 두고 추천서 수만 견준다
  set.forEach((t, k) => { const [x, w] = slots[k], cols = Math.max(1, Math.floor(w / pw)), on = t === mostTeam; fill(g, x + (w - cols * pw) / 2, top + h - 2, [[(t.recs || 0) / each, on ? 'good' : 'full']], cols, pw, pw * 0.74);
    put(g, x, top - 22, t.name, 20, 800, on ? 'good' : 'ink', 'start', w - 6); put(g, x, top + h + 52, flat ? amt(t.recs, W.recs, 0) : amt(near(perHead(t), 1), '', 1), on ? 42 : 30, 800, on ? 'good' : 'ink', 'start', w); if (w >= 90) put(g, x, top + h + 82, flat ? '' : `${amt(t.recs, W.recs, 0)}, ${num(t.n, 0)}${W.head}`, 20, 600, 'soft', 'start', w - 10); });
  const slim = [...set.filter((t, k) => slots[k][1] < 90), ...(flat ? [] : T.filter(t => !(t.n > 0)))]; if (slim.length) put(g, 80, top + h + 150, slim.map(t => `${t.name} ${amt(t.recs, W.recs, 0)}, ${has(t.n) ? num(t.n, 0) + W.head : speak('headNone')}`).join(' / '), 20, 600, 'soft', 'start', 620);   // 좁은 칸의 숫자는 아래에 모아 적는다
  put(g, 80, top + h + 118, `${W.one} = ${num(each, each < 1 ? 1 : 0)}${W.recs}${flat ? '' : `. ${W.recsRule}`}`, 20, 700, 'soft');
});
/* 증감: 빠진 봉투는 빗금, 들어온 봉투는 그대로 센다. 적자면 비어 있는 봉투로 남는다 */
draw('a-bridge', [B], g => {
  const endTone = !has(B.plan) || profitEnd < B.plan ? 'key' : 'good';   // 계획보다 적으면 붉은색
  const set = [{ name: B.planName, v: B.plan, kind: B.plan < 0 ? 'gap' : 'full' }, ...B.moves.map(m => ({ ...m, kind: m.v < 0 ? 'cut' : 'full', step: true })), { name: B.endName, v: profitEnd, kind: profitEnd < 0 ? 'gap' : endTone, end: true }];
  const most = Math.max(...set.map(s => Math.abs(s.v || 0)), 0.1), each = roomy(most, 60), slotW = 920 / set.length, cols = 5, pw = Math.min(30, (slotW - 14) / cols), ph = 26, h = 330, top = 250, slots = rack(g, 88, top, h, set.map(() => slotW));
  set.forEach((s, k) => { const [x, w] = slots[k], mid = x + w / 2, ink = s.end ? endTone : 'ink'; fill(g, mid - cols * pw / 2, top + h - 3, [[Math.abs(s.v) / each, s.kind]], cols, pw, ph);
    put(g, mid, top + h + 52, s.step ? diff(s.v) : amt(s.v), !has(s.v) ? 20 : s.end ? 38 : 30, 800, ink, 'middle', w); flow(g, mid, top + h + 82, s.v < 0 && s.end ? W.loss : s.name, w - 4, 20, 700, ink, 'middle', 1.3); });
  put(g, 80, top + h + 148, `${W.one} = ${amt(each, D.money, each < 1 ? 1 : 0)}. ${W.cutMail} = ${W.out}${profitEnd < 0 ? `, ${W.gapMail} = ${W.loss}` : ''}`, 20, 700, 'soft');
});
/* 성과급: 봉투 한 통이 기준 지급액의 10% */
draw('a-pay', [P || payout], g => {
  if (!has(payout)) { rack(g, 88, 256, 150, [1424]); put(g, 800, 340, NONE, 26, 700, 'soft', 'middle'); return; }
  const n = Math.max(10, Math.ceil(payout / 10)), w = 1424 / n, slots = rack(g, 88, 256, 150, Array(n).fill(w)), mw = Math.min(124, w - 18), mh = mw * 0.66;
  slots.forEach(([x, q], k) => { const part = Math.max(0, Math.min(1, payout / 10 - k)), mx = x + (q - mw) / 2, my = 256 + 140 - mh; if (part < 1 && k < 10) mail(g, mx, my, mw, mh, 'gap'); if (part) mail(g, mx, my, mw, mh, k < 10 ? 'full' : 'good', part); });
  put(g, 80, 232, `${W.one} = ${W.tenth}`, 20, 700, 'soft');
  put(g, 88, 450, `${W.paid} ${num(payout, 0)}%`, 24, 800); if (payout < 100) put(g, 1512, 450, `${W.unpaid} ${num(100 - payout, 0)}%`, 24, 800, 'key', 'end'); else if (payout > 100) put(g, 1512, 450, `${W.extra} ${num(payout - 100, 0)}%`, 24, 800, 'good', 'end');
});
/* 부탁: 빈칸을 채우는 답장 엽서 */
draw('a-wish', [D.wishes], g => {
  const n = D.wishes.length, gap = 26, w = (1440 - gap * (n - 1)) / n;
  /* 봉투의 크기: 카드 폭 안에서 높이 240을 넘지 않는 가장 큰 값. 세 장의 봉투를 같은 크기로 둔다 */
  const sizes = D.wishes.map(a => { const goal = a.goal === 'people' ? people : a.goal, most = has(a.now) ? Math.max(a.now, goal || 0) : 0, each = a.each && most / a.each <= 48 ? a.each : roomy(most, 40), n = Math.max(1, Math.ceil(most / each - 1e-9)); let p = 84; while (p > 24 && Math.ceil(n / Math.floor((w - 52) / p)) * p * .8 > 240) p--; return p; }), pitches = sizes.map(() => Math.min(...sizes));
  D.wishes.forEach((a, k) => {
    const x = 80 + (w + gap) * k, goal = a.goal === 'people' ? people : a.goal, ok = has(a.now) && has(goal), most = has(a.now) ? Math.max(a.now, goal || 0) : 0, each = a.each && most / a.each <= 48 ? a.each : roomy(most, 40), gapV = ok ? near(goal - a.now) : 0, met = a.low ? gapV >= 0 : gapV <= 0, u = v => amt(v, a.unit, a.d);
    block(g, x, 224, w, 582, 'mail', { stroke: 'var(--edge)', 'stroke-width': 1.5 }); put(g, x + 26, 274, a.name, 29, 800, 'ink', 'start', w - 52); flow(g, x + 26, 312, a.act, w - 52, 21, 500);
    const pitch = pitches[k], cols = Math.floor((w - 52) / pitch), floor = 606; if (has(a.now)) fill(g, x + 26, floor, a.fix ? [[a.now / each, 'more']] : !ok || met ? [[a.now / each, 'full']] : a.low ? [[goal / each, 'full'], [-gapV / each, 'less']] : [[a.now / each, 'full'], [gapV / each, 'more']], cols, pitch, pitch * .8);
    put(g, x + 26, 642, `${W.one} = ${a.each === each ? a.eachWord : u(each)}`, 20, 600, 'soft', 'start', w - 52); put(g, x + 26, 686, `${a.nowName} ${u(a.now)}, ${a.goalName} ${u(goal)}`, 24, 800, 'ink', 'start', w - 52);
    put(g, x + 26, 718, a.fix || (!ok ? '' : met ? W.met : `${a.low ? W.cut : W.more} ${num(gapV, a.d)}${D.gapUnit?.[a.unit] ?? a.unit}`), 22, 800, a.fix || !met ? 'good' : 'ink', 'start', w - 52); put(g, x + 26, 758, W.mine, 20, 700, 'ink', 'start', w - 52); rule(g, x + 26, 792, x + w - 26, 792, 'ink', 1.5);
  });
});
/* 다음 일정: 칸 하나가 한 주다 */
draw('a-next', [D.next], g => {
  const day = s => Date.parse(s + 'T00:00:00Z') / 864e5, monday = v => v - (v + 3) % 7, a = Math.min(...D.next.list.map(s => monday(day(s.day))), D.next.from ? day(D.next.from) : 1e9), n = Math.max(D.next.weeks || 1, ...D.next.list.map(s => Math.floor((day(s.day) - a) / 7) + 1)), w = 1424 / n, top = 268, h = 130, slots = rack(g, 88, top, h, Array(n).fill(w)), held = {}, m = D.next.list.length, col = 1440 / m;
  slots.forEach(([x, q], k) => { const d = new Date((a + k * 7) * 864e5); put(g, x + q / 2, top - 22, k === 0 || d.getUTCDate() <= 7 ? speak('month', { m: d.getUTCMonth() + 1 }) : speak('weekNo', { k: Math.ceil(d.getUTCDate() / 7) }), 20, d.getUTCDate() <= 7 || !k ? 800 : 500, d.getUTCDate() <= 7 || !k ? 'ink' : 'soft', 'middle', w - 4); });
  D.next.list.forEach((s, k) => {
    const at = Math.max(0, Math.min(n - 1, Math.floor((day(s.day) - a) / 7))), [x, q] = slots[at], up = held[at] = (held[at] || 0) + 1, mw = Math.min(86, q - 14), mh = 40, mx = x + (q - mw) / 2, my = top + h - 4 - up * (mh + 5), cx = 80 + col * k, on = s === last;
    mail(g, mx, my, mw, mh, on ? 'good' : 'full'); const px = x + q / 2 + (up - 1) * 16; add(g, 'path', { d: `M${px} ${top + h + 8}V${top + h + 34 + (m - k) * 9}H${cx + 12}V${top + h + 98}`, fill: 'none', stroke: `var(--${on ? 'good' : 'rack'})`, 'stroke-width': 2.5 });
    const y = top + h + 134; put(g, cx, y, kor(s.day), 32, 800, on ? 'good' : 'ink', 'start', col - 30); put(g, cx, y + 36, s.name, 23, 800, 'ink', 'start', col - 30); const note = String(s.note || ''), holes = [...note.matchAll(/\{(\w+)\}/g)]; if (!holes.some(z => !has(K[z[1]]) && !K[z[1]])) flow(g, cx, y + 68, note.replace(/\{(\w+)\}/g, (z, key) => K[key]), col - 40, 20, 500);   // 채울 값이 없는 설명은 적지 않는다
  });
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


