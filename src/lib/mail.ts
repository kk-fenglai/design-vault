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

export async function sendLoginCode(to: string, code: string, locale: Locale) {
  if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
    // 本地开发没配 SMTP:验证码打印到服务端日志;正式环境必须配置
    if (process.env.NODE_ENV === "production") throw new Error("缺少环境变量 SMTP_USER / SMTP_PASS");
    console.log(`[mail] 验证码 ${to}: ${code}`);
    return;
  }
  const t = TEXT[locale];
  await transporter().sendMail({
    from: process.env.MAIL_FROM || `Design Vault <${process.env.SMTP_USER}>`,
    to,
    subject: t.subject(code),
    text: t.body(code),
  });
}
