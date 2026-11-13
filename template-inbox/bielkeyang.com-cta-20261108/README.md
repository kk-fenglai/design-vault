# Ostra & Lind · Team Portrait Contact CTA

来源:https://bielkeyang.com/(仅记录出处;本模板为按其视觉语言重建的原创实现,不含对方的代码、文案或素材)
生成:2026-11-08,site-to-template(批量功能区模式,site-scout brief 指定的单块)

## 区块对应

- brief 初筛序号 #10(roleGuess=grid,误判)。本次桌面采集仍是 #10:div.inner,top 12237,高 695,flex 3 列 / 3 卡 / 6 图(每张肖像 picture+img)/ 22 链接,和描述一致,按序号计分,未用 --map
- 它是原站 `<footer>` 的第一块;页脚底行(版权、「See also」姊妹工作室)不在这块,不做
- 手机端整页采集只到前 14 块,这块不在里面,所以手机基准是隔离后重跑得到的(见验收记录)
- 与 brief 不一致、以截图和计算样式为准的两点:
  1. **邀请语不是衬线字**:实测字体是 Deckard(几何感无衬线,32px/400),Martina Plantijn 只在页面别处用。最初替代字用无衬线 Figtree;2026-11-13 用户觉得不好看,要求换成有艺术感的字体,改用衬线展示字 Instrument Serif(见替代说明),这一项从此有意偏离原站
  2. **肖像圆角是 10px**(不是直角或 2px);底色实测 #0e1527(brief 估 #0b1230);按钮淡黄实测 #f5e3a3(brief 估 #fbeea0)
- 手机端原站是肖像两列换行(第三张单独一行),侧栏移到下方,本模板照做

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`
2. 第 2 步「基本信息」按 `meta.json` 填:类型 功能区模板,分类 CTA 横幅,标题(中英)、标签(中英)、简介(中英);封面选 `cover.webp`
3. 第 3 步「提示词与源码」:`prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言选 tsx;存为草稿
4. 到 /admin/templates 打开草稿,看预览、提示词、源码三个标签页正常再发布

## 替代说明

| 原站 | 本模板 |
|---|---|
| Deckard(商业字体,邀请语 / 人名 / 地址) | Instrument Serif 400(Google Fonts,衬线展示字;用户要求的艺术感字体,有意偏离原站的无衬线)。邀请语第二行用它的斜体;标题从 32px 放大到 40px(1440 下)、手机 24px → 28px、行高 1.3 → 1.15,因为这款字的 x 高度小 |
| ABC Rom Mono(商业字体,所有小号大写字) | IBM Plex Mono 400(比原字略宽,1440 下话题胶囊排成 2/3/3,原站 3/3/2) |
| 背景 q5 canvas(随指针变化的竖条图案) | 纯 CSS `.bar-field`:两层 repeating-linear-gradient + 径向遮罩,静态 |
| 中文 | 邀请语 / 人名 / 地址用 Noto Serif SC 400(配衬线展示字),小字仍是 Noto Sans SC 400;中文下字距归零、标题行高 1.4、第二行不倾斜 |
| 品牌、人名、职位、地址、电话、邮箱、话题标签 | 全部自写,虚构设计工作室 Ostra & Lind;原站挪威语文案一律未用 |

## 素材来源(Unsplash,Unsplash 许可)

| 位置 | 地址 | 画面 |
|---|---|---|
| 肖像 1(Jonas Ostra) | https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&h=750&q=80&auto=format&fit=crop&crop=faces | 男性正面,灰蓝布景 |
| 肖像 2(Ida Lind) | https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=600&h=750&q=80&auto=format&fit=crop&crop=faces | 女性正面,浅粉布景 |
| 肖像 3(Selma Varga) | https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&h=750&q=80&auto=format&fit=crop&crop=faces | 女性正面,蓝紫布景 |

三张都按 600×750 逐张看过:正面、纯色布景(和原站的彩色布景照一致),没有可读文字和品牌标志。2026-11-13 从 Lorem Picsum 换成 Unsplash 直链:picsum.photos 在用户网络下超时,预览里三张肖像是空的。

## 检查清单(spec 第五节)

- [x] 开场 ≤ 25 词并列出全部依赖(React、Tailwind CSS v4、motion/react、lucide-react)
- [x] 字体有 Google Fonts 链接,并指定了 `--font-sans` / `--font-mono`
- [x] 特殊效果(竖条网格纹理、揭示动画)有可直接粘贴的 CSS
- [x] 每个图片位置都有完整地址("must be exactly this URL")
- [x] 每个元素类名写全,文案逐字给出
- [x] 动画写明:入场无;滚动揭示 opacity 0 / x 15 → 0.25s,7 项依次 0.05s;悬停(按钮、胶囊、链接)
- [x] 图标写了 lucide 组件名和尺寸(ArrowRight 14 ×2);本块没有 logo
- [x] 双语段落 + 完整中文字典
- [x] Design Constraints 写成禁令
- [x] 形容词计数 0、域名命中 0

## 验收记录

- **2026-11-13 换字体后**:下面的 compare.js 分数和手量数字是换字体之前(Figtree、标题 32px)的,换字体后没有重跑。换后实测:1440 标题 40px / 行高 46px、中文 40px / 行高 56px;390 标题 28px;中英、1440 / 390 四种情况都没有横向溢出,Instrument Serif 和 Noto Serif SC 都已加载

- compare.js 最终得分(编译后的 preview.html):**100 / 100**(36/36,按序号,未用 --map),结论:量化达标,无 WARN
- 比较基准(按 verify.md「功能区模式」裁成这一块):把原站页面上除这块和页脚背景 canvas 以外的元素全部隐藏、页脚高度收成这块的高度后重跑 extract.js(桌面 / 手机),`sections` 只留整页采集里的 #10,`nav` 设 `{ "present": false }`。原站 body 的 #fffefb 在这块周围看不见(这块四周都是 #0e1527),所以把 `pageBackground` 改为 #0e1527;其余数据未改
- 未比较项手量:h1 / h3 / body 原站这块没有,不适用。最大标题 1440:原站 32px/400 @y30,预览 32px/400 @y30;按钮 原站 196×40,预览 185×40(英文文案略短);肖像 原站 296×370 @x20/335/650,预览完全相同;侧栏 x 1086 两边相同;块高 695 vs 700
- 手机 390:原站标题 24px、肖像 165×206 两列、侧栏在下;预览相同,块高 1213 vs 1227;按钮文字不折行
- 宽屏:1920 原站标题 42.7px、肖像 395×494、侧栏 x 1463;预览标题 42.67px、肖像 399×498、侧栏 x 1406。2560 原站内容限宽居中(肖像左缘 x 362),预览同样 1920 限宽居中(x 340)
- 动效:原站这块 7 项滚动揭示(x 15px → 0,0.25s),预览 7 项相同;悬停实测:按钮 #f5e3a3 → #fffefb,胶囊 #18306d → #000000
- 原站背景 canvas 随指针变化,预览是静态纹理(交互探针在这块没读到可量化的视差参数,不编)
- i18n-check:全部通过(1440 / 390,中英;放行品牌名、人名、地址、邮箱、平台名);中文首屏、肖像区和侧栏看过,标题两行、无难看断行
- preview.html 外部请求:fonts.googleapis.com、fonts.gstatic.com、images.unsplash.com(编译后无 Tailwind CDN)
- 禁用词计数:0;域名命中:仅本文件
- 临时文件:原站截图和采集数据只在会话 scratchpad 的 site-capture/ 临时目录 下,交接前已整目录删除

## 上传记录

- 2026-11-13:补照片、换字体后用户验收通过,要求发布。Chrome 里已登录的线上后台,`POST /api/uploads` → PUT R2 → `POST /api/items`(status published,会发 Discord 通知),id `4a146dc08c2b`;上传前按品牌名查重,没有重复。线上地址 https://design-vault-chi.vercel.app/t/4a146dc08c2b
