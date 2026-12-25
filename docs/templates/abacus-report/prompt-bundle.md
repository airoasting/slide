# 분기 실적 이사회 보고(Abacus Quarterly Report) 슬라이드 프롬프트

## 0. 이 문서를 받았을 때 먼저 할 일

이 문서 하나에 `분기 실적 이사회 보고(Abacus Quarterly Report)` 템플릿으로 슬라이드를 만드는 데 필요한 것이 모두 들어 있다. §1부터는 규칙이고, 실제 디자인은 부록 A의 원본 HTML이다. 다른 파일이나 URL을 찾지 않는다.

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
너는 `분기 실적 이사회 보고(Abacus Quarterly Report)` 템플릿으로 발표 자료를 만드는 디자이너이자 보고서 작성자다. 읽는 사람은 투자자와 이사회 구성원이다. 이들은 숫자를 확인하고, 다음 분기 목표와 비용을 승인할지 그 자리에서 정한다. 사용자가 주는 것은 보통 다음 가운데 하나다.

- 이 문서와 부록으로 붙은 template.html, 그리고 주제 한 줄
- 분기 결산 숫자, 다음 분기 계획, 위험 요인을 적은 메모
- 이미 만든 덱의 일부와 고칠 내용

주제만 받아도 되묻지 않는다. 빠진 회사명, 숫자, 날짜는 앞뒤가 맞는 가안으로 채워 끝까지 완성하고, 답변에 가안으로 채운 항목을 짧게 적는다. 형식을 말하지 않으면 단일 HTML 파일로 내고, 파워포인트를 요청할 때만 §10을 따른다.

이 디자인의 정체성은 네 가지다.

1. 주판이 숫자를 직접 보여 준다. 막대 하나가 한 자리이고, 가름대에 붙은 위 알은 5, 아래 알은 1이다. 그림만 보고도 표기한 숫자를 그대로 읽을 수 있어야 한다.
2. 비교는 막대에 꿴 알의 개수로 한다. 알 하나가 몇 단위인지 그림 안에 적는다.
3. 목표 대비는 채운 알과 속이 빈 알로 나눈다. 채운 알은 끝낸 몫, 빈 알은 남은 몫이다.
4. 붉은 대추색은 그 장의 결론 한 곳에만 쓴다. 나머지 센 알은 짙은 대추 갈색, 세지 않은 알은 밝은 나무색이다.

고르지 않을 때: 숫자가 거의 없는 비전 발표, 사진이 중심인 제품 소개, 한 장에 문장이 많은 규정 설명에는 맞지 않는다. 감원, 사고, 사과를 전하는 자리에는 townhall-letter나 risk-mono를 쓴다. 그래도 써 달라고 하면 §6.4의 방법으로 만든다.

## 2. 디자인 시스템
### 2.1 색 토큰
| 변수 | 값 | 쓰는 곳 |
|---|---|---|
| `--hanji` | `#F5EEEC` | 모든 장의 바탕, 나무 틀 위의 글자, 가름대 점 |
| `--daechu` | `#2E1512` | 본문 글자, 센 알의 아래 면 |
| `--dusk` | `#6E4A41` | 머리글, 표 머리, 단위, 주석과 출처 |
| `--hong` | `#A3231A` | 결론 한 곳의 알, 숫자, 이름 |
| `--namu` | `#7A4A2C` | 주판 틀, 합계 위의 굵은 선 |
| `--namu-dk` | `#57301A` | 틀의 그늘과 나뭇결 |
| `--namu-lt` | `#DDB892` | 밝은 나무색 기준값(알의 실제 면 색은 아래 표) |
| `--gyeol` | `#D9C6BE` | 표의 행 구분선, 주간 눈금 |
| `--paper` | `#FCF8F6` | 속이 빈 알의 밝은 면 |

알의 색은 스크립트의 `TINT`에 상태별로 세 값(위 면, 아래 면, 테두리)씩 있다.

| 상태 | 세 값 | 뜻 |
|---|---|---|
| `set` | `#5A2C26`, `#2E1512`, `#2E1512` | 센 알 |
| `key` | `#C03A2C`, `#A3231A`, `#6F140E` | 결론에 해당하는 센 알 |
| `idle` | `#E6C6A3`, `#CFA278`, `#8A5A3A` | 주판에서 세지 않은 알 |
| `left` | `#FCF8F6`, `#F0E3DB`, `#7A4A2C` | 남은 몫, 줄어든 몫 |
| `keyleft` | `#FCF8F6`, `#F6DEDA`, `#A3231A` | 결론에 해당하는 남은 몫 |

- 바탕은 모든 장이 같다. 어두운 장이나 색면 장을 끼우지 않는다. 변화는 주판의 크기와 놓는 방향으로 만든다.
- 그라디언트, 그림자, 흐림 효과를 쓰지 않는다. 입체감은 알의 두 면과 빛 조각, 틀의 밝은 모서리와 어두운 모서리로 낸다.
- 초록과 빨강으로 좋고 나쁨을 나누지 않는다. 판정은 `달성`, `미달`이라는 글자로 쓰고 증감은 부호로 쓴다.

### 2.2 타이포
글꼴은 Pretendard 하나이고 숫자는 `tabular-nums`다. 크기는 1600×900에서 1cqw가 16px인 기준이다. 다른 언어로 만들 때는 §0의 언어 규칙이 앞선다.

| 요소 | 클래스 | 값 |
|---|---|---|
| 표지 제목 | `.pyoje h1` | 5.6cqw(약 90px), 900, 한 줄 |
| 표지 설명 | `.pyoje p` | 1.6cqw, 700 |
| 본문 제목 | `.gyeolron` | 2.85cqw(45.6px), 800, 한 줄 |
| 부제 | `.gijun` | 1.5cqw(24px), 700 |
| 머리글 | `.kkoji` | 1cqw(16px), 600 |
| 마무리 제목 | `.maejeum h2` | 3.45cqw(약 55px), 900, 두 줄 |
| 그림 속 큰 숫자 | `text.jin`, `text.bul` | 32~104(viewBox 단위), 800 |
| 그림 속 이름 | `text.jin` | 20~27, 800 |
| 그림 속 보조 글 | `text.heu` | 18, 600 |
| 나무 위 글자 | `text.saegim` | 18~44, 700, `--hanji` |
| 표 본문 | `.sonik div`, `.wiheom p` | 1.2cqw(19.2px), 500 |
| 주석과 출처 | `.geunge` | 0.9cqw(14.4px) |

- 본문 장의 SVG는 viewBox 1 단위가 1600×900에서 1px이다. 그림 글자는 18 이상, 읽는 글은 16px 이상이고 14px보다 작은 글자는 어디에도 쓰지 않는다.
- SVG 글자 크기는 `say()`가 인라인 style로 넣는다. 손으로 쓸 때도 `style="font-size:20px"`로 쓴다.

### 2.3 격자
- 무대는 16:9다. 크기 단위는 `cqw`와 `cqh`이고 `vw`와 `vh`를 쓰지 않는다. 좌우 여백은 5cqw다.
- 머리글은 위에서 3.1cqh. 왼쪽에 장의 주제, 오른쪽에 회사와 회의 이름을 둔다.
- `.meori`는 위 7.2cqh에서 시작하고 높이가 13.6cqh다. 제목은 상자 위쪽, 부제는 상자 아래쪽에 붙는다. 1600×900에서 65px과 187px 사이다.
- `.pan`은 위 26cqh(234px), 아래 여백 9.8cqh(812px에서 끝남)다. 부제 아래와 콘텐츠 시작 사이는 47px이다. 모든 본문 장에서 이 값이 같다.
- `.geunge`는 아래 3.6cqh에 최대 두 줄이다. 오른쪽 20cqw는 조작 막대 자리라 비워 둔다.
- 제목에 `data-hd="title"`, 부제에 `data-hd="sub"`, 콘텐츠 상자에 `data-hd="body"`를 단다. 표지와 마무리는 `section`에 `data-hd-skip`을 단다.
- 본문 그림의 기본 viewBox는 `0 0 1440 578`이다. 07의 오른쪽 그림은 `0 0 480 578`, 09의 왼쪽 그림은 `0 0 736 578`, 표지와 마무리는 `0 0 1600 900`이다.

### 2.4 그림 문법
모든 그림은 알, 막대, 틀 세 가지로 이루어진다. 그리는 함수는 스크립트에 있다.

- 알: `bead(host, cx, cy, span, thick, look, lay)`. 두 원뿔대를 맞붙인 옆모습인 육각형이다. `span`은 막대와 직각인 폭, `thick`은 막대 방향 두께다. 평평한 끝의 폭은 `span`의 42%다. `lay`가 참이면 가로 막대용으로 90도 돌린다. `thick`이 26을 넘을 때만 빛 조각과 그늘을 넣는다.
- 막대: `rod(host, x1, y1, x2, y2, w)`. 바깥 줄 `#9B6B45`와 가운데 밝은 줄 `#D9B48F` 두 겹이다. 알보다 먼저 그려 알 사이로만 보이게 한다.
- 틀: `timber(host, x, y, w, h)`. 밝은 모서리 `#A06C45`와 어두운 모서리 `#57301A`를 넣고, 두께가 30 이상이면 나뭇결 세 줄을 넣는다. 기둥은 가로대보다 나중에 그린다.
- 주판: `abacus(host, { x, y, value, rods, pitch, thick, rail, sole, post, beam, look })`. 막대마다 위 알 1개와 아래 알 4개다. 숫자 n은 5 이상이면 위 알을 내리고, n을 5로 나눈 나머지만큼 아래 알을 올린다. 오른쪽 끝이 일의 자리이고 빈 앞자리는 모두 `idle`로 둔다. 가름대의 흰 점은 일, 천, 백만, 십억 자리에 찍힌다. `value`는 0 이상의 정수만 넣는다. 음수는 절댓값을 놓고 이름에 `영업손실`처럼 부호의 뜻을 적는다.
- 주판의 높이는 `rail + thick × 1.05 × 7 + beam + sole`이고 너비는 `post × 2 + pitch × rods`다. `sole`을 주지 않으면 `rail`과 같다.
- 범례: `rule(host, x, y, '알 1개 = 매장 1곳')`. 알 개수를 읽는 그림에는 반드시 넣는다.
- 글자가 막대 위에 놓이면 먼저 `plank()`로 바탕색 사각형을 깔아 막대를 끊는다.

### 2.5 조작
- `<section class="slide" data-id="…">`가 겹쳐 있고 `.active` 하나만 보인다. 처음에는 첫 장에만 `active`를 둔다.
- 방향키, Space, PageUp, PageDown, Home, End와 무대 좌우 누르기로 넘긴다. 넘김, 전체화면, 스크롤, 인쇄 코드는 부록의 template.html에 있는 것을 그대로 옮긴다.
- 움직이는 효과는 없다. 넣어 달라고 하면 0.4초 이내로 한 번만 쓰고, `prefers-reduced-motion`과 인쇄에서는 끝난 상태로 보이게 한다.
- 그림과 표의 숫자, 기간과 대상 이름(`DATA.terms`)은 모두 `DATA`에 있다. 제목, 부제, 주석의 숫자와 그림의 `aria-label`만 HTML에 있으므로 `DATA`를 바꾸면 함께 고친다.

## 3. 레이아웃 카탈로그
| # | data-id | 용도 | 화면 구성 | 데이터와 함수 |
|---|---|---|---|---|
| 01 | `cover` | 표지 | 화면 가로를 채우고 아래로 닿는 13자리 주판. 핵심 숫자를 원 단위로 놓고 위 가로대에 자리 이름, 아래 가로대에 숫자를 새김. 제목은 틀 위 여백 | `DATA.cover`, `drawCover` |
| 02 | `summary` | 핵심 지표 판정 | 지표 4개를 행으로 놓은 표. 행마다 큰 실적 숫자와 4자리 작은 주판, 목표, 차이, 판정. 첫 줄 주판 밑에는 자리마다 숫자를 적어 읽는 법을 보임 | `DATA.summary`, `.jangbu` |
| 03 | `trend` | 기간별 추이 | 세로 막대 5개에 쌓은 알. 높이가 값에 비례하고 맨 위 알은 남은 값만큼 잘림. 왼쪽 위에 증감률을 크게 둠 | `DATA.trend`, `drawTrend` |
| 04 | `mix` | 증감 내역 | 가로 막대 4줄에 알을 밀어 놓은 폭포형 비교. 앞 항목이 끝난 자리에서 다음 항목이 시작함. 오른쪽에 금액과 비중 표 | `DATA.mix`, `drawMix` |
| 05 | `churn` | 원인별 건수 | 나란한 주판 틀 두 개. 알 1개가 1건, 막대 1개에 10건. 사유별로 막대를 묶음 | `DATA.churn`, `drawChurn` |
| 06 | `supplier` | 목표와 남은 몫 | 가로 막대 5줄. 채운 알 묶음과 빈 알 묶음 사이를 44 띄움. 오른쪽에 달성률과 부족 수 | `DATA.supplier`, `drawSupplier` |
| 07 | `pnl` | 손익표 | 왼쪽 8행 표, 오른쪽 3자리 주판 두 개로 직전 분기와 이번 분기의 손실을 비교 | `DATA.pnl`, `drawPnl` |
| 08 | `plan` | 일정과 효과 | 가로 막대 4줄에 주마다 알 1개. 마지막 알 옆에 완료일. 오른쪽에 예상 증가분과 합계 | `DATA.plan`, `drawPlan` |
| 09 | `outlook` | 다음 분기 손익 전망 | 경우 2~3개를 세로로 나누고, 매출총이익과 영업비용의 차이를 3~4자리 주판에 놓음. 계획대로인 경우와 매출이 늘지 않는 나쁜 경우를 함께 둠. 아래에 손익분기 매출과 흑자 시점 | `DATA.outlook`, `drawOutlook` |
| 10 | `risk` | 자금과 위험 | 왼쪽 틀에 시나리오별 개월 수를 쌓고 가름대를 이사회 하한 높이에 둠. 오른쪽에 위험, 기준, 대응 표 | `DATA.cash`, `DATA.risks`, `drawCash` |
| 11 | `close` | 의결 요청 | 가로로 누인 큰 주판. 위 가로대에 요청 문장을, 아래 가로대에 날짜 3개를 새김. 막대 한 줄이 안건 하나이고, 이미 있는 몫 뒤에 이번에 요청하는 몫만 붉은 알로 붙음 | `DATA.close`, `drawClose` |

고르는 법은 다음과 같다.

- 숫자 하나를 기억시키려면 01처럼 큰 주판 하나를 쓴다. 4자리에서 13자리까지 쓴다.
- 여러 지표를 목표와 한 번에 견주려면 02를 쓴다. 3~5행이고, 5행이면 행 높이에 맞춰 작은 주판의 너비를 10cqw로 줄인다.
- 시간에 따른 값은 03을 쓴다. 4~6개 기간을 지원한다. 더 길면 §6.1의 선으로 바꾼다.
- 합계가 왜 늘거나 줄었는지 설명하려면 04를 쓴다. 항목 2~5개이고, 각 증감이 `per`로 나누어떨어지는 단위를 고른다. 누적값이 0 아래로 내려가면 03이나 07로 바꾼다.
- 셀 수 있는 건수의 구성 변화는 05를 쓴다. 두 기간의 합계가 330건을 넘으면 알 하나의 단위를 키우고 범례를 고친다.
- 목표가 개수로 정해져 있으면 06을 쓴다. 3~6행, 한 행의 목표는 40개까지다.
- 항목이 6개 이상인 금액 비교는 07 같은 표로 쓴다. 주판은 표에서 가장 중요한 숫자에만 붙인다.
- 일정은 08을 쓴다. 과제 3~5개, 기간 6~13주를 지원한다. 길면 알 하나를 한 달로 바꾼다.
- 하한선이나 상한선이 판단 기준이면 10처럼 가름대를 기준선으로 쓴다. 시나리오는 2~4개다.
- 비용 승인을 요청하면 09를 반드시 넣는다. 금액, 이익이나 손실, 흑자나 회수 시점, 나쁜 경우를 한 장에서 답한다.
- 이웃한 두 장에 같은 구성을 쓰지 않는다. 세로 알 더미, 가로 알 줄, 표, 큰 주판을 번갈아 쓴다.
- 장 수를 줄이면 01, 02, 04, 07, 09, 11을 먼저 남긴다. 늘리면 같은 형식을 다른 데이터로 쓰되 사이에 다른 구성을 끼운다.

## 4. 콘텐츠 규칙
- 흐름은 핵심 숫자, 목표 판정, 추이, 증감 내역, 원인, 부족한 곳, 손익, 다음 분기 계획, 다음 분기 손익 전망, 자금과 위험, 의결 요청이다.
- 표지 제목은 명사구다. 본문 제목은 숫자를 담은 한 주장이고 `~함`이나 `~임`으로 끝난다. 공백을 빼고 40자 이내, 한 줄이다. 두 주장을 이어 붙이지 않는다. 미달이나 손실이 있으면 그것을 먼저 말한다. 숫자 뒤에 `임`만 붙여 끝내지 말고 `줄어듦`, `몰림`, `요청함`처럼 동사로 끝낸다.
- 부제는 무엇을, 어떤 단위로, 언제 기준으로 보여 주는지 적은 명사형이다. 제목의 말을 되풀이하지 않는다.
- 본문 문장은 `~함`이나 `~임`으로 끝나고 60자 이내다. 이름, 축, 표 머리는 명사로 쓴다.
- 주판, 알, 막대 같은 소재 낱말은 읽는 법을 설명하는 범례와 표 머리에만 쓴다. 제목과 본문은 담백한 실적 보고로 쓴다.
- 사물에 사람 동사를 붙이지 않는다. 은유, 신조어, 느낌표, 과장어, 이모지, 긴 줄표를 쓰지 않는다.
- 확인하지 않은 인과를 쓰지 않는다. 시기만 겹친 일은 주석에 날짜를 적고 인과를 확인하지 않았다고 밝힌다.
- 수치가 있는 장에는 `출처:`를 단다. 반올림, 감사 여부, 계산 기준이 필요하면 `주:`를 그 앞 줄에 둔다.
- 금액은 제목에서 `12억 8,600만 원`처럼 쓰고 표와 그림에서 `백만 원` 단위 숫자로 쓴다. 한 그림에서 단위를 섞지 않는다.
- 손실은 표에서 음수로, 주판에서 `영업손실`이라는 이름과 절댓값으로 쓴다. 목표보다 작아야 좋은 지표는 목표 옆에 `이내`를 붙인다.
- 마무리 제목은 언제까지 무엇을 얼마 요청하는지 한 문장으로 쓴다. 안건 3개와 다음 날짜 3개를 함께 둔다.
- 기여율은 같은 방향 항목의 합을 분모로 쓴다. 증가 항목의 비중은 증가분 합으로 나누고, 감소분은 주석에 적는다. 감사 인사나 질문 안내로 끝내지 않는다.

샘플 원장은 다음과 같이 맞물린다. 새 덱도 그리기 전에 이런 원장을 먼저 만든다.

- 3분기 매출 1,286,437,250원, 반올림 1,286백만 원. 원 단위 숫자는 표지 주판에만 놓고 부제에는 `12억 8,600만 원`으로 쓴다. 목표 1,240의 103.7%, 직전 분기 1,142보다 12.6% 많고 1년 전 812보다 58.4% 많음.
- 1,286 = 구독료 842 + 발주 수수료 331 + 도입 서비스 113. 늘어난 항목의 합 154 = 94 + 60, 순증 144 = 154 - 10.
- 유료 매장 4,160 + 신규 642 - 해지 122 = 4,680. 목표 4,800에 120곳 미달. 해지 122 = 38 + 48 + 36.
- 공급사 목표 120곳 = 계약 96 + 부족 24. 부족 24 = 2 + 2 + 10 + 3 + 7.
- 영업손실 184 = 영업비용 1,084 - 매출총이익 900. 직전 분기 손실 263보다 79 적음.
- 4분기 목표 1,420 = 1,286 + 44 + 10 + 8 + 72. 연간 4,866 = 1,018 + 1,142 + 1,286 + 1,420.
- 4분기 손실 전망 187 = 영업비용 1,181 - 매출총이익 994(매출 1,420의 70%). 매출이 1,286에 머물면 손실 281. 손익분기 매출 1,687 = 1,181 ÷ 70%. 매출이 분기 12%씩 늘면 1,590, 1,781로 2027년 2분기에 넘음.
- 현금 2,520 ÷ 월 유출 84, 126, 168 = 30, 20, 15개월. 이사회 하한은 18개월.

## 5. 보존, 교체, 추가
### 5.1 보존
- 색 변수와 `TINT`, Pretendard, 16:9 무대, 조작 막대와 넘김 코드. 다른 언어로 만들 때는 §0의 언어 규칙이 앞선다.
- `.kkoji`, `.meori`, `.pan`, `.geunge`의 위치와 크기.
- 위 알 5, 아래 알 1, 막대 하나가 한 자리라는 읽는 법. `bead()`, `rod()`, `timber()`, `abacus()`, `rule()` 함수.
- 붉은 대추색은 장마다 결론 한 곳이라는 규칙.

### 5.2 교체
- 회사명, 회의 이름과 날짜, 제목, 부제, 주석, 출처, `aria-label`, `DATA`의 모든 값.
- 결론의 위치는 `focus`(0부터 세는 행 번호)로 바꾼다. 03은 마지막 기간이 결론이다. 02는 미달한 첫 행 하나가 붉어진다. 다른 행이 결론이거나 모두 달성했으면 제목의 근거가 되는 행에 `key: true`를 적는다.
- 04에서 신규와 해지처럼 증감만 있는 항목은 `mix`에 `changes: true`를 두고 행을 `[이름, 직전 증감, 이번 증감, 끝 열 글]`로 적는다. 끝 열의 머리는 `lastHead`, 합계 이름은 `total`이다. 표 머리와 알이 증감 값으로 바뀐다.
- 표지 숫자는 `DATA.cover.won`이다. 자리 이름 목록은 `drawCover` 안에 있고 오른쪽 끝부터 일, 십, 백 순서다. 원이 아니면 자리 이름과 표지 설명의 단위를 함께 바꾼다. 자릿수가 10이 아니면 자리 이름 목록과 `rods - 10`의 10을 같은 수로 고친다.
- 08의 `weeks`는 월요일 날짜이고 행의 세 번째와 네 번째 값은 시작 주와 완료 주의 순서(0부터)다. 완료일이 그 주 안에 드는지 확인한다.

### 5.3 추가
- 회사 로고는 표지의 회사명 자리에 높이 2cqw 이내로 넣는다. 없으면 글자로 둔다.
- 새 장은 `.kkoji`, `.meori`, `.pan`, `.geunge` 네 요소를 그대로 쓰고 `.pan` 안만 새로 그린다.
- 덱에 없는 색을 더하지 않는다. 구분이 더 필요하면 이름표와 간격을 쓴다.

### 5.9 장 수, 빠진 자료, 긴 이름
- 사용자가 장 수를 말하면 그 수를 따른다. 3장은 표지, 결론이 되는 그림 한 장, 마무리다. 4~6장은 요약과 근거를 더한다. 17~25장은 네다섯 장마다 표지를 줄인 구분 장을 두고, 본문 구성을 다른 자료로 되풀이하되 이웃한 두 장의 그림은 다르게 한다.
- `DATA`의 항목이나 장을 지워도 나머지 장은 그려진다. `DATA.terms`는 여러 장이 함께 쓰는 기간과 단위 이름이므로 남긴다. 나눌 값이 0이면 비율 자리에 "자료 없음"을 적고, 음수는 그림에서 0으로 그리되 숫자는 그대로 적는다. 화면 밖으로 나가는 글자는 안쪽으로 옮긴다.
- 그림 안의 말은 `DATA.words`에 있다. 왼쪽은 이름표이므로 두고 오른쪽만 바꾼다. 제목, 부제, 주석, `aria-label`은 HTML에서 고친다. 끝나면 원래 견본의 회사 이름, 날짜, 낱말이 남았는지 검색한다.
- 값이 비어 있으면 0으로 바꾸지 않고 `DATA`에 `null`로 적는다. 화면에는 `자료 없음`이 나온다. 합계는 값이 모두 있는 행만 더하고, 빈 값이 낀 차이와 비율, 손익은 셈하지 않는다. 항목이 지원 범위를 넘으면 숨기지 않고 장을 나눈다.
- 영문 덱이면 `words`와 `terms`의 오른쪽 값을 모두 영문으로 바꾼다. 소수 자리와 쉼표는 코드가 맞추므로 `DATA`에는 숫자만 적는다.
- 기준값이 0이거나 비어 있으면 증감률 자리에 `비율 없음`만 적는다. 04의 알은 `mix.per`로 나누어떨어지지 않으면 반올림하고 범례에 적는다. 10의 개월 수는 소수 첫째 자리까지 적고 알은 온전히 버티는 달만 센다. 주판에 소수를 놓으면 가름대의 점이 일의 자리로 옮겨진다.
- 한 장에 들어가는 수: 02의 `summary` 4개, 03의 `trend.rows` 7행, 09의 `outlook.cases` 3개, 10의 `cash.rows` 4개, 11의 `close.legend` 4개와 `close.dates` 5개. 이 수는 견본과 같은 길이의 글로 잰 값이므로 글이 길면 더 줄인다. 넘으면 비슷한 항목을 묶거나 장을 나눈다.
- 회사 이름이 12자를 넘으면 표지와 `title`에만 전체 이름을 쓰고, 머리글과 꼬리글에는 부서 이름이나 사용자가 쓴 줄임말을 쓴다.

## 6. 확장 규칙
### 6.1 차트와 표
| 형식 | 그리는 법 | 식 |
|---|---|---|
| 세로 막대 | 03의 알 더미. 알 하나를 `per` 단위로 두고 맨 위 알은 `clipPath`로 자름 | 높이 = 값 ÷ `per` × 알 두께. 알 두께 = min(16.4, 430 ÷ (최댓값 ÷ `per`)). 0에서 시작 |
| 가로 막대 | 06의 가로 막대. 값만큼 채운 알을 놓고 끝에 숫자를 둠 | 알 간격 = min(40, 가용 폭 ÷ 최댓값) |
| 증감 | 04의 폭포. 늘면 `set`, 줄면 `left` | 시작 위치 = 앞 항목까지의 누적 ÷ `per` |
| 선 | 기간마다 세로 막대를 두고 값 높이에 알 하나만 꿴 뒤, 알 가운데를 `--daechu` 2.5px 선으로 이음. 마지막 알만 `key` | y = 바닥 - (값 - 축 최솟값) ÷ (축 최댓값 - 축 최솟값) × 높이. 축 최솟값이 0이 아니면 적음 |
| 비중 | 알 100개를 막대 10개에 10개씩 꿰고 항목 순서로 나눔. 항목 사이를 26 띄움 | 1알 = 1%. 반올림한 합이 100이어야 함 |
| 표 | 02나 07. 행 사이에 `--gyeol` 1px, 합계 위에 `--namu` 2px | 숫자는 오른쪽 정렬, 글자는 왼쪽 정렬 |
| 일정 | 08. 한 주가 알 하나 | 주 간격 = 900 ÷ 주 수. 알 두께 = 간격 × 0.62 |
| 기준선 | 10의 가름대. 기준을 넘은 알은 가름대 두께만큼 위로 올림 | 가름대 아래 면 = 바닥 - 알 두께 × 기준값 |

- 알의 개수는 데이터와 같아야 한다. 단위로 나누어떨어지지 않으면 알 단위를 바꾸거나, 03처럼 마지막 알을 비율대로 자르고 주석에 적는다. 반올림한 개수만 그리고 넘어가지 않는다.
- 알의 두께가 9보다 얇아지면 셀 수 없다. 이때는 알 하나의 단위를 키운다. 5개나 10개마다 4 정도 띄우면 세기 쉽다.
- 비율이나 소수는 주판에 놓지 않는다. 글자로 크게 쓰거나 비중 알 100개로 그린다.

### 6.2 상자와 강조
- 묶음이 필요하면 둥근 카드 대신 나무 틀을 쓴다. 틀 두께는 16, 안쪽 여백은 10 이상이다. 표에는 틀을 두르지 않는다.
- 한 장에 틀은 두 개까지다. 02의 작은 주판만 예외다.
- 강조가 하나 더 필요하면 색이 아니라 글자 크기나 `--namu` 굵은 선을 쓴다.

### 6.3 증감, 전후, 일정과 다른 업종
- 증감은 04로 그린다. 는 몫은 채운 알, 준 몫은 속이 빈 알이고 앞 항목이 끝난 자리에서 이어 놓는다. 합계 옆에 부호를 붙인 숫자를 적는다.
- 전후 비교는 05처럼 같은 틀 두 개에 알을 놓거나, 11처럼 한 막대에 기존 몫과 더할 몫을 이어 놓는다. 화살표나 점선은 쓰지 않는다.
- 일정은 08로 그린다. 한 주가 알 하나이고 마지막 알이 완료하는 주다.
- 다른 업종에 넣을 때는 알 하나의 뜻만 바꾼다. 제조업은 알 1개를 생산 1천 대, 병원은 환자 100명, 공공기관은 예산 1억 원, 학교는 학급 1개로 둔다. 표지에는 그 조직이 가장 먼저 묻는 정수 하나를 놓는다.
- 값이 음수이면 절댓값을 주판에 놓고 이름을 `영업손실`처럼 바꾼다. 09는 값의 부호를 보고 이름을 스스로 고른다. 100%를 넘는 비율은 주판에 놓지 않고 숫자로 쓴다.

### 6.4 차트가 필요 없거나 숫자가 거의 없을 때
- 차트가 필요 없는 주제: 07의 표와 10의 위험 표를 기본으로 쓴다. 한쪽 끝에 안건 수나 기한 같은 정수 하나를 2~3자리 주판으로 놓는다.
- 숫자가 거의 없는 주제: 항목 개수, 단계 순서, 날짜를 숫자로 쓴다. 과제 5개면 막대 하나에 알 5개를 꿰고, 설명하는 과제의 알만 `key`로 둔다.
- 단계 설명: 가로 막대 한 줄에 단계 수만큼 알을 놓고 아래에 이름과 설명을 붙인다. 끝난 단계는 `set`, 진행 중은 `key`, 앞으로 할 일은 `left`다.
- 예와 아니오, 선택지 비교: 표로 쓰고 각 칸에 글자로 답을 적는다. 알만 놓고 뜻을 짐작하게 하지 않는다.
- 표지에 놓을 핵심 숫자가 없으면 연도와 월(`202610`)이나 기준일을 놓고, 설명 문장에 그 뜻을 적는다. 의미 없는 숫자를 놓지 않는다.

## 7. 작업 절차
1. 청중, 결정할 일, 핵심 숫자를 뽑는다. 빠진 값은 주제만 받았을 때만 가안으로 채우고, 자료를 받았으면 "확인 필요"로 적는다.
2. 원장을 만든다. 합계, 비율, 증감률, 날짜와 요일을 계산하고 장끼리 겹치는 숫자를 맞춘다.
3. 장마다 결론 한 문장을 쓰고 §3에서 형식을 고른다. 이웃 장의 구성이 다른지 본다.
4. `DATA`를 채우고 `focus`로 결론 위치를 정한다. 제목, 부제, 주석, `aria-label`을 맞춘다.
5. 주판을 직접 읽어 표기한 숫자와 견준다. 위 알 하나를 5, 아래 알 하나를 1로 센다.
6. 1600×900으로 열어 넘침, 겹침, 잘림을 본다. 인쇄 미리보기에서 한 장이 한 쪽인지 본다.
7. §9 점검표를 확인하고 낸다.

## 8. 자주 하는 실수
- 주판을 장식으로 두고 알의 위치를 숫자와 다르게 놓는다. `abacus()`에 값을 넣어 그리면 막을 수 있다.
- 가름대에서 떨어진 알까지 붉게 칠한다. 붉은색이나 갈색은 센 알에만 쓴다.
- 알 하나의 단위를 적지 않는다. 범례가 없으면 개수를 읽을 수 없다.
- 한 장에서 결론을 두 곳 이상 붉게 칠한다. 같은 결론을 가리키는 이름, 알, 숫자만 함께 붉게 한다.
- 표지 숫자는 원 단위, 본문은 백만 원 단위인데 반올림이 맞지 않는다.
- `DATA`만 바꾸고 제목, 부제, 주석의 숫자를 그대로 둔다.
- 막대가 글자 뒤를 지나가게 둔다. 바탕색 `plank()`로 끊는다.
- SVG의 viewBox 아래 끝에 글자를 붙여 받침이 잘린다. 글자 기준선은 바닥에서 7 이상 띄운다.
- 모든 장을 큰 주판으로 채운다. 화면을 채우는 주판은 표지에만 쓰고, 마무리는 가로로 누인 주판으로 달리한다.

## 9. 출력 계약과 점검표
- 단일 HTML 파일 하나를 낸다. 외부 요청은 Pretendard 글꼴 하나뿐이다. 이미지와 차트 라이브러리를 넣지 않는다. 다른 언어로 만들 때는 §0의 언어 규칙이 앞선다.
- 답변은 완성한 파일, 한 줄 요약, 가안으로 채운 항목만 적는다. 사용자에게 하는 말은 합니다체로 쓰고 슬라이드 문장은 `~함`, `~임`을 지킨다.
- 부록의 template.html을 바탕으로 고치고, 고친 부분만 잘라 내지 않는다.

점검표:

1. `.slide` 가운데 `active`가 첫 장 하나이고 `showSlide`가 있는가.
2. 주판마다 알을 읽은 값이 옆에 적힌 숫자와 같은가.
3. 알 개수가 데이터와 같고 범례에 단위가 있는가.
4. 붉은 대추색이 장마다 결론 한 곳에만 있는가. 색을 빼도 뜻이 통하는가.
5. 제목이 한 줄, 40자 이내, 한 주장인가. 부제가 명사형인가.
6. 본문 장의 제목, 부제, 콘텐츠 상자 위치가 모두 같은가.
7. 16px보다 작은 글자가 주석과 출처 말고 없는가. 14px보다 작은 글자가 없는가.
8. 합계, 비율, 증감률, 요일이 덱 전체에서 맞는가. 수치가 있는 장에 `출처:`가 있는가.
9. 글자가 겹치거나 무대 밖으로 나가지 않는가. 오른쪽 아래에 중요한 글이 없는가.
10. 쪽 번호, 긴 줄표, 느낌표, 새 색, 새 글꼴이 없는가.
11. 인쇄하면 장 수와 쪽수가 같고 배경색이 나오는가.

## 10. PPTX 출력 모드
- `python-pptx`로 만들고 크기는 13.333×7.5인치다. HTML 한 장을 PPTX 한 장으로 옮긴다. 1cqw는 0.1333인치다. 슬라이드를 통째로 그림으로 넣지 않는다.
- 색은 §2.1의 값을 `RGBColor`로 쓴다. 모든 글자에 `latin`과 `ea` 글꼴을 `Pretendard`로 함께 지정한다. 글꼴이 없는 컴퓨터에서는 기본 글꼴로 바뀐다고 알린다.
- 글자 크기는 표지 제목 54pt, 본문 제목 27pt, 부제 14.5pt, 표 본문 11.5pt, 주석 8.5pt다.
- 막대, 선, 비중, 표는 PPT 기본 차트와 표로 만든다. 받는 사람이 숫자를 고칠 수 있어야 하기 때문이다. 알 더미를 차트 대신 도형으로만 그리지 않는다.
- 주판은 도형으로 그린다. 알은 육각형 자유형(`build_freeform`) 하나에 아래 면 색을 넣고, 위 면 사다리꼴을 얹는다. 주판 하나를 그룹으로 묶고 대체 텍스트에 놓인 숫자를 적는다.

| 장 | PPTX 구현 |
|---|---|
| 01 | 주판 그룹과 텍스트 상자. 가로대의 숫자는 글자로 넣음 |
| 09 | 3자리 주판 그룹 세 개와 위쪽 3행 표 |
| 11 | 가로대 사각형 두 개, 안건 3행. 알은 도형으로 놓고 값은 글자로 적음 |
| 02 | PPT 표 4행과 행마다 작은 주판 그룹 |
| 03 | 묶은 세로 막대 차트. 마지막 계열 점만 `#A3231A`, 나머지 `#2E1512`. 간격 너비 60%, 데이터 레이블 켬 |
| 04 | 누적 가로 막대 차트. 앞 누적 계열은 채우기 없음, 감소분은 `#F0E3DB`에 `#7A4A2C` 테두리. 오른쪽은 PPT 표 |
| 05 | 묶은 세로 막대 차트. 범주는 사유, 계열은 두 분기. 직전 분기는 `#CFA278`, 이번 분기는 `#2E1512`, 결론 사유의 이번 분기 점만 `#A3231A` |
| 06 | 누적 가로 막대 차트. 계약은 `#2E1512`, 남은 몫은 흰 채움에 테두리 |
| 07 | PPT 표 8행과 3자리 주판 그룹 두 개 |
| 08 | PPT 표로 주간 칸을 만들고 진행하는 칸 위에 알 도형을 놓음 |
| 10 | 묶은 세로 막대 차트와 18개월 기준선 도형, 오른쪽 PPT 표 |

- 선 차트는 기본 꺾은선 차트에 2.25pt `#2E1512` 선과 마름모 표식을 쓴다. 비중은 100% 누적 가로 막대로 만든다.
- 그림자, 3차원 효과, 차트 배경 무늬를 끈다. 눈금선은 `#D9C6BE` 0.75pt다. 파일 이름은 `abacus-report-주제.pptx`로 한다.

### 다른 언어로 쓸 때

그림 안의 말은 코드 곳곳이 아니라 다음 자리에 모여 있다. `DATA.words`, `DATA.terms`. 왼쪽 이름표는 두고 오른쪽 값만 옮긴다.

1. `<html lang="ko">`를 `en`이나 `ja`로, 숫자 서식의 `'ko-KR'`을 `'en-US'`나 `'ja-JP'`로 바꾼다.
2. 위의 자리와 `DATA`의 이름, 설명 글, HTML의 제목과 부제, 표, 출처, `aria-label`을 모두 옮긴다. 한글이 남았는지 `[가-힣]`으로 찾되 `mal('…')` 안의 이름표와 주석은 그대로 둔다.
3. `개`, `명`, `부터`처럼 조사나 단위만 든 값은 영어에서 빈 글자나 ` people`처럼 앞에 빈칸을 넣은 말로 바꾼다. 영어는 어순이 다르므로 이어 붙인 문장을 화면에서 소리 내어 읽어 본다. 값과 단위 사이의 빈칸은 단위 글 안에 넣는다(말 표의 `', '`, `%p`도 여기서 바꾼다). 숫자 앞에 오는 통화 기호는 단위 자리에 `$|`나 `$|M`처럼 세로줄을 붙여 적는다. 그러면 4.8은 `$4.8M`, 음수는 부호 뒤에 붙어 찍힌다.
4. 영어는 글이 한국어보다 1.3배 안팎으로 길다. 제목은 60자 안으로 줄이고, 표지 제목은 한 줄에 15자 안팎으로 끊어 그림에 닿지 않게 하고, 그림 이름표는 두세 낱말로 쓴다. 일본어와 영어의 글꼴과 줄바꿈은 공용 코드가 `lang`을 보고 정하므로 고치지 않는다. 일본어는 제목을 30자 안으로 쓴다. 그림 안에서 글이 서로 닿으면 `bikida()`가 뒤 글을 밀거나 14px까지 줄인다. 그래도 닿거나 글이 눈에 띄게 작으면 글을 줄인다.
5. 문장 끝은 한국어의 `~함` 대신 영어는 현재형 짧은 문장, 일본어는 체언으로 맺는다. 금액은 `억 원`을 그대로 옮기지 말고 `KRW 4.8B`, `48億ウォン`처럼 단위를 바꿔 숫자까지 고친다.

## 11. 우선순위
1. 숫자의 정확성. 주판에 놓인 값, 표기한 값, 원장의 값이 같아야 한다.
2. 사용자가 이번 요청에서 분명히 말한 내용. 디자인을 바꿔 달라고 한 부분은 그 부분만 바꾼다.
3. 읽기 쉬움. 글자 크기, 대비, 겹침 없음을 장식보다 앞세운다.
4. 이 문서의 디자인 시스템과 그림 문법.
5. 샘플의 문장과 구성. 주제에 맞지 않으면 바꾼다.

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
<title>분기 실적 이사회 보고</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css">
<style>
:root { --hanji: #F5EEEC; --daechu: #2E1512; --dusk: #6E4A41; --hong: #A3231A; --namu: #7A4A2C; --namu-dk: #57301A; --namu-lt: #DDB892; --gyeol: #D9C6BE; --paper: #FCF8F6; --gulkkol: 'Pretendard Variable', Pretendard, SL Malgun, -apple-system, system-ui, sans-serif; }
*, *::before, *::after { padding: 0; margin: 0; box-sizing: border-box; }
body { background: var(--hanji); color: var(--daechu); font-family: var(--gulkkol); font-variant-numeric: tabular-nums; word-break: keep-all; overflow: hidden; }
.slide { position: absolute; inset: 0; opacity: 0; visibility: hidden; background: var(--hanji); overflow: hidden; }
.slide.active { opacity: 1; visibility: visible; }
.meori { position: absolute; left: 5cqw; right: 5cqw; top: 7.2cqh; height: 13.6cqh; }
.gyeolron { position: absolute; left: 0; top: 0; font-size: 2.85cqw; line-height: 1.18; font-weight: 800; letter-spacing: -0.03em; white-space: nowrap; }
.gijun { position: absolute; left: 0; bottom: 0; font-size: 1.5cqw; line-height: 1.3; font-weight: 700; letter-spacing: -0.015em; white-space: nowrap; }
.kkoji { position: absolute; left: 5cqw; right: 5cqw; top: 3.1cqh; display: flex; justify-content: space-between; font-size: 1cqw; font-weight: 600; color: var(--dusk); }
.pan { position: absolute; left: 5cqw; right: 5cqw; top: 26cqh; bottom: 9.8cqh; }
.pan > svg, .geopan > svg { display: block; width: 100%; height: 100%; }
.geunge { position: absolute; left: 5cqw; right: 20cqw; bottom: 3.6cqh; font-size: 0.9cqw; line-height: 1.4; color: var(--dusk); }
svg text { font-family: var(--gulkkol); fill: var(--daechu); font-weight: 600; }
svg text.jin { font-weight: 800; }
svg text.heu { fill: var(--dusk); }
svg text.bul { fill: var(--hong); font-weight: 800; }
svg text.saegim { fill: var(--hanji); font-weight: 700; }
.geopan { position: absolute; inset: 0; }
.pyoje { position: absolute; left: 5cqw; right: 5cqw; top: 5.2cqh; }
.pyoje .nugu { display: flex; justify-content: space-between; font-size: 1.15cqw; font-weight: 600; color: var(--dusk); }
.pyoje h1 { margin-top: 2.6cqh; font-size: 5.6cqw; line-height: 1.1; font-weight: 900; letter-spacing: -0.045em; white-space: nowrap; }
.pyoje p { margin-top: 1.6cqh; display: flex; justify-content: space-between; align-items: baseline; font-size: 1.6cqw; font-weight: 700; letter-spacing: -0.015em; }
.pyoje p b { font-weight: 700; }
.pyoje p span { font-size: 1.1cqw; font-weight: 600; color: var(--dusk); }
.jangbu { display: grid; grid-template-rows: 6.6cqh; grid-auto-rows: 1fr; height: 100%; }
.jangbu .jul { display: grid; grid-template-columns: 15cqw 15cqw 21cqw 12.5cqw 17.5cqw 9cqw; align-items: center; border-top: 1px solid var(--gyeol); }
.jangbu .jul:first-child { border-top: 0; font-size: 1.125cqw; font-weight: 600; color: var(--dusk); }
.jangbu .jul svg { width: 12.4cqw; height: auto; display: block; }
.jangbu .jul svg text { font-size: 27px; font-weight: 700; fill: var(--dusk); text-anchor: middle; }
.jangbu .ireum { font-size: 1.6cqw; font-weight: 800; }
.jangbu .ireum small { display: block; margin-top: 0.4cqh; font-size: 1.125cqw; font-weight: 500; color: var(--dusk); }
.jangbu .kap { font-size: 5cqw; line-height: 1; font-weight: 800; letter-spacing: -0.03em; }
.jangbu .mok { font-size: 1.4cqw; font-weight: 600; }
.jangbu .pan-jeong { font-size: 1.4cqw; font-weight: 800; }
.jangbu .mi .kap, .jangbu .mi .pan-jeong, .jangbu .mi .cha { color: var(--hong); }
.sonik { position: absolute; left: 0; top: 0; bottom: 0; width: 55cqw; display: grid; grid-template-rows: 5.4cqh; grid-auto-rows: 1fr; }
.sonik div { display: grid; grid-template-columns: 17cqw repeat(4, 9.5cqw); align-items: center; font-size: 1.2cqw; font-weight: 500; border-top: 1px solid var(--gyeol); }
.sonik div:first-child { border-top: 0; font-size: 1.125cqw; font-weight: 600; color: var(--dusk); }
.sonik span:not(:first-child) { text-align: right; }
.sonik .deul span:first-child { padding-left: 1.6cqw; }
.sonik .hap { font-weight: 800; border-top: 2px solid var(--namu); }
.sonik .kkeut { color: var(--hong); font-size: 1.4cqw; }
.gyeot { position: absolute; left: 60cqw; right: 0; top: 0; bottom: 0; }
.gyeot svg { width: 100%; height: 100%; display: block; }
.hyeongeum { position: absolute; left: 0; top: 0; bottom: 0; width: 46cqw; }
.hyeongeum svg { width: 100%; height: 100%; display: block; }
.wiheom { position: absolute; left: 50cqw; right: 0; top: 0; bottom: 0; display: grid; grid-template-rows: 5.4cqh; grid-auto-rows: 1fr; }
.wiheom .kan { display: grid; grid-template-columns: 11cqw 1fr; column-gap: 1.4cqw; align-content: center; border-top: 1px solid var(--gyeol); }
.wiheom .kan:first-child { border-top: 0; font-size: 1.125cqw; font-weight: 600; color: var(--dusk); }
.wiheom b { font-size: 1.45cqw; font-weight: 800; line-height: 1.35; }
.wiheom p { font-size: 1.2cqw; font-weight: 500; line-height: 1.5; }
.wiheom p + p { margin-top: 0.7cqh; font-weight: 700; }
.wiheom i { font-style: normal; font-weight: 600; color: var(--dusk); margin-right: 0.7cqw; }
.hyeonpan { position: absolute; left: 5cqw; right: 5cqw; top: 4.6cqh; color: var(--hanji); }
.hyeonpan p { font-size: 1.15cqw; font-weight: 600; }
.hyeonpan h2 { margin-top: 1.8cqh; font-size: 3cqw; line-height: 1.2; font-weight: 800; letter-spacing: -0.035em; white-space: nowrap; }
@media print { html, body { height: auto; overflow: visible; background: none; } .slide { position: relative; inset: auto; width: 1600px; height: 900px; opacity: 1; visibility: visible; container-type: size; break-after: page; } .slide:last-of-type { break-after: auto; } }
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
<section class="slide geoji active" data-id="cover" data-hd-skip>
  <div class="geopan"><svg id="g-cover" viewBox="0 0 1600 900" role="img" aria-label="열세 자리 주판에 3분기 매출 1,286,437,250원을 놓은 그림"></svg></div>
  <div class="pyoje">
    <div class="nugu"><span>아침저울 주식회사</span><span>정기 이사회, 2026년 10월 22일 목요일</span></div>
    <h1>2026년 3분기 실적과 4분기 계획</h1>
    <p><b>3분기 매출은 12억 8,600만 원으로 목표를 3.7% 넘겼으나 유료 매장은 목표보다 120곳 모자람</b><span>가름대에 붙은 알만 셈: 위 알 1개 = 5, 아래 알 1개 = 1</span></p>
  </div>
</section>
<section class="slide" data-id="summary">
  <div class="kkoji"><span>핵심 요약</span><span>아침저울 2026년 3분기 이사회</span></div>
  <header class="meori"><h2 class="gyeolron" data-hd="title">유료 매장이 목표보다 120곳 모자라고 나머지 지표 3개는 달성함</h2><p class="gijun" data-hd="sub">핵심 지표 4개의 실적과 분기 목표(2026년 9월 30일 기준)</p></header>
  <div class="pan" data-hd="body"><div class="jangbu" id="g-summary"></div></div>
  <p class="geunge">주: 가름대에 붙은 알만 셈. 위 알 1개는 5, 아래 알 1개는 1임.<br>출처: 재무팀 3분기 결산(감사 전), 고객 관리 시스템 매장 원장</p>
</section>
<section class="slide" data-id="trend">
  <div class="kkoji"><span>매출 추이</span><span>아침저울 2026년 3분기 이사회</span></div>
  <header class="meori"><h2 class="gyeolron" data-hd="title">3분기 매출이 1년 전보다 58.4% 늘어 12억 8,600만 원을 기록함</h2><p class="gijun" data-hd="sub">분기별 매출과 직전 분기 대비 증감률(백만 원, 2025년 3분기~2026년 3분기)</p></header>
  <div class="pan" data-hd="body"><svg id="g-trend" viewBox="0 0 1440 578" role="img" aria-label="분기별 매출을 알 더미 높이로 비교한 그림"></svg></div>
  <p class="geunge">주: 맨 위 알은 남은 금액만큼만 그림.<br>출처: 재무팀 분기 결산 원장</p>
</section>
<section class="slide" data-id="mix">
  <div class="kkoji"><span>매출 증가 내역</span><span>아침저울 2026년 3분기 이사회</span></div>
  <header class="meori"><h2 class="gyeolron" data-hd="title">늘어난 매출 1억 5,400만 원 중 9,400만 원이 구독료에서 나옴</h2><p class="gijun" data-hd="sub">매출 항목별 직전 분기 대비 증감(백만 원, 2026년 2분기와 3분기 비교)</p></header>
  <div class="pan" data-hd="body"><svg id="g-mix" viewBox="0 0 1440 578" role="img" aria-label="매출 항목별 증감을 줄에 밀어 놓은 알로 그린 그림"></svg></div>
  <p class="geunge">주: 구독료와 발주 수수료의 증가분 합이 1억 5,400만 원이고, 도입 서비스(신규 매장 설정과 교육) 감소분 1,000만 원을 빼면 1억 4,400만 원 늘어남.<br>출처: 재무팀 분기 결산 원장</p>
</section>
<section class="slide" data-id="churn">
  <div class="kkoji"><span>매장 해지 원인</span><span>아침저울 2026년 3분기 이사회</span></div>
  <header class="meori"><h2 class="gyeolron" data-hd="title">입력 불편으로 해지한 매장이 64곳에서 38곳으로 줄어듦</h2><p class="gijun" data-hd="sub">해지 사유별 유료 매장 수(곳, 2026년 2분기와 3분기)</p></header>
  <div class="pan" data-hd="body"><svg id="g-churn" viewBox="0 0 1440 578" role="img" aria-label="해지 매장 한 곳을 알 한 개로 센 그림"></svg></div>
  <p class="geunge">주: 영수증 자동 입력은 7월 6일에 적용했으나 해지 감소와의 인과는 미확인임. 해지율은 분기 초 유료 매장 대비임.<br>출처: 고객팀 해지 접수 기록(매장당 대표 사유 1건)</p>
</section>
<section class="slide" data-id="supplier">
  <div class="kkoji"><span>공급사 계약</span><span>아침저울 2026년 3분기 이사회</span></div>
  <header class="meori"><h2 class="gyeolron" data-hd="title">목표보다 모자란 공급사 24곳 중 10곳이 수산 품목에 몰림</h2><p class="gijun" data-hd="sub">품목별 공급사 계약 수와 3분기 목표까지 남은 수(곳, 2026년 9월 30일 기준)</p></header>
  <div class="pan" data-hd="body"><svg id="g-supplier" viewBox="0 0 1440 578" role="img" aria-label="품목별 계약 공급사와 남은 공급사를 알로 센 그림"></svg></div>
  <p class="geunge">출처: 공급사팀 계약 대장</p>
</section>
<section class="slide" data-id="pnl">
  <div class="kkoji"><span>손익</span><span>아침저울 2026년 3분기 이사회</span></div>
  <header class="meori"><h2 class="gyeolron" data-hd="title">3분기 영업손실이 한 분기 만에 7,900만 원 줄어 1억 8,400만 원이 됨</h2><p class="gijun" data-hd="sub">항목별 손익과 직전 분기 대비 증감(백만 원, 2026년 2분기와 3분기)</p></header>
  <div class="pan" data-hd="body"><div class="sonik" id="g-table"></div><div class="gyeot"><svg id="g-loss" viewBox="0 0 480 578" role="img" aria-label="주판에 놓은 2분기 영업손실 263과 3분기 영업손실 184"></svg></div></div>
  <p class="geunge">주: 증감과 비중은 백만 원으로 반올림한 금액으로 계산함.<br>출처: 재무팀 분기 결산 원장(감사 전)</p>
</section>
<section class="slide" data-id="plan">
  <div class="kkoji"><span>4분기 계획</span><span>아침저울 2026년 3분기 이사회</span></div>
  <header class="meori"><h2 class="gyeolron" data-hd="title">부족한 수산 공급사 10곳은 12월 4일까지 계약할 계획임</h2><p class="gijun" data-hd="sub">4분기 과제별 주간 일정과 예상 매출 증가분(백만 원, 2026년 10월 26일~12월 31일)</p></header>
  <div class="pan" data-hd="body"><svg id="g-plan" viewBox="0 0 1440 578" role="img" aria-label="과제별 진행 주를 알로 놓은 일정표"></svg></div>
  <p class="geunge">주: 예상 매출 증가분은 4분기 목표와 3분기 매출의 차이를 과제별로 나눈 추정치임.<br>출처: 경영기획팀 4분기 실행 계획안</p>
</section>
<section class="slide" data-id="outlook">
  <div class="kkoji"><span>4분기 손익 전망</span><span>아침저울 2026년 3분기 이사회</span></div>
  <header class="meori"><h2 class="gyeolron" data-hd="title">채용과 마케팅을 먼저 늘려 4분기 영업손실이 1억 8,700만 원으로 커질 전망임</h2><p class="gijun" data-hd="sub">매출에 따른 4분기 영업손실 전망(백만 원, 3분기 실적과 비교)</p></header>
  <div class="pan" data-hd="body"><svg id="g-outlook" viewBox="0 0 1440 578" role="img" aria-label="영업손실이 3분기 184에서 4분기 계획 187, 매출이 늘지 않으면 281이 됨을 주판 세 개로 비교한 그림"></svg></div>
  <p class="geunge">주: 매출총이익률은 3분기와 같은 70%로 봄. 손익분기 매출 = 영업비용 1,181 ÷ 70% = 1,687. 매출 분기 증가율 12%는 최근 4개 분기 증가율(11.5~12.6%) 안의 값임.<br>출처: 재무팀 분기 결산 원장, 경영기획팀 4분기 실행 계획안</p>
</section>
<section class="slide" data-id="risk">
  <div class="kkoji"><span>자금과 위험</span><span>아침저울 2026년 3분기 이사회</span></div>
  <header class="meori"><h2 class="gyeolron" data-hd="title">월 현금 유출이 두 배가 되면 운영 기간이 15개월로 줄어 하한 18개월에 못 미침</h2><p class="gijun" data-hd="sub">월 현금 유출별 운영 가능 개월 수(현금 25억 2,000만 원, 2026년 9월 30일 기준)</p></header>
  <div class="pan" data-hd="body"><div class="hyeongeum"><svg id="g-cash" viewBox="0 0 736 578" role="img" aria-label="월 유출별 운영 가능 개월 수를 알로 쌓은 그림"></svg></div><div class="wiheom" id="g-risk"></div></div>
  <p class="geunge">주: 운영 가능 기간은 현금 잔액을 월 순유출로 나눈 값이며 추가 투자 유치는 뺌.<br>출처: 재무팀 자금 계획, 이사회 자금 운용 기준</p>
</section>
<section class="slide" data-id="close" data-hd-skip>
  <div class="geopan"><svg id="g-close" viewBox="0 0 1600 900" role="img" aria-label="4분기 영업비용 11억 8,100만 원 가운데 이번에 요청하는 증액 9,700만 원을 붉은 알로 놓은 그림"></svg></div>
  <div class="hyeonpan"><p>의결 요청</p><h2>오늘 이사회에 4분기 영업비용 11억 8,100만 원의 승인을 요청함</h2></div>
  <p class="geunge">주: 영업비용 증액분은 인건비 5,800만 원, 마케팅비 2,700만 원, 기타 비용 1,200만 원임. 매출 목표를 달성하면 2026년 매출은 48억 6,600만 원으로 연간 목표의 101.4%가 됨.<br>출처: 경영기획팀 4분기 실행 계획안, 재무팀 분기 결산 원장</p>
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
/* 숫자 원장. 단위는 따로 적지 않으면 백만 원이다. 그림의 알 개수와 표의 값은 모두 여기에서 나온다. */
const DATA = {
  /* 여러 그림이 함께 쓰는 기간과 대상 이름 */
  terms: { before: '2분기', after: '3분기', place: '매장', count: '곳', partner: '공급사' },
  cover: { won: 1286437250, rods: 13 },
  summary: [
    { name: '매출', unit: '백만 원', real: 1286, goal: 1240, better: 'up' },
    { name: '유료 매장', unit: '곳, 분기 말', real: 4680, goal: 4800, better: 'up' },
    { name: '영업손실', unit: '백만 원', real: 184, goal: 210, better: 'down' },
    { name: '현금 잔액', unit: '백만 원, 분기 말', real: 2520, goal: 2450, better: 'up' }
  ],
  trend: { per: 50, goal: 1240, rows: [['2025년 3분기', 812], ['2025년 4분기', 905], ['2026년 1분기', 1018], ['2026년 2분기', 1142], ['2026년 3분기', 1286]] },
  mix: { per: 2, focus: 0, total: '매출 합계', rows: [['구독료', 748, 842], ['발주 수수료', 271, 331], ['도입 서비스', 123, 113]] },
  churn: { focus: 0, reasons: ['입력 불편', '가격 부담', '폐업'], before: [64, 61, 38], after: [38, 48, 36], openBefore: 3818, openAfter: 4160, joined: 642 },
  supplier: { focus: 2, rows: [['채소', 28, 30], ['육류', 22, 24], ['수산', 14, 24], ['가공식품', 21, 24], ['유제품', 11, 18]] },
  pnl: { q2: { sales: 1142, cogs: 365, staff: 706, promo: 214, misc: 120 }, q3: { sales: 1286, cogs: 386, staff: 742, promo: 218, misc: 124 } },
  plan: {
    weeks: ['10/26', '11/2', '11/9', '11/16', '11/23', '11/30', '12/7', '12/14', '12/21', '12/28'], focus: 0,
    rows: [['수산 공급사 10곳 계약', '공급사팀', 0, 5, '12월 4일', 44], ['도입 서비스 상품 3종 정비', '고객팀', 1, 4, '11월 27일', 10], ['영수증 자동 입력 확대', '제품팀', 2, 6, '12월 11일', 8], ['신규 매장 620곳 영업', '영업팀', 0, 9, '12월 31일', 72]]
  },
  cash: { balance: 2520, floor: 18, focus: 2, rows: [['3분기 수준 유지', 84], ['매출 계획 미달', 126], ['미달과 채용 선집행', 168]] },
  risks: [
    ['신규 매장<br>모집 부족', '11월 신규 매장 200곳 미만', '마케팅비 증액분 2,700만 원 집행을 보류함'],
    ['수산 공급사<br>계약 지연', '12월 4일 기준 계약 7곳 미만', '산지 직거래 대신 지역 도매상 계약으로 바꿈'],
    ['인건비<br>먼저 증가', '10~11월 누적 매출 9억 3,000만 원 미만', '채용 6명 중 3명의 입사를 2027년 1분기로 미룸']
  ],
  outlook: {
    margin: 0.7, focus: 1, unit: '백만 원', lossName: '영업손실', profitName: '영업이익',
    cases: [['3분기 실적', 1286, 1084], ['4분기 계획', 1420, 1181], ['매출이 늘지 않으면', 1286, 1181]],
    even: ['손익분기 매출', '이 비용을 유지하고 매출이 분기마다 12%씩 늘면 2027년 2분기에 1,781이 되어 흑자로 바뀜']
  },
  /* 의결 안건. [이름, 이미 있는 몫, 더할 몫, 값 글, 설명, 알의 단위]. 알의 개수가 값이고 focus 줄의 더할 몫만 붉다. */
  close: {
    focus: 1, legend: ['3분기 실적', '이번에 승인을 요청하는 몫', '4분기에 새로 채울 몫'],
    agenda: [['매출 목표', 12.86, 1.34, '14억 2,000만 원', '3분기보다 1억 3,400만 원 많음', '알 1개 = 1억 원'], ['영업비용', 10.84, 0.97, '11억 8,100만 원', '3분기보다 9,700만 원 많음', '알 1개 = 1억 원'], ['채용 인원', 0, 6, '6명', '3명은 11월 매출을 확인한 뒤 채용', '알 1개 = 1명']],
    dates: [['11월 2일 월요일', '1차 채용 3명 공고'], ['12월 4일 금요일', '수산 공급사 계약 점검'], ['2027년 1월 21일 목요일', '4분기 실적 이사회 보고']]
  },
  /* 그림 안에 찍히는 말. 왼쪽은 이름표이므로 두고, 오른쪽만 주제에 맞게 바꾼다. */
  words: {
    '초과': '초과', '영업이익': '영업이익', '같음': '같음', '비율 없음': '비율 없음', '(반올림)': '(반올림)', '이전': '이전', '이번': '이번', '십억': '십억', '억': '억', '천만': '천만', '백만': '백만', '십만': '십만', '만': '만', '천': '천', '백': '백', '십': '십', '일': '일',
    '지표': '지표', '주판에 놓은 실적': '주판에 놓은 실적', '실적': '실적', '목표': '목표', '목표와 차이': '목표와 차이', '판정': '판정', ', ': ', ', '자료 없음': '자료 없음', '이내': '이내', '확인 필요': '확인 필요', '달성': '달성', '미달': '미달',
    '대비': '대비', '알 1개': '알 1개', '백만 원': '백만 원', '증감': '증감', '비중': '비중', '백만 원, 5개마다 띄움. 속이 빈 알은 감소분': '백만 원, 5개마다 띄움. 속이 빈 알은 감소분', '해지': '해지', '해지율': '해지율',
    '막대 1개에 10': '막대 1개에 10', '유료': '유료', '신규': '신규', '채운 알 1개 = 계약한': '채운 알 1개 = 계약한', '빈 알 1개 = 목표까지 남은 1': '빈 알 1개 = 목표까지 남은 1', '계약 / 목표': '계약 / 목표', '달성률': '달성률',
    '부족': '부족', '합계': '합계', '계약, 목표': '계약, 목표', '매출': '매출', '매출원가': '매출원가', '매출총이익': '매출총이익', '인건비': '인건비', '마케팅비': '마케팅비', '기타 비용': '기타 비용', '영업비용 합계': '영업비용 합계',
    '영업손익': '영업손익', '항목': '항목', '매출 대비': '매출 대비', '영업손실': '영업손실', '과제와 담당': '과제와 담당', '예상 매출 증가분': '예상 매출 증가분', '완료': '완료',
    '알 1개 = 진행하는 한 주(월요일 날짜 표시), 마지막 알 = 완료하는 주': '알 1개 = 진행하는 한 주(월요일 날짜 표시), 마지막 알 = 완료하는 주', '개월': '개월', '월': '월', '백만 원 유출': '백만 원 유출', '이사회 하한': '이사회 하한',
    '위험': '위험', '확인 기준과 대응': '확인 기준과 대응', '기준': '기준', '대응': '대응', '영업비용': '영업비용'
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
/* 웹폰트가 늦게 실려 글자 폭이 달라졌으면 그림을 처음 상태로 되돌리고 한 번 더 그린다. */
const DASI = [], CHEOEUM = [...document.querySelectorAll('.slide svg[id]')].map(e => [e, e.innerHTML]);
const jaeda = () => { const c = document.createElement('canvas').getContext('2d'), e = document.querySelector('.slide'); c.font = `700 40px ${e ? getComputedStyle(e).fontFamily : 'sans-serif'}`; return c.measureText('목표 2026 Target 目標なのだ').width; }, CHEOPOK = jaeda();
if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (Math.abs(jaeda() - CHEOPOK) < 1) return; CHEOEUM.forEach(([e, h]) => { e.innerHTML = h; }); DASI.forEach(fn => { try { fn(); } catch (err) { console.info('건너뛴 그림:', fn.name, err.message); } }); });
const mal = k => DATA.words?.[k] ?? k;
/* 장마다 따로 그린다. 값을 지웠거나 화면에서 뺀 장은 건너뛰고 나머지는 그대로 그린다. */
const draw = fn => { DASI.push(fn); try { fn(); } catch (err) { console.info('건너뛴 그림:', fn.name, err.message); } };
/* 알의 상태: set 센 알, key 결론, idle 세지 않은 알, left 남은 몫, keyleft 결론인 남은 몫 */
const TINT = {
  set: ['#5A2C26', '#2E1512', '#2E1512'], key: ['#C03A2C', '#A3231A', '#6F140E'], idle: ['#E6C6A3', '#CFA278', '#8A5A3A'],
  left: ['#FCF8F6', '#F0E3DB', '#7A4A2C'], keyleft: ['#FCF8F6', '#F6DEDA', '#A3231A']
};
const pick = id => document.getElementById(id);
const comma = n => n == null || Number.isNaN(n) ? mal('자료 없음') : (n === 0 ? 0 : n).toLocaleString('en-US');
/* 빈 값이 하나라도 끼면 빈 값을 돌려준다. 빈 값을 0으로 셈하지 않기 위해서다. */
const full = (...v) => v.every(x => x != null && !Number.isNaN(x)), minus = (a, b) => full(a, b) ? a - b : null, neg = v => full(v) ? -v : null, whole = list => full(...list) ? list.reduce((a, v) => a + v, 0) : null;
/* 순서나 칸 번호가 범위를 벗어나면 안쪽 끝 값으로 맞춘다. */
const within = (v, a, b) => Math.min(b, Math.max(a, Math.round(v) || 0));
const signed = n => n == null || Number.isNaN(n) ? mal('자료 없음') : n ? (n > 0 ? '+' : '-') + comma(Math.abs(n)) : mal('같음');
const pct = (a, b) => b && full(a) ? (a / b * 100).toFixed(1) + '%' : mal('비율 없음');
const gain = (diff, base) => !base || !full(diff, base) ? mal('비율 없음') : (diff > 0 ? '+' : diff < 0 ? '-' : '') + pct(Math.abs(diff), Math.abs(base));
const T = DATA.terms || { before: mal('이전'), after: mal('이번'), place: '', count: '', partner: '' };
const add = (a, v) => a + v;

function put(host, name, attrs) {
  const node = document.createElementNS('http://www.w3.org/2000/svg', name);
  for (const k in attrs) node.setAttribute(k, sane(k, attrs[k]));
  return host.appendChild(node);
}
function say(host, x, y, str, size, cls = '', side = 'start') {
  const t = put(host, 'text', { x, y, class: cls, 'text-anchor': side, style: `font-size:${size}px;letter-spacing:${size > 30 ? '-0.03em' : '-0.01em'}` });
  t.textContent = str; return t;
}
const plank = (host, x, y, w, h, fill = '#7A4A2C', r = 0) => put(host, 'rect', { x, y, width: w, height: h, fill, rx: r });

/* 알 하나. 두 원뿔대를 맞붙인 옆모습이다. lay가 참이면 가로 막대에 꿴 알이라 90도 돌려 그린다. */
function bead(host, cx, cy, span, thick, look = 'set', lay = false) {
  const [hi, lo, rim] = TINT[look], a = span / 2, b = thick / 2, c = a * 0.42;
  const at = pts => pts.map(([u, v]) => lay ? `${cx + v},${cy + u}` : `${cx + u},${cy + v}`).join(' ');
  put(host, 'polygon', { points: at([[-a, 0], [-c, -b], [c, -b], [a, 0], [c, b], [-c, b]]), fill: lo });
  put(host, 'polygon', { points: at([[-a, 0], [-c, -b], [c, -b], [a, 0]]), fill: hi });
  if (thick > 26) {
    put(host, 'polygon', { points: at([[-a * 0.8, -b * 0.16], [-c * 0.92, -b * 0.84], [-c * 0.3, -b * 0.84], [-a * 0.52, -b * 0.16]]), fill: '#fff', opacity: 0.2 });
    put(host, 'polygon', { points: at([[a * 0.94, b * 0.1], [c, b * 0.96], [c * 0.5, b * 0.96], [a * 0.66, b * 0.1]]), fill: '#000', opacity: 0.12 });
  }
  put(host, 'polygon', { points: at([[-a, 0], [-c, -b], [c, -b], [a, 0], [c, b], [-c, b]]), fill: 'none', stroke: rim, 'stroke-width': Math.max(1, Math.min(2, thick / 24)), 'stroke-linejoin': 'round' });
}
/* 막대. 가운데에 밝은 줄을 넣어 둥근 대나무 살로 보이게 한다. */
function rod(host, x1, y1, x2, y2, w = 6) {
  put(host, 'line', { x1, y1, x2, y2, stroke: '#9B6B45', 'stroke-width': w });
  put(host, 'line', { x1, y1, x2, y2, stroke: '#D9B48F', 'stroke-width': w * 0.34 });
}
/* 나무 틀의 가로대나 기둥. 나뭇결과 모서리 빛을 넣는다. */
function timber(host, x, y, w, h) {
  plank(host, x, y, w, h);
  const long = w > h, s = Math.min(w, h);
  if (s < 9) return;
  long ? plank(host, x, y, w, s * 0.09, '#A06C45') : plank(host, x, y, s * 0.09, h, '#A06C45');
  long ? plank(host, x, y + h - s * 0.12, w, s * 0.12, '#57301A') : plank(host, x + w - s * 0.12, y, s * 0.12, h, '#57301A');
  if (s < 30) return;
  [0.3, 0.52, 0.74].forEach((f, i) => {
    const q = s * f, wob = s * 0.05 * (i % 2 ? 1 : -1), L = long ? w : h;
    put(host, 'path', { d: long ? `M${x} ${y + q} q${L / 4} ${wob} ${L / 2} 0 t${L / 2} 0` : `M${x + q} ${y} q${wob} ${L / 4} 0 ${L / 2} t0 ${L / 2}`, fill: 'none', stroke: '#57301A', 'stroke-width': 1.2, opacity: 0.45 });
  });
}
/* 주판. 막대 하나가 한 자리, 위 알 1개는 5, 아래 알 1개는 1이다. 가름대에 붙은 알만 값으로 센다. */
function abacus(host, { x, y, value, rods, pitch, thick, rail, sole = rail, post, beam, look = 'set' }) {
  /* 소수가 있으면 소수점을 빼고 자리대로 놓고, 가름대의 점(천 단위 표시)을 일의 자리에 맞춰 옮긴다 */
  const past = (String(value).split('.')[1] || '').length, digits = String(value).replace('.', '').padStart(rods, ' ').split(''), slot = thick * 1.05;
  const upper = y + rail, bar = upper + slot * 2, lower = bar + beam, base = lower + slot * 5, wide = pitch * rods;
  digits.forEach((ch, i) => {
    const cx = x + post + pitch * (i + 0.5), n = Number(ch) || 0, five = n >= 5, ones = n % 5;
    rod(host, cx, upper, cx, base, Math.max(3, thick * 0.13));
    bead(host, cx, upper + slot * (five ? 1.5 : 0.5), pitch * 0.92, thick, five ? look : 'idle');
    for (let k = 0; k < 4; k++) bead(host, cx, lower + slot * (k + (k < ones ? 0.5 : 1.5)), pitch * 0.92, thick, k < ones ? look : 'idle');
  });
  timber(host, x + post, bar, wide, beam);
  digits.forEach((ch, i) => { if (rods - 1 - i >= past && (rods - 1 - i - past) % 3 === 0) put(host, 'circle', { cx: x + post + pitch * (i + 0.5), cy: bar + beam / 2, r: Math.max(1.6, beam * 0.2), fill: '#F5EEEC' }); });
  timber(host, x, y, wide + post * 2, rail); timber(host, x, base, wide + post * 2, sole);
  timber(host, x, y, post, base + sole - y); timber(host, x + post + wide, y, post, base + sole - y);
  return { width: wide + post * 2, bar, base, at: i => x + post + pitch * (i + 0.5) };
}
/* 알 한 개를 몇 단위로 셌는지 그림 안에 적는다. */
function rule(host, x, y, str, look = 'set') {
  bead(host, x + 13, y - 6, 26, 15, look); say(host, x + 34, y, str, 18, 'heu');
}

function drawCover() {
  const g = pick('g-cover'), { won } = DATA.cover, rods = within(DATA.cover.rods, Math.max(10, String(won).length), 16), post = 40;
  const box = abacus(g, { x: 0, y: 284, value: won, rods, pitch: (1600 - post * 2) / rods, thick: 64, rail: 46, sole: 74, post, beam: 26, look: 'key' });
  const digits = String(won).padStart(rods, ' ').split('');
  digits.forEach((ch, i) => { if (ch !== ' ') say(g, box.at(i), box.base + 52, ch, 44, 'saegim', 'middle'); });
  [mal('십억'), mal('억'), mal('천만'), mal('백만'), mal('십만'), mal('만'), mal('천'), mal('백'), mal('십'), mal('일')].forEach((s, i) => say(g, box.at(rods - 10 + i), 315, s, 19, 'saegim', 'middle'));
}

function drawSummary() {
  const host = pick('g-summary');
  const head = [mal('지표'), mal('주판에 놓은 실적'), `${T.after} ${mal('실적')}`, `${T.after} ${mal('목표')}`, mal('목표와 차이'), mal('판정')];
  host.innerHTML = `<div class="jul">${head.map(h => `<span>${h}</span>`).join('')}</div>`;
  const met = row => full(row.real, row.goal) && (row.better === 'up' ? row.real >= row.goal : row.real <= row.goal);
  const hot = DATA.summary.find(row => row.key) || DATA.summary.find(row => !met(row));
  const neat = v => Math.abs(+Number(v || 0).toFixed(2)), most = Math.max(4, ...DATA.summary.map(q => String(neat(q.real)).replace('.', '').length)); /* 소수도 자리대로 놓는다 */
  DATA.summary.forEach((row, nth) => {
    const first = !nth && row.real != null; /* 첫 줄만 자리마다 숫자를 적어 주판 읽는 법을 보인다 */
    const none = !full(row.real, row.goal), gap = none ? 0 : row.real - row.goal, ok = !none && met(row);
    const line = document.createElement('div');
    line.className = row === hot ? 'jul mi' : 'jul';
    line.innerHTML = `<span class="ireum">${row.name}<small>${row.unit}</small></span><svg viewBox="0 0 312 ${first ? 152 : 121}" aria-hidden="true"></svg><span class="kap"${row.real == null ? ' style="font-size:2.2cqw"' : comma(row.real).length > 7 ? ` style="font-size:${Math.max(1.6, 33 / comma(row.real).length).toFixed(1)}cqw"` : ''}>${comma(row.real)}</span><span class="mok">${comma(row.goal)}${row.better === 'down' && row.goal != null ? (' ' + mal('이내')) : ''}</span><span class="mok cha">${none ? '' : gap ? `${signed(gap)} (${gain(gap, row.goal)})` : mal('같음')}</span><span class="pan-jeong">${none ? mal('확인 필요') : ok ? mal('달성') : mal('미달')}</span>`;
    host.appendChild(line);
    const drawn = abacus(line.querySelector('svg'), { x: 0, y: 0, value: row.real == null ? '' : neat(row.real), rods: most, pitch: 296 / most, thick: 13.6, rail: 7, post: 8, beam: 7, look: row === hot ? 'key' : 'set' });
    if (first) String(neat(row.real)).replace('.', '').padStart(most, ' ').split('').forEach((ch, i) => { if (ch !== ' ') put(line.querySelector('svg'), 'text', { x: drawn.at(i), y: 146 }).textContent = ch; });
  });
}

/* 알 1개가 뜻하는 금액이 0 이하이면 1로 본다. */
[DATA.trend, DATA.mix].forEach(o => { if (o && !(o.per > 0)) o.per = 1; });
function drawTrend() {
  const g = pick('g-trend'), { per, goal, rows } = DATA.trend, floor = 516, step = 1440 / rows.length;
  const unit = Math.min(16.4, 430 / (Math.max(1, ...rows.map(r => r[1])) / per)), up = v => Math.max(0, v) / per * unit, wide = Math.min(168, step * 0.6);
  const first = rows[0][1], final = rows[rows.length - 1][1];
  say(g, 0, 84, gain(final - first, first), 104, 'bul'); say(g, 4, 122, `${rows[0][0]} ${comma(first)} ${mal('대비')}`, 20, 'jin');
  rule(g, 4, 160, `${mal('알 1개')} = ${per}${mal('백만 원')}`);
  rows.forEach(([name, v], i) => {
    const cx = step * (i + 0.5), last = i === rows.length - 1, top = floor - up(v), id = 'cut' + i;
    rod(g, cx, floor, cx, top - 12, 9);
    const hole = put(g, 'clipPath', { id }); plank(hole, cx - wide, top, wide * 2, up(v) + 4);
    const pile = put(g, 'g', { 'clip-path': `url(#${id})` });
    for (let k = 0; k * per < v; k++) bead(pile, cx, floor - unit * (k + 0.5), wide, unit * 0.96, last ? 'key' : 'set');
    say(g, cx, top - 24, v == null ? mal('자료 없음') : comma(v), v == null ? 22 : last ? 46 : 34, last ? 'bul' : 'jin', 'middle');
    say(g, cx, 566, name, 20, last ? 'jin' : '', 'middle');
    if (i && v != null && rows[i - 1][1]) say(g, cx - step / 2, floor - 24, gain(v - rows[i - 1][1], rows[i - 1][1]), 20, 'jin', 'middle');
    if (last && goal) {
      const y = floor - up(goal); put(g, 'line', { x1: cx - wide / 2 - 100, x2: cx - wide / 2 - 4, y1: y, y2: y, stroke: '#2E1512', 'stroke-width': 2 });
      say(g, cx - wide / 2 - 8, y + 24, `${mal('목표')} ${comma(goal)}`, 18, 'jin', 'end');
    }
  });
  timber(g, 0, floor, 1440, 18);
}

function drawMix() {
  const g = pick('g-mix'), { per, focus, total: totalName, changes, lastHead, rows } = DATA.mix, x0 = 226, wide = 806, d = rows.map(r => changes ? r[2] ?? 0 : minus(r[2], r[1]) ?? 0), known = rows.filter(r => changes || full(r[1], r[2])); /* 합계는 두 기간의 값이 모두 있는 행만 더한다 */
  let run = 0, peak = 0, low = 0; d.forEach(v => { run += v; peak = Math.max(peak, run); low = Math.min(low, run); });
  const under = low / per, n = Math.max(1, Math.round((peak - low) / per)), gapN = Math.floor((n - 1) / 5), p = (wide - 132 - gapN * 4) / n, px = q => { const k = q - under; return x0 + 14 + k * p + Math.floor(k / 5) * 4; };
  const sum = k => known.map(r => r[k]).reduce(add, 0), all = [...rows, [totalName, sum(1), sum(2), '']], hgt = 480 / all.length, cols = [1166, 1286, 1440];
  (changes ? [`${T.before} ${mal('증감')}`, `${T.after} ${mal('증감')}`, lastHead || ''] : [T.before, T.after, `${T.after} ${mal('비중')}`]).forEach((t, i) => say(g, cols[i], 20, t, 18, 'heu', 'end')); rule(g, x0, 24, `${mal('알 1개')} = ${per}${mal('백만 원, 5개마다 띄움. 속이 빈 알은 감소분')}${[...d, d.reduce(add, 0)].some(v => Math.abs(v / per - Math.round(v / per)) > 1e-6) ? mal('(반올림)') : ''}`);
  run = 0;
  all.forEach(([name, a, b, note = ''], i) => {
    const y = 58 + hgt * (i + 0.5), total = i === rows.length, gone = changes ? b == null : !full(a, b), diff = gone ? 0 : changes ? b : b - a, from = total ? 0 : run, lo = Math.min(from, from + diff) / per, cnt = Math.abs(diff) > 0 ? Math.max(1, Math.round(Math.abs(diff) / per)) : 0;
    if (i) plank(g, 1062, 58 + hgt * i, 378, total ? 2 : 1, total ? '#7A4A2C' : '#D9C6BE');
    rod(g, x0, y, x0 + wide, y, 7);
    for (let k = 0; k < cnt; k++) bead(g, px(lo + k) + p / 2, y, 66, p * 0.95, diff < 0 ? (i === focus ? 'keyleft' : 'left') : i === focus ? 'key' : 'set', true);
    const tip = px(lo + cnt - 1) + p + 12;
    const cover = plank(g, tip - 4, y - 24, Math.abs(diff) > 99 ? 112 : 92, 46, '#F5EEEC'), told = say(g, tip + 2, y + 13, gone ? mal('자료 없음') : signed(diff), gone ? 22 : 38, i === focus ? 'bul' : 'jin'); cover.setAttribute('width', Math.max(+cover.getAttribute('width'), (told.getComputedTextLength?.() || 0) + 12)); /* 막대를 가리는 판은 글자보다 좁아지지 않게 한다 */
    { const long = told.getComputedTextLength?.() || 0, room = x0 + wide - 4 - tip; if (long > room) { told.style.fontSize = 38 * room / long + 'px'; cover.setAttribute('width', room); } } /* 오른쪽 표에 닿으면 글자를 줄인다 */
    say(g, 0, y + 9, name, 26, i === focus ? 'bul' : 'jin');
    (changes ? [signed(a), signed(b), note] : [comma(a), comma(b), gone ? mal('자료 없음') : pct(b, sum(2))]).forEach((t, c) => say(g, cols[c], y + 9, t, 26, i === focus && c ? 'bul' : total ? 'jin' : '', 'end'));
    if (!total) run += diff;
  });
  timber(g, x0 - 16, 48, wide + 32, 16); timber(g, x0 - 16, 532, wide + 32, 16); timber(g, x0 - 16, 48, 16, 500); timber(g, x0 + wide, 48, 16, 500);
}

function drawChurn() {
  const g = pick('g-churn'), { focus, reasons, before, after, openBefore, openAfter, joined } = DATA.churn;
  const need = [before, after].map(a => a.map(v => Math.max(1, Math.ceil(v / 10)))), rods = need.flat().reduce(add, 0), gap = 26, post = 16, pitch = (1440 - 54 - post * 4 - 40 - gap * (reasons.length - 1) * 2) / rods;
  let x = 0;
  [[before, `${T.before} ${mal('해지')}`, openBefore], [after, `${T.after} ${mal('해지')}`, openAfter]].forEach(([list, head, open], f) => {
    const total = list.reduce(add, 0), wide = need[f].reduce(add, 0) * pitch + gap * (reasons.length - 1) + 20 + post * 2, y = 74, base = 442;
    const h = say(g, x, 48, `${head} ${total}${T.count}`, 38, 'jin'); say(g, x + h.getComputedTextLength() + 16, 48, `${mal('해지율')} ${full(...list) ? pct(total, open) : mal('자료 없음')}`, 20);
    let cx = x + post + 10;
    list.forEach((v, r) => {
      const n = need[f][r];
      for (let c = 0; c < n; c++) {
        const mid = cx + pitch * (c + 0.5), here = Math.min(10, v - c * 10); rod(g, mid, y, mid, base, 5);
        for (let k = 0; k < here; k++) bead(g, mid, base - 34 * (k + 0.5), pitch * 0.92, 31, r === focus ? 'key' : 'set');
      }
      const mid = cx + pitch * n / 2;
      say(g, mid, 494, reasons[r], 21, r === focus ? 'bul' : 'jin', 'middle'); say(g, mid, 531, v + T.count, 32, r === focus ? 'bul' : 'jin', 'middle');
      cx += pitch * n + gap;
    });
    timber(g, x, y - 16, wide, 16); timber(g, x, base, wide, 20); timber(g, x, y - 16, post, base + 36 - y); timber(g, x + wide - post, y - 16, post, base + 36 - y);
    x += wide + 54;
  });
  rule(g, 0, 571, `${mal('알 1개')} = ${T.place} 1${T.count}${mal(', ')}${mal('막대 1개에 10')}${T.count}`); say(g, 1440, 571, `${mal('유료')} ${T.place} ${openAfter == null ? mal('자료 없음') : comma(openAfter) + T.count} + ${mal('신규')} ${joined}${T.count} - ${mal('해지')} ${after.reduce(add, 0)}${T.count} = ${full(openAfter, joined, ...after) ? comma(openAfter + joined - after.reduce(add, 0)) + T.count : mal('자료 없음')}`, 18, '', 'end');
}

function drawSupplier() {
  const g = pick('g-supplier'), { focus, rows } = DATA.supplier, x0 = 170, wide = 918, most = Math.max(...rows.map(r => r[2])), p = Math.min(40, (wide - 64) / most), hgt = 440 / rows.length;
  rule(g, x0 - 16, 24, `${mal('채운 알 1개 = 계약한')} ${T.partner} 1${T.count}`); rule(g, x0 + 300, 24, `${mal('빈 알 1개 = 목표까지 남은 1')}${T.count}`, 'left');
  const cols = [1218, 1322, 1440]; [mal('계약 / 목표'), mal('달성률'), mal('부족')].forEach((t, i) => say(g, cols[i], 24, t, 18, 'heu', 'end'));
  rows.forEach(([name, done, goal], i) => {
    const y = 62 + hgt * (i + 0.5), hot = i === focus;
    if (i) plank(g, 1118, 62 + hgt * i, 322, 1, '#D9C6BE');
    rod(g, x0, y, x0 + wide, y, 8);
    for (let k = 0; k < goal; k++) bead(g, x0 + 10 + p * (k + 0.5) + (k < done ? 0 : 44), y, 68, p * 0.95, k < done ? 'set' : hot ? 'keyleft' : 'left', true);
    say(g, 0, y + 9, name, 27, hot ? 'bul' : 'jin');
    say(g, cols[0], y + 9, `${done} / ${goal}`, 25, '', 'end'); say(g, cols[1], y + 9, pct(done, goal), 25, '', 'end'); say(g, cols[2], y + 11, full(done, goal) ? comma(+Math.abs(goal - done).toFixed(2)) + T.count + (goal < done ? ` ${mal('초과')}` : '') : mal('자료 없음'), full(done, goal) && goal >= done ? 32 : 22, hot ? 'bul' : 'jin', 'end');
  });
  const both = rows.filter(r => full(r[1], r[2])), a = both.map(r => r[1]).reduce(add, 0), b = both.map(r => r[2]).reduce(add, 0); /* 계약과 목표가 모두 있는 행만 더한다 */
  timber(g, x0 - 16, 46, wide + 32, 16); timber(g, x0 - 16, 502, wide + 32, 16); timber(g, x0 - 16, 46, 16, 472); timber(g, x0 + wide, 46, 16, 472);
  plank(g, 1118, 510, 322, 2); say(g, x0 - 16, 560, `${mal('합계')} ${comma(a)}${T.count} ${mal('계약, 목표')} ${comma(b)}${T.count}`, 26, 'jin');
  say(g, cols[0], 560, `${comma(a)} / ${comma(b)}`, 25, 'jin', 'end'); say(g, cols[1], 560, pct(a, b), 25, 'jin', 'end'); say(g, cols[2], 560, comma(+(b - a).toFixed(2)) + T.count, 32, 'jin', 'end');
}

function drawPnl() {
  const full = q => { const gross = minus(q.sales, q.cogs), spend = whole([q.staff, q.promo, q.misc]); return { ...q, gross, spend, loss: minus(gross, spend) }; };
  const a = full(DATA.pnl.q2), b = full(DATA.pnl.q3);
  const rows = [[mal('매출'), 'sales', ''], [mal('매출원가'), 'cogs', 'deul'], [mal('매출총이익'), 'gross', 'hap'], [mal('인건비'), 'staff', 'deul'], [mal('마케팅비'), 'promo', 'deul'], [mal('기타 비용'), 'misc', 'deul'], [mal('영업비용 합계'), 'spend', ''], [mal('영업손익'), 'loss', 'hap kkeut']];
  pick('g-table').innerHTML = `<div><span>${mal('항목')}</span><span>` + T.before + '</span><span>' + T.after + `</span><span>${mal('증감')}</span><span>` + T.after + ` ${mal('매출 대비')}</span></div>` + rows.map(([n, k, c]) => `<div class="${c}"><span>${n}</span><span>${comma(a[k])}</span><span>${comma(b[k])}</span><span>${signed(minus(b[k], a[k]))}</span><span>${pct(b[k], b.sales)}</span></div>`).join('');
  const g = pick('g-loss'), wideRods = Math.max(3, ...[a.loss, b.loss].map(v => String(Math.abs(v || 0)).replace('.', '').length));
  const kind = v => v > 0 ? mal('영업이익') : mal('영업손실'); /* 흑자면 이름을 영업이익으로 바꾼다 */
  [[`${T.before} ${kind(a.loss)}`, a.loss, 'set', 0], [`${T.after} ${kind(b.loss)}`, b.loss, 'key', 298]].forEach(([t, v, look, y]) => {
    const cls = look === 'key' ? 'bul' : 'jin', box = abacus(g, { x: 0, y: y, value: v == null ? '' : Math.abs(v), rods: wideRods, pitch: 234 / wideRods, thick: 29, rail: 16, post: 16, beam: 12, look });
    say(g, 296, y + 118, t, 22, cls); say(g, 294, y + 190, comma(v == null || Number.isNaN(v) ? v : Math.abs(v)), v == null ? 36 : Math.min(74, 300 / comma(Math.abs(v)).length), cls); say(g, 296, y + 222, mal('백만 원'), 18, 'heu');
  });
}

function drawPlan() {
  const g = pick('g-plan'), { weeks, focus, rows } = DATA.plan, x0 = 316, wide = 900, p = wide / weeks.length, hgt = 440 / rows.length;
  weeks.forEach((w, i) => { say(g, x0 + p * (i + 0.5), 28, w, 18, 'heu', 'middle'); plank(g, x0 + p * (i + 0.5) - 0.5, 62, 1, 442, '#D9C6BE'); });
  say(g, 0, 28, mal('과제와 담당'), 18, 'heu'); say(g, 1440, 28, mal('예상 매출 증가분'), 18, 'heu', 'end');
  rows.forEach(([name, team, from, to, due, gain], i) => {
    const s = within(from, 0, weeks.length - 1), e = within(to, s, weeks.length - 1);
    const y = 72 + hgt * (i + 0.5), hot = i === focus, cls = hot ? 'bul' : 'jin';
    rod(g, x0, y, x0 + wide, y, 8);
    for (let k = s; k <= e; k++) bead(g, x0 + p * (k + 0.5), y, 64, p * 0.62, hot ? 'key' : 'set', true);
    const ex = x0 + p * (e + 0.5), over = e >= weeks.length - 2;
    { const t = say(g, over ? ex - p * 0.45 : ex + p * 0.45, y - (over ? 38 : 14), due + (' ' + mal('완료')), 20, cls, over ? 'end' : 'start'); t.setAttribute('paint-order', 'stroke'); t.style.cssText += ';paint-order:stroke;stroke:#F5EEEC;stroke-width:7px;stroke-linejoin:round'; } /* 주 눈금선이 글자를 지나지 않게 바탕색 테두리를 두른다 */
    say(g, 0, y - 2, name, 23, cls); say(g, 0, y + 27, team, 18, 'heu'); say(g, 1440, y + 12, signed(gain), 36, cls, 'end');
    if (i) plank(g, 1250, 72 + hgt * i, 190, 1, '#D9C6BE');
  });
  timber(g, x0 - 16, 46, wide + 32, 16); timber(g, x0 - 16, 504, wide + 32, 16); timber(g, x0 - 16, 46, 16, 474); timber(g, x0 + wide, 46, 16, 474);
  plank(g, 1250, 511, 190, 2); rule(g, x0 - 16, 556, mal('알 1개 = 진행하는 한 주(월요일 날짜 표시), 마지막 알 = 완료하는 주'));
  say(g, 1250, 560, mal('합계'), 22, 'jin'); say(g, 1440, 563, signed(rows.map(r => r[5]).reduce(add, 0)), 36, 'jin', 'end');
}

function drawCash() {
  const g = pick('g-cash'), { balance, floor: least, focus, rows } = DATA.cash, floor = Math.max(0, least), last = rows.map(r => r[1] > 0 ? Math.max(0, Math.floor(balance / r[1] * 10 + 1e-6) / 10) : 0), life = last.map(Math.floor) /* 알은 온전히 버티는 달만 센다 */, top = Math.max(1, floor, ...life), base = 480, u = Math.min(13.6, 408 / top), beam = 12, step = 680 / rows.length;
  const line = base - u * floor;
  rows.forEach(([name, out], i) => {
    const cx = 28 + step * (i + 0.5), n = life[i], cls = i === focus ? 'bul' : 'jin';
    rod(g, cx, 8, cx, base, 8);
    for (let k = 0; k < n; k++) bead(g, cx, base - u * (k + 0.5) - (k >= floor ? beam : 0), 118, u * 0.95, i === focus ? 'key' : 'set');
    const tip = base - u * n - (n > floor ? beam : 0);
    plank(g, cx - 66, tip - 38, 132, 35, '#F5EEEC'); say(g, cx, tip - 9, rows[i][1] > 0 && balance != null ? last[i] + mal('개월') : mal('자료 없음'), rows[i][1] > 0 && balance != null ? 32 : 24, cls, 'middle');
    say(g, cx, 530, name, 20, cls, 'middle'); say(g, cx, 562, `${mal('월')} ${comma(out)}${mal('백만 원 유출')}`, 18, '', 'middle');
  });
  timber(g, 14, line - beam, 708, beam);
  timber(g, 0, 0, 736, 14); timber(g, 0, base, 736, 18); timber(g, 0, 0, 14, base + 18); timber(g, 722, 0, 14, base + 18);
  const lab = 28 + step * 2.5; plank(g, lab - 104, line - beam - 34, 208, 30, '#F5EEEC'); say(g, lab, line - beam - 12, `${mal('이사회 하한')} ${least}${mal('개월')}`, 18, 'jin', 'middle');
  pick('g-risk').innerHTML = `<div class="kan"><span>${mal('위험')}</span><span>${mal('확인 기준과 대응')}</span></div>` + (DATA.risks || []).map(([n, sign, act]) => `<div class="kan"><b>${n}</b><div><p><i>${mal('기준')}</i>${sign}</p><p><i>${mal('대응')}</i>${act}</p></div></div>`).join('');
}

/* 매출총이익과 영업비용을 견주어 남는 손익을 주판에 놓는다. */
function drawOutlook() {
  const g = pick('g-outlook'), { margin, focus, unit, lossName, profitName, cases, even } = DATA.outlook, step = 1440 / cases.length;
  const profit = sales => full(sales, margin) ? Math.round(sales * margin) : null, res = cases.map(([, sales, cost]) => minus(profit(sales), cost)), rods = Math.max(3, ...res.filter(v => v != null).map(v => String(Math.abs(v)).length));
  cases.forEach(([name, sales, cost], i) => {
    const x = step * i, v = res[i], hot = i === focus, cls = hot ? 'bul' : 'jin', pitch = 234 / rods;
    if (i) plank(g, x - 22, 0, 1, 470, '#D9C6BE');
    say(g, x, 26, name, 28, cls);
    [[mal('매출'), sales], [mal('매출총이익'), profit(sales)], [mal('영업비용'), cost]].forEach(([k, n], j) => { say(g, x, 72 + j * 34, k, 20, 'heu'); say(g, x + 290, 72 + j * 34, comma(n), 23, 'jin', 'end'); });
    plank(g, x, 156, 290, 2);
    abacus(g, { x, y: 186, value: v == null ? '' : Math.abs(v), rods, pitch, thick: 29, rail: 16, post: 16, beam: 12, look: hot ? 'key' : 'set' });
    say(g, x + 284, 300, v < 0 ? lossName : profitName, 20, cls); say(g, x + 282, 366, v == null ? mal('자료 없음') : comma(Math.abs(v)), v == null ? 36 : Math.min(70, 260 / comma(Math.abs(v)).length), cls); say(g, x + 284, 396, unit, 18, 'heu');
  });
  timber(g, 0, 492, 1440, 8);
  const need = margin > 0 && cases[within(focus, 0, cases.length - 1)][2] != null ? comma(Math.round(cases[within(focus, 0, cases.length - 1)][2] / margin)) : mal('자료 없음'); say(g, 0, 548, `${even[0]} ${need}`, 30, 'jin'); say(g, 330, 547, even[1], 22);
}

/* 가로로 누인 주판. 틀 윗면에 요청을 새기고, 안건 하나가 막대 한 줄이다. 소수 부분은 알을 그만큼 잘라 그린다. */
function drawClose() {
  const g = pick('g-close'), { focus, agenda, dates, legend } = DATA.close, x0 = 330, wide = 830, top = 206, foot = 690, n = Math.max(4, ...agenda.map(a => a[1] + a[2])), p = Math.min(58, (wide - 30) / n), hgt = (foot - top - 44) / agenda.length;
  timber(g, 0, 0, 1600, top); timber(g, 0, foot, 1600, 104); timber(g, 0, 0, 40, foot + 104); timber(g, 1560, 0, 40, foot + 104);
  agenda.forEach(([name, have, add, txt, note, unit], i) => {
    const y = top + 44 + hgt * (i + 0.5), hot = i === focus, x = x0 + 14, sum = have + add;
    if (i) plank(g, 80, top + 44 + hgt * i, 1440, 1, '#D9C6BE');
    rod(g, 40, y, 1560, y, 9); plank(g, 80, y - 34, 236, 68, '#F5EEEC'); plank(g, 1184, y - 42, 340, 84, '#F5EEEC');
    [[sum, hot ? 'key' : 'left', 'a'], [have, 'set', 'b']].forEach(([v, look, k]) => {
      if (v <= 0) return;
      const id = 'req' + i + k, hole = put(g, 'clipPath', { id }); plank(hole, x, y - 60, p * v, 120);
      const row = put(g, 'g', { 'clip-path': `url(#${id})` });
      for (let c = 0; c < v; c++) bead(row, x + p * (c + 0.5), y, 92, p * 0.95, look, true);
    });
    say(g, 80, y - 2, name, 30, hot ? 'bul' : 'jin'); say(g, 80, y + 26, unit, 18, 'heu');
    say(g, 1520, y + 2, txt, 38, hot ? 'bul' : 'jin', 'end'); say(g, 1520, y + 32, note, 18, '', 'end');
  });
  let lx = x0; legend.forEach((t, i) => { rule(g, lx, top + 34, t, ['set', 'key', 'left'][i]); lx += 300; });
  dates.forEach(([d, t], i) => { const x = 80 + 1440 / dates.length * i; say(g, x, foot + 46, d, 24, 'saegim'); say(g, x, foot + 76, t, 19, 'saegim'); });
}
/* DATA에서 지운 장이나 화면에서 뺀 장은 건너뛴다. */
[['cover', drawCover], ['summary', drawSummary], ['trend', drawTrend], ['mix', drawMix], ['churn', drawChurn], ['supplier', drawSupplier], ['pnl', drawPnl], ['plan', drawPlan], ['outlook', drawOutlook], ['cash', drawCash], ['close', drawClose]].forEach(([key, paint]) => { if (DATA[key] && pick(key === 'pnl' ? 'g-table' : 'g-' + key)) draw(paint); });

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


