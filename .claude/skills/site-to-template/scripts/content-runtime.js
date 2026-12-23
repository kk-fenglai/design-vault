// Text and EN / 中文 switch for preview.html, driven by one `const CONTENT = {…}` block near the top of <head>.
// Inline this file in a <script> after the page markup. Every text is `{ en: "…", zh: "…" }`, or a plain string
// when both languages share it, so editing one language never touches the other.
// - data-t="story.text1" fills an element; data-t-alt / -aria-label / -placeholder / -title fill an attribute.
//   Lists use the index: data-t="drinks.0.name". An element whose text is "" is hidden.
// - {brand} inside a text becomes CONTENT.brand. CONTENT.pageTitle is the browser tab, CONTENT.defaultLang the first language.
// - Language order: ?lang= in the address, the visitor's last choice, CONTENT.defaultLang.
// - Page scripts can call siteText("nav.open") and listen for the window event "langchange".
// - A missing translation shows the other language and is listed in a bar on the owner's own computer only.
//   A CONTENT block that does not parse always shows a bar, because the page would be empty otherwise.
(function () {
  function bar(message) {
    const el = document.querySelector("[data-content-problem]") || document.body.appendChild(document.createElement("div"));
    el.setAttribute("data-content-problem", "");
    el.setAttribute("role", "alert");
    el.style.cssText = "position:fixed;inset:auto 0 0 0;z-index:9999;padding:14px 20px;background:#7a1010;color:#fff;font:600 15px/1.5 system-ui,sans-serif";
    el.textContent = message;
  }

  let content;
  try { content = CONTENT; } catch (e) {}
  if (!content) {
    const line = window.contentErrorLine ? ` ${window.contentErrorLine}` : "";
    bar(`内容区有写错的地方，页面显示不出来。请检查第${line || "?"} 行附近的引号和逗号。 / The CONTENT block has a typo near line${line || " ?"}. Check its quotes and commas.`);
    return;
  }

  const ATTRS = ["alt", "aria-label", "placeholder", "title"];
  const local = location.protocol === "file:" || /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  const known = (l) => (l === "en" || l === "zh" ? l : null);
  const missing = new Set();
  let lang = "en";

  const at = (path) => path.split(".").reduce((o, k) => (o == null ? undefined : o[k]), content);
  function raw(path) {
    const value = at(path);
    if (typeof value === "string") return value;
    const own = value && value[lang];
    if (typeof own === "string" && (own || !(value.en || value.zh))) return own;
    missing.add(`${path} (${lang})`);
    return value ? value.en || value.zh : undefined;
  }
  window.siteText = (path) => raw(path)?.replaceAll("{brand}", () => raw("brand") ?? "");

  function apply(next) {
    lang = next;
    missing.clear();
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.querySelectorAll("[data-t]").forEach((el) => {
      const text = siteText(el.dataset.t);
      if (text === undefined) return;
      el.textContent = text;
      el.style.display = text ? "" : "none";
    });
    for (const attr of ATTRS) {
      document.querySelectorAll(`[data-t-${attr}]`).forEach((el) => {
        const text = siteText(el.getAttribute(`data-t-${attr}`));
        if (text !== undefined) el.setAttribute(attr, text);
      });
    }
    document.title = siteText("pageTitle") ?? "";
    document.querySelectorAll("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    if (missing.size && local) bar(`内容区缺这些文字 / Missing in CONTENT: ${[...missing].join(", ")}`);
    else document.querySelector("[data-content-problem]")?.remove();
    window.dispatchEvent(new Event("langchange"));
    window.dispatchEvent(new Event("resize"));
  }

  document.querySelectorAll("[data-lang]").forEach((b) => b.addEventListener("click", () => {
    try { localStorage.setItem("lang", b.dataset.lang); } catch (e) {}
    apply(b.dataset.lang);
  }));
  let saved = null;
  try { saved = localStorage.getItem("lang"); } catch (e) {}
  apply(known(new URLSearchParams(location.search).get("lang")) ?? known(saved) ?? known(content.defaultLang) ?? "en");
})();
