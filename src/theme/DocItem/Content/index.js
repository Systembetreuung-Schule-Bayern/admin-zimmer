// Gibt das Prüfdatum aus dem Frontmatter (geprueft: JJJJ-MM-TT) an die Überschrift weiter.
// Fehlt es auf einer Inhaltsseite, bricht der Build ab, damit keine Seite ohne Datum online geht.
import React from 'react';
import Content from '@theme-original/DocItem/Content';
import {useDoc} from '@docusaurus/plugin-content-docs/client';
import {GeprueftContext} from '@site/src/components/Geprueft';

export default function ContentWrapper(props) {
  const {metadata, frontMatter} = useDoc();
  const {geprueft} = frontMatter;
  if (!geprueft && metadata.id !== 'index') {
    throw new Error(`${metadata.source}: Im Frontmatter fehlt „geprueft: JJJJ-MM-TT“ (siehe README, Abschnitt „Zuletzt geprüft“).`);
  }
  return (
    <GeprueftContext.Provider value={geprueft ?? null}>
      <Content {...props} />
    </GeprueftContext.Provider>
  );
}
