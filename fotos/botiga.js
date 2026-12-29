// Pàgines de Kasa Fotos: idioma i descàrrega (l'app és gratis).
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
  /* iPhone i iPad (l'iPad es presenta com un Mac amb pantalla tàctil): avís en lloc de la descàrrega */
  if ($('ios') && (/iPhone|iPad|iPod/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1))) {
    $('ios').hidden = false; $('baixa').hidden = true; document.querySelector('.steps').hidden = true;
  }
  var AVIAT = { ca: 'La descàrrega arriba aviat', gl: 'A descarga chega axiña', eu: 'Deskarga laster', es: 'La descarga llega pronto', en: 'Download coming soon' };
  /* Si encara no hi ha l'APK, el botó ho diu en lloc de baixar res */
  if ($('baixa')) fetch('kasa-fotos.apk', { method: 'HEAD' }).then(function (r) { if (!r.ok) throw 0; }).catch(function () { var a = $('baixa'); a.removeAttribute('href'); a.classList.add('off'); var sp = a.querySelector('span'); ['ca', 'gl', 'eu', 'es', 'en'].forEach(function (k) { sp.dataset[k] = AVIAT[k]; }); sp.textContent = AVIAT[L]; });

  /* Baixada amb progrés: el botó s'omple. Si falla, es fa la baixada normal de l'enllaç */
  var b = $('baixa'), tx = b && b.querySelector('span'), baixant = false;
  function diu(ca, gl, eu, es, en) { tx.dataset.ca = ca; tx.dataset.gl = gl; tx.dataset.eu = eu; tx.dataset.es = es; tx.dataset.en = en; tx.textContent = tx.dataset[L]; }
  function pas(p) { b.style.setProperty('--p', p + '%'); diu('Baixant… ' + p + ' %', 'Descargando… ' + p + ' %', 'Deskargatzen… % ' + p, 'Descargando… ' + p + ' %', 'Downloading… ' + p + '%'); }
  function acaba() {
    baixant = false; b.classList.remove('baixant'); b.removeAttribute('aria-busy');
    diu('Baixa-la per a Android', 'Descárgaa para Android', 'Deskargatu Android-erako', 'Descargar para Android', 'Download for Android');
  }
  if (b && window.ReadableStream && window.fetch) b.addEventListener('click', function (e) {
    if (!b.hasAttribute('href')) return;
    if (b.dataset.ja) return; // ja instal·lada: l'enllaç obre l'app
    e.preventDefault();
    if (baixant) return;
    baixant = true; $('fet').hidden = true; b.classList.add('baixant'); b.setAttribute('aria-busy', 'true'); pas(0);
    fetch('kasa-fotos.apk', { cache: 'no-cache' }).then(function (r) {
      if (!r.ok || !r.body) throw 0;
      var total = !r.headers.get('content-encoding') && +r.headers.get('content-length') || 1800000, van = 0, trossos = [], lector = r.body.getReader();
      return (function llegeix() {
        return lector.read().then(function (x) {
          if (x.done) return trossos;
          trossos.push(x.value); van += x.value.length; pas(Math.min(99, Math.floor(van / total * 100)));
          return llegeix();
        });
      })();
    }).then(function (t) {
      pas(100);
      var u = URL.createObjectURL(new Blob(t, { type: 'application/vnd.android.package-archive' })), a = document.createElement('a');
      a.href = u; a.download = 'kasa-fotos.apk'; document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(u); }, 60000);
      setTimeout(function () { acaba(); $('fet').hidden = false; $('fet').scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }, 700);
    }).catch(function () { acaba(); location.href = 'kasa-fotos.apk'; });
  });

  /* L'app ja hi és instal·lada (Chrome per a Android; l'app ho declara amb asset_statements): el botó la fa obrir */
  if (b && navigator.getInstalledRelatedApps) navigator.getInstalledRelatedApps().then(function (apps) {
    if (!apps.some(function (a) { return a.id === b.dataset.app; })) return;
    b.dataset.ja = '1'; b.removeAttribute('download'); b.classList.remove('off'); b.setAttribute('href', b.dataset.obre);
    diu('Obre l’app', 'Abrir a app', 'Ireki aplikazioa', 'Abrir la app', 'Open the app');
  }).catch(function () {});
})();
