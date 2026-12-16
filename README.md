# Product Showcase Skill

把 GitHub 仓库或本地项目交给 Codex，生成带有**产品演示、上手教程和下载入口**的独立官网。

[安装](#安装) · [查看百问完整案例](examples/baiwen/README.md) · [浏览 133 种设计参考](skills/product-showcase/references/catalog.md) · [使用示例](#使用示例)

## 百问 · 一个问题，三种回答

> 用 Apple 风格给百问做一个中文官网。让访客一眼看懂怎么同时问多个 AI，下载前能自己试一遍。

首屏用「给一家只在雨天开门的书店取个名字」这道题，把三家 AI 的示例回答并排放在一起。

[![百问首屏，同一个书店取名问题，三栏并排展示不同回答](examples/baiwen/preview.jpg)](examples/baiwen/README.md)

**[查看完整页面](examples/baiwen/README.md)** · [运行交互示例](examples/baiwen/README.md#本地运行) · [查看制作方案](skills/product-showcase/examples/baiwen.md)

### 下载前，先走一遍核心操作

访客可以取消勾选一家服务，选一道改写通知的题，再放大其中一条回答。教程用本地示例演示整个过程，无需登录或填写 API Key。

[![三步交互教程动图，选择两家 AI、切换问题、发送示例、放大和还原回答](examples/baiwen/tutorial.gif)](examples/baiwen/README.md#本地运行)

### 换个场景，看看它能帮你做什么

怎么给孩子解释月亮总跟着人走？订单查询太慢，先查哪里？冰箱里只有三样食材，晚饭做什么？切换场景时，问题和三栏回答一起更新。

[![学习研究、内容创作、编程开发、日常生活四种场景切换演示](examples/baiwen/scenarios.gif)](examples/baiwen/README.md)

### 把卖点画出来

一条输入分成三路，表示同时发送。中间一栏变宽，表示可以调整阅读空间。百问的四个核心能力，各用一个界面细节讲清楚。

[![百问功能图解，同时发送、并排比较、调整分栏宽度和沿用已有账号](examples/baiwen/benefits.png)](examples/baiwen/README.md)

## 换成你的项目

1. **读项目。** 从源码、界面和发布清单核对品牌、真实功能、支持平台和下载地址。
2. **先看方案。** 用一屏确认卖点、风格、页面顺序和演示方式。[看看百问的方案](skills/product-showcase/examples/baiwen.md)
3. **按产品选展示方式。** 简单操作可以做成交互教程，复杂工作流优先用真实截图或视频。功能少的产品只保留关键板块。
4. **交付可运行页面。** 生成独立静态站，或接入已有项目。用 Taste 检查版式和文案，再实测导航、演示和下载入口。

## 安装

**只需安装 Product Showcase。** 设计规范、素材和验收脚本已包含在同一个目录中，无需联网补装 Taste。

1. [下载仓库 ZIP](https://github.com/Carti111/product-showcase-skill/archive/refs/heads/main.zip) 并解压，找到 [skills/product-showcase](skills/product-showcase)。如果收到的是单独的 `product-showcase.zip`，解压后直接使用其中的 `product-showcase` 文件夹。
2. 把整个 `product-showcase` 文件夹复制到下表任选一处，保留 `vendor/`。升级前先备份自己的改动。
3. 新开 Codex 会话，输入 `$product-showcase 给当前项目做一个中文官网`。

也可以把压缩包交给有文件操作权限的 Codex，告诉它「把包里的 product-showcase 完整安装到当前项目的 .agents/skills 下」。

| 范围 | 安装后的入口文件 |
| --- | --- |
| 当前项目 | `<项目根目录>/.agents/skills/product-showcase/SKILL.md` |
| 当前用户 | `~/.agents/skills/product-showcase/SKILL.md` |

### 运行环境

| 项目 | 用途 |
| --- | --- |
| Node.js 22+ | 静态站辅助脚本和 Taste 检查，无需另装 npm 包 |
| Chrome、Edge 或 Chromium | Taste 真实浏览器验收，找不到时可设置 `CHROME_PATH` |
| FFmpeg | 可选，用于部分媒体处理 |
| awesome-design-md、Apple HIG、SwiftUI 文档 | 在线设计参考，无需安装。离线可使用内置五套基础主题 |

讨论方案时不加载 Taste。确认制作后优先使用环境中已有的完整版本，否则使用内置版本。已有网站仍按原项目要求安装构建依赖。

## 使用示例

```text
$product-showcase 根据 https://github.com/owner/repo 制作中文独立官网。
```

```text
$product-showcase 为当前项目制作官网，参考 GitHub 风格，用真实截图展示编辑器。
```

```text
$product-showcase 给这个协作工具做独立官网，参考 Linear，用一个任务从创建到完成的过程演示产品。
```

```text
$product-showcase 只改现有官网首屏，让 Logo 和产品名左右并排，保留下载地址。
```

第一次制作时，先阅读并确认方案。可以回复“就这样”，也可以说“换成 MiniMax 风格，保留截图，开始制作”。[查看一份简短方案](skills/product-showcase/examples/baiwen.md)。

## 本地体验

从仓库根目录运行，使用随附的虚构 CLI 配置快速查看生成结果。

```sh
cd skills/product-showcase
node scripts/scaffold.mjs examples/profile.json ../../demo-site
node scripts/validate.mjs ../../demo-site
node scripts/preview.mjs ../../demo-site 4173
```

打开 [http://127.0.0.1:4173](http://127.0.0.1:4173)，按 Ctrl+C 停止预览。生成器只写入新目录，再次运行请换一个目录。发布时仅使用生成目录，保留必要的版权和第三方许可。

**配置自己的页面**　复制 [profile.json](skills/product-showcase/examples/profile.json)，按[字段说明](skills/product-showcase/references/standalone.md)填写产品名、宣传语、主操作和需要的板块。可通过 `node scripts/analyze.mjs <本地项目路径>` 提取候选品牌信息。项目分析、内容决策和定制开发由 AI 助手完成，脚本负责本地文件处理。生成的静态站无需后端。

## 设计参考

**[按 11 个分类浏览 133 个设计参考](skills/product-showcase/references/catalog.md)** · [上游最新目录](https://github.com/VoltAgent/awesome-design-md#collection)

可以直接点名品牌，也可以发网址或截图。没有偏好时默认 Apple，方案会根据产品推荐少量合适的方向。确认后只读取选中的设计文档。

| 产品方向 | 可参考的风格 |
| --- | --- |
| AI 对话与搜索 | Claude、Gemini、DeepSeek、Perplexity |
| 开发工具 | Cursor、Vercel、Supabase、Raycast |
| 效率与协作 | Linear、Notion、Todoist、Loom |
| 设计与创作 | Figma、Framer、Webflow、Sketch |
| 媒体与硬件 | Spotify、DJI、PlayStation、Tesla |
| 金融与电商 | Stripe、PayPal、Shopify、Airbnb |

### 离线可用的五套基础主题

| 风格 | 特点 |
| --- | --- |
| [Apple](https://getdesign.md/apple/design-md)（默认） | 留白、产品主体、蓝色操作按钮 |
| [Nike](https://getdesign.md/nike/design-md) | 大标题、高对比、全幅图像 |
| [MiniMax](https://getdesign.md/minimax/design-md) | 暗色背景、明亮点缀 |
| [OpenAI](https://getdesign.md/openai/design-md) | 黑白编辑式布局、宽幅媒体 |
| [GitHub](https://getdesign.md/github/design-md) | 网格、工程文档和终端示例 |

其他风格由 Codex 根据选定参考定制构图、排版和交互。目录中的链接是设计参考，只有上表五套随附现成的 CSS。保留自己的产品品牌，使用素材时请核实授权。

## 目录

```text
skills/product-showcase/
├── SKILL.md      工作流程与确认规则
├── agents/       Codex 展示配置
├── assets/       HTML、CSS 和交互脚本
├── examples/     方案示例与演示数据
├── references/   产品分析、内容取舍、设计与站点接入
├── scripts/      项目分析、页面生成、检查与本机预览
└── vendor/taste/ 内置设计规范、素材库与验收脚本
```

## 致谢与许可

设计方法参考 [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md)、[Apple Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/) 和 [SwiftUI](https://developer.apple.com/documentation/swiftui/)。

内置 [Taste 2.5.1](https://github.com/Leonxlnx/taste-skill/tree/952435f63acece7d2fcb4b4d3c1786c1c43603e0/skills/taste-skill)，版权归 Leonxlnx 所有，遵循 [MIT 许可](skills/product-showcase/vendor/taste/LICENSE)。

本仓库原创内容采用 [MIT License](LICENSE)。外部参考资料、第三方软件、商标和素材保留各自的权利与许可。
