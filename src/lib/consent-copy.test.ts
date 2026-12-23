import assert from "node:assert/strict";
import test from "node:test";
import { messages } from "./i18n.ts";

// 网站还没有自动发新模板邮件的功能,也没有退订入口:勾选项只能说「同意以后接收」,取消的办法只有账号页。
// 做了自动发送和退订链接以后,再改这里和文案
test("the email checkboxes ask for consent and do not promise an automatic email", () => {
  for (const text of [messages.zh.login.marketing, messages.zh.account.marketing]) {
    assert.match(text, /同意以后接收/);
    assert.doesNotMatch(text, /有新模板时发邮件/);
  }
  for (const text of [messages.en.login.marketing, messages.en.account.marketing]) {
    assert.match(text, /I agree to receive .* in the future/);
    assert.doesNotMatch(text, /when new templates arrive|unsubscribe/i);
  }
  assert.match(messages.zh.login.marketing, /「我的账号」/);
  assert.match(messages.en.login.marketing, /My account/);
});

test("the privacy notice names the account page as the way to opt out and promises no unsubscribe link", () => {
  const text = (locale: "zh" | "en") => messages[locale].privacy.sections.map((s) => s.p).join("\n");
  assert.doesNotMatch(text("zh"), /退订/);
  assert.doesNotMatch(text("en"), /unsubscribe/i);
  assert.match(text("zh"), /「我的账号」页面可以随时关闭/);
  assert.match(text("en"), /turn off new-template emails on the My account page/);
});
