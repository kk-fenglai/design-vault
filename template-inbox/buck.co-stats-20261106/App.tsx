/* index.css
@import url("https://fonts.googleapis.com/css2?family=Albert+Sans:wght@400;700&family=Noto+Sans+SC:wght@400;700&display=swap");
@import "tailwindcss";
@theme inline {
  --font-sans: "Albert Sans", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --color-ochre: #fbb017;
  --color-ink: #000000;
}
html {
  min-height: 100%;
  background-color: #fbb017;
  color: #000000;
  -webkit-font-smoothing: antialiased;
}
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .clock-head { line-height: 1.3; }
*/
import { createContext, useContext, useEffect, useMemo, useState } from "react";

type Lang = "en" | "zh";
type T = (s: string) => string;

const ZH: Record<string, string> = {
  LIS: "里斯本",
  TOR: "多伦多",
  SEL: "首尔",
  MEX: "墨西哥城",
  BER: "柏林",
  "Rua do Vento 27, 2nd Floor": "风巷 27\u00a0号 2\u00a0层",
  "1200-417 Lisbon": "1200-417 里斯本",
  Portugal: "葡萄牙",
  "418 Wellbrook Ave, Unit 5": "韦尔布鲁克大道 418\u00a0号 5\u00a0单元",
  "Toronto, ON M5V 0K2": "多伦多，安大略省 M5V 0K2",
  Canada: "加拿大",
  "7F, 22 Haneul-ro, Mapo-gu": "麻浦区天空路 22\u00a0号 7\u00a0层",
  "Seoul 04012": "首尔 04012",
  "South Korea": "韩国",
  "Calle Nube 61, Roma Norte": "罗马北区云朵街 61\u00a0号",
  "06700 Mexico City": "06700 墨西哥城",
  Mexico: "墨西哥",
  "Lindenhof 9, 3rd Floor": "椴树庭院 9\u00a0号 3\u00a0层",
  "10997 Berlin": "10997 柏林",
  Germany: "德国",
  "Open map": "打开地图",
  Studios: "工作室",
  Language: "语言",
  "Kitewell · Live Office Clocks": "Kitewell · 实时办公室时钟",
};

type City = {
  code: string;
  timeZone: string;
  lines: [string, string];
  country: string;
  email: string;
  phone?: string;
  wide?: boolean;
};

const CITIES: City[] = [
  { code: "LIS", timeZone: "Europe/Lisbon", lines: ["Rua do Vento 27, 2nd Floor", "1200-417 Lisbon"], country: "Portugal", email: "lis@kitewell.co", phone: "+351 21 000 4127" },
  { code: "TOR", timeZone: "America/Toronto", lines: ["418 Wellbrook Ave, Unit 5", "Toronto, ON M5V 0K2"], country: "Canada", email: "tor@kitewell.co", phone: "+1 416 555 0148" },
  { code: "SEL", timeZone: "Asia/Seoul", lines: ["7F, 22 Haneul-ro, Mapo-gu", "Seoul 04012"], country: "South Korea", email: "sel@kitewell.co", phone: "+82 2 555 0193", wide: true },
  { code: "MEX", timeZone: "America/Mexico_City", lines: ["Calle Nube 61, Roma Norte", "06700 Mexico City"], country: "Mexico", email: "mex@kitewell.co", phone: "+52 55 5550 0172" },
  { code: "BER", timeZone: "Europe/Berlin", lines: ["Lindenhof 9, 3rd Floor", "10997 Berlin"], country: "Germany", email: "ber@kitewell.co" },
];

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });

function useT(): T {
  const { lang } = useContext(LangContext);
  return (s: string) => (lang === "zh" ? ZH[s] ?? s : s);
}

const LINK = "transition-opacity duration-200 ease-in-out hover:opacity-50";

/** One shared clock: waits for the next whole minute, then ticks every 60 s. */
function useMinuteClock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | undefined;
    const timeout = setTimeout(() => {
      setNow(new Date());
      interval = setInterval(() => setNow(new Date()), 60000);
    }, 60000 - (Date.now() % 60000));
    return () => {
      clearTimeout(timeout);
      if (interval) clearInterval(interval);
    };
  }, []);
  return now;
}

function LanguageSwitch() {
  const { lang, setLang } = useContext(LangContext);
  const t = useT();
  const btn = (l: Lang, label: string) => (
    <button
      type="button"
      data-lang={l}
      aria-pressed={lang === l}
      onClick={() => setLang(l)}
      className={`px-[0.5em] py-[0.35em] transition-colors duration-200 ease-in-out ${lang === l ? "bg-ink text-ochre" : "hover:opacity-50"}`}
    >
      {label}
    </button>
  );
  return (
    <div
      role="group"
      aria-label={t("Language")}
      className="absolute right-[20px] top-[20px] flex items-center text-[16px] font-normal leading-none min-[640px]:right-[25px] min-[640px]:top-[25px] min-[832px]:right-[30px] min-[832px]:top-[30px] min-[1088px]:right-[2.9778vw] min-[1088px]:top-[2.9778vw] min-[1088px]:text-[1.1111vw]"
    >
      {btn("en", "EN")}
      <span aria-hidden="true" className="px-[0.35em]">/</span>
      {btn("zh", "中文")}
    </div>
  );
}

function CityCell({ city, now }: { city: City; now: Date }) {
  const { lang } = useContext(LangContext);
  const t = useT();
  const time = useMemo(
    () =>
      new Intl.DateTimeFormat(lang === "zh" ? "zh-CN" : "en-US", { timeZone: city.timeZone, hour: "numeric", minute: "2-digit" }).format(now),
    [lang, now, city.timeZone],
  );
  return (
    <div
      className={`col-span-8 flex gap-[10px] min-[640px]:col-span-4 min-[640px]:flex-col min-[640px]:gap-[0.5em] ${city.wide ? "min-[1088px]:col-span-3" : "min-[1088px]:col-span-2"}`}
    >
      <h3 className="clock-head flex-1 min-[640px]:flex-none text-[20px] font-bold leading-none min-[640px]:text-[25px] min-[640px]:font-normal min-[832px]:text-[39px] min-[1088px]:text-[3.6344vw]">
        <span className="block">
          <span>{t(city.code)}</span>→
        </span>
        <time className="block" dateTime={now.toISOString()}>
          {time}
        </time>
      </h3>
      <div className="flex-1 overflow-hidden min-[640px]:flex-none">
        <p>
          {t(city.lines[0])}
          <br />
          {t(city.lines[1])}
          <br />
          <span>{t(city.country)}</span> (
          <a href="#" aria-label={t("Open map")} className={LINK}>
            ↗
          </a>
          )
        </p>
        <p className="mt-[1em]">
          <a href={`mailto:${city.email}`} className={LINK}>
            {city.email}
          </a>
          {city.phone && (
            <>
              <br />
              <a href={`tel:${city.phone.replace(/\s/g, "")}`} className={LINK}>
                {city.phone}
              </a>
            </>
          )}
        </p>
      </div>
    </div>
  );
}

function Offices() {
  const t = useT();
  const now = useMinuteClock();
  return (
    <section
      aria-label={t("Studios")}
      className="relative grid grid-cols-8 gap-x-[20px] gap-y-[50px] bg-ochre p-[20px] pt-[72px] text-[20px] font-thin leading-[1.4] min-[640px]:p-[25px] min-[640px]:pt-[80px] min-[832px]:p-[30px] min-[832px]:pt-[86px] min-[1088px]:gap-x-[1.4889vw] min-[1088px]:gap-y-[3.7222vw] min-[1088px]:p-[2.9778vw] min-[1088px]:text-[1.4889vw]"
    >
      {CITIES.map((c) => (
        <CityCell key={c.code} city={c} now={now} />
      ))}
      <LanguageSwitch />
    </section>
  );
}

export default function App() {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("lang");
      if (saved === "zh" || saved === "en") setLangState(saved);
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
      <main className="flex min-h-screen flex-col justify-center py-[10vh] font-sans text-ink">
        <Offices />
      </main>
    </LangContext.Provider>
  );
}
