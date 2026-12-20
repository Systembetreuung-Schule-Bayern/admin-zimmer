// Meldet neue, geänderte und entfernte Seiten per IndexNow an Bing und die übrigen
// IndexNow-Suchmaschinen (Yandex, Seznam, Naver, Yep u. a.). DuckDuckGo bezieht seine
// klassischen Treffer größtenteils von Bing und profitiert dadurch mit.
// Google nimmt nicht an IndexNow teil; dort wirkt weiterhin die Sitemap.
//
// Aufruf (im Workflow nach der Veröffentlichung):
//   node scripts/indexnow.mjs <alte-sitemap.xml> <neue-sitemap.xml>
// Geänderte Seiten werden über das lastmod-Datum der Sitemap erkannt (Datum des letzten
// Git-Commits der Seite). Unveränderte Seiten werden bewusst nicht gemeldet (Vorgabe von Bing/IndexNow).
// Mit INDEXNOW_SEIT=JJJJ-MM-TT (manueller Start des Workflows) werden zusätzlich alle Seiten gemeldet,
// deren Änderungsdatum ab diesem Tag liegt, z. B. um einen abgebrochenen Lauf nachzuholen.
// Protokoll: https://www.indexnow.org/documentation

import {existsSync, readFileSync} from 'node:fs';

const HOST = 'systembetreuung-bayern.de';
const SITE = `https://${HOST}`;
const KEY = '1b9c61b6bb089811dec37d6782212954'; // Schlüsseldatei: static/<KEY>.txt
const ENDPOINT = 'https://api.indexnow.org/indexnow';
const WARTEZEIT_MAX_MS = 20 * 60 * 1000;

const [altPfad, neuPfad] = process.argv.slice(2);

function lies(pfad) {
  const eintraege = new Map();
  if (!pfad || !existsSync(pfad)) return eintraege;
  const xml = readFileSync(pfad, 'utf8');
  for (const [, block] of xml.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
    const loc = block.match(/<loc>([^<]+)<\/loc>/)?.[1]?.trim();
    const lastmod = block.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1]?.trim() ?? '';
    if (loc) eintraege.set(loc, lastmod);
  }
  return eintraege;
}

function hinweis(text) {
  // Erscheint im Actions-Protokoll als Warnung, lässt die Veröffentlichung aber nicht scheitern
  console.log(`::warning::IndexNow: ${text}`);
}

const alt = lies(altPfad);
const neu = lies(neuPfad);
if (neu.size === 0) {
  hinweis(`Neue Sitemap ${neuPfad} fehlt oder ist leer.`);
  process.exit(0);
}

const seit = /^\d{4}-\d{2}-\d{2}$/.test(process.env.INDEXNOW_SEIT ?? '') ? process.env.INDEXNOW_SEIT : '';
if (process.env.INDEXNOW_SEIT && !seit) hinweis(`INDEXNOW_SEIT „${process.env.INDEXNOW_SEIT}“ ist kein Datum im Format JJJJ-MM-TT und wird ignoriert.`);

const urls = [];
for (const [loc, lastmod] of neu) {
  const geaendert = !alt.has(loc) || alt.get(loc) !== lastmod;
  const nachzuholen = seit && lastmod && lastmod.slice(0, 10) >= seit;
  if (geaendert || nachzuholen) urls.push(loc);
}
// Entfernte Seiten ebenfalls melden, damit die Suchmaschinen sie schneller austragen
for (const loc of alt.keys()) if (!neu.has(loc)) urls.push(loc);

const eigene = urls.filter((u) => u.startsWith(`${SITE}/`) || u === SITE);
if (eigene.length === 0) {
  console.log('IndexNow: keine geänderten Seiten, nichts zu melden.');
  process.exit(0);
}
console.log(`IndexNow: ${eigene.length} Seite(n) zu melden:\n  ${eigene.join('\n  ')}`);

// Erst melden, wenn GitHub Pages die neue Fassung ausliefert, sonst holt der Crawler den alten Stand
async function warteAufVeroeffentlichung() {
  const erwartet = readFileSync(neuPfad, 'utf8').trim();
  const start = Date.now();
  while (Date.now() - start < WARTEZEIT_MAX_MS) {
    try {
      const [sitemap, schluessel] = await Promise.all([
        fetch(`${SITE}/sitemap.xml?v=${Date.now()}`, {cache: 'no-store'}).then((r) => (r.ok ? r.text() : '')),
        fetch(`${SITE}/${KEY}.txt?v=${Date.now()}`, {cache: 'no-store'}).then((r) => (r.ok ? r.text() : '')),
      ]);
      if (sitemap.trim() === erwartet && schluessel.trim() === KEY) return true;
    } catch {
      // Netzwerkfehler: weiter warten
    }
    await new Promise((r) => setTimeout(r, 20000));
  }
  return false;
}

if (!(await warteAufVeroeffentlichung())) {
  hinweis('Die neue Fassung war nach 20 Minuten noch nicht live. Es wurde nichts gemeldet.');
  process.exit(0);
}

const antwort = await fetch(ENDPOINT, {
  method: 'POST',
  headers: {'Content-Type': 'application/json; charset=utf-8'},
  body: JSON.stringify({
    host: HOST,
    key: KEY,
    keyLocation: `${SITE}/${KEY}.txt`,
    urlList: eigene.slice(0, 10000),
  }),
});

// 200 = angenommen, 202 = angenommen, Schlüsselprüfung läuft noch (typisch beim ersten Mal)
if (antwort.status === 200 || antwort.status === 202) {
  console.log(`IndexNow: gemeldet (HTTP ${antwort.status}).`);
} else {
  hinweis(`Meldung abgelehnt (HTTP ${antwort.status}): ${(await antwort.text()).slice(0, 300)}`);
}
