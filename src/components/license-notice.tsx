"use client";

import { Download, ShieldAlert } from "lucide-react";
import Link from "next/link";
import { bilingualRestriction, licenseException, licenseFiles } from "@/lib/license";
import { useT } from "./locale";

function saveText(text: string, filename: string) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([text], { type: "text/plain;charset=utf-8" }));
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

/** 标题下的小徽章:和「免费样板」并排 */
export function LicenseBadge({ itemId }: { itemId: string }) {
  const ex = licenseException(itemId);
  if (!ex) return null;
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/40 bg-amber-400/15 px-3 py-1 text-xs font-medium text-amber-200">
      <ShieldAlert className="size-3.5" /> {bilingualRestriction(ex)}
    </span>
  );
}

/** 下载 / 解锁区里的许可例外说明:双语限制 + 原作署名 + LICENSE / NOTICE 下载 */
export function LicenseNotice({ itemId }: { itemId: string }) {
  const { t } = useT();
  const ex = licenseException(itemId);
  if (!ex) return null;
  const files = licenseFiles(ex);
  return (
    <section className="liquid-glass glass-dark rounded-3xl p-5" aria-labelledby="license-title">
      <h2 id="license-title" className="flex items-center gap-2 text-sm uppercase tracking-wider text-amber-200">
        <ShieldAlert className="size-4" /> {t.license.title}
      </h2>
      <p className="mt-2 text-sm font-medium text-white">{bilingualRestriction(ex)}</p>
      <p className="mt-2 text-xs leading-relaxed text-white/70">
        原作 / Original: {ex.author} —{" "}
        <a href={ex.sourceUrl} target="_blank" rel="noopener noreferrer" className="break-all underline hover:text-white">
          {ex.sourceUrl}
        </a>{" "}
        (code {ex.codeLicense})
      </p>
      <p className="mt-2 text-xs leading-relaxed text-white/60">{t.license.body}</p>
      <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
        <span className="text-white/50">{t.license.files}:</span>
        {(Object.keys(files) as (keyof typeof files)[]).map((name) => (
          <button
            key={name}
            type="button"
            onClick={() => saveText(files[name], name)}
            className="flex items-center gap-1 rounded-full border border-white/10 px-2.5 py-1 text-white/80 transition-colors hover:bg-white/10"
          >
            <Download className="size-3" /> {name}
          </button>
        ))}
        <Link href="/terms#license-exceptions" className="ml-auto text-white/60 underline hover:text-white">
          {t.license.terms}
        </Link>
      </div>
    </section>
  );
}
