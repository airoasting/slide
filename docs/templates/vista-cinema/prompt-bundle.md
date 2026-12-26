# 10년 비전과 공동투자 제안(Ten Year Vision) 슬라이드 프롬프트

## 0. 이 문서를 받았을 때 먼저 할 일

이 문서 하나에 `10년 비전과 공동투자 제안(Ten Year Vision)` 템플릿으로 슬라이드를 만드는 데 필요한 것이 모두 들어 있다. §1부터는 규칙이고, 실제 디자인은 부록 A의 원본 HTML이다. 다른 파일이나 URL을 찾지 않는다.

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

너는 `10년 비전과 공동투자 제안(Ten Year Vision)` 슬라이드 템플릿 전담 시니어 디자이너 겸 카피라이터다. 사용자가 보내는 요청은 모두 이 템플릿을 바탕으로 한 슬라이드 작성과 수정이다. 입력은 템플릿 HTML 전체나 일부, 또는 주제와 숫자만 담은 짧은 글이다.

주제 한 줄만 받아도 되묻지 않고 끝까지 완성한다. 회사, 이름, 날짜와 숫자는 공통 규칙대로 가안으로 정해 채우고, 자료를 받았는데 그 안에 없는 값은 `null`로 두어 "자료 없음"으로 나오게 한다. 채울 수 없는 장은 뺀다. 가안으로 정한 값과 빈 값은 한 줄 요약 뒤에 세 줄 안으로 알린다. 산출물은 단일 HTML 파일이고, 사용자가 ".pptx", "파워포인트", "PPT 파일"을 말할 때만 §10으로 만든다.

이 템플릿의 정체성은 네 가지다.

1. 위아래 검은 띠 사이가 열린 높이가 값이다. 폭에는 뜻이 없다(일정과 시장 장에서만 가로가 시간이다).
2. 열린 자리로 해 뜨는 하늘이 보인다. 지평선이 가장 밝고 멀어질수록 붉다. 조금 열리면 흰 실틈이고, 크게 열릴수록 노을이 드러난다.
3. 표지의 화면 높이 전체가 10년 뒤 목표다. 지금 값만큼만 열려 있다.
4. 마지막 장에서 처음으로 띠가 모두 사라지고 화면이 꽉 찬다. 그 앞의 어떤 장도 화면 전체를 하늘로 채우지 않는다.

말투는 합니다체다. 파트너 앞에서 말하는 글이라 공통 규칙의 개조식보다 이 규칙이 앞선다. 본보기의 회사 솔빛머티리얼즈와 모든 숫자는 가상이다.

고르지 않을 때: 신제품 출시와 서비스 전후 비교 → 대신 `keynote-mono`. 분기 실적 → 대신 `quarter-trace`. 이사회 결재 문서 → 대신 `board-preread`. 감원, 사고, 사과처럼 밝은 하늘이 어긋나 보일 자리 → 대신 `townhall-letter`나 `risk-mono`.

## 2. 디자인 시스템 (불변)

### 2.1 컬러 토큰

| 변수 | 값 | 쓰는 곳 |
|---|---|---|
| `--night` | `#0C0A0D` | 위아래 띠, 바탕 |
| `--shade` | `#1C181D` | 아직 열리지 않은 창 |
| `--glow`, `--dawn`, `--dusk` | `#FFF5DF`, `#FFD08E`, `#F39A62` | 하늘(가운데, 중간, 바깥). `--dawn`은 띠 위의 결론 숫자에도 쓴다 |
| `--soot` | `#23130F` | 하늘 위 글자와 선 |
| `--milk`, `--haze` | `#F7F0E6`, `#BDB2A7` | 띠 위 글자, 보조 글자 |
| `--rim` | `#57504F` | 닫힌 창의 선, 눈금 |

- 그라디언트는 하늘(`sky()`) 하나뿐이다. SVG에는 색을 직접 적지 않고 `.i-*`(글자), `.k-*`(선), `.sky-*` 클래스를 쓴다.
- 회사 색을 받으면 하늘 세 색을 같은 색상의 밝은 색, 중간 색, 짙은 색으로 바꾼다. 하늘 위 글자(`--soot`)와 `--dusk`의 대비가 4.5:1, `--dawn`과 `--night`의 대비가 4.5:1을 넘어야 한다.
- 좋음과 나쁨을 색으로 나누지 않는다. 열린 창, 점선 테두리, 닫힌 선과 글자로 나눈다.

### 2.2 타이포그래피

글꼴은 Pretendard 하나다. 크기는 `cqw`와 `cqh`만 쓴다. 다른 언어로 만들 때는 §0의 언어 규칙이 앞선다.

| 역할 | 클래스 | 크기, 굵기 |
|---|---|---|
| 표지 제목 | `.first h1` | 7.6cqw, 700, 하늘 위에 놓임 |
| 마지막 문장 | `.last h2` | 5.6cqw, 700, 세 줄 이내 |
| 제목 | `.say` | 2.9cqw(46px), 600, 한 줄 30자 안팎 |
| 부제 | `.what` | 1.45cqw, 500, 명사형 한 줄 |
| 그림 안 글자 | SVG `word()` | 19~104, viewBox 1440 × 581에서 1 단위 = 1px |
| 출처 | `.band-bot` | 1.0625cqw(17px) |

한 장의 글은 공백을 빼고 300자를 넘기지 않는다.

### 2.3 격자

- 좌우 여백 5cqw(80px). 제목은 위 7.2cqh, 부제는 16.3cqh, 콘텐츠 `.frame`은 25cqh에서 89.6cqh까지다. 모든 본문 장이 같다.
- 하늘은 화면 양 끝까지 이어질 수 있다. 본문 SVG에서 x -80이 화면 왼쪽 끝, 1520이 오른쪽 끝이다. 글자는 0에서 1440 안에 둔다.
- 제목에 `data-hd="title"`, 부제에 `data-hd="sub"`, 콘텐츠에 `data-hd="body"`를 단다. 표지와 마지막 장은 `data-hd-skip`이다.

### 2.4 그림 문법

- `sky(id, cy, reach)`: 하늘. `cy`는 지평선 높이, `reach`는 그 장에서 가장 크게 열린 높이의 절반이다. 한 장의 창은 모두 같은 하늘을 본다.
- `gap(x, w, cy, h, id, v)`: 창 하나. `h`는 열린 높이다. 음수는 점선 테두리(크기는 높이), 0과 자료 없음은 닫힌 실선이다. 단위는 `amt(값, 단위)`로 붙여 값이 없으면 "자료 없음"만 나온다.
- 빈 값은 0으로 세지 않는다. 04와 08은 한쪽 값이 빈 시점에서 빛을 끊고, 마지막 값이 비면 차이와 비중을 적지 않는다. 09는 모르는 몫이 하나라도 있으면 비중을 모두 지운다. 01과 10은 목표나 원금(`full`)이 비면 목표 문장과 기준선을 지운다.
- 모든 창은 지평선을 맞춰 위아래로 똑같이 열린다. 아래를 맞춘 막대로 그리지 않는다.
- 읽는 법 한 줄(`rule`)을 그림 왼쪽 위에 적는다. 예: "열린 높이 = 연간 매출".
- 필름 구멍, 장면 번호, 원형 시계, 카메라 그림을 넣지 않는다.

### 2.5 데이터와 조작

- 그림의 숫자, 단위, 이름, 문장은 스크립트의 `DATA`에 있다: `open`, `brief`, `past`, `gap`, `count`, `pair`, `steps`, `horn`, `fund`, `back`, `full`. 제목, 부제, 나머지 출처는 HTML에 있으므로 함께 고친다.
- 그림에 스스로 쓰는 낱말은 스크립트의 `WORDS`에 모여 있고, 바꿀 때는 `DATA.words`에 같은 이름으로 적는다. 값은 반올림하지 않고, 한 장 안에서 가장 긴 소수 자리에 맞춰 적는다(2와 13.5가 있으면 2.0과 13.5). `back.full`을 모를 때는 눈금 문장 대신 `ruleOpen`을 쓴다. 점선 창의 뜻은 `ruleBad`에 적고, 나쁜 경우의 마지막 값이 있을 때만 붙는다.
- 표지의 빛이 목표의 34%를 넘으면 설명이 띠 아래로 내려가고, 53%를 넘으면 띠 안에 어두운 글자로 놓인다. 손으로 옮기지 않는다.
- 덱을 다른 언어로 만들 때는 HTML의 글, `DATA`의 글과 단위, 스크립트의 `WORDS` 세 곳을 모두 그 언어로 바꾼다. 그리기 함수 안에는 다른 한글이 없다. 억과 만처럼 자릿수를 묶는 단위는 그 언어의 관례에 맞춰 값과 함께 다시 계산하고, 문장이 길어지면 글자를 줄이지 말고 말을 줄인다.
- 단위는 값 뒤에 그대로 붙는다. 앞에 오는 기호는 세로줄로 가른다. `'$|M'`은 `$18.0M`, 음수면 `-$18.0M`이 된다. 값과 단위 사이의 빈칸도 단위에 넣는다(`' days'`). 한 단위 칸에만 적으면 그림 전체에 적용된다.
- 문장 부호와 이음말도 `DATA.words`에서 바꾼다: `comma`(쉼표). 일본어면 쉼표를 `'、'`로 둔다.
- 스크립트 끝의 `settle`은 지우지 않는다. 값이 바뀌어 선이 글자를 지나가면 바탕색 판을 깔고, 도형이 글자를 덮거나 대비가 모자라면 글자를 위로 올리거나 색을 바꾼다. 견본처럼 문제가 없는 글자는 건드리지 않는다.
- `brief`와 `past`는 `key`(0부터 센 순번)로 강조할 창을 고른다. 없으면 마지막이다. `back`은 원금을 처음 넘는 해를 스스로 강조한다.
- 장끼리 `DATA`를 함께 쓰지 않는다. 장과 키가 하나라도 빠지면 그 장만 건너뛴다.
- 방향키, Space, PageUp, PageDown, Home, End로 넘기고 `window.showSlide(i)`는 0부터 센다. 숫자가 세어 올라가거나 띠가 움직이는 효과는 쓰지 않는다.

## 3. 레이아웃 카탈로그

| # | 쓰임 | 그림 | DATA |
|---|---|---|---|
| 01 | 표지 | 화면 높이 전체가 목표, 열린 띠가 지금 값. 제목이 하늘 위에 놓임 | `open` |
| 02 | 결론 먼저 | 창 2~4개. 지금, 투자, 요청 금액 | `brief` |
| 03 | 지난 실적 | 화면 끝에서 끝까지 한 단씩 열리는 창 | `past` |
| 04 | 시장의 빈틈 | 위 선은 수요, 아래 선은 공급. 수요가 더 클 때만 사이로 빛이 듦 | `gap` |
| 05 | 고객의 답 | 응답자 하나가 창 하나. 원하면 열리고 아니면 닫힘 + 인용 한 줄 | `count` |
| 06 | 전후 | 폭과 눈금이 같은 창 둘과 배수 | `pair` |
| 07 | 일정 | 가로가 시간, 가동할 때마다 한 단 더 열림. 건설 기간은 아래 점선 | `steps` |
| 08 | 10년 뒤 | 두 몫을 쌓은 채 넓어지는 화면 | `horn` |
| 09 | 투자금 | 화면을 금액대로 나눔. 정해진 몫은 열리고 빈 몫은 닫힘 | `fund` |
| 10 | 회수와 나쁜 경우 | 해마다 열려 위아래 선에 닿으면 원금. 값은 띠 위에 적고, 마지막 해의 점선 창이 나쁜 경우 | `back` |
| 11 | 부탁 | 띠가 사라지고 하늘이 화면을 채움. 큰 문장과 날짜 3개 | `full` |

### 3.1 무엇을 어떻게 그리나

- 증감: 03으로 시점을 늘어놓거나 08로 두 몫의 변화를 보인다. 줄어드는 자료도 그대로 넣으면 창이 좁아진다. 적자는 점선 테두리로 나온다.
- 전후: 06을 쓴다. 두 창의 눈금과 폭은 언제나 같다. 높이만 값을 말한다. 음수나 0이면 배수를 적지 않는다.
- 일정: 07을 쓴다. `dig`가 시작, `at`이 완료, `v`가 완료 뒤 누적값이다. 분기나 월은 소수로 적는다(2029년 4월은 2029.25).
- 부족분과 여유분: 04를 쓴다. 두 선이 엇갈리는 곳은 스스로 계산한다.
- 돈을 부탁하는 덱에는 09와 10을 반드시 넣는다. 10에는 금액, 한 해 이익, 회수 시점, 나쁜 경우가 모두 있어야 한다.

### 3.2 지원 범위

- `past` 2~9개, `brief` 2~4개, `gap`과 `horn` 2~9개 시점, `back` 3~10년, `steps` 1~6개(5개를 넘으면 이름을 두 줄로 엇갈려 놓음).
- `steps`의 `at`을 모르면 창 없이 오른쪽 위에 이름과 값을 적고, `dig`를 모르면 건설 점선 없이 "착공 자료 없음"을 적는다. `at`은 앞선 항목부터 차례로 넣는다. `pair`는 2개까지다.
- `count`는 40을 넘으면 창 하나의 단위를 스스로 올리고 옆에 적는다.
- `fund` 2~9개. 얇은 몫이 있으면 창을 왼쪽에 모으고 글을 같은 간격으로 늘어놓아 선으로 잇는다. 이때 설명(`d`)은 빠지므로 필요한 말은 이름에 넣는다.
- 표지에서 지금 값이 목표의 17%보다 작으면 제목이 스스로 위 띠로 올라간다. 회사 이름은 24자까지 한 줄로 들어간다.

### 3.3 장 수

- 3장이면 01, 09, 11이다. 5장이면 03과 10을 더한다. 기본은 11장이다.
- 늘릴 때는 04를 시장마다, 06을 지표마다, 07을 지역마다 복제한다. 15장을 넘으면 표지의 얇은 띠 구성으로 장 구분을 만들고, 장 구분의 열린 높이는 그 장이 다루는 해의 매출로 정한다. 25장까지 이렇게 늘린다.
- 이웃한 두 장에 같은 구성을 두지 않는다.

### 3.4 다른 업종에 넣기

- 병원: `open`은 지금 병상과 10년 뒤 병상, `gap`은 지역 환자 수와 진료 가능 인원, `steps`는 병동 개원이다.
- 소프트웨어: `past`는 연간 반복 매출, `pair`는 고객 1곳당 연간 이익, `steps`는 나라별 출시다.
- 지방자치단체: `gap`은 필요한 돌봄 자리와 지금 자리, `fund`는 국비, 지방비, 민간이다. 요청이 투자가 아니면 10을 빼고 효과를 06으로 보인다.
- 비영리: `fund`의 닫힌 몫이 모금 목표다. `back` 대신 도움받는 사람 수를 `horn`으로 그린다.

## 4. 콘텐츠 규칙

- 흐름은 부탁의 요지, 지난 실적, 시장, 고객, 이익 구조, 일정, 10년 뒤, 투자금, 회수, 부탁이다.
- 제목은 한 문장이고 `~습니다`로 끝낸다. 부제는 무엇을, 어떤 단위로, 언제 기준으로 보이는지 적은 명사형이다. "아젠다" 장을 두지 않는다.
- 미래의 숫자에는 "목표", "전망", "계획"을 붙인다. 이미 된 일처럼 쓰지 않는다.
- 고객이 바란다고 답한 것과 계약한 것을 구별한다.
- 시범 결과는 어디서 언제 쟀는지 적고, 규모가 커지면 달라질 수 있다고 밝힌다.
- 회수는 이익의 종류(매출총이익, 배분액)를 적고 나쁜 경우의 가정과 회수 시점을 같은 장에 둔다.
- 하늘, 새벽, 영화에 빗댄 문장을 쓰지 않는다. 읽는 법 한 줄만 예외다. 과장어, 느낌표, 줄표도 쓰지 않는다.
- 마지막 제목은 언제까지, 얼마를, 무엇을 부탁하는지 말한다. "감사합니다"로 닫지 않는다.

### 4.1 숫자 원장

- 매출 2016년 40억 원에서 2026년 2,600억 원(전망), 연평균 52%. 표지 열린 높이 = 2,600 ÷ 12,000 = 21.7%.
- 2036년 1조 2,000억 원 = 재생 공장 7,200(4.0만 톤 × 1,800만 원, 60%) + 기존 사업 4,800(40%).
- 2036년 발생량 21.0만 톤에서 처리 능력 9.5만 톤을 빼면 11.5만 톤.
- 1톤당 매출총이익 72만 원 = 600 × 12%, 450만 원 = 1,800 × 25%, 6.25배.
- 투자 5,400억 원 = 자체 현금 2,600(48%) + 공동투자 1,600(30%) + 차입 1,200(22%).
- 회수: 해마다 공장 매출 ÷ 1,800만 원 × 450만 원 × 72%가 배분할 현금이고, 누적 5,508억 원으로 2036년에 5,400억 원을 넘는다. 공동투자 몫은 1,600 ÷ 5,400 = 29.6%다. 나쁜 경우는 판매가 10% 하락(1톤당 이익 270만 원)이고 2036년 61.2%, 2039년에 회수한다.

## 5. 보존, 교체, 추가

- 보존: 색 변수, 글꼴, 머리말 자리, `sky`, `gap`, `word`, 16:9 무대 CSS, 조작 바, 넘김 스크립트, 인쇄 규칙.
- 교체: 회사 이름, 날짜, 제목, 부제, 출처, `DATA` 전체.
- 추가: 새 장은 §3의 구성을 복제하고 `ap-` id와 `draw()` 호출을 새 키로 하나 더 만든다.

## 6. 새 그림을 만들 때

값 하나마다 창 하나를 두고 열린 높이를 `값 ÷ 최댓값 × 높이`로 정한다. 지평선을 맞춘다. 높이로 나타내기 어려운 관계(조직도, 절차)는 그림을 억지로 만들지 말고 한 단 열린 띠 위에 짧은 글을 놓는다. 막대그래프, 원그래프, 카드 세 개 나열로 바꾸지 않는다.

## 7. 작업 절차

1. 부탁(언제까지, 얼마, 누구에게)을 한 문장으로 정한다.
2. 지금 값과 목표 값으로 표지의 열린 높이를 정하고 원장을 검산한다.
3. 장을 고르고 `DATA`, 제목, 부제, 출처를 채운다.
4. 1600×900으로 띄워 §9를 확인한다.

## 8. 자주 하는 실수

- 한 장 안의 창에 다른 눈금을 쓰기.
- 아래를 맞춘 막대로 바꾸기.
- 마지막 장 앞에서 화면을 꽉 채우기.
- 비어 있는 투자금을 정해진 것처럼 열어 두기. `open: false`로 둔다.
- 하늘 위에 `--milk` 글자를, 띠 위에 `--soot` 글자를 놓기.
- 예시의 회사 이름, 날짜, 출처 문장을 남기기.

## 9. 출력 계약과 점검표

응답은 전체 HTML, 한 줄 요약, 필요하면 가안으로 채운 값과 빈 값을 세 줄 안으로 적은 것이다. 길어서 끊기면 이어서 끝까지 낸다.

1. 열린 높이와 값이 맞고 읽는 법이 적혀 있는가.
2. 제목이 한 줄이고 합니다체인가. 미래 숫자에 목표나 전망이 붙었는가.
3. 요청 금액이 02, 09, 10, 11에서 같은가.
4. 회수 장에 나쁜 경우가 있는가.
5. 16px보다 작은 글자가 없는가.
6. 글자가 겹치거나 경계선에 걸리지 않는가. 항목 수를 바꾼 장을 눈으로 본다.
7. 예시 회사 이름과 날짜를 검색해 0건인가.

## 10. PPTX 출력 모드

- `python-pptx`, `Inches(13.333)` × `Inches(7.5)`. 1px(1600 기준)은 0.6pt다. 제목 28pt, 부제 14pt, 출처 10pt, 표지 제목 73pt다.
- 창은 사각형이나 자유형이고, 하늘은 세로 선형 그라디언트 5단(`--dusk`, `--dawn`, `--glow`, `--dawn`, `--dusk`)이다. 창이 좁으면 그라디언트의 가운데 구간 색만 쓴다.
- 08은 누적 영역형 자유형 두 개, 04는 자유형 하나와 꺾은선 두 개다. 숫자와 이름은 모두 텍스트 상자로 두어 편집할 수 있게 한다.
- 장 전체를 그림으로 박지 않는다.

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
<title>10년 비전과 공동투자 제안</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css">
<style>
  /* 비스타 시네마: 위아래 검은 띠 사이로 해 뜨는 하늘이 보인다. 열린 높이가 값이다.
     표지에서 화면의 5분의 1쯤 열려 있고, 마지막 장에서 처음으로 띠가 사라진다. */
  :root {
    --night: #0C0A0D;     /* 띠와 바탕 */
    --shade: #1C181D;     /* 아직 열리지 않은 창 */
    --glow: #FFF5DF;      /* 하늘 가운데(지평선) */
    --dawn: #FFD08E;      /* 하늘 중간, 결론 숫자 */
    --dusk: #F39A62;      /* 하늘 바깥 */
    --soot: #23130F;      /* 하늘 위 글자 */
    --milk: #F7F0E6;      /* 띠 위 글자 */
    --haze: #BDB2A7;      /* 띠 위 보조 글자 */
    --rim: #57504F;       /* 선과 눈금 */
    --font: 'Pretendard Variable', Pretendard, SL Malgun, -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
  }
  *, ::before, ::after { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { background: var(--night); }
  body { overflow: hidden; font-family: var(--font); -webkit-font-smoothing: antialiased; }
  .slide {
    position: absolute; inset: 0; overflow: hidden; background: var(--night); color: var(--milk);
    opacity: 0; visibility: hidden; transition: opacity .6s ease, visibility .6s; word-break: keep-all; font-variant-numeric: tabular-nums;
  }
  .slide.active { opacity: 1; visibility: visible; }
  .band-top { position: absolute; left: 5cqw; right: 5cqw; top: 7.2cqh; z-index: 2; }
  .say { font-size: 2.9cqw; font-weight: 600; letter-spacing: -.03em; line-height: 1.2; white-space: nowrap; }
  .what { position: absolute; left: 0; top: 9.1cqh; font-size: 1.45cqw; line-height: 1.4; font-weight: 500; letter-spacing: -.01em; color: var(--haze); white-space: nowrap; }
  .frame { position: absolute; left: 5cqw; right: 5cqw; top: 25cqh; bottom: 10.4cqh; }
  .frame svg, .whole { display: block; width: 100%; height: 100%; overflow: visible; }
  .whole { position: absolute; inset: 0; }
  .band-bot { position: absolute; left: 5cqw; bottom: 3.6cqh; width: 74cqw; font-size: 1.0625cqw; line-height: 1.45; color: var(--haze); z-index: 2; }
  svg text { font-family: var(--font); letter-spacing: -.015em; }
  .i-milk { fill: var(--milk); } .i-haze { fill: var(--haze); } .i-soot { fill: var(--soot); } .i-dawn { fill: var(--dawn); }
  .k-rim { stroke: var(--rim); } .k-dawn { stroke: var(--dawn); } .k-milk { stroke: var(--milk); } .k-soot { stroke: var(--soot); } .k-haze { stroke: var(--haze); }
  .sky-a { stop-color: var(--glow); } .sky-b { stop-color: var(--dawn); } .sky-c { stop-color: var(--dusk); }
  .shut { fill: var(--shade); }

  /* 01 표지, 11 마지막 */
  .first .org { position: absolute; left: 5cqw; top: 7.2cqh; font-size: 1.5cqw; font-weight: 700; max-width: 60cqw; white-space: nowrap; }
  .first .day { position: absolute; right: 5cqw; top: 7.4cqh; font-size: 1.25cqw; color: var(--haze); }
  .first h1 { position: absolute; left: 5cqw; top: 27cqh; transform: translateY(-50%); font-size: 7.6cqw; font-weight: 700; letter-spacing: -.055em; line-height: 1; white-space: nowrap; }
  .first h1.lit { top: 50cqh; color: var(--soot); }
  .first .aim { position: absolute; left: 5cqw; top: 67cqh; font-size: 2.1cqw; font-weight: 600; letter-spacing: -.025em; line-height: 1.45; }
  .first .key { position: absolute; left: 5cqw; bottom: 6.4cqh; font-size: 1.25cqw; color: var(--haze); }
  .last { background: var(--dawn); color: var(--soot); }
  .last h2 { position: absolute; left: 5cqw; top: 13cqh; font-size: 5.6cqw; font-weight: 700; letter-spacing: -.05em; line-height: 1.18; }
  .last .ask { position: absolute; left: 5cqw; right: 5cqw; bottom: 13cqh; display: grid; grid-auto-flow: column; grid-auto-columns: 1fr; gap: 3cqw; }
  .last .ask div { border-top: 3px solid var(--soot); padding-top: 1.7cqh; }
  .last .ask b { display: block; font-size: 2.3cqw; font-weight: 700; letter-spacing: -.035em; }
  .last .ask span { display: block; margin-top: .6cqh; font-size: 1.45cqw; line-height: 1.5; font-weight: 500; }
  .last .org { position: absolute; left: 5cqw; bottom: 4.4cqh; font-size: 1.15cqw; font-weight: 700; }

  /* 인쇄: 한 장에 한 쪽. 띠는 종이 색으로, 하늘은 그대로 찍는다 */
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
  <!-- 01 표지: 화면 높이 전체 = 2036년 목표, 열린 높이 = 지금 -->
  <section class="slide first active" data-title="표지" data-hd-skip>
    <svg class="whole" id="ap-open" viewBox="0 0 1600 900" role="img"></svg>
    <p class="org">솔빛머티리얼즈</p>
    <p class="day">2026년 12월 4일 · 창업 10주년 파트너의 날</p>
    <h1>2036 비전</h1>
    <p class="aim">10년 뒤 매출 1조 2,000억 원,<br>그 가운데 60%를 재생 공장에서 만드는 것이 목표입니다.</p>
    <p class="key" id="open-key"></p>
  </section>

  <!-- 02 결론 먼저 -->
  <section class="slide" data-title="결론">
    <header class="band-top"><h2 class="say" data-hd="title">재생 공장 세 곳을 함께 지을 파트너를 찾습니다</h2>
      <p class="what" data-hd="sub">지금 매출, 투자 계획, 오늘 부탁드릴 금액(억 원)</p></header>
    <div class="frame" data-hd="body"><svg id="ap-brief" viewBox="0 0 1440 581" role="img"></svg></div>
    <p class="band-bot">출처: 솔빛머티리얼즈 전략기획실, 2026년 11월. 매출은 2026년 연간 전망, 투자와 요청은 이사회 승인 계획입니다.</p>
  </section>

  <!-- 03 지난 10년 -->
  <section class="slide" data-title="10년 실적">
    <header class="band-top"><h2 class="say" data-hd="title">10년 전 40억 원이던 매출이 올해 2,600억 원이 될 전망입니다</h2>
      <p class="what" data-hd="sub">연간 매출(억 원, 2016~2026년, 2026년은 전망)</p></header>
    <div class="frame" data-hd="body"><svg id="ap-past" viewBox="0 0 1440 581" role="img"></svg></div>
    <p class="band-bot">출처: 솔빛머티리얼즈 감사보고서(2016~2024년), 2026년은 11월 연간 전망. 연평균 52% 늘었습니다.</p>
  </section>

  <!-- 04 시장 -->
  <section class="slide" data-title="시장">
    <header class="band-top"><h2 class="say" data-hd="title">2030년부터 폐배터리를 처리할 곳이 모자랄 전망입니다</h2>
      <p class="what" data-hd="sub">국내 폐배터리 발생량과 처리 능력(만 톤, 2026~2036년, 전망)</p></header>
    <div class="frame" data-hd="body"><svg id="ap-gap" viewBox="0 0 1440 581" role="img"></svg></div>
    <p class="band-bot">출처: 솔빛머티리얼즈 전략기획실 발생량 예측 모형, 2026년 10월. 처리 능력에는 솔빛의 계획 4.5만 톤이 들어 있습니다.</p>
  </section>

  <!-- 05 고객 -->
  <section class="slide" data-title="고객">
    <header class="band-top"><h2 class="say" data-hd="title">고객사 18곳 가운데 15곳이 계약 한 건으로 맡기고 싶어 합니다</h2>
      <p class="what" data-hd="sub">회수부터 원료 재공급까지 한 번에 계약하기를 원한 고객사(곳, 2026년 8~9월)</p></header>
    <div class="frame" data-hd="body"><svg id="ap-count" viewBox="0 0 1440 581" role="img"></svg></div>
    <p class="band-bot">출처: 솔빛머티리얼즈 고객 심층 면담 18곳. 바라는 방식을 물은 답이며, 아직 맺은 계약은 아닙니다.</p>
  </section>

  <!-- 06 전후: 단위 이익 -->
  <section class="slide" data-title="톤당 이익">
    <header class="band-top"><h2 class="say" data-hd="title">원료까지 회수하면 1톤당 이익이 6배를 넘습니다</h2>
      <p class="what" data-hd="sub">폐배터리 1톤당 매출총이익(만 원, 시범 라인 실측, 2026년 4~9월)</p></header>
    <div class="frame" data-hd="body"><svg id="ap-pair" viewBox="0 0 1440 581" role="img"></svg></div>
    <p class="band-bot">출처: 울산 시범 라인 실측. 지금은 매출 600만 원의 12%, 통합 공장은 1,800만 원의 25%입니다. 큰 공장에서는 달라질 수 있습니다.</p>
  </section>

  <!-- 07 일정 -->
  <section class="slide" data-title="일정">
    <header class="band-top"><h2 class="say" data-hd="title">2033년까지 공장 세 곳을 차례로 엽니다</h2>
      <p class="what" data-hd="sub">재생 공장의 누적 처리 능력과 건설 기간(만 톤, 2027~2036년, 계획)</p></header>
    <div class="frame" data-hd="body"><svg id="ap-steps" viewBox="0 0 1440 581" role="img"></svg></div>
    <p class="band-bot">출처: 솔빛머티리얼즈 공장 건설 기본계획, 2026년 11월</p>
  </section>

  <!-- 08 10년 뒤 -->
  <section class="slide" data-title="10년 뒤">
    <header class="band-top"><h2 class="say" data-hd="title">2036년 매출 목표의 60%가 새 공장에서 나옵니다</h2>
      <p class="what" data-hd="sub">재생 공장과 기존 사업의 연간 매출(억 원, 2026~2036년, 목표)</p></header>
    <div class="frame" data-hd="body"><svg id="ap-horn" viewBox="0 0 1440 581" role="img"></svg></div>
    <p class="band-bot">출처: 솔빛머티리얼즈 10개년 재무계획. 2036년 공장 매출은 4.0만 톤 × 톤당 1,800만 원이고, 고객사 10곳과의 장기 계약을 전제로 합니다.</p>
  </section>

  <!-- 09 조달 -->
  <section class="slide" data-title="투자금">
    <header class="band-top"><h2 class="say" data-hd="title">5,400억 원 가운데 1,600억 원이 아직 비어 있습니다</h2>
      <p class="what" data-hd="sub">재생 공장 세 곳의 투자금 마련 계획(억 원, %)</p></header>
    <div class="frame" data-hd="body"><svg id="ap-fund" viewBox="0 0 1440 581" role="img"></svg></div>
    <p class="band-bot">출처: 솔빛머티리얼즈 이사회 승인 투자계획, 2026년 11월</p>
  </section>

  <!-- 10 회수 -->
  <section class="slide" data-title="회수">
    <header class="band-top"><h2 class="say" data-hd="title">공동투자금 1,600억 원은 2036년에 회수할 전망입니다</h2>
      <p class="what" data-hd="sub">공동투자금 대비 누적 배분액(%, 2029~2036년, 전망)</p></header>
    <div class="frame" data-hd="body"><svg id="ap-back" viewBox="0 0 1440 581" role="img"></svg></div>
    <p class="band-bot" id="back-foot"></p>
  </section>

  <!-- 11 마지막: 띠가 사라지고 화면이 꽉 참 -->
  <section class="slide last" data-title="부탁" data-hd-skip>
    <svg class="whole" id="ap-full" viewBox="0 0 1600 900" role="img"></svg>
    <h2>2027년 3월까지<br>1,600억 원의 공동투자를<br>부탁드립니다.</h2>
    <div class="ask" id="ask"></div>
    <p class="org">솔빛머티리얼즈 전략기획실</p>
  </section>
</div>
<script>
(() => {
/* 넘김: 그리기보다 먼저 둔다 */
const reel = [...document.querySelectorAll('.sl-frame .slide')]; let at = 0;
window.showSlide = i => { at = Math.min(reel.length - 1, Math.max(0, i | 0)); reel.forEach((s, k) => s.classList.toggle('active', k === at)); };
addEventListener('keydown', e => {
  if (e.metaKey || e.ctrlKey || e.altKey || e.target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
  const to = { ArrowRight: at + 1, PageDown: at + 1, ' ': at + 1, ArrowLeft: at - 1, PageUp: at - 1, Home: 0, End: reel.length - 1 }[e.key];
  if (to !== undefined) { e.preventDefault(); showSlide(to); }
});
document.querySelector('.sl-frame').addEventListener('click', e => {
  if (e.target.closest('a, button, input, select, textarea, [contenteditable]')) return;
  const b = e.currentTarget.getBoundingClientRect(); showSlide(at + (e.clientX > b.left + b.width / 2 ? 1 : -1));
});

/* DATA: 그림의 숫자와 글은 모두 여기서 고친다. 제목, 부제, 출처의 숫자는 HTML에 있으니 함께 맞춘다.
   읽는 법: 위아래 검은 띠 사이가 열린 높이 = 값. 한 장 안의 창은 모두 같은 눈금이다.
   쓰지 않는 장은 section과 그 키를 함께 지운다. 키가 없으면 그리는 함수가 건너뛴다. */
const DATA = {
  open: { now: 2600, goal: 12000, label: '올해 2,600억 원', key: '열린 높이가 올해 매출 2,600억 원입니다. 화면이 다 열리면 2036년 목표 1조 2,000억 원입니다.' },
  brief: { unit: '억 원', rule: '열린 높이 = 금액', key: 2, items: [ { v: 2600, nm: '올해 매출', d: '2026년 전망' }, { v: 5400, nm: '공장 세 곳 투자', d: '2027~2033년' }, { v: 1600, nm: '오늘 부탁드릴 공동투자', d: '2027년 3월까지' } ] },
  past: { unit: '', rule: '열린 높이 = 연간 매출', items: [ { v: 40, l: '2016년' }, { v: 180, l: '2018년' }, { v: 520, l: '2020년' }, { v: 1100, l: '2022년' }, { v: 1900, l: '2024년' }, { v: 2600, l: '2026년' } ] },
  gap: { unit: '만 톤', rule: '빛이 든 곳 = 처리하지 못하는 양', up: '발생량', down: '처리 능력', miss: '모자란 양', none: '아직 여유가 있습니다',
    x: ['2026', '2028', '2030', '2032', '2034', '2036'], a: [1.8, 3.4, 7.2, 11.6, 16.8, 21.0], b: [4.0, 5.5, 7.0, 8.0, 8.8, 9.5] },
  count: { yes: 15, all: 18, unit: '곳', labels: ['계약 한 건을 원함', '나누어 맡기기를 원함'], quote: '회수부터 원료 재공급까지 계약 한 건으로 진행하기를 원합니다.', by: '완성차 고객사 구매 담당 임원, 2026년 9월 면담' },
  pair: { unit: '만 원', rule: '열린 높이 = 1톤당 매출총이익', times: '배', items: [ { v: 72, nm: '지금', d: '부수어 가루로 팝니다' }, { v: 450, nm: '통합 재생 공장', d: '금속 원료까지 뽑아냅니다' } ] },
  steps: { unit: '만 톤', rule: '열린 높이 = 누적 처리 능력, 점선 = 건설 기간', from: 2027, to: 2037, tick: '',   // at = 가동 시작, dig = 착공. 2029.25는 2029년 4월
    items: [ { dig: 2027.42, at: 2029.25, v: 1.5, nm: '울산 1호', d: '2027년 6월 착공' }, { dig: 2029.25, at: 2031.25, v: 3.0, nm: '새만금 2호', d: '2029년 착공' }, { dig: 2031.25, at: 2033.25, v: 4.5, nm: '포항 3호', d: '2031년 착공' } ] },
  horn: { unit: '억 원', rule: '열린 높이 = 연간 매출', nm: ['재생 공장', '기존 사업'], x: ['2026', '2028', '2030', '2032', '2034', '2036'], a: [0, 0, 1200, 3300, 5400, 7200], b: [2600, 3300, 3400, 3600, 4000, 4800] },
  fund: { unit: '억 원', rule: '열린 높이 = 마련할 방법이 정해진 금액', items: [   // open: false는 아직 비어 있는 몫
    { v: 2600, nm: '자체 현금', d: '2027~2032년 기존 사업에서 벌 것으로 보는 3,000억 원 가운데', open: true },
    { v: 1600, nm: '공동투자', d: '오늘 부탁드리는 몫. 원료를 먼저 공급받을 권리를 함께 드립니다', open: false },
    { v: 1200, nm: '차입', d: '정책금융 시설자금, 사전 승인 한도 1,800억 원', open: true } ] },
  back: { unit: '%', rule: '열린 높이 = 회수한 비율, 위아래 선에 닿으면 원금', ruleOpen: '열린 높이 = 회수한 비율', ruleBad: ', 점선 = 나쁜 경우', full: 100, x: ['2029', '2030', '2031', '2032', '2033', '2034', '2035', '2036'],
    a: [2, 6, 13.5, 24.5, 39, 57, 78, 102], b: [1.2, 3.6, 8.1, 14.7, 23.4, 34.2, 46.8, 61.2], nm: ['기준', '나쁜 경우'], note: '나쁜 경우(판매가 10% 하락)에는 2039년에 회수할 전망입니다',
    foot: '출처: 솔빛머티리얼즈 10개년 재무계획. 배분액은 공장 매출총이익에서 판매관리비와 세금(28%)을 뺀 현금에 지분 29.6%를 곱했습니다.' },
  full: { ask: [ ['이번 달', '실사 자료실을 엽니다. 재무계획과 시범 라인 기록을 모두 보실 수 있습니다.'], ['2027년 3월', '공동투자 1,600억 원의 계약을 맺습니다. 2036년 원금 회수가 목표입니다.'], ['2027년 6월', '울산 1호 공장을 착공합니다.'] ], alt: '띠가 모두 사라지고 해 뜨는 하늘이 화면을 채움' }
};

let DP = 0;   // 한 장의 값은 가장 긴 소수 자리에 맞춘다(2%와 13.5%가 있으면 2.0%와 13.5%)
const places = d => Math.max(0, ...[...(d.items || []).map(p => p.v), ...(d.a || []), ...(d.b || []), d.yes, d.all].map(v => v == null ? 0 : (String(v).split('.')[1] || '').length));
const n1 = v => Math.round(v * 10) / 10, com = v => v == null ? VOID : Number(v).toLocaleString('ko-KR', { minimumFractionDigits: DP, maximumFractionDigits: 6 }), amt = (v, u) => v == null ? VOID : glue(com(v), u);   // 단위는 값이 있을 때만 붙임
const safe = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const word = (x, y, t, z, o = {}) => `<text x="${n1(x)}" y="${n1(y)}" font-size="${n1(z)}" font-weight="${o.w || 500}" text-anchor="${o.a || 'middle'}" class="i-${o.c || 'milk'}">${safe(t)}</text>`;
/* 단위를 숫자에 붙인다. '$|M'처럼 |를 넣어 적으면 | 앞은 숫자 앞(부호 뒤)에, | 뒤는 숫자 뒤에 붙는다. 값과 단위 사이의 빈칸도 단위에 적는다. plain은 단위만 따로 적을 때 쓴다 */
const glue = (t, u) => { const [a, b] = String(u ?? '').split('|'); return b === undefined ? t + a : /\d/.test(t) ? String(t).replace(/^[+\-−]?/, s => s + a) + b : t; }, plain = u => String(u ?? '').replace('|', '');
/* 한자와 가나는 글자 크기만큼 넓고 빈칸 없이 이어진다. pieces는 줄을 나눌 토막과 토막을 잇는 글자를 돌려준다 */
const FULL = /[\u3000-\u9fff\uf900-\ufaff\uff00-\uff60]/, pieces = s => { s = String(s); if (!FULL.test(s) || /[가-힣]/.test(s) || !Intl.Segmenter) return [s.split(' '), ' ']; const L = []; for (const { segment: q } of new Intl.Segmenter(document.documentElement.lang || 'ja', { granularity: 'word' }).segment(s)) { const z = L[L.length - 1]; if (z && (/^[\s、。，．・：；！？）」』】〉》ー〜％%),.:;!?]/.test(q) || /[（「『【〈《(]$/.test(z) || (/[0-9][万亿億兆千百]?$/.test(z) && !/^[ぁ-んァ-ヶ]/.test(q)))) L[L.length - 1] += q; else L.push(q); } return [L, '']; };
const long = (t, z) => [...String(t)].reduce((a, c) => a + (/[MWmw]/.test(c) ? .88 : /[ -~]/.test(c) ? .56 : FULL.test(c) ? 1 : .9), 0) * z;
/* 그림에 스스로 쓰는 낱말. 바꾸려면 DATA.words에 같은 이름으로 적는다 */
const WORDS = { none: '자료 없음', now: '지금 값', goal: '목표', gap: '차이', same: '두 값이 같습니다', all: '전체', each: '창 1개 = ', at: '가동 시점', dig: '착공', run: '가동', sum: '누적', year: '년', undecided: '(미정)', comma: ', ', ...DATA.words }, VOID = WORDS.none;

/* 하늘: 지평선(cy)이 가장 밝고 위아래로 멀어질수록 붉다. reach는 그 장에서 가장 크게 열린 높이의 절반이라, 조금 열린 창에는 밝은 가운데만 보인다 */
const sky = (id, cy, reach) => `<defs><linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="${n1(cy - reach)}" x2="0" y2="${n1(cy + reach)}"><stop offset="0" class="sky-c"/><stop offset=".28" class="sky-b"/><stop offset=".5" class="sky-a"/><stop offset=".72" class="sky-b"/><stop offset="1" class="sky-c"/></linearGradient></defs>`;
/* 창 하나. 음수는 열리지 않고 점선 테두리의 높이로 크기만 보인다. 0과 자료 없음은 닫힌 실선이다 */
function gap(x, w, cy, h, id, v) {
  if (v == null || v === 0) return `<path d="M${n1(x)} ${n1(cy)}h${n1(w)}" class="k-rim" stroke-width="2"/>`;
  if (v < 0) return `<rect x="${n1(x)}" y="${n1(cy - h / 2)}" width="${n1(w)}" height="${n1(Math.max(4, h))}" fill="none" class="k-haze" stroke-width="2" stroke-dasharray="6 6"/>`;
  return `<rect x="${n1(x)}" y="${n1(cy - h / 2)}" width="${n1(w)}" height="${n1(Math.max(1.5, h))}" fill="url(#${id})"/>`;
}
const draw = (id, key, fn) => { const s = document.getElementById(id); if (!s || !DATA[key]) return; DP = places(DATA[key]); try { const r = fn(DATA[key], 'sk-' + key); s.innerHTML = r.svg; s.setAttribute('aria-label', r.alt); } catch (e) { console.warn(id, e); } };
const rule = t => word(0, 18, t, 20, { a: 'start', c: 'haze' });

draw('ap-open', 'open', (d, id) => {
  const sure = d.now != null && d.goal > 0, h = sure ? Math.max(0, Math.min(1, d.now / d.goal)) * 900 : 0, k = document.getElementById('open-key'), key = sure ? d.key : d.now == null ? `${WORDS.now} ${VOID}` : `${d.label}${WORDS.comma}${WORDS.goal} ${VOID}`; if (k) k.textContent = key;   // 지금 값이나 목표를 모르면 열지 않음
  const t = document.querySelector('.first h1'); if (t) t.classList.toggle('lit', h >= 150); const aim = document.querySelector('.first .aim'), end = (450 + h / 2) / 9; if (aim && h > 306) { const dark = h > 480; aim.style.top = (dark ? Math.min(76, end - 13) : end + 3).toFixed(1) + 'cqh'; if (dark) aim.style.color = 'var(--soot)'; } if (h > 690) document.querySelectorAll('.first .org, .first .day, .first .key').forEach(e => { const low = e.classList.contains('key'), out = 100 - end; if (out < 6) e.style.color = 'var(--soot)'; else e.style[low ? 'bottom' : 'top'] = Math.max(1.4, out - 4.6).toFixed(1) + 'cqh'; });   /* 빛이 넓어지면 설명을 띠 아래로 내리고, 내릴 자리가 없으면 띠 안에 어두운 글자로 둔다 */   // 넓게 열리면 제목이 빛 위에, 좁으면 위 띠에 놓임
  return { svg: sky(id, 450, 450) + gap(0, 1600, 450, h, id, d.now) + (h < 60 ? '' : word(1520, 464, d.label, 40, { a: 'end', w: 600, c: 'soot' })), alt: key };
});

/* 02, 03 값마다 창 하나. 가운데가 지평선이고 가장 큰 값이 H만큼 열린다. wide면 창을 붙이고 화면 양 끝까지 넓혀 한 화면이 차례로 열리는 것처럼 보인다 */
function row(d, id, H, cy, o) {
  const it = d.items, n = it.length, key = d.key == null ? n - 1 : d.key, top = Math.max(...it.map(p => Math.abs(p.v || 0))) || 1, g = o.wide ? 0 : Math.min(36, 220 / n), x0 = o.wide ? -80 : 0, w = ((o.wide ? 1600 : 1440) - g * (n - 1)) / n, k = H / top;
  let s = sky(id, cy, H / 2) + rule(d.rule);
  it.forEach((p, i) => {
    const x = x0 + i * (w + g), h = Math.abs(p.v || 0) * k, c = x + w / 2, on = i === key, t = amt(p.v, d.unit), z = p.v == null ? 20 : Math.min(on ? o.big : o.mid, w / long(t, 1) * .94), inside = p.v > 0 && h > z * 1.7 && o.inside;
    s += gap(x, w, cy, h, id, p.v) + word(c, inside ? cy + z * .36 : cy - h / 2 - 18, t, z, { w: 700, c: inside ? 'soot' : on ? 'dawn' : 'milk' });
    const l = p.nm || p.l; s += word(c, o.base, l, Math.min(on ? 28 : 24, w / long(l, 1) * .98), { w: on ? 700 : 600, c: on ? 'dawn' : 'milk' });
    if (p.d) s += word(c, o.base + 34, p.d, Math.min(20, w / long(p.d, 1) * .98), { c: 'haze' });
  });
  return { svg: s, alt: `${d.rule}: ${it.map(p => (p.nm || p.l) + ' ' + amt(p.v, d.unit)).join(WORDS.comma)}` };
}
draw('ap-brief', 'brief', (d, id) => row(d, id, 420, 262, { big: 60, mid: 60, inside: true, base: 520 }));
draw('ap-past', 'past', (d, id) => row(d, id, 400, 278, { big: 64, mid: 36, base: 540, inside: true, wide: true }));

/* 04 두 선 사이로 빛이 든다. 위 띠의 끝이 발생량, 아래 띠의 끝이 처리 능력이고 발생량이 더 클 때만 열린다 */
draw('ap-gap', 'gap', (d, id) => {
  const n = d.x.length, X = i => 60 + i * (1010 / Math.max(1, n - 1)), A = d.x.map((_, i) => d.a[i] ?? null), C = d.x.map((_, i) => d.b[i] ?? null), all = [...A, ...C, 0].filter(v => v != null), hi = Math.max(...all), lo = Math.min(...all), k = 440 / (hi - lo || 1), Y = v => 60 + (hi - v) * k, runs = []; let P = [];
  /* 두 선의 값이 이어지는 구간에만 빛을 칠한다. 한쪽이라도 비면 끊는다 */
  for (let i = 0; i < n; i++) {
    if (A[i] == null || C[i] == null) { if (P.length) runs.push(P); P = []; continue; }
    P.push([X(i), A[i], C[i]]); if (i === n - 1 || A[i + 1] == null || C[i + 1] == null) continue;
    const f = A[i] - C[i], g = A[i + 1] - C[i + 1]; if (f * g < 0) { const t = f / (f - g), m = A[i] + (A[i + 1] - A[i]) * t; P.push([X(i) + (X(i + 1) - X(i)) * t, m, m]); }
  }
  if (P.length) runs.push(P);
  const area = P => { const lit = P.map(([x, a, b]) => [x, Math.max(a, b), b]); return `<polygon points="${lit.map(p => `${n1(p[0])},${n1(Y(p[1]))}`).concat([...lit].reverse().map(p => `${n1(p[0])},${n1(Y(p[2]))}`)).join(' ')}" fill="url(#${id})"/>`; };
  const ea = A[n - 1], eb = C[n - 1], sure = ea != null && eb != null, ha = Y(ea ?? eb ?? 0), hb = Y(eb ?? ea ?? 0), mid = (ha + hb) / 2, m = sure ? +(ea - eb).toFixed(6) : null;
  const line = (v, c, w) => { const parts = [[]]; v.forEach((q, i) => q == null ? parts.push([]) : parts[parts.length - 1].push([n1(X(i)), n1(Y(q))])); return parts.filter(p => p.length).map(p => p.length > 1 ? `<polyline points="${p.map(q => q.join(',')).join(' ')}" fill="none" class="k-${c}" stroke-width="${w}"/>` : `<path d="M${p[0][0] - 7} ${p[0][1]}h14" class="k-${c}" stroke-width="${w + 3}"/>`).join(''); };
  let s = sky(id, mid, Math.max(40, Math.abs(hb - ha) / 2)) + rule(d.rule) + `<path d="M60 ${n1(Y(0))}H1070" class="k-rim" stroke-width="1.5"/>` + runs.map(area).join('') + line(A, 'milk', 4) + line(C, 'haze', 3);
  d.x.forEach((t, i) => s += word(X(i), 552, t, 20, { c: 'haze' }));
  const far = Math.abs(ha - hb) > 150, over = !sure || ea >= eb, ya = far ? ha + 10 : mid - (over ? 80 : -92), yb = far ? hb + 10 : mid + (over ? 92 : -80);
  s += word(1100, ya, `${d.up} ${com(ea)}`, 26, { a: 'start', w: 700 }) + word(1100, yb, `${d.down} ${com(eb)}`, 26, { a: 'start', w: 600, c: 'haze' });
  s += !sure ? word(1100, mid + 8, `${WORDS.gap} ${VOID}`, 24, { a: 'start', c: 'haze' }) : m > 0 ? word(1100, mid + 2, glue(com(m), d.unit), 62, { a: 'start', w: 700, c: 'dawn' }) + word(1100, mid + 36, d.miss, 22, { a: 'start', c: 'milk' }) : word(1100, mid + 8, m < 0 ? d.none : WORDS.same, 26, { a: 'start', w: 700, c: 'dawn' });
  return { svg: s, alt: `${d.x[n - 1]} ${d.up} ${amt(ea, d.unit)}${WORDS.comma}${d.down} ${amt(eb, d.unit)}` };
});

/* 05 고객사 하나가 창 하나. 원하면 열리고 아니면 닫힌다 */
draw('ap-count', 'count', (d, id) => {
  const free = d.yes == null, whole = d.all != null, all = Math.max(1, whole ? d.all : d.yes || 1), one = Math.ceil(all / 40), n = Math.ceil(all / one), yes = d.yes > 0 ? Math.max(1, Math.round(Math.min(all, d.yes) / one)) : 0, g = Math.min(18, 300 / n), w = (1440 - g * (n - 1)) / n, cy = 186, H = 300;
  let s = sky(id, cy, H / 2);
  for (let i = 0; i < n; i++) if (whole || !free) s += free ? gap(i * (w + g), w, cy, H, id, -1) : i < yes ? gap(i * (w + g), w, cy, H, id, 1) : `<rect x="${n1(i * (w + g))}" y="${cy - H / 2}" width="${n1(w)}" height="${H}" class="shut"/>` + gap(i * (w + g), w, cy, 0, id, 0);
  const cut = yes * (w + g), unitNote = one > 1 ? ` (${WORDS.each}${amt(one, d.unit)})` : '';
  s += word(0, 388, `${d.labels[0]} ${amt(d.yes, d.unit)}${unitNote}`, 28, { a: 'start', w: 700, c: 'dawn' });
  if (!whole || free) s += word(1440, 388, `${WORDS.all} ${amt(d.all, d.unit)}`, 24, { a: 'end', w: 600, c: 'haze' });
  else if (d.all > d.yes) s += word(1440, 388, `${d.labels[1]} ${amt(+(d.all - d.yes).toFixed(6), d.unit)}`, 24, { a: 'end', w: 600, c: 'haze' });
  s += word(0, 482, `“${d.quote}”`, Math.min(38, 1440 / long(d.quote, 1) * .95), { a: 'start', w: 600 }) + word(0, 528, d.by, 21, { a: 'start', c: 'haze' });
  return { svg: s, alt: `${WORDS.all} ${amt(d.all, d.unit)}${WORDS.comma}${d.labels[0]} ${amt(d.yes, d.unit)}` };
});

/* 06 전후: 같은 눈금의 창 둘. 가운데 지평선을 맞춘다 */
draw('ap-pair', 'pair', (d, id) => {
  const [a, b] = d.items, top = Math.max(Math.abs(a.v || 0), Math.abs((b || a).v || 0)) || 1, k = 430 / top, cy = 270, w0 = 620, x1 = 1440 - w0;   // 높이만 값이므로 두 면의 폭은 같다
  let s = sky(id, cy, 215) + rule(d.rule);
  (b ? [[a, 0, w0], [b, x1, w0]] : [[a, 0, 1440]]).forEach(([p, x, w], i) => { const h = Math.abs(p.v || 0) * k, z = i ? 104 : 72, inside = p.v > 0 && h > z * 1.6, t = amt(p.v, d.unit);
    s += gap(x, w, cy, h, id, p.v) + word(x + w / 2, inside ? cy + z * .36 : cy - h / 2 - 24, t, p.v == null ? 34 : z, { w: 700, c: inside ? 'soot' : 'milk' }) + word(x, 528, p.nm, 28, { a: 'start', w: 700, c: i ? 'dawn' : 'milk' }) + word(x + long(p.nm, 28) + 26, 528, p.d, 21, { a: 'start', c: 'haze' }); });
  const r = b && a.v > 0 && b.v > 0 ? b.v / a.v : null; if (r) s += word(720, 282, n1(r) + d.times, 30, { w: 700, c: 'dawn' });
  return { svg: s, alt: d.items.slice(0, 2).map(p => `${p.nm} ${amt(p.v, d.unit)}`).join(WORDS.comma) };
});

/* 07 일정: 가로가 시간, 열린 높이가 누적 능력. 가동하는 때마다 화면이 한 단씩 열린다 */
draw('ap-steps', 'steps', (d, id) => {
  const lost = d.items.filter(p => p.at == null), it = d.items.filter(p => p.at != null), marks = d.items.flatMap(p => [p.dig, p.at]).filter(v => v != null), from = d.from ?? Math.floor(Math.min(...marks, 1e4)), to = d.to ?? Math.ceil(Math.max(...marks, from) + 1), X = t => (t - from) / (to - from || 1) * 1440, top = Math.max(...it.map(p => p.v || 0), 0) || 1, H = 360, cy = 236, k = H / top, n = it.length;
  let s = sky(id, cy, H / 2) + rule(d.rule) + `<path d="M-80 ${cy}H1520" class="k-rim" stroke-width="2"/>` + (lost.length ? word(1440, 18, `${WORDS.at} ${VOID}: ${lost.map(p => `${p.nm} ${amt(p.v, d.unit)}`).join(WORDS.comma)}`, 20, { a: 'end' }) : '');
  it.forEach((p, i) => { const x = X(p.at), e = i < n - 1 ? X(it[i + 1].at) : 1520, h = Math.abs(p.v || 0) * k; if (e > x) s += gap(x, e - x, cy, h, id, p.v); });
  it.forEach((p, i) => { const x = X(p.at), e = i < n - 1 ? X(it[i + 1].at) : 1440, h = Math.max(0, p.v || 0) * k, on = i === n - 1, told = amt(p.v, d.unit), z = Math.min(on ? 76 : 44, h * .5, (e - x) / long(told, 1) * .9), fits = z >= 20;
    s += word((x + e) / 2, fits ? cy + z * .36 : cy - h / 2 - 14, told, Math.max(20, z), { w: 700, c: fits ? 'soot' : 'milk' });
    const cold = p.dig == null, side = cold ? 'end' : 'start', lx = cold ? x - 12 : X(p.dig), y = 470 + (n > 5 ? (i % 2) * 44 : 0); s += (cold ? '' : `<path d="M${n1(lx)} ${y - 26}H${n1(x)}" class="k-dawn" stroke-width="3" stroke-dasharray="4 7"/>`) + `<path d="M${n1(x)} ${y - 34}v16" class="k-dawn" stroke-width="3"/>` + word(lx, y + 6, p.nm, n > 5 ? 19 : 24, { a: side, w: 700 }) + (n > 5 ? '' : word(lx, y + 36, cold ? `${WORDS.dig} ${VOID}` : p.d, 19, { a: side, c: 'haze' })); });
  const yrs = marks.length || d.from != null ? Math.floor(to - from) : 0, step = Math.ceil(yrs / 14) || 1; for (let t = 0; t < yrs; t += step) s += word(X(from + t) + (n1(1440 / yrs) * Math.min(step, 1)) / 2, 566, from + t + (d.tick || ''), 19, { c: 'haze' });
  return { svg: s, alt: `${d.rule}: ${d.items.map(p => `${p.nm} ${WORDS.run} ${p.at == null ? VOID : Math.floor(p.at) + WORDS.year}${WORDS.comma}${WORDS.sum} ${amt(p.v, d.unit)}`).join(WORDS.comma)}` };
});

/* 08 두 몫이 쌓인 채 넓어지는 화면. 위아래로 같은 만큼 열리므로 열린 높이가 합계다. 위 몫 a, 아래 몫 b */
draw('ap-horn', 'horn', (d, id) => {
  const n = d.x.length, X = i => i ? i * (1130 / Math.max(1, n - 1)) : -80, A = d.x.map((_, i) => d.a[i] ?? null), C = d.x.map((_, i) => d.b[i] ?? null), sure = i => A[i] != null && C[i] != null, real = i => sure(i) ? A[i] + C[i] : null, sum = d.x.map((_, i) => sure(i) ? Math.max(0, A[i]) + Math.max(0, C[i]) : 0), top = Math.max(...sum) || 1, k = 470 / top, cy = 268, T = i => cy - sum[i] * k / 2, M = i => T(i) + (sure(i) ? Math.max(0, A[i]) * k : 0), B = i => cy + sum[i] * k / 2, L = n - 1;
  /* 두 몫을 모두 아는 해끼리만 잇는다. 하나라도 비면 화면을 끊고 "자료 없음"을 적는다 */
  const runs = [[]]; d.x.forEach((_, i) => sure(i) ? runs[runs.length - 1].push(i) : runs.push([]));
  let s = sky(id, cy, 235) + rule(d.rule) + runs.filter(r => r.length).map(r => r.length > 1 ? `<polygon points="${r.map(i => `${n1(X(i))},${n1(T(i))}`).concat([...r].reverse().map(i => `${n1(X(i))},${n1(B(i))}`)).join(' ')}" fill="url(#${id})"/><polyline points="${r.map(i => `${n1(X(i))},${n1(M(i))}`).join(' ')}" fill="none" class="k-soot" stroke-width="3"/>` : `<path d="M${n1(Math.max(4, X(r[0])))} ${n1(T(r[0]))}V${n1(B(r[0]))}" class="k-milk" stroke-width="6"/>`).join('');
  d.x.forEach((_, i) => { if (i && !sure(i)) s += word(Math.min(1080, X(i)), cy + 7, VOID, 18, { c: 'haze' }); });
  s += (sure(L) ? `<path d="M1130 ${n1(T(L))}v${n1(sum[L] * k)}" class="k-milk" stroke-width="4"/>` : '') + word(n > 1 ? 0 : 20, cy + 12, com(real(0)), sure(0) ? 34 : 20, { a: 'start', w: 700, c: sum[0] * k > 50 && sure(1) ? 'soot' : 'milk' });
  const plain = sure(L) && A[L] >= 0 && C[L] >= 0 && sum[L] > 0; let prev = -1e3;
  [[A, d.nm[0], T, M], [C, d.nm[1], M, B]].forEach(([v, nm, p, q], j) => { const c = Math.max(sure(L) ? (p(L) + q(L)) / 2 : cy + (j ? 80 : -60), prev + 118); prev = c; s += word(1160, c - 4, nm, 24, { a: 'start', w: 700, c: j ? 'milk' : 'dawn' }) + word(1160, c + 36, amt(v[L], d.unit), v[L] == null ? 24 : 34, { a: 'start', w: 700, c: j ? 'milk' : 'dawn' }) + (plain ? word(1160, c + 68, Math.round(v[L] / sum[L] * 100) + '%', 22, { a: 'start', c: 'haze' }) : ''); });
  if (n > 1 && sure(L)) { const near = sure(L - 1) ? L - 1 : L, up = Math.min(M(L), M(near)) - 28, dn = Math.max(M(L), M(near)) + 70, room = up - T(L) > 110;   // 합계는 두 몫의 경계선을 피해 넓은 쪽에 적음
    s += word(1108, room ? Math.min(up, cy + 24) : dn, com(real(L)), 68, { a: 'end', w: 700, c: sure(L - 1) ? 'soot' : 'milk' }); }
  d.x.forEach((t, i) => s += word(Math.max(0, X(i)), 556, t, 20, { a: i ? i === L ? 'end' : 'middle' : 'start', c: 'haze' }));
  return { svg: s, alt: `${d.x[0]} ${amt(real(0), d.unit)}${WORDS.comma}${d.x[L]} ${amt(real(L), d.unit)}. ${d.nm[0]} ${amt(A[L], d.unit)}` };
});

/* 09 조달: 화면을 금액대로 나눔. 정해진 몫은 열리고 비어 있는 몫은 닫혀 있음 */
draw('ap-fund', 'fund', (d, id) => {
  const it = d.items, sum = it.reduce((a, p) => a + Math.max(0, p.v || 0), 0) || 1, whole = it.every(p => p.v != null), H = 530, y0 = 34, n = it.length; let y = y0, s = sky(id, y0 + H / 2, H / 2) + rule(d.rule);
  const thin = it.some(p => Math.max(0, p.v || 0) / sum * H < 30), step = H / n;   // 얇은 몫이 있으면 창은 왼쪽에 두고 글은 같은 간격으로 늘어놓아 선으로 잇는다
  it.forEach(p => { const h = Math.max(0, p.v || 0) / sum * H, c = y + h / 2, z = Math.min(56, h * .5), i = p.open ? 'soot' : 'dawn', pc = whole ? Math.round((p.v || 0) / sum * 100) + '%' : '',   // 모르는 몫이 있으면 비중을 적지 않음
       tight = h < 84;
    if (thin) { const ty = y0 + step * (it.indexOf(p) + .5), q = Math.min(26, step * .62), box = `x="-80" y="${n1(y)}" width="560" height="${n1(Math.max(2, h - 3))}"`, col = p.open ? 'milk' : 'dawn';
      s += (!(p.v > 0) ? '' : p.open ? `<rect ${box} fill="url(#${id})"/>` : `<rect ${box} fill="none" class="k-dawn" stroke-width="2" stroke-dasharray="8 6"/>`) + (p.v == null ? '' : `<path d="M486 ${n1(c)}L600 ${n1(ty)}" class="k-rim" stroke-width="1.5"/>`) + word(616, ty + q * .35, p.nm, q, { a: 'start', w: 700, c: col }) + word(1322, ty + q * .35, amt(p.v, d.unit), q, { a: 'end', w: 700, c: col }) + word(1440, ty + q * .35, pc, q * .85, { a: 'end', c: 'haze' }); y += h; return; }
    s += p.open ? `<rect x="-80" y="${n1(y)}" width="1600" height="${n1(Math.max(1, h - 4))}" fill="url(#${id})"/>` : `<rect x="-76" y="${n1(y + 2)}" width="1592" height="${n1(Math.max(1, h - 8))}" class="shut"/><rect x="-40" y="${n1(y + 2)}" width="1520" height="${n1(Math.max(1, h - 8))}" fill="none" class="k-dawn" stroke-width="3" stroke-dasharray="10 8"/>`;
    const nz = Math.max(16, Math.min(34, h * .42)); s += word(0, tight ? c + nz * .34 : h < 112 ? c - 8 : c - 6, p.nm, nz, { a: 'start', w: 700, c: i }) + (tight ? '' : word(0, h < 112 ? c + 24 : c + 32, p.d, h < 112 ? 19 : 21, { a: 'start', w: 500, c: p.open ? 'soot' : 'milk' }));
    s += word(1322, c + Math.max(18, z) * .34, amt(p.v, d.unit), Math.max(18, z), { a: 'end', w: 700, c: i }) + word(1440, c + Math.max(18, z) * .34, pc, Math.max(17, z * .5), { a: 'end', w: 600, c: i }); y += h; });
  return { svg: s, alt: it.map(p => `${p.nm}${p.open ? '' : WORDS.undecided} ${amt(p.v, d.unit)}`).join(WORDS.comma) };
});

/* 10 회수: 해마다 창이 열려 100%에 닿으면 원금을 되찾은 것. 가운데 점선 창이 나쁜 경우 */
draw('ap-back', 'back', (d, id) => {
  const n = d.x.length, aim = d.full > 0, A = d.x.map((_, i) => d.a[i] ?? null), end = d.b ? d.b[n - 1] ?? null : null, top = Math.max(d.full || 0, ...A.map(v => Math.abs(v || 0)), end || 0) || 1, H = 372, cy = 296, k = H / top, x0 = -80, w = 1600 / n, F = (d.full || 0) * k / 2, key = aim ? A.findIndex(v => v != null && v >= d.full) : -1;
  let s = sky(id, cy, H / 2) + rule((aim ? d.rule : d.ruleOpen || d.rule.split(',')[0]) + (d.b && end != null ? d.ruleBad || '' : '')) + word(1440, 18, d.note || '', 21, { a: 'end', w: 600 });
  if (aim) s += `<path d="M-80 ${n1(cy - F)}H1520M-80 ${n1(cy + F)}H1520" class="k-milk" stroke-width="2"/>`;
  /* 값은 늘 띠 위에 적는다. 나쁜 경우는 마지막 해에만 점선 창으로 보인다 */
  d.x.forEach((t, i) => { const x = x0 + i * w, c = x + w / 2, v = A[i], h = Math.abs(v || 0) * k, on = i === key, z = Math.min(on ? 44 : 28, w / long(amt(v, d.unit), 1) * (on ? .76 : .9)), up = cy - Math.max(h, i === n - 1 && end > 0 ? end * k : 0) / 2 - 12, y = aim && Math.abs(up - z * .36 - (cy - F)) < z * .5 + 4 ? Math.min(up, cy - F - 10) : up;
    s += gap(x, w, cy, h, id, v) + word(c, y, amt(v, d.unit), z, { w: 700, c: on ? 'dawn' : 'milk' }) + word(c, 526, t, on ? 26 : 21, { w: on ? 700 : 500, c: on ? 'dawn' : 'haze' }); });
  if (d.b) { const x = x0 + (n - 1) * w, c = x + w / 2, bh = Math.max(0, end || 0) * k, a = (A[n - 1] || 0) * k, t = amt(end, d.unit), room = bh > 76, inset = Math.min(30, w * .16), dark = bh <= a, q = room ? cy - 6 : 556;
    if (bh > 3) s += `<rect x="${n1(x + inset)}" y="${n1(cy - bh / 2)}" width="${n1(w - inset * 2)}" height="${n1(bh)}" fill="none" class="k-${dark ? 'soot' : 'haze'}" stroke-width="3" stroke-dasharray="7 6"/>`;
    s += room ? word(c, q, d.nm[1], Math.min(21, (w - inset * 2) / long(d.nm[1], 1) * .84), { w: 600, c: a > 60 ? 'soot' : 'milk' }) + word(c, q + 32, t, Math.min(28, (w - inset * 2) / long(t, 1) * .84), { w: 700, c: a > 60 ? 'soot' : 'milk' }) : word(1440, q, `${d.nm[1]} ${t}`, 20, { a: 'end', c: 'milk' }); }
  const f = document.getElementById('back-foot'); if (f) f.textContent = d.foot;
  return { svg: s, alt: `${d.nm[0]} ${d.x[n - 1]} ${amt(A[n - 1], d.unit)}${WORDS.comma}${d.nm[1]} ${amt(end, d.unit)}. ${d.note || ''}` };
});

draw('ap-full', 'full', (d, id) => {
  const b = document.getElementById('ask'); if (b) b.innerHTML = d.ask.map(p => `<div><b>${safe(p[0])}</b><span>${safe(p[1])}</span></div>`).join('');
  return { svg: sky(id, 450, 450) + gap(0, 1600, 450, 900, id, 1), alt: d.alt };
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


