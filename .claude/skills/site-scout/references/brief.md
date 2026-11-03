# 子代理 brief 模板

每个选中的网站交给**一个独立的子代理**(Agent 工具,`subagent_type: general-purpose`,`run_in_background: false`,一个做完再起下一个)。子代理里没人回答问题,所以第 0 步的答案全部在 brief 里给定,并明确「不要用 AskUserQuestion」。把下面的模板填好作为 prompt:

```
用 site-to-template skill(先用 Skill 工具调用 `site-to-template`,再严格照它的流程做)把这个网站抽成 Design Vault 模板:

网址:{url}
范围:{整站 → 行业整站模板 | 只做 Hero 首屏 → 功能区模板「Hero 首屏」,不带导航}
分类:{行业 或 功能区分类;写上理由一句}
输出目录:{repo}/template-inbox/{domain}-{yyyymmdd}/(功能区:{domain}-hero-{yyyymmdd}/)
素材:图片用 Lorem Picsum(`https://picsum.photos/id/<N>/<w>/<h>`,目录 `https://picsum.photos/v2/list?page=N&limit=100`,README 里按 Unsplash 作者署名);视频用 Mixkit 的 `assets.mixkit.co` 直链(720p 以内);Unsplash / Pexels / Pixabay 在这个环境打不开,Coverr 不许外链。素材先放一张 600px 宽的看一眼,不要有可读文字和品牌标志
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
- 做完后用 cleanup-temp.py 删原站截图;输出目录里不能有原站截图、域名只出现在 README 来源行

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
