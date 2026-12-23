// 站点品牌与页脚信息;公开前把这里改成你自己的内容。文案都有中英两份({ zh, en })
import type { Locale } from "./i18n.ts";
import { type Target, toolList, toolName } from "./tool-names.ts";

type Text = Record<Locale, string>;

/** 页脚只是打开官网,不带模板内容,所以不能写成「交给」 */
const openTool = (target: Target): Text => ({ zh: `打开 ${toolName(target, "zh")}`, en: `Open ${toolName(target, "en")}` });

export const siteConfig = {
  name: "designvault",
  title: {
    zh: "Design Vault · 前端模板库",
    en: "Design Vault · Front-end Templates",
  } as Text,
  description: {
    zh: `按功能区和行业整理的前端模板,每个都附设计提示词与 React 源码,可以交给 ${toolList("zh")} 构建。`,
    en: `Front-end templates organized by page section and industry, each with a design prompt and React source, ready to hand to ${toolList("en")}.`,
  } as Text,
  footerBlurb: {
    zh: "收集成熟的页面区块与行业网站模板，帮你更快搭出好看的网站。预览免费开放，免费样板可以直接复制，其他模板注册并解锁后可以复制提示词与源码。",
    en: "A collection of proven page sections and industry website templates, so you can build good-looking sites faster. Previews are open to everyone. Free samples can be copied right away. For other templates, sign up and unlock to copy the prompt and source code.",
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
        { label: { zh: "内页模板", en: "Inner pages" }, href: "/inner" },
      ],
    },
    {
      title: { zh: "使用", en: "Use" },
      links: [
        { label: openTool("claude"), href: "https://claude.ai" },
        { label: openTool("cursor"), href: "https://cursor.com" },
        { label: openTool("deepseek"), href: "https://chat.deepseek.com" },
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
  /** 使用条款的生效日期(ISO)和公开联系邮箱。页面直接显示这两个值。 */
  terms: {
    effectiveDate: "2026-10-31",
    contactEmail: "hello@zolzy.com",
  },
};

/**
 * 免注册即可拿走全部内容的样板:Kumo 咖啡馆整站(单页 HTML,可商用)。
 * 只在这里配置一份 id;服务端授权和前台徽章都用 isFreeItem()。
 * 换样板时同步改 i18n.ts 的 about.howFree 和 FAQ:那里写明了样板包含哪些内容。
 */
export const freeItemIds = ["eb0afc7c2317"] as const;

export function isFreeItem(itemId: string) {
  return (freeItemIds as readonly string[]).includes(itemId);
}

/**
 * 个别模板的许可例外:这些模板不适用站点的通用许可(个人 + 商用),以这里写的限制为准。
 * 详情页提示、/terms 例外条款、交给 AI 的构建包、提示词 / 源码下载、整站 zip 里的 LICENSE / NOTICE
 * 都从这里生成(文本拼装见 lib/license.ts),新增例外只改这一处。
 */
export interface LicenseException {
  /** 限制说明,详情页把两种语言并排显示 */
  restriction: Text;
  /** 原作者与原项目 */
  author: string;
  sourceUrl: string;
  /** 代码的开源许可(目前只支持 MIT,LICENSE 文件按它生成) */
  codeLicense: "MIT";
  /** 写进 LICENSE 的版权行 */
  copyright: string;
  /** 不在 MIT 范围内、保留所有权利的素材(文件名)及其说明 */
  reservedAsset: { file: string; what: Text };
  /** /terms 里的例外条款正文 */
  terms: Text;
}

export const licenseExceptions: Record<string, LicenseException> = {
  // 3D Character Résumé:3D 人物模型来自 Sen Zheng 的开源项目,模型是他本人的形象。
  // 站长 2026-12-22 决定把它下架成草稿。这条仍要保留:以后重新发布时,限制和署名不能丢。
  // /terms 和 llms 只列已发布的模板,下架期间这条不会显示
  "31a668735cd9": {
    restriction: {
      zh: "仅限个人学习使用，不得商用",
      en: "Personal & learning use only — no commercial use",
    },
    author: "Sen Zheng",
    sourceUrl: "https://github.com/dayinji/sen-3d-resume",
    codeLicense: "MIT",
    copyright: "Copyright (c) 2026 Sen Zheng (SEN)",
    reservedAsset: {
      file: "me.glb",
      what: { zh: "3D 人物模型", en: "3D character model" },
    },
    terms: {
      zh: "「3D Character Résumé」模板不适用上面的通用许可:它仅限个人学习使用,不得用于任何商业用途(包括客户项目和商业网站)。模板中的 3D 人物模型(me.glb)是 Sen Zheng 本人的形象,他保留所有权利,未经他许可不得商用或再分发;代码部分来自他的开源项目,按 MIT 许可提供,使用时须保留其版权与许可声明。",
      en: "The “3D Character Résumé” template is not covered by the general permission above: it is for personal and learning use only, and may not be used commercially (including client projects and commercial websites). Its 3D character model (me.glb) is a likeness of Sen Zheng, who reserves all rights; it may not be used commercially or redistributed without his permission. The code comes from his open-source project and is provided under the MIT License; keep its copyright and license notice when you use it.",
    },
  },
};

export function licenseException(itemId: string): LicenseException | undefined {
  return Object.hasOwn(licenseExceptions, itemId) ? licenseExceptions[itemId] : undefined;
}
