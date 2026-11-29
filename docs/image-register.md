# 图片台账

更新日期：2026-11-22。

2026-11-21 从站点所有者提供的 12 张图片中选用 5 张游戏配图，保存在 `src/assets/game/`。2026-11-22 加入用户提供的英文 logo，并从最新一批 7 张图片中选用 2 张内页配图，当前共 7 张游戏配图。图片不依赖下载目录或远程图床。游戏场景、宣传素材和游戏字标不作为攻略验证、角色数值或地图数据的证据，也不声明为网站原创。原始发布 URL 和授权条款未随文件提供，台账如实记录为用户提供，不编造官方素材来源链接。

| 代码 ID / 仓库文件 | 提供的原文件 | 尺寸 | 使用位置 |
| --- | --- | --- | --- |
| `detective` / `detective-scene.jpg` | `3ae4043903b25b0ac443b70209ce4c06.jpg` | 1920 × 1080 | 英日首页主视觉 |
| `parlour` / `parlour-scene.jpg` | `images (7).jpeg` | 690 × 445 | 首页案件入口、案件页侧栏 |
| `city` / `city-detective.jpg` | `images (2).jpeg` | 596 × 335 | 首页探索入口、探索页侧栏 |
| `collage` / `detective-collage.jpg` | `images (6).jpeg` | 554 × 554 | 首页素材规划入口、指南索引侧栏 |
| `launch` / `global-launch.jpg` | `images (4).jpeg` | 596 × 335 | 英日上线准备文章 |
| `portrait` / `parlour-portrait.png` | `11111.png` | 1624 × 1732 | 英日角色资料页的完整竖版配图；暖色人物场景，不推断角色身份 |
| `closeup` / `golden-closeup.jpg` | `1116.jpeg` | 739 × 415 | 英日“分级提示阅读说明”侧栏；完整横版近景 |
| `public/images/silver-palace-wordmark-en.webp` | `logo en.webp` | 480 × 480 | 英日所有页面的页头、页脚；另附 INDEPENDENT GUIDE 副标识 |

## 呈现规则

- 使用 `src/components/GameImage.astro` 和 Astro 图片管线，生成 AVIF、WebP 与 JPEG 回退版本。构建时压缩、生成多个宽度，所有请求同源。
- 不放大生成超过原图宽度的资源；首页高清横图最大输出宽度为 1440px。小图保持原有清晰度，不添加锐化或虚构细节。
- 设置固有宽高与 `sizes` / `srcset`；主视觉优先加载，其余图片延迟加载。卡片和主视觉使用 CSS 裁切，原文件保留完整。
- 信息性图片提供英日替代文字。功能卡片已有完整标题与说明，配图使用空替代文字，避免重复朗读。
- 发售海报完整呈现，不裁掉日期；具体时间与平台信息仍以文章引用的文字来源为准。
- 英日两版共用图像资源，替代文字和配图说明分别本地化。英文站名、独立站标与非官方声明保留。
- 英文字标原文件约 5.4 KB，主体约 440 × 68px，适合当前最大 228px 的展示宽度。`SiteBrand.astro` 用 SVG 视口排除大幅空白，原文件字节不变；正片叠底使白底与纸色背景融合。页头、页脚共用组件，链接提供英日可访问名称。浏览器小图标继续使用本站原创图标。

## 未采用

中文 `logo.jpeg` 不替换英语主品牌。重复裁切、低分辨率竖版人物图暂不使用。`2.png` 与已选素材的风格、角色关联不够明确，不标注或推断其角色身份。

图片没有经过生成式重绘。此轮未变更域名 DNS，发布沿用 GitHub → Cloudflare Pages。

## 验收记录

- `npm run check`：34 个文件，0 错误、0 警告。
- `npm test`：既有 6 项工具与数据测试通过。
- `npm run build`：30 个页面、24 个英日搜索页面，现有链接、CSP、语言和 sitemap 检查通过。
- 额外核对 40 个图片候选资源（39 个栅格版本及站标）：文件均存在，所有图片具有宽高与替代文字属性。
- 桌面首页、发售指南与英日窄屏已浏览器复核；390px iframe 的实际内容宽度为 375px，滚动宽度也是 375px；功能卡片配图宽度与卡片内宽一致。
- 主视觉的 `sizes` 按封面裁切后的实际分辨率需求计算，避免窄屏高度撑满时误选过小图片。移除首页淡入动画，首屏图文直接显示。
- 截图：`artifacts/screenshots/images-home-en.jpg`、`images-mobile-en-ja.jpg`、`images-mobile-cards.jpg`。

## 后续图片缺口

首页与通用内页配图已足够，英日社交分享封面也已完成。下一批优先补充首个真实案件的线索与界面截图、探索任务的定位及步骤图、材料图标。具体要求与开发顺序见 [下一阶段任务](next-phase-plan.md)。

## 2026-11-22 英文字标验收

- `npm run check`：35 个文件，0 错误、0 警告；既有 6 项测试通过；生产构建 30 页通过资源、CSP、语言与 sitemap 检查。
- 桌面页头、页脚显示新字标，副标识为 INDEPENDENT GUIDE；原始白边由展示视口处理，不重绘 logo。
- 320px 英语与日语、390px 日语 iframe 复核通过，实际 305px / 375px 内容宽度与滚动宽度一致；最窄日语页头的字标与操作区仍有约 12px 间隔。
- 本次截图：`artifacts/screenshots/logo-home-en.jpg`、`artifacts/screenshots/logo-mobile-en-ja.jpg`。临时响应式测试文件不进入源码或部署。


## 2026-11-22 分享封面

- `public/images/social/default-en.jpg`、`default-ja.jpg`：各 1200×630，本站原生排版，包含英文品牌、语言说明和非官方身份；不使用未经核验的游戏内截图。
- 可编辑 SVG 源文件：`assets/social/default-en.svg`、`default-ja.svg`。
- 全站默认 OG/Twitter 大图按页面语言选择；规范 URL 使用正式域名。域名 DNS 生效前，平台无法完成这些正式 URL 的图片抓取验收。
- 后续攻略截图使用独立台账 `src/data/evidence-images.json`，发布前必须记录来源、版本、尺寸、英日说明和剧透级别。现有装饰配图不作为玩法证据。

## 2026-11-22 第二批内页配图

- 采用 `11111.png`、`1116.jpeg`，原文件完整复制到仓库，SHA-256 与用户文件一致。共享 `GameImage.astro` 生成 AVIF、WebP 和 JPEG 回退，不重绘、不放大原图。
- 角色页竖图保留完整比例，桌面跟随侧栏宽度；窄屏最大外框宽 360px，排在资料说明之后。英日研究状态与 noindex 保持准确。
- 提示说明的横图放在文章侧栏，移动端排在正文之后，避免阻断阅读。图片及图注跟随页面语言，未使用图片推断案件、角色名字或技能。
- 原 PNG 约 1.6 MB，仅作为构建源文件；竖图 360/640px AVIF 约 11/23 KB，横图 360/640px AVIF 约 7/16 KB。浏览器根据视口选择资源。
- `11114.jpeg`（554×554）和 `11116.jpeg`（545×563）留作后续角色内容备选，此轮未引入仓库。`11115.jpeg` 与双人插画重复；`11113.jpeg` 仅 264×352；`11112.jpeg` 带主观评价英文文字，因此均未采用。
- 本地检查：48 个 Astro 文件无错误/警告/提示，16 项既有测试通过，构建 30 个页面、Pagefind 24 页。新图片共生成 21 个资源版本，资源路径、固有尺寸及英日替代文字已检查。
- 浏览器复核：320px iframe 实际内容宽/滚动宽均为 305px，390px iframe 均为 375px；角色页和提示指南的英日页面无横向溢出。两张图片完整呈现，英日图注正常。
- 私有测试页面只用于本地检查，已从构建目录移除，不提交仓库。截图保存在 `artifacts/private/new-images-*.jpg`，发布沿用 GitHub → Cloudflare Pages。


## Official character portraits — 22 November 2026

Added 21 small identification portraits from Elementa’s official character page: two Detective identities and 19 other characters. Mapping follows the page’s character ID / portrait references, rather than visual guesses from the owner-supplied illustrations. Original URLs, local paths and SHA-256 hashes are recorded in `docs/official-character-portraits.json`.

Astro generates 76×76 WebP derivatives (roughly 2–3 KB each) with explicit dimensions and lazy loading. Used next to visible names in the EN/JA directory and profile comparison. Portraits have empty alt text because the adjacent heading supplies the identity. Copyright remains with the respective game rights holders. These illustrations are not gameplay evidence.

## 2026-11-29：正文配图与主题分享封面

从本轮 16 张用户附件中选用 3 张，来源原图哈希、入库文件哈希、尺寸和处理方式见 `docs/image-intake-2026-11-29.json`。原始来源 URL 和授权条款未提供，登记为未知；不推断图片最初发布地址。

| ID / 文件 | 尺寸 | 新增位置 |
| --- | --- | --- |
| `ensemble` / `silver-palace-detective-ensemble.jpg` | 1920×1042 | 英日游戏总览正文末、人物目录主角介绍、事前活动指南侧栏；总览/人物/活动分享封面 |
| `cynthia` / `cynthia-ii-moonlit-court.jpg` | 1920×1080 | 英日人物目录 Cynthia II 卡片，保留完整画面、游戏标识和 © Elementa |
| `skyline` / `silvernia-skyline.jpg` | 739×415 | 英日探索页正文、新手/平台指南侧栏；探索分享封面 |

- 复用既有 `detective`、`city`、`collage`、`parlour` 为战斗、モーグ街区、素材规划、推理活动指南补图。新建配图位置覆盖 8 篇指南及人物/探索页，共 20 个英日页面、22 处图片位置。
- 这些图片用于人物和世界观的视觉介绍，不作为机制、可玩名单或实测路线证据。图片中出现的文字不构成任务指令。
- UID、测试账号画面、视频作者字幕、过小素材及重复宣传图没有入库；未擦除第三方水印后使用。新增三图没有裁切、放大或 AI 重绘。
- 所有正文配图走 Astro `Picture`：AVIF、WebP、JPEG 回退；明确尺寸、`srcset`、`sizes`、英日 alt 和说明；新增配图均懒加载。群像最大输出 1200px、Cynthia 卡片最大 960px、城市远景不超过原生 739px。现有首页 LCP 图继续使用原先的优先加载设置。
- 六种分享主题：总览、人物、探索、战斗、上线准备、事前活动，英日各一套，共 12 张 JPEG、每张 1200×630、约 63–82 KB。游戏原图完整置入封面，保留官方标识；模板附带非官方身份说明。
- 封面配置在 `src/data/social-images.json`，28 个英日页面的主题对应在 `src/data/social-routes.json`；其他页面保留通用封面。Base 同步输出 OG/Twitter 图片、图片说明及尺寸。可索引页面允许 `max-image-preview:large`，搜索页和预览环境继续 noindex。
- 可编辑封面源在 `assets/social/`；执行 `npm run images:social` 可重新生成已提交的 `public/images/social/` 图片。SVG 使用本地相对图片引用，不内嵌重复的大图数据。
