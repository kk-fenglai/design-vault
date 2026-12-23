"use client";

import { Check, Copy, Gift, KeyRound, LayoutDashboard, Loader2, LogOut, Trash2, Unlock, Users } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { PASSWORD_MIN } from "@/lib/password-rules";
import { CommunityCard } from "./community-card";
import { CopyFailed, selectText, useCopy } from "./copy";
import { useT } from "./locale";
import { PasswordInput } from "./password-input";

const panel = "liquid-glass glass-dark rounded-3xl p-5 sm:p-6";
const label = "text-xs uppercase tracking-wider text-white/50";

export function AccountPanel({
  email,
  isAdmin,
  unlockedAll,
  inviteCode,
  invited,
  freeItem,
  marketing: initialMarketing,
  hasPassword: initialHasPassword,
}: {
  email: string;
  isAdmin: boolean;
  unlockedAll: boolean;
  inviteCode: string;
  invited: number;
  /** null 表示免费次数还没用。published 为 false:模板已下架,详情页打不开,不给链接;title 为 null:模板已删除 */
  freeItem: { id: string; title: string | null; published: boolean } | null;
  marketing: boolean;
  hasPassword: boolean;
}) {
  const { t } = useT();
  const router = useRouter();
  const [link, setLink] = useState(`/?ref=${inviteCode}`);
  const linkInput = useRef<HTMLInputElement>(null);
  const { state: copyState, copy: copyLink } = useCopy();
  const copied = copyState === "copied";
  const [marketing, setMarketing] = useState(initialMarketing);
  const [saved, setSaved] = useState(false);
  const [hasPassword, setHasPassword] = useState(initialHasPassword);
  const [password, setPassword] = useState("");
  const [passwordState, setPasswordState] = useState<{ busy?: boolean; done?: boolean; error?: string }>({});
  const [deleteState, setDeleteState] = useState<{ confirming?: boolean; busy?: boolean; error?: string }>({});

  // 完整地址要等到浏览器里才知道域名
  useEffect(() => setLink(`${window.location.origin}/?ref=${inviteCode}`), [inviteCode]);

  async function copy() {
    if ((await copyLink(link)) === "copyFailed") selectText(linkInput.current);
  }

  async function toggleMarketing(value: boolean) {
    setMarketing(value);
    setSaved(false);
    const res = await fetch("/api/account", {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ marketing: value }),
    }).catch(() => null);
    if (res?.ok) setSaved(true);
    else setMarketing(!value);
  }

  async function savePassword(e: React.FormEvent) {
    e.preventDefault();
    setPasswordState({ busy: true });
    const res = await fetch("/api/account", {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ password }),
    }).catch(() => null);
    if (res?.ok) {
      setHasPassword(true);
      setPassword("");
      setPasswordState({ done: true });
    } else {
      setPasswordState({ error: ((await res?.json().catch(() => ({}))) as { error?: string } | undefined)?.error || t.login.failed });
    }
  }

  async function deleteAccount() {
    setDeleteState({ confirming: true, busy: true });
    const res = await fetch("/api/account", { method: "DELETE" }).catch(() => null);
    if (res?.ok) {
      router.push("/");
      router.refresh();
      return;
    }
    setDeleteState({ confirming: true, error: ((await res?.json().catch(() => ({}))) as { error?: string } | undefined)?.error || t.login.failed });
  }

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/");
    router.refresh();
  }

  return (
    <div className="mx-auto mt-8 w-full max-w-2xl animate-fade-up space-y-4">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div className="min-w-0">
          <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">{t.account.title}</h1>
          <p className="mt-1 truncate text-sm text-white/60">{email}</p>
        </div>
        <div className="flex gap-2">
          {isAdmin && (
            <Link href="/admin" className="flex h-9 items-center gap-1.5 rounded-full bg-white px-4 text-sm font-medium text-black hover:opacity-90">
              <LayoutDashboard className="size-4" /> {t.account.admin}
            </Link>
          )}
          <button type="button" onClick={logout} className="flex h-9 items-center gap-1.5 rounded-full border border-white/15 px-4 text-sm text-white hover:bg-white/10">
            <LogOut className="size-4" /> {t.account.logout}
          </button>
        </div>
      </header>

      <section className={panel}>
        <p className={label}>{t.account.status}</p>
        <p className="mt-2 flex items-center gap-2 text-lg font-medium text-white">
          <Unlock className={`size-5 ${unlockedAll ? "text-emerald-300" : "text-white/50"}`} />
          {unlockedAll ? t.account.statusAll : !freeItem ? t.account.statusNone : freeItem.published ? t.account.statusFree : t.account.statusFreeWithdrawn}
        </p>
      </section>

      {!isAdmin && (
        <section className={panel}>
          <h2 className="flex items-center gap-2 text-base font-medium text-white">
            <Users className="size-4" /> {t.account.inviteTitle}
          </h2>
          <p className="mt-1 text-sm leading-relaxed text-white/60">{t.account.inviteBody}</p>
          <div className="mt-4 flex flex-col gap-2 sm:flex-row">
            <input
              readOnly
              ref={linkInput}
              aria-label={t.unlock.linkLabel}
              value={link}
              onFocus={(e) => e.target.select()}
              className="min-w-0 flex-1 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 font-mono text-xs text-white/80 outline-none"
            />
            <button
              type="button"
              onClick={copy}
              className="flex shrink-0 items-center justify-center gap-1.5 rounded-full bg-white px-4 py-2.5 text-sm font-medium text-black hover:opacity-90"
            >
              {copied ? <Check className="size-4 text-emerald-600" /> : <Copy className="size-4" />}
              {copied ? t.unlock.copied : t.unlock.copyLink}
            </button>
          </div>
          {copyState === "copyFailed" && <CopyFailed className="mt-2">{t.unlock.copyFailed}</CopyFailed>}
          <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-sm text-white/70">
            <span>
              {t.account.inviteCode}: <span className="font-mono tracking-widest text-white">{inviteCode}</span>
            </span>
            <span>{t.account.invited(invited)}</span>
          </div>
        </section>
      )}

      {!unlockedAll && (
        <section className={panel}>
          <h2 className="flex items-center gap-2 text-base font-medium text-white">
            <Gift className="size-4" /> {t.account.freeTitle}
          </h2>
          <p className="mt-1 text-sm text-white/70">
            {!freeItem ? (
              t.account.freeUnused
            ) : freeItem.title === null ? (
              t.account.freeDeleted
            ) : (
              <>
                {t.account.freeUsed}{" "}
                {freeItem.published ? (
                  <Link href={`/t/${freeItem.id}`} className="text-white underline">
                    {freeItem.title}
                  </Link>
                ) : (
                  <span className="text-white">
                    {freeItem.title} {t.account.freeWithdrawn}
                  </span>
                )}
              </>
            )}
          </p>
        </section>
      )}

      <CommunityCard title={t.community.accountTitle} body={t.community.accountBody} join={t.community.join} />

      {/* 站长的密码在 Vercel 环境变量里,不在这里改 */}
      {!isAdmin && (
        <form onSubmit={savePassword} className={panel}>
          <h2 className="flex items-center gap-2 text-base font-medium text-white">
            <KeyRound className="size-4" /> {t.account.passwordTitle}
          </h2>
          <p className="mt-1 text-sm text-white/60">{hasPassword ? t.account.passwordSet : t.account.passwordNone}</p>
          <div className="mt-4 flex flex-col gap-2 sm:flex-row">
            <PasswordInput
              required
              minLength={PASSWORD_MIN}
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={t.account.newPassword}
              className="min-w-0 flex-1"
              inputClassName="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm outline-none focus:border-white/30"
            />
            <button
              type="submit"
              disabled={passwordState.busy}
              className="flex shrink-0 items-center justify-center gap-1.5 rounded-full bg-white px-4 py-2.5 text-sm font-medium text-black hover:opacity-90 disabled:opacity-60"
            >
              {passwordState.busy && <Loader2 className="size-4 animate-spin" />} {t.account.savePassword}
            </button>
          </div>
          {passwordState.done && <p className="mt-2 text-xs text-emerald-300">{t.account.passwordSaved}</p>}
          {passwordState.error && <p className="mt-2 text-xs text-red-400">{passwordState.error}</p>}
        </form>
      )}

      <section className={panel}>
        <label className="flex cursor-pointer items-center justify-between gap-4 text-sm text-white">
          {t.account.marketing}
          <input
            type="checkbox"
            checked={marketing}
            onChange={(e) => toggleMarketing(e.target.checked)}
            className="size-4 shrink-0 accent-white"
          />
        </label>
        {saved && <p className="mt-2 text-xs text-emerald-300">{t.account.saved}</p>}
        <Link href="/privacy" className="mt-3 inline-block text-xs text-white/50 underline hover:text-white">
          {t.login.privacy}
        </Link>
      </section>

      {!isAdmin && (
        <section className={panel}>
          <h2 className="flex items-center gap-2 text-base font-medium text-white">
            <Trash2 className="size-4" /> {t.account.deleteTitle}
          </h2>
          <p className="mt-1 text-sm leading-relaxed text-white/60">{t.account.deleteBody}</p>
          {deleteState.confirming ? (
            <div className="mt-4 rounded-2xl border border-red-400/30 bg-red-500/10 p-4">
              <p className="text-sm text-red-200">{t.account.deleteConfirm}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={deleteAccount}
                  disabled={deleteState.busy}
                  className="flex h-9 items-center gap-1.5 rounded-full bg-red-500 px-4 text-sm font-medium text-white hover:bg-red-400 disabled:opacity-60"
                >
                  {deleteState.busy && <Loader2 className="size-4 animate-spin" />} {t.account.deleteConfirmButton}
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteState({})}
                  disabled={deleteState.busy}
                  className="h-9 rounded-full border border-white/15 px-4 text-sm text-white hover:bg-white/10"
                >
                  {t.account.cancel}
                </button>
              </div>
              {deleteState.error && <p className="mt-2 text-xs text-red-400">{deleteState.error}</p>}
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setDeleteState({ confirming: true })}
              className="mt-4 flex h-9 items-center gap-1.5 rounded-full border border-red-400/40 px-4 text-sm text-red-300 hover:bg-red-500/10"
            >
              <Trash2 className="size-4" /> {t.account.deleteButton}
            </button>
          )}
        </section>
      )}
    </div>
  );
}
