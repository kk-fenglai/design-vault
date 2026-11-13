# Hushwell · Dotted Privacy Panel with Toggle Marquee

来源:https://www.diabrowser.com/(仅记录出处;本模板按其「功能介绍」区块的视觉语言重建,不含对方的代码、文案或素材)
生成:2026-11-08,site-to-template 批量功能区模式(site-scout 指定单块,不勾选;云端会话,用 playwright-core 直跑探针代替 Playwright MCP)

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`
2. 第 2 步「基本信息」按 `meta.json` 填:类型 **功能区模板**,分类 **功能介绍**,标题 `Hushwell · Dotted Privacy Panel with Toggle Marquee` / `Hushwell · 虚线隐私面板与开关走马灯`,标签和简介中英两版见 meta.json;封面选 `cover.webp`
3. 第 3 步:`prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言 tsx;存为草稿
4. 到 /admin/templates 打开草稿,看预览、提示词、源码正常再发布

## 这一块是什么

#fbfaf6 米白底,1440 宽时左右各留 130px,面板最宽 1180px、上下内边距 70px,没有底色和阴影,只有一圈 1px 的虚线(SVG 矩形,描边 60% 黑,`stroke-dasharray: 1 6` + 圆头 = 一排圆点,圆角 12px)。顶边正中一块 78×44 的 #f8f8f8 小方块压在线上,里面是盾牌线框图标;底边正中一块 76×28 的小方块,里面是半圆穹顶线条。内容居中:第一行衬线标题(52px / 58px,400,字距 -0.04em,85% 黑)→ 20px → 一条横穿整个面板的走马灯(10 组 × 5 颗开关胶囊,35px 高、20px 圆角、rgba(235,235,235,.7) 底,里面 12px 状态圆点 + 15px 等宽设置名 + 白底 5px 圆角的 On / Off 小标签;开 = #f2fcb3、关 = #ffdc5c;从右向左匀速滚动,约 13–15px/s,两端被面板裁掉;点击胶囊切换开关,同名的所有副本一起变)→ 20px → 第二行衬线标题 → 40px → 两段 22px / 30px、60% 黑的居中正文(最宽 675px,段间 8px)→ 40px → 一颗 #efefef 的 35px 扁平胶囊链接带右箭头。标题、走马灯、第二行、正文、链接依次淡入(只变透明度,0.4s,错开 0.08s)。悬停:胶囊变 #ebebeb,链接变 #e6e4dd、箭头右移 4px。
预览页背景 #fbfaf6(`data-s2t-ignore` 的固定层),区块上下各留 10vh;EN / 中文 开关在面板右上角(1px 60% 黑描边的小胶囊,当前项 85% 黑实底)。手机端页边 10px,标题 34px / 40px,正文 16px / 24px,走马灯、把手、胶囊尺寸照常。

## 和初筛描述的差异

- 序号对上:桌面整页采集仍是 **#8**(roleGuess content,top 5250,高 600,10 列 = 走马灯的 10 组,50 个「按钮」= 50 颗 `role="button"` 的开关胶囊,1 个链接);手机端是 **#11**(高 606)
- 初筛写「顶边和底边中点各有一个小方块 / 小圆」:实测是两块 #f8f8f8 小方块,里面分别是锁和对话气泡线框图标;本模板换成自画的盾牌(lucide Shield)和半圆穹顶
- 原站可见标题是 Exposure VAR 48px / 500(外层有一个只给读屏器看的 54px / 300 的 h2);本模板同样用视觉隐藏的 h2 放整句,可见的两行用 Newsreader 400、放大到 52px(Newsreader 字面比 Exposure 小,52px 时视觉大小接近;brief 也写「约 52px」)
- 等宽字:原站 16px 的 ABC Oracle Triple(半等宽);按 brief 用 Geist Mono 15px(真等宽更宽,15px 时胶囊宽度接近)
- 走马灯速度:原站实测约 12px/s;本模板 90s 一组,实测约 14.6px/s

## 替代说明

| 原站 | 本模板 |
|---|---|
| Exposure VAR(商业字体,标题) | Newsreader 400(Google Fonts);中文 Noto Serif SC 400(衬线编辑感 → 字体表第一行) |
| ABC Oracle(商业字体,正文) | Inter 400;中文 Noto Sans SC 400 |
| ABC Oracle Triple(商业字体,开关名) | Geist Mono 400 |
| 把手里的锁、对话气泡图标 | lucide Shield + 自画半圆穹顶 SVG |
| 原站标题、正文、开关名、链接文案 | 全部自写英文 + 中文,虚构浏览器品牌 Hushwell |

## 素材来源

| 位置 | 来源 | 作者 / 许可 |
|---|---|---|
| 无图片、无视频 | — | 只有内联 SVG(lucide Shield / ArrowRight,ISC 许可;穹顶自画) |

## 检查清单

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react、lucide-react)
- [x] 字体有 Google Fonts 链接,并指定了 Tailwind 变量(`--font-sans` / `--font-display` / `--font-mono`)
- [x] 每个特殊视觉效果都有可直接粘贴的 CSS(走马灯 keyframes / 开关状态、虚线 SVG 矩形全文)
- [x] 每个素材位置都有完整地址或明确的占位说明(本块无外部素材,已写明)
- [x] 每个区块都有容器类名、布局类名、内容原文
- [x] 所有动画都有具体参数(淡入 0.4s easeOut,错开 0.08s;走马灯 90s/组 linear;悬停 200 / 300ms)
- [x] 所有图标都写了 lucide 组件名和尺寸(Shield 30 / 1.25,ArrowRight 16 / 1.75)
- [x] logo 是完整 SVG 代码(本块无 logo;穹顶 SVG 全文给出)
- [x] 全文没有形容词式描述、没有相对引用、没有二选一(禁用词计数 0,域名命中 0)
- [x] 不看任何截图,仅凭文字就能还原页面(App.tsx 只按 prompt.md 写)

## 验收记录

- compare.js 最终得分(编译后的 preview.html,按序号,未用 `--map`):**100 / 100(32 / 32),量化达标**;第 1 轮(Play CDN 版)即 100,编译后 100
- 原站数据按 verify.md「功能区模式」裁成这一块(另存 desktop-features.json / mobile-features.json):`sections` 只留桌面 #8 / 手机 #11;`nav` 改成 `{ "present": false }`;`tokens`、`buttons`、`interactions`、`effects` 用同一个 extract.js 在原站上**只留这一块可见**(把块的所有兄弟层 `display:none`)时量到的值:色板 #fbfaf6 + #ebebeb@70% / #ffffff / #efefef / #f2fcb3 / #ffdc5c,文字色 85% / 60% 黑,强调色 #ebebeb@70% / #efefef;type 里 h2 = 本块 54px / 300(读屏用 h2),body = 本块正文 22px / 400,h1 / h3 / small / button 为 null;容器 1180px;圆角 20px / 9999px / 12px;无阴影、无渐变;按钮 primary = 开关胶囊(35px、20px、#ebebeb@70%,50 颗),secondary = 本块链接(35px、20px、#efefef)。页面总高改为本块 600 + 上下 10vh = 780(手机 606 + 2×84 = 775)
- 未比较项手量:可见标题原站 48px / 500 Exposure,预览 52px / 400 Newsreader(视觉高度接近);开关名原站 16px 半等宽,预览 15px Geist Mono;链接两边都是 16px、35px 高、左右 24px 内边距;区块高 600 / 604
- 宽屏:原站 1920 / 2560 面板都是 1180×600、标题 48px、居中(x = 370 / 690);预览 1920 / 2560 面板 1180×604、x = 370 / 690,一致
- 交互:点「Send crash reports」由 Off 变 On,10 份副本同步;再点切回;走马灯在 1440 实测约 14.6px/s 从右向左;链接悬停变色 + 箭头右移;语言切换中英来回正常,`<html lang>` 同步。原站开关胶囊也是可点的演示开关
- i18n-check:1440 / 390 × en / zh 全部通过(放行 Hushwell、SSO、IP、EN);提示「h2 超出」是视觉隐藏的读屏 h2(sr-only,1px 裁切),不可见、不是真溢出。中文桌面和手机截图:第一段原来最后一行只剩「密。」,已把中文改短(「会话间」「能连」「变成」),现在无孤字
- 动效:原站本块 5 个元素各有一次 0.4s 淡入(from opacity 0、无位移);预览照做。scroll-probe 在预览上没记到 reveals(区块在首屏,观察器先触发),截图确认淡入正常
- 手机 390:标题、走马灯、正文、链接与原站并排看节奏一致,链接文字不折行
- preview.html 外部请求:fonts.googleapis.com、fonts.gstatic.com;编译后无 cdn.tailwindcss.com,无原站域名
- App.tsx:本机 design-vault 没装 node_modules,tsc 只报「找不到 react / motion / lucide」类错误;用 esbuild 转译通过语法检查
- 封面:make-cover.mjs 首屏 1440×900 → 1200×750 webp(30KB),整块在首屏内,下方约 1/4 是页面米白底
- 临时文件:原站截图和采集数据只放在会话 scratchpad 的 site-capture 本站目录,交接前整目录删除(按 brief 不用 cleanup-temp.py)

## 上传记录

- 2026-11-13:用户看过预览后同意发布,模板文件没有改动(不依赖外部图片,只用 Google Fonts)。Chrome 里已登录的线上后台,`POST /api/uploads` → PUT R2 → `POST /api/items`(status published,会发 Discord 通知),id `587d72865887`;上传前按品牌名查重,没有重复
- 验证(不登录):中英详情页、封面、预览都是 200,线上预览和封面的 SHA-256 与本地一致;线上共 104 个条目
