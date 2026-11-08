# Tidewise · Photo Backdrop Principle Cards

来源:https://www.futuresnoops.com/en(仅记录出处;本模板按其「原则」功能介绍区块的视觉语言重建,不含对方的代码、文案或素材)
生成:2026-11-08,site-to-template 批量功能区模式(site-scout 指定单块,不勾选;云端会话,用 playwright-core 直跑探针代替 Playwright MCP)

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`
2. 第 2 步「基本信息」按 `meta.json` 填:类型 **功能区模板**,分类 **功能介绍**,标题 `Tidewise · Photo Backdrop Principle Cards` / `Tidewise · 照片底五张原则卡`,标签和简介中英两版见 meta.json;封面选 `cover.webp`
3. 第 3 步:`prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言 tsx;存为草稿
4. 到 /admin/templates 打开草稿,看预览、提示词、源码正常再发布

## 这一块是什么

全幅照片铺底(1440 下区块高 711px),叠一层 `from-black/35 via-black/10 to-black/25` 的深色渐变遮罩。容器 1380px、左右 46px。居中两行白色标题 32.8px / 500 / 行高 1.2,下方 67px 处一行 25.8px / 500 小标签,再下 59px 是五列卡片网格(gap 27.4px)。卡片纯色 #ff4e00、圆角 19.3px、内边距 18px、投影 `0 4px 4px rgba(0,0,0,.25)`、最小高 310px;标题 18.4px / 500 在顶部,正文 14px / 1.15 用 `justify-between` 贴到底部。区块上下内边距 82 / 95px。
手机(<1024px):标题 20px、标签 18px、内边距 44 / 48px、左右 16px;五张卡改成一排横向滑动(每张 78% 宽、`snap-x`、`scroll-px-4`、隐藏滚动条,露出下一张的边)。预览页底色 #ffffff(原站这块上下两个区块都是白底),区块全宽、上下各留 10vh。EN / 中文 开关在区块右上角(`absolute`,桌面距边 24px,手机 8px / 12px),样式跟随原站的玻璃菜单按钮:10% 灰底 + 8px 模糊 + 细内高光,圆角 8px,当前语言用 #ff4e00 实底白字。

## 和初筛描述的差异

- 序号:初筛写 #7(roleGuess cta);这次桌面整页采集里它是 **#6**(roleGuess features,5 列 / 5 张卡 / 1 张 2.02:1 背景图),#7 是下面的白底 CTA。手机端是 **#8**(在前 14 块内,不用单独重跑;手机端区块元素只含卡片列表 `ul`)。截图核对:蓝天 + 红衣人物照片底、居中两行白标题 + 一行小字、五张橙红竖卡,和描述一致
- 卡片颜色实测 #ff4e00(描述写「#ff4b1f 一类」)
- 原站卡片**没有**进入视口动画(scroll-probe 的 reveals 为空;ScrollTrigger 只挂在这个 section 上切换导航深浅,不动卡片),卡片也没有悬停效果,所以本模板**不加**错开上浮,保持静态
- 原站手机端是五张卡竖排单列;本模板按 brief 改成横向滑动一排(这是计分里唯一的 WARN,见下)

## 替代说明

| 原站 | 本模板 |
|---|---|
| 字体 Graphik Web(商业字体) | Be Vietnam Pro 400 / 500(Google Fonts) |
| 中文 | Noto Sans SC 400 / 500(中性无衬线、编辑感代理机构气质 → 表中「中性无衬线」一行) |
| 背景照片(蓝天 + 红衣人物) | Lorem Picsum id 1011:碧绿湖面上穿红色救生衣划船的人(蓝 + 红 + 人物,同一配色关系),外加深色渐变遮罩保证白字可读 |
| 标题、标签、五条原则文案 | 全部自写,长度与原文相近(标题两行 40 / 31 字符,正文 202–228 字符) |
| 字号用 vw 流式缩放 | 按 1440 实测值写死 px,手机另给一套 |

## 素材来源

| 位置 | 来源 | 作者 / 许可 |
|---|---|---|
| 区块背景 | https://picsum.photos/id/1011/1600/900(Lorem Picsum,原图 https://unsplash.com/photos/7BjmDICVloE) | Roberto Nickson / Unsplash License |

## 检查清单(spec 第五节)

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react、lucide-react;本块没有动画和图标,提示词写明 none)
- [x] 字体有 Google Fonts 链接,并指定了 Tailwind 变量
- [x] 每个特殊视觉效果都有可直接粘贴的 CSS(lang-switch 玻璃胶囊、no-scrollbar)
- [x] 素材位置有完整地址(must be exactly this URL)
- [x] 区块有容器类名、布局类名、内容原文
- [x] 动画写明:入场 / 滚动揭示 / 卡片悬停均为 none,只有语言按钮 0.15s / 0.2s 过渡
- [x] 图标:无(提示词未要求任何 lucide 图标)
- [x] logo:本块没有 logo,品牌名只出现在标题文字里
- [x] 无形容词式描述、无相对引用、无二选一(禁用词计数 0,域名命中 0)
- [x] 仅凭文字可还原(App.tsx / preview.html 只按 prompt.md 写)

## 验收记录

- **compare.js 最终得分(编译后的 preview.html):95 / 100(按序号,21 / 22),结论:未达标**
  - 唯一 WARN:手机 #0 列数 原站 1 / 预览 5。原因是 brief 明确要求「手机端五张卡改成横向滑动一排」,extract.js 把横向 flex 行算作 5 列;这是按要求做的有意偏离,不改结构、不用 `--map` 凑分。共改了三轮(换图 + 手机首卡贴边修正、标题断行修正、英文第二行缩短),分数一直是 95,按规则停止
  - 原站数据裁剪:desktop.json 只留 #6、mobile.json 只留 #8,`nav` → `{ "present": false }`;色板只留块内可见的颜色(页面 #ffffff、卡片 #ff4e00、文字 #ffffff),去掉其他块的 #e94100 / #d6dc45 / #f5f5f7 等;字号只留 h2 32.8 / h3 18.4 / body 14(手机 h2 20 / h3 16),h1 / small / button 设 null;本块没有按钮,`buttons` 清空;圆角只留 19.311px,阴影只留卡片阴影;`pageHeight` 设为 711 + 2×90(上下 10vh)= 891
  - 未比较项(手量):h1 / small / button / 主次按钮本块都没有;最显眼的标题 32.8px / 500 和标签 25.8px / 500 与原站逐项一致
- 动效:原站滚动揭示 0 组 / 预览 0 组;卡片悬停原站无 / 预览无
- 肉眼对照 1440×900:标题位置、标签间距、五卡比例和贴底正文与原站一致;390×844:原站竖排,预览横滑(按要求)
- 宽屏 1920 / 2560:原站和预览的区块高都约 711px,卡片宽都是 235.7px(容器 1380 封顶)
- i18n-check(`--allow Tidewise`):全部通过(1440 / 390 的 en / zh);中文首屏和卡片看过,卡片标题都是一行,无难看断行
- 字体生效:Be Vietnam Pro 400 / 500、Noto Sans SC 400 / 500 均已加载
- 交互:语言开关来回切换(aria-pressed、`<html lang>`、localStorage)正常;手机横滑 snap 正常
- 图片:约 600px 宽看过,湖面、树林、人物背影,无品牌标志或可读文字
- preview.html 外部请求:fonts.googleapis.com、fonts.gstatic.com、picsum.photos、fastly.picsum.photos(Picsum 302 跳转)
- 禁用词计数:0;域名命中:仅本文件
- 临时文件:只删除了本次会话的 `site-capture/futuresnoops.com/`(未使用 cleanup-temp.py)
