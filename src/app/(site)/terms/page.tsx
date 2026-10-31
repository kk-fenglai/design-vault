import type { Metadata } from "next";
import { messages } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import { pageMeta } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = messages[locale].terms;
  return pageMeta({ title: t.title, description: t.meta, path: "/terms", locale });
}

export default async function TermsPage() {
  const locale = await getLocale();
  const t = messages[locale].terms;
  const date = siteConfig.terms.effectiveDate.trim();
  const email = siteConfig.terms.contactEmail.trim();
  const discord = siteConfig.discordInvite;

  return (
    <article className="liquid-glass glass-dark mx-auto mt-8 w-full max-w-2xl animate-fade-up rounded-3xl p-6 sm:p-10">
      <h1 className="text-3xl font-semibold tracking-tight text-white">{t.title}</h1>
      <p className="mt-1 text-xs text-white/50">{date ? t.effectiveKnown(date) : t.effectivePlaceholder}</p>
      {t.sections.map((s) => (
        <section key={s.h} className="mt-6">
          <h2 className="text-base font-medium text-white">{s.h}</h2>
          <p className="mt-1.5 text-sm leading-relaxed text-white/70">{s.p}</p>
        </section>
      ))}
      <section className="mt-6">
        <p className="text-sm leading-relaxed text-white/70">
          {t.contactLead}{" "}
          {discord ? (
            <>
              <a href={discord} target="_blank" rel="noreferrer" className="underline hover:text-white">
                {t.discord}
              </a>{" "}
              {t.contactOr}{" "}
            </>
          ) : null}
          {email ? (
            <a href={`mailto:${email}`} className="underline hover:text-white">
              {email}
            </a>
          ) : (
            t.contactPlaceholder
          )}
          {t.contactEnd}
        </p>
      </section>
    </article>
  );
}
