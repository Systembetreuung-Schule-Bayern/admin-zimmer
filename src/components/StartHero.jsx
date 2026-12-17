import React from 'react';
import Link from '@docusaurus/Link';
import styles from './StartHero.module.css';

export default function StartHero() {
  return (
    <header className={styles.hero}>
      <p className={styles.kicker}>Pädagogische Systembetreuung an Grund- und Mittelschulen in Bayern</p>
      <h1 className={styles.title}>
        Admin-Zimmer<span className={styles.cursor} aria-hidden="true" />
      </h1>
      <p className={styles.lead}>
        Der digitale Werkzeugkasten für Bayerns Grund- und Mittelschulen.
        Von einem Systembetreuer. Für Systembetreuer.
      </p>
      <p className={styles.note}>
        <strong>Vorab-Klartext:</strong> Ich bin kein Ministerium, kein Anwalt und kein Schulamt.
        Ich bin dein Kollege aus der Schule nebenan. Alles hier sind persönliche Ratschläge und
        Best Practices aus meiner Erfahrung.
      </p>
      <div className={styles.actions}>
        <Link className="button button--primary" to="/einstieg/erste-schritte">
          Erste Schritte im Amt
        </Link>
        <Link className="button button--secondary" to="/faq">
          Häufige Fragen
        </Link>
      </div>
    </header>
  );
}
