# Kasa Apps

Web de Kasa Apps: https://kasaapps.cat (GitHub Pages, branca main).

- `index.html`: la portada: una llista amb una fila per app (cap a la seva pàgina), dues columnes a l'ordinador. Una app nova és una fila més.
- `fit/`, `inversio/`, `parking/`: la pàgina de cada app (les dues últimes, «Properament»).
- `manifest.webmanifest` i `img/kasa-apps-*.png`: icona de Kasa Apps i obertura a pantalla completa quan s'afegeix a l'inici.
- `style.css`: els estils de totes les pàgines (colors clars).
- `kasafit/`: enllaç curt (kasaapps.cat/kasafit) que porta a Kasa Fit a Google Play.
- `CNAME`: el domini propi.
- `fotos/`: la pàgina de Kasa Marc de fotos (descàrrega gratis i privacitat). Només per a Android: en iPhone i iPad surt un avís en lloc de la descàrrega. Si no hi ha `fotos/kasa-fotos.apk`, el botó diu «La descàrrega arriba aviat». Cada versió nova: copiar l'APK de la «release» de `marco-de-fotos` a `fotos/kasa-fotos.apk` i posar el seu número a `fotos/version.json` (`{"code": 23, "v": "1.23"}`): l'app el mira en obrir-se i avisa «Hi ha una versió nova».
- `fotos/dropbox/`: on torna Dropbox en donar permís; obre l'app. L'adreça està registrada a Dropbox: no la canviïs.

- `parking/`: la pàgina de Kasa Parking (On està?). L'APK es baixa d'aquí mateix (`parking/kasa-parking.apk`, amb el progrés al botó, com Kasa Marc de fotos: `baixada.js`). Cada versió nova d'On està?: copiar el `kasa-parking.apk` de la «release» d'`On-esta` a `parking/kasa-parking.apk` (l'avís dins de l'app continua fent servir GitHub).

- `organitzar/`: la pàgina de Kasa Organitzar Fotos. Cada versió nova: copiar el `kasa-fotos.apk` de la «release» de `Kasa-Gestion-Fotos` a `organitzar/kasa-organitzar-fotos.apk`. No confondre amb `fotos/kasa-fotos.apk`, que és la de Kasa Marc de fotos.

- Versió de la web: dins d'`index.html` (`<span id="versio">`, al peu de la portada). Pujar-la a cada canvi publicat; si un canvi toca un .js o un .css, pujar també el seu `?v=` a tots els HTML perquè el mòbil no faci servir el vell. Al costat, el comptador de visites (`nav.js`, un cop per sessió).
