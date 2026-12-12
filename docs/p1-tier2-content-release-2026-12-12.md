# 2026-12-12 第二梯队（P1）内容扩展与官方日程同步发布记录

日期：2026-12-12（Asia/Shanghai）。围绕竞品分析识别的第二梯队高潜选题（Reroll / 初心者 50 抽、主角选择与 Hugin/Munin 查询、精确卡池日程、声优 CV 与第 22 位角色 Bunsen），结合英日官网角色页与 12 月 11–12 日官方公告完成开发并上线。

## 本轮落地内容

1. **新增 5 条核验官方官网来源（[src/data/sources.json](../src/data/sources.json)）**
   - `official-calendar-en` / `ja`（`id=208`/`209`，Version Calendar / イベントカレンダー）、`official-fairplay-en` / `ja`（`id=161`/`162`，Fair Play Statement / 運営の公平性に関するご案内）、`official-roles-20261212`（12 月 12 日复核官网角色轮播页 22 位角色、主角原文及 CV 公开状态）。

2. **新增双语指南：《リセマラ・初心者ガチャ 50 抽 5 星对比》（`/en|ja/guides/reroll-beginner-banner/`）**
   - [en/reroll-beginner-banner.md](../src/content/guides/en/reroll-beginner-banner.md) / [ja/reroll-beginner-banner.md](../src/content/guides/ja/reroll-beginner-banner.md)（`order: 0.7`）：给出「通常不建议强行重刷」的务实评估，逐一对比 **Debut Performance: A New Curtain Rises** 50 抽保底中的 5 位五星角色（**Morgane [Victim]**、**Gratia [Guardian]**、**Rex [Hero]**、**Cynthia II [Witness]**、**Tinsley [Guardian]**），重点提醒 Cynthia II 可通过 14 日签到免费获得，并列明 4 服务器隔离、*Mystery Unveiled* 一次性领取限制以及官方《Fair Play Statement》对账号共享/买卖的禁止条款。

3. **新增双语指南：《主角（探偵）选择、Hugin/Munin 称呼与角色定制》（`/en|ja/guides/protagonist-choice/`）**
   - [en/protagonist-choice.md](../src/content/guides/en/protagonist-choice.md) / [ja/protagonist-choice.md](../src/content/guides/ja/protagonist-choice.md)（`order: 0.8`）：如实对照官方 `Detective / 探偵` 两种外观称号（**The Raven's Claws / 大鴉の鉤爪** vs **The Raven's Beak / 大鴉の白嘴**）当前完全一致的引言与背景介绍，直答 `Hugin / Munin` 与角色定制/后期切换在开服前官网尚未确认的事实边界，并给出 12 月 14 日开服后的实测核对项。

4. **升级《ガチャ・通貨・初心者保証ガイド》（`gacha-currencies-banners`，EN/JA `revision: 3`）**
   - [en/gacha-currencies-banners.md](../src/content/guides/en/gacha-currencies-banners.md) / [ja/gacha-currencies-banners.md](../src/content/guides/ja/gacha-currencies-banners.md)：依据 12 月 12 日《Version Calendar》补齐精确限定卡池档期：**Phase 1（`2026/12/14 – 2027/01/04`）Cinderella**、**Phase 2（`2027/01/04 – 2027/01/25`）Red Rose**、**Next Version（`2027/01/25+`）Bunsen（ブンゼン・始末屋）**，以及常驻卡池 **Standard Repertoire: Beyond the Curtain** / **Standard Monologue: Hidden Pages**，并互链新发布的 `reroll-beginner-banner` 与 `version-1-events-packs`。

5. **升级人物目录、词典与校验脚本**
   - [src/pages/[locale]/characters/index.astro](../src/pages/%5Blocale%5D/characters/index.astro)：保留 20 张既有 `data-profile-card` 卡片不变，在主角卡片接入 `protagonist-choice` 入口，并新增 `#voice-actors` 区块明确说明官网截至 12 月 12 日尚未公布 CV / 声优名单以及官网第 22 位角色 **Bunsen（ブンゼン・始末屋）** 的 1 月 25 日预告安排。
   - [src/data/glossary.json](../src/data/glossary.json)：新增 3 条官方词条（`debut-performance`、`beyond-the-curtain`、`bunsen`）。
   - [src/data/guide-artwork.ts](../src/data/guide-artwork.ts)、[src/data/social-routes.json](../src/data/social-routes.json)、[scripts/verify-build.mjs](../scripts/verify-build.mjs) 与 [scripts/verify-deployment.mjs](../scripts/verify-deployment.mjs)：接入新增 2 组双语路由的配图、分享封面及自动校验。

## 验收与发布结果

- **本地检查**：
  - `ASTRO_TELEMETRY_DISABLED=1 npm run check`：81 个文件，0 错误、0 警告、0 提示。
  - `npm test`：46/46 项测试通过。
  - `ASTRO_TELEMETRY_DISABLED=1 npm run build`：生成 **68 个 HTML 页面**，Pagefind 收录 **64 页（2 种语言、12,801 词）**，`verify-build.mjs` 全部通过。
  - `git diff --check`：通过。
- **生产发布与线上验证**：
  - 功能提交 `f72523c` 推送至 `main` 触发 Cloudflare Pages 自动部署。
  - 线上执行 `npm run verify:deployment -- https://silverpalaceguide.com` 全部 **73** 项检查 `PASS`。
  - 线上抽检 `/en/guides/reroll-beginner-banner/`（含 `A New Curtain Rises`）、`/ja/guides/protagonist-choice/`（含 `大鴉の鉤爪`）、`/en/guides/gacha-currencies-banners/`（含 `2026/12/14`）与 `/en/characters/`（含 `Bunsen`）均已生效。
