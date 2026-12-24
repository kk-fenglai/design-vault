import { cookies, headers } from "next/headers";
import { NextResponse } from "next/server";
import { type ErrorKey, LOCALE_COOKIE, type Locale, messages } from "./i18n";
import { pickLocale } from "./request-locale";
import { StoreError } from "./store";

/** 服务端读取当前语言,顺序见 pickLocale() */
export async function getLocale(): Promise<Locale> {
  return pickLocale(await headers(), (await cookies()).get(LOCALE_COOKIE)?.value);
}

export async function getMessages() {
  return messages[await getLocale()];
}

/** 接口错误提示,按访客语言 */
export async function errorText(key: ErrorKey, param = "") {
  return (await getMessages()).errors[key].replace("{0}", param);
}

/** code 是错误名,给 App 判断是哪种错误;error 是给人看的文字。内容随语言变,而 404 没写缓存头时公共缓存可以自己保存,所以写明不能存 */
export async function apiError(key: ErrorKey, status: number, param?: string) {
  return NextResponse.json({ error: await errorText(key, param), code: key }, { status, headers: { "cache-control": "private, no-store" } });
}

/** 上传/替换失败:存储层的 StoreError 按语言翻译,其他异常用通用提示 */
export async function uploadError(err: unknown, fallback: ErrorKey) {
  if (err instanceof StoreError) return apiError(err.key, 400, err.param);
  console.error(err);
  return apiError(fallback, 400);
}
