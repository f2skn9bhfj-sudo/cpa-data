#!/usr/bin/env python3
"""
podcasts.py — ajoute au site les podcasts créés dans NotebookLM.

File d'attente : data/podcasts_a_publier.json
  [{"id": "m1_L1", "titre": "…", "lien": "https://notebook.google.com/notebook/…/artifact/…"}]
  id = identifiant du cours dans data/unified_modules.json ; lien = lien direct du podcast, dont le
  carnet est partagé en « Tous les utilisateurs disposant du lien » (il s'ouvre sans compte Google).

Pour chaque entrée :
  1. télécharge l'audio du lien (Chromium, sans connexion) et le compresse dans audio/ (voix, mono) ;
  2. l'ajoute à la page du cours : `audio_files` de data/unified_modules.json ;
  3. l'ajoute à l'onglet Podcasts, dans le groupe du module : data/podcasts_extra.json, puis
     tools/sync_subapps.py --write podcasts ;
  4. change le ?v= d'index.html et le nombre de podcasts de README.md et CLAUDE.md.
Une entrée publiée quitte la file. Une entrée en échec y reste, avec son « erreur ».

Usage (racine du dépôt) :
  python3 tools/podcasts.py                                  # traite la file d'attente
  python3 tools/podcasts.py --fichier m1_L1 x.m4a "Titre"    # ajoute un audio déjà téléchargé
Lancé par .github/workflows/podcasts.yml dès que la file d'attente change.
Requis : ffmpeg, node et, pour la file d'attente, playwright (Python).
"""
import json
import os
import re
import subprocess
import sys
import tempfile
import time

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FILE = 'data/podcasts_a_publier.json'
MODULES = 'data/unified_modules.json'
EXTRA = 'data/podcasts_extra.json'
DEBIT = '40k'            # AAC mono 22 050 Hz : une voix reste nette, ~4 Mo pour 13 minutes
SITE_MAX = 980 * 10**6   # GitHub Pages refuse un site de plus de 1 Go
LECTURE = re.compile(r"^\s*(lire l.audio|play audio|lire|play|lecture|écouter|listen)\b", re.I)


def chemin(p):
    return os.path.join(ROOT, p)


def lire(p):
    with open(chemin(p), encoding='utf-8') as f:
        return f.read()


def ecrire(p, txt):
    with open(chemin(p), 'w', encoding='utf-8') as f:
        f.write(txt)


# ───────────────────────── 1. L'audio ─────────────────────────

def telecharger(lien, sortie, trace=None):
    """Ouvre le lien de partage sans compte Google et enregistre l'audio. Renvoie le titre affiché."""
    from playwright.sync_api import sync_playwright
    medias, notes = [], []

    def reponse(r):
        typ = r.headers.get('content-type', '')
        notes.append(f'{r.status} {typ[:30]:30s} {r.url[:180]}')
        if typ.startswith(('audio/', 'video/mp4')) and r.status in (200, 206):   # pas le manifeste DASH (.mpd)
            medias.append(re.sub(r'&(range|rn|rbuf)=[^&]*', '', r.url))

    with sync_playwright() as pw:
        try:
            nav = pw.chromium.launch(channel='chrome')   # Chrome sait lire l'AAC, pas Chromium
        except Exception:
            nav = pw.chromium.launch()
        ctx = nav.new_context(locale='fr-CH')
        page = ctx.new_page()
        page.on('response', reponse)
        try:
            page.goto(lien, wait_until='domcontentloaded', timeout=60000)
            fin = time.time() + 90
            while not medias and time.time() < fin:
                page.wait_for_timeout(2500)
                if 'accounts.google.com' in page.url:
                    raise RuntimeError('le lien demande une connexion Google : partager le carnet par lien')
                bouton = page.get_by_role('button', name=LECTURE)
                if not medias and bouton.count():
                    try:
                        bouton.first.click(timeout=5000)
                    except Exception as e:
                        notes.append('clic : ' + str(e)[:120])
            if not medias:
                raise RuntimeError("aucun audio trouvé derrière ce lien")
            titre = page.locator('h1').first
            titre = titre.inner_text().strip() if titre.count() else ''
            with open(sortie, 'wb') as f:   # par morceaux de 4 Mo, comme le lecteur de la page
                total = 1
                while f.tell() < total:
                    i = f.tell()
                    r = ctx.request.get(medias[0], headers={'Range': f'bytes={i}-{i + 2**22 - 1}'}, timeout=120000)
                    morceau = r.body()
                    if not r.ok or not morceau:
                        raise RuntimeError(f"l'audio s'arrête à {i} octets (réponse {r.status})")
                    total = int(r.headers.get('content-range', '/0').split('/')[-1]) or len(morceau)
                    f.write(morceau)
            notes.append(f'audio : {total} octets')
            return titre
        finally:
            if trace:
                os.makedirs(trace, exist_ok=True)
                with open(os.path.join(trace, 'reponses.txt'), 'w', encoding='utf-8') as f:
                    f.write(page.url + '\n' + '\n'.join(notes))
                try:
                    page.screenshot(path=os.path.join(trace, 'page.png'))
                except Exception:
                    pass
            nav.close()


def duree(fichier):
    r = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', fichier],
                       capture_output=True, text=True)
    try:
        return float(r.stdout)
    except ValueError:
        return 0.0


def compresser(source, cible):
    d = duree(source)
    if d < 60:
        raise RuntimeError(f'audio illisible ou trop court ({d:.0f} s)')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', source, '-vn', '-map_metadata', '-1', '-ac', '1', '-ar', '22050',
                    '-c:a', 'aac', '-b:a', DEBIT, '-movflags', '+faststart', cible], check=True)
    if abs(duree(cible) - d) > 2:
        raise RuntimeError("la compression a changé la durée de l'audio")
    return d


# ───────────────────────── 2. Le site ─────────────────────────

def trouver(modules, cid):
    """(module, rang dans le module, cours) : leçons numérotées, puis normes, puis fiche de révision."""
    for m in modules:
        cours = sorted(m.get('lessons_ifp') or [], key=lambda c: c['id'].endswith('_REV'))
        n = sum(not c['id'].endswith('_REV') for c in cours)
        cours[n:n] = m.get('norms') or []
        for i, c in enumerate(cours):
            if c['id'] == cid:
                return m, i, c, [x['code'] for x in cours]
    raise RuntimeError(f'cours « {cid} » introuvable dans {MODULES}')


def ecrire_extra(extra):
    """podcasts_extra.json garde sa mise en forme : un épisode par ligne."""
    j = lambda x: json.dumps(x, ensure_ascii=False)
    g = ',\n'.join(
        '    {\n' + ''.join(f'      {j(k)}: {j(v)},\n' for k, v in gr.items() if k != 'items') + '      "items": [\n'
        + ',\n'.join('        { ' + j(it)[1:-1] + ' }' for it in gr['items']) + '\n      ]\n    }' for gr in extra['groups'])
    meta = json.dumps(extra['_meta'], ensure_ascii=False, indent=2).replace('\n', '\n  ')
    ecrire(EXTRA, '{\n  "_meta": ' + meta + ',\n  "groups": [\n' + g + '\n  ]\n}\n')


def ajouter(cid, audio, titre):
    """Ajoute l'audio (déjà dans audio/) à la page du cours et à l'onglet Podcasts."""
    d = json.loads(lire(MODULES))
    m, _, c, codes = trouver(d['modules'], cid)
    # Page du cours : lecteur 🎧 (js/modules.js)
    liste = [a for a in c.get('audio_files') or [] if a['path'] != audio]
    liste.append({'path': audio, 'title': titre, 'kind': 'podcast', 'mime': 'audio/mp4'})
    if 'audio_files' in c:
        c['audio_files'] = liste
    else:   # même place que dans les autres cours : juste avant la version anglaise
        suite = {k: c.pop(k) for k in list(c) if k.endswith('_en')}
        c.update({'audio_files': liste, **suite})
    ecrire(MODULES, json.dumps(d, ensure_ascii=False, indent=2))
    # Onglet Podcasts : groupe du module, épisodes dans l'ordre des cours
    extra = json.loads(lire(EXTRA))
    g = next((g for g in extra['groups'] if g['id'] == m['code']), None)
    if not g:
        g = {'id': m['code'], 'name': m['name'], 'color': m['color'], 'items': []}
        extra['groups'].append(g)
    ref = re.sub(r'^[^\w(]+', '', c['title'])
    g['items'] = [it for it in g['items'] if it['path'] != audio]
    g['items'].append({'path': audio, 'title': titre, 'code': c['code'], 'ref': ref, 'kind': 'podcast', 'mime': 'audio/mp4'})
    rang = {code: i for i, code in reversed(list(enumerate(codes)))}
    g['items'].sort(key=lambda it: rang.get(it['code'], 999))
    extra['groups'].sort(key=lambda g: int(g['id'][1:]) if re.fullmatch(r'M\d+', g['id']) else 99)
    ecrire_extra(extra)


def finir():
    """Régénère l'onglet Podcasts, le ?v= et les nombres affichés dans la documentation."""
    subprocess.run([sys.executable, chemin('tools/sync_subapps.py'), '--write', 'podcasts'], check=True)
    ecrire('index.html', re.sub(r'\?v=\d+', f'?v={int(time.time())}', lire('index.html')))
    n = sum(len(g['items']) for g in json.loads(lire(EXTRA))['groups'])
    mo = sum(os.path.getsize(chemin('audio/' + f)) for f in os.listdir(chemin('audio'))) / 2**20
    ecrire('README.md', re.sub(r'\d+ podcasts', f'{n} podcasts', lire('README.md')))
    ecrire('CLAUDE.md', re.sub(r'\d+ podcasts \(\d+ Mo\)', f'{n} podcasts ({mo:.0f} Mo)', lire('CLAUDE.md')))
    return n


def taille_site():
    t = 0
    for d, sous, fichiers in os.walk(ROOT):
        if d == ROOT:
            sous[:] = [s for s in sous if s != '.git']
        t += sum(os.path.getsize(os.path.join(d, f)) for f in fichiers)
    return t


def publier(cid, source, titre):
    audio = f'audio/{cid.lower()}.m4a'
    with tempfile.TemporaryDirectory() as tmp:
        leger = os.path.join(tmp, 'leger.m4a')
        s = compresser(source, leger)
        if taille_site() + os.path.getsize(leger) > SITE_MAX:
            raise RuntimeError('le site atteindrait 1 Go, la limite de GitHub Pages : alléger audio/ avant de continuer')
        with open(leger, 'rb') as a, open(chemin(audio), 'wb') as b:
            b.write(a.read())
    ajouter(cid, audio, titre)
    print(f'✓ {cid} — {titre} ({s / 60:.1f} min, {os.path.getsize(chemin(audio)) / 1e6:.1f} Mo)')


def main():
    if sys.argv[1:2] == ['--fichier']:
        publier(*sys.argv[2:5])
        print(finir(), 'podcasts sur le site')
        return
    file = json.loads(lire(FILE))
    reste, faits = [], []
    for e in file:
        with tempfile.TemporaryDirectory() as tmp:
            brut = os.path.join(tmp, 'brut')
            try:
                trouver(json.loads(lire(MODULES))['modules'], e['id'])
                vu = telecharger(e['lien'], brut, os.environ.get('TRACE'))
                publier(e['id'], brut, e.get('titre') or vu)
                faits.append(e['id'])
            except Exception as x:
                reste.append(dict(e, erreur=str(x).split('\n')[0][:200]))
                print(f"✗ {e['id']} — {reste[-1]['erreur']}")
    if reste != file:
        ecrire(FILE, json.dumps(reste, ensure_ascii=False, indent=2) + '\n')
    if faits:
        print(finir(), 'podcasts sur le site')
    if reste:
        sys.exit(1)


if __name__ == '__main__':
    main()
