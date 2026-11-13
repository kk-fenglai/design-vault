# 第 2 步(续)· 素材来源

原站的图片、视频一律不用。每个需要图的位置(「素材槽位」)换成新素材,来源由用户选。

## 1. 列出素材槽位

从 design-map 的 `sections[].elements` 里把 `kind` 为 image / video / avatar / background 的都列出来,写进 design-map 的 `assets[]`:

```json
{ "slot": "hero", "section": 1, "kind": "image", "ratio": "16:9", "role": "Hero 右侧产品大图",
  "mood": "暖色调、浅景深、桌面上的陶瓷杯,留白多", "keywords": "ceramic mug on wooden table soft light" }
```

- `slot`:短英文名,后面当文件名用(`hero`、`card-1`、`avatar-2`、`bg-video`)
- `mood`:看原站截图写**这张图给人的感觉**(色调、光线、构图、景别),不要写原图的具体内容(不能照着找同一张图)
- `keywords`:英文搜索词,给 Pexels/Unsplash 用
- **头像、团队、评价人照片也算槽位**(`kind: avatar`),放真人照片,不用渐变圆或字母图标(用户 2026-11-13 定,做法见 `taste.md` 第 2 节);logo 墙用虚构 wordmark、小图标用 lucide,照 abstract-rules 的占位表

没有槽位(纯文字/纯渐变的站)就跳过本节。

## 2. 问用户(一次问完)

用 AskUserQuestion 问「素材从哪来」,先用一句话列出槽位(「这个站有 4 个图片位置:Hero 大图 16:9、三张卡片图 4:3」):

| 选项 | 说明 |
|---|---|
| **帮我在网上找**(推荐,有 `PEXELS_API_KEY` 时写 Pexels,没有写 Unsplash) | 我按 mood 搜、拼对照表让你挑 |
| **我自己提供** | 你给一个文件夹路径(或几个文件路径),我从里面挑或按你指定的对应到槽位 |
| **混合** | 你说哪几个自己给,其余我找 |
| **先用渐变占位**(不推荐) | 不放真实图片,照 abstract-rules 的占位表;用户 2026-11-13 验收时嫌这类占位丑,选它的模板上传前通常要返工 |

用户选「我自己提供 / 混合」但没给路径时,接着用普通文字问一句路径,不要猜目录。

## 3A. 网上找

**有 `PEXELS_API_KEY`(优先)**:

```bash
node "C:/Users/davin/.claude/skills/site-to-template/three-hero/scripts/pexels.mjs" "<keywords>" <scratchpad>/assets-pick/<slot> --n 6 --orientation <landscape|portrait|square>
```

每个槽位下 6 张候选 + `sources.json`。用 `three-hero/scripts/sheet.py` 拼成一张对照表(标签写编号 1–6),打开给用户看,让用户按槽位报编号;用户说「你定」就按 mood 挑最接近的。

**没有 key**:用 Playwright 打开 `https://unsplash.com/s/photos/<keywords>?license=free`,或用 WebSearch(`allowed_domains: ["unsplash.com"]`)找到照片页,取 id 后用 `https://unsplash.com/photos/<id>/download` 的 302 跳转拿 `images.unsplash.com/photo-…` 直链(403 是 Unsplash+ 付费图,跳过),加 `?w=1600&q=80&auto=format&fit=crop`;截缩略图拼对照表,同样让用户挑。详细步骤见 `taste.md` 第 2 节。**新模板不再用 picsum.photos**(2026-11-13 整站打不开,人像变空白)。

挑图规则:避开带品牌 logo、可读文字、书名、可识别名人的图;不用原站的图(包括原站也来自 Pexels/Unsplash 的同一张)。

选定后:**图片在模板里直接写图库的完整地址**(`images.pexels.com/photos/…?auto=compress&cs=tinysrgb&w=1600`、`images.unsplash.com/photo-…?w=1600…`),两家都允许直接外链,访客复制源码也能用。来源(作者、原页面、许可)记进 design-map 的 `assets[].credit`,最后写进 README。

## 3B. 用户自己的素材

1. 列出用户给的文件夹里的图片和视频(只看 jpg/jpeg/png/webp/avif/gif/mp4/webm/mov),超过 20 张就先按文件名和尺寸筛,拼对照表给用户看
2. 用户指定对应关系,或者让你按 mood 挑;你挑的要在对照表上标出来让用户确认
3. 提醒一句:**这些素材会随模板公开到 Design Vault,确认你有权公开使用**(自己拍的、自己做的、或许可允许的)。用户确认后再继续
4. 压缩并按槽位比例裁切,放进输出目录的 `assets/`:

```bash
PYTHONUTF8=1 python "C:/Users/davin/.claude/skills/site-to-template/scripts/prep-assets.py" <输出目录>/assets "<文件>=hero@16:9" "<文件>=card-1@4:3" ...
```

图片会变成 `<slot>.webp`(最长边 1920、质量 80);视频原样复制,超过 15MB 会提示压缩。**不改动用户的原文件**。

5. 模板里用**相对路径** `./assets/<slot>.webp` 引用。这时 preview 要打包成 zip 上传(见 upload-guide),prompt.md 和 App.tsx 里同样写 `./assets/<slot>.webp`,并加一句 "Replace with your own image (16:9)",因为访客拿不到这些文件

## 4. 写进 design-map

```json
"assets": [
  { "slot": "hero", "ratio": "16:9", "source": "pexels", "url": "https://images.pexels.com/photos/123/pexels-photo-123.jpeg?auto=compress&cs=tinysrgb&w=1600",
    "credit": "Photo by Jane Doe on Pexels — https://www.pexels.com/photo/123/" },
  { "slot": "card-1", "ratio": "4:3", "source": "user", "url": "./assets/card-1.webp", "credit": "用户提供" },
  { "slot": "card-2", "ratio": "4:3", "source": "placeholder", "placeholder": "gradient-mock-ui" }
]
```

第 3 步写提示词时,每个槽位照 `url` 写 "must be exactly this URL"(spec 第 3 条),`placeholder` 的照占位表写。
