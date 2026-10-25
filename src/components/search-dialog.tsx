"use client";

import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { categoryLabel, itemText } from "@/lib/i18n";
import type { SearchHit } from "@/lib/types";
import { KIND_ICON } from "./item-card";
import { useT } from "./locale";
import { Modal } from "./modal";

export function SearchDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <Modal open={open} onClose={onClose} className="mt-[12vh] w-[min(560px,calc(100vw-32px))]">
      <SearchPanel onClose={onClose} />
    </Modal>
  );
}

/** 输入停顿 150ms 后去服务器搜;页面不再附带全部模板的数据 */
function SearchPanel({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const { locale, t } = useT();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchHit[] | null>(null);

  useEffect(() => {
    const ctrl = new AbortController();
    const timer = setTimeout(() => {
      fetch(`/api/search?q=${encodeURIComponent(query.trim())}`, { signal: ctrl.signal })
        .then((r) => (r.ok ? r.json() : []))
        .then(setResults)
        .catch(() => {});
    }, 150);
    return () => {
      clearTimeout(timer);
      ctrl.abort();
    };
  }, [query]);

  function pick(item: SearchHit) {
    onClose();
    router.push(`/t/${item.id}`);
  }

  const list = results ?? [];
  return (
    <div className="overflow-hidden rounded-2xl border border-white/15 bg-black/55 shadow-2xl backdrop-blur-2xl">
      <div className="flex items-center gap-3 border-b border-white/10 px-4">
        <Search className="size-5 text-muted-foreground" />
        <input
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && list[0] && pick(list[0])}
          placeholder={t.search.placeholder}
          className="h-14 flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground"
        />
      </div>
      <ul className="max-h-96 overflow-y-auto p-2">
        {list.map((item) => {
          const Icon = KIND_ICON[item.kind];
          return (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => pick(item)}
                className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left hover:bg-white/5"
              >
                <Icon className="size-4 shrink-0 text-muted-foreground" />
                <span className="truncate">{itemText(item, locale).title}</span>
                <span className="ml-auto shrink-0 text-xs text-muted-foreground">
                  {t.scope[item.scope]} · {categoryLabel(item.category, locale)}
                </span>
              </button>
            </li>
          );
        })}
        {results && list.length === 0 && (
          <li className="px-3 py-8 text-center text-sm text-muted-foreground">{t.search.none}</li>
        )}
      </ul>
    </div>
  );
}
