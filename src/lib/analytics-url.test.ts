import assert from "node:assert/strict";
import { globSync, readFileSync } from "node:fs";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { withoutInvite } from "./analytics-url.ts";

test("withoutInvite drops every ref parameter and leaves the rest of the address alone", () => {
  const cases: [string, string][] = [
    ["https://x.app/?ref=ABCD2345", "https://x.app/"],
    ["https://x.app/?lang=zh&ref=ABCD2345", "https://x.app/?lang=zh"],
    ["https://x.app/?ref=ABCD2345&lang=zh", "https://x.app/?lang=zh"],
    ["https://x.app/?ref=A&utm_source=a%20b&ref=B&q=c+d", "https://x.app/?utm_source=a%20b&q=c+d"],
    ["https://x.app/?REF=A&Ref=B", "https://x.app/"],
    ["https://x.app/?%72ef=A&lang=en", "https://x.app/?lang=en"],
    ["https://x.app/?ref", "https://x.app/"],
    ["https://x.app/?ref=A#top", "https://x.app/#top"],
    ["https://x.app/?ref=A&lang=zh#a?b", "https://x.app/?lang=zh#a?b"],
    ["https://x.app/explore#faq", "https://x.app/explore#faq"],
    ["https://x.app/explore?lang=zh", "https://x.app/explore?lang=zh"],
    ["https://x.app/?prefer=1&href=2&q=ref", "https://x.app/?prefer=1&href=2&q=ref"],
    ["https://x.app/?bad=%E0%A4%A", "https://x.app/?bad=%E0%A4%A"],
    ["/?ref=A", "/"],
  ];
  for (const [url, expected] of cases) assert.equal(withoutInvite(url), expected, url);
});

test("Vercel Analytics is only mounted through the component that strips the invite code", () => {
  const src = fileURLToPath(new URL("../", import.meta.url));
  const files = globSync("**/*.{ts,tsx}", { cwd: src }).filter((f) => /from "@vercel\/analytics\//.test(readFileSync(src + f, "utf8")));
  assert.deepEqual(files, ["components/site-analytics.tsx"]);
  assert.match(readFileSync(`${src}components/site-analytics.tsx`, "utf8"), /beforeSend=\{/);
});
