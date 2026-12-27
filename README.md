# Kasa Apps

Web de Kasa Apps: https://kasaapps.cat (GitHub Pages, branca main).

- `index.html`: la portada, amb un botó per app (cap a la seva pàgina).
- `fit/`, `inversio/`, `parking/`: la pàgina de cada app (les dues últimes, «Properament»).
- `manifest.webmanifest` i `img/kasa-apps-*.png`: icona de Kasa Apps i obertura a pantalla completa quan s'afegeix a l'inici.
- `style.css`: els estils de totes les pàgines (colors clars).
- `kasafit/`: enllaç curt (kasaapps.cat/kasafit) que porta a Kasa Fit a Google Play.
- `CNAME`: el domini propi.
- `stats-worker/`: Kasa Stats, el comptador de visites (sense cookies) i el panell privat. És un Cloudflare Worker amb una base de dades D1; el publica `.github/workflows/stats.yml` amb els secrets `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID` i `STATS_PASSWORD` (la contrasenya del panell).
- `llicencies/`: Kasa Llicències, el servidor de proves gratuïtes i compres de les apps que es baixen de la web (Worker + D1). El publica `.github/workflows/llicencies.yml` amb els mateixos secrets; el panell fa servir la contrasenya de Kasa Stats.
- `fotos/`: la pàgina de Kasa Fotos (descàrrega, compra, gràcies, privacitat). Encara no s'enllaça des de la portada i té `noindex` fins que es vengui de veritat. El pagament és Stripe Managed Payments: cal el secret `STRIPE_KEY`.
