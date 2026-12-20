---
title: "DSDZ: WLAN, Laden, Bildübertragung"
sidebar_position: 6
sidebar_label: "WLAN, Laden, Bildübertragung"
description: "DSDZ-Infrastruktur im Klassenzimmer: Internet und WLAN für 1:1-Klassen, Ladekonzepte und drahtlose Bildübertragung mit AirPlay, Miracast und Google Cast."
---

# WLAN, Laden, Bildübertragung

Vier technische Voraussetzungen muss die Schule für die 1:1-Klassen bestätigen. Zuständig für die Ausstattung ist der **Sachaufwandsträger**, die Systembetreuung prüft und berät. Die Empfehlungen unten stammen aus dem technischen Leitfaden der ALP Dillingen.

---

## Internet und WLAN

* **Internet:** Richtwert **1 MBit/s pro Schüler**, möglichst symmetrisch (gleich schnell hoch wie runter).
* **Ein Access Point pro Klassenzimmer**, per Kabel angebunden und über PoE versorgt, aktueller Standard (z. B. Wi-Fi 6E).
* **Zentrale Verwaltung** der Access Points über einen WLAN-Controller.
* **Verschlüsselung** mit WPA2 oder WPA3. Zugangsdaten per QR-Code-Aushang oder automatisch über das MDM verteilen.
* **Netze trennen** (VLANs), z. B. Schülernetz getrennt vom Verwaltungs- und Lehrernetz. Die Schülergeräte müssen aber die **Bildübertragung** im Raum erreichen.

:::tip Vorher testen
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

---

## Bildübertragung

Jedes Betriebssystem nutzt einen eigenen Standard:

| Standard | Betriebssysteme |
| :--- | :--- |
| **AirPlay** | iPadOS, iOS, macOS |
| **Miracast** | Windows 10/11, Android |
| **Google Cast** | ChromeOS, Android, Chrome- und Edge-Browser |

Umgesetzt wird das über das **Display selbst**, ein **Zusatzgerät** am Display (z. B. Apple TV oder spezielle Präsentationssysteme) oder eine **Software** auf dem Klassen-PC (oft zu langsam). Bei einheitlichen Geräten reicht ein Standard. Bei verschiedenen Betriebssystemen müssen alle drei abgedeckt werden.

---

**Quellen:**
* [KMBek „Digitale Schule der Zukunft“](https://www.gesetze-bayern.de/Content/Document/BayVV_2230_1_3_K_14543/true), Nr. 3
* [ALP Schulnetz: Technischer Leitfaden 1:1-Ausstattung (PDF)](https://fibs.alp.dillingen.de/fileadmin/themenseiten/schulnetz/Material_MDM/Implementierungsleitfaden_1zu1_Setting.pdf)
* [ALP Schulnetz: Hinweise zu Auflademöglichkeiten (PDF)](https://fibs.alp.dillingen.de/fileadmin/themenseiten/schulnetz/Material_MDM/Hinweise_Auflademoeglichkeiten_V3.pdf)
* [ALP Schulnetz: Konzepte zur drahtlosen Bildübertragung (PDF)](https://fibs.alp.dillingen.de/fileadmin/themenseiten/schulnetz/Material_MDM/Uebersicht_drahtlose_Bilduebertragung.pdf)
