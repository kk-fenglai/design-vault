/** /login 地址参数的解析,纯函数,登录页和测试共用 */

export type LoginMode = "signin" | "signup" | "code";

/** 只允许站内跳转,防止 ?next= 被拿来跳到外站 */
export function safeNext(next: string | string[] | undefined) {
  // "//x" 和 "/\x" 浏览器都会当成外站地址;回到 /login 会循环跳转
  return typeof next === "string" && /^\/(?![/\\])/.test(next) && !next.startsWith("/login") ? next : "/account";
}

/** ?mode=signup(「免费注册解锁」按钮)或通过邀请链接来的,直接显示注册 */
export function initialLoginMode(mode: string | string[] | undefined, fromInvite: boolean): LoginMode {
  return mode === "signup" || fromInvite ? "signup" : "signin";
}

export function signUpHref(next: string) {
  return `/login?mode=signup&next=${encodeURIComponent(next)}`;
}
