export type CopyResult = "copied" | "copyFailed";

/** 复制文字。剪贴板不可用(非 https、权限被拒、应用内置浏览器)时返回 copyFailed,调用方必须告诉用户 */
export async function copyText(text: string, clipboard: Pick<Clipboard, "writeText"> | undefined = globalThis.navigator?.clipboard): Promise<CopyResult> {
  try {
    await clipboard!.writeText(text);
    return "copied";
  } catch {
    return "copyFailed";
  }
}
