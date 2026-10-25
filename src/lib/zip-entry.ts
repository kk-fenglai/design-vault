// zip 入口选择,浏览器(解压上传)和服务器(校验)共用;只用相对导入,方便单独测试

/** 解压时跳过的条目:目录和 macOS 的 __MACOSX/ */
export const SKIP_ZIP_ENTRY = /^__MACOSX\/|\/$/;

/** 入口:层级最浅的 index.html,没有就取层级最浅的任意 .html */
export function pickEntry(names: string[]): string | undefined {
  const depth = (n: string) => n.split("/").length;
  const htmls = names.filter((n) => /\.html?$/i.test(n)).sort((a, b) => depth(a) - depth(b));
  return htmls.find((n) => /(^|\/)index\.html?$/i.test(n)) ?? htmls[0];
}
