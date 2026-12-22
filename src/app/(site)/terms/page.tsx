import type { Metadata } from "next";
import Link from "next/link";
import { messages } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import { pageMeta } from "@/lib/seo";
import { licenseExceptions, siteConfig } from "@/lib/site-config";
import { publishedIds } from "@/lib/store";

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
  // 个别模板的许可例外(数据在 site-config.ts),通用条款不变;已下架的模板不列
  const published = await publishedIds(Object.keys(licenseExceptions));
  const exceptions = Object.entries(licenseExceptions).filter(([id]) => published.has(id));

  return (
    <article className="liquid-glass glass-dark mx-auto mt-8 w-full max-w-2xl animate-fade-up rounded-3xl p-6 sm:p-10">
      <h1 className="text-3xl font-semibold tracking-tight text-white">{t.title}</h1>
      <p className="mt-1 text-xs text-white/50">{t.effectiveKnown(date)}</p>
      {t.sections.map((s) => (
        <section key={s.h} className="mt-6">
          <h2 className="text-base font-medium text-white">{s.h}</h2>
          <p className="mt-1.5 text-sm leading-relaxed text-white/70">{s.p}</p>
        </section>
      ))}
      {/* 锚点一直在:没有例外可列时,指向 #license-exceptions 的链接也不会断 */}
      <div id="license-exceptions" className="scroll-mt-24" />
      {exceptions.length > 0 && (
        <section className="mt-6">
          <h2 className="text-base font-medium text-white">{messages[locale].license.termsHeading}</h2>
          {exceptions.map(([id, ex]) => (
            <div key={id} className="mt-1.5 text-sm leading-relaxed text-white/70">
              <p className="font-medium text-white/85">
                <Link href={`/t/${id}`} className="underline hover:text-white">
                  {ex.restriction.zh} / {ex.restriction.en}
                </Link>
              </p>
              <p className="mt-1">{ex.terms[locale]}</p>
              <p className="mt-1">
                {messages[locale].license.termsSource}: {ex.author} —{" "}
                <a href={ex.sourceUrl} target="_blank" rel="noopener noreferrer" className="break-all underline hover:text-white">
                  {ex.sourceUrl}
                </a>{" "}
                (code {ex.codeLicense}; {ex.copyright})
              </p>
            </div>
          ))}
        </section>
      )}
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
          <a href={`mailto:${email}`} className="underline hover:text-white">
            {email}
          </a>
          {t.contactEnd}
        </p>
      </section>
    </article>
  );
}
