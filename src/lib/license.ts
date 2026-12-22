// 许可例外的文字拼装(纯函数,浏览器和服务器共用)。数据在 site-config.ts 的 licenseExceptions
import type { Locale } from "./i18n";
import { type LicenseException, licenseException } from "./site-config.ts";

export { licenseException };

/** 详情页显示的双语限制:"仅限个人学习使用，不得商用 / Personal & learning use only — no commercial use" */
export function bilingualRestriction(ex: LicenseException) {
  return `${ex.restriction.zh} / ${ex.restriction.en}`;
}

/** 署名行(不含链接):"原作 / Original: Sen Zheng — <url> (code MIT)" */
export function creditLine(ex: LicenseException) {
  return `原作 / Original: ${ex.author} — ${ex.sourceUrl} (code ${ex.codeLicense})`;
}

/** 标准 MIT 许可全文 */
export function mitLicense(copyright: string) {
  return `MIT License

${copyright}

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
`;
}

export function noticeText(ex: LicenseException) {
  const { file, what } = ex.reservedAsset;
  return `NOTICE

${bilingualRestriction(ex)}

Original project: ${ex.sourceUrl}
Original author: ${ex.author}

- The ${what.en} (${file}) is a likeness of ${ex.author}. All rights reserved.
  It is NOT licensed under the ${ex.codeLicense} License and may NOT be used for
  any commercial purpose or redistributed without ${ex.author}'s permission.
- This template is for personal & learning use only. No commercial use.
- The code is from ${ex.author}'s open-source project and is licensed under the
  ${ex.codeLicense} License; see LICENSE.

- ${what.zh}(${file})是 ${ex.author} 本人的形象,保留所有权利,不在 ${ex.codeLicense} 许可范围内,
  未经本人许可不得商用或再分发。
- 本模板仅限个人学习使用，不得商用。
- 代码来自 ${ex.author} 的开源项目,按 ${ex.codeLicense} 许可提供,见 LICENSE。
`;
}

/** 随整站 zip / 下载一起交付的文件 */
export function licenseFiles(ex: LicenseException): Record<"LICENSE" | "NOTICE", string> {
  return { LICENSE: mitLicense(ex.copyright), NOTICE: noticeText(ex) };
}

const MD = {
  zh: (ex: LicenseException) =>
    `## 使用限制(重要)\n\n` +
    `**${ex.restriction.zh}。** 这个模板不适用 Design Vault 的通用许可。` +
    `${ex.reservedAsset.what.zh}(${ex.reservedAsset.file})是 ${ex.author} 本人的形象,保留所有权利,不得商用或再分发;` +
    `代码按 ${ex.codeLicense} 许可提供,须保留版权声明(${ex.copyright})。\n\n` +
    `原作:${ex.author} — ${ex.sourceUrl}(代码 ${ex.codeLicense})`,
  en: (ex: LicenseException) =>
    `## License restriction (important)\n\n` +
    `**${ex.restriction.en}.** This template is not covered by Design Vault's general license. ` +
    `The ${ex.reservedAsset.what.en} (${ex.reservedAsset.file}) is a likeness of ${ex.author}, all rights reserved, and may not be used commercially or redistributed. ` +
    `The code is under the ${ex.codeLicense} License; keep the copyright notice (${ex.copyright}).\n\n` +
    `Original: ${ex.author} — ${ex.sourceUrl} (code ${ex.codeLicense})`,
};

/** 构建包 / 复制的提示词里附上的限制与署名(Markdown);没有例外返回 null */
export function licenseMarkdown(itemId: string, locale: Locale) {
  const ex = licenseException(itemId);
  return ex ? MD[locale](ex) : null;
}

/** 提示词复制 / 下载时附在末尾 */
export function promptWithLicense(itemId: string, prompt: string, locale: Locale) {
  const note = licenseMarkdown(itemId, locale);
  return note ? `${prompt}\n\n---\n\n${note}` : prompt;
}

/** 源码复制 / 下载时加在开头的注释;没有例外原样返回 */
export function codeWithLicense(itemId: string, code: string, lang: string) {
  const ex = licenseException(itemId);
  if (!ex) return code;
  const lines = [
    bilingualRestriction(ex),
    creditLine(ex),
    `${ex.copyright} — ${ex.codeLicense} License (code only).`,
    `${ex.reservedAsset.file} (${ex.reservedAsset.what.en}) is a likeness of ${ex.author}: all rights reserved, not for commercial use.`,
  ];
  const header =
    lang === "html" || lang === "vue"
      ? `<!--\n${lines.map((l) => `  ${l}`).join("\n")}\n-->`
      : `/*\n${lines.map((l) => ` * ${l}`).join("\n")}\n */`;
  // HTML 的注释放在 <!DOCTYPE> 之后
  const doctype = lang === "html" ? code.match(/^\s*<!doctype[^>]*>\s*/i)?.[0] : undefined;
  return doctype ? `${doctype}${header}\n${code.slice(doctype.length)}` : `${header}\n${code}`;
}
