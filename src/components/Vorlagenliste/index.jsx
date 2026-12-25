import React from 'react';
import Link from '@docusaurus/Link';
import styles from './styles.module.css';

// Übersicht aller Vorlagen. Neue Vorlage: hier eine Zeile ergänzen (Dateien liegen in static/downloads/).
// Ohne Datei steht die Vorlage direkt auf der verlinkten Seite.
const EINTRAEGE = [
  {titel: 'Übergabe-Checkliste', text: 'Amt übernehmen: Zugänge, Unterlagen, offene Fragen', to: '/vorlagen/uebergabe', dateien: ['uebergabe-checkliste.docx', 'uebergabe-checkliste.pdf']},
  {titel: 'Jahresplan', text: 'Was im Schuljahr wann ansteht', to: '/organisation/jahresplan', dateien: ['jahresplan-checkliste.docx', 'jahresplan-checkliste.pdf']},
  {titel: 'Zugangsliste', text: 'Administrator-Zugänge der Schule festhalten', to: '/vorlagen/zugangsliste'},
  {titel: 'Geräteinventar', text: 'Geräteliste mit Auswahllisten und Garantie-Ampel', to: '/vorlagen/geraeteinventar', dateien: ['geraeteliste.xlsx']},
  {titel: 'Störungsmeldung', text: 'Für das Kollegium und den Sachaufwandsträger', to: '/vorlagen/stoerungsmeldung'},
  {titel: 'Checkliste Leihgeräte', text: 'Ausgabe und Rückgabe von Schülerleihgeräten', to: '/vorlagen/leihgeraete#schülerleihgeräte', dateien: ['leihgeraete-checkliste.docx', 'leihgeraete-checkliste.pdf']},
  {titel: 'Übergabeprotokoll Lehrergerät', text: 'Ausgabe von Dienstgeräten an Lehrkräfte', to: '/vorlagen/leihgeraete#uebergabeprotokoll', dateien: ['uebergabeprotokoll-lehrergeraet.docx', 'uebergabeprotokoll-lehrergeraet.pdf']},
  {titel: 'Medienkonzept-Gerüst', text: 'Mediencurriculum, Fortbildung und Ausstattung', to: '/vorlagen/medienkonzept', dateien: ['medienkonzept-geruest.docx']},
  {titel: 'iPad-Regeln', text: 'Eine Seite Regeln für die Klasse', to: '/vorlagen/ipad-regeln', dateien: ['ipad-regeln.docx', 'ipad-regeln.pdf']},
  {titel: 'KI-Regeln', text: 'Welche KI erlaubt ist und wie man sie nutzt', to: '/vorlagen/ki-regeln', dateien: ['ki-regeln.docx', 'ki-regeln.pdf']},
  {titel: 'IT-Notfallplan', text: 'Sofortschritte und Telefonliste für den Ernstfall', to: '/vorlagen/it-notfallplan', dateien: ['it-notfallplan.docx', 'it-notfallplan.pdf']},
  {titel: 'Löschprotokoll', text: 'Daten auf alten Geräten sicher löschen', to: '/vorlagen/loeschprotokoll', dateien: ['loeschprotokoll.docx', 'loeschprotokoll.pdf']},
];

const FORMATE = {docx: 'Word', pdf: 'PDF', xlsx: 'Excel'};

export default function Vorlagenliste() {
  return (
    <ul className={styles.liste}>
      {EINTRAEGE.map(({titel, text, to, dateien}) => (
        <li key={titel} className={styles.zeile}>
          <div>
            <Link to={to} className={styles.listeLink}>{titel}</Link>
            <span className={styles.text}>{text}</span>
          </div>
          <div className={styles.dateien}>
            {dateien ? dateien.map((datei) => {
              const format = FORMATE[datei.split('.').pop()];
              return (
                <Link key={datei} to={`pathname:///downloads/${datei}`} aria-label={`${titel} als ${format}-Datei`}>
                  {format}
                </Link>
              );
            }) : <span className={styles.ohneDatei}>auf der Seite</span>}
          </div>
        </li>
      ))}
    </ul>
  );
}
