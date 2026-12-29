/* Comptador de descàrregues: cada toc a un botó amb data-compta suma 1 (Abacus, sense cookies ni dades personals)
   i el número surt en petit al <p data-comptador> amb la mateixa clau. «Obre l'app» no compta. */
(function () {
  var API = 'https://abacus.jasoncameron.dev/', NS = 'kasaapps-cat/';
  var TX = { ca: ['descàrrega', 'descàrregues'], gl: ['descarga', 'descargas'], eu: ['deskarga', 'deskarga'], es: ['descarga', 'descargas'], en: ['download', 'downloads'] };
  var val = {};
  function each(sel, fn) { Array.prototype.forEach.call(document.querySelectorAll(sel), fn); }
  function pinta() {
    var l = document.documentElement.lang, t = TX[l] || TX.ca;
    each('[data-comptador]', function (p) {
      var n = val[p.getAttribute('data-comptador')];
      if (!(n > 0)) { p.hidden = true; return; }
      var num = n.toLocaleString(l === 'en' ? 'en' : 'es', { useGrouping: 'always' });
      p.textContent = l === 'eu' ? num + ' ' + t[1] : num + ' ' + t[n === 1 ? 0 : 1];
      p.hidden = false;
    });
  }
  function demana(camí, clau) {
    return fetch(API + camí + NS + clau, { cache: 'no-store', keepalive: true }).then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) { if (j && typeof j.value === 'number') { val[clau] = j.value; pinta(); } }).catch(function () {});
  }
  each('[data-comptador]', function (p) { demana('get/', p.getAttribute('data-comptador')); });
  each('[data-compta]', function (a) {
    a.addEventListener('click', function () {
      if (/^intent:/.test(a.getAttribute('href') || '') || !a.hasAttribute('href')) return;
      demana('hit/', a.getAttribute('data-compta'));
    });
  });
  new MutationObserver(pinta).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
