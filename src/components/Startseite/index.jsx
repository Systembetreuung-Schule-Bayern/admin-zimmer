import React from 'react';
import Link from '@docusaurus/Link';
import Head from '@docusaurus/Head';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {useAllDocsData} from '@docusaurus/plugin-content-docs/client';
import {Search, ArrowUpRight, Check, Info} from 'lucide-react';
import {KAPITEL, SOFORT, VORLAGEN, FRAGEN} from './daten';
import styles from './styles.module.css';


// Zählt die Seiten je Kapitelordner (ohne die automatisch erzeugten Übersichtsseiten)
function useSeitenProKapitel() {
  const data = useAllDocsData();
  const docs = Object.values(data)[0]?.versions?.[0]?.docs ?? [];
  const zaehler = {};
  for (const doc of docs) {
    const ordner = doc.id.split('/')[0];
    zaehler[ordner] = (zaehler[ordner] ?? 0) + 1;
  }
  return {zaehler, gesamt: docs.length};
}

function sucheOeffnen(event) {
  // Öffnet das Suchfeld oben in der Kopfleiste, falls sichtbar; sonst führt der Link zur Suchseite.
  const feld = document.querySelector('.navbar .navbar__search-input');
  if (feld && feld.offsetParent !== null) {
    event.preventDefault();
    feld.focus();
  }
}

function Hero({titel, seiten}) {
  return (
    <section className={styles.hero}>
      <div className={styles.heroText}>
        <p className={styles.badge}>
          <span className={styles.badgePunkt} aria-hidden="true" />
          IT an Schulen in Bayern: pädagogische Systembetreuung
        </p>
        <h1 className={styles.titel}>
          {titel}
          <span className={styles.cursor} aria-hidden="true" />
        </h1>
        <p className={styles.lead}>
          Praxiswissen zu Schul-IT und pädagogischer Systembetreuung: Computer, Tablets,
          Netzwerk, Rechtsgrundlagen, Finanzierung, ByCS und Vorlagen, kompakt aufbereitet und
          mit Quellen belegt. Geschrieben für Grundschule und Mittelschule; vieles gilt genauso für
          Realschule und Gymnasium.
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
          <Link className="button button--secondary button--lg" to="/einstieg/begriffe">
            Begriffe erklärt
          </Link>
        </div>

        <dl className={styles.zahlen}>
          <div><dt>Kapitel</dt><dd>{KAPITEL.length}</dd></div>
          <div><dt>Seiten</dt><dd>{seiten}</dd></div>
          <div><dt>Vorlagen</dt><dd>{VORLAGEN.length}</dd></div>
        </dl>
      </div>

      <div className={styles.heroRechts}>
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

        <div className={styles.terminal} aria-label="Die ersten Tage im Amt">
          <div className={styles.terminalKopf}>
            <span className={styles.ampel} aria-hidden="true"><i /><i /><i /></span>
            <span className={styles.terminalTitel}>Neu im Amt?</span>
          </div>
          <div className={styles.terminalInhalt}>
            <h2 className={styles.terminalUeberschrift}>Die ersten Tage im Amt</h2>
            <p className={styles.prompt}>
              Diese vier Dinge zuerst erledigen. Alles andere hat Zeit.
            </p>
            <ul className={styles.checkliste}>
              {SOFORT.map((s) => (
                <li key={s.titel}>
                  <span className={styles.haken} aria-hidden="true"><Check size={14} strokeWidth={3} /></span>
                  <span>
                    <strong>{s.titel}</strong>
                    <span className={styles.checkText}>{s.text}</span>
                  </span>
                </li>
              ))}
            </ul>
            <div className={styles.terminalLinks}>
              <Link className={styles.terminalLink} to="/einstieg/erste-schritte">
                Schritt für Schritt erklärt
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
              <Link className={styles.terminalLink} to="/einstieg/uebergabe-checkliste">
                Checkliste zum Abhaken
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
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
        <p>Zehn Kapitel, geordnet nach den Fragen, die im Schulalltag tatsächlich auftreten.</p>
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
          neu übernehmen.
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
        </p>
        <Link className={styles.kontaktLink} to="/impressum">
          Kontakt
          <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}

export default function Startseite() {
  const {siteConfig} = useDocusaurusContext();
  const {zaehler, gesamt} = useSeitenProKapitel();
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
      <Hero titel={siteConfig.title} seiten={gesamt} />
      <Ziele />
      <Hinweise />
      <Kapitel zaehler={zaehler} />
      <Schnellzugriff />
    </div>
  );
}
