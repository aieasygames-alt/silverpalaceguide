# 2026-12-26 Wave 4（12/19 双 5★ 自选 + 12/24 Ver.1.0.1.21 时效同步 + 3 组双语新专题）发布记录

日期：2026-12-26（Asia/Shanghai）。围绕《Silver Palace / 白銀の城》开服第 13 天重大节点（12/19《工作室信笺》免费双 5★ 自选 / 66 抽软保底 / 30 抽补偿、12/21 `SILVERPALACE1214` 过期、`SHIBUYA` 兑换码、12/24 `Ver.1.0.1.21` 平安夜更新），完成 **Batch 4A** 全站时效纠偏与 **Batch 4B** 3 组双语新专题建设。

## 本轮落地内容

1. **新增 4 条来源台账（[src/data/sources.json](../src/data/sources.json)）**
   - `official-studio-letter-20261219`：记录 12/19《工作室信笺》（`Ver.1.0.1.16`）免费双 5★ 自选（*Assistant Résumé Folder* + *Mysteries of the Unwitting*）、修复 90/70 异常保底恢复 100/80 基准（继承不变）＋补偿 30 抽（精/解/推各 10）、官方首次明示 **66 抽软保底（Soft Pity）**。
   - `official-patch-10121-20261224`：记录 12/24 `Ver.1.0.1.21` 维护更新、100 晶体补偿邮件（至 `2027/01/22`）、角色/搭档/坐骑界面加载提速、Cynthia II / Firtho / Alf / Rex / Cordelia / Captain Kaboom / Gucia 战斗与机制修复、AMD 与 PS5 修复。
   - `community-codes-shibuya-20261226`：确认 `SILVERPALACE1214` 已于 `2026/12/21 23:59 UTC+8`（`12/22 00:59 JST`）过期，新增追踪码 `SHIBUYA`。
   - `community-selectors-epiphany-nightmares-20261226`：汇总双 5★ 自选推荐与 BP 武器、全角色 Epiphany / 啓示の金の鍵、集団悪夢 6 街区位置、支线「人狼モドキの伝説」、危机等级屋顶镜子突破试验及 v1.1 Bunsen（5★ Gravitas Guardian）前瞻。

2. **Batch 4A：全站时效同步与过期码清理（EN / JA）**
   - **兑换码（rev 7）**：[en/redeem-codes.md](../src/content/guides/en/redeem-codes.md) / [ja/redeem-codes.md](../src/content/guides/ja/redeem-codes.md) — `SILVERPALACE1214` 移入「已过期码」表，新增 `SHIBUYA`（有效追踪 7 码），补充 PS5/iOS 无兑换栏排查。
   - **开服福利汇总（rev 6）**：[en/launch-rewards.md](../src/content/guides/en/launch-rewards.md) / [ja/launch-rewards.md](../src/content/guides/ja/launch-rewards.md) — 纳入 12/19 双 5★ 自选 + 30 抽补偿及 12/24 100 晶体；重算 12/26 新手有效总抽数：**50 精査 + 20 解明 + 120 推理 + 2,700 晶体（16 抽 + 余 140）= 206 抽相当＋双 5★ 自选**（首日含已过期码为 216 抽相当）。
   - **卡池天井（rev 8）**：[en/gacha-currencies-banners.md](../src/content/guides/en/gacha-currencies-banners.md) / [ja/gacha-currencies-banners.md](../src/content/guides/ja/gacha-currencies-banners.md) — 写入 66 抽软保底实锤、90/70 异常修正恢复 100/80 与 30 抽补偿。
   - **最新动态（rev 7）**：[en/development-updates.md](../src/content/guides/en/development-updates.md) / [ja/development-updates.md](../src/content/guides/ja/development-updates.md) — 升级至 `Ver.1.0.1.21` 总览并互链新专题。
   - **角色与排障同步**：[cynthia-ii-build-guide.md](../src/content/guides/en/cynthia-ii-build-guide.md)（rev 2，补入 *Cakeball's Frolic* 异常承伤修复及自选避坑）、[rex-tinsley-gratia-build-guide.md](../src/content/guides/en/rex-tinsley-gratia-build-guide.md)（rev 2，补入 Rex 2 命怒气返还及 Cordelia/Captain Kaboom +20 能量修复）、[red-rose-pull-guide-prep.md](../src/content/guides/en/red-rose-pull-guide-prep.md)（rev 2，补入 66 抽软保底与 Bunsen 5★ Gravitas Guardian 前瞻）、[crash-error-fixes.md](../src/content/guides/en/crash-error-fixes.md)（rev 4，补入 `1.0.1.21` AMD/PS5 修复）。
   - **次级过期表述清理（EN / JA）**：同步更新 `beginner-guide.md`（rev 9）、`launch-tier-list-progression.md`（rev 5）、`launch-preparation.md`、`mystery-unveiled.md`、`day-one-checklist.md`、`reroll-beginner-banner.md`，消除全站 `SILVERPALACE1214` 仍为有效的过期描述。

3. **Batch 4B：新建 3 组双语高意图专题（6 篇 Markdown）与注册**
   - **免费双 5★ 自选推荐（rev 1）**：[en/five-star-selector-guide.md](../src/content/guides/en/five-star-selector-guide.md) / [ja/five-star-selector-guide.md](../src/content/guides/ja/five-star-selector-guide.md)
   - **全角色啓示（Epiphany）最优搭配与金の鍵（rev 1）**：[en/epiphany-best-per-character-guide.md](../src/content/guides/en/epiphany-best-per-character-guide.md) / [ja/epiphany-best-per-character-guide.md](../src/content/guides/ja/epiphany-best-per-character-guide.md)
   - **集団悪夢 6 街区与支线「人狼モドキの伝説」防剧透攻略（rev 1）**：[en/collective-nightmares-werewolf-case.md](../src/content/guides/en/collective-nightmares-werewolf-case.md) / [ja/collective-nightmares-werewolf-case.md](../src/content/guides/ja/collective-nightmares-werewolf-case.md)
   - 已注册至 [src/data/guide-artwork.ts](../src/data/guide-artwork.ts)、[src/data/social-routes.json](../src/data/social-routes.json)、[scripts/verify-build.mjs](../scripts/verify-build.mjs) 与 [scripts/verify-deployment.mjs](../scripts/verify-deployment.mjs)。
   - 已更新首页 [src/pages/[locale]/index.astro](../src/pages/%5Blocale%5D/index.astro)（切换至 `12/26` 双 5★ 自选、`Ver.1.0.1.21`、`SHIBUYA` 与 `12/29` 倒计时）和事件入口 [src/pages/[locale]/cases/index.astro](../src/pages/%5Blocale%5D/cases/index.astro)（接入集団悪夢与人狼モドキ攻略）。

## 本地校验结果

- `ASTRO_TELEMETRY_DISABLED=1 npm run check`：87 个文件，0 错误、0 警告、0 提示。
- `npm test`：50 项测试全部通过（0 失败、0 跳过）。
- `ASTRO_TELEMETRY_DISABLED=1 npm run build`：生成 **102 个 HTML 页面**，Pagefind 收录 **98 页（2 种语言、19,208 词）**，`scripts/verify-build.mjs` 全部通过。
- `node scripts/submit-indexnow.mjs --dry-run --local`：成功解析 `dist/sitemap-0.xml` 共 **98 个规范 URL**（未实际推送线上）。
- `git diff --check`：通过，退出码 `0`。
