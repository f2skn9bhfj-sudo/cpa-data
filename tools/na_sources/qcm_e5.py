# QCM expert — lot E5 : rapport d'audit (ISA-CH 700 à 720, NAS-CH 700), missions particulières (ISA-CH 800 à 810) et existence du SCI (NAS-CH 890) (rédaction propre, faits vérifiés dans le texte).
from qcm_lib import mc, vf

# ═════════ ISA-CH 700 — rapport hors contrôle ordinaire ═════════
mc('isa700', '46', 'hard', "Audit d'un jeu complet d'états financiers d'une société cotée : l'auditeur envisage de taire le nom de l'associé responsable de la mission. Dans quel cas est-ce admis ?",
   ["Seulement s'il est raisonnable de craindre un risque important pour la sécurité d'une personne, après en avoir parlé au gouvernement d'entreprise",
    "Chaque fois que l'associé responsable le demande pour des raisons de confidentialité",
    "Lorsque le rapport est signé par l'entreprise de révision et non par une personne physique",
    "Lorsque le gouvernement d'entreprise y consent, sans autre condition"], 0,
   "Pour les entités cotées, le nom de l'associé responsable figure dans le rapport ; la seule exception est une menace sérieuse pour la sécurité de quelqu'un. Même alors, l'auditeur explique au gouvernement d'entreprise son appréciation de la probabilité et de la gravité du risque : un simple souhait ou un accord du CA ne suffit pas.")
mc('isa700', '49', 'medium', "L'auditeur ne peut pas dater son rapport avant le jour où il dispose d'éléments probants suffisants et appropriés montrant notamment",
   ["que tous les états et leurs notes sont établis et que les personnes habilitées en ont pris la responsabilité",
    "que l'assemblée générale a approuvé les états financiers et donné décharge",
    "que la direction a signé la lettre de mission de l'exercice suivant",
    "que les états financiers ont été publiés au registre du commerce"], 0,
   "La date du rapport suit l'obtention des éléments probants, y compris la preuve que le jeu complet est établi et que ceux qui en ont la charge en assument la responsabilité. L'approbation par l'AG intervient après le rapport, elle ne peut donc pas en conditionner la date.", es=True)
mc('isa700', '54', 'hard', "La direction joint aux états financiers audités des tableaux non exigés par le référentiel, présentés comme s'ils en faisaient partie, et refuse de les en distinguer. Que fait l'auditeur ?",
   ["Il identifie ces informations dans son rapport et précise qu'elles n'ont pas été auditées",
    "Il exprime une opinion défavorable sur les états financiers",
    "Il étend son opinion à ces tableaux sans les avoir audités",
    "Il ne dit rien : ces informations ne sont pas exigées par le référentiel"], 0,
   "Des informations supplémentaires non intégrées aux états financiers doivent en être clairement séparées ; à défaut, l'auditeur demande une autre présentation. Si la direction refuse, il les désigne dans son rapport et explique qu'elles ne sont pas auditées ; ce n'est pas en soi un motif de modifier l'opinion.")
vf('isa700', '19', 'hard', "Lorsque les états financiers suivent un référentiel de conformité, l'auditeur n'a jamais à se demander s'ils pourraient être trompeurs.", False,
   "Il n'a pas à apprécier la présentation sincère, mais si, dans des cas extrêmement rares, il conclut que les états sont trompeurs, il en discute avec la direction et décide s'il doit en faire état dans son rapport, et comment.")
vf('isa700', '42-1', 'medium', "En Suisse, l'auditeur peut remplacer la description détaillée de ses responsabilités par un renvoi à la page du site d'EXPERTsuisse qui la contient.", True,
   "Ajout suisse : ce renvoi est expressément autorisé, car la description publiée par EXPERTsuisse couvre les exigences des par. 39–40. Le texte peut aussi figurer dans le corps du rapport ou dans une annexe.")
mc('isa700', '45', 'medium', "Lorsque le rapport contient une partie séparée sur d'autres obligations de communication, le « Rapport sur d'autres obligations légales et réglementaires »",
   ["se place après le « Rapport sur l'audit des états financiers »", "se place avant le « Rapport sur l'audit des états financiers »",
    "remplace la section « Fondement de l'opinion d'audit »", "se place entre l'opinion d'audit et son fondement"], 0,
   "Les éléments exigés par les par. 21 à 40 sont regroupés sous « Rapport sur l'audit des états financiers », puis vient la partie sur les autres obligations. L'ordre est imposé : on ne l'intercale pas entre l'opinion et son fondement.", es=True)

# ═════════ NAS-CH 700 — rapport du contrôle ordinaire ═════════
mc('nas700', 'A61-5', 'hard', "Lequel de ces cas la NAS-CH 700 cite-t-elle comme exemple de violation de la loi à signaler dans le rapport succinct à l'assemblée générale ?",
   ["L'AG ordinaire n'a pas été tenue dans les six mois suivant la clôture", "Le procès-verbal du CA a été signé avec deux semaines de retard",
    "La société a changé de logiciel comptable en cours d'exercice", "Les comptes ont été établis en anglais avec une traduction en francs"], 0,
   "Exemples donnés : absence de comptes consolidés obligatoires, remboursement de capital interdit, absence de comptes intermédiaires (valeurs d'exploitation et de liquidation) en cas de surendettement présumé, AG tenue au-delà de six mois. Un retard de forme interne ou un changement de logiciel n'en fait pas partie.")
mc('nas700', '46', 'medium', "Dans le rapport du contrôle ordinaire, l'exigence d'indiquer qui a dirigé la révision et ses qualifications est remplie lorsque",
   ["le collaborateur responsable signe le rapport, y est désigné comme réviseur responsable et son agrément y est mentionné",
    "le rapport mentionne seulement la raison sociale de l'entreprise de révision et son numéro d'agrément",
    "le CV du réviseur responsable est annexé au rapport détaillé destiné au CA",
    "le président du CA contresigne le rapport avec le réviseur responsable"], 0,
   "Art. 728b al. 2 ch. 3 CO : la personne qui a dirigé la révision signe, est expressément désignée comme réviseur responsable et son agrément figure dans le rapport. La seule mention de l'entreprise ou une annexe au rapport détaillé ne suffit pas.", es=True)
mc('nas700', '24-3', 'hard', "Opinion non modifiée sur des comptes consolidés établis selon l'art. 963b al. 3 CO, sans principe d'image fidèle : que dit l'auditeur ?",
   ["Qu'ils sont conformes à la loi suisse ainsi qu'aux règles de consolidation et d'évaluation exposées dans l'annexe",
    "Qu'ils donnent une image fidèle du patrimoine, de la situation financière et des résultats du groupe",
    "Qu'ils sont conformes à la loi suisse et aux statuts de la société mère",
    "Qu'ils sont conformes aux Swiss GAAP RPC"], 0,
   "Ajout suisse 24-3 : pour ces comptes consolidés, l'opinion renvoie à la loi et aux principes de consolidation et d'évaluation décrits en annexe. La formule « loi et statuts » vaut pour les comptes annuels (24-2) ; l'image fidèle supposerait un référentiel reconnu.")
mc('nas700', '28-4', 'hard', "Une relation crée une menace pour l'indépendance en apparence, non manifestement insignifiante ; des mesures de protection la ramènent à un niveau acceptable et aucune violation notable n'a eu lieu. Comment l'auditeur en rend-il compte ?",
   ["Formule standard dans le rapport à l'AG ; la situation est exposée dans le rapport détaillé au CA",
    "Il décrit la relation et les mesures prises dans le rapport à l'AG",
    "Il exprime une opinion avec réserve sur les états financiers",
    "Il n'en parle nulle part, puisque la menace est maîtrisée"], 0,
   "Ajout suisse 28-4 : si les mesures éliminent la menace ou la réduisent suffisamment, sans violation significative, le rapport à l'AG garde sa forme standard, mais ces circonstances vont dans le rapport détaillé au CA. Seule une violation non insignifiante doit figurer dans le rapport à l'AG (28-3).")
vf('nas700', '45-3', 'medium', "Dans le rapport du contrôle ordinaire, la déclaration d'indépendance se trouve sous « Rapport sur d'autres obligations légales et réglementaires ».", False,
   "Elle figure dans la section « Fondement de l'opinion d'audit ». Sous « Rapport sur d'autres obligations légales et réglementaires » viennent le réviseur responsable, l'existence du SCI, l'emploi du bénéfice, la recommandation et les violations de la loi.")
vf('nas700', '51-2', 'hard', "Pour une société d'intérêt public qui établit ses comptes selon les IFRS, l'ordonnance de l'ASR impose d'appliquer, en plus des NA-CH, les ISA ou des normes d'audit équivalentes reconnues par l'ASR.", True,
   "Ajout suisse 51-2 : pour les entreprises non EIP, la référence aux ISA est seulement judicieuse (comptes IFRS, utilisateurs internationaux) ; pour les EIP en IFRS ou autres normes étrangères, elle est obligatoire en vertu de l'ordonnance de l'ASR.")

# ═════════ ISA-CH 701 — éléments clés de l'audit ═════════
mc('isa701', '12', 'hard', "Société cotée : l'auditeur hésite entre une réserve pour une provision clairement sous-évaluée (anomalie significative non corrigée) et la simple description de ce point comme KAM. Que dit ISA-CH 701 ?",
   ["Un point qui impose une opinion modifiée ne peut pas être traité dans la section des KAM à la place de la réserve",
    "Il peut choisir le KAM si la provision est décrite dans l'annexe",
    "Il peut choisir le KAM si le gouvernement d'entreprise est d'accord",
    "Il doit faire les deux : une réserve et une description détaillée dans la section des KAM"], 0,
   "La section des KAM ne remplace jamais une opinion modifiée. Le point qui fonde la réserve est par nature un KAM, mais il est décrit dans la section « Fondement de l'opinion avec réserve », avec un simple renvoi dans la section des KAM (par. 15).")
mc('isa701', '13', 'medium', "Outre, le cas échéant, un renvoi aux informations correspondantes des états financiers, la description de chaque élément clé de l'audit expose",
   ["pourquoi le point a été jugé parmi les plus importants et comment il a été traité lors de l'audit",
    "pourquoi le point a été jugé parmi les plus importants et l'opinion distincte de l'auditeur sur ce point",
    "le montant de l'anomalie relevée et la correction proposée à la direction",
    "les honoraires consacrés au point et le nom des collaborateurs qui l'ont traité"], 0,
   "Deux éléments obligatoires : les raisons du choix et la réponse d'audit. L'auditeur n'exprime pas d'opinion séparée sur un KAM : il le traite dans le cadre de l'opinion sur l'ensemble des états financiers.", es=True)
mc('isa701', '16', 'medium', "L'auditeur d'une société cotée conclut, de manière exceptionnelle, qu'il n'a aucun KAM à communiquer. Que contient son rapport ?",
   ["Une section « Éléments clés de l'audit » indiquant qu'il n'y en a pas à communiquer", "Aucune section sur les KAM",
    "Un paragraphe d'observation expliquant l'absence de KAM", "Une opinion avec réserve, faute de KAM"], 0,
   "La section distincte reste obligatoire et mentionne l'absence de KAM (ou que les seuls KAM sont ceux décrits ailleurs, p. ex. une réserve ou une incertitude sur la continuité). Le cas est rare pour une entité cotée et doit aussi être communiqué au gouvernement d'entreprise (par. 17).")
mc('isa701', '18', 'hard', "Que doit contenir la documentation d'audit au sujet des éléments clés de l'audit ?",
   ["Les points ayant nécessité une attention importante et, pour chacun, la raison pour laquelle il a été retenu ou non comme KAM",
    "Uniquement la liste des KAM finalement publiés dans le rapport",
    "La validation écrite des KAM par le conseil d'administration",
    "Une version des KAM traduite pour chaque langue officielle"], 0,
   "On documente le raisonnement de l'entonnoir : chaque point d'attention importante et pourquoi il devient (ou non) un KAM ; le cas échéant, pourquoi il n'y a pas de KAM ou pourquoi un KAM n'est pas publié. Le CA n'approuve pas les KAM, qui relèvent du jugement de l'auditeur.")
vf('isa701', '11', 'medium', "L'introduction de la section « Éléments clés de l'audit » précise que l'auditeur n'exprime pas d'opinion séparée sur ces points.", True,
   "Elle rappelle que les KAM sont les points les plus importants selon le jugement de l'auditeur et qu'ils ont été traités dans le contexte de l'audit des états financiers pris dans leur ensemble, sans opinion distincte sur chacun.")

# ═════════ ISA-CH 705 — opinions modifiées ═════════
mc('isa705', '5', 'hard', "Lequel de ces critères ne figure PAS dans la définition du caractère diffus (généralisé) des incidences d'anomalies ?",
   ["L'anomalie dépasse le seuil de signification pour la réalisation des travaux",
    "Les incidences ne se limitent pas à des éléments, comptes ou rubriques spécifiques",
    "Limitées à des éléments précis, elles en représentent néanmoins une part importante des états financiers",
    "Pour les informations fournies, elles sont fondamentales pour la compréhension des utilisateurs"], 0,
   "Trois critères définissent le caractère diffus : incidences non circonscrites, ou circonscrites mais représentant une part importante, ou fondamentales pour la compréhension. Dépasser un seuil de signification rend une anomalie significative, pas forcément généralisée.")
mc('isa705', '10', 'hard', "L'auditeur a obtenu des éléments probants suffisants sur chacune de plusieurs incertitudes, mais leur interaction possible et leur effet cumulé l'empêchent de se forger une opinion. Que fait-il ?",
   ["Il formule une impossibilité d'exprimer une opinion, ce qui reste extrêmement rare", "Il exprime une opinion défavorable",
    "Il exprime une opinion non modifiée avec un paragraphe d'observation par incertitude", "Il exprime une opinion avec réserve pour chaque incertitude"], 0,
   "Par. 10 : cas exceptionnel où l'impossibilité d'opinion n'est pas due à un manque d'éléments probants mais à l'accumulation d'incertitudes. L'opinion défavorable suppose au contraire des anomalies avérées, significatives et généralisées.")
mc('isa705', '21', 'medium', "Lorsqu'une anomalie significative porte sur des montants des états financiers, la section « Fondement de l'opinion modifiée » doit",
   ["la décrire et en chiffrer les incidences financières, ou indiquer que ce chiffrage n'est pas faisable en pratique",
    "la décrire sans jamais en chiffrer les incidences, pour ne pas se substituer à la direction",
    "renvoyer uniquement à la lettre de recommandations adressée au CA",
    "la chiffrer seulement si la direction a donné son accord écrit"], 0,
   "Description et quantification sont exigées ; si le chiffrage est irréalisable, l'auditeur le dit dans la même section. L'accord de la direction n'est pas une condition.", es=True)
mc('isa705', '23', 'hard', "L'annexe omet une information requise par le référentiel, ce qui constitue une anomalie significative. Que doit faire l'auditeur, en plus de modifier son opinion ?",
   ["En parler avec le gouvernement d'entreprise, décrire la nature de l'information manquante et, si c'est faisable et étayé, la fournir dans son rapport",
    "Rédiger lui-même une annexe complète et la joindre aux états financiers",
    "Se limiter à un paragraphe d'observation, puisque les montants ne sont pas touchés",
    "Informer l'ASR de l'omission dans tous les cas"], 0,
   "Par. 23 : discussion avec le gouvernement d'entreprise, description de l'omission dans le fondement de l'opinion modifiée et, sauf interdiction légale, mention de l'information omise si c'est réalisable et que l'auditeur a des éléments probants à son sujet. Une omission significative n'est pas un simple point d'observation.")
vf('isa705', '29', 'medium', "Sauf exigence légale, un rapport contenant une impossibilité d'exprimer une opinion ne comprend ni section sur les éléments clés de l'audit, ni section « Autres informations ».", True,
   "Décrire des KAM ou commenter les autres informations donnerait une crédibilité contradictoire avec l'absence d'opinion sur les états financiers pris dans leur ensemble.")
vf('isa705', '27', 'hard', "Lorsqu'il exprime une opinion défavorable, l'auditeur se limite au point qui la motive et ne mentionne pas les autres points qui auraient aussi justifié une modification.", False,
   "Par. 27 : même avec une opinion défavorable ou une impossibilité d'opinion, il décrit dans le fondement tout autre point connu qui aurait exigé une opinion modifiée, avec son incidence.")

# ═════════ ISA-CH 706 — paragraphes d'observation et autres points ═════════
mc('isa706', '8', 'hard', "Société cotée : l'auditeur a retenu un litige majeur comme élément clé de l'audit. Peut-il aussi l'ajouter dans un paragraphe d'observation ?",
   ["Non : un paragraphe d'observation n'est prévu que pour un point qui n'a pas été retenu comme KAM",
    "Oui, c'est même obligatoire pour tout litige important",
    "Oui, à condition de modifier aussi l'opinion",
    "Oui, s'il remplace la description du KAM"], 0,
   "Conditions du paragraphe d'observation : le point n'impose pas de modifier l'opinion et, si ISA-CH 701 s'applique, il n'a pas été déterminé comme KAM. On évite ainsi de répéter le même point sous deux formes.")
mc('isa706', '9', 'medium', "Un paragraphe d'observation doit être placé dans une section distincte dont le titre contient le mot « observation », renvoyer clairement au point et à l'endroit des états financiers qui le décrit, et",
   ["préciser que l'opinion d'audit n'est pas modifiée sur ce point", "préciser que l'opinion d'audit est assortie d'une réserve sur ce point",
    "décrire des informations qui ne figurent pas dans les états financiers", "être approuvé par l'assemblée générale"], 0,
   "Par. 9 : le paragraphe ne peut porter que sur une information présentée dans les états financiers et doit rappeler que l'opinion n'est pas modifiée. Un point absent des états financiers relève du paragraphe « Autre point ».", es=True)
vf('isa706', '12', 'easy', "Avant d'inclure un paragraphe d'observation ou un paragraphe relatif à d'autres points, l'auditeur en informe le gouvernement d'entreprise et lui communique le texte envisagé.", True,
   "Par. 12 : la communication porte sur l'intention et sur la formulation, ce qui permet au gouvernement d'entreprise de comprendre le paragraphe avant la publication du rapport.")
mc('isa706', 'A5', 'medium', "Lequel de ces cas n'est PAS un exemple typique justifiant un paragraphe d'observation ?",
   ["Une anomalie significative non corrigée dans l'évaluation des stocks", "Une catastrophe majeure ayant une incidence importante sur la situation financière",
    "L'application anticipée, permise, d'une nouvelle norme comptable à effet significatif", "Un événement postérieur important entre la clôture et la date du rapport"], 0,
   "Une anomalie non corrigée exige une opinion modifiée (ISA-CH 705), qu'aucun paragraphe d'observation ne peut remplacer. Les trois autres cas figurent parmi les exemples, avec l'incertitude exceptionnelle liée à un litige.")
mc('isa706', 'A10', 'hard', "Une limitation imposée par la direction a des incidences possibles généralisées, mais l'auditeur ne peut pas légalement se démettre. Quel paragraphe peut-il ajouter, à côté de l'impossibilité d'exprimer une opinion ?",
   ["Un paragraphe relatif à d'autres points expliquant pourquoi il ne peut pas se démettre", "Un paragraphe d'observation renvoyant à l'annexe",
    "Un élément clé de l'audit décrivant la limitation", "Aucun : tout commentaire est interdit dans ce cas"], 0,
   "La raison de ne pas pouvoir démissionner ne figure pas dans les états financiers : elle relève donc d'un paragraphe « Autre point », pertinent pour comprendre les responsabilités de l'auditeur. Un paragraphe d'observation porterait sur une information de l'annexe.")
mc('isa706', 'A6', 'medium', "Selon ISA-CH 706, multiplier les paragraphes d'observation présente le risque",
   ["d'en réduire l'efficacité comme moyen d'attirer l'attention des utilisateurs", "de transformer l'opinion en opinion avec réserve",
    "d'obliger l'auditeur à décrire des éléments clés de l'audit", "de rendre le rapport non conforme au droit suisse"], 0,
   "Le paragraphe d'observation ne modifie pas l'opinion ; son usage trop large dilue simplement le message, qui doit rester réservé aux points essentiels à la compréhension.", es=True)

# ═════════ ISA-CH 710 — données comparatives ═════════
mc('isa710', '8-2', 'hard', "En règle générale, une anomalie significative découverte cette année dans les comptes annuels de l'exercice précédent établis selon le CO est corrigée",
   ["dans la comptabilité de l'exercice en cours, par le compte de résultat, avec une explication dans l'annexe",
    "par la révocation et la réapprobation des comptes de l'exercice précédent",
    "directement dans les fonds propres d'ouverture, sans passer par le compte de résultat",
    "par un retraitement rétroactif de l'exercice précédent, comme sous IFRS"], 0,
   "Ajout suisse 8-2 : correction dans l'exercice en cours, en résultat, expliquée en annexe. La révocation des comptes approuvés reste exceptionnelle (8-1) et le « restatement » n'est imposé que si le référentiel le prévoit (8-3).", es=True)
vf('isa710', '8-1', 'hard', "En contrôle légal, révoquer les comptes déjà approuvés de l'exercice précédent est la manière habituelle de corriger une erreur significative découverte ensuite.", False,
   "Ajout suisse 8-1 : la révocation, décidée par l'organe compétent puis suivie d'une nouvelle approbation et d'un nouveau rapport, n'est appropriée que dans de rares cas (erreurs graves) et doit tenir compte des effets juridiques de la première approbation.")
mc('isa710', '9', 'medium', "Au sujet des données comparatives, quelles déclarations écrites l'auditeur doit-il obtenir ?",
   ["Pour toutes les périodes visées par son opinion, plus une déclaration spécifique sur toute correction d'anomalie d'une période antérieure",
    "Pour l'exercice en cours seulement, quelle que soit l'approche suivie",
    "Pour l'exercice précédent seulement, signée par l'auditeur précédent",
    "Aucune : les déclarations de l'exercice précédent restent valables"], 0,
   "Par. 9 renvoie à ISA-CH 580 : déclarations pour chaque période couverte par l'opinion, et déclaration particulière sur les retraitements touchant les données comparatives.")
mc('isa710', '11', 'hard', "Chiffres correspondants : l'an dernier, une réserve a été exprimée sur les stocks ; le problème n'est pas résolu, mais son effet sur les chiffres de l'exercice n'est plus significatif. Que fait l'auditeur ?",
   ["Il modifie son opinion en expliquant que le point non résolu affecte la comparabilité entre les deux exercices",
    "Il exprime une opinion non modifiée, car l'effet de l'exercice n'est plus significatif",
    "Il ajoute un paragraphe d'observation sans modifier l'opinion",
    "Il formule une impossibilité d'exprimer une opinion"], 0,
   "Point non résolu ayant entraîné une opinion modifiée : l'opinion de l'exercice est modifiée. Si l'effet sur les chiffres de l'exercice est significatif, la description vise les deux exercices ; sinon, la modification est motivée par l'effet sur la comparabilité.")
mc('isa710', '12', 'hard', "L'auditeur découvre une anomalie significative dans les états de l'exercice précédent, qui avaient reçu une opinion non modifiée ; les chiffres correspondants ne sont ni retraités ni expliqués. Quelle opinion ?",
   ["Une opinion avec réserve ou défavorable portant sur les chiffres correspondants", "Une opinion non modifiée avec un paragraphe relatif à d'autres points",
    "Une opinion non modifiée : l'opinion ne vise que l'exercice en cours", "Une impossibilité d'exprimer une opinion"], 0,
   "Exception au principe selon lequel l'opinion ne vise pas les chiffres correspondants : une anomalie non corrigée dans ceux-ci entraîne une réserve ou une opinion défavorable à leur sujet.")
mc('isa710', '18', 'hard', "États financiers comparatifs : l'exercice précédent, audité par un autre auditeur avec une opinion non modifiée, contient une anomalie significative. Que doit faire le nouvel auditeur ?",
   ["La signaler à la direction et au gouvernement d'entreprise et demander que l'auditeur précédent en soit informé",
    "Contacter lui-même l'ASR pour faire retirer le rapport précédent",
    "L'ignorer, puisque l'exercice précédent relève de l'auditeur précédent",
    "Réémettre lui-même un rapport sur l'exercice précédent sans en parler à la direction"], 0,
   "Par. 18 : communication au niveau approprié de la direction et au gouvernement d'entreprise (sauf si tous participent à la direction), avec la demande que l'auditeur précédent soit informé. Si les états précédents sont modifiés et que l'auditeur précédent accepte d'émettre un nouveau rapport, le nouvel auditeur ne se prononce plus que sur l'exercice en cours.")

# ═════════ ISA-CH 720 — autres informations ═════════
mc('isa720', '7', 'medium', "ISA-CH 720 ne s'applique pas",
   ["aux annonces préliminaires de résultats ni aux documents d'offre de titres, comme un prospectus", "au rapport annuel au sens de l'art. 961 CO",
    "aux informations non financières figurant dans le rapport annuel", "aux autres informations obtenues après la date du rapport d'audit"], 0,
   "Les publications préliminaires et les documents d'émission sont exclus. En revanche, les obligations de lecture valent aussi pour des informations reçues après la date du rapport (par. 6), et l'art. 961 CO correspond justement aux autres informations.", es=True)
vf('isa720', '8', 'medium', "En lisant les autres informations, l'auditeur obtient une assurance limitée sur celles-ci.", False,
   "Ses responsabilités au titre d'ISA-CH 720 ne constituent pas une mission d'assurance : il lit et apprécie les autres informations, sans aucune forme d'assurance, ce que la section « Autres informations » du rapport rappelle.")
mc('isa720', '13', 'hard', "Une partie du rapport annuel ne sera prête qu'après la date du rapport d'audit. Que doit demander l'auditeur à la direction ?",
   ["Une déclaration écrite promettant de lui remettre la version définitive dès qu'elle existe et avant sa publication",
    "Le report de l'assemblée générale jusqu'à la remise du document",
    "Une version provisoire, qui suffira pour achever ses travaux",
    "Rien : les documents remis après la date du rapport ne le concernent plus"], 0,
   "Par. 13 (c) : la déclaration écrite garantit qu'il pourra achever ses procédures avant l'émission. Ses obligations de lecture s'appliquent aussi aux informations obtenues après la date de son rapport.")
mc('isa720', '17', 'medium', "L'auditeur conclut que le rapport annuel contient une anomalie significative et la direction refuse de la corriger. Quelle est l'étape suivante ?",
   ["Informer le gouvernement d'entreprise et lui demander de faire corriger l'information", "Modifier aussitôt son opinion sur les états financiers",
    "Publier lui-même un rectificatif", "Se démettre immédiatement, sans autre démarche"], 0,
   "D'abord la direction, puis le gouvernement d'entreprise. Ce n'est que si l'anomalie subsiste que l'auditeur prend d'autres mesures (description dans la section « Autres informations », voire démission si la loi le permet) ; modifier l'opinion n'est pas la réponse prévue à ce stade.")
mc('isa720', '22-2', 'hard', "Une anomalie significative non corrigée subsiste dans le rapport annuel, et le gouvernement d'entreprise refuse de délier l'auditeur du secret de révision. Laquelle de ces démarches n'est PAS envisagée par l'ajout suisse ?",
   ["Décrire l'anomalie en détail malgré le refus", "Demander un avis juridique sur ses droits et obligations",
    "Se démettre du mandat si la loi le permet", "Indiquer qu'il ne peut pas commenter l'anomalie en raison du secret, ou s'appuyer sur des informations publiques"], 0,
   "Ajout suisse 22-2 : le secret de révision et le secret des affaires (art. 730b CO, art. 162 et 321 CP) priment ; l'auditeur demande d'en être délié et, en cas de refus, envisage un avis juridique, la démission ou une mention compatible avec le secret.")
mc('isa720', '25', 'medium', "Pour ISA-CH 720, la documentation d'audit doit contenir les procédures mises en œuvre et",
   ["la version définitive des autres informations sur lesquelles ces procédures ont porté", "la version provisoire des autres informations reçue en premier",
    "une attestation de la direction que le rapport annuel ne contient aucune erreur", "l'opinion de l'auditeur sur les autres informations"], 0,
   "On archive la version finale lue par l'auditeur, pas un brouillon. Il n'existe pas d'opinion sur les autres informations : l'auditeur n'en exprime aucune.", es=True)

# ═════════ ISA-CH 800 — référentiels à caractère spécifique ═════════
mc('isa800', '4', 'medium', "Dans la NA-CH 09-2026, ISA-CH 800 s'applique aux audits d'états financiers des périodes clôturées",
   ["au 15 décembre 2026 ou ultérieurement", "au 15 décembre 2022 ou ultérieurement", "au 1er janvier 2026 ou ultérieurement", "au 31 décembre 2026 ou ultérieurement"], 0,
   "ISA-CH 800 (comme 805 et 810) entre en vigueur pour les périodes clôturées dès le 15 décembre 2026, alors que les normes du rapport (700 à 720) visent les périodes clôturées dès le 15 décembre 2022.", es=True)
mc('isa800', '10', 'hard', "États financiers établis selon les clauses d'un contrat : quand une interprétation du contrat par la direction est-elle « importante » au sens d'ISA-CH 800 ?",
   ["Lorsqu'une autre interprétation raisonnable aurait entraîné une différence significative dans les états financiers",
    "Lorsque le contrat porte sur un montant supérieur au seuil de signification global",
    "Lorsque le cocontractant l'a contestée par écrit",
    "Lorsqu'elle a été validée par un avocat externe"], 0,
   "L'auditeur doit connaître toutes les interprétations importantes du contrat, puis vérifier qu'elles sont décrites de manière appropriée dans les états financiers (par. 12). Le critère est l'effet significatif d'une autre lecture raisonnable, pas le montant du contrat.")
mc('isa800', '13', 'medium', "Outre les éléments d'ISA-CH 700, le rapport sur des états financiers à caractère spécifique doit",
   ["décrire l'objectif de ces états et, au besoin, leurs utilisateurs présumés, ou renvoyer à une note qui le fait",
    "contenir une section sur les éléments clés de l'audit dans tous les cas",
    "comporter une opinion avec réserve liée au référentiel utilisé",
    "être approuvé par l'organe de surveillance de l'utilisateur"], 0,
   "Par. 13 (a) ; si la direction pouvait choisir entre plusieurs référentiels, ses responsabilités incluent en outre de s'assurer que le référentiel retenu est acceptable. Le paragraphe d'observation du par. 14 s'ajoute, sans modifier l'opinion.")
vf('isa800', 'A11', 'hard', "Si la direction et les utilisateurs d'états financiers contractuels conviennent d'un seuil en dessous duquel les anomalies ne seront pas corrigées, l'auditeur n'a plus à déterminer de seuil de signification selon ISA-CH 320.", False,
   "Un tel seuil conventionnel ne le dispense pas d'appliquer ISA-CH 320 pour planifier et réaliser l'audit ; ses jugements de signification se fondent alors sur les besoins des utilisateurs particuliers.")
mc('isa800', '8', 'medium', "Avant d'accepter un audit d'états financiers à caractère spécifique, de quoi l'auditeur ne doit-il PAS obligatoirement prendre connaissance selon ISA-CH 800 ?",
   ["De l'approbation préalable du référentiel par l'ASR", "De l'objectif pour lequel les états financiers sont établis",
    "Des utilisateurs présumés", "Des éléments sur lesquels la direction s'appuie pour juger le référentiel acceptable"], 0,
   "Par. 8 : objectif, utilisateurs présumés et démarche de la direction pour établir le caractère acceptable du référentiel. Aucune approbation d'une autorité n'est requise.")

# ═════════ ISA-CH 805 — état financier isolé ou élément ═════════
mc('isa805', '16', 'hard', "Malgré une opinion défavorable sur le jeu complet, l'auditeur ne peut exprimer une opinion non modifiée sur un élément spécifique, dans un audit séparé, que si la loi ne l'interdit pas, que le rapport n'est pas publié avec celui contenant l'opinion défavorable et que",
   ["l'élément ne représente pas une partie importante du jeu complet", "l'élément représente une partie importante du jeu complet",
    "l'assemblée générale a approuvé l'élément séparément", "l'élément a été audité par un autre auditeur"], 0,
   "Trois conditions cumulatives ; la troisième vise à éviter qu'une opinion « propre » sur une grande partie des comptes contredise l'opinion défavorable. Pour un état financier isolé, c'est de toute façon exclu (par. 17).", es=True)
mc('isa805', '2', 'medium', "Dans quelle situation ISA-CH 805 ne s'applique-t-elle PAS ?",
   ["Aux travaux d'un auditeur de composant sur l'information financière d'un composant pour l'audit du groupe",
    "À l'audit d'un seul compte, comme les créances clients",
    "À l'audit d'un état des flux de trésorerie pris isolément",
    "À l'audit d'un élément d'un état financier établi selon un référentiel à caractère spécifique"], 0,
   "Les travaux sur un composant relèvent d'ISA-CH 600 (révisée). ISA-CH 805 vise l'audit d'un état isolé ou d'un élément, y compris lorsqu'il suit un référentiel à caractère spécifique (avec ISA-CH 800).")
vf('isa805', '7', 'medium', "Un auditeur qui n'audite pas le jeu complet d'une entité doit déterminer si l'audit d'un seul élément de ses états financiers est réalisable selon les NA-CH.", True,
   "Par. 7 : toutes les NA-CH pertinentes s'appliquent même pour un seul élément ; sans mandat sur le jeu complet, l'auditeur doit vérifier qu'il peut les respecter (connaissance de l'entité, contrôle interne, etc.).")
mc('isa805', '12', 'medium', "L'auditeur est chargé à la fois de l'audit du jeu complet et d'un rapport sur un élément spécifique de ces états financiers. Comment se prononce-t-il ?",
   ["Il exprime une opinion séparée pour chacune des deux missions", "Il exprime une seule opinion couvrant le jeu complet et l'élément",
    "Il ne se prononce que sur le jeu complet, l'élément étant couvert implicitement", "Il se prononce sur l'élément dans un paragraphe d'observation du rapport sur le jeu complet"], 0,
   "Par. 12 : deux missions, deux opinions. L'auditeur doit en outre veiller à ce que l'opinion sur l'élément se distingue clairement de celle sur le jeu complet (par. 13).")
mc('isa805', '13', 'hard', "L'élément audité est publié avec le jeu complet, mais sa présentation ne s'en distingue pas assez. Que fait l'auditeur ?",
   ["Il demande à la direction de corriger la présentation et n'émet son rapport sur l'élément qu'une fois la distinction faite",
    "Il émet son rapport en signalant le défaut dans un paragraphe d'observation",
    "Il fusionne ses deux opinions en une seule",
    "Il exprime une opinion avec réserve sur le jeu complet"], 0,
   "Par. 13 : la présentation et l'opinion sur l'élément doivent être différenciées du jeu complet ; tant que ce n'est pas le cas, aucun rapport sur l'élément n'est émis.")

# ═════════ ISA-CH 810 — états financiers résumés ═════════
mc('isa810', '21', 'medium', "Si les états financiers résumés ne sont pas cohérents, dans tous leurs aspects significatifs, avec les états financiers audités et que la direction refuse de les modifier, l'auditeur exprime sur les résumés",
   ["une opinion défavorable", "une opinion avec réserve", "une impossibilité d'exprimer une opinion", "une opinion non modifiée avec paragraphe d'observation"], 0,
   "Par. 21 : l'incohérence non corrigée conduit directement à une opinion défavorable sur les résumés. L'impossibilité d'exprimer une opinion supposerait un manque d'éléments probants, ce qui n'est pas le cas ici.", es=True)
mc('isa810', '12', 'hard', "Le rapport sur les états financiers résumés est daté plus tard que celui sur les états financiers audités. Que doit-il alors indiquer ?",
   ["Que ni les résumés ni les états audités ne reflètent les événements survenus après la date du rapport sur les états audités",
    "Que l'auditeur a étendu ses procédures sur les événements postérieurs jusqu'à la nouvelle date",
    "Que l'opinion sur les états audités est mise à jour à la nouvelle date",
    "Rien de particulier : la nouvelle date suffit"], 0,
   "Par. 12 : la date plus tardive ne prolonge pas l'audit ; le rapport avertit que les événements postérieurs au rapport sur les états audités ne sont reflétés ni dans ceux-ci ni dans les résumés. En revanche, un fait existant à cette date et découvert ensuite doit être examiné selon ISA-CH 560 avant le rapport (par. 13).")
mc('isa810', '6', 'hard', "Avant d'accepter une mission sur des états financiers résumés, lequel de ces points ne figure PAS parmi les exigences d'ISA-CH 810 ?",
   ["Obtenir de la direction une lettre d'affirmation sur chaque chiffre résumé", "Déterminer si les critères appliqués sont acceptables",
    "Obtenir l'accord de la direction pour inclure son rapport dans tout document qui mentionne ce rapport", "Convenir avec la direction de la forme de l'opinion"], 0,
   "Par. 6 : critères acceptables ; accord de la direction sur ses responsabilités (établir les résumés, rendre les états audités accessibles, joindre le rapport de l'auditeur) ; forme de l'opinion. Une déclaration chiffre par chiffre n'est pas une condition d'acceptation.")
vf('isa810', '7', 'hard', "Si la loi l'oblige à accepter une mission sur des résumés alors que les critères appliqués ne sont pas acceptables, l'auditeur peut quand même indiquer dans son rapport qu'il a travaillé selon ISA-CH 810.", False,
   "Par. 7 : une telle mission n'est pas conforme à ISA-CH 810 ; le rapport ne doit pas s'y référer et l'auditeur examine aussi l'incidence sur l'audit des états financiers dont les résumés sont extraits.")
mc('isa810', '26', 'medium', "L'entité veut mentionner, dans une brochure contenant les états financiers résumés, que l'auditeur a fait rapport sur ces résumés, sans reproduire ce rapport. Que fait l'auditeur ?",
   ["Il demande que son rapport soit inclus ; en cas de refus, il prend des mesures pour empêcher l'usage inapproprié de son nom",
    "Il accepte, puisque la mention est exacte",
    "Il retire son opinion sur les états financiers audités",
    "Il publie lui-même son rapport dans la presse"], 0,
   "Par. 26 : l'utilisateur doit pouvoir lire le rapport auquel la brochure fait allusion. Si la direction refuse de l'inclure, l'auditeur agit pour éviter que son nom soit associé de manière inappropriée aux résumés.")

# ═════════ NAS-CH 890 — existence du SCI ═════════
mc('nas890', '69', 'medium', "Dans un groupe, une filiale nouvellement acquise doit entrer dans la sélection des composants dont on vérifie le SCI",
   ["au plus tard l'exercice qui suit son acquisition", "dès l'exercice de son acquisition, sans exception",
    "au plus tard trois ans après son acquisition", "seulement si elle dépasse 10 % du total du bilan consolidé"], 0,
   "Délai : l'année suivant l'acquisition au plus tard. Si, l'année de l'acquisition, le SCI d'un composant important ou à risque spécifique n'a pas été évalué, le réviseur des comptes consolidés en tient compte dans son rapport (par. 70).", es=True)
mc('nas890', '68', 'hard', "Pour un composant du groupe retenu uniquement en raison d'un risque spécifique, le réviseur des comptes consolidés vérifie l'existence",
   ["des seuls contrôles relatifs à ce risque spécifique", "de tous les contrôles au niveau de l'entité et des processus du composant",
    "des seuls contrôles IT généraux du composant", "d'aucun contrôle : le composant n'est pas important"], 0,
   "Composant important : SCI vérifié comme pour une entité isolée (par. 67). Composant à risque spécifique : vérification limitée aux contrôles qui couvrent ce risque.")
vf('nas890', '14', 'medium', "En règle générale, l'examen de la documentation décrivant le SCI suffit à l'auditeur pour confirmer l'existence de ce système.", False,
   "La documentation seule ne prouve pas que le SCI est mis en place et appliqué ; elle ne suffit qu'exceptionnellement (situation simple, bonne connaissance de l'entité). Normalement, l'auditeur y ajoute d'autres procédures, comme l'observation ou les tests de cheminement.")
mc('nas890', '49', 'hard', "Le SCI est documenté et appliqué au siège et dans la plupart des filiales importantes, mais toute documentation fait défaut pour une filiale importante. Quelle opinion sur l'existence du SCI l'auditeur envisage-t-il ?",
   ["Une confirmation de l'existence avec réserve", "Une confirmation sans réserve, la lacune allant au rapport détaillé",
    "Une opinion négative : le SCI n'existe pas", "Une impossibilité de se prononcer"], 0,
   "Par. 49 : quand l'existence peut en principe être confirmée mais qu'un secteur important n'a pas de SCI, on envisage une réserve. Les erreurs de mise en place ou les contrôles clés pas toujours appliqués vont, eux, plutôt au rapport détaillé (par. 48).")
mc('nas890', '51', 'medium', "En cours de vérification, l'auditeur pressent qu'il ne pourra confirmer l'existence du SCI qu'avec réserve. Que doit-il faire ?",
   ["Le signaler assez tôt à la direction pour qu'elle puisse combler les lacunes avant la remise du rapport",
    "Attendre la remise du rapport pour ne pas influencer la direction",
    "En informer directement l'assemblée générale",
    "Suspendre l'audit des états financiers"], 0,
   "Par. 51 : l'information précoce permet de corriger avant le rapport. Une non-confirmation ne le dispense pas des contrôles de substance supplémentaires nécessaires pour se prononcer sur les états financiers (par. 52).")
vf('nas890', '54', 'hard', "Lorsque l'existence du SCI n'est confirmée qu'avec réserve, il suffit d'en parler dans le rapport détaillé au conseil d'administration.", False,
   "Par. 54 : une réserve ou une non-confirmation doit figurer dans le rapport à l'assemblée générale ; le rapport détaillé au CA peut ensuite donner des explications complémentaires.")
mc('nas890', '71', 'hard', "Un composant étranger du groupe dispose déjà d'un rapport d'auditeur contenant une opinion non modifiée sur l'efficacité de son SCI (p. ex. Sec. 404 SOX). En principe,",
   ["ce rapport peut être jugé équivalent et le composant n'a pas à subir d'autres opérations d'audit",
    "ce rapport est sans valeur, car la NAS-CH 890 ne porte que sur l'existence",
    "le composant doit être audité une seconde fois selon la NAS-CH 890",
    "le réviseur des comptes consolidés doit exprimer une réserve"], 0,
   "Par. 71 : une opinion non modifiée sur l'existence ou l'efficacité du SCI, y compris selon une loi nationale comme la SOX, peut être considérée comme équivalente ; une vérification supplémentaire n'est généralement pas nécessaire.", es=True)
