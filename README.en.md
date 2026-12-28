# Slide · Chart Library

<p align="center">
  <b>English</b> ·
  <a href="./README.md">한국어</a> ·
  <a href="./README.ja.md">日本語</a>
</p>

<p align="center">
  <a href="https://slide.airoasting.com/">
    <img src="./docs/assets/og-image.png" alt="Slide and Chart Library 100: 50 slide templates and 50 charts for AI-made presentations" width="100%" />
  </a>
</p>

Gallery: [50 slide templates](https://slide.airoasting.com/) · [50 charts](https://slide.airoasting.com/charts/)

Slide · Chart Library is a set of 50 slide designs and 50 charts that help you make consulting-grade presentations with AI, without a designer. It covers strategy reports, board papers, quarterly results, project status, market research, fundraising and proposals. Pick a style, tell the AI what you want to say, and it builds a new deck in that design.

## Before you start: language

The site, the sample slides and the prompts are written in Korean. The buttons you need are "프롬프트 복사" (Copy prompt) and "프롬프트 보기" (View prompt). The prompts follow the language you write in, so describe your topic in English and the slides or chart will come out in English. If any Korean remains, add this line.

> Write every word on the slides in English, and use English number and currency formats.

We made test decks in English with six of the 50 slide templates and seven of the 50 charts. English text runs longer than Korean, and some first drafts had overlapping or wrapped lines. Keep headlines to about 60 characters and labels to two or three words, and check every slide before you present.

## How to use it

1. Pick a style on the [site](https://slide.airoasting.com/) or in the list below. Each card shows where the template fits and where it does not.
2. Press "프롬프트 복사", paste the prompt into Claude, ChatGPT or Codex, then add your topic, your audience and your numbers. If the prompt is too long to paste, download it as an .md file from "프롬프트 보기" and attach it.
3. Open the HTML file you receive in a browser. Press `F` for full screen and use the arrow keys to move. If the AI answers with code only, paste all of it into a text editor and save it with a name ending in `.html`. For a PDF, print from Chrome and choose "Save as PDF". If you need PowerPoint, ask the AI for a PowerPoint file.

You can also try it without cloning anything: [open a sample consulting deck](https://slide.airoasting.com/templates/consulting-deck/template.html) or [download its full prompt](https://slide.airoasting.com/templates/consulting-deck/prompt-bundle.md) and attach it to your AI with your own topic.

An example request:

> Make a board presentation on our 2026 business strategy. We plan to grow revenue from $120 million to $150 million, and we need approval for an $8 million investment.

### With a coding agent

Claude Code, Codex and similar tools can read the repository directly.

```
Clone https://github.com/airoasting/slide and follow AGENTS.md.
Use the [template name] template to make a presentation about [topic].
Write every word on the slides in English.
```

The agent copies a template and fills it with your material instead of designing every page from scratch. You can name a template or ask for three cover options. The source is open to explore: [template catalog](./docs/index.json), [chart catalog](./docs/charts/index.json), [agent instructions](./AGENTS.md) and [content rules](./references/content-rules.md).

### Install as an agent skill (optional)

The open-source [skills CLI](https://github.com/vercel-labs/skills) can install the library in your current project. This command was tested with Codex; it copies the skill, instructions, templates and chart catalog into the project rather than installing globally.

```sh
npx skills add airoasting/slide --skill slide-library -a codex -p --copy
```

For other supported agents, use the appropriate agent option (such as `-a claude-code` for Claude Code). The full repository is roughly 150 MB; use the no-install route above if you just need one deck or chart. To opt out of the CLI's anonymous installation telemetry, add `--no-telemetry`.

## Reuse the design of a deck you already have

The `slide-library` skill reads a PDF or PowerPoint file and writes down its colors, type, layout and copy rules, so that an AI can make new slides in the same design. The skill is written in Korean. See [`SKILL.md`](./SKILL.md).

```
@my-file.pdf Analyze this design so I can make new slides with it.
```

## 50 charts

The [chart page](https://slide.airoasting.com/charts/) has 50 charts for business reports, drawn with fictional data. Copy the prompt of the chart you like, paste it into your AI, and add your own data at the end. The chart code and design were made in this repository, with no external chart library.

### Distribution and trend (15)

<table>
  <tr>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#histogram"><img src="./docs/assets/charts/histogram.webp" alt="Histogram" width="100%" /><br />Histogram</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#butterfly-bar"><img src="./docs/assets/charts/butterfly-bar.webp" alt="Butterfly bar" width="100%" /><br />Butterfly bar</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#box"><img src="./docs/assets/charts/box.webp" alt="Box plot" width="100%" /><br />Box plot</a></td>
  </tr>
  <tr>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#beeswarm"><img src="./docs/assets/charts/beeswarm.webp" alt="Beeswarm" width="100%" /><br />Beeswarm</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#ridgeline"><img src="./docs/assets/charts/ridgeline.webp" alt="Ridgeline" width="100%" /><br />Ridgeline</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#line"><img src="./docs/assets/charts/line.webp" alt="Line" width="100%" /><br />Line</a></td>
  </tr>
  <tr>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#area"><img src="./docs/assets/charts/area.webp" alt="Area" width="100%" /><br />Area</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#sparkline"><img src="./docs/assets/charts/sparkline.webp" alt="Sparkline" width="100%" /><br />Sparkline</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#scenario-fan"><img src="./docs/assets/charts/scenario-fan.webp" alt="Scenario fan" width="100%" /><br />Scenario fan</a></td>
  </tr>
  <tr>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#gantt-timeline"><img src="./docs/assets/charts/gantt-timeline.webp" alt="Gantt" width="100%" /><br />Gantt</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#timeline"><img src="./docs/assets/charts/timeline.webp" alt="Timeline" width="100%" /><br />Timeline</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#cohort"><img src="./docs/assets/charts/cohort.webp" alt="Cohort" width="100%" /><br />Cohort</a></td>
  </tr>
  <tr>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#calendar"><img src="./docs/assets/charts/calendar.webp" alt="Calendar heatmap" width="100%" /><br />Calendar heatmap</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#bump"><img src="./docs/assets/charts/bump.webp" alt="Bump" width="100%" /><br />Bump</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#stream"><img src="./docs/assets/charts/stream.webp" alt="Streamgraph" width="100%" /><br />Streamgraph</a></td>
  </tr>
</table>

### KPI (4)

<table>
  <tr>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#spark-table"><img src="./docs/assets/charts/spark-table.webp" alt="Metric table" width="100%" /><br />Metric table</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#bullet"><img src="./docs/assets/charts/bullet.webp" alt="Bullet" width="100%" /><br />Bullet</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#gauge"><img src="./docs/assets/charts/gauge.webp" alt="Gauge" width="100%" /><br />Gauge</a></td>
  </tr>
  <tr>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#break-even"><img src="./docs/assets/charts/break-even.webp" alt="Break-even" width="100%" /><br />Break-even</a></td>
  </tr>
</table>

### Comparison and share (15)

<table>
  <tr>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#bar"><img src="./docs/assets/charts/bar.webp" alt="Bar" width="100%" /><br />Bar</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#grouped-bar"><img src="./docs/assets/charts/grouped-bar.webp" alt="Grouped bar" width="100%" /><br />Grouped bar</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#stacked-bar"><img src="./docs/assets/charts/stacked-bar.webp" alt="Stacked bar" width="100%" /><br />Stacked bar</a></td>
  </tr>
  <tr>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#waterfall"><img src="./docs/assets/charts/waterfall.webp" alt="Waterfall" width="100%" /><br />Waterfall</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#tornado"><img src="./docs/assets/charts/tornado.webp" alt="Tornado (sensitivity)" width="100%" /><br />Tornado (sensitivity)</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#pareto"><img src="./docs/assets/charts/pareto.webp" alt="Pareto" width="100%" /><br />Pareto</a></td>
  </tr>
  <tr>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#lollipop"><img src="./docs/assets/charts/lollipop.webp" alt="Lollipop" width="100%" /><br />Lollipop</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#dumbbell"><img src="./docs/assets/charts/dumbbell.webp" alt="Dumbbell" width="100%" /><br />Dumbbell</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#slope"><img src="./docs/assets/charts/slope.webp" alt="Slope" width="100%" /><br />Slope</a></td>
  </tr>
  <tr>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#radar"><img src="./docs/assets/charts/radar.webp" alt="Radar" width="100%" /><br />Radar</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#pie"><img src="./docs/assets/charts/pie.webp" alt="Pie" width="100%" /><br />Pie</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#donut"><img src="./docs/assets/charts/donut.webp" alt="Donut" width="100%" /><br />Donut</a></td>
  </tr>
  <tr>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#segmented"><img src="./docs/assets/charts/segmented.webp" alt="Segmented bar" width="100%" /><br />Segmented bar</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#waffle"><img src="./docs/assets/charts/waffle.webp" alt="Waffle" width="100%" /><br />Waffle</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#marimekko"><img src="./docs/assets/charts/marimekko.webp" alt="Marimekko" width="100%" /><br />Marimekko</a></td>
  </tr>
</table>

### Relationship and flow (9)

<table>
  <tr>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#scatter"><img src="./docs/assets/charts/scatter.webp" alt="Scatter" width="100%" /><br />Scatter</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#bubble"><img src="./docs/assets/charts/bubble.webp" alt="Bubble" width="100%" /><br />Bubble</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#heatmap"><img src="./docs/assets/charts/heatmap.webp" alt="Heatmap" width="100%" /><br />Heatmap</a></td>
  </tr>
  <tr>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#network"><img src="./docs/assets/charts/network.webp" alt="Network" width="100%" /><br />Network</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#parallel"><img src="./docs/assets/charts/parallel.webp" alt="Parallel coordinates" width="100%" /><br />Parallel coordinates</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#risk-matrix"><img src="./docs/assets/charts/risk-matrix.webp" alt="Risk matrix" width="100%" /><br />Risk matrix</a></td>
  </tr>
  <tr>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#funnel"><img src="./docs/assets/charts/funnel.webp" alt="Funnel" width="100%" /><br />Funnel</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#sankey"><img src="./docs/assets/charts/sankey.webp" alt="Sankey" width="100%" /><br />Sankey</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#chord"><img src="./docs/assets/charts/chord.webp" alt="Chord" width="100%" /><br />Chord</a></td>
  </tr>
</table>

### Hierarchy (3)

<table>
  <tr>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#treemap"><img src="./docs/assets/charts/treemap.webp" alt="Treemap" width="100%" /><br />Treemap</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#tree"><img src="./docs/assets/charts/tree.webp" alt="Tree" width="100%" /><br />Tree</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#sunburst"><img src="./docs/assets/charts/sunburst.webp" alt="Sunburst" width="100%" /><br />Sunburst</a></td>
  </tr>
</table>

### Map (4)

<table>
  <tr>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#choropleth"><img src="./docs/assets/charts/choropleth.webp" alt="Choropleth" width="100%" /><br />Choropleth</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#symbol-map"><img src="./docs/assets/charts/symbol-map.webp" alt="Symbol map" width="100%" /><br />Symbol map</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#tile-map"><img src="./docs/assets/charts/tile-map.webp" alt="Tile grid map" width="100%" /><br />Tile grid map</a></td>
  </tr>
  <tr>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#flow-map"><img src="./docs/assets/charts/flow-map.webp" alt="Flow map" width="100%" /><br />Flow map</a></td>
  </tr>
</table>

## 50 templates

The templates are sorted into ten groups by use. Three slides from each template are shown in the [Korean README](./README.md).

### 1. Strategy and management (6)

<p>
  <a href="./docs/templates/consulting-deck/"><img src="./docs/assets/screenshots/consulting-deck-1.png" width="32.5%" alt="Strategy Consulting Report" /></a>
  <a href="./docs/templates/strategy-atlas/"><img src="./docs/assets/screenshots/strategy-atlas-1.png" width="32.5%" alt="Mid-Term Strategy" /></a>
  <a href="./docs/templates/scenario-fork/"><img src="./docs/assets/screenshots/scenario-fork-1.png" width="32.5%" alt="Scenario Comparison" /></a>
</p>

| Template | Korean name on the site | Use it for |
|---|---|---|
| [Strategy Consulting Report](./docs/templates/consulting-deck/) | 전략 컨설팅 보고서 | Asking for approval of a large investment, with conclusion headlines and familiar charts |
| [Mid-Term Strategy](./docs/templates/strategy-atlas/) | 중장기 사업 전략 보고 | Setting investment and revenue targets for each business |
| [Scenario Comparison](./docs/templates/scenario-fork/) | 사업계획 시나리오 비교 | Changing price, headcount and investment assumptions live in a meeting |
| [Investment Approval](./docs/templates/navy-gold/) | 이사회 투자 승인안 | Showing the board the amount, the profit and the payback point |
| [Root Cause Brief](./docs/templates/marker-brief/) | 원인 분석 브리핑 | Explaining why a metric moved and requesting budget |
| [Executive Action Plan](./docs/templates/bulletin-navy/) | 결재용 추진계획 보고서 | Annual action plans that go through a chain of approval |

### 2. Board and risk (3)

<p>
  <a href="./docs/templates/horizon-board/"><img src="./docs/assets/screenshots/horizon-board-1.png" width="32.5%" alt="Board Resolution" /></a>
  <a href="./docs/templates/board-preread/"><img src="./docs/assets/screenshots/board-preread-1.png" width="32.5%" alt="Board Pre-Read" /></a>
  <a href="./docs/templates/risk-mono/"><img src="./docs/assets/screenshots/risk-mono-1.png" width="32.5%" alt="Risk and Incident Report" /></a>
</p>

| Template | Korean name on the site | Use it for |
|---|---|---|
| [Board Resolution](./docs/templates/horizon-board/) | 이사회 의결 문서 | Reporting strategy and capital allocation, then voting item by item |
| [Board Pre-Read](./docs/templates/board-preread/) | 이사회 투자 승인 사전 자료 | Pre-reading that sets out five criteria, evidence and questions to ask |
| [Risk and Incident Report](./docs/templates/risk-mono/) | 리스크와 사고 보고 | Remaining headroom, how an incident happened and how to prevent it |

### 3. Results and closing (8)

<p>
  <a href="./docs/templates/quarter-trace/"><img src="./docs/assets/screenshots/quarter-trace-1.png" width="32.5%" alt="Quarterly Performance" /></a>
  <a href="./docs/templates/commercial-review/"><img src="./docs/assets/screenshots/commercial-review-1.png" width="32.5%" alt="Quarterly Sales Review" /></a>
  <a href="./docs/templates/abacus-report/"><img src="./docs/assets/screenshots/abacus-report-1.png" width="32.5%" alt="Quarterly Board Results" /></a>
</p>

| Template | Korean name on the site | Use it for |
|---|---|---|
| [Quarterly Performance](./docs/templates/quarter-trace/) | 분기 실적 보고 | Comparing quarterly results with targets |
| [Quarterly Sales Review](./docs/templates/commercial-review/) | 분기 영업 리뷰 | Quarterly orders and next-quarter outlook, with a decision to approve |
| [Quarterly Board Results](./docs/templates/abacus-report/) | 분기 실적 이사회 보고 | Quarterly results and next-quarter spending in one board report |
| [Annual Strategy](./docs/templates/calm-classic/) | 연간 전략과 투자 승인 | From annual results to investment payback in one approval |
| [Annual P&L Review](./docs/templates/receipt-review/) | 연간 손익 리뷰 | Explaining line by line why profit fell or rose |
| [Annual Sales Review](./docs/templates/moon-almanac/) | 연간 매출 결산과 다음 해 계획 | How far the year fell short of target, why, and the plan for next year |
| [Season Sales and Orders](./docs/templates/fabric-swatch/) | 시즌 판매 결산과 발주안 | Season sales and stock by item, and the next order budget |
| [Fund Report](./docs/templates/infra-ledger/) | 펀드 운용 보고서 | Reporting returns and vacancy by asset to fund investors |

### 4. Projects and process improvement (5)

<p>
  <a href="./docs/templates/pmo-status/"><img src="./docs/assets/screenshots/pmo-status-1.png" width="32.5%" alt="Project Status Report" /></a>
  <a href="./docs/templates/binder-note/"><img src="./docs/assets/screenshots/binder-note-1.png" width="32.5%" alt="Process Improvement" /></a>
  <a href="./docs/templates/metro-platform/"><img src="./docs/assets/screenshots/metro-platform-1.png" width="32.5%" alt="System Integration Proposal" /></a>
</p>

| Template | Korean name on the site | Use it for |
|---|---|---|
| [Project Status Report](./docs/templates/pmo-status/) | 프로젝트 현황과 지연 보고 | Slack and delay by task, and the decisions you need |
| [Process Improvement](./docs/templates/binder-note/) | 업무 개선 결과와 확대 승인 보고 | Time and steps saved in a pilot, and the cost of rolling it out |
| [System Integration Proposal](./docs/templates/metro-platform/) | 시스템 통합 전환 제안 | How systems connect, what migration costs and what it returns |
| [Executive Workshop](./docs/templates/ticket-workshop/) | 임원 워크숍 결정 사항 보고 | Open and finished tasks from a workshop, with owners and due dates |
| [Employee Pilot Report](./docs/templates/tray-line/) | 직원 의견과 시범 운영 보고 | Collecting staff ideas, testing them and asking to expand |

### 5. Market and data reports (5)

<p>
  <a href="./docs/templates/figure-report/"><img src="./docs/assets/screenshots/figure-report-1.png" width="32.5%" alt="Industry Analysis Report" /></a>
  <a href="./docs/templates/strata-report/"><img src="./docs/assets/screenshots/strata-report-1.png" width="32.5%" alt="Market Size Report" /></a>
  <a href="./docs/templates/seed-catalog/"><img src="./docs/assets/screenshots/seed-catalog-1.png" width="32.5%" alt="Venture Portfolio" /></a>
</p>

| Template | Korean name on the site | Use it for |
|---|---|---|
| [Industry Analysis Report](./docs/templates/figure-report/) | 산업 분석 리포트 | Market size, growth, price and outlook |
| [Market Size Report](./docs/templates/strata-report/) | 시장 규모와 전망 리포트 | What made a market grow, and by how much |
| [Venture Portfolio](./docs/templates/seed-catalog/) | 신사업 투자 배정 제안 | Comparing new ventures and deciding how much each one gets |
| [Key Metrics Report](./docs/templates/switch-grid/) | 핵심 지표와 투자 요청 보고 | Judging whether key metrics met their targets, then requesting budget |
| [ESG Performance Report](./docs/templates/impact-blocks/) | ESG 성과 보고서 | ESG and community results against targets |

### 6. Research and training (3)

<p>
  <a href="./docs/templates/bw-typo/"><img src="./docs/assets/screenshots/bw-typo-1.png" width="32.5%" alt="User Research Report" /></a>
  <a href="./docs/templates/dialogue-log/"><img src="./docs/assets/screenshots/dialogue-log-1.png" width="32.5%" alt="Churn Interview Report" /></a>
  <a href="./docs/templates/navy-library/"><img src="./docs/assets/screenshots/navy-library-1.png" width="32.5%" alt="Report Writing Course" /></a>
</p>

| Template | Korean name on the site | Use it for |
|---|---|---|
| [User Research Report](./docs/templates/bw-typo/) | 사용자 조사 보고서 | From user research findings to approval of improvements |
| [Churn Interview Report](./docs/templates/dialogue-log/) | 고객 해지 원인 조사 보고 | Causes found in interviews and surveys, and the budget to fix them |
| [Report Writing Course](./docs/templates/navy-library/) | 사내 보고서 작성 교육 | Teaching new hires and team leads step by step |

### 7. People and communication (6)

<p>
  <a href="./docs/templates/townhall-letter/"><img src="./docs/assets/screenshots/townhall-letter-1.png" width="32.5%" alt="Town Hall Letter" /></a>
  <a href="./docs/templates/newsroom-brief/"><img src="./docs/assets/screenshots/newsroom-brief-1.png" width="32.5%" alt="Company News" /></a>
  <a href="./docs/templates/sand-diagram/"><img src="./docs/assets/screenshots/sand-diagram-1.png" width="32.5%" alt="Organization Diagnosis" /></a>
</p>

| Template | Korean name on the site | Use it for |
|---|---|---|
| [Town Hall Letter](./docs/templates/townhall-letter/) | 전 직원 타운홀 편지 | Half-year results, hard news and a request to all staff |
| [Company News](./docs/templates/newsroom-brief/) | 사내 소식과 전 직원 안내 | Company news and dates for all staff |
| [Organization Diagnosis](./docs/templates/sand-diagram/) | 조직 진단 보고서 | Finding where work waits in an organization or process |
| [Workforce Plan](./docs/templates/isotype-review/) | 인력 계획과 퇴직 공백 보고 | Retirements, hires, remaining gaps and what to do about them |
| [Recruiting Session](./docs/templates/type-block/) | 채용 설명회 포스터 | A day at work, pay and the application schedule for job seekers |
| [Public Briefing](./docs/templates/overlay-brief/) | 주민 설명회 자료 | Explaining to residents what changes, both benefits and harm |

### 8. Fundraising (3)

<p>
  <a href="./docs/templates/roadshow-tape/"><img src="./docs/assets/screenshots/roadshow-tape-1.png" width="32.5%" alt="IR Roadshow" /></a>
  <a href="./docs/templates/chapter-pitch/"><img src="./docs/assets/screenshots/chapter-pitch-1.png" width="32.5%" alt="Fundraising Pitch" /></a>
  <a href="./docs/templates/climb-wall/"><img src="./docs/assets/screenshots/climb-wall-1.png" width="32.5%" alt="Demo Day Pitch" /></a>
</p>

| Template | Korean name on the site | Use it for |
|---|---|---|
| [IR Roadshow](./docs/templates/roadshow-tape/) | 투자 유치 설명회 발표 | Revenue growth, payback period and the amount still open |
| [Fundraising Pitch](./docs/templates/chapter-pitch/) | 투자 유치 피치 | How much you raise, where it goes and how investors exit |
| [Demo Day Pitch](./docs/templates/climb-wall/) | 신규 서비스 투자 유치 발표 | A short pitch on problem, traction, market and ask |

### 9. Keynote and vision (2)

<p>
  <a href="./docs/templates/keynote-mono/"><img src="./docs/assets/screenshots/keynote-mono-1.png" width="32.5%" alt="Product Launch Keynote" /></a>
  <a href="./docs/templates/vista-cinema/"><img src="./docs/assets/screenshots/vista-cinema-1.png" width="32.5%" alt="Ten Year Vision" /></a>
</p>

| Template | Korean name on the site | Use it for |
|---|---|---|
| [Product Launch Keynote](./docs/templates/keynote-mono/) | 신제품 출시 키노트 | Showing on stage how a new product changes the customer’s time |
| [Ten Year Vision](./docs/templates/vista-cinema/) | 10년 비전과 공동투자 제안 | Presenting a ten-year vision and looking for co-investors |

### 10. Proposals and marketing (9)

<p>
  <a href="./docs/templates/jogakbo/"><img src="./docs/assets/screenshots/jogakbo-1.png" width="32.5%" alt="Scope and Cost Proposal" /></a>
  <a href="./docs/templates/forest-green/"><img src="./docs/assets/screenshots/forest-green-1.png" width="32.5%" alt="Ad Budget Shift" /></a>
  <a href="./docs/templates/black-yellow/"><img src="./docs/assets/screenshots/black-yellow-1.png" width="32.5%" alt="Brand Renewal Proposal" /></a>
</p>

| Template | Korean name on the site | Use it for |
|---|---|---|
| [Scope and Cost Proposal](./docs/templates/jogakbo/) | 사업 범위와 비용 제안 | Problem size, scope of work and cost for a client or leadership |
| [Ad Budget Shift](./docs/templates/forest-green/) | 광고 예산 전환 제안 | Where to move ad budget, the profit and the condition for stopping |
| [Brand Renewal Proposal](./docs/templates/black-yellow/) | 브랜드 리뉴얼 제안 | Problem, staffing and cost of a brand renewal |
| [Marketing Budget Balance](./docs/templates/paper-mobile/) | 마케팅 예산 재배분 제안 | Moving a fixed budget between channels |
| [90-Day Launch Review](./docs/templates/olive-modern/) | 신제품 90일 보고 | The first 90 days of a product, and a request for more stores |
| [Campaign Results](./docs/templates/street-banner/) | 캠페인 결과와 예산 재배분 | Campaign results by channel, and the next budget |
| [Launch and Order Plan](./docs/templates/vending-catalog/) | 신제품 출시와 발주 제안 | Price, test sales and a purchase order request |
| [Interface Redesign Review](./docs/templates/soft-neumorph/) | 화면 개편 리뷰 | Comparing an app screen before and after a redesign |
| [Launch to Live Service](./docs/templates/board-game/) | 출시 성과와 운영 전환 보고 | Retention and revenue after launch, and the operating budget |

## Open source that inspired us

- Templates: [zarazhangrui/beautiful-html-templates](https://github.com/zarazhangrui/beautiful-html-templates)
- Charts: [Junhan2/ztd-charts](https://github.com/Junhan2/ztd-charts)

The change log is in the [Korean README](./README.md#업데이트-내역).

If the library helps you make a deck, a GitHub star is a welcome way to support it.

## License

[MIT](./LICENSE) © 2026 AI Roasting. You may use, change and distribute it freely.
