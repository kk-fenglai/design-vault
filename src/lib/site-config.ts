// 站点品牌与页脚信息;公开前把这里改成你自己的内容。文案都有中英两份({ zh, en })
import type { Locale } from "./i18n";

type Text = Record<Locale, string>;

export const siteConfig = {
  name: "designvault",
  title: {
    zh: "Design Vault · 前端模板库",
    en: "Design Vault · Front-end Templates",
  } as Text,
  description: {
    zh: "按功能区和行业整理的前端模板,每个都附设计提示词与 React 源码,一键交给 Claude、Cursor、ChatGPT、DeepSeek 构建。",
    en: "Front-end templates organized by page section and industry, each with a design prompt and React source, ready to hand to Claude, Cursor, ChatGPT or DeepSeek.",
  } as Text,
  footerBlurb: {
    zh: "收集成熟的页面区块与行业网站模板,提示词与源码开放复制,帮你更快搭出好看的网站。",
    en: "A collection of proven page sections and industry website templates, with prompts and source code free to copy, so you can build good-looking sites faster.",
  } as Text,
  /**
   * 背景视频。当前是主题提示词自带的第三方外链,公开上线前请换成你有版权的视频,
   * 放到 public/ 下后改成 "/bg.mp4" 这样的本地路径;留空则使用渐变背景。
   */
  backgroundVideo:
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260429_114316_1c7889ad-2885-410e-b493-98119fee0ddb.mp4",
  /**
   * 视频加载前显示的首帧图(可选,如 "/bg-poster.webp")。换成自己的视频时一起生成,
   * 压缩方法见 docs/deploy.md「背景视频」。留空则先显示渐变。
   */
  backgroundPoster: "" as string,
  footerLinks: [
    {
      title: { zh: "模板", en: "Templates" },
      links: [
        { label: { zh: "全部模板", en: "All templates" }, href: "/explore" },
        { label: { zh: "功能区模板", en: "Section templates" }, href: "/sections" },
        { label: { zh: "行业整站模板", en: "Industry sites" }, href: "/sites" },
      ],
    },
    {
      title: { zh: "使用", en: "Use" },
      links: [
        { label: { zh: "交给 Claude", en: "Send to Claude" }, href: "https://claude.ai" },
        { label: { zh: "交给 Cursor", en: "Send to Cursor" }, href: "https://cursor.com" },
        { label: { zh: "交给 DeepSeek", en: "Send to DeepSeek" }, href: "https://chat.deepseek.com" },
      ],
    },
    {
      title: { zh: "关于", en: "About" },
      links: [
        { label: { zh: "我的账号", en: "My account" }, href: "/account" },
        { label: { zh: "隐私说明", en: "Privacy" }, href: "/privacy" },
        { label: { zh: "使用条款", en: "Terms" }, href: "/terms" },
      ],
    },
  ] as { title: Text; links: { label: Text; href: string }[] }[],
  /**
   * Discord 社区的邀请链接(在 Discord 里建「永不过期」的邀请);留空时页脚、顶栏、Explore、我的账号里的入口全部隐藏
   */
  discordInvite: "https://discord.gg/TUeQGNYGhZ" as string,
  /** 社交链接;href 留空的不显示 */
  socials: [
    { kind: "github", href: "" },
    { kind: "twitter", href: "" },
    { kind: "youtube", href: "" },
    { kind: "instagram", href: "" },
  ] as { kind: "github" | "twitter" | "youtube" | "instagram"; href: string }[],
  copyright: `© ${new Date().getFullYear()} Design Vault`,
  /**
   * 使用条款页上的生效日期和公开联系邮箱。仓库里没有可确定的公开联系邮箱
   * (站长登录邮箱不是对外联络地址),所以上线前由站长填上。
   * 留空时页面显示占位符 [生效日期] / [effective date]、[联系邮箱] / [contact email]。
   * 日期用 ISO,如 2026-11-01;邮箱只填地址。
   */
  terms: {
    effectiveDate: "",
    contactEmail: "",
  },
};

/**
 * 免注册即可拿走提示词、源码、整站 zip 和 3D 模型的样板。
 * 只在这里配置一份 id;服务端授权和前台徽章都用 isFreeItem()。
 * 站长已确认该模板的 3D 模型可以公开分发。
 */
export const freeItemIds = ["31a668735cd9"] as const;

export function isFreeItem(itemId: string) {
  return (freeItemIds as readonly string[]).includes(itemId);
}
