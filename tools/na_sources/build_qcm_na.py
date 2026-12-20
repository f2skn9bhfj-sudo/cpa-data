# Assemble les QCM NA-CH & MSA → data/qcm_normes.json (source éditable du dépôt).
import json, sys, random, re
sys.path.insert(0, __import__('os').path.dirname(__file__))
import qcm_lib, qcm_a, qcm_b, qcm_c, qcm_d  # noqa
import glob as _glob, importlib as _il, os as _os
N_OLD = len(qcm_lib.Q)  # les questions des lots a–d gardent leur ordre et leur mélange d'options
for _f in sorted(_glob.glob(_os.path.join(_os.path.dirname(_os.path.abspath(__file__)), 'qcm_e*.py'))):
    _il.import_module(_os.path.basename(_f)[:-3])
for _i, _q in enumerate(qcm_lib.Q): _q['_new'] = _i >= N_OLD
data = json.load(open(sys.argv[1], encoding='utf-8'))   # data/normes_audit.json
out = sys.argv[2]
MOD = {}
for k in 'pp cadre isqm1 isqm2 isa200 isa210 isa220 isa230 isa240 isa250 isa260 isa265'.split(): MOD[k] = 'M2'
for k in 'isa300 isa315 isa320 isa330 isa402 isa450 isa500 isa501 isa505 isa510 isa520 isa530 isa540 isa550 isa600 isa610 isa620 nas890'.split(): MOD[k] = 'M5'
for k in 'nas290 isa560 isa570 isa580 isa700 nas700 isa701 isa705 isa706 isa710 isa720 isa800 isa805 isa810'.split(): MOD[k] = 'M10'
MSA_MOD = {'msa1': 'M2', 'msa2': 'M2', 'msa3': 'M10', 'msa4': 'M5', 'msa5': 'M10'}
norms = {n['id']: n for n in data['norms']}
secs = {s[0]: s for s in data['msa']['sec'] if s[0]}
parts = {p['n']: p for p in data['msa']['parts']}
off = data['meta']['msa'].get('offset', 37)
groups, seen, errs = {}, set(), []
cnt = {}
for q in qcm_lib.Q:
    nid, ref = q.pop('norm'), q.pop('ref')
    cnt[nid] = cnt.get(nid, 0) + 1
    if nid.startswith('msa'):
        part = {'msa1': 'I', 'msa2': 'II', 'msa3': 'III', 'msa4': 'IV', 'msa5': 'V'}[nid]
        s = secs.get(ref)
        if not s: errs.append(('section MSA inconnue', ref, q['question'][:60])); continue
        code, title = 'MSA ' + part, parts[part]['t']
        q['na'] = ['msa', ref]
        loc = f"MSA {ref} « {s[2][:70]} » (p. {s[3] - off})"
        mod = MSA_MOD[nid]
    else:
        n = norms[nid]
        pars = {p[0]: p for p in n['par']}
        if ref not in pars: errs.append(('paragraphe inconnu', nid, ref, q['question'][:60])); continue
        code, title = n['code'], n['t']
        if code in ('PP', 'CADRE'): code = {'PP': 'Publications professionnelles', 'CADRE': 'Cadre conceptuel'}[code]
        q['na'] = [nid, ref]
        loc = f"{code}, par. {ref} (p. {pars[ref][1]} de la NA-CH)"
        mod = MOD[nid]
    k = re.sub(r'[^a-z0-9]+', ' ', q['question'].lower()).strip()
    if k in seen: errs.append(('doublon', q['question'][:60])); continue
    seen.add(k)
    q['explanation'] = q['explanation'].rstrip() + f"\n📍 {loc}"
    g = groups.setdefault(nid, {'key': nid, 'module': mod, 'norm_code': code, 'norm_title': title, 'questions': []})
    q['id'] = f"na_{nid}_q{len(g['questions']) + 1}"
    g['questions'].append(q)
if errs:
    for e in errs: print('ERREUR', *e)
    sys.exit(1)
# Bonne réponse à une position variable (déterministe) pour éviter le « toujours A ».
rnd = random.Random(2027)
for g in groups.values():
    for q in g['questions']:
        if q['type'] == 'mcq' and not q['_new']:
            opts = q['options']; good = opts[q['answer']]
            rnd.shuffle(opts); q['answer'] = opts.index(good)
for g in groups.values():
    for q in g['questions']:
        if q['type'] == 'mcq' and q['_new']:
            opts = q['options']; good = opts[q['answer']]
            random.Random(q['id']).shuffle(opts); q['answer'] = opts.index(good)
        q.pop('_new', None)
order = [n['id'] for n in data['norms']] + ['msa1', 'msa2', 'msa3', 'msa4', 'msa5']
res = {'_note': "QCM NA-CH 2026 et MSA contrôle ordinaire 2024 — rédigés en mots propres ; chaque explication renvoie au paragraphe (NA-CH) ou à la section (MSA). Lu par _build_qcm_catalog (api-client-static.js) : relancer tools/sync_subapps.py --write qcm après modification.",
       'groups': [groups[k] for k in order if k in groups]}
json.dump(res, open(out, 'w', encoding='utf-8'), ensure_ascii=False, indent=2)
open(out, 'a', encoding='utf-8').write('\n')
tot = sum(len(g['questions']) for g in res['groups'])
es = sum(1 for g in res['groups'] for q in g['questions'] if 'Identifiez' in q['question'])
vfn = sum(1 for g in res['groups'] for q in g['questions'] if q['type'] == 'vrai_faux')
from collections import Counter
print('total', tot, 'ES', es, 'VF', vfn, 'modules', Counter(g['module'] for g in res['groups'] for _ in g['questions']))
print('par norme', {k: v for k, v in cnt.items()})
missing = [n['id'] for n in data['norms'] if n['id'] not in groups]
print('normes sans QCM', missing)
