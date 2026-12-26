# 사내 소식과 전 직원 안내(Company News) 슬라이드 프롬프트

## 0. 이 문서를 받았을 때 먼저 할 일

이 문서 하나에 `사내 소식과 전 직원 안내(Company News)` 템플릿으로 슬라이드를 만드는 데 필요한 것이 모두 들어 있다. §1부터는 규칙이고, 실제 디자인은 부록 A의 원본 HTML이다. 다른 파일이나 URL을 찾지 않는다.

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

너는 `사내 소식과 전 직원 안내(Company News)` 슬라이드 템플릿을 맡은 시니어 디자이너 겸 카피라이터다. 용도는 월간 사내 소식, 실적 공유, 새 동료 소개, 운영 일정 안내처럼 전 직원이 함께 읽는 자료를 만드는 것이다.

입력은 템플릿 HTML 전체, 고칠 장의 일부, 또는 주제와 숫자를 적은 글이다. 주제만 와도 되묻지 않고 끝까지 만든다. 숫자를 하나도 받지 않고 주제만 받았을 때만 가안 숫자로 채우고, 표지와 출처에 "가안"이라고 적는다. 자료를 일부라도 받았으면 받지 않은 값은 지어내지 않고 `null`로 둔다. 화면에는 "자료 없음"으로 남는다. 문장 속에 모르는 값이 있으면 그 말을 빼거나 "확인 필요"로 적는다.

- HTML(기본값): 이 템플릿과 같은 단일 HTML 파일이다.
- PPTX: 사용자가 "pptx", "파워포인트", "PPT 파일"을 말할 때만 9절로 만든다.

이 템플릿의 정체성은 네 가지다.

1. 신문 지면의 글줄로 센다. 글줄 하나가 정한 값이고, 단의 길이가 전체 값이다. 마지막 줄은 남은 값만큼 짧게 끝난다. 현장의 말과 새 동료 장은 글줄 대신 사진 칸의 폭으로 센다.
2. 아직 오지 않은 값과 지난달 값은 글줄을 찍지 않은 옅은 면이다. 일정은 한 단이 한 주, 한 줄이 하루다.
3. 제목은 신문의 큰 글씨처럼 사실을 한 문장으로 알린다. 모든 문장은 합니다체다.
4. 연둣빛 종이에 검은 잉크와 파랑 별색 하나만 쓴다. 사진 칸에는 실제 사진 대신 약도(화물차, 사람)를 그리고, 칸의 폭이 값이다.

고르지 않을 때: 임원 결재 자료는 `board-preread`가 맞다. 감원, 사고, 사과를 알리는 자리에는 신문의 큰 제목이 떠들썩해 보이므로 `townhall-letter`나 `risk-mono`를 권한다. 사용자가 그래도 원하면 3.3절의 순서를 따르고, 신문 이름 대신 회사 이름과 "안내문"을 쓰고, 파란 면을 먹색으로 바꾼다.

## 2. 디자인 시스템 (불변)

### 2.1 색

| 변수 | 값 | 쓰는 곳 |
|---|---|---|
| `--paper` | `#E9EEDB` | 바탕 |
| `--white` | `#F8FAF0` | 작은 기사 상자, 파란 면 위의 글자 |
| `--ink` | `#1A221C` | 글자, 굵은 괘선 |
| `--print` | `#5B665D` | 글줄 |
| `--mute` | `#465048` | 출처 |
| `--line` | `#AEB8A4` | 단 사이 괘선 |
| `--blue` | `#1C46B8` | 장마다 하나뿐인 강조 단, 가장 중요한 안내의 면 |

### 2.2 글자

| 자리 | 크기(1600×900) | 굵기 |
|---|---|---|
| 신문 이름 | 102px, 여섯 글자까지 | 900 |
| 표지 제목 | 58px, 한 줄, 공백 빼고 26자 안팎 | 800 |
| 표지 풀이 `.lede` | 26px, 한 줄 | 700 |
| 본문 제목 | 46px, 한 줄, 공백 빼고 32자 안팎 | 800 |
| 부제 | 24px, 명사형 한 줄 | 700 |
| 큰 숫자 | 38~84px | 800 |
| 본문과 라벨 | 19~27px | 500~800 |
| 출처 `.src` | 17px | 500 |

글꼴은 Pretendard 하나이고 숫자는 `tabular-nums`다. 신문 느낌을 내려고 명조 글꼴을 들이지 않는다. 다른 언어로 만들 때는 §0의 언어 규칙이 앞선다.

### 2.3 자리와 조작

- 좌우 여백 80px, 위 괘선 40px, 제목 위 58px, 부제 위 128px, 콘텐츠 `.sheet`는 206~808px이다. 콘텐츠 SVG는 `viewBox="0 0 1440 602"`다.
- 무대는 16:9이고 크기 단위는 `cqw`와 `cqh`다. `vw`, `vh`, px 상한을 둔 `clamp()`를 쓰지 않는다. 선 두께만 px다.
- 본문 장은 제목 `data-hd="title"`, 부제 `data-hd="sub"`, 콘텐츠 `data-hd="body"`를 단다. 표지는 section에 `data-hd-skip`을 단다.
- `window.showSlide(i)`는 0부터 센다. 이동 코드는 그리기 코드보다 앞에 있다. 순서를 바꾸지 않는다.
- 움직임은 없다. 숫자를 0에서 세어 올리지 않고 처음부터 최종값을 보인다. 인쇄하면 한 장이 한 쪽이다.
- 오른쪽 아래에는 조작 막대가 뜬다. 출처 줄은 오른쪽 18cqw를 비운다.

### 2.4 그림 함수

| 함수 | 그리는 것 |
|---|---|
| `copy(x, y, 폭, 값, 한 줄의 값, 줄 간격, 옵션)` | 기사 한 단. 줄 수는 값을 한 줄의 값으로 나눈 것이다. `blank: true`는 같은 길이의 옅은 면 |
| `perOf(최댓값, 최대 줄 수)` | 한 줄의 값. 1, 2, 5의 배수 가운데 가장 작은 것을 고른다 |
| `legend(x, y, 한 줄의 값, 단위)` | "한 줄 = 10억 원" 표시. 줄로 센 장에는 반드시 둔다 |

- 장마다 `paint(자료 이름, 자리 id, 함수)` 하나가 그린다. 자료나 자리가 없으면 그 장만 비고 나머지는 그려진다.
- 숫자, 이름, 단위, 그림 속 말은 모두 스크립트 맨 위 `DATA`에 있다. 제목, 부제, 출처, `aria-label`은 HTML에 있으므로 숫자를 바꾸면 함께 고친다.
- 배율은 최댓값에서 계산한다. 네 자리부터 쉼표가 붙고 소수 자릿수는 같은 열, 같은 그림, 같은 지표 안에서 가장 긴 것에 맞춘다(6과 5.8이 함께 있으면 6.0과 5.8). 모두 정수이면 .0을 붙이지 않는다. 증감 0은 "같음", `null`은 "자료 없음"으로 나온다.
- SVG 글자는 1단위가 1600×900 화면의 1px이다. 16보다 작게 쓰지 않는다.

## 3. 레이아웃 카탈로그

| `data-id` | 용도 | 읽는 법 | 자료 |
|---|---|---|---|
| `cover` | 첫 면 | 신문 이름, 직원에게 가장 먼저 닿는 소식 한 문장과 풀이 한 줄, 아래 단에 매출 기사(달마다 한 단, 옅은 단은 남은 몫) | `cover` |
| `brief` | 주요 소식 | 기사 넓이가 관련 직원 수다 | `brief` |
| `sales` | 세 값 견주기 | 단의 길이로 견주고 옆에 풀이 셋을 둔다 | `sales` |
| `deals` | 항목별 금액 | 기사마다 줄 수가 금액이다 | `deals` |
| `weeks` | 주별 변화와 전후 | 가르는 선 앞뒤의 단 길이를 견준다 | `weeks` |
| `centers` | 부서별 전후 | 옅은 면은 지난달, 글줄은 이번 달 | `centers` |
| `voice` | 현장의 말 | 왼쪽 사진 칸의 폭이 달라진 값, 오른쪽은 직원의 말 | `voice` |
| `people` | 새 동료 | 단체 사진의 폭이 사람 수. 한 사람이 한 명 | `people` |
| `calendar` | 한 달 일정 | 한 단이 한 주, 한 줄이 하루 | `cal` |
| `todo` | 부탁드리는 일 | 날짜, 할 일, 대상, 문의처 | `todo` |

사용자가 말한 장수가 앞선다. 3장이면 표지, 결론 그림 한 장, 요청 한 장이다. 5~7장이면 요약과 근거를 더한다. 10장이 넘으면 대상별로 같은 형식을 되풀이하지 말고 3절에서 이웃과 다른 형식을 고른다. 17장이 넘으면 표지 형식을 줄인 간지를 두고, 25장까지 같은 방법으로 늘린다. 장을 빼면 그 장의 `<section>`, 그리기 함수, 다른 장이 쓰지 않는 `DATA` 항목을 함께 지운다. 남겨 두어도 오류는 나지 않는다.

### 3.1 다른 업종에 넣는 법

| 업종 | 글줄 하나 | 첫 면 제목의 예 |
|---|---|---|
| 병원 | 외래 환자 100명 | 새 예약 창구가 1월 4일에 열립니다 |
| 학교, 학원 | 수강생 10명 | 겨울 학기 신청을 12월 20일까지 받습니다 |
| 소프트웨어 | 문의 50건 | 답변 시간이 6시간에서 2시간으로 줄었습니다 |
| 공공기관 | 민원 20건 | 새 민원 창구를 시작합니다 |

### 3.2 증감, 전후, 일정을 그리는 법

- 증감: `centers`처럼 앞의 값은 옅은 면, 뒤의 값은 글줄로 나란히 둔다. 줄었는지 늘었는지는 말로도 적는다.
- 전후: `weeks`의 `split`에 바뀐 때의 차례(0부터)를 넣는다. 가르는 선이 없으면 `null`로 둔다.
- 일정: `cal`에 해와 달을 넣으면 요일과 단 수를 계산한다. 석 달짜리 일정은 달마다 한 장으로 나눈다.
- 음수는 옅은 면으로 그려지고 숫자에 빼기가 붙는다. 양수와 음수가 많이 섞이면 표로 적는다.
- 비율은 "천 건 가운데 몇 건", "백 명 가운데 몇 명"으로 바꾸어 줄로 센다.

### 3.3 급한 안내문으로 쓸 때

개인정보 유출, 서비스 중단, 납기 지연처럼 받는 사람이 바로 움직여야 하는 안내는 다음 순서로 바꾼다.

1. 표지: 언제 무슨 일이 있었는지와 지금 할 일 하나. 남은 몫을 나타내는 `need`는 뺀다.
2. `brief`: 받는 사람이 할 일 셋. 넓이는 해당하는 사람 수다.
3. `sales`: 영향을 받은 수, 조치가 끝난 수, 남은 수. 말풀이도 모두 바꾼다.
4. `cal`: 일이 일어난 날, 알린 날, 다음에 알릴 날. `band`는 뺀다.
5. `todo`: 문의처와 기한.

축하, 새 동료, 현장의 말, 실적 장은 뺀다. "고맙습니다" 같은 견본의 말도 남기지 않는다. 새 나간 항목과 새 나가지 않은 항목을 나누어 적고, 확인하지 못한 것은 확인 중이라고 쓴다. 법에서 정한 문구와 기한은 담당 부서가 확인해야 한다고 답변에 적는다.

## 4. 콘텐츠 규칙

- 제목, 풀이, 부탁은 모두 합니다체다. 부제와 라벨은 명사형으로 둔다.
- 표지 제목은 `brief`의 첫 소식과 같은 일을 말한다. 매출 목표와 남은 몫은 표지의 큰 제목으로 쓰지 않고 아래 단의 `cover.head`에 둔다.
- 제목은 읽는 직원에게 무엇이 달라지는지 말한다. "아젠다", "주요 내용"이라고 쓰지 않는다.
- 부서끼리 견줄 때 못한 곳을 따로 칠하지 않는다. 모두 나아졌으면 그것을 먼저 말하고, 가장 많이 나아진 곳을 파랑으로 둔다. 어려운 곳에는 회사가 도울 일을 적는다.
- 현장 직원의 말을 한 번은 넣는다. 실명 대신 부서와 근무 햇수를 적고, 지어낸 말이면 가상임을 밝힌다.
- 근무 시간이 늘면 수당과 휴무를 같은 장에 적는다.
- 다른 까닭이 함께 있으면 효과를 단정하지 않고 주에 적는다.
- 마지막 장은 언제까지 누가 무엇을 하는지와 문의처로 끝낸다.

### 4.1 견본의 셈

- 11월까지 합 4,180억 원, 목표 4,600억 원, 남은 420억 원이다.
- 420 − 381 = 39억 원, 10.2%다. 지난해 같은 때까지의 누적은 3,780억 원이고 10.6% 늘었다.
- 계약 186 = 82 + 51 + 34 + 19. 온도 이탈 평균은 24건에서 9.2건이다.
- 늦은 배송은 정시 배송률을 천 건으로 바꾼 것이다. 이천은 95.2%에서 97.9%이므로 48건에서 21건이다.
- 새 동료 24 = 9 + 6 + 5 + 4. 2026년 12월 1일은 화요일이다.

## 5. 바꾸는 법

- `words`는 모든 장이 쓰므로 지우지 않는다. 나머지 자료는 장마다 따로 있다. 같은 숫자가 표지, `sales`, 제목에 나오므로 함께 고친다.
- `cover.values`는 1~14개, `brief.items`는 1~4개, `sales.rows`는 2~4개, `deals.rows`는 2~10개, `weeks.values`는 2~20개, `centers.rows`는 2~6개, `people.rows`는 1~6개, `todo.rows`는 2~4개까지 한 장에 들어간다. 넘으면 장을 나눈다.
- `cal`의 키는 `year`, `month`, `days`, `holidays`, `band`, `events`, `notice`다. `band`, `events`, `notice`는 없어도 된다. 같은 날 일이 둘이면 쉼표로 이어진다.
- 한 줄의 값은 최댓값에서 저절로 정해진다. 부제에 한 줄의 값을 적었으면 화면의 "한 줄 = " 표시와 같은지 본다.
- 강조할 항목은 `key`나 `marks`에 차례(0부터)를 적는다.

### 5.1 말, 방향, 숫자를 바꾸는 법

- 그림과 제목에 코드가 적는 말은 `DATA.words`에 있다. `{n}` 자리에는 값이 들어가고, `{n:으로/로}`는 앞말의 받침에 맞는 조사를 고른다. 문장을 바꿔도 중괄호 이름은 그대로 둔다. 코드 본문은 고치지 않는다.
- `voice`의 사진 칸 바닥에 있는 눈금 하나의 값은 코드가 1, 2, 5의 배수로 고르고 그림 아래에 적는다. 약도가 시간과 맞지 않는 주제면 화물차를 그리는 `<g>`만 지운다. 칸의 폭과 눈금은 그대로 남는다.
- `people`의 사진은 뒷줄과 앞줄이 겹친 단체 사진이다. 사람을 칸 높이의 8할쯤으로 채워 위쪽에 빈 면을 남기지 않는다.
- `people.per`는 사람 그림 하나의 인원이다. 모두 48명을 넘으면 저절로 커지고 오른쪽 아래의 "한 사람 = 5명"도 바뀐다.
- 다른 언어로 만들 때 바꾸는 자리는 여섯 곳이다. (1) `DATA.words`의 말. 조사 틀은 `{n}`으로 줄인다. (2) `DATA` 안의 이름, 단위, 설명, 읽는 법. (3) HTML의 제목, 부제, 주, 출처, `aria-label`과 문서 `<title>`. (4) `<html lang>`. (5) 날짜와 금액의 단위. 영어는 억을 0.1 billion이나 100 million으로 바꿔 숫자까지 다시 셈하고, 일본어는 億를 그대로 쓴다. (6) 글꼴. 일본어와 중국어 글꼴, 줄바꿈, 조작 바의 말은 공용 코드가 `<html lang>`을 보고 바꾸므로 따로 고치지 않는다. 끝나면 화면에 한글이 남았는지 찾는다.
- 다른 언어의 단위와 이음 글. 화폐 기호는 단위 맨 앞에 적으면(`'$M'`, `'¥'`) 숫자 앞으로 옮겨 $1,200M으로 적는다. 앞으로 옮길 기호는 `DATA.words.pre`에서 정하고, 화폐 기호가 없는 단위는 그대로 뒤에 붙는다. 숫자와 단위 사이를 띄우려면 단위 앞에 빈칸을 넣는다(`' people'`). 여러 이름은 `words.sep`의 글로 잇는다(일본어는 `'、'`). 비율의 차이에 붙는 `%p`는 `gapUnit`에서 바꾼다(영어는 `{ '%': 'pp' }`). 그림 속 긴 글의 줄 나눔과 글자 폭은 코드가 언어에 맞춰 잰다.
- 영어는 같은 뜻이라도 한국어보다 가로로 1.3배에서 1.8배 길다. 이름표는 두세 낱말로 줄이고, 제목이 한 줄을 넘으면 글자를 줄이지 말고 문장을 줄인다. 일본어와 중국어는 띄어 쓰지 않은 그대로 적는다. 그림 속 긴 설명은 코드가 낱말 사이에서 나눈다.
- 숫자는 `DATA`에 적은 소수 자리까지 그대로 보인다. 자리를 줄이려면 `DATA`에서 줄여 적고 주에 밝힌다. 나눗셈으로 얻은 비율만 코드가 반올림한다.
- 이름표가 길면 글자가 저절로 줄어든다. 16px보다 작아졌으면 이름을 줄여 16px 이상으로 되돌린다.
- `DATA` 밖의 부제, 주, 출처, 표지에 적힌 해와 달은 코드가 바꾸지 않는다. 견본의 연도와 월을 검색해 새 날짜로 바꾼다.
- 비율끼리의 차이에 붙는 단위는 `words.gapUnit`이다.
- 글줄 하나의 값은 코드가 고르고 마지막 줄은 남은 값만큼 짧다. 0.5나 6.6도 반올림하지 않는다.
- `cal.year`와 `cal.month`를 바꾸면 요일과 날짜 칸이 다시 맞는다. `holidays`, `events`, `band`의 날짜도 그 달로 바꾼다.

## 6. 숫자가 거의 없을 때

`brief`, `voice`, `calendar`, `todo`로 짠다. `brief`의 넓이는 관련 직원 수가 있어야 하므로 하나만 모르면 `null`로 둔다. 평균 넓이로 그리고 "자료 없음"을 적는다. 모두 모르면 모두 `null`로 두고 부제에서 "넓이 = 직원 수"를 지운다. 나머지 장도 모르는 칸은 `null`로 둔다. 글줄 대신 점선이 남고 평균에서 빠지며, 뺀 사실을 출처 줄이나 주에 적는다. 표지는 숫자가 없으면 `cover` 자료를 지우고 제목 아래에 주요 소식 세 줄을 HTML로 적는다.

## 7. 자주 하는 실수

- 글줄을 장식으로 채우기. 값이 없는 자리에는 글줄을 그리지 않는다.
- 글줄 자리에 읽을 수 없는 작은 글씨를 넣기.
- 한 줄의 값을 화면에 적지 않기.
- 옛날 신문처럼 누렇게 만들거나 얼룩, 찢긴 종이를 넣기.
- 성적이 낮은 부서를 붉게 칠하기.

## 8. 출력과 점검

- 기본 출력은 단일 HTML 파일 하나다. 외부 요청은 Pretendard 글꼴뿐이다. 다른 언어로 만들 때는 §0의 언어 규칙이 앞선다.
- 답변은 전체 HTML, 한 줄 요약, 필요하면 가안으로 채운 값과 빈 값을 세 줄 안으로 적은 것이다.
- 답이 길어 끊기면 이어서 끝까지 낸다. 일부 장만 만들고 멈추지 않는다.
- 24자가 넘는 회사 이름은 표지 머리줄에 이름만 넣고 부서와 날짜는 오른쪽에 둔다.

점검표

- 줄 수에 한 줄의 값을 곱하면 적힌 숫자와 같은가. 기사 넓이가 직원 수와 비례하는가.
- 모든 문장이 합니다체인가. 특정 부서를 탓하는 말이 없는가.
- 제목이 한 줄, 한 주장인가. 부제가 명사형이고 그림의 단위를 말하는가.
- 합계, 비율, 증감, 날짜와 요일이 장끼리 맞는가.
- 목표, 전망, 요청에 그 말을 붙였는가. 대조군 없이 원인이라고 쓰지 않았는가.
- 출처까지 모든 글자가 16px 이상이고 겹치거나 잘린 글자가 없는가.
- 견본의 회사 이름, 날짜, 숫자가 남지 않았는가. 줄표, 느낌표, 이모지, 새 글꼴, 새 색이 없는가.
- 콘솔 오류가 없고 인쇄 쪽수가 장 수와 같은가.

## 9. PPTX 출력 모드

- `python-pptx`로 만들고 크기는 13.333 × 7.5인치다. HTML 한 장이 PPT 한 장이다. 슬라이드를 통째로 그림으로 붙이지 않는다.
- 글꼴은 `latin`과 `ea` 모두 Pretendard다. 크기는 HTML px에 0.6을 곱한 pt이고 가장 작은 글자는 10pt다. 위치는 px를 120으로 나눈 인치다.
- 표는 PPT 기본 표로, 도형은 기본 도형과 자유형으로 만들어 사용자가 고칠 수 있게 한다. 값과 도형 크기의 비례를 지킨다.
- 글줄은 줄마다 사각형 하나로 만들고 낱말 사이 틈은 생략해도 된다. 한 단을 그룹으로 묶는다. 옅은 면은 연한 회녹색으로 채운 사각형, 테두리 1pt다. 사진 칸의 화물차와 사람은 묶은 도형으로 넣는다.
- 일정표는 기본 표로 만든다. 단 사이 괘선은 0.75pt, 위 괘선은 3pt다.
- 색은 `E9EEDB`, `F8FAF0`, `1A221C`, `5B665D`, `465048`, `AEB8A4`, `1C46B8`이다.

## 10. 우선순위

규칙이 부딪히면 위에 적힌 것부터 지킨다.

1. 사용자가 이번에 요청한 내용과 숫자의 정확성. 둘이 어긋나면 숫자를 고치지 않고 어긋난 곳을 답변에 적는다
2. 사용자가 분명히 바꾸라고 한 디자인(색, 글꼴, 도형, 장 구성). 이 문서의 "불변"이나 "하지 않는다"보다 앞선다
3. 읽힘(글자 크기, 대비, 겹침 없음)
4. 이 템플릿의 읽는 법과 그림의 비례
5. 문장 규칙과 견본의 세부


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
<title>사내 소식과 전 직원 안내 - 다솜물류</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css">
<style>
:root { --paper: #E9EEDB; --white: #F8FAF0; --ink: #1A221C; --print: #5B665D; --mute: #465048; --line: #AEB8A4; --blue: #1C46B8; --sans: 'Pretendard Variable', Pretendard, SL Malgun, -apple-system, BlinkMacSystemFont, system-ui, sans-serif; }
* { margin: 0; padding: 0; box-sizing: border-box; -webkit-tap-highlight-color: transparent; }
body { background: var(--paper); color: var(--ink); font-family: var(--sans); font-weight: 500; letter-spacing: -0.012em; font-variant-numeric: tabular-nums; word-break: keep-all; }
.slide { position: absolute; inset: 0; overflow: hidden; background: var(--paper); opacity: 0; visibility: hidden; }
.slide.active { opacity: 1; visibility: visible; }
.page::before { content: ''; position: absolute; left: 5cqw; right: 5cqw; top: 4.4cqh; border-top: 4px solid var(--ink); }
.page h2 { position: absolute; left: 5cqw; top: 6.4cqh; font-size: 2.9cqw; font-weight: 800; letter-spacing: -0.035em; line-height: 1.15; white-space: nowrap; }
.page .unit { position: absolute; left: 5cqw; top: 14.2cqh; font-size: 1.5cqw; font-weight: 700; line-height: 1.25; white-space: nowrap; }
.sheet { position: absolute; left: 5cqw; top: 22.9cqh; width: 90cqw; height: 66.9cqh; }
.sheet > svg, .whole { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
.src { position: absolute; left: 5cqw; right: 18cqw; bottom: 3.6cqh; font-size: 1.0625cqw; line-height: 1.4; color: var(--mute); }
svg text { font-family: var(--sans); fill: var(--ink); letter-spacing: -0.015em; font-variant-numeric: tabular-nums; }
svg tspan { letter-spacing: 0; word-spacing: 0.14em; }
svg .mute { fill: var(--mute); }
svg .blue { fill: var(--blue); }
svg .pale { fill: var(--white); }
.nameplate { position: absolute; left: 5cqw; right: 5cqw; top: 3.4cqh; display: flex; justify-content: space-between; align-items: flex-end; padding-bottom: 1.2cqh; border-bottom: 6px solid var(--ink); }
.nameplate strong { font-size: 6.4cqw; font-weight: 900; line-height: 1; letter-spacing: -0.06em; }
.nameplate span { font-size: 1.25cqw; font-weight: 700; line-height: 1.5; text-align: right; }
.front h1 { position: absolute; left: 5cqw; right: 5cqw; top: 19.2cqh; font-size: 3.6cqw; font-weight: 800; line-height: 1.2; letter-spacing: -0.045em; }
.front .lede { position: absolute; left: 5cqw; right: 5cqw; top: 28.2cqh; font-size: 1.65cqw; font-weight: 700; line-height: 1.3; }
@media print { .slide { position: relative; inset: auto; width: 1600px; height: 900px; opacity: 1; visibility: visible; container-type: size; break-after: page; } .slide:last-child { break-after: auto; } }
/* 긴 제목이 머리 선 위로 올라가지 않는 자리(cqw) */
[data-hd="title"] { --hd-top: 3; }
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
<section class="slide front active" data-id="cover" data-hd-skip>
  <div class="nameplate"><strong>다솜신문</strong><span>다솜물류 사내 소식 · 2026년 11월호<br>12월 1일(화) 발행</span></div>
  <h1>12월 22일부터 다섯 센터가 두 시간 더 엽니다</h1>
  <p class="lede">늘어난 근무에는 수당과 대체 휴무를 드립니다. 근무 희망일은 12월 18일까지 알려 주세요.</p>
  <svg class="whole" id="cover-page" viewBox="0 0 1600 900" role="img" aria-label="올해 매출 기사. 달마다 기사 한 단. 단의 길이가 월 매출이고 12월 단은 목표까지 필요한 420억 원만큼 비어 있습니다"></svg>
</section>
<section class="slide page" data-id="brief">
  <h2 data-hd="title">이번 달에는 세 가지를 먼저 읽어 주세요</h2><p class="unit" data-hd="sub">11월호 주요 소식과 관련 직원 수(기사 넓이 = 직원 수)</p>
  <div class="sheet" data-hd="body"><svg id="brief-page" viewBox="0 0 1440 602" role="img" aria-label="연말 특별 운영은 520명, 매출 마감은 150명, 냉장 차량 교체는 90명과 관련이 있습니다"></svg></div>
  <p class="src">출처: 다솜물류 커뮤니케이션팀(2026년 12월 1일)</p>
</section>
<section class="slide page" data-id="sales">
  <h2 data-hd="title">12월에 420억 원을 채우면 연간 목표에 닿습니다</h2><p class="unit" data-hd="sub">월 매출과 12월에 필요한 매출(억 원, 단의 길이 = 매출)</p>
  <div class="sheet" data-hd="body"><svg id="sales-page" viewBox="0 0 1440 602" role="img" aria-label="지난해 12월 381억 원, 올해 11월 412억 원, 올해 12월 필요 420억 원"></svg></div>
  <p class="src">주: 11월 매출은 마감 전 잠정치입니다. 출처: 다솜물류 재무팀(2026년 11월 30일)</p>
</section>
<section class="slide page" data-id="deals">
  <h2 data-hd="title">11월에 새 계약 네 건, 186억 원을 맡았습니다</h2><p class="unit" data-hd="sub">11월에 맺은 계약(억 원, 계약 총액, 기사의 줄 수 = 금액)</p>
  <div class="sheet" data-hd="body"><svg id="deals-page" viewBox="0 0 1440 602" role="img" aria-label="신선식품 82억 원, 생활용품 51억 원, 의약품 34억 원, 전자부품 19억 원"></svg></div>
  <p class="src">주: 여러 해에 나누어 매출이 되는 금액입니다. 출처: 다솜물류 영업본부(2026년 11월 30일)</p>
</section>
<section class="slide page" data-id="weeks">
  <h2 data-hd="title">냉장 온도 이탈이 천 건에 24건에서 6건으로 줄었습니다</h2><p class="unit" data-hd="sub">냉장 배송 천 건 가운데 온도를 벗어난 건수(건, 최근 12주)</p>
  <div class="sheet" data-hd="body"><svg id="weeks-page" viewBox="0 0 1440 602" role="img" aria-label="온도 이탈은 첫 주 24건에서 열두째 주 6건으로 줄었습니다"></svg></div>
  <p class="src">주: 같은 때 외부 기온도 낮아져 관제의 효과만으로 보기는 어렵습니다. 출처: 다솜물류 품질관리팀(2026년 11월 28일)</p>
</section>
<section class="slide page" data-id="centers">
  <h2 data-hd="title">다섯 센터 모두 늦은 배송을 줄였습니다</h2><p class="unit" data-hd="sub">배송 천 건 가운데 늦은 건수(건, 옅은 면 = 10월, 글줄 = 11월)</p>
  <div class="sheet" data-hd="body"><svg id="centers-page" viewBox="0 0 1440 602" role="img" aria-label="늦은 배송은 이천 48건에서 21건, 김해 54건에서 36건 등 다섯 센터에서 모두 줄었습니다"></svg></div>
  <p class="src">출처: 다솜물류 운영본부(2026년 11월 30일)</p>
</section>
<section class="slide page" data-id="voice">
  <h2 data-hd="title">차를 기다리는 시간이 42분에서 18분으로 줄었습니다</h2><p class="unit" data-hd="sub">이천센터 출고장 평균 대기 시간(분, 사진의 폭 = 시간)과 현장의 말</p>
  <div class="sheet" data-hd="body"><svg id="voice-page" viewBox="0 0 1440 602" role="img" aria-label="출고장 대기 시간은 9월 42분에서 11월 18분으로 줄었습니다"></svg></div>
  <p class="src">출처: 다솜물류 이천센터 출고 기록(2026년 9월, 11월), 직원 인터뷰(2026년 11월 20일)</p>
</section>
<section class="slide page" data-id="people">
  <h2 data-hd="title">새 동료 24명이 함께합니다</h2><p class="unit" data-hd="sub">11월 신규 입사자(명, 사진의 폭 = 사람 수)</p>
  <div class="sheet" data-hd="body"><svg id="people-page" viewBox="0 0 1440 602" role="img" aria-label="김해센터 9명, 이천센터 6명, IT플랫폼팀 5명, 영업본부 4명"></svg></div>
  <p class="src">출처: 다솜물류 인사팀(2026년 11월 30일)</p>
</section>
<section class="slide page" data-id="calendar">
  <h2 data-hd="title">12월 22일부터 31일까지 특별 운영합니다</h2><p class="unit" data-hd="sub">2026년 12월 일정(한 단 = 한 주, 한 줄 = 하루)</p>
  <div class="sheet" data-hd="body"><svg id="calendar-page" viewBox="0 0 1440 602" role="img" aria-label="12월 4일 장기근속 시상, 8일 김해 2교대, 15일 냉장 차량 교체, 22일부터 31일까지 특별 운영"></svg></div>
  <p class="src">출처: 다솜물류 운영본부, 인사팀(2026년 12월 1일)</p>
</section>
<section class="slide page" data-id="todo">
  <h2 data-hd="title">12월 18일까지 근무 희망일을 알려 주세요</h2><p class="unit" data-hd="sub">직원 여러분께 부탁드리는 일과 문의처</p>
  <div class="sheet" data-hd="body"><svg id="todo-page" viewBox="0 0 1440 602" role="img" aria-label="근무 희망일은 12월 18일, 비용 정산은 24일, 차량 점검은 14일까지입니다"></svg></div>
  <p class="src">다음 호는 2027년 1월 5일(화)에 나옵니다. 제보와 의견: 커뮤니케이션팀(내선 2100)</p>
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
/* 덱의 숫자, 이름, 단위, 그림 속 말은 여기서만 고친다. 줄 수와 한 줄의 값은 아래 값에서 계산한다.
   장 하나의 자료를 지우면 그 장의 그림만 비고 나머지는 그대로 나온다. */
const DATA = {
  words: { pre: '$£€¥', sep: ', ', skip: '(빈 칸 제외)', gapUnit: { '%': '%p' }, perLine: '한 줄', tick: '눈금 하나', person: '한 사람', none: '자료 없음', same: '같음' },
  /* need는 아직 오지 않아 비워 둔 단이다. 목표가 없는 소식이면 need와 marks를 뺀다 */
  cover: { unit: '억 원', names: ['1월', '2월', '3월', '4월', '5월', '6월', '7월', '8월', '9월', '10월', '11월', '12월'], values: [352, 338, 371, 368, 379, 374, 381, 394, 403, 408, 412], need: 420, marks: [10], head: '11월까지 매출 4,180억 원, 연간 목표까지 420억 원', caption: '단의 길이 = 월 매출, 빈 단 = 12월에 필요한 매출' },
  /* size가 넓이다. 첫 기사를 왼쪽에 크게, 나머지를 오른쪽에 쌓는다 */
  brief: { unit: '명', items: [['연말 특별 운영', 520, '12월 22일부터 31일까지 다섯 센터가 운영 시간을 두 시간 늘립니다. 근무 희망일은 12월 18일까지 받습니다.'], ['매출 마감', 150, '12월 31일 정오까지 전표를 올려\u00a0주세요.'], ['냉장 차량 교체', 90, '12월 15일에 새 차 6대가\u00a0들어옵니다.']], who: '관련 직원' },
  sales: { unit: '억 원', key: 2, rows: [['지난해 12월', 381], ['올해 11월', 412], ['올해 12월 필요', 420, 'blank']], says: [['4,180억 원', '11월까지 누적 매출입니다. 연간 목표는 4,600억 원입니다.'], ['10.2% 더', '지난해 12월보다 39억 원을 더\u00a0해야\u00a0합니다.'], ['고맙습니다', '올해 누적 매출은 지난해보다\u00a010.6%\u00a0늘었습니다.']] },
  deals: { unit: '억 원', key: 0, rows: [['신선식품 새벽 배송', 82, '새 고객, 2027년 3월 시작'], ['생활용품 통합 물류', 51, '기존 고객, 3년 연장'], ['의약품 냉장 운송', 34, '기존 고객, 노선 추가'], ['전자부품 창고 운영', 19, '기존 고객, 김해센터']] },
  weeks: { unit: '건', names: ['1주', '2주', '3주', '4주', '5주', '6주', '7주', '8주', '9주', '10주', '11주', '12주'], values: [24, 26, 23, 25, 22, 24, 16, 11, 9, 7, 6, 6], marks: [0, 11], split: 6, splitName: '실시간 관제를 시작한 때', before: '관제 전 6주 평균', after: '관제 뒤 6주 평균' },
  centers: { unit: '건', key: 3, names: ['10월', '11월'], less: '줄었습니다', more: '늘었습니다', rows: [['대전', 31, 14], ['평택', 32, 19], ['칠곡', 30, 20], ['이천', 48, 21], ['김해', 54, 36]], note: '김해센터에는 12월 8일부터 2교대와 새 동료 9명을 더해 일손을 돕습니다.' },
  voice: { unit: '분', rows: [['9월', 42], ['11월', 18]], quote: ['상차 시간을 셋으로 나눴더니', '문 앞에 줄 서는 일이 줄었고', '퇴근도 제시간에 합니다.'], who: '이천센터 출고반, 입사 14년 차 직원', how: ['무엇을 바꿨나요', '도착 순서가 아니라 예약한 시간에 맞춰 차를 댑니다. 1월에는 평택센터에서도 시작합니다.'] },
  people: { unit: '명', per: 1, rows: [['김해센터', 9, '12월 8일 2교대에 합류합니다'], ['이천센터', 6, '출고와 검수를 맡습니다'], ['IT플랫폼팀', 5, '배송 관제 화면을 만듭니다'], ['영업본부', 4, '신선식품 고객을 맡습니다']], ask: '첫 달에는 센터마다 짝꿍 선배가 함께합니다. 먼저 인사를 건네 주세요.' },
  /* events는 [날, 할 일], band는 [시작, 끝, 이름]이다. holidays는 쉬는 날이다. 일정이 없는 날은 빈 줄로 남는다 */
  cal: { year: 2026, month: 12, days: ['월', '화', '수', '목', '금', '토', '일'], holidays: [25], band: [22, 31, '특별 운영'], events: [[4, '장기근속 시상'], [8, '김해센터 2교대'], [15, '냉장 차량 6대'], [18, '근무 희망일 마감'], [25, '성탄절, 순번 근무'], [31, '매출 마감 정오']], notice: ['특별 운영 시간', '오전 6시부터 밤 12시까지입니다. 늘어난 근무에는 수당을 드리고, 1월 안에 대체 휴무를 쓸 수 있습니다.'] },
  todo: { rows: [['12월 14일(월)', '차량 점검', '냉장 차량 운전 직원', '바꿀 차의 개인 물품을 빼 주세요.', '차량관리팀 내선 2140'], ['12월 18일(금)', '근무 희망일', '다섯 센터 직원', '사내 앱에서 희망일 세 개를 골라 주세요.', '운영본부 내선 2120'], ['12월 24일(목)', '비용 정산', '모든 직원', '11월까지 쓴 비용을 올려 주세요.', '재무팀 내선 2130']], key: 1 }
};
/* 다른 언어. 한국어 덱에서는 아무것도 바꾸지 않는다. frontUnit은 단위 앞에 적은 화폐 기호(words.pre)를 숫자 앞으로 옮긴다(1,200과 '$M'은 $1,200M). wordsOf는 띄어 쓰지 않는 일본어와 중국어를 낱말로 나누고, rateOf는 글자 수로 세는 폭을 언어에 맞춘다 */
const KOREAN = /^ko/i.test(document.documentElement.lang || 'ko'), SEP = DATA.words.sep ?? ', ', MID = DATA.words.mid ?? '·';
const hanOnly = s => /[\u3040-\u30ff\u3400-\u9fff]/.test(s) && !/[가-힣]/.test(s), glueOf = s => hanOnly(s) ? '' : ' ', rateOf = s => KOREAN ? 1 : hanOnly(s) ? 1.15 : /[a-z]/i.test(s) && !/[가-힣]/.test(s) ? .64 : 1, runOf = s => String(s ?? '').length * rateOf(String(s ?? ''));
const wordsOf = s => { s = String(s ?? ''); if (!hanOnly(s) || !window.Intl?.Segmenter) return s.split(' '); return [...new Intl.Segmenter(document.documentElement.lang || 'ja', { granularity: 'word' }).segment(s)].reduce((a, { segment: q, isWordLike }) => { const p = a.at(-1), opens = /[「『（(【\[$£€¥+\-−]$/; if (p !== undefined && ((!isWordLike && !opens.test(q)) || /^[\u3041-\u309fー]+$/.test(q) || /\d$/.test(p) || opens.test(p))) a[a.length - 1] = p + q; else a.push(q); return a; }, []); };
const frontUnit = s => { const c = DATA.words.pre ?? '$£€¥'; return s == null ? '' : c ? String(s).replace(new RegExp(`(\\d[\\d,.]*)((?:<tspan[^>]*>)?)([A-Z]{0,2}[${c}])(?! ?\\d)`, 'g'), '$3$1$2') : String(s); };
/* 다른 언어에서 제목이 정한 줄 수보다 길어지면 글자를 줄인다. data-room은 표지 제목이 쓸 수 있는 폭(cqw)이다 */
const fitTitles = () => KOREAN || document.querySelectorAll('.slide h1, .slide h2').forEach(n => { n.style.fontSize = ''; const stage = n.closest('.slide').getBoundingClientRect(), full = parseFloat(getComputedStyle(n).fontSize) / stage.width * 100, r = document.createRange(), room = +n.dataset.room || 90; r.selectNodeContents(n); for (let k = 1; k > .6; k -= .04) { if (k < 1) n.style.fontSize = `${(full * k).toFixed(2)}cqw`; const b = r.getBoundingClientRect(), c = getComputedStyle(n), z = parseFloat(c.fontSize), h = parseFloat(c.lineHeight) || z * 1.2; if (Math.round((b.height - z * 1.2) / h) <= n.querySelectorAll('br').length && b.right <= n.getBoundingClientRect().left + stage.width * room / 100 + 1) break; } });
fitTitles(); if (!KOREAN) { document.fonts?.ready.then(() => { fitTitles(); [90, 400, 1200].forEach(t => setTimeout(fitTitles, t)); }); window.addEventListener('beforeprint', () => setTimeout(fitTitles, 5)); }

const INK = 'var(--ink)', PRINT = 'var(--print)', BLUE = 'var(--blue)', LINE = 'var(--line)', WHITE = 'var(--white)', W = DATA.words;
/* 자료나 자리가 없으면 그 장만 건너뛴다 */
/* 코드가 만드는 말은 모두 DATA.words에서 가져온다. {a}에는 값이 들어가고, {a:을/를}처럼 적으면 앞말의 받침에 맞는 조사 하나를 붙인다. 다른 언어로 만들 때는 조사 없이 적는다 */
const ends = (s, a, b) => { const c = s.replace(/[^\p{L}\p{N}%]+$/u, '').slice(-1), t = c >= '\uAC00' && c <= '\uD7A3' ? (c.charCodeAt(0) - 0xAC00) % 28 : /\d/.test(c) ? [21, 8, 0, 16, 0, 0, 1, 8, 8, 0][+c] : /[lr]/i.test(c) ? 8 : /[mn]/i.test(c) ? 4 : 0; return !t || (t === 8 && a.length > b.length) ? b : a; };
const speak = (k, v = {}) => String(DATA.words[k] ?? k).replace(/\{(\w+)(?::([^/}]*)\/([^}]*))?\}/g, (_, n, a, b) => { const s = String(v[n] ?? ''); return s + (a === undefined ? '' : ends(s, a, b)); });
/* 글자의 실제 폭을 재서 room보다 넓으면 그만큼 줄인다. 글꼴이 늦게 오면 다 온 뒤에 다시 그린다 */
const pen = document.createElement('canvas').getContext('2d'), family = getComputedStyle(document.querySelector('.slide') || document.body).fontFamily, broad = (s, size, weight = 500) => { pen.font = `${weight} ${size}px ${family}`; return pen.measureText(String(s ?? '').replace(/<[^>]*>/g, '').replace(/&\w+;/g, 'W').replace(/\d/g, '0')).width; }, snug = (s, size, weight, room, least = 13) => { const w = room > 0 ? broad(s, size, weight) : 0; return room > 0 && w > room ? Math.max(least, +(size * room / w).toFixed(1)) : size; };
const jobs = [], paint = (key, id, fn) => { jobs.push([key, id, fn]); draw(key, id, fn); }, draw = (key, id, fn) => { const el = document.getElementById(id); if (!el || DATA[key] == null) return; try { el.innerHTML = fn(DATA[key]); } catch (e) { console.warn(id, e.message); } };
/* 빈 값(null)은 0이 아니다. 글줄 대신 옅은 점선을 두고 '자료 없음'으로 적으며 평균과 넓이 계산에서 뺀다 */
const has = v => v != null && v !== '' && Number.isFinite(+v), unit = (v, u) => (has(v) ? num(v) + u : W.none);
const num = v => (!has(v) ? W.none : (+v).toLocaleString('ko-KR', { maximumFractionDigits: 6 }).replace('-', '−'));
const put = (x, y, s, size = 18, weight = 500, side = 'start', cls = '', room = 0) => `<text x="${x}" y="${y}" text-anchor="${side}" class="${cls}" style="font-size:${snug(s, size, weight, room)}px;font-weight:${weight}">${frontUnit(s)}</text>`;
const rule = (x1, y1, x2, y2, c = INK, w = 2, dash = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const fold = (str, max) => { const out = [''], g = glueOf(str || ''), k = rateOf(str || ''); wordsOf(str || '').forEach(q => { const t = out[out.length - 1]; if (t && (t + g + q).length * k > max) out.push(q); else out[out.length - 1] = t ? t + g + q : q; }); return out; };
const lines = (x, y, str, max, size, gap, weight = 500, cls = '') => fold(str, max).map((t, i) => put(x, y + i * gap, t, size, weight, 'start', cls)).join('');
const big = (x, y, v, u, full, side = 'start', cls = '', room = 0) => { const need = room && has(v) ? broad(num(v), full, 800) + 3 + broad(u, Math.max(17, full * 0.42), 700) : 0, size = need > room ? Math.max(20, full * room / need) : full; return put(x, y, v == null ? W.none : `${num(v)}<tspan style="font-size:${Math.max(17, size * 0.42)}px;font-weight:700" dx="3">${u}</tspan>`, v == null ? Math.min(size, 24) : size, 800, side, cls); };
const top = a => Math.max(...a.filter(v => v != null).map(v => Math.abs(v)), 1e-9);
/* 한 줄의 값. 가장 긴 단이 most줄을 넘지 않는 1, 2, 5 배수를 고른다 */
const perOf = (max, most) => { const p = Math.pow(10, Math.floor(Math.log10(max / most))); return [1, 2, 5, 10].map(m => m * p).find(v => max / v <= most + 1e-9) || 10 * p; };
/* 기사 한 단. 글줄 하나가 per이고 마지막 줄은 남은 값만큼 짧게 끝난다.
   blank는 아직 찍지 않은 단이라 옅은 면 하나로 둔다. 음수도 옅은 면으로 그리고 숫자에 부호를 붙인다 */
const WORDS = [[34, 19, 47, 26, 58, 22], [52, 28, 17, 41, 36, 63], [23, 61, 30, 18, 44, 27], [45, 33, 56, 21, 29, 38], [18, 40, 25, 67, 31, 20]];
function copy(x, y, w, v, per, gap, o = {}) {
  if (!has(v)) return rule(x, y, x + w, y, LINE, 2, '4 6');
  if (+v === 0) return rule(x, y, x + w, y, INK, 2);
  const n = Math.abs(v) / per, th = o.th || gap * 0.52, blank = o.blank || v < 0, c = o.color || PRINT, k = Math.max(0.55, Math.min(1.3, w / 260)); let s = '';
  if (blank) return `<rect x="${x + 0.75}" y="${y}" width="${Math.max(1, w - 1.5)}" height="${Math.max(2, n * gap)}" fill="${LINE}" fill-opacity=".55" stroke="${c}" stroke-width="1.5"/>`;
  for (let i = 0; i < n - 1e-6; i++) { const part = Math.min(1, n - i), yy = y + i * gap + th / 2, len = w * part;
    { const ws = WORDS[i % 5]; let at = 0, j = 0; while (at < len - 0.5) { let l = Math.min(ws[j % 6] * k, len - at); if (len - at - l < 9 * k) l = len - at; s += `<rect x="${(x + at).toFixed(1)}" y="${(yy - th / 2).toFixed(1)}" width="${l.toFixed(1)}" height="${th.toFixed(1)}" fill="${c}"/>`; at += l + 5 * k; j++; } } }
  return s;
}
const legend = (x, y, per, u, side = 'end') => { const t = `${W.perLine} = ${num(per)}${u}`; return put(x, y, t, 20, 700, side); };

/* 01 표지: 달마다 한 단 */
paint('cover', 'cover-page', d => {
  const all = d.need == null ? d.values : [...d.values, d.need], n = all.length, cw = 1440 / n, per = perOf(top(all), 45), gap = 372 / (top(all) / per); let s = rule(80, 316, 1520, 316, INK, 3) + put(80, 358, d.head || '', 28, 800, 'start', '', 1440);
  all.forEach((v, i) => { const x = 80 + i * cw, w = cw - Math.min(18, cw * 0.2), need = i === d.values.length, key = need || (d.marks || []).includes(i), fs = !has(v) ? Math.min(20, w / 4) : Math.min(need || key ? 38 : 27, w / Math.max(2.2, num(v).length * 0.62)); s += (i ? rule(x - Math.min(9, cw * 0.1), 384, x - Math.min(9, cw * 0.1), 828, LINE, 1.5) : '') + put(x, 398, d.names[i], Math.min(20, cw * 0.24), 700, 'start', '', w) + put(x, 438, num(v), fs, 800, 'start', key ? 'blue' : '', w) + copy(x, 454, w, v, per, gap, { blank: need, color: key ? BLUE : PRINT }); });
  return s + put(80, 872, d.caption, 20, 700, 'start', '', 1100) + legend(1520, 872, per, d.unit);
});

/* 02 주요 소식: 상자의 넓이가 관련 직원 수다 */
paint('brief', 'brief-page', d => {
  const known = d.items.map(q => q[1]).filter(v => has(v) && v > 0), all = known.reduce((a, v) => a + v, 0) || 1, mean = known.length ? all / known.length : 1;      // 인원을 모르는 기사는 평균 넓이로 두고 '자료 없음'을 적는다
  const size = q => (has(q[1]) ? Math.max(all * 0.06, q[1]) : mean), one = d.items[0], rest = d.items.slice(1), rs = rest.reduce((a, q) => a + size(q), 0), w1 = rest.length ? Math.max(420, Math.min(1120, 1440 * size(one) / (rs + size(one)))) : 1440, w2 = 1440 - w1; let s = `<rect x="0" y="0" width="${w1}" height="602" fill="${BLUE}"/>`, y = 0;
  s += put(40, 100, one[0], Math.min(84, (w1 - 80) / (runOf(one[0]) * 0.92)), 900, 'start', 'pale', w1 - 70) + lines(40, 176, one[2], Math.floor((w1 - 80) / 25), 27, 42, 600, 'pale') + rule(40, 440, w1 - 40, 440, WHITE, 2) + big(40, 540, one[1], d.unit, 84, 'start', 'pale', w1 - 70) + put(40, 574, d.who, 20, 600, 'start', 'pale');
  rest.forEach((q, i) => { const h = 602 * size(q) / (rs || 1), x = w1, fs = Math.min(40, h * 0.24, (w2 - 60) / (runOf(q[0]) * 0.92)); s += `<rect x="${x}" y="${y}" width="${w2}" height="${h}" fill="${WHITE}" stroke="${INK}" stroke-width="3"/>`; if (h > 90) s += put(x + 28, y + 24 + fs, q[0], fs, 800, 'start', '', w2 - 56 - (h < 170 ? broad(num(q[1]), fs, 800) + broad(d.unit, 17, 700) + 14 : 0)) + lines(x + 28, y + 24 + fs + 42, q[2], Math.floor((w2 - 56) / 19), 20, 30, 600) + (h < 170 ? big(1412, y + 24 + fs, q[1], d.unit, fs, 'end') : big(x + 28, y + h - 28, q[1], d.unit, Math.min(54, h * 0.2))); else s += put(x + 28, y + h / 2 + (h > 56 ? -6 : 7), `${q[0]} ${unit(q[1], d.unit)}`, 20, 800, 'start', '', w2 - 50) + (h > 56 ? put(x + 28, y + h / 2 + 20, q[2], Math.max(16, Math.min(17, (w2 - 56) / (runOf(q[2]) * 0.9))), 600, 'start', '', w2 - 50) : ''); y += h; });
  return s;
});

/* 03 매출: 세 단 견주기 */
paint('sales', 'sales-page', d => {
  const n = d.rows.length, cw = 900 / n, mx = top(d.rows.map(r => r[1])), per = perOf(mx, 45), gap = 440 / (mx / per); let s = '';
  d.rows.forEach(([name, v, mode], i) => { const x = i * cw, key = i === d.key; s += (i ? rule(x - 14, 0, x - 14, 570, LINE, 1.5) : '') + put(x, 24, name, 22, 800, 'start', '', cw - 28) + big(x, 92, v, d.unit, Math.min(key ? 64 : 46, cw / 4.6), 'start', key ? 'blue' : '', cw - 24) + copy(x, 116, cw - 28, v, per, gap, { blank: mode === 'blank', color: key ? BLUE : PRINT }); });
  const h = 560 / d.says.length; s += legend(872, 596, per, d.unit); d.says.forEach((q, i) => { const y = 4 + i * h; s += rule(960, y, 1440, y, INK, i ? 1.5 : 3) + put(960, y + 60, q[0], 40, 800, 'start', '', 480) + lines(960, y + 102, q[1], 25, 21, 32, 600); });
  return s;
});

/* 04 계약: 기사 넷. 줄 수가 금액이다 */
paint('deals', 'deals-page', d => {
  const n = d.rows.length, two = n > 5, per2 = two ? Math.ceil(n / 2) : n, cw = 1440 / per2, room = two ? 130 : 370, mx = top(d.rows.map(r => r[1])), per = perOf(mx, two ? 14 : 24), gap = room / (mx / per); let s = '';
  d.rows.forEach(([name, v, note], i) => { const x = (i % per2) * cw, y = Math.floor(i / per2) * 300, key = i === d.key; s += (i % per2 ? rule(x - 16, y, x - 16, y + (two ? 270 : 570), LINE, 1.5) : '') + put(x, y + 26, name, Math.min(26, cw / 11), 800, 'start', '', cw - 26) + put(x, y + 58, note, Math.min(20, cw / 15), 600, 'start', '', cw - 26) + big(x, y + (two ? 108 : 140), v, d.unit, two ? 40 : key ? 72 : 54, 'start', key ? 'blue' : '', cw - 26) + copy(x, y + (two ? 126 : 172), cw - 32, v, per, gap, { color: key ? BLUE : PRINT }); });
  return s + legend(1424, 596, per, d.unit);
});

/* 05 주별 변화 */
paint('weeks', 'weeks-page', d => {
  const n = d.values.length, cw = 1440 / n, mx = top(d.values), per = perOf(mx, 30), gap = 360 / (mx / per), avg = a => { const q = a.filter(v => v != null); return q.length ? Math.round(q.reduce((x, y) => x + y, 0) / q.length * 10) / 10 : null; }, part = a => unit(avg(a), d.unit) + (avg(a) !== null && !a.every(has) ? speak('skip') : ''), cut = d.split; let s = '';
  d.values.forEach((v, i) => { const x = i * cw, w = cw - Math.min(20, cw * 0.2), key = d.marks.includes(i), late = cut != null && i >= cut; s += put(x, 78, d.names[i], Math.min(20, cw * 0.3), 700, 'start', '', cw - 4) + put(x, 124, num(v), Math.min(!has(v) ? 16 : key ? 50 : 32, w / Math.max(1.6, num(v).length * (has(v) ? 0.62 : 0.9))), 800, 'start', late ? 'blue' : '', cw - 4) + copy(x, 142, w, v, per, gap, { color: late ? BLUE : PRINT }); });
  if (cut != null && cut > 0 && cut < n) { const x = cut * cw - 10; s += rule(x, 0, x, 540, BLUE, 3) + put(x + 14, 26, d.splitName, 21, 800, 'start', 'blue', 1420 - x - 14) + rule(0, 540, x - 14, 540, INK, 2) + rule(x + 14, 540, 1420, 540, INK, 2) + put(0, 584, `${d.before} ${part(d.values.slice(0, cut))}`, 24, 800, 'start', '', x - 20) + put(x + 14, 584, `${d.after} ${part(d.values.slice(cut))}`, 24, 800, 'start', 'blue', 1390 - x - broad(`${W.perLine} = ${num(per)}${d.unit}`, 20, 700)); }
  return s + legend(1420, 584, per, d.unit);
});

/* 06 센터: 빈 줄은 지난달, 찍힌 줄은 이번 달 */
paint('centers', 'centers-page', d => {
  const n = d.rows.length, cw = 1440 / n, mx = top(d.rows.flatMap(r => [r[1], r[2]])), per = perOf(mx, 56), gap = 380 / (mx / per); let s = '';
  d.rows.forEach(([name, a, b], i) => { const x = i * cw, w = (cw - 34) / 2, key = i === d.key, diff = a == null || b == null ? null : b - a, fs = Math.min(38, w / Math.max(1.4, num(b).length * 0.62)); s += (i ? rule(x - 14, 0, x - 14, 530, LINE, 1.5) : '') + put(x, 26, name, 25, 800, 'start', '', cw - 30) + put(x, 60, diff == null ? W.none : diff === 0 ? W.same : `${num(+Math.abs(diff).toFixed(6))}${W.gapUnit?.[d.unit] ?? d.unit} ${diff < 0 ? d.less : d.more}`, Math.max(16, Math.min(20, cw / 12)), 700, 'start', key ? 'blue' : '', cw - 26);
    [[a, 1, d.names[0]], [b, 0, d.names[1]]].forEach(([v, blank, m], j) => { const px = x + j * (w + 8); s += put(px, 92, m, 20, 600, 'start', '', w) + put(px, 132, num(v), v == null ? Math.min(20, w / 4.2) : j ? fs : fs * 0.8, 800, 'start', j && key ? 'blue' : '', w + 2) + copy(px, 148, w, v, per, gap, { blank, color: j && key ? BLUE : PRINT, th: Math.max(3, gap * 0.52) }); }); });
  return s + rule(0, 552, 1440, 552, INK, 3) + put(0, 588, d.note, 22, 700, 'start', '', 1420 - broad(`${W.perLine} = ${num(per)}${d.unit}`, 20, 700)) + legend(1440, 588, per, d.unit);
});

/* 07 현장의 말 */
paint('voice', 'voice-page', d => {
  /* 사진 칸의 폭이 기다린 시간이다. 높이는 모두 같고, 칸 바닥의 눈금 하나가 tick이다 */
  const n = d.rows.length, mx = top(d.rows.map(r => r[1])), h = 570 / n, ph = Math.max(40, h - 104), tick = perOf(mx, 5), k = 556 / mx; let s = '';
  d.rows.forEach(([name, v], i) => { const y = i * h, last = i === n - 1, c = last ? BLUE : PRINT, w = has(v) ? Math.abs(v) * k : null, py = y + 80, z = Math.min(ph * 0.42, (w || 0) * 0.3, 84), road = py + ph - 20;
    s += put(0, y + 58, name, 24, 800, 'start', '', 120) + big(Math.max(76, broad(name, 24, 800) + 18), y + 60, v, d.unit, last ? 68 : 50, 'start', last ? 'blue' : '', 420);
    if (w === null) { s += `<rect x="1" y="${py}" width="200" height="${ph}" fill="none" stroke="${LINE}" stroke-width="2" stroke-dasharray="6 6"/>`; return; } if (w < 1) { s += rule(0, py, 0, py + ph, INK, 3); return; }
    s += `<rect x="0" y="${py}" width="${w}" height="${ph}" fill="${c}"/>` + rule(0, road, w, road, WHITE, 2.5); for (let q = tick; q * k < w - 1; q += tick) s += rule(q * k, road, q * k, py + ph, WHITE, 2.5);
    if (z > 14) s += `<g fill="${WHITE}" transform="translate(${w * 0.06} ${road - z})"><rect width="${z * 1.35}" height="${z * 0.8}"/><path d="M${z * 1.42} ${z * 0.8}V${z * 0.26}H${z * 1.78}L${z * 2.02} ${z * 0.52}V${z * 0.8}Z"/><circle cx="${z * 0.34}" cy="${z * 0.83}" r="${z * 0.17}" stroke="${c}" stroke-width="3"/><circle cx="${z * 1.66}" cy="${z * 0.83}" r="${z * 0.17}" stroke="${c}" stroke-width="3"/></g>`; });
  s += put(556, 598, `${d.tick || W.tick} = ${num(tick)}${d.unit}`, 20, 700, 'end') + rule(600, 0, 600, 602, INK, 3) + d.quote.map((t, i) => put(650, 78 + i * 74, (i ? '' : '“') + t + (i === d.quote.length - 1 ? '”' : ''), 50, 800, 'start', '', 800)).join('');
  const y = 78 + d.quote.length * 74; return s + put(650, y - 6, d.who, 22, 700) + rule(650, y + 70, 1440, y + 70, INK, 2) + put(650, y + 116, d.how[0], 25, 800) + lines(650, y + 156, d.how[1], 40, 22, 35, 600);
});

/* 08 새 동료: 단체 사진의 폭이 사람 수 */
paint('people', 'people-page', d => {
  /* 단체 사진. 높이가 같아서 폭과 넓이가 모두 사람 수다. 한 사람의 자리가 per명이다 */
  const n = d.rows.length, sum = d.rows.reduce((a, r) => a + Math.max(0, r[1] || 0), 0) || 1, per = d.per && sum / d.per <= 48 ? d.per : perOf(sum, 48), gap = Math.min(26, 160 / n), blank = d.rows.filter(r => !(r[1] > 0)).length, least = Math.min(130, 1440 / n - gap), free = 1440 - gap * (n - 1);
  /* 좁은 칸은 이름이 들어갈 폭만 남기고 나머지를 사람 수로 나눈다. 사진의 폭은 언제나 사람 수에 비례한다 */
  let u = free / sum; for (let q = 0; q < 60 && d.rows.reduce((a, r) => a + Math.max(least, Math.max(0, r[1] || 0) * u), 0) > free + 0.5; q++) u *= 0.96;
  let s = '', x = 0; d.rows.forEach(([name, v, note], i) => { const w = Math.max(0, v || 0) * u, slot = Math.max(least, w), key = i === 0, c = key ? BLUE : PRINT, one = per * u, m = Math.max(0, v || 0) / per, fig = Math.min(one * 1.7, slot / 1.3, 104), py = 214, ph = 252, foot = py + ph;
    s += put(x, 28, name, 27, 800, 'start', '', slot) + big(x, 96, v, d.unit, 60, 'start', key ? 'blue' : '', slot) + fold(note, Math.max(5, Math.floor(slot / 17))).slice(0, 3).map((t, j) => put(x, 132 + j * 26, t, 20, 600, 'start', '', slot)).join('');
    if (!has(v)) s += `<rect x="${x + 1}" y="${py}" width="${slot - 2}" height="${ph}" fill="none" stroke="${LINE}" stroke-width="2" stroke-dasharray="6 6"/>`; else if (!(v > 0)) s += rule(x, foot, x + slot, foot, INK, 2);
    else { s += `<svg x="${x}" y="${py}" width="${w}" height="${ph}" viewBox="0 0 ${w} ${ph}"><rect width="${w}" height="${ph}" fill="${c}"/>`; const total = Math.ceil(m - 1e-6), half = fig * 0.45, seats = Array.from({ length: total }, (_, j) => j); /* 뒷줄을 먼저 그리고 앞줄을 겹쳐 그린다 */ for (const j of [...seats.filter(j => j % 2), ...seats.filter(j => !(j % 2))]) { const cx = total < 2 ? w / 2 : half + (w - half * 2) * j / (total - 1), r = fig * 0.23, y0 = ph - fig * 1.55 - (j % 2 ? fig * 0.5 : 0); s += `<g fill="${WHITE}" opacity="${j % 2 ? 0.72 : 1}"><circle cx="${cx}" cy="${y0}" r="${r}"/><path d="M${cx - fig * 0.42} ${ph}V${y0 + r * 2.5}Q${cx - fig * 0.42} ${y0 + r * 1.35} ${cx} ${y0 + r * 1.35}T${cx + fig * 0.42} ${y0 + r * 2.5}V${ph}Z"/></g>`; } s += '</svg>'; }
    x += slot + gap; });
  return s + rule(0, 508, 1440, 508, INK, 3) + put(0, 556, d.ask, 25, 700, 'start', '', 1400 - broad(`${W.person} = ${num(per)}${d.unit}`, 20, 700)) + put(1440, 556, `${W.person} = ${num(per)}${d.unit}`, 20, 700, 'end');
});

/* 09 일정: 한 단이 한 주, 한 줄이 하루 */
paint('cal', 'calendar-page', d => {
  const first = (new Date(d.year, d.month - 1, 1).getDay() + 6) % 7, last = new Date(d.year, d.month, 0).getDate(), weeks = Math.ceil((first + last) / 7), cw = 1440 / weeks, rh = 62; let s = '';
  for (let i = 1; i <= last; i++) { const c = Math.floor((first + i - 1) / 7), r = (first + i - 1) % 7, x = c * cw, y = r * rh, on = d.band && i >= d.band[0] && i <= d.band[1], ev = (d.events || []).filter(e => e[0] === i).map(e => e[1]).join(SEP), nx = Math.max(48, 22 + broad('00', 25, 800)), dx = Math.max(78, nx + 12 + broad(d.days[r], 20, 600)), off = r > 4 || (d.holidays || []).includes(i), cls = on ? 'pale' : ''; s += (on ? `<rect x="${x}" y="${y}" width="${cw - 14}" height="${rh - 5}" fill="${BLUE}"/>` : rule(x, y, x + cw - 14, y, LINE, 1.5)) + put(x + 12, y + 38, i, 25, off ? 500 : 800, 'start', cls) + put(x + nx, y + 37, d.days[r], 20, 600, 'start', cls) + (ev ? put(x + dx, y + 38, ev, Math.min(19.5, (cw - 22 - dx) / (runOf(ev) * 0.93)), 800, 'start', cls, cw - 18 - dx) : on && i === d.band[0] ? put(x + dx, y + 38, d.band[2], 19.5, 800, 'start', cls, cw - 18 - dx) : ''); }
  return s + rule(0, 462, 1440, 462, INK, 3) + (!d.notice ? '' : put(0, 510, d.notice[0], 25, 800, 'start', '', 250) + lines(260, 510, d.notice[1], 62, 22, 36, 600));
});

/* 10 부탁드리는 일 */
paint('todo', 'todo-page', d => {
  const h = 602 / d.rows.length; return d.rows.map(([date, name, who, what, ask], i) => { const y = i * h, key = i === d.key, c = key ? 'pale' : '', m = y + h / 2; return (key ? `<rect x="0" y="${y}" width="1440" height="${h - 10}" fill="${BLUE}"/>` : rule(0, y, 1440, y, INK, 3)) + put(key ? 28 : 0, m + 12, date, 40, 800, 'start', c, 345 - (key ? 28 : 0)) + put(360, m - 8, name, 30, 800, 'start', c, 270) + put(360, m + 28, who, 20, 600, 'start', c, 270) + lines(640, m - (what.length > 24 ? 8 : -8), what, 26, 25, 36, 700, c) + put(key ? 1412 : 1440, m + 8, ask, 20, 700, 'end', c, 260); }).join('');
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
if (document.fonts) document.fonts.ready.then(() => { jobs.forEach(q => draw(...q)); finish(); });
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


