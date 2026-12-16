# 2026-12-16 开服第 3 天（Day 3）基于 GSC 搜索动机的内容优化发布记录

日期：2026-12-16（Asia/Shanghai）。结合 Google Search Console 截至 `2026-12-14` 的开服实时搜索词、着陆页表现与国家分布（近 7 天 437 点击 / 19,385 曝光，日本占比 80.5%，新页面 `protagonist-choice`、`day-one-checklist` 与 `curious-deductions` 快速起量；同时出现官方客服 / 配信規約与实机谜题词的错配曝光），完成实机答疑升级、CTR 标题优化、2 组新双语专题建设及站内导流改造。

## GSC 数据洞察与对应落地

1. **新增 3 条实测与公式来源（[src/data/sources.json](../src/data/sources.json)）**
   - `community-protagonist-20261216`：记录正式版主角改名规则（可修改、**72 小时冷却**）、性別与外貌（创建后**不可更改**、无捏脸）及日文版主角声优（フギン CV 小林裕介 / ムニン CV 長谷川育美）。
   - `community-puzzles-20261216`：记录 South Church Quarter 的 **Corner Clinic 庭園 Challenger's Lockbox** 谜题（`Corner-Set Note` + `Pattern-Sketched Note` 行列交点得 4 位密码 `0322`）。
   - `official-streaming-support-20261216`：记录 Elementa 官方配信・二次創作ガイドライン（`newsDetail?id=68`）及全球客服支持渠道（`service_global@elementagames.com` 与 PC 启动器 `Player Support`）。

2. **Batch 1 — 高曝光既有页面升级（解决「开服前未知」导致低 CTR 的痛点）**
   - **主角选择与改名规则（EN/JA rev 2）**：[en/protagonist-choice.md](../src/content/guides/en/protagonist-choice.md) / [ja/protagonist-choice.md](../src/content/guides/ja/protagonist-choice.md) — 标题与首段直接明确「名前変更可（72h）・性別/外見不可・フギン（小林裕介）/ ムニン（長谷川育美）」。
   - **开服不可逆清单（EN/JA rev 3）**：[en/day-one-checklist.md](../src/content/guides/en/day-one-checklist.md) / [ja/day-one-checklist.md](../src/content/guides/ja/day-one-checklist.md) — 补充主角性别固定与 72h 改名表项。
   - **难事件发生领取排障与 6 格推荐（EN/JA rev 8）**：[en/mystery-unveiled.md](../src/content/guides/en/mystery-unveiled.md) / [ja/mystery-unveiled.md](../src/content/guides/ja/mystery-unveiled.md) — 标题直击「受け取れない対処・おすすめ6枠選び方（12/29締切）」，补充未到账自查与 `推理弾×1` + `探求者の謎` 优先原则（完整保留既有 H2 与 `.guide-section-anchor`）。
   - **英文低 CTR 页面＆角色总表优化**：[en/launch-preparation.md](../src/content/guides/en/launch-preparation.md)（EN rev 10 / JA rev 11）与 [src/pages/[locale]/characters/index.astro](../src/pages/%5Blocale%5D/characters/index.astro)（保持 20 张 `data-profile-card` 校验不变，同步更新英文标题及 `#voice-actors` 主角日文 CV 说明）。

3. **Batch 2 — 承接高 CTR 谜题词与官方客服/配信規約错配流量**
   - **街中谜题与奇事件分步提示（新建双语专题）**：[en/puzzles-lockbox-codes.md](../src/content/guides/en/puzzles-lockbox-codes.md) / [ja/puzzles-lockbox-codes.md](../src/content/guides/ja/puzzles-lockbox-codes.md) — 通过原生防剧透折叠层提供 `Corner-Set Note` 解法及暗証番号 `0322`，并在 [src/pages/[locale]/cases/index.astro](../src/pages/%5Blocale%5D/cases/index.astro) 顶部挂接入口承接 `/en/cases/` 现有曝光。
   - **官方客服窗口与配信・二创规范（新建双语专题）**：[en/official-support-streaming-rules.md](../src/content/guides/en/official-support-streaming-rules.md) / [ja/official-support-streaming-rules.md](../src/content/guides/ja/official-support-streaming-rules.md) — 梳理 `service_global@elementagames.com` 与 `id=68` 官方配信規約，并在 [src/pages/[locale]/contact.astro](../src/pages/%5Blocale%5D/contact.astro) 与 [src/pages/[locale]/terms.astro](../src/pages/%5Blocale%5D/terms.astro) 顶部增加分流提示条。
   - 已同步注册至 [src/data/guide-artwork.ts](../src/data/guide-artwork.ts)、[src/data/social-routes.json](../src/data/social-routes.json)、[scripts/verify-build.mjs](../scripts/verify-build.mjs) 与 [scripts/verify-deployment.mjs](../scripts/verify-deployment.mjs)。

## 验收与发布结果

- **本地校验**：
  - `ASTRO_TELEMETRY_DISABLED=1 npm run check`：83 个文件，0 错误、0 警告、0 提示。
  - `npm test`：46/46 项测试通过（0 失败、0 跳过）。
  - `ASTRO_TELEMETRY_DISABLED=1 npm run build`：构建 **82 个 HTML 页面**，Pagefind 收录 **78 页（2 种语言、15,223 词）**，`scripts/verify-build.mjs` 全部通过。
  - `git diff --check`：通过。
- **生产发布与线上验证**：
  - 功能提交 `a6a0daa` 推送至 `main` 触发 Cloudflare Pages 自动上线。
  - 线上执行 `npm run verify:deployment -- https://silverpalaceguide.com` 全部检查项 `PASS`（退出码 `0`）。
  - 线上 `curl` 抽检确认 `/ja/guides/protagonist-choice/`（含 `72時間`、`小林裕介`）、`/en/guides/puzzles-lockbox-codes/`（含 `0322`）、`/ja/guides/official-support-streaming-rules/`（含 `service_global`）、`/ja/guides/mystery-unveiled/`（含 `受け取れない`）、`/en/cases/` 与 `/ja/terms/` 均已在线生效。
