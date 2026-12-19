# Cours MSA — Partie I « Bases du contrôle ordinaire » (rédaction propre).
from cours_lib import B, les

les('msa-I.1', 'I', "Qu'est-ce qu'un audit ? Assurance raisonnable, assurance limitée, écart d'attentes",
    ['I.1'],
    """
    Un audit est une **mission d'assurance** : un professionnel indépendant donne une conclusion sur un objet (les états
    financiers) mesuré selon des critères (la loi, les statuts, le référentiel). Le contrôle ordinaire (art. 728 ss CO) vise une
    **assurance raisonnable** et se termine par une **opinion positive** ; le contrôle restreint ne donne qu'une **assurance
    limitée** (assertion négative). Le public attend souvent beaucoup plus de l'auditeur que ce que la loi lui demande : c'est
    l'**expectation gap**.
    """,
    [
        B("Les 5 ingrédients de toute mission d'assurance", 'I.1.1.1', """
        1. **Trois parties** : le professionnel (le réviseur), la partie responsable (le CA, qui établit les comptes) et les utilisateurs présumés (actionnaires, prêteurs…).
        2. **Un objet approprié** : des états financiers, mais aussi une capacité technique, un processus, le respect de règles…
        3. **Des critères appropriés** : les valeurs de référence pour mesurer l'objet. Ils doivent être *pertinents, exhaustifs, fiables, neutres et clairs*.
        4. **Des éléments probants suffisants et appropriés** : *suffisant* = la quantité ; *approprié* = la qualité, c'est-à-dire la pertinence et la fiabilité.
        5. **Un rapport écrit** qui exprime la conclusion et le degré d'assurance obtenu.

        Le but d'un audit des états financiers : **renforcer la confiance** des utilisateurs dans ces états financiers.

        💡 Moyen mnémotechnique : **« 3 P – O – C – E – R »** = 3 parties, objet, critères, éléments probants, rapport.
        """),
        B("Ce que couvre (et ne couvre pas) le tome « Contrôle ordinaire »", 'I.1.1.2', """
        - **Couvert** : le contrôle ordinaire selon l'art. 728 CO, et par analogie les autres audits d'états financiers (légaux ou volontaires) ; l'éthique, l'indépendance et les publications professionnelles qui s'y rattachent.
        - **Pas couvert** : le contrôle restreint (tome « Contrôle restreint »), les audits d'opérations particulières et les autres missions d'assurance (tome « Missions d'assurance et services connexes »).
        - L'organe de révision vérifie que les comptes respectent **la loi, les statuts et le référentiel choisi**, et il tient compte du **SCI** pour fixer l'étendue de ses travaux (art. 728a al. 1 ch. 1 et al. 2 CO).
        """),
        B("Assurance raisonnable ou limitée : le tableau qui tombe à l'examen", 'I.1.1.3', """
        | | Contrôle ordinaire (NA-CH) | Contrôle restreint (NCR) / review (NAS 910) |
        |---|---|---|
        | Niveau d'assurance | **Raisonnable** (élevé, pas absolu) | **Limité** (modéré) |
        | Forme de la conclusion | Opinion **positive** : « les comptes annuels sont conformes à la loi suisse et aux statuts » | Assertion **négative** : « nous n'avons pas rencontré d'éléments nous permettant de conclure que les comptes ne sont pas conformes… » |
        | Recommandation à l'AG | **Oui** : approuver ou refuser les comptes (art. 728b al. 2 ch. 4 CO) | **Non** : la loi n'en prévoit pas |
        | Éléments probants | Suffisants pour fonder une opinion | Moins étendus (surtout demandes d'informations et procédures analytiques) |

        ⚠️ L'assurance raisonnable n'est **jamais absolue** : sondages, jugement, estimations et risque de fraude font qu'une anomalie peut subsister.
        """),
        B("Les règles du jeu : loi, surveillance, normes", 'I.1.2', """
        - **Présentation des comptes** : art. 957 à 963b CO, et selon le choix de l'entité les **Swiss GAAP RPC**, les **IFRS** ou les **US GAAP**.
        - **Audit** : CO (art. 727 ss), CC (associations, fondations) et lois spéciales (banques, assurances, placements collectifs…) qui ajoutent souvent des objets de contrôle.
        - **Agrément et surveillance des réviseurs** : LSR, OSRev, ordonnances et circulaires de l'**ASR**.
        - **Règles de la profession** : règles d'éthique, directives sur l'indépendance (DI), NA-CH, normes de gestion de la qualité (voir partie II). La loi reste peu détaillée : la pratique et la doctrine la précisent.
        """),
        B("Les parties prenantes", 'I.1.4', """
        Actionnaires, CA, direction, collaborateurs, État, clients, fournisseurs, banques et autres bailleurs de fonds : chacun a ses attentes, qui peuvent **créer des risques** (l'auditeur en tient compte dans sa planification).

        🧮 Exemple : un actionnaire majoritaire qui dirige aussi l'entreprise peut être tenté d'« arranger » le résultat pour obtenir le dividende qu'il espère.

        📌 L'organe de révision n'a de devoirs **qu'envers les destinataires prévus par la loi** (pour une SA : l'AG et le CA). Exception : il doit aviser le **juge** en cas de surendettement manifeste si le CA ne le fait pas ([[msa:III.4.14]]).
        """),
        B("L'écart d'attentes (expectation gap)", 'I.1.5', """
        Beaucoup croient qu'une opinion « propre » garantit que :
        - la société ne risque pas la faillite ;
        - toutes les lois ont été respectées ;
        - la société est bien gérée ;
        - ses pratiques sont écologiquement et socialement correctes.

        **Faux** : rien de cela ne fait partie du mandat légal. L'organe de révision ne contrôle pas la **gestion** et ne juge pas si le dividende proposé est **économiquement judicieux** (seulement s'il est conforme à la loi et aux statuts). La différence entre contrôle ordinaire et restreint est elle aussi sous-estimée.

        Comment réduire l'écart : **informer** (description de l'audit dans le rapport), une **lettre de mission écrite**, et un **contact personnel avec le CA** avant d'accepter le mandat.
        """),
    ],
    retenir=[
        "Mission d'assurance = 3 parties + objet + critères + éléments probants + rapport écrit.",
        "Contrôle ordinaire : assurance raisonnable, opinion positive, recommandation d'approuver ou de refuser les comptes.",
        "Contrôle restreint et review : assurance limitée, assertion négative, pas de recommandation.",
        "L'auditeur ne contrôle ni la gestion ni l'opportunité économique du dividende : c'est l'écart d'attentes.",
    ],
    pieges=[
        "Dire que l'assurance raisonnable est absolue.",
        "Attribuer une recommandation d'approbation au contrôle restreint.",
        "Croire que l'organe de révision a des devoirs envers les clients ou les banques : seulement envers les destinataires légaux (et le juge en cas de surendettement manifeste).",
    ],
    quiz=[
        ("Quels sont les 5 éléments d'une mission d'assurance ?", "Relation à trois parties, objet approprié, critères appropriés, éléments probants suffisants et appropriés, rapport écrit avec conclusion."),
        ("Quelle est la forme de la conclusion d'un contrôle restreint ?", "Une assertion négative : pas d'éléments permettant de conclure à une non-conformité ; pas de recommandation d'approbation."),
    ])

les('msa-I.2-a', 'I', "Les cas d'audit prévus par la loi : comptes annuels, contrôles spéciaux, audits volontaires",
    ['I.2.1', 'I.2.2', 'I.2.3'],
    """
    La loi impose un organe de révision à presque toutes les personnes morales (SA, SCA, Sàrl, coopérative, fondation, grande
    association). À côté de l'audit annuel, elle exige des **contrôles spéciaux** ponctuels (fondation qualifiée, augmentation
    ou réduction de capital, fusion, scission, transformation, perte de capital…). Ce qui compte pour ces contrôles, c'est
    l'**agrément minimum** exigé (réviseur ou expert-réviseur), pas le fait d'être l'organe de révision inscrit.
    """,
    [
        B("Pourquoi un audit légal ?", 'I.2.1', """
        - **Informer les organes** (surtout l'AG) avec des comptes fiables : base de leurs décisions.
        - **Protéger les associés** qui n'ont pas accès aux livres ou n'ont pas les connaissances pour juger.
        - **Protéger les créanciers**, et indirectement l'économie en général.
        """),
        B("L'audit des états financiers : la base légale", 'I.2.2.1', """
        Le cœur se trouve dans le droit de la SA : **art. 727 à 731a CO**. Les autres formes juridiques y renvoient en grande partie, avec quelques règles propres ([[msa:I.2.7]]). Des lois spéciales (banques, assurances, placements collectifs…) ajoutent souvent des **objets de contrôle ou des rapports supplémentaires**.
        """),
        B("Les contrôles spéciaux légaux (tableau refait)", 'I.2.2.2', """
        Pour chaque contrôle spécial, la loi fixe l'**agrément minimum**. Il ne doit pas forcément être fait par l'organe de révision inscrit, mais **toujours par une personne qui a l'agrément requis**.

        📌 **Règle d'harmonisation** : une société qui doit avoir une entreprise **soumise à la surveillance de l'État** comme organe de révision doit lui confier **tous** ses contrôles spéciaux ; une société au contrôle ordinaire doit les confier à un **expert-réviseur agréé**, même si la loi ne demande qu'un réviseur agréé (art. 727b CO).

        | Opération | Base | Ce qu'on contrôle | Agrément minimum |
        |---|---|---|---|
        | Fondation ou libération ultérieure qualifiée (apports en nature, reprises, avantages) | art. 635a CO | Rapport de fondation / de libération | Réviseur agréé |
        | Augmentation ordinaire qualifiée du capital | art. 652f CO | Rapport d'augmentation | Réviseur agréé |
        | Augmentation par capital conditionnel | art. 653f CO | Émission des nouvelles actions | **Expert**-réviseur |
        | Réduction du capital avec remboursement | art. 653m CO | Les créances restent **couvertes** | **Expert**-réviseur |
        | Réduction pour éliminer un bilan déficitaire | art. 653p CO | La réduction ne dépasse pas la perte | **Expert**-réviseur (rapport à l'AG) |
        | Marge de fluctuation du capital | art. 653u CO | Selon le type d'opération (comme ci-dessus) | Réviseur ou expert-réviseur |
        | Répartition anticipée de l'actif en liquidation | art. 745 al. 3 CO | Dettes éteintes, aucun intérêt de tiers en péril | **Expert**-réviseur |
        | Transfert de siège en Suisse / à l'étranger | art. 162 et 163 LDIP | Couverture du capital / garantie des créances | **Expert**-réviseur |
        | Perte de capital sans organe de révision (opting-out) | art. 725a al. 2 CO | Contrôle restreint des derniers comptes | Réviseur agréé |
        | Comptes intermédiaires (surendettement) | art. 725b al. 2 CO | Comptes aux valeurs d'exploitation et de liquidation | Organe de révision / réviseur agréé |
        | Réévaluation pour éliminer une perte | art. 725c al. 2 CO | Respect des conditions de la réévaluation | Organe de révision / réviseur agréé |
        | Fusion, scission, transformation | art. 15, 40, 62 LFus | Contrat/projet, rapport, bilan | **Expert**-réviseur |
        | Fusion d'une société en perte de capital ou surendettée | art. 6 al. 2 LFus | Fonds propres libres ou postpositions suffisants | **Expert**-réviseur |
        | Comptes intermédiaires LFus | art. 11, 35, 58 LFus | Comptes intermédiaires de l'opération | Réviseur agréé |

        Le rapport sert souvent de **pièce justificative pour le registre du commerce**. Modèles : RA 10 (opérations particulières) et RA 30 (LFus).

        💡 Astuce : *tout ce qui fait sortir de l'argent ou met les créanciers en danger* (réduction avec remboursement, répartition anticipée, fusion avec perte, transfert à l'étranger) exige un **expert**-réviseur.
        """),
        B("Les autres règles spéciales", 'I.2.2.3', """
        Banques (LB, OB, circulaires FINMA), placements collectifs (LPCC), établissements financiers (LEFin), règlements de cotation (SIX, BX Swiss), assurances, prévoyance professionnelle, lutte contre le blanchiment… Elles prévoient souvent un **audit prudentiel** distinct de l'audit des comptes.
        """),
        B("Organe de révision ou simple mandat ?", 'I.2.3', """
        - Quand un contrôle spécial porte sur des **états financiers** (p. ex. comptes intermédiaires de l'art. 725b al. 2 CO), on applique les **NA-CH** : assurance raisonnable. La [[nach:nas290]] prévoit aussi un **audit simplifié** avec conclusion positive sur le surendettement aux valeurs de liquidation, quand il est manifeste et qu'aucun assainissement n'est envisagé.
        - **Sociétés cotées** : l'organe de révision confirme dans son rapport à l'AG que les comptes respectent la norme comptable exigée par le règlement de cotation.
        - **Audit volontaire** (pas d'obligation légale ou opting-out), sous deux formes à ne pas confondre :

        | | Mandat de droit des obligations | Organe de révision volontaire |
        |---|---|---|
        | Qui le crée | Le CA ou la direction peut le confier | **Seule l'AG** (statuts ou décision) |
        | Statut | Simple mandataire | Organe de la société, règles du droit des sociétés |
        | Rapport | Selon **ISA-CH 700** | Selon **NAS-CH 700** |
        """),
    ],
    retenir=[
        "Le noyau du droit de la révision : art. 727–731a CO ; les autres formes juridiques y renvoient.",
        "Contrôle spécial : agrément minimum fixé par la loi ; pas forcément l'organe de révision inscrit.",
        "Société soumise à surveillance de l'État → tous les contrôles spéciaux par une entreprise surveillée ; contrôle ordinaire → par un expert-réviseur.",
        "Audit volontaire : mandat (ISA-CH 700) ou organe créé par l'AG (NAS-CH 700).",
    ],
    pieges=[
        "Croire qu'un opting-out supprime les contrôles spéciaux (réduction de capital, fusion…) : faux.",
        "Penser que le CA peut créer un organe de révision volontaire : seule l'AG le peut.",
        "Confondre fondation qualifiée (réviseur agréé) et réduction de capital avec remboursement (expert-réviseur).",
    ],
    chiffres=[
        "Réviseur agréé : fondation qualifiée, augmentation ordinaire qualifiée, comptes intermédiaires LFus.",
        "Expert-réviseur : capital conditionnel, réduction de capital, répartition anticipée, fusion/scission/transformation, transferts de siège LDIP.",
    ],
    quiz=[
        ("Une SA au contrôle restreint fait une augmentation qualifiée de capital. Qui peut vérifier le rapport d'augmentation ?", "Un réviseur agréé (art. 652f CO), pas forcément son organe de révision."),
        ("Qui vérifie la couverture des créances lors d'une réduction de capital avec remboursement ?", "Un expert-réviseur agréé (art. 653m CO)."),
    ])

les('msa-I.2-b', 'I', "Contrôle ordinaire ou restreint ? Seuils, système d'opting et formes juridiques",
    ['I.2.4', 'I.2.5', 'I.2.6', 'I.2.7'],
    """
    Le type de contrôle dépend de l'**importance économique**, pas de la forme juridique. Contrôle ordinaire : sociétés ouvertes au
    public, sociétés qui dépassent 2 des 3 seuils (20 Mio de bilan, 40 Mio de chiffre d'affaires, 250 EPT) deux exercices de suite,
    sociétés qui consolident, ou sur demande de 10 % du capital. Sinon : contrôle restreint, avec possibilité de **renoncer**
    (opting-out) si l'entreprise a au plus 10 EPT et que tous les actionnaires sont d'accord. Depuis 2025, l'opting-out ne vaut
    que pour l'**avenir**.
    """,
    [
        B("Contrôle ordinaire ou restreint : la comparaison complète (tableau refait)", 'I.2.4', """
        | | Contrôle ordinaire | Contrôle restreint |
        |---|---|---|
        | Qui y est soumis | Sociétés ouvertes au public ; dépassement de 2 seuils sur 3 deux exercices de suite ; obligation de consolider ; demande d'actionnaires représentant **10 %** du capital ; statuts ou décision de l'AG (art. 727 CO) | Toutes les autres (art. 727a al. 1 CO) ; renonciation possible (≤ 10 EPT + accord de tous) |
        | Agrément minimum | **Expert-réviseur** ; société ouverte au public : entreprise **surveillée par l'État** | **Réviseur** agréé |
        | Rotation | Réviseur responsable : **7 ans** max, puis **3 ans** de pause (art. 730a al. 2 CO) | Aucune |
        | Ce qu'on vérifie | Comptes (loi, statuts, référentiel) ; proposition d'emploi du bénéfice ; **existence du SCI** ; rapport de rémunération (sociétés cotées) (art. 728a CO) | Existe-t-il des éléments qui font conclure que les comptes ou la proposition ne sont pas conformes ? (art. 729a CO) |
        | Rapports | Rapport succinct à l'AG (opinion positive, recommandation) + **rapport détaillé au CA** (+ rapport sur la rémunération) | Rapport succinct seulement, assertion négative, mention de la collaboration à la comptabilité éventuelle |
        | Assemblée générale | Convocation subsidiaire ; **présence obligatoire** sauf renonciation **unanime** ; renseignements (art. 697 CO) | Convocation subsidiaire ; pas d'obligation de présence |
        | Avis obligatoires | Violations de la loi/statuts au CA (et à l'AG si graves ou sans réaction) ; avis subsidiaire au juge (surendettement manifeste) | Seulement l'avis subsidiaire au juge |
        | Devoirs généraux | Indépendance (art. 728 CO, art. 11 LSR), documentation, conservation **10 ans**, secret | Indépendance (art. 729 CO), documentation, conservation 10 ans, secret |
        """),
        B("Les seuils du contrôle ordinaire", 'I.2.5.1', """
        Deux des trois valeurs suivantes dépassées **au cours de deux exercices successifs** (art. 727 al. 1 ch. 2 CO) :

        | Total du bilan | Chiffre d'affaires | Emplois à plein temps (moyenne annuelle) |
        |---|---|---|
        | **20 Mio** | **40 Mio** | **250** |

        Le système d'opting ne touche **que** l'audit des comptes annuels, l'examen de la proposition d'emploi du bénéfice et les tâches qui en découlent. Il ne supprime **jamais** les contrôles spéciaux ni ceux des lois spéciales (une réduction de capital doit être vérifiée même après un opting-out).
        """),
        B("Les quatre « optings »", 'I.2.5', """
        | | Point de départ | Qui ? | Résultat |
        |---|---|---|---|
        | **Opting-up** | Société au contrôle restreint | Associés représentant **10 %** du capital (SA : aussi les participants ; Sàrl/coopérative : aussi les associés tenus à des versements supplémentaires ou responsables personnellement) | Contrôle **ordinaire** |
        | **Opting-out** | Société au contrôle restreint, **≤ 10 EPT** | **Tous** les actionnaires | **Aucun** contrôle |
        | **Opting-in** | Société en opting-out | **Chaque** associé, chaque année | Retour au contrôle **restreint** |
        | **Opting-down** | Société en opting-out | Décision volontaire | Contrôle « allégé » par une personne non agréée ou non indépendante : **ce n'est pas un contrôle restreint** et il n'est pas inscrit au RC |

        - **Délai** : opting-in (art. 727a al. 4 CO) et, par analogie, opting-up : au plus tard **10 jours avant l'AG** qui approuve les comptes. En pratique, cela conduit souvent à **reporter l'AG** : les comptes ne peuvent pas être approuvés sans rapport de révision.
        - **Nouveauté 2025** (loi contre l'usage abusif de la faillite, en vigueur le 1.1.2025) : l'opting-out ne vaut que pour les **exercices futurs** et doit être annoncé au registre du commerce **avant le début de l'exercice**. Une fois fait, il vaut aussi pour les années suivantes.
        - **Autres aménagements** (art. 731a CO) : statuts et AG peuvent préciser l'organisation de l'organe de révision et **étendre** ses tâches, mais pas lui confier des tâches du CA ni des tâches qui menaceraient son **indépendance**.

        ⚠️ Membres d'EXPERTsuisse et opting-down : ils restent en principe liés aux directives (indépendance, formation continue) et aux normes professionnelles.
        """),
        B("Y a-t-il un « numerus clausus » des contrôles ?", 'I.2.6', """
        La loi connaît **deux** types de contrôle (ordinaire et restreint). Leurs exigences sont un **minimum obligatoire** ; une société peut toujours aller **au-delà** (p. ex. un contrôle ordinaire volontaire). Le système d'opting voulu par le législateur montre qu'une certaine liberté d'aménagement existe dans le respect des buts de protection.
        """),
        B("Les règles selon la forme juridique", 'I.2.7', """
        | Forme | Particularités |
        |---|---|
        | **SA** | Base de tout le système : art. 727 à 731a CO (obligation, agrément, indépendance, tâches, rapport, avis, élection, durée, renseignements, secret, documentation) |
        | **SCA** | L'« organe de contrôle » audite **et surveille en permanence la gestion** (art. 768 CO) ; les associés indéfiniment responsables ne votent pas sa désignation |
        | **Sàrl** | Renvoi au droit de la SA (art. 818 CO) ; un associé tenu à des **versements supplémentaires** peut exiger un contrôle ordinaire ; un associé sorti ou exclu peut l'exiger tant qu'il n'est pas indemnisé (art. 825a al. 4 CO) |
        | **Coopérative** | Contrôle ordinaire sur demande de **10 % des associés**, de 10 % du capital ou des associés responsables personnellement (art. 906 al. 2 CO) ; contrôle de la **liste des associés** (art. 907 CO), même après un opting-out (par un réviseur agréé) |
        | **Association** | Contrôle ordinaire si 2 des 3 valeurs sont dépassées deux exercices de suite : **10 Mio** de bilan, **20 Mio** de chiffre d'affaires, **50 EPT** (art. 69b CC) ; sinon **aucune** obligation, sauf contrôle restreint demandé par un membre responsable personnellement ou tenu à des versements supplémentaires |
        | **Fondation** | Obligation générale (art. 83b CC), dispense possible par l'autorité de surveillance ; fondations de famille et ecclésiastiques dispensées (art. 87 al. 1bis CC) ; seuils de la SA par analogie ; l'autorité peut exiger un contrôle ordinaire |

        💡 Les seuils de l'association sont volontairement **plus bas** que ceux de la SA : sinon presque aucune grande association ne serait révisée.
        """),
    ],
    retenir=[
        "Contrôle ordinaire : 2 des 3 seuils (20 Mio / 40 Mio / 250 EPT) deux exercices de suite, ou société ouverte au public, ou consolidation, ou 10 % du capital.",
        "Opting-out : ≤ 10 EPT + accord de tous les actionnaires ; depuis 2025 seulement pour l'avenir, annoncé au RC avant l'exercice.",
        "Opting-in : chaque associé, au plus tard 10 jours avant l'AG.",
        "L'opting ne supprime jamais les contrôles spéciaux.",
        "Association : 10 / 20 Mio / 50 EPT.",
    ],
    pieges=[
        "Confondre les seuils de la SA (20/40/250) et ceux de l'association (10/20/50).",
        "Dire qu'un opting-out peut être décidé rétroactivement pour l'exercice en cours : plus possible depuis 2025.",
        "Appeler « contrôle restreint » un opting-down : ce n'en est pas un.",
        "Oublier que l'opting-up exige 10 % du capital, mais l'opting-in un seul associé.",
    ],
    chiffres=[
        "20 Mio de bilan · 40 Mio de chiffre d'affaires · 250 EPT (SA).",
        "10 Mio · 20 Mio · 50 EPT (association).",
        "10 % du capital pour l'opting-up ; ≤ 10 EPT pour l'opting-out ; 10 jours avant l'AG pour l'opting-in.",
        "Rotation du réviseur responsable : 7 ans, pause de 3 ans.",
    ],
    quiz=[
        ("Une SA a 22 Mio de bilan, 35 Mio de chiffre d'affaires et 260 EPT pendant deux ans. Quel contrôle ?", "Contrôle ordinaire : deux seuils sur trois sont dépassés (bilan et EPT)."),
        ("Une SA de 8 EPT veut supprimer le contrôle pour l'exercice en cours, déjà commencé. Possible ?", "Non : depuis le 1.1.2025, l'opting-out ne vaut que pour les exercices futurs et doit être annoncé avant leur début."),
    ])

les('msa-I.2-c', 'I', "L'organe de révision : rôle, élection, durée et fin du mandat",
    ['I.2.8', 'I.2.9', 'I.2.10', 'I.2.12'],
    """
    L'organe de révision est un **organe secondaire** : il ne représente pas la société et ne décide de rien, sauf deux droits
    subsidiaires (convoquer l'AG, aviser le juge). Il est **élu par l'AG** (compétence intransmissible) pour **1 à 3 exercices**,
    rééligible sans limite ; le réviseur responsable change au plus tard après **7 ans**. Le mandat finit de quatre façons : fin de
    la durée, démission, révocation par l'AG (justes motifs, publiés dans l'annexe) ou par le juge.
    """,
    [
        B("Un organe « pas comme les autres »", 'I.2.8', """
        - Il est un organe de la société, mais **ne la représente pas** et ne prend **aucune décision obligatoire**, sauf : **convoquer l'AG** à titre subsidiaire et **aviser le tribunal** en cas de surendettement manifeste.
        - Ses tâches sont **ponctuelles** : comptes et proposition d'emploi du bénéfice (loi, statuts), existence du SCI et rapport de rémunération (sociétés cotées) en contrôle ordinaire. Il ne contrôle **pas la gestion** ni l'organisation.
        """),
        B("L'élection", 'I.2.9.1', """
        - Compétence **intransmissible de l'AG** (art. 698 al. 2 ch. 2 CO), objet porté à l'ordre du jour. Exception : un opting-in peut imposer une élection hors ordre du jour.
        - Propositions du CA ou d'actionnaires ; l'élection par l'AG exprime l'**indépendance** de l'organe de révision envers le CA, qui n'a **aucun pouvoir de directive** sur lui.
        - Si l'organe disparaît ou en cas d'opting-in, on peut élire le nouvel organe à l'AG ordinaire, **en premier point** de l'ordre du jour, car l'AG ne peut approuver les comptes qu'**avec** le rapport de révision.
        """),
        B("Qui peut être élu ?", 'I.2.9.2', """
        - Une ou plusieurs **personnes physiques ou morales** ou **sociétés de personnes** (art. 730 al. 2 CO).
        - Au moins un membre avec **domicile, siège ou succursale inscrite en Suisse** (art. 730 al. 4 CO).
        - L'**agrément ASR** requis : expert-réviseur (contrôle ordinaire), réviseur (contrôle restreint), entreprise **surveillée par l'État** (sociétés ouvertes au public). C'est un minimum : on peut toujours prendre « plus ».
        - L'**indépendance** (art. 728 / 729 CO).
        """),
        B("Acceptation, lettre de mission, première élection, réélection", 'I.2.9.3', """
        - Le mandat naît de l'**élection + l'acceptation** (écrite ou orale au procès-verbal ; une pièce signée est nécessaire pour le RC). La réélection peut être acceptée tacitement.
        - La **lettre de mission** (confirmation de mandat, [[nach:isa210]]) est autre chose : elle décrit la mission, les responsabilités et évite les malentendus.
        - **Première élection** : comprendre la mission, l'activité, le CA et la direction, la situation financière ; connaître **la raison du changement** d'organe de révision (une démission anticipée ou une révocation doit être expliquée dans l'**annexe**, art. 959c al. 2 ch. 14 CO). But : vérifier **agrément et indépendance**, et évaluer le **risque** du mandat.
        - **Réélection** : jamais automatique ; vérifier l'indépendance ; reconsidérer en cas d'**honoraires impayés** malgré mise en demeure. L'organe n'a ni droit à être réélu ni obligation d'accepter.
        - **Plusieurs organes** (joint audit) : ils forment **un seul organe**, les tâches légales ne se partagent pas et la **responsabilité est commune**.
        """),
        B("Registre du commerce", 'I.2.9.8', """
        L'organe de révision est inscrit au RC dès qu'il assure **au moins un contrôle restreint**. Le RC n'indique **ni le type de contrôle ni l'agrément** : pour savoir si c'est un expert-réviseur ou une entreprise surveillée, on consulte le **registre de l'ASR**. L'inscription n'est pas constitutive : le mandat peut avoir pris fin même si l'inscription subsiste.
        """),
        B("Durée et fin du mandat", 'I.2.10', """
        - **Durée** : fixée par les statuts, **3 exercices au plus**, réélection illimitée ; le mandat finit avec l'**approbation des derniers comptes** audités (art. 730a al. 1 CO).
        - **Rotation** (contrôle ordinaire) : le **réviseur responsable** : **7 ans** au maximum, puis **3 ans** d'interruption (art. 730a al. 2 CO).

        | Fin du mandat | Base | À savoir |
        |---|---|---|
        | Fin de la durée | art. 730a al. 1 CO | Pas d'obligation de se représenter ni de justifier un refus |
        | **Démission** | art. 730a al. 3 CO, art. 404 CO | Possible **à tout moment** ; en temps inopportun : valable mais **dommages-intérêts** ; pas d'obligation de proposer un successeur |
        | **Révocation par l'AG** | art. 730a al. 4 CO | Seulement pour **justes motifs** (p. ex. indépendance violée) ; motifs **publiés dans l'annexe** |
        | **Révocation par le juge** | art. 731b CO | Sur requête d'un actionnaire, d'un créancier ou du registre si les conditions légales ne sont pas remplies ; un organe nommé par le juge ne peut pas être révoqué par l'AG |

        ⚠️ Une démission ou une révocation ne libère pas des **avis obligatoires** déjà nés (convocation subsidiaire, avis au juge) : l'organe ne peut pas fuir ses devoirs ([[nach:nas290:26]]).

        - **Radiation** : le CA doit la demander tout de suite ; l'organe peut la demander lui-même.
        - **Documents** : restituer tous les documents de la société (pas de droit de rétention pour honoraires impayés). Les **dossiers de travail restent à l'auditeur** ; le successeur peut les consulter avec l'accord de la société.
        """),
        B("Dissolution, liquidation, faillite", 'I.2.12', """
        - **Liquidation** : l'organe de révision reste en place avec les mêmes tâches (y compris les avis obligatoires). Le bilan d'entrée et le bilan final de liquidation n'ont **pas** à être audités (contrôle volontaire possible selon les NA-CH ou la NAS 910). Si la liquidation dure, les **comptes intermédiaires annuels** sont contrôlés (art. 743 al. 5 CO). Une **répartition anticipée** exige l'attestation d'un **expert-réviseur** (art. 745 al. 3 CO). Le mandat finit avec l'approbation du bilan final.
        - **Faillite** (ou concordat par abandon d'actifs homologué) : le mandat **prend fin** ; les créanciers sont protégés par l'administration de la faillite. Un concordat-dividende ne change rien.
        """),
    ],
    retenir=[
        "Organe secondaire : ni représentation ni décision, sauf convocation subsidiaire de l'AG et avis au juge.",
        "Élu par l'AG pour 1 à 3 exercices ; rotation du réviseur responsable 7 ans + 3 ans de pause.",
        "Fin : durée, démission (à tout moment), révocation par l'AG (justes motifs, annexe), révocation par le juge.",
        "Les dossiers de travail appartiennent à l'auditeur ; les documents de la société lui sont rendus.",
        "La faillite met fin au mandat ; la liquidation non.",
    ],
    pieges=[
        "Croire que le CA peut révoquer ou instruire l'organe de révision.",
        "Croire que l'AG peut révoquer sans motif.",
        "Confondre la rotation du réviseur responsable (7 ans) et la durée du mandat (3 exercices au plus).",
        "Penser que le RC indique si l'organe est expert-réviseur.",
    ],
    chiffres=["Mandat : 3 exercices au maximum.", "Réviseur responsable : 7 ans, puis 3 ans de pause.", "Raisons de la fin du mandat : 4."],
    quiz=[
        ("L'organe de révision démissionne au pire moment, juste avant l'AG. Sa démission est-elle valable ?", "Oui (art. 404 CO), mais il doit indemniser le dommage causé par une résiliation en temps inopportun."),
        ("Où publie-t-on les motifs d'une révocation de l'organe de révision ?", "Dans l'annexe aux comptes (art. 959c al. 2 ch. 14 CO)."),
    ])

les('msa-I.2-d', 'I', "Responsabilité, agrément ASR et surveillance de l'État",
    ['I.2.11', 'I.2.13'],
    """
    Toute personne qui s'occupe d'un audit légal répond envers la société, les actionnaires et les créanciers du dommage causé par
    une violation **intentionnelle ou par négligence** de ses devoirs (art. 755 CO). Il faut quatre conditions : **violation,
    dommage, causalité adéquate, faute**. La solidarité est **différenciée** et l'action se prescrit par **3 ans / 10 ans**. Pour
    exercer, il faut l'**agrément de l'ASR** : réviseur, expert-réviseur, ou entreprise surveillée par l'État pour les sociétés
    d'intérêt public.
    """,
    [
        B("Qui peut agir, contre qui ?", 'I.2.11.2', """
        - **Base** : art. 755 CO. Visées : toutes les personnes qui s'occupent de la vérification des comptes annuels et consolidés, de la fondation, de l'augmentation ou de la réduction du capital. (Si c'est un contrôle des finances public : la collectivité répond.)
        - **Peuvent agir** : la **société**, les **actionnaires**, les **créanciers**. La **décharge** votée par l'AG vaut renonciation partielle (société et actionnaires qui l'ont votée). On distingue dommage **direct** et **indirect** (perte subie à travers la société) et la situation **avant ou après faillite**.
        - **Peuvent être actionnés** : l'organe de révision (y compris un réviseur « de fait », rare). L'art. 755 CO ne vise que les **tâches légales** ; pour d'autres prestations, c'est le droit du mandat qui s'applique.
        """),
        B("Les quatre conditions cumulatives", 'I.2.11.3', """
        | Condition | Ce que ça veut dire |
        |---|---|
        | **Violation des devoirs** | Devoirs fixés par la loi (et les statuts) ; c'est souvent une **omission** ou une négligence. Au demandeur de la prouver |
        | **Dommage** | Différence entre le patrimoine actuel et celui qu'on aurait eu sans la faute (moins d'actifs, plus de dettes, gain manqué). Cas typique : le **dommage de poursuite d'exploitation** = l'augmentation du surendettement aux valeurs de liquidation entre la date où la faillite aurait dû être ouverte et la faillite réelle |
        | **Causalité adéquate** | Le manquement, selon le cours ordinaire des choses, était propre à causer ce dommage ; si le dommage serait survenu même avec un comportement correct, pas de responsabilité |
        | **Faute** | Intention, négligence grave ou légère ; mesure **objective** : ce qu'aurait fait un auditeur consciencieux et qualifié. L'inexpérience ou la pression des délais **n'excusent pas** |
        """),
        B("Preuve, réduction, solidarité, prescription", 'I.2.11.4', """
        - **Fardeau de la preuve** : au **demandeur** (dommage, violation, causalité). L'art. 42 al. 2 CO (estimation par le juge) ne vaut que si le montant **ne peut pas être établi**, ce qui est rare avec une comptabilité.
        - **Réduction** de l'indemnité : faute concomitante du lésé, **négligence légère**, faute d'un tiers, concours de circonstances.
        - **Solidarité différenciée** (art. 759 al. 1 CO) : chacun répond solidairement **dans la mesure où le dommage lui est personnellement imputable** ; l'organe de révision n'est qu'un organe **secondaire**, sa faute ne se compare pas à celle du CA.
        - **Recours** entre responsables : fixé par le juge (art. 759 al. 3 CO) ; l'« appel en cause » (art. 81 s. CPC) permet de tout régler dans un seul procès, selon le principe **« le responsable paie »** et non « le solvable paie ».
        - **Prescription** (art. 760 CO) : **3 ans** dès la connaissance du dommage et du responsable, **10 ans** au maximum dès le fait dommageable ; suspendue pendant un examen spécial ; prescription pénale plus longue si l'acte est aussi une infraction. **For** : domicile/siège du défendeur ou siège de la société (art. 40 CPC).
        """),
        B("Responsabilité pénale", 'I.2.11.5', """
        - **Code pénal** : surtout l'art. 152 CP (faux renseignements sur des entreprises commerciales) et l'art. 321 CP (violation du **secret professionnel**) ; d'autres infractions générales restent possibles (faux dans les titres, gestion déloyale…).
        - **LSR, art. 39** (contraventions, amende ; plafond réduit en cas de négligence) : violation des règles d'**indépendance** (art. 728 CO, art. 11 LSR), des obligations de communiquer à l'ASR…
        - **LSR, art. 40** (délits, jusqu'à **3 ans** de peine privative de liberté) : exercer **sans agrément**, **taire ou travestir des faits importants** dans un rapport, refuser l'accès ou les informations à l'ASR, violer les obligations de documentation (entreprises surveillées).
        """),
        B("L'agrément de l'ASR", 'I.2.13', """
        | | Réviseur agréé | Expert-réviseur agréé | Entreprise surveillée par l'État |
        |---|---|---|---|
        | Sert à | Contrôle **restreint** (art. 727c CO) | Contrôle **ordinaire** (art. 727b al. 2 CO) | Audit des **sociétés d'intérêt public** (art. 727b al. 1 CO, art. 7 LSR) |
        | Conditions | Formation + pratique + réputation irréprochable (sans diplôme fédéral : **1 an** de pratique en plus du diplôme) | Mêmes critères, mais **plus de pratique** selon la formation | Agrément spécial ; règles en plus sur l'indépendance (art. 11 LSR), la qualité, l'accès, les communications ; **inspection au moins tous les 3 ans** |

        - **Durée** : personnes physiques pour une durée **indéterminée** ; entreprises pour **5 ans**.
        - **Pratique professionnelle** : surtout en comptabilité et révision (**au moins 3/4**), dont **2/3 sous supervision** (par un expert-réviseur pour devenir expert-réviseur). Pour l'expert-réviseur, la révision représente au moins **1/3** de la pratique, dont au moins 1/3 en révision ordinaire ; pour le réviseur, au moins **la moitié**. La pratique pendant la formation compte (3 ans au maximum).
        - **Entreprise de révision** agréée si : la **majorité** des membres des organes supérieurs et **au moins 1/5** des personnes actives en révision sont agréés, **toutes** les personnes qui dirigent des prestations le sont, et les mandats sont **supervisés** (art. 6 LSR).
        - **Réputation** : intégrité, condamnations pénales et actes de défaut de biens examinés (art. 4 OSRev).
        - **Obligations** : annoncer à l'ASR tout changement des données du registre (dans les **10 jours ouvrés**) et tout fait important pour l'agrément.
        - **Retrait** de l'agrément (durée déterminée ou indéterminée), avec menace préalable s'il est possible de régulariser ; le RC est informé.
        """),
    ],
    retenir=[
        "Art. 755 CO : société, actionnaires et créanciers peuvent agir.",
        "Quatre conditions : violation, dommage, causalité adéquate, faute (mesure objective).",
        "Solidarité différenciée (art. 759 CO) ; prescription 3 ans / 10 ans (art. 760 CO).",
        "Agrément : personnes à durée indéterminée, entreprises 5 ans ; entreprises surveillées inspectées au moins tous les 3 ans.",
        "Entreprise agréée : majorité des organes supérieurs + 1/5 des personnes actives en révision.",
    ],
    pieges=[
        "Croire que l'organe de révision répond de tout le dommage dès qu'il est solidaire avec le CA.",
        "Inverser le fardeau de la preuve : c'est au demandeur de prouver.",
        "Penser que l'agrément d'une entreprise est illimité : 5 ans.",
        "Oublier que l'inexpérience n'excuse pas : la faute se mesure objectivement.",
    ],
    chiffres=["Prescription : 3 ans (relatif) / 10 ans (absolu).", "Agrément d'une entreprise : 5 ans.", "Inspection des entreprises surveillées : au moins tous les 3 ans.", "Délit LSR : jusqu'à 3 ans."],
    quiz=[
        ("Quelles sont les 4 conditions de la responsabilité de l'organe de révision ?", "Violation des devoirs, dommage, lien de causalité adéquate, faute."),
        ("Qu'est-ce que le dommage de poursuite d'exploitation ?", "L'augmentation du surendettement aux valeurs de liquidation entre la date où la faillite aurait dû être ouverte et la faillite effective."),
    ])
