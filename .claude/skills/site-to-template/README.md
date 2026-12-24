# site-to-template

Claude Code skill:把一个你觉得好看的网站(给网址)抽象成 [Design Vault](https://github.com/kk-fenglai) 模板——设计提示词 + 原创 React/Tailwind 源码 + 可独立打开的 `preview.html`,打包成一个文件夹,过质量关卡后用「Upload template」工作流建草稿。

**只借视觉语言,不搬内容。** 颜色、字体、字号阶梯、间距、圆角阴影、区块骨架、动效参数、按钮形态可以学;对方的 HTML、CSS、文案、图片、logo、截图一律不进产物。

## 安装

```bash
git clone https://github.com/kk-fenglai/site-to-template ~/.claude/skills/site-to-template
claude mcp add playwright -s user -- npx -y @playwright/mcp@latest --isolated
```

需要 Playwright MCP;不用 WebFetch,因为拿不到计算后的样式和真实布局。

## 用法

```
/site-to-template https://example.com
/site-to-template https://example.com 只要页脚
/site-to-template https://example.com 拆成几个功能区模板
```

六步:问范围 → 采集(滚动探针、截图、DOM 提取、逐区块截图、悬停)→ 抽象成 `design-map.json`(模式 + 取舍 + 克制项)→ 按 `design-prompt-spec` 写 `prompt.md` → 只凭提示词重建 `App.tsx` 和 `preview.html` → `scripts/compare.js` 量化验收。

产物目录:

```
<domain>-<date>/
├── prompt.md          设计提示词(英文复刻提示词:Markdown 分节、写满数值,末尾有 Design constraints 禁令和 Acceptance check)
├── App.tsx            React + Tailwind v4 + motion/react + lucide-react
├── preview.html       单文件预览(Tailwind Play CDN,无外部图片)
├── design-map.json    中间产物
├── meta.json          标题 / 类型 / 分类 / 标签,上传工作流读它
└── README.md          上传命令、检查清单、替代说明、验收记录
```

## 文件

| 文件 | 作用 |
|---|---|
| `SKILL.md` | 流程主文件、版权红线、异常处理 |
| `references/capture.md` | Playwright 采集步骤 |
| `references/batch-sections.md` | 批量功能区模式:采集一次,勾选区块,每块各出一个功能区模板 |
| `references/extract.js` | 在页面里跑的 DOM 提取器:tokens、导航、区块骨架、按钮、样式表里的 `:hover` 规则。支持 oklab / oklch / lab 颜色 |
| `references/scroll-probe.js` | 边滚动边记录滚动揭示动画、吸顶、走马灯、视差线索 |
| `references/hover-probe.js` | 样式表跨域读不到时的悬停兜底 |
| `references/abstract-rules.md` | 保留 / 丢弃清单、换完字体重新量、原创文案与图片写法、模式与取舍、design-map 结构 |
| `references/prompt-template.md` | 提示词骨架与自检 |
| `references/preview-recipe.md` | `App.tsx` 与 `preview.html` 写法、motion → CSS 对照 |
| `references/verify.md` | 量化验收流程 |
| `references/upload-guide.md` | 输出目录、`meta.json`、README 模板 |
| `scripts/compare.js` | 对比原站和预览两份提取结果,打印 PASS / WARN 表、得分和「达标 / 未达标」结论(门槛 ≥ 98,未达标退出码 2) |

脚本里的本地路径(`C:\Users\davin\...`)是作者自己的 Design Vault 工程位置,换环境时改 `SKILL.md` 第 0 步的输出目录和项目路径即可。

## 致谢

采集流程和「截图是真相」「禁用形容词」「先找模式再写取舍」的做法借鉴自 [taste](https://github.com/senlindesign/taste-skill) skill。
