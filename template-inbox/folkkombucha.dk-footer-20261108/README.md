# Tove · Cobalt Wordmark Footer

来源:https://www.folkkombucha.dk/(仅记录出处;本模板按其页脚的视觉语言重建,不含对方的代码、文案或素材)
生成:2026-11-08,site-to-template 批量功能区模式(只做页脚一块;云端会话,用 playwright-core 直跑探针代替 Playwright MCP)

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`
2. 第 2 步「基本信息」按 `meta.json` 填:类型 **功能区模板**,分类 **页脚**,标题 `Tove · Cobalt Wordmark Footer` / `Tove · 钴蓝巨型字标页脚`,标签和简介中英两版见 meta.json;封面选 `cover.webp`
3. 第 3 步:`prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言 tsx;存为草稿
4. 到 /admin/templates 打开草稿,看预览、提示词、源码正常再发布

## 这一块是什么

满版钴蓝 #003db7 底、全部白字、全部 400 字重的页脚(1440 宽时约 445px 高)。左栏:一段 16px / 20px 无衬线介绍小字(9 行),下面是巨型白色衬线字标「Tove」(约 200px 字号、340px 宽,按 vw 缩放)和一行等宽撑开的大写副标「LIVE CULTURE TEA」。右半边三块:等宽大写 14px / 20px 的「INFORMATION」(品牌名 + 两行地址、MAIL + 邮箱、40px 高 20px 圆角的白色描边胶囊「INSTAGRAM」)和「NAVIGATION」(8 个带 [S] [T] [B] 字母前缀的链接),最右一列 12px / 16px 右对齐法律链接(124px 宽,长的折两行)。悬停:链接加下划线;胶囊变白底钴蓝字;都是瞬时,无过渡。无入场/滚动动画。手机端按 介绍 → 信息 → 导航 → 法律 → 字标 竖排,字标 77vw 基准(约 300px 宽)。预览页白底(原站页脚上方的底色),页脚上下各留 10vh;EN / 中文 开关是两个 32px 高的同款描边胶囊,放在块右上角(手机端同样可见,介绍段在手机端下移 60px 让位,桌面端法律列下移 44px 让位)。

## 和初筛描述的差异

- 初筛序号 #13 和采集结果一致(桌面整页第 13 块,`footer` 高置信)
- 手机端整页采集只有前 14 块且页脚不在里面:把页面其他节点全部隐藏后单独重跑 extract.js 得到 mobile 数据(页脚被拆成「介绍段 + 其余内容」两块,预览手机端同样两块)
- 原站页脚下方另有一条版权 + 支付图标的底栏和一个悬浮「会员」按钮,不属于这一块,未做
- 原站字标是图片且宽屏不放大(1920 / 2560 时仍 340×215,页脚 445px);本模板按要求用实时文字按 vw 缩放:1920 时字标 453px 宽、页脚 508px,2560 时字标 604px 宽、页脚 593px

## 替代说明

| 原站 | 本模板 |
|---|---|
| ABC Diatype(商业字体,介绍段) | Inter 400 |
| ABC Diatype Semi Mono(商业字体,标签/链接) | DM Mono 400 |
| 衬线字标图片(原站品牌) | Libre Caslon Display 400 实时文字「Tove」(虚构品牌)+ Inter 大写副标 |
| 中文字体 | Noto Sans SC 400(块内都是无衬线/等宽文字,唯一的衬线字标是英文品牌名不翻译);中文副标用 1.25em 字距撑到和字标同宽 |

## 素材来源

无图片、无视频、无图标。

## 检查清单

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react、lucide-react)
- [x] 字体有 Google Fonts 链接,并指定了 Tailwind 变量
- [x] 每个特殊视觉效果都有可直接粘贴的 CSS(字标 vw 缩放、描边胶囊、下划线悬停)
- [x] 素材位置:无图片,写明 "No external images or videos"
- [x] 每个区块都有容器类名、布局类名、内容原文
- [x] 动画写明:无入场、无滚动揭示,悬停瞬时
- [x] 无图标(写明 lucide-react 不导入任何图标)
- [x] logo 是文字字标(字体、字号公式、字距都给了)
- [x] 全文没有形容词式描述、没有相对引用、没有二选一(禁用词计数 0)
- [x] 不看截图,仅凭文字就能还原(App.tsx 只凭 prompt.md 写成,tsc --strict 通过、SSR 渲染通过)

## 验收记录

- compare.js 最终得分(编译后的 preview.html,按序号):**100 / 100**,21 / 21 项通过,结论「量化达标」,无 WARN,未用 --map
- 功能区裁剪:原站 desktop 数据 = 隔离页脚后重跑 extract.js 得到的 tokens / buttons / interactions + 整页采集第 13 块的 section;mobile 数据 = 隔离页脚后重跑的结果;两边 `nav` 改为 `{ "present": false }`;色板只剩页脚里看得见的 #003db7 / #ffffff 和页面白底;按钮只剩 INSTAGRAM 胶囊(primary)。pageHeight:extract.js 取 `scrollHeight`,页面矮于视口时等于视口高,所以桌面裁剪值记为 max(445 + 20vh, 900) = 900,手机 1134 + 20vh = 1303
- 未比较项手量:原站页脚没有 h1–h3;small(法律链接)原站 12px / 16px,本模板 12px / 16px;最显眼的字标:原站 340×215(含副标),本模板字标 340×160 + 副标 334×29(合计约 340×191)
- 手机 390:原站页脚 1134px,本模板 1153px;各块起点 介绍 30 / 信息 280 / 导航 550 / 法律 800 / 字标 926(原站)对 80 / 330 / 590 / 820 / 962(本模板,介绍为给开关让位下移)
- 宽屏:见上「差异」第 4 条(按要求 vw 缩放,和原站固定尺寸不同)
- 交互实测:INSTAGRAM 悬停变 rgb(255,255,255) 底 / rgb(0,61,183) 字;导航链接悬停 underline;点「中文」后 `<html lang>` = zh-CN、`localStorage.lang` = zh、标题切中文、按钮 aria-pressed=true;刷新后保持中文;点 EN 还原
- i18n-check(允许 Tove、Kølhusvej、Instagram、邮箱):1440 / 390 中英全部通过;中文桌面和手机截图无重叠、无难看断行
- preview.html 外部请求:仅 fonts.googleapis.com、fonts.gstatic.com(Tailwind 已预编译)
- 禁用词计数:0;对方域名只出现在本文件来源行
- 封面:1440×900 首屏 → 1200×750 webp;页脚矮于首屏,封面下方约一半是白色页面背景
- 临时文件:做完后整个删除 scratchpad 下的 site-capture/folkkombucha.dk(按调用方要求未用 cleanup-temp.py)
