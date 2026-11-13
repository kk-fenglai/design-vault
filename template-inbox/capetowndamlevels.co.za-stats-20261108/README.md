# Brimwater · Serif Reservoir Ledger Stats

来源:https://capetowndamlevels.co.za/(仅记录出处;本模板按其「六座水库」数据区块的视觉语言重建,不含对方的代码、文案或素材)
生成:2026-11-08,site-to-template 批量功能区模式(只做这一块;云端会话,用 playwright-core 直跑探针代替 Playwright MCP)

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`
2. 第 2 步「基本信息」按 `meta.json` 填:类型 **功能区模板**,分类 **数据展示**,标题 `Brimwater · Serif Reservoir Ledger Stats` / `Brimwater · 衬线水库数据台账`,标签和简介中英两版见 meta.json;封面选 `cover.webp`
3. 第 3 步:`prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言 tsx;存为草稿
4. 到 /admin/templates 打开草稿,看预览、提示词、源码正常再发布

## 这一块是什么

#040c16 深海军蓝底,内容最宽 1280px(左右 40px,手机 24px)。顶部一行 IBM Plex Mono 11px 大写小标题(0.1em 字距,rgba(200,225,255,.55)),下接 6% 透明度的细线;Playfair Display 900 56px 大标题(手机 28px,行高 0.94,-0.025em);Barlow 17px 说明(手机 14px),末尾加粗的系统总蓄水率;一行 10px 等宽来源说明 + 青色链接。下面 2×3 台账(列距 40px、行距 20px,手机单列):每条 2px 左细线 + 16px 缩进,Playfair 700 26px 水库名链接、11px 等宽「百分比 · 满库容量 · 同比」、14px 说明 + 青色「Full page →」。底部一行 10px 等宽青色链接(上方细线)。右下角叠一张 320px 方角订阅卡:#07101d 底、2px 琥珀色 #faa80f 顶边、1px 12% 描边、`0 12px 32px rgba(0,0,0,.35)` 阴影,琥珀色等宽眉题、Playfair 斜体标题、输入框 + 琥珀色「Subscribe」(悬停填充琥珀色),带关闭按钮;手机端隐藏(原站手机端同样不显示)。预览页上下各留 10vh。

## 动效

- **百分比计数(原站没有,按需求新增)**:台账 30% 进入视口时,六个百分比和说明里的 71.4% 在 1.4s 内从 0 计到目标值(ease-out cubic,六条错开 0.08s,71.4 保留一位小数);`prefers-reduced-motion` 下直接显示终值
- **订阅卡出现(原站有)**:原站是滚动后从 `translateY(16px)`、透明淡入(transform .32s cubic-bezier(.22,1,.36,1),opacity .28s);本模板在区块进入视口 600ms 后触发,参数一致
- 原站这一块没有滚动揭示、没有指针效果;悬停只有链接下划线、订阅按钮填色、关闭图标变亮,照做

## 和初筛描述的差异

- 采集后这一块在 1440 宽 extract.js 里仍是 **#12**(角色猜成 features),和初筛一致,描述全部对上(黑底白字、等宽小标签、衬线大标题 + 两行说明、2×3 六条、右下角 Newsletter · Weekly 卡片、底部等宽链接)
- 手机 390 整页采集共 14 块,这一块不在前 14 块里:按要求把其他元素全部隐藏后单独重跑 extract.js,这一块被切成 3 段(说明段 / 台账 / 链接行),预览的手机端同样切成 3 段
- 订阅卡在原站是 `position: fixed` 的全站浮层(右下 20px),不属于这块的 DOM;本模板按描述把它做成这一块右下角的 `absolute` 叠层。裁原站数据时把它移进这一块再采集,所以色板里有卡片的 #07101d / #08101c 和阴影

## 替代说明

| 原站 | 本模板 |
|---|---|
| Playfair Display / Barlow / IBM Plex Mono | 同名 Google Fonts 字体,自己的链接加载 |
| 中文 | 站点气质为「衬线编辑感」:中文标题 Noto Serif SC 900 / 700,正文接在 Barlow 后用 Noto Sans SC 400 / 700(英文正文是无衬线);中文大标题行高 1.3,中文下字距归零 |
| 真实城市、六座真实水库与河流、真实读数和日期、底部真实文章链接 | 虚构城市 Fennmoor、Tarnby Basin 供水网络,水库 Greyfell / Mossvale / Brackenfold / Wenlow / Skelly Lower / Skelly Upper,河流、百分比、库容、同比全部虚构;底部 12 条链接自己写(含一条能源相关「Pumping and grid energy use」) |
| 订阅卡文案 | 虚构品牌 Brimwater 的 "The Brimwater brief, in your inbox." |
| 无语言开关 | 加 EN / 中文 开关:等宽 10px 大写、6% 细线方框,选中项青色 #00c8e8 填充(跟随该站的青色链接色),位于区块右上角、小标题同一行,手机端同样可见 |
| 关闭按钮无障碍名称 | `aria-label="Hide newsletter"`(探针脚本会自动点击名为 Close 的按钮,避开) |

## 素材来源

本块无图片、视频;唯一图标是 lucide `X`(14px)。

## 检查清单

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react、lucide-react)
- [x] 字体有 Google Fonts 链接,并指定了 `--font-sans` / `--font-mono` / `--font-display`
- [x] 每个特殊视觉效果都有可直接粘贴的 CSS(`.float-card`、`.lang-btn`)
- [x] 素材位置:本块没有,提示词写明只有 solid #040c16
- [x] 每个区块都有容器类名、布局类名、内容原文
- [x] 所有动画都有具体参数(计数时长 / 缓动 / 错开 / 触发阈值,卡片过渡参数,悬停颜色和时长)
- [x] 所有图标都写了 lucide 组件名和尺寸(`X` 14)
- [x] logo:本块没有 logo
- [x] 全文没有形容词式描述、没有相对引用、没有二选一(禁用词计数 0,域名计数 0)
- [x] App.tsx 和 preview.html 都只按 prompt.md 写

## 验收记录

- compare.js 最终得分(编译后的 preview.html,按序号):**100 / 100,量化达标**(24 / 24 项 PASS:页面背景、背景色 1–2、文字色 1–3、h2 56px / 900、h3 26px / 700、body 17px / 400、button 16px / 400、容器 1280px、页面总高、区块数 1、角色 features、列数 2、高度 707 / 707、动效、阴影有、渐变无、手机导航)。未用 `--map`
- 原站数据按 verify.md「功能区模式」裁成这一块(另存 desktop-stats.json / mobile-stats.json):桌面是把其他元素全部隐藏、把订阅卡移进本块后重跑 extract.js;手机是隐藏其他元素后重跑(订阅卡在手机端本来就 `display:none`);`nav` 改成 `{ "present": false }`;页面总高改为本块高 + 上下 10vh(桌面 887,手机 1510);本块没有按钮组(原站按钮组来自导航和其他块),`buttons` / `interactions.targets` 为空
- 手机端:原站 3 段(说明 130 / 台账 775 / 链接行 193)对预览 3 段(108 / 775 / 239),全部单列;h2 28px / 900 两边一致;容器 768px 两边一致
- 未比较项手量:原站没有 h1、small 和按钮组。订阅按钮两边都是 IBM Plex Mono 10px / 0.16em / 琥珀色,高 39px,悬停底色 #faa80f、文字 #040c16(实测)
- 宽屏:1920 原站区块 x 320、宽 1280、高 707、单条宽 580,预览 320 / 1280 / 707 / 580;2560 原站 640 / 1280 / 707 / 580,预览相同
- 手机 390:和原站并排看,单列、左细线、名称 20px,订阅卡隐藏,开关在右上角可见,无横向滚动
- 交互:订阅按钮悬停变琥珀色实测;提交后显示感谢语(不发请求);关闭按钮移除卡片;语言切换中英来回正常,`<html lang>` 和 `localStorage.lang` 同步
- i18n-check:1440 / 390 × en / zh 全部通过(放行 Fennmoor、Tarnby Basin、六座水库名、五条河名、Fennmoor Water Board、Brimwater、you@example.com);中文首屏和手机整页截图看过,无重叠;手机中文大标题断成「为 Fennmoor 供水的六座 / 水库」两行,可接受
- 字体:截图确认 Playfair Display、Noto Serif SC 生效
- preview.html 外部请求:fonts.googleapis.com、fonts.gstatic.com;编译后无 cdn.tailwindcss.com,无原站域名
- App.tsx:tsc 只报找不到 react / motion / lucide 类型(仓库未装依赖),无其他错误
- 封面:make-cover.mjs 首屏 1440×900 → 1200×750 webp,计数已到终值、订阅卡已出现
- 临时文件:原站截图和采集数据只在会话 scratchpad 的 site-capture/ 下本站目录,交接前整目录删除(未用 cleanup-temp.py)

## 上传记录

- 2026-11-13:用户看过预览后同意发布,模板文件没有改动(不依赖外部图片,只用 Google Fonts)。Chrome 里已登录的线上后台,`POST /api/uploads` → PUT R2 → `POST /api/items`(status published,会发 Discord 通知),id `2ca8b52408c5`;上传前按品牌名查重,没有重复
- 验证(不登录):中英详情页、封面、预览都是 200,线上预览和封面的 SHA-256 与本地一致;线上共 108 个条目
