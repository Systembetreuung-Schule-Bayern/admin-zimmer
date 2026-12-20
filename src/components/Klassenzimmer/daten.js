/*
 * Inhalte des interaktiven Klassenzimmer-Modells (docs/06-technik/klassenzimmer.mdx).
 * Fakten aus dem VOTUM 2026 (Kap. 4.1 und 8.13/8.14), Stand Juli 2026.

 * Links: "#…" springt auf dieselbe Seite, "/…" führt zu anderen Seiten der Webseite.
 */

const B = '/einstieg/begriffe';

// Überbegriffe (Bereiche). Reihenfolge = Reihenfolge der Filterknöpfe.
export const BEREICHE = [
  {
    id: 'bild',
    titel: 'Bild',
    text: 'Alles, was vorne für alle sichtbar gezeigt wird: Großbildschirm, Bildschirmübertragung und Dokumentenkamera.',
    link: {label: 'Großbilddarstellung', ziel: '#grossbild'},
  },
  {
    id: 'ton',
    titel: 'Ton',
    text: 'Lautsprecher, die im ganzen Raum gut verständlich sind, nicht nur laut.',
    link: {label: 'Ton', ziel: '#ton'},
  },
  {
    id: 'anschluss',
    titel: 'Anschlüsse und Kabel',
    text: 'Wie das Bild vom Pult zum Großbildschirm kommt: Anschlussfeld, Umschalter und Kabelweg.',
    link: {label: 'Verkabelung', ziel: '#verkabelung'},
  },
  {
    id: 'arbeitsplatz',
    titel: 'Lehrerarbeitsplatz',
    text: 'Pult, Lehrergerät und Bedienung. Hier soll alles mit wenigen Handgriffen funktionieren.',
    link: {label: 'Lehrerarbeitsplatz', ziel: '#arbeitsplatz'},
  },
  {
    id: 'netz',
    titel: 'Netz und Geräte',
    text: 'WLAN im Raum und die Geräte der Schülerinnen und Schüler.',
    link: {label: 'WLAN und Schülergeräte', ziel: '#wlan'},
  },
  {
    id: 'raum',
    titel: 'Raum',
    text: 'Tafel, Licht und Anordnung. Die beste Technik hilft wenig, wenn das Bild spiegelt.',
    link: {label: 'Raum und Anordnung', ziel: '#raum'},
  },
];

// Komponenten im Modell. nr = Nummer im Plan.
export const KOMPONENTEN = [
  {
    id: 'display',
    nr: 1,
    bereich: 'bild',
    titel: 'Interaktiver Großbildschirm',
    kurz: 'Fest montierter Bildschirm (Screen), bedienbar per Finger und Stift. Alternative: Laser-Beamer.',
    votum: 'Auflösung ab 3.840 × 2.160 (4K), Helligkeit ab 350 cd/m², mind. 10 Berührungspunkte, Dauerbetrieb ab 12 Std./Tag. Fernseher aus dem Handel sind nicht geeignet.',
    empfehlung: 'Im besten Fall höhenverstellbar (z. B. an Pylonen), damit Kinder wie Erwachsene den ganzen Bildschirm erreichen, und mit klappbaren Seitentafeln oder Whiteboards zum Schreiben daneben. Größe: Das Votum nennt keine; üblich sind 75 bis 86 Zoll je nach Raumtiefe.',
    links: [
      {label: 'Bildschirm oder Beamer?', ziel: '#grossbild'},
      {label: 'Begriff: Großbilddarstellung', ziel: `${B}#grossbilddarstellung`},
      {label: 'Begriff: OPS', ziel: `${B}#ops`},
    ],
  },
  {
    id: 'empfaenger',
    nr: 2,
    bereich: 'bild',
    titel: 'Empfänger für Bildschirmübertragung',
    kurz: 'Kleines Gerät am Großbildschirm. Tablets und Laptops zeigen ihr Bild damit ohne Kabel.',
    votum: 'Möglichst alle drei Standards: AirPlay (Apple), Google Cast (Chromebooks, Android) und Miracast (Windows). Vor dem Kauf im eigenen Netz testen.',
    empfehlung: 'Empfänger fest am Großbildschirm (HDMI) und am Netzwerk anschließen, nicht als lose Box auf dem Pult.',
    links: [
      {label: 'Bildschirmübertragung', ziel: '#uebertragung'},
      {label: 'Begriff: Bildschirmübertragung', ziel: `${B}#bildschirmuebertragung`},
    ],
  },
  {
    id: 'doku',
    nr: 3,
    bereich: 'bild',
    titel: 'Dokumentenkamera',
    kurz: 'Kamera über dem Pult, die Arbeitsblätter, Hefte und Gegenstände groß zeigt.',
    votum: 'Mind. Full HD, mind. 30 Bilder/s, mind. 10-fach optischer Zoom, HDMI-Eingang und -Ausgang, ohne Computer nutzbar, Speichern auf USB-Stick oder Speicherkarte. Richtpreis ab 650 €.',
    empfehlung: 'Fest am Pult, direkt am Umschalter oder Großbildschirm angeschlossen. Gleichwertige Alternative: Tablet mit Stativ.',
    links: [
      {label: 'Dokumentenkamera', ziel: '#dokumentenkamera'},
      {label: 'Begriff: Dokumentenkamera', ziel: `${B}#dokumentenkamera`},
    ],
  },
  {
    id: 'ton',
    nr: 4,
    bereich: 'ton',
    titel: 'Lautsprecher und Verstärker',
    kurz: 'Zwei Wandlautsprecher links und rechts vom Großbildschirm, dazu ein Verstärker.',
    votum: 'Entscheidend ist die Sprachverständlichkeit an jedem Platz, nicht die Lautstärke. Eingebaute Lautsprecher reichen häufig nicht.',
    empfehlung: 'Ton vom Audio-Ausgang des Großbildschirms abnehmen. So ist jede Quelle zu hören, egal ob Laptop, Tablet oder Kamera.',
    links: [
      {label: 'Ton: Möglichkeiten im Vergleich', ziel: '#ton'},
      {label: 'Begriff: Soundbar', ziel: `${B}#soundbar`},
    ],
  },
  {
    id: 'anschlussfeld',
    nr: 5,
    bereich: 'anschluss',
    titel: 'Anschlussfeld am Pult',
    kurz: 'Alle Anschlüsse an einer Stelle auf dem Pult: Bild, Ton, Netzwerk und Strom.',
    votum: 'Die Anschlüsse sollen unmittelbar am Lehrerarbeitsplatz bereitstehen, z. B. für Großbilddarstellung, Audio, Netzwerk und Stromversorgung.',
    empfehlung: 'Ein USB-C-Kabel (Bild, Ton, Touch, Laden) und ein HDMI-Kabel fest am Pult, beide beschriftet. Dazu Steckdosen und eine Netzwerkdose.',
    links: [
      {label: 'Verkabelung', ziel: '#verkabelung'},
      {label: 'Begriff: USB-C', ziel: `${B}#usb-c`},
      {label: 'Begriff: HDMI', ziel: `${B}#hdmi`},
    ],
  },
  {
    id: 'umschalter',
    nr: 6,
    bereich: 'anschluss',
    titel: 'Umschalter (Präsentations-Switch)',
    kurz: 'Kästchen unter dem Pult. Es führt Laptop, Dokumentenkamera und weitere Quellen auf ein Kabel zum Großbildschirm zusammen.',
    votum: 'Das Votum nennt keine Umschalter. Es empfiehlt aber Mediensteuerungen, die die Bildquelle zentral wählen.',
    empfehlung: 'Modell mit automatischer Umschaltung: Was zuletzt eingesteckt wird, erscheint auf dem Bildschirm. Ideal mit USB-C, das den Laptop lädt und den Touch weitergibt.',
    links: [
      {label: 'Anschlussvarianten im Vergleich', ziel: '#anschlussvarianten'},
      {label: 'Begriff: Präsentationsumschalter', ziel: `${B}#praesentationsumschalter`},
    ],
  },
  {
    id: 'kabelweg',
    nr: 7,
    bereich: 'anschluss',
    titel: 'Kabelweg Pult – Großbildschirm',
    kurz: 'Vom Pult zur nächsten Wand und dort im Kabelkanal an der Wand entlang zum Großbildschirm. Alternative im Neubau: Bodentank mit Klappe unter dem Pult, Leerrohr im Boden bis zur Wand hinter dem Pult.',
    votum: 'HDMI-Kupferkabel verlieren auf langen Strecken an Qualität. Dann Glasfaser-HDMI, HDBaseT (bis 100 m über ein Netzwerkkabel) oder netzwerkbasierte Übertragung.',
    empfehlung: 'Praxistipp: Kabel dürfen nie so liegen, dass jemand darauf tritt. Sie gehen sonst schnell kaputt, und beim Putzen kommt man nicht richtig daran vorbei. Kanäle und Leerrohre großzügig wählen und einen Zugdraht drinlassen.',
    links: [
      {label: 'Verkabelung', ziel: '#verkabelung'},
      {label: 'Begriff: HDBaseT', ziel: `${B}#hdbaset`},
      {label: 'Begriff: Glasfaser-HDMI', ziel: `${B}#glasfaser-hdmi`},
    ],
  },
  {
    id: 'pult',
    nr: 8,
    bereich: 'arbeitsplatz',
    titel: 'Höhenverstellbares Pult mit Lehrergerät',
    kurz: 'Lehrerarbeitsplatz mit Blick in die Klasse und Anschluss für das Dienstgerät, ggf. auch als Stehpult.',
    votum: 'Lehrerarbeitsplatz mit Anschlussmöglichkeit für ein mobiles Lehrergerät (z. B. Docking-Station) oder einem festen Lehrercomputer. Höhenverstellbares Pult, ggf. mobiles Stehpult.',
    empfehlung: 'Pult nah am Großbildschirm, die Lehrkraft blickt in die Klasse. Mobiles Gerät: Praxistipp Dockingstation, ein Kabel einstecken und alles ist verbunden. Fester PC: nur mit Anmeldesystem (eigenes Konto je Lehrkraft), sonst kommt niemand an seine eigenen Dateien.',
    links: [
      {label: 'Lehrerarbeitsplatz', ziel: '#arbeitsplatz'},
      {label: 'Begriff: Dockingstation', ziel: `${B}#dockingstation`},
      {label: 'Lehrerdienstgeräte', ziel: '/technik/lehrerdienstgeraete'},
      {label: 'Anmeldung über eine Schulplattform', ziel: '/technik/schulserver-mdm/schulplattform'},
    ],
  },
  {
    id: 'steuerung',
    nr: 9,
    bereich: 'arbeitsplatz',
    titel: 'Bedienfeld (Mediensteuerung)',
    kurz: 'Ein Tastenfeld an der Wand oder am Pult: Ein/Aus, Quelle, Lautstärke. In der Praxis selten, auch im Neubau, weil aufwendig und teuer.',
    votum: 'Mediensteuerungen bündeln Bildquelle, Lautstärke, Projektion, Ton und ggf. Raumtechnik in einem Bedienelement.',
    empfehlung: 'Nur die wenigsten Schulen haben so ein Bedienfeld. Im normalen Klassenzimmer reicht die Fernbedienung des Bildschirms plus automatische Umschaltung. Ein Bedienfeld lohnt sich vor allem in Aula und großen Fachräumen.',
    links: [
      {label: 'Steuerung', ziel: '#steuerung'},
      {label: 'Begriff: Mediensteuerung', ziel: `${B}#mediensteuerung`},
    ],
  },
  {
    id: 'ap',
    nr: 10,
    bereich: 'netz',
    titel: 'WLAN-Access-Point',
    kurz: 'WLAN-Sender an der Decke, in der Raummitte.',
    votum: 'Mindestens ein kabelgebundener, leistungsfähiger Access Point pro Raum.',
    empfehlung: 'Empfänger für die Bildschirmübertragung und Schülergeräte im selben Netz. Sonst findet das Tablet den Bildschirm oft nicht.',
    links: [
      {label: 'WLAN', ziel: '/technik/wlan'},
      {label: 'Begriff: VLAN', ziel: `${B}#vlan`},
    ],
  },
  {
    id: 'schueler',
    nr: 11,
    bereich: 'netz',
    titel: 'Schülergeräte und Ladeschrank',
    kurz: 'Tablets oder Laptops der Klasse, z. B. aus der Digitalen Schule der Zukunft, und ein Ort zum Laden.',
    votum: 'Lehrkräfte sowie Schülerinnen und Schüler können ihren Bildschirm drahtlos auf die Großbilddarstellung übertragen.',
    empfehlung: 'Ein Gerätetyp pro Klasse vereinfacht Bildschirmübertragung und Verwaltung erheblich.',
    links: [
      {label: 'Digitale Schule der Zukunft', ziel: '/dsdz/grundlagen'},
      {label: 'Begriff: MDM', ziel: `${B}#mdm-mobile-device-management`},
    ],
  },
  {
    id: 'tafel',
    nr: 12,
    bereich: 'raum',
    titel: 'Analoge Tafel',
    kurz: 'Die Tafel bleibt. Neben dem Großbildschirm, nicht dahinter.',
    votum: 'Bei getrennter Anordnung lassen sich Tafel und Großbilddarstellung parallel nutzen. Übereinander erschwert das die gleichzeitige Nutzung.',
    empfehlung: 'Großbildschirm seitlich der Tafel oder mit eigenen Seitentafeln.',
    links: [{label: 'Raum und Anordnung', ziel: '#raum'}],
  },
  {
    id: 'fenster',
    nr: 13,
    bereich: 'raum',
    titel: 'Fenster und Verschattung',
    kurz: 'Licht von der Seite, nicht von hinten auf den Bildschirm.',
    votum: 'Spiegelungen und ungünstige Blickwinkel stören. Eine geeignete Platzierung reduziert störenden Lichteinfall. Bei Beamern ggf. Verdunklung.',
    empfehlung: 'Großbildschirm an der Wand, die nicht gegenüber den Fenstern liegt. Matte Bildschirmoberfläche wählen.',
    links: [{label: 'Raum und Anordnung', ziel: '#raum'}],
  },
];
