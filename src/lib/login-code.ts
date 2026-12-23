/** 登录验证码的时限,浏览器和服务端共用 */
export const CODE_TTL_S = 10 * 60;
export const RESEND_COOLDOWN_S = 60;

/** 浏览器记下的「上次发到哪个邮箱、什么时候」 */
export interface SentCode {
  email: string;
  at: number;
}

const sameEmail = (a: string, b: string) => a.trim().toLowerCase() === b.trim().toLowerCase();

/** 返回修改后能不能接着用手里的验证码:邮箱没变,且至少还剩 1 分钟(留出收信、输入的时间) */
export function canReuseCode(sent: SentCode | null, email: string, now: number) {
  return sent !== null && sameEmail(sent.email, email) && now - sent.at < (CODE_TTL_S - 60) * 1000;
}
