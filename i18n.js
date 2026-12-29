/* Idioma de la web: català (al HTML), gallec i basc.
   Ordre: el que hagi triat el visitant (desat) → regió des d'on es connecta (GeoJS, sense cookies) → català. */
(function () {
  var M = 'mailto:info@kasaapps.cat?subject=';
  var T = {
    gl: {
      title: 'Kasa Apps · Apps feitas con agarimo, en galego, catalán e éuscaro',
      titleFit: 'Kasa Fit · O teu ximnasio na casa, en galego, catalán e éuscaro',
      titleInv: 'Kasa Inversió · Proximamente', titlePark: 'Kasa Parking · Proximamente',
      tagline: 'Apps feitas con agarimo, en galego, catalán e éuscaro', nav: 'As nosas apps',
      fitSub: 'O teu ximnasio na casa, en galego, catalán e éuscaro',
      invSub: 'Xestiona a túa carteira de investimento',
      parkSub: 'On està? Lembra onde aparcaches', parkSub2: 'On està? Lembra onde aparcaches o coche',
      soon: 'Proximamente', stampIOS: 'Axiña na App Store',
      fotosSub: 'A tableta ou o móbil, un marco de fotos', onlyAndroid: 'Só para Android',
      talkH: 'Falamos?',
      talkIntro: 'Fago as apps escoitando a quen as usa. <b>Escríbeme</b> por calquera destes motivos:',
      why1: '<b>Atopaches un erro</b>Cóntame que pasou, en que app e con que móbil. Se podes, achega unha captura de pantalla.',
      why2: '<b>Tes unha idea de mellora</b>Algo que botes en falta, unha opción que che iría ben, un texto que non se entende…',
      why3: '<b>Queres unha app á medida</b>Tes unha idea de app (para ti, a túa entidade ou o teu negocio)? Cóntama e falamos.',
      write: 'Escríbeme',
      mail: M + encodeURIComponent('Kasa Apps: suxestión') + '&body=' + encodeURIComponent('Cóntamo aquí:\n'),
      talkLegal: 'Abrirase o teu correo cunha mensaxe preparada. Se non se abre, escribe a <a href="mailto:info@kasaapps.cat">info@kasaapps.cat</a>. Leo todas as mensaxes e respondo canto antes. Só uso o teu correo para contestarche.',
      geo: 'O idioma escóllese segundo a rexión desde a que te conectas, sen cookies. Podes cambialo arriba.',
      fitTags: 'Gratis · Voces en galego, catalán e éuscaro · Sen anuncios · Sen rexistros',
      fitDesc: 'Exercicios guiados en 3D, con conta atrás e avisos por voz en galego, catalán e éuscaro. Con material ou sen el, por tempo ou por repeticións, con historial, reloxo e medallas.',
      fitPlay: 'Descarga Kasa Fit en Google Play', privacy: 'Política de privacidade',
      press: 'Falan de nós', pressSrc: 'Ràdio Maricel · Sitges · Decembro 2026', pressGo: 'Escoita a entrevista (en catalán) →',
      invDesc: 'Unha app pensada para pequenos investidores. Axiña a atoparás en Google Play.',
      parkDesc: 'Unha app para lembrar onde aparcaches o coche, totalmente automática e en galego. Axiña a atoparás en Google Play.'
    },
    eu: {
      title: 'Kasa Apps · Arretaz egindako aplikazioak, euskaraz, katalanez eta galegoz',
      titleFit: 'Kasa Fit · Zure gimnasioa etxean, euskaraz, katalanez eta galegoz',
      titleInv: 'Kasa Inversió · Laster', titlePark: 'Kasa Parking · Laster',
      tagline: 'Arretaz egindako aplikazioak, euskaraz, katalanez eta galegoz', nav: 'Gure aplikazioak',
      fitSub: 'Zure gimnasioa etxean, euskaraz, katalanez eta galegoz',
      invSub: 'Kudeatu zure inbertsio-zorroa',
      parkSub: 'On està? Gogoratu non aparkatu duzun', parkSub2: 'On està? Gogoratu non aparkatu duzun autoa',
      soon: 'Laster', stampIOS: 'Laster App Storen',
      fotosSub: 'Tableta edo mugikorra, argazki-marko bat', onlyAndroid: 'Androiderako bakarrik',
      talkH: 'Hitz egingo dugu?',
      talkIntro: 'Erabiltzen dituztenei entzunez egiten ditut aplikazioak. <b>Idatz iezadazu</b> arrazoi hauetako edozeinengatik:',
      why1: '<b>Akats bat aurkitu duzu</b>Kontatu iezadazu zer gertatu den, zein aplikaziotan eta zein mugikorrekin. Ahal baduzu, erantsi pantaila-argazki bat.',
      why2: '<b>Hobekuntza-ideia bat duzu</b>Faltan botatzen duzun zerbait, ondo etorriko litzaizukeen aukera bat, ulertzen ez den testu bat…',
      why3: '<b>Neurrirako aplikazio bat nahi duzu</b>Aplikazio baterako ideiarik baduzu (zuretzat, zure elkartearentzat edo zure negozioarentzat)? Kontaidazu eta hitz egingo dugu.',
      write: 'Idatz iezadazu',
      mail: M + encodeURIComponent('Kasa Apps: iradokizuna') + '&body=' + encodeURIComponent('Kontatu hemen:\n'),
      talkLegal: 'Zure posta irekiko da, mezu bat prestatuta duela. Irekitzen ez bada, idatzi helbide honetara: <a href="mailto:info@kasaapps.cat">info@kasaapps.cat</a>. Mezu guztiak irakurtzen ditut eta ahalik eta lasterren erantzuten dut. Zure helbidea erantzuteko bakarrik erabiltzen dut.',
      geo: 'Hizkuntza konektatzen zaren eskualdearen arabera aukeratzen da, cookierik gabe. Goian alda dezakezu.',
      fitTags: 'Doan · Ahotsak euskaraz, katalanez eta galegoz · Iragarkirik gabe · Erregistrorik gabe',
      fitDesc: '3Dko ariketa gidatuak, atzerako kontaketarekin eta ahots-oharrekin euskaraz, katalanez eta galegoz. Materialarekin edo gabe, denboraz edo errepikapenez, historialarekin, erlojuarekin eta dominekin.',
      fitPlay: 'Deskargatu Kasa Fit Google Playn', privacy: 'Pribatutasun-politika',
      press: 'Gutaz ari dira', pressSrc: 'Ràdio Maricel · Sitges · 2026ko abendua', pressGo: 'Entzun elkarrizketa (katalanez) →',
      invDesc: 'Inbertitzaile txikientzat pentsatutako aplikazioa. Laster aurkituko duzu Google Playn.',
      parkDesc: 'Autoa non aparkatu duzun gogoratzeko aplikazioa, guztiz automatikoa eta euskaraz. Laster aurkituko duzu Google Playn.'
    }
  };
  var CA = {}, KEY = 'kasaapps-lang';
  function each(sel, fn) { Array.prototype.forEach.call(document.querySelectorAll(sel), fn); }
  each('[data-i18n]', function (el) { CA[el.getAttribute('data-i18n')] = el.innerHTML; });
  each('[data-i18n-aria]', function (el) { CA[el.getAttribute('data-i18n-aria')] = el.getAttribute('aria-label'); });
  each('[data-i18n-mail]', function (el) { CA.mail = el.getAttribute('href'); });
  function apply(lg) {
    var d = T[lg] || CA;
    each('[data-i18n]', function (el) { var k = el.getAttribute('data-i18n'); el.innerHTML = d[k] || CA[k]; });
    each('[data-i18n-aria]', function (el) { var k = el.getAttribute('data-i18n-aria'); el.setAttribute('aria-label', d[k] || CA[k]); });
    each('[data-i18n-mail]', function (el) { el.setAttribute('href', d.mail || CA.mail); });
    document.documentElement.lang = T[lg] ? lg : 'ca';
    each('.lang button', function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-l') === (T[lg] ? lg : 'ca'))); });
  }
  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  each('.lang button', function (b) {
    b.addEventListener('click', function () { var l = b.getAttribute('data-l'); set(l); apply(l); });
  });
  // Força un idioma per provar: ?lang=gl
  var q = (location.search.match(/[?&]lang=(ca|gl|eu)/) || [])[1];
  var saved = q || get();
  if (saved) { apply(saved); return; }
  apply('ca');
  var auto = sessionStorage && (function () { try { return sessionStorage.getItem(KEY + '-auto'); } catch (e) { return null; } })();
  if (auto) { apply(auto); return; }
  var ctl = window.AbortController ? new AbortController() : null;
  if (ctl) setTimeout(function () { ctl.abort(); }, 2500);
  fetch('https://get.geojs.io/v1/ip/geo.json', ctl ? { signal: ctl.signal } : {})
    .then(function (r) { return r.json(); })
    .then(function (g) {
      var reg = String((g && g.region) || '').toLowerCase();
      var lg = g && g.country_code === 'ES' && /galic/.test(reg) ? 'gl'
        : g && g.country_code === 'ES' && /basque|vasco|euskadi/.test(reg) ? 'eu' : 'ca';
      try { sessionStorage.setItem(KEY + '-auto', lg); } catch (e) {}
      if (!get()) apply(lg);
    })
    .catch(function () {});
})();
