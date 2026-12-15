# Product Showcase Skill

给 Codex 一个 GitHub 仓库或本地软件项目，先拿到一屏官网方案。确认后，生成独立静态官网，或把产品介绍页接入现有网站。

[安装](#安装) · [使用示例](#使用示例) · [本地体验](#本地体验) · [设计参考](#设计参考)

## 它会做什么

- **核对产品事实**　从品牌配置、界面、源码和发布清单提炼卖点，保留项目现有名称和 Logo。
- **先确认，再开发**　用一屏展示定位、风格、页面顺序、演示方式和交付目标。
- **按功能取舍**　轻量工具突出单个任务，复杂产品优先使用真实截图、视频和工作流。只有存在足够独立价值时才加入更多功能。
- **让用户试一试**　适合简单操作的软件可使用本地示例、场景切换和分步教程。演示无需真实 API Key。
- **适配已有项目**　支持独立静态站和现有网站。已有项目沿用原技术栈，默认只做本地预览。

## 安装

在已安装 Git 的终端运行以下命令，或直接[下载 ZIP](https://github.com/Carti111/product-showcase-skill/archive/refs/heads/main.zip)。

```sh
git clone --depth 1 https://github.com/Carti111/product-showcase-skill.git
```

将仓库中的 [skills/product-showcase](skills/product-showcase) **整个目录**复制到下列任一位置。已有同名目录时，先备份自己的改动。

| 范围 | 安装后的入口文件 |
| --- | --- |
| 当前项目 | `<项目根目录>/.agents/skills/product-showcase/SKILL.md` |
| 当前用户 | `~/.agents/skills/product-showcase/SKILL.md` |

打开新的 Codex 会话，输入 `$product-showcase`。辅助脚本使用 Node.js 22 或更高版本，无需安装 npm 依赖。

## 使用示例

```text
$product-showcase 根据 https://github.com/owner/repo 制作中文独立官网。
```

```text
$product-showcase 为当前项目制作官网，参考 GitHub 风格，用真实截图展示编辑器。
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

| 风格 | 特点 |
| --- | --- |
| [Apple](https://getdesign.md/apple/design-md)（默认） | 留白、产品主体、蓝色操作按钮 |
| [Nike](https://getdesign.md/nike/design-md) | 大标题、高对比、全幅图像 |
| [MiniMax](https://getdesign.md/minimax/design-md) | 暗色背景、明亮点缀 |
| [OpenAI](https://getdesign.md/openai/design-md) | 黑白编辑式布局、宽幅媒体 |
| [GitHub](https://getdesign.md/github/design-md) | 网格、工程文档和终端示例 |

以上是五种内置基础主题。也可提供其他网址或截图作为设计参考。品牌名称仅用于说明风格，使用时请自行核实素材和商标授权。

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
