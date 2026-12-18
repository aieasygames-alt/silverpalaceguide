# 2026-12-18 Wave 2 开服首周高意图内容扩展与旧文翻新记录

日期：2026-12-18（Asia/Shanghai）。围绕《Silver Palace / 白銀の城》开服第 1–2 周玩家高频需求（日课/周课与双体力管理、12/21 周一首次周重置、免费 5★ Cynthia II 配装、全城 25+ 街区金庫密码、限时奇事件《死者蘇生の謎》3 结局全解），完成 2 组新建双语专题、5 组既有专题扩充/翻新及首页/事件入口导流更新。

## 本轮落地内容

1. **新增 4 条来源台账（[src/data/sources.json](../src/data/sources.json)）**
   - `community-daily-stamina-20261218`：记录双体力机制（Vitality 上限 240 / Free Time 上限 300）、日常 *City Roaming / 街角の残響*（100pt 领晶体＋1,500 名声）、周常重置（周一 04:00 サーバー時間）、*Case Review* 周本高 **Crisis Level** 后领取策略、*Hilbert’s Hotel* 周常肉鸽及 *City Property*（12 小时收菜、Felix 20 万首套房产、Trust Lv.5 执事）。
   - `community-lockboxes-20261218`：记录 Silvernia 全城街区 Challenger's Lockbox（约 31 处）暗証番号索引及前导零/开锁前置说明。
   - `community-cynthia-build-20261218`：记录免费 5★ **Cynthia II / シンシア2世**（Alba / 純化，Witness / 戦場支援）核心循环、免费专武 *The Daydream Mystery*、4 件套 *Born With a Silver Spoon*、*The Metamorphosis*、チャージ効率优先词条与配队。
   - `community-resurrection-mystery-20261218`：记录限时奇事件 **The Resurrection Mystery / 死者蘇生の謎**（`2026/12/14 – 2027/01/24`，主线第 1 章第 2 幕解锁）3 结局名称、捜査ボード正解、4★ 守护者モーティヴ奖励及「再推理」无痛重玩机制。

2. **新建 2 组双语专题与工程注册**
   - **日課・週課・双体力・名声・房产执事**：[en/daily-weekly-routine-stamina.md](../src/content/guides/en/daily-weekly-routine-stamina.md) / [ja/daily-weekly-routine-stamina.md](../src/content/guides/ja/daily-weekly-routine-stamina.md)（rev 1）。
   - **免费 5★ Cynthia II 配装与配队**：[en/cynthia-ii-build-guide.md](../src/content/guides/en/cynthia-ii-build-guide.md) / [ja/cynthia-ii-build-guide.md](../src/content/guides/ja/cynthia-ii-build-guide.md)（rev 1）。
   - 已同步注册至 [src/data/guide-artwork.ts](../src/data/guide-artwork.ts)、[src/data/social-routes.json](../src/data/social-routes.json)、[scripts/verify-build.mjs](../scripts/verify-build.mjs) 与 [scripts/verify-deployment.mjs](../scripts/verify-deployment.mjs)。

3. **扩充街区解谜与限时奇事件（EN / JA，保留既有 H2 与锚点）**
   - **全城 25+ 金库密码防剧透索引（rev 2）**：[en/puzzles-lockbox-codes.md](../src/content/guides/en/puzzles-lockbox-codes.md) / [ja/puzzles-lockbox-codes.md](../src/content/guides/ja/puzzles-lockbox-codes.md) — 保留 Corner Clinic（`0322`）逐步解析，新增按街区分组折叠的 25+ 金库暗証番号（South/North Church Quarter、Central Toroid、Bridgehead、Finance Quarter、UMI Branch、Meadow、Sentinel、Boutique、First Crown、Felix、Riverside）。
   - **《死者蘇生の謎》3 结局防剧透全解（rev 3）**：[en/curious-deductions.md](../src/content/guides/en/curious-deductions.md) / [ja/curious-deductions.md](../src/content/guides/ja/curious-deductions.md) — 从开服前测试说明升级为正式版限时活动指南，提供两层 `<details>` 折叠提示（全 3 结局分支条件 + 真结局捜査ボード完整答案 + 4★ モーティヴ奖励说明）。

4. **3 组开服前旧文转实装态 & 入口导流更新**
   - **装备系统（rev 2）**：[en/equipment-system.md](../src/content/guides/en/equipment-system.md) / [ja/equipment-system.md](../src/content/guides/ja/equipment-system.md) — 转为正式服 4 层装备实战参考（Motive、4-pc Implements、Hilbert's Hotel Epiphanies、非叠加 Catalyst）。
   - **新手入门总览（EN/JA rev 7）**：[en/beginner-guide.md](../src/content/guides/en/beginner-guide.md) / [ja/beginner-guide.md](../src/content/guides/ja/beginner-guide.md) — 替换 11/29・12/06 开服前过时表述，接入 186 抽、7 码、日课、Cynthia II 及金库/推理专题。
   - **Ver.1.0 活动与商店指南（rev 2）**：[en/version-1-events-packs.md](../src/content/guides/en/version-1-events-packs.md) / [ja/version-1-events-packs.md](../src/content/guides/ja/version-1-events-packs.md) — 转为已上线口径，纳入 1,100 万下载邮件、《死者蘇生の謎》及 Twitch Drops 总览。
   - **入口页面导流**：[src/pages/[locale]/index.astro](../src/pages/%5Blocale%5D/index.astro) 补入日课/双体力、Cynthia II 与全城金库直链；[src/pages/[locale]/cases/index.astro](../src/pages/%5Blocale%5D/cases/index.astro) 顶部入口升级为 25+ 金库密码与《死者蘇生の謎》3 结局指南。

## 本地校验结果

- `ASTRO_TELEMETRY_DISABLED=1 npm run check`：84 个文件，0 错误、0 警告、0 提示。
- `npm test`：46 项测试全部通过（0 失败、0 跳过）。
- `ASTRO_TELEMETRY_DISABLED=1 npm run build`：生成 **86 个 HTML 页面**，Pagefind 收录 **82 页（2 种语言、16,518 词）**，`scripts/verify-build.mjs` 全部通过。
- `node scripts/submit-indexnow.mjs --dry-run --local`：正常解析 `dist/sitemap-0.xml` 共 **82 个 URL**（含 `daily-weekly-routine-stamina` 与 `cynthia-ii-build-guide`）。
- `git diff --check`：退出码 `0`。
