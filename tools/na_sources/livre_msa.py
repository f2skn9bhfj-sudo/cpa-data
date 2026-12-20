# Résumés « livre » des sections du MSA que les leçons (cours_msa*.py) ne couvrent pas. Mots propres.
from livre_lib import msa

# ── Partie I ─────────────────────────────────────────────────────────
msa('I.1.3', "En plus de la loi, l'auditeur applique les **règles de la profession** : éthique, indépendance, publications professionnelles, **NA-CH** et gestion de la qualité — détaillées dans la partie II ([[msa:II.1]]).")

# ── Partie II ────────────────────────────────────────────────────────
msa('II.1.1', """
- Les **règles d'organisation et d'éthique professionnelle** d'EXPERTsuisse exigent d'exercer avec **diligence**, de **bonne foi**, et de renoncer à toute activité incompatible avec la réputation de la profession.
- Elles sont complétées par des directives : **formation continue**, **indépendance** (DI) et gestion de la qualité.
- Une **commission d'éthique** sanctionne les violations ; quiconque applique les normes d'EXPERTsuisse ou s'y réfère (même **non-membre**) doit respecter les règles d'éthique pertinentes.
""")
msa('II.1.2', "Le **cadre conceptuel** reprend l'*International Framework for Assurance Engagements* de l'IAASB avec des adaptations suisses : définition et objectifs d'une mission d'assurance ou d'une review, conditions d'acceptation, composantes (voir [[nach:cadre]]).")
msa('II.1.3', """
Les publications professionnelles d'EXPERTsuisse comprennent :
- les **normes applicables aux mandats** (audit et review d'informations financières historiques, autres missions d'assurance, services connexes), classées comme celles de l'IAASB ([[msa:II.3.1]]) ;
- les **recommandations d'audit (RA)** ;
- la **NCR** (contrôle restreint) ;
- des **outils pratiques** : le MSA, des Q&A, des communications professionnelles.
""")

# ── Partie III ───────────────────────────────────────────────────────
msa('III.1.1', """
- Le métier évolue sans cesse : nouvelles normes, scandales comptables, technologies, mondialisation, risques nouveaux (cyber, durabilité).
- Réponse : une **approche d'audit orientée sur les risques** — évaluer d'abord les **risques d'entreprise** qui peuvent toucher les comptes, puis la qualité du **SCI** ; le programme (nature, étendue, calendrier des procédures) en découle.
- L'audit vise des éléments probants suffisants pour une **assurance raisonnable**, pas une vérification exhaustive.
""")
msa('III.1.5', """
- **Fonction préventive** : savoir qu'un audit aura lieu limite les erreurs et irrégularités futures ; **effet de détection** quand il en révèle.
- **Constatations « annexes »** communiquées selon leur importance à la direction, au CA ou à l'AG : violations de la loi, erreurs même non significatives, **faiblesses du SCI**, problèmes d'efficience, questions économiques ou **fiscales**.
- L'auditeur peut formuler des **recommandations** d'amélioration (lettre à la direction), sans se substituer aux organes.
""")
msa('III.5.1', """
- Près de la fin de l'audit, des **procédures analytiques** vérifient que les comptes, **dans leur ensemble**, sont cohérents avec ce que l'auditeur sait de l'entreprise et de son environnement ; les écarts importants doivent être **plausibles**.
- Elles confirment les conclusions tirées en cours d'audit ou révèlent des **zones à creuser** ; elles peuvent faire apparaître un **risque non identifié** → revoir l'évaluation des risques ([[nach:isa520:6]]).
""")
msa('III.5.3', """
- Communiquer **par écrit** les anomalies significatives quand l'oral ne suffit pas ; discuter avec la direction (et selon la portée, avec le CA) des **violations de la loi** et de leur effet sur le rapport.
- Informer **assez tôt** pour que la direction puisse corriger ; distinguer anomalies **connues** et **possibles**.
- Demander de corriger tout ce qui n'est pas manifestement insignifiant ; les anomalies non corrigées sont évaluées seules et **cumulées** ([[msa:III.5.2]], [[nach:isa450]]).
""")
msa('III.5.6', """
- **Revue parallèle** pendant tout l'audit : principe du **double contrôle** (« quatre yeux »), qui réduit le risque d'audit surtout sur les tâches complexes ([[msa:III.4.7]]).
- **Revue finale** : tous les résultats sont réunis pour l'entretien final et le rapport, les points en suspens réglés, les programmes **entièrement traités** ou remplacés par des procédures alternatives, l'assurance raisonnable obtenue pour toutes les assertions significatives.
- C'est aussi l'occasion de juger la **qualité** et l'**intégralité** des travaux.
""")
msa('III.5.8', """
- **Entretien final** avec le client (pas exigé par la loi mais usuel) avant la remise du rapport : présenter les conclusions, lever les **malentendus**, recueillir sa **position**, entretenir la confiance.
- **Séance de clôture** avec l'équipe : déroulement, résultats, points à reprendre ; consigner les **enseignements pour l'année suivante** (éventuellement dans le dossier permanent).
""")
msa('III.6.3', """
- Contrôles au **niveau de l'entité** (y compris **CGI**) : vérifiés **chaque année**.
- Contrôles au **niveau des processus** : vérifiés régulièrement s'ils couvrent des risques importants ; **rotation** possible si rien de majeur n'a changé, mais tous les contrôles clés importants doivent être revus selon un cycle de **trois ans au plus** ([[nach:nas890:35]]).
- L'auditeur peut tenir compte des tests de procédures réalisés **par la direction** (en les évaluant).
""")
msa('III.6.4', """
- Le programme définit, pour chaque **contrôle clé**, comment vérifier qu'un SCI conforme aux exigences du CA **existe**, est **documenté** et est **réellement appliqué** (art. 728a, al. 1, ch. 3, CO).
- La loi suisse ne demande **pas** de tester l'**efficacité** durable (contrairement au *Sarbanes-Oxley Act*).
- Procédures combinées : **entretiens** (insuffisants seuls), **observation**, examen de documents et de rapports, **vérification** (refaire un calcul), **tests de cheminement** (*walk-through*) — très efficaces —, suivi des transactions dans les systèmes.
- Le **tableau 63/1** donne des exemples de procédures pour chaque composante du SCI (environnement de contrôle, évaluation des risques, information et communication, activités de contrôle, surveillance), au niveau de l'entité et des processus.
""")
msa('III.6.6', """
- C'est l'**auditeur du groupe** qui vérifie l'existence du **SCI à l'échelle du groupe** : contrôles du groupe (ex. audit interne), contrôles du **processus de consolidation**, exigences de la direction du groupe.
- Les contrôles dans les entités sont en général vérifiés par les **auditeurs des composants**, sur **instructions** précises de l'équipe du groupe.
- Choix des composants : en tenant compte de l'évaluation des risques du **CA de la société mère**, des postes importants et des **risques spécifiques** (voir [[nach:nas890:65]]).
- Un composant **nouvellement acquis** entre dans la sélection au plus tard l'**année suivant** son acquisition ; une attestation étrangère existante (ex. SOX 404) peut être utilisée.
""")
msa('III.7.4', """
- **Dividende intermédiaire** (art. 675a CO) : distribution prélevée sur le **bénéfice de l'exercice en cours** (après imputation d'une perte reportée), décidée par l'AG sur la base de **comptes intermédiaires** établis selon l'art. 960f CO.
- Ces comptes doivent être **audités** par l'organe de révision, sauf exceptions légales (société sans organe de révision ou accord de tous les actionnaires sans mise en danger des créanciers).
- Pas de délai légal pour la décision ; un dividende intermédiaire décidé **après la clôture** est un **événement postérieur** à mentionner dans l'annexe (art. 959c, al. 2, ch. 13, CO) — il ne peut **pas** être comptabilisé comme dette de l'exercice écoulé.
""")
msa('III.7.6', """
Formes **mixtes** de distribution, illustrées par des exemples chiffrés :
- dividende **extraordinaire** (bénéfice reporté) + dividende **intermédiaire** : l'organe de révision ne se prononce que sur ce qu'il audite, mais vérifie que les **liquidités** suffisent pour l'**ensemble** des distributions ;
- dividende intermédiaire + **remboursement de la réserve légale issue du capital** : chaque élément suit sa propre base (comptes intermédiaires ou derniers comptes approuvés) et ses conditions légales.
📌 Règle commune : vérifier la **conformité à la loi et aux statuts** et la capacité de payer sans mettre en danger les créanciers ([[msa:III.7.1]]).
""")
msa('III.8.1', "Le chapitre **Rapport** passe en revue : le **rapport résumé** à l'AG ([[msa:III.8.2]]), le **rapport détaillé** au CA ([[msa:III.8.3]]), les autres communications ([[msa:III.8.4]]), l'**obligation de renseigner** ([[msa:III.8.5]]) et les états financiers supplémentaires selon une norme comptable reconnue ([[msa:III.8.6]]).")

# ── Partie IV : audit de groupe ──────────────────────────────────────
msa('IV.1.3', """
- Le MSA 2024 décrit encore l'**ancienne** ISA-CH 600 (édition 2022 des NA-CH).
- La **ISA-CH 600 révisée** (approche fondée sur les risques, voir [[nach:isa600]]) s'applique aux comptes consolidés des exercices commençant **dès le 15 décembre 2024** ; application anticipée possible si les ISA-CH 315 et 220 révisées sont aussi appliquées.
⚠️ Pour l'examen, raisonner avec la **norme révisée** de la NA-CH 09-2026 et utiliser le MSA pour la pratique suisse.
""")
msa('IV.2.1', """
- Les comptes consolidés (art. 963 ss CO) sont soumis au **contrôle ordinaire** par un **expert-réviseur agréé** ou une entreprise **sous surveillance de l'État** (art. 727b CO) ; ISA-CH 210 et 220 s'appliquent à l'acceptation ([[msa:IV.2.1.1]]).
- Avant d'accepter : pouvoir obtenir des éléments probants suffisants, **connaître les auditeurs des composants** (compétence, éthique, indépendance, environnement réglementaire) et le groupe ([[msa:IV.2.1.2]]).
- **Déclaration écrite d'acceptation** de l'élection ; nouvelle confirmation de mission en cas de changement important ([[msa:IV.2.1.3]]).
- **Premier audit** : appliquer ISA-CH 510, contacter l'auditeur précédent (avec consentement) pour le bilan d'ouverture consolidé ([[msa:IV.2.1.4]]).
""")
msa('IV.2.2', """
- Chaque année, vérifier que les conditions de **poursuite** du mandat sont réunies (faut-il renouveler la confirmation de mission ?).
- Approfondir la connaissance du groupe : **contrôles au niveau du groupe**, procédures de **consolidation**, processus d'établissement des comptes consolidés et **instructions** aux composants.
- Organiser la collaboration : interlocuteurs disponibles, **documents préparés** à l'avance (structure juridique, composants, coentreprises, sociétés associées, parties liées ; organisation comptable ; directives du groupe…).
""")
msa('IV.3.2', """
- Approfondir pendant la planification la connaissance du groupe : **activités**, environnement, **processus de consolidation**, SCI (dont **contrôles généraux au niveau du groupe**), systèmes d'information des composants ; en audit récurrent, mettre à jour et mesurer l'effet des **changements**.
- Points à collecter (comme en [[msa:III.3.6.3]]) : secteur et cadre légal, caractéristiques du groupe, objectifs, stratégies et risques, mesure de la performance.
- **Indicateurs de risque** pour les comptes consolidés : structures **complexes**, gestion et surveillance insuffisantes, contrôles du groupe absents ou inefficaces, risques propres à certains **pays**, traitement incertain d'**entités ad hoc**, **parties liées**, dates de clôture **divergentes**, politique fiscale **agressive**, erreurs de consolidation passées.
- Points à analyser en plus : **périmètre** de consolidation (opinion provisoire sur son exactitude), **SCI** du groupe (existence à attester, [[nach:nas890]]), systèmes d'information, référentiel, analyse des comptes du groupe.
""")
msa('IV.3.4', """
- Le **programme d'audit** du groupe découle des **priorités** fixées selon les risques : nature, étendue et calendrier des procédures au niveau des assertions, seuils, procédures analytiques ([[msa:III.3.13]]).
- Si l'équipe du groupe planifie des étapes à la place des auditeurs de composants, elle leur donne des **instructions** ; la stratégie et le programme sont revus par les responsables de l'audit du groupe.
- **Dates de clôture différentes** des composants : tolérées dans certaines limites par le référentiel, mais l'équipe vérifie la conformité et les **transactions importantes** survenues entre les deux dates.
""")
msa('IV.3.6', """
Les **instructions** du groupe imposent un modèle de **rapport des auditeurs des composants**, qui contient :
- les **attestations** : respect des exigences de qualité, d'**éthique et d'indépendance** du groupe et des instructions ; identification des informations financières couvertes ;
- les **constatations** : non-conformités à la loi pouvant entraîner une anomalie significative, relevé des **anomalies non corrigées** (au-dessus du seuil fixé par le groupe), indices de **biais** de la direction, **faiblesses significatives** du SCI, autres faits importants ;
- un exposé clair des constatations et des conclusions (mémorandum et/ou rapport).
""")
msa('IV.5', """
- Les auditeurs des composants contrôlent les **états financiers « apurés »** (le *reporting package*) qui servent à la consolidation — pas forcément les comptes statutaires, qui peuvent différer sur le fond et la forme.
- Ils vérifient d'abord que le reporting package est **complet**, juste arithmétiquement et cohérent, que la comptabilité est **régulière**, puis qu'il respecte les **directives du groupe**.
""")
msa('IV.5.1', """
- L'équipe du groupe s'appuie en général sur les auditeurs des composants ; son **implication** dépend de l'**importance** du composant, des **risques importants** et de ce qu'elle sait de l'auditeur.
- Après lecture de leur rapport : entretiens, examen de leur **stratégie** et de leur **évaluation des risques**, procédures complémentaires, participation aux entretiens finaux, **revue de leurs dossiers** ; discussion des conclusions importantes avec eux ou avec la direction.
""")
msa('IV.5.2', """
- Documentation comme pour un audit individuel ([[msa:III.4.7]]), mais **renforcée** : analyse des composants et des **composants importants**, type de travaux par composant (*scoping*), noms des auditeurs, **implication** de l'équipe du groupe dans leurs travaux, procédures et conclusions (dossiers revus, entretiens), **instructions** envoyées et **communications** reçues.
- Toutes les informations financières utilisées — auditées par le groupe, reprises des rapports des composants ou non auditées — doivent être identifiables.
""")
msa('IV.6.2', """
- La consolidation est souvent **automatisée** (module de consolidation du logiciel comptable ou programme séparé) ; pour l'efficacité, inclure l'**environnement informatique** dans les tests de procédures ([[msa:III.3.11]]).
- Points d'attention : **intégration** exacte et complète des données des composants ; **exactitude logique** des règles et du paramétrage au regard des directives du groupe ; **données de base** (périmètre, cours de change et leur mise à jour, première consolidation, **déconsolidation**, minoritaires, report des chiffres de l'exercice précédent) ; **contrôles de plausibilité**.
- Le système peut être testé **avant la clôture** s'il ne change plus ensuite ; les **écritures manuelles** de clôture, elles, se contrôlent à la date des comptes.
- Consolidation sur **tableur** (petits groupes) : contrôles facilement manipulables → plus de **contrôles de substance**.
""")
msa('IV.6.3', """
Le contrôle des comptes du groupe commence par les informations financières **à intégrer** et leur **conversion** :
1. **Périmètre de consolidation** : toutes les entités contrôlées sont-elles intégrées, et seulement elles ([[msa:IV.6.3.1]]) ?
2. **Saisie** des informations financières des composants dans la consolidation ([[msa:IV.6.3.2]]).
3. **Conversion des monnaies** étrangères selon le référentiel ([[msa:IV.6.3.3]]).
4. **Consolidation proportionnelle** le cas échéant ([[msa:IV.6.3.4]]).
""")
msa('IV.6.4', """
L'équipe du groupe audite le **passage** des informations des composants aux comptes consolidés :
- **exactitude formelle** de la consolidation ([[msa:IV.6.4.1]]) ;
- **bilan consolidé** : consolidation du capital, goodwill, éliminations de créances et dettes, bénéfices internes, mise en équivalence ([[msa:IV.6.4.2]]) ;
- **compte de résultat** (éliminations de produits et charges internes, dividendes) ([[msa:IV.6.4.3]]) ;
- **tableau des flux de trésorerie** ([[msa:IV.6.4.4]]), **annexe** ([[msa:IV.6.4.5]]), **tableau des capitaux propres** ([[msa:IV.6.4.6]]) et **informations sectorielles** ([[msa:IV.6.4.7]]).
""")
msa('IV.6.5', """
- Dernière étape : la **présentation** et la **publication** des comptes consolidés sont-elles conformes au référentiel, compte tenu de **toutes** les constatations — y compris les anomalies des composants **cumulées** ?
- Partir des comptes **approuvés par le CA** et destinés aux actionnaires ; les **rapprocher** des valeurs sous-jacentes, contrôler les **corrections manuelles** (reclassements, réévaluations).
- Référentiel d'image fidèle : juger si les comptes consolidés donnent, **dans leur ensemble**, une image fidèle du patrimoine, de la situation financière et des résultats.
""")
msa('IV.7.1', """
Travaux types demandés aux **auditeurs des composants** par les instructions du groupe :
- contrôler que le **reporting package** est complet, juste et cohérent, et le rapprochement avec les comptes statutaires ;
- apprécier la **qualité de la tenue des comptes** ;
- vérifier la conformité aux **directives du groupe** : principes de régularité, inscription au bilan et évaluation, présentation, dates de clôture différentes, conversion des monnaies ;
- documenter les **corrections** nécessaires et les constatations (y compris celles non corrigées de l'an dernier) et leur effet sur le rapport.
""")
msa('IV.7.2', """
Liste de procédures possibles pour l'**équipe du groupe**, à choisir selon les risques :
- utilisabilité des **travaux des auditeurs de composants** et utilisation de leurs résultats ([[msa:IV.7.2.1]], [[msa:IV.7.2.2]]) ;
- **périmètre**, **saisie** des informations, **conversion** ([[msa:IV.7.2.3]] à [[msa:IV.7.2.5]]) ;
- exactitude formelle, **consolidation du capital**, **bénéfices internes**, **créances et dettes**, **mise en équivalence**, écritures de consolidation, produits de participations, produits et charges ([[msa:IV.7.2.6]] à [[msa:IV.7.2.13]]) ;
- consolidation des **flux de trésorerie**, des **capitaux propres**, des **immobilisations**, information **sectorielle**, **annexe**, puis présentation et publication ([[msa:IV.7.2.14]] à [[msa:IV.7.2.19]]).
""")
msa('IV.8.1', """
- En fin d'audit, des **procédures analytiques** sur les comptes consolidés **tels qu'ils seront présentés** vérifient qu'ils sont cohérents avec ce que l'équipe sait du groupe et de son environnement.
- Elles étayent les conclusions par poste, signalent les écarts à **expliquer** (changements de périmètre, effets de change, éléments exceptionnels) et d'éventuelles zones à approfondir.
""")
msa('IV.8.2', """
- Beaucoup d'éléments du groupe ne laissent pas de trace documentaire (provisions, **goodwill**, corrections centrales, **business plans**) : l'équipe interroge la direction du groupe et le **CA**.
- Le CA doit fournir **tous les renseignements** utiles, **par écrit** sur demande (art. 730b, al. 1, CO).
- Une **déclaration d'intégralité** écrite du CA (lettre d'affirmation) est obtenue pour les comptes consolidés ([[nach:isa580]]).
""")
msa('IV.8.3', """
- **Rapport à l'AG** sur les comptes consolidés selon [[nach:nas700]] ([[msa:IV.8.3.1]]).
- **Communication** avec la direction du groupe et les personnes chargées de sa surveillance : approche, points importants, faiblesses, fraudes, préoccupations sur les travaux des composants ([[msa:IV.8.3.2]]).
- **Événements postérieurs** au niveau du groupe jusqu'à la date du rapport ([[msa:IV.8.3.3]]).
""")
