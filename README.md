# 슬라이드 라이브러리 (Slide Library)

<p align="center">
  <a href="https://slide.airoasting.com/">
    <img src="./docs/assets/og-image.png" alt="슬라이드 라이브러리, AI에게 한 문장만 던지면 주제에 맞는 템플릿을 골라 슬라이드를 만들어 줍니다. 템플릿 50종, 차트 50종." width="100%" />
  </a>
</p>

## Slide Library for AI agents

**50 reusable HTML presentation templates and 50 charts for business decks.** Give Claude Code, Codex, or another coding agent a brief and a design reference to work with. The library is MIT-licensed and was built for real business presentations: strategy reviews, board reports, research, investor pitches, and workshops.

[Browse the gallery](https://slide.airoasting.com/) · [Explore the charts](https://slide.airoasting.com/charts/) · [Agent instructions](./AGENTS.md) · [Skill](./SKILL.md) · [한국어 사용법](#한국어-사용법)

### Try it without installing anything

[Open a sample consulting deck in your browser](https://slide.airoasting.com/templates/consulting-deck/template.html) or [download its complete design prompt](https://slide.airoasting.com/templates/consulting-deck/prompt-bundle.md). Attach the prompt to your AI assistant with your own topic and ask for a deck using that design. No repository clone is needed for this route.

### Install as an agent skill (optional)

The open-source [skills CLI](https://github.com/vercel-labs/skills) can install the library in your current project. This command was tested with Codex; it copies the skill, instructions, templates and chart catalog into the project rather than installing globally.

```sh
npx skills add airoasting/slide --skill slide-library -a codex -p --copy
```

For other supported agents, use the appropriate agent option (such as `-a claude-code` for Claude Code). The full repository is roughly 150 MB; use the no-install route above if you just need one deck or chart. To opt out of the CLI's anonymous installation telemetry, add `--no-telemetry`.

### Try it with your coding agent

Paste this example into your agent. The original template examples and gallery are in Korean; specify the language you want for the final deck.

```text
Clone https://github.com/airoasting/slide, read AGENTS.md,
and use the consulting-deck template to create an HTML presentation.
Topic: a quarterly business review with an executive decision on
the next quarter's investment priorities.
Use fictional data for this demo, and label it as such.
```

The agent copies a template and fills it with your material instead of designing every page from scratch. Choose a specific template or ask for three cover options. Open the resulting HTML in a browser to present it; use the browser's print dialog to save a PDF. PowerPoint export can be requested from your agent, subject to its available tools.

| Strategy consulting | Executive data briefing | Scenario analysis |
| :---: | :---: | :---: |
| [![Strategy consulting](./docs/assets/screenshots/consulting-deck-2.png)](./docs/templates/consulting-deck/) | [![Executive data briefing](./docs/assets/screenshots/marker-brief-4.png)](./docs/templates/marker-brief/) | [![Scenario analysis](./docs/assets/screenshots/scenario-fork-5.png)](./docs/templates/scenario-fork/) |

- **Reuse a design:** extract typography, colors, layout, and copy rules from a PDF or PowerPoint using the [slide-library skill](./SKILL.md).
- **Build a chart:** choose from the [50 chart examples](https://slide.airoasting.com/charts/) and copy a prompt with the chart code.
- **Explore the source:** [template catalog](./docs/index.json), [chart catalog](./docs/charts/index.json), and [content rules](./references/content-rules.md).

If the library helps you create a deck, a GitHub star is a welcome way to support its development.

---

## 한국어 사용법

🔗 **갤러리 바로 보기**: <https://slide.airoasting.com/>

슬라이드 라이브러리는 컨설팅 회사 수준의 발표 자료를 디자이너 없이 AI로 만들 수 있게 돕는 슬라이드 디자인 모음입니다. 액션 타이틀로 결론부터 말하는 컨설팅 덱부터 이사회·IR, 분기 실적 리뷰, 개조식 추진계획, 리서치 브리핑, 브랜드 제안과 제품 카탈로그까지 50가지 디자인을 갖췄습니다. 원하는 스타일을 고르고 담을 내용을 알려 주시면, AI가 그 디자인 그대로 새 슬라이드를 완성합니다.

## 이럴 때 쓰면 좋습니다

- 이사회 보고, IR, 전략 제안, 강연 자료를 짧은 시간에 만들어야 할 때
- 디자인 감각이나 별도 도구 없이도 일관된 완성도를 내고 싶을 때
- 매번 처음부터 만들지 않고, 검증된 템플릿을 반복해서 쓰고 싶을 때

## 이렇게 쓰시면 됩니다

두 단계면 충분합니다. 코드를 직접 다루실 필요는 없습니다.

**1. 스타일을 고릅니다.** 아래 갤러리에서 마음에 드는 디자인을 찾으십시오. 각 템플릿마다 분위기와 어울리는 자리를 함께 적어 두었습니다. [사이트](https://slide.airoasting.com/)에서는 이사회, 실적, 투자 유치 같은 용도로 골라 보거나 낱말로 찾을 수 있습니다.

**2. AI 비서에게 부탁합니다.** 쓰시는 AI 비서(예: Claude)에게 아래 문장을 전하고, 만들 내용을 이어서 말씀하십시오.

```
슬라이드 라이브러리(github.com/airoasting/slide)의 AGENTS.md를 따라,
[스타일 이름] 템플릿으로 [주제] 발표 슬라이드를 만들어줘.
```

예를 들면 이렇습니다.

> 전략 컨설팅 보고서 템플릿으로, 2026년 사업 전략 이사회 보고 슬라이드를 만들어줘.

파워포인트 파일이 필요하시면 "파워포인트로 만들어줘"라고 덧붙이시면 됩니다. 발표할 때는 완성한 HTML을 전체 화면으로 열고 방향키로 넘기시면 됩니다. PDF는 같은 파일을 크롬에서 열고 인쇄 창에서 "PDF로 저장"을 고르시면 됩니다.

나머지 과정, 곧 디자인을 입히고 슬라이드를 구성하는 일은 AI가 알아서 처리합니다.

코딩 에이전트(예: Claude Code)를 쓰신다면, 저장소를 통째로 내려받아 쓰도록 이렇게 한 줄로 요청하셔도 됩니다.

```
https://github.com/airoasting/slide 저장소를 클론하고, AGENTS.md의 안내에 따라 멋진 HTML 슬라이드 덱을 만들어줘.
```

## 이미 있는 자료의 디자인을 그대로 복제하기

손에 든 PDF나 파워포인트가 있으시다면, `slide-library` 기능이 그 자료의 색, 글꼴, 배치, 문장 규칙을 분석해 같은 디자인으로 새 슬라이드를 만들 수 있는 설계도를 정리해 드립니다. AI 비서에게 이렇게 말씀하시면 됩니다.

```
@내파일.pdf 이 디자인으로 슬라이드를 만들 수 있게 분석해줘
```

결과물은 그 자료의 디자인 규칙을 담은 문서 한 편입니다. 이후로는 "이 설계도대로 새 슬라이드 만들어줘" 한마디면 같은 톤을 반복해서 쓰실 수 있습니다. 자세한 내용은 [`SKILL.md`](./SKILL.md)에 있습니다.

## 차트 50종

사이트 상단의 **차트** 메뉴(<https://slide.airoasting.com/charts/>)에 경영 보고에 바로 쓰는 차트 50종을 모았습니다. 실적, 비용, 파이프라인, 인력, 지역 판매 같은 장면을 가상 데이터로 그렸고, 카드마다 쓰는 장면과 쓸 때, 피할 때를 적었습니다. 마음에 드는 차트에서 **프롬프트 복사**를 눌러 AI 비서에게 붙여 넣고 맨 끝에 내 데이터를 붙이시면 같은 모양으로 다시 그려 드립니다. 완성된 차트의 코드가 프롬프트 안에 들어 있어 다른 파일은 필요 없습니다. 슬라이드를 만들 때 "이 데이터는 폭포 차트로"처럼 말씀하셔도 됩니다.

여섯 갈래로 나누었습니다. 이름을 누르면 사이트에서 그 차트로 바로 갑니다.

| 갈래 | 차트 |
|---|---|
| 분포와 추이 (17종) | [히스토그램](https://slide.airoasting.com/charts/#histogram), [나비형 막대 차트](https://slide.airoasting.com/charts/#butterfly-bar), [박스 플롯](https://slide.airoasting.com/charts/#box), [비스웜](https://slide.airoasting.com/charts/#beeswarm), [릿지라인](https://slide.airoasting.com/charts/#ridgeline), [라인 차트](https://slide.airoasting.com/charts/#line), [영역 차트](https://slide.airoasting.com/charts/#area), [스파크라인](https://slide.airoasting.com/charts/#sparkline), [간트 차트](https://slide.airoasting.com/charts/#gantt-timeline), [타임라인](https://slide.airoasting.com/charts/#timeline), [코호트 차트](https://slide.airoasting.com/charts/#cohort), [캘린더 히트맵](https://slide.airoasting.com/charts/#calendar), [범프 차트](https://slide.airoasting.com/charts/#bump), [캔들스틱](https://slide.airoasting.com/charts/#candlestick), [스트림그래프](https://slide.airoasting.com/charts/#stream), [호라이즌 차트](https://slide.airoasting.com/charts/#horizon), [스카이라인](https://slide.airoasting.com/charts/#skyline) |
| KPI (4종) | [지표 표](https://slide.airoasting.com/charts/#spark-table), [불릿 차트](https://slide.airoasting.com/charts/#bullet), [게이지](https://slide.airoasting.com/charts/#gauge), [방사형 막대](https://slide.airoasting.com/charts/#radial-bar) |
| 비교와 비율 (14종) | [막대 차트](https://slide.airoasting.com/charts/#bar), [묶은 막대 차트](https://slide.airoasting.com/charts/#grouped-bar), [폭포 차트](https://slide.airoasting.com/charts/#waterfall), [파레토 차트](https://slide.airoasting.com/charts/#pareto), [롤리팝 차트](https://slide.airoasting.com/charts/#lollipop), [덤벨 차트](https://slide.airoasting.com/charts/#dumbbell), [슬로프 차트](https://slide.airoasting.com/charts/#slope), [레이더 차트](https://slide.airoasting.com/charts/#radar), [막대 레이스](https://slide.airoasting.com/charts/#bar-race), [파이 차트](https://slide.airoasting.com/charts/#pie), [도넛 차트](https://slide.airoasting.com/charts/#donut), [비율 막대](https://slide.airoasting.com/charts/#segmented), [와플 차트](https://slide.airoasting.com/charts/#waffle), [마리메코 차트](https://slide.airoasting.com/charts/#marimekko) |
| 관계와 흐름 (8종) | [산점도](https://slide.airoasting.com/charts/#scatter), [버블 차트](https://slide.airoasting.com/charts/#bubble), [히트맵](https://slide.airoasting.com/charts/#heatmap), [네트워크](https://slide.airoasting.com/charts/#network), [평행 좌표](https://slide.airoasting.com/charts/#parallel), [퍼널 차트](https://slide.airoasting.com/charts/#funnel), [생키 다이어그램](https://slide.airoasting.com/charts/#sankey), [코드 다이어그램](https://slide.airoasting.com/charts/#chord) |
| 계층 (3종) | [트리맵](https://slide.airoasting.com/charts/#treemap), [트리](https://slide.airoasting.com/charts/#tree), [선버스트](https://slide.airoasting.com/charts/#sunburst) |
| 지도 (4종) | [단계구분도](https://slide.airoasting.com/charts/#choropleth), [기호 지도](https://slide.airoasting.com/charts/#symbol-map), [타일 격자 지도](https://slide.airoasting.com/charts/#tile-map), [흐름 지도](https://slide.airoasting.com/charts/#flow-map) |

차트는 MIT 라이선스의 [ztd-charts](https://github.com/Junhan2/ztd-charts)로 그립니다. 저작권 표기는 [라이선스 파일](./docs/vendor/slide-charts.LICENSE.txt)에 있고, 고르고 쓰는 규칙은 [`references/chart-rules.md`](./references/chart-rules.md)에 있습니다.

## 한국어 카피가 어색하게 나온다면

AI가 만든 슬라이드 문장은 번역투보다 과압축으로 어색해집니다. 한 헤드라인에 두 주장을 `~고,`로 잇고, 지표가 사람처럼 "발목을 잡고" "재방문을 사지 못하는" 식입니다. 이 라이브러리는 HTML을 조립하기 전에 카피 게이트 다섯 줄을 통과시킵니다. 한 헤드라인에 주장 하나, 40자 이하, 무생물 주어에 사람 동사 금지, 은유 주어 금지, 조어 금지. 자세한 규칙은 [`references/content-rules.md`](./references/content-rules.md) §4.7에 있고, 정본은 [`korean` 스킬](https://github.com/airoasting/korean)의 `references/korean-rules.md`입니다. `korean` 스킬의 `count-patterns.py`로 덱 HTML을 재면 점수와 먼저 손볼 문장 3개가 나옵니다.

---

## 📊 템플릿 갤러리

총 50개 템플릿을 비슷한 용도끼리 열한 묶음으로 나누어 정리했습니다. 순서는 사이트 카드 순서와 같습니다. 경영 리더가 가장 자주 서는 자리(전략 보고, 이사회, 실적 보고)를 앞에 두었고, 맨 앞은 전략 컨설팅 보고서입니다. 각 항목은 대표 슬라이드 세 장을 함께 보여 드립니다.

1. **전략과 경영 보고** (6종)
2. **이사회와 리스크** (3종)
3. **실적과 운영 숫자** (5종)
4. **데이터 리서치 리포트** (7종)
5. **문서형 리서치와 에세이** (3종)
6. **조직과 사내 소통, 워크숍** (7종)
7. **투자 유치와 IR 피치** (5종)
8. **키노트와 비전** (2종)
9. **브랜드와 크리에이티브 제안** (7종)
10. **결산과 유통** (3종)
11. **제품과 게임** (2종)

---

## 1. 전략과 경영 보고

### [전략 컨설팅 보고서 (Strategy Consulting Report)](./docs/templates/consulting-deck/)

<p>
  <img src="./docs/assets/screenshots/consulting-deck-1.png" width="32.5%" alt="전략 컨설팅 보고서 슬라이드 1" />
  <img src="./docs/assets/screenshots/consulting-deck-2.png" width="32.5%" alt="전략 컨설팅 보고서 슬라이드 2" />
  <img src="./docs/assets/screenshots/consulting-deck-3.png" width="32.5%" alt="전략 컨설팅 보고서 슬라이드 3" />
</p>

> 흰 바탕에 딥 네이비 강조 장을 두고 액션 타이틀로 결론을 먼저 말하고, 폭포, 가치·용이성 버블, 간트, 민감도 차트로 근거를 쌓는 전략 컨설팅 덱입니다.

### [사업 포트폴리오 지도 (Portfolio Strategy Map)](./docs/templates/strategy-atlas/)

<p>
  <img src="./docs/assets/screenshots/strategy-atlas-3.png" width="32.5%" alt="사업 포트폴리오 지도 슬라이드 3" />
  <img src="./docs/assets/screenshots/strategy-atlas-5.png" width="32.5%" alt="사업 포트폴리오 지도 슬라이드 5" />
  <img src="./docs/assets/screenshots/strategy-atlas-9.png" width="32.5%" alt="사업 포트폴리오 지도 슬라이드 9" />
</p>

> 사업 구역도 한 장을 확대와 이동으로 탐색하며 포트폴리오, 성장 영역, 로드맵을 제시하는 전략 지도입니다.

### [시나리오 분석 (Scenario Analysis)](./docs/templates/scenario-fork/)

<p>
  <img src="./docs/assets/screenshots/scenario-fork-1.png" width="32.5%" alt="시나리오 분석 슬라이드 1" />
  <img src="./docs/assets/screenshots/scenario-fork-5.png" width="32.5%" alt="시나리오 분석 슬라이드 5" />
  <img src="./docs/assets/screenshots/scenario-fork-8.png" width="32.5%" alt="시나리오 분석 슬라이드 8" />
</p>

> 선택마다 갈라지는 길 위에서 가격, 인력, 투자 변수를 이정표 버튼으로 바꿔 이익과 회수 시점을 재산출하는 시나리오 분석 덱입니다.

### [격식형 전략 검토 (Formal Strategy Review)](./docs/templates/navy-gold/)

<p>
  <img src="./docs/assets/screenshots/navy-gold-1.png" width="32.5%" alt="격식형 전략 검토 슬라이드 1" />
  <img src="./docs/assets/screenshots/navy-gold-8.png" width="32.5%" alt="격식형 전략 검토 슬라이드 8" />
  <img src="./docs/assets/screenshots/navy-gold-18.png" width="32.5%" alt="격식형 전략 검토 슬라이드 18" />
</p>

> 검푸른 남색 바탕에 건물 정면의 기둥과 처마, 계단으로 값과 단계를 보여 주는 격식형 보고서 디자인입니다. 이사회, 투자심의, 정책 보고에 어울립니다.

### [경영진 데이터 브리핑 (Executive Data Briefing)](./docs/templates/marker-brief/)

<p>
  <img src="./docs/assets/screenshots/marker-brief-1.png" width="32.5%" alt="경영진 데이터 브리핑 슬라이드 1" />
  <img src="./docs/assets/screenshots/marker-brief-4.png" width="32.5%" alt="경영진 데이터 브리핑 슬라이드 4" />
  <img src="./docs/assets/screenshots/marker-brief-5.png" width="32.5%" alt="경영진 데이터 브리핑 슬라이드 5" />
</p>

> 순백 지면에 핵심 수치 하나만 민트 형광펜으로 강조하는 경영진 데이터 브리핑입니다.

### [개조식 추진 보고서 (Bullet-point Action Plan)](./docs/templates/bulletin-navy/)

<p>
  <img src="./docs/assets/screenshots/bulletin-navy-1.png" width="32.5%" alt="개조식 추진 보고서 슬라이드 1" />
  <img src="./docs/assets/screenshots/bulletin-navy-6.png" width="32.5%" alt="개조식 추진 보고서 슬라이드 6" />
  <img src="./docs/assets/screenshots/bulletin-navy-8.png" width="32.5%" alt="개조식 추진 보고서 슬라이드 8" />
</p>

> 네이비 헤더와 보고 단계 표시 위에 □ ○ - ※ 개조식으로 구성한 결재용 추진계획 보고서입니다.

---

## 2. 이사회와 리스크

### [이사회 의결 문서 (Board Resolution Paper)](./docs/templates/horizon-board/)

<p>
  <img src="./docs/assets/screenshots/horizon-board-1.png" width="32.5%" alt="이사회 의결 문서 슬라이드 1" />
  <img src="./docs/assets/screenshots/horizon-board-5.png" width="32.5%" alt="이사회 의결 문서 슬라이드 5" />
  <img src="./docs/assets/screenshots/horizon-board-8.png" width="32.5%" alt="이사회 의결 문서 슬라이드 8" />
</p>

> 상아색 지면에 먹색 고딕 결론 문장을 배치하고, 주홍 인장으로 의결 요청을 표시하는 이사회 문서입니다.

### [이사회 사전 자료 (Board Pre-read)](./docs/templates/board-preread/)

<p>
  <img src="./docs/assets/screenshots/board-preread-1.png" width="32.5%" alt="이사회 사전 자료 슬라이드 1" />
  <img src="./docs/assets/screenshots/board-preread-4.png" width="32.5%" alt="이사회 사전 자료 슬라이드 4" />
  <img src="./docs/assets/screenshots/board-preread-8.png" width="32.5%" alt="이사회 사전 자료 슬라이드 8" />
</p>

> 도표 번호와 주석을 갖추고 결정 요청으로 마무리하는 이사회 사전 배포 자료입니다.

### [리스크 위원회 보고 (Risk Committee Report)](./docs/templates/risk-mono/)

<p>
  <img src="./docs/assets/screenshots/risk-mono-1.png" width="32.5%" alt="리스크 위원회 보고 슬라이드 1" />
  <img src="./docs/assets/screenshots/risk-mono-3.png" width="32.5%" alt="리스크 위원회 보고 슬라이드 3" />
  <img src="./docs/assets/screenshots/risk-mono-4.png" width="32.5%" alt="리스크 위원회 보고 슬라이드 4" />
</p>

> 먹색과 회색에 신호색 하나로 한도 대비 잔여 여력을 측정하는 리스크위원회 보고서입니다.

---

## 3. 실적과 운영 숫자

### [분기 실적 보고 (Quarterly Results Report)](./docs/templates/quarter-trace/)

<p>
  <img src="./docs/assets/screenshots/quarter-trace-1.png" width="32.5%" alt="분기 실적 보고 슬라이드 1" />
  <img src="./docs/assets/screenshots/quarter-trace-2.png" width="32.5%" alt="분기 실적 보고 슬라이드 2" />
  <img src="./docs/assets/screenshots/quarter-trace-6.png" width="32.5%" alt="분기 실적 보고 슬라이드 6" />
</p>

> 순백 바탕에 인디고 강조색과 90도 쿼터 아크로 분기 실적과 목표 달성도를 보고합니다.

### [분기 영업 리뷰 (Quarterly Sales Review)](./docs/templates/commercial-review/)

<p>
  <img src="./docs/assets/screenshots/commercial-review-1.png" width="32.5%" alt="분기 영업 리뷰 슬라이드 1" />
  <img src="./docs/assets/screenshots/commercial-review-3.png" width="32.5%" alt="분기 영업 리뷰 슬라이드 3" />
  <img src="./docs/assets/screenshots/commercial-review-7.png" width="32.5%" alt="분기 영업 리뷰 슬라이드 7" />
</p>

> 모든 장 상단의 시세 띠에 핵심 지표 7개를 고정하고 분기 수주, 커버리지, ARR, 차기 전망을 수치로 보고하는 영업 리뷰 덱입니다.

### [연간 사업 검토 (Annual Business Review)](./docs/templates/calm-classic/)

<p>
  <img src="./docs/assets/screenshots/calm-classic-1.png" width="32.5%" alt="연간 사업 검토 슬라이드 1" />
  <img src="./docs/assets/screenshots/calm-classic-4.png" width="32.5%" alt="연간 사업 검토 슬라이드 4" />
  <img src="./docs/assets/screenshots/calm-classic-8.png" width="32.5%" alt="연간 사업 검토 슬라이드 8" />
</p>

> 따뜻한 본 페이퍼와 먹색 단계, 장 다이얼과 각주 꼬리말로 차분하면서도 근거가 촘촘한 경영 보고 디자인입니다.

### [펀드 운용 보고서 (Fund Performance Report)](./docs/templates/infra-ledger/)

<p>
  <img src="./docs/assets/screenshots/infra-ledger-1.png" width="32.5%" alt="펀드 운용 보고서 슬라이드 1" />
  <img src="./docs/assets/screenshots/infra-ledger-4.png" width="32.5%" alt="펀드 운용 보고서 슬라이드 4" />
  <img src="./docs/assets/screenshots/infra-ledger-8.png" width="32.5%" alt="펀드 운용 보고서 슬라이드 8" />
</p>

> 미색 제도 용지에 잉크 선과 표제란으로 펀드 실적을 도면처럼 정리하는 투자자 보고서입니다.

### [프로젝트 현황 보고 (Project Status Report)](./docs/templates/pmo-status/)

<p>
  <img src="./docs/assets/screenshots/pmo-status-1.png" width="32.5%" alt="프로젝트 현황 보고 슬라이드 1" />
  <img src="./docs/assets/screenshots/pmo-status-3.png" width="32.5%" alt="프로젝트 현황 보고 슬라이드 3" />
  <img src="./docs/assets/screenshots/pmo-status-6.png" width="32.5%" alt="프로젝트 현황 보고 슬라이드 6" />
</p>

> 워크스트림별 상태, 일정, 예산, 이슈를 신호 체계로 정리하고 운영위원회 결정 요청으로 마무리하는 운영 보고서입니다.

---

## 4. 데이터 리서치 리포트

### [산업 분석 리포트 (Industry Analysis Report)](./docs/templates/figure-report/)

<p>
  <img src="./docs/assets/screenshots/figure-report-1.png" width="32.5%" alt="산업 분석 리포트 슬라이드 1" />
  <img src="./docs/assets/screenshots/figure-report-4.png" width="32.5%" alt="산업 분석 리포트 슬라이드 4" />
  <img src="./docs/assets/screenshots/figure-report-8.png" width="32.5%" alt="산업 분석 리포트 슬라이드 8" />
</p>

> 색은 데이터에만 사용하고 모든 도표에 FIG 번호, 단위, 출처를 명기하는 산업 리포트입니다.

### [시장 분석 리포트 (Market Analysis Report)](./docs/templates/strata-report/)

<p>
  <img src="./docs/assets/screenshots/strata-report-1.png" width="32.5%" alt="시장 분석 리포트 슬라이드 1" />
  <img src="./docs/assets/screenshots/strata-report-5.png" width="32.5%" alt="시장 분석 리포트 슬라이드 5" />
  <img src="./docs/assets/screenshots/strata-report-8.png" width="32.5%" alt="시장 분석 리포트 슬라이드 8" />
</p>

> 얼음빛 바탕에 두께가 값에 비례하는 청회색 층을 쌓고, 결론을 실은 층 하나만 주홍으로 칠한 시장 리포트입니다.

### [AI 전환 기술 보고 (AI Transformation Tech Report)](./docs/templates/switch-grid/)

<p>
  <img src="./docs/assets/screenshots/switch-grid-1.png" width="32.5%" alt="AI 전환 기술 보고 슬라이드 1" />
  <img src="./docs/assets/screenshots/switch-grid-4.png" width="32.5%" alt="AI 전환 기술 보고 슬라이드 4" />
  <img src="./docs/assets/screenshots/switch-grid-8.png" width="32.5%" alt="AI 전환 기술 보고 슬라이드 8" />
</p>

> 돌빛 바탕의 점 격자에 켜진 접점과 직각 배선을 그려, 접점 개수로 기술 지표를 읽게 하는 보고서입니다.

### [시스템 구축 제안서 (System Proposal)](./docs/templates/metro-platform/)

<p>
  <img src="./docs/assets/screenshots/metro-platform-1.png" width="32.5%" alt="시스템 구축 제안서 슬라이드 1" />
  <img src="./docs/assets/screenshots/metro-platform-5.png" width="32.5%" alt="시스템 구축 제안서 슬라이드 5" />
  <img src="./docs/assets/screenshots/metro-platform-7.png" width="32.5%" alt="시스템 구축 제안서 슬라이드 7" />
</p>

> 따뜻한 흰 종이 위에 시스템은 역, 연동은 노선으로 그린 지하철 노선도로 구조와 전환 효과를 설명하는 B2B 제안서입니다.

### [ESG 임팩트 리포트 (ESG Impact Report)](./docs/templates/impact-blocks/)

<p>
  <img src="./docs/assets/screenshots/impact-blocks-1.png" width="32.5%" alt="ESG 임팩트 리포트 슬라이드 1" />
  <img src="./docs/assets/screenshots/impact-blocks-4.png" width="32.5%" alt="ESG 임팩트 리포트 슬라이드 4" />
  <img src="./docs/assets/screenshots/impact-blocks-8.png" width="32.5%" alt="ESG 임팩트 리포트 슬라이드 8" />
</p>

> 흰 바탕 위 단색 블록 하나하나가 데이터 단위가 되는 연차 임팩트 리포트입니다.

### [인포그래픽 인력 리포트 (Infographic Workforce Report)](./docs/templates/isotype-review/)

<p>
  <img src="./docs/assets/screenshots/isotype-review-1.png" width="32.5%" alt="인포그래픽 인력 리포트 슬라이드 1" />
  <img src="./docs/assets/screenshots/isotype-review-4.png" width="32.5%" alt="인포그래픽 인력 리포트 슬라이드 4" />
  <img src="./docs/assets/screenshots/isotype-review-8.png" width="32.5%" alt="인포그래픽 인력 리포트 슬라이드 8" />
</p>

> 신문지 회색 지면에 인물 기호로 인원을 집계하는 싱크탱크형 그래픽 리포트입니다.

### [트렌드 리포트 (Trend Report)](./docs/templates/seed-catalog/)

<p>
  <img src="./docs/assets/screenshots/seed-catalog-1.png" width="32.5%" alt="트렌드 리포트 슬라이드 1" />
  <img src="./docs/assets/screenshots/seed-catalog-4.png" width="32.5%" alt="트렌드 리포트 슬라이드 4" />
  <img src="./docs/assets/screenshots/seed-catalog-6.png" width="32.5%" alt="트렌드 리포트 슬라이드 6" />
</p>

> 트렌드 하나를 식물 한 포기로 그려 성장 단계와 근거 수를 비교하고, 어디에 투자할지 제안하는 보고서입니다.

---

## 5. 문서형 리서치와 에세이

### [흑백 리서치 리포트 (Monochrome Research Report)](./docs/templates/bw-typo/)

<p>
  <img src="./docs/assets/screenshots/bw-typo-1.png" width="32.5%" alt="흑백 리서치 리포트 슬라이드 1" />
  <img src="./docs/assets/screenshots/bw-typo-4.png" width="32.5%" alt="흑백 리서치 리포트 슬라이드 4" />
  <img src="./docs/assets/screenshots/bw-typo-12.png" width="32.5%" alt="흑백 리서치 리포트 슬라이드 12" />
</p>

> 흰 면과 먹 면이 수직 경계에서 만나고 경계를 건너는 큰 글자가 흑백으로 뒤집히는 리서치 보고서 디자인입니다.

### [리서치 에세이 (Research Essay)](./docs/templates/navy-library/)

<p>
  <img src="./docs/assets/screenshots/navy-library-1.png" width="32.5%" alt="리서치 에세이 슬라이드 1" />
  <img src="./docs/assets/screenshots/navy-library-4.png" width="32.5%" alt="리서치 에세이 슬라이드 4" />
  <img src="./docs/assets/screenshots/navy-library-8.png" width="32.5%" alt="리서치 에세이 슬라이드 8" />
</p>

> 짙은 잉크 청색 바탕에 서가의 책등 높이와 두께로 값을 보여 주는 에세이형 보고서 디자인입니다. 연구 결과, 백서, 자문 보고서에 어울립니다.

### [고객 리서치 보고 (Customer Research Report)](./docs/templates/dialogue-log/)

<p>
  <img src="./docs/assets/screenshots/dialogue-log-1.png" width="32.5%" alt="고객 리서치 보고 슬라이드 1" />
  <img src="./docs/assets/screenshots/dialogue-log-5.png" width="32.5%" alt="고객 리서치 보고 슬라이드 5" />
  <img src="./docs/assets/screenshots/dialogue-log-7.png" width="32.5%" alt="고객 리서치 보고 슬라이드 7" />
</p>

> 인터뷰에서 주고받은 말을 길이가 있는 띠로 쌓아, 고객 조사에서 찾은 원인과 실행 과제를 보여 주는 보고서입니다.

---

## 6. 조직과 사내 소통, 워크숍

### [조직 진단 보고서 (Organization Diagnosis)](./docs/templates/sand-diagram/)

<p>
  <img src="./docs/assets/screenshots/sand-diagram-1.png" width="32.5%" alt="조직 진단 보고서 슬라이드 1" />
  <img src="./docs/assets/screenshots/sand-diagram-5.png" width="32.5%" alt="조직 진단 보고서 슬라이드 5" />
  <img src="./docs/assets/screenshots/sand-diagram-8.png" width="32.5%" alt="조직 진단 보고서 슬라이드 8" />
</p>

> 샌드 바탕에 갈색 선 도식과 테라코타 교차점으로 조직의 병목을 진단하는 덱입니다.

### [전 직원 타운홀 (All-hands Town Hall)](./docs/templates/townhall-letter/)

<p>
  <img src="./docs/assets/screenshots/townhall-letter-1.png" width="32.5%" alt="전 직원 타운홀 슬라이드 1" />
  <img src="./docs/assets/screenshots/townhall-letter-6.png" width="32.5%" alt="전 직원 타운홀 슬라이드 6" />
  <img src="./docs/assets/screenshots/townhall-letter-9.png" width="32.5%" alt="전 직원 타운홀 슬라이드 9" />
</p>

> 대표가 전 직원에게 보내는 서신처럼 성과, 변화, 감사, 난제, 당부를 큰 글자로 전하는 타운홀 덱입니다.

### [사내 뉴스레터 (Company Newsletter)](./docs/templates/newsroom-brief/)

<p>
  <img src="./docs/assets/screenshots/newsroom-brief-1.png" width="32.5%" alt="사내 뉴스레터 슬라이드 1" />
  <img src="./docs/assets/screenshots/newsroom-brief-4.png" width="32.5%" alt="사내 뉴스레터 슬라이드 4" />
  <img src="./docs/assets/screenshots/newsroom-brief-8.png" width="32.5%" alt="사내 뉴스레터 슬라이드 8" />
</p>

> 신문 용지에 제호와 단 괘선, 굵은 고딕 헤드라인으로 월간 소식을 1면처럼 편집한 사내 브리핑입니다.

### [주민 설명회 자료 (Public Briefing)](./docs/templates/overlay-brief/)

<p>
  <img src="./docs/assets/screenshots/overlay-brief-1.png" width="32.5%" alt="주민 설명회 자료 슬라이드 1" />
  <img src="./docs/assets/screenshots/overlay-brief-4.png" width="32.5%" alt="주민 설명회 자료 슬라이드 4" />
  <img src="./docs/assets/screenshots/overlay-brief-8.png" width="32.5%" alt="주민 설명회 자료 슬라이드 8" />
</p>

> 현행 도면 위에 계획 레이어를 한 장씩 겹쳐 변경 지점을 제시하는 공개 브리핑입니다.

### [워크숍 결과 보고 (Workshop Readout)](./docs/templates/ticket-workshop/)

<p>
  <img src="./docs/assets/screenshots/ticket-workshop-1.png" width="32.5%" alt="워크숍 결과 보고 슬라이드 1" />
  <img src="./docs/assets/screenshots/ticket-workshop-4.png" width="32.5%" alt="워크숍 결과 보고 슬라이드 4" />
  <img src="./docs/assets/screenshots/ticket-workshop-7.png" width="32.5%" alt="워크숍 결과 보고 슬라이드 7" />
</p>

> 과제 하나를 번호표 한 장으로 표시해, 워크숍에서 확정한 과제와 중단한 과제를 개수로 보여 주는 결과 보고서입니다.

### [아이디어 워크숍 보드 (Idea Workshop Board)](./docs/templates/tray-line/)

<p>
  <img src="./docs/assets/screenshots/tray-line-1.png" width="32.5%" alt="아이디어 워크숍 보드 슬라이드 1" />
  <img src="./docs/assets/screenshots/tray-line-4.png" width="32.5%" alt="아이디어 워크숍 보드 슬라이드 4" />
  <img src="./docs/assets/screenshots/tray-line-7.png" width="32.5%" alt="아이디어 워크숍 보드 슬라이드 7" />
</p>

> 의견 하나를 컵 하나로 놓고, 많은 의견에서 시범 운영할 것을 고른 과정과 결과를 개수와 음료 높이로 보여 주는 워크숍 자료입니다.

### [업무 개선 보고 (Process Improvement Report)](./docs/templates/binder-note/)

<p>
  <img src="./docs/assets/screenshots/binder-note-1.png" width="32.5%" alt="업무 개선 보고 슬라이드 1" />
  <img src="./docs/assets/screenshots/binder-note-3.png" width="32.5%" alt="업무 개선 보고 슬라이드 3" />
  <img src="./docs/assets/screenshots/binder-note-6.png" width="32.5%" alt="업무 개선 보고 슬라이드 6" />
</p>

> 업무 시간과 서류 양을 바인더의 책등 폭과 속지 두께로 비교해, 절차 개선 결과와 확대안을 경영진에 보고하는 템플릿입니다.

---

## 7. 투자 유치와 IR 피치

### [IR 로드쇼 (IR Roadshow)](./docs/templates/roadshow-tape/)

<p>
  <img src="./docs/assets/screenshots/roadshow-tape-1.png" width="32.5%" alt="IR 로드쇼 슬라이드 1" />
  <img src="./docs/assets/screenshots/roadshow-tape-3.png" width="32.5%" alt="IR 로드쇼 슬라이드 3" />
  <img src="./docs/assets/screenshots/roadshow-tape-6.png" width="32.5%" alt="IR 로드쇼 슬라이드 6" />
</p>

> 설비 가동 기록 테이프의 눈금과 빈 구간으로 정지 시간, ARR, 회수 기간, 모집액을 읽게 하는 IR 로드쇼 덱입니다.

### [투자 유치 피치 (Investor Pitch)](./docs/templates/chapter-pitch/)

<p>
  <img src="./docs/assets/screenshots/chapter-pitch-1.png" width="32.5%" alt="투자 유치 피치 슬라이드 1" />
  <img src="./docs/assets/screenshots/chapter-pitch-4.png" width="32.5%" alt="투자 유치 피치 슬라이드 4" />
  <img src="./docs/assets/screenshots/chapter-pitch-8.png" width="32.5%" alt="투자 유치 피치 슬라이드 8" />
</p>

> 흰 바탕에 네 가지 챕터 색과 색인 탭으로 초기 투자 피치를 장별로 구분하는 덱입니다.

### [스타트업 실적 발표 (Startup Results Deck)](./docs/templates/abacus-report/)

<p>
  <img src="./docs/assets/screenshots/abacus-report-1.png" width="32.5%" alt="스타트업 실적 발표 슬라이드 1" />
  <img src="./docs/assets/screenshots/abacus-report-5.png" width="32.5%" alt="스타트업 실적 발표 슬라이드 5" />
  <img src="./docs/assets/screenshots/abacus-report-10.png" width="32.5%" alt="스타트업 실적 발표 슬라이드 10" />
</p>

> 주판의 알 하나하나로 매출과 목표를 정확히 읽게 하는, 스타트업 분기 실적과 다음 분기 계획 보고서입니다.

### [데모데이 피치 (Demo Day Pitch)](./docs/templates/climb-wall/)

<p>
  <img src="./docs/assets/screenshots/climb-wall-1.png" width="32.5%" alt="데모데이 피치 슬라이드 1" />
  <img src="./docs/assets/screenshots/climb-wall-6.png" width="32.5%" alt="데모데이 피치 슬라이드 6" />
  <img src="./docs/assets/screenshots/climb-wall-7.png" width="32.5%" alt="데모데이 피치 슬라이드 7" />
</p>

> 암벽 홀드의 높이로 성장과 경쟁력을, 벽면 넓이로 시장을, 로프 길이로 자금 계획을 보여 주는 창업팀 발표 자료입니다.

### [포스터형 피치 (Poster-style Pitch)](./docs/templates/type-block/)

<p>
  <img src="./docs/assets/screenshots/type-block-1.png" width="32.5%" alt="포스터형 피치 슬라이드 1" />
  <img src="./docs/assets/screenshots/type-block-4.png" width="32.5%" alt="포스터형 피치 슬라이드 4" />
  <img src="./docs/assets/screenshots/type-block-6.png" width="32.5%" alt="포스터형 피치 슬라이드 6" />
</p>

> 입체 활자로 문장 하나와 숫자 하나를 화면 가득 보여 주는, 비전과 사업 제안 발표용 덱입니다.

---

## 8. 키노트와 비전

### [CEO 키노트 (CEO Keynote)](./docs/templates/keynote-mono/)

<p>
  <img src="./docs/assets/screenshots/keynote-mono-1.png" width="32.5%" alt="CEO 키노트 슬라이드 1" />
  <img src="./docs/assets/screenshots/keynote-mono-4.png" width="32.5%" alt="CEO 키노트 슬라이드 4" />
  <img src="./docs/assets/screenshots/keynote-mono-8.png" width="32.5%" alt="CEO 키노트 슬라이드 8" />
</p>

> 흑백 무대를 교차하며 한 장에 한 메시지를 민트 강조색으로 비추는 CEO 키노트입니다.

### [10년 비전 발표 (10-year Vision Keynote)](./docs/templates/vista-cinema/)

<p>
  <img src="./docs/assets/screenshots/vista-cinema-1.png" width="32.5%" alt="10년 비전 발표 슬라이드 1" />
  <img src="./docs/assets/screenshots/vista-cinema-4.png" width="32.5%" alt="10년 비전 발표 슬라이드 4" />
  <img src="./docs/assets/screenshots/vista-cinema-8.png" width="32.5%" alt="10년 비전 발표 슬라이드 8" />
</p>

> 흑색 레터박스 무대에 차가운 청백색 하나로 10년 비전을 장면 단위로 구성한 키노트입니다.

---

## 9. 브랜드와 크리에이티브 제안

### [브랜드 전략 제안 (Brand Strategy Proposal)](./docs/templates/forest-green/)

<p>
  <img src="./docs/assets/screenshots/forest-green-1.png" width="32.5%" alt="브랜드 전략 제안 슬라이드 1" />
  <img src="./docs/assets/screenshots/forest-green-4.png" width="32.5%" alt="브랜드 전략 제안 슬라이드 4" />
  <img src="./docs/assets/screenshots/forest-green-8.png" width="32.5%" alt="브랜드 전략 제안 슬라이드 8" />
</p>

> 위에서 내려다본 전나무 숲과 등고선 위에 노란 우듬지 하나로 결론을 짚어 주는 디자인입니다.

### [브랜드 리뉴얼 제안 (Rebrand Proposal)](./docs/templates/black-yellow/)

<p>
  <img src="./docs/assets/screenshots/black-yellow-1.png" width="32.5%" alt="브랜드 리뉴얼 제안 슬라이드 1" />
  <img src="./docs/assets/screenshots/black-yellow-4.png" width="32.5%" alt="브랜드 리뉴얼 제안 슬라이드 4" />
  <img src="./docs/assets/screenshots/black-yellow-8.png" width="32.5%" alt="브랜드 리뉴얼 제안 슬라이드 8" />
</p>

> 먹색과 종이빛 장에 꿀빛 노랑 하나로 강조하고, 비중과 개수를 육각형 벌집 칸으로 세어 읽는 제안서입니다.

### [사업 제안서 (Business Proposal)](./docs/templates/jogakbo/)

<p>
  <img src="./docs/assets/screenshots/jogakbo-1.png" width="32.5%" alt="사업 제안서 슬라이드 1" />
  <img src="./docs/assets/screenshots/jogakbo-3.png" width="32.5%" alt="사업 제안서 슬라이드 3" />
  <img src="./docs/assets/screenshots/jogakbo-7.png" width="32.5%" alt="사업 제안서 슬라이드 7" />
</p>

> 문제의 비중, 과업 범위, 비용을 조각보의 조각 넓이로 정확히 그려 고객사와 경영진의 결정을 돕는 사업 제안서입니다.

### [크리에이티브 전략 제안 (Creative Strategy Proposal)](./docs/templates/paper-mobile/)

<p>
  <img src="./docs/assets/screenshots/paper-mobile-1.png" width="32.5%" alt="크리에이티브 전략 제안 슬라이드 1" />
  <img src="./docs/assets/screenshots/paper-mobile-7.png" width="32.5%" alt="크리에이티브 전략 제안 슬라이드 7" />
  <img src="./docs/assets/screenshots/paper-mobile-5.png" width="32.5%" alt="크리에이티브 전략 제안 슬라이드 5" />
</p>

> 종이 조각의 넓이로 금액을, 막대의 받침점으로 비중을 보여 주는 브랜드와 콘텐츠 전략 제안서입니다.

### [캠페인 결과 발표 (Campaign Results Deck)](./docs/templates/street-banner/)

<p>
  <img src="./docs/assets/screenshots/street-banner-1.png" width="32.5%" alt="캠페인 결과 발표 슬라이드 1" />
  <img src="./docs/assets/screenshots/street-banner-6.png" width="32.5%" alt="캠페인 결과 발표 슬라이드 6" />
  <img src="./docs/assets/screenshots/street-banner-5.png" width="32.5%" alt="캠페인 결과 발표 슬라이드 5" />
</p>

> 가로등 사이에 매단 천의 폭으로 채널별 도달, 예산, 전환율을 비교하고 다음 캠페인 예산을 승인받는 결과 보고서입니다.

### [제품 출시 리뷰 (Product Launch Review)](./docs/templates/olive-modern/)

<p>
  <img src="./docs/assets/screenshots/olive-modern-1.png" width="32.5%" alt="제품 출시 리뷰 슬라이드 1" />
  <img src="./docs/assets/screenshots/olive-modern-4.png" width="32.5%" alt="제품 출시 리뷰 슬라이드 4" />
  <img src="./docs/assets/screenshots/olive-modern-8.png" width="32.5%" alt="제품 출시 리뷰 슬라이드 8" />
</p>

> 밝은 올리브 바탕에 자두색 하나로 강조하고, 펼친 포장 상자의 면과 칸으로 값을 읽는 제품 출시 리뷰입니다.

### [UX 디자인 리뷰 (UX Design Review)](./docs/templates/soft-neumorph/)

<p>
  <img src="./docs/assets/screenshots/soft-neumorph-1.png" width="32.5%" alt="UX 디자인 리뷰 슬라이드 1" />
  <img src="./docs/assets/screenshots/soft-neumorph-3.png" width="32.5%" alt="UX 디자인 리뷰 슬라이드 3" />
  <img src="./docs/assets/screenshots/soft-neumorph-7.png" width="32.5%" alt="UX 디자인 리뷰 슬라이드 7" />
</p>

> 청회색 바탕에 양각과 음각 그림자로 입체감을 표현한 촉각형 디자인입니다.

---

## 10. 결산과 유통

### [월별 연간 리뷰 (Month-by-Month Annual Review)](./docs/templates/moon-almanac/)

<p>
  <img src="./docs/assets/screenshots/moon-almanac-1.png" width="32.5%" alt="월별 연간 리뷰 슬라이드 1" />
  <img src="./docs/assets/screenshots/moon-almanac-3.png" width="32.5%" alt="월별 연간 리뷰 슬라이드 3" />
  <img src="./docs/assets/screenshots/moon-almanac-5.png" width="32.5%" alt="월별 연간 리뷰 슬라이드 5" />
</p>

> 달의 밝은 면적으로 달성률을 표시해, 열두 달의 실적과 원인을 돌아보고 다음 해 계획을 정하는 연간 리뷰입니다.

### [영수증형 경영 리뷰 (Receipt-style Business Review)](./docs/templates/receipt-review/)

<p>
  <img src="./docs/assets/screenshots/receipt-review-1.png" width="32.5%" alt="영수증형 경영 리뷰 슬라이드 1" />
  <img src="./docs/assets/screenshots/receipt-review-3.png" width="32.5%" alt="영수증형 경영 리뷰 슬라이드 3" />
  <img src="./docs/assets/screenshots/receipt-review-5.png" width="32.5%" alt="영수증형 경영 리뷰 슬라이드 5" />
</p>

> 매출, 비용, 이익을 항목별 영수증으로 정리해 금액의 크기를 종이 길이로 보여 주는 경영 보고서입니다.

### [패션 리테일 리포트 (Fashion Retail Report)](./docs/templates/fabric-swatch/)

<p>
  <img src="./docs/assets/screenshots/fabric-swatch-1.png" width="32.5%" alt="패션 리테일 리포트 슬라이드 1" />
  <img src="./docs/assets/screenshots/fabric-swatch-4.png" width="32.5%" alt="패션 리테일 리포트 슬라이드 4" />
  <img src="./docs/assets/screenshots/fabric-swatch-6.png" width="32.5%" alt="패션 리테일 리포트 슬라이드 6" />
</p>

> 품목군마다 정해진 원단 무늬와 견본의 크기로 시즌 판매, 매장, 재고를 보여 주고 다음 시즌 발주를 제안하는 보고서입니다.

---

## 11. 제품과 게임

### [게임 서비스 발표 (Game Service Deck)](./docs/templates/board-game/)

<p>
  <img src="./docs/assets/screenshots/board-game-1.png" width="32.5%" alt="게임 서비스 발표 슬라이드 1" />
  <img src="./docs/assets/screenshots/board-game-3.png" width="32.5%" alt="게임 서비스 발표 슬라이드 3" />
  <img src="./docs/assets/screenshots/board-game-8.png" width="32.5%" alt="게임 서비스 발표 슬라이드 8" />
</p>

> 칸이 이어진 말판 위에서 이용자 잔존은 말의 수로, 일정은 칸 이동으로 읽게 하는 게임과 콘텐츠 서비스 성과 보고서입니다.

### [제품 카탈로그 (Product Catalog)](./docs/templates/vending-catalog/)

<p>
  <img src="./docs/assets/screenshots/vending-catalog-1.png" width="32.5%" alt="제품 카탈로그 슬라이드 1" />
  <img src="./docs/assets/screenshots/vending-catalog-6.png" width="32.5%" alt="제품 카탈로그 슬라이드 6" />
  <img src="./docs/assets/screenshots/vending-catalog-3.png" width="32.5%" alt="제품 카탈로그 슬라이드 3" />
</p>

> 자판기 진열창의 칸 위치, 선반 높이, 남은 상품 개수로 신제품 라인업과 가격, 판매 반응을 보여 주는 제품 카탈로그입니다.

---

## 업데이트 내역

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
- 차트: [Junhan2/ztd-charts](https://github.com/Junhan2/ztd-charts)(MIT 라이선스)를 사용했습니다.

## License

[MIT](./LICENSE) © 2026 AI Roasting. 자유롭게 사용, 수정, 배포할 수 있습니다.
