import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";

// How one of our files names another: import, export … from, import() and new URL(…, import.meta.url). Node wants the full relative path in all of them.
const NAMED = /(?:\bfrom\s*|\bimport\s*\(?\s*|\bnew URL\(\s*)["'](\.\.?\/[^"']+)["']/g;

/** Every file of ours that `entry` (a file URL) needs, itself included, plus the lock file with the package versions. */
export async function ruleFiles(entry) {
  const files = new Map();
  const visit = async (url) => {
    if (files.has(url)) return;
    const text = await readFile(new URL(url), "utf8");
    files.set(url, text);
    if (/\.[mc]?[jt]sx?$/.test(url)) for (const [, name] of text.matchAll(NAMED)) await visit(new URL(name, url).href);
  };
  await visit(new URL(entry).href);
  await visit(new URL("package-lock.json", entry).href);
  return files;
}

/** Changes as soon as any of those files does, so results of old and new rules can be told apart. */
export async function rulesVersion(entry) {
  const hash = createHash("sha256");
  for (const [url, text] of [...(await ruleFiles(entry))].sort(([a], [b]) => (a < b ? -1 : 1))) hash.update(`${url.split("/").at(-1)}\0${text}\0`);
  return hash.digest("hex").slice(0, 8);
}
