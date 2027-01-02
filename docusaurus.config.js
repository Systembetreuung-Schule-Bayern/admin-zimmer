// @ts-check
// `@type` JSDoc annotations allow editor autocompletion and type checking
// @ts-ignore
import {themes as githubThemes} from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Systembetreuung kompakt',
  tagline: 'Schul-IT und pädagogische Systembetreuung in Bayern, für Grundschule und Mittelschule, vieles auch für Realschule und Gymnasium',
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
    // de-DE ergibt <html lang="de-DE"> und og:locale de_DE
    localeConfigs: {
      de: {htmlLang: 'de-DE'},
    },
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
          // Datum der letzten Änderung (aus der Git-Historie) auf jeder Seite und als lastmod in der Sitemap
          showLastUpdateTime: true,
        },
        blog: false, // Deaktiviert den Blog, da wir nur die Doku wollen
        sitemap: {
          // Google wertet changefreq und priority nicht aus, lastmod dagegen schon (wenn es stimmt)
          lastmod: 'date',
          changefreq: null,
          priority: null,
          // Die Suchseite ist für Suchmaschinen nicht relevant
          // /einstieg/uebergabe-checkliste ist eine Kopie von /vorlagen/uebergabe (noindex)
          ignorePatterns: ['/search', '/einstieg/uebergabe-checkliste'],
        },
        theme: {
          customCss: ['./src/css/fonts.css', './src/css/custom.css'],
        },
      }),
    ],
  ],

  plugins: ['./src/plugins/llms-txt.js'],

  clientModules: ['./src/clientModules/detailsAnker.js', './src/clientModules/besucherstatistik.js'],

  themes: [
    [
      // Suche läuft komplett im Browser: Der Suchindex wird beim Build erzeugt und mit ausgeliefert.
      '@easyops-cn/docusaurus-search-local',
      {
        hashed: true,
        language: ['de'],
        docsRouteBasePath: '/',
        indexBlog: false,
        indexPages: false,
        searchBarShortcutHint: true,
        searchBarPosition: 'right',
        // Suchbegriff auf der Zielseite markieren, damit die Fundstelle sofort sichtbar ist
        highlightSearchTermsOnTargetPage: true,
        searchResultLimits: 10,
        searchResultContextMaxLength: 80,
        explicitSearchResultPath: true,
      },
    ],
  ],

  themeConfig: {
    // Vorschaubild für geteilte Links (Messenger, E-Mail, soziale Netzwerke), 1200 × 630 px
    image: 'img/og-bild.png',
    // Standard-Metadaten für Suchmaschinen (jede Seite hat eine eigene description im Frontmatter)
    metadata: [
      {property: 'og:site_name', content: 'Systembetreuung kompakt'},
      {property: 'og:image:alt', content: 'Systembetreuung kompakt: Praxiswissen für pädagogische Systembetreuer an Schulen in Bayern'},
      {name: 'description', content: 'Schul-IT und Systembetreuung in Bayern: Computer, Tablets, Netzwerk, ByCS, DSDZ. Für Grundschule und Mittelschule, vieles auch für Realschule und Gymnasium.'},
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
      title: 'Systembetreuung kompakt',
      hideOnScroll: false,
      logo: {
        alt: '',
        src: 'img/logo.svg',
        srcDark: 'img/logo-dark.svg',
        width: 28,
        height: 28,
      },
      items: [
        {
          type: 'dropdown',
          label: 'Themen',
          position: 'left',
          items: [
            {label: 'Einstieg', to: '/einstieg/erste-schritte'},
            {label: 'Rolle und Recht', to: '/rolle-recht/aufgaben-dienstordnung'},
            {label: 'Finanzierung', to: '/finanzierung/foerderprogramme'},
            {label: 'Organisation', to: '/organisation/ticketsystem'},
            {label: 'DSDZ', to: '/dsdz/grundlagen'},
            {label: 'Technik', to: '/technik/votum'},
            {label: 'ByCS', to: '/bycs/ueberblick'},
            // Untermenü: eingerückte Einträge unter „ByCS“ (Gestaltung: .az-untermenue in custom.css)
            {label: 'Für Lehrkräfte', to: '/bycs/fuer-lehrkraefte', className: 'az-untermenue'},
            {label: 'Für ByCS-Admins', to: '/bycs/fuer-admins', className: 'az-untermenue'},
            {label: 'Software', to: '/software/dienstliche-werkzeuge'},
            {label: 'KI', to: '/ki/ueberblick'},
            {label: 'Fortbildung und Beratung', to: '/fortbildung/schulnetz'},
            {label: 'Vorlagen und Checklisten', to: '/vorlagen/uebergabe'},
          ],
        },
        {label: 'Erste Schritte', to: '/einstieg/erste-schritte', position: 'left'},
        {label: 'Vorlagen', to: '/vorlagen/uebergabe', position: 'left'},
        {label: 'FAQ', to: '/faq', position: 'left'},
        {label: 'Begriffe', to: '/einstieg/begriffe', position: 'left'},
        {type: 'search', position: 'right'},
      ],
    },
    footer: {
      style: 'light',
      links: [
        {
          title: 'Einstieg',
          items: [
            {label: 'Erste Schritte im Amt', to: '/einstieg/erste-schritte'},
            {label: 'Häufige Fragen', to: '/faq'},
            {label: 'Begriffe von A bis Z', to: '/einstieg/begriffe'},
            {label: 'Vorlagen und Checklisten', to: '/vorlagen/uebergabe'},
          ],
        },
        {
          title: 'Diese Seite',
          items: [
            // Betreff und Adresse der gerade geöffneten Seite ergänzt src/theme/Footer/LinkItem
            {label: 'Fehler melden', href: 'mailto:systembetreuung-schule-bayern@mail.online-impressum.de'},
            {label: 'Was ist neu', to: '/was-ist-neu'},
            {label: 'Instagram', href: 'https://www.instagram.com/systembetreuung.bayern/'},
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
        {
          title: 'Rechtliches',
          items: [
            {label: 'Impressum', to: '/impressum'},
            {label: 'Datenschutz', to: '/datenschutz'},
          ],
        },
      ],
      copyright: `© ${new Date().getFullYear()} Systembetreuung kompakt. Private Seite eines Systembetreuers, kein Angebot des Kultusministeriums. Alle Angaben ohne Gewähr. Für Richtigkeit, Vollständigkeit und Aktualität der Inhalte wird keine Haftung übernommen.`,
    },
    prism: {
      theme: githubThemes.github,
      darkTheme: githubThemes.oceanicNext,
    },
  },
};

export default config;