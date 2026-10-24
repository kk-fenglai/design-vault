"use client";

import { Loader2, Lock } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useT } from "./locale";

export function LoginForm() {
  const router = useRouter();
  const { t } = useT();
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ password }),
    });
    setBusy(false);
    if (res.ok) {
      router.push("/admin");
      router.refresh();
    } else {
      // 服务端的错误文案是中文,按状态码换成当前语言
      setError(res.status === 401 ? t.login.wrong : res.status === 429 ? t.login.locked : t.login.failed);
    }
  }

  return (
    <form onSubmit={submit} className="liquid-glass glass-dark w-full max-w-sm rounded-3xl p-8">
      <Lock className="size-6 text-white" />
      <h1 className="mt-4 text-2xl font-semibold text-white">{t.login.title}</h1>
      <p className="mt-1 text-sm text-white/60">{t.login.body}</p>
      <input
        type="password"
        autoFocus
        required
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder={t.login.password}
        className="mt-6 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none focus:border-white/30"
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
    </form>
  );
}
