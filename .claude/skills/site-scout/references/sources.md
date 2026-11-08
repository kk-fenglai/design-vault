# 画廊来源(2026-11-03 从云端会话实测)

`scripts/scout.mjs` 只取画廊页里的**外链、标题、标签**,不下载对方图片。每个来源最多取 `--limit` 个,再按行业匹配度排序。

| 来源 | 能否访问 | 取法 | 行业线索 |
|---|---|---|---|
| httpster.net | ✓ | `/websites.json` 是全站索引(只有 slug);`/type/<类型>/`、`/type/<类型>/page/2/` 列表页 → `/website/<slug>/` 详情页里 `.WebsiteView__ext` 是外链(带 `?ref=`,脚本去掉) | `/type/` 分类映射到 Design Vault 行业(见 scout.mjs 的 `HTTPSTER_TYPES`):online-store→电商,finance→金融科技,food-drink→餐饮,travel→旅行,property→房地产,health→医疗健康,education→教育,art-and-photography / design-and-illustration / showcase→作品集,application-or-software / product→SaaS / AI |
| dark.design | ✓ | 首页 `/site/<slug>` 详情页 → 第一个站外链接 | 全是深色站,行业靠标题猜 |
| curated.design | ✓ | `/`、`/sites/page/2/` → `/sites/s/<id>/` 详情页 → 站外链接 | 标题猜 |
| hoverstat.es | ✓ | 首页直接列外链(`rel="noopener noreferrer"`),偏编辑感 / 实验性 | 多为作品集、文化、杂志 |
| saaslandingpage.com | ✓ | `/`、`/page/2/` → `/<slug>/` 详情页 → 站外链接 | 一律 SaaS |
| brutalistwebsites.com | ✓ | 首页直接列外链(很多,取前 limit 个) | 粗野主义,行业靠域名猜;**第 4 页以后的外链几乎全部失效**(2026-11-08 一批 12 个 0 个能开),只用首页 |
| bestwebsite.gallery | ✓ 但列表是 Astro 静态页,`/sites/` 链接格式不稳定 | 未接入 | — |
| minimal.gallery | ✓ | `/websites/`、`/websites/page/N/` 列表页直接带外链(`class="site-button" title="Visit website"`),每页 23 个,共 132 页;`--source minimal --pages 1-6` | 极简 / 排版类为主,行业靠标题猜 |
| onepagelove.com | ✓ | 外链在详情页,还没接入 | — |
| typewolf.com、sitesee.co、csswinner.com、commerce.design、ecomm.design | ✓ | 已接入(见 scout.mjs);typewolf 只有当天一页 9 个,commerce / ecomm 是电商专站;**功能区模式下命中率极低**(2026-11-08 commerce.design 21 站 0 块 ≥85,多是大众电商模板化区块),只有 typewolf 偶有好站(dirtyvine) | — |
| navbar.gallery | ✓ | 首页直接列外链(Framer 站,翻页靠 JS,只有首页 14 个);`--source navbar` 或 `--section 导航栏` | 导航栏专门收录,候选带 `sections: ["导航栏"]` |
| footer.design | ✓ | 首页 + `/sites/<slug>` 详情页都直接列外链(详情页还列同类站,一轮约 70 个);`--source footer` 或 `--section 页脚` | 页脚专门收录,`sections: ["页脚"]` |
| saaslandingpage.com 分类页 | ✓ | `/pricing/`、`/faq/`、`/testimonials/`(+ `/page/N/`),列表里的外链是**带那个区块的具体页面**(xxx.com/pricing);`--source saas:pricing` 或 `--section 价格表` | `sections` 按分类页定;一律 SaaS |
| landingfolio.com、saasframe.io | ✓ 但区块库靠 JS 渲染,HTML 里只有赞助商外链 | 未接入 | — |
| nicelydone.club、landing.love | ✗ 403 | — | — |
| awwwards.com | ✗ 连接被重置 | — | — |
| land-book.com、lapa.ninja、landing.love | ✗ 403 | — | — |
| siteinspire.com | ✗ 429 | — | — |
| godly.website | ✗ 跳到 recent.design,域名解析不了 | — | — |
| cssdesignawards.com | ✗ 502 | — | — |

本机(非云端)跑的时候上面 ✗ 的可能是通的,想接新来源就在 `scout.mjs` 加一个分支:列表页 → 详情页 → `outbound()` 取第一个站外链接。

## 行业猜测只是线索

`lib.mjs` 的 `guessIndustry()` 用标题 / 标签 / 域名的关键词猜行业,用来按仓库缺口排序。最终的分类由 Claude 在初筛(`screen.mjs`)的缩略图和页面内容上定,写进子代理 brief 里;猜错不要紧。

## 实测命中率(2026-11-04,按 rubric 75 分线)

- httpster 风格页(typographic / colourful / interactive / non-standard-layout)第 1–6 页命中率最高,每 80–90 个候选约 1–3 个过线;第 7 页以后基本为 0
- httpster 行业页、commerce / ecomm(电商专站)、dark.design:每轮 0–1 个,照片依赖的多
- 照片 / 视频撑起来的站(时装大片、餐厅、酒店)E 项通常 < 13,很难过线;纯排版、色块、图案、CSS 能画的图形最容易高分

## 候选筛选标准(初筛看缩略图时用)

- 要**有自己的视觉语言**:明确的色板、有记忆点的字体或版式、至少一种动效(滚动揭示、走马灯、钉屏擦除、光标效果、3D)。模板站、通用 Bootstrap 风的直接跳过
- 不要:需要登录的、大面积是版权照片且换掉就没了设计感的(时尚大片、摄影师作品集除非版式本身是亮点)、信息流无限滚动的、单页只有一张海报图的
- 优先:仓库里少的行业;同一行业已有的风格尽量不重复(同样是深色 SaaS 就换一个方向)
- 钉屏 / 3D 站可以做,site-to-template 有对应分支,但耗时翻倍,一批里最多放一个

## 功能区模式实测(2026-11-05,按 90 分线)

- saaslandingpage 的 /pricing/、/faq/、/testimonials/ 分类页:外链都能开,但区块本身是标准 SaaS 卡片 + 默认折叠面板,18 个站 0 块过 90,最高 72。**只当补数用,不当主来源**;2026-11-08 又筛 23 站(价格表 + FAQ),仍无一到 85,最高 82(clay、basecamp)。navbar.gallery 则 12 站出 2 块(supaste、consensys),导航栏还是它最稳
- navbar.gallery:14 条导航里 1 条过 90(contentarchitecture.dev);footer.design 列表大、风格杂
- **最好的来源是 queue.json 里审美分 ≥ 70 的整站**(已经知道好看):daylight-health.com 页脚 88、用户评价 85,kal-store.com 页脚 85。功能区模式先对这些站跑 `screen.mjs --sections`,再去专门画廊
- 第一批(S2)用户同意放宽到 85 做 3 块,90 分线不变
- 2026-11-06 全天功能区模式命中率(85 线):dark.design 全量 246 个站里过线 1 块(griflan);minimal.gallery 第 13–20 页 137 个站 3 块;httpster 行业页第 3–5 页死链多(ERR_NAME_NOT_RESOLVED),36 个里能开 17 个,过线 1 块;httpster interactive / non-standard / print / retro 风格页几乎全是单屏站,没有块。**最稳的还是 queue.json 里审美 ≥ 70 的整站**(daylight、kal-store、lamanna、lepuzz、of.domains 都来自这里)。CTA 横幅这一类 400 多个站里没有一块过 80,基本都是「一句话 + 按钮」

