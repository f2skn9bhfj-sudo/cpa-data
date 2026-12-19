# QCM expert NA-CH — partie B (planification, risques, éléments probants, groupe, SCI).
from qcm_lib import mc, vf

# ── ISA-CH 300 ──
mc('isa300', '7', 'medium', "Quelle est la différence entre la stratégie générale d'audit et le programme de travail ?",
   ["La stratégie fixe l'étendue, le calendrier et l'orientation de l'audit ; le programme détaille la nature, le calendrier et l'étendue des procédures",
    "La stratégie est rédigée par le client, le programme par l'auditeur", "Il n'y a pas de différence, ce sont deux noms du même document", "Le programme est établi avant la stratégie"], 0,
   "Par. 7–8 (stratégie) et par. 9 (programme de travail, qui en découle).")
mc('isa300', '6', 'medium', "Parmi les activités préliminaires de la mission, l'auditeur doit notamment",
   ["évaluer le respect des règles d'éthique, dont l'indépendance, et s'assurer que les termes de la mission sont compris", "fixer le seuil des composants", "envoyer les confirmations bancaires", "rédiger le rapport détaillé"], 0,
   "Par. 6 : procédures d'ISA-CH 220 (acceptation, éthique, indépendance) et d'ISA-CH 210 (termes de la mission).")
vf('isa300', '10', 'easy', "La planification est un processus continu : la stratégie et le programme sont mis à jour pendant tout l'audit si nécessaire.", True,
   "Par. 10 : l'auditeur actualise et modifie la stratégie et le programme en cours d'audit.")
mc('isa300', '13', 'hard', "Lors d'une mission initiale, quelle activité supplémentaire la planification doit-elle prévoir ?",
   ["Les échanges avec l'auditeur précédent, dans le respect des règles de secret", "Une double revue qualité obligatoire", "Un audit complet des trois exercices précédents", "La confirmation de tous les soldes d'ouverture par des tiers"], 0,
   "Par. 13 : prise de contact avec l'auditeur précédent, points discutés avec la direction lors de la nomination, procédures sur les soldes d'ouverture (ISA-CH 510)…")

# ── ISA-CH 315 ──
mc('isa315', '21', 'medium', "Lesquelles sont les cinq composantes du système de contrôle interne selon ISA-CH 315 (révisée 2019) ?",
   ["Environnement de contrôle, processus d'évaluation des risques de l'entité, processus de suivi du SCI, système d'information et communication, mesures de contrôle",
    "Planification, exécution, revue, rapport, archivage", "Gouvernance, éthique, ressources, information, suivi", "Contrôles préventifs, détectifs, correctifs, manuels et automatisés"], 0,
   "Par. 21–26 : les cinq composantes (la NA-CH parle de « mesures de contrôle ») ; la troisième proposition ressemble à des composantes d'ISQM-CH 1, pas du SCI de l'entité.")
mc('isa315', '31', 'hard', "Lequel n'est PAS un facteur de risque inhérent cité par ISA-CH 315 ?",
   ["La taille du cabinet d'audit", "La complexité", "La subjectivité", "La susceptibilité à un parti pris de la direction ou à la fraude"], 0,
   "Facteurs de risque inhérent : complexité, subjectivité, changement, incertitude, susceptibilité au parti pris de la direction ou à la fraude.")
mc('isa315', '32', 'medium', "Un risque important (significant risk) est un risque d'anomalies significatives",
   ["dont le risque inhérent se situe près de la limite supérieure du spectre du risque inhérent", "qui concerne un compte supérieur au seuil de signification", "que la direction juge prioritaire", "pour lequel aucun contrôle n'existe"], 0,
   "Par. 32 et définition : position sur le spectre du risque inhérent (ou risque désigné comme tel par d'autres normes, p. ex. ISA-CH 240).", es=True)
mc('isa315', '34', 'hard', "L'auditeur ne prévoit pas de tester l'efficacité des contrôles. Comment évalue-t-il le risque lié au contrôle ?",
   ["Au maximum : le risque d'anomalies significatives correspond alors au risque inhérent", "Au minimum, puisque les contrôles ne sont pas testés", "Il n'a pas à évaluer le risque d'anomalies significatives", "Il le fixe à 50 % par défaut"], 0,
   "Par. 34 : sans intention de tester les contrôles, le risque lié au contrôle est évalué de telle sorte que le RAS égale le risque inhérent.")
vf('isa315', '17', 'easy', "L'associé responsable et les membres clés doivent discuter de l'application du référentiel et de la vulnérabilité des états financiers aux anomalies significatives.", True,
   "Par. 17 : discussion de l'équipe de mission.")

# ── ISA-CH 320 ──
mc('isa320', 'A8', 'medium', "Pour une entreprise industrielle à but lucratif, quel pourcentage ISA-CH 320 cite-t-il en exemple pour le seuil global ?",
   ["5 % du résultat courant avant impôt", "1 % du résultat net", "10 % du total du bilan", "0,5 % du capital-actions"], 0,
   "A8 : 5 % du résultat avant impôt (entité orientée profit) ; 1 % des produits ou charges (entité à but non lucratif). Ce sont des exemples, le jugement prime.", es=True)
mc('isa320', 'A8', 'medium', "Résultat avant impôt d'une PME industrielle : CHF 4'000'000. En appliquant l'exemple d'ISA-CH 320, le seuil de signification global serait d'environ",
   ["CHF 200'000", "CHF 40'000", "CHF 400'000", "CHF 20'000"], 0,
   "5 % × 4'000'000 = 200'000 (exemple de la norme ; d'autres bases ou pourcentages peuvent être justifiés).")
mc('isa320', '11', 'hard', "Pourquoi fixe-t-on un seuil de planification (performance materiality) inférieur au seuil global ?",
   ["Pour réduire à un niveau faible la probabilité que le cumul des anomalies non corrigées et non détectées dépasse le seuil global",
    "Pour pouvoir ignorer les anomalies inférieures au seuil global", "Parce que la loi l'impose en contrôle ordinaire", "Pour fixer le montant des honoraires"], 0,
   "Par. 11 et définition : c'est la réponse au risque d'agrégation.")
mc('isa320', 'A9', 'hard', "Dans une PME dont le propriétaire-dirigeant prélève l'essentiel du résultat sous forme de salaire, le résultat avant impôt est constamment marginal. Quelle base ISA-CH 320 suggère-t-elle ?",
   ["Le résultat avant rémunération du propriétaire et avant impôt", "Le résultat net de l'exercice", "Le capital-actions", "Aucune : on renonce au seuil"], 0,
   "A9 : une base plus pertinente peut être le résultat avant rémunération et avant impôt.")
vf('isa320', '12', 'medium', "Si l'auditeur apprend en cours d'audit une information qui l'aurait conduit à fixer un autre seuil, il doit réviser le seuil de signification.", True,
   "Par. 12–13 : révision du seuil ; s'il baisse, revoir aussi le seuil de planification et les procédures complémentaires.")
mc('isa320', '14', 'easy', "Que doit contenir la documentation d'audit concernant le caractère significatif ?",
   ["Les montants des seuils (global, spécifiques, de planification), les facteurs pris en compte et leurs révisions", "Seulement le seuil global", "Rien, le seuil n'est pas documenté", "La liste des anomalies manifestement insignifiantes"], 0,
   "Par. 14.")

# ── ISA-CH 330 ──
mc('isa330', '14', 'medium', "L'auditeur s'appuie sur des contrôles déjà testés lors d'audits précédents, sans changement depuis. À quelle fréquence doit-il les tester à nouveau ?",
   ["Au moins une fois tous les trois audits, en testant certains contrôles à chaque audit", "Chaque année, sans exception", "Une seule fois, au premier audit", "Tous les cinq ans"], 0,
   "Par. 14 : rotation possible, mais au moins une fois tous les trois audits et jamais tous les contrôles sur une seule période.")
mc('isa330', '15', 'hard', "L'auditeur veut s'appuyer sur des contrôles relatifs à un risque important. Il",
   ["doit tester ces contrôles au cours de la période en cours", "peut reprendre les tests de l'an dernier", "peut appliquer la rotation sur trois ans", "n'a pas à les tester s'ils sont automatisés"], 0,
   "Par. 15 : pas de rotation pour les contrôles couvrant un risque important.", es=True)
mc('isa330', '18', 'medium', "Indépendamment du risque évalué, l'auditeur doit réaliser des contrôles de substance",
   ["pour chaque flux d'opérations, solde de compte et information significatif", "uniquement sur les risques importants", "uniquement si les contrôles sont inefficaces", "uniquement sur les comptes de résultat"], 0,
   "Par. 18 : contrôles de substance obligatoires pour tout élément significatif (le risque n'est jamais nul).")
mc('isa330', '21', 'hard', "Pour un risque important, si l'auditeur n'utilise que des contrôles de substance, ceux-ci doivent",
   ["comprendre des tests de détail", "se limiter à des procédures analytiques", "être réalisés après la date du rapport", "être confiés à un expert"], 0,
   "Par. 21 : des procédures spécifiquement adaptées ; sans tests de procédures, au moins des tests de détail.")
mc('isa330', '20', 'medium', "Quelles procédures sur le processus de clôture ISA-CH 330 rend-il obligatoires ?",
   ["Rapprocher les états financiers des livres comptables et examiner les écritures de journal et ajustements significatifs", "Recompter la caisse le jour de l'AG", "Confirmer tous les soldes fournisseurs", "Tester la paie mensuelle"], 0,
   "Par. 20.")

# ── ISA-CH 402 ──
mc('isa402', '5-1', 'medium', "En Suisse, le recours d'une filiale au Shared Service Center intragroupe est-il une externalisation au sens d'ISA-CH 402 ?",
   ["Non : l'utilisation d'un SSC intragroupe n'est pas considérée comme une externalisation (on applique ISA-CH 600)", "Oui, toujours", "Oui, si le SSC est à l'étranger", "Seulement si le SSC a un rapport de type 2"], 0,
   "Ajout suisse 5-1 et 8-1 (définition du SSC).", es=True)
mc('isa402', '16', 'hard', "Pour s'appuyer sur l'efficacité des contrôles d'une société de services, l'auditeur de l'entité utilisatrice a besoin",
   ["d'un rapport de type 2 (conception et efficacité de fonctionnement sur une période)", "d'un rapport de type 1 (description à une date)", "d'une simple déclaration de la société de services", "d'aucun élément : la société de services est responsable"], 0,
   "Un rapport de type 1 ne couvre pas l'efficacité de fonctionnement ; pour réduire les contrôles de substance il faut un type 2 (par. 16–17).")
mc('isa402', '21', 'medium', "Dans un rapport contenant une opinion NON modifiée, l'auditeur de l'entité utilisatrice peut-il mentionner les travaux de l'auditeur de la société de services ?",
   ["Non, sauf si la loi l'exige", "Oui, toujours", "Oui, pour partager la responsabilité", "Oui, dans un paragraphe d'observation"], 0,
   "Par. 21–22 : pas de mention dans une opinion non modifiée ; si mention (opinion modifiée), préciser qu'elle ne réduit pas sa responsabilité.")
vf('isa402', 'A9-1', 'hard', "En Suisse, l'auditeur de l'entité utilisatrice communique en règle générale avec l'auditeur de la société de services par l'intermédiaire de l'entité, en raison du secret de révision.", True,
   "Ajout suisse A9-1 (art. 730b al. 2 CO).")

# ── ISA-CH 450 ──
mc('isa450', '5', 'easy', "Quelles anomalies l'auditeur doit-il récapituler ?",
   ["Toutes, sauf celles qui sont manifestement insignifiantes", "Seulement celles supérieures au seuil global", "Seulement celles que la direction refuse de corriger", "Seulement les fraudes"], 0,
   "Par. 5.")
mc('isa450', '14', 'medium', "Concernant les anomalies non corrigées, l'auditeur doit obtenir",
   ["une déclaration écrite de la direction estimant leurs effets non significatifs, avec le récapitulatif joint", "l'accord de l'AG", "une confirmation de l'auditeur précédent", "un avis juridique"], 0,
   "Par. 14.")
mc('isa450', '11', 'hard', "Comment l'auditeur évalue-t-il si les anomalies non corrigées sont significatives ?",
   ["Individuellement et en cumul, en tenant compte de leur montant, de leur nature et des circonstances", "Uniquement en cumul, par rapport au seuil de planification", "Uniquement individuellement", "En fonction de l'avis de la direction"], 0,
   "Par. 11 (après avoir réévalué le seuil, par. 10). Une anomalie qualitative peut être significative même sous le seuil.")
vf('isa450', '8', 'easy', "L'auditeur doit demander à la direction de corriger les anomalies relevées.", True, "Par. 8.")

# ── ISA-CH 500 ──
mc('isa500', '7', 'medium', "Lequel de ces éléments probants est en principe le plus fiable ?",
   ["Une confirmation reçue directement par l'auditeur d'un tiers indépendant", "Une explication orale du directeur financier", "Une copie scannée d'une facture fournie par le client", "Un tableau Excel préparé par la comptabilité"], 0,
   "A31 ss : source externe indépendante, obtenue directement, sous forme documentaire et originale → plus fiable.")
mc('isa500', '6', 'easy', "Les éléments probants doivent être",
   ["suffisants (quantité) et appropriés (qualité : pertinence et fiabilité)", "exhaustifs et certifiés", "obtenus uniquement auprès de tiers", "approuvés par la direction"], 0,
   "Par. 6.", es=True)
mc('isa500', '9', 'hard', "Lorsque l'auditeur utilise un rapport produit par le système de l'entité (p. ex. liste des créances par antériorité), il doit",
   ["obtenir des éléments probants sur l'exactitude et l'exhaustivité de cette information", "l'accepter tel quel s'il est imprimé du logiciel", "le faire signer par le CA", "le refaire entièrement lui-même"], 0,
   "Par. 9 : information produite par l'entité (IPE).")
mc('isa500', '8', 'medium', "Avant d'utiliser les travaux d'un expert de la direction (p. ex. un actuaire), l'auditeur doit notamment",
   ["évaluer sa compétence, ses capacités et son objectivité", "le désigner lui-même", "lui faire signer la lettre de mission d'audit", "refaire tous ses calculs"], 0,
   "Par. 8 (ISA-CH 620 traite de l'expert désigné par l'auditeur).")
vf('isa500', 'A6', 'medium', "La demande d'informations (entretiens) fournit à elle seule généralement des éléments probants suffisants sur l'absence d'anomalie au niveau des assertions.", False,
   "Les entretiens seuls sont rarement suffisants ; ils doivent être corroborés par d'autres procédures.")

# ── ISA-CH 501 ──
mc('isa501', '4', 'medium', "Les stocks sont significatifs. Que doit faire l'auditeur, sauf si ce n'est pas faisable en pratique ?",
   ["Assister à la prise d'inventaire physique (évaluer les instructions, observer, inspecter, faire des comptages tests)", "Obtenir une déclaration écrite sur les quantités", "Confirmer les stocks auprès des fournisseurs", "Se limiter à une analyse de la marge"], 0,
   "Par. 4.")
mc('isa501', '10', 'medium', "Quand l'auditeur a identifié un risque d'anomalies lié à des litiges, il doit en principe",
   ["chercher à communiquer directement avec le conseiller juridique externe de l'entité", "se contenter de la liste des litiges établie par la direction", "provisionner lui-même le litige", "consulter le tribunal compétent"], 0,
   "Par. 10 : lettre à l'avocat, préparée par la direction et envoyée par l'auditeur.")
mc('isa501', '12', 'hard', "La direction refuse que l'auditeur communique avec ses avocats et il n'obtient pas d'éléments probants par d'autres moyens. Conséquence ?",
   ["Modifier l'opinion selon ISA-CH 705", "Ajouter un paragraphe d'observation", "Aucune, si le litige est mentionné dans l'annexe", "Démissionner immédiatement"], 0,
   "Par. 12.")
vf('isa501', '5', 'medium', "Si l'inventaire physique a lieu à une autre date que la clôture, l'auditeur doit aussi obtenir des éléments probants sur les mouvements entre cette date et la clôture.", True,
   "Par. 5.")

# ── ISA-CH 505 ──
mc('isa505', '7', 'easy', "Lors d'une procédure de confirmation externe, l'auditeur doit",
   ["garder le contrôle des demandes (sélection, préparation, envoi et réception)", "laisser l'entité envoyer et recevoir les réponses", "confier l'envoi à la direction pour gagner du temps", "accepter les réponses transmises par l'entité"], 0,
   "Par. 7.")
mc('isa505', '15', 'hard', "Des confirmations NÉGATIVES ne peuvent constituer le seul contrôle de substance que si, notamment,",
   ["le risque est évalué faible, la population comprend de nombreux petits soldes homogènes et un taux d'exception très faible est attendu", "la direction le demande", "les soldes sont élevés et peu nombreux", "l'entité a un audit interne"], 0,
   "Par. 15 : toutes les conditions doivent être réunies (y compris aucune raison de penser que les destinataires ignoreront la demande).", es=True)
mc('isa505', '8', 'medium', "La direction refuse que l'auditeur envoie une demande de confirmation. Il doit d'abord",
   ["s'enquérir des motifs, évaluer leur bien-fondé et mettre en œuvre des procédures alternatives", "émettre une opinion défavorable", "envoyer la demande quand même", "abandonner la procédure sans autre"], 0,
   "Par. 8–9 : si le refus n'est pas raisonnable, communication au gouvernement d'entreprise et incidences sur le rapport.")
vf('isa505', '12', 'easy', "En cas de non-réponse à une demande de confirmation positive, l'auditeur met en œuvre des procédures alternatives.", True,
   "Par. 12 (sauf si une réponse est indispensable, par. 13).")

# ── ISA-CH 510 ──
mc('isa510', '4-1', 'hard', "Selon l'ajout suisse d'ISA-CH 510, une mission est aussi « initiale » lorsque",
   ["les comptes de l'exercice précédent étaient soumis à un contrôle restreint", "l'associé responsable a changé", "l'entité change de logiciel comptable", "le CA a été renouvelé"], 0,
   "4-1 : comptes précédents au contrôle restreint (ou contrôlés par un autre auditeur au contrôle restreint).", es=True)
mc('isa510', 'A8-1', 'hard', "En contrôle ordinaire, l'auditeur peut-il émettre une réserve sur le seul compte de résultat (soldes d'ouverture non vérifiables) tout en gardant une opinion non modifiée sur le bilan ?",
   ["Non : l'opinion porte sur les comptes annuels dans leur ensemble", "Oui, c'est la solution prévue par ISA-CH 510", "Oui, avec l'accord de l'AG", "Oui, si le bilan d'ouverture est audité l'année suivante"], 0,
   "Ajout suisse A8-1 : la possibilité de A8(b) n'est pas applicable au contrôle ordinaire.")
mc('isa510', '6', 'medium', "Pour les soldes d'ouverture, l'auditeur doit obtenir des éléments probants montrant",
   ["qu'ils ne contiennent pas d'anomalies affectant significativement la période en cours et que les méthodes ont été appliquées de façon permanente", "qu'ils ont été approuvés par l'AG", "qu'ils sont identiques à la déclaration fiscale", "que l'auditeur précédent n'a pas émis de réserve"], 0,
   "Par. 6.")
vf('isa510', 'A5-1', 'medium', "Lors d'un changement d'auditeur, l'auditeur précédent peut échanger avec le nouveau auditeur sans autre, le secret de révision ne s'appliquant pas entre réviseurs.", False,
   "Ajout suisse A5-1 : le secret de révision (art. 730b al. 2 CO) s'applique ; il faut l'accord de l'entité.")

# ── ISA-CH 520 ──
mc('isa520', '6', 'easy', "Les procédures analytiques sont obligatoires",
   ["lors de l'évaluation des risques et vers la fin de l'audit (conclusion générale)", "uniquement comme contrôles de substance", "uniquement pour les entités cotées", "jamais : elles sont toujours facultatives"], 0,
   "ISA-CH 315 (évaluation des risques) et ISA-CH 520 par. 6 (fin d'audit). Comme contrôles de substance, elles sont un choix.")
mc('isa520', '5', 'medium', "Pour une procédure analytique de substance, l'auditeur doit notamment",
   ["développer une attente suffisamment précise et déterminer l'écart acceptable sans investigation", "utiliser exclusivement des données externes", "comparer avec le budget du CA", "limiter l'analyse aux comptes de bilan"], 0,
   "Par. 5.")
mc('isa520', '7', 'medium', "Une procédure analytique révèle un écart important non attendu. L'auditeur",
   ["interroge la direction et corrobore ses réponses par d'autres éléments probants", "accepte l'explication de la direction", "corrige lui-même les comptes", "ignore l'écart s'il est inférieur au seuil global"], 0,
   "Par. 7.")

# ── ISA-CH 530 ──
mc('isa530', '13', 'hard', "Quand une anomalie relevée dans un échantillon peut-elle être traitée comme « anomalie isolée » (non extrapolée) ?",
   ["Dans des circonstances extrêmement rares, avec un degré élevé de certitude qu'elle n'est pas représentative de la population", "Chaque fois qu'elle est inférieure au seuil de planification", "Si la direction l'a corrigée", "Si elle concerne un client étranger"], 0,
   "Par. 13.")
mc('isa530', '14', 'medium', "Dans un test de détail par sondage, que fait l'auditeur des anomalies relevées ?",
   ["Il les extrapole à la population", "Il les corrige et n'en tient plus compte", "Il les compare au seuil global sans extrapolation", "Il agrandit automatiquement l'échantillon de 50 %"], 0,
   "Par. 14.")
mc('isa530', '5', 'medium', "Le risque d'échantillonnage est le risque",
   ["que la conclusion tirée de l'échantillon diffère de celle obtenue en testant toute la population", "de mal choisir les procédures d'audit", "que l'entité perde des pièces justificatives", "que l'échantillon soit trop grand"], 0,
   "Définitions (par. 5) : risque d'échantillonnage vs risque non lié à l'échantillonnage (procédure inadaptée, erreur d'interprétation…).", es=True)

# ── ISA-CH 540 ──
mc('isa540', '16', 'medium', "Quels facteurs de risque inhérent ISA-CH 540 met-il en avant pour les estimations comptables ?",
   ["L'incertitude d'estimation, la complexité et la subjectivité", "Le montant, la fréquence et l'ancienneté", "La taille de l'entité et son secteur", "Le nombre de collaborateurs comptables"], 0,
   "Par. 16 (évaluation séparée du risque inhérent et du risque lié au contrôle).")
mc('isa540', '18', 'hard', "Laquelle n'est PAS une approche prévue par ISA-CH 540 pour répondre aux risques sur une estimation ?",
   ["Accepter l'estimation dès qu'elle est approuvée par le CA", "Recueillir des éléments sur les événements survenus jusqu'à la date du rapport", "Tester comment la direction a fait son estimation", "Développer sa propre estimation ponctuelle ou un intervalle"], 0,
   "Par. 18 : les trois approches (seules ou combinées).")
mc('isa540', '32', 'medium', "Des indices de parti pris de la direction dans les estimations",
   ["ne sont pas en eux-mêmes des anomalies, mais doivent être évalués (incidence sur l'audit)", "sont toujours des fraudes", "doivent être corrigés par l'auditeur", "n'intéressent pas l'auditeur"], 0,
   "Par. 32.")

# ── ISA-CH 550 ──
mc('isa550', '18', 'medium', "Les opérations importantes avec des parties liées en dehors du cours normal des affaires sont traitées comme",
   ["des risques importants", "des opérations sans risque", "des points manifestement insignifiants", "des événements postérieurs"], 0,
   "Par. 18.", es=True)
mc('isa550', '4-1', 'medium', "Quelle disposition du CO l'ajout suisse d'ISA-CH 550 cite-t-il pour la présentation des relations avec les parties liées ?",
   ["Art. 959a al. 4 CO", "Art. 725b CO", "Art. 728c CO", "Art. 663b bis CO"], 0,
   "Ajout suisse 4-1 : créances et dettes envers les détenteurs de participations, les organes et les entreprises liées présentées séparément ; des lois spéciales peuvent ajouter des exigences.")
mc('isa550', '22', 'hard', "L'auditeur découvre une partie liée que la direction ne lui avait pas signalée. Il doit notamment",
   ["communiquer l'information à l'équipe, identifier les opérations avec cette partie et réévaluer le risque d'autres omissions", "émettre immédiatement une opinion défavorable", "l'ignorer si l'opération est conclue aux conditions du marché", "démissionner"], 0,
   "Par. 22.")
vf('isa550', '24', 'hard', "Si la direction affirme dans l'annexe qu'une opération avec une partie liée a été conclue aux conditions de concurrence normale, l'auditeur doit obtenir des éléments probants sur cette affirmation.", True,
   "Par. 24.")

# ── ISA-CH 600 ──
mc('isa600', '35', 'hard', "Selon ISA-CH 600 (révisée), l'auditeur du groupe détermine notamment",
   ["un seuil de planification au niveau du composant, inférieur au seuil de planification du groupe", "un seuil global identique pour chaque composant", "le seuil de chaque filiale selon le CO", "aucun seuil : chaque auditeur de composant fixe le sien"], 0,
   "Par. 35 : seuil de planification du composant et seuil au-delà duquel les anomalies doivent lui être communiquées.")
mc('isa600', '53', 'medium', "Le rapport sur les comptes consolidés peut-il faire référence aux auditeurs des composants ?",
   ["Non, sauf si la loi l'exige ; dans ce cas, préciser que cela ne réduit pas la responsabilité de l'auditeur du groupe", "Oui, pour partager la responsabilité", "Oui, toujours pour les filiales étrangères", "Oui, dans la section « Fondement de l'opinion »"], 0,
   "Par. 53.", es=True)
mc('isa600', '11', 'medium', "Dans l'approche d'ISA-CH 600 (révisée), qui est responsable de la direction, de la supervision et de la revue de l'audit du groupe ?",
   ["L'associé responsable de l'audit du groupe", "Chaque auditeur de composant pour son périmètre", "Le CA de la société mère", "L'audit interne du groupe"], 0,
   "L'associé du groupe garde la responsabilité globale et détermine son implication dans les travaux des auditeurs de composants.")

# ── ISA-CH 610 ──
mc('isa610', '30', 'hard', "Pour quelle procédure l'auditeur externe ne doit-il PAS recourir à l'assistance directe des auditeurs internes ?",
   ["Une procédure impliquant des jugements importants", "Le recomptage d'un échantillon de factures", "La préparation de confirmations sous sa supervision", "Le pointage de pièces justificatives simples"], 0,
   "Par. 30 : interdits notamment les jugements importants, les situations à risque élevé avec large part de jugement, les travaux auxquels l'auditeur interne a participé.")
mc('isa610', '15', 'medium', "Pour utiliser les travaux de la fonction d'audit interne, l'auditeur externe évalue",
   ["son objectivité, sa compétence et son approche systématique et rigoureuse", "uniquement le nombre d'auditeurs internes", "le salaire des auditeurs internes", "l'avis du CA sur l'audit interne"], 0,
   "Par. 15.")
vf('isa610', '11', 'easy', "L'utilisation des travaux de l'audit interne réduit la responsabilité de l'auditeur externe.", False,
   "L'auditeur externe garde l'entière responsabilité de son opinion.")

# ── ISA-CH 620 ──
mc('isa620', '9', 'medium', "Avant d'utiliser les travaux d'un expert qu'il a désigné, l'auditeur évalue",
   ["la compétence, les capacités et l'objectivité de l'expert", "le prix de l'expertise", "si la direction approuve l'expert", "la nationalité de l'expert"], 0,
   "Par. 9.")
mc('isa620', '14', 'medium', "Dans un rapport avec opinion NON modifiée, l'auditeur peut-il mentionner les travaux de son expert ?",
   ["Non, sauf obligation légale (et alors préciser que sa responsabilité n'est pas réduite)", "Oui, toujours", "Oui, pour les évaluations immobilières", "Oui, dans un paragraphe d'observation"], 0,
   "Par. 14–15.", es=True)
mc('isa620', '11', 'easy', "Quels points l'accord avec l'expert de l'auditeur doit-il régler ?",
   ["Nature, étendue et objectifs des travaux, rôles respectifs, communication et confidentialité", "Uniquement les honoraires", "Le droit de signer le rapport", "Le seuil de signification"], 0,
   "Par. 11 (accord écrit lorsque c'est approprié).")

# ── NAS-CH 890 ──
mc('nas890', '33', 'medium', "Selon NAS-CH 890, à quelle fréquence l'auditeur vérifie-t-il l'existence des contrôles au niveau de l'entité (y compris les contrôles IT généraux) ?",
   ["Chaque année", "Tous les trois ans", "Uniquement lors de la première année du mandat", "Seulement en cas de changement de direction"], 0,
   "Par. 33 ; pour les contrôles au niveau des processus, un roulement est possible (par. 34–35).", es=True)
mc('nas890', '46', 'hard', "En confirmant l'existence du SCI à l'assemblée générale, l'organe de révision",
   ["ne confirme pas son efficacité ; l'existence peut être confirmée malgré certaines faiblesses", "certifie que le SCI est efficace", "garantit l'absence de fraude", "atteste que le SCI est idéal"], 0,
   "Par. 46.")
mc('nas890', '48', 'hard', "L'auditeur constate des erreurs de mise en place et des contrôles clés pas toujours appliqués. En règle générale,",
   ["cela ne conduit pas à une opinion négative à l'AG : ces constats vont dans le rapport détaillé au CA", "l'opinion sur le SCI devient négative", "il doit émettre une réserve sur les comptes", "il doit aviser le juge"], 0,
   "Par. 48.")
mc('nas890', '47', 'medium', "Dans quel cas l'organe de révision peut-il émettre une opinion négative sur l'existence du SCI ?",
   ["Absence de documentation écrite du SCI dans des domaines essentiels", "Une seule faiblesse mineure dans la paie", "Un SCI non certifié ISO", "Un audit interne en sous-effectif"], 0,
   "Par. 47 (et modèle NAS-CH 700 A61-2) ; une restriction est envisagée si des secteurs importants n'ont pas de SCI (par. 49).")
mc('nas890', '44', 'medium', "Quels sont les trois types d'opinion possibles sur l'existence du SCI ?",
   ["Existence confirmée, existence confirmée avec restriction, existence non confirmée (opinion négative)", "Efficace, partiellement efficace, inefficace", "Conforme, non conforme, non applicable", "Réserve, observation, autre point"], 0,
   "Par. 44 et 49.")
vf('nas890', '35', 'medium', "Tous les contrôles clés au niveau des processus doivent être vérifiés chaque année dans tous les domaines.", False,
   "Par. 35 : un roulement est possible selon le jugement de l'auditeur ; seuls les contrôles au niveau de l'entité sont vérifiés chaque année (par. 33).")
