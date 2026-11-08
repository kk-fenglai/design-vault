Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a white services section with a giant display word, a three-row numbered accordion and an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet:
`https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500&family=Noto+Sans+SC:wght@400;500&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "Inter Tight", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --color-ink: #000000;
  --color-paper: #ffffff;
}
html { background: #ffffff; color: #000000; -webkit-font-smoothing: antialiased; }
body { font-family: var(--font-sans); }
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .t-display { line-height: 1.3; }
```
The page around the section is plain #ffffff.

2. Custom CSS Effects:
2a. The "lang-switch" CSS (a small pill group in the section's top-right corner; the active button is solid black):
```css
.lang-switch { position: absolute; right: 0; top: -48px; z-index: 10; display: flex; align-items: center; gap: 4px; padding: 3px; border: 1px solid rgba(0, 0, 0, 0.1); border-radius: 20px; background: #ffffff; }
.lang-switch button { height: 30px; padding: 0 12px; border: 0; border-radius: 20px; background: transparent; color: #000000; font: 400 14px/1 "Inter Tight", "Noto Sans SC", sans-serif; cursor: pointer; transition: background-color 0.7s cubic-bezier(0.65, 0, 0.35, 1), color 0.7s cubic-bezier(0.65, 0, 0.35, 1); }
.lang-switch button[aria-pressed="true"] { background: #000000; color: #ffffff; }
@media (min-width: 1024px) { .lang-switch { top: 12px; } }
```
No other custom effects: no gradients, no shadows, no blur.

3. Main App Structure (`App.tsx`):
- Wrap everything in a `<main>` with exactly these classes: `min-h-screen bg-white px-3 py-[10vh] font-sans text-black lg:px-4`.
- No background layer, no images, no videos.

4. Content Wrapper:
Inside `<main>`, a `<section>` with `relative mx-auto flex max-w-[1408px] flex-col gap-4` holds, in this exact order: the language switch, the display heading, the accordion list.

5. The Services Accordion (the only section):
- Language switch: a `div` with `className="lang-switch"`, `role="group"` and `aria-label="Language"`, holding two `<button type="button">`: `EN` (`data-lang="en"`) and `中文` (`data-lang="zh"`), each with `aria-pressed` set to whether it is the current language. On mobile it sits 48px above the section (inside the top padding) so it never overlaps the heading; from `lg` it sits 12px from the top-right corner.
- Display heading `<h2>` (`t-display text-[70.2px] leading-[0.9] font-medium text-black lg:text-[172.8px]`): "Services".
- Accordion list: a `div` holding three rows. Each row is a `div` with `border-t border-black/10`.
  - Row header: an `<h3>` wrapping a `<button type="button">` with `aria-expanded`, `aria-controls` pointing at the panel id, and classes `grid w-full cursor-pointer grid-cols-4 items-center gap-4 py-4 text-left lg:grid-cols-12 lg:py-6`. Inside, three spans:
    - Number (`hidden text-[48px] leading-[1.1] font-medium text-black lg:col-span-3 lg:block`): "01", "02", "03".
    - Title (`col-span-3 text-[24px] leading-[1.2] font-medium text-black lg:col-span-7 lg:text-[48px] lg:leading-[1.1]`).
    - Icon cell (`col-span-1 flex justify-end text-black lg:col-span-2`) with lucide `Plus` (`strokeWidth={1}`, `className="-m-2.5 size-12 lg:-m-[11px] lg:size-[54px]"`, `aria-hidden`). When the row is open the icon rotates 45deg so it reads as ×.
  - Row panel: `role="region"`, `aria-labelledby` the header button, holding a grid `grid grid-cols-4 gap-x-4 gap-y-12 pt-8 pb-16 lg:grid-cols-12 lg:pt-16 lg:pb-32` with two columns:
    - Left column (`col-span-4 flex flex-col gap-2 lg:col-span-4 lg:col-start-4`): label "How we help" (`text-[14.4px] leading-[1.3] text-black lg:text-[16px]`), a 1px divider `h-px bg-black/10`, then the two paragraphs in a `flex flex-col gap-[1.3em] text-[14.4px] leading-[1.3] text-black lg:text-[16px]` wrapper, each a `<p>`.
    - Right column (`col-span-4 flex flex-col gap-2 lg:col-span-3 lg:col-start-10`): label "What's included" (same classes as the left label), then a `<ul className="flex flex-col">` of five `<li>`, each an `<a href="#">` with `flex items-center justify-between border-t border-black/10 py-2 text-[14.4px] leading-[1.3] text-black lg:text-[16px]` holding the item text and a 6px dot `<span className="size-1.5 shrink-0 rounded-[20px] bg-black" aria-hidden="true" />`.
  - Rows, in order:
    - 01 "Brand". Paragraphs: "Our brand team turns a loose set of ideas into an identity people remember. We start with research and workshops, then shape the name, the voice, the logo and the visual system, and test every piece in real layouts before anything goes to print or to screen." / "Each identity ships with plain-spoken guidelines and ready-to-use files, so your own team can keep the brand consistent long after our part is done." Items: Naming & Brand Voice, Logo & Identity Systems, Packaging, Art Direction, Brand Guidelines.
    - 02 "Engineering". Paragraphs: "Our engineers build fast, accessible websites and web apps on top of a design system your team can extend. We write readable front-end code, connect it to the CMS you prefer and hold to a performance budget from the first commit to launch day." / "After launch we stay on to monitor, fix and improve, so the site keeps getting quicker instead of slowly wearing out." Items: Front-end Builds, Headless CMS Setup, Design Systems, Motion & Interaction, Performance Audits.
    - 03 "Growth & Content". Paragraphs: "We help you find the people your product is for and give them a reason to stay. That means positioning work, a content plan built around real customer questions, and campaigns measured against numbers you already track." / "Every quarter we review what worked, drop what didn't and plan the next round together with your team." Items: Market Research, Positioning, Content Strategy, Campaign Planning, Copywriting.
- Behaviour: state `open: number | null`, default `0` (the first row is open). Clicking a header opens that row and closes any other; clicking the open row closes it. Only one row is open at a time. The list links are placeholders (`preventDefault`).
- Animation:
  - Enter: none.
  - Scroll reveal: each row `initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.7, ease: [0.65, 0, 0.35, 1] }}`. The heading has no reveal.
  - Accordion: the panel is wrapped in `AnimatePresence initial={false}`; it animates `height: 0, opacity: 0` → `height: "auto", opacity: 1` and back, with `overflow-hidden` and `transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}`. The Plus icon is a `motion.span` animating `rotate: 0` → `45` with the same transition.
  - Hover: none on the rows or list items; only the language buttons change background through their CSS transition.

6. Language (EN / 中文):
- Default language is English. The choice is stored in `localStorage.lang` (`"en"` or `"zh"`; wrap every read and write in try/catch) and mirrored to `<html lang>` as `en` or `zh-CN`.
- Keep the state in a `LangContext` holding `{ lang, setLang }`; `useT()` returns `t(s) => lang === "zh" ? ZH[s] ?? s : s`, and every visible string, `aria-label` included, goes through `t()`. The row data is a function of `t`. The numbers 01–03 are not translated.
- The Chinese dictionary must be exactly this:
```json
{
  "Language": "语言",
  "Services": "服务内容",
  "Brand": "品牌",
  "Engineering": "开发",
  "Growth & Content": "增长与内容",
  "How we help": "我们怎么做",
  "What's included": "服务包含",
  "Our brand team turns a loose set of ideas into an identity people remember. We start with research and workshops, then shape the name, the voice, the logo and the visual system, and test every piece in real layouts before anything goes to print or to screen.": "品牌团队把一堆零散的想法，梳理成让人记得住的品牌形象。我们从调研和工作坊开始，接着打磨名称、语气、标志和视觉系统，每一处都先放进真实版面里检验，再交付印刷或上线。",
  "Each identity ships with plain-spoken guidelines and ready-to-use files, so your own team can keep the brand consistent long after our part is done.": "每套品牌都附带一份讲得明白的规范和可直接使用的文件。我们的工作结束后，你的团队也能让品牌始终保持一致。",
  "Naming & Brand Voice": "命名与品牌语气",
  "Logo & Identity Systems": "标志与识别系统",
  "Packaging": "包装设计",
  "Art Direction": "艺术指导",
  "Brand Guidelines": "品牌规范",
  "Our engineers build fast, accessible websites and web apps on top of a design system your team can extend. We write readable front-end code, connect it to the CMS you prefer and hold to a performance budget from the first commit to launch day.": "工程团队在一套可扩展的设计系统上，搭建加载快、无障碍的网站和网页应用。我们写易读的前端代码，接入你习惯的 CMS，从第一次提交到上线当天都守住性能预算。",
  "After launch we stay on to monitor, fix and improve, so the site keeps getting quicker instead of slowly wearing out.": "上线之后我们继续值守，监控、修复、优化，让网站越用越快，而不是慢慢老化。",
  "Front-end Builds": "前端开发",
  "Headless CMS Setup": "无头 CMS 搭建",
  "Design Systems": "设计系统",
  "Motion & Interaction": "动效与交互",
  "Performance Audits": "性能审查",
  "We help you find the people your product is for and give them a reason to stay. That means positioning work, a content plan built around real customer questions, and campaigns measured against numbers you already track.": "我们帮你找到产品真正的用户，并给他们留下来的理由：做好定位，围绕客户真实提出的问题规划内容，再用你已经在看的数据衡量每一次推广。",
  "Every quarter we review what worked, drop what didn't and plan the next round together with your team.": "每个季度，我们和你的团队一起复盘：保留有效的，砍掉无效的，再规划下一轮。",
  "Market Research": "市场调研",
  "Positioning": "品牌定位",
  "Content Strategy": "内容策略",
  "Campaign Planning": "推广规划",
  "Copywriting": "文案撰写"
}
```

7. Responsive Notes:
- Below `lg`: the header grid has 4 columns, the number is hidden, the title takes 3 columns and the icon 1; the panel stacks into one column (left column above the list) with a 48px row gap; the heading is 70.2px; side padding is 12px.
- From `lg`: 12-column grid with 16px gaps, number in columns 1–3, title in 4–10, icon in 11–12; panel left column in 4–7, list in 10–12.
- Respect `prefers-reduced-motion`: skip the reveal and make the accordion instant.

8. Design Constraints (do not deviate):
- Use only #000000, #ffffff and rgba(0, 0, 0, 0.1) (lines). No accent color, no grey text.
- Do not add box-shadows, gradients, blurs, cards or background fills; rows are separated only by the 1px `border-black/10` lines.
- Use only font weights 400 and 500: 500 for the display word, numbers and row titles, 400 for everything else.
- The list markers are 6px black dots; do not replace them with arrows or icons.
- Do not add a hover effect to the rows or list items, and do not add images, buttons, badges or copy that are not listed above.
