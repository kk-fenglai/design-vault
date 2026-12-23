/**
 * 这次请求是不是手机发来的,决定预览默认用哪个尺寸。在服务端判断,浏览器拿到的第一帧就是对的,不会先出桌面版再跳。
 * Chromium 直接给 sec-ch-ua-mobile;Safari 和 Firefox 没有,看 User-Agent。平板不算手机
 */
export function isPhone(headers: Pick<Headers, "get">) {
  const hint = headers.get("sec-ch-ua-mobile");
  if (hint) return hint === "?1";
  return /iPhone|iPod|Android.*Mobile/i.test(headers.get("user-agent") ?? "");
}
