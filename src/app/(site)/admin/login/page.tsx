import { redirect } from "next/navigation";

// 站长和普通用户共用邮箱验证码登录;旧地址保留跳转
export default function AdminLoginPage() {
  redirect("/login?next=/admin");
}
