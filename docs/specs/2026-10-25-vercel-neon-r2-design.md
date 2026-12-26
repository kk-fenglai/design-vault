# Design Vault 部署迁移:Vercel + Neon + Cloudflare R2

日期:2026-10-25 · 状态:已确认(用户:用 Vercel + Neon + Cloudflare;Lightsail 未投入使用,以本地 `storage/` 为准迁移)

## 为什么做

Design Vault 是免费开源、正式对外开放的前端模板站,访客主要在欧洲和北美。原计划部署到 AWS Lightsail(自己维护服务器,数据存在本机 `storage/` 文件夹)。用户决定**先部署到 Vercel**(不用管服务器、推送 GitHub 自动部署、欧美 CDN 快、免费版即可),**以后再整体切到 AWS**。

Vercel 运行时文件系统只读且是临时的,所以现在"写本地文件"的存储方式必须换掉:元数据和文字内容放 **Neon Postgres**,上传的文件放 **Cloudflare R2**。

## 目标

1. 网站在 Vercel(Hobby 免费版)上正常运行:前台浏览、详情页预览、搜索、浏览计数、后台登录、上传、编辑、替换预览/封面/3D 模型、批量操作、删除,行为与现在一致。
2. 后台上传保持 100MB 上限:文件由**浏览器直传 R2**,不经过 Vercel 函数(Vercel 函数单次请求体上限 4.5MB)。
3. 现有 19 个模板(约 12MB)完整迁移到 Neon + R2。
4. 以后切 AWS 时**不改业务代码**:数据库用标准 Postgres 驱动和连接字符串,文件用 S3 标准接口;切换只需导出导入数据、改环境变量。

## 非目标

- 现在不做 AWS 部署,不删 `docs/deploy-aws.md`(标注为"后续方案",存储部分以后改为 S3 + Postgres)。
- 不保留"本地文件存储"作为第二套后端;本地开发也连 Neon(开发分支)+ R2(开发桶)。
- 不买域名、不配自定义域名(用户以后自己买;先用 `*.vercel.app`)。
- 不改页面外观、文案、上传向导的步骤设计。
- 不把 GitHub 仓库改为公开(开源发布是另一件事)。

## 反目标(做了也算失败)

- 上传的预览 HTML 能拿到站长 cookie 或在本站同源下执行脚本。
- 草稿的提示词/源码能被访客读到。
- 换了平台后,以后切 AWS 还得重写存储代码。
- 大文件(视频、3D 模型、整站 zip)传不上去。

## 约束

- Vercel Hobby:仅限非商业用途(本项目免费开源,符合);函数请求/响应体上限 4.5MB;Fast Data Transfer 每月 100GB。
- Neon 免费版:闲置会休眠,首次访问有约 0.5–1 秒冷启动;0.5GB 存储。
- R2 免费:10GB 存储、无出站流量费;浏览器直传需要给桶配置 CORS(允许站点域名 `PUT`)。
- 无服务器环境:不能依赖进程内存保存状态(浏览数缓冲、登录失败计数、写操作串行队列都要改)。
- 现有 `store.ts` 的对外函数被 13 个文件调用,尽量保持函数签名不变。

## 方案比较(文件存储)

| 方案 | 优点 | 代价 |
|---|---|---|
| A. Vercel Blob | 与 Vercel 集成最省事,有官方直传写法 | 免费额度小;切 AWS 时要重写这部分代码并搬文件 |
| **B. Cloudflare R2(已选)** | 免费 10GB、无出站流量费,适合免费公开站;S3 兼容,切 AWS 只需复制文件、改环境变量 | 多一个 Cloudflare 账号 |
| C. 现在就用 Amazon S3 | 一步到位,文件以后不用搬 | 出站流量收费(约 $0.09/GB),访问量大时费用不可控 |

**用户选 B**,理由:对免费公开站最省钱,写法与 S3 一致,不影响以后切 AWS。数据库 Neon 用户已确定。

## 已定下的做法

### 数据库(Neon Postgres)

- 驱动用标准的 `postgres`(postgres.js),只读环境变量 `DATABASE_URL`;切 AWS 时换成 RDS / 自建 Postgres 的连接字符串即可。不用 Neon 专有的 serverless 驱动。
- 表结构(builder 可微调列名):
  - `items`:`id text primary key`、`meta jsonb`(即现在的 `ItemSummary` 去掉 views/hasPrompt/hasSource/excerpt 等派生字段,或直接整存)、`prompt text`、`source jsonb`、`views integer default 0`、`created_at timestamptz`。列表查询不取 `prompt` / `source`,只有 `getItem` 取——保持"列表不带提示词和源码全文"的现状。
  - `login_failures`:`ip text primary key`、`count int`、`locked_until timestamptz`。登录失败计数从进程内存改到这里(保持"同 IP 失败 5 次锁 15 分钟")。
- 浏览计数:每次访问 `UPDATE items SET views = views + 1 ... RETURNING views`,去掉内存缓冲和 5 秒落盘。
- 写操作串行队列(`serial`)改为数据库事务 / 单条原子更新。
- 建表 SQL 放在仓库里(如 `db/schema.sql`),迁移脚本会先执行它。

### 文件(Cloudflare R2,走 S3 接口)

- 用 `@aws-sdk/client-s3` + `@aws-sdk/s3-request-presigner`。环境变量:`S3_ENDPOINT`、`S3_REGION`(R2 填 `auto`)、`S3_BUCKET`、`S3_ACCESS_KEY_ID`、`S3_SECRET_ACCESS_KEY`。切 AWS S3 时只改这几个值。
- 桶保持**私有**(不开 r2.dev 公共地址)。对象键沿用现在的目录结构:`items/<id>/<相对路径>`(`index.html`、`site/…`、`source.zip`、`media.<ext>`、`cover-<时间>.<ext>`、`model-<时间>.<ext>`)。
- **访客访问文件仍走 `/files/<id>/<path>`**,URL 不变:
  - 不超过 4MB 的文件:路由从 R2 读出后流式返回,保留现在的响应头(HTML 的沙箱 CSP、`no-cache`;封面和模型缓存一年;其他 1 小时;ETag;CORS)。带 `public` 缓存头的响应会被 Vercel CDN 缓存,重复访问不再调用函数。
  - 超过 4MB 的文件(视频、大模型、大 zip):302 跳转到 R2 的临时签名下载地址(有效期如 1 小时),绕开 4.5MB 响应上限;视频拖动(Range)由 R2 直接处理。
  - **HTML 一律经函数返回**(保证沙箱 CSP),所以单个 HTML 文件超过 4MB 在上传时就拒绝。
  - 判断大小用 `HeadObject` 或数据库里记录的大小,builder 定。
  - 草稿的预览文件和现在一样,知道 id 就能访问(只有提示词、源码对访客隐藏),本次不改。
  - 这是我的决定(用户未讨论):保持 URL 和安全行为不变、不需要域名;等以后有了自己的域名,可再改成 R2 自定义域名直出。

### 浏览器直传(上传流程)

1. 后台选好文件后,浏览器向 `POST /api/uploads/sign`(仅站长)申请上传地址,提交 `{ itemId?, files: [{ path, size, contentType }] }`。新建模板时由服务器生成 `itemId` 并返回。服务器校验:已登录、路径合法(沿用 `resolveInItem` 的规则)、总大小 ≤ 100MB、文件类型合法,返回每个文件的预签名 `PUT` 地址(有效期约 15 分钟)。
2. 浏览器直接 `PUT` 到 R2,显示总进度(沿用现有进度条)。
3. 传完后,浏览器调用现有接口 `POST /api/items`(新建)或 `PUT /api/items/[id]/files`(替换),**改为 JSON**,带上元数据和"已上传了哪些文件"(角色:preview / cover / model,以及路径)。服务器核对文件确实存在于 R2,再写数据库,并删掉被替换掉的旧文件。
4. **zip 在浏览器里解压**(fflate 已是依赖,`source-picker.tsx` 已在浏览器里打 zip):原 zip 存为 `source.zip`,解压出的文件逐个直传到 `site/…`,并发上传(如 6 路)。300MB 解压上限、忽略 `__MACOSX/`、入口 HTML 的选择规则(最浅的 `index.html`,没有就最浅的任意 `.html`)沿用现有逻辑,改到浏览器里执行;服务器根据文件列表再算一次入口作校验。
5. 粘贴 HTML 代码(`htmlCode`)较小,可以继续随 JSON 提交由服务器写入 R2(≤ 4.5MB),也可以同样走直传,builder 定。
6. 上传中途失败:浏览器调用清理接口删掉这次已传的文件;漏网的孤儿文件可接受(以后可加清理脚本,本次不做)。
7. 批量导入(多个 zip/html 各建一个草稿)逐个走同样流程。

### 其他

- 后台概览的"存储占用"`storageUsage()`:改为在数据库里按条目记录文件总大小求和,或用 `ListObjectsV2` 统计,builder 定。
- 迁移脚本 `scripts/migrate-to-cloud.mjs`:读本地 `storage/`(包括旧格式数据的兼容迁移,沿用 `normalize`),写入 Neon,把 `items/` 上传到 R2;可重复执行(已存在则覆盖/跳过)。
- R2 桶 CORS:`GET`、`PUT` 允许任意来源(`*`),允许 `content-type`、`range` 头。原因:沙箱预览页的来源是 `null`,302 跳到 R2 的大文件(模块脚本、GLB、视频)要能跨源加载;`PUT` 靠预签名地址鉴权,不靠来源。桶本身仍是私有,没有签名拿不到文件。
- 开发环境:Neon 开一个 `dev` 分支,R2 建一个单独的开发桶;本地 `.env.local`(不提交)。
- 部署:Vercel 项目关联私有仓库 `kk-fenglai/design-vault` 的 `main`。环境变量 `DATABASE_URL`、`S3_*`、`ADMIN_PASSWORD`、`SESSION_SECRET`:Production 用正式库和正式桶;**Preview(分支预览部署)用 Neon `dev` 分支和开发桶**,分支上的测试不会写到线上数据。
- 开发在单独分支上进行,用户同意后才合并到 `main`(当时推送 `main` 即自动上线;2026-12-22 起合并不再上线,2026-12-27 定为由 `production` 分支上线,见 `docs/deploy-vercel.md`)。
- 文档:新增 `docs/deploy-vercel.md`(账号、建库、建桶、CORS、环境变量、迁移、部署、以后切 AWS 的步骤);更新项目 `CLAUDE.md` 的存储、鉴权、部署说明;更新 `docs/changelog.md`。

### 以后切 AWS(本次只写进文档,不执行)

- 数据库:`pg_dump` Neon → 导入 RDS 或 Lightsail 上的 Postgres,改 `DATABASE_URL`。
- 文件:`rclone` 把 R2 桶复制到 S3,改 `S3_*`(`S3_ENDPOINT` 留空即用 AWS 默认),S3 桶配同样的 CORS。
- 应用:在 Lightsail 用 `pnpm build && pnpm start`(或继续留在 Vercel)。

## 需要用户做的事(账号相关,Claude 无法代办)

1. 注册/登录 Vercel、Neon、Cloudflare 账号。
2. 在终端运行登录命令(`! npx vercel login`、`! npx neonctl auth`),Cloudflare 那边在控制台建 R2 API 令牌后把密钥交给 Claude 写进环境变量(或用 `wrangler login`)。

## 留给 builder 的

- 表的具体列设计、索引。
- 判断文件大小的方式、`storageUsage` 的实现。
- `htmlCode` 走直传还是随 JSON 提交。
- 签名地址有效期、并发数。
- 前端上传工具函数怎么组织(在 `ui.tsx` 的 `postForm` 旁新增 `uploadFiles` 之类)。
- 用什么方式验证(本地连 dev 分支跑完整上传/预览/删除流程,部署后在线再跑一次)。

## 注意

开始改之前,仓库里已有一批未提交的改动(CLAUDE.md、changelog、若干路由等),应先确认这些改动的来源并单独提交,再开始本次迁移。
