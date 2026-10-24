import { cookies } from "next/headers";
import { LOCALE_COOKIE, type Locale, messages, resolveLocale } from "./i18n";

/** 服务端读取当前语言(cookie → 英文) */
export async function getLocale(): Promise<Locale> {
  return resolveLocale((await cookies()).get(LOCALE_COOKIE)?.value);
}

export async function getMessages() {
  return messages[await getLocale()];
}
