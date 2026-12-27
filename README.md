# Captain’s Suite

Quellstand von [captain-suite.com](https://captain-suite.com/el/) vom 26. Dezember 2026.

- `src/` enthält den aus der Source Map des Cloudflare Workers wiederhergestellten Quellcode.
- `public/` enthält die statischen Dateien der Website.
- `preview-data/` enthält einen Stand der veröffentlichten Sanity-Inhalte für die lokale Vorschau.

## Lokale Vorschau

Mit Node.js 22.12 oder neuer im Projektordner zuerst `npm ci` ausführen und dann `node preview.mjs` starten.
Die Vorschau ist auf [Griechisch](http://127.0.0.1:4187/el/), [Deutsch](http://127.0.0.1:4187/de/) und [Englisch](http://127.0.0.1:4187/en/) verfügbar.
Für externe Bilder wird eine Internetverbindung benötigt.

Die Vorschau rendert die Seiten lokal. Die Cloudflare-Konfiguration und die produktiven Dienste sind nicht enthalten. Der frühere Mobirise-Stand liegt auf dem Branch `gh-pages`.
