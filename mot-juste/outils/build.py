#!/usr/bin/env python3
"""Assemble le site « Mot juste ».

    python3 outils/build.py            vérifie contenu/*.txt, écrit data.json, met les versions à jour
    python3 outils/build.py --verifier vérifie seulement, n'écrit rien

Le contenu vit dans contenu/*.txt (format rappelé en tête de chaque fichier).
Ne jamais modifier data.json à la main : il est entièrement regénéré.
"""
import difflib
import hashlib
import json
import re
import sys
import unicodedata
from pathlib import Path

RACINE = Path(__file__).resolve().parent.parent
CONTENU = RACINE / "contenu"

# Ordre des chapitres dans le site. Un chapitre oublié ici, ou inconnu, arrête tout.
SECTIONS = [
    ("mots", "Mots", "Words", [
        ("Audit", ["planifier", "risques", "controles", "travaux", "anomalies", "estimations",
                   "fraude", "rapport", "dossier", "suisse"]),
        ("Compta et finance", ["cloture", "normes", "actifs", "passifs", "resultat", "tresorerie",
                               "groupe", "impots", "salaires"]),
        ("Le monde du client", ["branches", "clients", "economie", "durabilite", "droit"]),
        ("Vie professionnelle", ["verbes", "remplacer", "phrasal", "adjectifs", "adverbes", "reunions",
                                 "delais", "projets", "problemes", "negocier", "equipe", "carriere",
                                 "tech", "jargon", "sigles"]),
    ]),
    ("phrases", "Phrases", "Sentences", [
        ("Parler et réagir", ["avis", "nuancer", "desaccord", "demander", "relancer", "proposer", "probleme"]),
        ("Raisonner", ["causes", "consequences", "opposer", "conditions", "comparer", "chiffres", "temps"]),
        ("Mener, conclure, rédiger", ["entretien", "animer", "conclure", "constat", "emphase"]),
        ("Assembler", ["liaisons", "collocations"]),
    ]),
    ("pieges", "Pièges", "Traps", [
        ("", ["faux-amis", "prepositions", "fautes", "paires", "uk-us", "prononciation", "corrections"]),
    ]),
]

NATURES = {"adj", "adv", "n", "v", "plur"}
PREFIXES = {"mots": "m", "remplacer": "r", "sigles": "s", "phrases": "p", "collocations": "c",
            "faux-amis": "f", "prepositions": "pr", "fautes": "e", "paires": "d",
            "prononciation": "o", "uk-us": "u", "corrections": "x"}

erreurs, alertes = [], []


def erreur(ou, msg):
    erreurs.append(f"{ou}: {msg}")


def alerte(ou, msg):
    alertes.append(f"{ou}: {msg}")


# ---------------------------------------------------------------- typographie

NBSP, FINE = "\u00a0", "\u202f"
MOIS = "January|February|March|April|May|June|July|August|September|October|November|December"


def en(s):
    """Typographie anglaise : apostrophes et guillemets courbes, chiffres insécables."""
    s = s.replace("...", "…").replace(" ; ", "; ")
    s = re.sub(r'(^|[\s(\[{*>])"', r"\1“", s).replace('"', "”")
    s = re.sub(r"(^|[\s(\[{*“])'(?=\w[^']*'(?:\W|$))", r"\1‘", s).replace("'", "’")
    s = re.sub(r"\b(CHF|EUR|USD|GBP) (?=\d)", r"\1" + NBSP, s)
    s = re.sub(rf"(\d) (?={MOIS})", r"\1" + NBSP, s)
    s = re.sub(rf"\b({MOIS}) (?=\d)", r"\1" + NBSP, s)
    s = re.sub(r"\b(Note|Article|page|Level|Stage|No\.) (?=\d)", r"\1" + NBSP, s)
    s = re.sub(r"(\d) (?=(million|billion|per cent)\b)", r"\1" + NBSP, s)
    return s


def _fr(s):
    s = s.replace("...", "…").replace("'", "’")
    s = s.replace("« ", "«" + NBSP).replace(" »", NBSP + "»")
    s = s.replace(" :", NBSP + ":").replace(" …", NBSP + "…")
    s = re.sub(r" ([;?!])", FINE + r"\1", s)
    s = re.sub(r"(\d) %", r"\1" + NBSP + "%", s)
    s = re.sub(r"\b(CHF) (?=\d)", r"\1" + NBSP, s)
    return s


def fr(s):
    """Typographie française ; ce qui est entre *…* est de l'anglais."""
    return "".join("*" + en(p[1:-1]) + "*" if p.startswith("*") and p.endswith("*") and len(p) > 2 else _fr(p)
                   for p in re.split(r"(\*[^*]+\*)", s))


def slug(s):
    s = unicodedata.normalize("NFD", s.lower())
    s = "".join(c for c in s if not unicodedata.combining(c))
    s = s.replace("ø", "").replace("&", " and ")
    return re.sub(r"[^a-z0-9]+", "-", s.replace("'", "").replace("’", "")).strip("-")


def controle_balises(ou, *champs):
    for c in champs:
        if not c:
            continue
        if "**" in c:
            erreur(ou, f"double étoile : {c}")
        if c.count("*") % 2:
            erreur(ou, f"étoile non fermée : {c}")
        if c.count("{") != c.count("}"):
            erreur(ou, f"accolade non fermée : {c}")
        if c.count("«") != c.count("»"):
            erreur(ou, f"guillemet non fermé : {c}")
        if "|" in c:
            erreur(ou, f"barre en trop : {c}")
        if re.search(r"  +", c):
            erreur(ou, f"double espace : {c}")


def champs(ligne):
    return [c.strip() for c in re.split(r"(?<!\\)\|", ligne)]


def mots_cles(c):
    """Sépare « k: … » (mots-clés pour la recherche, jamais affichés) des autres champs."""
    k = next((x[2:].strip() for x in c if x.startswith("k:")), "")
    return [x for x in c if not x.startswith("k:")], k


# ---------------------------------------------------------------- lecture

def lire():
    """Renvoie {id: {id, type, t, e, a (aperçu, facultatif), lignes: [(ou, texte)]}}."""
    chapitres = {}
    for f in sorted(CONTENU.glob("*.txt")):
        courant = None
        for n, brut in enumerate(f.read_text(encoding="utf-8").splitlines(), 1):
            ligne, ou = brut.strip(), f"{f.name}:{n}"
            if ligne.startswith("//"):
                continue
            m = re.match(r"^# (.+)$", ligne)
            if m:
                c = champs(m.group(1))
                if len(c) not in (4, 5) or c[1] not in PREFIXES:
                    erreur(ou, f"en-tête de chapitre illisible : {ligne}")
                    courant = None
                    continue
                if c[0] in chapitres:
                    erreur(ou, f"chapitre en double : {c[0]}")
                courant = chapitres[c[0]] = {"id": c[0], "type": c[1], "t": fr(c[2]), "e": en(c[3]), "lignes": []}
                if len(c) == 5:
                    courant["a"] = fr(c[4])
                continue
            if courant is None:
                if ligne:
                    erreur(ou, "ligne hors chapitre")
                continue
            courant["lignes"].append((ou, ligne))
    return chapitres


def exemple(ou, texte, marque="*"):
    if not texte:
        return ""
    controle_balises(ou, texte)
    if marque and marque not in texte:
        alerte(ou, f"rien n'est mis en valeur dans l'exemple : {texte}")
    if not re.search(r"[.!?…][\"”')]?[*}]?$", texte):
        alerte(ou, f"exemple sans ponctuation finale : {texte}")
    return en(texte)


def lire_mot(ou, ligne):
    c, k = mots_cles(champs(ligne))
    if not 2 <= len(c) <= 4:
        erreur(ou, f"{len(c)} champs au lieu de 2 à 4 : {ligne}")
        return None
    tete, nature = c[0], ""
    m = re.match(r"^(.*) \[(.+)\]$", tete)
    if m:
        tete, nature = m.group(1), m.group(2)
        if set(nature.split(", ")) - NATURES:
            erreur(ou, f"nature inconnue : {nature}")
    if not tete or not c[1]:
        erreur(ou, f"champ vide : {ligne}")
    controle_balises(ou, tete, c[1], c[3] if len(c) > 3 else "")
    it = {"en": en(tete), "fr": fr(c[1])}
    if nature:
        it["n"] = nature
    if len(c) > 2 and c[2]:
        it["x"] = exemple(ou, c[2])
    else:
        alerte(ou, f"pas d'exemple : {tete}")
    if len(c) > 3 and c[3]:
        it["o"] = fr(c[3])
    if k:
        it["k"] = k
    it["_id"] = re.sub(r"\{[^}]*\}", "", tete)
    return it


def lire_remplacer(ou, ligne):
    c, k = mots_cles(champs(ligne))
    if len(c) != 3:
        erreur(ou, f"{len(c)} champs au lieu de 3 : {ligne}")
        return None
    alt = []
    for a in c[1].split(" ; "):
        mot, _, glose = a.partition("=")
        alt.append([en(mot.strip()), fr(glose.strip())] if glose else [en(mot.strip())])
    controle_balises(ou, *c)
    return {"en": en(c[0]), "a": alt, "x": exemple(ou, c[2]), "_id": c[0], **({"k": k} if k else {})}


def lire_sigle(ou, ligne):
    c = champs(ligne)
    if not 3 <= len(c) <= 4:
        erreur(ou, f"{len(c)} champs au lieu de 3 ou 4 : {ligne}")
        return None
    controle_balises(ou, *c)
    it = {"en": en(c[0]), "f": en(c[1]), "fr": fr(c[2]), "_id": c[0]}
    if len(c) > 3:
        it["o"] = fr(c[3])
    return it


def lire_faux_ami(ou, ligne):
    c, k = mots_cles(champs(ligne))
    if not 5 <= len(c) <= 6:
        erreur(ou, f"{len(c)} champs au lieu de 5 ou 6 : {ligne}")
        return None
    controle_balises(ou, *c)
    it = {"en": en(c[0]), "fr": fr(c[1]), "m": fr(c[2]), "j": en(c[3]), "x": exemple(ou, c[4]), "_id": c[0]}
    if len(c) > 5 and c[5]:
        it["o"] = fr(c[5])
    if k:
        it["k"] = k
    return it


def lire_preposition(ou, ligne):
    c = champs(ligne)
    if not 3 <= len(c) <= 5:
        erreur(ou, f"{len(c)} champs au lieu de 3 à 5 : {ligne}")
        return None
    controle_balises(ou, *c)
    if "{" not in c[0]:
        erreur(ou, f"préposition à mettre entre accolades : {c[0]}")
    it = {"en": en(c[0]), "fr": fr(c[1]), "x": exemple(ou, c[2]), "_id": c[0]}
    if len(c) > 3 and c[3]:
        it["w"] = en(c[3])
    if len(c) > 4 and c[4]:
        it["o"] = fr(c[4])
    return it


def jetons(s):
    return re.findall(r"\S+", s)


def differences(faux, juste):
    """« I am agree. », « I agree. » → « I [am>] agree. » (mot à mot)."""
    a, b = jetons(faux), jetons(juste)
    out = []
    for op, i1, i2, j1, j2 in difflib.SequenceMatcher(None, a, b, autojunk=False).get_opcodes():
        x, y = " ".join(a[i1:i2]), " ".join(b[j1:j2])
        out.append(x if op == "equal" else f"[{x}>{y}]")
    return " ".join(out)


def lire_faute(ou, ligne):
    c = champs(ligne)
    if len(c) != 3:
        erreur(ou, f"{len(c)} champs au lieu de 3 : {ligne}")
        return None
    controle_balises(ou, *c)
    # « [a>b] » écrit à la main dans la deuxième colonne : on le garde tel quel.
    if "[" in c[1]:
        d = c[1]
        juste = re.sub(r"\[([^\]>]*)>([^\]]*)\]", r"\2", d)
        faux = re.sub(r"\[([^\]>]*)>([^\]]*)\]", r"\1", d)
        if re.sub(r"\s+", " ", faux).strip() != c[0]:
            erreur(ou, f"la correction ne part pas de la phrase fautive : {faux!r} ≠ {c[0]!r}")
    else:
        d, juste = differences(c[0], c[1]), c[1]
    return {"d": en(d), "o": fr(c[2]), "_id": " ".join(jetons(re.sub(r"\s+", " ", juste))[:7])}


def lire_correction(ou, ligne):
    c = champs(ligne)
    if len(c) != 2 or "[" not in c[0]:
        erreur(ou, f"correction illisible : {ligne}")
        return None
    controle_balises(ou, *c)
    if re.sub(r"\[[^\[\]>]*>[^\[\]>]*\]", "", c[0]).count("[") or c[0].count("[") != c[0].count(">"):
        erreur(ou, f"crochets mal formés : {c[0]}")
    juste = re.sub(r"\[([^\]>]*)>([^\]]*)\]", r"\2", c[0])
    return {"d": en(c[0]), "o": fr(c[1]), "_id": " ".join(jetons(juste)[:7])}


def lire_prononciation(ou, ligne):
    c = champs(ligne)
    if not 3 <= len(c) <= 4:
        erreur(ou, f"{len(c)} champs au lieu de 3 ou 4 : {ligne}")
        return None
    controle_balises(ou, *c)
    if not re.match(r"^/[^/]+/(, /[^/]+/)*$", c[1]):
        erreur(ou, f"transcription illisible : {c[1]}")
    it = {"en": en(c[0]), "p": c[1], "o": fr(c[2]), "_id": c[0]}
    if len(c) > 3:
        it["t"] = en(c[3])
    return it


def lire_uk_us(ou, ligne):
    c = champs(ligne)
    if not 3 <= len(c) <= 4:
        erreur(ou, f"{len(c)} champs au lieu de 3 ou 4 : {ligne}")
        return None
    controle_balises(ou, *c)
    it = {"en": en(c[0]), "u": en(c[1]), "fr": fr(c[2]), "_id": c[0]}
    if len(c) > 3:
        it["o"] = fr(c[3])
    return it


PAR_LIGNE = {"mots": lire_mot, "remplacer": lire_remplacer, "sigles": lire_sigle, "faux-amis": lire_faux_ami,
             "prepositions": lire_preposition, "fautes": lire_faute, "corrections": lire_correction,
             "prononciation": lire_prononciation, "uk-us": lire_uk_us}


def lire_blocs(ch):
    """Phrases, collocations et paires : un bloc commence par « = »."""
    sortie, it = [], None
    for ou, ligne in ch["lignes"]:
        if not ligne:
            continue
        if ligne.startswith("## "):
            sortie.append({"h": fr(ligne[3:].strip())})
            it = None
            continue
        signe, reste = ligne[0], ligne[1:].strip()
        if signe == "=":
            it = {"_ou": ou, "_id": re.sub(r"\{[^}]*\}", "", reste)}
            controle_balises(ou, *champs(reste))
            if ch["type"] == "collocations":
                c = champs(reste)
                if len(c) != 2:
                    erreur(ou, f"nom | français attendu : {ligne}")
                    continue
                it.update(en=en(c[0]), fr=fr(c[1]), c=[], x=[], _id=c[0])
            elif ch["type"] == "paires":
                it.update(en=en(reste), l=[])
            else:
                it.update(en=slots(reste), x=[])
            sortie.append(it)
            continue
        if it is None:
            erreur(ou, f"ligne hors bloc : {ligne}")
            continue
        if signe == "!":
            controle_balises(ou, reste)
            it["o"] = (it["o"] + " " if "o" in it else "") + fr(reste)
        elif signe == ">":
            it["x"].append(exemple(ou, reste, "{" if ch["type"] == "phrases" else "*"))
        elif signe == "~" and ch["type"] == "phrases":
            controle_balises(ou, reste)
            it["fr"] = fr(reste)
        elif signe == "@" and ch["type"] == "phrases":
            if reste not in ("écrit", "oral"):
                erreur(ou, f"registre inconnu : {reste}")
            it["r"] = reste
        elif signe == "-" and ch["type"] == "paires":
            c = champs(reste)
            if len(c) != 3:
                erreur(ou, f"mot | sens | exemple attendu : {ligne}")
                continue
            controle_balises(ou, *c)
            m = re.match(r"^(.*) \[(.+)\]$", c[0])
            mot, nature = (m.group(1), m.group(2)) if m else (c[0], "")
            it["l"].append([en(mot), fr(c[1]), exemple(ou, c[2])] + ([nature] if nature else []))
        elif ch["type"] == "collocations" and "{}" in ligne and " : " in ligne:
            cadre, _, mots = ligne.partition(" : ")
            lst = []
            for a in mots.split(" ; "):
                mot, _, glose = a.partition("=")
                if not mot.strip():
                    erreur(ou, f"collocation vide : {ligne}")
                lst.append([en(mot.strip()), fr(glose.strip())] if glose else [en(mot.strip())])
            it["c"].append([en(cadre.strip()), lst])
        else:
            erreur(ou, f"ligne incomprise : {ligne}")
    for it in sortie:
        if "h" in it:
            continue
        ou = it.pop("_ou")
        if ch["type"] == "phrases" and (not it.get("fr") or not it["x"]):
            erreur(ou, f"traduction ou exemple manquant : {it['en']}")
        if ch["type"] == "collocations" and not it["c"]:
            erreur(ou, f"aucune collocation : {it['en']}")
        if ch["type"] == "paires" and len(it["l"]) < 2:
            erreur(ou, f"paire incomplète : {it['en']}")
    return sortie


def slots(s):
    """Dans une structure, ce qui est entre accolades est en français."""
    return "".join("{" + _fr(p[1:-1]) + "}" if p.startswith("{") else en(p) for p in re.split(r"(\{[^}]*\})", s))


def lire_chapitre(ch):
    if ch["type"] in ("phrases", "collocations", "paires"):
        return lire_blocs(ch), []
    sortie, bases, en_bases = [], [], False
    for ou, ligne in ch["lignes"]:
        if not ligne:
            continue
        if ligne.startswith("## "):
            (bases if en_bases else sortie).append({"h": fr(ligne[3:].strip())})
        elif ligne == "-- bases":
            en_bases = True
        elif en_bases:
            c, k = mots_cles(champs(ligne))
            if len(c) != 2 or not all(c):
                erreur(ou, f"base illisible : {ligne}")
                continue
            controle_balises(ou, *c)
            bases.append({"en": en(c[0]), "fr": fr(c[1]), "_id": c[0], **({"k": k} if k else {})})
        else:
            it = PAR_LIGNE[ch["type"]](ou, ligne)
            if it:
                if ch["type"] == "mots" and "{" in it["en"]:
                    it["en"] = slots(champs(ligne)[0].split(" [")[0])
                sortie.append(it)
    return sortie, bases


# ---------------------------------------------------------------- assemblage

def cle_mot(s):
    """Forme de comparaison : « to scope out » = « scope out », sans accolades ni parenthèses."""
    s = re.sub(r"\{[^}]*\}|\([^)]*\)", " ", s.lower().replace("’", "'"))
    s = re.sub(r"^(to|a|an|the) ", "", s.strip())
    return re.sub(r"\s+", " ", s).strip()


def assembler():
    chapitres = lire()
    connus = [c for _, _, _, groupes in SECTIONS for _, l in groupes for c in l]
    for c in connus:
        if c not in chapitres:
            erreur("SECTIONS", f"chapitre absent des fichiers : {c}")
    for c in chapitres:
        if c not in connus:
            erreur("SECTIONS", f"chapitre à placer dans SECTIONS : {c}")

    data = {"s": [], "c": {}}
    ids, tetes = {}, {}
    for sid, st, se, groupes in SECTIONS:
        data["s"].append({"i": sid, "t": st, "e": se, "g": [{"t": fr(gt), "c": gl} for gt, gl in groupes]})
        for _, liste in groupes:
            for cid in liste:
                ch = chapitres.get(cid)
                if not ch:
                    continue
                items, bases = lire_chapitre(ch)
                for it in items:
                    if "h" in it:
                        continue
                    i = f"{PREFIXES[ch['type']]}-{slug(it.pop('_id'))}"
                    if i in ids and ch["type"] == "phrases":
                        i += "-" + slug(re.findall(r"\{([^}]*)\}", it["en"])[-1])
                    if i in ids:
                        erreur(cid, f"identifiant en double avec « {ids[i]} » : {i}")
                    ids[i] = cid
                    it["i"] = i
                    if ch["type"] == "mots":
                        tetes.setdefault(cle_mot(it["en"]), []).append(cid)
                for b in bases:
                    if "h" in b:
                        continue
                    b["i"] = "b-" + slug(b.pop("_id"))
                    if b["i"] in ids:
                        erreur(cid, f"base en double avec « {ids[b['i']]} » : {b['i']}")
                    ids[b["i"]] = cid
                    tetes.setdefault(cle_mot(b["en"]), []).append(cid + " (bases)")
                out = {"y": ch["type"], "t": ch["t"], "e": ch["e"], "s": sid, "l": items}
                if "a" in ch:
                    out["a"] = ch["a"]
                if bases:
                    out["b"] = bases
                data["c"][cid] = out
    for t, ou in sorted(tetes.items()):
        if len(ou) > 1:
            alerte("doublon", f"{t} : {', '.join(ou)}")

    # La prononciation du chapitre dédié est reprise partout où le mot revient.
    api = {}
    if "prononciation" in data["c"]:
        for it in data["c"]["prononciation"]["l"]:
            if "p" in it and "," not in it["p"]:
                api[cle_mot(it["en"])] = it["p"]
    n = 0
    for c in data["c"].values():
        if c["y"] in ("mots", "faux-amis"):
            for it in c["l"]:
                p = api.get(cle_mot(it["en"])) if "en" in it else None
                if p:
                    it["p"] = p
                    n += 1
    data["_api"] = n
    return data


def compter(data):
    n = {}
    for c in data["c"].values():
        n[c["y"]] = n.get(c["y"], 0) + sum(1 for i in c["l"] if "h" not in i)
        n["bases"] = n.get("bases", 0) + sum(1 for i in c.get("b", []) if "h" not in i)
    return n


# ---------------------------------------------------------------- version et fichiers

PUBLIES = ["index.html", "style.css", "app.js", "data.json", "manifest.webmanifest", "sw.js"]


def version():
    h = hashlib.sha256()
    for nom in PUBLIES + sorted(str(p.relative_to(RACINE)) for d in ("fonts", "icons")
                                for p in (RACINE / d).glob("*") if p.is_file()):
        p = RACINE / nom
        if not p.exists():
            continue
        b = p.read_bytes()
        if nom in ("index.html", "sw.js"):
            b = re.sub(rb"(\?v=|data-v=\"|const V = ')[0-9a-f]+", rb"\1", b)
        h.update(nom.encode() + b"\0" + b)
    return h.hexdigest()[:10]


def tamponner(v):
    for nom in ("index.html", "sw.js"):
        p = RACINE / nom
        if p.exists():
            s = p.read_text(encoding="utf-8")
            s2 = re.sub(r"(\?v=|data-v=\"|const V = ')[0-9a-f]+", rf"\g<1>{v}", s)
            if s2 != s:
                p.write_text(s2, encoding="utf-8")


def main():
    verifier = "--verifier" in sys.argv
    data = assembler()
    data.pop("_api")
    for a in alertes:
        print("  à voir  ", a)
    for e in erreurs:
        print("  ERREUR  ", e)
    n = compter(data)
    print(" · ".join(f"{v} {k}" for k, v in n.items()), "· total", sum(v for k, v in n.items()))
    if erreurs:
        sys.exit(f"{len(erreurs)} erreur(s) : rien n'a été écrit.")
    if verifier:
        return
    (RACINE / "data.json").write_text(json.dumps(data, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    v = version()
    tamponner(v)
    print(f"data.json : {(RACINE / 'data.json').stat().st_size // 1024} Ko · version {v}")


if __name__ == "__main__":
    main()
