# Cours MSA — Partie III.4 (exécution) : III.4.1 à III.4.8. Rédaction propre.
from cours_lib import B, les

les('msa-III.4-a', 'III', "Exécuter l'audit : éléments probants et tests de procédures",
    ['III.4.1', 'III.4.2'],
    """
    L'opinion repose sur des **éléments probants suffisants (quantité) et appropriés (qualité : pertinence et fiabilité)**
    ([[nach:isa500]]). Deux familles de procédures : les **tests de procédures** (le SCI fonctionne-t-il efficacement ?) et les
    **contrôles de substance** (les montants sont-ils justes ?). Si l'auditeur veut s'appuyer sur un contrôle, il doit le tester
    sur **toute la période** concernée ; un contrôle **automatisé** avec des ITGC efficaces se teste avec **un seul cas**.
    """,
    [
        B("Éléments probants : ce qui fait leur force", 'III.4.1.1', """
        - Sont des éléments probants **toutes** les informations sur lesquelles l'auditeur fonde son opinion : documents comptables (pièces, enregistrements) **et** informations d'autres sources.
        - **Fiabilité** croissante : **externe** > interne ; **obtenu directement** par l'auditeur > indirectement ; **écrit** > oral ; **original** > copie ; interne produit sous un **SCI efficace** > SCI faible.
        - Préparer l'**équipe** (réunion de lancement : client, risques, stratégie, priorités) et utiliser des **outils** (manuels, check-lists, logiciels).
        """),
        B("Le déroulement de l'exécution", 'III.4.1.4', """
        1. Identifier les risques et définir les réponses générales.
        2. Mettre en œuvre les procédures au niveau des **assertions** (tests de procédures et/ou contrôles de substance).
        3. Évaluer si les éléments probants sont **suffisants et appropriés**.
        4. **Documenter** procédures, résultats et conclusions ([[nach:isa230]] par. 8).

        - Le contrôle de la **présentation** et de l'**annexe** se fait plutôt en fin d'audit — le faire plus tôt évite les mauvaises surprises.
        - **SCI fiable** → beaucoup de travaux **en cours d'année** (intérim) ; **SCI faible** → travaux **proches de la clôture** et plus de substance.
        - L'évaluation des risques est **continue** : un contrôle qui ne fonctionne plus (départ d'une personne clé, processus modifié, contrôle bâclé) ou une information inattendue → réviser l'évaluation et les procédures. Éléments probants insuffisants pour une assertion significative → **opinion modifiée**.
        """),
        B("Tests de procédures : à quoi ils servent", 'III.4.2', """
        | | Comprendre le SCI (walkthrough) | Tester l'efficacité (*tests of controls*) |
        |---|---|---|
        | Question | Le contrôle est-il **conçu** correctement et **mis en œuvre** ? | A-t-il **fonctionné** correctement **pendant la période** ? |
        | Quand obligatoire | Toujours, pour les contrôles pertinents | Si l'auditeur veut **s'appuyer** sur le contrôle, ou si la substance seule **ne suffit pas** |

        - Si l'auditeur ne peut pas ou ne veut pas se fier au SCI → opinion à partir des **procédures analytiques de substance** et des **vérifications de détail**.
        - Dans les entités à **très gros volumes** (banques, assurances), tester le SCI devient **incontournable**.
        """),
        B("Étendue, procédures et calendrier des tests", 'III.4.2.2', """
        **Étendue** : elle augmente avec la **fréquence** du contrôle, la **durée** pendant laquelle on veut s'y fier et le **degré de confiance** recherché. Exception : un contrôle **automatisé** se déroule toujours de la même façon → si les **ITGC** sont efficaces, **un seul test** suffit (*test of one*).

        **Procédures possibles** : entretiens, **observation**, **inspection** de traces du contrôle (visa, rapprochement signé), **réexécution** du contrôle par l'auditeur, techniques assistées par ordinateur, walkthrough, rapports de l'audit interne.

        ⚠️ Un **entretien seul** ne suffit **jamais** à prouver l'efficacité d'un contrôle.

        **Calendrier** : tests à une **date** (ex. observation de l'inventaire) ou sur une **période**. Des tests faits en **intérim** doivent être complétés pour la **période restante** jusqu'à la clôture (procédures complémentaires, au moins des entretiens et une revue des changements). Les contrôles couvrant un **risque important** se testent **chaque année**.
        """),
    ],
    retenir=[
        "Éléments probants : suffisants (quantité) et appropriés (pertinence + fiabilité).",
        "Fiabilité : externe > interne ; direct > indirect ; écrit > oral ; original > copie.",
        "Tests de procédures obligatoires si l'on s'appuie sur les contrôles ou si la substance ne suffit pas.",
        "Contrôle automatisé + ITGC efficaces → test of one.",
        "Tests en intérim → compléter pour la période restante.",
    ],
    pieges=[
        "Croire qu'un walkthrough prouve l'efficacité sur l'année.",
        "Se contenter d'entretiens pour tester un contrôle.",
        "Oublier la période entre l'intérim et la clôture.",
    ],
    quiz=[
        ("Pourquoi un seul test peut-il suffire pour un contrôle automatisé ?", "Parce qu'un programme fait toujours la même chose : si les contrôles IT généraux (changements, accès) sont efficaces, un seul cas représente toute la période."),
        ("Le SCI d'une PME est faible. Effet sur le calendrier de l'audit ?", "Plus de contrôles de substance, réalisés plutôt à la clôture ou après."),
    ])

les('msa-III.4.3', 'III', "Les contrôles de substance : assertions, procédures analytiques, vérifications de détail, confirmations",
    ['III.4.3'],
    """
    Les contrôles de substance vérifient les **assertions** de la direction. Ils sont **obligatoires** pour tous les flux, soldes et
    informations significatifs. Deux formes : **procédures analytiques de substance** (plausibilité, surtout pour des flux homogènes)
    et **vérifications de détail** (pièces, inventaire, confirmations, recherche de dettes non comptabilisées). Pour un **risque
    important** traité par la seule substance, il faut **au moins des vérifications de détail**.
    """,
    [
        B("Les assertions (tableau refait)", 'III.4.3', """
        | Flux d'opérations et événements (exercice) | Soldes de fin d'exercice | Présentation et informations |
        |---|---|---|
        | **Réalité** (les opérations ont eu lieu) | **Existence** | Réalité, droits et obligations des informations |
        | **Exhaustivité** | **Droits et obligations** | **Exhaustivité** des informations |
        | **Exactitude** | **Exhaustivité** | **Classification et compréhensibilité** |
        | **Séparation des exercices** (cut-off) | **Évaluation et imputation** | **Exactitude et évaluation** |
        | **Classification** (bons comptes) | | |

        💡 **Sens du test** : pour l'**existence/réalité**, on part du **compte** vers la pièce (surestimation) ; pour l'**exhaustivité**, on part de la **source** (pièce, événement) vers le compte (sous-estimation).

        🧮 Exemple : bonus de la direction lié au chiffre d'affaires → risque de produits gonflés → confirmations des **conditions des contrats** auprès des clients, entretiens avec des **commerciaux** hors finance sur d'éventuels accords modifiés.
        """),
        B("Les procédures analytiques de substance", 'III.4.3.1', """
        On compare les montants à une **attente** de l'auditeur (année précédente, budget, calcul de plausibilité, données non financières, secteur) et on **investigue** les écarts importants ([[nach:isa520]]).

        **Deux usages obligatoires** + un usage possible :
        - à la **planification** : comprendre l'entité, repérer les risques ([[msa:III.3.7]]) ;
        - en **fin d'audit** : les comptes sont-ils cohérents avec ce que l'auditeur sait ? ([[msa:III.5.1]]) ;
        - comme **contrôle de substance** pendant l'audit (facultatif).

        **Conditions** pour qu'elles servent de substance : assertion qui s'y prête, **données fiables** (externes, issues d'un SCI fiable, déjà auditées, de sources diverses), attente **assez précise** pour détecter une anomalie significative, **seuil d'écart** acceptable défini à l'avance.

        **Limites** : elles ne vérifient pas une **autorisation** ; certains postes ne s'y prêtent pas (**provisions** : pas d'attente fiable) ; d'autres s'y prêtent très bien (**amortissements** d'immeubles stables, charges sociales ≈ % des salaires, intérêts ≈ taux × dette moyenne).
        """),
        B("Les vérifications de détail", 'III.4.3.2', """
        Elles portent surtout sur les opérations **non courantes** et sur les soldes. Faites en intérim, elles laissent un risque pour la période jusqu'à la clôture.

        | Procédure | Assertions visées | À retenir |
        |---|---|---|
        | **Participation à l'inventaire physique** ([[nach:isa501]]) | Existence, état | **Obligatoire** si les stocks sont significatifs et que c'est faisable : évaluer les instructions, observer les comptages, faire des comptages tests (dans les deux sens), noter les articles obsolètes et le cut-off |
        | **Recherche de dettes non comptabilisées** | **Exhaustivité** (et en partie évaluation) | Après la clôture : factures reçues et paiements **postérieurs**, entretiens, analytique du compte de résultat |
        | **Confirmations externes** ([[nach:isa505]]) | Existence, exhaustivité, droits et obligations, cut-off (rarement l'évaluation) | Banques, clients, fournisseurs, avocats, dépositaires, garanties, accords accessoires (*side letters*) |
        """),
        B("Les confirmations externes en pratique", 'III.4.3.2.3', """
        | | Confirmation **positive** | Confirmation **négative** |
        |---|---|---|
        | Réponse attendue | **Toujours** (accord ou désaccord, ou le tiers indique le solde) | **Seulement en cas de désaccord** |
        | Force probante | **Forte** | **Faible** : un silence ne prouve rien |
        | Quand ? | Cas normal, risque élevé | En complément, pour **beaucoup de petits soldes**, risque **faible**, peu d'anomalies attendues |

        - L'auditeur garde le **contrôle du processus** : il vérifie les noms, adresses et montants, **envoie lui-même** les demandes, reçoit les réponses (enveloppe-réponse à son adresse ; en électronique : authenticité, traçabilité, auditeur en copie).
        - **Écarts** : les analyser, faire corriger si besoin, et se demander si la cause touche aussi les soldes **non confirmés**.
        - **Doute sur l'authenticité** → recontacter l'expéditeur, envisager une **fraude**.
        - **Pas de réponse** après relance → **procédures alternatives** obligatoires : encaissements ou paiements **après** la date, pièces sous-jacentes (commandes, bons de livraison, factures, notes de crédit), correspondance.
        - Si la **direction refuse** l'envoi : en connaître les raisons, évaluer leur vraisemblance (risque de fraude ?) et faire des procédures alternatives ; si elles ne suffisent pas → communiquer au CA et envisager une **opinion modifiée**.
        """),
    ],
    retenir=[
        "Assertions : réalité/existence, exhaustivité, exactitude/évaluation, cut-off, classification, droits et obligations, présentation.",
        "Existence : du compte vers la pièce ; exhaustivité : de la pièce vers le compte.",
        "Procédures analytiques obligatoires à la planification et en fin d'audit.",
        "Risque important traité par la substance seule → vérifications de détail obligatoires.",
        "Inventaire : présence obligatoire si significatif et faisable.",
        "Confirmation positive sans réponse → procédures alternatives.",
    ],
    pieges=[
        "Tester l'exhaustivité en partant des soldes comptabilisés.",
        "Considérer un silence à une confirmation négative comme une preuve.",
        "Laisser le client envoyer et recevoir les confirmations.",
        "Utiliser des procédures analytiques pour les provisions.",
    ],
    quiz=[
        ("Quelle procédure couvre le mieux l'exhaustivité des dettes fournisseurs ?", "La recherche de dettes non comptabilisées : factures et paiements après la clôture, entretiens, analytique."),
        ("Un client ne répond pas à une demande de confirmation positive. Que fais-tu ?", "Relance, puis procédures alternatives : encaissements postérieurs, pièces de livraison et factures, correspondance."),
    ])

les('msa-III.4.4', 'III', "Les techniques d'audit et l'analyse de données (CAAT, ADT, RPA)",
    ['III.4.4', 'III.4.6'],
    """
    Pour les procédures analytiques, l'auditeur dispose de comparaisons (années précédentes, budget, secteur), de **ratios**,
    d'analyses de **tendances** et de **liens de causalité** entre postes. Pour les vérifications de détail : pièces justificatives,
    recalcul, **rapprochements**, examen critique, étude de dossiers, entretiens et observation. L'informatique permet d'analyser
    **100 % des données** (techniques assistées par ordinateur, analyse de données, RPA).
    """,
    [
        B("Techniques pour les procédures analytiques", 'III.4.4.1', """
        | Technique | Idée | Attention |
        |---|---|---|
        | **Comparaison avec l'an dernier** | Absolue ou en ratios ; presque toujours possible | Pas pour une société nouvelle, une réorientation ou une fusion |
        | **Ratios** | Liquidité, financement, rentabilité, mais aussi productivité, **rotation des stocks**, utilisation des capacités | À comparer au budget, à plusieurs années et au secteur |
        | **Comparaison budgétaire** | Réel vs **attentes de la direction** | Risque que la direction « force » le budget (bénéfices non réalisés : violation du principe d'imparité) |
        | **Analyse des états financiers** | Structure, retraitement (réserves latentes, éléments exceptionnels), statistiques complémentaires | Sert à la fois à la planification et comme procédure |
        | **Liens de causalité** | Des postes liés se vérifient l'un par l'autre (ventes ↔ créances ↔ TVA ; salaires ↔ charges sociales) | Base des **domaines d'audit** |
        | **Tendances, comparaisons sectorielles, benchmarking** | Situer l'entreprise par rapport au passé et aux concurrents | Données sectorielles parfois difficiles à obtenir pour les PME |
        """),
        B("Techniques pour les vérifications de détail", 'III.4.4.2', """
        - **Pièces justificatives** : sur papier ou **à l'écran** (archivage électronique) ; vérifier l'exhaustivité et l'exactitude des données produites par le système.
        - **Contrôle arithmétique** : peu utile si l'informatique calcule et que les ITGC fonctionnent ; mieux vaut **tester le processus**.
        - **Concordance et reports** : rapprocher les **livres auxiliaires** et le **grand livre**, les soldes d'ouverture et de clôture.
        - **Examen critique** (*scanning*) : première impression, choix des sondages, repérage d'écritures inhabituelles et d'événements postérieurs.
        - **Étude de dossiers** : faits sans trace comptable (garanties données, procès en cours), solvabilité des clients.
        - **Entretiens, visites sur place, observation** : comprendre la branche et voir les processus réels.
        """),
        B("L'informatique comme outil de l'auditeur", 'III.4.6', """
        | Usage | Exemple |
        |---|---|
        | **Sélection** d'échantillons | Tirage aléatoire ou par critères dans toutes les écritures |
        | **Vérification de détail / exhaustive** | Recalcul de tous les amortissements, de toutes les factures |
        | **Analyses** | Doublons, trous de numérotation, écritures le week-end, montants ronds, écritures manuelles de clôture (risque de **contournement**) |
        | **Tests d'application** | **Environnement de test** (même programme et paramétrage que la production), **traitement parallèle**, **données de test** |
        | **RPA** (robots) | Extraire des preuves, tirer des échantillons, rapprocher des confirmations avec les créances, documenter |

        - Avec un logiciel d'audit, l'auditeur importe les données ; s'il utilise les outils du **client**, il doit s'assurer que les données et les résultats sont **exacts et intacts** (d'où l'importance des **ITGC**).
        - **Scénarios de test** : le client teste surtout des cas normaux (test **constructif**) ; l'auditeur ajoute des cas **limites** et des saisies **interdites** (test **destructif**). Un environnement de test ne reproduit jamais parfaitement la production : il reste un **risque résiduel**.
        """),
    ],
    retenir=[
        "Procédures analytiques : comparaisons, ratios, budget, liens de causalité, tendances, secteur.",
        "Détail : pièces, recalcul, rapprochements, examen critique, dossiers, entretiens et observation.",
        "Avec les outils du client : s'assurer de l'intégrité des données (ITGC).",
        "Test destructif = cas limites et saisies interdites.",
    ],
    pieges=["Recalculer à la main ce que le système calcule au lieu de tester le processus.", "Prendre un budget comme attente « neutre » : ce sont les attentes de la direction."],
    quiz=[("Qu'est-ce qu'un test destructif ?", "Un test d'application avec des cas limites, exceptionnels ou des saisies non autorisées, pour voir si les contrôles les bloquent.")],
    )

les('msa-III.4.5', 'III', "Les sondages en audit : taille, sélection, anomalie tolérable, extrapolation",
    ['III.4.5'],
    """
    On sonde quand un examen exhaustif n'est pas rentable ([[nach:isa530]]). Tous les éléments doivent avoir une **chance d'être
    sélectionnés**. On peut **stratifier** ou sélectionner par **unités monétaires**. L'**anomalie tolérable** ne dépasse jamais le
    seuil de réalisation des travaux. Les anomalies trouvées sont **extrapolées** à la population ; une « erreur isolée » non
    extrapolée est **très rare**.
    """,
    [
        B("Avant de sonder", 'III.4.5.1', """
        - **Population** complète et adaptée à l'objectif (ex. pour l'exhaustivité des dettes : partir des paiements postérieurs, pas du grand livre).
        - Estimer le **taux de déviation attendu** (tests de procédures) ou les **anomalies attendues** (détail). Taux de déviation attendu élevé → ne pas tester les contrôles, faire de la substance. Beaucoup d'anomalies attendues → échantillon **plus grand** ou examen **exhaustif**.
        - **Audit exhaustif** électronique : souvent possible aujourd'hui (ex. recalcul de tous les amortissements).
        """),
        B("Stratification et unités monétaires", 'III.4.5.2', """
        - **Stratifier** = découper la population en sous-groupes homogènes (par montant, par risque) : on peut réduire la taille de l'échantillon **sans** augmenter le risque d'échantillonnage. Ex. : tous les gros soldes + un échantillon des petits.
        - **Sélection par unités monétaires** (MUS) : chaque franc a la même chance d'être tiré, donc les **éléments de grande valeur** ressortent plus souvent ; bonne couverture monétaire avec des échantillons plus petits. Idéal pour la **surestimation** (existence, évaluation), à combiner avec une sélection **systématique**.
        """),
        B("Taille, anomalie tolérable et méthodes de sélection", 'III.4.5.3', """
        - **Taille** : assez grande pour réduire le **risque d'échantillonnage** (conclure à tort que tout va bien, ou que ça va mal) à un niveau acceptable.
        - **Anomalie tolérable** : application du **seuil de réalisation des travaux** à un sondage ; elle peut être **égale ou inférieure**, **jamais supérieure**.

        | Méthode | Principe | Statistique ? |
        |---|---|---|
        | **Aléatoire** | Générateur de nombres aléatoires ; niveau de confiance usuel **95 %** | Oui |
        | **Systématique** | Intervalle = population / taille ; départ au hasard, puis un élément tous les *n* | Oui si le départ est aléatoire ; attention aux populations **structurées** selon l'intervalle |
        | **Au hasard** (*haphazard*) | Choix sans méthode, mais en évitant tout biais (pas toujours le 1er de la page, pas seulement les faciles) | **Non** : pas pour un sondage statistique |
        | **Sélection ciblée** (gros montants, éléments inhabituels) | Pas un sondage : on ne peut **pas** extrapoler | — |

        Si une procédure est impossible sur un élément tiré → élément de **remplacement** ou procédure **alternative** (ex. paiement reçu à la place de la confirmation).
        """),
        B("Évaluer les résultats", 'III.4.5.7', """
        - Analyser **nature et cause** de chaque déviation ou anomalie et son effet sur les autres domaines.
        - **Erreur isolée** (non représentative) : exigences **strictes**, c'est **très rare** — une erreur n'est presque jamais un cas unique.
        - **Extrapoler** les anomalies des vérifications de détail à la population.

        🧮 Exemple (chiffres de l'app) : population 800'000 ; échantillon 200'000 ; anomalies trouvées 18'000, dont 4'000 d'erreur isolée démontrée. Taux = 14'000 / 200'000 = **7 %** → extrapolation 800'000 × 7 % = **56'000** ; total estimé = 4'000 + 56'000 = **60'000**. À comparer à l'anomalie tolérable.
        - Taux de déviation **plus élevé** que prévu → risque de contrôle plus élevé, plus de substance. Anomalies extrapolées proches ou au-dessus de l'anomalie tolérable → étendre les travaux, demander une correction ; l'extrapolation est la **meilleure estimation** mais pas forcément le montant exact à corriger.
        """),
    ],
    retenir=[
        "Tous les éléments doivent pouvoir être tirés (sinon pas de sondage).",
        "Stratification et MUS : échantillons plus petits, accent sur les gros montants.",
        "Anomalie tolérable ≤ seuil de réalisation des travaux.",
        "Sélection au hasard ≠ statistique ; sélection ciblée ≠ sondage.",
        "Extrapoler les anomalies ; l'erreur isolée est très rare.",
    ],
    pieges=[
        "Extrapoler un résultat obtenu avec une sélection ciblée.",
        "Fixer une anomalie tolérable plus élevée que le seuil de planification.",
        "Classer facilement une anomalie comme « isolée » pour ne pas l'extrapoler.",
    ],
    chiffres=["Niveau de confiance usuel d'un sondage statistique : 95 %."],
    quiz=[
        ("Peut-on extrapoler les résultats d'un test sur les 20 plus grosses factures ?", "Non : c'est une sélection ciblée, pas un sondage ; le reste de la population doit être couvert autrement."),
        ("Population 500'000, échantillon 100'000, anomalies 6'000 (aucune isolée). Extrapolation ?", "6 % × 500'000 = 30'000."),
    ])

les('msa-III.4.7', 'III', "La documentation d'audit : contenu, dossiers de travail, clôture, conservation",
    ['III.4.7'],
    """
    L'organe de révision doit **documenter** toutes ses prestations et conserver rapports et pièces importantes **10 ans**
    (art. 730c CO). La documentation doit permettre à un **auditeur expérimenté** qui n'a pas participé à l'audit de comprendre ce
    qui a été fait, ce qui a été trouvé et pourquoi on a conclu ainsi ([[nach:isa230]]). Le dossier est **clos dans les 60 jours**
    après le rapport ; ensuite, plus rien ne se supprime.
    """,
    [
        B("Pourquoi et quoi documenter", 'III.4.7.1', """
        - **Loi** : documenter toutes les prestations ; conserver **10 ans** (aussi sur support électronique, accessible pendant 10 ans) ; permettre de vérifier **efficacement** le respect de la loi (art. 730c CO).
        - **Critère de l'auditeur expérimenté** : il doit comprendre **nature, calendrier, étendue** des procédures, leurs **résultats** et les éléments probants, les **points importants**, les **conclusions** et les **jugements** importants.
        - Documenter aussi : **qui** a fait le travail et **quand**, **qui l'a revu** et quand ; les éléments testés (caractéristiques d'identification) ; les **discussions importantes** (avec qui, quand, quoi) ; les rares **dérogations** à une exigence d'une norme (et comment l'objectif a quand même été atteint) ; les **incohérences** trouvées et leur résolution.
        - Le **rapport détaillé** au CA peut faire partie de la documentation.
        """),
        B("Les dossiers de travail", 'III.4.7.3', """
        - Établis **à temps**, clairs, permettant de **retracer** les travaux ; indiquer que l'audit suit les **NA-CH**.
        - **Structure** : dossier **permanent** (statuts, contrats, organigrammes, informations durables) et dossier **annuel** ; classement chronologique, par thème ou par domaine d'audit.
        - **Référencement** et **signes d'audit** standardisés, renvois croisés.
        - **Formes** : dossiers **standardisés** (homogénéité, efficience, supervision facilitée), **mémos** libres pour les cas particuliers, **documents du client** (avec auteur et date de réception), dossiers **électroniques** (accès, calculs, réutilisation, pas de modification après archivage).
        """),
        B("La clôture du dossier", 'III.4.7.7', """
        | Moment | Ce qui est permis |
        |---|---|
        | Jusqu'à la **date du rapport** | Toutes les procédures d'audit doivent être **terminées** ; éléments probants suffisants à cette date |
        | Entre le rapport et la **mise en forme finale** (en général **≤ 60 jours**) | Seulement de l'**administratif** : supprimer les versions obsolètes, trier, référencer, signer les check-lists, documenter des éléments **déjà obtenus et discutés** avant la date du rapport |
        | Après la mise en forme finale | Plus **rien** ne se supprime ni ne se modifie jusqu'à la fin de la conservation ; un ajout exceptionnel doit indiquer **qui, quand, pourquoi** et l'effet sur les conclusions |

        Après le rapport, l'auditeur n'a plus d'obligation de procédures, sauf ce qui concerne les **événements postérieurs** dont il prend connaissance ([[msa:III.5.4]]).
        """),
        B("Conservation et propriété", 'III.4.7.8', """
        - **10 ans au moins** dès la **date du rapport** ; le dossier peut servir de **preuve** en cas d'action en responsabilité ; conservation électronique recommandée (protection, accès contrôlé, accès consigné).
        - Les dossiers de travail établis par l'auditeur sont la **propriété de l'organe de révision** ; il n'a pas à les remettre au client, mais doit **rendre** les documents que le client lui a confiés (**pas de droit de rétention**).
        """),
    ],
    retenir=[
        "Conservation 10 ans dès la date du rapport (art. 730c CO).",
        "Critère : un auditeur expérimenté extérieur doit tout comprendre.",
        "Procédures terminées à la date du rapport ; mise en forme finale ≤ 60 jours ; ensuite plus de suppression.",
        "Dossiers de travail = propriété de l'auditeur.",
    ],
    pieges=[
        "Faire de nouvelles procédures pendant la mise en forme finale.",
        "Compter les 10 ans depuis la clôture de l'exercice au lieu de la date du rapport.",
        "Retenir les documents du client pour des honoraires impayés.",
    ],
    chiffres=["10 ans de conservation.", "60 jours en général pour la mise en forme finale."],
    quiz=[("Que peut-on encore faire entre la date du rapport et la mise en forme finale du dossier ?", "Des tâches administratives seulement : supprimer l'obsolète, classer, référencer, signer les check-lists, documenter des éléments déjà obtenus avant la date du rapport.")],
    )

les('msa-III.4.8', 'III', "Communiquer avec le conseil d'administration et la direction",
    ['III.4.8'],
    """
    L'auditeur communique au **gouvernement d'entreprise** (en Suisse : le **CA en tant qu'organe**, par écrit dans le **rapport
    détaillé**, art. 728b CO) ses responsabilités, l'étendue et le calendrier de l'audit, les **risques importants** et les
    **constatations importantes** ([[nach:isa260]]), ainsi que les **faiblesses significatives du SCI** ([[nach:isa265]]). La
    communication est un **échange** continu, de la planification au rapport.
    """,
    [
        B("Objectifs et destinataires", 'III.4.8.2', """
        **Objectifs** : expliquer les responsabilités de l'auditeur et l'étendue de l'audit ; **obtenir** des informations du CA ; lui donner **à temps** les constatations utiles à sa surveillance ; créer un **échange réciproque** efficace ; communiquer les faiblesses du SCI.

        **Destinataires** : les personnes appropriées de la gouvernance. Si l'auditeur parle à un **comité** (comité d'audit), il se demande s'il doit aussi informer le **CA entier**. Dans une SA, l'organe de révision s'adresse au **CA en tant qu'organe**, pas à chaque membre. En cas de doute sur la structure, on convient des destinataires avec la société.
        """),
        B("Ce qu'il faut communiquer", 'III.4.8.4', """
        | Moment | Sujets |
        |---|---|
        | **Planification** | Responsabilités de l'auditeur ; **étendue et calendrier** prévus ; **risques importants** (en gardant une part d'**imprévisibilité** : pas le détail des procédures) |
        | **Fin d'audit** | Avis sur les **aspects qualitatifs** des pratiques comptables (méthodes, estimations, informations) ; **difficultés** importantes ; circonstances qui affectent le **rapport** ; sujets discutés avec la direction (**désaccords**) ; **déclarations écrites** demandées ; **anomalies non corrigées** ; **fraudes** et non-conformités ; **faiblesses significatives** du SCI ; indépendance (sociétés cotées) |

        - Faiblesses **significatives** : **par écrit** au CA et à la direction ; autres faiblesses utiles : à la **direction** (souvent oralement ou dans une lettre de recommandations).
        - **Forme** : par **écrit** si l'oral ne suffit pas (constatations importantes : toujours par écrit en pratique) ; les échanges oraux importants sont **documentés**.
        - **Calendrier** : convenu à l'avance (forme, moment, contenu, interlocuteurs) ; **à temps** pour que le CA puisse agir.
        """),
    ],
    retenir=[
        "Destinataire en Suisse : le CA en tant qu'organe, via le rapport détaillé (art. 728b CO).",
        "Planification : responsabilités, étendue, calendrier, risques importants.",
        "Fin : pratiques comptables, difficultés, désaccords, anomalies non corrigées, faiblesses significatives (par écrit).",
    ],
    pieges=[
        "Communiquer le détail des procédures prévues : on perdrait l'effet de surprise.",
        "S'adresser à un administrateur individuellement au lieu du CA en tant qu'organe.",
    ],
    quiz=[("Comment communique-t-on une faiblesse significative du SCI ?", "Par écrit, au CA (gouvernement d'entreprise) et à la direction, en temps utile ([[nach:isa265]]).")],
    )
