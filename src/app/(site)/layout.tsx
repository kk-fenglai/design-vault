import { LocaleProvider } from "@/components/locale";
import { JsonLd } from "@/components/json-ld";
import { SiteShell } from "@/components/site-shell";
import { isAdmin } from "@/lib/auth";
import { getLocale } from "@/lib/locale";
import { websiteLd } from "@/lib/seo";

export const dynamic = "force-dynamic";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [admin, locale] = await Promise.all([isAdmin(), getLocale()]);
  return (
    <LocaleProvider locale={locale}>
      <JsonLd data={websiteLd(locale)} />
      <SiteShell isAdmin={admin}>
        {children}
      </SiteShell>
    </LocaleProvider>
  );
}
