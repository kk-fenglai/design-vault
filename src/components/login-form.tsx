"use client";

import { Loader2, Lock, Mail } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useT } from "./locale";

const input =
  "w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none focus:border-white/30";

/** 邮箱验证码登录:第一步发验证码,第二步校验(新邮箱即注册);底部「站长登录」切到邮箱 + 密码 */
export function LoginForm({ next, fromInvite }: { next: string; fromInvite: boolean }) {
  const router = useRouter();
  const { t } = useT();
  const [step, setStep] = useState<"email" | "code" | "admin">("email");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [invite, setInvite] = useState("");
  const [marketing, setMarketing] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [cooldown, setCooldown] = useState(0);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setTimeout(() => setCooldown((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [cooldown]);

  async function post(url: string, body: object) {
    setBusy(true);
    setError("");
    try {
      const res = await fetch(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
      if (res.ok) return true;
      // 服务端按当前语言返回错误文案
      setError(((await res.json().catch(() => ({}))) as { error?: string }).error || t.login.failed);
    } catch {
      setError(t.login.failed);
    } finally {
      setBusy(false);
    }
    return false;
  }

  async function sendCode(e?: React.FormEvent) {
    e?.preventDefault();
    if (await post("/api/auth/code", { email })) {
      setStep("code");
      setCode("");
      setCooldown(60);
    }
  }

  async function verify(e: React.FormEvent) {
    e.preventDefault();
    if (await post("/api/auth/verify", { email, code, invite, marketing })) {
      router.push(next);
      router.refresh();
    }
  }

  async function adminLogin(e: React.FormEvent) {
    e.preventDefault();
    if (await post("/api/auth/password", { email, password })) {
      router.push(next === "/account" ? "/admin" : next);
      router.refresh();
    }
  }

  function switchTo(mode: "email" | "admin") {
    setStep(mode);
    setError("");
  }

  // 站长:邮箱 + 密码,不走验证码
  if (step === "admin") {
    return (
      <form onSubmit={adminLogin} className="liquid-glass glass-dark w-full max-w-sm rounded-3xl p-6 sm:p-8">
        <Lock className="size-6 text-white" />
        <h1 className="mt-4 text-2xl font-semibold text-white">{t.login.adminTitle}</h1>
        <p className="mt-1 text-sm text-white/60">{t.login.adminBody}</p>
        <input
          type="email"
          autoFocus
          required
          autoComplete="username"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={t.login.email}
          className={`${input} mt-6`}
        />
        <input
          type="password"
          required
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder={t.login.password}
          className={`${input} mt-3`}
        />
        {error && <p className="mt-3 text-sm text-red-400">{error}</p>}
        <button
          type="submit"
          disabled={busy}
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-white py-3 text-sm font-medium text-black transition-opacity hover:opacity-90 disabled:opacity-60"
        >
          {busy && <Loader2 className="size-4 animate-spin" />}
          {t.login.submit}
        </button>
        <button type="button" onClick={() => switchTo("email")} className="mt-4 w-full text-center text-xs text-white/55 hover:text-white">
          {t.login.backToCode}
        </button>
      </form>
    );
  }

  return (
    <form onSubmit={step === "email" ? sendCode : verify} className="liquid-glass glass-dark w-full max-w-sm rounded-3xl p-6 sm:p-8">
      <Mail className="size-6 text-white" />
      <h1 className="mt-4 text-2xl font-semibold text-white">{t.login.title}</h1>
      <p className="mt-1 text-sm text-white/60">{step === "email" ? t.login.body : t.login.codeSent(email)}</p>

      {step === "email" ? (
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
          {fromInvite ? (
            <p className="mt-3 text-xs text-emerald-300">{t.login.inviteFromLink}</p>
          ) : (
            <input
              value={invite}
              onChange={(e) => setInvite(e.target.value.toUpperCase())}
              maxLength={8}
              placeholder={t.login.invite}
              className={`${input} mt-3 font-mono tracking-widest placeholder:font-sans placeholder:tracking-normal`}
            />
          )}
          <label className="mt-4 flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-white/70">
            <input type="checkbox" checked={marketing} onChange={(e) => setMarketing(e.target.checked)} className="mt-0.5 accent-white" />
            {t.login.marketing}
          </label>
        </>
      ) : (
        <>
          <input
            inputMode="numeric"
            autoFocus
            required
            autoComplete="one-time-code"
            pattern="[0-9]{6}"
            maxLength={6}
            value={code}
            onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
            placeholder={t.login.code}
            className={`${input} mt-6 text-center font-mono text-lg tracking-[0.5em] placeholder:font-sans placeholder:text-sm placeholder:tracking-normal`}
          />
          <div className="mt-3 flex justify-between text-xs text-white/60">
            <button type="button" onClick={() => setStep("email")} className="hover:text-white">
              {t.login.changeEmail}
            </button>
            <button type="button" disabled={cooldown > 0 || busy} onClick={() => sendCode()} className="hover:text-white disabled:opacity-50">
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
        {step === "email" ? t.login.sendCode : t.login.submit}
      </button>
      <p className="mt-4 text-center text-[11px] text-white/45">
        {t.login.agree}{" "}
        <Link href="/privacy" className="underline hover:text-white">
          {t.login.privacy}
        </Link>
      </p>
      {step === "email" && (
        <button type="button" onClick={() => switchTo("admin")} className="mt-3 w-full text-center text-[11px] text-white/40 hover:text-white">
          {t.login.adminLink}
        </button>
      )}
    </form>
  );
}
