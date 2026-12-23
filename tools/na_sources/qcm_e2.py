# QCM expert — lot E2 : ISA-CH 240, 250, 260, 265, NAS-CH 290, ISA-CH 300, 315, 320 (rédaction propre, faits vérifiés dans le texte).
from qcm_lib import mc, vf

# ═════════ ISA-CH 240 — fraude ═════════
mc('isa240', '33', 'hard', "Même s'il juge faible le risque que la direction passe outre aux contrôles, l'auditeur doit notamment",
   ["tester les écritures du grand livre et les autres ajustements, en sélectionnant en particulier ceux passés en fin de période",
    "tester l'efficacité des contrôles généraux informatiques sur l'ensemble de l'exercice",
    "obtenir une confirmation écrite du CA attestant l'absence de toute fraude",
    "étendre ses sondages à tous les soldes de comptes inférieurs au seuil de signification"], 0,
   "Ce risque existe dans toute entité : ISA-CH 240 impose toujours trois réponses — test des écritures et ajustements (dont ceux de fin de période), recherche de biais dans les estimations avec revue rétrospective, examen de la logique économique des opérations inhabituelles importantes. Le test des contrôles informatiques ne fait pas partie de ce socle.", es=True)
mc('isa240', 'A47', 'medium', "L'auditeur procède à une revue rétrospective des hypothèses retenues pour les estimations significatives de l'exercice précédent. Quel en est le but ?",
   ["Déceler des indices d'un biais introduit par la direction", "Remettre en cause le jugement que l'auditeur avait porté l'an dernier",
    "Corriger les états financiers de l'exercice précédent", "Calculer l'écart à reporter dans la liste des anomalies non corrigées"], 0,
   "La revue rétrospective (par. 33 b ii) cherche des signes que la direction oriente ses estimations ; elle ne sert pas à critiquer après coup le jugement de l'année précédente, qui reposait sur les informations alors disponibles.")
vf('isa240', '14', 'medium', "Dans un audit selon les NA-CH, l'auditeur doit vérifier systématiquement l'authenticité de tous les documents qui lui sont remis.", False,
   "Sauf raison d'en douter, il peut tenir enregistrements et documents pour authentiques ; ce n'est que si des indices laissent penser qu'un document est faux ou modifié à son insu qu'il doit pousser ses investigations (confirmation auprès de tiers, recours à un expert).")
mc('isa240', '30', 'medium', "Pour répondre aux risques de fraude au niveau des états financiers pris dans leur ensemble, l'auditeur doit notamment intégrer dans le choix de ses procédures",
   ["un élément d'imprévisibilité", "un échantillonnage exclusivement statistique", "une revue par un second associé indépendant", "une confirmation externe de tous les soldes"], 0,
   "Approche générale (par. 30) : affectation et supervision adaptées du personnel, examen critique des méthodes comptables subjectives ou complexes, et imprévisibilité (soldes peu risqués testés, calendrier ou sites modifiés), car le personnel connaît les procédures habituelles de l'auditeur.", es=True)
mc('isa240', '37', 'hard', "L'auditeur découvre une anomalie non significative qui pourrait résulter d'une fraude impliquant un membre de la direction générale. Que doit-il faire ?",
   ["Revoir son évaluation des risques de fraude et ses procédures, et reconsidérer la fiabilité des éléments probants déjà obtenus en tenant compte d'une possible collusion",
    "Rien, puisque l'anomalie est inférieure au seuil de signification",
    "La reporter dans la liste des anomalies non corrigées sans autre démarche",
    "Démissionner immédiatement de son mandat"], 0,
   "Significative ou non, une anomalie pouvant provenir d'une fraude de la direction oblige à réviser l'évaluation des risques et les procédures prévues ; une fraude est rarement isolée et une collusion peut rendre douteux des éléments probants déjà recueillis.")
mc('isa240', '39', 'hard', "En raison d'une fraude suspectée, l'auditeur envisage de se démettre de la mission. Laquelle de ces démarches est exigée s'il démissionne ?",
   ["S'entretenir des raisons de sa décision avec la direction au niveau approprié et avec le gouvernement d'entreprise",
    "Publier les motifs de sa démission dans la Feuille officielle suisse du commerce",
    "Remettre sans attendre l'intégralité de son dossier de travail à son successeur",
    "Informer directement les actionnaires et les créanciers de la fraude"], 0,
   "Par. 39 : déterminer les obligations légales et professionnelles, juger si la démission est opportune et permise, en discuter les raisons avec la direction et le gouvernement d'entreprise, puis examiner s'il faut informer ceux qui l'ont nommé. En Suisse, le secret de révision empêche en principe d'informer des tiers (par. 44-1).")
mc('isa240', '40', 'medium', "Laquelle de ces confirmations fait partie des déclarations écrites que l'auditeur doit obtenir de la direction en matière de fraude ?",
   ["Elle reconnaît sa responsabilité pour la conception, la mise en place et le suivi du contrôle interne destiné à prévenir et détecter les fraudes",
    "Aucune fraude n'a pu se produire pendant l'exercice",
    "L'auditeur a détecté toutes les fraudes significatives",
    "Les contrôles de l'entité ont fonctionné efficacement toute l'année"], 0,
   "Le par. 40 vise la responsabilité de la direction pour le contrôle interne anti-fraude, la communication de son évaluation du risque de fraude, des fraudes avérées ou suspectées qu'elle connaît et des allégations reçues. La direction ne peut pas garantir l'absence de fraude.")
vf('isa240', '42', 'medium', "Si l'auditeur soupçonne que la direction est impliquée dans une fraude, il doit en faire part au gouvernement d'entreprise et discuter avec lui des procédures nécessaires pour achever l'audit.", True,
   "Par. 42 : sauf interdiction légale, communication sans délai au gouvernement d'entreprise (en Suisse, le CA) des fraudes impliquant la direction, des employés clés du contrôle interne ou d'autres personnes avec effet significatif, et discussion des travaux encore à mener (nature, calendrier, étendue).")
mc('isa240', 'A31', 'hard', "Dans quel cas l'auditeur peut-il écarter la présomption de risque de fraude dans la comptabilisation des produits ?",
   ["Une société dont les seuls produits sont les loyers d'un unique immeuble", "Une société cotée qui publie des objectifs de croissance ambitieux",
    "Une société dont les ventes sont nombreuses mais de faible montant", "Une société dont le chiffre d'affaires est stable depuis cinq ans"], 0,
   "ISA-CH 240 cite l'exemple d'un seul type de produit simple (revenus locatifs d'un seul bien). Des objectifs ambitieux sont au contraire un facteur de pression ; si la présomption est écartée, les raisons doivent être documentées (par. 48).")

# ═════════ ISA-CH 250 — textes législatifs et réglementaires ═════════
mc('isa250', '15', 'medium', "Pour les textes sans incidence directe sur les états financiers (p. ex. autorisations d'exploiter), l'auditeur doit au minimum",
   ["s'informer auprès de la direction (et, le cas échéant, du gouvernement d'entreprise) du respect de ces textes et examiner la correspondance avec les autorités de licence ou de surveillance",
    "recueillir des éléments probants suffisants et appropriés sur le respect de chacun de ces textes",
    "obtenir un avis juridique écrit sur la conformité de l'entité",
    "vérifier chaque année l'ensemble des permis et licences de l'entité"], 0,
   "Pour cette seconde catégorie, la responsabilité se limite à des procédures ciblées (demandes d'informations, correspondance avec les autorités). L'exigence d'éléments probants suffisants et appropriés vise les textes à incidence directe, comme les lois fiscales ou la prévoyance (par. 14).", es=True)
vf('isa250', '18', 'medium', "Si aucun non-respect des textes n'a été relevé ni n'est soupçonné, l'auditeur n'a pas à faire d'autres travaux sur la conformité que ceux des par. 13 à 17 d'ISA-CH 250.", True,
   "Les par. 13 à 17 forment le socle (connaissance du cadre légal, éléments probants sur les textes à incidence directe, procédures ciblées, vigilance, déclarations écrites) ; des travaux supplémentaires ne sont exigés qu'en présence d'indices.")
mc('isa250', '12', 'medium', "Lequel de ces faits n'est PAS un « non-respect des textes » au sens d'ISA-CH 250 ?",
   ["Un administrateur commet une infraction routière pendant ses vacances privées", "L'entité ne déclare pas une partie de ses salaires aux assurances sociales",
    "Un cadre verse un pot-de-vin pour obtenir un marché au nom de l'entité", "L'entité exploite une installation sans l'autorisation exigée"], 0,
   "La définition vise les actes ou omissions, intentionnels ou non, de l'entité ou de personnes agissant pour elle ; les fautes personnelles sans lien avec l'activité de l'entité en sont exclues.")
mc('isa250', '27', 'hard', "La direction empêche l'auditeur de recueillir les éléments probants nécessaires pour savoir si une violation de la loi pouvant avoir un effet significatif s'est produite. Quelle opinion doit-il envisager ?",
   ["Une opinion avec réserve ou une impossibilité d'exprimer une opinion, pour limitation de l'étendue des travaux",
    "Une opinion défavorable dans tous les cas",
    "Une opinion non modifiée assortie d'un paragraphe d'observation",
    "Une opinion non modifiée, la conformité relevant de la seule direction"], 0,
   "Limitation imposée par la direction ou le gouvernement d'entreprise → réserve ou impossibilité d'exprimer une opinion (ISA-CH 705). L'opinion avec réserve ou défavorable sur le fond (par. 26) vise le cas où la violation, avérée ou soupçonnée, a une incidence significative et n'est pas correctement prise en compte dans les comptes.")
mc('isa250', '25-2', 'medium', "En contrôle ordinaire, l'organe de révision informe aussi l'assemblée générale d'une violation de la loi ou des statuts lorsque",
   ["la violation est grave, ou que le CA ne prend pas de mesures adéquates après un avertissement écrit",
    "la violation dépasse le seuil de signification global",
    "un actionnaire détenant 10 % du capital le demande",
    "le CA l'y autorise expressément par écrit"], 0,
   "Art. 728c al. 2 CO : l'avis au CA est la règle (al. 1) ; l'AG est informée si la violation est grave ou si le CA reste inactif malgré l'avertissement écrit de l'organe de révision.", es=True)
mc('isa250', '25', 'hard', "L'auditeur soupçonne que des membres de la direction sont eux-mêmes impliqués dans un non-respect des textes. Que prévoit ISA-CH 250 ?",
   ["Informer l'organe directement supérieur au sein de l'entité (p. ex. comité d'audit) et, s'il n'y en a pas ou si cela reste sans effet, envisager un avis juridique",
    "Dénoncer immédiatement les faits au Ministère public",
    "En discuter uniquement avec les dirigeants concernés",
    "Attendre l'audit suivant pour réunir davantage d'éléments"], 0,
   "Par. 25 : on remonte à l'autorité supérieure de l'entité ; à défaut, ou si la communication paraît inutile, l'auditeur envisage de consulter un juriste. En Suisse, le secret de révision (art. 730b al. 2 CO) limite toute communication à des tiers.")

# ═════════ ISA-CH 260 — communication avec le gouvernement d'entreprise ═════════
mc('isa260', '18', 'hard', "Pour une entité cotée, l'auditeur doit notamment communiquer au gouvernement d'entreprise",
   ["le total des honoraires facturés par le cabinet et son réseau pour l'audit et les autres services, ventilés par nature",
    "le budget d'heures prévu pour chaque membre de l'équipe",
    "le montant des honoraires d'audit uniquement, sans les autres services",
    "la liste de ses autres mandats d'audit dans le même secteur"], 0,
   "Par. 18 : déclaration de conformité aux règles d'indépendance, relations pouvant raisonnablement sembler y porter atteinte — dont le total des honoraires d'audit et hors audit, ventilés pour en juger l'impact — et mesures de sauvegarde prises.", es=True)
vf('isa260', '5', 'medium', "Si la direction a déjà informé le conseil d'administration d'un point que l'auditeur est tenu de lui communiquer, l'auditeur est dispensé de le faire.", False,
   "La communication par la direction n'exonère pas l'auditeur de sa propre obligation ; elle peut seulement influer sur la forme ou le moment de sa communication. Inversement, la communication de l'auditeur ne décharge pas la direction.")
mc('isa260', '24', 'medium', "L'auditeur a communiqué oralement au CA un point exigé par ISA-CH 260. Que doit contenir sa documentation ?",
   ["Le point communiqué, la date et les personnes à qui il l'a été", "Rien : seule une communication écrite doit être documentée",
    "Un procès-verbal signé par tous les administrateurs", "Une confirmation écrite de la direction qu'elle en a pris connaissance"], 0,
   "Par. 24 : communication orale → consigner le point, la date et les destinataires ; communication écrite → en conserver une copie dans le dossier d'audit.")
mc('isa260', '20', 'medium', "Les éléments importants relevés lors de l'audit doivent être communiqués par écrit au gouvernement d'entreprise",
   ["lorsque, selon le jugement de l'auditeur, une communication orale ne serait pas appropriée", "dans tous les cas, en reprenant tous les points relevés",
    "uniquement dans les entités d'intérêt public", "seulement si le conseil d'administration le demande"], 0,
   "Par. 20 : l'écrit est exigé quand l'oral ne convient pas, et il n'a pas à reprendre tout ce qui a été relevé. En Suisse, le contrôle ordinaire impose de toute façon un rapport détaillé écrit au CA (art. 728b CO).", es=True)
mc('isa260', '13', 'medium', "Petite SA : l'actionnaire unique est aussi le seul administrateur et dirige l'entreprise. L'auditeur lui a déjà présenté, en tant que dirigeant, les points discutés avec la direction. Que prévoit ISA-CH 260 ?",
   ["Il n'a pas à les répéter à cette personne en sa qualité d'organe de gouvernance, s'il s'assure que tous les responsables de la gouvernance sont ainsi informés",
    "Il doit les répéter par écrit en s'adressant à elle comme administrateur",
    "Il doit les communiquer à l'assemblée générale",
    "Il doit désigner un tiers indépendant pour recevoir la communication"], 0,
   "Quand toutes les personnes de la gouvernance participent à la direction, les points du par. 16(c) n'ont pas à être communiqués deux fois ; l'auditeur vérifie seulement que tous ceux qu'il aurait informés au titre de la gouvernance le sont bien.")
mc('isa260', 'A21', 'easy', "Lequel de ces faits constitue une « difficulté importante rencontrée lors de l'audit » à communiquer au gouvernement d'entreprise ?",
   ["Un délai déraisonnablement court imposé pour achever l'audit", "Une anomalie insignifiante corrigée par la direction",
    "Le recours prévu à un expert de l'auditeur pour les engagements de prévoyance", "La rotation planifiée de l'associé responsable"], 0,
   "Exemples d'A21 : retards ou réticences de la direction, délai trop court, efforts imprévus pour obtenir des éléments probants, informations indisponibles, restrictions imposées, refus d'évaluer la continuité. Ces difficultés peuvent aller jusqu'à une limitation menant à une opinion modifiée.")

# ═════════ ISA-CH 265 — faiblesses du contrôle interne ═════════
vf('isa265', 'A5', 'medium', "Une faiblesse significative du contrôle interne ne peut exister que si l'auditeur a effectivement relevé une anomalie dans les comptes.", False,
   "Le caractère significatif dépend aussi de la probabilité qu'une anomalie survienne et de son ampleur potentielle ; une faiblesse significative peut donc exister sans qu'aucune anomalie n'ait été trouvée.")
mc('isa265', 'A16', 'medium', "Le CA connaît une faiblesse significative du contrôle interne mais a décidé de ne pas la corriger pour des raisons de coût. Que doit faire l'auditeur ?",
   ["La communiquer quand même par écrit au gouvernement d'entreprise", "Ne rien communiquer, puisque le CA est déjà au courant",
    "La mentionner seulement oralement à la direction", "Modifier son opinion d'audit pour ce motif"], 0,
   "Le par. 9 s'applique quelles que soient les raisons (coût ou autres) qui ont conduit la direction et le CA à ne pas y remédier ; peser coûts et avantages relève de leur responsabilité, pas de celle de l'auditeur.")
mc('isa265', 'A17', 'hard', "Une faiblesse significative communiquée l'an dernier n'a toujours pas été corrigée. Pour l'exercice en cours, l'auditeur",
   ["la communique à nouveau, éventuellement par simple renvoi à la communication précédente", "n'a pas à y revenir puisqu'elle a déjà été communiquée",
    "la communique seulement si son incidence chiffrée a augmenté", "la signale directement à l'autorité de surveillance"], 0,
   "La communication est répétée tant que la faiblesse persiste (en reprenant le détail ou par renvoi). L'absence de mesure corrective sans explication rationnelle peut constituer en soi une faiblesse significative.", es=True)
mc('isa265', 'A20', 'hard', "Une faiblesse significative relevée par l'auditeur révèle des indices de fraude de la direction. Que prévoit ISA-CH 265 pour sa communication à la direction ?",
   ["Il peut être inapproprié de la communiquer directement à la direction ; elle reste communiquée au gouvernement d'entreprise",
    "Elle doit être remise en premier à la direction, avant le CA",
    "Elle ne peut être communiquée qu'oralement",
    "Elle ne doit être communiquée à personne pour ne pas alerter les auteurs"], 0,
   "Le par. 10(a) prévoit cette exception : quand la faiblesse fait douter de l'intégrité ou de la compétence de la direction, une communication directe peut ne pas convenir ; ISA-CH 240 et 250 règlent alors la communication avec le gouvernement d'entreprise.")
mc('isa265', 'A23', 'medium', "Les faiblesses du contrôle interne qui ne sont pas significatives mais méritent l'attention de la direction doivent lui être communiquées",
   ["oralement ou par écrit ; la discussion des constatations avec la direction peut suffire", "obligatoirement par écrit, dans une lettre de recommandations",
    "uniquement par écrit au conseil d'administration", "seulement si elles ont déjà causé une anomalie"], 0,
   "Pour les « autres » faiblesses (par. 10 b), l'écrit n'est pas exigé ; l'auditeur n'a pas non plus à les répéter chaque année si la direction a choisi de ne pas les corriger (A24). L'écrit n'est obligatoire que pour les faiblesses significatives.", es=True)

# ═════════ NAS-CH 290 — perte de capital et surendettement ═════════
mc('nas290', '30', 'medium', "Une réévaluation d'immeubles ou de participations pour remédier à une perte de capital ou à un surendettement (art. 725c CO) n'est admise que si",
   ["l'organe de révision (ou, en son absence, un réviseur agréé) confirme par écrit que les conditions de la loi sont réunies",
    "l'assemblée générale l'approuve à la majorité qualifiée",
    "un expert immobilier indépendant confirme la valeur vénale",
    "le tribunal l'autorise dans le cadre d'un sursis concordataire"], 0,
   "Le montant réévalué (au plus la valeur réelle) figure séparément comme réserve de réévaluation dans la réserve légale issue du bénéfice (par. 29). L'attestation écrite de l'organe de révision ou d'un réviseur agréé est la condition posée par la loi.", es=True)
vf('nas290', 'A21', 'medium', "Une postposition de créance supprime le surendettement et vaut mesure d'assainissement selon l'art. 725a CO.", False,
   "La postposition ne supprime pas le surendettement et n'apporte aucune liquidité : elle dispense seulement le CA d'aviser le tribunal (art. 725b al. 4 ch. 1 CO).")
mc('nas290', 'A20', 'medium', "Une société mère remet une lettre de soutien (déclaration de patronage) à sa filiale surendettée. Le CA de la filiale peut-il renoncer à aviser le tribunal ?",
   ["Non : garanties et déclarations de soutien ne remplacent pas une postposition", "Oui, si la lettre est signée par le CA de la société mère",
    "Oui, pendant 90 jours au maximum", "Oui, si l'organe de révision juge la société mère solvable"], 0,
   "Seules une postposition conforme ou des perspectives sérieuses d'assainissement à court terme (90 jours au plus) permettent de ne pas aviser le tribunal ; garanties et lettres de soutien ne libèrent pas le CA de cette obligation.")
mc('nas290', 'A24', 'hard', "D'autres pertes sont prévisibles. Le montant d'une postposition doit couvrir l'excédent de dettes et une marge de sécurité pour les pertes attendues",
   ["dans les 12 mois suivant sa signature, mais au moins jusqu'au prochain audit", "dans les 90 jours suivant les comptes intermédiaires audités",
    "jusqu'à la prochaine assemblée générale ordinaire seulement", "dans les 6 mois suivant la date du bilan"], 0,
   "La marge couvre les pertes encore prévues sur 12 mois après la signature et au moins jusqu'à la date du prochain audit ; son montant s'apprécie au cas par cas. Les 90 jours concernent le report de l'avis au tribunal.", es=True)
mc('nas290', 'A28', 'hard', "Le CA et l'organe de révision divergent sur l'existence d'un surendettement, mais l'écart reste dans une marge raisonnable d'appréciation des évaluations. L'organe de révision",
   ["ne peut pas se substituer au CA pour aviser le tribunal", "doit aviser lui-même le tribunal sans délai",
    "doit démissionner pour dégager sa responsabilité", "doit convoquer une assemblée générale extraordinaire"], 0,
   "Tant que la divergence reste dans une marge raisonnable, l'organe de révision ne remplace pas le CA. S'il conclut à un surendettement manifeste, au-delà de cette marge, il l'exprime clairement dans son rapport et, faute de réaction du CA, avise le tribunal (A29).")

# ═════════ ISA-CH 300 — planification ═════════
mc('isa300', '11', 'easy', "La stratégie générale d'audit et le programme de travail doivent être passés en revue par",
   ["l'associé responsable de la mission", "le responsable de la revue de la qualité de la mission", "le comité d'audit de l'entité", "le chef d'équipe sur le terrain"], 0,
   "Par. 11 : revue par l'associé responsable ; celui-ci et les membres clés de l'équipe doivent aussi participer à la planification (par. 5).", es=True)
mc('isa300', '12', 'medium', "Lequel de ces éléments n'est PAS exigé par ISA-CH 300 dans la documentation de la planification ?",
   ["L'accord écrit de la direction sur le programme de travail", "La stratégie générale d'audit", "Le programme de travail",
    "Les changements importants apportés en cours de mission et leurs raisons"], 0,
   "La planification reste de la seule responsabilité de l'auditeur ; la documentation comprend la stratégie, le programme et les changements importants (y compris de la direction, de la supervision et de la revue) avec leurs motifs.")
vf('isa300', 'A4', 'medium', "Lorsque l'auditeur discute de la planification avec la direction, la stratégie générale d'audit devient une responsabilité partagée avec elle.", False,
   "Ces entretiens sont fréquents (p. ex. pour coordonner des travaux), mais la stratégie et le programme restent sous la responsabilité de l'auditeur, qui évite de rendre ses procédures trop prévisibles.")
mc('isa300', '9', 'medium', "Le programme de travail doit décrire notamment",
   ["la direction, la supervision et la revue prévues de l'équipe, ainsi que les procédures d'évaluation des risques et les procédures complémentaires au niveau des assertions",
    "le seuil de signification et le libellé de l'opinion d'audit attendue",
    "le budget d'honoraires et le calendrier de facturation",
    "les mesures correctives que l'entité doit prendre sur son contrôle interne"], 0,
   "Par. 9 : nature, calendrier et étendue de la direction et de la supervision, des procédures d'évaluation des risques (ISA-CH 315), des procédures complémentaires (ISA-CH 330) et des autres procédures exigées. La stratégie, elle, fixe l'étendue, le calendrier et la démarche générale.", es=True)
mc('isa300', 'A8', 'medium', "Dans un audit récurrent, quand les procédures sur le maintien de la relation client et sur l'indépendance doivent-elles être terminées ?",
   ["Avant d'autres travaux importants de la mission, en général peu après la fin de l'audit précédent", "Au plus tard à la date du rapport d'audit",
    "Après l'évaluation des risques d'anomalies significatives", "Uniquement lors d'un changement d'associé responsable"], 0,
   "Les travaux préliminaires (par. 6) doivent précéder les autres travaux importants ; en mission récurrente, ils ont souvent lieu juste après l'audit précédent ou en même temps.")
mc('isa300', 'A13', 'medium', "Audit d'une petite entité mené par un associé seul. Comment peut-il documenter sa stratégie générale d'audit ?",
   ["Par un bref mémorandum établi à la fin de l'audit précédent, mis à jour après entretiens avec le propriétaire-dirigeant, s'il couvre les points du par. 8",
    "Il en est dispensé vu la taille de l'équipe", "Par la seule lettre de mission", "Par un programme de travail standard non adapté"], 0,
   "Pour une petite entité, la stratégie n'est pas un exercice lourd ; un mémo succinct suffit s'il couvre les éléments du par. 8. Des programmes standards peuvent servir, à condition d'être adaptés à la mission (A23).")

# ═════════ ISA-CH 315 — identification et évaluation des risques ═════════
mc('isa315', '14', 'medium', "Les procédures d'évaluation des risques doivent comprendre",
   ["des demandes d'informations (y compris auprès de l'audit interne s'il existe), des procédures analytiques, ainsi que l'observation physique et l'inspection",
    "des demandes d'informations, des procédures analytiques et des confirmations externes",
    "des procédures analytiques, des tests de procédures et des contrôles de substance",
    "l'observation physique, la réexécution des contrôles et le recalcul"], 0,
   "Par. 14 : ces trois types de procédures sont obligatoires pour l'évaluation des risques. Confirmations, tests de procédures et réexécution relèvent des procédures d'audit complémentaires (ISA-CH 330).", es=True)
vf('isa315', '35', 'medium', "Pour identifier et évaluer les risques d'anomalies significatives, l'auditeur ne retient que les éléments probants qui corroborent les assertions de la direction.", False,
   "Il doit tenir compte de tous les éléments recueillis, qu'ils corroborent ou contredisent les assertions, et poursuivre ses procédures tant qu'il n'a pas une base appropriée ; le par. 13 lui interdit aussi tout biais dans la conception de ces procédures.")
mc('isa315', '16', 'medium', "L'auditeur veut utiliser pour l'audit en cours des informations tirées de son expérience des audits précédents de l'entité. Que doit-il faire ?",
   ["Évaluer si ces informations restent pertinentes et fiables comme éléments probants pour l'audit en cours", "Les utiliser telles quelles, puisqu'elles ont déjà été auditées",
    "Les écarter, seules les informations de l'exercice étant admises", "Obtenir l'accord du gouvernement d'entreprise pour les réutiliser"], 0,
   "Par. 16 : l'expérience passée est utile, mais des changements (activité, systèmes, personnes) peuvent la rendre obsolète ; l'auditeur vérifie donc sa pertinence et sa fiabilité avant de s'y fier.")
mc('isa315', '23', 'hard', "L'auditeur identifie un risque d'anomalies significatives que le processus d'évaluation des risques de l'entité n'a pas relevé. Il doit",
   ["déterminer si ce risque aurait dû être identifié par ce processus, en comprendre les raisons et en tirer les conséquences sur son appréciation du processus",
    "considérer automatiquement ce risque comme un risque important",
    "le signaler sans délai à l'autorité de surveillance",
    "ne le traiter que s'il dépasse le seuil de signification global"], 0,
   "Par. 23 : un risque manqué peut révéler que le processus d'évaluation des risques de l'entité n'est pas adapté (par. 22 b) — voire une déficience de contrôle. Il ne devient pas pour autant automatiquement un risque important.", es=True)
mc('isa315', '26', 'hard', "Lequel de ces contrôles l'auditeur n'est-il PAS tenu d'identifier lorsqu'il prend connaissance de la composante « mesures de contrôle » ?",
   ["Tous les contrôles opérationnels de l'entité, même sans lien avec l'information financière", "Les contrôles qui répondent à un risque important",
    "Les contrôles sur les écritures comptables, y compris les écritures non standard", "Les contrôles qu'il a l'intention de tester (efficacité du fonctionnement)"], 0,
   "Par. 26(a) : contrôles répondant aux risques importants, contrôles sur les écritures, contrôles qu'il compte tester (dont ceux visant des risques que les seuls contrôles de substance ne couvrent pas) et autres contrôles jugés appropriés ; pour chacun, il évalue la conception et vérifie la mise en œuvre.")
mc('isa315', 'A224', 'hard', "Pour lequel de ces risques des contrôles de substance seuls ne suffisent-ils généralement pas, ce qui oblige à tester les contrôles ?",
   ["Les produits d'un opérateur de télécommunications saisis et facturés de façon entièrement automatisée", "La valeur d'un immeuble de placement estimée par un expert",
    "L'existence de la caisse d'un petit commerce", "Les provisions pour litiges d'une PME"], 0,
   "Quand les opérations sont traitées de bout en bout électroniquement sans trace observable (durée des appels, volume de données), la qualité des éléments probants dépend des contrôles ; l'auditeur doit identifier ces risques (par. 33) et tester les contrôles qui y répondent.")
mc('isa315', '36', 'hard', "Pour un solde de compte significatif qu'il n'a pas qualifié d'« important » (aucune assertion pertinente), l'auditeur doit",
   ["établir si cette évaluation demeure appropriée", "le traiter automatiquement comme un risque important",
    "s'abstenir de toute procédure sur ce solde", "tester obligatoirement les contrôles qui s'y rapportent"], 0,
   "Par. 36 : un élément peut être significatif sans être important (p. ex. information sur la rémunération des dirigeants sans risque identifié). L'auditeur revalide ce jugement ; ISA-CH 330 exige de toute façon des contrôles de substance sur les éléments significatifs.", es=True)
vf('isa315', '37', 'easy', "Si l'auditeur obtient en cours d'audit des informations incohérentes avec celles qui fondaient son évaluation initiale des risques, il doit réviser cette évaluation.", True,
   "L'évaluation des risques est itérative : de nouvelles informations contradictoires imposent de revoir l'identification ou l'évaluation et, par voie de conséquence, les procédures complémentaires.")
mc('isa315', '12', 'hard', "Une assertion est « pertinente » au sens d'ISA-CH 315 lorsque",
   ["un risque d'anomalies significatives est identifié à son égard, apprécié avant prise en compte des contrôles",
    "un risque d'anomalies significatives subsiste après prise en compte des contrôles",
    "le solde concerné dépasse le seuil de signification global",
    "la direction l'a mentionnée explicitement dans l'annexe"], 0,
   "Définition (par. 12 h) : l'assertion est pertinente s'il y a une possibilité raisonnable d'anomalie significative ; ce jugement se fait sur le risque inhérent, donc avant les contrôles. Un flux, solde ou information « important » est celui qui comporte au moins une assertion pertinente.", es=True)
mc('isa315', 'A220', 'hard', "Selon un exemple d'ISA-CH 315, pourquoi l'existence de la trésorerie d'une chaîne de supermarchés n'est-elle généralement pas un risque important ?",
   ["Le risque de détournement est probable, mais l'anomalie possible est très faible car peu d'espèces sont détenues",
    "La probabilité et l'ampleur de l'anomalie sont toutes deux élevées",
    "Les contrôles de caisse sont toujours efficaces dans ce secteur",
    "La trésorerie n'est jamais exposée au risque de fraude"], 0,
   "Le risque important se situe près du haut de l'échelle du risque inhérent, en combinant probabilité et ampleur. Une forte probabilité avec une faible ampleur n'y conduit pas ; à l'inverse, la dépréciation d'un goodwill lors d'une vente de division peut l'être.")

# ═════════ ISA-CH 320 — caractère significatif ═════════
vf('isa320', '6', 'medium', "Une anomalie non corrigée d'un montant inférieur au seuil de signification fixé lors de la planification est toujours considérée comme non significative.", False,
   "Ce seuil ne trace pas une frontière absolue : la nature ou les circonstances d'une anomalie peuvent la rendre significative malgré un faible montant ; l'auditeur tient compte de la taille et de la nature des anomalies non corrigées (ISA-CH 450).")
mc('isa320', '10', 'medium', "Quand l'auditeur doit-il fixer, en plus du seuil global, un seuil de signification propre à un flux d'opérations, à un solde ou à une information à fournir ?",
   ["Lorsque des anomalies inférieures au seuil global pourraient raisonnablement influencer les décisions des utilisateurs pour cet élément",
    "Lorsque le solde concerné représente plus de 10 % du total du bilan",
    "Uniquement pour les sociétés cotées en bourse",
    "Lorsque le conseil d'administration en fait la demande"], 0,
   "Par. 10 : un seuil spécifique est exigé lorsque, dans les circonstances de l'entité, de plus petites anomalies sur certains éléments comptent pour les utilisateurs (parties liées, rémunérations, R&D d'un laboratoire…). Aucun critère de taille ou de cotation ne le déclenche.")
mc('isa320', 'A11', 'medium', "Lequel de ces éléments peut justifier un seuil de signification spécifique, inférieur au seuil global ?",
   ["La rémunération des dirigeants et des membres du CA présentée en annexe", "Le stock de fournitures de bureau",
    "Les frais de nettoyage des locaux", "Les intérêts créditeurs d'un compte courant bancaire"], 0,
   "A11 : éléments sur lesquels la loi, le référentiel ou le secteur attire l'attention des utilisateurs — parties liées, rémunérations des dirigeants et du gouvernement d'entreprise, sensibilités des justes valeurs incertaines, R&D d'une entreprise pharmaceutique, informations sectorielles.")
mc('isa320', 'A5', 'hard', "Pour des comptes annuels établis selon le CO, l'auditeur qui fixe le seuil de signification à partir du résultat doit tenir compte",
   ["de l'effet de la constitution ou de la dissolution de réserves latentes sur cet élément de référence", "du taux d'imposition effectif de l'entité",
    "du montant du dividende proposé à l'assemblée générale", "du résultat consolidé du groupe auquel appartient l'entité"], 0,
   "Ajout suisse (A5-1) : des réserves latentes constituées ou dissoutes faussent le résultat publié ; on raisonne donc sur un résultat corrigé de ces effets, comme le recommande aussi le MSA.", es=True)
mc('isa320', 'A6', 'hard', "Le seuil global est habituellement fixé en % du résultat avant impôt. Cette année, ce résultat est exceptionnellement bas à cause d'un événement non récurrent. Que suggère ISA-CH 320 ?",
   ["Retenir un résultat avant impôt normatif fondé sur les résultats des exercices antérieurs", "Appliquer le pourcentage habituel au résultat de l'exercice, quel qu'il soit",
    "Renoncer à fixer un seuil de signification pour cet exercice", "Prendre automatiquement le total du bilan comme élément de référence"], 0,
   "A6 : une hausse ou une baisse exceptionnelle du résultat peut conduire à se baser sur un résultat normalisé tiré des périodes précédentes ; les données de référence incluent aussi les résultats intermédiaires et les budgets, ajustés des changements importants.")
mc('isa320', 'A7', 'medium', "Une société nouvellement créée établit ses premiers comptes sur une période de 18 mois. Comment le seuil de signification est-il déterminé ?",
   ["Par rapport aux états financiers de cette période de 18 mois", "Sur un résultat ramené à 12 mois",
    "Sur la base du budget de l'exercice suivant", "Sur la moyenne de sociétés comparables du secteur"], 0,
   "A7 : le seuil se rapporte aux états financiers sur lesquels porte le rapport ; pour une période plus longue ou plus courte que 12 mois (création, changement de date de clôture), on le fixe par rapport à ces états financiers-là.")
mc('isa320', '9', 'medium', "Qu'entend ISA-CH 320 par « risque d'agrégation » ?",
   ["La probabilité que la somme des anomalies non détectées et non corrigées excède le seuil de signification global",
    "La probabilité qu'une seule anomalie dépasse le seuil de planification",
    "Le risque que les anomalies corrigées par la direction dépassent le seuil global",
    "Le risque que des filiales soient omises du périmètre de consolidation"], 0,
   "Par. 9 : c'est ce risque que le seuil de planification, fixé en deçà du seuil global, sert à réduire à un niveau suffisamment faible (A13) ; planifier seulement pour détecter des anomalies individuellement significatives laisserait trop peu de marge.")
