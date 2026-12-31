'use strict';
// Visitor count for vjsolutions.tech, the same way The Sarkar counts its visitors.
// Serves /admin and /api/ only; nginx serves the website itself.
const http = require('node:http'), fs = require('node:fs'), path = require('node:path'), crypto = require('node:crypto');
const { DatabaseSync } = require('node:sqlite');

const PORT = Number(process.env.PORT) || 3000, PROXY = process.env.BEHIND_PROXY === '1';
const PASSWORD = process.env.ADMIN_PASSWORD || '';
if (PASSWORD.length < 10) { console.error('Set ADMIN_PASSWORD (at least 10 characters).'); process.exit(1); }

const DATA = process.env.DATA_DIR || path.join(__dirname, 'data');
fs.mkdirSync(DATA, { recursive: true });
const db = new DatabaseSync(path.join(DATA, 'visits.db'));
db.exec(`PRAGMA journal_mode=WAL;
CREATE TABLE IF NOT EXISTS visits (day TEXT, visitor TEXT, page TEXT, views INTEGER NOT NULL, PRIMARY KEY (day, visitor, page)) WITHOUT ROWID;`);
const q = {
  visit: db.prepare('INSERT INTO visits VALUES (?,?,?,1) ON CONFLICT DO UPDATE SET views=views+1'),
  visitors: db.prepare('SELECT COUNT(DISTINCT visitor) n FROM visits WHERE day>=?'),
  days: db.prepare('SELECT day, COUNT(DISTINCT visitor) visitors, SUM(views) views FROM visits WHERE day>=? GROUP BY day')
};

class Bad extends Error { constructor(code, msg) { super(msg); this.code = code; } }

/* One row per browser, day and page. The visitor is a random ID made by the browser: no name, phone or IP address is kept. */
const PAGES = ['index', 'websites-software', 'digital-marketing', 'consulting', 'about', 'privacy'];
const BOTS = /bot|crawl|spider|slurp|preview|headless|lighthouse|facebookexternalhit|whatsapp\/|curl|python/i;
const istDay = (ago = 0) => new Date(Date.now() + 198e5 - ago * 864e5).toISOString().slice(0, 10);
function countVisit(b, agent) {
  if (!PAGES.includes(b.page) || typeof b.visitor !== 'string' || !/^[\w-]{16,40}$/.test(b.visitor)) throw new Bad(400, 'Unknown visit.');
  if (agent && !BOTS.test(agent)) q.visit.run(istDay(), b.visitor, b.page);
}
function report() {
  const from = istDay(29), found = new Map(q.days.all(from).map(r => [r.day, r]));
  const days = Array.from({ length: 30 }, (_, i) => found.get(istDay(i)) || { day: istDay(i), visitors: 0, views: 0 });
  return { today: q.visitors.get(istDay()).n, week: q.visitors.get(istDay(6)).n, month: q.visitors.get(from).n, days };
}

/* Sign-in and limits */
const hits = new Map(), sessions = new Map(), SESSION_MS = 7 * 864e5;
function limit(kind, ip, max, minutes) {
  const k = kind + ip, t = Date.now(), h = hits.get(k);
  if (!h || h.until < t) { hits.set(k, { n: 1, until: t + minutes * 6e4 }); return; }
  if (++h.n > max) throw new Bad(429, 'Too many tries. Please wait a few minutes.');
}
setInterval(() => {
  const t = Date.now();
  for (const [k, h] of hits) if (h.until < t) hits.delete(k);
  for (const [k, until] of sessions) if (until < t) sessions.delete(k);
}, 6e4).unref();
const sid = req => /(?:^|;\s*)vj-admin=([\w-]+)/.exec(req.headers.cookie || '')?.[1];
const cookie = (v, age) => `vj-admin=${v}; HttpOnly; SameSite=Strict; Path=/api/admin; Max-Age=${age}${PROXY ? '; Secure' : ''}`;
const hash = s => crypto.createHash('sha256').update(s).digest();

async function body(req) {
  if (!/^application\/json/.test(req.headers['content-type'] || '')) throw new Bad(415, 'Send JSON.');
  const parts = []; let n = 0;
  for await (const c of req) { if ((n += c.length) > 2048) throw new Bad(413, 'That is too long.'); parts.push(c); }
  let b; try { b = JSON.parse(Buffer.concat(parts).toString()); } catch { /* handled below */ }
  if (!b || typeof b !== 'object') throw new Bad(400, 'Could not read that.');
  return b;
}

async function api(req, res, at) {
  const ip = (PROXY && req.headers['x-real-ip']) || req.socket.remoteAddress;
  if (at === 'POST /api/visit') { limit('visit', ip, 300, 10); countVisit(await body(req), req.headers['user-agent']); return { ok: true }; }
  if (at === 'POST /api/admin/login') {
    limit('login', ip, 10, 15);
    const b = await body(req);
    if (!crypto.timingSafeEqual(hash(String(b.password)), hash(PASSWORD))) throw new Bad(403, 'Wrong password.');
    const s = crypto.randomBytes(32).toString('base64url');
    sessions.set(s, Date.now() + SESSION_MS);
    res.setHeader('Set-Cookie', cookie(s, SESSION_MS / 1000));
    return { ok: true };
  }
  if (at.includes(' /api/admin/')) {
    if (!(sessions.get(sid(req)) > Date.now())) throw new Bad(401, 'Please sign in.');
    if (at === 'POST /api/admin/logout') { sessions.delete(sid(req)); res.setHeader('Set-Cookie', cookie('', 0)); return { ok: true }; }
    if (at === 'GET /api/admin/visits') return report();
  }
  throw new Bad(404, 'Not found.');
}

const ADMIN = fs.readFileSync(path.join(__dirname, 'admin.html'));
http.createServer(async (req, res) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Cache-Control', 'no-store');
  const at = `${req.method} ${req.url.split('?')[0]}`;
  if (at === 'GET /admin' || at === 'HEAD /admin') {
    res.writeHead(200, {
      'Content-Type': 'text/html; charset=utf-8',
      'Content-Security-Policy': "default-src 'self'; style-src 'self' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; frame-ancestors 'none'; base-uri 'none'; form-action 'self'"
    });
    return res.end(req.method === 'HEAD' ? undefined : ADMIN);
  }
  let code = 200, data;
  try { data = await api(req, res, at); }
  catch (e) {
    const known = e instanceof Bad;
    if (!known) console.error(e);
    code = known ? e.code : 500;
    data = { error: known ? e.message : 'Something went wrong. Please try again.' };
  }
  res.writeHead(code, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(data));
}).listen(PORT, () => console.log('Visitor count on port ' + PORT));
