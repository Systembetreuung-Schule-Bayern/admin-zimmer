---
title: "Vibecoding in der Schule: Chancen, Risiken"
sidebar_position: 5
sidebar_label: "Vibecoding"
description: "Vibecoding an der Schule: Programme mit KI erstellen ohne Programmierkenntnisse. Beispiele, Chancen, Risiken, Datenschutz und eine Anleitung."
geprueft: 2026-12-22
---

# Vibecoding: Programme mit KI selbst erstellen

Beim **Vibecoding** beschreibt man in normaler Sprache, was ein Programm können soll, und die KI schreibt den Programmcode. Programmierkenntnisse sind für den Einstieg nicht nötig. Alltagsprobleme so zu lösen, ist **grundsätzlich eine gute Idee**: Auch in der staatlichen Lehrerfortbildung gab es dazu schon Kurse.

:::note Gedanken und Empfehlungen des Autors
Diese Seite gibt **persönliche Gedanken und Empfehlungen des Autors** wieder. Sie ist keine amtliche Vorgabe, und **die Empfehlungen sind nicht verpflichtend**. Gesetzliche Regeln wie der Datenschutz und die verlinkten Vorgaben des Kultusministeriums gelten unabhängig davon.

**Im Zweifel immer nachfragen:** bei der Schulleitung, beim zuständigen Schulamt und beim Datenschutzbeauftragten.
:::

:::warning Die wichtigste Regel
Beim Programmieren mit einer KI **niemals personenbezogene oder vertrauliche Daten** verwenden. Keine echten Klassenlisten, keine Noten, keine Passwörter. Immer mit **erfundenen Beispieldaten** arbeiten.
:::

---

## Was lässt sich damit machen?

| Gut geeignet | Nur mit Vorsicht | Besser nicht |
| :--- | :--- | :--- |
| Lernspiele, Quiz, Vokabeltrainer | Infoscreen im Schulhaus | Notenverwaltung |
| Interaktive Schaubilder und Simulationen | Raum- oder Geräteausleihe | Verwaltung von Schülerdaten, Krankmeldungen |
| Zufallsgenerator, Timer, Lärmampel | Störungsmeldung (Ticketsystem) | Programme mit Zugriff auf die ASV |
| Tabellenformeln, kleine Hilfsskripte | alles mit Anmeldung und Benutzerkonten | alles, was im Ausfall den Schulbetrieb stoppt |

Für die rechte Spalte gibt es geprüfte Programme. Für die mittlere Spalte gelten die Regeln unter [Eigene Programme sicher betreiben](./eigene-programme.md).

---

## Chancen und Risiken

| Chancen | Risiken |
| :--- | :--- |
| Lösungen passen genau zur eigenen Schule | Der Code kann **Sicherheitslücken** enthalten, die man als Laie nicht erkennt |
| Schnelles Ergebnis, oft an einem Nachmittag | Fehler fallen oft erst später auf, z. B. bei ungewöhnlichen Eingaben |
| Keine oder geringe Lizenzkosten | **Wartung** hängt an einer Person. Was passiert, wenn sie die Schule wechselt? |
| Unterrichtsmaterial, das es so nicht zu kaufen gibt | **Datenabfluss**, wenn echte Daten in die KI eingegeben werden |
| Schüler und Lehrkräfte lernen, wie Software entsteht | Man verlässt sich auf Code, den niemand an der Schule versteht |

Auch das Bundesamt für Sicherheit in der Informationstechnik (BSI) sieht KI-Programmierhilfen als nützlich an, nennt aber zwei Hauptrisiken: die **Vertraulichkeit der Eingaben** und die **Sicherheit des erzeugten Codes**.

---

## Mit KI gebaut oder KI eingebaut?

Dieser Unterschied ist entscheidend:

| | **Mit KI programmiert** | **KI ist im Programm eingebaut** |
| :--- | :--- | :--- |
| **Beispiel** | Infoscreen, dessen Code eine KI geschrieben hat | Lernspiel, das bei jeder Antwort ChatGPT fragt |
| **Fließen im Betrieb Daten an eine KI?** | nein | ja, bei jeder Nutzung |
| **Einordnung** | ein normales Programm | ein KI-System mit allen [Regeln für externe KI](./externe-ki.md) |
| **Empfehlung** | in Ordnung, wenn es sicher betrieben wird | für selbst gebaute Programme an der Schule: nicht machen |

---

## Schritt für Schritt

<div className="az-schritte">

1. **Problem in zwei Sätzen beschreiben**
   Was soll das Programm tun, wer benutzt es, auf welchem Gerät?
2. **Freigegebenes Werkzeug wählen**
   Zum Üben eignet sich [ByLKI](./ais-chat-bylki.md). Andere KI-Dienste (z. B. ChatGPT oder Claude) muss die Schulleitung vorher [freigeben](./externe-ki.md).
3. **Einfach anfangen**
   Am besten eine einzelne HTML-Datei, die im Browser läuft, ohne Internet und ohne Datenbank.
4. **Mit erfundenen Daten testen**
   „Max Muster, Klasse 7x“ statt echter Namen. Auch in Bildschirmfotos und Fehlermeldungen, die man der KI zeigt.
5. **Ausprobieren und nachbessern**
   Fehler der KI genau beschreiben. Absichtlich falsche Eingaben testen: leere Felder, sehr lange Texte, Sonderzeichen.
6. **Prüfen lassen**
   Die KI den Code erklären und nach Schwachstellen durchsuchen lassen, am besten in einem neuen Chat. Das ersetzt keinen Fachmann, findet aber viele grobe Fehler.
7. **Weitergeben oder betreiben**
   Unterrichtsmaterial über einen ByCS-Kurs teilen. Läuft das Programm dauerhaft, gilt [Eigene Programme sicher betreiben](./eigene-programme.md).

</div>

### Beispiel für eine gute Anweisung

```text
Erstelle eine einzelne HTML-Datei für einen Vokabeltrainer.
- Klasse 6, Englisch, Bedienung auf dem iPad mit dem Finger
- Die Vokabeln stehen als Liste oben in der Datei (leicht änderbar)
- Nach jeder Antwort sofort anzeigen, ob sie richtig war
- Keine Verbindung ins Internet, keine externen Schriften oder Bibliotheken
- Keine Namen abfragen und nichts speichern
Erkläre mir danach in einfachen Worten, wie die Datei aufgebaut ist.
```

Die beiden letzten Punkte der Liste sind die wichtigsten. Viele KI-Werkzeuge binden sonst von sich aus fremde Dienste ein, z. B. Schriftarten von Google.

---

## Vorsicht bei KI-Programmen mit Zugriff auf den Computer

Manche Werkzeuge (sogenannte **Agenten**) laufen direkt auf dem Rechner, lesen selbstständig Dateien und führen Befehle aus. Das ist praktisch, aber riskanter als ein Chat im Browser:

* Nur in einem **eigenen, leeren Ordner** arbeiten lassen, nie im Ordner mit Schuldokumenten und nie auf einem Laufwerk mit Schülerdaten.
* **Nicht auf Rechnern im Verwaltungsnetz** verwenden.
* Befehle lesen, bevor man sie bestätigt, und vor größeren Änderungen eine Kopie anlegen.
* Keine Zugangsdaten zu Schulserver, MDM oder WLAN in den Ordner legen.

---

**Quellen:**
* [KM: Handlungsleitfaden „KI in der pädagogischen Praxis“](https://www.km.bayern.de/gestalten/digitalisierung/kuenstliche-intelligenz) (Version 19.05.2026), Kap. 3.2 (Freigabe, personenbezogene Daten)
* [BSI: Empfehlungen für den Einsatz von KI-Programmierassistenten](https://www.bsi.bund.de/DE/Service-Navi/Presse/Alle-Meldungen-News/Meldungen/ANSSI_BSI_KI-Programmierassistenten_241004.html) (04.10.2024)
* [FIBS: Fortbildung „Vibe Coding: Interaktive Unterrichtsmaterialien mit Hilfe der KI erstellen“ (PDF)](https://fibs.alp.dillingen.de/lehrgangssuche/pdf?container_id=435746) (Dienststelle der Ministerialbeauftragten für die Gymnasien in Niederbayern, Juni 2026)

Eine eigene Vorschrift des Kultusministeriums zu Vibecoding ist nicht bekannt (Stand Dezember 2026). Einteilung, Ablauf und Tipps auf dieser Seite sind Empfehlungen des Autors.
