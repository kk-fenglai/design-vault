# Leon Vasari · Curved VHS Film Archive

来源：用户粘贴的设计提示词「Leon Vasari: Curved VHS Archive (exact recreation prompt)」。不是 site-to-template 抽取，没有原站可对照，所以没有 compare.js 分数。
生成：2026-11-28

## 上传

运行 GitHub Actions 的「Upload template」工作流，输入 `leon-vasari-vhs-archive-20261128`，会建成草稿，到 /admin/templates 检查后再发布。行业整站模板 · 作品集（导演的影片档案，带详情页）。源码语言 html：`App.html` 和 `preview.html` 是同一个文件，单独打开就能用：字体走 Google Fonts，四张拼图走 Higgsfield 图片代理（返回 `Access-Control-Allow-Origin: *`）。封面 `cover.webp` 是 1440×900 首屏，书架停稳后截取，2 倍像素缩到 1200×750。

## 和原提示词的差别（都已写进 prompt.md）

1. **字体改走 Google Fonts**：原提示词把五种字体以 base64 WOFF2 内嵌，我们拿不到原文件。改成两条 Google Fonts 链接，第二条用 `text=映画の記憶` 只取 Noto Sans JP 800 的五个字，配合 `display=block`，效果等同原来的「Noto Sans JP Big」子集。原文里内嵌但页面上看不见的 Noto Serif SC 700，改成中文简介用的 Noto Serif SC 500
2. **加了 EN / 中文切换**（第 14 节）：放在顶栏右侧最前面，是 21px 高的描边小盒，当前语言实心钴蓝，手机上保留。字典 24 条，片名、类型、简介各自带中文字段。罗马音、日文汉字、「LEON VASARI」、年份和按钮里的日文半句两种语言都不变，这是设计的一部分。中文界面用 Noto Sans SC（中性无衬线，跟 Inter Tight 搭）；简介用 Noto Serif SC，对应英文的 Newsreader 衬线。日文片段都包在 `lang="ja"` 里，所以切到中文后仍用日文字形
3. 中文下署名行不用斜体：中文没有真斜体，浏览器硬斜会很难看
4. 光标里的「OPEN / 開く」用缩放弹出，不用透明度。原提示词写的是「label pops in」，同时又要求全页不用透明度渐变，按后者统一
5. 循环回绕：原文只写「s 超过 ±4 圈就整圈平移」，这里明确为偏离起点 48（4×12）就把 s、T 和拖动起点一起平移 48，画面不变
6. 手机端年份标签「隔一个隐藏」：8 个标签里藏 1960、1970、1980，保留 1990，免得最右端没有刻度字
7. 小处按画面补齐：年份标签离线 29px、关闭按钮和详情页品牌的位置、手机详情页的间距（第 17 节）

## 素材

| 素材 | 用途 |
|---|---|
| Higgsfield 拼图 covers（1744×2336 WebP，约 1.1MB） | 12 张封面，4×3 排列 |
| Higgsfield 拼图 spines（2688×1152，约 0.9MB） | 一排 12 条书脊，用其中 9 条 |
| Higgsfield 拼图 fix（1520×2688，约 0.9MB） | 重画的书脊 RIVER OF SALT |
| Higgsfield 拼图 fix2（1520×2688，约 0.6MB） | 重画的书脊 THE OBSERVER、LIGHT IN THE STORM |

四张都是外链，地址写在 prompt.md 第 3 节。都是原提示词作者用 Higgsfield GPT Image 生成的虚构录像带图，没有真实品牌。24 个裁切框已经逐个叠在原图上核对过，全部对齐。

## 验收记录（本机 Chromium 无头）

- 电脑 1440×900（英文）：每侧约 11 盘带，越远越小、越暗、越密，两端下沉成碗形；正中封面转正，带地面阴影；播放圆环在封面左下角；控制台无报错，没有横向溢出
- 切换：点「下一部」后两盘带同时转动（截到中途帧，两边都露出半个封面），片名从遮罩里滑出滑入，年表圆点从 1971 走到 1973；←键回到 Noon in Ashes
- 光标：停在停稳的封面上变成钴蓝实心圆加「OPEN 開く」，在箭头上缩小
- 详情：点封面后，一张空白纸从封面位置展开铺满全屏；文字逐行升起，海报晕开；Esc 收回封面，详情层隐藏
- 年表：点 1985 附近，书架绕最短的方向转到 A Quiet War
- 拖动：向左拖 400px 换到 The Last Summer，松手后不会误触打开详情
- 手机 390×844（中文）：顶部是品牌、语言切换、汉堡；片名「灰烬正午」，年份「1971 — 西部片」；箭头在两侧，年表在下面，页面没有横向溢出
- 手机中文详情（同时开「减少动态效果」）：海报在上，标题「观察者」，简介用 Noto Serif SC；一屏放得下；海报立即完整显示，片名换成「观察者」时没有滑动
- 刷新后语言保持，`<html lang>` 和页面标题都跟着切换
- 本机只有软件渲染，没测真实显卡上的帧率。36 盘带都是 CSS 3D 变换，不用 WebGL
