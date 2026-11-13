# Pawlore · Orange Split-Card Story Hero

来源:https://furrend.xyz/(仅记录出处;本模板为按其视觉语言重建的原创实现,不含对方的代码、文案或素材)
生成:2026-11-08,site-to-template 批量功能区模式(brief 指定 #0 Hero 首屏;云端会话,用 playwright-core 直跑探针代替 Playwright MCP)

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`
2. 第 2 步「基本信息」按 `meta.json` 填:类型 **功能区模板**,分类 **Hero 首屏**,标题 `Pawlore · Orange Split-Card Story Hero` / `Pawlore · 橙色分屏故事卡首屏`,标签 `Orange, Split card, Chunky display type, Cloud texture, Pet stories, Bilingual EN/ZH` / `橙色, 分屏卡片, 粗圆展示字, 云雾纹理, 宠物故事, 中英双语`,简介见 meta.json;封面选 `cover.webp`(不传封面卡片会退回运行整个网站的 iframe,很慢)
3. 第 3 步「提示词与源码」:`prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言选 tsx;**存为草稿**
4. 到 /admin/templates 打开草稿,看预览、提示词、源码三个标签页都正常再发布

## 这一块是什么

初筛 #0,采集后仍是 #0(role=hero、top 76、高 832、grid 2 列、1 图、2 链接),与 brief 一致。整屏 #ff4b00 橙底(带白色云雾 / 大理石纹理),中间一张 1152 宽的大圆角分屏卡片,四周 16px 橙边:左半满高照片(object-cover),右半 #d63f00 深橙栏,内容垂直居中、左对齐:大写加宽眉题、两行超粗展示字标题(52px)、18.4px 导语、14.4px 日期、奶油色(#fff8f0)胶囊按钮(43px 高、25px 圆角,悬停上移 2px + 阴影)。原站顶部 relative 导航(Logo + 4 链接)不属于这块,不做;右下角「Tap for purrs」音效小按钮也不属于这块,不做。语言开关是白色描边小胶囊,放在块的右上角(桌面落在深橙栏上,手机落在照片上,底下垫 15% 黑色保证可读)。手机端上下堆叠,照片在上(3:4)。

品牌 Pawlore 是虚构的宠物 / 社区故事平台,与同站「产品/作品网格」模板(同一批的另一个文件夹)共用品牌和口吻。

## 替代说明

| 原站 | 本模板 |
|---|---|
| 展示字 Catalpa Ultrablack(商业字体,单一超粗字重,登记为 font-weight 400) | Rubik 可变字体(Google Fonts),元素保持 `font-weight: 400`,用 `font-variation-settings: "wght" 900` 固定成最粗一档,当作单字重的超粗展示字用——与原站「一款只有一个字重、登记为 400 的超粗字体」结构一致。**说明**:这样做也让 compare.js 的 h1 字重读到 400(原站同样是 400);如果直接写 `font-weight: 900`,外观一样,但字重一项会 WARN、得分约 96.4 |
| 正文 Inter | Inter 400 / 600 / 700(同款,Google Fonts) |
| 中文 | 标题 ZCOOL KuaiLe(按「儿童、玩趣、圆润」一行选,与圆润粗体的英文展示字气质接近),正文 Noto Sans SC;中文标题行高 1.3 |
| 云雾背景是一张云朵贴图 + 3 组漂浮动画 | CSS:三处白色径向光晕 + 内联 SVG feTurbulence 分形噪声(白色、按亮度出透明度),60s 缓慢漂移;减少动态效果时停止 |
| 原站照片(两只猫) | Unsplash 照片:两只开心的小狗坐在黄花前,对应文案里的 Biscuit 和 Juno(2026-11-13 换图:原来的 Lorem Picsum 巴哥犬照片在用户这边加载不出来) |
| 原站入场:一段 3s 的 reveal 动画 | 照片 1.2s 淡入 + 轻微缩放;文字 0.6s 上移 24px,间隔 0.08s 依次出现 |
| 文案 | 全部自写(Biscuit 和 Juno,里斯本面包店的两只店狗;日期 2026-10-28) |
| brief 写的右栏「约 #e8400a」 | 按实测用 #d63f00 |

## 素材来源

| 位置 | 来源 | 作者 / 许可 |
|---|---|---|
| 左半照片 | `https://images.unsplash.com/photo-1782022491533-267c13b410bf?w=1152&h=1536&fit=crop&q=75&auto=format` | Unsplash(https://unsplash.com/photos/gWNnnzho1ds),Unsplash License |

照片按实际大小看过:一只柯基和一只小白狗坐在石砖路上,背后是黄色的花,没有可读文字、品牌标志。

## 检查清单

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react、lucide-react;本块不用图标)
- [x] 字体有 Google Fonts 链接,并指定了 Tailwind 变量 `--font-sans`
- [x] 每个特殊视觉效果都有可直接粘贴的 CSS(`display-black`、`marble-sky`)
- [x] 每个素材位置都有完整地址("must be exactly this URL")
- [x] 每个区块都有容器类名、布局类名、内容原文
- [x] 所有动画都有具体参数(入场时长 / 缓动 / 间隔;滚动揭示写明 none;悬停写明类名)
- [x] 所有图标都写了 lucide 组件名和尺寸(本块无图标)
- [x] logo 是完整 SVG 代码(本块没有 logo)
- [x] 全文没有形容词式描述、没有相对引用、没有二选一(禁用词计数 0)
- [x] 不看任何截图,仅凭文字就能还原页面

## 验收记录

- compare.js 最终得分(**编译后的** preview.html,按序号):**100 / 100(28 / 28),结论:量化达标**,无 WARN。编译前也是 100;之后改过三处(标题限宽 340px 断成两行、手机照片与面板之间 1px 缝、纹理 SVG 滤镜区域改成 0–1 消除接缝;按钮入场动画改为 `backwards` 填充,修好悬停上移被动画覆盖的问题),每次都重新采集、重新打分,仍是 100
- 原站数据按 verify.md「功能区模式」裁剪(另存 desktop-hero.json / mobile-hero.json,原文件未改):`sections` 只留 #0;`nav` → `{present:false}`;`pageHeight` → 832(这一块的高度);`backgroundColors` 只留这一块的 #ff4b00 / #d63f00 / #fff8f0(去掉其他块的 #ffffff、#000000、#3b322f、#f0e6dc);`textColors` 只留这一块的 #fff8f0@78%、#fff8f0、#d63f00(去掉卡片灰字 #616161 和别块的橙字);`accentColors` 只留 #fff8f0;`borderColors` 清空(来自别块卡片描边);`type` 里 h2 / h3 / h4 / small / button 这一块用不到(button 来自右下角音效按钮),设 null;`radii` 只留这一块的 `24px 0px 0px 24px`;`buttons`:原站 primary 是别块的橙色「Read more」,去掉后 hero 的奶油色按钮(原 secondary)前移为 primary,`interactions.targets` 同步改为 primary-button
- 未比较项:h2 / h3 / small / button 字号、secondary 按钮——这一块都没有。显眼元素手量(1440,原站 / 预览):标题 52px top 365 / 52px(两行,超粗);眉题 13.6px 600 字距 1.632px / 同;导语 18.4px / 同;按钮 155×43、25px 圆角 / 约 144×43、25px;照片 576 宽 / 576 宽;卡片高 768 / 868(预览按 brief 铺满 100vh 且无导航,四周 16px)
- 宽屏(原站 / 预览):1920 照片 x=384 宽 576 / x=384 宽 576;2560 照片 x=704 宽 576 / x=704 宽 576;两边标题都固定 52px,卡片宽度固定 1152 居中
- 动效:原站滚动揭示 0 组 / 预览 0 组;入场有;按钮悬停实测 translateY(-2px) + 阴影 rgba(0,0,0,.2) 0 6px 20px
- i18n-check(编译版):1440 / 390 × en / zh 全部通过;中文首屏和手机端看过,标题「Biscuit 和 Juno」一行,导语两行在逗号后断开,无难看断行;切中文再切回英文文字和 `<html lang>` 都还原
- 手机 390:照片在上、深橙栏在下,按钮不折行,开关在右上角不压标题,无横向滚动
- 外部请求(编译版):fonts.googleapis.com、fonts.gstatic.com、images.unsplash.com(2026-11-13 前是 picsum.photos);没有 cdn.tailwindcss.com,没有对方域名
- 禁用词计数:0;域名命中:仅本文件来源行
- 临时文件:做完删除整个 scratchpad 下 `site-capture/` 下本站的采集目录(按调用方要求不用 cleanup-temp.py)

## 2026-11-13 换照片

- 用户看预览时左半边没有图(原图走 picsum.photos,在用户的网络下加载超时),要求配一张图。换成 images.unsplash.com 上的两只小狗坐在黄花前的照片,和文案里的 Biscuit、Juno 对上,暖色也和橙底搭
- preview.html、App.tsx、prompt.md(图片地址、alt 和中文字典)、design-map.json、台账同步改,封面重新生成;版式和动效没动,compare.js 没重跑

## 上传记录

- 2026-11-13:换完照片后用户看过预览,要求发布。Chrome 里已登录的线上后台,`POST /api/uploads` → PUT R2 → `POST /api/items`(status published,会发 Discord 通知),id `fa526a4921ca`;上传前查重无同名条目
- 验证(不登录):中英详情页、预览、封面都是 200,预览 17798 字节、封面 67598 字节,与本地一致;`GET /api/items` 里 status=published,提示词和源码都有;线上共 101 个条目
