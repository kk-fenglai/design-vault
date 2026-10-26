import { Download, Mail, Percent, Unlock, UserPlus, Users } from "lucide-react";
import type { Metadata } from "next";
import { StatCard } from "@/components/admin/stat-card";
import { PageHeader, Panel } from "@/components/admin/ui";
import { adminEmail, normalizeEmail, requireAdmin } from "@/lib/auth";
import { formatDate } from "@/lib/format";
import { getMessages } from "@/lib/locale";
import { listUsers, userStats } from "@/lib/users";

export async function generateMetadata(): Promise<Metadata> {
  await requireAdmin();
  return { title: (await getMessages()).admin.nav.users };
}

export default async function UsersPage() {
  await requireAdmin();
  const [users, stats, m] = await Promise.all([listUsers(), userStats(), getMessages()]);
  const t = m.admin.users;
  const admin = adminEmail();
  const conversion = stats.total ? Math.round((stats.inviters / stats.total) * 100) : 0;

  return (
    <>
      <PageHeader
        title={m.admin.nav.users}
        description={t.body}
        actions={
          <a href="/api/admin/users-csv" className="apple-glass flex h-10 items-center gap-1.5 rounded-full px-5 text-sm font-medium">
            <Download className="size-4" /> {t.exportCsv}
          </a>
        }
      />

      <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-3">
        <StatCard label={t.total} value={stats.total} hint={t.week(stats.week)} icon={Users} />
        <StatCard label={t.invited} value={stats.invited} icon={UserPlus} />
        <StatCard label={t.unlocked} value={stats.unlocked} icon={Unlock} />
        <StatCard label={t.conversion} value={`${conversion}%`} hint={t.conversionHint} icon={Percent} />
        <StatCard label={t.optIn} value={stats.optIn} icon={Mail} />
      </div>

      <Panel className="mt-6">
        {users.length === 0 ? (
          <p className="py-6 text-sm text-white/50">{t.empty}</p>
        ) : (
          <div className="no-scrollbar overflow-x-auto">
            <table className="w-full min-w-[760px] text-sm">
              <thead>
                <tr className="text-left text-xs uppercase tracking-wider text-white/50">
                  <th className="pb-2 pr-4">{t.colEmail}</th>
                  <th className="pb-2 pr-4">{t.colJoined}</th>
                  <th className="pb-2 pr-4">{t.colInvitedBy}</th>
                  <th className="pb-2 pr-4 text-right">{t.colInvites}</th>
                  <th className="pb-2 pr-4">{t.colUnlock}</th>
                  <th className="pb-2">{t.colMail}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {users.map((u) => (
                  <tr key={u.id} className="text-white/80">
                    <td className="max-w-[260px] truncate py-2.5 pr-4 text-white">
                      {u.email}
                      {normalizeEmail(u.email) === admin && (
                        <span className="ml-2 rounded-full bg-white/10 px-2 py-0.5 text-[10px] uppercase tracking-widest text-white/70">{t.admin}</span>
                      )}
                    </td>
                    <td className="py-2.5 pr-4 text-white/60">{formatDate(u.createdAt)}</td>
                    <td className="max-w-[200px] truncate py-2.5 pr-4 text-white/60">{u.invitedBy ?? "—"}</td>
                    <td className="py-2.5 pr-4 text-right">{u.invites}</td>
                    <td className="py-2.5 pr-4">
                      {u.unlockedAt ? (
                        <span className="text-emerald-300">{t.unlockAll}</span>
                      ) : u.freeItemId ? (
                        t.unlockFree
                      ) : (
                        <span className="text-white/40">{t.unlockNone}</span>
                      )}
                    </td>
                    <td className="py-2.5">{u.marketingOptIn ? t.yes : <span className="text-white/40">{t.no}</span>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {users.length >= 500 && <p className="mt-3 text-xs text-white/45">{t.limit}</p>}
          </div>
        )}
      </Panel>
    </>
  );
}
