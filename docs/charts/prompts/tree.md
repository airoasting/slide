# 트리 프롬프트

아래 완성 HTML과 같은 모양으로 내 데이터를 그려 줘. 필요한 것은 이 글에 모두 있으니 다른 파일이나 URL을 찾지 않는다.

- 쓰임: 본부를 구역, 팀을 방으로 나눈 평면도에 사람을 점으로 앉혀 구조와 인원을 함께 보는 차트
- 잘 맞는 경우: 조직도, 의사결정 트리처럼 구조 자체가 주제일 때 잘 맞습니다.
- 맞지 않는 경우: 연결 구조보다 부분별 비중이 중요할 때는 맞지 않습니다. 이때는 트리맵, 선버스트가 낫습니다.
- 엑셀 기본 차트와 다른 점: 본부와 팀을 평면도의 방으로 나누고 사람을 같은 간격의 점으로 앉혀, 구조와 인원을 함께 본다. 누가 물으면 이대로 답한다.

## 내 데이터의 모양

아래 열이 있으면 된다. 열 이름은 달라도 되고, 순서도 상관없다. 뜻이 같은 열을 찾아 맞춘다. 두 줄은 모양을 보여 주는 예시다.

조직, 상위
- 대표이사, (빈칸)
- 경영지원본부, 대표이사

## 만드는 법

- 결과는 그대로 열리는 HTML 파일 하나다. 외부 스크립트, 외부 스타일, 차트 라이브러리를 쓰지 않는다.
- 부록의 완성 HTML을 옮기고 spec과 head의 title만 내 데이터로 바꾼다. "그리는 코드"와 style은 줄이거나 고치지 않는다(언어는 words와 lang으로 바꾸고, 슬라이드에 넣을 때, 색을 바꿀 때, 음수가 있을 때만 아래 안내대로 바꾼다). 눈금, 비율, 라벨 자리, 화면 크기에 맞춘 배치는 코드가 계산한다.
- 데이터의 필드 이름을 바꾸면 encoding도 함께 바꾼다. 지금은 id는 조직, parent는 상위, label은 조직, value는 인원이다.
- 단위는 options.unit에 적는다. highlight에는 예시와 같은 종류의 이름(항목이면 항목, 계열이면 계열)을 데이터와 똑같이 적는다. 결론이 전체 합계나 추세라면 거기에 가장 크게 영향을 준 이름을 고른다.
- 맨 위 조직의 상위는 null로 둔다. 본부는 6개까지, 단계는 세 단계까지다. 상위 조직의 인원은 코드가 더한다. 이름이 같은 팀이 둘이면 id를 다르게 적는다. 겸직처럼 같은 사람이 두 팀에 있으면 한쪽에만 넣거나(다른 쪽은 0, 이름 뒤에 겸직이라고 적는다) 양쪽에 넣고 부제에 몇 명이 두 번 세였는지 적는다. 맨 위 띠는 인원 비율대로 나뉜다. highlight에는 조직의 id나 이름을 적는다.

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
  - {} 산하 {}
  - 본부 {}
  - 인원
  - 점 하나가 {}, 모든 방에 같은 간격
  - 조직
  - 줄여 적은 이름: {}, {}
  - 출처
  - 칸 하나가 {}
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
<title>2027년 조직 구조</title>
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
  encoding: {"id":"조직","parent":"상위","label":"조직","value":"인원"},
  options: {"unit":"명","highlight":"디지털전략본부"},
  card: {"title":"2027년 조직 구조","subtitle":"본사 본부와 팀, 팀별 인원(명)","takeaway":"신설 디지털전략본부가 팀 4개, 인원 43명으로 출범함","source":"가상 데이터","key":"43명"},
  data: [
    {"조직":"대표이사","상위":null},
    {"조직":"경영지원본부","상위":"대표이사"},
    {"조직":"영업본부","상위":"대표이사"},
    {"조직":"생산본부","상위":"대표이사"},
    {"조직":"디지털전략본부","상위":"대표이사"},
    {"조직":"재무팀","상위":"경영지원본부","인원":14},
    {"조직":"인사팀","상위":"경영지원본부","인원":11},
    {"조직":"법무팀","상위":"경영지원본부","인원":6},
    {"조직":"국내영업팀","상위":"영업본부","인원":38},
    {"조직":"해외영업팀","상위":"영업본부","인원":21},
    {"조직":"생산1팀","상위":"생산본부","인원":64},
    {"조직":"생산2팀","상위":"생산본부","인원":58},
    {"조직":"품질팀","상위":"생산본부","인원":19},
    {"조직":"데이터팀","상위":"디지털전략본부","인원":12},
    {"조직":"AI 전환팀","상위":"디지털전략본부","인원":9},
    {"조직":"플랫폼팀","상위":"디지털전략본부","인원":15},
    {"조직":"보안팀","상위":"디지털전략본부","인원":7}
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
function axisNames(names, xs, y, size = 12) {
  names = names.map(n => wrap(n, 128, size, 500, 1)[0]);
  const widest = Math.max(...names.map(n => textWidth(n, size, 500))) + 10, room = Math.abs((xs.at(-1) - xs[0]) / (xs.length - 1 || 1)), every = Math.max(1, Math.ceil(widest / (room || 1)));
  let edge = Infinity;
  return names.map((_, k) => names.length - 1 - k).filter(i => (names.length - 1 - i) % every === 0).map(i => { const half = textWidth(names[i], size, 500) / 2; if (xs[i] + half > edge - 6) return ''; edge = xs[i] - half; return text(Math.max(half, xs[i]), y, names[i], { size, at: 'middle', fill: K.sub }); }).join('');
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
function other(name) { return /^(기타|그 밖|그 외|나머지|others?\b|その他|其他)/i.test(String(name)); }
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
function shape(list, tone, label = '', width = 1) {
  return `<path d="${points(list, true)}" fill="${K[tone] ?? tone}" stroke="${tone === 'red' ? K.red : K.edge}" stroke-width="${width}" stroke-linejoin="round"${tip(label)}/>`;
}
function shortDate(s, year = false) {
  const m = String(s).match(/^(\d{2})(\d{2})-(\d\d)(?:-(\d\d))?$/);
  if (!m) return year ? String(s).replace(/^\d\d(\d\d)년 ?(\d\d?)(분기|월)$/, (_, y, q, k) => `'${y}.${q}${k === '분기' ? 'Q' : ''}`) : String(s);
  return year ? `'${m[2]}.${+m[3]}${m[4] ? `.${+m[4]}` : ''}` : `${+m[3]}월${m[4] ? ` ${+m[4]}일` : ''}`;
}
function skipped(c, gone, say = '비워 둠') { if (gone.length) c.key(['none', `빠진 때: ${gone.slice(0, 3).map(s => shortDate(s, true)).join(', ')}${gone.length > 3 ? ` 외 ${gone.length - 3}곳` : ''}. ${say}`]); }
function spread(items, room, low, high) {
  const list = [...items].sort((a, b) => a.y - b.y);
  list.forEach((p, i) => { p.y = Math.max(p.y, i ? list[i - 1].y + room : low); });
  for (let i = list.length - 1; i >= 0; i--) list[i].y = Math.min(list[i].y, i === list.length - 1 ? high : list[i + 1].y - room);
  return items;
}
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
function tones(c, names) {
  const rest = ['sand', 'hatch', 'ink', 'paper'];
  let i = 0;
  return Object.fromEntries(names.map(n => [n, hot(c, n) ? 'red' : rest[i++ % 4]]));
}
function total(list) { return list.reduce((a, b) => a + (+b || 0), 0); }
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
function bar(c) { return relay(c) ?? stairs(c) ?? barRows(c); }
function barRows(c) {
  const { w, h, e, u } = c, rows = [...c.rows.filter(r => !other(r[c.e.label])), ...c.rows.filter(r => other(r[c.e.label]))], val = r => r[e.value], names = rows.map(r => r[e.label]), d = places(rows.map(val)), say = v => num(v, u, d, d === 1), { goal, name: aim } = goalOf(c), top = goal == null ? 0 : 26, stars = rows.filter(r => hot(c, r[e.label]));
  // 기준선이 있으면 강조한 막대의 값 옆에 기준과의 차이를 적는다
  const tag = r => say(val(r)) + (goal != null && w >= 480 && val(r) != null && hot(c, r[e.label]) ? ` (${gap(+(val(r) - goal).toFixed(d || 1), u)})` : '');
  const cap = Math.min(w * .34, Math.max(...names.map(n => textWidth(n, 14, 700))) + 14), above = stacks(names, cap, w), left = above ? 2 : cap, right = Math.max(...rows.map(r => textWidth(tag(r), 14, 800))) + 14;
  if (w < 480) c.room((top ? 4 : 26) + top + rows.length * (above ? 44 : names.some(n => wrap(n, cap - 12, 14, 700).length > 1) ? 38 : 24));
  const ends = r => [e.low, e.high].map(k => k == null ? null : r[k]), ranged = r => val(r) != null && ends(r).every(v => v != null), edge = rows.filter(ranged).flatMap(ends);
  if (edge.length) c.key(['line-ink', c.o.rangeLabel ?? '95% 범위']);
  const lo = Math.min(0, ...rows.map(val), ...edge, goal ?? 0), hi = Math.max(0, ...rows.map(val), ...edge, c.o.max ?? 0, goal ?? 0), room = lo < 0 ? right : 0;
  const x = scale(lo, hi, left + room, w - right), step = (h - (top ? 4 : 26) - top) / rows.length, bh = above ? Math.min(20, step * (step < 32 ? .3 : .4)) : Math.min(34, step * .64), mid = i => top + step * (i + .5) + (above ? step / 2 - bh / 2 - 3 : 0), marks = ticks(lo, hi, w < 480 ? 4 : 7), size = step < 17 ? 12 : 14;
  // 1위에서 2위를 넘는 만큼만 빨갛게 남긴다
  const a = val(rows[0]), b = Math.max(...rows.slice(1).filter(r => !other(r[e.label]) && val(r) != null).map(val)), second = rows.findIndex((r, i) => i && !other(r[e.label]) && val(r) === b), lead = c.o.gap && goal == null && stars.length === 1 && !edge.length && second > 0 && hot(c, names[0]) && a > b && b >= 0 && x(a) - x(b) > 6;
  if (lead) c.key(['rose', `2위 ${names[second]}만큼`], ['red', `앞선 만큼 ${gap(a - b, u)}`]);
  // 큰 순서로 놓였을 때만 바로 위와의 차이를 잇는다
  const ranks = rows.filter(r => !other(r[e.label])).map(val), stair = goal == null && !edge.length && ranks.length > 2 && ranks.every((v, i) => v != null && v >= 0 && (!i || v <= ranks[i - 1])), up = i => stair && i && !other(names[i]) && !(lead && i === 1) ? val(rows[i - 1]) : null;
  if (stair) c.key(['hatch', '바로 위 순위까지 모자란 몫']);
  const under = r => goal != null && val(r) != null && val(r) < goal && !other(r[e.label]);
  if (goal != null) goalKey(c, rows.filter(r => !other(r[e.label])).map(val), goal, aim, !edge.length && rows.some(r => under(r) && val(r) >= 0));
  if (goal != null && marks.length > 1) c.key(['note', `막대의 한 칸은 ${num(marks[1] - marks[0], u)}`]);
  redKey(c, stars.map(val), rows.filter(r => !other(r[e.label])).map(val), goal, aim);
  let out = '';
  rows.forEach((r, i) => {
    const y = mid(i), v = val(r), on = hot(c, r[e.label]);
    if (above) out += text(6, y - bh / 2 - 9 - (step - bh > 38 ? (wrap(r[e.label], w - 8, 13, 700, 2).length - 1) * 8 : 0), wrap(r[e.label], w - 8, 13, 700, step - bh > 38 ? 2 : 1), { size: step < 32 ? 12 : 13, weight: on ? 800 : 600, halo: true });
    else out += text(left - 10, y, wrap(r[e.label], left - 12, size, 700, step < 34 ? 1 : 2), { size, weight: on ? 800 : 600, at: 'end' });
    if (v == null) { out += text(x(0) + 8, y, '자료 없음', { fill: K.sub }); return; }
    out += ruled(x, 0, v, y - bh / 2, bh, lead && !i ? 'rose' : on ? 'red' : v < 0 ? 'hatch' : 'sand', `${r[e.label]}|${num(v, u)}${ranged(r) ? ` (${num(ends(r)[0])}~${num(ends(r)[1], u)})` : ''}`, marks);
    let far = x(v);
    if (up(i) != null && up(i) > v) { const t = Math.max(5, bh * .28); out += box(far, y - t / 2, x(up(i)) - far, t, 'hatch', `${names[i - 1]}까지|${num(up(i) - v, u)}`); far = x(up(i)); }
    if (under(r) && v >= 0) { const t = Math.max(5, bh * .28); if (!edge.length) out += box(far, y - t / 2, x(goal) - far, t, 'hatch', `${aim}까지|${num(+(goal - v).toFixed(d || 1), u)}`); far = x(goal); }
    if (ranged(r)) { const [a, b] = ends(r).map(x), t = Math.min(8, bh / 3); far = v < 0 ? Math.min(a, far) : Math.max(b, far); out += line(a, y, b, y, K.paper, 5) + [a, b].map(p => line(p, y - t, p, y + t, K.paper, 5)).join('') + line(a, y, b, y, K.ink, 2) + [a, b].map(p => line(p, y - t, p, y + t, K.ink, 2)).join(''); }
    out += text(far + (v < 0 ? -8 : 8), y, tag(r), { size, weight: on ? 800 : 600, at: v < 0 ? 'end' : 'start' });
  });
  if (lead) {
    const t = gap(a - b, u), tw = textWidth(t, 14, 800), W = x(a) - x(b), y = mid(0), inside = tw + 12 < W;
    out += box(x(b), y - bh / 2, W, bh, 'red', `${names[0]}|${num(a - b, u)} 앞섬`) + (second === 1 ? line(x(b), y + bh / 2, x(b), mid(1) - bh / 2, K.red, 1.5, '3 3') : '') + (inside ? text(x(b) + W / 2, y, t, { size: 14, weight: 800, at: 'middle', fill: 'var(--sc-on-red)' }) : '');
  }
  // 너무 짧아 묻히는 막대도 끝이 보이도록 바닥선을 먼저 긋는다
  return line(x(0) - 1, top, x(0) - 1, top + step * rows.length, K.ink, 2) + out + (goal == null ? '' : ruler(x(goal), top, x(goal), top + step * rows.length, `${aim} ${num(goal, u)}`, w)) + (marks.length > 1 && goal == null ? text(w, h - 7, `막대의 한 칸은 ${num(marks[1] - marks[0], u)}`, { size: 12, fill: K.sub, at: 'end' }) : '');
}
function goalKey(c, vals, goal, name, hatch) { const v = vals.filter(q => q != null), n = v.filter(q => q >= goal).length; c.key(hatch && ['hatch', `${name}까지 남은 몫`], ['note', `${name} 이상 ${n}개, 미만 ${v.length - n}개`]); }
function goalOf(c) {
  const goal = c.o.goal ?? null;
  if (goal != null && !Number.isFinite(goal)) throw new Error('options.goal에는 숫자만 적습니다. 예: 100');
  return { goal, name: c.o.goalLabel ?? '목표' }
}
function growth(c, { moves, ends, tone, x0, y0, w, h }) {
  const v = moves.map(m => m.v), lo = Math.min(0, ...v), hi = Math.max(0, ...v), marks = ticks(lo, hi, 6), big = [...moves].sort((a, b) => b.v - a.v)[0], word = lo < 0 ? hi > 0 ? '늘고 준 몫' : '줄어든 몫' : '늘어난 몫', paint = m => m.on ? 'red' : tone[m.s], tip2 = m => `${m.s}|${ends[0]}에서 ${ends[1]} 사이 ${gap(m.v, c.u)}`;
  if (c.w < 480) {
    const left = Math.max(...moves.map(m => textWidth(m.s, 13, 700))) + 10, vw = Math.max(...moves.map(m => textWidth(gap(m.v), 13, 800))) + 10, x = scale(lo, hi || 1, x0 + left + (lo < 0 ? vw : 0), x0 + w - vw);
    return { svg: text(x0, y0 + 9, `${ends[0]}에서 ${ends[1]} 사이 ${word}(눈금은 따로)`, { weight: 700 }) + moves.map((m, i) => { const y = y0 + 34 + i * 24; return text(x0, y, m.s, { weight: m.on ? 800 : 600 }) + (m.v ? ruled(x, 0, m.v, y - 8, 16, paint(m), tip2(m), marks) : '') + text(x(m.v) + (m.v < 0 ? -6 : 6), y, gap(m.v), { weight: 800, at: m.v < 0 ? 'end' : 'start', fill: m.on ? K.red : K.ink }); }).join('') + line(x(0), y0 + 22, x(0), y0 + 22 + moves.length * 24, K.ink, 2) };
  }
  const slot = w / moves.length, bw = Math.min(52, slot - 12), low = h - 30, y = scale(lo, hi || 1, low - (lo < 0 ? 20 : 0), y0 + 62), names = moves.map(m => wrap(m.s, slot - 4, 12, 700, 1)), star = moves.findIndex(m => m.on), X = i => x0 + slot * (i + .5);
  return { svg: text(x0, y0 + 14, [`${shortDate(ends[0])}에서 ${shortDate(ends[1])} 사이`, `${word}, 눈금은 따로`], { weight: 700 }) + moves.map((m, i) => (m.v ? ruled(y, 0, m.v, X(i) - bw / 2, bw, paint(m), tip2(m), marks, true) : '') + text(X(i), y(m.v) + (m.v < 0 ? 12 : -12), gap(m.v), { size: m === big ? 16 : 13, weight: 800, at: 'middle', fill: m.on ? K.red : K.ink }) + text(X(i), h - 11, names[i], { size: 12, weight: m.on ? 800 : 600, at: 'middle' })).join('') + line(x0, y(0), x0 + w, y(0), K.ink, 2), at: star < 0 ? null : [X(star) - bw / 2, y(moves[star].v), y(0)] };
}
function piles(c) {
  const { rows, e, u } = c, xs = uniq(rows.map(r => r[e.x]));
  skipped(c, timeAxis(xs).gone, '막대에 넣지 않음');
  parts(c, e.y, null, ', 그 막대의 합계는 확정 전');
  const ss = uniq(rows.map(r => r[e.series])).sort((a, b) => hot(c, b) - hot(c, a)), tone = tones(c, ss), stars = ss.filter(s => hot(c, s));
  // 강조가 둘이면 두 번째는 붉은 줄을 댄 옅은 면으로 갈라 놓는다
  stars.slice(1).forEach(s => { tone[s] = 'rose'; });
  const find = (x, s) => rows.find(r => r[e.x] === x && r[e.series] === s)?.[e.y] ?? null, sums = xs.map(x => total(ss.map(s => find(x, s))));
  // grow를 켜면 처음과 마지막 사이의 변화를 계열마다 떼어 옆 자에 다시 세운다
  const moves = c.o.grow && xs.length > 1 && ss.length > 1 ? ss.map(s => ({ s, on: hot(c, s), v: minus(find(xs.at(-1), s), find(xs[0], s)) })) : [], apart2 = moves.length > 0 && moves.length < 7 && moves.every(m => m.v != null) && moves.some(m => m.v), below = apart2 && c.w < 480, pw = apart2 && !below ? Math.min(230, Math.max(150, c.w * .3)) : 0, ph = below ? 34 + moves.length * 24 : 0, w = pw ? c.w - pw - 34 : c.w, h = c.h - ph;
  if (below) c.room(ph + 270);
  const y = scale(0, Math.max(...sums), h - 30, 26), gw = w / xs.length, bw = Math.min(96, gw * .6);
  // grow를 켜면 마지막 막대에서 첫 막대보다 늘어난 몫만 빨갛게 남긴다
  const ends = [xs[0], xs.at(-1)].map(x => find(x, ss[0])), more = c.o.grow && stars.length === 1 && hot(c, ss[0]) && xs.length > 1 ? minus(ends[1], ends[0]) : null, grown = more > 0 && y(0) - y(more) > 22;
  if (grown || apart2) ss.filter(s => !hot(c, s)).forEach((s, k) => { tone[s] = ['hatch', 'sand', 'ink', 'paper'][k % 4]; });
  const panel = apart2 ? growth(c, { moves, ends: [xs[0], xs.at(-1)], tone, x0: below ? 0 : w + 34, y0: below ? h + 6 : 0, w: below ? c.w : pw, h: c.h }) : null;
  c.key(...ss.map(s => [grown && s === ss[0] ? 'rose' : tone[s], s]), grown && ['red', `${xs[0]}보다 늘어난 몫 ${gap(more, u)}`]);
  let out = '', prev = null;
  const tight = xs.some(x => textWidth(x, 14, 600) > gw - 4), mute = ss.filter((s, k) => k && xs.some(x => { const v = find(x, s); return v && y(0) - y(v) <= 13 && gw - bw <= textWidth(num(v), 12, 500) + 8; }));
  if (mute.length) c.key(['note', `${mute.join(', ')} 숫자는 칸이 얇아 막대를 누르면 보임`]);
  xs.forEach((x, i) => {
    const bx = gw * (i + .5) - bw / 2, whole = ss.every(s => find(x, s) != null);
    let base = 0;
    const aside = [];
    ss.forEach((s, k) => {
      const v = find(x, s);
      if (v == null) { if (!k) prev = null; return; }
      const top = y(base + v), size = y(base) - top, share = whole && sums[i] ? `(${num(v / sums[i] * 100, '%', 0)})` : '';
      const cut = grown && !k && i === xs.length - 1, soft = grown && !k;
      out += box(bx, top, bw, size, soft ? 'rose' : tone[s], `${x} ${s}|${num(v, u)} ${share}`) + ((soft || tone[s] === 'rose') && size > 3 ? line(bx + 2.5, top + 1, bx + 2.5, top + size - 1, K.red, 5) : '') + (cut ? box(bx, top, bw, y(0) - y(more), 'red', `${s}|${xs[0]}보다 ${gap(more, u)}`) + text(bx + bw / 2, top + (y(0) - y(more)) / 2, [18, 14, 12].some(q => textWidth(gap(more), q, 800) < bw - 4) ? gap(more) : '', { size: [18, 14, 12].find(q => textWidth(gap(more), q, 800) < bw - 4) ?? 12, weight: 800, at: 'middle', fill: 'var(--sc-on-red)' }) + line(gw / 2 + bw / 2, y(ends[0]), bx, y(ends[0]), K.red, 1.5, '4 3') + (gw - bw > textWidth(share || num(v), 12, 800) + 11 && size > 50 && y(0) - y(more) > 26 ? line(bx - 4, top, bx - 4, y(ends[0]) - 4, K.ink, 1.4) + text(bx - 8, (top + y(ends[0])) / 2, share ? [num(v), share] : num(v), { size: share ? 12 : 13, weight: 800, at: 'end' }) : (c.key(['note', `${x} ${s} ${num(v, u)}${share && ` ${share}`}`]), '')) : '');
      if (mute.includes(s)) {} else if (size > 20) out += text(bx + bw / 2, soft && v >= ends[0] && y(0) - y(ends[0]) > 20 ? (y(ends[0]) + y(0)) / 2 : top + size / 2, cut && y(0) - y(ends[0]) > 20 ? num(ends[0]) : k || !share ? num(v) : bw < 84 && bw > textWidth(share, 12, 800) + 6 && (soft ? y(0) - y(ends[0]) : size) > 34 ? [num(v), share] : bw < 84 ? num(v) : `${num(v)} ${share}`, { size: w < 480 && !k ? 12 : 13, weight: k ? 500 : 800, at: 'middle', fill: soft ? K.ink : tone[s] === 'red' ? 'var(--sc-on-red)' : tone[s] === 'ink' ? K.paper : K.ink, halo: tone[s] === 'hatch' });
      else if (size > 13) out += text(bx + bw / 2, top + size / 2, num(v), { size: 12, at: 'middle', fill: tone[s] === 'red' && !soft ? 'var(--sc-on-red)' : tone[s] === 'ink' ? K.paper : K.ink, halo: tone[s] === 'hatch' });
      else if (v && (gw - bw) > textWidth(num(v), 12, 500) + 8) aside.push({ x: bx + bw + 4, y: top + size / 2, s: num(v) });
      if (!k) { if (prev && !grown) out += line(prev[0], prev[1], bx, top, K.red, 1.5, '4 3'); prev = [bx + bw, top]; }
      base += v;
    });
    out += spread(aside, 14, 8, h - 38).map(p => text(p.x, p.y, p.s, { size: 12, halo: true })).join('');
    out += text(bx + bw / 2, base ? y(base) - 12 : h - 44, whole ? num(base, w < 480 ? '' : u) : base ? '합계 미정' : '자료 없음', { size: whole ? 14 : 12, weight: whole ? 800 : 600, at: 'middle', fill: whole ? K.ink : K.sub }) + text(bx + bw / 2, h - 11, wrap(tight ? shortDate(x, true) : x, gw + (tight ? 3 : -2), tight ? 12 : 14, 600, 1), { size: tight ? 12 : 14, weight: 600, at: 'middle' });
  });
  // 떼어 낸 자리와 다시 세운 자리를 점선으로 잇는다
  if (panel?.at && grown) { const bx = gw * (xs.length - .5) + bw / 2, [px, top, low] = panel.at; out += line(bx, y(ends[1]), px, top, K.red, 1.3, '4 3') + line(bx, y(ends[0]), px, low, K.red, 1.3, '4 3'); }
  return out + line(0, h - 30, w, h - 30, K.ink, 2) + (panel?.svg ?? '');
}
function redKey(c, stars, all, goal, name) {
  const same = f => stars.length > 1 && stars.every(v => v != null && f(v)) && all.filter(v => v != null && f(v)).length === stars.length, why = c.o.highlightLabel ?? (goal == null ? '' : same(v => v < goal) ? `${name} 미만` : same(v => v >= goal) ? `${name} 이상` : '');
  if (stars.length && why) c.key(['red', why]);
}
function relay(c) {
  const { w, h, rows, e, u, o } = c, v = rows.map(r => r[e.value]), names = rows.map(r => r[e.label]), n = rows.length, dp = places(v), say = (q, unit = '') => num(q, unit, dp, dp === 1);
  if (!o.chain || n < 4 || n > 12 || e.low != null || names.some(other) || v.some((q, i) => !(q > 0) || (i && q > v[i - 1])) || !hot(c, names[0])) return null;
  let k = 0, sum = 0;
  while (k < n - 2 && sum + v[n - 1 - k] <= v[0] + 1e-9) { sum = +(sum + v[n - 1 - k]).toFixed(6); k++; }
  const left = Math.min(w * .3, Math.max(...names.map(s => textWidth(s, 14, 800))) + 12), right = textWidth(say(v[0], u), 17, 800) + 12, x = scale(0, v[0], left, w - right), rest = +(v[0] - sum).toFixed(dp), tail = `${say(sum, u)}`, lead = `${k}개를 이으면`;
  if (k < 2 || names.some(s => textWidth(s, 14, 800) > left - 10) || textWidth(say(v[n - 1]), 14, 800) + 8 > x(v[n - 1]) - left || left + Math.max(textWidth(lead, 13, 700), textWidth(tail, 17, 800)) + 14 > x(sum - v[n - 1])) return null;
  c.room(n * 34 + 8);
  c.key(['ink', `작은 쪽 ${k}개를 이어 붙임`]);
  const step = h / n, bh = Math.min(30, step * .7), Y = i => step * (i + .5), from = n - k;
  let run = 0;
  const bars = rows.map((r, i) => {
    const link = i >= from, a = link ? run : 0, on = !i, tone = on ? 'red' : link ? 'ink' : 'sand', X = x(a), end = x(a + v[i]), out = box(X, Y(i) - bh / 2, end - X, bh, tone, `${names[i]}|${num(v[i], u)}`);
    if (link) run += v[i];
    return (link && i > from ? line(X, Y(i - 1) + bh / 2, X, Y(i) - bh / 2, K.ink, 2) : '') + out + text(left - 10, Y(i), names[i], { size: 14, weight: on ? 800 : 600, at: 'end' })
      + (link ? text((X + end) / 2, Y(i), say(v[i]), { size: 14, weight: 800, at: 'middle', fill: K.paper }) : text(end + 8, Y(i), say(v[i], on ? u : ''), { size: on ? 17 : 14, weight: 800, fill: on ? K.red : K.ink }));
  }).join('');
  const X = x(v[0]), Z = Y(n - 1), a = x(sum - v[n - 1]) - 10, miss = [`${say(rest, u)}`, '모자람'];
  // 1위의 끝을 아래까지 내려, 이어 붙인 끝이 어디서 멎는지 본다
  return line(X, Y(0) + bh / 2, X, Z + bh / 2, K.red, 1.8, '4 4') + bars + text(a, Z - 9, lead, { size: 13, weight: 700, at: 'end' }) + text(a, Z + 9, tail, { size: 17, weight: 800, at: 'end' })
    + (rest > 0 ? text(X + 7, Z, miss, { size: 13, weight: 800, fill: K.red }) : text(X + 7, Z, '1위와 같음', { size: 13, weight: 800, fill: K.red }));
}
function stacks(names, room, w) { return w < 480 && names.some(n => wrap(n, room - 12, 14, 700, 9).length > 2); }
function stairs(c) {
  const { w, h, rows, e, u, o } = c, v = rows.map(r => r[e.value]), names = rows.map(r => r[e.label]), n = rows.length, wide = w >= 480, dp = places(v), stars = rows.filter(r => hot(c, r[e.label]));
  if (n < 3 || n > (wide ? 10 : 9) || o.goal != null || o.max != null || e.low != null || e.high != null || names.some(other) || v.some((q, i) => q == null || q < 0 || (i && q > v[i - 1])) || !v[0]) return null;
  const say = (q, unit = '') => num(q, unit, dp, dp === 1), drop = i => +(v[i - 1] - v[i]).toFixed(dp), lead = o.gap && stars.length === 1 && hot(c, names[0]) && v[0] > v[1], big = lead ? gap(+(v[0] - v[1]).toFixed(dp), u) : '';
  if (wide) {
    const cw = w / n, foot = 40, y = scale(0, v[0], h - foot, 30);
    if (names.some(s => wrap(s, cw - 6, 13, 700, 9).length > 2) || v.some(q => textWidth(say(q), 15, 800) > cw - 6) || (lead && y(v[1]) - y(v[0]) < 26 && textWidth(big, 15, 800) > cw)) return null;
    if (!lead) redKey(c, stars.map(r => r[e.value]), v, null, '');
    c.key(['note', `층마다 적은 숫자는 바로 위 순위와의 차이${u.trim() ? `(${u.trim()})` : ''}. 1위는 2위보다 앞선 몫`]);
    return rows.map((r, i) => {
      const x = cw * i, on = hot(c, names[i]), top = y(v[i]), tall = h - foot - top, cut = lead && !i, mid = x + cw / 2;
      return box(x, top, cw, tall, cut ? 'rose' : on ? 'red' : 'sand', `${names[i]}|${num(v[i], u)}`)
        + (cut ? box(x, top, cw, y(v[1]) - top, 'red', `${names[0]}|${big} 앞섬`) + (y(v[1]) - top >= 24 ? text(mid, (top + y(v[1])) / 2, textWidth(big, 15, 800) < cw - 6 ? big : gap(+(v[0] - v[1]).toFixed(dp)), { size: 15, weight: 800, at: 'middle', fill: 'var(--sc-on-red)' }) : text(mid, y(v[1]) + 13, big, { size: 13, weight: 800, at: 'middle', fill: K.red })) : '')
        + (i && !(lead && i === 1) && tall > 30 ? text(mid, top + 14, drop(i) ? say(-drop(i)) : '같음', { size: 12, weight: 600, at: 'middle', fill: on ? 'var(--sc-on-red)' : K.sub }) : '')
        + text(mid, top - 13, say(v[i]), { size: i ? 15 : 17, weight: 800, at: 'middle' })
        + text(mid, h - foot + 19, wrap(names[i], cw - 6, 13, 700, 2), { size: 13, weight: on ? 800 : 600, at: 'middle' });
    }).join('') + `<path d="M0 ${(h - foot).toFixed(1)}${v.map((q, i) => `V${y(q).toFixed(1)}H${(cw * (i + 1)).toFixed(1)}`).join('')}V${(h - foot).toFixed(1)}" fill="none" stroke="${K.ink}" stroke-width="2.5" pointer-events="none"/>` + line(0, h - foot, w, h - foot, K.ink, 2.5);
  }
  const left = Math.max(...names.map(s => textWidth(s, 13, 700))) + 12, right = Math.max(...v.map(q => textWidth(say(q, u), 13, 800))) + 10;
  if (left > w * .34) return null;
  if (!lead) redKey(c, stars.map(r => r[e.value]), v, null, '');
  c.key(['note', `막대 안의 숫자는 바로 위 순위와의 차이${u.trim() ? `(${u.trim()})` : ''}. 1위는 2위보다 앞선 몫`]);
  c.room(8 + n * 34);
  const x = scale(0, v[0], left, w - right), step = (h - 8) / n;
  return rows.map((r, i) => {
    const t = 4 + step * i, on = hot(c, names[i]), end = x(v[i]), cut = lead && !i, W = end - x(v[1]);
    return box(left, t, end - left, step, cut ? 'rose' : on ? 'red' : 'sand', `${names[i]}|${num(v[i], u)}`)
      + (cut ? box(x(v[1]), t, W, step, 'red', `${names[0]}|${big} 앞섬`) + [big, gap(+(v[0] - v[1]).toFixed(dp))].filter(s => textWidth(s, 13, 800) < W - 6).slice(0, 1).map(s => text(x(v[1]) + W / 2, t + step / 2, s, { size: 13, weight: 800, at: 'middle', fill: 'var(--sc-on-red)' })).join('') : '')
      + (i && !(lead && i === 1) && end - left > 44 ? text(end - 6, t + step / 2, drop(i) ? say(-drop(i)) : '같음', { size: 12, weight: 600, at: 'end', fill: on ? 'var(--sc-on-red)' : K.sub }) : '')
      + text(left - 8, t + step / 2, names[i], { size: 13, weight: on ? 800 : 600, at: 'end' }) + text(end + 7, t + step / 2, say(v[i], u), { size: 13, weight: 800 });
  }).join('') + `<path d="M${left.toFixed(1)} 4${v.map((q, i) => `H${x(q).toFixed(1)}V${(4 + step * (i + 1)).toFixed(1)}`).join('')}H${left.toFixed(1)}" fill="none" stroke="${K.ink}" stroke-width="2" pointer-events="none"/>` + line(left, 4, left, 4 + step * n, K.ink, 2.5);
}
function area(c) { return wedge(c) ?? layers(c); }
function between(c, xs, find, x, y) {
  if (!c.o.between) return '';
  const [a, b] = c.o.between, seen = new Set(), lost = [a, b].find(s => !c.rows.some(r => r[c.e.series] === s));
  if (lost) throw new Error(`between에 적은 계열이 data에 없습니다: ${lost}`);
  const out = xs.slice(1).map((q, k) => {
    const [a0, b0, a1, b1] = [find(xs[k], a), find(xs[k], b), find(q, a), find(q, b)];
    if ([a0, b0, a1, b1].some(v => v == null)) return '';
    const d0 = a0 - b0, d1 = a1 - b1, t = d0 * d1 < 0 ? d0 / (d0 - d1) : null, X = [x(k), x(k + 1)], note = `${shortDate(q)} ${a}과 ${b}의 차이|${gap(d1, c.u)}`, fill = (list, d) => { if (!d) return ''; const tone = d > 0 ? 'rose' : 'hatch'; seen.add(tone); return `<path d="${points(list, true)}" fill="${K[tone]}"${tip(note)}/>`; };
    if (t == null) return fill([[X[0], y(a0)], [X[1], y(a1)], [X[1], y(b1)], [X[0], y(b0)]], d0 || d1);
    const meet = [X[0] + (X[1] - X[0]) * t, y(a0 + (a1 - a0) * t)];
    return fill([[X[0], y(a0)], meet, [X[0], y(b0)]], d0) + fill([meet, [X[1], y(a1)], [X[1], y(b1)]], d1);
  }).join('');
  c.key(seen.has('rose') && ['rose', `${a} 쪽이 높음`], seen.has('hatch') && ['hatch', `${b} 쪽이 높음`]);
  return out;
}
function ladder(c, xs, find, x, y) {
  const [a, b] = c.o.between, d = xs.map(q => minus(find(q, a), find(q, b))), room = Math.abs(x(1) - x(0)), wide = Math.min(24, room * .5), last = xs.length - 1, most = Math.max(...d.map(v => textWidth(v == null ? '' : gap(v), 13, 800))) + 6, fs = most < room ? 13 : 12, turn = d.findIndex((v, i) => i && v != null && d[i - 1] != null && v * d[i - 1] < 0), held = [];
  // 자리가 모자라면 마지막과 순위가 뒤집힌 앞뒤를 먼저 적고, 남는 자리에 나머지를 적는다
  uniq([last, turn, turn - 1, 0, ...d.map((_, i) => i)]).forEach(i => { if (d[i] == null) return; const q = textWidth(gap(d[i]), fs, 800) / 2; if (held.every(p => Math.abs(p.x - x(i)) > p.q + q + 1)) held.push({ i, x: x(i), q }); });
  c.key(d.some(v => v < 0) && ['hatch', `${b}에 뒤진 폭`], d.some(v => v > 0) && ['red', `앞선 폭`], ['note', `맨 아래 숫자는 ${a}에서 ${josa(b, '을', '를')} 뺀 값`]);
  return d.map((v, i) => {
    if (v == null) return '';
    const p = y(find(xs[i], a)), q = y(find(xs[i], b)), top = Math.min(p, q), tall = Math.abs(p - q), on = held.some(p => p.i === i), X = x(i);
    return (v ? box(X - wide / 2, top, wide, tall, v > 0 ? 'red' : 'hatch', `${shortDate(xs[i])} ${a}과 ${b}의 차이|${gap(v, c.u)}`) : '') + (!on ? '' : text(X, c.h + 11, gap(v), { size: fs, weight: 800, at: 'middle', fill: v > 0 ? K.red : K.ink }));
  }).join('');
}
function layers(c) {
  parts(c, c.e.y, c.e.x, '. 그때는 비워 둠');
  const { w, h, rows, e, u } = c, axis = timeAxis(rows.map(r => r[e.x])), xs = axis.xs, ss = uniq(rows.map(r => r[e.series])).sort((a, b) => hot(c, b) - hot(c, a)), tone = Object.assign(tones(c, ss), Object.fromEntries(ss.filter(s => hot(c, s)).slice(1).map(s => [s, 'rose']))), find = (x, s) => rows.find(r => r[e.x] === x && r[e.series] === s)?.[e.y] ?? null;
  const whole = xs.map(x => ss.every(s => find(x, s) != null)), spans = runs(xs, (_, i) => whole[i]), sums = xs.map((x, i) => whole[i] ? total(ss.map(s => find(x, s))) : 0);
  if (!spans.length) throw new Error('모든 계열의 값이 함께 있는 시점이 없어 쌓을 수 없습니다. 라인 차트를 쓰세요.');
  if (xs.length < 2) throw new Error('시점이 하나뿐입니다. 구성만 견줄 때는 비율 막대나 누적 막대 차트를 쓰세요.');
  if (axis.gone.length) c.key(['none', `빠진 때 ${axis.gone.length}곳은 비워 둠`]);
  const yt = ticks(0, Math.max(...sums), 4), post = w < 480 ? 34 : 46, axisW = textWidth(num(yt.at(-1)), 12, 500) + 12, left = axisW, right = Math.max(...ss.map(s => textWidth(s, 14, 800))) + 18 + post, x = i => left + post + 10 + (w - left - post - 10 - right) * axis.at(i), y = scale(0, Math.max(...sums), h - 30, 24), first = spans[0][0], end = spans.at(-1).at(-1);
  let base = xs.map(() => 0), names = [], out = yt.map(t => text(left + post + 4, y(t), num(t), { size: 12, at: 'end', fill: K.sub }) + line(left + post + 6, y(t), left + post + 10, y(t), K.edge)).join('') + axisNames(axis.names, xs.map((_, i) => x(i)), h - 11);
  ss.forEach((s, k) => {
    const top = base.map((b, i) => b + (whole[i] ? find(xs[i], s) : 0));
    out += spans.map(p => { const q = p.length > 1 ? p.map(i => [x(i), i]) : [[x(p[0]) - 4, p[0]], [x(p[0]) + 4, p[0]]]; return shape([...q.map(([X, i]) => [X, y(top[i])]), ...q.map(([X, i]) => [X, y(base[i])]).reverse()], tone[s], `${s}|${shortDate(xs[p.at(-1)])} ${num(find(xs[p.at(-1)], s), u)}`); }).join('');
    base = top;
  });
  if ([first, end].some(i => total(ss.map(s => Math.round(find(xs[i], s) / sums[i] * 100))) !== 100)) c.key(['note', '비중은 반올림해 합이 100%가 아닐 수 있음']);
  // 양 끝에 100%짜리 자를 세워, 가운데의 양과 따로 비중을 잰다
  [[first, 0], [end, x(end) + 10]].forEach(([i, X], side) => {
    let run = 0;
    out += text(X + post / 2, 11, [`${shortDate(xs[i])} 비중`, shortDate(xs[i])].find(s => textWidth(s, 12, 700) <= post + 10) ?? '비중', { size: 12, weight: 700, at: 'middle', fill: K.sub });
    ss.forEach((s, k) => {
      const v = find(xs[i], s) / sums[i], t = v * (h - 54), Y = h - 30 - run - t, on = hot(c, s) || !k; run += t;
      out += box(X, Y, post, t, tone[s], `${shortDate(xs[i])} ${s}|${num(v * 100, '%')}`) + (on ? '' : t > 15 ? text(X + post / 2, Y + t / 2, num(v * 100, '%', 0), { size: 12, at: 'middle', fill: tone[s] === 'ink' ? K.paper : K.ink, halo: tone[s] === 'hatch' }) : '');
      if (on) out += t > 15 ? text(X + post / 2, Y + t / 2, num(v * 100, '%', 0), { size: Math.min(t - 3, post > 40 ? 18 : 14), weight: 800, at: 'middle', fill: tone[s] === 'red' ? 'var(--sc-on-red)' : K.ink }) : plate(X + post / 2, Y - 11, num(v * 100, '%', 0), { size: 14, weight: 800, at: 'middle', fill: K.red });
      if (side) names.push({ s, y: Y + t / 2 });
    });
    out += `<path pointer-events="none" d="${Array.from({ length: 9 }, (_, k) => `M${side ? X : X + post} ${(h - 30 - (h - 54) * (k + 1) / 10).toFixed(1)}h${(side ? 1 : -1) * (k === 4 ? 9 : 5)}`).join('')}" stroke="${K.ink}"/>`;
  });
  return out + spread(names, 20, 30, h - 36).map(p => text(x(end) + post + 16, p.y, p.s, { size: 14, weight: hot(c, p.s) ? 800 : 600, halo: true })).join('') + line(0, h - 30, post, h - 30, K.ink, 2) + line(x(first), h - 30, x(end) + post + 10, h - 30, K.ink, 2);
}
function lines(c) {
  const { rows, e, u } = c, axis = timeAxis(rows.map(r => r[e.x])), xs = axis.xs, rungs = c.o.between && !c.o.bands && xs.length > 2 && xs.length <= 16 && c.o.between.every(s => rows.some(r => r[e.series] === s)), band = !rungs && c.o.between && c.h > 230 && xs.length <= 24 ? 62 : 0, w = c.w, h = c.h - band - (rungs ? 22 : 0); c = { ...c, h }; const ss = e.series ? uniq(rows.map(r => r[e.series])) : [''], find = (x, s) => rows.find(r => r[e.x] === x && (!e.series || r[e.series] === s))?.[e.y] ?? null;
  const vals = rows.map(r => r[e.y]).filter(v => v != null);
  const marks = [].concat(c.o.mark ?? []);
  if (w < 480 && marks.length > 1) c.room(320);
  if (!vals.length) throw new Error('자료 없음: 그릴 값이 하나도 없습니다.');
  c.key((axis.gone.length || rows.some(r => r[e.y] == null)) && ['none', (l => `선이 끊긴 곳은 자료 없음(${l.slice(0, 3).join(', ')}${l.length > 3 ? ` 외 ${l.length - 3}곳` : ''})`)(axis.gone.map(s => shortDate(s, true)).concat(rows.filter(r => r[e.y] == null).map(r => `${shortDate(r[e.x], true)}${e.series ? ` ${r[e.series]}` : ''}`)))]);
  const lo = Math.min(...vals), hi = Math.max(...vals), pad = (hi - lo) * .08 || Math.abs(hi) * .1 || 1, yt = ticks(lo < 0 ? lo - pad : Math.max(0, lo - pad), hi + pad, 4);
  const left = Math.max(...yt.map(t => textWidth(num(t), 12, 500))) + (rungs ? 26 : 12), lastOf = s => xs.map(q => find(q, s)).findLast(v => v != null) ?? null, right = Math.max(...ss.map(s => textWidth(`${s} ${num(lastOf(s))}`.trim(), 14, 800)), 30) + 20;
  const x = i => left + (w - left - right) * axis.at(i), y = scale(Math.min(yt[0], lo - pad), Math.max(yt.at(-1), hi + pad), h - 30, c.o.bands || marks.length > 1 ? 72 : 44);
  if (lo > 0 && y(0) > h - 24 && (c.o.between || (hi - lo) / hi < .25)) c.key(['note', '세로축은 0부터가 아님']);
  // 좁으면 달을 숫자만 적어 빠지는 달이 없게 한다
  const tight = rungs && axis.names.every(s => /^\d+월$/.test(s)) && x(1) - x(0) < 34 && x(1) - x(0) > 15;
  let out = periods(c, xs, x, left, w - right) + (rungs ? ladder(c, xs, find, x, y) : between(c, xs, find, x, y)) + crosses(xs.map((_, i) => x(i)), yt.map(y)) + yt.map(t => text(left - (rungs ? 24 : 10), y(t), num(t), { size: 12, at: 'end', fill: K.sub })).join('') + (tight ? axis.names.map((s, i) => text(x(i), h - 11, i ? s.replace('월', '') : s, { size: 12, at: 'middle', fill: K.sub })).join('') : axisNames(axis.names, xs.map((_, i) => x(i)), h - 11));
  if (lo < 0) out += line(left, y(0), w - right, y(0), K.ink, 1.5);
  const ends = [], others = ss.filter(s => !hot(c, s));
  [...ss].sort((a, b) => hot(c, a) - hot(c, b)).forEach(s => {
    const on = hot(c, s) || ss.length === 1, p = xs.map((q, i) => { const v = find(q, s); return [x(i), v == null ? null : y(v)]; }), end = p.findLastIndex(q => q[1] != null);
    if (end < 0) { c.key(['none', `자료 없음: ${s}`]); return; }
    ends.push({ s, end, y: p[end][1] });
    out += trail(p, on ? K.red : K.edge, on ? 4 : 2.5, on ? '' : ['', '8 5', '2 5', '14 5 2 5'][others.indexOf(s) % 4]) + p.map(([px, py], i) => py == null ? '' : `<rect x="${(px - 5).toFixed(1)}" y="${(py - 5).toFixed(1)}" width="10" height="10" fill="${on ? K.red : K.edge}" opacity="${i === end ? 1 : 0}"${tip(`${shortDate(xs[i])} ${s}|${num(find(xs[i], s), u)}`)}/>`).join('');
  });
  if (e.series) uniq(ends.map(p => p.end)).forEach(k => { out += spread(ends.filter(p => p.end === k), 20, 12, h - 34).map(p => text(x(k) + (rungs ? 18 : 14), p.y, `${p.s} ${num(lastOf(p.s))}`, { size: 14, weight: hot(c, p.s) ? 800 : 600, halo: true })).join(''); });
  // 강조한 선은 처음 값도 적어, 얼마에서 얼마로 갔는지 축을 보지 않고 읽게 한다
  const main = ss.length === 1 ? ss[0] : ss.find(s => hot(c, s)), b0 = main == null ? -1 : xs.findIndex(q => find(q, main) != null), e0 = main == null ? -1 : xs.findLastIndex(q => find(q, main) != null);
  const first = [];
  if (rungs && b0 >= 0 && b0 < e0) { const v0 = find(xs[b0], main), tw = textWidth(num(v0), 14, 800), side = Math.min(24, (x(1) - x(0)) * .5) / 2 + 5, high = main !== c.o.between[0]; if (!high && x(1) - x(0) > tw + side * 2 && y(v0) - y(find(xs[1], main) ?? v0) < 14) { out += text(x(b0) + side, y(v0) - 19, num(v0), { size: 14, weight: 800, fill: K.red, halo: true }); first.push([x(b0) + side, y(v0) - 28, x(b0) + side + tw, y(v0) - 10]); } else c.key(['note', `${main} 첫 값 ${num(v0, u)}`]); }
  else if (b0 >= 0 && b0 < e0) { const v0 = find(xs[b0], main), next = xs.slice(b0 + 1).map(q => find(q, main)).find(v => v != null), near = d => ss.some(s => { const v = s === main ? null : find(xs[b0], s); return v != null && (y(v0) - y(v)) * d > 0 && Math.abs(y(v0) - y(v)) < 34; }), rise = y(v0) - y(next) > 6, up = rise ? near(-1) && !near(1) : !near(1), Y0 = y(v0) + (up ? -16 : 17); first.push([x(b0) + 5, Y0 - 9, x(b0) + 5 + textWidth(num(v0), 14, 800), Y0 + 9]); out += text(x(b0) + 5, y(v0) + (up ? -16 : 17), num(v0), { size: 14, weight: 800, fill: K.red, halo: true }); }
  if (ss.length === 1 && e0 >= 0 && !e.series) out += text(x(e0) + 12, y(find(xs[e0], main)), num(find(xs[e0], main)), { size: 14, weight: 800, fill: K.red, halo: true });
  if (band) {
    const [a, b] = c.o.between, d = xs.map(q => minus(find(q, a), find(q, b))), room = xs.length > 1 ? x(1) - x(0) : 60, most = Math.max(...d.map(v => Math.abs(v ?? 0))) || 1, full = room > Math.max(...d.map(v => textWidth(v == null ? '' : gap(v), 12, 800))) + 5, mid = h + 30, amp = 14;
    // 차이의 크기를 달마다 위아래로 세워, 언제 뒤집혔고 얼마나 벌어졌는지 읽는다
    out += line(left - 4, mid, w - right + 6, mid, K.ink, 1.4) + d.map((v, i) => v == null ? '' : box(x(i) - Math.min(16, room * .3), v > 0 ? mid - amp * v / most : mid, Math.min(32, room * .6), amp * Math.abs(v) / most, v > 0 ? 'red' : 'hatch', `${shortDate(xs[i])} 차이|${gap(v, u)}`) + (full || i === 0 || i === xs.length - 1 ? text(x(i), v > 0 ? mid - amp * v / most - 9 : mid + amp * Math.abs(v) / most + 9, gap(v), { size: 12, weight: 800, at: 'middle', fill: v > 0 ? K.red : K.ink }) : '')).join('');
    c.key(['note', `맨 아래는 ${a}에서 ${josa(b, '을', '를')} 뺀 값`]);
  }
  // 깃발이 여럿이면 앞의 깃발과 겹치지 않는 높이와 방향을 찾고, 자리가 없으면 범례에 적는다
  const spots = marks.map(m => ({ m, i: xs.indexOf(m.x), v: find(m.x, m.series ?? ss.find(s => hot(c, s)) ?? ss[0]) })), miss = spots.filter(p => p.i < 0 || p.v == null), put = [], W = w - right;
  if (miss.length) c.key(['note', `값이 없어 깃발을 못 꽂은 시점: ${miss.map(p => `${p.m.x} ${p.m.label ?? ''}`.trim()).join(', ')}`]);
  // 깃발이 선을 덮지 않도록 위아래와 좌우를 바꿔 가며 가장 빈 자리를 고른다
  const way = ss.flatMap(s => { const p = xs.map((q, i) => [x(i), find(q, s)]); return p.flatMap(([a, v], i) => { const [b, z] = p[i + 1] ?? []; return v == null || z == null ? [] : Array.from({ length: 13 }, (_, k) => [a + (b - a) * k / 12, y(v) + (y(z) - y(v)) * k / 12]); }); });
  return out + spots.filter(p => !miss.includes(p)).sort((a, b) => a.i - b.i).map(({ m, i, v }) => {
    const X = x(i), Y = y(v), tw = textWidth(m.label, 13, 800) + 24, hit = (a, b) => a[0] < b[2] + 3 && a[2] > b[0] - 3 && a[1] < b[3] + 3 && a[3] > b[1] - 3;
    const area = ({ left, pole, down }) => { const l = left ? X >= tw : X + tw > W && X >= tw, a = l ? X - tw : Math.min(X, W - tw), t = down ? Y + pole : Y - pole - 25; return [a, t, a + tw, t + 25]; };
    const all = [16, 7, 30, 46, 62, 80].flatMap(pole => [false, true].flatMap(down => [true, false].map(left => ({ left, pole, down })))).filter(s => { const b = area(s); return b[0] >= 0 && b[1] >= (c.o.bands ? 26 : 0) && b[3] < h - 32 && put.every(q => !hit(b, q) && !hit([X, Math.min(Y, b[1]), X, Math.max(Y, b[3])], q)); });
    const cost = s => { const b = area(s); return way.filter(([a, t]) => a > b[0] - 2 && a < b[2] + 2 && t > b[1] - 4 && t < b[3] + 4).length * 10 + (first.some(q => hit(b, q)) ? 400 : 0) + (s.down ? 8 : 0) + (s.left ? 0 : 3) + s.pole * .3; }, seat = all.sort((a, b) => cost(a) - cost(b))[0];
    if (!seat) { c.key(['note', `${shortDate(m.x)}: ${m.label}`]); return ''; }
    put.push(area(seat), [X - 1, Math.min(Y, area(seat)[1]), X + 1, Math.max(Y, area(seat)[3])]);
    return flag(X, Y, m.label, W, seat);
  }).join('');
}
function periods(c, xs, x, left, end) {
  return (c.o.bands ?? []).map((b, n) => {
    const i = b.from == null ? 0 : xs.indexOf(b.from), j = b.to == null ? xs.length - 1 : xs.indexOf(b.to);
    if (i < 0 || j < 0) throw new Error(`bands에 적은 시점이 data에 없습니다: ${i < 0 ? b.from : b.to}`);
    const a = x(i), z = x(j), tw = textWidth(b.label, 13, 700);
    return `<rect x="${a.toFixed(1)}" y="22" width="${Math.max(2, z - a).toFixed(1)}" height="${(c.h - 52).toFixed(1)}" fill="${K.sand}" opacity="${n % 2 ? .9 : .45}"/>` + (b.from == null ? '' : line(a, 22, a, c.h - 30, K.ink, 1.5, '5 4')) + (b.to == null ? '' : line(z, 22, z, c.h - 30, K.ink, 1.5, '5 4')) + text(Math.max(0, Math.min(a, end - tw)), 10, b.label, { weight: 700 });
  }).join('');
}
function tag(x, y, s) { const w = textWidth(s, 12, 800) + 14; return `<rect x="${(x - w).toFixed(1)}" y="${(y - 11).toFixed(1)}" width="${w.toFixed(1)}" height="21" fill="${K.red}"/>` + text(x - w / 2, y - .5, s, { size: 12, weight: 800, at: 'middle', fill: 'var(--sc-on-red)' }); }
function wedge(c) {
  const { w, h, rows, e, u } = c, axis = timeAxis(rows.map(r => r[e.x])), xs = axis.xs, n = xs.length, names = uniq(rows.map(r => r[e.series])), star = names.filter(s => hot(c, s)), find = (x, s) => rows.find(r => r[e.x] === x && r[e.series] === s)?.[e.y] ?? null, small = w < 480;
  if (star.length !== 1 || names.length < 2 || names.length > 5 || n < 4 || n > 16 || axis.gone.length || rows.some(r => !(r[e.y] >= 0) || r[e.y] == null) || xs.some(x => names.some(s => find(x, s) == null))) return null;
  const sums = xs.map(x => total(names.map(s => find(x, s)))); if (sums.some(v => !v)) return null;
  const rate = (i, s) => find(xs[i], s) / sums[i], others = names.filter(s => s !== star[0]).sort((a, b) => rate(n - 1, b) - rate(n - 1, a)), order = [others[0], star[0], ...others.slice(1)], first = rate(0, star[0]), last = rate(n - 1, star[0]), top = small ? 38 : 34, rh = (h - top) / n;
  if (small) c.room(top + n * 24);
  if (last < first * 1.3 || last < .12 || last > .8 || rh < (small ? 15 : 17)) return null;
  const lw = Math.max(...axis.names.map(s => textWidth(s, 13, 700))) + 10, sumsText = sums.map(v => num(v)), head = small ? '전체' : `전체(${u.trim() || e.y})`, rw = Math.max(textWidth(head, 12, 700), ...sumsText.map(s => textWidth(s, 13, 600))) + 12, X = v => lw + (w - lw - rw) * v, air = Math.min(4, rh * .14), tone = Object.fromEntries([[star[0], 'red'], ...others.map((s, i) => [s, ['sand', 'hatch', 'ink', 'paper'][i]])]);
  const edge = (i, j) => total(order.slice(0, j).map(s => rate(i, s))), mid = (i, k, j) => (edge(i, j) + edge(Math.max(0, Math.min(n - 1, k)), j)) / 2, pct = v => num(v * 100, '%', 0);
  if ([0, n - 1].some(i => total(order.map(s => Math.round(rate(i, s) * 100))) !== 100)) c.key(['note', '비중은 반올림해 합이 100%가 아닐 수 있음']);
  c.key(['note', '널 한 줄이 한 시점의 100%']);
  let out = text(w, top - 12, head, { size: 12, weight: 700, at: 'end', fill: K.sub }) + apart(order.map((s, j) => { const l = wrap(s, small ? 58 : 130, small ? 12 : 14, 800, 2); return { s, l, x: X((edge(0, j) + edge(0, j + 1)) / 2), w: Math.max(...l.map(q => textWidth(q, small ? 12 : 14, 800))) }; }), lw, w - rw + 4, 6).map(p => text(p.x, top - 12 - (p.l.length - 1) * 7.5, p.l, { size: small ? 12 : 14, weight: 800, at: 'middle', fill: p.s === star[0] ? K.red : K.ink })).join('');
  xs.forEach((x, i) => {
    const y = top + rh * i, y1 = y + rh - air, m = (y + y1) / 2, ends = i === 0 || i === n - 1;
    order.forEach((s, j) => {
      const v = rate(i, s); if (!v) return;
      const side = k => [[X(mid(i, i - 1, k)), y], [X(edge(i, k)), m], [X(mid(i, i + 1, k)), y1]], on = s === star[0], cx = X((edge(i, j) + edge(i, j + 1)) / 2), t = tone[s], say = pct(v), fs = (on ? ends ? [Math.min(20, rh - 4), 14, 13] : [13] : [12]).find(q => textWidth(say, q, 800) + (small ? 1 : 3) < v * (w - lw - rw)) ?? 12;
      out += shape([...side(j), ...side(j + 1).reverse()], t, `${axis.names[i]} ${s}|${num(find(x, s), u)} (${say})`) + ((on || ends) && textWidth(say, fs, 800) + (small ? 0 : 3) < v * (w - lw - rw) ? text(cx, m, say, { size: fs, weight: on ? 800 : 600, at: 'middle', fill: on ? 'var(--sc-on-red)' : t === 'ink' ? K.paper : K.ink, halo: t === 'hatch' }) : '');
    });
    out += text(0, m, axis.names[i], { weight: ends ? 800 : 500, fill: ends ? K.ink : K.sub }) + text(w, m, sumsText[i], { weight: ends ? 800 : 500, at: 'end', fill: ends ? K.ink : K.sub });
  });
  return out;
}
function bubble(c) { return lots(c) ?? grid(c); }
function floorPlan(c) {
  const { w, h, rows, e, u } = c, kids = n => rows.filter(r => r[e.parent] === n[e.id]), roots = rows.filter(r => r[e.parent] == null || r[e.parent] === ''), root = roots[0], wide = w >= 480;
  if (roots.length !== 1) return null;
  const tops = kids(root), teams = tops.map(kids), flat = teams.flat(), on = r => hot(c, r[e.id]) || hot(c, r[e.label]), sum = l => total(l.map(r => r[e.value])), all = sum(flat);
  if (tops.length < 2 || teams.some(l => !l.length) || rows.length !== 1 + tops.length + flat.length || flat.some(r => !(r[e.value] > 0) || !Number.isInteger(r[e.value])) || uniq(rows.map(r => r[e.label])).length < rows.length || (c.o.highlight != null && !rows.some(on))) return null;
  const H = wide ? h : Math.max(h, 540), hall = wide ? 28 : 26, head = wide ? 38 : 0, side = wide ? 0 : 74, gapW = wide ? 10 : 8, rooms = [];
  const sayN = r => num(r[e.value], u), one = q => textWidth(`${q.r[e.label]} ${sayN(q.r)}`, 12, 700) < q.w - 10, name = q => wrap(q.r[e.label], q.w - 5, 12, 700, 9), under = q => one(q) ? 22 : 20 + name(q).length * 14;
  // 이름 자리를 뺀 나머지, 곧 점이 들어갈 자리의 넓이를 인원에 맞춘다. 이름의 줄 수는 폭에 달려 있어 몇 번 되풀이해 맞춘다
  let wings = [], plan = tops.map(() => ({ len: ((wide ? w : H - hall) - gapW * (tops.length - 1)) / tops.length, down: true }));
  const run = (wide ? w : H - hall) - gapW * (tops.length - 1), body = H - hall - head;
  const lay = () => { rooms.length = 0; let at = wide ? 0 : hall; wings = tops.map((t, i) => { const n = sum(teams[i]), { len, down, c: k } = plan[i], z = wide ? { x: at, y: hall, w: len, h: H - hall } : { x: 0, y: at, w, h: len }; let p = wide ? hall + head : down ? at : side; at += len + gapW; teams[i].forEach(r => { const q = { r, i, on: on(t) || on(r) }; if (wide || down) { q.x = wide ? z.x : side; q.w = wide ? z.w : w - side; q.y = p; q.h = under(q) + 3 + (k ?? 0) * r[e.value] / q.w; p += q.h; } else { q.x = p; q.y = z.y; q.w = (w - side) * r[e.value] / n; q.h = len; p += q.w; } rooms.push(q); }); return { t, n, on: on(t), ...z }; }); };
  for (let turn = 0; turn < 8; turn++) {
    lay();
    const mine = i => rooms.filter(q => q.i === i), fixed = i => total(mine(i).map(q => under(q) + 3));
    if (wide) { const need = tops.map((_, i) => wings[i].n / Math.max(20, body - fixed(i))), k = run / total(need); plan = need.map(q => ({ len: q * k, down: true, c: k })); }
    else { const downs = tops.map((_, i) => teams[i].some(r => (w - side) * r[e.value] / wings[i].n < 62) && teams[i].length > 1 && wings[i].n / all > .3), base = tops.map((_, i) => plan[i].down === downs[i] ? downs[i] ? fixed(i) : Math.max(...mine(i).map(under)) + 3 : downs[i] ? 25 * teams[i].length : 39), k = (run - total(base)) / all; plan = tops.map((_, i) => ({ len: base[i] + k * wings[i].n, down: downs[i], c: k * (w - side) })); }
  }
  lay();
  if (rooms.some(q => { const l = name(q); return q.h < under(q) + 7 || l.length > (q.r[e.label].includes(' ') ? 2 : 1) || l.some(s => textWidth(s, 12, 700) > q.w - 5) || textWidth(sayN(q.r), 12, 700) > q.w - 5; }) || wings.some(z => { const l = wrap(z.t[e.label], (wide ? z.w : side) - 8, 13, 800, 9); return l.length > 2 || (!wide && z.h < 44) || l.some(s => textWidth(s, 13, 800) > (wide ? z.w : side) - 4); })) return null;
  // 점 하나가 뜻하는 인원은 모든 방에 똑같이 적용한다
  const seats = (q, k, p) => { const top = q.y + under(q), cols = Math.floor((q.w - 6) / p), lines = Math.floor((q.y + q.h - 3 - top) / p); return cols * lines >= Math.ceil(q.r[e.value] / k); };
  const unit = [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000].find(k => rooms.every(q => seats(q, k, 7))), pitch = unit && Array.from({ length: 29 }, (_, i) => 14 - i * .25).find(p => rooms.every(q => seats(q, unit, p)));
  if (!pitch || rooms.some(q => q.r[e.value] < unit)) return null;
  if (!wide) c.room(540);
  c.key(['note', `점 하나가 ${num(unit, u)}, 모든 방에 같은 간격`]);
  // 점의 크기와 간격은 어느 방이나 같다. 점이 차지한 넓이가 그대로 인원이다
  const dots = q => { const k = q.r[e.value] / unit, cols = Math.floor((q.w - 6) / pitch), x = q.x + (q.w - cols * pitch) / 2, top = q.y + under(q); return Array.from({ length: Math.ceil(k - 1e-9) }, (_, j) => `<circle cx="${(x + pitch * (j % cols + .5)).toFixed(1)}" cy="${(top + pitch * (Math.floor(j / cols) + .5)).toFixed(1)}" r="${(pitch * .36 * Math.sqrt(Math.min(1, k - j))).toFixed(1)}" fill="${q.on ? K.red : K.ink}"/>`).join(''); };
  const total0 = `${root[e.label]} 산하 ${num(all, u)}`;
  return text(0, 10, total0, { size: 14, weight: 800 })
    + rooms.map(q => `<g${tip(`${q.r[e.label]}|${sayN(q.r)}`)}><rect x="${q.x.toFixed(1)}" y="${q.y.toFixed(1)}" width="${q.w.toFixed(1)}" height="${q.h.toFixed(1)}" fill="${q.on ? K.rose : K.paper}" stroke="${K.edge}"/>` + (one(q) ? text(q.x + 4, q.y + 12, q.r[e.label], { size: 12, weight: 700 }) + text(q.x + 8 + textWidth(q.r[e.label], 12, 700), q.y + 12, sayN(q.r), { size: 12, weight: 600, fill: K.sub }) : name(q).map((s, j) => text(q.x + 4, q.y + 11 + j * 14, s, { size: 12, weight: 700 })).join('') + text(q.x + 4, q.y + 11 + name(q).length * 14, sayN(q.r), { size: 12, weight: 600, fill: K.sub })) + dots(q) + '</g>').join('')
    + wings.map(z => { const W = wide ? z.w : side, T = wide ? head : z.h, l = wrap(z.t[e.label], W - 8, 13, 800, 2), s = num(z.n, u), flatName = wide && l.length === 1; return box(z.x, z.y, W, T, z.on ? 'red' : 'sand', `${z.t[e.label]}|${s}`) + text(z.x + W / 2, z.y + T / 2, flatName || !wide ? [...l, s] : [l[0], `${l[1]} ${s}`], { size: 13, weight: 800, at: 'middle', fill: z.on ? 'var(--sc-on-red)' : K.ink }) + `<rect x="${z.x.toFixed(1)}" y="${z.y.toFixed(1)}" width="${z.w.toFixed(1)}" height="${z.h.toFixed(1)}" fill="none" stroke="${z.on ? K.red : K.ink}" stroke-width="3" pointer-events="none"/>`; }).join('');
}
function grid(c) {
  const tall = c.w < 480, rows = filled(c, [c.e.x, c.e.y, c.e.size], c.e.label).sort((a, b) => b[c.e.size] - a[c.e.size]), book = tall ? roster(rows.map((q, i) => ({ n: i + 1, s: q[c.e.label], v: [num(q[c.e.size]), num(q[c.e.x], c.o.xUnit ?? ''), num(q[c.e.y], c.o.yUnit ?? '')].join(' / '), on: hot(c, q[c.e.label]) })), c.w) : null, whole = c.h, tiny = [];
  // 좁은 화면에서는 더미에 번호만 달고 이름과 크기는 아래 목록에 적는다
  if (book) { c.room(book.h + 250); c = { ...c, h: c.h - Math.min(book.h, c.h * .5) }; }
  const { w, h, e, u, o } = c, top = rows[0][e.size];
  if (rows.at(-1)[e.size] < 0 || !top) throw new Error('크기가 될 값에 음수가 있거나 모두 0입니다. 음수는 넓이로 그릴 수 없으니 막대 차트나 산점도를 쓰세요.');
  const { x, y, svg } = plane(c, rows.map(r => r[e.x]), rows.map(r => r[e.y]), 46, w < 480 ? .2 : .13), R = Math.min(w, h) * (w < 480 ? .085 : .13), t = ticks(0, top, w < 480 ? 16 : 26), unit = t[1] - t[0], small = Math.min(1, ...rows.filter(q => q[e.x]).map(q => Math.abs(x(q[e.x]) - x(0)) / (R * .89 * Math.sqrt(q[e.size] / top) + 2))), base = Math.sqrt(Math.PI * R * R / (top / unit)) * Math.max(.6, small),
    // 더미는 넓이가 크기인 정사각형이다. 모눈 한 칸이 단위 하나다
    pile = (X, Y, v, one, side, kind, title) => { const s = Math.max(3, side * Math.sqrt(v / one)), a = X - s / 2, b = Y - s / 2, steps = Array.from({ length: Math.ceil(s / side - .02) - 1 }, (_, i) => side * (i + 1)); return { area: [a, b, s, s], svg: box(a, b, s, s, kind, title) + steps.map(d => line(a, b + s - d, a + s, b + s - d, kind === 'red' ? K.paper : K.edge, .8) + line(a + d, b, a + d, b + s, kind === 'red' ? K.paper : K.edge, .8)).join('') }; },
    fit = k => rows.map(q => pile(x(q[e.x]), y(q[e.y]), q[e.size], unit, base * k, 'sand', '').area), clash = l => l.some((a, i) => l.some((b, j) => j > i && a[0] < b[0] + b[2] && b[0] < a[0] + a[2] && a[1] < b[1] + b[3] && b[1] < a[1] + a[3])), cell = base * ([1, .9, .8, .7, .6].find(k => !clash(fit(k))) ?? .8), xu = o.xUnit ?? '', yu = o.yUnit ?? '', below = rows.some(q => q[e.x] < 0);
  c.key(['sand', `모눈 한 칸이 ${e.size} ${num(unit, u)}`], tall && ['note', `이름 옆은 ${e.size}(${u.trim()}) / ${e.x} / ${e.y}`]);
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
function lots(c) {
  const { w, h, e, u, o } = c, rows = c.rows.filter(r => r[e.size] > 0 && r[e.x] != null && r[e.y] != null).sort((a, b) => a[e.x] - b[e.x]), n = rows.length, small = w < 600, xu = o.xUnit ?? '%', yu = o.yUnit ?? '%';
  if (!o.growth || n !== c.rows.length || n < 3 || n > 10 || rows.some(r => r[e.y] <= 0 || r[e.x] <= -60 || r[e.x] > 300)) return null;
  const now = r => r[e.size], was = r => now(r) / (1 + r[e.x] / 100), land = r => Math.max(now(r), was(r)), all = total(rows.map(land)), high = Math.max(...rows.map(r => r[e.y])), money = r => num(now(r) * r[e.y] / 100, '', 0), said = r => `${r[e.label]}|${e.x} ${num(r[e.x], xu)}, ${e.y} ${num(r[e.y], yu)}, ${e.size} ${num(now(r), u)}`, cut = rows.findIndex(r => r[e.x] >= 0);
  if (small) c.room(44 + n * 44);
  const lead = small ? 0 : 52, span = small ? h - 34 : w - 4 - lead, air = small ? 8 : 12, extra = cut > 0 ? small ? 18 : 14 : 0, k = (span - air * (n - 1) - extra) / all, seats = [];
  if (k * Math.min(...rows.map(now)) < (small ? 11 : 24)) return null;
  let run = small ? 26 : 2 + lead; rows.forEach((r, i) => { if (i && i === cut) run += extra; seats.push({ r, a: run, b: run + now(r) * k, c: run + land(r) * k }); run += land(r) * k + air; });
  const say = l => Math.max(...l.map(s => textWidth(s, 13, 800))), gap3 = Math.max(44, say(rows.map(r => num(r[e.x], xu))) + 9), gapP = gap3 + say(rows.map(r => num(now(r)))) + 9, gutter = gapP + Math.max(textWidth('이익', 12, 600), say(rows.map(money))) + say(rows.map(r => num(r[e.y], yu))) + 13;
  const names = Math.max(...rows.map(r => textWidth(r[e.label], 13, 800))), left = small ? Math.min(w * .26, names) + 8 : 0, base = h - 106, reach = small ? scale(0, high, 0, Math.max(1, w - left - gutter)) : scale(0, high, 0, base - 48);
  if (small && w - left - gutter < 50) return null;
  const lift = rows.some(r => hot(c, r[e.label]) && r[e.x] < 0);
  c.key(['sand', `${small ? '세로' : '가로'} 폭이 ${e.size}, ${small ? '길이' : '높이'}가 ${e.y}, 넓이가 이익`], rows.some(r => r[e.x] > 0) && ['hatch', '한 해 동안 늘어난 몫'], rows.some(r => r[e.x] < 0) && [lift ? 'red' : 'none', '줄어든 몫']);
  const area = (a, b, t, kind, name) => small ? box(left, a, t, b - a, kind, name) : box(a, base - t, b - a, t, kind, name), ghost = (a, b, t, on) => `<rect x="${(small ? left : a).toFixed(1)}" y="${(small ? a : base - t).toFixed(1)}" width="${(small ? t : b - a).toFixed(1)}" height="${(small ? b - a : t).toFixed(1)}" fill="${on ? K.red : K.paper}" stroke="${on ? K.red : K.ink}" stroke-width="1.2"${on ? '' : ' stroke-dasharray="2.5 2.5"'}/>`;
  let out = seats.map(({ r, a, b, c: z }) => { const t = reach(r[e.y]), on = hot(c, r[e.label]), old = a + was(r) * k; return area(a, b, t, on ? r[e.x] < 0 ? 'rose' : 'red' : 'sand', said(r)) + (r[e.x] > 0 && b - old > 1.5 ? area(old, b, t, 'hatch', said(r)) : '') + (r[e.x] < 0 ? ghost(b, Math.max(z, b + 4), t, on || lift) : ''); }).join('');
  if (small) out += seats.map(({ r, a, b }) => { const on = hot(c, r[e.label]), m = (a + b) / 2, fill = on ? K.red : K.ink, weight = on ? 800 : 700; return text(0, m, wrap(r[e.label], left - 8, 12.5, 700, b - a > 28 ? 2 : 1), { size: 12.5, weight }) + text(left + reach(r[e.y]) + 6, m, num(r[e.y], yu), { size: 12.5, weight }) + text(w - gapP, m, money(r), { size: 12.5, weight, at: 'end' }) + text(w - gap3, m, num(now(r)), { size: 12.5, weight: 600, at: 'end', fill: K.sub }) + text(w, m, num(r[e.x], xu), { size: 13, weight: 800, at: 'end', fill }); }).join('') + [[left, e.y, 'start'], [w - gapP, '이익', 'end'], [w - gap3, `${e.size}(${u.trim()})`, 'end'], [w, e.x, 'end']].map(([x, s, at], i) => text(x, 9, i === 2 ? e.size : s, { size: 12, weight: 600, at, fill: K.sub })).join('') + line(left, 20, left, h - 6, K.ink, 2.4);
  else {
    const tags = seats.map(({ r, a, b, c: z }) => { const l = wrap(r[e.label], 66, 13, 700, 2); return { r, x: (a + b) / 2, m: (a + b) / 2, l, w: Math.max(...l.map(s => textWidth(s, 13, 800)), textWidth(num(now(r), u), 12, 600), textWidth(num(r[e.x], xu), hot(c, r[e.label]) ? 20 : 15, 800)) }; });
    if (total(tags.map(t => t.w + 10)) > w - lead) return null;
    const deep = Math.max(...tags.map(t => t.l.length)) * 16, line3 = [deep + 20, deep + 39, deep + 55], earn = (r, q) => num(now(r) * r[e.y] / 100, q, 0), coinU = tags.every(t => textWidth(earn(t.r, u), 12, 800) <= t.w + 4) ? u : '';
    out += seats.map(({ r, a, b }) => { const t = reach(r[e.y]), on = hot(c, r[e.label]); return text((a + b) / 2, base - t - 12, num(r[e.y], yu), { size: on ? 18 : 14, weight: 800, at: 'middle' }); }).join('') + line(lead, base, w, base, K.ink, 3) + text(0, base - 12, wrap(e.y, lead - 4, 12, 700, 1), { size: 12, weight: 700, fill: K.sub });
    out += [e.x, e.size, '이익'].map((s, i) => text(0, base + line3[i], wrap(s, lead - 4, 12, 700, 1), { size: 12, weight: 700, fill: K.sub })).join('') + apart(tags, lead, w, 10).map(t => { const on = hot(c, t.r[e.label]); return line(t.m, base + 2, t.x, base + 9, K.edge, 1) + text(t.x, base + line3[0], num(t.r[e.x], xu), { size: on ? 20 : 15, weight: 800, at: 'middle', fill: on ? K.red : K.ink }) + text(t.x, base + line3[1], num(now(t.r), u), { size: 12, weight: 600, at: 'middle', fill: K.sub }) + text(t.x, base + line3[2], earn(t.r, coinU), { size: 12, weight: 800, at: 'middle' }) + text(t.x, base + 18 + (t.l.length - 1) * 8, t.l, { size: 13, weight: on ? 800 : 600, at: 'middle' }); }).join('');
  }
  // 줄어든 쪽과 늘어난 쪽을 가르는 선
  if (cut > 0) { const p = seats[cut].a - (air + extra) / 2; out += small ? ruler(0, p, w, p, '') + (s => `<rect x="0" y="${(p - 10).toFixed(1)}" width="${(textWidth(s, 12, 700) + 12).toFixed(1)}" height="20" fill="${K.gold}" stroke="${K.ink}"/>` + text(6, p, s, { size: 12, weight: 700, fill: 'var(--sc-on-gold)' }))(`${e.x} 0`) : ruler(p, 24, p, base, `${e.x} 0`, w); }
  return out;
}
function plane(c, xs, ys, left = 46, room = .1, foot = false) {
  const { w, h, o } = c, px = (Math.max(...xs) - Math.min(...xs)) * room || Math.abs(xs[0]) * .5 || 1, py = (Math.max(...ys) - Math.min(...ys)) * room * 1.2 || Math.abs(ys[0]) * .5 || 1, xt = ticks(Math.min(...xs) - px, Math.max(...xs) + px, w < 480 ? 4 : 6), least = foot ? 0 : Math.min(...ys) - py, yt = ticks(least, Math.max(...ys) + py, 5);
  const x = scale(Math.min(...xs) - px, Math.max(...xs) + px, left, w), y = scale(least, Math.max(...ys) + py, h - 44, 24);
  const svg = crosses(xt.map(x), yt.map(y)) + xt.map(t => text(x(t), h - 30, num(t), { size: 12, at: 'middle', fill: K.sub })).join('') + yt.map(t => text(left - 8, y(t), num(t), { size: 12, at: 'end', fill: K.sub })).join('') + line(left, h - 44, w, h - 44, K.ink, 2) + line(left, 24, left, h - 44, K.ink, 2) + text(w, h - 10, o.xLabel ?? c.e.x, { weight: 700, at: 'end' }) + (name => { const near = o.refX?.label && x(o.refX.value) - textWidth(o.refX.label, 12, 700) / 2 - 12 < textWidth(name, 13, 700); if (near) c.key(['note', `세로축은 ${name}`]); return near ? '' : text(0, 9, name, { weight: 700 }); })(o.yLabel ?? c.e.y);
  return { x, y, svg };
}
function rooms(c) {
  const { w, h, rows, e, u } = c, names = uniq(rows.flatMap(r => [r[e.source], r[e.target]])), degree = n => rows.filter(r => r[e.source] === n || r[e.target] === n).length, hub = names.find(n => hot(c, n)) ?? [...names].sort((a, b) => degree(b) - degree(a))[0], tie = (a, b) => rows.find(r => (r[e.source] === a && r[e.target] === b) || (r[e.source] === b && r[e.target] === a))?.[e.value] ?? 0, rest = names.filter(n => n !== hub), near = rest.filter(n => tie(hub, n)), far = rest.filter(n => !tie(hub, n)), tall = w < 640, small = w < 480;
  if (!e.value || rows.some(r => !(r[e.value] > 0) || r[e.source] === r[e.target]) || uniq(rows.map(r => [r[e.source], r[e.target]].sort().join('|'))).length < rows.length || near.length < 3 || near.length > 12 || far.length > 8 || far.some(a => far.some(b => a !== b && tie(a, b)))) return null;
  // 서로 이어진 곳을 한 덩이로 묶고, 이어진 것끼리 이웃하도록 줄 세운다
  const seen = new Set(), visit = (n, g) => { if (seen.has(n)) return g; seen.add(n); g.push(n); rest.filter(m => tie(n, m)).forEach(m => visit(m, g)); return g; }, orders = list => list.length < 2 ? [list] : list.flatMap((q, i) => orders(list.filter((_, j) => j !== i)).map(o => [q, ...o])), groups = [];
  for (const n of rest) {
    if (seen.has(n)) continue;
    const g = visit(n, []), inn = g.filter(q => near.includes(q)), out = g.filter(q => far.includes(q));
    if (!inn.length || inn.length > 6) return null;
    const reach = (o, q) => o.map((p, i) => tie(p, q) ? i : -1).filter(i => i >= 0), line = orders(inn).find(o => { if (o.some((a, i) => o.some((b, j) => j > i + 1 && tie(a, b)))) return false; const spans = out.map(q => reach(o, q)).sort((a, b) => a[0] - b[0] || a.at(-1) - b.at(-1)); return spans.every((s, i) => s.length === s.at(-1) - s[0] + 1 && (!i || spans[i - 1].at(-1) <= s[0])); });
    if (!line) return null;
    groups.push({ line, out: out.map(q => ({ q, on: reach(line, q) })).sort((a, b) => a.on[0] - b.on[0] || a.on.at(-1) - b.on.at(-1)), sum: total(inn.map(q => tie(hub, q))) });
  }
  if (groups.length > 10 || groups.length < 2) return null;
  // 두 벽에 붙는 값의 합이 가장 비슷하도록 나눈다
  const all = total(near.map(n => tie(hub, n))); let best = null;
  for (let k = 1; k < 2 ** groups.length - 1; k++) { const s = total(groups.filter((_, i) => k >> i & 1).map(g => g.sum)), d = Math.abs(all - 2 * s); if (!best || d < best.d - 1e-9) best = { k, d }; }
  const sides = [groups.filter((_, i) => best.k >> i & 1), groups.filter((_, i) => !(best.k >> i & 1))].sort((a, b) => total(b.map(g => g.out.length)) - total(a.map(g => g.out.length))), along = tall ? h : w, cross = tall ? w : h, air = tall ? 8 : 14, count = s => total(s.map(g => g.line.length)), breaks = s => total(s.map(g => g.line.slice(1).filter((n, i) => !tie(n, g.line[i])).length)) + s.length - 1, unit = Math.min(...sides.map(s => (along - breaks(s) * air - 2) / total(s.map(g => g.sum)))), layers = sides.map(s => s.some(g => g.out.length)), size = small || (tall && h < 300) ? 12 : tall ? 14 : 16;
  if (tall) c.room(Math.min(640, 36 / Math.min(...near.map(n => tie(hub, n))) * Math.max(...sides.map(s => total(s.map(g => g.sum)))) + 40));
  const band = tall ? Math.max(44, Math.min(84, textWidth(hub, 15, 800) + 16)) : 62, free = cross - band - 4, parts2 = total(layers.map(l => l ? 1.85 : 1)), deep = Math.min(tall ? 150 : 84, free / parts2), y0 = (cross - band - deep * parts2) / 2 + deep * (layers[0] ? 1.85 : 1), P = (a, d, la, ld) => tall ? [d, a, ld, la] : [a, d, la, ld];
  let out = '', ok = true; const pins = [];
  const room = (a, d, la, ld, t, n, v) => { const [x, y, W, H] = P(a, d, la, ld), l = wrap(n, W - 6, size, 800, H > 48 ? 2 : 1), lines = v == null ? l : H < 48 && l.length < 2 ? [`${l[0]} ${num(v)}`] : [...l, num(v)]; if (l.some(q => q.includes('…')) || lines.length * size * 1.25 > H - 2 || textWidth(lines[0], size, 800) > W - 4 || l.some(q => q.length < 2 && n.length > 1)) ok = false; return box(x, y, W, H, t, `${n}|${v == null ? `${hub} 바로 연결 없음` : num(v, u)}`) + text(x + W / 2, y + H / 2, lines, { size, weight: 800, at: 'middle' }); };
  const pin = (a, d, v) => { const [x, y] = tall ? [d, a] : [a, d], tw = textWidth(num(v), 12, 800) + 10; pins.push([x - tw / 2, y - 9, tw, 18, num(v)]); };
  sides.forEach((s, side) => {
    const used = total(s.map(g => g.sum)) * unit + breaks(s) * air, d0 = side ? y0 + band : y0 - deep, outer = side ? d0 + deep : d0 - deep * .85;
    let at = (along - used) / 2;
    s.forEach(g => {
      const spot = g.line.map((n, i) => { if (i && !tie(n, g.line[i - 1])) at += air; const len = tie(hub, n) * unit, p = { a: at, len }; at += len; out += room(p.a, d0, len, deep, 'rose', n, tie(hub, n)); if (i && tie(n, g.line[i - 1])) pin(p.a, (k => side ? d0 + deep - k : d0 + k)(tall ? textWidth(num(tie(n, g.line[i - 1])), 12, 800) / 2 + 9 : deep * .18), tie(n, g.line[i - 1])); return p; });
      // 중심과 떨어진 곳은 자기가 이어진 방의 바깥벽을 나눠 쓴다
      const seat = g.line.map((_, i) => { const own = g.out.filter(o => o.on.includes(i)); return own.map((o, k) => ({ o, a: spot[i].a + spot[i].len * k / own.length, b: spot[i].a + spot[i].len * (k + 1) / own.length })); });
      g.out.forEach(o => { const own = o.on.map(i => seat[i].find(p => p.o === o)), a = own[0].a + 3, b = own.at(-1).b - 3; out += room(a, outer, b - a, deep * .85, 'paper', o.q); own.forEach((p, i) => pin((Math.max(p.a, a) + Math.min(p.b, b)) / 2, side ? d0 + deep : d0, tie(g.line[o.on[i]], o.q))); });
      at += air;
    });
  });
  const hits = (a, b) => a[0] < b[0] + b[2] + 1 && a[0] + a[2] > b[0] - 1 && a[1] < b[1] + b[3] && a[1] + a[3] > b[1];
  if (!ok || pins.some((p, i) => pins.some((q, j) => j > i && hits(p, q)))) return null;
  const [hx, hy, hw, hh] = P(0, y0, along, band);
  c.key(['rose', `${hub}에 바로 연결된 ${near.length}곳${small ? '' : `. 붙은 길이가 ${e.value} 값`}`], far.length && ['paper', `바로 연결되지 않은 ${far.length}곳. 크기는 뜻 없음`], ['bead', '이웃한 곳끼리의 연결']);
  return out + box(hx, hy, hw, hh, 'red', `${hub}|연결 ${degree(hub)}개`) + text(hx + hw / 2, hy + hh / 2, tall ? [...wrap(hub, band - 6, 15, 800, 2), '연결', `${degree(hub)}개`] : `${hub} 연결 ${degree(hub)}개`, { size: tall ? 15 : 22, weight: 800, at: 'middle', fill: 'var(--sc-on-red)' }) + pins.map(([x, y, a, b, s]) => `<path d="${points([[x - 3, y + b / 2], [x + 3, y], [x + a - 3, y], [x + a + 3, y + b / 2], [x + a - 3, y + b], [x + 3, y + b]], true)}" fill="${K.sand}" stroke="${K.ink}" pointer-events="none"/>` + text(x + a / 2, y + b / 2, s, { size: 12, weight: 800, at: 'middle' })).join('');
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
function tree(c) { return floorPlan(c) ?? treeRows(c); }
function treeRows(c) {
  const { w, h, rows, e, u } = c, kids = n => rows.filter(r => r[e.parent] === n), roots = rows.filter(r => r[e.parent] == null || r[e.parent] === ''), root = roots[0], ids = rows.map(r => r[e.id]), stray = rows.find(r => r[e.parent] && !ids.includes(r[e.parent]));
  if (roots.length !== 1 || stray) throw new Error(stray ? `${stray[e.label]}의 상위 조직 ${stray[e.parent]}이(가) 자료에 없습니다.` : `상위가 비어 있는 조직이 ${roots.length}개입니다. 맨 위 조직 하나만 비워 주세요.`);
  const tops = kids(root[e.id]), leaves = n => { const k = kids(n[e.id]); return k.length ? k.flatMap(leaves) : [n]; }, below = n => kids(n[e.id]).flatMap(k => [k, ...below(k)]), sum = n => total(leaves(n).map(k => k[e.value])), size = n => { const v = leaves(n).map(k => k[e.value]), known = v.filter(q => q != null); return known.length ? num(total(known), u) + (known.length < v.length ? ' 이상' : '') : '자료 없음'; }, hidden = total(tops.flatMap(t => kids(t[e.id])).map(k => below(k).length));
  if (rows.some(r => r[e.value] < 0)) throw new Error('인원에 음수가 있습니다. 숫자를 확인하세요.');
  if (!tops.length) throw new Error('맨 위 조직 아래에 조직이 없습니다. 상위 칸의 이름을 확인하세요.');
  const pick = k => hot(c, k[e.id]) || hot(c, k[e.label]), nobody = c.o.highlight != null && !rows.some(pick);
  if (nobody) c.key(['none', `강조할 조직을 찾지 못함: ${[].concat(c.o.highlight).join(', ')}`]);
  const twice = uniq(rows.map(r => r[e.label]).filter((n, i, l) => l.indexOf(n) !== i));
  const all = sum(root), teams = tops.flatMap(t => kids(t[e.id])), most = Math.max(...teams.map(sum), 0), marks = ticks(0, most, 7), unit = marks[1] - marks[0], tall = w < 480, bar = tall ? 22 : 26, cut = X => { let run = 0; return tops.map(t => { const a = X(run); run += sum(t); return [a, X(run)]; }); };
  c.key(most > 0 && ['sand', `칸 하나가 ${num(unit, u)}`], hidden && ['sand', `팀 아래 조직 ${hidden}개는 팀에 더함`], leaves(root).some(k => k[e.value] == null) && ['none', '자료 없음인 팀은 합계에서 뺌'], twice.length && ['note', `이름이 같은 조직은 따로 더함: ${twice.join(', ')}`]);
  const head = `${root[e.label]} 산하 ${size(root)}`, slices = all ? cut(scale(0, all, 0, w)) : [];
  let out = text(0, 8, head, { size: 14, weight: 800 }) + (all ? slices.map(([a, b], i) => { const on = hot(c, tops[i][e.id]) || hot(c, tops[i][e.label]), s = num(sum(tops[i]) / all * 100, '%', 0); return box(a, 20, b - a, bar, on ? 'red' : 'sand', `${tops[i][e.label]}|${size(tops[i])}`) + (b - a > textWidth(s, 13, 800) + 6 ? text((a + b) / 2, 20 + bar / 2, s, { weight: 800, at: 'middle', fill: on ? 'var(--sc-on-red)' : K.ink }) : ''); }).join('') : line(0, 32, w, 32, K.ink, 2));
  const cells = (x, y, v, on, room) => { const k = room / Math.max(most, 1); return v ? box(x, y, v * k, 8, on ? 'red' : 'sand') + `<path pointer-events="none" d="${marks.filter(m => m > 0 && m < v).map(m => `M${(x + m * k).toFixed(1)} ${y}v8`).join('')}" stroke="${K.paper}" stroke-width="1.5"/>` : ''; };
  if (tall) {
    c.room(54 + tops.length * (Math.max(...tops.map(t => Math.min(6, kids(t[e.id]).length)), 2) * 18 + 10));
    const Y = 20 + bar + 12, step = (h - Y) / tops.length, bw = Math.min(122, w * .38);
    return out + tops.map((t, i) => {
      const on = (hot(c, t[e.id]) || hot(c, t[e.label])), y = Y + step * i, list = kids(t[e.id]), room = Math.min(20, (step - 10) / Math.max(1, list.length)), fits = room > 13, tx = bw + 12, nw = Math.min(96, Math.max(...teams.map(k => textWidth(k[e.label], 12, 600))) + 6), vw = Math.max(...teams.map(k => textWidth(size(k), 12, 600)), 0) + 6;
      return box(0, y + 3, bw, step - 8, on ? 'red' : 'sand', `${t[e.label]}|${size(t)}`) + text(bw / 2, y + step / 2 - 1, [...wrap(t[e.label], bw - 8, 13, 800, step > 60 ? 2 : 1), size(t)], { size: 13, weight: 800, at: 'middle', fill: on ? 'var(--sc-on-red)' : K.ink })
        + (fits ? list.map((k, j) => { const q = y + 3 + (step - 8) / 2 + (j - (list.length - 1) / 2) * room, len = w - tx - nw - vw; return text(tx, q, wrap(k[e.label], nw - 4, 12, 600, 1), { size: 12, weight: pick(k) ? 800 : on ? 700 : 500, fill: pick(k) ? K.red : K.ink }) + cells(tx + nw, q - 4, sum(k), on || pick(k), len) + text(w, q, size(k), { size: 12, weight: on || pick(k) ? 700 : 500, at: 'end' }); }).join('') : text(tx, y + step / 2, `팀 ${list.length}개`, { size: 12 }));
    }).join('');
  }
  c.room(88 + 64 + Math.max(1, ...tops.map(t => kids(t[e.id]).length)) * 28);
  const cw = w / tops.length, bh = 50, y1 = 88, deep = Math.max(1, ...tops.map(t => kids(t[e.id]).length)), step = Math.min(56, (h - y1 - bh - 14) / deep);
  tops.forEach((t, i) => {
    const on = (hot(c, t[e.id]) || hot(c, t[e.label])), x = cw * i + 4, bw = cw - 8, mid = x + bw / 2, list = kids(t[e.id]), color = on ? K.red : K.ink;
    if (all) { const [a, b] = slices[i]; out += `<path d="${points([[a + 1, 20 + bar], [b - 1, 20 + bar], [x + bw, y1], [x, y1]], true)}" fill="${on ? K.rose : K.sand}" fill-opacity="${on ? .9 : .32}"/>`; } else out += line(mid, 32, mid, y1, color, 2);
    out += box(x, y1, bw, bh, on ? 'red' : 'sand', `${t[e.label]}|${size(t)}`) + text(mid, y1 + bh / 2, [...wrap(t[e.label], bw - 6, 14, 800, 2), size(t)], { size: wrap(t[e.label], bw - 6, 14, 800, 2).length > 1 ? 12 : 14, weight: 800, at: 'middle', fill: on ? 'var(--sc-on-red)' : K.ink });
    list.forEach((k, j) => {
      const y = y1 + bh + 12 + step * (j + .5), s = size(k), fs = cw > textWidth(k[e.label] + s, 14, 700) + 24 ? 14 : 12, room = bw - 6;
      out += text(x + 3, y - (step > 26 ? 7 : 0), wrap(k[e.label], bw - textWidth(s, fs, 700) - 12, fs, 700, 1), { size: fs, weight: pick(k) ? 800 : on ? 700 : 500, fill: pick(k) ? K.red : K.ink }) + text(x + bw - 3, y - (step > 26 ? 7 : 0), s, { size: fs, weight: 700, at: 'end' }) + (step > 26 ? cells(x + 3, +(y + 4).toFixed(1), sum(k), on || pick(k), room) : '');
    });
  });
  return out;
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

mount(document.getElementById('chart'), spec, tree);
})();
</script>
</body>
</html>
`````

## 하고 싶은 말

비어 있으면 데이터에서 가장 뚜렷한 결론을 고른다. 적혀 있으면 데이터로 맞는지 확인한 뒤 그 말을 결론으로 쓴다. 데이터와 맞지 않으면 그대로 쓰지 말고 알려 준다.



## 내 데이터

