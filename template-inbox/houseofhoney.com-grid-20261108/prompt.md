Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a full-width blush-pink project grid: three columns by two rows of tall 4:5 interior photos with uppercase names and coordinates, and an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet:
`https://fonts.googleapis.com/css2?family=Inter:wght@400&family=Noto+Sans+SC:wght@400&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "Inter", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --color-cocoa: #331917;
  --color-blush: #edccbe;
}
html { background: #edccbe; color: #331917; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
```
The `#edccbe` page background is the area above and below the block (the preview pads the block by `10vh` top and bottom).

2. Custom CSS Effects: none.

3. Main App Structure (`App.tsx`):
- Wrap the page in a `<main>` with exactly these classes: `bg-blush py-[10vh] font-sans text-cocoa`.
- Photos are Lorem Picsum images (listed in section 6); each must be exactly the URL given.

4. Content Wrapper:
Inside `<main>`, render one `<section>` with exactly these classes: `relative bg-blush px-2 text-cocoa`. It holds the language switch and the project grid.

5. The Language Switch (EN / 中文):
- Container: `<div role="group" aria-label="Language">` with `absolute right-4 top-4 z-20 flex gap-1 lg:right-6 lg:top-6`.
- Two square buttons `<button data-lang="en">EN</button>` and `<button data-lang="zh">中文</button>`, each `h-7 w-11 border border-cocoa text-[13px] leading-none transition-colors duration-300`. Active button: `bg-cocoa text-blush`; inactive: `bg-blush text-cocoa hover:bg-cocoa/20`. Set `aria-pressed` on both.

6. The Project Grid:
- Container: `grid grid-cols-1 gap-y-[60px] lg:grid-cols-3 lg:gap-x-2 lg:gap-y-24`.
- Animation: entrance none, scroll reveal none. Hover: each card is an `<a href="#" className="group block">`; its photo scales `group-hover:scale-[1.04]` with `transition-transform duration-[600ms] ease-[cubic-bezier(0.65,0.05,0.36,1)]` inside an `overflow-hidden` frame, so the frame edge never moves.
- Each card, in this order:
  - Photo frame `<div className="aspect-[4/5] overflow-hidden">` holding `<img className="h-full w-full object-cover transition-transform duration-[600ms] ease-[cubic-bezier(0.65,0.05,0.36,1)] group-hover:scale-[1.04]">` with the URL and alt below.
  - Caption `<div className="flex flex-col gap-2 bg-blush pt-4 text-cocoa">` with the name `<h3 className="truncate text-[16px] uppercase leading-[1.3] lg:text-[17.75px]">` and the coordinates `<p className="truncate text-[14px] leading-[1.3] opacity-60 lg:text-[15.75px]">`.
- The six cards (name / coordinates / photo URL / alt), each URL must be exactly this:
  1. "Lantern Nave" / "45.5231° N, 122.6765° W" / `https://picsum.photos/id/508/704/880` / "Tall white nave with pointed arches and warm ceiling light"
  2. "Blue Hour Study" / "47.6062° N, 122.3321° W" / `https://picsum.photos/id/311/704/880` / "Wooden chair by a curtained window at dusk"
  3. "Cloister Hall" / "43.7696° N, 11.2558° E" / `https://picsum.photos/id/546/704/880` / "Vaulted stone hall with sunlight between the arches"
  4. "Whitewash Terrace" / "36.4618° N, 25.3753° E" / `https://picsum.photos/id/947/704/880` / "Whitewashed rooftop terrace with a wooden railing"
  5. "Slow Morning Suite" / "40.7306° N, 73.9866° W" / `https://picsum.photos/id/691/704/880` / "Unmade linen bed with a green mug on the nightstand"
  6. "Spiral Gallery" / "40.7830° N, 73.9590° W" / `https://picsum.photos/id/949/704/880` / "White spiral atrium under a glass dome"
- Images below the first row use `loading="lazy"`.

7. Language (EN / 中文):
- Default language `en`; read and write the choice in `localStorage.lang` (wrap both in try/catch); on change set `<html lang>` to `en` or `zh-CN`.
- Store `{ lang, setLang }` in a `LangContext`; `useT()` returns `t(s) => lang === "zh" ? ZH[s] ?? s : s`; names, coordinates, alt texts and the switch `aria-label` all go through `t()`.
- The Chinese dictionary must be exactly this:
```json
{
  "Lantern Nave": "灯影中殿",
  "Blue Hour Study": "蓝调书房",
  "Cloister Hall": "回廊长厅",
  "Whitewash Terrace": "白墙露台",
  "Slow Morning Suite": "慢早晨套房",
  "Spiral Gallery": "螺旋画廊",
  "45.5231° N, 122.6765° W": "北纬 45.5231°，西经 122.6765°",
  "47.6062° N, 122.3321° W": "北纬 47.6062°，西经 122.3321°",
  "43.7696° N, 11.2558° E": "北纬 43.7696°，东经 11.2558°",
  "36.4618° N, 25.3753° E": "北纬 36.4618°，东经 25.3753°",
  "40.7306° N, 73.9866° W": "北纬 40.7306°，西经 73.9866°",
  "40.7830° N, 73.9590° W": "北纬 40.7830°，西经 73.9590°",
  "Tall white nave with pointed arches and warm ceiling light": "尖拱高耸、顶光温暖的白色中殿",
  "Wooden chair by a curtained window at dusk": "黄昏时分窗帘边的一把木椅",
  "Vaulted stone hall with sunlight between the arches": "阳光穿过拱券的石砌长厅",
  "Whitewashed rooftop terrace with a wooden railing": "带木栏杆的白墙屋顶露台",
  "Unmade linen bed with a green mug on the nightstand": "床头放着绿色马克杯的亚麻床铺",
  "White spiral atrium under a glass dome": "玻璃穹顶下的白色螺旋中庭",
  "Language": "语言"
}
```

8. Responsive Notes:
- Below `lg` (1024px): one column, `gap-y-[60px]`, photos stay 4:5 at full width minus the 8px side padding; name 16px, coordinates 14px.
- At `lg` and up: three equal columns with an 8px column gap and a 96px row gap; name 17.75px, coordinates 15.75px; each photo is about 469×587 at 1440px.

9. Design Constraints (do not deviate):
- Use exactly these colors and no others: #edccbe (background, caption strip, gaps) and #331917 (all text, switch); the coordinates are #331917 at 60% opacity.
- Do not add box-shadows, gradients, borders around photos or rounded corners anywhere; every photo is a square-cornered rectangle.
- Use only font weight 400; names are uppercase, coordinates are not.
- Do not add overlays, captions on the photos, buttons, icons, headings or copy that are not listed above.
