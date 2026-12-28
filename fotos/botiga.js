// Pàgines de Kasa Fotos: idioma, compra i codi. El cobrament el fa Stripe; aquí no passa cap dada de targeta.
(function () {
  var API = 'https://kasa-llicencies.kasaapps.workers.dev/v1/';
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
  var T = {
    tancada: ['La compra encara no està oberta. Pots fer servir la prova de 30 dies.', 'La compra aún no está abierta. Puedes usar la prueba de 30 días.', 'Purchases are not open yet. You can use the 30-day trial.'],
    prova: ['Mode de proves: no es cobra res de veritat.', 'Modo de pruebas: no se cobra nada de verdad.', 'Test mode: no real money is charged.'],
    obrint: ['Obrint el pagament…', 'Abriendo el pago…', 'Opening payment…'],
    error: ['No s’ha pogut obrir el pagament. Torna-ho a provar d’aquí a una estona.', 'No se ha podido abrir el pago. Vuelve a probar dentro de un rato.', 'The payment could not be opened. Please try again in a while.'],
    marca: ['Marca primer la casella.', 'Marca primero la casilla.', 'Tick the box first.'],
    esperant: ['Esperant la confirmació del pagament…', 'Esperando la confirmación del pago…', 'Waiting for the payment to be confirmed…'],
    lent: ['El pagament encara no està confirmat. Torna a carregar aquesta pàgina d’aquí a uns minuts.', 'El pago aún no está confirmado. Recarga esta página dentro de unos minutos.', 'The payment is not confirmed yet. Reload this page in a few minutes.'],
    noexisteix: ['No trobem aquesta compra. Si has pagat, escriu-nos i ho mirem.', 'No encontramos esta compra. Si has pagado, escríbenos y lo miramos.', 'We cannot find this purchase. If you paid, write to us and we will look into it.'],
    fet: ['Ja està activada en aquesta tauleta. Torna a l’app i continua.', 'Ya está activada en esta tableta. Vuelve a la app y continúa.', 'It is already active on this tablet. Go back to the app and carry on.'],
    escriu: ['Obre Kasa Fotos a la tauleta, ves a General, Llicència, i escriu aquest codi.', 'Abre Kasa Fotos en la tableta, ve a General, Licencia, y escribe este código.', 'Open Kasa Fotos on the tablet, go to General, Licence, and enter this code.'],
    teva: ['Ja l’has comprada en aquest navegador. Aquest és el teu codi:', 'Ya la has comprado en este navegador. Este es tu código:', 'You already bought it in this browser. This is your code:'],
    copiat: ['Copiat', 'Copiado', 'Copied'],
    aviat: ['La descàrrega arriba aviat', 'La descarga llega pronto', 'Download coming soon']
  };
  var t = function (k) { return T[k][{ ca: 0, es: 1, en: 2 }[L]]; };
  var post = function (p, b) { return fetch(API + p, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(b) }).then(function (r) { return r.json(); }); };

  /* Si ja s'ha comprat des d'aquest navegador, es mostra el codi en lloc de tornar-la a oferir */
  if ($('compra-b')) {
    var meu = '';
    try { meu = localStorage.getItem('kasa-fotos-codi') || ''; } catch (e) {}
    if (/^KASA(-[A-Z2-9]{4}){3}$/.test(meu)) {
      $('ja').hidden = false; $('ja-t').textContent = t('teva'); $('ja-c').textContent = meu; $('ja-n').textContent = t('escriu');
      $('nova').hidden = true;
    }
  }

  /* Compra */
  if ($('compra-b')) {
    // El codi anònim de la tauleta arriba darrere de #, que no surt mai del navegador
    var d = (location.hash.match(/^#d=([0-9a-f]{64})$/) || [])[1] || '';
    if (d) { history.replaceState(null, '', location.pathname + '#compra'); $('compra').scrollIntoView(); }
    var mode = '';
    fetch(API + 'botiga').then(function (r) { return r.json(); }).then(function (b) {
      mode = b.estat;
      if (b.estat === 'tancada') { $('avis').textContent = t('tancada'); return; }
      if (b.estat === 'prova') $('avis').textContent = t('prova');
      $('compra-b').disabled = false;
    }).catch(function () { $('avis').textContent = t('error'); });
    $('compra-b').onclick = function () {
      if (!$('ok').checked) { $('avis').textContent = t('marca'); $('ok').focus(); return; }
      $('compra-b').disabled = true; $('avis').textContent = t('obrint');
      post('compra', { app: 'fotos', dispositiu: d }).then(function (r) {
        if (!r.url) throw 0;
        location.href = r.url;
      }).catch(function () { $('avis').textContent = t('error'); $('compra-b').disabled = false; });
    };
    addEventListener('pageshow', function (e) { if (e.persisted) { $('compra-b').disabled = false; $('avis').textContent = mode === 'prova' ? t('prova') : ''; } });
    fetch('kasa-fotos.apk', { method: 'HEAD' }).then(function (r) { if (!r.ok) throw 0; }).catch(function () { var a = $('baixa'); a.removeAttribute('href'); a.classList.add('off'); a.querySelector('span').textContent = t('aviat'); });
  }

  /* Gràcies */
  if ($('codi')) {
    var s = new URLSearchParams(location.search).get('s') || '', n = 0;
    var look = function () {
      post('pagament', { sessio: s }).then(function (r) {
        if (r.estat === 'pagada') {
          try { localStorage.setItem('kasa-fotos-codi', r.codi); } catch (e) {}
          $('codi').textContent = r.codi; $('cc').hidden = false; $('estat').textContent = t(r.activada ? 'fet' : 'escriu');
        } else if (r.error === 'no trobat') $('estat').textContent = t('noexisteix');
        else if (++n < 15) setTimeout(look, 3000);
        else $('estat').textContent = t('lent');
      }).catch(function () { if (++n < 15) setTimeout(look, 3000); else $('estat').textContent = t('lent'); });
    };
    $('estat').textContent = t('esperant');
    if (s) look(); else $('estat').textContent = t('noexisteix');
    $('copia').onclick = function () { navigator.clipboard.writeText($('codi').textContent).then(function () { $('copia').textContent = t('copiat'); }); };
  }
})();
