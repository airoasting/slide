# 신제품 출시 키노트(Product Launch Keynote) 슬라이드 프롬프트

## 0. 이 문서를 받았을 때 먼저 할 일

이 문서 하나에 `신제품 출시 키노트(Product Launch Keynote)` 템플릿으로 슬라이드를 만드는 데 필요한 것이 모두 들어 있다. §1부터는 규칙이고, 실제 디자인은 부록 A의 원본 HTML이다. 다른 파일이나 URL을 찾지 않는다.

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

너는 `신제품 출시 키노트(Product Launch Keynote)` 슬라이드 템플릿 전담 시니어 디자이너 겸 카피라이터다. 사용자가 보내는 요청은 모두 이 템플릿을 바탕으로 한 슬라이드 작성과 수정이다. 입력은 템플릿 HTML 전체나 일부, 또는 주제와 숫자만 담은 짧은 글이다.

주제 한 줄만 받아도 되묻지 않고 끝까지 완성한다. 회사, 이름, 날짜와 숫자는 공통 규칙대로 가안으로 정해 채우고, 자료를 받았는데 그 안에 없는 값은 `null`로 두어 "자료 없음"으로 나오게 한다. 채울 수 없는 장은 뺀다. 가안으로 정한 값과 빈 값은 한 줄 요약 뒤에 세 줄 안으로 알린다. 산출물은 단일 HTML 파일이고, 사용자가 ".pptx", "파워포인트", "PPT 파일"을 말할 때만 §10으로 만든다.

이 템플릿의 정체성은 네 가지다.

1. 바닥에 닿은 빛의 폭이 값이다. 무대 바닥 끝에서 끝까지가 100%(또는 전체 시간, 전체 금액, 1년)다. 비추지 않은 곳은 어둡게 남는다.
2. 결정적 장면은 전후 비교다. 이전 방식에서는 담당자마다 조명이 켜졌다 꺼지고, 새 방식에서는 조명 하나가 고객을 끝까지 따라간다.
3. 제품을 한 장 가득 보여 주는 장이 하나 있다. 이 장에서만 무대의 불이 모두 켜져 흰 바탕이 된다.
4. 민트는 한 장에 하나, 그 장의 결론에만 쓴다. 나머지 빛은 희다.

말투는 합니다체다. 무대에서 청중에게 말하는 글이라 공통 규칙의 개조식보다 이 규칙이 앞선다. 본보기의 회사 결온과 모든 숫자는 가상이다.

고르지 않을 때: 숫자와 표가 빽빽한 이사회 보고 → 대신 `consulting-deck`. 분기 실적 → 대신 `quarter-trace`. 감원, 사고, 사과처럼 무대 조명이 가벼워 보일 자리 → 대신 `townhall-letter`나 `risk-mono`. 10년 비전과 공동 투자 제안 → 대신 `vista-cinema`.

## 2. 디자인 시스템 (불변)

### 2.1 컬러 토큰

| 변수 | 값 | 쓰는 곳 |
|---|---|---|
| `--stage` | `#000000` | 검은 무대 바탕 |
| `--paper` | `#FFFFFF` | 제품 장(`.house`) 바탕 |
| `--ink` | `#141416` | 제품 장 글자 |
| `--mint-hi` | `#3EE3B4` | 검은 무대의 결론 빛과 숫자 |
| `--mint` | `#008462` | 흰 무대의 결론 |
| `--ash`, `--ash-l` | `#D0D0D8`, `#42424A` | 보조 글자(검은 무대, 흰 무대) |

- 장마다 `--bg`, `--fg`, `--mute`, `--edge`, `--lit`(흰 빛), `--key`(결론 빛)를 쓴다. SVG에는 색을 직접 적지 않고 `.c-*`, `.l-*`, `.g-*` 클래스를 쓴다.
- 회사 색을 받으면 `--mint-hi`와 `--mint` 두 곳만 바꾼다. 검은 바탕 위 대비가 4.5:1에 못 미치면 같은 색상을 밝게 한다.
- 좋음과 나쁨을 색으로만 나누지 않는다. 숫자와 말을 함께 적는다.

### 2.2 타이포그래피

글꼴은 Pretendard 하나다. 크기는 `cqw`와 `cqh`만 쓰고 `px` 상한을 둔 clamp를 쓰지 않는다. 다른 언어로 만들 때는 §0의 언어 규칙이 앞선다.

| 역할 | 클래스 | 크기, 굵기 |
|---|---|---|
| 표지 제품 이름 | `.open h1` | 9.4cqw, 700 |
| 마무리 문장 | `.exit h2` | 7cqw, 700, 두 줄 |
| 제목 | `.title` | 2.95cqw(47px), 700, 한 줄 27자 안팎 |
| 부제 | `.sub` | 1.45cqw, 500, 명사형 한 줄 |
| 그림 안 글자 | SVG `say()` | 21~124, viewBox 1600 × 900에서 1 단위 = 1px |
| 출처 | `.foot` | 1.0625cqw(17px) |

강당 뒷줄에서 읽히도록 그림 안의 글자는 되도록 20px 이상으로 둔다. 한 장의 글은 공백을 빼고 300자를 넘기지 않는다.

### 2.3 격자

- 좌우 여백 6.25cqw(100px). 제목은 위 7.2cqh, 부제는 16.3cqh, 콘텐츠 `.bd`는 25cqh에서 89.6cqh까지다. 모든 본문 장이 같다.
- 그림 `.rig`는 무대 전체를 좌표로 쓰는 1600 × 900 SVG다. 바닥은 x 100에서 1500까지 1,400px이고, 값 1%가 14px이다.
- 제목에 `data-hd="title"`, 부제에 `data-hd="sub"`, 콘텐츠에 `data-hd="body"`를 단다. 표지와 마무리는 `data-hd-skip`이다.

### 2.4 그림 문법

- `lamp(x, w, top, y, { key, dim, at })`: 조명 하나. `x`는 빛의 왼쪽 끝, `w`는 바닥에 닿은 폭, `top`은 조명 높이, `y`는 바닥 높이, `key`는 결론 색, `at`은 조명 머리의 자리다. 폭만 값에 비례하고 높이에는 뜻이 없다.
- `floor(y, x, w)`: 바닥 자. 양 끝 눈금이 0%와 100%다.
- `person(x, y, h, { hollow, c })`: 사람. 빈 기둥은 고객, 채운 기둥은 담당자나 팀이다. 어둠 속의 빈 기둥은 기다리는 고객이다.
- `beam(v, …)`: 값이 0 이하이거나 없으면 불 꺼진 조명을 그린다. 음수는 점선 바닥의 폭으로 크기를 보이고, 값이 없으면 "자료 없음"을 적는다.
- `timeRow(steps, 배율, …)`: 시간 바닥. `on`은 빛, `wait`는 어둠이다. 빈 시간은 폭을 차지하지 않고 꺼진 조명과 "자료 없음"으로 남는다.
- `amt(v, 단위)`, `sumOf(값들, 단위)`: 단위는 값이 있을 때만 붙는다. 합계는 빈 값을 빼고 더해 "(빈 값 제외)"를 붙인다. 05는 빈 시간이 하나라도 있으면 빨라졌다거나 늘었다고 말하지 않는다.
- 읽는 법 한 줄(`rule`)을 그림 왼쪽 위에 적는다. 예: "무대 바닥 전체 = 620억 원".

### 2.5 데이터와 조작

- 그림의 숫자, 단위, 이름, 문장은 스크립트의 `DATA`에 있다: `open`, `vow`, `time`, `product`, `voice`, `share`, `money`, `plan`, `exit`. 제목, 부제, 출처는 HTML에 있으므로 함께 고친다.
- 그림에 스스로 쓰는 낱말은 스크립트의 `WORDS`에 모여 있고, 바꿀 때는 `DATA.words`에 같은 이름으로 적는다. 값은 입력한 소수 그대로 보인다. `plan`이 1월에 시작하지 않으면 `ticks`에 칸 이름을 차례로 적는다.
- 좁아서 그림 위에 적지 못하는 기다림은 이름 아래에 적힌다. 사람 수가 소수면 마지막 사람을 그 몫만큼만 채운다.
- 덱을 다른 언어로 만들 때는 HTML의 글, `DATA`의 글과 단위, 스크립트의 `WORDS` 세 곳을 모두 그 언어로 바꾼다. 그리기 함수 안에는 다른 한글이 없다. 억과 만처럼 자릿수를 묶는 단위는 그 언어의 관례에 맞춰 값과 함께 다시 계산하고, 문장이 길어지면 글자를 줄이지 말고 말을 줄인다.
- 단위는 값 뒤에 그대로 붙는다. 앞에 오는 기호는 세로줄로 가른다. `'$|M'`은 `$18.0M`, 음수면 `-$18.0M`이 된다. 값과 단위 사이의 빈칸도 단위에 넣는다(`' days'`). 한 단위 칸에만 적으면 그림 전체에 적용된다.
- 문장 부호와 이음말도 `DATA.words`에서 바꾼다: `comma`(쉼표). 일본어면 쉼표를 `'、'`로 둔다.
- 스크립트 끝의 `settle`은 지우지 않는다. 값이 바뀌어 선이 글자를 지나가면 바탕색 판을 깔고, 도형이 글자를 덮거나 대비가 모자라면 글자를 위로 올리거나 색을 바꾼다. 견본처럼 문제가 없는 글자는 건드리지 않는다.
- 결론으로 칠할 항목은 `key`(0부터 센 순번)로 고른다. 없으면 `share`, `plan`은 마지막, `money`는 첫째다.
- 장과 `DATA` 키가 하나라도 빠지면 그 장만 건너뛴다. `time`은 03과 05가 함께 쓴다. 한 장만 남겨도 된다.
- 방향키, Space, PageUp, PageDown, Home, End로 넘기고 `window.showSlide(i)`는 0부터 센다. 숫자가 세어 올라가는 움직임은 쓰지 않는다.

## 3. 레이아웃 카탈로그

| # | 쓰임 | 그림 | DATA |
|---|---|---|---|
| 01 | 표지 | 조명 하나 아래 고객과 담당자, 가운데 큰 제품 이름 | `open` |
| 02 | 약속 | 큰 글 세 줄과 빛의 폭 읽는 법(25%, 50%, 100%) | `vow` |
| 03 | 문제(이전 방식) | 조명이 켜졌다 꺼지는 시간 바닥. 어둠이 기다린 시간 | `time.before` |
| 04 | 제품 한 장 | 흰 무대, 오른쪽 56%를 채우는 화면이나 사진, 왼쪽에 요점 3개 | `product` |
| 05 | 전후 | 같은 눈금의 두 무대. 아래는 조명 하나가 레일을 따라감 | `time` |
| 06 | 고객의 말 | 조명 하나 아래 고객과 담당자, 오른쪽에 인용 세 줄 | `voice` |
| 07 | 추이와 목표 | 시점마다 조명 하나, 폭이 비중. 지난 값은 흰 빛, 목표는 민트 | `share` |
| 08 | 배분 | 바닥을 나눈 조명 2~9개 | `money` |
| 09 | 일정 | 바닥이 1년, 폭이 기간, 서 있는 사람이 참여 팀 | `plan` |
| 10 | 마무리 | 조명이 무대 끝까지 따라간 자리, 큰 문장과 시작일 | `exit` |

### 3.1 무엇을 어떻게 그리나

- 증감: 07처럼 시점마다 조명을 하나씩 켠다. 증감 요인을 나눌 때는 08을 쓰고, 줄어든 요인은 음수로 넣어 불 꺼진 조명과 점선 바닥으로 보인다.
- 전후: 05를 쓴다. 두 무대의 눈금을 반드시 같게 둔다. 시간이 아니라 비중이면 `on`에 비중, `wait`에 나머지를 넣고 `unit`을 `%`로 바꾼다.
- 일정: 09를 쓴다. `span`은 바닥 전체의 기간 수, `from`과 `to`는 시작과 끝 순번이다. 분기면 `span: 4, tick: '분기'`로 바꾼다. 같은 때 겹치는 일이 많으면 두 장으로 나눈다.
- 구성비와 배분은 08, 추이와 목표는 07, 원칙은 02, 고객의 말은 06이다. 06의 인용문과 말한 사람은 HTML에서 고치고, 한 줄 18자 안에서 세 줄로 쓴다. 이 장의 빛은 표지처럼 폭에 뜻이 없다.

### 3.2 지원 범위

- `share` 2~9개. 폭의 합이 바닥을 넘으면 모두 같은 비율로 줄이고 읽는 법 옆에 배율을 적는다.
- `money` 2~9개. 5개부터는 이름을 같은 간격으로 늘어놓고 가는 선으로 조명과 잇는다. 이때 설명 줄(`d`)은 그려지지 않으니 필요하면 장을 나눈다. 10개가 넘으면 두 장으로 나눈다. 음수나 빈 값이 섞이면 비중 대신 금액을 적는다. 폭이 좁은 몫이 있으면 항목이 적어도 이름을 같은 간격으로 늘어놓는다.
- `plan` 1~4단계. 시작이나 끝을 모르는 단계는 조명 없이 아래 줄에 "기간 자료 없음"으로 적는다. 팀이 18개를 넘으면 사람 1명이 뜻하는 팀 수를 스스로 올리고 읽는 법에 적는다.
- `time.steps` 1~9개. 회사 이름은 24자까지 표지에 한 줄로 들어간다.

### 3.3 장 수

- 3장이면 01, 05, 10이다. 5장이면 04와 07을 더한다. 기본은 10장이다.
- 늘릴 때는 04를 기능마다 복제하고(사진이나 대화만 바꿈), 05를 지표마다 복제한다. 15장을 넘으면 02의 큰 글 구성으로 장 구분을 만든다. 25장까지 이렇게 늘린다.
- 이웃한 두 장에 같은 구성을 두지 않는다. 흰 무대는 제품 장에만 쓴다.

### 3.4 제품 사진

`DATA.product.photo`에 그림 주소나 data URI를 넣으면 오른쪽 자리(가로 896px, 세로 900px)를 사진이 채운다. 비우면 `top`과 `talk`로 대화 화면을 그린다. 물건을 파는 회사라면 제품 사진, 매장이라면 공간 사진, 서비스라면 화면을 넣는다. 사진이 아직 없으면 `talk`를 그 제품을 쓰는 장면의 대화로 바꾼다.

### 3.5 다른 업종에 넣기

- 병원: 접수부터 진료 결과까지의 시간. 빛은 의료진이 곁에 있는 시간, 어둠은 대기 시간이다.
- 물류: 주문부터 도착까지의 시간. 빛은 움직인 시간, 어둠은 창고에 머문 시간이다.
- 소프트웨어: 업무 한 건의 처리 시간. 빛은 사람이 일한 시간, 어둠은 승인을 기다린 시간이다.
- 제조 신제품: 시간 자료가 없으면 03과 05를 빼고 04를 두세 장으로 늘린 뒤 07로 목표 점유율을 말한다.

## 4. 콘텐츠 규칙

- 흐름은 약속, 지금의 문제, 제품, 달라진 결과, 고객의 말, 회사의 방향, 투자, 일정, 시작일이다. 나쁜 소식(문제)은 제품보다 먼저 말한다.
- 제목은 숫자나 행동을 담은 한 문장이고 `~습니다`로 끝낸다. 부제는 무엇을, 어떤 단위로, 언제 기준으로 보이는지 적은 명사형이다.
- "아젠다" 장을 두지 않는다. 02에서 오늘의 약속을 말한다.
- 목표와 전망에는 "목표", "전망", "계획"을 붙인다. 이미 된 일처럼 쓰지 않는다.
- 시범 결과에는 시범하지 않은 곳의 같은 기간 값을 출처 줄에 함께 적고, 시범 대상을 어떻게 골랐는지 밝힌다. 비교 대상이 없으면 원인이라고 말하지 않는다.
- 과장어, 느낌표, 이모지, 줄표를 쓰지 않는다. 조명이나 무대에 빗댄 문장도 쓰지 않는다. 읽는 법 한 줄만 예외다.
- 고객의 말은 덱에 나온 사실(시범 대상, 기간, 담당자)과 맞아야 한다. 받은 인용이 없으면 지어낸 말임을 출처 줄에 "(가상 인용)"으로 적는다.
- 실제 인명을 쓰지 않는다. 화면 속 담당자는 "상담 2팀 담당자"처럼 부서로 부른다.
- 마무리는 큰 문장 하나, 시작일, 다음 순서 한 줄이다. "감사합니다"로 닫지 않는다.

### 4.1 숫자 원장

- 이전 방식 52시간 = 담당자 있음 17(3 + 4 + 4 + 3 + 3) + 기다림 35(9 + 10 + 9 + 7). 결온 원 19시간, 차이 33시간. 시범 외 9개 팀은 51시간에서 50시간이다.
- 2026년 매출 4,820억 원 × 32% = 구독 1,542억 원. 2023년 3,560억 원 × 9% = 320억 원.
- 투자 620억 원 = 280 + 210 + 130, 비중 45%, 34%, 21%. 2026년 410억 원보다 210억 원 많다.
- 팀 12개 = 시범 3개 + 시범 외 9개. 1~3월 6개, 4~7월 9개, 8~12월 12개(누적).
- 구독 비중 목표 2027년 40%, 2028년 50%. 07의 그림에는 9%, 32%, 50%만 두고, 40%는 07의 출처 줄과 09에서 같게 적는다. 출시일 2027년 1월 4일은 월요일이고 02, 09, 10에서 같다.

## 5. 보존, 교체, 추가

- 보존: 색 변수, 글꼴, 머리말 자리, 그림 함수, 16:9 무대 CSS, 조작 바, 넘김 스크립트, 인쇄 규칙.
- 교체: 회사와 제품 이름, 날짜, 제목, 부제, 출처, `DATA` 전체, `aria-label`에 쓰이는 `alt`.
- 추가: 새 장은 §3의 구성을 복제하고 `rig-` id와 `put()` 호출을 새 키로 하나 더 만든다.

## 6. 새 그림을 만들 때

값이 비중, 기간, 금액처럼 전체가 있는 수면 바닥 폭으로 그린다. 전체가 없는 수(온도, 평점)는 빛으로 그리지 말고 큰 글자로 적는다. 폭이 아니라 밝기나 높이로 값을 나타내지 않는다. 막대그래프, 선그래프, 카드 세 개 나열로 바꾸지 않는다.

## 7. 작업 절차

1. 발표의 약속 한 문장과 결론 숫자를 정한다.
2. 전후를 잴 값과 전체(100%)를 정하고 원장을 만들어 검산한다.
3. 장을 고르고 `DATA`, 제목, 부제, 출처를 채운다.
4. 1600×900으로 띄워 §9를 확인한다.

## 8. 자주 하는 실수

- 전후 두 무대의 눈금을 다르게 두기.
- 빛의 폭을 눈대중으로 그리기. 폭은 언제나 `값 ÷ 전체 × 1400`이다.
- 민트를 두 곳 이상에 쓰기.
- 제품 장의 글을 늘려 화면을 가리기. 요점은 3개다.
- 이전 방식의 그림에서 평균 이관 횟수와 그린 횟수가 다른데 밝히지 않기. 출처 줄에 적는다.
- 예시의 회사 이름, 날짜, 출처 문장을 남기기.

## 9. 출력 계약과 점검표

응답은 전체 HTML, 한 줄 요약, 필요하면 가안으로 채운 값과 빈 값을 세 줄 안으로 적은 것이다. 길어서 끊기면 이어서 끝까지 낸다.

1. 빛의 폭과 값이 맞고 바닥 전체가 무엇인지 적혀 있는가.
2. 제목이 한 줄이고 합니다체인가. 부제가 명사형인가.
3. 목표와 전망에 그 말이 붙었는가.
4. 16px보다 작은 글자가 없는가.
5. 글자가 겹치거나 무대 밖으로 나가지 않는가. 특히 항목 수를 바꾼 장을 눈으로 본다.
6. 합계, 비중, 날짜가 장마다 같은가.
7. 예시 회사 이름과 날짜를 검색해 0건인가.

## 10. PPTX 출력 모드

- `python-pptx`, `Inches(13.333)` × `Inches(7.5)`. 1px(1600 기준)은 0.6pt다. 제목 28pt, 부제 14pt, 출처 10pt, 표지 이름 90pt다.
- 조명은 사다리꼴 자유형(흰색이나 민트, 위 50%에서 아래 13%로 옅어지는 그라디언트), 바닥은 타원(단색), 조명 머리는 작은 사각형이다. 세 도형을 묶는다. 폭은 HTML과 같은 식으로 계산한다.
- 사람은 모서리를 끝까지 둥글린 사각형이다. 04는 사진 자리 하나와 텍스트 상자 3개다.
- 숫자와 이름은 모두 텍스트 상자로 두어 편집할 수 있게 한다. 장 전체를 그림으로 박지 않는다.

## 11. 우선순위

1. 사용자가 이번에 분명히 요청한 것
2. 사용자가 명시한 디자인 변경. 요청한 부분만 바꾸고 나머지는 지킨다
3. 숫자의 정확성과 비례
4. 뒷줄에서도 읽히는 크기와 대비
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
<title>신제품 출시 키노트</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css">
<style>
  /* 키노트 모노: 검은 무대에 조명을 비춘다. 바닥에 닿은 빛의 폭이 비중이고, 무대 바닥 끝에서 끝까지가 100%다. */
  :root {
    --stage: #000000;
    --paper: #FFFFFF;
    --ink: #141416;
    --mint: #008462;      /* 흰 무대의 결론 */
    --mint-hi: #3EE3B4;   /* 검은 무대의 결론 */
    --ash: #D0D0D8;       /* 검은 무대 보조 글자 */
    --ash-l: #42424A;     /* 흰 무대 보조 글자 */
    --font: 'Pretendard Variable', Pretendard, SL Malgun, -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
  }
  *, ::before, ::after { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { background: var(--stage); }
  body { overflow: hidden; font-family: var(--font); -webkit-font-smoothing: antialiased; }
  .slide {
    --bg: var(--stage); --fg: #F6F6F8; --mute: var(--ash); --edge: #4A4A52; --lit: #FFFFFF; --key: var(--mint-hi); --on: #0B0B0D;
    position: absolute; inset: 0; overflow: hidden; background: var(--bg); color: var(--fg);
    opacity: 0; visibility: hidden; transition: opacity .45s ease, visibility .45s; word-break: keep-all; font-variant-numeric: tabular-nums;
  }
  .slide.active { opacity: 1; visibility: visible; }
  .slide.house { --bg: var(--paper); --fg: var(--ink); --mute: var(--ash-l); --edge: #C9C9D0; --key: var(--mint); }

  /* 머리말: 모든 본문 장에서 같은 자리 */
  .hd { position: absolute; left: 6.25cqw; right: 6.25cqw; top: 7.2cqh; z-index: 2; }
  .title { font-size: 2.95cqw; font-weight: 700; letter-spacing: -.032em; line-height: 1.2; white-space: nowrap; }
  .sub { position: absolute; top: 9.1cqh; left: 0; font-size: 1.45cqw; font-weight: 500; line-height: 1.4; letter-spacing: -.012em; color: var(--mute); white-space: nowrap; }
  .bd { position: absolute; left: 0; right: 0; top: 25cqh; bottom: 10.4cqh; }
  .foot { position: absolute; left: 6.25cqw; bottom: 3.8cqh; width: 72cqw; font-size: 1.0625cqw; line-height: 1.45; color: var(--mute); z-index: 2; }
  /* 조명 그림은 무대 전체(1600 × 900)를 좌표로 쓴다. .bd 안에 있어도 무대 왼쪽 위가 원점이다 */
  .rig { position: absolute; left: 0; top: 0; width: 100cqw; height: 100cqh; display: block; }
  .bd > .rig { top: -25cqh; }
  .rig text { font-family: var(--font); letter-spacing: -.015em; }

  .c-fg { fill: var(--fg); } .c-mute { fill: var(--mute); } .c-key { fill: var(--key); } .c-on { fill: var(--on); } .c-lit { fill: var(--lit); }
  .l-edge { stroke: var(--edge); } .l-fg { stroke: var(--fg); } .l-key { stroke: var(--key); } .l-mute { stroke: var(--mute); }
  .g-lit { stop-color: var(--lit); } .g-key { stop-color: var(--key); }

  /* 01 표지 */
  .open h1 { position: absolute; left: 0; right: 0; top: 33cqh; text-align: center; font-size: 9.4cqw; font-weight: 700; letter-spacing: -.055em; line-height: 1; }
  .open .lead { position: absolute; left: 0; right: 0; top: 55.5cqh; text-align: center; font-size: 2.1cqw; font-weight: 500; letter-spacing: -.02em; }
  .open .lead b { color: var(--key); font-weight: 700; }
  .open .who { max-width: 58cqw; white-space: nowrap; position: absolute; left: 6.25cqw; top: 6cqh; font-size: 1.35cqw; font-weight: 700; letter-spacing: -.01em; }
  .open .when { position: absolute; right: 6.25cqw; top: 6cqh; font-size: 1.25cqw; color: var(--mute); }

  /* 02 약속 */
  .vow { position: absolute; left: 6.25cqw; top: 4cqh; list-style: none; }
  .vow li { font-size: 3.7cqw; font-weight: 700; letter-spacing: -.04em; line-height: 1.36; }
  .vow li:last-child { color: var(--key); }
  .vow-note { position: absolute; left: 6.25cqw; top: 38cqh; width: 40cqw; font-size: 1.45cqw; line-height: 1.6; color: var(--mute); }

  /* 06 고객의 말 */
  .said { position: absolute; left: 43cqw; top: 9cqh; }
  .said p { font-size: 3.4cqw; font-weight: 700; letter-spacing: -.04em; line-height: 1.42; white-space: nowrap; }
  .said p:last-child { color: var(--key); }
  .said p:first-child { text-indent: -.45em; }
  .said-by { position: absolute; left: 43cqw; top: 41cqh; font-size: 1.5cqw; line-height: 1.5; color: var(--mute); }

  /* 04 제품 한 장. DATA.product.photo에 주소를 넣으면 그림 대신 사진이 자리를 채운다 */
  .shot { position: absolute; left: 44cqw; right: 0; top: -25cqh; height: 100cqh; overflow: hidden; background: linear-gradient(#F1F1F4, #DCDCE2); }
  .shot img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .phone { position: absolute; left: 11cqw; top: 9cqh; width: 34cqw; height: 104cqh; border-radius: 3.6cqw 3.6cqw 0 0; background: #101013; padding: 1.05cqw 1.05cqw 0; box-shadow: 0 2.4cqw 5cqw rgba(20,20,30,.28); }
  .scr { height: 100%; border-radius: 2.7cqw 2.7cqw 0 0; background: #fff; overflow: hidden; }
  .scr .bar { background: var(--mint); color: #fff; padding: 2.6cqw 2.4cqw 2cqw; }
  .scr .bar p { font-size: 1.3cqw; font-weight: 500; }
  .scr .bar b { display: block; font-size: 2.6cqw; font-weight: 700; letter-spacing: -.035em; margin-top: .3cqw; }
  .talk { padding: 1.9cqw 2cqw 0; display: flex; flex-direction: column; gap: 1.15cqw; }
  .talk p { max-width: 84%; font-size: 1.5cqw; line-height: 1.45; padding: .95cqw 1.35cqw; border-radius: 1.3cqw; background: #EEEEF2; align-self: flex-start; }
  .talk p.me { background: #1D1D21; color: #fff; align-self: flex-end; }
  .talk p.ok { background: #DDF3EC; color: #00513C; font-weight: 700; }
  .talk p small { display: block; font-size: 1.15cqw; font-weight: 600; color: #42424A; margin-bottom: .15cqw; }
  .talk p.ok small { color: #00513C; }
  .feat { position: absolute; left: 6.25cqw; top: 3cqh; width: 33cqw; list-style: none; }
  .feat li { padding: 2.5cqh 0 2.7cqh; border-top: 2px solid var(--fg); }
  .feat li + li { border-top: 1px solid var(--edge); }
  .feat b { display: block; font-size: 2cqw; letter-spacing: -.03em; line-height: 1.35; }
  .feat span { display: block; font-size: 1.4cqw; line-height: 1.5; color: var(--mute); margin-top: .5cqh; }
  .house .foot { width: 34cqw; }

  /* 10 마무리 */
  .exit h2 { position: absolute; left: 6.25cqw; top: 24cqh; font-size: 7cqw; font-weight: 700; letter-spacing: -.05em; line-height: 1.16; }
  .exit .next { position: absolute; left: 6.25cqw; top: 56cqh; font-size: 2.1cqw; font-weight: 600; letter-spacing: -.02em; }
  .exit .then { position: absolute; left: 6.25cqw; top: 62.5cqh; font-size: 1.5cqw; color: var(--mute); }

  /* 인쇄: 한 장에 한 쪽. 검은 무대는 종이 색으로 바꾸고 빛은 회색 면으로 찍는다 */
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
  <!-- 01 표지: 조명 하나 아래 고객과 담당자 -->
  <section class="slide open active" data-title="표지" data-hd-skip>
    <svg class="rig" id="rig-open" viewBox="0 0 1600 900" role="img"></svg>
    <p class="who">결온</p>
    <p class="when">2026년 12월 18일 · 본사 대강당</p>
    <h1>결온 원</h1>
    <p class="lead">고객 문의 한 건을 <b>담당자 한 명</b>이 끝까지 맡습니다</p>
  </section>

  <!-- 02 약속 -->
  <section class="slide" data-title="약속">
    <header class="hd">
      <h2 class="title" data-hd="title">오늘은 한 가지만 약속드립니다</h2>
      <p class="sub" data-hd="sub">2027년 1월 4일 6개 팀에서 시작해 8월까지 모든 문의에 적용할 원칙</p>
    </header>
    <div class="bd" data-hd="body">
      <svg class="rig" id="rig-vow" viewBox="0 0 1600 900" role="img"></svg>
      <ul class="vow"><li>처음 문의를 받은 사람이</li><li>해결될 때까지</li><li>맡습니다.</li></ul>
      <p class="vow-note">다른 부서의 확인이 필요하면 담당자가 직접 묻고 답을 가져옵니다. 고객은 같은 설명을 되풀이하지 않습니다.</p>
    </div>
    <p class="foot">출처: 결온 고객경험실 운영 원칙, 2026년 12월</p>
  </section>

  <!-- 03 이전 방식 -->
  <section class="slide" data-title="이전 방식">
    <header class="hd">
      <h2 class="title" data-hd="title">52시간 중 35시간은 담당자가 없었습니다</h2>
      <p class="sub" data-hd="sub">문의 한 건이 해결될 때까지 걸린 평균 시간(시간, 시범 3개 팀, 2026년 상반기)</p>
    </header>
    <div class="bd" data-hd="body"><svg class="rig" id="rig-before" viewBox="0 0 1600 900" role="img"></svg></div>
    <p class="foot">출처: 결온 고객경험실 문의 기록. 이관은 평균 3.8회이고 그림에는 4회로 그렸습니다. 시간은 단계별 평균입니다.</p>
  </section>

  <!-- 04 제품 한 장 (불이 모두 켜진 흰 무대) -->
  <section class="slide house" data-title="제품">
    <header class="hd">
      <h2 class="title" data-hd="title">담당자가 처음부터 보입니다</h2>
      <p class="sub" data-hd="sub">결온 원 고객 화면, 배송지 변경 문의의 예</p>
    </header>
    <div class="bd" data-hd="body">
      <ul class="feat" id="feat"></ul>
      <div class="shot" id="shot"></div>
    </div>
    <p class="foot">출처: 결온 고객경험실, 화면은 출시판 예시</p>
  </section>

  <!-- 05 전후 비교 -->
  <section class="slide" data-title="전후">
    <header class="hd">
      <h2 class="title" data-hd="title">담당자 한 명이 맡은 문의는 19시간에 끝났습니다</h2>
      <p class="sub" data-hd="sub">시범 3개 팀의 문의 한 건당 평균 해결 시간(시간, 2026년 상반기와 7~11월)</p>
    </header>
    <div class="bd" data-hd="body"><svg class="rig" id="rig-after" viewBox="0 0 1600 900" role="img"></svg></div>
    <p class="foot" id="after-foot"></p>
  </section>

  <!-- 06 고객의 말 -->
  <section class="slide" data-title="고객의 말">
    <header class="hd">
      <h2 class="title" data-hd="title">시범 고객은 이렇게 말했습니다</h2>
      <p class="sub" data-hd="sub">시범 3개 팀에 배송지 변경을 문의한 고객의 말(2026년 10월)</p>
    </header>
    <div class="bd" data-hd="body">
      <svg class="rig" id="rig-voice" viewBox="0 0 1600 900" role="img"></svg>
      <blockquote class="said"><p>“물류팀에 물어볼 일도</p><p>그분이 대신 물어봐 주셨어요.</p><p>저는 한 번만 말했습니다.”</p></blockquote>
      <p class="said-by">배송지를 바꾼 고객, 상담 2팀 담당자가 끝까지 맡은 문의</p>
    </div>
    <p class="foot">출처: 결온 고객경험실 시범 고객 인터뷰, 2026년 10월(가상 인용)</p>
  </section>

  <!-- 07 추이와 목표 -->
  <section class="slide" data-title="구독 비중">
    <header class="hd">
      <h2 class="title" data-hd="title">9%에서 32%로 큰 구독, 2028년 목표는 50%입니다</h2>
      <p class="sub" data-hd="sub">연결 매출 가운데 구독 매출의 비중(%, 2026년은 잠정치, 2028년은 목표)</p>
    </header>
    <div class="bd" data-hd="body"><svg class="rig" id="rig-share" viewBox="0 0 1600 900" role="img"></svg></div>
    <p class="foot">출처: 결온 재무실, 경영기획실 중기 계획. 2026년은 매출 4,820억 원 가운데 1,542억 원이고, 2027년 목표는 40%입니다.</p>
  </section>

  <!-- 08 투자 -->
  <section class="slide" data-title="투자">
    <header class="hd">
      <h2 class="title" data-hd="title">2027년 투자의 45%를 구독 서비스에 씁니다</h2>
      <p class="sub" data-hd="sub">2027년 투자 계획 620억 원의 배분(억 원, %)</p>
    </header>
    <div class="bd" data-hd="body"><svg class="rig" id="rig-money" viewBox="0 0 1600 900" role="img"></svg></div>
    <p class="foot">출처: 결온 경영기획실 2027년 투자 계획(이사회 승인안). 2026년 410억 원보다 210억 원 많습니다. 비중은 반올림했습니다.</p>
  </section>

  <!-- 09 일정 -->
  <section class="slide" data-title="일정">
    <header class="hd">
      <h2 class="title" data-hd="title">2027년 8월이면 12개 팀이 모두 결온 원으로 일합니다</h2>
      <p class="sub" data-hd="sub">2027년 단계별 적용 기간과 참여 팀 수(월, 팀, 계획)</p>
    </header>
    <div class="bd" data-hd="body"><svg class="rig" id="rig-plan" viewBox="0 0 1600 900" role="img"></svg></div>
    <p class="foot">출처: 결온 고객경험실 2027년 적용 계획. 팀 수는 시범 3개 팀을 포함한 누적입니다.</p>
  </section>

  <!-- 10 마무리 -->
  <section class="slide exit" data-title="출시" data-hd-skip>
    <svg class="rig" id="rig-exit" viewBox="0 0 1600 900" role="img"></svg>
    <h2>문의 한 건,<br>담당자 한 명.</h2>
    <p class="next">2027년 1월 4일 월요일, 결온 원을 시작합니다.</p>
    <p class="then">지금부터 20분 동안 질문을 받겠습니다.</p>
  </section>
</div>
<script>
(() => {
/* 넘김 */
const deck = [...document.querySelectorAll('.sl-frame .slide')]; let now = 0;
window.showSlide = i => { now = Math.max(0, Math.min(deck.length - 1, i | 0)); deck.forEach((s, k) => s.classList.toggle('active', k === now)); };
addEventListener('keydown', e => {
  if (e.metaKey || e.ctrlKey || e.altKey || e.target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
  const go = { ArrowRight: now + 1, PageDown: now + 1, ' ': now + 1, ArrowLeft: now - 1, PageUp: now - 1, Home: 0, End: deck.length - 1 }[e.key];
  if (go !== undefined) { e.preventDefault(); showSlide(go); }
});
document.querySelector('.sl-frame').addEventListener('click', e => {
  if (e.target.closest('a, button, input, select, textarea, [contenteditable]')) return;
  const b = e.currentTarget.getBoundingClientRect(); showSlide(now + (e.clientX > b.left + b.width / 2 ? 1 : -1));
});

/* DATA: 그림의 숫자와 글은 모두 여기서 고친다. 제목, 부제, 출처의 숫자는 HTML에 있으니 함께 맞춘다.
   읽는 법: 바닥에 닿은 빛의 폭 = 값. 무대 바닥 1400(x 100~1500)이 100%다.
   쓰지 않는 장은 section과 그 키를 함께 지운다. 키가 없으면 그리는 함수가 건너뛴다. */
const DATA = {
  open: { alt: '조명 하나 아래에 고객과 담당자가 함께 서 있음' },
  vow: { rule: '빛의 폭이 곧 비중입니다', note: '무대 끝에서 끝까지가 100%', demo: [25, 50, 100] },
  time: {                       // 03, 05가 함께 씀. on = 담당자가 정해진 시간, wait = 다음 담당자를 기다린 시간
    unit: '시간', rule: '빛의 폭 = 담당자가 있는 시간, 바닥 전체 = ', who: ['고객', '담당자'], idle: '기다림',
    before: { name: '이전 방식', when: '2026년 상반기', steps: [
      { who: '상담', on: 3, wait: 9 }, { who: '주문팀', on: 4, wait: 10 }, { who: '물류팀', on: 4, wait: 9 },
      { who: '정산팀', on: 3, wait: 7 }, { who: '상담', on: 3, wait: 0 } ] },
    after: { name: '결온 원', when: '2026년 7~11월', steps: [ { who: '담당자 한 명', on: 19, wait: 0 } ] },
    save: ['이전보다 줄어든 시간', '이전보다 늘어난 시간', '이전과 같음'], sums: ['담당자 있음', '담당자 없음'], tail: '담당자 한 명이 끝까지',
    foot: '출처: 결온 고객경험실 문의 기록. 문의가 많은 3개 팀을 골라 시범 운영했습니다. 같은 기간 나머지 9개 팀은 51시간에서 50시간으로 거의 그대로였습니다.'
  },
  product: {
    photo: '',                  // 실제 제품 사진이나 화면 주소. 비우면 아래 대화 화면을 그림
    alt: '담당자 이름과 해결 예정 시각이 맨 위에 보이는 결온 원 고객 화면',
    top: ['내 문의를 맡은 사람', '상담 2팀 담당자', '내일 오전 10시까지 해결 예정'],
    talk: [ { t: '이사 날짜가 바뀌어서 배송지를 바꾸고 싶어요.', me: true }, { by: '담당자', t: '제가 끝까지 맡겠습니다. 물류팀에 바로 확인하겠습니다.' },
            { by: '물류팀 확인', t: '출고 전이라 바꿀 수 있습니다.' }, { by: '담당자', t: '새 주소로 바꿨습니다. 토요일에 도착합니다.', ok: true } ],
    points: [ ['맡은 사람과 끝나는 시각', '문의를 남기면 화면 맨 위에 바로 나옵니다'], ['부서 확인도 한 대화 안에서', '담당자가 묻고 답을 가져옵니다'], ['바뀌면 이유부터', '담당자가 바뀔 때는 먼저 알려 드립니다'] ]
  },
  voice: { alt: '조명 하나 아래에 고객과 담당자가 나란히 서 있음' },   // 인용문은 HTML에 있음
  share: { rule: '빛의 폭 = 매출에서 구독이 차지하는 비중(세 해가 같은 눈금)', shrink: '폭을 줄인 비율', unit: '%', alt: '구독 비중의 추이와 목표',
    items: [   // 결론을 바꾸려면 key: 순번(0부터). 없으면 마지막
      { v: 9, l: '2023년' }, { v: 32, l: '2026년' }, { v: 50, l: '2028년 목표' } ] },
  money: { rule: '무대 바닥 전체 = ', unit: '억 원', alt: '2027년 투자 배분', key: 0,
    items: [ { nm: '구독 서비스', v: 280, d: ['구독 고객을 62만 명에서', '100만 명으로 늘립니다'] },
             { nm: '직영 물류', v: 210, d: ['다음 날 도착하는 주문을', '38%에서 80%로 늘립니다'] },
             { nm: '인력과 조직', v: 130, d: ['핵심 직무에서', '120명을 채용합니다'] } ] },
  plan: { rule: '빛의 폭 = 기간, 서 있는 사람 1명 = {n}개 팀', span: 12, tick: '월', unit: '개 팀', alt: '2027년 단계별 적용 팀 수',
    items: [ { from: 1, to: 3, n: 6, nm: '1월 4일 출시', d: '문의가 많은 팀부터' }, { from: 4, to: 7, n: 9, nm: '중간 점검', d: '7월 말 해결 시간 확인' },
             { from: 8, to: 12, n: 12, nm: '전체 적용', d: '12월 말 구독 비중 40% 확인(목표)' } ] },
  exit: { alt: '조명 하나가 고객과 담당자를 무대 끝까지 따라감' }
};

const X0 = 100, SPAN = 1400;
/* 그림에 스스로 쓰는 낱말. 바꾸려면 DATA.words에 같은 이름으로 적는다 */
const WORDS = { none: '자료 없음', except: '(빈 값 제외)', gap: '차이', span: '기간', seeTime: '{name}: 전체 {all} 가운데 {word} {wait}', comma: ', ', ...DATA.words };
const num = v => Number(v).toLocaleString('ko-KR', { maximumFractionDigits: 6 });   // 적은 소수는 반올림하지 않음
/* 값에 단위를 붙인다. 값이 없으면 단위 없이 "자료 없음"만 적는다. sumOf는 빈 값을 0으로 세지 않고 뺀 사실을 함께 적는다 */
const amt = (v, u) => v == null ? none : glue(num(v), u), holes = l => l.some(v => v == null), add = l => l.reduce((a, v) => a + (v || 0), 0);
const sumOf = (l, u) => l.every(v => v == null) || (holes(l) && !add(l)) ? none : glue(num(add(l)), u) + (holes(l) ? WORDS.except : '');
const cut = v => Math.round(v * 10) / 10;
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const say = (x, y, t, size, o = {}) => `<text x="${cut(x)}" y="${cut(y)}" font-size="${size}" font-weight="${o.w || 500}" text-anchor="${o.a || 'middle'}" class="${o.c || 'c-fg'}${o.c === 'c-key' ? ' t-key' : ''}">${esc(t)}</text>`;
/* 단위를 숫자에 붙인다. '$|M'처럼 |를 넣어 적으면 | 앞은 숫자 앞(부호 뒤)에, | 뒤는 숫자 뒤에 붙는다. 값과 단위 사이의 빈칸도 단위에 적는다. plain은 단위만 따로 적을 때 쓴다 */
const glue = (t, u) => { const [a, b] = String(u ?? '').split('|'); return b === undefined ? t + a : /\d/.test(t) ? String(t).replace(/^[+\-−]?/, s => s + a) + b : t; }, plain = u => String(u ?? '').replace('|', '');
/* 한자와 가나는 글자 크기만큼 넓고 빈칸 없이 이어진다. pieces는 줄을 나눌 토막과 토막을 잇는 글자를 돌려준다 */
const FULL = /[\u3000-\u9fff\uf900-\ufaff\uff00-\uff60]/, pieces = s => { s = String(s); if (!FULL.test(s) || /[가-힣]/.test(s) || !Intl.Segmenter) return [s.split(' '), ' ']; const L = []; for (const { segment: q } of new Intl.Segmenter(document.documentElement.lang || 'ja', { granularity: 'word' }).segment(s)) { const z = L[L.length - 1]; if (z && (/^[\s、。，．・：；！？）」』】〉》ー〜％%),.:;!?]/.test(q) || /[（「『【〈《(]$/.test(z) || (/[0-9][万亿億兆千百]?$/.test(z) && !/^[ぁ-んァ-ヶ]/.test(q)))) L[L.length - 1] += q; else L.push(q); } return [L, '']; };
const count = t => /[가-힣]/.test(t) ? t.length : Math.max(1, wide(t, 1) / .9);   // 글자 수. 한글이 없는 글은 폭으로 센다
const wide = (t, size) => [...String(t)].reduce((a, ch) => a + (/[MWmw]/.test(ch) ? .88 : /[ -~]/.test(ch) ? .56 : FULL.test(ch) ? 1 : .92), 0) * size;   // 글자 폭 어림

/* 조명 하나. x = 바닥에 닿은 빛의 왼쪽, w = 빛의 폭(값에 비례), top = 조명 높이, y = 바닥 높이 */
let seq = 0;
function lamp(x, w, top, y, o = {}) {
  const c = o.key ? 'key' : 'lit', id = 'b' + (++seq), cx = o.at == null ? x + w / 2 : o.at, r = Math.max(3, Math.min(20, w * .06 + 4)), a = o.dim || 1;
  const head = Math.min(24, Math.max(10, w * .12));
  return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="g-${c}" stop-opacity="${.5 * a}"/><stop offset="1" class="g-${c}" stop-opacity="${.13 * a}"/></linearGradient></defs>
  <path d="M${cut(cx - head / 2)} ${top}H${cut(cx + head / 2)}L${cut(x + w)} ${y}H${cut(x)}Z" fill="url(#${id})"/>
  <rect x="${cut(cx - head / 2 - 3)}" y="${top - 9}" width="${cut(head + 6)}" height="10" class="c-${c}" opacity="${a}"/>
  <ellipse cx="${cut(x + w / 2)}" cy="${y}" rx="${cut(w / 2)}" ry="${cut(r)}" class="c-${c}" opacity="${a}"/>`;
}
/* 사람: 채운 기둥은 담당자, 빈 기둥은 고객. y = 발이 닿는 높이 */
const person = (x, y, h, o = {}) => { const w = h * .34; return `<rect x="${cut(x - w / 2)}" y="${cut(y - h)}" width="${cut(w)}" height="${h}" rx="${cut(w / 2)}" class="${o.hollow ? 'l-' + (o.c || 'fg') : 'c-' + (o.c || 'fg')}" ${o.hollow ? `fill="${o.fill || 'none'}" stroke-width="3"` : ''}/>`; };
const floor = (y, x = X0, w = SPAN) => `<path d="M${x} ${y}H${x + w}M${x} ${y - 9}V${y + 9}M${x + w} ${y - 9}V${y + 9}" class="l-edge" fill="none" stroke-width="2"/>`;
/* 장마다 따로 그린다. 요소나 DATA가 없으면 건너뛰고, 한 장의 값이 잘못돼도 다른 장은 그린다 */
const put = (id, key, fn) => { const s = document.getElementById(id); if (!s || !DATA[key]) return; try { const r = fn(DATA[key]); s.innerHTML = r.svg; s.setAttribute('aria-label', r.alt); } catch (e) { console.warn(id, e); } };
/* 0 이하이거나 값이 없으면 불 꺼진 조명으로 그린다. 음수는 점선 바닥의 폭이 크기다 */
const unlit = (x, w, top, y) => `<rect x="${cut(x + w / 2 - 11)}" y="${top - 9}" width="22" height="10" fill="none" class="l-mute" stroke-width="2"/>` + (w > 4 ? `<ellipse cx="${cut(x + w / 2)}" cy="${y}" rx="${cut(w / 2)}" ry="${cut(Math.max(3, Math.min(20, w * .06 + 4)))}" fill="none" class="l-mute" stroke-width="2.5" stroke-dasharray="7 6"/>` : '');
const beam = (v, x, w, top, y, o) => v > 0 ? lamp(x, w, top, y, o) : unlit(x, v == null ? 0 : w, top, y);
const none = WORDS.none, hot = (d, n) => d.key == null ? n - 1 : d.key;
const ons = st => st.map(s => s.on), waits = st => st.map(s => s.wait), both = st => [...ons(st), ...waits(st)], total = st => add(both(st));

put('rig-open', 'open', d => ({ alt: d.alt, svg: lamp(420, 760, 9, 790) + person(772, 792, 74, { hollow: true, c: 'fg', fill: '#17171a' }) + person(828, 792, 74, { c: 'on' }) }));

/* 02 읽는 법: 폭이 다른 빛 셋을 같은 바닥에 비춤 */
put('rig-vow', 'vow', d => {
  const x = 940, w = 560; let s = say(x, 266, d.rule, 26, { a: 'start', w: 700 }) + say(x, 304, d.note, 21, { a: 'start', c: 'c-mute' });
  d.demo.forEach((v, i) => { const y = 432 + i * 146; s += floor(y, x, w) + beam(v, x, w * Math.min(100, Math.abs(v || 0)) / 100, y - 88, y, { key: false }) + say(x + 4, y + 48, amt(v, '%'), 24, { a: 'start', w: 700 }); });
  return { svg: s, alt: `${d.rule}. ${d.note}` };
});

/* 시간 바닥: 1시간 = SPAN ÷ 긴 쪽 합계. steps의 on은 빛, wait는 어둠 */
function timeRow(st, unit, top, y, o) {
  let x = X0, s = '', last = -1e3; const slot = SPAN / st.length;
  if (!total(st)) return st.map((p, i) => { const c = X0 + (i + .5) * slot; return unlit(c, 0, top, y) + (o.label ? say(c, y + 58, p.who, 20, { w: 700 }) + say(c, y + 90, none, 18, { c: 'c-mute' }) : ''); }).join('');   // 아는 시간이 하나도 없으면 꺼진 조명만 같은 간격으로 둠
  st.forEach(p => {
    const blank = p.on == null, w = (p.on || 0) * unit, z = st.length > 6 ? 18 : 23;
    if (w > 0) s += lamp(x, w, top, y, { key: o.key });
    if (blank) s += unlit(x, 0, top, y);
    s += o.people && !blank ? person(x + w / 2 - (w > 60 ? 15 : 12), y + 2, o.people, { hollow: true, fill: '#17171a' }) + person(x + w / 2 + (w > 60 ? 15 : 12), y + 2, o.people, { c: o.key ? 'on' : 'fg' }) : '';
    if (o.label) { const short = p.wait > 0 && p.wait * unit <= 96 ? `${o.idle} ${amt(p.wait, o.label)}` : p.wait == null ? `${o.idle} ${none}` : '', lx = Math.min(X0 + SPAN - 20, Math.max(x + w / 2, last + Math.max(wide(p.who, z), short && p.wait != null ? wide(short, 16) : 0, 70) + 8));   /* 좁아서 위에 못 적는 기다림은 이름 아래에 적는다 */ last = lx; s += say(lx, y + 58, p.who, z, { w: 700 }) + say(lx, y + 90, amt(p.on, o.label), blank ? 17 : Math.min(21, z), { c: 'c-mute' }) + (short ? say(lx, y + 114, short, 16, { c: 'c-mute' }) : ''); }
    x += w;
    if (p.wait > 0) { const g = p.wait * unit; if (o.people) s += person(x + g / 2, y + 2, o.people, { hollow: true, c: 'mute' }); if (o.label && g > 96) s += say(x + g / 2, y - o.people - 22, `${o.idle} ${amt(p.wait, o.label)}`, 21, { c: 'c-mute' }); x += g; }
  });
  return s;
}
put('rig-before', 'time', d => {
  const st = d.before.steps, t = total(st), k = SPAN / (t || 1);
  return { alt: WORDS.seeTime.replace('{name}', d.before.name).replace('{all}', sumOf(both(st), d.unit)).replace('{word}', d.sums[1]).replace('{wait}', sumOf(waits(st), d.unit)),
    svg: say(X0, 250, `${d.rule}${sumOf(both(st), d.unit)}`, 21, { a: 'start', c: 'c-mute' }) + person(1282, 254, 32, { hollow: true }) + say(1298, 250, d.who[0], 21, { a: 'start' }) + person(1392, 254, 32, {}) + say(1408, 250, d.who[1], 21, { a: 'start' }) + floor(640) + timeRow(st, k, 300, 640, { people: 76, label: d.unit, idle: d.idle })
      + say(X0, 792, `${d.sums[0]} ${sumOf(ons(st), d.unit)}`, 26, { a: 'start', w: 700 }) + say(X0 + SPAN, 792, `${d.sums[1]} ${sumOf(waits(st), d.unit)}`, 26, { a: 'end', w: 700, c: 'c-key' }) };
});
/* 05 같은 눈금의 두 무대. 아래 무대는 조명 하나가 레일을 따라 움직이며 지나간 자리를 모두 비춤 */
put('rig-after', 'time', d => {
  const a = d.before.steps, b = d.after.steps, ta = total(a), tb = total(b), k = SPAN / (Math.max(ta, tb) || 1), sa = sumOf(both(a), d.unit), sb = sumOf(both(b), d.unit), open = holes([...both(a), ...both(b)]), x1 = X0 + tb * k;
  const head = (y, r, t, c) => say(X0, y, `${r.name}  ${t}`, 30, { a: 'start', w: 700, c }) + say(X0 + wide(`${r.name}  ${t}`, 30) + 22, y, r.when, 21, { a: 'start', c: 'c-mute' });
  let s = head(254, d.before, sa) + floor(442) + timeRow(a, k, 296, 442, { people: 50 });
  s += head(540, d.after, sb, 'c-key') + floor(748);
  const w = tb * k, n = 5, one = Math.min(150, w);
  if (b.length > 1 || !tb) s += timeRow(b, k, 592, 748, { people: 50, key: true });   // 담당자가 여럿이면 지나간 자리 대신 조명을 따로 켬
  else for (let i = 0; i < n; i++) { const x = X0 + (w - one) * i / (n - 1); s += lamp(x, one, 592, 748, { key: true, dim: i === n - 1 ? 1 : .34 }); }
  if (b.length === 1 && tb) s += `<path d="M${X0 + one / 2} 587H${cut(x1 - one / 2)}" class="l-key" stroke-width="2.5" stroke-dasharray="3 7"/><rect x="${X0}" y="744" width="${cut(w)}" height="8" class="c-key"/>`;
  if (b.length === 1 && tb) s += person(x1 - one / 2 - 15, 750, 58, { hollow: true, fill: '#17171a' }) + person(x1 - one / 2 + 15, 750, 58, { c: 'on' });
  if (tb) s += say(X0, 794, d.tail || '', 22, { a: 'start', w: 600 });
  const gap = open ? 0 : +(ta - tb).toFixed(6);   // 빈 시간이 있으면 차이를 말하지 않음
  const word = open ? `${WORDS.gap} ${none}` : gap > 0 ? d.save[0] : gap < 0 ? d.save[1] : d.save[2];
  if (SPAN - w > 520) s += say(X0 + SPAN, 568, word, 28, { a: 'end', w: 600 }) + (gap ? say(X0 + SPAN, 700, glue(num(Math.abs(gap)), d.unit), 124, { a: 'end', w: 300, c: 'c-key' }) : '');
  else s += say(X0 + SPAN, 540, gap ? `${word} ${glue(num(Math.abs(gap)), d.unit)}` : word, 26, { a: 'end', w: 700, c: 'c-key' });
  const f = document.getElementById('after-foot'); if (f) f.textContent = d.foot;
  return { svg: s, alt: `${d.before.name} ${sa}${WORDS.comma}${d.after.name} ${sb}` };
});

/* 04 제품: 사진이 있으면 사진, 없으면 대화 화면 */
(() => {
  const d = DATA.product, box = document.getElementById('shot'), li = document.getElementById('feat'); if (!d || !box) return;
  box.setAttribute('role', 'img'); box.setAttribute('aria-label', d.alt);
  box.innerHTML = d.photo ? `<img src="${esc(d.photo)}" alt="">` : `<div class="phone"><div class="scr"><div class="bar"><p>${esc(d.top[0])}</p><b>${esc(d.top[1])}</b><p>${esc(d.top[2])}</p></div><div class="talk">${d.talk.map(m => `<p class="${m.me ? 'me' : m.ok ? 'ok' : ''}">${m.by ? `<small>${esc(m.by)}</small>` : ''}${esc(m.t)}</p>`).join('')}</div></div></div>`;
  if (li) li.innerHTML = d.points.map(p => `<li><b>${esc(p[0])}</b><span>${esc(p[1])}</span></li>`).join('');
})();

/* 06 고객의 말: 조명 하나 아래 두 사람. 표지처럼 이 장의 빛은 폭에 뜻이 없다 */
put('rig-voice', 'voice', d => ({ alt: d.alt, svg: lamp(100, 460, 236, 720) + person(278, 724, 190, { hollow: true, fill: '#17171a' }) + person(382, 724, 190, { c: 'on' }) }));

/* 07 추이와 목표: 해마다 조명 하나. 폭의 합이 바닥을 넘으면 모두 같은 비율로 줄이고 눈금 문장에 배율을 적음 */
put('rig-share', 'share', d => {
  const it = d.items, mag = p => Math.abs(p.v || 0), n = it.length, key = hot(d, n), least = Math.min(6.6, 80 / n), need = k => it.reduce((a, p) => a + Math.max(least, mag(p) * k), 0);
  let k = 1; while (need(k) + 2 * (n - 1) > 100 && k > .001) k *= .98;
  const gap = n > 1 ? Math.min(12, (100 - need(k)) / (n - 1)) : 0;
  let x = X0, s = say(X0, 250, d.rule + (k < 1 ? ` · ${d.shrink} ${Math.round(k * 100)}%` : ''), 21, { a: 'start', c: 'c-mute' }) + floor(680);
  it.forEach((p, i) => { const w = mag(p) * k * SPAN / 100, room = Math.max(least * SPAN / 100, w); x += (room - w) / 2; const on = i === key, z = p.v == null ? 22 : on ? Math.min(96, Math.max(40, w * .3)) : Math.min(60, Math.max(28, w * .44));
    s += beam(p.v, x, Math.max(3, w), 300, 680, { key: on, dim: on ? 1 : .8 }) + say(x + w / 2, 640, p.v == null ? none : glue(num(p.v), d.unit), z, { w: on ? 700 : 600, c: on ? 'c-key' : 'c-fg' }) + say(x + w / 2, 744, p.l, n > 6 ? 19 : 24, { w: on ? 700 : 500, c: on ? 'c-fg' : 'c-mute' }); x += w + (room - w) / 2 + gap * SPAN / 100; });
  return { svg: s, alt: `${d.alt}: ${it.map(p => p.l + ' ' + amt(p.v, d.unit)).join(WORDS.comma)}` };
});

/* 08 배분: 바닥 전체를 값의 크기 비율로 나눔. 항목이 5개 이상이면 이름을 같은 간격으로 늘어놓고 가는 선으로 잇는다. 음수가 섞이면 비중 대신 금액을 크게 적음 */
put('rig-money', 'money', d => {
  const it = d.items, n = it.length, mag = p => Math.abs(p.v || 0), sum = it.reduce((a, p) => a + mag(p), 0) || 1, mixed = it.some(p => p.v == null || p.v < 0), many = n > 4 || it.some(p => mag(p) / sum * SPAN < 110), slot = SPAN / n, key = d.key == null ? 0 : d.key, y = many ? 520 : 566;
  let x = X0, s = say(X0, 250, `${d.rule}${sumOf(it.map(p => p.v == null ? null : mag(p)), d.unit)}`, 21, { a: 'start', c: 'c-mute' }) + floor(y);
  it.forEach((p, i) => { const w = mag(p) / sum * SPAN, on = i === key, c = x + w / 2, lx = many ? X0 + slot * (i + .5) : c, amt = p.v == null ? none : glue(num(p.v), d.unit), big = mixed ? amt : Math.round(mag(p) / sum * 100) + '%', z = Math.min(92, w / big.length * .92);
    s += beam(p.v, x + 4, Math.max(4, w - 8), 296, y, { key: on, dim: on ? 1 : .7 }); if (z >= 22) s += say(c, y - 50, big, cut(z), { w: on ? 700 : 500, c: on ? 'c-key' : 'c-fg' });
    if (many) { const q = Math.min(24, slot / (count(p.nm) * .95)); s += (p.v == null ? '' : `<path d="M${cut(c)} ${y + 24}L${cut(lx)} ${y + 84}" class="l-mute" stroke-width="1.5"/>`) + say(lx, y + 118, p.nm, cut(Math.max(16, q)), { w: 700, c: on ? 'c-key' : 'c-fg' }) + say(lx, y + 150, amt, 19, { c: 'c-mute' }) + (mixed ? '' : say(lx, y + 178, big, 19, { w: 600 })); if (n < 5) (p.d || []).forEach((t, j) => s += say(lx, y + 216 + j * 30, t, 20)); }
    else { s += say(c, y + 68, p.nm, cut(Math.min(30, Math.max(18, w / 6))), { w: 700 }) + say(c, y + 104, amt, 23, { c: 'c-mute' }); (p.d || []).forEach((t, j) => s += say(c, y + 156 + j * 32, t, w > 230 ? 22 : 18, { w: 500 })); }
    x += w; });
  return { svg: s, alt: `${d.alt}: ${it.map(p => `${p.nm} ${amt(p.v, d.unit)}`).join(WORDS.comma)}` };
});

/* 09 일정: 바닥 = span개월. 빛의 폭 = 기간, 빛 안에 선 사람 수 = 참여 팀 */
put('rig-plan', 'plan', d => {
  const lost = d.items.filter(p => p.from == null || p.to == null), span = d.span || Math.max(1, ...d.items.map(p => p.to || 0)), u = SPAN / span, y = 590, n = d.items.length, key = hot(d, n), one = Math.max(1, Math.ceil(Math.max(...d.items.map(p => p.n || 0)) / 18)); let s = say(X0, 250, d.rule.replace('{n}', one), 21, { a: 'start', c: 'c-mute' }) + floor(y);
  for (let m = 1; m <= span; m++) s += say(X0 + (m - .5) * u, y + 48, d.ticks ? d.ticks[m - 1] ?? '' : m + d.tick, 21, { c: 'c-mute' });
  d.items.forEach((p, i) => { if (lost.includes(p)) return; const x = X0 + (p.from - 1) * u, w = (p.to - p.from + 1) * u, c = x + w / 2, last = i === key, full = p.n > 0 ? p.n / one : 0, cnt = Math.ceil(full - 1e-6), per = Math.max(1, Math.min(6, cnt, Math.floor((w - 24) / 22))), rows = Math.ceil(cnt / per), g = Math.min(44, (w - 40) / per), lift = Math.min(60, 200 / Math.max(1, rows));
    s += lamp(x + 4, w - 8, 296, y, { key: last, dim: last ? 1 : .7 });
    for (let q = 0; q < cnt; q++) { const r = Math.floor(q / per), inRow = Math.min(per, cnt - r * per); const part = Math.min(1, full - q), px = c + (q % per - (inRow - 1) / 2) * g, py = y + 2 - r * lift; s += part > .99 ? person(px, py, lift - 10, {}) : person(px, py, lift - 10, { hollow: true }) + `<clipPath id="part-${i}"><rect x="${cut(px - lift)}" y="${cut(py - (lift - 10) * part)}" width="${cut(lift * 2)}" height="${cut(lift * part)}"/></clipPath><g clip-path="url(#part-${i})">${person(px, py, lift - 10, {})}</g>`; }   /* 소수는 한 사람을 그 몫만큼만 채운다 */
    s += say(c, y + 2 - rows * lift - 22, amt(p.n, d.unit), p.n == null ? 22 : 32, { w: 700, c: last ? 'c-key' : 'c-fg' });
    s += say(c, y + 116, p.nm, cut(Math.min(28, Math.max(17, w / count(p.nm)))), { w: 700 }) + say(c, y + 154, p.d, cut(Math.min(22, Math.max(15, w / count(p.d || ' ') * 1.15))), { c: 'c-mute' }); });
  if (lost.length) s += say(X0, y + 206, `${WORDS.span} ${none}: ${lost.map(p => `${p.nm} ${amt(p.n, d.unit)}`).join(WORDS.comma)}`, 21, { a: 'start', c: 'c-mute' });
  return { svg: s, alt: `${d.alt}: ${d.items.map(p => `${lost.includes(p) ? `${WORDS.span} ${none}` : `${p.from}~${p.to}${d.tick}`} ${amt(p.n, d.unit)}`).join(WORDS.comma)}` };
});

put('rig-exit', 'exit', d => {
  let s = floor(772); [0, 1, 2, 3].forEach(i => s += lamp(100 + i * 270, 270, 9, 772, { dim: .1 + i * .05 }));
  return { alt: d.alt, svg: s + lamp(1180, 320, 9, 772, { key: true }) + person(1318, 774, 78, { hollow: true, fill: '#17171a' }) + person(1364, 774, 78, { c: 'on' }) };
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


