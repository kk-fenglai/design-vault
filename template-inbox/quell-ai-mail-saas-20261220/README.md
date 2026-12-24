# Quell · Silk-Ribbon Dark AI Mail Client Landing

来源:https://motionsites.ai/design/email-landing-page(motionsites「SaaS & tech」分类里的 Inboxly 设计,线上页面 /preview/email-landing-page;仅记录出处。本模板按其视觉语言重建,是原创实现,不含对方的代码、文案或素材)
生成:2026-12-20,site-to-template(每日模板任务)

## 参考来源说明

这个设计有可访问的线上页面(在 motionsites 的 srcdoc iframe 里渲染)。采集时把 iframe 里的文档存到会话临时目录,用 scroll-probe / extract / interaction-probe 在 1440×900 和 390×844 量过,打分后已删除。走的是完整的量化流程,有 compare.js 分数。

## 上传

本模板由每日任务用 GitHub Actions「Upload template」工作流建成**草稿**(不发布)。手动上传时:

1. /admin/upload → 单个模板 → 第 1 步选 **HTML 文件** `preview.html`
2. 第 2 步按 `meta.json` 填:类型 行业整站模板,分类 SaaS,中英标题 / 简介 / 标签;封面选 `cover.webp`
3. 第 3 步:`prompt.md` 贴进设计提示词,`App.tsx` 贴进源码,语言 tsx,存为草稿
4. 到 /admin/templates 打开草稿,看预览、提示词、源码三个标签页都正常再发布

## 替代说明

| 参考 | 本模板 |
|---|---|
| 品牌 Aura、全部文案 | 虚构品牌 Quell,文案全部重写(Mac 端 AI 邮件客户端) |
| 四瓣曲线 logo | 自画 SVG:圆角信封 + 右下角实心圆点 |
| Apple 标志按钮 | lucide `Download` 图标 |
| 背景视频(对方自己的蓝色纹理丝带) | Canvas 代码画的扭转丝带(111 根细线,海军蓝 → 青色),叠一层 SVG 噪点。Pexels 搜索页被人机验证拦下(没有绕过);唯一能直链的库存视频是紫色粒子,和色板冲突,所以改用代码绘制 |
| 收件箱、评价、logo 墙里的真实公司名(Linear、Stripe、Figma、Vercel、GitHub、Mercury 等) | 全部换成虚构名:Northbeam、Paperkite、Ledgerly、Shipyard、Forkline、Tallow、Brightfold、Orrery |
| 价格表文案(原文是图片编辑工具的) | 按邮件客户端重写:Starter / Plus / Team |
| 字体 Inter | Inter(原站即此字体,在 Google Fonts);中文 Noto Sans SC 400/500/600/800(中性无衬线 · SaaS 行) |
| 首屏高度约 640px(导航 + Hero + 菜单栏条) | 正好一屏(100svh),菜单栏条贴在首屏底边。这是用户 2026-12-20 定的「模板铺满全屏」规则,也是 compare.js 唯一的 WARN |
| 手机端丝带 | 竖屏(高 > 宽)换一组控制点,丝带走右下角,不压在标题和正文上 |

## 素材来源

| 位置 | 来源 |
|---|---|
| 背景丝带 | 代码绘制(Canvas 2D),无外部素材 |
| 噪点 | 内联 SVG `feTurbulence` |
| 图标 | lucide-react(预览里内联 SVG) |

外部请求只有 fonts.googleapis.com 和 fonts.gstatic.com。

## 验收记录

- **最终得分 99 / 100(按序号,77 / 78 项通过),量化达标。** 对象是编译后的 preview.html,1440 + 390。唯一的 WARN 是 #0 Hero 高度 526 → 784,来自上面的全屏规则。没有用 `--map`。
- 打分轮次:第 1 轮 86(h3 / small / button 字号、导航定位、收件箱列数和手机端列数是结构差异);第 2 轮 99(改用语义 `<h3>`、`<small>`,标题栏按原站结构排,triage 外包一层容器,按钮文字改成和原站一样长);中文断行修完后重新编译重新打分,仍是 99。
- i18n-check(`--allow` 品牌名、人名、虚构公司名、价格、文件名、AI / Mac / macOS / Apple / Intel / iPhone):1440 / 390 的英文、中文**全部通过**。
- 全屏:2560×1440、1920×1080、1440×900、1280×720、390×844 下首屏高度都等于窗口,菜单栏条底边贴住窗口底边,Canvas 等于窗口,无横向滚动。
- 交互:手机菜单开 / 关(`aria-expanded` 同步);价格开关 $8/mo → $80/yr、$16/mo → $160/yr,滑块右移 24px,再关回原价;价格卡悬停上移 12px、放大 1.01、边框变 rgba(34,211,238,.7);切到中文后刷新仍是中文(`localStorage.lang`),`<html lang="zh-CN">`。控制台无报错。
- 中文:看了 1440 首屏、分拣区、价格区、收尾卡片和 390 首屏、收尾卡片。修掉了价格卡简介末尾单字成行的问题(改短中文),大标题去掉句末逗号。
- 手机 390:首屏、中段(logo 行 + 评价)、收尾卡片;按钮文字都没有折行。
- 宽屏 1920 / 2560 和原站对照:标题字号相同(72px);原站标题在 185px 处,本模板因为首屏铺满而垂直居中(1920 下 394px、2560 下 574px),2560 下首屏留白比原站多,这是全屏规则的结果。
- 品味检查:字体 Inter(原站即此字体)/ Noto Sans SC;没有照片位置,不存在空色块、几何色块或字母图标顶替照片;背景由代码绘制,配色和页面一致。
- App.tsx:`tsc --noEmit --strict` 通过;用 esbuild 打包后在 Chromium 里跑过,首屏和 preview.html 一致。
- 封面:首屏 1440×900 → 1200×750 webp。截封面时把流光暂停在亮的位置(只作用于临时副本),页面本身不变。
- 清理:cleanup-temp.py 删除图片 33 张 + site-capture 目录,约 7.3 MB;另删了两张 motionsites 列表页截图。输出目录里没有原站截图。

## 检查清单(spec 第五节)

- [x] 开场写清了做什么、第一眼看到什么、技术栈、素材政策、字体
- [x] Scene and scale 写了参考视口、容器和全屏规则
- [x] Google Fonts 链接和字体变量
- [x] 每个特殊效果都有可粘贴的 CSS(流光、玻璃、价格卡)和公式(丝带)
- [x] 没有外部素材;丝带和噪点的绘制方式写清
- [x] 每个文字元素都有原文、字号、字重、颜色
- [x] 每个动效有触发、时长、延迟、缓动
- [x] 图标写了 lucide 名称和尺寸;logo 是完整 SVG
- [x] 写了 Responsive 和 Reduced motion
- [x] Design constraints 7 条禁令
- [x] Acceptance check 7 条,最后一条是没有真实品牌
- [x] 形容词计数 0;对方域名计数 0

