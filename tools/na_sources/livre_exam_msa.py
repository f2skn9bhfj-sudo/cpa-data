# Compléments examen par chapitre du MSA (s'ajoutent aux chiffres, pièges et quiz des leçons). Mots propres.
from livre_lib import msax

msax('I.1',
pieges=["Croire que l'audit **garantit** l'absence de fraude ou la santé de l'entreprise : c'est l'**écart d'attentes** ([[msa:I.1.5]])."],
quiz=[("Quelle différence entre assurance raisonnable et assurance limitée ?", "Raisonnable : risque réduit à un niveau **faible**, conclusion **positive** ; limitée : risque plus élevé, conclusion **négative** ([[msa:I.1.1.3]]).")])

msax('II.3',
retenir=["Les **NA-CH** et ISQM-CH 1 / 2 sont obligatoires ; les **RA** orientent ; la **NCR** régit le contrôle restreint ([[msa:II.3.1]])."],
quiz=[("Quelles normes de gestion de la qualité un cabinet doit-il appliquer ?", "**ISQM-CH 1** (système du cabinet) et **ISQM-CH 2** (revue de la qualité des missions) ([[nach:pp:6]]) ; le MSA 2024 cite encore l'ancienne **ISQC-CH 1**, avec **ISA-CH 220** au niveau de la mission ([[msa:II.3.2]]).")])

msax('III.2',
retenir=["En audit légal, l'organe de révision est **élu par l'AG** (SA, art. 698 CO) et lui remet une **déclaration écrite d'acceptation** en vue de l'inscription au registre du commerce (inutile en cas de réélection) ; une confirmation écrite de mission précise les responsabilités ([[msa:III.2.2]], [[nach:isa210]])."],
quiz=[("La lettre de mission peut-elle limiter l'étendue d'un audit légal ?", "Non : l'étendue d'un audit prescrit par la loi ne peut pas être **limitée** (une extension reste possible) ; des motifs peu clairs ou liés à des anomalies conduisent au refus ([[msa:III.2.2]]).")])

msax('III.5',
retenir=[
    "Fin d'audit : **analytique finale**, évaluation des **anomalies**, **événements postérieurs**, **autres informations**, revue du dossier, **déclaration d'intégralité**, entretien final ([[msa:III.5.1]] à [[msa:III.5.8]]).",
    "Revue du dossier selon le principe des **quatre yeux**, en parallèle et à la fin ([[msa:III.5.6]]).",
],
chiffres=["Déclaration d'intégralité : datée **au plus près** de la date du rapport, jamais après ([[nach:isa580:14]])."],
quiz=[
    ("À quoi servent les procédures analytiques de fin d'audit ?", "Vérifier que les comptes, **dans leur ensemble**, sont cohérents avec la connaissance de l'entreprise et repérer un risque non identifié ([[msa:III.5.1]])."),
    ("L'entretien final est-il obligatoire ?", "Non, pas légalement, mais il est usuel : présenter les conclusions et lever les malentendus avant le rapport ([[msa:III.5.8]])."),
])

msax('III.6',
chiffres=["Contrôles au niveau de l'entité et CGI : **chaque année** ; contrôles de processus : cycle de **3 ans au plus** ([[msa:III.6.3]])."],
quiz=[("Quelles procédures pour vérifier l'existence du SCI ?", "Entretiens, observation, examen de documents, vérification, **walk-through**, suivi des transactions — les entretiens seuls ne suffisent pas ([[msa:III.6.4]]).")])

msax('III.9',
retenir=[
    "Rapport de rémunération des sociétés **cotées** : vérifié par une entreprise de révision **sous surveillance de l'État** (art. 728a, al. 1, ch. 4, CO) ([[msa:III.9.2]]).",
    "Art. 734a–734d : **conformité** des indications quantitatives (indemnités, prêts, crédits, participations, options) ; art. 734e–734f : **complétude** des informations (mandats externes, représentation des sexes) ([[msa:III.9.2]]).",
],
quiz=[("L'organe de révision juge-t-il le montant des rémunérations ?", "Non : il vérifie la **conformité** des indications à la loi et aux statuts, pas leur caractère raisonnable ([[msa:III.9.2]]).")])

msax('IV.2',
retenir=["Avant d'accepter : expert-réviseur agréé ou entreprise **sous surveillance de l'État**, connaissance des **auditeurs des composants**, déclaration écrite d'**acceptation** ([[msa:IV.2.1]])."],
quiz=[("Que vérifier chaque année pour la poursuite du mandat de groupe ?", "Les conditions de poursuite, s'il faut **modifier** la confirmation de mission, et la connaissance du groupe (contrôles, consolidation) ([[msa:IV.2.2]]).")])

msax('IV.3',
retenir=[
    "Planification du groupe : connaissance du groupe et du **périmètre**, stratégie, **programme**, **instructions** et collaboration avec les auditeurs des composants ([[msa:IV.3.1]] à [[msa:IV.3.6]]).",
    "Le rapport des auditeurs de composants suit un **modèle** imposé par les instructions ([[msa:IV.3.6]]).",
],
pieges=["Des dates de clôture **différentes** sont tolérées dans certaines limites, mais il faut vérifier les **transactions importantes** entre les deux dates ([[msa:IV.3.4]])."],
quiz=[
    ("Citez trois indicateurs de risque pour les comptes consolidés.", "Structures complexes, **entités ad hoc**, parties liées, dates de clôture divergentes, fiscalité agressive, erreurs de consolidation passées ([[msa:IV.3.2]])."),
    ("Que contient le rapport de l'auditeur d'un composant ?", "Attestations (qualité, éthique, indépendance), anomalies non corrigées, non-conformités, **biais**, faiblesses significatives, conclusions ([[msa:IV.3.6]])."),
])

msax('IV.4',
retenir=["L'annexe consolidée indique les règles d'**évaluation** et de **consolidation** ; dérogation → l'indiquer et donner d'autres informations (art. 963b, al. 3, CO) ([[msa:IV.4]])."],
quiz=[("Pourquoi contrôler les directives internes du groupe ?", "Elles traduisent le référentiel (CO, RPC, IFRS) pour **tout** le processus, des composants aux comptes consolidés : informations **complètes** et correctement présentées ([[msa:IV.4]]).")])

msax('IV.5',
retenir=["Les auditeurs des composants contrôlent les comptes **« apurés »** (*reporting package*), pas forcément les comptes statutaires ([[msa:IV.5]])."],
quiz=[("Que doit documenter l'équipe du groupe en plus d'un audit individuel ?", "Analyse des composants, *scoping*, implication dans leurs travaux, instructions envoyées et communications reçues ([[msa:IV.5.2]]).")])

msax('IV.6',
pieges=[
    "Écritures de consolidation **manuelles** de clôture : à contrôler à la date des comptes, pas en cours d'année ([[msa:IV.6.2]]).",
    "Consolidation sur **tableur** : contrôles facilement manipulables → davantage de **contrôles de substance** ([[msa:IV.6.2]]).",
],
quiz=[
    ("Que tester dans un logiciel de consolidation ?", "Intégration exacte des données, **exactitude logique**, données de base (périmètre, cours de change, première consolidation, déconsolidation, minoritaires), plausibilité ([[msa:IV.6.2]])."),
    ("Par quoi commence l'audit des comptes du groupe ?", "Le **périmètre**, la saisie des informations des composants et la **conversion** des monnaies ([[msa:IV.6.3]])."),
])

msax('IV.7',
quiz=[("Citez quatre éliminations à contrôler en consolidation.", "**Consolidation du capital**, **bénéfices internes**, **créances et dettes**, **produits et charges** internes (et dividendes intragroupe) ([[msa:IV.7.2]]).")])

msax('IV.8',
retenir=["Fin de l'audit de groupe : **analytique** sur les comptes consolidés, **déclaration d'intégralité** du CA, rapport et communications, **événements postérieurs** ([[msa:IV.8.1]] à [[msa:IV.8.3]])."],
quiz=[("🇨🇭 Le CA doit-il renseigner l'auditeur du groupe par écrit ?", "Oui, sur demande : il doit lui fournir tous les renseignements utiles, **par écrit** si demandé (art. 730b, al. 1, CO) ([[msa:IV.8.2]]).")])

msax('V.I',
retenir=[
    "Comptes intermédiaires établis comme des comptes annuels (art. 960f CO : bilan, compte de résultat, annexe) ; la loi ne dit **pas quand** les établir — d'autres dispositions (SA, LFus) le prévoient ([[msa:V.I]]).",
    "Audit = **assurance raisonnable** selon la NA-CH ; un **examen succinct** (review) ne donne qu'une assurance limitée ([[msa:V.I]]).",
],
quiz=[("Pourquoi un dividende intermédiaire exige-t-il des comptes intermédiaires ?", "Parce qu'il est prélevé sur le **bénéfice de l'exercice en cours** (art. 675a CO), qui doit être établi et en principe audité ([[msa:III.7.4]]).")])
