# 品味关 · 英文字体与照片素材(用户 2026-11-13 定)

量化分数高不等于好看。2026-11-13 验收一批整站时,用户直接指出两类问题:**英文字体太廉价**(Neue Montreal 被换成 Work Sans,看着像默认模板)和**素材太丑**(Hero 下面一大块空色、作品卡是自画的几何色块、成员头像是字母图标、picsum 人像加载不出来)。这些模板后来都要返工才能发布。本文件的规则在第 2 步选字体、找素材时用,在第 5 步验收时再查一遍。

## 1. 英文字体

### 不要用作标题或正文主字体

Work Sans、Open Sans、Roboto、Lato、Montserrat、Poppins、Raleway、Nunito、Source Sans 3、Arial / Helvetica(只能当后备)。这些字太常见,一眼就是「默认模板」。原站本来就用其中一款时可以照用,README 写明「原站即此字体」。

### 按气质换成这些(都在 Google Fonts)

| 原站气质(常见商业字体) | 首选 | 备选 |
|---|---|---|
| 系统字体和 Inter(Inter、Inter Display、SF Pro、-apple-system、Segoe UI) | **Inter** | Inter Tight(大标题) |
| 中性 grotesk(Neue Montreal、Söhne、Suisse、GT America、Aeonik、Helvetica Now、Haas) | **Geist** | Inter Tight(大标题)、Schibsted Grotesk、Hanken Grotesk、Instrument Sans |
| 几何无衬线(Graphik、Circular、Gilroy、Proxima Nova、Avenir、Satoshi、General Sans) | **Manrope** | Plus Jakarta Sans、Sora、Outfit |
| 编辑感衬线(Tiempos、Canela、GT Super、Editorial New、Reckless、PP Editorial) | **Instrument Serif** | Fraunces、Newsreader、Playfair Display、Cormorant Garamond、DM Serif Display |
| 宽体 / 展示字(Clash Display、Cabinet Grotesk、Monument Extended、PP Mori) | **Bricolage Grotesque** | Syne、Unbounded、Familjen Grotesk |
| 等宽(SF Mono、Menlo、Berkeley Mono、Söhne Mono) | **Geist Mono** | JetBrains Mono、IBM Plex Mono、Fragment Mono |

原站字体本身在 Google Fonts(Inter、Playfair、Fragment Mono、Space Grotesk 等)就用同名,不换。

原站是思源黑体、PingFang、苹方、微软雅黑等中文字体的,照 `SKILL.md`「双语」的中文字体表选。

表里没有的:看截图判断是「中性无衬线 / 几何无衬线 / 人文无衬线 / 衬线 / 展示字」,从上面挑最接近的一类。

### 排版规则

- 全站最多两个字族 + 一个等宽
- ≥ 48px 的标题字距收紧到 -0.02em ~ -0.03em;正文 400 / 500,不要用 300 以下的细字当正文
- 只加载用到的字重,不用浏览器假粗体 / 假斜体(要斜体就加载 ital 轴)
- **拿不准时并排比**:用 Playwright 把首屏 h1 分别套两款候选字截图,并排看,选笔画更利落、更像高端品牌的那款,两张截图只存 scratchpad
- design-map 和 README 照旧记 `{"original": "PP Neue Montreal", "replacement": "Geist", "reason": "商业字体"}`

## 2. 照片素材

### 默认放真实照片

- 每个图片槽位默认放**真实照片**。渐变 / 自画几何图形只在两种情况下用:原站那个位置本来就是插画或抽象图形;用户明确选了「先用渐变占位」
- **头像、团队、评价人**也放真人照片,不用渐变圆或字母图标。人数多、照片风格不统一时,用双色调统一:黑白照 `filter: grayscale(1)` + `mix-blend-mode: multiply` 叠在品牌色圆底上,悬停淡入彩色原图(Tondo 就是这么做的)
- 照片内容要和虚构业务对得上:画廊客户配画廊照,渡轮客户配渡轮照,不要随便放风景
- 首屏大面积空白时先回看原站截图:原站那里有产品图、照片或视频,就补上对应的素材或仿制界面;原站本来就只有字,保持原样,不要硬加

### 来源:Unsplash 直链(不用 key)

1. 找候选:用 WebSearch(`allowed_domains: ["unsplash.com"]`)搜 `unsplash free photo <关键词>`,记下 `unsplash.com/photos/<slug>-<id>` 末尾的 id;或者用 Playwright 打开 `https://unsplash.com/s/photos/<keywords>?license=free` 取 id
2. 取直链:`curl -s -o /dev/null -w "%{http_code} %{redirect_url}" https://unsplash.com/photos/<id>/download`
   - 302:跳转地址去掉 `?` 后面的部分,就是 `https://images.unsplash.com/photo-…`
   - 403:Unsplash+ 付费图,不能用,换下一张
3. 模板里写:`https://images.unsplash.com/photo-…?w=<宽>&h=<高>&q=80&auto=format&fit=crop`;头像再加 `&crop=faces`。宽度按显示尺寸的约 2 倍
4. 有 `PEXELS_API_KEY` 时照 `assets.md` 用 Pexels 也可以

**不要再用 picsum.photos 做新模板**:2026-11-13 picsum.photos 和 fastly.picsum.photos 同时打不开(522 / 503 / 超时),用它的人像整块空白。所在环境确实连不上 Unsplash 时才退回 picsum,并在 README 写明「上传前换成 Unsplash 直链」。

### 挑图

- 每个槽位下 4–6 张候选,按约 400–500px 宽下载到 scratchpad,拼成一张对照表(头像拼成圆形)再看,不要只看文件名挑
- 避开:可读文字、品牌 logo、店招、书名、可识别名人;原站自己用的那张
- 全页统一:色温、明暗、颗粒感接近;一张冷灰一张暖黄放在一起就换掉
- 作者和页面记进 design-map 的 `assets[].credit`,README 的「素材来源」表逐张列出(Unsplash License)

## 3. 交接前的品味检查

在 `verify.md` 第 7 节之前做,每条都要实际看截图回答:

1. **字体**:首屏大标题看起来像高端品牌,还是像默认模板?用了上面的禁用字体就改
2. **空和假**:有没有大块空色、自画几何色块、字母图标顶替了原站的照片位置?有就换成照片
3. **加载**:1440 和 390 下所有外链图片 `naturalWidth > 0`(用 Playwright 检查,不能只看本地缓存)
4. **统一**:照片风格一致,和配色不打架
5. **一句话结论写进 README 验收记录**:「品味检查:字体 Geist / Instrument Serif,照片 7 张 Unsplash,无占位」

有一条没过就不算「达标」,先改再报分。

这是做模板的 agent 的自评,照做;但能不能放行以独立评审为准(`references/review-rubric.md`,2026-12-20 起),自评通过不等于可以上传。
