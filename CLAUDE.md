# Swiss CPA — application de révision (site statique)

Application web de révision du diplôme fédéral d'expert-comptable, publiée par
GitHub Pages depuis la **racine de `main`** (`.nojekyll`, pas de build côté
GitHub). URL : https://f2skn9bhfj-sudo.github.io/cpa-data/ — tout `push` sur
`main` est en ligne ~1-2 min après (workflow « pages build and deployment »).

Historiquement généré depuis un dépôt « desktop » (pywebview + `api.py`) qui
n'est pas ici. **Ce dépôt est désormais la source** : on le modifie
directement. `tools/sync_subapps.py` remplace les anciens scripts `build_*.py`.

Langue : contenu et commits en **français**. Commits au format
`feat(scope): …` / `fix(scope): …` / `style(scope): …`.

## Architecture

```
index.html            coquille SPA : barre d'onglets + <main id="mainContent">
js/api-client-static.js  chargé EN PREMIER : installe window.pywebview.api qui
                      imite l'API Python desktop → lit data/*.json par fetch,
                      progression en localStorage (préfixe swisscpa_static_),
                      stubs pour IA / PDF / Excel.
js/app.js             routeur : navigate(tab) → render<Onglet>(main) ; helper
                      global api(method, ...args) ; COLORS (couleur par catégorie
                      de flashcard) ; HIDDEN_TABS ; thème (clair par défaut),
                      zoom, Pomodoro, « décharge mentale », Ctrl+K/Q/D/T.
js/*.js               un fichier par onglet natif + utilitaires (voir tableau)
css/style.css, pdf_export.css   styles de la coquille et des onglets natifs
<app>/index.html      11 sous-apps React AUTONOMES, ouvertes dans une <iframe>
                      par un petit wrapper js/<app>.js (+ grandlivre en HTML pur)
vendor/               React 18.3.1, lucide-react 1.74.0 (seulement les icônes
                      importées par les sous-apps), Tailwind 3.4.16 — copies locales
                      figées (tools/build_vendor.sh) ; babel.min.js 7.29.14 ne sert
                      qu'à l'outil de compilation (jamais chargé par les pages)
vendor/pdf/           générateur de PDF (pdfmake 0.2.15, html-to-pdfmake 2.5.13, DejaVu Sans
                      réduite → vfs_dejavu.js) chargé au 1er export (tools/build_pdf_vendor.sh)
vendor/pdfjs/         PDF.js 4.10.38 (build legacy, pdf.min.mjs + worker + standard_fonts) : lecteur
                      des PDF NA-CH / MSA de l'utilisateur (tools/build_pdfjs_vendor.sh)
audio/*.m4a           41 podcasts (538 Mo) lus par l'onglet Podcasts
tools/                sync_subapps.py (+ compile_jsx.js, build_qcm_catalog.js),
                      build_vendor.sh, build_pdf_vendor.sh, build_pdfjs_vendor.sh, smoke_test.js,
                      podcasts.py (ajout des podcasts NotebookLM)
```

**Cache-busting** : toutes les balises de `index.html` portent `?v=<nombre>`
(même valeur partout) et les wrappers d'iframe recopient ce `v` dans l'URL de
la sous-app. Après une modification de JS/CSS/sous-app, **remplacer ce nombre
partout dans `index.html`** (ex. `date +%s`).

### Navigation : 4 rubriques → pages

La barre du haut n'affiche que des **rubriques** (`NAV_GROUPS`, app.js) ; la
rubrique active liste ses pages dans la sous-barre collante `#subTabBar`
(`renderNavState`). Noms et icônes des pages : `TAB_META` (app.js), réutilisés
par l'accueil (`HUB_SECTIONS`, dashboard.js, mêmes rubriques et même ordre).
`navigate(page)` est inchangé ; `navigateGroup(id)` rouvre la dernière page de
la rubrique (localStorage `swisscpa_nav_last`). Sur mobile, les 4 rubriques
restent dans la barre ; le menu ☰ contient recherche, PDF, thème, et les
boutons 💭 (décharge mentale) / 🍅 (Pomodoro), qui ne flottent plus en bas
d'écran sur téléphone (≤ 768 px).

| Rubrique | Pages (ordre de la sous-barre) |
|---|---|
| 🏠 Accueil | dashboard |
| 📚 Cours | modules, audit, normes, conso, fusion, social, hec, english, podcasts |
| 🎯 S'entraîner | practice (« Séance sur mesure »), trainer (« Révision active »), qcm, carnet, fcdb, oral, progress |
| 🧰 Ressources | plancompta, references, compare, fs, recherche |

Ajouter une page : un `case` dans `navigate()`, une entrée `TAB_META`, sa place
dans `NAV_GROUPS` (et une carte `HUB_SECTIONS` si elle doit être à l'accueil).
`flashcards` (ancien écran des modes Libre/Quiz/Rappel/Examen blanc, atteint
depuis la Révision active) est un alias de `fcdb` pour la navigation
(`TAB_ALIAS`). La barre de recherche du haut ouvre la page `recherche`
(`openFullSearch`, search.js) : un seul moteur dans l'app.

| Page | Rendu | Type | Données |
|---|---|---|---|
| dashboard | dashboard.js `renderDashboard` : « Plan du jour » (`renderDashPlan`) + question du jour + tuiles `HUB_SECTIONS` | natif | flashcards, suivi QCM, journal quotidien |
| recherche | search_tab.js `renderRechercheTab` (reprend `_stQuery`) | natif | index plein-texte de 10 fichiers data/ (dont les comptes du plan comptable → `plancomptaOpen(num)`) + IA Mistral optionnelle (clé saisie par l'utilisateur, localStorage) |
| modules | modules.js `renderModules` (~3000 l.) | natif | unified_modules, trainer_courses, norms_ifrs_rpc, notion_lessons, flashcards ; `navigateToNormByCode(code)` ouvre une norme ; l'accueil du **M4** est une page IFRS (`_modIfrsHomeHtml` : 4 boutons d'action, progression, `IFRS_PRIORITY` « incontournables », 6 thèmes `IFRS_THEMES` dont « Groupes » = fiches du M11, cartes avec QCM vus/réussis remplies par `_modIfrsFillProgress`) |
| practice | practice.js `renderPractice` : « 🧭 Séance sur mesure » — 1. Sur quoi ? (`PRACTICE_DOMAINS` → modules → thèmes = `norm_code` du catalogue QCM, recherche de thème), 2. Comment ? (`PRACTICE_FORMATS` : QCM, examen chronométré 90 s/question, format EXPERTsuisse, vrai/faux, flashcards, cas pratiques), 3. Réglages (nombre, jamais vues / ratées / à revoir / points faibles, difficulté) ; raccourcis `PRACTICE_PRESETS` (TVA, droit, fiscalité, compta générale, IFRS, cas…) et « Rejouer ma dernière séance ». Lancement : `qcmFocusStart({ids, mode, timerSeconds, special:'practice'})`, sprint de cartes via sessionStorage `fcdbReviewIds`, lecteur de cas intégré (sections 🧩/🧮 et marqueur `MOD_SOL` de unified_modules, `_modTextWithSolution`). Flashcard → thème : `_prCardTopic` (« M8L4 », « IAS 36 – … », « … – L9 » du M7). localStorage `swisscpa_practice`, `swisscpa_practice_last`, `swisscpa_practice_cases` | natif | qcm_catalog, flashcards, unified_modules (cas) |
| trainer | trainer.js `renderTrainer` | natif | sprints SM-2 (flashcards) + cours (trainer_courses) ; `launchSprintFromIds` (sélection venue de Flashcards ou du Plan du jour, via sessionStorage `fcdbReviewIds`) |
| qcm | qcm.js `renderQcm` | natif | `get_qcm_catalog` → **data/qcm_catalog.json** (pré-calculé à partir de trainer_courses + unified_modules + audit.json annuaire_cours + qcm_normes.json) → **4727 QCM** (dédoublonnés par texte ; M1–M16 tous couverts, examen blanc pondéré par domaine : reporting 35 % avec M4/M11 ×1,6, audit 25, fiscal 20, droit 20) ; « 🌍 Focus IFRS » = `_qcmStartFocus` (20 Q : à revoir → ratées → nouvelles, 3 par norme max) ; `qcmFocusStart({codes|lessonId|prefix|ids|∅, n})` ouvre l'onglet sur une série (fiches de normes, page IFRS, « Lancer cette série » des leçons via sessionStorage `qcmLessonFilter`, `prefix:'na_'` = banque NA-CH & MSA) ; en bas de l'accueil QCM, **📊 Tableau de maîtrise** (`_qcmRenderCoverage`) : 4 domaines d'examen (`QCM_EXAM_DOMAINS`) → modules → thèmes (`norm_code`), vues / réussite (dernière réponse) / maîtrisées (2 bonnes d'affilée) / à revoir / points faibles / état, « 🎯 Tes priorités », filtres et tri (localStorage `swisscpa_qcm_mt`), ▶ = `qmtStart(kind,key)` (20 Q : à revoir → ratées → jamais vues) ; une question qui porte `na` affiche « 📍 Ouvrir la NA-CH / le MSA à ce passage » (`qcmOpenNa` → `naOpenPar` / `naOpenSec`) et « 🗂️ Voir la fiche » |
| carnet | errbook.js `renderErrbook` : « 📕 Carnet d'erreurs » — questions ratées (onglet QCM, examen blanc, questions flash des cours via `modQuizAnswer`) avec ta réponse / la bonne / « Pourquoi ? », filtres par module, « ▶ Réviser » (20, les plus ratées d'abord) → `qcmFocusStart({ids, snaps})` ; sortie après **2 bonnes réponses d'affilée** (n'importe où) → « Maîtrisées » ; toasts `errbookNotify` | natif | localStorage `swisscpa_static_error_book` = {id:{added,wrong,streak,last_wrong,user,source,snap,mastered}} (api `error_book_record`, `get_error_book` — 1er appel : reprend les questions dont la dernière réponse était fausse —, `error_book_remove`, `error_book_clear_mastered`) |
| fcdb | fcdb.js `renderFcdb` | natif | flashcards.json (**1627** cartes) ; « Réviser la sélection » → sprint |
| plancompta | plancompta.js `renderPlanCompta` : « 📒 Plan comptable suisse » — vues Bilan (art. 959a CO, actif/passif par poste), Compte de résultat (par nature, paliers marge brute → EBITDA → EBIT → EBT → bénéfice), Tous les comptes (recherche n°/FR/EN/opération, filtre par classe), Teste-toi (10 questions générées : nom, numéro, anglais, débit/crédit, nature, poste, écriture) ; fiche du compte en panneau (compte en T, ce qu'on y trouve, poste CO, piège, écritures types cliquables, « 🎯 Mode défi » qui floute les écritures, 🔊 nom anglais) ; « 💰 Exemple chiffré » (Alpina Négoce SA, bilan équilibré + ratios) ; préférences `swisscpa_pc_prefs`, meilleur score `swisscpa_pc_quiz` | natif | data/plan_comptable.json |
| compare | comparisons.js `renderComparisons` | natif | comparisons.json (25 thèmes) ; boutons « Normes liées » → `compGoNorm` |
| progress | progress.js `renderProgress` | natif | `get_module_stats` (liste par module : flashcards, leçons de la Révision active, QCM réussis) + sauvegarde/restauration |
| normes | normes.js `renderNormes` : « 🗂️ NA-CH & MSA » — vues `NA_VIEWS` : **Cours** (js/normes_cours.js : `naCoursRender`, `naCoursOpen('msa-III.3-e'|'nach-isa320')`, `naCoursOpenMsa(sec)`, `naCoursOpenNorm(id)` ; MSA = 42 leçons de data/normes_cours.json ; NA-CH = 44 cours : 39 cours ISA de audit.json `annuaire_cours` (via `api('get_audit_data')`) ou cours propre `normes_cours.json.nach`, + couche suisse `sw`/`keys`/sections MSA ; markdown léger `_nacMd` : tableaux `|…|`, listes, encadrés ⚠️💡📌🧮, renvois `[[msa:…]]` / `[[nach:id:par]]`, `§n` cliquables ; « Marquer comme lu », quiz flash, export PDF ; localStorage `swisscpa_na_cours` {r:{id:jour},last}), **Livres résumés** (js/normes_livres.js : les deux livres résumés **dans l'ordre du livre** — NA-CH norme par norme en suivant son sommaire (`n.h`) avec la plage de § de chaque titre, résumé par rubrique, ajouts suisses 🇨🇭 placés sous leur rubrique, plan détaillé repliable des modalités ; MSA chapitre par chapitre (sections niveau 3 → blocs des leçons de normes_cours.json + compléments, sous-titres et tableaux avec 📍 page) ; couche examen (📌 l'essentiel, ⚠️ pièges, 🔢 chiffres, 🧠 quiz flash ; MSA : « 🎯 L'essentiel du chapitre » = tldr des leçons + leurs pièges/chiffres/quiz + compléments `msaX`), liens croisés « 📗 Où le MSA en parle » / « 📘 Normes citées », export 📄 PDF (`naLivresPdf`) ; recherche dans les titres, précédent/suivant, « marquer comme lu » ; `naLivresOpen(book, key, anchor)` (bouton « 📕 Résumé du livre » des fiches et du MSA) ; localStorage `swisscpa_na_livres`), **QCM** (js/normes_qcm.js : uniquement les 629 QCM `na_*` du catalogue, joués sur place — état `NAQ`, compteurs, séries du jour / mes erreurs / jamais vues / format EXPERTsuisse / vrai-faux / examen blanc 30 Q à 90 s, tableau de maîtrise par partie du MSA et par norme regroupée en blocs, `naqStartGroup(id)` / `naqStartBloc(i)` ; réponses enregistrées comme dans l'onglet QCM (`qcm_record_attempt`, carnet d'erreurs) ; `naQcm(id)` (fiches, cours, entraînement) → `naqStartFor(id)` ; préférences `swisscpa_naq`), **Carte** (10 blocs → 44 fiches de normes : essentiel + mnémo, paragraphes à connaître, ajouts suisses, plan complet, définitions FR/EN/DE, annexes, « Où le MSA en parle », situations liées ; glossaire `__gl` et correspondance `__corr`), **MSA** (chapitres, 64 tableaux, index alphabétique), **Chercher** (accès direct « 320 A8 », « 240.27 », « nas 700 45-1 », « isqm 1 a63-1 », « nm 1195 », « III 1195 », « p 507 » + index + plein-texte des PDF indexés), **Entraînement** « Où trouves-tu… ? » (`NA_MODES` : mix, situations, numéros, ajouts suisses, définitions, MSA, FR/EN/DE, chrono 20×40 s ; SRS `swisscpa_na_srs`), **Par cœur** (paquets normes/titres/ajouts/mnémos), **Onglets** (plan d'onglets à cocher `swisscpa_na_tabs`, export PDF), **Mes PDF**. Lecteur intégré (`naOpenPar(id, par)`, `naOpenSec(num)`, `naOpenPdf(doc, page, y)`) : PDF.js, pages virtualisées, bande jaune sur le paragraphe ; MSA : page imprimée = page PDF − 37. Depuis ailleurs : `normesOpen(id)`, `normesOpenView(view, q)` ; « 📘 Cours » → sessionStorage `swisscpa_audit_open` (« course:320 ») lu par la sous-app Audit | natif | data/normes_audit.json + PDF de l'utilisateur (IndexedDB) |
| fs, references, audit, english, oral, conso, hec, social, fusion | js/<app>.js → iframe `<app>/index.html` | sous-app | embarquées (voir plus bas) |
| podcasts | podcasts.js → iframe persistante dans `#podcastHost` (l'audio continue en changeant de page ; mini-lecteur `_pcRenderMini`) | sous-app | `__PODCASTS__` |
| eymanual, grandlivre | **masqués** (voir ci-dessous) | sous-app | — |

**Pages masquées** : `eymanual` (Manuel EY) et `grandlivre` (Grand Livre) ne
sont dans aucune rubrique ni dans `HUB_SECTIONS`, et figurent dans
`HIDDEN_TABS` (le bandeau « Reprendre » les ignore). Code et dossiers restent :
`navigate('grandlivre')` fonctionne. Réactiver = l'ajouter à une rubrique de
`NAV_GROUPS` (+ carte d'accueil) et le retirer de `HIDDEN_TABS`.

## Données (`data/`)

| Fichier | Lu par | Contenu |
|---|---|---|
| unified_modules.json (6,3 Mo) | modules, qcm, recherche, pdf_export, podcasts | `{modules:[16]}` M1–M16 ; module = `{code,name,norms[],lessons_ifp[],lessons_notion,flashcard_count,…}` ; leçon IFP = `{id,code,title,content[{title,body,section_id}],questions[],mindmap_md,title_en,content_en,…}` ; norme = `{code,title,id,sections,mindmap_md,questions,memo_items…}` ; question = `{id,type:"mcq"|"vrai_faux",question,options,answer,explanation,difficulty,section_id}` |
| trainer_courses.json (2,7 Mo) | trainer, modules, qcm | `{courses:[119 {norm_code,norm_title,category,module,module_code,lessons[{id,title,duration_min,content,key_points,questions}]}]}` |
| norms_ifrs_rpc.json (1,5 Mo) | modules (fiche norme) | `{norms:[80 {id,code,title,category,sections,key_rules,thresholds,cross_refs,flashcard_ids,comparisons,html_content,memo_items,course_items}]}` |
| flashcards.json (1 Mo) | trainer, fcdb, dashboard, recherche | **liste** de `{id:int,cat,sub,d,q,a}` — ids uniques (max 2315) ; cat ∈ **Fiscalité, Swiss GAAP RPC, IFRS / IAS, Audit / ISA, Expert suisse** (M1) ; d ∈ facile, moyen, difficile, piège |
| notion_lessons.json | modules, recherche | liste de 661 `{concept,year,module,notes,priority,section,status,type}` |
| qcm_normes.json | qcm (catalogue) | **629 QCM NA-CH & MSA** (dont 137 sur le MSA) rédigés en mots propres : `{groups:[{key (id de norme de normes_audit.json ou msa1…msa5), module (M2/M5/M10), norm_code, norm_title, questions[{id na_<key>_qN, type, difficulty, question, options, answer, explanation (finit par « 📍 … par. X (p. N) »), na:[key|'msa', par|section]}]}]}` ; ids `na_*` ; 153 au format EXPERTsuisse. **Source** : `tools/na_sources/qcm_a.py` … `qcm_d.py` + `qcm_e1.py` … `qcm_e7.py` (contrôle de chaque lot : `python3 -I tools/na_sources/check_qcm.py qcm_eN`) → `python3 -I tools/na_sources/build_qcm_na.py data/normes_audit.json data/qcm_normes.json` (vérifie paragraphes et sections), puis `sync_subapps.py --write qcm` |
| qcm_catalog.json (3,4 Mo) | qcm, progression, plan du jour | **GÉNÉRÉ** par `sync_subapps.py` (tools/build_qcm_catalog.js exécute `_build_qcm_catalog` d'api-client-static.js) : ne pas éditer, relancer `sync_subapps.py --write qcm` après toute modification d'un QCM |
| plan_comptable.json | plancompta, recherche | **162 comptes** du plan PME : `{classes[9], kinds{actif,actif_corr,passif,cp,cp_neg,prive,produit,produit_neg,charge,charge_neg,variation,cloture → fr,en,short,solde,plus}, lines{bilan_actif,bilan_passif,resultat}, demo, accounts[{num,fr,en,cls,grp,kind,note,ops[{t,d[],c[]}],tip?,line,demo?}]}` ; `line` = poste des états (id de `lines`) ; `demo` = solde de l'exemple chiffré (positif = solde normal, banque 1020 = solde d'équilibre). Repris de `__PLAN_COMPTABLE__` (audit) + 1270 et 2850 ; chaque compte cité dans `ops` doit exister |
| comparisons.json | compare, recherche | `{themes:[25 {…, norms:{ifrs,rpc,co}}]}` |
| audit.json (3,9 Mo) | sous-app audit, qcm, recherche | sections `nas, cadre_legal, cycles, outils, quiz, comparatifs, lexique, annuaire{series[7]→standards[47]}, cas_pratiques, arbres, procedures_assertions, independance, modeles, examens_blancs, timeline, fraude, goingconcern, actualites, annuaire_cours{"200":{…,mcq[]}}` (47 ISA, 566 QCM) ; chaque section a `_label/_icon/_description` (affichés sur l'accueil Audit) |
| audit_seuils.json | sous-app audit, recherche | `{categories:[8]}` |
| oral.json (1,5 Mo) | sous-app oral, recherche | `{intro,themes[8],examen}` |
| references.json | sous-app references, recherche | 13 rubriques (courses_ifrs, memo_co, seuils, cas_chiffres…) |
| english_module.json + english_{my_notes,meeting,toeic,audit_lab}.json | sous-app english (+ recherche) | vocab 456, phrases 194… |
| financial_statements.json | sous-app fs | `{statements[4],notes[23]}` |
| fraude_postes, audit_annexes, audit_amortissements | sous-app audit | — |
| podcasts_extra.json | sous-app podcasts | tous les épisodes : un groupe par module (M1 à M16, dans l'ordre des cours) + « ISA+ » |
| podcasts_a_publier.json | tools/podcasts.py | file d'attente `[{id du cours, titre, lien}]` des podcasts NotebookLM à ajouter (vide en temps normal) |
| normes_cours.json | normes (vue Cours) | **cours rédigés** : `{msa:[{id 'msa-<section>[-a]', part, t, secs[], tldr, blocks[{h, sec, md}], chiffres[], pieges[], retenir[], quiz[[q,a]], min}], nach:{<id norme sans cours ISA>: idem}}` — **42 leçons MSA** (parties I à V, chacune découpée par sections, tableaux refaits, chiffres, pièges, quiz flash) + cours propres des 5 normes suisses sans cours ISA (pp, cadre, nas290, nas700, nas890). **Généré** par `python3 -I tools/na_sources/build_cours.py data/normes_audit.json data/normes_cours.json` à partir de `tools/na_sources/cours_*.py` (le script vérifie chaque renvoi et refuse le filigrane des PDF) : modifier les `.py` puis relancer |
| normes_livres.json (0,2 Mo) | normes (vue Livres résumés) | **résumés « livre »** : `nach[id] = {r: [plage de § par titre de n.h], m: {index du titre: md}, w: {index du titre: [index de n.sw]}, x: {retenir, pieges, chiffres, quiz}}`, `msa = {section: md}` (sections que les leçons ne couvrent pas), `msaX = {chapitre: {retenir, pieges, chiffres, quiz}}`. Sources : `livre_nach_*.py` (résumés, `norm`), `livre_app_*.py` (modalités d'application approfondies des normes clés, `app`), `livre_exam_*.py` (couche examen, `exam` / `msax`), `livre_msa.py`. **Généré** par `python3 -I tools/na_sources/build_livres.py data/normes_audit.json data/normes_cours.json data/normes_livres.json` à partir de `tools/na_sources/livre_*.py` (`norm(id, (préfixe de titre, md)…)`, `msa(section, md)`) ; le script refuse un titre introuvable, un § ou renvoi inconnu, le filigrane, et exige un résumé pour **chaque rubrique** (diligences et modalités d'application, niveau 2) et **chaque annexe** de chaque norme (`annexe(id, n°, md)`, `livre_annexes.py`, rendu `nach[id].a`), et pour **chaque section de niveaux 2 à 4 du MSA** (bloc de leçon ou `msa(section, md)` dans `livre_msa*.py`) |
| normes_audit.json (0,5 Mo) | normes, recherche | **structure** de la NA-CH 09-2026 (1102 p.) et du MSA contrôle ordinaire 2024 (677 p.) : `meta` (pages, tailles de page, décalage MSA 37), `blocs[10]`, `norms[44] {id,code,t,p,e,ess,keys,mn,som,h[[niv,titre,page,y]],ann,sw (ajouts suisses),def,par[[n°,page,y]],c}`, `gl` (glossaire FR/EN/DE), `corr`, `msa {parts,chap,sec,tab,idx,nm}`, `scen[186]` (situations « quelle norme ? »), `tabs` (plan d'onglets). **Généré hors dépôt** par les scripts d'extraction (PDF sous licence personnelle) : ne contient que titres, numéros, pages, termes de glossaire et des résumés écrits en mots propres ; modifications ponctuelles = remplacements ciblés dans le JSON compact (une ligne) |

Autres sources : `audit/manifest.json` + `audit/controle_{ordinaire,restreint}/**`
(54 fiches MSA/NCR, toutes « complet »), `hec/manifest.json` + `hec/cours_*/`,
`conso/lessons_{ifrs,swissgaap}.json`, `fusion/lessons_fusion.json`.

**Paramètres sociaux** : les valeurs de référence sont celles de **2027**
(rente AVS max 30'720 = 2'560/mois, min 15'360 ; LPP seuil 23'040, coordination
26'880, plafond 92'160, coordonné 3'840–65'280, intérêt minimal 2 % ; 3a 7'373 /
36'864 ; PDS 23'040 / 61'440 ; AVS indépendants et non-actifs min 541, dégressif
10'300–61'500 ; AC/LAA 148'200 ; TVA 8,1/2,6/3,8 %). Les valeurs 2025-2026
n'apparaissent qu'en rappel explicite (« 22'680 en 2025-2026 »). Le calculateur
du module Social utilise `parametres_2027` (social/index.html, bloc sans source).

**Plan du jour** (accueil, `renderDashPlan`) : 3 actions (sprint de cartes en retard sinon
10 nouvelles → `dashPlanCards` ; leçon à continuer ← `swisscpa_mod_last` écrit par
`modPlayPrepare` ; 10 QCM via `qcmPlanStart` : à revoir → points faibles → erreurs → jamais
vues), objectif quotidien (`swisscpa_daily_goal`, 15/30/50) et série 🔥. Journal commun
`window.swisscpaDaily` (api-client-static.js) : `swisscpa_daily` = {jour:{fc,q,l}} alimenté par
`update_flashcard`, `qcm_record_attempt`, `save_lesson_progress` et les leçons des Modules ;
la série de la Révision active (`getStreak`) en est dérivée. QCM : répétition espacée
(`next_review` : ratée → 1 j, réussie → 4/10/30/90 j), `due_ids` calculé à la lecture ;
`qcm_get_selection` renvoie des **identifiants** (point faible = ≥ 2 essais et < 60 %).

**Comptabilité générale** : M1-L9 à M1-L21 (« Compta 1 » à « Compta 13 », rédigées d'après les
classeurs ComptaLearn : bilan, débit/crédit, bouclement, plan comptable PME, principes, marchandises,
TVA en comptabilité, résultat financier, liquidités, titres, compte privé, immeubles, provisions).
Les leçons TVA (M8-L1 à L12) et de fiscalité directe (M7-L1 à L15) ont chacune une section « 🧩 Cas pratique » en fin de leçon. Contenu
écrit en mots propres (le site est public) : ne pas recopier les classeurs fournis par l'utilisateur.
Mise en forme des textes (crossref.js `_mdEmphasis`) : `**gras**` et `*italique*`.
**Droit (M6)** : 16 leçons (L13 contrats spéciaux, L14 responsabilité extracontractuelle, L15 régimes matrimoniaux et successions 2023, L16 sûretés), un « 🧩 Cas pratique » par leçon, nouveautés 2025-2026 (art. 43 LP, opting-out non rétroactif, art. 684a/787a CO, LTPM au 1.10.2026), 221 QCM ; flashcards de droit : cat « Expert suisse », sub « … – M6Ln ».
**IFRS** : 29 fiches M4 (dont **IFRS 18**, applicable dès 2027 : 8 sections, 16 QCM, et le cours transversal **« Impairment » — Tests de dépréciation** (id `impairment`, juste après IAS 36) : carte de tous les tests IAS 36 / IFRS 9 / IAS 2 / IFRS 5 / IAS 12 / IAS 28 / RPC 20 / CO, schéma SVG, 4 cas en défi + `impairment_xc1` (participation IFRS/CO/fiscal), 28 QCM `impairment_q|cx|esN`, 14 flashcards sub « Tests de dépréciation… ») ; fiches de consolidation du M11 (IFRS 3, 10, 11, IAS 28) avec sections « 🧮 Cas chiffré d'examen » et QCM (`m11_<id>_qN`) ; 12 fiches M4 incontournables avec « 🧮 Cas d'examen avec écritures » (section `<id>_xc1`, 3 QCM chiffrés `<id>_cxN`) ; badge « 🧮 Cas chiffré » sur la page IFRS.
**Format EXPERTsuisse** : 60 QCM (M7, M8, M1) + 29 QCM IFRS (fiches M4 et M11, dont `<norme>_esN`) reprennent la forme de l'examen — début de phrase
à compléter + `\n(Identifiez la réponse correcte)`, options qui complètent la phrase, pièges sur un
mot. Détectés par ce libellé (`_qcmIsEsStyle`, qcm.js) → bouton « 🎓 Format EXPERTsuisse » (20 au
hasard). Énoncés uniques obligatoires (le catalogue dédoublonne par texte).

Leçons des Modules en « mode ludique » (modules.js, `modPlay*`) : bandeau ⏱/étapes/questions
flash, questions de chaque section affichées sous la section (`section_id`), bouton « J'ai
compris », bilan + trophée ; progression dans `swisscpa_mod_read` ({lessonId:{s:[sections],done}}),
badge ✓ sur les cartes et la barre latérale.
Les **fiches de normes** (M3, M4, M11…) utilisent le même moteur : bouton « ▶ Suivre le cours pas à pas »
(`modToggleDeep`), adaptateur `_nlv` dans `modRenderNormDetail`, bilan `_modNormEndCard` (« Fiche suivante »,
15 QCM), progression sous l'id de la norme ; badges « 📖 n étapes » / « 🏆 Parcours terminé » sur la page IFRS.
**Cas en mode défi** : dans le texte d'un cas (`body` d'une leçon ou `content` d'une section de norme), le
marqueur **invisible** `\u2063\u2063` (`MOD_SOL`) sépare l'énoncé de la solution → encadré « 🤔 À toi de jouer »
+ bouton « 👀 Voir la solution » (`_modTextWithSolution`, `modRevealSolution`) ; les encadrés de la section
(point clé, astuce…) passent dans la solution. 44 cas marqués (M6, M7, M8, IFRS). Anglais : barre adaptative (5 rubriques les plus
utilisées, `swisscpa_eng_usage` / `swisscpa_eng_pins`, reste dans « Plus » ; Écriture retirée).

Progression utilisateur : uniquement localStorage du navigateur (clés
`swisscpa_*` ; `cpa_audit_progress` ne sert plus depuis le retrait du
catalogue des tests, mais reste sauvegardé s'il existe), propre à chaque
appareil. Onglet Progression → « Sauvegarde » : export/import d'un fichier JSON
(`progressExportBackup` / `progressImportBackup`, progress.js ; la clé Mistral
n'est jamais exportée).

**PDF NA-CH / MSA** (page `normes`) : les PDF sont sous **licence personnelle** (filigrane au nom de
l'utilisateur) → **jamais publiés** dans le dépôt, ni leur texte. L'utilisateur les charge sur chaque
appareil (« 📂 Charger mes PDF ») : IndexedDB `swisscpa_pdfs` (stores `files` : nach/msa →
`{name,size,pages,added,indexed,blob}` ; `text` : texte par page si « Indexer le texte »), reconnus par
leur nombre de pages (1102 / 677), `navigator.storage.persist()` demandé. Non inclus dans la sauvegarde JSON.

## Sous-apps

Chaque `<app>/index.html` embarque **ses données** (`window.__X__ = <JSON>;`,
format exact `json.dumps(obj, ensure_ascii=False)`) **et son code COMPILÉ** :
en-tête d'imports (`head` dans `APPS`, sync_subapps.py) + concaténation des `.jsx`
+ `createRoot(...).render(<App/>)` (`foot`), transformés en JavaScript par
`tools/compile_jsx.js` (node + vendor/babel.min.js, preset react) dans
`<script type="module" id="app-code">`. Le navigateur ne charge plus Babel
(c'était ~4 s de plus sur téléphone). Les imports sont résolus par une importmap
vers `../vendor/` ; eymanual et fusion utilisent React UMD (leur propre `vendor/`)
et un `<script id="fm-src|fusion-src">` classique + une petite amorce.
**Ne jamais éditer le code dans index.html** : modifier le `.jsx`, puis `--write`.

| Sous-app | Code source | Données embarquées ← source |
|---|---|---|
| audit | conso/lesson_engine.jsx + audit/audit_app.jsx | `__AUDIT__`←data/audit.json, `__AUDIT_BOOK__`←audit/manifest.json+fiches, `__AUDIT_SEUILS__`, `__FRAUDE_POSTES__`, `__ANNEXES__`, `__AMORTISSEMENTS__` ← data/… ; **sans source** : `__PLAN_COMPTABLE__`, `__NESTLE__` (23 états/notes) |
| conso | conso/wizard.jsx + conso/lesson_engine.jsx | `__CONSO_LESSONS__` ← conso/lessons_*.json |
| english | english/english_app.jsx | `__ENGLISH__` ← data/english_*.json |
| fs | lesson_engine + fs/fs_app.jsx | `__FS__` ← data/financial_statements.json |
| fusion | lesson_engine (LJournal renommé) + fusion/fusion_app.jsx | `__FUSION__` ← fusion/lessons_fusion.json |
| hec | hec/hec_app.jsx | `__HEC__` ← hec/manifest.json + hec/cours_*/* |
| oral | lesson_engine + oral/oral_app.jsx | `__ORAL__` ← data/oral.json |
| podcasts | podcasts/podcasts_app.jsx | `__PODCASTS__` ← data/podcasts_extra.json |
| references | references/references_app.jsx | `__REFS__` ← data/references.json |
| social | social/social_app.jsx | `__SOCIAL__` **sans source** |
| eymanual | eymanual/field-manual.jsx (contenu dans le JSX) | — |
| grandlivre | **aucune source** : HTML pur, 26 `<section class="module">` | — |

⚠️ `conso/lesson_engine.jsx` est partagé par **5** sous-apps (audit, conso, fs,
fusion, oral).

**Navigation Audit** (audit_app.jsx) : en-tête avec recherche (`AuditSearch` : normes ISA → cours,
pages du module), barre de 6 espaces `AUDIT_SPACES` (Accueil, Normes, Cadre suisse, Mission, Comptes,
S'entraîner) + sous-barre des pages de l'espace, fil d'Ariane. Une page = vue spéciale
(`AUDIT_SPECIAL_VIEWS` : revision, book, nestle, plan, fraudepostes, annexes, amortissements, seuils,
annuaire, nas) ou section de data/audit.json ; titres et phrases courtes dans `AUDIT_PAGES` (aussi
utilisés par `SectionHero`) ; une section non listée tombe dans « Mission ». Accueil `AuditStart` :
« Par où commencer ? » (4 étapes), « Reprendre » (localStorage `swisscpa_audit_last`, `course:<num>`
pour un cours ISA) et « Tout le module ». Les boutons « ← Accueil Audit » des vues sont retirés (`ABack`
avec le libellé par défaut ne rend rien) ; les retours internes (« Tous les arbres », « Menu Quiz »…) restent.
**Navigation Consolidation** (wizard.jsx) : 6 espaces `CONSO_SPACES` (Accueil, Apprendre, Pas à pas,
Périmètre, Calculs, Quiz) → pages (`CONSO_PAGES` : titre + phrase, en-tête de chaque page) ; ids de
section inchangés (+ `methode` = décideur de méthode) ; accueil `ConsoStart` (4 étapes, reprise
`swisscpa_conso_last`, recherche dans les cours, « Tout le module ») ; l'espace rouvre sa dernière page.
Canvas Perso et Mission Lab (desktop uniquement) ont été retirés, puis (nov. 2026,
à la demande de l'utilisateur) « Une journée d'auditeur », « Catalogue des tests
d'audit », « Référencement croisé » et « Terrain EY » : code, données embarquées
(`__METIER__`, `__TESTS__`, `__JOURNAL__`, `__REFERENCEMENT__`), fichiers
data/audit_{metier,referencement}.json et section `terrain` d'audit.json.
**Masqués** (code et données conservés, réversibles) : la tuile « Cas pratiques »
(`AUDIT_HIDDEN` dans audit_app.jsx), les « Tips terrain EY » des cycles
(`SHOW_EY_TIPS = false`) et la rubrique « Terrain EY » des Références (retirée de
`VALID` dans references_app.jsx).

### Procédure de modification d'une sous-app

1. Modifier la **source** (le `.jsx` ou le JSON listé ci-dessus).
2. `python3 tools/sync_subapps.py` → liste les pages à resynchroniser (node requis).
3. `python3 tools/sync_subapps.py --write [app…]` → réécrit les `index.html`
   (et `qcm` → data/qcm_catalog.json).
4. Bloc **sans source** ou grandlivre : éditer directement `<app>/index.html`
   (pour un bloc JSON : charger avec `json.JSONDecoder().raw_decode`, modifier,
   réécrire avec `json.dumps(obj, ensure_ascii=False)`).
5. Bumper `?v=` dans `index.html`, puis `node tools/smoke_test.js`.

Icônes : `vendor/lucide-react.js` ne contient que les icônes importées (en-têtes
+ `.jsx`, `sync_subapps.py --icons`). Une nouvelle icône → `bash tools/build_vendor.sh`
(npm requis) ; `sync_subapps.py` signale l'oubli, sinon la sous-app plante
(« does not provide an export named … »).

### Ajouter un podcast

`tools/podcasts.py` fait tout : compression dans `audio/<id du cours>.m4a` (voix, mono), lecteur 🎧 de la page
du cours (`audio_files` de unified_modules.json), onglet Podcasts (data/podcasts_extra.json), `?v=`, compteurs.
- **Automatique** : ajouter `{"id": "m1_L2", "titre": "…", "lien": "https://notebook.google.com/notebook/…/artifact/…"}`
  à data/podcasts_a_publier.json et pousser sur `main` → le workflow `.github/workflows/podcasts.yml` télécharge l'audio
  et le met en ligne. Le carnet doit être partagé en « Tous les utilisateurs disposant du lien ». En cas d'échec, l'entrée
  reste dans la file avec son `erreur`.
- **À la main** : `python3 tools/podcasts.py --fichier m1_L2 podcast.m4a "Titre"`, puis `smoke_test.js`.
- GitHub Pages limite le site à **1 Go** : le script s'arrête avant (`SITE_MAX`). Les 8 fichiers `audit_isa_*` en stéréo
  257 kbit/s (335 Mo) sont les premiers à alléger.

## Modifier des données JSON

- Valider : `python3 -c "import json,glob;[json.load(open(p,encoding='utf-8')) for p in glob.glob('**/*.json',recursive=True)]"`
- Réécriture en Python : `json.dumps(o, ensure_ascii=False, indent=2)` (indent=1
  pour audit_annexes, fraude_postes, conso/lessons_*,
  fusion/lessons_fusion) + `\n` final si le fichier en avait un. Mise en forme
  manuelle (remplacements ciblés uniquement) : audit/manifest.json,
  hec/manifest.json, data/{audit_amortissements, comparisons,
  podcasts_extra}.json, 2 fiches audit (03_planification, 07_communication).
- Nouvelle flashcard : id entier unique (> 2315), champs `cat/sub/d/q/a`, `cat`
  parmi les 5 catégories ci-dessus.
- Nouveau QCM : `type` "mcq" (options[], answer = index) ou "vrai_faux"
  (answer booléen) ; `id` unique dans tout le catalogue ; puis
  `python3 tools/sync_subapps.py --write qcm` (catalogue pré-calculé).
- Les données des **sous-apps** sont embarquées : toute modif de data/audit.json,
  oral.json, references.json, english_*, financial_statements, podcasts_extra…
  exige `tools/sync_subapps.py --write`.

## Vérifications

- `node tools/smoke_test.js` : serveur local + Chromium, parcourt les 22 pages
  des rubriques (attend le rendu des iframes), vérifie que la navigation suit
  la page, signale erreurs JS, fichiers locaux
  manquants et sous-apps vides. Tout est vérifiable hors ligne (vendor/).
- `python3 tools/sync_subapps.py` doit répondre « à jour » partout (sous-apps
  et `qcm`), sans alerte d'icône, avant commit.
- `bash tools/build_vendor.sh` uniquement pour changer de version de React,
  Babel, lucide ou Tailwind (npm requis).

## Pièges connus

- Fonctions IA (correcteur anglais, chat_explain), export Excel : stubs.
- **Export PDF** : vrai fichier .pdf généré dans le navigateur par `js/pdf_maker.js`
  (`window.swisscpaPdf.make({title, html, filename, cover?, toc?, breakBeforeH1?})`) : HTML →
  nettoyage (émojis absents de la police retirés ou remplacés, `MOD_SOL` → « — Solution — »,
  encadrés `.pdf-callout`/`.callout`/`.cr-note` → cellule colorée, texte « en vrac » regroupé en
  paragraphes, « 1. » de `cr-num` retiré) → html-to-pdfmake → pdfmake (A4, pied de page, sommaire)
  → panneau « Ton PDF est prêt » (Partager/Enregistrer dans Fichiers si `navigator.canShare`,
  Télécharger, Ouvrir ; téléchargement automatique sur ordinateur). Branché sur les boutons
  « 📄 PDF » des fiches de normes et des leçons (`modExportNormPdf` / `modExportLessonPdf` →
  `pdfBuildCoursHtml`, pdf_export.js), l'export groupé du bouton 📄 (page de garde + sommaire) et,
  via `window.parent.swisscpaPdf`, les exports des sous-apps Audit (`openPrint`) et HEC
  (`printFiche`) ; ouvertes seules, elles retombent sur l'impression du navigateur. Police :
  DejaVu Sans (Roboto n'a ni « → » ni « ① » ni « ✓ ») ; l'attribut `download` reçoit un nom sans
  accents (Chrome l'ignorait sinon).
- `api-client-static.js` doit renvoyer les mêmes formes que l'API desktop
  (ex. `get_trainer_progress` → liste) : un objet à la place d'une liste a
  déjà bloqué l'onglet Entraînement.
- `404.html` redirige vers `index.html`.
- `escapeHtml` (crossref.js) n'échappe pas les guillemets : pour un attribut
  (`onclick="…"`), échapper `"` en `&quot;` à part.
- Les flashcards n'ont pas de module dans flashcards.json : `_fcModuleOf`
  (api-client-static.js) le déduit de `sub` (« M2L7 ») ou de `cat` (Fiscalité →
  M7, TVA → M8, RPC → M3, IFRS → M4, ISA → M5/M10, RPC 30/IFRS 3/IAS 28 → M11).
- `formatAnswer` (crossref.js) : une ligne « ⚠️ … » / « 💡 … » d'un texte multiligne
  devient un encadré `.cr-note` ; ailleurs, classes `.cr-hl-*` (le gras suit la couleur
  de la ligne). Ne pas réintroduire de `style="color:…"` en ligne : les onglets
  colorent `<strong>` et le texte devenait bicolore.
- Les onglets natifs injectent leur `<style>` après style.css : une règle
  mobile qui doit l'emporter va dans ce `<style>` (ex. qcm.js), pas dans style.css.
- **Mode clair et couleurs codées en dur** : beaucoup d'écrans natifs ont été dessinés en sombre
  avec des `style="background:#1e293b;color:#cbd5e1"`. La fin de style.css contient une couche
  `body.light-mode #mainContent [style*="background:#…"]` / `[style^="color:#…"]` qui remplace
  ces fonds sombres par des teintes claires et fonce les textes vifs. Pour du nouveau code, préférer
  des classes avec variantes `body.light-mode …` ou `color-mix(in srgb, var(--c) …)` plutôt que
  des couleurs en ligne. Les cartes retournables de la Révision active empilent leurs faces en grille
  (`.trainer-card-inner { display:grid }`) : ne pas remettre `position:absolute`.
