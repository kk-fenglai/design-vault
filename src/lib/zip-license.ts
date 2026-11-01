// 下载整站 zip 时,给有许可例外的模板现场加入 LICENSE / NOTICE(R2 里的原文件不改)
import { unzipSync, zipSync, type Zippable } from "fflate";
import { licenseException, licenseFiles } from "./license";

/** 所有条目都在同一个顶层文件夹里时返回它(如 "site/"),许可文件放进去;否则放在根目录 */
function commonRoot(names: string[]) {
  const roots = new Set(names.map((n) => (n.includes("/") ? n.slice(0, n.indexOf("/") + 1) : "")));
  const [only] = roots;
  return roots.size === 1 && only ? only : "";
}

/** 返回加入许可文件后的 zip;模板没有例外时返回 null */
export function withLicenseFiles(itemId: string, zip: Uint8Array): Uint8Array | null {
  const ex = licenseException(itemId);
  if (!ex) return null;
  const entries = unzipSync(zip);
  const root = commonRoot(Object.keys(entries).filter((n) => !n.startsWith("__MACOSX/")));
  const out: Zippable = {};
  for (const [name, data] of Object.entries(entries)) out[name] = data;
  const enc = new TextEncoder();
  // 同名文件(原作者自带的 LICENSE)以我们的版本为准,内容相同或更完整
  for (const [name, text] of Object.entries(licenseFiles(ex))) out[`${root}${name}`] = enc.encode(text);
  return zipSync(out, { level: 6 });
}
