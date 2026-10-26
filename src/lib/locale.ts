import { cookies, headers } from "next/headers";
import { NextResponse } from "next/server";
import { type ErrorKey, LOCALE_COOKIE, type Locale, messages, resolveLocale } from "./i18n";
import { StoreError } from "./store";

/** 服务端读取当前语言(地址 ?lang= → cookie → 英文;?lang= 由 src/proxy.ts 转成 x-lang 请求头) */
export async function getLocale(): Promise<Locale> {
  const fromUrl = (await headers()).get("x-lang");
  if (fromUrl === "zh" || fromUrl === "en") return fromUrl;
  return resolveLocale((await cookies()).get(LOCALE_COOKIE)?.value);
}

export async function getMessages() {
  return messages[await getLocale()];
}

/** 接口错误提示,按访客语言(默认英文) */
export async function errorText(key: ErrorKey, param = "") {
  return (await getMessages()).errors[key].replace("{0}", param);
}

export async function apiError(key: ErrorKey, status: number, param?: string) {
  return NextResponse.json({ error: await errorText(key, param) }, { status });
}

/** 上传/替换失败:存储层的 StoreError 按语言翻译,其他异常用通用提示 */
export async function uploadError(err: unknown, fallback: ErrorKey) {
  if (err instanceof StoreError) return apiError(err.key, 400, err.param);
  console.error(err);
  return apiError(fallback, 400);
}
