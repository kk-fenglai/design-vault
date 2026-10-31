import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { getLocale, getMessages } from "@/lib/locale";
import { siteUrl } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const title = siteConfig.title[locale];
  const description = siteConfig.description[locale];
  return {
    metadataBase: new URL(siteUrl()),
    title: { default: title, template: `%s · ${siteConfig.name}` },
    description,
    applicationName: "Design Vault",
    keywords:
      locale === "zh"
        ? ["前端模板", "网站模板", "设计提示词", "React 模板", "Tailwind 模板", "AI 生成网站", "Claude", "Cursor", "DeepSeek"]
        : ["front-end templates", "website templates", "design prompts", "React templates", "Tailwind CSS templates", "AI website builder prompts", "Claude", "Cursor", "ChatGPT", "DeepSeek"],
    openGraph: {
      type: "website",
      siteName: "Design Vault",
      title,
      description,
      locale: locale === "zh" ? "zh_CN" : "en_US",
      alternateLocale: locale === "zh" ? ["en_US"] : ["zh_CN"],
    },
    twitter: { card: "summary_large_image", title, description },
    alternates: { types: { "text/plain": [{ url: "/llms.txt", title: "llms.txt" }] } },
  };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const t = await getMessages();
  return (
    <html lang={t.htmlLang}>
      <body className="min-h-screen font-sans">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
