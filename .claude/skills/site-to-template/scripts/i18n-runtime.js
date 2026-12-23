// Older EN / 中文 switch, kept for templates that already use it. New templates use content-runtime.js, where
// editing the English cannot lose the Chinese. Inline this file in a <script> after the page markup,
// right after `const I18N = { zh: { "English text": "中文", ... } };`.
// - Keys are the exact English text of a text node (trimmed, whitespace collapsed), or of an
//   alt / placeholder / aria-label / title attribute, or of document.title.
// - An element with data-zh="…" (and a single text child) uses that instead of the dictionary;
//   use it when the same English text needs different Chinese (e.g. weekday letters T / S).
// - Buttons: any element with data-lang="en" | "zh"; the active one gets aria-pressed="true".
(function () {
  const dict = (typeof I18N !== "undefined" && I18N.zh) || {};
  const norm = (s) => s.trim().replace(/\s+/g, " ");
  const texts = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let n;
  while ((n = walker.nextNode())) {
    const el = n.parentElement;
    if (!el || /^(SCRIPT|STYLE|NOSCRIPT)$/.test(el.tagName) || el.closest("[data-lang]")) continue;
    const key = norm(n.nodeValue);
    if (!key) continue;
    const zh = el.hasAttribute("data-zh") ? el.getAttribute("data-zh") : dict[key];
    if (zh == null) continue;
    const lead = n.nodeValue.match(/^\s*/)[0];
    const trail = n.nodeValue.match(/\s*$/)[0];
    texts.push({ n, en: n.nodeValue, zh: lead + zh + trail });
  }
  const attrs = [];
  document.querySelectorAll("[alt],[placeholder],[aria-label],[title]").forEach((el) => {
    if (el.closest("[data-lang]")) return;
    ["alt", "placeholder", "aria-label", "title"].forEach((a) => {
      const v = el.getAttribute(a);
      if (v && dict[norm(v)] != null) attrs.push({ el, a, en: v, zh: dict[norm(v)] });
    });
  });
  const title = { en: document.title, zh: dict[norm(document.title)] };

  function apply(lang) {
    const zh = lang === "zh";
    texts.forEach((t) => (t.n.nodeValue = zh ? t.zh : t.en));
    attrs.forEach((t) => t.el.setAttribute(t.a, zh ? t.zh : t.en));
    if (title.zh) document.title = zh ? title.zh : title.en;
    document.documentElement.lang = zh ? "zh-CN" : "en";
    document.querySelectorAll("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    try { localStorage.setItem("lang", lang); } catch (e) {}
    window.dispatchEvent(new Event("resize"));
  }

  document.querySelectorAll("[data-lang]").forEach((b) => b.addEventListener("click", () => apply(b.dataset.lang)));
  let saved = "en";
  try { saved = localStorage.getItem("lang") === "zh" ? "zh" : "en"; } catch (e) {}
  const asked = new URLSearchParams(location.search).get("lang");
  if (asked === "zh" || asked === "en") saved = asked;
  apply(saved);
})();
