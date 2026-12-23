"use client";

import { Search } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useReducer, useState } from "react";
import { categoryLabel, itemText } from "@/lib/i18n";
import { hitToOpen, INITIAL_SEARCH, runSearch, searchReducer, shownResult } from "@/lib/search-state";
import { isFreeItem, licenseException } from "@/lib/site-config";
import { categoryPath, type SearchHit, type SearchResult } from "@/lib/types";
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

/** 输入停顿 150ms 后去服务器搜;页面不再附带全部模板的数据。状态和按键规则在 lib/search-state.ts */
function SearchPanel({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const { t } = useT();
  const [text, setText] = useState("");
  const [state, dispatch] = useReducer(searchReducer, INITIAL_SEARCH);
  const { request } = state;

  useEffect(() => {
    const ctrl = new AbortController();
    const timer = setTimeout(async () => {
      const action = await runSearch(request, ctrl.signal);
      if (!ctrl.signal.aborted) dispatch(action);
    }, 150);
    return () => {
      clearTimeout(timer);
      ctrl.abort();
    };
  }, [request]);

  function pick(item: SearchHit) {
    onClose();
    router.push(`/t/${item.id}`);
  }

  const result = shownResult(state);
  const loading = state.phase === "loading";
  return (
    <div className="overflow-hidden rounded-2xl border border-white/15 bg-black/55 shadow-2xl backdrop-blur-2xl">
      <div className="flex items-center gap-3 border-b border-white/10 px-4">
        <Search className="size-5 shrink-0 text-muted-foreground" />
        <input
          autoFocus
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            dispatch({ type: "typed", text: e.target.value });
          }}
          onKeyDown={(e) => {
            const hit = hitToOpen(state, text, e.nativeEvent);
            if (hit) pick(hit);
          }}
          placeholder={t.search.placeholder}
          className="h-14 min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground"
        />
        <span role="status" className="shrink-0 text-xs text-muted-foreground">
          {loading && t.search.searching}
        </span>
      </div>
      {state.phase === "failed" && (
        <div role="alert" className="px-5 py-8 text-center text-sm text-muted-foreground">
          <p>{t.search.failed[state.reason]}</p>
          <button
            type="button"
            onClick={() => dispatch({ type: "retry" })}
            className="mt-4 rounded-full bg-white/10 px-4 py-2 text-white transition-colors hover:bg-white/20"
          >
            {t.search.retry}
          </button>
        </div>
      )}
      {result && (
        <div aria-busy={loading} className={`max-h-[26rem] overflow-y-auto p-2 transition-opacity ${loading ? "opacity-40" : ""}`}>
          <Results result={result} loading={loading} onPick={pick} onClose={onClose} onShowAll={() => dispatch({ type: "showAll" })} />
        </div>
      )}
    </div>
  );
}

function Results({
  result: { items, total, mainCategory, nearMiss, suggestions },
  loading,
  onPick,
  onClose,
  onShowAll,
}: {
  result: SearchResult;
  loading: boolean;
  onPick: (item: SearchHit) => void;
  onClose: () => void;
  onShowAll: () => void;
}) {
  const { locale, t } = useT();
  if (!items.length) {
    return (
      <div className="px-3 py-8 text-center text-sm text-muted-foreground">
        {suggestions.length ? t.search.noneTryCategories : t.search.none}
        {suggestions.length > 0 && (
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {suggestions.map((s) => (
              <Link
                key={categoryPath(s)}
                href={categoryPath(s)}
                onClick={onClose}
                className="rounded-full bg-white/10 px-4 py-2 text-white transition-colors hover:bg-white/20"
              >
                {categoryLabel(s.category, locale)}
              </Link>
            ))}
          </div>
        )}
      </div>
    );
  }
  return (
    <>
      {nearMiss && <p className="px-3 pb-3 pt-2 text-sm text-muted-foreground">{t.search.nearMiss(nearMiss)}</p>}
      <ul>
        {items.map((item) => (
          <li key={item.id}>
            <ResultRow item={item} onPick={onPick} />
          </li>
        ))}
      </ul>
      {total > items.length && (
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 px-3 py-3 text-sm text-white">
          <button type="button" disabled={loading} onClick={onShowAll} className="underline-offset-4 hover:underline">
            {t.search.showRest(total - items.length)}
          </button>
          {mainCategory && (
            <Link href={categoryPath(mainCategory)} onClick={onClose} className="underline-offset-4 hover:underline">
              {t.search.viewCategory(categoryLabel(mainCategory.category, locale))}
            </Link>
          )}
        </div>
      )}
    </>
  );
}

/** 名字占满整行、可以换行,分类和标记放第二行:手机上名字和分类挤一行会认不出是哪个模板 */
function ResultRow({ item, onPick }: { item: SearchHit; onPick: (item: SearchHit) => void }) {
  const { locale, t } = useT();
  const Icon = KIND_ICON[item.kind];
  const license = licenseException(item.id);
  return (
    <button
      type="button"
      onClick={() => onPick(item)}
      className="flex w-full items-start gap-3 rounded-xl px-3 py-2.5 text-left hover:bg-white/5"
    >
      <Icon className="mt-1 size-4 shrink-0 text-muted-foreground" />
      <span className="min-w-0 flex-1">
        <span className="block break-words">{itemText(item, locale).title}</span>
        <span className="mt-0.5 flex flex-wrap gap-x-3 text-xs text-muted-foreground">
          <span>
            {t.scope[item.scope]} · {categoryLabel(item.category, locale)}
          </span>
          {isFreeItem(item.id) && <span className="font-medium text-emerald-300">{t.freeSample}</span>}
          {license && <span className="font-medium text-amber-200">{license.restriction[locale]}</span>}
        </span>
      </span>
    </button>
  );
}
