import React, {useRef, useState} from 'react';
import Link from '@docusaurus/Link';
import Head from '@docusaurus/Head';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {useAllDocsData} from '@docusaurus/plugin-content-docs/client';
import {Search, ArrowUpRight, Info} from 'lucide-react';
import {KAPITEL, SOFORT, SITUATIONEN, VORLAGEN, FRAGEN} from './daten';
import styles from './styles.module.css';


// Zählt die Seiten je Kapitelordner (ohne die Übersichtsseiten)
function useSeitenProKapitel() {
  const data = useAllDocsData();
  const docs = Object.values(data)[0]?.versions?.[0]?.docs ?? [];
  const zaehler = {};
  for (const doc of docs) {
    if (doc.id.endsWith('/index')) continue; // Übersichtsseite eines Kapitels, z. B. Vorlagen
    const ordner = doc.id.split('/')[0];
    zaehler[ordner] = (zaehler[ordner] ?? 0) + 1;
  }
  return zaehler;
}

function sucheOeffnen(event) {
  // Öffnet das Suchfeld oben in der Kopfleiste, falls sichtbar; sonst führt der Link zur Suchseite.
  const feld = document.querySelector('.navbar .navbar__search-input');
  if (feld && feld.offsetParent !== null) {
    event.preventDefault();
    feld.focus();
  }
}

function PrivatHinweis() {
  return (
    <aside className={styles.privat} aria-labelledby="privat-hinweis">
      <span className={styles.privatIcon} aria-hidden="true"><Info size={20} strokeWidth={2} /></span>
      <div>
        <p id="privat-hinweis" className={styles.privatTitel}>
          Private Seite, kein offizielles Angebot
        </p>
        <p className={styles.privatText}>
          Diese Seite wird privat von einer Lehrkraft betrieben, die selbst als Systembetreuer tätig ist.
          Sie enthält keine offiziellen Inhalte des Kultusministeriums, eines Schulamts oder
          einer anderen Behörde, sondern Zusammenfassungen und Empfehlungen eines Kollegen.
          Verbindlich sind allein die jeweils verlinkten Originalquellen.
        </p>
      </div>
    </aside>
  );
}

// Farbfläche über die ganze Breite: Leitsatz links, Privat-Hinweis rechts
function Hero({titel}) {
  return (
    <section className={styles.hero}>
      <div>
        <p className={styles.marke}>{titel}</p>
        <h1 className={styles.titel}>
          Neu in der System&shy;betreuung? Hier steht, was wichtig ist.
        </h1>
        <p className={styles.lead}>
          Von den ersten Tagen im Amt bis zum Förderantrag: verständlich erklärt, mit Quellen
          belegt, für Schulen in Bayern.
        </p>

        <Link to="/search" className={styles.suche} onClick={sucheOeffnen}>
          <Search size={18} strokeWidth={2} aria-hidden="true" />
          <span>Anrechnungsstunden, ByCS, DSDZ …</span>
          <kbd className={styles.kbd}>Strg K</kbd>
        </Link>

        <div className={styles.aktionen}>
          <Link className="button button--primary button--lg" to="/einstieg/erste-schritte">
            Erste Schritte im Amt
          </Link>
          <Link className="button button--secondary button--lg" to="/faq">
            Häufige Fragen
          </Link>
        </div>
      </div>

      <PrivatHinweis />
    </section>
  );
}

// Karte, die in die Farbfläche hineinragt: Situation wählen, passende Seiten erscheinen daneben.
// Alle Inhalte stehen im HTML; nicht gewählte Reiter sind nur ausgeblendet.
function Einstiegsfrage() {
  const [aktiv, setAktiv] = useState(0);
  const reiter = useRef([]);

  function tasten(event) {
    const letzter = SITUATIONEN.length - 1;
    const ziel = {
      ArrowDown: aktiv === letzter ? 0 : aktiv + 1,
      ArrowUp: aktiv === 0 ? letzter : aktiv - 1,
      Home: 0,
      End: letzter,
    }[event.key];
    if (ziel === undefined) return;
    event.preventDefault();
    setAktiv(ziel);
    reiter.current[ziel]?.focus();
  }

  return (
    <section className={styles.frage} aria-labelledby="einstiegsfrage">
      <h2 id="einstiegsfrage" className={styles.frageTitel}>Was steht an der Schule gerade an?</h2>
      <div className={styles.frageInhalt}>
        <div className={styles.reiterListe} role="tablist" aria-orientation="vertical" aria-labelledby="einstiegsfrage" onKeyDown={tasten}>
          {SITUATIONEN.map(({id, Icon, reiter: name}, i) => (
            <button
              key={id}
              ref={(el) => { reiter.current[i] = el; }}
              type="button"
              role="tab"
              id={`reiter-${id}`}
              aria-controls={`situation-${id}`}
              aria-selected={i === aktiv}
              tabIndex={i === aktiv ? 0 : -1}
              className={styles.reiter}
              onClick={() => setAktiv(i)}
            >
              <Icon size={22} strokeWidth={1.75} aria-hidden="true" />
              {name}
            </button>
          ))}
        </div>
        <div className={styles.situationen}>
          {SITUATIONEN.map(({id, titel, text, sofort, links}, i) => (
            <div
              key={id}
              role="tabpanel"
              id={`situation-${id}`}
              aria-labelledby={`reiter-${id}`}
              className={i === aktiv ? styles.situation : `${styles.situation} ${styles.versteckt}`}
            >
              <h3>{titel}</h3>
              <p>{text}</p>
              {sofort && (
                <ol className={styles.sofort}>
                  {SOFORT.map((s) => (
                    <li key={s.titel}>
                      <s.Icon size={20} strokeWidth={1.75} aria-hidden="true" />
                      <span>
                        <strong>{s.titel}</strong>
                        <small>{s.text}</small>
                      </span>
                    </li>
                  ))}
                </ol>
              )}
              <ul className={sofort ? styles.sofortLinks : styles.ziellinks}>
                {links.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className={styles.listeLink}>
                      <span>
                        {l.titel}
                        {l.text && <small>{l.text}</small>}
                      </span>
                      <ArrowUpRight size={18} aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Kapitel({zaehler}) {
  return (
    <section className={styles.abschnitt} aria-labelledby="kapitel">
      <div className={styles.abschnittKopf}>
        <h2 id="kapitel">Themen im Überblick</h2>
        <p>Elf Kapitel, geordnet nach den Fragen, die im Schulalltag tatsächlich auftreten.</p>
      </div>
      <ul className={styles.karten}>
        {KAPITEL.map(({nr, ordner, titel, frage, to, Icon, breit}) => (
          <li key={nr} className={breit ? styles.breit : undefined}>
            <Link to={to} className={styles.karte}>
              <span className={styles.karteKopf}>
                <span className={styles.icon} aria-hidden="true"><Icon size={20} strokeWidth={1.75} /></span>
                <span className={styles.nr} aria-hidden="true">{nr}</span>
              </span>
              <span className={styles.karteTitel}>{titel}</span>
              <span className={styles.karteFrage}>{frage}</span>
              {zaehler[ordner] ? (
                <span className={styles.karteFuss}>
                  {zaehler[ordner]} {zaehler[ordner] === 1 ? 'Seite' : 'Seiten'}
                </span>
              ) : null}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Schnellzugriff() {
  return (
    <section className={`${styles.abschnitt} ${styles.zweispaltig}`}>
      <div>
        <h2 className={styles.klein}>Vorlagen zum Mitnehmen</h2>
        <ul className={styles.liste}>
          {VORLAGEN.map((v) => (
            <li key={v.to}>
              <Link to={v.to} className={styles.listeLink}>
                <span>{v.titel}</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h2 className={styles.klein}>Oft gefragt</h2>
        <ul className={styles.liste}>
          {FRAGEN.map((f) => (
            <li key={f.anker}>
              <Link to={`/faq#${f.anker}`} className={styles.listeLink}>
                <span>{f.frage}</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Ziele() {
  return (
    <section className={styles.abschnitt} aria-labelledby="ziele">
      <div className={styles.abschnittKopf}>
        <h2 id="ziele">Ziel dieser Seite</h2>
        <p>
          Die pädagogische Systembetreuung verbindet Technik, Pädagogik und Verwaltung. Diese
          Seite bündelt das dafür nötige Wissen an einem Ort, insbesondere für alle, die das Amt
          neu übernehmen. Geschrieben für Grundschule und Mittelschule; vieles gilt genauso für
          Realschule und Gymnasium.
        </p>
      </div>
      <div className={styles.ziele}>
        <div>
          <h3>Wissen bündeln</h3>
          <p>Informationen aus Bekanntmachungen, Förderrichtlinien und Fachstellen an einem zentralen Ort statt verteilt auf PDFs und E-Mails.</p>
        </div>
        <div>
          <h3>Praxisnah aufbereiten</h3>
          <p>Rechtliche Vorgaben und technische Abläufe, übersetzt in konkrete Anleitungen und Checklisten für den Schulalltag.</p>
        </div>
        <div>
          <h3>Entlasten</h3>
          <p>Bewährte Abläufe für Organisation, Ausstattung und Software-Verteilung sparen Zeit, die im Unterricht fehlt.</p>
        </div>
      </div>
    </section>
  );
}

function Hinweise() {
  return (
    <section className={styles.hinweise}>
      <div className={styles.hinweis}>
        <h2 className={styles.klein}>Einordnung</h2>
        <p>
          Diese Seite ist ein privates Angebot eines Systembetreuers, keine Veröffentlichung des
          Kultusministeriums oder eines Schulamts und keine Rechtsberatung. Persönliche
          Empfehlungen sind als solche gekennzeichnet. Jede Seite nennt ihre Quellen; nicht sicher
          belegte Aussagen sind markiert. Verbindlich sind die jeweils zitierten Vorschriften.
        </p>
      </div>
      <div className={styles.hinweis}>
        <h2 className={styles.klein}>Laufend erweitert</h2>
        <p>
          Die Kapitel sind bereits weitgehend mit Inhalten gefüllt und werden fortlaufend ergänzt
          und aktualisiert. Hinweise, Korrekturen und Ergänzungen sind willkommen.
          Ausgewählte Themen gibt es kurz zusammengefasst auch auf Instagram.
        </p>
        <div className={styles.kontaktLinks}>
          <Link className={styles.kontaktLink} to="/was-ist-neu">
            Was ist neu
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
          <Link className={styles.kontaktLink} href="https://www.instagram.com/systembetreuung.bayern/">
            Instagram
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
          <Link className={styles.kontaktLink} to="/impressum">
            Kontakt
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function Startseite() {
  const {siteConfig} = useDocusaurusContext();
  const zaehler = useSeitenProKapitel();
  // Strukturierte Daten (schema.org) für die Startseite: Name der Website und Sprache,
  // damit Suchmaschinen den Seitennamen „Systembetreuung kompakt“ korrekt anzeigen.
  const webseite = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteConfig.title,
    url: `${siteConfig.url}/`,
    inLanguage: 'de-DE',
    description: siteConfig.tagline,
  };
  return (
    <div className={styles.seite}>
      <Head>
        <script type="application/ld+json">{JSON.stringify(webseite)}</script>
      </Head>
      <Hero titel={siteConfig.title} />
      <Einstiegsfrage />
      <Ziele />
      <Hinweise />
      <Kapitel zaehler={zaehler} />
      <Schnellzugriff />
    </div>
  );
}
