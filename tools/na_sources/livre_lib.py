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
