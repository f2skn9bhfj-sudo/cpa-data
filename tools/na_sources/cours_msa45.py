# Cours MSA — Partie IV (audit de groupe) et Partie V (comptes intermédiaires). Rédaction propre.
from cours_lib import B, les

les('msa-IV.1', 'IV', "Audit de groupe (1) : obligation de consolider, contrôle ordinaire, acceptation, ISA-CH 600",
    ['IV', 'IV.1', 'IV.2'],
    """
    Une personne morale qui **contrôle** d'autres entreprises tenues de tenir une comptabilité établit des **comptes consolidés**
    (art. 963 CO), sauf si le groupe ne dépasse pas **2 des 3 seuils** (20 Mio / 40 Mio / 250 EPT) — d'après la doctrine dominante,
    **ni l'un ni l'autre** des deux derniers exercices. Les comptes consolidés sont **toujours** soumis au **contrôle ordinaire**
    (art. 727 al. 1 ch. 3 CO). L'audit suit [[nach:isa600]] (révisée) : l'équipe du groupe **dirige** et reste **seule responsable** ;
    le rapport ne mentionne **jamais** les auditeurs des composants.
    """,
    [
        B("L'obligation de consolider (tableau refait)", 'IV.1.1', """
        Base : art. 963 CO (contrôle d'une ou plusieurs entreprises) ; exemption : art. 963a CO si le groupe **ne dépasse pas** deux des trois valeurs **20 Mio de bilan, 40 Mio de chiffre d'affaires, 250 EPT** au cours de **deux exercices consécutifs**.

        | Seuils dépassés en N-1 ? | Seuils dépassés en N ? | Consolidation en N ? |
        |---|---|---|
        | Non | Non | **Non** |
        | Non | Oui | **Oui** |
        | Oui | Non | **Oui** |
        | Oui | Oui | **Oui** |

        - Pas besoin que ce soient les **mêmes** critères les deux années ; un dépassement dû à un **événement isolé** peut, au cas par cas, ne pas déclencher l'obligation.
        - L'exemption ne joue pas si des comptes consolidés sont nécessaires pour une appréciation fiable, ou si une **minorité** les demande (20 % du capital, 10 % des coopérateurs, 20 % des membres d'une association) ou l'**autorité de surveillance** d'une fondation ; autre exemption : sous-groupe inclus dans les comptes d'une société mère supérieure (conditions de l'art. 963a CO).
        - **Groupe au sens du CO** = société mère + entreprises contrôlées ; **groupe au sens des NA-CH** = tous les **composants** dont l'information entre dans les comptes du groupe (y compris associées, coentreprises, succursales, divisions).
        """),
        B("Ce que l'audit de groupe ajoute", 'IV.1.2', """
        - **Contrôle ordinaire** obligatoire (art. 727 al. 1 ch. 3 CO) par un **expert-réviseur** (ou une entreprise **surveillée** si la société est ouverte au public).
        - En plus d'un audit « normal » : la **consolidation** (agréger, éliminer, convertir) ; le travail des **auditeurs des composants** ; les **directives** du groupe ; le **SCI à l'échelle du groupe** ([[msa:III.6.6]]).
        - **ISA-CH 600 (révisée)** : applicable aux exercices commençant dès le **15.12.2024** ; approche **fondée sur les risques** : l'équipe du groupe détermine où faire des travaux (*scoping*) plutôt que de classer mécaniquement les composants « importants ».
        """),
        B("Accepter et poursuivre la mission", 'IV.2', """
        **Avant d'accepter** (ou d'accepter une réélection) : agrément et éligibilité, éthique et **indépendance** (aussi au niveau des composants), compétences et ressources, **accès** à l'information et aux personnes de tout le groupe, possibilité d'**impliquer** suffisamment l'équipe du groupe dans le travail des auditeurs des composants.

        ⚠️ Si des **restrictions** imposées par la direction du groupe pourraient mener à une **impossibilité d'exprimer une opinion** : **refuser** une mission initiale ; pour une mission récurrente, **démissionner** si la loi le permet ; sinon auditer autant que possible et formuler l'impossibilité ([[nach:isa600:21]]).

        - **Connaître les auditeurs des composants** : activité et risques des composants, structure et flux d'information du groupe, **indépendance** et **compétence** des auditeurs des composants, environnement réglementaire.
        - **Lettre de mission** : souvent **combinée** (comptes de la société mère + comptes consolidés) ; nouvelle lettre en cas de changement important (structure, organes).
        - **Mission initiale** : [[nach:isa510]] ; contact avec l'ancien auditeur du groupe (avec accord) ; soldes d'ouverture consolidés.
        - **Chaque année** : revalider la poursuite ; mettre à jour la connaissance des contrôles au niveau du groupe, du **processus de consolidation** et des **instructions** de reporting.
        """),
    ],
    retenir=[
        "Consolidation : contrôle ; exemption si 2 des 3 seuils (20/40/250) non dépassés deux années de suite.",
        "Comptes consolidés → toujours contrôle ordinaire.",
        "L'équipe du groupe garde toute la responsabilité ; aucun renvoi aux auditeurs des composants dans le rapport.",
        "Restrictions menant à une impossibilité : refuser / démissionner ; sinon impossibilité d'exprimer une opinion.",
    ],
    pieges=[
        "Croire qu'il faut dépasser les seuils deux années de suite pour devoir consolider (c'est l'exemption qui exige deux années sous les seuils).",
        "Faire référence à l'auditeur d'un composant dans le rapport sur le groupe.",
        "Penser qu'un groupe peut choisir le contrôle restreint pour ses comptes consolidés.",
    ],
    chiffres=["20 Mio de bilan · 40 Mio de chiffre d'affaires · 250 EPT (groupe).", "ISA-CH 600 révisée : exercices dès le 15.12.2024."],
    quiz=[
        ("Un groupe dépasse les seuils en N-1 mais pas en N. Doit-il consolider en N ?", "Oui (selon la doctrine dominante) : il n'est exempté que s'il ne dépasse pas les seuils au cours de deux exercices consécutifs."),
        ("Le rapport sur les comptes consolidés peut-il citer l'auditeur d'une filiale importante ?", "Non : l'équipe du groupe assume seule la responsabilité de l'opinion."),
    ])

les('msa-IV.3', 'IV', "Audit de groupe (2) : planifier, choisir les composants, fixer les seuils, piloter les auditeurs des composants",
    ['IV.3', 'IV.4', 'IV.5'],
    """
    L'équipe du groupe comprend le groupe, ses **contrôles au niveau du groupe** et la **consolidation**, évalue les risques,
    décide **où et quels travaux** faire (*scoping*), fixe les **seuils** (groupe, composants, non-intervention) et envoie des
    **instructions** aux auditeurs des composants. Elle s'**implique** dans leur travail (selon l'importance et le risque), évalue leurs
    **rapports** et leur **indépendance**, et documente tout.
    """,
    [
        B("S'impliquer et répartir le travail", 'IV.3.1', """
        - Responsabilité **non délégable** de l'**associé responsable** du groupe.
        - L'équipe du groupe décide des travaux faits **par elle** ou **pour elle** par les auditeurs des composants : **audit** de l'information financière d'un composant, audit de **soldes ou d'opérations** précis, **procédures ciblées**, ou simples **procédures analytiques** au niveau du groupe pour les composants sans importance.
        - L'**implication** croît avec l'importance du composant, ses risques et ce qu'on sait de son auditeur : entretiens, revue de la stratégie et de l'évaluation des risques, **revue des dossiers**, participation à la réunion de clôture.
        """),
        B("Les seuils dans un audit de groupe (tableau refait)", 'IV.3.3.2', """
        | Seuil | Qui le fixe | Règle |
        |---|---|---|
        | **Seuil global du groupe** | Équipe du groupe | Comme pour une entité ([[msa:III.3.5]]) |
        | **Seuils spécifiques** du groupe | Équipe du groupe | Si certains postes ou informations le justifient |
        | **Seuils des composants** | Équipe du groupe | **Inférieurs** au seuil du groupe (risque d'**agrégation**), souvent **différents** selon la taille et le risque ; communiqués aux auditeurs des composants |
        | **Seuil de planification des composants** | En pratique l'auditeur du composant | Évalué par l'équipe du groupe |
        | **Seuil de non-intervention du groupe** | Équipe du groupe | Une **fraction** du seuil global ; toute anomalie au-dessus est **remontée** et listée |

        Si les seuils des composants sont **plus élevés** que ceux qu'aurait fixés l'auditeur local pour son propre audit, celui-ci le signale (limitation). Les seuils sont **revus** si le bénéfice réel s'écarte fortement des prévisions, et la modification est communiquée à temps.
        """),
        B("Instructions et communication", 'IV.3.5', """
        **Les instructions** de l'équipe du groupe contiennent typiquement : travaux à faire et utilisation prévue, **seuils**, **risques importants** et KAM du groupe, liste des **parties liées**, exigences d'**indépendance** et d'éthique, **calendrier**, forme du **rapport** à rendre (avec texte standard), événements postérieurs, demande de confirmer la collaboration.

        **Le rapport de l'auditeur du composant** à l'équipe du groupe contient : respect des exigences de **qualité**, d'**éthique** et d'**indépendance** (attestation écrite — inutilisable si des faits la contredisent, p. ex. l'auditeur fait aussi la clôture), identification de l'information auditée, **conclusion**, anomalies **non corrigées**, **non-conformités**, faiblesses du SCI, fraudes, autres points importants ; souvent un **mémorandum** et un **questionnaire**. Ce rapport s'adresse au **groupe**, pas aux organes du composant : **pas de recommandation** d'approbation.

        La communication est **réciproque** et continue (les KAM du groupe tiennent compte des constatations des composants).
        """),
        B("Directives du groupe et informations « apurées »", 'IV.4', """
        - **Directives de présentation des comptes du groupe** : l'annexe doit indiquer les **règles d'évaluation** (et de consolidation) ; si on s'en écarte, le dire et donner l'information équivalente (art. 963b al. 3 CO). L'équipe vérifie qu'elles sont **complètes**, conformes au référentiel (CO, Swiss GAAP RPC, IFRS) et **appliquées** par les composants.
        - **Informations financières apurées** (*reporting packages*) : ce ne sont pas les comptes statutaires, mais les chiffres **retraités** selon les directives du groupe ; c'est en général **leur** audit qui est demandé aux auditeurs des composants ; rapprochement avec les comptes statutaires.
        - **Documentation** de l'équipe du groupe : analyse des composants, *scoping*, auditeurs et seuils, nature et étendue de l'implication, communications écrites, évaluation des rapports reçus.
        """),
    ],
    retenir=[
        "Responsabilité non délégable de l'associé responsable du groupe.",
        "Scoping selon l'importance et le risque des composants.",
        "Seuils des composants < seuil du groupe ; seuil de non-intervention = fraction du seuil global.",
        "Instructions écrites ; rapport des auditeurs des composants avec attestation d'indépendance.",
        "Audit des informations apurées selon les directives du groupe.",
    ],
    pieges=[
        "Fixer des seuils de composants égaux au seuil du groupe.",
        "Se fier à une attestation d'indépendance contredite par les faits.",
        "Confondre comptes statutaires et informations apurées du composant.",
    ],
    quiz=[("Pourquoi les seuils des composants doivent-ils être inférieurs au seuil du groupe ?", "Pour couvrir le risque d'agrégation : des anomalies non détectées dans plusieurs composants peuvent ensemble dépasser le seuil du groupe.")],
    )

les('msa-IV.6', 'IV', "Audit de groupe (3) : contrôler la consolidation et terminer l'audit",
    ['IV.6', 'IV.7', 'IV.8'],
    """
    Au niveau du groupe, l'équipe vérifie le **périmètre**, la **reprise** des informations des composants, la **conversion des
    monnaies**, puis chaque étape de la **consolidation** : capital et goodwill, **éliminations** (créances/dettes, produits/charges,
    bénéfices internes, dividendes), **mise en équivalence**, impôts différés, tableaux des flux, des capitaux propres et des
    immobilisations, secteurs et annexe. Elle termine par des **procédures analytiques**, la **déclaration d'intégralité** du groupe,
    les **événements postérieurs** jusqu'à son rapport et la communication au CA.
    """,
    [
        B("Le processus de consolidation à contrôler (tableau refait)", 'IV.6', """
        | Étape | Contrôles clés |
        |---|---|
        | **Périmètre** | Liste des sociétés (participations, **droits de vote**, contrats, contrôle de fait) ; rapprochement avec le système ; exhaustivité (reporting, rapports des composants, communiqués) ; entrées et sorties |
        | **Reprise des données** | Informations auditées = informations saisies (interface, fichier, saisie manuelle) ; corrections documentées et conformes aux directives |
        | **Conversion** | Cours de **clôture**, **historiques**, **moyens** ; plausibilité des **différences de conversion** (fonds propres × variation de cours ; résultat × écart clôture/moyen) |
        | **Exactitude formelle** | **Piste d'audit** : comptes individuels → cumul → écritures de consolidation → comptes consolidés ; logiciel de consolidation testé |
        | **Consolidation du capital** | Élimination des participations et des fonds propres des filiales ; **goodwill** (calcul, amortissement ou compensation selon le référentiel, dépréciation) ; **minoritaires** ; première consolidation, changements de pourcentage, **déconsolidation** |
        | **Éliminations** | **Créances et dettes** internes (écarts expliqués), **produits et charges** internes, **bénéfices internes** dans les stocks et immobilisations, **dividendes** internes |
        | **Mise en équivalence** | Seules les **associées** (et coentreprises selon le référentiel) ; quote-part du résultat, dividendes reçus, permanence |
        | **Impôts différés** | Ajustés pour chaque correction de consolidation |
        | **Tableau des flux** | Méthode « dérivée » (variations du bilan consolidé) ou « originaire » (consolidation des tableaux) ; éliminer les flux internes et les opérations sans effet sur les liquidités |
        | **Tableau des capitaux propres** | Outil clé pour détecter les erreurs de consolidation et les imputations directes en réserves |
        | **Secteurs, annexe** | Délimitation selon les directives, chiffres de l'annexe consolidés et complets (gages, engagements conditionnels) |
        """),
        B("Les tests de procédures et le logiciel de consolidation", 'IV.6.1', """
        - Tester le **SCI** du processus de consolidation permet de réduire la substance, mais il faut toujours s'assurer de l'**exactitude et de l'exhaustivité** des données produites par le système du groupe.
        - **Logiciel de consolidation** (souvent intégré) : paramétrage, plan comptable du groupe, contrôles automatiques, droits d'accès, **gestion des changements** ; un logiciel sans erreur de bouclage ne prouve pas que le traitement programmé est **juste**.
        - **Pression des délais** : les comptes du groupe sont souvent bouclés avant la fin des audits locaux → corrections ultérieures et écritures de consolidation supplémentaires à contrôler.
        """),
        B("Terminer l'audit du groupe", 'IV.8', """
        - **Procédures analytiques** finales sur les comptes consolidés (cohérence avec la connaissance du groupe).
        - **Déclaration d'intégralité** de la direction et du CA de la **société mère** (provisions, goodwill, corrections centrales, budgets) ; complétée par celles des composants.
        - **Événements postérieurs** : entre la date des informations des composants / de l'approbation des comptes consolidés et la **date du rapport du groupe** ; les auditeurs des composants les déclarent (formulaire).
        - **Rapport** : mêmes règles que pour une entité ([[msa:III.8]]) ; KAM déterminés **pour le groupe**.
        - **Communication** : entretien final avec la direction du groupe ; **lettre à la direction** ; **rapport détaillé** au CA de la société mère (éventuellement combiné avec les comptes individuels).
        - Les **anomalies** des composants, même individuellement faibles, ne doivent pas être significatives **une fois agrégées**.
        """),
    ],
    retenir=[
        "Contrôles clés : périmètre, reprise des données, conversion, consolidation du capital, éliminations, mise en équivalence, impôts différés.",
        "Le tableau des capitaux propres consolidés révèle les erreurs de consolidation.",
        "Logiciel de consolidation : tester paramétrage et changements, pas seulement le bouclage.",
        "Fin : analytiques, déclaration d'intégralité du groupe, événements postérieurs jusqu'au rapport du groupe.",
    ],
    pieges=[
        "Oublier les impôts différés sur les écritures de consolidation.",
        "Mettre en équivalence une filiale contrôlée (elle doit être intégrée).",
        "Arrêter les événements postérieurs à la date des rapports des composants.",
    ],
    quiz=[("Comment vérifier rapidement la plausibilité des différences de conversion d'une filiale ?", "Fonds propres × variation du cours de clôture, plus résultat × écart entre cours de clôture et cours moyen, comparés à la différence comptabilisée.")],
    )

les('msa-V', 'V', "L'audit des comptes intermédiaires",
    ['V', 'V.I'],
    """
    Le CO fixe le **contenu** des comptes intermédiaires (art. **960f** : bilan, compte de résultat, annexe, éventuellement tableau
    des flux, selon les règles des comptes annuels, simplifications admises) mais pas **quand** il en faut : ce sont d'autres
    règles (**dividende intermédiaire** art. 675a, **surendettement** art. 725b, **LFus**, liquidation…). Un **audit** (NA-CH) donne une
    assurance **raisonnable** ; une **review** (NAS 910) une assurance **limitée**. Le seuil se calcule **sur la période** (environ la
    **moitié** pour un semestre), sans vérification du SCI ni recommandation d'approbation.
    """,
    [
        B("Quand faut-il des comptes intermédiaires ?", 'V.I', """
        | Situation | Base | Audit |
        |---|---|---|
        | **Dividende intermédiaire** | art. 675a CO | Organe de révision, sauf accord de **tous** les actionnaires sans danger pour les créanciers, ou opting-out ([[msa:III.7.4]]) |
        | **Soupçon de surendettement** | art. 725b CO | Organe de révision ou réviseur agréé ; NA-CH / [[nach:nas290]] ([[msa:III.4.14.4]]) |
        | **Fusion, scission, transformation** (bilan trop ancien ou changements importants) | art. 11, 35, 58 LFus | Réviseur agréé |
        | **Liquidation** (bilan d'entrée / final, liquidation prolongée) | art. 742 ss CO | Selon le cas ([[msa:I.2.12]]) |

        Les règles visent l'**entité juridique**, pas le groupe.
        """),
        B("Particularités de l'audit", 'V.I', """
        - **Audit** = **assurance raisonnable** (NA-CH) ; **review** = **assurance limitée** (NAS 910, future ISRE-CH 2400/2410).
        - **Seuil de signification** : référence tirée des **comptes intermédiaires** ; tenir compte des **effets saisonniers** ; avec le bénéfice comme référence, un seuil semestriel ≈ **la moitié** du seuil annuel.
        - **Dividende intermédiaire** : l'organe de révision fait un **contrôle ordinaire** des comptes intermédiaires (opinion de conformité à la loi et aux statuts selon la [[nach:nas700]]) ; la proposition de dividende est jugée dans le « Rapport sur d'autres obligations légales et réglementaires ».
        - **SCI** : pris en compte pour la planification, mais **pas** de vérification de son existence ni de confirmation ([[nach:nas890]]).
        - **Pas de recommandation** d'approbation.
        - **Autres informations** ([[nach:isa720]]) : si les comptes intermédiaires figurent dans un rapport intermédiaire ; société **non cotée** sans autres informations reçues → section supprimée.
        - **KAM** pour une société **cotée** si c'est un jeu complet d'états financiers à usage général ([[nach:isa701:5]]).
        - Audit sur **mandat** (pas comme organe) → rapport selon [[nach:isa700]] en tant qu'**auditeur indépendant** ; modèles d'EXPERTsuisse.
        """),
    ],
    retenir=[
        "Contenu : art. 960f CO ; cas d'application dans d'autres lois (675a, 725b, LFus, liquidation).",
        "Audit = assurance raisonnable ; review (NAS 910) = assurance limitée.",
        "Seuil calculé sur la période (≈ moitié pour un semestre), saisonnalité.",
        "Pas de confirmation du SCI, pas de recommandation d'approbation.",
    ],
    pieges=[
        "Reprendre le seuil annuel pour des comptes semestriels.",
        "Confirmer l'existence du SCI dans un rapport sur des comptes intermédiaires.",
        "Croire que le CO dit quand établir des comptes intermédiaires.",
    ],
    quiz=[("Audit de comptes semestriels pour un dividende intermédiaire : que contient le rapport de l'organe de révision ?", "Une opinion sur la conformité des comptes intermédiaires à la loi et aux statuts (NAS-CH 700) et, dans le rapport sur les autres obligations légales, la prise de position sur la proposition de dividende ; ni SCI ni recommandation.")],
    )
