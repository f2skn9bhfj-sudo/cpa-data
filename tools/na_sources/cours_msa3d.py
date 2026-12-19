# Cours MSA — Partie III.5 (achèvement) et III.6 (existence du SCI). Rédaction propre.
from cours_lib import B, les

les('msa-III.5', 'III', "Achever l'audit : anomalies, événements postérieurs, déclarations écrites, entretien final",
    ['III.5'],
    """
    Avant de signer, l'auditeur fait des **procédures analytiques finales**, **cumule et évalue les anomalies** non corrigées,
    vérifie les **événements postérieurs** jusqu'à la date du rapport ([[nach:isa560]]), lit les **autres informations**, **revoit** le
    dossier, obtient la **déclaration d'intégralité** (datée du jour du rapport) et tient un **entretien final**. Anomalies non
    corrigées supérieures au seuil global → opinion **avec réserve** ou **défavorable**.
    """,
    [
        B("Les étapes de l'achèvement", 'III.5', """
        1. Continuité d'exploitation : conclusion finale ([[msa:III.4.11.6]]).
        2. **Procédures analytiques finales** : les comptes sont-ils cohérents avec ce que l'auditeur sait ? Elles peuvent révéler un risque nouveau → procédures supplémentaires.
        3. **Évaluation des anomalies** et communication à la direction.
        4. **Événements postérieurs**.
        5. **Autres informations** (rapport de gestion, [[msa:III.5.5]]).
        6. **Revue** du dossier (principe des quatre yeux), tout est terminé et documenté.
        7. **Déclaration d'intégralité**.
        8. **Entretien final** avec le client et réunion de clôture de l'équipe (leçons pour l'an prochain).

        Au sens large, l'audit ne se termine qu'avec la **décision de l'AG** sur les comptes et l'emploi du bénéfice.
        """),
        B("Évaluer les anomalies (tableau refait)", 'III.5.2', """
        | Étape | Question | Si oui… |
        |---|---|---|
        | 1 | Anomalies non corrigées **+ seuil de réalisation des travaux** > **seuil global** ? | Le risque d'anomalies non détectées est trop grand → **procédures supplémentaires** |
        | 2 | Anomalies non corrigées (et supposées) > **seuil global** ? | Les comptes contiennent une anomalie significative → **opinion avec réserve ou défavorable** |
        | 3 | Une anomalie est-elle significative par sa **nature** (fraude, bénéfice transformé en perte, covenant, partie liée, effet sur le dividende) ? | Opinion modifiée même sous le seuil |

        - Demander à la direction de **corriger** toutes les anomalies qui ne sont pas manifestement insignifiantes ; la **décision** de corriger appartient à l'entreprise.
        - Distinguer anomalies **certaines** (erreurs avérées), de **jugement** (estimations) et **extrapolées**.
        - Communiquer **par écrit** les anomalies significatives et les violations de la loi ; si c'est **urgent**, contacter la direction ou le CA **sans attendre** la fin de l'audit ([[nach:isa450]]).
        """),
        B("Les événements postérieurs à la clôture", 'III.5.4', """
        | Type d'événement | Traitement comptable | Exemples |
        |---|---|---|
        | **Cause existant à la clôture** (événement qui confirme une situation) | **Ajuster** les comptes | Faillite d'un client après la clôture (créance déjà douteuse), jugement d'un procès en cours, découverte d'une fraude ou d'une erreur, bonus fixés après la clôture |
        | **Cause postérieure** à la clôture | **Pas d'ajustement** ; mention dans l'**annexe** si important (art. 959c al. 2 ch. 13 CO : nature et effet financier) | Chute des cours après la clôture, variation de change, incendie, acquisition |

        En CO, la **prudence** permet parfois de tenir compte d'un événement **défavorable** postérieur, si le référentiel le permet.

        **Obligations de l'auditeur selon la période** :

        | Période | Obligation |
        |---|---|
        | Clôture → **date du rapport** | **Active** : procédures pour identifier tous les événements importants (entretiens, procès-verbaux, derniers comptes intermédiaires, budgets, avocats, déclaration écrite) |
        | Date du rapport → **publication** des comptes | **Passive** : s'il apprend un fait qui aurait changé son rapport → discuter, comptes modifiés ? nouveau rapport ; sinon empêcher l'usage du rapport |
        | Après la publication | **Passive** : si fait important → comptes modifiés et **nouveau rapport** avec paragraphe d'observation ou d'autres points ; informer les détenteurs ([[nach:isa560:16]]) |

        🇨🇭 En Suisse, la « publication » = remise des comptes à des **tiers**. Fait important connu **après l'audit mais avant l'AG**, alors que les comptes ne peuvent plus être modifiés : l'organe de révision veille à ce que le **CA le commente** (rapport annuel et/ou AG) ; sinon, son représentant le signale **à l'AG** ([[nach:isa560:17-1]]).
        """),
        B("Les déclarations écrites (déclaration d'intégralité)", 'III.5.7', """
        - Fondement : [[nach:isa580]] ; en audit légal, la direction doit fournir toutes les informations nécessaires, par écrit sur demande.
        - Elles **complètent** les autres éléments probants, ne les **remplacent jamais** ; ce ne sont pas des éléments probants suffisants pour une assertion à elles seules. Doute sur leur fiabilité → procédures complémentaires et réflexion sur l'intégrité de la direction.
        - **Contenu type** : responsabilité du CA pour les comptes et le **SCI**, accès à **toutes les informations**, toutes les opérations comptabilisées, **fraudes** connues ou soupçonnées, **non-conformités**, **parties liées**, **événements postérieurs**, **litiges**, hypothèses des **estimations**, anomalies non corrigées jugées non significatives (avec la liste).
        - **Date** : en principe celle du **rapport** (au plus tard le jour du rapport) ; une déclaration séparée peut être demandée pour un événement particulier.
        - **Signataires** usuels : **président du CA** (ou du comité d'audit), **CEO** et **CFO** (ou responsable de la comptabilité).
        - Refus de signer → doute sérieux sur l'intégrité → en général **impossibilité d'exprimer une opinion**.
        """),
    ],
    retenir=[
        "Anomalies non corrigées > seuil global → réserve ou opinion défavorable ; nature qualitative aussi.",
        "Événement postérieur avec cause à la clôture → ajuster ; cause postérieure → annexe si important.",
        "Jusqu'à la date du rapport : recherche active ; après : réaction passive.",
        "Déclaration d'intégralité datée du jour du rapport, signée par président du CA, CEO, CFO.",
    ],
    pieges=[
        "Ajuster les comptes pour une chute de bourse survenue après la clôture.",
        "Traiter la déclaration écrite comme un élément probant suffisant à lui seul.",
        "Dater la déclaration d'intégralité après le rapport.",
    ],
    quiz=[
        ("Un client important fait faillite un mois après la clôture ; sa situation était déjà difficile au 31.12. Traitement ?", "Événement qui confirme une situation existante → ajuster la créance (correction de valeur) dans les comptes de l'exercice."),
        ("Après la date du rapport, mais avant la remise des comptes, l'auditeur apprend un fait important. Que doit-il faire ?", "En discuter avec la direction ; si les comptes sont modifiés, auditer la modification et émettre un nouveau rapport ; sinon empêcher l'utilisation de son rapport."),
    ])

les('msa-III.5.5', 'III', "Les autres informations (ISA-CH 720) et le rapport annuel",
    ['III.5.5'],
    """
    Les **autres informations** sont tout ce que contient le **rapport de gestion** à part les comptes audités et le rapport de
    l'auditeur (rapport annuel, lettre aux actionnaires, chiffres clés…). L'auditeur ne les audite pas, mais il doit les **lire** et
    juger s'il y a une **incohérence significative** avec les comptes ou avec ce qu'il sait, ou une autre **anomalie significative**. Son
    rapport contient une section **« Autres informations »** ([[nach:isa720]]).
    """,
    [
        B("Ce que sont les autres informations", 'III.5.5.1', """
        - **CO** : le rapport de gestion contient les comptes annuels (et consolidés) ; les sociétés au **contrôle ordinaire** doivent en plus établir un **rapport annuel** (art. 961 al. 3 CO) : marche des affaires et situation économique, effectif moyen, évaluations des risques, commandes, recherche et développement, événements exceptionnels, perspectives.
        - **ISA-CH 720** élargit la notion : tout document publié chaque année avec les comptes qui informe sur l'activité, les résultats et la situation financière.
        - **Ne sont pas** des autres informations : les comptes audités, la partie **auditée** du rapport de rémunération et les rapports d'audit.
        - **Groupe** : les autres informations des comptes individuels font partie de celles du groupe.
        """),
        B("Ce que fait l'auditeur", 'III.5.5.2', """
        | Obligation | Contenu |
        |---|---|
        | **Lire et comparer** | Choisir des montants et éléments à rapprocher des comptes (pas tout) |
        | **Lire à la lumière de ses connaissances** | Une affirmation contredit-elle ce que l'audit lui a appris ? |
        | **Rester attentif** | Autres signes d'anomalie, même hors comptes |

        **Incohérence ou anomalie significative** → discuter avec la direction, investiguer (au besoin avis juridique).

        | L'anomalie est dans… | Si non corrigée |
        |---|---|
        | les **comptes** | Opinion **modifiée** ([[nach:isa705]]) ; après le rapport → [[nach:isa560]] |
        | les **autres informations** | Communiquer au **CA** ; toujours pas corrigée → **décrire** l'anomalie dans la section « Autres informations » (en respectant le secret de révision), voire envisager le retrait du mandat |
        """),
        B("La section « Autres informations » du rapport", 'III.5.5.4', """
        **Contenu standard** : titre ; responsabilité du **CA** ; ce que couvrent les autres informations ; l'opinion **ne s'étend pas** à elles et **aucune conclusion** d'audit n'est exprimée ; responsabilité de l'auditeur de les lire ; conclusion : rien à signaler, ou description de l'anomalie non corrigée.

        | Situation à la date du rapport | Section ? |
        |---|---|
        | Société **cotée** : autres informations reçues **ou attendues** | **Oui** (indiquer ce qui a été reçu et ce qui est attendu) |
        | Société **non cotée** : une partie ou la totalité **reçue** | **Oui** (indiquer ce qui a été lu) |
        | Société non cotée : **rien reçu** | **Non** |
        | **Impossibilité d'exprimer une opinion** | **Non** |

        Opinion **avec réserve ou défavorable** : se demander si la cause de la modification rend aussi les autres informations **trompeuses**. Documenter la **version définitive** des autres informations.
        """),
    ],
    retenir=[
        "Autres informations = rapport de gestion sauf comptes audités et rapports d'audit.",
        "Lire, comparer, rester attentif ; pas d'audit, pas de conclusion.",
        "Non coté sans autres informations reçues → pas de section ; coté → section dès qu'elles sont attendues.",
        "Anomalie non corrigée dans les autres informations → décrite dans la section.",
    ],
    pieges=[
        "Croire que l'auditeur audite le rapport annuel.",
        "Omettre la section pour une société cotée parce que le rapport annuel n'est pas encore prêt.",
        "Confondre anomalie dans les comptes (opinion modifiée) et dans les autres informations (description dans la section).",
    ],
    quiz=[("Société non cotée ; l'auditeur n'a reçu aucun élément du rapport annuel à la date de son rapport. Section « Autres informations » ?", "Non, elle n'est pas obligatoire dans ce cas (ISA-CH 720 par. 21).")],
    )

les('msa-III.6', 'III', "Vérifier l'existence du SCI (art. 728a al. 1 ch. 3 CO, NAS-CH 890)",
    ['III.6'],
    """
    En contrôle **ordinaire**, l'organe de révision confirme à l'AG qu'il **existe** un SCI pour le rapport financier. Il vérifie
    l'**existence** (conçu, documenté, adapté aux risques, connu et appliqué), **pas l'efficacité** durable (différence avec la loi
    américaine SOX). Les contrôles au niveau de l'**entité** et les **ITGC** se vérifient **chaque année** ; les contrôles-clés des
    processus peuvent **tourner** sur un cycle de **3 ans au plus** ([[nach:nas890]]).
    """,
    [
        B("Responsabilités et conditions", 'III.6.1', """
        - **CA** : concevoir, mettre en place et maintenir un SCI adéquat (découle de l'art. **716a CO** : principes de la comptabilité et du contrôle financier). La loi ne définit pas le SCI.
        - **Organe de révision** : objet de contrôle **séparé**, seulement en **contrôle ordinaire** (pas en restreint).
        - **Conditions** pour confirmer l'existence : le SCI est **concrétisé et vérifiable** (en général **documenté**, par écrit ou électroniquement), **adapté** aux risques et à l'activité, **connu** des collaborateurs responsables et **appliqué**, avec une **conscience du contrôle** dans l'entité.
        """),
        B("Existence du SCI vs SCI de l'audit des comptes", 'III.6.1.2', """
        | | SCI pour l'audit des comptes ([[nach:isa315]], [[nach:isa330]]) | Existence du SCI ([[nach:nas890]]) |
        |---|---|---|
        | But | Évaluer les risques, décider de tester des contrôles | **Confirmer** l'existence à l'AG |
        | Portée | Contrôles pertinents pour les risques importants / où la substance ne suffit pas | **Tous les contrôles-clés** importants pour le rapport financier |
        | Rotation | Pas pour les risques importants (tests chaque année) | **Possible** pour les contrôles des processus |
        | Synergies | Les procédures se **combinent** (pas de double travail) ; les tests faits pour l'audit servent à l'existence, et inversement l'existence peut réduire la substance | |
        """),
        B("Planifier et réaliser", 'III.6.2', """
        - Trois niveaux : **contrôles au niveau de l'entité** (intégrité, éthique, organisation, gestion des risques, clôture des comptes…), **contrôles au niveau des processus** (ventes, achats, salaires, stocks…), **ITGC**.
        - **Rotation** : entité + ITGC **chaque année** ; processus à risques importants **régulièrement** ; tous les contrôles-clés importants couverts sur un cycle de **3 ans au plus** ; vérifier qu'aucun changement majeur n'est intervenu depuis le dernier test ([[msa:III.6.3]]).
        - **Procédures** : vérifier que le SCI **documenté** correspond aux exigences du CA, qu'il couvre les risques, et qu'il est **réellement appliqué** (walkthrough, inspection, observation). Pas de test d'efficacité sur toute la période exigé par la loi suisse.
        """),
        B("Rapport et groupe", 'III.6.5', """
        | Opinion sur le SCI (rapport à l'AG) | Quand |
        |---|---|
        | **Existence confirmée** | Même avec quelques lacunes ou un potentiel d'amélioration |
        | **Confirmée avec réserve** | Le SCI existe en principe mais **manque dans des domaines importants** (p. ex. une filiale ou succursale importante sans SCI documenté ; processus essentiels sans documentation) |
        | **Non confirmée** | Le SCI ne tient **aucun** compte des risques de l'entreprise, ou pas de **documentation** dans les domaines essentiels, ou il n'est **pas appliqué** au quotidien |

        - **Rapport détaillé au CA** (art. 728b al. 1 CO) : constatations sur le SCI, faiblesses et **propositions d'amélioration**.
        - **Groupe** : l'auditeur du groupe vérifie le **SCI à l'échelle du groupe** (consolidation, directives, contrôles du groupe) et donne des **instructions** aux auditeurs des composants pour les entités retenues.
        """),
    ],
    retenir=[
        "Existence, pas efficacité (≠ SOX).",
        "Conditions : documenté, adapté aux risques, connu, appliqué.",
        "Entité + ITGC chaque année ; processus en rotation, cycle ≤ 3 ans.",
        "Trois opinions : confirmée, confirmée avec réserve, non confirmée.",
        "Seulement en contrôle ordinaire.",
    ],
    pieges=[
        "Confondre existence (Suisse) et efficacité (SOX).",
        "Refuser la confirmation pour de simples lacunes : on peut confirmer avec des recommandations.",
        "Croire que le contrôle restreint vérifie aussi le SCI.",
    ],
    quiz=[
        ("Une filiale importante du groupe n'a aucun SCI documenté. Opinion sur le SCI du groupe ?", "Existence confirmée avec réserve (le SCI manque dans un domaine important)."),
        ("Les contrôles au niveau de l'entité peuvent-ils entrer dans la rotation sur 3 ans ?", "Non : ils sont vérifiés chaque année, comme les ITGC."),
    ])
