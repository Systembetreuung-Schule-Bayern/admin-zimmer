---
slug: /bycs/konten-import
title: "ByCS: Konten, Rollen und Schuljahreswechsel"
sidebar_position: 2
sidebar_label: "Konten und Schuljahreswechsel"
description: "Benutzerkonten in der ByCS anlegen: ASV-Import, Rollen und Checkliste für den Schuljahresanfang."
geprueft: 2026-12-25
---

# Konten, Rollen und Schuljahreswechsel

Der **ByCS-Admin** einer Schule pflegt die Benutzerkonten, Gruppen und Rollen. Der größte Aufwand fällt zum Schuljahresanfang an.

---

## Wie kommen die Nutzer in die ByCS?

1. **Import aus der ASV** (Regelfall an Grund- und Mittelschulen): In der ASV den **„ASV-Export für BayernCloud Schule (JSON)“** erstellen und in der ByCS-Administration importieren. Schulen mit ASV müssen diesen Weg nutzen.
2. **Eigene CSV-Datei**, falls die Schule keine ASV nutzt. Die Beispieldatei gibt es im Admin-Bereich.
3. **Manuelles Anlegen** einzelner Konten.

:::tip Neu ab ASV 26.2
Für ByCS-Admins wird die ASV-Rolle **„Betreuer ByCS“** empfohlen. Damit lassen sich die Exporte für die ByCS selbst erstellen, ohne jedes Mal die Verwaltung einzubinden.
:::

**Wichtig beim Import (ab Schuljahr 2026/27):**
* Lehr- und Verwaltungskräfte werden **nicht mehr automatisch gelöscht**, wenn sie im Import fehlen.
* Schülerkonten, die im Import fehlen, landen zunächst im **Papierkorb** und bleiben dort **30 Tage**.
* Klassen aus dem Import lassen sich in der ByCS **nicht von Hand ändern**. Erst in der ASV korrigieren, dann neu importieren.

Quelle: [ByCS: FAQ zur Administration](https://www.bycs.de/hilfe-und-tutorials/administration/faq-zur-administration/index.html) (Importwege), [Kontaktbrief des ISB, Juli 2026 (PDF)](https://www.bycs.de/medien/administration/kontaktbrief_bycs_it-service-management_juli_2026.pdf) (Neuerungen ab 2026/27 und ASV 26.2).

### Wenn beim Import etwas schiefgeht

* **Doppelte Konten:** Das von Hand angelegte Konto ist nicht mit dem ASV-Eintrag verknüpft. Das neue, ungenutzte Konto löschen, auch aus dem Papierkorb, bis zum nächsten Tag warten und neu importieren. Dann bietet die ByCS an, beide zu verknüpfen.
* **Lehrkraft in der falschen Klasse:** Zuordnung in der ASV prüfen und neu importieren.
* **Zugangsdaten verteilen:** Neue Passwörter lassen sich für höchstens **100 Personen auf einmal** erzeugen, z. B. als Accountbriefe oder Kärtchen.

Quelle: [ByCS: FAQ zur Administration](https://www.bycs.de/hilfe-und-tutorials/administration/faq-zur-administration/index.html), [Passwörter und Accountbriefe erstellen](https://www.bycs.de/hilfe-und-tutorials/administration/neue-passwoerter-und-accountbriefe-fuer-neue-nutzende-erstellen/index.html)

Kommt jemand nicht ins Konto: [Probleme lösen](../1-lehrkraefte/probleme-loesen.md)

---

## Rollen

* **ByCS-Admin:** muss zertifiziert sein. → [ByCS-Admin werden](./admin-werden.md)
* **Schulleitung / stellvertretende Schulleitung:** brauchen E-Mail-Adresse und Amtsbezeichnung im Konto.
* **Redakteure:** pflegen Inhalte, z. B. auf dem Dashboard.

Quelle: [ByCS: Checkliste zum Schuljahresanfang (PDF)](https://www.bycs.de/medien/administration/checkliste-bycs-admin-schuljahresanfang.pdf) (Punkt „Rollen anpassen“). Die Erläuterungen sind verkürzt.

---

## Checkliste Schuljahresanfang

Kurzfassung der offiziellen [Checkliste der ByCS zum Schuljahresanfang (PDF)](https://www.bycs.de/medien/administration/checkliste-bycs-admin-schuljahresanfang.pdf). Die Originalliste stammt von 2023, Begriffe in der Administration können sich seitdem geändert haben.

- [ ] Neue Lehrkräfte zum **Dienststellenwechsel** auffordern und die Anträge bearbeiten
- [ ] In der ASV Klassenzuteilung abschließen (Wiederholer und Nachprüfungen beachten), Export erstellen
- [ ] Export importieren, **Importkonflikte** lösen, Zugangsdaten erzeugen und verteilen
- [ ] Gruppen anlegen, aktualisieren, veraltete löschen
- [ ] Nicht mehr benötigte Konten löschen, Papierkorb prüfen
- [ ] Dienststellendaten und Daten des Datenschutzbeauftragten prüfen
- [ ] Rollen anpassen (Schulleitung, Stellvertretung, Redakteure, neue ByCS-Admins)
- [ ] Genutzte Teilanwendungen in der Anwendungsverwaltung freischalten
- [ ] **Messenger:** Rechte, Ruhezeiten, Schuleinstellungen prüfen
- [ ] **Drive:** Personen und Gruppen prüfen, Speicherplatz (Quota) von Gruppen und Fachschaften prüfen
- [ ] **Lernplattform:** Kursbereiche aufräumen und ergänzen
- [ ] **Dienst-E-Mail:** neue Lehrkräfte aktivieren, ehemalige deaktivieren

---

**Alle Quellen:**
* [ByCS: FAQ zur Administration](https://www.bycs.de/hilfe-und-tutorials/administration/faq-zur-administration/index.html)
* [ByCS: Passwörter und Accountbriefe erstellen](https://www.bycs.de/hilfe-und-tutorials/administration/neue-passwoerter-und-accountbriefe-fuer-neue-nutzende-erstellen/index.html)
* [ByCS: Checkliste ByCS-Admin zum Schuljahresanfang, Stand 09/2023 (PDF)](https://www.bycs.de/medien/administration/checkliste-bycs-admin-schuljahresanfang.pdf)
* [ISB: Kontaktbrief ByCS IT-Service-Management, Juli 2026 (PDF)](https://www.bycs.de/medien/administration/kontaktbrief_bycs_it-service-management_juli_2026.pdf)
