---
title: "KI in der ByCS-Lernplattform einrichten"
sidebar_position: 2
sidebar_label: "KI in der ByCS"
description: "KI in der BayernCloud Schule: freischalten, Modelle und Limits einstellen, KI-Kontrollzentrum im Kurs, Regeln nach Jahrgangsstufe und Datenschutz."
geprueft: 2026-12-22
---

# KI in der ByCS-Lernplattform

Die KI-Funktionen sind direkt in die Lernplattform eingebaut (früher mebis). Lehrkräfte und Schüler brauchen **keinen zusätzlichen Zugang**. Für die Schule sind sie kostenlos, und laut Leitfaden des Kultusministeriums sind **keine eigene rechtliche Prüfung und keine Einwilligungen** nötig, weil die Vorgaben für die Lernplattform die KI mit abdecken.

---

## Was kann die KI in der ByCS?

* **Chatbot** im Kurs, auf Wunsch mit fester Rolle („Persona“), z. B. nur Fragen zum Thema Wasserkreislauf
* **Texte, Bilder und Audio** erstellen, Texte übersetzen oder zusammenfassen
* **Bilder auswerten**, z. B. Text aus einem Foto erkennen
* **Fragen für Tests** erzeugen
* **Rückmeldungen** zu Schülerantworten vorschlagen

Quelle: [klickpunkt.schule: Begleitmappe für Lehrkräfte](https://klickpunktschule.bycs.de/beitrag/begleitmappe-zur-ki-integration-in-die-bycs-lernplattform-fuer-lehrkraefte)

---

## Wer macht was?

| Wer? | Aufgabe |
| :--- | :--- |
| **Schulleitung** | gibt die KI für die Schule frei und informiert Kollegium und Eltern |
| **ByCS-Admin** (oft die Systembetreuung) | schaltet die KI ein, wählt Modelle, legt die Zahl der Anfragen fest |
| **Lehrkraft** | schaltet die KI in ihrem Kurs für die Klasse frei, führt ein und beaufsichtigt |

Quelle: [klickpunkt.schule: Begleitmappe für Schulleitungen](https://klickpunktschule.bycs.de/beitrag/begleitmappe-zur-ki-integration-in-die-bycs-lernplattform-fuer-schulleitungen)

---

## Für die Schule einschalten (ByCS-Admin)

<div className="az-schritte">

1. **Freigabe einholen**
   Die Schulleitung entscheidet, ob und ab wann die KI genutzt wird. Die Freigabe am besten kurz schriftlich festhalten.
2. **KI-Tools aktivieren**
   In der Lernplattform auf das Profilbild klicken, dann „Schuleinstellungen“, „KI-Tools verwalten“ und den Schieberegler auf „aktiviert“ stellen. → [Anleitung](https://www.bycs.de/hilfe-und-tutorials/lernplattform/ki-tools-aktivieren/index.html)
3. **Modelle auswählen**
   Über „KI-Tool hinzufügen“ den Eintrag **„ByCS-Standard“** wählen. Diese Modelle sind kostenlos.
4. **Einsatzzwecke zuordnen**
   Festlegen, welches Modell für Chat, Feedback, Bilder usw. zuständig ist. Ohne Zuordnung funktioniert die jeweilige Funktion im Kurs nicht. → [Anleitung](https://www.bycs.de/hilfe-und-tutorials/lernplattform/ki-tools-konfigurieren/index.html)
5. **Anzahl der Anfragen begrenzen**
   Getrennt für Lehrkräfte und Schüler, in Absprache mit der Schulleitung.
6. **Selbst testen**
   In einem eigenen Testkurs ausprobieren, bevor das Kollegium informiert wird.

</div>

Quelle: [klickpunkt.schule: Begleitmappe für ByCS-Admins](https://klickpunktschule.bycs.de/beitrag/begleitmappe-zur-ki-integration-in-die-bycs-lernplattform-fuer-bycs_administratoren) und die verlinkten Anleitungen der ByCS. Schritt 6 und der Rat, die Freigabe schriftlich festzuhalten, sind Tipps des Autors.

:::warning Vorsicht bei eigenen Schlüsseln von externen Anbietern
In den Einstellungen lassen sich auch Modelle externer Anbieter mit einem eigenen Zugriffsschlüssel (API-Key) eintragen. Dann ist die **Schule allein** für den Datenschutz verantwortlich. Für den Alltag reicht „ByCS-Standard“.
:::

---

## Im Kurs freischalten (Lehrkraft)

1. Im Kurs „Einstellungen“ öffnen, „Ausführliche Eingabe“ wählen, Abschnitt „KI-Funktionalitäten“ aufklappen.
2. Haken bei **„KI-Kontrollzentrum hinzufügen“** setzen, auf Wunsch auch bei „KI-Chat zum Kurs hinzufügen“.
3. Im **KI-Kontrollzentrum** (Block am rechten Rand) die KI einschalten, Zeitraum und Funktionen festlegen, speichern.

Quelle: ByCS-Anleitungen [KI im Kurs aktivieren](https://www.bycs.de/hilfe-und-tutorials/lernplattform/ki-funktionalitaeten-fuer-einen-kurs-aktivieren/index.html) und [KI-Kontrollzentrum nutzen](https://www.bycs.de/hilfe-und-tutorials/lernplattform/ki-kontrollzentrum-nutzen/index.html)

Über „Prompts einsehen“ sieht die Lehrkraft, was die Schüler eingegeben haben. *Empfehlung des Autors:* Darauf sollte die Klasse vorher hingewiesen werden.

**Wenn etwas nicht geht:** Eine Funktion lässt sich im Kurs auch dann anklicken, wenn sie an der Schule gar nicht eingerichtet ist. In diesem Fall die Zuordnung der Einsatzzwecke prüfen (Schritt 4 oben).

---

## Was gilt in welcher Jahrgangsstufe?

| Jahrgangsstufe | KI im Kurs | Chatbot auf dem Schreibtisch (außerhalb von Kursen) |
| :--- | :--- | :--- |
| **bis einschließlich 6** | nur unter Aufsicht der Lehrkraft | nein |
| **ab 7** | nach Einführung, Lehrkraft legt Zeitraum und Umfang fest | frühestens ab hier möglich, Freischaltung durch den ByCS-Admin |

* Vor der ersten Nutzung müssen Schüler **geschult** werden und die Nutzungsbedingungen kennen.

Quelle: ByCS, [Nutzungsbedingungen der Lernplattform](https://www.bycs.de/rechtliche-dokumente/lernplattform/nutzungsbedingungen/index.html), Nr. 4.2.4 (Schulung, Jahrgangsstufen), und [Handlungsleitfaden des KM](https://www.km.bayern.de/gestalten/digitalisierung/kuenstliche-intelligenz), Kap. 3.2 (Information über die Nutzungsbedingungen)

:::note Unterschiedliche Angaben zum Schreibtisch-Chatbot
Die Nutzungsbedingungen (Stand Dezember 2026) nennen Jahrgangsstufe **7**, die ältere Begleitmappe für Schulleitungen (Stand Mai 2026) noch Jahrgangsstufe **8**. Hier ist die neuere Angabe übernommen.
:::

### Hausaufgaben und Lernen zu Hause {#hausaufgaben}

* **KI bei Hausaufgaben oder beim eigenständigen Lernen:** Die Eltern müssen vorher **informiert** werden. Die Lehrkraft sorgt für einen sicheren Rahmen, z. B. mit begrenzter Zeit, einer festen Rolle für den Chatbot oder Einsicht in die Chatverläufe.
* **Uneingeschränkte Nutzung ohne konkreten Auftrag der Schule:** Die Eltern müssen vorher **zustimmen**. Die Nutzung ist freiwillig und nur für schulische Zwecke erlaubt.

Das gilt für alle KI-Dienste, nicht nur für die KI in der ByCS.

Quelle: [Handlungsleitfaden des KM](https://www.km.bayern.de/gestalten/digitalisierung/kuenstliche-intelligenz), Kap. 3.3 (S. 11)

---

## Datenschutz in der ByCS-KI

* **Grundsatz:** möglichst keine personenbezogenen Daten eingeben. Vertrauliche Inhalte sind verboten.
* **Ausnahme:** nur, wenn es für den schulischen Zweck erforderlich ist **und** die Schulleitung es freigegeben hat. Schüler brauchen zusätzlich die ausdrückliche Freigabe der Lehrkraft.
* **Was passiert mit den Eingaben?** Die Modelle laufen bei externen Anbietern (genannt werden u. a. Microsoft Azure und Ionos). Übermittelt wird nur der eingegebene Text, nicht aber Name oder IP-Adresse der Person. Wer einen Namen in den Text schreibt, gibt ihn also trotzdem weiter.
* **Noten:** Die KI darf bei der Bewertung nur unterstützen. Die Entscheidung trifft die Lehrkraft.

Quelle: ByCS, [Nutzungsbedingungen der Lernplattform](https://www.bycs.de/rechtliche-dokumente/lernplattform/nutzungsbedingungen/index.html), Nr. 4.2, und [Handlungsleitfaden des KM](https://www.km.bayern.de/gestalten/digitalisierung/kuenstliche-intelligenz), Kap. 3.2 (Noten)

---

**Alle Quellen:**
* [ByCS: Nutzungsbedingungen der Lernplattform](https://www.bycs.de/rechtliche-dokumente/lernplattform/nutzungsbedingungen/index.html) (Stand Dezember 2026), Nr. 4.2
* [KM: Handlungsleitfaden „KI in der pädagogischen Praxis“](https://www.km.bayern.de/gestalten/digitalisierung/kuenstliche-intelligenz) (Version 19.05.2026), Kap. 2, 3.2 und 3.3
* klickpunkt.schule, KI-Integration in die Lernplattform: [für Schulleitungen](https://klickpunktschule.bycs.de/beitrag/begleitmappe-zur-ki-integration-in-die-bycs-lernplattform-fuer-schulleitungen) (Stand 31.05.2026), [für ByCS-Admins](https://klickpunktschule.bycs.de/beitrag/begleitmappe-zur-ki-integration-in-die-bycs-lernplattform-fuer-bycs_administratoren) (Stand 16.10.2026), [für Lehrkräfte](https://klickpunktschule.bycs.de/beitrag/begleitmappe-zur-ki-integration-in-die-bycs-lernplattform-fuer-lehrkraefte) (Stand 11.06.2026)
* ByCS-Anleitungen: [KI im Kurs aktivieren](https://www.bycs.de/hilfe-und-tutorials/lernplattform/ki-funktionalitaeten-fuer-einen-kurs-aktivieren/index.html), [KI-Kontrollzentrum nutzen](https://www.bycs.de/hilfe-und-tutorials/lernplattform/ki-kontrollzentrum-nutzen/index.html)
