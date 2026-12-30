import { deleteKeys, deletePrefix, headObject, itemKey, itemPrefix, listPrefix, putObject, readRange } from "./blob";
import { sql } from "./db";
import type { ErrorKey } from "./i18n";
import { mediaTypeOf } from "./mime";
import { byNewest } from "./publish";
import { purgeItems } from "./purge-items";
import { searchTemplates } from "./search";
import { checkPlan, checkZip, MAX_HTML_BYTES, PlanError, unusedUploads, type UploadPlan } from "./upload-plan";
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

/**
 * 列表用的摘要;默认只返回已发布的模板,最新发布的在前;后台传 includeDrafts 拿全部,按上传时间排。
 * excerpt 是提示词或源码的开头,只给后台:公开页面和接口都用默认这一种
 */
export async function listItems({ scope, includeDrafts = false }: { scope?: Scope; includeDrafts?: boolean } = {}) {
  const items = (await readSummaries()).filter((i) => (!scope || i.scope === scope) && (includeDrafts || i.status === "published"));
  return includeDrafts ? items : items.map(({ excerpt: _, ...item }): ItemSummary => item).sort(byNewest);
}

/** 完整模板(含提示词和源码) */
export async function getItem(id: string): Promise<VaultItem | null> {
  const [row] = await sql<{ meta: Meta; prompt: string | null; source: VaultItem["source"] | null; views: number }[]>`
    select meta, prompt, source, views from items where id = ${id}`;
  if (!row) return null;
  return { ...row.meta, views: row.views, prompt: row.prompt ?? undefined, source: row.source ?? undefined };
}

/** 只取发布状态:/files 每个文件请求都要查一次,不能用 getItem(会读提示词和源码全文) */
export async function itemStatus(id: string): Promise<VaultItem["status"] | null> {
  const [row] = await sql<{ status: VaultItem["status"] }[]>`select meta->>'status' as status from items where id = ${id}`;
  return row?.status ?? null;
}

/** 给定的 id 里哪些已发布 */
export async function publishedIds(ids: string[]): Promise<Set<string>> {
  if (!ids.length) return new Set();
  const rows = await sql<{ id: string }[]>`select id from items where id in ${sql(ids)} and meta->>'status' = 'published'`;
  return new Set(rows.map((r) => r.id));
}

/** 搜已发布的模板,匹配规则见 search.ts */
export async function searchItems(query: string, limit?: number) {
  return searchTemplates(await listItems(), query, limit);
}

/** 新建;同 id 已存在时返回 false(不覆盖) */
export async function addItem(item: VaultItem) {
  const inserted = await sql`insert into items (id, meta, prompt, source, views, created_at)
    values (${item.id}, ${sql.json(metaOf(item) as never)}, ${item.prompt ?? null}, ${item.source ? sql.json(item.source as never) : null},
      0, ${item.createdAt})
    on conflict (id) do nothing returning id`;
  if (!inserted.length) return false;
  await refreshBytes(item.id).catch((err) => console.error("refreshBytes", item.id, err));
  return true;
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

/** 删除模板(文件和记录);没删完的在 failed 里,已转成草稿,可以再删一次 */
export function deleteItems(ids: string[]) {
  return purgeItems(ids, {
    hide: async (all) => {
      const rows = await sql<{ id: string }[]>`
        update items set meta = jsonb_set(meta, '{status}', '"draft"') where id in ${sql(all)} returning id`;
      return rows.map((r) => r.id);
    },
    removeFiles: (id) => deletePrefix(itemPrefix(id)),
    removeRow: (id) => sql`delete from items where id = ${id}`,
  });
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

/** 记一次浏览,返回当前计数;模板不存在或是草稿返回 null */
export async function addView(id: string) {
  const [row] = await sql<{ views: number }[]>`update items set views = views + 1
    where id = ${id} and meta->>'status' = 'published' returning views`;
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

/** 提交成功后要删掉的旧文件:单个文件的相对路径,以及整个目录(旧的 zip 解压目录) */
export interface Stale {
  files: string[];
  dirs: string[];
}

/** 旧预览占用的文件;媒体本身兼任封面时把封面字段一起清掉 */
function detachPreview(item: VaultItem, stale: Stale) {
  if (item.file) stale.files.push(item.file);
  if (item.entry && item.entry !== item.file) {
    // zip 的入口在解压目录里(site/… 或 site-<时间>/…),整个目录都是旧预览
    if (item.kind === "site" && item.entry.includes("/")) stale.dirs.push(`${item.entry.split("/")[0]}/`);
    else stale.files.push(item.entry);
  }
  if (item.kind === "media" && item.cover === item.file) item.cover = item.coverType = undefined;
  item.kind = "snippet";
  item.entry = item.file = undefined;
}

/** 删除旧文件;数据库已经指向新文件之后再调用,删失败只留下孤儿文件,不影响页面 */
export async function removeStale(id: string, stale: Stale) {
  try {
    await deleteKeys(stale.files.map((rel) => itemKey(id, rel)));
    await Promise.all(stale.dirs.map((dir) => deletePrefix(itemKey(id, dir))));
  } catch (err) {
    console.error("removeStale", id, err);
  }
}

/** 上传失败后清掉这次新传的文件;模板已不存在时清掉整个目录,存在时只删它没在用的 */
export async function discardUploads(id: string, paths: unknown[]) {
  const item = await getItem(id);
  if (!item) return void (await deletePrefix(itemPrefix(id)));
  await deleteKeys(unusedUploads(item, paths).map((rel) => itemKey(id, rel)));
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
 * 把浏览器已直传的文件(plan)和粘贴的 HTML 落到 item 上:先校验(计划合法、文件确实已上传、HTML 不超限),
 * 再更新 kind/entry/file/cover/model 字段。不删任何文件:被替换的旧文件放进返回值,
 * 调用方写库成功后交给 removeStale。新建和替换共用;出错抛 StoreError。
 */
export async function applyUploads(item: VaultItem, plan: UploadPlan | undefined, { htmlCode, clearCover, clearModel }: UploadOptions): Promise<Stale> {
  const stale: Stale = { files: [], dirs: [] };
  const html = htmlCode ? new TextEncoder().encode(htmlCode) : null;
  if (html && html.length > MAX_HTML_BYTES) throw new StoreError("htmlTooLarge", "index.html");
  if (plan) {
    try {
      checkPlan(plan);
      const heads = await Promise.all(plan.files.map((f) => headObject(itemKey(item.id, f.path))));
      if (heads.some((h, i) => !h || h.size !== plan.files[i].size)) throw new StoreError("uploadIncomplete");
      // 浏览器查过一遍,但不能只信它:原包和 zip 格式的 3D 模型会给人下载,这里从存储里读目录再查
      for (const f of plan.files) {
        if (f.role !== "site" && f.path.endsWith(".zip")) await checkZip(f.size, (start, end) => readRange(itemKey(item.id, f.path), start, end));
      }
    } catch (err) {
      if (err instanceof PlanError) throw new StoreError(err.key, err.param);
      throw err;
    }
  }

  if (html) {
    detachPreview(item, stale);
    // 新文件名带时间戳,不覆盖线上正在用的旧预览
    const rel = `index-${Date.now().toString(36)}.html`;
    await putObject(itemKey(item.id, rel), html, "text/html; charset=utf-8");
    item.kind = "html";
    item.entry = item.file = rel;
  } else if (plan?.kind) {
    detachPreview(item, stale);
    item.kind = plan.kind;
    item.entry = plan.entry;
    item.file = plan.file;
    // 媒体兼任封面,但已有单独封面时保留单独封面
    if (plan.kind === "media" && !isOwnCover(item.cover) && plan.cover === plan.file) {
      item.cover = plan.cover;
      item.coverType = plan.coverType;
    }
  }

  const ownCover = isOwnCover(item.cover) ? item.cover : undefined;
  if (plan?.cover && plan.cover !== plan.file) {
    if (ownCover) stale.files.push(ownCover);
    item.cover = plan.cover;
    item.coverType = plan.coverType;
  } else if (clearCover && ownCover) {
    stale.files.push(ownCover);
    // 媒体类模板退回用媒体本身当封面
    const media = item.kind === "media" && item.file ? mediaTypeOf(item.file) : null;
    item.cover = media ? item.file : undefined;
    item.coverType = media ?? undefined;
  }

  // 3D 模型单独存成 model-<时间>.<ext>,不受替换预览影响;zip 原样保存,不解压
  if (plan?.model) {
    if (item.model) stale.files.push(item.model);
    item.model = plan.model;
    item.modelName = plan.modelName;
  } else if (clearModel && item.model) {
    stale.files.push(item.model);
    item.model = item.modelName = undefined;
  }
  return stale;
}

/** 替换文件后重新统计字节数(新建时 addItem 已统计) */
export const updateItemBytes = refreshBytes;
