# Assemble les cours MSA / NA-CH → data/normes_cours.json (et vérifie chaque renvoi).
# python3 -I tools/build_cours.py /home/user/cpa-data/data/normes_audit.json /home/user/cpa-data/data/normes_cours.json
import json, sys, re, os, importlib
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import cours_lib
MODS = ['cours_msa1', 'cours_msa2', 'cours_msa3a', 'cours_msa3b', 'cours_msa3c', 'cours_msa3d', 'cours_msa3e', 'cours_msa45', 'cours_nach']
for m in MODS:
    if os.path.exists(os.path.join(os.path.dirname(os.path.abspath(__file__)), m + '.py')):
        importlib.import_module(m)
D = json.load(open(sys.argv[1], encoding='utf-8'))
SEC = {s[0] for s in D['msa']['sec'] if s[0]}
NORM = {n['id']: n for n in D['norms']}
PAR = {n['id']: {p[0] for p in n['par']} for n in D['norms']}
err = []
seen = set()
BAD = re.compile(r'Nutzungsberechtigt|©\s*20\d\d', re.I)  # filigrane des PDF : ne jamais le recopier
def chk_refs(txt, where):
    for m in re.finditer(r'\[\[([^\]]+)\]\]', txt):
        r = m.group(1).split(':')
        if r[0] == 'msa':
            if len(r) != 2 or r[1] not in SEC: err.append(f'{where}: section MSA inconnue {m.group(0)}')
        elif r[0] == 'nach':
            if r[1] not in NORM: err.append(f'{where}: norme inconnue {m.group(0)}')
            elif len(r) > 2 and r[2] not in PAR[r[1]]: err.append(f'{where}: paragraphe inconnu {m.group(0)}')
        else:
            err.append(f'{where}: renvoi illisible {m.group(0)}')
    if BAD.search(txt): err.append(f'{where}: mention interdite')
    for line in txt.split('\n'):
        if line.startswith('|') and not line.rstrip().endswith('|'): err.append(f'{where}: ligne de tableau mal fermée : {line[:60]}')
msa, nach = [], {}
for l in cours_lib.L:
    if l['id'] in seen: err.append('doublon ' + l['id'])
    seen.add(l['id'])
    for s in l['secs']:
        if l['id'].startswith('msa-') and s not in SEC: err.append(f"{l['id']}: secs {s} inconnue")
    allt = l['tldr'] + ' '.join(l['retenir'] + l['pieges'] + l['chiffres']) + ' '.join(a + ' ' + b for a, b in l['quiz'])
    chk_refs(allt, l['id'])
    for b in l['blocks']:
        if b['sec'] and l['id'].startswith('msa-') and b['sec'] not in SEC: err.append(f"{l['id']}: bloc {b['h'][:30]} sec {b['sec']} inconnue")
        if b['sec'] and l['id'].startswith('nach-'):
            nid = l['id'][5:]
            if b['sec'] not in PAR.get(nid, set()): err.append(f"{l['id']}: bloc {b['h'][:30]} par. {b['sec']} inconnu")
        chk_refs(b['h'] + '\n' + b['md'], l['id'] + ' / ' + b['h'][:30])
    words = len(re.findall(r'\w+', allt + ' '.join(b['md'] for b in l['blocks'])))
    o = {k: v for k, v in l.items() if v not in ([], None, '')}
    o['quiz'] = [[a, b] for a, b in l['quiz']]
    o['min'] = max(3, round(words / 130))
    if l['id'].startswith('msa-'): msa.append(o)
    else: nach[l['id'][5:]] = o
# ordre du MSA = ordre des sections
order = {s[0]: i for i, s in enumerate(D['msa']['sec']) if s[0]}
msa.sort(key=lambda o: (order[o['secs'][0]], o['id']))
if err:
    print('\n'.join(err)); sys.exit(1)
out = {'_note': "Cours rédigés pour l'app (mots propres) à partir de la structure du MSA contrôle ordinaire 2024 et de la NA-CH 09-2026 ; "
                 "aucun extrait des ouvrages. Renvois [[msa:…]] / [[nach:id:par]] ouverts dans le lecteur PDF de l'utilisateur. "
                 "Les cours des normes ISA-CH viennent de data/audit.json (annuaire_cours) ; ici : cours MSA + normes sans cours.",
       'msa': msa, 'nach': nach}
json.dump(out, open(sys.argv[2], 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
open(sys.argv[2], 'a').write('\n')
tot = sum(o['min'] for o in msa)
print(f"MSA : {len(msa)} leçons, ~{tot} min ; NA-CH : {len(nach)} cours ; {os.path.getsize(sys.argv[2])//1024} Ko")
for o in msa: print(f"  {o['id']:12} {o['min']:3} min  {o['t'][:70]}")
