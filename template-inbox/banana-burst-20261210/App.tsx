import { useEffect, useRef, useState } from "react";
import Matter from "matter-js";
import { ArrowUp, Mic, Plus } from "lucide-react";

type Shape = "box" | "circle" | "tall";
type Kind = { w: number; h: number; shape: Shape; src: string; size?: [number, number] };
type Live = { body: Matter.Body; el: HTMLDivElement; w: number; h: number; drawn: boolean };

const ASSETS = "/assets/";
const KINDS = {
  single: { w: 450, h: 332, shape: "box", src: ASSETS + "banana-single.webp" },
  bunch: { w: 450, h: 332, shape: "box", src: ASSETS + "bananas.webp" },
  slice: { w: 450, h: 336, shape: "circle", src: ASSETS + "banana-slice.webp" },
  peeled: { w: 450, h: 336, shape: "box", src: ASSETS + "banana-peeled.webp" },
  half: { w: 450, h: 336, shape: "box", src: ASSETS + "banana-half-peeled.webp" },
  pineapple: { w: 274, h: 421, shape: "tall", size: [40, 74], src: ASSETS + "pineapple.webp" },
} satisfies Record<string, Kind>;
type KindId = keyof typeof KINDS;
type Sticker = { id: string; big?: boolean; tall?: boolean; img: string; pool: KindId[]; label: string; float: [string, string, 1 | -1] };

const STICKERS: Sticker[] = [
  { id: "banana", big: true, img: KINDS.bunch.src, pool: ["single", "single", "bunch", "slice", "half", "peeled", "half", "slice"], label: "Drop bananas", float: ["5s", "0s", 1] },
  { id: "pineapple", tall: true, img: KINDS.pineapple.src, pool: ["pineapple"], label: "Drop pineapples", float: ["5.8s", ".35s", -1] },
];
const MIXED = STICKERS.flatMap((st) => st.pool);

const BURST = 8;
const GRAVITY = 1.57;
const pick = <T,>(xs: T[]) => xs[Math.floor(Math.random() * xs.length)];
const rnd = (a: number, b: number) => a + Math.random() * (b - a);

const ZH: Record<string, string> = {
  "Go bananas": "香蕉，管够",
  "Press a fruit, or type and hit Enter.": "点一下水果，或者输入点什么再按回车。",
  "Ask anything": "问点什么",
  Add: "添加",
  Voice: "语音",
  Send: "发送",
  "Clear pile": "清空",
  "Drop bananas": "掉香蕉",
  "Drop pineapples": "掉菠萝",
};

const CSS = `
.bb-body{position:absolute;top:0;left:0;will-change:transform;contain:size layout style}
.bb-pop{display:block;width:100%;height:100%;animation:bb-pop .42s cubic-bezier(.34,1.56,.64,1) both}
.bb-body img{display:block;width:100%;height:100%}
.bb-body.flip img{transform:scaleX(-1)}
.bb-body.out{transition:opacity .4s;opacity:0}
.bb-float{animation:bb-float var(--dur,5s) var(--delay,0s) ease-in-out infinite alternate}
.bb-rise{animation:bb-rise 1.05s cubic-bezier(.25,.85,.35,1) both}
@keyframes bb-pop{0%{transform:scale(.3);opacity:0}40%{transform:scale(.62);opacity:1}100%{transform:scale(1);opacity:1}}
@keyframes bb-float{from{transform:translateZ(0) rotate(0)}to{transform:translate3d(calc(var(--dir,1)*10px),-26px,0) rotate(calc(var(--dir,1)*2.5deg))}}
@keyframes bb-rise{from{transform:translateY(10px) scale(.9);opacity:0}}
@media (prefers-reduced-motion:reduce){.bb-float,.bb-rise{animation:none}.bb-pop{animation-duration:.01s}}
`;

export default function BananaBurst() {
  const stageRef = useRef<HTMLDivElement>(null);
  const pileRef = useRef<HTMLDivElement>(null);
  const engineRef = useRef<Matter.Engine | null>(null);
  const liveRef = useRef<Live[]>([]);
  const [count, setCount] = useState(0);
  const [pressed, setPressed] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [lang, setLang] = useState<"en" | "zh">(() => {
    try { return localStorage.getItem("lang") === "zh" ? "zh" : "en"; } catch { return "en"; }
  });
  const t = (s: string) => (lang === "zh" ? ZH[s] ?? s : s);

  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    try { localStorage.setItem("lang", lang); } catch { /* storage blocked */ }
  }, [lang]);

  useEffect(() => {
    const stage = stageRef.current!;
    const engine = Matter.Engine.create({ enableSleeping: true });
    engine.gravity.y = GRAVITY;
    engineRef.current = engine;
    const runner = Matter.Runner.create();
    Matter.Runner.run(runner, engine);

    let walls: Matter.Body[] = [];
    const buildWalls = () => {
      Matter.Composite.remove(engine.world, walls);
      const W = stage.clientWidth, H = stage.clientHeight, T = 200;
      walls = [
        Matter.Bodies.rectangle(W / 2, H + T / 2, W * 3, T, { isStatic: true, friction: 0.9 }),
        Matter.Bodies.rectangle(-T / 2, H / 2 - 2000, T, H + 4000, { isStatic: true }),
        Matter.Bodies.rectangle(W + T / 2, H / 2 - 2000, T, H + 4000, { isStatic: true }),
      ];
      Matter.Composite.add(engine.world, walls);
      liveRef.current.forEach((o) => Matter.Sleeping.set(o.body, false));
    };
    buildWalls();
    const resizeObs = new ResizeObserver(buildWalls);
    resizeObs.observe(stage);

    let raf = 0;
    const draw = () => {
      for (const o of liveRef.current) {
        if (o.body.isSleeping && o.drawn) continue;
        const { x, y } = o.body.position;
        o.el.style.transform = `translate3d(${(x - o.w / 2).toFixed(1)}px, ${(y - o.h / 2).toFixed(1)}px, 0) rotate(${o.body.angle.toFixed(4)}rad)`;
        o.drawn = true;
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      resizeObs.disconnect();
      Matter.Runner.stop(runner);
      Matter.Engine.clear(engine);
      liveRef.current.forEach((o) => o.el.remove());
      liveRef.current = [];
    };
  }, []);

  const retire = (o: Live) => {
    Matter.Composite.remove(engineRef.current!.world, o.body);
    o.el.classList.add("out");
    setTimeout(() => o.el.remove(), 400);
  };

  const addFruit = (kindId: KindId, x: number, y: number, v: Matter.Vector, popDelay?: number) => {
    const stage = stageRef.current!, engine = engineRef.current!;
    const kind: Kind = KINDS[kindId];
    const scale = Math.min(1, Math.max(0.55, stage.clientWidth / 1000));
    const [lo, hi] = kind.size ?? [44, 125];
    const w = Math.round(rnd(lo, hi) * scale);
    const h = Math.round((w * kind.h) / kind.w);
    const opts = { restitution: 0.18, friction: 0.6, frictionAir: 0.012, density: 0.0012, angle: rnd(-0.3, 0.3) };
    const body = kind.shape === "tall"
      ? Matter.Bodies.rectangle(x, y, w * 0.85, h * 0.75, { ...opts, chamfer: { radius: w * 0.35 } })
      : kind.shape === "circle"
      ? Matter.Bodies.circle(x, y, w * 0.3, opts)
      : Matter.Bodies.rectangle(x, y, w * 0.78, h * 0.5, { ...opts, chamfer: { radius: h * 0.22 } });
    Matter.Body.setVelocity(body, v);
    Matter.Body.setAngularVelocity(body, rnd(-0.09, 0.09));
    Matter.Composite.add(engine.world, body);
    const el = document.createElement("div");
    el.className = "bb-body" + (Math.random() < 0.5 ? " flip" : "");
    el.style.width = `${w}px`;
    el.style.height = `${h}px`;
    const img = `<img alt="" draggable="false" src="${kind.src}">`;
    el.innerHTML = popDelay === undefined ? img : `<span class="bb-pop" style="animation-delay:${popDelay}ms">${img}</span>`;
    pileRef.current!.appendChild(el);
    liveRef.current.push({ body, el, w, h, drawn: false });
  };

  const trim = () => {
    const live = liveRef.current, max = stageRef.current!.clientWidth < 600 ? 120 : 260;
    while (live.length > max) retire(live.shift()!);
    setCount(live.length);
  };

  const spawn = (from: HTMLElement, dy: number, pool: KindId[]) => {
    const stage = stageRef.current!;
    const r = from.getBoundingClientRect(), s = stage.getBoundingClientRect();
    const cx = r.left + r.width / 2 - s.left, cy = r.top + r.height / 2 - s.top + dy;
    const W = stage.clientWidth;
    for (let i = 0; i < BURST; i++) {
      const x = cx + rnd(-60, 60), y = cy + rnd(-40, 30);
      const vx = Math.max(-16, Math.min(16, (W * rnd(0.06, 0.94) - x) / 40));
      addFruit(pick(pool), x, y, { x: vx, y: rnd(-7.5, -4.5) }, i * 18);
    }
    trim();
  };

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const W = stageRef.current!.clientWidth, n = W < 600 ? 14 : 28, pool = STICKERS[0].pool;
    const timers = Array.from({ length: n }, (_, i) => setTimeout(() => {
      addFruit(pick(pool), stageRef.current!.clientWidth * rnd(0.04, 0.96), rnd(-260, -120), { x: rnd(-1.2, 1.2), y: rnd(3, 7) });
      trim();
    }, 350 + (i / n) * 1600 + rnd(0, 60)));
    return () => timers.forEach(clearTimeout);
  }, []);

  const pressSticker = (e: React.MouseEvent<HTMLButtonElement>, st: Sticker) => {
    spawn(e.currentTarget, 0, st.pool);
    setPressed(st.id);
    setTimeout(() => setPressed(null), 110);
  };

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!query.trim()) return;
    spawn(e.currentTarget, -50, MIXED);
    setQuery("");
  };

  const clear = () => {
    liveRef.current.splice(0).forEach(retire);
    setCount(0);
  };

  const countText = count === 0 ? "" : lang === "zh" ? `地上有 ${count} 个水果` : `${count} pieces of fruit on the floor`;
  const icon = "grid size-11 flex-none cursor-pointer place-items-center rounded-full border-0 bg-transparent text-[#444746] hover:bg-[#f0f4f9] focus-visible:outline-2 focus-visible:outline-[#0b57d0]";
  const pill = "h-10 rounded-full bg-white/85 px-4 text-sm font-medium text-[#1f1f1f] shadow-[0_1px_2px_rgba(60,64,67,.2)] hover:bg-white focus-visible:outline-2 focus-visible:outline-[#0b57d0]";

  return (
    <main ref={stageRef} className="fixed inset-0 overflow-hidden bg-[#f8fafd] font-['Google_Sans_Flex','Noto_Sans_SC',system-ui,sans-serif] text-[#1f1f1f]">
      <style>{CSS}</style>
      <div className="pointer-events-none absolute left-1/2 top-[58%] aspect-[1.6] w-[min(1100px,140vw)] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(closest-side,rgba(168,206,255,.75),rgba(200,225,255,.35)_55%,transparent)]" />
      <div className="absolute left-4 top-[22px] z-[5] text-sm tabular-nums text-[#5f6368]" aria-live="polite">{countText}</div>
      <div className="absolute right-4 top-4 z-[5] flex gap-2" role="group" aria-label="Controls">
        <button type="button" className={pill} onClick={() => setLang(lang === "en" ? "zh" : "en")}>{lang === "en" ? "中文" : "EN"}</button>
        <button type="button" className={pill} onClick={clear}>{t("Clear pile")}</button>
      </div>
      <div className="bb-rise absolute inset-x-0 mx-auto top-[14vh] z-[3] w-[min(560px,90vw)] text-center md:top-[20vh]">
        <h1 className="m-0 text-[clamp(30px,4.2vw,44px)] font-normal leading-[1.1] tracking-[-0.01em] [text-wrap:balance]">{t("Go bananas")}</h1>
        <p className="mt-3 text-[17px] text-[#5f6368] [text-wrap:balance]">{t("Press a fruit, or type and hit Enter.")}</p>
      </div>
      <form
        onSubmit={submit}
        autoComplete="off"
        className="bb-rise absolute inset-x-0 mx-auto top-[36vh] z-[4] flex h-16 w-[min(660px,calc(100vw-32px))] items-center gap-1 rounded-[32px] bg-white px-2.5 shadow-[0_2px_6px_rgba(31,31,31,.08),0_10px_28px_rgba(66,133,244,.12)] focus-within:shadow-[0_2px_6px_rgba(31,31,31,.1),0_10px_32px_rgba(66,133,244,.2)] md:top-[46vh]"
      >
        <button type="button" aria-label={t("Add")} className={icon}><Plus className="size-[22px]" /></button>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t("Ask anything")}
          aria-label={t("Ask anything")}
          className="h-full flex-1 border-0 bg-transparent px-1.5 text-base text-[#1f1f1f] outline-none placeholder:text-[#5f6368]"
        />
        {query.trim() ? (
          <button type="submit" aria-label={t("Send")} className={`${icon} bg-[#1f1f1f] text-white hover:bg-[#3c4043]`}><ArrowUp className="size-[22px]" /></button>
        ) : (
          <button type="button" aria-label={t("Voice")} className={icon}><Mic className="size-[22px]" /></button>
        )}
      </form>
      <div
        role="group"
        aria-label="Fruit"
        className="bb-rise absolute left-[calc(50%-155px)] top-[calc(36vh-84px)] z-[4] flex h-[83px] items-end gap-1.5 md:left-[calc(50%-219px)] md:top-[calc(46vh-112px)] md:h-[124px]"
      >
        {STICKERS.map((st) => (
          <button
            key={st.id}
            type="button"
            aria-label={t(st.label)}
            onClick={(e) => pressSticker(e, st)}
            style={{ "--dur": st.float[0], "--delay": st.float[1], "--dir": st.float[2] } as React.CSSProperties}
            className={`group flex-none cursor-pointer border-0 bg-transparent p-0 focus-visible:rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-[6px] focus-visible:outline-[#0b57d0] ${st.big ? "h-[83px] w-[112px] md:h-[124px] md:w-[168px]" : "h-[79px] w-[51px] md:h-[112px] md:w-[73px]"}`}
          >
            <span className="bb-float block h-full w-full">
              <img
                src={st.img}
                alt=""
                draggable={false}
                className={`block h-full w-full select-none drop-shadow-[0_14px_18px_rgba(60,64,67,.22)] transition-transform ${pressed === st.id ? "scale-90 rotate-2 duration-75" : "duration-250 ease-[cubic-bezier(.34,1.56,.64,1)] group-hover:scale-[1.06] group-hover:-rotate-3"}`}
              />
            </span>
          </button>
        ))}
      </div>
      <div ref={pileRef} className="pointer-events-none absolute inset-0 z-[2]" />
    </main>
  );
}
