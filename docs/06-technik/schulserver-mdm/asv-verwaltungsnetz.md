---
title: "ASV-Server und Verwaltungsnetz an Schulen"
sidebar_position: 2
sidebar_label: "Server in der Verwaltung (ASV)"
description: "ASV als Client-Server-System: wann ein eigener Server nötig ist, warum das Verwaltungsnetz getrennt bleibt und wer sich darum kümmert."
geprueft: 2026-12-20
---

# Server in der Verwaltung (ASV)

## Was ist das?

Die **ASV** (Amtliche Schulverwaltung) ist das Verwaltungsprogramm der bayerischen Schulen. Laut Votum ist sie ein **Client-Server-System mit einer Datenbank je Schule** bzw. Schulzentrum (Votum 2026, Kap. 4.5, S. 39). Das heißt:

* Auf einem Rechner läuft die **Serverkomponente** mit der Datenbank (in der ASV-Dokumentation „DSS“ genannt).
* Auf den Verwaltungs-PCs (Sekretariat, Schulleitung) ist der **ASV-Client** installiert, der sich mit diesem Server verbindet.

## Braucht jede Schule dafür einen eigenen Server?

**Nein.** Das Votum sagt ausdrücklich: In **kleinen Schulen** kann es ausreichen, die ASV nur auf **einem Verwaltungsrechner** zu installieren. Ein eigener zentraler Server ist dann nicht nötig. Erst wenn **mehrere Verwaltungs-PCs** mit der ASV arbeiten, ist es sinnvoll, die Serverkomponente auf einem Server zu installieren (Votum 2026, Kap. 4.5, S. 39).

Die ASV kann auch an einen **externen Dienstleister** ausgelagert werden, z. B. ein Rechenzentrum des Sachaufwandsträgers. Dann ist ein **Auftragsverarbeitungsvertrag** (AVV) nach Art. 28 DSGVO nötig (Votum 2026, Kap. 1.3 c, S. 9).

## Das Verwaltungsnetz ist tabu für alles andere

* **Verwaltungsnetz und Unterrichtsnetz müssen getrennt sein**, logisch (z. B. VLANs mit Firewall) oder physisch (KMBek IT-Nutzung, Nr. 2.6; Votum 2026, Kap. 1.3 b, S. 8).
* Das Verwaltungsnetz dient laut Votum **ausschließlich Verwaltungsaufgaben**. Es ist ein besonders geschütztes Netz mit persönlicher Anmeldung an jedem Verwaltungs-PC (Votum 2026, Kap. 1.3 c, S. 9).
* Das KM betont: Zwischen den beiden Netzen soll Kommunikation **unmöglich oder auf wenige Ausnahmen beschränkt** sein (KM-Seite „Schulnetz“).
* Für Lehrkräfte im Lehrerzimmer sollen deshalb **eigene Geräte** bereitstehen, nicht die Verwaltungs-PCs (Votum 2026, Kap. 4.3 a, S. 38).

Daraus folgt nach Einschätzung des Autors für die Praxis:

* Eine **Schulplattform gehört nicht ins Verwaltungsnetz**, und Verwaltungsdaten gehören nicht auf die Schulplattform.
* Der ASV-Rechner ist **kein** „Schulserver für alles“. Dort werden keine Unterrichtsdateien abgelegt und keine Schülergeräte angebunden.

## Wer kümmert sich darum?

*Erfahrung des Autors:* Das ist von Schule zu Schule verschieden. An manchen Schulen betreut der **Sachaufwandsträger** oder ein **externer Dienstleister** das Verwaltungsnetz, an anderen übernimmt es die Systembetreuung. Das sollte gleich zu Beginn geklärt und in der [IT-Dokumentation](../../04-organisation/dokumentation.md) festgehalten werden. Bei Fragen zur Installation und zu Updates der ASV ist der zuständige **ASV-Multiplikator** die richtige Anlaufstelle (ASV-Installationsleitfaden).

---

**Alle Quellen:**
* [VOTUM 2026 (PDF)](https://klickpunktschule.bycs.de/cdn/assets/dsc/posts/c689622e-9b9e-48f4-8704-c5b6c770cfd2/votum-2026.pdf), Kap. 1.3 b/c (S. 8–9), 4.3 a (S. 38), 4.5 (S. 39)
* [KMBek „Hinweise zur Nutzung der IT-Infrastruktur und des Internetzugangs an Schulen“](https://www.gesetze-bayern.de/Content/Document/BayVV_2010_K_13179/true), Nr. 2.6
* [KM: Schulnetz](https://www.km.bayern.de/gestalten/digitalisierung/datensicherheit/schulnetz)
* [ASV: Installationsleitfaden ASV-Server (PDF, Stand 2019)](https://doku.asv.bayern.de/_media/fz/start/installation/installation_asv-server-school.pdf)
