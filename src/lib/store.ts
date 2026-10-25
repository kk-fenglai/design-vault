import { createReadStream, promises as fs } from "node:fs";
import path from "node:path";
import { Readable } from "node:stream";
import { unzipSync } from "fflate";
import { extOf, mediaTypeOf, MODEL_EXTS } from "./mime";
import type { ErrorKey } from "./i18n";
import { normalizeCategory, type ItemSummary, type Scope, type SourceLang, type VaultItem } from "./types";

// 文件式存储:
//   <STORAGE_DIR>/db.json            列表需要的元数据(ItemSummary[]),不含提示词和源码全文
//   <STORAGE_DIR>/content/<id>.json  提示词和源码 { prompt?, source? },只有详情页和后台编辑才读
//   <STORAGE_DIR>/views.json         浏览计数 { id: n },内存里累加、定时落盘
//   <STORAGE_DIR>/items/<id>/        上传文件(公开托管在 /files/<id>/…)
const ROOT = path.resolve(process.env.STORAGE_DIR || path.join(process.cwd(), "storage"));
const DB = path.join(ROOT, "db.json");
const VIEWS = path.join(ROOT, "views.json");
const CONTENT_DIR = path.join(ROOT, "content");
const ITEMS_DIR = path.join(ROOT, "items");
const MAX_UNZIPPED_BYTES = 300 * 1024 * 1024;
const VIEWS_FLUSH_MS = 5000;

/** 上传/存储出错:带字典键,接口按访客语言翻译(errorText) */
export class StoreError extends Error {
  constructor(readonly key: ErrorKey, readonly param = "") {
    super(key);
  }
}

type Content = Pick<VaultItem, "prompt" | "source">;
type LegacyItem = VaultItem & ItemSummary & { code?: string; codeLang?: string };

/** 兼容旧版数据:缺 scope 补 site、缺 status 补 published,code/codeLang 迁到 source,旧 source(文件路径)改名 file */
function normalize(raw: LegacyItem): { meta: ItemSummary; content: Content | null; views: number } {
  const legacy = !("hasPrompt" in raw);
  const { code, codeLang, prompt, source, views, ...item } = raw;
  item.scope = item.scope === "section" ? "section" : "site";
  item.status = item.status === "draft" ? "draft" : "published";
  item.category = normalizeCategory(item.scope, item.category);
  if (!legacy) return { meta: item as ItemSummary, content: null, views: views ?? 0 };
  // 旧格式:提示词 / 源码内嵌在 db.json,迁到 content/<id>.json
  let content: Content = {};
  if (typeof (source as unknown) === "string") {
    item.file ??= source as unknown as string;
  } else {
    const lang = (["tsx", "jsx", "vue", "html"].includes(codeLang ?? "") ? codeLang : "tsx") as SourceLang;
    content = { prompt: prompt || undefined, source: source ?? (code ? { code, lang } : undefined) };
  }
  return { meta: summarize(item, content), content, views: views ?? 0 };
}

function summarize(item: Omit<ItemSummary, "hasPrompt" | "hasSource" | "excerpt" | "views">, c: Content): ItemSummary {
  return {
    ...item,
    views: 0,
    hasPrompt: Boolean(c.prompt),
    hasSource: Boolean(c.source),
    excerpt: item.cover || item.entry ? undefined : (c.prompt ?? c.source?.code)?.slice(0, 600),
  };
}

async function writeJson(file: string, data: unknown) {
  await fs.mkdir(path.dirname(file), { recursive: true });
  const tmp = `${file}.${process.pid}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(data, null, 2));
  await fs.rename(tmp, file);
}

// ---------- 元数据:带 mtime 的内存缓存 ----------
// 不同路由可能跑在不同的模块实例里,所以靠文件 mtime 判断缓存是否过期,而不是只信内存
let dbCache: { mtimeMs: number; items: ItemSummary[] } | null = null;

async function readDb(): Promise<ItemSummary[]> {
  const stat = await fs.stat(DB).catch(() => null);
  if (!stat) return [];
  if (dbCache && dbCache.mtimeMs === stat.mtimeMs) return dbCache.items;
  let raw: LegacyItem[];
  try {
    raw = JSON.parse(await fs.readFile(DB, "utf8"));
  } catch {
    return dbCache?.items ?? [];
  }
  const parsed = raw.map(normalize);
  if (parsed.some((p) => p.content || p.views)) {
    // content 不为 null 说明是旧格式记录
    // 一次性迁移:内容拆到 content/,浏览数拆到 views.json
    await Promise.all(parsed.filter((p) => p.content).map((p) => writeContent(p.meta.id, p.content!)));
    const counts = await readViews();
    for (const p of parsed) if (p.views) counts[p.meta.id] = Math.max(counts[p.meta.id] ?? 0, p.views);
    await writeJson(VIEWS, counts);
    viewsCache = null;
    const items = parsed.map((p) => p.meta);
    await writeDb(items);
    return items;
  }
  const items = parsed.map((p) => p.meta);
  dbCache = { mtimeMs: stat.mtimeMs, items };
  return items;
}

async function writeDb(items: ItemSummary[]) {
  const clean = items.map(({ views: _views, ...rest }) => rest);
  await writeJson(DB, clean);
  const stat = await fs.stat(DB);
  dbCache = { mtimeMs: stat.mtimeMs, items };
}

// ---------- 提示词和源码 ----------
const contentFile = (id: string) => path.join(CONTENT_DIR, `${id}.json`);

async function readContent(id: string): Promise<Content> {
  try {
    return JSON.parse(await fs.readFile(contentFile(id), "utf8"));
  } catch {
    return {};
  }
}

async function writeContent(id: string, c: Content) {
  if (!c.prompt && !c.source) await fs.rm(contentFile(id), { force: true });
  else await writeJson(contentFile(id), { prompt: c.prompt, source: c.source });
}

// ---------- 浏览计数:内存累加,最多每 5 秒落盘一次 ----------
let viewsCache: { mtimeMs: number; counts: Record<string, number> } | null = null;
const pending: Record<string, number> = {};
let flushTimer: ReturnType<typeof setTimeout> | null = null;

async function readViews(): Promise<Record<string, number>> {
  const stat = await fs.stat(VIEWS).catch(() => null);
  if (!stat) return {};
  if (viewsCache && viewsCache.mtimeMs === stat.mtimeMs) return viewsCache.counts;
  try {
    const counts = JSON.parse(await fs.readFile(VIEWS, "utf8")) as Record<string, number>;
    viewsCache = { mtimeMs: stat.mtimeMs, counts };
    return counts;
  } catch {
    return viewsCache?.counts ?? {};
  }
}

function flushViews() {
  flushTimer = null;
  return serial(async () => {
    const ids = Object.keys(pending);
    if (!ids.length) return;
    const counts = { ...(await readViews()) };
    for (const id of ids) {
      counts[id] = (counts[id] ?? 0) + pending[id];
      delete pending[id];
    }
    await writeJson(VIEWS, counts);
    viewsCache = null;
  });
}

/** 记一次浏览,返回当前计数(含尚未落盘的部分) */
export async function addView(id: string) {
  if (!(await readDb()).some((i) => i.id === id)) return null;
  pending[id] = (pending[id] ?? 0) + 1;
  flushTimer ??= setTimeout(flushViews, VIEWS_FLUSH_MS);
  return ((await readViews())[id] ?? 0) + pending[id];
}

async function withViews<T extends { id: string }>(items: T[]): Promise<(T & { views: number })[]> {
  const counts = await readViews();
  return items.map((i) => ({ ...i, views: (counts[i.id] ?? 0) + (pending[i.id] ?? 0) }));
}

// ---------- 写操作串行化 ----------
// 所有写操作串行执行,避免并发上传互相覆盖 db.json
let queue: Promise<unknown> = Promise.resolve();
function serial<T>(fn: () => Promise<T>): Promise<T> {
  const run = queue.then(fn);
  queue = run.catch(() => {});
  return run;
}

function mutate<T>(fn: (items: ItemSummary[]) => T | Promise<T>): Promise<T> {
  return serial(async () => {
    const items = [...(await readDb())];
    const result = await fn(items);
    await writeDb(items);
    return result;
  });
}

// ---------- 对外接口 ----------

/** 列表用的摘要;默认只返回已发布的模板,后台传 includeDrafts 拿全部 */
export async function listItems({ scope, includeDrafts = false }: { scope?: Scope; includeDrafts?: boolean } = {}) {
  return withViews(
    (await readDb()).filter((i) => (!scope || i.scope === scope) && (includeDrafts || i.status === "published")),
  );
}

/** 完整模板(含提示词和源码) */
export async function getItem(id: string): Promise<VaultItem | null> {
  const meta = (await readDb()).find((i) => i.id === id);
  if (!meta) return null;
  const { hasPrompt: _p, hasSource: _s, excerpt: _e, ...rest } = meta;
  const [withCount] = await withViews([rest]);
  return { ...withCount, ...(await readContent(id)) };
}

/** 标题、标签、分类里搜关键词,只搜已发布的 */
export async function searchItems(query: string, limit = 8) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  // 空查询:最新的几个
  const hits = (await readDb()).filter((i) => {
    if (i.status !== "published") return false;
    const hay = [i.title, i.titleZh, i.description, i.descriptionZh, i.category, ...i.tags, ...(i.tagsZh ?? [])].join(" ").toLowerCase();
    return words.every((w) => hay.includes(w));
  });
  return hits.slice(0, limit).map(({ id, title, titleZh, category, scope, kind, tags, tagsZh }) => ({ id, title, titleZh, category, scope, kind, tags, tagsZh }));
}

export function addItem(item: VaultItem) {
  return serial(async () => {
    const { prompt, source, views: _v, ...rest } = item;
    await writeContent(item.id, { prompt, source });
    const items = [...(await readDb())];
    items.unshift(summarize(rest, { prompt, source }));
    await writeDb(items);
  });
}

/** 改一个模板;patch 拿到的是含提示词和源码的完整对象 */
export function updateItem(id: string, patch: (item: VaultItem) => void): Promise<VaultItem | null> {
  return serial(async () => {
    const items = [...(await readDb())];
    const index = items.findIndex((i) => i.id === id);
    if (index < 0) return null;
    const { hasPrompt: _p, hasSource: _s, excerpt: _e, ...rest } = items[index];
    const before = await readContent(id);
    const full: VaultItem = { ...rest, views: 0, ...before };
    patch(full);
    const { prompt, source, views: _v, ...meta } = full;
    if (prompt !== before.prompt || JSON.stringify(source) !== JSON.stringify(before.source)) {
      await writeContent(id, { prompt, source });
    }
    items[index] = summarize(meta, { prompt, source });
    await writeDb(items);
    const [withCount] = await withViews([full]);
    return withCount;
  });
}

export async function deleteItem(id: string) {
  return (await deleteItems([id])) > 0;
}

/** 批量删除,返回实际删除的数量 */
export async function deleteItems(ids: string[]) {
  const wanted = new Set(ids);
  const removed = await mutate((items) => {
    const gone = items.filter((i) => wanted.has(i.id)).map((i) => i.id);
    for (let i = items.length - 1; i >= 0; i--) if (wanted.has(items[i].id)) items.splice(i, 1);
    return gone;
  });
  await Promise.all(
    removed.flatMap((id) => [fs.rm(itemDir(id), { recursive: true, force: true }), fs.rm(contentFile(id), { force: true })]),
  );
  return removed.length;
}

/** 批量改元数据(状态、精选),返回实际修改的数量 */
export function updateItems(ids: string[], patch: (item: ItemSummary) => void) {
  const wanted = new Set(ids);
  return mutate((items) => {
    const hit = items.filter((i) => wanted.has(i.id));
    hit.forEach(patch);
    return hit.length;
  });
}

/** 以流的方式读条目内文件(大视频不整个读进内存);start/end 用于 Range 请求 */
export function streamItemFile(file: string, range?: { start: number; end: number }) {
  return Readable.toWeb(createReadStream(file, range)) as ReadableStream<Uint8Array>;
}

/** 存储目录占用的字节数 */
export async function storageUsage() {
  async function walk(dir: string): Promise<number> {
    const entries = await fs.readdir(dir, { withFileTypes: true }).catch(() => []);
    let total = 0;
    for (const e of entries) {
      const p = path.join(dir, e.name);
      total += e.isDirectory() ? await walk(p) : (await fs.stat(p)).size;
    }
    return total;
  }
  return walk(ROOT);
}

export function itemDir(id: string) {
  return path.join(ITEMS_DIR, id);
}

/** 把相对路径解析到条目目录内;越界(../ 等)返回 null */
export function resolveInItem(id: string, rel: string) {
  if (!/^[a-zA-Z0-9_-]+$/.test(id)) return null;
  const base = itemDir(id);
  const target = path.resolve(base, rel);
  return target.startsWith(base + path.sep) ? target : null;
}

export async function writeItemFile(id: string, rel: string, data: Uint8Array) {
  const target = resolveInItem(id, rel);
  if (!target) throw new StoreError("illegalPath", rel);
  await fs.mkdir(path.dirname(target), { recursive: true });
  await fs.writeFile(target, data);
}

async function removeItemFile(id: string, rel: string) {
  const target = resolveInItem(id, rel);
  if (target) await fs.rm(target, { recursive: true, force: true });
}

/** 单独上传的封面(cover.<ext> 是旧命名,cover-<时间>.<ext> 是新命名) */
export function isOwnCover(rel?: string): rel is string {
  return Boolean(rel && /^cover[.-]/.test(rel));
}

export interface Uploads {
  /** 预览文件:html / zip / 图片 / 视频 */
  file?: File | null;
  /** 粘贴的 HTML 代码,优先于 file */
  htmlCode?: string;
  cover?: File | null;
  /** 去掉单独上传的封面 */
  clearCover?: boolean;
  /** 可下载的 3D 模型 */
  model?: File | null;
  /** 去掉 3D 模型 */
  clearModel?: boolean;
}

/** 清掉旧的预览文件(替换预览时用);媒体本身兼任封面时一起清掉 */
async function clearPreview(item: VaultItem) {
  await Promise.all(["index.html", "site", "source.zip"].map((rel) => removeItemFile(item.id, rel)));
  if (item.kind === "media" && item.file) {
    await removeItemFile(item.id, item.file);
    if (item.cover === item.file) item.cover = item.coverType = undefined;
  }
  item.kind = "snippet";
  item.entry = item.file = undefined;
}

/**
 * 把上传内容写进条目目录并更新 item 的 kind/entry/file/cover 字段。
 * 新建和替换共用;出错时抛异常,由调用方决定是否清理目录。
 */
export async function saveUploads(item: VaultItem, { file, htmlCode, cover, clearCover, model, clearModel }: Uploads) {
  if (htmlCode || file) {
    await clearPreview(item);
    if (htmlCode) {
      item.kind = "html";
      item.entry = item.file = "index.html";
      await writeItemFile(item.id, item.entry, new TextEncoder().encode(htmlCode));
    } else if (file) {
      const ext = extOf(file.name);
      const data = new Uint8Array(await file.arrayBuffer());
      const media = mediaTypeOf(file.name);
      if (ext === "html" || ext === "htm") {
        item.kind = "html";
        item.entry = item.file = "index.html";
        await writeItemFile(item.id, item.entry, data);
      } else if (ext === "zip") {
        item.kind = "site";
        item.file = "source.zip";
        await writeItemFile(item.id, item.file, data);
        item.entry = await extractZip(item.id, data, "site");
      } else if (media) {
        item.kind = "media";
        item.file = `media.${ext}`;
        await writeItemFile(item.id, item.file, data);
        // 没有单独封面时,媒体本身就是封面
        if (!isOwnCover(item.cover)) {
          item.cover = item.file;
          item.coverType = media;
        }
      } else {
        throw new StoreError("unsupportedType", ext);
      }
    }
  }

  const ownCover = isOwnCover(item.cover) ? item.cover : undefined;
  if (cover) {
    const media = mediaTypeOf(cover.name);
    if (!media) throw new StoreError("coverType");
    if (ownCover) await removeItemFile(item.id, ownCover);
    // 每次换封面都用新文件名,浏览器可以长期缓存封面而不会看到旧图
    item.cover = `cover-${Date.now().toString(36)}.${extOf(cover.name)}`;
    item.coverType = media;
    await writeItemFile(item.id, item.cover, new Uint8Array(await cover.arrayBuffer()));
  } else if (clearCover && ownCover) {
    await removeItemFile(item.id, ownCover);
    // 媒体类模板退回用媒体本身当封面
    const media = item.kind === "media" && item.file ? mediaTypeOf(item.file) : null;
    item.cover = media ? item.file : undefined;
    item.coverType = media ?? undefined;
  }

  // 3D 模型单独存成 model-<时间>.<ext>,不受替换预览影响;zip 原样保存,不解压
  if (model) {
    const ext = extOf(model.name);
    if (!MODEL_EXTS.includes(ext)) throw new StoreError("modelType", MODEL_EXTS.join(" / "));
    if (item.model) await removeItemFile(item.id, item.model);
    item.model = `model-${Date.now().toString(36)}.${ext}`;
    item.modelName = model.name;
    await writeItemFile(item.id, item.model, new Uint8Array(await model.arrayBuffer()));
  } else if (clearModel && item.model) {
    await removeItemFile(item.id, item.model);
    item.model = item.modelName = undefined;
  }
}

/** 解压 zip 到条目的 prefix 目录,返回入口 HTML 的相对路径 */
export async function extractZip(id: string, zip: Uint8Array, prefix: string) {
  let total = 0;
  const files = unzipSync(zip, {
    filter: (f) => {
      if (f.name.endsWith("/") || f.name.startsWith("__MACOSX/")) return false;
      total += f.originalSize;
      if (total > MAX_UNZIPPED_BYTES) throw new StoreError("zipTooLarge");
      return true;
    },
  });

  const names = Object.keys(files);
  for (const name of names) {
    await writeItemFile(id, `${prefix}/${name}`, files[name]);
  }

  // 入口:层级最浅的 index.html,没有就取层级最浅的任意 .html
  const depth = (n: string) => n.split("/").length;
  const byDepth = (a: string, b: string) => depth(a) - depth(b);
  const htmls = names.filter((n) => /\.html?$/i.test(n)).sort(byDepth);
  const entry = htmls.find((n) => /(^|\/)index\.html?$/i.test(n)) ?? htmls[0];
  if (!entry) throw new StoreError("zipNoHtml");
  return `${prefix}/${entry}`;
}
