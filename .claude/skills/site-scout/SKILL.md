---
name: site-scout
description: 批量找创意网站并交给 site-to-template 复刻成 Design Vault 模板:先看仓库哪些行业 / 功能区的模板最少,去能访问的创意网站画廊(httpster、dark.design、curated.design、hoverstates、saaslandingpage)按缺口找候选,真的打开初筛(能否访问、整站还是单屏、钉屏 / 3D / 视频),然后一个站起一个子代理跑 site-to-template,做完记台账、提交,再做下一个,一批 3 个后汇总给用户定例外。用户说"帮我找几个网站做成模板""批量找网站复刻""自动找站生产模板""继续找下一个""再来一批""仓库里哪类模板少,补几个""找 3 个餐饮站做模板"时用,即使没提"site-scout"。只给一个具体网址时不用这个,直接用 site-to-template。
---

# 批量找站 → 复刻成模板

一次运行 = **一批**(默认 3 个站):找 → 筛 → 逐个交给 site-to-template → 台账 → 汇总。用户说「继续」就再来一批,台账接着上次。用户 2026-11-03 定的四条规则:

1. 分数不到 98 **不停下来问**,照常打包、台账记分,一批结束后用户统一定哪些例外、哪些丢掉
2. 范围不问:页面 ≥ 3 个区块(或超过 2.5 屏高)做**行业整站**;单屏站只做 **Hero 首屏** 功能区(不带导航)
3. 一批 **3 个**;每个站交给一个独立子代理,顺序跑,互不占上下文
4. 选站**按仓库缺口补**:哪个行业 / 功能区最少先找哪个;用户给了关键词或行业就按用户的

路径约定(下文用):`{repo}` = design-vault 仓库根目录;`{skills}` = `{repo}/.claude/skills`;`{sc}` = `<scratchpad>/scout/`(临时文件都放这里,批次结束删)。第一次用先确认 `{skills}/site-to-template/scripts/node_modules` 存在,没有就在那个目录 `npm i`(两个 skill 共用它的 playwright-core)。

## 第 0 步 · 读用户的话

- 批量数:默认 3;「再来 5 个」就 5
- 行业 / 关键词:「找几个餐饮站」→ `--industry 餐饮`;「暗黑风 SaaS」→ `--industry SaaS --keyword dark`;没说就按缺口
- 「继续」「下一批」:读 `{repo}/template-inbox/_scout/queue.json`,里面还有初筛通过没做的候选就直接从第 3 步开始,不够再找
- 不用 AskUserQuestion;选好的站在第 3 步开始前用一行列给用户看,不等回答

## 第 1 步 · 仓库缺口 + 已做过的域名

```bash
node {skills}/site-scout/scripts/gap.mjs {repo} {sc}/gap.json
```

它读线上 `/llms.txt`(已发布)+ `template-inbox/*/meta.json`(待传)算每个分类的数量,`thin` 是行业整站由少到多的列表,`done` 是已做过的域名(README 来源行 + 台账 + 目录名)。取 `thin` 的前 3–4 个行业作为本批目标;功能区现在只在单屏站时产出,不单独找。

## 第 2 步 · 找候选 + 初筛

```bash
node {skills}/site-scout/scripts/scout.mjs {sc}/candidates.json --industry {thin 前几个,逗号分隔} --limit 30 --exclude {sc}/gap.json
node {skills}/site-scout/scripts/screen.mjs {sc}/candidates.json {sc}/screen.json --max 10 --shots {sc}/shots
```

`scout.mjs` 从画廊取外链(来源和取法见 `references/sources.md`,约 2 分钟);`screen.mjs` 真的打开每个站(每个约 10 秒),给出 `ok`、`verdict`(site / hero / skip)和 `reasons`(区块数、钉屏幕数、3D、视频、拦截原因),`--shots` 存缩略图。

`screen.mjs` 加 `--pages {sc}/pages` 会另存整页长图,`signals` 里是 `references/rubric.md` 的量化信号和 A / B 信号分。

### 第 2.5 步 · 审美打分(用户 2026-11-03 定:不好看的不做)

读 `references/rubric.md`。把 `ok: true` 的缩略图拼成一张(每行 3 张)看一遍,信号分高的再看整页长图,给每个候选打 A–E 五项(各 0–20),写进 `queue.json` 的 `taste`。**总分 ≥ 75 且没有一项 < 10 的才能进本批**;按总分排,同分优先缺口行业,一批最多 1 个钉屏 / 3D 站,风格不和库里已有的重复。不够 N 个就换来源(hoverstates、dark.design、curated.design 出高分站多)、翻第 2–3 页、换行业再找,最多两轮;还不够就有几个做几个,汇总里写「达标候选不足」,**不降线**。选剩的 `ok` 候选连同 `taste` 写进 `template-inbox/_scout/queue.json`(下一批先用)。

给用户一行:「本批 3 个:a.com(餐饮 · 整站 · 82 分)、b.com(旅行 · 整站 · 钉屏 · 79 分)、c.com(作品集 · 单屏 → Hero · 77 分)。开始做,做完汇总。」然后直接开始。

## 第 3 步 · 逐个交给 site-to-template(子代理)

读 `references/brief.md`,给每个站填一份 brief,用 Agent 工具起一个 `general-purpose` 子代理(`run_in_background: false`,顺序跑;brief 里已写明不许提问、不许 commit、不达标也不停)。子代理回复的 JSON 按 brief.md 的 4 步处理:追加台账 `template-inbox/_scout/ledger.json`、核对 7 个文件和域名泄漏、`git commit`、失败就记一笔换下一个(不重试)。一个做完立刻给用户一行进度:「1/3 a.com 完成,99 分(钉屏模式),达标」。

子代理的上下文是独立的,主流程不要替它读 design-map、prompt 之类的大文件;只看它回的 JSON 和 README 的验收记录。

## 第 4 步 · 汇总

一批做完:`git push`,删 `{sc}`(里面有原站缩略图,不能留),然后给用户一张表:

| 站 | 范围 / 分类 | 分数(计分方式) | 结论 | 剩余 WARN | 替代 | 目录 |

- 达标的:写「可以上传」,附 README 里的上传步骤位置
- 未达标的:列剩余 WARN 和 README 里的解释,**问用户**哪些接受例外、哪些丢掉(用户选丢掉的目录再删,台账记 `status: "丢弃"`)
- 失败的:原因一行
- 最后一句:「要继续下一批吗?队列里还有 N 个初筛通过的候选。」

## 台账

`template-inbox/_scout/ledger.json`:数组,每条 `{ date, batch, url, domain, source, scope, category, dir, title, titleZh, taste, score, mode, status, warns[], substitutions[], notes }`(`taste` 是第 2.5 步的审美分 `{ total, scores, note }`),`status` ∈ 达标 / 未达标 / 失败 / 丢弃 / 已上传(用户上传后手动改)。`gap.mjs` 用它去重,所以失败和丢弃的也要记,免得下次又选到。`queue.json` 是初筛通过还没做的候选(screen.json 的条目原样)。

## 红线(和 site-to-template 一致)

- 只借视觉语言,不复制对方的代码、文案、素材;原站截图和缩略图只存 scratchpad,批次结束删
- 不绕过人机验证、不伪装 UA 去撞被拦的站;画廊也只取公开列表页,每页之间停 300ms
- 不自动上传到 Design Vault 后台(没有密码,也不该有);上传保持手动
- 不要为了分数改原站对照数据或用 `--map` 凑;分数是什么就记什么

## 异常

- 画廊全部打不开(网络策略变了):告诉用户哪些来源被拦,让用户直接给网址或放宽网络,不猜站
- `screen.mjs` 全部 skip:多半是代理 / Chromium 问题,先用 `run-probe.mjs` 跑一次 `detect-3d.js` 验证浏览器能开页
- 子代理超时或回了半截:台账记失败,输出目录若已生成一半就整个删掉,不留残件
- 同一批里连续 2 个失败:停下来告诉用户,不继续消耗
