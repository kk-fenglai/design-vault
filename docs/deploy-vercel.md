# 部署到 Vercel + Neon + Cloudflare R2

当前的线上方案(2026-10-25 起)。设计见 `docs/specs/2026-10-25-vercel-neon-r2-design.md`。

| 部分 | 服务 | 说明 |
|---|---|---|
| 网站 | Vercel(Hobby 免费版,项目 `design-vault`) | 正式地址 https://design-vault-chi.vercel.app |
| 数据库 | Neon Postgres(项目 `design-vault`,us-east-1) | 分支 `main` = 正式,`dev` = 开发/预览 |
| 文件 | Cloudflare R2 | 桶 `design-vault` = 正式,`design-vault-dev` = 开发/预览;都是私有桶 |

免费版限制:Vercel 函数单次请求/响应最多 4.5MB(所以上传走浏览器直传,大文件走签名地址跳转);Neon 闲置会休眠,首次访问慢约 1 秒;R2 免费 10GB、无流量费。

## 费用:必须保持免费

- Vercel Hobby、Neon Free 到额度会暂停,不会扣费;Cloudflare 绑了卡,R2 超出免费额度(每月 10GB 存储、100 万次 A 类操作、1000 万次 B 类操作,流量免费)会真的扣费
- Cloudflare 控制台 → Alerts → Platform Notifications 里有 4 个邮件提醒(发到 dengfenglai1210@gmail.com):账单预算 $1;R2 存储超过 7GB;A 类操作超过 70 万;B 类操作超过 700 万(都是免费额度的 70%)。提醒只通知、不会自动停服务
- 任何可能花钱的操作(升级套餐、付费功能)先问站长

## 环境变量

| 变量 | 说明 |
|---|---|
| `DATABASE_URL` | Neon 连接串(用 pooled 地址,带 `sslmode=require`) |
| `S3_ENDPOINT` | `https://<Cloudflare 账号 ID>.r2.cloudflarestorage.com`;换 AWS S3 时留空 |
| `S3_REGION` | R2 填 `auto` |
| `S3_BUCKET` | 桶名 |
| `S3_ACCESS_KEY_ID` / `S3_SECRET_ACCESS_KEY` | R2 账号 API 令牌(Object Read & Write,只授权上面两个桶) |
| `SESSION_SECRET` | 会话 cookie 和验证码哈希的签名密钥 |
| `ADMIN_EMAIL` / `ADMIN_PASSWORD` | 唯一的站长账号:邮箱 + 密码,在登录页底部「站长登录」使用;站长邮箱不能用验证码登录。密码由站长自己在 Vercel 里设置 |
| `SMTP_USER` / `SMTP_PASS` | 发验证码的 Gmail 地址和它的「应用专用密码」(https://myaccount.google.com/apppasswords,需先开两步验证);正式环境必填,否则普通用户收不到验证码 |
| `DISCORD_WEBHOOK_URL` | 可选,Discord `#new-templates` 频道的 Webhook 地址;模板发布时自动发通知,不配就不发(见 `docs/discord-setup.md`)。这个地址等于密码 |
| `MAIL_FROM` | 可选,发件人显示,默认 `Design Vault <SMTP_USER>`;`SMTP_HOST` / `SMTP_PORT` 可选,默认 Gmail 的 `smtp.gmail.com:465` |

- 本地开发没配 `SMTP_*` 时,验证码打印在开发服务器的日志里(`[mail] 验证码 …`)
- Gmail 每天大约能发 500 封;以后有了自己的域名可以换 Resend,只改 `src/lib/mail.ts`

- 本地开发:`.env.local`(连 `dev` 分支 + 开发桶)
- 正式环境的值留底在 `.env.production.local`(不提交、不上传);Vercel 上 Production 用正式库和正式桶,Preview 用 `dev` 分支和开发桶
- 改变量:`vercel env add <名字> production --force`,改完要重新部署才生效

## 用 GitHub Actions 上传模板

`.github/workflows/upload-template.yml` 手动触发,输入 `template-inbox/` 下的目录名,运行 `scripts/upload-template.mjs`:把 `preview.html`(或 `preview.zip`)和封面传进 R2,在数据库建一条草稿(和 `/admin/upload` 存草稿的结果一样)。有 `preview.zip` 时按整站 zip 处理:原包存成 `source-<t>.zip`(详情页「下载」),解压到 `site-<t>/` 做预览。默认只建草稿;勾选 `publish` 输入则直接建成已发布,但这条路绕过网站的发布接口,不会发 Discord 新模板通知(Discord 的 Webhook 地址只在 Vercel 上,Actions 里没有);iOS App 的新模板推送照发:脚本直接调用 `src/lib/push.ts` 的 `notifyPublished()`,用同一个 `DATABASE_URL` 读 `push_tokens`,不需要新的密钥。`--dry-run` 的输出写明会不会推送。id 由目录名算出,重复运行会跳过。

密钥放在 GitHub 仓库 Settings → Environments → `Vercel Production` 的 Environment secrets 里,由站长填写(本机不保存),工作流用 `environment: Vercel Production` 读取:`DATABASE_URL`、`S3_ENDPOINT`、`S3_REGION`、`S3_BUCKET`、`S3_ACCESS_KEY_ID`、`S3_SECRET_ACCESS_KEY`。

本地对开发库试跑:`node --env-file=.env.local scripts/upload-template.mjs template-inbox/<目录>`;加 `--dry-run` 只检查文件和 meta.json,不连库。

## 用 GitHub Actions 给生产库建表

`.github/workflows/db-init.yml` 手动触发(Actions → DB init → Run workflow),在 Environment `Vercel Production` 里用 secret `DATABASE_URL` 运行 `scripts/db-init.mjs`,把 `db/schema.sql` 应用到生产库。只建缺少的表、列和索引,可重复执行。新增表的代码合并上线后跑一次,例如 iOS App 推送用的 `push_tokens`:没建表之前网站照常发布,只是不推送(日志里记一次「push_tokens 表不存在」),`POST /api/push` 会报 500。

## iOS App 推送

模板第一次发布时(新建直接发布、编辑页、批量发布、上传脚本 `--publish`;下架再发布不再推),`src/lib/push.ts` 的 `notifyPublished()` 在响应之后(`after()`)按每台设备的语言发「New template · 标题」/「新模板 · 中文标题」,点开进入模板详情。走 Expo 的推送服务(`https://exp.host/--/api/v2/push/send`,每次 100 条),失败只记日志。Expo 回执里是 `DeviceNotRegistered` 的令牌(App 已删除或关了通知)当场从 `push_tokens` 删掉;没有读 15 分钟后的推送回执(`getReceipts`),那需要定时任务。

- 不需要新的环境变量。`EXPO_PUSH_URL` 只给本地测试用(指向记录请求的假服务器),线上不要设置。
- 以后在 expo.dev 打开 Enhanced Security for Push Notifications 时,要给请求加 `Authorization: Bearer <EXPO_ACCESS_TOKEN>`,现在没有开。
- App 登记令牌:`POST /api/push { token, locale }`(公开,同一 IP 每小时最多 20 个新令牌,已登记的令牌重复提交不算;带登录令牌时记下 `user_id`),关闭通知:`DELETE /api/push { token }`。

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

## 日常发布

- 预览:`vercel deploy`(用 dev 库和开发桶,不影响线上数据)
- 正式:推送到 GitHub `kk-fenglai/design-vault` 的 `main` 就自动上线(Vercel 项目已连接该仓库,生产分支 `main`);也可以手动 `vercel deploy --prod`
- 推送其他分支会生成预览部署(用 dev 库和开发桶);提交作者必须是 Vercel 账号的邮箱 `alzy1210@163.com`,否则 Vercel 会拦下部署

## 以后切到 AWS

代码不用改,只换数据和环境变量:

1. 数据库:`pg_dump "<Neon 正式连接串>" > dv.sql`,导入 RDS 或 Lightsail 上的 Postgres,改 `DATABASE_URL`
2. 文件:`rclone sync r2:design-vault s3:<新桶>`;S3 桶配同样的 CORS;改 `S3_*`(`S3_ENDPOINT` 留空、`S3_REGION` 填真实区域)
3. 应用:留在 Vercel,或按 `docs/deploy-aws.md` 在 Lightsail 上 `pnpm build && pnpm start`(不再需要 `STORAGE_DIR`)
