# Design Vault iOS App (Expo) plan

给 Design Vault 做一个 iPhone App,用 Expo(React Native + TypeScript)写,数据全部走现有网站后端(Vercel + Neon + R2),不新建数据库或服务器。
访客在 App 里浏览功能区和行业模板、打开在线预览、登录解锁后复制提示词和源码、收藏、收到新模板推送。
规则只有一条:App 只调用网站接口,不直连数据库,不把任何密钥打包进 App。
PR 顺序:A1 接口(详情 + App 令牌)→ A2 注销账号 → M1 App 浏览 → M2 App 登录与收藏 → A3 推送通知。
发布(Apple 开发者账号、TestFlight、提交审核)在 Close the program 里,由用户本人操作。

## How to read this

One box is one unit of work. Every box names the evidence that checks it. A nested box is a sub-step of the box above it. Check a box only when its evidence exists, a file, a log line, a screenshot, a test run, or a SHA. The body is a how-to. The appendices explain and record.

The program runs `pstack/skills/poteto-mode/playbooks/autopilot-stack.md`. 合并只由用户本人操作(全局规则「每日 PR 只开不合」和本项目习惯);五个 PR 全部停在 merge-ready,等用户点合并或明确说「合并」。

Tests alone are not sufficient verification. A PR is verified only when its unit, live, and perf boxes are all checked.

## Program checklist

### Arm the program

- [ ] 把本计划和执行方式讲给用户,然后停下。用户明确说开始才执行。证据是聊天里用户的「开始」。
- [ ] 每次开工和每个 tick 都从 trunk 重读这些文件。
  - [ ] `git show origin/main:CLAUDE.md`
  - [ ] `git show origin/main:docs/plans/2026-11-22-ios-app-expo.md`
  - [ ] 本机插件里的 `pstack/skills/poteto-mode/playbooks/autopilot-stack.md`、`pstack/skills/swarm/SKILL.md`、`pstack/skills/poteto-mode/playbooks/opening-a-pr.md`(pstack 不在本仓库,读 `~/.claude/plugins/cache/cursor-plugins/pstack/<版本>/` 下的副本)
- [ ] M1 开工前,先做可点击的 UI 原型(Artifact,手机尺寸,线上真实模板数据,按 Appendix E 的设计决定),用户确认后才写 `mobile/` 的代码。证据是原型链接和聊天里用户的确认。
- [ ] 用户说开始后,用 `/loop 1h` 和下面的 tick prompt 设定巡检,不靠记忆。
- [ ] Use this tick prompt, verbatim. "Re-read the execution playbook from trunk. Audit the operation against it and fix drift in this tick. Probe every active lane and judge progress by side effects only. Stand down a stuck lane and dispatch its replacement now. Then post a short status message to the operator in chat only when the audit found a tracked change that no earlier status message reported, such as a PR opened, a code-ready head, a round launched or closed, a verdict, a merge, a stuck agent and the action taken, a blocker added or cleared, or a decision only the operator can make. Name every such change and nothing else. Do not repeat a table, the merged list, or an unchanged blocker. If the audit found none, end the turn with no reply text. Either way, log this tick's row in your decision trail. The row names the items reported, or none."
- [ ] 用户说暂停或停止时,立即给每个 owner 下「不再写入」的指令。

### Spawn owners

- [ ] 每个 PR 一个 owner,负责到 merge-ready 为止的完整流程。本机只有 3.7GB 内存,owner 串行跑,同一时间只有一个在装依赖或构建。
- [ ] 按这个依赖顺序。
  - [ ] A1 和 A2 互相独立,都从 `main` 开分支,先做。
  - [ ] M1 在 A1 之后(要用详情接口)。
  - [ ] M2 在 A1、A2、M1 之后(要用令牌登录和注销接口)。
  - [ ] A3 在 M1 之后(App 端要注册推送令牌)。
- [ ] 守住文件边界。A1、A2、A3 只改 `src/**`、`db/schema.sql`、`scripts/db-init.mjs`、`docs/**`;M1、M2 只改 `mobile/**` 和 `docs/**`;A3 的 App 部分只改 `mobile/**`。
- [ ] 守住 review gate。A2、M1、M2、A3 改了用户能看到的交互,合并前用户在聊天里看截图和录屏。

### PR mechanics, for every PR

- [ ] 统一用 `gh`(本机没有 Origin)。记录在决策记录里。
- [ ] PR 开成 ready,不是 draft,`gh pr create --base main`;叠在别的 PR 上时 base 指向父分支。
- [ ] 推送前跑一次类型检查。网站部分 `npx tsc --noEmit`,App 部分 `cd mobile && npx tsc --noEmit`。依赖安装前先看 `free -m`,可用不到 1.5GB 就停下告诉用户。
- [ ] 每次提交前按 `/deslop` 清理,送审前按 `/no-comments` 清理注释。
- [ ] Bugbot triage 在 Claude Code 里跳过。 本仓库没有 Bugbot;GitHub 上若有人工评审意见,按 `pstack/skills/poteto-mode/references/bugbot-triage.md` 逐条处理。
- [ ] code-ready 报告前 rebase 到最新 `main`;之后只在合并前、和 `main` 冲突、或 CI 因 `main` 的改动失败时再 rebase。

### Verdict and merge, for every PR

- [ ] code-ready 时跑一次完整 swarm,按 `pstack/skills/swarm/SKILL.md`:一个 gates lane(类型检查和单元测试)、本 PR 的十个 live lane、一个 perf lane、两个以上审读 lane(各看一个重点,只信证据不信 PR 描述)。本机内存有限,lane 串行执行。rebase 或小修只派一个验证员,纯文字改动不验证。
- [ ] 按 autopilot-stack 的阻塞规则判每条发现。标了 `Regression lane against trunk.` 的 lane 若在 trunk 上就失败,记在 trunk 名下,不阻塞本 PR。新 head 要新结论,除非 `playbooks/shipping.md` 的 patch-id 规则认定结果仍有效。
- [ ] 结论干净后停在 merge-ready,把 PR 链接、证据和截图交给用户,由用户合并。合并不会上线(2026-12-27 起),上线按 `docs/deploy-vercel.md`「日常发布」做,上线后 owner 回到线上复查一次。

### Boot recipe, for every live lane

本仓库在 Claude Code 里没有 `control-ui` / `control-cli`,lane 用 playwright-core 脚本驱动(`/home/dev/.claude/skills/site-to-template/scripts/node_modules`,Chromium 在 `~/.cache/ms-playwright/chromium-1255/`),每次浏览器都套 `systemd-run --user --scope -q -p MemoryMax=1500M -p MemorySwapMax=256M`。

- [ ] `git fetch origin <head-branch> && git checkout <head SHA>`。
- [ ] 网站 lane:`pnpm install --frozen-lockfile`(先看 `free -m`),`npx next dev --webpack -p 3100`,读 `.env.local`(Neon `dev` 分支 + R2 开发桶),等到 `curl -s localhost:3100/api/search` 返回 JSON。测试账号用 `test@gmail.com` / `test1234`,只在本机。
- [ ] App lane:`cd mobile && npx expo export --platform web`,用本机静态服务器开 `dist/`,`EXPO_PUBLIC_API_BASE=http://localhost:3100`;等首页出现第一张卡片。真机检查(Expo Go 扫码)只在 review gate 由用户做。
- [ ] 输入只走 playwright 的点击、键盘和 `fetch`;只读诊断用 `curl -i` 和浏览器控制台。
- [ ] 每张截图存 `/tmp/swarm-<pr-id>/worker-<n>/<slug>.png`,报告里附路径。

## Add the item detail endpoint and app tokens (A1)

**Depends on.** None.

**Files.**

- [ ] Create `src/app/api/items/[id]/route.ts` 里的 `GET`(文件已存在,只加导出)。
- [ ] Edit `src/lib/auth.ts`。
- [ ] Edit `src/app/api/auth/login/route.ts` 和 `src/app/api/auth/verify/route.ts`。
- [ ] Create `src/lib/auth.test.ts`。
- [ ] Edit `CLAUDE.md` 的「用户相关 API」一节。

**Build.**

- [ ] `GET /api/items/[id]`:只返回已发布模板(草稿对非站长 404,和 `/t/[id]` 一致);用 `canAccess(user, id)` 判断,没权限时去掉 `prompt`、`source`,其余字段和 `summarize()` 相同,再加 `locked: boolean`。
- [ ] `auth.ts` 的 `currentUser()` 先读 `Authorization: Bearer <token>`,没有再读 cookie `dv_session`;令牌格式和 cookie 值完全相同(`<userId>.<过期>.<HMAC>`),继续用 `userFromToken()` 校验,不加新表。
- [ ] 登录和验证码接口在请求体带 `client: "app"` 时,响应里多返回 `{ token, expiresAt }`,同时照常写 cookie;网页端行为不变。

**You see.**

- [ ] `curl -s localhost:3100/api/items/<已发布 id>` 返回带 `locked: true`、不含 `prompt` 的 JSON;带 `Authorization: Bearer <解锁用户令牌>` 时返回 `locked: false` 和完整 `prompt`。

**Verify, unit.** Tests alone are not sufficient verification. A PR is verified only when its unit, live, and perf boxes are all checked.

- [ ] `src/lib/auth.test.ts` 覆盖:合法令牌、过期令牌、签名被改、Bearer 优先于 cookie、两者都没有。Run `node --test src/lib/auth.test.ts`。
- [ ] 详情接口的权限判断:草稿 404、未解锁去掉字段、免费模板对匿名可见、站长看草稿。Run `node --test src/lib/item-access.test.ts`。

**Verify, live.** Tests alone are not sufficient verification. A PR is verified only when its unit, live, and perf boxes are all checked. Ten lanes on `session model (opus)` at the PR head, per the boot recipe.

- [ ] Lane 1. Regression lane against trunk. 在 trunk 和 head 上各打开 `/t/<id>` 并用测试账号登录解锁。trunk 没有详情接口,记下这一点,只比对网页详情页在两边完全一样。Save `a1-l1-detail-page.png`. Pass when 两边页面截图一致、解锁后都显示提示词。
- [ ] Lane 2. 匿名请求已发布模板详情。Save `a1-l2-anon.png`. Pass when 返回 200、`locked` 为 true、没有 `prompt` 和 `source` 键。
- [ ] Lane 3. 匿名请求草稿 id。Save `a1-l3-draft.png`. Pass when 返回 404,和乱写的 id 响应一样。
- [ ] Lane 4. 带 `client: "app"` 登录测试账号。Save `a1-l4-login.png`. Pass when 响应里有 `token` 和 `expiresAt`,同时有 `set-cookie`。
- [ ] Lane 5. 用 Lane 4 的令牌请求一个已解锁模板。Save `a1-l5-bearer.png`. Pass when `locked` 为 false 且 `prompt` 非空。
- [ ] Lane 6. 把令牌最后一个字符改掉再请求。Save `a1-l6-tampered.png`. Pass when 结果和匿名请求一样。
- [ ] Lane 7. 不带 `client` 的网页登录。Save `a1-l7-web-login.png`. Pass when 响应没有 `token` 字段,cookie 照常写入。
- [ ] Lane 8. 用令牌调用 `PATCH /api/account { marketing }`。Save `a1-l8-account.png`. Pass when 返回 200,刷新网页账号页能看到开关已变。
- [ ] Lane 9. 普通用户令牌调用站长接口 `POST /api/items/bulk`。Save `a1-l9-forbidden.png`. Pass when 返回 403 或 404,数据库没有变化。
- [ ] Lane 10. 连续 5 次错误密码登录(`client: "app"`)。Save `a1-l10-lock.png`. Pass when 第 6 次返回 429,和网页登录共用锁定计数。

**Verify, perf.** Tests alone are not sufficient verification. A PR is verified only when its unit, live, and perf boxes are all checked.

- [ ] Metric. trunk 和 head 都有的 `GET /api/items` 列表响应时间 p95;head 新增的 `GET /api/items/[id]` 响应时间 p95 和响应体积。
- [ ] Probe. `for i in $(seq 50); do curl -s -o /dev/null -w "%{time_total}\n" localhost:3100/api/items; done`,trunk 和 head 交替各跑 3 轮;详情接口同法跑 50 次。
- [ ] Baseline. 先记下 trunk 上列表接口的 p95。
- [ ] Rule. head 列表 p95 比 trunk 慢 20% 以上判失败;详情接口 p95 超过 300ms(本机 dev 模式、连 Neon dev 分支)或响应体超过 200KB 判失败。

**Review gate.** None. A1 is not review-gated.

**Merge.**

- [ ] root 在确切的 head SHA 上给出干净结论。
- [ ] GitHub 上的评审意见已逐条处理。
- [ ] 结论之后 rebase 到最新 `main`,patch-id 不变。
- [ ] 停在 merge-ready,用户合并。

## Let users delete their account (A2)

**Depends on.** None.

**Files.**

- [ ] Edit `src/app/api/account/route.ts`(加 `DELETE`)。
- [ ] Edit `src/lib/users.ts`(加 `deleteUser(id)`)。
- [ ] Edit `src/app/(site)/account/` 下的账号页组件,加两步内联确认的删除按钮(项目规则,不用 `confirm()`)。
- [ ] Edit `src/lib/i18n.ts`(中英文案)和 `src/app/(site)/privacy/` 的隐私说明。
- [ ] Create `src/lib/users.test.ts` 的删除用例。

**Build.**

- [ ] `DELETE /api/account`:要求已登录(cookie 或 Bearer);站长账号拒绝删除;在一个事务里删掉该用户的 `users` 行和 `login_codes`,别人 `invited_by` 指向他的置空;成功后清 cookie。
- [ ] 账号页底部「删除账号」按钮,点一次展开确认文字和红色确认按钮,再点才调用接口,成功后跳回首页。

**You see.**

- [ ] 测试账号在 `/account` 点两次删除后回到首页,再用同一邮箱密码登录返回「密码错误」。

**Verify, unit.** Tests alone are not sufficient verification. A PR is verified only when its unit, live, and perf boxes are all checked.

- [ ] `src/lib/users.test.ts` 覆盖:删除普通用户、拒绝删除站长、被邀请人的 `invited_by` 置空。Run `node --test src/lib/users.test.ts`(连 Neon `dev` 分支的临时数据)。

**Verify, live.** Tests alone are not sufficient verification. A PR is verified only when its unit, live, and perf boxes are all checked. Ten lanes on `session model (opus)` at the PR head, per the boot recipe.

- [ ] Lane 1. Regression lane against trunk. 在 trunk 和 head 上打开 `/account` 走一遍改密码和邮件开关。trunk 没有删除按钮,记下这一点,只比对其余功能两边一样。Save `a2-l1-account.png`. Pass when 两边改密码、邮件开关都成功。
- [ ] Lane 2. 点一次「删除账号」。Save `a2-l2-confirm.png`. Pass when 只出现确认区,接口没有被调用。
- [ ] Lane 3. 确认删除。Save `a2-l3-deleted.png`. Pass when 跳回首页,顶栏显示未登录。
- [ ] Lane 4. 用被删账号再登录。Save `a2-l4-relogin.png`. Pass when 返回密码错误,和不存在的邮箱一样。
- [ ] Lane 5. 用被删账号的旧令牌请求详情接口。Save `a2-l5-token.png`. Pass when 结果和匿名一样。
- [ ] Lane 6. 站长调用 `DELETE /api/account`。Save `a2-l6-admin.png`. Pass when 返回 403,站长仍能进后台。
- [ ] Lane 7. 删除一个邀请过别人的账号,查被邀请人。Save `a2-l7-invitee.png`. Pass when 被邀请人账号还在、能登录。
- [ ] Lane 8. 切到中文界面走一遍删除。Save `a2-l8-zh.png`. Pass when 按钮和确认文字都是中文。
- [ ] Lane 9. 390 宽手机视口打开账号页。Save `a2-l9-mobile.png`. Pass when 删除按钮完整可见,没有横向溢出。
- [ ] Lane 10. 打开 `/privacy`。Save `a2-l10-privacy.png`. Pass when 中英文都写明可以在账号页删除账号。

**Verify, perf.** Tests alone are not sufficient verification. A PR is verified only when its unit, live, and perf boxes are all checked.

- [ ] Metric. `/account` 页面服务端响应时间(trunk 和 head 都有);head 新增的 `DELETE /api/account` 耗时。
- [ ] Probe. `curl -w "%{time_total}"` 带测试账号 cookie 请求 `/account` 各 30 次,trunk 和 head 交替;删除接口对 10 个临时账号各跑一次。
- [ ] Baseline. 先记下 trunk 上 `/account` 的中位数。
- [ ] Rule. head 的 `/account` 中位数比 trunk 慢 20% 以上判失败;删除接口单次超过 500ms 判失败。

**Review gate.** The operator reviews before merge.

- [ ] 把 Lane 2、3、8 的 screenshot 拷到 `docs/media/a2-review-*.png`。
- [ ] 在本机录一段 30 到 60 秒的删除流程 video,存 `docs/media/a2-review.webm`(playwright `recordVideo`)。
- [ ] 把截图和视频发到聊天里,停在 merge-ready,等 operator 也就是用户确认。

**Merge.**

- [ ] root 在确切的 head SHA 上给出干净结论。
- [ ] GitHub 上的评审意见已逐条处理。
- [ ] 结论之后 rebase 到最新 `main`,patch-id 不变。
- [ ] 停在 merge-ready,用户合并。

## Build the browsing app (M1)

**Depends on.** A1,以及用户确认过的 UI 原型(Appendix E)。

**Files.**

- [ ] Create `mobile/`(`npx create-expo-app mobile --template tabs`,TypeScript + expo-router)。
- [ ] Create `mobile/lib/api.ts`(接口客户端,地址取 `EXPO_PUBLIC_API_BASE`)、`mobile/lib/i18n.ts`(中英字典)。
- [ ] Create `mobile/app/(tabs)/index.tsx`(首页)、`sections.tsx`、`sites.tsx`、`mobile/app/t/[id].tsx`(详情)、`mobile/app/preview/[id].tsx`(全屏预览)。
- [ ] Edit 根目录 `.vercelignore`(或 `vercel.json`)排除 `mobile/`,网站构建不受影响。
- [ ] Create `docs/mobile.md`(开发、测试、打包说明)。

**Build.**

- [ ] 数据类型直接复用 `src/lib/types.ts`(`ItemSummary`、`SECTION_TYPES`、`INDUSTRIES`):`mobile/metro.config.js` 把仓库根加进 `watchFolders`,不复制类型。
- [ ] 首页按 Appendix E:搜索框 + 筛选按钮(排序放底部面板)、类型胶囊(全部 / 功能区 / 行业 / 精选)、图标分类标签行、一行一张的大卡片(16:10 封面、分享和收藏按钮、浏览次数和徽章)、悬浮「随便看看」;下拉刷新;数据来自 `GET /api/items`。
- [ ] 底部悬浮毛玻璃标签栏 4 个 tab:首页、收藏、动态、我的;启动页只放 V logo;欢迎页(3 张封面拼贴 + 「The template vault」 + 邮箱注册 / 邮箱登录 / 先逛逛)。
- [ ] 详情页按 Appendix E:倾斜封面卡片 + 徽章、中英标题和简介(复用网站 `itemText` 的规则)、带图标的信息行、「打开在线预览」主按钮、同类模板横向滑动。
- [ ] 全屏预览用 `react-native-webview` 打开 `/files/<id>/<entry>`,允许内联播放视频。
- [ ] 中英切换跟随系统语言,设置里可改,存在 `AsyncStorage`。只做浅色主题(Appendix E 的色板),深色模式另开一个 PR。

**You see.**

- [ ] Expo web 版首页在 3 秒内出现模板卡片;点 Novu London 进入详情,再点「在线预览」能看到狐狸视频背景。

**Verify, unit.** Tests alone are not sufficient verification. A PR is verified only when its unit, live, and perf boxes are all checked.

- [ ] `mobile/lib/api.test.ts` 覆盖:列表解析、分类筛选、中英文案回退(没填中文时退回英文)。Run `cd mobile && npx jest lib`。

**Verify, live.** Tests alone are not sufficient verification. A PR is verified only when its unit, live, and perf boxes are all checked. Ten lanes on `session model (opus)` at the PR head, per the boot recipe.

- [ ] Lane 1. Regression lane against trunk. trunk 没有 App,记下这一点。改为门控本 PR 新增的行为和用户等待的终点:网站 `/explore` 在 trunk 和 head 上一样(本 PR 不该影响网站),App 首页能显示和 `/explore` 同一批最新模板。Save `m1-l1-home.png`. Pass when 网站两边截图一致,App 首页第一张卡片和网站最新模板相同。
- [ ] Lane 2. 功能区 tab 点「Hero 首屏」胶囊。Save `m1-l2-filter.png`. Pass when 只剩 Hero 首屏分类的卡片。
- [ ] Lane 3. 行业 tab 下拉刷新。Save `m1-l3-refresh.png`. Pass when 刷新后列表不空、没有报错提示。
- [ ] Lane 4. 打开 Kindred 详情。Save `m1-l4-detail.png`. Pass when 标题、简介、标签、封面都显示。
- [ ] Lane 5. 打开 Kindred 在线预览。Save `m1-l5-preview.png`. Pass when 画布上有点阵(像素检查非空)。
- [ ] Lane 6. 打开 Novu London 在线预览。Save `m1-l6-video.png`. Pass when 视频背景第一帧出现,控制台无报错。
- [ ] Lane 7. 切到中文。Save `m1-l7-zh.png`. Pass when tab 名、分类名、详情标题都是中文。
- [ ] Lane 8. 断网后打开已看过的列表。Save `m1-l8-offline.png`. Pass when 显示缓存的卡片和「离线」提示,不白屏。
- [ ] Lane 9. 接口返回 500(用错误的 `EXPO_PUBLIC_API_BASE`)。Save `m1-l9-error.png`. Pass when 显示可重试的错误页。
- [ ] Lane 10. 网站构建不受影响。在 head 上跑 `pnpm build`。Save `m1-l10-build.png`(构建日志截图). Pass when 构建成功,产物里没有 `mobile/`。

**Verify, perf.** Tests alone are not sufficient verification. A PR is verified only when its unit, live, and perf boxes are all checked.

- [ ] Metric. trunk 和 head 都有的网站 `pnpm build` 时长;head 新增的 App 首页首屏出卡片时间,以及 web 导出包体积。
- [ ] Probe. trunk 和 head 交替各跑 2 次 `pnpm build` 计时;App 用 playwright 从打开页面到第一张卡片出现计时 10 次。
- [ ] Baseline. 先记下 trunk 的构建时长。
- [ ] Rule. 网站构建比 trunk 慢 10% 以上判失败;App 首屏中位数超过 3 秒或 web 包超过 5MB 判失败。

**Review gate.** The operator reviews before merge.

- [ ] 把 Lane 1、4、5、6 的 screenshot 拷到 `docs/media/m1-review-*.png`。
- [ ] 录一段 30 到 60 秒的浏览流程 video,存 `docs/media/m1-review.webm`;再给用户一个 Expo Go 二维码在 iPhone 上试。
- [ ] 把截图、视频、二维码发到聊天里,停在 merge-ready,等 operator 也就是用户确认。

**Merge.**

- [ ] root 在确切的 head SHA 上给出干净结论。
- [ ] GitHub 上的评审意见已逐条处理。
- [ ] 结论之后 rebase 到最新 `main`,patch-id 不变。
- [ ] 停在 merge-ready,用户合并。

## Add sign-in, unlock and favorites to the app (M2)

**Depends on.** A1, A2, M1.

**Files.**

- [ ] Create `mobile/app/login.tsx`、`mobile/app/(tabs)/account.tsx`、`mobile/app/(tabs)/favorites.tsx`。
- [ ] Create `mobile/lib/session.ts`(令牌存 `expo-secure-store`,即 iPhone 钥匙串)。
- [ ] Create `mobile/lib/favorites.ts`(本机收藏,`expo-sqlite`)。
- [ ] Edit `mobile/app/t/[id].tsx`。

**Build.**

- [ ] 登录页三种模式和网站一致:密码登录、注册(发验证码)、验证码登录;请求带 `client: "app"`,拿到令牌存钥匙串,之后每个请求带 `Authorization: Bearer`。
- [ ] 详情页:未解锁时显示解锁卡(邀请链接、免费次数,调用 `POST /api/unlock`);解锁后显示提示词和源码,一键复制(`expo-clipboard`)、系统分享面板。
- [ ] 收藏:详情页心形按钮,收藏 tab 离线可看(封面和文字缓存在本机)。
- [ ] 账号页:邀请链接、退出登录、删除账号(调用 A2 的接口,两步确认)。

**You see.**

- [ ] 用测试账号登录后,已解锁模板的详情页出现提示词和「复制」按钮;删除账号后回到未登录状态。

**Verify, unit.** Tests alone are not sufficient verification. A PR is verified only when its unit, live, and perf boxes are all checked.

- [ ] `mobile/lib/session.test.ts`、`mobile/lib/favorites.test.ts` 覆盖:令牌保存和清除、过期令牌当作未登录、收藏增删和去重。Run `cd mobile && npx jest lib`。

**Verify, live.** Tests alone are not sufficient verification. A PR is verified only when its unit, live, and perf boxes are all checked. Ten lanes on `session model (opus)` at the PR head, per the boot recipe.

- [ ] Lane 1. Regression lane against trunk. 在 trunk(M1 已合并)和 head 上走同一条浏览路径:首页 → 详情 → 预览。Save `m2-l1-browse.png`. Pass when 两边都能走通,head 详情页多出解锁卡或提示词区。
- [ ] Lane 2. 用测试账号密码登录。Save `m2-l2-login.png`. Pass when 账号页显示邮箱,接口请求带 Bearer。
- [ ] Lane 3. 未解锁账号打开模板。Save `m2-l3-locked.png`. Pass when 显示解锁卡,没有提示词文字。
- [ ] Lane 4. 用免费次数解锁一个模板。Save `m2-l4-unlock.png`. Pass when 提示词出现,网站上同账号也显示已解锁。
- [ ] Lane 5. 点「复制」。Save `m2-l5-copy.png`. Pass when 剪贴板内容等于接口返回的 `prompt`。
- [ ] Lane 6. 收藏 3 个模板后断网打开收藏 tab。Save `m2-l6-favorites.png`. Pass when 3 张卡片都在,封面能显示。
- [ ] Lane 7. 退出登录后重开 App。Save `m2-l7-logout.png`. Pass when 处于未登录状态,钥匙串里没有令牌。
- [ ] Lane 8. 在 App 里删除账号。Save `m2-l8-delete.png`. Pass when 回到未登录,再登录返回密码错误。
- [ ] Lane 9. 连续输错 5 次密码。Save `m2-l9-lock.png`. Pass when 第 6 次显示「尝试次数过多」的中文或英文提示。
- [ ] Lane 10. 中文界面走注册流程到验证码页。Save `m2-l10-signup-zh.png`. Pass when 文案全中文,本机日志里打印出验证码。

**Verify, perf.** Tests alone are not sufficient verification. A PR is verified only when its unit, live, and perf boxes are all checked.

- [ ] Metric. trunk(M1)和 head 都有的 App 首页首屏时间;head 新增的登录到账号页出现的时间、收藏 tab 离线打开时间。
- [ ] Probe. playwright 计时,trunk 和 head 交替各 10 次;登录和收藏各 10 次。
- [ ] Baseline. 先记下 trunk 的首页首屏中位数。
- [ ] Rule. head 首页首屏比 trunk 慢 15% 以上判失败;登录超过 2 秒或离线收藏超过 1 秒(中位数)判失败。

**Review gate.** The operator reviews before merge.

- [ ] 把 Lane 2、3、4、6、8 的 screenshot 拷到 `docs/media/m2-review-*.png`。
- [ ] 录一段 30 到 60 秒的登录、解锁、收藏、删除 video,存 `docs/media/m2-review.webm`;给用户 Expo Go 二维码在真机上试登录。
- [ ] 把截图、视频、二维码发到聊天里,停在 merge-ready,等 operator 也就是用户确认。

**Merge.**

- [ ] root 在确切的 head SHA 上给出干净结论。
- [ ] GitHub 上的评审意见已逐条处理。
- [ ] 结论之后 rebase 到最新 `main`,patch-id 不变。
- [ ] 停在 merge-ready,用户合并。

## Push a notification when a template is published (A3)

**Depends on.** M1.

**Files.**

- [ ] Edit `db/schema.sql` 和 `scripts/db-init.mjs`(新表 `push_tokens`:token 主键、user_id 可空、locale、created_at)。
- [ ] Create `src/app/api/push/route.ts`(`POST` 注册、`DELETE` 注销)。
- [ ] Create `src/lib/push.ts`(`notifyPublished(items)`,调用 Expo Push 服务)。
- [ ] Edit 三个发布入口(`src/app/api/items/route.ts`、`src/app/api/items/[id]/route.ts`、`src/app/api/items/bulk/route.ts`),在 `announcePublished` 旁边加 `notifyPublished`。
- [ ] Edit `scripts/upload-template.mjs`:`--publish` 时也发推送(这条路现在不发 Discord,推送也一样补上,或在 README 写明不发)。
- [ ] Edit `mobile/lib/push.ts`、`mobile/app/_layout.tsx`(首次启动请求通知权限并注册)。

**Build.**

- [ ] App 启动时用 `expo-notifications` 取 Expo push token,`POST /api/push { token, locale }`;退出登录不注销,删除 App 后由 Expo 回执清理失效令牌。
- [ ] 模板从草稿变成已发布时,用 `after()` 调 `notifyPublished`,按 `locale` 发中文或英文标题,点通知直接打开该模板详情;失败只记日志,不影响发布(和 Discord 通知同样处理)。

**You see.**

- [ ] 在后台发布一个测试模板后 10 秒内,装了 App 的 iPhone 收到「New template · <标题>」通知,点开进入详情页。

**Verify, unit.** Tests alone are not sufficient verification. A PR is verified only when its unit, live, and perf boxes are all checked.

- [ ] `src/lib/push.test.ts` 覆盖:按语言选标题、100 条一批分组、失效令牌回执后从表里删除(Expo 接口用假服务器)。Run `node --test src/lib/push.test.ts`。

**Verify, live.** Tests alone are not sufficient verification. A PR is verified only when its unit, live, and perf boxes are all checked. Ten lanes on `session model (opus)` at the PR head, per the boot recipe.

- [ ] Lane 1. Regression lane against trunk. 在 trunk 和 head 上各用后台发布一个测试草稿。trunk 没有推送,记下这一点,比对两边发布都成功、Discord 通知照常(本机没配 webhook 时两边都不发)。Save `a3-l1-publish.png`. Pass when 两边模板都变成已发布,head 的假推送服务器收到 1 条请求。
- [ ] Lane 2. App web 版启动并注册令牌。Save `a3-l2-register.png`. Pass when `push_tokens` 多一行,locale 正确。
- [ ] Lane 3. 同一令牌注册两次。Save `a3-l3-dedupe.png`. Pass when 表里仍只有一行。
- [ ] Lane 4. 批量发布 3 个草稿。Save `a3-l4-bulk.png`. Pass when 假服务器收到 3 条通知,内容各自对应。
- [ ] Lane 5. 中文 locale 的令牌。Save `a3-l5-zh.png`. Pass when 通知标题用 `titleZh`。
- [ ] Lane 6. 假服务器返回 `DeviceNotRegistered`。Save `a3-l6-invalid.png`. Pass when 对应令牌从表里删除,发布接口仍返回 200。
- [ ] Lane 7. 假服务器超时。Save `a3-l7-timeout.png`. Pass when 发布接口响应时间不受影响(推送在响应之后执行)。
- [ ] Lane 8. 已发布模板再编辑保存。Save `a3-l8-edit.png`. Pass when 不再重复发推送。
- [ ] Lane 9. `DELETE /api/push` 注销令牌。Save `a3-l9-unregister.png`. Pass when 表里那一行被删除。
- [ ] Lane 10. 上传脚本 `--publish --dry-run`。Save `a3-l10-script.png`. Pass when 输出写明会不会发推送,和 README 一致。

**Verify, perf.** Tests alone are not sufficient verification. A PR is verified only when its unit, live, and perf boxes are all checked.

- [ ] Metric. trunk 和 head 都有的 `PATCH /api/items/[id] { status: "published" }` 响应时间;head 新增的推送发送耗时(1000 个假令牌)。
- [ ] Probe. trunk 和 head 交替各发布 10 个测试草稿计时;推送用假服务器灌 1000 个令牌计时。
- [ ] Baseline. 先记下 trunk 发布接口的中位数。
- [ ] Rule. head 发布接口中位数比 trunk 慢 10% 以上判失败;1000 个令牌发完超过 10 秒判失败。

**Review gate.** The operator reviews before merge.

- [ ] 把 Lane 1、4、5 的 screenshot 拷到 `docs/media/a3-review-*.png`。
- [ ] 录一段 30 到 60 秒 video:后台发布 → 用户 iPhone(Expo Go 或 TestFlight 版)收到通知 → 点开详情,存 `docs/media/a3-review.mp4`(真机部分由用户录屏)。
- [ ] 把截图和视频发到聊天里,停在 merge-ready,等 operator 也就是用户确认。

**Merge.**

- [ ] root 在确切的 head SHA 上给出干净结论。
- [ ] GitHub 上的评审意见已逐条处理。
- [ ] 结论之后 rebase 到最新 `main`,patch-id 不变。
- [ ] 停在 merge-ready,用户合并。

## Close the program

- [ ] 上面每个框都有证据才打勾。
- [ ] 用户本人注册 Apple Developer Program(99 美元一年),在 App Store Connect 建 App,包名 `com.designvault.app`。证据是 App Store Connect 里的 App 记录。
- [ ] 用户本人在 expo.dev 注册账号并 `eas login`;`mobile/eas.json` 配好 `production` 构建和 `submit`。Apple 凭据由 EAS 交互式登录保存,不写进仓库,不发到聊天。
- [ ] `eas build --platform ios --profile production`(云端构建,本机不用 Mac)出 `.ipa`,`eas submit` 传到 TestFlight。证据是 TestFlight 里的构建号。
- [ ] 用户和内部测试员在 TestFlight 装上试用一周,问题记成 issue。
- [ ] 准备上架材料:6.9 英寸 iPhone 截图、App 简介中英文、隐私说明链接 `/privacy`(填在 App Store 后台的 Privacy Policy URL 一栏)、隐私问卷(邮箱、使用数据)、审核用的线上测试账号(不能是 `test@gmail.com`,由用户新建)。
- [ ] 用户在 App Store Connect 点提交审核。被拒时按理由修,常见是 4.2(功能太少)和 5.1.1(账号删除)。
- [ ] 回复用户 autopilot-stack 规定的结项报告:每个 PR 的链接、合并状态、证据位置,以及 App Store 的审核状态。

## Appendix A. Prototype evidence

- 已证实(读代码和线上请求,2026-11-22):`GET /api/items` 已公开返回全部已发布模板的摘要;`/api/items/[id]` 目前只有站长用的 `PATCH`/`DELETE`,没有 `GET`;登录只写 cookie `dv_session`,`userFromToken()` 接受的就是 cookie 字符串,所以 Bearer 令牌可以复用同一格式;网站没有删除账号的接口和按钮。
- 已证实:`/files/<id>/…` 的 HTML 只带 `content-security-policy: sandbox …`,没有 `X-Frame-Options` 或 `frame-ancestors`,App 里的 WebView 作为顶层页面打开不受影响;Novu London 的视频 302 到 R2 后在沙箱页面里能播放(本会话已用无头浏览器验证)。
- 未证实:Expo 能否在本机安装和导出 web 版。原定的原型(`create-expo-app` + `expo export --platform web`)没有跑,因为当时可用内存只有 882MB,低于全局规则的 1.5GB 门槛。M1 的 owner 开工第一步就是这个原型,失败时改为 lane 全部用用户的 iPhone(Expo Go)和 EAS 云端构建。
- 未证实:Vercel 的 PR 预览部署有没有配开发库的环境变量。本计划的 lane 一律用本机 `next dev` + `.env.local`,不依赖预览部署。

## Appendix B. Alternatives rejected

- 网页套壳(Capacitor / 纯 WebView):最省事,但苹果审核规则 4.2 常拒「只是网站换个壳」的 App;收藏、推送这些原生功能也要另写。
- SwiftUI 纯原生:手感最好,但要 Mac 和 Swift,不能复用网站的 TypeScript 类型和中英字典,也出不了安卓版。
- PWA:可以做,但上不了 App Store,推送在 iOS 上限制多。可作为 M1 之前的半天小项目,不在本计划里。
- 新建一套 App 专用后端或数据库:没必要,现有 Neon + R2 + Vercel 接口够用,双写只会带来数据不一致。
- 另开 `design-vault-mobile` 仓库:要复制 `types.ts`,两边会慢慢对不上;放在 `mobile/` 子目录里共享类型更简单,Vercel 构建排除这个目录即可。

## Appendix C. Risks

- 本机内存 3.7GB(A1 到 A3、M1、M2 全部):`pnpm install`、`expo export`、`next build` 必须串行并套 systemd-run 上限;可用内存不到 1.5GB 时 owner 停下等。
- 没有 iOS 模拟器(M1、M2、A3):本机是 Linux,lane 只能测 Expo web 版;WebView、钥匙串、推送这些 iOS 专属行为只能靠用户真机和 TestFlight,写进各自的 review gate。
- 审核风险(Close the program):4.2 功能太少、5.1.1 账号删除、隐私问卷不符。A2 和 M2 已覆盖删除;收藏和推送是给 4.2 的原生功能。
- 模板版权(M1 起):App 里展示的模板含外链的第三方素材(如 Higgsfield 作者的图片和视频),上架后曝光更大;发布前确认每个模板的素材授权,许可例外沿用 `licenseExceptions`。
- 内购规则(以后):如果将来在 App 里卖解锁,必须用苹果内购;现在是邀请解锁、不收费,不受影响。
- 推送被滥用(A3):`POST /api/push` 是公开接口,按 IP 限流,令牌格式校验为 Expo 格式。

## Appendix D. Links and reading list

- 开工前读:`CLAUDE.md`、`docs/specs/2026-10-26-invite-unlock-design.md`(解锁规则)、`src/lib/auth.ts`、`src/lib/users.ts`、`src/app/(site)/t/[id]/`(详情页的权限处理)。
- Expo 文档:expo-router、react-native-webview、expo-secure-store、expo-notifications、EAS Build、EAS Submit、EAS Update(开工时读最新版,不凭记忆)。
- A1 和 A3 改鉴权和发布流程,开工前按 `pstack/skills/how/SKILL.md` 过一遍设计,合并前按 `pstack/skills/interrogate/SKILL.md` 做一次多模型挑刺。
- 决策记录按 `pstack/skills/show-me-your-work/SKILL.md` 写在 `docs/plans/2026-11-22-ios-app-expo.trail.md`,不提交,除非用户要求留档。

## Appendix E. App UI decisions

2026-11-22 和用户逐条确认(grilling 四轮)。布局参考 Mobbin 上 Meetup iOS 的启动页、欢迎页、注册页、首页和活动详情页,只借布局和交互,不用它的素材、品牌和文案。

- 主题。先只做浅色:背景 `#f7f7f5`,白色 72% 毛玻璃加 1px 浅灰描边,强调色 `#7c5cff`(网站的 `#b18cff` 在白底上太浅),字体 Inter 加 Noto Sans SC。深色以后再做。
- 结构。iOS 原生结构,底部悬浮毛玻璃胶囊标签栏 4 个 tab(首页、收藏、动态、我的)。搜索在首页顶部,不单独占 tab。
- 启动页。米白底,中间网站的 V logo,不放「Made with」一行。
- 欢迎页。3 张最新模板封面叠成不规则拼贴,标题「The *template* vault」 / 「你的*模板*库」,强调词用紫色;按钮只有邮箱注册、邮箱登录、「先逛逛」(不登录也能浏览;不做 Google / Facebook,所以不强制 Sign in with Apple)。
- 注册。字段和网站一致:邮箱、密码(8 到 128 位,四段强度条,显示 / 隐藏)、邀请码(选填,邀请链接自动填)、接收邮件勾选;没填好时按钮是灰的,提交时按钮变加载圈;下一步输入邮箱验证码,带 60 秒倒计时的「重新发送」和「邮箱填错了?修改」。不做人机验证和年龄勾选(网站已按 IP 限流)。
- 注册后的引导(参考 Meetup 的 Onboarding 流程,三个进度点)。选兴趣(功能区和行业分类做多选标签,至少一个,可跳过,只存手机本地,首页「精选」排序时把这些分类排前面)→「正在为你挑模板」1.7 秒加载、三行依次打勾 →「为你挑的模板」6 个,带收藏按钮 →「邀请 1 位朋友,解锁全部」(邀请链接、复制、分享、以后再说)→ 首页。不问所在地、生日、性别;不做付费墙;第一版不做「你是怎么知道我们的」问卷。
- 首页。搜索框加右侧筛选按钮(底部面板里选排序:精选、最新、最热);类型胶囊 全部 / 功能区 / 行业 / 精选(只看站长设为精选的模板);图标分类标签行(lucide 线条图标,选中有下划线,跟着类型变);一行一张大卡片(16:10 封面、24px 圆角、右上角分享和收藏、标题、分类和日期、浏览次数和徽章「免费 / 已解锁 / 3D」);悬浮「随便看看」随机打开一个模板的在线预览。
- 详情页。倾斜的封面卡片加徽章;标题;分类、标签、上传日期三行带图标;主按钮「打开在线预览」,次按钮「复制提示词」(没解锁时是「解锁」);「同类模板 · 查看全部」横向滑动;解锁成功时撒一次彩纸。
- 动态。最近发布的模板,有没看过的新模板时 tab 上显示红点数字,和推送对应。
- 我的。顶部个人卡片:邮箱首字母头像(V logo 同款渐变)、邮箱、加入日期,三个数字(收藏、已解锁、免费次数,点收藏跳到收藏 tab)。下面分组:邀请与解锁(邀请链接、邀请进度)、设置(设置密码、新模板邮件、语言)、关于(关于 Design Vault、隐私说明、使用条款、Discord 社区,都打开网站;版本号)、账号(退出、删除账号两步确认)。未登录时卡片显示「访客」和注册、登录按钮,下面只有语言和关于。
- 收藏。存在手机本地,不需要登录,离线可看。
- 语言。第一次打开跟随系统(中文系统显示中文,其他显示英文),可以在「我的」里改。
- 名称和图标。App Store 名称 Design Vault,图标是网站的 V logo 放在米白底上。

