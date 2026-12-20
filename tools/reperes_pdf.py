"""Regénère data/reperes-audit.pdf à partir des seuls index publics.

Nécessite ReportLab. Définir OPEN_SANS si les polices sont ailleurs.
"""
import json
import os
from pathlib import Path

from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen.canvas import Canvas

DATA = Path(__file__).resolve().parents[1] / "data"
fonts = Path(os.getenv("OPEN_SANS", "/usr/share/fonts/truetype/open-sans"))
for name in ("Regular", "Bold"):
    pdfmetrics.registerFont(TTFont(name, str(fonts / f"OpenSans-{name}.ttf")))

a = json.loads((DATA / "normes_audit.json").read_text(encoding="utf8"))
cases = json.loads((DATA / "normes_reperes.json").read_text(encoding="utf8"))
sections = {s[0]: s for s in a["msa"]["sec"]}
norms = {n["id"]: n for n in a["norms"]}
tables = {t[0]: t[2] for t in a["msa"]["tab"]}
groups = list(dict.fromkeys(c["group"] for c in cases))
assert len(groups) == 6 and len(cases) == 48
ink, blue, green, grey = "#162B44", "#344FA5", "#046650", "#405977"
w, h = A4
pdf = Canvas(str(DATA / "reperes-audit.pdf"), pagesize=A4, invariant=1)
pdf.setTitle("Repères papier | NA-CH 09-2026 et MSA 2024")
pdf.setAuthor("Swiss CPA")
pdf.setSubject("Révision du contrôle ordinaire · 48 situations")


def label(x, y, s, size=9, color=ink, bold=False, width=None):
    font = "Bold" if bold else "Regular"
    if width:
        size = min(size, size * width / pdfmetrics.stringWidth(s, font, size))
        assert size >= 8, (s, size)
    pdf.setFillColor(HexColor(color))
    pdf.setFont(font, size)
    pdf.drawString(x, h - y, s)


def band(y, depth, color):
    pdf.setFillColor(HexColor(color))
    pdf.rect(29, h-y-depth, w-58, depth, stroke=0, fill=1)


for page, title in enumerate(("Du mandat aux preuves", "Des alertes au rapport")):
    label(31, 33, "SWISS CPA     /     RÉVISION DU CONTRÔLE ORDINAIRE", 9, blue, True)
    label(524, 33, f"0{page+1} / 02", 9, grey, True)
    label(30, 64, title, 23, ink, True)
    label(31, 84, "NA-CH 09-2026 · cherche la norme puis le paragraphe.   MSA 2024 · utilise la page imprimée.", 9.7, grey)
    label(31, 99, "Les numéros marginaux (Nm) repartent à 1 dans chaque partie. La dernière colonne indique le tableau et sa page.", 9, grey, width=535)
    for i, group in enumerate(groups[page*3:page*3+3]):
        top = 115 + 218*i
        band(top, 23, ink)
        label(37, top+15.5, f"{page*3+i+1:02}    {group}", 10.5, "#FFFFFF", True)
        line = top+38
        for x, t, color in [(37,"SITUATION",grey),(206,"NA-CH  /  §",blue),(309,"MSA",green),
                            (349,"SECTION",green),(424,"Nm",green),(498,"TAB. / PAGE",grey)]:
            label(x,line,t,8,color,True)
        rows = [c for c in cases if c["group"] == group]
        assert len(rows) == 8
        for j, c in enumerate(rows):
            n, s = norms[c["norm"]], sections[c["sec"]]
            assert any(p[0] == c["par"] for p in n["par"])
            line = top+58+j*20
            if j % 2 == 0:
                band(line-14,20,"#EFF4F9")
            label(37,line,c["title"],9.2,ink,False,165)
            label(206,line,n["code"]+" § "+c["par"],9,blue,True,99)
            label(309,line,"p. "+str(s[3]-a["meta"]["msa"]["offset"]),9,green,True)
            label(349,line,c["sec"],8.6,ink)
            label(424,line,str(s[5]) + (f"–{s[6]}" if s[6] != s[5] else ""),8.6,ink)
            tab = c["table"]
            label(498,line,f"{tab} / p. {tables[tab]}" if tab else "–",8.5,grey)
    band(778, 1, "#BDCBD8")
    label(31,795, ("Exercice   ·   Masque les références, retrouve les deux passages et explique la démarche à voix haute."
                   if page == 0 else "Audit de groupe   ·   Le MSA IV.1.3 décrit l’ancienne édition. Relis ISA-CH 600 révisée pour les exigences."), 8.9, ink, True, 534)
    label(31,812,"Support personnel de révision. Vérifie les consignes de ta session avant d’emporter une fiche ou d’annoter tes livres.",8.3,grey,width=535)
    pdf.showPage()
pdf.save()
