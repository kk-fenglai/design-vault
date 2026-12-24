# 子代理 brief 模板

每个选中的网站交给**一个独立的子代理**(Agent 工具,`subagent_type: general-purpose`,`run_in_background: false`,一个做完再起下一个)。子代理里没人回答问题,所以第 0 步的答案全部在 brief 里给定,并明确「不要用 AskUserQuestion」。把下面的模板填好作为 prompt:

```
用 site-to-template skill(先用 Skill 工具调用 `site-to-template`,再严格照它的流程做)把这个网站抽成 Design Vault 模板:

网址:{url}
范围:{整站 → 行业整站模板 | 只做 Hero 首屏 → 功能区模板「Hero 首屏」,不带导航}
分类:{行业 或 功能区分类;写上理由一句}
输出目录:{repo}/template-inbox/{domain}-{yyyymmdd}/(功能区:{domain}-hero-{yyyymmdd}/)
素材与字体:先读 site-to-template 的 `references/taste.md`(用户 2026-11-13 定)。图片位置一律放真实照片,头像 / 团队也放真人照片,不用自画几何色块、字母图标或空色块顶替;图片用 Unsplash 直链(`https://unsplash.com/photos/<id>/download` 跳转拿 `images.unsplash.com/photo-…`,README 按作者署名)。这个环境确实连不上 Unsplash 时才退回 Lorem Picsum(`https://picsum.photos/id/<N>/<w>/<h>`),并在 README 写明「上传前换成 Unsplash 直链」。视频用 Mixkit 的 `assets.mixkit.co` 直链(720p 以内),Coverr 不许外链。素材按约 500px 宽逐张看,不要有可读文字和品牌标志。英文字体不用 Work Sans / Open Sans / Montserrat 这类默认模板感的字,按 taste.md 的表换。交接前做 taste.md 第 3 节的品味检查,没过不报「达标」
初筛结果:{screen.json 里这条的 reasons,例如「7 个区块 / 钉屏 5 幕 / 首屏有视频」}

环境说明(这个会话没有 Playwright MCP):
- 所有探针用 `node {skills}/site-scout/scripts/run-probe.mjs <探针.js> <网址> <输出.json> [--mode evaluate|page] [--mobile] [--scroll]` 跑:extract.js 加 `--scroll`;scroll-probe.js、detect-3d.js 直接跑;interaction-probe.js、pinned-probe.js 用 `--mode page`;手机端加 `--mobile`
- 截图自己写一个 playwright-core 小脚本(`createRequire('{skills}/site-to-template/scripts/package.json')` 拿 `playwright-core`,Linux 上 `executablePath: '/opt/pw-browsers/chromium'`,`args: ['--no-sandbox']`),原站截图只存 `<scratchpad>/site-capture/{domain}/`
- 预览、封面、打分、双语检查照 skill 的脚本:`compile-preview.mjs`、`make-cover.mjs`(截得太早时自己用 Playwright 等内容稳定后截 1440×900 → 1200×750 webp)、`compare.js`(钉屏站加 `--pinned`)、`i18n-check.mjs`
- 分类表:INDUSTRIES = 电商 / AI / SaaS / 金融科技 / 作品集 / 教育 / 医疗健康 / 旅行 / 餐饮 / 房地产 / 游戏 / Web3 / 其他;SECTION_TYPES = 导航栏 / Hero 首屏 / 功能介绍 / 产品/作品网格 / 数据展示 / 用户评价 / 价格表 / FAQ / CTA 横幅 / 表单/登录 / 页脚

规则:
- 不要用 AskUserQuestion,所有决定按上面给定的做;需要选择时选最接近原站的那个,并记进 README
- 分数不到 98 时**不要停下来问**:连续三轮不涨就停止修改,照常打包(README 的验收记录写清分数、剩余 WARN 逐条解释、哪些是脚本判定假象、哪些是有意替代),交接里标「未达标」
- 不绕过人机验证;页面打不开就直接报告「失败」和原因,不换站
- 不要 git commit / push(由主流程统一做)
- 质量关卡 `status` 是 `pass` 才用 cleanup-temp.py 清理;没过就留着原站数据,在 `notes` 里写明路径和关卡卡在哪几项。输出目录里不能有原站截图、域名只出现在 README 来源行

最后只回复一段 JSON(不要别的内容):
{"url":"…","domain":"…","dir":"template-inbox/…","scope":"site|section","category":"…","title":"…","titleZh":"…","score":99,"mode":"按序号|钉屏模式|--map","status":"达标|未达标|失败","warns":["…"],"substitutions":["字体 … → …","视频 → Mixkit 2385"],"notes":"一句话"}
```

子代理回来后:
1. 把这段 JSON 追加进 `template-inbox/_scout/ledger.json`(加 `date`、`source`、`batch` 字段)
2. 核对输出目录真的有 7 个文件(prompt.md、App.tsx、preview.html、cover.webp、design-map.json、meta.json、README.md),`grep -ril {domain}` 只命中 README
3. 提交:`git add template-inbox/{dir} template-inbox/_scout && git commit -m "template: {title} ({domain}, score N)"`;一批结束再 push
4. 子代理报「失败」或 JSON 解析不了:台账记 `status: "失败"` 和原因,不重试,换下一个候选

## 范围怎么定(不问用户,用户 2026-11-03 定的)

- `screen.json` 的 `verdict: "site"`(≥ 3 个大区块)→ 整站,分类按行业
- `verdict: "hero"`(单屏、区块少)→ 只做「Hero 首屏」功能区,不带导航
- 一批 3 个里最多 1 个钉屏或 3D 站(`reasons` 里有「钉屏」或「3D」)

## 功能区 brief(功能区模式用,用户 2026-11-05 加)

同样一个站一个子代理,prompt 换成下面这份。`{blocks}` 一行一块,写「序号 + 分类 + 截图里看到的骨架一句」,例如:
`#nav 导航栏:透明底、左 Logo、中间 5 个链接带下拉箭头、右边 Sign in 描边 + 黑色主按钮,滚动后变白底加阴影`。

```
用 site-to-template skill(先用 Skill 工具调用 `site-to-template`,再读它的 references/batch-sections.md,严格照「批量功能区模式」做)把这个网站的几个区块抽成 Design Vault **功能区模板**:

网址:{url}
要做的块(只做这几块,不要勾选、不要问):
{blocks}
输出目录:每块一个 {repo}/template-inbox/{domain}-{slug}-{yyyymmdd}/(slug 用英文角色名:nav、hero、features、grid、stats、testimonials、pricing、faq、cta、form、footer;同类第二块加 -2)
素材:(同整站 brief)
初筛序号说明:上面的序号是初筛时 extract.js 给的;你采集后序号可能变,按描述和截图对上,对不上的在 README 写明

导航栏模板的预览(用户 2026-11-05 定):
- 预览页是一个「舞台」:`<div data-s2t-ignore>` 整页铺原站 Hero 的底色 / 渐变 / 纹理(可以加原站风格的光斑、网格、颗粒,不放照片、不放 Hero 文案),`min-height: 100vh`
- 导航条在舞台**正中央**:水平 + 垂直居中(舞台 `padding-top: calc(50vh - 导航高度 / 2)` 把它推到中间),按原站容器宽度 / 圆角渲染,不是贴顶的一条
- 导航的定位照原站(原站 fixed 就 fixed + 位移,sticky 就 sticky;compare 会比定位项),舞台下面接一段 `data-s2t-ignore` 的填充区(60–100vh,用原站第二个底色),这样一滚就吸顶,滚动后的变化(变白 / 缩小 / 模糊 / 阴影)照原站;菜单开关、下拉、手机端折叠都要能用
- 封面截舞台首屏(导航居中的样子),不截吸顶态
- compare 前按 verify.md「功能区模式」把原站数据裁成导航那一块(sections 清空,type 里导航用不到的字号设 null);预览的舞台 / 填充区有 data-s2t-ignore,extract.js 不算区块
其他块的预览:页面背景用原站该块周围的底色,块本身居中,上下各留 10vh;语言开关放块的右上角

环境说明:(同整站 brief;另加一条)
- 你自己的临时文件、脚本、原站截图全部只放 `<scratchpad>/site-capture/{domain}/` 里,不要放 scratchpad 根目录(几个子代理并行时根目录的文件会互相覆盖,2026-11-05 出过一次)

规则:
- 不要用 AskUserQuestion;几块共用一个虚构品牌名(不能和库里已有的重复:{used})和同一套文案口吻
- 每块分数不到 98 时不要停:连续三轮不涨就停止修改,照常打包,交接里标「未达标」;一块卡住不影响其他块
- 不绕过人机验证;打不开就报「失败」
- 不要 git commit / push;不要用 cleanup-temp.py;全部块的关卡都是 `pass` 后,只 rm -rf <scratchpad>/site-capture/{domain};没过就留着,在 `notes` 里写明路径和关卡卡在哪几项。输出目录里不能有原站截图、域名只出现在 README 来源行
- 每块的 meta.json:`scope: "section"`、`category` 是分类表里的中文,六个双语字段写齐

最后只回复一段 JSON(不要别的内容):
{"url":"…","domain":"…","brand":"…","blocks":[{"dir":"template-inbox/…","category":"导航栏","sectionIndex":"nav","title":"…","titleZh":"…","score":99,"mode":"按序号|--map","status":"达标|未达标|失败","warns":["…"],"substitutions":["…"]}],"notes":"一句话"}
```

子代理回来后每块各追加一条台账(`scope: "section"`、`sectionIndex`、`taste` 取 `queue.json` 里 `pick` 的那块),每块各核对 7 个文件,一次 commit:`git commit -m "sections: {brand} × N ({domain}: 导航栏 100, FAQ 98)"`。

