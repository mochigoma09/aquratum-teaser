# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

架空の5人組アイドル「aquratum」の公式サイト（v2）。Vue 3 + Vite 7 + Vue Router 4 + Tailwind 3 の静的SPA。仕様の正本は `docs/v2/v2設計書.md`（補助: `総合企画書v2.md` / `修正方針.md`）。

## コマンド
- `npm run dev` / `npm run build`（base `/aquratum/`、`dist/404.html` 同梱）/ `npm run build:cf`（base `/`、`public/_redirects` 使用）
- テスト・Lint は無い。確認は `npm run build` と実ブラウザ描画（`.claude/launch.json` の dev = port 5179）。

## 構成の要点
- コンテンツは全て `src/data/*.js`。ビューはここを読むだけで、文言・日程・メンバー情報はデータ側で直す。
- 「深度」演出: `DepthTelemetry.vue` がスクロール進捗から `--p` / `--drift` / `--bg-current` と `html[data-depth-phase]` を更新し、全セクションがこれを参照する。背景色に `transition` を付けない（文字色反転とズレる）。
- 入場演出は `v-reveal`（`src/directives/reveal.js`、fade/mask/image/line/strata）。初回ローダーは `index.html` の head スクリプト＋`IntroLoader.vue`、`sessionStorage['aqr-intro-seen']` で1セッション1回。
- ロゴは `src/assets/images/logo/`（Driveの `aquratum_logo_04_deep_echo_transparent.png` を層ごとに切り出したアルファWebP）を CSS mask で着色して使う（`BrandLogo.vue` / `EchoLogo.vue`）。色は `var(--logo)`。設計書 §3.2 の旧ロゴ記述は無効。
- 全モーションは `prefers-reduced-motion` で静止させる。時間で自動再生する動きは5秒以内。

## 禁止・注意
- Tailwind の標準外 opacity（`/88` 等）はビルドで無視される。`/80`・`/95` 等の有効値を使う。
- メンバーの「昭島の時間帯メモ（NOTE）」と曲名ティッカーはユーザー判断で廃止済み。設計書に記述が残っていても復活させない。
- メンバー・写真は架空。実在人物・実在団体の情報を足さない。
