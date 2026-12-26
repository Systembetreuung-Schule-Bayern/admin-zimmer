// Ergänzt unter der Hauptüberschrift jeder Inhaltsseite die Zeile „Zuletzt geprüft am …“.
import React from 'react';
import MDXComponents from '@theme-original/MDXComponents';
import Geprueft from '@site/src/components/Geprueft';

const H1 = MDXComponents.h1;

export default {
  ...MDXComponents,
  h1: (props) => (
    <>
      <H1 {...props} />
      <Geprueft />
    </>
  ),
};
