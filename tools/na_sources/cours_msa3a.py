# Cours MSA — Partie III, chapitres III.1 à III.3 (objectif, mission, planification). Rédaction propre.
from cours_lib import B, les

les('msa-III.1', 'III', "Le contrôle ordinaire : ce qu'on audite, pourquoi, et la lettre de mission",
    ['III.1', 'III.2'],
    """
    L'organe de révision vérifie **les comptes annuels** (et consolidés), **la proposition d'emploi du bénéfice** et **l'existence
    du SCI** (art. 728a CO). Il ne contrôle ni la **gestion**, ni le respect général des lois, ni l'opportunité économique des
    décisions. L'audit protège la société, les actionnaires, les créanciers et les minorités, avec une fonction **préventive** et
    de **détection**. La mission est fixée par écrit dans une **lettre de mission** ([[nach:isa210]]).
    """,
    [
        B("L'objet de l'audit (art. 728a CO)", 'III.1.2', """
        | Objet audité | Pas audité (sauf mandat spécial) |
        |---|---|
        | **Comptes annuels** : bilan, compte de résultat, annexe (+ tableau des flux pour les grandes entreprises) | La **gestion** de la SA (contrairement à la SCA) |
        | **Comptes consolidés** le cas échéant | Le rapport annuel, le budget, le bilan social |
        | **Proposition d'emploi du bénéfice** (ou de la perte) | La surveillance de la **solvabilité** (devoir du CA, art. 725 CO) |
        | **Existence du SCI** | Les décisions du CA sans lien avec les comptes |
        | **Comptes intermédiaires** en cas de soupçon de **surendettement** (art. 725b al. 2 CO) | L'évaluation de la situation économique (sauf pour juger la **continuité**) |

        - La **tenue de la comptabilité** n'est pas un objet séparé, mais elle est couverte par l'audit des comptes.
        - **Comptes selon une norme reconnue** (art. 962a CO, p. ex. Swiss GAAP RPC, IFRS) : audit par un **expert-réviseur** ; **pas de recommandation d'approbation** (ces comptes n'ont pas à être approuvés par l'AG).
        """),
        B("Ce que l'auditeur vérifie concrètement (par sondages)", 'III.1.3', """
        - **Actifs** : peuvent-ils figurer au bilan, existent-ils, sont-ils évalués selon la loi et les statuts ?
        - **Dettes et provisions** : toutes comptabilisées, y compris les pertes connues ou attendues ?
        - **Charges** complètes et justifiées ; **produits** : seulement ceux qui peuvent et doivent l'être.
        - **Événements postérieurs** pris en compte ; **présentation** non trompeuse et structure minimale respectée (art. 959a/959b CO) ; **annexe** complète et exacte.
        - **Réserves latentes** : elles ne dispensent pas de vérifier un poste ; le CA doit en connaître le montant ; une **dissolution nette** qui améliore sensiblement le résultat doit figurer dans l'**annexe** (art. 959c al. 1 ch. 3 CO).
        - **Principes de régularité** (art. 958c CO) : clarté, intégralité, fiabilité, importance relative, prudence, permanence, **non-compensation**.
        - **Continuité d'exploitation** : si elle est clairement assurée, rien de plus ; s'il y a des doutes, l'auditeur examine si l'hypothèse du CA tient encore.

        ⚠️ L'audit n'est **pas** un contrôle général de la légalité (droit social, fiscal, pénal). Mais si l'auditeur **tombe** sur une violation, il doit avertir le CA par écrit, et l'AG si elle est grave ou si le CA ne réagit pas (art. 728c CO) : c'est une **obligation d'informer sans obligation de chercher**.
        """),
        B("À quoi sert l'audit ?", 'III.1.4', """
        | Pour qui | Comment |
        |---|---|
        | **La société** | Autoprotection : des comptes conformes à la loi, ce qui protège aussi collaborateurs, créanciers et public |
        | **Les actionnaires** | Meilleure information pour voter ; rapport adressé à l'AG ; renseignements donnés **à l'AG** seulement |
        | **Les créanciers** | Respect des règles d'évaluation et de **prudence** (pas de distribution de bénéfices non réalisés) ; droit de consulter les rapports s'ils ont un **intérêt digne de protection** (art. 958e al. 2 CO) |
        | **Les minorités** | Opting-up dès **10 % du capital** (pas des voix) ; **un seul** actionnaire peut empêcher l'opting-out ; règles de présentation renforcées sur demande (art. 961d, 962, 963a CO) |

        **Fraudes** : l'audit vise une assurance raisonnable que les comptes ne contiennent pas d'anomalies significatives, **dues à des fraudes ou à des erreurs**. L'auditeur fait preuve d'esprit critique (risque de **contournement des contrôles par la direction**), mais **ne cherche pas systématiquement** les fraudes et peut tenir les documents pour authentiques sauf raison d'en douter ([[msa:III.3.9]]).

        **Autres buts** : effet **préventif** (on se sait contrôlé), effet de **détection** (erreurs, irrégularités, distributions dissimulées), et « sous-produits » utiles au client : faiblesses du SCI, problèmes d'efficience, questions fiscales, risques pour l'existence de l'entreprise.
        """),
        B("Les référentiels comptables : conformité ou image fidèle", 'III.2.1', """
        | | Référentiel de **conformité** | Référentiel de **présentation sincère** (image fidèle) |
        |---|---|---|
        | Exemples | Droit comptable du **CO** (art. 957 ss) | **Swiss GAAP RPC**, **IFRS**, **US GAAP**, autres normes reconnues |
        | Réserves latentes | **Admises** (art. 960a CO), dissolution nette mentionnée en annexe | Interdites |
        | Opinion | « conformes à la loi suisse et aux statuts » | « donnent une image fidèle… et sont conformes à… » |

        Dans tous les cas, l'assurance est **raisonnable, jamais absolue** : jugement, sondages, limites du SCI et éléments probants souvent seulement persuasifs. Les deux facteurs clés de la planification sont le **risque** et le **caractère significatif**.
        """),
        B("La lettre de mission", 'III.2.2', """
        Elle met **par écrit** les termes de la mission, même pour un audit légal (valeur d'information et de preuve). Elle réduit l'**expectation gap**.

        **Contenu indispensable** : acceptation de la mission ; but, objet et étendue ; risques inévitables de l'audit ; **responsabilités** (direction / auditeur) ; accès **illimité** à l'information (et rappel de l'obligation légale de communiquer) ; forme du rapport ; **honoraires** ; règles d'éthique ; confidentialité et protection des données.

        **Souvent en plus** : comptes consolidés, langues et publication du rapport, déclarations écrites, calendrier, autres auditeurs ou experts, audit interne, accords avec l'auditeur précédent, responsabilité, communication électronique, signalement aux autorités…

        **Mise à jour** (audits récurrents) : à revoir en cas de malentendu, de changement de mission, de direction, de structure, de propriétaire, de référentiel ou de loi. Une mise à jour **périodique** est recommandée de toute façon.

        ⚠️ Un audit **légal** ne peut pas être **limité** à la demande du client (une extension, oui). Si les raisons d'un changement ne sont pas claires ou semblent cacher des **anomalies**, l'auditeur refuse ; si la mission ne peut pas être achevée, il **se retire** et examine s'il doit informer des tiers (AG, autorité de surveillance).
        """),
    ],
    retenir=[
        "Objet : comptes annuels (et consolidés), proposition d'emploi du bénéfice, existence du SCI ; comptes intermédiaires en cas de surendettement.",
        "Pas d'audit de la gestion ni de la légalité générale ; mais avis obligatoires si l'auditeur découvre des violations (art. 728c CO).",
        "Norme reconnue (art. 962a CO) : expert-réviseur, pas de recommandation d'approbation.",
        "Lettre de mission écrite ; un audit légal ne peut pas être réduit.",
    ],
    pieges=[
        "Dire que l'organe de révision contrôle la gestion ou la solvabilité de la SA.",
        "Penser que les réserves latentes dispensent de vérifier un poste.",
        "Croire qu'un créancier peut toujours consulter le rapport : il faut un intérêt digne de protection.",
        "Confondre opting-up (10 % du capital) et refus de l'opting-out (un seul actionnaire suffit).",
    ],
    quiz=[
        ("L'audit couvre-t-il le rapport annuel (rapport de gestion) ?", "Non : il n'est pas un objet légal de l'audit ; il relève des « autres informations » (ISA-CH 720)."),
        ("Le client demande de ne pas auditer les stocks cette année. Que réponds-tu pour un audit légal ?", "Refus : l'étendue d'un audit légal ne peut pas être limitée ; si la mission ne peut être achevée, retrait et examen des obligations d'information."),
    ])

les('msa-III.3-a', 'III', "Planifier l'audit : approche par les risques et modèle du risque d'audit",
    ['III.3.1', 'III.3.2', 'III.3.3'],
    """
    Une assurance raisonnable s'obtient en réduisant le **risque d'audit** à un niveau acceptable. Ce risque = **risque inhérent ×
    risque de contrôle × risque de non-détection**. L'auditeur ne peut agir que sur le **risque de non-détection** (nature,
    calendrier, étendue de ses contrôles de substance) : plus le risque d'anomalies significatives est élevé, plus ses contrôles
    doivent être poussés. Avant de planifier, il revalide la mission (agrément, intégrité du client, indépendance, termes).
    """,
    [
        B("Pourquoi planifier ?", 'III.3.1', """
        L'audit a des **limites inhérentes** (estimations, nature des procédures, délais et coûts raisonnables). D'où la nécessité de :
        - **planifier** ([[nach:isa300]]) pour être efficace ;
        - **concentrer** les travaux sur les zones à risque d'anomalies significatives (et moins sur le reste) ;
        - tenir compte du **caractère significatif** ([[msa:III.3.5]]).
        """),
        B("Le modèle du risque d'audit (tableau refait)", 'III.3.2', """
        | Composante | Définition simple | Qui peut l'influencer ? |
        |---|---|---|
        | **Risque d'audit** | L'auditeur donne une opinion sans réserve alors que les comptes contiennent une anomalie significative | Responsabilité de l'auditeur |
        | **Risque inhérent** | Un poste est sujet à anomalie **avant tout contrôle** (ex. : les **liquidités** pour l'assertion « existence ») | **Personne** (dépend de l'activité, de la complexité, des estimations) |
        | **Risque de contrôle** | Le **SCI** n'empêche pas ou ne détecte pas l'anomalie à temps | La **société** (conception du SCI) |
        | **Risque de non-détection** | Les **contrôles de substance** de l'auditeur ne trouvent pas l'anomalie | L'**auditeur** |

        📌 **Risque d'audit = RI × RC × RND**. Risque d'anomalies significatives (RAS) = RI × RC, à deux niveaux : **états financiers** dans leur ensemble et **assertions** (flux, soldes, informations).

        🧮 Exemple : créances clients. Si le SCI sur les créances est **efficace** (tests réussis), le RC baisse → l'auditeur peut accepter un RND plus élevé → **moins** de contrôles de substance. Si le SCI est faible → beaucoup plus de confirmations, de tests de recouvrement, etc.

        - Le **risque lié à l'activité** (risque d'entreprise) influence RI et RC ; l'auditeur n'a pas à l'identifier en entier, seulement en tant qu'il peut toucher les comptes (approche **top down** : objectifs, stratégies, SCI → comptes).
        - Même un contrôle **exhaustif** laisse un risque d'audit (une opération **non enregistrée** échappe).
        """),
        B("Les travaux préliminaires", 'III.3.3', """
        | Vérification avant de planifier | Résultat attendu |
        |---|---|
        | **Agrément** et capacité d'exercer | L'auditeur peut toujours exécuter le mandat |
        | **Intégrité** des dirigeants | Aucun doute qui ferait renoncer au mandat |
        | **Éthique et indépendance** ([[msa:II.2.3]]) | Indépendance garantie |
        | **Termes de la mission** ([[msa:III.2.2]]) | Pas de malentendu avec le client |

        - Identifier les **bons interlocuteurs** (direction, CA, comité d'audit). En Suisse, pour une SA, l'organe de révision communique l'essentiel à **tout le conseil d'administration**, par écrit dans le **rapport détaillé** (art. 728b CO) ([[nach:isa260]]).
        - Discuter avec la direction : **approche et étendue**, **calendrier** (AG, séances du CA), risques majeurs déjà identifiés. Une communication orale importante est **documentée** (procès-verbal).
        - Envoyer tôt une **liste de documents** : règlement d'organisation, comptes prêts pour l'audit, export des écritures (analyse de données), budgets et plans, documentation du SCI, inventaires, relevés, procès-verbaux, contrats…
        - Même pour un mandat récurrent : ne pas se fier à l'an dernier, **reprendre contact** et intégrer tous les changements.
        """),
    ],
    retenir=[
        "Risque d'audit = risque inhérent × risque de contrôle × risque de non-détection.",
        "L'auditeur n'agit que sur le risque de non-détection (ses contrôles de substance).",
        "RAS élevé → contrôles de substance plus poussés ; SCI efficace → moins de substance.",
        "Avant de planifier : agrément, intégrité du client, indépendance, termes de la mission.",
    ],
    pieges=[
        "Dire que l'auditeur peut réduire le risque inhérent.",
        "Croire qu'un audit exhaustif supprime le risque d'audit.",
        "Oublier qu'en Suisse le destinataire de la communication est le CA entier (rapport détaillé).",
    ],
    quiz=[
        ("Quelle composante du risque d'audit l'auditeur contrôle-t-il ?", "Le risque de non-détection, par la nature, le calendrier et l'étendue de ses contrôles de substance."),
        ("Le SCI d'un cycle est jugé faible. Quel effet sur les contrôles de substance ?", "Risque de contrôle élevé → le risque de non-détection acceptable baisse → contrôles de substance plus étendus."),
    ])

les('msa-III.3.4', 'III', "Les soldes d'ouverture lors d'une première mission",
    ['III.3.4'],
    """
    Lors d'un **premier** audit, l'auditeur doit obtenir des éléments probants que les **soldes d'ouverture** ne contiennent pas
    d'anomalies significatives pour l'exercice en cours et que les méthodes comptables sont appliquées de façon permanente
    ([[nach:isa510]]). La façon d'y arriver dépend de qui a fait quoi l'an dernier. S'il n'y arrive pas : **réserve** ou
    **impossibilité d'exprimer une opinion**.
    """,
    [
        B("Quatre situations de départ", 'III.3.4.1', """
        | Exercice précédent | Ce que fait l'auditeur |
        |---|---|
        | **Pas audité** | Ses propres procédures sur les soldes d'ouverture ; pour l'**existence physique** (stocks, immobilisations), procédures alternatives car on ne peut pas inventorier rétroactivement |
        | Audité par un **prédécesseur** | Revue des dossiers de l'ancien organe **si le client l'autorise** (pas de droit légal : secret de l'art. 730b CO) ; l'ancien demande souvent une **lettre de décharge** (convention-type d'EXPERTsuisse) ; apprécier sa **compétence** et son **indépendance** ; si la revue est impossible → **étendre** ses propres procédures |
        | **Contrôle restreint** par le **même** auditeur | Tenir compte que les éléments probants de l'an dernier n'ont pas la même nature ni la même étendue |
        | **Contrôle restreint** par un **autre** auditeur | Tenir compte de son rapport ; procédures et contacts comme avec un prédécesseur |

        Les soldes d'ouverture comprennent aussi les **informations de l'annexe** existant au début de l'exercice (passifs éventuels, engagements).
        """),
        B("Effet sur le rapport", 'III.3.4.2', """
        - Éléments probants **insuffisants** → opinion **avec réserve** ou **impossibilité** d'exprimer une opinion ([[nach:isa705]]).
        - Le rapport du prédécesseur contenait une **opinion modifiée** toujours pertinente → modifier l'opinion de l'exercice en cours ([[nach:isa710]]).
        - **Anomalie** dans les soldes d'ouverture → procédures complémentaires, discussion avec la direction et le CA ([[nach:isa450]]) ; si elle n'est pas corrigée correctement → opinion modifiée.
        - Les comptes de l'exercice précédent **n'ont pas été audités** → le mentionner dans un paragraphe relatif à d'autres points.
        """),
    ],
    retenir=[
        "Objectif : pas d'anomalie significative dans les soldes d'ouverture + permanence des méthodes.",
        "Pas de droit légal de consulter les dossiers du prédécesseur : il faut l'accord du client.",
        "Insuffisance d'éléments probants → réserve ou impossibilité d'exprimer une opinion.",
    ],
    pieges=[
        "Croire que le nouvel organe a un droit d'accès aux dossiers de l'ancien.",
        "Oublier que l'existence physique ne se vérifie pas rétroactivement : procédures alternatives.",
    ],
    quiz=[
        ("Le client refuse que tu consultes les dossiers de l'ancien organe. Conséquence ?", "Tu dois étendre tes propres procédures sur les soldes d'ouverture et documenter ; si c'est insuffisant, opinion modifiée."),
    ])

les('msa-III.3.5', 'III', "Le caractère significatif : seuil global, seuil de planification, seuil de non-intervention",
    ['III.3.5'],
    """
    Une anomalie est **significative** si elle peut influencer les décisions économiques des utilisateurs (regard **extérieur**),
    seule ou cumulée, par son **montant ou sa nature**. L'auditeur fixe trois montants : le **seuil global** (p. ex. 3–10 % du
    bénéfice corrigé avant impôts), le **seuil pour la réalisation des travaux** (en pratique 50–80 % du global, pour couvrir le
    risque d'agrégation) et le **seuil de non-intervention** (ce qui est manifestement insignifiant), plus des seuils **spécifiques**
    si besoin. Les NA-CH ne donnent **aucun pourcentage** : ce sont des repères de pratique.
    """,
    [
        B("Le concept", 'III.3.5', """
        - Les anomalies (y compris les **omissions**) sont significatives si l'on peut raisonnablement s'attendre à ce qu'elles, **individuellement ou cumulées**, influencent les décisions des utilisateurs.
        - Le jugement dépend des **circonstances** (une fraude !), du **montant** et de la **nature**.
        - On raisonne sur les besoins **communs** des utilisateurs **en tant que groupe**, pas sur un utilisateur particulier ([[nach:isa320]]).
        - Le caractère significatif sert à la **planification**, à l'**exécution** et à l'**évaluation finale** (opinion, rapport ; [[nach:isa450]]).
        """),
        B("Le seuil global : les repères du MSA (tableau refait)", 'III.3.5.1.1', """
        Le seuil global **ne découle pas** du risque d'audit : il exprime ce qui compte pour les **utilisateurs**. On prend un **pourcentage** d'une **valeur de référence**.

        | Type d'entreprise | Valeur de référence | Repère |
        |---|---|---|
        | Bénéficiaire, chiffre d'affaires et résultats **stables** | Bénéfice annuel **avant impôts**, corrigé des **réserves latentes** (moyennes possibles) | **3 – 10 %** |
        | **Déficitaire** | **Capitaux propres** | **3 – 5 %** |
        | Forte intensité d'actifs (p. ex. **holding** de participations) ayant aussi subi des **pertes** | **Total du bilan** | **1 – 3 %** |
        | Résultats **volatils** | **Chiffre d'affaires** (moyennes possibles) | **1 – 3 %** |
        | **Sans but lucratif** | **Charges totales** | **1 – 3 %** |
        | **Start-up** (peu de ventes, surtout du développement) | **Charges opérationnelles** | **2 – 5 %** |

        - Choix de la référence et du pourcentage = **jugement professionnel** (structure de l'actionnariat, cycle de vie, postes regardés par les utilisateurs, fonds propres, évolution du chiffre d'affaires). Autres références possibles : EBIT, EBITDA.
        - En **CO**, corriger le bénéfice des **réserves latentes** constituées ou dissoutes.
        - **Qualitatif** : en cas de menace de **manque de liquidités** ou de **surendettement**, prendre un seuil **plus bas** ; une petite erreur qui transforme un **bénéfice en perte** peut être significative.
        """),
        B("Le seuil pour la réalisation des travaux (performance materiality)", 'III.3.5.1.2', """
        Il est **inférieur** au seuil global pour tenir compte du **risque d'agrégation** : plusieurs anomalies non détectées, chacune sous le seuil global, peuvent ensemble devenir significatives. Les NA-CH **ne donnent pas de fourchette** ; la pratique utilise par exemple :
        - des fourchettes : **60–80 %**, **70–80 %** ou **50–75 %** du seuil global ;
        - des valeurs selon la catégorie de risque : **50 %, 60 % ou 75 %** ;
        - des plafonds : p. ex. **75 %**.

        **Prendre un pourcentage plus bas** si : beaucoup d'anomalies (ou de gros montants) lors des audits précédents, environnement de contrôle faible ou faiblesses du SCI, beaucoup d'estimations incertaines, anomalies antérieures **non corrigées** qui subsistent.

        Il sert à évaluer les risques au niveau des **assertions** et à fixer la **nature, le calendrier et l'étendue** des procédures.
        """),
        B("Le seuil de non-intervention et les seuils spécifiques", 'III.3.5.1.3', """
        - **Seuil de non-intervention** (*clearly trivial*) : en dessous, une anomalie (sans aspect qualitatif) n'est **pas approfondie**, **pas cumulée** et **pas portée** sur la liste des anomalies non corrigées. Il est **nettement inférieur** aux deux autres seuils ; on peut en avoir plusieurs. Ce n'est **pas** une mesure du caractère significatif.
        - **Seuils spécifiques** : pour des flux, soldes ou informations particuliers qui intéressent les utilisateurs même à un montant plus faible (ex. les frais de **R&D** publiés par un laboratoire pharmaceutique). Toujours **inférieurs** au seuil global, mais **sans rapport mathématique** avec lui (souvent un % du poste concerné). On fixe alors aussi un seuil **spécifique de réalisation des travaux**.
        """),
        B("Pendant l'audit : adapter les seuils", 'III.3.5.2', """
        - Les seuils sont souvent calculés sur des **prévisions** (budget, estimation). Si les chiffres réels s'écartent fortement → **revoir** les seuils.
        - Conseil du MSA : prévoir une **marge de sécurité** sur les prévisions (p. ex. **5 % ou 10 %**, selon la précision passée des estimations du client) ; si les résultats sont **volatils**, prendre une **moyenne** des dernières années.

        🧮 **Exemple** (chiffres de l'app, en kCHF) : bénéfice avant impôts prévu 1'480, plus 20 de réserves latentes constituées → 1'500 ; marge de sécurité 10 % → **1'350**. Seuil global 6 % → **81**. Réalisation des travaux 70 % → **57**. Non-intervention 5 % du global → **4**. Toute anomalie de plus de 4'000 CHF est notée ; si le cumul approche 57 ou 81, l'auditeur étend ses procédures et demande des corrections.
        """),
    ],
    retenir=[
        "Seuil global : point de vue de l'utilisateur ; pas dérivé du risque d'audit.",
        "Repères MSA : 3–10 % du bénéfice corrigé ; 3–5 % des fonds propres (perte) ; 1–3 % du bilan (holding en perte), du chiffre d'affaires (volatil), des charges (sans but lucratif) ; 2–5 % des charges opérationnelles (start-up).",
        "Seuil de planification < seuil global (risque d'agrégation) ; aucune fourchette dans les NA-CH.",
        "Seuil de non-intervention : pas de cumul, pas de liste des anomalies non corrigées.",
        "Seuils spécifiques < global, sans rapport mathématique.",
    ],
    pieges=[
        "Dire que les NA-CH fixent 5 % du bénéfice : ce sont des repères de pratique du MSA.",
        "Oublier de corriger le bénéfice des réserves latentes en CO.",
        "Prendre le bénéfice comme référence pour une start-up ou une société en perte.",
        "Cumuler les anomalies sous le seuil de non-intervention.",
    ],
    chiffres=[
        "3–10 % du bénéfice avant impôts corrigé (entreprise stable).",
        "3–5 % des capitaux propres (perte).",
        "1–3 % du bilan / du chiffre d'affaires / des charges totales.",
        "2–5 % des charges opérationnelles (start-up).",
        "Seuil de planification en pratique 50–80 % (plafond p. ex. 75 %) ; marge de sécurité 5 ou 10 %.",
    ],
    quiz=[
        ("Une holding qui a subi des pertes et détient surtout des participations : quelle base pour le seuil global ?", "Le total du bilan, repère 1–3 %."),
        ("Pourquoi le seuil de réalisation des travaux est-il plus bas que le seuil global ?", "Pour couvrir le risque d'agrégation : des anomalies non détectées sous le seuil global peuvent ensemble devenir significatives."),
        ("Une entreprise risque de manquer de liquidités. Effet sur le seuil ?", "Prendre un seuil global plus bas (facteur qualitatif)."),
    ])

les('msa-III.3.6', 'III', "Stratégie d'audit : connaître l'entité, analyser les comptes, classer les risques et y répondre",
    ['III.3.6', 'III.3.7'],
    """
    L'auditeur établit une **stratégie générale** ([[nach:isa300]]) à partir de sa connaissance de l'entité, de son environnement
    et de son SCI ([[nach:isa315]]), de l'**analyse des comptes** et du caractère significatif. Il classe chaque risque en **risque
    important**, **risque pour lequel la substance ne suffit pas** ou **autre risque**, puis choisit ses réponses : approche générale,
    tests de procédures, contrôles de substance ([[nach:isa330]]). La collecte d'informations dure **tout l'audit**.
    """,
    [
        B("Ce qu'il faut connaître de l'entité", 'III.3.6.3', """
        | Domaine | Exemples |
        |---|---|
        | **Secteur, réglementation, facteurs externes**, référentiel comptable | Concurrence, demande, capacités, prix, clients et fournisseurs, technologie, valeur ajoutée comparée aux concurrents |
        | **Caractéristiques de l'entité** | Activités, organisation, actionnariat et gouvernance, investissements et participations, financement, rentabilité, liquidités, **méthodes comptables** (et leurs changements) |
        | **Objectifs, stratégies et risques d'affaires** | Quels risques d'affaires peuvent toucher les comptes ? |
        | **Mesure de la performance** | Budgets, plans, indicateurs suivis par la direction (pression sur les résultats ?) |
        | **SCI** | Les 5 composantes ([[msa:III.3.8]]) |

        **Méthodes** : relation de longue date, analyses stratégiques (SWOT, 5 forces de Porter), **entretiens** à tous les niveaux (direction, comptabilité, audit interne), **observation** et **inspection**, **procédures analytiques**, échanges au sein de l'équipe, sources externes (analystes, banques, agences de notation, presse).

        ⚠️ Un entretien seul n'est **jamais** un élément probant suffisant : il faut corroborer.

        **Documentation** : aspects clés de l'activité et du SCI, faiblesses et leur effet possible, **discussion d'équipe** sur les risques d'anomalies (fraude et erreur), risques importants identifiés.
        """),
        B("Classer les risques (ISA-CH 315)", 'III.3.6.4', """
        | Catégorie | Quand ? | Conséquence |
        |---|---|---|
        | **Risque important** | Il demande une **attention particulière** : risque de **fraude**, opérations **importantes hors activité ordinaire**, transactions **complexes**, forte **subjectivité** (ex. test de dépréciation du **goodwill**), opérations importantes avec des **parties liées**, développements récents | Comprendre les contrôles qui le couvrent ; contrôles de substance **ciblés** (avec des **vérifications de détail** si on ne fait que de la substance) ; si l'on s'appuie sur les contrôles : les tester **chaque année** (**pas de rotation**) |
        | **Risque pour lequel la substance ne suffit pas** | Opérations de **masse** automatisées (ex. télécommunications, commerce de détail) | Tests de procédures **obligatoires** |
        | **Autres risques** | Le reste | L'auditeur décide si d'autres procédures sont nécessaires |

        Approche **descendante** (*top down*) : risques d'affaires → effet sur les comptes → domaines d'audit et assertions.
        """),
        B("Répondre aux risques (ISA-CH 330)", 'III.3.6.5', """
        **Réponses générales** (niveau des états financiers) : rappeler l'**esprit critique**, affecter des personnes **expérimentées** ou des **experts**, **superviser** davantage, introduire de l'**imprévisibilité**, modifier la nature, le calendrier ou l'étendue des procédures.

        **Réponses au niveau des assertions** :
        - **Tests de procédures** : pour s'appuyer sur l'efficacité des contrôles ; plus on s'y fie, plus les éléments doivent être **convaincants**.
        - **Contrôles de substance** : **toujours** pour tous les flux, soldes et informations **significatifs**, quel que soit le risque ; procédures analytiques de substance, vérifications de détail, ou les deux ; envisager les **confirmations externes**.

        🧮 Exemple du MSA (refait) : une chaîne de magasins perd de l'argent dans certaines succursales sans en tirer les conséquences comptables → risque important sur l'**exhaustivité et l'évaluation** des provisions et des stocks → l'auditeur vérifie les contrôles de la direction (reporting mensuel, comparaison coût de fermeture / pertes futures, revue des stocks) et fait des **vérifications de détail** des provisions, des stocks et de l'annexe.

        Si des informations nouvelles contredisent l'évaluation des risques, l'auditeur **révise** son évaluation et ses procédures.
        """),
        B("L'analyse des états financiers", 'III.3.7', """
        Des **procédures analytiques** sont **obligatoires** lors de la planification ([[nach:isa520]] / [[nach:isa315]]). L'analyse des comptes (ou des derniers comptes intermédiaires) sert à :
        - estimer la **situation financière** ;
        - compléter l'évaluation des risques et repérer les **zones à problème** ;
        - vérifier la **permanence** par rapport aux exercices précédents ;
        - identifier les risques d'erreur et fixer les **priorités** de l'audit.

        Outils typiques : comparaisons avec l'an dernier et le budget, **ratios** (liquidité, endettement, rotation des stocks et des créances, marges), analyse des **tendances** et comparaisons sectorielles.
        """),
    ],
    retenir=[
        "Stratégie générale (ISA-CH 300) ← connaissance de l'entité et du SCI (ISA-CH 315) + analyse des comptes + caractère significatif.",
        "Trois catégories : risques importants, risques où la substance ne suffit pas, autres risques.",
        "Risque important : contrôles de substance ciblés ; contrôles testés chaque année si on s'y fie.",
        "Contrôles de substance toujours obligatoires pour les postes significatifs.",
        "Procédures analytiques obligatoires à la planification.",
    ],
    pieges=[
        "Croire qu'on peut faire tourner sur 3 ans les tests de contrôles couvrant un risque important.",
        "Penser qu'un SCI excellent dispense de tout contrôle de substance.",
        "Considérer un entretien comme suffisant à lui seul.",
    ],
    quiz=[
        ("Qu'est-ce qui caractérise un « risque pour lequel les contrôles de substance ne suffisent pas » ?", "Des opérations de masse fortement automatisées où la substance seule ne donne pas assez d'éléments probants : les tests de procédures deviennent obligatoires."),
        ("Pour un risque important couvert uniquement par de la substance, que faut-il inclure ?", "Des vérifications de détail (pas seulement des procédures analytiques)."),
    ])

les('msa-III.3.8', 'III', "Le système de contrôle interne : les 5 composantes (COSO) vues par l'auditeur",
    ['III.3.8'],
    """
    Le SCI regroupe les principes, procédures et mesures qui aident l'entité à atteindre ses objectifs : **gestion efficace**,
    **protection du patrimoine**, **fiabilité de l'information financière**, **respect des lois**. L'auditeur s'y intéresse deux fois :
    pour **évaluer les risques** et décider de **tester** les contrôles, et pour vérifier l'**existence du SCI** (art. 728a al. 1
    ch. 3 CO, [[msa:III.6]]). Il analyse les **5 composantes** du modèle COSO.
    """,
    [
        B("Pourquoi l'auditeur s'intéresse au SCI", 'III.3.8', """
        - **Objectifs** d'un SCI : déroulement régulier et efficace des activités, **protection du patrimoine**, prévention et détection des erreurs et des fraudes, **exactitude et exhaustivité** de la comptabilité, établissement **à temps** d'informations financières fiables, respect des lois.
        - Pour l'audit des comptes, seule compte la partie du SCI **pertinente pour l'information financière**.
        - **Limites** de tout SCI : erreurs humaines, **collusion**, **contournement par la direction**, contrôles coûteux par rapport au bénéfice, opérations inhabituelles non prévues.
        """),
        B("Comprendre le SCI et évaluer les risques", 'III.3.8.1', """
        L'auditeur apprécie si le SCI pertinent est **conçu** de façon adéquate et **mis en œuvre** (il existe vraiment). Il le fait par des **entretiens**, des **procédures analytiques**, de l'**observation**, de l'**inspection** de documents et souvent un **walkthrough** (suivre une opération de bout en bout). La question clé : le SCI peut-il maintenir le **risque de contrôle** bas ?

        ⚠️ Comprendre le SCI ≠ tester son **efficacité** : l'efficacité dans le temps ne s'établit que par des **tests de procédures** ([[msa:III.4.2]]).
        """),
        B("Les 5 composantes (tableau refait)", 'III.3.8.2', """
        | Composante | Ce que l'auditeur regarde | Exemples de signaux |
        |---|---|---|
        | **1. Environnement de contrôle** (*tone at the top*) | Intégrité et valeurs éthiques, engagement envers la compétence, rôle du **CA** et du comité d'audit, style de la direction, organisation, délégation des pouvoirs, politique RH | Code de conduite vécu ? CA qui surveille vraiment ? Budget et contrôle budgétaire, audit interne efficace ? |
        | **2. Évaluation des risques par l'entité** | Comment l'entité identifie, analyse et traite les risques d'affaires qui touchent les comptes (internes et externes) | Changements d'activité, nouveaux systèmes, croissance rapide, nouvelles normes |
        | **3. Activités de contrôle** | **Préventifs / détectifs**, **automatiques / manuels**, contrôles de la **direction** ; séparation des tâches, autorisations, rapprochements, contrôles physiques | Double signature, rapprochement bancaire, inventaire, contrôles d'accès |
        | **4. Information et communication** | Système d'information de la comptabilité : comment les opérations sont **initiées, enregistrées, traitées, présentées** ; écritures standard et non standard ; communication interne et externe | Informations hors grand livre utilisées pour l'annexe |
        | **5. Surveillance (monitoring)** | Évaluations **continues** et **ponctuelles** du SCI, audit interne, suivi des faiblesses | Un SCI inchangé **se dégrade** avec le temps (routine, départs, nouveaux systèmes) |

        💡 L'environnement de contrôle est la **fondation** : un bon environnement ne garantit pas à lui seul l'efficacité des contrôles, mais un mauvais peut les rendre inutiles.
        """),
    ],
    retenir=[
        "5 composantes : environnement de contrôle, évaluation des risques, activités de contrôle, information et communication, surveillance.",
        "Comprendre le SCI (conception + mise en œuvre) ≠ tester son efficacité.",
        "Limites : erreur humaine, collusion, contournement par la direction, coût.",
        "Le SCI sert à l'évaluation des risques ET à la vérification de son existence (art. 728a CO).",
    ],
    pieges=[
        "Croire qu'un walkthrough prouve l'efficacité des contrôles sur toute l'année.",
        "Oublier le contournement des contrôles par la direction comme limite de tout SCI.",
    ],
    quiz=[
        ("Cite les 5 composantes du SCI selon COSO.", "Environnement de contrôle, évaluation des risques, activités de contrôle, information et communication, surveillance (monitoring)."),
        ("Pourquoi un SCI inchangé perd-il en qualité ?", "Routine, départs de personnel, changements d'organisation et de systèmes : d'où la nécessité de la surveillance."),
    ])

les('msa-III.3.9', 'III', "Les fraudes : triangle, responsabilités, risques présumés et réponses obligatoires",
    ['III.3.9'],
    """
    La fraude est **intentionnelle** (l'erreur ne l'est pas) et plus difficile à détecter. Deux formes : **information financière
    mensongère** et **détournement d'actifs**. Elle naît du **triangle** : incitation/pression, opportunité, rationalisation. La
    prévention incombe à la **direction et au CA** ; l'auditeur vise une assurance raisonnable avec **esprit critique**. Deux risques
    sont **présumés** : le **contournement des contrôles par la direction** (toujours) et la **comptabilisation des produits**
    ([[nach:isa240]]).
    """,
    [
        B("Fraude ou erreur ?", 'III.3.9', """
        | | Erreur | Fraude |
        |---|---|---|
        | Intention | Non | **Oui** |
        | Formes | Erreur de calcul, mauvaise application d'une méthode, estimation erronée | **Information financière mensongère** (manipulation des comptes) et **détournement d'actifs** |
        | Détection | Plus facile | Plus difficile : faux documents, opérations non comptabilisées, mensonges à l'auditeur, **collusion** |
        """),
        B("Le triangle de la fraude", 'III.3.9.1', """
        | Facteur | Exemples de signaux |
        |---|---|
        | **Incitation / pression** | Rentabilité menacée (concurrence, marges en baisse, obsolescence), exigences des prêteurs (**covenants**) ou des analystes, bonus liés aux résultats, situation financière personnelle des dirigeants |
        | **Opportunité** | Opérations importantes avec des **parties liées**, position dominante qui permet d'imposer des conditions, **estimations** subjectives importantes, opérations complexes en fin d'exercice, entités dans des paradis fiscaux, surveillance faible par le CA, SCI déficient |
        | **Rationalisation / attitude** | Valeurs éthiques non vécues, dirigeants non financiers qui s'impliquent beaucoup dans les choix comptables, antécédents d'infractions, relations tendues avec l'auditeur, volonté de « lisser » les résultats |
        """),
        B("Qui est responsable de quoi ?", 'III.3.9.2', """
        - **Direction et CA** : responsabilité **première** de prévenir et détecter les fraudes ; culture d'honnêteté, **SCI**.
        - **Auditeur** : assurance raisonnable que les comptes ne contiennent pas d'anomalies significatives dues à la fraude ; **esprit critique** tout au long de l'audit, même s'il connaît la direction depuis longtemps ; **discussion d'équipe** sur la façon dont une fraude pourrait se produire ; entretiens avec la direction, le CA, l'audit interne.
        - Une anomalie non détectée **ne prouve pas** une faute de l'auditeur s'il a respecté les normes.
        """),
        B("Les deux risques à traiter dans tous les cas", 'III.3.9.3', """
        | Risque | Pourquoi | Procédures (obligatoires) |
        |---|---|---|
        | **Contournement des contrôles par la direction** | La direction peut manipuler les écritures et contourner des contrôles qui semblent efficaces ; existe dans **toutes** les entités | **Tester les écritures** de journal et autres ajustements (surtout de clôture, manuelles, inhabituelles) ; **revoir les estimations** pour détecter un **parti pris** (y compris de façon rétrospective) ; comprendre la **justification économique** des opérations importantes inhabituelles |
        | **Comptabilisation des produits** | Présumé risque important de fraude (gonflement ou décalage du chiffre d'affaires) | Procédures analytiques **détaillées** (par mois, produit, division, avec analyse de données), **confirmation** des clauses des contrats et de l'absence d'**accords parallèles**, tests de **séparation des exercices** (cut-off), entretiens avec les vendeurs |

        **Réponses générales** : affecter des personnes compétentes, examiner les **méthodes comptables** (signe de manipulation ?), introduire de l'**imprévisibilité** (procédures, lieux, dates inattendus).
        """),
        B("Évaluer, déclarer, communiquer, documenter", 'III.3.9.5', """
        - Les **procédures analytiques de fin d'audit** peuvent révéler un risque de fraude non vu auparavant.
        - Une anomalie qui pourrait être une **fraude** → examiner l'effet sur le reste de l'audit et sur la **fiabilité des déclarations** de la direction : une fraude est **rarement isolée**.
        - **Déclarations écrites** ([[msa:III.5.7]]) : la direction confirme avoir communiqué tous les cas de fraude, avérés ou soupçonnés, impliquant la **direction**, des **employés clés** du contrôle interne, ou d'autres personnes si l'effet peut être significatif.
        - **Communication** : avertir **par écrit le CA** (art. 728c al. 1 CO) ; informer l'**AG** si la violation est **grave** ou si le CA ne réagit pas (art. 728c al. 2 CO).
        - **Démission** : discuter des raisons avec le CA ; lettre de démission au CA qui l'annonce au **registre du commerce** (l'organe peut aussi demander lui-même sa radiation) ; vérifier les obligations d'information.
        - **Documentation** : discussion d'équipe, risques identifiés, réponses, résultats, notamment sur le contournement des contrôles.
        """),
    ],
    retenir=[
        "Fraude = intentionnelle ; deux formes : information mensongère, détournement d'actifs.",
        "Triangle : pression, opportunité, rationalisation.",
        "Responsabilité première : direction et CA.",
        "Risques présumés : contournement des contrôles (toujours) et comptabilisation des produits.",
        "Contournement : tester les écritures, revoir les estimations, comprendre les opérations inhabituelles.",
        "Fraude découverte : CA par écrit ; AG si grave ou sans réaction (art. 728c CO).",
    ],
    pieges=[
        "Croire que l'auditeur doit chercher systématiquement les fraudes.",
        "Réduire le risque de contournement parce que la direction paraît honnête.",
        "Penser qu'une fraude découverte est un cas isolé.",
    ],
    quiz=[
        ("Quelles procédures sont obligatoires face au risque de contournement des contrôles par la direction ?", "Tester les écritures de journal et ajustements, revoir les estimations pour un parti pris, examiner la justification des opérations importantes inhabituelles."),
        ("À qui l'organe de révision signale-t-il une fraude grave que le CA ignore ?", "Au CA par écrit d'abord ; à l'AG si la violation est grave ou si le CA ne prend pas de mesures (art. 728c al. 2 CO)."),
    ])

les('msa-III.3.10', 'III', "Sociétés de services (ISA-CH 402) et informatique dans l'audit",
    ['III.3.10', 'III.3.11'],
    """
    Quand l'entité **externalise** des processus (paie, informatique, gestion de fortune), l'auditeur doit comprendre ces
    prestations et les contrôles qui s'y rapportent ; il s'appuie en pratique sur un **rapport ISAE 3402** (ou SSAE 18), de préférence
    de **type 2**. L'informatique est partout : l'auditeur évalue les **contrôles IT généraux** et les **contrôles d'application**,
    au besoin avec des **spécialistes IT**, mais il garde l'entière responsabilité.
    """,
    [
        B("Les sociétés de services", 'III.3.10.1', """
        **Comprendre** : nature et importance des prestations, opérations et comptes concernés, interaction avec l'entité, contrat. Évaluer les **contrôles de l'entité utilisatrice** sur ces prestations (ex. : vérification des fiches de paie reçues du prestataire) et, au besoin, ceux du prestataire ([[nach:isa402]]).

        | Rapport sur les contrôles du prestataire | Contenu | Utilité |
        |---|---|---|
        | **Type 1** | Description du système + **conception et mise en œuvre** des contrôles **à une date** | Comprendre et évaluer les risques |
        | **Type 2** | Type 1 + **efficacité** des contrôles **sur une période** | Peut servir de base pour réduire les contrôles de substance |

        - Normes : **ISAE 3402** (IAASB) ; **SSAE 18** (AICPA, prestataires américains).
        - Utiliser un rapport : vérifier la **période couverte**, la **compétence et l'indépendance** de l'auditeur du prestataire, les **contrôles complémentaires** que l'utilisateur doit avoir (*complementary user entity controls*), les **exceptions** relevées.
        - Pas de rapport type 2 → tester soi-même chez le prestataire ou faire faire les tests par un autre auditeur.
        - Éléments probants insuffisants → **limitation** : opinion **avec réserve** ou **impossibilité**. On ne mentionne pas l'auditeur du prestataire dans son rapport, sauf exception (opinion modifiée à cause de son rapport).
        """),
        B("L'informatique : régularité de la comptabilité", 'III.3.11.2', """
        La comptabilité tenue avec l'informatique doit rester **régulière** (art. 957a CO, **Olico**) : enregistrement **intégral, exact et systématique**, pièces justificatives, **traçabilité** (piste d'audit), protection contre les modifications, conservation et consultation pendant **10 ans**. EXPERTsuisse l'a précisé dans sa prise de position **PP 10**.
        """),
        B("Contrôles IT généraux et contrôles d'application", 'III.3.11.3', """
        | | Contrôles IT généraux (ITGC) | Contrôles d'application |
        |---|---|---|
        | Portée | Tout l'environnement informatique | Un processus / une application |
        | Exemples | **Gestion des accès**, gestion des **changements** de programmes, exploitation (sauvegardes, traitement des incidents), développement | Contrôles de saisie (plausibilité, champs obligatoires), calculs automatiques, rapprochements automatiques, blocages (ex. paiement sans bon de commande) |
        | Pourquoi c'est lié | Si les ITGC sont faibles, on ne peut pas se fier aux contrôles d'application ni aux rapports générés par le système | |

        **Démarche en 7 étapes** du MSA : 1–3 planification et identification des risques (postes et assertions → classes d'opérations → applications et flux), 4–5 stratégie et évaluation des risques, 6 tests de l'efficacité des contrôles, 7 appréciation globale (effet des faiblesses sur les comptes).

        📌 Les tests IT peuvent être confiés à des **spécialistes** intégrés à l'équipe, mais la **responsabilité** du résultat reste au réviseur responsable. L'**automatisation (RPA)** et le cloud créent aussi des risques à couvrir.
        """),
    ],
    retenir=[
        "Externalisation : comprendre les prestations ; rapport ISAE 3402 type 1 (conception, à une date) ou type 2 (efficacité, sur une période).",
        "Vérifier les contrôles complémentaires de l'entité utilisatrice.",
        "ITGC (accès, changements, exploitation) conditionnent la fiabilité des contrôles d'application.",
        "Spécialistes IT possibles, responsabilité toujours chez le réviseur responsable.",
    ],
    pieges=[
        "Se fier à un rapport type 1 pour réduire les contrôles de substance.",
        "Mentionner l'auditeur du prestataire dans un rapport avec opinion non modifiée.",
        "Tester des contrôles d'application sans s'être assuré des ITGC.",
    ],
    quiz=[
        ("Différence entre un rapport ISAE 3402 de type 1 et de type 2 ?", "Type 1 : conception et mise en œuvre à une date ; type 2 : en plus l'efficacité des contrôles sur une période."),
        ("Les accès au système comptable ne sont pas maîtrisés. Peut-on se fier aux contrôles automatiques ?", "Non sans autres éléments : des ITGC faibles (accès) empêchent de se fier aux contrôles d'application."),
    ])

les('msa-III.3.12', 'III', "La stratégie générale d'audit et le programme de travail",
    ['III.3.12', 'III.3.13'],
    """
    La **stratégie générale** donne le « fil rouge » de l'audit : étendue, calendrier, orientation et ressources, en réponse aux
    risques évalués. Le **programme de travail** la traduit en procédures concrètes (nature, calendrier, étendue) par **domaine
    d'audit** et par **assertion** ; il sert d'instruction pour l'équipe et de preuve de la planification. On y ajoute un
    **calendrier** et une **planification du personnel**.
    """,
    [
        B("La stratégie générale", 'III.3.12', """
        Elle s'appuie sur tout ce qui précède : soldes d'ouverture, caractère significatif, analyse des comptes, SCI, fraudes, prestataires, informatique. Elle dépend de la **taille** et de la **complexité** de l'entité et de l'expérience de l'auditeur avec elle.

        Elle fixe notamment :
        - l'**étendue** : référentiel, exigences sectorielles (banques, assurances), entités du groupe, recours à l'audit interne ou à des experts ;
        - les **objectifs de rapport** et le **calendrier** (dates clés, communications avec la direction et le CA) ;
        - les **facteurs importants** : seuils, zones à risque élevé, risques importants, changements récents ;
        - les **ressources** : qui, combien de temps, quand, avec quelle supervision.
        """),
        B("Le programme de travail", 'III.3.13', """
        - Il découle de la stratégie (planification **stratégique** → planification **détaillée**) et décrit, pour chaque **domaine d'audit**, les **assertions** à couvrir et les procédures (tests de procédures, procédures analytiques, vérifications de détail), souvent avec un **budget-temps**.
        - **Domaines d'audit** : on regroupe des postes et processus **liés** (p. ex. ventes – créances – encaissements) plutôt que de voir chaque poste isolément.
        - **Calendrier** : intérim (tests de procédures, prise d'inventaire) et audit final ; plus l'entité est grande, plus les phases sont échelonnées ; communiquer régulièrement avec le client.
        - **Personnel** : composer l'équipe selon les compétences requises, intégrer des experts au besoin ; l'équipe responsable reste responsable de tout ce qu'elle délègue (encadrement, revue, documentation).
        - Stratégie et programme sont **mis à jour** pendant l'audit si les circonstances changent.
        """),
    ],
    retenir=[
        "Stratégie générale = fil rouge (étendue, calendrier, orientation, ressources).",
        "Programme de travail = procédures concrètes par domaine d'audit et par assertion.",
        "Domaines d'audit = postes et processus liés.",
        "Stratégie et programme sont mis à jour en cours d'audit.",
    ],
    pieges=["Confondre stratégie générale (le « quoi et pourquoi ») et programme (le « comment »)."],
    quiz=[("Quelle est la différence entre la stratégie générale et le programme d'audit ?", "La stratégie fixe l'étendue, le calendrier, l'orientation et les ressources ; le programme détaille les procédures (nature, calendrier, étendue) par domaine et assertion.")],
    )
