Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build an energy consultancy site with a full-width wall of coloured gear tiles, a yellow intro band, a sticky orange sidebar beside an expanding project list, a black footer and an EN / 中文 language switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet: `https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500&family=Noto+Sans+SC:wght@300;400;500&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "Inter", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --color-paper: #f3f4f1;
  --color-ink: #000000;
  --color-sun: #f2cd26;
  --color-ember: #f97101;
}
html, body { overflow-x: clip; }
html { background: #f3f4f1; color: #000000; -webkit-font-smoothing: antialiased; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0 !important; }
html[lang="zh-CN"] .zh-tight { line-height: 1.3 !important; }
```

2. Custom CSS Effects:
Gear tiles: each tile is an inline SVG that is 120% of its grid cell, so neighbours overlap by 10% on each side and the overlaps darken through `mix-blend-mode: multiply`. Tiles build up from the bottom row on load and turn a quarter on hover:
```css
.gear { position: absolute; inset: -10%; width: 120%; height: 120%; mix-blend-mode: multiply; transition: transform 0.7s cubic-bezier(0.4, 0, 0.2, 1); }
.gear:hover { transform: rotate(90deg); }
@keyframes gear-in { from { opacity: 0; transform: scale(0.4) rotate(-90deg); } to { opacity: 1; transform: none; } }
.gear-in { animation: gear-in 0.5s cubic-bezier(0.2, 0.7, 0.2, 1) backwards; }
@media (prefers-reduced-motion: reduce) { .gear-in { animation: none; } .gear, .gear:hover { transition: none; transform: none; } }
```
The gear shape is this exact path (viewBox `0 0 120 120`, `fill="currentColor"`): `M30 0H56V14H64V0H90L120 30V56H106V64H120V90L90 120H64V106H56V120H30L0 90V64H14V56H0V30Z`.
Tile colours by letter: P `#f33f6f`, Y `#f2cd26`, G `#25a333`, B `#00bae5`, O `#f97101`, D `#157a2e`; `.` is an empty cell.

3. Main App Structure (`App.tsx`):
- Wrap the page in a `<main>` with exactly these classes: `min-h-screen bg-paper font-sans text-ink`.
- No background images or videos. Page background is the flat `#f3f4f1`.
- Copy lives in one `ZH` dictionary (section 12); every visible string, `alt`, `aria-label` and `placeholder` goes through `t()`.

4. Content order:
Top bar, Hero gear wall, Intro band, Projects area (sidebar + list), Footer, mobile menu drawer. There is no centred page container; each block sets its own `px-4` gutter.

5. The Top Bar (a plain `<div>`, it holds no navigation links):
- Container: `flex h-[60px] items-center justify-between px-4` (not sticky, scrolls away).
- Animation: none (no entrance, no hover besides the buttons below).
- Content:
  - Logo link (`aria-label="Ventmere home"`, `flex items-center gap-2`): this exact SVG at `size-6`: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 1h4l3 3v4l-3 3H4L1 8V4z"/><path d="M16 1h4l3 3v4l-3 3h-4l-3-3V4z"/><path d="M4 13h4l3 3v4l-3 3H4l-3-3v-4z"/><path d="M16 13h4l3 3v4l-3 3h-4l-3-3v-4z"/></svg>` followed by the wordmark "Ventmere" (`text-[22px] font-medium tracking-[-0.03em]`).
  - Right group `flex items-center gap-4`: tagline "Clear numbers. Honest energy advice." (`hidden text-[18px] font-light tracking-[-0.02em] md:block`), the language switch (section 12), and below `md` a "Menu" text button (`text-[15px] uppercase tracking-[0.02em] md:hidden`) that opens the drawer.

6. The Hero gear wall (`<div>`):
- Container: `pb-8`.
- Mobile tagline above the wall: "Clear numbers. Honest energy advice." (`zh-tight px-4 pb-6 pt-2 text-[26px] font-light leading-[1.1] tracking-[-0.02em] md:hidden`).
- Desktop wall (`role="img" aria-label="Pattern of coloured gear tiles"`): `hidden min-h-[max(824px,calc(100vh-76px))] grid-cols-[repeat(13,minmax(0,1fr))] content-end px-4 md:grid`, the wall is full-bleed (no max width): its height is at least the viewport minus 76px and the 13 columns × 5 rows of `relative aspect-square` cells sit at its bottom, rows top to bottom exactly:
  - `BP.GYPOB.PDYP`
  - `PYPBPGPPOPBPG`
  - `OPDP.PY.PGPOP`
  - `P.PPPBPPP.PPY`
  - `PPGPPPPOPPPPP`
- Mobile wall (same role/label): `grid grid-cols-4 px-4 md:hidden`, 4 columns × 6 rows: `PBPY`, `PPGP`, `YOP.`, `P.PG`, `DPBP`, `PPPO`.
- Each non-empty cell holds `<svg class="gear gear-in" style="color:{hex}; animation-delay:{d}s">` with the gear path. Delay `d = (lastRow - row) * 0.08 + col * 0.03` so the wall assembles from the bottom row, left to right.
- Animation: entrance = `gear-in` above; hover = quarter turn (`.gear:hover`); no scroll reveal.

7. The Intro band (`<section>`):
- Container: `relative bg-sun px-4` with inner `grid w-full grid-cols-12 gap-x-[28.8px] gap-y-6 py-6 md:flex md:justify-between md:gap-14`; both children `col-span-12 md:w-1/2 md:max-w-[608px]` (left block hugs the left edge, right block the right edge; the band is full-bleed at every width).
- Animation: none.
- Left: `<h2>` "Planning low-carbon power systems since 1984." (`zh-tight text-[28px] font-light leading-[1.14] tracking-[-0.02em] md:text-[42px] md:leading-[1.05]`).
- Right: `<p>` "Four decades. 1,800 studies. 90 countries. Ventmere is an independent engineering and policy consultancy for wind, solar and storage. Partner-owned and partner-run, we give governments, utilities and communities plain, checkable advice on their energy and emissions plans, from studios in Hobart, Perth, Auckland and Suva." (`text-[16px] leading-[1.38] tracking-[-0.02em] md:text-[18px] md:font-light md:leading-[1.33]`), then link button "Meet the team" (`btn mt-10 inline-flex h-[33px] w-full items-center justify-center border border-ink bg-sun px-8 text-[11px] uppercase tracking-[0.02em] transition-colors duration-100 ease-in hover:bg-ink hover:text-sun md:w-auto md:text-[14px] md:font-light md:normal-case md:tracking-normal`).

8. The Projects area (`<div class="flex">`):
- Sidebar (`<aside>`, desktop only): `sticky top-0 hidden h-screen shrink-0 flex-col bg-ember transition-[width] duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] md:flex`, width `w-[25vw]` open and `w-[58px]` collapsed. Inner wrapper fades with `transition-opacity duration-300` (`opacity-0 pointer-events-none` when collapsed).
  - Logo row `flex h-16 items-center border-b border-ink px-4` with the same logo as the top bar.
  - `<nav>` with links Projects, Services, Insights, About, each `block border-b border-ink p-4 text-[30px] font-light leading-[1.13] tracking-[-0.02em] transition-colors duration-500 hover:bg-ink hover:text-ember`.
  - Spacer `relative flex-1`, with a toggle `<button aria-label="Toggle menu">` absolutely placed at `absolute right-0 top-1/2 -translate-y-1/2 p-4` holding lucide `ChevronLeft size={22} strokeWidth={1.25}`, rotated `rotate-180` when collapsed (`transition-transform duration-500`). The button stays visible when collapsed.
  - Bottom links Contact, Search, Careers, each `btn block border-t border-ink px-4 py-3 text-[19px] font-light leading-[1.32] tracking-[-0.02em] transition-colors duration-500 hover:bg-ink hover:text-ember`.
- List column `min-w-0 flex-1`:
  - `<h2>` "Projects": `zh-tight bg-ember px-4 py-3 text-[28px] font-light leading-[1.14] tracking-[-0.02em] md:bg-transparent md:px-8 md:pb-[100px] md:pt-6 md:text-[66px] md:leading-[1.09]`.
  - Filter bar: `sticky top-0 z-10 flex h-[47px] items-center gap-6 overflow-x-auto border-y border-ink bg-paper px-4 text-[11px] uppercase tracking-[0.02em] md:px-8`. Label "Filters", then a pill button "All filters". Clicking the pill toggles an inline row of pills: All, Storage, Grid modelling, Microgrids, Solar, Wind, Policy. Selecting one hides projects that do not carry that tag; the active pill is `bg-ink text-paper`.
  - Pill style (filters and project tags): `inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-ink px-3 py-1 text-[11px] uppercase leading-[1.18] tracking-[0.02em]` with a leading `size-1.5 rounded-full bg-current` dot.
  - Five project rows (`<article>`, the article itself is the grid), each `group relative grid grid-cols-12 content-start gap-x-[28.8px] overflow-hidden border-b border-ink px-4 pb-8 pt-6 transition-[height] duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] md:h-[360px] md:px-8 md:pb-0 md:hover:h-[540px]`, every child `col-span-12`:
    - `<h1>` title: `zh-tight text-[30px] font-medium leading-[1.07] tracking-[-0.02em] md:text-[42px] md:leading-none`
    - `<h2>` subtitle: `zh-tight text-[28px] font-light leading-[1.14] tracking-[-0.02em] md:text-[42px] md:leading-[1.05]`
    - Tag pills `mt-4 flex flex-wrap gap-3` (pills as `<a>`)
    - Image `order-4 mt-6 aspect-video w-full object-cover md:order-5` with `loading="lazy"`; scroll reveal: `initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}`.
    - Detail panel `order-5 mt-6 transition-[height,opacity] duration-500 md:order-4 md:h-0 md:overflow-hidden md:opacity-0 md:group-hover:h-[180px] md:group-hover:opacity-100`: `<p>` (`text-[16px] leading-[1.38] tracking-[-0.02em] md:w-[700px] md:max-w-full md:text-[18px] md:font-light md:leading-[1.33]`), then `mt-6 flex gap-3` with "Read more" (`btn inline-flex h-[38px] w-full items-center justify-center border border-ink bg-paper px-8 text-[11px] uppercase tracking-[0.02em] transition-colors duration-100 ease-in hover:bg-ink hover:text-white md:w-auto md:text-[14px] md:font-light md:normal-case md:tracking-normal`) and a `<button>` "Share" (`hidden h-[38px] items-center border border-ink bg-paper px-8 text-[14px] font-light transition-colors duration-100 ease-in hover:bg-ink hover:text-white md:inline-flex`) that shows "Link copied" for 1.5 s after a click.
  - Rows, in order (title / subtitle / tags / image / alt / paragraph):
    1. "Tidewater Islands Hybrid Power Masterplan" / "Diesel-free electricity for six outer islands by 2032" / Storage, Microgrids, Solar, Policy / `https://picsum.photos/id/16/1600/900` / "Rocky shoreline beside a calm blue sea" / "A staged plan that pairs rooftop solar, community batteries and small wind turbines so each island grid can retire its diesel generators without a single planned blackout."
    2. "Riverbend Pumped Hydro Feasibility Review" / "Testing a 400 MWh storage scheme inside a retired quarry" / Storage, Grid modelling / `https://picsum.photos/id/28/1600/900` / "Green river gorge with forested slopes" / "Geology, water rights, grid connection and cost were tested side by side, giving the regional council one clear answer on whether the old quarry can store a city's evening peak."
    3. "Open Grid Atlas: Regional Demand Modelling Toolkit" / "Free hourly load data for every substation in the state" / Grid modelling, Policy / `https://picsum.photos/id/54/1600/900` / "Hikers on a rocky peak under blue sky and clouds" / "An open dataset and planning model that lets councils, researchers and developers see where new solar, wind and batteries will help the network most."
    4. "Saltbush Plains Wind and Solar Connection Study" / "Getting 1.2 GW of new generation onto an ageing network" / Wind, Solar, Grid modelling / `https://picsum.photos/id/46/1600/900` / "Rolling dry hills stretching to the horizon" / "Load-flow modelling and staging advice for a cluster of inland wind and solar farms, showing which line upgrades unlock the most capacity for the least money."
    5. "Coastal Ranges Community Energy Programme" / "Helping twelve rural towns own their own power supply" / Microgrids, Solar, Storage, Policy / `https://picsum.photos/id/10/1600/900` / "Pine forest above the sea with distant mountains" / "Feasibility, ownership models and funding applications for town-scale solar and battery systems, written so local committees can run them long after we leave."
  - Images must be exactly these URLs.

9. The Footer (`<footer class="bg-ink px-4 pb-4 pt-4 text-white">`):
- One inner wrapper: `grid grid-cols-12 gap-x-[28.8px] gap-y-10 md:flex md:gap-0`.
- Left column `col-span-12 flex flex-col justify-between md:w-[343px] md:shrink-0`: white logo; at the bottom (`hidden md:grid grid-cols-[239px_1fr]`) "© 2026 Ventmere" and "Built in-house" (both `text-[11px] uppercase leading-[1.18] tracking-[0.02em]`).
- Right column `col-span-12 flex flex-col md:flex-1`:
  - A `relative` wrapper holding `<nav class="flex flex-col gap-1 md:flex-row md:gap-0">` with four `md:flex-1` items: Projects, Services, Insights, About (`text-[23px] font-light leading-[1.13] tracking-[-0.02em] hover:underline md:pb-3`), and, outside the nav, a "Back to top" round button `absolute right-0 top-0 rounded-full p-2` with lucide `ArrowUp size={12}` that smooth-scrolls to the top.
  - Search input `mt-10 w-full border-b border-white bg-transparent py-4 text-[23px] font-light leading-[1.13] tracking-[-0.02em] text-white outline-none placeholder:text-white/50 md:mt-[150px]`, placeholder "Search the site".
  - Mobile copyright row (`mt-10 grid grid-cols-12 md:hidden`) with the same two lines, each `col-span-6`.
  - Acknowledgement "Ventmere works across many lands and waters. We thank the communities and custodians who share their knowledge, time and country with our engineers." (`mt-6 text-[11px] uppercase leading-[1.18] tracking-[0.02em] md:mt-14 md:pr-[120px]`).
  - Mobile only (`mt-10 grid grid-cols-4 gap-0 md:hidden`, `aria-hidden`): 12 white gear tiles (`relative aspect-square` cells, each SVG `absolute inset-[6%] h-[88%] w-[88%]` so they do not touch, gear path in `#ffffff`, no blend mode).
- Animation: none besides link underline and the arrow's smooth scroll.

10. Mobile drawer (below `md`): `fixed inset-0 z-50 flex flex-col bg-ember` rendered only when open. Header row `flex h-[60px] items-center justify-between px-4` with logo and a "Close" text button (`text-[15px] uppercase tracking-[0.02em]`); then the four main links in the sidebar link style and the three bottom links pushed down with `mt-auto`. Opening and closing is instant (no animation).

11. Responsive Notes:
- Below `md`: tagline moves under the top bar at 26px; wall becomes 4 × 6; intro band stacks; sidebar is hidden and the "Projects" heading becomes a full-width orange bar; project rows grow to content height with image before paragraph and a full-width "Read more"; footer stacks and ends with the white gear row.
- `prefers-reduced-motion`: no gear entrance, no hover turn, images show without fade.

12. Language (EN / 中文):
- Switch in the top bar right group, visible at every width: `<div role="group" aria-label="Language" class="flex">` holding `<button data-lang="en">EN</button><button data-lang="zh">中文</button>`, each `inline-flex h-[26px] items-center border border-ink px-2.5 text-[13px] font-light` (second one `-ml-px`), active one `bg-ink text-paper` with `aria-pressed="true"`.
- Default `en`. The choice is saved in `localStorage.lang` (wrap reads and writes in try/catch) and mirrored to `<html lang>` (`en` / `zh-CN`); `document.title` switches too.
- `LangContext` holds `{ lang, setLang }`; `useT()` returns `t(s) => lang === "zh" ? ZH[s] ?? s : s`. Brand name "Ventmere" and numbers stay as written.
- Chinese uses Noto Sans SC 300 / 400 / 500 (already in the font stack). In Chinese all `tracking-*` resets to 0 and `.zh-tight` headings use line-height 1.3.
- The `ZH` dictionary must be exactly this:
```json
{
  "Ventmere · Renewable Energy Consultancy": "Ventmere · 可再生能源咨询",
  "Ventmere home": "Ventmere 首页",
  "Language": "语言",
  "Clear numbers. Honest energy advice.": "数字清楚，建议坦诚。",
  "Menu": "菜单",
  "Close": "关闭",
  "Pattern of coloured gear tiles": "彩色齿轮拼块图案",
  "Planning low-carbon power systems since 1984.": "自 1984 年起，规划低碳电力系统。",
  "Four decades. 1,800 studies. 90 countries. Ventmere is an independent engineering and policy consultancy for wind, solar and storage. Partner-owned and partner-run, we give governments, utilities and communities plain, checkable advice on their energy and emissions plans, from studios in Hobart, Perth, Auckland and Suva.": "四十年，1800 项研究，90 个国家。Ventmere 是一家独立的工程与政策咨询公司，专注风电、光伏和储能。公司由合伙人持有、合伙人经营，在霍巴特、珀斯、奥克兰和苏瓦设有工作室，为政府、电网公司和社区的能源与减排计划提供直白、可核查的建议。",
  "Meet the team": "认识团队",
  "Projects": "项目",
  "Services": "服务",
  "Insights": "观点",
  "About": "关于我们",
  "Contact": "联系我们",
  "Search": "搜索",
  "Careers": "加入我们",
  "Toggle menu": "展开或收起菜单",
  "Filters": "筛选",
  "All filters": "全部筛选",
  "All": "全部",
  "Storage": "储能",
  "Grid modelling": "电网建模",
  "Microgrids": "微电网",
  "Solar": "光伏",
  "Wind": "风电",
  "Policy": "政策",
  "Tidewater Islands Hybrid Power Masterplan": "潮汐群岛混合供电总体规划",
  "Diesel-free electricity for six outer islands by 2032": "2032 年前，让六座外岛告别柴油发电",
  "A staged plan that pairs rooftop solar, community batteries and small wind turbines so each island grid can retire its diesel generators without a single planned blackout.": "分阶段推进屋顶光伏、社区储能和小型风机，让每座岛的电网在不安排一次停电的前提下，逐步停用柴油发电机。",
  "Riverbend Pumped Hydro Feasibility Review": "河湾抽水蓄能可行性评估",
  "Testing a 400 MWh storage scheme inside a retired quarry": "在废弃采石场里验证一座 400 兆瓦时储能电站",
  "Geology, water rights, grid connection and cost were tested side by side, giving the regional council one clear answer on whether the old quarry can store a city's evening peak.": "地质、水权、并网和造价同步论证，给地区议会一个明确答复：这座旧采石场能否装下一座城市的晚高峰用电。",
  "Open Grid Atlas: Regional Demand Modelling Toolkit": "开放电网图谱：区域负荷建模工具包",
  "Free hourly load data for every substation in the state": "全州每座变电站的逐时负荷数据，免费开放",
  "An open dataset and planning model that lets councils, researchers and developers see where new solar, wind and batteries will help the network most.": "一套开放数据和规划模型，让地方政府、研究者和开发商看清新增光伏、风电和储能放在哪里对电网帮助最大。",
  "Saltbush Plains Wind and Solar Connection Study": "盐灌平原风光并网研究",
  "Getting 1.2 GW of new generation onto an ageing network": "把 1.2 吉瓦新增电源接入老旧电网",
  "Load-flow modelling and staging advice for a cluster of inland wind and solar farms, showing which line upgrades unlock the most capacity for the least money.": "为内陆一组风电场和光伏电站做潮流计算和分期建议，找出投入最少、释放容量最多的线路改造方案。",
  "Coastal Ranges Community Energy Programme": "海岸山区社区能源计划",
  "Helping twelve rural towns own their own power supply": "帮助十二个乡镇拥有自己的电力供应",
  "Feasibility, ownership models and funding applications for town-scale solar and battery systems, written so local committees can run them long after we leave.": "为乡镇规模的光伏加储能系统做可行性、产权模式和资金申请，写得让本地委员会在我们离开后也能自己运营。",
  "Rocky shoreline beside a calm blue sea": "平静海面旁的礁石海岸",
  "Green river gorge with forested slopes": "林木覆盖的绿色河谷",
  "Hikers on a rocky peak under blue sky and clouds": "蓝天白云下，站在岩石山顶的徒步者",
  "Rolling dry hills stretching to the horizon": "延绵到天边的干旱丘陵",
  "Pine forest above the sea with distant mountains": "海边松林和远处的山脉",
  "Read more": "阅读全文",
  "Share": "分享",
  "Link copied": "链接已复制",
  "Back to top": "回到顶部",
  "Search the site": "搜索全站",
  "© 2026 Ventmere": "© 2026 Ventmere",
  "Built in-house": "自主搭建",
  "Ventmere works across many lands and waters. We thank the communities and custodians who share their knowledge, time and country with our engineers.": "Ventmere 的工作遍及许多土地与水域。感谢与我们的工程师分享知识、时间和土地的各个社区与守护者。"
}
```

13. Design Constraints (do not deviate):
- Use exactly these colours: `#f3f4f1`, `#000000`, `#ffffff`, `#f2cd26`, `#f97101`, plus the six tile colours only inside the gear wall. No other accent colours.
- Corners are square everywhere; the only rounded elements are the tag/filter pills and the footer arrow button (`rounded-full`).
- Do not add box-shadows, gradients, blurs or glows anywhere; separation comes from flat colour fields and 1px black rules.
- Headings use weight 300 (light) except the project titles at 500; never bold.
- No scroll-triggered movement: the only scroll effect is the 0.5 s image fade; do not add slide-ups, parallax or smooth-scroll libraries.
- Do not add sections, icons, badges or copy that are not listed above.
