# 2026-12-18 Wave 1 时效同步与历史瑕疵清理发布记录

日期：2026-12-18（Asia/Shanghai）。围绕《Silver Palace / 白銀の城》开服第 5 天的最新动态（1,100 万下载纪念 30 抽邮件、第 7 个活跃兑换码 `JPOOH`、`SILVERPALACE1214` 12/21 到期倒计时、12/14–16 热修与 12/16 违规账号处罚公告），完成 Wave 1 英日双语内容同步、首页导流更新与历史文案瑕疵修复。

## 本轮落地内容

1. **新增 3 条来源台账（[src/data/sources.json](../src/data/sources.json)）**
   - `official-11m-welcome-20261218`：记录 1,100 万下载纪念「A Welcome Gift for Detectives」连续三日邮件发放（12/15 精査弾×10、12/16 解明弾×10、12/17 精査弾×10，合计 **30 抽限定**；2027/01/25 05:59 UTC+8 前建号解锁邮箱即可追溯补领，单封邮件有效期 30 天）。
   - `official-hotfix-enforcement-20261218`：记录 12/14–16 开服热修（约 12 项修复，含主线第 4 幕第 3 节「工場」及支线卡关、Android 骁龙 870/865 快速切人闪退、地图/背包加载与 12 语种本地化）及 12/16《违规账号处罚公示》。
   - `community-codes-jpooh-20261218`：记录新增追踪码 **`JPOOH`**（オンス×20,000、『万物の研究』発展×2、推理の金張りしおり×2），活跃兑换码升至 **7 个**，并重申 `SILVERPALACE1214` 将于 `2026/12/21 23:59 UTC+8`（`12/22 00:59 JST`）到期。

2. **核心双语指南更新（EN / JA 同步，保留既有 H2 与锚点）**
   - **兑换码（EN/JA rev 5）**：[en/redeem-codes.md](../src/content/guides/en/redeem-codes.md) / [ja/redeem-codes.md](../src/content/guides/ja/redeem-codes.md) — 升级至全 7 码（补充 `JPOOH`），突出 `SILVERPALACE1214` 12/21 截止倒计时，同步底部 186 抽对照链接。
   - **开服免费抽与福利汇总（EN/JA rev 4）**：[en/launch-rewards.md](../src/content/guides/en/launch-rewards.md) / [ja/launch-rewards.md](../src/content/guides/ja/launch-rewards.md) — 纳入 1,100 万下载 3 日邮件（`精査弾 40 + 解明弾 10 + 推理弾 110 + 結晶換算 26 = 186 連相当`）及 7 枚兑换码。
   - **リセマラ・初心者 50 抽（EN/JA rev 3）**：[en/reroll-beginner-banner.md](../src/content/guides/en/reroll-beginner-banner.md) / [ja/reroll-beginner-banner.md](../src/content/guides/ja/reroll-beginner-banner.md) — 说明新号解锁邮箱即可一次性补领 1,100 万下载 30 抽（+20 精査弾 / +10 解明弾）对刷 Cinderella 效率的提升，同步 186 抽口径。
   - **最新动态与开发日志（EN/JA rev 5）**：[en/development-updates.md](../src/content/guides/en/development-updates.md) / [ja/development-updates.md](../src/content/guides/ja/development-updates.md) — 更新至 12 月 18 日开服后总览，纳入 1,100 万下载邮件、12/14–16 热修、12/16 反外挂处罚公告及 7 码/12/21 期限。
   - **崩溃与黑屏报错修复（EN/JA rev 2）**：[en/crash-error-fixes.md](../src/content/guides/en/crash-error-fixes.md) / [ja/crash-error-fixes.md](../src/content/guides/ja/crash-error-fixes.md) — 首段新增「先重启客户端应用 12/14–16 热修再重装」指引，并同步全 7 码链接。
   - **卡池天井与弹种区分（EN/JA rev 6）**：[en/gacha-currencies-banners.md](../src/content/guides/en/gacha-currencies-banners.md) / [ja/gacha-currencies-banners.md](../src/content/guides/ja/gacha-currencies-banners.md) — 清理英文版首部残留重复旧段落，同步 1,100 万下载邮件与 186 抽口径。
   - **开服状态与日程（EN rev 11 / JA rev 12）**：[en/launch-preparation.md](../src/content/guides/en/launch-preparation.md) / [ja/launch-preparation.md](../src/content/guides/ja/launch-preparation.md) — 修复日文版残留的「カウントダウン」过时标题，同步 7 码、1,100 万下载邮件与 186 抽口径。

3. **首页导流与站内次级交叉引用同步**
   - [src/pages/[locale]/index.astro](../src/pages/%5Blocale%5D/index.astro)：首屏通知条、Card 01 与行动链接同步「7 个活跃码 + 186 抽（1,100 万下载 +30）+ 12/21 到期提示 + 12/14–16 热修」。
   - **次级交叉引用同步（EN / JA）**：[day-one-checklist.md](../src/content/guides/en/day-one-checklist.md)（rev 4）、[mystery-unveiled.md](../src/content/guides/en/mystery-unveiled.md)（rev 9）、[official-support-streaming-rules.md](../src/content/guides/en/official-support-streaming-rules.md) 及 [launch-tier-list-progression.md](../src/content/guides/en/launch-tier-list-progression.md)（rev 2）均已同步 186 抽与 7 码口径。

## 本地校验结果

- `ASTRO_TELEMETRY_DISABLED=1 npm run check`：84 个文件，0 错误、0 警告、0 提示。
- `npm test`：46 项测试全部通过（0 失败、0 跳过）。
- `ASTRO_TELEMETRY_DISABLED=1 npm run build`：生成 **82 个 HTML 页面**，Pagefind 收录 **78 页（2 种语言、15,366 词）**，`scripts/verify-build.mjs` 全部通过。
- `node scripts/submit-indexnow.mjs --dry-run --local`：成功解析 `dist/sitemap-0.xml` 共 **78 个规范 URL**（未实际推送线上，待确认提交并发布后再推送）。
- `git diff --check`：通过，无空白符错误。
