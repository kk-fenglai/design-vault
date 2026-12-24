/* index.css
@import "tailwindcss";
@theme inline { --font-sans: "Inter", "Noto Sans SC", sans-serif; }
html { background: #ffffff; color: #111111; }
*/
import { createContext, useContext, useState } from "react";

type Lang = "en" | "zh";
const ZH: Record<string, string> = {
  "Slow tea for quick mornings": "给匆忙早晨的一杯慢茶",
  "Small-batch leaves, brewed to order and served by the window.": "小批量茶叶，现点现泡，靠窗慢慢喝。",
};
const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
const useT = () => {
  const { lang } = useContext(LangContext);
  return (s: string) => (lang === "zh" ? ZH[s] ?? s : s);
};

function Hero() {
  const t = useT();
  return (
    <main className="mx-auto max-w-[1120px] px-8 py-12">
      <h1 className="text-[88px] leading-none">{t("Slow tea for quick mornings")}</h1>
      <p className="mt-6 text-lg">{t("Small-batch leaves, brewed to order and served by the window.")}</p>
    </main>
  );
}

export default function App() {
  const [lang, setLang] = useState<Lang>("en");
  return (
    <LangContext.Provider value={{ lang, setLang }}>
      <div role="group">
        <button data-lang="en" onClick={() => setLang("en")}>EN</button>
        <button data-lang="zh" onClick={() => setLang("zh")}>中文</button>
      </div>
      <Hero />
    </LangContext.Provider>
  );
}
