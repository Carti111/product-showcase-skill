# 独立站

默认用原生 HTML、CSS 和 JavaScript，产物零构建依赖，支持子路径。确认后，在选定的非公开工作目录准备 UTF-8 JSON。站点放到新的独立目录，避免写进上游项目。配置以 [示例](../examples/profile.json) 为格式参考，不可直接上线样例。

- 必填 name、tagline、action（label、href）。主入口为已核实的 HTTPS 网址或本页锚点，比如 #steps。无下载时用文档或安装步骤。style 默认 apple，可填写任意风格名。使用其他参考时，设置最接近的 baseStyle（apple、nike、minimax、openai、github），例如 `"style":"linear.app","baseStyle":"github"`。脚本仅生成基础布局并记录 data-reference。按选中的设计文档定制 index.html 和 page.css 的构图、字体、配色、间距和交互后再交付。
- logo、image 是相对配置文件的本地图像路径，限受信任的 PNG/JPEG/WebP/GIF。image 同时提供 alt。脚本不复制 SVG、远程文件或上级路径；需要 SVG 时核对安全、许可后单独接入。无合适素材则用可核实的终端输入或输出作为 preview 字符串。没有 Logo 时不伪造，直接排产品名。
- highlights、extras、faq 都是 [标题, 内容] 二元数组。补充功能不足三项自动省略，内容价值由你先判断。cases 是 [场景名, 输入, 输出] 数组。steps 是 [操作, 结果或指令] 数组。默认展示静态步骤；interactive 为 true 时提供分步阅读，适合简单教程。要真实呈现选择及结果，按确认方案扩展交互，单纯翻页不能替代模拟体验。
- 不需要的字段直接省略。没有事实支撑时不得补齐模板。notes 仅供本地留存，不输出。只发布生成目录。模板是可修改起点，自定义视频、工作流、安装包、品牌动效和复杂互动按需求补充。修改生成后文件时记录定制处，重复生成用新目录比对，避免覆盖。
- 可用锚点为 #highlights、#cases、#steps、#extras、#faq，仅在对应内容实际输出时有效。预览工具只服务静态页面、脚本、样式、图像、MP4 和 WOFF2，不提供目录索引或安装包。需要测试安装包时用目标项目的预览服务。
- 从任意目录运行以下命令，路径替换为实际值。先查看脚本符合团队规则。静态预览只绑定本机，端口可省略，用 Ctrl+C 停止。

```sh
node "SKILL_DIR/scripts/scaffold.mjs" "profile.json" "site"
node "SKILL_DIR/scripts/validate.mjs" "site"
node "SKILL_DIR/scripts/preview.mjs" "site" 4173
```
