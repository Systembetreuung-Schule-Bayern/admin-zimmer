---
title: "WLAN an Schulen: Access Points und Netz"
sidebar_position: 4
sidebar_label: "WLAN"
description: "WLAN an Schulen in Bayern: Access-Point-Position, Passwort, Whitelist oder RADIUS, geeignete Modelle und warum ein einziges Schulnetz meist am besten ist."
geprueft: 2026-12-20
---

# WLAN

Das WLAN ist heute die wichtigste Infrastruktur im Schulhaus: Tablets, Tafeln, Lehrergeräte und Drucker hängen daran. Zuständig für Planung und Beschaffung ist der **Sachaufwandsträger**. Die Systembetreuung sollte die Grundregeln aber kennen, um bei Neubau, Sanierung oder Neuanschaffung mitreden und Fehler richtig einordnen zu können.

---

## Was das Votum empfiehlt

* **Flächendeckendes WLAN**, in der Regel mit **mindestens einem kabelgebundenen Access Point pro Unterrichtsraum** (Kap. 4.1 a, S. 35 und Kap. 7.4).
* Für das Unterrichtsnetz, das nur den Internetzugang öffnet, reicht **WPA2/WPA3 mit einem gemeinsamen Schlüssel (Pre-Shared Key)**. Der Schlüssel darf schulintern bekannt gegeben werden und sollte **regelmäßig geändert** werden, z. B. zum Schuljahreswechsel (Kap. 1.3 f, S. 10).
* Access Points halten etwa **zehn Jahre**. Ein früherer Austausch ist sinnvoll, wenn auf einen neueren Standard (**Wi-Fi 6/6E oder Wi-Fi 7**) umgestellt wird (Kap. 2.5, S. 20).

---

## Wohin mit dem Access Point?

Steht zur Debatte, wo ein neuer Access Point hinkommt (z. B. bei Neubau, Sanierung oder neuen Geräten), gilt als Faustregel des Autors (keine amtliche Vorgabe):

**Am besten in die Mitte des Raumes an die Decke.**

* Die üblichen Access Points für Schulen sind für die **Deckenmontage** gebaut. Sie strahlen nach unten und zur Seite ab, wie eine Lampe.
* In der Raummitte ist der Abstand zu allen Plätzen etwa gleich groß. Kein Gerät in der hinteren Ecke hat schlechten Empfang.
* Von der Decke aus gibt es kaum Hindernisse. Schränke, Schüler und Taschen stehen nicht zwischen Gerät und Access Point.

**Weniger gut:**

* **Im Flur** für mehrere Räume: Das reicht für 30 Tablets pro Raum nicht aus. Wände dämpfen das Signal stark.
* **In der Ecke, hinter der Tafel oder im Schrank:** Dann ist der Empfang ungleichmäßig, Metall (Tafel, Schrank) schirmt ab.
* **Über einer Metall-Rasterdecke** versteckt: Die Decke wirkt wie ein Schirm. Der Access Point gehört darunter.

Jeder Access Point braucht ein **eigenes Netzwerkkabel**. Über dieses Kabel bekommt er auch den Strom (PoE, „Power over Ethernet“), eine Steckdose an der Decke ist nicht nötig. Der Switch muss dafür PoE liefern können.

:::tip
Für große Räume (Aula, Turnhalle, Mensa) und den Pausenhof reicht ein Gerät meist nicht. Hier hilft eine Ausleuchtungsplanung durch den Dienstleister.
:::

---

## Wie Geräte ins WLAN kommen: drei Verfahren

Die Übersicht ist eine Einordnung des Autors. Vom Votum stammt nur die Aussage zum Passwort-Verfahren, von Apple die zur privaten WLAN-Adresse.

In der Praxis gibt es drei Wege, den Zugang zum WLAN zu regeln. Wichtig: Nur das Passwort-Verfahren und RADIUS **verschlüsseln** die Verbindung. Eine Whitelist regelt nur, **wer** ins Netz darf. Sie wird deshalb immer mit einem Passwort kombiniert.

| | **Passwort** (WPA2/WPA3-Personal, Pre-Shared Key) | **Whitelist** (Liste erlaubter Geräte, MAC-Filter) | **RADIUS** (WPA2/WPA3-Enterprise, 802.1X) |
| :--- | :--- | :--- | :--- |
| **So funktioniert es** | Ein gemeinsames Passwort für alle Geräte | Nur Geräte, deren Hardware-Adresse (MAC-Adresse) eingetragen ist, kommen ins Netz | Jede Person oder jedes Gerät meldet sich mit eigenen Zugangsdaten oder einem Zertifikat an. Ein Anmeldeserver (RADIUS-Server) prüft das |
| **Vorteile** | Sehr einfach einzurichten. Funktioniert mit jedem Gerät. Über das MDM auf alle iPads verteilbar | Fremde Geräte bleiben draußen, auch wenn das Passwort bekannt ist. Gute Übersicht, welche Geräte im Netz sind | Sicherstes Verfahren. Kein gemeinsames Passwort, das weitergegeben werden kann. Einzelne Personen oder Geräte lassen sich gezielt sperren |
| **Nachteile** | Wird das Passwort bekannt, kommt jeder ins Netz. Beim Wechsel müssen alle Geräte das neue Passwort bekommen | Jedes neue Gerät muss eingetragen werden. MAC-Adressen lassen sich fälschen. iPads nutzen ab Werk eine **private WLAN-Adresse**, die im MDM für das Schul-WLAN abgeschaltet werden muss | Aufwendig: Anmeldeserver, Benutzerverwaltung und oft Zertifikate nötig. Fehler sind für Einsteiger schwer zu finden. Meist nur mit Dienstleister umsetzbar |
| **Geeignet für** | Unterrichtsnetz, Gäste-WLAN | Zusätzlich zum Passwort, wenn nur schuleigene Geräte ins Netz sollen | Große Schulen mit Dienstleister und vorhandener Benutzerverwaltung |

**Für die meisten Schulen reicht das Passwort-Verfahren**, so sieht es auch das Votum für das Unterrichtsnetz vor (Kap. 1.3 f, S. 10). Mit einer Whitelist lässt es sich bei Bedarf ergänzen.

### Das WLAN-Passwort richtig handhaben

Empfehlungen des Autors. Das Votum sagt dazu nur, dass der Schlüssel regelmäßig geändert werden soll, z. B. zum Schuljahreswechsel.

* **Mindestens einmal im Jahr ändern**, am besten zum Schuljahreswechsel. Außerdem sofort, wenn das Passwort nachweislich die Runde gemacht hat.
* **Lang und zufällig** wählen (mindestens 12 bis 16 Zeichen). Es wird ohnehin selten eingetippt.
* Auf schuleigene iPads das Passwort **über das MDM verteilen**, nicht von Hand eintippen. Vor dem Wechsel das neue WLAN-Profil per MDM ausrollen, sonst verlieren die Geräte die Verbindung und damit auch den Kontakt zum MDM.
* Häufigster Fehler: Das Passwort für Lehrkräfte kursiert irgendwann bei den Schülern. Dann hilft nur ein neues Passwort.
* Das Passwort in der [Zugangsliste](../10-vorlagen/zugangsliste.md) festhalten und bei einer Übergabe mitgeben.

---

## Ein Netz für den Unterricht statt vieler VLANs

### Pflicht bleibt: Verwaltung getrennt

Das **Verwaltungsnetz** (Sekretariat, Schulleitung, ASV) muss vom Unterrichtsnetz **getrennt** sein. Das ist vorgeschrieben (KMBek IT-Nutzung Nr. 2.6), Einzelheiten stehen auf der Seite [Netzwerk und Serverraum](./netzwerk.md). Am sichersten ist es, das Verwaltungsnetz gar nicht über WLAN anzubieten (Votum, Kap. 1.3 c, S. 9).

### Im Schulnetz: am besten ein einziges Netz

:::note Empfehlung des Autors
Das Votum lässt beides zu. Die Empfehlung für ein einziges Unterrichtsnetz und die Begründung stammen aus der Praxis des Autors.
:::

Für alles, was im Unterricht genutzt wird (Schüler-iPads, Lehrergeräte, Tafeln, Dokumentenkameras, Drucker), ist **ein gemeinsames Netz** in den allermeisten Fällen die beste Lösung. Fünf getrennte VLANs für Schüler, Lehrkräfte, Tafeln, Drucker und Gäste bringen an einer Schule meist keinen echten Gewinn, aber viele Probleme:

* **Geräte finden sich nicht mehr.** iPads finden Tafeln, Apple TV oder Drucker automatisch über eine Suchfunktion (Bonjour/mDNS, z. B. für AirPlay). Diese Suche funktioniert **nur innerhalb eines Netzes** (RFC 6762, siehe Quellen). Stehen iPad und Tafel in verschiedenen VLANs, ist die Tafel für das iPad unsichtbar. Abhilfe schaffen nur Zusatzfunktionen am Router oder Controller („mDNS-Weiterleitung“), die eingerichtet und gepflegt werden müssen.
* **Es wird langsamer.** Die VLANs selbst bremsen nicht. Aber jeder Datenverkehr **zwischen** zwei VLANs muss über den Router bzw. die Firewall laufen und dort geprüft werden. Spiegelt ein iPad sein Bild auf die Tafel, geht der ganze Videostrom durch dieses eine Gerät. Ist es zu schwach (an Schulen häufig), ruckelt das Bild oder bricht ab. Im selben Netz gehen die Daten dagegen direkt über den Switch.
* **Mehr Fehlerquellen.** Jedes VLAN braucht eigene Adressbereiche und Firewall-Regeln. Bei Störungen ist kaum noch nachvollziehbar, warum ein Gerät ein anderes nicht erreicht.

Ein einziges Netz ist dagegen **einfach zu verwalten**, und **alle Geräte erreichen sich gegenseitig**, insbesondere iPads und Tafeln. Auch das Votum betont: Eine Aufteilung des Unterrichtsnetzes soll „der unterrichtlichen Zusammenarbeit zwischen Lehrkräften und Lernenden nicht entgegenstehen und die Nutzung der schulischen IT nicht unnötig erschweren“ (Kap. 1.3 b, S. 9).

**Darauf achten:**

* Der **Adressbereich** muss groß genug sein. Bei mehreren hundert Geräten reicht das übliche Heimnetz-Format mit 254 Adressen nicht. Der Dienstleister wählt einen größeren Bereich (z. B. ein /22-Netz mit gut 1.000 Adressen).
* Ein eigenes, abgeschottetes **Gäste-WLAN** (nur Internet, Geräte untereinander nicht erreichbar) ist die sinnvolle Ausnahme, wenn Gäste oder private Geräte ins Netz sollen.

---

## Empfehlung des Autors: Ubiquiti UniFi

Access Points der Reihe **UniFi** von Ubiquiti sind nach Erfahrung des Autors an Schulen weit verbreitet. Der Hauptgrund ist die **gute Verwaltung**: Alle Access Points werden zentral in einer Oberfläche (UniFi Network) eingerichtet und überwacht, entweder auf einem kleinen UniFi-Gateway vor Ort oder auf einem Server. Ein Passwortwechsel gilt dann mit einem Klick für das ganze Haus.

| Modell | Standard | Einsatz |
| :--- | :--- | :--- |
| **U7 Pro** | Wi-Fi 7 | Standardgerät für das Klassenzimmer, ein Gerät pro Raum |
| **U7 Pro Max** | Wi-Fi 7 | Große Räume mit vielen Geräten: Aula, Mensa, Mehrzweckraum |
| **U7 Lite** | Wi-Fi 7 | Günstige Lösung für kleine Räume, Büros, Flure |
| **U6+** | Wi-Fi 6 | Günstiges Gerät, wenn Wi-Fi 7 nicht nötig ist |

Quelle für Modelle und Standards: [Ubiquiti: Herstellerübersicht](https://www.ui.com/us/wifi/flagship). Die Spalte „Einsatz“ ist eine Einschätzung des Autors.

* Für neue Anschaffungen ist **Wi-Fi 7** sinnvoll, da die Geräte rund zehn Jahre im Einsatz bleiben.
* Die Modelle U7 Pro, U7 Pro Max und U7 Lite haben einen **2,5-Gigabit-Anschluss**. Damit der schnell genug angebunden ist, sollte auch der Switch 2,5 Gigabit und PoE+ liefern.
* Das Modellangebot ändert sich. Vor dem Kauf die aktuelle Übersicht beim Hersteller prüfen.

:::note
Bei Ausschreibungen darf der Sachaufwandsträger in der Regel keine bestimmte Marke vorschreiben, sondern nur Anforderungen. Die Empfehlung hilft im Gespräch mit Sachaufwandsträger und Dienstleister. Wichtig ist vor allem, dass **alle** Access Points im Haus vom selben System verwaltet werden.
:::

---

## Vor der DSDZ prüfen

*Tipp des Autors:* Vor der [Digitalen Schule der Zukunft](../05-dsdz/grundlagen.md) unbedingt testen: Reicht das WLAN, wenn **30 Geräte in einem Raum gleichzeitig** online sind, z. B. bei einem Video oder einem Online-Test? Am besten mit einer ganzen Klasse ausprobieren, bevor die Geräte ausgegeben werden.

---

**Alle Quellen:**
* [VOTUM 2026 (PDF)](https://klickpunktschule.bycs.de/cdn/assets/dsc/posts/c689622e-9b9e-48f4-8704-c5b6c770cfd2/votum-2026.pdf), Kap. 1.3 b, c und f (S. 9–10), 2.5 (S. 20), 4.1 a (S. 35) und 7.4
* [Ubiquiti: UniFi Access Points (Herstellerübersicht)](https://www.ui.com/us/wifi/flagship)
* [Apple: Private WLAN-Adressen und Unternehmensnetzwerke](https://support.apple.com/de-de/102076)
* [Apple Education: Private Wi-Fi Addresses on your School Network (englisch)](https://education.apple.com/story/250014610)
* [RFC 6762: Multicast DNS (englisch)](https://www.rfc-editor.org/rfc/rfc6762), Grundlage der Gerätesuche, auf das lokale Netz beschränkt
