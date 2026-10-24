import type { Metadata } from "next";
import { getLocale, getMessages } from "@/lib/locale";
import { siteConfig } from "@/lib/site-config";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return {
    metadataBase: process.env.SITE_URL ? new URL(process.env.SITE_URL) : undefined,
    title: { default: siteConfig.title[locale], template: `%s · ${siteConfig.name}` },
    description: siteConfig.description[locale],
  };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const t = await getMessages();
  return (
    <html lang={t.htmlLang}>
      <body className="min-h-screen font-sans">{children}</body>
    </html>
  );
}
