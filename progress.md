# Progress

## 2026-12-13
- Google Docs（gdocs CLI）で企画書2本を取得し `docs/v2/` に保存。
- 修正方針 `docs/v2/修正方針.md` を作成しユーザー承認を取得。
- Google Drive（gdrive CLI）経由で `aquratum-v2-web-complete.zip` とジャケット原版 `06_Stratum02_EP_jacket_v2.jpg` を取得。
- 旧PNG 15枚（63MB）およびボイラープレートを削除し、v2画像を最適化して `src/assets/images/v2/` に配置（計1.3MB、各ファイル120KB以下）。
- データ層6ファイル・`ics.js`・共通UIコンポーネント群を作成。

## 2026-12-14
- Step 1: `src/style.css` と `src/components/DepthTelemetry.vue` の中間域コントラストを最適化。
- Step 2: `src/App.vue` と `src/router/index.js` をv2構成へ刷新（`/members*` → `/profile*` リダイレクト・旧メンバーID変換含む）。
- Step 3: `HeroSection.vue`, `MemberCard.vue`, `MemberSection.vue` を統一衣装・非対称構成へ改修。
- Step 4: 全11ビューファイル（Home / News / NewsDetail / Schedule / ScheduleDetailView / MembersView / MemberDetail / DiscographyView / GoodsView / RuleView / ContactView）を実装。
- Step 5 (ビルド): `npm run build`（1.6MB、`dist/404.html` 生成）および `npm run build:cf`（1.6MB、`404.html` 除外）がともにエラー0で完了。
- Step 5 (Browser視覚検証 1回目): `browser` サブエージェントにより PC(1440×900)・SP(390×844) の実描画検証を実施。5点の不具合（`NextLivePill` の無効opacity、SPドロワーの高さクリップ、急スクロール時の背景色transition遅延、中間幅でのDEPTHレール重なり、SPヒーローKVの左右クロップ）を検出。
- 修正＆再検証: 上記5点＋`ResizeObserver`同期を修正し、再度 `npm run build`（1.6MB）および `browser` サブエージェントで再確認。PC/SP/中間幅すべてで問題解消を確認。

### 背景モーション監査記録
- **対象要素**: `src/components/DepthTelemetry.vue`（`.stratum-bg-layer` 背景地色遷移、`--p` / `--drift` 連動の `.stratum-side-bands > .stratum-drift-shape` 2枚、および右端 `DEPTH` ゲージ）
- **発火条件**: `window` の `scroll` / `resize`、`document.body` の `ResizeObserver`、およびルート遷移
- **確認したスクロール位置**: PC 1440×900 にて HOME の 0%（`DEPTH: 000m`, `#F4F5F7`）、50%（`DEPTH: 075m`, 中間暗転 `#233040` 系）、100%（`DEPTH: 150m`, `#0F1722`）の実描画スクリーンショットで、背景色・文字色反転・外縁バンドの移動を視認確認済み。
- **本文領域保護**: PCは `.stratum-side-bands` に `mask-image` を適用して中央1040pxを透明化、SP/タブレット（1120px以下）は外縁装飾を非表示とし均一な地色推移のみとしている。
- **`prefers-reduced-motion: reduce`**: `webview_browser` が `page.emulateMedia()` 非対応のため動的エミュレートは未実施（`DepthTelemetry.vue` の `matchMedia` 判定および `style.css` の `@media (prefers-reduced-motion: reduce)` 定義はコードとDOMスタイル上で確認済み）。

## Blockers
- なし

## 2026-12-15 モーション・ローディング強化
- `IntroLoader.vue` 新設（セッション初回のみ・約2秒・クリック/Enter/Escでスキップ・reduced-motionでは非表示）。5層の地層帯＋水位線が DEPTH 150m→000m を上昇、000m到達で帯が左右交互に抜けてヒーローへ受け渡す。
- `HeroSection.vue`：KVを5水平スライス化。入場時は左右交互から揃い、スクロールで層ごとに横ずれ＋パララックス。`StrataWordmark.vue`（ロゴの上下層を CSS 変数で動かせるSVG）で組み上がり演出。
- `TrackTicker.vue`：収録曲名のスクロール連動横流れ帯（自動再生なし）。
- `v-reveal` ディレクティブ（fade / mask / image / line）を全ページに適用。clip-path系は親要素を監視し、高速スクロールで飛ばした要素はスクロール時に表示済みにする。
- `MemberCard.vue`：ホバー/フォーカスでライブ写真が下から立ち上がる。
- `FooterSection.vue`：最下端に近づくほど上下層が揃う大ロゴ。`GlobalHeader.vue`：深度プログレス線・ナビ下線アニメ。
- ページ遷移（out-in、0.28s退場）。scrollBehavior を退場後に実行。

### 背景モーション監査記録（追記）
- 既存 `DepthTelemetry.vue` の地色推移は変更なし。追加の連動演出：ヒーロースライス（scrollY / hero高さ）、曲名帯（帯の画面内通過率）、フッターロゴ（文書末尾までの残距離）、ヘッダー深度線（`--p`）。
- 確認位置：PC 1440×900 / SP 390×844 で 0%・中盤・100% を実描画で確認。reduced-motion はコード上で全演出を静止（ブラウザでのメディアエミュレートは未実施）。

## 2026-12-15 受賞水準ループ（R1〜R8）
- 別エージェント採点：R1 6.4 → R4 7.6 → R6 8.1 → R8 平均8.6／加重8.55で合格（全項目8以上）。
- 主な追加：FV左の断面図帯（5段沈降色・深度ラベル・リンク）、MEMBERSを「1人＝1層」化（担当色の面・本人NOTE一文・ホバーで担当色の水位→ライブ写真）、NEWSを深度年表化（ARCHIVE DEPTH・日数比例の行間）、SPメニュー先頭にNEXT LIVE、和文の文節改行・palt。
- reduced-motion 時も地色は light / deep の2段で切替（遷移アニメなし）。
- 未実測：SP Slow 4G の Lighthouse、reduced-motion 実描画、モーション録画（DevToolsで要確認）。PC devでは CLS 0 / LCP 1.37s。
