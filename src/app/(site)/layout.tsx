import { LocaleProvider } from "@/components/locale";
import { JsonLd } from "@/components/json-ld";
import { SiteShell } from "@/components/site-shell";
import { currentUser } from "@/lib/auth";
import { getLocale } from "@/lib/locale";
import { websiteLd } from "@/lib/seo";

export const dynamic = "force-dynamic";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [user, locale] = await Promise.all([currentUser(), getLocale()]);
  return (
    <LocaleProvider locale={locale}>
      <JsonLd data={websiteLd(locale)} />
      <SiteShell user={user && { isAdmin: user.isAdmin, unlockedAll: user.unlockedAll, freeItemId: user.freeItemId }}>
        {children}
      </SiteShell>
    </LocaleProvider>
  );
}
