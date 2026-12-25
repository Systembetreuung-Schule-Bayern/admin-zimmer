"""Erzeugt weitere Download-Vorlagen (Word, Excel) für static/downloads/.

Aufruf: python3 scripts/vorlagen.py static/downloads
Danach die PDF-Fassungen mit LibreOffice erzeugen (nicht für medienkonzept-geruest.docx, das zum Bearbeiten gedacht ist).
Die Abhak-Checklisten stehen in scripts/checklisten.py. Inhalte bei Änderungen der Vorlagen-Seiten hier mitpflegen.
"""
import sys
from docx import Document
from docx.shared import Pt, Cm
from docx.oxml.ns import qn
from docx.oxml import OxmlElement
from openpyxl import Workbook
from openpyxl.formatting.rule import FormulaRule
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.worksheet.datavalidation import DataValidation
from checklisten import absatz, breiten, keine_raender, rand, text, zeilenhoehe, zelle_unten, FONT

BREITE = 17.4


def dokument(titel, hinweis=None, rand_oben=1.4):
    doc = Document()
    s = doc.sections[0]
    s.page_height, s.page_width = Cm(29.7), Cm(21.0)
    s.top_margin = s.bottom_margin = Cm(rand_oben)
    s.left_margin = s.right_margin = Cm(1.8)
    st = doc.styles["Normal"]
    st.font.name, st.font.size = FONT, Pt(10.5)
    for ebene, groesse in ((1, 17), (2, 12)):
        h = doc.styles[f"Heading {ebene}"]
        h.font.name, h.font.size, h.font.bold = FONT, Pt(groesse), True
        h.font.color.rgb = None
        h.element.rPr.rFonts.set(qn("w:asciiTheme"), "")
        for a in ("asciiTheme", "hAnsiTheme", "eastAsiaTheme", "cstheme"):
            h.element.rPr.rFonts.attrib.pop(qn(f"w:{a}"), None)
        for c in h.element.rPr.findall(qn("w:color")):
            h.element.rPr.remove(c)
    p = doc.add_heading(titel, 1)
    absatz(p, 0, 6)
    if hinweis:
        zeile(doc, hinweis, 9.5, nach=6)
    return doc


def zeile(doc, t, groesse=10.5, vor=0, nach=3, fett=False, kursiv=False):
    p = doc.add_paragraph()
    absatz(p, vor, nach)
    teile = t.split("**")
    for i, teil in enumerate(teile):
        if teil:
            text(p, teil, groesse, fett=fett or i % 2 == 1, kursiv=kursiv)
    return p


def titel(doc, t, vor=10):
    absatz(doc.add_heading(t, 2), vor, 3)


def felder(doc, namen, hoehe=0.95):
    t = doc.add_table(rows=1, cols=len(namen))
    keine_raender(t)
    zeilenhoehe(t.rows[0], hoehe)
    for c, n in zip(t.rows[0].cells, namen):
        rand(c, "bottom")
        zelle_unten(c)
        absatz(c.paragraphs[0], 0, 1)
        text(c.paragraphs[0], n + ":", 8.5, farbe="555555")
    breiten(t, [BREITE / len(namen)] * len(namen))


def punkte(doc, liste, zeichen="☐", groesse=10.5, abstand=0.62):
    t = doc.add_table(rows=0, cols=2)
    keine_raender(t)
    for i, x in enumerate(liste, 1):
        r = t.add_row()
        zeilenhoehe(r, abstand)
        kein_umbruch(r)
        a, b = r.cells
        absatz(a.paragraphs[0], 0, 1)
        absatz(b.paragraphs[0], 0, 2)
        if zeichen == "1":
            text(a.paragraphs[0], f"{i}.", groesse, fett=True)
        else:
            text(a.paragraphs[0], zeichen, groesse + 1, font="Segoe UI Symbol")
        for j, teil in enumerate(x.split("**")):
            if teil:
                text(b.paragraphs[0], teil, groesse, fett=j % 2 == 1)
    breiten(t, [0.9, BREITE - 0.9])


def kein_umbruch(r):
    r._tr.get_or_add_trPr().append(OxmlElement("w:cantSplit"))


def tabelle(doc, kopf, zeilen, cms, groesse=9.5, hoehe=0.7):
    t = doc.add_table(rows=0, cols=len(kopf))
    keine_raender(t)
    for nr, werte in enumerate([kopf] + zeilen):
        r = t.add_row()
        zeilenhoehe(r, hoehe)
        kein_umbruch(r)
        for c, w in zip(r.cells, werte):
            for s in ("top", "bottom", "left", "right"):
                rand(c, s, "909090", "4")
            if nr == 0:
                f = OxmlElement("w:shd")
                f.set(qn("w:val"), "clear")
                f.set(qn("w:fill"), "E7E6E6")
                c._tc.get_or_add_tcPr().append(f)
            absatz(c.paragraphs[0], 2, 2)
            for j, teil in enumerate(w.split("**")):
                if teil:
                    text(c.paragraphs[0], teil, groesse, fett=nr == 0 or j % 2 == 1)
    kopfzeile = OxmlElement("w:tblHeader")
    t.rows[0]._tr.get_or_add_trPr().append(kopfzeile)
    breiten(t, cms)


def linien(doc, n):
    t = doc.add_table(rows=n, cols=1)
    keine_raender(t)
    for r in t.rows:
        zeilenhoehe(r, 0.75)
        rand(r.cells[0], "bottom", "B0B0B0", "4")
    breiten(t, [BREITE])


def aushang(z):
    d = dokument("ByCS: schnelle Hilfe", "Aushang für das Lehrerzimmer. Kennungen und Passwörter nicht auf diesen Aushang schreiben.")
    d.add_paragraph().paragraph_format.space_after = Pt(0)
    tabelle(d, ["Problem", "Das hilft"], [
        ["**Passwort vergessen** (eigenes)", "Im Anmeldefenster auf „Passwort vergessen?“ klicken. Dafür wird die ByCS-Kennung gebraucht. Klappt das nicht: an die ByCS-Administration der Schule wenden."],
        ["**Schüler hat Passwort vergessen**", "Eine Lehrkraft kann helfen: ByCS-Administration öffnen, Schüler suchen, Profil öffnen, Schlüssel-Symbol, „Passwort zurücksetzen“."],
        ["**Ganze Klasse kommt nicht hinein**", "ByCS-Administration: Klasse suchen, Reiter „Mitglieder“, alle auswählen, Schlüssel-Symbol, „Temporäres Passwort setzen“. Es gilt 15 Minuten für alle Ausgewählten."],
        ["**Kennung vergessen**", "Bei der ByCS-Administration der Schule nachfragen."],
        ["**4-Wort-Schlüssel vergessen** (Messenger)", "Noch auf einem anderen Gerät angemeldet? Dort angemeldet bleiben und das neue Gerät darüber bestätigen. Sonst beim Anmelden den Schlüssel zurücksetzen. Alte Nachrichten sind danach möglicherweise nicht mehr lesbar."],
        ["**Drive gleicht Dateien nicht ab**", "Rechtsklick auf das Drive-Symbol in der Taskleiste, „ByCS-Drive Beenden“, dann neu starten. Im Programm unter „Aktivität“, „Nicht synchronisiert“ steht der Grund."],
        ["**Gar nichts geht**", "Anderen Browser oder anderes Gerät testen. Geht es dort auch nicht, liegt es eher an der ByCS oder am Internet: kurz warten, Kollegen fragen, dann melden."],
    ], [5.4, 12.0], 10.5, 1.0)
    titel(d, "Hilfe an der Schule", 14)
    felder(d, ["ByCS-Administration", "Vertretung", "Erreichbar"])
    titel(d, "ByCS-Support", 14)
    zeile(d, "Telefon 089 95 44 55 44 (Mo bis Fr 6 bis 22 Uhr, Sa 10 bis 18 Uhr), E-Mail support@bycs.de")
    zeile(d, "Hilfreich für die Meldung: Was genau passiert? Seit wann? Welches Gerät, welcher Browser? Screenshot ohne Passwörter.")
    zeile(d, "Stand: Dezember 2026, nach den Hilfeseiten auf bycs.de.", 8.5, vor=6)
    d.save(f"{z}/bycs-hilfe-aushang.docx")


def uebergabeprotokoll(z):
    d = dokument("Übergabeprotokoll Lehrerdienstgerät")
    felder(d, ["Schule", "Name der Lehrkraft"])
    titel(d, "Gerät")
    felder(d, ["Gerät, Modell", "Seriennummer", "Inventarnummer"])
    zeile(d, "Zubehör:", vor=8)
    punkte(d, ["Netzteil und Kabel", "Hülle oder Tasche", "Stift", "Tastatur", "Sonstiges: ______________________________________________"], abstand=0.55)
    titel(d, "Ausgabe")
    punkte(d, ["Gerät ist in der Geräteverwaltung (MDM) und eingerichtet", "Anmeldung wurde gemeinsam getestet",
               "Nutzungsordnung der Schule ist bekannt", "Ansprechpartner bei Störung, Verlust oder Diebstahl ist bekannt"], abstand=0.55)
    felder(d, ["Zustand, vorhandene Schäden"], 1.2)
    felder(d, ["Datum", "Unterschrift Lehrkraft", "Unterschrift Ausgabe"], 1.3)
    titel(d, "Rückgabe", 16)
    punkte(d, ["Gerät und Zubehör vollständig", "Eigene Dateien durch die Lehrkraft gesichert",
               "Persönliche Konten abgemeldet (z. B. Apple Account)", "Gerät zurückgesetzt", "Im Inventar ausgetragen"], abstand=0.55)
    felder(d, ["Zustand, neue Schäden"], 1.2)
    felder(d, ["Datum", "Unterschrift Lehrkraft", "Unterschrift Rücknahme"], 1.3)
    zeile(d, "Das Protokoll hält nur die Übergabe fest. Es enthält bewusst keine Haftungsregelung: Vereinbarungen, die über die gesetzliche "
             "Haftung hinausgehen, sind laut VOTUM 2026 (Kap. 5.6) regelmäßig unzulässig.", 8.5, vor=12)
    d.save(f"{z}/uebergabeprotokoll-lehrergeraet.docx")


def ipad(z):
    d = dokument("Unsere iPad-Regeln", "Entwurf zum Anpassen. Es gilt immer die Nutzungsordnung der Schule. Bitte vor dem Einsatz mit der Schulleitung abstimmen.")
    felder(d, ["Klasse", "Schuljahr", "Klassenleitung"])
    for t, l in [
        ("Vor dem Unterricht", ["Mein iPad ist **morgens voll geladen**. Der Stift auch.", "Ich habe es jeden Tag dabei, in einer Schutzhülle.", "Updates mache ich zu Hause, nicht im Unterricht."]),
        ("Im Unterricht", ["Das iPad liegt **zugeklappt auf dem Tisch**, bis die Lehrkraft etwas anderes sagt.", "Ich öffne nur die Apps, die wir gerade brauchen.", "Der Ton ist aus. Mitteilungen sind stumm.", "Bildschirm übertragen oder Dateien verschicken: nur, wenn die Lehrkraft es erlaubt."]),
        ("Fair bleiben", ["Ich **fotografiere, filme und nehme niemanden auf**, außer die Lehrkraft erlaubt es und die Person ist einverstanden.", "Ich verschicke nichts, was andere verletzt.", "Mein Passwort und mein Code gehören nur mir."]),
        ("Pause, Gang, Pausenhof", ["Das iPad bleibt in der Tasche, außer die Aufsicht erlaubt es im Einzelfall.", "Beim Essen und Trinken ist das iPad weggeräumt."]),
        ("Wenn etwas nicht klappt", ["Kaputt, verloren oder gesperrt: Ich sage es **sofort** der Lehrkraft.", "Vergessen oder leer: Ich arbeite auf Papier mit und hole es digital nach."]),
    ]:
        titel(d, t, 9)
        punkte(d, l, "•", 11, 0.6)
    titel(d, "Das haben wir zusätzlich vereinbart", 10)
    linien(d, 2)
    zeile(d, "Ich habe die Regeln gelesen und verstanden.", vor=10, nach=0)
    felder(d, ["Datum", "Schülerin / Schüler", "Erziehungsberechtigte"], 1.2)
    d.save(f"{z}/ipad-regeln.docx")


def ki(z):
    d = dokument("Unsere Regeln für KI", "Entwurf zum Anpassen. Welche KI-Dienste genutzt werden dürfen, entscheidet die Schulleitung. Bitte vor dem Einsatz mit ihr abstimmen.")
    felder(d, ["Klasse / Schule", "Stand"])
    titel(d, "Diese KI dürfen wir benutzen")
    tabelle(d, ["Dienst", "Wer darf ihn nutzen?", "Wofür?"], [["", "", ""] for _ in range(3)], [6, 5.4, 6], hoehe=0.8)
    zeile(d, "Alles, was hier nicht steht, benutzen wir in der Schule nicht.", vor=4)
    for t, l in [
        ("Für Schülerinnen und Schüler", [
            "Ich nutze KI im Unterricht nur, **wenn die Lehrkraft es erlaubt**.",
            "Ich gebe **keine Namen, Adressen, Fotos oder andere persönliche Dinge** ein, weder von mir noch von anderen.",
            "KI macht Fehler. Ich **prüfe** wichtige Aussagen, z. B. im Schulbuch.",
            "Ich **sage dazu**, wenn mir KI geholfen hat: welcher Dienst und wofür.",
            "In Proben und Prüfungen ist KI nicht erlaubt, außer die Lehrkraft sagt es ausdrücklich.",
            "Ich erstelle mit KI keine Bilder, Stimmen oder Texte, die andere bloßstellen."]),
        ("Für Lehrkräfte", [
            "Dienstlich nur KI-Dienste nutzen, die die **Schulleitung freigegeben** hat.",
            "**Keine personenbezogenen Daten** in frei verfügbare KI: keine Namen, Noten, Schülerarbeiten, Krankmeldungen.",
            "Über Noten entscheidet immer die Lehrkraft, nicht die KI.",
            "Vor der Aufgabe klar sagen, ob KI erlaubt ist, wofür und wie sie angegeben wird."])]:
        titel(d, t, 11)
        punkte(d, l, "•", 11, 0.6)
    titel(d, "So gebe ich KI-Hilfe an", 11)
    zeile(d, "Beispiel: „Ideen für die Gliederung mit AIS.chat gesammelt am 12.03., Text selbst geschrieben.“", 11)
    titel(d, "Das haben wir zusätzlich vereinbart", 11)
    linien(d, 2)
    d.save(f"{z}/ki-regeln.docx")


def notfall(z):
    d = dokument("IT-Notfallplan der Schule", "Ausgedruckt aufbewahren (Sekretariat, Schulleitung, Systembetreuung). Im Notfall ist die digitale Fassung vielleicht nicht erreichbar.")
    felder(d, ["Schule", "Stand", "Verantwortlich"])
    titel(d, "Verdacht auf Virus, Hackerangriff oder Erpressung: sofort")
    punkte(d, ["**Ruhe bewahren** und nicht weiterarbeiten.",
               "**Netzwerkkabel ziehen**, WLAN trennen. Das Gerät **eingeschaltet lassen**.",
               "**Anrufen** (Liste unten): Systembetreuung und Schulleitung, dann Sachaufwandsträger bzw. IT-Firma.",
               "**Nichts selbst reparieren**, nicht als Administrator anmelden. Weitere Schritte nur nach Anweisung.",
               "**Aufschreiben**: Was war zu sehen? Wann? Welches Gerät? Bildschirm mit dem Handy abfotografieren.",
               "**Kein Lösegeld** zahlen und nicht mit den Erpressern schreiben."], "1", 11, 0.65)
    titel(d, "Wen anrufen?", 11)
    tabelle(d, ["Wer", "Name", "Telefon", "Vertretung"], [[x, "", "", ""] for x in
            ["Systembetreuung", "Schulleitung", "Sachaufwandsträger, IT", "IT-Firma", "Datenschutzbeauftragter", "Internetanbieter (Kundennr.)", "Schulamt"]], [5, 4.6, 3.8, 4.0], hoehe=0.75)
    zeile(d, "ByCS-Support: 089 95 44 55 44. Polizei im Notfall: 110. Cyberangriffe auf Schulen: Zentrale Ansprechstelle Cybercrime (ZAC) "
             "der bayerischen Polizei, www.zac-formular.polizei.bayern.de", 9.5, vor=5)
    titel(d, "Das entscheidet die Schulleitung", 11)
    punkte(d, ["Sind personenbezogene Daten betroffen? **Datenschutzbeauftragten sofort einbeziehen.** Eine meldepflichtige Datenpanne geht möglichst binnen **72 Stunden** an den Bayerischen Landesbeauftragten für den Datenschutz (Art. 33 DSGVO).",
               "Strafanzeige, zusammen mit dem Sachaufwandsträger",
               "Information von Kollegium, Eltern und Schulamt"], groesse=10.5)
    d.add_page_break()
    titel(d, "Andere Ausfälle", 0)
    tabelle(d, ["Was fällt aus?", "Erste Schritte", "Notlösung an unserer Schule"], [
        ["**Internet oder WLAN**", "Nur ein Raum oder das ganze Haus? Strom am Router und Switch prüfen. Sachaufwandsträger bzw. IT-Firma anrufen.", ""],
        ["**ByCS**", "An anderem Gerät testen. Kollegium kurz informieren. Support anrufen.", ""],
        ["**Schulserver, Drucker**", "Neustart nur, wenn das abgesprochen ist. IT-Firma anrufen.", ""],
        ["**Verwaltung, ASV**", "Schulleitung informieren. Keine eigenen Versuche im Verwaltungsnetz. Sachaufwandsträger anrufen.", ""],
        ["**Gerät verloren oder gestohlen**", "Systembetreuung und Schulleitung informieren. Gerät im MDM sperren oder löschen, Passwörter ändern. Diebstahl anzeigen. Datenschutz prüfen.", ""],
        ["**Passwort in falschen Händen**", "Sofort ändern, auch überall dort, wo es noch verwendet wird. Systembetreuung informieren.", ""],
    ], [4.0, 7.6, 5.8], 10, 1.5)
    titel(d, "Vorbereitung: einmal im Jahr prüfen", 14)
    punkte(d, ["Telefonliste aktuell, Plan an allen drei Stellen ausgetauscht", "Zugangsliste im Schultresor aktuell",
               "Backup vorhanden, Wiederherstellung getestet (mit Sachaufwandsträger bzw. IT-Firma)", "Eine Sicherung ist vom Netz getrennt",
               "Wichtige Listen liegen auf Papier vor (z. B. Klassenlisten, Notfallnummern der Eltern)", "Kollegium kennt die sechs Sofortschritte"])
    titel(d, "Protokoll", 14)
    tabelle(d, ["Datum, Uhrzeit", "Was ist passiert, was wurde getan?", "Wer?"], [["", "", ""] for _ in range(7)], [3.6, 10.6, 3.2], hoehe=0.9)
    d.save(f"{z}/it-notfallplan.docx")


def loeschen(z):
    d = dokument("Löschprotokoll für ausgemusterte Geräte", "Erst mit dem Sachaufwandsträger klären: Ihm gehören die Geräte in der Regel, und er entscheidet über Verkauf, Weitergabe oder Entsorgung.")
    felder(d, ["Schule", "Freigabe zur Ausmusterung durch", "am"])
    titel(d, "Vor dem Löschen")
    punkte(d, ["Benötigte Daten gesichert, Aufbewahrungsfristen beachtet", "Speicherkarten, USB-Sticks und SIM-Karten entnommen",
               "Persönliche Konten abgemeldet (z. B. Apple Account)", "Zweckbindung aus einer Förderung abgelaufen (Sachaufwandsträger fragen)"], abstand=0.55)
    titel(d, "Geräte")
    tabelle(d, ["Gerät, Modell", "Inventar- / Seriennr.", "Speicher¹", "Methode²", "Geprüft", "Verbleib", "Datum, Kürzel"],
            [[""] * 7 for _ in range(9)], [3.5, 3.4, 1.8, 1.9, 1.7, 2.6, 2.5], 8.5, 0.95)
    zeile(d, "¹ HDD, SSD, Tablet, Kopierer usw.   ² Buchstabe aus der Liste unten", 8.5, vor=3)
    titel(d, "Methoden (nach den Empfehlungen des BSI)")
    punkte(d, ["**A** Tablet, Smartphone: auf Werkseinstellungen zurückgesetzt, mit Löschen aller Inhalte",
               "**B** Festplatte (HDD): mit Löschprogramm vollständig überschrieben",
               "**C** SSD: Löschbefehl des Herstellers („Secure Erase“), bei Bedarf zusätzlich überschrieben",
               "**D** Verschlüsselter Datenträger: Schlüssel sicher gelöscht",
               "**E** Defekter Datenträger: ausgebaut und zerstört",
               "**F** Durch Fachfirma gelöscht oder vernichtet, Nachweis liegt bei"], "•", 10, 0.5)
    zeile(d, "Nicht ausreichend: Dateien in den Papierkorb legen, normales Formatieren, Zurücksetzen auf Werkseinstellungen bei PCs und Laptops.", 9.5, vor=4)
    titel(d, "Danach")
    punkte(d, ["Aus der Geräteverwaltung (MDM) und ggf. aus dem Apple School Manager entfernt", "Im Inventar ausgetragen"], abstand=0.55)
    felder(d, ["Datum", "Unterschrift Systembetreuung", "Unterschrift Schulleitung / Sachaufwandsträger"], 1.2)
    d.save(f"{z}/loeschprotokoll.docx")


def medienkonzept(z):
    d = dokument("Medienkonzept", None, 2.0)
    zeile(d, "Gerüst zum Ausfüllen. Texte in eckigen Klammern ersetzen oder löschen. Die drei Teile Mediencurriculum, Fortbildungsplanung und "
             "Ausstattungsplan gehören zu jedem Medienkonzept. Die Beispiele sind Vorschläge und müssen zur Schule und zum LehrplanPLUS passen.", 9.5, nach=8)
    felder(d, ["Schule", "Schuljahr", "Stand"])
    titel(d, "1. Ausgangslage und Ziele", 16)
    for x in ["Unsere Schule: [Schulart, Zahl der Schüler und Klassen, Besonderheiten, z. B. Teilnahme an der Digitalen Schule der Zukunft]",
              "Das gelingt schon gut: [ … ]", "Das wollen wir verbessern: [ … ]",
              "Unsere Ziele bis [Schuljahr]: [zwei bis vier überprüfbare Ziele, z. B. „Alle 5. Klassen können sich selbstständig in der ByCS anmelden.“]",
              "Medienkonzept-Team: [Namen, Aufgaben]"]:
        zeile(d, x, nach=6)
    titel(d, "2. Mediencurriculum", 14)
    zeile(d, "Welche Kompetenz wird wann und in welchem Fach geübt? Grundlage ist der Kompetenzrahmen zur Medienbildung an bayerischen Schulen (ISB) mit fünf Bereichen.", nach=6)
    rows = [["**1 Basiskompetenzen**", "[z. B. Anmelden, Dateien speichern und wiederfinden]"],
            ["**2 Suchen und Verarbeiten**", "[z. B. Suchbegriffe wählen, Quellen vergleichen]"],
            ["**3 Kommunizieren und Kooperieren**", "[z. B. gemeinsam an einem Dokument arbeiten, Regeln im Klassenchat]"],
            ["**4 Produzieren und Präsentieren**", "[z. B. Plakat, Erklärvideo, Präsentation mit Quellenangaben]"],
            ["**5 Analysieren und Reflektieren**", "[z. B. Werbung erkennen, KI-Ergebnisse prüfen]"]]
    for stufe in ("Jahrgangsstufe [ … ]", "Jahrgangsstufe [ … ]"):
        zeile(d, stufe, 11, vor=6, fett=True)
        tabelle(d, ["Bereich", "Das üben wir", "Fach, Zeitraum", "Zuständig"], [r + ["", ""] for r in rows], [4.4, 6.8, 3.4, 2.8], 9.5, 0.95)
    zeile(d, "Tabelle für jede weitere Jahrgangsstufe kopieren.", 9, vor=4)
    titel(d, "3. Fortbildungsplanung", 14)
    zeile(d, "So wird der Bedarf erhoben: [z. B. kurze Umfrage im Kollegium zum Schuljahresende]", nach=6)
    tabelle(d, ["Thema", "Zielgruppe", "Form, Anbieter", "Termin", "Erledigt"], [
        ["[ByCS-Lernplattform, Einstieg]", "[neue Lehrkräfte]", "[schulintern]", "", ""], ["[KI im Unterricht]", "[alle]", "[ALP-Selbstlernkurs]", "", ""], [""] * 5, [""] * 5],
        [5.0, 3.4, 4.2, 2.6, 2.2], 9.5, 0.85)
    titel(d, "4. Ausstattungsplan", 14)
    zeile(d, "Im Einvernehmen mit dem Sachaufwandsträger. Maßstab ist das aktuelle Votum.", nach=6)
    tabelle(d, ["Bereich", "Vorhanden", "Bedarf", "Priorität, Zeitplan"], [[x, "", "", ""] for x in
            ["Internet und WLAN", "Präsentationstechnik in den Klassenzimmern", "Schülergeräte", "Lehrergeräte", "Software und Lizenzen", "Wartung und Support"]], [5.4, 4.0, 4.0, 4.0], 9.5, 0.85)
    zeile(d, "Zuständigkeiten: [Anschaffung, Wartung, Ausleihe, Ansprechpartner beim Sachaufwandsträger]", vor=6)
    titel(d, "5. Überprüfen und fortschreiben", 14)
    zeile(d, "Wir prüfen das Konzept jährlich am [Zeitpunkt]. Verantwortlich: [Name]. Woran wir erkennen, dass die Ziele erreicht sind: [ … ]", nach=6)
    tabelle(d, ["Datum", "Was wurde geändert?", "Beschlossen durch"], [["", "", ""] for _ in range(3)], [3.4, 9.4, 4.6], 9.5, 0.8)
    d.save(f"{z}/medienkonzept-geruest.docx")


def geraeteliste(z):
    wb = Workbook()
    ws = wb.active
    ws.title = "Geräteliste"
    kopf = [("Inventarnr.", 13), ("Gerätetyp", 18), ("Hersteller, Modell", 26), ("Seriennummer", 20), ("Raum / Person", 20), ("Beschafft am", 13),
            ("Garantie bis", 13), ("Finanziert über", 22), ("Im MDM", 9), ("Status", 14), ("Bemerkung", 34)]
    duenn = Side(style="thin", color="D0D0D0")
    for i, (n, b) in enumerate(kopf, 1):
        c = ws.cell(1, i, n)
        c.font = Font(name=FONT, bold=True)
        c.fill = PatternFill("solid", fgColor="E7E6E6")
        c.alignment = Alignment(vertical="center", wrap_text=True)
        ws.column_dimensions[c.column_letter].width = b
    ws.row_dimensions[1].height = 24
    ende = 501
    for r in range(2, ende + 1):
        for i in range(1, len(kopf) + 1):
            c = ws.cell(r, i)
            c.font = Font(name=FONT, size=10)
            c.border = Border(bottom=duenn)
            c.number_format = "DD.MM.YYYY" if i in (6, 7) else "@" if i in (1, 4) else "General"
    ws.freeze_panes = "B2"
    ws.auto_filter.ref = f"A1:K{ende}"
    ws.page_setup.orientation, ws.page_setup.paperSize = "landscape", 9
    ws.page_setup.fitToWidth, ws.page_setup.fitToHeight = 1, 0
    ws.sheet_properties.pageSetUpPr.fitToPage = True
    ws.print_title_rows = "1:1"
    li = wb.create_sheet("Auswahllisten")
    listen = {"Gerätetyp": ["Tablet", "Laptop", "PC", "Großbildschirm", "Beamer", "Dokumentenkamera", "Apple TV / Empfänger", "Drucker / Kopierer", "Access Point", "Switch / Router", "Server", "Sonstiges"],
              "Finanziert über": ["Sachaufwandsträger", "Vier-Säulen-Zuschuss", "SchulMobE", "DigitalPakt", "Förderverein / Spende", "Sonstiges"],
              "Im MDM": ["ja", "nein", "entfällt"], "Status": ["in Betrieb", "Reserve", "verliehen", "in Reparatur", "ausgemustert"]}
    li["A1"] = "Diese Listen erscheinen als Auswahl in der Geräteliste. Einträge lassen sich ändern und ergänzen (bis Zeile 22)."
    li["A1"].font = Font(name=FONT, italic=True, size=10)
    for i, ((n, w), ziel) in enumerate(zip(listen.items(), "BHIJ"), 1):
        c = li.cell(2, i, n)
        c.font = Font(name=FONT, bold=True)
        li.column_dimensions[c.column_letter].width = 26
        for j, x in enumerate(w, 3):
            li.cell(j, i, x).font = Font(name=FONT, size=10)
        dv = DataValidation(type="list", formula1=f"Auswahllisten!${c.column_letter}$3:${c.column_letter}$22", allow_blank=True, showErrorMessage=False)
        ws.add_data_validation(dv)
        dv.add(f"{ziel}2:{ziel}{ende}")
    ws.conditional_formatting.add(f"G2:G{ende}", FormulaRule(formula=['AND(ISNUMBER($G2),$G2<TODAY())'], fill=PatternFill("solid", bgColor="F8D7DA"), stopIfTrue=True))
    ws.conditional_formatting.add(f"G2:G{ende}", FormulaRule(formula=['AND(ISNUMBER($G2),$G2<=TODAY()+90)'], fill=PatternFill("solid", bgColor="FFF3CD")))
    ws.conditional_formatting.add(f"A2:K{ende}", FormulaRule(formula=['$J2="ausgemustert"'], font=Font(color="999999")))
    ue = wb.create_sheet("Übersicht", 1)
    ue["A1"] = "Übersicht (rechnet automatisch)"
    ue["A1"].font = Font(name=FONT, bold=True, size=13)
    for i, n in enumerate(["Gerätetyp", "Gesamt", "davon in Betrieb"], 1):
        c = ue.cell(3, i, n)
        c.font, c.fill = Font(name=FONT, bold=True), PatternFill("solid", fgColor="E7E6E6")
    for k in range(20):
        r = 4 + k
        ue.cell(r, 1, f'=IF(Auswahllisten!A{3 + k}="","",Auswahllisten!A{3 + k})')
        ue.cell(r, 2, f'=IF(A{r}="","",COUNTIF(\'Geräteliste\'!$B$2:$B${ende},A{r}))')
        ue.cell(r, 3, f'=IF(A{r}="","",COUNTIFS(\'Geräteliste\'!$B$2:$B${ende},A{r},\'Geräteliste\'!$J$2:$J${ende},"in Betrieb"))')
    ue["E3"], ue["E4"], ue["E5"] = "Garantie", "abgelaufen", "läuft in 90 Tagen ab"
    ue["F4"] = f'=COUNTIFS(\'Geräteliste\'!$G$2:$G${ende},"<"&TODAY(),\'Geräteliste\'!$J$2:$J${ende},"<>ausgemustert")'
    ue["F5"] = f'=COUNTIFS(\'Geräteliste\'!$G$2:$G${ende},">="&TODAY(),\'Geräteliste\'!$G$2:$G${ende},"<="&TODAY()+90,\'Geräteliste\'!$J$2:$J${ende},"<>ausgemustert")'
    ue["E3"].font = Font(name=FONT, bold=True)
    for s, b in (("A", 24), ("B", 12), ("C", 18), ("E", 24), ("F", 10)):
        ue.column_dimensions[s].width = b
    wb.save(f"{z}/geraeteliste.xlsx")


if __name__ == "__main__":
    for f in (aushang, uebergabeprotokoll, ipad, ki, notfall, loeschen, medienkonzept, geraeteliste):
        f(sys.argv[1])
