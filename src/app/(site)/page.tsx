import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { getLocale, getMessages } from "@/lib/locale";
import { pageMeta } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return pageMeta({ description: siteConfig.description[locale], path: "/", locale });
}

/** 纯落地页:只有 Hero 和「开始进入」,模板内容在 /explore */
export default async function Landing() {
  const t = (await getMessages()).landing;
  return (
    <section className="flex flex-1 flex-col items-center justify-center pb-4 text-center sm:pb-16">
      <span className="liquid-glass animate-fade-up rounded-full px-3.5 py-1.5 text-[10px] uppercase leading-none tracking-widest text-white/80">
        {t.tag}
      </span>
      <h1
        className="mt-5 animate-fade-up text-[44px] font-semibold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl"
        style={{ animationDelay: "80ms" }}
      >
        {t.titleA}
        <br />
        <span className="glow-text">{t.titleB}</span>
      </h1>
      <p
        className="mt-5 max-w-xl animate-fade-up text-base text-white/80 [text-shadow:0_1px_12px_rgb(0_0_0/0.6)] sm:text-lg"
        style={{ animationDelay: "160ms" }}
      >
        {t.body}
      </p>
      <Link
        href="/explore"
        className="apple-glass mt-8 flex h-14 animate-fade-up items-center gap-2 rounded-full px-9 text-lg font-semibold tracking-wide [text-shadow:0_1px_2px_rgb(0_0_0/0.25)]"
        style={{ animationDelay: "240ms" }}
      >
        {t.cta} <ArrowRight className="size-5" />
      </Link>
      <div
        className="mt-6 max-w-xl animate-fade-up space-y-2 text-sm leading-[22px] text-white/80 [text-shadow:0_1px_12px_rgb(0_0_0/0.6)]"
        style={{ animationDelay: "320ms" }}
      >
        <p>{t.unlock}</p>
        <p>
          {t.publish}{" "}
          <Link href="/explore#go-live" className="whitespace-nowrap text-white underline underline-offset-4">
            {t.steps}
          </Link>
        </p>
      </div>
    </section>
  );
}
