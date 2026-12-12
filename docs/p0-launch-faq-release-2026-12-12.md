# 2026-12-12 竞品研究 P0 落地与官方公测 FAQ 增量发布记录

日期：2026-12-12（Asia/Shanghai）。结合同日英日竞品 Wiki 调研与官方 12 月 11–12 日新发布的 5 组（10 篇）公告，完成 P0 全部 4 项内容及交互组件开发，并通过生产验收。

## 本轮落地内容

1. **新增 10 条 12 月 11–12 日官方官网来源（[src/data/sources.json](../src/data/sources.json)）**
   - `official-faq-en`/`ja`（`id=244`/`245`，Global Launch FAQs）、`official-starlight-en`/`ja`（`id=304`/`305`，Starlight Gleaning / 宵闇の星）、`official-warrant-en`/`ja`（`id=280`/`281`，Truthfinder's Warrant / 探偵パス）、`official-packs-en`/`ja`（`id=268`/`269`，New Discount Packs / お得パック一覧）、`official-manual1-en`/`ja`（`id=220`/`221`，Detective's Field Manual I / 探偵の戦闘マニュアル その1）。

2. **精确开服实时倒计时与全平台官方 FAQ 更新**
   - 新增 CSP 兼容倒计时组件 [src/components/LaunchCountdown.astro](../src/components/LaunchCountdown.astro)（锁定 `2026-12-14T03:00:00Z`，即 **12 月 14 日 11:00 UTC+8 / 12:00 JST**，自动换算访问者浏览器本地时区），并接入 [guides/[slug].astro](../src/pages/%5Blocale%5D/guides/%5Bslug%5D.astro) 与首页 [index.astro](../src/pages/%5Blocale%5D/index.astro)。
   - 更新 [en/launch-preparation.md](../src/content/guides/en/launch-preparation.md)（`revision: 8`）/ [ja/launch-preparation.md](../src/content/guides/ja/launch-preparation.md)（`revision: 9`）：补充全球六大主要时区开服表、4 独立区服与跨存档状态、预下载已开放说明。
   - 更新 [en/platforms-downloads.md](../src/content/guides/en/platforms-downloads.md)（`revision: 7`）/ [ja/platforms-downloads.md](../src/content/guides/ja/platforms-downloads.md)（`revision: 8`）：补充官方 PC（**115GB+ SSD** 最低/推荐与驱动版本）、PS5（**75GB+**）、iOS（**40GB+**）、Android（**35GB+**）配置表；同服跨端共享规则；旧测试端（*Dichotomy*）必须彻底卸载说明；以及 Android Play 商店 v50.x+ 黑屏修复、PC HDD 提示、解压失败与下载缓存清理步骤。

3. **新增双语指南：《服务器选择、不可逆规则与开服清单》（`/en|ja/guides/day-one-checklist/`）**
   - [en/day-one-checklist.md](../src/content/guides/en/day-one-checklist.md) / [ja/day-one-checklist.md](../src/content/guides/ja/day-one-checklist.md)（`order: 0.6`）：系统整理 `Americas / Asia / Europe / HK, MO, TW` 跨服不互通限制、账号联动顺序、Mystery Unveiled 1 回限定领取不可逆、旧测试端卸载、免费 ★5 Cynthia II 与兑换前核查事项。

4. **新增双语指南：《Ver.1.0 活动与礼包拆解》（`/en|ja/guides/version-1-events-packs/`）**
   - [en/version-1-events-packs.md](../src/content/guides/en/version-1-events-packs.md) / [ja/version-1-events-packs.md](../src/content/guides/ja/version-1-events-packs.md)（`order: 3.3`）：覆盖 **Starlight Gleaning / 宵闇の星**（10 蛋不重复、初回免费、90 贤者之石=1 流光之键、全 10 项奖池明细与至 2027/01/25 截止）、**Truthfinder's Warrant / 探偵パス**（3 档奖励及早 1 小时停售时间）与 **Grand Opening / 開幕特典**、**Verity's Box / 真相究明の箱**、**Puzzler's Box / 真実解明の箱**。并在 [guide-artwork.ts](../src/data/guide-artwork.ts) 与 [social-routes.json](../src/data/social-routes.json) 注册封面。

5. **升级《战斗指南》与扩充 14 条英日官方词典**
   - 更新 [en/combat-basics.md](../src/content/guides/en/combat-basics.md) / [ja/combat-basics.md](../src/content/guides/ja/combat-basics.md)（EN/JA `revision: 7`）：补充 12 月 11 日《探偵の戦闘マニュアル その1》中的 **Stun Meter / ブレイクゲージ**、**Vulnerability Multiplier（上限 150%）/ 被ダメージ上昇効果の倍率**、**Tactical Assault / 奇襲** 及全 7 种元素共振效果触发机制，保留既有锚点与 7 月测试参考章节。
   - [src/data/glossary.json](../src/data/glossary.json)：新增 14 条核验官方英日对照词条（涵盖 `Starlight Gleaning / 宵闇の星`、`Gleamdrift Key / 流光の鍵`、`Truthfinder's Warrant / 探偵パス`、`The Doppelganger Mystery / 鏡に映る二人の謎`、`Vulnerability Multiplier`、`Tactical Assault` 与 7 元素共振名称）。

6. **校验脚本更新**
   - [scripts/verify-build.mjs](../scripts/verify-build.mjs) 与 [scripts/verify-deployment.mjs](../scripts/verify-deployment.mjs) 已新增覆盖 `guides/day-one-checklist` 与 `guides/version-1-events-packs` 的站点地图、OG/Twitter、JSON-LD 及线上 HTTP 检查。

## 验收与发布结果

- **本地检查**：
  - `ASTRO_TELEMETRY_DISABLED=1 npm run check`：81 个文件，0 错误、0 警告、0 提示。
  - `npm test`：46/46 项测试通过。
  - `ASTRO_TELEMETRY_DISABLED=1 npm run build`：生成 **64 个 HTML 页面**，Pagefind 索引 **60 页（2 种语言、12,238 词）**，`verify-build.mjs` 全部通过（含 `LaunchCountdown` 外部脚本 CSP 检查）。
  - `git diff --check`：通过。
- **生产发布与线上验证**：
  - 功能提交 `ff5def8` 推送至 `main` 触发 Cloudflare Pages 自动构建上线。
  - 线上执行 `npm run verify:deployment -- https://silverpalaceguide.com` 全部 69 项检查 `PASS`。
  - 线上抽检实测 `/en/guides/launch-preparation/`（含 `2026-12-14T03:00:00Z`、`115 GB`）、`/en/guides/day-one-checklist/`（含 `HK, MO, TW`）、`/en/guides/version-1-events-packs/`（含 `Starlight Gleaning`）与 `/ja/guides/combat-basics/`（含 `極低温`）均已生效。
