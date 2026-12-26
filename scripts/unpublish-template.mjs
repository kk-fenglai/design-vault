// 把一个已发布的模板改回草稿:走 src/lib/publish.ts 的 setStatus(),只改这一行的 meta.status,
// 旧模板没有 publishedAt 的顺便补上(不补的话重新发布会再发一次「新模板」通知)。不删除、不碰文件,也不能反过来发布(重新发布在后台操作)。
// 正式库用 GitHub Actions 的「Unpublish template」手动运行;开发库:
//   TEMPLATE_ID=<编号> node --env-file=.env.local scripts/unpublish-template.mjs
import { isDeepStrictEqual } from "node:util";
import { notifyFromScript } from "../src/lib/indexnow.ts";
import { setStatus } from "../src/lib/publish.ts";
import { escapeForLog } from "./scan-bucket-names.mjs";

/** 网站和 upload-template.mjs 生成的编号都是 12 位小写十六进制 */
const ID_RE = /^[0-9a-f]{12}$/;

/** message 会进日志,只能写固定的说明,不能带数据库里的值或报错原文 */
class UnpublishError extends Error {}

/** 标题由上传者填写:换行和控制字符换成空格,GitHub 会当成命令的写法转义掉 */
const titleForLog = (title) => escapeForLog(String(title ?? "").replace(/[\p{C}\p{Zl}\p{Zp}]+/gu, " ").trim());

/** 数据库报错的 message 可能带主机名或字段内容,只取错误代码 */
function describeError(err) {
  if (err instanceof UnpublishError) return err.message;
  const code = typeof err?.code === "string" && /^[A-Z0-9_]{1,40}$/.test(err.code) ? err.code : "未知错误";
  return `数据库出错(${code})。不确定有没有改成,可以再运行一次查看`;
}

/** 返回是不是真的下架了;已经是草稿时为 false */
async function unpublish(sql, id, log) {
  let wasPublic = false;
  await sql.begin(async (tx) => {
    const [row] = await tx`select meta from items where id = ${id} for update`;
    if (!row) throw new UnpublishError("找不到这个编号的模板,什么都没改");
    const { status, title } = row.meta;
    log(`模板 ${id}  ${titleForLog(title)}`);
    if (status === "draft") return log("改前 draft:已经是草稿,不用改");
    if (status !== "published") {
      throw new UnpublishError("这一行没有可识别的 status,不算已发布,没有改。它不在公开列表里,文件也打不开,但知道地址的人仍能打开详情页;请在后台把它存为草稿");
    }
    log("改前 published");
    wasPublic = true;
    const next = { ...row.meta };
    setStatus(next, "draft");
    const changes = { status: next.status, ...(next.publishedAt && { publishedAt: next.publishedAt }) };
    const updated = await tx`update items set meta = meta || ${tx.json(changes)}
      where id = ${id} and meta->>'status' = 'published' returning meta`;
    if (updated.length !== 1) throw new UnpublishError(`应该改 1 行,实际 ${updated.length} 行,已撤销`);
    if (!isDeepStrictEqual(updated[0].meta, { ...row.meta, ...changes })) throw new UnpublishError("status 和 publishedAt 以外的字段也变了,已撤销");
  });
  const [after] = await sql`select meta->>'status' as status from items where id = ${id}`;
  if (after?.status !== "draft") throw new UnpublishError("改完重新读取,状态不是 draft");
  log("改后 draft(已重新读取确认)");
  return wasPublic;
}

/** @param connect (env) => Promise<postgres.Sql>;返回退出码 */
export async function run({ env, connect, log, notify = notifyFromScript }) {
  let sql;
  try {
    const id = env.TEMPLATE_ID ?? "";
    if (!ID_RE.test(id)) throw new UnpublishError("编号格式不对,应该是 12 位小写字母 a-f 和数字,前后不能有空格。没有连接数据库");
    if (!env.DATABASE_URL) throw new UnpublishError("缺少环境变量 DATABASE_URL");
    sql = await connect(env);
    if (await unpublish(sql, id, log)) await notify([id]);
    return 0;
  } catch (err) {
    log(`${env.GITHUB_ACTIONS ? "::error::" : ""}没有完成。原因:${describeError(err)}`);
    return 1;
  } finally {
    await sql?.end({ timeout: 5 }).catch(() => {});
  }
}

async function connectPostgres(env) {
  const { default: postgres } = await import("postgres");
  return postgres(env.DATABASE_URL, { max: 1, prepare: false, connect_timeout: 10, onnotice: () => {} });
}

// 旧版 Node 没有 import.meta.main(undefined),用 !== false 保证照样执行,不会什么都没做就以 0 退出
if (import.meta.main !== false) {
  process.exitCode = await run({ env: process.env, connect: connectPostgres, log: console.log });
}
