---
title: "DSDZ: WLAN, Laden, Bildübertragung"
sidebar_position: 6
sidebar_label: "WLAN, Laden, Bildübertragung"
description: "DSDZ-Infrastruktur im Klassenzimmer: Internet und WLAN für 1:1-Klassen, Ladekonzepte und drahtlose Bildübertragung mit AirPlay, Miracast und Google Cast."
geprueft: 2026-12-20
---

# WLAN, Laden, Bildübertragung

Vier technische Voraussetzungen muss die Schule für die 1:1-Klassen bestätigen. Zuständig für die Ausstattung ist der **Sachaufwandsträger**, die Systembetreuung prüft und berät. Die Empfehlungen unten stammen überwiegend aus dem technischen Leitfaden der ALP Dillingen, ergänzt um Praxiserfahrung.

---

## Internet und WLAN

* **Internet:** Richtwert **1 MBit/s pro Schüler**, möglichst symmetrisch (gleich schnell hoch wie runter).
* **Ein Access Point pro Klassenzimmer**, per Kabel angebunden und über PoE versorgt, aktueller Standard (z. B. Wi-Fi 6E).
* **Zentrale Verwaltung** der Access Points über einen WLAN-Controller.
* **Verschlüsselung** mit WPA2 oder WPA3. Zugangsdaten per QR-Code-Aushang oder automatisch über das MDM verteilen.
Quelle: [ALP: Technischer Leitfaden 1:1-Ausstattung (PDF)](https://fibs.alp.dillingen.de/fileadmin/themenseiten/schulnetz/Material_MDM/Implementierungsleitfaden_1zu1_Setting.pdf), Richtwert für das Internet aus der [KMBek „Digitale Schule der Zukunft“](https://www.gesetze-bayern.de/Content/Document/BayVV_2230_1_3_K_14543/true) (Nr. 3).

* **Empfehlung des Autors, ein gemeinsames pädagogisches Netz:** Schülergeräte, Lehrergeräte, Tafeln und Drucker im Unterricht am besten in **einem** Netz, ohne Trennung nach Schülern und Lehrkräften. Nur so finden die iPads die Tafeln und Apple TVs für die Bildübertragung zuverlässig, und die Daten laufen direkt statt über die Firewall. Das **Verwaltungsnetz** bleibt davon unberührt und ist ohnehin getrennt. Ausführlich unter [WLAN](../06-technik/wlan.md).

:::tip Tipp des Autors: vorher testen
30 Geräte in einem Raum sind etwas anderes als 3 Lehrergeräte. Das WLAN sollte geprüft werden, **bevor** die Geräte kommen. Mehr dazu unter [WLAN](../06-technik/wlan.md).
:::

---

## Laden

Die Grundregel: Die Geräte kommen **morgens voll geladen** in die Schule. Der Akku sollte einen ganzen Schultag halten (Kriterium bei der Geräteauswahl).

Ergänzend sind möglich:
* **Ladekoffer oder Ladeschränke**, idealerweise mit Zeitschaltung und intelligenter Ladesteuerung
* **Steckdosenleisten mit USB-C-Schnellladeports** (einfache USB-Hubs liefern zu wenig Leistung)
* **Powerbanks** der Schüler, Reserve-Powerbanks der Schule
* Laden in einem Aufenthaltsraum, z. B. während der Frühaufsicht

Notebooks brauchen oft mehr als 65 Watt, Tablets deutlich weniger.

Quelle: [ALP: Hinweise zu Auflademöglichkeiten (PDF)](https://fibs.alp.dillingen.de/fileadmin/themenseiten/schulnetz/Material_MDM/Hinweise_Auflademoeglichkeiten_V3.pdf)

---

## Bildübertragung

Schritt für Schritt für iPad-Klassen: [Apple Classroom und Apple TV](../06-technik/apple-classroom.md)

Jedes Betriebssystem nutzt einen eigenen Standard:

| Standard | Betriebssysteme |
| :--- | :--- |
| **AirPlay** | iPadOS, iOS, macOS |
| **Miracast** | Windows 10/11, Android |
| **Google Cast** | ChromeOS, Android, Chrome- und Edge-Browser |

Umgesetzt wird das über das **Display selbst**, ein **Zusatzgerät** am Display (z. B. Apple TV oder spezielle Präsentationssysteme) oder eine **Software** auf dem Klassen-PC (oft zu langsam). Bei einheitlichen Geräten reicht ein Standard. Bei verschiedenen Betriebssystemen müssen alle drei abgedeckt werden.

Quelle: [ALP: Konzepte zur drahtlosen Bildübertragung (PDF)](https://fibs.alp.dillingen.de/fileadmin/themenseiten/schulnetz/Material_MDM/Uebersicht_drahtlose_Bilduebertragung.pdf)

:::tip Erfahrung des Autors
* **Vorher testen:** Bevor die Klassen starten, in jedem Raum ausprobieren, wie gut die drahtlose Übertragung klappt, am besten mit mehreren Geräten gleichzeitig.
* **Eindeutig benennen:** Tafeln bzw. Empfänger nach der **Raumnummer** benennen (z. B. „Raum 112“). Sonst landet das Bild schnell im Nachbarraum.
:::

---

**Alle Quellen:**
* [KMBek „Digitale Schule der Zukunft“](https://www.gesetze-bayern.de/Content/Document/BayVV_2230_1_3_K_14543/true), Nr. 3
* [ALP Schulnetz: Technischer Leitfaden 1:1-Ausstattung (PDF)](https://fibs.alp.dillingen.de/fileadmin/themenseiten/schulnetz/Material_MDM/Implementierungsleitfaden_1zu1_Setting.pdf)
* [ALP Schulnetz: Hinweise zu Auflademöglichkeiten (PDF)](https://fibs.alp.dillingen.de/fileadmin/themenseiten/schulnetz/Material_MDM/Hinweise_Auflademoeglichkeiten_V3.pdf)
* [ALP Schulnetz: Konzepte zur drahtlosen Bildübertragung (PDF)](https://fibs.alp.dillingen.de/fileadmin/themenseiten/schulnetz/Material_MDM/Uebersicht_drahtlose_Bilduebertragung.pdf)
* [VOTUM 2026 (PDF)](https://klickpunktschule.bycs.de/cdn/assets/dsc/posts/c689622e-9b9e-48f4-8704-c5b6c770cfd2/votum-2026.pdf), Kap. 1.3 b (Aufteilung des Unterrichtsnetzes)
