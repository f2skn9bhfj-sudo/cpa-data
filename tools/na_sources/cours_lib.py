# Bibliothèque de saisie des cours (rédigés en mots propres ; aucun texte du MSA / de la NA-CH).
# Markdown léger : **gras**, *italique*, listes « - » / « 1. », tableaux « | a | b | » (2e ligne |---|),
# encadrés en début de ligne « ⚠️ » (piège), « 💡 » (astuce), « 📌 » (à retenir), « 🧮 » (exemple chiffré),
# renvois [[msa:III.3.5]] (section du MSA), [[nach:isa320:A8]] (paragraphe NA-CH), [[nach:nas290]] (fiche).
import textwrap
L = []


def B(h, sec, md):
    return {'h': h, 'sec': sec, 'md': textwrap.dedent(md).strip('\n')}


def les(id, part, t, secs, tldr, blocks, retenir, pieges, chiffres=None, quiz=None):
    assert id.startswith('msa-') or id.startswith('nach-'), id
    L.append({'id': id, 'part': part, 't': t, 'secs': secs, 'tldr': textwrap.dedent(tldr).strip(),
              'blocks': blocks, 'chiffres': chiffres or [], 'retenir': retenir, 'pieges': pieges,
              'quiz': quiz or []})
