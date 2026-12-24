// Walks the web build of the app against a fake API whose failures can be switched on. No keys, no real server.
//   EXPO_PUBLIC_API_BASE=http://127.0.0.1:4599 npx expo export --platform web && node scripts/walk.mjs dist <screenshot folder>
// The browser comes from the template checks: run npm ci in .claude/skills/site-to-template/scripts first.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { launch } from '../../.claude/skills/site-to-template/scripts/gate/launch.mjs';

const [dist, out] = process.argv.slice(2);
fs.mkdirSync(out, { recursive: true });
const it = (id, day) => ({ id, title: `Template ${id}`, description: 'd', scope: 'section', category: 'FAQ', tags: ['x'], kind: 'html', status: 'published', featured: false, views: 1, createdAt: `2026-11-${day}T00:00:00.000Z`, hasPrompt: true, hasSource: true, entry: 'index.html' });
let list = [it('aaa', '01'), it('bbb', '02')];
let mode = 'ok', dead = false, slow = 0, slowAccount = 0, cooldown = null, verify = null, poison = false, unlocks = 0, verified = null;
const json = (res, status, body) => { res.writeHead(status, { 'content-type': 'application/json' }); res.end(JSON.stringify(body)); };
const server = http.createServer(async (req, res) => {
  const u = new URL(req.url, 'http://x');
  if (u.pathname.startsWith('/files/')) return res.end('<h1>preview</h1>');
  if (!u.pathname.startsWith('/api/')) {
    const f = path.join(dist, u.pathname);
    const file = fs.existsSync(f) && fs.statSync(f).isFile() ? f : [`${f}.html`, path.join(dist, 'index.html'), path.join(dist, '+not-found.html')].find((x) => fs.existsSync(x));
    res.writeHead(200, { 'content-type': file.endsWith('.js') ? 'text/javascript' : file.endsWith('.css') ? 'text/css' : file.endsWith('.html') ? 'text/html' : 'application/octet-stream' });
    return fs.createReadStream(file).pipe(res);
  }
  if (slow) await new Promise((r) => setTimeout(r, slow));
  if (mode === 'offline') return req.socket.destroy();
  if (mode === 'cut') { res.writeHead(200, { 'content-type': 'application/json', 'content-length': 9999 }); res.write('[{"id":"a'); return setTimeout(() => res.destroy(), 80); }
  const signed = req.headers.authorization && !dead;
  if (u.pathname === '/api/items') return json(res, 200, list);
  if (u.pathname === '/api/auth/login') { let b = ''; for await (const c of req) b += c; return JSON.parse(b).password === 'right-pass' ? json(res, 200, { ok: true, token: 'tok', expiresAt: '2099-01-01T00:00:00.000Z' }) : json(res, 401, { error: 'Wrong email or password' }); }
  if (u.pathname === '/api/auth/code' && cooldown) return json(res, 429, cooldown);
  if (u.pathname === '/api/auth/verify') { let b = ''; for await (const c of req) b += c; if (verify) return json(res, 400, verify); verified = JSON.parse(b); }
  if (u.pathname === '/api/auth/verify') return json(res, 200, { ok: true, token: 'tok', expiresAt: '2099-01-01T00:00:00.000Z', isNew: true });
  if (u.pathname === '/api/unlock') unlocks++;
  if (u.pathname === '/api/account' && slowAccount) await new Promise((r) => setTimeout(r, slowAccount));
  if (u.pathname === '/api/account' || u.pathname === '/api/unlock') return signed ? json(res, 200, { ok: true, email: 'test@gmail.com', inviteCode: 'ABCDEFGH', invited: 0, unlockedAll: false, freeItemId: null, marketing: false, hasPassword: true, isAdmin: false, createdAt: null }) : json(res, 401, { error: 'Log in first' });
  const m = u.pathname.match(/^\/api\/items\/(\w+)$/); const found = m && list.find((i) => i.id === m[1]);
  if (m) return found ? json(res, 200, { ...found, tags: poison ? 'broken' : found.tags, locked: true }) : json(res, 404, { error: 'gone' });
  json(res, 200, { ok: true });
});
await new Promise((r) => server.listen(4599, '127.0.0.1', r));
const browser = await launch();
const base = 'http://127.0.0.1:4599'; let failed = 0;
const page = await (await browser.newContext({ viewport: { width: 390, height: 844 }, locale: 'en-US' })).newPage();
page.setDefaultTimeout(8000);
const see = (text) => page.getByText(text, { exact: false }).filter({ visible: true }).first().waitFor();
const gone = (text) => page.getByText(text, { exact: false }).filter({ visible: true }).first().waitFor({ state: 'hidden' });
const step = async (name, fn) => { const t = Date.now(); try { await fn(); console.log('ok  ', name, `${Date.now() - t}ms`); } catch (e) { failed++; console.log('FAIL', name, e.message.split('\n')[0]); } await page.screenshot({ path: `${out}/${name.split(' ')[0]}.png` }).catch(() => {}); };
const cache = () => page.evaluate(() => localStorage.getItem('dv.itemsCache'));
await page.goto(base); await page.evaluate(() => { localStorage.setItem('dv.welcomed', 'true'); localStorage.setItem('dv.lang', 'en'); });

await step('01 first load', async () => { await page.goto(base); await see('Template aaa'); });
const good = await cache();
await step('02 list cut off keeps cache and says offline', async () => { mode = 'cut'; await page.goto(base); await see('Offline.'); await see('Template aaa'); if ((await cache()) !== good) throw Error('cache changed'); });
await step('03 slow network shows cache at once, then updates', async () => { mode = 'ok'; slow = 3000; list = [...list, it('ccc', '03')]; const t = Date.now(); await page.goto(base); await see('Template aaa'); if (Date.now() - t > 2900) throw Error('waited for network'); await see('Template ccc'); slow = 0; });
await step('04 detail offline from list shows retry', async () => { mode = 'offline'; await page.goto(`${base}/t/aaa`); await see('Template aaa'); await see('Could not reach the server'); });
await step('05 retry after network returns gives unlock', async () => { mode = 'ok'; await page.getByTestId('access-retry').click(); await page.getByTestId('unlock').waitFor(); });
await step('06 detail with nothing cached shows retry, retry works', async () => { mode = 'offline'; await page.evaluate(() => localStorage.removeItem('dv.itemsCache')); await page.goto(`${base}/t/aaa`); await see('Could not load templates'); mode = 'ok'; await page.getByText('Try again', { exact: true }).click(); await page.getByTestId('unlock').waitFor(); });
await step('07 preview with nothing cached shows retry, retry works', async () => { mode = 'offline'; await page.evaluate(() => localStorage.removeItem('dv.itemsCache')); await page.goto(`${base}/preview/aaa`); await see('Could not load templates'); mode = 'ok'; await page.getByText('Try again', { exact: true }).click(); await page.locator('iframe').waitFor(); });
await step('08 old broken cache "null" does not crash', async () => { mode = 'offline'; await page.evaluate(() => localStorage.setItem('dv.itemsCache', 'null')); await page.goto(base); await see('Could not load templates'); mode = 'ok'; });
await step('09 wrong password stays on the form', async () => { await page.goto(`${base}/login`); await page.getByTestId('li-email').fill('test@gmail.com'); await page.getByTestId('li-pass').fill('nope-nope'); await page.getByTestId('li-go').click(); await see('Wrong email or password'); });
await step('10 login', async () => { await page.getByTestId('li-pass').fill('right-pass'); await page.getByTestId('li-go').click(); await see('Template aaa'); await page.getByText('Profile').click(); await page.getByTestId('member-card').waitFor(); });
await step('11 dead login found by unlock: notice and guest profile', async () => { await page.goto(`${base}/t/aaa`); await page.getByTestId('unlock').waitFor(); await page.waitForTimeout(500); dead = true; await page.getByTestId('unlock').click(); await see('You are no longer logged in'); if (await page.evaluate(() => localStorage.getItem('dv.session'))) throw Error('session kept'); });
await step('12 profile shows guest', async () => { await page.getByLabel('Back').click(); await page.getByText('Profile').click(); await see('Guest'); });
await step('13 a render error shows the fallback, retry returns to Home', async () => { poison = true; await page.goto(`${base}/t/aaa`); await see('Something went wrong in the app'); poison = false; await page.getByText('Try again', { exact: true }).click(); await see('Surprise me'); await see('Template aaa'); await gone('Something went wrong'); });
await step('14 fallback and failed access in Chinese', async () => { await page.evaluate(() => localStorage.setItem('dv.lang', 'zh')); poison = true; await page.goto(`${base}/t/aaa`); await see('App 出错了'); poison = false; });
await step('15 two taps on unlock send one request', async () => { dead = false; await page.evaluate(() => { localStorage.setItem('dv.lang', 'en'); localStorage.setItem('dv.session', JSON.stringify({ token: 'tok', expiresAt: '2099-01-01T00:00:00.000Z' })); }); await page.goto(`${base}/t/aaa`); await page.getByTestId('unlock').waitFor(); slow = 500; unlocks = 0; await page.getByTestId('unlock').evaluate((b) => { b.click(); b.click(); }); await see('Unlocked with your free unlock'); slow = 0; if (unlocks !== 1) throw Error(`${unlocks} requests`); });
await step('16 login leaves the form before the account is read', async () => { await page.evaluate(() => localStorage.removeItem('dv.session')); slowAccount = 6000; await page.goto(`${base}/login`); await page.getByTestId('li-email').fill('test@gmail.com'); await page.getByTestId('li-pass').fill('right-pass'); const t = Date.now(); await page.getByTestId('li-go').click(); await see('Surprise me'); if (Date.now() - t > 4000) throw Error('waited for the account'); });
await step('17 a new account goes from the code straight to onboarding', async () => { await page.evaluate(() => localStorage.removeItem('dv.session')); await page.goto(`${base}/signup`); await page.getByTestId('su-email').fill('test@gmail.com'); await page.getByTestId('su-pass').fill('test1234'); await page.getByTestId('su-go').click(); const seen = []; page.on('framenavigated', (f) => seen.push(new URL(f.url()).pathname)); const t = Date.now(); await page.getByTestId('code-input').fill('123456'); await see('What do you build most?'); if (Date.now() - t > 4000 || seen.includes('/welcome')) throw Error(`waited, or passed through ${seen}`); slowAccount = 0; });
const signUp = async (email) => { await page.evaluate(() => localStorage.removeItem('dv.session')); await page.goto(`${base}/signup`); await page.getByTestId('su-email').fill(email); await page.getByTestId('su-pass').fill('test1234'); await page.getByTestId('su-invite').fill('GOODCODE'); await page.getByTestId('su-go').click(); };
const COOLDOWN = { error: 'A code was just sent.', code: 'codeCooldown' };
await step('18 sign-up during the cooldown goes to the code page with everything filled in', async () => { cooldown = COOLDOWN; await signUp('test@gmail.com'); await page.getByTestId('code-input').fill('123456'); await see('What do you build most?'); const { email, password, invite, marketing, code } = verified; if (email !== 'test@gmail.com' || password !== 'test1234' || invite !== 'GOODCODE' || typeof marketing !== 'boolean' || code !== '123456') throw Error('fields lost'); });
await step('19 a website without error names keeps the message on the form', async () => { cooldown = { error: COOLDOWN.error }; await signUp('test@gmail.com'); await see('A code was just sent.'); if (await page.getByTestId('code-input').isVisible()) throw Error('left the form'); });
await step('20 after an expired code the cooldown keeps the message on the form', async () => { cooldown = COOLDOWN; verify = { error: 'This code has expired.', code: 'codeExpired' }; await signUp('test@gmail.com'); await page.getByTestId('code-input').fill('123456'); await see('This code has expired.'); await page.getByText('Change it').click(); await page.getByTestId('su-go').click(); await see('A code was just sent.'); if (await page.getByTestId('code-input').filter({ visible: true }).count()) throw Error('left the form'); cooldown = verify = null; });
await browser.close(); server.close(); console.log(failed ? `${failed} FAILED` : 'ALL OK'); process.exit(failed ? 1 : 0);
