# Cours NA-CH — les 5 normes suisses sans cours ISA (PP, Cadre, NAS-CH 290, 700, 890). Rédaction propre.
from cours_lib import B, les

les('nach-pp', 'NA-CH', "Publications professionnelles d'EXPERTsuisse",
    [],
    """
    Ce texte d'introduction dit **quelles publications existent** et **à quel point elles lient** : les **normes relatives aux
    mandats** (NA-CH = ISA-CH reprises de l'IAASB avec ajouts suisses + NAS-CH purement suisses ; normes sur les reviews, les autres
    missions d'assurance et les services connexes), les normes de **gestion de la qualité** (ISQM-CH), le **cadre conceptuel**, la
    **NCR** (contrôle restreint) et les **recommandations d'audit (RA)**, qui orientent mais lient **moins** que les normes. On ne peut se
    prévaloir des normes que si on les a **toutes** respectées.
    """,
    [
        B("La famille des publications", '10', """
        | Publication | Contenu | Force |
        |---|---|---|
        | **NA-CH** | **ISA-CH** (ISA de l'IAASB + adaptations suisses) et **NAS-CH** (normes purement suisses : 290, 700, 890…) pour l'audit des états financiers | **Contraignantes** |
        | **ISQM-CH 1 / 2** | Gestion de la qualité du cabinet et revue de la qualité des missions | Contraignantes |
        | **Cadre conceptuel** | Ce qu'est une mission d'assurance ([[nach:cadre]]) | Référence |
        | Autres normes relatives aux mandats | Reviews (NAS 910 → ISRE-CH), autres missions d'assurance (NAS 950, 980…), services connexes (NAS 920, 930) | Contraignantes |
        | **NCR** | Contrôle **restreint** (avec Fiduciaire Suisse) ; les NA-CH ne s'y appliquent **pas** | Contraignante pour les membres des deux associations |
        | **RA** | Point de vue des commissions d'experts sur des questions surtout suisses (p. ex. RA 10 opérations particulières, RA 30 LFus) | **Orientation** ; moins contraignantes |
        """),
        B("D'où viennent les normes et quand elles s'appliquent", '24', """
        - La **Commission d'audit** d'EXPERTsuisse prépare les projets ; mise en **consultation** publique (sauf reprise sans changement important d'une norme IAASB) ; EXPERTsuisse décide **si et quand** une norme IFAC est reprise — **pas d'adoption automatique**.
        - Les RA vont en principe directement au Bureau du Comité pour adoption.
        - Versions **allemande et française** équivalentes.
        - **Entrée en vigueur** : indiquée dans chaque norme ; application anticipée en général permise ; à défaut, contraignante **dès sa transmission** aux membres.
        - **ISQM-CH 1** : en vigueur au **15.12.2025** ; délai d'**un an** pour les cabinets **non surveillés** par l'État → **15.12.2026** ([[nach:pp:37]]). L'ASR impose la gestion de la qualité aux cabinets surveillés (OSur-ASR).
        """),
        B("Se prévaloir des normes", '31', """
        - On ne peut déclarer avoir respecté les normes d'EXPERTsuisse que si l'on a respecté **toutes** celles qui s'appliquent à la mission ([[nach:pp:31]]).
        - Comprendre une norme **dans son ensemble** (objectif, exigences, modalités d'application) ; le **jugement professionnel** reste décisif.
        - **NA-CH vs ISA** : un audit selon les NA-CH n'est pas automatiquement conforme aux **ISA** (calendriers de reprise différents) et inversement ; pour se référer aux deux, il faut satisfaire aux exigences supplémentaires de chacune. Un audit **volontaire** peut être fait selon les seules ISA.
        - Les **cabinets surveillés** par l'État appliquent les principes imposés par l'ASR pour les sociétés ouvertes au public.
        """),
        B("Audits légaux et opérations particulières", '60', """
        - **Contrôle ordinaire** : comptes conformes à la loi, aux statuts et au référentiel ; prise en compte du **SCI** pour l'étendue.
        - **Contrôle restreint** : ce n'est **pas** un audit au sens des NA-CH → **NCR**.
        - **Audits d'opérations particulières** prévus par la loi : selon les **NA-CH** s'ils portent sur des états financiers ou des informations financières historiques avec **assurance raisonnable** ; assurance **limitée** → normes de review ou d'autres missions d'assurance adaptées ; **RA** spécifiques (RA 10, RA 30).
        """),
    ],
    retenir=[
        "NA-CH = ISA-CH + NAS-CH ; contraignantes ; ne s'appliquent pas au contrôle restreint (NCR).",
        "RA : orientation, moins contraignantes.",
        "Pas d'adoption automatique des normes IAASB.",
        "Se prévaloir des normes = les avoir toutes respectées.",
        "ISQM-CH 1 : 15.12.2025, cabinets non surveillés jusqu'au 15.12.2026.",
    ],
    pieges=[
        "Croire qu'un audit NA-CH est automatiquement conforme aux ISA.",
        "Appliquer les NA-CH au contrôle restreint.",
        "Donner aux RA la même force que les normes.",
    ],
    quiz=[("Un auditeur a respecté toutes les NA-CH sauf une exigence qu'il juge inutile. Peut-il dire qu'il a appliqué les NA-CH ?", "Non : on ne peut invoquer les normes que si toutes les normes pertinentes ont été entièrement respectées.")],
    )

les('nach-cadre', 'NA-CH', "Cadre conceptuel des missions d'assurance et des reviews",
    [],
    """
    Le cadre conceptuel explique ce qu'est une **mission d'assurance** : un professionnel exprime une **conclusion** sur une
    **information** relative à un **objet**, mesuré selon des **critères**, pour renforcer la confiance d'**utilisateurs** autres que la
    partie responsable. Il distingue missions d'**attestation** et **directes**, assurance **raisonnable** et **limitée**, et décrit les
    **5 composantes** : relation tripartite, objet, critères, éléments probants, rapport.
    """,
    [
        B("Attestation ou mission directe ; raisonnable ou limitée", '12', """
        | | Mission d'**attestation** | Mission **directe** |
        |---|---|---|
        | Qui mesure l'objet selon les critères ? | Une **autre partie** (souvent la direction), qui présente l'information | Le **professionnel** lui-même |
        | Exemple | Audit des états financiers (la direction établit les comptes) | Le praticien évalue lui-même un dispositif |

        | | Assurance **raisonnable** | Assurance **limitée** |
        |---|---|---|
        | Risque lié à la mission | Réduit à un niveau **faible** acceptable | Acceptable, mais **plus élevé** |
        | Conclusion | **Positive** (« à notre avis… ») | **Négative** (« nous n'avons rien relevé qui… ») |
        | Procédures | Étendues | Plus limitées en nature, calendrier, étendue ; le niveau d'assurance limitée **varie** d'une mission à l'autre |
        """),
        B("Conditions préalables et interdits", '22', """
        Avant d'accepter : rôles clairs des **parties** ; objet **approprié** ; **critères appropriés** disponibles pour les utilisateurs ; possibilité d'obtenir des **éléments probants** ; conclusion sous une forme adaptée ; **but rationnel** de la mission. Les compétences nécessaires (au besoin des experts) doivent exister.

        ⚠️ Une fois acceptée, on ne transforme **pas** une mission d'assurance en mission qui n'en est pas une, ni une assurance **raisonnable** en **limitée**, sans **justification objective** (p. ex. un changement des besoins de l'utilisateur, pas une difficulté de l'audit).
        """),
        B("Les 5 composantes", '27', """
        1. **Relation tripartite** : le **professionnel**, la **partie responsable** (et parfois une partie qui mesure, et un mandant), les **utilisateurs visés** — ils peuvent appartenir à la même organisation (p. ex. organe de surveillance et direction).
        2. **Objet sous-jacent** (*état de fait*) : situation financière, performance, processus, comportement…
        3. **Critères appropriés** : **pertinents, exhaustifs, fiables, neutres, compréhensibles** ([[nach:cadre:44]]) ; formels (IFRS, Swiss GAAP RPC) ou développés pour la mission ; disponibles pour les utilisateurs.
        4. **Éléments probants** : **esprit critique**, **jugement professionnel**, caractère **suffisant** (quantité) et **adéquat** (pertinence et fiabilité), **caractère significatif**, **risque lié à la mission** (risque inhérent, de contrôle, de non-détection).
        5. **Rapport écrit** avec une conclusion **claire**.

        Le professionnel ne doit pas laisser **associer son nom** à une information trompeuse ([[nach:cadre:96]]).
        """),
        B("Ce que la Suisse précise", '1-1', """
        - But du cadre suisse : faciliter la compréhension des missions couvertes par les NA-CH et les autres normes suisses ([[nach:cadre:1-1]]).
        - Équipe et responsable du contrôle qualité soumis aux **règles d'éthique** d'EXPERTsuisse ([[nach:cadre:5-1]]).
        - Les équivalents suisses des **ISRS** (services connexes) figurent dans les normes suisses relatives aux autres prestations ([[nach:cadre:17-1]]).
        """),
    ],
    retenir=[
        "Mission d'assurance = 3 parties + objet + critères + éléments probants + rapport.",
        "Attestation (une autre partie mesure) vs directe (le professionnel mesure).",
        "Raisonnable (positive) vs limitée (négative).",
        "Critères : pertinents, exhaustifs, fiables, neutres, compréhensibles.",
        "Pas de passage de raisonnable à limitée sans justification objective.",
    ],
    pieges=[
        "Croire qu'une procédure convenue (AUP) est une mission d'assurance : aucune assurance n'y est donnée.",
        "Réduire une mission en assurance limitée parce que l'audit devient difficile.",
    ],
    quiz=[("Quelle est la différence entre mission d'attestation et mission directe ?", "Dans l'attestation, une autre partie mesure l'objet et présente l'information ; dans la mission directe, le professionnel mesure lui-même.")],
    )

les('nach-nas290', 'NA-CH', "NAS-CH 290 — Menace d'insolvabilité, perte de capital, surendettement",
    [],
    """
    Norme **purement suisse** qui dit à l'organe de révision quoi faire face aux art. **725, 725a, 725b et 725c CO** : rien de direct
    pour l'insolvabilité ; vérifier le **calcul de la perte de capital** et signaler l'inaction du CA ; pour le **surendettement**,
    auditer les **comptes intermédiaires**, contrôler les **postpositions** et les **90 jours**, rappeler le CA à l'ordre puis **aviser le
    tribunal** si le surendettement est **manifeste**. L'organe ne peut **pas fuir** ce devoir en démissionnant. Les détails pratiques
    sont dans le MSA ([[msa:III.4.14]]).
    """,
    [
        B("Définitions clés", '3', """
        - **Insolvabilité** : la société ne peut plus payer ses dettes exigibles ni obtenir le crédit nécessaire ([[nach:nas290:3]]).
        - **Perte de capital** : actifs − dettes < **moitié** de (capital + réserve légale issue du capital + réserve légale issue du bénéfice non remboursables) ([[nach:nas290:4]]).
        - **Surendettement** : dettes non couvertes par les actifs ([[nach:nas290:5]]).
        - **Avis obligatoire** : celui du CA (art. 725b al. 3 CO) ou, à titre **subsidiaire**, de l'organe de révision (art. 728c al. 3 / 729c CO).
        - **Postposition** : acte **bilatéral** entre créancier et débiteur ; créance et **intérêts** ajournés pendant le surendettement et placés après toutes les autres ([[nach:nas290:8]]).
        """),
        B("Insolvabilité et perte de capital", '9', """
        - **Insolvabilité** : devoir du **CA** (surveiller, garantir la solvabilité, assainir, sursis concordataire) ; **pas d'obligation directe** pour l'organe de révision ([[nach:nas290:10]]).
        - **Calcul de la perte de capital** ([[nach:nas290:11]]) : fonds propres protégés = capital + réserves légales (capital + bénéfice) **dans la limite de 50 %** du capital (**20 %** holding) + réserves pour propres parts du groupe et de réévaluation ; on compare les fonds propres à **la moitié**.
        - Le CA doit agir (mesures, AG si nécessaire). S'il ne fait rien → l'organe **signale la violation** (art. 728c al. 2 CO, [[nach:nas700:45-2]]) ; ce n'est **pas** un cas de **convocation subsidiaire** de l'AG ([[nach:nas290:14]]).
        - L'organe n'a pas à juger si les autres mesures d'assainissement sont **efficaces** ([[nach:nas290:A5]]).
        - **Opting-out** : les comptes avec perte de capital passent un **contrôle restreint** par un **réviseur agréé** désigné par le CA (qui n'est **pas un organe**, droit du mandat) avant leur approbation, sauf demande de sursis ([[nach:nas290:15]]).
        """),
        B("Surendettement : la marche à suivre", '16', """
        1. **Raisons sérieuses** → le CA établit **immédiatement** des comptes intermédiaires ; organe de révision et CA agissent **avec célérité** ([[nach:nas290:16]]).
        2. **Continuité** admise → valeurs d'**exploitation** ; pas de surendettement → on peut **renoncer** aux valeurs de liquidation ([[nach:nas290:18]]).
        3. Continuité impossible ou surendettement aux valeurs d'exploitation → valeurs de **liquidation** (en y comptant tous les coûts de cessation) ([[nach:nas290:19]]).
        4. **Surendettement** = créances non couvertes **ni** aux valeurs d'exploitation **ni** aux valeurs de liquidation ([[nach:nas290:20]]).
        5. **Exceptions** à l'avis ([[nach:nas290:21]]) : **postposition** suffisante ; ou assainissement crédible dans les **90 jours** après les comptes intermédiaires audités, sans aggraver la situation des créanciers.
        6. L'organe juge si l'exception invoquée tient ([[nach:nas290:22]]) ; sinon le CA doit aviser ([[nach:nas290:23]]).
        7. CA inactif → **rappel avec délai raisonnable** ([[nach:nas290:24]]) → puis **avis subsidiaire** si le surendettement est **manifeste** ([[nach:nas290:25]]).
        """),
        B("Ce que l'organe ne peut pas faire (ni subir)", '26', """
        - Il ne peut **pas démissionner** pour échapper à l'avis ([[nach:nas290:26]]) ; une démission resterait valable mais pourrait engager sa **responsabilité**.
        - Le CA ne peut pas l'écarter par une **révocation** ou un **opting-out** ([[nach:nas290:27]]) : la révocation exige de **justes motifs** (art. 730a al. 4 CO), publiés dans l'annexe ([[nach:nas290:28]]).
        - **Désaccord** CA / organe sur des questions d'évaluation : l'organe ne se substitue pas au CA tant qu'il s'agit de divergences de jugement ; il agit si le surendettement est **manifeste** au-delà d'une marge raisonnable ; en cas de doute, aviser le juge peut **le décharger** ([[nach:nas290:A28]]).
        - **Garanties** ou lettres de soutien **ne remplacent pas** une postposition ([[nach:nas290:A20]]) ; la postposition **n'assainit pas** ([[nach:nas290:A21]]).
        - **Postposition suffisante** : écrite, irrévocable, ajournement, intérêts compris ; montant au moins égal au découvert + **marge** pour les pertes prévisibles sur **12 mois** ; solvabilité du créancier ([[nach:nas290:A22]], [[nach:nas290:A24]]).
        """),
        B("Réévaluation (art. 725c CO) et conseils de forme", '29', """
        - Pour éliminer une perte de capital ou un surendettement, le CA peut **réévaluer** des **immeubles** ou des **participations** au-delà du coût, jusqu'à leur **valeur réelle** ; montant présenté séparément (réserve de réévaluation) ([[nach:nas290:29]]).
        - Conditions : **attestation écrite** de l'organe de révision (ou d'un réviseur agréé) que les conditions légales sont remplies ([[nach:nas290:30]]) ; une réévaluation **n'apporte pas de liquidités** : l'organe reste attentif à la continuité ([[nach:nas290:31]]).
        - **Conseils** ([[nach:nas290:32]]) : pas d'erreur de forme, **délais** toujours fixés et réalistes, annonce claire des conséquences, suivi, **célérité**.
        """),
    ],
    retenir=[
        "Insolvabilité : pas d'obligation directe pour l'organe de révision.",
        "Perte de capital : réserves légales plafonnées à 50 % (20 % holding) ; référence = moitié.",
        "Inaction du CA face à la perte de capital → signaler la violation, pas de convocation subsidiaire.",
        "Surendettement : comptes intermédiaires, exceptions (postposition, 90 jours), rappel, avis subsidiaire si manifeste.",
        "Pas de fuite par démission ; pas d'éviction par révocation ou opting-out.",
        "Réévaluation 725c : attestation écrite, pas de liquidités.",
    ],
    pieges=[
        "Convoquer l'AG à cause d'une perte de capital.",
        "Accepter une lettre de soutien à la place d'une postposition.",
        "Aviser le juge sans rappel préalable au CA.",
    ],
    quiz=[
        ("Une lettre de confort de la société mère suffit-elle à dispenser le CA d'aviser le juge ?", "Non : seules une postposition suffisante ou des perspectives d'assainissement dans les 90 jours le permettent ; les garanties ne remplacent pas une postposition."),
        ("L'AG veut révoquer l'organe de révision qui s'apprête à aviser le juge. Est-ce possible ?", "Seulement pour de justes motifs (art. 730a al. 4 CO) ; une révocation pour éviter l'avis ne lui permet pas d'échapper à son devoir, et les motifs doivent figurer dans l'annexe."),
    ])

les('nach-nas700', 'NA-CH', "NAS-CH 700 — Le rapport du contrôle ordinaire suisse",
    [],
    """
    Version suisse d'ISA 700 pour le **contrôle ordinaire** : elle reprend la structure du rapport international (opinion en premier,
    fondement, KAM, autres informations, responsabilités) et ajoute **37 paragraphes suisses** : la formulation « **conformes à la loi
    suisse et aux statuts** », la **déclaration d'indépendance** (et la mention des violations), puis la section « **Rapport sur d'autres
    obligations légales et réglementaires** » : **SCI**, **emploi du bénéfice**, **recommandation** d'approuver ou de refuser, **violations**
    graves de la loi. Détails pratiques : [[msa:III.8.2]].
    """,
    [
        B("La « loi suisse » et la formulation de l'opinion", '9-1', """
        - « **Loi suisse** » = dispositions sur la comptabilité et la présentation des comptes (art. 957 ss CO), y compris lois spéciales ; pour les comptes annuels art. 959–960e (et 961–961b), pour les comptes intermédiaires art. 960f, pour les comptes consolidés art. 963b al. 3 ([[nach:nas700:9-1]]).
        - « **Direction** » = organe supérieur de direction ([[nach:nas700:9-2]]).
        - **Opinion CO** (référentiel de conformité) : « **conformes à la loi suisse et aux statuts** » ([[nach:nas700:24-2]]) ; avec un référentiel d'**image fidèle** : « donnent une image fidèle… conformément à [Swiss GAAP RPC / IFRS] et sont conformes à la loi suisse » ; l'opinion **cite** les dispositions légales, statutaires ou de surveillance applicables ([[nach:nas700:23-1]]).
        - Pas besoin de préciser la juridiction d'un référentiel suisse ([[nach:nas700:27-1]]).
        """),
        B("Indépendance dans le rapport", '28-1', """
        - Formule standard : l'organe déclare être **indépendant** de la société selon le droit suisse et les règles de la profession, et avoir rempli ses autres obligations éthiques ([[nach:nas700:28-1]]).
        - Responsabilité **partagée** : l'entité doit aussi préserver l'indépendance de son organe ([[nach:nas700:28-2]]).
        - **Violation** de l'indépendance pendant la période (pas manifestement insignifiante) → la **mentionner** dans le rapport à l'AG avec les **mesures prises** pour la rétablir ([[nach:nas700:28-3]]).
        - **EIP** : exigences renforcées (art. 11 LSR) ([[nach:nas700:A34-2]]).
        """),
        B("Le rapport sur d'autres obligations légales (tableau refait)", '45-1', """
        | Élément (art. 728a, 728b CO) | Contenu |
        |---|---|
        | Personne qui a **dirigé** la révision | Nom et qualifications |
        | **SCI** | Opinion sur son **existence** selon la [[nach:nas890]] ([[nach:nas700:45-4]]) |
        | **Emploi du bénéfice** | Conformité de la proposition à la loi et aux statuts ; opinion modifiée par analogie avec ISA-CH 705 si nécessaire ([[nach:nas700:45-5]]) |
        | **Recommandation** | Approuver ou refuser les comptes ([[nach:nas700:45-6]]) |
        | **Violations graves** | Information de l'AG (art. 728c al. 2 CO) ([[nach:nas700:45-2]]) |

        **Recommandation et opinion modifiée** ([[nach:nas700:45-7]]) :
        - opinion **avec réserve** → l'approbation **peut** être recommandée, avec une **justification** ;
        - opinion **défavorable** → **refus** recommandé, sauf exception ;
        - **approbation sous condition** possible dans des cas exceptionnels, avec une condition **simple et claire** ; si elle n'est pas remplie, recommander le refus ([[nach:nas700:45-8]]).
        """),
        B("Les violations de la loi : deux étapes", '45-9', """
        1. **Avertissement écrit au CA** (art. 728c al. 1 CO), en général dans le **rapport détaillé** ([[nach:nas700:45-9]]).
        2. **Information de l'AG** dans le rapport succinct si la violation est **grave** ou si le CA ne prend pas de mesures adéquates ([[nach:nas700:45-10]]).

        - L'obligation d'informer va **au-delà** des comptes (droit social, fiscal, pénal…), mais il n'y a **pas d'obligation de rechercher** des violations hors du cadre de l'audit ([[nach:nas700:45-11]]).
        - Un rapport **sans** mention de violation ne prouve **pas** que la gestion est conforme à la loi ([[nach:nas700:45-12]]).
        - **Exemples** de violations à annoncer à l'AG ([[nach:nas700:A61-5]]) : **absence de comptes consolidés** (art. 963 CO), **restitution interdite** de capital (art. 680 al. 2 CO), **absence de comptes intermédiaires** malgré des raisons sérieuses de surendettement (art. 725b CO), **AG pas tenue dans les 6 mois** après la clôture (art. 699 al. 2 CO).
        """),
        B("ISA, IFRS et autres précisions", '51-1', """
        - Audit à la fois selon les **ISA** et les **NA-CH** : possible si les deux sont entièrement respectées ([[nach:nas700:51-1]]) ; pour des comptes **IFRS** ou **US GAAP** destinés à des utilisateurs internationaux, la mention des ISA peut être utile ([[nach:nas700:51-2]], [[nach:nas700:51-3]]).
        - Comptes consolidés conformes à **deux** référentiels ([[nach:nas700:A13-1]]).
        - **Description des responsabilités** de l'auditeur : peut renvoyer au **site d'EXPERTsuisse** ([[nach:nas700:42-1]]).
        - **Modèles** de rapports d'EXPERTsuisse ([[nach:nas700:20-1]]) ; exemples suisses : opinion sur le SCI, SCI non documenté (opinion défavorable sur le SCI), concept de SCI manquant pour des processus essentiels, recommandation d'approuver malgré une réserve ([[nach:nas700:A61-1]] à [[nach:nas700:A61-4]]).
        """),
    ],
    retenir=[
        "Opinion CO : « conformes à la loi suisse et aux statuts ».",
        "Indépendance déclarée ; violation non insignifiante → mention + mesures prises.",
        "Autres obligations légales : réviseur responsable, SCI, emploi du bénéfice, recommandation, violations graves.",
        "Réserve → approbation possible (justifiée) ; défavorable → refus (sauf exception) ; approbation conditionnelle exceptionnelle.",
        "Violations : CA par écrit, puis AG si graves ou sans réaction.",
    ],
    pieges=[
        "Recommander automatiquement le refus après une réserve.",
        "Croire qu'un rapport sans violation signalée atteste la légalité de la gestion.",
        "Oublier de mentionner une violation de l'indépendance survenue pendant l'exercice.",
    ],
    quiz=[
        ("Citez deux violations de la loi qui doivent être annoncées à l'AG selon la NAS-CH 700.", "Par exemple : absence de comptes consolidés (art. 963 CO), restitution interdite de capital (art. 680 al. 2 CO), absence de comptes intermédiaires en cas de surendettement (art. 725b CO), AG non tenue dans les 6 mois (art. 699 al. 2 CO)."),
        ("L'organe de révision exprime une opinion avec réserve. Que recommande-t-il en général ?", "L'approbation peut quand même être recommandée, en le justifiant."),
    ])

les('nach-nas890', 'NA-CH', "NAS-CH 890 — Vérifier l'existence du système de contrôle interne",
    [],
    """
    Norme **purement suisse** pour l'obligation de l'art. **728a al. 1 ch. 3 CO** (contrôle ordinaire) : confirmer à l'AG qu'il
    **existe** un SCI pour l'information financière. L'auditeur vérifie les contrôles **au niveau de l'entité**, des **processus** et les
    **ITGC** ; l'existence suppose un SCI **documenté**, **adapté aux risques**, **connu** et **appliqué** ; **pas** d'examen de
    l'**efficacité** durable. Trois opinions : **confirmée**, **avec réserve**, **non confirmée**. Voir aussi [[msa:III.6]].
    """,
    [
        B("Ce qu'on vérifie", '1', """
        - L'auditeur part de son évaluation du SCI pour l'audit des comptes, puis **complète** pour couvrir tout le SCI pertinent ([[nach:nas890:1]]).
        - Trois niveaux ([[nach:nas890:2]]) : **entité** (intégrité, éthique, compétences, gouvernance, évaluation des risques…) ([[nach:nas890:3]]), **processus** (de l'initiation des opérations à la présentation des comptes) ([[nach:nas890:4]]), **ITGC** (centre de calcul et réseau, logiciels système, **modifications de programmes**, **sécurité d'accès**, applications) ([[nach:nas890:6]]).
        - Choix des contrôles-clés selon la nature, la taille, la complexité, le profil de risque et les contrôles définis par le CA ([[nach:nas890:5]]) ; approche orientée **risque** ([[nach:nas890:7]]).
        - L'auditeur juge si le SCI est conforme à l'objectif du CA et **suffisamment documenté** ([[nach:nas890:10]]) ; la loi suisse ne demande **pas** de tester l'**efficacité** ([[nach:nas890:11]]).
        """),
        B("Comment on vérifie", '12', """
        | Procédure | Force ([[nach:nas890:12]]) |
        |---|---|
        | **Examen de la documentation** seul | Insuffisant, sauf **exception** (situation simple) ([[nach:nas890:14]]) |
        | **Entretiens** seuls | Insuffisants ([[nach:nas890:15]]) |
        | **Observation** | Assurance supplémentaire sur l'application ([[nach:nas890:16]]) |
        | **Vérification** (p. ex. suivi des écarts traités) | Idée de la mise en place ([[nach:nas890:17]]) |
        | **Walkthrough** (test de cheminement) | Très efficace : une opération de A à Z avec la trace des contrôles-clés ([[nach:nas890:18]]) |

        - On combine les procédures pour une **assurance raisonnable** sur l'existence ([[nach:nas890:19]]) ; on peut s'appuyer sur l'**audit interne** ([[nach:nas890:20]]).
        - Procédures typiques par composante COSO : environnement de contrôle et évaluation des risques → documentation, entretiens, vérifications ; activités de contrôle → en plus observation et walkthrough ; surveillance → documentation et entretiens ([[nach:nas890:21]] ss).
        """),
        B("Rotation, calendrier, documentation", '33', """
        - **Chaque année** : contrôles au niveau de l'**entité** et **ITGC** ([[nach:nas890:33]]).
        - **Processus** : régulièrement s'ils comportent des risques significatifs ; ensuite des travaux **réduits** peuvent suffire ([[nach:nas890:34]]) ; **rotation** possible des contrôles-clés ([[nach:nas890:35]]) — le MSA parle d'un cycle de **3 ans au plus** ([[msa:III.6.3]]).
        - Le rapport se réfère à la **date du bilan**, mais les travaux peuvent se faire pendant l'année ; s'assurer qu'aucun changement important n'est intervenu ensuite ([[nach:nas890:37]]).
        - Documenter les faits significatifs, que la vérification suit la NAS-CH 890, la planification, les procédures, résultats et conclusions ([[nach:nas890:38]]).
        """),
        B("Les trois opinions (tableau refait)", '44', """
        | Opinion à l'AG | Quand |
        |---|---|
        | **Existence confirmée** | Même avec des **faiblesses** ou un potentiel d'amélioration ([[nach:nas890:46]]) ; erreurs de mise en place ou contrôles pas toujours appliqués → en général **rapport détaillé**, pas d'opinion négative ([[nach:nas890:48]]) |
        | **Confirmée avec réserve** | Le SCI existe mais **manque dans des secteurs importants** (p. ex. une filiale importante sans SCI documenté) ([[nach:nas890:49]]) |
        | **Non confirmée** (négative) | Le SCI ne tient **aucun** compte des risques ; pas de **documentation** dans les domaines essentiels ; SCI pas appliqué ([[nach:nas890:47]]) |

        - Prévenir la direction **assez tôt** pour qu'elle puisse corriger avant le rapport ([[nach:nas890:51]]).
        - Une non-confirmation n'empêche pas de faire les **contrôles de substance** nécessaires, ou de modifier l'opinion sur les comptes ([[nach:nas890:52]]).
        - **Rapport détaillé** au CA sur le SCI (taille, complexité, gouvernance) ([[nach:nas890:53]]) ; une réserve ou non-confirmation doit **aussi** figurer dans le rapport à l'AG, pas seulement dans le rapport détaillé ([[nach:nas890:54]]).
        """),
        B("Groupe", '55', """
        - L'auditeur des comptes consolidés évalue le **SCI à l'échelle du groupe** : contrôles **au niveau du groupe**, contrôles du **processus de consolidation**, contrôles dans les **composants** ([[nach:nas890:55]], [[nach:nas890:56]]).
        - Le **CA de la société mère** décide où un SCI doit exister ([[nach:nas890:57]]) ; l'auditeur du groupe est **seul responsable** de l'opinion ([[nach:nas890:59]]) et donne des instructions aux auditeurs des composants.
        """),
    ],
    retenir=[
        "Existence, pas efficacité.",
        "Entité + ITGC chaque année ; processus en rotation.",
        "Documentation ou entretiens seuls : insuffisants ; walkthrough très efficace.",
        "Confirmée / avec réserve / non confirmée ; réserve et non-confirmation aussi dans le rapport à l'AG.",
        "Groupe : contrôles du groupe, consolidation, composants ; auditeur du groupe seul responsable.",
    ],
    pieges=[
        "Ne mettre une réserve sur le SCI que dans le rapport détaillé.",
        "Refuser de confirmer le SCI pour quelques faiblesses.",
        "Se contenter de lire le manuel SCI du client.",
    ],
    quiz=[
        ("Le client montre un manuel SCI complet, mais personne ne l'applique. Opinion ?", "Existence non confirmée (SCI pas appliqué) — la documentation seule ne prouve pas l'existence."),
        ("Une réserve sur le SCI peut-elle figurer seulement dans le rapport détaillé ?", "Non : elle doit aussi apparaître dans le rapport à l'AG (NAS-CH 890 par. 54)."),
    ])
