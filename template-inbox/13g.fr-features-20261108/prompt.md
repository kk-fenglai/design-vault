Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a near-black features section with a two-line serif headline, outlined sector tags, four tilted color capsules that open into client marks, and an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet:
`https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Spline+Sans:wght@300;400&family=Noto+Serif+SC:wght@400;600&family=Noto+Sans+SC:wght@300;400&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "Spline Sans", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --color-ink: #131313;
  --color-graphite: #2b2b2b;
  --color-rule: #424242;
  --color-fog: #bababa;
  --color-ash: #898989;
  --color-mint: #8ddd8d;
  --color-citron: #e0e055;
  --color-iris: #6066ee;
  --color-orchid: #faaafa;
}
html { background: #131313; color: #ffffff; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .t-head { line-height: 1.3; }
.t-head, .t-label { font-family: "Instrument Serif", "Noto Serif SC", ui-serif, Georgia, serif; font-weight: 400; }
.t-head { letter-spacing: -0.01em; }
.t-label { font-size: 24px; }
.t-em { font-style: italic; }
html[lang="zh-CN"] .t-head { font-weight: 600; }
html[lang="zh-CN"] .t-em { font-style: normal; font-weight: 400; }
```
The `html` background (#131313) is also the page around the section. Typography: the headline (`t-head`) and the four capsule labels (`t-label`) use the serif display face Instrument Serif; everything else (paragraph, tags, small uppercase label, language switch) stays in Spline Sans.

2. Custom CSS Effects:
2a. The "glow field" CSS (section background: one dark-green light pool on the left edge over #131313):
```css
.glow-field {
  background-color: #131313;
  background-image:
    radial-gradient(60% 75% at 0% 45%, rgba(81, 122, 81, 0.42) 0%, rgba(81, 122, 81, 0.12) 45%, rgba(19, 19, 19, 0) 75%),
    radial-gradient(40% 50% at 100% 0%, rgba(81, 122, 81, 0.10) 0%, rgba(19, 19, 19, 0) 70%);
}
```
2b. The "capsule" CSS (each capsule is a 96px-wide pill tilted 18deg, filled with its own color, a soft top highlight, a dark inner shadow and a light inner glow; the 3px outline in the same color reads as a rim):
```css
.capsule {
  --disc: 89.6px;
  position: relative; display: flex; flex-direction: column; justify-content: flex-end; align-items: center; gap: 1.6px;
  width: 96px; height: 373px; padding: 3.2px 6.4px; border-radius: 55.52px; overflow: hidden; cursor: pointer;
  transform: rotate(18deg);
  outline: 3px solid var(--c); outline-offset: 0;
  background-color: var(--c);
  background-image:
    radial-gradient(90% 40% at 35% 8%, rgba(255, 255, 255, 0.28), rgba(255, 255, 255, 0) 70%),
    linear-gradient(180deg, var(--hi) 0%, var(--c) 42%, var(--c) 100%);
  box-shadow: inset 2px 4px 8px rgba(0, 0, 0, 0.5), inset -2px -3px 8px rgba(255, 255, 255, 0.3);
}
.capsule:focus-visible { outline-color: #ffffff; }
.capsule.mint { --c: #8ddd8d; --hi: #b4ecb4; }
.capsule.citron { --c: #e0e055; --hi: #eeee8a; }
.capsule.iris { --c: #6066ee; --hi: #8a8ff3; }
.capsule.orchid { --c: #faaafa; --hi: #fcc8fc; }
.disc {
  flex: none; display: flex; align-items: center; justify-content: center;
  width: var(--disc); height: var(--disc); border-radius: 50%; background: #131313; color: #ffffff;
  box-shadow: 2px 4px 8px rgba(0, 0, 0, 0.5), inset -1px 2px 6px rgba(255, 255, 255, 0.5);
  transform: translateY(calc(4 * (var(--disc) + 1.6px)));
  transition: transform 0.45s cubic-bezier(0.2, 0.7, 0.2, 1), opacity 0.3s ease-out;
}
.capsule[aria-pressed="true"] .disc { transform: translateY(0); }
.capsule[aria-pressed="true"] .disc.arrow { transform: translateY(-160px); opacity: 0; }
.capsule .disc:nth-child(3) { transition-delay: 0.04s; }
.capsule .disc:nth-child(4) { transition-delay: 0.08s; }
.capsule .disc:nth-child(5) { transition-delay: 0.12s; }
@media (max-width: 1023px) { .capsule { --disc: 72px; width: 80px; height: 300px; } }
@media (prefers-reduced-motion: reduce) { .disc { transition: none; } }
```
The five discs inside a capsule are, in DOM order: the arrow disc (`disc arrow`) followed by four client-mark discs. At rest every disc is shifted down by four disc heights, so only the arrow disc shows at the bottom of the capsule and the four marks sit hidden below it; when the capsule is open the arrow disc slides up 160px and fades out while the four marks rise into the capsule.

3. Main App Structure (`App.tsx`):
- Wrap the page in a `<main>` with exactly these classes: `relative min-h-screen bg-ink py-[10vh] font-sans text-white`. The `py-[10vh]` space above and below shows the #131313 page around the section.
- No external images or videos anywhere; the capsules are drawn with the CSS above and the client marks are inline SVG.

4. Content Wrapper:
Inside `<main>` place one `<section>` (the features section below) at full width. Keep the open capsule in React state: `const [open, setOpen] = useState<number | null>(null)`; clicking a capsule sets `open` to its index, clicking the open capsule again sets it back to `null`. Only one capsule is open at a time.

5. The Features Section (`<section>`):
- Container: `glow-field relative overflow-hidden px-3 py-[85px] lg:px-[89px] lg:py-[89px]`
- Language switch (top-right corner of the section): a `div` with `role="group"` and `aria-label="Language"` and classes `absolute right-3 top-3 z-10 flex gap-1 rounded-[12px] border border-graphite bg-ink/70 p-1 lg:right-6 lg:top-6`, holding two buttons `EN` (`data-lang="en"`) and `中文` (`data-lang="zh"`), each `h-9 rounded-[8.96px] px-3 text-[13px] font-light uppercase tracking-[0.04em] transition-colors duration-300`; the active one is `bg-graphite text-white`, the other `bg-transparent text-fog hover:text-white`.
- Layout: inner wrapper `flex flex-col gap-14 lg:flex-row lg:items-center lg:justify-between lg:gap-0`; left column `w-full lg:w-[511px]`, right column `w-full lg:w-1/2`.
- Animation:
  - Enter: none.
  - Scroll reveal (left column): the heading, the paragraph and the sectors block each use `initial={{ opacity: 0, x: 33, y: 33, rotate: 0.93, scale: 1.023 }} whileInView={{ opacity: 1, x: 0, y: 0, rotate: 0, scale: 1 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.8, ease: "easeOut", delay: 0 / 0.1 / 0.2 }}` (delays 0, 0.1 and 0.2 in that order). The tags fade in `initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}` with `duration: 0.6`, staggered 0.08s per tag. The capsule column has no scroll reveal.
  - Hover: none on the capsules, discs, tags or labels; only the language buttons change text color.
  - Click: capsule open / close as described in 2b (0.45s transform, 0.3s fade, 0.04s stagger on the marks). When the tag list changes, each new tag fades in over 0.4s, staggered 0.05s.
- Content, left column:
  - Heading `<h2>` (`t-head text-[30.5px] leading-[1] font-normal lg:text-[44.48px]`): "Brand identity" followed by a space and a `<span className="t-em">` with "in service of new ideas". The `t-head` rule sets it in Instrument Serif and `t-em` turns the second phrase italic (in Chinese: Noto Serif SC 600, with the second phrase upright at 400). It wraps to two lines at 1440px.
  - Paragraph (`mt-[26px] text-[14.8px] leading-[1.3] font-light text-fog lg:text-[16px]`): "For more than ten years we have helped innovators and B2B teams build the brand they actually need. Knowing how each of these markets works shapes the way we structure our offers, so every project ships as a complete, working identity rather than a loose set of files."
  - Sectors block (`mt-[60px] lg:mt-[89px]`):
    - Label (`text-[13.28px] leading-[1.2] font-light uppercase text-fog`): "Sectors our clients work in:"
    - Tag list (`mt-[27px] flex max-w-[400px] flex-wrap gap-[10.67px]`), each tag a `div` with `rounded-[8px] border border-rule px-[26.7px] py-[8px] text-[13.28px] leading-[1.2] font-light text-ash backdrop-blur-[2px]`. The list shows a different set depending on `open`:
      - `null`: Growth, Marketing, Real estate, Consulting
      - 0 (SaaS): AI, Marketing, Automation, Growth, Business tools
      - 1 (Start-ups): Fintech, Health, Mobility, Climate
      - 2 (Agencies): Design, Media, Events, Recruiting
      - 3 (Impact firms): Education, Energy, Food, Social impact
- Content, right column:
  - Capsule row: `grid grid-cols-2 justify-items-center gap-x-6 gap-y-12 lg:flex lg:justify-center lg:gap-16`. Four items, each `flex w-24 flex-col items-center lg:w-24` holding a capsule and its label:
    - Capsule: a `<button type="button">` with `className="capsule {mint|citron|iris|orchid}"`, `aria-pressed={open === i}` and `aria-label="Show {label} clients"` (for example "Show SaaS clients"). Inside, five discs:
      - Arrow disc: `<span className="disc arrow">` with lucide `ArrowUp` (`size={36} strokeWidth={2}`).
      - Four mark discs: `<span className="disc" aria-hidden="true">` each holding one 40×40 inline SVG mark, `stroke="#ffffff" stroke-width="2.5" fill="none"`, in this order for every capsule: ring `<circle cx="20" cy="20" r="13"/>`; triangle `<path d="M20 7 L33 31 H7 Z"/>`; plus `<path d="M20 6 V34 M6 20 H34"/>`; stacked bars `<path d="M8 12 H32 M8 20 H26 M8 28 H20"/>`.
    - Label (`mt-[33px] w-24 -translate-x-[min(40px,calc(25vw-60px))] border-t border-graphite pt-[10px] t-label leading-[1] text-white lg:-translate-x-[52px]`; `t-label` is the 24px Instrument Serif rule from section 1; the `min()` shift keeps the labels on the same 12px left edge as the text on phones): "SaaS", "Start-ups", "Agencies", "Impact firms" (the last one wraps to two lines).
    - Colors in order: mint, citron, iris, orchid.

6. Language (EN / 中文):
- Default language is English. The choice is stored in `localStorage.lang` (`"en"` or `"zh"`; wrap every read and write in try/catch) and mirrored to `<html lang>` as `en` or `zh-CN`.
- Keep the state in a `LangContext` holding `{ lang, setLang }`; `useT()` returns `t(s) => lang === "zh" ? ZH[s] ?? s : s`, and every visible string, `aria-label` included, goes through `t()`. The tag sets and labels are functions of `t`.
- The Chinese dictionary must be exactly this:
```json
{
  "Language": "语言",
  "Brand identity": "品牌形象",
  "in service of new ideas": "为创新而生",
  "For more than ten years we have helped innovators and B2B teams build the brand they actually need. Knowing how each of these markets works shapes the way we structure our offers, so every project ships as a complete, working identity rather than a loose set of files.": "十多年来，我们陪伴创新团队和 B2B 企业，打造他们真正需要的品牌。我们熟悉这些行业的运作方式，并以此规划服务内容，让每个项目交付的都是一套完整、能直接用起来的品牌形象，而不是一堆零散的文件。",
  "Sectors our clients work in:": "我们客户所在的行业：",
  "Growth": "增长",
  "Marketing": "营销",
  "Real estate": "房地产",
  "Consulting": "咨询",
  "AI": "人工智能",
  "Automation": "自动化",
  "Business tools": "企业工具",
  "Fintech": "金融科技",
  "Health": "医疗健康",
  "Mobility": "出行",
  "Climate": "气候",
  "Design": "设计",
  "Media": "媒体",
  "Events": "活动",
  "Recruiting": "招聘",
  "Education": "教育",
  "Energy": "能源",
  "Food": "食品",
  "Social impact": "社会影响",
  "SaaS": "SaaS",
  "Start-ups": "初创公司",
  "Agencies": "代理机构",
  "Impact firms": "使命企业",
  "Show SaaS clients": "查看 SaaS 客户",
  "Show Start-ups clients": "查看初创公司客户",
  "Show Agencies clients": "查看代理机构客户",
  "Show Impact firms clients": "查看使命企业客户"
}
```

7. Responsive Notes:
- Below `lg` (1024px): the two columns stack (text first, capsules second); the heading becomes `text-[30.5px]` and the paragraph `text-[14.8px]`; the four capsules form two rows of two (`grid-cols-2`), each capsule 80×300px with 72px discs and the label shifted `-translate-x-[40px]`; the language switch moves to `right-3 top-3` and stays visible.
- Respect `prefers-reduced-motion`: skip the scroll reveals and the disc transitions.

8. Design Constraints (do not deviate):
- Use exactly these colors and no others: #131313, #2b2b2b, #424242, #bababa, #898989, #ffffff, #8ddd8d, #e0e055, #6066ee, #faaafa, plus the two capsule highlight tints (#b4ecb4, #eeee8a, #8a8ff3, #fcc8fc) and the rgba(81, 122, 81) glow. The four capsule colors appear only on the capsules.
- One typeface (Spline Sans) in only two weights: 300 for body, labels and the second heading line, 400 for the first heading line. No bold.
- Text tags are outlined only (1px #424242, 8px radius, no fill); do not give them a background color.
- Shadows exist only inside the capsules and on the discs; text, tags, labels and the section get no shadow.
- No buttons with text other than the EN / 中文 switch; the capsules are the only interactive elements of the section.
- Do not add sections, icons, images, badges or copy that are not listed above.
