/* index.css

@import url("https://fonts.googleapis.com/css2?family=Inter:wght@400&family=Noto+Sans+SC:wght@400&display=swap");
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

.chip-gloss {
  background-image: linear-gradient(rgba(255, 255, 255, 0.24) 0%, rgba(255, 255, 255, 0.06) 48%, rgba(0, 0, 0, 0.04) 100%);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.32), inset 0 -1px 0 rgba(0, 0, 0, 0.06), 0 2px 6px rgba(0, 0, 0, 0.12), 0 1px 2px rgba(0, 0, 0, 0.10);
}

.floor-shade::before {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  background:
    linear-gradient(to top, rgba(23, 21, 15, 0.09) 0%, rgba(23, 21, 15, 0) 38%),
    radial-gradient(120% 90% at 50% 0%, rgba(23, 21, 15, 0) 60%, rgba(23, 21, 15, 0.06) 100%);
}
*/

import { createContext, useContext, useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import Matter from "matter-js";

// ---------- copy ----------

type Chip = { label: string; bg: string; fg: string };

const CHIPS: Chip[] = [
  { label: "Roadmaps", bg: "#3b5bff", fg: "#ffffff" },
  { label: "Design ops", bg: "#ffc83d", fg: "#17150f" },
  { label: "Onboarding", bg: "#16a06b", fg: "#ffffff" },
  { label: "Analytics", bg: "#17150f", fg: "#f3efe7" },
  { label: "Playbooks", bg: "#ffc83d", fg: "#17150f" },
  { label: "Prototypes", bg: "#16a06b", fg: "#ffffff" },
  { label: "Microcopy", bg: "#ffffff", fg: "#17150f" },
  { label: "Audits", bg: "#ff5b37", fg: "#ffffff" },
  { label: "Tokens", bg: "#f6a9cb", fg: "#17150f" },
  { label: "Handoff", bg: "#ffffff", fg: "#17150f" },
  { label: "Icons", bg: "#ff5b37", fg: "#ffffff" },
  { label: "Growth", bg: "#3b5bff", fg: "#ffffff" },
  { label: "Data viz", bg: "#17150f", fg: "#f3efe7" },
  { label: "Storyboards", bg: "#17150f", fg: "#f3efe7" },
  { label: "Pitch decks", bg: "#ff5b37", fg: "#ffffff" },
  { label: "Go live", bg: "#f6a9cb", fg: "#17150f" },
];

const CAPTION = "Pick up a tag, give it a toss, or tap the ground.";

// ---------- language ----------

const ZH: Record<string, string> = {
  "Pick up a tag, give it a toss, or tap the ground.": "拿起一个标签，随手一扔，或者点点地面。",
  Roadmaps: "路线图",
  "Design ops": "设计运营",
  Onboarding: "新手引导",
  Analytics: "数据分析",
  Playbooks: "操作手册",
  Prototypes: "原型",
  Microcopy: "界面文案",
  Audits: "审计",
  Tokens: "设计令牌",
  Handoff: "设计交付",
  Icons: "图标",
  Growth: "增长",
  "Data viz": "数据可视化",
  Storyboards: "分镜",
  "Pitch decks": "路演材料",
  "Go live": "上线",
};

type Lang = "en" | "zh";
const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });

function useT() {
  const { lang } = useContext(LangContext);
  return (s: string) => (lang === "zh" ? ZH[s] ?? s : s);
}

function readLang(): Lang {
  try {
    return localStorage.getItem("lang") === "zh" ? "zh" : "en";
  } catch {
    return "en";
  }
}

function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  useEffect(() => {
    setLangState(readLang());
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    try {
      localStorage.setItem("lang", lang);
    } catch {
      /* storage unavailable */
    }
  }, [lang]);
  return <LangContext.Provider value={{ lang, setLang: setLangState }}>{children}</LangContext.Provider>;
}

function LanguageSwitch() {
  const { lang, setLang } = useContext(LangContext);
  const items: { code: Lang; label: string }[] = [
    { code: "en", label: "EN" },
    { code: "zh", label: "中文" },
  ];
  return (
    <div role="group" aria-label="Language" className="absolute right-4 top-3 z-20 flex gap-1 md:right-6 md:top-[44px]">
      {items.map((it) => {
        const active = it.code === lang;
        return (
          <button
            key={it.code}
            type="button"
            data-lang={it.code}
            aria-pressed={active}
            onClick={() => setLang(it.code)}
            className="chip-gloss h-8 rounded-full px-3 text-[13px] leading-none tracking-[-0.01em] cursor-pointer transition-colors duration-150"
            style={active ? { backgroundColor: "#17150f", color: "#f3efe7" } : { backgroundColor: "#ffffff", color: "#17150f" }}
          >
            {it.label}
          </button>
        );
      })}
    </div>
  );
}

// ---------- physics constants (Matter units: px per 60 fps step) ----------

const CHIP_H = 53;
const GRAVITY_Y = 2;
const TAP_VELOCITY = -25;
const TAP_RADIUS = 120;
const SPAWN_GAP_MS = 100;

// ---------- hero stage ----------

function Caption() {
  const t = useT();
  return (
    <p className="pointer-events-none absolute inset-x-0 top-[52px] z-20 px-6 text-center text-[15px] leading-[21px] tracking-[-0.005em] text-muted">
      {t(CAPTION)}
    </p>
  );
}

function Stage() {
  const t = useT();
  const { lang } = useContext(LangContext);
  const stageRef = useRef<HTMLElement>(null);
  const wrapperRefs = useRef<(HTMLDivElement | null)[]>([]);
  const pillRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const { Engine, Runner, Bodies, Body, Composite, Mouse, MouseConstraint, Query, Events } = Matter;

    const engine = Engine.create();
    engine.gravity.y = GRAVITY_Y;
    const world = engine.world;
    let width = stage.clientWidth;
    let height = stage.clientHeight;

    // static bounds: floor below the bottom edge, walls outside the left/right edges, no ceiling
    const floor = Bodies.rectangle(width / 2, height + 50, width * 3, 100, { isStatic: true, friction: 0.8 });
    const wallL = Bodies.rectangle(-50, height / 2, 100, height * 4, { isStatic: true });
    const wallR = Bodies.rectangle(width + 50, height / 2, 100, height * 4, { isStatic: true });
    Composite.add(world, [floor, wallL, wallR]);

    const bodies: (Matter.Body | null)[] = CHIPS.map(() => null);
    const sizes: { w: number; h: number }[] = CHIPS.map(() => ({ w: 0, h: CHIP_H }));
    const timers: number[] = [];
    let disposed = false;

    const measure = (i: number) => {
      const pill = pillRefs.current[i];
      return { w: pill ? Math.round(pill.offsetWidth) : 120, h: CHIP_H };
    };

    const makeBody = (i: number, x: number, y: number, angle: number) => {
      const { w, h } = sizes[i];
      return Bodies.rectangle(x, y, w, h, {
        chamfer: { radius: h / 2 },
        restitution: 0.2,
        friction: 0.6,
        frictionAir: 0.01,
        density: 0.002,
        angle,
      });
    };

    const spawn = (i: number) => {
      if (disposed || i >= CHIPS.length) return;
      sizes[i] = measure(i);
      const x = width * (0.15 + Math.random() * 0.7);
      const y = -(120 + Math.random() * 60);
      const angle = (Math.random() - 0.5) * 1.2;
      const body = makeBody(i, x, y, angle);
      Body.setAngularVelocity(body, (Math.random() - 0.5) * 0.08);
      bodies[i] = body;
      Composite.add(world, body);
      timers.push(window.setTimeout(() => spawn(i + 1), SPAWN_GAP_MS));
    };

    // drag + throw
    const mouse = Mouse.create(stage);
    mouse.pixelRatio = 1;
    // Matter attaches its own listeners to the element; the wheel ones are removed so the page can still scroll
    const mouseEvents = mouse as unknown as Record<string, EventListener>;
    mouse.element.removeEventListener("wheel", mouseEvents.mousewheel);
    mouse.element.removeEventListener("DOMMouseScroll", mouseEvents.mousewheel);
    const mouseConstraint = MouseConstraint.create(engine, {
      mouse,
      constraint: { stiffness: 0.9, damping: 0.1, angularStiffness: 0.6, render: { visible: false } } as Matter.IConstraintDefinition,
    });
    Composite.add(world, mouseConstraint);

    // tap: a press that moved less than 6 px and lasted less than 250 ms
    let press: { x: number; y: number; t: number } | null = null;
    const point = (e: MouseEvent | TouchEvent) => {
      const r = stage.getBoundingClientRect();
      const src = "touches" in e ? e.changedTouches[0] : e;
      return { x: src.clientX - r.left, y: src.clientY - r.top };
    };
    const onDown = (e: MouseEvent | TouchEvent) => {
      press = { ...point(e), t: performance.now() };
    };
    const onUp = (e: MouseEvent | TouchEvent) => {
      if (!press) return;
      const p = point(e);
      const moved = Math.hypot(p.x - press.x, p.y - press.y);
      const held = performance.now() - press.t;
      press = null;
      if (moved >= 6 || held >= 250) return;
      const live = bodies.filter((b): b is Matter.Body => b !== null);
      const hit = Query.point(live, p)[0];
      if (hit) {
        Body.setVelocity(hit, { x: (Math.random() - 0.5) * 3, y: TAP_VELOCITY });
        return;
      }
      for (const b of live) {
        const d = Math.hypot(b.position.x - p.x, b.position.y - p.y);
        if (d < TAP_RADIUS) Body.setVelocity(b, { x: (b.position.x - p.x) * 0.03, y: TAP_VELOCITY * (1 - d / TAP_RADIUS) });
      }
    };
    stage.addEventListener("mousedown", onDown);
    stage.addEventListener("mouseup", onUp);
    stage.addEventListener("touchstart", onDown, { passive: true });
    stage.addEventListener("touchend", onUp);

    // write transforms straight to the DOM after every physics step
    const render = () => {
      for (let i = 0; i < CHIPS.length; i++) {
        const b = bodies[i];
        const el = wrapperRefs.current[i];
        if (!b || !el) continue;
        const { w, h } = sizes[i];
        el.style.transform = `translate(${b.position.x - w / 2}px, ${b.position.y - h / 2}px) rotate(${b.angle}rad)`;
        const held = mouseConstraint.body === b;
        el.classList.toggle("z-30", held);
        el.classList.toggle("z-10", !held);
      }
    };
    Events.on(engine, "afterUpdate", render);

    // keep the bounds on the stage edges when the stage resizes
    const ro = new ResizeObserver(() => {
      width = stage.clientWidth;
      height = stage.clientHeight;
      Body.setPosition(floor, { x: width / 2, y: height + 50 });
      Body.setPosition(wallL, { x: -50, y: height / 2 });
      Body.setPosition(wallR, { x: width + 50, y: height / 2 });
      // chips that ended up outside the new width are dropped back in from the top
      bodies.forEach((b, i) => {
        if (!b) return;
        const half = sizes[i].w / 2;
        if (b.position.x > width - half || b.position.x < half) {
          Body.setPosition(b, { x: width * (0.15 + Math.random() * 0.7), y: -(120 + Math.random() * 60) });
          Body.setVelocity(b, { x: 0, y: 0 });
        }
      });
    });
    ro.observe(stage);

    const runner = Runner.create();
    Runner.run(runner, engine);
    document.fonts.ready.then(() => {
      if (!disposed) spawn(0);
    });

    return () => {
      disposed = true;
      timers.forEach((id) => window.clearTimeout(id));
      ro.disconnect();
      stage.removeEventListener("mousedown", onDown);
      stage.removeEventListener("mouseup", onUp);
      stage.removeEventListener("touchstart", onDown);
      stage.removeEventListener("touchend", onUp);
      Events.off(engine, "afterUpdate", render);
      for (const type of ["mousemove", "mousedown", "mouseup", "touchmove", "touchstart", "touchend"] as const) {
        mouse.element.removeEventListener(type, mouseEvents[type]);
      }
      Runner.stop(runner);
      Composite.clear(world, false);
      Engine.clear(engine);
    };
    // the world is rebuilt when the language changes: Chinese labels have different widths
  }, [lang]);

  return (
    <section
      ref={stageRef}
      className="floor-shade relative h-svh min-h-[640px] w-full overflow-hidden touch-none select-none"
      style={{ cursor: "default" }}
    >
      <Caption />
      <LanguageSwitch />
      {CHIPS.map((chip, i) => (
        <div
          key={chip.label}
          ref={(el) => {
            wrapperRefs.current[i] = el;
          }}
          className="absolute left-0 top-0 z-10 will-change-transform"
          style={{ transform: "translate(-9999px, -9999px)" }}
        >
          <motion.div
            ref={(el) => {
              pillRefs.current[i] = el;
            }}
            role="button"
            tabIndex={0}
            aria-label={t(chip.label)}
            className="chip-gloss flex h-[53px] items-center justify-center whitespace-nowrap rounded-full px-6 text-[23px] leading-none tracking-[-0.015em] cursor-grab active:cursor-grabbing"
            style={{ backgroundColor: chip.bg, color: chip.fg, touchAction: "none" }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 400, damping: 12 }}
          >
            <span>{t(chip.label)}</span>
          </motion.div>
        </div>
      ))}
    </section>
  );
}

// ---------- app ----------

export default function App() {
  return (
    <LangProvider>
      <main className="relative min-h-svh bg-background text-foreground font-sans">
        <Stage />
      </main>
    </LangProvider>
  );
}
