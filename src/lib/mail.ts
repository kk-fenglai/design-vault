import nodemailer from "nodemailer";
import type { Locale } from "./i18n";

// 发信:现在用 Gmail SMTP(SMTP_USER + 应用专用密码 SMTP_PASS,每天约 500 封);
// 以后有了自己的域名换成 Resend 等服务,只改这个文件
const g = globalThis as unknown as { __mailer?: nodemailer.Transporter };

function transporter() {
  return (g.__mailer ??= nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port: Number(process.env.SMTP_PORT || 465),
    secure: true,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  }));
}

const TEXT: Record<Locale, { subject: (code: string) => string; body: (code: string) => string }> = {
  en: {
    subject: (code) => `${code} is your Design Vault code`,
    body: (code) =>
      `Your Design Vault sign-in code is ${code}\n\nIt expires in 10 minutes. If you didn't ask for it, you can ignore this email.`,
  },
  zh: {
    subject: (code) => `Design Vault 验证码:${code}`,
    body: (code) => `你的 Design Vault 登录验证码是 ${code}\n\n10 分钟内有效。如果不是你本人操作,忽略这封邮件即可。`,
  },
};

// 要验证码的可能是外人,不能跟着他的语言走,所以中英文写在同一封
const OWNER_NOTICE = {
  subject: "有人想用验证码登录你的 Design Vault 账号 / Someone tried to log in to your Design Vault account with a code",
  text: `有人在登录页输入了这个邮箱，要了一个验证码。站长账号只能用密码登录。如果是你，请用密码登录；如果不是你，不用理会。

Someone entered this email on the login page and asked for a code. The site owner's account can only log in with a password. If this was you, log in with your password. If it wasn't, you can ignore this email.`,
};

export function sendLoginCode(to: string, code: string, locale: Locale) {
  const t = TEXT[locale];
  return send(to, { subject: t.subject(code), text: t.body(code) }, `验证码 ${to}: ${code}`);
}

/** 有人用站长邮箱要验证码时发给站长,不带验证码 */
export function sendOwnerNotice(to: string) {
  return send(to, OWNER_NOTICE, `站长提醒 ${to}`);
}

async function send(to: string, mail: { subject: string; text: string }, devLog: string) {
  if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
    // 本地开发没配 SMTP:打印到服务端日志;正式环境必须配置
    if (process.env.NODE_ENV === "production") throw new Error("缺少环境变量 SMTP_USER / SMTP_PASS");
    console.log(`[mail] ${devLog}`);
    return;
  }
  await transporter().sendMail({
    from: process.env.MAIL_FROM || `Design Vault <${process.env.SMTP_USER}>`,
    to,
    ...mail,
  });
}
