import { AlertCircle, Clock, Eye, FileEdit, HardDrive, LayoutList, LayoutTemplate, PanelsTopLeft, Plus, TrendingUp } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { StatCard } from "@/components/admin/stat-card";
import { PageHeader, Panel, StatusBadge, Thumb } from "@/components/admin/ui";
import { formatBytes, formatCount, formatDate } from "@/lib/format";
import { listItems, storageUsage } from "@/lib/store";
import { type ItemSummary, SCOPE_LABEL } from "@/lib/types";

export const metadata: Metadata = { title: "概览" };

/** 缺了什么:提示词 / 源码 / 预览 */
function missingOf(item: ItemSummary) {
  const missing: string[] = [];
  if (!item.hasPrompt) missing.push("提示词");
  if (!item.hasSource) missing.push("源码");
  if (!item.entry && !item.cover) missing.push("预览");
  return missing;
}

export default async function AdminOverview() {
  const [items, bytes] = await Promise.all([listItems({ includeDrafts: true }), storageUsage()]);
  const sections = items.filter((i) => i.scope === "section").length;
  const drafts = items.filter((i) => i.status === "draft").length;
  const views = items.reduce((n, i) => n + i.views, 0);
  const todo = items.map((i) => ({ item: i, missing: missingOf(i) })).filter((t) => t.missing.length > 0);
  const recent = items.slice(0, 6);
  const top = [...items].filter((i) => i.views > 0).sort((a, b) => b.views - a.views).slice(0, 6);

  return (
    <>
      <PageHeader
        title="概览"
        description="模板库的整体情况。上传新网站、补齐缺失的提示词和源码,都从这里开始。"
        actions={
          <Link href="/admin/upload" className="apple-glass flex h-10 items-center gap-1.5 rounded-full px-5 text-sm font-medium">
            <Plus className="size-4" /> 上传网站
          </Link>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard label="模板总数" value={items.length} hint={`${items.length - drafts} 个已发布`} icon={LayoutList} />
        <StatCard label="功能区模板" value={sections} icon={PanelsTopLeft} />
        <StatCard label="行业整站模板" value={items.length - sections} icon={LayoutTemplate} />
        <StatCard label="草稿" value={drafts} hint="只有站长可见" icon={FileEdit} />
        <StatCard label="总浏览" value={formatCount(views)} icon={Eye} />
        <StatCard label="存储占用" value={formatBytes(bytes)} hint="上传文件与解压后的整站" icon={HardDrive} />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <Panel title="待完善" description="缺提示词、源码或预览的模板">
          {todo.length === 0 ? (
            <Empty icon={AlertCircle} text={items.length === 0 ? "还没有模板,先上传一个吧" : "所有模板都已补齐"} />
          ) : (
            <ul className="divide-y divide-white/10">
              {todo.slice(0, 8).map(({ item, missing }) => (
                <Row key={item.id} item={item}>
                  <div className="flex shrink-0 flex-wrap justify-end gap-1">
                    {missing.map((m) => (
                      <span key={m} className="rounded-full bg-amber-400/15 px-2 py-0.5 text-[11px] text-amber-300">
                        缺{m}
                      </span>
                    ))}
                  </div>
                </Row>
              ))}
            </ul>
          )}
          {todo.length > 8 && <More count={todo.length} />}
        </Panel>

        <Panel title="最近上传">
          {recent.length === 0 ? (
            <Empty icon={Clock} text="还没有模板" />
          ) : (
            <ul className="divide-y divide-white/10">
              {recent.map((item) => (
                <Row key={item.id} item={item}>
                  <div className="flex shrink-0 items-center gap-3">
                    <StatusBadge status={item.status} />
                    <span className="hidden text-xs text-white/45 sm:inline">{formatDate(item.createdAt)}</span>
                  </div>
                </Row>
              ))}
            </ul>
          )}
        </Panel>

        <Panel title="浏览最多" className="xl:col-span-2">
          {top.length === 0 ? (
            <Empty icon={TrendingUp} text="还没有浏览记录" />
          ) : (
            <ul className="grid gap-x-8 sm:grid-cols-2">
              {top.map((item, i) => (
                <Row key={item.id} item={item} rank={i + 1}>
                  <span className="shrink-0 text-sm text-white/70">{formatCount(item.views)} 次</span>
                </Row>
              ))}
            </ul>
          )}
        </Panel>
      </div>
    </>
  );
}

function Row({ item, rank, children }: { item: ItemSummary; rank?: number; children: React.ReactNode }) {
  return (
    <li className="flex items-center gap-3 py-2.5">
      {rank !== undefined && <span className="w-5 text-right font-mono text-xs text-white/40">{rank}</span>}
      <Thumb item={item} className="size-11" />
      <div className="min-w-0 flex-1">
        <Link href={`/admin/templates/${item.id}`} className="block truncate text-sm font-medium text-white hover:underline">
          {item.title}
        </Link>
        <p className="truncate text-xs text-white/50">
          {SCOPE_LABEL[item.scope]} · {item.category}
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

function More({ count }: { count: number }) {
  return (
    <Link href="/admin/templates" className="mt-3 inline-block text-xs text-white/60 hover:text-white">
      共 {count} 个,去模板管理查看全部 →
    </Link>
  );
}
