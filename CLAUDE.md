# Design Vault 前端模板库

公开的前端模板展示站:模板分「功能区模板」(导航、Hero、价格表……)和「行业整站模板」(电商、AI、SaaS……),每个模板附设计提示词 + React 源码 + 实时预览,可一键交给 Claude / Cursor / ChatGPT / DeepSeek。站长登录后上传,访客只读。Next.js 16 + Tailwind v4 + motion,文件存储,部署在 AWS Lightsail(见 `docs/deploy-aws.md`,通用步骤在 `docs/deploy.md`;服务器上用 `./deploy.sh` 更新)。

## 运行

- 开发:`pnpm dev`;本机 Turbopack 编译 CSS 时报 `0xc0000142`(PostCSS 子进程起不来)就改用 `npx next dev --webpack`(sharp 构建已在 `pnpm-workspace.yaml` 里用 `allowBuilds: sharp: false` 关掉,本项目不用 next/image)
- 本地需要环境变量 `ADMIN_PASSWORD`、`SESSION_SECRET` 才能登录,例如 `ADMIN_PASSWORD=xxx SESSION_SECRET=yyy pnpm dev`
- 改完代码用 `npx tsc --noEmit` 快速检查,上线前跑 `pnpm build`

## 结构

- 前台路由(`src/app/(site)/`):`/` 纯落地页(只有 Hero 和「开始进入」)、`/explore` 内容区首页(两张入口卡片 + 精选模板)、`/sections` 功能区、`/sites` 行业(共用 `scope-page.tsx`)、`/t/[id]` 模板详情(草稿对访客 404)、`/admin/login` 登录(成功后跳 `/admin`);布局 `layout.tsx` 只读取站长状态传给 `SiteShell`
- 后台路由(`src/app/(admin)/admin/`):`layout.tsx` 服务端 `isAdmin()` 守卫,未登录 `redirect("/admin/login")`(登录页在 `(site)` 组里,不会循环);`/admin` 概览(统计卡片、待完善、最近上传、浏览最多)、`/admin/upload` 上传向导、`/admin/templates` 模板表格(搜索、筛选、批量操作,`?status=draft` 预设筛选)、`/admin/templates/[id]` 编辑页(元数据 + 替换预览/封面 + 实时预览 + 删除)
- `SiteShell` 两种模式:落地页 `/` 背景清晰、无页脚、一屏高;其余页面为内容区,视频上叠 `backdrop-blur` 遮罩(淡入淡出)并显示页脚
- 前台组件:`backdrop.tsx`(视频背景 + 可选虚化遮罩,前后台共用;先显示渐变/首帧图,空闲后才加载视频,手机和省流量模式不加载)、`site-shell.tsx`(顶栏、页脚,`useAdmin()` 取站长状态;站长按钮 Admin → `/admin`)、`gallery.tsx`(排序 + 分类胶囊 + 16:10 等大卡片网格,每次 24 张,滚到底部附近再加载下一批)、`template-detail.tsx`(标题 + `template-preview.tsx` 预览面板 + 提示词/源码/HTML 标签页;站长只有「设为精选」「在后台编辑」)、`ai-handoff.tsx`(交给 AI)
- 后台组件(`src/components/admin/`):`ui.tsx`(Panel、Segmented、StatusBadge、Thumb、`postForm` 带进度的 XHR 上传、`requestJson`)、`sidebar.tsx`、`stat-card.tsx`、`drop-zone.tsx`(支持 `directory` 选整个文件夹)、`source-picker.tsx`(5 种来源:文件夹用 fflate 在浏览器打成 zip、zip、HTML 文件、粘贴 HTML 实时预览、截图/录屏;另有「暂不提供」)、`upload-wizard.tsx`(3 步向导 + 批量导入:多个 zip/html 各生成一个草稿)、`templates-table.tsx`、`template-editor.tsx`。删除用两步内联确认,不用 `confirm()`
- 格式化工具放 `src/lib/format.ts`(无 "use client",服务端组件可用);`ui.tsx` 是客户端模块,服务端组件只能从它导入组件,不能调用普通函数
- 数据:`src/lib/types.ts` 的 `VaultItem`(`scope`、`category`、`prompt`、`source: {code, lang}`、`status: published | draft`;`kind` 只决定预览方式)。`listItems()` 返回 `ItemSummary`(不含提示词和源码全文),默认只返回已发布,后台传 `{ includeDrafts: true }`;只有 `getItem(id)` 才读提示词和源码。搜索走 `GET /api/search?q=`(`searchItems`),页面不再附带全部模板数据
- 分类表:`SECTION_TYPES`、`INDUSTRIES`,分类不在表里时 `normalizeCategory` 回退到最后一项
- 交给 AI:`src/lib/handoff.ts` 组装构建包(Markdown),各目标的说明句和链接在 `TARGETS` 里。Claude、ChatGPT 的 `?q=` 不是官方参数,Cursor 用官方的 `cursor.com/link/prompt?text=`(上限 8000 字符),DeepSeek 不支持预填;所以按钮总是**先复制、再打开**
- 品牌与页脚:`src/lib/site-config.ts`(文案是 `{ zh, en }` 两份)
- 中英双语(前台和后台,**默认英文**):文案字典 `src/lib/i18n.ts`(`messages.zh/en`,`en` 的类型跟 `zh` 绑定,漏键会报错;后台文案都在 `admin` 键下);分类按中文存储,显示时用 `categoryLabel()` 翻译(下拉框的 `value` 仍是中文)。语言存在 cookie `lang`,没有 cookie 就是英文(不看 Accept-Language);服务端用 `src/lib/locale.ts` 的 `getLocale()/getMessages()`,客户端用 `components/locale.tsx` 的 `useT()`(前台和后台的 layout 都包了 `LocaleProvider`),`LanguageSwitch` 在顶栏和后台侧边栏各一个,写 cookie 后 `router.refresh()`。`ui.tsx` 的 `postForm/requestJson` 不是组件,兜底错误文案按 cookie 取语言;服务端 API 的错误信息也按语言返回(`i18n.ts` 的 `errors` 块,接口里用 `locale.ts` 的 `apiError()` / `uploadError()`,`store.ts` 抛 `StoreError(key, param)`)。模板的标题、简介、标签存两套:`title` / `description` / `tags` 是英文,`titleZh` / `descriptionZh` / `tagsZh` 是中文(可选),显示时一律用 `i18n.ts` 的 `itemText(item, locale)` 取,中文界面没填中文就退回英文;上传向导和编辑页两套输入框:**标题中英文都必填;简介、标签可以不填,但填了一种语言就必须把另一种也填上**(`types.ts` 的 `hasBilingualText()`,接口里也校验:新建、保存文字、发布都检查;只有「批量导入」可以先建草稿,发布前必须在编辑页补齐)。提示词、源码不翻译。新增文案时两种语言都要加

## 存储

- `<STORAGE_DIR>/db.json`:列表用的元数据(`ItemSummary[]`,含 `hasPrompt/hasSource/excerpt`,不含提示词、源码和浏览数);按文件 mtime 做内存缓存。读到旧格式(提示词/源码内嵌、带 views)时自动迁移一次
- `<STORAGE_DIR>/content/<id>.json`:`{ prompt, source }`,不在公开的 `items/` 目录里(草稿不会经 `/files` 泄露)
- `<STORAGE_DIR>/views.json`:浏览数;`addView()` 在内存里累加,最多每 5 秒落盘一次,不再每次访问都重写 db.json
- `store.ts` 的 `saveUploads(item, { file, htmlCode, cover, clearCover, model, clearModel })` 负责把上传内容写进条目目录并更新 kind/entry/file/cover,新建和替换共用;`storageUsage()` 统计目录大小
- `<STORAGE_DIR>/items/<id>/`:html → `index.html`;zip → `source.zip` + 解压到 `site/`;媒体 → `media.<ext>`;封面 → `cover-<时间>.<ext>`(每次换封面都换文件名,可长期缓存;旧数据是 `cover.<ext>`,`isOwnCover()` 两种都认);可下载的 3D 模型 → `model-<时间>.<ext>`(`VaultItem.model` / `modelName`,格式见 `mime.ts` 的 `MODEL_EXTS`,zip 原样保存不解压;替换预览不影响它)。详情页预览栏有「3D 模型」下载按钮,卡片显示「3D」徽章,构建包里附模型地址
- 卡片有封面就显示封面图,没有才退回缩放 iframe(很重,一张卡就是一个完整网站)。封面用 `~/.claude/skills/site-to-template/scripts/make-cover.mjs <预览地址> <输出.webp>` 生成(固定 16:10):默认截首屏整屏 1440×900,导航 + 标题 + 主图一起出现,不单独裁照片(`--photo` 才只截一张图);卡片里的封面一律 `object-cover` 裁满 16:10
- `/files/<id>/…`:流式返回,带 ETag/Last-Modified(304);HTML `no-cache` + 沙箱 CSP,`cover-*` 缓存一年,其他 1 小时。上线后可交给 nginx 直接托管(见 `docs/deploy.md`)
- 写操作在 `store.ts` 里串行化

## 鉴权与安全

- `src/lib/auth.ts`:单站长密码 + HMAC 签名 cookie(7 天);同 IP 连续失败 5 次锁 15 分钟
- 需站长的 API:`POST /api/items`(multipart,支持 `status`、`htmlCode` 粘贴的 HTML)、`PATCH/DELETE /api/items/[id]`(PATCH 可改 `status`)、`PUT /api/items/[id]/files`(替换预览文件 / 封面 / 3D 模型,`clearCover=1` 移除封面,`clearModel=1` 移除模型;`POST /api/items` 也收 `model`)、`POST /api/items/bulk`(`{ ids, action: delete | publish | draft | feature | unfeature }`);浏览计数走公开的 `POST /api/items/[id]/view`
- `/files/<id>/<path>` 托管上传文件,HTML 带 `CSP: sandbox`,iframe 也加了 sandbox:上传的页面拿不到站长 cookie

## 主题

全屏固定视频背景 + `.liquid-glass` 玻璃描边(`globals.css`),内容面板加 `.glass-dark` 变体提高可读性;字体为自托管的 Inter(`@fontsource-variable/inter`)。注意 `.liquid-glass` 不在 Tailwind 层里且自带 `position: relative`,会覆盖同元素上的 `fixed`/`sticky`/`absolute` 和 `bg-*`,需要这些时把 liquid-glass 放到内层元素。

## 上传规则

- **每次上传模板(包括用 API / 浏览器脚本代传),标题必须有中英文两个版本;简介、标签可以不填,填了就中英文都要填**(Claude 代传时简介和标签也照样两种语言都写):英文填 `title` / `description` / `tags`,中文填 `titleZh` / `descriptionZh` / `tagsZh`。中文按中文习惯写、用全角标点,不逐词直译;品牌名、人名保持英文。`template-inbox/<目录>/meta.json` 里也写这六个字段
- 暂时没有自动翻译:两种语言都由上传的人(或 Claude)写好再提交

## 设计提示词

规范见 `docs/design-prompt-spec.md`。用户粘贴 motionsites 风格的设计提示词时,把它当作**主题来源**:CSS、素材地址、文案、动画参数原样采用,结构适配到现有组件,不新建项目,不破坏现有功能。用户要求「写提示词 / 反推提示词」时,按该规范的标准结构和检查清单输出。

从网址抽模板用 `/site-to-template`(`~/.claude/skills/site-to-template/`):Playwright 采集视觉语言 → 按规范写提示词 → 重建原创 `App.tsx` + `preview.html`,产物放 `front_end/template-inbox/<domain>-<日期>/`,再到 `/admin/upload` 手动上传。只借视觉语言,不复制对方代码、文案、素材。
