# Mot juste

L'anglais du travail pour francophones : vocabulaire d'audit, de finance et de bureau, constructions de phrases, pièges à éviter. Environ 3 500 entrées, chacune avec sa traduction, et un exemple dès que le mot n'est pas évident.

En ligne : https://f2skn9bhfj-sudo.github.io/cpa-data/mot-juste/

Le site s'installe sur l'écran d'accueil du téléphone et marche sans réseau. Pas de compte, pas de publicité, pas de suivi : ce qu'on marque « à apprendre » ou « su » reste sur l'appareil.

Ce dossier est un site à part entière : il ne partage ni code, ni style, ni données avec l'application qui occupe le reste du dépôt.

## Ajouter ou corriger un mot

1. Ouvrir le fichier du sujet dans `contenu/`. Le format est rappelé en haut de chaque fichier ; en général, une ligne par mot :

   ```
   anglais [adj] | français | exemple avec le *mot* entre astérisques | note | k: autres mots pour la recherche
   ```

2. Lancer `python3 outils/build.py` (Python seul, rien à installer). Le script vérifie le contenu, écrit `data.json` et change le numéro de version : les téléphones qui ont déjà le site proposent alors la mise à jour.

3. Envoyer le tout sur la branche `main` : le site est à jour une à deux minutes plus tard.

`python3 outils/build.py --verifier` contrôle sans rien écrire. `data.json` ne se modifie jamais à la main. Après un changement dans `app.js`, `style.css`, les polices ou les icônes, relancer aussi le script.

Un nouveau chapitre commence par une ligne `# identifiant | type | Titre | English title` et s'ajoute dans `SECTIONS`, en haut de `outils/build.py`.

## Les fichiers

| | |
|---|---|
| `contenu/` | tout le lexique, en texte |
| `outils/build.py` | contrôle le contenu et assemble `data.json` |
| `index.html`, `style.css`, `app.js` | le site, sans dépendance |
| `sw.js`, `manifest.webmanifest`, `icons/` | l'installation et l'usage hors ligne |
| `fonts/` | les polices, réduites aux caractères utiles |

Polices : Besley, Schibsted Grotesk et une police phonétique, sous licence SIL Open Font (voir `fonts/LICENCES.txt`).
