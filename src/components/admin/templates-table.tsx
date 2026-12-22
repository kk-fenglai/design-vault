"use client";

import { ExternalLink, Loader2, Pencil, Search, Star, Trash2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { formatCount, formatDate } from "@/lib/format";
import { categoryLabel, itemText } from "@/lib/i18n";
import { type ItemSummary, type Scope, SCOPE_CATEGORIES, SCOPES, type Status } from "@/lib/types";
import { useT } from "../locale";
import { compactField, field, ghostButton, requestJson, StatusBadge, Thumb } from "./ui";

type BulkAction = "publish" | "draft" | "feature" | "unfeature" | "delete";

// 删除单独走两步确认,不在这里
const BULK: Exclude<BulkAction, "delete">[] = ["publish", "draft", "feature", "unfeature"];

export function TemplatesTable({ items, initialStatus }: { items: ItemSummary[]; initialStatus?: Status }) {
  const { locale, t: m } = useT();
  const t = m.admin.table;
  const bulkLabel = { publish: t.publish, draft: t.toDraft, feature: m.admin.feature, unfeature: m.admin.unfeature };
  const router = useRouter();
  const [q, setQ] = useState("");
  const [scope, setScope] = useState<"all" | Scope>("all");
  const [category, setCategory] = useState("all");
  const [status, setStatus] = useState<"all" | Status>(initialStatus ?? "all");
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [busy, setBusy] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [error, setError] = useState("");

  // 「其他」在多个类型里都有,合并时去重
  const categories = scope === "all" ? [...new Set(SCOPES.flatMap((s) => SCOPE_CATEGORIES[s]))] : SCOPE_CATEGORIES[scope];

  const shown = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return items.filter(
      (i) =>
        (scope === "all" || i.scope === scope) &&
        (category === "all" || i.category === category) &&
        (status === "all" || i.status === status) &&
        (!needle ||
          [i.title, i.titleZh ?? ""].some((s) => s.toLowerCase().includes(needle)) ||
          i.category.toLowerCase().includes(needle) ||
          [...i.tags, ...(i.tagsZh ?? [])].some((t) => t.toLowerCase().includes(needle))),
    );
  }, [items, q, scope, category, status]);

  const allShownSelected = shown.length > 0 && shown.every((i) => selected.has(i.id));

  function toggleAll() {
    setSelected(allShownSelected ? new Set() : new Set(shown.map((i) => i.id)));
  }

  function toggle(id: string) {
    setSelected((s) => {
      const next = new Set(s);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  async function bulk(action: BulkAction) {
    setBusy(action);
    setError("");
    try {
      const res = await requestJson<{ failed?: string[]; error?: string }>("/api/items/bulk", "POST", { ids: [...selected], action });
      // 没删完的留着选中,再点一次就能重试
      setSelected(new Set(res.failed));
      setConfirmDelete(false);
      if (res.error) setError(res.error);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : m.admin.actionFailed);
    } finally {
      setBusy(null);
    }
  }

  async function toggleFeatured(item: ItemSummary) {
    setBusy(`star:${item.id}`);
    try {
      await requestJson(`/api/items/${item.id}`, "PATCH", { featured: !item.featured });
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : m.admin.actionFailed);
    } finally {
      setBusy(null);
    }
  }

  const select = `${compactField} py-2`;

  return (
    <div className="liquid-glass glass-dark rounded-3xl p-4 sm:p-5">
      {/* 筛选栏 */}
      <div className="flex flex-wrap items-center gap-2">
        <label className="relative min-w-[220px] flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-white/40" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t.search} className={`${field} pl-9`} />
        </label>
        <select
          value={scope}
          onChange={(e) => {
            setScope(e.target.value as "all" | Scope);
            setCategory("all");
          }}
          className={select}
        >
          <option value="all" className="bg-[#181818]">{t.allScopes}</option>
          {SCOPES.map((s) => (
            <option key={s} value={s} className="bg-[#181818]">{m.scope[s]}</option>
          ))}
        </select>
        <select value={category} onChange={(e) => setCategory(e.target.value)} className={select}>
          <option value="all" className="bg-[#181818]">{t.allCategories}</option>
          {categories.map((c) => (
            <option key={c} value={c} className="bg-[#181818]">{categoryLabel(c, locale)}</option>
          ))}
        </select>
        <select value={status} onChange={(e) => setStatus(e.target.value as "all" | Status)} className={select}>
          <option value="all" className="bg-[#181818]">{t.allStatuses}</option>
          <option value="published" className="bg-[#181818]">{m.admin.status.published}</option>
          <option value="draft" className="bg-[#181818]">{m.admin.status.draft}</option>
        </select>
      </div>

      {/* 批量操作 */}
      {selected.size > 0 && (
        <div className="mt-3 flex flex-wrap items-center gap-2 rounded-2xl bg-white/5 px-4 py-2.5 text-sm">
          <span className="mr-2 text-white/70">{t.selected(selected.size)}</span>
          {BULK.map((action) => (
            <button key={action} type="button" disabled={Boolean(busy)} onClick={() => bulk(action)} className={`${ghostButton} h-8 px-3`}>
              {busy === action && <Loader2 className="size-3.5 animate-spin" />} {bulkLabel[action]}
            </button>
          ))}
          {confirmDelete ? (
            <>
              <button type="button" disabled={Boolean(busy)} onClick={() => bulk("delete")} className={`${ghostButton} h-8 border-red-400/40 px-3 text-red-300 hover:bg-red-500/20`}>
                {busy === "delete" && <Loader2 className="size-3.5 animate-spin" />} {t.confirmDelete(selected.size)}
              </button>
              <button type="button" onClick={() => setConfirmDelete(false)} className={`${ghostButton} h-8 px-3`}>
                {m.admin.cancel}
              </button>
            </>
          ) : (
            <button type="button" disabled={Boolean(busy)} onClick={() => setConfirmDelete(true)} className={`${ghostButton} h-8 px-3 text-red-300`}>
              <Trash2 className="size-3.5" /> {m.admin.delete}
            </button>
          )}
          <button type="button" onClick={() => setSelected(new Set())} className="ml-auto text-xs text-white/50 hover:text-white">
            {t.clearSelection}
          </button>
        </div>
      )}
      {error && <p className="mt-3 text-sm text-red-400">{error}</p>}

      {/* 表格 */}
      <div className="no-scrollbar mt-4 overflow-x-auto">
        <table className="w-full min-w-[860px] text-sm">
          <thead>
            <tr className="text-left text-xs uppercase tracking-wider text-white/50">
              <th className="w-10 pb-2 pl-2">
                <input type="checkbox" checked={allShownSelected} onChange={toggleAll} aria-label={t.selectAll} className="accent-white" />
              </th>
              <th className="pb-2">{t.colTemplate}</th>
              <th className="pb-2">{t.colScope}</th>
              <th className="pb-2">{t.colStatus}</th>
              <th className="pb-2">{t.colCompleteness}</th>
              <th className="pb-2 text-right">{t.colViews}</th>
              <th className="pb-2 text-center">{t.colFeatured}</th>
              <th className="pb-2">{t.colUploaded}</th>
              <th className="pb-2" />
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {shown.map((item) => (
              <tr key={item.id} className={`transition-colors hover:bg-white/5 ${selected.has(item.id) ? "bg-white/5" : ""}`}>
                <td className="py-2.5 pl-2">
                  <input type="checkbox" checked={selected.has(item.id)} onChange={() => toggle(item.id)} aria-label={t.select(item.title)} className="accent-white" />
                </td>
                <td className="py-2.5 pr-4">
                  <div className="flex items-center gap-3">
                    <Thumb item={item} className="size-11" />
                    <div className="min-w-0">
                      <Link href={`/admin/templates/${item.id}`} className="block max-w-[260px] truncate font-medium text-white hover:underline">
                        {itemText(item, locale).title}
                      </Link>
                      {itemText(item, locale).tags.length > 0 && <p className="max-w-[260px] truncate text-xs text-white/45">{itemText(item, locale).tags.join(" / ")}</p>}
                    </div>
                  </div>
                </td>
                <td className="py-2.5 pr-4 text-white/75">
                  <span className="text-white/50">{t.scopeShort[item.scope]}</span> · {categoryLabel(item.category, locale)}
                </td>
                <td className="py-2.5 pr-4">
                  <StatusBadge status={item.status} />
                </td>
                <td className="py-2.5 pr-4">
                  <div className="flex gap-1.5">
                    <Dot on={item.hasPrompt} label={m.admin.parts.prompt} />
                    <Dot on={item.hasSource} label={m.admin.parts.source} />
                    <Dot on={Boolean(item.entry || item.cover)} label={m.admin.parts.preview} />
                  </div>
                </td>
                <td className="py-2.5 pr-4 text-right tabular-nums text-white/75">{formatCount(item.views, locale)}</td>
                <td className="py-2.5 text-center">
                  <button
                    type="button"
                    disabled={Boolean(busy)}
                    onClick={() => toggleFeatured(item)}
                    aria-label={item.featured ? m.admin.unfeature : m.admin.feature}
                    className="rounded-full p-1.5 transition-colors hover:bg-white/10"
                  >
                    {busy === `star:${item.id}` ? (
                      <Loader2 className="size-4 animate-spin text-white/60" />
                    ) : (
                      <Star className={`size-4 ${item.featured ? "fill-amber-400 text-amber-400" : "text-white/30"}`} />
                    )}
                  </button>
                </td>
                <td className="py-2.5 pr-4 text-xs text-white/50">{formatDate(item.createdAt)}</td>
                <td className="py-2.5 pr-2">
                  <div className="flex justify-end gap-1">
                    <Link href={`/admin/templates/${item.id}`} aria-label={t.edit} className="rounded-full p-1.5 text-white/60 hover:bg-white/10 hover:text-white">
                      <Pencil className="size-4" />
                    </Link>
                    <Link href={`/t/${item.id}`} target="_blank" aria-label={m.admin.viewOnSite} className="rounded-full p-1.5 text-white/60 hover:bg-white/10 hover:text-white">
                      <ExternalLink className="size-4" />
                    </Link>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {shown.length === 0 && (
          <p className="py-12 text-center text-sm text-white/50">
            {items.length === 0 ? t.noItemsYet : t.noMatch}
          </p>
        )}
      </div>
      <p className="mt-3 text-xs text-white/40">
        {t.total(items.length)}
        {shown.length !== items.length && t.showing(shown.length)}
      </p>
    </div>
  );
}

function Dot({ on, label }: { on: boolean; label: string }) {
  const { t } = useT();
  return (
    <span
      title={on ? t.admin.has(label) : t.admin.missing(label)}
      className={`rounded-full px-2 py-0.5 text-[11px] ${on ? "bg-emerald-400/15 text-emerald-300" : "bg-white/5 text-white/35 line-through"}`}
    >
      {label}
    </span>
  );
}
