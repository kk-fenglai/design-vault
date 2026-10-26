import { isAdmin } from "@/lib/auth";
import { apiError } from "@/lib/locale";
import { marketingList } from "@/lib/users";

/** 导出同意接收邮件的用户(CSV),仅站长 */
export async function GET() {
  if (!(await isAdmin())) return apiError("loginRequired", 401);
  const rows = await marketingList();
  // 以 = + - @ 开头的单元格 Excel 会当公式执行,前面加单引号
  const quote = (v: string) => `"${(/^[=+@-]/.test(v) ? `'${v}` : v).replaceAll('"', '""')}"`;
  const csv = ["email,opted_in_at,signed_up_at", ...rows.map((r) => [quote(r.email), r.opted_in_at?.toISOString() ?? "", r.created_at.toISOString()].join(","))].join("\n");
  return new Response(csv, {
    headers: {
      "content-type": "text/csv; charset=utf-8",
      "content-disposition": `attachment; filename="design-vault-subscribers.csv"`,
      "cache-control": "no-store",
    },
  });
}
