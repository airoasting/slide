# 생키 다이어그램 프롬프트

아래 완성 HTML과 같은 모양으로 내 데이터를 그려 줘. 필요한 것은 이 글에 모두 있으니 다른 파일이나 URL을 찾지 않는다.

- 쓰임: 폭은 건수, 길이는 살아남은 단계로 그려, 끝까지 간 몫만 바닥에 닿는 흐름도
- 잘 맞는 경우: 영업 리드가 유입 경로에서 계약이나 이탈까지 어떻게 갈라지는지 볼 때 잘 맞습니다.
- 맞지 않는 경우: 흐름이 되돌아오면 맞지 않습니다. 이때는 코드 다이어그램이 낫습니다. 순서대로 줄기만 하면 퍼널 차트가 간단합니다.
- 엑셀 기본 차트와 다른 점: 떠난 몫은 떠난 단계에서 끊기고 끝까지 간 몫만 바닥에 닿아, 어디서 얼마나 잃었는지 빈 자리로 보인다. 누가 물으면 이대로 답한다.

## 내 데이터의 모양

아래 열이 있으면 된다. 열 이름은 달라도 되고, 순서도 상관없다. 뜻이 같은 열을 찾아 맞춘다. 두 줄은 모양을 보여 주는 예시다.

출발, 도착, 리드
- 웹사이트 문의, 1차 상담, 420
- 전시회, 1차 상담, 260

## 만드는 법

- 결과는 그대로 열리는 HTML 파일 하나다. 외부 스크립트, 외부 스타일, 차트 라이브러리를 쓰지 않는다.
- 부록의 완성 HTML을 옮기고 spec과 head의 title만 내 데이터로 바꾼다. "그리는 코드"와 style은 줄이거나 고치지 않는다(언어는 words와 lang으로 바꾸고, 슬라이드에 넣을 때, 색을 바꿀 때, 음수가 있을 때만 아래 안내대로 바꾼다). 눈금, 비율, 라벨 자리, 화면 크기에 맞춘 배치는 코드가 계산한다.
- 데이터의 필드 이름을 바꾸면 encoding도 함께 바꾼다. 지금은 source는 출발, target은 도착, value는 리드이다.
- 단위는 options.unit에 적는다. highlight에는 예시와 같은 종류의 이름(항목이면 항목, 계열이면 계열)을 데이터와 똑같이 적는다. 결론이 전체 합계나 추세라면 거기에 가장 크게 영향을 준 이름을 고른다.
- 한 행이 흐름 하나다. 가운데 노드는 들어온 합과 나간 합이 같은지 먼저 확인한다. 되돌아가는 흐름은 넣지 않는다. 폭은 건수다. 모든 유입이 한 단계로 모였다가 갈라지면 떠난 몫이 짧게 끊기는 그림이 되고, 줄기가 여럿이면 같은 자 위의 층으로 그려진다. highlight에는 결론이 되는 끝 노드를 적는다. layers에는 층 이름을 위에서부터 짧게(2~4자) 적고, 이름 붙일 말이 없으면 지운다. 끝까지 가지 못하고 거기서 멈춘 노드(이탈, 취소, 경쟁사 선택)는 options.stop에 이름을 적는다. 빗금이 되고 범례에 그 뜻이 붙는다. 보류나 진행 중처럼 아직 끝나지 않은 노드는 적지 않는다.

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
  - {}건
  - {}에서 {}
  - 여기서 떠남
  - 여기서 멈춤
  - 점선은 {}의 폭. 위 칸 가운데 어디서 왔는지는 뜻하지 않음
  - 출처
  - 폭이 {}수, 길이는 뜻 없음
  - 폭이 건수, 길이는 뜻 없음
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
<title>영업 리드 흐름</title>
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
  encoding: {"source":"출발","target":"도착","value":"리드"},
  options: {"unit":"건","highlight":"계약","stop":["초기 이탈","경쟁사 선택"],"layers":["유입","상담","제안","결과"]},
  card: {"title":"영업 리드 흐름","subtitle":"2026년 상반기 리드의 유입부터 결과까지(건)","takeaway":"리드 1,000건 중 계약으로 이어진 것은 150건(15%)에 그침","source":"가상 데이터","key":"150건(15%)"},
  data: [
    {"출발":"웹사이트 문의","도착":"1차 상담","리드":420},
    {"출발":"전시회","도착":"1차 상담","리드":260},
    {"출발":"파트너 소개","도착":"1차 상담","리드":180},
    {"출발":"아웃바운드","도착":"1차 상담","리드":140},
    {"출발":"1차 상담","도착":"제안서 제출","리드":430},
    {"출발":"1차 상담","도착":"초기 이탈","리드":570},
    {"출발":"제안서 제출","도착":"계약","리드":150},
    {"출발":"제안서 제출","도착":"경쟁사 선택","리드":190},
    {"출발":"제안서 제출","도착":"보류","리드":90}
  ]
};

// 2. 그리는 코드. 고치지 않고 그대로 옮긴다.
const K = {"red":"var(--sc-red)","rose":"var(--sc-rose)","gold":"var(--sc-gold)","ink":"var(--sc-ink)","sub":"var(--sc-sub)","edge":"var(--sc-edge)","sand":"var(--sc-sand)","cross":"var(--sc-cross)","paper":"var(--sc-paper)","hatch":"url(#sc-hatch)"};
function apart(items, low, high, room = 8) {
  const list = items.map(p => ({ ...p })).sort((a, b) => a.x - b.x);
  let edge = low;
  list.forEach(p => { p.x = Math.max(p.x, edge + p.w / 2); edge = p.x + p.w / 2 + room; });
  edge = high;
  [...list].reverse().forEach(p => { p.x = Math.min(p.x, edge - p.w / 2); edge = p.x - p.w / 2 - room; });
  return list;
}
function box(x, y, w, h, tone = 'sand', label = '') {
  if (w < 0) { x += w; w = -w; }
  if (h < 0) { y += h; h = -h; }
  const line = { red: K.red, ink: K.ink, gold: K.ink }[tone] ?? K.edge;
  return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${K[tone] ?? tone}" stroke="${line}"${tip(label)}/>`;
}
function crosses(xs, ys) {
  return `<path d="${xs.flatMap(x => ys.map(y => `M${(x - 4).toFixed(1)} ${y.toFixed(1)}h8m-4 -4v8`)).join('')}" stroke="${K.cross}" fill="none"/>`;
}
function esc(s) { const t = say(s); if (say.words && /[가-힣]/.test(t) && !say.bits?.has(t)) (say.left ??= new Set()).add(t); return t.replace(/[&<>"]/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[m]); }
function filled(c, fields, name, why = '') {
  const gone = c.rows.filter(r => fields.some(f => r[f] == null)), names = uniq(gone.map(r => r[name]).filter(v => v != null));
  if (gone.length === c.rows.length) throw new Error('자료 없음: 그릴 값이 하나도 없습니다.');
  if (gone.length) c.key(['none', `자료 없음: ${names.length ? names.slice(0, 3).join(', ') + (names.length > 3 ? ` 외 ${names.length - 3}건` : '') : `${gone.length}건`}${why}`]);
  return c.rows.filter(r => !gone.includes(r));
}
function hot(c, name) { return [].concat(c.o.highlight ?? []).includes(name); }
function line(x1, y1, x2, y2, color = K.ink, width = 1, dash = '') {
  return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${width}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
}
function num(v, unit = '', digits, fixed = false) {
  if (v == null || v === '' || Number.isNaN(+v)) return '자료 없음';
  return (+v).toLocaleString('ko-KR', { maximumFractionDigits: digits ?? precision(v), minimumFractionDigits: fixed ? digits : 0 }).replace(/^-0$/, '0').replace(/^(-?)(.*)$/, (_, sign, n) => sign + (unit.includes('{}') ? unit.replace('{}', () => n) : n + unit));
}
function parts(c, field, name, why = '(비율에서 뺌)') {
  if (c.rows.some(r => r[field] < 0)) throw new Error('음수가 있어 이 차트로 그릴 수 없습니다. 막대 차트나 폭포 차트를 쓰세요.');
  const rows = filled(c, [field], name, why), words = Object.keys(rows[0]).filter(k => rows.some(r => typeof r[k] === 'string'));
  if (!total(rows.map(r => r[field]))) throw new Error('값이 모두 0이라 비율을 나눌 수 없습니다.');
  // 이름이 합계이고 값이 나머지의 합과 같으면 합계 행이 섞인 것이다
  const sum = rows.find(r => words.some(k => /^(합계|소계|총계|총합|전체|계|total)$/i.test(r[k] ?? '') && [rows.filter(q => q !== r), rows.filter(q => q !== r && words.every(j => j === k || q[j] === r[j]))].some(list => list.length > 1 && Math.abs(total(list.map(q => q[field])) - r[field]) <= r[field] * .01)));
  if (sum) throw new Error('합계 행이 섞여 있어 비율이 틀어집니다. 합계와 소계 행을 빼고 다시 넣어 주세요.');
  return rows;
}
function pile(x, y, v, unit, cell, tone, label, cols) {
  const n = v / unit, k = cols ?? Math.max(1, Math.ceil(Math.sqrt(n) - 1e-9)), rows = Math.max(1, Math.ceil(n / k - 1e-9)), W = Math.min(k, Math.max(1, n)) * cell, x0 = x - W / 2, low = cols ? y : y + rows * cell / 2, edge = tone === 'red' ? K.paper : K.ink;
  const svg = Array.from({ length: Math.ceil(n - 1e-9) }, (_, i) => `<rect x="${(x0 + (i % k) * cell).toFixed(1)}" y="${(low - (Math.floor(i / k) + 1) * cell).toFixed(1)}" width="${Math.max(1.5, Math.min(1, n - i) * cell).toFixed(1)}" height="${cell.toFixed(1)}" fill="${K[tone]}" stroke="${edge}" stroke-width=".9"/>`).join('');
  return { svg: `<g${tip(label)}>${svg}</g>`, area: [x0, low - rows * cell, W, rows * cell] };
}
function precision(v) {
  const a = Math.abs(v), d = (String(+(+v).toPrecision(12)).split('.')[1] ?? '').length;
  if (a >= 1000) return 0;
  if (d <= (a < 1 ? 4 : a < 100 ? 2 : 1)) return d;
  let k = 1;
  while (k < 4 && a < 1 && Math.abs(+(+v).toFixed(k) - v) > a * .05) k++;
  return k;
}
function ruler(x1, y1, x2, y2, s, width) {
  const band = line(x1, y1, x2, y2, K.gold, 6) + line(x1, y1, x2, y2, K.ink, 1.4);
  if (!s) return band;
  const w = textWidth(s, 12, 700) + 14, flat = Math.abs(y1 - y2) < 1;
  const x = flat ? Math.max(x1, x2) - w : Math.max(0, Math.min(width - w, x1 - w / 2)), y = flat ? y1 - 24 : Math.min(y1, y2) - 10;
  return band + `<rect x="${x.toFixed(1)}" y="${(y - (flat ? 0 : 11)).toFixed(1)}" width="${w.toFixed(1)}" height="21" fill="${K.gold}" stroke="${K.ink}"/>` + text(x + w / 2, y + (flat ? 10.5 : -.5), s, { size: 12, weight: 700, at: 'middle', fill: 'var(--sc-on-gold)' });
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
function tip(s) { return s ? ` data-tip="${esc(s)}"` : ''; }
function total(list) { return list.reduce((a, b) => a + (+b || 0), 0); }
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
function drapes(c) {
  const { w, h, e, u, o } = c, rows = c.rows.filter(r => r[e.value] > 0), ends = uniq(rows.flatMap(r => [r[e.source], r[e.target]])), into = n => rows.filter(r => r[e.target] === n), from = n => rows.filter(r => r[e.source] === n), sum = l => total(l.map(r => r[e.value])), small = w < 480, trunk = [];
  if (rows.length !== c.rows.length) return null;
  const mids = ends.filter(n => into(n).length && from(n).length), roots = ends.filter(n => !into(n).length);
  let now = mids.find(n => into(n).every(r => roots.includes(r[e.source])));
  while (now && !trunk.includes(now)) { trunk.push(now); const next = from(now).map(r => r[e.target]).filter(n => mids.includes(n)); if (next.length > 1) return null; now = next[0]; }
  const all = trunk.length ? sum(into(trunk[0])) : 0, stop = n => [].concat(o.stop ?? []).includes(n), star = ends.filter(n => hot(c, n));
  if (!trunk.length || trunk.length > 4 || trunk.length !== mids.length || roots.some(n => from(n).length !== 1 || from(n)[0][e.target] !== trunk[0]) || trunk.some((n, i) => (i && into(n).length !== 1) || Math.abs(sum(into(n)) - sum(from(n))) > all * .001) || star.length !== 1 || !from(trunk.at(-1)).some(r => r[e.target] === star[0]) || rows.some(r => !roots.includes(r[e.source]) && !mids.includes(r[e.target]) && into(r[e.target]).length > 1)) return null;
  const stage = (o.layers ?? []).slice(0, trunk.length + 2), L = stage.length && !small ? Math.max(...stage.map(s => textWidth(s, 13, 700))) + 14 : 0, unit = (w - L - 1) / all, beam = small ? 26 : 28, pct = v => num(v / all * 100, '%', v / all < .01 ? 1 : 0), amount = v => `${num(v, u)}(${pct(v)})`;
  const src = roots.map(n => ({ n, v: sum(from(n)) })), srcTags = src.map(q => [q.n, num(q.v, u)]), srcW = srcTags.map(l => Math.max(...l.map(s => textWidth(s, 12, 700))));
  if (total(srcW.map(q => q + 8)) > w - L) return null;
  c.room(small ? 150 + trunk.length * 130 : 120 + trunk.length * 90);
  const top = 38, seg = 16, y0 = top + seg, span = (h - 3 - y0) / trunk.length, Y = i => y0 + span * i;
  if (span < 118) return null;
  let out = '', run = L;
  const tags = src.map((q, i) => { const a = run; run += q.v * unit; out += box(a, top, q.v * unit, seg, 'sand', `${q.n}|${num(q.v, u)}`); return { x: a + q.v * unit / 2, own: a + q.v * unit / 2, w: srcW[i], l: srcTags[i] }; });
  out += apart(tags, L, w, 8).map(p => text(p.x, 8, p.l[0], { size: 12, weight: 600, at: 'middle' }) + text(p.x, 24, p.l[1], { size: 12, weight: 800, at: 'middle' })).join('');
  let bad = false;
  trunk.forEach((n, i) => {
    const yb = Y(i), low = yb + beam, floor = i < trunk.length - 1 ? Y(i + 1) : h - 3, list = from(n).map(r => ({ n: r[e.target], v: r[e.value] })), rank = q => mids.includes(q.n) ? 0 : star[0] === q.n ? 1 : stop(q.n) ? 3 : 2, row = list.sort((a, b) => rank(a) - rank(b) || a.v - b.v), W = sum(into(n)) * unit, short = low + Math.min(44, (floor - low) * .32);
    let x = L; const under = [];
    row.forEach(q => {
      const bw = q.v * unit, r = rank(q), a = x; x += bw;
      if (r < 2) out += `<rect x="${a.toFixed(1)}" y="${low.toFixed(1)}" width="${bw.toFixed(1)}" height="${(floor - low).toFixed(1)}" fill="${r ? K.red : K.sand}" stroke="${r ? K.red : K.edge}"${tip(`${q.n}|${amount(q.v)}`)}/>`;
      else { out += r === 3 ? box(a, low, bw, short - low, 'hatch', `${q.n}|${amount(q.v)}`) : `<path d="M${a.toFixed(1)} ${low.toFixed(1)}V${short.toFixed(1)}M${(a + bw).toFixed(1)} ${low.toFixed(1)}V${short.toFixed(1)}M${a.toFixed(1)} ${short.toFixed(1)}H${(a + bw).toFixed(1)}" stroke="${K.edge}" stroke-width="1.2" stroke-dasharray="4 3" fill="none"/><rect x="${a.toFixed(1)}" y="${low.toFixed(1)}" width="${bw.toFixed(1)}" height="${(short - low).toFixed(1)}" fill="${K.sand}" fill-opacity=".5"${tip(`${q.n}|${amount(q.v)}`)}/>`; under.push({ ...q, a, bw }); }
      if (r === 1 && bw > 58) out += text(a + bw / 2, floor - 60, [q.n, num(q.v, u)], { size: 15, weight: 800, at: 'middle', fill: 'var(--sc-on-red)' }) + text(a + bw / 2, floor - 20, pct(q.v), { size: Math.min(36, bw * .4), weight: 800, at: 'middle', fill: 'var(--sc-on-red)' });
      else if (r === 1) { const X = a + bw + 10, big = small ? 34 : 40; out += text(X, floor - 48 - (small ? 0 : 4), `${q.n} ${num(q.v, u)}`, { size: 15, weight: 800 }) + text(X, floor - 20, pct(q.v), { size: big, weight: 800, fill: K.red }); }
    });
    // 떠난 몫의 이름은 천이 끊긴 아래에 적는다. 오른쪽 것부터 한 줄씩 내려 적어 서로 닿지 않는다
    const wide = i === 0 && under.length === 1 && under[0].bw > 150;
    under.reverse().forEach((q, j) => { const y = short + 14 + j * (wide ? 0 : 20), one = `${q.n} ${amount(q.v)}`, size = wide ? (small ? 15 : 18) : 13; const X = j || !wide ? q.a + 4 : q.a + 4; if (X + textWidth(one, size, 800) > w || y + 8 > floor - (i === trunk.length - 1 && !row.some(s => rank(s) === 1 && s.v * unit > 58) ? 60 : 0)) bad = true; out += (j ? line(q.a + 4, short, q.a + 4, y - 9, K.edge) : '') + text(X, y + (wide ? 3 : 0), one, { size, weight: 700 }); });
    const t = [`${n} ${amount(sum(into(n)))}`, `${n} ${num(sum(into(n)), u)}`].find(s => textWidth(s, 14, 800) < W - 14); if (!t) bad = true;
    out += box(L, yb, W, beam, 'ink', `${n}|${amount(sum(into(n)))}`) + text(L + 9, yb + beam / 2, t ?? '', { size: 14, weight: 800, fill: K.paper });
  });
  if (bad) return null;
  if (L) out += stage.map((s, d) => text(0, d ? d > trunk.length ? h - 14 : Y(d - 1) + beam / 2 : top + seg / 2, s, { size: 13, weight: 700, fill: K.sub })).join('');
  c.key(rows.some(r => stop(r[e.target])) && ['hatch', '여기서 떠남'], ['note', '폭이 건수, 길이는 뜻 없음']);
  return out + line(L, h - 2, w, h - 2, K.ink, 2.4);
}
function layered(c) {
  const { w, h, e, u } = c, rows = parts(c, e.value, e.source, '. 흐름에서 뺌').filter(r => r[e.value] > 0), names = uniq(rows.flatMap(r => [r[e.source], r[e.target]])), depth = {};
  const deep = (n, path = []) => { if (path.includes(n)) throw new Error(`흐름이 ${n}(으)로 되돌아옵니다. 되돌아가는 흐름은 빼거나 다른 이름으로 적어 주세요.`); return depth[n] ??= Math.max(0, ...rows.filter(r => r[e.target] === n).map(r => deep(r[e.source], [...path, n]) + 1)); };
  names.forEach(n => deep(n));
  const inn = n => total(rows.filter(r => r[e.target] === n).map(r => r[e.value])), out = n => total(rows.filter(r => r[e.source] === n).map(r => r[e.value])), size = n => Math.max(inn(n), out(n)), cols = Math.max(...Object.values(depth)) + 1, off = names.filter(n => inn(n) && out(n) && Math.abs(inn(n) - out(n)) > size(n) * .001), gone = n => [].concat(c.o.stop ?? []).includes(n);
  // 여러 단을 건너뛰는 흐름은 지나가는 단마다 자리를 비워 둔다
  const hops = [], layers = Array.from({ length: cols }, (_, d) => names.filter(n => depth[n] === d).map(n => ({ id: n, name: n, v: size(n) })));
  rows.forEach((r, i) => { let from = r[e.source]; for (let d = depth[from] + 1; d <= depth[r[e.target]]; d++) { const last = d === depth[r[e.target]], to = last ? r[e.target] : `${i}@${d}`; if (!last) layers[d].push({ id: to, v: r[e.value] }); hops.push({ from, to, d, v: r[e.value], r }); from = to; } });
  // 모든 단이 같은 자를 쓴다. 아래 단은 바로 위 단에서 잘라 낸 자리 밑에 놓인다.
  const most = Math.max(...layers.map(l => total(l.map(n => n.v)))), first = total(layers[0].map(n => n.v)), stage = (c.o.layers ?? []).slice(0, cols), L = stage.length ? Math.max(...stage.map(s => textWidth(s, 12, 700))) + 11 : 1, X = scale(0, most, L, w - 1), unit = X(1) - X(0), top = 48, slim = (h - top - 42 * cols) / cols < 18, fits2 = (h - top - 42 * cols) / cols >= 36, tight = n => { const bw = n.v * unit, s = num(n.v, u); return !!n.name && !(textWidth(`${n.name} ${s}`, 13, 800) < bw - 10) && !(fits2 && textWidth(n.name, 13, 800) < bw - 6 && textWidth(s, 13, 800) < bw - 4); }, gaps = layers.map((l, d) => l.some(tight) ? slim ? 24 : 42 : d < cols - 1 ? 24 : 2), bh = Math.max(slim ? 16 : 20, Math.min(54, (h - top - total(gaps)) / cols)), at = {}, notch = (t => t[1] - t[0])(ticks(0, most, 20));
  layers.forEach((l, d) => {
    if (!d) { let p = L; l.forEach(n => { at[n.id] = { a: p, b: p + n.v * unit, k: p, j: p }; p += n.v * unit; }); return; }
    const mid = n => { const q = hops.filter(s => s.to === n.id); return +(total(q.map(s => (at[s.from].a - L) / unit * s.v)) / total(q.map(s => s.v)) / most).toFixed(6); };
    l.map((n, i) => [n, mid(n), i]).sort((p, q) => p[1] - q[1] || p[2] - q[2]).forEach(([n]) => hops.filter(s => s.to === n.id).forEach(s => { s.a = at[s.from].k; at[s.from].k += s.v * unit; }));
    const wish = n => Math.min(...hops.filter(s => s.to === n.id).map(s => s.a)), row = l.map(n => ({ n, a: wish(n) })).sort((p, q) => p.a - q.a);
    let edge = L; row.forEach(p => { p.a = Math.max(p.a, edge); edge = p.a + p.n.v * unit; });
    edge = w - 1; [...row].reverse().forEach(p => { p.a = Math.min(p.a, edge - p.n.v * unit); edge = p.a; });
    row.forEach(p => { at[p.n.id] = { a: p.a, b: p.a + p.n.v * unit, k: p.a, j: p.a }; });
    hops.filter(s => s.d === d).sort((p, q) => p.a - q.a).forEach(s => { s.b = at[s.to].j; at[s.to].j += s.v * unit; });
  });
  const Y = d => top + bh * d + total(gaps.slice(0, d)), lead = r => hot(c, r[e.source]) || hot(c, r[e.target]), key = names.filter(n => hot(c, n)), loose = [];
  c.key(key.length && ['red', key.join(', ')], names.some(gone) && ['hatch', '여기서 멈춤'], off.length && ['none', `들어온 양과 나간 양이 다름: ${off.join(', ')}`]);
  let svg = `<path d="${ticks(0, 100, 20).map(p => `M${X(first * p / 100).toFixed(1)} 34v${p % 25 ? 5 : 10}`).join('')}" stroke="${K.ink}"/>` + line(L, 34, X(first), 34, K.ink, 1.6);
  const spans = key.filter(n => depth[n]).map(n => ({ a: L, b: L + size(n) * unit })), clear = x => !spans.some(p => x > p.a - 30 && x < p.b + 34);
  svg += [0, 25, 50, 75, 100].map(p => clear(X(first * p / 100)) ? text(X(first * p / 100), 23, num(p, '%'), { size: 12, at: p === 0 ? 'start' : p === 100 ? 'end' : 'middle', fill: K.sub }) : '').join('');
  svg += stage.map((s, d) => text(0, Y(d) + bh / 2, s, { size: 12, weight: 700, fill: K.sub })).join('');
  // 단을 건너뛰는 흐름은 그 단에서도 같은 폭으로 이어 그리고, 다른 띠 위에 종이색 테두리를 둘러 얹는다
  const real = s => names.includes(s.from) && names.includes(s.to);
  svg += [...hops].sort((a, b) => real(b) - real(a)).map(s => { const y1 = Y(s.d - 1) + bh, y2 = Y(s.d), on = lead(s.r), W = s.v * unit, skip = !real(s), tail = names.includes(s.to) ? 0 : bh, m = (y1 + y2) / 2, bend = (a, b) => `C${a.toFixed(1)} ${m.toFixed(1)} ${b.toFixed(1)} ${m.toFixed(1)} ${b.toFixed(1)}`, d = `M${s.a.toFixed(1)} ${y1.toFixed(1)}${bend(s.a, s.b)} ${y2.toFixed(1)}v${tail.toFixed(1)}h${W.toFixed(1)}V${y2.toFixed(1)}${bend(s.b + W, s.a + W)} ${y1.toFixed(1)}Z`; return (skip ? `<path d="${d}" fill="${K.paper}" stroke="${K.paper}" stroke-width="5"/>` : '') + `<path d="${d}" fill="${on ? K.rose : K.sand}" fill-opacity="${on ? 1 : skip ? .75 : .42}" stroke="${on ? K.red : K.edge}" stroke-width=".6"${tip(`${s.r[e.source]}에서 ${s.r[e.target]}|${num(s.v, u)}`)}/>`; }).join('');
  layers.forEach((l, d) => l.filter(n => n.name).forEach(n => {
    const { a, b } = at[n.id], y = Y(d), on = hot(c, n.name), t = on ? 'red' : gone(n.name) ? 'hatch' : 'sand', bw = b - a, s = num(n.v, u), one = `${n.name} ${s}`, cuts = Array.from({ length: Math.max(0, Math.ceil(n.v / notch) - 1) }, (_, i) => a + notch * unit * (i + 1));
    svg += box(a, y, bw, bh, t, `${n.name}|${s}`) + `<path pointer-events="none" d="${cuts.map((x, i) => `M${x.toFixed(1)} ${y.toFixed(1)}v${i % 5 === 4 ? 9 : 5}`).join('')}" stroke="${on ? 'var(--sc-on-red)' : K.ink}"/>`;
    const style = { size: 13, weight: on ? 800 : 700, at: 'middle', fill: on ? 'var(--sc-on-red)' : K.ink, halo: t === 'hatch' }, two = [...wrap(n.name, bw - 6, 13, 800, 1), s];
    if (tight(n)) { const end = gone(n.name) && bw < 14 ? `${s}(멈춤)` : s; loose.push({ d, bw, cy: y + bh / 2 + 4, name: `${n.name} ${end}`, dim: gone(n.name), v: n.v, x: (a + b) / 2, home: (a + b) / 2, w: slim ? textWidth(`${n.name} ${end}`, 12, 800) : Math.max(textWidth(n.name, 12, 800), textWidth(end, 12, 800)), s: slim ? [`${n.name} ${end}`] : [n.name, end], on, y: y + bh }); }
    else if (textWidth(one, 13, 800) < bw - 10 || bh < 36) svg += text((a + b) / 2, y + bh / 2 + 3, one, style);
    else svg += text((a + b) / 2, y + bh / 2 + 5, two, { ...style, size: 12 });
  }));
  // 결론이 처음의 몇 %인지 맨 위의 자에 왼쪽 끝부터 댄다. 점선은 둘째 단부터만 그어 첫 단의 어느 유입에서 왔다고 읽히지 않게 한다
  svg += key.filter(n => depth[n]).map(n => { const { a, b } = at[n], s = num(size(n) / first * 100, '%'), x = Math.max(textWidth(s, 14, 800) / 2 + 5, L + (b - a) / 2); return Array.from({ length: depth[n] - 1 }, (_, k) => k + 1).map(d => [a, b].map(q => line(q, Y(d) + bh, q, Y(d + 1), K.red, 1.6, '3 3') + (bh < 48 ? '' : line(q, Y(d), q, Y(d) + 5, K.red, 1.6) + line(q, Y(d) + bh - 5, q, Y(d) + bh, K.red, 1.6))).join('')).join('') + box(L, 34, b - a, 7, 'red') + `<rect x="${(x - textWidth(s, 14, 800) / 2 - 5).toFixed(1)}" y="8" width="${(textWidth(s, 14, 800) + 10).toFixed(1)}" height="22" fill="${K.red}"/>` + text(x, 19, s, { size: 14, weight: 800, at: 'middle', fill: 'var(--sc-on-red)' }); }).join('');
  // 이름이 제 칸 밑에 온전히 들어가지 않으면 칸에 번호를 적고 범례에서 푼다. 이음선이 다른 글자를 지나가지 않게 한다.
  const moved = [], coded = [];
  layers.forEach((_, d) => { const row = loose.filter(p => p.d === d), seat = apart(row.map(p => ({ ...p })), L - 1, w, 6), away = row.some(p => { const q = seat.find(s => s.name === p.name); return Math.abs(q.x - p.home) > 12; }); row.sort((p, q) => p.home - q.home).forEach(p => { if (p.on || p.bw < 14 || !(away || d < cols - 1 && p.w > p.bw - 2)) return; coded.push(p.name); svg += text(p.home, p.cy, coded.length, { size: 12, weight: 800, at: 'middle', halo: p.dim }); loose.splice(loose.indexOf(p), 1); }); });
  c.room(top + total(gaps) + cols * (coded.length ? 32 : slim ? 16 : 20) + 2);
  if (coded.length) c.key(['note', coded.map((s, i) => `${i + 1} ${s}`).join(', ')]);
  // 한 줄에 다 못 적는 이름은 작은 것부터 범례로 옮긴다
  layers.forEach((_, d) => { const row = loose.filter(p => p.d === d).sort((p, q) => p.on - q.on || p.v - q.v); while (row.length && total(row.map(p => p.w + 8)) > w - L) { const p = row.shift(); moved.push(p.s.join(' ')); loose.splice(loose.indexOf(p), 1); } });
  if (moved.length) c.key(['note', `작은 칸: ${moved.join(', ')}`]);
  layers.forEach((_, d) => { svg += apart(loose.filter(p => p.d === d), L - 1, w, 6).map(p => (Math.abs(p.x - p.home) > 12 ? line(p.home, p.y, p.x, p.y + 6, K.edge) : '') + text(p.x, p.y + (slim ? 12 : 19), p.s, { size: 12, weight: p.on ? 800 : 600, at: 'middle', halo: true })).join(''); });
  if (key.some(n => depth[n] > 1)) c.key(['note', `점선은 ${key[0]}의 폭. 위 칸 가운데 어디서 왔는지는 뜻하지 않음`]);
  return svg;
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
function sankey(c) { return drapes(c) ?? layered(c); }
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

mount(document.getElementById('chart'), spec, sankey);
})();
</script>
</body>
</html>
`````

## 하고 싶은 말

비어 있으면 데이터에서 가장 뚜렷한 결론을 고른다. 적혀 있으면 데이터로 맞는지 확인한 뒤 그 말을 결론으로 쓴다. 데이터와 맞지 않으면 그대로 쓰지 말고 알려 준다.



## 내 데이터

