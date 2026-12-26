---
title: "Schulserver an Schulen in Bayern"
sidebar_position: 1
sidebar_label: "Überblick"
description: "Was ist ein Schulserver? Der Unterschied zwischen dem ASV-Server im Verwaltungsnetz und Schulplattformen wie IServ im Unterrichtsnetz, einfach erklärt."
geprueft: 2026-12-20
---

# Schulserver und MDM

Das Wort **„Schulserver“** wird für zwei sehr verschiedene Dinge benutzt. Wer neu in der Systembetreuung ist, sollte sie von Anfang an auseinanderhalten:

1. Der **Server in der Verwaltung**, auf dem vor allem die **ASV** läuft (Schülerdaten, Zeugnisse, Statistik).
2. Eine **Schulplattform** im Unterrichtsnetz (z. B. IServ), über die Benutzerkonten, Anmeldung, Dateien, Drucken, Internetfilter und oft auch die Geräte verwaltet werden.

Beide haben nichts miteinander zu tun und gehören in **getrennte Netze**.

---

## Was ist überhaupt ein Server?

Ein Server ist ein Rechner (oder ein Dienst im Internet), der für andere Geräte Aufgaben übernimmt: Daten zentral speichern, Benutzer anmelden, Programme bereitstellen. Die Geräte, die ihn nutzen, heißen **Clients**. Ein Server kann im Schulhaus stehen (**lokal**, auch „On-Premises“) oder in einem **Rechenzentrum** laufen (Cloud, gehostet).

## Die zwei Arten im Vergleich

| | Server in der Verwaltung (ASV) | Schulplattform im Unterricht (z. B. IServ) |
| :--- | :--- | :--- |
| **Wofür?** | Schulverwaltung: Schülerdaten, Zeugnisse, Statistik | Unterricht und Schulalltag: Konten, Anmeldung, Dateien, Drucken, Internetfilter, Geräteverwaltung |
| **Wer nutzt ihn?** | Sekretariat, Schulleitung, Verwaltung | Lehrkräfte und Schüler |
| **Netz** | Verwaltungsnetz | Unterrichtsnetz (pädagogisches Netz) |
| **Eigener Server nötig?** | Nicht immer. An kleinen Schulen reicht ein Verwaltungs-PC ([mehr dazu](./asv-verwaltungsnetz.md)). | Nein. Freiwillig, Entscheidung von Schule und Sachaufwandsträger. |
| **Daten** | Besonders schutzbedürftige personenbezogene Daten | Unterrichtsdaten, Konten, Dateien von Lehrkräften und Schülern |

Die Gegenüberstellung ist eine Einordnung des Autors nach dem Votum 2026 (Kap. 1.3 b/c, 1.4 und 4.5) und der KMBek IT-Nutzung (Nr. 2.6, Netztrennung).

---

## Die Seiten in diesem Bereich

* [Server in der Verwaltung (ASV)](./asv-verwaltungsnetz.md): wie die ASV läuft, wann ein eigener Server nötig ist und warum das Verwaltungsnetz getrennt bleibt.
* [Schulplattformen (z. B. IServ)](./schulplattform.md): was sie können, was das Votum dazu sagt und was die ByCS schon abdeckt.
* [Braucht die Schule eine Schulplattform?](./entscheidung.md): Entscheidungshilfe und Fragen, die vorher geklärt werden sollten.
* [Server im Schulhaus betreiben](./betrieb.md): Garantie, Updates, Virenschutz und Backups.
* [MDM: Geräte zentral verwalten](./mdm.md): Tablets und Notebooks einrichten und verwalten.

---

**Alle Quellen:**
* [VOTUM 2026 (PDF)](https://klickpunktschule.bycs.de/cdn/assets/dsc/posts/c689622e-9b9e-48f4-8704-c5b6c770cfd2/votum-2026.pdf), Kap. 1.3 b/c (S. 8–9), 1.4 (S. 11–13), 4.5 (S. 39)
* [KMBek „Hinweise zur Nutzung der IT-Infrastruktur und des Internetzugangs an Schulen“](https://www.gesetze-bayern.de/Content/Document/BayVV_2010_K_13179/true), Nr. 2.6
