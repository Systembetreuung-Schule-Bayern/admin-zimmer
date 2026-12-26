---
title: "Schulnetzwerk und Serverraum"
sidebar_position: 3
sidebar_label: "Netzwerk und Serverraum"
description: "Schulnetz in Bayern: Trennung von Verwaltungs- und Unterrichtsnetz, Webfilter und Jugendschutz, Nutzungsdauer der Komponenten, Serverraum."
geprueft: 2026-12-13
---

# Netzwerk und Serverraum

Das Netzwerk ist Sache des **Sachaufwandsträgers**. Die Systembetreuung sollte aber wissen, wie es aufgebaut sein soll, um Fehler einordnen und sinnvoll melden zu können.

---

## Pflicht: Netze trennen

* **Verwaltungsnetz** und **Unterrichtsnetz** müssen getrennt sein, logisch oder physisch. Das ist in der Bekanntmachung zur IT-Nutzung vorgeschrieben (Nr. 2.6).
* Das Votum nennt als Weg z. B. **VLANs mit Firewall-Regeln** oder getrennte Internetanschlüsse (Kap. 1.3, S. 8).
* Das Unterrichtsnetz kann bei Bedarf weiter unterteilt werden, z. B. in ein eigenes **Lehrernetz**. Das Votum betont aber, dass die Aufteilung den Unterricht nicht erschweren darf. In der Praxis ist **ein gemeinsames Unterrichtsnetz** meist die bessere Wahl, Begründung siehe [WLAN](./wlan.md#ein-netz-für-den-unterricht-statt-vieler-vlans).
* Strengere Option: im Verwaltungsnetz ganz **auf WLAN verzichten**.

## Webfilter und Jugendschutz {#webfilter}

Ein Webfilter sperrt Internetseiten, die für Kinder und Jugendliche ungeeignet sind.

* **Pflicht oder nicht?** Ein bestimmter Filter ist nicht vorgeschrieben. Laut Bekanntmachung zur IT-Nutzung **soll** der Zugriff auf jugendgefährdende Seiten aber verhindert werden, „z. B. über eine DNS-Filterung“ (Nr. 2.6.4). Auch das Votum **empfiehlt** eine technische Lösung (Kap. 7.7).
* **Die Aufsicht bleibt.** Kein Filter erkennt alles. Er unterstützt die Lehrkraft, ersetzt sie aber nicht (Bekanntmachung Nr. 2.2 und 2.3, Votum Kap. 7.7).
* **Wer richtet ihn ein?** Das ist nirgends ausdrücklich geregelt. *Einschätzung des Autors:* Der Filter gehört zum Internetzugang und damit zum Sachaufwandsträger bzw. zur IT-Firma. Die Systembetreuung meldet, wenn etwas fälschlich gesperrt ist oder durchrutscht.

| | DNS-Filter am Router | Proxy-Server |
| :--- | :--- | :--- |
| **So funktioniert es** | Der Router fragt bei jeder Adresse einen Dienst mit Sperrliste. Gesperrte Seiten werden gar nicht erst gefunden. | Der gesamte Datenverkehr läuft über einen Rechner, der ihn prüft. |
| **Vorteile** | Einfach, wirkt für alle Geräte im Netz, auch für private Tablets, ohne dass dort etwas eingestellt werden muss | Sehr genaue Regeln möglich, z. B. je Benutzer oder Uhrzeit |
| **Nachteile** | Sperrt nur ganze Adressen, erkennt keine Inhalte. Die Funktion muss am Router meist eigens lizenziert werden. | Macht mit Tablets und vielen Apps häufig Probleme. Laut Bekanntmachung „grundsätzlich nicht notwendig“ |

Quelle der Tabelle: Votum 2026, Kap. 7.7 f (S. 68–69) und Kap. 8.11 (Lizenz am Router), Bekanntmachung Nr. 2.6.4 (Proxy), [ALP: Webfilter in der Schule (PDF)](https://schulnetz.alp.dillingen.de/materialien/Webfilter_kurz.pdf).

Laut Kultusministerium ist der **DNS-Filter am Router** am weitesten verbreitet ([KM: Schulnetz](https://www.km.bayern.de/gestalten/digitalisierung/datensicherheit/schulnetz)). Er lässt sich unter Umständen umgehen. Das kann über die Firewall erschwert werden (Votum Kap. 7.7 f).

:::note Protokolle
Eine umfassende Aufzeichnung, wer welche Seite aufruft, ist laut Bekanntmachung grundsätzlich nicht notwendig (Nr. 2.6.4). Wird doch protokolliert, muss das datenschutzrechtlich geprüft sein. *Aus Sicht des Autors* ist das ein Fall für Schulleitung und Datenschutzbeauftragten.
:::

## Nutzungsdauer (laut Votum)

* Aktive Komponenten (Switches, Access Points): etwa **10 Jahre**
* Passive Verkabelung: etwa **20 Jahre**. Bei Neubau Reserven einplanen.

## Serverraum

* Zugang so weit wie möglich **beschränken**, auch physisch (KM: Berechtigungsmanagement).
* Die Systembetreuung braucht einen Schlüssel und einen Überblick, wo was steht. Netzwerkplan in die [IT-Dokumentation](../04-organisation/dokumentation.md).

---

**Quellen:**
* [VOTUM 2026 (PDF)](https://klickpunktschule.bycs.de/cdn/assets/dsc/posts/c689622e-9b9e-48f4-8704-c5b6c770cfd2/votum-2026.pdf), Kap. 1.3 (S. 8), 2.5 (S. 20), 7 und 7.7 (Webfilter, S. 67–69)
* [KMBek „Hinweise zur Nutzung der IT-Infrastruktur und des Internetzugangs an Schulen“](https://www.gesetze-bayern.de/Content/Document/BayVV_2010_K_13179/true), Nr. 2.2, 2.6.4
* [ALP Schulnetz: Webfilter in der Schule, Kurzfassung (PDF)](https://schulnetz.alp.dillingen.de/materialien/Webfilter_kurz.pdf)
