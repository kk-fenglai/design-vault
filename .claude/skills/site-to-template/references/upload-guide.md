# 第 6 步 · 打包与上传交接

## 输出目录

```
{domain}-{yyyymmdd}/            (功能区模式:{domain}-{section-slug}-{yyyymmdd}/)
├── prompt.md          设计提示词
├── App.tsx            React + Tailwind 源码
├── preview.html       单文件预览(第 6 步预编译过 Tailwind)
├── cover.webp         列表卡片封面,16:10(make-cover.mjs 生成)
├── design-map.json    第 2 步的中间产物,以后微调用
├── meta.json          标题、类型、分类、标签、简介,上传工作流读它
├── verdict.json       质量关卡的结果,只由 scripts/gate.mjs 写(references/gate.md)
├── assets/          (只在用了用户自己的素材时有)<slot>.webp
├── preview.zip      (同上)index.html + assets/,有它时上传工作流用它做预览
└── README.md          来源、上传命令、替代说明、素材来源、检查清单、验收记录
```

目录里不能有:原站截图、原站 HTML、任何带对方域名的文件(README 的来源行除外)。

## meta.json

```json
{
  "title": "Nebula · Dark SaaS Landing Page",
  "titleZh": "Nebula · 暗色 SaaS 落地页",
  "scope": "site",
  "category": "SaaS",
  "tags": ["Dark", "Glassmorphism", "Gradient", "Two-column hero", "Bilingual EN/ZH"],
  "tagsZh": ["暗色", "玻璃拟态", "渐变", "两栏 Hero", "中英双语"],
  "description": "SaaS landing page with glass cards on a dark background: two-column hero, three-column features, three-tier pricing, FAQ and footer.",
  "descriptionZh": "暗色背景 + 玻璃卡片的 SaaS 落地页：两栏 Hero、三列功能、三档价格表、FAQ、页脚。",
  "sourceLang": "tsx",
  "status": "draft",
  "i18nAllow": ["Nebula"]
}
```

- `scope`:`site` 或 `section`
- `category`:必须是 `src/lib/types.ts` 里 `INDUSTRIES`(site)或 `SECTION_TYPES`(section)的原文,否则上传工作流报错
- `tags`:3–6 个**英文**视觉特征(Dark、Glassmorphism、Large radius、Serif headings、Monochrome、Grid background……),再加 `Bilingual EN/ZH`,不写原站名
- `title`:**英文**,「虚构名 · 视觉特征 + 类型」,不出现原站名;`description` 也写英文
- `titleZh` / `descriptionZh` / `tagsZh`:同样内容的**中文版**,每次上传都要有(design-vault/CLAUDE.md「上传规则」),中文按中文习惯写、全角标点
- `category` 例外:照抄 `INDUSTRIES` / `SECTION_TYPES` 的原值(中文存储,网站显示时自动翻译)
- `status` 固定 `draft`:让用户在后台看过预览再发布
- `i18nAllow`:中英文检查(`i18n-check.mjs --allow`)放行的词,**只放品牌名和人名**;质量关卡和上传流程都用这份名单重跑,每天的报告会列出它

## README.md 模板

```markdown
# {title}

来源:{url}(仅记录出处;本模板为按其视觉语言重建的原创实现,不含对方的代码、文案或素材)
生成:{yyyy-mm-dd},site-to-template

## 上传

`gh workflow run upload-template.yml -f dir={目录名} -f track={live 或 prompt}`(建草稿,不发布)。到 /admin/templates 打开草稿,看预览、提示词、源码三个标签页都正常再发布

## 替代说明

| 原站 | 本模板 |
|---|---|
| 字体 {original} | {replacement}(Google Fonts) |
| Hero 视频 | 两层径向渐变 + 缓慢漂移动画 |
| 客户 logo 墙 | 虚构 wordmark 文字 |

## 素材来源

| 位置 | 来源 | 作者 / 许可 |
|---|---|---|
| {slot} | Pexels / Unsplash / 用户提供 / 渐变占位 | {credit} |

## 检查清单

- [x] 开场列出了全部依赖库
- [x] …(spec 第五节每一项,逐项打勾;没过的写明原因)

## 验收记录

- compare.js 最终得分(编译后的 preview.html):{score} / 100,结论:{达标 / 未达标};WARN 项:{逐条列出并说明为什么可以接受,或已修}
- 动效:原站滚动揭示 {n} 组 / 预览 {m} 组;悬停:主按钮 {有/无}、卡片 {有/无}
- 肉眼对照 1440×900 / 390×844:{一句话结论};768 / 1024 / 1280 / 1366:{一句话结论}
- preview.html 外部请求:cdn.tailwindcss.com、fonts.googleapis.com、fonts.gstatic.com
- 禁用词计数:0;域名命中:仅本文件
```

交接说什么、怎么上传,照 SKILL.md 第 6 步末尾。
