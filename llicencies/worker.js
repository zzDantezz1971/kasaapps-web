// Kasa Llicències: prova gratuïta i compres de les apps que es baixen de kasaapps.cat.
// Cloudflare Workers + D1. L'app hi envia una empremta anònima del dispositiu (mai fotos ni dades).
//   POST /v1/comprova {app, dispositiu}        → comença la prova (o la recupera) i torna l'estat signat
//   POST /v1/activa   {app, dispositiu, codi}  → vincula una compra al dispositiu
//   GET  /clau                                 → clau pública, per comprovar la signatura des de l'app
//   GET  /  i  POST /admin/*                   → panell privat (mateixa contrasenya que Kasa Stats)
// La clau privada (SIGN_KEY) la crea el workflow i només viu com a secret del worker.

const DAY = 86400000;
const APPS = { fotos: { nom: 'Kasa Fotos', dies: 30 } };
const ABC = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // sense I, O, 0 ni 1, que es confonen

const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });
const b64 = (u) => btoa(String.fromCharCode(...new Uint8Array(u)));
const b64u = (u) => b64(u).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
async function sha(t) {
  const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t));
  return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('');
}
async function same(a, b) { // compara empremtes: no revela on difereixen
  const [x, y] = await Promise.all([sha(a), sha(b)]);
  let d = 0;
  for (let i = 0; i < x.length; i++) d |= x.charCodeAt(i) ^ y.charCodeAt(i);
  return d === 0;
}

/* ---------- Signatura ECDSA P-256, en DER perquè Android la llegeixi directament ---------- */
function der(raw) {
  const r = new Uint8Array(raw), int = (v) => {
    let i = 0;
    while (i < v.length - 1 && v[i] === 0) i++;
    v = [...v.slice(i)];
    if (v[0] & 128) v.unshift(0);
    return [2, v.length, ...v];
  };
  const s = [...int(r.slice(0, 32)), ...int(r.slice(32))];
  return new Uint8Array([48, s.length, ...s]);
}
async function sign(env, o) {
  const k = await crypto.subtle.importKey('jwk', JSON.parse(env.SIGN_KEY), { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign']);
  const p = new TextEncoder().encode(JSON.stringify(o));
  return b64u(p) + '.' + b64u(der(await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, k, p)));
}
async function publicKey(env) {
  const { kty, crv, x, y } = JSON.parse(env.SIGN_KEY);
  const k = await crypto.subtle.importKey('jwk', { kty, crv, x, y }, { name: 'ECDSA', namedCurve: 'P-256' }, true, ['verify']);
  return b64(await crypto.subtle.exportKey('spki', k));
}

/* ---------- Límit d'intents: no es guarda la IP, només una empremta que caduca ---------- */
const slot = async (req, what) => `${what}:${(await sha((req.headers.get('cf-connecting-ip') || '') + '|kasa')).slice(0, 24)}`;
async function blocked(env, key, max) {
  const r = await env.DB.prepare('SELECT n FROM intents WHERE clau=? AND hora=?').bind(key, Math.floor(Date.now() / 3600000)).first();
  return (r?.n || 0) >= max;
}
async function count(env, key) {
  const h = Math.floor(Date.now() / 3600000);
  await env.DB.batch([
    env.DB.prepare('INSERT INTO intents(clau,hora,n) VALUES(?,?,1) ON CONFLICT(clau,hora) DO UPDATE SET n=n+1').bind(key, h),
    env.DB.prepare('DELETE FROM intents WHERE hora<?').bind(h - 24),
  ]);
}

/* ---------- Estat d'un dispositiu ---------- */
async function state(env, app, dev) {
  const now = Date.now();
  await env.DB.prepare('INSERT INTO dispositius(app,dispositiu,primer,ultim) VALUES(?,?,?,?) ON CONFLICT(app,dispositiu) DO UPDATE SET ultim=excluded.ultim').bind(app, dev, now, now).run();
  const paid = await env.DB.prepare("SELECT 1 FROM activacions a JOIN llicencies l ON l.codi=a.codi WHERE a.dispositiu=? AND l.anullada=0 AND l.app IN (?,'*') LIMIT 1").bind(dev, app).first();
  const d = await env.DB.prepare('SELECT primer FROM dispositius WHERE app=? AND dispositiu=?').bind(app, dev).first();
  return { v: 1, app, dispositiu: dev, estat: paid ? 'comprada' : 'prova', fins: d.primer + APPS[app].dies * DAY, ara: now };
}
const newCode = () => {
  const r = crypto.getRandomValues(new Uint8Array(12)); // 256 és múltiple de 32: sense biaix
  return 'KASA-' + [...r].map((x) => ABC[x % 32]).join('').match(/.{4}/g).join('-');
};
const clean = (c) => {
  const s = String(c || '').toUpperCase().replace(/[^A-Z0-9]/g, '').replace(/^KASA(?=.{12}$)/, '');
  return s.length === 12 ? 'KASA-' + s.match(/.{4}/g).join('-') : '';
};

async function api(req, env, path) {
  let b;
  try { b = await req.json(); } catch { return json({ error: 'peticio' }, 400); }
  const app = String(b?.app || ''), dev = String(b?.dispositiu || '');
  if (!Object.hasOwn(APPS, app) || !/^[0-9a-f]{64}$/.test(dev)) return json({ error: 'peticio' }, 400);
  if (path === '/v1/comprova') {
    const key = await slot(req, 'c');
    if (await blocked(env, key, 120)) return json({ error: 'espera' }, 429);
    await count(env, key);
    return json({ token: await sign(env, await state(env, app, dev)) });
  }
  const key = await slot(req, 'a');
  if (await blocked(env, key, 20)) return json({ error: 'espera' }, 429);
  const codi = clean(b.codi);
  const l = codi && await env.DB.prepare("SELECT max FROM llicencies WHERE codi=? AND anullada=0 AND app IN (?,'*')").bind(codi, app).first();
  if (!l) { await count(env, key); return json({ error: 'codi' }, 404); }
  // Una sola instrucció: dos dispositius alhora no poden passar del màxim
  await env.DB.prepare('INSERT INTO activacions(codi,dispositiu,data) SELECT ?1,?2,?3 WHERE (SELECT COUNT(*) FROM activacions WHERE codi=?1)<?4 ON CONFLICT DO NOTHING').bind(codi, dev, Date.now(), l.max).run();
  if (!await env.DB.prepare('SELECT 1 FROM activacions WHERE codi=? AND dispositiu=?').bind(codi, dev).first()) return json({ error: 'ple', max: l.max }, 409);
  return json({ token: await sign(env, await state(env, app, dev)) });
}

/* ---------- Panell ---------- */
async function admin(req, env, path) {
  const key = await slot(req, 'p');
  if (await blocked(env, key, 10)) return json({ error: 'Massa intents. Torna-ho a provar d’aquí a una hora.' }, 429);
  let b;
  try { b = await req.json(); } catch { return json({ error: 'peticio' }, 400); }
  if (!env.ADMIN_PASSWORD || !await same(String(b.clau || ''), env.ADMIN_PASSWORD)) { await count(env, key); return json({ error: 'Contrasenya incorrecta' }, 401); }
  if (path === '/admin/nova') {
    const app = b.app === '*' ? '*' : Object.hasOwn(APPS, b.app) ? b.app : 'fotos', codi = newCode();
    await env.DB.prepare('INSERT INTO llicencies(codi,app,correu,nota,creada,max,anullada) VALUES(?,?,?,?,?,?,0)')
      .bind(codi, app, String(b.correu || '').trim().slice(0, 200), String(b.nota || '').trim().slice(0, 200), Date.now(), Math.min(20, Math.max(1, parseInt(b.max) || 3))).run();
    return json({ codi });
  }
  if (path === '/admin/anulla') await env.DB.prepare('UPDATE llicencies SET anullada=1-anullada WHERE codi=?').bind(clean(b.codi)).run();
  if (path === '/admin/allibera') await env.DB.prepare('DELETE FROM activacions WHERE codi=?').bind(clean(b.codi)).run();
  const now = Date.now();
  const [ap, ll] = await env.DB.batch([
    env.DB.prepare('SELECT app, COUNT(*) total, SUM(ultim>?) actius FROM dispositius GROUP BY app').bind(now - 7 * DAY),
    env.DB.prepare('SELECT l.*, (SELECT COUNT(*) FROM activacions a WHERE a.codi=l.codi) us FROM llicencies l ORDER BY creada DESC LIMIT 200'),
  ]);
  return json({ apps: ap.results, llicencies: ll.results });
}
const PAGE = `<!doctype html><html lang="ca"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Kasa Llicències</title><style>
:root{color-scheme:light}*{box-sizing:border-box}body{margin:0;background:#fbf8f2;color:#16181d;font:16px/1.5 system-ui,sans-serif}main{max-width:820px;margin:auto;padding:24px 16px 60px}h1{font-size:28px;margin:0 0 16px}h2{font-size:18px;margin:28px 0 8px}
form,.l{background:#fff;border:1px solid #e4ddcf;border-radius:14px;padding:16px;margin:0 0 12px}label{display:block;margin:0 0 10px;color:#6b6458}input,select{display:block;width:100%;font:inherit;color:#16181d;padding:11px;border:1px solid #d9d0be;border-radius:10px;background:#fff}
button{font:inherit;font-weight:600;border:1px solid #d9d0be;background:#fff;border-radius:10px;padding:10px 16px;min-height:44px;cursor:pointer}.m{background:#c8961e;border-color:#c8961e}.l b{font:600 18px ui-monospace,monospace;user-select:all}.l p{margin:4px 0 10px;color:#6b6458;overflow-wrap:anywhere}.x b{text-decoration:line-through}#e{color:#b3261e}</style></head><body><main><h1>Kasa Llicències</h1><p id="e" role="alert"></p>
<form id="i"><label>Contrasenya (la mateixa de Kasa Stats)<input type="password" id="c" autocomplete="current-password" required></label><button class="m">Entra</button></form>
<div id="d" hidden><p id="r"></p><form id="n"><h2 style="margin-top:0">Crea un codi</h2><label>App<select id="a"><option value="fotos">Kasa Fotos</option><option value="*">Totes les apps</option></select></label><label>Correu (opcional)<input id="m" type="email"></label><label>Nota (opcional)<input id="o"></label><label>Dispositius<input id="x" type="number" min="1" max="20" value="3"></label><button class="m">Crea el codi</button></form><h2>Codis</h2><div id="q"></div></div></main><script>
const $=i=>document.getElementById(i);let k='';
async function go(p,o={}){$('e').textContent='';const r=await fetch('/admin/'+p,{method:'POST',body:JSON.stringify({clau:k,...o})}),j=await r.json();if(!r.ok){$('e').textContent=j.error;throw 0}return j}
async function show(j){j=j||await go('llista');$('i').hidden=true;$('d').hidden=false;$('r').textContent=j.apps.map(a=>a.app+': '+a.total+' dispositius, '+a.actius+' actius aquesta setmana').join(' · ')||'Encara no hi ha cap dispositiu.';
$('q').replaceChildren(...j.llicencies.map(l=>{const d=document.createElement('div'),b=document.createElement('b'),p=document.createElement('p');d.className='l'+(l.anullada?' x':'');b.textContent=l.codi;p.textContent=[l.app==='*'?'Totes les apps':l.app,l.us+' de '+l.max+' dispositius',new Date(l.creada).toLocaleDateString('ca'),l.correu,l.nota].filter(Boolean).join(' · ');d.append(b,p);
for(const[t,a]of[[l.anullada?'Reactiva':'Anul·la','anulla'],['Allibera dispositius','allibera']]){const x=document.createElement('button');x.textContent=t;x.style.marginRight='8px';x.onclick=()=>go(a,{codi:l.codi}).then(show);d.append(x)}return d}))}
$('i').onsubmit=e=>{e.preventDefault();k=$('c').value;show().catch(()=>{})};$('n').onsubmit=e=>{e.preventDefault();go('nova',{app:$('a').value,correu:$('m').value,nota:$('o').value,max:$('x').value}).then(()=>{$('m').value=$('o').value='';return show()}).catch(()=>{})};
</script></body></html>`;

export default {
  async fetch(req, env) {
    const path = new URL(req.url).pathname;
    try {
      if (req.method === 'POST' && (path === '/v1/comprova' || path === '/v1/activa')) return await api(req, env, path);
      if (req.method === 'POST' && ['/admin/llista', '/admin/nova', '/admin/anulla', '/admin/allibera'].includes(path)) return await admin(req, env, path);
      if (req.method === 'GET' && path === '/clau') return new Response(await publicKey(env));
      if (req.method === 'GET' && path === '/') return new Response(PAGE, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', 'x-frame-options': 'DENY', 'referrer-policy': 'no-referrer' } });
      return json({ error: 'no trobat' }, 404);
    } catch (e) {
      console.error(e);
      return json({ error: 'servidor' }, 500);
    }
  },
};
