# Petite bibliothèque de saisie des QCM (rédaction propre, pas de texte des PDF).
Q = []
ES = "\n(Identifiez la réponse correcte)"
def mc(norm, ref, d, q, opts, a, e, es=False):
    assert d in ('easy', 'medium', 'hard') and len(opts) == 4 and 0 <= a < 4, q
    Q.append(dict(norm=norm, ref=ref, type='mcq', difficulty=d, question=q + (ES if es else ''), options=opts, answer=a, explanation=e))
def vf(norm, ref, d, q, a, e):
    assert d in ('easy', 'medium', 'hard') and isinstance(a, bool), q
    Q.append(dict(norm=norm, ref=ref, type='vrai_faux', difficulty=d, question=q, options=None, answer=a, explanation=e))
