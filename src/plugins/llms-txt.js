// Erzeugt beim Build die Datei /llms.txt (Vorschlag von llmstxt.org):
// eine kompakte Inhaltsübersicht in Markdown, die KI-Suchdienste und Assistenten auslesen können.
// Titel und Beschreibung werden aus den fertig gebauten HTML-Seiten gelesen, nichts wird doppelt gepflegt.
const fs = require('fs');
const path = require('path');

// Reihenfolge und Überschriften der Abschnitte (erstes Pfadsegment → Überschrift)
const ABSCHNITTE = [
  ['einstieg', 'Einstieg'],
  ['rolle-recht', 'Rolle und Recht'],
  ['finanzierung', 'Finanzierung'],
  ['organisation', 'Organisation'],
  ['dsdz', 'Digitale Schule der Zukunft (DSDZ)'],
  ['technik', 'Technik'],
  ['bycs', 'BayernCloud Schule (ByCS)'],
  ['software', 'Software'],
  ['ki', 'Künstliche Intelligenz (KI)'],
  ['fortbildung', 'Fortbildung und Beratung'],
  ['vorlagen', 'Vorlagen und Checklisten'],
  ['faq', 'Häufige Fragen'],
];
// /einstieg/uebergabe-checkliste ist eine Kopie von /vorlagen/uebergabe,
// /bycs/fuer-… sind reine Linklisten
const AUSGESCHLOSSEN = ['/', '/search', '/404.html', '/impressum', '/datenschutz', '/einstieg/uebergabe-checkliste', '/bycs/fuer-lehrkraefte', '/bycs/fuer-admins'];

function entschluesseln(text) {
  return text
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');
}

function metaLesen(html, muster) {
  const treffer = html.match(muster);
  return treffer ? entschluesseln(treffer[1]).trim() : '';
}

module.exports = function llmsTxtPlugin(context) {
  return {
    name: 'llms-txt',
    async postBuild({outDir, routesPaths}) {
      const {siteConfig} = context;
      const basis = siteConfig.url.replace(/\/$/, '');
      const gruppen = new Map(ABSCHNITTE.map(([schluessel]) => [schluessel, []]));

      for (const route of [...new Set(routesPaths)].sort()) {
        if (AUSGESCHLOSSEN.includes(route) || route.startsWith('/category/')) continue;
        const schluessel = route.split('/')[1];
        if (!gruppen.has(schluessel)) continue;
        const datei = path.join(outDir, `${route}.html`);
        if (!fs.existsSync(datei)) continue;
        const html = fs.readFileSync(datei, 'utf8');
        const titel = metaLesen(html, /<title[^>]*>([^<]*)<\/title>/).replace(/ \| .*$/, '');
        const beschreibung = metaLesen(html, /<meta[^>]*name="description" content="([^"]*)"/);
        gruppen.get(schluessel).push(`- [${titel}](${basis}${route})${beschreibung ? `: ${beschreibung}` : ''}`);
      }

      const zeilen = [
        `# ${siteConfig.title}`,
        '',
        `> ${siteConfig.tagline}. Private, nicht-kommerzielle Seite eines Systembetreuers, kein Angebot des Kultusministeriums. Maßgeblich sind die auf den Seiten verlinkten amtlichen Quellen.`,
        '',
      ];
      for (const [schluessel, ueberschrift] of ABSCHNITTE) {
        const eintraege = gruppen.get(schluessel);
        if (!eintraege.length) continue;
        zeilen.push(`## ${ueberschrift}`, '', ...eintraege, '');
      }
      zeilen.push('## Optional', '', `- [Impressum](${basis}/impressum)`, `- [Datenschutz](${basis}/datenschutz)`, '');

      fs.writeFileSync(path.join(outDir, 'llms.txt'), zeilen.join('\n'), 'utf8');
    },
  };
};
