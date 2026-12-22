export type FetchedText = { status: "ok"; text: string } | { status: "missing" } | { status: "failed" };

/** 取文本文件;出错的响应正文不会当成内容返回 */
export async function fetchText(url: string): Promise<FetchedText> {
  try {
    const res = await fetch(url);
    if (res.ok) return { status: "ok", text: await res.text() };
    return { status: res.status === 404 ? "missing" : "failed" };
  } catch {
    return { status: "failed" };
  }
}
