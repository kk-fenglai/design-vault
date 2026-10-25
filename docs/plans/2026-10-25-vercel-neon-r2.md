# Vercel + Neon + Cloudflare R2 迁移 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 把 Design Vault 的存储从本地 `storage/` 换成 Neon Postgres + Cloudflare R2,后台改为浏览器直传,部署到 Vercel。

**Architecture:** `store.ts` 保留现有对外函数签名,内部改用 `src/lib/db.ts`(postgres.js)和 `src/lib/blob.ts`(S3 SDK,指向 R2)。上传分两步:`POST /api/uploads` 由服务器算出对象路径并返回预签名 PUT 地址 → 浏览器直传 → 把"上传计划"随 JSON 交给 `POST /api/items` / `PUT /api/items/[id]/files`,服务器校验并写库。`/files/<id>/<path>` 的 URL 不变:≤4MB 由函数流式返回(HTML 带沙箱 CSP),>4MB 302 到签名下载地址。

**Tech Stack:** Next.js 16、postgres(postgres.js)、@aws-sdk/client-s3、@aws-sdk/s3-request-presigner、fflate(已有)、Node 24(`node --test` 原生支持 .ts)。

**Spec:** `docs/specs/2026-10-25-vercel-neon-r2-design.md`

## Global Constraints

- 环境变量只用:`DATABASE_URL`、`S3_ENDPOINT`、`S3_REGION`(R2 为 `auto`)、`S3_BUCKET`、`S3_ACCESS_KEY_ID`、`S3_SECRET_ACCESS_KEY`、`ADMIN_PASSWORD`、`SESSION_SECRET`。不用 Neon / Vercel 专有 SDK。
- 上传总大小上限 100MB(`MAX_UPLOAD_BYTES` 不变);zip 解压上限 300MB;单个 HTML 文件 ≤ 4MB;函数直接返回的文件阈值 4MB(`PROXY_MAX_BYTES = 4 * 1024 * 1024`)。
- 对象键:`items/<id>/<相对路径>`,相对路径命名沿用现状(`index.html`、`site/…`、`source.zip`、`media.<ext>`、`cover-<base36时间>.<ext>`、`model-<base36时间>.<ext>`)。
- 预签名 PUT 有效期 15 分钟,签名 GET 有效期 1 小时;浏览器直传并发 6。
- 登录锁定规则不变:同 IP 失败 5 次锁 15 分钟。
- 新增/改动的界面文案、错误信息必须同时加到 `i18n.ts` 的 `zh` 和 `en`(项目规则:默认英文,中英双版)。
- 改动记录写进 `docs/changelog.md`(项目规则 5)。
- 所有工作在分支 `vercel-neon-r2` 上进行;不推送 `main`、不合并,等用户同意。
- 秘钥只放 `.env.local`(已在 `.gitignore`)和 Vercel 环境变量,不进仓库。

## Review Focus

1. **zip 里含子目录、`__MACOSX/`、没有 `index.html` 只有 `about.html`** —— 入口选择要和现在一样(最浅的 index.html,否则最浅的任意 .html;没有 HTML 报 `zipNoHtml`)。测试在 Task 4。
2. **上传计划被篡改**(路径带 `../`、指向别的 item、扩展名不允许、声称的文件其实没传)—— 服务器必须拒绝。测试在 Task 4(纯校验)和 Task 6(HEAD 校验)。
3. **替换预览/封面后旧文件**—— 旧的 `site/`、`index.html`、`media.*`、旧封面要从 R2 删掉,媒体兼任封面的情况要一起处理。Task 6 手动验证。
4. **视频拖动进度条和大 3D 模型下载**—— >4MB 走 302 后,沙箱预览页(origin `null`)里仍能播放、拖动、加载。Task 5 手动验证。
5. **Neon 冷启动或并发写**—— 两个标签页同时编辑/批量操作不会互相覆盖(每次只更新目标行)。Task 2 的 store 测试覆盖单行更新。

> 测试说明:项目目前没有测试框架。本计划用 Node 24 自带的 `node --test`(零依赖)只测纯函数(`src/lib/upload-plan.ts`、`src/lib/zip-entry.ts`);涉及数据库和 R2 的部分用开发库 + 开发桶跑冒烟脚本和手动清单。**添加 `test` 脚本前需用户同意**(全局规则);不同意则把这些测试改成执行时的一次性检查脚本,放 scratchpad。

---

### Task 0: 准备分支和云资源

**Files:**
- Create: `.env.local`(不提交)

- [ ] **Step 1:** 先把 `main` 上已有的未提交改动原样单独提交(`git add -A && git commit -m "chore: commit pending work before migration"`),然后 `git switch -c vercel-neon-r2`。
- [ ] **Step 2(用户操作):** 用户运行 `! npx vercel login`、`! npx neonctl auth`;在 Cloudflare 控制台开通 R2,建两个桶 `design-vault`、`design-vault-dev`,建一个对这两个桶有读写权限的 R2 API 令牌,把 Account ID、Access Key ID、Secret 交给 Claude。
- [ ] **Step 3:** `npx neonctl projects create --name design-vault --region-id aws-us-east-1`,再建分支 `dev`;取两个连接字符串(带 `sslmode=require`)。
- [ ] **Step 4:** 给两个桶设置 CORS(Cloudflare 控制台或 `wrangler r2 bucket cors`):AllowedOrigins `*`,AllowedMethods `GET, PUT, HEAD`,AllowedHeaders `content-type, range`,ExposeHeaders `etag, content-length, content-range`。
- [ ] **Step 5:** 写 `.env.local`:dev 分支的 `DATABASE_URL`、`S3_ENDPOINT=https://<account>.r2.cloudflarestorage.com`、`S3_REGION=auto`、`S3_BUCKET=design-vault-dev`、两个密钥、`ADMIN_PASSWORD`、`SESSION_SECRET`。
- [ ] **Step 6:** `pnpm add postgres @aws-sdk/client-s3 @aws-sdk/s3-request-presigner`,`npx tsc --noEmit` 通过。提交 `package.json`、`pnpm-lock.yaml`。

### Task 1: 数据库连接和表结构

**Files:**
- Create: `db/schema.sql`、`src/lib/db.ts`、`scripts/db-init.mjs`

**Interfaces:**
- Produces: `src/lib/db.ts` 导出 `sql`(postgres.js 实例,`postgres(process.env.DATABASE_URL!, { max: 1, prepare: false })`,在模块级缓存到 `globalThis` 避免开发热更新时重复连接)。
- Produces 表:
  - `items(id text primary key, meta jsonb not null, prompt text, source jsonb, views integer not null default 0, bytes bigint not null default 0, created_at timestamptz not null)`;`meta` 存 `ItemSummary` 去掉 `views`、`hasPrompt`、`hasSource`、`excerpt` 后的字段;`bytes` 是该条目在 R2 的文件总字节数(供存储占用统计)。索引:`created_at desc`。
  - `login_failures(ip text primary key, count integer not null default 0, locked_until timestamptz)`。
- `scripts/db-init.mjs`:读 `DATABASE_URL`,执行 `db/schema.sql`(全部 `create table if not exists`),可重复执行。

- [ ] **Step 1:** 写 `db/schema.sql` 和 `scripts/db-init.mjs`。
- [ ] **Step 2:** 运行 `node --env-file=.env.local scripts/db-init.mjs` 两次。Expected:两次都成功,无报错。
- [ ] **Step 3:** 写 `src/lib/db.ts`,`npx tsc --noEmit` 通过。
- [ ] **Step 4:** 提交。

### Task 2: store.ts 元数据部分改用 Postgres

**Files:**
- Modify: `src/lib/store.ts`(元数据、内容、浏览数、写操作部分)

**Interfaces:**
- Consumes: `sql`(Task 1)。
- Produces(签名全部不变):`listItems({ scope?, includeDrafts? })`、`getItem(id)`、`searchItems(query, limit?)`、`addItem(item: VaultItem)`、`updateItem(id, patch)`、`updateItems(ids, patch)`、`addView(id): Promise<number | null>`、`StoreError`、`isOwnCover`。
- 新增 `setItemBytes(id: string, bytes: number): Promise<void>`(Task 6 用)和 `storageUsage(): Promise<number>`(改为 `select coalesce(sum(bytes),0) from items`)。
- `deleteItems(ids)` 在本任务只删数据库行,R2 清理在 Task 6 补上。
- 删除:`readDb/writeDb/dbCache/serial/mutate/viewsCache/pending/flushViews/writeJson/normalize/readContent/writeContent` 以及所有 `node:fs` 用法(旧格式兼容移到 Task 7 的迁移脚本)。
- `hasPrompt/hasSource/excerpt` 在读取时由 `summarize()` 现算(列表查询用 `prompt is not null`、`source is not null`、`left(coalesce(prompt, source->>'code'), 600)` 取出,不读全文)。
- `updateItem`:`select ... for update` + `update` 放一个事务(`sql.begin`),只更新这一行;`updateItems`:同一事务内逐行 patch。
- `addView`:`update items set views = views + 1 where id = $1 returning views`,不存在返回 `null`。
- 列表排序:`created_at desc`(与现在 `unshift` 的效果一致)。

- [ ] **Step 1:** 按上面改写,`npx tsc --noEmit` 通过(此时 `saveUploads`、`streamItemFile` 等文件函数暂时保留旧实现,Task 5/6 再换)。
- [ ] **Step 2:** 冒烟:`pnpm dev`(Windows 上如遇 `0xc0000142` 用 `npx next dev --webpack`),用 dev 库手动 `insert` 一行测试数据后访问 `/explore`、`/t/<id>`、`/api/search?q=<标题词>`、`POST /api/items/<id>/view` 两次。Expected:列表和详情显示该条,浏览数从 1 变 2;草稿状态的条目访客访问 `/t/<id>` 为 404。
- [ ] **Step 3:** 提交。

### Task 3: 登录失败计数改存数据库

**Files:**
- Modify: `src/lib/auth.ts:55-75`、`src/app/api/auth/login/route.ts`

**Interfaces:**
- Produces:`isLocked(ip): Promise<boolean>`、`recordFailure(ip): Promise<void>`、`clearFailures(ip): Promise<void>`(都变成 async,用 `login_failures` 表;达到 5 次时写 `locked_until = now() + 15 分钟` 并把 `count` 清零)。
- 登录路由三处调用加 `await`。

- [ ] **Step 1:** 改写并 `npx tsc --noEmit`。
- [ ] **Step 2:** 冒烟:错密码连续登录 5 次,第 6 次即使密码正确也返回锁定错误;`update login_failures set locked_until = now()` 后可以登录。
- [ ] **Step 3:** 提交。

### Task 4: 上传计划(纯函数)和 zip 入口选择

**Files:**
- Create: `src/lib/zip-entry.ts`、`src/lib/upload-plan.ts`
- Test: `tests/upload-plan.test.ts`、`tests/zip-entry.test.ts`(需用户同意,见测试说明)

**Interfaces:**
- `src/lib/zip-entry.ts`:`pickEntry(names: string[]): string | undefined`(规则同现有 `extractZip`),`SKIP_ZIP_ENTRY = /^__MACOSX\/|\/$/`。不得 import 任何 `@/` 路径(要能被 `node --test` 直接加载)。
- `src/lib/upload-plan.ts`(同样不 import `@/`,需要的 `extOf`/`mediaTypeOf`/`MODEL_EXTS` 用相对路径从 `./mime` 引入):
  ```ts
  export interface UploadRequest {
    preview?: { name: string; size: number };            // html / zip / 图片 / 视频
    siteFiles?: { path: string; size: number }[];        // 浏览器解压出的 zip 条目(相对 zip 根)
    cover?: { name: string; size: number };
    model?: { name: string; size: number };
  }
  export interface PlannedFile { role: "preview" | "site" | "cover" | "model"; path: string; size: number; contentType: string }
  export interface UploadPlan {
    files: PlannedFile[];
    kind?: "html" | "site" | "media";   // 有 preview 时才有
    entry?: string; file?: string;
    cover?: string; coverType?: "image" | "video";
    model?: string; modelName?: string;
  }
  export function planUploads(req: UploadRequest, now?: number): UploadPlan   // 出错抛 { key: ErrorKey, param } 形状的错误(由 store 包成 StoreError)
  export function checkPlan(plan: UploadPlan): void                          // 服务器在提交时重新校验客户端交回的计划
  export function safeRel(rel: string): string | null                        // 规范化相对路径;含 `..`、绝对路径、反斜杠、空段返回 null
  ```
- 规则(从现有 `saveUploads` 搬过来):html/htm → `index.html`(size > 4MB 抛 `htmlTooLarge`);zip → `source.zip` + 每个 `siteFiles` 映射到 `site/<path>`,`entry = "site/" + pickEntry(...)`,无 HTML 抛 `zipNoHtml`,解压总和 > 300MB 抛 `zipTooLarge`,`site/` 下单个 .html > 4MB 抛 `htmlTooLarge`;媒体 → `media.<ext>`;其他扩展名抛 `unsupportedType`;封面 → `cover-<now.toString(36)>.<ext>`,非图片/视频抛 `coverType`;模型 → `model-<now.toString(36)>.<ext>`,扩展名不在 `MODEL_EXTS` 抛 `modelType`;preview+cover+model 总和 > 100MB 抛 `tooLarge`(site 文件不计入,它们来自 zip 本身)。媒体且无封面时 `cover = file`、`coverType = 媒体类型`。
- 新错误键 `htmlTooLarge` 加到 `i18n.ts` 的 `errors`(中英)。

- [ ] **Step 1:写失败的测试**
  ```ts
  test("zip 入口优先最浅的 index.html", () => assert.equal(pickEntry(["a/b/index.html", "a/index.html", "about.html"]), "a/index.html"));
  test("没有 index 时取最浅的 html", () => assert.equal(pickEntry(["x/y/z.html", "about.html"]), "about.html"));
  test("没有 html 返回 undefined", () => assert.equal(pickEntry(["a.css"]), undefined));
  test("zip 计划", () => {
    const p = planUploads({ preview: { name: "s.zip", size: 10 }, siteFiles: [{ path: "index.html", size: 5 }, { path: "img/a.png", size: 5 }] }, 0);
    assert.equal(p.kind, "site"); assert.equal(p.entry, "site/index.html");
    assert.deepEqual(p.files.map((f) => f.path).sort(), ["site/img/a.png", "site/index.html", "source.zip"]);
  });
  test("媒体无封面时自己当封面", () => {
    const p = planUploads({ preview: { name: "v.MP4", size: 1 } }, 0);
    assert.equal(p.file, "media.mp4"); assert.equal(p.cover, "media.mp4"); assert.equal(p.coverType, "video");
  });
  test("越界路径被拒", () => { for (const r of ["../x", "/etc/a", "a\\b", "a//b", "a/./b"]) assert.equal(safeRel(r), null); });
  test("checkPlan 拒绝 site 之外的越界和多余文件", () => {
    assert.throws(() => checkPlan({ files: [{ role: "site", path: "../../x/index.html", size: 1, contentType: "text/html" }] }));
  });
  test("HTML 超过 4MB 被拒", () => assert.throws(() => planUploads({ preview: { name: "a.html", size: 4 * 1024 * 1024 + 1 } })));
  test("总大小超过 100MB 被拒", () => assert.throws(() => planUploads({ preview: { name: "v.mp4", size: 60e6 }, model: { name: "m.glb", size: 50e6 } })));
  test("不支持的类型", () => assert.throws(() => planUploads({ preview: { name: "a.exe", size: 1 } })));
  ```
- [ ] **Step 2:** `node --test tests/` Expected:FAIL(模块不存在)。
- [ ] **Step 3:** 实现两个模块;`checkPlan` 对每个文件跑 `safeRel`,并核对路径与 role 的命名规则一致(`site/` 前缀只给 site,其余必须匹配上面的固定命名)、`entry`/`file`/`cover`/`model` 指向计划中的文件或(cover 指向 `file`)。
- [ ] **Step 4:** `node --test tests/` Expected:全部 PASS;`npx tsc --noEmit` 通过。经用户同意后在 `package.json` 加 `"test": "node --test tests/"`。
- [ ] **Step 5:** 提交。

### Task 5: R2 访问层和 `/files` 路由

**Files:**
- Create: `src/lib/blob.ts`
- Modify: `src/app/files/[id]/[...path]/route.ts`、`src/lib/store.ts`(删 `streamItemFile`、`resolveInItem` 改用 `safeRel`)

**Interfaces:**
- Produces(`src/lib/blob.ts`,键都是完整对象键 `items/<id>/<rel>`,提供 `itemKey(id, rel)`):
  - `headObject(key): Promise<{ size: number; etag: string; lastModified: Date; contentType?: string } | null>`
  - `getObject(key, range?: { start: number; end: number }): Promise<ReadableStream<Uint8Array>>`
  - `putObject(key, body: Uint8Array | string, contentType: string): Promise<void>`
  - `deleteKeys(keys: string[]): Promise<void>`(每批 ≤1000)、`deletePrefix(prefix): Promise<number>`(List + 批量删,返回删除的字节数)、`listPrefix(prefix): Promise<{ key: string; size: number }[]>`
  - `presignPut(key, contentType, size): Promise<string>`(15 分钟)、`presignGet(key): Promise<string>`(1 小时)
  - `S3Client` 配 `forcePathStyle: true`、`region: process.env.S3_REGION`、`endpoint: process.env.S3_ENDPOINT || undefined`。
- `/files` 路由:`safeRel` 校验 → `headObject`;不存在且没有扩展名时再试 `<rel>/index.html`;`size > PROXY_MAX_BYTES` 且不是 HTML → `302` 到 `presignGet`(`cache-control: private, max-age=300`);否则沿用现有的 `cacheControl`、CSP、ETag(用 R2 的 etag)、`last-modified`、CORS、304、Range 处理,内容来自 `getObject`。`content-type` 仍用 `mimeOf(rel)`。

- [ ] **Step 1:** 实现 `blob.ts` 和路由,`npx tsc --noEmit` 通过。
- [ ] **Step 2:** 冒烟(开发桶):用一次性脚本 `putObject` 一个小 `index.html`、一张图片、一个 >4MB 的 mp4 到 `items/test01/`,并在 dev 库插一行 `test01`。验证:
  - `curl -I /files/test01/index.html` → 200,有 `content-security-policy: sandbox …`、`cache-control: no-cache`;带 `If-None-Match` 再请求 → 304。
  - `curl -I -H "Range: bytes=0-99" /files/test01/cover-x.png` → 206。
  - `curl -I /files/test01/media.mp4` → 302,`location` 是 r2.cloudflarestorage.com 签名地址;跟随后 `Range` 请求返回 206。
  - `curl -I /files/test01/../x` 和不存在的文件 → 404。
- [ ] **Step 3:** 提交。

### Task 6: 上传接口、提交、替换和删除

**Files:**
- Create: `src/app/api/uploads/route.ts`
- Modify: `src/lib/store.ts`(用 `applyUploads` 取代 `saveUploads`/`clearPreview`/`writeItemFile`/`removeItemFile`/`extractZip`/`itemDir`;`deleteItems` 加 R2 清理)、`src/app/api/items/route.ts`、`src/app/api/items/[id]/files/route.ts`、`src/lib/form.ts`(保留 `MAX_UPLOAD_BYTES`、`parseTags`、`parseLang`;`text`/`upload` 若无人使用则删)

**Interfaces:**
- `POST /api/uploads`(仅站长):body `{ itemId?: string } & UploadRequest`。`itemId` 缺省时生成新 id(规则同现在:`randomUUID` 去横线取 12 位);给定时必须存在。返回 `{ itemId, plan: UploadPlan, urls: { path: string; url: string }[] }`。错误走 `apiError` / `uploadError`。
- `store.ts`:`applyUploads(item: VaultItem, plan: UploadPlan | undefined, opts: { htmlCode?: string; clearCover?: boolean; clearModel?: boolean }): Promise<void>` —— `checkPlan` → 对计划里每个文件 `headObject` 核对存在且大小一致(不一致抛 `uploadIncomplete`,新错误键,中英文)→ 有 preview 或 `htmlCode` 时删除旧预览对象(`index.html`、`site/` 前缀、`source.zip`、旧 `media.*`,媒体兼任封面时清封面字段,规则同现有 `clearPreview`)→ `htmlCode` 直接 `putObject` 到 `index.html`(>4MB 抛 `htmlTooLarge`)→ 按 plan 设置 `kind/entry/file/cover/coverType/model/modelName`,替换封面/模型时删旧对象 → `clearCover`/`clearModel` 逻辑同现在 → 最后 `listPrefix("items/<id>/")` 求和写 `setItemBytes`。
- `POST /api/items`:改收 JSON:`{ itemId?, title, titleZh, scope, category, tags, tagsZh, description, descriptionZh, status, batch?, prompt, sourceCode, sourceLang, htmlCode?, plan? }`。字段校验(双语、至少有预览/提示词/源码之一)与现在相同。有 `plan` 时必须带 `itemId`(来自 `/api/uploads`);失败时 `deletePrefix("items/<id>/")`。
- `PUT /api/items/[id]/files`:改收 JSON `{ plan?, htmlCode?, clearCover?, clearModel? }`,其余流程同现在(先在副本上 apply,成功再 `updateItem` 写回字段)。
- `deleteItems`:删行后对每个 id `deletePrefix("items/<id>/")`。
- `POST /api/uploads/abort`(仅站长,body `{ itemId }`):条目在库里不存在时 `deletePrefix`,存在时什么都不做——供浏览器在新建流程中途失败时清理。

- [ ] **Step 1:** 实现,`npx tsc --noEmit` 通过。
- [ ] **Step 2:** 冒烟(curl,带站长 cookie):`/api/uploads` 申请一个 html + 封面 → 用返回的 URL `curl -X PUT --data-binary` 上传 → `POST /api/items` 带 plan → 200,`/files/<id>/index.html` 可访问;同一 plan 中故意少传封面再提交 → 400 `uploadIncomplete`;删除条目后 `listPrefix` 为空。
- [ ] **Step 3:** 提交。

### Task 7: 后台前端改为直传

**Files:**
- Create: `src/components/admin/direct-upload.ts`
- Modify: `src/components/admin/ui.tsx`(`postForm` 若无人使用则删)、`src/components/admin/upload-wizard.tsx:113-143,378-399`、`src/components/admin/template-editor.tsx:102-140`

**Interfaces:**
- `direct-upload.ts`("use client" 模块,无组件):
  ```ts
  export interface DirectInputs { preview?: File; cover?: File; model?: File }
  export async function uploadDirect(itemId: string | undefined, inputs: DirectInputs, onProgress?: (ratio: number) => void): Promise<{ itemId: string; plan: UploadPlan } | null>
  ```
  zip 预览:浏览器用 fflate `unzipSync` 解压(过滤 `SKIP_ZIP_ENTRY`,累计超过 300MB 抛本地化的 `zipTooLarge`),组装 `siteFiles`,上传原 zip 和每个条目;`inputs` 全空返回 `null`。调用 `/api/uploads` → XHR `PUT` 每个 URL(header `content-type` 用 plan 里的值,并发 6,进度按已传字节/总字节)→ 返回。任一 PUT 失败:若是新建(`itemId` 未传入)调用 `/api/uploads/abort`,然后抛出本地化错误(沿用 `adminText()`)。
- 上传向导单个上传:`uploadDirect(undefined, { preview: preview.kind === "file" ? preview.file : undefined, cover, model })` → `requestJson("/api/items", "POST", { ...字段, itemId, plan, htmlCode })`。批量导入每行同理(`batch: true, status: "draft"`)。
- 编辑页 `putFiles`:preview/cover/model 走 `uploadDirect(item.id, …)` 后 `requestJson(PUT /files, { plan })`;粘贴 HTML 走 `{ htmlCode }`;清封面/模型走 `{ clearCover: true }` / `{ clearModel: true }`。进度条沿用 `setProgress`。

- [ ] **Step 1:** 实现,`npx tsc --noEmit` 通过。
- [ ] **Step 2:** 手动清单(`pnpm dev` + dev 库/桶,在浏览器里操作,截图放 scratchpad):
  - 上传向导 5 种来源各新建一个(文件夹、zip、html 文件、粘贴 HTML、视频),其中视频 > 4.5MB,进度条走动,详情页预览正常、视频可拖动。
  - 带一个 >4.5MB 的 GLB 3D 模型,详情页下载按钮能下载。
  - 批量导入 2 个 zip,生成 2 个草稿。
  - 编辑页:替换预览(zip → html)后 `listPrefix` 里旧的 `site/` 和 `source.zip` 已删除;换封面后旧封面已删除;清封面、清模型正常。
  - 切换中文界面后,上传错误提示是中文。
- [ ] **Step 3:** 提交。

### Task 8: 迁移脚本

**Files:**
- Create: `scripts/migrate-to-cloud.mjs`

**Interfaces:**
- 用法:`node --env-file=<env 文件> scripts/migrate-to-cloud.mjs [storageDir]`(默认 `./storage`)。
- 读 `db.json`,对旧格式记录做与现有 `normalize()` 相同的兼容(缺 scope 补 site、缺 status 补 published、`code/codeLang` → `source`、字符串 `source` → `file`、内嵌 `prompt` 迁出),合并 `content/<id>.json` 与 `views.json`;上传 `items/<id>/**` 到 `items/<id>/…`(content-type 按扩展名,规则同 `mime.ts`);`insert … on conflict (id) do update` 写库并写 `bytes`。
- 可重复执行;最后打印条目数、文件数、总字节数。

- [ ] **Step 1:** 实现。
- [ ] **Step 2:** 对 dev 库/桶跑两次。Expected:两次都输出 19 个条目、约 12MB,第二次不产生重复;`/explore` 显示全部 19 个模板,随机抽 3 个详情页预览、封面、浏览数与本地旧版一致。
- [ ] **Step 3:** 提交。

### Task 9: 部署到 Vercel 和文档

**Files:**
- Create: `docs/deploy-vercel.md`
- Modify: `CLAUDE.md`(开头的部署说明、「运行」「存储」「鉴权与安全」三节)、`docs/deploy-aws.md`(顶部注明"后续方案;存储改为 S3 + Postgres,见 deploy-vercel.md 的切换一节")、`docs/changelog.md`

- [ ] **Step 1:** `pnpm build` 通过。
- [ ] **Step 2:** `npx vercel link`(新项目 `design-vault`,关联 GitHub 仓库 `kk-fenglai/design-vault`);`npx vercel env add` 设置环境变量:Production = Neon 主分支 + 桶 `design-vault`;Preview 和 Development = Neon `dev` 分支 + 桶 `design-vault-dev`;`ADMIN_PASSWORD`、`SESSION_SECRET` 三个环境都设(生产用新的强随机值,交给用户保存)。
- [ ] **Step 3:** 用生产环境变量跑 `node db-init` 和迁移脚本(写入正式库和正式桶)。
- [ ] **Step 4:** 推送分支 `vercel-neon-r2`(只推分支,不碰 `main`),得到 Preview 地址;在 Preview 上重复 Task 7 的清单中的"新建 zip、视频 >4.5MB、编辑替换、删除"四项。
- [ ] **Step 5:** 写 `docs/deploy-vercel.md`:账号与资源、CORS、环境变量表、首次迁移、日常发布(推 `main` 即上线)、免费额度与限制、以后切 AWS 的步骤(pg_dump → RDS/Lightsail Postgres;rclone R2 → S3,`S3_ENDPOINT` 留空;S3 配同样 CORS)。更新 `CLAUDE.md`、`deploy-aws.md`、`changelog.md`。
- [ ] **Step 6:** 提交。**等用户同意后**再合并到 `main` 触发生产部署,然后在生产地址跑一次:首页、详情页、登录、上传一个小模板再删除。
