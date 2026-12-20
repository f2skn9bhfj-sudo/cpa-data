"""Génère l’index papier avec les données de l’application. Requiert ReportLab et Open Sans."""
import json
import os
from pathlib import Path

from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen.canvas import Canvas

DATA = Path(__file__).resolve().parents[1] / "data"
BASE = "https://f2skn9bhfj-sudo.github.io/cpa-data/"
FONT = Path(os.getenv("OPEN_SANS", "/usr/share/fonts/truetype/open-sans"))
for name in ("Regular", "Bold"):
    pdfmetrics.registerFont(TTFont(name, str(FONT / ("OpenSans-" + name + ".ttf"))))


def read(name):
    return json.loads((DATA / ("normes_" + name + ".json")).read_text(encoding="utf-8"))


audit, workshop, tasks = map(read, ("audit", "atelier", "cas_livre"))
sections = {s[0]: s for s in audit["msa"]["sec"]}
norms = {n["id"]: n for n in audit["norms"]}
offset = audit["meta"]["msa"]["offset"]
tables, balance = workshop["tables"], workshop["balance"]
assert len(tables) == 82 and len(balance) == 25 and len(tasks) == 107
w, h = A4
pdf = Canvas(str(DATA / "guide-tableaux-bilan.pdf"), pagesize=A4, invariant=1)
pdf.setTitle("Repères du MSA 2024 | 82 tableaux et 25 postes du bilan")
pdf.setAuthor("Swiss CPA")
ink, soft, green, blue = "#112C44", "#455C70", "#00634F", "#3549A2"
l, r = 28, w - 28


def box(x, y, width, height, color):
    pdf.setFillColor(HexColor(color))
    pdf.rect(x, h - y - height, width, height, fill=1, stroke=0)


def text(x, y, value, size=9.8, color=ink, bold=False, limit=None):
    face = "Bold" if bold else "Regular"
    if limit:
        size = min(size, limit * 1000 / pdfmetrics.stringWidth(value, face, 1000))
        assert size >= 8.25, (value, size)
    pdf.setFillColor(HexColor(color))
    pdf.setFont(face, size)
    pdf.drawString(x, h - y, value)


def span(a, b):
    return str(a) if a == b else f"{a}–{b}"


def anchor(key):
    if ":" not in key:
        return ("Manuel", "—") if key == "MSA" else (key, "—")
    name, par = key.split(":")
    n = norms[name]
    p = next(row[1] for row in n["par"] if row[0] == par)
    return f"{n['code']}  § {par}", str(p)


def sheet(no, title, subtitle, rows, plain):
    bal = no == 4
    color = green if bal else blue
    pdf.bookmarkPage("p" + str(no))
    pdf.addOutlineEntry(title, "p" + str(no))
    box(l, 27, 4, 45, color)
    text(42, 37, "SWISS CPA    /    REPÈRES PAPIER                                     MSA 2024    +    NA-CH 09/2026", 9, color, True)
    text(536, 37, f"{no} / 4", 10, soft, True)
    text(42, 65, title, 20, ink, True, 510)
    text(l, 93, subtitle, 10.2, soft, limit=r-l)
    box(l, 108, r-l, 23, ink)
    xs = [l+7, 70, 293, 361, 428 if bal else 515]
    names = ["Poste" if bal else "Nº", "Sujet à retrouver", "MSA · p.", "Nm" if bal else "Texte à consulter", "Texte à consulter" if bal else "PDF¹"]
    for x, label in zip(xs, names):
        text(x, 123, label, 8.9, "#FFFFFF", True)
    line = 596 / len(rows)
    for j, item in enumerate(rows):
        y = 131 + line*j
        if not j % 2:
            box(l, y, r-l, line, "#F0F5F8")
        key = str(item["id"])
        t = tasks[key]
        ref, p = anchor(t["ref"])
        if bal:
            s = sections[item["sec"]]
            start, end = s[3]-offset, t["end"]
            cells = [key, t["topic"], span(start, end), span(s[5], s[6]), ref]
            path = "poste-" + key
        else:
            cells = ["T"+key, t["topic"], span(item["start"], item["end"]), ref, p]
            path = "tableau-" + key
        for i, value in enumerate(cells):
            limit = (xs+[r])[i+1] - xs[i] - 6
            text(xs[i], y+line/2+3.4, value, 9.65 if i < 3 else 9.15,
                 (color, ink, green, ink, ink if bal else soft)[i], i in (0, 2), limit)
        pdf.linkURL(BASE + "#" + path, (l, h-y-line, r, h-y), relative=0, thickness=0)
    box(l, 728, r-l, 1, "#A4B5C0")
    text(l, 751, plain, 9.5, ink, True, r-l)
    note = ("Nm = numéro en marge de la partie III. Les postes suivent la section III.4.9 du MSA."
            if bal else "¹ PDF = page du recueil NA-CH 09/2026. « Manuel » renvoie au MSA. CO = Code des obligations.")
    text(l, 770, note, 9.1, soft, limit=r-l)
    text(l, 786, "MSA = pages imprimées. Pour le PDF du MSA, ajouter 37. Les références sont des pistes pour les cas.", 9.1, soft, limit=r-l)
    text(l, 808, "Dans le PDF, cliquer sur une ligne ouvre sa fiche. Pour s’entraîner, ouvrir la série mixte.", 9.1, color, True, r-l)
    pdf.linkURL(BASE + "#cas-livre", (l,h-814,r,h-795), relative=0, thickness=0)
    pdf.showPage()


sheet(1, "Du mandat à la planification", "T1–5   Mandat      /      T6–15   Indépendance et qualité      /      T16–28   Risques, seuils et SCI", tables[:28],
      "À retrouver en 30 secondes    •    Quelle différence entre seuil global et seuil de travail ?")
sheet(2, "Des risques aux difficultés financières", "T29–36   Fraude et informatique      /      T37–51   Tests et sondages      /      T52–56   Continuité et alertes", tables[28:56],
      "À retrouver en 30 secondes    •    Quel tableau permet de refaire un tirage MUS ?")
sheet(3, "De la clôture au rapport de groupe", "T57–62   Clôture      /      T63–74   SCI et affectation      /      T75–79   Rapports      /      T80–82   Groupe", tables[56:],
      "À retrouver en 30 secondes    •    Où distinguer anomalie établie et preuve manquante ?")
sheet(4, "Les 25 postes du bilan", "1   Actif      /      2   Dettes et provisions      /      3   Capitaux propres      •      MSA, partie III, pages 298 à 317", balance,
      "À retrouver en 30 secondes    •    Quel test permet de repérer une dette fournisseur oubliée ?")
pdf.save()
