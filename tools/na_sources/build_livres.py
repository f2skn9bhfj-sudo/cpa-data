# Assemble les résumés « livre » → data/normes_livres.json (et vérifie titres, paragraphes, renvois, couverture).
# python3 -I tools/na_sources/build_livres.py data/normes_audit.json data/normes_cours.json data/normes_livres.json
import json, sys, re, os, importlib, glob, unicodedata
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import livre_lib
for f in sorted(glob.glob(os.path.join(HERE, 'livre_*.py'))):
    m = os.path.basename(f)[:-3]
    if m != 'livre_lib': importlib.import_module(m)
D = json.load(open(sys.argv[1], encoding='utf-8'))
C = json.load(open(sys.argv[2], encoding='utf-8'))
SEC = {s[0]: s for s in D['msa']['sec'] if s[0]}
NORM = {n['id']: n for n in D['norms']}
PAR = {n['id']: {p[0] for p in n['par']} for n in D['norms']}
BAD = re.compile(r'Nutzungsberechtigt|©\s*20\d\d', re.I)  # filigrane des PDF : ne jamais le recopier
err, warn = [], []


def chk(txt, where, nid=None):
    for m in re.finditer(r'\[\[([^\]]+)\]\]', txt):
        r = m.group(1).split(':')
        if r[0] == 'msa':
            if len(r) != 2 or r[1] not in SEC: err.append(f'{where}: section MSA inconnue {m.group(0)}')
        elif r[0] == 'nach':
            if r[1] not in NORM: err.append(f'{where}: norme inconnue {m.group(0)}')
            elif len(r) > 2 and r[2] not in PAR[r[1]]: err.append(f'{where}: paragraphe inconnu {m.group(0)}')
        else: err.append(f'{where}: renvoi illisible {m.group(0)}')
    if nid:
        for m in re.finditer(r'§\s?([A-Z]?\d+[a-z]?)(-\d+)?', txt):
            p = m.group(1) + (m.group(2) or '')
            if p not in PAR[nid] and m.group(1) not in PAR[nid]: err.append(f'{where}: § {p} inconnu')
    if BAD.search(txt): err.append(f'{where}: mention interdite')
    for line in txt.split('\n'):
        if line.startswith('|') and not line.rstrip().endswith('|'): err.append(f'{where}: tableau mal fermé : {line[:50]}')


def norm_txt(s):
    s = unicodedata.normalize('NFKD', s.replace('’', "'")).encode('ascii', 'ignore').decode().lower()
    return re.sub(r'\s+', ' ', s).strip()


def ranges(n):
    H, P = n['h'], n['par']
    pos = lambda a: (a[-2], a[-1])
    out = []
    for i, h in enumerate(H):
        j = next((k for k in range(i + 1, len(H)) if H[k][0] <= h[0]), None)
        end = pos(H[j]) if j is not None else (10 ** 6, 0)
        ps = [p[0] for p in P if pos(h) <= pos(p) < end]
        out.append(ps)
    return out


def fmt(ps):
    if not ps: return ''
    return ps[0] if len(ps) == 1 else ps[0] + '–' + ps[-1]


nach = {}
for nid, items in livre_lib.N.items():
    if nid not in NORM: err.append('norme inconnue ' + nid); continue
    n = NORM[nid]; H = n['h']; R = ranges(n)
    m, k = {}, 0
    for pre, md in items:
        t = norm_txt(pre)
        idx = next((i for i in range(k, len(H)) if norm_txt(H[i][1]).startswith(t)), None)
        if idx is None:
            err.append(f'{nid}: titre introuvable après [{k}] « {pre} »'); continue
        m[str(idx)] = md; k = idx + 1
        chk(md, f'{nid} / {pre[:30]}', nid)
    # modalités approfondies : premier titre non résumé de la partie « Modalités » qui commence par le préfixe
    base = next((i for i, h in enumerate(H) if h[0] == 1 and h[1].startswith('Modalit')), 0)
    for pre, md in livre_lib.AP.get(nid, []):
        t = norm_txt(pre)
        idx = next((i for i in range(base + 1, len(H)) if H[i][0] == 2 and str(i) not in m and norm_txt(H[i][1]).startswith(t)), None)
        if idx is None:
            err.append(f'{nid}: modalités, titre introuvable « {pre} »'); continue
        m[str(idx)] = md
        chk(md, f'{nid} / modalités {pre[:30]}', nid)
    # couverture : rubriques principales + chaque rubrique des diligences requises
    L1 = [i for i, h in enumerate(H) if h[0] == 1]
    req = [i for i in L1 if re.match(r'(Diligences|Exigences)', H[i][1])]
    need = []
    if req:
        for i in L1:
            if re.match(r'(Introduction|Objectif|Modalit)', H[i][1]): need.append(i)
        for r0 in req:
            nxt = next((i for i in L1 if i > r0), len(H))
            subs = [i for i in range(r0 + 1, nxt) if H[i][0] == 2]
            need += subs or [r0]
    else:
        need = [i for i in L1 if not re.match(r'(Table des|Sommaire|Avant-propos)', H[i][1])]
    mod = [i for i in L1 if re.match(r'Modalit', H[i][1])]
    for r0 in mod:
        nxt = next((i for i in L1 if i > r0), len(H))
        need += [i for i in range(r0 + 1, nxt) if H[i][0] == 2]
    miss = [i for i in need if str(i) not in m]
    for i in miss: err.append(f'{nid}: pas de résumé pour [{i}] {H[i][1][:60]}')
    # ajouts suisses → rubrique la plus fine qui contient le paragraphe
    w = {}
    for si, s in enumerate(n.get('sw') or []):
        cands = [i for i, ps in enumerate(R) if s[0] in ps]
        if cands: w.setdefault(str(max(cands, key=lambda i: H[i][0])), []).append(si)
        else: warn.append(f'{nid}: ajout suisse {s[0]} sans rubrique')
    nach[nid] = {'r': [fmt(ps) for ps in R], 'm': m, 'w': w}
    an = livre_lib.AN.get(nid, {})
    for k in an: chk(an[k], f'{nid} / annexe {k}', nid)
    for a_ in n.get('ann') or []:
        if str(a_[0]) not in an: err.append(f'{nid}: pas de résumé pour l\'annexe {a_[0]} {a_[1][:50]}')
    if an: nach[nid]['a'] = an
    x = livre_lib.X.get(nid)
    if x:
        for k in ('retenir', 'pieges', 'chiffres'):
            for t in x[k]: chk(t, f'{nid} / examen {k}', nid)
        for q, a in x['quiz']: chk(q + '\n' + a, f'{nid} / quiz', nid)
        nach[nid]['x'] = {k: v for k, v in x.items() if v}
    else:
        warn.append(f'{nid}: pas de couche examen')
missing = [n['id'] for n in D['norms'] if n['id'] not in nach]

# MSA : chaque section de niveau 3 (et chapitre sans sous-section) doit avoir un résumé (leçon ou M)
blocks = {b['sec'] for l in C['msa'] for b in l['blocks'] if b.get('sec')}
for sec, md in livre_lib.M.items():
    if sec not in SEC: err.append('section MSA inconnue ' + sec)
    chk(md, 'MSA ' + sec)
secs = D['msa']['sec']
for i, s in enumerate(secs):
    if not s[0] or s[1] not in (2, 3): continue
    if s[1] == 2 and any(x[0].startswith(s[0] + '.') and x[1] == 3 for x in secs): continue
    ok = s[0] in livre_lib.M or any(b == s[0] or b.startswith(s[0] + '.') for b in blocks)
    if not ok: (err if missing == [] else warn).append(f'MSA {s[0]} sans résumé : {s[2][:60]}')
for s in secs:
    if not s[0] or s[1] != 4: continue
    ok = s[0] in livre_lib.M or any(b == s[0] or b.startswith(s[0] + '.') for b in blocks)
    if not ok: err.append(f'MSA {s[0]} (niv. 4) sans résumé : {s[2][:60]}')
for ch, x in livre_lib.MX.items():
    if ch not in SEC or SEC[ch][1] != 2: err.append('chapitre MSA inconnu ' + ch)
    for k in ('retenir', 'pieges', 'chiffres'):
        for t in x[k]: chk(t, f'MSA {ch} / examen {k}')
    for q, a in x['quiz']: chk(q + '\n' + a, f'MSA {ch} / quiz')
if warn: print('\n'.join('⚠ ' + x for x in warn[:60]))
if err:
    print('\n'.join(err[:200])); import collections as _c; print(len(err), 'erreur(s)', dict(_c.Counter('modalités' if 'pas de résumé pour [' in e else 'annexe' if 'annexe' in e else 'MSA niv.4' if 'niv. 4' in e else 'autre' for e in err))); sys.exit(1)
out = {'_note': "Résumés « livre » rédigés pour l'app (mots propres) en suivant le sommaire de la NA-CH 09-2026 et du MSA contrôle ordinaire 2024 ; "
                "aucun extrait des ouvrages. r = paragraphes couverts par chaque titre de n.h, m = résumé par titre, w = ajouts suisses (index de n.sw) par titre ; "
                "msa = résumés des sections que les leçons de normes_cours.json ne couvrent pas.",
       'nach': nach, 'msa': livre_lib.M, 'msaX': {ch: {k: v for k, v in x.items() if v} for ch, x in livre_lib.MX.items()}}
json.dump(out, open(sys.argv[3], 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
open(sys.argv[3], 'a').write('\n')
words = sum(len(re.findall(r'\w+', md)) for v in nach.values() for md in v['m'].values()) + sum(len(re.findall(r'\w+', md)) for md in livre_lib.M.values())
nx = sum(len(v.get('x', {}).get('quiz', [])) for v in nach.values()); np_ = sum(len(v.get('x', {}).get('pieges', [])) for v in nach.values())
print(f"Examen : {sum(1 for v in nach.values() if 'x' in v)} normes, {np_} pièges, {nx} questions flash ; MSA : {len(livre_lib.MX)} chapitres complétés")
print(f"NA-CH : {len(nach)}/{len(D['norms'])} normes ({sum(len(v['m']) for v in nach.values())} résumés) ; MSA : {len(livre_lib.M)} sections ; {words} mots ; {os.path.getsize(sys.argv[3]) // 1024} Ko")
if missing: print('Normes sans résumé :', ' '.join(missing))
