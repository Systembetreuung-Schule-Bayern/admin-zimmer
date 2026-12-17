import React from 'react';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {useAllDocsData} from '@docusaurus/plugin-content-docs/client';
import {Search, ArrowUpRight, Check} from 'lucide-react';
import {KAPITEL, SOFORT, VORLAGEN, FRAGEN} from './daten';
import styles from './styles.module.css';

// GitHub-Zeichen (Octicons mark-github, MIT-Lizenz)
function Github({size = 16}) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.230-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.640 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.690.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" />
    </svg>
  );
}

const GITHUB = 'https://github.com/Systembetreuung-Schule-Bayern/admin-zimmer';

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
          Für pädagogische Systembetreuer an Grund- und Mittelschulen in Bayern
        </p>
        <h1 className={styles.titel}>
          {titel}
          <span className={styles.cursor} aria-hidden="true" />
        </h1>
        <p className={styles.lead}>
          Der digitale Werkzeugkasten für Bayerns Grund- und Mittelschulen.
          Von einem Systembetreuer. Für Systembetreuer.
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

        <dl className={styles.zahlen}>
          <div><dt>Kapitel</dt><dd>{KAPITEL.length}</dd></div>
          <div><dt>Seiten</dt><dd>{seiten}</dd></div>
          <div><dt>Vorlagen</dt><dd>{VORLAGEN.length}</dd></div>
        </dl>
      </div>

      <div className={styles.terminal} aria-label="Die ersten Tage im Amt">
        <div className={styles.terminalKopf}>
          <span className={styles.ampel} aria-hidden="true"><i /><i /><i /></span>
          <span className={styles.terminalTitel}>erste-tage-im-amt.md</span>
        </div>
        <div className={styles.terminalInhalt}>
          <p className={styles.prompt}>
            <span className={styles.promptZeichen}>$</span> checkliste --sofort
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
          <Link className={styles.terminalLink} to="/einstieg/erste-schritte">
            Ganze Anleitung öffnen
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function Kapitel({zaehler}) {
  return (
    <section className={styles.abschnitt} aria-labelledby="kapitel">
      <div className={styles.abschnittKopf}>
        <h2 id="kapitel">Was findest du hier?</h2>
        <p>Zehn Kapitel, sortiert nach den Fragen, die im Schulalltag wirklich kommen.</p>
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
        <h2 id="ziele">Worum es hier geht</h2>
        <p>
          Die Systembetreuung an Schulen ist oft ein Spagat zwischen Technik, Pädagogik und
          Bürokratie. Diese Seite soll vor allem Kolleginnen und Kollegen helfen, die neu im Amt
          sind, und natürlich allen Interessierten.
        </p>
      </div>
      <div className={styles.ziele}>
        <div>
          <h3>Wissen bündeln statt isolieren</h3>
          <p>Schluss mit verstreuten PDFs, veralteten E-Mails und Insellösungen. Hier entsteht ein zentraler Ort für alle relevanten Informationen.</p>
        </div>
        <div>
          <h3>Praxisnah unterstützen</h3>
          <p>Rechtliche Vorgaben und technische Anleitungen, übersetzt in konkrete, leicht verständliche Checklisten für den Schulalltag.</p>
        </div>
        <div>
          <h3>Zeit sparen und entlasten</h3>
          <p>Bewährte Abläufe, etwa für Software-Rollouts oder die Organisation, damit mehr Zeit für das Wesentliche bleibt.</p>
        </div>
      </div>
    </section>
  );
}

function Hinweise() {
  return (
    <section className={styles.hinweise}>
      <div className={styles.hinweis}>
        <h2 className={styles.klein}>Vorab-Klartext</h2>
        <p>
          Ich bin kein Ministerium, kein Anwalt und kein Schulamt. Ich bin dein Kollege aus der
          Schule nebenan. Alles hier sind persönliche Ratschläge und Best Practices aus meiner
          Erfahrung. Jede Seite nennt ihre Quellen. Wo etwas noch nicht sicher belegt ist, steht
          ein Hinweis dabei.
        </p>
      </div>
      <div className={styles.hinweis}>
        <h2 className={styles.klein}>Im Aufbau, mach mit</h2>
        <p>
          Die Struktur steht, viele Unterseiten werden in den kommenden Wochen fertig. Du hast
          Ergänzungen, Korrekturen oder Tipps für alle? Immer her damit.
        </p>
        <a className={styles.githubLink} href={GITHUB} target="_blank" rel="noopener noreferrer">
          <Github size={16} aria-hidden="true" />
          Auf GitHub mitarbeiten
        </a>
      </div>
    </section>
  );
}

export default function Startseite() {
  const {siteConfig} = useDocusaurusContext();
  const {zaehler, gesamt} = useSeitenProKapitel();
  return (
    <div className={styles.seite}>
      <Hero titel={siteConfig.title} seiten={gesamt} />
      <Kapitel zaehler={zaehler} />
      <Schnellzugriff />
      <Ziele />
      <Hinweise />
    </div>
  );
}
