/* index.css
@import url("https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500&family=Noto+Sans+SC:wght@300;400;500&display=swap");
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

.gear { position: absolute; inset: -10%; width: 120%; height: 120%; mix-blend-mode: multiply; transition: transform 0.7s cubic-bezier(0.4, 0, 0.2, 1); }
.gear:hover { transform: rotate(90deg); }
@keyframes gear-in { from { opacity: 0; transform: scale(0.4) rotate(-90deg); } to { opacity: 1; transform: none; } }
.gear-in { animation: gear-in 0.5s cubic-bezier(0.2, 0.7, 0.2, 1) backwards; }
@media (prefers-reduced-motion: reduce) { .gear-in { animation: none; } .gear, .gear:hover { transition: none; transform: none; } }
*/
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { motion } from "motion/react";
import { ArrowUp, ChevronLeft } from "lucide-react";

type Lang = "en" | "zh";
type T = (s: string) => string;

const ZH: Record<string, string> = {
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
};

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
const useT = (): T => {
  const { lang } = useContext(LangContext);
  return (s: string) => (lang === "zh" ? ZH[s] ?? s : s);
};

// ---------- data ----------
const GEAR_PATH = "M30 0H56V14H64V0H90L120 30V56H106V64H120V90L90 120H64V106H56V120H30L0 90V64H14V56H0V30Z";
const TILE: Record<string, string> = { P: "#f33f6f", Y: "#f2cd26", G: "#25a333", B: "#00bae5", O: "#f97101", D: "#157a2e" };
const WALL_DESKTOP = ["BP.GYPOB.PDYP", "PYPBPGPPOPBPG", "OPDP.PY.PGPOP", "P.PPPBPPP.PPY", "PPGPPPPOPPPPP"];
const WALL_MOBILE = ["PBPY", "PPGP", "YOP.", "P.PG", "DPBP", "PPPO"];
const MAIN_LINKS = ["Projects", "Services", "Insights", "About"];
const BOTTOM_LINKS = ["Contact", "Search", "Careers"];
const FILTERS = ["All", "Storage", "Grid modelling", "Microgrids", "Solar", "Wind", "Policy"];
const PROJECTS = [
  { title: "Tidewater Islands Hybrid Power Masterplan", subtitle: "Diesel-free electricity for six outer islands by 2032", tags: ["Storage", "Microgrids", "Solar", "Policy"], img: "https://picsum.photos/id/16/1600/900", alt: "Rocky shoreline beside a calm blue sea", body: "A staged plan that pairs rooftop solar, community batteries and small wind turbines so each island grid can retire its diesel generators without a single planned blackout." },
  { title: "Riverbend Pumped Hydro Feasibility Review", subtitle: "Testing a 400 MWh storage scheme inside a retired quarry", tags: ["Storage", "Grid modelling"], img: "https://picsum.photos/id/28/1600/900", alt: "Green river gorge with forested slopes", body: "Geology, water rights, grid connection and cost were tested side by side, giving the regional council one clear answer on whether the old quarry can store a city's evening peak." },
  { title: "Open Grid Atlas: Regional Demand Modelling Toolkit", subtitle: "Free hourly load data for every substation in the state", tags: ["Grid modelling", "Policy"], img: "https://picsum.photos/id/54/1600/900", alt: "Hikers on a rocky peak under blue sky and clouds", body: "An open dataset and planning model that lets councils, researchers and developers see where new solar, wind and batteries will help the network most." },
  { title: "Saltbush Plains Wind and Solar Connection Study", subtitle: "Getting 1.2 GW of new generation onto an ageing network", tags: ["Wind", "Solar", "Grid modelling"], img: "https://picsum.photos/id/46/1600/900", alt: "Rolling dry hills stretching to the horizon", body: "Load-flow modelling and staging advice for a cluster of inland wind and solar farms, showing which line upgrades unlock the most capacity for the least money." },
  { title: "Coastal Ranges Community Energy Programme", subtitle: "Helping twelve rural towns own their own power supply", tags: ["Microgrids", "Solar", "Storage", "Policy"], img: "https://picsum.photos/id/10/1600/900", alt: "Pine forest above the sea with distant mountains", body: "Feasibility, ownership models and funding applications for town-scale solar and battery systems, written so local committees can run them long after we leave." },
];

const PILL = "inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-ink px-3 py-1 text-[11px] uppercase leading-[1.18] tracking-[0.02em]";
const SIDE_LINK = "block border-b border-ink p-4 text-[30px] font-light leading-[1.13] tracking-[-0.02em] transition-colors duration-500 hover:bg-ink hover:text-ember";
const SIDE_BOTTOM = "btn block border-t border-ink px-4 py-3 text-[19px] font-light leading-[1.32] tracking-[-0.02em] transition-colors duration-500 hover:bg-ink hover:text-ember";
const ROW_TEXT = "text-[16px] leading-[1.38] tracking-[-0.02em] md:text-[18px] md:font-light md:leading-[1.33]";
const META = "text-[11px] uppercase leading-[1.18] tracking-[0.02em]";

function Logo({ className = "" }: { className?: string }) {
  const t = useT();
  return (
    <a href="#" aria-label={t("Ventmere home")} className={`flex items-center gap-2 ${className}`}>
      <svg viewBox="0 0 24 24" fill="currentColor" className="size-6">
        <path d="M4 1h4l3 3v4l-3 3H4L1 8V4z" />
        <path d="M16 1h4l3 3v4l-3 3h-4l-3-3V4z" />
        <path d="M4 13h4l3 3v4l-3 3H4l-3-3v-4z" />
        <path d="M16 13h4l3 3v4l-3 3h-4l-3-3v-4z" />
      </svg>
      <span className="text-[22px] font-medium tracking-[-0.03em]">Ventmere</span>
    </a>
  );
}

function Gear({ color, delay, blend = true }: { color: string; delay?: number; blend?: boolean }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="currentColor"
      className={blend ? "gear gear-in" : "absolute inset-[6%] h-[88%] w-[88%]"}
      style={{ color, animationDelay: delay !== undefined ? `${delay}s` : undefined }}
      aria-hidden="true"
    >
      <path d={GEAR_PATH} />
    </svg>
  );
}

function Wall({ rows, className }: { rows: string[]; className: string }) {
  const t = useT();
  const last = rows.length - 1;
  return (
    <div role="img" aria-label={t("Pattern of coloured gear tiles")} className={className}>
      {rows.flatMap((row, r) =>
        row.split("").map((c, col) => (
          <div key={`${r}-${col}`} className="relative aspect-square">
            {c !== "." && <Gear color={TILE[c]} delay={+((last - r) * 0.08 + col * 0.03).toFixed(2)} />}
          </div>
        )),
      )}
    </div>
  );
}

function LangSwitch() {
  const { lang, setLang } = useContext(LangContext);
  const t = useT();
  const base = "inline-flex h-[26px] items-center border border-ink px-2.5 text-[13px] font-light";
  return (
    <div role="group" aria-label={t("Language")} className="flex">
      {(["en", "zh"] as Lang[]).map((l, i) => (
        <button
          key={l}
          type="button"
          data-lang={l}
          aria-pressed={lang === l}
          onClick={() => setLang(l)}
          className={`${base} ${i ? "-ml-px" : ""} ${lang === l ? "bg-ink text-paper" : ""}`}
        >
          {l === "en" ? "EN" : "中文"}
        </button>
      ))}
    </div>
  );
}

function TopBar({ onMenu }: { onMenu: () => void }) {
  const t = useT();
  return (
    <div className="flex h-[60px] items-center justify-between px-4">
      <Logo />
      <div className="flex items-center gap-4">
        <p className="hidden text-[18px] font-light tracking-[-0.02em] md:block">{t("Clear numbers. Honest energy advice.")}</p>
        <LangSwitch />
        <button type="button" onClick={onMenu} className="text-[15px] uppercase tracking-[0.02em] md:hidden">
          {t("Menu")}
        </button>
      </div>
    </div>
  );
}

function Hero() {
  const t = useT();
  return (
    <div className="pb-8">
      <p className="zh-tight px-4 pb-6 pt-2 text-[26px] font-light leading-[1.1] tracking-[-0.02em] md:hidden">{t("Clear numbers. Honest energy advice.")}</p>
      <Wall rows={WALL_DESKTOP} className="hidden min-h-[max(824px,calc(100vh-76px))] grid-cols-[repeat(13,minmax(0,1fr))] content-end px-4 md:grid" />
      <Wall rows={WALL_MOBILE} className="grid grid-cols-4 px-4 md:hidden" />
    </div>
  );
}

function Intro() {
  const t = useT();
  return (
    <section className="relative bg-sun px-4">
      <div className="grid w-full grid-cols-12 gap-x-[28.8px] gap-y-6 py-6 md:flex md:justify-between md:gap-14">
        <div className="col-span-12 md:w-1/2 md:max-w-[608px]">
          <h2 className="zh-tight text-[28px] font-light leading-[1.14] tracking-[-0.02em] md:text-[42px] md:leading-[1.05]">{t("Planning low-carbon power systems since 1984.")}</h2>
        </div>
        <div className="col-span-12 md:w-1/2 md:max-w-[608px]">
          <p className="text-[16px] leading-[1.38] tracking-[-0.02em] md:text-[18px] md:font-light md:leading-[1.33]">
            {t("Four decades. 1,800 studies. 90 countries. Ventmere is an independent engineering and policy consultancy for wind, solar and storage. Partner-owned and partner-run, we give governments, utilities and communities plain, checkable advice on their energy and emissions plans, from studios in Hobart, Perth, Auckland and Suva.")}
          </p>
          <a href="#" className="btn mt-10 inline-flex h-[33px] w-full items-center justify-center border border-ink bg-sun px-8 text-[11px] uppercase tracking-[0.02em] transition-colors duration-100 ease-in hover:bg-ink hover:text-sun md:w-auto md:text-[14px] md:font-light md:normal-case md:tracking-normal">
            {t("Meet the team")}
          </a>
        </div>
      </div>
    </section>
  );
}

function Sidebar() {
  const t = useT();
  const [collapsed, setCollapsed] = useState(false);
  return (
    <aside className={`sticky top-0 hidden h-screen shrink-0 flex-col bg-ember transition-[width] duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] md:flex ${collapsed ? "w-[58px]" : "w-[25vw]"}`}>
      <div className={`flex min-w-[25vw] flex-1 flex-col transition-opacity duration-300 ${collapsed ? "pointer-events-none opacity-0" : ""}`}>
        <div className="flex h-16 items-center border-b border-ink px-4">
          <Logo />
        </div>
        <nav>
          {MAIN_LINKS.map((l) => (
            <a key={l} href="#" className={SIDE_LINK}>{t(l)}</a>
          ))}
        </nav>
        <div className="flex-1" />
        {BOTTOM_LINKS.map((l) => (
          <a key={l} href="#" className={SIDE_BOTTOM}>{t(l)}</a>
        ))}
      </div>
      <button type="button" aria-label={t("Toggle menu")} onClick={() => setCollapsed((c) => !c)} className="absolute right-0 top-1/2 -translate-y-1/2 p-4">
        <ChevronLeft size={22} strokeWidth={1.25} className={`transition-transform duration-500 ${collapsed ? "rotate-180" : ""}`} />
      </button>
    </aside>
  );
}

function ProjectRow({ p }: { p: (typeof PROJECTS)[number] }) {
  const t = useT();
  const [copied, setCopied] = useState(false);
  return (
    <article className="group relative grid grid-cols-12 content-start gap-x-[28.8px] overflow-hidden border-b border-ink px-4 pb-8 pt-6 transition-[height] duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] md:h-[360px] md:px-8 md:pb-0 md:hover:h-[540px]">
        <h1 className="zh-tight col-span-12 text-[30px] font-medium leading-[1.07] tracking-[-0.02em] md:text-[42px] md:leading-none">{t(p.title)}</h1>
        <h2 className="zh-tight col-span-12 text-[28px] font-light leading-[1.14] tracking-[-0.02em] md:text-[42px] md:leading-[1.05]">{t(p.subtitle)}</h2>
        <div className="col-span-12 mt-4 flex flex-wrap gap-3">
          {p.tags.map((tag) => (
            <a key={tag} href="#" className={PILL}>
              <span className="size-1.5 rounded-full bg-current" />
              {t(tag)}
            </a>
          ))}
        </div>
        <motion.img
          src={p.img}
          alt={t(p.alt)}
          loading="lazy"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
          className="order-4 col-span-12 mt-6 aspect-video w-full object-cover md:order-5"
        />
        <div className="order-5 col-span-12 mt-6 transition-[height,opacity] duration-500 md:order-4 md:h-0 md:overflow-hidden md:opacity-0 md:group-hover:h-[180px] md:group-hover:opacity-100">
          <p className={`${ROW_TEXT} md:w-[700px] md:max-w-full`}>{t(p.body)}</p>
          <div className="mt-6 flex gap-3">
            <a href="#" className="btn inline-flex h-[38px] w-full items-center justify-center border border-ink bg-paper px-8 text-[11px] uppercase tracking-[0.02em] transition-colors duration-100 ease-in hover:bg-ink hover:text-white md:w-auto md:text-[14px] md:font-light md:normal-case md:tracking-normal">
              {t("Read more")}
            </a>
            <button
              type="button"
              onClick={() => { setCopied(true); setTimeout(() => setCopied(false), 1500); }}
              className="hidden h-[38px] items-center border border-ink bg-paper px-8 text-[14px] font-light transition-colors duration-100 ease-in hover:bg-ink hover:text-white md:inline-flex"
            >
              {t(copied ? "Link copied" : "Share")}
            </button>
          </div>
        </div>
    </article>
  );
}

function Projects() {
  const t = useT();
  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState("All");
  const shown = PROJECTS.filter((p) => filter === "All" || p.tags.includes(filter));
  return (
    <div className="flex">
      <Sidebar />
      <div className="min-w-0 flex-1">
        <h2 className="zh-tight bg-ember px-4 py-3 text-[28px] font-light leading-[1.14] tracking-[-0.02em] md:bg-transparent md:px-8 md:pb-[100px] md:pt-6 md:text-[66px] md:leading-[1.09]">{t("Projects")}</h2>
        <div className="sticky top-0 z-10 flex h-[47px] items-center gap-6 overflow-x-auto border-y border-ink bg-paper px-4 text-[11px] uppercase tracking-[0.02em] md:px-8">
          <span className="shrink-0">{t("Filters")}</span>
          <button type="button" aria-expanded={open} onClick={() => setOpen((o) => !o)} className={`${PILL} ${open ? "bg-ink text-paper" : ""}`}>
            <span className="size-1.5 rounded-full bg-current" />
            {t("All filters")}
          </button>
          {open && (
            <div className="flex gap-3">
              {FILTERS.map((f) => (
                <button key={f} type="button" onClick={() => setFilter(f)} className={`${PILL} ${filter === f ? "bg-ink text-paper" : ""}`}>
                  <span className="size-1.5 rounded-full bg-current" />
                  {t(f)}
                </button>
              ))}
            </div>
          )}
        </div>
        {shown.map((p) => (
          <ProjectRow key={p.title} p={p} />
        ))}
      </div>
    </div>
  );
}

function Footer() {
  const t = useT();
  const copy = (
    <>
      <span className={META}>{t("© 2026 Ventmere")}</span>
      <a href="#" className={META}>{t("Built in-house")}</a>
    </>
  );
  return (
    <footer className="bg-ink px-4 pb-4 pt-4 text-white">
      <div className="grid grid-cols-12 gap-x-[28.8px] gap-y-10 md:flex md:gap-0">
        <div className="col-span-12 flex flex-col justify-between md:w-[343px] md:shrink-0">
          <Logo />
          <div className="hidden grid-cols-[239px_1fr] md:grid">{copy}</div>
        </div>
        <div className="col-span-12 flex flex-col md:flex-1">
          <div className="relative">
            <nav className="flex flex-col gap-1 md:flex-row md:gap-0">
              {MAIN_LINKS.map((l) => (
                <a key={l} href="#" className="text-[23px] font-light leading-[1.13] tracking-[-0.02em] hover:underline md:flex-1 md:pb-3">{t(l)}</a>
              ))}
            </nav>
            <button type="button" aria-label={t("Back to top")} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="absolute right-0 top-0 rounded-full p-2">
              <ArrowUp size={12} />
            </button>
          </div>
          <input
            type="search"
            placeholder={t("Search the site")}
            className="mt-10 w-full border-b border-white bg-transparent py-4 text-[23px] font-light leading-[1.13] tracking-[-0.02em] text-white outline-none placeholder:text-white/50 md:mt-[150px]"
          />
          <div className="mt-10 grid grid-cols-12 md:hidden">
            <span className={`col-span-6 ${META}`}>{t("© 2026 Ventmere")}</span>
            <a href="#" className={`col-span-6 ${META}`}>{t("Built in-house")}</a>
          </div>
          <p className={`mt-6 md:mt-14 md:pr-[120px] ${META}`}>
            {t("Ventmere works across many lands and waters. We thank the communities and custodians who share their knowledge, time and country with our engineers.")}
          </p>
          <div aria-hidden="true" className="mt-10 grid grid-cols-4 gap-0 md:hidden">
            {Array.from({ length: 12 }, (_, i) => (
              <div key={i} className="relative aspect-square">
                <Gear color="#ffffff" blend={false} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

function Drawer({ onClose }: { onClose: () => void }) {
  const t = useT();
  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-ember md:hidden">
      <div className="flex h-[60px] items-center justify-between px-4">
        <Logo />
        <button type="button" onClick={onClose} className="text-[15px] uppercase tracking-[0.02em]">{t("Close")}</button>
      </div>
      <nav className="border-t border-ink">
        {MAIN_LINKS.map((l) => (
          <a key={l} href="#" onClick={onClose} className={SIDE_LINK}>{t(l)}</a>
        ))}
      </nav>
      <div className="mt-auto">
        {BOTTOM_LINKS.map((l) => (
          <a key={l} href="#" onClick={onClose} className={SIDE_BOTTOM}>{t(l)}</a>
        ))}
      </div>
    </div>
  );
}

function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  useEffect(() => {
    try {
      if (localStorage.getItem("lang") === "zh") setLangState("zh");
    } catch {}
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.title = lang === "zh" ? ZH["Ventmere · Renewable Energy Consultancy"] : "Ventmere · Renewable Energy Consultancy";
  }, [lang]);
  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem("lang", l);
    } catch {}
  };
  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
}

export default function App() {
  const [menu, setMenu] = useState(false);
  return (
    <LangProvider>
      <main className="min-h-screen bg-paper font-sans text-ink">
        <TopBar onMenu={() => setMenu(true)} />
        <Hero />
        <Intro />
        <Projects />
        <Footer />
        {menu && <Drawer onClose={() => setMenu(false)} />}
      </main>
    </LangProvider>
  );
}
