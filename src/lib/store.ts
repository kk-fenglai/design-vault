import { deleteKeys, deletePrefix, headObject, itemKey, itemPrefix, listPrefix, putObject } from "./blob";
import { sql } from "./db";
import type { ErrorKey } from "./i18n";
import { mediaTypeOf } from "./mime";
import { checkPlan, MAX_HTML_BYTES, PlanError, type UploadPlan } from "./upload-plan";
import type { ItemSummary, Scope, VaultItem } from "./types";

// 存储:
//   Postgres 表 items   每个模板一行;meta 是列表需要的元数据,prompt / source 只有详情页和后台编辑才读,views 是浏览数
//   对象存储 items/<id>/  上传文件(公开托管在 /files/<id>/…),由浏览器直传(见 upload-plan.ts、/api/uploads)

/** 上传/存储出错:带字典键,接口按访客语言翻译(errorText) */
export class StoreError extends Error {
  constructor(readonly key: ErrorKey, readonly param = "") {
    super(key);
  }
}

type Content = Pick<VaultItem, "prompt" | "source">;
type Meta = Omit<ItemSummary, "views" | "hasPrompt" | "hasSource" | "excerpt">;

function summarize(item: Omit<ItemSummary, "hasPrompt" | "hasSource" | "excerpt" | "views">, c: Content): ItemSummary {
  return {
    ...item,
    views: 0,
    hasPrompt: Boolean(c.prompt),
    hasSource: Boolean(c.source),
    excerpt: item.cover || item.entry ? undefined : (c.prompt ?? c.source?.code)?.slice(0, 600),
  };
}

/** 拆出存进 meta 列的字段 */
function metaOf(item: VaultItem | ItemSummary): Meta {
  const { views: _v, ...rest } = item as VaultItem & Partial<ItemSummary>;
  const { prompt: _p, source: _s, hasPrompt: _hp, hasSource: _hs, excerpt: _e, ...meta } = rest;
  return meta;
}

type SummaryRow = { meta: Meta; views: number; has_prompt: boolean; has_source: boolean; excerpt: string | null };

function fromSummaryRow(r: SummaryRow): ItemSummary {
  const { meta } = r;
  return {
    ...meta,
    views: r.views,
    hasPrompt: r.has_prompt,
    hasSource: r.has_source,
    excerpt: meta.cover || meta.entry ? undefined : (r.excerpt ?? undefined),
  };
}

// 列表查询不取提示词和源码全文,只取前 600 字作摘要
const SUMMARY_COLUMNS = sql`meta, views, prompt is not null as has_prompt, source is not null as has_source,
  left(coalesce(prompt, source->>'code'), 600) as excerpt`;

async function readSummaries(): Promise<ItemSummary[]> {
  const rows = await sql<SummaryRow[]>`select ${SUMMARY_COLUMNS} from items order by created_at desc`;
  return rows.map(fromSummaryRow);
}

// ---------- 对外接口 ----------

/** 列表用的摘要;默认只返回已发布的模板,后台传 includeDrafts 拿全部 */
export async function listItems({ scope, includeDrafts = false }: { scope?: Scope; includeDrafts?: boolean } = {}) {
  return (await readSummaries()).filter((i) => (!scope || i.scope === scope) && (includeDrafts || i.status === "published"));
}

/** 完整模板(含提示词和源码) */
export async function getItem(id: string): Promise<VaultItem | null> {
  const [row] = await sql<{ meta: Meta; prompt: string | null; source: VaultItem["source"] | null; views: number }[]>`
    select meta, prompt, source, views from items where id = ${id}`;
  if (!row) return null;
  return { ...row.meta, views: row.views, prompt: row.prompt ?? undefined, source: row.source ?? undefined };
}

/** 标题、标签、分类里搜关键词,只搜已发布的 */
export async function searchItems(query: string, limit = 8) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  // 空查询:最新的几个
  const hits = (await readSummaries()).filter((i) => {
    if (i.status !== "published") return false;
    const hay = [i.title, i.titleZh, i.description, i.descriptionZh, i.category, ...i.tags, ...(i.tagsZh ?? [])].join(" ").toLowerCase();
    return words.every((w) => hay.includes(w));
  });
  return hits.slice(0, limit).map(({ id, title, titleZh, category, scope, kind, tags, tagsZh }) => ({ id, title, titleZh, category, scope, kind, tags, tagsZh }));
}

export async function addItem(item: VaultItem) {
  await sql`insert into items (id, meta, prompt, source, views, created_at)
    values (${item.id}, ${sql.json(metaOf(item) as never)}, ${item.prompt ?? null}, ${item.source ? sql.json(item.source as never) : null},
      0, ${item.createdAt})`;
  await refreshBytes(item.id);
}

/** 改一个模板;patch 拿到的是含提示词和源码的完整对象 */
export function updateItem(id: string, patch: (item: VaultItem) => void): Promise<VaultItem | null> {
  return sql.begin(async (tx) => {
    const [row] = await tx<{ meta: Meta; prompt: string | null; source: VaultItem["source"] | null; views: number }[]>`
      select meta, prompt, source, views from items where id = ${id} for update`;
    if (!row) return null;
    const full: VaultItem = { ...row.meta, views: row.views, prompt: row.prompt ?? undefined, source: row.source ?? undefined };
    patch(full);
    await tx`update items set meta = ${tx.json(metaOf(full) as never)}, prompt = ${full.prompt ?? null},
      source = ${full.source ? tx.json(full.source as never) : null} where id = ${id}`;
    return { ...full, views: row.views };
  });
}

export async function deleteItem(id: string) {
  return (await deleteItems([id])) > 0;
}

/** 批量删除,返回实际删除的数量 */
export async function deleteItems(ids: string[]) {
  const removed = await sql<{ id: string }[]>`delete from items where id in ${sql(ids)} returning id`;
  await Promise.all(removed.map((r) => deletePrefix(itemPrefix(r.id))));
  return removed.length;
}

/** 批量改元数据(状态、精选),返回实际修改的数量 */
export function updateItems(ids: string[], patch: (item: ItemSummary) => void) {
  return sql.begin(async (tx) => {
    const rows = await tx<(SummaryRow & { id: string })[]>`
      select id, ${SUMMARY_COLUMNS} from items where id in ${tx(ids)} for update`;
    for (const r of rows) {
      const item = fromSummaryRow(r);
      patch(item);
      await tx`update items set meta = ${tx.json(metaOf(item) as never)} where id = ${r.id}`;
    }
    return rows.length;
  });
}

/** 记一次浏览,返回当前计数;模板不存在返回 null */
export async function addView(id: string) {
  const [row] = await sql<{ views: number }[]>`update items set views = views + 1 where id = ${id} returning views`;
  return row ? row.views : null;
}

/** 对象存储占用的字节数(各条目上传时记录的合计) */
export async function storageUsage() {
  const [row] = await sql<{ total: string }[]>`select coalesce(sum(bytes), 0)::text as total from items`;
  return Number(row.total);
}

/** 重新统计一个条目在对象存储里的字节数 */
async function refreshBytes(id: string) {
  const bytes = (await listPrefix(itemPrefix(id))).reduce((sum, o) => sum + o.size, 0);
  await sql`update items set bytes = ${bytes} where id = ${id}`;
}

/** 单独上传的封面(cover.<ext> 是旧命名,cover-<时间>.<ext> 是新命名) */
export function isOwnCover(rel?: string): rel is string {
  return Boolean(rel && /^cover[.-]/.test(rel));
}

async function removeItemFile(id: string, rel: string) {
  await deleteKeys([itemKey(id, rel)]);
}

/**
 * 清掉旧的预览文件(替换预览时用);媒体本身兼任封面时一起清掉。
 * keep 是这次刚直传的路径:新旧文件可能同名(index.html、site/…),不能删
 */
async function clearPreview(item: VaultItem, keep: Set<string>) {
  const rels = ["index.html", "source.zip"];
  if (item.kind === "media" && item.file) {
    rels.push(item.file);
    if (item.cover === item.file) item.cover = item.coverType = undefined;
  }
  const site = (await listPrefix(itemKey(item.id, "site/"))).map((o) => o.key.slice(itemPrefix(item.id).length));
  await deleteKeys([...rels, ...site].filter((rel) => !keep.has(rel)).map((rel) => itemKey(item.id, rel)));
  item.kind = "snippet";
  item.entry = item.file = undefined;
}

export interface UploadOptions {
  /** 粘贴的 HTML 代码,优先于计划里的预览文件 */
  htmlCode?: string;
  /** 去掉单独上传的封面 */
  clearCover?: boolean;
  /** 去掉 3D 模型 */
  clearModel?: boolean;
}

/**
 * 把浏览器已直传的文件(plan)和粘贴的 HTML 落到 item 上:核对文件确实已上传、删掉被替换的旧文件、
 * 更新 kind/entry/file/cover/model 字段。新建和替换共用;出错抛 StoreError。
 */
export async function applyUploads(item: VaultItem, plan: UploadPlan | undefined, { htmlCode, clearCover, clearModel }: UploadOptions) {
  if (plan) {
    try {
      checkPlan(plan);
    } catch (err) {
      if (err instanceof PlanError) throw new StoreError(err.key, err.param);
      throw err;
    }
    const heads = await Promise.all(plan.files.map((f) => headObject(itemKey(item.id, f.path))));
    if (heads.some((h, i) => !h || h.size !== plan.files[i].size)) throw new StoreError("uploadIncomplete");
  }

  const hasPreview = Boolean(plan?.kind);
  if (htmlCode || hasPreview) {
    await clearPreview(item, new Set(plan?.files.map((f) => f.path)));
    if (htmlCode) {
      const data = new TextEncoder().encode(htmlCode);
      if (data.length > MAX_HTML_BYTES) throw new StoreError("htmlTooLarge", "index.html");
      await putObject(itemKey(item.id, "index.html"), data, "text/html; charset=utf-8");
      item.kind = "html";
      item.entry = item.file = "index.html";
    } else if (plan?.kind) {
      item.kind = plan.kind;
      item.entry = plan.entry;
      item.file = plan.file;
      // 媒体兼任封面,但已有单独封面时保留单独封面
      if (plan.kind === "media" && !isOwnCover(item.cover) && plan.cover === plan.file) {
        item.cover = plan.cover;
        item.coverType = plan.coverType;
      }
    }
  }

  const ownCover = isOwnCover(item.cover) ? item.cover : undefined;
  if (plan?.cover && plan.cover !== plan.file) {
    if (ownCover) await removeItemFile(item.id, ownCover);
    item.cover = plan.cover;
    item.coverType = plan.coverType;
  } else if (clearCover && ownCover) {
    await removeItemFile(item.id, ownCover);
    // 媒体类模板退回用媒体本身当封面
    const media = item.kind === "media" && item.file ? mediaTypeOf(item.file) : null;
    item.cover = media ? item.file : undefined;
    item.coverType = media ?? undefined;
  }

  // 3D 模型单独存成 model-<时间>.<ext>,不受替换预览影响;zip 原样保存,不解压
  if (plan?.model) {
    if (item.model) await removeItemFile(item.id, item.model);
    item.model = plan.model;
    item.modelName = plan.modelName;
  } else if (clearModel && item.model) {
    await removeItemFile(item.id, item.model);
    item.model = item.modelName = undefined;
  }
}

/** 替换文件后重新统计字节数(新建时 addItem 已统计) */
export const updateItemBytes = refreshBytes;
