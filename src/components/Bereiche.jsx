import React from 'react';
import Link from '@docusaurus/Link';
import styles from './Bereiche.module.css';

// Die Nummern entsprechen den Kapiteln in der Seitenleiste (docs/01-… bis docs/10-…).
const BEREICHE = [
  {nr: '01', titel: 'Einstieg', frage: 'Ich bin neu im Amt. Was mache ich zuerst?', to: '/einstieg/erste-schritte'},
  {nr: '02', titel: 'Rolle und Recht', frage: 'Was muss ich machen, was nicht? Wie viele Anrechnungsstunden gibt es?', to: '/rolle-recht/aufgaben-dienstordnung'},
  {nr: '03', titel: 'Finanzierung', frage: 'Woher kommt das Geld? Was ändert sich 2027?', to: '/finanzierung/foerderprogramme'},
  {nr: '04', titel: 'Organisation', frage: 'Wie behalte ich den Überblick?', to: '/organisation/ticketsystem'},
  {nr: '05', titel: 'DSDZ', frage: 'Was kommt bei der 1:1-Ausstattung auf mich zu?', to: '/dsdz/grundlagen'},
  {nr: '06', titel: 'Technik', frage: 'Wie soll Schul-IT aussehen?', to: '/technik/votum'},
  {nr: '07', titel: 'ByCS', frage: 'Wie lege ich Konten an? Wo bekomme ich Hilfe?', to: '/bycs/ueberblick'},
  {nr: '08', titel: 'Software', frage: 'Darf ich das benutzen?', to: '/software/dienstliche-werkzeuge'},
  {nr: '09', titel: 'Fortbildung und Beratung', frage: 'Wo lerne ich das? Wer hilft mir?', to: '/fortbildung/schulnetz'},
  {nr: '10', titel: 'Vorlagen', frage: 'Gibt es eine Checkliste oder Vorlage?', to: '/vorlagen/uebergabe'},
];

export default function Bereiche() {
  return (
    <ol className={styles.liste}>
      {BEREICHE.map((b) => (
        <li key={b.nr}>
          <Link className={`${styles.eintrag} az-plain`} to={b.to}>
            <span className={styles.nr} aria-hidden="true">{b.nr}</span>
            <span className={styles.text}>
              <span className={styles.titel}>{b.titel}</span>
              <span className={styles.frage}>{b.frage}</span>
            </span>
          </Link>
        </li>
      ))}
    </ol>
  );
}
