// Pàgines de Kasa Fotos: idioma i descàrrega (l'app és gratis).
(function () {
  var $ = function (i) { return document.getElementById(i); };
  /* Idioma: el català és a l'HTML; castellà i anglès, als atributs data-es i data-en */
  var L = 'ca';
  try { L = localStorage.getItem('kasa-idioma') || ''; } catch (e) {}
  if (!/^(ca|es|en)$/.test(L)) L = 'ca'; // sempre en català fins que es tria un altre idioma
  var els = [].slice.call(document.querySelectorAll('[data-es]'));
  els.forEach(function (e) { e.dataset.ca = e.textContent; });
  function lang(l) {
    L = l; document.documentElement.lang = l;
    els.forEach(function (e) { e.textContent = e.dataset[l]; });
    [].forEach.call(document.querySelectorAll('[data-lang]'), function (b) { b.setAttribute('aria-pressed', b.dataset.lang === l); });
  }
  [].forEach.call(document.querySelectorAll('[data-lang]'), function (b) { b.onclick = function () { try { localStorage.setItem('kasa-idioma', b.dataset.lang); } catch (e) {} lang(b.dataset.lang); }; });
  lang(L);
  /* iPhone i iPad (l'iPad es presenta com un Mac amb pantalla tàctil): avís en lloc de la descàrrega */
  if ($('ios') && (/iPhone|iPad|iPod/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1))) {
    $('ios').hidden = false; $('baixa').hidden = true; document.querySelector('.steps').hidden = true;
  }
  var AVIAT = { ca: 'La descàrrega arriba aviat', es: 'La descarga llega pronto', en: 'Download coming soon' };
  /* Si encara no hi ha l'APK, el botó ho diu en lloc de baixar res */
  if ($('baixa')) fetch('kasa-fotos.apk', { method: 'HEAD' }).then(function (r) { if (!r.ok) throw 0; }).catch(function () { var a = $('baixa'); a.removeAttribute('href'); a.classList.add('off'); var sp = a.querySelector('span'); sp.dataset.ca = AVIAT.ca; sp.dataset.es = AVIAT.es; sp.dataset.en = AVIAT.en; sp.textContent = AVIAT[L]; });

  /* Baixada amb progrés: el botó s'omple. Si falla, es fa la baixada normal de l'enllaç */
  var b = $('baixa'), tx = b && b.querySelector('span'), baixant = false;
  function diu(ca, es, en) { tx.dataset.ca = ca; tx.dataset.es = es; tx.dataset.en = en; tx.textContent = tx.dataset[L]; }
  function pas(p) { b.style.setProperty('--p', p + '%'); diu('Baixant… ' + p + ' %', 'Descargando… ' + p + ' %', 'Downloading… ' + p + '%'); }
  function acaba() {
    baixant = false; b.classList.remove('baixant'); b.removeAttribute('aria-busy');
    diu('Baixa-la per a Android', 'Descargar para Android', 'Download for Android');
  }
  if (b && window.ReadableStream && window.fetch) b.addEventListener('click', function (e) {
    if (!b.hasAttribute('href')) return;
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
})();
