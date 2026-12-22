import assert from "node:assert/strict";
import { test } from "node:test";
import { classify, EXIT, run } from "./scan-bucket-names.mjs";

const env = {
  S3_ENDPOINT: "https://fake-endpoint.example",
  S3_BUCKET: "fake-bucket-name",
  S3_ACCESS_KEY_ID: "FAKEKEYID",
  S3_SECRET_ACCESS_KEY: "FAKESECRETVALUE",
};
const page = (keys, next) => ({ Contents: keys.map((Key) => ({ Key })), IsTruncated: Boolean(next), NextContinuationToken: next });

/** 依次返回 pages;元素是 Error 时抛出 */
async function runWith(pages, extraEnv = {}) {
  const lines = [];
  const tokens = [];
  const code = await run({
    env: { ...env, ...extraEnv },
    createListPage: async () => async (token) => {
      tokens.push(token);
      const next = pages[tokens.length - 1];
      if (next instanceof Error) throw next;
      return next;
    },
    log: (line) => lines.push(line),
  });
  const text = lines.join("\n");
  for (const value of Object.values(env)) assert.ok(!text.includes(value), "日志里出现了密钥值、桶名或地址");
  return { code, lines, text, tokens };
}

function assertIncomplete({ code, text }) {
  assert.equal(code, EXIT.incomplete);
  assert.match(text, /检查没有完成,不能当作没有发现/);
  assert.doesNotMatch(text, /没有可疑文件名/);
}

const SUSPICIOUS = [
  ".env", ".env.local", ".env.production", ".envrc",
  "server.pem", "private.key", "cert.p12", "cert.pfx",
  ".npmrc", ".netrc", ".git-credentials",
  "id_rsa", "id_rsa.pub", "id_dsa", "id_ecdsa", "id_ed25519",
  ".git/config", ".ssh/known_hosts", ".aws/config", ".vercel/project.json", ".git/refs/heads/main",
  "credentials.json", "my-secret.txt", "api_token.txt",
  "design-tokens.css",
];

for (const name of SUSPICIOUS) {
  test(`可疑:${name}`, () => {
    for (const path of [name, `site-1/a/b/${name}`, `site-1/${name.toUpperCase()}`, `site-1/a\\${name}`]) {
      assert.equal(classify(path), "suspicious", path);
    }
  });
}

test("正常素材不误报", () => {
  for (const path of [
    "index-1.html", "source-1.zip", "cover-1.webp", "media-1.mp4", "model-1.glb",
    "site-1/index.html", "site-1/assets/app.js", "site-1/keyboard.svg", "site-1/environment.hdr",
    "site-1/monkey.png", "site-1/key.png", "site-1/.gitignore", "site-1/git/readme.md", "site-1/env.js",
  ]) {
    assert.equal(classify(path), "ok", path);
  }
});

test("模板类单独列出,不算可疑;放在 .git 里仍算可疑", async () => {
  const { code, text } = await runWith([page(["items/a/site-1/.env.example", "items/a/.ENV.Sample", "items/b/.env.template"])]);
  assert.equal(code, EXIT.clean);
  assert.match(text, /环境变量模板 3 个/);
  assert.match(text, /模板 a {2}文件 site-1\/\.env\.example/);
  assert.equal(classify(".git/.env.example"), "suspicious");
});

test("翻页列完,最后一页的可疑文件也能查到", async () => {
  const { code, text, tokens } = await runWith([
    page(["items/a/index.html", "items/a/cover.webp"], "t1"),
    page([], "t2"),
    page(["items/b/site-1/.env"]),
  ]);
  assert.deepEqual(tokens, [undefined, "t1", "t2"]);
  assert.equal(code, EXIT.suspicious);
  assert.match(text, /查了 2 个模板、3 个文件/);
  assert.match(text, /查到 1 个可疑文件名/);
  assert.match(text, /模板 b {2}文件 site-1\/\.env/);
  assert.doesNotMatch(text, /检查没有完成/);
});

test("没有可疑文件才成功", async () => {
  const { code, text } = await runWith([page(["items/a/index.html"])]);
  assert.equal(code, EXIT.clean);
  assert.match(text, /检查完成,没有可疑文件名/);
});

test("三种结果的退出码互不相同,只有查完且没有可疑文件是 0", () => {
  assert.equal(EXIT.clean, 0);
  assert.equal(new Set(Object.values(EXIT)).size, 3);
});

test("列到一半出错算没查完,且不写 SDK 报错原文", async () => {
  const err = Object.assign(new Error(`${env.S3_BUCKET} at ${env.S3_ENDPOINT} ${env.S3_SECRET_ACCESS_KEY}`), {
    name: "AccessDenied",
    $metadata: { httpStatusCode: 403 },
  });
  const result = await runWith([page(["items/a/.env"], "t1"), err]);
  assertIncomplete(result);
  assert.match(result.text, /AccessDenied\(HTTP 403\)/);
});

test("错误类型本身带地址时不写出来", async () => {
  const result = await runWith([Object.assign(new Error("x"), { name: env.S3_ENDPOINT, code: env.S3_BUCKET })]);
  assertIncomplete(result);
  assert.match(result.text, /UnknownError/);
});

test("空桶、截断无标记、标记重复都算没查完", async () => {
  assertIncomplete(await runWith([page([])]));
  assertIncomplete(await runWith([{ IsTruncated: false }]));
  assertIncomplete(await runWith([{ ...page(["items/a/index.html"]), IsTruncated: true }]));
  assertIncomplete(await runWith([page(["items/a/1"], "t1"), page(["items/a/2"], "t1")]));
});

test("缺任何一个必需的环境变量都算没查完", async () => {
  for (const name of Object.keys(env)) {
    const result = await runWith([page(["items/a/index.html"])], { [name]: "" });
    assertIncomplete(result);
    assert.equal(result.tokens.length, 0);
    assert.match(result.text, new RegExp(name));
  }
});

test("文件名不能伪造日志行或 GitHub 命令", async () => {
  const { lines } = await runWith(
    [page(["items/a/x\n::error::fake\r\u2028\u202e/.env", "items/::stop-commands::z/##[error]secret"])],
    { GITHUB_ACTIONS: "true" },
  );
  const listed = lines.filter((line) => !line.startsWith("::error::查到 2 个"));
  assert.equal(listed.length, lines.length - 1);
  for (const line of listed) {
    assert.doesNotMatch(line, /[\p{C}\p{Zl}\p{Zp}]/u);
    assert.ok(!line.includes("::") && !line.includes("##["), line);
  }
});
