// @ts-check
// `@type` JSDoc annotations allow editor autocompletion and type checking
// @ts-ignore
import {themes as githubThemes} from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Admin-Zimmer',
  tagline: 'Infos für pädagogische Systembetreuer an Grund- und Mittelschulen in Bayern',
  favicon: 'img/favicon.svg',

  // Setze hier deine exakte GitHub-Webseiten-URL ein
  url: 'https://systembetreuung-bayern.de',
  // Der Ordnername deines Repositories auf GitHub
  baseUrl: '/',

  // GitHub-Pages-Einstellungen
  organizationName: 'Systembetreuung-Schule-Bayern',
  projectName: 'admin-zimmer',

  onBrokenLinks: 'throw',
  trailingSlash: false,

  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'throw',
    },
  },

  i18n: {
    defaultLocale: 'de',
    locales: ['de'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
          // ZAUBERTRICK: Die Dokumentation liegt nun direkt auf der Startseite (/)
          routeBasePath: '/', 
          editUrl: 'https://github.com/Systembetreuung-Schule-Bayern/admin-zimmer/tree/main/',
        },
        blog: false, // Deaktiviert den Blog, da wir nur die Doku wollen
        sitemap: {
          changefreq: 'weekly',
          priority: 0.5,
        },
        theme: {
          customCss: ['./src/css/fonts.css', './src/css/custom.css'],
        },
      }),
    ],
  ],

  themeConfig: {
    // Standard-Metadaten für Suchmaschinen (jede Seite kann eine eigene description im Frontmatter haben)
    metadata: [
      {name: 'description', content: 'Admin-Zimmer: Praxiswissen für pädagogische Systembetreuer an Grund- und Mittelschulen in Bayern. Rechtsgrundlagen, Förderprogramme, ByCS, DSDZ, Technik und Checklisten.'},
      {name: 'keywords', content: 'Systembetreuung, Systembetreuer, pädagogische Systembetreuung, Bayern, Grundschule, Mittelschule, ByCS, mebis, DSDZ, SchulMobE, Vier-Säulen-Zuschuss, Schul-IT'},
    ],
    colorMode: {
      respectPrefersColorScheme: true,
    },
    docs: {
      sidebar: {
        hideable: true,
      },
    },
    // Hier wird das obere Menü (Navbar) definiert
    navbar: {
      title: 'Admin-Zimmer',
      logo: {
        alt: 'Admin-Zimmer Logo',
        src: 'img/logo.svg',
        srcDark: 'img/logo-dark.svg',
        width: 28,
        height: 28,
      },
      items: [
        // Der Reiter "Wissen" ist hier entfernt, da die Doku jetzt die gesamte Seite ist.
        {
          href: 'https://github.com/Systembetreuung-Schule-Bayern/admin-zimmer',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'light',
      links: [
        {
          title: 'Rechtliches',
          items: [
            {label: 'Impressum', to: '/impressum'},
            {label: 'Datenschutz', to: '/datenschutz'},
          ],
        },
        {
          title: 'Offizielle Quellen',
          items: [
            {label: 'Kultusministerium', href: 'https://www.km.bayern.de'},
            {label: 'BayernCloud Schule', href: 'https://www.bycs.de'},
            {label: 'SCHULNETZ (ALP)', href: 'https://schulnetz.alp.dillingen.de'},
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Admin-Zimmer. Systembetreuung Schule Bayern.`,
    },
    prism: {
      theme: githubThemes.github,
      darkTheme: githubThemes.oceanicNext,
    },
  },
};

export default config;