# 묶은 막대 차트 프롬프트

아래 완성 HTML과 같은 모양으로 내 데이터를 그려 줘. 필요한 것은 이 글에 모두 있으니 다른 파일이나 URL을 찾지 않는다.

- 쓰임: 계획을 빈 틀로 세우고 실적을 벽돌로 채워, 틀을 넘친 몫과 못 채운 자리를 보는 막대
- 잘 맞는 경우: 계획과 실적, 올해와 작년처럼 짝을 이룬 값을 범주별로 비교할 때 잘 맞습니다.
- 맞지 않는 경우: 계열이 4개를 넘거나 합계가 더 중요할 때는 맞지 않습니다. 합계는 누적 막대 차트, 많은 계열은 히트맵이 낫습니다.
- 엑셀 기본 차트와 다른 점: 실적 막대에 계획 높이를 금으로 긋고, 넘긴 만큼과 모자란 만큼을 따로 칠한다. 누가 물으면 이대로 답한다.

## 내 데이터의 모양

아래 열이 있으면 된다. 열 이름은 달라도 되고, 순서도 상관없다. 뜻이 같은 열을 찾아 맞춘다. 두 줄은 모양을 보여 주는 예시다.

분기, 구분, 매출
- 1분기, 계획, 500
- 1분기, 실적, 474

## 만드는 법

- 결과는 그대로 열리는 HTML 파일 하나다. 외부 스크립트, 외부 스타일, 차트 라이브러리를 쓰지 않는다.
- 부록의 완성 HTML을 옮기고 spec과 head의 title만 내 데이터로 바꾼다. "그리는 코드"와 style은 줄이거나 고치지 않는다(언어는 words와 lang으로 바꾸고, 슬라이드에 넣을 때, 색을 바꿀 때, 음수가 있을 때만 아래 안내대로 바꾼다). 눈금, 비율, 라벨 자리, 화면 크기에 맞춘 배치는 코드가 계산한다.
- 데이터의 필드 이름을 바꾸면 encoding도 함께 바꾼다. 지금은 x는 분기, series는 구분, y는 매출이다.
- 단위는 options.unit에 적는다. highlight에는 예시와 같은 종류의 이름(항목이면 항목, 계열이면 계열)을 데이터와 똑같이 적는다. 결론이 전체 합계나 추세라면 거기에 가장 크게 영향을 준 이름을 고른다.
- 계열은 두세 개까지다. 계열이 두 개면 앞 계열은 빈 틀, 뒤 계열은 틀을 채우는 벽돌로 그려지고, 맨 아래에 나중 계열에서 앞 계열을 뺀 값이 저절로 나온다. 뺄셈이 뜻이 없는 두 계열이면 options에 diff: false를 넣는다. 데이터에서 마지막 계열이 채운 막대로 그려지므로 계획을 먼저, 실적을 나중에 적는다. 매출과 이익률처럼 단위가 다른 비율을 함께 보이려면 행마다 그 행의 비율을 넣고 encoding.rate에 그 이름을, options.rateLabel에 부를 이름을 적는다. 막대 위에 따로 띠가 생기고 축은 섞이지 않는다. 같은 자리에서 계열마다 비율이 다르면 선이 계열 수만큼 그려진다. 계열이 넷 이상이면 큰 순서로 셋만 남기거나 히트맵을 제안한다. highlight에는 시점 이름(그 시점만 빨강)이나 계열 이름(그 계열 전체가 빨강) 가운데 하나를 적는다. 좁은 화면에서 자리가 모자라면 맨 아래 차이 띠는 빠지고 막대의 칠만 남는다.

## 숫자를 다루는 법

- 빈 값은 0으로 채우지 않고 null로 둔다. 화면에 "자료 없음"으로 나온다. 빈 값이 있는 항목은 순위와 증감을 말할 때 빼고, 뺐다고 부제에 적는다.
- 빠진 달, 분기, 주차는 행을 지어내지 않는다. 시점 이름을 "2026년 3월", "2026년 2분기", "5주차"처럼 적으면 코드가 빈자리를 띄우고 빠졌다고 적는다.
- 표에 단위가 다른 열(금액, 비율, 인원)이 섞여 있으면 이 차트에 맞는 열 하나만 쓰고, 쓰지 않은 열을 답변에 적는다. 억 원과 만 원처럼 크기만 다르면 한 단위로 맞춘다.
- 합계나 소계 행은 항목으로 넣지 않는다. 항목의 합과 맞는지 확인하는 데만 쓴다(합계 행을 넣으라고 위에 적힌 차트는 예외다).
- 회계 표의 △6.2, ▲6.2, (13.6)은 음수다. -6.2, -13.6으로 적는다. 증감률 칸의 ▲처럼 오름을 뜻하는지 헷갈리면 다른 칸과 맞춰 보고, 그래도 모르면 묻는다.
- 숫자 칸에는 숫자만 적는다. "약 30"이나 "3억" 같은 글자가 섞이면 숫자로 바꾸고, 바꾼 기준을 답변에 적는다. "약"이나 "정도"가 붙은 값은 부제에 "약 표시는 어림값"처럼 어느 항목이 어림값인지 함께 적는다.
- 단위는 가장 큰 값의 정수 자리가 네 자리를 넘지 않게 고른다(18,425백만 원이면 184.3억 원). 단위를 바꿔도 원래 자리의 숫자는 버리지 않는다(48,200명을 만 명으로 바꾸면 4.82). 사람 수나 건수처럼 세는 값, 그리고 큰 값과 작은 값의 차이가 백 배를 넘는 자료는 자리가 길어도 원래 단위로 둔다. 비율은 코드가 이 숫자로 계산하므로 미리 반올림하면 틀린다. 소수는 한 자리면 충분하고, 0.1이 안 되는 값이 있으면 한 단계 작은 단위로 모두 바꾼다. 1보다 작은 값은 0.45처럼 두 자리까지 둔다.
- 이름이 20자를 넘으면 공통으로 되풀이되는 말을 부제로 옮기고 다른 부분이 남게 줄인다. 줄인 이름의 뜻을 답변에 적는다. 두 이름이 같아지면 안 된다.
- 값 하나가 나머지보다 열 배 넘게 커도 축을 끊거나 값을 줄이지 않는다. 그 크기 차이가 결론이면 그대로 그리고, 나머지끼리의 비교가 결론이면 그 하나를 빼고 그린 뒤 뺀 항목과 값을 부제에 적는다.
- 항목이 너무 많으면(위에 적힌 개수를 넘으면) 큰 순서로 남기고 나머지를 "기타 N곳"으로 묶는다(N은 묶은 개수이고, 사람이나 제품이면 명, 개로 적는다). 묶었다고 부제에 적는다. "기타"는 값이 커도 맨 끝에 두고 1위로 말하지 않는다.
- 내 데이터가 "맞지 않는 경우"에 들면 그리기 전에 한 줄로 알려 주고, 거기 적힌 차트를 제안한다.
- 받은 값이 이미 비율(%)이면 unit을 %로 두고 받은 숫자를 그대로 넣는다. 반올림 때문에 합이 99나 101이어도 고치지 않고, card.note에 "반올림해서 합이 100%와 다름"이라고 적는다.
- 비율끼리의 차이는 %가 아니라 %p로 적는다.
- 적자나 감소가 섞이면 증가율을 계산하지 않고 "흑자 전환", "적자 확대"처럼 적는다. 이 차트가 음수를 그릴 수 없으면(구성비, 누적, 크기 차트) 음수를 빼거나 0으로 바꾸지 않는다. 부록의 색과 글꼴로 0에서 갈라지는 막대를 대신 그린다. 바꾼 까닭을 한 줄로 알려 준다.
- 받은 숫자가 서로 맞지 않으면(합계와 항목의 합, 시작과 끝) 고쳐 쓰지 말고 어디가 다른지 알려 준다.

## 글 쓰는 법

- card.title은 명사구, card.subtitle은 기간과 단위다. 기간을 모르면 단위만 적고, 기간을 알려 달라고 답변에 적는다.
- card.takeaway는 데이터에서 다시 계산한 결론 한 문장이다. "~함", "~임"으로 끝내고 40자 안팎으로 쓴다. 예시의 문장과 숫자를 남기지 않는다. 다 쓴 뒤 문장 속 숫자를 데이터와 한 번 더 맞춰 본다.
- card.key는 takeaway 안의 핵심 숫자다. takeaway에 있는 글자와 똑같이 적어야 빨갛게 보인다.
- card.source에 출처를 적는다. 내가 알려 주지 않으면 비워 둔다. 화면에 "확인 필요"로 나온다. 없는 수치나 출처를 지어내지 않는다.

## 슬라이드에 넣을 때

- 16:9 슬라이드에 넣어 달라고 하면 #chart의 max-width를 없애고 margin을 0으로 바꾼 뒤 너비와 높이를 넣을 자리에 맞춘다. 배경과 여백을 준 body의 style은 옮기지 않는다. 슬라이드 제목이 따로 있으면 spec에서 card를 지운다. 그러면 그림만 남는다. 범례와 출처도 함께 사라지므로 색의 뜻과 출처를 슬라이드 글에 한 줄씩 적는다.
- 차트의 바탕을 그 장의 바탕색에 맞춘다. style의 .sc에서 --sc-paper를 그 장의 바탕색으로 바꾼다. 글자의 테두리와 빈칸이 이 색으로 칠해지므로, 그냥 두면 어두운 장에 흰 얼룩이 남는다. 바탕이 그러데이션이나 사진이면 차트가 놓일 자리에 단색 면을 깔고 그 색을 적는다.
- 어두운 장이면 --sc-paper만 바꿔도 글자(--sc-ink), 작은 글자(--sc-sub), 테두리(--sc-edge), 막대(--sc-sand), 모눈(--sc-cross), 결론의 빨강을 코드가 밝은 쪽으로 맞춘다. 덱의 색으로 맞추려면 --sc-ink에 그 장의 글자색을, --sc-sand에 바탕보다 한 단계 밝은 색을 직접 적는다. 직접 적은 색은 코드가 바꾸지 않는다. 바탕이 빨강 계열이면 --sc-red를 흰색처럼 바탕에서 눈에 띄는 색으로 바꾼다.
- 덱의 style에 svg text나 p에 거는 규칙이 있어도 차트의 글자색과 크기는 그대로 나온다. 덱의 규칙에 !important가 있으면 차트 칸을 그 규칙에서 뺀다. 다 넣은 뒤 빨간 글자와 막대 안의 흰 글자가 보이는지 확인한다.
- 1280×720 화면에서 뒷자리까지 읽혀야 하면 글자를 키운다. #chart의 margin을 0으로 둔 채 너비와 높이를 넣을 자리의 3분의 2로 줄이고 transform: scale(1.5)와 transform-origin: 0 0을 준다. 글자가 18px 안팎이 되고 배치는 코드가 다시 맞춘다.
- 1600×900이나 1920×1080처럼 더 큰 화면이면 칸을 넣을 자리의 절반으로 줄이고 scale(2)를 준다.
- 큰 차트 하나로 한 장을 채우려면 결론, 근거 숫자, 가정이 모두 보여야 한다. 가정이나 뺀 항목은 card.note에 한 문장으로 적는다. 출처 옆에 나온다.

## 색을 바꿀 때

- 회사 색으로 바꿔 달라고 하면 .sc의 --sc-red 하나만 그 색으로 바꾼다(만드는 법의 "style은 고치지 않는다"의 예외다). 옅은 단계 색과 그 위의 글자색은 코드가 맞춘다. 연한 색을 주면 글자는 어둡게, 결론의 숫자는 밑줄 띠로 바뀐다.
- 회사 색이 둘이면 더 진하고 눈에 띄는 색을 --sc-red에 넣는다. 다른 하나는 쓰지 않는 것이 기본이고, 색 하나만 쓴 까닭(결론만 눈에 띄게 하려는 것)을 답변에 알린다. 남색처럼 흰 바탕에서 글자로 읽힐 만큼 진할 때만 --sc-ink에 넣는다. 하늘색, 노랑, 연두처럼 밝은 색은 --sc-ink에 넣지 않는다.
- 회사 색이 노란색에 가까우면 기준선 색 --sc-gold를 다른 색으로 바꿔 서로 뚜렷이 다르게 한다. 색은 결론 하나에만 쓰고 항목마다 다른 색을 칠하지 않는다.
- 흑백으로 인쇄해도 빗금, 연한 면, 진한 면, 검정으로 구별된다. 인쇄할 때는 브라우저의 "배경 그래픽"을 켜라고 알려 준다.

## 언어

- 결과물은 내가 이 글과 데이터에 쓴 언어로 만든다. 언어를 따로 말하면 그것을 따른다. 이 안내가 한국어라는 이유로 한국어로 만들지 않는다. 내 데이터와 하고 싶은 말이 비어 있거나 한국어면 한국어로 만들고 아래 규칙은 건너뛴다.
- 한국어가 아니면 card, 항목 이름, 단위, options의 글을 모두 그 언어로 옮기고, 필드 이름을 옮기면 encoding도 똑같이 맞추고, html의 lang(en, ja, zh-Hans 등)과 title도 바꾼다. 사람과 회사의 이름은 알려진 표기가 없으면 그대로 옮겨 적고 답변에 알린다.
- 그리는 코드가 만드는 한글은 코드를 고치지 말고 spec 맨 앞에 words를 넣어 바꾼다. 왼쪽은 한글, 오른쪽은 옮긴 글이다. {}는 숫자나 이름이 들어가는 자리이고, 순서가 바뀌면 {1}, {2}로 적는다. 예: words: { "{}까지": "to {}", "{}이 {}보다 큼": "{1} exceeds {2}", "%p": "pp" }. 아래 말을 모두 옮겨 넣는다. 조사만 다른 말은 이름의 받침에 따라 둘 다 나오므로 모두 넣는다.
  - 맨 아래는 {}에서 {}를 뺀 값
  - 맨 아래는 {}에서 {}을 뺀 값
  - 벽돌은 {}. 한 단이 {}
  - 분기
  - 빈 틀은 {}
  - 출처
  - 틀을 넘친 몫
- 이 밖에 그리는 코드 안의 따옴표에 든 한글(자료 없음, 확인 필요, 목표, 평균, 기타 등)도 내 데이터에서 나올 만하면 words에 더한다. 완성 HTML을 열어 볼 수 있으면 브라우저 콘솔의 "words에 없는 말"이 비었는지 보고, 남은 말을 더한다.
- 시점은 2026-09나 2026-09-01처럼 적고 words에 "{}월", "{}월 {}일"을 그 언어의 표기로 넣는다. 영어는 "1월": "Jan", "1월 {}일": "Jan {}"부터 "12월": "Dec", "12월 {}일": "Dec {}"까지 달마다 따로 넣는다. "'{}.{}월"이 목록에 있으면 "'{}.1월": "Jan '{}"처럼 넣는다.
- 글꼴은 코드가 lang을 보고 고른다. 일본어는 "Noto Sans JP", 중국어 간체는 "Noto Sans SC"가 앞에 서고 시스템 글꼴이 뒤를 받친다. Pretendard에는 이 언어의 한자가 없으니 앞에 두지 않는다. 바깥 글꼴 파일은 불러오지 않는다.
- 억, 만을 million, billion, 億, 万으로 바꿀 때는 값도 다시 계산한다. 1억은 100 million(0.1 billion)이고 1億이다. 12.6억 원은 ₩1,260M이나 ₩1.26B이고(한 차트에서는 하나만 쓴다) 일본어로는 12.6億ウォン이다. data의 값, goal과 기준값, 결론과 부제의 숫자를 모두 같은 단위로 맞춘다. 눈금은 코드가 이 값으로 다시 매긴다. 통화는 내가 환산을 청하지 않으면 바꾸지 않는다.
- unit은 숫자 뒤에 붙는다. 영어 단위는 " hours"처럼 앞에 빈칸을 넣고, 숫자 앞에 놓을 기호는 "₩{}M"처럼 {}로 자리를 적는다.
- 영어는 한국어보다 길다. 글자 크기를 줄이지 말고 문구를 줄인다. 항목 이름은 16자, 범례는 30자, 결론은 80자 안팎으로 쓴다. 일본어와 중국어는 항목 이름 10자, 결론 35자 안팎으로 쓰고, 숫자가 줄 끝에서 갈라지지 않게 words의 옮긴 글에서 마디 사이에 빈칸을 둔다.
- 영어 결론은 동사가 있는 한 문장으로, 일본어 결론은 체언이나 "～した" 꼴로 끝낸다. "~함"으로 끝내라는 규칙은 한국어에만 적용한다.

## 데이터가 없을 때

이 글 끝에 내 데이터가 없으면 되묻기 전에, 예시 데이터로 부록과 같은 차트를 먼저 그린다. 그다음 어떤 항목과 값을 주면 되는지 두세 줄로 알려 준다.

## 부록. 완성 HTML

`````html
<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>분기별 계획 대비 매출</title>
<style>
body { margin: 0; padding: clamp(0px, 3vw, 32px); background: #fff; }
#chart { max-width: 860px; height: 540px; margin: 0 auto; }
/* 윈도우에서 Pretendard가 없으면 맑은 고딕이 나오는데 폭이 약 14% 넓다. 글자가 겹치지 않게 Pretendard의 폭과 줄 높이에 맞춘다. */
@font-face { font-family: "SL Malgun"; src: local("Malgun Gothic"); font-weight: 100 599; size-adjust: 87%; ascent-override: 109%; descent-override: 27.6%; line-gap-override: 0%; }
@font-face { font-family: "SL Malgun"; src: local("Malgun Gothic Bold"), local("MalgunGothicBold"); font-weight: 600 900; size-adjust: 87%; ascent-override: 109%; descent-override: 27.6%; line-gap-override: 0%; }
.sc { --sc-paper: #FFFDF8; --sc-ink: #1F1B1C; --sc-sub: #665D57; --sc-edge: #8C7D68; --sc-sand: #EADFC7; --sc-cross: #D3C6AC; --sc-red: #CF331F; --sc-on-red: #FFFFFF; --sc-rose: #F7D4C8; --sc-gold: #F8BF41; --sc-on-gold: #1F1B1C; --sc-s1: #FBEDE2; --sc-s2: #F4C9B4; --sc-s3: #EA9C81; --sc-s4: #DE6E52; --sc-s5: #A92415; --sc-on-step: #1F1B1C;
  box-sizing: border-box; display: flex; flex-direction: column; height: 100%; padding: 20px 24px 14px; background: var(--sc-paper); color: var(--sc-ink); font-family: "Pretendard Variable", Pretendard, "SL Malgun", "Apple SD Gothic Neo", "Malgun Gothic", sans-serif; word-break: keep-all; position: relative; print-color-adjust: exact; -webkit-print-color-adjust: exact; }
.sc:lang(ja) { font-family: "Noto Sans JP", "Hiragino Sans", "Yu Gothic", Meiryo, sans-serif; word-break: normal; }
.sc:lang(zh) { font-family: "Noto Sans SC", "PingFang SC", "Microsoft YaHei", sans-serif; word-break: normal; }
.sc p { margin: 0; text-wrap: pretty; }
.sc .sc-topic { font-size: 13px; line-height: 1.5; font-weight: 400; color: var(--sc-sub); }
.sc .sc-topic b { font-size: inherit; color: var(--sc-ink); font-weight: 700; margin-right: 8px; }
.sc .sc-topic b::before { content: ""; display: inline-block; width: 9px; height: 9px; margin-right: 7px; background: var(--sc-red); }
.sc .sc-say { margin-top: 6px; font-size: 21px; line-height: 1.38; font-weight: 800; letter-spacing: -.01em; color: var(--sc-ink); }
.sc .sc-say em { font-style: normal; color: var(--sc-red); }
.sc .sc-key { display: flex; flex-wrap: wrap; gap: 4px 16px; margin-top: 10px; font-size: 13px; line-height: 20px; }
.sc .sc-key span { display: inline-flex; align-items: center; gap: 6px; }
.sc .sc-key svg { flex: none; }
.sc .sc-key:empty { display: none; }
.sc .sc-plot { flex: 1 1 0; min-height: 0; margin-top: 14px; }
.sc .sc-plot svg { display: block; overflow: visible; font-family: inherit; }
.sc .sc-plot text { font-family: inherit; letter-spacing: normal; }
.sc .sc-from { margin-top: 10px !important; padding-top: 8px; border-top: 1px solid var(--sc-cross); font-size: 12px; line-height: normal; font-weight: 400; color: var(--sc-sub); }
.sc .sc-tip { position: absolute; z-index: 2; padding: 6px 10px; background: var(--sc-ink); color: var(--sc-paper); font-size: 13px; line-height: 1.4; pointer-events: none; white-space: nowrap; }
.sc .sc-tip b { display: block; font-weight: 800; }
.sc [data-tip]:hover { filter: brightness(.93); }
.sc.is-bare { padding: 0; background: none; }
.sc.is-bare .sc-plot { margin-top: 0; }
.sc.is-narrow { padding: 16px 14px 12px; }
.sc.is-narrow .sc-say { font-size: 17px; }
.sc.is-pale .sc-say em { color: inherit; background: linear-gradient(transparent 58%, var(--sc-red) 58%); }
@media print { .sc { break-inside: avoid; height: auto !important; } .sc-plot { flex: none; } .sc-tip { display: none; } .sc { width: 100% !important; max-width: none !important; } .sc-plot svg { width: 100% !important; height: auto !important; max-width: 100%; max-height: 170mm; } }
</style>
</head>
<body>
<div id="chart"></div>
<script>
(() => {
// 1. 내 데이터. 바꾸는 곳은 여기뿐이다.
const spec = {
  encoding: {"x":"분기","series":"구분","y":"매출"},
  options: {"unit":"억 원","highlight":"4분기"},
  card: {"title":"분기별 계획 대비 매출","subtitle":"2026년 분기 매출(억 원), 연간은 계획 2,205에 실적 2,190","takeaway":"4분기 실적이 계획을 5.9% 웃돌아 올해 처음 계획을 달성함","source":"가상 데이터","key":"5.9%"},
  data: [
    {"분기":"1분기","구분":"계획","매출":500},
    {"분기":"1분기","구분":"실적","매출":474},
    {"분기":"2분기","구분":"계획","매출":530},
    {"분기":"2분기","구분":"실적","매출":516},
    {"분기":"3분기","구분":"계획","매출":580},
    {"분기":"3분기","구분":"실적","매출":570},
    {"분기":"4분기","구분":"계획","매출":595},
    {"분기":"4분기","구분":"실적","매출":630}
  ]
};

// 2. 그리는 코드. 고치지 않고 그대로 옮긴다.
const K = {"red":"var(--sc-red)","rose":"var(--sc-rose)","gold":"var(--sc-gold)","ink":"var(--sc-ink)","sub":"var(--sc-sub)","edge":"var(--sc-edge)","sand":"var(--sc-sand)","cross":"var(--sc-cross)","paper":"var(--sc-paper)","hatch":"url(#sc-hatch)"};
function box(x, y, w, h, tone = 'sand', label = '') {
  if (w < 0) { x += w; w = -w; }
  if (h < 0) { y += h; h = -h; }
  const line = { red: K.red, ink: K.ink, gold: K.ink }[tone] ?? K.edge;
  return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${K[tone] ?? tone}" stroke="${line}"${tip(label)}/>`;
}
function crosses(xs, ys) {
  return `<path d="${xs.flatMap(x => ys.map(y => `M${(x - 4).toFixed(1)} ${y.toFixed(1)}h8m-4 -4v8`)).join('')}" stroke="${K.cross}" fill="none"/>`;
}
function day(s) { return Date.parse(String(s).length === 7 ? s + '-01' : s) / 864e5; }
function esc(s) { const t = say(s); if (say.words && /[가-힣]/.test(t) && !say.bits?.has(t)) (say.left ??= new Set()).add(t); return t.replace(/[&<>"]/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[m]); }
function filled(c, fields, name, why = '') {
  const gone = c.rows.filter(r => fields.some(f => r[f] == null)), names = uniq(gone.map(r => r[name]).filter(v => v != null));
  if (gone.length === c.rows.length) throw new Error('자료 없음: 그릴 값이 하나도 없습니다.');
  if (gone.length) c.key(['none', `자료 없음: ${names.length ? names.slice(0, 3).join(', ') + (names.length > 3 ? ` 외 ${names.length - 3}건` : '') : `${gone.length}건`}${why}`]);
  return c.rows.filter(r => !gone.includes(r));
}
function flag(x, y, s, width, { down = false, pole = 12, left = false } = {}) {
  const w = textWidth(s, 13, 800) + 24, h = 25;
  const turn = left ? x - w >= 0 : x + w > width;
  const d = turn && x - w >= 0 ? -1 : 1, slide = d === 1 ? Math.max(0, x + w - width) : 0;
  const top = down ? y + pole : y - pole - h, x0 = x - slide;
  const tail = [[x0, top], [x0 + d * w, top], [x0 + d * (w - 7), top + h / 2], [x0 + d * w, top + h], [x0, top + h]];
  return line(x, y, x, down ? top + h : top, K.red, 2) + `<path d="${points(tail, true)}" fill="${K.red}"/>` + text(x0 + d * (w - 5) / 2, top + h / 2, s, { size: 13, weight: 800, at: 'middle', fill: 'var(--sc-on-red)' });
}
function gap(v, unit = '') { return (v > 0 ? '+' : '') + num(v, unit === '%' ? '%p' : unit); }
function hot(c, name) { return [].concat(c.o.highlight ?? []).includes(name); }
function josa(s, a, b) { const z = String(s).replace(/\)$/, '').at(-1) ?? '', k = z.charCodeAt(0) - 44032; return s + (/[LMNR013678]/.test(z) || (k >= 0 && k < 11172 && k % 28) ? a : b); }
function line(x1, y1, x2, y2, color = K.ink, width = 1, dash = '') {
  return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${width}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
}
function minus(a, b) { return a == null || b == null ? null : a - b; }
function num(v, unit = '', digits, fixed = false) {
  if (v == null || v === '' || Number.isNaN(+v)) return '자료 없음';
  return (+v).toLocaleString('ko-KR', { maximumFractionDigits: digits ?? precision(v), minimumFractionDigits: fixed ? digits : 0 }).replace(/^-0$/, '0').replace(/^(-?)(.*)$/, (_, sign, n) => sign + (unit.includes('{}') ? unit.replace('{}', () => n) : n + unit));
}
function pile(x, y, v, unit, cell, tone, label, cols) {
  const n = v / unit, k = cols ?? Math.max(1, Math.ceil(Math.sqrt(n) - 1e-9)), rows = Math.max(1, Math.ceil(n / k - 1e-9)), W = Math.min(k, Math.max(1, n)) * cell, x0 = x - W / 2, low = cols ? y : y + rows * cell / 2, edge = tone === 'red' ? K.paper : K.ink;
  const svg = Array.from({ length: Math.ceil(n - 1e-9) }, (_, i) => `<rect x="${(x0 + (i % k) * cell).toFixed(1)}" y="${(low - (Math.floor(i / k) + 1) * cell).toFixed(1)}" width="${Math.max(1.5, Math.min(1, n - i) * cell).toFixed(1)}" height="${cell.toFixed(1)}" fill="${K[tone]}" stroke="${edge}" stroke-width=".9"/>`).join('');
  return { svg: `<g${tip(label)}>${svg}</g>`, area: [x0, low - rows * cell, W, rows * cell] };
}
function places(list) { return Math.max(0, ...list.filter(v => v != null).map(precision)); }
function plate(x, y, s, o = {}) {
  const w = textWidth(s, o.size ?? 13, o.weight ?? 500) + 6, a = o.at === 'end' ? x - w + 3 : o.at === 'middle' ? x - w / 2 : x - 3;
  return `<rect x="${a.toFixed(1)}" y="${(y - 9).toFixed(1)}" width="${w.toFixed(1)}" height="18" fill="${K.paper}" pointer-events="none"/>` + text(x, y, s, o);
}
function points(list, close = false) { return 'M' + list.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L') + (close ? 'Z' : ''); }
function precision(v) {
  const a = Math.abs(v), d = (String(+(+v).toPrecision(12)).split('.')[1] ?? '').length;
  if (a >= 1000) return 0;
  if (d <= (a < 1 ? 4 : a < 100 ? 2 : 1)) return d;
  let k = 1;
  while (k < 4 && a < 1 && Math.abs(+(+v).toFixed(k) - v) > a * .05) k++;
  return k;
}
function ruled(at, from, to, y, h, tone, label, marks, upright = false) {
  const a = at(from), b = at(to), lo = Math.min(a, b), hi = Math.max(a, b);
  const body = upright ? box(y, lo, h, hi - lo, tone, label) : box(lo, y, hi - lo, h, tone, label);
  const cut = marks.map(at).filter(p => p > lo + 3 && p < hi - 3);
  return body + (cut.length ? `<path pointer-events="none" d="${cut.map(p => upright ? `M${y.toFixed(1)} ${p.toFixed(1)}h${h.toFixed(1)}` : `M${p.toFixed(1)} ${y.toFixed(1)}v${h.toFixed(1)}`).join('')}" stroke="${K.paper}" stroke-width="1.5" opacity=".75"/>` : '');
}
function ruler(x1, y1, x2, y2, s, width) {
  const band = line(x1, y1, x2, y2, K.gold, 6) + line(x1, y1, x2, y2, K.ink, 1.4);
  if (!s) return band;
  const w = textWidth(s, 12, 700) + 14, flat = Math.abs(y1 - y2) < 1;
  const x = flat ? Math.max(x1, x2) - w : Math.max(0, Math.min(width - w, x1 - w / 2)), y = flat ? y1 - 24 : Math.min(y1, y2) - 10;
  return band + `<rect x="${x.toFixed(1)}" y="${(y - (flat ? 0 : 11)).toFixed(1)}" width="${w.toFixed(1)}" height="21" fill="${K.gold}" stroke="${K.ink}"/>` + text(x + w / 2, y + (flat ? 10.5 : -.5), s, { size: 12, weight: 700, at: 'middle', fill: 'var(--sc-on-gold)' });
}
function runs(list, ok) {
  const out = [[]];
  list.forEach((v, i) => ok(v, i) ? out.at(-1).push(i) : out.push([]));
  return out.filter(r => r.length);
}
function say(s) {
  s = String(s ?? '').replace(/\{\}/g, '');
  const words = say.words, pp = words?.['%p'];
  const last = t => pp ? t.split('%p').join(pp) : t; // %p는 다른 말을 다 옮긴 뒤에 바꾼다
  if (!words || !/[가-힣]/.test(s)) return last(s);
  if (s.includes('|')) return s.split('|').map(say).join('|');
  if (say.from !== words) {
    say.from = words; say.memo = new Map();
    say.rules = Object.keys(words).filter(k => k.includes('{}')).sort((a, b) => b.replace(/\{\}/g, '').length - a.replace(/\{\}/g, '').length).map(k => [new RegExp(`^${k.split('{}').map(q => q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('(.+?)')}$`), words[k]]);
    say.plain = Object.keys(words).filter(k => !k.includes('{}')).sort((a, b) => b.length - a.length);
  }
  if (say.memo.has(s)) return say.memo.get(s);
  let out = words[s];
  if (out == null) for (const [rule, to] of say.rules) { const m = s.match(rule); if (m) { let n = 0; out = to.replace(/\{(\d?)\}/g, (_, k) => say(m[k || ++n])); break; } }
  out ??= say.plain.reduce((t, k) => t.split(k).join(words[k]), s);
  out = last(out);
  say.memo.set(s, out);
  return out;
}
function scale(a, b, from, to) { return v => from + (v - a) / (b - a || 1) * (to - from); }
function shortDate(s, year = false) {
  const m = String(s).match(/^(\d{2})(\d{2})-(\d\d)(?:-(\d\d))?$/);
  if (!m) return year ? String(s).replace(/^\d\d(\d\d)년 ?(\d\d?)(분기|월)$/, (_, y, q, k) => `'${y}.${q}${k === '분기' ? 'Q' : ''}`) : String(s);
  return year ? `'${m[2]}.${+m[3]}${m[4] ? `.${+m[4]}` : ''}` : `${+m[3]}월${m[4] ? ` ${+m[4]}일` : ''}`;
}
function skipped(c, gone, say = '비워 둠') { if (gone.length) c.key(['none', `빠진 때: ${gone.slice(0, 3).map(s => shortDate(s, true)).join(', ')}${gone.length > 3 ? ` 외 ${gone.length - 3}곳` : ''}. ${say}`]); }
function text(x, y, s, { size = 13, weight = 500, at = 'start', fill = K.ink, halo = false } = {}) {
  const rows = Array.isArray(s) ? s : [s], step = size * 1.25;
  // 덱의 CSS(svg text { fill })가 속성을 이기므로 모양은 모두 인라인 style로 적는다
  const css = `font-size:${size}px;font-weight:${weight};text-anchor:${at};fill:${fill}${halo ? `;stroke:${K.paper};stroke-width:4px;stroke-linejoin:round;paint-order:stroke` : ''}`;
  return rows.map((r, i) => `<text x="${x.toFixed(1)}" y="${(y + (i - (rows.length - 1) / 2) * step).toFixed(1)}" dy=".35em" style="${css}">${esc(r)}</text>`).join('');
}
function textWidth(s, size = 13, weight = 600) {
  const pen = textWidth.pen ??= document.createElement('canvas').getContext('2d');
  pen.font = `${weight} ${size}px ${textWidth.face ?? '"Pretendard Variable", Pretendard, "SL Malgun", "Apple SD Gothic Neo", "Malgun Gothic", sans-serif'}`;
  return pen.measureText(say(s)).width;
}
function ticks(min, max, count = 4) {
  const raw = (max - min || 1) / count, unit = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 5, 10].map(m => m * unit).find(s => s >= raw * .99);
  const out = [];
  for (let v = Math.ceil(min / step - 1e-9) * step; v <= max + step * 1e-6; v += step) out.push(+v.toFixed(10));
  return out;
}
function timeAxis(list) {
  const raw = uniq(list), two = v => String(v).padStart(2, '0');
  if (raw.length > 1 && raw.every(s => /^\d{4}-\d\d-\d\d$/.test(s))) {
    const xs = raw.sort(), n = xs.map(day), step = Math.min(...n.slice(1).map((v, i) => v - n[i])), iso = d => new Date(d * 864e5).toISOString().slice(0, 10), rest = d => [0, 6].includes(new Date(d * 864e5).getUTCDay()), weekend = n.some(rest), many = (n.at(-1) - n[0]) / step;
    const all = many <= 400 && n.every(v => (v - n[0]) % step === 0) ? Array.from({ length: many + 1 }, (_, i) => n[0] + i * step).filter(d => step > 1 || weekend || !rest(d) || n.includes(d)).map(iso) : xs, years = xs[0].slice(0, 4) !== xs.at(-1).slice(0, 4);
    return { xs: all, at: i => (day(all[i]) - n[0]) / (n.at(-1) - n[0]), names: all.map(s => shortDate(s, years)), gone: all.filter(s => !xs.includes(s)) };
  }
  const kinds = [[/^(\d{4})-(\d\d)$/, 12, (y, q) => `${y}-${two(q)}`], [/^(\d{4})년 ?([1-4])분기$/, 4, (y, q) => `${y}년 ${q}분기`], [/^()([1-4])분기$/, 4, (y, q) => `${q}분기`], [/^(\d{4})년 ?(\d\d?)월$/, 12, (y, q) => `${y}년 ${q}월`], [/^()(\d\d?)월$/, 12, (y, q) => `${q}월`], [/^()(\d+)주차$/, 1e4, (y, q) => `${q}주차`], [/^()(\d{4})년$/, 1e4, (y, q) => `${q}년`]];
  const kind = kinds.find(k => raw.every(s => k[0].test(s))), order = s => { const m = String(s).match(kind[0]); return m[1] * kind[1] + +m[2]; };
  if (kind && kind[0].source.startsWith('^(\\d{4})')) raw.sort((a, b) => order(a) - order(b));
  const n = kind ? raw.map(order) : [], step = Math.min(...n.slice(1).map((v, i) => v - n[i]));
  if (!kind || raw.length < 2 || step < 1) return { xs: raw, at: i => i / (raw.length - 1 || 1), names: raw.map(s => shortDate(s)), gone: [] };
  const same = raw.length > 2 && n.every(v => (v - n[0]) % step === 0) && (n.at(-1) - n[0]) / step < 400, all = same ? Array.from({ length: (n.at(-1) - n[0]) / step + 1 }, (_, i) => { const v = n[0] + i * step, y = Math.ceil(v / kind[1]) - 1; return raw[n.indexOf(v)] ?? kind[2](y, v - y * kind[1]); }) : raw;
  const years = all[0].slice(0, 4) !== all.at(-1).slice(0, 4);
  return { xs: all, at: i => (order(all[i]) - n[0]) / (n.at(-1) - n[0]), names: all.map(s => shortDate(s, years)), gone: all.filter(s => !raw.includes(s)) };
}
function tip(s) { return s ? ` data-tip="${esc(s)}"` : ''; }
function trail(list, color = K.edge, width = 2, dash = '') {
  const runs = [[]];
  for (const p of list) p[1] == null || Number.isNaN(p[1]) ? runs.push([]) : runs.at(-1).push(p);
  return runs.filter(r => r.length).map(r => r.length === 1
    ? `<circle cx="${r[0][0].toFixed(1)}" cy="${r[0][1].toFixed(1)}" r="${width + 1}" fill="${color}"/>`
    : `<path d="${points(r)}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`).join('');
}
function uniq(list) { return [...new Set(list)]; }
function wrap(s, width, size = 13, weight = 600, max = 2) {
  s = say(s);
  const out = [''];
  for (const word of String(s).split(' ')) {
    const last = out.at(-1), next = last ? last + ' ' + word : word;
    if (textWidth(next, size, weight) <= width) { out[out.length - 1] = next; continue; }
    if (last) out.push('');
    // 붙여 쓴 긴 이름은 본부, 센터 같은 말 앞에서 끊고, 한 글자만 남기지 않는다
    const end = word.match(/^(.{2,}?)(사업본부|추진단|사업부|본부|부문|센터|지점|하우스|시스템|엔지니어링|소프트웨어|머티리얼즈|로지스틱스|이노베이션|솔루션)$/)?.slice(1);
    if (end && end.every(q => textWidth(q, size, weight) <= width)) { out[out.length - 1] = end[0]; out.push(end[1]); continue; }
    let piece = '';
    for (const ch of word) {
      if (piece && textWidth(piece + ch, size, weight) > width) { out[out.length - 1] = piece; out.push(''); piece = ''; }
      piece += ch;
    }
    const up = out.at(-2);
    if (piece.length === 1 && up?.length > 3 && word.endsWith(up + piece)) { out[out.length - 2] = up.slice(0, -1); piece = up.at(-1) + piece; }
    out[out.length - 1] = piece;
  }
  if (say.words && /[가-힣]/.test(s)) { (say.left ??= new Set()).add(s); out.forEach(q => q !== s && (say.bits ??= new Set()).add(q)); }
  if (out.length <= max) return out;
  const cut = out.slice(0, max);
  let end = cut[max - 1];
  const tail = String(s).match(/\d+\S{0,2}$/)?.[0] ?? '', rest = tail.length < 6 && textWidth('가…' + tail, size, weight) < width ? '…' + tail : '…';
  while (end && textWidth(end + rest, size, weight) > width) end = end.slice(0, -1);
  cut[max - 1] = end.trimEnd() + rest;
  (wrap.cut ??= []).push([cut[max - 1], String(s)]);
  return cut;
}
function framed(c, { xs, find, base, last, lit, strip, picks }) {
  const { w, h, u } = c, pairs = xs.map(x => ({ x, p: find(x, base) ?? null, v: find(x, last) ?? null, on: lit(x) })), all = pairs.flatMap(q => [q.p, q.v]).filter(v => v != null), lo = Math.min(0, ...all), hi = Math.max(0, ...all), gw = w / xs.length, wide = Math.max(...all.map(v => textWidth(num(v), 14, 800))), diff = c.o.diff !== false, flat = !strip && gw < wide + 8, dv = v => gap(v, u === '%' ? '%' : '');
  const unitFor = px => { const span = hi - lo || 1; for (let k = Math.max(3, Math.floor(px / 13)); k > 2; k--) { const t = ticks(lo, hi, k), s = t[1] - t[0]; if (s / span * px >= 11) return s; } return span; };
  const over = q => q.p == null || q.v == null ? false : q.p * q.v < 0 ? q.v > q.p : Math.abs(q.v) > Math.abs(q.p);
  const draw = (q, at, side, size, unit, upright) => {
    const say = `${q.x} ${last}|${num(q.v, u)}${q.p == null ? '' : `, ${base} ${num(q.p, u)}`}`, same = q.p != null && q.v != null && q.p * q.v >= 0, body = q.on ? 'rose' : 'sand', more = q.on ? 'red' : 'ink', pad = 5, a = at(0), b = at(q.p ?? 0), t0 = Math.min(a, b), len = Math.abs(a - b);
    let out = q.p == null ? '' : `<rect x="${(upright ? side : t0).toFixed(1)}" y="${(upright ? t0 : side).toFixed(1)}" width="${(upright ? size : len).toFixed(1)}" height="${(upright ? len : size).toFixed(1)}" fill="${K.paper}" stroke="${K.ink}" stroke-width="1.6"${tip(`${q.x} ${base}|${num(q.p, u)}`)}/>`;
    if (q.v != null && q.v !== 0) {
      const full = same && over(q);
      out += q.p == null || full || !same ? '' : (() => { const m = at(q.v), n = Math.abs(m - b); return n < 14 ? '' : `<rect x="${(upright ? side + pad : Math.min(m, b) + 2).toFixed(1)}" y="${(upright ? Math.min(m, b) + 2 : side + pad).toFixed(1)}" width="${(upright ? size - pad * 2 : n - 4).toFixed(1)}" height="${(upright ? n - 4 : size - pad * 2).toFixed(1)}" fill="none" stroke="${q.on ? K.red : K.edge}" stroke-width="${q.on ? 2 : 1.3}" stroke-dasharray="4 3" pointer-events="none"/>`; })();
      out += wall(at, 0, full ? q.p : q.v, side + pad, size - pad * 2, unit, same || q.p == null ? body : over(q) ? more : body, say, upright) + (full ? wall(at, q.p, q.v, side + pad, size - pad * 2, unit, more, say, upright) : '');
    }
    // 틀의 끝을 굵게 그어 계획의 자리를 못 박는다
    if (q.p) out += upright ? line(side - 5, b, side + size + 5, b, K.ink, 3) : line(b, side - 4, b, side + size + 4, K.ink, 3);
    return out;
  };
  const key = unit => c.key(['paper', `빈 틀은 ${base}`], ['sand', `벽돌은 ${last}. 한 단이 ${num(unit, u)}`], pairs.some(q => q.on) ? ['red', `${picks.length && pairs.filter(over).every(q => q.on) ? '틀을 넘친 몫' : '강조한 차이'}`] : pairs.some(over) && ['ink', '틀을 넘친 몫']);
  let out = '';
  if (flat) {
    const left = Math.min(w * .3, Math.max(...xs.map(n => textWidth(n, 13, 700))) + 12), room = wide + 12, tail = diff ? Math.max(...pairs.map(q => textWidth(dv(minus(q.v, q.p)), 13, 800))) + 14 : 0, x = scale(lo, hi, left + (lo < 0 ? room : 0), w - room - tail), step = h / xs.length, size = Math.min(34, step - 8), unit = unitFor(Math.abs(x(hi) - x(lo)));
    c.room(xs.length * 34); key(unit);
    if (diff) c.key(['note', `오른쪽 끝은 ${last}에서 ${josa(base, '을', '를')} 뺀 값`]);
    pairs.forEach((q, i) => {
      const y = step * (i + .5), d = minus(q.v, q.p), far = Math.max(q.v ?? 0, q.p ?? 0, 0);
      out += (i ? line(0, step * i, w, step * i, K.cross) : '') + text(left - 8, y, wrap(q.x, left - 10, 13, 700), { weight: hot(c, q.x) ? 800 : 600, at: 'end' }) + draw(q, x, y - size / 2, size, unit, false) + text(q.v == null ? x(far) + 8 : q.v < 0 && far === 0 ? x(Math.min(q.v, q.p ?? 0)) - 8 : x(far) + 8, y, q.v == null ? '자료 없음' : num(q.v), { size: q.v == null ? 12 : 13, weight: q.v == null ? 500 : 800, at: q.v < 0 && far === 0 ? 'end' : 'start', fill: q.v == null ? K.sub : K.ink });
      if (diff && d != null) out += text(w, y, dv(d), { weight: 800, at: 'end', fill: q.on ? K.red : K.sub });
    });
    return out + line(x(0), 0, x(0), h, K.ink, 2);
  }
  const fs = Math.max(...xs.map(x => textWidth(x, 14, 700))) > gw - 6 ? 12 : 14, tight = xs.some(x => String(x).split(' ').some(q => textWidth(q, fs, 700) > gw - 4)), lines = xs.map(x => wrap(tight ? shortDate(x, true) : x, gw - 4, fs, 700, 3)), foot = Math.max(...lines.map(l => l.length)) * fs * 1.25 + (diff ? 30 : 0);
  if (strip) { c.room(strip + foot + 190); out += rateStrip(c, xs, gw, 0, strip); }
  const y = scale(lo, hi, h - 12 - foot - (lo < 0 ? 34 : 0), strip + (c.o.flag ? 46 : 42)), size = Math.max(22, Math.min(104, gw * .66)), unit = unitFor(Math.abs(y(hi) - y(lo))), named = Math.max(...pairs.map(q => textWidth(`${base} ${num(q.p)}`, 12, 500))) < gw - 4;
  key(unit);
  if (!named) c.key(['note', `작은 숫자는 ${base}`]);
  if (diff) c.key(['note', `맨 아래는 ${last}에서 ${josa(base, '을', '를')} 뺀 값`]);
  pairs.forEach((q, i) => {
    const mid = gw * (i + .5), top = y(Math.max(0, q.p ?? 0, q.v ?? 0)), low = y(Math.min(0, q.p ?? 0, q.v ?? 0)), under = Math.max(q.p ?? 0, q.v ?? 0) <= 0 && Math.min(q.p ?? 0, q.v ?? 0) < 0, d = minus(q.v, q.p), plan = q.p == null ? '' : `${named ? `${base} ` : ''}${num(q.p)}`;
    out += draw(q, y, mid - size / 2, size, unit, true);
    if (q.on && c.o.flag && !under) out += flag(mid, top, c.o.flag, w, { pole: 8 }) + (plan ? plate(mid, y(Math.max(0, q.p)) + 16, plan, { size: 12, at: 'middle' }) : '');
    else out += text(mid, under ? low + 13 : top - (plan ? 28 : 13), q.v == null ? (gw < 60 ? '없음' : '자료 없음') : num(q.v), { size: q.v == null || wide > gw - 4 ? 12 : 15, weight: q.v == null ? 500 : 800, at: 'middle', fill: q.v == null ? K.sub : K.ink }) + (plan ? text(mid, under ? low + 28 : top - 12, plan, { size: 12, at: 'middle', fill: K.sub }) : '');
    out += text(mid, h - 2 - foot + lines[i].length * fs * .625, lines[i], { size: fs, weight: hot(c, q.x) ? 800 : 600, at: 'middle' });
    if (diff) out += box(gw * i + 3, h - 25, gw - 6, 24, q.on && d != null && (picks.length || d > 0) ? 'red' : 'paper') + text(mid, h - 12.5, d == null ? (gw < 60 ? '없음' : '자료 없음') : dv(d), { size: gw < 60 ? 12 : 14, weight: 800, at: 'middle', fill: q.on && d != null && (picks.length || d > 0) ? 'var(--sc-on-red)' : K.ink });
  });
  return out + line(0, y(0), w, y(0), K.ink, 2);
}
function groupedBar(c) {
  const { w, h, rows, e, u } = c, xs = uniq(rows.map(r => r[e.x])), ss = e.series ? uniq(rows.map(r => r[e.series])) : [e.y], picks = xs.filter(x => hot(c, x)), star = ss.find(s => hot(c, s)), last = star ?? ss.at(-1), lit = x => picks.length ? hot(c, x) : star != null;
  skipped(c, timeAxis(xs).gone, '막대에 넣지 않음');
  const find = (x, s) => rows.find(r => r[e.x] === x && (!e.series || r[e.series] === s))?.[e.y];
  if (ss.length === 2) return framed(c, { xs, find, base: ss.find(s => s !== last), last, lit, picks, strip: e.rate ? Math.min(84, h * .28) : 0 });
  const all = rows.map(r => r[e.y]).filter(v => v != null), lo = Math.min(0, ...all), hi = Math.max(0, ...all), marks = ticks(lo, hi, 5);
  const tone = s => s === last ? 'sand' : ['hatch', 'ink', 'paper'][ss.indexOf(s) % 3], strip = e.rate ? Math.min(84, h * .28) : 0;
  c.key(...(e.series || c.o.highlight != null ? ss.filter(s => picks.length || s !== star).map(s => [tone(s), s]) : []), c.o.highlight != null && ['red', `${picks.join(', ')} ${last}`.trim()], ss.length > 4 && ['none', '계열이 4개를 넘어 무늬가 되풀이됨']);
  let out = '';
  const wide = Math.max(...all.map(v => textWidth(num(v), 14, 800))), gw = w / xs.length;
  if (!strip && gw * .78 / ss.length < wide * .87 + 5) {
    const left = Math.min(w * .3, Math.max(...xs.map(n => textWidth(n, 13, 700))) + 12), room = wide + 12, x = scale(lo, hi, left + (lo < 0 ? room : 0), w - room), step = h / xs.length, bh = (step - 8) / ss.length;
    xs.forEach((n, i) => {
      const top = step * i + 4;
      out += text(left - 8, top + (step - 8) / 2, wrap(n, left - 10, 13, 700), { weight: hot(c, n) ? 800 : 600, at: 'end' });
      ss.forEach((s, k) => {
        const v = find(n, s), y = top + bh * (k + .5), on = s === last && lit(n);
        if (v == null) { out += bh > 11 ? text(x(0) + 6, y, '자료 없음', { size: 12, fill: K.sub }) : ''; return; }
        out += ruled(x, 0, v, y - bh * .42, bh * .84, on ? 'red' : tone(s), `${n} ${s}|${num(v, u)}`, marks) + (bh > 11 || s === last ? text(x(v) + (v < 0 ? -6 : 6), y, num(v), { size: 12, weight: s === last ? 800 : 500, at: v < 0 ? 'end' : 'start', fill: s === last ? K.ink : K.sub }) : '');
      });
      if (i) out += line(0, step * i, w, step * i, K.cross);
    });
    return out + line(x(0), 0, x(0), h, K.ink, 2);
  }
  const fs = Math.max(...xs.map(x => textWidth(x, 14, 700))) > gw - 6 ? 12 : 14, tight = xs.some(x => String(x).split(' ').some(q => textWidth(q, fs, 700) > gw - 4)), lines = xs.map(x => wrap(tight ? shortDate(x, true) : x, gw - 4, fs, 700, 3)), foot = Math.max(...lines.map(l => l.length)) * fs * 1.25;
  if (strip) c.room(strip + foot + 190);
  const y = scale(lo, hi, h - 12 - foot - (lo < 0 ? 18 : 0), strip + (c.o.flag ? 46 : 26)), bw = Math.min(64, gw * .78 / ss.length), size = wide > bw - 2 ? 12 : 14;
  if (strip) out += rateStrip(c, xs, gw, 0, strip);
  xs.forEach((x, i) => {
    const mid = gw * (i + .5);
    ss.forEach((s, k) => {
      const v = find(x, s), bx = mid + (k - ss.length / 2) * bw, on = s === last && lit(x);
      if (v == null) { out += text(bx + bw / 2, y(0) - 18, bw < 56 ? ['자료', '없음'] : '자료 없음', { size: 12, at: 'middle', fill: K.sub }); return; }
      out += ruled(y, 0, v, bx + 2, bw - 4, on ? 'red' : tone(s), `${x} ${s}|${num(v, u)}`, marks, true);
      out += on && c.o.flag ? flag(bx + bw / 2, y(v), c.o.flag, w, { pole: 8 }) : text(bx + bw / 2, y(v) + (v < 0 ? 12 : -12), num(v), { size, weight: s === last ? 800 : 500, at: 'middle', fill: s === last ? K.ink : K.sub });
    });
    out += text(mid, h - 2 - foot + lines[i].length * fs * .625, lines[i], { size: fs, weight: hot(c, x) ? 800 : 600, at: 'middle' });
  });
  return out + line(0, y(0), w, y(0), K.ink, 2);
}
function rateStrip(c, xs, gw, top, h) {
  const { rows, e, o } = c, of = (x, s) => rows.find(r => r[e.x] === x && r[e.rate] != null && (s == null || r[e.series] === s))?.[e.rate] ?? null, ss = e.series ? uniq(rows.filter(r => r[e.rate] != null).map(r => r[e.series])) : [];
  // 같은 자리에서 계열마다 비율이 다르면 계열마다 선을 따로 긋는다
  const split = ss.length > 1 && xs.some(x => new Set(ss.map(s => of(x, s)).filter(v => v != null)).size > 1), sets = split ? ss : [null], u = o.rateUnit ?? '%', known = xs.flatMap(x => sets.map(s => of(x, s))).filter(v => v != null), d = places(known);
  if (!known.length) return text(0, top + 9, `${o.rateLabel ?? e.rate} 자료 없음`, { size: 12, fill: K.sub });
  if (split) c.key(['line-ink', `${o.rateLabel ?? e.rate} ${ss.at(-1)}`], ['line-edge', `${o.rateLabel ?? e.rate} ${ss.slice(0, -1).join(', ')}`]);
  const y = scale(Math.min(...known), Math.max(...known), top + h - (split ? 24 : 12), top + 40);
  return `<rect x="0" y="${top}" width="${c.w}" height="${h}" fill="${K.sand}" opacity=".35"/>` + text(8, top + 12, o.rateLabel ?? e.rate, { size: 12, weight: 700 }) + sets.map((s, k) => {
    const last = k === sets.length - 1, v = xs.map(x => of(x, s)), p = v.map((q, i) => [gw * (i + .5), q == null ? null : y(q)]);
    return trail(p, last ? K.ink : K.edge, last ? 2.5 : 2) + p.map(([a, b], i) => { if (b == null) return last ? text(a, top + h - 14, '자료 없음', { size: 12, at: 'middle', fill: K.sub }) : ''; const on = last && hot(c, xs[i]), rival = split ? sets.filter(q => q !== s).map(q => of(xs[i], q)).filter(q => q != null) : [], under = rival.length && v[i] < Math.max(...rival); return `<rect x="${(a - 5).toFixed(1)}" y="${(b - 5).toFixed(1)}" width="10" height="10" fill="${on ? K.red : last ? K.ink : K.edge}"/>` + text(a, b + (under ? 15 : -15), num(v[i], u, d, true), { size: last ? 13 : 12, weight: on ? 800 : last ? 700 : 500, at: 'middle', halo: true }); }).join('');
  }).join('');
}
function wall(at, from, to, side, size, unit, tone, label, upright) {
  const lo = Math.min(from, to), hi = Math.max(from, to), pen = tone === 'red' ? K.paper : K.edge, first = Math.floor(lo / unit + 1e-9), last = Math.ceil(hi / unit - 1e-9);
  const body = upright ? box(side, Math.min(at(lo), at(hi)), size, Math.abs(at(hi) - at(lo)), tone, label) : box(Math.min(at(lo), at(hi)), side, Math.abs(at(hi) - at(lo)), size, tone, label);
  let d = '';
  for (let k = first; k < last; k++) {
    const a = at(Math.max(lo, k * unit)), b = at(Math.min(hi, (k + 1) * unit)), cuts = k % 2 ? [.25, .75] : [.5];
    if (Math.abs(b - a) > 3) d += cuts.map(q => upright ? `M${(side + size * q).toFixed(1)} ${a.toFixed(1)}V${b.toFixed(1)}` : `M${a.toFixed(1)} ${(side + size * q).toFixed(1)}H${b.toFixed(1)}`).join('');
    if (k > first) d += upright ? `M${side.toFixed(1)} ${a.toFixed(1)}h${size.toFixed(1)}` : `M${a.toFixed(1)} ${side.toFixed(1)}v${size.toFixed(1)}`;
  }
  return body + (d ? `<path pointer-events="none" d="${d}" stroke="${pen}" stroke-width="1" fill="none"/>` : '');
}
function bubble(c) {
  const tall = c.w < 480, rows = filled(c, [c.e.x, c.e.y, c.e.size], c.e.label).sort((a, b) => b[c.e.size] - a[c.e.size]), book = tall ? roster(rows.map((q, i) => ({ n: i + 1, s: q[c.e.label], v: num(q[c.e.size]), on: hot(c, q[c.e.label]) })), c.w) : null, whole = c.h, tiny = [];
  // 좁은 화면에서는 더미에 번호만 달고 이름과 크기는 아래 목록에 적는다
  if (book) { c.room(book.h + 250); c = { ...c, h: c.h - Math.min(book.h, c.h * .5) }; }
  const { w, h, e, u, o } = c, top = rows[0][e.size];
  if (rows.at(-1)[e.size] < 0 || !top) throw new Error('크기가 될 값에 음수가 있거나 모두 0입니다. 음수는 넓이로 그릴 수 없으니 막대 차트나 산점도를 쓰세요.');
  const { x, y, svg } = plane(c, rows.map(r => r[e.x]), rows.map(r => r[e.y]), 46, w < 480 ? .2 : .13), R = Math.min(w, h) * (w < 480 ? .085 : .13), t = ticks(0, top, w < 480 ? 16 : 26), unit = t[1] - t[0], small = Math.min(1, ...rows.filter(q => q[e.x]).map(q => Math.abs(x(q[e.x]) - x(0)) / (R * .89 * Math.sqrt(q[e.size] / top) + 2))), base = Math.sqrt(Math.PI * R * R / (top / unit)) * Math.max(.6, small),
    // 더미는 넓이가 크기인 정사각형이다. 모눈 한 칸이 단위 하나다
    pile = (X, Y, v, one, side, kind, title) => { const s = Math.max(3, side * Math.sqrt(v / one)), a = X - s / 2, b = Y - s / 2, steps = Array.from({ length: Math.ceil(s / side - .02) - 1 }, (_, i) => side * (i + 1)); return { area: [a, b, s, s], svg: box(a, b, s, s, kind, title) + steps.map(d => line(a, b + s - d, a + s, b + s - d, kind === 'red' ? K.paper : K.edge, .8) + line(a + d, b, a + d, b + s, kind === 'red' ? K.paper : K.edge, .8)).join('') }; },
    fit = k => rows.map(q => pile(x(q[e.x]), y(q[e.y]), q[e.size], unit, base * k, 'sand', '').area), clash = l => l.some((a, i) => l.some((b, j) => j > i && a[0] < b[0] + b[2] && b[0] < a[0] + a[2] && a[1] < b[1] + b[3] && b[1] < a[1] + a[3])), cell = base * ([1, .9, .8, .7, .6].find(k => !clash(fit(k))) ?? .8), xu = o.xUnit ?? '', yu = o.yUnit ?? '', below = rows.some(q => q[e.x] < 0);
  c.key(['sand', `모눈 한 칸이 ${e.size} ${num(unit, u)}`], tall && ['note', `이름 옆 숫자는 ${e.size}(${u.trim()})`]);
  let out = (below ? `<rect x="46" y="24" width="${(Math.min(w, x(0)) - 46).toFixed(1)}" height="${h - 68}" fill="${K.hatch}" opacity=".45"/>` : '') + svg, names = '';
  if (below && x(0) <= w) out += ruler(x(0), 24, x(0), h - 44, `${c.e.x} 0`, w);
  // 겹치는 더미는 빈 자리로 조금 밀고, 제자리를 점으로 이어 둔다
  const set = [], moved = rows.map((q, i) => {
    const [a, b, bw, bh] = pile(x(q[e.x]), y(q[e.y]), q[e.size], unit, cell, 'sand', '').area, ring = [[0, 0], ...[12, 24, 36, 48, 60, 80].flatMap(d => [[1, 0], [-1, 0], [0, -1], [0, 1], [.7, -.7], [-.7, -.7], [.7, .7], [-.7, .7]].map(([p, r]) => [p * d, r * d]))];
    const go = ring.find(([p, r]) => (!p && !r || a + p > 48 && a + p + bw < w && b + r > 26 && b + r + bh < h - 46) && !set.some(z => a + p < z[0] + z[2] + 2 && z[0] < a + p + bw + 2 && b + r < z[1] + z[3] + 2 && z[1] < b + r + bh + 2)) ?? [0, 0];
    set.push([a + go[0], b + go[1], bw, bh]);
    return go;
  });
  if (moved.some(([p, r]) => p || r)) c.key(['note', '겹친 네모는 옆으로 밀고 제자리를 검은 점으로 이음']);
  // 더미 한가운데의 흰 점이 그 제품의 가로세로 자리다
  const pins = rows.map((q, i) => { const [p, r] = moved[i], X = x(q[e.x]), Y = y(q[e.y]); return p || r ? line(X, Y, X + p, Y + r, K.ink, 1.2) + `<circle cx="${X.toFixed(1)}" cy="${Y.toFixed(1)}" r="3" fill="${K.ink}"/>` : `<circle cx="${X.toFixed(1)}" cy="${Y.toFixed(1)}" r="3.4" fill="${K.paper}" stroke="${K.ink}" stroke-width="1.6"/>`; }).join('');
  const piles = rows.map((q, i) => pile(x(q[e.x]) + moved[i][0], y(q[e.y]) + moved[i][1], q[e.size], unit, cell, hot(c, q[e.label]) ? 'red' : 'sand', `${q[e.label]}|${e.x} ${num(q[e.x], xu)}, ${e.y} ${num(q[e.y], yu)}, ${e.size} ${num(q[e.size], u)}`)), used = piles.map(p => p.area).concat(below ? [[x(0) - 3, 0, 6, h]] : []);
  rows.forEach((q, i) => {
    const [a, b, bw, bh] = piles[i].area, full = q[e.label], on = hot(c, full), list = tall ? [String(i + 1)] : [wrap(full, w * .34, 13, 800, 1)[0], num(q[e.size], u)], tw = Math.max(...list.map(s => textWidth(s, 13, 800))), hh = list.length * 8;
    // 이름은 더미의 네 변 가운데 빈 쪽에 바짝 붙인다
    const best = [[a + bw + 6, b + bh / 2, 0], [a - tw - 6, b + bh / 2, 1], [a + bw / 2 - tw / 2, b + bh + 4 + hh, 2], [a + bw / 2 - tw / 2, b - 4 - hh, 3], [a, b + bh + 4 + hh, 4], [a + bw - tw, b - 4 - hh, 5], [a + bw + 6, b, 6], [a + bw + 6, b + bh, 7], [a - tw - 6, b, 8], [a - tw - 6, b + bh, 9], ...(below && q[e.x] < 0 ? [[Math.min(a, x(0) - tw - 6), b + bh + 4 + hh, 1], [Math.min(a, x(0) - tw - 6), b - 4 - hh, 1.5]] : []), ...[-44, -28, 28, 44].flatMap(d => [[a + bw + 14, b + bh / 2 + d, 14], [a - tw - 14, b + bh / 2 + d, 15]])].map(([p, r, k]) => [p, r, (p < 48 || p + tw > w || r < 40 || r > h - 62 ? 60 : 0) + used.filter((z, j) => j !== i && p - 2 < z[0] + z[2] && p + tw + 2 > z[0] && r - hh < z[1] + z[3] && r + hh > z[1]).length * 20 + (below && q[e.x] < 0 && p + tw / 2 > x(0) ? 18 : 0) + k]).reduce((m, s) => s[2] < m[2] ? s : m);
    if (!tall && !on && best[2] >= 20) {
      // 이름이 들어갈 자리가 없으면 번호를 지시선으로 더미 밖에 뺀다
      const no = String(i + 1), nw = textWidth(no, 12, 800), r = Math.max(bw, bh) / 2, p = seat(a + bw / 2, b + bh / 2, r, nw, used.filter((_, j) => j !== i), [50, 28, w, h - 50]);
      tiny.push(`${no} ${full} ${num(q[e.size], u)}`); used.push([p.a, p.b - 8, nw, 16]);
      names += p.lead + text(p.a, p.b, no, { size: 12, weight: 800, halo: true }); return;
    }
    best[1] = Math.max(hh + 2, Math.min(h - hh - 2, best[1]));
    used.push([best[0], best[1] - hh, tw, hh * 2]);
    if (best[0] > a + bw + 10 || best[0] + tw < a - 10) names += best[0] > a ? line(a + bw, b + bh / 2, best[0] - 2, best[1], K.edge) : line(a, b + bh / 2, best[0] + tw + 2, best[1], K.edge);
    names += text(best[0], best[1] - hh + 8, list[0], { weight: on ? 800 : 700, halo: true }) + (list[1] ? text(best[0], best[1] + 8, list[1], { size: 12, weight: on ? 800 : 500, halo: true }) : '');
  });
  if (tiny.length) c.key(['note', `번호로 적은 곳: ${tiny.slice(0, 8).join(', ')}${tiny.length > 8 ? ` 외 ${tiny.length - 8}곳` : ''}`]);
  return out + rows.map((q, i) => [hot(c, q[e.label]), piles[i].svg]).sort((a, b) => a[0] - b[0]).map(p => p[1]).join('') + pins + names + (book ? book.draw(whole - book.h) : '');
}
function plane(c, xs, ys, left = 46, room = .1, foot = false) {
  const { w, h, o } = c, px = (Math.max(...xs) - Math.min(...xs)) * room || Math.abs(xs[0]) * .5 || 1, py = (Math.max(...ys) - Math.min(...ys)) * room * 1.2 || Math.abs(ys[0]) * .5 || 1, xt = ticks(Math.min(...xs) - px, Math.max(...xs) + px, w < 480 ? 4 : 6), least = foot ? 0 : Math.min(...ys) - py, yt = ticks(least, Math.max(...ys) + py, 5);
  const x = scale(Math.min(...xs) - px, Math.max(...xs) + px, left, w), y = scale(least, Math.max(...ys) + py, h - 44, 24);
  const svg = crosses(xt.map(x), yt.map(y)) + xt.map(t => text(x(t), h - 30, num(t), { size: 12, at: 'middle', fill: K.sub })).join('') + yt.map(t => text(left - 8, y(t), num(t), { size: 12, at: 'end', fill: K.sub })).join('') + line(left, h - 44, w, h - 44, K.ink, 2) + line(left, 24, left, h - 44, K.ink, 2) + text(w, h - 10, o.xLabel ?? c.e.x, { weight: 700, at: 'end' }) + (name => { const near = o.refX?.label && x(o.refX.value) - textWidth(o.refX.label, 12, 700) / 2 - 12 < textWidth(name, 13, 700); if (near) c.key(['note', `세로축은 ${name}`]); return near ? '' : text(0, 9, name, { weight: 700 }); })(o.yLabel ?? c.e.y);
  return { x, y, svg };
}
function roster(list, w) {
  const two = list.every(p => textWidth(`${p.n} ${p.s} ${p.v}`, 12, 700) < w / 2 - 20), cols = two ? 2 : 1, lines = Math.ceil(list.length / cols), cw = w / cols;
  return { h: lines * 17 + 6, draw: y => list.map((p, i) => { const X = Math.floor(i / lines) * cw, Y = y + 12 + (i % lines) * 17, vw = p.v ? textWidth(p.v, 12, 700) + 6 : 0; return text(X, Y, p.n, { size: 12, weight: 800, fill: p.on ? K.red : K.ink }) + text(X + 18, Y, wrap(p.s, cw - 32 - vw, 12, 700, 1), { size: 12, weight: p.on ? 800 : 500 }) + (p.v ? text(X + cw - (two ? 14 : 0), Y, p.v, { size: 12, weight: p.on ? 800 : 600, at: 'end' }) : ''); }).join('') };
}
function seat(X, Y, d, tw, taken, [x0, y0, x1, y1]) {
  const all = [5, 18, 32, 48].flatMap(far => [0, 6, 3, 9, 1, 11, 5, 7, 2, 10, 4, 8].map((k, rank) => {
    const t = k * Math.PI / 6, cos = Math.cos(t), sin = Math.sin(t), a = X + cos * (d + far) - (cos < -.3 ? tw : cos > .3 ? 0 : tw / 2), b = Y + sin * (d + far + (Math.abs(cos) < .3 ? 7 : 0));
    const out = a < x0 || a + tw > x1 || b - 8 < y0 || b + 8 > y1, hits = taken.filter(p => a - 2 < p[0] + p[2] && a + tw + 2 > p[0] && b - 8 < p[1] + p[3] && b + 8 > p[1]).length;
    return { a, b, score: (out ? 60 : 0) + hits * 10 + far * .12 + rank * .05, lead: far > 5 ? line(X + cos * d, Y + sin * d, X + cos * (d + far - 3), Y + sin * (d + far - 3), K.ink, 1) : '' };
  }));
  return all.reduce((m, s) => s.score < m.score ? s : m);
}
function swatch(kind) {
  if (kind === 'note') return '';
  const art = { 'line-red': line(0, 8, 20, 8, K.red, 4), 'line-ink': line(0, 8, 20, 8, K.ink, 4), 'line-edge': line(0, 8, 20, 8, K.edge, 2.5), 'line-gold': line(0, 8, 20, 8, K.gold, 6) + line(0, 8, 20, 8, K.ink, 1.4), 'none': `<rect x="1" y="1" width="14" height="14" fill="${K.paper}" stroke="${K.edge}" stroke-dasharray="3 2"/>` + line(5, 5, 11, 11, K.edge) + line(11, 5, 5, 11, K.edge), 'mark-circle': `<circle cx="8" cy="8" r="6" fill="${K.sand}" stroke="${K.ink}" stroke-width="1.5"/>`, 'arrow': `<path d="M3 2l11 6-11 6z" fill="${K.ink}"/>`, 'mark-empty': `<circle cx="8" cy="8" r="6" fill="${K.paper}" stroke="${K.ink}" stroke-width="1.5"/>`, 'none-dot': `<path d="M2 6V2h4M10 2h4v4M14 10v4h-4M6 14H2v-4" fill="none" stroke="${K.ink}" stroke-width="1.8"/>`, 'half': `<rect x="1" y="5" width="14" height="6" fill="${K.paper}" stroke="${K.ink}"/><rect x="1" y="5" width="8" height="6" fill="${K.ink}"/>`, 'bead': `<path d="M1 8l4-6h6l4 6-4 6H5z" fill="${K.sand}" stroke="${K.ink}"/>`, 'mark-dot': `<circle cx="8" cy="8" r="6" fill="${K.red}"/>`, 'mark-hatch': `<circle cx="8" cy="8" r="6" fill="${K.hatch}" stroke="${K.edge}"/>`, 'mark-diamond': `<path d="M8 1l7 7-7 7-7-7z" fill="${K.paper}" stroke="${K.ink}" stroke-width="1.5"/>` };
  return `<svg style="width:${kind.startsWith('line') ? 20 : 16}px;height:16px" aria-hidden="true">${art[kind] ?? box(1, 1, 14, 14, kind) + (kind === 'rose' ? line(2.5, 1, 2.5, 15, K.red, 3) : '')}</svg>`;
}
function tune(root) {
  // 캔버스로 색을 읽으면 추적을 막는 브라우저나 바쁜 기기에서 빈 값이 나와 색이 검어진다. 브라우저가 계산한 색 글자를 읽는다.
  const probe = document.createElement('i'), dark = root.classList.contains('is-dark'); probe.style.display = 'none'; root.append(probe);
  const parse = s => { const n = s.match(/-?[\d.]+(?:e-?\d+)?/g)?.map(Number); return !n ? null : /^rgb/.test(s) ? n.slice(0, 3) : /^color\(srgb/.test(s) ? n.slice(0, 3).map(v => Math.round(Math.max(0, Math.min(1, v)) * 255)) : null; };
  const read = name => { const v = `var(${name})`; for (const q of [v, `color-mix(in srgb, ${v} 100%, white)`]) { probe.style.color = ''; probe.style.color = q; const got = parse(getComputedStyle(probe).color); if (got) return got; } return was[name.slice(5)]; };
  const mix = (a, b, k) => a.map((v, i) => Math.round(v * k + b[i] * (1 - k))), css3 = v => `rgb(${v.join(' ')})`, set = (n, v) => root.style.setProperty(n, v), same = (a, b) => a.every((v, i) => v === b[i]);
  const light = v => { const [r, g, b] = v.map(q => (q /= 255) <= .03928 ? q / 12.92 : ((q + .055) / 1.055) ** 2.4); return .2126 * r + .7152 * g + .0722 * b; }, contrast = (a, b) => { const [x, y] = [light(a), light(b)].sort((p, q) => q - p); return (x + .05) / (y + .05); };
  const was = dark ? { paper: [27, 23, 24], ink: [246, 239, 226], sub: [189, 176, 162], edge: [150, 134, 111], sand: [74, 64, 52], cross: [77, 68, 58], red: [255, 107, 80] } : { paper: [255, 253, 248], ink: [31, 27, 28], sub: [102, 93, 87], edge: [140, 125, 104], sand: [234, 223, 199], cross: [211, 198, 172], red: [207, 51, 31] }, kept = n => same(read('--sc-' + n), was[n]);
  // 카드 없이 덱에 얹으면 그 장의 바탕색을 읽어 글자 테두리와 빈칸의 색으로 쓴다
  if (root.classList.contains('is-bare') && kept('paper')) for (let box = root.parentElement; box; box = box.parentElement) { const color = getComputedStyle(box).backgroundColor; if (/^rgb\(/.test(color)) { set('--sc-paper', color); break; } }
  const paper = read('--sc-paper'), moved = contrast(paper, was.paper) > 1.35, dim = light(paper) < .18;
  if (moved) {
    if (kept('ink')) set('--sc-ink', css3([[31, 27, 28], [246, 239, 226]].sort((a, b) => contrast(b, paper) - contrast(a, paper))[0]));
    const pen = read('--sc-ink');
    Object.entries({ sub: .74, edge: .55, sand: dim ? .24 : .16, cross: .26 }).forEach(([n, k]) => { if (kept(n)) set('--sc-' + n, css3(mix(pen, paper, k))); });
    if (kept('red')) set('--sc-red', css3([[207, 51, 31], [255, 107, 80]].sort((a, b) => contrast(b, paper) - contrast(a, paper))[0]));
  }
  const red = read('--sc-red'), ink = read('--sc-ink'); probe.remove();
  if (!moved && same(red, was.red)) return;
  const pale = contrast(red, [255, 255, 255]) < 3.6;
  set('--sc-on-red', pale ? css3(contrast(red, ink) > 4 ? ink : [31, 27, 28]) : '#fff');
  set('--sc-rose', css3(mix(red, paper, dim ? .32 : .2)));
  [.1, .26, .45, .68, 1].forEach((k, i) => set(`--sc-s${i + 1}`, css3(i === 4 ? red : mix(red, paper, k))));
  set('--sc-on-step', contrast(mix(red, paper, .68), ink) > 3 ? css3(ink) : '#fff');
  root.classList.toggle('is-pale', contrast(red, paper) < 3);
}
function mount(host, spec, draw, { height, dark = false } = {}) {
  const card = spec.card, o = spec.options ?? {}, keep = s => esc(s).replace(/([억만천]) (?=원)/g, '$1\u00a0').replace(/([%)])(?=[가-힣])/g, '$1\u2060'), head = keep(card?.takeaway), key = keep(card?.key);
  say.words = spec.words; say.left = new Set();
  host.innerHTML = `<div class="sc${dark ? ' is-dark' : ''}${card ? '' : ' is-bare'}"${height ? ` style="height:${height}px"` : ''}>
${card ? `<p class="sc-topic"><b>${esc(card.title)}</b>${keep(card.subtitle)}</p><p class="sc-say">${key ? head.replace(key, `<em>${key}</em>`) : head}</p>` : ''}
<div class="sc-key"></div><div class="sc-plot"></div>
${card ? `<p class="sc-from">${esc('출처')}: ${esc(card.source || '확인 필요')}${card.note ? `. ${esc(card.note)}` : ''}</p>` : ''}</div>`;
  // 숫자 칸의 빈 글자와 자리표시 글자는 빈 값으로, 쉼표가 든 숫자는 숫자로 읽는다
  const loss = v => String(v).replace(/^\s*(?:[△▲−–]\s*([\d,.]+)|\(\s*([\d,.]+)\s*\))\s*$/, '-$1$2'), plain = { test: v => /^\s*[-+]?[\d,]+(\.\d+)?\s*$/.test(loss(v)) }, void0 = /^\s*(-|–|—|N\/A|미정|자료 없음|)\s*$/i, enc = spec.encoding ?? {}, values = ['value', 'size', 'low', 'high', 'base', 'actual', 'target', 'fixed', 'price', 'variable', 'plan', 'rate', 'rank', 'lon', 'lat', ...(enc.value ? [] : ['y'])].flatMap(k => enc[k] ?? []);
  const digits = new Set(spec.data.flatMap(r => Object.keys(r).filter(k => typeof r[k] === 'number')).concat(values.filter(k => spec.data.every(r => typeof r[k] !== 'string' || plain.test(r[k]) || void0.test(r[k])))));
  const tidy = v => typeof v === 'number' ? (Number.isFinite(v) ? v : null) : void0.test(v ?? '') ? null : plain.test(v) ? +loss(v).replace(/[,\s]/g, '') : v;
  const rows = spec.data.map(r => Object.fromEntries(Object.entries(r).map(([k, v]) => [k, digits.has(k) ? tidy(v) : v])));
  const root = host.firstElementChild, plot = root.querySelector('.sc-plot'), legend = root.querySelector('.sc-key');
  tune(root);
  let last = '', tallest = 0, wide = 0, spent = 0, when = 0;
  const wrong = rows.flatMap(r => Object.entries(r).filter(([k, v]) => digits.has(k) && typeof v === 'string')).map(([k, v]) => `${k} "${v}"`);
  const paint = () => {
    if (wrong.length) throw new Error(`숫자 칸에 글자가 있습니다: ${wrong.slice(0, 3).join(', ')}. 단위와 설명을 빼고 숫자만 적어 주세요.`);
    root.classList.toggle('is-narrow', root.clientWidth < 480);
    if (root.clientWidth >= 480) host.style.minHeight = '';
    for (let pass = 0; pass < 8; pass++) {
      const w = plot.clientWidth, h = Math.max(120, plot.clientHeight), size = w + 'x' + h, keys = [];
      let need = 230;
      if (!w || size === last) return;
      const now = Date.now();
      if (w !== wide || now - when > 500) { wide = w; spent = 0; }
      when = now;
      if (++spent > 12) return;
      last = size;
      wrap.cut = [];
      say.words = spec.words; textWidth.face = getComputedStyle(root).fontFamily;
      const inner = draw({ w, h, rows, e: spec.encoding ?? {}, o, u: o.unit ?? '', key: (...list) => keys.push(...list.filter(Boolean)), room: px => { need = Math.max(need, px); } });
      if (/NaN|Infinity/.test(inner.replace(/data-tip="[^"]*"|>[^<]*</g, ''))) throw new Error('숫자 칸에 글자가 있거나 계산할 수 없는 값이 있습니다. 쉼표와 단위를 빼고 숫자만 적어 주세요.');
      // 좁아서 줄여 적은 이름은 범례에 온전히 적는다. 손으로 두드리지 않아도 읽힌다.
      const short = uniq(wrap.cut.filter(([line]) => inner.includes(esc(line))).map(([, full]) => full));
      if (short.length) keys.push(['note', `줄여 적은 이름: ${short.join(', ')}`]);
      if (card) legend.innerHTML = keys.map(([kind, name]) => `<span>${swatch(kind)}${keep(name)}</span>`).join('');
      // 범례 줄 수가 오락가락하면 그림 높이도 흔들리므로, 세 번째부터는 가장 높았던 범례에 맞춘다
      legend.style.minHeight = pass > 1 ? `${tallest = Math.max(tallest, legend.offsetHeight)}px` : '';
      if (pass < 2) tallest = legend.offsetHeight;
      plot.innerHTML = `<svg style="position:static;width:${w}px;height:${h}px" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc([card?.title, card?.takeaway].filter(Boolean).join('. ') || '차트')}"><defs><pattern id="sc-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="${K.paper}"/><path d="M0 0v6" stroke="${K.edge}" stroke-width="2.4"/></pattern></defs>${inner}</svg>`;
      // 좁은 화면에서 줄이 많아 눌리면 카드의 키를 늘린다
      if (card && w < 480 && plot.clientHeight < Math.min(need, 1400) - 2) host.style.minHeight = `${Math.ceil(host.clientHeight + Math.min(need, 1400) - plot.clientHeight)}px`;
    }
  };
  try { paint(); if (spec.words && say.left?.size) console.warn(`words에 없는 말: ${JSON.stringify([...say.left])}`); } catch (error) { plot.textContent = error.message; throw error; }
  const watch = new ResizeObserver(paint);
  watch.observe(plot);
  // 글꼴이 늦게 도착하면 글자 폭이 달라지므로 다시 재어 그린다
  const again = () => { last = ''; spent = 0; paint(); };
  document.fonts?.addEventListener('loadingdone', again);
  let bubble = null;
  // 손가락은 가는 표시를 맞히기 어려우므로 둘레 14px까지 찾는다. 두드리면 떠 있고, 다른 곳을 두드리면 사라진다.
  const near = ev => { const own = ev.target.closest?.('[data-tip]'); if (own || ev.pointerType !== 'touch') return own; for (const d of [7, 14]) for (const [a, b] of [[d, 0], [-d, 0], [0, d], [0, -d]]) { const hit = document.elementFromPoint(ev.clientX + a, ev.clientY + b)?.closest?.('[data-tip]'); if (hit && root.contains(hit)) return hit; } };
  const show = ev => {
    const s = near(ev)?.dataset.tip;
    if (!s) { bubble?.remove(); bubble = null; return; }
    if (!bubble) { bubble = document.createElement('div'); bubble.className = 'sc-tip'; root.append(bubble); }
    const [name, value] = s.split('|'), r = root.getBoundingClientRect(), k = r.width / root.offsetWidth || 1;
    bubble.innerHTML = value ? `<b>${esc(value)}</b>${esc(name)}` : esc(name);
    bubble.style.left = Math.max(4, Math.min(root.clientWidth - bubble.offsetWidth - 4, (ev.clientX - r.left) / k - bubble.offsetWidth / 2)) + 'px';
    bubble.style.top = Math.max(4, (ev.clientY - r.top) / k - bubble.offsetHeight - (ev.pointerType === 'touch' ? 26 : 14)) + 'px';
  }, hide = () => { bubble?.remove(); bubble = null; }, away = ev => { if (!root.contains(ev.target)) hide(); };
  root.addEventListener('pointermove', ev => { if (ev.pointerType !== 'touch') show(ev); });
  root.addEventListener('pointerup', ev => { if (ev.pointerType === 'touch') show(ev); });
  root.addEventListener('pointerleave', ev => { if (ev.pointerType !== 'touch') hide(); });
  document.addEventListener('pointerdown', away);
  return () => { watch.disconnect(); document.fonts?.removeEventListener('loadingdone', again); document.removeEventListener('pointerdown', away); host.replaceChildren(); };
}

mount(document.getElementById('chart'), spec, groupedBar);
})();
</script>
</body>
</html>
`````

## 하고 싶은 말

비어 있으면 데이터에서 가장 뚜렷한 결론을 고른다. 적혀 있으면 데이터로 맞는지 확인한 뒤 그 말을 결론으로 쓴다. 데이터와 맞지 않으면 그대로 쓰지 말고 알려 준다.



## 내 데이터

