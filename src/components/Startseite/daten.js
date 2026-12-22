// Inhalte der Startseite. Die Kapitel entsprechen den Ordnern docs/01-… bis docs/11-…. Die Reihenfolge
// folgt der Position in _category_.json (KI steht zwischen Software und Fortbildung).
// Neues Kapitel: hier eintragen (ordner = Ordnername in docs/ ohne Nummer, z. B. 'technik').
import {
  Flag, Scale, Wallet, KanbanSquare, Tablet, Router, Cloud, AppWindow, GraduationCap, FileText, Sparkles,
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
  {titel: 'Mit der bisherigen Systembetreuung sprechen', text: 'Was läuft an der Schule wie, was ist zu beachten?'},
  {titel: 'Passwörter und Zugänge übernehmen', text: 'Für alle wichtigen Systeme, z. B. Schulserver und ByCS'},
  {titel: 'Überblick verschaffen', text: 'Welche Geräte, Server und Programme gibt es an der Schule?'},
  {titel: 'Ansprechpartner notieren', text: 'Wer ist bei der Gemeinde bzw. Stadt und bei der IT-Firma zuständig?'},
];

export const VORLAGEN = [
  {titel: 'Übergabe-Checkliste', to: '/vorlagen/uebergabe'},
  {titel: 'Störungsmeldung', to: '/vorlagen/stoerungsmeldung'},
  {titel: 'Geräteinventar', to: '/vorlagen/geraeteinventar'},
  {titel: 'Zugangsliste', to: '/vorlagen/zugangsliste'},
  {titel: 'Leihgeräte und Lehrergeräte', to: '/vorlagen/leihgeraete'},
  {titel: 'Medienkonzept-Gerüst', to: '/vorlagen/medienkonzept'},
];

export const FRAGEN = [
  {frage: 'Wie viele Anrechnungsstunden bekomme ich als Systembetreuer?', anker: 'wie-viele-anrechnungsstunden-bekomme-ich-als-systembetreuer'},
  {frage: 'Muss ich Server und Netzwerk reparieren?', anker: 'muss-ich-server-und-netzwerk-reparieren'},
  {frage: 'Was ist der Vier-Säulen-Zuschuss?', anker: 'was-ist-der-vier-säulen-zuschuss'},
  {frage: 'Darf das Kollegium WhatsApp, Microsoft 365 oder private Geräte nutzen?', anker: 'darf-das-kollegium-whatsapp-microsoft-365-oder-private-geräte-nutzen'},
  {frage: 'Wen rufe ich bei ByCS-Problemen an?', anker: 'wen-rufe-ich-bei-bycs-problemen-an'},
];
