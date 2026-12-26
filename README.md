# 슬라이드·차트 라이브러리 (Slide · Chart Library)

<p align="center">
  <a href="./README.en.md">English</a> ·
  <b>한국어</b> ·
  <a href="./README.ja.md">日本語</a>
</p>

<p align="center">
  <a href="https://slide.airoasting.com/">
    <img src="./docs/assets/og-image.png" alt="슬라이드·차트 라이브러리 100. 프롬프트를 복사해 붙여 넣으면 AI가 슬라이드와 차트를 만들어 줍니다. 슬라이드 50종, 차트 50종." width="100%" />
  </a>
</p>

🔗 **갤러리 바로 보기**: [슬라이드 50종](https://slide.airoasting.com/) · [차트 50종](https://slide.airoasting.com/charts/)

슬라이드·차트 라이브러리는 컨설팅 회사 수준의 발표 자료를 디자이너 없이 AI로 만들 수 있게 돕는 디자인 모음입니다. 슬라이드 50종과 차트 50종, 모두 100종입니다.

슬라이드는 액션 타이틀로 결론부터 말하는 컨설팅 덱부터 이사회·IR, 분기 실적 리뷰, 개조식 추진계획, 리서치 브리핑, 브랜드 제안과 제품 카탈로그까지 50가지 디자인을 갖췄습니다. 원하는 스타일을 고르고 담을 내용을 알려 주시면, AI가 그 디자인 그대로 새 슬라이드를 완성합니다.

차트는 실적, 비용, 인력, 지역 판매처럼 경영 보고에 자주 나오는 장면을 50가지로 그렸습니다. 프롬프트를 복사하고 내 데이터를 붙이시면 같은 모양으로 다시 그려 드립니다. 차트만 따로 쓰셔도 되고, 만든 슬라이드에 넣으셔도 됩니다.

## 이럴 때 쓰면 좋습니다

- 이사회 보고, IR, 전략 제안, 강연 자료를 짧은 시간에 만들어야 할 때
- 숫자는 있는데 어떤 차트로 보여 줄지 정하기 어려울 때
- 디자인 감각이나 별도 도구 없이도 일관된 완성도를 내고 싶을 때
- 매번 처음부터 만들지 않고, 검증된 템플릿을 반복해서 쓰고 싶을 때

## 이렇게 쓰시면 됩니다

세 단계면 충분합니다. 코드를 직접 다루실 필요는 없습니다.

**1. 스타일을 고릅니다.** [사이트](https://slide.airoasting.com/)에서 이사회, 실적, 투자 유치 같은 용도로 골라 보거나 낱말로 찾으십시오. 카드를 누르면 어울리는 자리와 맞지 않는 자리가 함께 보입니다. 아래 갤러리에서도 둘러보실 수 있습니다.

**2. 프롬프트를 복사해 AI에게 맡깁니다.** "프롬프트 복사"를 누르고 Claude, ChatGPT, Codex 대화창에 붙여 넣은 다음, 주제와 청중, 넣을 숫자를 이어서 말씀하십시오. 붙여 넣기에 너무 길다고 나오면 "프롬프트 보기"에서 .md 파일로 받아 첨부하시면 됩니다. 예를 들면 이렇게 말합니다.

> 2026년 사업 전략 이사회 보고 슬라이드를 만들어줘. 매출은 1,200억 원에서 1,500억 원으로 늘릴 계획이고, 투자 80억 원의 승인을 받아야 해.

**3. 받은 파일을 엽니다.** HTML 파일을 브라우저에서 열어 `F`로 전체 화면을 켜고 방향키로 넘기시면 됩니다. 답이 코드로만 나오면 전부 복사해 메모장에 붙여 넣고 `보고.html`처럼 이름 끝을 `.html`로 저장하십시오. PDF는 크롬의 인쇄 창에서 "PDF로 저장"을 고르시면 되고, 파워포인트 파일이 필요하시면 "파워포인트로 만들어줘"라고 덧붙이시면 됩니다.

### 코딩 에이전트를 쓰신다면

Claude Code나 Codex처럼 저장소를 직접 읽는 도구에는 프롬프트를 복사하지 않고 이렇게 부탁하셔도 됩니다.

```
https://github.com/airoasting/slide 저장소를 클론하고, AGENTS.md를 따라
[스타일 이름] 템플릿으로 [주제] 발표 슬라이드를 만들어줘.
```

## 이미 있는 자료의 디자인을 그대로 복제하기

손에 든 PDF나 파워포인트가 있으시다면, `slide-library` 기능이 그 자료의 색, 글꼴, 배치, 문장 규칙을 분석해 같은 디자인으로 새 슬라이드를 만들 수 있는 설계도를 정리해 드립니다. AI 비서에게 이렇게 말씀하시면 됩니다.

```
@내파일.pdf 이 디자인으로 슬라이드를 만들 수 있게 분석해줘
```

결과물은 그 자료의 디자인 규칙을 담은 문서 한 편입니다. 이후로는 "이 설계도대로 새 슬라이드 만들어줘" 한마디면 같은 톤을 반복해서 쓰실 수 있습니다. 자세한 내용은 [`SKILL.md`](./SKILL.md)에 있습니다.

## 한국어 카피가 어색하게 나온다면

AI가 만든 슬라이드 문장은 번역투보다 과압축으로 어색해집니다. 한 헤드라인에 두 주장을 `~고,`로 잇고, 지표가 사람처럼 "발목을 잡고" "재방문을 사지 못하는" 식입니다. 이 라이브러리는 HTML을 조립하기 전에 카피 게이트 다섯 줄을 통과시킵니다. 한 헤드라인에 주장 하나, 40자 이하, 무생물 주어에 사람 동사 금지, 은유 주어 금지, 조어 금지. 자세한 규칙은 [`references/content-rules.md`](./references/content-rules.md) §4.7에 있고, 정본은 [`korean` 스킬](https://github.com/airoasting/korean)의 `references/korean-rules.md`입니다. `korean` 스킬의 `count-patterns.py`로 덱 HTML을 재면 점수와 먼저 손볼 문장 3개가 나옵니다.

---

## 📈 차트 갤러리 (50종)

사이트 상단의 **차트** 메뉴(<https://slide.airoasting.com/charts/>)에 경영 보고에 바로 쓰는 차트 50종을 모았습니다. 실적, 비용, 파이프라인, 인력, 지역 판매 같은 장면을 가상 데이터로 그렸고, 카드마다 쓰는 장면과 쓸 때, 피할 때를 적었습니다. 마음에 드는 차트에서 **프롬프트 복사**를 눌러 AI 비서에게 붙여 넣고 맨 끝에 내 데이터를 붙이시면 같은 모양으로 다시 그려 드립니다. 완성된 차트의 코드가 프롬프트 안에 들어 있어 다른 파일은 필요 없습니다. 슬라이드를 만들 때 "이 데이터는 폭포 차트로"처럼 말씀하셔도 됩니다.

여섯 갈래로 나누었습니다. 그림이나 이름을 누르면 사이트에서 그 차트로 바로 갑니다.

### 분포와 추이 (15종)

<table>
  <tr>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#histogram"><img src="./docs/assets/charts/histogram.webp" alt="히스토그램" width="100%" /><br />히스토그램</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#butterfly-bar"><img src="./docs/assets/charts/butterfly-bar.webp" alt="나비형 막대 차트" width="100%" /><br />나비형 막대 차트</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#box"><img src="./docs/assets/charts/box.webp" alt="박스 플롯" width="100%" /><br />박스 플롯</a></td>
  </tr>
  <tr>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#beeswarm"><img src="./docs/assets/charts/beeswarm.webp" alt="비스웜" width="100%" /><br />비스웜</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#ridgeline"><img src="./docs/assets/charts/ridgeline.webp" alt="릿지라인" width="100%" /><br />릿지라인</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#line"><img src="./docs/assets/charts/line.webp" alt="라인 차트" width="100%" /><br />라인 차트</a></td>
  </tr>
  <tr>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#area"><img src="./docs/assets/charts/area.webp" alt="영역 차트" width="100%" /><br />영역 차트</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#sparkline"><img src="./docs/assets/charts/sparkline.webp" alt="스파크라인" width="100%" /><br />스파크라인</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#scenario-fan"><img src="./docs/assets/charts/scenario-fan.webp" alt="시나리오 전망 차트" width="100%" /><br />시나리오 전망 차트</a></td>
  </tr>
  <tr>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#gantt-timeline"><img src="./docs/assets/charts/gantt-timeline.webp" alt="간트 차트" width="100%" /><br />간트 차트</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#timeline"><img src="./docs/assets/charts/timeline.webp" alt="타임라인" width="100%" /><br />타임라인</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#cohort"><img src="./docs/assets/charts/cohort.webp" alt="코호트 차트" width="100%" /><br />코호트 차트</a></td>
  </tr>
  <tr>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#calendar"><img src="./docs/assets/charts/calendar.webp" alt="캘린더 히트맵" width="100%" /><br />캘린더 히트맵</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#bump"><img src="./docs/assets/charts/bump.webp" alt="범프 차트" width="100%" /><br />범프 차트</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#stream"><img src="./docs/assets/charts/stream.webp" alt="스트림그래프" width="100%" /><br />스트림그래프</a></td>
  </tr>
</table>

### KPI (4종)

<table>
  <tr>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#spark-table"><img src="./docs/assets/charts/spark-table.webp" alt="지표 표" width="100%" /><br />지표 표</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#bullet"><img src="./docs/assets/charts/bullet.webp" alt="불릿 차트" width="100%" /><br />불릿 차트</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#gauge"><img src="./docs/assets/charts/gauge.webp" alt="게이지" width="100%" /><br />게이지</a></td>
  </tr>
  <tr>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#break-even"><img src="./docs/assets/charts/break-even.webp" alt="손익분기 차트" width="100%" /><br />손익분기 차트</a></td>
  </tr>
</table>

### 비교와 비율 (15종)

<table>
  <tr>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#bar"><img src="./docs/assets/charts/bar.webp" alt="막대 차트" width="100%" /><br />막대 차트</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#grouped-bar"><img src="./docs/assets/charts/grouped-bar.webp" alt="묶은 막대 차트" width="100%" /><br />묶은 막대 차트</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#stacked-bar"><img src="./docs/assets/charts/stacked-bar.webp" alt="누적 막대 차트" width="100%" /><br />누적 막대 차트</a></td>
  </tr>
  <tr>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#waterfall"><img src="./docs/assets/charts/waterfall.webp" alt="폭포 차트" width="100%" /><br />폭포 차트</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#tornado"><img src="./docs/assets/charts/tornado.webp" alt="민감도 차트" width="100%" /><br />민감도 차트</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#pareto"><img src="./docs/assets/charts/pareto.webp" alt="파레토 차트" width="100%" /><br />파레토 차트</a></td>
  </tr>
  <tr>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#lollipop"><img src="./docs/assets/charts/lollipop.webp" alt="롤리팝 차트" width="100%" /><br />롤리팝 차트</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#dumbbell"><img src="./docs/assets/charts/dumbbell.webp" alt="덤벨 차트" width="100%" /><br />덤벨 차트</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#slope"><img src="./docs/assets/charts/slope.webp" alt="슬로프 차트" width="100%" /><br />슬로프 차트</a></td>
  </tr>
  <tr>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#radar"><img src="./docs/assets/charts/radar.webp" alt="레이더 차트" width="100%" /><br />레이더 차트</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#pie"><img src="./docs/assets/charts/pie.webp" alt="파이 차트" width="100%" /><br />파이 차트</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#donut"><img src="./docs/assets/charts/donut.webp" alt="도넛 차트" width="100%" /><br />도넛 차트</a></td>
  </tr>
  <tr>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#segmented"><img src="./docs/assets/charts/segmented.webp" alt="비율 막대" width="100%" /><br />비율 막대</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#waffle"><img src="./docs/assets/charts/waffle.webp" alt="와플 차트" width="100%" /><br />와플 차트</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#marimekko"><img src="./docs/assets/charts/marimekko.webp" alt="마리메코 차트" width="100%" /><br />마리메코 차트</a></td>
  </tr>
</table>

### 관계와 흐름 (9종)

<table>
  <tr>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#scatter"><img src="./docs/assets/charts/scatter.webp" alt="산점도" width="100%" /><br />산점도</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#bubble"><img src="./docs/assets/charts/bubble.webp" alt="버블 차트" width="100%" /><br />버블 차트</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#heatmap"><img src="./docs/assets/charts/heatmap.webp" alt="히트맵" width="100%" /><br />히트맵</a></td>
  </tr>
  <tr>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#network"><img src="./docs/assets/charts/network.webp" alt="네트워크" width="100%" /><br />네트워크</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#parallel"><img src="./docs/assets/charts/parallel.webp" alt="평행 좌표" width="100%" /><br />평행 좌표</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#risk-matrix"><img src="./docs/assets/charts/risk-matrix.webp" alt="위험 지도" width="100%" /><br />위험 지도</a></td>
  </tr>
  <tr>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#funnel"><img src="./docs/assets/charts/funnel.webp" alt="퍼널 차트" width="100%" /><br />퍼널 차트</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#sankey"><img src="./docs/assets/charts/sankey.webp" alt="생키 다이어그램" width="100%" /><br />생키 다이어그램</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#chord"><img src="./docs/assets/charts/chord.webp" alt="코드 다이어그램" width="100%" /><br />코드 다이어그램</a></td>
  </tr>
</table>

### 계층 (3종)

<table>
  <tr>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#treemap"><img src="./docs/assets/charts/treemap.webp" alt="트리맵" width="100%" /><br />트리맵</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#tree"><img src="./docs/assets/charts/tree.webp" alt="트리" width="100%" /><br />트리</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#sunburst"><img src="./docs/assets/charts/sunburst.webp" alt="선버스트" width="100%" /><br />선버스트</a></td>
  </tr>
</table>

### 지도 (4종)

<table>
  <tr>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#choropleth"><img src="./docs/assets/charts/choropleth.webp" alt="단계구분도" width="100%" /><br />단계구분도</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#symbol-map"><img src="./docs/assets/charts/symbol-map.webp" alt="기호 지도" width="100%" /><br />기호 지도</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#tile-map"><img src="./docs/assets/charts/tile-map.webp" alt="타일 격자 지도" width="100%" /><br />타일 격자 지도</a></td>
  </tr>
  <tr>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#flow-map"><img src="./docs/assets/charts/flow-map.webp" alt="흐름 지도" width="100%" /><br />흐름 지도</a></td>
  </tr>
</table>

차트를 그리는 코드와 디자인은 이 저장소에서 직접 만들었고 외부 차트 라이브러리를 쓰지 않습니다. 결론을 맨 위에 쓰고, 빨강은 결론에, 노란 자는 목표나 평균 같은 기준선에만 씁니다. 고르고 쓰는 규칙은 [`references/chart-rules.md`](./references/chart-rules.md)에 있습니다.

## 📊 슬라이드 갤러리 (50종)

총 50개 템플릿을 비슷한 용도끼리 열 묶음으로 나누어 정리했습니다. 순서는 사이트 카드 순서와 같습니다. 경영 리더가 가장 자주 서는 자리(전략 보고, 이사회, 실적 보고)를 앞에 두었고, 맨 앞은 전략 컨설팅 보고서입니다. 각 항목은 대표 슬라이드 세 장을 함께 보여 드립니다.

1. **전략과 경영 보고** (6종)
2. **이사회와 리스크** (3종)
3. **실적과 결산** (8종)
4. **프로젝트와 업무 개선** (5종)
5. **시장과 데이터 리포트** (5종)
6. **조사와 교육 자료** (3종)
7. **조직과 사내외 소통** (6종)
8. **투자 유치** (3종)
9. **키노트와 비전** (2종)
10. **제안과 마케팅** (9종)

---

## 1. 전략과 경영 보고

### [전략 컨설팅 보고서 (Strategy Consulting Report)](./docs/templates/consulting-deck/)

<p>
  <img src="./docs/assets/screenshots/consulting-deck-1.png" width="32.5%" alt="전략 컨설팅 보고서 슬라이드 1" />
  <img src="./docs/assets/screenshots/consulting-deck-5.png" width="32.5%" alt="전략 컨설팅 보고서 슬라이드 5" />
  <img src="./docs/assets/screenshots/consulting-deck-11.png" width="32.5%" alt="전략 컨설팅 보고서 슬라이드 11" />
</p>

> 큰 투자의 승인을 받을 때 쓰는 보고서입니다. 금액은 수문이 올라간 높이로, 통과 조건은 열리고 닫힌 문으로 보여 줍니다.

### [중장기 사업 전략 보고 (Mid-Term Strategy)](./docs/templates/strategy-atlas/)

<p>
  <img src="./docs/assets/screenshots/strategy-atlas-1.png" width="32.5%" alt="중장기 사업 전략 보고 슬라이드 1" />
  <img src="./docs/assets/screenshots/strategy-atlas-9.png" width="32.5%" alt="중장기 사업 전략 보고 슬라이드 9" />
  <img src="./docs/assets/screenshots/strategy-atlas-5.png" width="32.5%" alt="중장기 사업 전략 보고 슬라이드 5" />
</p>

> 사업별 투자와 매출 목표를 정할 때, 건물 층수로 지금과 목표의 차이를 보여 줍니다.

### [사업계획 시나리오 비교 (Scenario Comparison)](./docs/templates/scenario-fork/)

<p>
  <img src="./docs/assets/screenshots/scenario-fork-1.png" width="32.5%" alt="사업계획 시나리오 비교 슬라이드 1" />
  <img src="./docs/assets/screenshots/scenario-fork-5.png" width="32.5%" alt="사업계획 시나리오 비교 슬라이드 5" />
  <img src="./docs/assets/screenshots/scenario-fork-9.png" width="32.5%" alt="사업계획 시나리오 비교 슬라이드 9" />
</p>

> 가격, 인력, 투자 가정을 회의에서 바꿔 가며 안을 고르는 덱으로, 갈림길의 높이가 이익입니다.

### [이사회 투자 승인안 (Investment Approval)](./docs/templates/navy-gold/)

<p>
  <img src="./docs/assets/screenshots/navy-gold-1.png" width="32.5%" alt="이사회 투자 승인안 슬라이드 1" />
  <img src="./docs/assets/screenshots/navy-gold-2.png" width="32.5%" alt="이사회 투자 승인안 슬라이드 2" />
  <img src="./docs/assets/screenshots/navy-gold-9.png" width="32.5%" alt="이사회 투자 승인안 슬라이드 9" />
</p>

> 투자 금액, 이익, 회수 시점을 문이 열린 폭과 계단으로 보여 주는 이사회 승인안입니다.

### [원인 분석 브리핑 (Root Cause Brief)](./docs/templates/marker-brief/)

<p>
  <img src="./docs/assets/screenshots/marker-brief-1.png" width="32.5%" alt="원인 분석 브리핑 슬라이드 1" />
  <img src="./docs/assets/screenshots/marker-brief-4.png" width="32.5%" alt="원인 분석 브리핑 슬라이드 4" />
  <img src="./docs/assets/screenshots/marker-brief-7.png" width="32.5%" alt="원인 분석 브리핑 슬라이드 7" />
</p>

> 지표가 움직인 원인을 밝히고 예산을 요청할 때, 회색 대장의 해당 줄에만 형광펜을 그어 보여 주는 보고서입니다.

### [결재용 추진계획 보고서 (Executive Action Plan)](./docs/templates/bulletin-navy/)

<p>
  <img src="./docs/assets/screenshots/bulletin-navy-1.png" width="32.5%" alt="결재용 추진계획 보고서 슬라이드 1" />
  <img src="./docs/assets/screenshots/bulletin-navy-4.png" width="32.5%" alt="결재용 추진계획 보고서 슬라이드 4" />
  <img src="./docs/assets/screenshots/bulletin-navy-7.png" width="32.5%" alt="결재용 추진계획 보고서 슬라이드 7" />
</p>

> 결재선을 거치는 연간 추진계획에 씁니다. 개조식 기호 □ ○ - ※의 크기로 예산, 진척, 기간, 위험을 보여 줍니다.

---

## 2. 이사회와 리스크

### [이사회 의결 문서 (Board Resolution)](./docs/templates/horizon-board/)

<p>
  <img src="./docs/assets/screenshots/horizon-board-1.png" width="32.5%" alt="이사회 의결 문서 슬라이드 1" />
  <img src="./docs/assets/screenshots/horizon-board-5.png" width="32.5%" alt="이사회 의결 문서 슬라이드 5" />
  <img src="./docs/assets/screenshots/horizon-board-9.png" width="32.5%" alt="이사회 의결 문서 슬라이드 9" />
</p>

> 이사회에 중장기 전략과 자본 배분을 보고하고 의안별 의결을 받는 덱입니다. 자본비용이 수평선, 계열사가 그 위아래의 섬입니다.

### [이사회 투자 승인 사전 자료 (Board Pre-Read)](./docs/templates/board-preread/)

<p>
  <img src="./docs/assets/screenshots/board-preread-1.png" width="32.5%" alt="이사회 투자 승인 사전 자료 슬라이드 1" />
  <img src="./docs/assets/screenshots/board-preread-6.png" width="32.5%" alt="이사회 투자 승인 사전 자료 슬라이드 6" />
  <img src="./docs/assets/screenshots/board-preread-9.png" width="32.5%" alt="이사회 투자 승인 사전 자료 슬라이드 9" />
</p>

> 이사회가 투자 승인을 미리 검토할 때, 다섯 판단 기준을 실로 꿰어 근거와 물을 곳을 보여 주는 사전 자료입니다.

### [리스크와 사고 보고 (Risk and Incident Report)](./docs/templates/risk-mono/)

<p>
  <img src="./docs/assets/screenshots/risk-mono-1.png" width="32.5%" alt="리스크와 사고 보고 슬라이드 1" />
  <img src="./docs/assets/screenshots/risk-mono-3.png" width="32.5%" alt="리스크와 사고 보고 슬라이드 3" />
  <img src="./docs/assets/screenshots/risk-mono-7.png" width="32.5%" alt="리스크와 사고 보고 슬라이드 7" />
</p>

> 한도까지 남은 여유를 꺾쇠의 길이로 재고, 사고 경위와 재발 방지까지 한 번에 보고하는 덱입니다.

---

## 3. 실적과 결산

### [분기 실적 보고 (Quarterly Performance)](./docs/templates/quarter-trace/)

<p>
  <img src="./docs/assets/screenshots/quarter-trace-1.png" width="32.5%" alt="분기 실적 보고 슬라이드 1" />
  <img src="./docs/assets/screenshots/quarter-trace-4.png" width="32.5%" alt="분기 실적 보고 슬라이드 4" />
  <img src="./docs/assets/screenshots/quarter-trace-6.png" width="32.5%" alt="분기 실적 보고 슬라이드 6" />
</p>

> 분기 실적을 목표와 견주어 보고하는 자료입니다. 도면의 문이 90도로 열리면 목표 100%이고, 정확한 숫자는 바로 옆 표에서 읽습니다.

### [분기 영업 리뷰 (Quarterly Sales Review)](./docs/templates/commercial-review/)

<p>
  <img src="./docs/assets/screenshots/commercial-review-1.png" width="32.5%" alt="분기 영업 리뷰 슬라이드 1" />
  <img src="./docs/assets/screenshots/commercial-review-2.png" width="32.5%" alt="분기 영업 리뷰 슬라이드 2" />
  <img src="./docs/assets/screenshots/commercial-review-5.png" width="32.5%" alt="분기 영업 리뷰 슬라이드 5" />
</p>

> 분기 수주와 다음 분기 전망을 목표선, 상한선과 견줘 보고하고 승인을 받는 덱입니다. 짐을 실은 배가 잠긴 깊이가 실적입니다.

### [분기 실적 이사회 보고 (Quarterly Board Results)](./docs/templates/abacus-report/)

<p>
  <img src="./docs/assets/screenshots/abacus-report-1.png" width="32.5%" alt="분기 실적 이사회 보고 슬라이드 1" />
  <img src="./docs/assets/screenshots/abacus-report-9.png" width="32.5%" alt="분기 실적 이사회 보고 슬라이드 9" />
  <img src="./docs/assets/screenshots/abacus-report-11.png" width="32.5%" alt="분기 실적 이사회 보고 슬라이드 11" />
</p>

> 분기 실적과 다음 분기 비용 승인을 한 번에 다루는 이사회 보고서로, 주판알이 값을 그대로 보여 줍니다.

### [연간 전략과 투자 승인 (Annual Strategy)](./docs/templates/calm-classic/)

<p>
  <img src="./docs/assets/screenshots/calm-classic-1.png" width="32.5%" alt="연간 전략과 투자 승인 슬라이드 1" />
  <img src="./docs/assets/screenshots/calm-classic-14.png" width="32.5%" alt="연간 전략과 투자 승인 슬라이드 14" />
  <img src="./docs/assets/screenshots/calm-classic-4.png" width="32.5%" alt="연간 전략과 투자 승인 슬라이드 4" />
</p>

> 연간 실적부터 투자 회수까지 한 번에 승인받는 보고서로, 서랍의 칸 수와 길이가 금액입니다.

### [연간 손익 리뷰 (Annual P&L Review)](./docs/templates/receipt-review/)

<p>
  <img src="./docs/assets/screenshots/receipt-review-1.png" width="32.5%" alt="연간 손익 리뷰 슬라이드 1" />
  <img src="./docs/assets/screenshots/receipt-review-3.png" width="32.5%" alt="연간 손익 리뷰 슬라이드 3" />
  <img src="./docs/assets/screenshots/receipt-review-6.png" width="32.5%" alt="연간 손익 리뷰 슬라이드 6" />
</p>

> 이익이 왜 줄고 늘었는지 항목별로 밝히고 개선안 승인을 받는 덱으로, 금액을 영수증 길이로 잽니다.

### [연간 매출 결산과 다음 해 계획 (Annual Sales Review)](./docs/templates/moon-almanac/)

<p>
  <img src="./docs/assets/screenshots/moon-almanac-1.png" width="32.5%" alt="연간 매출 결산과 다음 해 계획 슬라이드 1" />
  <img src="./docs/assets/screenshots/moon-almanac-8.png" width="32.5%" alt="연간 매출 결산과 다음 해 계획 슬라이드 8" />
  <img src="./docs/assets/screenshots/moon-almanac-10.png" width="32.5%" alt="연간 매출 결산과 다음 해 계획 슬라이드 10" />
</p>

> 한 해 실적이 목표에 얼마나 모자랐는지 달의 밝은 면적으로 보여 주고, 원인과 다음 해 계획을 보고하는 자료입니다.

### [시즌 판매 결산과 발주안 (Season Sales and Orders)](./docs/templates/fabric-swatch/)

<p>
  <img src="./docs/assets/screenshots/fabric-swatch-1.png" width="32.5%" alt="시즌 판매 결산과 발주안 슬라이드 1" />
  <img src="./docs/assets/screenshots/fabric-swatch-3.png" width="32.5%" alt="시즌 판매 결산과 발주안 슬라이드 3" />
  <img src="./docs/assets/screenshots/fabric-swatch-6.png" width="32.5%" alt="시즌 판매 결산과 발주안 슬라이드 6" />
</p>

> 시즌 판매와 재고를 품목별로 따져 다음 발주 예산을 승인받는 보고서로, 견본의 크기가 값입니다.

### [펀드 운용 보고서 (Fund Report)](./docs/templates/infra-ledger/)

<p>
  <img src="./docs/assets/screenshots/infra-ledger-1.png" width="32.5%" alt="펀드 운용 보고서 슬라이드 1" />
  <img src="./docs/assets/screenshots/infra-ledger-4.png" width="32.5%" alt="펀드 운용 보고서 슬라이드 4" />
  <img src="./docs/assets/screenshots/infra-ledger-8.png" width="32.5%" alt="펀드 운용 보고서 슬라이드 8" />
</p>

> 출자자에게 자산별 실적을 보고할 때, 투자금만큼 넓은 방으로 수익과 공실을 보여 줍니다.

---

## 4. 프로젝트와 업무 개선

### [프로젝트 현황과 지연 보고 (Project Status Report)](./docs/templates/pmo-status/)

<p>
  <img src="./docs/assets/screenshots/pmo-status-1.png" width="32.5%" alt="프로젝트 현황과 지연 보고 슬라이드 1" />
  <img src="./docs/assets/screenshots/pmo-status-3.png" width="32.5%" alt="프로젝트 현황과 지연 보고 슬라이드 3" />
  <img src="./docs/assets/screenshots/pmo-status-9.png" width="32.5%" alt="프로젝트 현황과 지연 보고 슬라이드 9" />
</p>

> 작업마다 남은 여유와 지연을 줄의 처짐으로 보여 주고, 필요한 결정까지 요청하는 현황 보고서입니다.

### [업무 개선 결과와 확대 승인 보고 (Process Improvement)](./docs/templates/binder-note/)

<p>
  <img src="./docs/assets/screenshots/binder-note-1.png" width="32.5%" alt="업무 개선 결과와 확대 승인 보고 슬라이드 1" />
  <img src="./docs/assets/screenshots/binder-note-7.png" width="32.5%" alt="업무 개선 결과와 확대 승인 보고 슬라이드 7" />
  <img src="./docs/assets/screenshots/binder-note-10.png" width="32.5%" alt="업무 개선 결과와 확대 승인 보고 슬라이드 10" />
</p>

> 시범 운영에서 줄인 시간과 단계를 보고하고 확대 비용을 승인받는 자료로, 값을 속지 두께로 보여 줍니다.

### [시스템 통합 전환 제안 (System Integration Proposal)](./docs/templates/metro-platform/)

<p>
  <img src="./docs/assets/screenshots/metro-platform-1.png" width="32.5%" alt="시스템 통합 전환 제안 슬라이드 1" />
  <img src="./docs/assets/screenshots/metro-platform-4.png" width="32.5%" alt="시스템 통합 전환 제안 슬라이드 4" />
  <img src="./docs/assets/screenshots/metro-platform-10.png" width="32.5%" alt="시스템 통합 전환 제안 슬라이드 10" />
</p>

> 여러 시스템의 연결 구조와 전환 비용, 효과를 경영진에게 제안하는 자료로, 시스템은 역이고 연동은 노선입니다.

### [임원 워크숍 결정 사항 보고 (Executive Workshop)](./docs/templates/ticket-workshop/)

<p>
  <img src="./docs/assets/screenshots/ticket-workshop-1.png" width="32.5%" alt="임원 워크숍 결정 사항 보고 슬라이드 1" />
  <img src="./docs/assets/screenshots/ticket-workshop-7.png" width="32.5%" alt="임원 워크숍 결정 사항 보고 슬라이드 7" />
  <img src="./docs/assets/screenshots/ticket-workshop-10.png" width="32.5%" alt="임원 워크숍 결정 사항 보고 슬라이드 10" />
</p>

> 워크숍에서 남긴 과제와 끝낸 과제, 담당과 기한을 보고하는 자료로, 과제 하나를 번호표 한 장으로 그립니다.

### [직원 의견과 시범 운영 보고 (Employee Pilot Report)](./docs/templates/tray-line/)

<p>
  <img src="./docs/assets/screenshots/tray-line-1.png" width="32.5%" alt="직원 의견과 시범 운영 보고 슬라이드 1" />
  <img src="./docs/assets/screenshots/tray-line-4.png" width="32.5%" alt="직원 의견과 시범 운영 보고 슬라이드 4" />
  <img src="./docs/assets/screenshots/tray-line-7.png" width="32.5%" alt="직원 의견과 시범 운영 보고 슬라이드 7" />
</p>

> 직원 의견을 모아 고르고 시범 운영한 결과로 확대 승인을 받는 덱으로, 의견 하나를 컵 하나로 셉니다.

---

## 5. 시장과 데이터 리포트

### [산업 분석 리포트 (Industry Analysis Report)](./docs/templates/figure-report/)

<p>
  <img src="./docs/assets/screenshots/figure-report-1.png" width="32.5%" alt="산업 분석 리포트 슬라이드 1" />
  <img src="./docs/assets/screenshots/figure-report-4.png" width="32.5%" alt="산업 분석 리포트 슬라이드 4" />
  <img src="./docs/assets/screenshots/figure-report-6.png" width="32.5%" alt="산업 분석 리포트 슬라이드 6" />
</p>

> 시장 규모와 성장, 가격과 전망을 열 폭 병풍의 높이로 견주어 보는 시장 분석 리포트입니다.

### [시장 규모와 전망 리포트 (Market Size Report)](./docs/templates/strata-report/)

<p>
  <img src="./docs/assets/screenshots/strata-report-1.png" width="32.5%" alt="시장 규모와 전망 리포트 슬라이드 1" />
  <img src="./docs/assets/screenshots/strata-report-5.png" width="32.5%" alt="시장 규모와 전망 리포트 슬라이드 5" />
  <img src="./docs/assets/screenshots/strata-report-8.png" width="32.5%" alt="시장 규모와 전망 리포트 슬라이드 8" />
</p>

> 시장이 무엇으로 얼마나 커졌는지 보고하는 덱으로, 쌓인 층의 두께가 매출입니다.

### [신사업 투자 배정 제안 (Venture Portfolio)](./docs/templates/seed-catalog/)

<p>
  <img src="./docs/assets/screenshots/seed-catalog-1.png" width="32.5%" alt="신사업 투자 배정 제안 슬라이드 1" />
  <img src="./docs/assets/screenshots/seed-catalog-5.png" width="32.5%" alt="신사업 투자 배정 제안 슬라이드 5" />
  <img src="./docs/assets/screenshots/seed-catalog-10.png" width="32.5%" alt="신사업 투자 배정 제안 슬라이드 10" />
</p>

> 신사업 후보를 비교해 어디에 얼마를 쓸지 승인받는 자료로, 후보 하나를 식물 한 포기로 그립니다.

### [핵심 지표와 투자 요청 보고 (Key Metrics Report)](./docs/templates/switch-grid/)

<p>
  <img src="./docs/assets/screenshots/switch-grid-1.png" width="32.5%" alt="핵심 지표와 투자 요청 보고 슬라이드 1" />
  <img src="./docs/assets/screenshots/switch-grid-5.png" width="32.5%" alt="핵심 지표와 투자 요청 보고 슬라이드 5" />
  <img src="./docs/assets/screenshots/switch-grid-2.png" width="32.5%" alt="핵심 지표와 투자 요청 보고 슬라이드 2" />
</p>

> 핵심 지표의 목표 충족 여부를 판정하고 예산을 요청하는 보고서로, 켜진 점의 개수가 값입니다.

### [ESG 성과 보고서 (ESG Performance Report)](./docs/templates/impact-blocks/)

<p>
  <img src="./docs/assets/screenshots/impact-blocks-1.png" width="32.5%" alt="ESG 성과 보고서 슬라이드 1" />
  <img src="./docs/assets/screenshots/impact-blocks-2.png" width="32.5%" alt="ESG 성과 보고서 슬라이드 2" />
  <img src="./docs/assets/screenshots/impact-blocks-7.png" width="32.5%" alt="ESG 성과 보고서 슬라이드 7" />
</p>

> ESG와 사회공헌 성과를 목표와 견줄 때, 같은 크기의 블록을 세어 초과와 달성을 보여 줍니다.

---

## 6. 조사와 교육 자료

### [사용자 조사 보고서 (User Research Report)](./docs/templates/bw-typo/)

<p>
  <img src="./docs/assets/screenshots/bw-typo-1.png" width="32.5%" alt="사용자 조사 보고서 슬라이드 1" />
  <img src="./docs/assets/screenshots/bw-typo-3.png" width="32.5%" alt="사용자 조사 보고서 슬라이드 3" />
  <img src="./docs/assets/screenshots/bw-typo-6.png" width="32.5%" alt="사용자 조사 보고서 슬라이드 6" />
</p>

> 사용자 조사 결과를 화면을 가르는 흑백 경계로 보여 주고 개선안 승인까지 잇는 보고서입니다.

### [고객 해지 원인 조사 보고 (Churn Interview Report)](./docs/templates/dialogue-log/)

<p>
  <img src="./docs/assets/screenshots/dialogue-log-1.png" width="32.5%" alt="고객 해지 원인 조사 보고 슬라이드 1" />
  <img src="./docs/assets/screenshots/dialogue-log-4.png" width="32.5%" alt="고객 해지 원인 조사 보고 슬라이드 4" />
  <img src="./docs/assets/screenshots/dialogue-log-5.png" width="32.5%" alt="고객 해지 원인 조사 보고 슬라이드 5" />
</p>

> 고객 인터뷰와 설문에서 찾은 원인을 보고하고 개선 예산을 요청하는 자료로, 띠의 길이가 값입니다.

### [사내 보고서 작성 교육 (Report Writing Course)](./docs/templates/navy-library/)

<p>
  <img src="./docs/assets/screenshots/navy-library-1.png" width="32.5%" alt="사내 보고서 작성 교육 슬라이드 1" />
  <img src="./docs/assets/screenshots/navy-library-2.png" width="32.5%" alt="사내 보고서 작성 교육 슬라이드 2" />
  <img src="./docs/assets/screenshots/navy-library-12.png" width="32.5%" alt="사내 보고서 작성 교육 슬라이드 12" />
</p>

> 신입사원과 팀장에게 일하는 방법을 단계별로 가르칠 때 쓰는, 책 두께로 재는 교육 자료입니다.

---

## 7. 조직과 사내외 소통

### [전 직원 타운홀 편지 (Town Hall Letter)](./docs/templates/townhall-letter/)

<p>
  <img src="./docs/assets/screenshots/townhall-letter-1.png" width="32.5%" alt="전 직원 타운홀 편지 슬라이드 1" />
  <img src="./docs/assets/screenshots/townhall-letter-6.png" width="32.5%" alt="전 직원 타운홀 편지 슬라이드 6" />
  <img src="./docs/assets/screenshots/townhall-letter-8.png" width="32.5%" alt="전 직원 타운홀 편지 슬라이드 8" />
</p>

> 전 직원에게 반기 결과와 어려운 소식, 부탁드릴 일을 전하는 덱입니다. 우편 분류함에 꽂힌 봉투 수가 곧 숫자입니다.

### [사내 소식과 전 직원 안내 (Company News)](./docs/templates/newsroom-brief/)

<p>
  <img src="./docs/assets/screenshots/newsroom-brief-1.png" width="32.5%" alt="사내 소식과 전 직원 안내 슬라이드 1" />
  <img src="./docs/assets/screenshots/newsroom-brief-6.png" width="32.5%" alt="사내 소식과 전 직원 안내 슬라이드 6" />
  <img src="./docs/assets/screenshots/newsroom-brief-9.png" width="32.5%" alt="사내 소식과 전 직원 안내 슬라이드 9" />
</p>

> 회사 소식과 일정을 전 직원에게 알리는 자료로, 신문 글줄의 수로 실적과 변화를 세어 보여 줍니다.

### [조직 진단 보고서 (Organization Diagnosis)](./docs/templates/sand-diagram/)

<p>
  <img src="./docs/assets/screenshots/sand-diagram-1.png" width="32.5%" alt="조직 진단 보고서 슬라이드 1" />
  <img src="./docs/assets/screenshots/sand-diagram-5.png" width="32.5%" alt="조직 진단 보고서 슬라이드 5" />
  <img src="./docs/assets/screenshots/sand-diagram-2.png" width="32.5%" alt="조직 진단 보고서 슬라이드 2" />
</p>

> 조직이나 업무의 병목을 진단할 때, 기다린 시간을 모래알로 쌓아 어디에 쌓였는지 보여 줍니다.

### [인력 계획과 퇴직 공백 보고 (Workforce Plan)](./docs/templates/isotype-review/)

<p>
  <img src="./docs/assets/screenshots/isotype-review-1.png" width="32.5%" alt="인력 계획과 퇴직 공백 보고 슬라이드 1" />
  <img src="./docs/assets/screenshots/isotype-review-2.png" width="32.5%" alt="인력 계획과 퇴직 공백 보고 슬라이드 2" />
  <img src="./docs/assets/screenshots/isotype-review-5.png" width="32.5%" alt="인력 계획과 퇴직 공백 보고 슬라이드 5" />
</p>

> 퇴직과 채용, 남는 빈자리를 근무 명찰판으로 세어 보여 주고 대책을 요청하는 인력 보고서입니다.

### [채용 설명회 포스터 (Recruiting Session)](./docs/templates/type-block/)

<p>
  <img src="./docs/assets/screenshots/type-block-1.png" width="32.5%" alt="채용 설명회 포스터 슬라이드 1" />
  <img src="./docs/assets/screenshots/type-block-4.png" width="32.5%" alt="채용 설명회 포스터 슬라이드 4" />
  <img src="./docs/assets/screenshots/type-block-7.png" width="32.5%" alt="채용 설명회 포스터 슬라이드 7" />
</p>

> 구직자에게 하루의 일과 보상, 지원 일정을 알리는 채용 설명회 덱으로, 활자 한 칸이 일정한 양을 나타냅니다.

### [주민 설명회 자료 (Public Briefing)](./docs/templates/overlay-brief/)

<p>
  <img src="./docs/assets/screenshots/overlay-brief-1.png" width="32.5%" alt="주민 설명회 자료 슬라이드 1" />
  <img src="./docs/assets/screenshots/overlay-brief-5.png" width="32.5%" alt="주민 설명회 자료 슬라이드 5" />
  <img src="./docs/assets/screenshots/overlay-brief-9.png" width="32.5%" alt="주민 설명회 자료 슬라이드 9" />
</p>

> 주민에게 바뀌는 것을 설명할 때, 지금 모습 위에 계획을 포개 좋은 변화와 피해를 함께 보여 줍니다.

---

## 8. 투자 유치

### [투자 유치 설명회 발표 (IR Roadshow)](./docs/templates/roadshow-tape/)

<p>
  <img src="./docs/assets/screenshots/roadshow-tape-1.png" width="32.5%" alt="투자 유치 설명회 발표 슬라이드 1" />
  <img src="./docs/assets/screenshots/roadshow-tape-3.png" width="32.5%" alt="투자 유치 설명회 발표 슬라이드 3" />
  <img src="./docs/assets/screenshots/roadshow-tape-12.png" width="32.5%" alt="투자 유치 설명회 발표 슬라이드 12" />
</p>

> 투자자에게 매출 성장, 회수 기간, 남은 모집액을 설명하는 자료로, 눈금 하나가 1억 원이나 한 달이 됩니다.

### [투자 유치 피치 (Fundraising Pitch)](./docs/templates/chapter-pitch/)

<p>
  <img src="./docs/assets/screenshots/chapter-pitch-1.png" width="32.5%" alt="투자 유치 피치 슬라이드 1" />
  <img src="./docs/assets/screenshots/chapter-pitch-5.png" width="32.5%" alt="투자 유치 피치 슬라이드 5" />
  <img src="./docs/assets/screenshots/chapter-pitch-8.png" width="32.5%" alt="투자 유치 피치 슬라이드 8" />
</p>

> 투자자에게 금액과 쓸 곳, 회수 조건을 설명할 때, 열쇠 날의 높이로 숫자를 보여 주는 투자 유치 자료입니다.

### [신규 서비스 투자 유치 발표 (Demo Day Pitch)](./docs/templates/climb-wall/)

<p>
  <img src="./docs/assets/screenshots/climb-wall-1.png" width="32.5%" alt="신규 서비스 투자 유치 발표 슬라이드 1" />
  <img src="./docs/assets/screenshots/climb-wall-6.png" width="32.5%" alt="신규 서비스 투자 유치 발표 슬라이드 6" />
  <img src="./docs/assets/screenshots/climb-wall-10.png" width="32.5%" alt="신규 서비스 투자 유치 발표 슬라이드 10" />
</p>

> 투자자나 심의위원에게 문제, 성과, 시장, 요청 금액을 짧게 발표하는 자료로, 높이와 넓이가 값입니다.

---

## 9. 키노트와 비전

### [신제품 출시 키노트 (Product Launch Keynote)](./docs/templates/keynote-mono/)

<p>
  <img src="./docs/assets/screenshots/keynote-mono-1.png" width="32.5%" alt="신제품 출시 키노트 슬라이드 1" />
  <img src="./docs/assets/screenshots/keynote-mono-5.png" width="32.5%" alt="신제품 출시 키노트 슬라이드 5" />
  <img src="./docs/assets/screenshots/keynote-mono-4.png" width="32.5%" alt="신제품 출시 키노트 슬라이드 4" />
</p>

> 신제품이 고객의 시간을 어떻게 바꾸는지 무대에서 발표하는 자료입니다. 조명이 비춘 바닥의 폭으로 비중과 시간을 보여 줍니다.

### [10년 비전과 공동투자 제안 (Ten Year Vision)](./docs/templates/vista-cinema/)

<p>
  <img src="./docs/assets/screenshots/vista-cinema-1.png" width="32.5%" alt="10년 비전과 공동투자 제안 슬라이드 1" />
  <img src="./docs/assets/screenshots/vista-cinema-8.png" width="32.5%" alt="10년 비전과 공동투자 제안 슬라이드 8" />
  <img src="./docs/assets/screenshots/vista-cinema-11.png" width="32.5%" alt="10년 비전과 공동투자 제안 슬라이드 11" />
</p>

> 10년 비전을 발표하고 함께 투자할 파트너를 구하는 자료입니다. 검은 띠 사이로 열린 높이가 금액이고, 마지막에 화면이 가득 열립니다.

---

## 10. 제안과 마케팅

### [사업 범위와 비용 제안 (Scope and Cost Proposal)](./docs/templates/jogakbo/)

<p>
  <img src="./docs/assets/screenshots/jogakbo-1.png" width="32.5%" alt="사업 범위와 비용 제안 슬라이드 1" />
  <img src="./docs/assets/screenshots/jogakbo-3.png" width="32.5%" alt="사업 범위와 비용 제안 슬라이드 3" />
  <img src="./docs/assets/screenshots/jogakbo-10.png" width="32.5%" alt="사업 범위와 비용 제안 슬라이드 10" />
</p>

> 고객사나 경영진에게 문제의 크기, 과업 범위, 비용을 제안하고 결정을 받는 자료로, 조각 넓이가 값입니다.

### [광고 예산 전환 제안 (Ad Budget Shift)](./docs/templates/forest-green/)

<p>
  <img src="./docs/assets/screenshots/forest-green-1.png" width="32.5%" alt="광고 예산 전환 제안 슬라이드 1" />
  <img src="./docs/assets/screenshots/forest-green-6.png" width="32.5%" alt="광고 예산 전환 제안 슬라이드 6" />
  <img src="./docs/assets/screenshots/forest-green-8.png" width="32.5%" alt="광고 예산 전환 제안 슬라이드 8" />
</p>

> 광고 예산을 어디로 옮길지 나무 수로 세어 보이고 이익과 멈출 조건까지 담는 제안서입니다.

### [브랜드 리뉴얼 제안 (Brand Renewal Proposal)](./docs/templates/black-yellow/)

<p>
  <img src="./docs/assets/screenshots/black-yellow-1.png" width="32.5%" alt="브랜드 리뉴얼 제안 슬라이드 1" />
  <img src="./docs/assets/screenshots/black-yellow-6.png" width="32.5%" alt="브랜드 리뉴얼 제안 슬라이드 6" />
  <img src="./docs/assets/screenshots/black-yellow-12.png" width="32.5%" alt="브랜드 리뉴얼 제안 슬라이드 12" />
</p>

> 브랜드 리뉴얼을 제안할 때 문제, 인력, 비용을 벌집 칸으로 세어 보여 주는 제안서입니다.

### [마케팅 예산 재배분 제안 (Marketing Budget Balance)](./docs/templates/paper-mobile/)

<p>
  <img src="./docs/assets/screenshots/paper-mobile-1.png" width="32.5%" alt="마케팅 예산 재배분 제안 슬라이드 1" />
  <img src="./docs/assets/screenshots/paper-mobile-4.png" width="32.5%" alt="마케팅 예산 재배분 제안 슬라이드 4" />
  <img src="./docs/assets/screenshots/paper-mobile-8.png" width="32.5%" alt="마케팅 예산 재배분 제안 슬라이드 8" />
</p>

> 정해진 예산을 어디로 옮길지 승인받는 제안서로, 종이 조각의 넓이가 금액이고 받침점이 비중입니다.

### [신제품 90일 보고 (90-Day Launch Review)](./docs/templates/olive-modern/)

<p>
  <img src="./docs/assets/screenshots/olive-modern-1.png" width="32.5%" alt="신제품 90일 보고 슬라이드 1" />
  <img src="./docs/assets/screenshots/olive-modern-3.png" width="32.5%" alt="신제품 90일 보고 슬라이드 3" />
  <img src="./docs/assets/screenshots/olive-modern-8.png" width="32.5%" alt="신제품 90일 보고 슬라이드 8" />
</p>

> 신제품 90일 실적을 점검하고 판매처 확대 승인을 요청하는, 펼친 포장 상자의 면으로 재는 보고서입니다.

### [캠페인 결과와 예산 재배분 (Campaign Results)](./docs/templates/street-banner/)

<p>
  <img src="./docs/assets/screenshots/street-banner-1.png" width="32.5%" alt="캠페인 결과와 예산 재배분 슬라이드 1" />
  <img src="./docs/assets/screenshots/street-banner-6.png" width="32.5%" alt="캠페인 결과와 예산 재배분 슬라이드 6" />
  <img src="./docs/assets/screenshots/street-banner-7.png" width="32.5%" alt="캠페인 결과와 예산 재배분 슬라이드 7" />
</p>

> 캠페인 성과를 채널별로 비교하고 다음 예산을 승인받는 보고서로, 거리에 건 현수막의 폭이 값입니다.

### [신제품 출시와 발주 제안 (Launch and Order Plan)](./docs/templates/vending-catalog/)

<p>
  <img src="./docs/assets/screenshots/vending-catalog-1.png" width="32.5%" alt="신제품 출시와 발주 제안 슬라이드 1" />
  <img src="./docs/assets/screenshots/vending-catalog-5.png" width="32.5%" alt="신제품 출시와 발주 제안 슬라이드 5" />
  <img src="./docs/assets/screenshots/vending-catalog-10.png" width="32.5%" alt="신제품 출시와 발주 제안 슬라이드 10" />
</p>

> 신제품의 가격과 시범 판매 결과를 보이고 발주를 요청하는 자료로, 제품을 자판기 선반에 놓아 비교합니다.

### [화면 개편 리뷰 (Interface Redesign Review)](./docs/templates/soft-neumorph/)

<p>
  <img src="./docs/assets/screenshots/soft-neumorph-1.png" width="32.5%" alt="화면 개편 리뷰 슬라이드 1" />
  <img src="./docs/assets/screenshots/soft-neumorph-2.png" width="32.5%" alt="화면 개편 리뷰 슬라이드 2" />
  <img src="./docs/assets/screenshots/soft-neumorph-5.png" width="32.5%" alt="화면 개편 리뷰 슬라이드 5" />
</p>

> 앱 화면을 바꾸기 전과 뒤를 견줄 때 씁니다. 실패율은 단추가 눌린 깊이로, 사람 수는 돌기 하나하나로 보여 줍니다.

### [출시 성과와 운영 전환 보고 (Launch to Live Service)](./docs/templates/board-game/)

<p>
  <img src="./docs/assets/screenshots/board-game-1.png" width="32.5%" alt="출시 성과와 운영 전환 보고 슬라이드 1" />
  <img src="./docs/assets/screenshots/board-game-3.png" width="32.5%" alt="출시 성과와 운영 전환 보고 슬라이드 3" />
  <img src="./docs/assets/screenshots/board-game-9.png" width="32.5%" alt="출시 성과와 운영 전환 보고 슬라이드 9" />
</p>

> 출시 뒤 남은 사람과 매출을 보고하고 다음 운영 예산을 승인받는 자료로, 말판의 칸과 말이 값입니다.

---

## 업데이트 내역

- v2.8 (2026-12-27): 50종 모두 작은 글자를 키우고 흐린 글자를 진하게 했습니다. 연간 사업 검토는 새로 디자인했습니다. 줄어드는 값이 늘어나는 것처럼 보이던 그림과 제목이 그림과 맞지 않던 장도 바로잡았습니다. 사이트에서는 더 많은 낱말로 찾을 수 있고, 상세 창에서 바로 프롬프트를 복사할 수 있습니다. 차트는 그리는 코드와 디자인을 직접 새로 만들었고, 손익분기, 민감도, 시나리오, 위험 지도, 누적 막대가 쓰임이 적던 5종을 대신합니다. 브라우저에 따라 차트의 분홍색 면이 검게 칠해지던 문제도 고쳤습니다. 프롬프트는 사용자가 쓴 언어로 슬라이드와 차트를 만들고, 리드미는 영어와 일본어로도 읽을 수 있습니다. 리드미에 차트 갤러리를 넣고 대표 이미지를 새로 그렸습니다.
- v2.7 (2026-12-27): 템플릿 15종을 새 디자인으로 바꾸고 7종의 표지와 화면 구성을 고쳤습니다. 바뀐 템플릿은 다른 주제로도 덱이 완성되는지 시험했습니다. PDF로 저장할 때 조작 단추가 찍히던 문제도 고쳤습니다.
- v2.6 (2026-12-27): 50종의 문장을 전문적인 보고 말투로 다듬고 숫자와 날짜의 모순을 고쳤습니다. 용도별로 고르는 메뉴를 넣고 발표 키를 고쳤습니다. 첫 화면은 슬라이드와 차트가 한눈에 갈리도록 새로 꾸몄습니다. 프롬프트는 100개 모두 그것만 붙여 넣어도 작동하도록 고쳤습니다.
- v2.5 (2026-12-27): 템플릿 6종을 새로 디자인하고 3종의 배색을 바꿨습니다. 차트는 색과 디자인을 새로 입혔고, 깨진 스크린샷과 공유용 대표 이미지도 고쳤습니다. 작은 화면과 PDF에서 잘리던 문제를 고쳤습니다.
- v2.4 (2026-12-06): 템플릿을 50종으로 늘리고 차트 50종 메뉴를 열었습니다.
- v2.3 (2026-11-29): 프롬프트 하나로 원본 디자인을 복제할 수 있게 했고, 모든 템플릿을 16:9로 맞췄습니다.
- v2.2 (2026-09-10): 컨설팅 보고용 템플릿 1종을 추가하고 1종을 뺐습니다.
- v2.1 (2026-07-04): 예시 카피를 자연스러운 한국어로 다듬었습니다.
- v2.0 (2026-05-23): 모바일 화면을 정리하고 저장소를 공개했습니다.
- v1.2 (2026-05-19): 모바일 추천 영역과 깨진 링크를 고쳤습니다.
- v1.1 (2026-05-16): 매거진 템플릿에 색 전환 효과를 넣었습니다.
- v1.0 (2026-05-15): 기존 덱의 디자인을 추출하는 `slide-library` 스킬을 추가했습니다.
- v0.2 (2026-05-11): 모든 템플릿에 `prompt.md`를 붙였습니다.
- v0.1 (2026-05-09): 처음 공개했습니다.

---

## 참고한 오픈소스

- 템플릿: [zarazhangrui/beautiful-html-templates](https://github.com/zarazhangrui/beautiful-html-templates)에서 영감을 얻었습니다.
- 차트: [Junhan2/ztd-charts](https://github.com/Junhan2/ztd-charts)에서 영감을 얻었습니다.

## License

[MIT](./LICENSE) © 2026 AI Roasting. 자유롭게 사용, 수정, 배포할 수 있습니다.
