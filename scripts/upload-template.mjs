// 把 template-inbox/<目录> 作为草稿写进数据库和对象存储,效果等同在 /admin/upload 选 HTML 文件(或 zip)+ 封面 + 存为草稿:
//   node scripts/upload-template.mjs template-inbox/<目录> --gate-report <report.json> [--publish]
//   node scripts/upload-template.mjs template-inbox/<目录> --dry-run
// --gate-report:同一次工作流里 gate.mjs verify 写出的报告(.claude/skills/site-to-template/references/gate.md)。
//   报告要是通过的、目录相同、文件指纹和现在磁盘上的一致,否则不写库。--dry-run 不写库,不需要它。
// --publish 直接建成已发布,并记下首次发布时间(以后在后台下架再发布不会再发通知);它绕过网站的发布接口,不会往 Discord 发新模板通知,但会给 iOS App 发推送(src/lib/push.ts,读同一个库的 push_tokens)
// 需要 DATABASE_URL 和 S3_*(和网站同一套变量)。生产库只在 GitHub Actions 里跑(.github/workflows/upload-template.yml)。
// id 由目录名算出,重复执行时发现已存在就跳过,不会建出两条。
import { createHash } from "node:crypto";
import { readFile, stat } from "node:fs/promises";
import path from "node:path";
import { hasBilingualText, parseScope, SCOPE_CATEGORIES, SCOPES, SOURCE_LANGS } from "../src/lib/types.ts";
import { extOf, IMAGE_EXTS, mimeOf } from "../src/lib/mime.ts";
import { setStatus } from "../src/lib/publish.ts";
import { checkZip, PlanError } from "../src/lib/upload-plan.ts";
import { pickEntry, SKIP_ZIP_ENTRY } from "../src/lib/zip-entry.ts";
import { diffFiles, fingerprint } from "../.claude/skills/site-to-template/scripts/gate/fingerprint.mjs";
import { skippedNote } from "../.claude/skills/site-to-template/scripts/gate/verdict.mjs";

const MAX_HTML_BYTES = 4 * 1024 * 1024;
const MAX_UPLOAD_BYTES = 100 * 1024 * 1024;
const MAX_UNZIPPED_BYTES = 300 * 1024 * 1024;
const COVER_NAMES = IMAGE_EXTS.map((ext) => `cover.${ext}`);

const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const publish = args.includes("--publish");
const dirArg = args.find((a, i) => !a.startsWith("--") && args[i - 1] !== "--gate-report");
if (!dirArg) throw new Error("用法:node scripts/upload-template.mjs template-inbox/<目录> [--dry-run]");

const inbox = path.resolve("template-inbox");
const dir = path.resolve(dirArg);
if (path.dirname(dir) !== inbox) throw new Error(`只能上传 template-inbox/ 下的一级目录:${dirArg}`);

const exists = (file) => stat(file).then((s) => s.isFile(), () => false);
const readText = async (name) => ((await exists(path.join(dir, name))) ? (await readFile(path.join(dir, name), "utf8")).replace(/\r\n/g, "\n").trim() : "");

const reportIndex = args.indexOf("--gate-report");
if (!dryRun) {
  if (reportIndex < 0 || !args[reportIndex + 1]) throw new Error("没有质量关卡报告:先在同一次工作流里跑 gate.mjs verify,再用 --gate-report 传进来");
  const report = JSON.parse(await readFile(args[reportIndex + 1], "utf8"));
  const fp = await fingerprint(dir);
  if (!report.pass) throw new Error(`质量关卡没通过,不上传:${(report.errors ?? []).join(";")}`);
  if (report.dir !== path.basename(dir)) throw new Error(`质量关卡报告是 ${report.dir} 的,不是 ${path.basename(dir)}`);
  if (report.digest !== fp.digest) throw new Error(`质量关卡检查之后文件变了:${diffFiles(report.files, fp.files).join("、")}`);
  console.log(`质量关卡通过:${report.track} 线${report.exception ? `,破例:${report.exception}` : ""}${skippedNote(report.selfTest)}`);
}

const meta = JSON.parse(await readFile(path.join(dir, "meta.json"), "utf8"));
const scope = meta.scope === undefined ? "site" : parseScope(meta.scope);
if (!scope) throw new Error(`meta.json:scope「${meta.scope}」不在 ${SCOPES.join(" / ")} 里`);
const categories = SCOPE_CATEGORIES[scope];
const text = {
  title: String(meta.title ?? "").trim(),
  titleZh: String(meta.titleZh ?? "").trim(),
  description: String(meta.description ?? "").trim(),
  descriptionZh: String(meta.descriptionZh ?? "").trim(),
  tags: (meta.tags ?? []).map(String).filter(Boolean),
  tagsZh: (meta.tagsZh ?? []).map(String).filter(Boolean),
};
if (!hasBilingualText(text)) throw new Error("meta.json:标题中英文都必填;简介、标签填了一种语言就要两种都填");
if (!categories.includes(meta.category)) throw new Error(`meta.json:category「${meta.category}」不在 ${scope} 的分类表里`);
const lang = SOURCE_LANGS.includes(meta.sourceLang) ? meta.sourceLang : "tsx";

const coverName = (await Promise.all(COVER_NAMES.map(async (n) => ((await exists(path.join(dir, n))) ? n : null)))).find(Boolean);
const cover = coverName ? await readFile(path.join(dir, coverName)) : null;
const prompt = await readText("prompt.md");
const code = await readText(`App.${lang}`);

const id = createHash("sha256").update(path.basename(dir)).digest("hex").slice(0, 12);
const stamp = Date.now().toString(36);
const coverRel = cover ? `cover-${stamp}.${extOf(coverName)}` : undefined;
const preview = (await exists(path.join(dir, "preview.zip"))) ? await zipPreview(await readFile(path.join(dir, "preview.zip"))) : await htmlPreview();
const objects = [...preview.objects, ...(cover ? [{ rel: coverRel, body: cover, contentType: mimeOf(coverRel) }] : [])];

// 和 lib/upload-plan.ts 的 planUploads 同一套命名:zip 存成 source-<t>.zip(详情页的「下载」),解压到 site-<t>/ 做预览
async function zipPreview(zip) {
  if (zip.length > MAX_UPLOAD_BYTES) throw new Error(`preview.zip 超过 100MB(${zip.length} 字节)`);
  await checkZip(zip.length, async (start, end) => zip.subarray(start, end)).catch((err) => {
    if (!(err instanceof PlanError)) throw err;
    throw new Error(err.key === "sensitiveFiles" ? `preview.zip 里有可能含密钥的文件,删掉再传:${err.param}` : "preview.zip 打不开,可能已损坏");
  });
  const { unzipSync } = await import("fflate");
  const site = [];
  let unzipped = 0;
  for (const [name, body] of Object.entries(unzipSync(new Uint8Array(zip)))) {
    if (SKIP_ZIP_ENTRY.test(name)) continue;
    if (!name || name.startsWith("/") || name.includes("\\") || name.split("/").some((p) => p === "" || p === "." || p === "..")) throw new Error(`preview.zip 里有非法路径:${name}`);
    unzipped += body.length;
    site.push({ rel: `site-${stamp}/${name}`, body: Buffer.from(body), contentType: mimeOf(name) });
  }
  if (unzipped > MAX_UNZIPPED_BYTES) throw new Error("preview.zip 解压后超过 300MB");
  const entry = pickEntry(site.map((o) => o.rel.slice(`site-${stamp}/`.length)));
  if (!entry) throw new Error("preview.zip 里没有 HTML");
  const file = `source-${stamp}.zip`;
  return { kind: "site", entry: `site-${stamp}/${entry}`, file, objects: [{ rel: file, body: zip, contentType: mimeOf(file) }, ...site] };
}

async function htmlPreview() {
  const html = await readFile(path.join(dir, "preview.html"));
  if (html.length > MAX_HTML_BYTES) throw new Error(`preview.html 超过 4MB(${html.length} 字节)`);
  const entry = `index-${stamp}.html`;
  return { kind: "html", entry, file: entry, objects: [{ rel: entry, body: html, contentType: mimeOf(entry) }] };
}
const now = new Date();
const row = {
  id,
  title: text.title,
  description: text.description,
  titleZh: text.titleZh,
  descriptionZh: text.descriptionZh || undefined,
  tagsZh: text.tagsZh.length ? text.tagsZh : undefined,
  scope,
  category: meta.category,
  tags: text.tags,
  kind: preview.kind,
  entry: preview.entry,
  file: preview.file,
  cover: coverRel,
  coverType: cover ? "image" : undefined,
  status: "draft",
  featured: false,
  createdAt: now.toISOString(),
};
if (publish) setStatus(row, "published", now);
const bytes = objects.reduce((sum, o) => sum + o.body.length, 0);

console.log(`id ${id}  ${row.title} / ${row.titleZh}  ${scope} · ${row.category}  ${row.status}${row.publishedAt ? `,首次发布 ${row.publishedAt}` : ""}`);
for (const o of objects) console.log(`  items/${id}/${o.rel}  ${o.contentType}  ${o.body.length} B`);
console.log(`  prompt ${prompt.length} 字符,源码 App.${lang} ${code.length} 字符`);
if (!prompt || !code) throw new Error("缺少 prompt.md 或源码文件");
console.log(publish ? "  发布后给 iOS App 推送新模板通知;不发 Discord 通知" : "  草稿:不推送,不发 Discord 通知");
if (dryRun) process.exit(0);

const { default: postgres } = await import("postgres");
const { DeleteObjectsCommand, PutObjectCommand, S3Client } = await import("@aws-sdk/client-s3");
for (const name of ["DATABASE_URL", "S3_BUCKET", "S3_ACCESS_KEY_ID", "S3_SECRET_ACCESS_KEY"]) {
  if (!process.env[name]) throw new Error(`缺少环境变量 ${name}`);
}
const sql = postgres(process.env.DATABASE_URL, { max: 1, prepare: false, onnotice: () => {} });
const s3 = new S3Client({
  region: process.env.S3_REGION || "auto",
  endpoint: process.env.S3_ENDPOINT || undefined,
  forcePathStyle: true,
  credentials: { accessKeyId: process.env.S3_ACCESS_KEY_ID, secretAccessKey: process.env.S3_SECRET_ACCESS_KEY },
});
const Bucket = process.env.S3_BUCKET;
const key = (rel) => `items/${id}/${rel}`;

try {
  const [existing] = await sql`select meta->>'status' as status from items where id = ${id}`;
  if (existing) {
    console.log(`已存在(${existing.status}),跳过`);
  } else {
    await Promise.all(objects.map((o) => s3.send(new PutObjectCommand({ Bucket, Key: key(o.rel), Body: o.body, ContentType: o.contentType }))));
    try {
      await sql`insert into items (id, meta, prompt, source, views, bytes, created_at)
        values (${id}, ${sql.json(row)}, ${prompt}, ${sql.json({ code, lang })}, 0, ${bytes}, ${row.createdAt})`;
    } catch (err) {
      await s3.send(new DeleteObjectsCommand({ Bucket, Delete: { Objects: objects.map((o) => ({ Key: key(o.rel) })), Quiet: true } }));
      throw err;
    }
    console.log(`${publish ? "已发布" : "已建草稿"} ${id}:/admin/templates/${id}`);
    if (publish) {
      const { notifyPublished } = await import("../src/lib/push.ts");
      await notifyPublished([row], sql);
      const { notifyFromScript } = await import("../src/lib/indexnow.ts");
      await notifyFromScript([id]);
    }
  }
} finally {
  await sql.end();
}
