# スライド・チャートライブラリ (Slide · Chart Library)

<p align="center">
  <a href="./README.md">English</a> ·
  <a href="./README.ko.md">한국어</a> ·
  <b>日本語</b>
</p>

<p align="center">
  <a href="https://slide.airoasting.com/">
    <img src="./docs/assets/og-image-en.png" alt="スライド・チャートライブラリ100。AIで作る発表資料のためのテンプレート50種とチャート50種" width="100%" />
  </a>
</p>

ギャラリー: [スライド50種](https://slide.airoasting.com/) · [チャート50種](https://slide.airoasting.com/charts/)

スライド・チャートライブラリは、コンサルティング会社水準の発表資料を、デザイナーなしでAIと作るためのデザイン集です。スライドのテンプレート50種とチャート50種があり、戦略報告、取締役会、四半期業績、プロジェクトの現況、市場調査、資金調達、提案書まで扱います。スタイルを選んで内容を伝えると、AIがそのデザインで新しいスライドを作ります。

## はじめに: 言語について

サイト、見本のスライド、プロンプトは韓国語で書かれています。使うボタンは「프롬프트 복사」(プロンプトをコピー)と「프롬프트 보기」(プロンプトを見る)の二つです。プロンプトは入力した言語に合わせて作るため、テーマや内容を日本語で書けば、スライドもグラフも日本語で仕上がります。韓国語が残ったときは、次の一文を加えてください。

> スライドの文章はすべて日本語で書き、書体は Noto Sans JP を使ってください。

書体は Noto Sans JP に切り替わります。日本語では、スライド50種のうち6種、グラフ50種のうち7種で試作しました。最初の仕上がりで文字が重なったり切れたりしたものもあるため、見出しと項目名は短くし、発表の前にすべてのスライドを確認してください。日本語の表現は母語話者による確認を受けていません。

## 使い方

1. [サイト](https://slide.airoasting.com/)か下の一覧でスタイルを選びます。カードを押すと、向いている場面と向いていない場面が表示されます。
2. 「프롬프트 복사」を押し、Claude、ChatGPT、Codexに貼り付けてから、テーマ、聞き手、入れたい数字を続けて書きます。長すぎて貼り付けられないときは、「프롬프트 보기」から .md ファイルを受け取って添付してください。
3. 受け取ったHTMLファイルをブラウザで開きます。`F` で全画面にし、矢印キーで進みます。答えがコードだけのときは、全文をメモ帳に貼り付け、名前の末尾を `.html` にして保存してください。PDFはChromeの印刷画面で「PDFに保存」を選びます。PowerPointが必要なときは、AIにPowerPointファイルを頼んでください。

依頼の例です。

> 2026年の事業戦略を取締役会に報告するスライドを作ってください。売上を120億円から150億円に伸ばす計画で、8億円の投資の承認が必要です。

### コーディングエージェントを使う場合

Claude CodeやCodexのようにリポジトリを直接読めるツールには、次のように頼めます。

```
https://github.com/airoasting/slide をクローンし、AGENTS.md に従って
[テンプレート名] のテンプレートで [テーマ] の発表スライドを作ってください。
スライドの文章はすべて日本語で書いてください。
```

## 手元の資料のデザインを再利用する

`slide-library` スキルは、PDFやPowerPointの色、書体、配置、文章の規則を分析し、同じデザインで新しいスライドを作るための設計書にまとめます。スキルの説明は韓国語です。詳しくは [`SKILL.md`](./SKILL.md) をご覧ください。

```
@ファイル名.pdf このデザインでスライドを作れるように分析してください
```

## テンプレート50種

用途ごとに十の分類に分けました。各テンプレートのスライド3枚は[韓国語版のREADME](./README.ko.md)で見られます。

### 1. 戦略と経営報告 (6)

<p>
  <a href="./docs/templates/consulting-deck/"><img src="./docs/assets/screenshots/consulting-deck-1.png" width="32.5%" alt="戦略コンサルティング報告書" /></a>
  <a href="./docs/templates/strategy-atlas/"><img src="./docs/assets/screenshots/strategy-atlas-1.png" width="32.5%" alt="中長期事業戦略の報告" /></a>
  <a href="./docs/templates/scenario-fork/"><img src="./docs/assets/screenshots/scenario-fork-1.png" width="32.5%" alt="事業計画シナリオの比較" /></a>
</p>

| テンプレート | サイトでの韓国語名 | 使う場面 |
|---|---|---|
| [戦略コンサルティング報告書](./docs/templates/consulting-deck/) | 전략 컨설팅 보고서 | 大型投資の承認を得る。結論の見出しとなじみのあるグラフで示す |
| [中長期事業戦略の報告](./docs/templates/strategy-atlas/) | 중장기 사업 전략 보고 | 事業ごとの投資額と売上目標を決める |
| [事業計画シナリオの比較](./docs/templates/scenario-fork/) | 사업계획 시나리오 비교 | 価格、人員、投資の前提を会議中に変えながら案を選ぶ |
| [取締役会 投資承認案](./docs/templates/navy-gold/) | 이사회 투자 승인안 | 投資額、利益、回収時期を取締役会に示す |
| [原因分析ブリーフィング](./docs/templates/marker-brief/) | 원인 분석 브리핑 | 指標が動いた原因を明らかにし、予算を求める |
| [決裁用の推進計画書](./docs/templates/bulletin-navy/) | 결재용 추진계획 보고서 | 決裁を経る年間推進計画 |

### 2. 取締役会とリスク (3)

<p>
  <a href="./docs/templates/horizon-board/"><img src="./docs/assets/screenshots/horizon-board-1.png" width="32.5%" alt="取締役会 決議資料" /></a>
  <a href="./docs/templates/board-preread/"><img src="./docs/assets/screenshots/board-preread-1.png" width="32.5%" alt="取締役会 事前資料" /></a>
  <a href="./docs/templates/risk-mono/"><img src="./docs/assets/screenshots/risk-mono-1.png" width="32.5%" alt="リスクと事故の報告" /></a>
</p>

| テンプレート | サイトでの韓国語名 | 使う場面 |
|---|---|---|
| [取締役会 決議資料](./docs/templates/horizon-board/) | 이사회 의결 문서 | 中長期戦略と資本配分を報告し、議案ごとに決議を得る |
| [取締役会 事前資料](./docs/templates/board-preread/) | 이사회 투자 승인 사전 자료 | 五つの判断基準と根拠、確認すべき点を事前に共有する |
| [リスクと事故の報告](./docs/templates/risk-mono/) | 리스크와 사고 보고 | 限度までの余裕、事故の経緯、再発防止策を報告する |

### 3. 業績と決算 (8)

<p>
  <a href="./docs/templates/quarter-trace/"><img src="./docs/assets/screenshots/quarter-trace-1.png" width="32.5%" alt="四半期業績の報告" /></a>
  <a href="./docs/templates/commercial-review/"><img src="./docs/assets/screenshots/commercial-review-1.png" width="32.5%" alt="四半期営業レビュー" /></a>
  <a href="./docs/templates/abacus-report/"><img src="./docs/assets/screenshots/abacus-report-1.png" width="32.5%" alt="四半期業績の取締役会報告" /></a>
</p>

| テンプレート | サイトでの韓国語名 | 使う場面 |
|---|---|---|
| [四半期業績の報告](./docs/templates/quarter-trace/) | 분기 실적 보고 | 四半期の実績を目標と比べる |
| [四半期営業レビュー](./docs/templates/commercial-review/) | 분기 영업 리뷰 | 四半期の受注と次の四半期の見通しを報告し、承認を得る |
| [四半期業績の取締役会報告](./docs/templates/abacus-report/) | 분기 실적 이사회 보고 | 四半期の業績と次の四半期の費用承認を一度に扱う |
| [年間戦略と投資承認](./docs/templates/calm-classic/) | 연간 전략과 투자 승인 | 年間実績から投資回収までまとめて承認を得る |
| [年間損益レビュー](./docs/templates/receipt-review/) | 연간 손익 리뷰 | 利益の増減を項目ごとに説明し、改善案の承認を得る |
| [年間売上の決算と翌年計画](./docs/templates/moon-almanac/) | 연간 매출 결산과 다음 해 계획 | 目標との差とその原因、翌年の計画を報告する |
| [シーズン販売の決算と発注案](./docs/templates/fabric-swatch/) | 시즌 판매 결산과 발주안 | 品目別の販売と在庫を確かめ、次の発注予算の承認を得る |
| [ファンド運用報告書](./docs/templates/infra-ledger/) | 펀드 운용 보고서 | 資産ごとの収益と空室を出資者に報告する |

### 4. プロジェクトと業務改善 (5)

<p>
  <a href="./docs/templates/pmo-status/"><img src="./docs/assets/screenshots/pmo-status-1.png" width="32.5%" alt="プロジェクトの現況と遅延の報告" /></a>
  <a href="./docs/templates/binder-note/"><img src="./docs/assets/screenshots/binder-note-1.png" width="32.5%" alt="業務改善の結果と拡大の承認" /></a>
  <a href="./docs/templates/metro-platform/"><img src="./docs/assets/screenshots/metro-platform-1.png" width="32.5%" alt="システム統合の移行提案" /></a>
</p>

| テンプレート | サイトでの韓国語名 | 使う場面 |
|---|---|---|
| [プロジェクトの現況と遅延の報告](./docs/templates/pmo-status/) | 프로젝트 현황과 지연 보고 | 作業ごとの余裕と遅延を示し、必要な決定を求める |
| [業務改善の結果と拡大の承認](./docs/templates/binder-note/) | 업무 개선 결과와 확대 승인 보고 | 試行で減らした時間と工程を報告し、拡大費用の承認を得る |
| [システム統合の移行提案](./docs/templates/metro-platform/) | 시스템 통합 전환 제안 | システムのつながり、移行費用、効果を経営陣に提案する |
| [役員ワークショップの決定事項](./docs/templates/ticket-workshop/) | 임원 워크숍 결정 사항 보고 | 残った課題と終えた課題、担当者と期限を報告する |
| [社員の意見と試行の報告](./docs/templates/tray-line/) | 직원 의견과 시범 운영 보고 | 社員の意見を集めて試行し、拡大の承認を得る |

### 5. 市場とデータのレポート (5)

<p>
  <a href="./docs/templates/figure-report/"><img src="./docs/assets/screenshots/figure-report-1.png" width="32.5%" alt="産業分析レポート" /></a>
  <a href="./docs/templates/strata-report/"><img src="./docs/assets/screenshots/strata-report-1.png" width="32.5%" alt="市場規模と見通しのレポート" /></a>
  <a href="./docs/templates/seed-catalog/"><img src="./docs/assets/screenshots/seed-catalog-1.png" width="32.5%" alt="新規事業の投資配分案" /></a>
</p>

| テンプレート | サイトでの韓国語名 | 使う場面 |
|---|---|---|
| [産業分析レポート](./docs/templates/figure-report/) | 산업 분석 리포트 | 市場規模、成長、価格、見通しを比べる |
| [市場規模と見通しのレポート](./docs/templates/strata-report/) | 시장 규모와 전망 리포트 | 市場が何によってどれだけ大きくなったかを報告する |
| [新規事業の投資配分案](./docs/templates/seed-catalog/) | 신사업 투자 배정 제안 | 新規事業の候補を比べ、配分額の承認を得る |
| [重要指標と投資要請の報告](./docs/templates/switch-grid/) | 핵심 지표와 투자 요청 보고 | 重要指標が目標に届いたかを判定し、予算を求める |
| [ESG成果報告書](./docs/templates/impact-blocks/) | ESG 성과 보고서 | ESGと社会貢献の成果を目標と比べる |

### 6. 調査と研修 (3)

<p>
  <a href="./docs/templates/bw-typo/"><img src="./docs/assets/screenshots/bw-typo-1.png" width="32.5%" alt="ユーザー調査報告書" /></a>
  <a href="./docs/templates/dialogue-log/"><img src="./docs/assets/screenshots/dialogue-log-1.png" width="32.5%" alt="顧客の解約原因の調査報告" /></a>
  <a href="./docs/templates/navy-library/"><img src="./docs/assets/screenshots/navy-library-1.png" width="32.5%" alt="社内 報告書作成の研修" /></a>
</p>

| テンプレート | サイトでの韓国語名 | 使う場面 |
|---|---|---|
| [ユーザー調査報告書](./docs/templates/bw-typo/) | 사용자 조사 보고서 | 調査結果を示し、改善案の承認につなげる |
| [顧客の解約原因の調査報告](./docs/templates/dialogue-log/) | 고객 해지 원인 조사 보고 | インタビューとアンケートで分かった原因を報告し、改善予算を求める |
| [社内 報告書作成の研修](./docs/templates/navy-library/) | 사내 보고서 작성 교육 | 新入社員とチーム長に仕事の進め方を段階ごとに教える |

### 7. 組織と社内外の伝達 (6)

<p>
  <a href="./docs/templates/townhall-letter/"><img src="./docs/assets/screenshots/townhall-letter-1.png" width="32.5%" alt="全社員向けタウンホールの手紙" /></a>
  <a href="./docs/templates/newsroom-brief/"><img src="./docs/assets/screenshots/newsroom-brief-1.png" width="32.5%" alt="社内ニュースと全社員への案内" /></a>
  <a href="./docs/templates/sand-diagram/"><img src="./docs/assets/screenshots/sand-diagram-1.png" width="32.5%" alt="組織診断報告書" /></a>
</p>

| テンプレート | サイトでの韓国語名 | 使う場面 |
|---|---|---|
| [全社員向けタウンホールの手紙](./docs/templates/townhall-letter/) | 전 직원 타운홀 편지 | 半期の結果、厳しい知らせ、お願いを全社員に伝える |
| [社内ニュースと全社員への案内](./docs/templates/newsroom-brief/) | 사내 소식과 전 직원 안내 | 会社のニュースと日程を全社員に知らせる |
| [組織診断報告書](./docs/templates/sand-diagram/) | 조직 진단 보고서 | 組織や業務のどこで待ち時間がたまるかを診断する |
| [人員計画と退職による欠員の報告](./docs/templates/isotype-review/) | 인력 계획과 퇴직 공백 보고 | 退職、採用、残る欠員を示し、対策を求める |
| [採用説明会のポスター](./docs/templates/type-block/) | 채용 설명회 포스터 | 求職者に一日の仕事、報酬、応募日程を伝える |
| [住民説明会の資料](./docs/templates/overlay-brief/) | 주민 설명회 자료 | 住民に変わる点を説明し、良い変化と影響をともに示す |

### 8. 資金調達 (3)

<p>
  <a href="./docs/templates/roadshow-tape/"><img src="./docs/assets/screenshots/roadshow-tape-1.png" width="32.5%" alt="投資家向け説明会の発表" /></a>
  <a href="./docs/templates/chapter-pitch/"><img src="./docs/assets/screenshots/chapter-pitch-1.png" width="32.5%" alt="資金調達ピッチ" /></a>
  <a href="./docs/templates/climb-wall/"><img src="./docs/assets/screenshots/climb-wall-1.png" width="32.5%" alt="新サービスの資金調達発表" /></a>
</p>

| テンプレート | サイトでの韓国語名 | 使う場面 |
|---|---|---|
| [投資家向け説明会の発表](./docs/templates/roadshow-tape/) | 투자 유치 설명회 발표 | 売上の成長、回収期間、残りの募集額を説明する |
| [資金調達ピッチ](./docs/templates/chapter-pitch/) | 투자 유치 피치 | 調達額、使い道、回収条件を投資家に説明する |
| [新サービスの資金調達発表](./docs/templates/climb-wall/) | 신규 서비스 투자 유치 발표 | 課題、成果、市場、希望額を短く発表する |

### 9. 基調講演とビジョン (2)

<p>
  <a href="./docs/templates/keynote-mono/"><img src="./docs/assets/screenshots/keynote-mono-1.png" width="32.5%" alt="新製品発売の基調講演" /></a>
  <a href="./docs/templates/vista-cinema/"><img src="./docs/assets/screenshots/vista-cinema-1.png" width="32.5%" alt="10年ビジョンと共同投資の提案" /></a>
</p>

| テンプレート | サイトでの韓国語名 | 使う場面 |
|---|---|---|
| [新製品発売の基調講演](./docs/templates/keynote-mono/) | 신제품 출시 키노트 | 新製品が顧客の時間をどう変えるかを舞台で発表する |
| [10年ビジョンと共同投資の提案](./docs/templates/vista-cinema/) | 10년 비전과 공동투자 제안 | 10年のビジョンを発表し、共に投資する相手を募る |

### 10. 提案とマーケティング (9)

<p>
  <a href="./docs/templates/jogakbo/"><img src="./docs/assets/screenshots/jogakbo-1.png" width="32.5%" alt="事業範囲と費用の提案" /></a>
  <a href="./docs/templates/forest-green/"><img src="./docs/assets/screenshots/forest-green-1.png" width="32.5%" alt="広告予算の移行提案" /></a>
  <a href="./docs/templates/black-yellow/"><img src="./docs/assets/screenshots/black-yellow-1.png" width="32.5%" alt="ブランドリニューアルの提案" /></a>
</p>

| テンプレート | サイトでの韓国語名 | 使う場面 |
|---|---|---|
| [事業範囲と費用の提案](./docs/templates/jogakbo/) | 사업 범위와 비용 제안 | 課題の大きさ、業務範囲、費用を提案し、決定を得る |
| [広告予算の移行提案](./docs/templates/forest-green/) | 광고 예산 전환 제안 | 広告予算の移し先、利益、中止の条件を示す |
| [ブランドリニューアルの提案](./docs/templates/black-yellow/) | 브랜드 리뉴얼 제안 | ブランド刷新の課題、人員、費用を示す |
| [マーケティング予算の再配分案](./docs/templates/paper-mobile/) | 마케팅 예산 재배분 제안 | 決まった予算をどこへ移すか承認を得る |
| [新製品の90日報告](./docs/templates/olive-modern/) | 신제품 90일 보고 | 発売後90日の実績を確かめ、販売先拡大の承認を求める |
| [キャンペーン結果と予算の再配分](./docs/templates/street-banner/) | 캠페인 결과와 예산 재배분 | 成果をチャネル別に比べ、次の予算の承認を得る |
| [新製品の発売と発注の提案](./docs/templates/vending-catalog/) | 신제품 출시와 발주 제안 | 価格と試験販売の結果を示し、発注を求める |
| [画面改善のレビュー](./docs/templates/soft-neumorph/) | 화면 개편 리뷰 | アプリ画面の変更前と変更後を比べる |
| [発売後の成果と運営移行の報告](./docs/templates/board-game/) | 출시 성과와 운영 전환 보고 | 発売後に残った利用者と売上を報告し、運営予算の承認を得る |

## チャート50種

[チャートのページ](https://slide.airoasting.com/charts/)に、経営報告で使うチャート50種を架空のデータで描いて集めました。気に入ったチャートのプロンプトをコピーしてAIに貼り付け、最後に自分のデータを加えてください。チャートのコードとデザインはこのリポジトリで作ったもので、外部のチャートライブラリは使っていません。

### 分布と推移 (15)

<table>
  <tr>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#histogram"><img src="./docs/assets/charts/histogram.webp" alt="ヒストグラム" width="100%" /><br />ヒストグラム</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#butterfly-bar"><img src="./docs/assets/charts/butterfly-bar.webp" alt="バタフライ棒グラフ" width="100%" /><br />バタフライ棒グラフ</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#box"><img src="./docs/assets/charts/box.webp" alt="箱ひげ図" width="100%" /><br />箱ひげ図</a></td>
  </tr>
  <tr>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#beeswarm"><img src="./docs/assets/charts/beeswarm.webp" alt="ビースウォーム" width="100%" /><br />ビースウォーム</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#ridgeline"><img src="./docs/assets/charts/ridgeline.webp" alt="リッジライン" width="100%" /><br />リッジライン</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#line"><img src="./docs/assets/charts/line.webp" alt="折れ線グラフ" width="100%" /><br />折れ線グラフ</a></td>
  </tr>
  <tr>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#area"><img src="./docs/assets/charts/area.webp" alt="面グラフ" width="100%" /><br />面グラフ</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#sparkline"><img src="./docs/assets/charts/sparkline.webp" alt="スパークライン" width="100%" /><br />スパークライン</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#scenario-fan"><img src="./docs/assets/charts/scenario-fan.webp" alt="シナリオ予測図" width="100%" /><br />シナリオ予測図</a></td>
  </tr>
  <tr>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#gantt-timeline"><img src="./docs/assets/charts/gantt-timeline.webp" alt="ガントチャート" width="100%" /><br />ガントチャート</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#timeline"><img src="./docs/assets/charts/timeline.webp" alt="タイムライン" width="100%" /><br />タイムライン</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#cohort"><img src="./docs/assets/charts/cohort.webp" alt="コホート図" width="100%" /><br />コホート図</a></td>
  </tr>
  <tr>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#calendar"><img src="./docs/assets/charts/calendar.webp" alt="カレンダーヒートマップ" width="100%" /><br />カレンダーヒートマップ</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#bump"><img src="./docs/assets/charts/bump.webp" alt="バンプチャート" width="100%" /><br />バンプチャート</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#stream"><img src="./docs/assets/charts/stream.webp" alt="ストリームグラフ" width="100%" /><br />ストリームグラフ</a></td>
  </tr>
</table>

### KPI (4)

<table>
  <tr>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#spark-table"><img src="./docs/assets/charts/spark-table.webp" alt="指標表" width="100%" /><br />指標表</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#bullet"><img src="./docs/assets/charts/bullet.webp" alt="ブレットチャート" width="100%" /><br />ブレットチャート</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#gauge"><img src="./docs/assets/charts/gauge.webp" alt="ゲージ" width="100%" /><br />ゲージ</a></td>
  </tr>
  <tr>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#break-even"><img src="./docs/assets/charts/break-even.webp" alt="損益分岐図" width="100%" /><br />損益分岐図</a></td>
  </tr>
</table>

### 比較と構成比 (15)

<table>
  <tr>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#bar"><img src="./docs/assets/charts/bar.webp" alt="棒グラフ" width="100%" /><br />棒グラフ</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#grouped-bar"><img src="./docs/assets/charts/grouped-bar.webp" alt="集合棒グラフ" width="100%" /><br />集合棒グラフ</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#stacked-bar"><img src="./docs/assets/charts/stacked-bar.webp" alt="積み上げ棒グラフ" width="100%" /><br />積み上げ棒グラフ</a></td>
  </tr>
  <tr>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#waterfall"><img src="./docs/assets/charts/waterfall.webp" alt="ウォーターフォール図" width="100%" /><br />ウォーターフォール図</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#tornado"><img src="./docs/assets/charts/tornado.webp" alt="感度分析図" width="100%" /><br />感度分析図</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#pareto"><img src="./docs/assets/charts/pareto.webp" alt="パレート図" width="100%" /><br />パレート図</a></td>
  </tr>
  <tr>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#lollipop"><img src="./docs/assets/charts/lollipop.webp" alt="ロリポップチャート" width="100%" /><br />ロリポップチャート</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#dumbbell"><img src="./docs/assets/charts/dumbbell.webp" alt="ダンベルチャート" width="100%" /><br />ダンベルチャート</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#slope"><img src="./docs/assets/charts/slope.webp" alt="スロープチャート" width="100%" /><br />スロープチャート</a></td>
  </tr>
  <tr>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#radar"><img src="./docs/assets/charts/radar.webp" alt="レーダーチャート" width="100%" /><br />レーダーチャート</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#pie"><img src="./docs/assets/charts/pie.webp" alt="円グラフ" width="100%" /><br />円グラフ</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#donut"><img src="./docs/assets/charts/donut.webp" alt="ドーナツグラフ" width="100%" /><br />ドーナツグラフ</a></td>
  </tr>
  <tr>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#segmented"><img src="./docs/assets/charts/segmented.webp" alt="構成比バー" width="100%" /><br />構成比バー</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#waffle"><img src="./docs/assets/charts/waffle.webp" alt="ワッフルチャート" width="100%" /><br />ワッフルチャート</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#marimekko"><img src="./docs/assets/charts/marimekko.webp" alt="マリメッコチャート" width="100%" /><br />マリメッコチャート</a></td>
  </tr>
</table>

### 関係と流れ (9)

<table>
  <tr>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#scatter"><img src="./docs/assets/charts/scatter.webp" alt="散布図" width="100%" /><br />散布図</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#bubble"><img src="./docs/assets/charts/bubble.webp" alt="バブルチャート" width="100%" /><br />バブルチャート</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#heatmap"><img src="./docs/assets/charts/heatmap.webp" alt="ヒートマップ" width="100%" /><br />ヒートマップ</a></td>
  </tr>
  <tr>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#network"><img src="./docs/assets/charts/network.webp" alt="ネットワーク図" width="100%" /><br />ネットワーク図</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#parallel"><img src="./docs/assets/charts/parallel.webp" alt="平行座標" width="100%" /><br />平行座標</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#risk-matrix"><img src="./docs/assets/charts/risk-matrix.webp" alt="リスクマップ" width="100%" /><br />リスクマップ</a></td>
  </tr>
  <tr>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#funnel"><img src="./docs/assets/charts/funnel.webp" alt="ファネルチャート" width="100%" /><br />ファネルチャート</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#sankey"><img src="./docs/assets/charts/sankey.webp" alt="サンキー図" width="100%" /><br />サンキー図</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#chord"><img src="./docs/assets/charts/chord.webp" alt="コード図" width="100%" /><br />コード図</a></td>
  </tr>
</table>

### 階層 (3)

<table>
  <tr>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#treemap"><img src="./docs/assets/charts/treemap.webp" alt="ツリーマップ" width="100%" /><br />ツリーマップ</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#tree"><img src="./docs/assets/charts/tree.webp" alt="ツリー図" width="100%" /><br />ツリー図</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#sunburst"><img src="./docs/assets/charts/sunburst.webp" alt="サンバースト図" width="100%" /><br />サンバースト図</a></td>
  </tr>
</table>

### 地図 (4)

<table>
  <tr>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#choropleth"><img src="./docs/assets/charts/choropleth.webp" alt="階級区分図" width="100%" /><br />階級区分図</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#symbol-map"><img src="./docs/assets/charts/symbol-map.webp" alt="記号地図" width="100%" /><br />記号地図</a></td>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#tile-map"><img src="./docs/assets/charts/tile-map.webp" alt="タイル格子地図" width="100%" /><br />タイル格子地図</a></td>
  </tr>
  <tr>
    <td width="33%" align="center"><a href="https://slide.airoasting.com/charts/#flow-map"><img src="./docs/assets/charts/flow-map.webp" alt="流線図" width="100%" /><br />流線図</a></td>
  </tr>
</table>

## 参考にしたオープンソース

次の二つから着想を得ました。

- テンプレート: [zarazhangrui/beautiful-html-templates](https://github.com/zarazhangrui/beautiful-html-templates)
- チャート: [Junhan2/ztd-charts](https://github.com/Junhan2/ztd-charts)

更新履歴は[韓国語版のREADME](./README.ko.md#업데이트-내역)にあります。

## ライセンス

[MIT](./LICENSE) © 2026 AI Roasting。自由に使用、変更、配布できます。
