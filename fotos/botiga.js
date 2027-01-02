// Pàgines de Kasa Marc de fotos: idioma. La descàrrega és a /baixada.js.
(function () {
  var $ = function (i) { return document.getElementById(i); };
  /* Idioma: el català és a l'HTML; la resta, als atributs data-gl, data-eu, data-es i data-en.
     El mateix idioma que a tot kasaapps.cat (kasaapps-lang). Ordre: el triat → regió des d'on es connecta (GeoJS, sense cookies) → català */
  var LL = /^(ca|gl|eu|es|en)$/, L = 'ca';
  function desat() { try { return localStorage.getItem('kasaapps-lang') || ''; } catch (e) { return ''; } }
  var els = [].slice.call(document.querySelectorAll('[data-es]'));
  els.forEach(function (e) { e.dataset.ca = e.textContent; });
  function lang(l) {
    L = l; document.documentElement.lang = l;
    els.forEach(function (e) { e.textContent = e.dataset[l] || e.dataset.ca; });
    [].forEach.call(document.querySelectorAll('.lang button'), function (b) { b.setAttribute('aria-pressed', String(b.dataset.l === l)); });
  }
  [].forEach.call(document.querySelectorAll('.lang button'), function (b) { b.onclick = function () { try { localStorage.setItem('kasaapps-lang', b.dataset.l); } catch (e) {} lang(b.dataset.l); }; });
  var q = (location.search.match(/[?&]lang=(ca|gl|eu|es|en)/) || [])[1], d = q || desat();
  lang(LL.test(d) ? d : 'ca');
  if (!LL.test(d)) {
    var auto = ''; try { auto = sessionStorage.getItem('kasaapps-lang-auto') || ''; } catch (e) {}
    if (LL.test(auto)) lang(auto);
    else if (window.fetch) {
      var ctl = window.AbortController ? new AbortController() : null;
      if (ctl) setTimeout(function () { ctl.abort(); }, 2500);
      fetch('https://get.geojs.io/v1/ip/geo.json', ctl ? { signal: ctl.signal } : {}).then(function (r) { return r.json(); }).then(function (g) {
        var reg = String((g && g.region) || '').toLowerCase(), es = g && g.country_code === 'ES';
        var l = es && /galic/.test(reg) ? 'gl' : es && /basque|vasco|euskadi/.test(reg) ? 'eu' : 'ca';
        try { sessionStorage.setItem('kasaapps-lang-auto', l); } catch (e) {}
        if (!desat()) lang(l);
      }).catch(function () {});
    }
  }
})();
