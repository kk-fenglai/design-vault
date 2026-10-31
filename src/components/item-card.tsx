"use client";

import { Check, Copy, FileCode2, Film, FolderArchive, Globe, Star } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { categoryLabel, itemText } from "@/lib/i18n";
import { isFreeItem } from "@/lib/site-config";
import type { ItemKind, ItemSummary } from "@/lib/types";
import { ItemPreview } from "./item-preview";
import { useT } from "./locale";

export const KIND_ICON: Record<ItemKind, typeof Globe> = {
  html: Globe,
  site: FolderArchive,
  media: Film,
  snippet: FileCode2,
};

export function CopyButton({ text, label, onCopied }: { text: string; label: string; onCopied?: () => void }) {
  const [done, setDone] = useState(false);
  const { t } = useT();
  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        navigator.clipboard.writeText(text).then(() => {
          onCopied?.();
          setDone(true);
          setTimeout(() => setDone(false), 1500);
        });
      }}
      className="flex h-9 shrink-0 items-center gap-1.5 rounded-full bg-white/10 px-3 text-sm transition-colors hover:bg-white/20"
    >
      {done ? <Check className="size-4 text-emerald-400" /> : <Copy className="size-4" />}
      {done ? t.card.copied : label}
    </button>
  );
}

export function ItemCard({ item, index }: { item: ItemSummary; index: number }) {
  const [hover, setHover] = useState(false);
  const { locale, t } = useT();
  const Icon = KIND_ICON[item.kind];

  return (
    <Link
      href={`/t/${item.id}`}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className="group card-lift block animate-fade-up rounded-3xl outline-none focus-visible:ring-2 focus-visible:ring-white/30"
      style={{ animationDelay: `${Math.min(index, 12) * 40}ms` }}
    >
      <div className="relative mb-3 overflow-hidden rounded-xl bg-secondary">
        <ItemPreview item={item} playing={hover} />

        {item.featured && (
          <span className="absolute left-2 top-2 z-10 inline-flex items-center gap-1 rounded-full bg-emerald-500 px-2 py-1 text-[11px] font-semibold text-background shadow-md">
            <Star className="size-3 fill-current" /> {t.card.featured}
          </span>
        )}
        <div className="absolute right-2 top-2 z-10 flex gap-1.5">
          {item.hasPrompt && <Badge>{t.card.prompt}</Badge>}
          {item.hasSource && <Badge>{t.card.source}</Badge>}
          {item.model && <Badge>3D</Badge>}
        </div>
        <span className="absolute bottom-2 right-2 z-10 flex size-8 items-center justify-center rounded-lg bg-black/60">
          <Icon className="size-4 text-white" />
        </span>
      </div>

      {/* 视频背景可能很亮,标题加阴影保证可读 */}
      <div className="px-1 [text-shadow:0_1px_10px_rgb(0_0_0/0.7)]">
        <h3 className="truncate text-lg font-medium leading-tight text-white">{itemText(item, locale).title}</h3>
        <p className="mt-0.5 truncate text-sm text-white/75">
          {categoryLabel(item.category, locale)}
          {itemText(item, locale).tags.length > 0 && ` · ${itemText(item, locale).tags.slice(0, 3).join(" / ")}`}
        </p>
        {isFreeItem(item.id) && <p className="mt-1 text-[11px] font-medium leading-snug text-emerald-300">{t.freeSample}</p>}
      </div>
    </Link>
  );
}

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full bg-black/60 px-2 py-1 text-[11px] text-white backdrop-blur-md">{children}</span>
  );
}
