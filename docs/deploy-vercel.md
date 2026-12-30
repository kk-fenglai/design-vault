# 部署到 Vercel + Neon + Cloudflare R2

当前的线上方案(2026-10-25 起)。设计见 `docs/specs/2026-10-25-vercel-neon-r2-design.md`。

| 部分 | 服务 | 说明 |
|---|---|---|
| 网站 | Vercel(Hobby 免费版,项目 `design-vault`) | 正式地址由环境变量 `SITE_URL` 决定,没填时是 https://design-vault-chi.vercel.app(换域名见「换正式域名」) |
| 数据库 | Neon Postgres(项目 `design-vault`,us-east-1) | 分支 `main` = 正式,`dev` = 开发/预览 |
| 文件 | Cloudflare R2 | 桶 `design-vault` = 正式,`design-vault-dev` = 开发/预览;都是私有桶 |

免费版限制:Vercel 函数单次请求/响应最多 4.5MB(所以上传走浏览器直传,大文件走签名地址跳转);Neon 闲置会休眠,首次访问慢约 1 秒;R2 免费 10GB、无流量费。

## 费用:必须保持免费

- Vercel Hobby、Neon Free 到额度会暂停,不会扣费;Cloudflare 绑了卡,R2 超出免费额度(每月 10GB 存储、100 万次 A 类操作、1000 万次 B 类操作,流量免费)会真的扣费
- Cloudflare 控制台 → Alerts → Platform Notifications 里有 4 个邮件提醒(发到 Cloudflare 账号的邮箱):账单预算 $1;R2 存储超过 7GB;A 类操作超过 70 万;B 类操作超过 700 万(都是免费额度的 70%)。提醒只通知、不会自动停服务
- 任何可能花钱的操作(升级套餐、付费功能)先问站长

## 环境变量

| 变量 | 说明 |
|---|---|
| `SITE_URL` | 站点正式地址,如 `https://designvault.zolzy.dev`,只填 Production。canonical、hreflang、分享图、JSON-LD、sitemap、robots、llms、Discord 通知里的网址都从它来。没填时用 Vercel 提供的生产域名 |
| `DATABASE_URL` | Neon 连接串(用 pooled 地址,带 `sslmode=require`) |
| `S3_ENDPOINT` | `https://<Cloudflare 账号 ID>.r2.cloudflarestorage.com`;换 AWS S3 时留空 |
| `S3_REGION` | R2 填 `auto` |
| `S3_BUCKET` | 桶名 |
| `S3_ACCESS_KEY_ID` / `S3_SECRET_ACCESS_KEY` | R2 账号 API 令牌(Object Read & Write,只授权上面两个桶) |
| `SESSION_SECRET` | 会话 cookie 和验证码哈希的签名密钥 |
| `ADMIN_EMAIL` / `ADMIN_PASSWORD` | 唯一的站长账号:邮箱 + 密码,在登录页底部「站长登录」使用;站长邮箱不能用验证码登录。密码由站长自己在 Vercel 里设置 |
| `SMTP_USER` / `SMTP_PASS` | 发验证码的 Gmail 地址和它的「应用专用密码」(https://myaccount.google.com/apppasswords,需先开两步验证);正式环境必填,否则普通用户收不到验证码 |
| `DISCORD_WEBHOOK_URL` | 可选,Discord `#new-templates` 频道的 Webhook 地址;模板发布时自动发通知,不配就不发(见 `docs/discord-setup.md`)。这个地址等于密码 |
| `INDEXNOW_KEY` | 可选,只填 Production。模板变化时通知 Bing 等搜索引擎,不填就不通知(见「通知搜索引擎:IndexNow」)。协议规定它是公开的,不是密码 |
| `MAIL_FROM` | 可选,发件人显示,默认 `Design Vault <SMTP_USER>`;`SMTP_HOST` / `SMTP_PORT` 可选,默认 Gmail 的 `smtp.gmail.com:465` |

- 本地开发没配 `SMTP_*` 时,验证码打印在开发服务器的日志里(`[mail] 验证码 …`)
- Gmail 每天大约能发 500 封;以后有了自己的域名可以换 Resend,只改 `src/lib/mail.ts`

- 本地开发:`.env.local`(连 `dev` 分支 + 开发桶)
- 正式环境的值留底在 `.env.production.local`(不提交、不上传);Vercel 上 Production 用正式库和正式桶,Preview 用 `dev` 分支和开发桶
- 改变量:`vercel env add <名字> production --force`,改完要重新部署才生效(这时可以用 Redeploy,见「日常发布」)

## 换正式域名

域名只写在 `SITE_URL` 一处,代码里读它的是 `src/lib/site-url.ts`。下面以 `designvault.zolzy.dev` 为例,想用别的名字就把每一步里的都换掉。

**按顺序做。** 新域名还打不开就填 `SITE_URL` 并部署,访客会被带到打不开的网址。

1. Vercel → 项目 `design-vault` → Settings → Domains → Add,填 `designvault.zolzy.dev`,连到 Production。**不要**让 Vercel 把 `design-vault-chi.vercel.app` 跳转到新域名:那会连 `/api/` 一起跳,手机 App 带登录信息的请求换了域名可能会丢掉登录。跳转由代码做。
2. Cloudflare → `zolzy.dev` → DNS → Add record:Type 填 `CNAME`,Name 填 `designvault`,Target 填 Vercel 在上一步显示的那个值(形如 `xxxxxxxxxxxxxxxx.vercel-dns-017.com`,[每个项目不同](https://vercel.com/docs/domains/working-with-domains/add-a-domain)),Proxy status 选 **DNS only**(灰色云),TTL 选 Auto。
3. 等 Vercel 的 Domains 页显示 Valid Configuration,再打开 `https://designvault.zolzy.dev` 确认能看到网站。
4. Vercel → Settings → Environment Variables:名字 `SITE_URL`,值 `https://designvault.zolzy.dev`,环境只勾 Production。
5. 在 **Deployments** 里标着 **Current** 的那一条上点 **Redeploy**(代码不变,只是换变量)。变量只对之后的部署生效。
6. 核对:`curl -sI https://design-vault-chi.vercel.app/explore` 应该是 308,`location` 是新域名;`curl -s https://designvault.zolzy.dev/robots.txt` 最后一行是新域名的 sitemap。
7. 在 Google Search Console 和 Bing Webmaster Tools 里加上新域名,提交 `https://designvault.zolzy.dev/sitemap.xml`。

部署之后:

- 从旧域名打开页面会 308 跳到新域名的同一路径,`?lang=`、`?ref=` 都保留。`/api/`、`/files/`、robots、sitemap、llms 和图片不跳,预览部署也不跳。所以旧版手机 App 和上传流程照常能用。旧域名不要从 Vercel 里删掉。
- 登录记录在 cookie 里,cookie 不跨域名,所以所有人(包括站长)要在新域名重新登录一次。账号、解锁和邀请关系不变。
- 没有第三方登录,也没有别人回调本站的 Webhook,第三方后台没有回调地址要改。Discord Webhook 和 Expo 推送是本站往外发,地址不变。R2 的 CORS 允许任意来源,也不用改。
- 又要改名时重做上面几步。浏览器只把跳转记 1 小时。新名字生效后,上一个 `zolzy.dev` 子域名不会自动跳转,可以在 Vercel 的 Domains 里设成 308 跳到新名字。

## 用 GitHub Actions 上传模板

`.github/workflows/upload-template.yml` 手动触发,输入 `template-inbox/` 下的目录名和 `track`(`live` 或 `prompt`),先跑质量关卡(见 `.claude/skills/site-to-template/references/gate.md`「上传」),通过后运行 `scripts/upload-template.mjs`:把 `preview.html`(或 `preview.zip`)和封面传进 R2,在数据库建一条草稿(和 `/admin/upload` 存草稿的结果一样)。有 `preview.zip` 时按整站 zip 处理:原包存成 `source-<t>.zip`(详情页「下载」),解压到 `site-<t>/` 做预览。默认只建草稿;勾选 `publish` 输入则直接建成已发布,但这条路绕过网站的发布接口,不会发 Discord 新模板通知(Discord 的 Webhook 地址只在 Vercel 上,Actions 里没有);iOS App 的新模板推送照发:脚本直接调用 `src/lib/push.ts` 的 `notifyPublished()`,用同一个 `DATABASE_URL` 读 `push_tokens`,不需要新的密钥。`--dry-run` 的输出写明会不会推送。id 由目录名算出,重复运行会跳过。

密钥放在 GitHub 仓库 Settings → Environments → `Vercel Production` 的 Environment secrets 里,由站长填写(本机不保存),工作流用 `environment: Vercel Production` 读取:`DATABASE_URL`、`S3_ENDPOINT`、`S3_REGION`、`S3_BUCKET`、`S3_ACCESS_KEY_ID`、`S3_SECRET_ACCESS_KEY`。

本地对开发库试跑:`node --env-file=.env.local scripts/upload-template.mjs template-inbox/<目录>`;加 `--dry-run` 只检查文件和 meta.json,不连库。

## 用 GitHub Actions 给生产库建表

`.github/workflows/db-init.yml` 手动触发,要填检查过、主人同意过的完整提交号(`commit`),和拉下来的代码不是同一个提交就失败、什么都不改。它在 Environment `Vercel Production` 里用 secret `DATABASE_URL` 运行 `scripts/db-init.mjs`,把 `db/schema.sql` 应用到生产库。只建缺少的表、列和索引,可重复执行。改了 `db/schema.sql` 的,在上线之前跑一次,跑之前先再问主人一次,顺序和原因见「数据库什么时候生效」。例如 iOS App 推送用的 `push_tokens`:没建表之前网站照常发布,只是不推送(日志里记一次「push_tokens 表不存在」),`POST /api/push` 会报 500。

## iOS App 推送

模板第一次发布时(新建直接发布、编辑页、批量发布、上传脚本 `--publish`;下架再发布不再推),`src/lib/push.ts` 的 `notifyPublished()` 在响应之后(`after()`)按每台设备的语言发「New template · 标题」/「新模板 · 中文标题」,点开进入模板详情。走 Expo 的推送服务(`https://exp.host/--/api/v2/push/send`,每次 100 条),失败只记日志。Expo 回执里是 `DeviceNotRegistered` 的令牌(App 已删除或关了通知)当场从 `push_tokens` 删掉;没有读 15 分钟后的推送回执(`getReceipts`),那需要定时任务。

- 不需要新的环境变量。`EXPO_PUSH_URL` 只给本地测试用(指向记录请求的假服务器),线上不要设置。
- 以后在 expo.dev 打开 Enhanced Security for Push Notifications 时,要给请求加 `Authorization: Bearer <EXPO_ACCESS_TOKEN>`,现在没有开。
- App 登记令牌:`POST /api/push { token, locale }`(公开,同一 IP 每小时最多 20 个新令牌,已登记的令牌重复提交不算;带登录令牌时记下 `user_id`),关闭通知:`DELETE /api/push { token }`。

## 通知搜索引擎:IndexNow

模板发布、内容更新、下架、删除后,`src/lib/indexnow.ts` 在响应之后把这个模板的中英文两个网址发给 IndexNow,由它转给 Bing 等参加的搜索引擎(Google 不参加)。草稿的改动、只改精选都不通知。只有 `VERCEL_ENV` 是 production、`SITE_URL` 是 https 网址并且填了 `INDEXNOW_KEY` 才发;失败只记日志,不影响发布。返回 200 只表示收到了,不保证收录。

**开通(站长做一次):**

1. 在电脑终端运行 `openssl rand -hex 16`,得到一串 32 位字符。
2. Vercel → 项目 → Settings → Environment Variables:名字 `INDEXNOW_KEY`,值填刚才那一串,环境只勾 Production。
3. 重新部署。
4. 打开 `<正式域名>/indexnow-key.txt`,能看到那一串就好了。搜索引擎靠它确认通知是本站发的。
5. GitHub 仓库 → Settings → Secrets and variables → Actions → Variables:新建 `SITE_URL`,值和 Vercel 上的一样。「Upload template」直接发布和「Unpublish template」不经过网站,靠它通知;不填时这两种情况不通知,别的不受影响。

**一次提交全部现有网址:** Actions →「IndexNow submit all」→ 分支选 `main` → 先不勾 `send` 运行,看列出的网址数对不对,再勾上 `send` 运行。网址取自线上的 sitemap,含中文版。平时不用跑:IndexNow 不建议反复提交没变的网址。返回 403 是 key 文件读不到,422 是网址和域名对不上,429 是太频繁,过一会儿再试。

## 从零搭一遍

1. 登录:`vercel login`、`npx neonctl auth`、`npx wrangler login`
2. Neon:`npx neonctl projects create --name design-vault --region-id aws-us-east-1`,再 `npx neonctl branches create --name dev`;取连接串:`npx neonctl connection-string <分支> --pooled`
3. R2:`npx wrangler r2 bucket create design-vault`(和 `design-vault-dev`);CORS(两个桶都设):
   ```json
   { "rules": [ { "allowed": { "origins": ["*"], "methods": ["GET", "PUT", "HEAD"], "headers": ["content-type", "range"] },
                  "exposeHeaders": ["etag", "content-length", "content-range"], "maxAgeSeconds": 3600 } ] }
   ```
   `npx wrangler r2 bucket cors set <桶> --file cors.json`。允许任意来源是因为沙箱预览页的来源是 `null`;写入靠预签名地址鉴权,桶本身私有
4. R2 访问密钥:Cloudflare 控制台 → R2 → Manage API Tokens → Create Account API token(Object Read & Write,指定两个桶)
5. 建表:`node --env-file=<env 文件> scripts/db-init.mjs`(可重复执行)
6. 把本地 `storage/` 搬上去:`node --env-file=<env 文件> scripts/migrate-to-cloud.mjs`(可重复执行,同 id 覆盖)
7. Vercel:`vercel link --project design-vault`,按上表 `vercel env add`,然后部署

## 日常发布:合并只进 main,上线靠 production 分支

主人说「合并」,代码只进 `main`,什么都不上线,也不自动跑检查。主人说「正式上线」,在 `main` 上检查一次,绿了才把 `production` 分支快进过去,由 Vercel 自动部署。

开关是仓库根目录的 `vercel.json`:`production` 会自动部署,`**` 让其他分支都不部署。Vercel 的规则是[没写到的分支默认会部署,匹配多条时有一条是 true 就部署](https://vercel.com/docs/project-configuration/git-configuration)。`*` 不跨 `/`,管不到 `feat/x` 这样的分支名,所以要写 `**`。`scripts/vercel-config.test.mjs` 检查这些。

**新的上线办法还没有启用。先看下一节,确认就绪了再按「上线」做。**

### 过渡期:怎么看出已经就绪

两样都对才算就绪:

1. GitHub 上有 `production` 分支:`git ls-remote origin refs/heads/production` 有输出。
2. Vercel → 项目 `design-vault` → **Settings** → **Environments** → **Production** → **Branch Tracking** 里写的是 `production`。看不到后台就问主人。

**就绪之前**,照旧由主人手动部署 `main`。Cloud-CEO 正在做下一节的一次性设置时先不要部署,等它说做完:

1. 在 `main` 最新提交上手动跑一次「Unit tests」,绿了才继续(做法见「上线」第 2、3 步)。合并后不再自动跑,`main` 旁边没有勾是正常的。
2. 改了 `db/schema.sql` 的,部署之前先跑「DB init」,填第 1 步检查过的那个提交号,见「数据库什么时候生效」。
3. 打开 https://vercel.com/dashboard ,点项目 `design-vault`,点左侧的 **Deployments**,再点 **Create Deployment**。
4. 填刚才检查过的完整提交号。弹出分支选择时选 `main`,选别的分支会用预览的数据库和文件桶。
5. 再点 **Create Deployment**,等状态变成 **Ready**,按「确认上线的是哪个提交」核对。

步骤来自[官方文档](https://vercel.com/docs/git#creating-a-deployment-from-a-git-reference)。关掉自动部署后这个按钮仍然能用:2024 年有人遇到它被挡住,Vercel 员工[回复已修好](https://github.com/vercel/community/discussions/5888#discussioncomment-8617607)。官方文档没有直接写这一点,我们也还没在本项目上试过。

**就绪之后,不要再手动部署 `main` 来上线。** 那时 `main` 不是正式分支,[正式分支以外的分支都算预览](https://vercel.com/docs/git#preview-branches),部署出来的是预览,用 dev 库和开发桶,正式站不会变。

### 一次性设置(Cloud-CEO 做,只做一次)

等带着这份 `vercel.json` 的 PR 合并进 `main` 后再做。开始设置之前,主人照过渡期的办法手动部署过几次 `main` 都没关系。

开始前先告诉主人和两个 bot:从第 1 步到第 5 步之间不要上线,也不要手动部署 `main`。中间要是部署了,线上提交就变了,从第 1 步重来;`production` 已经建好的,第 3 步的命令会把它快进过去。

1. 在 Vercel 的 **Deployments** 里找标着 **Current** 的那一条,记下它的完整提交号,下面叫「线上提交」。
2. 核对线上提交:

   ```bash
   git fetch origin
   git merge-base --is-ancestor <线上提交> origin/main && echo 在 main 上
   git show <线上提交>:vercel.json
   ```

   要在 `main` 上,而且 `deploymentEnabled` 是下面两种之一。别的情况都停下来告诉主人。

   - **旧的**:`false`。线上还是这份文件合并之前的代码。
   - **新的**:`{ "**": false, "production": true }`。主人在过渡期手动部署过带新文件的 `main`。

3. 从线上提交建分支,不要从 `main` 最新提交建:

   ```bash
   git push origin <线上提交>:refs/heads/production
   git ls-remote origin refs/heads/production      # 应该就是线上提交
   ```

   这样 `production` 一开始就等于线上的版本,第一次上线的清单不会漏。

   推完看一眼 **Deployments**。下面是照文档推断的,没有试过:

   - 旧的 `vercel.json` 关着全部自动部署,应该不会多出部署。
   - 新的 `vercel.json` 让 `production` 自动部署,可能多出一条。这时正式分支还是 `main`,所以它应该是 **Preview**。

   不管是哪种,标着 **Current** 的还是原来那一条,就继续。多出来的那条要是 **Production**,看它的提交号:就是线上提交的话,代码和线上一样,没有问题,等它 **Ready** 再继续;不是的话,停下来告诉主人。
4. Vercel → **Settings** → **Environments** → **Production** → **Branch Tracking**:把 `main` 改成 `production`,点 **Save**([官方说明](https://vercel.com/docs/git#customizing-the-production-branch))。同一处的 **Auto-assign Custom Production Domains** 要开着,关着的话新部署不会自动对外。
5. 刷新设置页,确认写的是 `production`。再看 **Deployments**,标着 **Current** 的那一条,提交号还是线上提交。改这个设置会不会自己触发一次部署,官方文档没写到,没有确认。
6. 告诉主人、两个 bot 和 Design Vault 主会话:已经就绪,以后不能再手动部署 `main` 来上线。
7. 第一次「正式上线」时留意自动部署有没有出现。没有出现,或者要上线的提交和 `production` 已经一样,都照「上线」第 7 步处理。自动部署成功过一次以后,开一个小 PR,删掉「过渡期」和「一次性设置」两节,并改掉 `CLAUDE.md` 开头说的过渡做法。

### 上线

主人对哪个 bot 说「正式上线」,就由哪个 bot 做。同一时间只能有一个在上线。

1. **确认主人说了「正式上线」。** 没说就不开始。告诉另一个 bot 你在准备上线。
2. **在 `main` 最新的提交上跑一次检查。** 先记下提交号,再运行:

   ```bash
   git fetch origin && git rev-parse origin/main
   gh workflow run unit-tests.yml --ref main
   ```

   也可以在 Actions →「Unit tests」→ **Run workflow** 里点,分支选 `main`。
3. **核对检查结果。** 跑的要正是记下的那个提交,而且 `test` 和 `build` 都是绿的:

   ```bash
   gh run list --workflow unit-tests.yml --event workflow_dispatch --branch main --limit 1 --json headSha,status,conclusion,url
   ```

   提交号对不上,说明中间有新的合并,从第 2 步重来。
4. **列出这次会上线什么。** `production` 会带上 `main` 里的全部改动,两条线的都要列。从**线上的提交**算起,就是 Vercel 里标着 **Current** 的那一条;平时它和 `production` 分支一样,退回过就不一样:

   ```bash
   git log --first-parent --oneline <线上提交>..<提交号>
   git diff --stat <线上提交> <提交号> -- db/schema.sql
   ```

   涉及数据库、登录、解锁和付费、价格、条款、删除数据的,再问主人一次,得到同意才继续。把清单发给另一个 bot,它确认自己那条线没有问题才继续;它没回,就不上线。
5. **改了 `db/schema.sql` 的,现在跑「DB init」,填第 2 步记下的完整提交号。** 见「数据库什么时候生效」。没改就跳过。
6. **把 `production` 快进到检查过的提交。** 写完整的提交号,不写 `main`,免得把刚合并、没检查过的代码带上去:

   ```bash
   git push origin <完整提交号>:refs/heads/production
   ```

   GitHub 拒绝这次推送,就是不能快进:停下来告诉主人,绝不 force push。
7. **到 Vercel 核对。** 在 **Deployments** 里点开这次部署,四样都要对:环境是 **Production**,提交号和推上去的一样,状态是 **Ready**,标着 **Current**。是 **Staged** 就还没对外,见「退回之后再上线」。看不到后台就请主人看。

   第 6 步显示 `Everything up-to-date`,就是 `production` 本来就在这个提交上,没有新的推送,也就不会自动部署。标着 **Current** 的已经是这个提交,说明它早就在线上,不用再部署;不是的话,照下面手动部署。

   一直没有出现部署时,先查 Branch Tracking 是不是 `production`、推上去的提交里 `vercel.json` 对不对。查清后再手动部署:**Create Deployment** 填 `production`,弹出分支选择也选 `production`,环境仍然要是 **Production**。
8. **产品体验官到正式站走一遍这次改过的地方**,把结果告诉上线的 bot,由它告诉主人。
9. **告诉另一个 bot,上线结束了。** 中途停下不再继续的,也要告诉它。

**检查跑完以后 `main` 又变了:** 照样只推检查过的那个提交,新合并的留到下次。想把新合并的一起上线,就从第 2 步重来。只有一个例外:这次要跑「DB init」而还没跑成的,它会因为提交对不上而失败,只能从第 2 步重来。已经跑成的不受影响。

检查是红的、不能快进、环境不是 Production、部署失败,都停下来告诉主人。部署失败时,正式站还是旧版。

> ### ⚠️ 上线新代码,不要点旧部署的「Redeploy」
>
> **Redeploy 会把那次部署用的旧提交再构建一遍,不会去拿新代码。** 点完显示成功,网站却还是旧代码。
>
> Redeploy 只适合改了环境变量、代码不变的时候,而且要在标着 **Current** 的那一条上点。
>
> 依据:[部署接口文档](https://vercel.com/docs/rest-api/deployments/create-a-new-deployment)里,重新部署要另外打开 `withLatestCommit` 才会改用最新提交。后台按钮的[说明页](https://vercel.com/docs/deployments/managing-deployments#redeploy-a-project)没有写明用哪个提交,这里是按接口文档推断的。

### 数据库什么时候生效

**合并和部署都不会改数据库。** 构建只跑 `next build`,不连数据库。`db/schema.sql` 的改动,只有手动运行「DB init」工作流才写进正式库:它用 `scripts/db-init.mjs` 把整个文件执行一遍。

**它只认检查过的提交。** 工作流用的是运行那一刻所选分支上最新的文件,所以要填检查过的完整提交号,它在装依赖和读密钥之前先核对,不是同一个就失败,数据库不变。分支要选 `main`,不要选 `production`:快进之前,`production` 上还是旧文件。

**在快进 `production` 之前跑。** 新代码一上线就会用到新的表和列。先部署再跑,中间这段时间用到它们的功能会报错,例如没有 `push_tokens` 表时 `POST /api/push` 报 500。先跑则没有这段空档,因为文件只加不删,线上的旧代码照常能用。跑失败了就停下,不要快进,网站还是旧版。

步骤:

1. 先再问主人一次,得到同意才跑。把完整提交号和数据库改了什么一起告诉主人。**同意只对这个提交有效**,换了提交要重新问。
2. 运行工作流,填的就是主人同意的那个提交号:

   ```bash
   gh workflow run db-init.yml --ref main -f commit=<完整提交号>
   ```

   也可以在 Actions →「DB init」→ **Run workflow** 里点,分支选 `main`,`commit` 填同一个提交号。
3. `Check commit` 那一步红了,是提交号没填对,或者 `main` 又有了新的合并,哪怕没动数据库文件也算。这时数据库没有变。从「上线」第 2 步重来:在新的提交上重新检查,重新列清单,再问主人一次。
4. 绿了,并且 `Apply schema` 那一步的日志里有 `schema ok`,才回去做「上线」第 6 步。

要知道的:

- **退回网站不会退回数据库。** 新加的表和列会留着,旧代码不用它们,照常能用。
- 现在的 `db/schema.sql` 只有 `create table if not exists`、`create index if not exists` 和 `add column if not exists`,可以重复执行,不删也不改已有的数据。
- **给已有的表加列,要另写一句 `alter table … add column if not exists`。** 只改原来的 `create table` 不起作用:表已经在了,整句会被跳过。
- 旧代码照常能用有个前提:新列可以为空或者有默认值,也没有给旧表加新的唯一或检查约束。新列是 `not null` 又没有默认值时,旧代码往这张表写入会失败。
- 要删除、改名或改类型的,不能照这个顺序做:旧代码还在用。先上线一版不再用它的代码,下一次上线再删,单独问主人。
- 上传、下架模板等手动工作流用的是运行时所选分支上的脚本,不等网站上线。脚本要用到新的表或列时,先跑完「DB init」再运行它们。

### 确认上线的是哪个提交

1. 在项目的 **Deployments** 里找标着 **Current** 的那一条,它就是访客正在看的版本([状态说明](https://vercel.com/docs/deployments/promoting-a-deployment#production-deployment-state))。
2. 看这一条的提交号,和要上线的提交号对比。前 7 位一样就是同一个。
3. 新部署是 Ready 但没有标 Current,说明它还没对外。环境是 Production、标着 Staged 的,退回过就按「退回之后再上线」做,没退回过就点它右边的「…」,选 **Promote**。环境是 Preview 的不要点,停下来查原因。

不要用 GitHub 仓库页的 Deployments 判断有没有上线:那里的「Vercel Production」是上传模板、建表等 GitHub 工作流留下的记录,不是网站部署。

### 出问题,退回上一版

1. 在项目首页的 **Production Deployment** 卡片上点 **Instant Rollback**。
2. 选上一版,点 **Continue**,再点 **Confirm Rollback**。它不重新构建,马上生效。

- 免费版只能退回紧挨着的上一版。
- 环境变量也会回到那一版构建时的值;数据库不会退回。
- `production` 分支不用动,也不要往回推。退回后它比线上新,所以下次上线的清单要从线上的提交算起,不能从 `production` 算起。

**退回之后再上线。** 退回后,Vercel 不再把新的正式部署自动对外:

1. 在 `main` 上修好,或者撤销出问题的改动。不处理的话,下次上线会把它再带上去。
2. 照「上线」做。部署完是 **Staged**,还没对外。
3. 到项目首页的 **Production Deployment** 卡片上点 **Manage**,选新的那一条,点 **Confirm**。这样也会恢复成平时的状态,以后的新部署又会自动对外。

步骤来自[官方文档](https://vercel.com/docs/instant-rollback)。

### 部署次数用完时

免费版一天最多 100 次部署,按账号算,同一账号下的其他项目也占次数([官方限额](https://vercel.com/docs/limits#deployments-per-day-hobby))。用完后,这个仓库的提交旁边出现过红叉和 `Deployment rate limited — retry in 24 hours.`,点进去是升级付费的页面。不用升级,线上的旧版照常能打开,等额度恢复再部署。在后台点 Create Deployment 时会显示什么文字,没有确认。

### 其他办法

- **部署钩子**(Settings → Git → Deploy Hooks):打开一个专用网址就部署指定分支的最新代码。现在没有建,也不推荐,因为拿到网址的人都能触发部署([官方说明](https://vercel.com/docs/deploy-hooks))。`vercel.json` 关掉的分支会不会挡住它,官方文档没写,没有确认。
- **`vercel deploy --prod`**:上传的是[本机文件夹里的文件](https://vercel.com/docs/deployments#vercel-cli),不是 GitHub 上的代码,没提交的改动也会跟着上线,所以平时不用。不带 `--prod` 是预览部署,用 dev 库和开发桶,不影响线上数据。

### 还要知道

- 开关写在代码里。[有人实测](https://github.com/zachshallbetter/cuda-compatibility/pull/270)推送时看的是这次提交自己的 `vercel.json`;官方文档没写明,没有确认。所以没有这个文件的旧分支,要先合并最新的 `main`,否则推送时可能还会产生预览部署。
- 别人从 fork 开的 PR,要主人在 Vercel 点了授权才会部署([官方说明](https://vercel.com/docs/git#deploying-forks-of-public-git-repositories))。
- 仓库改成私有后,提交作者必须是 Vercel 账号的主人,否则 Vercel 会拦下部署([官方说明](https://vercel.com/docs/git#using-hobby-teams))。现在仓库是公开的,不受这一条限制。

## 以后切到 AWS

代码不用改,只换数据和环境变量:

1. 数据库:`pg_dump "<Neon 正式连接串>" > dv.sql`,导入 RDS 或 Lightsail 上的 Postgres,改 `DATABASE_URL`
2. 文件:`rclone sync r2:design-vault s3:<新桶>`;S3 桶配同样的 CORS;改 `S3_*`(`S3_ENDPOINT` 留空、`S3_REGION` 填真实区域)
3. 应用:留在 Vercel,或按 `docs/deploy-aws.md` 在 Lightsail 上 `pnpm build && pnpm start`(不再需要 `STORAGE_DIR`)。前面的服务器必须覆盖访客带来的 `X-Forwarded-For`,写法见 `docs/deploy.md` 第 4 节
