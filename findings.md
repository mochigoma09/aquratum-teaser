# Findings

## 既存実装からの変更点
- 旧ティーザー構成（深層地下水・アキシマクジラ・泡パーティクル・原色メンカラ・長文バイオ・63MB生PNG）を全廃。
- Vue 3 + Vite 7 + Vue Router 4 + Tailwind CSS 3 を活かし、`VITE_BASE` と `VITE_SKIP_404` により既存Apacheサブディレクトリ（`/aquratum/`）と Cloudflare Pages（`/`）を両立。

## v2最終アーキテクチャ決定事項
- **正本準拠**: `docs/v2/v2設計書.md` を正本とし、ディスコグラフィは `AQR-001`〜`AQR-003` の3作品、レーベルは `DEEPWATER TAPES`、運営は `STRATUM WORKS LLC.`、公式開始日は `2025.04.19 立川BABEL` で統一。
- **ルート＆リダイレクト**: HOME / NEWS(+Detail) / SCHEDULE(+Detail) / PROFILE(+Detail) / DISCOGRAPHY / GOODS / RULE / CONTACT の8セクション構成。旧 `/members` および `/members/:id`（`kujira`→`nagi`, `fuji`→`fumi`, `layer`→`rei` 含む）は `?from=` クエリを引き継いで `/profile*` へリダイレクト。
- **Tailwind CSS v3 落とし穴（検証で発見・解消）**: `/88` や `/78` のような標準外opacityスケールはビルド時に無視され透過になるため、`/95`・`/80` 等の有効値へ修正。
- **backdrop-filter 包含ブロック問題（検証で発見・解消）**: `GlobalHeader` の `backdrop-blur-md` 内に `fixed` ドロワーを置くと高さがヘッダー枠にクリップされるため、`<Teleport to="body">` へ分離。
- **スクロール連動背景色と文字色同期（検証で発見・解消）**: `.stratum-bg-layer` の `background-color` に `transition` を付けるとスクロール連続更新時に色遷移が遅れ、`data-depth-phase` による文字色反転とズレるため `transition` を撤去し即時同期化＋`ResizeObserver` 追加。
- **アセット容量**: 最適化済みWebP（`src/assets/images/v2/`）1.3MB、本番 `dist/` 合計 1.6MB（目標3MB以内を達成）。
