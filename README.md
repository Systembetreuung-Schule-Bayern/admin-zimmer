# Systembetreuung kompakt

Infoseite für pädagogische Systembetreuer an Grund- und Mittelschulen in Bayern. Gebaut mit [Docusaurus](https://docusaurus.io/).

Live: https://systembetreuung-bayern.de (Weiterleitungen: systembetreuung-schule-bayern.de, systembetreuung-schule.de)

## So funktioniert das Veröffentlichen

* Inhalte liegen als Markdown in `docs/` (ein Ordner pro Bereich).
* Jede Änderung kommt über einen Pull Request. Die GitHub Action baut die Seite und bricht ab, wenn ein Link defekt ist.
* Nach dem Mergen in `main` baut die Action die Seite neu und legt sie auf den Branch `gh-pages`. GitHub Pages liefert sie von dort aus.
* Einmalig nötig: **Settings → Pages → Source: „Deploy from a branch“, Branch `gh-pages`, Ordner `/ (root)`**.

Lokal testen (Node 20):

```bash
npm ci
npm start        # Vorschau unter http://localhost:3000/
npm run build    # vollständiger Build mit Linkprüfung
```

## Neue Seite anlegen

Datei in den passenden Ordner unter `docs/` legen, mit diesem Kopf:

```markdown
---
sidebar_position: 3
sidebar_label: "Kurzer Titel fürs Menü"
description: "Ein Satz für Google (max. ca. 155 Zeichen)."
---
```

Am Ende jeder Seite stehen die Quellen. Was nicht sicher belegt ist, wird mit einer Hinweisbox markiert.

## Eigene Domain einrichten

Quelle: [GitHub Docs: Managing a custom domain](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)

1. **Domain kaufen** bei einem Anbieter mit DNS-Verwaltung.
2. **Domain bei GitHub verifizieren** (schützt vor Übernahme): Profilbild → Settings → Pages → „Add a domain“. GitHub zeigt einen TXT-Eintrag (`_github-pages-challenge-…`). Diesen beim Domain-Anbieter anlegen, dann „Verify“ klicken. Den TXT-Eintrag dauerhaft stehen lassen.
3. **Domain im Repo eintragen:** Settings → Pages → „Custom domain“ → Save. Das zuerst, dann DNS.
4. **DNS beim Anbieter setzen** (eventuelle Standard-Einträge des Anbieters vorher löschen):

   | Typ | Name | Wert |
   | :--- | :--- | :--- |
   | A | @ | 185.199.108.153 |
   | A | @ | 185.199.109.153 |
   | A | @ | 185.199.110.153 |
   | A | @ | 185.199.111.153 |
   | AAAA | @ | 2606:50c0:8000::153 |
   | AAAA | @ | 2606:50c0:8001::153 |
   | AAAA | @ | 2606:50c0:8002::153 |
   | AAAA | @ | 2606:50c0:8003::153 |
   | CNAME | www | systembetreuung-schule-bayern.github.io |

5. **Seite umstellen** (erledigt): `url` = `https://systembetreuung-bayern.de`, `baseUrl` = `/`, Datei `static/CNAME`, Sitemap-Adresse in `static/robots.txt`.
6. Nach bis zu 24 Stunden unter Settings → Pages **„Enforce HTTPS“** aktivieren.

## Besucherstatistik (Umami Cloud)

Seitenaufrufe zählt `src/clientModules/besucherstatistik.js` ohne Cookies und ohne fremdes Skript. Die Website-ID aus dem Umami-Konto steht oben in der Datei. Ist sie leer, wird nichts gesendet. Wer ändert, was gesendet wird, muss auch Abschnitt 5 in `src/pages/datenschutz.md` anpassen.

## Bei Google anmelden (Search Console)

1. [search.google.com/search-console](https://search.google.com/search-console) öffnen, mit einem Google-Konto anmelden.
2. Property vom Typ **„Domain“** für `systembetreuung-bayern.de` hinzufügen. Google zeigt einen TXT-Eintrag (`google-site-verification=…`). Diesen bei Dynadot im DNS der Domain als **TXT-Eintrag für den Host `@`** ergänzen (die vorhandenen A-, AAAA-, CNAME- und GitHub-TXT-Einträge bleiben). Dann in der Search Console auf „Bestätigen“ klicken; die DNS-Änderung kann einige Minuten bis Stunden dauern.
3. Unter „Sitemaps“ die Adresse `https://systembetreuung-bayern.de/sitemap.xml` einreichen.
4. Unter „URL-Prüfung“ die Startseite prüfen und „Indexierung beantragen“ klicken (beschleunigt die erste Aufnahme).
5. Nach einigen Tagen unter „Seiten“ prüfen, ob alle Seiten indexiert sind.

Die Nebendomains brauchen keine eigene Property: Sie leiten per Weiterleitungsseite auf die Hauptdomain und verweisen per `canonical` darauf.

## Bei Bing anmelden (Bing Webmaster Tools)

Den Bing-Index nutzen auch andere Suchdienste mit, z. B. DuckDuckGo.

1. [bing.com/webmasters](https://www.bing.com/webmasters) öffnen und anmelden.
2. „Aus der Google Search Console importieren“ wählen. Damit werden Bestätigung und Sitemap übernommen, ein eigener DNS-Eintrag ist nicht nötig.

### Automatische Meldung an Bing (IndexNow)

Nach jeder Veröffentlichung meldet der Workflow neue, geänderte und entfernte Seiten per [IndexNow](https://www.indexnow.org/documentation) an Bing. Bing gibt die Meldung an die anderen IndexNow-Suchmaschinen weiter (u. a. Yandex, Seznam, Naver, Yep); DuckDuckGo bezieht seine klassischen Treffer größtenteils von Bing. Google nimmt an IndexNow nicht teil, dort wirkt weiter die Sitemap.

- Schlüsseldatei: `static/1b9c61b6bb089811dec37d6782212954.txt` (muss öffentlich erreichbar bleiben, nicht löschen)
- Skript: `scripts/indexnow.mjs`. Es vergleicht die neue Sitemap mit der zuletzt veröffentlichten (Änderungsdatum je Seite), wartet, bis GitHub Pages die neue Fassung ausliefert, und meldet nur die geänderten Seiten.
- Die Meldung läuft als eigener Job „indexnow“ nach dem Build. Ein neuer Push bricht sie nicht ab, sie wird hinten angestellt.
- Ergebnis: im Actions-Protokoll unter „Geänderte Seiten per IndexNow melden“ und in den Bing Webmaster Tools unter „IndexNow“. Ein Fehler dort stoppt die Veröffentlichung nicht.
- Nachholen, falls eine Meldung ausgefallen ist: unter Actions → „Bauen und veröffentlichen“ → „Run workflow“ bei `indexnow_seit` ein Datum (JJJJ-MM-TT) eintragen. Dann werden alle Seiten gemeldet, die seit diesem Tag geändert wurden.

## Was die Seite für Suchmaschinen mitbringt

- `sitemap.xml` mit Änderungsdatum je Seite (aus der Git-Historie), ohne die Suchseite
- `robots.txt` mit Verweis auf die Sitemap
- `llms.txt`: Inhaltsübersicht für KI-Suchdienste, wird beim Build automatisch aus Titeln und Beschreibungen erzeugt (`src/plugins/llms-txt.js`)
- je Seite: eigener Titel, `description`, `canonical`, Brotkrumen-Daten (schema.org); Startseite zusätzlich `WebSite`-Daten
- Vorschaubild für geteilte Links: `static/img/og-bild.png` (1200 × 630 px)

Bei neuen Seiten im Frontmatter immer `title` (aussagekräftig, mit Bezug zu Schule/Bayern, höchstens 44 Zeichen, damit der Seitentitel samt „ | Systembetreuung kompakt“ unter 70 Zeichen bleibt) und `description` (etwa 100 bis 160 Zeichen) setzen. Längere Werte werden in der Trefferliste abgeschnitten, und die Seitenprüfung der Bing Webmaster Tools markiert sie.

## „Zuletzt geprüft“ und „Was ist neu“

- Jede Inhaltsseite braucht im Frontmatter `geprueft: JJJJ-MM-TT`. Das Datum erscheint unter der Überschrift. Fehlt es, bricht der Build ab.
- Das Datum nur dann ändern, wenn die **ganze** Seite mit ihren Quellen verglichen wurde (bei reinen Praxisseiten: vollständig durchgesehen). Kleine Textänderungen ändern es nicht. Wurden Abschnitte zu verschiedenen Zeiten geprüft, gilt das ältere Datum.
- Neue Seiten, neue Vorlagen und inhaltliche Korrekturen in `docs/was-ist-neu.md` oben eintragen.
- „Fehler melden“ in der Fußzeile: Adresse in `docusaurus.config.js`, Betreff und Text in `src/theme/Footer/LinkItem`.

Hinweis: `robots.txt` wird von Suchmaschinen nur im Hauptverzeichnis einer Domain gelesen. Sie wirkt also erst mit der eigenen Domain.
