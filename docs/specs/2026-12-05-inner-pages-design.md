# Inner Pages(内页)设计

2026-12-05 和用户逐项确认。目标:模板库现在几乎都是落地页,缺少「点进落地页之后的内容页」(像 ChatGPT 的对话窗口、仪表盘)。新增第三类模板 **Inner Pages(内页)**,和「功能区」「行业整站」并列。

## 已定的决定

| # | 决定 |
|---|---|
| 1 | 单独成一类,和 section / site 并列,不挂在整站分类下 |
| 2 | 名字 **Inner Pages**,中文界面显示「内页」;代码值 `scope: "inner"`,栏目地址 `/inner` |
| 3 | 一个模板只放一屏(只有对话窗口,不打包对话 + 设置 + 历史) |
| 4 | 第一版只收桌面网页端界面(按 1440 宽设计,手机自适应),不收原生手机 App 界面 |
| 5 | 预览必须能操作,不需要后端:至少覆盖主流程和空状态(如对话页输入后逐字打出预写回复) |
| 6 | iOS App 新版发布前,旧版 App 看不到内页模板;网站正常显示 |
| 7 | 解锁规则和其他模板完全一样 |
| 8 | 起步 11 个分类(见下),「其他」放最后,供 `normalizeCategory` 回退 |
| 9 | 落地页 ↔ 内页的「配套模板」关联放第二期 |
| 10 | 先手做 2 个样板,写法稳定后再考虑做生成 skill |
| 11 | 内页提示词必须有 `## States and data` 一节(规范 `docs/design-prompt-spec.md` 已写) |
| 12 | 样板沿用库里已有落地页的虚构品牌,第二期关联时现成一对 |
| 13 | 入口三处并列:顶栏、`/explore` 入口卡片(两张变三张)、iOS App 类型筛选;`/explore` 底部「最新 30 套」仍只放整站 |
| 14 | 两个样板:Lanternloop(`template-inbox/rig.ai-20261103`)做 AI 对话页,Keel(`template-inbox/capital.xyz-20261103`)做仪表盘 |

分类(按这个顺序,中文存储,显示时 `categoryLabel()` 翻译):

| 中文(存储值) | English |
|---|---|
| AI 对话 | AI chat |
| 仪表盘 | Dashboard |
| 数据表格/列表 | Tables & lists |
| 详情页 | Detail page |
| 编辑器/画布 | Editor & canvas |
| 设置与账号 | Settings & account |
| 消息/收件箱 | Messages & inbox |
| 个人主页 | Profile |
| 购物车/结账 | Cart & checkout |
| 文档/阅读 | Docs & reading |
| 其他 | Other |

## 数据形状

模板类型从「两选一」改成**注册表**。现在代码里到处是 `scope === "section" ? A : B` 和 `["section", "site"]` 字面量,加第三类时每处都会悄悄落到 `site` 分支。改成 `src/lib/types.ts` 里一张表,其他地方查表:

```ts
export const SCOPES = ["site", "section", "inner"] as const;   // 后台下拉、筛选的显示顺序
export type Scope = (typeof SCOPES)[number];
export const SCOPE_CATEGORIES: Record<Scope, readonly string[]> = { section: SECTION_TYPES, site: INDUSTRIES, inner: INNER_TYPES };
export const SCOPE_PATH: Record<Scope, string> = { section: "/sections", site: "/sites", inner: "/inner" };
export function parseScope(value: unknown): Scope | undefined;  // 接口和上传脚本在边界上解析
```

- `categoriesOf(scope)` 变成查 `SCOPE_CATEGORIES`
- 所有 `["section", "site"]` 字面量换成 `SCOPES`
- 所有 `scope === "section" ? … : …` 换成查表(文案用 `Record<Scope, string>`,`i18n.ts` 漏键会报类型错)
- 数据库不用改:`scope` 存在 `items.meta` jsonb 里

## 旧版 App 的门槛

- `GET /api/items` 默认**不返回** `scope: "inner"`;带 `?scopes=inner`(新版 App 发这个)才返回。网站不走这个接口(服务端直接 `listItems()`),不受影响
- `lib/push.ts` 的 `notifyPublished()` 对内页模板暂时不发推送(推送令牌没记 App 版本,旧版点开会看到没翻译的类型)。Discord 通知照发。新版 App 普及后再放开,作为第二期的待办

## 分期

**第一期(本分支)**
1. 注册表 + 网站全部入口(前台 `/inner`、顶栏、`/explore` 三张卡、详情页面包屑、sitemap、llms、JSON-LD、后台上传向导 / 编辑页 / 表格筛选 / 概览统计、上传脚本 `scripts/upload-template.mjs`)
2. iOS App:类型筛选加「内页」、文案、分类翻译、请求带 `?scopes=inner`、onboarding 分组
3. 两个样板放进 `template-inbox/`,发 Artifact 预览给用户确认后再上传

**第二期**
- 落地页 ↔ 内页「配套模板」字段和详情页入口
- 内页推送放开
- 视样板经验决定是否做内页生成 skill
