---
title: "Schulnetzwerk und Serverraum"
sidebar_position: 3
sidebar_label: "Netzwerk und Serverraum"
description: "Schulnetz in Bayern: Trennung von Verwaltungs- und Unterrichtsnetz, VLANs, Nutzungsdauer der Komponenten."
---

# Netzwerk und Serverraum

Das Netzwerk ist Sache des **Sachaufwandsträgers**. Die Systembetreuung sollte aber wissen, wie es aufgebaut sein soll, um Fehler einordnen und sinnvoll melden zu können.

---

## Pflicht: Netze trennen

* **Verwaltungsnetz** und **Unterrichtsnetz** müssen getrennt sein, logisch oder physisch. Das ist in der Bekanntmachung zur IT-Nutzung vorgeschrieben (Nr. 2.6).
* Das Votum nennt als Weg z. B. **VLANs mit Firewall-Regeln** oder getrennte Internetanschlüsse (Kap. 1.3, S. 8).
* Das Unterrichtsnetz kann bei Bedarf weiter unterteilt werden, z. B. in ein eigenes **Lehrernetz**. Das Votum betont aber, dass die Aufteilung den Unterricht nicht erschweren darf. In der Praxis ist **ein gemeinsames Unterrichtsnetz** meist die bessere Wahl, Begründung siehe [WLAN](./wlan.md#ein-netz-für-den-unterricht-statt-vieler-vlans).
* Strengere Option: im Verwaltungsnetz ganz **auf WLAN verzichten**.

## Nutzungsdauer (laut Votum)

* Aktive Komponenten (Switches, Access Points): etwa **10 Jahre**
* Passive Verkabelung: etwa **20 Jahre**. Bei Neubau Reserven einplanen.

## Serverraum

* Zugang so weit wie möglich **beschränken**, auch physisch (KM: Berechtigungsmanagement).
* Die Systembetreuung braucht einen Schlüssel und einen Überblick, wo was steht. Netzwerkplan in die [IT-Dokumentation](../04-organisation/dokumentation.md).

---

**Quellen:**
* [VOTUM 2026 (PDF)](https://klickpunktschule.bycs.de/cdn/assets/dsc/posts/c689622e-9b9e-48f4-8704-c5b6c770cfd2/votum-2026.pdf), Kap. 1.3 (S. 8), 2.5 (S. 20) und 7
