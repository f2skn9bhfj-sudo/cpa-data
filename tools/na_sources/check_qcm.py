# Vérifie un fichier de QCM avant intégration : renvois (paragraphe NA-CH / section MSA), doublons, format, filigrane.
# python3 -I tools/na_sources/check_qcm.py qcm_e1
import json, sys, os, re, importlib
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import qcm_lib
for m in ('qcm_a', 'qcm_b', 'qcm_c', 'qcm_d'): importlib.import_module(m)
n0 = len(qcm_lib.Q)
old = {re.sub(r'[^a-z0-9]+', ' ', q['question'].lower()).strip() for q in qcm_lib.Q}
importlib.import_module(sys.argv[1])
new = qcm_lib.Q[n0:]
D = json.load(open(os.path.join(HERE, '..', '..', 'data', 'normes_audit.json'), encoding='utf-8'))
norms = {n['id']: {p[0] for p in n['par']} for n in D['norms']}
secs = {s[0] for s in D['msa']['sec'] if s[0]}
BAD = re.compile(r'Nutzungsberechtigt|©\s*20\d\d|Ernst|Young', re.I)
err, seen, cnt = [], set(), {}
for q in new:
    k = re.sub(r'[^a-z0-9]+', ' ', q['question'].lower()).strip()
    if k in old or k in seen: err.append('doublon : ' + q['question'][:70])
    seen.add(k)
    nid, ref = q['norm'], q['ref']
    cnt[nid] = cnt.get(nid, 0) + 1
    if nid.startswith('msa'):
        if ref not in secs: err.append(f'section MSA inconnue {ref} : ' + q['question'][:50])
    elif nid not in norms: err.append('norme inconnue ' + nid)
    elif ref not in norms[nid]: err.append(f'paragraphe inconnu {nid} {ref} : ' + q['question'][:50])
    txt = q['question'] + ' ' + q['explanation'] + ' ' + ' '.join(q['options'] or [])
    if BAD.search(txt): err.append('mention interdite : ' + q['question'][:50])
    if q['type'] == 'mcq' and len(set(q['options'])) != 4: err.append('options en double : ' + q['question'][:50])
print('\n'.join(err) if err else 'OK', '|', len(new), 'questions', cnt)
