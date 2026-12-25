# Halftone · Pinned Diamond-Iris Portrait Studio Site

来源:https://aperture.temlis.workers.dev/(仅记录出处;本模板为按其视觉语言重建的原创实现,不含对方的代码、文案或素材)
生成:2026-12-09,site-to-template(本机 aws-paris,playwright-core 直跑探针脚本代替 Playwright MCP;i18n-check / make-cover / compile-preview 用改了启动参数的临时副本跑在自带 Chromium 上)

**状态:量化达标。最终得分 100 / 100(编译后版本;桌面按序号,手机用 `--mobile-map` 对齐),严格按序号 94 / 100;第 7 节人工检查已做完。** 原站不是 3D(detect-3d:没有 WebGL 画布)。

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`(已预编译 Tailwind,不依赖 Play CDN)
2. 第 2 步「基本信息」按 `meta.json` 填:类型 **行业整站模板**,分类 **作品集**,标题 `Halftone · Pinned Diamond-Iris Portrait Studio Site` / `Halftone · 菱形开口钉屏人像工作室官网`,标签 `Pinned scroll stage, Diamond iris reveal, Full-bleed video hero, Condensed display type, Hover photo swap, Bilingual EN/ZH` / `钉屏滚动, 菱形开口转场, 满版视频首屏, 窄长展示字, 悬停换图, 中英双语`,简介中英文见 meta.json;封面选 `cover.webp`(不传封面,卡片会退回运行整个网站的 iframe,很慢)
3. 第 3 步「提示词与源码」:`prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言选 tsx;存为草稿
4. 到 /admin/templates 打开草稿,看预览、提示词、源码三个标签页都正常再发布

## 页面结构

黑底全站,1440 布局封顶(`--vw: min(1vw, 14.4px)`,内容列 1336px、左右 52px)。

1. **开场**:固定黑层中间一个菱形开口,1.8s 内从 45° 转到 90° 并扩到铺满视口;视频从发白低饱和「显影」到正常(1.6s);大标题逐字从压扁拉起(第一行从左、第二行从右,每字 50ms);导航 0.8s 起依次淡入
2. **钉屏 Intro(450vh,桌面)**:满版人像视频 + 底部奶油色 Anton 大标题「FRAMED ⟷ BY / LIGHTCATCHERS」(228px,第二行按宽度适配撑满 1336px)。滚动时首屏边框收成菱形并缩到 141px,标签和第一行词向两侧滑走、字母从两端向中间压扁;黑色 about 两列(Slow Process / Honest Frames)向中间收拢淡入;2.1 起两张半屏人像上下擦入,2.7 起宣言「WE FRAME PORTRAITS / THAT FEEL LIKE YOURSELF.」逐行升起,两个奶油色按钮淡入;钉屏结束后照片下移 25% 并变暗 0.6
3. **Services**:纸灰底,120px 三词两端对齐标题(逐字拉伸入场),右侧 429px 灰色导语,三列服务项
4. **Works**:整屏照片舞台 + 右上 72px 项目名列表 + 底部 200px「RECENT ⟷ FRAMES」;进入时闪光定格,标题逐字从右滑入;悬停项目名:奶油色标记方块跟随,其他项变暗,名字上滚换行,大图从标记处以菱形 iris 展开(600ms)
5. **Client notes**:12 栏网格引语(48px)+ 「TRUE [照片] WORDS」235px 灰字词带,照片宽度随滚动从 0 拉到 24.7,把两个词推开
6. **Closing**:工作室照片按 30 条横带自下而上展开;96px 标题带小标签;340px 玻璃表单(blur 15px,校验 + 提示);页脚五个链接 + 撑满整行的 HALFTONE 字标(逐字从 10 倍放大、模糊飞入)

手机 390:导航变两行(logo 在上、四个链接在下,语言开关右上);不钉屏,首屏视频占上 62%、标题在下方黑底;about 两列堆叠,中间一块旋转方形照片;两张宣言照片各 85svh;其余区块单列。

## 替代说明

| 原站 | 本模板 |
|---|---|
| 品牌和全部文案 | 虚构人像工作室 **Halftone**,文案全部重写;品牌名按原站字标宽度挑选(Anton 下 HALFTONE 1316px,原字标 1328px),与库内已有品牌不重复 |
| 字体 Anton / Inter Variable / Playfair Display | 同名 Google Fonts(Anton 400、Inter 500/600、Playfair Display 500),原站本来就用这三款 |
| 中文字体 | 气质表「粗体展示、海报」行:标题 ZCOOL QingKe HuangYou(窄长,配 Anton),正文 Noto Sans SC 500/600;中文展示字行高 1.12、字距归零,字标保留英文字距 |
| GSAP + SplitText + ScrollTrigger + Lenis | App.tsx:motion/react(入场、whileInView)+ requestAnimationFrame 读滚动位置算钉屏各阶段 + lenis;preview.html:CSS 过渡 / keyframes + 同样的 rAF 计算 + lenis CDN。各阶段的时间点、位移比例、缓动参数按原站读到的数值重写 |
| 开场菱形开口(原站用 evenodd path 裁切) | 自己的做法:一个 0 尺寸元素带 200vmax 黑色扩散阴影,动画宽高和旋转 |
| 结尾照片横带展开 | 同样效果,自己写的 polygon 计算(30 条 / 手机 12 条) |
| 首屏视频、全部照片 | Pexels(见下) |
| 首屏第二行 | 原站字恰好撑满;本模板用适配规则(最多放大 1.1 倍)撑满,1440 下 246px(原站 228px,差 8%) |

## 素材来源

| 位置 | 地址 | 来源 / 许可 |
|---|---|---|
| 首屏视频 | `https://videos.pexels.com/video-files/8328452/8328452-hd_1920_1080_25fps.mp4` | https://www.pexels.com/video/a-woman-posing-for-the-camera-8328452/ |
| 宣言左 | `pexels-photo-30743729` | https://www.pexels.com/photo/moody-portrait-of-a-man-with-mustache-30743729/ |
| 宣言右 | `pexels-photo-32321525` | https://www.pexels.com/photo/moody-portrait-of-young-man-with-crossed-arms-32321525/ |
| Works 1–6 | `37105847`、`16762656`、`16577924`、`12865900`、`39849785`、`33681512` | Pexels 对应 photo 页(design-map.json 的 `assets[]` 有完整链接) |
| 评价词带 / 手机菱形 | `pexels-photo-7408085` | https://www.pexels.com/photo/a-man-in-black-suit-smiling-7408085/ |
| 结尾背景 | `pexels-photo-696407` | https://www.pexels.com/photo/brown-wooden-armchair-on-brown-wooden-floor-696407/ |

全部为 Pexels License,模板里直接外链 `images.pexels.com` / `videos.pexels.com`。挑图:Pexels 搜索页连续第二次搜索时出现 Cloudflare 验证,没有绕过,改成每次只搜一个宽泛关键词、从一页结果里挑多个槽位(共 3 次搜索)。10 张照片逐张按 600px 宽看过、视频抽 4 帧看过:没有品牌标志、可读文字。

## 检查清单

- [x] 开场写清了做什么、第一眼看到什么、技术栈(React、Tailwind CSS v4、motion/react、lucide-react、lenis 1.1.13)、素材政策、字体
- [x] Scene and scale 写了参考视口、1440 封顶的 `--vw` 单位、内容列和边距
- [x] 字体有 Google Fonts 链接,并指定了 `--font-sans` / `--font-display` / `--font-serif`
- [x] 每个特殊效果有可直接粘贴的 CSS(`.t-small`、`.t-display`、`.clip-row`/`.mask`、`.glass`、`.field`、`.btn-cream`、`.lang-btn`)或公式(钉屏各阶段、菱形 iris、横带展开、字标飞入、适配规则)
- [x] 每个素材有完整地址("must be exactly this URL")
- [x] 每个文字元素有原文、字族字重、字号、字距、行高、颜色、位置
- [x] 每个动效有触发条件、时长、延迟、缓动和顺序
- [x] 图标:全站不用图标(提示词写明);logo 是完整 SVG(12px 菱形)+ Playfair 字标
- [x] 写了 Responsive、Language、Reduced motion / fallback
- [x] Design constraints 5 条禁令;Acceptance check 8 条,最后一条是没有真实品牌
- [x] 禁用形容词计数 0,对方域名 / 品牌名计数 0
- [x] App.tsx 按 prompt.md 写;`tsc --noEmit --strict`(真实 react / motion 类型,lenis 用最小声明)0 错误;用 esbuild 打包后在浏览器里跑了一遍,滚动全程截图和 preview.html 一致,1920 / 2560 下标题 246px、宽 1336px,和预览相同,无页面报错

## 验收记录

- **compare.js 最终得分(编译后的 preview.html):100 / 100(54 / 54),结论:量化达标**,命令带 `--mobile-map "0:0,1:1,2:5,3:6,4:7,5:8"`;**严格按序号 94 / 100**(差在 3 项手机列数,因为错位)
  - 为什么手机要对齐:原站手机端仍保留 3798px 高的 intro 包裹层(钉屏关了但高度还在,中间是大片黑屏),算作 1 块,共 6 块;本模板手机端不钉屏,首屏 / about / 两张宣言照片按顺序排开,算作 4 块,共 9 块。块数不同属于真错位;对照表:原站 0 导航 → 0,1 intro → 1 首屏,2 服务 → 5,3 作品 → 6,4 评价 → 7,5 页脚 → 8。桌面没有用 `--map`
  - 各轮:76(容器、区块切分、页尾字标折行)→ 85(换成 Halftone 字标宽度、各区块内层包裹)→ 89 → 88 → 93(联系区标题行改成两组带悬挂小标签)→ 96(服务标题第三个词 Considered → Matters,让手机三词宽度接近)→ 100 → 编译后 100 → 加 1440 封顶后重打 100
  - 通过项摘要:色板(#000000 / #f0efed / #d9d9d9 背景,#fceece / #676767 / #000000 文字,强调 #fceece)、h1 Anton 400、h2 96px、h3 28px、正文与按钮 14px / 600、页高 7458 vs 7447、导航 56px / absolute / 5 个链接 / 无模糊、6 个区块的角色 / 列数 / 高度(4050/492/900/627/582/392 vs 4050/514/900/627/533/386)、主按钮 44px / 直角 / #fceece、无阴影、无渐变、手机导航不折叠
  - 滚动揭示:原站 5 组,预览 6 组
- **未比较项手量**:small 字号两边都是 14px(原站全站小字就是 14px Inter 600,没有更小的字);secondary 按钮原站没有。首屏标题 1440 下原站 228px / 宽 1336px,本模板 246px / 宽 1336px(第二行适配撑满);字标原站 386px,本模板 392px
- **交互实测(编译后)**:悬停第 5 项 North Window → 激活项 4、照片切到第 5 张、其余变暗、标记移到该行;移出列表 → 回到第 3 项 Low Light;空表单提交 → 「Please add your email and a short message.」;填好提交 → 「Thank you. We will reply within two days.」;切中文后刷新仍是中文(`html[lang=zh-CN]`,标题「追光人 定格 / 每一个你」),切回 EN 还原
- **i18n-check**:1440 / 390 × en / zh 全部通过(放行 Halftone、EN、Mara Ellison、(120+)、you@example.com)。中文首屏、about、服务、作品、联系区、页脚截图都看过:页脚字标在中文下曾因字距归零折行,已改为字标保留英文字距并按 inline-block 实测宽度适配
- **手机 390**:首屏、服务、作品、页尾和原站手机截图并排看过;原站手机首屏同样是视频在上、标题在下方黑底;按钮文字不折行,无横向溢出
- **宽屏**:原站 1920 → h1 228px、宽 1336、页高 8437;2560 → 228px、1336、10417。本模板 1920 → 246px、1336、8443;2560 → 246px、1336、10423(加了 1440 封顶之前本模板在 2560 下标题 438px,已修)
- **外部请求**:只有 fonts.googleapis.com、fonts.gstatic.com、images.pexels.com、videos.pexels.com、cdn.jsdelivr.net(lenis);编译后不再请求 cdn.tailwindcss.com;没有请求原站域名
- **清理**:cleanup-temp.py 删除本次运行的临时图片 98 张 + 采集目录,约 8.8 MB;为了读动效参数临时下载的原站页面 HTML / JS 也已删除
