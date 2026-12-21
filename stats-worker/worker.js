// Kasa Stats: comptador de visites de kasaapps.cat (sense cookies per als visitants)
// i panell privat amb contrasenya. Cloudflare Workers + D1.
//   POST /h        → registra una visita (l'envia la web amb sendBeacon)
//   GET  /         → panell (o pantalla d'entrada si no has entrat)
//   POST /login    → comprova la contrasenya (secret STATS_PASSWORD)
//   GET  /api?r=   → dades del panell (avui | 7 | 30 | tot)

const ORIGINS = ['https://kasaapps.cat', 'https://www.kasaapps.cat'];
const BOT = /bot|crawl|spider|slurp|preview|facebookexternalhit|headless|lighthouse|monitor/i;
// xarxes de centres de dades (servidors, VPN): d'aquí no hi navega gent, hi corren programes.
// No hi posem Cloudflare, Akamai ni Fastly: per allà passen els usuaris d'iPhone amb «Private Relay».
const HOSTING = /hosting|\bhost|server|data ?cent|colocation|\bvps\b|amazon|\baws\b|google cloud|microsoft|azure|digital ?ocean|\bovh|hetzner|linode|vultr|choopa|constant company|contabo|leaseweb|scaleway|oracle|alibaba|tencent|huawei cloud|m247|datacamp|psychz|quadranet|colocrossing|hostinger|ionos|hivelocity|zenlayer|g-?core|netcup|interserver|ponynet|frantech|buyvm/i;
const TZ = 'Europe/Madrid';
const DAY = 86400000;

const fmt = new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', hourCycle: 'h23' });
function madrid(ts) {
  const o = {};
  for (const p of fmt.formatToParts(new Date(ts))) o[p.type] = p.value;
  return { day: `${o.year}-${o.month}-${o.day}`, hour: Number(o.hour) };
}

async function sha(text) {
  const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('');
}
async function hmac(key, text) {
  const k = await crypto.subtle.importKey('raw', new TextEncoder().encode(key), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const b = await crypto.subtle.sign('HMAC', k, new TextEncoder().encode(text));
  return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('');
}
function same(a, b) {
  if (a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}

function source(ref, utm) {
  if (utm) {
    const u = utm.toLowerCase();
    if (u.includes('insta')) return 'Instagram';
    if (u.includes('maricel')) return 'Ràdio Maricel';
    if (u.includes('whats')) return 'WhatsApp';
    if (u.includes('play')) return 'Google Play';
    return utm.slice(0, 40);
  }
  if (!ref) return 'Directe';
  let h = '';
  try { h = new URL(ref).hostname.replace(/^www\./, ''); } catch { return 'Directe'; }
  if (ref.startsWith('android-app://')) {
    if (ref.includes('instagram')) return 'Instagram';
    if (ref.includes('whatsapp')) return 'WhatsApp';
    if (ref.includes('android.gm')) return 'Gmail';
    if (ref.includes('facebook')) return 'Facebook';
    if (ref.includes('googlequicksearchbox')) return 'Google';
    return h || 'App';
  }
  if (h.endsWith('kasaapps.cat')) return 'intern';
  if (h.includes('instagram')) return 'Instagram';
  if (h.includes('facebook') || h === 'fb.com' || h === 'm.me') return 'Facebook';
  if (h === 't.co' || h.includes('twitter') || h === 'x.com') return 'X';
  if (h.includes('whatsapp')) return 'WhatsApp';
  if (h === 'play.google.com') return 'Google Play';
  if (h.includes('mail.google')) return 'Gmail';
  if (/(^|\.)google\./.test(h)) return 'Google';
  if (h.includes('bing.')) return 'Bing';
  if (h.includes('duckduckgo')) return 'DuckDuckGo';
  if (h.includes('radiomaricel')) return 'Ràdio Maricel';
  return h.slice(0, 60);
}

// navegador o app des d'on es veu la web (per entendre d'on venen les visites)
function appOf(ua) {
  if (/Instagram/i.test(ua)) return 'Instagram';
  if (/FBAN|FBAV|FB_IAB|FBIOS/i.test(ua)) return 'Facebook';
  if (/WhatsApp/i.test(ua)) return 'WhatsApp';
  if (/; wv\)/.test(ua)) return 'App (WebView)';
  if (/SamsungBrowser/i.test(ua)) return 'Samsung Internet';
  if (/Edg\//.test(ua)) return 'Edge';
  if (/Firefox\//.test(ua)) return 'Firefox';
  if (/Chrome\//.test(ua)) return 'Chrome';
  if (/Safari\//.test(ua)) return 'Safari';
  return 'Altre';
}

function cleanPath(p) {
  p = String(p || '/').split('?')[0].split('#')[0].slice(0, 80);
  if (p === 'play') return 'play';
  p = p.replace(/index\.html$/, '');
  if (!p.startsWith('/')) p = '/' + p;
  if (/^\/(fit|inversio|parking)$/.test(p)) p += '/';
  return p;
}

async function hit(req, env) {
  const origin = req.headers.get('Origin') || '';
  const ua = req.headers.get('User-Agent') || '';
  const purpose = (req.headers.get('Sec-Purpose') || req.headers.get('Purpose') || req.headers.get('X-Purpose') || '').toLowerCase();
  // els avisos que no es compten es guarden marcats (skip) per poder revisar què arriba
  let skip = null;
  if (!ORIGINS.includes(origin)) {
    if (origin && origin !== 'null') return new Response(null, { status: 204 });
    skip = 'origen ' + (origin || 'buit');
  } else if (BOT.test(ua)) skip = 'robot';
  else if (/prefetch|preview|prerender/.test(purpose)) skip = 'precàrrega (' + purpose.slice(0, 30) + ')';
  let d = {};
  try { d = JSON.parse((await req.text()).slice(0, 2000)); } catch {}
  const now = Date.now();
  const { day, hour } = madrid(now);
  const cf = req.cf || {};
  if (!skip && HOSTING.test(String(cf.asOrganization || ''))) skip = 'servidor';
  const ip = req.headers.get('CF-Connecting-IP') || '';
  const vid = (await sha(`${ip}|${ua}|${day}|${env.STATS_PASSWORD || 'kasa'}`)).slice(0, 16);
  const device = /Mobi|Android|iPhone|iPad|iPod/i.test(ua) ? 'mobil' : 'ordinador';
  let src = source(String(d.r || ''), String(d.u || ''));
  const app = appOf(ua);
  if (app === 'Instagram' && (src === 'Facebook' || src === 'Directe')) src = 'Instagram';
  if (app === 'Facebook' && src === 'Directe') src = 'Facebook';
  await env.DB.prepare('INSERT INTO hits (ts, day, hour, path, src, country, region, city, device, vid, ua, net, skip) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)')
    .bind(now, day, hour, cleanPath(d.p), src, cf.country || null, cf.region || null, cf.city || null, device, vid, app, String(cf.asOrganization || '').slice(0, 60) || null, skip)
    .run();
  return new Response(null, { status: 204, headers: { 'Access-Control-Allow-Origin': origin } });
}

async function authed(req, env) {
  const m = (req.headers.get('Cookie') || '').match(/(?:^|;\s*)ks=([^;]+)/);
  if (!m || !env.STATS_PASSWORD) return false;
  const [exp, sig] = m[1].split('.');
  if (!exp || !sig || Number(exp) < Date.now()) return false;
  return same(sig, await hmac(env.STATS_PASSWORD, exp));
}

async function login(req, env) {
  const f = await req.formData();
  const pw = String(f.get('pw') || '');
  if (!env.STATS_PASSWORD || !same(await sha(pw), await sha(env.STATS_PASSWORD))) {
    return new Response(page(LOGIN.replace('<!--err-->', '<p class="err">Contrasenya incorrecta</p>')), { status: 401, headers: HTML });
  }
  const exp = String(Date.now() + 60 * DAY);
  const v = `${exp}.${await hmac(env.STATS_PASSWORD, exp)}`;
  return new Response(null, { status: 303, headers: { Location: '/', 'Set-Cookie': `ks=${v}; Path=/; Max-Age=${60 * 86400}; HttpOnly; Secure; SameSite=Lax` } });
}

async function api(url, env) {
  const r = url.searchParams.get('r') || '7';
  const now = Date.now();
  const today = madrid(now).day;
  const dayAgo = (n) => madrid(now - n * DAY).day;
  let from, to = today, pfrom = null, pto = null;
  if (r === 'avui') { from = today; pfrom = pto = dayAgo(1); }
  else if (r === '30') { from = dayAgo(29); pfrom = dayAgo(59); pto = dayAgo(30); }
  else if (r === 'tot') { from = '0000-00-00'; }
  else { from = dayAgo(6); pfrom = dayAgo(13); pto = dayAgo(7); }

  const q = (sql, ...b) => env.DB.prepare(sql).bind(...b);
  const W = 'day >= ? AND day <= ?';
  const PV = `${W} AND path != 'play'`;
  const totals = (a, b) => q(`SELECT
      (SELECT COUNT(*) FROM ok WHERE ${PV}) AS visites,
      (SELECT COUNT(DISTINCT vid) FROM ok WHERE ${PV}) AS visitants,
      (SELECT COUNT(*) FROM ok WHERE ${W} AND path IN ('play','/kasafit')) AS play`, a, b, a, b, a, b);
  const stmts = [
    totals(from, to),
    pfrom ? totals(pfrom, pto) : q('SELECT NULL AS visites, NULL AS visitants, NULL AS play'),
    r === 'avui'
      ? q(`SELECT hour AS k, COUNT(*) AS n FROM ok WHERE ${PV} GROUP BY hour`, from, to)
      : q(`SELECT day AS k, COUNT(*) AS n FROM ok WHERE ${PV} GROUP BY day ORDER BY day`, from, to),
    q(`SELECT path AS k, COUNT(*) AS n FROM ok WHERE ${PV} GROUP BY path ORDER BY n DESC LIMIT 10`, from, to),
    q(`SELECT src AS k, COUNT(*) AS n FROM ok WHERE ${PV} AND src != 'intern' GROUP BY src ORDER BY n DESC LIMIT 8`, from, to),
    q(`SELECT region AS k, COUNT(*) AS n FROM ok WHERE ${PV} AND country = 'ES' GROUP BY region ORDER BY n DESC`, from, to),
    q(`SELECT country AS k, COUNT(*) AS n FROM ok WHERE ${PV} GROUP BY country ORDER BY n DESC LIMIT 8`, from, to),
    q(`SELECT device AS k, COUNT(*) AS n FROM ok WHERE ${PV} GROUP BY device`, from, to),
    q(`SELECT COUNT(DISTINCT vid) AS n FROM ok WHERE ts > ?`, now - 5 * 60000),
    q(`SELECT MIN(day) AS first FROM ok`),
    q(`SELECT ts, path, src, country, region, city, device, ua, net, skip FROM hits ORDER BY ts DESC LIMIT 20`)
  ];
  const res = (await env.DB.batch(stmts)).map((x) => x.results);
  const body = {
    r, from: r === 'tot' ? res[9][0]?.first || today : from, to: today,
    now: res[0][0], prev: res[1][0], series: res[2], pages: res[3], sources: res[4],
    regions: res[5], countries: res[6], devices: res[7], live: res[8][0]?.n || 0, recent: res[10]
  };
  return new Response(JSON.stringify(body), { headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
}

const IMG = 'https://kasaapps.cat/img/';
const MANIFEST = JSON.stringify({
  name: 'Kasa Stats', short_name: 'Kasa Stats', lang: 'ca', start_url: '/', scope: '/', display: 'standalone',
  background_color: '#FBF8F2', theme_color: '#FBF8F2',
  icons: [
    { src: IMG + 'kasa-stats-192.png', sizes: '192x192', type: 'image/png' },
    { src: IMG + 'kasa-stats-512.png', sizes: '512x512', type: 'image/png' },
    { src: IMG + 'kasa-stats-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }
  ]
});

const HTML = { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' };

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'POST' } });
    if (url.pathname === '/h' && req.method === 'POST') return hit(req, env);
    if (url.pathname === '/login' && req.method === 'POST') return login(req, env);
    if (url.pathname === '/logout') return new Response(null, { status: 303, headers: { Location: '/', 'Set-Cookie': 'ks=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax' } });
    if (url.pathname === '/manifest.webmanifest') return new Response(MANIFEST, { headers: { 'Content-Type': 'application/manifest+json' } });
    if (url.pathname === '/robots.txt') return new Response('User-agent: *\nDisallow: /\n');
    const ok = await authed(req, env);
    if (url.pathname === '/api') return ok ? api(url, env) : new Response('{}', { status: 401 });
    if (url.pathname === '/') return new Response(page(ok ? PANEL : LOGIN), { headers: HTML });
    return new Response('No trobat', { status: 404 });
  }
};

/* ---------- pàgines ---------- */

const CSS = `:root{--bg1:#FBF8F2;--bg2:#F3EFE6;--fg:#16181D;--acc:#C8961E;--acc2:#A8780F;--sub:#6B6458;--card:#FFF;--card2:#F7F4EE;--line:#E4DDCF;--soft:#EFE3C4;--up:#2E8B57;--down:#B4432F}
*{box-sizing:border-box}html,body{margin:0}body{min-height:100vh;background:linear-gradient(180deg,var(--bg1),var(--bg2)) fixed var(--bg1);color:var(--fg);font-family:Barlow,system-ui,sans-serif;-webkit-font-smoothing:antialiased}
.w{max-width:560px;margin:0 auto;padding:18px 16px 28px}
.top{display:flex;align-items:center;gap:10px}.top svg{width:34px;height:17px;color:var(--acc);flex:none}
.top h1{margin:0;font:800 30px/1 'Barlow Condensed',sans-serif;text-transform:uppercase}.top h1 span{color:var(--acc);font-style:italic}
.live{margin-left:auto;display:flex;align-items:center;gap:6px;font-size:13px;font-weight:600;color:var(--sub)}
.dot{width:8px;height:8px;border-radius:50%;background:#3FA66B;box-shadow:0 0 0 4px rgb(63 166 107/.18)}
.seg{display:flex;gap:4px;margin:16px 0 14px;padding:4px;background:var(--card);border:1px solid var(--line);border-radius:999px}
.seg button{flex:1;padding:8px 0;border:0;border-radius:999px;background:none;font:700 15px 'Barlow Condensed',sans-serif;letter-spacing:.05em;text-transform:uppercase;color:var(--sub);cursor:pointer}
.seg button[aria-pressed=true]{background:var(--fg);color:#fff}
.card{background:var(--card);border:1px solid var(--line);border-radius:20px;box-shadow:0 6px 20px rgb(60 45 10/.07);padding:16px;margin-top:12px}
.kpis{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.kpi{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:12px;box-shadow:0 6px 20px rgb(60 45 10/.07);min-width:0}
.kpi small{display:block;font-size:13px;font-weight:600;color:var(--sub)}
.kpi b{display:block;margin-top:2px;font:800 32px/1 'Barlow Condensed',sans-serif}
.kpi i{font-style:normal;font-size:13px;font-weight:700;color:var(--sub)}.kpi i.up{color:var(--up)}.kpi i.down{color:var(--down)}
h2{margin:0 0 12px;font:700 17px 'Barlow Condensed',sans-serif;letter-spacing:.06em;text-transform:uppercase;color:var(--sub);display:flex;justify-content:space-between;gap:8px}
h2 span{font:600 13px Barlow,sans-serif;letter-spacing:0;text-transform:none}
.chart{display:flex;align-items:flex-end;gap:3px;height:150px;padding-top:20px;border-bottom:1px solid var(--line)}
.chart div{flex:1;min-height:2px;background:var(--soft);border-radius:5px 5px 2px 2px;position:relative}
.chart div.hi{background:var(--acc)}.chart div.hi::after{content:attr(data-v);position:absolute;top:-19px;left:50%;transform:translateX(-50%);font-size:12px;font-weight:700;color:var(--acc2)}
.ax{display:flex;justify-content:space-between;margin-top:6px;font-size:12px;color:var(--sub);font-weight:600}
.row{display:grid;grid-template-columns:1fr auto;align-items:center;gap:4px 10px;margin-top:10px}
.row .n{font-size:16px;font-weight:600;display:flex;align-items:center;gap:8px;min-width:0}
.row .n img,.row .n .ic{width:22px;height:22px;border-radius:6px;flex:none}
.ic{display:grid;place-items:center;background:var(--card2);font-size:13px}
.row .v{font-size:15px;font-weight:700}.row .v em{font-style:normal;color:var(--sub);font-weight:500;margin-left:6px;font-size:13px}
.bar{grid-column:1/-1;height:8px;border-radius:99px;background:var(--card2)}.bar i{display:block;height:100%;border-radius:99px;background:var(--acc)}
.split{display:flex;height:14px;border-radius:99px;overflow:hidden;margin:4px 0 10px;background:var(--card2)}.split i{display:block}
.leg{display:flex;gap:16px;font-size:14px;font-weight:600}.leg span{display:flex;align-items:center;gap:6px}.leg s{width:10px;height:10px;border-radius:3px;display:inline-block}
.empty{color:var(--sub);font-size:15px;margin:4px 0 0}
.foot{margin-top:16px;text-align:center;font-size:13px}.foot a{color:var(--sub)}
.login{max-width:360px;margin:12vh auto 0;padding:0 16px;text-align:center}
.login .top{justify-content:center}
.login form{margin-top:22px;display:flex;flex-direction:column;gap:12px}
.login input{min-height:50px;padding:0 16px;border-radius:14px;border:1px solid var(--line);background:var(--card);font:500 17px Barlow,sans-serif;color:var(--fg)}
.login button{min-height:50px;border:0;border-radius:14px;background:var(--fg);color:#fff;font:800 19px 'Barlow Condensed',sans-serif;letter-spacing:.03em;text-transform:uppercase;cursor:pointer}
.err{margin:0;color:var(--down);font-weight:600}
.rc{padding:9px 0;border-top:1px solid var(--line);font-size:14px;line-height:1.35}.rc:first-child{border-top:0;padding-top:0}.rc b{font-size:15px}.rc span{color:var(--sub)}.rc.off{opacity:.6}.rc .sk{color:var(--down);font-weight:600}`;

const ROOF = '<svg viewBox="0 0 84 42" aria-hidden="true"><path d="M6 38 42 6l36 32" fill="none" stroke="currentColor" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const TITLE = `<div class="top">${ROOF}<h1>Kasa <span>Stats</span></h1>`;

function page(body) {
  return `<!doctype html><html lang="ca"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<title>Kasa Stats</title><meta name="theme-color" content="#FBF8F2"><link rel="icon" href="https://kasaapps.cat/img/kasa-stats-64.png"><link rel="apple-touch-icon" href="https://kasaapps.cat/img/kasa-stats-180.png"><link rel="manifest" href="/manifest.webmanifest">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@700;800&family=Barlow:wght@400;500;600;700&display=swap" rel="stylesheet">
<style>${CSS}</style></head><body>${body}</body></html>`;
}

const LOGIN = `<main class="login">${TITLE}</div>
<form method="post" action="/login"><!--err--><input type="password" name="pw" placeholder="Contrasenya" autocomplete="current-password" required autofocus><button>Entra</button></form></main>`;

const PANEL = `<main class="w">${TITLE}<span class="live"><span class="dot"></span><span id="live">–</span></span></div>
<div class="seg" role="group" aria-label="Període"><button data-r="avui">Avui</button><button data-r="7">7 dies</button><button data-r="30">30 dies</button><button data-r="tot">Tot</button></div>
<div class="kpis"><div class="kpi"><small>Visites</small><b id="k1">–</b><i id="d1"></i></div><div class="kpi"><small>Visitants</small><b id="k2">–</b><i id="d2"></i></div><div class="kpi"><small>Clics a Play</small><b id="k3">–</b><i id="d3"></i></div></div>
<div class="card"><h2 id="ct">Visites per dia <span id="cr"></span></h2><div class="chart" id="chart"></div><div class="ax" id="ax"></div></div>
<div class="card"><h2>Pàgines</h2><div id="pages"></div></div>
<div class="card"><h2>D’on venen</h2><div id="sources"></div></div>
<div class="card"><h2>Comunitats</h2><div id="regions"></div></div>
<div class="card"><h2>Països</h2><div id="countries"></div></div>
<div class="card"><h2>Dispositiu</h2><div id="devices"></div></div>
<div class="card"><h2>Darreres visites</h2><div id="recent"></div></div>
<p class="foot"><a href="/logout">Surt</a></p></main>
<script>
var IMG='https://kasaapps.cat/img/';
var PAGES={'/':['🏠','Portada'],'/fit/':['img:kasa-fit-192.png','Kasa Fit'],'/kasafit':['🔗','Enllaç kasafit'],'/parking/':['img:kasa-parking-192.png','Kasa Parking'],'/inversio/':['img:kasa-inversio-192.png','Kasa Inversió']};
var SRC={'Instagram':'📸','Directe':'↗︎','Google':'🔍','Ràdio Maricel':'📻','WhatsApp':'💬','Facebook':'👍','Gmail':'✉️','Google Play':'▶︎','X':'𝕏'};
var REG={'Catalonia':'Catalunya','Valencia':'País Valencià','Valencian Community':'País Valencià','Balearic Islands':'Illes Balears','Galicia':'Galícia','Basque Country':'País Basc','Madrid':'Madrid','Andalusia':'Andalusia','Aragon':'Aragó','Navarre':'Navarra','Castille and León':'Castella i Lleó','Castile and León':'Castella i Lleó','Castille-La Mancha':'Castella-la Manxa','Castile-La Mancha':'Castella-la Manxa','Murcia':'Múrcia','Asturias':'Astúries','Cantabria':'Cantàbria','Extremadura':'Extremadura','La Rioja':'La Rioja','Canary Islands':'Canàries','Ceuta':'Ceuta','Melilla':'Melilla'};
var CN; try{CN=new Intl.DisplayNames(['ca'],{type:'region'})}catch(e){}
var MES=['gen.','febr.','març','abr.','maig','juny','jul.','ag.','set.','oct.','nov.','des.'];
var DW=['Dg','Dl','Dt','Dc','Dj','Dv','Ds'];
function $(id){return document.getElementById(id)}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function fmt(n){return Number(n||0).toLocaleString('ca')}
function dd(s){var p=s.split('-');return new Date(Date.UTC(+p[0],p[1]-1,+p[2]))}
function lbl(s){var d=dd(s);return d.getUTCDate()+' '+MES[d.getUTCMonth()]}
function delta(el,a,b){if(b==null||b===0){el.textContent=b===0&&a>0?'nou':'';el.className='';return}var p=Math.round((a-b)/b*100);el.textContent=(p>=0?'▲ ':'▼ ')+Math.abs(p)+' %';el.className=p>=0?'up':'down'}
function icon(i){return i&&i.indexOf('img:')===0?'<img src="'+IMG+i.slice(4)+'" alt="">':'<span class="ic">'+(i||'•')+'</span>'}
function list(el,rows,name,ic){var tot=rows.reduce(function(s,r){return s+r.n},0),max=rows.length?rows[0].n:1;
 el.innerHTML=rows.length?rows.map(function(r){var p=tot?Math.round(r.n/tot*100):0;return '<div class="row"><span class="n">'+(ic?icon(ic(r.k)):'')+esc(name(r.k))+'</span><span class="v">'+fmt(r.n)+'<em>'+p+' %</em></span><div class="bar"><i style="width:'+Math.max(2,Math.round(r.n/max*100))+'%"></i></div></div>'}).join(''):'<p class="empty">Encara no hi ha dades.</p>'}
function chart(d){var el=$('chart'),pts=[],ax=[];
 if(d.r==='avui'){var m={};d.series.forEach(function(x){m[x.k]=x.n});for(var h=0;h<24;h++)pts.push({k:h,n:m[h]||0});$('ct').firstChild.nodeValue='Visites per hora ';ax=['0 h','6 h','12 h','18 h','23 h'];$('cr').textContent='avui'}
 else{var m2={};d.series.forEach(function(x){m2[x.k]=x.n});var a=dd(d.from),b=dd(d.to),n=Math.round((b-a)/864e5)+1;if(n>90){a=new Date(b-89*864e5);n=90}
  for(var i=0;i<n;i++){var s=new Date(+a+i*864e5).toISOString().slice(0,10);pts.push({k:s,n:m2[s]||0})}
  $('ct').firstChild.nodeValue='Visites per dia ';$('cr').textContent=lbl(pts[0].k)+' – '+lbl(pts[pts.length-1].k);
  ax=n<=7?pts.map(function(p){return DW[dd(p.k).getUTCDay()]}):[lbl(pts[0].k),lbl(pts[Math.floor(n/2)].k),lbl(pts[n-1].k)]}
 var mx=Math.max.apply(null,pts.map(function(p){return p.n}).concat([1])),hi=-1;pts.forEach(function(p,i){if(p.n===mx&&p.n>0)hi=i});
 el.innerHTML=pts.map(function(p,i){return '<div'+(i===hi?' class="hi" data-v="'+p.n+'"':'')+' style="height:'+Math.round(p.n/mx*100)+'%" title="'+p.n+'"></div>'}).join('');
 el.style.gap=pts.length>30?'1px':'3px';$('ax').innerHTML=ax.map(function(x){return '<span>'+x+'</span>'}).join('')}
function load(r){document.querySelectorAll('.seg button').forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.r===r))});
 try{localStorage.setItem('ks-r',r)}catch(e){}
 fetch('/api?r='+r,{cache:'no-store'}).then(function(x){if(x.status===401){location.reload();throw 0}return x.json()}).then(function(d){
  $('live').textContent=d.live+' ara mateix';
  $('k1').textContent=fmt(d.now.visites);$('k2').textContent=fmt(d.now.visitants);$('k3').textContent=fmt(d.now.play);
  delta($('d1'),d.now.visites,d.prev.visites);delta($('d2'),d.now.visitants,d.prev.visitants);delta($('d3'),d.now.play,d.prev.play);
  chart(d);
  list($('pages'),d.pages,function(k){return PAGES[k]?PAGES[k][1]:k},function(k){return PAGES[k]?PAGES[k][0]:'📄'});
  list($('sources'),d.sources,function(k){return k},function(k){return SRC[k]||'🌐'});
  list($('regions'),d.regions,function(k){return k?(REG[k]||k):'Desconeguda'});
  list($('countries'),d.countries,function(k){return k?(CN?CN.of(k):k):'Desconegut'});
  $('recent').innerHTML=(d.recent||[]).length?d.recent.map(function(x){var t=new Date(x.ts).toLocaleString('ca',{timeZone:'Europe/Madrid',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});var pl=[x.city,x.region?(REG[x.region]||x.region):'',x.country?(CN?CN.of(x.country):x.country):''].filter(Boolean).join(', ');return '<div class="rc'+(x.skip?' off':'')+'"><b>'+esc(t)+' · '+esc(x.path==='play'?'Clic a Play':(PAGES[x.path]?PAGES[x.path][1]:x.path))+'</b><br><span>'+esc(x.src)+' · '+esc(x.ua||'?')+' · '+(x.device==='mobil'?'mòbil':'ordinador')+'</span><br><span>'+esc(pl||'?')+(x.net?' · '+esc(x.net):'')+'</span>'+(x.skip?'<br><span class="sk">No comptada: '+esc(x.skip)+'</span>':'')+'</div>'}).join(''):'<p class="empty">Encara no hi ha dades.</p>';
  var dv=d.devices,t=dv.reduce(function(s,x){return s+x.n},0),mo=(dv.filter(function(x){return x.k==='mobil'})[0]||{n:0}).n,pm=t?Math.round(mo/t*100):0;
  $('devices').innerHTML=t?'<div class="split"><i style="width:'+pm+'%;background:var(--acc)"></i><i style="width:'+(100-pm)+'%;background:var(--soft)"></i></div><div class="leg"><span><s style="background:var(--acc)"></s>Mòbil '+pm+' %</span><span><s style="background:var(--soft)"></s>Ordinador '+(100-pm)+' %</span></div>':'<p class="empty">Encara no hi ha dades.</p>';
 }).catch(function(){})}
document.querySelectorAll('.seg button').forEach(function(b){b.addEventListener('click',function(){load(b.dataset.r)})});
var r0='7';try{r0=localStorage.getItem('ks-r')||'7'}catch(e){}
load(r0);setInterval(function(){var b=document.querySelector('.seg button[aria-pressed=true]');if(b&&!document.hidden)load(b.dataset.r)},60000);
</script>`;
