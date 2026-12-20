---
title: "Schulserver, Schulplattform und MDM an Schulen in Bayern"
sidebar_position: 5
sidebar_label: "Schulserver und MDM"
description: "Was ist ein Schulserver? Unterschied zwischen ASV-Server im Verwaltungsnetz und Schulplattformen wie IServ, wann sich ein Server lohnt und was beim Betrieb und beim MDM wichtig ist."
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
| **Eigener Server nötig?** | Nicht immer. An kleinen Schulen reicht ein Verwaltungs-PC (siehe unten). | Nein. Freiwillig, Entscheidung von Schule und Sachaufwandsträger. |
| **Daten** | Besonders schutzbedürftige personenbezogene Daten | Unterrichtsdaten, Konten, Dateien von Lehrkräften und Schülern |

---

## 1. Der Server in der Verwaltung (ASV)

### Was ist das?

Die **ASV** (Amtliche Schulverwaltung) ist das Verwaltungsprogramm der bayerischen Schulen. Laut Votum ist sie ein **Client-Server-System mit einer Datenbank je Schule** bzw. Schulzentrum (Votum 2026, Kap. 4.5, S. 39). Das heißt:

* Auf einem Rechner läuft die **Serverkomponente** mit der Datenbank (in der ASV-Dokumentation „DSS“ genannt).
* Auf den Verwaltungs-PCs (Sekretariat, Schulleitung) ist der **ASV-Client** installiert, der sich mit diesem Server verbindet.

### Braucht jede Schule dafür einen eigenen Server?

**Nein.** Das Votum sagt ausdrücklich: In **kleinen Schulen** kann es ausreichen, die ASV nur auf **einem Verwaltungsrechner** zu installieren. Ein eigener zentraler Server ist dann nicht nötig. Erst wenn **mehrere Verwaltungs-PCs** mit der ASV arbeiten, ist es sinnvoll, die Serverkomponente auf einem Server zu installieren (Votum 2026, Kap. 4.5, S. 39).

Die ASV kann auch an einen **externen Dienstleister** ausgelagert werden, z. B. ein Rechenzentrum des Sachaufwandsträgers. Dann ist ein **Auftragsverarbeitungsvertrag** (AVV) nach Art. 28 DSGVO nötig (Votum 2026, Kap. 1.3 c, S. 9).

### Das Verwaltungsnetz ist tabu für alles andere

* **Verwaltungsnetz und Unterrichtsnetz müssen getrennt sein**, logisch (z. B. VLANs mit Firewall) oder physisch (KMBek IT-Nutzung, Nr. 2.6; Votum 2026, Kap. 1.3 b, S. 8).
* Das Verwaltungsnetz dient laut Votum **ausschließlich Verwaltungsaufgaben**. Es ist ein besonders geschütztes Netz mit persönlicher Anmeldung an jedem Verwaltungs-PC (Votum 2026, Kap. 1.3 c, S. 9).
* Das KM betont: Zwischen den beiden Netzen soll Kommunikation **unmöglich oder auf wenige Ausnahmen beschränkt** sein (KM-Seite „Schulnetz“).
* Für Lehrkräfte im Lehrerzimmer sollen deshalb **eigene Geräte** bereitstehen, nicht die Verwaltungs-PCs (Votum 2026, Kap. 4.3 a, S. 38).

Daraus folgt für die Praxis:

* Eine **Schulplattform gehört nicht ins Verwaltungsnetz**, und Verwaltungsdaten gehören nicht auf die Schulplattform.
* Der ASV-Rechner ist **kein** „Schulserver für alles“. Dort werden keine Unterrichtsdateien abgelegt und keine Schülergeräte angebunden.

### Wer kümmert sich darum?

Das ist von Schule zu Schule verschieden: An manchen Schulen betreut der **Sachaufwandsträger** oder ein **externer Dienstleister** das Verwaltungsnetz, an anderen übernimmt es die Systembetreuung. Das sollte gleich zu Beginn geklärt und in der [IT-Dokumentation](../04-organisation/dokumentation.md) festgehalten werden. Bei Fragen zur Installation und zu Updates der ASV ist der zuständige **ASV-Multiplikator** die richtige Anlaufstelle (ASV-Installationsleitfaden).

---

## 2. Schulplattformen im Unterrichtsnetz (z. B. IServ)

### Was ist das?

Eine Schulplattform (auch „pädagogische Netzwerklösung“ oder „pädagogischer Server“) bündelt viele Aufgaben in **einem System**. Ein bekanntes Beispiel ist **IServ**, daneben gibt es weitere Anbieter. Die Nennung ist keine Empfehlung.

Typische Funktionen, am Beispiel der IServ-Broschüren:

* **Benutzerverwaltung** und **eine Anmeldung für alles** (Single Sign-on)
* **Dateiablage**, auch direkt als Laufwerk an den Schulrechnern
* **Drucken** mit Druckverwaltung
* **Webfilter** (Internetfilter) und WLAN-Anmeldung
* **Geräteverwaltung**, **Softwareverteilung** und **MDM** für Tablets
* Kommunikation und Organisation, z. B. E-Mail, Messenger, Videokonferenz, Kalender, Aufgaben, Stunden- und Vertretungsplan

Der Betrieb ist **im Schulhaus** (eigener Server) oder **im Rechenzentrum** möglich, beim Anbieter oder beim Sachaufwandsträger (IServ: „Lösungen für Schulträger“).

### Was das Votum zu solchen Gesamtlösungen sagt

* Integrierte Systemlösungen sind oft **komplex**, brauchen **lokale Serverstrukturen** und binden die Schule meist **lange an einen Anbieter**. Ein späterer Wechsel muss möglich bleiben (Votum 2026, Kap. 1.4 d, S. 13).
* Klassische Netze mit Windows-Domäne und persönlichen Konten für alle sind **sicher, aber aufwendig** im Betrieb und brauchen Fachwissen (Votum 2026, Kap. 1.4 a, S. 11).
* Cloud-Dienste wie die **ByCS** können den Aufwand vor Ort senken, weil Benutzer zentral verwaltet werden und **Lizenz- und Serverbeschaffung entfallen** (Votum 2026, Kap. 2.4 a, S. 17).

### Vieles bietet schon die ByCS

Jede bayerische Schule hat bereits die [BayernCloud Schule](../07-bycs/ueberblick.md), kostenlos und mit einer Anmeldung für alle: Lernplattform, Drive mit Office, Messenger, Videokonferenz und Dienst-E-Mail. Eine Schulplattform bringt dafür oft eine **zweite Lösung** mit. Wer beides nutzt, sollte klar festlegen, **welches System wofür** verwendet wird. Sonst entstehen doppelte Konten, doppelte Ablagen und viele Rückfragen.

---

## 3. Braucht unsere Schule eine Schulplattform?

Eine Vorgabe dazu gibt es nicht. Die folgende Einschätzung beruht auf **Praxiserfahrung** und den Grundsätzen des Votums.

### Meist nicht nötig

* **Kleine Schulen** mit wenigen Klassen
* **Reine Grundschulen**
* Schulen, die überwiegend mit **Tablets** arbeiten, die über ein [MDM](#mdm-mobile-device-management) verwaltet werden, und für Dateien und Kommunikation die **ByCS** nutzen

Viele Schulen kommen ohne eigenen Schulserver gut aus. Ein Server, den niemand richtig betreuen kann, schafft mehr Probleme als er löst: Updates, Backups, Ausfälle und Passwortpflege kosten Zeit.

### Kann sinnvoll sein

* **Große Schulen** mit vielen Schülern und Lehrkräften
* Viele **Windows-PCs** (z. B. Computerräume), an denen sich jeder persönlich anmelden soll
* Bedarf an **zentralem Drucken**, **Prüfungsmodus**, **Softwareverteilung** und einem **eigenen Internetfilter**

### Wenn, dann richtig: alles über ein System

Eine Schulplattform lohnt sich vor allem dann, wenn sie **konsequent** genutzt wird:

* **Möglichst alle Geräte einbinden**: PCs, Notebooks, Tablets, Drucker. Halbe Lösungen bedeuten doppelte Pflege.
* **Möglichst viel über das System laufen lassen**: Konten, Anmeldung, Dateien, Drucken, Softwareverteilung. Jedes zusätzliche Programm für dieselbe Aufgabe erhöht den Aufwand.
* **Softwarevielfalt vermeiden.** Auch das Votum empfiehlt **einheitliche Ausstattung** und **homogene Strukturen**, weil sie Aufwand und Kosten senken (Votum 2026, Kap. 1.2 c, S. 7; Kap. 2.2, S. 16; Kap. 5.2, S. 41).

### Vor der Entscheidung klären

* **Wer bezahlt** Server, Lizenzen und Wartung? Das ist Sache des [Sachaufwandsträgers](../03-finanzierung/sachaufwandstraeger.md).
* **Wer betreut** das System im Alltag und bei Ausfällen? Mit welchen Stunden?
* **Lokal oder im Rechenzentrum?** Ein gehostetes System braucht keinen Server im Haus, aber eine gute Internetanbindung.
* **Datenschutz:** AVV mit dem Anbieter, Eintrag ins Verarbeitungsverzeichnis, Datenschutzbeauftragten einbinden (Votum 2026, Kap. 1.5, S. 13–14; siehe [Datenschutz](../02-rolle-recht/datenschutz.md)).
* **Ausstieg:** Wie kommen die Daten bei einem späteren Wechsel wieder heraus?

---

## 4. Wenn ein Server im Schulhaus steht

Das gilt für jeden lokalen Server, ob ASV-Server oder Schulplattform:

* **Nutzungsdauer:** in der Regel entsprechend der Herstellergarantie, meist **fünf Jahre Vor-Ort-Garantie** (Votum 2026, Kap. 2.5 a, S. 19).
* **Gebrauchte Server** sind möglich, sollten aber eine Vor-Ort-Garantie mit Reaktionszeit von **einem Arbeitstag** haben. Gebrauchte Festplatten vor dem Einsatz ersetzen (Votum 2026, Kap. 2.5 b, S. 20).
* **Updates:** Für Server ist ein geregeltes **Patchmanagement** nötig, also Updates nach Plan einspielen (Votum 2026, Kap. 3.3 d, S. 27).
* **Virenschutz** auf Servern und Clients (Votum 2026, Kap. 3.3 e, S. 27).
* **Backups** (Votum 2026, Kap. 3.3 f, S. 27–28):
  * automatisch und **regelmäßig testen**, ob sich die Daten auch wiederherstellen lassen
  * mindestens **eine Kopie offline** oder unveränderbar, z. B. eine abgezogene externe Festplatte im Tresor
  * Cloud-Backups können lokale Sicherungen ergänzen oder ersetzen (dann mit AVV)
* **Serverraum** abschließen, Zugang dokumentieren (siehe [Netzwerk und Serverraum](./netzwerk.md)).

---

## MDM (Mobile Device Management)

Ein MDM ist ein Programm, mit dem Tablets und Notebooks **zentral verwaltet** werden: Apps installieren und aktualisieren, Einstellungen und Einschränkungen setzen, verlorene Geräte sperren oder löschen. Es läuft auf einem **lokalen Server oder in der Cloud** (Votum 2026, Kap. 3.3 c, S. 26). Manche Schulplattformen bringen ein MDM mit, es gibt aber auch eigenständige Produkte.

* Alle mobilen Geräte sollten **zentral verwaltet** werden. Das Einrichten per MDM ersetzt das früher übliche Klonen von Geräten (Votum 2026, Kap. 3.3 b, S. 25).
* Neue Geräte möglichst **schon beim Händler registrieren** lassen. Dann tauchen sie beim ersten Einschalten automatisch im MDM auf.
* Schülereigene Geräte nur nach **vorheriger informierter Einwilligung** einbinden (siehe [DSDZ: Geräte und MDM](../05-dsdz/technik-mdm.md)).

:::danger Niemals ohne MDM beschaffen
Tablets und Notebooks ohne Verwaltungssoftware werden im Schulalltag schnell unbrauchbar. MDM-Lizenzen sollten bei jeder Beschaffung mitgeplant werden.
:::

---

**Quellen:**
* [VOTUM 2026 (PDF)](https://klickpunktschule.bycs.de/cdn/assets/dsc/posts/c689622e-9b9e-48f4-8704-c5b6c770cfd2/votum-2026.pdf), Kap. 1.2–1.5 (S. 7–14), 2.4–2.5 (S. 17–20), 3.3 (S. 25–28), 4.3 und 4.5 (S. 38–39), 5.2 (S. 41)
* [KMBek „Hinweise zur Nutzung der IT-Infrastruktur und des Internetzugangs an Schulen“](https://www.gesetze-bayern.de/Content/Document/BayVV_2010_K_13179/true), Nr. 2.6
* [KM: Schulnetz](https://www.km.bayern.de/gestalten/digitalisierung/datensicherheit/schulnetz)
* [ASV: Installationsleitfaden ASV-Server (PDF, Stand 2019)](https://doku.asv.bayern.de/_media/fz/start/installation/installation_asv-server-school.pdf)
* [IServ: Broschüre Schulplattform (PDF)](https://iserv.host/downloads/d17b95b65a2c87bcd0f77e35f88bacc9/IServ-Schulplattform-190x270mm_RZ_SCREEN.pdf) und [Lösungen für Schulträger (PDF)](https://iserv.host/downloads/833450a08f00b82d1982724a9d552143/Loesungen-fuer-Schultraeger-Broschuere-190x270mm_RZ_SCREEN.pdf) (Herstellerangaben)
