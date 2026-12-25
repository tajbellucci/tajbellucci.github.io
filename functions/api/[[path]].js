/* Quill accounts: Google sign-in, invite rewards, and the owner's list. Runs on Cloudflare Pages.
   Settings (Cloudflare dashboard, never in this file): DB (D1 database), GOOGLE_CLIENT_ID, ADMIN_EMAIL. */
const FIRST_DAYS = 30;                       // free for every new account
const REWARDS = [[20, 180], [10, 90], [2, 30]];         // [friends, extra free days], best one applies
const DAY = 864e5, SESSION_DAYS = 30, NEW_PER_HOUR = 60;   // new accounts per network per hour (a classroom shares one)
const TABLES = [
  `CREATE TABLE IF NOT EXISTS users(id TEXT PRIMARY KEY,email TEXT,name TEXT,first TEXT,picture TEXT,code TEXT UNIQUE,ref TEXT,joined INTEGER,seen INTEGER,country TEXT,device TEXT,installed INTEGER DEFAULT 0,lessons INTEGER DEFAULT 0,xp INTEGER DEFAULT 0,minutes INTEGER DEFAULT 0,streak INTEGER DEFAULT 0,active_days INTEGER DEFAULT 0,mistakes INTEGER DEFAULT 0,essays INTEGER DEFAULT 0,talks INTEGER DEFAULT 0,tests INTEGER DEFAULT 0,target REAL,weak TEXT,test_date TEXT,course INTEGER DEFAULT 0)`,
  `CREATE INDEX IF NOT EXISTS users_ref ON users(ref)`,
  `CREATE TABLE IF NOT EXISTS sessions(hash TEXT PRIMARY KEY,user TEXT,expires INTEGER)`,
  `CREATE INDEX IF NOT EXISTS sessions_user ON sessions(user)`,
  `CREATE INDEX IF NOT EXISTS sessions_expires ON sessions(expires)`,
  `CREATE TABLE IF NOT EXISTS signups(net TEXT,at INTEGER)`,
  `CREATE INDEX IF NOT EXISTS signups_net ON signups(net,at)`,
  `CREATE INDEX IF NOT EXISTS signups_at ON signups(at)`,
  `CREATE TABLE IF NOT EXISTS errors(at INTEGER,route TEXT,message TEXT)`,
  // optional answers, kept apart from names and emails, and only after a clear yes
  `CREATE TABLE IF NOT EXISTS about(user TEXT PRIMARY KEY,agreed INTEGER,updated INTEGER,age TEXT,gender TEXT,place TEXT,job TEXT,goal TEXT,coaching TEXT,conf0 INTEGER,conf0_at INTEGER,conf1 INTEGER,conf1_at INTEGER,fixed INTEGER DEFAULT 0)`,
  // feedback: what the person wrote, plus the page, version and device type
  `CREATE TABLE IF NOT EXISTS feedback(id TEXT PRIMARY KEY,at INTEGER,kind TEXT,message TEXT,email TEXT,user TEXT,screen TEXT,version TEXT,device TEXT,error TEXT,done INTEGER DEFAULT 0)`,
  `CREATE INDEX IF NOT EXISTS feedback_at ON feedback(at)`,
  `CREATE INDEX IF NOT EXISTS feedback_done ON feedback(done)`,
  // visits: one anonymous count per device per day
  `CREATE TABLE IF NOT EXISTS visits(day TEXT,country TEXT,kind TEXT,n INTEGER,PRIMARY KEY(day,country,kind))`,
  // accounts without Google. The device stretches the password first (PBKDF2), so the password itself never arrives here
  `CREATE TABLE IF NOT EXISTS keys(user TEXT PRIMARY KEY,email TEXT UNIQUE,salt TEXT,hash TEXT,rescue TEXT)`,
  // things that work once and end soon: an emailed reset code, and the step from Google sign-in to the app's own address
  `CREATE TABLE IF NOT EXISTS once(hash TEXT PRIMARY KEY,user TEXT,kind TEXT,data TEXT,expires INTEGER,tries INTEGER DEFAULT 0)`];
const HOME = 'https://quill.verticalguild.com', APP = 'https://app.quill.verticalguild.com';
const MAIL_DAY = 90, MAIL_HOUR = 3, RESET_MIN = 15;      // the free email plan allows 100 a day
const TRY_NET = 40, TRY_MAIL = 10;           // password tries per hour: per network, and per account
const ASK = {
  age: ['18-24', '25-34', '35-44', '45+', 'no'], gender: ['woman', 'man', 'other', 'no'], place: ['city', 'town', 'village', 'no'],
  job: ['student', 'working', 'looking', 'home', 'other', 'no'], goal: ['study', 'work', 'move', 'local', 'other', 'no'], coaching: ['yes', 'hard', 'couldnt', 'unneeded', 'no'] };
const FB = ['broken', 'confusing', 'idea', 'like'], FB_HOUR = 20, FB_DAY = 500, VISITS_HOUR = 300;   // feedback limits: per network per hour, and for everyone per day
const SMALL = 5;                             // groups smaller than this are never shown as a number
let made = null, keys = null, keysAt = 0;
const json = (o, status = 200, h = {}) => new Response(JSON.stringify(o), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store', ...h } });
const go = (to, h = {}) => new Response(null, { status: 303, headers: { location: to, 'cache-control': 'no-store', ...h } });
const cookie = (r, n) => (r.headers.get('cookie') || '').split(/;\s*/).find(x => x.startsWith(n + '='))?.slice(n.length + 1) || '';
const hex = async s => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)))].map(x => x.toString(16).padStart(2, '0')).join('');
const bytes = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
const part = s => JSON.parse(new TextDecoder().decode(bytes(s)));
const setCookie = s => `__Host-quill=${s}; Path=/; Max-Age=${SESSION_DAYS * 86400}; HttpOnly; Secure; SameSite=Lax`;
const newCode = () => [...crypto.getRandomValues(new Uint8Array(6))].map(x => 'abcdefghjkmnpqrstuvwxyz23456789'[x % 31]).join('');
const isCode = s => typeof s === 'string' && /^[a-z0-9]{6}$/.test(s);
const num = (v, max) => Math.max(0, Math.min(max, Math.round(+v) || 0));

async function google(token, aud) {
  const [h, p, s] = String(token).split('.'), head = part(h), c = part(p), now = Date.now() / 1000;
  if (head.alg !== 'RS256') throw 0;
  const load = async () => { keys = (await (await fetch('https://www.googleapis.com/oauth2/v3/certs')).json()).keys; keysAt = Date.now() };
  if (!keys || Date.now() - keysAt > 36e5 || !keys.some(k => k.kid === head.kid)) await load();
  const jwk = keys.find(k => k.kid === head.kid); if (!jwk) throw 0;
  const key = await crypto.subtle.importKey('jwk', { kty: jwk.kty, n: jwk.n, e: jwk.e, alg: 'RS256', ext: true }, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']);
  if (!await crypto.subtle.verify('RSASSA-PKCS1-v1_5', key, bytes(s), new TextEncoder().encode(h + '.' + p))) throw 0;
  if (c.aud !== aud || !['accounts.google.com', 'https://accounts.google.com'].includes(c.iss) || c.exp < now - 60 || !c.sub || c.email_verified !== true) throw 0;
  return c;
}
const reward = n => REWARDS.find(([f]) => n >= f)?.[1] || 0;
const friends = async (db, code) => {const r = await db.prepare('SELECT COUNT(*) joined,COALESCE(SUM(lessons>0),0) done FROM users WHERE ref=?').bind(code || '-').first(); return { joined: r.joined, done: r.done } };
async function view(db, u, env) {
  const f = await friends(db, u.code);
  const own = owner(u, env);
  return { in: true, ...(own ? { fb: (await db.prepare('SELECT COUNT(*) n FROM feedback WHERE done=0').first()).n } : {}), name: u.first || u.name, email: u.email, picture: u.picture, code: u.code, friends: f.done, waiting: f.joined - f.done, until: u.joined + (FIRST_DAYS + reward(f.done)) * DAY, google: !String(u.id).startsWith('p_'), owner: own, about: !!await db.prepare('SELECT 1 x FROM about WHERE user=?').bind(u.id).first() };
}
// Only Google proves who owns an email address, so an email account can never be the owner
const owner = (u, env) => !!u.id && !String(u.id).startsWith('p_') && String(env.ADMIN_EMAIL || '').toLowerCase().split(/[\s,]+/).filter(Boolean).includes(String(u.email).toLowerCase());

export async function onRequest({ request: r, env, params }) {
  const url = new URL(r.url), at = [].concat(params.path || []).join('/'), post = r.method === 'POST';
  const GOOGLE_KNOWS_APP = false; // turn on when app.quill.verticalguild.com is in the Google sign-in client
  const on = !!(env.DB && env.GOOGLE_CLIENT_ID);
  if (at === 'config') return json({ client: on && (GOOGLE_KNOWS_APP || url.hostname !== 'app.quill.verticalguild.com') ? env.GOOGLE_CLIENT_ID : null, hop: on && url.origin === APP, email: !!env.DB, mail: !!env.RESEND_KEY });
  if (!on) return json({ error: 'off' }, 503);
  const db = env.DB;
  try {
    // small requests only, so nobody can keep the server busy with huge ones
    if (post && +(r.headers.get('content-length') || 0) > 2e4) return json({ error: 'big' }, 413);
    // the last table tells us that all of them exist. They are created once, on the very first request
    await (made ||= db.prepare('SELECT 1 FROM once LIMIT 1').first().catch(() => db.batch(TABLES.map(t => db.prepare(t)))).catch(e => { made = null; throw e }));

    if (at === 'health') { await db.prepare('SELECT COUNT(*) n FROM sessions WHERE expires<0').first(); return json({ ok: true }) }
    if (at === 'visit' && post) {            // no name, no id: only adds one to today's count
      if (r.headers.get('origin') !== url.origin) return json({ error: 'origin' }, 403);
      const b = await r.json().catch(() => ({})), day = new Date().toISOString().slice(0, 10), net = 'v' + (await hex('quill' + day + (r.headers.get('cf-connecting-ip') || ''))).slice(0, 24);
      if ((await db.prepare('SELECT COUNT(*) n FROM signups WHERE net=?').bind(net).first()).n >= VISITS_HOUR) return json({ ok: false }, 429);
      const add = k => db.prepare('INSERT INTO visits VALUES(?,?,?,1) ON CONFLICT(day,country,kind) DO UPDATE SET n=n+1').bind(day, r.cf?.country || '', k);
      await db.batch([db.prepare('DELETE FROM signups WHERE at<?').bind(Date.now() - 36e5), db.prepare('INSERT INTO signups VALUES(?,?)').bind(net, Date.now()), add(b.old ? 'back' : 'new'), ...(b.app ? [add('app')] : [])]);
      return json({ ok: true });
    }

    // Google knows quill.verticalguild.com. The app's address goes there and comes back with a ticket that works once, for one minute, on the same device
    if (at === 'google/start' && !post) {
      if (url.origin !== APP) return go('/?app#me');
      const n = [...crypto.getRandomValues(new Uint8Array(32))].map(x => x.toString(16).padStart(2, '0')).join('');
      return go(HOME + '/api/google?s=' + await hex(n), { 'set-cookie': `__Host-hop=${n}; Path=/; Max-Age=900; HttpOnly; Secure; SameSite=Lax` });
    }
    if (at === 'google' && !post) {
      const s = url.searchParams.get('s') || '';
      if (url.origin !== HOME || !/^[0-9a-f]{64}$/.test(s)) return go('/');
      return new Response(`<!DOCTYPE html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Continue to Quill</title><style>body{margin:0;min-height:100vh;display:grid;place-content:center;justify-items:center;gap:18px;padding:20px;text-align:center;font:18px/1.5 system-ui,sans-serif;background:#fdf1e3;color:#2a1830}img{width:120px}h1{margin:0;font-size:30px;line-height:1.15}p{margin:0}a{color:#2546c2}</style><img src="/logo-192.png" alt=""><h1>Continue to Quill</h1><p>Choose your Google account. Then you go back to the app.</p><div id="g" style="min-height:44px"></div><p><a href="${APP}/">Back to Quill</a></p><script src="https://accounts.google.com/gsi/client"></script><script>google.accounts.id.initialize({client_id:${JSON.stringify(env.GOOGLE_CLIENT_ID)},ux_mode:'redirect',login_uri:location.origin+'/api/login'});google.accounts.id.renderButton(document.getElementById('g'),{theme:'outline',size:'large',text:'continue_with',shape:'pill',width:280})</script></html>`,
        { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', 'x-frame-options': 'DENY', 'content-security-policy': "frame-ancestors 'none'; object-src 'none'; base-uri 'none'", 'referrer-policy': 'strict-origin-when-cross-origin', 'set-cookie': `__Host-hopto=${s}; Path=/; Max-Age=900; HttpOnly; Secure; SameSite=None` } });
    }
    if (at === 'enter' && !post) {
      const t = url.searchParams.get('t') || '', n = cookie(r, '__Host-hop'), now = Date.now();
      const o = /^[0-9a-f]{64}$/.test(t) && n && await db.prepare("DELETE FROM once WHERE hash=? AND kind='hop' RETURNING user,data,expires").bind(await hex(t)).first();
      if (url.origin !== APP || !o || o.expires < now || o.data !== await hex(n)) return go('/?signin=again');
      const s = [...crypto.getRandomValues(new Uint8Array(32))].map(x => x.toString(16).padStart(2, '0')).join('');
      await db.prepare('INSERT INTO sessions VALUES(?,?,?)').bind(await hex(s), o.user, now + SESSION_DAYS * DAY).run();
      return go('/?app#me', { 'set-cookie': setCookie(s) });
    }

    if (at === 'login' && post) {
      const hop = cookie(r, '__Host-hopto'), to = url.origin === HOME && /^[0-9a-f]{64}$/.test(hop) ? hop : '', go = (p, h = {}) => new Response(null, { status: 303, headers: { location: to && p.includes('signin=') ? APP + p.replace('/?app&', '/?') : p, 'cache-control': 'no-store', ...h } });
      const f = await r.formData(), t = f.get('g_csrf_token');
      if (!t || t !== cookie(r, 'g_csrf_token')) return go('/?app&signin=again');
      let c; try { c = await google(f.get('credential'), env.GOOGLE_CLIENT_ID) } catch { return go('/?app&signin=again') }
      const now = Date.now(), s = [...crypto.getRandomValues(new Uint8Array(32))].map(x => x.toString(16).padStart(2, '0')).join('');
      if (!await db.prepare('SELECT 1 x FROM users WHERE id=?').bind(c.sub).first()) {
        const net = (await hex('quill' + (r.headers.get('cf-connecting-ip') || ''))).slice(0, 24);
        await db.prepare('DELETE FROM signups WHERE at<?').bind(now - 36e5).run();
        if ((await db.prepare('SELECT COUNT(*) n FROM signups WHERE net=?').bind(net).first()).n >= NEW_PER_HOUR) return go('/?app&signin=busy');
        await db.prepare('INSERT INTO signups VALUES(?,?)').bind(net, now).run();
      }
      await db.batch([
        db.prepare('INSERT INTO users(id,email,name,first,picture,joined,seen,country) VALUES(?,?,?,?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET email=excluded.email,name=excluded.name,first=excluded.first,picture=excluded.picture,seen=excluded.seen').bind(c.sub, c.email, c.name || '', c.given_name || '', c.picture || '', now, now, r.cf?.country || ''),
        db.prepare('DELETE FROM sessions WHERE expires<?').bind(now),
        ...(to ? [db.prepare('DELETE FROM once WHERE expires<?').bind(now), db.prepare("INSERT INTO once(hash,user,kind,data,expires) VALUES(?,?,'hop',?,?)").bind(await hex(s), c.sub, to, now + 6e4)]
          : [db.prepare('INSERT INTO sessions VALUES(?,?,?)').bind(await hex(s), c.sub, now + SESSION_DAYS * DAY)])]);
      if (to) return go(APP + '/api/enter?t=' + s, { 'set-cookie': '__Host-hopto=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=None' });
      return go('/?app#me', { 'set-cookie': setCookie(s) });
    }

    if (['email/new', 'email/in', 'email/reset', 'email/code'].includes(at) && post) {
      if (r.headers.get('origin') !== url.origin) return json({ error: 'origin' }, 403);
      const b = await r.json().catch(() => ({})), now = Date.now(), mail = String(b.email || '').trim().toLowerCase().slice(0, 121), H64 = /^[0-9a-f]{64}$/;
      if (mail.length > 120 || !/^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']{2,}$/.test(mail) || (at !== 'email/code' && !H64.test(b.key || ''))) return json({ error: 'bad' }, 400);
      const rnd = n => [...crypto.getRandomValues(new Uint8Array(n))].map(x => x.toString(16).padStart(2, '0')).join('');
      const ip = (await hex('quill' + (r.headers.get('cf-connecting-ip') || ''))).slice(0, 24), nNet = 'p' + ip, nMail = 'm' + (await hex('quill' + mail)).slice(0, 24);
      const count = async k => (await db.prepare('SELECT COUNT(*) n FROM signups WHERE net=?').bind(k).first()).n;
      await db.prepare('DELETE FROM signups WHERE at<?').bind(now - 36e5).run();
      if (await count(nNet) >= TRY_NET || await count(nMail) >= TRY_MAIL) return json({ error: 'busy' }, 429);
      const miss = () => db.batch([db.prepare('INSERT INTO signups VALUES(?,?)').bind(nNet, now), db.prepare('INSERT INTO signups VALUES(?,?)').bind(nMail, now)]);
      const word = [...crypto.getRandomValues(new Uint8Array(12))].map(x => 'abcdefghjkmnpqrstuvwxyz23456789'[x % 31]).join('').replace(/(.{4})(?=.)/g, '$1-');
      const enter = async id => { const s = rnd(32); await db.batch([db.prepare('DELETE FROM sessions WHERE expires<?').bind(now), db.prepare('INSERT INTO sessions VALUES(?,?,?)').bind(await hex(s), id, now + SESSION_DAYS * DAY)]); return { 'set-cookie': setCookie(s) } };
      const k = await db.prepare('SELECT * FROM keys WHERE email=?').bind(mail).first();
      if (at === 'email/code') {              // the answer is always the same, so nobody can find out who has an account
        if (!env.RESEND_KEY) return json({ error: 'off' }, 503);
        const nCode = 'c' + nMail.slice(1), sent = await count(nCode), today = (await db.prepare("SELECT COUNT(*) n FROM once WHERE kind='sent' AND expires>?").bind(now).first()).n;
        await db.batch([db.prepare('INSERT INTO signups VALUES(?,?)').bind(nNet, now), db.prepare('DELETE FROM once WHERE expires<?').bind(now)]);
        if (sent >= MAIL_HOUR || today >= MAIL_DAY) return json({ error: 'busy' }, 429);
        await db.prepare('INSERT INTO signups VALUES(?,?)').bind(nCode, now).run();
        if (k) {
          const c = String(crypto.getRandomValues(new Uint32Array(1))[0] % 1e6).padStart(6, '0');
          await db.batch([db.prepare("DELETE FROM once WHERE kind='reset' AND user=?").bind(k.user), db.prepare("INSERT INTO once(hash,user,kind,data,expires) VALUES(?,?,'reset',?,?)").bind(rnd(16), k.user, await hex(k.salt + c), now + RESET_MIN * 6e4), db.prepare("INSERT INTO once(hash,user,kind,expires) VALUES(?,'','sent',?)").bind(rnd(16), now + DAY)]);
          const x = await fetch('https://api.resend.com/emails', { method: 'POST', headers: { authorization: 'Bearer ' + env.RESEND_KEY, 'content-type': 'application/json' }, body: JSON.stringify({ from: env.MAIL_FROM || 'Quill <quill@verticalguild.com>', to: [mail], reply_to: 'hello@verticalguild.com', subject: `${c} is your Quill code`,
            text: `Your Quill code is ${c}\n\nType it in Quill to choose a new password. It works for ${RESET_MIN} minutes.\n\nIf you did not ask for this, you can ignore this email. Your password has not changed.\n\nQuill, by Vertical Guild`,
            html: `<div style="font:16px/1.6 Arial,sans-serif;color:#2a1830;max-width:440px"><p>Your Quill code is</p><p style="font-size:34px;font-weight:bold;letter-spacing:6px;margin:8px 0">${c}</p><p>Type it in Quill to choose a new password. It works for ${RESET_MIN} minutes.</p><p style="color:#6d5d73">If you did not ask for this, you can ignore this email. Your password has not changed.</p><p>Quill, by Vertical Guild</p></div>` }) });
          if (!x.ok) throw Error('email ' + x.status);
        }
        return json({ ok: true });
      }
      if (at === 'email/new') {
        const name = String(b.name || '').replace(/[\u0000-\u001f<>]/g, ' ').trim().slice(0, 24);
        if (!name) return json({ error: 'name' }, 400);
        if (k || await db.prepare('SELECT 1 x FROM users WHERE LOWER(email)=?').bind(mail).first()) { await miss(); return json({ error: 'taken' }, 409) }
        if (await count(ip) >= NEW_PER_HOUR) return json({ error: 'busy' }, 429);
        const id = 'p_' + rnd(12), salt = rnd(16);
        await db.batch([db.prepare('INSERT INTO signups VALUES(?,?)').bind(ip, now),
          db.prepare('INSERT INTO users(id,email,name,first,picture,joined,seen,country) VALUES(?,?,?,?,?,?,?,?)').bind(id, mail, name, name.split(' ')[0], '', now, now, r.cf?.country || ''),
          db.prepare('INSERT INTO keys VALUES(?,?,?,?,?)').bind(id, mail, salt, await hex(salt + b.key), await hex(salt + word))]);
        return json({ ...await view(db, await db.prepare('SELECT * FROM users WHERE id=?').bind(id).first(), env), word }, 200, await enter(id));
      }
      if (at === 'email/in') {
        if (!k || await hex(k.salt + b.key) !== k.hash) { await miss(); return json({ error: 'wrong' }, 401) }
        await db.prepare('UPDATE users SET seen=? WHERE id=?').bind(now, k.user).run();
        return json(await view(db, await db.prepare('SELECT * FROM users WHERE id=?').bind(k.user).first(), env), 200, await enter(k.user));
      }
      // a new password needs the recovery code. Every old sign-in ends, and a new code is made
      const w = String(b.word || '').toLowerCase().replace(/[^a-z0-9]/g, '').replace(/(.{4})(?=.)/g, '$1-');
      const six = String(b.word || '').replace(/\D/g, ''), sent = k && six.length === 6 && w.length === 7
        && await db.prepare("UPDATE once SET tries=tries+1 WHERE kind='reset' AND user=? AND expires>? AND tries<5 RETURNING data").bind(k.user, now).first();
      const good = k && (sent ? await hex(k.salt + six) === sent.data : w.length === 14 && await hex(k.salt + w) === k.rescue);
      if (!good) { await miss(); return json({ error: 'wrong' }, 401) }
      const salt = rnd(16);
      await db.batch([db.prepare('UPDATE keys SET salt=?,hash=?,rescue=? WHERE user=?').bind(salt, await hex(salt + b.key), await hex(salt + word), k.user), db.prepare('DELETE FROM sessions WHERE user=?').bind(k.user), db.prepare("DELETE FROM once WHERE user=? AND kind='reset'").bind(k.user)]);
      return json({ ...await view(db, await db.prepare('SELECT * FROM users WHERE id=?').bind(k.user).first(), env), word }, 200, await enter(k.user));
    }

    const sid = cookie(r, '__Host-quill'), hash = sid && await hex(sid);
    const u = hash && await db.prepare('SELECT u.*,s.expires FROM sessions s JOIN users u ON u.id=s.user WHERE s.hash=? AND s.expires>?').bind(hash, Date.now()).first();
    if (post && r.headers.get('origin') !== url.origin) return json({ error: 'origin' }, 403);
    const out = { 'set-cookie': '__Host-quill=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax' };
    if (at === 'logout' && post) { if (hash) await db.prepare('DELETE FROM sessions WHERE hash=?').bind(hash).run(); return json({ in: false }, 200, out) }
    if (at === 'feedback' && post) {         // open to everyone, with limits. No sign-in needed
      const b = await r.json().catch(() => ({})), now = Date.now(), s = (v, n) => String(v ?? '').replace(/[\u0000-\u0008\u000b-\u001f]/g, ' ').trim().slice(0, n), msg = s(b.message, 1000);
      if (!FB.includes(b.kind) || !/^[\w-]{8,40}$/.test(b.id || '') || (msg.length < 3 && b.kind !== 'like')) return json({ error: 'bad' }, 400);
      const net = 'f' + (await hex('quill' + (r.headers.get('cf-connecting-ip') || ''))).slice(0, 24);
      await db.prepare('DELETE FROM signups WHERE at<?').bind(now - 36e5).run();
      if ((await db.prepare('SELECT COUNT(*) n FROM signups WHERE net=?').bind(net).first()).n >= FB_HOUR) return json({ error: 'busy' }, 429);
      if ((await db.prepare('SELECT COUNT(*) n FROM feedback WHERE at>?').bind(now - DAY).first()).n >= FB_DAY) return json({ error: 'busy' }, 429);
      const email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s(b.email, 120)) ? s(b.email, 120) : '';
      await db.batch([db.prepare('INSERT INTO signups VALUES(?,?)').bind(net, now),
        db.prepare('INSERT INTO feedback(id,at,kind,message,email,user,screen,version,device,error) VALUES(?,?,?,?,?,?,?,?,?,?) ON CONFLICT(id) DO NOTHING').bind(b.id, now, b.kind, msg, email, u && email && email.toLowerCase() === String(u.email).toLowerCase() ? u.id : null, s(b.screen, 20), s(b.version, 20), s(b.device, 120), s(b.error, 200))]);
      return json({ ok: true });
    }
    if (!u) return json({ in: false }, at === 'me' ? 200 : 401);
    if (at === 'feedback') {
      if (!owner(u, env)) return json({ error: 'owner' }, 403);
      return json({ list: (await db.prepare('SELECT id,at,kind,message,email,screen,version,device,error,done FROM feedback ORDER BY at DESC LIMIT 500').all()).results });
    }
    if ((at === 'feedback/done' || at === 'feedback/delete') && post) {
      if (!owner(u, env)) return json({ error: 'owner' }, 403);
      const b = await r.json().catch(() => ({})), id = String(b.id || '');
      await (at === 'feedback/done' ? db.prepare('UPDATE feedback SET done=? WHERE id=?').bind(b.done ? 1 : 0, id) : db.prepare('DELETE FROM feedback WHERE id=?').bind(id)).run();
      return json({ ok: true });
    }

    if (at === 'me' && !post) {                // a session in use is renewed, an unused one ends
      const h = {};
      if (u.expires - Date.now() < SESSION_DAYS * DAY / 2) { await db.prepare('UPDATE sessions SET expires=? WHERE hash=?').bind(Date.now() + SESSION_DAYS * DAY, hash).run(); h['set-cookie'] = setCookie(sid) }
      return json(await view(db, u, env), 200, h);
    }
    if (at === 'me') {
      const b = await r.json().catch(() => ({})), now = Date.now();
      if (!u.code) {                          // keep the code already shared from this device, if nobody else has it
        for (const c of [b.code, newCode(), newCode(), newCode()]) { if (!isCode(c)) continue; try { await db.prepare('UPDATE users SET code=? WHERE id=? AND code IS NULL').bind(c, u.id).run(); u.code = c; break } catch { } }
      }
      if (!u.ref && isCode(b.ref) && b.ref !== u.code && now - u.joined < 7 * DAY) {
        // the inviter must have been here first, so two friends cannot invite each other
        await db.prepare('UPDATE users SET ref=? WHERE id=? AND EXISTS(SELECT 1 FROM users i WHERE i.code=? AND i.id<>? AND i.joined<?)').bind(b.ref, u.id, b.ref, u.id, u.joined).run();
      }
      if (u.code && b.stats && now - u.seen < 2000 && u.lessons) return json(await view(db, u, env));   // too fast, skip the write
      const s = b.stats || {};
      await db.prepare(`UPDATE users SET seen=?,device=?,installed=MAX(installed,?),lessons=MAX(lessons,?),xp=MAX(xp,?),minutes=MAX(minutes,?),streak=?,active_days=MAX(active_days,?),mistakes=MAX(mistakes,?),essays=MAX(essays,?),talks=MAX(talks,?),tests=MAX(tests,?),target=?,weak=?,test_date=?,course=? WHERE id=?`)
        .bind(now, s.device === 'computer' ? 'computer' : 'phone', s.installed ? 1 : 0, num(s.lessons, 1e4), num(s.xp, 1e7), num(s.minutes, 1e6), num(s.streak, 5e3), num(s.active_days, 5e3), num(s.mistakes, 1e5), num(s.essays, 1e4), num(s.talks, 1e5), num(s.tests, 1e4), Math.min(9, Math.max(0, +s.target || 0)) || null, ['Reading', 'Listening', 'Writing', 'Speaking'].includes(s.weak) ? s.weak : null, /^\d{4}-\d\d-\d\d$/.test(s.test_date) ? s.test_date : null, num(s.course, 90), u.id).run();
      return json(await view(db, u, env));
    }
    if (at === 'about' && post) {
      const b = await r.json().catch(() => ({})), now = Date.now(), pick = k => ASK[k].includes(b[k]) ? b[k] : null, c = v => [1, 2, 3, 4, 5].includes(v) ? v : null, t = v => Number.isFinite(v) && v > 16e11 && v <= now + DAY ? Math.round(v) : null;
      if (b.remove) { await db.prepare('DELETE FROM about WHERE user=?').bind(u.id).run(); return json({ about: false }) }
      if (b.under18) return json({ about: false });            // nothing is saved for people under 18
      if (b.agree === true) {
        const v = Object.keys(ASK).map(pick);
        if (!v[0]) return json({ error: 'age' }, 400);
        await db.prepare('INSERT INTO about(user,agreed,updated,age,gender,place,job,goal,coaching) VALUES(?,?,?,?,?,?,?,?,?) ON CONFLICT(user) DO UPDATE SET updated=excluded.updated,age=excluded.age,gender=excluded.gender,place=excluded.place,job=excluded.job,goal=excluded.goal,coaching=excluded.coaching').bind(u.id, now, now, ...v).run();
      }
      // confidence and fixed mistakes are added only for people who agreed
      const x = await db.prepare('UPDATE about SET conf0=COALESCE(conf0,?),conf0_at=COALESCE(conf0_at,?),conf1=COALESCE(?,conf1),conf1_at=COALESCE(?,conf1_at),fixed=MAX(fixed,?) WHERE user=? RETURNING user').bind(c(b.conf0), c(b.conf0) && t(b.conf0_at), c(b.conf1), c(b.conf1) && t(b.conf1_at), num(b.fixed, 1e5), u.id).first();
      return json({ about: !!x });
    }
    if (at === 'impact' && !post) {          // group totals only, no names
      if (!owner(u, env)) return json({ error: 'owner' }, 403);
      const cut = n => n && n < SMALL ? null : n, out = {};
      for (const k of Object.keys(ASK)) out[k] = Object.fromEntries((await db.prepare(`SELECT ${k} v,COUNT(*) n FROM about WHERE ${k} IS NOT NULL GROUP BY ${k}`).all()).results.map(x => [x.v, cut(x.n)]));
      const land = (await db.prepare("SELECT country v,COUNT(*) n FROM users WHERE country<>'' GROUP BY country ORDER BY n DESC").all()).results;
      const all = await db.prepare('SELECT COUNT(*) people,COALESCE(SUM(active_days>1),0) back,COALESCE(SUM(minutes),0) minutes,COALESCE(SUM(talks),0) talks,COALESCE(SUM(essays),0) essays,COALESCE(SUM(lessons),0) lessons,COALESCE(SUM(mistakes),0) mistakes FROM users').first();
      const an = await db.prepare('SELECT COUNT(*) n,COALESCE(SUM(fixed),0) fixed FROM about').first();
      const c = await db.prepare('SELECT COUNT(*) n,AVG(conf0) a,AVG(conf1) b,SUM(conf0>=4) a4,SUM(conf1>=4) b4,SUM(conf1>conf0) up,AVG(conf1_at-conf0_at) gap FROM about WHERE conf0 IS NOT NULL AND conf1 IS NOT NULL').first();
      return json({ all, answered: an.n, fixed: an.fixed, groups: out, countries: { n: land.length, list: land.map(x => [x.v, cut(x.n)]) }, confidence: c.n < SMALL ? { n: c.n } : { ...c, gap: Math.round(c.gap / DAY) }, small: SMALL });
    }
    if (at === 'delete' && post) { await db.batch([db.prepare('DELETE FROM feedback WHERE user=?').bind(u.id), db.prepare('DELETE FROM about WHERE user=?').bind(u.id), db.prepare('DELETE FROM sessions WHERE user=?').bind(u.id), db.prepare('DELETE FROM keys WHERE user=?').bind(u.id), db.prepare('DELETE FROM once WHERE user=?').bind(u.id), db.prepare('DELETE FROM users WHERE id=?').bind(u.id)]); return json({ in: false }, 200, out) }
    if (at === 'visits' && !post) {
      if (!owner(u, env)) return json({ error: 'owner' }, 403);
      return json({ list: (await db.prepare('SELECT day,country,kind,n FROM visits WHERE day>=? ORDER BY day').bind(new Date(Date.now() - 90 * DAY).toISOString().slice(0, 10)).all()).results });
    }
    if (at === 'backup' && !post) {          // a full copy for the owner. Sign-in sessions and password keys are left out on purpose
      if (!owner(u, env)) return json({ error: 'owner' }, 403);
      const o = { made: new Date().toISOString(), tables: {} };
      for (const t of ['users', 'about', 'feedback', 'visits']) o.tables[t] = (await db.prepare(`SELECT * FROM ${t}`).all()).results;
      return json(o);
    }
    if (at === 'people' && !post) {
      if (!owner(u, env)) return json({ error: 'owner' }, 403);
      const { results } = await db.prepare(`SELECT u.*,(SELECT COUNT(*) FROM users f WHERE f.ref=u.code) invited,(SELECT COUNT(*) FROM users f WHERE f.ref=u.code AND f.lessons>0) friends,(SELECT i.name FROM users i WHERE i.code=u.ref) invited_by FROM users u ORDER BY joined DESC LIMIT 5000`).all();
      return json({ people: results.map(({ id, ref, code, first, expires, ...x }) => ({ ...x, until: x.joined + (FIRST_DAYS + reward(x.friends)) * DAY })), errors: (await db.prepare('SELECT COUNT(*) n FROM errors WHERE at>?').bind(Date.now() - 7 * DAY).first()).n });
    }
    return json({ error: 'not found' }, 404);
  } catch (e) {
    console.error(e);
    try { await db.batch([db.prepare('INSERT INTO errors VALUES(?,?,?)').bind(Date.now(), at.slice(0, 40), String(e?.message || e).slice(0, 300)), db.prepare('DELETE FROM errors WHERE at<?').bind(Date.now() - 30 * DAY)]) } catch { }
    return at === 'login' ? go('/?app&signin=again') : json({ error: 'server' }, 500);
  }
}
