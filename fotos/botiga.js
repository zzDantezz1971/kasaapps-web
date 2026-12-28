// Pàgines de Kasa Fotos: idioma i descàrrega (l'app és gratis).
(function () {
  var $ = function (i) { return document.getElementById(i); };
  /* Idioma: el català és a l'HTML; castellà i anglès, als atributs data-es i data-en */
  var L = 'ca';
  try { L = localStorage.getItem('kasa-idioma') || ''; } catch (e) {}
  if (!/^(ca|es|en)$/.test(L)) L = (navigator.languages || [navigator.language || 'ca']).map(function (l) { return l.slice(0, 2); }).filter(function (l) { return /^(ca|es|en)$/.test(l); })[0] || (/^(gl|eu)/.test(navigator.language) ? 'es' : 'ca');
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
})();
