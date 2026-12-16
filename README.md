# Product Showcase Skill

给 Codex 一个 GitHub 仓库或本地软件项目，先拿到一屏官网方案。确认后，生成独立静态官网，或把产品介绍页接入现有网站。

[查看百问官网](https://soft.turan.design/baiwen/) · [安装](#安装) · [使用示例](#使用示例) · [本地体验](#本地体验) · [浏览 133 种设计参考](skills/product-showcase/references/catalog.md)

## 实例 · 百问

[百问](https://soft.turan.design/baiwen/) 可以把同一个问题同时发给多个 AI，在一个窗口里并排比较回答。

在百问项目中，可以这样交代任务。

```text
$product-showcase 给百问做一个 Apple 风格的中文官网。
首屏把 Logo 和产品名放在同一行，让用户一眼看懂怎么同时问多个 AI。
用一道示例题教用户选服务、发问题、比较回答，最后提供 Windows 下载。
```

[查看百问方案](skills/product-showcase/examples/baiwen.md) · [打开线上页面](https://soft.turan.design/baiwen/)

## 它会做什么

- **核对产品事实**　从品牌配置、界面、源码和发布清单提炼卖点，保留项目现有名称和 Logo。
- **先确认，再开发**　用一屏展示定位、风格、页面顺序、演示方式和交付目标。
- **按功能取舍**　轻量工具突出单个任务，复杂产品优先使用真实截图、视频和工作流。只有存在足够独立价值时才加入更多功能。
- **让用户试一试**　适合简单操作的软件可使用本地示例、场景切换和分步教程。演示无需真实 API Key。
- **适配已有项目**　支持独立静态站和现有网站。已有项目沿用原技术栈，默认只做本地预览。

## 安装

推荐一次安装 **Product Showcase 和 [Taste](https://github.com/Leonxlnx/taste-skill)**。准备 Git 和 Node.js 22+，在终端运行以下命令。

```sh
git clone --depth 1 https://github.com/Carti111/product-showcase-skill.git
node product-showcase-skill/install.mjs
```

默认安装到当前用户的 `~/.agents/skills/`。安装器会保留已有版本，也会检查 Codex 用户技能目录。缺少 Taste 时从上游下载 [2.5.1 固定版本](https://github.com/Leonxlnx/taste-skill/tree/952435f63acece7d2fcb4b4d3c1786c1c43603e0/skills/taste-skill)，保留其 MIT 许可。已装 Product Showcase 的用户也可以运行此命令补装 Taste。

只给某个项目安装时，改用 `node product-showcase-skill/install.mjs --project "项目路径"`。此模式只检查该项目的 `.agents/skills/`，方便团队共用。安装后打开新的 Codex 会话，输入 `$product-showcase`。

**直接复制目录、从 ZIP 解压或用第三方工具单独安装 Product Showcase 都不会触发安装器。** 离线可手动复制 [skills/product-showcase](skills/product-showcase) 到下列位置，并使用内置设计基准。

| 范围 | 安装后的入口文件 |
| --- | --- |
| 当前项目 | `<项目根目录>/.agents/skills/product-showcase/SKILL.md` |
| 当前用户 | `~/.agents/skills/product-showcase/SKILL.md` |

### 运行环境

| 项目 | 用途 |
| --- | --- |
| Node.js 22+ | 安装器、静态站辅助脚本和 Taste 检查，无需另装 npm 包 |
| Chrome、Edge 或 Chromium | Taste 真实浏览器验收，找不到时可设置 `CHROME_PATH` |
| FFmpeg | 可选，用于部分媒体处理 |
| awesome-design-md、Apple HIG、SwiftUI 文档 | 在线设计参考，无需安装。离线可使用内置五套基础主题 |

安装器只安装两个 Skill，不安装系统软件。已有网站仍按原项目要求安装构建依赖。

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
└── scripts/      项目分析、页面生成、检查与本机预览
```

## 致谢与许可

设计方法参考 [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md)、[Apple Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/) 和 [SwiftUI](https://developer.apple.com/documentation/swiftui/)。在已安装 `design-taste-frontend` 的环境中可结合其设计与验收流程使用。

本仓库原创内容采用 [MIT License](LICENSE)。外部参考资料、第三方软件、商标和素材保留各自的权利与许可。
