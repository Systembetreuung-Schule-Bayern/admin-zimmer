---
sidebar_position: 3
sidebar_label: "Netzwerk und Serverraum"
description: "Schulnetz in Bayern: Trennung von Verwaltungs- und Unterrichtsnetz, VLANs, Nutzungsdauer der Komponenten."
---

# Netzwerk und Serverraum

Das Netzwerk ist Sache des **Sachaufwandsträgers**. Du solltest aber wissen, wie es aufgebaut sein soll, damit du Fehler einordnen und sinnvoll melden kannst.

---

## Pflicht: Netze trennen

* **Verwaltungsnetz** und **Unterrichtsnetz** müssen getrennt sein, logisch oder physisch. Das ist in der Bekanntmachung zur IT-Nutzung vorgeschrieben (Nr. 2.6).
* Das Votum nennt als Weg z. B. **VLANs mit Firewall-Regeln** oder getrennte Internetanschlüsse (S. 7–8).
* Das Unterrichtsnetz kann bei Bedarf weiter unterteilt werden, z. B. in ein eigenes **Lehrernetz**.
* Strengere Option: im Verwaltungsnetz ganz **auf WLAN verzichten**.

## Nutzungsdauer (laut Votum)

* Aktive Komponenten (Switches, Access Points): etwa **10 Jahre**
* Passive Verkabelung: etwa **20 Jahre**. Bei Neubau Reserven einplanen.

## Serverraum

* Zugang so weit wie möglich **beschränken**, auch physisch (KM: Berechtigungsmanagement).
* Du brauchst einen Schlüssel und solltest wissen, wo was steht. Netzwerkplan in die [IT-Dokumentation](../04-organisation/dokumentation.md).

---

**Quellen:**
* [VOTUM 2025 (PDF)](https://mebis.bycs.de/assets/dsc/posts/c689622e-9b9e-48f4-8704-c5b6c770cfd2/votum-2025-pdf.pdf), Kapitel 1 und 7
* [KMBek Hinweise zur Nutzung der IT-Infrastruktur, Nr. 2.6](https://www.gesetze-bayern.de/Content/Document/BayVV_2010_K_13179/true)
