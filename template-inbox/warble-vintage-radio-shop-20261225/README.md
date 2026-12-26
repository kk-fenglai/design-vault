# Warble & Co · 转动调谐盘的老收音机商店

来源: https://motionsites.ai/preview/camera-shop （主题筛选 Retro，免费预览页，2026-12-25 实测）。只借颜色、字体、尺寸、布局骨架和动效参数，品牌、文案、代码、图片全部原创。
生成：2026-12-25，轨道 live（有能打开、能测量的原页面）。

## 上传

**严格分 19，用户同意例外（2026-12-26）：** 站长看过页面后同意破例上线：第四轮主画面评审 19/25，差 1 分，主要扣在转动表盘的滚动距离在整页截图里显示为空白；其余小毛病已修

四轮的结果见 `verdict.json`，结论仍是 `paused`，没有改过。第四轮之后修了：领结和野餐两台的抠图边缘、瓢虫的饱和度、手机菜单和购物袋打开时后面的页面、抽屉标题被光晕盖住、预约日期的写法、尺寸区标题的字号。上传时把上面冒号后面那句原样填进 `exception`。

运行 GitHub Actions 的「Upload template」工作流，`dir=warble-vintage-radio-shop-20261225`，`track=live`，建成草稿。

- **分类：** 行业整站模板 · 电商。
- **源码和预览：** `App.tsx` 是 React + Tailwind 可复制源码，`preview.html` 是同一份组件编译成的单文件，图片在 `assets/`，所以预览打成 `preview.zip`（`index.html` 就是 `preview.html`）。外部请求只有 Google Fonts。

## 从原页面借了什么

数值都在 1440 宽实测：

- 颜色：近黑底 #050608 / #101114 / #121317，浅字，一个蓝色强调色 #3d7bff；
- 字体：Barlow Condensed（h1 106.56px、h2 95.04px，字重 600）、Barlow Semi Condensed 小标签、Inter 正文 15.55px；
- 顶栏 70px 高、固定、模糊 14px，四个文字入口；主按钮 44px 高、全圆角；
- 结构：首屏钉住，商品停在一个巨大圆环上，滚动或拖动转到下一件；后面依次是大标题加图形、三列清单、到店信息加表单、满宽字标页脚；商品用侧边抽屉购买。

## 改了什么

1. 主题从相机换成老收音机。镜头环变成调谐盘，六台收音机各停在 550 到 1550 kHz（中波）的一个频率上，和照片里刻度盘的数字对得上。
2. 光圈图形换成调谐眼，指针移上去阴影合拢。抽屉里的样片换成「听听它的声音」，用 Web Audio 现场合成，按扬声器大小处理。
3. 首屏转盘用的滚动距离从 400vh 缩到 345px（手机 35svh），滚轮一格正好换一台。转完最后一台后，首屏往下多了一段「家里的架子放得下吗？」，六台收音机左右错开，写着尺寸和重量，点开就是抽屉。**原页面没有这一段**，它和转盘在同一个区块里，所以对比时算在首屏的高度里。
4. 手机上加了菜单按钮。原页面没有，手机上部分入口只能靠滚动找到。
5. 主按钮底色用 #2f6ae8，白字对比度约 4.8:1。原来的 #3d7bff 只有约 3.9:1，留给线条和指示。
6. 页脚的大字标换成 Yesteryear，一种 1940 年代镀铬铭牌风格的手写体，纯色。原来是 Barlow Condensed 全大写加渐变，和很多模板的页脚一样，看着像 AI 做的。只有页脚用这个字体。
7. 加了中英文切换，文字都在一份 `CONTENT` 里。中文标题和正文都用 Noto Sans SC，标题 700。

## 素材

收音机和零件都是真实照片，来自 Wikimedia Commons，许可是 CC0 或公有领域，允许修改和商用。没有 AI 生成的图片，没有 3D 渲染图，也没有用原页面的素材。

| 文件 | 页面里的名字 | 照片出处 | 作者 | 许可 | 涂掉的标记 |
|---|---|---|---|---|---|
| `bowtie.webp` | 领结 | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Radio,_Model_K_412_R,_Zenith_Radio_Corporation,_Chicago,_1952-1953,_Bakelite_case_-_Museum_f%C3%BCr_Angewandte_Kunst_K%C3%B6ln_-_Cologne,_Germany_-_DSC09645.jpg) | Daderot | CC0 | 面板上的厂名涂掉，徽章上的首字母抹平 |
| `slipstream.webp` | 流线 | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Radio,_Model_308U,_Talisman,_Tesla,_Czechoslovakia,_c._1953,_Bakelite_case_-_Museum_f%C3%BCr_Angewandte_Kunst_K%C3%B6ln_-_Cologne,_Germany_-_DSC09685.jpg) | Daderot | CC0 | 刻度盘中间圆片上的厂标涂掉 |
| `moon.webp` | 满月 | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Radio,_Model_AD_65,_designed_by_Wells_Coates,_Ekco_USA,_1932,_Bakelite_case_-_Museum_f%C3%BCr_Angewandte_Kunst_K%C3%B6ln_-_Cologne,_Germany_-_DSC09649.jpg) | Daderot | CC0 | 无 |
| `ribbon.webp` | 丝带 | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Radio,_Model_52A,_Addison_Industries,_Toronto,_Canada,_1940,_Catalin_case_-_Museum_f%C3%BCr_Angewandte_Kunst_K%C3%B6ln_-_Cologne,_Germany_-_DSC09465.jpg) | Daderot | CC0 | 刻度盘上的厂名涂掉 |
| `ladybird.webp` | 瓢虫 | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Radio,_Series_S-Grill,_Motorola,_Chicago,_1939,_plastic_case_-_Museum_f%C3%BCr_Angewandte_Kunst_K%C3%B6ln_-_Cologne,_Germany_-_DSC09644.jpg) | Daderot | CC0 | 刻度盘下方的厂名涂掉 |
| `picnic.webp` | 野餐 | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Radio_receiver,_transistor,_AGA,_1960s,_TeM48048_-_Tekniska_museet_-_Stockholm,_Sweden_-_DSC01588.JPG) | Daderot | CC0 | 皮面上的压印厂名涂掉 |
| `ladybird-honey.webp` | 蜜色瓢虫 | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Radio,_Series_S-Grill,_Motorola,_Chicago,_1939,_plastic_case_-_Museum_f%C3%BCr_Angewandte_Kunst_K%C3%B6ln_-_Cologne,_Germany_-_DSC09642.jpg) | Daderot | CC0 | 刻度盘下方的厂名涂掉 |
| `ribbon-night.webp` | 夜色丝带 | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Radio,_Model_52A,_Addison_Industries,_Toronto,_Canada,_1940,_Catalin_case_-_Museum_f%C3%BCr_Angewandte_Kunst_K%C3%B6ln_-_Cologne,_Germany_-_DSC09460.jpg) | Daderot | CC0 | 刻度盘上的厂名涂掉 |
| `night-train.webp` | 夜行列车 | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Radio,_Model_6110,_Rocket,_designed_by_Clarence_Karstadt,_Sears,_Roebuck_%26_Co.,_Chicago,_1938,_Bakelite_case_-_Museum_f%C3%BCr_Angewandte_Kunst_K%C3%B6ln_-_Cologne,_Germany_-_DSC09657.jpg) | Daderot | CC0 | 无 |
| `valve.webp` | 电子管 | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Cylindrical_Audion,_made_by_Lee_deForest%27s_laboratory,_c._late_1910s-1920s_-_National_Electronics_Museum_-_DSC00107.JPG) | Daderot | CC0 | 无 |
| `valve-tall.webp` | 细长电子管 | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:VT1_Detector-Amplifier_Triode,_Western_Electric,_c._1917_-_National_Electronics_Museum_-_DSC00110.JPG) | Daderot | CC0 | 无 |
| `knob.webp` | 旋钮 | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:23mm_knob_with_numbered_dial_02(DXO).jpg) | Retired electrician | CC0 | 无 |
| `screwdriver.webp` | 螺丝刀 | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Flat_minus_screwdriver_on_table.jpg) | Leon Brooks | 公有领域 | 无 |

- **改动：** 抠掉背景，调了明暗，瓢虫略降了饱和度，领结裁掉了左旋钮后面只反光的后壳，手工涂掉看得清的厂名和商标，没有用 AI 修图。刻度盘上的电台名和城市名保留。
- **虚构部分：** 页面里的名字、年份、尺寸、价格和维修记录都是编的，不代表照片里那台机器的真实型号。真实厂名只在上面的出处链接里出现。
- **为什么不是 Unsplash：** 先试了 Unsplash，它对自动访问返回 401 和人机验证，没有绕过，改用 Commons。
- **去掉的零件：** 电池和喇叭单元没找到没有商标的好照片，直接删掉了。

## 验收记录

自测、对比和独立评审的分数由质量关卡写在 `verdict.json`。

- **对比唯一的差别：** 手机上的菜单按钮（上面第 4 条，有意加的）。
- **整页截图里的空白：** 首屏是钉住的，整页截图里「家里的架子放得下吗？」下面约半屏的空白（345px 加正常间距）是转盘用的滚动距离。访客滚动时看到的是调谐盘在转，看不到这段空白。
- **看过的尺寸：** 390、768、1024、1280、1366、1440、1920、2560，六台收音机、抽屉、购物袋、手机菜单、预约摘要都看过。
- **断行：** 1440 和 390 的中文都按标点断行，没有断在词中间。
- **没测：** 真机触屏和 Safari。
