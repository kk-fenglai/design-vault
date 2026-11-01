Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, `lucide-react` for icons, and `matter-js` for 2D physics. I want to build a one-screen hero where sixteen glossy pill tags fall from the top, pile up on the floor, and can be grabbed, thrown, or kicked with a tap, with an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet and set it as the root Tailwind `--font-sans`:
`https://fonts.googleapis.com/css2?family=Inter:wght@400&family=Noto+Sans+SC:wght@400&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "Inter", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --color-background: #ffffff;
  --color-foreground: #17150f;
  --color-muted: rgba(23, 21, 15, 0.62);
  --color-chip-coral: #ff5b37;
  --color-chip-ink: #17150f;
  --color-chip-white: #ffffff;
  --color-chip-yellow: #ffc83d;
  --color-chip-blue: #3b5bff;
  --color-chip-pink: #f6a9cb;
  --color-chip-green: #16a06b;
  --color-chip-cream: #f3efe7;
}
html, body { overflow-x: clip; }
html { background: var(--color-background); color: var(--color-foreground); -webkit-font-smoothing: antialiased; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
```
Only font weight 400 is loaded and used. There is no heading font; every piece of text uses the sans stack above.

2. The "chip-gloss" CSS:
Add this exact custom CSS for the pill tags (it gives every tag the same top highlight, bottom shade and two soft drop shadows; only `background-color` and `color` change per tag):
```css
.chip-gloss {
  background-image: linear-gradient(rgba(255, 255, 255, 0.24) 0%, rgba(255, 255, 255, 0.06) 48%, rgba(0, 0, 0, 0.04) 100%);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.32), inset 0 -1px 0 rgba(0, 0, 0, 0.06), 0 2px 6px rgba(0, 0, 0, 0.12), 0 1px 2px rgba(0, 0, 0, 0.10);
}
```

The "floor-shade" CSS:
Add this exact custom CSS for the stage background (a faint ink shade along the bottom edge plus a 6% vignette at the top corners; it is the only decoration on the page):
```css
.floor-shade::before {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  background:
    linear-gradient(to top, rgba(23, 21, 15, 0.09) 0%, rgba(23, 21, 15, 0) 38%),
    radial-gradient(120% 90% at 50% 0%, rgba(23, 21, 15, 0) 60%, rgba(23, 21, 15, 0.06) 100%);
}
```

3. Main App Structure (`App.tsx`):
- Wrap the page in a `<main>` with exactly these classes: `relative min-h-svh bg-background text-foreground font-sans`.
- Background layer: the page background is the solid `#ffffff` from `--color-background`; the floor shade comes from the `floor-shade` class on the stage below. No external images or videos anywhere on the page.
- Import `Matter` from `matter-js` (`import Matter from "matter-js"`); the physics world is created inside the stage component described in section 5 and runs with `Matter.Runner` at 60 fps. Velocities below are given in Matter units (pixels per 60 fps step).

4. Content Wrapper:
There is no inner container and no max-width: the hero stage is the whole viewport. `<main>` holds exactly one child, the stage `<section>` from section 5. There is no navigation, no footer, no headline, no button and no image on the page.

5. The Hero Stage (`<section ref={stageRef}>`):
- Container: `floor-shade relative h-svh min-h-[640px] w-full overflow-hidden touch-none select-none` with `style={{ cursor: "default" }}`. The stage element is the physics bounds: its `clientWidth` × `clientHeight` is the world, the floor is its bottom edge, there are walls on the left and right edges, and there is no ceiling.
- Animation: none for the stage itself (no fade, no slide). The entrance is the physics spawn described in section 6. No scroll reveal (the page is one screen). No `prefers-reduced-motion` branch for the physics; the chips still fall.
- Layout: everything inside is absolutely positioned on top of the stage: the caption (section 7), the language switch (section 8) and the sixteen chips (section 6).
- Content: in this exact DOM order: the caption `<p>`, the language switch `<div role="group">`, then the sixteen chip wrappers (each pill inside has `role="button"` and `tabIndex={0}` because it is a grabbable control). The caption and switch sit above the chips (`z-20`); the chips are `z-10` except while being dragged (`z-30`).

6. The Chips (16 × `<div>` wrapper + `<motion.div>` pill):
- Wrapper: `absolute left-0 top-0 z-10 will-change-transform` with `style={{ transform: "translate(" + (body.position.x - w/2) + "px, " + (body.position.y - h/2) + "px) rotate(" + body.angle + "rad)" }}` written on every animation frame from the Matter body (use `Matter.Events.on(engine, "afterUpdate", …)` or `requestAnimationFrame` and write to `ref.current.style.transform` directly; do not set React state 60 times a second). While its body is the one held by the mouse constraint the wrapper gets `z-30` instead of `z-10`.
- Pill (`motion.div` inside the wrapper, with `role="button"`, `tabIndex={0}` and `aria-label` = the chip copy): `chip-gloss flex h-[53px] items-center justify-center whitespace-nowrap rounded-full px-6 text-[23px] leading-none tracking-[-0.015em] cursor-grab active:cursor-grabbing` plus the per-chip colors `style={{ backgroundColor: bg, color: fg }}`. Hover animation: `whileHover={{ scale: 1.05 }} whileTap={{ scale: 1.05 }} transition={{ type: "spring", stiffness: 400, damping: 12 }}` (the spring overshoots to about 1.19 and settles at 1.05 in about 450 ms). The text is a single `<span>`; its content is the chip copy passed through `t()` (section 9).
- Physics body per chip: measure the pill's rendered width `w` after fonts load (`document.fonts.ready`) and height `h = 53`; create `Matter.Bodies.rectangle(x, y, w, h, { chamfer: { radius: h / 2 }, restitution: 0.2, friction: 0.6, frictionAir: 0.01, density: 0.002, angle })`. Re-measure and rebuild the bodies when the language changes (Chinese labels have different widths).
- Spawn (the entrance): add the sixteen bodies to the world one at a time, 100 ms apart, in the order listed below; each starts above the top edge at `y = -(120 + Math.random() * 60)`, `x = stageWidth * (0.15 + Math.random() * 0.7)`, `angle = (Math.random() - 0.5) * 1.2` radians, and `Matter.Body.setAngularVelocity(body, (Math.random() - 0.5) * 0.08)`.
- World: `engine.gravity.y = 2` (with the default `gravity.scale` of 0.001 this is about 2000 px/s²; chips reach the floor roughly 0.9 s after spawning). Floor: `Matter.Bodies.rectangle(width / 2, height + 50, width * 3, 100, { isStatic: true, friction: 0.8 })`. Walls: `Matter.Bodies.rectangle(-50, height / 2, 100, height * 4, { isStatic: true })` and the same at `width + 50`. On `resize` of the stage, move the floor and walls with `Matter.Body.setPosition` so the pile always rests on the current bottom edge; any chip whose center is now outside the width (closer than half its width to either edge) is moved back to `x = stageWidth * (0.15 + Math.random() * 0.7)`, `y = -(120 + Math.random() * 60)` with zero velocity so it drops into the pile again.
- Drag and throw: create `Matter.Mouse.create(stageEl)` and `Matter.MouseConstraint.create(engine, { mouse, constraint: { stiffness: 0.9, damping: 0.1, angularStiffness: 0.6, render: { visible: false } } })`; add it to the world. Set `mouse.pixelRatio = 1` and remove Matter's wheel listeners (`mouse.element.removeEventListener("wheel", mouse.mousewheel)` for both `wheel` and `DOMMouseScroll`) so the page can still scroll. Matter keeps the pointer velocity when the mouse is released, which produces the throw; do not add extra momentum.
- Tap: on `mousedown`/`touchstart` on the stage, remember the point and time; on `mouseup`/`touchend`, if the pointer moved less than 6 px and less than 250 ms passed, it is a tap. Let `p` be the tap point in stage coordinates. If a chip body contains `p` (`Matter.Query.point(bodies, p)`), set its velocity to `{ x: (Math.random() - 0.5) * 3, y: -25 }` with `Matter.Body.setVelocity` (it rises about 430 px and comes back down in about 1 s). Otherwise, for every chip body whose center is within 120 px of `p`, set `velocity = { x: (center.x - p.x) * 0.03, y: -25 * (1 - d / 120) }` where `d` is the distance to `p`; chips farther than 120 px are not affected. A tap in the empty upper half of the stage therefore does nothing.
- Chip copy, colors (`bg` / `fg`) in this exact spawn order:
  1. "Roadmaps" — bg `#3b5bff`, fg `#ffffff`
  2. "Design ops" — bg `#ffc83d`, fg `#17150f`
  3. "Onboarding" — bg `#16a06b`, fg `#ffffff`
  4. "Analytics" — bg `#17150f`, fg `#f3efe7`
  5. "Playbooks" — bg `#ffc83d`, fg `#17150f`
  6. "Prototypes" — bg `#16a06b`, fg `#ffffff`
  7. "Microcopy" — bg `#ffffff`, fg `#17150f`
  8. "Audits" — bg `#ff5b37`, fg `#ffffff`
  9. "Tokens" — bg `#f6a9cb`, fg `#17150f`
  10. "Handoff" — bg `#ffffff`, fg `#17150f`
  11. "Icons" — bg `#ff5b37`, fg `#ffffff`
  12. "Growth" — bg `#3b5bff`, fg `#ffffff`
  13. "Data viz" — bg `#17150f`, fg `#f3efe7`
  14. "Storyboards" — bg `#17150f`, fg `#f3efe7`
  15. "Pitch decks" — bg `#ff5b37`, fg `#ffffff`
  16. "Go live" — bg `#f6a9cb`, fg `#17150f`

7. The Caption (`<p>`):
- Container: `pointer-events-none absolute inset-x-0 top-[52px] z-20 px-6 text-center text-[15px] leading-[21px] tracking-[-0.005em] text-muted`
- Animation: none (it is visible immediately; no fade).
- Layout: one centered line; at 390 px wide it still fits on one line.
- Content: "Pick up a tag, give it a toss, or tap the ground." (through `t()`).

8. The Language Switch (`<div role="group" aria-label="Language">`):
- Container: `absolute right-4 top-3 z-20 flex gap-1 md:right-6 md:top-[44px]` (below `md` it sits in the top-right corner above the caption line so the two never overlap)
- Animation: none.
- Layout: two buttons side by side, `gap-1`.
- Content: two `<button type="button">` with `data-lang="en"` and `data-lang="zh"`, labels "EN" and "中文". Each button: `chip-gloss h-8 rounded-full px-3 text-[13px] leading-none tracking-[-0.01em] cursor-pointer transition-colors duration-150`; the active one has `style={{ backgroundColor: "#17150f", color: "#f3efe7" }}` and `aria-pressed="true"`, the inactive one `style={{ backgroundColor: "#ffffff", color: "#17150f" }}` and `aria-pressed="false"`. Clicking a button calls `setLang`. The switch is visible on every viewport width including 390 px.

9. Language (EN / 中文):
- Default language is `en`. The choice is stored in `localStorage.lang` (wrap every read and write in `try/catch`). On change, set `document.documentElement.lang` to `"en"` or `"zh-CN"`.
- Create `LangContext` holding `{ lang, setLang }` and a hook `useT()` that returns `t = (s: string) => lang === "zh" ? ZH[s] ?? s : s`. Every visible string on the page (the caption and the sixteen chip labels) is rendered through `t()`. The switch labels "EN" and "中文" are not translated.
- Chinese text uses the same 400 weight; `html[lang="zh-CN"]` zeroes every `tracking-*` letter-spacing (CSS in section 1).
- The dictionary `ZH` must be exactly this:
```json
{
  "Pick up a tag, give it a toss, or tap the ground.": "拿起一个标签，随手一扔，或者点点地面。",
  "Roadmaps": "路线图",
  "Design ops": "设计运营",
  "Onboarding": "新手引导",
  "Analytics": "数据分析",
  "Playbooks": "操作手册",
  "Prototypes": "原型",
  "Microcopy": "界面文案",
  "Audits": "审计",
  "Tokens": "设计令牌",
  "Handoff": "设计交付",
  "Icons": "图标",
  "Growth": "增长",
  "Data viz": "数据可视化",
  "Storyboards": "分镜",
  "Pitch decks": "路演材料",
  "Go live": "上线"
}
```

10. Responsive Notes:
- The stage is always `100vw × 100svh` (minimum 640 px tall); chips keep their 53 px height and 23 px text at every width, so on a 390 px wide phone the pile is simply taller (five to six layers).
- The caption stays 15 px and centered at every width; the switch moves from `right-6 top-[44px]` to `right-4 top-3` below `md`.
- `touch-none` on the stage and `touch-action: none` on the chips keep a finger drag from scrolling the page.

11. Design Constraints (do not deviate):
- Use exactly these colors and no others: `#ffffff`, `#17150f`, `rgba(23,21,15,0.62)`, `#f3efe7`, `#ff5b37`, `#ffc83d`, `#3b5bff`, `#f6a9cb`, `#16a06b`, and the two gradient / shadow recipes in section 2. Do not introduce additional accent colors.
- Do not add a navigation bar, headline, paragraph, button, icon, logo, image or footer; the page is one caption, one language switch and sixteen chips.
- Do not add CSS entrance animations or scroll reveals; the only motion is the physics simulation and the chip hover spring.
- Do not change the chip recipe per chip: every chip has the same 53 px height, `px-6`, 23 px / 400 text, `rounded-full`, `chip-gloss` highlight and shadows; only `background-color` and `color` vary.
- Keep the physics calm: restitution 0.2 and friction 0.6 exactly; do not increase the bounce.
- Use only font weight 400; do not use bold.
- Do not add decorative gradients, glows, blurs, noise or background patterns beyond the `floor-shade` and `chip-gloss` CSS above.
