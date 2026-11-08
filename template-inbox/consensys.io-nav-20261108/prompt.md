Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a split two-pill dark nav with a lime logo disc, wipe-in hover pills, dropdown panels and an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet:
`https://fonts.googleapis.com/css2?family=Manrope:wght@400;500&family=Noto+Sans+SC:wght@400;500&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "Manrope", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --color-stage: #121212;
  --color-pill: #1d1d1d;
  --color-ink: #121212;
  --color-lime: #cefd54;
  --color-soft: #b8b8b8;
  --color-paper: #ffffff;
  --color-paper-2: #f6f6f6;
}
html { background: #121212; color: #ffffff; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
```

2. Custom CSS Effects:
Add this exact CSS for the stage glow, the pill wipes, the hide-on-scroll and the light theme:
```css
.stage-glow { position: absolute; border-radius: 50%; pointer-events: none; background: radial-gradient(closest-side, rgba(206,253,84,.09), rgba(206,253,84,0)); }

/* primary pill + secondary pill */
.pill { background-color: #1d1d1d; transition: transform .75s cubic-bezier(.23,1,.32,1), background-color .3s cubic-bezier(.455,.03,.515,.955); }
.nav-expanded .pill { transform: translateY(8px); }
@media (min-width: 768px) { .nav-hidden .pill-primary { transform: translateY(calc(-100% - 32px)); } }

/* menu buttons: dark pill wipes in from the right, chevron slides in */
.menu-btn { position: relative; display: flex; align-items: center; height: 48px; font-size: 13.33px; padding: 0 20px; border-radius: 24px; color: #fff; transition: color .65s cubic-bezier(.16,1,.3,1); }
.menu-btn::before { content: ""; position: absolute; top: 0; right: -2px; width: 0; height: 100%; border-radius: 24px; background: #121212; transition: width .65s cubic-bezier(.16,1,.3,1), left .65s cubic-bezier(.16,1,.3,1), background-color .65s cubic-bezier(.16,1,.3,1); }
.menu-btn:hover::before, .menu-btn[aria-expanded="true"]::before { left: -2px; width: calc(100% + 4px); }
.menu-btn-text { position: relative; opacity: .7; transition: opacity .65s cubic-bezier(.16,1,.3,1); }
.menu-btn:hover .menu-btn-text, .menu-btn[aria-expanded="true"] .menu-btn-text { opacity: 1; }
.menu-btn-icon { position: relative; display: flex; width: 0; overflow: hidden; transition: width .65s cubic-bezier(.16,1,.3,1); }
.menu-btn-icon svg { flex: none; margin-left: 8px; opacity: 0; transition: opacity .65s cubic-bezier(.16,1,.3,1), transform .65s cubic-bezier(.16,1,.3,1); }
.menu-btn:hover .menu-btn-icon, .menu-btn[aria-expanded="true"] .menu-btn-icon { width: 20px; }
.menu-btn:hover .menu-btn-icon svg, .menu-btn[aria-expanded="true"] .menu-btn-icon svg { opacity: 1; }
.menu-btn[aria-expanded="true"] { color: #1d1d1d; }
.menu-btn[aria-expanded="true"]::before { background: #cefd54; }
.menu-btn[aria-expanded="true"] .menu-btn-icon svg { transform: rotate(-180deg); }

/* CTA: lime wipes in from the left, text pill first, arrow disc 200ms later */
.cta-part { position: relative; overflow: hidden; display: flex; align-items: center; justify-content: center; height: 48px; border-radius: 24px; background: #121212; color: #fff; transition: background-color .4s cubic-bezier(.455,.03,.515,.955), color .4s cubic-bezier(.455,.03,.515,.955); }
.cta-part::before { content: ""; position: absolute; top: -2px; left: -2px; width: 0; height: calc(100% + 4px); border-radius: 24px; background: #cefd54; transition: width .65s cubic-bezier(.16,1,.3,1); }
.cta-text::before { transition-delay: .45s; }
.cta-icon::before { transition-delay: .2s; }
.cta-part > * { position: relative; z-index: 1; }
@media (hover: hover) and (min-width: 768px) {
  .cta:hover .cta-part { color: #121212; }
  .cta:hover .cta-part::before { width: calc(100% + 4px); }
  .cta:hover .cta-text::before { transition-delay: 0s; }
}

/* light theme (nav over a light section) */
[data-theme="light"] .pill { background-color: #f6f6f6; }
[data-theme="light"] .menu-btn { color: #121212; }
[data-theme="light"] .menu-btn::before { background: #ffffff; }
[data-theme="light"] .menu-btn[aria-expanded="true"]::before { background: #cefd54; }
[data-theme="light"] .cta-part { background: #ffffff; color: #121212; }
@media (max-width: 767px) {
  [data-theme="light"] .mobile-bar { background-color: #f6f6f6; }
  [data-theme="light"] .burger { background-color: #ffffff; color: #121212; }
}

.menu-btn:focus { outline: none; }
.menu-btn:focus-visible, .cta:focus-visible, .burger:focus-visible { outline: 2px solid #cefd54; outline-offset: 2px; }
@media (prefers-reduced-motion: reduce) {
  .pill, .menu-btn, .menu-btn::before, .menu-btn-icon, .menu-btn-icon svg, .cta-part, .cta-part::before { transition: none; }
}
```

3. Main App Structure (`App.tsx`):
- The page is a preview stage for the nav. Render, in this order: the fixed nav wrapper (section 4), the backdrop (section 5), a stage `<div data-s2t-ignore>` and a filler `<div data-s2t-ignore>`.
- Stage: `<div data-s2t-ignore className="relative min-h-screen overflow-hidden bg-stage">` containing only two glows and the language switch: `<div className="stage-glow right-[-160px] top-[-200px] size-[720px]" />`, `<div className="stage-glow bottom-[-180px] left-[-120px] size-[560px]" />`, and the switch at `absolute right-4 top-4 z-10` (section 6). No hero copy, no images, no 3D.
- Filler: `<div data-s2t-ignore className="h-screen bg-paper" />` (the white section the nav scrolls over).
- No external images or videos.

4. The Navigation:
- Wrapper: `<div data-theme={theme} className={"pointer-events-none fixed inset-x-0 top-3 z-50 px-3 md:top-6 md:px-12" + (hidden ? " nav-hidden" : "") + (openIndex !== null ? " nav-expanded" : "")}>`. It stays fixed 24px from the top (12px below `md`) with 48px side gutters (12px below `md`); this is the same behaviour as a fixed site header.
- Wide screens: the wrapper also gets `style={{ zoom, maxWidth: 1440, marginInline: "auto" }}` with `zoom = width >= 768 && width > 1440 ? Math.min(width, 1920) / 1440 : 1`, so above 1440px the whole nav scales up proportionally (75px tall with 64px gutters at 1920) and stops growing at 1920; on wider screens the 1920px-wide row stays centered.
- Header: `<header ref={headerRef} style={{ transform: \`translateY(${drop}px)\` }} className="pointer-events-auto relative flex h-[60px] items-center justify-between md:h-14">`. `drop = Math.max(0, (window.innerHeight / 2 - (headerHeight / 2 + wrapperTop) * zoom - window.scrollY) / zoom)` (`wrapperTop` is 24 at `md`+, 12 below; `headerHeight` 56 / 60), recomputed on `scroll` and `resize` in `requestAnimationFrame`. At load the header sits in the vertical centre of the stage; scrolling moves it up 1:1 until it reaches 24px from the top, then it stays there. No transition on this transform.
- Scroll behaviour (once stuck, i.e. `drop === 0`):
  - Hide on scroll down: when `scrollY > stickPoint + 200` (`stickPoint = innerHeight / 2 - (headerHeight / 2 + wrapperTop) * zoom`) and the last scroll moved down, set `hidden = true`; any upward scroll sets `hidden = false`. `.nav-hidden .pill-primary` slides the left pill up out of view (0.75s `cubic-bezier(.23,1,.32,1)`, `md`+ only); the right pill stays.
  - Theme: `theme = "light"` while the filler's top edge is above the header's vertical centre (`(wrapperTop + drop + headerHeight / 2) * zoom`), otherwise `"dark"`. Light swaps the pill to #f6f6f6, the inner parts to #ffffff and the text to #121212 (0.3s background transition). The lime logo disc never changes.
  - Close any open dropdown when the page scrolls more than 40px from where it was opened.
- Mobile bar (same element, below `md`): the header itself gets `mobile-bar rounded-[34px] bg-pill p-1 transition-colors duration-300 md:rounded-none md:bg-transparent md:p-0`; when the mobile menu is open use `rounded-none`.
- Left pill: `<div className="pill pill-primary relative z-[3] flex items-center gap-1 rounded-[32px] md:p-1 max-md:!bg-transparent">`
  - Logo disc: `<div className="relative block size-[52px] shrink-0 rounded-[26px] bg-lime md:size-12 md:rounded-[24px]">` wrapping `<a href="#" aria-label="Gridmoor home" className="block size-full">` with this exact SVG (`size-full`):
    ```html
    <svg viewBox="0 0 48 48" fill="#121212"><rect x="14" y="14" width="7" height="20" rx="1"/><rect x="14" y="27" width="20" height="7" rx="1"/><circle cx="30" cy="18" r="4"/></svg>
    ```
  - Menu row: `<nav aria-label="Main" className="hidden items-center gap-1 md:flex">` with four `<button type="button" className="menu-btn" aria-expanded={openIndex === i} onClick={() => toggle(i)}>`; inside each: `<span className="menu-btn-text text-[14px] leading-[1.4] tracking-[0.28px]">{t(label)}</span>` and `<span className="menu-btn-icon"><ChevronDown size={12} strokeWidth={2} /></span>`. Labels exactly: "Platform", "Developers", "Company", "Journal". The button box is 13.33px (`.menu-btn`); the visible text span is 14px.
- Right pill: `<div className="flex items-center gap-1">`
  - CTA: `<a href="#" className="cta pill flex items-center gap-1 rounded-[32px] md:p-1 max-md:!bg-transparent">` holding `<span className="cta-part cta-text h-[52px] whitespace-nowrap px-[22px] text-[15px] tracking-[0.28px] md:h-12 md:px-5 md:text-[14px]"><span>{t("Talk to us")}</span></span>` and `<span className="cta-part cta-icon hidden w-12 md:flex"><ArrowRight size={14} strokeWidth={2} /></span>`. Desktop pill: 175px × 56px, 4px padding, 32px radius, #1d1d1d.
  - Burger (below `md` only): `<button type="button" aria-label="Toggle menu" aria-expanded={mobileOpen} className="burger grid size-[52px] place-items-center rounded-[26px] bg-ink text-white transition-colors duration-300 md:hidden">` with lucide `Menu` (size 22, strokeWidth 1.5), swapped for `X` (same size) when open.
- Hover (desktop): menu button → a #121212 pill wipes in from the right edge to full width (0.65s `cubic-bezier(.16,1,.3,1)`), text opacity 0.7 → 1, the chevron slot opens 0 → 20px so the button grows; CTA → lime fills the text pill from the left and then (200ms later) the arrow disc, both texts turn #121212.
- Animation: enter none; scroll reveal none; no blur, no shadow.
- Desktop dropdown: clicking a menu button sets `openIndex` (click again, the backdrop or Escape closes). The open button turns lime with #1d1d1d text and the chevron rotates −180°; both pills move down 8px. Panel: `<motion.div initial={false} animate={open ? { opacity: 1, clipPath: "inset(0% 0% 0% 0% round 32px)" } : { opacity: 0, clipPath: "inset(0% 0% 100% 0% round 32px)" }} transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }} className="absolute inset-x-0 top-[calc(100%+20px)] hidden rounded-[32px] bg-ink p-8 ring-1 ring-white/[.12] md:block" style={{ visibility: open ? "visible" : "hidden" }}>` containing:
  - `<div className="grid grid-cols-[1fr_1.4fr] gap-10">`: left `<p className="text-[32px] leading-[1.2] tracking-[-0.32px] text-white">{t(label)}</p><p className="mt-3 max-w-[320px] text-[14px] leading-[1.4] text-soft">{t(blurb)}</p>`; right `<ul className="grid grid-cols-2 gap-x-6">` with four `<a href="#" className="flex items-center justify-between border-t border-white/[.12] py-3 text-[16px] text-white/70 transition-colors duration-300 hover:text-white">{t(link)}<ArrowRight size={14} /></a>`.
  - Footer row `<div className="mt-10 flex gap-8 text-[14px] text-soft">`: "GitHub", "LinkedIn", "YouTube" as links with `hover:text-white transition-colors duration-300`.
  - Panel copy:
    - Platform — "Run, sync and observe your services from one control plane." — Edge runtime, Data sync, Observability, Pricing
    - Developers — "Everything you need to ship your first deploy in minutes." — Docs, API reference, Status, Changelog
    - Company — "A small team building the plumbing for fast-moving software." — About, Careers, Press, Contact
    - Journal — "Notes from our engineers, launches and field reports." — Engineering, Product news, Case studies, Events
- Mobile menu (below `md`): the burger toggles `mobileOpen`. Panel directly under the bar: `<motion.div initial={false} animate={{ opacity: mobileOpen ? 1 : 0, y: mobileOpen ? 0 : -8 }} transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }} className="absolute inset-x-0 top-full overflow-y-auto bg-ink px-6 pb-6 pt-6 md:hidden" style={{ maxHeight, visibility: mobileOpen ? "visible" : "hidden" }}>`:
  - Four rows `<a href="#" className="flex items-center justify-between py-1 text-[34px] leading-[1.2] text-soft">{t(label)}<ArrowRight size={18} className="text-white" /></a>` (same four labels).
  - `<ul className="mt-10">` with "GitHub", "LinkedIn", "YouTube" rows: `<a className="flex items-center justify-between border-t border-white/[.12] pb-2 pt-3.5 text-[15px] text-soft">…<ArrowUpRight size={16} /></a>`.
  - Lime band `<div aria-hidden className="mt-8 flex h-16 items-end gap-3 overflow-hidden">`: `w-3 h-full bg-lime`, `w-3 h-full bg-lime`, `w-16 h-full rounded-tl-[64px] bg-lime`, `w-12 h-10 rounded-t-full bg-lime`, and a plus `<div className="relative h-full w-16"><div className="absolute inset-x-0 top-1/2 h-4 -translate-y-1/2 bg-lime" /><div className="absolute inset-y-0 left-1/2 w-4 -translate-x-1/2 bg-lime" /></div>`.
  - `maxHeight = Math.max(200, window.innerHeight - header.getBoundingClientRect().bottom - 12)` px, recomputed when the menu opens and on scroll / resize, so the panel never runs past the bottom of the screen (it scrolls inside).
  - When open, the CTA keeps its place and the bar corners become square.

5. Backdrop:
- `<div aria-hidden onClick={closeAll} className={"fixed inset-0 z-40 bg-black transition-opacity duration-[550ms] " + (anyOpen ? "pointer-events-auto opacity-[.925]" : "pointer-events-none opacity-0")} />` (`anyOpen` = desktop dropdown or mobile menu open).

6. Language (EN / 中文):
- Switch on the stage top-right: `<div role="group" aria-label="Language" className="flex items-center gap-0.5 rounded-full border border-white/25 bg-white/5 p-0.5">` with `<button data-lang="en">EN</button>` and `<button data-lang="zh">中文</button>`, each `h-7 rounded-full px-3 text-[12px] tracking-[0.24px] transition-colors duration-300`; active `bg-white/15 text-white` with `aria-pressed="true"`, inactive `text-white/60 hover:text-white`. Visible at 1440 and at 390.
- Default `en`; store the choice in `localStorage.lang` (wrap reads and writes in try/catch); set `<html lang>` to `en` / `zh-CN` on change.
- `LangContext` holds `{ lang, setLang }`; `useT()` returns `t(s) => lang === "zh" ? ZH[s] ?? s : s`; every visible string and aria-label goes through `t()`.
- The Chinese dictionary must be exactly this:
```json
{
  "Platform": "平台",
  "Developers": "开发者",
  "Company": "公司",
  "Journal": "动态",
  "Talk to us": "联系我们",
  "Gridmoor home": "Gridmoor 首页",
  "Toggle menu": "展开或收起菜单",
  "Main": "主导航",
  "Language": "语言",
  "Run, sync and observe your services from one control plane.": "在同一个控制台里运行、同步和观测你的服务。",
  "Everything you need to ship your first deploy in minutes.": "几分钟内完成第一次部署所需的一切。",
  "A small team building the plumbing for fast-moving software.": "一支小团队，为快速迭代的软件铺设底层管线。",
  "Notes from our engineers, launches and field reports.": "工程师笔记、新品发布和一线实践。",
  "Edge runtime": "边缘运行时",
  "Data sync": "数据同步",
  "Observability": "可观测性",
  "Pricing": "价格",
  "Docs": "文档",
  "API reference": "API 参考",
  "Status": "服务状态",
  "Changelog": "更新日志",
  "About": "关于我们",
  "Careers": "加入我们",
  "Press": "媒体报道",
  "Contact": "联系方式",
  "Engineering": "工程",
  "Product news": "产品动态",
  "Case studies": "客户案例",
  "Events": "活动",
  "Gridmoor · Split Pill Nav": "Gridmoor · 双胶囊导航"
}
```

7. Responsive Notes:
- `md` (768px) and up: left pill (logo disc + four menu buttons, ≈ 460 × 56px) and right pill (CTA, 175 × 56px) sit at the two ends of the 1344px row (48px gutters at 1440); the space between them is empty.
- Below `md`: one full-width #1d1d1d bar (60px tall, 4px padding, 34px radius, 12px from the screen edges) with the 52px logo disc on the left and, on the right, the "Talk to us" pill (#121212, 52px) and the 52px #121212 burger disc; the arrow disc is hidden. The bar starts in the vertical centre of the stage and sticks 12px from the top.
- Respect `prefers-reduced-motion`: pill wipes and hide/show transitions switch off.

8. Design Constraints (do not deviate):
- Use exactly these colors: #121212, #1d1d1d, #cefd54, #b8b8b8, #ffffff, #f6f6f6, #000000 (backdrop only), white at 70% / 60% / 25% / 15% / 12% / 5%, and the 9% lime glow. Do not introduce other colors.
- Lime #cefd54 appears only on the logo disc, the CTA hover fill, the open menu button and the mobile band; never as text color.
- Every nav element is a pill or a disc (24px / 32px / 34px / full radii); do not add square corners except the open mobile bar.
- Do not add backdrop blur, shadows, borders on the pills, or gradients on the nav; the only gradients are the two faint stage glows.
- Only one font weight (400) inside the nav; no uppercase, no bold.
- The two pills stay separate with empty space between them; do not join them into one bar on desktop or add a background behind the full row.
- Do not add a search field, badges, a second CTA or copy beyond those listed.
