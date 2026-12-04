# Jack: a dark 3D creator portfolio with a magnetic portrait

Build a single-file, five-section portfolio landing page for a fictional 3D creator, Jack, with an EN / 中文 language switch at the right end of the navigation bar. The page is near-black (#0C0C0C) and set entirely in Kanit. A giant steel-gradient "HI, I'M JACK" fills the first screen behind a 3D cartoon portrait that drifts toward the cursor. Below it, two rows of animated website previews slide in opposite directions as you scroll, an "About me" paragraph lights up letter by letter, a white "Services" sheet lists five numbered services, and three project cards stick and stack on top of each other, each one shrinking slightly as the next arrives.

Plain HTML, CSS and vanilla JS in one file, no framework, no build step. Tailwind-style breakpoints, mobile first: sm 640px, md 768px, lg 1024px.

---

## 1. Scene and scale

- Section order: Hero, Marquee, About, Services, Projects. No footer.
- Page title "Jack — 3D Creator".
- Everything sits inside one `<main>` with `overflow-x: clip`; `html`, `body` and `main` all have background #0C0C0C.

## 2. Media (must be exactly these URLs)

Portrait (1450×1570 transparent PNG):
`https://shrug-person-78902957.figma.site/_components/v2/d24c01ad3a56fc65e942a1f501eb73db42d7cf9a/Rectangle_40443.81459862.png`

About decorations (transparent PNGs), prefix `https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/`:
- moon: `moon_icon.11395d36.png` (714×714)
- 3D object (smiley ring): `p59_1.4659672e.png` (420×446)
- lego brick: `lego_icon-1.703bb594.png` (708×862)
- 3D group (cursor arrow): `Group_134-1.2e04f3ce.png` (688×676)

Marquee GIFs, 20 of them, in this order, prefix `https://motionsites.ai/assets/`:
1. `hero-space-voyage-preview-eECLH3Yc.gif`
2. `hero-codenest-preview-Cgppc2qV.gif`
3. `hero-vex-ventures-preview-BczMFIiw.gif`
4. `hero-stellar-ai-v2-preview-DjvxjG3C.gif`
5. `hero-asme-preview-B_nGDnTP.gif`
6. `hero-transform-data-preview-Cx5OU29N.gif`
7. `hero-vitara-preview-Cjz2QYyU.gif`
8. `hero-terra-preview-BFjrCr7T.gif`
9. `hero-skyelite-preview-DHaZIgUv.gif`
10. `hero-aethera-preview-DknSlcTa.gif`
11. `hero-designpro-preview-D8c5_een.gif`
12. `hero-stellar-ai-preview-D3HL6bw1.gif`
13. `hero-xportfolio-preview-D4A8maiC.gif`
14. `hero-orbit-web3-preview-BXt4OttD.gif`
15. `hero-nexora-preview-cx5HmUgo.gif`
16. `hero-evr-ventures-preview-DZxeVFEX.gif`
17. `hero-planet-orbit-preview-DWAP8Z1P.gif`
18. `hero-new-era-preview-CocuDUm9.gif`
19. `hero-wealth-preview-B70idl_u.gif`
20. `hero-luminex-preview-CxOP7ce6.gif`

Project images: every URL has the shape
`https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_<ID>.png&w=1280&q=85`
with these IDs (col1 top, col1 bottom, col2):
- 01 Nextlevel Studio: `055344_5eff02e0-87a5-41ce-b64f-eb08da8f33db`, `055431_11d841fd-8b41-46a5-82e4-b04f2407a7d8`, `055451_e317bf2d-28d4-48cc-86b0-6f72f25b6327`
- 02 Aura Brand Identity: `055654_911201c5-36d9-4bc6-bac7-331adfce159f`, `055723_5ceda0b8-d9c2-4665-b2e3-83ba19ba76d1`, `055753_adc5dcbd-a8e6-49c0-b43a-9b030d835cea`
- 03 Solaris Digital: `055759_963cfb0b-4bd1-4b0f-9d0a-09bd6cf95b2f`, `060108_438f781a-9846-4dcc-89ab-c4e6cb830f5b`, `055818_9d062121-ad7e-46b9-999a-1a6a692ef1ee`

## 3. Global styles

- Google Fonts: Kanit 300–900 and Noto Sans SC 300, 500, 900. Body font stack `'Kanit', 'Noto Sans SC', sans-serif`, color #D7E2EA, antialiased.
- Reset: `*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0 }`; `[hidden] { display: none !important }`; links inherit color with no underline; images `display: block`.
- Easing token `--ease: cubic-bezier(.25, .1, .25, 1)`.
- `.hero-heading`: `background: linear-gradient(180deg, #646973 0%, #BBCCD7 100%)`, `-webkit-background-clip: text`, `background-clip: text`, `-webkit-text-fill-color: transparent`.
- `.big` (section headings): weight 900, uppercase, line-height 1, letter-spacing −0.025em, centered, `font-size: clamp(3rem, 12vw, 160px)`.

## 4. Reusable pieces

**FadeIn.** Class `.fade` with per-element CSS variables `--x` (default 0), `--y` (default 30px), `--delay` (default 0s) and `--d` (duration, default .7s). Start at opacity 0 and `translate3d(var(--x), var(--y), 0)`; transition opacity and transform over `--d` with `--ease` and `--delay`. One IntersectionObserver (`rootMargin: "50px"`, `threshold: 0`) adds `.in` (opacity 1, transform none) and unobserves, so each plays once.

**Contact button** (`a.contact`, label "Contact Me"): pill, white text, weight 500, uppercase, letter-spacing .1em, nowrap. Background `linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)`; box-shadow `0 4px 4px rgba(181,1,167,.25), 4px 4px 12px #7721B1 inset`; `outline: 2px solid #fff; outline-offset: -3px`. Padding 12px 32px, 12px/16px text; sm 14px 40px, 14px/20px; md 16px 48px, 16px/24px. Hover `filter: brightness(1.12)` over .2s.

**Live Project button** (`a.live`): pill, 2px solid #D7E2EA border, #D7E2EA text, weight 500, uppercase, letter-spacing .1em. Padding 12px 32px, 14px/20px; sm 14px 40px, 16px/24px. Hover background rgba(215,226,234,.1) over .2s.

**Magnet.** A wrapper `.magnet` (`will-change: transform`) with padding 150 and strength 3. On window `mousemove`, read the wrapper's rect; if the cursor is within half the width plus 150px horizontally and half the height plus 150px vertically of its centre, set `transition: transform 0.3s ease-out` and `transform: translate3d((x − cx) / 3 px, (y − cy) / 3 px, 0)`. When the cursor leaves, set `transition: transform 0.6s ease-in-out` and `translate3d(0,0,0)`.

## 5. Hero

- `section.hero`: relative, `height: 100vh` (then `100svh`), flex column, `overflow-x: clip`.
- **Nav** (`.fade`, `--y: -20px`): flex, `justify-content: space-between`, centered items, padding 24px 24px 0 (md 32px 40px 0). Four links About → `#about`, Price → `#services`, Projects → `#projects`, Contact → `#contact`, then the language switch (section 8) as the fifth item. Links: #D7E2EA, weight 500, uppercase, letter-spacing .05em, 14px/20px (md 18px/28px, lg 22.4px/28px); hover opacity .7 over .2s.
- **Heading** inside `.hwrap` (overflow hidden; margin-top 24px, sm 16px, md −20px): `h1.hero-heading.fade` (`--y: 40px`, `--delay: .15s`) with text `Hi, i&apos;m jack`. Weight 900, uppercase, letter-spacing −0.025em, line-height 1, nowrap, width 100%, centered. Size 14vw, sm 15vw, md 16vw, lg 17.5vw.
- **Bottom bar** `.hbar`: relative, z-index 20, `margin-top: auto`, flex, space-between, align end, gap 16px, padding 0 24px 28px (sm bottom 32px, md 0 40px 40px).
  - Left `p.fade` (`--y: 20px`, `--delay: .35s`): "a 3d creator driven by crafting striking and unforgettable projects", #D7E2EA, weight 300, uppercase, letter-spacing .025em, line-height 1.375, `font-size: clamp(.75rem, 1.4vw, 1.5rem)`, max-width 160px (sm 220px, md 260px).
  - Right `div.fade` (`--y: 20px`, `--delay: .5s`) holding the Contact button, href `#contact`.
- **Portrait** `.portrait`: absolute, z-index 10, `left: 50%`, width 280px (sm 360, md 440, lg 520). Mobile: `top: 50%; transform: translate(-50%, -50%)`. sm and up: `top: auto; bottom: 0; transform: translateX(-50%)`. Inside: `div.fade` (`--y: 30px`, `--delay: .6s`) → `div.magnet` → the portrait `<img>` (width 100%, height auto, width/height attributes 1450×1570, `fetchpriority="high"`, alt "Jack, 3D portrait").

## 6. Marquee

- `section.marquee` (aria-label "Recent work"): background #0C0C0C, padding 96px 0 40px (sm top 128px, md top 160px), flex column, gap 12px, overflow hidden.
- Two `.row` tracks: flex, gap 12px, `width: max-content`, `will-change: transform`. Row 1 holds GIFs 1–11, row 2 holds GIFs 12–20; each list is repeated three times.
- Tiles: `<img loading="lazy" decoding="async" width="420" height="270" alt="">`, 420×270, radius 16px, `object-fit: cover`, `flex: none`, placeholder background #16181b.
- On a passive `scroll` listener (and on resize and load): `offset = (scrollY − marqueeTop + innerHeight) × 0.3`, where marqueeTop is the section's document top. Row 1: `translate3d(calc(-33.3333% + (offset − 200)px), 0, 0)`, so it moves right as you scroll down. Row 2: `translate3d(calc(-33.3333% − (offset − 200)px), 0, 0)`, so it moves left. The −33.3333% starts each track on its middle copy so no empty edge ever shows.

## 7. About

- `section.about#about`: relative, `min-height: 100vh`, flex column, centered both ways, gap 64px (sm 80, md 96), padding 80px 20px (sm 80px 32px, md 80px 40px).
- **Corner decorations**, absolute, `height: auto`, no pointer events, `alt=""`, each a `.fade` with `--d: .9s` and `--y: 0px`:
  - moon: width 120px (sm 160, md 210), top 4%, left 1% (sm 2%, md 4%); `--x: -80px`, `--delay: .1s`.
  - 3D object: width 100px (sm 140, md 180), bottom 8%, left 3% (sm 6%, md 10%); `--x: -80px`, `--delay: .25s`.
  - lego: width 120px (sm 160, md 210), top 4%, right 1% (sm 2%, md 4%); `--x: 80px`, `--delay: .15s`.
  - 3D group: width 130px (sm 170, md 220), bottom 8%, right 3% (sm 6%, md 10%); `--x: 80px`, `--delay: .3s`.
- `.copy`: flex column, centered, gap 40px (sm 56, md 64).
  - `h2.big.hero-heading.fade` (`--y: 40px`): "About me".
  - `p.reveal#reveal`: "With more than five years of experience in design, i focus on branding, web design, and user experience, i truly enjoy working with businesses that aim to stand out and present their best image. Let's build something incredible together!" #D7E2EA, weight 500, centered, line-height 1.625, max-width 560px, `font-size: clamp(1rem, 2vw, 1.35rem)`, relative, z-index 1.
- `div.fade#contact` holding the Contact button.

**Character reveal.** Tokenise the text with `/\s+|[㐀-鿿][　-〿＀-￯]*|[^\s㐀-鿿]+/g`: whitespace becomes a plain space; every other token becomes `<span class="w">` (inline-block, nowrap) so Latin words never break, while each Chinese character (with any trailing full-width punctuation) is its own token and wraps freely. Inside a token every character is `<span class="c">` (relative, inline-block) holding `<i>` (the character, `visibility: hidden`, keeps the layout) and `<b aria-hidden="true">` (the same character, absolute at 0,0, weight inherit, starting opacity .2). The paragraph gets `aria-label` with the full text. On scroll: `p = clamp01((innerHeight × .8 − rect.top) / (rect.height + innerHeight × .6))`, which is Framer's `['start 0.8', 'end 0.2']`; for character i of n, `opacity = .2 + .8 × clamp01((p − i/n) × n)`, three decimals.

## 8. Language switch

`<div class="lang" role="group" aria-label="Language">` with `<button type="button" data-lang="en" aria-pressed="true">EN</button>` and `<button type="button" data-lang="zh" aria-pressed="false">中文</button>`. Flex, gap 2px, padding 3px, pill, `box-shadow: inset 0 0 0 1px rgba(215,226,234,.28)`. Buttons: padding 5px 9px, pill, 11px weight 500, line-height 1, letter-spacing .06em, #D7E2EA, opacity .6, transitions .2s; hover and focus-visible opacity 1 (focus-visible outline 2px #B600A8, offset 2px); pressed: opacity 1, background #D7E2EA, text #0C0C0C.

## 9. Services

- `section.services#services`: background #FFFFFF, color #0C0C0C, top radius 40px (sm 50, md 60), padding 80px 20px (sm 96px 32px, md 128px 40px).
- `h2.big.fade` (`--y: 40px`) "Services", color #0C0C0C, margin-bottom 64px (sm 80, md 112).
- `.list`: max-width 64rem, centered. Five `.item.fade` rows with `--delay: i × 0.1s`: flex, centered, gap 24px (sm 40, md 56), padding 32px 0 (sm 40, md 48), border-top 1px rgba(12,12,12,.15); the last also has the same border-bottom.
  - `.num`: "01" to "05", weight 900, line-height 1, `font-size: clamp(3rem, 10vw, 140px)`, `flex: none`, color #0C0C0C.
  - Right block: `h3` weight 500, uppercase, `clamp(1rem, 2.2vw, 2.1rem)`, line-height 1.2; `p` weight 300, line-height 1.625, max-width 42rem, `clamp(.85rem, 1.6vw, 1.25rem)`, opacity .6, margin-top 8px.
- Items, verbatim:
  1. 3D Modeling: "Creation of detailed objects, characters, or environments tailored to specific client needs, ideal for games, products, and visualizations."
  2. Rendering: "High-quality, photorealistic renders that showcase designs with custom lighting, textures, and materials to bring concepts to life."
  3. Motion Design: "Dynamic animations and motion graphics that add energy and storytelling to brands, products, and digital experiences."
  4. Branding: "Crafting cohesive visual identities — from logos to full brand systems — that communicate a clear and memorable presence."
  5. Web Design: "Designing clean, modern, and conversion-focused websites with attention to layout, typography, and user experience."

## 10. Projects

- `section.projects#projects`: relative, z-index 10, background #0C0C0C, top radius 40px (sm 50, md 60), margin-top −40px (sm −48, md −56) so it overlaps the white sheet, padding 80px 20px 96px (sm sides 32px, md 128px 40px).
- `h2.big.hero-heading.fade` (`--y: 40px`) "Project" (singular), margin-bottom 48px (md 64).
- `.stack`: max-width 80rem, centered. For each project i of 3: `.slot` (height 85vh, flex, centered) → `.sticky` (`position: sticky; top: 96px`, md 128px; width 100%; height max-content) → `article.card` with inline `top: i × 28px`.
- `.card`: relative, `transform-origin: top center`, 2px solid #D7E2EA border, background #0C0C0C, radius 40px (sm 50, md 60), padding 16px (sm 24, md 32), `will-change: transform`.
- **Top row** `.ctop`: flex, wrap, align end, space-between, gap 16px, padding 0 8px 16px (md 0 16px 24px).
  - `.ctitle` (flex, align end, gap 16px, md 24px): `.num` "01" to "03" in the services number style but color #D7E2EA; then a block with `.cat` (block, weight 300, uppercase, letter-spacing .1em, `clamp(.7rem, 1vw, .95rem)`, opacity .6, margin-bottom 6px) and `h3` (weight 500, uppercase, `clamp(1rem, 2.2vw, 2.1rem)`, line-height 1.1).
  - Live Project button, href `#projects`. Below 640px it wraps under the title.
- **Images** `.grid`: flex, gap 12px (sm 16px). `.col1` is 40% wide, flex column, same gap, holding two images with heights `clamp(130px, 16vw, 230px)` and `clamp(160px, 22vw, 340px)`. `.col2` is 60% wide with one image at height 100%. All images: width 100%, `object-fit: cover`, radius 40px (sm 50, md 60), placeholder #16181b, `loading="lazy"`, alt = project name.
- Projects: 01 "Nextlevel Studio", category "Client"; 02 "Aura Brand Identity", "Personal"; 03 "Solaris Digital", "Client".
- **Stacking scale**, in the same scroll handler: `sp = clamp01(−stackRect.top / (stackRect.height − innerHeight))`; for card i, `target = 1 − (3 − 1 − i) × 0.03` (0.94, 0.97, 1), `start = i / 3`, `t = clamp01((sp − start) / (1 − start))`, `transform: scale(1 + (target − 1) × t)`.

## 11. Load

All FadeIns in the first screen play at once on load: nav (delay 0, from y −20px), heading (.15s, y 40px), left text (.35s, y 20px), contact button (.5s, y 20px), portrait (.6s, y 30px), each .7s with `--ease`. Everything lower plays when it enters the viewport.

## 12. Language (EN / 中文)

- Default English. The choice is stored in `localStorage.lang` ("en" or "zh", reads and writes in try/catch) and restored on load. Switching sets `<html lang>` to "en" or "zh-CN", updates `aria-pressed`, swaps `document.title`, and re-runs the scroll handler.
- Every text element carries `data-t`; its English textContent is the dictionary key. Elements with `data-ta` swap their aria-label (or `alt` on an `<img>`) the same way. The reveal paragraph is re-tokenised in the new language. Brand names Jack, Nextlevel Studio, Aura Brand Identity and Solaris Digital stay in English.
- Chinese type falls back to Noto Sans SC through the font stack. Under `html[lang="zh-CN"]`: nav links, hero text, both buttons and `.cat` get letter-spacing .04em; the hero h1 and `.big` letter-spacing 0; hero h1 `font-size: 12.5vw !important` at every width; `.hwrap` margin-top 16px; hero text line-height 1.6; reveal line-height 1.9; service descriptions line-height 1.8.

The Chinese dictionary must be exactly this:

```json
{
  "Jack — 3D Creator": "Jack · 3D 创作者",
  "Language": "语言",
  "About": "关于",
  "Price": "价格",
  "Projects": "项目",
  "Contact": "联系",
  "Hi, i'm jack": "嗨，我是 Jack",
  "a 3d creator driven by crafting striking and unforgettable projects": "一名 3D 创作者，专注打造醒目又让人过目不忘的作品",
  "Contact Me": "联系我",
  "Jack, 3D portrait": "Jack 的 3D 形象",
  "Recent work": "近期作品",
  "About me": "关于我",
  "With more than five years of experience in design, i focus on branding, web design, and user experience, i truly enjoy working with businesses that aim to stand out and present their best image. Let's build something incredible together!": "我做设计已经五年多，专注品牌、网页设计和用户体验。我很喜欢和想要脱颖而出、展现最好一面的企业合作。一起做点了不起的东西吧！",
  "Services": "服务",
  "3D Modeling": "3D 建模",
  "Creation of detailed objects, characters, or environments tailored to specific client needs, ideal for games, products, and visualizations.": "按客户需求制作精细的物体、角色或场景，适合游戏、产品展示和可视化。",
  "Rendering": "渲染",
  "High-quality, photorealistic renders that showcase designs with custom lighting, textures, and materials to bring concepts to life.": "高品质的写实渲染，用定制的灯光、纹理和材质展示设计，让概念变得真实可感。",
  "Motion Design": "动态设计",
  "Dynamic animations and motion graphics that add energy and storytelling to brands, products, and digital experiences.": "富有节奏的动画和动态图形，为品牌、产品和数字体验注入活力与故事感。",
  "Branding": "品牌设计",
  "Crafting cohesive visual identities — from logos to full brand systems — that communicate a clear and memorable presence.": "打造统一的视觉形象，从标志到完整的品牌体系，传达清晰又令人难忘的气质。",
  "Web Design": "网页设计",
  "Designing clean, modern, and conversion-focused websites with attention to layout, typography, and user experience.": "设计简洁、现代、注重转化的网站，在版式、字体和用户体验上精雕细琢。",
  "Project": "项目",
  "Client": "客户项目",
  "Personal": "个人项目",
  "Live Project": "查看项目"
}
```

## 13. Responsive

- Values per breakpoint are listed inline above. At 390px: the nav fits four links plus the switch on one line; the hero heading is 14vw on one line with the portrait centred vertically; marquee tiles stay 420×270 and run off both edges; the four About decorations shrink to their base widths; the Live Project button wraps under the card title.
- Nothing may scroll horizontally at any width.

## 14. Reduced motion

Under `prefers-reduced-motion: reduce`: `.fade` shows at once with no transition, every reveal character is at full opacity, and the Magnet listener is not attached. The scroll-linked marquee and card scaling stay, because they follow the user's own scrolling.

## 15. Design Constraints

- One accent only, the purple-to-orange gradient, and only on the Contact buttons. No other color fills, no glows elsewhere.
- Headings are steel gradient text on dark sections and flat #0C0C0C on the white sheet. No outlines, no shadows on text.
- No borders except the 2px #D7E2EA card outline, the ghost button and the 1px service dividers.
- No footer, no logo mark, no hamburger menu.
- No carousel arrows or autoplay; every motion is driven by scroll, the pointer or the one-time entrance.

## 16. Acceptance check

- At 1440×900 the first screen shows the nav with the switch at the right, "HI, I'M JACK" across the full width in the grey-to-blue gradient, the portrait standing on the bottom edge in front of it, the small uppercase line at bottom left and the gradient Contact button at bottom right. Moving the pointer near the portrait pulls it toward the cursor by a third of the distance.
- Scrolling down, row 1 slides right and row 2 slides left, with no empty gap at either edge.
- The About paragraph brightens from start to end as it moves from 80% to 20% of the viewport.
- The white Services sheet has 60px top corners and the dark Projects sheet overlaps its bottom by 56px.
- Each project card pins 128px from the top (plus 28px per index); when card 3 arrives, cards 1 and 2 have shrunk to 0.94 and 0.97 and their top edges peek out above it.
- Switching to 中文 changes every text, keeps the hero heading on one line, wraps the Chinese About paragraph normally, and is remembered after a reload.
- No horizontal scroll at 390px, 768px or 1440px.
