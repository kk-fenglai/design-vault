import { createHash } from "node:crypto";
import { readFile, stat } from "node:fs/promises";
import path from "node:path";

export const DELIVERED = ["preview.html", "preview.zip", "App.tsx", "App.html", "prompt.md", "cover.webp", "meta.json"];

const sha256 = (buf) => createHash("sha256").update(buf).digest("hex");

export async function fingerprint(dir) {
  const files = {};
  for (const name of DELIVERED) {
    const file = path.join(dir, name);
    if (await stat(file).then((s) => s.isFile(), () => false)) files[name] = sha256(await readFile(file));
  }
  const digest = sha256(Object.entries(files).map(([n, h]) => `${n}:${h}`).join("\n"));
  return { files, digest };
}

export function diffFiles(before = {}, after = {}) {
  const names = [...new Set([...Object.keys(before), ...Object.keys(after)])].sort();
  return names.flatMap((n) => {
    if (!(n in before)) return [`${n} 是新加的`];
    if (!(n in after)) return [`${n} 被删了`];
    return before[n] === after[n] ? [] : [`${n} 改过`];
  });
}
