"use client";

import { ExternalLink, Loader2, Pencil, Search, Star, Trash2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { formatCount, formatDate } from "@/lib/format";
import { categoriesOf, type ItemSummary, type Scope, SCOPE_LABEL, type Status } from "@/lib/types";
import { compactField, field, ghostButton, requestJson, StatusBadge, Thumb } from "./ui";

type BulkAction = "publish" | "draft" | "feature" | "unfeature" | "delete";

const BULK: { action: BulkAction; label: string }[] = [
  { action: "publish", label: "发布" },
  { action: "draft", label: "转草稿" },
  { action: "feature", label: "设为精选" },
  { action: "unfeature", label: "取消精选" },
];

export function TemplatesTable({ items, initialStatus }: { items: ItemSummary[]; initialStatus?: Status }) {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [scope, setScope] = useState<"all" | Scope>("all");
  const [category, setCategory] = useState("all");
  const [status, setStatus] = useState<"all" | Status>(initialStatus ?? "all");
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [busy, setBusy] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [error, setError] = useState("");

  const categories = scope === "all" ? [...categoriesOf("section"), ...categoriesOf("site")] : categoriesOf(scope);

  const shown = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return items.filter(
      (i) =>
        (scope === "all" || i.scope === scope) &&
        (category === "all" || i.category === category) &&
        (status === "all" || i.status === status) &&
        (!needle ||
          i.title.toLowerCase().includes(needle) ||
          i.category.toLowerCase().includes(needle) ||
          i.tags.some((t) => t.toLowerCase().includes(needle))),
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
      await requestJson("/api/items/bulk", "POST", { ids: [...selected], action });
      setSelected(new Set());
      setConfirmDelete(false);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "操作失败");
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
      setError(err instanceof Error ? err.message : "操作失败");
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
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="搜索标题、分类、标签" className={`${field} pl-9`} />
        </label>
        <select
          value={scope}
          onChange={(e) => {
            setScope(e.target.value as "all" | Scope);
            setCategory("all");
          }}
          className={select}
        >
          <option value="all" className="bg-[#181818]">全部类型</option>
          <option value="section" className="bg-[#181818]">{SCOPE_LABEL.section}</option>
          <option value="site" className="bg-[#181818]">{SCOPE_LABEL.site}</option>
        </select>
        <select value={category} onChange={(e) => setCategory(e.target.value)} className={select}>
          <option value="all" className="bg-[#181818]">全部分类</option>
          {categories.map((c) => (
            <option key={c} value={c} className="bg-[#181818]">{c}</option>
          ))}
        </select>
        <select value={status} onChange={(e) => setStatus(e.target.value as "all" | Status)} className={select}>
          <option value="all" className="bg-[#181818]">全部状态</option>
          <option value="published" className="bg-[#181818]">已发布</option>
          <option value="draft" className="bg-[#181818]">草稿</option>
        </select>
      </div>

      {/* 批量操作 */}
      {selected.size > 0 && (
        <div className="mt-3 flex flex-wrap items-center gap-2 rounded-2xl bg-white/5 px-4 py-2.5 text-sm">
          <span className="mr-2 text-white/70">已选 {selected.size} 个</span>
          {BULK.map((b) => (
            <button key={b.action} type="button" disabled={Boolean(busy)} onClick={() => bulk(b.action)} className={`${ghostButton} h-8 px-3`}>
              {busy === b.action && <Loader2 className="size-3.5 animate-spin" />} {b.label}
            </button>
          ))}
          {confirmDelete ? (
            <>
              <button type="button" disabled={Boolean(busy)} onClick={() => bulk("delete")} className={`${ghostButton} h-8 border-red-400/40 px-3 text-red-300 hover:bg-red-500/20`}>
                {busy === "delete" && <Loader2 className="size-3.5 animate-spin" />} 确认删除 {selected.size} 个(不可恢复)
              </button>
              <button type="button" onClick={() => setConfirmDelete(false)} className={`${ghostButton} h-8 px-3`}>
                取消
              </button>
            </>
          ) : (
            <button type="button" disabled={Boolean(busy)} onClick={() => setConfirmDelete(true)} className={`${ghostButton} h-8 px-3 text-red-300`}>
              <Trash2 className="size-3.5" /> 删除
            </button>
          )}
          <button type="button" onClick={() => setSelected(new Set())} className="ml-auto text-xs text-white/50 hover:text-white">
            取消选择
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
                <input type="checkbox" checked={allShownSelected} onChange={toggleAll} aria-label="全选" className="accent-white" />
              </th>
              <th className="pb-2">模板</th>
              <th className="pb-2">类型 · 分类</th>
              <th className="pb-2">状态</th>
              <th className="pb-2">完整度</th>
              <th className="pb-2 text-right">浏览</th>
              <th className="pb-2 text-center">精选</th>
              <th className="pb-2">上传</th>
              <th className="pb-2" />
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {shown.map((item) => (
              <tr key={item.id} className={`transition-colors hover:bg-white/5 ${selected.has(item.id) ? "bg-white/5" : ""}`}>
                <td className="py-2.5 pl-2">
                  <input type="checkbox" checked={selected.has(item.id)} onChange={() => toggle(item.id)} aria-label={`选择 ${item.title}`} className="accent-white" />
                </td>
                <td className="py-2.5 pr-4">
                  <div className="flex items-center gap-3">
                    <Thumb item={item} className="size-11" />
                    <div className="min-w-0">
                      <Link href={`/admin/templates/${item.id}`} className="block max-w-[260px] truncate font-medium text-white hover:underline">
                        {item.title}
                      </Link>
                      {item.tags.length > 0 && <p className="max-w-[260px] truncate text-xs text-white/45">{item.tags.join(" / ")}</p>}
                    </div>
                  </div>
                </td>
                <td className="py-2.5 pr-4 text-white/75">
                  <span className="text-white/50">{item.scope === "section" ? "功能区" : "整站"}</span> · {item.category}
                </td>
                <td className="py-2.5 pr-4">
                  <StatusBadge status={item.status} />
                </td>
                <td className="py-2.5 pr-4">
                  <div className="flex gap-1.5">
                    <Dot on={item.hasPrompt} label="提示词" />
                    <Dot on={item.hasSource} label="源码" />
                    <Dot on={Boolean(item.entry || item.cover)} label="预览" />
                  </div>
                </td>
                <td className="py-2.5 pr-4 text-right tabular-nums text-white/75">{formatCount(item.views)}</td>
                <td className="py-2.5 text-center">
                  <button
                    type="button"
                    disabled={Boolean(busy)}
                    onClick={() => toggleFeatured(item)}
                    aria-label={item.featured ? "取消精选" : "设为精选"}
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
                    <Link href={`/admin/templates/${item.id}`} aria-label="编辑" className="rounded-full p-1.5 text-white/60 hover:bg-white/10 hover:text-white">
                      <Pencil className="size-4" />
                    </Link>
                    <Link href={`/t/${item.id}`} target="_blank" aria-label="在前台查看" className="rounded-full p-1.5 text-white/60 hover:bg-white/10 hover:text-white">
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
            {items.length === 0 ? "还没有模板,去「上传网站」添加第一个" : "没有符合条件的模板"}
          </p>
        )}
      </div>
      <p className="mt-3 text-xs text-white/40">
        共 {items.length} 个模板{shown.length !== items.length && `,显示 ${shown.length} 个`}
      </p>
    </div>
  );
}

function Dot({ on, label }: { on: boolean; label: string }) {
  return (
    <span
      title={on ? `有${label}` : `缺${label}`}
      className={`rounded-full px-2 py-0.5 text-[11px] ${on ? "bg-emerald-400/15 text-emerald-300" : "bg-white/5 text-white/35 line-through"}`}
    >
      {label}
    </span>
  );
}
