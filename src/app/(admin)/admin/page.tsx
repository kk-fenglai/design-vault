import { AlertCircle, Clock, Eye, FileEdit, HardDrive, LayoutList, LayoutTemplate, PanelsTopLeft, Plus, TrendingUp } from "lucide-react";
import type { Metadata } from "next";
import { requireAdmin } from "@/lib/auth";
import Link from "next/link";
import { StatCard } from "@/components/admin/stat-card";
import { PageHeader, Panel, StatusBadge, Thumb } from "@/components/admin/ui";
import { formatBytes, formatCount, formatDate } from "@/lib/format";
import { categoryLabel, itemText, type Locale, type Messages, messages } from "@/lib/i18n";
import { getLocale, getMessages } from "@/lib/locale";
import { listItems, storageUsage } from "@/lib/store";
import type { ItemSummary } from "@/lib/types";

export async function generateMetadata(): Promise<Metadata> {
  await requireAdmin();
  return { title: (await getMessages()).admin.nav.overview };
}

/** 缺了什么:提示词 / 源码 / 预览 */
function missingOf(item: ItemSummary, parts: Messages["admin"]["parts"]) {
  const missing: string[] = [];
  if (!item.hasPrompt) missing.push(parts.prompt);
  if (!item.hasSource) missing.push(parts.source);
  if (!item.entry && !item.cover) missing.push(parts.preview);
  return missing;
}

export default async function AdminOverview() {
  await requireAdmin();
  const [items, bytes, locale] = await Promise.all([listItems({ includeDrafts: true }), storageUsage(), getLocale()]);
  const m = messages[locale];
  const t = m.admin.overview;
  const sections = items.filter((i) => i.scope === "section").length;
  const drafts = items.filter((i) => i.status === "draft").length;
  const views = items.reduce((n, i) => n + i.views, 0);
  const todo = items.map((i) => ({ item: i, missing: missingOf(i, m.admin.parts) })).filter((t) => t.missing.length > 0);
  const recent = items.slice(0, 6);
  const top = [...items].filter((i) => i.views > 0).sort((a, b) => b.views - a.views).slice(0, 6);

  return (
    <>
      <PageHeader
        title={m.admin.nav.overview}
        description={t.body}
        actions={
          <Link href="/admin/upload" className="apple-glass flex h-10 items-center gap-1.5 rounded-full px-5 text-sm font-medium">
            <Plus className="size-4" /> {m.admin.nav.upload}
          </Link>
        }
      />

      <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-3">
        <StatCard label={t.total} value={items.length} hint={t.publishedCount(items.length - drafts)} icon={LayoutList} />
        <StatCard label={m.scope.section} value={sections} icon={PanelsTopLeft} />
        <StatCard label={m.scope.site} value={items.length - sections} icon={LayoutTemplate} />
        <StatCard label={m.admin.status.draft} value={drafts} hint={t.draftsHint} icon={FileEdit} />
        <StatCard label={t.views} value={formatCount(views, locale)} icon={Eye} />
        <StatCard label={t.storage} value={formatBytes(bytes)} hint={t.storageHint} icon={HardDrive} />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <Panel title={t.todo} description={t.todoBody}>
          {todo.length === 0 ? (
            <Empty icon={AlertCircle} text={items.length === 0 ? t.noItemsYet : t.allComplete} />
          ) : (
            <ul className="divide-y divide-white/10">
              {todo.slice(0, 8).map(({ item, missing }) => (
                <Row key={item.id} item={item} locale={locale} scopeLabel={m.scope}>
                  <div className="flex shrink-0 flex-wrap justify-end gap-1">
                    {missing.map((part) => (
                      <span key={part} className="rounded-full bg-amber-400/15 px-2 py-0.5 text-[11px] text-amber-300">
                        {m.admin.missing(part)}
                      </span>
                    ))}
                  </div>
                </Row>
              ))}
            </ul>
          )}
          {todo.length > 8 && <More text={t.more(todo.length)} />}
        </Panel>

        <Panel title={t.recent}>
          {recent.length === 0 ? (
            <Empty icon={Clock} text={t.empty} />
          ) : (
            <ul className="divide-y divide-white/10">
              {recent.map((item) => (
                <Row key={item.id} item={item} locale={locale} scopeLabel={m.scope}>
                  <div className="flex shrink-0 items-center gap-3">
                    <StatusBadge status={item.status} />
                    <span className="hidden text-xs text-white/45 sm:inline">{formatDate(item.createdAt)}</span>
                  </div>
                </Row>
              ))}
            </ul>
          )}
        </Panel>

        <Panel title={t.top} className="xl:col-span-2">
          {top.length === 0 ? (
            <Empty icon={TrendingUp} text={t.noViews} />
          ) : (
            <ul className="grid grid-cols-1 gap-x-8 sm:grid-cols-2">
              {top.map((item, i) => (
                <Row key={item.id} item={item} rank={i + 1} locale={locale} scopeLabel={m.scope}>
                  <span className="shrink-0 text-sm text-white/70">{t.viewCount(formatCount(item.views, locale))}</span>
                </Row>
              ))}
            </ul>
          )}
        </Panel>
      </div>
    </>
  );
}

function Row({
  item,
  rank,
  locale,
  scopeLabel,
  children,
}: {
  item: ItemSummary;
  rank?: number;
  locale: Locale;
  scopeLabel: Messages["scope"];
  children: React.ReactNode;
}) {
  return (
    <li className="flex items-center gap-3 py-2.5">
      {rank !== undefined && <span className="w-5 text-right font-mono text-xs text-white/40">{rank}</span>}
      <Thumb item={item} className="size-11" />
      <div className="min-w-0 flex-1">
        <Link href={`/admin/templates/${item.id}`} className="block truncate text-sm font-medium text-white hover:underline">
          {itemText(item, locale).title}
        </Link>
        <p className="truncate text-xs text-white/50">
          {scopeLabel[item.scope]} · {categoryLabel(item.category, locale)}
        </p>
      </div>
      {children}
    </li>
  );
}

function Empty({ icon: Icon, text }: { icon: typeof AlertCircle; text: string }) {
  return (
    <p className="flex items-center gap-2 py-6 text-sm text-white/50">
      <Icon className="size-4" /> {text}
    </p>
  );
}

function More({ text }: { text: string }) {
  return (
    <Link href="/admin/templates" className="mt-3 inline-block text-xs text-white/60 hover:text-white">
      {text}
    </Link>
  );
}
