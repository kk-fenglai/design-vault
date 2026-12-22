/* index.css
@import url("https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600&family=Geist+Mono:wght@400;500&family=Noto+Sans+SC:wght@400;600&display=swap");
@import "tailwindcss";
@theme inline {
  --font-sans: "Geist", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "Geist Mono", "Noto Sans SC", ui-monospace, monospace;
  --color-background: #fdfdfd;
  --color-foreground: #0b0b0b;
  --color-ink-soft: #4a4a4a;
  --color-muted: #6b6b6b;
  --color-line: #e8e8e8;
  --color-wash: #f3f3f3;
  --color-accent: #2b33ff;
  --color-accent-deep: #1f26d6;
}
html, body { overflow-x: clip; }
html { background: var(--color-background); color: var(--color-foreground); -webkit-font-smoothing: antialiased; }
.display { font-size: clamp(44px, 5.83vw, 96px); line-height: 1.04; letter-spacing: -0.045em; font-weight: 600; }
.mono-label { font-family: var(--font-mono); font-size: 11px; font-weight: 500; letter-spacing: 0.08em; text-transform: uppercase; }
html[lang="zh-CN"] .display { line-height: 1.3; letter-spacing: 0; }
html[lang="zh-CN"] [class*="tracking-"], html[lang="zh-CN"] .mono-label { letter-spacing: 0; }
@keyframes pulse-dot { 0%, 100% { opacity: 1; } 50% { opacity: 0.35; } }
.live-dot { animation: pulse-dot 1.6s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .live-dot { animation: none; } }
*/
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Check, History, LayoutGrid, LockKeyhole, Menu, X, Zap, type LucideIcon } from "lucide-react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

type Lang = "en" | "zh";
type T = (s: string) => string;

const ZH: Record<string, string> = {
  "Product": "产品",
  "Sources": "数据源",
  "Pricing": "价格",
  "Talk to sales": "联系销售",
  "Open menu": "打开菜单",
  "Live · 1.7B events synced today": "实时 · 今日已同步 17 亿条事件",
  "Data, braided": "每一份数据，",
  "into one stream": "拧成一股流",
  "Braidline streams every table, event and file into the warehouse you already use. Change capture in seconds, no scripts to babysit.": "Braidline 把每张表、每个事件、每个文件实时送进你现有的数仓。变更秒级捕获，不用再守着脚本。",
  "Start syncing": "开始同步",
  "Watch a demo": "观看演示",
  "Twisted strands of beads flowing like data": "像数据一样流动的串珠绞绳",
  "Plumbing you never have to think about.": "从此不用再操心的数据管道。",
  "Connect a source once. Braidline handles schema changes, retries and replays by itself.": "数据源只需连接一次。表结构变化、失败重试和数据回放，Braidline 全部自动处理。",
  "Streaming capture": "流式捕获",
  "Row-level changes land in seconds from relational and document databases.": "关系型和文档型数据库的行级变更，几秒内送达。",
  "280+ sources": "280+ 数据源",
  "Databases, SaaS apps, event buses and files, all prebuilt.": "数据库、SaaS 应用、事件总线和文件，全部开箱即用。",
  "Replay any hour": "任意时刻回放",
  "Rewind a destination to any point in the last 30 days.": "把目标库回退到过去 30 天里的任意时间点。",
  "Audited security": "通过审计的安全",
  "Encrypted in transit and at rest, with regional data pinning.": "传输和存储全程加密，数据可固定在指定地区。",
  "How it works": "工作方式",
  "From source to sheet in three moves.": "三步，从数据源到报表。",
  "Connect": "连接",
  "Pick a source, paste credentials, choose tables. No agents to install.": "选一个数据源，填入凭据，勾选要同步的表。无需安装任何代理。",
  "≈ 2 min": "约 2 分钟",
  "Map": "映射",
  "Braidline infers types and keys, then keeps them in step as the source changes.": "Braidline 自动推断字段类型和主键，源表变化时同步跟上。",
  "≈ 1 min": "约 1 分钟",
  "Stream": "同步",
  "Changes flow continuously. Alerts fire only when a human is actually needed.": "变更持续流入。只有真正需要人处理时才会发出告警。",
  "Always on": "全天候运行",
  "events moved per day": "每天搬运的事件数",
  "pipeline uptime, last 12 months": "过去 12 个月的管道可用率",
  "median change-to-warehouse lag": "变更到数仓的中位延迟",
  "prebuilt source connectors": "预置数据源连接器",
  "Plugs into the stack you already run.": "直接接入你现有的技术栈。",
  "Every connector is maintained by us and versioned with your pipeline.": "每个连接器都由我们维护，并随你的管道一起做版本管理。",
  "Browse all sources": "查看全部数据源",
  "Relational DB": "关系型数据库",
  "Document store": "文档数据库",
  "Event bus": "事件总线",
  "Object storage": "对象存储",
  "Billing API": "计费接口",
  "Ad platform": "广告平台",
  "Product analytics": "产品分析",
  "Warehouse": "数据仓库",
  "Lakehouse": "湖仓",
  "Spreadsheet": "电子表格",
  "Webhooks": "Webhook 回调",
  "Pay for rows, not seats.": "按数据行计费，不按席位。",
  "Starter": "入门版",
  "/ month": "/ 月",
  "Up to 5M rows a month": "每月最多 500 万行",
  "10 sources": "10 个数据源",
  "Hourly syncs": "每小时同步",
  "Community support": "社区支持",
  "Start free": "免费开始",
  "Growth": "成长版",
  "Most teams": "多数团队之选",
  "Up to 200M rows a month": "每月最多 2 亿行",
  "Unlimited sources": "不限数据源",
  "30-day replay": "30 天回放",
  "Email + chat support": "邮件和在线客服",
  "Start a trial": "开始试用",
  "Scale": "企业版",
  "Custom": "定制",
  "Billions of rows, committed pricing": "数十亿行，承诺用量价格",
  "Private networking": "私有网络",
  "Regional data pinning": "数据驻留指定地区",
  "Named engineer on call": "专属值班工程师",
  "Stop babysitting": "别再守着",
  "pipelines.": "数据管道了。",
  "Start syncing in under ten minutes.": "十分钟内开始同步。",
  "Real-time data movement for teams that would rather ship.": "给更想专注交付的团队的实时数据搬运。",
  "Company": "公司",
  "Resources": "资源",
  "Platform": "平台",
  "Changelog": "更新日志",
  "About": "关于我们",
  "Careers": "招聘",
  "Contact": "联系我们",
  "Docs": "文档",
  "Status": "运行状态",
  "Security": "安全",
  "© 2026 Braidline Inc. All rights reserved.": "© 2026 Braidline Inc. 保留所有权利。",
  "All systems streaming": "所有系统运行正常",
  "Language": "语言",
};

const NAV_LINKS = [
  { label: "Product", href: "#features" },
  { label: "Sources", href: "#sources" },
  { label: "Pricing", href: "#pricing" },
];

const FEATURES: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Zap, title: "Streaming capture", text: "Row-level changes land in seconds from relational and document databases." },
  { icon: LayoutGrid, title: "280+ sources", text: "Databases, SaaS apps, event buses and files, all prebuilt." },
  { icon: History, title: "Replay any hour", text: "Rewind a destination to any point in the last 30 days." },
  { icon: LockKeyhole, title: "Audited security", text: "Encrypted in transit and at rest, with regional data pinning." },
];

const STEPS = [
  { n: "01", title: "Connect", text: "Pick a source, paste credentials, choose tables. No agents to install.", meta: "≈ 2 min" },
  { n: "02", title: "Map", text: "Braidline infers types and keys, then keeps them in step as the source changes.", meta: "≈ 1 min" },
  { n: "03", title: "Stream", text: "Changes flow continuously. Alerts fire only when a human is actually needed.", meta: "Always on" },
];

const NUMBERS = [
  { value: "1.7B", caption: "events moved per day" },
  { value: "99.99%", caption: "pipeline uptime, last 12 months" },
  { value: "<3s", caption: "median change-to-warehouse lag" },
  { value: "280+", caption: "prebuilt source connectors" },
];

const SOURCES = ["Relational DB", "Document store", "Event bus", "Object storage", "Billing API", "CRM", "Ad platform", "Product analytics", "Warehouse", "Lakehouse", "Spreadsheet", "Webhooks"];

const TIERS = [
  { name: "Starter", price: "$0", unit: "/ month", allowance: "Up to 5M rows a month", items: ["10 sources", "Hourly syncs", "Community support"], cta: "Start free", featured: false },
  { name: "Growth", price: "$480", unit: "/ month", allowance: "Up to 200M rows a month", items: ["Unlimited sources", "Streaming capture", "30-day replay", "Email + chat support"], cta: "Start a trial", featured: true },
  { name: "Scale", price: "Custom", unit: "", allowance: "Billions of rows, committed pricing", items: ["Private networking", "Regional data pinning", "Named engineer on call"], cta: "Talk to sales", featured: false },
];

const FOOTER_COLUMNS = [
  { heading: "Product", links: ["Platform", "Sources", "Pricing", "Changelog"] },
  { heading: "Company", links: ["About", "Careers", "Contact"] },
  { heading: "Resources", links: ["Docs", "Status", "Security"] },
];

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
const useT = (): T => {
  const { lang } = useContext(LangContext);
  return (s) => (lang === "zh" ? ZH[s] ?? s : s);
};

const ease = [0, 0, 0.2, 1] as const;

function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const still = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={still ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease, delay }}
    >
      {children}
    </motion.div>
  );
}

function Logo() {
  return (
    <a href="#" className="flex items-center gap-2.5">
      <svg viewBox="0 0 22 22" width="22" height="22" aria-hidden="true">
        <circle cx="11" cy="11" r="11" fill="#0b0b0b" />
        <path d="M5.5 8.5c2.2 0 3.3 5 5.5 5s3.3-5 5.5-5M5.5 13.5c2.2 0 3.3-5 5.5-5s3.3 5 5.5 5" fill="none" stroke="#fdfdfd" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
      <span className="text-[17px] font-semibold tracking-[-0.02em]">Braidline</span>
    </a>
  );
}

function LangSwitch() {
  const { lang, setLang } = useContext(LangContext);
  const t = useT();
  const btn = (l: Lang, label: string) => (
    <button
      type="button"
      aria-pressed={lang === l}
      onClick={() => setLang(l)}
      className={`mono-label px-2 py-1 transition-colors duration-200 ${lang === l ? "text-foreground" : "text-muted hover:text-foreground"}`}
    >
      {label}
    </button>
  );
  return (
    <div role="group" aria-label={t("Language")} className="flex items-center justify-center gap-1 border-l border-line px-3">
      {btn("en", "EN")}
      <span className="h-3 w-px bg-line" />
      {btn("zh", "中文")}
    </div>
  );
}

function Nav() {
  const t = useT();
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-background">
      <div className="flex h-[58px] items-stretch justify-between">
        <div className="flex items-center pl-5 md:pl-10"><Logo /></div>
        <nav className="flex md:grid md:w-[49%] md:grid-cols-[0.8fr_1fr_1fr_1fr_1.25fr]">
          <LangSwitch />
          {NAV_LINKS.map((l) => (
            <a key={l.label} href={l.href} className="hidden items-center justify-center border-l border-line text-[15px] font-medium transition-colors duration-200 hover:bg-wash md:flex">
              {t(l.label)}
            </a>
          ))}
          <a href="#cta" className="hidden items-center justify-center bg-accent text-[15px] font-medium text-white transition-colors duration-200 hover:bg-accent-deep md:flex">
            {t("Talk to sales")}
          </a>
          <button
            type="button"
            aria-label={t("Open menu")}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            className="flex w-[58px] items-center justify-center bg-accent text-white md:hidden"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>
      </div>
      {open && (
        <div className="border-t border-line bg-background md:hidden">
          {[...NAV_LINKS, { label: "Talk to sales", href: "#cta" }].map((l, i) => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => setOpen(false)}
              className={`flex h-14 items-center px-5 text-[17px] font-medium ${i ? "border-t border-line" : ""} ${l.label === "Talk to sales" ? "text-accent" : ""}`}
            >
              {t(l.label)}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}

function Band() {
  return (
    <div className="relative h-12 border-b border-line">
      <span className="absolute bottom-0 left-[51%] top-0 hidden w-px bg-line md:block" />
    </div>
  );
}

function HelixPanel() {
  const t = useT();
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const host = hostRef.current!;
    const canvas = canvasRef.current!;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
    } catch {
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1;
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
    camera.position.set(0, 0, 22);
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    const sun = new THREE.DirectionalLight(0xffffff, 1.6);
    sun.position.set(-6, 8, 10);
    scene.add(sun);

    const STRANDS = 20, BEADS = 76, SPACING = 0.4, RADIUS = 1.5, TWIST = 0.4, SPEED = 0.9;
    const LENGTH = BEADS * SPACING;
    const ropes = [
      { dir: new THREE.Vector3(0.8, 1, 0).normalize(), origin: new THREE.Vector3(0, 0, 0.9), phase: 0 },
      { dir: new THREE.Vector3(-0.8, 1, 0).normalize(), origin: new THREE.Vector3(0, 0, -0.9), phase: 1.1 },
    ].map((r) => {
      const u = new THREE.Vector3().crossVectors(r.dir, new THREE.Vector3(0, 0, 1)).normalize();
      const v = new THREE.Vector3().crossVectors(r.dir, u).normalize();
      return { ...r, u, v };
    });

    const geometry = new THREE.SphereGeometry(0.22, 12, 8);
    const material = new THREE.MeshStandardMaterial({ color: 0x2a2a2a, roughness: 0.32, metalness: 0.05 });
    const mesh = new THREE.InstancedMesh(geometry, material, ropes.length * STRANDS * BEADS);
    const group = new THREE.Group();
    group.add(mesh);
    scene.add(group);

    const m4 = new THREE.Matrix4();
    const p = new THREE.Vector3();
    const layout = (time: number) => {
      let i = 0;
      for (const r of ropes) for (let j = 0; j < STRANDS; j++) for (let k = 0; k < BEADS; k++) {
        const s = ((k * SPACING + time * SPEED) % LENGTH) - LENGTH / 2;
        const th = (j * Math.PI * 2) / STRANDS + s * TWIST + r.phase;
        p.copy(r.origin).addScaledVector(r.dir, s).addScaledVector(r.u, RADIUS * Math.cos(th)).addScaledVector(r.v, RADIUS * Math.sin(th));
        m4.makeTranslation(p.x, p.y, p.z);
        mesh.setMatrixAt(i++, m4);
      }
      mesh.instanceMatrix.needsUpdate = true;
    };

    const panelA = new THREE.Color("#c6c6c6"), panelB = new THREE.Color("#232323");
    const beadA = new THREE.Color("#2a2a2a"), beadB = new THREE.Color("#dcdcdc");
    const clear = new THREE.Color();
    let m = 0, mTarget = 0, px = 0, py = 0, tx = 0, ty = 0, visible = true, dirty = true, time = 0, last = performance.now(), raf = 0;

    const onEnter = () => (mTarget = 1);
    const onLeave = () => { mTarget = 0; tx = 0; ty = 0; };
    const onMove = (e: PointerEvent) => {
      const b = host.getBoundingClientRect();
      tx = ((e.clientX - b.left) / b.width) * 2 - 1;
      ty = ((e.clientY - b.top) / b.height) * 2 - 1;
    };
    host.addEventListener("pointerenter", onEnter);
    host.addEventListener("pointerleave", onLeave);
    host.addEventListener("pointermove", onMove);

    const resize = () => {
      const w = host.clientWidth, h = host.clientHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      dirty = true;
    };
    const ro = new ResizeObserver(resize);
    ro.observe(host);
    resize();
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(host);

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (!visible) return;
      if (still) {
        if (!dirty && m === mTarget) return;
        m = mTarget;
        dirty = false;
      } else {
        time += dt;
        m += (mTarget - m) * (1 - Math.exp(-dt * 6));
      }
      if (!still) {
        const k = 1 - Math.exp(-dt * 4);
        px += (tx - px) * k;
        py += (ty - py) * k;
      }
      layout(time);
      group.rotation.y = still ? 0 : Math.sin(time * 0.25) * 0.22 + px * 0.12;
      group.rotation.x = still ? 0 : -py * 0.12;
      renderer.setClearColor(clear.copy(panelA).lerp(panelB, m), 1);
      material.color.copy(beadA).lerp(beadB, m);
      renderer.render(scene, camera);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      host.removeEventListener("pointerenter", onEnter);
      host.removeEventListener("pointerleave", onLeave);
      host.removeEventListener("pointermove", onMove);
      geometry.dispose();
      material.dispose();
      mesh.dispose();
      envTex.dispose();
      pmrem.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div ref={hostRef} className="relative min-h-[440px] bg-[#c6c6c6] md:min-h-[728px]">
      <canvas ref={canvasRef} role="img" aria-label={t("Twisted strands of beads flowing like data")} className="absolute inset-0 h-full w-full" />
    </div>
  );
}

function Hero() {
  const t = useT();
  const still = useReducedMotion();
  const rise = (i: number) => ({
    initial: still ? false : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease, delay: 0.12 + i * 0.08 },
  });
  return (
    <section className="grid gap-px border-b border-line bg-line md:grid-cols-[51%_1fr]">
      <div className="flex flex-col justify-center bg-background px-5 py-14 md:min-h-[728px] md:px-10 md:py-16">
        <motion.div {...rise(0)} className="inline-flex items-center gap-2.5 self-start rounded-[2px] bg-white px-3 py-2 shadow-[0_1px_2px_rgba(0,0,0,0.06),0_0_0_1px_rgba(0,0,0,0.04)]">
          <span className="live-dot h-1.5 w-1.5 bg-accent" />
          <span className="mono-label text-accent">{t("Live · 1.7B events synced today")}</span>
        </motion.div>
        <motion.h1 {...rise(1)} className="display mt-8">
          <span className="block text-ink-soft">{t("Data, braided")}</span>
          <span className="block text-foreground">{t("into one stream")}</span>
        </motion.h1>
        <motion.p {...rise(2)} className="mt-7 max-w-[440px] text-[16px] leading-[1.6] text-muted">
          {t("Braidline streams every table, event and file into the warehouse you already use. Change capture in seconds, no scripts to babysit.")}
        </motion.p>
        <motion.div {...rise(3)} className="mt-9 flex flex-wrap gap-3">
          <a href="#cta" className="inline-flex h-[50px] items-center border border-foreground bg-foreground px-7 text-[15px] font-medium text-white transition-colors duration-200 hover:border-accent hover:bg-accent">{t("Start syncing")}</a>
          <a href="#how" className="inline-flex h-[50px] items-center border border-foreground px-7 text-[15px] font-medium text-foreground transition-colors duration-200 hover:bg-foreground hover:text-white">{t("Watch a demo")}</a>
        </motion.div>
      </div>
      <HelixPanel />
    </section>
  );
}

function Features() {
  const t = useT();
  return (
    <section id="features" className="grid gap-px border-b border-line bg-line md:grid-cols-[51%_1fr]">
      <div className="bg-background">
        <Reveal className="flex h-full flex-col justify-between gap-10 px-5 py-10 md:min-h-[200px] md:px-10">
          <h2 className="max-w-[460px] text-[22px] font-semibold leading-[1.25] tracking-[-0.02em]">{t("Plumbing you never have to think about.")}</h2>
          <p className="max-w-[390px] text-[13.5px] leading-[1.55] text-muted">{t("Connect a source once. Braidline handles schema changes, retries and replays by itself.")}</p>
        </Reveal>
      </div>
      <div className="grid grid-cols-2 gap-px bg-line md:grid-cols-4">
        {FEATURES.map(({ icon: Icon, title, text }, i) => (
          <div key={title} className="bg-background">
            <Reveal delay={i * 0.08} className="px-5 py-8 md:px-6">
              <Icon size={18} strokeWidth={1.75} />
              <h3 className="mt-6 text-[17px] font-semibold leading-[1.3] tracking-[-0.01em]">{t(title)}</h3>
              <p className="mt-2 text-[13.5px] leading-[1.55] text-muted">{t(text)}</p>
            </Reveal>
          </div>
        ))}
      </div>
    </section>
  );
}

function SectionHeader({ label, title, wide = false }: { label: string; title: string; wide?: boolean }) {
  const t = useT();
  return (
    <Reveal className="flex flex-col gap-4 border-b border-line px-5 pb-12 pt-20 md:px-10">
      <p className="mono-label text-muted">{t(label)}</p>
      <h2 className={`${wide ? "max-w-[560px]" : ""} text-[36px] font-semibold leading-[1.1] tracking-[-0.03em]`}>{t(title)}</h2>
    </Reveal>
  );
}

function HowItWorks() {
  const t = useT();
  return (
    <section id="how">
      <SectionHeader label="How it works" title="From source to sheet in three moves." wide />
      <div className="grid gap-px border-b border-line bg-line md:grid-cols-3">
        {STEPS.map((s, i) => (
          <div key={s.n} className="bg-background transition-colors duration-200 hover:bg-wash">
            <Reveal delay={i * 0.08} className="flex h-full min-h-[260px] flex-col px-5 py-10 md:px-10">
              <p className="mono-label text-accent">{s.n}</p>
              <h3 className="mt-auto pt-16 text-[22px] font-semibold leading-[1.25] tracking-[-0.02em]">{t(s.title)}</h3>
              <p className="mt-3 max-w-[340px] text-[15px] leading-[1.6] text-muted">{t(s.text)}</p>
              <p className="mono-label mt-6">{t(s.meta)}</p>
            </Reveal>
          </div>
        ))}
      </div>
    </section>
  );
}

function Numbers() {
  const t = useT();
  return (
    <section className="grid grid-cols-2 gap-px border-b border-line bg-line md:grid-cols-4">
      {NUMBERS.map((n, i) => (
        <div key={n.value} className="bg-background">
          <Reveal delay={i * 0.08} className="px-5 py-12 md:px-10">
            <p className="text-[44px] font-semibold leading-none tracking-[-0.045em] md:text-[64px]">{n.value}</p>
            <p className="mt-4 text-[13.5px] text-muted">{t(n.caption)}</p>
          </Reveal>
        </div>
      ))}
    </section>
  );
}

function Sources() {
  const t = useT();
  return (
    <section id="sources" className="grid gap-px border-b border-line bg-line md:grid-cols-[51%_1fr]">
      <div className="bg-background">
        <Reveal className="flex flex-col gap-6 px-5 py-16 md:px-10">
          <p className="mono-label text-muted">{t("Sources")}</p>
          <h2 className="max-w-[460px] text-[36px] font-semibold leading-[1.1] tracking-[-0.03em]">{t("Plugs into the stack you already run.")}</h2>
          <p className="max-w-[400px] text-[15px] leading-[1.6] text-muted">{t("Every connector is maintained by us and versioned with your pipeline.")}</p>
          <a href="#sources" className="inline-flex items-center gap-1.5 self-start text-[15px] font-medium underline underline-offset-4 transition-colors duration-200 hover:text-accent">
            {t("Browse all sources")}
            <ArrowUpRight size={16} />
          </a>
        </Reveal>
      </div>
      <Reveal className="grid grid-cols-2 gap-px bg-line sm:grid-cols-3">
        {SOURCES.map((s) => (
          <div key={s} className="group flex min-h-[88px] items-center gap-3 bg-background px-5 transition-colors duration-200 hover:bg-wash md:px-6">
            <span className="h-1.5 w-1.5 bg-foreground transition-colors duration-200 group-hover:bg-accent" />
            <span className="mono-label">{t(s)}</span>
          </div>
        ))}
      </Reveal>
    </section>
  );
}

function Pricing() {
  const t = useT();
  return (
    <section id="pricing">
      <SectionHeader label="Pricing" title="Pay for rows, not seats." />
      <div className="grid gap-px border-b border-line bg-line md:grid-cols-3">
        {TIERS.map((tier, i) => (
          <div key={tier.name} className="relative bg-background">
            {tier.featured && <span className="absolute inset-x-0 top-0 h-[3px] bg-accent" />}
            <Reveal delay={i * 0.08} className="flex h-full flex-col px-5 py-10 md:px-10">
              <p className="flex items-center gap-3 text-[17px] font-semibold">
                {t(tier.name)}
                {tier.featured && <span className="mono-label text-accent">{t("Most teams")}</span>}
              </p>
              <p className="mt-6">
                <span className="text-[48px] font-semibold leading-none tracking-[-0.04em]">{t(tier.price)}</span>
                {tier.unit && <span className="ml-1 text-[15px] text-muted">{t(tier.unit)}</span>}
              </p>
              <p className="mt-3 text-[13.5px] text-muted">{t(tier.allowance)}</p>
              <ul className="mt-8 flex-1 space-y-3 text-[15px]">
                {tier.items.map((item) => (
                  <li key={item} className="flex items-center gap-3"><Check size={16} />{t(item)}</li>
                ))}
              </ul>
              <a
                href="#cta"
                className={`mt-10 flex h-[50px] items-center justify-center text-[15px] font-medium transition-colors duration-200 ${
                  tier.featured ? "bg-foreground text-white hover:bg-accent" : "border border-foreground hover:bg-foreground hover:text-white"
                }`}
              >
                {t(tier.cta)}
              </a>
            </Reveal>
          </div>
        ))}
      </div>
    </section>
  );
}

function CallToAction() {
  const t = useT();
  return (
    <section id="cta" className="grid items-end gap-10 bg-foreground px-5 py-16 text-white md:grid-cols-[51%_1fr] md:px-10 md:py-24">
      <Reveal>
        <h2 className="display">
          <span className="block text-white/55">{t("Stop babysitting")}</span>
          <span className="block text-white">{t("pipelines.")}</span>
        </h2>
      </Reveal>
      <Reveal delay={0.08}>
        <p className="text-[17px] text-white/70">{t("Start syncing in under ten minutes.")}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#" className="inline-flex h-[50px] items-center bg-accent px-7 text-[15px] font-medium text-white transition-colors duration-200 hover:bg-accent-deep">{t("Start syncing")}</a>
          <a href="#" className="inline-flex h-[50px] items-center border border-white/40 px-7 text-[15px] font-medium text-white transition-colors duration-200 hover:bg-white hover:text-foreground">{t("Talk to sales")}</a>
        </div>
      </Reveal>
    </section>
  );
}

function Footer() {
  const t = useT();
  return (
    <footer>
      <div className="grid grid-cols-3 gap-px border-b border-line bg-line md:grid-cols-[51%_1fr_1fr_1fr]">
        <div className="col-span-3 bg-background px-5 py-12 md:col-span-1 md:px-10">
          <Logo />
          <p className="mt-4 max-w-[300px] text-[13.5px] leading-[1.55] text-muted">{t("Real-time data movement for teams that would rather ship.")}</p>
        </div>
        {FOOTER_COLUMNS.map((col) => (
          <div key={col.heading} className="bg-background px-5 py-12 md:px-10">
            <p className="mono-label text-muted">{t(col.heading)}</p>
            <ul className="mt-5 space-y-3 text-[15px]">
              {col.links.map((l) => (
                <li key={l}><a href="#" className="transition-colors duration-200 hover:text-accent">{t(l)}</a></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="flex flex-col gap-2 px-5 py-5 md:flex-row md:justify-between md:px-10">
        <p className="mono-label text-muted">{t("© 2026 Braidline Inc. All rights reserved.")}</p>
        <p className="mono-label flex items-center gap-2 text-muted">
          <span className="live-dot h-1.5 w-1.5 bg-accent" />
          {t("All systems streaming")}
        </p>
      </div>
    </footer>
  );
}

export default function App() {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    try {
      if (localStorage.getItem("lang") === "zh") setLangState("zh");
    } catch {}
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  }, [lang]);

  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem("lang", l);
    } catch {}
  };

  return (
    <LangContext.Provider value={{ lang, setLang }}>
      <div className="min-h-screen bg-background font-sans text-foreground">
        <Nav />
        <main>
          <Band />
          <Hero />
          <Band />
          <Features />
          <Band />
          <HowItWorks />
          <Numbers />
          <Band />
          <Sources />
          <Band />
          <Pricing />
          <CallToAction />
        </main>
        <Footer />
      </div>
    </LangContext.Provider>
  );
}
