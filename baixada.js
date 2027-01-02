/* Baixada de l'APK des de kasaapps.cat (Kasa Marc de fotos i Kasa Parking): el botó #baixa s'omple amb el progrés i, en acabar,
   surt el recuadre #fet «Ja està baixada!». En iPhone/iPad, l'avís #ios en lloc del botó. Si l'app ja hi és
   instal·lada (Chrome per a Android; l'app ho declara amb asset_statements), el botó la fa obrir.
   El botó porta data-apk (l'arxiu), data-mida (mida aproximada, per al progrés), data-app (paquet) i data-obre (intent).
   Els textos del botó segueixen l'idioma de la pàgina (atribut lang de <html>). */
(function () {
  var $ = function (i) { return document.getElementById(i); };
  var b = $('baixa');
  if (!b) return;
  var tx = b.querySelector('span'), APK = b.getAttribute('data-apk'), estat = 'baixa', pc = 0, baixant = false;
  var TX = {
    baixa: { ca: 'Baixa-la per a Android', gl: 'Descárgaa para Android', eu: 'Deskargatu Android-erako', es: 'Descargar para Android', en: 'Download for Android' },
    baixant: { ca: 'Baixant… {p} %', gl: 'Descargando… {p} %', eu: 'Deskargatzen… % {p}', es: 'Descargando… {p} %', en: 'Downloading… {p}%' },
    obre: { ca: 'Obre l’app', gl: 'Abrir a app', eu: 'Ireki aplikazioa', es: 'Abrir la app', en: 'Open the app' },
    aviat: { ca: 'La descàrrega arriba aviat', gl: 'A descarga chega axiña', eu: 'Deskarga laster', es: 'La descarga llega pronto', en: 'Download coming soon' }
  };
  function pinta() { var t = TX[estat]; tx.textContent = (t[document.documentElement.lang] || t.ca).replace('{p}', pc); }
  function posa(e, p) { estat = e; if (p != null) { pc = p; b.style.setProperty('--p', p + '%'); } pinta(); }
  new MutationObserver(pinta).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  pinta();

  /* iPhone i iPad (l'iPad es presenta com un Mac amb pantalla tàctil) */
  if ($('ios') && (/iPhone|iPad|iPod/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1))) {
    $('ios').hidden = false; b.hidden = true;
    var st = document.querySelector('.steps'); if (st) st.hidden = true;
  }
  /* Si encara no hi ha l'APK, el botó ho diu en lloc de baixar res */
  fetch(APK, { method: 'HEAD' }).then(function (r) { if (!r.ok) throw 0; }).catch(function () {
    if (estat === 'obre') return;
    b.removeAttribute('href'); b.classList.add('off'); posa('aviat');
  });

  function acaba() { baixant = false; b.classList.remove('baixant'); b.removeAttribute('aria-busy'); posa('baixa', 0); }
  if (window.ReadableStream && window.fetch) b.addEventListener('click', function (e) {
    if (!b.hasAttribute('href') || estat === 'obre') return;
    e.preventDefault();
    if (baixant) return;
    baixant = true; if ($('fet')) $('fet').hidden = true; b.classList.add('baixant'); b.setAttribute('aria-busy', 'true'); posa('baixant', 0);
    fetch(APK, { cache: 'no-cache' }).then(function (r) {
      if (!r.ok || !r.body) throw 0;
      var total = !r.headers.get('content-encoding') && +r.headers.get('content-length') || +b.getAttribute('data-mida') || 2000000;
      var van = 0, trossos = [], lector = r.body.getReader();
      return (function llegeix() {
        return lector.read().then(function (x) {
          if (x.done) return trossos;
          trossos.push(x.value); van += x.value.length; posa('baixant', Math.min(99, Math.floor(van / total * 100)));
          return llegeix();
        });
      })();
    }).then(function (t) {
      posa('baixant', 100);
      var u = URL.createObjectURL(new Blob(t, { type: 'application/vnd.android.package-archive' })), a = document.createElement('a');
      a.href = u; a.download = APK.split('/').pop(); document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(u); }, 60000);
      setTimeout(function () { acaba(); if ($('fet')) { $('fet').hidden = false; $('fet').scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } }, 700);
    }).catch(function () { acaba(); location.href = APK; });
  });

  if (navigator.getInstalledRelatedApps) navigator.getInstalledRelatedApps().then(function (apps) {
    if (!apps.some(function (a) { return a.id === b.getAttribute('data-app'); })) return;
    b.removeAttribute('download'); b.classList.remove('off'); b.setAttribute('href', b.getAttribute('data-obre')); posa('obre');
  }).catch(function () {});
})();
