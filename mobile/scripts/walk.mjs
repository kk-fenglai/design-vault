// Walks the web build of the app against a fake API whose failures can be switched on. No keys, no real server.
//   EXPO_PUBLIC_API_BASE=http://127.0.0.1:4599 npx expo export --platform web && node scripts/walk.mjs dist <screenshot folder> [step numbers, like 21,22]
// The browser comes from the template checks: run npm ci in .claude/skills/site-to-template/scripts first.
import fs from 'node:fs';
import { launch } from '../../.claude/skills/site-to-template/scripts/gate/launch.mjs';
import { messages as site } from '../../src/lib/i18n.ts';
import { SCOPE_CATEGORIES } from '../../src/lib/types.ts';
import { item, LICENSED, SAMPLE, SESSION, start, stayLocal } from './fake-api.mjs';

const [dist, out, only] = process.argv.slice(2);
fs.mkdirSync(out, { recursive: true });
const api = await start(dist);
const { base, state, calls } = api;
const PHONE = { width: 390, height: 844 };
const browser = await launch();
const context = await browser.newContext({ viewport: PHONE, locale: 'en-US', permissions: ['clipboard-read', 'clipboard-write'] });
await stayLocal(context);
const page = await context.newPage();
page.setDefaultTimeout(8000);

let failed = 0;
/** Every step starts with a fresh server and a fresh phone: welcome passed, English, signed in or not. */
async function step(name, fn, { signedIn = false, welcomed = true, lang = 'en' } = {}) {
  if (only && !only.split(',').includes(name.split(' ')[0])) return;
  const t = Date.now();
  try {
    api.reset();
    await page.setViewportSize(PHONE);
    await page.goto(`${base}/files/blank`);
    await page.evaluate(([session, passed, lang]) => {
      localStorage.clear();
      localStorage.setItem('dv.lang', lang);
      if (passed) localStorage.setItem('dv.welcomed', 'true');
      if (session) localStorage.setItem('dv.session', session);
    }, [signedIn ? JSON.stringify(SESSION) : null, welcomed, lang]);
    await fn();
    console.log('ok  ', name, `${Date.now() - t}ms`);
  } catch (e) {
    failed++;
    console.log('FAIL', name, e.message.split('\n')[0]);
  }
  await shot(name.split(' ')[0]).catch(() => {});
}
const shot = (file) => page.screenshot({ path: `${out}/${file}.png` });
/** The screens scroll inside themselves, so a full-page screenshot needs a window as tall as the longest of them. */
const showWhole = async () => {
  const height = await page.evaluate(() => Math.max(...[...document.querySelectorAll('#root *')].filter((el) => el.clientHeight && getComputedStyle(el).overflowY === 'auto').map((el) => el.scrollHeight + innerHeight - el.clientHeight), innerHeight));
  await page.setViewportSize({ width: page.viewportSize().width, height: Math.min(height, 9000) });
};
const open = (p) => page.goto(base + p);
const text = (s) => page.getByText(s, { exact: false }).filter({ visible: true }).first();
const id = (s) => page.getByTestId(s).filter({ visible: true }).first();
const see = (s) => text(s).waitFor();
const shows = (s) => id(s).waitFor();
const gone = (s) => text(s).waitFor({ state: 'hidden' });
const tap = (s) => id(s).click();
const button = (s) => page.getByRole('button', { name: s, exact: true }).filter({ visible: true }).first().click();
/** The page underneath stays in the document, so a name both pages use needs the last one. */
const topButton = (s) => page.getByRole('button', { name: s, exact: true }).filter({ visible: true }).last().click();
const tab = (name) => page.getByRole('tab', { name }).click();
const cache = () => page.evaluate(() => localStorage.getItem('dv.itemsCache'));
const copied = () => page.evaluate(() => navigator.clipboard.readText());
const same = (got, want, what) => {
  if (JSON.stringify(got) !== JSON.stringify(want)) throw Error(`${what}: ${JSON.stringify(got)}, expected ${JSON.stringify(want)}`);
};
const at = async (path) => {
  await page.waitForURL((u) => u.pathname === path);
};
const onlyFromList = async (path) => {
  await open('/');
  await see('Template aaa');
  state.net = 'offline';
  await page.evaluate(() => localStorage.removeItem('dv.itemsCache'));
  await open(path);
};
const fillSignup = async ({ invite = '', email = 'test@gmail.com' } = {}) => {
  await id('su-email').fill(email);
  await id('su-pass').fill('test1234');
  if (invite) await id('su-invite').fill(invite);
};
const typeCode = () => id('code-input').fill('123456');
const COOLDOWN = { error: 'A code was just sent.', code: 'codeCooldown' };

await step('01 first load', async () => { await open('/'); await see('Template aaa'); });
await step('02 list cut off keeps cache and says offline', async () => { await open('/'); await see('Template aaa'); const good = await cache(); state.net = 'cut'; await open('/'); await see('Offline.'); await see('Template aaa'); same(await cache(), good, 'cache'); });
await step('03 slow network shows cache at once, then updates', async () => { await open('/'); await see('Template aaa'); state.slow = 3000; state.list = [...state.list, item('ccc', '03')]; const t = Date.now(); await open('/'); await see('Template aaa'); if (Date.now() - t > 2900) throw Error('waited for network'); await see('Template ccc'); });
await step('04 detail offline from list shows retry', async () => { await open('/'); await see('Template aaa'); state.net = 'offline'; await open('/t/aaa'); await see('Template aaa'); await see('Could not reach the server'); });
await step('05 retry after network returns gives unlock', async () => { await open('/'); await see('Template aaa'); state.net = 'offline'; await open('/t/aaa'); await shows('access-retry'); state.net = 'ok'; await tap('access-retry'); await shows('unlock'); });
await step('06 detail with nothing cached shows retry, retry works', async () => { await onlyFromList('/t/aaa'); await see('Could not load templates'); state.net = 'ok'; await text('Try again').click(); await shows('unlock'); });
await step('07 preview with nothing cached shows retry, retry works', async () => { await onlyFromList('/preview/aaa'); await see('Could not load templates'); state.net = 'ok'; await text('Try again').click(); await page.locator('iframe').waitFor(); });
await step('08 old broken cache "null" does not crash', async () => { state.net = 'offline'; await page.evaluate(() => localStorage.setItem('dv.itemsCache', 'null')); await open('/'); await see('Could not load templates'); });
await step('09 wrong password stays on the form', async () => { await open('/login'); await id('li-email').fill('test@gmail.com'); await id('li-pass').fill('nope-nope'); await tap('li-go'); await see('Wrong email or password'); });
await step('10 login', async () => { await open('/login'); await id('li-email').fill('test@gmail.com'); await id('li-pass').fill('right-pass'); await tap('li-go'); await see('Template aaa'); await tab(/Profile/); await shows('member-card'); });
await step('11 dead login found by unlock: notice and guest profile', async () => { await open('/t/aaa'); await tap('unlock'); await shows('unlock-yes'); state.dead = true; await tap('unlock-yes'); await see('You are no longer logged in'); if (await page.evaluate(() => localStorage.getItem('dv.session'))) throw Error('session kept'); await page.getByLabel('Back').click(); await tab(/Profile/); await see('Guest'); }, { signedIn: true });
await step('13 a render error shows the fallback, retry returns to Home', async () => { state.poison = true; await open('/t/aaa'); await see('Something went wrong in the app'); state.poison = false; await page.getByText('Try again', { exact: true }).click(); await see('Surprise me'); await see('Template aaa'); await gone('Something went wrong'); });
await step('14 fallback in Chinese', async () => { state.poison = true; await open('/t/aaa'); await see('App 出错了'); }, { lang: 'zh' });

await step('15 two taps on confirm send one request', async () => { await open('/t/aaa'); await tap('unlock'); await shows('unlock-yes'); state.slow = 500; await id('unlock-yes').evaluate((b) => { b.click(); b.click(); }); await shows('copy-prompt'); same(calls('/api/unlock').length, 1, 'unlock requests'); }, { signedIn: true });
await step('16 login leaves the form before the account is read', async () => { state.accountSlow = 6000; await open('/login'); await id('li-email').fill('test@gmail.com'); await id('li-pass').fill('right-pass'); const t = Date.now(); await tap('li-go'); await see('Surprise me'); if (Date.now() - t > 4000) throw Error('waited for the account'); });
await step('17 a new account from the first welcome screen goes from the code straight to onboarding', async () => { state.accountSlow = 6000; await open('/'); await button('Sign up with email'); await fillSignup(); await tap('su-go'); await shows('code-input'); const t = Date.now(); await typeCode(); await see('What do you build most?'); if (Date.now() - t > 4000) throw Error('waited for the account'); await page.waitForTimeout(500); await at('/onboarding'); }, { welcomed: false });
await step('18 sign-up during the cooldown goes to the code page with everything filled in', async () => { state.codeError = COOLDOWN; await open('/signup'); await fillSignup({ invite: 'GOODCODE' }); await tap('su-go'); await see('The code we already sent to test@gmail.com still works'); await typeCode(); await see('What do you build most?'); const { email, password, invite, code } = calls('/api/auth/verify')[0].body; same({ email, password, invite, code }, { email: 'test@gmail.com', password: 'test1234', invite: 'GOODCODE', code: '123456' }, 'fields'); });
await step('19 a website without error names keeps the message on the form', async () => { state.codeError = { error: COOLDOWN.error }; await open('/signup'); await fillSignup(); await tap('su-go'); await see(COOLDOWN.error); await at('/signup'); });
await step('20 a dead code is not called working, and the cooldown then stays on the form', async () => { state.codeError = COOLDOWN; state.verifyError = { error: 'This code has expired.', code: 'codeExpired' }; await open('/signup'); await fillSignup(); await tap('su-go'); await see('still works'); await typeCode(); await see('This code has expired.'); await gone('still works'); await button('Change it'); await tap('su-go'); await see(COOLDOWN.error); await at('/signup'); });

await step('21 unlocking asks first; cancel sends nothing and spends nothing', async () => { await open('/t/aaa'); await tap('unlock'); await see('Use it on "Template aaa"?'); await see("it can't be moved"); await tap('unlock-no'); await shows('unlock'); await page.waitForTimeout(300); same([calls('/api/unlock').length, state.account.freeItemId], [0, null], 'requests, spent on'); }, { signedIn: true });
await step('22 an unlock whose answer got lost shows as unlocked', async () => { state.loseUnlock = true; await open('/t/aaa'); await tap('unlock'); await tap('unlock-yes'); await shows('copy-prompt'); await see('Unlocked'); await gone('already used on another'); same(calls('/api/unlock').length, 1, 'unlock requests'); }, { signedIn: true });
await step('23 the same with the network still down: retry shows it unlocked and spends nothing more', async () => { state.loseUnlock = 'andOffline'; await open('/t/aaa'); await tap('unlock'); await tap('unlock-yes'); await shows('access-retry'); await gone('already used on another'); state.net = 'ok'; await tap('access-retry'); await shows('copy-prompt'); same([calls('/api/unlock').length, state.account.freeItemId], [1, 'aaa'], 'requests, spent on'); }, { signedIn: true });
await step('24 with the free unlock spent there is an invite link instead of an unlock button', async () => { state.account.freeItemId = 'bbb'; await open('/t/aaa'); await see('already used on another template'); if (await id('unlock').isVisible()) throw Error('unlock still offered'); await tap('copy-invite'); await see('Invite link copied'); same(await copied(), 'https://design-vault-chi.vercel.app/?ref=ABCDEFGH', 'copied'); await tap('used-item'); await at('/t/bbb'); }, { signedIn: true });
await step('25 the template the free unlock went to was taken down', async () => { state.account.freeItemId = 'gone'; await open('/t/aaa'); await see('That template has been taken down.'); }, { signedIn: true });
await step('26 a phone that still believes it has the free unlock learns better', async () => { await open('/t/aaa'); await tap('unlock'); state.account.freeItemId = 'bbb'; await tap('unlock-yes'); await see('Your free unlock has already been used'); await shows('copy-invite'); }, { signedIn: true });

const fromTemplate = async (how) => { await open('/'); await text('Template aaa').click(); await at('/t/aaa'); await tap('unlock'); await button(how); };
const backOnTemplate = async () => { await at('/t/aaa'); await see('Use my free unlock'); await page.getByLabel('Back').filter({ visible: true }).click(); await see('Surprise me'); await at('/'); };
await step('27 password login returns to the template, and Back from there goes Home', async () => { await fromTemplate('Log in with email'); await id('li-email').fill('test@gmail.com'); await id('li-pass').fill('right-pass'); await tap('li-go'); await backOnTemplate(); });
await step('28 code login returns to the template', async () => { state.isNew = false; await fromTemplate('Log in with email'); await id('li-email').fill('test@gmail.com'); await text('Forgot password?').click(); await typeCode(); await backOnTemplate(); });
await step('29 sign-up returns to the template without onboarding', async () => { await fromTemplate('Sign up with email'); await fillSignup(); await tap('su-go'); await typeCode(); await backOnTemplate(); });
await step('30 an address in the login link is ignored', async () => { for (const bad of ['https://evil.example', '//evil.example', '/profile']) { await page.evaluate(() => localStorage.removeItem('dv.session')); await open(`/login?item=${encodeURIComponent(bad)}`); await id('li-email').fill('test@gmail.com'); await id('li-pass').fill('right-pass'); await tap('li-go'); await see('Surprise me'); same(new URL(page.url()).href, `${base}/`, bad); } });
await step('31 welcome opened from a template goes back to it', async () => { for (const leave of ['Back', 'Browse first']) { await open('/'); await text('Template aaa').click(); await tap('unlock'); await see('Browse first'); await topButton(leave); await at('/t/aaa'); await shows('unlock'); } });
await step('32 the first welcome screen has no way back', async () => { await open('/'); await see('Browse first'); same(await page.getByLabel('Back').filter({ visible: true }).count(), 0, 'back buttons'); await button('Browse first'); await see('Surprise me'); }, { welcomed: false });

await step('33 template emails are off unless ticked', async () => { await open('/signup'); await fillSignup(); await tap('su-go'); await typeCode(); await see('What do you build most?'); same(calls('/api/auth/verify')[0].body.marketing, false, 'untouched'); await page.evaluate(() => localStorage.removeItem('dv.session')); await open('/signup'); await fillSignup(); await tap('su-mail'); await tap('su-go'); await typeCode(); await see('What do you build most?'); same(calls('/api/auth/verify')[1].body.marketing, true, 'ticked'); });
await step('34 a pasted invite link becomes its code', async () => { await open('/signup'); await fillSignup({ invite: 'https://design-vault-chi.vercel.app/?ref=GOODCODE&lang=zh' }); same(await id('su-invite').inputValue(), 'GOODCODE', 'field'); await tap('su-go'); await shows('code-input'); same(calls('/api/auth/code')[0].body, { email: 'test@gmail.com', mode: 'signup', invite: 'GOODCODE' }, 'sent'); });
await step('35 a wrong invite code is reported before a code is sent', async () => { await open('/signup'); await fillSignup({ invite: 'BADCODE2' }); await tap('su-go'); await see("That invite code doesn't exist."); await at('/signup'); });
await step('36 going back to change something keeps the code that was sent', async () => { await open('/signup'); await fillSignup(); await tap('su-go'); await see('6-digit code we sent to'); await button('Change it'); await id('su-invite').fill('GOODCODE'); await tap('su-go'); await see('The code we already sent to test@gmail.com still works'); same(calls('/api/auth/code').map((c) => c.body.haveCode ?? false), [false, true], 'haveCode'); });
await step('37 signing up with an address that has an account says so, then goes on', async () => { state.isNew = false; await open('/signup'); await fillSignup(); await tap('su-go'); await typeCode(); await see('This email already has an account'); await see("the one you just entered wasn't saved"); await tap('exists-continue'); await see('Surprise me'); });
await step('38 from that notice to Profile, or back to the template', async () => { state.isNew = false; await fromTemplate('Sign up with email'); await fillSignup(); await tap('su-go'); await typeCode(); await tap('exists-continue'); await backOnTemplate(); await page.evaluate(() => localStorage.removeItem('dv.session')); await open('/signup'); await fillSignup(); await tap('su-go'); await typeCode(); await tap('exists-profile'); await shows('member-card'); });
const opens = async (label) => { const [popup] = await Promise.all([page.waitForEvent('popup'), page.getByRole('link', { name: label, exact: true }).filter({ visible: true }).first().click()]); await popup.waitForURL(/^https/); const url = popup.url(); await popup.close(); return url.replace('https://design-vault-chi.vercel.app', ''); };
await step('39 code login says it creates an account, with terms and privacy in the language of the app', async () => { await open('/login'); await id('li-email').fill('test@gmail.com'); await text('忘记密码').click(); await see('如果这个邮箱还没注册过，验证通过后会直接创建账号。'); await see('继续即表示你已阅读'); same([await opens('隐私说明'), await opens('使用条款')], ['/privacy?lang=zh', '/terms?lang=zh'], 'links'); }, { lang: 'zh' });
for (const [lang, signup, profile] of [['en', '46', '47'], ['zh', '48', '49']]) {
  const named = async (terms, privacy) => {
    same([await opens(terms), await opens(privacy)], [`/terms?lang=${lang}`, `/privacy?lang=${lang}`], 'links');
    await page.getByRole('link', { name: terms, exact: true }).filter({ visible: true }).evaluate((link) => link.scrollIntoView({ block: 'center' }));
  };
  await step(`${signup} sign-up names the terms and the privacy notice like the website, ${lang}`, async () => { await open('/signup'); await named(site[lang].login.terms, site[lang].login.privacy); }, { lang });
  await step(`${profile} Profile names them like the website, ${lang}`, async () => { await open('/profile'); await named(site[lang].terms.title, site[lang].privacy.title); }, { lang });
}

let clockOn = false;
const clock = async () => { if (!clockOn) await page.clock.install(); clockOn = true; };
await step('40 an account that cannot be read says so on Profile and on a template, and retry works', async () => { state.accountDown = true; await open('/profile'); await see("Couldn't load your account"); state.accountDown = false; await tap('account-retry'); await shows('member-card'); await page.evaluate(() => localStorage.removeItem('dv.account')); state.accountDown = true; await open('/t/aaa'); await see("Couldn't load your account"); if (await id('unlock').isVisible()) throw Error('free unlock offered'); state.accountDown = false; await tap('account-retry'); await see('Use my free unlock'); }, { signedIn: true });
await step('41 a friend signed up while the app was in the background', async () => { await clock(); await open('/profile'); await shows('member-card'); await see('1 of 1 signup needed'); Object.assign(state.account, { unlockedAll: true, invited: 1 }); const away = () => page.evaluate(() => { for (const v of ['hidden', 'visible']) { Object.defineProperty(document, 'visibilityState', { value: v, configurable: true }); document.dispatchEvent(new Event('visibilitychange')); } }); const before = calls('/api/account').length; await away(); same(calls('/api/account').length, before, 'asked again at once'); await page.clock.fastForward(31_000); await away(); await see('A friend signed up. Everything is unlocked.'); }, { signedIn: true });
await step('42 opening Profile again asks again', async () => { await clock(); await open('/profile'); await shows('member-card'); Object.assign(state.account, { unlockedAll: true, invited: 1 }); await tab(/Home/); await page.clock.fastForward(31_000); await tab(/Profile/); await see('A friend signed up. Everything is unlocked.'); }, { signedIn: true });
await step('43 a license exception is shown and goes along with everything copied', async () => { state.list = [item(LICENSED, '05'), ...state.list]; state.account.unlockedAll = true; await open(`/t/${LICENSED}`); await shows('license'); await see('Personal & learning use only'); await see('Sen Zheng'); await tap('copy-prompt'); await see('Prompt copied'); const prompt = await copied(); await tap('copy-source'); await see('Source code copied'); for (const got of [prompt, await copied(), await id('prompt-text').innerText()]) if (!got.includes('Personal & learning use only')) throw Error(`copied without the restriction: ${got}`); }, { signedIn: true });
await step('44 downloads are pointed to the website, only where there are any', async () => { state.list = [item(SAMPLE, '05'), ...state.list]; await open('/t/aaa'); await see('log in to the website with the same account'); await open(`/t/${SAMPLE}`); await see('go to the website.'); await open('/t/snip'); await see('Sign up free with your email'); same(await text('To download files').count(), 0, 'download note'); });
await step('45 the welcome screen gives way to Home once signed in', async () => { await open('/welcome'); await see('Surprise me'); await at('/'); }, { signedIn: true });

const search = (q) => page.getByLabel('Search templates…').filter({ visible: true }).fill(q);
await step('50 search finds words that stand apart, and words of the description', async () => { state.list = [...state.list, item('ddd', '04', { title: 'Coffee, dark roast', titleZh: '深烘咖啡', scope: 'site', category: '餐饮' }), item('eee', '05', { description: 'Warm paper lanterns' })]; await open('/'); await search('dark coffee'); await see('Coffee, dark roast'); await gone('Template aaa'); await search('lanterns'); await see('Template eee'); await gone('Coffee, dark roast'); });
await step('51 a search with no exact match says what is listed instead; one with no match suggests a category', async () => { state.list = [item('fff', '06', { title: 'Plans', category: '价格表' }), item('ggg', '07', { title: 'Candles', scope: 'site', category: '电商' })]; await open('/'); await search('e-commerce pricing'); await see('exact matches'); await see('Plans'); await see('Candles'); await shot('51-no-exact-match'); await search('florist'); await see('No matching templates. Try these categories'); await shot('51-no-match'); await button('E-commerce'); await see('Candles'); await gone('Plans'); });

await step('52 the heart is named after its state', async () => { await open('/t/aaa'); await button('Save'); await see('Saved to this phone'); await button('Saved'); await see('Removed from saved'); await page.getByRole('button', { name: 'Save', exact: true }).waitFor(); });

const dots = () => page.getByLabel('new', { exact: true }).filter({ visible: true }).count();
const dotsAre = async (n, when) => { await see('Every template as it is published.'); await page.waitForTimeout(300); same(await dots(), n, `dots ${when}`); };
await step('58 dots on New stay after opening a template, and are gone after another tab', async () => { await page.evaluate(() => localStorage.setItem('dv.newLastSeen', '2026-11-01T00:00:00.000Z')); state.list = [item('aaa', '01'), item('bbb', '02'), item('ccc', '03')]; await open('/'); await see('Template ccc'); await tab(/New/); await dotsAre(2, 'on the first visit'); await text('Template ccc').click(); await at('/t/ccc'); await page.getByLabel('Back').filter({ visible: true }).click(); await at('/new'); await dotsAre(2, 'back from a template'); await tab(/Home/); await tab(/New/); await dotsAre(0, 'back from another tab'); state.list = [...state.list, item('ddd', '04')]; await open('/new'); await see('Template ddd'); await dotsAre(1, 'for a later template'); });

/** Browsers have no text size setting, so this multiplies every font size that follows it by the iPhone's largest (3.1). It shows boxes that do not grow, not how iOS lays them out. Only the bottom tab bar, whose tabs are links, has a limit in the app and is left out. */
const enlarge = () => page.evaluate(() => {
  const own = (el) => [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
  const texts = [...document.querySelectorAll('#root *')].filter((el) => (own(el) || el.tagName === 'INPUT') && !el.closest('a[role="tab"], [data-testid="avatar-initial"]'));
  const sizes = texts.map((el) => [el, parseFloat(getComputedStyle(el).fontSize), parseFloat(getComputedStyle(el).lineHeight)]);
  for (const [el, size, line] of sizes) Object.assign(el.style, { fontSize: `${size * 3.1}px`, ...(line && { lineHeight: `${line * 3.1}px` }) });
  return texts.flatMap((el) => {
    const box = el.closest('[role="button"], [role="checkbox"], [role="radio"], [role="link"], [role="tab"], button, a');
    let row = el.closest('[role="tab"]')?.parentElement;
    while (row && getComputedStyle(row).overflowX !== 'auto') row = row.parentElement;
    const t = el.getBoundingClientRect();
    const low = [box, row].filter((b) => b && b !== el).map((b) => b.getBoundingClientRect()).find((b) => t.height && (t.top < b.top - 1 || t.bottom > b.bottom + 1));
    return [
      ...(low ? [`${el.textContent} ${Math.round(t.height)} in ${Math.round(low.height)}`] : []),
      ...(row && t.width > row.clientWidth ? [`${el.textContent} ${Math.round(t.width)} wide in ${row.clientWidth}`] : []),
    ];
  });
});
/** Text wider than the box it belongs to runs over its neighbour or off the card. */
const wide = (boxes) => page.evaluate((boxes) => [...document.querySelectorAll(boxes)].flatMap((box) => [...box.querySelectorAll('*')].filter((el) => el.getBoundingClientRect().right > box.getBoundingClientRect().right + 1 || el.getBoundingClientRect().left < box.getBoundingClientRect().left - 1).map((el) => el.textContent)), boxes);
const squeezed = () => page.evaluate(() => [...document.querySelectorAll('#root svg[width]')].filter((el) => el.clientWidth && Math.abs(parseFloat(getComputedStyle(el).width) - Number(el.getAttribute('width'))) > 0.5).map((el) => `${getComputedStyle(el).width} of ${el.getAttribute('width')}`));
const fitsAtLargest = async () => { const cut = await enlarge(); const over = await wide('[data-testid^="stat-"], [data-testid="copy-invite"]'); const thin = await squeezed(); await showWhole(); same(cut, [], 'cut off'); same(thin, [], 'squeezed icons'); same(over, [], 'wider than its box'); };
for (const [n, path, ready, options] of [
  ['53', '/', () => text('aaa').waitFor()],
  ['54', '/profile', () => shows('member-card'), { signedIn: true }],
  ['55', '/t/aaa', () => shows('unlock'), { signedIn: true }],
  ['56', '/signup', () => shows('su-go')],
  ['57', '/onboarding', () => shows('ob-next'), { signedIn: true }],
]) for (const lang of ['en', 'zh']) await step(`${n}-${lang} the largest text size fits its buttons on ${path}`, async () => { await open(path); await ready(); await fitsAtLargest(); }, { lang, ...options });
/** Selected is the widest a category gets, because it turns semibold. 375 is the narrowest iPhone at its normal display size. */
const pickWidestCategory = () => page.evaluate(() => [...document.querySelectorAll('[role="tab"]:not(a)')].filter((el) => !el.closest('[role="tablist"]')).reduce((a, b) => (b.offsetWidth > a.offsetWidth ? b : a)).click());
for (const [i, scope] of ['section', 'site', 'inner'].entries()) for (const lang of ['en', 'zh']) await step(`${61 + i}-${lang} the largest text size fits every category of ${scope} on Home`, async () => { state.list = SCOPE_CATEGORIES[scope].map((category, n) => item(`c${n}`, '01', { scope, category })); await page.setViewportSize({ width: 375, height: 812 }); await open('/'); await see('c0'); await page.getByRole('tablist').getByRole('tab').nth(i + 1).click(); await pickWidestCategory(); await fitsAtLargest(); }, { lang });

const LONG = { title: 'Treadwell · Colour-Block Photo Archive with Looping Stair Columns', titleZh: 'Treadwell · 循环阶梯列的撞色摄影档案馆整站' };
await step('59 long titles are shown whole on New and under similar templates', async () => { state.list = [item('aaa', '01'), item('long', '05', LONG), item('ccc', '04')]; await open('/new'); await see(LONG.title); await shot('59-new'); await open('/t/aaa'); await see(LONG.title); const cut = await page.getByText(LONG.title).filter({ visible: true }).evaluateAll((all) => all.filter((el) => el.scrollHeight > el.clientHeight + 1).length); same(cut, 0, 'cut titles'); await text(LONG.title).evaluate((el) => el.scrollIntoView({ block: 'center' })); });
for (const lang of ['en', 'zh']) await step(`60-${lang} settings stay on one line at the normal text size`, async () => { await open('/profile'); await shows('member-card'); for (const row of ['emails', 'push-alerts', 'lang']) { const height = await id(row).evaluate((el) => el.parentElement.getBoundingClientRect().height); if (height > 70) throw Error(`${row} is ${height} high`); } await showWhole(); }, { signedIn: true, lang });

await browser.close();
api.close();
console.log(failed ? `${failed} FAILED` : 'ALL OK');
process.exit(failed ? 1 : 0);
