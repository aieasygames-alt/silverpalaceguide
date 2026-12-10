# 2026-12-06 / 12-10 内容开发、增量复核与发布记录

按[竞品与搜索需求规划](competitor-content-plan-2026-12-06.md)的 P0 → P1 顺序完成 12 月 6 日内容扩展，并于 2026-12-10 预下载前夕完成官方官网与 X 公告复核后合并发布。日期以 Asia/Shanghai 为准。

## 已完成的页面

新增 3 个主题，英日共 6 页：

| URL（均有 en / ja） | 内容与适用范围 |
| --- | --- |
| `/guides/redeem-codes/` | SILVERPALACE1214、启用与截止时间、奖励、官网兑换到游戏邮件的官方路径；明确当前尚未开始，未声称完成实际兑换。 |
| `/guides/gacha-currencies-banners/` | 人物与 Motive 招募区别、Cinderella / Red Rose 预告、初心者 50 次内五星保证、160 结晶兑换任一种弾 1 个；没有将版本周期写成全部卡池时段，也没有推定自选与继承规则。 |
| `/guides/equipment-system/` | 官方 Motive 奖励与 Catalyst 术语；Implements / Epiphany 等作为注明来源的 CBT2 社区参考。标为 editorial，不作为正式服完整装备规格或毕业配装。 |

更新 7 个既有指南主题，英日共 14 页：

- `development-updates`：首屏改为 12 月 5 日官方总结；8 月开发计划保留为历史资料，原有细节章节仍可定位。
- `launch-preparation`：增加 12 月 11 日预下载、兑换码截止与活动抽奖/领取的独立日程。
- `platforms-downloads`：预下载准备、官方平台入口、账号与设备核对；保留 Steam 的既有锚点。
- `mystery-unveiled`：维持活动要点为首段，增加兑换码与活动领取的区别；11 月 29 日规则查证日期未伪装为本次全部复核。
- `game-overview`：补最新日期及 High Peers 与 Lorin 的人物/地区关联，维持无剧透介绍，连接新指南。
- `beginner-guide`：新增消费前阅读顺序，区分代码、活动、招募与装备；没有写未经验证的开局小时流程。
- `combat-basics`：将装备与货币问题连接到相应新页，保持原测试机制说明及稳定片段锚点。

人物、入口与工具：

- 英日 Lorin 详情更新为第 2 版。当前英文介绍确认其维持 High Peers 秩序的职责。旧版探侦合作、电击手套段落保留并标明 11 月来源日期；当前英文略去旧段落不等同于设定改变。
- 人物目录 FAQ 继续直接回答 Detective / 探偵；说明已核查的官方介绍尚未确认 Hugin / Munin 个人名，也未确认选择变更规则。没有增加重复、信息不足的主角独立页。
- 人物来源按范围展示，Lorin 详情使用 11 月 22 日至 12 月 6 日的确认区间；日文当前描述明确为本站对新英文的翻译，日本语官网未在本次成功复核。
- 首页增加下载、代码、招募三项准备入口，与最新消息、现有活动入口形成阅读路径。
- 词典新增 Reactor Crystal / リアクター結晶、Judgement Shot / 精査弾、Deduction Shot / 解明弾；更新 Simulation Shot / 推理弾的来源和说明，并可搜索跳转新指南。

## 图片与说明图

新增页面使用现有本地图片注册表及 GameImage 的响应式 AVIF/WebP/JPEG 管线，附双语说明；没有复制竞品图片或把宣传画当作玩法证据。新指南接入现有主题 OG / Twitter 图片，分别使用 launch、characters、combat 主题。

新增 `CurrencyDiagram.astro`：英日双语、可访问文本组成的原创兑换关系图，展示「160 结晶 → 三种弾任选其一」「1,600 结晶合计十次兑换」。无需额外大图请求，不生成虚构游戏界面。

## 本次核验的主要来源

- [官方英文 12 月 5 日总结](https://silverpalace.elementagames.com/en-us/newsDetail?id=228)
- [官方日文总结](https://silverpalace.elementagames.com/ja-jp/newsDetail?id=229)
- [官方预下载告知](https://x.com/SilverPalace_EN/status/2129187782744523076)
- [官方英文人物页：Lorin](https://silverpalace.elementagames.com/en-us/roles)
- [官方 8 月反馈](https://silverpalace.elementagames.com/en-us/newsDetail?id=107)，仅用于既有 Catalyst 等术语与开发计划。
- [社区 CBT2 装备资料](https://silverpalacegame.wiki/guides/equipment-system-overview/)，仅作注明来源的高层术语参考；日期存在不一致，数值、刷取与最优配装结论未采纳。

已检查官方总结中与奖励、兑换比率和招募相关的英日图文面板，没有声称逐帧完整观看节目或核验所有宣传面板。较旧官方资料保留原查证时间。完整出处与事实范围登记于 `src/data/sources.json`。

官方大图分析副本、裁剪文件与检查日志位于被 Git 忽略的 `artifacts/private/content-release-2026-12-06/`，不进入公开构建。既有 GSC 原始导出亦保留在私有目录。

## 验收结果

- `npm run check`：78 个文件，0 errors / 0 warnings / 0 hints。
- `npm test`：42 项通过。初轮暴露人物来源 ID 超过 24 字符的约束，已改为短 ID，未放宽校验。
- `npm run build`：内容与双语修订校验通过，生成 58 个 HTML；Pagefind 收入 54 页、2 种语言。构建校验通过 CSP、内部资源/链接、canonical、语言、草稿排除、sitemap 与术语来源检查。
- `git diff --check`：通过。
- Chrome 实际查看桌面首页与招募说明图；手机 390px 检查英日首页、总览和三类新指南；320px 检查英日首页、代码、装备、招募英文页与英日 Lorin 详情。检查到兑换码长标题在 320px 下溢出，已通过 H2 换行修复，复查无横向溢出。
- 实际点击首页到招募页、英日切换、日文代码页目录锚点，均成功。词典搜索「精査弾」显示对应条目与解释；最后的浏览器 error / warning 日志为空。

以上页面数属于构建与站内搜索，不能解释为 Google 已索引数量或搜索效果改善。

## 仍需正式服证据的后续项

1. 实际开服时刻、分平台预下载/存储要求、跨存档与账号细则。
2. 兑换码真实表单和领取截图；Mystery Unveiled 正式领取过程。
3. 各卡池完整概率、保底、继承与时间；装备正式名称、词条、升级费用和配装比较。
4. Lorin 完整技能、获取条件；主角正式个人名、选择及更改规则。
5. 开局一至两小时、日常流程、真实案件分级提示、复现路线、完整素材区间。

当前引用的发行日为 12 月 14 日。需要玩家实测的内容未用社区推测或占位数据补全。未来复核、实测和生产发布各有独立验收；本次没有创建自动化任务。

## 2026-12-10 预下载前夕与 3,500 万预约里程碑增量复核

- **官方核验范围**：2026-12-10 复核官方英日新闻列表（`en-us/news`、`ja-jp/news`）与主页（`en-us/home`），`id=228`/`id=229` 之后暂无新文章（`id=230`–`233` 为空），官网首页仍仅展示事前注册与四大商店按钮（Google Play、App Store、Epic Games Store、PS5），尚无 PC 直接下载按钮、精确预下载时刻、精确开服时刻或正式版配置/容量表。
- **官方 X 增量内容**：新增 [英文 3,500 万预约达成帖](https://x.com/SilverPalace_EN/status/2130875159691293065)（`official-35m-en`）与 [日文对应帖](https://x.com/SilverPalace_JA/status/2130875151625736624)（`official-35m-ja`）至 `src/data/sources.json`。确认全球全平台预约突破 3,500 万、里程碑奖励全部解锁并将于正式开服后通过**游戏内邮件**发放（Ounces ×80,000 / オンス×80,000、The Science of All Things: Volume III ×10 / 『万物の研究』発展×10、Simulation Shot ×20 / 推理弾×20、Cordelia | Delinquent / コーディリア・不良生徒），并重申 12 月 11 日预下载与 12 月 14 日全球上线。未登录状态下官方 X 仅可查看置顶与最近 5 条帖文，未将未核实社区传闻写入正文。
- **增量更新页面（4 组英日共 8 篇）**：`development-updates`、`launch-preparation`、`platforms-downloads`、`redeem-codes` 更新核验日期至 `2026-12-10`，补充 3,500 万里程碑邮件奖励、预下载前夕官网状态及与兑换码/事前活动的领取区分。
- **校验脚本扩展**：`scripts/verify-build.mjs` 与 `scripts/verify-deployment.mjs` 新增覆盖 `guides/redeem-codes`、`guides/gacha-currencies-banners`、`guides/equipment-system` 3 组共 6 个英日路由的站点地图、索引、规范地址、OG/Twitter 元数据及锚点校验。
- **生产发布与线上验收**：通过提交 `8b63a28` 推送至 `main` 触发 Cloudflare Pages 自动构建与发布。本地最终验收：`npm run check`（78 个文件 0 错误/警告/提示）、`npm test`（42 项通过）、`npm run build`（生成 58 个 HTML，Pagefind 收录 54 页、2 种语言，全部构建校验通过）。线上执行 `npm run verify:deployment -- https://silverpalaceguide.com` 全部 63 项检查通过（含新增 6 个指南路由、sitemap 收录、CSP 响应头、14 张主题分享封面、私有路由 404 及 6 项 `www` 301 跳转），生产页实测已包含 2026-12-10 复核内容。
