# site-scout

批量找创意网站 → 交给 `site-to-template` 复刻 → 记台账。用法和规则见 `SKILL.md`。

```
scripts/
  lib.mjs         curl 取网页(走系统代理)、分类表、行业关键词
  gap.mjs         仓库缺口:线上 llms.txt + template-inbox 统计每个分类的数量;已做过的域名
  scout.mjs       从画廊取候选外链(httpster / dark.design / curated.design / hoverstates / saaslandingpage / brutalist)
  screen.mjs      真的打开候选初筛:能否访问、整站还是单屏、钉屏 / 3D / 视频,存缩略图
  run-probe.mjs   没有 Playwright MCP 时跑 site-to-template 的探针(evaluate / page 两种模式)
references/
  sources.md      各画廊的访问情况、取法、行业映射、挑站标准
  brief.md        交给子代理的 brief 模板和回来后的处理步骤
```

台账在 `design-vault/template-inbox/_scout/ledger.json`,队列在同目录 `queue.json`。

依赖 `../site-to-template/scripts/node_modules` 里的 playwright-core(第一次先在那个目录 `npm i`);网页用 `curl` 取(云端 Node 的 fetch 不走代理)。
