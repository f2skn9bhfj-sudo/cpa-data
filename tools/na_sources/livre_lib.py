# Résumés « livre » (vue 📕 Livres résumés de la page NA-CH & MSA) — rédigés en mots propres,
# aucun texte de la NA-CH ni du MSA. Même markdown léger que cours_lib.py ; « § 12 » devient un
# bouton qui ouvre la norme à ce paragraphe ; renvois [[msa:III.3.5]] / [[nach:isa320:A8]].
#
# norm(id, (préfixe de titre, md), …) : chaque préfixe est cherché dans le sommaire de la norme
# (data/normes_audit.json, n.h), dans l'ordre, et le résumé s'affiche sous ce titre.
# msa(section, md) : résumé d'une section du MSA que les leçons (cours_msa*.py) ne couvrent pas.
import textwrap
N = {}
M = {}


def norm(id, *items):
    assert id not in N, 'doublon ' + id
    N[id] = [(p, textwrap.dedent(md).strip('\n')) for p, md in items]


def msa(sec, md):
    assert sec not in M, 'doublon ' + sec
    M[sec] = textwrap.dedent(md).strip('\n')

# Couche « examen » affichée autour du résumé : à retenir, pièges, chiffres, quiz flash.
X = {}    # norme NA-CH
MX = {}   # chapitre du MSA (complète les leçons)


def _ex(retenir, pieges, chiffres, quiz):
    return {'retenir': list(retenir), 'pieges': list(pieges), 'chiffres': list(chiffres), 'quiz': [list(q) for q in quiz]}


def exam(id, retenir=(), pieges=(), chiffres=(), quiz=()):
    assert id not in X, 'doublon examen ' + id
    X[id] = _ex(retenir, pieges, chiffres, quiz)


def msax(ch, retenir=(), pieges=(), chiffres=(), quiz=()):
    assert ch not in MX, 'doublon examen MSA ' + ch
    MX[ch] = _ex(retenir, pieges, chiffres, quiz)

# Résumés complémentaires des modalités d'application (titres de niveau 2 après « Modalités… »).
AP = {}


def app(id, *items):
    AP.setdefault(id, []).extend((p, textwrap.dedent(md).strip('\n')) for p, md in items)

# Résumés des annexes des normes (n.ann : [n°, titre, page, y]).
AN = {}


def annexe(id, k, md):
    AN.setdefault(id, {})[str(k)] = textwrap.dedent(md).strip('\n')
