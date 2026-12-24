"use client";

import { Loader2, Lock, Mail, UserCheck } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { trackEvent } from "@/lib/analytics";
import { inviteFrom } from "@/lib/invite";
import { canReuseCode, RESEND_COOLDOWN_S, type SentCode } from "@/lib/login-code";
import type { LoginMode as Mode } from "@/lib/login-params";
import { PASSWORD_MIN } from "@/lib/password-rules";
import { useT } from "./locale";
import { PasswordInput } from "./password-input";

const input =
  "w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none focus:border-white/30";

/**
 * 三种模式:登录(邮箱 + 密码,站长也用它)、注册(邮箱 + 密码,再用验证码确认邮箱)、
 * 验证码登录(忘记密码或还没设密码时用)。
 * inviteLink:邀请链接里的邀请码能不能用;没通过邀请链接来为 null,"unknown" 表示查得太频繁、这次不说
 */
export function LoginForm({ next, initialMode, inviteLink }: { next: string; initialMode: Mode; inviteLink: "valid" | "invalid" | "unknown" | null }) {
  const router = useRouter();
  const { locale, t } = useT();
  const [mode, setMode] = useState<Mode>(initialMode);
  const [sent, setSent] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [invite, setInvite] = useState("");
  const [marketing, setMarketing] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [cooldown, setCooldown] = useState(0);
  const [sentCode, setSentCode] = useState<SentCode | null>(null);
  const [reused, setReused] = useState(false);
  const [exists, setExists] = useState(false);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setTimeout(() => setCooldown((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [cooldown]);

  async function post(url: string, body: object): Promise<{ isAdmin?: boolean; isNew?: boolean } | null> {
    setBusy(true);
    setError("");
    try {
      const res = await fetch(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
      const data = await res.json().catch(() => ({}));
      if (res.ok) return data;
      // 服务端按当前语言返回错误文案
      setError((data as { error?: string }).error || t.login.failed);
    } catch {
      setError(t.login.failed);
    } finally {
      setBusy(false);
    }
    return null;
  }

  function done(isAdmin?: boolean) {
    router.push(isAdmin && next === "/account" ? "/admin" : next);
    router.refresh();
  }

  function switchMode(to: Mode) {
    setMode(to);
    setSent(false);
    setCode("");
    setError("");
  }

  function goBack() {
    setSent(false);
    setError("");
  }

  async function sendCode() {
    if (await post("/api/auth/code", { email, ...(mode === "signup" ? { mode, invite } : {}) })) {
      setSent(true);
      setReused(false);
      setCode("");
      setSentCode({ email, at: Date.now() });
      setCooldown(RESEND_COOLDOWN_S);
    }
  }

  /** 返回修改后继续:手里的验证码还能用就不重发,注册时仍重新检查邀请码和名额 */
  async function continueToCode() {
    if (!canReuseCode(sentCode, email, Date.now())) return sendCode();
    if (mode === "signup" && !(await post("/api/auth/code", { email, mode, invite, haveCode: true }))) return;
    setError("");
    setSent(true);
    setReused(true);
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (mode === "signin") {
      const res = await post("/api/auth/login", { email, password });
      if (res) done(res.isAdmin);
    } else if (!sent) {
      await continueToCode();
    } else {
      const extra = mode === "signup" ? { password, invite, marketing } : {};
      const res = await post("/api/auth/verify", { email, code, ...extra });
      if (res) {
        if (mode === "signup" && !res.isNew) return setExists(true);
        if (mode === "signup") trackEvent("signup", { lang: locale });
        done();
      }
    }
  }

  const tab = (to: Mode, label: string) => (
    <button
      type="button"
      onClick={() => switchMode(to)}
      className={`flex-1 rounded-full py-1.5 text-sm transition-colors ${mode === to ? "bg-white/15 text-white" : "text-white/55 hover:text-white"}`}
    >
      {label}
    </button>
  );

  const body =
    sent ? (reused ? t.login.codeReuse(email) : t.login.codeSent(email)) : mode === "signin" ? t.login.signInBody : mode === "signup" ? t.login.signUpBody : t.login.codeBody;
  const button = mode === "signin" ? t.login.submit : !sent ? t.login.sendCode : mode === "signup" ? t.login.finishSignUp : t.login.submit;

  if (exists) {
    return <AccountExists onContinue={() => done()} />;
  }

  return (
    <form onSubmit={submit} className="liquid-glass glass-dark w-full max-w-sm rounded-3xl p-6 sm:p-8">
      {mode === "code" ? <Mail className="size-6 text-white" /> : <Lock className="size-6 text-white" />}
      {mode === "code" ? (
        <h1 className="mt-4 text-2xl font-semibold text-white">{t.login.codeTitle}</h1>
      ) : (
        <div className="mt-4 flex rounded-full border border-white/10 p-1">
          {tab("signin", t.login.tabSignIn)}
          {tab("signup", t.login.tabSignUp)}
        </div>
      )}
      <p className="mt-3 text-sm text-white/60">{body}</p>
      {mode === "code" && <p className="mt-2 text-sm text-white/60">{t.login.codeCreatesAccount}</p>}

      {!sent ? (
        <>
          <input
            type="email"
            autoFocus
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={t.login.email}
            className={`${input} mt-6`}
          />
          {mode !== "code" && (
            <PasswordInput
              required
              minLength={mode === "signup" ? PASSWORD_MIN : undefined}
              autoComplete={mode === "signup" ? "new-password" : "current-password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={mode === "signup" ? t.login.newPassword : t.login.password}
              className="mt-3"
              inputClassName={input}
            />
          )}
          {mode === "signup" && (
            <>
              {inviteLink === "valid" ? (
                <p className="mt-3 text-xs text-emerald-300">{t.login.inviteFromLink}</p>
              ) : (
                <>
                  {inviteLink === "invalid" && <p className="mt-3 text-xs leading-relaxed text-amber-200">{t.login.inviteLinkDead}</p>}
                  <input
                    value={invite}
                    onChange={(e) => setInvite(inviteFrom(e.target.value))}
                    placeholder={t.login.invite}
                    className={`${input} mt-3 font-mono tracking-widest placeholder:font-sans placeholder:tracking-normal`}
                  />
                </>
              )}
              <label className="mt-4 flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-white/70">
                <input type="checkbox" checked={marketing} onChange={(e) => setMarketing(e.target.checked)} className="mt-0.5 accent-white" />
                {t.login.marketing}
              </label>
            </>
          )}
        </>
      ) : (
        <>
          <input
            inputMode="numeric"
            autoFocus
            required
            autoComplete="one-time-code"
            maxLength={6}
            value={code}
            onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
            placeholder={t.login.code}
            className={`${input} mt-6 text-center font-mono text-lg tracking-[0.5em] placeholder:font-sans placeholder:text-sm placeholder:tracking-normal`}
          />
          <div className="mt-3 flex justify-between text-xs text-white/60">
            <button type="button" onClick={goBack} className="hover:text-white">
              {t.login.changeEmail}
            </button>
            <button type="button" disabled={cooldown > 0 || busy} onClick={sendCode} className="hover:text-white disabled:opacity-50">
              {cooldown > 0 ? t.login.resendIn(cooldown) : t.login.resend}
            </button>
          </div>
        </>
      )}

      {error && <p className="mt-3 text-sm text-red-400">{error}</p>}
      <button
        type="submit"
        disabled={busy}
        className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-white py-3 text-sm font-medium text-black transition-opacity hover:opacity-90 disabled:opacity-60"
      >
        {busy && <Loader2 className="size-4 animate-spin" />}
        {button}
      </button>

      {mode !== "signup" && (
        <button
          type="button"
          onClick={() => switchMode(mode === "code" ? "signin" : "code")}
          className="mt-4 w-full text-center text-xs text-white/55 hover:text-white"
        >
          {mode === "code" ? t.login.backToPassword : t.login.forgot}
        </button>
      )}
      <p className="mt-3 text-center text-[11px] text-white/45">
        {t.login.agree}{" "}
        <Link href="/privacy" className="underline hover:text-white">
          {t.login.privacy}
        </Link>
        {t.login.and}
        <Link href="/terms" className="underline hover:text-white">
          {t.login.terms}
        </Link>
      </p>
    </form>
  );
}

/** 走「注册」的邮箱已有账号:已登录,密码、邀请码和邮件选择都没有用上 */
export function AccountExists({ onContinue }: { onContinue: () => void }) {
  const { t } = useT();
  return (
    <div role="status" className="liquid-glass glass-dark w-full max-w-sm rounded-3xl p-6 sm:p-8">
      <UserCheck className="size-6 text-white" />
      <h1 className="mt-4 text-2xl font-semibold text-white">{t.login.existsTitle}</h1>
      <p className="mt-3 text-sm leading-relaxed text-white/80">{t.login.existsPasswordKept}</p>
      <p className="mt-2 text-sm leading-relaxed text-white/80">
        {t.login.existsSetPassword}
        {/* 整页打开:登录前缓存的页面和顶栏还是未登录的样子 */}
        <a href="/account" className="underline hover:text-white">
          {t.login.existsAccountLink}
        </a>
      </p>
      <p className="mt-2 text-sm leading-relaxed text-white/60">{t.login.existsIgnored}</p>
      <button
        type="button"
        autoFocus
        onClick={onContinue}
        className="mt-6 w-full rounded-full bg-white py-3 text-sm font-medium text-black transition-opacity hover:opacity-90"
      >
        {t.login.existsContinue}
      </button>
    </div>
  );
}
