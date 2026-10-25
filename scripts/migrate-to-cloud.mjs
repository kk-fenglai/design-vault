// 把本地 storage/ 搬到 Postgres + 对象存储:
//   node --env-file=<env 文件> scripts/migrate-to-cloud.mjs [storageDir]
// 可重复执行:同 id 的条目覆盖、同名文件覆盖。需要先跑 scripts/db-init.mjs 建表。
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import postgres from "postgres";

const ROOT = path.resolve(process.argv[2] ?? "storage");
const readJson = async (file, fallback) => JSON.parse(await readFile(file, "utf8").catch(() => JSON.stringify(fallback)));

// 与 src/lib/mime.ts 保持一致
const MIME = {
  html: "text/html; charset=utf-8", htm: "text/html; charset=utf-8", css: "text/css; charset=utf-8",
  js: "text/javascript; charset=utf-8", mjs: "text/javascript; charset=utf-8", json: "application/json; charset=utf-8",
  txt: "text/plain; charset=utf-8", svg: "image/svg+xml", png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg",
  gif: "image/gif", webp: "image/webp", avif: "image/avif", ico: "image/x-icon", mp4: "video/mp4", webm: "video/webm",
  mov: "video/quicktime", woff: "font/woff", woff2: "font/woff2", ttf: "font/ttf", otf: "font/otf",
  wasm: "application/wasm", zip: "application/zip", glb: "model/gltf-binary", gltf: "model/gltf+json", obj: "model/obj",
};
const mimeOf = (name) => MIME[path.extname(name).slice(1).toLowerCase()] ?? "application/octet-stream";

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true }).catch(() => []);
  const out = [];
  for (const e of entries) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else out.push(p);
  }
  return out;
}

const sql = postgres(process.env.DATABASE_URL, { max: 1, onnotice: () => {} });
const s3 = new S3Client({
  region: process.env.S3_REGION || "auto",
  endpoint: process.env.S3_ENDPOINT || undefined,
  forcePathStyle: true,
  credentials: { accessKeyId: process.env.S3_ACCESS_KEY_ID, secretAccessKey: process.env.S3_SECRET_ACCESS_KEY },
});

const items = await readJson(path.join(ROOT, "db.json"), []);
const views = await readJson(path.join(ROOT, "views.json"), {});
let fileCount = 0;
let byteCount = 0;

for (const raw of items) {
  // 只支持当前格式(有 hasPrompt);旧格式需要先用旧版网站打开一次,让它自动迁移
  if (!("hasPrompt" in raw)) throw new Error(`条目 ${raw.id} 是旧格式,请先用旧版网站读一次 db.json 完成迁移`);
  const { hasPrompt: _p, hasSource: _s, excerpt: _e, views: _v, ...meta } = raw;
  const content = await readJson(path.join(ROOT, "content", `${raw.id}.json`), {});

  const dir = path.join(ROOT, "items", raw.id);
  let bytes = 0;
  for (const file of await walk(dir)) {
    const rel = path.relative(dir, file).split(path.sep).join("/");
    const body = await readFile(file);
    await s3.send(new PutObjectCommand({ Bucket: process.env.S3_BUCKET, Key: `items/${raw.id}/${rel}`, Body: body, ContentType: mimeOf(rel) }));
    bytes += body.length;
    fileCount++;
  }
  byteCount += bytes;

  await sql`insert into items (id, meta, prompt, source, views, bytes, created_at)
    values (${raw.id}, ${sql.json(meta)}, ${content.prompt ?? null}, ${content.source ? sql.json(content.source) : null},
      ${views[raw.id] ?? 0}, ${bytes}, ${raw.createdAt})
    on conflict (id) do update set meta = excluded.meta, prompt = excluded.prompt, source = excluded.source,
      views = greatest(items.views, excluded.views), bytes = excluded.bytes, created_at = excluded.created_at`;
  console.log(`${raw.id}  ${(bytes / 1024).toFixed(0)} KB  ${meta.title}`);
}

console.log(`完成:${items.length} 个条目,${fileCount} 个文件,${(byteCount / 1024 / 1024).toFixed(1)} MB`);
await sql.end();
