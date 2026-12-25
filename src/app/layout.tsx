import type { Metadata } from "next";
import { SiteAnalytics } from "@/components/site-analytics";
import { getLocale, getMessages } from "@/lib/locale";
import { siteUrl } from "@/lib/site-url";
import { siteConfig } from "@/lib/site-config";
import { TOOLS } from "@/lib/tool-names";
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
    // 仍有人搜旧名,所以 Cursor 单独留作关键词
    keywords:
      locale === "zh"
        ? ["前端模板", "网站模板", "设计提示词", "React 模板", "Tailwind 模板", "AI 生成网站", "Claude", TOOLS.cursor.name, "Cursor", "DeepSeek"]
        : ["front-end templates", "website templates", "design prompts", "React templates", "Tailwind CSS templates", "AI website builder prompts", "Claude", TOOLS.cursor.name, "Cursor", "ChatGPT", "DeepSeek"],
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
        <SiteAnalytics />
      </body>
    </html>
  );
}
