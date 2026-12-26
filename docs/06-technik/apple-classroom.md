---
title: "Apple Classroom und Apple TV einrichten"
sidebar_position: 5.5
sidebar_label: "Apple Classroom und Apple TV"
description: "Apple Classroom in der Schule einrichten, Schüler erscheinen offline, Apple TV fürs Klassenzimmer: Voraussetzungen, Schritte und Hilfe bei Problemen."
geprueft: 2026-12-25
---

# Apple Classroom und Apple TV

Zwei Werkzeuge, die in iPad-Klassen fast täglich gebraucht werden: Mit **Apple Classroom** begleitet die Lehrkraft die Arbeit an den iPads, über ein **Apple TV** kommt das Bild drahtlos an die Tafel.

---

## Was kann Apple Classroom? {#classroom}

Classroom ist eine App von Apple für das iPad oder den Mac der **Lehrkraft**. Damit lassen sich u. a.

* Apps oder Webseiten auf allen Schülergeräten öffnen,
* Geräte auf eine App beschränken oder sperren,
* Bildschirme ansehen und Geräte stumm schalten,
* Dokumente verteilen und Schülerbildschirme über ein Apple TV zeigen.

Quelle: [Apple: Voraussetzungen für Classroom (englisch)](https://support.apple.com/guide/classroom/cladaa7fa11f/web)

:::warning Private Schülergeräte
Bei der [Digitalen Schule der Zukunft](../05-dsdz/technik-mdm.md) gehören die Geräte den Eltern. Für ein Classroom-Management ist laut technischem Leitfaden der ALP eine **eigene Einwilligung** nötig. Und die Klasse sollte wissen, was die Lehrkraft sehen kann.
:::

---

## Zwei Wege zur Klasse {#klasse}

| | Verwaltete Klasse | Selbst erstellte Klasse |
| :--- | :--- | :--- |
| **Wer legt sie an?** | Systembetreuung oder Dienstleister über Apple School Manager bzw. MDM | die Lehrkraft in der App |
| **Vorteil** | Klassen sind einfach da, Schüler müssen nichts tun | ohne Vorarbeit nutzbar |
| **Nachteil** | Einrichtung vorab, auch für jede gemischte Gruppe (siehe unten) | Schüler treten selbst bei und können je nach Einstellung mitbestimmen |
| **Geeignet für** | feste iPad-Klassen | Vertretung, einzelne Stunden, zum Ausprobieren |

Die beiden Wege beschreibt Apple (siehe Quellen). Vor- und Nachteile sind eine Einschätzung des Autors.

**Empfehlung des Autors:** Bei festen iPad-Klassen die verwaltete Klasse. Der größte Aufwand fällt bei der ersten Einrichtung an. Zum Schuljahreswechsel müssen Klassen und Gruppen angepasst werden.

### Gemischte Gruppen nicht vergessen {#gruppen}

In manchen Fächern sitzen Schüler aus **mehreren Klassen** zusammen, z. B. in Religion und Ethik, in Wahlfächern oder in Differenzierungsgruppen. Jede dieser Gruppen muss als **eigene Klasse** angelegt werden. Sonst sieht die Lehrkraft in Classroom nicht alle Schüler ihrer Gruppe gleichzeitig. Das ist ein Erfahrungswert des Autors, die Tipps darunter ebenso.

* **Vorher sammeln:** Zum Schuljahresanfang bei der Stundenplanung nachfragen, welche Gruppen es gibt und wer sie unterrichtet.
* **Eindeutig benennen**, z. B. „Religion ev. 7abc“ statt „Reli“.
* **Bei Wechseln anpassen:** Wechselt ein Schüler die Gruppe, muss er auch hier umgetragen werden.

### Selbst eine Klasse anlegen

1. In Classroom eine neue Klasse erstellen und öffnen.
2. **„Aktionen“**, dann **„Einladen“** wählen. Ein vierstelliger Code erscheint.
3. Die Schüler öffnen auf dem iPad **Einstellungen, „Classroom“**, wählen die Klasse und geben den Code ein. Bis sie erscheint, dauert es einige Sekunden.
4. Liste prüfen, falsche Einträge entfernen und auf **„Hinzufügen“** tippen.

Ist die Schule im Apple School Manager, muss dort die Nutzung nicht verwalteter Klassen erlaubt sein.

Quelle: [Apple: Nicht verwaltete Klassen erstellen](https://support.apple.com/de-ch/guide/classroom/clac1c715b6a/1.0/web/1.0)

---

## Schüler werden als „offline“ angezeigt {#offline}

Das häufigste Problem. Der Reihe nach prüfen:

1. **Bluetooth** ist auf allen Geräten an, auch bei der Lehrkraft.
2. Alle sind im **selben Schul-WLAN**, nicht über mobile Daten oder im Gäste-WLAN.
3. **Datum und Uhrzeit** stimmen.
4. iPadOS und Classroom sind **aktuell**.
5. Bei verwalteten Klassen: Die Schüler sind mit ihrem **verwalteten Apple Account** der Schule angemeldet.
6. Classroom beenden und neu öffnen, dann betroffene iPads **neu starten**.

Trifft es **immer ganze Klassen**, liegt es meist am Netz. Diese Punkte gehören in die Meldung an den Sachaufwandsträger bzw. die IT-Firma:

* Geräte im WLAN dürfen **direkt miteinander kommunizieren** (die Einstellung heißt oft „Client-Isolation“ und muss dafür aus sein).
* Die Ports **3284 und 3285** sind im Netz nicht gesperrt.
* Lehrer- und Schülergeräte sind im **selben Netz**. → [WLAN: ein Netz für den Unterricht](./wlan.md)
* Für das Schul-WLAN ist die **private WLAN-Adresse** auf den iPads ausgeschaltet, am besten über das MDM.

Quelle: [Apple: Schüler erscheinen offline (englisch)](https://support.apple.com/guide/classroom/troubleshoot-why-students-appear-offline-cla0bbfba13a/1.0/web/1.0), [Voraussetzungen für Classroom (englisch)](https://support.apple.com/guide/classroom/cladaa7fa11f/web). Die Reihenfolge der Schritte hat der Autor gewählt.

---

## Apple TV im Klassenzimmer einrichten {#apple-tv}

1. **Anschließen:** per HDMI an Bildschirm oder Beamer, möglichst mit **Netzwerkkabel** statt WLAN.
2. **Ins Unterrichtsnetz bringen**, in dem auch die iPads sind.
3. **Nach der Raumnummer benennen**, z. B. „Raum 112“. Sonst landet das Bild schnell im Nachbarraum.
4. **Konferenzraum-Display einschalten:** „Einstellungen“, „AirPlay und Apple Home“, „Konferenzraum-Display“. Dann steht auf dem Bildschirm immer, wie man sich verbindet, statt der normalen Startansicht.
5. **PIN verlangen:** Dort lässt sich einstellen, dass jedes Mal eine vierstellige PIN vom Bildschirm eingegeben werden muss. So kann niemand unbemerkt aus dem Nachbarraum übertragen.
6. **Einstellungen sperren:** „Allgemein“, „Einschränkungen“, damit nichts verstellt wird. Den Code in die [Zugangsliste](../10-vorlagen/zugangsliste.md) eintragen.

Bei mehreren Apple TVs lohnt sich die Verwaltung über das **MDM**. Dann müssen diese Schritte nicht in jedem Raum einzeln gemacht werden.

Quelle für Schritt 4 und 5: [Apple: Apple TV als Konferenzraum-Display](https://support.apple.com/de-de/guide/tv/atvbf5c9acea/tvos). Schritt 1 bis 3 und 6 sind Empfehlungen des Autors.

### Das iPad findet das Apple TV nicht {#airplay}

* Sind beide im **selben Netz**? AirPlay sucht Geräte über einen Dienst namens Bonjour, und der funktioniert nur innerhalb eines Netzes.
* Ist **Bluetooth** am iPad an? Das hilft beim Finden.
* Apple TV und iPad **neu starten**, Updates prüfen.
* Klappt es mit einem Gerät, aber nicht mit vielen gleichzeitig: WLAN prüfen lassen. → [WLAN](./wlan.md)

Quelle: [Apple: AirPlay mit Apple-Geräten verwenden](https://support.apple.com/de-de/guide/deployment/dep9151c4ace/1/web/1.0). Die Schritte zur Fehlersuche sind Tipps des Autors.

Andere Systeme als Apple (Miracast, Google Cast) sind unter [WLAN, Laden, Bildübertragung](../05-dsdz/infrastruktur.md) erklärt.

---

**Alle Quellen** (abgerufen im Dezember 2026):
* [Apple: Voraussetzungen für Classroom (englisch)](https://support.apple.com/guide/classroom/cladaa7fa11f/web) · [Schüler erscheinen offline (englisch)](https://support.apple.com/guide/classroom/troubleshoot-why-students-appear-offline-cla0bbfba13a/1.0/web/1.0) · [Nicht verwaltete Klassen erstellen](https://support.apple.com/de-ch/guide/classroom/clac1c715b6a/1.0/web/1.0)
* [Apple: Apple TV als Konferenzraum-Display](https://support.apple.com/de-de/guide/tv/atvbf5c9acea/tvos) · [AirPlay mit Apple-Geräten verwenden](https://support.apple.com/de-de/guide/deployment/dep9151c4ace/1/web/1.0)
* [ALP Schulnetz: Technischer Leitfaden 1:1-Ausstattung (PDF)](https://fibs.alp.dillingen.de/fileadmin/themenseiten/schulnetz/Material_MDM/Implementierungsleitfaden_1zu1_Setting.pdf)

Benennung nach Raumnummer, Netzwerkkabel und PIN sind Empfehlungen aus der Praxis.
