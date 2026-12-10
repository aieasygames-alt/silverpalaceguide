# 2026-12-10 公测前夕 SEO 获量与结构化数据发布记录

日期：2026-12-10（Asia/Shanghai）。围绕公测前夕核心搜索需求完成第一批可由已核验官方资料支撑的内容与技术 SEO 增强，并推送至正式站。

## 本轮交付内容

1. **新增双语指南《开服免费福利与抽数总览》（`/en|ja/guides/launch-rewards/`）**
   - 文件：[en/launch-rewards.md](../src/content/guides/en/launch-rewards.md)、[ja/launch-rewards.md](../src/content/guides/ja/launch-rewards.md)（`order: 0.4`，并接入首页 `.notice` 入口、双语总览及抽卡指南互链）。
   - 数据口径：严格基于 12 月 5 日官方图文概览（`id=228`/`229`）、12 月 10 日官方 X 3,500 万预约帖（`official-35m-en`/`ja`）与 `Mystery Unveiled` 公开规则；汇总 **Cynthia II | Luna's Scion（★5）** + **Motive: The Daydream Mystery** + **Silverium Pegasus: Zephyr** + **Cordelia | Delinquent**，以及 **10 精査弾 + 110 推理弾 + 4,200 リアクター結晶（26 次兑换 + 40 结晶余数 = 固定活动合计 146 抽等效，另含活动可选 +0～1 推理弾）**；事前预约的 20 推理弾仅计入一次，避免重复计数。
   - 同步补齐 `src/data/sources.json` 中 `official-launch-preview-en` 与 `official-launch-preview-ja` 的官方奖励与卡池明细，并在 `src/data/guide-artwork.ts` 与 `src/data/social-routes.json` 注册配图与分享封面。

2. **CSP 兼容 JSON-LD 结构化数据与 `og:type="article"` 元数据**
   - 新增 [src/lib/structured-data.ts](../src/lib/structured-data.ts) 与单元测试 [tests/structured-data.test.ts](../tests/structured-data.test.ts)。
   - 扩展 [src/layouts/Base.astro](../src/layouts/Base.astro) 支持 `ogType`、`article:modified_time`、`article:published_time` 与安全转义的 `<script type="application/ld+json">`：
     - 双语首页：`WebSite`（含 `Organization` 发布者与 `inLanguage`）。
     - 全部双语指南（15 组共 30 页）与人物详情页（`lorin`）：`og:type="article"`、`article:modified_time` 及 `Article` + `BreadcrumbList` `@graph`。
     - 4 类工具页（活动奖励、词典、人物对比、素材规划）：`WebApplication` + `BreadcrumbList` `@graph`。

3. **高展示零点击页面 CTR 优化与官方卡池标题勘误**
   - 优化 `game-overview`（EN/JA `revision: 4`）与 `lorin` 详情页（[character-details.json](../src/data/character-details.json) `revision: 3`及 [characters/[id].astro](../src/pages/%5Blocale%5D/characters/%5Bid%5D.astro) 页面标题），突出搜索意图词（`open world`、`Silver Palace`、角色称号与英日对照）。
   - 修正 [gacha-currencies-banners.md](../src/content/guides/en/gacha-currencies-banners.md)（EN/JA `revision: 2`）中 Cinderella 限时演目英文名称笔误为核验原文 **The Ant’s Revenge**，并补充日文官方演目名 **復讐の蟻** / **血染めの聖像に咲くバラ**。

4. **构建与部署校验扩展**
   - [scripts/verify-build.mjs](../scripts/verify-build.mjs)：对全部 HTML 校验 JSON-LD 解析与 `@context`，对全部指南路由强制检查 `og:type="article"`、`article:modified_time` 及 `Article` + `BreadcrumbList` 图谱，并将 `guides/launch-rewards` 纳入 sitemap/索引检验。
   - [scripts/verify-deployment.mjs](../scripts/verify-deployment.mjs)：新增 `guides/launch-rewards`（EN/JA）线上检查，并对 `/guides/` 路由检验 `og:type="article"` 与 JSON-LD 存在性。

## 验收与发布结果

- **代码与构建检查**：
  - `ASTRO_TELEMETRY_DISABLED=1 npm run check`：80 个文件，0 错误、0 警告、0 提示。
  - `npm test`：45/45 项测试通过（含 3 项新增 `structured-data.test.ts` 用例）。
  - `ASTRO_TELEMETRY_DISABLED=1 npm run build`：内容校验通过，生成 **60 个 HTML 页面**，Pagefind 收录 **56 页（2 种语言、10,844 词）**，`verify-build.mjs` 全部通过。
  - `git diff --check`：通过。
- **生产发布与线上验证**：
  - 功能提交 `a7da2de` 推送至 `main` 触发 Cloudflare Pages 自动部署。
  - 线上执行 `npm run verify:deployment -- https://silverpalaceguide.com` 全部 65 项检查 `PASS`（含 `/en/guides/launch-rewards/`、`/ja/guides/launch-rewards/`、sitemap 收录、CSP、OG/Twitter 分享封面、私有路由 404 及 6 项 `www` 301 重定向）。
  - 线上实测 `https://silverpalaceguide.com/en/guides/launch-rewards/` 已返回 `Cynthia II`、`application/ld+json` 与 `article:modified_time`。
