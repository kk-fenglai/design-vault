import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { DiscordIcon } from "./discord-icon";

/** 「加入 Discord 社区」卡片(Explore 页和我的账号页);没配邀请链接时不显示。文案由调用方按语言传入 */
export function CommunityCard({ title, body, join, className = "" }: { title: string; body: string; join: string; className?: string }) {
  if (!siteConfig.discordInvite) return null;
  return (
    <section className={`liquid-glass glass-dark flex flex-col gap-5 rounded-3xl p-6 sm:flex-row sm:items-center sm:p-8 ${className}`}>
      <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-[#5865F2] text-white">
        <DiscordIcon className="size-6" />
      </span>
      <div className="min-w-0 flex-1">
        <h2 className="text-lg font-semibold text-white">{title}</h2>
        <p className="mt-1 text-sm leading-relaxed text-white/70">{body}</p>
      </div>
      <a
        href={siteConfig.discordInvite}
        target="_blank"
        rel="noreferrer"
        className="flex shrink-0 items-center justify-center gap-1.5 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-black transition-opacity hover:opacity-90"
      >
        {join} <ArrowUpRight className="size-4" />
      </a>
    </section>
  );
}
