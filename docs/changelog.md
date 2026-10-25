# 更改记录

## 2026-10-24 · 全站默认英文,后台加上中英双语

- 默认语言改为英文:`resolveLocale()` 只认 cookie `lang`,没有 cookie(或值不是 `zh`)就是 `en`,不再看 Accept-Language;`locale.ts` 不再读 headers;`LocaleContext` 的默认值改为 `en`
- 后台双语:所有后台界面文案(侧边栏、概览、上传向导含来源选择和拖拽框、模板表格、编辑页、状态徽章、错误提示、删除确认、空状态、进度文字、页面标题)移到 `src/lib/i18n.ts` 的 `admin` 键下,中英各 206 条;原中文文案原样作为 `zh`
- 后台 `layout.tsx` 包 `LocaleProvider`,侧边栏顶部加了 `LanguageSwitch`(和前台顶栏同一个组件)
- 分类仍按中文存储,后台下拉框和列表用 `categoryLabel()` 显示,`<option>` 显式带中文 `value`
- `ui.tsx`:删掉 `KIND_LABEL`(移进字典);`postForm/requestJson` 的兜底错误按 cookie 取语言。服务端 API 返回的错误信息仍是中文
- `format.ts`:`formatCount(n, locale)` 英文下不用「万」
- `types.ts`:删掉不再使用的 `SCOPE_LABEL`(改用字典里的 `scope`)
- 登录页原本就走字典,未改动
- 上传内容(标题、简介、标签、提示词、源码)不翻译

## 2026-10-24 · 全部 13 个模板改成中英双语

- 每个模板的预览、源码(App.tsx)和提示词都加了 EN / 中文 切换,默认英文;中文按中文习惯重写,标点全角,品牌名、人名、地址保持英文。做法见 site-to-template skill 的「双语」一节(`scripts/i18n-runtime.js`、`i18n-extract.mjs`、`i18n-check.mjs`)
- 内容来源是 `template-inbox/<目录>/`,按 id 写进 `storage/items/<id>/`(html 的 `index.html`;整站包的 `site/` 重新解压、`source.zip` 换成新的 preview.zip)和 `storage/content/<id>.json`(提示词、源码);`db.json` 只给每条加了标签「中英双语」,用户自己起的标题和标签没动
- Northline 之前已经是双语(仿原站的 English / 中文 下拉),这次只修了手机端横向滚动并把 template-inbox 里的旧文件同步成后台版本
- 顺带修了几个模板在手机端能横向滚动的问题(`html, body { overflow-x: clip }`)
- 验证:每个模板 `i18n-check.mjs` 通过(剩下的英文都是名字和网址);从 `/files/<id>/…` 实际加载 13 个预览,默认都是英文、开关可见、切到中文正常、手机端无横向溢出、无脚本报错
