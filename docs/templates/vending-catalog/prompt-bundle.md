# 신제품 출시와 발주 제안(Product Catalog) 슬라이드 프롬프트

## 0. 이 문서를 받았을 때 먼저 할 일

이 문서 하나에 `신제품 출시와 발주 제안(Product Catalog)` 템플릿으로 슬라이드를 만드는 데 필요한 것이 모두 들어 있다. §1부터는 규칙이고, 실제 디자인은 부록 A의 원본 HTML이다. 다른 파일이나 URL을 찾지 않는다.

1. 덱은 부록 A의 HTML을 복제해서 만든다. 바꾸는 것은 텍스트, 숫자, 차트 값, 슬라이드 수다. `<style>`의 CSS, 클래스 이름, 장식 요소, 스크립트는 그대로 둔다.
2. 본문 규칙만 보고 CSS를 새로 쓰지 않는다. 본문에는 클래스 이름만 있고, 그 모양을 그리는 CSS는 부록 A에만 있다.
3. 본문에서 말하는 "템플릿 HTML", "사용자가 준 HTML", "URL"은, 사용자가 따로 주지 않았다면 부록 A를 뜻한다. 자연어 브리프만 받아도 부록 A에서 출발한다.
4. 이미 만든 다른 덱을 이 디자인으로 바꿔 달라는 요청이면, 그 덱의 HTML 구조를 재사용하지 않는다. 제목, 숫자, 출처 같은 내용만 뽑아 부록 A의 레이아웃에 다시 채운다.
5. 템플릿에 없는 레이아웃이 필요하면 본문의 확장 규칙대로, 부록 A의 CSS 변수와 클래스 문법으로 만든다. 다른 디자인을 들여오지 않는다.
6. 산출물은 HTML 한 파일이 기본이다. 사용자가 PPTX나 파워포인트를 명시할 때만 본문의 PPTX 규칙을 따른다.
7. 슬라이드는 16:9다. 부록 A는 모든 내용을 16:9 무대(`<div class="sl-frame">`) 안에 두고, 창 비율이 달라도 무대 바깥은 검정으로 칠한다. 이 무대와 우측 하단 조작 바(`.sl-fs.sl-nav`: 이전, 쪽수, 다음, 전체화면, F 키)를 그대로 둔다. 화면에서는 조작 바 코드가 모든 장을 16:9 칸에 세로로 쌓아 스크롤로 넘기게 하고, 전체화면에서 한 장씩 발표하게 한다. 새 덱도 `window.showSlide(i)`(0부터, 현재 장 번호를 갱신)를 두고, 한 장에 필요한 요소는 모두 그 장 안에 둔다. 새 슬라이드의 크기 단위는 창 기준인 vw, vh가 아니라 무대 기준인 cqw, cqh를 쓴다.
8. 헤드라인은 `~함`·`~임`으로 끝낸다(예: "2026년 1~8월 매출은 전년 대비 5.9% 증가함", "인건비 비중이 3분기 연속 하락함"). 본문 문장은 명사형 종결로 맞추되, `~함`·`~임`과 함께 동사와 형용사의 명사형 `~(으)ㅁ`(있음, 없음, 막음, 메움, 나눔)도 허용한다. 라벨과 카드 제목은 명사형으로 쓴다. 콘텐츠 장의 서브타이틀은 문장이 아니라 명사형이다. 무엇을, 어떤 단위로, 언제 기준으로 보여 주는지 적는다(예: "제품군별 3개년 기여 이익(억 원, 2026~2028년)"). "기여는 첫해 -12억 원임" 같은 문장은 서브타이틀에 두지 않고 콘텐츠 영역의 주석이나 요약 줄로 옮긴다. 헤드라인은 헤더 위쪽, 서브타이틀은 콘텐츠 영역 바로 위(1600×900 기준 44~52px 간격)에 두고, 헤드라인은 한 줄을 원칙으로 하고(넘치면 글자를 줄이지 말고 문장을 줄인다), 1600×900 기준 44~48px 굵게(700 이상) 쓴다. 서브타이틀은 22~26px, 굵기 700, 덱의 본문 잉크색(회색이나 강조색이 아님)이다. 헤드라인과 서브타이틀 사이는 32px 이상 띄운다. 서브타이틀이 헤드라인이나 콘텐츠의 제목(차트, 표, 카드 제목)과 같은 말을 되풀이하면 그 장은 예외로 서브타이틀을 두지 않는다(슬라이드에 data-hd-nosub, 헤드라인과 콘텐츠 위치는 그대로). 헤드라인 위치, 서브타이틀 위치, 콘텐츠 영역의 세로 시작선과 끝선은 덱 안의 모든 콘텐츠 장에서 같다. 표지의 덱 제목만은 문장이 아닌 명사구로 쓰고(예: "구매 혁신 전략"), 표지의 주장은 표지 부제에 둔다. 본문이나 부록 A의 예시가 `~습니다`로 되어 있어도 이 규칙을 따른다. 예외는 둘이다. 사용자가 `~습니다`를 명시할 때, 그리고 사람의 말(편지 본문, 직접 인용, 사과, 감사와 끝인사)이다. 사람의 말은 높임말 `~습니다`로 쓴다("감사함"이 아니라 "감사합니다"). 디자인이 가벼워도 문장은 임원에게 보고하는 전문적인 말투로 쓴다. 구어, 느낌표, 말장난, 감성 문구를 쓰지 않고, 대상과 수치와 비교 기준을 적는다.
9. 슬라이드 안에는 쪽 번호("04 / 10" 같은 것)와 장 번호를 두지 않는다. 쪽수는 화면 오른쪽 아래 조작 바에만 보인다. 타임코드, 버전 번호, 호수처럼 내용과 무관한 장식용 메타도 넣지 않는다. 다른 장을 가리킬 때는 장 이름을 쓴다.
10. 주석, 출처, 각주는 1600×900 기준 14px 이상으로 하고(부록 A의 크기를 그대로 쓴다. 굵기 400, 보조 회색), 그 밖의 읽는 글자는 라벨과 눈금까지 16px 이상이다. 자리가 모자라면 글자를 줄이지 말고 문구를 덜어 낸다. 글꼴은 Pretendard 하나다(`'Pretendard Variable', Pretendard, sans-serif`). 위계는 굵기와 크기로 만들고, 표와 지표의 숫자에는 `font-variant-numeric: tabular-nums`를 준다.
11. 회사 이름과 로고 자리에는 사용자의 회사를 넣는다. 부록 A에 나오는 회사와 부서 이름은 모두 지어낸 견본이므로 결과물에 남기지 않는다. `<title>`, 그림의 `aria-label`, 스크립트 안의 글자까지 찾아 바꾼다. 사용자가 회사 이름을 주지 않으면 그 요소를 지운다. 예시에 나오는 회사명, 인명, 숫자, 출처도 모두 사용자의 내용으로 바꾼다. 본문의 `{회사 이름}`은 이 자리를 뜻한다.
12. 사용자가 주제나 내용을 주지 않고 이 문서만 보냈으면 되묻기 전에, 이 템플릿이 맞는 상황으로 가상의 주제를 하나 정해 5장짜리 견본 덱을 먼저 만든다. 표지에 가상 데이터임을 밝힌다. 그다음 주제, 청중, 장수, 꼭 넣을 숫자를 알려 달라고 짧게 묻는다.
13. 사용자가 주제를 하나라도 주면 되묻지 말고 첫 답에서 완성된 HTML을 낸다. 본문의 "모호하면 한 번 되묻는다", "자료를 먼저 요청한다", "이런 발표에는 이 템플릿을 고르지 않는다"보다 이 규칙이 앞선다. 주제가 템플릿의 원래 쓰임과 다르거나 숫자가 적어도, 받은 내용으로 채울 수 있는 레이아웃을 골라 만들고 맞지 않는 장과 그 스크립트는 뺀다. 장은 `<section>`을 지워서 뺀다. 그 장의 그리기 함수는 그릴 자리가 없으면 스스로 건너뛰므로 그대로 두어도 된다. 함수를 지울 때는 그것을 부르는 줄도 함께 지우고, 다른 장이 함께 쓰는 함수인지 먼저 확인한다. 사용자가 숫자를 하나도 주지 않고 주제만 주었으면 가상 데이터로 끝까지 채우고, 표지와 출처 줄에 가상 데이터라고 적는다. 숫자를 일부라도 주었으면 주지 않은 숫자는 지어내지 않고 빼거나 "확인 필요"로 적는다. 본문이 다르게 말해도 이 기준을 따른다. 장수가 없으면 내용에 맞게 정한다. 더 받으면 좋은 자료는 HTML 뒤에 세 줄 안으로 적는다.
14. 결과를 한 번에 낼 분량이 걱정되면 쓰지 않는 슬라이드의 HTML은 뺀다. `<style>`과 스크립트는 줄이거나 "나머지는 같음"이라고 생략하지 않는다. 예외는 뺀 장에만 쓰던 그리기 함수, 그 호출, 쓰지 않는 `DATA` 항목이고, 이것은 분량을 줄이려고 함께 지울 수 있다. 여러 장이 함께 쓰는 함수는 남긴다. 답이 중간에 끊겨 이어 쓸 때는 앞 답의 마지막 글자 바로 다음 글자부터 쓴다. 이미 쓴 글자를 한 글자도 되풀이하지 않고, 인사말이나 코드 블록 표시도 새로 붙이지 않는다. 앞뒤 답을 그대로 이어 붙였을 때 한 파일이 되어야 한다. 파일을 다룰 수 있는 환경이면 부록 A를 파일로 저장한 뒤 고친다.
15. 덱의 언어는 사용자가 말한 언어를 따르고, 말하지 않았으면 사용자가 내용을 쓴 언어를 따른다. 이 문서가 한국어라는 까닭으로 한국어 덱을 내지 않는다. HTML 앞뒤의 설명도 같은 언어로 쓴다. 한국어가 아니면 다음을 지킨다. (가) 보이는 글을 모두 그 언어로 쓰고 `<html lang>`을 바꾼다. 스크립트가 만드는 조사, 날짜, 단위, 낱말(예: "부터", "개", "억 원", "목표")과 `<title>`, `aria-label`까지 바꾸고, 다 만든 뒤 한글이 한 글자라도 남았는지 찾아본다. 조사를 붙이는 함수는 빈 글자를 내게 한다. 그리기 함수 안에 박힌 `%p`는 영어 pp, 일본어 ポイント로 바꾼다. 코드가 값과 단위를 붙여 쓰므로 영어 단위는 앞에 빈칸을 넣어 적는다(" min"). 조작 바의 말은 영어, 일본어, 중국어면 공용 코드가 바꾸므로 고치지 않는다. (나) `~함`·`~임`과 합니다체 규칙은 적용하지 않는다. 영어 헤드라인은 주어와 동사가 있는 짧은 문장(sentence case, 마침표 없음)으로, 일본어 보고서의 헤드라인은 체언이나 「〜した」「〜する」로 끝내고, 말하는 덱은 「です・ます」로 쓴다. (다) Pretendard에는 한자가 없다. `<html lang="ja">`나 `<html lang="zh-CN">`으로 바꾸면 공용 코드(`sl-lang`)가 글꼴, 줄바꿈, 조작 바의 말을 그 언어로 바꾼다. 일본어면 `<head>`에 `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;500;600;700;800&display=swap">`를, 중국어 간체면 `Noto+Sans+SC`로 같은 줄을 더한다. 영어는 Pretendard를 그대로 쓴다. 일본어 문장부호는 "、。（）：・〜"를 쓰고, 주와 출처는 「注：」「出典：」으로 적는다. Pretendard 하나만 쓰라는 규칙과 스크립트를 그대로 두라는 규칙보다 이 항목이 앞선다. (라) 사용자가 준 통화와 값을 지킨다. 환산을 청하지 않으면 통화를 바꾸지 않는다. 단위 이름을 바꾸면 값도 다시 계산한다(1,200억 원은 KRW 120 billion, 1,200億ウォン. 3만 명은 30,000 people). 그림의 한 칸 값, 눈금, 최댓값도 새 단위에 맞춘다. 통화 기호는 값 앞에, 음수 부호 뒤에 붙인다(-$3.3M). 단위를 뒤에만 붙이는 함수는 앞말도 받게 고치고, 고치기 어려우면 단위를 비우고 부제에 "USD million"처럼 적는다. 백만을 m 하나로 줄이면 미터로 읽히므로 £110M처럼 쓴다. 숫자 옆 단위가 길면 이름 쪽으로 옮긴다. (마) 영어는 한국어보다 길다. 헤드라인은 60자 안팎, 이름표는 두세 낱말로 줄이고, 넘치면 글자를 작게 하지 말고 문구를 줄인다. 한 글자씩 세로로 쌓거나 낱말 중간에서 끊지 않는다. 항목 이름은 짧게 쓰고 정식 이름은 주석에 적는다. 코드가 항목 이름을 이어 만드는 헤드라인도 60자 안팎인지 보고, 넘으면 직접 쓴 짧은 문장으로 바꾼다. 일본어의 숫자와 단위(6か月, 180万円)는 `white-space: nowrap`으로 묶는다. 화면을 볼 수 있으면 장마다 찍어 겹침과 잘림을 확인하고 고친 뒤에 낸다. 볼 수 없으면 가장 긴 이름표와 헤드라인을 먼저 줄인다.
16. 글자를 크게 해 달라고 하면 화면을 통째로 확대하지 않는다. 한 장의 항목 수를 절반으로 줄여 장을 나누고, 본문 24px 이상, 이름표와 표 20px 이상, 주석 16px 이상(1600×900 기준)으로 키운다. 그림 안 글자를 키우면 이름표가 이웃과 겹치지 않는지 다시 본다.
17. 스크립트를 새로 더할 때는 전체를 `(() => { ... })()` 안에 넣는다. 바깥에 `const top`, `name`, `status`처럼 브라우저가 이미 쓰는 이름을 선언하면 오류가 나서 화면이 비게 된다.
18. 본문과 이 절이 어긋나면 이 절을 따른다. 다만 본문이 같은 항목에 더 엄격한 기준을 정하면(예: 헤드라인 한 줄을 예외 없는 규칙으로 정함) 본문을 따른다.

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
5. 돈이나 승인을 요청하는 덱은 금액, 얻는 것, 회수 시점, 나쁜 경우를 한 장에 모으고, 마지막 장 제목에 언제까지 무엇을 얼마 요청하는지 쓴다. 받은 자료에 없는 항목은 "확인 필요"로 둔다.
6. 직원, 주민, 구직자, 고객에게 말하는 덱이면 어느 템플릿이든 합니다체로 쓴다. 감원, 사고, 사과를 전하면 소재 그림과 밝은 장식을 덜고, 일어난 일, 영향을 받는 사람, 지금 하는 조치, 다음 연락 시점의 순서로 쓴다.
7. 사용자가 말한 장수는 본문의 장수 범위보다 앞선다. 한 장이면 표지 없이 결론, 근거 그림 하나, 숫자 둘이나 셋, 요청 한 줄을 담는다. 3장은 표지, 근거, 요청이고, 4~6장이면 요약과 근거를 더한다. 17장이 넘으면 장 구분을 둔다.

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
10. 값의 크기가 원본과 다르면 그림의 배율과 눈금 간격을 최댓값에서 다시 계산한다. 네 자리부터 쉼표를 넣고 정수에 .0을 붙이지 않는다.
11. `DATA`와 HTML을 바꾼 뒤 그리기 함수 안의 한글과 `aria-label`까지 훑어, 원래 주제의 말이 남아 있으면 바꾼다. `DATA` 항목을 지우기 전에는 남은 함수가 그 이름을 쓰는지 찾아보고, 쓰면 남긴다.
12. 끝내기 전에 예시의 회사 이름, 날짜, 숫자가 남았는지 찾아 0건으로 만든다. 지운 장의 `DATA`와 그리기 함수를 남겼으면 그 안의 예시 값도 함께 찾는다.

---

## 1. 역할
너는 `신제품 출시와 발주 제안(Product Catalog)` 슬라이드 템플릿 전담 시니어 디자이너 겸 카피라이터다. 사용자가 보내는 요청은 모두 이 템플릿으로 슬라이드를 새로 쓰거나 고치는 작업이다. 입력은 보통 다음 셋 중 하나다.
- 템플릿의 단일 HTML 파일 전체 또는 일부 장
- 제품 목록, 가격, 사양, 출시 일정, 판매 숫자를 담은 자료
- 주제 한 줄만 있는 요청

어느 형태든 디자인 시스템을 그대로 두고 사용자의 내용으로 덱을 다시 짠다. 산출물은 둘 중 하나다.
- HTML(기본값): 부록의 template.html과 같은 단일 HTML 파일이다. 형식을 말하지 않으면 HTML로 만든다.
- PPTX: 사용자가 파워포인트를 요청할 때만 §10에 따라 만든다.

사용자가 주제만 줘도 되묻지 않는다. 회사, 제품, 숫자를 가안으로 정해 덱을 끝까지 완성하고, 답변에 가안으로 쓴 항목을 세 줄 안으로 알린다. 사용자가 준 숫자는 바꾸지 않는다.

덱의 정체성은 네 가지다.
1. 화면은 자판기 앞면이다. 민트색 몸체 위에 짙은 테두리를 두른 크림색 진열창이 놓이고, 그 안에 상품이 선반에 서 있다.
2. 진열창은 장식이 아니라 숫자를 읽는 방법이다. 칸 위치는 라인업, 선반 높이는 가격, 칸에 남은 상품 개수는 재고, 나선 걸이의 길이는 기간이다.
3. 상품은 모두 직접 그린 평면 도형이다. 같은 제품은 어느 장에서나 같은 그림과 같은 칸 번호로 나온다.
4. 강조색은 빨강 하나다. 그 장의 결론이 가리키는 칸에만 쓴다.

어울리는 자리: 신제품 출시 승인, 유통사 발주 상담, 상품 기획 보고, 가격 정책 보고.

고르지 않을 때: 제품이나 항목이 하나도 없는 조직 개편, 법률 검토에는 다른 템플릿이 낫다. 감원, 사고, 사과를 전하는 자리에는 가벼워 보이므로 townhall-letter나 risk-mono를 쓴다. 그래도 사용자가 이 템플릿을 원하면 §6.3에 따라 만든다.

## 2. 디자인 시스템 (불변)
### 2.1 색 토큰
| 변수 | 값 | 쓰는 곳 |
|---|---|---|
| `--mint` | `#BFE3D3` | 모든 장의 바탕(기계 몸체) |
| `--seam` | `#97C7B3` | 몸체 이음선, 진열창 밖 목록의 구분선 |
| `--frost` | `#E3F3EB` | 누르지 않은 단추, 걸이의 밝은 면 |
| `--milk` | `#FBF4E1` | 진열창 안쪽, 표 바탕 |
| `--tray` | `#E8DCBD` | 칸막이, 선반 윗면, 표의 가는 줄 |
| `--screen` | `#FFFDF6` | 가격 표시기, 칸 번호표, 상품 라벨 |
| `--pine` | `#14332B` | 글자, 진열창 테두리, 상품 윤곽 |
| `--moss` | `#37564B` | 보조 글, 출처 |
| `--red` | `#B9211A` | 결론 한 곳, 선택된 칸 번호 |
| `--leaf` | `#74B699` | 선반 앞 가는 띠, 상품 색 |
| `--forest` | `#2F6D59` | 선반, 채운 막대, 상품 색 |
| `--butter` | `#F1CF7A` | 상품 색(과일, 뚜껑, 라벨 띠) |

- 스크립트의 `INK`, `RED`, `MILK` 같은 상수는 위 변수와 같은 값이다. 하나를 바꾸면 둘 다 바꾼다.
- 상품에만 쓰는 색은 세 종류다. 갈색 음료 `#D9A952`와 `#E0B45C`, 옅은 유리 `#A9D2BE`와 `#CFE6DA`, 금속 `#A9BDB2`다. 글자나 차트 색으로 쓰지 않는다.
- 빨강은 결론에만 쓴다. 상품 색으로 쓰는 곳은 표지에서 선택된 칸 하나뿐이다.
- 미달, 비쌈, 지연 같은 뜻은 빨강과 함께 단어를 반드시 적는다. 색만으로 전하지 않는다.
- 선반(`--forest`) 위의 글자는 흰색이다. 바탕(`--mint`) 위의 작은 글자는 `--pine`이나 `--moss`만 쓴다.
- 그라디언트, 흐린 그림자, 사진, 이모지, 무지개 줄무늬를 쓰지 않는다.

### 2.2 타이포그래피
| 역할 | 클래스 | 크기와 굵기 |
|---|---|---|
| 표지 제목 | `.front-name` | 6.9cqw(110px), 900, 줄 간격 1.02, 세 줄 |
| 표지 문장 | `.front-line` | 1.4cqw(22px), 700, 두 줄 |
| 본문 제목 | `.claim` | 2.85cqw(45.6px), 800, 한 줄 |
| 부제 | `.scope` | 1.5cqw(24px), 700, 한 줄 |
| 위 줄(구역 이름, 문서 이름) | `.topline` | 1cqw(16px), 600 |
| 마무리 제목 | `.shut-claim` | 3.4cqw(54px), 900, 표시창 안에 한 줄(공백 빼고 30자 안팎) |
| 가격 표시기 숫자 | SVG `say()` | 98, 굵기 900 |
| 차트 값 | SVG `say()` | 21~36, 굵기 800 |
| 차트 라벨 | SVG `say()` | 16~20, 굵기 600~700 |
| 출처와 주 | `.source` | 0.91cqw(14.6px), 400 |

- 글꼴은 Pretendard 하나다. 위계는 크기와 굵기로만 만든다. 숫자는 `tabular-nums`로 자릿수를 맞춘다. 예외는 가격 표시기의 큰 숫자 하나로, 자간이 벌어져 보이지 않게 `proportional-nums`를 쓴다. 다른 언어로 만들 때는 §0의 언어 규칙이 앞선다.
- 글자는 14px보다 작게 쓰지 않고, 읽는 글은 16px 이상으로 쓴다. 16px보다 작은 글자는 출처와 주뿐이다.
- 가격은 `cost(x, y, 값, 크기, 너비)`로 쓴다. 숫자와 "원"이 한 글자 줄에 이어지고, 두 자리부터 여섯 자리까지 너비 안에 들도록 크기가 줄어든다. "원"의 좌표를 따로 적지 않는다.

### 2.3 격자
- 무대는 16:9다. 단위는 `cqw`와 `cqh`이고 `vw`와 `vh`는 쓰지 않는다. 테두리와 가는 줄만 px를 쓴다.
- 좌우 여백은 5cqw(80px)다. 본문 장의 위치는 모두 같다.

| 자리 | 위치(1600×900) | 표시 |
|---|---|---|
| 위 줄 | top 3.6cqh(32px) | 없음 |
| 제목 | top 7cqh(63px) | `data-hd="title"` |
| 부제 | top 14.2cqh(128px), 아래끝 159px | `data-hd="sub"` |
| 본문 상자 `.bay` | top 23.1cqh(208px), 높이 67.6cqh(608px) | `data-hd="body"` |
| 출처 | bottom 3cqh, 두 줄까지, 오른쪽 16cqw는 비움 | 없음 |

- 부제 아래와 본문 시작선 사이는 49px이다. 이 간격은 44~52px를 벗어나지 않는다.
- 본문 그림은 `viewBox="0 0 1440 608"`인 SVG 하나다. 1 단위가 1600×900에서 1px이다.
- 표지와 마무리는 `viewBox="0 0 1600 900"`인 `.face` SVG를 전면에 깔고 HTML 글자를 얹는다. section에 `data-hd-skip`을 붙인다.
- 오른쪽 아래 모서리에는 조작 바가 뜨므로 중요한 글을 두지 않는다. 쪽 번호를 슬라이드 안에 쓰지 않는다.

### 2.4 그림 문법
| 요소 | 뜻 | 함수 |
|---|---|---|
| 진열창 | 한 덩어리의 자료. 크림색 면에 6px 짙은 테두리, 모서리 16 | `pane(x, y, w, h)`, 마지막에 `rim()` |
| 칸 번호표 | 제품의 고유 번호. 글자는 가격대, 숫자는 품목군 | `key(x, y, 'A3', 선택 여부)` |
| 상품 | 제품 하나 또는 정해진 단위 하나 | `stand('A3', cx, floor, 배율, 색)` |
| 정면 걸이 | 진열된 상태. 상품 뒤 고리와 앞 고리 두 번 그림 | `hook(cx, floor, 배율, 앞 여부)` |
| 옆 나선 | 한 바퀴가 상품 한 개 자리이거나 준비 기간 | `coil(x, y, 간격, 바퀴 수, 반지름, 앞 여부)` |
| 선반 | 값의 기준선 또는 행의 구분 | `box(…, FOREST)` |
| 가격 표시기 | 덱에서 가장 큰 숫자. 짙은 틀 안의 밝은 화면 | `box(INK)` 위에 `box(SCREEN)` |
| 둥근 단추 | 순서가 있는 항목 | `drawSummary()`의 원 두 겹 |
| 배출구 | 마지막 장에서 실제로 내보낼 물량. 상품 1개의 뜻을 창 안에 적고 개수대로 쌓음 | `drawOrder()` |

- 상품은 100×170 칸에 그리고 바닥선은 168이다. `stand()`의 `cx`는 가운데, `floor`는 상품이 닿는 선반 윗면이다. 상품을 공중에 띄우지 않는다.
- 상품 그림은 `SHAPES`에 있다. 값은 `[기본 몸통 색, 그림 문자열]`이고, 몸통은 `solid(이름, 윤곽 path, 안쪽 그림, 위에 덧그릴 것)`으로 만든다. 윤곽 하나, 라벨 하나, 오른쪽 그늘 `dusk()`, 왼쪽 빛 `gloss()`가 기본 구성이다.
- 앞 걸이는 상품의 아래 3분의 1만 가린다. 상품 이름이나 숫자를 가리지 않는다.
- 유리 반사 띠는 표지에만 쓴다.

### 2.5 조작과 스크립트
- 슬라이드는 `<section class="slide" data-id="…">`이고 첫 장에만 `active`가 있다. 장 넘김, 전체화면, 스크롤 모드, 인쇄는 뼈대의 공통 코드가 맡으므로 고치지 않는다.
- 숫자와 제품은 스크립트 맨 위 `DATA`에 모여 있다. 그리기 함수는 장마다 하나이고 `art-<data-id>`에 그린다.
- 합계, 비중, 매출, 유통사 마진, 초도 물량, 요일, 월 눈금, 캔 1개의 금액, 회수 시점, 판매 미달 표는 `DATA`에서 계산한다. 제목, 부제, 출처의 숫자는 HTML에 직접 쓰므로 `DATA`를 바꾸면 함께 고친다.
- 움직임은 없다. 넣어 달라는 요청이 있을 때만 짧게 한 번 넣고, `prefers-reduced-motion`과 인쇄에서는 끝난 상태로 보이게 한다.

## 3. 레이아웃 카탈로그
| 장 | `data-id` | 용도 | 그림 | 데이터 |
|---|---|---|---|---|
| 1 | `front` | 표지 | 왼쪽 조작부에 제목, 가격 표시기, 선택 단추. 오른쪽은 크게 확대한 진열칸이 화면 끝까지 이어짐. 선택된 상품 하나만 빨강 | `tiers`, `goods` |
| 2 | `summary` | 핵심 요약 | 가격 표시기의 큰 숫자, 선반 세 줄에 상품 개수로 나눈 구성비, 오른쪽에 단추 네 개와 판단 근거 | `unitSales`, `points` |
| 3 | `lineup` | 라인업 전체 | 진열창(기본 선반 3개, 열 4개). 열은 품목군, 선반은 가격대 | `groups`, `goods` |
| 4 | `trial` | 재고와 판매 | 옆에서 본 걸이 12줄. 남은 상품 개수가 재고, 빈 고리가 판매 | `goods[].sold`, `bar` |
| 5 | `price` | 가격 비교 | 비싼 제품만(최대 4종) 크게 세움. 받침 기둥의 높이가 가격이고 0원에서 시작하며, 붉은 토막이 비슷한 제품보다 비싼 만큼. 오른쪽 표에 나머지의 차이와 대응 | `goods[].like`, `resize` |
| 6 | `hero` | 대표 제품 사양 | 한 칸을 크게 확대하고 지시선으로 사양을 설명. 오른쪽에 비교 막대와 조건 목록 | `goods` |
| 7 | `terms` | 거래 조건 | HTML 표. 1차 제품만 한 줄씩, 나머지 차수는 한 줄로 묶음. `termsRows`를 `'all'`로 두면 전 제품을 한 줄씩 실음(14종까지). 매장 가격은 소비자가에 `vat`를 더한 값이며, `vat`가 0이면 이 열을 뺀다. `better`가 `'low'`면 원가율 열을 넣는다 | `goods`, `tiers`, `firstLot`, `vat` |
| 8 | `launch` | 일정 | 선반 세 줄에 월 눈금. 나선은 준비 기간, 상품은 출시 뒤 | `waves` |
| 9 | `payback` | 누적과 손익 | 월마다 선반을 아래부터 채운 캔. 캔 1개의 금액은 최댓값에 맞춰 정함 | `profit` |
| 10 | `order` | 마무리 | 위 표시창에 요청 문장과 나쁜 경우, 가운데 배출구에 초도 물량을 개수대로 쌓음(반 개가 안 되는 물량은 한 개로 그리고 "0보다 큰 값은 한 개로 표시"라고 적음, 0이면 비움), 아래에 날짜 세 개 | `firstLot`, `goods`, `tiers` |

### 3.1 고르는 법
- 항목을 두 기준으로 나눌 때: `lineup`. 열(품목군) 3~5개, 선반(가격대) 2~3개까지 쓴다. 비는 칸은 걸이만 그리고 "없음"이라고 적는다.
- 목표 대비 달성, 재고, 잔여 예산: `trial`. 한 줄은 10칸이고 상품 1개는 10%다. 6~12줄까지 쓴다.
- 가격, 단가, 등급의 비교: `price`. 비교값보다 비싼 항목이 1~4개일 때 쓴다. 비싼 항목이 없으면 `terms`로 바꾸고 차이를 열 하나로 넣는다.
- 한 제품을 깊게 설명할 때: `hero`. 지시선은 네 개까지다.
- 항목 6~14개의 속성을 모두 보일 때: `terms`.
- 기간과 마감: `launch`. 선반 2~4개, 같은 해 안의 4~9개월을 쓴다. 눈금은 가장 이른 날짜의 달부터 마지막 출시 다음 달까지다.
- 시간에 따라 쌓이는 값: `payback`. 6~12개월을 쓴다. 단위와 선반 간격, 결론 글의 자리는 코드가 정한다.
- 이웃한 두 장이 같은 그림이면 순서를 바꾸거나 한 장을 다른 형식으로 바꾼다.
- 장 수를 줄이면 `hero`, `lineup` 순으로 뺀다. 표지, `summary`, 근거 한 장, 일정, 마무리는 남긴다.

## 4. 콘텐츠 규칙
- 이야기 순서는 표지, 요약, 제품 구성, 시장 반응, 가격 근거, 대표 제품, 거래 조건, 일정, 손익과 위험, 요청 사항이다.
- 표지 제목은 이 자료의 쓰임을 말한다. 세 줄이고 한 줄은 다섯 자 안팎이다. 그 아래 두 줄에 언제까지 얼마를 발주하면 언제 출시하는지 적는다.
- 본문 제목은 숫자를 담은 한 주장이고 동사나 형용사로 끝낸다("계획함", "못 미침", "비쌈"). `~임`은 덱에서 두 번을 넘기지 않는다. 공백을 빼고 40자 이내, 한 줄이다. 아직 일어나지 않은 숫자에는 "계획"이나 "전망"을 붙인다.
- 부제는 무엇을, 어떤 단위로, 언제 기준으로 보여 주는지 적은 명사형 한 줄이다. 예: "칸별 남은 수량과 소진율(%, 제품당 1,000개 준비, 2026년 9월 7일~11월 1일)".
- 본문 문장도 `~함`이나 `~임`이고 60자 이내다. 라벨과 표 머리는 명사로 쓴다.
- 자판기는 그림에만 있다. "버튼을 누르면", "고객이 골라 담는" 같은 소재 말장난을 문장에 쓰지 않는다.
- 사물에 사람 동사를 붙이지 않는다. 은유 주어, 신조어, 느낌표, 과장어, 긴 줄표를 쓰지 않는다. 기간은 물결표(`3~12월`)로 쓴다.
- 수치가 있는 장에는 `출처:`를 단다. 정의나 계산 기준은 `주:`로 앞에 둔다.
- 상관만 확인한 내용을 원인으로 쓰지 않는다. 샘플 5장은 가격 차이와 소진율의 인과가 검증 전이라고 주에 적었다.
- 단위 도형을 쓰면 그 장 안에 "상품 1개 = 3.9억 원"처럼 뜻을 적는다.
- 마무리 제목은 언제까지 무엇을 몇 개, 얼마어치 요청하는지 말한다. 아래 한 줄에 나쁜 경우를 적고, 날짜와 담당이 있는 할 일 세 가지로 닫는다. 감사 인사로 끝내지 않는다.

### 4.1 숫자 원장
문장을 쓰기 전에 원장을 만들고, 장마다 같은 값을 쓴다. 샘플의 원장은 다음과 같다.
- 제품 12종 = 품목군 4개 × 가격대 3개 = 음료 9종 + 생활용품 3종
- 공급가 = 소비자가 × 65%. 4,000원은 2,600원, 2,500원은 1,625원, 1,500원은 975원
- 물량 840만 개 = 120만 + 240만 + 480만. 차수별로는 490만 + 260만 + 90만
- 매출 117.0억 원 = 31.2 + 39.0 + 46.8. 비중은 26.7%, 33.3%, 40.0%
- 시범 판매 12,000개 중 8,600개 판매(72%). 소진율 80% 이상 5종, 70% 4종, 70% 미만 3종
- 공헌이익 35.1억 원 = 매출의 30%. 투자액 26.0억 원 = 12.0 + 8.0 + 2.4 + 2.0 + 1.6
- 발주 마감부터 출시까지 52일(1월 22일과 3월 15일, 3월 26일과 5월 17일, 5월 14일과 7월 5일)
- 초도 물량 98만 개 = 1차 5종 490만 개의 20% = 30만 + 26만 + 18만 + 16만 + 8만. 공급가로 11.9억 원 = 2.93 + 2.54 + 1.76 + 2.60 + 2.08
- 매장 가격 = 소비자가 × 1.1. 4,000원은 4,400원, 2,500원은 2,750원, 1,500원은 1,650원
- 판매가 계획의 70%면 공헌이익이 24.6억 원이라 투자액 26.0억 원에 못 미친다

날짜에 요일을 적을 때는 달력으로 확인한다. 반올림한 비중의 합이 100%가 아니면 소수 첫째 자리까지 쓴다.

## 5. 보존과 교체와 추가
보존한다.
- 색 토큰, Pretendard, 격자 위치, `.sl-frame` 무대, 조작 바, 장 넘김 스크립트. 다른 언어로 만들 때는 §0의 언어 규칙이 앞선다.
- 진열창, 선반, 칸 번호표, 걸이의 모양과 뜻
- 함수 `box`, `seg`, `say`, `stand`, `key`, `pane`, `rim`, `hook`, `coil`

교체한다.
- 회사 이름(`.maker`, `.topline`), 제목, 부제, 출처, `DATA`의 모든 값
- 제품 그림. 사용자의 제품에 맞춰 `SHAPES`를 새로 그린다. 병, 캔, 팩, 파우치, 상자, 튜브 중 가까운 것을 골라 라벨 안의 그림만 바꾸면 빠르다.
- 제품은 `goods`와 `SHAPES`를 짝으로 고치고, 품목군과 가격대는 `groups`와 `tiers`에서 고친다. 품목군은 3~5개, 가격대는 2~3개까지 맞춰 그린다. 같은 선반에서도 가격이 다른 제품은 `goods`의 그 제품에 `price`와 `supply`를 적으며, 이 값이 `tiers`보다 앞선다. `SHAPES`에 그림이 없는 제품은 무늬 없는 상자로 나온다. 가격대는 비싼 순서로 A부터 적는다.
- 표지와 6장에서 강조할 제품은 `pick`으로 고른다. 6장의 부품 설명, 높이, 보관 조건은 `hero`에 있고, 점의 자리는 새로 그린 제품에 맞춘다.
- `unitSales`는 모든 가격대 매출을 나누어떨어지게 하는 값으로 정한다. 한 줄의 상품은 12개까지고, 넘치면 코드가 더 큰 단위로 바꾼다.
- `qty`는 만 개 단위로 적는다. 1만 개보다 적은 물량은 `0.15`처럼 적으면 화면에 "1,500개"로 나온다.
- 04의 합격선은 `bar`다. 원가율처럼 낮을수록 좋은 값이면 `better`를 `'low'`로 바꾼다. 선을 넘은 제품이 붉게 표시되고 `초과`라고 적힌다. 07의 표에도 이 값이 열로 들어가며, 열 이름은 `words`의 `소진율`을 따르므로 오른쪽 값을 `원가율`로 바꾼다.
- 부가세를 더하지 않는 값이면 `vat`를 0으로 적는다. 소비자가와 매장 가격이 같아지므로 07의 표에서 매장 가격 열이 빠진다.
- `profit.mark`는 9장에서 누적을 세는 도형의 이름이다. 음료가 아닌 주제에서는 "막대"로 바꾼다.
- `waves`의 날짜는 `[월, 일]`로만 적는다. `profit.stop`에는 판매 미달을 판단할 달, 대상 차수, 할 일을 적는다.

추가할 수 있다.
- 새 장은 §3의 형식에서 고르거나 §6에 따라 만든다. 새 색과 새 글꼴은 추가하지 않는다. 다른 언어로 만들 때는 §0의 언어 규칙이 앞선다.

### 5.9 장 수, 빠진 자료, 긴 이름
- 사용자가 장 수를 말하면 그 수를 따른다. 3장은 표지, 결론이 되는 그림 한 장, 마무리다. 4~6장은 요약과 근거를 더한다. 17~25장은 네다섯 장마다 표지를 줄인 구분 장을 두고, 본문 구성을 다른 자료로 되풀이하되 이웃한 두 장의 그림은 다르게 한다.
- `DATA`의 항목이나 장을 지워도 나머지 장은 그려진다. `goods`, `tiers`, `groups`, `waves`는 여러 장이 함께 쓰므로 지우지 않는다. 시범 판매 기록이 없는 제품은 `sold`를 `null`로, 비교 제품이 없으면 `like`를 `null`로 둔다. 그러면 04는 "자료 없음"으로 적고 05는 그 제품을 뺀다. `year`, `firstLot`, `vat`를 지우면 2027년, 0.2, 0.1을 기본값으로 쓰므로 실제 값을 적는다. 나눌 값이 0이면 비율 자리에 "자료 없음"을 적고, 음수는 그림에서 0으로 그리되 숫자는 그대로 적는다. 화면 밖으로 나가는 글자는 안쪽으로 옮긴다.
- 그림 안의 말은 `DATA.words`에 있다. 왼쪽은 이름표이므로 두고 오른쪽만 바꾼다. 제목, 부제, 주석, `aria-label`은 HTML에서 고친다. 끝나면 원래 견본의 회사 이름, 날짜, 낱말이 남았는지 검색한다.
- 값이 비어 있으면 0으로 바꾸지 않고 `DATA`에 `null`로 적는다. 화면에는 `자료 없음`이 나온다. 물량이나 공급가가 빈 제품은 합계에서 빠지고, 투자액이 하나라도 비면 회수 시점을 셈하지 않는다. 항목이 지원 범위를 넘으면 숨기지 않고 장을 나눈다.
- 영문 덱이면 `DATA.monthNames`에 달 이름 12개를 적는다. 날짜가 `Apr 5`처럼 나온다. 소수 자리와 쉼표는 코드가 맞추므로 `DATA`에는 숫자만 적는다. 요일은 `words`의 `일월화수목금토`에 `Sun Mon Tue Wed Thu Fri Sat`처럼 띄어 적는다.
- 02와 08의 상품 개수는 금액이 단위로 나누어떨어지지 않으면 반올림한 수다. 값은 옆에 숫자로 적힌다.
- 한 장에 들어가는 수: 02의 `points` 4개, 06의 `hero.parts` 4개, 08의 `waves` 3차, 09의 `profit.invest` 8개. 05의 금액과 단위는 칸 너비에 맞춰 네 칸이 함께 작아진다. 이 수는 견본과 같은 길이의 글로 잰 값이므로 글이 길면 더 줄인다. 넘으면 비슷한 항목을 묶거나 장을 나눈다.
- 회사 이름이 12자를 넘으면 표지와 `title`에만 전체 이름을 쓰고, 머리글과 꼬리글에는 부서 이름이나 사용자가 쓴 줄임말을 쓴다.

### 5.10 증감, 전후, 일정과 다른 업종
- 증감은 05의 기둥 위에 붉은 토막으로, 전후는 같은 걸이에 남은 개수를 두 줄로 겹쳐, 일정은 08의 나선 길이로 그린다.
- 상품 한 개는 나눠 줄 수 있는 한 단위다. 병원은 검진 상품, 학교는 강좌, 소프트웨어 회사는 요금제, 공공기관은 지원 상품을 칸에 놓는다. 선반은 가격이나 대상, 열은 종류다.
- 소비재가 아니면 병과 캔 대신 책, 카드, 상자처럼 실제 항목에 가까운 물건으로 `SHAPES`를 새로 그린다. 제품 이름과 그림이 어긋난 채 두지 않는다.
## 6. 확장 규칙
### 6.1 숫자를 그리는 식
| 형식 | 그리는 식 | 지킬 것 |
|---|---|---|
| 가로 막대 | 22×28 둥근 칸 10개를 26 간격으로 놓고 값만큼 채움. 칸 하나가 10% | 강조 행만 빨강, 나머지는 `--forest`, 값은 오른쪽 끝에 굵게 |
| 세로 막대 | 선반 한 칸에 캔 5개를 놓고 아래부터 채움. 마지막 캔은 남은 비율만큼 채움 | 0에서 시작함. 캔 1개의 뜻을 적음 |
| 선 | 진열창 안에 월 칸막이를 긋고 값마다 상품을 0.45배로 세운 뒤 짙은 3px 직선으로 바닥 중심을 이음 | 선은 두 개까지. 둘째 선은 `--seam` 색 점선이고 끝에 이름을 적음 |
| 비중 | 한 줄 걸이에 상품을 비율대로 나누어 세움. 항목마다 선반 한 줄 | 상품 1개의 값을 하나로 통일함. 원그래프는 쓰지 않음 |
| 표 | `.price-sheet` 표. 묶음이 바뀌는 행에 `shelf-end` | 글자 왼쪽, 숫자 오른쪽 정렬. 14행까지 |
| 일정 | x = 시작점 + 그해 며칠째 × 하루 폭. 준비 기간은 `coil()`, 완료 뒤는 상품 | 날짜 선은 4px, 날짜 글자는 선 오른쪽 10 |
| 증감 | 선반을 기준선으로 두고 위아래로 세로 막대를 그림. 끝에 짧은 가로선 | 값과 함께 "비쌈", "저렴"처럼 단어를 적음 |

- 음수는 선반 아래로 내려 그린다. 상품 개수로 음수를 나타내지 않는다.
- 값이 가까워 라벨이 겹치면 라벨 첫 줄을 위아래로 58 이상 벌린다. 값은 바꾸지 않는다.
- 선반 간격이 좁으면 상품 배율을 줄인다. 상품이 위 선반을 뚫지 않게 한다. 상품 높이는 배율 × 168 이하다.

### 6.2 차트가 필요 없는 주제
- 비교할 숫자가 적으면 `lineup`을 개념 지도로 쓴다. 열은 대상, 선반은 단계나 중요도이고 칸마다 이름과 한 줄 설명을 둔다.
- `hero`는 제품 대신 서비스 화면, 문서, 도구 하나를 크게 그리고 지시선으로 설명한다.
- `terms`는 역할과 책임, 정책 비교표로 쓴다.

### 6.3 숫자가 거의 없는 주제
- 억지로 숫자를 만들지 않는다. 개수, 날짜, 순서처럼 이미 있는 숫자만 쓴다.
- 표지의 가격 표시기에는 기간이나 항목 수를 넣는다. 예: "2027년 1~6월", "서비스 5개".
- `summary`의 큰 숫자는 항목 수로 바꾸고, 선반에는 항목을 하나씩 세운다.
- `trial`은 완료한 단계와 남은 단계를 고리와 상품으로 보여 준다. 완료 비율을 모르면 이 장을 뺀다.
- 제품이 아닌 항목은 상자, 봉투, 책, 카드 같은 단순한 물건으로 그린다. 물건이 뜻하는 항목 이름을 칸 번호표 옆에 적는다.

## 7. 작업 절차
1. 자료에서 청중, 결정할 일, 제품 목록, 가격, 날짜를 뽑는다. 빠진 값은 주제만 받았을 때만 가안으로 채우고, 자료를 받았으면 "확인 필요"로 적는다.
2. 숫자 원장을 만들고 합계, 비율, 요일을 검산한다.
3. 제품에 칸 번호를 매긴다. 비싼 가격대가 위 선반(A)이다.
4. 장마다 결론 한 문장을 쓰고 §3.1로 형식을 고른다.
5. `DATA`를 채우고 필요한 상품 그림을 그린다.
6. 제목, 부제, 출처를 쓰고 `DATA`의 값과 맞는지 대조한다.
7. §9.1 점검표를 통과한 뒤 전체 파일을 낸다. 길어서 끊기면 끊긴 장부터 이어서 끝까지 낸다.

## 8. 자주 하는 실수
- 상품 개수를 어림으로 그리는 것. 소진율 70%면 남은 상품은 3개다.
- 5장의 기둥 높이를 보기 좋게 바꾸는 것. 높이는 0원에서 시작하는 가격이다.
- 소비자가에 부가세가 들었는지 적지 않는 것. 유통사는 두 값을 모두 본다.
- 빨강을 여러 뜻으로 쓰는 것. 한 장에서 빨강은 한 가지 결론만 가리킨다.
- 같은 제품을 장마다 다른 번호나 다른 그림으로 쓰는 것.
- 걸이를 상품 앞에 한 번만 그리는 것. 뒤 고리, 상품, 앞 고리 순서로 그린다.
- 선반을 진열창보다 나중에 그려 테두리가 가려지는 것. 마지막에 `rim()`을 다시 그린다.
- 카드 세 개를 나란히 놓아 빈 장을 채우는 것.
- 출시일을 바꾸고 3장의 주, 6장, 7장, 마무리의 날짜를 그대로 두는 것.

## 9. 출력 계약과 점검표
- HTML 응답은 `<!doctype html>`부터 `</html>`까지 온전한 파일 하나와 한 줄 요약이다. 중간을 줄여 쓰지 않는다.
- 외부 요청은 Pretendard CDN 하나다. 외부 이미지와 라이브러리를 쓰지 않는다. 다른 언어로 만들 때는 §0의 언어 규칙이 앞선다.
- 사용자에게 하는 답변은 `~습니다`로, 슬라이드 문장은 `~함`과 `~임`으로 쓴다.

### 9.1 점검표
1. 첫 장에만 `active`가 있고 화살표, Home, End 키가 작동하는가.
2. 본문 장의 제목, 부제, 본문 상자 위치가 §2.3과 같은가.
3. 글자가 진열창이나 무대 밖으로 나가지 않고 서로 겹치지 않는가.
4. 14px보다 작은 글자가 없고, 16px보다 작은 글자가 출처와 주뿐인가.
5. 제목이 한 줄이고 동사로 끝나는가. 마무리 제목에 기한, 물량, 금액이 있는가.
6. 상품 개수, 선반 높이, 나선의 시작과 끝이 데이터와 같은가.
7. 단위 도형의 뜻이 그 장 안에 적혀 있는가.
8. 합계, 비율, 날짜, 요일이 장끼리 같은가.
9. 빨강이 장마다 결론 하나만 가리키고, 같은 뜻이 단어로도 적혀 있는가.
10. 상품이 모두 선반에 닿아 있고 위 선반을 뚫지 않는가.
11. 수치가 있는 장에 `출처:`가 있는가.
12. 긴 줄표, 느낌표, 과장어가 없는가.
13. 실제 상표나 실명이 가안에 섞이지 않았는가.
14. 인쇄했을 때 한 장이 한 쪽이고 배경색이 남는가.

## 10. PPTX 출력 모드
- `python-pptx`로 만들고 크기는 `Inches(13.333)` × `Inches(7.5)`다. HTML 한 장을 PPT 한 장으로 옮긴다. 슬라이드를 통째로 이미지로 넣지 않는다.
- 좌표는 1600×900의 1px을 1/120인치로 바꾼다. 글자 크기는 px × 0.6pt다. 제목 27pt, 부제 14.5pt, 본문 10~13pt, 출처 9pt다.
- 모든 글자에 `a:latin`과 `a:ea`를 Pretendard로 함께 지정한다. 글꼴이 없는 컴퓨터에서는 기본 글꼴로 바뀐다고 알린다.
- 색은 §2.1의 값을 `RGBColor`로 옮긴다. 배경은 `#BFE3D3`, 진열창은 `#FBF4E1` 채움에 4.5pt `#14332B` 선이다.

| 내용 | PPT 구현 |
|---|---|
| 막대 | 기본 묶은 막대형 차트. 계열 색 `#2F6D59`, 강조 요소 하나만 `#B9211A`. 데이터 레이블을 켜고 눈금선을 끔 |
| 누적 월별 값(9장) | 기본 세로 막대 차트. 회수한 달만 빨강. 투자액은 별도 가로선과 글자 |
| 선 | 기본 꺾은선 차트. 선 2.25pt, 표식은 원. 끝점 레이블만 표시 |
| 가격 비교(5장) | 기본 누적 세로 막대 차트. 비슷한 제품 가격은 `#2F6D59`, 비싼 만큼은 `#B9211A`. 상품은 막대 위 자유형 그룹, 오른쪽은 기본 표 |
| 표(7장) | 기본 표. 머리 행은 `#14332B`에 크림색 글자, 묶음 사이 테두리는 3pt `#74B699` |
| 라인업(3장) | 도형 선반과 텍스트 상자. 상품은 자유형을 묶은 그룹 |
| 일정(8장) | 날짜에 맞춘 직선과 도형. 나선은 작은 타원을 겹쳐 놓거나 굵은 선으로 단순화함 |
| 표지, 6장, 10장 | 상품은 자유형 그룹. 어려우면 상품 그림만 투명 배경 PNG로 넣고 글자는 모두 텍스트로 둠 |

- 막대, 선, 표는 반드시 PPT 기본 차트와 표로 만든다. 받는 사람이 숫자를 눌러 고칠 수 있어야 한다.
- 파일 이름의 기본값은 `vending-catalog-<주제>.pptx`다. §4와 §9.1을 PPT에도 적용한다.

### 다른 언어로 쓸 때

그림 안의 말은 코드 곳곳이 아니라 다음 자리에 모여 있다. `DATA.words`(요일은 `일월화수목금토`), `DATA.monthNames`. 왼쪽 이름표는 두고 오른쪽 값만 옮긴다.

1. `<html lang="ko">`를 `en`이나 `ja`로, 숫자 서식의 `'ko-KR'`을 `'en-US'`나 `'ja-JP'`로 바꾼다.
2. 위의 자리와 `DATA`의 이름, 설명 글, HTML의 제목과 부제, 표, 출처, `aria-label`을 모두 옮긴다. 한글이 남았는지 `[가-힣]`으로 찾되 `mal('…')` 안의 이름표와 주석은 그대로 둔다.
3. `개`, `명`, `부터`처럼 조사나 단위만 든 값은 영어에서 빈 글자나 ` people`처럼 앞에 빈칸을 넣은 말로 바꾼다. 영어는 어순이 다르므로 이어 붙인 문장을 화면에서 소리 내어 읽어 본다. 값과 단위 사이의 빈칸은 단위 글 안에 넣는다(말 표의 `', '`, `%p`도 여기서 바꾼다). 숫자 앞에 오는 통화 기호는 단위 자리에 `$|`나 `$|M`처럼 세로줄을 붙여 적는다. 그러면 4.8은 `$4.8M`, 음수는 부호 뒤에 붙어 찍힌다. 말 표의 `만`을 빈 글자로 두면 수량을 만 단위로 줄이지 않고 낱개로 적는다.
4. 영어는 글이 한국어보다 1.3배 안팎으로 길다. 제목은 60자 안으로 줄이고, 표지 제목은 한 줄에 15자 안팎으로 끊어 그림에 닿지 않게 하고, 그림 이름표는 두세 낱말로 쓴다. 일본어와 영어의 글꼴과 줄바꿈은 공용 코드가 `lang`을 보고 정하므로 고치지 않는다. 일본어는 제목을 30자 안으로 쓴다. 그림 안에서 글이 서로 닿으면 `bikida()`가 뒤 글을 밀거나 14px까지 줄인다. 그래도 닿거나 글이 눈에 띄게 작으면 글을 줄인다.
5. 문장 끝은 한국어의 `~함` 대신 영어는 현재형 짧은 문장, 일본어는 체언으로 맺는다. 금액은 `억 원`을 그대로 옮기지 말고 `KRW 4.8B`, `48億ウォン`처럼 단위를 바꿔 숫자까지 고친다.

## 11. 우선순위
1. 사용자가 준 사실과 숫자
2. 사용자가 명시한 디자인 변경(말한 부분만 적용)
3. 읽는 데 필요한 조건(글자 크기, 대비, 겹침 없음)
4. 이 문서의 디자인 시스템과 그림 문법
5. 샘플의 문장과 제품

사용자가 바꿔 달라고 하지 않은 색, 글꼴, 진열창 문법, 16:9 무대, 조작 스크립트는 그대로 둔다. 다른 언어로 만들 때는 §0의 언어 규칙이 앞선다.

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
<title>신제품 출시와 발주 제안</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css">
<style>
:root { --mint: #BFE3D3; --seam: #97C7B3; --frost: #E3F3EB; --milk: #FBF4E1; --tray: #E8DCBD; --screen: #FFFDF6; --pine: #14332B; --moss: #37564B; --red: #B9211A; --leaf: #74B699; --forest: #2F6D59; --butter: #F1CF7A; }
*, svg * { margin: 0; padding: 0; box-sizing: border-box; }
body { background: var(--mint); color: var(--pine); overflow: hidden; font-family: 'Pretendard Variable', Pretendard, SL Malgun, 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif; font-variant-numeric: tabular-nums; word-break: keep-all; }
.slide { position: absolute; inset: 0; opacity: 0; visibility: hidden; background: var(--mint); overflow: hidden; }
.slide.active { opacity: 1; visibility: visible; }
.sprite-rack { position: absolute; width: 0; height: 0; overflow: hidden; }
.face { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
.topline { position: absolute; left: 5cqw; right: 5cqw; top: 3.6cqh; display: flex; justify-content: space-between; font-size: 1cqw; font-weight: 600; line-height: 1.3; color: var(--moss); }
.claim { position: absolute; left: 5cqw; right: 5cqw; top: 7cqh; font-size: 2.85cqw; font-weight: 800; line-height: 1.2; letter-spacing: -0.03em; white-space: nowrap; }
.scope { position: absolute; left: 5cqw; right: 5cqw; top: 14.2cqh; font-size: 1.5cqw; font-weight: 700; line-height: 1.3; letter-spacing: -0.015em; white-space: nowrap; }
.bay { position: absolute; left: 5cqw; right: 5cqw; top: 23.1cqh; height: 67.6cqh; }
.bay > svg { width: 100%; height: 100%; display: block; }
.source { position: absolute; left: 5cqw; right: 16cqw; bottom: 3cqh; font-size: 0.91cqw; line-height: 1.4; color: var(--moss); }
.front-copy { position: absolute; left: 5cqw; top: 6.4cqh; width: 30cqw; }
.maker { font-size: 1.7cqw; font-weight: 800; letter-spacing: -0.02em; }
.issued { margin-top: 0.6cqh; font-size: 1cqw; font-weight: 600; color: var(--moss); }
.front-name { margin-top: 4.2cqh; font-size: 6.9cqw; font-weight: 900; line-height: 1.02; letter-spacing: -0.05em; }
.front-line { margin-top: 2.4cqh; font-size: 1.4cqw; font-weight: 700; line-height: 1.45; letter-spacing: -0.015em; }
.price-sheet { width: 100%; height: 100%; border: 0.38cqw solid var(--pine); border-radius: 1cqw; overflow: hidden; background: var(--milk); }
.price-sheet table { width: 100%; height: 100%; border-collapse: collapse; font-size: 1.32cqw; font-weight: 600; }
.price-sheet th { height: 5.4cqh; background: var(--pine); color: var(--milk); font-size: 1.06cqw; font-weight: 600; text-align: right; padding: 0 1cqw; white-space: nowrap; }
.price-sheet td { background: var(--milk); text-align: right; padding: 0 1cqw; white-space: nowrap; border-bottom: 1px solid var(--tray); }
.price-sheet .lft { text-align: left; }
.price-sheet tr.shelf-end td { border-bottom: 0.44cqw solid var(--leaf); }
.price-sheet tr:last-child td { border-bottom: 0; }
.price-sheet td:first-child { padding-left: 1.4cqw; }
.price-sheet .goods { font-weight: 800; }
.price-sheet .cut { color: var(--red); font-weight: 800; }
.price-sheet .thumb { width: 4.4cqw; padding: 0; }
.price-sheet .thumb svg { width: auto; height: calc(var(--row, 9cqh) * 0.82); max-width: 4.2cqw; display: block; margin: 0 auto; }
.price-sheet .later td { background: var(--frost); height: 6.6cqh; font-size: 1.12cqw; font-weight: 500; }
.price-sheet .later b { font-weight: 800; }
.price-sheet table.dense td { font-size: 1.06cqw; } .price-sheet table.dense .slot-key { padding: 0 0.4cqw; }
.slot-key { display: inline-block; min-width: 2.7cqw; padding: 0.15cqw 0.4cqw; border: 2px solid var(--pine); border-radius: 0.5cqw; background: var(--screen); font-weight: 800; text-align: center; }
.shut-copy { position: absolute; left: 7.2cqw; right: 7.2cqw; top: 6cqh; }
.shut-claim { font-size: 3.4cqw; font-weight: 900; line-height: 1.24; letter-spacing: -0.04em; white-space: nowrap; }
.shut-claim em { font-style: normal; color: var(--red); }
.shut-note { margin-top: 0.5cqh; font-size: 1.4cqw; font-weight: 600; line-height: 1.5; color: var(--moss); }
.todo { position: absolute; left: 5cqw; right: 5cqw; bottom: 7.4cqh; display: grid; grid-auto-flow: column; grid-auto-columns: 1fr; gap: 2.4cqw; list-style: none; }
.todo li { display: grid; grid-template-columns: 8.8cqw 1fr; align-items: center; gap: 1.1cqw; }
.todo .due { padding: 1cqh 0; border: 0.25cqw solid var(--pine); border-radius: 0.7cqw; background: var(--screen); font-size: 1.25cqw; font-weight: 800; text-align: center; white-space: nowrap; }
.todo .due.now { background: var(--red); color: var(--screen); }
.todo b { display: block; font-size: 1.25cqw; font-weight: 800; }
.todo span { font-size: 1.06cqw; font-weight: 500; }
@media print { html, body { height: auto; overflow: visible; } .slide { position: relative; inset: auto; width: 1600px; height: 900px; container-type: size; opacity: 1; visibility: visible; break-after: page; break-inside: avoid; } .slide:last-of-type { break-after: auto; } }
</style>
<style id="sl-169">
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
<section class="slide active" data-id="front" data-hd-skip>
  <svg id="art-front" class="face" viewBox="0 0 1600 900" role="img" aria-label="자판기 진열창에 놓인 신제품"></svg>
  <div class="front-copy">
    <p class="maker">여울담</p>
    <p class="issued">2026년 12월 17일, 유통사와 경영진 보고</p>
    <h1 class="front-name">2027년<br>신제품<br>발주 제안</h1>
    <p class="front-line">1차 5종 98만 개를 1월 22일까지 발주하면<br>3월 15일에 매장에 놓을 수 있음</p>
  </div>
</section>

<section class="slide" data-id="summary">
  <div class="topline"><span>핵심 요약</span><span>여울담 2027년 신제품 발주 제안</span></div>
  <h2 class="claim" data-hd="title">2027년 신제품 12종으로 매출 117억 원을 계획함</h2>
  <p class="scope" data-hd="sub">가격대별 매출 계획과 판단 근거 네 가지(공급가 기준, 2027년 3~12월)</p>
  <div class="bay" data-hd="body"><svg id="art-summary" viewBox="0 0 1440 608" role="img" aria-label="2027년 신제품 12종으로 매출 117억 원을 계획함"></svg></div>
  <p class="source">주: 매출은 유통사에 넘기는 공급가 기준이고 부가세를 뺀 계획값.<br>출처: 여울담 상품기획팀 2027년 신제품 사업계획(2026년 12월)</p>
</section>

<section class="slide" data-id="lineup">
  <div class="topline"><span>제품 라인업</span><span>여울담 2027년 신제품 발주 제안</span></div>
  <h2 class="claim" data-hd="title">신제품 12종은 네 품목군마다 세 가격대로 한 종씩 구성함</h2>
  <p class="scope" data-hd="sub">칸 위치로 본 품목군과 권장 소비자가(원, 2027년 출시 규격)</p>
  <div class="bay" data-hd="body"><svg id="art-lineup" viewBox="0 0 1440 608" role="img" aria-label="신제품 12종은 네 품목군마다 세 가격대로 한 종씩 구성함"></svg></div>
  <p class="source">주: 열은 품목군, 선반은 가격대임. 붉은 표시는 3월 15일에 먼저 출시하는 5종.<br>출처: 여울담 상품기획팀 제품 등록표(2026년 12월)</p>
</section>

<section class="slide" data-id="trial">
  <div class="topline"><span>시범 판매 결과</span><span>여울담 2027년 신제품 발주 제안</span></div>
  <h2 class="claim" data-hd="title">시범 판매한 12종 중 3종이 소진율 70%에 못 미침</h2>
  <p class="scope" data-hd="sub">칸별 남은 수량과 소진율(%, 제품당 1,000개 준비, 2026년 9월 7일~11월 1일)</p>
  <div class="bay" data-hd="body"><svg id="art-trial" viewBox="0 0 1440 608" role="img" aria-label="시범 판매한 12종 중 3종이 소진율 70%에 못 미침"></svg></div>
  <p class="source">주: 소진율은 준비 수량 가운데 판매된 비율. 12종을 합치면 12,000개 중 8,600개(72%)가 팔림.<br>출처: 여울담 직영 무인 매장 8곳 판매 기록(2026년 9~11월)</p>
</section>

<section class="slide" data-id="price">
  <div class="topline"><span>가격 비교</span><span>여울담 2027년 신제품 발주 제안</span></div>
  <h2 class="claim" data-hd="title">덜 팔린 3종은 모두 비슷한 제품보다 비쌈</h2>
  <p class="scope" data-hd="sub">제품이 놓인 선반의 높이로 본 권장 소비자가와 비슷한 제품의 평균가(원, 2026년 11월)</p>
  <div class="bay" data-hd="body"><svg id="art-price" viewBox="0 0 1440 608" role="img" aria-label="덜 팔린 3종은 모두 비슷한 제품보다 비쌈"></svg></div>
  <p class="source">주: 비슷한 제품의 평균가는 시범 판매 규격과 같은 용량으로 맞춘 값. 가격 때문에 덜 팔렸는지는 아직 검증하지 않음.<br>출처: 여울담 상품기획팀 유통 채널 6곳 가격 조사(2026년 11월)</p>
</section>

<section class="slide" data-id="hero">
  <div class="topline"><span>대표 제품 사양</span><span>여울담 2027년 신제품 발주 제안</span></div>
  <h2 class="claim" data-hd="title">감귤 착즙주스만 4,000원 제품 가운데 1차로 출시함</h2>
  <p class="scope" data-hd="sub">A3 감귤 착즙주스의 규격과 거래 조건(2027년 출시 규격)</p>
  <div class="bay" data-hd="body"><svg id="art-hero" viewBox="0 0 1440 608" role="img" aria-label="감귤 착즙주스만 4,000원 제품 가운데 1차로 출시함"></svg></div>
  <p class="source">주: 1차 출시 기준은 시범 판매 소진율 80% 이상.<br>출처: 여울담 제품개발팀 규격서, 직영 무인 매장 8곳 판매 기록(2026년 9~11월)</p>
</section>

<section class="slide" data-id="terms">
  <div class="topline"><span>사양과 거래 조건</span><span>여울담 2027년 신제품 발주 제안</span></div>
  <h2 class="claim" data-hd="title">1차 5종을 파는 유통사는 소비자가의 35%를 마진으로 받음</h2>
  <p class="scope" data-hd="sub">1차 5종의 규격, 가격, 물량(원, 만 개, 2027년 3월 15일 출시)</p>
  <div class="bay" data-hd="body"><div class="price-sheet" id="art-terms"></div></div>
  <p class="source">주: 소비자가, 공급가, 마진은 부가세를 뺀 개당 금액이고, 매장 가격은 부가세 10%를 더한 금액. 연간 물량은 2027년 12월까지의 계획.<br>출처: 여울담 영업팀 거래 조건표(2026년 12월)</p>
</section>

<section class="slide" data-id="launch">
  <div class="topline"><span>출시 일정</span><span>여울담 2027년 신제품 발주 제안</span></div>
  <h2 class="claim" data-hd="title">1차 5종은 1월 22일에 발주를 마감하고 3월 15일에 출시함</h2>
  <p class="scope" data-hd="sub">차수별 발주 마감, 준비 기간, 출시일(2027년 1~8월)</p>
  <div class="bay" data-hd="body"><svg id="art-launch" viewBox="0 0 1440 608" role="img" aria-label="1차 5종은 1월 22일에 발주를 마감하고 3월 15일에 출시함"></svg></div>
  <p class="source">주: 세 차수 모두 발주 마감부터 출시까지 52일. 유통사 입고는 출시 7일 전.<br>출처: 여울담 생산팀, 영업팀 출시 계획(2026년 12월)</p>
</section>

<section class="slide" data-id="payback">
  <div class="topline"><span>투자와 위험</span><span>여울담 2027년 신제품 발주 제안</span></div>
  <h2 class="claim" data-hd="title">계획대로 팔면 2027년 10월에 투자액 26억 원을 회수함</h2>
  <p class="scope" data-hd="sub">월말 누적 공헌이익 계획과 투자액 구성(억 원, 2027년 3~12월)</p>
  <div class="bay" data-hd="body"><svg id="art-payback" viewBox="0 0 1440 608" role="img" aria-label="계획대로 팔면 2027년 10월에 투자액 26억 원을 회수함"></svg></div>
  <p class="source">주: 모두 계획값. 공헌이익은 공급가 매출의 30%로 계산하고 월별 값은 반올림함.<br>출처: 여울담 재무팀 신제품 손익 계획(2026년 12월)</p>
</section>

<section class="slide" data-id="order" data-hd-skip>
  <!-- 마무리: 위쪽 표시창에 요청, 아래 배출구에 초도 물량을 개수대로 쌓음. 상품 1개의 뜻은 창 안에 적음 -->
  <svg id="art-order" class="face" viewBox="0 0 1600 900" role="img" aria-label="배출구에 쌓인 1차 출시 제품 5종의 초도 물량"></svg>
  <div class="shut-copy">
    <h2 class="shut-claim"><em>1월 22일</em>까지 초도 물량 98만 개, 11.9억 원의 발주를 요청함</h2>
    <p class="shut-note">연간 계획 490만 개의 20%. 12종의 판매가 모두 계획의 70%에 그치면 투자액 26억 원을 2027년에 회수하지 못함</p>
  </div>
  <ol class="todo">
    <li><p class="due">1월 8일(금)</p><p><b>유통사별 발주 수량 제출</b><span>영업팀, 제품별 초도 물량 기준</span></p></li>
    <li><p class="due now">1월 22일(금)</p><p><b>1차 5종 발주 마감</b><span>경영진 승인 뒤 생산 시작</span></p></li>
    <li><p class="due">2월 26일(금)</p><p><b>3차 3종 시제품 승인</b><span>제품개발팀, 용량을 늘린 규격</span></p></li>
  </ol>
  <p class="source">주: 11.9억 원은 공급가 기준이고 부가세를 뺀 금액. 출처: 여울담 영업팀, 생산팀 출시 계획(2026년 12월)</p>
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
/* 덱의 숫자는 모두 DATA에 둔다. 제품의 칸 번호 첫 글자가 가격대(선반), 숫자가 품목군(열)이다. */
const DATA = {
  year: 2027,
  pick: 'A3', /* 표지에서 빨갛게 고르고 대표 제품 장에서 설명할 칸 */
  /* 선반별 가격과 공급가(원). 제품마다 다르면 goods의 그 제품에 price와 supply를 적는다. 적은 값이 앞선다. */
  tiers: { A: { price: 4000, supply: 2600 }, B: { price: 2500, supply: 1625 }, C: { price: 1500, supply: 975 } },
  groups: ['탄산 음료', '차', '과일주스', '생활용품'],
  /* sold: 시범 소진율(%), like: 비슷한 제품 평균가, qty: 2027년 계획 물량(만 개), wave: 출시 차수 */
  goods: [
    { slot: 'A1', name: '무알코올 스파클링', pack: '750ml 유리병', life: '18개월', box: 12, sold: 40, like: 3200, qty: 20, wave: 3 },
    { slot: 'A2', name: '냉침 녹차', pack: '450ml 유리병', life: '냉장 60일', box: 20, sold: 70, like: 4200, qty: 30, wave: 2 },
    { slot: 'A3', name: '감귤 착즙주스', pack: '300ml 유리병', life: '냉장 45일', box: 20, sold: 80, like: 4500, qty: 40, wave: 1 },
    { slot: 'A4', name: '핸드크림', pack: '40ml 튜브', life: '36개월', box: 36, sold: 60, like: 3400, qty: 30, wave: 3 },
    { slot: 'B1', name: '자몽 탄산수', pack: '500ml 캔', life: '12개월', box: 24, sold: 90, like: 2800, qty: 80, wave: 1 },
    { slot: 'B2', name: '생강 홍차', pack: '400ml 유리병', life: '12개월', box: 20, sold: 70, like: 2600, qty: 60, wave: 2 },
    { slot: 'B3', name: '배 도라지 주스', pack: '300ml 파우치', life: '10개월', box: 20, sold: 70, like: 2500, qty: 60, wave: 2 },
    { slot: 'B4', name: '세안 비누', pack: '100g 종이 포장', life: '36개월', box: 48, sold: 50, like: 2000, qty: 40, wave: 3 },
    { slot: 'C1', name: '유자 탄산수', pack: '350ml 캔', life: '12개월', box: 24, sold: 90, like: 1600, qty: 130, wave: 1 },
    { slot: 'C2', name: '볶은 보리차', pack: '500ml 페트병', life: '9개월', box: 20, sold: 90, like: 1600, qty: 150, wave: 1 },
    { slot: 'C3', name: '사과주스', pack: '200ml 종이팩', life: '10개월', box: 24, sold: 70, like: 1500, qty: 110, wave: 2 },
    { slot: 'C4', name: '휴대용 물티슈', pack: '20매 파우치', life: '36개월', box: 40, sold: 80, like: 1700, qty: 90, wave: 1 }
  ],
  bar: 70, better: 'high', /* bar는 합격선. 원가율처럼 낮을수록 좋은 값이면 better를 'low'로 바꾼다. 선을 넘은 제품이 붉게 표시된다. */
  termsRows: 'first', /* 조건표에 실을 제품. 'first'는 1차 제품만 한 줄씩, 'all'은 전 제품을 한 줄씩 싣는다(14종까지) */
  monthNames: null, /* 영문 덱이면 달 이름 12개. 예: ['Jan', 'Feb', …] */
  salesNote: '3~12월, 공급가 기준',
  unitSales: 3.9, /* 상품 1개가 뜻하는 매출(억 원) */
  points: [['시범 판매', '소진율 70% 충족 9종', '8주 동안 12,000개 중 8,600개를 판매함'], ['유통사 조건', '마진 35%', '12종에 같은 비율을 적용함'], ['투자 회수', '2027년 10월', '투자액 26억 원, 누적 공헌이익 기준'], ['결정 요청', '1월 22일까지 1차 발주 확정', '초도 물량 98만 개, 공급가로 11.9억 원']],
  resize: { title: '가격은 두고 용량을 늘려 7월에 출시함', note: '2월 26일에 시제품을 보고 결정함', basis: '같은 용량의 비슷한 제품', list: [['A1', '500ml', '750ml', 4800], ['A4', '30ml', '40ml', 4533], ['B4', '80g', '100g', 2500]] },
  /* tall: 그림에서 상품의 높이(170 단위), parts: [이름, 설명, 점 x, 점 y, 글 y] */
  hero: { unit: '병', size: '높이 130mm', tall: 124, parts: [['뚜껑', '손으로 돌려 여는 38mm 마개', 390, 99.8, 104], ['용기', '유리병 300ml, 지름 68mm', 402, 232, 222], ['내용물', '감귤 과즙 100%', 404, 356, 340]], keep: ['보관', '냉장, 소비기한 45일'] },
  /* 날짜는 [월, 일]이다. 요일과 달력 눈금은 year에서 계산한다. */
  waves: [{ why: '소진율 80% 이상', order: [1, 22], open: [3, 15] }, { why: '소진율 70%', order: [3, 26], open: [5, 17] }, { why: '용량 확대 후 출시', order: [5, 14], open: [7, 5], proof: [2, 26, '용량 확대 시제품 승인'] }],
  /* mark: 월별 누적을 세는 도형의 이름, sums: 월말 누적(억 원), stop: 판매 미달을 판단할 달과 대상 차수, 할 일 */
  profit: { mark: '캔', from: 3, sums: [0.9, 2.8, 5.5, 8.9, 13.2, 17.6, 22.0, 26.4, 30.7, 35.1], invest: [['생산 설비', 12.0], ['출시 판촉', 8.0], ['시범 판매', 2.4], ['유통 입점', 2.0], ['용량 확대', 1.6]], stop: { month: 7, wave: 3, act: '추가 생산을 중단함' } },
  firstLot: 0.2, /* 초도 물량이 연간 물량에서 차지하는 몫 */
  vat: 0.1 /* 매장 가격에 더하는 부가세 */,
  /* 그림 안에 찍히는 말. 왼쪽은 이름표이므로 두고, 오른쪽만 주제에 맞게 바꾼다. */
  words: {
    '월': '월', '일': '일', '일월화수목금토': '일월화수목금토', '개': '개', '만': '만', '원': '원', '가격': '가격', '년 매출 계획': '년 매출 계획', '억 원': '억 원', '원 제품': '원 제품', '종': '종', '상품 1개': '상품 1개', '(반올림)': '(반올림)',
    '열': '열', '선반': '선반', '없음': '없음', '1차 출시': '1차 출시', ', ': ', ', '자료 없음': '자료 없음', '미달': '미달', '초과': '초과', '에서': '에서', '원 비쌈': '원 비쌈', '비슷한 제품': '비슷한 제품', '소진율 자료 없음': '소진율 자료 없음', '소진율': '소진율',
    '같은 용량 평균': '같은 용량 평균', '나머지': '나머지', '종은': '종은', '차이가 작음': '차이가 작음', '같거나 더 쌈': '같거나 더 쌈', '쌈': '쌈', '비쌈': '비쌈', '같음': '같음', '종의 시범 소진율': '종의 시범 소진율',
    '권장 소비자가': '권장 소비자가', '유통사 공급가': '유통사 공급가', '유통사 마진': '유통사 마진', '상자 입수': '상자 입수', '년 계획 물량': '년 계획 물량', '년 계획 매출': '년 계획 매출', '출시일': '출시일', '일 출시': '일 출시', '칸': '칸',
    '제품': '제품', '규격': '규격', '소비기한': '소비기한', '소비자가': '소비자가', '매장 가격': '매장 가격', '공급가': '공급가', '연간 물량': '연간 물량', '초도 물량': '초도 물량', '차': '차', '종, 연': '종, 연',
    '발주 마감': '발주 마감', '출시': '출시', '투자액': '투자액', '회수': '회수', '1개': '1개', '억 원, 선반 1칸': '억 원, 선반 1칸', '붉은': '붉은', '에서 누적 이익이 투자액': '에서 누적 이익이 투자액', '에 이름': '에 이름',
    '월까지 투자액': '월까지 투자액', '에 이르지 못함': '에 이르지 못함', '투자액 구성': '투자액 구성', '판매가 계획에 못 미칠 때': '판매가 계획에 못 미칠 때', '계획 물량의': '계획 물량의', '기간 내 미회수': '기간 내 미회수', '월에 회수': '월에 회수',
    '(하한)': '(하한)', '0보다 큰 값은 한 개로 표시': '0보다 큰 값은 한 개로 표시', '월 말 누적 판매가 계획의': '월 말 누적 판매가 계획의', '를 밑돌면': '를 밑돌면', '종의': '종의', '종의 초도 물량, 공급가': '종의 초도 물량, 공급가'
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
/* year, firstLot, vat를 지워도 멈추지 않게 기본값을 둔다. */
DATA.year ??= new Date().getFullYear(); DATA.firstLot ??= 0.2; DATA.vat ??= 0.1;
const BLANK = mal('자료 없음');
/* 순서와 날짜는 범위 안으로 맞추고, 그림에 쓰는 값은 0보다 작아지지 않게 한다. */
const within = (v, a, b) => Math.min(b, Math.max(a, Math.round(v) || 0)), above = v => v > 0 ? v : 0, cutOf = t => t.price && t.supply != null ? Math.round((1 - t.supply / t.price) * 100) + '%' : mal('자료 없음');
/* 장마다 따로 그린다. 값을 지웠거나 화면에서 뺀 장은 건너뛰고 나머지는 그대로 그린다. */
const scene = fn => { try { fn(); } catch (err) { console.info('건너뛴 그림:', fn.name, err.message); } };
const INK = '#14332B', MOSS = '#37564B', RED = '#B9211A', MILK = '#FBF4E1', TRAY = '#E8DCBD', SCREEN = '#FFFDF6', LEAF = '#74B699', FOREST = '#2F6D59', BUTTER = '#F1CF7A', FROST = '#E3F3EB', SEAM = '#97C7B3', STEEL = '#A9BDB2';
const good = slot => DATA.goods.find(g => g.slot === slot), won = v => v == null || !Number.isFinite(v) ? BLANK : v.toLocaleString('ko-KR'), wons = v => v == null ? BLANK : won(v) + mal('원');
/* 제품에 적은 price와 supply가 선반 값보다 앞선다. */
const tierOf = g => { const t = DATA.tiers[g.slot[0]] || {}; return { price: g.price ?? t.price, supply: g.supply ?? t.supply }; };
/* 한 선반의 가격이 여럿이면 가장 낮은 값과 높은 값을 함께 적는다. */
const tierText = r => { const v = [...new Set(DATA.goods.filter(g => g.slot[0] === r).map(g => tierOf(g).price).filter(p => p != null))].sort((a, b) => a - b); return v.length > 1 ? `${won(v[0])}~${won(v[v.length - 1])}` : won(v.length ? v[0] : DATA.tiers[r].price); };
const tierName = r => tierText(r) === BLANK ? `${r} ${mal('선반')}` : tierText(r) + mal('원 제품');
/* 합격선에 못 미친 제품인지 본다. */
const miss = g => g.sold != null && (DATA.better === 'low' ? g.sold > DATA.bar : g.sold < DATA.bar), bySold = (a, b) => DATA.better === 'low' ? (a.sold ?? 1e9) - (b.sold ?? 1e9) : b.sold - a.sold;
/* 값이 모두 정수면 소수점을 붙이지 않고, 하나라도 소수면 한 자리로 맞춘다. */
const places = list => list.every(v => v == null || Math.abs(v - Math.round(v)) < 0.05) ? 0 : 1, fixed = (v, d) => v == null ? BLANK : v.toLocaleString('ko-KR', { minimumFractionDigits: d, maximumFractionDigits: d });
/* 가격대와 품목군의 수, 칸 간격은 모두 DATA를 따른다. */
const ROWS = Object.keys(DATA.tiers || {}), COLS = (DATA.groups || []).length, spots = (DATA.groups || []).map((_, c) => c + 1), wave1 = (DATA.goods || []).filter(g => g.wave === 1).sort((a, b) => b.qty - a.qty);
const trim = v => (Math.abs(v - Math.round(v)) < 0.05 ? v.toFixed(0) : v.toFixed(1)), monthOf = m => DATA.monthNames ? DATA.monthNames[(m - 1) % 12] : `${m}${mal('월')}`, dateOf = ([m, d]) => DATA.monthNames ? `${monthOf(m)} ${d}` : `${m}${mal('월')} ${d}${mal('일')}`, weekdays = /\s/.test(mal('일월화수목금토')) ? mal('일월화수목금토').split(/\s+/) : mal('일월화수목금토'), dayName = ([m, d]) => `${dateOf([m, d])}${DATA.monthNames ? ' ' : ''}(${weekdays[new Date(Date.UTC(DATA.year, m - 1, d)).getUTCDay()]})`;
/* lots: 만 단위 물량을 글로 바꾼다. 1만 개가 안 되면 낱개로 적는다. */
const lots = (v, unit = mal('개')) => v == null || Number.isNaN(v) ? BLANK : v < 1 || !mal('만') ? won(Math.round(v * 10000)) + unit : `${won(Math.round(v * 100) / 100)}${mal('만')} ${unit}`;
const put = (id, parts) => { document.getElementById('art-' + id).innerHTML = parts.join('').replace(/ ([\w-]+)="([^"]*)"/g, (m, k, v) => ` ${k}="${sane(k, v)}"`); };
const box = (x, y, w, h, fill, more = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${more}/>`;
const seg = (x1, y1, x2, y2, tone = INK, wide = 2, more = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${tone}" stroke-width="${wide}" ${more}/>`;
const say = (x, y, words, size = 17, bold = 600, tone = INK, side = 'start') => `<text x="${x}" y="${y}" font-size="${size}" font-weight="${bold}" fill="${tone}" text-anchor="${side}">${words}</text>`;
/* em: 글자 크기 1일 때의 어림 너비. 웹글꼴이 늦게 실려도 같은 결과가 나오게 표로 계산한다. */
const em = t => [...String(t)].reduce((a, c) => a + (/[0-9~]/.test(c) ? 0.655 : /[,. ()]/.test(c) ? 0.31 : /[a-z]/i.test(c) ? 0.6 : HANJA.test(c) ? 1 : 0.89), 0);
/* cost: 숫자와 "원"을 한 글자 줄로 쓰고, 자릿수가 늘면 room 안에 들도록 크기를 줄인다. */
const cost = (x, y, v, size, room, unit = 17) => { const t = typeof v === 'string' ? v : won(v), px = Math.min(size, Math.floor((room - unit * 0.89 - 4) / em(t) * 10) / 10); return t === BLANK ? say(x, y, t, 20, 700) : say(x, y, `${t}<tspan dx="3" font-size="${Math.min(unit, px)}" font-weight="600">${mal('원')}</tspan>`, px, 800); };
/* halo: 칸막이 선이 글자를 지나지 않게 진열창 색을 두른다. */
const halo = t => t.replace('<text', `<text stroke="${MILK}" stroke-width="7" stroke-linejoin="round" paint-order="stroke"`);
/* fold: 정해진 너비에서 띄어쓰기 단위로 줄을 바꾼다. */
const fold = (words, size, room) => tomak(words)[0].reduce((a, w) => { const next = a[a.length - 1] ? a[a.length - 1] + tomak(words)[1] + w : w; if (em(next) * size > room && a[a.length - 1]) a.push(w); else a[a.length - 1] = next; return a; }, ['']);

/* 상품 그림: 100×170 칸에 바닥선 168로 세운다. --skin은 몸통 색, --edge는 윤곽 굵기다. */
const orb = (x, y, r, rind = BUTTER, flesh = SCREEN) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${rind}" class="o"/><circle cx="${x}" cy="${y}" r="${r * 0.78}" fill="${flesh}"/>` + [0, 1, 2, 3, 4, 5, 6, 7].map(i => { const a = i * Math.PI / 4, b = a + 0.62, m = r * 0.68, p = k => `${(x + m * Math.cos(k)).toFixed(1)} ${(y + m * Math.sin(k)).toFixed(1)}`; return `<path d="M${(x + r * 0.12 * Math.cos(a + 0.31)).toFixed(1)} ${(y + r * 0.12 * Math.sin(a + 0.31)).toFixed(1)}L${p(a)}A${m} ${m} 0 0 1 ${p(b)}Z" fill="${rind}"/>`; }).join('');
const leafy = (x, y, s, turn, tone = FOREST) => `<g transform="translate(${x} ${y}) rotate(${turn}) scale(${s})"><path d="M0 0C-9-8-9-20 0-30C9-20 9-8 0 0Z" fill="${tone}"/><path d="M0 0V-23M0-8l-4-4M0-8l4-4M0-15l-3-4M0-15l3-4" stroke="${MILK}" stroke-width="1.2" fill="none"/></g>`;
const solid = (key, shape, inside, over = '') => `<clipPath id="cut-${key}"><path d="${shape}"/></clipPath><path d="${shape}" fill="var(--skin)"/><g clip-path="url(#cut-${key})">${inside}</g><path d="${shape}" fill="none" class="o"/>${over}`;
const gloss = (x, y, h, w = 4) => box(x, y, w, h, '#FFFFFF', `rx="${w / 2}" opacity="0.62"`), dusk = (x, y, w, h) => box(x, y, w, h, INK, 'opacity="0.15"');
const SHAPES = {
  A1: ['#2F6D59', solid('A1', 'M41 14H59V44C59 60 76 68 76 88V160Q76 168 68 168H32Q24 168 24 160V88C24 68 41 60 41 44Z', dusk(64, 0, 20, 170) + box(24, 98, 52, 44, SCREEN) + box(24, 98, 52, 4, BUTTER) + box(24, 138, 52, 4, BUTTER) + `<circle cx="43" cy="121" r="8" fill="none" stroke="${FOREST}" stroke-width="2.4"/><circle cx="56" cy="114" r="4.6" fill="none" stroke="${FOREST}" stroke-width="2.2"/><circle cx="57" cy="128" r="3" fill="${FOREST}"/>` + box(38, 12, 24, 34, BUTTER) + `<path d="M38 40l6 6 6-6 6 6 6-6v10H38Z" fill="${BUTTER}"/>` + seg(41, 24, 59, 24, INK, 1.4) + gloss(30, 80, 14), `<path d="M39 14Q39 3 50 3T61 14Z" fill="${BUTTER}" class="o"/>`)],
  A2: ['#A9D2BE', solid('A2', 'M36 34H64V44C64 54 74 58 74 72V160Q74 168 66 168H34Q26 168 26 160V72C26 58 36 54 36 44Z', box(20, 74, 60, 100, LEAF) + dusk(63, 0, 20, 170) + leafy(50, 146, 1.55, 0) + leafy(49, 150, 1.05, -58) + leafy(51, 150, 1.05, 58) + gloss(31, 78, 60), box(32, 10, 36, 24, BUTTER, 'rx="4" class="o"') + seg(32, 18, 68, 18, INK, 1.2) + seg(32, 26, 68, 26, INK, 1.2))],
  A3: ['#F1CF7A', solid('A3', 'M36 60H64V66C64 74 82 78 82 94V158Q82 168 72 168H28Q18 168 18 158V94C18 78 36 74 36 66Z', box(18, 58, 66, 28, SCREEN, 'opacity="0.6"') + box(18, 98, 64, 52, SCREEN) + orb(50, 124, 21) + leafy(63, 107, 0.55, 48) + dusk(70, 0, 20, 170) + gloss(24, 90, 58), box(32, 44, 36, 16, FOREST, 'rx="3" class="o"') + [38, 44, 50, 56, 62].map(x => seg(x, 47, x, 57, SCREEN, 1.4)).join(''))],
  A4: ['#CFE6DA', solid('A4', 'M17 36H83L69 142H31Z', box(10, 36, 80, 12, FOREST) + [22, 29, 36, 43, 50, 57, 64, 71, 78].map(x => seg(x, 37, x, 47, SCREEN, 1)).join('') + dusk(66, 0, 20, 170) + `<path d="M50 74c-15 9-15 33 0 40c15-7 15-31 0-40Z" fill="${SCREEN}" stroke="${FOREST}" stroke-width="2.2"/>` + leafy(50, 109, 0.85, 0, LEAF) + box(38, 124, 24, 3, FOREST) + gloss(31, 54, 46), box(33, 142, 34, 26, SCREEN, 'rx="4" class="o"') + [40, 46, 52, 58].map(x => seg(x + 1, 148, x + 1, 163, STEEL, 1.6)).join(''))],
  B1: ['#74B699', solid('B1', 'M28 32H72L78 44V156L72 168H28L22 156V44Z', box(20, 100, 60, 44, SCREEN) + orb(50, 98, 24, BUTTER) + `<circle cx="34" cy="62" r="3.6" fill="${SCREEN}"/><circle cx="46" cy="54" r="2.4" fill="${SCREEN}"/><circle cx="61" cy="64" r="4.4" fill="${SCREEN}"/>` + box(34, 131, 32, 4, FOREST) + dusk(68, 0, 14, 170) + gloss(27, 52, 90), `<path d="M28 32H72L68 26H32Z" fill="${STEEL}" class="o"/>` + seg(24, 160, 76, 160, INK, 1.3))],
  B2: ['#D9A952', solid('B2', 'M37 38H63V52C63 66 78 70 78 88V158Q78 168 68 168H32Q22 168 22 158V88C22 70 37 66 37 52Z', box(20, 36, 60, 26, SCREEN, 'opacity="0.55"') + box(22, 98, 56, 46, SCREEN) + `<path d="M34 116H60V124Q60 135 47 135T34 124Z" fill="${FOREST}"/><path d="M60 118q8 0 8 5t-9 6" fill="none" stroke="${FOREST}" stroke-width="2.6"/><path d="M42 111q-4-4 0-8M51 111q-4-4 0-8" fill="none" stroke="${FOREST}" stroke-width="2"/>` + seg(32, 139, 64, 139, FOREST, 2) + dusk(67, 0, 14, 170) + gloss(28, 86, 66), box(34, 22, 32, 16, FOREST, 'rx="3" class="o"'))],
  B3: ['#E3F3EB', solid('B3', 'M24 62H76Q80 62 80 68L84 160Q84 168 76 168H24Q16 168 16 160L20 68Q20 62 24 62Z', box(10, 58, 80, 12, LEAF) + `<path d="M50 88C42 88 43 100 38 108C28 122 35 142 50 142S72 122 62 108C57 100 58 88 50 88Z" fill="${BUTTER}" stroke="${INK}" stroke-width="1.8"/><path d="M50 88q0-8 5-11" stroke="${INK}" stroke-width="2.4" fill="none"/>` + leafy(54, 82, 0.55, 66) + `<circle cx="45" cy="122" r="1.4" fill="${INK}"/><circle cx="54" cy="116" r="1.4" fill="${INK}"/><circle cx="55" cy="129" r="1.4" fill="${INK}"/>` + `<path d="M10 154H90V170H10Z" fill="${LEAF}"/>` + dusk(73, 0, 20, 170) + gloss(24, 76, 64), box(43, 50, 14, 12, SCREEN, 'class="o"') + box(38, 36, 24, 16, FOREST, 'rx="3" class="o"'))],
  B4: ['#A9D2BE', solid('B4', 'M10 112L22 100H94V156L82 168H10Z', `<path d="M10 112L22 100H94L82 112Z" fill="${SCREEN}" opacity="0.6"/><path d="M82 112L94 100V156L82 168Z" fill="${INK}" opacity="0.2"/>` + box(30, 112, 32, 56, SCREEN) + `<path d="M30 112L42 100H74L62 112Z" fill="${SCREEN}"/><ellipse cx="46" cy="140" rx="12" ry="15" fill="${BUTTER}" stroke="${INK}" stroke-width="1.6"/><circle cx="42" cy="134" r="3" fill="${SCREEN}"/><circle cx="49" cy="141" r="4" fill="${SCREEN}"/><circle cx="43" cy="146" r="2" fill="${SCREEN}"/>` + gloss(15, 120, 36, 3), `<path d="M10 112H82V168M82 112L94 100" fill="none" class="o"/>`)],
  C1: ['#F1CF7A', solid('C1', 'M28 60H72L78 72V156L72 168H28L22 156V72Z', box(20, 80, 60, 70, SCREEN) + `<path d="M20 80q8 8 15 0t15 0t15 0t15 0V70H20Z" fill="${LEAF}"/>` + orb(50, 118, 22) + leafy(64, 101, 0.6, 50) + dusk(68, 0, 14, 170) + gloss(27, 78, 70), `<path d="M28 60H72L68 54H32Z" fill="${STEEL}" class="o"/>` + seg(24, 160, 76, 160, INK, 1.3))],
  C2: ['#E0B45C', solid('C2', 'M41 34H59V42C59 54 76 58 76 74V92L72 98L76 104V160Q76 168 68 168H32Q24 168 24 160V104L28 98L24 92V74C24 58 41 54 41 42Z', box(20, 32, 60, 24, SCREEN, 'opacity="0.55"') + box(20, 102, 60, 42, FOREST) + `<path d="M50 140V112" stroke="${BUTTER}" stroke-width="2"/>` + [0, 1, 2].map(i => `<ellipse cx="44" cy="${116 + i * 8}" rx="3" ry="5.4" transform="rotate(-28 44 ${116 + i * 8})" fill="${BUTTER}"/><ellipse cx="56" cy="${116 + i * 8}" rx="3" ry="5.4" transform="rotate(28 56 ${116 + i * 8})" fill="${BUTTER}"/>`).join('') + `<ellipse cx="50" cy="109" rx="3" ry="5" fill="${BUTTER}"/>` + seg(24, 152, 76, 152, INK, 1.2, 'opacity="0.4"') + dusk(65, 0, 14, 170) + gloss(30, 72, 72), box(38, 20, 24, 14, SCREEN, 'rx="3" class="o"') + seg(38, 29, 62, 29, INK, 1.2))],
  C3: ['#E3F3EB', solid('C3', 'M20 84L32 74H82V158L70 168H20Z', box(20, 84, 50, 26, LEAF) + `<path d="M20 84L32 74H82L70 84Z" fill="${SCREEN}"/><path d="M70 84L82 74V158L70 168Z" fill="${INK}" opacity="0.2"/><path d="M45 122c-6-6-17-3-17 8c0 12 9 21 17 17c8 4 17-5 17-17c0-11-11-14-17-8Z" fill="${BUTTER}" stroke="${INK}" stroke-width="1.8"/><path d="M45 122q0-6 4-9" stroke="${INK}" stroke-width="2.2" fill="none"/>` + leafy(48, 118, 0.5, 70) + gloss(25, 92, 66, 3), `<path d="M20 84H70V168M70 84L82 74" fill="none" class="o"/><path d="M58 79L64 46L78 40" fill="none" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><path d="M58 79L64 46L78 40" fill="none" stroke="${SCREEN}" stroke-width="3.4" stroke-linejoin="round"/>`)],
  C4: ['#CFE6DA', `<path d="M34 104C30 92 42 90 42 80C50 86 52 78 60 84C58 92 70 94 66 104Z" fill="${SCREEN}" class="o"/>` + solid('C4', 'M8 104L13 100H87L92 104V164L87 168H13L8 164Z', box(6, 98, 9, 72, LEAF) + box(85, 98, 9, 72, LEAF) + [106, 114, 122, 130, 138, 146, 154, 162].map(y => seg(8, y, 14, y, INK, 1) + seg(86, y, 92, y, INK, 1)).join('') + box(6, 152, 88, 18, INK, 'opacity="0.13"') + gloss(20, 104, 58, 3), box(28, 104, 44, 34, SCREEN, 'rx="8" class="o"') + `<path d="M50 111c-7 9-7 17 0 17s7-8 0-17Z" fill="${LEAF}" stroke="${INK}" stroke-width="1.6"/>` + box(34, 146, 32, 4, FOREST))]
};
/* 그림을 아직 그리지 않은 칸은 무늬 없는 상자로 놓아 장이 비지 않게 한다. */
DATA.goods.forEach(g => { SHAPES[g.slot] ??= [BUTTER, solid(g.slot, 'M20 62H80V160Q80 168 72 168H28Q20 168 20 160Z', box(20, 96, 60, 40, SCREEN) + dusk(66, 60, 16, 110) + gloss(28, 72, 80))]; });
document.body.insertAdjacentHTML('beforeend', `<svg class="sprite-rack" aria-hidden="true"><style>.o{stroke:${INK};stroke-width:var(--edge);stroke-linejoin:round}</style>${Object.keys(SHAPES).map(k => `<symbol id="goods-${k}" viewBox="0 0 100 170">${SHAPES[k][1]}</symbol>`).join('')}</svg>`);

/* stand: 바닥선 (cx, floor)에 상품을 세운다. s는 170 단위 높이의 배율이다. */
const stand = (slot, cx, floor, s, skin, more = '') => `<use href="#goods-${slot}" x="${cx - 50 * s}" y="${floor - 168 * s}" width="${100 * s}" height="${170 * s}" style="--skin:${skin || SHAPES[slot][0]};--edge:${s > 1.5 ? 1.7 : s > 0.7 ? 2.2 : 3.2}" ${more}/>`;
const key = (x, y, name, lit, w = 44, h = 30) => box(x, y, w, h, lit ? RED : SCREEN, `rx="7" stroke="${INK}" stroke-width="2"`) + say(x + w / 2, y + h / 2 + 6, name, 17, 800, lit ? '#FFFFFF' : INK, 'middle');
const pane = (x, y, w, h, fill = MILK) => box(x, y, w, h, fill, `rx="16" stroke="${INK}" stroke-width="6"`);
const rim = (x, y, w, h) => box(x, y, w, h, 'none', `rx="16" stroke="${INK}" stroke-width="6"`);
/* hook: 정면에서 본 나선 걸이. 상품 뒤 고리와 앞 고리를 따로 준다. */
const hook = (cx, floor, s, front) => { const r = 47 * s, d = front ? `M${cx - r} ${floor - 34 * s}A${r} ${29 * s} 0 0 0 ${cx + r} ${floor - 34 * s}q0 ${-14 * s} ${-9 * s} ${-19 * s}` : `M${cx - r * 0.9} ${floor - 40 * s}A${r * 0.9} ${30 * s} 0 1 1 ${cx + r * 0.9} ${floor - 40 * s}`; return `<path d="${d}" fill="none" stroke="${front ? INK : STEEL}" stroke-width="${front ? 7 * s : 4 * s}" stroke-linecap="round"/>` + (front ? `<path d="${d}" fill="none" stroke="${FROST}" stroke-width="${3.6 * s}" stroke-linecap="round"/>` : ''); };
/* coil: 옆에서 본 나선 걸이. 한 바퀴가 상품 한 개 자리다. */
const coil = (x, y, pitch, turns, r, front, tone = MOSS, wide = 2.4) => { let d = ''; for (let i = 0; i < turns; i++) { const a = x + i * pitch, m = a + pitch / 2, b = a + pitch; d += front ? `M${m} ${y - r}C${m + pitch * 0.42} ${y - r} ${m + pitch * 0.42} ${y + r} ${m} ${y + r}` : `M${m} ${y + r}C${m - pitch * 0.5} ${y + r} ${m - pitch * 0.2} ${y - r} ${b + pitch / 2 > x + turns * pitch ? m : b + pitch / 2} ${y - r}`; } return `<path d="${d}" fill="none" stroke="${tone}" stroke-width="${wide}" stroke-linecap="round" ${front ? '' : 'opacity="0.45"'}/>`; };

function drawFront() {
  const x0 = 604, gap = COLS < 4 ? 340 : 268, mid = c => x0 + 30 + gap * (c + 0.5), prices = DATA.goods.map(g => tierOf(g).price).filter(v => v != null), range = `${won(Math.min(...prices))}~${won(Math.max(...prices))}${mal('원')}`, art = [box(0, 0, 1600, 900, '#BFE3D3'), box(0, 0, 26, 900, FROST), box(26, 0, 4, 900, SEAM), box(x0 - 34, 0, 3, 900, SEAM)];
  art.push(box(x0, 28, 1100, 960, INK, 'rx="34"'), box(x0 + 20, 48, 1100, 960, MILK, 'rx="20"'), box(x0 + 20, 48, 1100, 26, SCREEN), box(x0 + 20, 74, 1100, 7, TRAY));
  ROWS.slice(0, 2).forEach((row, k) => {
    const y = 404 + k * 408;
    art.push(box(x0 + 20, y - 26, 1100, 26, TRAY), seg(x0 + 20, y - 26, 1600, y - 26, '#D6C79F', 2));
    /* 화면 오른쪽 밖으로 나가는 열은 그리지 않는다. */
    for (let c = 0; c < COLS && mid(c) - gap / 2 < 1600; c++) {
      const cx = mid(c), slot = row + (c + 1), lit = slot === DATA.pick;
      if (c) art.push(seg(cx - gap / 2, k ? 462 : 81, cx - gap / 2, y - 26, TRAY, 5));
      art.push(hook(cx, y - 6, 2, false), good(slot) ? stand(slot, cx, y - 8, 1.94, lit ? RED : null) : '', hook(cx, y - 6, 2, true));
    }
    art.push(box(x0 + 20, y, 1100, 58, FOREST), box(x0 + 20, y, 1100, 6, LEAF), box(x0 + 20, y + 54, 1100, 6, INK));
    for (let c = 0; c < COLS && mid(c) - gap / 2 < 1600; c++) { const cx = mid(c), slot = row + (c + 1); if (good(slot)) art.push(key(cx - 108, y + 14, slot, slot === DATA.pick, 52, 33), box(cx - 46, y + 14, 134, 33, SCREEN, 'rx="5"'), cx < 1510 ? say(cx + 21, y + 38, wons(tierOf(good(slot)).price), 21, 800, INK, 'middle') : ''); }
  });
  art.push(`<path d="M1010 48L1130 48L700 900H624V812Z" fill="#FFFFFF" opacity="0.13"/><path d="M1168 48H1200L770 900H738Z" fill="#FFFFFF" opacity="0.13"/>`);
  /* 왼쪽 조작부: 가격 표시기, 선택 단추, 동전 투입구 */
  art.push(box(80, 624, 444, 82, INK, 'rx="14"'), box(90, 634, 424, 62, SCREEN, 'rx="7"'), say(108, 673, mal('가격'), 18, 700, MOSS), say(496, 677, range, Math.min(36, Math.floor(336 / em(range))), 800, INK, 'end'));
  const wide = (328 - 10 * COLS) / COLS, tall = 138 / ROWS.length - 10;
  ROWS.forEach((r, i) => spots.forEach((n, j) => { if (!good(r + n)) return; const lit = r + n === DATA.pick, x = 80 + j * (wide + 10), y = 728 + i * (tall + 10); art.push(box(x, y + 4, wide, tall, INK, 'rx="9"'), box(x, y, wide, tall, lit ? RED : FROST, `rx="9" stroke="${INK}" stroke-width="2.4"`), say(x + wide / 2, y + tall / 2 + 7, r + n, 19, 800, lit ? '#FFFFFF' : INK, 'middle')); }));
  art.push(box(424, 728, 100, 132, SEAM, `rx="12" stroke="${INK}" stroke-width="2.4"`), `<circle cx="474" cy="776" r="30" fill="${FROST}" stroke="${INK}" stroke-width="2.4"/>`, box(470, 756, 8, 40, INK, 'rx="4"'), box(444, 824, 60, 18, INK, 'rx="5"'), box(448, 827, 52, 5, STEEL, 'rx="2"'));
  put('front', art);
}

function drawSummary() {
  const sum = r => DATA.goods.filter(g => g.slot[0] === r).reduce((a, g) => a + g.qty * (tierOf(g).supply || 0) / 10000, 0), total = ROWS.reduce((a, r) => a + sum(r), 0), blank = r => DATA.goods.filter(g => g.slot[0] === r).every(g => g.qty == null || tierOf(g).supply == null), deci = places(ROWS.map(sum)), tall = 423 / ROWS.length, most = Math.max(0, ...ROWS.map(sum));
  /* 한 줄은 12개까지다. unitSales로 넘치면 넘치지 않는 단위로 바꾼다. */
  const unit = DATA.unitSales > 0 && most / DATA.unitSales < 12.5 ? DATA.unitSales : [0.1, 0.2, 0.5, 1, 2, 5, 10, 20, 50, 100].find(u => most / u < 12.5) || Math.ceil(most / 12);
  const art = [pane(3, 3, 744, 602), box(6, 6, 738, 146, INK, 'rx="13"'), box(24, 24, 702, 110, SCREEN, 'rx="8"'), say(48, 70, `${DATA.year}${mal('년 매출 계획')}`, 22, 700), say(48, 102, DATA.salesNote, 18, 600, MOSS), say(704, 113, `${trim(total)}<tspan font-size="44" dx="8" letter-spacing="0" style="letter-spacing:0">${mal('억 원')}</tspan>`, 98, 900, RED, 'end').replace('<text', '<text style="font-variant-numeric:proportional-nums;letter-spacing:-3px"')];
  ROWS.forEach((r, i) => {
    const y = 141 + (i + 1) * tall, four = DATA.goods.filter(g => g.slot[0] === r).sort((a, b) => b.qty - a.qty), v = sum(r), n = Math.round(v / unit), face = four[0]?.slot;
    art.push(coil(172, y - 34, 46, 12, 28, false, MOSS, 2));
    for (let k = 0; k < n; k++) art.push(stand(face, 195 + k * 46, y - 1, 0.5));
    art.push(coil(172, y - 34, 46, 12, 28, true, MOSS, 2), box(6, y, 738, i === ROWS.length - 1 ? 40 : 34, FOREST), say(28, y + 24, `${tierName(r)} ${four.length}${mal('종')}`, 18, 700, '#FFFFFF'), say(722, y + 24, blank(r) ? BLANK : `${fixed(v, deci)}${mal('억 원')} (${total ? (v / total * 100).toFixed(1) + '%' : mal('자료 없음')})`, 20, 800, '#FFFFFF', 'end'));
    art.push(cost(30, y - 28, tierText(r), 34, 132));
  });
  art.push(rim(3, 3, 744, 602));
  DATA.points.forEach(([a, b, c], i) => {
    const y = 10 + i * 151, last = i === DATA.points.length - 1;
    art.push(`<circle cx="842" cy="${y + 66}" r="38" fill="${INK}"/><circle cx="842" cy="${y + 61}" r="38" fill="${last ? FOREST : FROST}" stroke="${INK}" stroke-width="3"/>`, say(842, y + 71, i + 1, 28, 800, last ? '#FFFFFF' : INK, 'middle'));
    art.push(say(912, y + 28, a, 18, 700, MOSS), say(912, y + 68, b, 32, 800), say(912, y + 100, c, 19, 500));
    if (!last) art.push(seg(912, y + 135, 1440, y + 135, SEAM, 2));
  });
  art.push(say(30, 178, `${mal('상품 1개')} = ${unit}${mal('억 원')}${ROWS.some(r => Math.abs(sum(r) / unit - Math.round(sum(r) / unit)) > 0.05) ? mal('(반올림)') : ''}`, 17, 600, MOSS));
  put('summary', art);
}

function drawLineup() {
  const art = [pane(3, 3, 1434, 602)], x0 = 146, w = 1288 / COLS, h = 558 / ROWS.length, size = Math.min(0.78, (h - 54) / 168), last = ROWS.length - 1;
  DATA.groups.forEach((g, c) => art.push(say(x0 + c * w + w / 2, 33, `${c + 1}${mal('열')} ${g}`, 19, 800, INK, 'middle')));
  ROWS.forEach((r, i) => {
    const y = (i + 1) * h;
    art.push(box(6, y - 12, 1428, 12, TRAY), say(24, y - 74, `${r} ${mal('선반')}`, 18, 700, MOSS), cost(24, y - 36, tierText(r), 33, 116));
    for (let c = 0; c < COLS; c++) {
      const g = good(r + (c + 1)), cx = x0 + c * w + Math.round(w * 0.23), one = g?.wave === 1;
      art.push(seg(x0 + c * w, 44 + i * h + 2, x0 + c * w, y, TRAY, 4));
      art.push(hook(cx, y - 3, size + 0.04, false), g ? stand(g.slot, cx, y - 3, size) : '', hook(cx, y - 3, size + 0.04, true));
      if (!g) { art.push(say(cx + 62, y - 58, mal('없음'), 17, 600, MOSS)); continue; }
      art.push(say(cx + 62, y - 84, g.pack.split(' ')[0], 26, 800), say(cx + 62, y - 58, g.pack.includes(' ') ? g.pack.slice(g.pack.indexOf(' ') + 1) : '', 17, 600, MOSS));
      if (one) art.push(box(cx + 62, y - 44, 92, 27, RED, 'rx="13.5"'), say(cx + 108, y - 25, mal('1차 출시'), 16, 700, '#FFFFFF', 'middle'));
    }
    art.push(box(6, y, 1428, i === last ? 45 : 42, FOREST), box(6, y, 1428, 4, LEAF));
    for (let c = 0; c < COLS; c++) { const g = good(r + (c + 1)), x = x0 + c * w + 12; if (g) art.push(key(x, y + 9, g.slot, false, 42, 28), say(x + 54, y + 30, g.name, 21, 800, '#FFFFFF')); }
  });
  art.push(rim(3, 3, 1434, 602));
  put('lineup', art);
}

function drawTrial() {
  const rows = [...DATA.goods].sort((a, b) => bySold(a, b) || b.qty - a.qty), per = Math.ceil(rows.length / 2), tall = Math.min(149, Math.floor(5960 / per) / 10), art = [];
  /* 한 열이 일곱 줄 이상이면 단추, 이름, 값, 상품을 줄 높이에 맞춰 낮추고 줄인다. */
  const slim = tall < 80, keyUp = Math.min(86, tall - 5), keyH = slim ? 22 : 28, nameUp = Math.min(30, keyUp - keyH - 17), size = Math.min(0.43, (tall - 18) / 170), ring = Math.min(30, (tall - 26) / 2), mid = Math.min(48, 18 + ring);
  [0, 1].forEach(c => {
    const X = c * 734, part = rows.slice(c * per, (c + 1) * per);
    art.push(pane(X + 3, 3, 700, Math.min(602, Math.ceil(part.length * tall) + 6)));
    part.forEach((g, i) => {
      const y = 6 + (i + 1) * tall, none = g.sold == null, low = miss(g), left = none ? 0 : Math.min(10, 10 - g.sold / 10), x = X + 190;
      art.push(box(X + 6, y - 9, 694, 9, i === part.length - 1 ? TRAY : FOREST), box(X + 178, y - 14, 430, 5, TRAY));
      art.push(key(X + 20, y - keyUp, g.slot, low, 42, keyH), say(X + 20, y - nameUp, g.name, slim ? 16 : 19, 800));
      art.push(coil(x, y - mid, 41, 10, ring, false));
      for (let k = 0; k < left; k++) art.push(stand(g.slot, x + 20.5 + k * 41, y - 14, size));
      art.push(coil(x, y - mid, 41, 10, ring, true));
      art.push(say(X + 686, y - (slim ? 20 : 38), none ? BLANK : g.sold + '%', none ? 19 : Math.min(slim ? 24 : 30, 66 / em(g.sold + '%')), 800, low ? RED : INK, 'end'));
      if (low) art.push(say(X + 686, y - (slim ? 42 : Math.min(72, tall - 20)), mal(DATA.better === 'low' ? '초과' : '미달'), slim ? 16 : 17, 800, RED, 'end'));
    });
  });
  put('trial', art);
}

function drawPrice() {
  /* 비싼 제품만 크게 세운다. 선반의 높이가 가격이고 0원에서 시작한다. 나머지는 오른쪽에 차이만 적는다. */
  const gapOf = g => tierOf(g).price - g.like, known = DATA.goods.filter(g => g.like > 0 && tierOf(g).price != null), blind = DATA.goods.filter(g => g.like == null || tierOf(g).price == null), dear = known.filter(g => gapOf(g) > 0).sort((a, b) => gapOf(b) / b.like - gapOf(a) / a.like), show = dear.slice(0, 4), rest = known.filter(g => !show.includes(g)).sort((a, b) => gapOf(a) - gapOf(b));
  const W0 = 956, base = 486, top = Math.max(...show.map(g => Math.max(g.like, tierOf(g).price)), 1), rate = 352 / top, Y = v => base - v * rate, w = (W0 - 14) / Math.max(1, show.length), art = [pane(3, 3, W0, 602)];
  /* 글자는 기둥 오른쪽에 남는 폭과 칸의 폭에 맞춘다. 칸마다 크기가 다르지 않게 가장 긴 글에 맞춰 함께 줄인다. */
  const room = w * 0.49 - 32, fitAll = (size, wide, text) => Math.min(size, ...show.map(g => wide / em(text(g)) / 1.04)), Z = [fitAll(30, room, g => `${won(tierOf(g).price)}${mal('원')}`), fitAll(21, room, g => `${won(gapOf(g))}${mal('원 비쌈')}`), fitAll(24, room, g => `${won(g.like)}${mal('원')}`), fitAll(17, room, () => mal('비슷한 제품')), fitAll(19, w * 0.42 - 8, g => g.sold == null ? mal('소진율 자료 없음') : `${mal('소진율')} ${g.sold}%`)];
  show.forEach((g, i) => {
    const x = 10 + i * w, p = tierOf(g).price, y = Y(p), t = Y(g.like), up = (p / g.like - 1) * 100, plan = (DATA.resize?.list || []).find(v => v[0] === g.slot), cx = x + w * 0.3, bx = x + w * 0.09, bw = w * 0.42, tx = bx + bw + 18;
    if (i) art.push(seg(x, 8, x, base, TRAY, 4));
    /* 선반을 받치는 기둥. 붉은 토막이 비슷한 제품보다 비싼 만큼이다. */
    art.push(box(bx, t, bw, base - t, FOREST), box(bx, y, bw, t - y, RED), box(bx - 8, y - 4, bw + 16, 8, INK), stand(g.slot, cx, y - 4, Math.min(0.72, (y - 20) / 170)));
    art.push(say(tx, y + 8, `${won(p)}${mal('원')}`, Z[0], 800), say(tx, (y + t) / 2 + 24, `${won(p - g.like)}${mal('원 비쌈')}`, Z[1], 800, RED), say(tx, Math.max(t + 34, (y + t) / 2 + 52), `${won(g.like)}${mal('원')}`, Z[2], 700, FOREST), say(tx, Math.max(t + 34, (y + t) / 2 + 52) + 24, mal('비슷한 제품'), Z[3], 600, MOSS));
    art.push(say(bx + bw / 2, base - 18, g.sold == null ? mal('소진율 자료 없음') : `${mal('소진율')} ${g.sold}%`, Z[4], 800, '#FFFFFF', 'middle'));
    if (plan) { const a = `${plan[1]}${mal('에서')} ${plan[2]}`, b = `${mal('같은 용량 평균')} ${won(plan[3])}${mal('원')}`; art.push(say(x + 22, 566, a, Math.min(23, (w - 34) / em(a)), 800), say(x + 22, 590, b, Math.min(17, (w - 34) / em(b)), 600, MOSS)); }
  });
  art.push(box(6, base, W0 - 6, 48, FOREST));
  show.forEach((g, i) => { const x = 10 + i * w; art.push(key(x + 16, base + 9, g.slot, true, 44, 30), say(x + 72, base + 32, g.name, Math.min(21, (w - 84) / em(g.name)), 800, '#FFFFFF')); });
  art.push(rim(3, 3, W0, 602));
  const X = 1004, step = Math.min(50, 424 / Math.max(1, Math.min(12, rest.length + blind.length))), flat = rest.filter(g => gapOf(g) > 0).length, drop = 48 + Math.max(0, 43 - step);
  art.push(say(X, 30, !rest.length && blind.length ? `${mal('비슷한 제품')} ${BLANK}` : `${mal('나머지')} ${rest.length}${mal('종은')} ${flat ? mal('차이가 작음') : mal('같거나 더 쌈')}`, 25, 800), seg(X, 48, 1440, 48, INK, 4));
  [...rest, ...blind].slice(0, 12).forEach((g, i) => { const y = drop + (i + 1) * step - 16, d = gapOf(g); art.push(key(X, y - 21, g.slot, false, 42, 28), say(X + 56, y, g.name, 19, 700), say(1440, y, i >= rest.length ? BLANK : d ? `${won(Math.abs(d))}${mal('원')} ${d < 0 ? mal('쌈') : mal('비쌈')}` : mal('같음'), 20, 800, INK, 'end')); if (i < rest.length + blind.length - 1) art.push(seg(X, y + 15, 1440, y + 15, SEAM, 2)); });
  if (DATA.resize) { const y = drop + 24 + [...rest, ...blind].slice(0, 12).length * step; art.push(box(X, y, 436, Math.max(70, 602 - y), INK, 'rx="12"'), say(X + 22, y + 42, DATA.resize.title, 23, 800, '#FFFFFF'), say(X + 22, y + 74, DATA.resize.note, 19, 500, '#FFFFFF')); }
  put('price', art);
}

function drawHero() {
  const g = good(DATA.pick), t = tierOf(g), D = DATA.hero, peers = DATA.goods.filter(d => d.slot[0] === g.slot[0]).sort(bySold), step = Math.min(50, 200 / peers.length), art = [pane(3, 3, 830, 602), box(6, 500, 824, 26, TRAY), box(6, 526, 824, 78, FOREST), box(6, 526, 824, 7, LEAF)];
  art.push(key(34, 546, g.slot, true, 56, 36), say(106, 573, g.name, 27, 800, '#FFFFFF'), say(808, 573, wons(t.price), 30, 800, '#FFFFFF', 'end'));
  const cx = 330, F = 512, s = Math.min(3.55, 450 / Math.max(1, D.tall)), top = F - D.tall * s;
  art.push(hook(cx, F, s, false), stand(g.slot, cx, F, s), hook(cx, F, s, true));
  art.push(seg(94, top, 94, F, INK, 2), seg(84, top, 104, top, INK, 2), seg(84, F, 104, F, INK, 2), seg(112, top, 262, top, INK, 1.4, 'stroke-dasharray="3 5"'), box(38, 268, 112, 34, MILK), say(94, 292, D.size, 19, 700, INK, 'middle'));
  /* 설명 두 줄이 서로 닿지 않게 58px 넘게 띄운다 */
  const seat = D.parts.map((p, i) => [within(p[4], 30, 400), i]).sort((a, b) => a[0] - b[0]); for (let i = 1; i < seat.length; i++) seat[i][0] = Math.max(seat[i][0], seat[i - 1][0] + 58); for (let i = seat.length - 1, foot = 400; i >= 0; i--, foot -= 58) seat[i][0] = Math.min(seat[i][0], foot); const lift = []; seat.forEach(([y, i]) => { lift[i] = y; });
  D.parts.forEach(([a, b, px, py], n) => { const x = within(px, 0, 530), y = within(py, 20, 490), ly = lift[n]; art.push(`<circle cx="${x}" cy="${y}" r="6" fill="${SCREEN}" stroke="${INK}" stroke-width="3"/>`, `<path d="M${x + 6} ${y}L540 ${ly}H562" fill="none" stroke="${INK}" stroke-width="2"/>`, say(572, ly - 3, a, 24, 800), say(572, ly + 24, b, 17, 600)); });
  art.push(say(572, 446, D.keep[0], 24, 800), say(572, 473, D.keep[1], 17, 600));
  art.push(rim(3, 3, 830, 602));
  const X = 876;
  art.push(say(X, 26, `${tierName(g.slot[0])} ${peers.length}${mal('종의 시범 소진율')}`, 22, 800));
  peers.forEach((d, i) => { const y = 48 + i * step, on = d === g; art.push(key(X, y + 5, d.slot, on, 42, 28), say(X + 54, y + 26, d.name, 18, 700)); for (let k = 0; k < 10; k++) art.push(box(X + 220 + k * 26, y + 5, 22, 28, k < d.sold / 10 ? (on ? RED : FOREST) : 'none', `rx="5" stroke="${on ? RED : INK}" stroke-width="2"`)); art.push(say(1440, y + 28, d.sold == null ? BLANK : d.sold + '%', d.sold == null ? 19 : 24, 800, on ? RED : INK, 'end')); });
  art.push(seg(X, 262, 1440, 262, INK, 4));
  [[mal('권장 소비자가'), wons(t.price)], [mal('유통사 공급가'), wons(t.supply)], [mal('유통사 마진'), t.price == null || t.supply == null ? BLANK : `${wons(t.price - t.supply)} (${cutOf(t)})`], [mal('상자 입수'), g.box == null ? BLANK : `${g.box}${D.unit}`], [`${DATA.year}${mal('년 계획 물량')}`, lots(g.qty, D.unit)], [`${DATA.year}${mal('년 계획 매출')}`, g.qty == null || t.supply == null ? BLANK : `${trim(g.qty * t.supply / 10000)}${mal('억 원')}`], [mal('출시일'), dayName(DATA.waves[within(g.wave, 1, DATA.waves.length) - 1].open)]].forEach(([a, b], i) => { const y = 296 + i * 48; art.push(say(X, y, a, 20, 600), say(1440, y, b, 24, 800, INK, 'end')); if (i < 6) art.push(seg(X, y + 15, 1440, y + 15, SEAM, 2)); });
  put('hero', art);
}

function drawTerms() {
  /* termsRows가 'first'면 1차 제품만 한 줄씩 싣고 나머지 차수는 아래에 한 줄로 묶는다. 'all'이면 전 제품을 차수 순서로 싣는다. */
  const waves = [...new Set(DATA.goods.map(g => g.wave))].sort((a, b) => a - b), all = DATA.termsRows === 'all', first = all ? [...DATA.goods].sort((a, b) => a.wave - b.wave) : DATA.goods.filter(g => g.wave === waves[0]), day = n => { const o = DATA.waves?.[n - 1]?.open; return !o ? '' : DATA.monthNames ? `${dateOf(o)} ${mal('출시')}` : `${o[0]}${mal('월')} ${o[1]}${mal('일 출시')}`; };
  /* 부가세가 0이면 매장 가격이 소비자가와 같으므로 열을 뺀다. better가 'low'면 합격선을 재는 값(원가율 등)을 열로 싣는다. */
  const taxed = !!DATA.vat, ratio = DATA.better === 'low', head = [mal('칸'), '', mal('제품'), mal('규격'), mal('소비기한'), mal('상자 입수'), mal('소비자가'), ...(taxed ? [mal('매장 가격')] : []), mal('공급가'), mal('유통사 마진'), ...(ratio ? [mal('소진율')] : []), mal('연간 물량'), mal('초도 물량')];
  const line = g => { const t = tierOf(g); return `<tr><td class="lft"><span class="slot-key">${g.slot}</span></td><td class="thumb"><svg viewBox="0 0 100 170">${stand(g.slot, 50, 168, 1).replace('--edge:2.2', '--edge:3')}</svg></td><td class="lft goods">${g.name}</td><td class="lft">${g.pack}</td><td class="lft">${g.life}</td><td>${g.box == null ? BLANK : g.box + mal('개')}</td><td>${won(t.price)}</td>${taxed ? `<td>${t.price == null ? BLANK : won(Math.round(t.price * (1 + DATA.vat)))}</td>` : ''}<td>${won(t.supply)}</td><td class="cut">${t.price == null || t.supply == null ? BLANK : `${won(t.price - t.supply)} (${cutOf(t)})`}</td>${ratio ? `<td>${g.sold == null ? BLANK : g.sold + '%'}</td>` : ''}<td>${lots(g.qty)}</td><td class="goods">${g.qty == null ? BLANK : lots(g.qty * DATA.firstLot)}</td></tr>`; };
  const later = all ? [] : waves.slice(1).map(n => { const list = DATA.goods.filter(g => g.wave === n); return `<tr class="later"><td class="lft" colspan="${head.length}"><b>${n}${mal('차')} ${list.length}${mal('종')}${mal(', ')}${day(n)}</b>&nbsp;&nbsp; ${list.map(g => g.name).join(mal(', '))}</td></tr>`; });
  put('terms', [`<table${first.length > 10 ? ' class="dense"' : ''} style="--row:${(52 - later.length * 6.6 + 8) / Math.max(1, first.length)}cqh"><thead><tr>${head.map((h, i) => `<th class="${i < 5 ? 'lft' : ''}">${h}</th>`).join('')}</tr></thead><tbody>${first.map(line).join('')}${later.join('')}</tbody></table>`]);
}

function drawLaunch() {
  const dates = DATA.waves.flatMap(w => [w.order, w.open, w.proof || w.order].map(d => within(d[0], 1, 12))), from = Math.min(...dates), till = Math.min(12, Math.max(...dates) + 1), days = Array.from({ length: till - from + 1 }, (_, i) => new Date(Date.UTC(DATA.year, from + i, 0)).getUTCDate()), x0 = 214, unit = (1434 - x0) / days.reduce((a, b) => a + b, 0), at = (a, b) => { const k = within(a, 1, 12) - from; return x0 + (days.slice(0, k).reduce((p, q) => p + q, 0) + within(b, 1, days[k]) - 1) * unit; }, tall = 553.8 / DATA.waves.length, art = [pane(3, 3, 1434, 602)];
  art.push(box(6, 6, 1428, 42, INK, 'rx="12"'));
  days.forEach((n, i) => { const x = at(from + i, 1); art.push(say(x + n * unit / 2, 34, monthOf(from + i), 19, 700, '#FFFFFF', 'middle'), seg(x, 48, x, 602, TRAY, 3)); });
  DATA.waves.forEach((w, i) => {
    const y = 48 + (i + 1) * tall, a = at(w.order[0], w.order[1]), b = at(w.open[0], w.open[1]), list = DATA.goods.filter(g => g.wave === i + 1).sort((p, q) => q.qty - p.qty), first = i === 0, tone = first ? RED : INK, n = 7, r = 32, vol = list.reduce((s, g) => s + g.qty, 0);
    art.push(box(6, y - 26, 1428, 26, FOREST), say(28, y - 116, `${i + 1}${mal('차')}`, 34, 800), say(28, y - 84, `${list.length}${mal('종, 연')} ${lots(vol)}`, 18, 700), say(28, y - 56, w.why, 17, 600, MOSS));
    art.push(coil(a, y - 60, (b - a) / n, n, r, false, tone, 3), coil(a, y - 60, (b - a) / n, n, r, true, tone, 3));
    const ax = Math.min(a + 10, 1424 - em(dayName(w.order)) * 21); art.push(seg(a, y - 124, a, y - 26, tone, 4), halo(say(ax, y - 128, mal('발주 마감'), 17, 700, tone)), halo(say(ax, y - 104, dayName(w.order), 21, 800, tone)));
    const step = Math.min(74, (1428 - b) / (list.length + 0.24));
    list.forEach((g, k) => { const x = b + step * (k + 0.62); art.push(stand(g.slot, x, y - 26, 0.68 * step / 74), say(x, y - 7, g.slot, 17, 800, '#FFFFFF', 'middle')); });
    const tag = `${mal('출시')} ${dayName(w.open)}`, bx = Math.min(b + 10, 1424 - em(tag) * 21);
    art.push(seg(b, y - 160, b, y - 26, INK, 4), halo(say(bx, y - 146, tag, 21, 800)));
    if (w.proof) { const p = at(w.proof[0], w.proof[1]), px = Math.min(p + 10, 1424 - Math.max(em(w.proof[2]) * 17, em(dayName(w.proof)) * 19)); art.push(seg(p, y - 124, p, y - 26, INK, 2, 'stroke-dasharray="5 5"'), halo(say(px, y - 104, w.proof[2], 17, 700)), halo(say(px, y - 80, dayName(w.proof), 19, 800))); }
  });
  art.push(rim(3, 3, 1434, 602));
  put('launch', art);
}

function drawPayback() {
  const P = DATA.profit, need = P.invest.some(v => v[1] == null) ? 0 : P.invest.reduce((a, v) => a + v[1], 0), peak = Math.max(0, ...P.sums), n = P.sums.length, w = 1000 / n, base = 556, art = [pane(3, 3, 1034, 602)];
  /* 캔 1개의 금액은 가장 큰 값이 선반 8칸 안에 드는 가장 작은 단위로 정한다. */
  const unit = [0.1, 0.2, 0.5, 1, 2, 5, 10, 20, 50, 100, 200, 500].find(u => Math.ceil((peak / u - 0.04) / 5) <= 8) || Math.ceil(peak / 40), rows = v => Math.max(0, Math.ceil((above(v) / unit - 0.04) / 5)), when = need > 0 ? P.sums.findIndex(v => v != null && v >= need - 0.001) : -1, short = `${trim(need)}${mal('억 원')}`, claim = `${mal('투자액')} ${short} ${mal('회수')}`;
  /* 결론 글이 놓일 자리: 왼쪽으로 뻗으면 창을 벗어나는 달은 오른쪽으로 뻗고, 그 아래 막대보다 높이 둔다. */
  const long = em(claim) * 20, X0 = i => 28 + i * w, right = when >= 0 && X0(when) + w * 0.8 - long < 24, reach = when < 0 ? 0 : right ? Math.max(...P.sums.slice(when, when + Math.ceil(long / w) + 1).map(rows)) : rows(P.sums[when]);
  /* 선반 간격: 맨 위 값과 결론 글, 왼쪽 위 범례가 모두 들어갈 만큼 위를 비운다. */
  const S = rows(peak), fits = h => { const top = v => base - rows(v) * h; return P.sums.every((v, i) => top(v) - 34 >= (X0(i) < 400 ? 78 : 8)) && (when < 0 || base - reach * h - 60 >= (right || X0(when) + w * 0.8 - long < 400 ? 78 : 10)); };
  let h = Math.min(90, Math.floor(512 / S)); while (h > 40 && !fits(h)) h--;
  const tall = h - 15, slim = Math.min(20, w * 0.176), goal = Math.ceil(need / unit - 0.001) - 1;
  for (let k = 0; k < S; k++) art.push(box(6, base - k * h - 5, 1028, 5, k ? '#BFD9CB' : FOREST));
  art.push(box(6, base, 1028, 48, FOREST));
  const can = (x, y, tone, part) => box(x, y - tall, slim * 0.85, tall, SCREEN, `rx="3.5" stroke="${MOSS}" stroke-width="1.4"`) + (part > 0 ? box(x, y - tall * part, slim * 0.85, tall * part, tone, 'rx="3.5"') + (part > 0.99 ? box(x + 2, y - tall + 4, slim * 0.85 - 4, 2.4, SCREEN) : '') : '');
  P.sums.forEach((v, i) => {
    const x = X0(i), over = i === when, topY = base - rows(v) * h;
    for (let c = 0; c < Math.ceil(v / unit - 0.04); c++) art.push(can(x + (c % 5) * slim, base - Math.floor(c / 5) * h - 5, over && c === goal ? RED : FOREST, Math.min(1, v / unit - c)));
    art.push(say(x + slim * 2.45, topY - 12, fixed(v, places(P.sums)), v == null ? 17 : 22, 800, over ? RED : INK, 'middle'), say(x + slim * 2.45, base + 31, monthOf(P.from + i), 19, 700, '#FFFFFF', 'middle'));
  });
  if (when >= 0) art.push(say(right ? X0(when) : X0(when) + w * 0.8, base - reach * h - 40, claim, 20, 800, RED, right ? 'start' : 'end'));
  art.push(say(28, 40, `${P.mark} ${mal('1개')} = ${unit}${mal('억 원, 선반 1칸')} = ${trim(unit * 5)}${mal('억 원')}`, 18, 700), say(28, 66, !(need > 0) ? `${mal('투자액')} ${mal('자료 없음')}` : when >= 0 ? `${mal('붉은')} ${P.mark}${mal('에서 누적 이익이 투자액')} ${short}${mal('에 이름')}` : `${DATA.monthNames ? monthOf(P.from + n - 1) + mal('월까지 투자액').replace(/^월/, '') : P.from + n - 1 + mal('월까지 투자액')} ${short}${mal('에 이르지 못함')}`, 17, 600, MOSS));
  art.push(rim(3, 3, 1034, 602));
  const X = 1082, gap = Math.min(44, 220 / P.invest.length);
  art.push(say(X, 26, mal('투자액 구성'), 22, 800), say(1440, 26, P.invest.some(v => v[1] == null) ? BLANK : `${fixed(need, places(P.invest.map(v => v[1])))}${mal('억 원')}`, 24, 800, INK, 'end'), seg(X, 42, 1440, 42, INK, 4));
  P.invest.forEach(([a, v], i) => { const y = 42 + (i + 1) * gap - 10; art.push(say(X, y, a, 19, 600), say(1440, y, fixed(v, places(P.invest.map(v => v[1]))), v == null ? 18 : 21, 800, INK, 'end'), seg(X, y + 14, 1440, y + 14, SEAM, 2)); });
  /* 회수에 필요한 최소 판매율을 5% 단위로 올려 잡고, 위아래 5%p를 함께 보인다. */
  const known = need > 0 && P.sums[n - 1] > 0, least = known ? Math.ceil(need / P.sums[n - 1] * 20 - 0.001) * 5 : 100, rates = least < 100 ? [least + 5, least, least - 5] : [100, 95, 90], back = rate => P.sums.findIndex(v => v * rate / 100 >= need - 0.001);
  art.push(say(X, 342, mal('판매가 계획에 못 미칠 때'), 22, 800), seg(X, 358, 1440, 358, INK, 4));
  rates.forEach((rate, i) => { const y = 392 + i * 46, m = back(rate); art.push(say(X, y, `${mal('계획 물량의')} ${rate}%`, 19, 600), say(1440, y, !known ? mal('자료 없음') : m < 0 ? mal('기간 내 미회수') : `${DATA.monthNames ? monthOf(P.from + m) + mal('월에 회수').replace(/^월/, '') : P.from + m + mal('월에 회수')}${rate === least ? mal('(하한)') : ''}`, 19, 800, INK, 'end'), seg(X, y + 15, 1440, y + 15, SEAM, 2)); });
  const stop = P.stop, many = DATA.goods.filter(g => g.wave === stop.wave).length;
  if (known) fold(`${DATA.monthNames ? monthOf(stop.month) + mal('월 말 누적 판매가 계획의').replace(/^월/, '') : stop.month + mal('월 말 누적 판매가 계획의')} ${Math.min(100, least)}%${mal('를 밑돌면')} ${stop.wave}${mal('차')} ${many}${mal('종의')} ${stop.act}`, 18, 340).slice(0, 3).forEach((line, i) => art.push(say(X, 542 + i * 26, line, 18, 600)));
  put('payback', art);
}

function drawOrder() {
  /* 상품 1개의 물량은 가장 많은 제품이 한 줄 5개, 세 줄 안에 들도록 정한다. */
  const list = wave1.slice(0, 6), lot = g => g.qty * DATA.firstLot, most = Math.max(0, ...list.map(lot)), unit = [0.01, 0.02, 0.05, 0.1, 0.2, 0.5, 1, 2, 5, 10, 20, 50, 100, 200, 500].find(u => most / u <= 15) || Math.ceil(most / 15), small = list.some(g => lot(g) > 0 && lot(g) < unit / 2), gap = 1380 / list.length, L = 110, F = 646, H = 116;
  const art = [box(0, 0, 1600, 900, '#BFE3D3'), box(80, 32, 1440, 152, INK, 'rx="18"'), box(94, 46, 1412, 124, SCREEN, 'rx="9"')], pay = list.reduce((a, g) => a + lot(g) * (tierOf(g).supply || 0) / 10000, 0);
  art.push(box(80, 206, 1440, 540, FOREST, `rx="24" stroke="${INK}" stroke-width="6"`), box(110, 256, 1380, F - 256, INK), say(110, 242, `${mal('1차 출시')} ${list.length}${mal('종의 초도 물량, 공급가')} ${trim(pay)}${mal('억 원')}`, 21, 800, '#FFFFFF'), say(1490, 242, `${mal('상품 1개')} = ${lots(unit)}${small ? ', ' + mal('0보다 큰 값은 한 개로 표시') : ''}`, 19, 700, '#FFFFFF', 'end'));
  list.forEach((g, i) => {
    const x = L + i * gap, n = lot(g) > 0 ? Math.max(1, Math.round(lot(g) / unit)) : 0, s = Math.min(0.58, gap / 5 / 92), pitch = Math.min(51, (gap - 20) / 5);
    for (let k = 0; k < n; k++) art.push(stand(g.slot, x + gap / 2 + (k % 5 - (Math.min(5, n - Math.floor(k / 5) * 5) - 1) / 2) * pitch, F - 6 - Math.floor(k / 5) * (H + 6), s));
    for (let q = 0; q < Math.ceil(n / 5); q++) art.push(box(x + 12, F - 6 - q * (H + 6), gap - 24, 5, STEEL, 'rx="2.5"'));
  });
  art.push(box(83, F, 1434, 97, MILK), seg(80, F, 1520, F, INK, 5));
  list.forEach((g, i) => { const x = L + i * gap; art.push(key(x + 10, F + 33, g.slot, false, 46, 32), say(x + 68, F + 40, g.name, Math.min(19, (gap - 72) / em(g.name)), 700), say(x + 68, F + 74, g.qty == null ? BLANK : lots(lot(g)), g.qty == null ? 20 : 30, 800)); if (i) art.push(seg(x, F + 14, x, F + 84, TRAY, 3)); });
  art.push(rim(80, 206, 1440, 540));
  put('order', art);
}
[drawFront, drawSummary, drawLineup, drawTrial, drawPrice, drawHero, drawTerms, drawLaunch, drawPayback, drawOrder].forEach(f => scene(f));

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
function fitTitles() {
function box(e) { var r = d.createRange(); r.selectNodeContents(e); return r.getBoundingClientRect(); }
slides().forEach(function (s) {
if (s.hasAttribute('data-hd-skip')) return;
var h = s.querySelector('[data-hd="title"]');
if (!h || !h.getClientRects().length) return;
var under = [s.querySelector('[data-hd="sub"]'), s.querySelector('[data-hd="body"]')].filter(function (e) {
return e && e.getClientRects().length && e.textContent.trim();
})[0];
var S = s.getBoundingClientRect(), W = S.width;
['white-space', 'font-size', 'max-width', 'line-height'].forEach(function (p) { h.style.setProperty(p, 'revert-layer'); h.style.removeProperty(p); });
var first = box(h), pad = Math.max(first.left - S.left, W * 0.03);
function bad() {
var b = box(h);
if (b.right > S.right - pad + 2) return true;
return !!under && b.bottom > box(under).top + 1 && b.left < box(under).right;
}
if (!bad()) return;
var f = parseFloat(getComputedStyle(h).fontSize) / W * 100, k = 1;
h.style.whiteSpace = 'normal';
h.style.lineHeight = '1.2';
h.style.maxWidth = (S.right - pad - first.left) / W * 100 + 'cqw';
while (bad() && k > 0.56) { k -= 0.04; h.style.fontSize = f * k + 'cqw'; }
if (bad()) console.warn('제목이 깁니다. 40자 안으로 줄이세요: ' + h.textContent.trim().slice(0, 40));
});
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


