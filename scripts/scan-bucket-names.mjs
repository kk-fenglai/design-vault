// 只读检查:列出存储桶 items/ 下的全部对象名,找误传的密钥文件。只列名字,不打开、不改动任何文件。
// 正式桶用 GitHub Actions 的「Scan bucket names」手动运行;开发桶:
//   node --env-file=.env.local scripts/scan-bucket-names.mjs

// 1 与 Node 自身崩溃的退出码相同:脚本意外崩溃也算「没查完」,不会被当成「查到可疑文件」
export const EXIT = { clean: 0, incomplete: 1, suspicious: 2 };

const INCOMPLETE = "检查没有完成,不能当作没有发现";
const REQUIRED_ENV = ["S3_ENDPOINT", "S3_BUCKET", "S3_ACCESS_KEY_ID", "S3_SECRET_ACCESS_KEY"];

const SECRET_DIRS = /^\.(git|ssh|aws|vercel)$/i;
const ENV_TEMPLATE = /^\.env\.(example|sample|template)$/i;
const SECRET_FILES = [
  /^\.env/i,
  /\.(pem|key|p12|pfx)$/i,
  /^\.(npmrc|netrc|git-credentials)$/i,
  /^id_(rsa|dsa|ecdsa|ed25519)/i,
  /credential|secret|token/i,
];

/** @returns {"suspicious" | "template" | "ok"} */
export function classify(path) {
  const dirs = path.split(/[\\/]/);
  const file = dirs.pop();
  if (dirs.some((dir) => SECRET_DIRS.test(dir))) return "suspicious";
  if (ENV_TEMPLATE.test(file)) return "template";
  return SECRET_FILES.some((rule) => rule.test(file)) ? "suspicious" : "ok";
}

/** 对象名由上传者决定:转义控制字符,并拆开 GitHub 会当成命令的 `::` 和 `##[` */
export function escapeForLog(text) {
  const code = (char) => `\\u{${char.codePointAt(0).toString(16)}}`;
  return text
    .replace(/[\p{C}\p{Zl}\p{Zp}\\]/gu, code)
    .replace(/:(?=:)/g, code)
    .replace(/#(?=#\[)/g, code);
}

/** message 会进日志,只能写固定的说明,不能带桶名、地址或 SDK 的原文 */
class ScanError extends Error {}

/** SDK 报错的 message 可能带桶名或地址,只取错误类型和状态码 */
export function describeError(err) {
  if (err instanceof ScanError) return err.message;
  const type = [err?.code, err?.name].find((v) => typeof v === "string" && /^[A-Za-z_]{1,40}$/.test(v)) ?? "UnknownError";
  const status = err?.$metadata?.httpStatusCode;
  if (status === 401 || status === 403) return `${type}(HTTP ${status}):密钥无效,或没有列文件名的权限`;
  if (status === 404) return `${type}(HTTP 404):找不到存储桶`;
  return Number.isInteger(status) ? `${type}(HTTP ${status}):存储服务返回错误` : `${type}:列文件名时出错`;
}

/** @param listPage (token?: string) => Promise<ListObjectsV2 的响应> */
export async function scan(listPage) {
  const ids = new Set();
  const seenTokens = new Set();
  const found = { suspicious: [], template: [], ok: [] };
  let files = 0;
  let token;
  do {
    const page = await listPage(token);
    for (const { Key } of page.Contents ?? []) {
      const [, id, ...rest] = Key.split("/");
      const path = rest.join("/") || id;
      files++;
      ids.add(id);
      found[classify(path)].push({ id, path });
    }
    token = page.NextContinuationToken;
    if (!token && page.IsTruncated !== false) throw new ScanError("结果被截断,却没有下一页标记");
    if (token && seenTokens.has(token)) throw new ScanError("下一页标记重复,无法继续翻页");
    seenTokens.add(token);
  } while (token);
  if (files === 0) throw new ScanError("列出 0 个文件,可能连错了存储桶");
  return { files, templates: ids.size, suspicious: found.suspicious, envTemplates: found.template };
}

/** @param createListPage (env) => Promise<listPage>;返回退出码 */
export async function run({ env, createListPage, log }) {
  const headline = (text) => log(env.GITHUB_ACTIONS ? `::error::${text}` : text);
  const list = (items) => items.forEach(({ id, path }) => log(`  模板 ${escapeForLog(id)}  文件 ${escapeForLog(path)}`));
  try {
    const missing = REQUIRED_ENV.filter((name) => !env[name]);
    if (missing.length) throw new ScanError(`缺少环境变量 ${missing.join("、")}`);

    const result = await scan(await createListPage(env));
    log(`查了 ${result.templates} 个模板、${result.files} 个文件(含草稿)`);
    if (result.envTemplates.length) {
      log(`环境变量模板 ${result.envTemplates.length} 个,按约定只写变量名,不算可疑:`);
      list(result.envTemplates);
    }
    if (result.suspicious.length) {
      headline(`查到 ${result.suspicious.length} 个可疑文件名。先不要删除,由人逐个确认`);
      list(result.suspicious);
      return EXIT.suspicious;
    }
    log("检查完成,没有可疑文件名");
    return EXIT.clean;
  } catch (err) {
    headline(`${INCOMPLETE}。原因:${describeError(err)}`);
    return EXIT.incomplete;
  }
}

async function createS3ListPage(env) {
  const { S3Client, ListObjectsV2Command } = await import("@aws-sdk/client-s3");
  const s3 = new S3Client({
    region: env.S3_REGION || "auto",
    endpoint: env.S3_ENDPOINT,
    forcePathStyle: true,
    credentials: { accessKeyId: env.S3_ACCESS_KEY_ID, secretAccessKey: env.S3_SECRET_ACCESS_KEY },
  });
  return (token) => s3.send(new ListObjectsV2Command({ Bucket: env.S3_BUCKET, Prefix: "items/", ContinuationToken: token }));
}

// 旧版 Node 没有 import.meta.main(undefined),用 !== false 保证照样执行,不会什么都没查就以 0 退出
if (import.meta.main !== false) {
  process.exitCode = await run({ env: process.env, createListPage: createS3ListPage, log: console.log });
}
