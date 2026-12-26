import React, {createContext, useContext} from 'react';
import Link from '@docusaurus/Link';

// Prüfdatum der aktuellen Seite; null auf Seiten ohne Datum (Startseite, Impressum, Datenschutz)
export const GeprueftContext = createContext(null);

export default function Geprueft() {
  const wert = useContext(GeprueftContext);
  if (!wert) return null;
  // YAML liest das Datum als Date-Objekt ein, das im Browser als ISO-Text ankommt
  const iso = (wert instanceof Date ? wert.toISOString() : String(wert)).slice(0, 10);
  const datum = new Date(`${iso}T00:00:00Z`).toLocaleDateString('de-DE', {
    day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
  });
  return (
    <p className="az-geprueft">
      Zuletzt geprüft am <time dateTime={iso}>{datum}</time> (<Link to="/was-ist-neu#geprueft">was das heißt</Link>)
    </p>
  );
}
