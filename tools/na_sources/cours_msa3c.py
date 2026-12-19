# Cours MSA — Partie III.4 (exécution) : III.4.9 à III.4.14. Rédaction propre.
from cours_lib import B, les

les('msa-III.4.9-a', 'III', "Contrôles de substance poste par poste (1) : l'actif",
    ['III.4.9', 'III.4.9.1'],
    """
    Le MSA propose, pour chaque poste du bilan selon la **structure du CO** (art. 959a), une boîte à outils de contrôles de
    substance. On n'en choisit que ce que le programme de travail exige. Règle de base : **évaluation individuelle** des actifs et
    dettes importants (art. 960 al. 1 CO). Pour chaque poste, retiens le **réflexe** : pointer le solde avec une liste détaillée,
    obtenir une **preuve externe** si possible, vérifier l'**évaluation**, le **cut-off** et la **présentation**.
    """,
    [
        B("Liquidités et titres à court terme", 'III.4.9.1.1', """
        - Pointer le solde avec l'**extrait bancaire** au jour de clôture ; la caisse avec le **livre de caisse**.
        - **Caisse** : assister à (ou observer) un **comptage** ; jamais de solde **créditeur** en caisse.
        - **Confirmations bancaires** (formulaire de l'Association suisse des banquiers « confirmation de relations d'affaires ») : soldes, mais aussi crédits, **sûretés**, garanties, opérations hors bilan, signatures autorisées ; en apprécier au besoin la **solvabilité de la banque**.
        - **Cut-off** des recettes et dépenses de fin d'exercice ; rapprochements bancaires ; cours de change.
        - Titres cotés : extraits de dépôt, **cours de bourse** à la clôture.
        """),
        B("Créances clients et autres créances", 'III.4.9.1.2', """
        **Créances clients**
        - Pointer avec la **liste des soldes** (et la recalculer si elle sort d'un tableur).
        - **Confirmations** ; sinon : **encaissements postérieurs**, factures, bons de livraison.
        - **Évaluation** : balance **par ancienneté**, créances en poursuite, en faillite ou en concordat → **ducroire** (correction individuelle et forfaitaire) ; **cut-off** des ventes ; soldes **créditeurs** reclassés (souvent en « autres dettes à court terme »).

        **Autres créances à court terme**
        - **Impôt anticipé** à récupérer (crédité sur les intérêts et dividendes reçus), décomptes **TVA** trimestriels, **concordance** du chiffre d'affaires TVA avec la comptabilité (art. 128 OTVA), **impôt préalable** ; acomptes et décomptes d'**assurances sociales** ; acomptes versés.
        """),
        B("Stocks et travaux en cours", 'III.4.9.1.4', """
        - **Inventaire** : présence de l'auditeur ([[msa:III.4.3.2.1]]) ; comptages tests **de la liste vers le stock** (existence) et **du stock vers la liste** (exhaustivité) ; état et âge des articles ; mouvements si l'inventaire n'a pas lieu à la date du bilan.
        - Stocks chez des **tiers** (consignation) : confirmations.
        - **Évaluation** : coût d'acquisition ou de revient **ou** valeur de réalisation nette si elle est **plus basse** (principe de la valeur la plus basse) ; articles à rotation lente et obsolètes ; calculs du prix de revient.
        - **Réserve sur stock** (CO) : contrôler le calcul et son **annonce** dans l'annexe en cas de dissolution nette importante.
        - **Travaux en cours / contrats de longue durée** : degré d'avancement, pertes attendues.
        """),
        B("Régularisations, immobilisations financières, participations", 'III.4.9.1.5', """
        - **Actifs de régularisation** : comparer avec l'an dernier, recalculer à partir des pièces, voir leur dissolution dans l'exercice suivant.
        - **Titres immobilisés** : confirmations ou extraits de dépôt, cours, **liste des cours de l'AFC** pour les titres non cotés, distinction actif circulant / immobilisé.
        - **Participations** : preuves de propriété (titres, confirmations, RC pour les parts de Sàrl, contrats d'achat), **obligations liées** (versements non libérés, garanties, cautionnements), derniers comptes et rapports de révision des filiales ; **test de dépréciation** : méthode et hypothèses de la direction, plausibilité du **taux d'actualisation** (expert si besoin), recalcul, cohérence avec budgets et procès-verbaux.
        """),
        B("Immobilisations corporelles et incorporelles", 'III.4.9.1.8', """
        - Pointer avec le **registre des immobilisations**, les listes d'inventaire, les **extraits du registre foncier** pour les immeubles ; **visites sur place** de biens choisis (existence).
        - Critères d'**activation** (première évaluation au coût) ; distinguer **entretien** (charge) et **investissement** (actif).
        - Recalcul des **amortissements** et permanence de la méthode ; indices de **dépréciation** et tests (valeur d'usage, valeur de rendement).
        - **Incorporels** : contrats, **brevets**, registres, redevances ; valeur activée ≤ **valeur d'usage** attendue ; frais de développement activables seulement s'ils créent un avantage futur.
        """),
        B("Capital non libéré et créances envers les parties liées", 'III.4.9.1.10', """
        - **Capital non libéré** : registre du commerce, procès-verbaux, actes de fondation.
        - **Créances envers les actionnaires, organes et sociétés du groupe** : présentées **séparément** (bilan ou annexe). Confirmations ; **recouvrabilité** et solvabilité du débiteur ; **cash pooling** : contrats, rapprochement avec la contrepartie, conditions de marché.

        ⚠️ Prêt à l'actionnaire supérieur aux fonds propres libres et **pas aux conditions de marché** → risque de **restitution interdite** (art. 680 al. 2 CO, [[msa:III.7.8]]).
        """),
    ],
    retenir=[
        "Évaluation individuelle des actifs importants (art. 960 CO).",
        "Banque : confirmation complète (soldes, crédits, sûretés, garanties).",
        "Créances : liste des soldes, confirmations, ancienneté, ducroire, cut-off.",
        "Stocks : inventaire dans les deux sens, valeur la plus basse, obsolescence.",
        "Participations et immobilisations : preuves de propriété + tests de dépréciation.",
    ],
    pieges=[
        "Tester l'exhaustivité des stocks seulement de la liste vers le stock.",
        "Oublier les sûretés et garanties dans la confirmation bancaire.",
        "Ne pas reclasser les soldes créditeurs des clients.",
    ],
    quiz=[
        ("Comment vérifier l'exhaustivité lors d'un comptage test des stocks ?", "Partir d'articles physiques dans l'entrepôt et vérifier qu'ils figurent sur la liste d'inventaire (floor-to-book)."),
        ("Quelles créances liées à la TVA et à l'impôt anticipé l'auditeur vérifie-t-il dans les autres créances ?", "L'impôt anticipé récupérable (sur intérêts et dividendes reçus), les décomptes TVA, l'impôt préalable et la concordance du chiffre d'affaires TVA."),
    ])

les('msa-III.4.9-b', 'III', "Contrôles de substance poste par poste (2) : dettes, capitaux propres, compte de résultat, annexe",
    ['III.4.9.2', 'III.4.9.3', 'III.4.9.4', 'III.4.9.5', 'III.4.9.6'],
    """
    Pour les dettes, le risque principal est la **sous-estimation** : on teste l'**exhaustivité** (factures et paiements après la
    clôture, contrats). Les **provisions** exigent les trois conditions de l'art. 960e al. 2 CO. Pour les **capitaux propres**, on
    rapproche les décisions de l'AG et le registre du commerce. Le compte de résultat se teste surtout par des **procédures
    analytiques** complétées par du détail ; l'**annexe** se pointe avec les éléments probants et les exigences de l'art. 959c CO.
    """,
    [
        B("Dettes fournisseurs et autres dettes", 'III.4.9.2.1', """
        - Pointer avec la **liste des créanciers** ; recalcul ; soldes **débiteurs** à reclasser.
        - **Confirmations** (y compris de fournisseurs à solde nul ou faible : c'est l'**exhaustivité** qu'on teste) ; procédures alternatives.
        - **Exhaustivité** : factures reçues **après** la clôture, paiements postérieurs, rapprochement avec les **bons de réception**.
        - Postes anciens ou à conditions spéciales ; **sûretés** données (réserve de propriété, gages) ; conversion des monnaies étrangères.
        - **Autres dettes** : commissions, rabais et bonus dus (contrats, listes de prix) ; **acomptes reçus** de clients.
        - **Dettes portant intérêt** (court et long terme) : confirmations, **contrats de prêt** et **covenants**, échéances (part à moins d'un an en **court terme**), intérêts courus, emprunts obligataires (agio/disagio), **hypothèques** (registre foncier).
        - **Passifs de régularisation** : recalcul, comparaison avec l'an dernier, suivi dans l'exercice suivant.
        """),
        B("Provisions (tableau refait)", 'III.4.9.2.7', """
        | Condition (art. 960e al. 2 CO) | Ce que l'auditeur vérifie |
        |---|---|
        | 1. Un **événement passé** | Contrat, litige, garantie, restructuration décidée… |
        | 2. Une **sortie de ressources probable** dans des exercices futurs | Probabilité (documents, entretiens, avocats) |
        | 3. Un montant **estimable de façon fiable** | Méthode, hypothèses, meilleure estimation |

        Si les trois conditions sont remplies → **obligation** de provisionner ; sinon → peut-être un **engagement conditionnel** à mentionner dans l'annexe. Contrôles : examen critique d'**exhaustivité** et d'évaluation, **analyse rétrospective** (les provisions de l'an dernier étaient-elles justes ?), **dissolution** des provisions devenues inutiles (en CO, des provisions excédentaires peuvent constituer des **réserves latentes** : annexe si dissolution nette importante).
        """),
        B("Capitaux propres", 'III.4.9.3', """
        - **Capital** : statuts, **extrait du RC**, **registre des actions** (art. 686 CO) ; augmentations et réductions : procès-verbaux d'AG, rapports d'audit spéciaux, inscription au RC.
        - **Réserve légale issue du capital** : agios, respect de l'**art. 671 CO** en cas de prélèvement.
        - **Réserve légale issue du bénéfice** : affectation de **5 %** du bénéfice selon la décision de l'AG ([[msa:III.7.2.1.2]]) ; poste séparé.
        - **Réserves facultatives / pertes cumulées** : vérifier s'il y a **perte de capital** ou **surendettement** ([[msa:III.4.14]]) — si les comptes sont en CHF et dans une autre **monnaie fonctionnelle**, l'obligation d'agir naît dans la monnaie où le seuil critique est atteint **en premier**.
        - **Propres actions** : extraits de dépôt, coût d'acquisition (**pas** de réévaluation ultérieure), présentées **en diminution** des capitaux propres.
        - **Réserve de réévaluation** (art. 725c CO) : décision du CA, **attestation d'un réviseur agréé**, présentation séparée dans la réserve légale issue du bénéfice, mention dans l'annexe.
        """),
        B("Compte de résultat", 'III.4.9.4', """
        | Poste | Procédures analytiques | Vérifications de détail |
        |---|---|---|
        | **Chiffre d'affaires** | Évolution vs an dernier et budget ; par région, client, produit | Factures et livraisons, **cut-off**, notes de crédit après la clôture |
        | **Charges de matériel** | **Marge brute** (vs années précédentes, budget, branche) | Factures fournisseurs, entrées en stock, prix de revient |
        | **Personnel** | Coût par collaborateur, charges sociales / salaires, effectifs | Décomptes de salaires, **déclarations AVS / LPP**, rapprochement salaires annoncés |
        | **Amortissements** | Plausibilité vs an dernier | Permanence de la méthode, durées d'utilisation |
        | **Charges et produits financiers** | Intérêts attendus = taux × dette moyenne, écart tolérable défini | Contrats, décomptes bancaires |
        | **Hors exploitation, exceptionnel, hors période** | Comprendre chaque écriture importante | Pièces ; présentation **séparée** |
        | **Impôts directs** | Charge fiscale / résultat | Factures et décomptes, **provision pour impôts**, tous les impôts (bénéfice et capital) |
        """),
        B("Annexe et tableau des flux de trésorerie", 'III.4.9.5', """
        **Annexe** (art. 959c CO) : pointer chaque information avec les éléments probants. Points classiques :
        - **principes comptables** non dictés par la loi ;
        - **dissolution nette de réserves latentes** si elle améliore sensiblement le résultat (montant global) ;
        - raison sociale, forme, siège ; **déclaration sur le nombre d'EPT** (pas plus de **10, 50 ou 250**) ;
        - participations, propres parts, dettes de leasing, dettes envers les institutions de prévoyance, **sûretés** données, **engagements conditionnels**, événements importants postérieurs, **démission ou révocation** de l'organe de révision (motifs) ;
        - **grandes entreprises** (contrôle ordinaire, art. 961a CO) : détail des **dettes à long terme portant intérêt** (taux, échéances) et des **honoraires de l'organe de révision** (audit / autres prestations).

        **Tableau des flux de trésorerie** (art. 961b CO, grandes entreprises) : trois catégories (**exploitation, investissement, financement**), classement constant des intérêts, dividendes et impôts, cohérence avec la variation des liquidités et les autres états.
        """),
    ],
    retenir=[
        "Dettes : risque de sous-estimation → tests d'exhaustivité (après la clôture).",
        "Provisions : événement passé + sortie probable + estimation fiable (art. 960e CO).",
        "Capitaux propres : RC, registre des actions, décisions d'AG ; vérifier perte de capital et surendettement.",
        "Propres actions : au coût, en diminution des capitaux propres.",
        "Grandes entreprises : annexe avec dettes à long terme et honoraires de révision ; tableau des flux.",
    ],
    pieges=[
        "Ne confirmer que les gros fournisseurs : pour l'exhaustivité, il faut aussi ceux à solde faible ou nul.",
        "Oublier de reclasser en court terme la part des dettes échéant dans l'année.",
        "Réévaluer des propres actions à la hausse.",
    ],
    quiz=[
        ("Une société a une procédure judiciaire en cours, perte probable mais montant impossible à estimer. Provision ?", "Non (la 3e condition manque) ; mention comme engagement conditionnel dans l'annexe."),
        ("Pourquoi confirmer des fournisseurs avec un solde nul ?", "Pour tester l'exhaustivité : un fournisseur actif sans solde peut cacher une dette non comptabilisée."),
    ])

les('msa-III.4.10', 'III', "S'appuyer sur d'autres : auditeurs de composants, audit interne, experts, prestataires",
    ['III.4.10'],
    """
    Quand les travaux d'un tiers constituent une part importante des éléments probants, des normes spéciales s'appliquent :
    [[nach:isa600]] (auditeurs de composants), [[nach:isa610]] (audit interne), [[nach:isa620]] (expert de l'auditeur) et
    [[nach:isa402]] (sociétés de services). Dans tous les cas, l'auditeur reste **seul responsable** de son opinion : il évalue
    **compétence, objectivité et qualité** des travaux qu'il utilise.
    """,
    [
        B("L'audit interne (ISA-CH 610)", 'III.4.10.2', """
        L'audit interne n'est pas exigé par le CO, mais il est courant (et souvent **rattaché au CA**, ce qui renforce son indépendance).

        **Peut-on utiliser ses travaux ?** L'auditeur externe évalue :
        1. l'**objectivité** (position dans l'organisation, politiques) ;
        2. la **compétence** ;
        3. une approche **systématique et rigoureuse**, avec contrôle qualité.
        Si une condition manque → **pas** d'utilisation.

        | Forme | Description | Exigences |
        |---|---|---|
        | **Utiliser des travaux déjà faits** (*reliance*) | L'audit interne a déjà testé des contrôles | Évaluer la nature et l'étendue, **réexécuter** une partie, vérifier la documentation |
        | **Assistance directe** | Des auditeurs internes travaillent **sous la direction** de l'auditeur externe | Interdite si la loi l'interdit ; pas de menace importante pour l'objectivité ; supervision et **revue** comme pour l'équipe ; **pas** pour les procédures qui demandent des **jugements importants**, les risques élevés, ou les travaux auxquels l'auditeur interne a participé |

        Plus le **jugement** requis et le **risque** sont élevés, moins on peut utiliser l'audit interne. La décision finale et la **documentation** (évaluation, travaux utilisés, réexécution) incombent à l'auditeur externe.
        """),
        B("L'expert désigné par l'auditeur (ISA-CH 620)", 'III.4.10.3', """
        - **Expert** = compétence dans un domaine **autre que** la comptabilité et l'audit (évaluateur immobilier, actuaire LPP, juriste, ingénieur, spécialiste en environnement…). À distinguer des spécialistes comptables ou d'audit de l'équipe et de l'**expert de la direction**.
        - L'auditeur évalue sa **compétence**, ses **aptitudes** et son **objectivité** (est-il lié au client ?), comprend son **domaine** (normes, méthodes, hypothèses reconnues) et convient avec lui de la **mission** (objectifs, rôles, communication, confidentialité).
        - Il évalue le **caractère adéquat** des travaux : constatations raisonnables et cohérentes avec les autres éléments probants, hypothèses et méthodes, données sources. Insuffisant → travaux complémentaires ou procédures propres.
        - **Rapport** : opinion **non modifiée** → on ne cite **pas** l'expert ; opinion **modifiée** à cause de ses travaux → on peut le citer (avec son accord) en précisant que cela **ne réduit pas** la responsabilité de l'auditeur.
        """),
        B("Auditeurs de composants et centres de services", 'III.4.10.1', """
        - **Groupe** : un composant peut être sans importance, ou important par sa taille ou ses risques ; l'auditeur du groupe dirige, supervise et revoit les travaux des auditeurs de composants ([[msa:IV.3]]).
        - **Centres de services partagés** (*shared service centers*) : comptabilité, trésorerie (**cash pool**), paie, informatique centralisées pour plusieurs entités ; la **responsabilité** reste à l'entité utilisatrice ; l'auditeur obtient un rapport ou teste lui-même ([[msa:III.3.10]]).
        """),
    ],
    retenir=[
        "Audit interne utilisable seulement si objectivité, compétence et approche rigoureuse.",
        "Assistance directe : jamais pour les jugements importants ou les risques élevés.",
        "Expert de l'auditeur : compétence, objectivité, adéquation des travaux.",
        "Opinion non modifiée → pas de mention de l'expert.",
        "Responsabilité de l'opinion : toujours l'auditeur.",
    ],
    pieges=[
        "Confondre l'expert de l'auditeur et celui de la direction.",
        "Confier à l'audit interne l'évaluation d'une estimation significative.",
        "Citer l'expert dans un rapport non modifié.",
    ],
    quiz=[("Peut-on confier à l'audit interne, en assistance directe, l'évaluation du goodwill ?", "Non : c'est un domaine de jugement important et de risque élevé.")],
    )

les('msa-III.4.11', 'III', "Éléments probants particuliers : stocks, litiges, secteurs, estimations, parties liées, continuité",
    ['III.4.11'],
    """
    Certaines zones demandent des procédures **spécifiques** : présence à l'**inventaire** ([[nach:isa501]]), recherche des
    **litiges** (lettre à l'avocat), **informations sectorielles**, **estimations** comptables ([[nach:isa540]]), **parties liées**
    ([[nach:isa550]]) et **continuité d'exploitation** ([[nach:isa570]]). Point suisse : en cas de **perte de capital** ou de
    **surendettement**, un **paragraphe** est ajouté au rapport même si l'opinion n'est pas modifiée.
    """,
    [
        B("Stocks, litiges, secteurs", 'III.4.11.1', """
        - **Inventaire** : présence obligatoire si significatif et faisable (une participation **virtuelle**, par vidéo, peut être envisagée) ; évaluer les instructions, observer, inspecter, **comptages tests dans les deux sens**, rapprocher avec les listes finales. Impossible ? → procédures alternatives ; sinon **limitation** (opinion modifiée).
        - **Litiges et prétentions** jusqu'à la **date du rapport** : entretiens avec la direction, le CA et le service juridique ; **procès-verbaux** ; correspondance avec les avocats ; comptes d'**honoraires d'avocats** ; s'il y a un risque → **lettre à l'avocat externe** (préparée par la direction, envoyée par l'auditeur, réponse **directement** à l'auditeur). Refus de la direction ou de l'avocat → limitation possible.
        - **Informations sectorielles** (IFRS 8, Swiss GAAP RPC 31 ; pas en CO) : méthode de délimitation des secteurs, exhaustivité, exactitude, permanence, rapprochement avec les comptes.
        """),
        B("Les estimations comptables (ISA-CH 540)", 'III.4.11.4', """
        Une estimation porte sur un montant **non observable directement** (provisions, dépréciations, justes valeurs, durées d'utilisation) et comporte une **incertitude**. Les **facteurs de risque inhérent** : **incertitude d'estimation**, **complexité**, **subjectivité** (et parti pris possible de la direction).

        | Étape | Ce que fait l'auditeur |
        |---|---|
        | Comprendre | Opérations concernées, exigences du référentiel, processus de la direction (méthodes, hypothèses, données), contrôles ; **revue rétrospective** des estimations de l'an dernier |
        | Répondre (une ou plusieurs approches) | 1) Éléments jusqu'à la **date du rapport** (événements postérieurs) ; 2) **Tester** comment la direction a fait (méthode, hypothèses, données) ; 3) Établir **sa propre estimation** ponctuelle ou **fourchette** |
        | Conclure | Estimation raisonnable ou anomalie ? Indices de **parti pris** de la direction ? Informations suffisantes sur l'incertitude ? |

        Déclarations écrites sur le caractère approprié des méthodes, hypothèses et données ; communication des aspects qualitatifs ; documentation des jugements importants.
        """),
        B("Parties liées (ISA-CH 550)", 'III.4.11.5', """
        - Risque : des opérations conclues **à cause de la relation**, à des conditions qui ne sont **pas celles du marché** (*arm's length*), ou **cachées** à l'auditeur.
        - La définition dépend du **référentiel** ; à défaut, on retient la **possibilité d'influence** notable (actionnaires, organes, sociétés sœurs, proches), pas seulement la participation.
        - Procédures : demander la **liste** des parties liées et des opérations, rester **attentif** tout au long de l'audit (contrats, procès-verbaux, confirmations, garanties), examiner les opérations **importantes hors du cours normal**, vérifier l'**information** donnée (CO : créances et dettes envers les détenteurs de participations et les organes, présentées séparément).
        - Point suisse : ces opérations peuvent cacher des **distributions dissimulées** ([[msa:III.7.7]]).
        """),
        B("La continuité d'exploitation (ISA-CH 570)", 'III.4.11.6', """
        Hypothèse de base : CO (art. 958a), IFRS (IAS 1), Swiss GAAP RPC (cadre conceptuel). Si elle n'est plus réaliste → **valeurs de liquidation**.

        **Indices de doute** : pertes répétées, flux de trésorerie négatifs, dettes échues impayées, non-respect de **covenants**, perte de clients ou de fournisseurs clés, litiges importants, départs de dirigeants clés, contexte économique (taux, change, inflation).

        **Procédures en cas de doute** : demander l'**évaluation** de la direction (au moins 12 mois), analyser ses **plans d'action** et leur **faisabilité**, **prévisions de trésorerie**, financement disponible, événements postérieurs, **déclaration écrite** sur les plans.

        | Situation | Rapport de l'auditeur |
        |---|---|
        | Hypothèse appropriée, **incertitude significative** bien **décrite** dans l'annexe | Opinion non modifiée + section **« Incertitude significative liée à la continuité »** |
        | Incertitude significative **mal ou pas décrite** | Opinion **avec réserve** ou **défavorable** |
        | Hypothèse de continuité **inappropriée** mais comptes établis en continuité | Opinion **défavorable** |
        | Direction refuse de faire ou d'étendre son évaluation | Envisager une **limitation** |

        🇨🇭 **Spécificité suisse** : en cas de **perte de capital** (art. 725a CO) ou de **surendettement** (art. 725b CO), et aussi quand il y a des raisons sérieuses de penser qu'une évolution défavorable de l'incertitude mènerait à ces situations → **paragraphe relatif à d'autres points** (ou remarque dans le rapport sur les autres obligations légales), même si l'opinion n'est pas modifiée ([[nach:nas700]]).
        """),
    ],
    retenir=[
        "Inventaire significatif → présence (même virtuelle) ; sinon alternatives ou limitation.",
        "Litiges : jusqu'à la date du rapport ; lettre à l'avocat si risque.",
        "Estimations : incertitude, complexité, subjectivité ; 3 approches de réponse ; revue rétrospective.",
        "Parties liées : influence possible ; opérations hors du cours normal ; distributions dissimulées.",
        "Continuité : incertitude bien décrite → section spéciale ; mal décrite → réserve/défavorable ; hypothèse inappropriée → défavorable.",
    ],
    pieges=[
        "Mettre l'incertitude de continuité dans un paragraphe d'observation au lieu de la section spéciale.",
        "Oublier la mention de la perte de capital / du surendettement dans le rapport suisse.",
        "Croire que la revue rétrospective sert à juger les erreurs de l'an dernier : elle sert à évaluer les risques actuels.",
    ],
    quiz=[
        ("Incertitude significative sur la continuité, correctement décrite en annexe. Effet sur le rapport ?", "Opinion non modifiée + section « Incertitude significative liée à la continuité d'exploitation »."),
        ("Quelles sont les trois approches de réponse aux risques sur une estimation ?", "Éléments obtenus jusqu'à la date du rapport ; tester le processus de la direction ; établir sa propre estimation ou fourchette."),
    ])

les('msa-III.4.12', 'III', "Cryptoactifs et données comparatives",
    ['III.4.12', 'III.4.13'],
    """
    **Cryptoactifs** : qui détient la **clé privée** détient les jetons. L'audit se concentre sur la **garde des clés** (SCI), le
    **pouvoir de disposition exclusif** (existence), les droits (gages, staking), l'**évaluation** (sources de cours) et
    l'**exhaustivité** (toutes les adresses). **Données comparatives** : en Suisse, on applique l'approche des **chiffres
    correspondants** : l'opinion ne porte que sur l'exercice en cours ([[nach:isa710]]).
    """,
    [
        B("Comprendre les cryptoactifs", 'III.4.12.1', """
        - **Blockchain** : registre décentralisé ; une transaction exige une **clé publique** (l'adresse, l'identité) et une **clé privée** (le pouvoir de disposer).
        - **Types de jetons** (catégories FINMA) : **paiement** (bitcoin, ether), **utilisation**, **investissement** (créances, droits sociaux) ; droit suisse : droits-valeurs inscrits (art. 973d CO).
        - **Garde** : portefeuilles (*wallets*) logiciels ou matériels, chauds ou froids, en propre ou chez un **dépositaire**.
        - **Comptabilisation** (CO) : jetons de paiement ou d'investissement détenus à court terme → **actifs cotés à court terme** ; activité de négoce → **stocks** ; détention durable → **immobilisations financières**.
        """),
        B("Auditer les cryptoactifs", 'III.4.12.5', """
        | Assertion | Ce qu'on vérifie |
        |---|---|
        | **SCI** | Contrôles sur la **création, la conservation, le transfert et l'usage** des clés privées : une clé volée → transfert **irréversible** ; une clé perdue → perte **définitive** |
        | **Existence** | **Pouvoir de disposition exclusif** (*sole ownership*) sur la clé privée — p. ex. par une **transaction test** ou une signature de message — et **rapprochement** des avoirs avec la blockchain |
        | **Droits et obligations** | Jetons **gagés** (crédit lombard), bloqués en **staking** ; mention dans l'annexe des actifs mis en gage (art. 959c al. 2 ch. 9 CO) |
        | **Évaluation** | **Sources de cours** définies et fiables, rapprochement avec des sources externes, jetons sans cours |
        | **Exhaustivité** | **Toutes** les adresses de la société sont-elles saisies ? Toutes les transactions de la période ? |

        Avec un **dépositaire** : rapport de type ISAE 3402 ([[msa:III.3.10]]) et confirmation.
        """),
        B("Données comparatives (ISA-CH 710)", 'III.4.13', """
        | | Chiffres correspondants | États financiers comparatifs |
        |---|---|---|
        | Principe | Les chiffres de l'an dernier font **partie** des comptes de l'exercice et se lisent avec eux | Les comptes de l'an dernier sont présentés **pour comparaison** et couverts par l'opinion |
        | Opinion | Porte **seulement sur l'exercice en cours** | Porte sur **chaque** exercice présenté |
        | Usage | **Suisse** (CO, Swiss GAAP RPC) et **IFRS** | Rare (p. ex. certaines exigences étrangères) |

        L'auditeur vérifie que les chiffres de l'an dernier **concordent** avec les comptes audités (ou retraités correctement) et que les **méthodes** sont permanentes. Si l'exercice précédent n'a **pas été audité** ou l'a été par un **autre auditeur**, il le mentionne dans un **paragraphe relatif à d'autres points** ; une réserve de l'an dernier encore pertinente se répercute sur l'opinion de l'exercice ([[msa:III.8.2.14]]).
        """),
    ],
    retenir=[
        "Clé privée = pouvoir de disposer ; existence = sole ownership + rapprochement.",
        "Risques clés : vol ou perte des clés (irréversible).",
        "Suisse : chiffres correspondants → opinion sur l'exercice en cours uniquement.",
    ],
    pieges=[
        "Prouver l'existence de cryptoactifs avec la seule adresse publique.",
        "Croire que l'opinion suisse couvre aussi les chiffres de l'exercice précédent.",
    ],
    quiz=[("Comment l'auditeur peut-il s'assurer que la société contrôle vraiment un portefeuille crypto ?", "En obtenant la preuve du pouvoir de disposition exclusif sur la clé privée (p. ex. transaction test ou message signé) et en rapprochant les avoirs avec la blockchain.")],
    )

les('msa-III.4.14-a', 'III', "Menace d'insolvabilité et perte de capital (art. 725 et 725a CO)",
    ['III.4.14', 'III.4.14.1', 'III.4.14.2', 'III.4.14.3'],
    """
    Le **CA** surveille la solvabilité et agit en cas de menace d'insolvabilité (art. 725 CO) ; l'organe de révision n'a **pas
    d'obligation directe** dans ce cas. Il y a **perte de capital** quand les actifs moins les dettes ne couvrent plus **la moitié**
    du capital + réserves légales (dans la limite de 50 % du capital, 20 % pour une holding) : le CA doit prendre **avec célérité**
    des mesures d'assainissement. L'organe de révision vérifie le calcul, que le CA agit, et le mentionne dans son rapport.
    Ces règles valent pour **toutes** les SA, même en opting-out ([[nach:nas290]]).
    """,
    [
        B("Menace d'insolvabilité (art. 725 CO)", 'III.4.14.2', """
        - **Insolvabilité** : la société ne peut plus payer ses dettes **exigibles** et n'a ni les moyens ni le **crédit** pour se les procurer.
        - Le **CA** surveille la **liquidité**, prend des mesures pour garantir la solvabilité, au besoin d'autres mesures d'assainissement ou une demande de **sursis concordataire**, et agit **avec célérité**.
        - **Organe de révision** : pas d'obligation directe d'agir. Mais une violation par le CA de ses obligations, constatée lors de l'audit, est signalée dans le **rapport** à l'AG. Et l'insolvabilité peut remettre en cause la **continuité** (art. 958a CO) → passage aux **valeurs de liquidation** → **raisons sérieuses** de craindre un surendettement.
        """),
        B("Perte de capital : définition et calcul (tableau refait)", 'III.4.14.3.1', """
        Base : les **derniers comptes annuels** (valeurs d'exploitation ; valeurs de liquidation si la continuité n'est plus possible), **sans tenir compte des réserves latentes**.

        | Étape | Calcul |
        |---|---|
        | 1. **Fonds propres protégés** | Capital-actions (+ capital-participation) **+** réserve légale issue du capital et réserve légale issue du bénéfice, **ensemble au plus 50 %** du capital inscrit au RC (**20 %** pour une **holding**) **+** réserves légales pour propres parts du groupe et **de réévaluation** (en entier) |
        | 2. **Valeur de référence** | **50 %** des fonds propres protégés |
        | 3. **Comparaison** | Fonds propres du bilan (actifs − dettes) **<** valeur de référence → **perte de capital** |

        🧮 Exemple (chiffres de l'app) : capital 400 ; réserve légale issue du capital 150 ; réserve légale issue du bénéfice 80 ; société non holding. Réserves légales retenues : 230, mais plafonnées à 50 % × 400 = **200**. Fonds propres protégés = 400 + 200 = **600** ; référence = **300**. Fonds propres du bilan **270** → **perte de capital** (270 < 300), même si les fonds propres sont positifs. Holding identique : plafond 20 % × 400 = 80 → protégés 480, référence 240 → **pas** de perte de capital.

        ⚠️ À distinguer du **bilan déficitaire** (une perte entame le capital, mais les dettes restent couvertes) — notion utilisée pour la **réduction de capital** (art. 653p CO).
        """),
        B("Mesures d'assainissement et rôle du CA", 'III.4.14.3.2', """
        - Le CA prend **avec célérité** des mesures (ou les propose à l'AG si elles sont de sa compétence). **Plus d'obligation** de convoquer une « AG d'assainissement » si les mesures relèvent du CA ou si aucune n'est nécessaire (une séance d'information peut être utile).
        - **Mesures organisationnelles** (fermer un site, réduire les coûts, revoir la gamme) : effet à **moyen/long terme**.
        - **Mesures financières** (effet rapide sur le bilan) : dissoudre des **réserves latentes** (annexe), **réévaluer** des immeubles ou participations (art. 725c CO, attestation d'un réviseur agréé), **abandon de créances**, **apports à fonds perdus**, **réduction / augmentation** de capital (« coup d'accordéon »), conversion de dettes en capital, **postposition** (n'assainit pas, mais évite l'avis au juge en cas de surendettement).
        """),
        B("Rôle de l'organe de révision", 'III.4.14.3.4', """
        - L'obligation d'assainir est **celle du CA** ; l'organe de révision ne choisit pas les mesures et **n'a pas à convoquer l'AG** pour une perte de capital ([[nach:nas290:14]]).
        - Il vérifie le **calcul**, se demande si le CA a conscience d'un éventuel **surendettement** et s'il a pris les mesures nécessaires.
        - **Rapport** : une perte de capital n'est **pas** en soi une violation de la loi, mais c'est une information importante → **remarque** dans la section « Rapport sur d'autres obligations légales et réglementaires » ([[msa:III.4.14.8]]). Si le CA ne remplit pas ses obligations → **violation de la loi** à signaler (art. 728c CO).
        - **Société en opting-out** : en cas de perte de capital, les derniers comptes doivent passer un **contrôle restreint** par un **réviseur agréé** désigné par le CA avant leur approbation (art. 725a al. 2 CO), sauf demande de sursis concordataire.
        """),
    ],
    retenir=[
        "Insolvabilité : devoir du CA ; pas d'obligation directe de l'organe de révision.",
        "Perte de capital : actifs − dettes < 50 % de (capital + réserves légales plafonnées à 50 % du capital, 20 % holding).",
        "Réserves latentes ignorées dans le calcul.",
        "CA : mesures avec célérité ; plus d'AG d'assainissement obligatoire.",
        "Organe de révision : vérifie, mentionne dans le rapport, ne convoque pas l'AG.",
        "Opting-out + perte de capital → contrôle restreint des derniers comptes (art. 725a al. 2 CO).",
    ],
    pieges=[
        "Calculer la perte de capital sur la moitié du capital seul, sans les réserves légales.",
        "Oublier le plafond de 50 % (20 % holding) sur les réserves légales.",
        "Croire que l'organe de révision doit convoquer l'AG en cas de perte de capital.",
        "Confondre perte de capital et bilan déficitaire.",
    ],
    chiffres=["Référence = 50 % des fonds propres protégés.", "Réserves légales prises en compte jusqu'à 50 % du capital (20 % holding)."],
    quiz=[
        ("Capital 1'000, réserves légales 600, holding. Fonds propres protégés et référence ?", "Réserves plafonnées à 20 % × 1'000 = 200 → protégés 1'200, référence 600."),
        ("La perte de capital est-elle une violation de la loi à mentionner comme telle ?", "Non : c'est une information à mentionner ; seule l'inaction du CA est une violation."),
    ])

les('msa-III.4.14-b', 'III', "Surendettement : comptes intermédiaires, postposition, 90 jours, avis au tribunal (art. 725b CO)",
    ['III.4.14.4', 'III.4.14.5', 'III.4.14.6', 'III.4.14.7', 'III.4.14.8'],
    """
    Dès qu'il existe des **raisons sérieuses** de craindre que les dettes ne soient plus couvertes, le CA établit des **comptes
    intermédiaires aux valeurs d'exploitation et de liquidation** et les fait **auditer** (organe de révision ou réviseur agréé). En cas
    de surendettement, il **avise le tribunal**, sauf **postposition** suffisante ou assainissement crédible **dans les 90 jours**.
    S'il ne le fait pas, l'organe de révision le met en demeure puis, si le surendettement est **manifeste**, avise lui-même le juge.
    """,
    [
        B("Définitions", 'III.4.14.4.1', """
        - **Surendettement** : actifs (correctement évalués) **<** capitaux étrangers (dettes, provisions, passifs de régularisation).
        - Les **crédits COVID-19** cautionnés ne comptent **pas** comme capitaux étrangers pour ce calcul (jusqu'au **31.12.2032** pour la LCaS ; **31.12.2031** pour les crédits « cas de rigueur »).
        - **Surendettement manifeste** : indéniable même avec une appréciation **optimiste**, sans postposition suffisante — ce n'est pas une question de montant.
        - **Raisons sérieuses** : pas besoin d'un surendettement prouvé ; des inquiétudes concrètes suffisent. Toujours si les comptes (annuels ou intermédiaires) aux **valeurs d'exploitation** montrent un surendettement ; aussi : pertes durables et importantes, **cash drain**, besoins accrus de provisions ou de corrections de valeur, engagements conditionnels qui se réalisent, graves problèmes de **trésorerie**.
        """),
        B("Les comptes intermédiaires (tableau refait)", 'III.4.14.4.3', """
        | Situation | Comptes à établir |
        |---|---|
        | Continuité assurée, **pas** de surendettement aux valeurs d'exploitation | Comptes aux valeurs d'**exploitation** suffisent (on peut renoncer à la liquidation) |
        | Continuité assurée, surendettement aux valeurs d'exploitation | Valeurs d'**exploitation** **et** de **liquidation** |
        | Continuité **impossible** (p. ex. insolvabilité) | Valeurs de **liquidation** seulement |

        - Établis **immédiatement**, quelle que soit la date des derniers comptes annuels, selon les règles des comptes annuels (simplifications admises, art. 960f CO).
        - **Audit** (art. 725b al. 2 CO) par l'organe de révision, ou par un **réviseur agréé** désigné par le CA s'il n'y en a pas : c'est un **contrôle spécial** (ni ordinaire ni restreint), selon les **NA-CH** et la [[nach:nas290]], visant une **assurance raisonnable**. Un **audit simplifié** est admis seulement si le surendettement est **manifeste et important** et qu'aucun assainissement n'est possible ou envisagé (le rapport le mentionne).
        - **Rapport** au **CA** : opinion sur la conformité et **assertion claire** : la société est-elle surendettée ou non ? (modèles : RA 10, exemples 17 et 18).
        """),
        B("Les deux exceptions à l'avis au tribunal (art. 725b al. 4 CO)", 'III.4.14.5', """
        | Exception | Conditions |
        |---|---|
        | **1. Postposition** | Des créanciers acceptent que leurs créances passent **après toutes les autres** dans la mesure du découvert, **ajournent** leurs créances et postposent aussi les **intérêts** pendant toute la durée du surendettement ; engagement **irrévocable**, au moins tant que des créances ne sont pas couvertes ; contrat en faveur de tiers (art. 112 CO) ; **écrit** en pratique (modèle d'EXPERTsuisse) |
        | **2. Assainissement rapide** | Raisons sérieuses de penser que le surendettement sera **supprimé** par des mesures avec effet sur le bilan **au plus dans les 90 jours** suivant l'établissement des comptes intermédiaires **audités**, sans compromettre davantage les créances |

        **Montant de la postposition** : **au moins** le surendettement ; si la société est viable, le découvert aux **valeurs d'exploitation** peut suffire ; si d'autres pertes sont prévisibles, prévoir **plus** (jusqu'au découvert aux valeurs de liquidation).

        **Effets** : libère le CA de l'avis au juge, **n'assainit pas** la société, ne crée pas de liquidités et ne transforme pas la dette en fonds propres → à combiner avec d'autres mesures ; utile seulement si l'entreprise reste **viable**. Elle est mentionnée dans les comptes du **débiteur** (bilan ou annexe) ; le **créancier** corrige la valeur de sa créance. Abandon de créance ≠ postposition : il éteint la créance (assainit le bilan).

        **Levée / réduction** : remplacement par une postposition équivalente ; réduction seulement si des comptes **audités** montrent que le surendettement a baissé d'autant, si le CA déclare par écrit qu'aucune nouvelle perte n'est attendue sur **12 mois**, et sans désavantager les créanciers postposants.

        **Rôle de l'organe de révision** : vérifier que la postposition est **suffisante** en qualité et en quantité, y compris la **solvabilité du créancier** (risque d'action paulienne) ; signaler tout **remboursement** de créances postposées malgré le surendettement.
        """),
        B("L'avis au tribunal : qui, quand, comment", 'III.4.14.7', """
        1. Surendettement + aucune exception → le **CA avise le tribunal** (ou demande un **sursis concordataire**, art. 293 ss LP).
        2. Le CA ne le fait pas → l'organe de révision le **rappelle à l'ordre par écrit** avec un **délai** (quelques jours seulement si les 90 jours sont déjà écoulés) en annonçant son devoir subsidiaire.
        3. Toujours rien et surendettement **manifeste** → l'organe de révision **avise lui-même** le tribunal (art. 728c al. 3 CO ; art. 729c CO en contrôle restreint).

        - L'organe de révision ne juge pas les chances d'un **sursis concordataire** : c'est l'affaire du tribunal.
        - Il ne peut pas se soustraire à ce devoir en **démissionnant** ([[nach:nas290:26]]).
        - **Conseils du MSA** : pas d'erreur de forme, **toujours fixer des délais** réalistes, annoncer clairement les conséquences, suivre l'exécution, agir **avec célérité**.
        """),
        B("Ce qui va dans le rapport", 'III.4.14.8', """
        | Situation | Mention |
        |---|---|
        | Perte de capital, surendettement ou postposition existants | **Remarque** dans « Rapport sur d'autres obligations légales et réglementaires » (pas une violation en soi) |
        | Le CA n'a pas fait ce que la loi exige (mesures, comptes intermédiaires, avis au juge) | **Violation de la loi** signalée (art. 728c CO) |
        | Incertitude sur la continuité | Section spéciale selon ISA-CH 570 ([[msa:III.4.11.6]]) |
        """),
    ],
    retenir=[
        "Raisons sérieuses → comptes intermédiaires (exploitation et liquidation) audités.",
        "Audit des comptes intermédiaires = contrôle spécial, NA-CH / NAS-CH 290, assurance raisonnable.",
        "Exceptions à l'avis : postposition (avec intérêts) ou assainissement dans les 90 jours.",
        "Postposition ≥ surendettement ; vérifier la solvabilité du créancier.",
        "CA inactif → mise en demeure avec délai → avis subsidiaire si surendettement manifeste.",
        "Crédits COVID cautionnés exclus des capitaux étrangers (jusqu'en 2031/2032).",
    ],
    pieges=[
        "Croire qu'une postposition supprime le surendettement : elle ne fait que dispenser de l'avis au juge.",
        "Oublier de postposer les intérêts.",
        "Laisser le délai de 90 jours courir depuis la clôture : il part des comptes intermédiaires audités.",
        "Aviser le juge sans mise en demeure préalable du CA.",
        "Mentionner la perte de capital comme une violation de la loi.",
    ],
    chiffres=["90 jours après les comptes intermédiaires audités.", "12 mois sans nouvelle perte attendue pour réduire une postposition.", "Crédits COVID : 31.12.2032 (LCaS) / 31.12.2031 (cas de rigueur)."],
    quiz=[
        ("Comptes intermédiaires aux valeurs d'exploitation sans surendettement, continuité assurée. Faut-il aussi des comptes aux valeurs de liquidation ?", "Non, on peut y renoncer ; pas d'avis au tribunal."),
        ("Le CA refuse d'aviser le juge malgré un surendettement manifeste sans postposition. Que fait l'organe de révision ?", "Mise en demeure écrite avec un court délai, puis avis au tribunal à titre subsidiaire (art. 728c al. 3 CO)."),
        ("Une postposition rend-elle la société saine ?", "Non : elle dispense de l'avis au juge, mais n'élimine ni le surendettement ni le manque de liquidités."),
    ])
