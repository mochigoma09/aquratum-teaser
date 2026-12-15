# aquratum official website (v2)

東京・多摩（昭島〜立川エリア）を拠点に活動する5人組オルタナティブ／エレクトロニカ系アイドルグループ「**aquratum**（アクラタム）」の公式サイト（v2リニューアル版）です。

- **運営表記**: STRATUM WORKS LLC.（合同会社ストラタムワークス）
- **自主レーベル**: DEEPWATER TAPES
- **ホスティング前提**: 完全0円静的配信（Apache サブディレクトリ `/aquratum/` および Cloudflare Pages / GitHub Pages ルート配信の両対応）

## 技術スタック

- **Framework**: Vue 3 (`<script setup>`)
- **Build Tool**: Vite 7
- **Routing**: Vue Router 4（HTML5 History API / 旧 `/members*` URLからのリダイレクト互換あり）
- **Styling**: Tailwind CSS 3 ＋ CSSカスタムプロパティによるスクロール連動深度トランジション
- **Fonts**: Inter / Noto Sans JP / IBM Plex Mono

## ページ・コンポーネント構成

```text
src/
├── assets/images/v2/        # WebP最適化済みビジュアル（計1.3MB・全16点+ジャケット）
├── components/
│   ├── AboutProjectModal.vue # フッター格納のシミュレーション企画注記モーダル
│   ├── BrandLogo.vue         # 小文字「aquratum」地層シフトSVGロゴ
│   ├── DepthTelemetry.vue    # 背景色遷移（#F4F5F7→#0F1722）＆右端1px深度計（000m〜150m）
│   ├── FlyerPreviewModal.vue # SCHEDULEから開くCSS Grid縦長フライヤー＆タイムテーブル
│   ├── FooterSection.vue     # 共通フッター
│   ├── GlobalHeader.vue      # 8項目ナビゲーション＆SP全画面ドロワー
│   ├── HeroSection.vue       # 5人集合KV（拝島水道橋）＋3行公式プロフィール
│   ├── MemberCard.vue        # 縦3:4カード（ホバー時くすみカラーシアー背景）
│   ├── MemberSection.vue     # HOME用非対称5名グリッド
│   └── NextLivePill.vue      # 下部固定フロストバー（直近ライブ詳細・住所コピー・.ics保存）
├── data/                     # members.js / schedule.js / news.js / discography.js / goods.js / rule.js
├── utils/ics.js              # ブラウザ側 .ics カレンダーファイル動的生成
└── views/                    # Home / News(+Detail) / Schedule(+Detail) / Profile(+Detail) / Discography / Goods / Rule / Contact
```

## セットアップとビルド

```bash
npm install
npm run dev
```

### ビルド先によるベースパス切替

- **既存 Apache サブディレクトリ（`/aquratum/`）向け（`dist/404.html` 同梱）**:
  ```bash
  npm run build
  ```
- **Cloudflare Pages ルート（`/`）向け（`public/_redirects` 使用・`404.html` 非出力）**:
  ```bash
  npm run build:cf
  ```

### 画像の再最適化（WebP変換）

`scripts/optimize-images.mjs` を用いて、ソース画像フォルダからリサイズ＆WebP化（Hero KV 1920px以下 / メンバー 1000px以下）を実行できます。

```bash
node scripts/optimize-images.mjs /path/to/v2_確定マスター
```
