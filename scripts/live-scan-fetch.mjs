// 只读:把已发布模板的预览文件从桶里下载到 <目录>/previews/<编号>/,给「Scan live templates」工作流的下一步打开。
// 不打开页面,不下载源码包、3D 模型、封面和提示词。草稿的编号不写进日志和文件。
// 开发桶试跑:GITHUB_EVENT_PATH=<{"inputs":{"ids":"","limit":"5"}} 的文件> node --env-file=.env.local scripts/live-scan-fetch.mjs <目录>
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { zipSync } from "fflate";
import { runPool } from "../src/lib/upload-pool.ts";
import { pickEntry, SKIP_ZIP_ENTRY } from "../src/lib/zip-entry.ts";

const REQUIRED_ENV = ["DATABASE_URL", "S3_ENDPOINT", "S3_BUCKET", "S3_ACCESS_KEY_ID", "S3_SECRET_ACCESS_KEY"];
const MB = 1024 * 1024;
/** 整站包里混进来的源码和说明,页面用不到 */
const NOT_PREVIEW = /\.(tsx?|jsx|vue|md|zip|map)$/i;

/** message 会进日志,只能写固定的说明 */
class FetchError extends Error {}

/** 报错的 message 可能带主机名、桶名,只取错误类型和状态码 */
export function reason(err) {
  if (err instanceof FetchError) return err.message;
  const type = [err?.code, err?.name].find((v) => typeof v === "string" && /^[A-Za-z0-9_]{1,40}$/.test(v)) ?? "UnknownError";
  const status = err?.$metadata?.httpStatusCode;
  return Number.isInteger(status) ? `${type}(HTTP ${status})` : type;
}

/** 编号是 12 位十六进制。网页的单行输入框会去掉换行,多行贴进来会连成一串,所以按 12 位切开 */
export function parseIds(text) {
  const words = text.toLowerCase().split(/[^0-9a-z]+/).filter(Boolean);
  const bad = words.findIndex((word) => !/^([0-9a-f]{12})+$/.test(word));
  if (bad >= 0) throw new FetchError(`贴进来的第 ${bad + 1} 段不是模板编号(12 位数字和小写字母 a-f)。没有连接数据库`);
  return [...new Set(words.flatMap((word) => word.match(/.{12}/g)))];
}

/** published 是 [{ id, entry }];返回这次查哪些、哪些留到下次,以及第几个编号没有对应的已发布模板 */
export function choose(published, ids, limit) {
  const byId = new Map(published.map((item) => [item.id, item]));
  const wanted = ids.length ? ids.flatMap((id) => byId.get(id) ?? []) : published;
  const count = limit === "all" ? wanted.length : Number(limit);
  if (!Number.isInteger(count)) throw new FetchError("limit 只能是 5 或 all");
  return {
    now: wanted.slice(0, count),
    rest: wanted.slice(count).map((item) => item.id),
    unknown: ids.flatMap((id, i) => (byId.has(id) ? [] : i + 1)),
  };
}

/** @param store { list(prefix) => [{ key, size }], get(key) => Uint8Array };返回 { name, body } */
export async function download({ id, entry }, store, maxBytes) {
  const base = `items/${id}/`;
  const slash = entry.indexOf("/");
  if (slash < 0) return { name: "preview.html", body: await store.get(base + entry) };

  const prefix = base + entry.slice(0, slash + 1);
  const page = entry.slice(slash + 1);
  const objects = (await store.list(prefix)).filter(({ key }) => !SKIP_ZIP_ENTRY.test(key.slice(prefix.length)) && !NOT_PREVIEW.test(key));
  if (objects.reduce((sum, o) => sum + o.size, 0) > maxBytes) throw new FetchError("文件太大");
  // 入口放第一个:打开时按同样的规则重新选入口,同一层有几个网页时先到先得
  const files = { [page]: new Uint8Array() };
  await runPool(objects, 8, async ({ key }) => {
    files[key.slice(prefix.length)] = await store.get(key);
  });
  if (!files[page].length || pickEntry(Object.keys(files)) !== page) throw new FetchError("找不到入口网页");
  return { name: "preview.zip", body: zipSync(files, { level: 0 }) };
}

/** @param connect (env) => { listPublished() => [{ id, entry }], store, end() };返回退出码 */
export async function run({ env, dir, connect, log, maxTotal = 400 * MB }) {
  const error = (text) => log(env.GITHUB_ACTIONS ? `::error::${text}` : text);
  let source;
  try {
    const missing = REQUIRED_ENV.filter((name) => !env[name]);
    if (missing.length) throw new FetchError(`缺少环境变量 ${missing.join("、")}`);
    const { inputs } = JSON.parse(await readFile(env.GITHUB_EVENT_PATH, "utf8"));
    const ids = parseIds(inputs.ids ?? "");
    source = await connect(env);
    const { now, rest, unknown } = choose(await source.listPublished(), ids, inputs.limit);
    if (unknown.length) log(`贴进来的第 ${unknown.join("、")} 个编号没有对应的已发布模板,不查`);

    const manifest = { templates: [], noPage: [], failed: [], rest };
    let total = 0;
    for (const item of now) {
      if (!item.entry) {
        manifest.noPage.push(item.id);
        continue;
      }
      // 仓库的 artifact 空间有限,超出的留到下次
      if (total >= maxTotal) {
        manifest.rest.unshift(item.id);
        continue;
      }
      try {
        const { name, body } = await download(item, source.store, maxTotal);
        await mkdir(path.join(dir, "previews", item.id), { recursive: true });
        await writeFile(path.join(dir, "previews", item.id, name), body);
        total += body.length;
        manifest.templates.push(item.id);
      } catch (err) {
        manifest.failed.push(item.id);
        log(`模板 ${item.id} 没有下载成功:${reason(err)}`);
      }
    }
    if (!manifest.templates.length) throw new FetchError("没有下载到可以打开的模板");
    await writeFile(path.join(dir, "manifest.json"), JSON.stringify(manifest));
    log(`下载了 ${manifest.templates.length} 个模板的预览,共 ${Math.ceil(total / MB)} MB;没有网页的 ${manifest.noPage.length} 个,下载失败 ${manifest.failed.length} 个,留到下次 ${rest.length} 个`);
    return 0;
  } catch (err) {
    error(`没有完成。原因:${reason(err)}`);
    return 1;
  } finally {
    await source?.end().catch(() => {});
  }
}

/** 密钥本身可能有写权限,所以在这里限制:桶只发 GET 请求,数据库只开只读事务 */
export async function connectReadOnly(env) {
  const { S3Client, ListObjectsV2Command, GetObjectCommand } = await import("@aws-sdk/client-s3");
  const { default: postgres } = await import("postgres");
  const s3 = new S3Client({
    region: env.S3_REGION || "auto",
    endpoint: env.S3_ENDPOINT,
    forcePathStyle: true,
    credentials: { accessKeyId: env.S3_ACCESS_KEY_ID, secretAccessKey: env.S3_SECRET_ACCESS_KEY },
  });
  s3.middlewareStack.add(
    (next) => (args) => {
      if (args.request.method !== "GET") throw new FetchError("只允许读取");
      return next(args);
    },
    { step: "finalizeRequest", name: "readOnly" },
  );
  const sql = postgres(env.DATABASE_URL, { max: 1, prepare: false, connect_timeout: 10, onnotice: () => {} });
  const Bucket = env.S3_BUCKET;
  return {
    s3,
    sql,
    listPublished: () =>
      sql.begin("read only", (tx) => tx`select id, meta->>'entry' as entry from items where meta->>'status' = 'published' order by created_at desc, id`),
    store: {
      async list(prefix) {
        const found = [];
        let token;
        do {
          const page = await s3.send(new ListObjectsV2Command({ Bucket, Prefix: prefix, ContinuationToken: token }));
          for (const o of page.Contents ?? []) found.push({ key: o.Key, size: o.Size ?? 0 });
          token = page.IsTruncated ? page.NextContinuationToken : undefined;
        } while (token);
        return found;
      },
      async get(key) {
        return (await s3.send(new GetObjectCommand({ Bucket, Key: key }))).Body.transformToByteArray();
      },
    },
    end: () => sql.end({ timeout: 5 }),
  };
}

if (import.meta.main !== false) {
  process.exitCode = await run({ env: process.env, dir: process.argv[2], connect: connectReadOnly, log: console.log });
}
