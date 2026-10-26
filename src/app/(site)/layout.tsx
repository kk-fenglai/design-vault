import { LocaleProvider } from "@/components/locale";
import { SiteShell } from "@/components/site-shell";
import { currentUser } from "@/lib/auth";
import { getLocale } from "@/lib/locale";

export const dynamic = "force-dynamic";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [user, locale] = await Promise.all([currentUser(), getLocale()]);
  return (
    <LocaleProvider locale={locale}>
      <SiteShell user={user && { isAdmin: user.isAdmin }}>
        {children}
      </SiteShell>
    </LocaleProvider>
  );
}
