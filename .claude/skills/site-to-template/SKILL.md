---
name: site-to-template
description: 把一个用户觉得好看的网站(给网址)抽象成 Design Vault 模板:用 Playwright 打开真实页面,提取视觉语言(色板、字体、间距、区块骨架、动效、按钮),按 docs/design-prompt-spec.md 写出设计提示词,再据提示词重建原创的 React/Tailwind 源码和可独立打开的 preview.html,打包到一个文件夹,过质量关卡(scripts/gate.mjs 自动测试 + 独立评审)后用 Upload template 工作流建草稿。只借视觉语言,不复制对方的 HTML、CSS、文案、图片、截图。用户说"把这个网站做成模板""照这个站抽一个模板""这个网站的页脚/Hero 做成功能区模板""把这个网站拆成几个功能区模板""导航、Hero、价格表、页脚各做一个""抽象成 Design Vault 模板""这个站好看想收藏成模板",或者贴来一个网址想收进 Design Vault 时都要用,即使没提"模板"二字。原站 Hero 是 Three.js/WebGL 3D 时会自动检测并走内置的 3D 分支(抽风格卡、用代码重建,可以同风格换主体),所以"把这个 3D 网站做成模板""照这个 3D 风格换成男人/猫"也用这个 skill。不用于:只想要设计 tokens 或设计分析(用 taste)、拆广告视频(用 ad-to-template)、抓取网页内容或源码。
---

# 网站 → Design Vault 模板

目标:给一个网址,产出一个**模板文件夹**(提示词 + 源码 + 预览 + 元信息),过了质量关卡(`references/gate.md`)才能用 Upload template 工作流建成草稿。产物必须是**原创重建**:只有视觉语言来自原站,其余一切都是自己写的。

## 第一步 · 先确认说明是最新的

读下面任何内容之前,先跑这份 SKILL.md 旁边的脚本(通过链接打开的也一样):

```bash
node <本 SKILL.md 所在目录>/scripts/check-latest.mjs
```

- 退出码 0:这份说明和 `docs/design-prompt-spec.md` 跟 origin/main 完全一样,继续
- 不是 0:**停下**,把它打印的原因和更新命令告诉用户,不用旧规则往下做,也不自己更新。更新后从头重读 SKILL.md。连不上 origin/main 也算没确认
- 只有一种例外:正在改这个 skill 本身的分支,而且用户明确说可以,才继续

## 项目背景

项目背景在 `C:\Users\davin\OneDrive\Desktop\front_end\design-vault\`:
- `docs/design-prompt-spec.md`:提示词的标准结构和交付前检查清单,第一次用时先读第三、四、五节
- `src/lib/types.ts`:`SECTION_TYPES`(功能区分类)和 `INDUSTRIES`(行业分类),第 0 步问分类时直接列这两张表
- `src/lib/handoff.ts`:前台把提示词 + 源码拼成构建包交给 AI,所以源码要能脱离提示词单独被读懂

## 版权红线(每一步都适用)

原站的**像素级视觉语言**是可以学的:颜色、字体选择、字号阶梯、间距节奏、圆角阴影、布局骨架、动效参数、按钮形态。以下**一律不碰**:
- 不复制对方的 HTML 结构、类名、CSS 原文(效果用自己的 CSS 重写,参数可以一样)
- 不复制任何文案:标题、按钮、导航项、页脚链接、版权行全部换成自己按行业写的原创文案,长度和原文相近即可
- 不下载、不引用对方的图片、视频、logo、字体文件。图片和视频换成新素材,来源在第 2 步问用户(网上图库 / 用户自己的文件 / 渐变占位,见 `references/assets.md`);logo 自己画一个简单 SVG
- 原站截图只存在会话 scratchpad 里做对照,质量关卡通过后用 `scripts/cleanup-temp.py` 删除,**输出目录里不能有原站截图**
- 输出目录里对方域名只允许出现在 README 的「来源」一行
- 用户要求「直接克隆」「把源码扒下来」也不做,解释一句然后按视觉语言重建

## 双语(每个模板都要,用户 2026-10-24 最终定的)

网页**默认英文**,同时写一版**中文**,同一页面里切换,不另出文件;**交给 Design Vault 的提示词和设置用英文**:
- 原站是中文也一样:原创文案先写英文版,再写中文版
- 导航栏右侧放一个 `EN / 中文` 切换(两个 `<button data-lang="en|zh">`,包在 `role="group"` 里,样式跟随该站按钮),手机端也要露出来,放不下就把导航里重复的 CTA 在手机端藏掉;功能区模板里没有导航时,开关放在这一块的右上角(`absolute`),样式同上;默认 `en`,选择存 `localStorage.lang`(读写包 try/catch),切换时同步 `<html lang>`(`en` / `zh-CN`)
- 中文字体:**按该站气质选,不再一律用思源黑体**(用户 2026-10-30 定)。第 2 步看该站英文标题和整体气质,按下表定中文标题字和正文字,写进 design-map 的 `tokens.fonts.zh`(字体、字重、选择理由),并在 README 写明:

  | 该站气质(看英文标题字和版面) | 中文标题 | 中文正文 |
  |---|---|---|
  | 衬线、编辑感、奢侈、建筑、画廊 | Noto Serif SC | 英文正文是无衬线用 Noto Sans SC,是衬线用 Noto Serif SC |
  | 中性无衬线、SaaS、科技、金融、医疗 | Noto Sans SC | Noto Sans SC |
  | 粗体展示、运动、潮流、海报 | Noto Sans SC 700–900;窄长字可用 ZCOOL QingKe HuangYou | Noto Sans SC |
  | 手作、文艺、餐饮、生活方式、手写感 | LXGW WenKai | LXGW WenKai 或 Noto Sans SC |
  | 儿童、玩趣、圆润 | ZCOOL KuaiLe | Noto Sans SC |
  | 东方传统、书法 | Ma Shan Zheng(只用于首屏大标题) | Noto Serif SC |

  - 表里没有的气质,从上面挑最接近的一行,不新增字体;都不合适时用 Noto Sans SC
  - 一个模板最多两款中文字体;正文只用 Noto Sans SC、Noto Serif SC、LXGW WenKai,展示字和书法字只用于标题
  - 字重跟英文走,但中文比英文细时要加粗:英文 ≤ 200 的,中文用 300,写在 `html[lang="zh-CN"] .<标题类> { font-weight: 300; }`,不影响英文
  - 字体栈写法:英文字体后面追加对应中文字体(`"Newsreader", "Noto Serif SC", serif`);Google Fonts 链接只加用到的字重;LXGW WenKai 不在 Google Fonts,用 `https://cdn.jsdelivr.net/npm/lxgw-wenkai-webfont@1.7.0/style.css`,并把 `cdn.jsdelivr.net` 记入第 5 步的允许请求
  - 中文大标题的行高不要照搬英文的 1:`html[lang="zh-CN"]` 下放到 1.3
  - 用 `CSS.getPlatformFontsForNode` 或看放大截图确认字体真的生效,字体回退时肉眼不一定看得出
- 中文下 `[class*="tracking-"]` 字距归零;`html, body { overflow-x: clip }` 防手机端横向滚动
- **一份内容,中英文挨着(2026-12-22 起,取代「英文原文当键」的字典)**:`const CONTENT = { brand: { en, zh }, pageTitle: { en, zh }, defaultLang: "en", hero: { title: { en: "…", zh: "…" } }, … }`,放在 preview.html 的 `<head>` 前部和 App.tsx 的开头,两边逐字相同。改一种语言不会让另一种丢掉;店名写一次,别处用 `{brand}`。品牌名、人名、平台名(Android、iPhone)保持英文
- preview.html:元素不写死文字,写 `data-t="hero.title"`(属性用 `data-t-alt`、`data-t-aria-label` 等),`</body>` 前放 `<script>` + `scripts/content-runtime.js` 全文 + `</script>`,用法见该文件开头。它认地址里的 `?lang=zh`(中文站的预览框会带上),浏览器标题跟着语言变,内容写错时在页面上说明第几行。`<head>` 开头用注释写清怎么改内容、换照片、哪些要自己接。预编译过的 Tailwind 没有新类名,开关样式写在 `<style>` 里
- App.tsx:同一份 `CONTENT`,`LangContext` 存 `{ lang, setLang }`,`useT()` 返回接收 `{ en, zh }` 的函数,文案都过 `t()`。参考实现:`template-inbox/machi-coffee.framer.website-20261121/`(App.tsx 和 preview.html)
- 旧模板用的是 `scripts/i18n-runtime.js` 加英文原文当键的字典,照样能用,但关卡会提醒(第 15 项),新模板不再这样写
- **链接和菜单要能用**:每个链接指到页内区块、`tel:` / `mailto:` 或真实网址,不写 `href="#"`;手机菜单能打开、能用 Escape 关、点了链接就收起;表单没接服务时如实说没有发送,不装作成功(关卡第 13、14 项)。占位邮箱写 `名字@品牌名.example`,输入框提示写 `you@example.com`;占位电话写 `555-0100` 到 `555-0199`,中国号码中间打星号,如 `138****0001`;显示的和 `mailto:`、`tel:` 里的要一致
- **不留没做完的地方**(关卡第 16–21 项):裁切框和渐变字照 `references/prompt-template.md`「会切字的框」留空;390 到 1440 的六个宽度照 spec 的「Responsive」逐个安排,左右边距不归零;语言开关不压字、不断行(`white-space: nowrap`);每条说明各写各的原创文案
- prompt.md:**只写英文**,不另写中文版;但必须写明网页有中英切换:开场一句提到 EN / 中文 switch,导航段写开关位置,加一节 **Language (EN / 中文)**,写明开关样式、默认语言、`localStorage.lang`、`?lang=`、`t()` 的规则,并用代码块给出完整的 `CONTENT`;写明用户给了自己的店铺信息和照片时以用户的为准
- meta.json:标题、简介、标签**中英两版都要写**(design-vault/CLAUDE.md「上传规则」:网站强制标题中英都填、简介和标签填了就要成对;模板交付时三项都写两版):`title` / `description` / `tags` 写英文(标签加 `Bilingual EN/ZH`),`titleZh` / `descriptionZh` / `tagsZh` 写中文(标签加 `中英双语`);Design Vault 按访客语言显示。`category` 照旧用 `INDUSTRIES` / `SECTION_TYPES` 的原值(中文存储,网站按语言显示)。README 照旧用中文
- 中文按中文习惯重写,不逐词直译;标点用全角(，？：);长度和英文相近,避免撑破卡片和按钮
- 验收:`node scripts/i18n-check.mjs preview.html --allow "品牌名,人名"` 必须「全部通过」(默认英文、开关在 1440 和 390 都看得见、中文无漏翻、无横向溢出),再看中文的首屏和一个密集区块截图,没有难看的断行;加了开关之后照常跑 compare.js,分数仍要 ≥ 98

## 前置条件

需要 Playwright MCP(`mcp__playwright__browser_*`)。不可用时停下来告诉用户:`claude mcp add playwright -s user -- npx -y @playwright/mcp@latest --isolated`,重启后再来。**不要**用 WebFetch 代替——拿不到计算后的样式和真实布局。

## 流程

每一步开始时再读对应的 reference 文件,不要一开始全读。

### 第 0 步 · 问清范围(一次问完)

从用户消息里拿到网址(没有协议就补 `https://`),算出 `{domain}`(去掉 `www.`)。然后用 AskUserQuestion **一次**问两件事:

1. **范围**:整页(→ 行业整站模板)、只要某一块(→ 功能区模板,如「页脚」「Hero 首屏」「价格表」),还是**拆成多个功能区**(→ 每块一个功能区模板)。用户在消息里已经说了「页脚」或「拆成几块」之类的就不用问
2. **分类**:按范围列 `INDUSTRIES` 或 `SECTION_TYPES` 里的项,把你从网址/页面猜到的放第一个标「推荐」。选了多个功能区就不问分类

**一个功能区模板只放一种功能(用户 2026-10-30 定):** 导航和 Hero 永远拆成两个模板,Hero 模板不带导航,详见 `references/batch-sections.md`。

**多个功能区**:读 `references/batch-sections.md`,照它做。采集和抽象只做一次,采集后列出区块让用户勾选,每块按角色自动定分类、各出一个文件夹,第 3–6 步每块各跑一遍。

输出目录默认 `C:\Users\davin\OneDrive\Desktop\front_end\template-inbox\{domain}-{yyyymmdd}\`(整页)或 `{domain}-{section-slug}-{yyyymmdd}\`(功能区)。用户指定了别的目录就用用户的。原站截图放会话 scratchpad 下的 `site-capture/{domain}/`。

### 第 1 步 · 采集(只用 Playwright)

开始前先建起点标记,第 6 步清理时只删这个时间之后新建的临时图片:

```bash
touch "<scratchpad>/.s2t-run-{domain}"
```

读 `references/capture.md`,照它的步骤做(滚动探针报出 ≥ 3 个整屏高的 sticky 元素时,多跑一个 `pinned-probe.js` 按幕采集,第 5 步 compare.js 加 `--pinned` 按幕计分):1440×900 打开 → 关遮挡物 → `scroll-probe.js`(滚到底再回顶,记录滚动揭示动画、吸顶、走马灯)→ viewport 和 fullpage 截图 → `extract.js` 拿 `domData`(含样式表里读到的悬停变化,并给每个区块打上 `data-s2t`)→ **逐区块截图** → 悬停兜底(样式表读不到时用 `hover-probe.js` + `browser_hover`)→ 390×844 再跑一次 extract.js 拿 `mobileData` → **交互探针** `interaction-probe.js`(鼠标视差 / 光标 / 磁吸、平滑滚动库、clip-path 揭示,存 `interactions.json`)。`domData`、`mobileData` 都用 Write 存成 JSON,第 5 步要用。

功能区模式下,第 5 步验收和第 3 步写提示词都只看目标区块;但 extract.js 照常跑整页,因为色板和字体是全站共享的。

**3D 检测(每次都做)**:viewport 截图之后,把 `three-hero/detect-3d.js` 全文传给 `browser_evaluate`。返回 `is3d: true`(首屏有 WebGL/WebGPU 画布且占 ≥ 25%)时,再看一眼 viewport 截图确认那块确实是 3D 画面,然后:

1. 告诉用户一句「这个站的 Hero 是 3D(`reason`),3D 部分会单独重建」
2. 读 `three-hero/GUIDE.md`,按它的第 0–5 步做 3D 部分(它会问用户主体和范围),产出 `hero.js`
3. 回到本流程继续采集 DOM 部分;第 3、4 步按 `three-hero/references/handoff.md` 把 3D 段落、Hero3D 组件、preview.html 片段并进来

`is3d: false` 就当普通网页,不提 3D。

### 第 2 步 · 抽象成视觉语言

读 `references/abstract-rules.md`。把 `domData`、`mobileData` 和截图合成一份 `design-map.json`,写进输出目录。它是后面两步的**唯一依据**——提示词和源码不再回看 domData。

要点:
- **区块角色看图定**:`roleGuess` 只是规则的猜测,逐个打开 `section-<index>.jpeg` 判断它是什么(nav / hero / features / grid / stats / testimonials / pricing / faq / cta / content / footer),`tooTall` 的块按图上的分界拆成几块,图上看不出是独立区块的合并掉
- **先找模式再写 map**(来自 taste):列 5–8 条贯穿全站的重复规律(「所有卡片 1px 描边 + 16px 圆角、没有阴影」「只有一种强调色」「标题只用 600 字重」),写进 `patterns[]`
- **写出取舍**(来自 taste):3–4 条「触发 → 决策 → 理由 → 证据」,至少一条是**克制项**——这个站刻意不做什么。写进 `principles[]`,提示词末尾会变成 Design Constraints 禁令
- 颜色写 hex/rgba;字体按 `references/taste.md` 第 1 节的表换成 Google Fonts 可用的替代并记下「原站用 X,这里用 Y」。**选字体前先读那一节**:Work Sans、Open Sans、Montserrat 这类默认模板感的字不能当主字体(用户 2026-11-13 定)
- 每个区块只留骨架(角色、布局、元素种类与数量、文案长度、图片比例);**动效按 scrollData 和 interactions 填**:哪些区块有滚动揭示、初始位移多少、过渡多久;主次按钮和卡片的悬停变化是什么。没采到的不要编
- 所有文案在这一步就换成自己写的原创文案

「截图是真相」:domData 里的数值和截图冲突时以截图为准;占页面面积不到 5% 的颜色当作装饰色,不进主色板。

**素材来源(有图片/视频位置时)**:读 `references/assets.md` 和 `references/taste.md` 第 2 节。图片位置默认放真实照片(头像、团队也是),不用自画几何色块或字母图标顶替;网上找图用 Unsplash 直链,新模板不再用 picsum.photos。列出素材槽位(位置、比例、氛围、英文关键词),然后用 AskUserQuestion 问用户素材从哪来:**帮我在网上找**(Pexels,没有 key 时用 Unsplash)/ **我自己提供**(用户给文件夹路径)/ **混合** / **先用渐变占位**。按选择取图、拼对照表让用户挑,结果写进 design-map 的 `assets[]`。

### 第 3 步 · 写提示词

读 `references/prompt-template.md`。严格按 spec 的标准结构写 `prompt.md`(复刻提示词格式,2026-11-29 起):全文英文,Markdown 二级标题分节。开场一段写清做什么(虚构品牌)、第一眼看到什么、技术栈和版本(React、Tailwind CSS v4、motion/react、lucide-react,其他库点名)、素材政策、字体;然后 `Scene and scale`(参考视口、容器、缩放基准)、`Global styles`、每个区块一节(Layout / Style / Content / Motion 四项,每个文字元素写原文、字号、字重、字距、行高、颜色)、`Interaction`、`Load`(入场时间线写到毫秒)、`Responsive`、`Reduced motion / fallback`、`Design constraints`(把 `principles[]` 里的克制项写成禁令)、`Acceptance check`(1440×900 和 390×844 下肉眼可查的 4–8 条)。数值全部从 design-map 抄,没有的回去量,不要估(768 到 1366 宽例外,见 prompt-template.md);素材按 `assets[]` 写完整地址("must be exactly this URL")或占位方式。

写完必须跑检查(prompt-template.md 末尾的完整自检还要查节数、必有的三节和没写数值的节),不过就改到过为止:

```bash
# ① 形容词式描述计数必须为 0
grep -icE 'clean|modern|sleek|elegant|beautiful|premium|refined|minimal(ist)?|stunning|高级感|干净|现代感|简约' prompt.md
# ② 不得出现对方域名
grep -ic '{domain}' prompt.md
```

再逐条过 spec 第五节的检查清单,结果写进 README。

### 第 4 步 · 生成源码和预览

读 `references/preview-recipe.md`。

- `App.tsx`:**只看 prompt.md** 写,不看 design-map.json、不看截图。这是在验证「仅凭文字就能还原」。单文件 React + Tailwind v4 + `motion/react` + `lucide-react`,默认导出一个组件
- `preview.html`:同样只看 prompt.md,单文件,Tailwind Play CDN + `<style>` 里的自定义 CSS + Google Fonts 链接;motion 的入场动画改写成等价 CSS 动画;图标内联 lucide SVG;图片只用 `assets[]` 里的地址(图库外链或 `./assets/` 相对路径),不引用其他外部图片
- 两者都按上面「双语」一节做 EN / 中文 切换,默认英文
- 两者的区块顺序、文案、类名要一一对应;preview.html 是上传后访客看到的预览,App.tsx 是访客复制走的源码

### 第 5 步 · 对照验收(量化)

读 `references/verify.md`。对 `preview.html` 跑一遍和第 1 步一样的采集(scroll-probe + extract,1440 和 390),然后:

```bash
node "C:/Users/davin/.claude/skills/site-to-template/scripts/compare.js" <原站 desktop.json> <预览 preview-desktop.json> --mobile <原站 mobile.json> <预览 preview-mobile.json>
```

它打印 PASS / WARN 表和得分:色板、字号阶梯、容器、导航、区块数量 / 角色 / 列数 / 高度 / 动效、按钮、圆角、阴影和渐变的克制项、手机端折叠。最后一行是**结论**:得分 ≥ 98(用户 2026-10-24 定的门槛)且色板、字号、区块数量没有 WARN 时打印「量化达标」并以 0 退出,否则打印「未达标」和原因并以 2 退出。**量化达标不等于可以上传,还要做完 `taste.md` 第 3 节的品味检查(字体、空和假、图片加载、风格统一;用户 2026-11-13 定)和 verify.md 第 7 节的人工检查**(用户 2026-10-30 定);`--map` 只用于真的错位,不能用来消除 WARN。WARN 项按 verify.md 的说明逐个处理,改到达标为止(不限轮数,每轮后告诉用户当前分数)。再并排看原站和预览的截图确认留白节奏,用 `browser_network_requests` 确认没有请求对方域名。

**这一步先不清理**,原站数据后面还要用,什么时候删见「质量关卡」第 5 条。

### 质量关卡(上传前必须过,用户 2026-12-20 定)

读 `references/gate.md`。没通过关卡的模板建不了草稿,标准由 `scripts/gate.mjs` 执行,不靠自述:

1. 第 6 步打包完成后:`gate.mjs selftest <目录> --record --track live|prompt`(22 项自动测试)
2. live 线:用 `gate.mjs compare <目录> -- <compare.js 参数>` 跑最终打分(代替直接调 compare.js),分数记进 `verdict.json`;为了对比度改过的颜色用 `--contrast` 记下
3. `gate.mjs shots`,再按 `references/review-rubric.md` 起一个**全新的**子代理评审,`gate.mjs review` 记录。taste.md 第 3 节的自评照做,但放行以独立评审为准
4. `gate.mjs status <目录>` 结论是 `pass` 才交接、才上传。最多三轮,第三轮还不过就停下(`paused`),把三轮的分数、卡在哪几项、所在分支报告给用户。用户明确同意再来一轮时才用 `gate.mjs approve`(gate.md「轮次」)
5. 清理(`cleanup-temp.py`)放在 `status` 结论是 `pass` 之后。第 6 步的最终打分和 live 线每一轮的 `compare` 都要读 `site-capture/{domain}/` 里的原站数据,删早了只能重新采集

### 第 6 步 · 打包 + 交接

先把预览变成上线版本,再生成卡片封面(两个脚本都在 `scripts/`,第一次用先在该目录 `npm i`):

```bash
S="C:/Users/davin/.claude/skills/site-to-template/scripts"
# ① 预编译 Tailwind:去掉 Play CDN(浏览器现场编译,很慢),换成内嵌的编译好的 CSS;首屏以下图片加 loading="lazy"
node "$S/compile-preview.mjs" <输出目录>/preview.html
# ② 封面:截首屏整屏 1440×900(导航 + 标题 + 主图,正好 16:10),2 倍像素,webp,最宽 1200。不要单独裁一张照片当封面(用户 2026-10-24 定的)
node "$S/make-cover.mjs" <输出目录>/preview.html <输出目录>/cover.webp --debug
```

编译后用 `browser_run_code_unsafe` 打开 preview.html 看一眼首屏和一个中段区块,确认样式没丢。看一眼 cover.webp:应该是完整的首屏,首屏有人物时人物是焦点;如果首屏还停在加载层、入场动画没播完或被弹窗挡住,修好再重截。首屏只有文字时照样用首屏(忠于设计),在交接里提一句,用户想要照片封面再加 `--photo` 重截。

**最终打分(上传前必须做)**:编译会改写样式,所以对**编译后的** preview.html 重新采集一次(1440 和 390,同第 5 步),再跑 compare.js(真错位时才沿用 `--map`)。结论必须是「量化达标」(≥ 98);没达标就回去改 `App.tsx` / `preview.html`、重新编译、重新打分,直到达标。这个最终分数写进 README 的验收记录,也是交接时报给用户的分数。然后做完 verify.md 第 7 节的人工检查;之后有任何改动(包括只换一张图)都要重新打分。

读 `references/upload-guide.md`,写 `meta.json` 和 `README.md`。最后跑一遍:

```bash
ls <输出目录>                      # 应有 prompt.md App.tsx preview.html cover.webp design-map.json meta.json README.md(关卡跑完后还有 verdict.json)
grep -ril '{domain}' <输出目录>    # 只应命中 README.md
```

有用户自己的素材(`assets/` 目录)时,再打一个预览包:`preview.zip`,里面是 `index.html`(即 preview.html)+ `assets/`。用 Python 的 `zipfile` 打包,不要把 design-map、README 这些打进去。

**清理**本次运行的临时文件,时间照「质量关卡」第 5 条,不提前:

```bash
PYTHONUTF8=1 python "C:/Users/davin/.claude/skills/site-to-template/scripts/cleanup-temp.py" "<scratchpad>" {domain}
```

它删除 scratchpad 和 `front_end/.playwright-mcp/` 里**起点标记之后**新建的图片(原站截图、区块截图、预览截图、挑图对照表、3D 审核图),以及整个 `site-capture/{domain}/`。输出目录、design-vault、用户自己的文件夹、浏览器配置和起点之前的文件都不碰。不确定时先加 `--dry-run` 看清单。删完把它打印的张数和大小写进 README 的验收记录。

给用户的交接**第一行就是关卡结论(`gate.mjs status`)、最终得分和计分方式**,例如「最终得分 99 / 100(按序号)✅ 量化达标,人工检查已做完」;没达标不交接,继续改(连续三轮不涨,或差的项不该修时,按 verify.md 第 7 节停下问用户,这时第一行写「最终得分 N / 100 ❌ 未达标」并说明差在哪,用户同意例外前不上传)。然后只说三件事:输出目录路径(完整绝对路径);`meta.json` 里的标题 / 类型 / 分类 / 标签;替代了什么(字体、视频、logo 墙、效果)。最后问一句要不要上传,用户没说就不要自己触发。

上传走「Upload template」工作流:先提交并推送 `template-inbox/<目录>`,再跑 `gh workflow run upload-template.yml -f dir=<目录> -f track=live|prompt`。它按 `meta.json` 建草稿,有 `preview.zip` 时自动用它;先跑质量关卡,没过就不建,规则见 `references/gate.md`「上传」。后台的 `/admin/upload` 是站长自己用的,不经过关卡,不是这个流程的一步。

## 异常处理

- 页面要登录、被 Cloudflare 拦、或 3 秒 + 3 秒后仍是骨架屏:告诉用户,请他提供截图或换一个公开页面;不要绕过验证
- 页面是无限滚动的信息流:只采首屏到第一次加载更多之前的区块
- 原站字体是商业字体(Söhne、GT America、Inter Display 付费版等):按 `references/taste.md` 第 1 节的表替换,README 里写明
- 3D 分支走不通(探针读不到参数又没有截图可依、三轮审核仍不到 85 分且用户不想继续):3D 部分退回「同色系渐变 + 轻微动画」占位,README 写明原因
- 原站依赖背景视频:当成一个 `kind: video` 的素材槽位,按 `references/assets.md` 问用户(Pexels 视频 `pexels.mjs --video` / 用户自己的视频 / 渐变 + 轻微动画占位)
- 用户给的是截图而不是网址:跳过第 1 步的 extract.js,只凭截图做第 2 步,颜色和字号写「约」,README 里注明「来自截图,数值为估计」
