# iPhone App(Expo)

`mobile/` 是 Design Vault 的 iPhone App,用 Expo(SDK 58、expo-router、React Native、TypeScript)写。它只调用网站的公开接口,不连数据库,不带任何密钥。计划和界面决定见 `docs/plans/2026-11-22-ios-app-expo.md`(M1 一节和 Appendix E)。

能做的:首页浏览、搜索、筛选和排序,模板详情,全屏在线预览,「动态」列表和未读数字,中英切换(M1);欢迎页、邮箱注册(验证码)和注册后引导、密码登录和验证码登录(从模板去登录或注册的,完成后回到那个模板)、用免费次数解锁(先确认)并复制提示词和源码、收藏(存在手机上,断网可看)、「我的」页(邀请链接、设置密码、新模板邮件开关、退出、删除账号)(M2);新模板推送:「动态」页的卡片或「我的 → 设置 → 新模板通知」打开,点通知进入模板详情(A3)。

## 运行

先装依赖(本机内存小,按全局规则先看 `free -m`,套 `systemd-run`):

```bash
cd mobile
npm install
```

### 在 iPhone 上用 Expo Go

1. iPhone 上从 App Store 装 Expo Go。
2. 电脑上运行 `npx expo start --tunnel`(手机和电脑不在同一局域网时用 `--tunnel`;同一 Wi-Fi 下去掉也行)。
3. 用 iPhone 相机扫终端里的二维码,在 Expo Go 里打开。

WebView 内联播放视频、安全区、下拉刷新的手感、钥匙串这些只能在真机上看。

手机连不上接口时(首页一直转圈,15 秒后出现「重试」,下面写着连的是哪个服务器),先在手机 Safari 里打开 `https://design-vault-chi.vercel.app/api/items`:打不开说明这台手机的网络访问不了 `*.vercel.app`(有些地区的网络会拦),App 本身没坏。临时办法是在一台手机能访问的电脑上起一个转发到线上站点的代理,用 `EXPO_PUBLIC_API_BASE=http://<那台电脑的地址>:<端口> npx expo start` 启动。

### 浏览器(web 版,用于自动化检查)

```bash
cd mobile
npx expo start --web          # 开发
npx expo export --platform web # 导出到 mobile/dist/
```

网站接口没有 CORS 头,浏览器从别的域名直接请求 `/api/items` 会被拦下(原生 App 不受 CORS 限制)。所以检查 web 版时要让页面和接口同源:用一个本地服务器同时托管 `dist/` 并把 `/api/*`、`/files/*` 转发出去,导出时把 `EXPO_PUBLIC_API_BASE` 设成这个本地地址。

测登录、注册、解锁时转发到本机的网站(`npx next dev --webpack -p 3100`,连 Neon `dev` 分支),**不要对线上站点注册或登录**。本机没配 SMTP,验证码打印在 next dev 的日志里(`[mail] 验证码 <邮箱>: <code>`)。网站按 IP 限流:24 小时最多注册 3 个、输错 5 次锁 15 分钟,测完用 App 里的「删除账号」删掉测试账号。

web 版和 iPhone 的差别:令牌在 iPhone 上存钥匙串(`expo-secure-store`),web 版存 `localStorage`;web 导出按页面拆包,断网后第一次打开的页面加载不了,iPhone 版是一个包,不受影响。

## 推送通知

- 什么时候问权限:不在第一次启动时问。「动态」tab 顶部有一张卡片「有新模板时告诉你」,点「打开」才弹 iOS 的系统权限框;点「以后再说」卡片就不再出现。之后在「我的 → 设置 → 新模板通知」随时开关。iOS 只让 App 弹一次系统框,以前拒绝过的话再点「打开」或「开」会弹出说明,按「打开设置」直接到 iPhone 的系统设置,回来时系统已允许就自动算打开;按「以后再说」什么都不变,卡片也还在。
- 开关显示的是真实状态:用户想开(存在手机上)并且系统允许,才显示「开」。规则是 `src/lib/push-state.ts` 的 `alertsOn()`,界面一律用 `useAlertsOn()`,不要直接拿 `pushPref` 当开关状态。系统权限不存,`PushBridge` 在启动时和每次从别处回到 App 时重新读。测试 `push.test.ts`。
- 打开后(`src/components/push.tsx` 的 `PushBridge`,挂在根布局里):取 Expo push token,`POST /api/push { token, locale }`;每次启动、切换语言、登录、退出、系统权限变化都再提交一次(启动时等权限读到再提交,只提交一次),让服务器上的语言和 `user_id` 跟着变。关闭时 `DELETE /api/push`,失败的话下次启动再删。没权限、断网都静默跳过。
- 点通知:App 在前台时通知照样以横幅显示;点开(App 在运行或从冷启动)都进入 `t/<id>`(`src/components/push-device.native.ts`)。
- 需要 `expo-notifications` 插件(`app.json` 里已加),它给 iOS 加上 `aps-environment` 权限。

### Expo Go、开发版、web 版能不能收到

- Expo 文档(SDK 58,「Push notifications: What you need to know」)写的是:推送要用 development build,Expo Go 里没有这个能力。
- 但 `expo-notifications` 58.1.9 的代码只在 **Android** 的 Expo Go 里直接报错;**iOS** 的 Expo Go 只在开发模式打一条警告,照样去取令牌。所以 iPhone 上用 Expo Go 也许能收到,本机没有 iPhone,没验证过。在 Expo Go 里打开开关后,从后台发布一个测试模板试一下:收不到就说明要用开发版。
- 开发版(development build)一定能收:要付费的 Apple Developer 账号(99 美元一年),先登记测试用的 iPhone,再 `npx eas-cli@latest build --profile development --platform ios`,第一次构建时对「设置推送通知」和「生成 APNs 密钥」都选 yes(或者手动 `npx eas-cli@latest credentials`)。仓库里还没有 `eas.json` 和 `expo-dev-client`,做开发版时再加。TestFlight 和 App Store 版用同一套 APNs 密钥,也能收。
- iOS 模拟器要 Mac 上的 Xcode 14 以上(macOS 13+、iOS 16+),本机是 Linux,用不了。
- web 版(自动化检查用)没有推送:「动态」页不显示卡片,「我的」里的开关点「开」只提示「通知只能在 iPhone App 里使用」。

## 环境变量

| 变量 | 默认值 | 作用 |
| --- | --- | --- |
| `EXPO_PUBLIC_API_BASE` | `https://design-vault-chi.vercel.app` | 接口和文件的根地址。构建时写进包里,不是密钥 |
| `EXPO_PUBLIC_SITE_URL` | `https://design-vault-chi.vercel.app` | 分享链接、邀请链接和打开网站页面用的地址。网站换域名后,构建新版 App 时填新域名;旧版 App 里的链接会自动跳过去 |

分享链接指向线上站点(`src/lib/api.ts` 的 `SITE_URL`),不跟着 `EXPO_PUBLIC_API_BASE` 变。App 里打开网站页面(关于、隐私说明、使用条款)一律用同一文件的 `sitePage()`,它带上 `?lang=`,页面语言跟 App 的设置一致;`SITE_URL` 不导出,页面里不要自己拼地址。

## 代码在哪

| 位置 | 内容 |
| --- | --- |
| `mobile/src/app/_layout.tsx` | 根布局:Inter 字体、语言和数据两个 Provider、Stack |
| `mobile/src/app/(tabs)/` | 底部悬浮标签栏(`_layout.tsx`,没登录又没点过「先逛逛」时先去欢迎页)和 4 个 tab:首页 `index.tsx`、收藏 `saved.tsx`、动态 `new.tsx`、我的 `profile.tsx` |
| `mobile/src/app/t/[id].tsx` | 模板详情 |
| `mobile/src/app/preview/[id].tsx` | 全屏在线预览。`components/live-frame.tsx` 在 iOS 上用 `react-native-webview`,`live-frame.web.tsx` 在浏览器里用 iframe(sandbox 和网站一致) |
| `mobile/src/components/push.tsx`、`push-device(.native).ts` | 推送:用户想不想开(存在手机上)、系统权限(每次回到 App 重新读)、登记和注销令牌、点通知打开详情;`push-device.ts` 是 web 版的空实现 |
| `mobile/src/lib/api.ts` | 接口客户端:模板列表和详情、浏览计数、发验证码、验证码登录 / 注册、密码登录、账号(读、改、删)、解锁、推送令牌登记 / 注销。每个请求带 `x-lang`(服务端错误提示按 App 语言返回)和登录后的 `Authorization: Bearer`,不带 cookie,15 秒超时。请求不抛异常,返回 `Result`:成功 / 服务器拒绝 / 连不上(断网、超时、正文没收完、不是我们的 JSON)/ 登录失效,先判断 `.ok` 才能读数据,规则见下面「请求失败」 |
| `mobile/src/lib/session.ts`、`token-store(.native).ts` | 登录令牌:iPhone 存钥匙串,读出时过期就当未登录 |
| `mobile/src/components/auth.ts` | 登录状态(令牌 + `GET /api/account` 的账号数据,账号数据缓存在本机),`signIn` / `signOut` / `refreshAccount` / `reloadAccount`(服务器上刚改过时用,不接受改之前发出的请求)。规则在 `mobile/src/lib/account-store.ts`(纯函数,有测试):`signIn` 不等账号读完就返回,读账号失败不影响登录;任何带令牌的请求收到 401 就退出并提示 |
| `mobile/src/lib/favorites.ts`、`components/saved.ts` | 收藏:每条存一份卡片数据,收藏时把封面下载到磁盘缓存,所以断网也能看。联网取到的新列表里没有的收藏算已下架,卡片只显示说明和移除按钮,不能点开;离线时不判断。另存注册引导里选的兴趣分类,首页「精选」排序把它们排在前面 |
| `mobile/src/app/welcome.tsx`、`signup.tsx`、`verify.tsx`、`login.tsx`、`onboarding.tsx` | 欢迎页、注册、验证码(注册和验证码登录共用)、登录、注册后引导(选兴趣 → 挑模板 → 推荐 6 个 → 邀请) |
| `mobile/scripts/make-icons.mjs` | 用网站的 V logo 生成 App 图标、启动图、favicon、安卓图标层(需要 playwright-core 和 Chromium,用法见文件开头) |
| `mobile/src/lib/browse.ts` | 首页的筛选、排序、搜索和「动态」未读数、圆点,纯函数,有单元测试。搜索直接用网站的 `src/lib/search.ts`:先按类型和分类筛,再交给 `searchTemplates()`;同样接近的按用户选的排序排。规则只改网站那一份 |
| `mobile/src/components/announce.ts` | 让 iPhone 的读屏读出自己冒出来的文字(浮层、错误、离线提示) |
| `mobile/src/lib/i18n.ts` | 中英文案、分类英文名、`itemText()`(和网站同一规则:中文界面优先中文字段,没填就退回英文) |
| `mobile/src/lib/storage.ts` | 本地存储。用 `expo-sqlite/localStorage/install`,原生端是同步的 localStorage,web 端就是浏览器的 |
| `mobile/src/components/items.tsx`、`lib/feed.ts` | 全 App 共用的模板列表:先显示手机上存的上次列表,后台更新;下拉刷新。更新失败不动缓存,显示「离线」 |
| `mobile/src/lib/detail.ts`、`components/use-detail.ts` | 详情页和预览页显示什么:加载中、失败(可重试)、已下架、有内容;解锁状态另分加载中和失败 |
| `mobile/src/theme.ts` | 颜色、圆角、字体、毛玻璃、阴影。只有浅色 |

### 请求失败

- 新接口写进 `api.ts`,用 `request()` 并给一个检查返回内容的函数。丢掉请求结果会被 `eslint.config.js` 拦下;失败真的无所谓时写 `void countView(id)`。
- 要分清是哪种错误时看 `failure.code`(网站 `i18n.ts` 里 `errors` 的键),不要比对文字。网站版本较旧时没有这个字段,值是 `null`,照旧显示错误文字。
- 发验证码一律用 `emailCode.request()`(`lib/code-request.ts`):60 秒冷却说明验证码已经发过,直接带去填码页;返回修改后邮箱没变、验证码还有效时也不重发,注册时仍让接口重新检查邀请码(`mode: "signup"`、`haveCode`);那个邮箱的验证码已失效(`codeExpired`)或输错太多次被锁(`tooManyAttempts`)时例外,留在原页显示错误。冷却也可能是邮件还在发或服务端中途断掉,用户在填码页最多等 60 秒就能重发。
- 登录、发验证码、校验验证码用 `anonymous: true`:不带令牌,密码错误的 401 只算「被拒绝」,不会退出登录。
- 解锁请求失败后也重新读模板和账号:可能已经解锁成功,只是回答没收到。重新读的时候不再给解锁按钮。锁着的页面给什么由 `lib/unlock.ts` 的 `unlockOffer()` 决定,账号没读到时不给用免费次数。
- 登录后去哪里由 `lib/after-login.ts` 的 `afterLogin()` 决定。页面之间只传模板编号 `item`,不传地址,所以去不了 App 外面。
- 页面渲染出错时,根布局导出的 `ErrorBoundary` 显示「App 出错了」和「重试」。
- 测试在 `mobile/src/lib/api.test.ts`(假的 `fetch`:正文中断、超时、断网、401、坏缓存)和 `detail.test.ts`。改 `mobile/` 的 PR 由 GitHub 自动检查,见下面「检查」。

### 大字号、读屏、键盘

`eslint.config.js` 管着,违反时 lint 报错并写明怎么改:

- 装文字的框用 `minHeight`,不写死 `height`。文字不设放大上限,只有底部标签栏例外(`TAB_TEXT_LIMIT`):四格平分屏宽,最大字号时一个词就比一格宽。走查放大字号时也只跳过它。
- `Pressable` 要写 `accessibilityRole`(`<Link asChild>` 里的不用)。不用 `aria-pressed`,React Native 不认,状态写进 `accessibilityLabel`。
- 有输入框的页面,滚动区要设 `keyboardShouldPersistTaps`,不然键盘开着时第一下只收键盘。

自己冒出来的提示用 `announce()`,留在页面上的提示用 `useAnnounce()`(只有正在看的页面会念,标签页打开过就一直挂着,不这样会念两遍;它要在路由里面用,崩溃页在外面,用 `announce()`):React Native 的 `accessibilityLiveRegion` 在 iPhone 上不起作用。

组件测试用 `mobile/scripts/render.mjs` 加载真的组件(react-native 换成 react-native-web,不开浏览器),例子见 `screen-reader.test.ts`。

### 和网站共用的类型

`ItemSummary`、`VaultItem`、`SECTION_TYPES`、`INDUSTRIES`、`fileUrl()` 直接从网站的 `src/lib/types.ts` 导入,免费样板 `isFreeItem()` 和 Discord 链接从 `site-config.ts` 导入,密码长度规则从 `password-rules.ts` 导入,不复制。**解锁、邀请、验证码、许可例外的句子,还有「使用条款」「隐私说明」这两个名字,也只写在网站的 `src/lib/i18n.ts` 和 `license.ts`**,App 用 `useT()` 的 `site` 取,`mobile/src/lib/i18n.ts` 只放 App 自己才有的文字:`mobile/tsconfig.json` 里 `@site/*` 指向 `../src/lib/*`,`mobile/metro.config.js` 把 `src/lib` 加进 `watchFolders`。`types.ts` 和 `item-access.ts` 只有类型导入,App 只能从 `src/lib` 导入这类不依赖服务端代码的文件。

分类英文名是例外:网站的 `CATEGORY_EN` 没有导出,App 在 `mobile/src/lib/i18n.ts` 里抄了一份 24 条,新增分类时两边一起改。

### 网站这边为 App 做的排除

- 根目录 `tsconfig.json` 的 `exclude` 有 `mobile`,网站的 `tsc` 和 `next build` 不检查 App 代码。
- `.vercelignore` 有 `mobile`,Vercel 部署不上传它。
- `.dockerignore` 有 `mobile`,否则 600MB 的 `mobile/node_modules` 会进 Docker 构建上下文。

## 检查

```bash
cd mobile
npx tsc --noEmit
npx expo lint
npm test            # node --test src/lib/*.test.ts
```

PR 改到 `mobile/`,或改到 App 从网站 `src/lib` 导入的文件时,`.github/workflows/mobile-checks.yml` 自动跑这三条,再导出 web 版跑走查 `mobile/scripts/walk.mjs`(71 步:断网、正文中断、慢网、坏缓存、登录、登录失效、页面出错、连点解锁、账号读得慢时登录和注册、发码冷却、解锁确认和回答丢失、登录后回到模板、许可例外、条款和隐私说明的名字和网站一样、搜索、收藏按钮的名字、「动态」的圆点、长标题、设置行不换行、放大 3.1 倍后按钮和首页两排标签装得下字、每个分类名在 375 宽的手机上能一次看全、图标不被压窄)。走查用假接口 `mobile/scripts/fake-api.mjs`,不需要密钥,不请求线上站点;截图在附件 `mobile-walk` 里,保留 7 天。App 新导入一个网站文件时,要把它写进这个工作流的 `paths`,漏了 `scripts/pr-checks.test.mjs` 会失败。

走查查不到的:真机、推送、钥匙串、安卓、读屏和键盘。放大字号那几步是把网页字号乘 3.1,只能查出不会长高的按钮,不等于 iPhone 的排版。

`src/lib/` 里的纯函数文件要能被 `node --test` 直接加载,所以从网站导入运行时代码时写相对路径加 `.ts`(如 `../../../src/lib/password-rules.ts`),只导入类型时才用 `@site/`。
