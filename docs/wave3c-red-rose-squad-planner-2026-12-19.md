# 2026-12-19 Wave 3C（Red Rose 预热专题 + 思考实验双队规划器）发布记录

日期：2026-12-19（Asia/Shanghai）。完成 **Wave 3 — Batch 3C** 全部内容：新增 Phase 2 **Red Rose / レッドローズ**（`2027/01/04 – 01/25`）双语抽取决策与预刷专题、在素材规划工具页集成轻量级 **Thought Experiment 双队 8 人规划器**（独立本地存储与备份、不修改既有素材表结构），并完成首页与站内交叉导流更新。

## 本轮落地内容

1. **新增 1 条来源台账（[src/data/sources.json](../src/data/sources.json)）**
   - `community-red-rose-prep-20261219`：汇总 Red Rose 实装前社区机制预览（5★ Ignis Saviour、花瓣/开花机制、全队暴伤大招、专武 *The Bloodbath Mystery*、F2P 替代、4 件套 *The Pre-Argent Light* >150% 暴伤阈值）、Cinderella / Red Rose / Bunsen（`01/25+`）抽取对比及 `Ashley / アシュリー` 与 Cinderella 便服关系澄清。

2. **新建双语专题 `red-rose-pull-guide-prep`（rev 1）**
   - [en/red-rose-pull-guide-prep.md](../src/content/guides/en/red-rose-pull-guide-prep.md) / [ja/red-rose-pull-guide-prep.md](../src/content/guides/ja/red-rose-pull-guide-prep.md)：区分官方日程与实装前社区预测，包含 80/100 抽天井继承、Cinderella vs Red Rose vs Bunsen 对比表、无猜测数值的安全预刷清单、Ashley（アシュリー）说明及双队规划工具直链。
   - 已同步注册至 [src/data/guide-artwork.ts](../src/data/guide-artwork.ts)、[src/data/social-routes.json](../src/data/social-routes.json)、[scripts/verify-build.mjs](../scripts/verify-build.mjs) 与 [scripts/verify-deployment.mjs](../scripts/verify-deployment.mjs)。

3. **新增 Thought Experiment 双队 8 人规划器（独立模块 + 单测 + 组件）**
   - 纯逻辑模块：[src/lib/squad-roster.ts](../src/lib/squad-roster.ts) — `SQUAD_KEY = 'spg:squad-roster:v1'`、`emptySquadRoster`、`findSquadDuplicate`、`validateSquadRoster` 及 3 套使用真实官方角色 ID 的起步模板（`f2p-split`、`cinderella-split`、`red-rose-split`）。
   - 单元测试：[tests/squad-roster.test.ts](../tests/squad-roster.test.ts) — 覆盖 3 套模板唯一性与有效 ID、空槽位与 JSON 往返、单队/跨队重复拦截、未知 ID / 长度错误 / schema 校验。
   - 页面组件：[src/components/SquadPlanner.astro](../src/components/SquadPlanner.astro) — 挂载于 [src/pages/[locale]/tools/material-planner.astro](../src/pages/%5Blocale%5D/tools/material-planner.astro) 的 `<Planner>` 下方；支持 EN/JA 本地共享保存、模板一键填充、重复实时回滚提示及独立 JSON 导入导出（`silver-palace-squad-roster.json`），所有元素 ID 均以 `squad-` 为前缀且采用标准 bundled `<script>`（符合 Pages CSP）。
   - 未改动 [src/lib/planner.ts](../src/lib/planner.ts) 与 [src/components/CharacterContext.astro](../src/components/CharacterContext.astro)。

4. **首页与站内交叉导流更新**
   - [src/pages/[locale]/index.astro](../src/pages/%5Blocale%5D/index.astro)：新增 `Red Rose pull guide (01/04)` 与 `2-team & material planner` 直达链接。
   - 双语交叉内链更新（`updatedAt: 2026-12-19`、`revision` 与 `sourceRevision` 同步）：
     - [gacha-currencies-banners.md](../src/content/guides/en/gacha-currencies-banners.md)（EN/JA `rev 7`）
     - [cinderella-build-guide.md](../src/content/guides/en/cinderella-build-guide.md)（EN/JA `rev 2`）
     - [best-teams-f2p-endgame.md](../src/content/guides/en/best-teams-f2p-endgame.md)（EN/JA `rev 2`）
     - [launch-tier-list-progression.md](../src/content/guides/en/launch-tier-list-progression.md)（EN/JA `rev 4`）

## 本地校验结果

- `ASTRO_TELEMETRY_DISABLED=1 npm run check`：87 个文件，0 错误、0 警告、0 提示。
- `npm test`：50 项测试全部通过（含新增 4 项 `squad-roster.test.ts`，0 失败、0 跳过）。
- `ASTRO_TELEMETRY_DISABLED=1 npm run build`：生成 **96 个 HTML 页面**，Pagefind 收录 **92 页（2 种语言、18,342 词）**，`scripts/verify-build.mjs` 全部通过。
- `node scripts/submit-indexnow.mjs --dry-run --local`：成功解析 `dist/sitemap-0.xml` 共 **92 个规范 URL**（未实际推送线上）。
- `git diff --check`：通过，退出码 `0`。
