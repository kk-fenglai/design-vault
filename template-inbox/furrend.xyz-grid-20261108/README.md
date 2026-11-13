# Pawlore · Orange-Outlined Video Card Row

来源:https://furrend.xyz/(仅记录出处;本模板为按其视觉语言重建的原创实现,不含对方的代码、文案或素材)
生成:2026-11-08,site-to-template 批量功能区模式(brief 指定 #3 产品/作品网格;云端会话,用 playwright-core 直跑探针代替 Playwright MCP)

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`
2. 第 2 步「基本信息」按 `meta.json` 填:类型 **功能区模板**,分类 **产品/作品网格**,标题 `Pawlore · Orange-Outlined Video Card Row` / `Pawlore · 橙色描边竖版视频卡片排`,标签 `Orange, Vertical video cards, Horizontal scroll, Corner brackets, Chunky display type, Bilingual EN/ZH` / `橙色, 竖版视频卡, 横向滚动, 角括号装饰, 粗圆展示字, 中英双语`,简介见 meta.json;封面选 `cover.webp`
3. 第 3 步「提示词与源码」:`prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言选 tsx;**存为草稿**
4. 到 /admin/templates 打开草稿,看预览、提示词、源码三个标签页都正常再发布

## 这一块是什么

初筛 #3,采集后仍是 #3(role=grid、top 2454、高 865、flex 10 列、10 卡、10 图),与 brief 一致。橙色底上一块白色 32px 圆角面板(1152 宽),左上超粗橙色标题(62px)+ 一行 24px 橙色副标带「>」链接;下面是横向滚动的一排 10 张 9:16 竖版卡片(324×576,间距 24,桌面可见 3 张),1px 橙色描边、30px 圆角、黑底,正中一个 64px 半透明黑色(60%)播放圆钮;悬停卡片放大 1.02 并出橙色光晕(0.5s ease-in-out)。按 brief 加了四角橙色 L 形角括号(24px、2px)。卡片支持鼠标拖拽横滑,触屏 / 触控板用原生横向滚动。预览页背景是平涂 #ff4b00,面板上下各留 10vh。语言开关:面板是白色,所以用橙色描边小胶囊(当前语言橙底白字),放在面板右上角、右上角括号里面。

品牌 Pawlore 与同站「Hero 首屏」模板(同一批的另一个文件夹)共用。

## 替代说明

| 原站 | 本模板 |
|---|---|
| 展示字 Catalpa Ultrablack(商业字体,单一超粗字重,登记为 400) | Rubik 可变字体,`font-weight: 400` + `font-variation-settings: "wght" 900`,当作单字重超粗展示字(本块原站标题是 div,字号不进分数) |
| 正文 Inter | Inter(同款) |
| 中文 | 标题 ZCOOL KuaiLe,正文 Noto Sans SC(「儿童、玩趣、圆润」一行) |
| 10 段创作者竖版视频 | 10 段 Mixkit 宠物短片(720p,静音循环;9 段是横版,由 `object-cover` 居中裁成 9:16)。不自动播放:鼠标悬停播放、移开暂停,点击 / 点按切换播放和暂停,播放时圆钮淡出。2026-11-13 用户要求加视频,替换了原来的 10 张 Lorem Picsum 竖图(picsum.photos 在用户网络下也打不开) |
| brief 写的「约 2px 描边、约 20px 圆角、标题约 56px」 | 按实测:卡片 1px 描边、30px 圆角,面板 32px 圆角,标题 62px(手机 28px) |
| 四角 L 形角括号 | 采集截图里不明显(可能是圆角外露出的橙色),按 brief 要求加上,2px 橙线,距角 14px |
| 原站播放圆钮圆角 50% | 同样用 `rounded-[50%]` |
| 文案 | 全部自写 |

## 素材来源

| 位置 | 来源 | 画面 |
|---|---|---|
| 卡片 1 | `https://assets.mixkit.co/videos/45864/45864-720.mp4` | 坐在草地上吐舌头的柯基 |
| 卡片 2 | `https://assets.mixkit.co/videos/49058/49058-720.mp4` | 戴圆框墨镜的灰猫 |
| 卡片 3 | `https://assets.mixkit.co/videos/1548/1548-720.mp4` | 户外喘气的棕白边牧(原片就是竖版 720×1280) |
| 卡片 4 | `https://assets.mixkit.co/videos/45843/45843-720.mp4` | 草地上小跑的巴哥犬 |
| 卡片 5 | `https://assets.mixkit.co/videos/4103/4103-720.mp4` | 蜷在草帽里的暹罗猫 |
| 卡片 6 | `https://assets.mixkit.co/videos/50669/50669-720.mp4` | 咧嘴喘气的比特犬 |
| 卡片 7 | `https://assets.mixkit.co/videos/1778/1778-720.mp4` | 被挠下巴的花白猫 |
| 卡片 8 | `https://assets.mixkit.co/videos/50686/50686-720.mp4` | 白色背景前的黑白边牧 |
| 卡片 9 | `https://assets.mixkit.co/videos/33017/33017-720.mp4` | 挤在一个碗边吃饭的小狗 |
| 卡片 10 | `https://assets.mixkit.co/videos/1552/1552-720.mp4` | 盯着镜头的边牧 |

均为 Mixkit 免费素材(Mixkit Stock Video Free License),直接引用 assets.mixkit.co 的地址,地址后加 `#t=1` 让浏览器在播放前显示第 1 秒的画面。10 段都按 9:16 居中裁切看过首帧:主体在画面中间,没有可读文字或品牌标志。

## 检查清单

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react、lucide-react)
- [x] 字体有 Google Fonts 链接,并指定了 Tailwind 变量 `--font-sans`
- [x] 每个特殊视觉效果都有可直接粘贴的 CSS(`display-black`、`clip-scroller`、`corner-tick`)
- [x] 每个素材位置都有完整地址("must be exactly these URLs")
- [x] 每个区块都有容器类名、布局类名、内容原文
- [x] 所有动画都有具体参数(悬停 0.5s ease-in-out scale 1.02 + 光晕;入场 / 滚动揭示写明 none;拖拽公式)
- [x] 所有图标都写了 lucide 组件名和尺寸(Play 24)
- [x] logo 是完整 SVG 代码(本块没有 logo)
- [x] 全文没有形容词式描述、没有相对引用、没有二选一(禁用词计数 0)
- [x] 不看任何截图,仅凭文字就能还原页面

## 验收记录

- **2026-11-13 换成视频后**:下面的 compare.js 分数是换视频之前(10 张图片)的,之后没有重跑。换后实测(1440 和 390):10 段视频都加载出首帧;悬停第 2 张开始播放、圆钮透明度 1 → 0,点击暂停、再点继续,鼠标移开暂停;拖拽横滑正常(不会误触发播放);中文下 10 条视频说明都已翻译;手机点按可播放,没有横向溢出;控制台无报错

- compare.js 最终得分(**编译后的** preview.html,按序号):**100 / 100(20 / 20),结论:量化达标**,无 WARN。第一轮 95(最常用圆角读成 9999px:播放圆钮用了 rounded-full),改成和原站一样的 `rounded-[50%]` 后 100;之后为手机端标题让开语言开关加了 `pr-24`,重新编译、重新打分仍是 100
- 原站数据按 verify.md「功能区模式」裁剪(另存 desktop-grid.json / mobile-grid.json,原文件未改):`sections` 只留 #3;`nav` → `{present:false}`;`pageHeight` → 865(这一块的高度);`backgroundColors` 只留这一块的 #ffffff / #000000 / #000000@60%;`textColors` 只留 #ff4b00;`accentColors` 清空(这一块没有带底色的按钮 / 链接);`borderColors` 留 #ff4b00;`type`:这一块没有 h1–h4 / small / button,设 null;`body` 原值 18.4px 取自 Hero 导语,换成这一块副标的实测值(24px / 手机 16px,Inter 400);`radii` 只留这一块的 30px / 50% / 32px;`buttons` 和 `interactions.targets` 都来自别的块,清空
- 未比较项:h1 / h2 / h3 / small / button 字号、主次按钮——这一块都没有。显眼元素手量(1440,原站 / 预览):标题 62px / 62px(预览用 h2);副标 24px / 24px;面板 1152×865 / 1152×872;卡片 324×576 / 324×576,第一张 x 距面板左 64 / 64;手机面板 358×695 / 358×约 700,卡片 300×533 / 300×533
- 宽屏(原站 / 预览):1920 面板 x=384 宽 1152、卡片 x=448 / 面板 x=384、卡片 x=448;2560 面板 x=704、卡片 x=768 / 同
- 交互:鼠标从 x=700 拖到 400,滚动 0 → 300;卡片悬停实测 scale(1.02);语言切中文再切回英文,标题和 `<html lang>` 都还原
- 动效:原站滚动揭示 0 组 / 预览 0 组;卡片悬停有;原站其他块的微小鼠标视差(< 4px)不属于这一块,不做
- i18n-check(编译版):1440 / 390 × en / zh 全部通过;中文手机端看过:标题一行、副标一行,不压开关
- 外部请求(编译版):fonts.googleapis.com、fonts.gstatic.com、assets.mixkit.co(10 段视频,共约 45 MB,`preload="metadata"`,不播放时只取开头一小段);没有对方域名
- 封面:面板比一屏高,封面截到卡片下缘,底部被裁掉一截(可接受)
- 禁用词计数:0;域名命中:仅本文件来源行
- 临时文件:做完删除整个 scratchpad 下 `site-capture/` 下本站的采集目录

## 上传记录

- 2026-11-13:换成视频后用户验收通过,同意发布。Chrome 里已登录的线上后台,`POST /api/uploads` → PUT R2 → `POST /api/items`(status published,会发 Discord 通知),id `22da57678b4c`;上传前按品牌名查重,线上只有同品牌的 Hero 模板(fa526a4921ca),不是重复。线上地址 https://design-vault-chi.vercel.app/t/22da57678b4c
