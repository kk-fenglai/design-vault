// 仓库是公开的:提交进来的文件里只能有占位邮箱和网站公开的联系邮箱。
// 报错只写文件和行号,不写地址,因为 Actions 日志也是公开的。
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { siteConfig } from "../src/lib/site-config.ts";

const EMAIL = "[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\\.[A-Za-z0-9-]+)*\\.[A-Za-z]{2,}";

const ALWAYS = [
  /@(.+\.)?example(\.(com|org|net))?$/i,
  /^no-?reply@/i,
  /@users\.noreply\.github\.com$/i,
  /^git@github\.com$/i,
  /@[1-4]x\.(png|jpe?g|webp|avif|gif|svg)$/i, // 图片名 logo@2x.png
];

// 只在写明的位置放行。用不上的条目会让测试失败,换完邮箱就删掉对应的一行
const ONLY_IN = [
  { dir: "", email: /^test@gmail\.com$/ }, // 本机测试账号
  { dir: "mobile/src/", email: /@(b\.co|studio\.com)$/i }, // App 测试数据和输入框提示
  // 以下模板的占位邮箱还没换成 .example,修平板排版时一起换,第四组模板做完后这几行应该全部删掉
  { dir: "template-inbox/dirtyvine.com-20261103/", email: /@email\.com$/ },
  { dir: "template-inbox/extraset.ch-20261104/", email: /@studio\.com$/ },
  { dir: "template-inbox/huehaus.design-20261104/", email: /@popkern\.studio$/ },
  { dir: "template-inbox/monument.tv-20261103/", email: /@vistareel\.tv$/ },
  { dir: "template-inbox/onseis.com-20261101/", email: /@fieldnote\.studio$/ },
  { dir: "template-inbox/pryzm.design-20261104/", email: /@studio\.com$/ },
  { dir: "template-inbox/waxyweb.agency-20261104/", email: /@bloomtack\.studio$/ },
];

const isPublic = (email) => email === siteConfig.terms.contactEmail || ALWAYS.some((rule) => rule.test(email));
const covers = (entry, { file, email }) => file.startsWith(entry.dir) && entry.email.test(email);
const isAllowed = (hit) => isPublic(hit.email) || ONLY_IN.some((entry) => covers(entry, hit));

const hits = execFileSync("git", ["grep", "-nIoPz", EMAIL], {
  cwd: fileURLToPath(new URL("..", import.meta.url)),
  encoding: "utf8",
  maxBuffer: 64 * 1024 * 1024,
})
  .split("\n")
  .filter(Boolean)
  .map((row) => {
    const [, file, line, email] = row.match(/^([^\0]+)\0(\d+)[\0:](.+)$/);
    return { file, line, email };
  });

test("仓库里只有占位邮箱和公开的联系邮箱", () => {
  const found = [...new Set(hits.filter((hit) => !isAllowed(hit)).map(({ file, line }) => `${file}:${line}`))];
  assert.ok(found.length === 0, `这些位置有不在放行名单里的邮箱,换成 名字@品牌名.example 或「站长邮箱」这类说法:\n${found.join("\n")}`);
});

test("放行条目都还用得上", () => {
  const unused = ONLY_IN.filter((entry) => !hits.some((hit) => !isPublic(hit.email) && covers(entry, hit)));
  assert.deepEqual(unused, [], "这些条目已经没有对应的邮箱,从 ONLY_IN 删掉");
});

test("真实样子的邮箱会被拦,放行只在写明的目录里有效", () => {
  const at = (file, name, domain) => isAllowed({ file, email: `${name}@${domain}` });
  assert.equal(at("docs/a.md", "someone", "gmail.com"), false);
  assert.equal(at("docs/a.md", "someone", "example.com.cn"), false);
  assert.equal(at("docs/a.md", "hello", "popkern.studio"), false);
  assert.equal(at("template-inbox/huehaus.design-20261104/App.tsx", "someone", "gmail.com"), false);
  assert.equal(at("template-inbox/huehaus.design-20261104/App.tsx", "hello", "popkern.studio"), true);
  assert.equal(at("docs/a.md", "studio", "orsa.example"), true);
});
