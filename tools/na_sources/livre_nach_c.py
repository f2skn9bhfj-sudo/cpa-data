# Résumés NA-CH : risques et réponses (ISA-CH 300 à 450). Mots propres.
from livre_lib import norm

norm('isa320',
('Introduction', """
- La norme applique la notion de **caractère significatif** à la planification et à la réalisation de l'audit (§ 1) ; l'évaluation des anomalies relevées relève d'[[nach:isa450]].
- Est significatif ce qui, seul ou cumulé, pourrait raisonnablement influencer les **décisions économiques des utilisateurs** pris comme groupe (§ 2–4) : c'est une affaire de **jugement**, de montant et de nature.
- Le seuil sert à trois moments : planifier (nature, calendrier, étendue), évaluer les anomalies, former l'opinion (§ 5–6). Il n'existe pas de seuil « en dessous duquel tout est sans importance » : la nature d'une anomalie peut la rendre significative malgré un petit montant (§ 6).
"""),
('Objectif', "Appliquer le concept de caractère significatif de façon appropriée lors de la planification et de la réalisation de l'audit (§ 8)."),
('Définition', "**Seuil de planification** (*performance materiality*) : montant fixé **en dessous** du seuil global pour ramener à un niveau faible la probabilité que les anomalies non corrigées et non détectées dépassent ce seuil ; il peut aussi s'appliquer à un seuil spécifique (§ 9)."),
('Détermination', """
- Fixer, dans la stratégie générale, un **seuil global** pour les états financiers pris dans leur ensemble (§ 10).
- Fixer au besoin des **seuils spécifiques** plus bas pour des flux, soldes ou informations particuliers qui influenceraient les utilisateurs (ex. rémunérations des dirigeants, parties liées) (§ 10).
- Fixer un ou des **seuils de planification** pour évaluer les risques et dimensionner les procédures (§ 11).
"""),
('Modification', """
- Réviser les seuils si l'on apprend en cours d'audit une information qui aurait conduit à un autre montant au départ (ex. résultat réel très différent du budget) (§ 12).
- Si le seuil baisse : vérifier si le seuil de planification et les procédures prévues restent adaptés (§ 13).
"""),
('Documentation', "Documenter les montants (seuil global, seuils spécifiques, seuils de planification), les **facteurs** retenus pour les fixer et leurs **modifications** (§ 14)."),
('Modalités', """
- Un **élément de référence** × un pourcentage sert de point de départ : par exemple **5 % du résultat avant impôt** pour une entité à but lucratif, **1 % des produits ou des charges** pour une entité à but non lucratif (§ A8). Le choix dépend des utilisateurs, de la volatilité, de la structure de financement (§ A4–A7).
- Résultat volatil ou proche de zéro : prendre un résultat **normalisé** ou un autre élément (produits, total du bilan, capitaux propres) (§ A5) ; PME dont le propriétaire prélève le résultat en salaire : résultat **avant rémunération et impôt** (§ A9).
- Le seuil de planification n'est pas un calcul mécanique : il dépend de la connaissance de l'entité, des anomalies passées et des attentes d'anomalies (§ A13).
- Le montant fixé au départ n'oblige pas à juger « non significative » toute anomalie inférieure (§ 6 ; évaluation des anomalies → [[nach:isa450]]).
📌 Côté suisse, le MSA donne les fourchettes usuelles et l'arbre de décision : [[msa:III.3.5]].
"""),
)

norm('isa300',
('Introduction', "Planifier l'audit = établir une **stratégie générale** et un **programme de travail** ; la planification est **continue** et itérative tout au long de la mission (§ 1–2)."),
('Objectif', "Planifier l'audit pour qu'il soit réalisé de manière **efficace** (§ 4)."),
('Implication', "L'**associé responsable** et les membres clés participent à la planification, y compris à la discussion d'équipe (§ 5)."),
('Travaux préliminaires', "Au début de chaque mission (§ 6) : procédures d'**acceptation / maintien** ([[nach:isa220]]), respect de l'**éthique et de l'indépendance**, **compréhension des termes** de la mission ([[nach:isa210]])."),
('Planification de l', """
- **Stratégie générale** : étendue, calendrier et orientation de l'audit (§ 7), en tenant compte des caractéristiques de la mission, des objectifs de rapport, des facteurs importants (seuil, risques), des travaux préliminaires et de la **nature, du calendrier et de l'étendue des ressources** (§ 8).
- **Programme de travail** : nature, calendrier et étendue de la **direction, de la supervision et de la revue** de l'équipe, des **procédures d'évaluation des risques**, des **procédures complémentaires** au niveau des assertions et des **autres procédures** requises (§ 9).
- **Mettre à jour** stratégie et programme quand les circonstances changent (§ 10).
- L'**associé responsable** doit **revoir** la stratégie générale et le programme de travail (§ 11).
"""),
('Documentation', "Documenter la stratégie générale, le programme de travail et les **changements importants** apportés en cours d'audit, avec leurs raisons (§ 12)."),
('Questions additionnelles', "**Premier audit** (§ 13) : procédures d'acceptation, **contacter l'auditeur précédent** (dans le respect de l'éthique) et revoir ses dossiers si possible ; soldes d'ouverture → [[nach:isa510]]."),
('Modalités', """
- La planification n'est pas une phase séparée : elle commence après l'audit précédent et se poursuit jusqu'à la fin (§ A2).
- Petites entités : une stratégie courte (mémo) suffit ; la documentation peut tenir dans un document simple (§ A13–A14, § A23).
- Premier audit : prévoir plus de travail sur les soldes d'ouverture, les méthodes comptables et la connaissance de l'entité (§ A24).
📌 Dans le MSA : [[msa:III.3.12]] (stratégie générale) et [[msa:III.3.13]] (programme d'audit).
"""),
)

norm('isa315',
('Introduction', """
- Identifier et évaluer les **risques d'anomalies significatives** (RAS) aux niveaux des **états financiers** et des **assertions**, par la connaissance de l'entité, de son environnement, du référentiel et du **système de contrôle interne (SCI)** (§ 1).
- Le **risque inhérent** s'évalue sur un **spectre** selon la probabilité et l'ampleur, à l'aide des **facteurs de risque inhérent** : complexité, subjectivité, changement, incertitude, risque de biais de la direction ou de fraude (§ 4–5).
- Le **risque lié au contrôle** s'évalue séparément ; s'il n'est pas prévu de tester les contrôles, il est **maximal** (§ 5).
- Processus **itératif** ; les RAS identifiés servent de base aux réponses ([[nach:isa330]]) (§ 7–8). Application **proportionnée** (§ 9).
"""),
('Objectif', "Identifier et évaluer les RAS, provenant de fraudes ou d'erreurs, aux niveaux des états financiers et des assertions, pour fonder la conception des réponses (§ 11)."),
('Définitions', """
Définitions clés (§ 12) :
- **Assertions** (existence, exhaustivité, exactitude, séparation des exercices, classification, présentation…) ; **assertion pertinente** : celle où un RAS est raisonnablement possible.
- **Contrôles** ; **contrôles généraux informatiques (CGI)** ; **risques liés à l'informatique**.
- **Facteurs de risque inhérent** ; **risque important** (à l'extrémité haute du spectre ou désigné ainsi par une autre norme).
- **Flux d'opérations, soldes ou informations importants** (avec au moins une assertion pertinente).
- **SCI** à cinq composantes.
"""),
('Procédures d’évaluation des risques et activités', """
- Concevoir des procédures d'évaluation des risques **sans biais** (ni en faveur ni contre des éléments contradictoires) (§ 13).
- Elles comprennent au minimum : **demandes d'informations** (direction, audit interne, autres), **procédures analytiques**, **observation et inspection** (§ 14).
"""),
('Informations provenant', "Tenir compte des informations de l'**acceptation / maintien**, d'autres missions pour l'entité (§ 15) et de l'**expérience passée** si elle reste pertinente (§ 16)."),
('Entretiens', "**Discussion d'équipe** (associé + membres clés) sur l'application du référentiel et la **vulnérabilité** des états financiers aux anomalies, fraude comprise ; informer les absents (§ 17–18)."),
('Prise de connaissance de l’entité et de son environnement, du', "Connaître l'entité, son référentiel et chacune des **cinq composantes du SCI** (§ 19–27)."),
('Prise de connaissance de l’entité et de son environnement ainsi', """
- Comprendre (§ 19) : **structure, détention, gouvernance, modèle économique** (y compris l'informatique), **secteur et réglementation**, **mesures de la performance** ; le **référentiel** et les méthodes comptables ; l'effet des **facteurs de risque inhérent** sur les assertions.
- Évaluer si les **méthodes comptables** sont appropriées et cohérentes avec le référentiel (§ 20).
"""),
('Prise de connaissance des composantes', "Pour chaque composante : **comprendre** puis **évaluer** si elle est appropriée (§ 21–26)."),
('L’environnement de contrôle', """
- **Environnement de contrôle** : culture d'intégrité et d'éthique, surveillance par le gouvernement d'entreprise, structure, compétences, responsabilité ; évaluer s'il forme une **base appropriée** pour les autres composantes (§ 21).
- **Processus d'évaluation des risques** de l'entité : comment elle identifie et traite ses risques métier ; s'il manque des risques que l'auditeur a vus → comprendre pourquoi (§ 22–23).
- **Suivi du SCI** : activités de surveillance (dont **audit interne**) et sources d'information utilisées (§ 24).
"""),
('Système d’information', """
- **Système d'information et communication** : flux des opérations importantes (initiation, enregistrement, traitement, présentation), écritures de journal, environnement informatique, communication des rôles (§ 25).
- **Activités de contrôle** (§ 26) : identifier les contrôles qui répondent aux **risques importants**, les contrôles sur les **écritures de journal**, ceux que l'auditeur prévoit de **tester** (dont obligatoirement ceux qui couvrent les risques où les **contrôles de substance seuls ne suffisent pas**), et d'autres jugés utiles ; pour eux, identifier les **applications informatiques** et les **risques informatiques** ainsi que les **CGI** ; évaluer la **conception** et vérifier la **mise en œuvre** (pas l'efficacité).
"""),
('Déficiences', "Déterminer si une ou plusieurs **déficiences du contrôle** ont été identifiées (→ communication selon [[nach:isa265]]) (§ 27)."),
('Identification et évaluation des risques', "Identifier, évaluer, conclure, réviser (§ 28–37)."),
('Identification des risques', "Identifier les RAS et déterminer s'ils se situent au niveau des **états financiers** ou des **assertions** (§ 28) ; déterminer les **assertions pertinentes** et les **flux / soldes / informations importants** (§ 29)."),
('Évaluation des risques d’anomalies significatives au niveau des états', "Risques **diffus** (au niveau des états financiers) : évaluer s'ils touchent plusieurs assertions et leur effet sur l'évaluation au niveau des assertions (§ 30)."),
('Évaluation des risques d’anomalies significatives au niveau des assertions', "Au niveau des assertions, évaluer séparément risque inhérent et risque lié au contrôle (§ 31–34)."),
('Évaluation du risque inhérent', """
- Évaluer le **risque inhérent** (probabilité × ampleur, facteurs de risque inhérent) (§ 31).
- Déterminer les **risques importants** (§ 32).
- Repérer les risques pour lesquels les **contrôles de substance seuls ne suffisent pas** (traitement automatisé à fort volume) (§ 33).
"""),
('Évaluation du risque lié', "Si l'auditeur prévoit de **tester les contrôles**, il évalue le **risque lié au contrôle** ; sinon, l'évaluation du RAS = celle du risque inhérent (§ 34)."),
('Évaluation des éléments probants', "Les éléments recueillis fournissent-ils une **base appropriée** à l'identification et à l'évaluation des risques ? Sinon, procédures supplémentaires (§ 35)."),
('Flux d’opérations', "Flux, soldes ou informations **significatifs** mais non jugés « importants » : réévaluer si cette conclusion tient toujours (§ 36)."),
('Révision', "Nouvelles informations incohérentes → **réviser** l'évaluation des risques et les procédures prévues (§ 37)."),
('Documentation', "Documenter la discussion d'équipe, les éléments clés de la connaissance (entité, référentiel, SCI), l'évaluation de la **conception et de la mise en œuvre** des contrôles, les risques identifiés et évalués avec leur justification, les **risques importants** (§ 38)."),
('Modalités', """
- **Spectre du risque inhérent** : plus la probabilité et l'ampleur sont élevées, plus le risque est haut ; les **risques importants** sont tout en haut (§ A205–A221).
- **Informatique** : connaître les applications, bases de données, interfaces ; les risques liés à l'informatique sont traités par les **CGI** (accès, changements de programmes, exploitation) (§ A94 et annexes 5 et 6).
- **Annexes** utiles : 1 (modèle économique), 2 (facteurs de risque inhérent), 3 (composantes du SCI), 4 (audit interne), 5 (informatique), 6 (CGI).
📌 Dans le MSA : [[msa:III.3.6.3]] (connaissance de l'entité), [[msa:III.3.8]] (SCI), [[msa:III.3.6.4]] (évaluation des risques) et [[msa:III.3.11]] (informatique).
"""),
)

norm('isa330',
('Introduction', "Concevoir et mettre en œuvre les **réponses** aux risques d'anomalies significatives identifiés et évalués selon [[nach:isa315]] (§ 1)."),
('Objectifs', "Recueillir des éléments probants suffisants et appropriés sur les risques évalués, au moyen de **réponses appropriées** (§ 3)."),
('Définitions', "**Contrôle de substance** : procédure pour détecter des anomalies significatives au niveau des assertions — **tests de détail** et **procédures analytiques de substance**. **Test de procédures** (test des contrôles) : procédure pour évaluer l'**efficacité du fonctionnement** des contrôles (§ 4)."),
('Approche générale', "Réponses **générales** aux risques au niveau des **états financiers** : équipe plus expérimentée, plus de supervision, **imprévisibilité**, changements de nature, de calendrier ou d'étendue des procédures (§ 5)."),
('Procédures d’audit destinées', """
- Concevoir des **procédures complémentaires** dont la **nature, le calendrier et l'étendue** répondent aux risques évalués au niveau des assertions (§ 6).
- Tenir compte des **raisons** de l'évaluation (risque inhérent, risque lié au contrôle) : **plus le risque est élevé, plus les éléments probants doivent être convaincants** (§ 7).
"""),
('Tests de procédures', """
- **Tester les contrôles** quand l'évaluation suppose qu'ils fonctionnent, ou quand les contrôles de substance seuls ne suffisent pas (§ 8).
- Plus on s'appuie sur un contrôle, plus les éléments probants doivent être **convaincants** (§ 9).
"""),
('Nature et étendue', "Combiner **demandes d'informations** et autres procédures (observation, inspection, ré-exécution) ; tester aussi les **contrôles indirects** dont dépend le contrôle testé (ex. CGI) (§ 10)."),
('Calendrier des tests', "Tester les contrôles **à un moment donné** ou **sur toute la période** de confiance prévue (§ 11)."),
('Utilisation des éléments probants recueillis durant', "Tests à une **date intermédiaire** : recueillir des éléments sur les **changements** jusqu'à la clôture et décider des tests complémentaires pour la période restante (§ 12)."),
('Utilisation des éléments probants recueillis au cours', """
- Réutiliser des tests des **audits précédents** : seulement après avoir vérifié que les contrôles **n'ont pas changé** (§ 13–14).
- Contrôle **modifié** → le tester **cette année** ; contrôle **inchangé** → le retester **au moins une fois tous les trois audits**, et en tester une partie chaque année (§ 14).
"""),
('Contrôles sur les risques', "Contrôles sur un **risque important** sur lesquels on veut s'appuyer : les tester **pendant la période en cours** (§ 15)."),
('Évaluation de l’efficacité', "Évaluer si les **déviations** (et les anomalies détectées par des contrôles de substance) remettent en cause le fonctionnement des contrôles ; enquêter sur leur cause et leurs conséquences (§ 16–17). L'**absence** d'anomalies dans les contrôles de substance ne prouve **pas** que les contrôles fonctionnent (§ 16)."),
('Contrôles de substance', """
- **Quel que soit** le risque évalué : contrôles de substance pour chaque **flux, solde et information significatif** (§ 18).
- Envisager des **confirmations externes** ([[nach:isa505]]) (§ 19).
"""),
('Contrôles de substance portant', "Toujours : **rapprocher** les états financiers de la comptabilité et examiner les **écritures et ajustements importants** passés lors de la clôture (§ 20)."),
('Contrôles de substance répondant', "Risque **important** : procédures de substance **spécifiquement adaptées** ; si l'on ne fait que des contrôles de substance, inclure des **tests de détail** (§ 21)."),
('Calendrier des contrôles', "Tests à une **date intermédiaire** : couvrir la période restante (substance + contrôles) (§ 22) ; anomalies inattendues → revoir l'évaluation et les procédures (§ 23)."),
('Caractère adéquat', "Évaluer si la **présentation d'ensemble** des états financiers (structure, contenu, informations fournies) est conforme au référentiel (§ 24)."),
('Évaluation', """
- Avant de conclure, évaluer si l'évaluation des risques **reste appropriée** (§ 25).
- Conclure sur le **caractère suffisant et approprié** des éléments probants, en tenant compte de tous les éléments, qu'ils confirment ou contredisent les assertions (§ 26).
- À défaut → **réserve** ou **impossibilité d'exprimer une opinion** (§ 27).
"""),
('Documentation', "Documenter l'approche générale, la nature, le calendrier et l'étendue des procédures et leur **lien avec les risques**, les résultats ; pour les contrôles réutilisés, les conclusions des audits précédents ; le rapprochement des états financiers avec la comptabilité (§ 28–30)."),
('Modalités', """
- Approche **combinée** ou **substance pure** selon les risques et le coût ; dans les petites entités, souvent peu de contrôles testables → contrôles de substance (§ A4–A8, § A18).
- Rotation des tests de contrôles et prise en compte des changements (§ A36–A40).
- Confirmations externes utiles pour les soldes bancaires, créances, termes de contrats (§ A50–A53).
📌 Dans le MSA : [[msa:III.3.6.5]] (réponses aux risques), [[msa:III.4.2]] (tests de procédures) et [[msa:III.4.3]] (contrôles de substance).
"""),
)

norm('isa402',
('Introduction', """
- Audit d'une **entité utilisatrice** qui confie des activités à une **société de services** (salaires, informatique en nuage, gestion de fortune, comptabilité…) (§ 1–2).
- Les prestations sont pertinentes pour l'audit quand elles font partie du **système d'information** de l'entité (§ 3) ; l'étendue des travaux dépend de leur nature et de leur importance (§ 4).
- Ne vise pas les simples opérations de **banques** pour des comptes ouverts chez elles (§ 5). 🇨🇭 Pour l'audit des comptes **de groupe** (équipe du groupe, auditeur de composant), recourir à un **Shared Service Center** intragroupe n'est **pas** une externalisation au sens de cette norme → [[nach:isa600]] (§ 5-1) ; pour l'audit des comptes **statutaires** d'une société du groupe, la norme s'applique en revanche (§ A0-2).
"""),
('Objectifs', "Comprendre la nature et l'importance des prestations et leur effet sur le contrôle interne pour **identifier et évaluer les risques** ; concevoir des **réponses** à ces risques (§ 7)."),
('Définitions', "**Rapport de type 1** : description du système + **conception** des contrôles à une date. **Rapport de type 2** : idem + **efficacité du fonctionnement** sur une période. **Contrôles complémentaires** de l'entité utilisatrice ; **sous-traitant** de la société de services (méthode *carve-out* ou *inclusive*) (§ 8). 🇨🇭 Définition du Shared Service Center (§ 8-1)."),
('Prise de connaissance', """
- Comprendre (§ 9) : nature et importance des prestations, nature des opérations traitées, **interaction** avec les activités de l'entité, termes du **contrat**.
- Évaluer la conception et la mise en œuvre des **contrôles de l'entité** sur les prestations (§ 10) ; décider si la connaissance est suffisante (§ 11).
- Sinon (§ 12) : obtenir un **rapport de type 1 ou 2**, contacter la société de services, **s'y rendre** ou faire appel à un autre auditeur.
"""),
('Utilisation d’un rapport de type 1', """
- Juger la **compétence et l'indépendance** de l'auditeur de la société de services et ses normes (§ 13).
- Le rapport est-il **à une date ou pour une période** adaptée ? Suffisant et approprié ? Les **contrôles complémentaires** de l'entité ont-ils été identifiés et sont-ils en place (§ 14) ?
"""),
('Réponses aux risques', "Déterminer si les éléments probants sur les assertions sont disponibles **chez l'entité** ; sinon, procédures chez la société de services ou par un autre auditeur (§ 15)."),
('Tests de procédures', "Si l'on s'appuie sur des contrôles de la société de services : **rapport de type 2**, tests chez la société de services ou par un autre auditeur (§ 16)."),
('Utilisation d’un rapport de type 2', "Vérifier (§ 17) : la **période couverte** (et les procédures pour les intervalles non couverts), les **contrôles complémentaires** testés à l'entité, la **pertinence** des tests réalisés et leurs **résultats** (déviations)."),
('Rapports de type 1 et de type 2 excluant', "Rapport *carve-out* excluant un **sous-traitant** pertinent : appliquer la norme aux prestations de ce sous-traitant (§ 18)."),
('Fraudes', "Demander à la direction si la société de services lui a signalé des **fraudes**, non-conformités ou **anomalies non corrigées** et en évaluer l'effet (§ 19)."),
('Rapport de l', """
- Pas d'éléments probants suffisants sur les prestations → **opinion modifiée** ([[nach:isa705]]) (§ 20).
- **Ne pas mentionner** le travail de l'auditeur de la société de services dans une opinion non modifiée (§ 21) ; si on le mentionne pour expliquer une opinion modifiée, préciser que cela ne réduit pas la responsabilité (§ 22).
"""),
('Modalités', """
- Sources d'information : manuels, contrats, rapports de type 1 / 2, auditeur interne, échanges antérieurs (§ A1–A2).
- Petites entités : elles externalisent souvent la tenue des comptes, voire l'établissement des états financiers ; cela ne **décharge pas** la direction (ni le gouvernement d'entreprise) de sa **responsabilité** sur les comptes (§ A5).
- Un rapport de type 2 sur une **période qui ne recouvre pas** l'exercice exige des procédures complémentaires (§ A31–A38).
📌 Dans le MSA : [[msa:III.3.10]] et [[msa:III.4.10.4]].
"""),
)

norm('isa450',
('Introduction', "Évaluer l'effet des **anomalies relevées** sur l'audit et l'effet des anomalies **non corrigées** sur les états financiers (§ 1)."),
('Objectif', "Évaluer l'incidence des anomalies identifiées sur l'audit et celle des anomalies non corrigées sur les états financiers (§ 3)."),
('Définitions', "**Anomalie** : écart de montant, de classement, de présentation ou d'information par rapport au référentiel (erreur ou fraude) ; **anomalies non corrigées** : celles que l'auditeur a cumulées et que l'entité n'a pas corrigées (§ 4)."),
('Récapitulatif', "**Cumuler** toutes les anomalies relevées sauf celles **manifestement insignifiantes** (§ 5)."),
('Prise en compte', """
- Revoir la stratégie et le programme si la **nature** des anomalies ou leur cumul **approchant le seuil** suggère d'autres anomalies (§ 6).
- Si la direction a examiné un solde à la demande de l'auditeur et corrigé : faire des procédures pour vérifier qu'il ne reste pas d'anomalies (§ 7).
"""),
('Communication et correction', "Communiquer **en temps opportun** les anomalies cumulées à la direction et lui demander de **toutes les corriger** (§ 8) ; en cas de refus, en comprendre les **raisons** et en tenir compte (§ 9)."),
('Evaluation de l', """
- **Réapprécier le seuil** de signification au vu des résultats réels avant d'évaluer ([[nach:isa320]]) (§ 10).
- Déterminer si les anomalies non corrigées sont **significatives**, seules ou cumulées, en tenant compte de leur **montant**, de leur **nature** et des circonstances, ainsi que de l'effet des anomalies non corrigées des **exercices antérieurs** (§ 11).
"""),
('Communication avec les personnes', "Communiquer au gouvernement d'entreprise les anomalies non corrigées et leur effet (en isolant les significatives) et lui demander de les corriger ; idem pour celles des exercices antérieurs (§ 12–13)."),
('Déclarations écrites', "Déclaration écrite de la direction (et du gouvernement d'entreprise) qu'elle estime l'effet des anomalies non corrigées **non significatif** ; un **résumé** est joint ou inclus (§ 14)."),
('Documentation', "Documenter le **seuil d'insignifiance**, toutes les anomalies cumulées et leur correction, la **conclusion** sur les anomalies non corrigées (§ 15)."),
('Modalités', """
- Distinguer anomalies **avérées**, **de jugement** (estimations) et **extrapolées** (sondages) (§ A6).
- Une anomalie sous le seuil peut être **significative par sa nature** : effet sur une tendance, un covenant, une rémunération, un passage du bénéfice à la perte, une partie liée, une **fraude** (§ A21–A23).
- Une anomalie **significative à elle seule** ne se compense guère par d'autres (produits et charges surévalués du même montant : les comptes restent faux) ; compensation possible dans un même solde ou flux, en pensant aux anomalies non détectées ; un **reclassement** peut rester non significatif même au-delà du seuil s'il ne touche ni le résultat ni les ratios clés (§ A19–A20).
📌 Tableau des étapes dans le MSA : [[msa:III.5.2]].
"""),
)
