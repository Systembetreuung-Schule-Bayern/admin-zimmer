"""Erzeugt die Download-Checklisten (Word) für static/downloads/.

Aufruf: python3 scripts/checklisten.py static/downloads
PDF danach mit LibreOffice: soffice --headless --convert-to pdf --outdir static/downloads static/downloads/*.docx
Inhalte bei Änderungen der Checklisten-Seiten hier mitpflegen.
"""
import sys
from docx import Document
from docx.shared import Pt, Cm, RGBColor
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml.ns import qn
from docx.oxml import OxmlElement

FONT = "Arial"

LISTEN = {
    "uebergabe-checkliste": {
        "titel": "Übergabe-Checkliste Systembetreuung",
        "kopf": ["Schule", "Datum", "Übergabe von", "an"],
        "gruppen": [
            ("Zugänge übernommen", [
                "Schulserver / pädagogische Oberfläche (z. B. IServ)",
                "Geräteverwaltung / MDM (z. B. Jamf, Relution)",
                "ByCS: Administrator-Rolle der Schule",
                "Microsoft 365 Admin Center (falls vorhanden)",
                "Router, Firewall, WLAN (oft beim Sachaufwandsträger)",
                "Drucker und Kopierer (Weboberfläche)",
                "Lizenzportale (z. B. Apple School Manager)",
                "Schlüssel für Serverraum und Technikschränke",
            ]),
            ("Unterlagen erhalten", [
                "Netzwerkplan und Geräteliste",
                "Lizenzübersicht mit Laufzeiten",
                "Kontakte Sachaufwandsträger und IT-Firma",
                "Offene Störungen und laufende Bestellungen",
                "Medienkonzept der Schule",
            ]),
            ("Im Gespräch geklärt", [
                "Regelmäßige Aufgaben (z. B. zum Schuljahreswechsel)",
                "Wo es gerade technisch hakt",
                "Zeitaufwand pro Woche, bisherige Anrechnungsstunden",
                "Mündliche Absprachen mit dem Sachaufwandsträger",
            ]),
            ("Nach der Übergabe erledigt", [
                "Passwörter aller Administrator-Konten geändert",
                "Zugänge der bisherigen Systembetreuung entfernt",
                "Neue Zugangsliste im Schultresor hinterlegt",
                "Kollegium über neue Ansprechperson informiert",
            ]),
        ],
        "notizen": 4,
        "notiz_titel": "Notizen, wichtige Zugänge",
        "fuss": "Mit Zugangsdaten ausgefüllt: im Schultresor aufbewahren.",
    },
    "leihgeraete-checkliste": {
        "titel": "Checkliste Schülerleihgerät",
        "kopf": ["Schüler/in, Klasse", "Gerät, Inventarnr."],
        "gruppen": [
            ("Ausgabe", [
                "Gerät in der Geräteverwaltung (MDM) und nach Mindeststandards eingerichtet",
                "Nutzungsbedingungen unterschrieben zurück",
                "Inventarnummer und Seriennummer notiert",
                "Zubehör notiert (Ladegerät, Hülle, Stift)",
                "Kurz eingewiesen: Anmelden, Laden, wohin bei Problemen",
            ]),
            ("Rückgabe", [
                "Gerät und Zubehör vollständig",
                "Auf Schäden geprüft, ggf. dokumentiert und Schulleitung informiert",
                "Gerät über die Geräteverwaltung (MDM) zurückgesetzt",
                "Rückgabe im Inventar eingetragen",
            ]),
        ],
        "notizen": 4,
        "notiz_titel": "Notizen (Zustand, Schäden, Zubehör)",
        "fuss": None,
        "datum_spalten": True,
    },
    "jahresplan-checkliste": {
        "titel": "Jahresplan Systembetreuung",
        "hinweis": "Vorschlag von systembetreuung-bayern.de, keine amtliche Vorgabe. Die Liste zeigt den Optimalfall: "
                   "Je nach Schule und Umfang des Amtes kann es deutlich weniger sein. Nicht Zutreffendes streichen.",
        "kopf": ["Schule", "Schuljahr"],
        "gruppen": [
            ("Letzte Ferienwoche und Schuljahresanfang", [
                "ByCS: neue Konten importiert, Zugangsdaten verteilt",
                "Neue Lehrkräfte: Dienststellenwechsel, Dienst-E-Mail, Dienstgerät",
                "Tablets: Klassen und gemischte Gruppen im MDM angepasst",
                "Klassenzimmer geprüft (Bild, Ton, WLAN)",
                "Kollegium informiert, wie Störungen gemeldet werden",
            ]),
            ("Herbst", [
                "Leihgeräte ausgegeben, Nutzungsbedingungen eingesammelt",
                "Nutzungsordnung unterschrieben, Klassenregeln besprochen",
                "Geräteliste aktualisiert",
                "Eigene Fortbildung gebucht",
            ]),
            ("Winter und Frühjahr", [
                "Zertifikate, Lizenzen und Garantien geprüft, Termine im Kalender",
                "Zu- und Abgänge zum Halbjahr in ByCS und MDM nachgezogen",
                "Bedarf gesammelt und beim Sachaufwandsträger angemeldet",
                "Medienkonzept durchgesehen",
                "Neue Tabletklassen vorbereitet (falls DSDZ)",
            ]),
            ("Vor und in den Sommerferien", [
                "Leihgeräte eingesammelt, geprüft, zurückgesetzt",
                "Abgänger: Geräte aus MDM und Apple School Manager entfernt",
                "Lehrkräfte, die gehen: Dienstgerät zurück, Dienststellenwechsel",
                "ByCS: Konten, Gruppen, Kurse und Freigaben aufgeräumt",
                "Alte Geräte ausgesondert, Daten gelöscht (Löschprotokoll)",
                "WLAN- und Admin-Passwörter geändert, Zugangsliste aktuell",
            ]),
        ],
        "notizen": 1,
        "notiz_titel": "Eigene Termine",
        "fuss": None,
        "datum_spalten": True,
    },
    "eigene-programme-checkliste": {
        "titel": "Checkliste: Eigenes Programm betreiben",
        "hinweis": "Persönliche Empfehlung des Autors von systembetreuung-bayern.de, keine amtliche Vorgabe und nicht verpflichtend. "
                   "Gesetzliche Regeln wie der Datenschutz gelten unabhängig davon. "
                   "Im Zweifel immer bei Schulleitung, Schulamt und Datenschutzbeauftragtem nachfragen.",
        "kopf": ["Programm", "Zuständig", "Vertretung"],
        "gruppen": [
            ("Freigabe", [
                "Schulleitung hat zugestimmt",
                "Sachaufwandsträger bzw. IT-Firma ist einverstanden",
                "Bei personenbezogenen Daten: Datenschutzbeauftragter einbezogen, Eintrag im Verarbeitungsverzeichnis",
            ]),
            ("Programm", [
                "Keine Verbindung zu einer externen KI",
                "Keine unnötigen Verbindungen ins Internet",
                "Beim Programmieren nur erfundene Daten verwendet",
                "Mit falschen Eingaben getestet",
                "Code auf Schwachstellen geprüft",
            ]),
            ("Betrieb", [
                "Läuft auf einem Gerät in der Schule, im Unterrichtsnetz",
                "Von außen nicht erreichbar (vom Handy ohne Schul-WLAN getestet)",
                "Ändern nur mit persönlicher Anmeldung",
                "Standard-Passwörter geändert",
                "Sicherung eingerichtet und getestet",
                "Zuständige Person und Vertretung benannt",
                "Anleitung zum Neustarten und Abschalten abgelegt",
            ]),
        ],
        "notizen": 4,
        "notiz_titel": "Notizen (Standort, Gerät, letzte Aktualisierung)",
        "fuss": None,
        "datum_spalten": True,
    },
}


def rand(zelle, seite, farbe="808080", staerke="6"):
    tcPr = zelle._tc.get_or_add_tcPr()
    borders = tcPr.find(qn("w:tcBorders"))
    if borders is None:
        borders = OxmlElement("w:tcBorders")
        tcPr.append(borders)
    el = OxmlElement(f"w:{seite}")
    el.set(qn("w:val"), "single")
    el.set(qn("w:sz"), staerke)
    el.set(qn("w:color"), farbe)
    borders.append(el)


def breiten(tabelle, cms):
    tbl = tabelle._tbl
    tabelle.autofit = False
    tblPr = tbl.tblPr
    lay = OxmlElement("w:tblLayout"); lay.set(qn("w:type"), "fixed"); tblPr.append(lay)
    tw = OxmlElement("w:tblW"); tw.set(qn("w:w"), str(int(sum(cms)*567))); tw.set(qn("w:type"), "dxa")
    for old in tblPr.findall(qn("w:tblW")): tblPr.remove(old)
    tblPr.append(tw)
    grid = tbl.tblGrid
    for i, gc in enumerate(grid.findall(qn("w:gridCol"))):
        gc.set(qn("w:w"), str(int(cms[i]*567)))
    for row in tabelle.rows:
        for i, c in enumerate(row.cells):
            c.width = Cm(cms[i])


def keine_raender(tabelle):
    tblPr = tabelle._tbl.tblPr
    b = OxmlElement("w:tblBorders")
    for s in ("top", "left", "bottom", "right", "insideH", "insideV"):
        e = OxmlElement(f"w:{s}")
        e.set(qn("w:val"), "nil")
        b.append(e)
    tblPr.append(b)


def absatz(p, vor=0, nach=0):
    p.paragraph_format.space_before = Pt(vor)
    p.paragraph_format.space_after = Pt(nach)


def text(p, t, groesse=10.5, fett=False, farbe=None, kursiv=False, font=FONT):
    r = p.add_run(t)
    r.font.name = font
    r._element.rPr.rFonts.set(qn("w:eastAsia"), font)
    r.font.size = Pt(groesse)
    r.bold = fett
    r.italic = kursiv
    if farbe:
        r.font.color.rgb = RGBColor.from_string(farbe)
    return r


def zeilenhoehe(zeile, cm):
    trPr = zeile._tr.get_or_add_trPr()
    h = OxmlElement("w:trHeight")
    h.set(qn("w:val"), str(int(cm * 567)))
    h.set(qn("w:hRule"), "atLeast")
    trPr.append(h)


def zelle_unten(zelle):
    from docx.enum.table import WD_CELL_VERTICAL_ALIGNMENT
    zelle.vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.BOTTOM


def erzeuge(name, d, ziel):
    doc = Document()
    sec = doc.sections[0]
    sec.page_height, sec.page_width = Cm(29.7), Cm(21.0)
    sec.top_margin = sec.bottom_margin = Cm(1.0)
    sec.left_margin = sec.right_margin = Cm(1.8)
    st = doc.styles["Normal"]
    st.font.name = FONT
    st.font.size = Pt(10.5)

    p = doc.add_paragraph()
    absatz(p, 0, 8)
    text(p, d["titel"], 17, fett=True)
    if d.get("hinweis"):
        p = doc.add_paragraph()
        absatz(p, 0, 6)
        text(p, d["hinweis"], 9.5)

    breite = 21.0 - 3.6
    # Kopfzeile mit Schreiblinien
    kopf = d["kopf"]
    t = doc.add_table(rows=1, cols=len(kopf))
    keine_raender(t)
    t.alignment = WD_TABLE_ALIGNMENT.CENTER
    for i, k in enumerate(kopf):
        c = t.rows[0].cells[i]
        c.width = Cm(breite / len(kopf))
        rand(c, "bottom")
        pp = c.paragraphs[0]
        absatz(pp, 0, 1)
        text(pp, k + ":", 8.5, farbe="555555")
    zeilenhoehe(t.rows[0], 0.85)
    breiten(t, [breite/len(kopf)]*len(kopf))
    for c in t.rows[0].cells:
        zelle_unten(c)

    datum = d.get("datum_spalten")
    for gruppe, punkte in d["gruppen"]:
        p = doc.add_paragraph()
        absatz(p, 9, 2)
        text(p, gruppe, 11.5, fett=True)
        cols = 4 if datum else 3
        t = doc.add_table(rows=0, cols=cols)
        keine_raender(t)
        if datum:
            w = [0.8, 11.4, 3.0, 2.2]
        else:
            w = [0.7, 10.3, 6.4]
        if datum:
            # Spaltenköpfe
            r = t.add_row()
            for i, k in enumerate(["", "", "erledigt am", "Kürzel"]):
                r.cells[i].width = Cm(w[i])
                pp = r.cells[i].paragraphs[0]
                absatz(pp)
                text(pp, k, 8, farbe="777777")
        for punkt in punkte:
            r = t.add_row()
            zeilenhoehe(r, 0.6)
            for i in range(cols):
                r.cells[i].width = Cm(w[i])
                zelle_unten(r.cells[i])
            pp = r.cells[0].paragraphs[0]
            absatz(pp, 0, 1)
            text(pp, "\u2610", 11.5, font="Segoe UI Symbol")
            pp = r.cells[1].paragraphs[0]
            absatz(pp, 0, 2)
            text(pp, punkt, 10.5)
            for i in range(2, cols):
                rand(r.cells[i], "bottom", "B0B0B0", "4")
                if datum and i == 2:
                    pass
        breiten(t, w)

    p = doc.add_paragraph()
    absatz(p, 10, 2)
    text(p, d["notiz_titel"], 11.5, fett=True)
    if d.get("fuss"):
        text(p, "   " + d["fuss"], 8.5, kursiv=True, farbe="555555")
    t = doc.add_table(rows=d["notizen"], cols=1)
    keine_raender(t)
    for r in t.rows:
        zeilenhoehe(r, 0.7)
        r.cells[0].width = Cm(breite)
        rand(r.cells[0], "bottom", "B0B0B0", "4")
        absatz(r.cells[0].paragraphs[0])
    breiten(t, [breite])

    if False:
        p = doc.add_paragraph()
        absatz(p, 8, 0)
        text(p, d["fuss"], 8.5, kursiv=True, farbe="555555")

    p = doc.add_paragraph()
    absatz(p)
    p.paragraph_format.line_spacing = Pt(1)
    text(p, "", 1)
    doc.save(f"{ziel}/{name}.docx")


if __name__ == "__main__":
    ziel = sys.argv[1]
    for name, d in LISTEN.items():
        erzeuge(name, d, ziel)
