// Zählt Seitenaufrufe über Umami Cloud, ohne Cookies und ohne fremdes Skript.
// Bewusst nicht erfasst: Bildschirmgröße, Sprache, Suchbegriffe und alles andere nach „?“ oder „#“ in der Adresse.
// Was hier gesendet wird, steht in der Datenschutzerklärung (Abschnitt 5). Änderungen immer an beiden Stellen.

// Website-ID aus dem Umami-Konto (kein Geheimnis). Ist sie leer, wird nichts gesendet.
const WEBSITE_ID = 'c4f335de-d619-4f7e-8f09-d9bdcbe44d53';
// Schnittstelle laut https://docs.umami.is/docs/api/sending-stats
const ADRESSE = 'https://gateway.umami.is/api/send';
// Nur auf der echten Seite zählen, nicht in der lokalen Vorschau
const HOSTNAME = 'systembetreuung-bayern.de';

function darfZaehlen() {
  return (
    WEBSITE_ID !== '' &&
    window.location.hostname === HOSTNAME &&
    // „Nicht verfolgen“ bzw. Global Privacy Control im Browser gilt als Widerspruch
    navigator.globalPrivacyControl !== true &&
    navigator.doNotTrack !== '1'
  );
}

// Nur die Adresse der verweisenden Webseite, nicht die genaue Unterseite
function herkunft() {
  try {
    const {origin, hostname} = new URL(document.referrer);
    return hostname === HOSTNAME ? '' : origin;
  } catch {
    return '';
  }
}

let letzterPfad = null;

export function onRouteDidUpdate({location}) {
  // Sprünge innerhalb derselben Seite nicht erneut zählen
  if (location.pathname === letzterPfad) return;
  const ersterAufruf = letzterPfad === null;
  letzterPfad = location.pathname;
  if (!darfZaehlen()) return;

  fetch(ADRESSE, {
    method: 'POST',
    // Dieselben Kopfzeilen wie das offizielle Skript (https://cloud.umami.is/script.js, Stand 31.12.2026)
    headers: {
      'Content-Type': 'application/json',
      'x-umami-website-id': WEBSITE_ID,
      'x-umami-hostname': HOSTNAME,
    },
    body: JSON.stringify({
      type: 'event',
      payload: {
        website: WEBSITE_ID,
        hostname: HOSTNAME,
        url: location.pathname,
        referrer: ersterAufruf ? herkunft() : '',
        // Tagesdatum (UTC) als Zusatz zur Prüfsumme: Besucher sind am nächsten Tag nicht wiedererkennbar
        salt: new Date().toISOString().slice(0, 10),
      },
    }),
    credentials: 'omit',
    referrerPolicy: 'no-referrer',
    keepalive: true,
  }).catch(() => {
    // Statistik ist nebensächlich: Fehler (z. B. durch Werbeblocker) stören die Seite nicht
  });
}
