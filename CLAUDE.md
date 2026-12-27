# Design Vault 前端模板库

公开的前端模板展示站:模板分「功能区模板」(导航、Hero、价格表……)、「行业整站模板」(电商、AI、SaaS……)和「内页模板」(落地页之后的产品界面:AI 对话、仪表盘……,设计见 `docs/specs/2026-12-05-inner-pages-design.md`),每个模板附设计提示词 + React 源码 + 实时预览,可一键交给 Claude / Grok Build（原 Cursor） / ChatGPT / DeepSeek。站长登录后上传,访客只读。Next.js 16 + Tailwind v4 + motion,数据存 Neon Postgres、文件存 Cloudflare R2(S3 接口),部署在 Vercel(**合并进 `main` 不会上线**,`vercel.json` 只让 `production` 分支自动部署;它建好之前仍由站长手动部署 `main`,步骤见 `docs/deploy-vercel.md`「日常发布」;以后切 AWS 的步骤也在里面,`docs/deploy-aws.md` 是旧的后续方案)。

## 分工和流程(主人 2026-12-27 定)

主人就是站长。两条线,每个 PR 只归一条,PR 说明第一行写「归：体验线」或「归：需求线」:

- **体验线**,归产品体验官:它自己体验和检查时发现的问题。先给主人问题表,主人点头才派
- **需求线**,归 design-valut-cloud(名字就是这样拼):主人提的新需求,以及主人自己提出的问题和 bug。聊清楚、主人点头后派

谁做什么:

- 两个 bot 问主人、派人复审、合并自己这条线的 PR,不写代码
- 两条线都只派给 Design Vault 主会话。它拆任务、派 worker,自己不改代码、不合并
- 写代码的 worker 只改自己的分支,不复审、不合并。同时只开 1 个 worker
- 提问、看图、待合并表都由这条线的 bot 给主人,主会话和 worker 不直接问主人

从代码到合并,前一步没过就不做下一步:

1. 写代码和测试,开草稿 PR
2. GitHub 检查全绿
3. 这条线的 bot 派全新的 worker 复审,只审不改。复审后代码又变了,检查和复审都重来;退回 2 次还没过,请主人定
4. bot 给主人待合并表:编号、改了什么、检查、复审结论、没测到什么、风险
5. 主人点头,由这条线的 bot 合并,一次一个。合并前先看 `main` 有没有动:有冲突、动过同样的文件,或者 PR 改了上传关卡,就先并入最新 `main` 重跑检查

复审按顺序做 6 步:

1. GitHub 检查全绿,而且跑的是最后一次提交。不是就先不审
2. 对需求:原来的问题或需求是什么,这个 PR 解决了没有
3. 读改动:是不是从根上改的,有没有多改,会不会影响别处
4. 看测试:在旧代码上会红、在新代码上会绿,没有证据就退回
5. 重走原来的步骤:只走改过的页面,默认在 GitHub 上自动走并截图;涉及登录和付费的,再到测试环境手工走一遍。不动正式站的数据。只改文字说明或文档的跳过
6. 写结论:通过或退回、为什么、没测到什么、有什么风险

主人的话各代表什么:

- 「合并」:代码只进 `main`,什么都不上线
- 「正式上线」:在 `main` 最新提交上跑一次检查,绿了才把 `production` 分支快进过去,Vercel 自动部署。主人对哪个 bot 说,就由哪个 bot 做,步骤和过渡期的做法见 `docs/deploy-vercel.md`「日常发布」
- 涉及数据库、登录、解锁和付费、价格、条款、删除数据的,点头只算合并,上线前再问主人一次
- 绝不 force push

两个 bot 只在 3 个时刻联系:

1. 合并前撞车:两条线的 PR 改了同样的文件,或者都改了 `db/schema.sql`,商量谁先合
2. 大功能,或涉及登录和付费的:合并前请产品体验官派一个全新的测试员试用,只告诉它给谁用、在哪打开
3. 上线前后:上线前把清单发给对方,对方确认自己那条线没问题才开始;上线后产品体验官到正式站走一遍,把结果告诉上线的 bot

一条消息只说一件事:哪个 PR 或提交、哪个时刻、要对方做什么、证据链接。对方答「可以」或「有问题：」加原因和证据,一问一答就结束。对方没回,就不合并、不上线。意见不同,列表写明两边的看法,请主人定。不能转述主人的同意。

PR 说明最后写四行:测试结果、走查结果、复审结论、没测到什么。

不走上面复审的:每日模板任务只发草稿、不公开,按模板自己的质量关卡走。改到网站代码、上传关卡或 skill 的,照样走上面的流程。

服务器 CPU:构建、成批测试、浏览器走查放 GitHub;本机的重命令套 `CPUQuota=40%`;`vmstat` 的 `st` 持续超过 10 就先停。

## 运行

- 开发:`pnpm dev`;本机 Turbopack 编译 CSS 时报 `0xc0000142`(PostCSS 子进程起不来)就改用 `npx next dev --webpack`(sharp 构建已在 `pnpm-workspace.yaml` 里用 `allowBuilds: sharp: false` 关掉,本项目不用 next/image)
- 本地环境变量在 `.env.local`:`SESSION_SECRET`、`ADMIN_EMAIL` + `ADMIN_PASSWORD`(唯一的站长账号,用密码登录)、`SMTP_USER`/`SMTP_PASS`(本地可不配,验证码打印在日志里),以及 `DATABASE_URL`(Neon `dev` 分支)和 `S3_*`(R2 开发桶 `design-vault-dev`);变量说明见 `docs/deploy-vercel.md`
- 建表 `node --env-file=.env.local scripts/db-init.mjs`;把本地旧 `storage/` 搬上云 `scripts/migrate-to-cloud.mjs`(都可重复执行)
- 改完代码用 `npx tsc --noEmit` 快速检查;完整构建(`pnpm build`)由 `.github/workflows/unit-tests.yml` 的 `build` 任务在每个目标为 main 的 PR 上自动跑,本机不用再构建;合并后不自动跑,上线前在 `main` 上手动跑一次,绿了才上线。构建期不能依赖环境变量或数据库
- 单元测试 `node --test src/lib/*.test.ts scripts/*.test.mjs`(要先装依赖);由同一个工作流一起跑,不带任何密钥和环境变量,新测试也要能这样跑通
- 仓库是公开的:文档、代码、模板里不写真实邮箱和账号编号,写变量名或「站长邮箱」这类说法;占位邮箱用 `名字@品牌名.example`。`scripts/repo-emails.test.mjs` 检查邮箱,放行名单也在里面
- 没有站长密码时下架一个模板:Actions →「Unpublish template」→ 分支选 `main`、填 12 位编号(`scripts/unpublish-template.mjs`,走 `setStatus()`,只把 `meta.status` 从 published 改成 draft,旧模板没有 `publishedAt` 的顺便补上,不能反过来);重新发布在后台操作
- 用 Docker 运行:`docker compose up -d --build`(读 `.env.local`,端口只绑本机 3000),说明见 `docs/deploy-docker.md`

## 结构

- 前台路由(`src/app/(site)/`):`/` 纯落地页(只有 Hero、「开始进入」和两句说明:怎么解锁、发布要什么,后一句链到 `/explore#go-live`;手机上要一屏放得下,改文案由 `home-copy.test.ts` 限制长度)、`/explore` 内容区首页(顶部解锁规则 + 免费样板入口,已全部解锁的人不显示;三张入口卡片 + 最新 30 套行业整站模板)、`/sections` 功能区、`/sites` 行业、`/inner` 内页(共用 `scope-page.tsx`)、`/sites/<slug>`、`/sections/<slug>`、`/inner/<slug>` 每个分类自己的页面(共用 `category-page.tsx`,见「SEO / GEO」)、`/t/[id]` 模板详情(草稿对访客 404,没解锁不下发提示词和源码)、`/login` 登录/注册/验证码登录(`?next=` 只允许站内地址;站长登录后自动进 `/admin`)、`/account` 我的账号(邀请链接、进度、免费次数、设置密码、邮件开关、退出、删除账号)、`/privacy` 隐私说明;布局 `layout.tsx` 读取当前用户传给 `SiteShell`
- 后台路由(`src/app/(admin)/admin/`):**前台不暴露后台**:`src/proxy.ts` 在进路由前判断,不是站长访问 `/admin…` 一律改写成不存在的地址,404 和乱输的地址一模一样;每个后台页面和 `generateMetadata` 第一行 `requireAdmin()` 作第二道防线(只在 layout 判断不够,page 会同时渲染);不跳登录页、没有 `/admin/login`、robots.txt 不列 `/admin`;`/admin/users` 用户与邀请(统计、用户表、导出同意接收邮件的 CSV);`/admin` 概览(统计卡片、待完善、最近上传、浏览最多)、`/admin/upload` 上传向导、`/admin/templates` 模板表格(搜索、筛选、批量操作,`?status=draft` 预设筛选)、`/admin/templates/[id]` 编辑页(元数据 + 替换预览/封面 + 实时预览 + 删除)
- `SiteShell` 两种模式:落地页 `/` 背景清晰、无页脚、一屏高;其余页面为内容区,视频上叠 `backdrop-blur` 遮罩(淡入淡出)并显示页脚
- 前台组件:`backdrop.tsx`(视频背景 + 可选虚化遮罩,前后台共用;先显示渐变/首帧图,空闲后才加载视频(约 2.6MB,手机也播放),省流量模式和「减少动态效果」时不加载)、`site-shell.tsx`(顶栏、页脚;站长按钮 Admin → `/admin`)、`viewer.tsx`(布局查一次当前访客后传下来:`useAdmin()` 取站长状态,`useCanAccess(id)` 决定卡片上的锁,不要逐张查库)、`gallery.tsx`(排序 + 分类胶囊 + 16:10 等大卡片网格,排序和分类写在地址 `?sort=`、`?cat=`,规则在 `lib/gallery-sort.ts`,每次 24 张,滚到底部附近再加载下一批)、`template-detail.tsx`(标题 + `template-preview.tsx` 预览面板 + 提示词/源码/HTML 标签页;站长只有「设为精选」「在后台编辑」)、`ai-handoff.tsx`(交给 AI)
- 后台组件(`src/components/admin/`):`ui.tsx`(Panel、Segmented、StatusBadge、Thumb、`requestJson`、`clientMessages()` 按页面正在显示的语言取文案)、`direct-upload.ts`(`uploadDirect()` 浏览器直传,带进度)、`sidebar.tsx`、`stat-card.tsx`、`drop-zone.tsx`(支持 `directory` 选整个文件夹)、`source-picker.tsx`(5 种来源:文件夹用 fflate 在浏览器打成 zip、zip、HTML 文件、粘贴 HTML 实时预览、截图/录屏;另有「暂不提供」)、`upload-wizard.tsx`(3 步向导 + 批量导入:多个 zip/html 各生成一个草稿)、`templates-table.tsx`、`template-editor.tsx`。删除用两步内联确认,不用 `confirm()`
- 格式化工具放 `src/lib/format.ts`(无 "use client",服务端组件可用);`ui.tsx` 是客户端模块,服务端组件只能从它导入组件,不能调用普通函数
- 数据:`src/lib/types.ts` 的 `VaultItem`(`scope`、`category`、`prompt`、`source: {code, lang}`、`status: published | draft`;`kind` 只决定预览方式)。`listItems()` 返回 `ItemSummary`(不含提示词和源码全文),默认只返回已发布、最新发布的在前,后台传 `{ includeDrafts: true }`;只有 `getItem(id)` 才读提示词和源码。搜索走 `GET /api/search?q=`(`searchItems`),页面不再附带全部模板数据。匹配、排序、推荐分类是 `src/lib/search.ts` 的纯函数(只用相对导入,手机 App 之后也用;测试 `node --test src/lib/search.test.ts`):先按 `src/lib/search-words.ts` 的词表认出访客要的类型(行业、功能区、内页、免费样板),类型对的永远排在只是标题或简介碰巧写到这个词的前面;连写的中文、常见拼错也在这里处理。搜「行业 + 区块」(咖啡店价格表)时,只有这种区块、并且标题或标签写到同行业的词(或命中访客输入的词)才算两样都符合,排最前;一个都没有就先列这种区块、再列这个行业的整站,`SearchResult.nearMiss` 写明认出的两个分类和列了哪几组,界面的说明(`i18n.ts` 的 `search.nearMiss`)和回车都只看它,不要另外推断。某个词搜不到或排错时往词表里加,不改匹配代码,并在 `search.test.ts` 的 `LEADING` 表加一行。搜索框的状态在 `src/lib/search-state.ts`(搜索中 / 有结果 / 失败,结果和发出它的请求绑定),回车只打开当前输入的第一条结果,有 `nearMiss` 时不打开
- 发布状态只用 `src/lib/publish.ts` 的 `setStatus()` 改(在 `updateItem` / `updateItems` 锁行的 patch 里调):第一次发布时把时间写进 `meta.publishedAt` 并返回 true,只有这时发 Discord 和推送;下架再发布时间不变、不再通知。「最新」排序、「收录时间」、sitemap、结构化数据、App 的列表和详情接口一律用 `addedAt()` / `byNewest()`,不要直接读 `createdAt`(后台的「最近上传」除外)。旧数据没有 `publishedAt`:按 `createdAt` 算,正在发布的或有浏览数的草稿当作发布过。测试 `publish.test.ts`
- 复制按钮一律用 `components/copy.tsx` 的 `useCopy()` 或 `lib/clipboard.ts` 的 `copyText()`,失败时用 `CopyFailed` 说明并给手动复制或下载的办法;`clipboard.test.ts` 会拦住直接调用 `navigator.clipboard` 的代码
- 模板类型是注册表(`types.ts`):`SCOPES`(`site`、`section`、`inner`,也是后台的显示顺序)、`SCOPE_CATEGORIES`(`INDUSTRIES`、`SECTION_TYPES`、`INNER_TYPES`)、`SCOPE_PATH`;接口和上传脚本用 `parseScope()` 解析。不要再写 `scope === "section" ? … : …`,文案用 `Record<Scope, string>` 查表(漏键会报类型错)。分类不在表里时 `normalizeCategory` 回退到最后一项
- 交给 AI:`src/lib/handoff.ts` 组装构建包(Markdown),各目标的说明句和链接在 `TARGETS` 里;四个工具的显示名只写在 `src/lib/tool-names.ts`(`toolName()` 全名、`TOOLS[…].name` 短名、`toolList()` 连成一句),文案里不要手写工具名列表;Cursor 已更名为 Grok Build,内部键仍是 `cursor`。Claude、ChatGPT 的 `?q=` 不是官方参数,Grok Build 用官方的 `cursor.com/link/prompt?text=`(上限 8000 字符),DeepSeek 不支持预填;所以按钮总是**先复制、弹出确认层说明(已复制、要自己粘贴、要什么账号),用户点「打开」才开新窗口**;各工具的说明文案在 `i18n.ts` 的 `handoff.confirm`,新增目标时 `account` 漏写会报类型错。3D 模型要登录并解锁才能下载,AI 工具拿不到:构建包写明由用户自己下载再放进项目,确认层用 `modelNote()` 提醒;免费样板的模型不用登录,两处都不提醒
- 品牌与页脚:`src/lib/site-config.ts`(文案是 `{ zh, en }` 两份)
- 许可例外(只有已发布的才在 `/terms` 和 llms 列出;`31a668735cd9` 站长 2026-12-22 决定下架,条目保留,重新发布后限制和署名自动恢复):个别模板不适用通用许可(如 `31a668735cd9` 仅限个人学习使用,3D 模型是原作者形象)时,在 `site-config.ts` 的 `licenseExceptions` 加一条;详情页提示(`components/license-notice.tsx`)、`/terms#license-exceptions`、构建包 / 复制的提示词和源码、llms 输出都从它生成(文字在 `lib/license.ts`),`/files` 下载 ≤4MB 的 `source*.zip` 时用 `lib/zip-license.ts` 现场加入 LICENSE / NOTICE(R2 原文件不改)
- Discord 社区:邀请链接写在 `site-config.ts` 的 `discordInvite`,留空时入口全部隐藏;入口在页脚社交图标、电脑版顶栏(`site-shell.tsx`)、`/explore` 底部和「我的账号」(共用 `components/community-card.tsx`),图标 `components/discord-icon.tsx`。模板第一次发布时(新建直接发布、编辑页、批量发布)用 `after()` 调 `lib/discord.ts` 的 `announcePublished()` 往 `DISCORD_WEBHOOK_URL` 发通知,每个模板一次,失败不影响发布。搭建步骤见 `docs/discord-setup.md`
- IndexNow:模板发布、更新、下架、删除时在 `after()` 里调 `lib/indexnow.ts` 的 `notifyIndexNow()`(中英文两个网址),要不要发由 `pageChanged()` 判断,草稿和只改精选不发。只有 `VERCEL_ENV=production`、https 的 `SITE_URL`、`INDEXNOW_KEY` 三样齐全才发,失败只记日志;key 从 `/indexnow-key.txt` 公开。直接改生产库的脚本用 `notifyFromScript()`。新增会改变模板页的接口时也要调它,测试 `indexnow.test.ts`。一次提交全部网址是手动工作流 `indexnow-submit.yml`。说明见 `docs/deploy-vercel.md`「通知搜索引擎:IndexNow」
- iOS App 推送:同一个 `after()` 里还调 `lib/push.ts` 的 `notifyPublished()`,给 `push_tokens` 里的每台设备按语言发 Expo 推送(`data.id` 打开详情),回执 `DeviceNotRegistered` 的令牌删掉,失败只记日志。App 用 `POST/DELETE /api/push` 登记 / 注销令牌。`push.ts` 只用带 `.ts` 的相对导入,因为上传脚本 `--publish` 也直接调用它(推送照发,Discord 仍不发)。三种类型的模板都推送。生产库建表用手动工作流 `.github/workflows/db-init.yml`。说明见 `docs/deploy-vercel.md`「iOS App 推送」
- 中英双语(前台和后台,**默认英文,中文浏览器第一次来显示中文**):文案字典 `src/lib/i18n.ts`(`messages.zh/en`,`en` 的类型跟 `zh` 绑定,漏键会报错;后台文案都在 `admin` 键下);分类按中文存储,显示时用 `categoryLabel()` 翻译(下拉框的 `value` 仍是中文)。访客选过的语言存在 cookie `lang`;没选过就看浏览器语言(Accept-Language 里中文排在英文前面才算中文),再没有就是英文。判断只有 `request-locale.ts` 的 `pickLocale()` 一处,按浏览器语言判断的结果不写 cookie;服务端用 `src/lib/locale.ts` 的 `getLocale()/getMessages()`,客户端用 `components/locale.tsx` 的 `useT()`(前台和后台的 layout 都包了 `LocaleProvider`),`LanguageSwitch` 在顶栏和后台侧边栏各一个,由 `request-locale.ts` 的 `switchLocale()` 写 cookie、去掉地址里的 `?lang` 再 `router.refresh()`(只用 `router.replace()` 不会更新外层布局,顶栏会停在旧语言)。`ui.tsx` 的 `requestJson` 和 `direct-upload.ts` 不是组件,兜底错误文案用 `clientMessages()`(读 `<html lang>`,不要读 cookie:没选过语言时没有 cookie);服务端 API 的错误信息也按语言返回(`i18n.ts` 的 `errors` 块,接口里用 `locale.ts` 的 `apiError()` / `uploadError()`,返回 `{ error, code }`:`error` 是给人看的文字,`code` 是错误名,App 靠它认出是哪种错误,改名会影响已发布的 App;它们带 `private, no-store`,`store.ts` 抛 `StoreError(key, param)`)。模板的标题、简介、标签存两套:`title` / `description` / `tags` 是英文,`titleZh` / `descriptionZh` / `tagsZh` 是中文(可选),显示时一律用 `i18n.ts` 的 `itemText(item, locale)` 取,中文界面没填中文就退回英文;上传向导和编辑页两套输入框:**标题中英文都必填;简介、标签可以不填,但填了一种语言就必须把另一种也填上**(`types.ts` 的 `hasBilingualText()`,接口里也校验:新建、保存文字、发布都检查;只有「批量导入」可以先建草稿,发布前必须在编辑页补齐)。提示词、源码不翻译。新增文案时两种语言都要加
- 新模板邮件目前没有自动发送,也没有退订链接:勾选项只说「同意以后接收」,隐私说明只写在「我的账号」关闭(测试 `src/lib/consent-copy.test.ts`)。改同意文字要站长看过
- 详情页「从模板到顾客能打开的网址」(`i18n.ts` 的 `about.goLive*`)和 FAQ 对应一条写的是第三方工具(Claude、Netlify Drop)的步骤、额度和按钮名,2026-12-22 按官方文档核实(`goLiveHelp` 是 2026-12-23,出处见 changelog);改之前先重新查官方文档,查不到的不写。没解锁时教程最前面多一步 `goLiveUnlock`。有单页 HTML 的模板(`kind === "html"`)先教下载 HTML 只改内容(`goLiveDirect` + `goLivePublish`),再教让 AI 重做(`goLiveBuild`),并多两条 `goLiveHelpHtml`;其他模板只有 `goLiveBuild` + `goLivePublish`,不能出现下载 HTML 的步骤。教程对所有模板通用,不要写只对某个模板成立的话(如 Kumo 的 `CONTENT`),也不写图片、字体能不能商用的结论。两个下载按钮的文件名都用 `types.ts` 的 `htmlFilename()`。由 `clear-entry.test.ts` 检查
- 模板有没有预览只用 `types.ts` 的 `hasPreview()` 判断:预览面板的「没有预览」和「怎么用」里「看预览」那一步(`about.howPreview`)都用它。所有模板共用的文案不要提「预览」,没有预览的模板也会显示;只给有 HTML 的模板看的可以提。由 `clear-entry.test.ts` 检查
- 手机顶栏第二行四个标签(`i18n.ts` 的 `navShort`):320 宽起文字离边框至少 8px、不换行、字号不小于 12px。改文字、间距或字号后跑 `nav-fit.test.ts`,它用 Inter 字体文件的字宽算,不用开浏览器
- 免费样板的入口(Explore 顶部、解锁卡片、教程第一步)都先确认样板在发布,下架就不显示,不要直接用 `freeItemIds[0]` 拼链接。预览默认尺寸由服务端用 `lib/device.ts` 的 `isPhone()` 决定,手机访客先看手机版;不要在浏览器里挂载后再改,会闪。以上和卡片的锁由 `clear-entry.test.ts` 检查

## 访问统计

Vercel Analytics 只通过 `components/site-analytics.tsx` 挂载:它用 `lib/analytics-url.ts` 的 `withoutInvite()` 在发送前去掉网址里的 `ref`(邀请码),页面浏览和自定义事件都经过它。不要在别处直接用 `<Analytics />`(测试会拦)

## SEO / GEO

- 正式域名只由环境变量 `SITE_URL` 决定,`src/lib/site-url.ts` 的 `siteUrl()` 是唯一读它的地方(没填时 `VERCEL_PROJECT_PRODUCTION_URL` → localhost),代码里不要写死域名。`src/proxy.ts` 用同一文件的 `legacyRedirect()` 把旧域名 `design-vault-chi.vercel.app` 上的页面 308 到 `SITE_URL`;`/api/`、`/files/`、爬虫文件和预览部署不跳,旧版手机 App 靠这个继续能用。换域名步骤见 `docs/deploy-vercel.md`「换正式域名」,测试 `site-url.test.ts`
- 公共工具在 `src/lib/seo.ts`:`pageMeta()`(新页面一律用它给 title/description/canonical/hreflang/OG/Twitter,子页面的 openGraph、alternates 会整块覆盖根布局)、JSON-LD 生成函数;`components/json-ld.tsx` 输出 `<script type="application/ld+json">`
- 模板页的「设计特点」和「相关模板」由 `src/lib/template-traits.ts` 从公开的标题、简介、标签按词表认出来,新模板自动就有;认错或漏认时改词表并在 `template-traits.test.ts` 加一条。不要从提示词或源码里取:要解锁的内容不能进公开页面、JSON-LD、llms 和接口,由 `locked-content.test.ts` 检查,新增公开出口时在它的 `OUTPUTS` 加一条
- 语言:人打开带 `?lang=zh|en` 的地址时以地址为准,`src/proxy.ts` 同时写 `x-lang` 请求头(当次页面,`getLocale()` 先读它)和 cookie `lang`(之后的站内跳转、刷新、接口报错、验证码邮件);Next 的后台请求和浏览器预取不会改掉已有的选择。没有 `?lang` 时依次看 cookie、浏览器语言、英文;`x-lang` 只放地址里的 `?lang`(canonical 靠它判断),不要把按浏览器语言判断的结果写进去;手机 App 的接口请求自己带 `x-lang`,优先于系统的 Accept-Language。随语言变的响应都不能进公共缓存(动态页面和 `apiError()` 都是 `private, no-store`),可以公开缓存的 llms、sitemap、og.png 固定英文。规则和 cookie 属性只在 `src/lib/request-locale.ts` 定义,切换按钮也用它,测试 `request-locale.test.ts`;中文版的 canonical 是 `?lang=zh`,英文是默认版本
- `/robots.txt`(`app/robots.ts`)、`/sitemap.xml`(`app/sitemap.ts`)、`/llms.txt` 和 `/llms-full.txt`(`lib/llms.ts`)、默认分享图 `/og.png` 都从数据库现生成,新模板发布后自动出现
- 分类页:网址表在 `src/lib/category-slugs.ts`(上线后的 slug 不要改;新增分类漏写会报类型错),说明文字在 `src/lib/category-guide.ts`(只写适合谁、怎么选,不写模板名和数量;数量、共同标签由 `categoryFacts()` 现算)。不到 3 个模板的分类 noindex,也不进 sitemap 和 llms,够了自动放开(`isIndexed()`)。列表页的分类胶囊是指向分类页的真链接,普通点击仍在本页筛选。测试 `category-page.test.ts`
- 新增前台页面时:用 `pageMeta()`,列表页加 `collectionLd()`;FAQ 文案在 `i18n.ts` 的 `faq`,详情页概要在 `about`

## 存储

- 数据库(`src/lib/db.ts`,postgres.js,`db/schema.sql`):表 `items` 每个模板一行——`meta` jsonb(`ItemSummary` 去掉 views/hasPrompt/hasSource/excerpt)、`prompt`、`source`、`views`、`bytes`(该条目文件总字节数,后台「存储占用」求和)、`created_at`;表 `login_failures` 存验证码错误计数;`push_tokens`(Expo 推送令牌、`user_id`、`locale`、`ip`)给 iOS App 推送用;`users`(`email` 规范化后唯一、`email_display`、`invite_code`、`invited_by`、`unlocked_at`、`free_item_id`、`marketing_opt_in`、`signup_ip`、`password_hash`)、`login_codes`(验证码 HMAC 哈希,10 分钟,最多试 5 次)、`code_sends`(按 IP 限制发码次数)。列表查询不取提示词和源码全文(`hasPrompt/hasSource/excerpt` 在 SQL 里现算);`updateItem`/`updateItems` 用事务 + `for update`,只改目标行;浏览数 `update … views = views + 1`
- 对象存储(`src/lib/blob.ts`,S3 SDK 指向 R2):对象键 `items/<id>/<相对路径>`,桶私有。相对路径命名(每次上传都带时间戳,替换时不覆盖线上旧文件;迁移来的旧数据是不带时间戳的 `index.html`/`source.zip`/`site/`/`media.<ext>`,照样能用、替换时照样删):html → `index-<时间>.html`;zip → `source-<时间>.zip` + 解压到 `site-<时间>/`;媒体 → `media-<时间>.<ext>`;封面 → `cover-<时间>.<ext>`(每次换封面都换文件名,可长期缓存;旧数据是 `cover.<ext>`,`isOwnCover()` 两种都认);3D 模型 → `model-<时间>.<ext>`(`VaultItem.model` / `modelName`,格式见 `mime.ts` 的 `MODEL_EXTS`,zip 原样保存不解压;替换预览不影响它)。详情页预览栏有「3D 模型」下载按钮,卡片显示「3D」徽章,构建包里附模型地址
- 上传 = 浏览器直传(Vercel 函数单次请求上限 4.5MB):`components/admin/direct-upload.ts` 的 `uploadDirect()` → `POST /api/uploads` 用 `lib/upload-plan.ts` 的 `planUploads()` 算出路径并返回预签名 PUT 地址 → 浏览器 PUT 到 R2(zip 在浏览器里用 fflate 解压,逐个上传,并发 6)→ 把 `plan` 随 JSON 交给 `POST /api/items` / `PUT /api/items/[id]/files` → `store.ts` 的 `applyUploads()` 用 `checkPlan()` 重新校验、`HeadObject` 核对文件已传完、算出被替换的旧文件;路由写库成功后才调用 `removeStale()` 删除。上传用 `lib/upload-pool.ts` 的 `runPool()`:一个失败就中止其余的,等都停下再调 `/api/uploads/abort`;替换失败时 `discardUploads()` 只删这次新传、模板没在用的文件(`unusedUploads()`)。上限:合计 100MB,zip 解压 300MB,单个 HTML 4MB(HTML 一律经函数返回)。`upload-plan.ts`、`zip-entry.ts` 只用相对导入,浏览器和服务器共用
- 敏感文件(`.env*`、私钥、凭据、`.git/` 等)不能随模板上传:规则只写在 `src/lib/sensitive-files.ts`。选文件夹时不打包并列给站长看;zip(整站包和 zip 格式的 3D 模型)里有就整包拒绝并列出文件名,因为原 zip 会给解锁的人下载。`checkZip()`(`upload-plan.ts`)只读 zip 的中央目录,浏览器、`applyUploads()`(Range 读 R2)、`scripts/upload-template.mjs` 都调用它;不看文件内容,也不看包里再套的 zip
- 删除模板(单个和批量都走 `lib/purge-items.ts`):先转草稿 → 删文件 → 删记录。中途失败时记录还在,接口返回 `deleteIncomplete`(批量是 `failed` + `error`),再删一次即可
- 卡片有封面就显示封面图,没有才退回缩放 iframe(很重,一张卡就是一个完整网站)。封面用 `.claude/skills/site-to-template/scripts/make-cover.mjs <预览地址> <输出.webp>` 生成(第一次先在 `scripts/` 里 `npm install`)(固定 16:10):默认截首屏整屏 1440×900,导航 + 标题 + 主图一起出现,不单独裁照片(`--photo` 才只截一张图);卡片里的封面一律 `object-cover` 裁满 16:10
- `/files/<id>/…`:对象真的不存在才 404,存储出错返回 503、`no-store` 并记日志(`lib/storage-error.ts`);≤4MB 的文件由函数从 R2 流式返回,带 ETag(304)、Range;所有文件都带沙箱 CSP(防 SVG 内嵌脚本),HTML `no-cache`(还带 `X-Robots-Tag: noindex`),`cover-*` 缓存一年,`source*.zip`/`model*` 要解锁、只让浏览器缓存(`private`),其他 1 小时;>4MB 的非 HTML 文件 302 到 R2 签名下载地址(1 小时有效,302 本身也带 `access-control-allow-origin: *`)
- 本地 `storage/` 文件夹是迁移前的旧数据,网站已不再读写它

## 鉴权与安全

- 用户系统(设计见 `docs/specs/2026-10-26-invite-unlock-design.md`):登录页三种模式(`components/login-form.tsx`):**登录**用邮箱 + 密码(`POST /api/auth/login`,站长也走这里);**注册**填邮箱 + 密码后发验证码,`verifyCode` 校验通过才建号并保存密码(= 注册完成,邀请计数靠它;密码只给新账号保存,已有账号带了 `password` 也不改);**验证码登录**给忘记密码或还没设密码的人,登录后在「我的账号」设新密码(`PATCH /api/account { password }`)。密码用 scrypt 加盐哈希存在 `users.password_hash`(`lib/password.ts`;长度规则 8–128 在 `lib/password-rules.ts`,前后端共用),不存在的邮箱也算一遍哈希防探测。**站长只有一个**(`ADMIN_EMAIL`),密码是环境变量 `ADMIN_PASSWORD`,不能在账号页改;第一次登录时自动建站长账号;站长邮箱要验证码、填验证码和别的邮箱走同一条路(存记录、冷却、每小时上限、输错计次、上锁、发信失败都一样),只有两处不同:收到的是不带验证码的提醒信(`mail.ts` 的 `sendOwnerNotice()`),验证码填对也当填错。不要在前面给站长提前返回,回答会不一样,外人能认出站长邮箱(`signup-flow.test.ts` 的 `PROBES` 拿三种邮箱逐项比,新增步骤时在里面加一条)。密码比对也算一遍哈希,不让人从快慢认出来。`src/lib/auth.ts`:会话 cookie `dv_session = <userId>.<过期>.<HMAC>`(30 天),`currentUser()`(React `cache`,一次请求只查一次库)、`isAdmin()`(邮箱等于 `ADMIN_EMAIL`)、`checkAdminLogin()`、`canAccess(user, itemId)`(纯函数,在 `item-access.ts`,服务端放行和卡片的锁共用)、`normalizeEmail()`(Gmail 去点和 +后缀,其他域名去 +后缀);验证码或密码错误同 IP 5 次锁 15 分钟(`login_failures`)。`src/lib/users.ts`:`requestCode`(同邮箱 60 秒冷却、同 IP 每小时 10 封、屏蔽临时邮箱)、`verifyCode`(同 IP 24 小时最多注册 3 个;新账号带有效邀请码 → 邀请人 `unlocked_at`)、`spendFreeUnlock`(原子更新,只能一次;同一个模板重复请求算成功)、后台统计。发信 `src/lib/mail.ts`(Gmail SMTP,开发环境没配就打印到日志)
- 草稿的文件只有站长能看(`src/lib/draft-files.ts` 的 `fileAccess()`,`/files` 每个请求先用 `itemStatus()` 只查状态,不要换成会读全文的 `getItem`):其他人(含已解锁用户)得到和不存在的模板一样的 404,查询失败返回 503 不放行,草稿的响应一律 `private, no-store`。沙箱 iframe 里的页面请求素材时不带 cookie,所以后台编辑页用 `auth.ts` 的 `draftFilesBase()` 给草稿预览加签名路径前缀 `/files/<id>/~<过期>.<签名>/…`(1–2 小时、只对这个模板、不能下载源码包和模型);它只能在 `src/app/(admin)` 里生成,前台详情页看草稿只显示封面和去后台的链接。`src/lib/draft-visibility.test.ts` 检查所有公开入口,新增公开接口或列表时在里面加一条
- 邀请与解锁:浏览公开;提示词、源码、HTML 标签页、交给 AI、下载要解锁(站长 / 邀请成功全部解锁 / 免费次数用在这个模板)。`/t/[id]` 服务端判断,没权限时去掉 `prompt`、`source` 再传给前端并显示 `unlock-card.tsx`;`/files` 对 `source*.zip`、`model*` 检查权限(403),缓存 `private`。邀请链接 `/?ref=<8 位码>`,`SiteShell` 写 cookie `dv_ref`(30 天),注册时也能手填。已知限制:单页 HTML 模板的预览文件本身公开。免费次数用在的模板被下架或删除后,次数仍算用掉,账号页和解锁卡片都如实说「已下架」、不给链接;文案不要承诺单个模板「永久有效」。页面说法和实际是否一致由 `src/lib/honest-copy.test.ts` 检查
- 用户相关 API:`POST /api/auth/code`、`POST /api/auth/login`(`{ email, password, client? }`)、`POST /api/auth/verify`(`{ email, code, invite?, marketing?, password?, client? }`;两个登录接口在 `client: "app"` 时响应里多给 `{ token, expiresAt }`,iOS App 之后用 `Authorization: Bearer` 带上,令牌格式和 cookie `dv_session` 相同,`currentUser()` 先认 Bearer 再认 cookie,见 `lib/session-token.ts`)、`GET /api/items`(公开列表,只有 iOS App 用;默认不含内页,新版 App 带 `?scopes=inner` 才返回,旧版看不到)、`GET /api/items/[id]`(公开详情,草稿对非站长 404,没解锁时去掉提示词和源码并带 `locked: true`,`cache-control: private, no-store`)、`POST /api/auth/logout`、`POST /api/unlock`(`{ itemId }`)、`GET /api/account`(当前账号,iOS App「我的」页用:`{ email, inviteCode, invited, unlockedAll, freeItemId, marketing, hasPassword, isAdmin, createdAt }`,未登录 401,`private, no-store`)、`PATCH /api/account`(`{ marketing }` 或 `{ password }`)、`DELETE /api/account`(删除自己的账号:删 users 行和该邮箱的验证码,被邀请人的 `invited_by` 由外键置空;站长账号返回 403;成功后清 cookie。账号页底部有两步内联确认的删除按钮,iOS App 也用它,App Store 要求应用内能删号)、`GET /api/admin/users-csv`(仅站长)
- 需站长的 API:`POST /api/uploads`(申请直传地址)、`POST /api/uploads/abort`(`{ itemId, files? }`,直传失败时清理已传文件;模板已存在时只删 `files` 里没在用的)、`POST /api/items`(JSON,支持 `status`、`htmlCode` 粘贴的 HTML、直传后的 `itemId` + `plan`)、`PATCH/DELETE /api/items/[id]`(PATCH 可改 `status`)、`PUT /api/items/[id]/files`(JSON:`plan` 替换预览文件 / 封面 / 3D 模型,`htmlCode`,`clearCover: true` 移除封面,`clearModel: true` 移除模型)、`POST /api/items/bulk`(`{ ids, action: delete | publish | draft | feature | unfeature }`);浏览计数走公开的 `POST /api/items/[id]/view`
- `/files/<id>/<path>` 托管上传文件,HTML 带 `CSP: sandbox`,iframe 也加了 sandbox:上传的页面拿不到站长 cookie
- 改到登录页(`login-form.tsx`、`login/page.tsx`)的 PR 由 `.github/workflows/login-shots.yml` 自动检查并截图(`scripts/login-shots.mjs`,12 张存成附件):用真的页面、假的登录接口,看建账号那句看得见、粘贴邀请链接后是 8 位码、没有左右滚动
- 注册时能提前知道的问题在发码前就说(测试 `src/lib/signup-flow.test.ts`,跑真的接口和登录页):网页走「注册」时 `POST /api/auth/code` 带 `mode: "signup"`(可选字段 `invite`、`haveCode`;iOS App 只传 `email`,行为不变),先查名额和手填的邀请码。这些检查**不能看邮箱**,对新邮箱、已注册邮箱、站长邮箱回答必须一样。返回修改后邮箱没变、验证码没过期(`lib/login-code.ts` 的 `canReuseCode()`)就带 `haveCode: true`,只检查、不重发。邀请码能不能用只通过 `users.ts` 的 `checkInvite()` 对外回答:同 IP 查错 5 次后 15 分钟内答 `unknown`(记在 `login_failures`,键是 `invite:<ip>`),`unknown` 只是不透露,不拦注册。登录页也用它,邀请人已删号时不显示「已通过朋友的邀请链接打开」,并露出手填框。已注册的邮箱走「注册」:验证码通过后照常登录,原密码不变,原来没设过密码的也不自动设上;登录页如实告知(响应里的 `isNew: false`)并链接到「我的账号」,邀请码和邮件选择不生效。忘记密码的人用验证码登录后在「我的账号」设新密码,不需要旧密码。`verifyCode` 先查验证码、再查邀请码:验证码不对只报验证码错误并计次,不透露邀请码对不对;验证码对、邀请码错时报邀请码错误,不作废验证码、不计验证码错误,只记进 `checkInvite()` 的同一个 IP 限制。到了限制后不再报邀请码错误,注册照常完成:邀请码是对的仍给邀请人解锁,错的当没填。检查都通过后才作废验证码

## 主题

全屏固定视频背景 + `.liquid-glass` 玻璃描边(`globals.css`),内容面板加 `.glass-dark` 变体提高可读性;字体为自托管的 Inter(`@fontsource-variable/inter`)。注意 `.liquid-glass` 不在 Tailwind 层里且自带 `position: relative`,会覆盖同元素上的 `fixed`/`sticky`/`absolute` 和 `bg-*`,需要这些时把 liquid-glass 放到内层元素。

## 上传规则

- **每次上传模板(包括用 API / 浏览器脚本代传),标题必须有中英文两个版本;简介、标签可以不填,填了就中英文都要填**(Claude 代传时简介和标签也照样两种语言都写):英文填 `title` / `description` / `tags`,中文填 `titleZh` / `descriptionZh` / `tagsZh`。中文按中文习惯写、用全角标点,不逐词直译;品牌名、人名保持英文。`template-inbox/<目录>/meta.json` 里也写这六个字段
- 中文界面打开模板预览时,`types.ts` 的 `previewPageUrl()` 给模板页面地址带 `?lang=zh`(沙箱里读不到本站 cookie,只能靠地址传);下载的文件默认英文,由文件里的 `defaultLang` 决定
- 新模板的文字放在一份 `const CONTENT` 里,中英文挨着(`content-runtime.js`,规则见 site-to-template 的 SKILL.md「双语」);每个链接要有去处,手机菜单要能打开。质量关卡第 13–15 项检查这些(`scripts/gate/usability-checks.mjs`):整站空链接、菜单没反应不通过,拿英文原文当中文键只提醒;没认出菜单按钮写「没跑」(SKIP),不算过,整站模板手机上藏了导航的另加醒目提醒,认法和判断在 `gate/menu.mjs`
- 上架前的完成度检查是质量关卡第 16–21 项(`scripts/gate/finish-checks.mjs`,规则和理由见 `references/gate.md`):标题被切、正文贴边、占位句不通过;按钮压字、两段字叠在一起(第 18 项的 `text-overlap`,看不看得见由 `gate/both-seen.mjs` 比截图)、短标签断行、页面总大小只提醒,级别只在 `gate/limits.mjs` 的 `LEVELS` 改。第 22 项(`gate/copied-css.mjs`)查 `App.tsx` 里给用户复制的样式:注释没关上、找不到样式、夹着普通文字都不通过。还没修的旧模板夹着普通文字先放行,名单在 `gate/copied-css-known.mjs`,只能变短,修好一个就删一个。批量跑用 `scripts/quality-scan.mjs`,可断点续跑。后台手动上传不经过关卡
- 改到 `template-inbox/` 的 PR 由 `.github/workflows/template-checks.yml` 自动查第 16–22 项,并把改前改后的整页截图存成附件;另跑第 7、14 项和 768 宽真点击菜单,结果写在运行页面的摘要里,暂时不变红(`scripts/pr-templates-{plan,check,shots,moves,use,use-run}.mjs`,说明见 `references/gate.md`「在哪里跑」);判断是否不通过和线上扫描共用 `live-scan-report.mjs` 的 `PROBLEMS`。改到 `mobile/` 的 PR 由 `mobile-checks.yml` 查,App 新导入一个 `src/lib` 文件时要加进它的 `paths`。都由 `scripts/pr-checks.test.mjs` 检查
- 仓库里没有源文件的线上模板用 Actions →「Scan live templates」检查(`scripts/live-scan-{fetch,check,report}.mjs`,步骤、分钟数和安全边界见 `docs/scan-live-templates.md`)。打开页面的 job 不能加 `environment`、`secrets` 或任何权限;`finish-checks.mjs` 新增问题类型时,在 `live-scan-report.mjs` 的 `PROBLEMS` 也加一条,否则结果里不会出现。由 `live-scan.test.mjs` 检查
- 免费样板 Kumo(`eb0afc7c2317`)的源文件在 `template-inbox/machi-coffee.framer.website-20261121/`:`App.tsx`、`preview.html`、`prompt.md` 三份里的 `CONTENT` 必须逐字相同,`scripts/kumo-template.test.mjs` 检查。改完在后台编辑页替换,编号不能变;不能重新走上传工作流,那会建出新编号的模板
- 暂时没有自动翻译:两种语言都由上传的人(或 Claude)写好再提交
- 代传到线上:提交 `template-inbox/<目录>` 后运行 GitHub Actions 的「Upload template」工作流(`gh workflow run upload-template.yml -f dir=<目录> -f track=<live 或 prompt>`,两项都必填;用户说直接发布时加 `-f publish=true`,建成已发布,但绕过网站发布接口,**不发 Discord 通知**,iOS App 推送照发),它跑 `scripts/upload-template.mjs` 建草稿(有 `preview.zip` 时按整站 zip 上传:存成 `source-<t>.zip` 供下载、解压到 `site-<t>/` 做预览,等同后台选 zip),密钥在 Environment `Vercel Production` 的 secrets 里(见 `docs/deploy-vercel.md`);本机没有生产库和正式桶的密钥,不要索要

## 设计提示词

规范见 `docs/design-prompt-spec.md`。用户粘贴 motionsites 风格的设计提示词时,把它当作**主题来源**:CSS、素材地址、文案、动画参数原样采用,结构适配到现有组件,不新建项目,不破坏现有功能。用户要求「写提示词 / 反推提示词」时,按该规范的标准结构和检查清单输出:2026-11-29 起统一用复刻提示词格式(参照 motionsites:英文 Markdown 分节,开场 → Scene and scale → Global styles → 每个区块一节 → Interaction → Load → Responsive → Reduced motion → Design constraints → Acceptance check,每个元素写满数值),目标是只凭文字复刻出和原作一样的页面;旧的编号段落格式不再新写。

批量找站用 `/site-scout`(`.claude/skills/site-scout/`):按仓库缺口去画廊找候选、初筛,再逐个起子代理跑 site-to-template,台账在 `template-inbox/_scout/ledger.json`;一批 3 个,不达标不停、最后汇总给用户定。「补功能区」走它的功能区模式:`scout.mjs --section` 从 navbar.gallery / footer.design / saaslandingpage 分类页找,`screen.mjs --sections` 逐块截图打分,每块一个功能区模板;导航栏模板的预览是舞台式(整页铺 Hero 底色、导航居中、下接填充区看吸顶)。

从网址抽模板用 `/site-to-template`(随仓库提交在 `.claude/skills/site-to-template/`,上游是 `kk-fenglai/site-to-template`,更新后把文件拷过来同步;skill 文档里的 `C:/Users/davin/...` 是作者本机路径,在别的环境按仓库路径理解):Playwright 采集视觉语言 → 按规范写提示词 → 重建原创 `App.tsx` + `preview.html`,产物放 `front_end/template-inbox/<domain>-<日期>/`,过质量关卡后用「Upload template」工作流上传(见「上传规则」)。只借视觉语言,不复制对方代码、文案、素材。

做模板前先跑 `scripts/check-latest.mjs`(SKILL.md 第一步):站长个人目录里的这个 skill 是链接,指向主目录 `~/workspaces/design-vault`,主目录没更新就会读到旧规则。固定做法:每次合并进 main 后,合并的 bot 通知 Design Vault 主会话,由它在主目录执行 `git fetch origin` 和 `git merge --ff-only origin/main`;不能快进就停下说明,不用 reset;`.claude/skills/site-to-template/scripts/package-lock.json` 变了就在那个目录重跑 `npm ci`。

## 进行中的工作

**功能区第 9 批(2026-11-05 暂停,用户要求全部跑完再汇总,不中途问):**
- 缺口:数据展示 0、表单/登录 0、功能介绍 1、用户评价 1、FAQ 1。找了两轮只有 2 块 ≥ 90,本批记「达标候选不足」,不降线
- 选中的两块写在 `template-inbox/_scout/queue.json` 最前两条的 `pick` 里:
  1. sketch.com · #7(连同 #10)功能介绍 · 便当格功能卡 + 仿制 UI 小部件(开关、天气卡、连续天数柱状图、协作光标)· 90 → `template-inbox/sketch.com-features-20261105/`。子代理暂停前已启动,可能没做完
  2. glyphsapp.com · #2 用户评价 · 荧光绿引语卡压在黑白人像条上 + 箭头轮播 · 90 → `template-inbox/glyphsapp.com-testimonials-20261105/`,还没开始
- 继续时:先查 sketch 目录 7 个文件(prompt.md、App.tsx、preview.html、cover.webp、design-map.json、meta.json、README.md)和 README 验收记录是否齐全,半截就整个删掉重跑;子代理 brief 用 site-scout `references/brief.md` 的「功能区 brief」,品牌名避开库里已有的。两块各记台账(batch 9、`scope: "section"`)、核对域名泄漏、commit,最后 push,给用户汇总表并写 changelog
- 做完后删掉这一节
