# QCM expert — lot E1 : publications professionnelles, cadre conceptuel, ISQM-CH 1 et 2, ISA-CH 200 à 230 (rédaction propre, faits vérifiés dans le texte).
from qcm_lib import mc, vf

# ═════════ Publications professionnelles ═════════
mc('pp', '21', 'medium', "Dans les NA-CH, un ajout propre à la Suisse se reconnaît",
   ["à sa numérotation prolongée (p. ex. 1-1 ou A1-1) et à son surlignage en gris", "à sa numérotation prolongée (p. ex. 1-1 ou A1-1) et à son impression en italique",
    "à un astérisque placé devant le numéro du paragraphe", "à sa place dans une annexe séparée en fin de norme"], 0,
   "EXPERTsuisse reprend les normes de l'IAASB sans en changer le fond ; les compléments exigés par le droit suisse s'insèrent avec des numéros prolongés et sont mis en évidence en gris, pas en italique.", es=True)
mc('pp', '13', 'medium', "Pour l'audit d'informations financières historiques établies selon les principes déterminants de présentation des comptes, quelles normes composent les NA-CH ?",
   ["Les ISA-CH 200 à 799 et les NAS-CH 290 et 700", "Les ISA-CH 200 à 810 et toutes les NAS-CH",
    "Les ISA-CH 200 à 799, les NAS-CH 290 et 700 et l'ISRE-CH 2400", "Les seules ISA-CH 200 à 799, sans norme suisse indépendante"], 0,
   "Pour les autres audits d'informations financières historiques (référentiels spécifiques, éléments isolés, états résumés), ce sont les ISA-CH 800 à 810 ; les reviews relèvent des ISRE-CH, hors NA-CH.")
vf('pp', '62', 'easy', "Les NA-CH s'appliquent aussi au contrôle restreint, avec des procédures allégées.", False,
   "Le contrôle restreint (art. 727a ss CO) n'est pas un audit d'états financiers selon les publications professionnelles : il suit la NCR, édictée conjointement par EXPERTsuisse et FIDUCIAIRE | SUISSE.")
mc('pp', '59', 'hard', "Un audit volontaire a été mené uniquement selon les ISA de l'IAASB. Peut-on le présenter comme conforme aux NA-CH ?",
   ["Non, tant que les procédures complémentaires et les obligations de rapport propres aux ISA-CH et NAS-CH ne sont pas remplies",
    "Oui, puisque les NA-CH reprennent les ISA sans en changer le contenu",
    "Oui, si le rapport précise que l'audit suit des normes internationales",
    "Non, un audit volontaire ne peut jamais se référer aux NA-CH"], 0,
   "Les ajouts suisses doivent aussi être respectés. À l'inverse, un audit selon les NA-CH n'assure pas une conformité totale aux ISA, car les deux corps de normes n'évoluent pas au même rythme (par. 58). Les NA-CH valent pour les audits légaux comme volontaires (par. 53).")
mc('pp', '27', 'medium', "Quelle publication d'EXPERTsuisse passe par une procédure de consultation publique avant son adoption ?",
   ["Une norme suisse indépendante (NAS-CH), qui traite d'obligations découlant du droit suisse", "Une norme de l'IAASB reprise avec de petits ajouts suisses",
    "Une Recommandation d'audit (RA)", "Une norme de l'IAASB reprise sans changement important"], 0,
   "Pas de consultation pour une norme IAASB reprise sans changement important ou avec des ajouts mineurs ; les RA sont en général soumises directement au Bureau du Comité (par. 28).")
mc('pp', '70', 'medium', "Parmi les normes d'EXPERTsuisse, la mission de compilation d'informations financières relève",
   ["des services connexes (ISRS-CH 4410), qui ne débouchent sur aucune conclusion", "des missions d'assurance limitée (ISRE-CH 2410), qui débouchent sur une conclusion négative",
    "des autres missions d'assurance (ISAE-CH 3000), qui débouchent sur une conclusion", "des services connexes (ISRS-CH 4400), qui débouchent sur une assurance limitée"], 0,
   "Services connexes = procédures convenues (ISRS-CH 4400) et compilation (ISRS-CH 4410), sans conclusion du professionnel ; la review d'états financiers relève des ISRE-CH 2400 et 2410 (par. 68).", es=True)
mc('pp', '35', 'medium', "Une nouvelle norme d'EXPERTsuisse fixe une date d'entrée en vigueur future. Un cabinet veut l'appliquer dès maintenant. Est-ce possible ?",
   ["Oui, sauf si la norme l'exclut expressément", "Non, jamais avant la date d'entrée en vigueur",
    "Oui, mais seulement avec l'accord de l'ASR", "Seulement pour les mandats d'entités non cotées"], 0,
   "L'introduction de chaque norme indique sa date d'entrée en vigueur, son champ et ses éventuelles restrictions ; sans indication contraire, l'application anticipée est permise.")

# ═════════ Cadre conceptuel ═════════
mc('cadre', '25', 'hard', "Dans une mission d'assurance raisonnable, le praticien ne parvient pas à réunir des éléments probants suffisants et adéquats. Le mandant propose de passer à une assurance limitée. Selon le cadre conceptuel,",
   ["cette seule difficulté ne justifie pas le passage à une assurance limitée", "le passage est admis, car les éléments déjà réunis restent valables",
    "le passage est admis si le mandant le demande par écrit", "le passage est obligatoire pour éviter une conclusion modifiée"], 0,
   "Changer de type de mission après acceptation exige une justification objective (besoins des utilisateurs modifiés, malentendu sur la nature de la mission). Les éléments déjà réunis ne sont pas invalidés par un changement justifié, mais cela ne suffit pas à le justifier.")
mc('cadre', '41', 'medium', "Un état de fait sous-jacent qui ne convient pas à une mission d'assurance raisonnable",
   ["ne convient pas non plus à une mission d'assurance limitée", "convient toujours à une mission d'assurance limitée, moins exigeante",
    "convient à une mission d'assurance limitée si les critères sont publiés", "convient à une mission d'assurance limitée si le rapport est à usage restreint"], 0,
   "Le caractère adéquat de l'état de fait ne dépend pas du niveau d'assurance recherché, et il en va de même pour le caractère approprié des critères (par. 46).", es=True)
vf('cadre', '2', 'medium', "Le rapport d'un praticien peut affirmer que la mission a suivi le cadre conceptuel d'EXPERTsuisse.", False,
   "Le cadre conceptuel n'est pas une norme et ne fixe aucune exigence ; le rapport doit se référer aux normes applicables aux mandats.")
mc('cadre', '72', 'medium', "Lequel de ces risques ne fait PAS partie du risque lié à la mission au sens du cadre conceptuel ?",
   ["Le risque pour le praticien de pertes dues à un litige ou à une mauvaise presse", "Le risque que l'information contienne une anomalie significative",
    "Le risque que les procédures du praticien ne détectent pas une anomalie significative", "Le risque d'une conclusion inappropriée sur une information entachée d'anomalies significatives"], 0,
   "Le risque lié à la mission est celui d'une conclusion inappropriée ; il se décompose en risque inhérent, risque lié au contrôle et risque de non-détection (par. 74), mais exclut les risques d'affaires du praticien.")
mc('cadre', 'Ann3.3', 'hard', "Le praticien a lui-même évalué l'état de fait sous-jacent selon les critères retenus. La partie responsable ajoute ensuite une déclaration par laquelle elle assume la responsabilité de l'information. Quelle est la nature de la mission ?",
   ["Elle reste une mission directe", "Elle devient une mission d'attestation", "Elle devient une mission de services connexes", "Elle devient une mission d'assurance limitée"], 0,
   "Dès que le praticien a mesuré ou apprécié lui-même l'état de fait, la mission est directe ; une telle déclaration ne la transforme pas en mission d'attestation, où la partie qui mesure n'est jamais le praticien.")
mc('cadre', '19', 'medium', "Laquelle de ces missions n'est PAS réputée mission d'assurance au sens du cadre conceptuel, même si elle peut répondre à sa définition ?",
   ["Le témoignage du praticien dans une procédure judiciaire sur une question comptable ou fiscale", "La review d'états financiers intermédiaires",
    "L'examen d'un rapport de durabilité visant une assurance limitée", "Un rapport d'assurance sur l'efficacité de contrôles internes"], 0,
   "Sont exclus les témoignages en justice et, à des conditions cumulatives (avis accessoires, usage restreint, accord écrit, mission non présentée comme d'assurance), les avis professionnels donnés dans une mission plus large.")

# ═════════ ISQM-CH 1 ═════════
mc('isqm1', '34', 'medium', "Selon ISQM-CH 1, le cabinet obtient de tous ses membres tenus d'être indépendants une confirmation documentée de leur indépendance",
   ["au moins une fois par an", "au moins une fois tous les deux ans", "seulement lors de leur entrée au cabinet", "seulement lorsqu'une menace a été identifiée"], 0,
   "Réponse imposée à tout cabinet (par. 34(b)), en plus des réponses qu'il conçoit lui-même face à ses risques liés à la qualité.", es=True)
mc('isqm1', '34', 'medium', "Pour quelle mission ISQM-CH 1 impose-t-il dans tous les cas une revue de la qualité de la mission (EQR) ?",
   ["L'audit des états financiers d'une entité cotée", "Tout contrôle ordinaire d'une PME", "Toute mission dont les honoraires dépassent un seuil fixé par la norme", "Toute review d'états financiers"], 0,
   "Par. 34(f) : EQR pour les entités cotées, pour les missions où la loi ou la réglementation l'exige, et pour celles où le cabinet la juge nécessaire face à un risque lié à la qualité.")
mc('isqm1', '38', 'hard', "Dans ses activités de suivi, le cabinet inspecte des missions achevées et doit sélectionner, selon un cycle qu'il fixe lui-même,",
   ["au moins une mission terminée de chacun des associés responsables", "au moins une mission terminée de chacun des collaborateurs",
    "au moins une mission terminée de chaque associé, chaque année", "au moins 10 % des missions terminées de chacun des associés responsables"], 0,
   "La périodicité relève du cabinet : la norme n'impose ni inspection annuelle ni pourcentage. L'inspecteur ne doit pas avoir participé à la mission (39-1).", es=True)
mc('isqm1', '20', 'medium', "À qui ISQM-CH 1 demande-t-il de confier la responsabilité ultime du système de gestion de la qualité (avec l'obligation d'en répondre) ?",
   ["Au directeur général ou associé directeur (ou à l'organe collégial des associés)", "À l'associé responsable de chaque mission",
    "Au responsable de la conformité aux règles d'indépendance", "À la personne chargée du suivi et des mesures correctives"], 0,
   "La responsabilité opérationnelle (du système, de l'indépendance, du suivi) est attribuée séparément (par. 20(b)-(c)), avec une voie de communication directe vers les responsables ultimes (par. 22).")
mc('isqm1', '54', 'hard', "L'évaluation annuelle du système révèle des déficiences graves, mais non généralisées. Quelle conclusion les responsables ultimes peuvent-ils tirer au nom du cabinet ?",
   ["Le système fournit l'assurance raisonnable que ses objectifs sont atteints, sauf pour les éléments liés à ces déficiences",
    "Le système ne fournit pas l'assurance raisonnable que ses objectifs sont atteints",
    "Le système fournit l'assurance raisonnable sans restriction, puisque les déficiences ne sont pas généralisées",
    "Aucune conclusion n'est possible avant une inspection externe"], 0,
   "Trois conclusions possibles : assurance raisonnable ; assurance raisonnable sauf pour les éléments touchés par des déficiences graves non généralisées ; pas d'assurance raisonnable. Les deux dernières entraînent des mesures et communications (par. 55).")
mc('isqm1', '45', 'hard', "Une inspection interne révèle qu'une procédure requise a été omise dans un audit achevé et que le rapport émis pourrait être inapproprié. Que doit faire le cabinet ?",
   ["Agir pour se conformer aux normes et, si le rapport est inapproprié, en examiner les incidences, en envisageant un avis juridique",
    "Rien, la mission étant achevée et le rapport remis",
    "Retirer le rapport et en informer l'ASR dans tous les cas",
    "Noter le constat pour l'évaluation annuelle, sans mesure sur la mission"], 0,
   "Le cabinet traite la mission concernée ; en parallèle, il évalue la constatation pour savoir s'il existe une déficience de son système (par. 40).")
mc('isqm1', '16', 'medium', "Selon ISQM-CH 1, un « risque lié à la qualité » est un risque qui présente",
   ["une possibilité raisonnable de se concrétiser et une possibilité raisonnable de nuire à l'atteinte d'un objectif qualité",
    "une probabilité supérieure à 50 % de se concrétiser",
    "une possibilité raisonnable de se concrétiser, quel que soit son effet sur les objectifs qualité",
    "un effet significatif sur les états financiers d'un client"], 0,
   "Définition du par. 16(r) : deux conditions cumulatives ; l'effet négatif s'apprécie pour le risque pris seul ou combiné avec d'autres.")
vf('isqm1', '16', 'medium', "Selon ISQM-CH 1, un expert externe auquel l'auditeur fait appel fait partie de l'équipe affectée à la mission.", False,
   "Par. 16(f) : l'équipe réunit associés, collaborateurs et toute autre personne exécutant des procédures, mais pas les experts externes ni les auditeurs internes prêtant une assistance directe.")
vf('isqm1', 'A63-2', 'medium', "Les directives sur l'indépendance d'EXPERTsuisse règlent la rotation et le délai de viduité de tous les réviseurs clés, pas seulement de la personne qui dirige la révision.", True,
   "Ajout suisse A63-2 ; pour la personne qui dirige un contrôle ordinaire, l'art. 730a al. 2 CO fixe 7 ans au plus puis 3 ans d'interruption (A63-1).")

# ═════════ ISQM-CH 2 ═════════
mc('isqm2', '23', 'hard', "Le réviseur qualité apprend, alors que la revue a commencé, qu'une circonstance compromet sa qualification (p. ex. une menace pour son objectivité). Que doit-il faire ?",
   ["En aviser les personnes appropriées du cabinet et mettre fin à la revue", "Achever la revue en signalant la circonstance dans sa documentation",
    "En informer l'associé responsable et poursuivre si celui-ci l'accepte", "Refuser sa désignation, la revue n'étant pas encore signée"], 0,
   "Avant le début de la revue, il refuse sa désignation ; une fois la revue commencée, il y met fin. Le cabinet prend ensuite les mesures prévues par ses politiques (par. 22).")
mc('isqm2', '25', 'medium', "Dans l'audit d'états financiers, le réviseur qualité évalue notamment la base sur laquelle l'associé responsable",
   ["a conclu que les règles d'indépendance ont été respectées", "a fixé le budget d'heures de la mission",
    "a obtenu une confirmation externe de chaque solde bancaire", "a vérifié l'élection régulière de l'organe de révision"], 0,
   "Par. 25(d) ; il évalue aussi la participation suffisante de l'associé responsable (25(f)) et revoit les états financiers et le rapport, y compris les éléments clés de l'audit (25(g)).", es=True)
vf('isqm2', '9', 'medium', "Le réviseur qualité doit recueillir ses propres éléments probants pour fonder l'opinion d'audit.", False,
   "Il n'y est pas tenu : c'est l'équipe qui peut réunir des éléments complémentaires pour répondre à ses questions. La revue ne change rien aux responsabilités de l'associé responsable.")
mc('isqm2', '30', 'medium', "Laquelle de ces mentions n'est PAS exigée dans la documentation de la revue de la qualité de la mission ?",
   ["Le nombre d'heures consacrées à la revue", "Le nom du réviseur qualité et de ses assistants", "La date d'achèvement de la revue", "L'identification de la documentation de mission revue"], 0,
   "Exigé : noms, documentation revue, base de la conclusion d'achèvement, communications requises (par. 26–27) et date d'achèvement ; le tout compréhensible pour un professionnel expérimenté extérieur à la mission.")
mc('isqm2', '27', 'medium', "Après avoir constaté que les diligences d'ISQM-CH 2 sont respectées et que la revue est achevée, le réviseur qualité doit",
   ["en aviser l'associé responsable de la mission", "en aviser le conseil d'administration de l'entité", "cosigner le rapport de l'auditeur avec l'associé responsable", "en aviser l'autorité de surveillance (ASR)"], 0,
   "L'associé responsable ne peut dater le rapport qu'une fois la revue achevée (ISA-CH 220, par. 36).", es=True)

# ═════════ ISA-CH 200 ═════════
mc('isa200', '23', 'hard', "Dans une situation exceptionnelle, une procédure précise exigée par une ISA-CH serait inefficace pour atteindre son but. Que prévoit ISA-CH 200 ?",
   ["L'auditeur peut s'en écarter, mais doit mettre en œuvre des procédures alternatives qui atteignent le but de la diligence",
    "L'auditeur doit l'appliquer quand même, sinon il ne peut pas se référer aux NA-CH",
    "L'auditeur peut l'omettre sans autre mesure si le réviseur qualité l'approuve",
    "L'auditeur doit exprimer une opinion avec réserve"], 0,
   "L'écart n'est admis que dans des cas exceptionnels et avec des procédures alternatives ; ISA-CH 230 (par. 12) exige d'en documenter les raisons et les procédures retenues.")
mc('isa200', '12', 'hard', "Lorsque l'assurance raisonnable ne peut être obtenue et qu'une opinion avec réserve ne suffit pas à informer les utilisateurs, les NA-CH exigent que l'auditeur",
   ["formule une impossibilité d'exprimer une opinion ou se démette de la mission, si la loi le permet", "formule une opinion défavorable ou se démette de la mission, si la loi le permet",
    "formule une opinion avec réserve assortie d'un paragraphe d'observation", "formule une impossibilité d'exprimer une opinion, sans jamais pouvoir se démettre"], 0,
   "Le manque d'éléments probants mène à l'impossibilité d'exprimer une opinion (ou à la démission) ; l'opinion défavorable vise des anomalies avérées, significatives et généralisées, pas une limitation.", es=True)
vf('isa200', 'A1-4', 'medium', "Les NA-CH ne s'appliquent pas à l'audit d'une banque, qui est régi par une législation spéciale.", False,
   "Les NA-CH ne couvrent pas les particularités des branches (banques, assurances, caisses de pension…), mais elles doivent aussi être respectées dans ces audits, sauf disposition légale contraire.")
mc('isa200', 'A53', 'medium', "Pour un poste important, la seule procédure possible est coûteuse et longue, et il n'existe aucune procédure alternative. L'auditeur",
   ["ne peut invoquer ni le coût, ni le délai, ni la difficulté pour y renoncer", "peut y renoncer si le coût est disproportionné par rapport aux honoraires",
    "peut se contenter d'une déclaration écrite de la direction", "peut y renoncer s'il l'a annoncé dans la lettre de mission"], 0,
   "Difficulté, temps ou coût ne justifient ni l'omission d'une procédure sans alternative ni des éléments moins probants ; une bonne planification doit réserver le temps et les ressources nécessaires.")
vf('isa200', 'A57', 'hard', "La découverte ultérieure d'une anomalie significative dans des comptes audités prouve, à elle seule, que l'audit n'a pas été mené selon les NA-CH.", False,
   "Les limites inhérentes laissent un risque inévitable de non-détection ; l'audit se juge sur les procédures, les éléments probants et le rapport. Ces limites n'autorisent pas pour autant des éléments moins probants.")
mc('isa200', 'A47', 'medium', "Pour un niveau donné de risque d'audit, plus les risques d'anomalies significatives évalués sont élevés,",
   ["plus le risque de non-détection acceptable est faible et plus les éléments probants doivent être convaincants",
    "plus le risque de non-détection acceptable est élevé et plus les éléments probants doivent être convaincants",
    "plus le risque de non-détection acceptable est faible et moins les éléments probants doivent être nombreux",
    "plus le risque de non-détection acceptable est élevé et moins les éléments probants doivent être convaincants"], 0,
   "Relation inverse entre risques évalués et risque de non-détection accepté ; l'auditeur agit sur ce dernier par la nature, le calendrier et l'étendue de ses procédures.", es=True)

# ═════════ ISA-CH 210 ═════════
mc('isa210', '17', 'hard', "La direction exige de transformer l'audit en review ; l'auditeur refuse faute de motif raisonnable, et la direction ne le laisse pas poursuivre l'audit initial. Que doit faire l'auditeur ?",
   ["Se démettre si la loi le permet et examiner s'il doit en informer d'autres personnes (CA, propriétaires, autorités)",
    "Accepter la review, la demande de la direction étant déterminante",
    "Émettre un rapport d'audit avec une opinion défavorable",
    "Poursuivre l'audit sans l'accord de la direction"], 0,
   "Aucune modification des termes sans motif raisonnable (par. 14–15) ; si l'auditeur ne peut ni l'accepter ni continuer, il se démet quand c'est légalement possible et vérifie ses obligations de communication.")
mc('isa210', '8', 'medium', "La direction refuse de confirmer qu'elle reconnaît ses responsabilités pour l'établissement des états financiers. Sauf obligation légale, l'auditeur",
   ["s'en entretient avec elle et n'accepte pas la mission", "accepte la mission et exprime une opinion avec réserve",
    "accepte la mission et obtient la confirmation à la fin de l'audit", "accepte la mission si le référentiel comptable est acceptable"], 0,
   "Référentiel inacceptable (hors cas du par. 19) ou absence de la confirmation du par. 6(b) : pas d'acceptation, sauf si la loi impose l'audit.")
mc('isa210', '13', 'medium', "Pour un audit récurrent, ISA-CH 210 demande à l'auditeur d'apprécier si les circonstances exigent de réviser les termes de la mission et",
   ["s'il faut rappeler à l'entité les termes existants", "s'il faut faire confirmer son mandat par le CA chaque année",
    "s'il faut signer chaque année une nouvelle lettre de mission, dans tous les cas", "s'il faut obtenir l'accord de l'auditeur précédent"], 0,
   "Aucune nouvelle lettre de mission n'est exigée chaque année : l'auditeur juge si une révision des termes ou un simple rappel est nécessaire.", es=True)
mc('isa210', '16', 'medium', "Les termes d'une mission d'audit ont été modifiés pour un motif raisonnable. Que prévoit ISA-CH 210 ?",
   ["Les deux parties s'accordent sur les termes révisés et les mettent par écrit (lettre de mission ou autre accord)",
    "Un accord oral suffit, l'ancienne lettre de mission restant valable",
    "L'assemblée générale doit approuver les nouveaux termes",
    "La modification doit être décrite dans le rapport de l'auditeur"], 0,
   "Les nouveaux termes sont convenus et mis par écrit, comme lors de l'acceptation initiale (par. 10).")
vf('isa210', 'A25-1', 'medium', "En Suisse, mentionner les éléments clés de l'audit dans le rapport succinct est compatible avec le secret de révision, et il est recommandé de l'indiquer dans la lettre de mission.", True,
   "Ajout suisse : les éléments clés de l'audit portent sur le travail de l'auditeur et non directement sur les secrets d'affaires de l'entité (art. 730b al. 2 CO).")

# ═════════ ISA-CH 220 ═════════
mc('isa220', 'A56-1', 'hard', "Le nouvel organe de révision veut s'entretenir avec l'auditeur précédent avant d'accepter le mandat. En Suisse,",
   ["l'auditeur précédent ne peut répondre que s'il est délié du secret de révision avec l'accord exprès de l'entité auditée",
    "l'auditeur précédent doit répondre, ISA-CH 220 primant le secret de révision",
    "l'échange est libre entre réviseurs agréés",
    "l'échange n'est possible qu'avec l'autorisation de l'ASR"], 0,
   "Ajout suisse : le secret de révision (art. 730b al. 2 CO) empêche cet échange sans autorisation expresse de l'entité auditée.")
mc('isa220', '38', 'medium', "En cas de divergence d'opinions au sein de l'équipe ou avec le réviseur qualité, l'associé responsable ne peut pas dater son rapport",
   ["tant que la divergence n'est pas résolue", "tant que l'assemblée générale n'en a pas été informée",
    "tant que la divergence n'est pas résolue, sauf accord du client", "tant que l'autorité de surveillance n'a pas été consultée"], 0,
   "La divergence se traite selon les politiques du cabinet (par. 37) ; l'associé responsable vérifie aussi que les conclusions sont documentées et mises en œuvre.", es=True)
mc('isa220', '24', 'medium', "En cours d'audit, l'équipe découvre une information qui aurait conduit le cabinet à refuser la mission s'il l'avait connue plus tôt. Que fait l'associé responsable ?",
   ["Il la communique sans délai au cabinet pour que les mesures nécessaires soient prises", "Il termine l'audit et en tiendra compte l'an prochain lors du maintien",
    "Il se démet immédiatement sans en informer le cabinet", "Il la mentionne dans un paragraphe d'observation"], 0,
   "Le cabinet et l'associé décident ensemble des mesures ; ISQM-CH 1 (par. 34(d)) impose au cabinet des politiques pour ce cas.")
vf('isa220', '34', 'easy', "L'associé responsable doit relire, avant leur envoi, les communications écrites formelles adressées à la direction, au CA ou aux autorités de contrôle.", True,
   "Exigence expresse d'ISA-CH 220 ; elle complète la revue de la documentation, des états financiers et du rapport (par. 31–33).")
mc('isa220', '10', 'medium', "ISA-CH 220 (révisée) s'applique aux audits d'états financiers des périodes",
   ["ouvertes à compter du 15 décembre 2024", "clôturées à compter du 15 décembre 2024", "ouvertes à compter du 15 décembre 2022", "clôturées à compter du 15 décembre 2026"], 0,
   "À ne pas confondre avec ISA-CH 200 et 210, applicables aux périodes clôturées à compter du 15 décembre 2022.", es=True)
mc('isa220', '15', 'medium', "L'associé responsable confie au chef de mission la supervision courante et une partie des revues. Quelle affirmation est correcte ?",
   ["Il garde la responsabilité globale de la qualité et doit diriger, superviser et revoir les travaux confiés",
    "La responsabilité de la qualité passe au chef de mission pour les tâches confiées",
    "Il est dispensé de revoir les travaux confiés si le chef de mission est expérimenté",
    "La délégation doit être approuvée par le réviseur qualité"], 0,
   "La délégation est permise quand la norme dit « assumer la responsabilité de… » (par. 9), mais la responsabilité ultime reste à l'associé responsable.")
mc('isa220', '27', 'medium', "L'associé responsable constate que l'équipe n'a pas les compétences informatiques requises par la mission. Que doit-il faire ?",
   ["Prendre les mesures adéquates, notamment demander des ressources additionnelles ou alternatives aux personnes concernées",
    "Poursuivre avec l'équipe existante et le signaler dans le rapport",
    "Renoncer aux procédures informatiques prévues",
    "Se démettre immédiatement de la mission"], 0,
   "Il doit d'abord déterminer si les ressources sont suffisantes et appropriées (par. 25–26) et, si ce n'est pas le cas, agir pour les obtenir.")

# ═════════ ISA-CH 230 ═════════
mc('isa230', 'A22', 'hard', "Pendant la mise en forme finale du dossier, après la date du rapport, laquelle de ces opérations est admise ?",
   ["Détruire des documents obsolètes remplacés par leur version définitive", "Mettre en œuvre une procédure omise et en tirer une nouvelle conclusion",
    "Changer une conclusion du dossier sans en documenter la raison", "Classer une confirmation reçue après la date du rapport comme si elle l'avait été avant"], 0,
   "La mise en forme finale est purement administrative (tri, classement, références croisées, élimination de versions dépassées, éléments obtenus et discutés avant la date du rapport) ; une fois terminée, plus aucune suppression avant la fin de la conservation (par. 15).")
mc('isa230', '9', 'medium', "Pour décrire dans le dossier les procédures réalisées, l'auditeur mentionne notamment qui a revu les travaux d'audit,",
   ["ainsi que la date et la portée de cette revue", "ainsi que la date de cette revue, mais pas sa portée", "par un visa apposé sur chaque papier de travail", "ainsi que le nombre d'heures consacrées à la revue"], 0,
   "Il indique aussi les caractéristiques des éléments vérifiés et qui a fait les travaux, et quand ; la trace de revue n'a pas à figurer sur chaque papier de travail (A13).", es=True)
mc('isa230', '13', 'medium', "Dans des circonstances exceptionnelles, l'auditeur réalise une procédure supplémentaire après la date de son rapport. Que doit-il consigner ?",
   ["Les circonstances, les procédures, éléments probants et conclusions avec leur effet sur le rapport, et qui a modifié et revu le dossier, et quand",
    "Rien, le dossier étant clos à la date du rapport",
    "Seulement la nouvelle conclusion, dans le rapport de l'auditeur",
    "Seulement le nom de la personne qui a réalisé la procédure"], 0,
   "Exigence propre à ce cas ; les autres modifications après la mise en forme finale doivent aussi être motivées et datées, avec leurs auteurs et réviseurs (par. 16).")
mc('isa230', '11', 'medium', "L'auditeur a relevé une information qui contredit sa conclusion finale sur un point important. Que demande ISA-CH 230 ?",
   ["Consigner comment il a résolu cette contradiction", "Consigner uniquement la conclusion finale retenue",
    "Mentionner l'incohérence dans le rapport de l'auditeur", "Retirer la pièce contradictoire du dossier"], 0,
   "Le dossier doit montrer comment la contradiction a été levée, pas seulement la conclusion ; retirer la pièce irait à l'encontre de cette exigence.")
vf('isa230', 'A16', 'medium', "Lorsque l'associé responsable réalise seul tout l'audit d'une petite entité, sa documentation doit quand même être compréhensible pour un auditeur expérimenté extérieur à la mission.", True,
   "La documentation est moins étendue (pas d'instructions ni de traces de supervision d'équipe), mais l'exigence du par. 8 demeure, notamment en vue d'un contrôle par un tiers.")
vf('isa230', 'A7', 'medium', "L'auditeur doit documenter séparément, par une liste de contrôle, le respect de chaque disposition des NA-CH.", False,
   "Ce n'est ni nécessaire ni possible : le dossier démontre déjà la conformité (p. ex. le programme de travail prouve la planification, la lettre de mission signée l'accord sur les termes).")
