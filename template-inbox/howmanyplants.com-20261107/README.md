# Sill & Sprout · Bookshelf Wordmark Plant Care Guide

来源:https://howmanyplants.com/(仅记录出处;本模板为按其视觉语言重建的原创实现,不含对方的代码、文案或素材)
生成:2026-11-07,site-to-template(云端会话,没有 Playwright MCP:探针用 site-scout 的 run-probe.mjs 直跑;截图、i18n-check、make-cover 用改了浏览器启动参数的临时副本跑在自带 Chromium 上)

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`(或选「粘贴代码」把 preview.html 内容贴进去)
2. 第 2 步「基本信息」按 `meta.json` 填:类型 **行业整站模板**,分类 **教育**,标题 `Sill & Sprout · Bookshelf Wordmark Plant Care Guide` / `Sill & Sprout · 书架字标植物养护指南`,标签 `Cream & olive, Line-drawn shelves, Giant wordmark, Typewriter headings, Geometric SVG plants, Bilingual EN/ZH` / `米白配橄榄绿, 线描书架, 巨型字标, 打字机标题, 几何 SVG 植物, 中英双语`,简介见 meta.json;封面选 `cover.webp`(列表卡片是 16:10 等大网格,不传封面卡片会退回运行整个网站的 iframe,很慢)
3. 第 3 步「提示词与源码」:把 `prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言选 tsx;点 **存为草稿**
4. 到 /admin/templates 打开草稿,看预览、提示词、源码三个标签页都正常再发布

## 页面结构

58px 促销条(打字机斜体 + 两个嫩芽图标 + 下划线链接,1px 墨色底线)→ 96px 顶栏(三栏:三个大写链接各带手绘标记——蓝色波浪线 / 橄榄色粗条 / 淡紫高亮;居中打字机字标 h2;右侧珊瑚色手绘圈「Seed Club」、青色搜索、EN / 中文;不吸顶)→ 首屏六层书架:每层 168px、间距 48px、4px 橄榄色描边、米白底、左侧橄榄色书挡、172px 巨型字母 SI / LL / & / SPR / OU / T(拼成 SILL & SPROUT),架子线画在字母上面穿过,上面摆扁平橄榄色剪影(书、花瓶、果盘、台灯、台阶、拱形)和彩色几何植物(圆叶、剑叶、垂枝),植物可以伸出层框;第二层的垂枝植物随鼠标左右摆动 ±4° → 四段左右交替的「插画 + 白卡」(卡片 510px 宽,36px 打字机标题、20px 正文,按钮半悬在卡片下沿、6px 橄榄色硬投影)→ 深青 #025050 页脚(订阅 + 三列链接 + 版权 + 青柠色叶子出血到右下角)。

手机 390:促销条换短句;顶栏 56px 只留菜单按钮(三条彩色波浪线,点开下拉菜单)、22px 字标、搜索图标、EN / 中文;书架每层 88px、字母 68px,和字母相撞的几件摆设隐藏;内容区变单列,插画在上、卡片在下;页脚两列。

## 替代说明

| 原站 | 本模板 |
|---|---|
| 标题字体 Hellenic Typewriter(自定义打字机字体) | Courier Prime 400 / 700 / 斜体(Google Fonts,表里没有,按「打字机衬线」挑最接近且有真斜体的) |
| 正文字体 Chromatica(商业几何无衬线) | Outfit 400 / 500(几何无衬线,圆形字碗) |
| 中文 | 气质表「手作、文艺、生活方式」行:打字机类文字(字标、卡片标题、按钮、页脚正文)回退到 LXGW WenKai,无衬线文字回退到 Noto Sans SC 400 / 500;卡片标题中文行高 1.3,中文去掉斜体和字距 |
| 首屏手绘植物插画、相框、花瓶、台灯等(原站插画) | 全部自绘简化几何 SVG:圆叶(圆形)、剑叶(尖叶路径)、垂枝(曲线 + 小椭圆)、花盆(梯形)、书脊(矩形描边)、橄榄色剪影 |
| 首屏 HOW MANY PLANTS 字母被架子穿插 | 巨型 Outfit 字母(z-10)+ 盖在上面的 4px 橄榄色架子线(z-20),品牌改为虚构的 Sill & Sprout |
| 四段介绍的插画(龟背竹注释图、根球、盆栽拼贴、室内场景) | 自绘几何 SVG:圆叶植物 + 六条打字机注释和箭头;洒水壶 + 剑叶植物;桃色板子两层七个小盆;橄榄色异形框里的小房间 |
| 页脚花卉插画 | 自绘青柠色叶子(一个闭合路径 + 叶脉) |
| 原站文案、栏目名 | 全部重写(Library / Tending / Story、Plant Profiles 等),中英两版 |
| 原站 h1 是卡片按钮里的 28px 文字 | 本模板按钮用 `<a>`,页面 h1 是首屏里视觉隐藏的整句标题(读屏用,巨型字母是装饰 `aria-hidden`);它的字号按原站 h1 设为 28px / 手机 18px,只影响读屏元素,不影响画面 |

需要选择时按「最接近原站」定:线描色用实测的 #bfb33b(任务说明里提的 #8a9a3c 用作叶片绿);顶栏、促销条都不吸顶(原站没有吸顶);按钮无悬停变化(原站样式表读不到 hover 规则);只做了探针测到的一处指针效果(一张图 tilt,最大 3.92°)→ 垂枝植物摆动 ±4°;顶栏用普通 `<div>`(原站顶栏不是 header / nav 元素)。

## 素材来源

| 位置 | 来源 | 作者 / 许可 |
|---|---|---|
| 全部插画、书架摆设、叶子 | 内联 SVG(自绘,只有圆、椭圆、矩形和短路径) | — |
| 图标 | lucide(Sprout、Search、ArrowRight) | ISC |

没有照片。

## 检查清单

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react、lucide-react),并提到 EN / 中文 切换
- [x] 字体有 Google Fonts 链接(加 LXGW WenKai 的 jsdelivr 链接),并指定了 Tailwind 变量(`--font-sans` / `--font-typewriter`)
- [x] 每个特殊视觉效果都有可直接粘贴的 CSS(语言开关、硬投影、中文规则、减少动态)
- [x] 每个素材位置都有明确说明:全部是提示词里给出的完整 SVG 代码,没有外部图片
- [x] 每个区块都有容器类名、布局类名、内容原文(共用类名串在第 3 段定义一次)
- [x] 所有动画都有具体参数(摆动 ±4° spring 120/20、抽屉 0.25s easeOut、链接 200ms 透明度;每段写明有无入场 / 滚动揭示 / 悬停)
- [x] 所有图标都写了 lucide 组件名和尺寸
- [x] logo 是字标(打字机 h2),原站也只有字标,没有图形 logo
- [x] 全文没有形容词式描述、没有相对引用、没有二选一(禁用词计数 0,对方域名计数 0)
- [x] 不看任何截图,仅凭文字就能还原页面(书架摆设和插画的 SVG 代码、六层的摆放坐标、中文字典 46 条都在 prompt.md 里;prompt / App / preview 三处一致——preview.html 由 App.tsx 服务端渲染生成)

## 验收记录

- compare.js 最终得分(编译后的 preview.html,**按序号**):**100 / 100(62 / 62 项通过),结论:量化达标**,没有 WARN,没用 `--map` / `--pinned`(原站无吸顶、无钉屏)
  - 各轮:100(首版)→ 100(修插画重叠、手机端摆设)→ 100(编译后)
  - 对比项:色板(页面 #f9f5f1,背景 #fffef9 / #025050 / #f9f5f1,文字 #222222 / #f9f5f1,强调 #fffef9)、字号阶梯(h1 28/500、h2 36/500、h3 36/500、body 20/400)、容器 1376px、页面总高 4804 vs 4739、12 个区块的角色(nav、6×other、4×content、footer)/ 列数(3、1×6、2×4、2)/ 高度(96、168×6、632/693/560/693、509)、主按钮 60px / 0 圆角 / #fffef9、有阴影、无渐变、手机端导航不报菜单按钮、手机页脚 2 列、手机 h1 18px
- 未比较项:small、button 字号、次按钮(原站都没读到)。手量:按钮文字原站 h1 28px 打字机斜体,本模板 24px Courier Prime 斜体;按钮高 60 / 内边距 48 两边一致;首屏最大的字母原站约 120px 字高,本模板 172px Outfit ≈ 120px 字高
- 动效:原站滚动揭示 0 组 / 预览 0 组;吸顶 0 / 0;悬停:主按钮两边都无;指针:原站 1 个 tilt(3.92°),预览垂枝植物实测 ±3.94°
- 交互实测:EN / 中文切换(i18n-check 通过,`html lang` 变 zh-CN,刷新保持);手机菜单按钮打开 → display block、aria-expanded true,再点关闭;鼠标移到最右 / 最左,摆动 3.94° / -3.94°
- i18n-check:1440 / 390 × en / zh **全部通过**(放行品牌名、巨型字母、平台名、邮箱);剩下的「h1 超出」提示是视觉隐藏的 sr-only 标题,正常。中文首屏、第一段密集卡片(注释改短后没有单字断行)、手机页脚截图都看过
- 字体实测:document.fonts 里 Courier Prime 400 / 400 italic、Outfit 400 / 500、LXGW WenKai 400 均为 loaded
- 手机 390 并排:原站和预览都是「促销条 → 菜单 / 字标 / 搜索 → 六层书架 → 插画在上卡片在下 ×4 → 两列页脚」,无横向溢出(scrollWidth 390),按钮文字不折行
- 宽屏:1920 下原站和预览书架第一层都是 x 304..1616、高 168;2560 下都是 624..1936、高 168;页面总高 4804 / 4739
- preview.html 外部请求:fonts.googleapis.com、fonts.gstatic.com、cdn.jsdelivr.net(LXGW WenKai 字体);编译后已无 cdn.tailwindcss.com;无对方域名请求
- App.tsx:用 react 19 / motion / lucide-react 的真实类型跑 `tsc --noEmit --strict`,0 错误
- 封面:make-cover 截首屏 1440×900 → 1200×750 webp(促销条 + 顶栏 + 前三层书架)
- 临时文件清理:没有用 cleanup-temp.py(scratchpad 根目录还有别的代理在用),直接 `rm -rf` 了 scratchpad 下本站的 site-capture 目录;输出目录里没有任何原站截图
