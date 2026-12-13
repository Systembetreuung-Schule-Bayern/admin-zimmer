# Admin-Zimmer

Infoseite für pädagogische Systembetreuer an Grund- und Mittelschulen in Bayern. Gebaut mit [Docusaurus](https://docusaurus.io/).

Live: https://systembetreuung-schule-bayern.github.io/admin-zimmer/

## So funktioniert das Veröffentlichen

* Inhalte liegen als Markdown in `docs/` (ein Ordner pro Bereich).
* Jede Änderung kommt über einen Pull Request. Die GitHub Action baut die Seite und bricht ab, wenn ein Link defekt ist.
* Nach dem Mergen in `main` baut die Action die Seite neu und legt sie auf den Branch `gh-pages`. GitHub Pages liefert sie von dort aus.
* Einmalig nötig: **Settings → Pages → Source: „Deploy from a branch“, Branch `gh-pages`, Ordner `/ (root)`**.

Lokal testen (Node 20):

```bash
npm ci
npm start        # Vorschau unter http://localhost:3000/admin-zimmer/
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

5. **Seite umstellen** (macht Claude per Pull Request): in `docusaurus.config.js` `url` auf die neue Domain und `baseUrl` auf `/` setzen, Datei `static/CNAME` mit dem Domainnamen anlegen, Sitemap-Adresse in `static/robots.txt` anpassen.
6. Nach bis zu 24 Stunden unter Settings → Pages **„Enforce HTTPS“** aktivieren.

## Bei Google anmelden (Search Console)

1. [search.google.com/search-console](https://search.google.com/search-console) öffnen, mit einem Google-Konto anmelden.
2. Property vom Typ **„Domain“** hinzufügen und den angezeigten TXT-Eintrag beim Domain-Anbieter setzen.
3. Unter „Sitemaps“ die Adresse `https://DEINE-DOMAIN/sitemap.xml` einreichen.
4. Nach einigen Tagen unter „Seiten“ prüfen, ob alle Seiten indexiert sind.

Hinweis: `robots.txt` wird von Suchmaschinen nur im Hauptverzeichnis einer Domain gelesen. Sie wirkt also erst mit der eigenen Domain.
