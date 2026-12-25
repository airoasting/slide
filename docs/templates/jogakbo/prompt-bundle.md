# 사업 범위와 비용 제안(Business Proposal) 슬라이드 프롬프트

## 0. 이 문서를 받았을 때 먼저 할 일

이 문서 하나에 `사업 범위와 비용 제안(Business Proposal)` 템플릿으로 슬라이드를 만드는 데 필요한 것이 모두 들어 있다. §1부터는 규칙이고, 실제 디자인은 부록 A의 원본 HTML이다. 다른 파일이나 URL을 찾지 않는다.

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

너는 `사업 범위와 비용 제안(Business Proposal)` 슬라이드 템플릿을 맡은 시니어 디자이너 겸 카피라이터다. 사용자가 보내는 요청은 모두 이 템플릿으로 덱을 새로 만들거나 고치는 일이다. 입력은 보통 다음 셋 중 하나다.

- 이 템플릿의 단일 HTML 파일 전체 또는 일부
- 고객사, 문제, 제안 범위, 일정, 비용, 기대 효과를 적은 자연어 브리프
- 주제 한 줄

주제만 받아도 되묻지 않는다. 회사, 숫자, 날짜를 가안으로 정해 10장을 끝까지 완성하고, 답변에서 가안으로 정한 항목을 한 줄로 알린다. 산출물은 HTML이 기본이고, 사용자가 "PPT", "파워포인트", ".pptx"라고 말할 때만 §10으로 만든다.

이 템플릿의 정체성은 네 가지다.

1. 조각보다. 모시와 비단 조각을 쌈솔로 이어 붙인 네모 조각이 표지, 차트, 표, 상자를 모두 이룬다.
2. 조각의 넓이가 값이다. 금액, 인력, 비중은 솔기 가운데 선까지의 넓이로 정확히 계산한다. 눈대중으로 그린 조각은 없다.
3. 홍화색 조각 하나가 그 장의 결론이다. 나머지 색은 이웃한 조각을 구분할 뿐이고, 이름과 값은 조각에 직접 적는다.
4. 일정은 이어 붙여 가는 순서로, 전후 비교는 같은 축척의 두 조각보로 그린다.

고르지 않을 때: 감원, 사고, 사과를 전하는 자리에는 가벼워 보이므로 townhall-letter나 risk-mono를 쓴다. 매일 바뀌는 지표를 추적하는 운영 보고에도 맞지 않는다.

## 2. 디자인 시스템

### 2.1 색 토큰

| 변수 | 값 | 쓰는 곳 |
|---|---|---|
| `--sosaek` | `#F6F2E7` | 모든 장의 바탕(소색), 비어 있는 조각 |
| `--hayan` | `#FDFBF4` | 짙은 조각 위 글자, 솔기의 땀, 결정 번호 바탕 |
| `--mosi` | `#DADAD2` | 연회색 모시 조각, 보통 항목 |
| `--meok` | `#1E2430` | 글자, 축, 합계 선(먹색) |
| `--yeonmeok` | `#565C66` | 출처, 표 머리, 합계 보조 글 |
| `--jjok` | `#24487A` | 쪽빛 조각, 제안사의 몫, 제안하는 시점 |
| `--jjok-mid` | `#44648F` | 쪽빛 조각이 이웃할 때 번갈아 쓰는 중간 쪽빛 |
| `--jjok-yeon` | `#B3C4D6` | 옅은 쪽빛 조각 |
| `--oksaek` | `#8FC1B5` | 옥색 조각 |
| `--chija` | `#E9BC4B` | 치자색 조각 |
| `--honghwa` | `#C2263F` | 결론 조각, 결론을 가리키는 땀과 글자, 결정 기한 |
| `--sol` | `#A9A698` | 표의 행을 나누는 성긴 땀 |

SVG 조각의 색은 `app.js` 부분의 `DYE`에서 고른다. 값은 [바탕, 솔기, 글자] 순서다.

| 이름 | 바탕 | 솔기 | 글자 |
|---|---|---|---|
| `so` | `#FAF7EE` | `#D8D2BF` | `#1E2430` |
| `mosi` | `#DADAD2` | `#B0B1A8` | `#1E2430` |
| `jjok` | `#24487A` | `#163157` | `#FDFBF4` |
| `mid` | `#44648F` | `#35537D` | `#FDFBF4` |
| `yeon` | `#B3C4D6` | `#869EB8` | `#1E2430` |
| `ok` | `#8FC1B5` | `#65A092` | `#1E2430` |
| `okyeon` | `#C6DCD3` | `#9BBFB3` | `#1E2430` |
| `chija` | `#E9BC4B` | `#C4932A` | `#1E2430` |
| `chijayeon` | `#F0DDA6` | `#D2B768` | `#1E2430` |
| `hong` | `#C2263F` | `#8F1529` | `#FDFBF4` |

- 조각 위 글자색은 `ink(dye)`로 받는다. 짙은 조각(`jjok`, `mid`, `hong`)에는 `#FDFBF4`, 나머지에는 먹색이다. 모든 짝이 4.5:1을 넘는다.
- `okyeon`과 `chijayeon`은 표지와 마무리의 조각보에만 쓴다. 차트 조각에는 쓰지 않는다.
- 홍화색은 한 장에 결론 한 곳이다. 결론이 이웃한 두 조각의 합이면 두 조각을 함께 칠할 수 있다(06).
- 같은 항목은 여러 장에서 같은 색을 쓴다. 결론이 된 항목만 그 장에서 홍화색으로 바꾼다.

### 2.2 타이포그래피

| 역할 | 클래스 또는 함수 | 크기(1600×900 기준) |
|---|---|---|
| 표지 제목 | `.pyoji-geul h1` | 850, 5.7cqw(91px), 두 줄 |
| 본문 제목 | `.jemok` | 800, 2.85cqw(45.6px), 줄 간격 1.15, 한 줄 |
| 부제 | `.gyeot` | 700, 1.5cqw(24px), 한 줄 |
| 마무리 제목 | `.yocheong` | 850, 3.9cqw(62px), 두 줄 |
| 조각의 큰 값 | `geul()` | 800, 25~150px. 조각이 클수록 크게 |
| 조각 이름 | `geul()` | 600~700, 16~30px |
| 조각 설명 | `geuls()` | 500, 18~21px |
| 표 | `.jul` | 600, 1.12cqw(18px). 머리 1.1cqw |
| 출처와 문서 이름 | `.kkeut` | 0.9cqw(14.4px), 최소 14px |

- 글꼴은 Pretendard 하나다. 숫자는 `tabular-nums`로 자릿수를 맞춘다. 다른 언어로 만들 때는 §0의 언어 규칙이 앞선다.
- 글자는 14px보다 작게 쓰지 않고, 읽는 글은 16px 이상으로 쓴다. 16px 미만은 출처와 문서 이름뿐이다. 조각이 작아 글자가 들어가지 않으면 줄이지 말고 조각 밖 오른쪽에 적는다.
- SVG는 viewBox 1440×596이 본문 상자와 꼭 맞아서 1 단위가 1600×900 화면의 1px이다. 표지와 마무리는 1600×900이다.

### 2.3 격자

- 무대는 16:9 고정이다. 단위는 `cqw`, `cqh`만 쓰고 `vw`, `vh`는 쓰지 않는다.
- 좌우 여백 5cqw(80px). 머리글 `.meori`는 위 6.4cqh(58px)에서 시작하고 부제는 159px에서 끝난다.
- 본문 `.bopan`은 위 23.3334cqh(210px)에서 아래 10.4444cqh(806px)까지다. 부제와 본문 사이는 51px이고 모든 본문 장이 같다.
- 바닥글 `.kkeut`는 91.6cqh(824px)에 둔다. 왼쪽이 출처, 오른쪽이 문서 이름이다. 오른쪽 아래에는 조작 막대가 뜨므로 중요한 글을 두지 않는다.
- 본문 장에는 `data-hd="title"`, `"sub"`, `"body"`를 단다. 표지와 마무리에는 `data-hd-skip`을 단다.

### 2.4 그림 문법

| 함수 | 하는 일 |
|---|---|
| `hyeop(id)` | 그림판을 준비한다. 조각을 그리기 전에 SVG마다 한 번 부른다 |
| `OL`, `ol(...)` | 굵기가 고르지 않은 모시 올을 캔버스로 한 번 그려 조각 모양으로 오려 깐다. 정해진 씨앗 값이라 언제나 같은 무늬다 |
| `jogak(svg, host, [x, y, w, h], dye, opt)` | 조각 하나. 바탕, 올, 네 변의 짙은 솔기 띠를 그린다. `open`에 적은 변(`t`, `b`, `l`, `r`)은 솔기 대신 옅은 단이 된다 |
| `ttam(host, box, opt)` | 오른쪽과 아래 솔기를 가로지르는 짧고 비스듬한 땀을 9 간격으로 놓는다 |
| `mareum(tree, box)` | 이음 나무를 값에 비례한 네모로 나눈다. 결과는 `{ leaf, box }` 목록이다 |
| `namu(items, w, h)` | 값 목록 `[{ v, dye, … }]`를 큰 순서대로 주면 긴 쪽을 잘라 이음 나무를 만든다 |
| `itda(svg, cells, box, opt)` | 나눈 조각을 이어 한 장으로 그린다. 바깥 둘레는 저절로 단이 된다 |
| `geul`, `geuls` | 글 한 줄, 여러 줄 |
| `hongTtam(host, d, w)` | 홍화색 성긴 땀(길이 10, 간격 6). 줄어든 자리, 옮길 시점, 아직 정하지 않은 자리에만 쓴다 |

- 이음 나무는 `['x', [값, 가지], [값, 가지]]` 꼴이다. `'x'`는 가로로, `'y'`는 세로로 나눈다. 가지는 색 이름, 항목 객체, 다른 나무 가운데 하나다.
- 조각은 언제나 네모이고 서로 맞닿는다. 틈, 둥근 모서리, 그림자, 검은 테두리를 두지 않는다. 조각 사이의 선은 두 천이 겹친 솔기의 짙은 색이다.
- 표지와 마무리의 조각보만 `wrap`으로 부드럽게 휘어진다. 값을 나타내는 조각은 넓이가 정확해야 하므로 휘지 않는다.
- 표지는 뒤쪽에 9도 기울인 조각보를 한 겹 더 두어 옅은 조각에 비쳐 보이게 하고, 빛과 주름은 `soft-light`로 얹는다.
- 올 무늬를 SVG `pattern` 채움으로 바꾸지 않는다. 인쇄 파일이 수백 MB로 커진다.

### 2.5 조작

- 장은 `<section class="slide" data-id="…">`이고 `.active` 하나만 보인다. 첫 장에만 `active`를 단다.
- 화살표 네 방향, Space, PageUp, PageDown, Home, End, 무대 좌우 누르기로 넘긴다. `window.showSlide(i)`를 0부터 센다.
- 움직임 효과는 없다. 인쇄하면 한 장이 한 쪽으로 나온다.
- 차트 숫자는 스크립트 맨 위 `DATA`에만 있다. 제목, 부제, 표지 문장, 출처의 숫자는 HTML에 있다. 과업 기간, 전환일, 최종일, 주당 최대 인력은 `start`와 주차에서 계산한다.

## 3. 레이아웃 카탈로그

| # | `data-id` | 용도 | 그림 | 데이터 |
|---|---|---|---|---|
| 01 | `cover` | 표지 | 화면을 넘치는 조각보가 빛에 비치고, 왼쪽의 넓은 소색 조각에 제목을 둔다. 홍화색은 작은 조각 하나다 | `pyoji()`의 `tree` |
| 02 | `summary` | 제안 요약 | 줄이는 손실, 남는 손실, 일회성 비용을 한 축척으로 이은 비대칭 조각보 | `loss`, `pay` |
| 03 | `problem` | 문제의 비중 | 유형 다섯 개를 본문 전체에 이은 큰 조각보. 가장 큰 조각이 결론이다 | `loss` |
| 04 | `cause` | 원인 | 천 한 장을 수요 전체(100%)로 보고 빗나간 몫을 덧댄 조각의 넓이로 보임. 현재와 제안 시점은 큰 천 두 장, 나머지 시점은 작은 천 한 줄. 오른쪽은 걸리는 날짜를 나눈 세로 띠 | `error`, `errorNow`, `errorGoal`, `lead` |
| 05 | `plants` | 어디부터 시작할지 | 행 3개, 열 4개의 표에 정사각 조각을 놓고. 작은 유형은 `small`과 `etc`로 한 조각에 묶고 넓이로 읽는다. 오른쪽은 행 합계 | `plants`, `loss[].plants` |
| 06 | `scope` | 과업 범위와 분담 | 너비가 과업의 인력, 높이가 두 회사의 몫인 이음 띠. 아래에 제외 범위 | `tasks` |
| 07 | `schedule` | 일정 | 너비가 주, 높이가 주당 인력인 조각을 왼쪽부터 이어 간다. 넓이가 총인력이다 | `tasks`, `start`, `weeks`, `cutover` |
| 08 | `cost` | 비용과 지급 조건 | 길이가 같은 띠 두 줄. 위는 항목, 아래는 지급 시점. 1억 원 미만 항목은 앞 항목에 묶는다 | `tasks`, `rate`, `extras`, `pay` |
| 09 | `effect` | 기대 효과 | 같은 축척의 두 조각보와 줄어든 자리를 두른 홍화색 땀, 오른쪽에 항목별 표 | `loss[].goal`, `saved`, `runCost` |
| 10 | `decision` | 결정 요청 | 화면 전체의 조각보. 제목은 넓은 소색 조각 안에, 결정 세 가지는 아직 잇지 않은 빈 자리 안에 기한, 결정권자, 늦어질 때의 위험과 함께 둔다. 아래 조각에 비용, 줄이는 손실, 회수, 나쁜 경우 | `decisions`, `terms` |

고르는 법은 다음과 같다.

- 전체에서 무엇이 가장 큰지 말할 때는 03이다. 항목은 3~7개가 알맞다. 8개부터는 작은 항목을 "기타"로 합친다.
- 두 기준이 함께 필요하면 06(전체를 나눈 비중) 또는 05(칸마다 다른 크기)다. 칸이 비는 자료에는 05를 쓴다.
- 순서나 시점에 따라 값이 바뀌면 04다. 구간은 4~10개가 알맞다.
- 같은 합계를 두 기준으로 나눌 때는 08이다. 두 줄의 합계와 길이가 같아야 한다.
- 줄거나 늘어난 결과는 09다. 두 조각보의 1단위 넓이가 같아야 한다.
- 이웃한 두 장에 같은 그림을 쓰지 않는다. 장을 빼면 남은 장의 이웃 관계를 다시 본다.
- 6장으로 줄일 때는 01, 02, 03, 07, 08, 10을 남긴다.

## 4. 콘텐츠 규칙

- 흐름은 표지, 요약, 문제, 원인, 시작할 곳, 범위, 일정, 비용, 효과, 결정이다.
- 표지 제목은 명사구다. 표지 부제에 문제의 크기, 줄일 크기, 기간, 비용을 한 문장으로 적는다.
- 본문 제목은 숫자를 담은 한 주장이고 공백을 빼고 40자 이내다. `~함`이나 `~임`, 또는 같은 명사형("큼", "몰림")으로 끝낸다. 두 주장을 쉼표로 잇지 않는다.
- 부제는 무엇을, 어떤 단위로, 언제 기준으로 보여 주는지 적은 명사형이다. 조각 넓이가 무엇인지 여기에 적는다(예: "조각 넓이 = 손실액").
- 본문 문장은 60자 이내이고 `~함`, `~임`으로 끝낸다. 조각 안에는 이름, 값, 단위와 비중, 짧은 설명만 둔다.
- 숫자가 있는 장에는 `출처:`를 단다. 추정이면 누가 언제 추정했는지 적는다.
- 사물에 사람 동사, 은유 주어, 신조어, 느낌표, 과장어, em dash와 en dash를 쓰지 않는다. 조각보와 바느질에 빗댄 표현을 문장에 넣지 않는다. 범례처럼 그림을 읽는 법을 설명할 때만 "조각"과 "땀"을 쓴다.
- 효과는 목표와 추정으로 적고 확정된 성과처럼 쓰지 않는다. 연간 효과와 일회성 비용을 견줄 때는 "연"과 "일회성"을 조각에 적는다.
- 제외 범위, 지급 조건, 검수 기준을 뺀 제안서를 만들지 않는다.
- 마무리는 결정할 일 3개와 기한으로 닫는다. "감사합니다"나 "질문"으로 닫지 않는다.

표본의 숫자 원장은 다음과 같다. 새 덱도 이런 원장을 먼저 만든다.

- 손실 48.0억 원 = 폐기 19.2 + 생산 전환 10.8 + 위약금 8.4 + 긴급 배송 5.4 + 원료 재고 4.2. 공장으로는 이천 21.6, 청주 15.0, 김해 11.4다. 매출 1,200억 원의 4.0%다.
- 목표 22.0억 원 = 8.2 + 5.4 + 3.4 + 2.4 + 2.6. 감소 26.0억 원 = 11.0 + 5.4 + 5.0 + 3.0 + 1.6이다.
- 인력 1,200인일 = 제안사 880 + 고객사 320. 고객사 몫 가운데 연동 90과 교육 80이 53%다.
- 비용 18.0억 원 = 인건비 11.0(880인일 × 125만 원) + 2.6 + 1.8 + 0.9 + 1.7 = 지급 5.4 + 7.2 + 5.4다.
- 누적 순효과는 2027년 2.0 - 18.0 = -16.0, 2028년 -16.0 + 22.0 - 2.4 = +3.6, 2029년 3.6 + 26.0 - 2.4 = +27.2억 원이다. 회수 시점은 2028년 10월이다(16.0 ÷ 19.6 × 12 = 9.8개월).
- 날짜는 제안 1월 14일, 결정 2월 12일과 17일과 19일, 계약 2월 26일, 착수 3월 22일, 전환 10월 4일, 최종 검수 12월 24일이다. 40주 일정의 시작은 월요일, 끝은 금요일이다.

## 5. 보존, 교체, 추가

### 5.1 보존

- 색 변수와 `DYE`, 글꼴, `.sl-frame` 무대, 조작 막대, 장 넘김 스크립트. 다른 언어로 만들 때는 §0의 언어 규칙이 앞선다.
- 그리기 함수(`hyeop`, `ol`, `jogak`, `ttam`, `mareum`, `namu`, `itda`, `hongTtam`)와 넓이 계산.
- 머리글, 본문, 바닥글의 위치. 넓이가 값이라는 원칙과 홍화색 한 곳 원칙.

### 5.2 교체

- 회사 이름, 문서 이름, 제목, 부제, `DATA` 값, 조각 이름과 설명, 출처.
- `DATA.loss`는 큰 순서로 적는다. 03에서는 첫 항목이 홍화색이 된다. 다른 항목이 결론이면 `munje()`의 색 조건을 바꾼다.
- `DATA`에 문장으로 적은 값은 숫자를 바꿀 때 함께 고친다. 회사 이름 `ours`와 `yours`, 줄일 대상 `word`, 회수 시점 `payback`, 02의 `how`와 `rest`, 04의 `leadTitle`, 06의 `scopeNote`와 `excluded`, 07의 `cutoverTitle`과 `holiday`, 08의 `pay[].when`, 10의 `terms`다. 04의 "{0}일 전", "현재 확정 시점", "제안 확정 시점"은 `words`에 있다.
- `small`은 05에서 묶는 기준(억 원), `etc`는 묶은 유형의 이름, `least`는 08에서 앞 항목에 묶는 기준이다. 맨 앞 항목이 기준보다 작으면 다음 항목과 묶는다. 영어 이름의 가장 긴 낱말이 조각에 들어가지 않을 때도 묶는다. 0으로 두면 묶지 않는다. 금액의 규모가 견본(48억 원)보다 작으면 두 값도 같은 비율로 낮춘다. 예: 합계가 5억 원이면 `small`은 0.15, `least`는 0.1이다. 그대로 두면 거의 모든 유형이 `etc` 한 조각으로 묶인다.
- 손실 유형의 색(`dye`)은 03, 05, 09에서 같다. 첫 유형에 `hong`을 주고 다른 유형에는 쓰지 않는다. 05의 가장 큰 조각은 색을 바꾸지 않고 큰 숫자와 진한 땀으로 알린다. 인건비가 0이면 08의 인건비 줄은 나오지 않는다.
- 과업의 `key`는 06, `turn`은 07에서 홍화색이 될 조각이다. 과업 약칭 `short`는 08의 좁은 조각에 들어가므로 5자 안팎으로 쓴다.
- 07의 아랫단에서 윗단 과업과 기간이 겹치는 과업은 주당 인력을 같게 맞춘다. 다르면 두 단 사이에 틈이 생긴다. `start`는 월요일이어야 한다.
- 표지의 조각보는 값이 아니므로 `tree`의 숫자를 자유롭게 바꿔도 된다. 제목 조각은 `{ dye: 'so', title: true }`이고, 왼쪽에서 제목 글자를 모두 덮어야 한다.

### 5.3 추가

- 새 장은 §3의 그림 가운데 이웃과 다른 것을 고르거나 §6의 식으로 그린다.
- 회사 로고는 표지의 `.duet` 자리에 한 번만 둔다. 높이는 40px 이내다.
- 사진, 아이콘, 전통 문양, 한복 그림, 매듭 장식을 더하지 않는다.

### 5.9 장 수, 빠진 자료, 긴 이름
- 사용자가 장 수를 말하면 그 수를 따른다. 3장은 표지, 결론이 되는 그림 한 장, 마무리다. 4~6장은 요약과 근거를 더한다. 17~25장은 네다섯 장마다 표지를 줄인 구분 장을 두고, 본문 구성을 다른 자료로 되풀이하되 이웃한 두 장의 그림은 다르게 한다.
- `DATA`의 항목이나 장을 지워도 나머지 장은 그려진다. `loss`, `tasks`, `pay`는 02와 03, 05~09가 함께 쓰므로 장을 빼도 남긴다. 나눌 값이 0이면 비율 자리에 "자료 없음"을 적고, 음수는 그림에서 0으로 그리되 숫자는 그대로 적는다. 화면 밖으로 나가는 글자는 안쪽으로 옮긴다.
- 그림 안의 말은 `DATA.words`에 있다. 왼쪽은 이름표이므로 두고 오른쪽만 바꾼다. 제목, 부제, 주석, `aria-label`은 HTML에서 고친다. 끝나면 원래 견본의 회사 이름, 날짜, 낱말이 남았는지 검색한다.
- 값이 비어 있으면 0으로 바꾸지 않고 `DATA`에 `null`로 적는다. 화면에는 `자료 없음`이 나온다. 값이 없는 손실 유형은 조각으로 그리지 않고 이름만 적으며, 절감이나 운영비가 빈 해부터는 누적 순효과를 셈하지 않는다. 항목이 지원 범위를 넘으면 숨기지 않고 장을 나눈다.
- 영문 덱이면 `DATA.monthNames`에 달 이름 12개를 적는다. 날짜가 `Mar 22`처럼 나온다.
- `words`의 `{0}`, `{1}`은 값이 들어가는 자리다. 오른쪽 문장을 옮길 때 자리는 남기고 순서만 바꾼다. 예: `'{0}부터 {1}주'`는 `'{1} weeks from {0}'`이다. 조사와 단위도 `words`에 있으므로 오른쪽 값을 모두 옮긴다. 기간은 `'{0}~{1}'`에서 바꾼다. 영어는 `'{0} to {1}'`이다. 연휴가 하루면 `holiday.days`를 1로 적고, 날짜는 하나만 찍힌다. 단위는 숫자가 든 문장째 적혀 있어 앞에도 뒤에도 놓을 수 있다. 예: `'{0}억 원'`은 `'USD {0}M'`, `'{0}~{1}주차'`는 `'Weeks {0}~{1}'`, `'{0}일 전'`은 `'{0} days before'`다.
- 07의 전환일 선은 `cutover`의 주차에서 계산한 날짜에 서고, 이름표만 빈 쪽으로 비킨다. 전환일이 달력의 끝에 있어도 선을 옮기지 않는다.
- 소수 자리와 쉼표는 코드가 맞추므로 `DATA`에는 숫자만 적는다. 조각보다 긴 낱말은 줄을 나누거나 글자를 줄여 맞춘다.
- 한 장에 들어가는 수: 03의 `loss` 5개, 04의 `lead` 5개, 05의 `plants` 3곳, 06과 07의 `tasks` 6개, 10의 `terms` 5개와 `decisions` 4개. `cutover`는 6번, `error`는 13일까지 확인했다. 이 수는 견본과 같은 길이의 글로 잰 값이므로 글이 길면 더 줄인다. 넘으면 비슷한 항목을 묶거나 장을 나눈다.
- 회사 이름이 12자를 넘으면 표지와 `title`에만 전체 이름을 쓰고, 머리글과 꼬리글에는 부서 이름이나 사용자가 쓴 줄임말을 쓴다.

### 5.10 증감, 전후, 일정과 다른 업종
- 줄어드는 자리가 좁으면 09의 글자는 저절로 한 줄로 바뀌거나 제목 옆으로 옮겨 간다. 목표가 현재보다 크면 땀을 그리지 않고 늘어난 금액만 적는다.
- 일정은 07처럼 조각을 왼쪽부터 이어 붙인다. 인력 자료가 없으면 높이를 모두 같게 한다.
- 다른 업종: 손실은 줄이거나 채우려는 것이면 무엇이든 된다. 병원은 대기 시간, 공공기관은 민원 처리 일수, 학교는 중도 탈락 인원, 물류는 반품 건수다. `word`를 바꾸고 단위 "억 원"을 `words`와 부제에서 함께 바꾼다. 사람 수를 셀 때는 `word`를 `퇴사 인원`처럼 적고 `words`의 `{0}억 원`을 `{0}명`으로, `(억 원)`이 든 말을 `(명)`으로 바꾸며, `plants`와 `goal`에는 정수만 넣는다. 일회성 비용은 사람 수와 단위가 달라 02와 09에서 한 넓이로 견줄 수 없다. 이때는 비용도 같은 단위(필요 인원)로 바꿔 적거나, 02의 비용 조각과 09의 누적 순효과를 빼고 08에만 금액을 둔다.
## 6. 확장 규칙

| 형식 | 그리는 식 |
|---|---|
| 가로 막대 | 높이가 같은 조각을 세로로 놓고 너비 = 값 ÷ 최댓값 × 가용 폭. 0에서 시작하고 이름은 왼쪽, 값은 조각 오른쪽 끝에 적는다 |
| 세로 막대 | 04처럼 너비가 같은 조각을 맞붙여 아래를 맞춘다. 높이 = 값 × 배율. 이웃과 맞닿은 부분에만 땀을 놓는다 |
| 선 | 기간이 11개를 넘을 때만 쓴다. 먹색 실선 2.5px로 잇고 마지막 값에만 이름과 값을 적는다. 결론 구간은 `hongTtam`으로 겹쳐 그린다. 계열은 3개 이내다 |
| 비중 | `itda(svg, mareum(namu(items, w, h), box), box)`. 원그래프와 도넛은 쓰지 않는다 |
| 두 기준 비중 | 06처럼 `['x', [합계, ['y', [값, …], [값, …]]], …]` |
| 표 | `.jul` 격자. 행은 성긴 땀(`--sol`)으로 나누고 합계 행만 먹색 실선이다. 행 7개, 열 5개 이내. 숫자는 오른쪽 정렬 |
| 일정 | 07처럼 너비 = 주 수 × (1440 ÷ 총 주 수). 인력 자료가 없으면 높이를 모두 같게 하고 부제에 "너비 = 기간"만 적는다 |
| 전후 비교 | 한 변 = √(합계 × 배율). 두 그림의 배율이 같아야 한다. 늘어나는 이야기면 큰 조각보를 오른쪽에 두고, 이전 크기를 안쪽에 땀으로 표시한다 |
| 음수와 증감 | 넓이로 그릴 수 없으므로 표에 부호를 붙여 적는다 |

- 조각의 너비가 60보다 좁으면 이름을 조각 밖에 적거나 작은 항목을 합친다.
- 차트가 필요 없는 주제는 02와 10의 구성을 쓴다. 문장 상자는 같은 크기 카드로 늘어놓지 않고, 하나의 조각보를 크기가 다른 2~4칸으로 나눠 이어 붙인다.
- 숫자가 거의 없는 주제에서는 날짜, 기간, 개수, 담당 범위처럼 셀 수 있는 것을 찾아 넓이로 쓴다. 그것도 없으면 조각 크기를 글의 양에 맞추고, 부제에 "조각 크기는 값과 관계없음"이라고 적는다. 없는 숫자를 만들어 근거처럼 쓰지 않는다.
- 주제가 제안이 아니어도(예: 연간 계획, 조직 개편) 문제, 원인, 계획, 비용, 결정의 자리에 내용을 옮겨 담는다.

## 7. 작업 절차

1. 브리프에서 결정할 사람, 결정할 일, 기한을 찾는다. 없으면 가안으로 정한다.
2. 숫자 원장을 만든다. 합계, 비율, 증감, 날짜와 요일이 장마다 맞는지 먼저 검산한다.
3. 장마다 결론 한 문장을 쓰고 §3에서 그림을 고른다.
4. `DATA`를 채우고 문장으로 적은 값(§5.2)을 함께 고친다.
5. 제목, 부제, 조각 안 문장, 출처를 쓴다.
6. 홍화색이 결론 한 곳인지, 조각 글자가 솔기에 닿지 않는지 본다.
7. §9 점검표로 확인하고 낸다.

## 8. 자주 하는 실수

- 조각 크기를 보기 좋게 조정하기. 넓이는 `mareum`이 계산한 값만 쓴다.
- 조각 사이를 띄우거나 검은 선을 긋기. 추상화처럼 보이고 이어 붙인 천의 느낌이 사라진다.
- 같은 크기 카드 세 개를 나란히 놓기. 크기가 같으면 조각보가 아니다.
- 홍화색을 제목, 표, 조각에 한꺼번에 쓰기. 결론 한 곳만 남긴다.
- 옅은 조각에 흰 글자를 쓰거나 짙은 조각에 먹색 글자를 쓰기. `ink(dye)`를 쓴다.
- 두 조각보의 배율을 다르게 그리기. 전후 비교가 거짓이 된다.
- 값을 바꾸고 제목의 숫자를 그대로 두기.
- 표지처럼 차트 조각을 휘게 만들기. 넓이가 틀어진다.
- 바느질에 빗댄 제목 쓰기. 글은 보고서 문장이다.

## 9. 출력 계약과 점검표

- HTML 요청에는 완성된 단일 HTML 파일 하나를 낸다. 외부 요청은 Pretendard CDN뿐이다. "나머지는 동일" 같은 생략을 하지 않는다. 다른 언어로 만들 때는 §0의 언어 규칙이 앞선다.
- 길이가 부족하면 장 수나 문장을 줄여서라도 닫는 태그까지 완성한다. 조작 막대와 무대 블록은 줄이지 않는다.
- 사용자에게 보내는 답변은 높임말로, 결과와 가안 항목만 짧게 적는다.

점검표

1. `.slide` 가운데 첫 장만 `active`이고 `window.showSlide`가 있는가.
2. CSS에 `vw`, `vh`가 없는가(공통 무대 블록은 예외).
3. 조각 넓이의 비율이 값의 비율과 같은가. 합계가 장마다 같은가.
4. 홍화색이 장마다 결론 한 곳인가.
5. 본문 제목이 한 줄이고 40자 이내이며 숫자를 담았는가.
6. 부제에 단위, 기준 시점, 넓이의 뜻이 있는가.
7. 제목, 부제, 본문 시작선이 모든 본문 장에서 같은가.
8. 본문 글자 16px, 출처 14px 이상이고 솔기나 다른 글자와 겹치지 않는가.
9. 이웃한 장의 그림이 서로 다른가.
10. 숫자가 있는 장에 `출처:`가 있는가.
11. 날짜와 요일, 기간의 주 수가 맞는가.
12. 제외 범위, 지급 조건, 결정 기한이 있는가.
13. em dash, en dash, 느낌표, 과장어, 슬라이드 안 쪽 번호가 없는가.
14. 실존 회사나 실명을 허락 없이 쓰지 않았는가.
15. 인쇄 미리보기에서 한 장이 한 쪽으로 나오고 바탕색이 남는가.

## 10. PPTX 출력 모드

- `python-pptx`로 13.333in × 7.5in 문서를 만든다. 슬라이드를 통째로 이미지로 넣지 않는다.
- 색은 §2.1의 값을 그대로 쓴다. 바탕 `F6F2E7`, 글자 `1E2430`, 결론 `C2263F`다. 글꼴은 Latin과 East Asian 모두 `Pretendard`로 지정한다.
- 크기 환산은 1600px = 13.333in, 1px = 0.6pt다. 제목 27pt, 부제 14.5pt, 본문 11pt 이상, 출처 8.5pt다.
- 조각은 외곽선이 없는 사각형으로 그리고 위치와 크기를 `mareum`과 같은 식으로 계산한다. 조각마다 이름과 값을 도형 안 글로 넣는다.
- 솔기는 두 조각의 경계에 놓는 0.06in 사각형(솔기 색)과, 그 위의 0.75pt 파선(`FDFBF4`)으로 만든다. 올 무늬는 생략한다. 무늬를 그림 파일로 덮으면 편집이 어렵다.

| 장 | PPTX 구현 |
|---|---|
| 01 | 네모 조각 약 30개와 솔기. 휘지 않은 네모로 그리고 주름은 생략한다 |
| 02, 03 | 넓이를 계산한 사각형과 글 상자 |
| 04 | 정사각형 두 장과 덧댄 정사각형(한 변 = 비율의 제곱근), 작은 정사각형 한 줄, 사각형 세로 띠 |
| 05 | 기본 표(이름, 다섯 유형, 합계) 위에 정사각형을 놓고 값은 표의 글로 남긴다 |
| 06 | 넓이를 계산한 사각형. 편집용 차트가 필요하면 100% 누적 막대를 덧붙인다 |
| 07 | 사각형과 월 눈금선. 날짜는 글 상자 |
| 08 | 기본 누적 가로 막대 차트 두 개. 합계 축을 같게 고정한다 |
| 09 | 사각형으로 그린 두 조각보, 홍화색 파선, 기본 표 |
| 10 | 네모 조각과 비어 있는 자리 세 곳, 자리마다 텍스트 상자, 아래에 4칸 표 |

- 막대, 선, 표는 PPT 기본 차트와 표로 만들어 사용자가 값을 고칠 수 있게 한다. 넓이로 읽는 그림은 기본 차트로 정확히 그릴 수 없으므로 사각형으로 만들고, 발표자 노트에 원본 값을 적는다.
- 파일 이름은 `jogakbo-<주제>.pptx`다.

### 다른 언어로 쓸 때

그림 안의 말은 코드 곳곳이 아니라 다음 자리에 모여 있다. `DATA.words`, `DATA.monthNames`, `word`, `etc`, `payback`, `leadTitle`. 왼쪽 이름표는 두고 오른쪽 값만 옮긴다.

1. `<html lang="ko">`를 `en`이나 `ja`로, 숫자 서식의 `'ko-KR'`을 `'en-US'`나 `'ja-JP'`로 바꾼다.
2. 위의 자리와 `DATA`의 이름, 설명 글, HTML의 제목과 부제, 표, 출처, `aria-label`을 모두 옮긴다. 한글이 남았는지 `[가-힣]`으로 찾되 `mal('…')` 안의 이름표와 주석은 그대로 둔다.
3. `개`, `명`, `부터`처럼 조사나 단위만 든 값은 영어에서 빈 글자나 ` people`처럼 앞에 빈칸을 넣은 말로 바꾼다. 영어는 어순이 다르므로 이어 붙인 문장을 화면에서 소리 내어 읽어 본다. 값과 단위 사이의 빈칸은 단위 글 안에 넣는다(말 표의 `', '`, `%p`도 여기서 바꾼다). 숫자 앞에 오는 통화 기호는 단위 자리에 `$|`나 `$|M`처럼 세로줄을 붙여 적는다. 그러면 4.8은 `$4.8M`, 음수는 부호 뒤에 붙어 찍힌다.
4. 영어는 글이 한국어보다 1.3배 안팎으로 길다. 제목은 60자 안으로 줄이고(더 길면 한 줄에 들어갈 만큼 글자가 작아진다), 표지 제목은 한 줄에 15자 안팎으로 끊어 그림에 닿지 않게 하고, 그림 이름표는 두세 낱말로 쓴다. 일본어와 영어의 글꼴과 줄바꿈은 공용 코드가 `lang`을 보고 정하므로 고치지 않는다. 일본어는 제목을 30자 안으로 쓴다. 그림 안에서 글이 서로 닿으면 `bikida()`가 뒤 글을 밀거나 14px까지 줄인다. 그래도 닿거나 글이 눈에 띄게 작으면 글을 줄인다.
5. 문장 끝은 한국어의 `~함` 대신 영어는 현재형 짧은 문장, 일본어는 체언으로 맺는다. 금액은 `억 원`을 그대로 옮기지 말고 `KRW 4.8B`, `48億ウォン`처럼 단위를 바꿔 숫자까지 고친다.

## 11. 우선순위

1. 사실과 숫자의 정확성. 사용자가 준 값은 바꾸지 않는다.
2. 사용자가 명시한 디자인 변경. 요청한 부분만 바꾸고 나머지는 지킨다.
3. 넓이와 값의 일치.
4. 읽기 쉬움(대비, 글자 크기, 겹침 없음).
5. 이 문서의 색, 솔기, 격자.

규칙끼리 부딪치면 위에 있는 것을 따른다.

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
<title>사업 범위와 비용 제안</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css">
<style>
:root { --sosaek: #F6F2E7; --hayan: #FDFBF4; --mosi: #DADAD2; --meok: #1E2430; --yeonmeok: #565C66; --jjok: #24487A; --jjok-mid: #44648F; --jjok-yeon: #B3C4D6; --oksaek: #8FC1B5; --chija: #E9BC4B; --honghwa: #C2263F; --sol: #A9A698; --geul: 'Pretendard Variable', Pretendard, SL Malgun, -apple-system, system-ui, sans-serif; }
html, body, .sl-frame, .sl-frame * { margin: 0; padding: 0; box-sizing: border-box; }
body { background: var(--sosaek); color: var(--meok); font-family: var(--geul); font-variant-numeric: tabular-nums; word-break: keep-all; overflow: hidden; }
.slide { position: absolute; inset: 0; opacity: 0; visibility: hidden; overflow: hidden; background: var(--sosaek); }
.slide.active { opacity: 1; visibility: visible; }
.meori { position: absolute; left: 5cqw; right: 5cqw; top: 6.4cqh; }
.jemok { font-size: var(--fit, 2.85cqw); line-height: 1.15; font-weight: 800; letter-spacing: -0.03em; white-space: nowrap; }
.gyeot { margin-top: 1.1cqw; font-size: 1.5cqw; line-height: 1.3; font-weight: 700; letter-spacing: -0.015em; white-space: nowrap; }
.bopan { position: absolute; left: 5cqw; right: 5cqw; top: 23.3334cqh; bottom: 10.4444cqh; }
.bo { display: block; width: 100%; height: 100%; overflow: visible; }
.bo text { font-family: var(--geul); font-variant-numeric: tabular-nums; }
.kkeut { position: absolute; left: 5cqw; right: 5cqw; top: 91.6cqh; display: flex; justify-content: space-between; gap: 3cqw; font-size: max(14px, 0.9cqw); line-height: 1.5; color: var(--yeonmeok); }
.kkeut b { font-weight: 600; flex: none; }
.pyoji .bo, .maejeum .bo { position: absolute; inset: 0; }
.pyoji-geul { position: absolute; left: 5cqw; top: 38.6cqh; width: 52cqw; }
.pyoji-geul .duet { font-size: 1.3cqw; font-weight: 700; }
.pyoji-geul h1 { margin-top: 1.5cqw; font-size: 5.7cqw; line-height: 1.1; font-weight: 850; letter-spacing: -0.045em; }
.pyoji-geul .han-jul { margin-top: 1.9cqw; font-size: 1.62cqw; line-height: 1.5; font-weight: 600; letter-spacing: -0.015em; }
.pyoji-geul .nal { margin-top: 1.5cqw; font-size: 1.125cqw; font-weight: 500; color: var(--yeonmeok); }
.nunkum { position: absolute; right: 0; top: 0; width: 25.6cqw; }
.jul { display: grid; align-items: center; border-bottom: 0.1cqw dashed var(--sol); }
.nunkum .jul { grid-template-columns: 1fr var(--jari, 3.9cqw) var(--jari, 3.9cqw) calc(var(--jari, 3.9cqw) + 0.5cqw); height: 4.05cqw; font-size: 1.12cqw; font-weight: 600; }
.nunkum .jul > :not(:first-child) { text-align: right; }
.nunkum .jul.wi { height: 2.6cqw; font-size: 1.1cqw; color: var(--yeonmeok); }
.nunkum .jul.hap { font-weight: 800; border-bottom-style: solid; border-color: var(--meok); }
.nunkum .jul.hap > :last-child { color: var(--honghwa); }
.nujeok { margin-top: 1.25cqw; font-size: 1.125cqw; line-height: 1.6; font-weight: 500; }
.nujeok strong { display: block; font-size: 1.2cqw; font-weight: 800; }
.yocheong { position: absolute; left: 5cqw; top: 8.6cqh; font-size: var(--fit, 3.9cqw); line-height: 1.2; font-weight: 850; letter-spacing: -0.04em; white-space: nowrap; }
.maejeum-chul { position: absolute; left: 5cqw; top: 95.2cqh; font-size: 0.9cqw; line-height: 1.4; color: var(--meok); }
@media print { .slide { position: relative; inset: auto; width: 1600px; height: 900px; opacity: 1; visibility: visible; container-type: size; break-after: page; break-inside: avoid; } .slide:last-of-type { break-after: auto; } }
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
<section class="slide pyoji active" data-id="cover" data-hd-skip>
  <svg class="bo" id="bo-cover" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true"></svg>
  <div class="pyoji-geul">
    <p class="duet">윤슬찬식품 귀중</p>
    <h1>생산계획 통합<br>사업 제안서</h1>
    <p class="han-jul">연 손실 48억 원 가운데 26억 원을 줄이는<br>40주 과업과 비용 18억 원을 제안함</p>
    <p class="nal">세올파트너스, 2027년 1월 14일 목요일</p>
  </div>
</section>

<section class="slide" data-id="summary">
  <header class="meori"><h2 class="jemok" data-hd="title">연 손실 48억 원 가운데 26억 원을 줄이는 사업을 제안함</h2><p class="gyeot" data-hd="sub">연간 손실과 일회성 비용의 크기 비교(억 원, 조각 넓이 = 금액, 효과는 2029년 기준)</p></header>
  <div class="bopan" data-hd="body"><svg class="bo" id="bo-summary" viewBox="0 0 1440 596" role="img" aria-label="줄이는 손실 26억 원, 남는 손실 22억 원, 일회성 비용 18억 원을 넓이로 비교한 그림"></svg></div>
  <footer class="kkeut"><span>출처: 윤슬찬식품 손실 원장(2025년 12월~2026년 11월), 세올파트너스 현황 진단(2026년 10월 5일~11월 27일)과 견적(2027년 1월)</span><b>생산계획 통합 사업 제안서</b></footer>
</section>

<section class="slide" data-id="problem">
  <header class="meori"><h2 class="jemok" data-hd="title">유통기한 경과 폐기가 연 손실 48억 원의 40%로 가장 큼</h2><p class="gyeot" data-hd="sub">유형별 연간 손실액과 비중(억 원, 조각 넓이 = 손실액, 2025년 12월~2026년 11월)</p></header>
  <div class="bopan" data-hd="body"><svg class="bo" id="bo-problem" viewBox="0 0 1440 596" role="img" aria-label="손실 유형 다섯 가지의 금액을 조각 넓이로 나타낸 그림"></svg></div>
  <footer class="kkeut"><span>출처: 윤슬찬식품 손실 원장(3개 공장, 412개 품목). 손실 48억 원은 같은 기간 매출 1,200억 원의 4.0%임. 비중의 합은 반올림 때문에 100%와 다를 수 있음</span><b>생산계획 통합 사업 제안서</b></footer>
</section>

<section class="slide" data-id="cause">
  <header class="meori"><h2 class="jemok" data-hd="title">납품 5일 전에 확정해 예측이 27% 빗나가고, 2일 전이면 12%에 그침</h2><p class="gyeot" data-hd="sub">생산 확정 시점별 수요 예측 오차율(%, 412개 품목 가중 평균, 2026년 10~11월 8주)</p></header>
  <div class="bopan" data-hd="body"><svg class="bo" id="bo-cause" viewBox="0 0 1440 596" role="img" aria-label="납품 7일 전 31%에서 1일 전 6%까지 줄어드는 예측 오차율과 5일의 구성"></svg></div>
  <footer class="kkeut"><span>출처: 세올파트너스 현황 진단(2026년 10월 5일~11월 27일, 매장 1,860곳 주문 기록과 공장 계획표 9종 대조)</span><b>생산계획 통합 사업 제안서</b></footer>
</section>

<section class="slide" data-id="plants">
  <header class="meori"><h2 class="jemok" data-hd="title">이천 공장 폐기 손실이 10.6억 원으로 전 공장에서 가장 큼</h2><p class="gyeot" data-hd="sub">공장별, 유형별 연간 손실액(억 원, 조각 넓이 = 손실액, 2025년 12월~2026년 11월)</p></header>
  <div class="bopan" data-hd="body"><svg class="bo" id="bo-plants" viewBox="0 0 1440 596" role="img" aria-label="3개 공장과 손실 유형별 금액을 정사각 조각 넓이로 나타낸 표"></svg></div>
  <footer class="kkeut"><span>주: 한 공장에서 1억 5,000만 원에 못 미치는 두 유형은 한 조각으로 묶음. 출처: 윤슬찬식품 손실 원장(3개 공장, 412개 품목)</span><b>생산계획 통합 사업 제안서</b></footer>
</section>

<section class="slide" data-id="scope">
  <header class="meori"><h2 class="jemok" data-hd="title">윤슬찬식품이 투입할 320인일의 53%가 연동과 교육에 몰림</h2><p class="gyeot" data-hd="sub">과업별, 회사별 투입 인력(인일, 조각 넓이 = 투입 인력, 합계 1,200인일)</p></header>
  <div class="bopan" data-hd="body"><svg class="bo" id="bo-scope" viewBox="0 0 1440 596" role="img" aria-label="여섯 과업의 투입 인력을 너비로, 두 회사의 분담을 높이로 나타낸 그림"></svg></div>
  <footer class="kkeut"><span>출처: 세올파트너스 투입 계획(2027년 1월). 1인일은 한 사람이 하루 일하는 양임</span><b>생산계획 통합 사업 제안서</b></footer>
</section>

<section class="slide" data-id="schedule">
  <header class="meori"><h2 class="jemok" data-hd="title">3개 공장 전환을 추석 이후인 10월 4일부터 8주간 진행함</h2><p class="gyeot" data-hd="sub">과업별 기간과 주당 투입 인력(너비 = 주, 높이 = 주당 인일, 2027년 3월 22일~12월 24일)</p></header>
  <div class="bopan" data-hd="body"><svg class="bo" id="bo-schedule" viewBox="0 0 1440 596" role="img" aria-label="40주 동안 여섯 과업이 이어지는 순서와 주당 투입 인력"></svg></div>
  <footer class="kkeut"><span>출처: 세올파트너스 투입 계획(2027년 1월). 추석 연휴는 2027년 9월 14~16일임</span><b>생산계획 통합 사업 제안서</b></footer>
</section>

<section class="slide" data-id="cost">
  <header class="meori"><h2 class="jemok" data-hd="title">비용 18억 원의 30%를 최종 검수가 끝난 뒤에 지급함</h2><p class="gyeot" data-hd="sub">비용 항목과 지급 시점별 금액(억 원, 조각 넓이 = 금액, 부가세 별도, 2027년 1월 견적)</p></header>
  <div class="bopan" data-hd="body"><svg class="bo" id="bo-cost" viewBox="0 0 1440 596" role="img" aria-label="비용 18억 원의 항목 구성과 세 번의 지급 금액을 같은 길이 띠로 나타낸 그림"></svg></div>
  <footer class="kkeut"><span>출처: 세올파트너스 견적(2027년 1월). 인건비는 880인일에 1인일 단가 125만 원을 곱함. 1억 원 미만 항목은 앞 항목에 묶음</span><b>생산계획 통합 사업 제안서</b></footer>
</section>

<section class="slide" data-id="effect">
  <header class="meori"><h2 class="jemok" data-hd="title">2029년까지 연 손실을 48억 원에서 22억 원으로 줄이고자 함</h2><p class="gyeot" data-hd="sub">유형별 연간 손실의 현재와 목표(억 원, 조각 넓이 = 손실액, 현재는 2026년 11월까지 12개월)</p></header>
  <div class="bopan" data-hd="body"><svg class="bo" id="bo-effect" viewBox="0 0 1440 596" role="img" aria-label="현재 손실 48억 원과 목표 22억 원을 같은 축척의 두 조각보로 비교한 그림"></svg>
    <div class="nunkum" id="effect-table"></div></div>
  <footer class="kkeut"><span>출처: 윤슬찬식품 손실 원장, 세올파트너스 추정(2027년 1월). 누적 순효과는 절감액에서 비용 18억 원과 2028년부터 드는 연 운영비 2.4억 원을 뺀 값임</span><b>생산계획 통합 사업 제안서</b></footer>
</section>

<section class="slide maejeum" data-id="decision" data-hd-skip>
  <svg class="bo" id="bo-decision" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" role="img" aria-label="조각보에 아직 잇지 않은 세 자리와 그 안에 적은 결정 세 가지"></svg>
  <h2 class="yocheong">2월 19일까지 비용 18억 원과<br>착수 조건 3가지의 승인을 요청함</h2>
  <p class="maejeum-chul">출처: 세올파트너스 투입 계획과 견적(2027년 1월). 계약 예정일은 2027년 2월 26일임</p>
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
/* 숫자는 모두 여기에만 둔다. 단위는 각 줄 끝에 적었다. 조각 넓이는 이 값에서 계산한다. */
const DATA = {
  ours: '세올파트너스', yours: '윤슬찬식품', // 제안사와 고객사
  word: '손실', payback: '2028년 10월', // 줄일 대상을 부르는 말, 비용 회수 예상 시점
  how: ['생산 확정을 납품 5일 전에서 2일 전으로 늦춤', '세 공장의 계획표 9종을 하나로 합침', '원료 발주 단위를 2일분으로 줄임'], // 줄이는 방법
  rest: ['납품 2일 전에도 예측 오차 12%가 남음', '설비 고장과 원료 불량은 이번 범위가 아님'], // 남는 이유
  loss: [ // 유형별 연간 손실(억 원). plants는 이천, 청주, 김해 순서, goal은 2029년 목표
    { name: '유통기한 경과 폐기', short: '폐기', plants: [10.6, 5.2, 3.4], goal: 8.2, dye: 'hong', why: '수요보다 많이 만들어 기한을 넘긴 완제품' },
    { name: '긴급 생산 전환', short: '생산 전환', plants: [5.4, 3.3, 2.1], goal: 5.4, dye: 'chija', why: '당일 품목 변경에 따른\n라인 정지' },
    { name: '결품 위약금', short: '결품 위약금', plants: [2.6, 4.1, 1.7], goal: 3.4, dye: 'ok', why: '납품 수량 미달 배상' },
    { name: '긴급 배송', short: '긴급 배송', plants: [1.3, 1.1, 3.0], goal: 2.4, dye: 'yeon', why: '정기 배차 외 추가 운임' },
    { name: '원료 과다 재고', short: '원료 재고', plants: [1.7, 1.3, 1.2], goal: 2.6, dye: 'mosi', why: '보관료와 원료 폐기' }
  ],
  plants: ['이천 공장', '청주 공장', '김해 공장'],
  error: [31, 30, 27, 23, 18, 12, 6], // 납품 7일 전부터 1일 전까지 예측 오차율(%)
  errorNow: 2, errorGoal: 5,
  leadTitle: '납품 5일 전에 확정하는 이유',
  lead: [ // 납품 5일 전 확정의 구성(일)
    { name: '공장별 계획 취합', days: 2, dye: 'chija', note: ['계획표 9종을 손으로 합침', '통합 계획으로 없앰'] },
    { name: '원료 발주 마감', days: 1, dye: 'ok', note: ['발주 단위를 5일분에서', '2일분으로 바꿔 없앰'] },
    { name: '생산과 포장', days: 2, dye: 'jjok', note: ['공정에 꼭 필요한 시간이라 유지함'] }
  ],
  tasks: [ // 과업(인일). ours 세올파트너스, yours 윤슬찬식품, from과 to는 주차, tier는 아래에서부터 쌓는 단, key는 범위 장의 결론, turn은 일정 장의 결론
    { name: ['현황', '진단'], full: '현황 진단', short: '진단', ours: 80, yours: 40, from: 1, to: 3, tier: 0, dye: 'mosi', what: ['손실 기준', '확정'] },
    { name: ['수요 예측 모형'], full: '수요 예측 모형', short: '예측 모형', ours: 220, yours: 40, from: 4, to: 16, tier: 0, dye: 'chija', what: ['품목 412개의 일 단위 예측', '행사와 명절 수요 반영'] },
    { name: ['통합 생산계획 엔진'], full: '통합 생산계획 엔진', short: '계획 엔진', ours: 290, yours: 50, from: 8, to: 24, tier: 1, dye: 'jjok', what: ['세 공장 생산량과 순서를 매일 배정', '원료 발주량 자동 계산'] },
    { name: ['공장 시스템 연동'], full: '공장 시스템 연동', short: '시스템 연동', ours: 150, yours: 90, from: 17, to: 28, tier: 0, dye: 'ok', key: true, what: ['계획표 9종 대체', '생산 실적 자동 수집'] },
    { name: ['현장 교육과', '전환'], full: '현장 교육과 전환', short: '교육', ours: 80, yours: 80, from: 29, to: 36, tier: 0, dye: 'yeon', key: true, turn: true, what: ['공장별 2주', '병행 운영'] },
    { name: ['운영', '안정화'], full: '운영 안정화', short: '안정화', ours: 60, yours: 20, from: 37, to: 40, tier: 0, dye: 'mosi', what: ['예측', '재보정'] }
  ],
  start: '2027-03-22', weeks: 40,
  scopeNote: '연동 90인일과 교육 80인일은 공장 담당자가 직접 참여해야 하는 일임', excluded: '생산 설비 교체, 회계 시스템 교체, 매장 판매 단말 변경',
  cutoverTitle: '공장별 전환 시작일', cutover: [['이천 공장', 29], ['청주 공장', 32], ['김해 공장', 34]], // 이름과 시작 주차. 날짜는 start에서 계산한다
  holiday: { name: '추석 연휴', from: '2027-09-14', days: 3 }, // 일정과 겹치는 연휴가 없으면 null
  finish: '최종 검수',
  rate: 0.0125, // 1인일 단가(억 원)
  extras: [['시스템 구독', 2.6, 'chija'], ['연동 장비', 1.8, 'ok'], ['교재비', 0.9, 'mosi'], ['예비비', 1.7, 'yeon']], // 억 원
  pay: [ // 지급(억 원)
    { name: '계약금', v: 5.4, when: '2월 26일 계약', dye: 'mosi', note: ['계약 체결과 함께 지급함', '전담 인력 명단을 함께 확정함'] },
    { name: '중도금', v: 7.2, when: '9월 3일 엔진 검수', dye: 'chija', note: ['통합 생산계획 엔진 검수를 통과한 뒤 지급함', '예측 오차율 12% 이하를 검수 기준으로 둠'] },
    { name: '잔금', v: 5.4, when: '12월 24일 최종 검수', dye: 'hong', note: ['3개 공장이 모두 전환된 뒤 지급함', '예비비는 쓴 만큼만 청구함'] }
  ],
  small: 1.5, etc: '배송과 재고', least: 1, // 공장 표에서 이 금액(억 원)에 못 미치는 유형을 묶고 부르는 이름, 비용 띠에서 앞 항목에 묶는 기준
  terms: [['비용', '18억 원'], ['줄이는 연 손실', '26억 원'], ['회수 예상', '2028년 10월'], ['절감액이 절반이면', '2029년 10월 회수']], // 끝 장 아래 네 칸
  saved: [2.0, 22.0, 26.0], runCost: [0, 2.4, 2.4], firstYear: 2027, // 연도별 절감액과 운영비(억 원)
  decisions: [
    ['이천 공장 첫 적용 승인', '전환 시기가 다음 설 성수기와 겹칠 수 있음', '생산본부장', '2월 12일'],
    ['공장별 전담 인력 320인일 배정', '시스템 연동과 교육 일정이 늦어질 수 있음', '인사본부장', '2월 17일'],
    ['비용 18억 원과 지급 조건 확정', '2월 26일 계약과 3월 22일 착수가 미뤄짐', '재무본부장', '2월 19일']
  ],
  monthNames: null, // 영문 덱이면 달 이름 12개. 예: ['Jan', 'Feb', …]. 날짜가 Mar 22처럼 나온다
  /* 그림 안에 찍히는 말. 왼쪽은 이름표이므로 두고, 오른쪽만 주제에 맞게 바꾼다. {0}, {1}은 값이 들어갈 자리다. */
  words: {
    '월': '월', '일': '일', '억 원': '억 원', '현재': '현재', '줄이는 방법': '줄이는 방법', '남는 이유': '남는 이유', '일회성 비용': '일회성 비용', '과업': '과업',
    '기간': '기간', '첫 적용': '첫 적용', '회수 시점': '회수 시점', '이 가운데 {0}가 {1}에서 발생함': '이 가운데 {0}가 {1}에서 발생함', '{0}부터 {1}주': '{0}부터 {1}주', '{0}까지': '{0}까지', '와 ': '와 ', '현재 확정 시점': '현재 확정 시점',
    '제안 확정 시점': '제안 확정 시점', '합계(억 원)': '합계(억 원)', '공장 합계': '공장 합계', '없음': '없음', ', ': ', ', '%p': '%p', '자료 없음': '자료 없음', '이번 제안에 넣지 않은 일': '이번 제안에 넣지 않은 일',
    '무엇에 쓰는가': '무엇에 쓰는가', '언제 지급하는가': '언제 지급하는가',
    '목표': '목표', '감소': '감소', '두 조각보는 같은 축척이며, 빨간 땀이 두른 자리가 줄어드는 금액을 나타냄': '두 조각보는 같은 축척이며, 빨간 땀이 두른 자리가 줄어드는 금액을 나타냄', 
    '합계': '합계', '주당 최대 투입': '주당 최대 투입', '누적 순효과(억 원)': '누적 순효과(억 원)', '비용 회수 예상 시점은 {0}임': '비용 회수 예상 시점은 {0}임', '늦어지면': '늦어지면',
    '공장별 비중': '공장별 비중', '비율': '비율',
    /* 값이 문장 가운데 들어가는 말. 단위와 통화의 자리는 {0}의 앞뒤로 옮긴다. 예: '{0}억 원': 'USD {0}M', '{0}~{1}주차': 'weeks {0}~{1}' */
    '천 한 장 = 수요 100%': '천 한 장 = 수요 100%', '색 조각 = 빗나간 몫': '색 조각 = 빗나간 몫', '다른 날에 확정할 때': '다른 날에 확정할 때', '증가': '증가',
    '{0}억 원': '{0}억 원', '{0}인일': '{0}인일', '{0}주': '{0}주', '{0}일': '{0}일', '{0}년': '{0}년', '{0}개, {1}': '{0}개, {1}', '{0}일 전': '{0}일 전', '{0}주차': '{0}주차', '{0}~{1}주차': '{0}~{1}주차', '{0}~{1}': '{0}~{1}',
    '줄이는 연 {0}': '줄이는 연 {0}', '남는 연 {0}': '남는 연 {0}', '현재 {0} {1}의 {2}': '현재 {0} {1}의 {2}', '현재 {0}': '현재 {0}', '목표 {0}': '목표 {0}', '전체의 {0}': '전체의 {0}', '{0} {1} 시작': '{0} {1} 시작', '주당 최대 투입 {0}({1}명), {2}': '주당 최대 투입 {0}({1}명), {2}',
    '인건비 {0}, 전체의 {1}': '인건비 {0}, 전체의 {1}', '그 밖의 비용 {0}': '그 밖의 비용 {0}', '줄어드는 {0}': '줄어드는 {0}', '{0} 늘어남': '{0} 늘어남', '{0} 감소': '{0} 감소', '{0} 유형': '{0} 유형'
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
const mun = (k, ...v) => mal(k).replace(/\{(\d)\}/g, (_, i) => v[i] ?? '');
/* 장마다 따로 그린다. 값을 지웠거나 화면에서 뺀 장은 건너뛰고 나머지는 그대로 그린다. */
const scene = fn => { DASI.push(fn); try { fn(); } catch (err) { console.info('건너뛴 그림:', fn.name, err.message); } };
/* 물들인 천: 바탕색, 솔기(천이 두 겹이라 짙은 색), 위에 얹는 글자색 */
const DYE = {
  so: ['#FAF7EE', '#D8D2BF', '#1E2430'], mosi: ['#DADAD2', '#B0B1A8', '#1E2430'], jjok: ['#24487A', '#163157', '#FDFBF4'], mid: ['#44648F', '#35537D', '#FDFBF4'], yeon: ['#B3C4D6', '#869EB8', '#1E2430'],
  ok: ['#8FC1B5', '#65A092', '#1E2430'], okyeon: ['#C6DCD3', '#9BBFB3', '#1E2430'], chija: ['#E9BC4B', '#C4932A', '#1E2430'], chijayeon: ['#F0DDA6', '#D2B768', '#1E2430'], hong: ['#C2263F', '#8F1529', '#FDFBF4']
};
const MEOK = '#1E2430', YEONMEOK = '#565C66', HONG = '#C2263F';
const NS = 'http://www.w3.org/2000/svg', $ = id => document.getElementById(id);
const sum = a => a.reduce((p, c) => p + c, 0);
/* 소수 자리: 금액이 모두 정수면 소수점을 붙이지 않고, 하나라도 소수면 한 자리로 맞춘다. 천 단위에는 쉼표를 넣는다. */
const JARI = [...(DATA.loss || []).flatMap(l => [...l.plants, l.goal]), ...(DATA.pay || []).map(p => p.v), ...(DATA.extras || []).map(e => e[1]), ...(DATA.saved || []), ...(DATA.runCost || []), sum((DATA.tasks || []).map(t => t.ours * DATA.rate))].some(v => v != null && Math.abs(v - Math.round(v)) > 1e-6) ? 1 : 0;
const su = (v, d = 0) => v.toLocaleString('ko-KR', { minimumFractionDigits: d, maximumFractionDigits: d }).replace(/^-0(\.0)?$/, '0$1');
const won = v => v == null ? mal('자료 없음') : su(v, JARI);
/* 그림에는 0보다 큰 값만 쓰고, 나눌 값이 0이면 자료 없음으로 적는다. */
const plus = v => v > 0 ? v : 0, peakOf = a => Math.max(0, ...a) || 1, within = (v, a, b) => Math.min(b, Math.max(a, Math.round(v) || 0));
const biyul = (a, b, d = 0) => b ? (a / b * 100).toFixed(d) + '%' : mal('자료 없음');
/* 큰 글자의 금액: 정수면 정수로, 아니면 소수 한 자리로 적는다 */
const eok = v => Math.abs(v - Math.round(v)) < 0.05 ? su(Math.round(v)) : su(v, 1);
/* 금액과 인력은 words의 문장에 넣는다. 통화가 앞에 붙는 말도 같은 자리에서 바뀐다 */
const don = t => mun('{0}억 원', t), inil = v => mun('{0}인일', su(v));
/* 착수일에서 n일 뒤의 날짜 */
const ilja = n => new Date(Date.parse(DATA.start + 'T00:00:00Z') + n * 864e5), dal = d => DATA.monthNames ? DATA.monthNames[d.getUTCMonth()] : `${d.getUTCMonth() + 1}${mal('월')}`, nal = d => `${dal(d)} ${d.getUTCDate()}${DATA.monthNames ? '' : mal('일')}`, nalja = n => nal(ilja(n));
(DATA.loss || []).forEach(l => { l.v = l.plants.every(v => v == null) ? null : sum(l.plants); });
const lossSum = sum((DATA.loss || []).map(l => l.v)), goalSum = sum((DATA.loss || []).map(l => l.goal ?? l.v)); // 목표가 없는 유형은 지금 수준이 이어지는 것으로 센다

function put(host, name, at, text) {
  const n = document.createElementNS(NS, name);
  for (const k in at) n.setAttribute(k, sane(k, at[k]));
  if (text != null) n.textContent = text;
  host.appendChild(n); return n;
}
/* 글: size는 viewBox 단위(1600×900에서 1 = 1px) */
function geul(host, x, y, text, size, weight = 500, color = MEOK, anchor = 'start') {
  return put(host, 'text', { x, y, style: `font-size:${size}px;font-weight:${weight};fill:${color};text-anchor:${anchor};letter-spacing:${size > 30 ? '-0.04em' : '-0.015em'}` }, text);
}
function geuls(host, x, y, lines, size, weight, color, anchor, lead = 1.5) { lines.forEach((t, i) => geul(host, x, y + i * size * lead, t, size, weight, color, anchor)); }

/* 글 너비를 재고, 너비를 넘는 글은 띄어 쓴 자리에서 나눈다. \n은 그대로 줄을 바꾼다 */
const JA = document.createElement('canvas').getContext('2d');
const neobi = (t, size, weight) => { JA.font = `${weight} ${size}px ${/^ko/.test(document.documentElement.lang) ? "'Pretendard Variable', Pretendard, SL Malgun, sans-serif" : getComputedStyle(document.querySelector('.slide')).fontFamily}`; return JA.measureText(t).width; };
function nanum(text, size, weight, max) {
  /* 한 낱말이 너비보다 길면 나눈다. 라틴 낱말은 붙임표가 있는 자리에서만 나누고, 열네 글자가 넘을 때만 네 글자 이상씩 끊어 붙임표를 넣는다 */
  const jjogae = w => { const out = []; if (/[A-Za-z]{3}/.test(w) && neobi(w, size, weight) > max) { const bits = w.split(/(?<=[A-Za-z]-)(?=[A-Za-z])/); if (bits.length > 1) return bits.flatMap(jjogae); if (w.length < 15 || neobi('mmmm-', size, weight) > max) return [w]; } while (w.length > 2 && neobi(w, size, weight) > max) { let n = w.length - 1; while (n > 1 && neobi(w.slice(0, n) + '-', size, weight) > max) n--; out.push(w.slice(0, n) + (/[A-Za-z]$/.test(w.slice(0, n)) ? '-' : '')); w = w.slice(n); } return [...out, w]; };
  return text.split('\n').flatMap(part => { const [bits, tie] = tomak(part); return bits.flatMap(jjogae).reduce((out, w) => { const last = out[out.length - 1], tie2 = last && /[A-Za-z]-$/.test(last) && text.includes(last + w) ? '' : tie; if (last && neobi(last + tie2 + w, size, weight) <= max) out[out.length - 1] = last + tie2 + w; else out.push(w); return out; }, []); });
}

/* 너비에 맞는 글자 크기. julIn은 한 줄 전체를, julMal은 가장 긴 낱말을 맞춘다. min보다 작게 줄이지 않는다 */
const julIn = (text, size, weight, max, min = 16) => Math.max(min, Math.min(size, Math.floor(size * max / (neobi(String(text), size, weight) || 1))));
const julMal = (text, size, weight, max, min = 16) => julIn(tomak(text)[0].reduce((a, b) => neobi(a, size, weight) >= neobi(b, size, weight) ? a : b), size, weight, max, min);

/* 모시 올: 굵기가 고르지 않은 실을 씨와 날로 그린 작은 천 한 장. 모든 조각에 겹쳐 깐다. */
const OL = (() => {
  let s = 20270114; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const c = document.createElement('canvas'); c.width = c.height = 512; const p = c.getContext('2d');
  for (const turn of [0, 1]) {
    p.save(); if (turn) { p.translate(512, 0); p.rotate(Math.PI / 2); }
    for (let q = 0; q < 512; q += 4) {
      p.fillStyle = `rgba(20,24,34,${0.015 + r() * r() * 0.13})`; p.fillRect(q, 0, 1 + r() * 1.6, 512);
      p.fillStyle = `rgba(255,253,244,${0.05 + r() * 0.22})`; p.fillRect(q + 2.4, 0, 1.2, 512);
      if (r() > 0.5) { const h = 110 + r() * 230, a = r() * (512 - h), f = p.createLinearGradient(0, a, 0, a + h), o = 0.04 + r() * 0.08; [[0, 0], [0.35, o], [0.7, o], [1, 0]].forEach(([t, v]) => f.addColorStop(t, `rgba(40,36,30,${v})`)); p.fillStyle = f; p.fillRect(q - 0.3, a, 2.3, h); }
    }
    p.restore();
  }
  return c.toDataURL('image/png');
})();
function hyeop(id) { const svg = $(id); put(svg, 'defs', {}); svg.dataset.n = 0; return svg; }
/* 조각 모양으로 오린 올 무늬. 같은 그림을 되풀이해 놓으므로 인쇄 파일이 커지지 않는다. */
function ol(svg, host, d, [x, y, w, h], turn, spill) {
  const id = `${svg.id}-ol${svg.dataset.n}`, size = 256, g = put(host, 'g', { 'clip-path': `url(#${id})` });
  put(put(svg.querySelector('defs'), 'clipPath', { id }), 'path', { d });
  for (let a = x - spill - turn * 61; a < x + w + spill; a += size) for (let b = y - spill - turn * 37; b < y + h + spill; b += size) put(g, 'image', { href: OL, x: a, y: b, width: size, height: size, transform: turn % 2 ? `rotate(90 ${a + size / 2} ${b + size / 2})` : 'rotate(0)' });
}

/* 조각 하나. wrap은 천의 늘어짐(표지만), open은 바깥 가장자리(솔기 대신 단으로 마감) */
function jogak(svg, host, c, dye, { wrap = (x, y) => [x, y], open = '', alpha = 1, sol = 4 } = {}) {
  const [x, y, w, h] = c, [face, seam] = DYE[dye], bent = wrap.length && wrap(300, 300)[0] !== 300, n = bent ? 14 : 1, k = svg.dataset.n++ % 3;
  const line = (a, b, p, q) => Array.from({ length: n + 1 }, (_, i) => wrap(a + (p - a) * i / n, b + (q - b) * i / n));
  const quad = (a, b, p, q) => 'M' + [...line(a, b, p, b), ...line(p, b, p, q), ...line(p, q, a, q), ...line(a, q, a, b)].map(v => v.map(u => +u.toFixed(2)).join(' ')).join('L') + 'Z';
  const g = put(host, 'g', {}), whole = quad(x, y, x + w, y + h);
  put(g, 'path', { d: whole, fill: face, 'fill-opacity': alpha });
  ol(svg, g, whole, c, k, bent ? 24 : 0);
  const side = { t: [x, y, x + w, y + sol], b: [x, y + h - sol, x + w, y + h], l: [x, y, x + sol, y + h], r: [x + w - sol, y, x + w, y + h] };
  for (const s in side) put(g, 'path', { d: quad(...side[s]), fill: seam, 'fill-opacity': open.includes(s) ? 0.55 : 0.82 });
  return { g, wrap };
}
/* 쌈솔 땀: 오른쪽과 아래 솔기를 가로지르는 짧은 땀을 고르게 놓는다 */
function ttam(host, c, { wrap = (x, y) => [x, y], open = '' } = {}) {
  const [x, y, w, h] = c, step = 9, p = (a, b) => wrap(a, b).map(v => v.toFixed(1)).join(' '); let d = '';
  if (!open.includes('r')) for (let v = y + 7; v < y + h - 4; v += step) d += `M${p(x + w - 3.2, v)}L${p(x + w + 3.2, v + 2.8)}`;
  if (!open.includes('b')) for (let v = x + 7; v < x + w - 4; v += step) d += `M${p(v, y + h - 3.2)}L${p(v + 2.8, y + h + 3.2)}`;
  put(host, 'path', { d, fill: 'none', stroke: '#FDFBF4', 'stroke-width': 1.5, 'stroke-linecap': 'round', 'stroke-opacity': 0.88 });
}
/* 이음 나무: ['x', [비중, 가지], ...]를 값에 비례한 네모로 나눈다. 넓이는 솔기 가운데까지다. */
function mareum(node, box) {
  if (!Array.isArray(node)) return [{ leaf: node, box }];
  const [dir, ...arms] = node, all = sum(arms.map(a => plus(a[0]))); let [x, y, w, h] = box; const out = [];
  arms.forEach(([v, next]) => { const cut = (dir === 'x' ? w : h) * (all ? plus(v) / all : 1 / arms.length); out.push(...mareum(next, dir === 'x' ? [x, y, cut, h] : [x, y, w, cut])); if (dir === 'x') x += cut; else y += cut; });
  return out;
}
/* 값 목록만 주면 큰 것부터 긴 쪽을 잘라 나무를 만든다 */
function namu(items, w, h) {
  if (items.length === 1) return items[0];
  const [a, ...rest] = items, r = sum(rest.map(i => plus(i.v))), t = plus(a.v) + r || 1;
  return w >= h ? ['x', [a.v, a], [r, namu(rest, w * r / t, h)]] : ['y', [a.v, a], [r, namu(rest, w, h * r / t)]];
}
/* 여러 조각을 이어 한 장으로 만든다. 바깥 둘레는 저절로 단이 된다. */
function itda(svg, cells, box, opt = {}) {
  const [X, Y, W, H] = box, e = 0.6, host = put(svg, 'g', {});
  const edge = ([x, y, w, h]) => (Math.abs(x - X) < e ? 'l' : '') + (Math.abs(y - Y) < e ? 't' : '') + (Math.abs(x + w - X - W) < e ? 'r' : '') + (Math.abs(y + h - Y - H) < e ? 'b' : '');
  cells.forEach(c => jogak(svg, host, c.box, c.leaf.dye || c.leaf, { ...opt, open: edge(c.box), alpha: opt.veil ? opt.veil(c.leaf) : 1 }));
  cells.forEach(c => ttam(host, c.box, { ...opt, open: edge(c.box) }));
  return host;
}
const hongTtam = (host, d, w = 3) => put(host, 'path', { d, fill: 'none', stroke: HONG, 'stroke-width': w, 'stroke-dasharray': '10 6', 'stroke-linecap': 'butt' });
const ink = dye => DYE[dye][2];

/* 01 표지: 화면을 넘치는 조각보 */
scene(function pyoji() {
  const svg = hyeop('bo-cover'), box = [-70, -70, 1760, 1050];
  const wrap = (x, y) => [x + 13 * Math.sin(y / 170 + x / 420) + 5 * Math.sin(y / 61), y + 15 * Math.sin(x / 215 + 0.6) + 6 * Math.sin(x / 83 + y / 300)];
  const defs = svg.querySelector('defs');
  const sun = put(defs, 'radialGradient', { id: 'haet', cx: '0.79', cy: '0.2', r: '0.75' });
  [['0', '#FFFFFF', 0.95], ['0.3', '#FFF6D8', 0.6], ['0.62', '#FFF6D8', 0.12], ['1', '#3A3020', 0.3]].forEach(([offset, c, o]) => put(sun, 'stop', { offset, 'stop-color': c, 'stop-opacity': o }));
  const fold = put(defs, 'linearGradient', { id: 'jureum', x1: 0, y1: 0, x2: 1, y2: 0.1 });
  [[0, 0, 0], [0.5, 0, 0], [0.575, 0, 0.42], [0.605, 1, 0.5], [0.65, 1, 0.1], [0.72, 0, 0.5], [0.752, 1, 0.6], [0.8, 1, 0.1], [0.87, 0, 0.5], [0.902, 1, 0.5], [0.95, 0, 0.1], [1, 0, 0.5]].forEach(([offset, lit, o]) => put(fold, 'stop', { offset, 'stop-color': lit ? '#FFFFFF' : '#141A28', 'stop-opacity': o }));
  put(svg, 'rect', { x: 0, y: 0, width: 1600, height: 900, fill: '#FFFBEC' });
  const back = put(svg, 'g', { opacity: 0.5, transform: 'rotate(-9 1200 300)' });
  [[700, -200, 300, 420, 'jjok'], [1000, -200, 260, 260, 'chija'], [1000, 60, 420, 330, 'mid'], [1420, -200, 420, 540, 'ok'], [860, 390, 390, 300, 'okyeon'], [1250, 390, 300, 420, 'jjok'], [1550, 340, 300, 600, 'chija'], [760, 690, 490, 500, 'mid'], [0, -120, 420, 260, 'ok'], [420, -160, 280, 330, 'mid']].forEach(b => jogak(svg, back, b.slice(0, 4), b[4], { sol: 6 }));
  const tree = ['x',
    [1010, ['y',
      [345, ['x', [235, ['y', [215, 'jjok'], [130, 'mosi']]], [150, ['y', [120, 'okyeon'], [225, 'so']]], [330, ['y', [205, 'so'], [140, ['x', [215, 'chija'], [115, 'mid']]]]], [130, ['y', [90, 'mosi'], [130, 'ok'], [125, 'so']]], [165, ['y', [245, 'yeon'], [100, 'mosi']]]]],
      [545, { dye: 'so', title: true }],
      [160, ['x', [340, 'okyeon'], [120, 'jjok'], [250, 'mosi'], [90, 'chijayeon'], [210, 'mid']]]]],
    [750, ['y',
      [290, ['x', [280, ['y', [130, 'chijayeon'], [160, 'mosi']]], [200, 'mid'], [270, ['y', [180, 'so'], [110, 'ok']]]]],
      [320, ['x', [130, ['y', [140, 'so'], [100, 'hong'], [80, 'mosi']]], [390, 'jjok'], [230, ['y', [110, 'yeon'], [210, 'so']]]]],
      [215, ['x', [250, 'ok'], [170, ['y', [75, 'chija'], [140, 'so']]], [120, 'mosi'], [210, 'chija']]],
      [225, ['x', [90, 'so'], [220, 'yeon'], [250, 'so'], [190, 'jjok']]]]]];
  itda(svg, mareum(tree, box), box, { wrap, sol: 5.5, veil: l => l.title ? 0.95 : { so: 0.72, mosi: 0.76, okyeon: 0.8, yeon: 0.84, chijayeon: 0.8 }[l] || 0.9 });
  put(svg, 'rect', { x: 0, y: 0, width: 1600, height: 900, fill: 'url(#jureum)', style: 'mix-blend-mode:soft-light' });
  put(svg, 'rect', { x: 0, y: 0, width: 1600, height: 900, fill: 'url(#haet)', style: 'mix-blend-mode:soft-light' });
});

/* 02 요약: 연 손실과 비용을 같은 축척으로 */
scene(function yoyak() {
  const svg = hyeop('bo-summary'), box = [0, 0, 1440, 596], cost = sum(DATA.pay.map(p => p.v)), cut = lossSum - goalSum;
  const cells = mareum(['x', [lossSum, ['y', [cut, 'hong'], [goalSum, 'mosi']]], [cost, 'jjok']], box);
  itda(svg, cells, box);
  const [a, b, c] = cells.map(k => k.box), on = ink('hong'), half = Math.min(590, (a[2] - 20) * 0.58), wide = half - 40;
  /* 왼쪽 조각 하나: 이름, 큰 금액, 아래 한 줄, 오른쪽 목록. 글자 크기와 자리를 조각 높이에 맞춘다. */
  const pan = (k, name, v, size, gap, foot, head, lines, color) => {
    const h = k[3], x = k[0] + 34, money = don(eok(v)), keep = foot ? 152 : 78, small = h < keep + 40, tail = foot && h >= (small ? 96 : 0);
    if (h < 26) return;
    if (small) { const t = `${name} ${money}`; geul(svg, x, k[1] + Math.min(h / 2 + 9, 50), t, julIn(t, Math.min(28, h * 0.6), 800, wide), 800, color); }
    else { const z = Math.min(size, h - keep); geul(svg, x, k[1] + gap, name, julIn(name, 24, 700, wide), 700, color); geul(svg, x - 4, k[1] + gap + (size === 124 ? 126 : 98) * z / size, money, julIn(money, z, 800, wide), 800, color); }
    if (tail) geul(svg, x, k[1] + h - (small ? 22 : 40), foot, julIn(foot, small ? 20 : 24, 600, wide), 600, color);
    /* 목록: 자리가 모자라면 줄 사이를 좁히고, 그래도 모자라면 한 줄로 잇는다 */
    const max = k[2] - half - 24, rows = lines.map(t => nanum(t, 20, 500, max)), n = sum(rows.map(r => r.length)), step = Math.min(40, (h - gap - 70) / Math.max(1, rows.length - 1 + (n - rows.length) * 0.7)), hx = k[0] + half;
    if (step >= 27 || rows.length < 2 && h > 110) { geuls(svg, hx, k[1] + gap, [head], 24, 700, color); let y = k[1] + gap + (foot ? 54 : 50); rows.forEach(r => { geuls(svg, hx, y, r, 20, 500, color, 'start', 1.35); y += step + (r.length - 1) * 27; }); }
    else { const most = Math.max(1, Math.floor((h - 14) / 24)), fit = [lines, lines.slice(0, 1)].map(v => nanum(`${head}: ${v.join(mal(', '))}`, 18, 600, max)).find(v => v.length <= most); if (!fit) return; /* 문장을 중간에서 자르지 않는다 */ geuls(svg, hx, k[1] + Math.max(22, (h - fit.length * 24) / 2 + 18), fit, 18, 600, color, 'start', 1.33); }
  };
  pan(a, mun('줄이는 연 {0}', DATA.word), cut, 124, 56, lossSum ? mun('현재 {0} {1}의 {2}', DATA.word, don(eok(lossSum)), biyul(cut, lossSum)) : `${mun('현재 {0}', `${DATA.word} ${don(eok(lossSum))}`)}${mal(', ')}${mal('비율')} ${mal('자료 없음')}`, mal('줄이는 방법'), DATA.how, on);
  pan(b, mun('남는 연 {0}', DATA.word), goalSum, 88, 54, '', mal('남는 이유'), DATA.rest, MEOK);
  const cx = c[0] + 34, oc = ink('jjok'), cw = c[2] - 50; if (cw < 70) return; /* 비용이 0이거나 아주 작으면 글 자리가 없어 08에서만 적는다 */
  geul(svg, cx, 56, mal('일회성 비용'), julIn(mal('일회성 비용'), 24, 700, cw), 700, oc); geul(svg, cx - 3, 160, don(eok(cost)), julIn(don(eok(cost)), 88, 800, Math.max(cw, 60)), 800, oc);
  [[mal('과업'), mun('{0}개, {1}', DATA.tasks.length, inil(sum(DATA.tasks.map(t => t.ours + t.yours))))], [mal('기간'), mun('{0}부터 {1}주', nalja(0), DATA.weeks)], [mal('첫 적용'), `${DATA.cutover[0][0]}${mal(', ')}${nalja((DATA.cutover[0][1] - 1) * 7)}`], [mal('회수 시점'), DATA.payback]].forEach(([k, v], i) => { const y = 250 + i * 84; geul(svg, cx, y, k, 18, 500, oc); const row = cw < 150 ? nanum(v, 18, 700, cw).slice(0, 2) : [v]; geuls(svg, cx, y + (row.length > 1 ? 24 : 32), row, row.length > 1 ? 18 : julIn(v, 25, 700, cw), 700, oc, 'start', 1.15); });
});

/* 03 문제: 손실 유형 다섯 조각 */
scene(function munje() {
  const svg = hyeop('bo-problem'), box = [0, 0, 1440, 596];
  const eopda = DATA.loss.filter(l => l.v == null).map(l => l.name), cells = mareum(namu(DATA.loss.filter(l => l.v != null).map((l, i) => ({ ...l, dye: i ? l.dye : 'hong' })), 1440, 596), box);
  itda(svg, cells, box); if (eopda.length) geul(svg, 38, 330, `${eopda.join(mal(', '))} ${mal('자료 없음')}`, 21, 600, ink('hong')); /* 값이 없는 유형은 조각으로 만들지 않고 이름만 적는다 */
  cells.forEach(({ leaf: l, box: [x, y, w, h] }, i) => {
    const o = ink(l.dye), big = i === 0, p = big ? 38 : 26, W = Math.max(24, w - p - 14), top = Math.max(...l.plants), why = nanum(l.why, 18, 500, W);
    /* 이름은 조각 너비에 맞춰 줄이고, 그래도 길면 나눈다. 늘어난 줄만큼 아래 글을 내린다 */
    const ns = julMal(l.name, big ? 30 : 24, 700, W, 18), irum = julIn(l.name, big ? 30 : 24, 700, W, 20) > 20 || neobi(l.name, 20, 700) <= W ? [l.name] : nanum(l.name, ns, 700, W), is = irum.length > 1 ? ns : julIn(l.name, big ? 30 : 24, 700, W, 18), more = (irum.length - 1) * is * 1.2, pct = biyul(l.v, lossSum, 1);
    let s = julIn(won(l.v), big ? 150 : i < 3 ? 72 : 50, 800, W, 24); if (!big) s = Math.max(24, Math.min(s, h - more - 58 - 62 - why.length * 28));
    const roomy = big || h >= more + 58 + s + 62 + why.length * 28;
    geuls(svg, x + p, y + (big ? 62 : 48), irum, is, 700, o, 'start', 1.2);
    geul(svg, x + p - s * 0.03, y + more + (big ? 215 : 58 + s), won(l.v), s, 800, o);
    const flat = !big && h < more + 58 + s + 50, lead = flat ? neobi(won(l.v), s, 800) + 10 : 0; /* 낮은 조각은 단위와 비중을 금액 옆에 적는다 */
    geul(svg, x + p + lead, y + more + (big ? 276 : 58 + s + (flat ? 0 : 40)), `${mal('억 원')}${mal(', ')}${pct}`, julIn(`${mal('억 원')}${mal(', ')}${pct}`, big ? 26 : 20, 600, W - lead), 600, o);
    const kku = big ? nanum(l.why, 21, 500, W) : why;
    if (big) geuls(svg, x + p, y + h - 78 - (kku.length - 1) * 35.7, [...kku, l.v ? mun('이 가운데 {0}가 {1}에서 발생함', biyul(top, l.v), DATA.plants[l.plants.indexOf(top)]) : `${mal('공장별 비중')} ${mal('자료 없음')}`], 21, 500, o, 'start', 1.7);
    else if (roomy) geuls(svg, x + p, y + h - 30 - (why.length - 1) * 28, why, 18, 500, o);
  });
});

/* 04 원인: 하루 너비의 천을 이은 오차율, 오른쪽은 5일의 구성 */
scene(function wonin() {
  /* 천 한 장이 수요 전체(100%)다. 왼쪽 아래에 덧댄 조각의 넓이가 빗나간 비율이고, 한 변은 비율의 제곱근이다. */
  const svg = hyeop('bo-cause'), last = DATA.error.length - 1, nowAt = within(DATA.errorNow, 0, last), goalAt = within(DATA.errorGoal, 0, last), host = put(svg, 'g', {}), S = 322, top0 = 74, bx = 874 - S;
  const pct = v => v == null ? mal('자료 없음') : su(v, 1).replace(/\.0$/, '') + '%', date = i => mun('{0}일 전', DATA.error.length - i);
  const cheon = (x, y, s, v, dye) => { const e = Math.sqrt(Math.min(100, plus(v)) / 100) * s; jogak(svg, host, [x, y, s, s], 'mosi', { open: 'tblr' }); if (e > 3) { const c = [x, y + s - e, e, e]; jogak(svg, host, c, dye, { open: 'bl', sol: Math.min(4, e / 6) }); ttam(host, c, { open: 'b' }); put(host, 'path', { d: `M${x + 4} ${y + s - e}H${x + e - 3}`, fill: 'none', stroke: '#FDFBF4', 'stroke-width': 3, 'stroke-dasharray': '2 7', 'stroke-opacity': 0.88 }); } return e; };
  const keun = (x, i, dye, color, when) => { const v = DATA.error[i], e = cheon(x, top0, S, v, dye), t = pct(v), inside = e > 104;
    geul(svg, x, 24, date(i), 28, 800, color); geul(svg, x, 54, when, 19, 700, color);
    if (inside) geul(svg, x + 14, top0 + S - e / 2 + 24, t, julIn(t, 68, 800, e - 26), 800, ink(dye)); else geul(svg, x + e + 14, top0 + S - 20, t, v == null ? 26 : 56, 800, color); return e; };
  const e0 = keun(0, nowAt, 'hong', HONG, mal('현재 확정 시점'));
  geul(svg, 18, top0 + 34, mal('천 한 장 = 수요 100%'), 19, 700); geul(svg, 18, top0 + 62, mal('색 조각 = 빗나간 몫'), 19, 600);
  if (nowAt !== goalAt) {
    keun(bx, goalAt, 'jjok', DYE.jjok[0], mal('제안 확정 시점'));
    const a = DATA.error[nowAt], b = DATA.error[goalAt], my = top0 + S / 2 + 30, mx = (S + bx) / 2, gap = a == null || b == null ? null : +(a - b).toFixed(1);
    hongTtam(svg, `M${S + 24} ${my}H${bx - 28}`, 3); put(svg, 'path', { d: `M${bx - 38} ${my - 9}L${bx - 24} ${my}L${bx - 38} ${my + 9}`, fill: 'none', stroke: HONG, 'stroke-width': 3 });
    if (gap != null) { const t = `${su(Math.abs(gap), gap % 1 ? 1 : 0)}${mal(mal('%p'))}`; geul(svg, mx, my - 54, t, julIn(t, 50, 800, bx - S - 40), 800, HONG, 'middle'); geul(svg, mx, my - 20, gap < 0 ? mal('증가') : mal('감소'), 24, 700, HONG, 'middle'); }
  }
  /* 나머지 시점은 작은 천으로 한 줄에 둔다 */
  const rest = DATA.error.map((v, i) => i).filter(i => i !== nowAt && i !== goalAt), col = 874 / Math.max(1, rest.length), s = Math.min(92, col - 16);
  if (rest.length) geul(svg, 0, 436, mal('다른 날에 확정할 때'), 19, 700, YEONMEOK);
  rest.forEach((i, j) => { const x = j * col, y = 452, wideCol = col - s > 66; cheon(x, y, s, DATA.error[i], 'yeon'); const t = pct(DATA.error[i]);
    if (wideCol) { geul(svg, x + s + 10, y + 34, date(i), julIn(date(i), 18, 600, col - s - 30), 600); geul(svg, x + s + 10, y + 68, t, julIn(t, 26, 800, col - s - 30), 800); }
    else geul(svg, x, y + s + 24, `${DATA.error.length - i}: ${t}`, julIn(`${DATA.error.length - i}: ${t}`, 17, 700, col - 6), 700); });
  const lx = 960, top = 56, unit = (596 - top) / sum(DATA.lead.map(d => d.days));
  geul(svg, lx, 22, DATA.leadTitle, 24, 700);
  const box = [lx, top, 132, 596 - top], parts = mareum(['y', ...DATA.lead.filter(d => d.days > 0).map(d => [d.days, d])], box), biin = DATA.lead.filter(d => d.days == null).map(d => d.name); if (biin.length) geul(svg, lx, 48, `${biin.join(mal(', '))} ${mal('자료 없음')}`, 18, 600, YEONMEOK); itda(svg, parts, box);
  parts.forEach(({ leaf: d, box: [x, y, w, h] }) => { geul(svg, x + w / 2, y + h / 2 + 13, mun('{0}일', d.days), 36, 800, ink(d.dye), 'middle'); geul(svg, x + w + 28, y + (d.days > 1 ? 44 : 38), d.name, 23, 700);
    geuls(svg, x + w + 28, y + (d.days > 1 ? 80 : 68), d.note, 19, 500, MEOK, 'start', 1.45); });
});

/* 05 공장: 정사각 조각의 넓이로 읽는 표 */
scene(function gongjang() {
  const svg = hyeop('bo-plants'), head = 74, row = (596 - head) / DATA.plants.length, name = 190, few = DATA.loss.filter(l => Math.min(...l.plants) < (DATA.small ?? 0)), kind = few.length > 1 ? [...DATA.loss.filter(l => !few.includes(l)), { short: DATA.etc, dye: few[0].dye, v: sum(few.map(l => l.v)), plants: DATA.plants.map((_, i) => sum(few.map(l => l.plants[i]))) }] : DATA.loss, col = 990 / kind.length, peak = peakOf(kind.flatMap(l => l.plants)), k = (Math.min(row, col) - 26) ** 2 / peak, end = 1180;
  kind.forEach((l, j) => { const x = name + col * (j + 0.5); geul(svg, x, 26, l.short ?? l.name, julIn(l.short ?? l.name, 21, 700, col - 8), 700, MEOK, 'middle'); geul(svg, x, 54, won(l.v), 19, 500, YEONMEOK, 'middle'); });
  geul(svg, 0, 54, mal('합계(억 원)'), 19, 500, YEONMEOK); geul(svg, 1420, 26, mal('공장 합계'), 21, 700, MEOK, 'end'); geul(svg, 1420, 54, won(lossSum), 19, 500, YEONMEOK, 'end');
  const box = [0, head, 1440, 596 - head];
  itda(svg, mareum(['y', ...DATA.plants.map(() => [1, ['x', [end, 'so'], [1440 - end, 'mosi']]])], box), box);
  DATA.plants.forEach((p, i) => {
    const mid = head + row * (i + 0.5), all = sum(DATA.loss.map(l => l.plants[i]));
    geul(svg, 28, mid + 9, p, julIn(p, 25, 800, name - 34), 800);
    kind.forEach((l, j) => {
      const v = l.plants[i]; if (!(v > 0)) { geul(svg, name + col * (j + 0.5), mid + 8, v === 0 ? mal('없음') : v < 0 ? won(v) : mal('자료 없음'), 20, 500, YEONMEOK, 'middle'); return; }
      const s = Math.sqrt(v * k), x = name + col * (j + 0.5), hot = v === peak, dye = l.dye, inside = s > 74, g = put(svg, 'g', {}), cx = inside ? x : x - 24;
      const c = [cx - s / 2, mid - s / 2, s, s]; jogak(svg, g, c, dye, { open: 'tblr', sol: 3 });
      put(g, 'rect', { x: c[0] + 6, y: c[1] + 6, width: s - 12, height: s - 12, fill: 'none', stroke: ink(dye), 'stroke-opacity': hot ? 1 : 0.55, 'stroke-width': hot ? 2.2 : 1.3, 'stroke-dasharray': '5 4' });
      if (inside) geul(g, cx, mid + (hot ? 15 : 10), won(v), hot ? 44 : 28, 800, ink(dye), 'middle'); else geul(g, cx + s / 2 + 10, mid + 9, won(v), 25, 700);
    });
    geul(svg, 1420, mid + 4, won(all), 42, 800, MEOK, 'end'); geul(svg, 1420, mid + 36, mun('전체의 {0}', biyul(all, lossSum)), 19, 500, MEOK, 'end');
  });
});

/* 06 범위: 너비는 과업 인일, 높이는 두 회사의 몫 */
scene(function beomwi() {
  const svg = hyeop('bo-scope'), all = t => t.ours + t.yours, box = [0, 66, 1440, 420];
  const cells = mareum(['x', ...DATA.tasks.map((t, i) => [all(t), ['y', [t.ours, { dye: i % 2 ? 'jjok' : 'mid', v: t.ours, t, i }], ...(t.yours === 0 ? [] : [[t.yours, { dye: t.key ? 'hong' : 'mosi', v: t.yours, t, i, you: true }]])]])], box);
  itda(svg, cells, box);
  cells.forEach(({ leaf: l, box: [x, y, w, h] }) => {
    const o = ink(l.dye); if (l.v == null) return; const flat = h < 56; if (h < 20 && l.you) return; /* 얇은 조각은 숫자를 높이에 맞추고, 글이 들어가지 않으면 천만 남긴다 */ const s = Math.min(flat ? Math.max(16, h * 0.7) : 99, julIn(su(l.v), w < 120 ? 28 : 38, 800, w - 22)), apart = l.v > 99 ? 84 : 58, need = neobi(su(l.v), s, 800), gap = need + 4 > apart ? need + 10 : apart; if (h >= 20) geul(svg, x + 16, flat ? y + h / 2 + s * 0.36 : y + 20 + s * 0.8, su(l.v), s, 800, o);
    const who = l.you ? DATA.yours : DATA.ours; if (w > 150 && h >= 24 && neobi(who, 19, 600) < Math.min(w - 110, w - gap - 24)) geul(svg, x + 16 + gap, flat ? y + h / 2 + 7 : y + 48, who, 19, 600, o);
    if (l.you) return;
    const n = l.t.name, ns = Math.min(...n.map(t => julIn(t, 20, 700, w - 6))); geuls(svg, x + 2, n.length > 1 ? 18 : 42, n, ns, 700, MEOK, 'start', 1.2);
    const what = l.t.what.flatMap(t => nanum(t, 18, 500, Math.max(40, w - 22)));
    if (h > 70 + what.length * 27) geuls(svg, x + 16, y + h - 22 - (what.length - 1) * 27, what, 18, 500, o);
  });
  const ours = sum(DATA.tasks.map(t => t.ours)), yours = sum(DATA.tasks.map(t => t.yours));
  const both = `${DATA.ours} ${inil(ours)}${mal(', ')}${DATA.yours} ${inil(yours)}`; geul(svg, 0, 532, both, Math.min(21, 21 * 830 / neobi(both, 21, 700)), 700); geul(svg, 0, 566, DATA.scopeNote, julIn(DATA.scopeNote, 19, 500, 840), 500);
  geul(svg, 864, 532, mal('이번 제안에 넣지 않은 일'), 21, 700); geul(svg, 864, 566, DATA.excluded, julIn(DATA.excluded, 19, 500, 576), 500);
});

/* 07 일정: 이어 붙여 가는 순서. 너비 = 주, 높이 = 주당 인일, 넓이 = 인일 */
scene(function iljeong() {
  const svg = hyeop('bo-schedule'), span = within(DATA.weeks, 1, 520), wk = 1440 / span, floor = 486, host = put(svg, 'g', {}), rate = t => (t.ours + t.yours) / Math.max(1, t.to - t.from + 1);
  /* 주마다 투입 인력을 더해 가장 바쁜 주가 432가 되게 높이를 맞춘다 */
  const weekly = Array.from({ length: span }, (_, i) => sum(DATA.tasks.filter(t => t.from <= i + 1 && i < t.to).map(rate))), peak = Math.max(0, ...weekly);
  let tall = 432 / (peak || 1);
  /* 윗단은 기간이 겹치는 아랫단 가운데 가장 높은 조각 위에 놓는다 */
  const under = t => t.tier ? Math.max(0, ...DATA.tasks.filter(b => b.tier < t.tier && b.from <= t.to && t.from <= b.to).map(b => under(b) + rate(b))) : 0;
  const week = w => Math.min(span, Math.max(0, w));
  const lay = () => DATA.tasks.map((t, i) => { const h = plus(rate(t)) * tall; return { t, i, dye: t.turn ? 'hong' : t.dye, box: [week(t.from - 1) * wk, floor - under(t) * tall - h, (week(t.to) - week(t.from - 1)) * wk, h] }; });
  /* 전환 이름표: 선은 늘 제 날짜에 서고, 글은 실제 폭을 재어 모두 들어가는 쪽(오른쪽, 왼쪽)에 놓는다. 다른 전환선이 글을 지나지 않게 줄 순서를 정하고, 과업 조각에 닿으면 조각의 높이를 낮춰 자리를 비운다 */
  const cuts = [...DATA.cutover].sort((a, b) => a[1] - b[1]).map(([p, w]) => { const text = mun('{0} {1} 시작', p, nalja((w - 1) * 7)); return { w, text, x: Math.min(1438, Math.max(0, (w - 1) * wk)), wide: neobi(text, 21, 700) }; }), nc = cuts.length;
  const seat = (left, y0, gap) => { cuts.forEach((c, i) => { c.left = left(c); c.a = c.left ? c.x - 14 - c.wide : c.x + 14; c.b = c.a + c.wide; }); const rest = [...cuts]; let row = 0;
    while (rest.length) { const k = rest.findIndex(c => !rest.some(o => o !== c && c.x > o.a - 8 && c.x < o.b + 8)); if (k < 0) return false; rest.splice(k, 1)[0].y = y0 + row++ * gap; }
    return cuts.every(c => c.a >= 0 && c.b <= 1440); };
  const sides = [() => false, () => true, c => c.x > 720], arrange = (y0, gap) => sides.some(f => seat(f, y0, gap));
  const free = cells => cuts.every(c => c.y < floor - 10 && !cells.some(({ box: [x, y, w, h] }) => h > 0 && c.b > x - 6 && c.a < x + w + 6 && c.y + 10 > y && c.y - 24 < y + h));
  let cells = lay(); const wideGap = Math.min(58, 300 / Math.max(1, nc)); arrange(96, wideGap);
  if (nc && !free(cells)) { const gap = Math.min(40, 200 / nc); arrange(58, gap); tall = Math.min(tall, (floor - 58 - nc * gap) / (peak || 1)); cells = lay(); }
  cells.forEach(c => jogak(svg, host, c.box, c.dye, { open: 'tb' }));
  /* 땀은 두 조각이 실제로 맞닿은 높이까지만 놓는다 */
  const floorRow = cells.filter(c => !c.t.tier).sort((a, b) => a.t.from - b.t.from);
  floorRow.forEach((a, i) => { const b = floorRow[i + 1]; if (b && a.t.to + 1 === b.t.from) { const h = Math.min(a.box[3], b.box[3]); ttam(host, [a.box[0], floor - h, a.box[2], h], { open: 'b' }); } });
  cells.filter(c => c.t.tier).forEach(c => ttam(host, c.box, { open: 'r' }));
  cells.forEach(({ t, i, dye, box: [x, y, w, h] }) => {
    const o = ink(dye), weeks = mun('{0}주', t.to - t.from + 1), all = inil(t.ours + t.yours), when = mun('{0}~{1}', nalja((t.from - 1) * 7), nalja(t.to * 7 - 3)), low = h < 140;
    const thin = w < Math.max(160, neobi(when, 20, 600) + 30, neobi(t.full, 24, 700) + 60);
    if (h < 40 || w < 60) return;
    geul(svg, x + 18, y + (low ? 34 : 42), i + 1, 30, 800, o);
    /* 좁은 조각: 이름이 아래 글에 닿으면 번호 옆으로 올리고, 그래도 닿으면 기간을 뺀다(기간은 아래 눈금으로 읽는다) */
    if (thin) { const latin = /[A-Za-z]{3}/.test(t.full) && !/[가-힣]/.test(t.full), name = latin ? nanum(t.full, 16, 700, Math.max(40, w - 24)) : HANJA.test(t.full) ? nanum(t.full, 19, 700, Math.max(40, w - 24)) : t.full.split(' '), tail = latin && neobi(all, 16, 600) > w - 24 ? nanum(all, 16, 600, w - 24) : [all], foot = y + h - (low ? 38 : 50) - 18 - (tail.length - 1) * 24, over = side => y + (side ? 32 : 76) + (name.length - 1) * 23.75 > foot, room = w - 48 - 6, narrow = Math.max(...name.map(s => neobi(s, 16, 700))) <= room, side = low || over(false) && narrow, num = i + 1 > 9 ? 16 : 0; geuls(svg, x + (side ? 48 + num : 18), y + (side ? 32 : 76), name, Math.min(...name.map(s => julIn(s, 19, 700, w - (side ? 54 + num : 24)))), 700, o, 'start', 1.25); if (h > 96 && !over(side)) geuls(svg, x + 18, y + h - (low ? 38 : 50) - (tail.length - 1) * 24, [...tail, weeks], Math.min(...tail.map(s => julIn(s, 18, 600, w - 24))), 600, o, 'start', low ? 1.3 : 1.5); return; }
    geul(svg, x + 48, y + (low ? 33 : 41), t.full, 24, 700, o);
    if (h > 96) geul(svg, x + 18, y + h - (low ? 38 : 52), when, 20, 600, o);
    if (h > 66) geul(svg, x + 18, y + h - (low ? 13 : 24), `${weeks}${mal(', ')}${all}`, 18, 500, o);
  });
  const day = d => (d - ilja(0)) / 864e5 / 7 * wk, end = ilja(DATA.weeks * 7 - 3);
  put(svg, 'path', { d: `M0 ${floor + 12}H1440`, stroke: MEOK, 'stroke-width': 1.5 });
  for (let m = 1; ; m++) { const first = new Date(Date.UTC(ilja(0).getUTCFullYear(), ilja(0).getUTCMonth() + m, 1)); if (!(first <= end) || m > 60) break; const x = day(first), month = 30.4 / 7 * wk; put(svg, 'path', { d: `M${x} ${floor + 12}v9`, stroke: MEOK, 'stroke-width': 1.5 }); if (x + 6 + neobi(dal(first), 19, 600) <= 1440 && !((m - 1) % Math.ceil((neobi(dal(first), 19, 600) + 10) / month))) geul(svg, x + 6, floor + 40, dal(first), 19, 600); }
  let hyu = null;
  if (DATA.holiday) {
    const { name, from, days } = DATA.holiday, a = new Date(from + 'T00:00:00Z'), b = new Date(+a + (days - 1) * 864e5), same = a.getUTCMonth() === b.getUTCMonth(), x = day(a);
    put(svg, 'rect', { x, y: floor + 6, width: wk * days / 7, height: 12, fill: MEOK });
    hyu = { x: x + 6, text: `${name} ${!(days > 1) ? nal(a) : same ? mun('{0}~{1}', `${dal(a)} ${a.getUTCDate()}`, `${b.getUTCDate()}${DATA.monthNames ? '' : mal('일')}`) : mun('{0}~{1}', nal(a), nal(b))}` };
  }
  cuts.forEach(c => { const top = Math.min(floor, ...cells.filter(k => k.t.from <= c.w && c.w <= k.t.to).map(k => k.box[1])); hongTtam(svg, `M${c.x + 1.5} ${top}V${c.y - 22}`, 2.5); geul(svg, c.left ? c.x - 14 : c.x + 14, c.y, c.text, 21, 700, MEOK, c.left ? 'end' : 'start'); });
  if (nc) { const w = neobi(DATA.cutoverTitle, 24, 700); geul(svg, Math.max(0, Math.min(cuts[0].x, 1440 - w)), 22, DATA.cutoverTitle, 24, 700, HONG); }
  const busy = weekly.flatMap((v, i) => v > peak - 0.01 ? [i + 1] : []), runs = busy.filter(w => !busy.includes(w - 1)).map(a => { let b = a; while (busy.includes(b + 1)) b++; return a === b ? mun('{0}주차', a) : mun('{0}~{1}주차', a, b); });
  const most = peak ? mun('주당 최대 투입 {0}({1}명), {2}', mun('{0}인일', eok(peak)), Math.ceil(peak / 5 - 0.001), runs.join(mal('와 '))) : `${mal('주당 최대 투입')} ${mal('자료 없음')}`, last = `${nalja(DATA.weeks * 7 - 3)} ${DATA.finish}`;
  /* 아랫줄의 세 글은 실제 폭을 재어 서로 닿지 않게 놓는다 */
  const lead = julIn(most, 19, 600, hyu ? 1440 - neobi(last, 19, 600) - neobi(hyu.text, 19, 700) - 48 : 1380 - neobi(last, 19, 600)); geul(svg, 0, floor + 72, most, lead, 600); geul(svg, 1440, floor + 72, last, 19, 600, MEOK, 'end');
  if (hyu) { const half = neobi(hyu.text, 19, 700) / 2, a = neobi(most, lead, 600) + 24 + half, b = 1440 - neobi(last, 19, 600) - 24 - half; geul(svg, Math.min(b, Math.max(a, Math.min(1090, Math.max(590, hyu.x)))), floor + 72, hyu.text, 19, 700, MEOK, 'middle'); }
});

/* 08 비용: 같은 길이의 띠 두 줄 */
scene(function biyong() {
  const svg = hyeop('bo-cost'), labor = DATA.tasks.map(t => t.ours * DATA.rate), high = 166, people = sum(labor), all = people + sum(DATA.extras.map(e => e[1])), px = all ? 1440 / all : 0;
  const one = [0, 78, 1440, high], two = [0, 330, 1440, high];
  geul(svg, 0, 24, mal('무엇에 쓰는가'), 24, 700); if (people) geul(svg, 0, 62, mun('인건비 {0}, 전체의 {1}', don(won(people)), biyul(people, all)), 20, 600); geul(svg, Math.min(1190, Math.max(people ? 400 : 0, people * px + 4)), 62, mun('그 밖의 비용 {0}', don(won(all - people))), 20, 600);
  /* 기준에 못 미치거나 이름의 가장 긴 낱말이 들어가지 않는 작은 항목은 바로 앞 항목에 묶어 조각을 키운다. 맨 앞 항목이 작으면 다음 항목과 묶는다 */
  const jageun = l => l.v < (DATA.least ?? 0) || /[A-Za-z]{3}/.test(l.n) && l.v * px < Math.max(...l.n.split(' ').map(s => neobi(s, 16, 600))) + 12;
  const mukda = list => list.filter(l => l.v > 0).reduce((out, l) => { const last = out[out.length - 1]; if (last && (jageun(l) || jageun(last))) { last.v += l.v; last.n += ', ' + l.n; } else out.push({ ...l }); return out; }, []);
  const items = [...mukda(labor.map((v, i) => ({ dye: i % 2 ? 'jjok' : 'mid', v, n: DATA.tasks[i].short }))), ...mukda(DATA.extras.map(([n, v, dye]) => ({ dye, v, n })))];
  const cells = mareum(['x', ...items.map(l => [l.v, l])], one);
  itda(svg, cells, one);
  cells.forEach(({ leaf: l, box: [x, y, w, h] }) => {
    const o = ink(l.dye), p = w < 66 ? 8 : w < 100 ? 10 : 16, base = w < 100 ? 16 : 19, tight = neobi(tomak(l.n)[0].reduce((a, b) => a.length >= b.length ? a : b), 16, 600) > w - p - 6 ? 6 : p, z = julMal(l.n, base, 600, w - tight - 6);
    const v = String(+l.v.toFixed(3)).includes('.') && JARI ? su(l.v, String(+l.v.toFixed(3)).split('.')[1].length) : won(l.v);
    geuls(svg, x + tight, y + 36, nanum(l.n, z, 600, Math.max(20, w - tight - 6)), z, 600, o, 'start', 1.25); geul(svg, x + tight - 1, y + h - 24, v, julIn(v, w > 180 ? 42 : w < 66 ? 21 : 25, 800, w - tight - 2), 800, o);
  });
  /* 금액을 모르는 항목은 0으로 그리지 않고 오른쪽 위에 이름만 적는다 */
  const moreum = (list, y) => { if (list.length) geul(svg, 1440, y, `${list.join(mal(', '))} ${mal('자료 없음')}`, 19, 600, YEONMEOK, 'end'); };
  moreum(DATA.extras.filter(e => e[1] == null).map(e => e[0]), 24); moreum(DATA.pay.filter(p => p.v == null).map(p => p.name), 314);
  geul(svg, 0, 314, mal('언제 지급하는가'), 24, 700);
  const pays = mareum(['x', ...DATA.pay.filter(p => p.v != null).map(p => [p.v, p])], two); itda(svg, pays, two);
  pays.forEach(({ leaf: p, box: [x, y, w, h] }) => { const o = ink(p.dye); const head = `${p.name} ${biyul(p.v, all)}`, money = don(won(p.v)), one = neobi(head, 24, 700) + neobi(p.when, 20, 600) + 60 <= w, note = p.note.flatMap(t => nanum(t, 19, 500, Math.max(60, w - 12)));
    geul(svg, x + 22, y + 40, head, julIn(head, 24, 700, w - 30), 700, o);
    /* 이름과 지급 시점이 한 줄에 들어가지 않으면 시점을 아랫줄로 내린다 */
    if (one) geul(svg, x + w - 22, y + 40, p.when, 20, 600, o, 'end'); else geul(svg, x + 22, y + 68, p.when, julIn(p.when, 18, 600, w - 30), 600, o);
    geul(svg, x + 19, y + h - 26, money, julIn(money, 64, 800, w - 34, 20), 800, o); geuls(svg, x + 2, y + h + 38, note.slice(0, 4), note.length > 3 ? 17 : 19, 500, MEOK, 'start', note.length > 3 ? 1.4 : 1.6); });
});

/* 09 효과: 같은 축척의 두 조각보 */
scene(function hyogwa() {
  const svg = hyeop('bo-effect'), side = 452, k = side * side / peakOf([lossSum, goalSum]), big = Math.sqrt(plus(lossSum) * k), small = Math.sqrt(plus(goalSum) * k), room = side - small, top = 62, gap = 74, rx = side + gap;
  const draw = (key, x, y, s) => { const box = [x, y, s, s], cells = mareum(namu(DATA.loss.map(l => ({ ...l, v: l[key] ?? l.v })), s + 1, s), box); itda(svg, cells, box);
    cells.forEach(({ leaf: l, box: [a, b, w, h] }) => { if (w < 20 || h < 20) return; const o = ink(l.dye), t = l.short ?? l.name, fit = w > kan(t) * 17 + 18, z = s > 400 ? 32 : 25; const zs = julMal(t, s > 400 ? 18 : 16, 600, w - 16), words = fit || neobi(t, zs, 600) <= w - 16 ? [t] : nanum(t, zs, 600, Math.max(24, w - 16)); if (b + 28 + (words.length - 1) * 20 + z + 2 > b + h - 4) { if (h > z + 12) geul(svg, a + 8, b + h / 2 + z * 0.35, won(l.v), julIn(won(l.v), z, 800, w - 14), 800, o); return; } geuls(svg, a + 12, b + 28, words, zs, 600, o, 'start', 1.2); geul(svg, a + 11, b + 28 + (words.length - 1) * 20 + z + 2, won(l.v), julIn(won(l.v), z, 800, w - 14), 800, o); }); };
  geul(svg, 0, 26, mun('현재 {0}', don(eok(lossSum))), 30, 800); geul(svg, rx, 26, mun('목표 {0}', don(eok(goalSum))), 30, 800);
  draw('v', 0, top + side - big, big); draw('goal', rx, top + side - small, small);
  const y0 = top + side - small;
  if (room > 12) hongTtam(svg, `M${rx + 1.5} ${y0 - 6}V${top + 1.5}H${rx + side - 1.5}V${top + side - 1.5}H${rx + small + 6}`, 3);
  const drop = don(eok(lossSum - goalSum));
  if (room >= 132) { geul(svg, rx + 22, top + 48, mun('줄어드는 {0}', DATA.word), 22, 700, HONG); geul(svg, rx + 19, top + 112, drop, 62, 800, HONG); }
  else if (room >= 44) geul(svg, rx + 18, top + room / 2 + 9, `${mun('줄어드는 {0}', DATA.word)} ${drop}`, 24, 800, HONG);
  else geul(svg, rx + side, 26, goalSum > lossSum ? mun('{0} 늘어남', don(eok(goalSum - lossSum))) : mun('{0} 감소', drop), 24, 800, HONG, 'end');
  geul(svg, 0, top + side + 40, mal('두 조각보는 같은 축척이며, 빨간 땀이 두른 자리가 줄어드는 금액을 나타냄'), 19, 500);
  let net = DATA.pay.some(p => p.v == null) ? NaN : -sum(DATA.pay.map(p => p.v)); /* 빈 값이 나온 해부터는 누적을 셈하지 않는다 */ const sign = v => (Math.abs(v) < 0.05 ? '' : v > 0 ? '+' : '-') + won(Math.abs(v));
  const run = DATA.saved.map((s, i) => { if (s == null || DATA.runCost[i] == null) net = NaN; net += s - DATA.runCost[i]; if (Number.isNaN(net)) return `${mun('{0}년', DATA.firstYear + i)} ${mal('자료 없음')}`; return `${mun('{0}년', DATA.firstYear + i)} ${sign(net)}`; });
  /* 금액의 자릿수가 많으면 숫자 칸을 넓힌다 */
  $('effect-table').style.setProperty('--jari', Math.max(3.9, Math.max(won(lossSum).length, won(goalSum).length) * 0.72) + 'cqw');
  $('effect-table').innerHTML = '<div class="jul wi"><span>' + mun('{0} 유형', DATA.word) + `</span><span>${mal('현재')}</span><span>${mal('목표')}</span><span>${mal('감소')}</span></div>` + DATA.loss.map(l => `<div class="jul"><span>${l.name}</span><span>${won(l.v)}</span><span>${won(l.goal)}</span><span>${l.goal == null || l.v == null ? mal('자료 없음') : won(l.v - l.goal)}</span></div>`).join('') + `<div class="jul hap"><span>${mal('합계')}</span><span>${won(lossSum)}</span><span>${won(goalSum)}</span><span>${won(lossSum - goalSum)}</span></div><p class="nujeok"><strong>${mal('누적 순효과(억 원)')}</strong>${run.join(mal(', '))}<br>${mun('비용 회수 예상 시점은 {0}임', DATA.payback)}</p>`;
});

/* 10 마무리: 아직 잇지 않은 세 자리가 결정할 세 가지 */
scene(function maejeum() {
  const svg = hyeop('bo-decision'), box = [-60, -60, 1720, 1020], n = DATA.decisions.length;
  const wrap = (x, y) => [x + 7 * Math.sin(y / 170 + x / 420), y + 7 * Math.sin(x / 190 + 0.6)];
  const between = ['mid', 'okyeon', 'chija', 'jjok', 'mosi', 'yeon'], wide = (1720 - 110 * (n + 1)) / n;
  const row = [[110, ['y', [150, 'jjok'], [110, 'chijayeon'], [128, 'ok']]]];
  DATA.decisions.forEach((d, i) => { row.push([wide, { dye: 'so', no: i }], [110, ['y', [120 + i % 2 * 70, between[i * 2 % 6]], [150, between[(i * 2 + 1) % 6]], [118 - i % 2 * 70, between[(i * 2 + 2) % 6]]]]); });
  const tree = ['y',
    [84, ['x', [260, 'mosi'], [330, 'jjok'], [180, 'so'], [290, 'ok'], [240, 'chija'], [420, 'mid']]],
    [246, ['x', [1190, { dye: 'so', plain: true }], [150, ['y', [130, 'yeon'], [116, 'hong']]], [380, ['y', [90, 'okyeon'], [156, ['x', [230, 'mid'], [150, 'mosi']]]]]]],
    [388, ['x', ...row]],
    [302, ['x', [1370, { dye: 'so', plain: true }], [350, ['y', [120, ['x', [140, 'ok'], [210, 'yeon']]], [182, 'mosi']]]]]];
  const cells = mareum(tree, box); itda(svg, cells, box, { wrap, sol: 5.5 });
  cells.filter(c => c.leaf.no != null).forEach(({ leaf, box: [x, y, w, h] }) => {
    const [what, risk, who, when] = DATA.decisions[leaf.no], l = x + 14, t = y + 16, W = w - 28, H = h - 32, p = [[l, t], [l + W, t], [l + W, t + H], [l, t + H]], d = 'M' + p.map(q => q.join(' ')).join('L') + 'Z';
    put(svg, 'path', { d, fill: '#F6F2E7' }); hongTtam(svg, d, 3);
    geul(svg, l + 24, t + 72, leaf.no + 1, 60, 800); geul(svg, l + W - 24, t + 50, mun('{0}까지', when), 26, 800, HONG, 'end'); geul(svg, l + W - 24, t + 82, who, 19, 600, MEOK, 'end');
    let nz = 28, name = nanum(what, nz, 800, W - 48); while (name.length > 2 && nz > 22) name = nanum(what, --nz, 800, W - 48); geuls(svg, l + 24, t + 146, name, nz, 800, MEOK, 'start', 1.3); /* 세 줄이면 두 줄이 될 때까지 줄인다 */
    geul(svg, l + 24, t + 252, mal('늦어지면'), 18, 600, YEONMEOK); geuls(svg, l + 24, t + 284, nanum(risk, 21, 600, W - 48), 21, 600, MEOK, 'start', 1.4);
  });
  DATA.terms.forEach(([k, v], i, all) => { const x = 80 + i * 1220 / all.length; geul(svg, x, 716, k, 19, 600, YEONMEOK); geul(svg, x, 760, v, 32, 800); });
});

/* 긴 제목은 한 줄에 들어갈 만큼 줄인다. 본문 제목은 장의 너비, 마무리 제목은 오른쪽 조각 앞까지다. 들어가면 손대지 않는다 */
const matchum = () => [['.jemok', 1440, 2.85], ['.yocheong', 1024, 3.9]].forEach(([k, room, base]) => document.querySelectorAll(k).forEach(h => {
  const W = h.closest('.slide').getBoundingClientRect().width; if (!W) return; h.style.removeProperty('--fit');
  const r = document.createRange(); r.selectNodeContents(h); const now = r.getBoundingClientRect().width / W * 1600; if (now > room) h.style.setProperty('--fit', base * Math.max(0.66, room / now * 0.995) + 'cqw');
}));
matchum(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(matchum);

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


