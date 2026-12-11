# 2026-12-11 GSC / Bing 搜索动机优化与预下载状态复核记录

日期：2026-12-11（Asia/Shanghai）。结合同日只读读取的 Google Search Console（截至 12 月 8 日）与 Bing Webmaster Tools（截至 12 月 10 日）数据，以及 12 月 11 日上午官网与官方 X 状态复核，完成本轮定向优化并上线。

## 搜索数据基线（只读核验）

- **GSC（`sc-domain:silverpalaceguide.com`，Web）**：近 7 天（12/02–12/08）**51 次点击、2,379 次展示、CTR 2.1%、平均排名 10.7**；近 28 天（11/21–12/08）**123 次点击、5,875 次展示、CTR 2.1%、平均排名 9.4**。日本占近 7 天点击的 60.8%（31/51），活动页 `mystery-unveiled`（EN + JA）贡献近 7 天 74.5% 的点击（38/51）。`sitemap-index.xml` 上次读取为 12 月 5 日（48 页），已收录 46 页。
- **Bing Webmaster Tools（`https://silverpalaceguide.com/`）**：近 30 天 **7 次点击、1,800 次展示、CTR 0.38%**，近 7 天（12/04–12/10）展示与点击归零；收录停留在 15 页，子站点地图尚未展开。
- **核心搜索意图缺口**：
  1. 活动道具困惑：`are heroes instincts silver palace wishes`、`白銀の城 英雄の本能`（均排 3.4）、`白銀の城 策謀の紙しおり`（均排 2.4–2.8）、`silver palace paper bookmark`（Bing 50% CTR），以及 `silver palace pre register rewards`（排第 2 位）向汇总福利页导流不足。
  2. 英文人物目录 CTR 偏低：`/en/characters/` 28 天 600 次展示仅 2 次点击（0.3%），查询集中在主角名（`main character name` / `mc name`）与全角色名单（`all characters name`）。
  3. 预下载与上线前行动查询：`silver palace a coop`、`白銀の城 フレンド`、`白銀の城 クロスセーブ`、`事前予約できない`（50% CTR）、`silver palace preload`、`silver palace countdown`、`白銀の城 何時から`。

## 本轮改动与 12 月 11 日上午官网核验

1. **官网与官方 X 核验（2026-12-11 上午 UTC+8）**
   - 登记来源 `official-site-20261211`（[src/data/sources.json](../src/data/sources.json)）：英日官网新闻在 `id=228`/`id=229`（12 月 5 日）之后尚无新文章，首页仍显示事前注册与 4 个商店按钮（Google Play、App Store、Epic Games Store、PS5），暂未上线 PC 端直接下载按钮、精确预下载时刻、精确开服时刻或正式版容量/配置表；`@SilverPalace_EN` 与 `@SilverPalace_JA` 亦尚未发布 12 月 11 日新帖。
2. **强化 `mystery-unveiled` 道具用途直答与福利页互链（`revision: 6`）**
   - [en/mystery-unveiled.md](../src/content/guides/en/mystery-unveiled.md) / [ja/mystery-unveiled.md](../src/content/guides/ja/mystery-unveiled.md)：保留全部既有 H2 标题与 Sitelink 锚点不变；在 10 项奖池表及 *Paper Bookmark of Conspiracy / 策謀の紙しおり*、*Hero’s Instinct / 英雄の本能* 小节直接明确「两者均非抽卡券，奖池中仅 `Simulation Shot / 推理弾` 为已确认的ガチャ用通貨/Gacha Shot」，并在顶部接入 [launch-rewards](../src/content/guides/en/launch-rewards.md) 链接。
3. **优化人物目录 CTR 与 `CollectionPage` JSON-LD**
   - 在 [src/lib/structured-data.ts](../src/lib/structured-data.ts) 新增 `collectionGraphJsonLd` 并在 [tests/structured-data.test.ts](../tests/structured-data.test.ts) 补齐单元测试。
   - 更新 [src/pages/[locale]/characters/index.astro](../src/pages/%5Blocale%5D/characters/index.astro) 英日标题与描述（突出 `all 20 names`、`main character (Detective)` 与日文 `全20名・主人公（探偵）`），输出 `CollectionPage` + `BreadcrumbList` 结构化数据。
4. **补齐 Co-op / 好友 / 跨存档、注册与预下载排障及倒计时边界（`2026-12-11`）**
   - [en/platforms-downloads.md](../src/content/guides/en/platforms-downloads.md) / [ja/platforms-downloads.md](../src/content/guides/ja/platforms-downloads.md)（EN `revision: 6` / JA `revision: 7`）：补充多端跨存档/跨平台及 Co-op/好友规则说明，并新增「事前登録・事前ダウンロードができないときは？ / Pre-registration or pre-download not working?」排查章节（保留原有全部 H2 锚点）。
   - [en/launch-preparation.md](../src/content/guides/en/launch-preparation.md) / [ja/launch-preparation.md](../src/content/guides/ja/launch-preparation.md)（EN `revision: 7` / JA `revision: 8`）：同步 12 月 11 日上午核验状态、接入 `launch-rewards` 链接，并说明目前官方尚未公布开服时刻因此暂不设置推测性倒计时。
   - [en/game-overview.md](../src/content/guides/en/game-overview.md) / [ja/game-overview.md](../src/content/guides/ja/game-overview.md)（EN/JA `revision: 5`）：在总览首表新增多人/Co-op/跨存档状态行并链至平台指南锚点。

## 验收与发布结果

- **本地检查**：
  - `ASTRO_TELEMETRY_DISABLED=1 npm run check`：80 个文件，0 错误、0 警告、0 提示。
  - `npm test`：46/46 项测试通过。
  - `ASTRO_TELEMETRY_DISABLED=1 npm run build`：生成 60 个 HTML 页面，Pagefind 索引 56 页（2 种语言、10,986 词），`verify-build.mjs` 全部通过。
  - `git diff --check`：通过。
- **生产部署与线上验证**：
  - 功能提交 `3c996e3` 推送至 `main` 触发 Cloudflare Pages 自动部署。
  - 线上 `npm run verify:deployment -- https://silverpalaceguide.com` 全部 65 项检查 `PASS`。
  - 线上实测 `/en/guides/mystery-unveiled/` 已包含 `Not a gacha Shot currency` 与 `launch-rewards`，`/en/characters/` 已包含 `CollectionPage` 与 `all 20 names`。
