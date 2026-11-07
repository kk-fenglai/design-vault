# Ventmere · Gear-Tile Renewable Energy Consultancy

来源:https://itprenewables.com/(仅记录出处;本模板为按其视觉语言重建的原创实现,不含对方的代码、文案或素材)
生成:2026-11-07,site-to-template(云端会话,没有 Playwright MCP:探针用 site-scout 的 run-probe.mjs 直跑;截图、i18n-check、make-cover 用改了启动参数的临时副本跑在自带 Chromium 上)

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`(或选「粘贴代码」把 preview.html 内容贴进去,能实时预览)
2. 第 2 步「基本信息」按 `meta.json` 填:类型 **行业整站模板**,分类 **其他**,标题 `Ventmere · Gear-Tile Renewable Energy Consultancy` / `Ventmere · 彩色齿轮拼块可再生能源咨询官网`,标签 `Coloured gear-tile hero, Off-white & black, Sticky orange sidebar, Expanding project list, Square corners & hairlines, Bilingual EN/ZH` / `彩色齿轮拼块首屏, 米白配黑, 吸顶橙色侧栏, 悬停展开项目列表, 直角与细线, 中英双语`,简介见 meta.json;封面选 `cover.webp`(列表卡片是 16:10 等大网格,不传封面卡片会退回运行整个网站的 iframe,很慢)
3. 第 3 步「提示词与源码」:把 `prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言选 tsx;点 **存为草稿**
4. 到 /admin/templates 打开草稿,看预览、提示词、源码三个标签页都正常再发布

## 页面结构

60px 顶栏(左 logo,右标语 + EN / 中文,不吸顶)→ 首屏:13 × 5 彩色齿轮拼块墙(每块是 SVG,占格子的 120%,相邻块重叠处用 `mix-blend-mode: multiply` 叠出深色齿缘),底对齐在「视口高 − 76px,至少 824px」的区域里,满宽;加载时从最下一行起逐块弹出旋入,悬停转 90° → 黄色简介横条(左 42px 细体标题,右 18px 细体段落 + 黑框按钮,两块分别贴左右边)→ 项目区:左侧 25vw 吸顶橙色侧栏(logo、四个 30px 大链接、可收起到 58px 的箭头、底部三个 19px 小链接)+ 右侧 66px「Projects」标题、47px 吸顶筛选条(点「All filters」展开 7 个筛选胶囊,可按标签筛项目)、5 行项目(每行 360px:42px 中粗标题 + 42px 细体副标题 + 胶囊标签 + 16:9 大图露出顶部;悬停行高变 540px,露出简介、Read more、Share)→ 黑色页脚(左栏 logo 与版权,右栏四等分链接 + 回到顶部圆按钮、带底线的大搜索框、11px 大写致谢文字)。

手机 390:顶栏右侧是 EN / 中文 + 「Menu」文字按钮(打开整屏橙色抽屉);标语移到顶栏下方 26px;拼块墙 4 × 6;简介横条上下排列,按钮满宽;侧栏隐藏,「Projects」变成满宽橙色标题条;项目行高度随内容,图片在简介前,Read more 满宽;页脚纵向排列,末尾一排白色齿轮。

## 替代说明

| 原站 | 本模板 |
|---|---|
| 字体 taurusGrotesk(商业 grotesk) | Inter 300 / 400 / 500(映射表:中性无衬线 → Inter) |
| 中文 | 气质表「中性无衬线、科技 / 咨询」行:标题和正文都用 Noto Sans SC 300 / 400 / 500;中文下 tracking 归零,`.zh-tight` 标题行高 1.3 |
| 首屏齿轮拼块(原站自有图形) | 自绘 SVG 齿轮形(切角方块 + 四边缺口,viewBox 120,自己的路径),6 色(粉 / 黄 / 绿 / 蓝 / 橙 / 深绿)按自己编排的固定图案排列;原站每次加载随机排列,这里写死以便提示词、源码、预览一致;同样用 multiply 让重叠处变深 |
| 首屏动效 | 原站探针没采到入场动画;按需求加了「从下往上逐块弹出 + 旋入」(0.5s,行间隔 0.08s、列间隔 0.03s)和悬停转 90°(0.7s),「减少动态效果」时关闭 |
| 原站 logo(点阵图标 + 字标) | 自绘 2 × 2 小八角形图标 + 字标 Ventmere |
| 项目照片(原站真实项目) | Lorem Picsum 风景照(海岸、河谷、山顶、丘陵、松林) |
| 项目、标签、文案、办公地点、年份 | 全部重写:虚构公司 Ventmere(1984 年起)、五个虚构项目、六个筛选标签 |
| 原站侧栏默认状态 | 原站侧栏在探针里出现过「收起 58px」和「展开 25vw」两种状态;整页截图是展开的,按「截图为准」默认展开,保留收起箭头 |
| 原站筛选弹层 | 改为在筛选条里展开一排胶囊,可真实筛选(原站筛选面板内容未采集) |
| 原站 Share 弹出社交按钮 | 只做 Share 按钮,点击显示 1.5 秒「Link copied」(不调用剪贴板,预览在沙箱 iframe 里) |
| 原站手机页脚的大 logo 图形 | 一排 12 个白色齿轮(4 列) |

需要选择时按「最接近原站」定:首屏和黄色横条在宽屏下满宽(原站 1920 / 2560 都是满宽),项目行 360px、悬停 +180px 照原站,按钮直角(原站截图是直角)。

## 素材来源

| 位置 | 地址 | 作者 / 许可 |
|---|---|---|
| 项目 1(海岸礁石) | `https://picsum.photos/id/16/1600/900` | Paul Jarvis — https://unsplash.com/photos/gkT4FfgHO5o |
| 项目 2(绿色河谷) | `https://picsum.photos/id/28/1600/900` | Jerry Adney — https://unsplash.com/photos/_WiFMBRT7Aw |
| 项目 3(蓝天白云下的山顶) | `https://picsum.photos/id/54/1600/900` | Nicholas Swanson — https://unsplash.com/photos/d19by2PLaPc |
| 项目 4(干旱丘陵) | `https://picsum.photos/id/46/1600/900` | Jeffrey Kam — https://unsplash.com/photos/Nzw3HHsNHYU |
| 项目 5(海边松林) | `https://picsum.photos/id/10/1600/900` | Paul Jarvis — https://unsplash.com/photos/6J--NXulQCs |
| 齿轮拼块、logo、页脚白色齿轮 | 内联 SVG(自绘) | — |
| 图标 | lucide(ChevronLeft、ArrowUp) | ISC |

照片均为 Unsplash License(经 Lorem Picsum)。五张都按 600px 宽逐张看过:没有品牌标志、店招或可读文字(54 号山顶上有几个很小的人影,不可辨认)。

## 检查清单

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react、lucide-react),并提到 EN / 中文 切换
- [x] 字体有 Google Fonts 链接,并指定了 Tailwind 变量 `--font-sans`
- [x] 每个特殊视觉效果都有可直接粘贴的 CSS(齿轮拼块的叠底、入场、悬停旋转、中文排版规则、减少动态)
- [x] 每个素材位置都有完整地址("must be exactly these URLs");齿轮给出完整 path 和逐行图案字符串
- [x] 每个区块都有容器类名、布局类名、内容原文
- [x] 所有动画都有具体参数(拼块 0.5s + 错开公式、悬停 0.7s、行展开 500ms、图片淡入 0.5s、侧栏 500ms、按钮 100ms;每段写明有无入场 / 滚动揭示 / 悬停)
- [x] 所有图标都写了 lucide 组件名和尺寸
- [x] logo 是完整 SVG 代码
- [x] 全文没有形容词式描述、没有相对引用、没有二选一(禁用词计数 0,对方域名计数 0;标题原写 cleaner 触发禁用词,已改为 low-carbon)
- [x] 不看任何截图,仅凭文字就能还原页面(App.tsx 与 prompt.md 一一对应;中文字典 55 条,prompt / App / preview 三处一致)

## 验收记录

- compare.js 最终得分(编译后的 preview.html,**按序号**):**100 / 100(72 / 72 项通过),结论:量化达标**,没有 WARN,没用 `--map` / `--pinned`(原站 sticky 只有侧栏 900px 和筛选条 47px,不是钉屏站)
  - 各轮:83(项目行的 grid 包在 article 里,被当成区块读到 769px 高、角色变 content;页脚回顶按钮在 nav 里使列数读成 1;手机页脚列数 2)→ 100(article 本身做 grid、回顶按钮移出 nav、手机版权行改 12 栏)→ 99(为宽屏满宽去掉 1408px 上限后,致谢文字的 929px max-width 被读成容器宽度)→ 100(改用右内边距,编译后重打)
  - 对比项:色板(页面 #f3f4f1;背景 #f97101 / #000000 / #f3f4f1;文字 #000000 / #ffffff;强调 #f3f4f1 / #000000)、字号阶梯(h1 42/500、h2 42/300、body 18/300、button 13 vs 14 在 ±12% 内)、容器 1408px、页面总高 3554 vs 3561、9 个区块的角色(other、cta、other、cta×5、cta)/ 列数(13、2、1、12×5、4)/ 高度(824、211→241、196、360×5、311→329)/ 动效、主按钮 38px 直角 #f3f4f1 有悬停、次按钮 50px 直角透明有悬停、最常用圆角 9999px、无阴影、无渐变、手机导航不报菜单按钮(两边一致)、手机 8 块列数(4、12×7)、手机 h1 30px
- 未比较项:h3、small(原站都没有)。手量补充:首屏没有标题(两边一致);最显眼的项目标题 42px / 500,副标题 42px / 300,两边一致;「Projects」大标题 66px / 300 两边一致
- 滚动揭示:原站 2 组(opacity 0→1、0.5s cubic-bezier(.4,0,.2,1));预览 5 组(每张项目图一组,同参数),没有位移类入场
- 交互实测:EN / 中文 → `html[lang=zh-CN]`、`<title>` 变中文、`localStorage.lang=zh`、刷新后仍是中文、切回 EN 还原;行悬停展开到 540px 并露出简介和两个按钮;「All filters」展开筛选,选 Wind 后只剩 1 行,选 All 恢复;侧栏收起到 58px、再点恢复 360px;Share 点击后显示「Link copied」;手机 Menu 打开整屏橙色抽屉,Close 关闭;回到顶部按钮平滑滚动
- i18n-check(编译后):1440 / 390 × en / zh **全部通过**(放行 Ventmere、© 2026 Ventmere)。中文首屏、项目区密集段、页脚截图都看过,无重叠和难看断行;页脚「Site built in-house」两行折行,已缩短为「Built in-house / 自主搭建」
- 字体实测:document.fonts 里 Inter 300/400/500、Noto Sans SC 300/400/500 均为 loaded
- 手机 390 并排:原站与预览首屏都是「logo + 菜单 → 大号标语 → 4 列拼块墙 → 黄色横条」;中段项目行(图片 → 简介 → 满宽 READ MORE)和页脚看过,无横向溢出(scrollWidth 390),按钮文字不折行
- 宽屏:原站 1920 拼块墙满宽 1888px、格子 141px,2560 满宽 2528px、格子 189px;本模板 1920 满宽 1920px(含 16px 边距)、格子 145px,2560 格子 194px;项目标题 x 两边都是 512 / 672(侧栏 25vw)。原站拼块墙在 1920 下贴着视口底部,本模板墙区高度取「视口 − 76px」,同样贴底
- preview.html 外部请求:fonts.googleapis.com、fonts.gstatic.com、picsum.photos、fastly.picsum.photos;编译后已无 cdn.tailwindcss.com;无控制台错误;无对方域名请求
- 封面:make-cover 截首屏 1440×900 → 1200×750 webp(41 KB),完整的顶栏 + 拼块墙,入场动画已播完;首屏没有照片和标题(忠于原站设计)
- 临时文件:原站截图、探针数据和临时脚本只放在会话 scratchpad 的 `site-capture/` 下,交付后整目录删除(未用 cleanup-temp.py,按任务要求直接 rm)
