---
title: "DSDZ: MDM und Classroom-Management"
sidebar_position: 5
sidebar_label: "MDM und Classroom-Management"
description: "DSDZ: private Schülergeräte im MDM verwalten. Drei Modelle, Einwilligung und Widerruf, was die Schule sieht, Classroom-Management und Muster des KM."
geprueft: 2026-12-20
---

# MDM und Classroom-Management

Ein **MDM** (Mobile Device Management) ist eine zentrale Software zur Verwaltung von Geräten: WLAN einrichten, Apps verteilen, Updates, Einschränkungen. Ein **Classroom-Management-System (CMS)** hilft der Lehrkraft im Unterricht, z. B. Bildschirme sperren oder Dateien verteilen.

Bei der DSDZ gehören die Geräte den **Eltern**. Deshalb gelten andere Regeln als bei schuleigenen Geräten.

---

## Drei Modelle zur Auswahl

| | Kein MDM | Teilverwaltung | Vollverwaltung |
| :--- | :--- | :--- | :--- |
| **Einrichtung** | Eltern bzw. Schüler | Eltern melden das Gerät selbst mit einem Schulkonto an | automatisch, Gerät gilt technisch als schuleigen |
| **Was die Schule steuern kann** | nichts, nur App-Liste vorgeben | Schulbereich: Apps, WLAN, zeitlich begrenzte Einschränkungen | deutlich mehr, z. B. Updates, Neustart, Sperren |
| **Privater Bereich** | ganz privat | getrennt vom Schulbereich | Trennung nur über Konten bzw. Einstellungen |
| **Austritt** | entfällt | jederzeit, Schulbereich wird entfernt | nur durch Zurücksetzen des Geräts, vorher sichern |
| **Aufwand** | im Alltag hoch, weil jedes Gerät anders eingestellt ist | mittel | Einrichtung aufwendiger, danach überschaubar |

Quelle der Tabelle: [ALP: Hinweise zum Einsatz eines MDM-Systems (PDF)](https://fibs.alp.dillingen.de/fileadmin/themenseiten/schulnetz/Material_MDM/Konfigurationsempfehlungen_DSDZ_2024.pdf) (drei Modelle). Die Zeile „Aufwand“ ist eine Einschätzung des Autors.

In der Pilotphase nutzte gut die Hälfte der Schulen ein MDM ([KM: Schule digital weiterentwickeln](https://www.km.bayern.de/digitale-schule-der-zukunft/schulleitungen-steuerungsgruppen/schule-digital-weiterentwickeln)). Die Einbindung in ein schulisches MDM braucht die **Zustimmung des Sachaufwandsträgers** ([KM: Mobile Device Management](https://www.km.bayern.de/gestalten/digitalisierung/datensicherheit/mobile-device-management)).

---

## Persönliche Empfehlung: Vollverwaltung

:::note Erfahrung des Autors
Keine Vorgabe des Kultusministeriums, sondern Praxiserfahrung als Systembetreuer an einer Mittelschule mit iPads und Jamf.
:::

Für Mittelschulen, vermutlich aber für alle Schularten, ist die **Vollverwaltung** klar zu empfehlen. Ohne sie hat die Schule **keine wirkliche Kontrolle** über die Geräte im Unterricht:

* **Ohne MDM** stellt jede Familie das Gerät selbst ein. Apps, Updates und Einstellungen sind in jeder Klasse unterschiedlich, und jedes Problem muss einzeln gelöst werden.
* **Bei Teilverwaltung** kann die Schule nur ihren eigenen Bereich steuern. Private Apps und viele Einstellungen lassen sich nicht einschränken, und das Gerät kann jederzeit aus der Verwaltung gelöst werden.
* **Bei Vollverwaltung** sind alle Geräte gleich eingerichtet: Apps, WLAN, Updates und Einschränkungen (z. B. nur während der Unterrichtszeit) werden zentral verteilt. Störungen lassen sich oft aus der Ferne beheben.

Der Aufwand wird häufig überschätzt. Mit einem MDM wie **Jamf** ist die Verwaltung gut machbar. Die **erste Einrichtung** ist aufwendiger, danach hält sich der Aufwand in Grenzen, auch ohne externen Support.

Voraussetzungen bleiben: die **Einwilligung der Eltern** (siehe unten) und die Festlegung der MDM-Anbindung als **Mindestkriterium**. Damit die iPads automatisch in die Vollverwaltung kommen, müssen sie im **Apple School Manager** der Schule registriert sein. Das übernimmt in der Regel der Händler beim Kauf.

### Noch einfacher: Komplettpaket über einen Dienstleister

Einige Apple-Bildungspartner bieten **Komplettpakete** an: Bestellportal für die Eltern, Registrierung im Apple School Manager, Einrichtung und laufende Verwaltung im MDM. Ein Beispiel aus der Praxis ist die **ACS Group aus Ottobrunn** ([tabletklasse.de](https://tabletklasse.de/)).

* **Im Alltag:** Änderungswünsche (z. B. neue App, andere Einschränkung) gehen per **E-Mail** an den Dienstleister. Erfahrungsgemäß sind sie innerhalb von **1 bis 2 Tagen** umgesetzt.
* **Kosten:** Die Verwaltung kostet Lizenz- und Dienstleistungsgebühren pro Gerät. Ob die **Schule bzw. der Sachaufwandsträger** sie übernimmt oder die Eltern, wird vorab vereinbart. Für den Sachaufwandsträger kommt dafür der **Wartungs- und Pflegezuschuss** in Frage (ab 2027 Säule 4 des [Vier-Säulen-Zuschusses](../03-finanzierung/foerderprogramme.md)). Ob das für private DSDZ-Geräte im Einzelfall gilt, sollte der Sachaufwandsträger klären.

Die Nennung des Anbieters ist ein Erfahrungswert, keine Empfehlung im Sinne einer Ausschreibung. Für die Beauftragung gelten die Regeln des Sachaufwandsträgers.

---

## Einwilligung: das Wichtigste

* **Niemand kann verpflichtet werden**, ein privates Gerät ins schulische MDM einzubinden. Die Einbindung braucht die **vorherige, informierte Einwilligung** der Eltern bzw. volljährigen Schüler.
* Die Schule kann die MDM-Anbindung aber als **Mindestkriterium** festlegen. Dann darf ein Gerät ohne MDM in der Schule nicht genutzt werden. Als Ausweg bleibt ein **Leihgerät**.
* **Widerruf:** Wird die Einwilligung zurückgezogen, darf das Gerät in der Schule nicht mehr genutzt werden. Bei der DSDZ kann dann der Zuschuss **zurückgefordert** werden.
* Die Eltern müssen **umfassend und transparent** über alle Einschränkungen informiert werden, und die Schule muss nach Art. 13 DSGVO informieren. Das KM stellt dafür Muster bereit (siehe unten).
* Für ein **Classroom-Management** auf privaten Geräten ist laut technischem Leitfaden der ALP eine **eigene Einwilligung** nötig.

Quelle: [KM: Mobile Device Management](https://www.km.bayern.de/gestalten/digitalisierung/datensicherheit/mobile-device-management), [KM: Rechtliche Fragen zu Schülergeräten](https://www.km.bayern.de/digitale-schule-der-zukunft/schulleitungen-steuerungsgruppen/rechtliche-fragen-zu-schuelergeraeten), [ALP: Technischer Leitfaden 1:1-Ausstattung (PDF)](https://fibs.alp.dillingen.de/fileadmin/themenseiten/schulnetz/Material_MDM/Implementierungsleitfaden_1zu1_Setting.pdf)

---

## Was die Schule sieht und was nicht

| Sieht die Schule nicht | Kann die Schule (je nach Modell) |
| :--- | :--- |
| Fotos, Dokumente, Dateien | Apps installieren und entfernen (Schulbereich) |
| Browserverlauf, Chats, Nachrichten | WLAN und Einstellungen verteilen |
| Inhalte privater Apps | zeitlich begrenzte Einschränkungen setzen |
| Standort (soll laut KM über die Rechte ausgeschlossen werden) | Gerätedaten wie Modell und Betriebssystem sehen |

Quelle: [KM: Mobile Device Management](https://www.km.bayern.de/gestalten/digitalisierung/datensicherheit/mobile-device-management)

*Erfahrung des Autors:* Das ist die häufigste Sorge von Eltern und sollte am Elternabend aktiv angesprochen werden.

---

## Worauf die Systembetreuung achten sollte

Nach den Hinweisen des KM zum MDM, ergänzt um Empfehlungen des Autors (erster und letzter Punkt).

* **Zuständigkeit klären:** Wer betreibt das MDM (Schule oder Dienstleister), wer zahlt Lizenzen, wer hilft bei Problemen? Das sind Fragen an den **Sachaufwandsträger** (Kosten und Vergabe).
* **Bildungskonto beim Hersteller** wird benötigt (z. B. Apple School Manager, Google Workspace for Education, Microsoft 365).
* **Sicher administrieren:** Zwei-Faktor-Anmeldung für Admins, Rechte nur so weit wie nötig, Updates zeitnah.
* **Maß halten:** Das KM rät, weitreichende Sperren kritisch zu hinterfragen. Einschränkungen sollen möglichst **zeitlich begrenzt** sein (z. B. nur im Unterricht).
* **Beim Schulaustritt** das Gerät aus dem MDM entfernen und bei iPads auch im Apple School Manager freigeben. → [Ein iPad richtig abmelden](../06-technik/schulserver-mdm/mdm.md#abmelden)

---

## Muster und Vorlagen des KM

* [MDM-Checkliste (Word)](https://www.km.bayern.de/download/4-25-09/20260907_MDM_Checkliste.docx)
* [Elterninformation zum MDM (Word)](https://www.km.bayern.de/download/4-25-09/20260907_MDM_Elterninformation.docx)
* [Muster-Datenschutzinformation MDM (Word)](https://www.km.bayern.de/download/4-26-09/20260907_MDM_Datenschutzinformation.docx)
* [Konfigurationsempfehlungen (Excel)](https://www.km.bayern.de/download/4-25-09/250911_MDM_Ger%C3%A4tekonfiguration.xlsx)

---

**Alle Quellen:**
* [KM: Mobile Device Management](https://www.km.bayern.de/gestalten/digitalisierung/datensicherheit/mobile-device-management) (Stand 08.09.2026)
* [KM: Classroom-Management](https://www.km.bayern.de/gestalten/digitalisierung/datensicherheit/classroom-management) (Stand 27.08.2026)
* [KM: Rechtliche Fragen zu Schülergeräten](https://www.km.bayern.de/digitale-schule-der-zukunft/schulleitungen-steuerungsgruppen/rechtliche-fragen-zu-schuelergeraeten)
* [ALP Schulnetz: Hinweise zum Einsatz eines MDM-Systems (PDF)](https://fibs.alp.dillingen.de/fileadmin/themenseiten/schulnetz/Material_MDM/Konfigurationsempfehlungen_DSDZ_2024.pdf) (drei Modelle)
* [ALP Schulnetz: Technischer Leitfaden 1:1-Ausstattung (PDF)](https://fibs.alp.dillingen.de/fileadmin/themenseiten/schulnetz/Material_MDM/Implementierungsleitfaden_1zu1_Setting.pdf)
* [KM: Wartungs- und Pflegezuschuss](https://www.km.bayern.de/gestalten/digitalisierung/Digitale-Bildungsinfrastruktur-an-Schulen/technische-wartung-und-pflege/wartungs-und-pflegezuschuss)
* [VOTUM 2026 (PDF)](https://klickpunktschule.bycs.de/cdn/assets/dsc/posts/c689622e-9b9e-48f4-8704-c5b6c770cfd2/votum-2026.pdf), Kap. 3.3 c
* [KM: Schule digital weiterentwickeln](https://www.km.bayern.de/digitale-schule-der-zukunft/schulleitungen-steuerungsgruppen/schule-digital-weiterentwickeln) (Pilotphase)
