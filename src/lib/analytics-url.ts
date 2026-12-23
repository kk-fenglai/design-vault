/** 去掉网址里的邀请码参数 ref(不分大小写,有几个去几个),其余部分一个字符都不动 */
export function withoutInvite(url: string) {
  const [, base, query, hash] = /^([^?#]*)(?:\?([^#]*))?(#.*)?$/s.exec(url)!;
  if (query === undefined) return url;
  const kept = query.split("&").filter((pair) => [...new URLSearchParams(pair).keys()][0]?.toLowerCase() !== "ref");
  return base + (kept.length ? `?${kept.join("&")}` : "") + (hash ?? "");
}
