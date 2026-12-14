# 2026-12-14 全球开服当日内容切换与新活动同步发布记录

日期：2026-12-14（Asia/Shanghai）。围绕 12 月 14 日 11:00（UTC+8）/ 12:00（JST）《白銀の城 / Silver Palace》全平台正式开服，核查官方 X（`@SilverPalace_EN` / `@SilverPalace_JA`）与官网线上资源包，完成全站由「预热/倒计时」向「已开服/立即领取」的切换及新增官方数据录入。

## 本轮核查与落地内容

1. **新增 3 条 12 月 14 日官方一手来源（[src/data/sources.json](../src/data/sources.json)）**
   - `official-launch-en-20261214` / `official-launch-ja-20261214`：记录 12 月 14 日正式开服、开服 PV《The Hour of Unveiling / 幕を破るとき》、预下载之后新增并已上线的 7 日活动 **Opening Sign In / 開幕ログイン**（解锁 **City Events / 街の行事** 后登录 7 日领取 **Judgement Shot ×10 / 精査弾×10**），确认截至开服日上午官方 X 尚无 `SILVERPALACE1214` 以外的新兑换码；同时记录日服 12 月 14 日当日话题活动「フウのお出迎え大作戦！」。
   - `official-site-20261214`：记录官网上线当日资源包更新为 `Silver Palace - 12/14 GLOBAL LAUNCH` 与 `Download Now / PC Download` 状态；正式确认 **Cordelia | Delinquent** 为 **4★ 角色**（`New 4-Star Character`）；记录抽卡历史（Revelation records）仅保留**最近 6 个月**、存在**约 1 小时**延迟并按**服务器时区**显示；补全第 22 位角色 **Bunsen | Sanitiser（ブンゼン・始末屋）** 官方人物简介。同时如实注明开服日上午官网 `/news` 与 `/special/overture/` 因高负载未能完成前端水合，相关兑换表单截图与公告正文待官网恢复稳定后补充。

2. **首页与倒计时组件开服切换**
   - [src/pages/[locale]/index.astro](../src/pages/%5Blocale%5D/index.astro)：顶部状态条与开服行动卡切换为 **Live now / 正式開始**、**01 / DOWNLOAD NOW**、**02 / ACTIVE NOW（`SILVERPALACE1214`）**、**03 / PHASE 1 LIVE（Cinderella 12/14–01/04）**，提示条更新为「Mystery Unveiled 抽奖已于 12/13 截止，现已开放截至 12/29 10:00 UTC+8 的 1 次性手动领取」。
   - [src/components/LaunchCountdown.astro](../src/components/LaunchCountdown.astro)：标题与静态兜底文案同步为已于 2026 年 12 月 14 日 11:00（UTC+8）/ 12:00（JST）开服（保留 `data-launch-target="2026-12-14T03:00:00Z"`）。

3. **8 组双语核心指南同步升级（保留既有 H2 与锚点 ID）**
   - **兑换码（EN/JA rev 3）**：[en/redeem-codes.md](../src/content/guides/en/redeem-codes.md) / [ja/redeem-codes.md](../src/content/guides/ja/redeem-codes.md) — `SILVERPALACE1214` 状态切换为 **ACTIVE NOW（可用）**，提示先建号再兑换及开服高负载应对，明确开服上午暂无第二枚官方代码。
   - **开服免费抽与福利汇总（EN/JA rev 2）**：[en/launch-rewards.md](../src/content/guides/en/launch-rewards.md) / [ja/launch-rewards.md](../src/content/guides/ja/launch-rewards.md) — 计入新增 **Opening Sign In / 開幕ログイン**（`Judgement Shot ×10`），固定活动总抽数从 `146` 抽等效更新为 **156 抽等效**（`精査弾×20 + 推理弾×110 + 結晶兑换 26` + 40 结晶，外加事前活动最多 `+1` 推理弾），并将 Cordelia 明确标注为 **4★**。
   - **事前 Web 活动领取（EN/JA rev 7）**：[en/mystery-unveiled.md](../src/content/guides/en/mystery-unveiled.md) / [ja/mystery-unveiled.md](../src/content/guides/ja/mystery-unveiled.md) — 顶部状态更新为「抽奖已结束（12/13 23:59 UTC+8），开服后手动领取开放至 12/29 10:00 UTC+8」，完整保留所有既有 H2 与 `.guide-section-anchor`（含 `#heros-instinct` 等 GSC 站点链接锚点）。
   - **开服准备与下载指南（EN rev 9/JA rev 10 & EN rev 8/JA rev 9）**：[en/launch-preparation.md](../src/content/guides/en/launch-preparation.md) / [ja/launch-preparation.md](../src/content/guides/ja/launch-preparation.md)、[en/platforms-downloads.md](../src/content/guides/en/platforms-downloads.md) / [ja/platforms-downloads.md](../src/content/guides/ja/platforms-downloads.md) — 全面切换至「现已全平台下载并开服」状态，保留 115GB SSD、旧测试端清理与 Play Store v50.x+ 黑屏修复规则。
   - **开服核对清单、卡池货币与最新动态**：[en/day-one-checklist.md](../src/content/guides/en/day-one-checklist.md) / [ja/day-one-checklist.md](../src/content/guides/ja/day-one-checklist.md)（EN/JA rev 2）、[en/gacha-currencies-banners.md](../src/content/guides/en/gacha-currencies-banners.md) / [ja/gacha-currencies-banners.md](../src/content/guides/ja/gacha-currencies-banners.md)（EN/JA rev 4，补齐 Phase 1 开服状态与抽卡历史 6 个月/约 1 小时延迟规则）、[en/development-updates.md](../src/content/guides/en/development-updates.md) / [ja/development-updates.md](../src/content/guides/ja/development-updates.md)（EN/JA rev 4，置顶 12/14 开服与新活动汇总）。

4. **人物档案页更新**
   - [src/pages/[locale]/characters/index.astro](../src/pages/%5Blocale%5D/characters/index.astro)：保持 20 张 `data-profile-card` 卡片数校验不变，将 `#voice-actors` 区块检查日期更新至 12 月 14 日并补全 **Bunsen（ブンゼン・始末屋）** 的正式背景介绍，同时绑定 `official-site-20261214`。

## 验收与发布结果

- **本地检查**：
  - `ASTRO_TELEMETRY_DISABLED=1 npm run check`：83 个文件，0 错误、0 警告、0 提示。
  - `npm test`：46/46 项测试通过（0 失败、0 跳过）。
  - `ASTRO_TELEMETRY_DISABLED=1 npm run build`：构建 **72 个 HTML 页面**，Pagefind 收录 **68 页（2 种语言、13,417 词）**，`scripts/verify-build.mjs` 全部通过。
  - `git diff --check`：通过。
- **生产发布与线上验证**：
  - 功能提交 `dd7e1e2` 推送至 `main`，触发 Cloudflare Pages 自动构建上线。
  - 线上执行 `npm run verify:deployment -- https://silverpalaceguide.com` 全量路由、静态资源、SEO 社交图与跳转检查全部 `PASS`（Exit Code 0）。
  - 线上 `curl` 抽检确认 `/en/`、`/ja/`、`/en/guides/redeem-codes/`、`/ja/guides/redeem-codes/`、`/en/guides/launch-rewards/`、`/en/guides/mystery-unveiled/` 均已返回 `156`、`ACTIVE NOW`、`Opening Sign In`、`開幕ログイン` 与 `Draws CLOSED` 等最新上线内容。

## 待正式版登录后继续实测的事项

1. **官网入口复核**：待 `silverpalace.elementagames.com` 从开服高并发恢复后，补抓兑换码子页直链与表单界面说明、12/13–14 新官网公告（如官方补丁说明或 Twitch Drops）以及 `/special/overture/` 领取页实际界面。
2. **游戏内实测（需登录客户端）**：
   - 邮箱、**City Events（街の行事）**、*A Tale of Growth* 与 *Vestigia* 的实际解锁章节/侦探等级；
   - **Opening Sign In**（7 日）与 **Fortnight of Deduction**（14 日）逐日奖励排期；
   - 新手与限定卡池实际保底抽数、概率与继保继承原文，以及主角重塑/换皮规则与真实英文/日文 CV 名单；
   - **Starlight Gleaning** 第 2–10 抽递增 `Gleamdrift Key` 消耗表与美元/日元售价；
   - 通过 `npm run capture:new` 启动首个实战案件/探索路线采集（P3-03）。
