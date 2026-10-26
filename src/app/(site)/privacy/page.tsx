import type { Metadata } from "next";
import { getMessages } from "@/lib/locale";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getMessages()).privacy.title };
}

export default async function PrivacyPage() {
  const t = (await getMessages()).privacy;
  return (
    <article className="liquid-glass glass-dark mx-auto mt-8 w-full max-w-2xl animate-fade-up rounded-3xl p-6 sm:p-10">
      <h1 className="text-3xl font-semibold tracking-tight text-white">{t.title}</h1>
      <p className="mt-1 text-xs text-white/50">{t.updated}</p>
      {t.sections.map((s) => (
        <section key={s.h} className="mt-6">
          <h2 className="text-base font-medium text-white">{s.h}</h2>
          <p className="mt-1.5 text-sm leading-relaxed text-white/70">{s.p}</p>
        </section>
      ))}
    </article>
  );
}
