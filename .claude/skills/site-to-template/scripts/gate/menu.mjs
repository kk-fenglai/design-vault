import { LEVELS } from "./limits.mjs";

// Check 14: can visitors open the menu? No browser needed to import this; the page is passed in.

/** A menu button is known by its name: the aria-label, or else its text. */
export const MENU_NAMES = [/^(open|toggle|show|main|site)?\s*(the\s+)?(main|site|mobile)?\s*(menu|navigation)$/i, /^(打开|展开)?(主)?菜单$/];

const mark = (names) => {
  const label = (el) => (el.getAttribute("aria-label") || el.textContent || "").trim();
  const isMenu = (el) => names.some(([source, flags]) => new RegExp(source, flags).test(label(el)));
  document.querySelectorAll("[data-gate-menu]").forEach((el) => el.removeAttribute("data-gate-menu"));
  const buttons = [...document.querySelectorAll("button, [role=button], summary")].filter((el) => isMenu(el) && el.checkVisibility({ opacityProperty: true, visibilityProperty: true }));
  buttons.forEach((el, i) => el.setAttribute("data-gate-menu", String(i)));
  return buttons.map(label);
};
/** Numbers the menu buttons that can be seen now (`data-gate-menu`) and returns their names. */
export const menuButtons = (page) => page.evaluate(mark, MENU_NAMES.map((r) => [r.source, r.flags]));

/**
 * Runs in the page, scrolled to the top. The navigation links a visitor can get at: [{ text, href }].
 * Navigation is what sits in nav or header; a page with neither is judged by all its links outside the footer.
 */
export const navLinks = () => {
  const outside = (el) => !el.closest("footer, [role=contentinfo]");
  const inNav = [...document.querySelectorAll(":is(nav, header, [role=navigation], [role=banner]) a")].filter(outside);
  const semantic = inNav.length > 0;
  const seen = (a) => {
    if (!a.checkVisibility({ opacityProperty: true, visibilityProperty: true })) return false;
    let { left, right, top, bottom } = a.getBoundingClientRect();
    let fixed = false, slides = false;
    for (let el = a.parentElement; el && el !== document.body && el !== document.documentElement; el = el.parentElement) {
      const cs = getComputedStyle(el), r = el.getBoundingClientRect();
      if (/auto|scroll/.test(cs.overflowX) && el.scrollWidth > el.clientWidth + 1) slides = true;
      else if (/hidden|clip/.test(cs.overflowX)) [left, right] = [Math.max(left, r.left), Math.min(right, r.right)];
      if (/hidden|clip/.test(cs.overflowY)) [top, bottom] = [Math.max(top, r.top), Math.min(bottom, r.bottom)];
    }
    for (let el = a; el; el = el.parentElement) if (getComputedStyle(el).position === "fixed") fixed = true;
    if (right - left < 2 || bottom - top < 2 || (!slides && (right <= 0 || left >= innerWidth)) || bottom + scrollY <= 0) return false;
    const x = (Math.max(left, 0) + Math.min(right, innerWidth)) / 2, y = (top + bottom) / 2;
    if (y < 0 || y >= innerHeight) return !fixed;
    if (slides) return true;
    // Closed menus are also hidden with clip-path or pointer-events; hit testing knows. What only covers the link does not matter here.
    return document.elementsFromPoint(x, y).some((el) => a.contains(el));
  };
  return (semantic ? inNav : [...document.querySelectorAll("a")].filter(outside)).filter(seen).map((a) => ({
    text: (a.getAttribute("aria-label") || a.textContent).trim().replace(/\s+/g, " ").slice(0, 40), href: a.getAttribute("href") ?? "", first: a.getBoundingClientRect().top < innerHeight,
  }));
};

/** Names of the links in the first screen of the wide page that lead nowhere on the phone: neither the same text nor the same address is left there. */
export function hiddenNav(wide, phone) {
  const leads = (href) => !["", "#"].includes(href);
  const kept = (a) => phone.some((b) => (a.text && a.text === b.text) || (leads(a.href) && a.href === b.href));
  return [...new Set(wide.filter((a) => a.first && a.text && !kept(a)).map((a) => a.text))];
}

/** One link gone is a button that did not fit; from two on it is a navigation. */
const NAV_LINKS = 2;

/**
 * @param pages { phone, wide }: { names: menu buttons found, broken: what went wrong when they were clicked, links: navLinks() }
 * `skip` means nothing was tested, which is never a pass; whether it stops an upload is LEVELS["menu-not-found"]. `warn` marks what somebody has to look at.
 */
export function menuCheck({ scope = "site", phone, wide }) {
  const check = { id: 14, name: "menu-button" };
  const broken = [...phone.broken, ...wide.broken];
  if (broken.length) return { ...check, pass: false, details: broken };
  const gone = phone.names.length ? [] : hiddenNav(wide.links, phone.links);
  const hidden = gone.length >= NAV_LINKS;
  if (!hidden && phone.names.length + wide.names.length) return { ...check, pass: true, details: [] };
  const list = `${gone.slice(0, 6).map((t) => `「${t}」`).join("")}${gone.length > 6 ? `等 ${gone.length} 个` : ""}`;
  const loud = hidden && scope === "site";
  const why = loud ? `⚠ 要看一下:手机宽度没认出菜单按钮,可是电脑上的导航链接在手机上看不见了:${list}。多半是手机上真的没有菜单,或者按钮的名字不是「Menu」「打开菜单」这类`
    : hidden ? `手机宽度没认出菜单按钮,电脑上看得见的链接在手机上看不见了:${list}`
      : "390 和 1440 宽都没认出菜单按钮,导航链接也没有在手机上藏起来";
  return { ...check, pass: LEVELS["menu-not-found"] !== "block", skip: true, warn: loud, details: [`没跑:${why}`] };
}
