# iPhone App(Expo)

`mobile/` 是 Design Vault 的 iPhone App,用 Expo(SDK 58、expo-router、React Native、TypeScript)写。它只调用网站的公开接口,不连数据库,不带任何密钥。计划和界面决定见 `docs/plans/2026-11-22-ios-app-expo.md`(M1 一节和 Appendix E)。

现在这一版(M1)能做的:首页浏览、搜索、筛选和排序,模板详情,全屏在线预览,「动态」列表和未读数字,中英切换。登录、解锁、收藏在 M2,推送在 A3。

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

WebView 内联播放视频、安全区、下拉刷新的手感这些只能在真机上看。

### 浏览器(web 版,用于自动化检查)

```bash
cd mobile
npx expo start --web          # 开发
npx expo export --platform web # 导出到 mobile/dist/
```

网站接口没有 CORS 头,浏览器从别的域名直接请求 `/api/items` 会被拦下(原生 App 不受 CORS 限制)。所以检查 web 版时要让页面和接口同源:用一个本地服务器同时托管 `dist/` 并把 `/api/*`、`/files/*` 转发到线上站点,导出时把 `EXPO_PUBLIC_API_BASE` 设成这个本地地址。

## 环境变量

| 变量 | 默认值 | 作用 |
| --- | --- | --- |
| `EXPO_PUBLIC_API_BASE` | `https://design-vault-chi.vercel.app` | 接口和文件的根地址。构建时写进包里,不是密钥 |

分享链接固定指向线上站点(`src/lib/api.ts` 的 `SITE_URL`),不跟着 `EXPO_PUBLIC_API_BASE` 变。

## 代码在哪

| 位置 | 内容 |
| --- | --- |
| `mobile/src/app/_layout.tsx` | 根布局:Inter 字体、语言和数据两个 Provider、Stack |
| `mobile/src/app/(tabs)/` | 底部悬浮标签栏(`_layout.tsx`)和 4 个 tab:首页 `index.tsx`、收藏 `saved.tsx`、动态 `new.tsx`、我的 `profile.tsx` |
| `mobile/src/app/t/[id].tsx` | 模板详情 |
| `mobile/src/app/preview/[id].tsx` | 全屏在线预览。`components/live-frame.tsx` 在 iOS 上用 `react-native-webview`,`live-frame.web.tsx` 在浏览器里用 iframe(sandbox 和网站一致) |
| `mobile/src/lib/api.ts` | 接口客户端:`GET /api/items`、`GET /api/items/[id]`、封面和预览地址 |
| `mobile/src/lib/browse.ts` | 首页的筛选、排序、搜索和「动态」未读数,纯函数,有单元测试 |
| `mobile/src/lib/i18n.ts` | 中英文案、分类英文名、`itemText()`(和网站同一规则:中文界面优先中文字段,没填就退回英文) |
| `mobile/src/lib/storage.ts` | 本地存储。用 `expo-sqlite/localStorage/install`,原生端是同步的 localStorage,web 端就是浏览器的 |
| `mobile/src/components/items.tsx` | 全 App 共用的模板列表:启动时拉一次,下拉刷新,断网时用上次成功的缓存并显示「离线」 |
| `mobile/src/theme.ts` | 颜色、圆角、字体、毛玻璃、阴影。只有浅色 |

### 和网站共用的类型

`ItemSummary`、`VaultItem`、`SECTION_TYPES`、`INDUSTRIES`、`fileUrl()` 直接从网站的 `src/lib/types.ts` 导入,不复制:`mobile/tsconfig.json` 里 `@site/*` 指向 `../src/lib/*`,`mobile/metro.config.js` 把 `src/lib` 加进 `watchFolders`。`types.ts` 和 `item-access.ts` 只有类型导入,App 只能从 `src/lib` 导入这类不依赖服务端代码的文件。

分类英文名是例外:网站的 `CATEGORY_EN` 在 1100 多行的 `src/lib/i18n.ts` 里且没有导出,App 在 `mobile/src/lib/i18n.ts` 里抄了一份 24 条,新增分类时两边一起改。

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
