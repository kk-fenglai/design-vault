type S3Error = { name?: string; $metadata?: { httpStatusCode?: number } };

/** 对象真的不存在。403 是密钥或权限出错,不算不存在 */
export function isMissingObject(err: unknown): boolean {
  return (err as S3Error | null)?.$metadata?.httpStatusCode === 404;
}

/** /files 读存储失败时的响应:不存在才是 404;其他一律 503、不缓存、记日志 */
export function storageFailure(err: unknown, key: string): Response {
  if (isMissingObject(err)) return new Response("Not found", { status: 404 });
  // S3 的错误对象可能带签名串和 Access Key ID,只记名称和状态码
  const { name, $metadata } = (err ?? {}) as S3Error;
  console.error("storage read failed", key, name ?? "unknown", $metadata?.httpStatusCode ?? "no status");
  return new Response("Temporarily unavailable", { status: 503, headers: { "cache-control": "no-store", "retry-after": "5" } });
}
