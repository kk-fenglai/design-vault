import {
  DeleteObjectsCommand,
  GetObjectCommand,
  HeadObjectCommand,
  ListObjectsV2Command,
  PutObjectCommand,
  S3Client,
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { isMissingObject } from "./storage-error.ts";

// 对象存储(S3 标准接口):现在指向 Cloudflare R2,以后换 AWS S3 只改 S3_* 环境变量
// 对象键:items/<id>/<相对路径>
const PUT_TTL = 15 * 60;
const GET_TTL = 60 * 60;

const g = globalThis as unknown as { __s3?: S3Client };

function client() {
  return (g.__s3 ??= new S3Client({
    region: process.env.S3_REGION || "auto",
    endpoint: process.env.S3_ENDPOINT || undefined,
    forcePathStyle: true,
    credentials: {
      accessKeyId: process.env.S3_ACCESS_KEY_ID ?? "",
      secretAccessKey: process.env.S3_SECRET_ACCESS_KEY ?? "",
    },
  }));
}

function bucket() {
  const value = process.env.S3_BUCKET;
  if (!value) throw new Error("缺少环境变量 S3_BUCKET");
  return value;
}

export const itemPrefix = (id: string) => `items/${id}/`;
export const itemKey = (id: string, rel: string) => `${itemPrefix(id)}${rel}`;

/** 对象不存在返回 null;其他错误(包括 403)照常抛出 */
export async function headObject(key: string) {
  try {
    const res = await client().send(new HeadObjectCommand({ Bucket: bucket(), Key: key }));
    return {
      size: res.ContentLength ?? 0,
      etag: res.ETag ?? "",
      lastModified: res.LastModified ?? new Date(0),
      contentType: res.ContentType,
    };
  } catch (err) {
    if (isMissingObject(err)) return null;
    throw err;
  }
}

export async function getObject(key: string, range?: { start: number; end: number }) {
  const res = await client().send(
    new GetObjectCommand({ Bucket: bucket(), Key: key, Range: range ? `bytes=${range.start}-${range.end}` : undefined }),
  );
  return res.Body!.transformToWebStream() as ReadableStream<Uint8Array>;
}

/** 读对象的 [start, end) 这一段 */
export async function readRange(key: string, start: number, end: number) {
  return new Uint8Array(await new Response(await getObject(key, { start, end: end - 1 })).arrayBuffer());
}

export async function putObject(key: string, body: Uint8Array | string, contentType: string) {
  await client().send(new PutObjectCommand({ Bucket: bucket(), Key: key, Body: body, ContentType: contentType }));
}

export async function listPrefix(prefix: string) {
  const out: { key: string; size: number }[] = [];
  let token: string | undefined;
  do {
    const res = await client().send(new ListObjectsV2Command({ Bucket: bucket(), Prefix: prefix, ContinuationToken: token }));
    for (const o of res.Contents ?? []) if (o.Key) out.push({ key: o.Key, size: o.Size ?? 0 });
    token = res.IsTruncated ? res.NextContinuationToken : undefined;
  } while (token);
  return out;
}

export async function deleteKeys(keys: string[]) {
  for (let i = 0; i < keys.length; i += 1000) {
    const batch = keys.slice(i, i + 1000);
    const res = await client().send(new DeleteObjectsCommand({ Bucket: bucket(), Delete: { Objects: batch.map((Key) => ({ Key })), Quiet: true } }));
    // 单个对象删失败时整个请求仍是 200,要看 Errors
    if (res.Errors?.length) throw new Error(`deleteObjects: ${res.Errors.length} failed (${res.Errors[0].Code})`);
  }
}

/** 删除前缀下所有对象,返回删掉的字节数 */
export async function deletePrefix(prefix: string) {
  const objects = await listPrefix(prefix);
  await deleteKeys(objects.map((o) => o.key));
  return objects.reduce((sum, o) => sum + o.size, 0);
}

/** 浏览器直传用的预签名 PUT 地址;content-type 必须和上传时的请求头一致 */
export function presignPut(key: string, contentType: string, size: number) {
  return getSignedUrl(
    client(),
    new PutObjectCommand({ Bucket: bucket(), Key: key, ContentType: contentType, ContentLength: size }),
    { expiresIn: PUT_TTL },
  );
}

/** 大文件的临时下载地址 */
export function presignGet(key: string, contentType?: string) {
  return getSignedUrl(client(), new GetObjectCommand({ Bucket: bucket(), Key: key, ResponseContentType: contentType }), {
    expiresIn: GET_TTL,
  });
}
