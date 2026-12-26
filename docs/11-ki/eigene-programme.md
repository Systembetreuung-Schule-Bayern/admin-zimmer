---
title: "Eigene Programme in der Schule betreiben"
sidebar_position: 6
sidebar_label: "Eigene Programme sicher betreiben"
description: "Selbst gebaute oder mit KI programmierte Programme an der Schule sicher betreiben: lokal im Schulnetz, ohne externe KI, mit Zugangsschutz und Checkliste."
geprueft: 2026-12-22
---

# Eigene Programme sicher betreiben

Ein Infoscreen in der Aula, eine Geräteausleihe, ein kleines Ticketsystem: Programme, die mit KI-Hilfe entstanden sind, sind an der Schule **nicht grundsätzlich verboten**. Sobald sie **dauerhaft laufen**, sollten sie aber sicher betrieben werden.

:::note Gedanken und Empfehlungen des Autors
Diese Seite gibt **persönliche Gedanken und Empfehlungen des Autors** wieder. Sie ist keine amtliche Vorgabe, und **die Empfehlungen sind nicht verpflichtend**. Gesetzliche Regeln wie der Datenschutz und die verlinkten Vorgaben des Kultusministeriums gelten unabhängig davon.

**Im Zweifel immer nachfragen:** bei der Schulleitung, beim zuständigen Schulamt und beim Datenschutzbeauftragten.
:::

**Checkliste zum Ausdrucken:** [PDF herunterladen](pathname:///downloads/eigene-programme-checkliste.pdf) · [Word-Datei herunterladen (zum Anpassen)](pathname:///downloads/eigene-programme-checkliste.docx)

---

## Die fünf Grundregeln

Eine eigene Vorschrift des Kultusministeriums ist dafür nicht bekannt. Die folgenden Regeln empfiehlt der Autor. Sie sind bewusst streng gewählt und orientieren sich an Datenschutz, Netztrennung und Zuständigkeit des Sachaufwandsträgers.

1. **Keine externe KI im laufenden Programm.** Die KI hilft beim Bauen, danach läuft das Programm ohne sie.
2. **Lokal im Schulnetz.** Das Programm läuft auf einem Gerät in der Schule, nicht bei einem fremden Anbieter im Internet.
3. **Von außen nicht erreichbar.** Keine Freigabe im Router, kein Fernzugriff-Tunnel, kein öffentlicher Link.
4. **Geschützt vor unberechtigter Nutzung.** Wer etwas ändern darf, meldet sich an. Alle anderen können nur ansehen.
5. **So wenig Daten wie möglich.** Am besten gar keine personenbezogenen.

---

## Wen vorher einbeziehen?

| Wer? | Warum? |
| :--- | :--- |
| **Schulleitung** | entscheidet, ob das Programm eingesetzt wird |
| **Sachaufwandsträger** (ggf. IT-Firma) | ihm gehört die IT-Infrastruktur, und er trägt die Betriebs- und Sicherheitsverantwortung. Vor dem Anschluss an das Schulnetz absprechen |
| **Datenschutzbeauftragter** | sobald personenbezogene Daten vorkommen, auch wenn alles nur lokal läuft |

:::warning Lokal heißt nicht automatisch erlaubt
Auch auf einem Rechner in der Schule gilt die DSGVO. Verarbeitet das Programm personenbezogene Daten, braucht es eine Rechtsgrundlage, einen Eintrag im Verarbeitungsverzeichnis und passende Schutzmaßnahmen. Laut Landesdatenschutzbeauftragtem trägt die Stelle beim lokalen Betrieb sogar die alleinige Verantwortung.
:::

---

## Beispiel: Infoscreen in der Aula

| Punkt | So ist es sicher |
| :--- | :--- |
| **Gerät** | kleiner Rechner hinter dem Bildschirm oder abgeschlossen im Technikraum, nur für diesen Zweck |
| **Netz** | im **Unterrichtsnetz**, nie im Verwaltungsnetz. Das ist nur für Verwaltungsaufgaben da |
| **Anzeige** | jeder im Schulhaus darf sie sehen, also nichts Vertrauliches |
| **Inhalte ändern** | nur mit persönlicher Anmeldung und nur für wenige Personen |
| **Inhalte** | Termine, Speiseplan, Aktionen. Keine Geburtstagslisten, keine Schülerfotos ohne Einwilligung |
| **Vertretungsplan** | enthält Namen oder Kürzel. Vorher mit Schulleitung und Datenschutzbeauftragtem klären, was angezeigt werden darf. Gründe für Abwesenheiten gehören nie auf den Bildschirm |
| **Externe Dienste** | Wetter, Karten oder Schriften aus dem Internet weglassen oder bewusst entscheiden |
| **Ausfall** | bleibt der Bildschirm schwarz, läuft die Schule trotzdem weiter |

---

## Absichern: was konkret zu tun ist

### Zugang
* Eigenes Konto pro Person, keine gemeinsamen Passwörter wie „schule123“
* Vom Programm vorgegebene Standard-Passwörter sofort ändern
* Passwörter und Schlüssel nie direkt im Programmcode speichern
* Nach mehreren falschen Anmeldungen sperren oder verzögern

### Netz
* **Keine Portfreigabe** im Router. Auch „nur kurz zum Testen“ macht das Programm weltweit sichtbar
* Zugriff möglichst auf die Geräte beschränken, die ihn brauchen
* Verschlüsselte Verbindung (https) nutzen, sobald Passwörter eingegeben werden

### Pflege
* Betriebssystem und verwendete Bausteine regelmäßig aktualisieren, mindestens in jeden Ferien
* Automatische Sicherung, und einmal testen, ob das Zurückspielen klappt
* Eine zuständige Person **und eine Vertretung** benennen
* Kurze Anleitung ablegen: Wo läuft es, wie startet man es neu, wie schaltet man es ab? → [IT-Dokumentation](../04-organisation/dokumentation.md)

---

## Wann lieber ein fertiges Produkt?

* Es geht um **Noten, Gesundheit, Verhalten** oder andere sensible Schülerdaten.
* Das Programm muss **von zu Hause** erreichbar sein, z. B. für Eltern.
* Die Schule ist täglich darauf angewiesen.
* Niemand kann die Pflege übernehmen, wenn die Person geht, die es gebaut hat.

Oft reicht auch ein Werkzeug, das es schon gibt: eine Umfrage oder ein Board in der [ByCS](../07-bycs/ueberblick.md), ein [Ticketsystem](../04-organisation/ticketsystem.md) oder eine geteilte Tabelle in [ByCS Drive](../07-bycs/1-lehrkraefte/drive.md).

---

## Checkliste vor dem Start

Die Checkliste ist eine Empfehlung des Autors und nicht verpflichtend. Im Zweifel bei Schulleitung, Schulamt und Datenschutzbeauftragtem nachfragen.

### Freigabe
- [ ] Schulleitung hat zugestimmt
- [ ] Sachaufwandsträger bzw. IT-Firma weiß Bescheid und ist einverstanden
- [ ] Bei personenbezogenen Daten: Datenschutzbeauftragter einbezogen, Eintrag im Verarbeitungsverzeichnis

### Programm
- [ ] Keine Verbindung zu einer externen KI
- [ ] Keine unnötigen Verbindungen ins Internet
- [ ] Beim Programmieren wurden nur erfundene Daten verwendet
- [ ] Mit falschen Eingaben getestet
- [ ] Code auf Schwachstellen geprüft

### Betrieb
- [ ] Läuft auf einem Gerät in der Schule, im Unterrichtsnetz
- [ ] Von außen nicht erreichbar (vom Handy ohne Schul-WLAN getestet)
- [ ] Ändern nur mit persönlicher Anmeldung
- [ ] Standard-Passwörter geändert
- [ ] Sicherung eingerichtet und getestet
- [ ] Zuständige Person und Vertretung benannt
- [ ] Anleitung zum Neustarten und Abschalten abgelegt

---

**Quellen:**
* [KMBek „Hinweise zur Nutzung der IT-Infrastruktur und des Internetzugangs an Schulen“](https://www.gesetze-bayern.de/Content/Document/BayVV_2010_K_13179/true), Nr. 2.6 (Netztrennung, Berechtigungen, Anmeldung)
* [VOTUM 2026 (PDF)](https://klickpunktschule.bycs.de/cdn/assets/dsc/posts/c689622e-9b9e-48f4-8704-c5b6c770cfd2/votum-2026.pdf), Kap. 3.4, S. 28–29 (Verantwortung des Schulaufwandsträgers)
* [Bayerischer Landesbeauftragter für den Datenschutz: 35. Tätigkeitsbericht, Kap. 3.3](https://www.datenschutz-bayern.de/tbs/tb35/k3.html) (lokaler Betrieb)
* [KM: Handlungsleitfaden „KI in der pädagogischen Praxis“](https://www.km.bayern.de/gestalten/digitalisierung/kuenstliche-intelligenz) (Version 19.05.2026), Kap. 3.2
