---
title: "MDM, Apple School Manager, Jamf School"
sidebar_position: 6
sidebar_label: "MDM: Geräte zentral verwalten"
description: "MDM an Schulen: Apple School Manager und Jamf School im Alltag. Apps beschaffen, jährliche Verlängerungen, iPad richtig aus der Verwaltung entfernen."
geprueft: 2026-12-20
---

# MDM: Geräte zentral verwalten

Ein MDM ist ein Programm, mit dem Tablets und Notebooks **zentral verwaltet** werden: Apps installieren und aktualisieren, Einstellungen und Einschränkungen setzen, verlorene Geräte sperren oder löschen. Es läuft auf einem **lokalen Server oder in der Cloud** (Votum 2026, Kap. 3.3 c, S. 26). Manche Schulplattformen bringen ein MDM mit, es gibt aber auch eigenständige Produkte.

* Alle mobilen Geräte sollten **zentral verwaltet** werden. Das Einrichten per MDM ersetzt das früher übliche Klonen von Geräten (Votum 2026, Kap. 3.3 b, S. 25).
* Neue Geräte möglichst **schon beim Händler registrieren** lassen. Dann tauchen sie beim ersten Einschalten automatisch im MDM auf.
* Schülereigene Geräte nur nach **vorheriger informierter Einwilligung** einbinden (siehe [DSDZ: Geräte und MDM](../../05-dsdz/technik-mdm.md)).

:::tip Praxis-Tipp: nicht ohne MDM beschaffen
Tablets und Notebooks ohne Verwaltungssoftware werden im Schulalltag schnell unbrauchbar. MDM-Lizenzen sollten bei jeder Beschaffung mitgeplant werden.
:::

---

## iPads: Apple School Manager und MDM {#asm}

Bei iPads arbeiten immer zwei Systeme zusammen:

| | Apple School Manager (ASM) | MDM, z. B. Jamf School |
| :--- | :--- | :--- |
| **Was ist das?** | Kostenloses Portal von Apple für Schulen | Verwaltungsprogramm, kostet Lizenzen pro Gerät |
| **Was steht dort?** | Welche Geräte der Schule gehören und welche App-Lizenzen sie hat | Welche Apps und Einstellungen auf welchem Gerät landen |
| **Wer trägt Geräte ein?** | Der Händler beim Kauf | Kommt automatisch aus dem ASM |
| **Woher kommen die Apps?** | Hier werden sie zuerst geladen (auch kostenlose) | Hier werden sie nach dem Abgleich mit dem ASM verteilt |

Die Übersicht ist eine vereinfachte Einordnung aus der Praxis des Autors.

*Empfehlung des Autors:* Übernimmt ein Dienstleister die Verwaltung, erledigt er die folgenden Aufgaben. Die Systembetreuung sollte trotzdem wissen, dass es sie gibt, und einen eigenen Zugang zum ASM haben.

Die Menüpunkte sind so genannt wie in den englischen Anleitungen von Apple und Jamf. In der deutschen Oberfläche können sie anders heißen.

### Apps beschaffen {#apps}

Eine App kann **nicht direkt im MDM** ausgewählt werden. Sie muss immer zuerst im Apple School Manager geladen werden, auch wenn sie nichts kostet:

1. Im Apple School Manager unter **„Apps and Books“** die App suchen.
2. Den Standort (die Schule) wählen und die Zahl der Lizenzen angeben. Auch **kostenlose Apps** brauchen Lizenzen.
3. Der Apple School Manager wird mit dem MDM **abgeglichen (synchronisiert)**. Danach erscheint die App im MDM.
4. Im MDM die App den Geräten oder Klassen zuweisen. Sie wird dann automatisch installiert.

Lizenzen gehören der Schule, nicht dem Schüler. Wird eine App von einem Gerät entfernt, ist die Lizenz wieder frei. Ausnahme: Bücher lassen sich nicht zurückholen.

Quelle: [Apple: Apps und Bücher im Apple School Manager](https://support.apple.com/guide/apple-school-manager/get-apps-and-books-axmc21817890/web) (Schritt 1 und 2, Lizenzen), [Content Tokens verwalten](https://support.apple.com/guide/apple-school-manager/manage-content-tokens-axme0f8659ec/web) (Verbindung zum MDM). Schritt 3 und 4 beschreiben die **Praxis des Autors** mit Jamf School. Die Anleitung von Jamf dazu wurde nicht ausgewertet.

### Jedes Jahr verlängern {#jaehrlich}

Drei Verbindungen zwischen Apple und dem MDM laufen ab und müssen erneuert werden. **Am besten mit Datum in den Kalender eintragen.**

| Was? | Gültig | Was passiert, wenn es abläuft? |
| :--- | :--- | :--- |
| **Push-Zertifikat** (APNs) | 1 Jahr | Ist es abgelaufen oder gelöscht, müssen **alle Geräte neu aufgenommen** werden. |
| **Token für Apps und Bücher** (Content Token) | 1 Jahr | Der Abgleich der App-Lizenzen zwischen Apple und dem MDM bricht ab. |
| **Token für die Geräteregistrierung** (Automated Device Enrollment) | läuft ebenfalls ab, Dauer in der Anleitung nicht genannt | *Einschätzung des Autors:* Neue oder zurückgesetzte Geräte melden sich nicht mehr automatisch im MDM an. |

Quelle: [Jamf School: Push-Zertifikate](https://learn.jamf.com/r/en-US/jamf-school-documentation/Push_Certificates) (Zeile 1), [Apple: Content Tokens verwalten](https://support.apple.com/guide/apple-school-manager/manage-content-tokens-axme0f8659ec/web) (Zeile 2), [Jamf: Token für die Geräteregistrierung erneuern](https://support.jamf.com/en/articles/11028756-renew-the-automated-device-enrollment-token-in-jamf-school) (Zeile 3). Der Rat mit dem Kalender ist ein Tipp des Autors.

:::danger Immer dasselbe Apple-Konto verwenden
Das Push-Zertifikat muss **mit demselben Apple-Konto verlängert** werden, mit dem es erstellt wurde. Das steht so in der Anleitung von Jamf. Der Token für Apps wird laut Apple auch ungültig, wenn das Passwort des Kontos geändert wird, mit dem er erzeugt wurde.

*Empfehlung des Autors:* Das Konto und sein Passwort gehören in die [Zugangsliste](../../10-vorlagen/zugangsliste.md). Ein privates Konto einer einzelnen Lehrkraft ist dafür ungeeignet.
:::

### Ein iPad richtig abmelden {#abmelden}

Wenn ein Gerät verkauft oder ausgemustert wird oder ein Schüler mit eigenem Gerät die Schule verlässt, reicht es nicht, das Gerät im MDM zu löschen. Solange es im Apple School Manager der Schule steht und dem MDM zugeordnet ist, meldet es sich nach dem Zurücksetzen **wieder bei der Schule an**. Das ist ein Erfahrungswert des Autors und der Grund für die Schritte 2 und 3.

Die Reihenfolge nach der [Anleitung von Jamf](https://support.jamf.com/en/articles/11038250-unenroll-and-remove-devices-from-jamf-school), Schritt 3 nach [Apple: Geräte freigeben](https://support.apple.com/en-gb/guide/apple-school-manager/axmec4d28461/web):

1. **Im MDM die Verwaltung beenden** (in Jamf School: „Unmanage“) und das Gerät dort entfernen.
2. **Im Apple School Manager** das Gerät suchen und die Zuordnung zum MDM aufheben („Unassign“).
3. **Nur wenn das Gerät die Schule endgültig verlässt:** im Apple School Manager **„Release from Organisation“** wählen. Das lässt sich nicht einfach rückgängig machen.
4. Das Gerät **zurücksetzen**. Bei schuleigenen Geräten siehe [Löschprotokoll](../../10-vorlagen/loeschprotokoll.md).

Vorher prüfen, ob auf dem Gerät noch ein **privates Apple-Konto** angemeldet ist. Sonst bleibt nach dem Zurücksetzen die Aktivierungssperre bestehen, und das Gerät ist ohne dieses Konto nicht nutzbar ([Jamf School: Activation Lock](https://learn.jamf.com/r/en-US/jamf-school-documentation/Activation_Lock)).

*Einschätzung des Autors:* Eltern oder Schüler können die Verwaltung bei vollverwalteten Geräten **nicht selbst entfernen**. Das geht nur über die Schule bzw. den Dienstleister. Für Geräte aus der DSDZ siehe auch [MDM und Classroom-Management](../../05-dsdz/technik-mdm.md).

---

**Quellen:**
* [VOTUM 2026 (PDF)](https://klickpunktschule.bycs.de/cdn/assets/dsc/posts/c689622e-9b9e-48f4-8704-c5b6c770cfd2/votum-2026.pdf), Kap. 3.3 b/c (S. 25–26)
* [Apple: Apps und Bücher im Apple School Manager](https://support.apple.com/guide/apple-school-manager/get-apps-and-books-axmc21817890/web) · [Content Tokens verwalten](https://support.apple.com/guide/apple-school-manager/manage-content-tokens-axme0f8659ec/web) · [Geräte freigeben](https://support.apple.com/en-gb/guide/apple-school-manager/axmec4d28461/web) (abgerufen im Dezember 2026)
* [Jamf School: Push-Zertifikate](https://learn.jamf.com/r/en-US/jamf-school-documentation/Push_Certificates) · [Token für die Geräteregistrierung erneuern](https://support.jamf.com/en/articles/11028756-renew-the-automated-device-enrollment-token-in-jamf-school) · [Geräte abmelden und entfernen](https://support.jamf.com/en/articles/11038250-unenroll-and-remove-devices-from-jamf-school) (englisch, abgerufen im Dezember 2026)
