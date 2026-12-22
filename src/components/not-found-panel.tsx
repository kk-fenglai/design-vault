import Link from "next/link";
import { getMessages } from "@/lib/locale";

/** 404 正文:前台 notFound() 和乱输的地址共用 */
export async function NotFoundPanel() {
  const t = (await getMessages()).notFound;
  return (
    <div className="flex flex-1 items-center justify-center py-16 sm:py-24">
      <div className="liquid-glass glass-dark max-w-md rounded-3xl px-8 py-12 text-center">
        <p className="text-sm font-medium tracking-widest text-white/50">404</p>
        <h1 className="mt-3 text-2xl font-semibold text-white">{t.title}</h1>
        <p className="mt-3 text-sm leading-relaxed text-white/70">{t.body}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link href="/explore" className="rounded-full bg-white px-5 py-2.5 text-sm font-medium text-black transition-opacity hover:opacity-90">
            {t.explore}
          </Link>
          <Link href="/" className="rounded-full border border-white/15 px-5 py-2.5 text-sm text-white transition-colors hover:bg-white/10">
            {t.home}
          </Link>
        </div>
      </div>
    </div>
  );
}
