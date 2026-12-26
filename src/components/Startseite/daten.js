// Inhalte der Startseite. Die Kapitel entsprechen den Ordnern docs/01-… bis docs/11-…. Die Reihenfolge
// folgt der Position in _category_.json (KI steht zwischen Software und Fortbildung).
// Neues Kapitel: hier eintragen (ordner = Ordnername in docs/ ohne Nummer, z. B. 'technik').
import {
  Flag, Scale, Wallet, KanbanSquare, Tablet, Router, Cloud, AppWindow, GraduationCap, FileText, Sparkles,
  MessagesSquare, KeyRound, Eye, Contact, Wrench, ShieldCheck, ClipboardList,
} from 'lucide-react';

export const KAPITEL = [
  {nr: '01', ordner: 'einstieg', titel: 'Einstieg', frage: 'Ich bin neu im Amt. Was mache ich zuerst?', to: '/einstieg/erste-schritte', Icon: Flag, breit: true},
  {nr: '02', ordner: 'rolle-recht', titel: 'Rolle und Recht', frage: 'Was muss ich machen, was nicht? Wie viele Anrechnungsstunden gibt es?', to: '/rolle-recht/aufgaben-dienstordnung', Icon: Scale},
  {nr: '03', ordner: 'finanzierung', titel: 'Finanzierung', frage: 'Woher kommt das Geld? Was ändert sich 2027?', to: '/finanzierung/foerderprogramme', Icon: Wallet},
  {nr: '04', ordner: 'organisation', titel: 'Organisation', frage: 'Wie behalte ich den Überblick?', to: '/organisation/ticketsystem', Icon: KanbanSquare},
  {nr: '05', ordner: 'dsdz', titel: 'DSDZ', frage: 'Was kommt bei der 1:1-Ausstattung auf mich zu?', to: '/dsdz/grundlagen', Icon: Tablet},
  {nr: '06', ordner: 'technik', titel: 'Technik', frage: 'Wie soll Schul-IT aussehen?', to: '/technik/votum', Icon: Router},
  {nr: '07', ordner: 'bycs', titel: 'ByCS', frage: 'Wie lege ich Konten an? Wo bekomme ich Hilfe?', to: '/bycs/ueberblick', Icon: Cloud},
  {nr: '08', ordner: 'software', titel: 'Software', frage: 'Darf ich das benutzen?', to: '/software/dienstliche-werkzeuge', Icon: AppWindow},
  {nr: '09', ordner: 'ki', titel: 'KI', frage: 'Welche KI darf die Schule nutzen? Darf ich Programme selbst bauen?', to: '/ki/ueberblick', Icon: Sparkles},
  {nr: '10', ordner: 'fortbildung', titel: 'Fortbildung und Beratung', frage: 'Wo lerne ich das? Wer hilft mir?', to: '/fortbildung/schulnetz', Icon: GraduationCap},
  {nr: '11', ordner: 'vorlagen', titel: 'Vorlagen und Checklisten', frage: 'Gibt es eine Checkliste oder Vorlage?', to: '/vorlagen/uebergabe', Icon: FileText},
];

// Kurzfassung von docs/01-einstieg/erste-schritte.md, Abschnitt „Das Wichtigste in den ersten Tagen“
export const SOFORT = [
  {titel: 'Mit der bisherigen Systembetreuung sprechen', text: 'Was läuft an der Schule wie, was ist zu beachten?', Icon: MessagesSquare},
  {titel: 'Passwörter und Zugänge übernehmen', text: 'Für alle wichtigen Systeme, z. B. Schulserver und ByCS', Icon: KeyRound},
  {titel: 'Überblick verschaffen', text: 'Welche Geräte, Server und Programme gibt es an der Schule?', Icon: Eye},
  {titel: 'Ansprechpartner notieren', text: 'Wer ist bei der Gemeinde bzw. Stadt und bei der IT-Firma zuständig?', Icon: Contact},
];

// Einstiegsfrage „Was steht an der Schule gerade an?“: je Situation ein Reiter mit passenden Seiten.
// sofort: true zeigt zusätzlich die vier Punkte aus SOFORT.
export const SITUATIONEN = [
  {
    id: 'neu', Icon: Flag, reiter: 'Ich bin neu im Amt', titel: 'Diese vier Dinge zuerst',
    text: 'Alles andere hat Zeit.', sofort: true,
    links: [
      {titel: 'Schritt für Schritt erklärt', to: '/einstieg/erste-schritte'},
      {titel: 'Checkliste zum Abhaken', to: '/einstieg/uebergabe-checkliste'},
    ],
  },
  {
    id: 'stoerung', Icon: Wrench, reiter: 'Etwas funktioniert nicht', titel: 'Störungen in den Griff bekommen',
    text: 'Damit Meldungen nicht untergehen und an der richtigen Stelle landen.',
    links: [
      {titel: 'Ticketsystem und Meldungen', text: 'Störungen sammeln, vom Zettel bis zum Schulserver', to: '/organisation/ticketsystem'},
      {titel: 'Vorlage: Störungsmeldung', text: 'Für das Kollegium und für den Sachaufwandsträger', to: '/vorlagen/stoerungsmeldung'},
      {titel: 'ByCS-Probleme lösen', text: 'Passwort, Messenger, Drive: schnelle Hilfe', to: '/bycs/probleme-loesen'},
      {titel: 'WLAN', text: 'Standort der Access Points, Passwort und Netz', to: '/technik/wlan'},
    ],
  },
  {
    id: 'tablets', Icon: Tablet, reiter: 'Tablets für Schüler kommen', titel: 'Digitale Schule der Zukunft (DSDZ)',
    text: 'Was auf die Schule zukommt, der Reihe nach.',
    links: [
      {titel: 'DSDZ im Überblick', text: 'Wer teilnehmen kann und was vorher nötig ist', to: '/dsdz/grundlagen'},
      {titel: 'Ablauf und Zuständigkeiten', text: 'Von der Anmeldung bis zur Auszahlung', to: '/dsdz/ablauf'},
      {titel: 'Förderung und Gerätekauf', text: 'Zuschuss, Fristen und Kaufwege für Eltern', to: '/dsdz/eltern'},
    ],
  },
  {
    id: 'geld', Icon: Wallet, reiter: 'Es geht um Geld', titel: 'Wer bezahlt die Schul-IT?',
    text: 'Zuschüsse und Zuständigkeiten.',
    links: [
      {titel: 'Förderprogramme', text: 'Welche Mittel es gibt und was sich 2027 ändert', to: '/finanzierung/foerderprogramme'},
      {titel: 'Der Sachaufwandsträger', text: 'Zusammenarbeit mit Gemeinde, Stadt oder Schulverband', to: '/finanzierung/sachaufwandstraeger'},
      {titel: 'Das Votum', text: 'Offizielle Empfehlungen zur IT-Ausstattung', to: '/technik/votum'},
    ],
  },
  {
    id: 'erlaubt', Icon: ShieldCheck, reiter: 'Darf man das benutzen?', titel: 'Programme, Dienste, Datenschutz',
    text: 'Was dienstlich erlaubt ist und wer darüber entscheidet.',
    links: [
      {titel: 'Dienstliche Werkzeuge', text: 'Regeln für E-Mail, Messenger, Cloud und Videokonferenz', to: '/software/dienstliche-werkzeuge'},
      {titel: 'Microsoft 365', text: 'Was das Kultusministerium verlangt', to: '/software/microsoft-365'},
      {titel: 'Datenschutz', text: 'Rechtsgrundlagen, Berechtigungen, private Geräte', to: '/rolle-recht/datenschutz'},
      {titel: 'ChatGPT und andere KI', text: 'Freigabe, Daten und Regeln', to: '/ki/externe-ki'},
    ],
  },
  {
    id: 'vorlage', Icon: ClipboardList, reiter: 'Ich brauche eine Vorlage', titel: 'Vorlagen zum Herunterladen',
    text: 'Viele als Word, PDF oder Excel, zum Anpassen an die eigene Schule.',
    links: [
      {titel: 'Alle Vorlagen und Checklisten', text: 'Übersicht mit direktem Download', to: '/category/vorlagen-und-checklisten'},
      {titel: 'Übergabe-Checkliste', text: 'Amt übernehmen: Zugänge, Unterlagen, offene Fragen', to: '/vorlagen/uebergabe'},
      {titel: 'Geräteliste', text: 'Excel-Datei mit Auswahllisten und Garantie-Ampel', to: '/vorlagen/geraeteinventar'},
      {titel: 'Jahresplan', text: 'Was im Schuljahr wann ansteht', to: '/organisation/jahresplan'},
    ],
  },
];

export const VORLAGEN = [
  {titel: 'Übergabe-Checkliste', to: '/vorlagen/uebergabe'},
  {titel: 'Störungsmeldung', to: '/vorlagen/stoerungsmeldung'},
  {titel: 'ByCS-Aushang fürs Lehrerzimmer', to: '/bycs/probleme-loesen'},
  {titel: 'Geräteliste (Excel)', to: '/vorlagen/geraeteinventar'},
  {titel: 'Zugangsliste', to: '/vorlagen/zugangsliste'},
  {titel: 'Jahresplan', to: '/organisation/jahresplan'},
  {titel: 'Übergabeprotokoll und Leihgeräte', to: '/vorlagen/leihgeraete'},
  {titel: 'Medienkonzept-Gerüst', to: '/vorlagen/medienkonzept'},
  {titel: 'iPad-Regeln', to: '/vorlagen/ipad-regeln'},
  {titel: 'KI-Regeln', to: '/vorlagen/ki-regeln'},
  {titel: 'IT-Notfallplan', to: '/vorlagen/it-notfallplan'},
  {titel: 'Löschprotokoll', to: '/vorlagen/loeschprotokoll'},
];

export const FRAGEN = [
  {frage: 'Wie viele Anrechnungsstunden bekomme ich als Systembetreuer?', anker: 'wie-viele-anrechnungsstunden-bekomme-ich-als-systembetreuer'},
  {frage: 'Muss ich Server und Netzwerk reparieren?', anker: 'muss-ich-server-und-netzwerk-reparieren'},
  {frage: 'Was ist der Vier-Säulen-Zuschuss?', anker: 'was-ist-der-vier-säulen-zuschuss'},
  {frage: 'Darf das Kollegium WhatsApp, Microsoft 365 oder private Geräte nutzen?', anker: 'darf-das-kollegium-whatsapp-microsoft-365-oder-private-geräte-nutzen'},
  {frage: 'Wen rufe ich bei ByCS-Problemen an?', anker: 'wen-rufe-ich-bei-bycs-problemen-an'},
];
