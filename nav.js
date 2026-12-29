/* Historial de la web: «enrere» des de qualsevol pàgina porta a la portada, i des de la portada surts de la web.
   - De la portada a una app: entrada nova a l'historial (normal).
   - D'una pàgina a una altra que no és la portada: substitueix l'entrada (no se n'acumulen).
   - Cap a la portada des d'una pàgina oberta des de la portada: torna enrere (no en crea cap de nova).
   - Si s'entra directament a una pàgina (un enllaç d'Instagram, WhatsApp…), s'hi posa la portada al darrere. */
(function () {
  var K = 'kasaapps-nav', HOME = '/';
  function esHome(p) { return p === '/' || p === '/index.html'; }
  var aqui = esHome(location.pathname);
  function marca() { try { sessionStorage.setItem(K, '1'); } catch (e) {} }
  var veDeHome = false;
  try { veDeHome = sessionStorage.getItem(K) === '1'; sessionStorage.removeItem(K); } catch (e) {}
  if (!aqui) {
    var st = history.state || {};
    if (veDeHome) { st.kaHome = true; history.replaceState(st, ''); }
    else if (!st.kaHome) {
      /* entrada directa: la portada al darrere i aquesta pàgina al davant (mateix document) */
      var url = location.href;
      history.replaceState({ kaPortada: true }, '', HOME);
      history.pushState({ kaHome: true }, '', url);
    }
  }
  addEventListener('popstate', function (e) {
    if (e.state && e.state.kaPortada) location.reload(); // ara l'adreça és la portada: carrega-la
  });
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (a.target && a.target !== '_self' || a.hasAttribute('download')) return;
    var u = new URL(a.href, location.href);
    if (u.origin !== location.origin || /\.(apk|json|png|jpe?g)$/i.test(u.pathname)) return;
    if (u.pathname === location.pathname && u.hash) return;
    if (aqui) { if (!esHome(u.pathname)) marca(); return; } // portada → app: normal
    e.preventDefault();
    if (esHome(u.pathname)) {
      var ref = ''; try { ref = document.referrer ? new URL(document.referrer).origin + '|' + new URL(document.referrer).pathname : ''; } catch (x) {}
      if ((history.state || {}).kaHome || (ref.split('|')[0] === location.origin && esHome(ref.split('|')[1]) && history.length > 1)) history.back();
      else location.replace(u.href);
    } else { marca(); location.replace(u.href); }
  });

  /* Comptador de visites: suma 1 per visita (un cop per sessió del navegador, sense cookies; Abacus).
     A la portada, el número surt al peu (#visites), al costat de la versió. */
  var API = 'https://abacus.jasoncameron.dev/', VIS = 'kasaapps-cat/visites', ja = false;
  try { ja = sessionStorage.getItem('kasaapps-visita') === '1'; sessionStorage.setItem('kasaapps-visita', '1'); } catch (e) {}
  var TXV = { ca: ['visita', 'visites'], gl: ['visita', 'visitas'], eu: ['bisita', 'bisita'], es: ['visita', 'visitas'], en: ['visit', 'visits'] }, nv = 0;
  function pintaV() {
    var el = document.getElementById('visites'); if (!el || !(nv > 0)) return;
    var l = document.documentElement.lang, t = TXV[l] || TXV.ca;
    el.textContent = ' · ' + nv.toLocaleString(l === 'en' ? 'en' : 'es', { useGrouping: 'always' }) + ' ' + t[nv === 1 && l !== 'eu' ? 0 : 1];
    el.hidden = false;
  }
  if (window.fetch && (!ja || document.getElementById('visites')))
    fetch(API + (ja ? 'get/' : 'hit/') + VIS, { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) { if (j && typeof j.value === 'number') { nv = j.value; pintaV(); } }).catch(function () {});
  new MutationObserver(pintaV).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
