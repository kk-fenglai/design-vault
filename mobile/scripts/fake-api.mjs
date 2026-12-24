// The website's API as the app sees it, in memory, together with the exported web build. Tests change `state` to switch failures on.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

export const PORT = 4599;
export const LICENSED = '31a668735cd9';
export const SAMPLE = 'eb0afc7c2317';
const template = (id, day, more) => ({ id, title: `Template ${id}`, titleZh: `模板 ${id}`, description: 'd', scope: 'section', category: 'FAQ', tags: ['x'], kind: 'html', status: 'published', featured: false, views: 1, createdAt: `2026-11-${day}T00:00:00.000Z`, hasPrompt: true, hasSource: true, entry: 'index.html', ...more });
export const item = template;
export const SESSION = { token: 'tok', expiresAt: '2099-01-01T00:00:00.000Z' };

const fresh = () => ({
  list: [template('aaa', '01'), template('bbb', '02'), template('snip', '01', { kind: 'snippet', entry: undefined })],
  /** 'ok', 'offline' (no answer) or 'cut' (answer breaks off half way), for every request */
  net: 'ok',
  slow: 0,
  account: { email: 'test@gmail.com', inviteCode: 'ABCDEFGH', invited: 0, unlockedAll: false, freeItemId: null, marketing: false, hasPassword: true, isAdmin: false, createdAt: '2026-11-20T00:00:00.000Z' },
  accountDown: false,
  accountSlow: 0,
  /** The server stops accepting the login */
  dead: false,
  /** The server does the unlock, then the connection drops; with 'andOffline' it stays down */
  loseUnlock: false,
  isNew: true,
  /** Error bodies to answer with instead */
  codeError: null,
  verifyError: null,
  poison: false,
  calls: [],
});

export async function start(dist) {
  const state = fresh();
  const json = (res, status, body) => {
    res.writeHead(status, { 'content-type': 'application/json' });
    res.end(JSON.stringify(body));
  };
  /** Stops half way. Dropping the connection before any answer would make the browser send the request again by itself. */
  const cutOff = (res) => {
    res.writeHead(200, { 'content-type': 'application/json', 'content-length': 9999 });
    res.write('[{"id":"a');
    setTimeout(() => res.destroy(), 80);
  };
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const page = (res, pathname) => {
    const f = path.join(dist, pathname);
    const file = fs.existsSync(f) && fs.statSync(f).isFile() ? f : [`${f}.html`, path.join(dist, 'index.html')].find((x) => fs.existsSync(x));
    res.writeHead(200, { 'content-type': { '.js': 'text/javascript', '.css': 'text/css', '.html': 'text/html' }[path.extname(file)] ?? 'application/octet-stream' });
    fs.createReadStream(file).pipe(res);
  };
  const server = http.createServer(async (req, res) => {
    const { pathname: p } = new URL(req.url, 'http://x');
    if (p.startsWith('/files/')) {
      res.writeHead(200, { 'content-type': 'text/html' });
      return res.end('<h1>preview</h1>');
    }
    if (!p.startsWith('/api/')) return page(res, p);
    let raw = '';
    for await (const c of req) raw += c;
    const body = raw ? JSON.parse(raw) : null;
    if (state.slow) await wait(state.slow);
    if (state.net === 'offline') return req.socket.destroy();
    if (state.net === 'cut') return cutOff(res);
    state.calls.push({ path: p, method: req.method, body });
    const me = req.headers.authorization && !state.dead ? state.account : null;
    if (p === '/api/items') return json(res, 200, state.list);
    if (p === '/api/auth/login') return body.password === 'right-pass' ? json(res, 200, { ok: true, ...SESSION }) : json(res, 401, { error: 'Wrong email or password' });
    if (p === '/api/auth/code') {
      if (state.codeError) return json(res, 429, state.codeError);
      return body.invite && body.invite !== 'GOODCODE' ? json(res, 400, { error: "That invite code doesn't exist.", code: 'invalidInvite' }) : json(res, 200, { ok: true });
    }
    if (p === '/api/auth/verify') return state.verifyError ? json(res, 400, state.verifyError) : json(res, 200, { ok: true, isNew: state.isNew, ...SESSION });
    if (p === '/api/account') {
      if (state.accountDown) return req.socket.destroy();
      if (state.accountSlow) await wait(state.accountSlow);
      return me ? json(res, 200, me) : json(res, 401, { error: 'Log in first' });
    }
    if (p === '/api/unlock') {
      if (!me) return json(res, 401, { error: 'Log in first' });
      if (me.freeItemId && me.freeItemId !== body.itemId) return json(res, 409, { error: 'Your free unlock has already been used', code: 'freeUsed' });
      me.freeItemId = body.itemId;
      if (state.loseUnlock === 'andOffline') state.net = 'offline';
      return state.loseUnlock ? cutOff(res) : json(res, 200, { ok: true });
    }
    const id = p.match(/^\/api\/items\/(\w+)$/)?.[1];
    if (id) {
      const found = state.list.find((i) => i.id === id);
      if (!found) return json(res, 404, { error: 'gone' });
      const shown = { ...found, tags: state.poison ? 'broken' : found.tags };
      return id === SAMPLE || me?.unlockedAll || me?.freeItemId === id ? json(res, 200, { ...shown, prompt: 'PROMPT TEXT', source: { code: 'SOURCE CODE', lang: 'tsx' }, locked: false }) : json(res, 200, { ...shown, locked: true });
    }
    json(res, 200, { ok: true });
  });
  await new Promise((r) => server.listen(PORT, '127.0.0.1', r));
  return {
    base: `http://127.0.0.1:${PORT}`,
    state,
    reset: () => Object.assign(state, fresh()),
    calls: (p) => state.calls.filter((c) => c.path === p),
    close: () => server.close(),
  };
}

/** Links to the real website are answered here instead, so nothing leaves this machine. */
export async function stayLocal(context) {
  await context.route((url) => url.hostname !== '127.0.0.1', (route) => route.fulfill({ contentType: 'text/html', body: '<p>website</p>' }));
}
