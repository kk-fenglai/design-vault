"use client";

import { Check, Copy, Gift, Loader2, Lock } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { trackEvent } from "@/lib/analytics";
import { signUpHref } from "@/lib/login-params";
import { CopyFailed, selectText, useCopy } from "./copy";
import { useT } from "./locale";

export interface Lock {
  hasPrompt: boolean;
  hasSource: boolean;
  /** 源码语言(锁定时源码不下发,模板概要仍要显示技术栈) */
  sourceLang: string | null;
  loggedIn: boolean;
  /** 免费次数用在了哪个模板;null 表示还没用 */
  freeItemId: string | null;
  /** 那个模板已下架:详情页打不开,不给链接 */
  freeItemWithdrawn: boolean;
  inviteCode: string | null;
  /** 免费样板;null 表示样板没在发布,不给入口 */
  sampleId: string | null;
}

const primary =
  "flex w-full items-center justify-center gap-2 rounded-full bg-white py-2.5 text-sm font-medium text-black transition-opacity hover:opacity-90 disabled:opacity-60";
const secondary =
  "flex w-full items-center justify-center gap-2 rounded-full border border-white/15 py-2.5 text-sm text-white transition-colors hover:bg-white/10";

/** 没解锁时代替「交给 AI」:未登录去注册,有免费次数就用,用过了就去邀请 */
export function UnlockCard({ itemId, lock }: { itemId: string; lock: Lock }) {
  const { locale, t } = useT();
  const router = useRouter();
  const [confirming, setConfirming] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const { state: copyState, copy } = useCopy();
  const copied = copyState === "copied";
  const inviteLink = () => `${window.location.origin}/?ref=${lock.inviteCode}`;

  async function unlock() {
    setBusy(true);
    setError("");
    const res = await fetch("/api/unlock", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ itemId }),
    }).catch(() => null);
    if (res?.ok) {
      trackEvent("template_unlock", { item: itemId, lang: locale });
      router.refresh();
      return;
    }
    setBusy(false);
    setError(((await res?.json().catch(() => ({}))) as { error?: string } | undefined)?.error || t.unlock.failed);
  }

  return (
    <section className="liquid-glass glass-dark rounded-3xl p-5">
      <h2 className="flex items-center gap-2 text-sm uppercase tracking-wider text-white">
        <Lock className="size-4" /> {t.unlock.title}
      </h2>
      <p className="mt-1 text-xs leading-relaxed text-white/60">{t.unlock.includes}</p>

      <div className="mt-4 space-y-3 text-sm leading-relaxed text-white/80">
        {!lock.loggedIn ? (
          <>
            <p>{t.unlock.guest}</p>
            <Link href={signUpHref(`/t/${itemId}`)} className={primary}>
              {t.unlock.signUp}
            </Link>
            {lock.sampleId && (
              <Link href={`/t/${lock.sampleId}`} className={secondary}>
                {t.unlock.trySample}
              </Link>
            )}
          </>
        ) : !lock.freeItemId ? (
          <>
            <p className="flex gap-2">
              <Gift className="mt-0.5 size-4 shrink-0 text-emerald-300" /> {t.unlock.free}
            </p>
            {confirming ? (
              <div className="grid grid-cols-2 gap-2">
                <button type="button" onClick={() => setConfirming(false)} disabled={busy} className={secondary}>
                  {t.admin.cancel}
                </button>
                <button type="button" onClick={unlock} disabled={busy} className={primary}>
                  {busy && <Loader2 className="size-4 animate-spin" />} {t.unlock.confirm}
                </button>
              </div>
            ) : (
              <button type="button" onClick={() => setConfirming(true)} className={primary}>
                {t.unlock.useFree}
              </button>
            )}
            <p className="pt-1 text-xs text-white/55">{t.unlock.invite}</p>
          </>
        ) : (
          <>
            <p>
              {t.unlock.used}{" "}
              {lock.freeItemWithdrawn ? (
                t.unlock.usedWithdrawn
              ) : (
                <Link href={`/t/${lock.freeItemId}`} className="underline hover:text-white">
                  {t.unlock.usedLink}
                </Link>
              )}
            </p>
            <p className="text-white/70">{t.unlock.invite}</p>
            <button type="button" onClick={() => copy(inviteLink())} className={primary}>
              {copied ? <Check className="size-4 text-emerald-600" /> : <Copy className="size-4" />}
              {copied ? t.unlock.copied : t.unlock.copyLink}
            </button>
            {copyState === "copyFailed" && (
              <div className="space-y-2">
                <CopyFailed>{t.unlock.copyFailed}</CopyFailed>
                <input
                  readOnly
                  ref={selectText}
                  value={inviteLink()}
                  aria-label={t.unlock.linkLabel}
                  onFocus={(e) => e.target.select()}
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 font-mono text-xs text-white/80 outline-none"
                />
              </div>
            )}
            <Link href="/account" className={secondary}>
              {t.unlock.progress}
            </Link>
          </>
        )}
        {error && <p className="text-sm text-red-400">{error}</p>}
      </div>
    </section>
  );
}
