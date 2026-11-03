# 画廊来源(2026-11-03 从云端会话实测)

`scripts/scout.mjs` 只取画廊页里的**外链、标题、标签**,不下载对方图片。每个来源最多取 `--limit` 个,再按行业匹配度排序。

| 来源 | 能否访问 | 取法 | 行业线索 |
|---|---|---|---|
| httpster.net | ✓ | `/websites.json` 是全站索引(只有 slug);`/type/<类型>/`、`/type/<类型>/page/2/` 列表页 → `/website/<slug>/` 详情页里 `.WebsiteView__ext` 是外链(带 `?ref=`,脚本去掉) | `/type/` 分类映射到 Design Vault 行业(见 scout.mjs 的 `HTTPSTER_TYPES`):online-store→电商,finance→金融科技,food-drink→餐饮,travel→旅行,property→房地产,health→医疗健康,education→教育,art-and-photography / design-and-illustration / showcase→作品集,application-or-software / product→SaaS / AI |
| dark.design | ✓ | 首页 `/site/<slug>` 详情页 → 第一个站外链接 | 全是深色站,行业靠标题猜 |
| curated.design | ✓ | `/`、`/sites/page/2/` → `/sites/s/<id>/` 详情页 → 站外链接 | 标题猜 |
| hoverstat.es | ✓ | 首页直接列外链(`rel="noopener noreferrer"`),偏编辑感 / 实验性 | 多为作品集、文化、杂志 |
| saaslandingpage.com | ✓ | `/`、`/page/2/` → `/<slug>/` 详情页 → 站外链接 | 一律 SaaS |
| brutalistwebsites.com | ✓ | 首页直接列外链(很多,取前 limit 个) | 粗野主义,行业靠域名猜 |
| bestwebsite.gallery | ✓ 但列表是 Astro 静态页,`/sites/` 链接格式不稳定 | 未接入 | — |
| onepagelove.com、minimal.gallery | ✓ | 外链在详情页,还没接入;minimal.gallery 有 132 页 | — |
| awwwards.com | ✗ 连接被重置 | — | — |
| land-book.com、lapa.ninja、landing.love | ✗ 403 | — | — |
| siteinspire.com | ✗ 429 | — | — |
| godly.website | ✗ 跳到 recent.design,域名解析不了 | — | — |
| cssdesignawards.com | ✗ 502 | — | — |

本机(非云端)跑的时候上面 ✗ 的可能是通的,想接新来源就在 `scout.mjs` 加一个分支:列表页 → 详情页 → `outbound()` 取第一个站外链接。

## 行业猜测只是线索

`lib.mjs` 的 `guessIndustry()` 用标题 / 标签 / 域名的关键词猜行业,用来按仓库缺口排序。最终的分类由 Claude 在初筛(`screen.mjs`)的缩略图和页面内容上定,写进子代理 brief 里;猜错不要紧。

## 候选筛选标准(初筛看缩略图时用)

- 要**有自己的视觉语言**:明确的色板、有记忆点的字体或版式、至少一种动效(滚动揭示、走马灯、钉屏擦除、光标效果、3D)。模板站、通用 Bootstrap 风的直接跳过
- 不要:需要登录的、大面积是版权照片且换掉就没了设计感的(时尚大片、摄影师作品集除非版式本身是亮点)、信息流无限滚动的、单页只有一张海报图的
- 优先:仓库里少的行业;同一行业已有的风格尽量不重复(同样是深色 SaaS 就换一个方向)
- 钉屏 / 3D 站可以做,site-to-template 有对应分支,但耗时翻倍,一批里最多放一个
