# QCM expert NA-CH — partie C (725 ss CO, fin d'audit, rapports) + MSA.
from qcm_lib import mc, vf

# ── NAS-CH 290 ──
mc('nas290', '10', 'medium', "En cas de menace d'insolvabilité (art. 725 CO), quelle obligation directe d'agir la loi impose-t-elle à l'organe de révision ?",
   ["Aucune : c'est le CA qui surveille la solvabilité et prend les mesures", "Aviser immédiatement le tribunal", "Convoquer l'AG dans les 30 jours", "Établir un plan de trésorerie"], 0,
   "Par. 9–10 : le CA surveille la solvabilité ; l'art. 725 CO ne prévoit pas d'obligation directe pour l'organe de révision.", es=True)
mc('nas290', '11', 'hard', "Capital-actions 1'000 ; réserve légale issue du capital 300 ; réserve légale issue du bénéfice 100 (société non holding). Fonds propres selon le bilan : 600. Y a-t-il perte de capital (art. 725a CO) ?",
   ["Oui : la valeur de référence est 700 (moitié de 1'400) et les fonds propres de 600 sont inférieurs",
    "Non : les fonds propres sont positifs", "Non : la référence est 500 (moitié du capital seul) et 600 > 500", "Oui, parce que les fonds propres sont inférieurs au capital-actions"], 0,
   "Fonds propres protégés = capital + réserves légales (capital et bénéfice) dans la limite cumulée de 50 % du capital (20 % holding) : 1'000 + 400 = 1'400 ; référence = 700. Fonds propres 600 ≥ 0 mais < 700 → perte de capital.")
mc('nas290', '15', 'hard', "Une SA sans organe de révision (opting-out) présente une perte de capital dans ses derniers comptes. Que prévoit la loi ?",
   ["Les comptes doivent subir un contrôle restreint par un réviseur agréé désigné par le CA avant leur approbation, sauf demande de sursis concordataire",
    "Rien, l'opting-out dispense de tout contrôle", "L'AG doit élire un organe de révision pour 3 ans", "Le CA doit aviser le juge"], 0,
   "Par. 15 et A6 (art. 725a al. 2–3 CO) : le réviseur désigné n'est pas un organe ; le contrôle se fait selon le droit du mandat.", es=True)
mc('nas290', '18', 'hard', "Le CA craint un surendettement. Le bilan intermédiaire aux valeurs d'exploitation ne montre pas de surendettement et la continuité est assurée. Faut-il aussi un bilan aux valeurs de liquidation ?",
   ["Non, on peut y renoncer ; et il n'y a pas d'avis au tribunal", "Oui, toujours les deux", "Oui, mais seulement si l'organe de révision le demande", "Non, mais il faut aviser le tribunal par précaution"], 0,
   "Par. 17–18 (art. 725b al. 1 CO) : on examine d'abord la continuité ; sans surendettement aux valeurs d'exploitation, le bilan aux valeurs de liquidation n'est pas nécessaire.")
mc('nas290', '21', 'hard', "Le CA d'une société surendettée peut renoncer à aviser le tribunal",
   ["si des créanciers acceptent une postposition dans la mesure du surendettement, ou s'il existe des raisons sérieuses de supprimer le surendettement au plus dans les 90 jours suivant l'établissement des comptes intermédiaires",
    "s'il présente un budget bénéficiaire pour l'exercice suivant", "si l'organe de révision n'émet pas de réserve", "pendant 6 mois, le temps de trouver un repreneur"], 0,
   "Par. 21 (art. 725b al. 4 CO) : postposition, ou assainissement dans les 90 jours sans compromettre davantage les créances.", es=True)
mc('nas290', '25', 'medium', "Quand l'organe de révision doit-il aviser lui-même le tribunal (à titre subsidiaire) ?",
   ["Si le surendettement est manifeste et que le CA omet l'avis après un rappel infructueux (art. 728c al. 3 CO)", "Dès qu'il constate une perte de capital", "Dès que la société est menacée d'insolvabilité", "Jamais : seul le CA peut aviser le tribunal"], 0,
   "Par. 24–25 : rappel avec délai raisonnable, puis avis subsidiaire si le surendettement est manifeste.")
vf('nas290', '26', 'medium', "Pour échapper à son devoir d'aviser le tribunal à titre subsidiaire, l'organe de révision peut démissionner.", False,
   "Par. 26 : il ne peut pas s'y soustraire en mettant fin à son mandat ; le CA ne peut pas non plus l'écarter par une révocation ou un opting-out (par. 27).")
vf('nas290', '14', 'hard', "Si le CA ne prend aucune mesure face à une perte de capital, l'organe de révision doit convoquer l'AG à titre subsidiaire (art. 699 al. 1 CO).", False,
   "Par. 13–14 : ce n'est pas un cas de convocation subsidiaire ; l'organe de révision signale la violation de la loi (art. 728c al. 2 CO, NAS-CH 700 par. 45-2).")
mc('nas290', '28', 'medium', "L'AG peut-elle révoquer l'organe de révision à tout moment ?",
   ["Non, seulement pour de justes motifs (art. 730a al. 4 CO)", "Oui, sans motif", "Oui, avec l'accord du CA", "Non, jamais avant la fin de son mandat"], 0,
   "Par. 28 ; les motifs de la révocation doivent figurer dans l'annexe (MSA I.2.10.5).")

# ── ISA-CH 560 ──
mc('isa560', '7', 'easy', "Les procédures sur les événements postérieurs doivent couvrir la période",
   ["entre la date des états financiers et la date du rapport d'audit (ou une date aussi proche que possible)", "entre la date du rapport et l'assemblée générale", "des trois mois suivant la clôture", "de l'exercice suivant entier"], 0,
   "Par. 6–7 : procédures actives jusqu'à la date du rapport.")
mc('isa560', '10', 'medium', "Après la date du rapport mais avant la publication des états financiers, l'auditeur",
   ["n'est pas tenu de faire des procédures, mais s'il apprend un fait qui l'aurait conduit à amender son rapport, il en discute avec la direction et détermine si les EF doivent être modifiés",
    "doit poursuivre ses procédures actives jusqu'à la publication", "ne peut plus rien faire", "doit retirer son rapport"], 0,
   "Par. 10–13.")
mc('isa560', '17-1', 'hard', "Un fait important est connu de l'organe de révision après l'achèvement de l'audit mais avant l'AG, et les comptes ne peuvent plus être modifiés. Selon l'ajout suisse, il doit",
   ["veiller à ce que le CA commente ce fait de façon appropriée dans le rapport annuel et/ou lors de l'AG", "émettre un nouveau rapport avec opinion défavorable", "informer directement les actionnaires par lettre", "ne rien faire"], 0,
   "Ajout suisse 17-1.", es=True)

# ── ISA-CH 570 ──
mc('isa570', '13', 'easy', "Sur quelle période minimale l'évaluation de la continuité d'exploitation porte-t-elle ?",
   ["Au moins 12 mois à compter de la date des états financiers", "6 mois à compter de la date du rapport", "Jusqu'à l'AG", "3 ans"], 0,
   "Par. 13 (période retenue par la direction, au moins 12 mois après la date des EF selon le référentiel).", es=True)
mc('isa570', '22', 'medium', "Il existe une incertitude significative sur la continuité, correctement présentée dans l'annexe. L'opinion est",
   ["non modifiée, avec une section distincte « Incertitude significative relative à la continuité d'exploitation »", "avec réserve", "défavorable", "une impossibilité d'exprimer une opinion"], 0,
   "Par. 22 ; si l'information est inadéquate → réserve ou opinion défavorable (par. 23).")
mc('isa570', '21', 'hard', "Les comptes sont établis sur la base de la continuité alors que l'auditeur juge ce principe inapproprié. Il exprime",
   ["une opinion défavorable", "une opinion avec réserve", "une opinion non modifiée avec paragraphe d'observation", "une impossibilité d'exprimer une opinion"], 0,
   "Par. 21.")
mc('isa570', 'A27-1', 'hard', "Selon le CO, si la cessation de l'activité est envisagée ou inévitable dans les douze mois qui suivent la date du bilan, les comptes sont établis",
   ["sur la base des valeurs de liquidation pour les parties concernées (art. 958a al. 2 CO)", "selon les valeurs d'exploitation, avec mention dans l'annexe", "selon les IFRS", "sans changement, le CO ne prévoit rien"], 0,
   "Ajout suisse A27-1.", es=True)
vf('isa570', '6-1', 'medium', "En Suisse, ISA-CH 570 renvoie à NAS-CH 290 pour les obligations liées à la perte de capital et au surendettement (art. 725 ss CO).", True,
   "Ajout suisse 6-1.")

# ── ISA-CH 580 ──
mc('isa580', '14', 'medium', "La date des déclarations écrites doit être",
   ["aussi proche que possible de la date du rapport, mais pas postérieure", "la date de clôture de l'exercice", "la date de l'assemblée générale", "au plus tard 60 jours après le rapport"], 0,
   "Par. 14.", es=True)
mc('isa580', '20', 'hard', "La direction refuse de fournir les déclarations écrites sur ses responsabilités (par. 10–11). Conséquence ?",
   ["Impossibilité d'exprimer une opinion", "Opinion avec réserve", "Paragraphe d'observation", "Aucune si les autres éléments probants sont suffisants"], 0,
   "Par. 20 : même conséquence si l'auditeur doute à ce point de l'intégrité de la direction que ces déclarations ne sont pas fiables.")
vf('isa580', '4', 'easy', "Des déclarations écrites fiables suffisent à elles seules à couvrir les points dont elles traitent.", False,
   "Par. 4 : elles sont nécessaires mais ne constituent pas en elles-mêmes des éléments probants suffisants et appropriés.")
mc('isa580', '11-1', 'medium', "Sur quelle base légale suisse repose l'obligation de la direction de fournir à l'organe de révision tous les documents et renseignements ?",
   ["Art. 730b al. 1 CO", "Art. 958 al. 3 CO", "Art. 725b CO", "Art. 963 CO"], 0,
   "Ajout suisse 11-1 ; voir aussi 8-1 (art. 716a CO, responsabilités du CA) et 9-1 (signature du rapport de gestion).")

# ── ISA-CH 700 ──
mc('isa700', '1-1', 'easy', "Quelle norme régit le rapport de l'auditeur dans un contrôle ordinaire suisse ?",
   ["NAS-CH 700", "ISA-CH 700", "ISA-CH 800", "NAS-CH 890"], 0,
   "Ajout suisse 1-1 : ISA-CH 700 s'applique aux audits qui ne sont pas des contrôles ordinaires (p. ex. audits volontaires).", es=True)
mc('isa700', '23', 'easy', "Quelle est la première section du rapport de l'auditeur ?",
   ["« Opinion d'audit »", "« Fondement de l'opinion »", "« Responsabilités de la direction »", "« Éléments clés de l'audit »"], 0,
   "Par. 23 : l'opinion vient en premier, suivie du fondement de l'opinion.")
mc('isa700', '1-1', 'medium', "Pour un audit volontaire d'états financiers (mandat), la communication des éléments clés de l'audit (ISA-CH 701) est",
   ["en général non obligatoire", "toujours obligatoire", "interdite", "obligatoire si les comptes sont en RPC"], 0,
   "Ajout suisse 1-1 ; elle est obligatoire pour les entités cotées (par. 30).")
mc('isa700', '51-2', 'hard', "Dans quel cas peut-il être judicieux que le rapport se réfère aussi aux ISA (et pas seulement aux NA-CH) ?",
   ["Comptes établis selon les IFRS pour un cercle d'utilisateurs internationaux", "Comptes établis selon le CO pour une PME familiale", "Contrôle restreint", "Comptes intermédiaires pour un dividende"], 0,
   "Ajouts suisses 51-1 à 51-3 (idem pour US GAAP).")

# ── NAS-CH 700 ──
mc('nas700', '45-1', 'medium', "Lequel de ces éléments ne figure PAS dans le rapport succinct du contrôle ordinaire selon l'art. 728b al. 2 CO ?",
   ["Une opinion sur l'efficacité du système de contrôle interne", "Des indications sur la personne qui a dirigé la révision et ses qualifications", "Une opinion sur la conformité de la proposition d'emploi du bénéfice", "Une recommandation d'approuver ou de refuser les comptes"], 0,
   "Par. 45-1 : le rapport se prononce sur l'EXISTENCE du SCI, pas sur son efficacité ; plus les informations sur l'indépendance (28-1 ss).")
mc('nas700', '45-7', 'hard', "L'organe de révision exprime une opinion AVEC RÉSERVE sur les comptes annuels. Que recommande-t-il en général à l'AG ?",
   ["Il peut tout de même recommander l'approbation, en la justifiant", "Il doit recommander le refus", "Il ne fait aucune recommandation", "Il recommande le renvoi au CA"], 0,
   "Par. 45-7 et A61-4 : réserve → approbation possible avec justification ; opinion défavorable → refus (sauf exception) ; impossibilité → en général refus.", es=True)
mc('nas700', '45-7', 'hard', "En cas d'opinion défavorable sur les comptes annuels, l'organe de révision recommande en principe",
   ["le refus des comptes, pour qu'ils soient corrigés par le CA", "leur approbation avec réserve", "leur approbation sous condition", "la dissolution de la société"], 0,
   "Par. 45-7.")
mc('nas700', '45-8', 'hard', "Une recommandation d'approbation sous condition est-elle possible ?",
   ["Oui, dans des cas exceptionnels, avec une condition simple et clairement décrite ; si elle n'est pas remplie, le refus doit être recommandé", "Non, jamais", "Oui, chaque fois qu'il y a une réserve", "Oui, si le CA le demande"], 0,
   "Par. 45-8 (exemple : demande de prolongation d'une concession déposée avant l'AG).")
mc('nas700', '24-2', 'hard', "Comptes conformes à la loi suisse et aux statuts, sans prétendre à l'image fidèle : comment l'opinion est-elle formulée ?",
   ["« Selon notre appréciation, [les états financiers] sont conformes à la loi suisse et aux statuts »", "« …donnent une image fidèle du patrimoine, de la situation financière et des résultats »", "« …ne contiennent pas d'anomalies significatives »", "« …sont conformes aux Swiss GAAP RPC »"], 0,
   "Ajout suisse 24-2.", es=True)
mc('nas700', '45-9', 'medium', "Comment l'organe de révision rapporte-t-il les violations de la loi, des statuts ou du règlement d'organisation (art. 728c CO) ?",
   ["En deux étapes : avertissement écrit au CA, puis information de l'AG si elles sont graves ou si le CA ne prend pas de mesures adéquates", "Directement à l'AG dans tous les cas", "Au registre du commerce", "Uniquement oralement au président du CA"], 0,
   "Par. 45-9 et 45-10 (art. 728c al. 1 et 2 CO).")
mc('nas700', '28-3', 'hard', "L'auditeur a violé une exigence d'indépendance pendant l'exercice (violation non manifestement insignifiante), puis l'a corrigée. Que doit-il faire dans le rapport à l'AG ?",
   ["Présenter la violation et les mesures prises pour rétablir l'indépendance", "Rien, puisque la situation est rétablie", "Renoncer à signer le rapport", "En informer uniquement le CA"], 0,
   "Ajout suisse 28-3.")
vf('nas700', '45-12', 'medium', "Un rapport de révision sans constatation de violation de la loi prouve que la gestion du CA est conforme à la loi.", False,
   "Par. 45-11 et 45-12 : l'audit porte sur les comptes ; on ne peut pas en déduire la légalité de toute la gestion.")
mc('nas700', 'A34-2', 'medium', "Quelle disposition impose des exigences d'indépendance supplémentaires pour l'audit des sociétés d'intérêt public ?",
   ["Art. 11 LSR", "Art. 728 CO", "Art. 727a CO", "Art. 959c CO"], 0,
   "Ajout suisse A34-2.")

# ── ISA-CH 701 ──
mc('isa701', '10', 'medium', "Comment l'auditeur sélectionne-t-il les éléments clés de l'audit (KAM) ?",
   ["Parmi les points communiqués au gouvernement d'entreprise, ceux qui ont nécessité une attention importante, puis les plus importants d'entre eux", "Parmi les comptes les plus élevés du bilan", "Selon la liste fixée par l'ASR", "Parmi les points choisis par la direction"], 0,
   "Par. 9–10 : le raisonnement en entonnoir.")
mc('isa701', '15', 'hard', "Une incertitude significative sur la continuité d'exploitation est-elle décrite dans la section des KAM ?",
   ["Non : c'est par nature un KAM, mais elle est présentée dans sa section propre (ISA-CH 570), avec un renvoi", "Oui, à la place de la section dédiée", "Oui, en plus d'une opinion avec réserve", "Non, elle n'est jamais mentionnée"], 0,
   "Par. 15 : même règle pour un point donnant lieu à une opinion modifiée.", es=True)
mc('isa701', '14', 'hard', "Dans quel cas l'auditeur peut-il ne pas décrire un KAM dans son rapport ?",
   ["Si la loi l'interdit, ou, très rarement, si les conséquences négatives de la communication dépassent l'intérêt public", "Si la direction le demande", "Si le KAM concerne un litige", "Si le KAM a déjà été décrit l'an dernier"], 0,
   "Par. 14.")

# ── ISA-CH 705 ──
mc('isa705', '7', 'medium', "Anomalies significatives NON généralisées dans les états financiers : quelle opinion ?",
   ["Avec réserve", "Défavorable", "Impossibilité d'exprimer une opinion", "Non modifiée avec paragraphe d'observation"], 0,
   "Par. 7 ; si les anomalies sont significatives ET généralisées → opinion défavorable (par. 8).")
mc('isa705', '9', 'medium', "Impossibilité de recueillir des éléments probants suffisants, avec des incidences possibles significatives ET généralisées : quelle opinion ?",
   ["Impossibilité d'exprimer une opinion", "Défavorable", "Avec réserve", "Non modifiée"], 0,
   "Par. 9 ; si les incidences possibles ne sont pas généralisées → réserve.", es=True)
mc('isa705', 'A15-1', 'medium', "Dans un audit prescrit par la loi, l'organe de révision qui démissionne doit",
   ["indiquer les motifs de sa démission au conseil d'administration (art. 730a al. 3 CO)", "publier ses motifs dans la FOSC", "obtenir l'accord de l'AG", "informer l'ASR dans tous les cas"], 0,
   "Ajout suisse A15-1 ; le CA en informe la prochaine AG.")
mc('isa705', '13', 'hard', "Après acceptation, la direction impose une limitation dont les incidences possibles sont significatives et généralisées. Si l'auditeur ne peut pas démissionner (audit légal en cours), il",
   ["formule une impossibilité d'exprimer une opinion", "émet une opinion défavorable", "émet une opinion avec réserve", "ajoute un paragraphe d'observation"], 0,
   "Par. 11–13 : demander la levée de la limitation, informer le gouvernement d'entreprise, puis démissionner si c'est possible ou formuler une impossibilité d'opinion.")
vf('isa705', '15-1', 'easy', "En Suisse, une opinion modifiée peut avoir des conséquences sur la recommandation d'approuver les comptes.", True,
   "Ajout suisse 15-1 (voir NAS-CH 700 par. 45-6 à 45-8).")

# ── ISA-CH 706 ──
mc('isa706', '8', 'medium', "Un paragraphe d'observation porte sur",
   ["un point présenté dans les états financiers, essentiel à leur compréhension", "un point non présenté dans les états financiers", "une anomalie non corrigée", "une limitation de l'étendue des travaux"], 0,
   "Par. 8 ; un point hors des EF relève du paragraphe relatif à d'autres points (par. 10). Ni l'un ni l'autre ne modifie l'opinion.", es=True)
mc('isa706', 'A16-1', 'hard', "En contrôle ordinaire, où mentionne-t-on l'existence d'une perte de capital ou d'un surendettement (art. 725a/725b CO) ?",
   ["Dans la section « Rapport sur les autres obligations légales et réglementaires »", "Dans la section « Éléments clés de l'audit » obligatoirement", "Dans la lettre de mission", "Nulle part si l'annexe en parle"], 0,
   "Ajout suisse A16-1 (voir aussi NAS-CH 290).")
mc('isa706', '10', 'medium', "L'auditeur veut signaler que l'audit de l'exercice précédent a été réalisé par un autre auditeur. Il utilise",
   ["un paragraphe relatif à d'autres points", "un paragraphe d'observation", "une réserve", "un élément clé de l'audit"], 0,
   "Par. 10 et ISA-CH 710 par. 13.")

# ── ISA-CH 710 ──
mc('isa710', '2-1', 'easy', "Les comptes annuels selon le CO contiennent les chiffres de l'exercice précédent (art. 958d al. 2 CO). Cela correspond à quelle approche d'ISA-CH 710 ?",
   ["Les chiffres correspondants", "Les états financiers comparatifs", "Aucune des deux", "Les deux à la fois"], 0,
   "Ajout suisse 2-1 (2-2 : aussi en RPC et IFRS).", es=True)
mc('isa710', '10', 'medium', "Avec l'approche des chiffres correspondants, l'opinion de l'auditeur",
   ["ne se réfère pas aux chiffres correspondants, sauf cas particuliers (problème non résolu, anomalie, période non auditée…)", "porte sur les deux exercices", "porte uniquement sur l'exercice précédent", "doit contenir une réserve sur les chiffres précédents"], 0,
   "Par. 10 (exceptions aux par. 11, 12 et 14).")
mc('isa710', '14', 'medium', "Les états financiers de l'exercice précédent n'ont pas été audités. L'auditeur",
   ["l'indique dans un paragraphe relatif à d'autres points, sans être dispensé de vérifier les soldes d'ouverture", "émet une réserve", "ne dit rien", "refuse la mission"], 0,
   "Par. 14.")

# ── ISA-CH 720 ──
mc('isa720', '1-1', 'easy', "En Suisse, à quoi correspondent les « autres informations » d'ISA-CH 720 ?",
   ["Au rapport annuel (art. 961 CO), partie du rapport de gestion", "À l'annexe aux comptes annuels", "À la lettre de mission", "Au rapport détaillé au CA"], 0,
   "Ajout suisse 1-1.", es=True)
mc('isa720', '14', 'medium', "En lisant les autres informations, l'auditeur doit notamment apprécier",
   ["s'il existe une incohérence significative avec les états financiers ou avec la connaissance acquise lors de l'audit", "si le rapport annuel est bien rédigé", "si les objectifs stratégiques sont réalistes", "l'efficacité du contrôle interne"], 0,
   "Par. 14–15.")
vf('isa720', '22-2', 'hard', "En décrivant dans son rapport une anomalie significative non corrigée des autres informations, l'auditeur doit respecter le secret de révision et le secret des affaires.", True,
   "Ajout suisse 22-2 (art. 730b al. 2 CO, art. 321 et 162 CP).")

# ── ISA-CH 800 / 805 / 810 ──
mc('isa800', '14', 'medium', "Le rapport sur des états financiers établis selon un référentiel à caractère spécifique (p. ex. bases fiscales) doit comprendre",
   ["un paragraphe d'observation sur le référentiel et le fait que les EF peuvent ne pas convenir à d'autres fins", "une opinion avec réserve", "une section KAM", "une recommandation d'approbation"], 0,
   "Par. 14.", es=True)
vf('isa800', '8', 'medium', "Avant d'accepter un audit selon ISA-CH 800, l'auditeur doit déterminer si le référentiel appliqué est acceptable.", True, "Par. 8.")
mc('isa805', '15', 'hard', "L'auditeur exprime une opinion défavorable sur le jeu complet d'états financiers. Peut-il inclure, dans le même rapport, une opinion non modifiée sur un élément spécifique (ISA-CH 805) ?",
   ["Non, ISA-CH 705 ne le permet pas dans un même rapport", "Oui, toujours", "Oui, si l'élément n'est pas concerné par l'anomalie", "Oui, avec un paragraphe d'observation"], 0,
   "Par. 15–16 (une opinion séparée n'est possible que dans des conditions strictes).")
mc('isa805', '7', 'medium', "ISA-CH 805 s'applique à l'audit",
   ["d'un seul état financier ou d'un élément, compte ou rubrique d'un état financier", "des comptes consolidés", "des comptes intermédiaires", "des états financiers résumés"], 0,
   "Toutes les NA-CH pertinentes restent applicables, adaptées aux circonstances (par. 7).")
mc('isa810', '5', 'medium', "L'auditeur peut accepter une mission de rapport sur des états financiers résumés",
   ["seulement s'il a été nommé pour auditer les états financiers dont ils sont extraits", "s'il a fait une review des EF complets", "dans tous les cas", "seulement pour des entités cotées"], 0,
   "Par. 5.", es=True)

# ═══════════ MSA (Manuel suisse d'audit — contrôle ordinaire) ═══════════
mc('msa1', 'I.2.5.3', 'medium', "À quelles conditions une société peut-elle renoncer au contrôle restreint (opting-out) ?",
   ["Elle n'est soumise qu'au contrôle restreint, a au plus 10 emplois à plein temps en moyenne annuelle et a le consentement de tous les actionnaires", "Elle a moins de 50 collaborateurs et l'accord du CA", "Son bilan est inférieur à 20 millions", "Elle n'a jamais distribué de dividende"], 0,
   "Art. 727a al. 2 CO.", es=True)
vf('msa1', 'I.2.5.3', 'hard', "Une société ayant fait un opting-out n'a plus besoin d'un réviseur pour une réduction de capital.", False,
   "L'opting-out ne vise que le contrôle des comptes annuels et de l'emploi du bénéfice ; les contrôles spéciaux légaux (augmentation ou réduction de capital, fusion…) restent obligatoires.")
mc('msa1', 'I.2.5.1', 'medium', "Une SA doit se soumettre au contrôle ordinaire si, notamment, deux des trois valeurs suivantes sont dépassées au cours de deux exercices consécutifs :",
   ["total du bilan 20 millions, chiffre d'affaires 40 millions, 250 emplois à plein temps", "total du bilan 10 millions, chiffre d'affaires 20 millions, 50 emplois", "total du bilan 40 millions, chiffre d'affaires 80 millions, 500 emplois", "capital 1 million, chiffre d'affaires 10 millions, 100 emplois"], 0,
   "Art. 727 al. 1 ch. 2 CO (s'y ajoutent les sociétés ouvertes au public et celles qui doivent consolider).", es=True)
mc('msa1', 'I.2.10.1', 'easy', "Pour quelle durée l'organe de révision est-il élu ?",
   ["Un à trois exercices ; son mandat prend fin avec l'approbation des derniers comptes annuels", "Cinq ans", "Indéfiniment", "Un exercice, renouvelable deux fois"], 0,
   "Art. 730a al. 1 CO ; le mandat peut être reconduit sans limite, mais le réviseur responsable change au plus tard après 7 ans.")
mc('msa1', 'I.2.10.2', 'medium', "De combien de manières le mandat de l'organe de révision peut-il prendre fin ?",
   ["Quatre : fin de la durée de fonction, démission, révocation par l'AG, révocation par le juge", "Deux : fin de la durée ou démission", "Trois : démission, faillite, décès", "Une seule : décision de l'AG"], 0,
   "MSA I.2.10.2 (art. 730a al. 1, 3 et 4 CO ; art. 731b al. 3 CO).")
mc('msa1', 'I.2.13.3', 'easy', "Qui peut effectuer un contrôle ordinaire d'une société non ouverte au public ?",
   ["Un expert-réviseur agréé", "Un réviseur agréé", "Tout expert-comptable", "Une fiduciaire inscrite au registre du commerce"], 0,
   "Art. 727b al. 2 CO ; les sociétés ouvertes au public exigent une entreprise de révision soumise à la surveillance de l'État (al. 1).", es=True)
mc('msa1', 'I.2.10.5', 'hard', "L'AG révoque l'organe de révision pour de justes motifs. Où ces motifs doivent-ils être publiés ?",
   ["Dans l'annexe aux états financiers (art. 959c al. 2 ch. 14 CO)", "Dans la FOSC", "Dans le rapport détaillé", "Nulle part"], 0,
   "MSA I.2.10.5.")
mc('msa1', 'I.2.7.6', 'hard', "Une association doit soumettre sa comptabilité au contrôle ordinaire si, au cours de deux exercices successifs, deux des valeurs suivantes sont dépassées :",
   ["total du bilan 10 millions, chiffre d'affaires 20 millions, 50 emplois à plein temps", "20 millions, 40 millions, 250 emplois (comme la SA)", "5 millions, 10 millions, 25 emplois", "aucune : une association n'est jamais révisée"], 0,
   "Art. 69b al. 2 CC ; ces seuils n'ont pas été alignés sur ceux de l'art. 727 CO (MSA I.2.7.6).", es=True)
mc('msa1', 'I.2.11', 'medium', "Sur quelle base l'organe de révision répond-il civilement du dommage causé par une violation de ses devoirs ?",
   ["La responsabilité des organes du droit de la société anonyme (art. 755 CO)", "La responsabilité pour le fait d'autrui (art. 55 CO)", "La LP uniquement", "Il n'a aucune responsabilité civile"], 0,
   "MSA I.2.11.2 (conditions de la responsabilité en I.2.11.3).")
mc('msa2', 'II.2.3.4', 'medium', "Quelle prestation est en principe incompatible avec un contrôle ordinaire, mais admissible (avec des mesures) dans un contrôle restreint ?",
   ["La collaboration à la tenue de la comptabilité", "La présence à l'assemblée générale", "La remise d'un rapport détaillé", "La vérification de l'existence du SCI"], 0,
   "Art. 728 al. 2 ch. 4 CO vs art. 729 al. 2 CO ; tableau comparatif du MSA II.2.3.4.", es=True)
mc('msa2', 'II.2.3.5', 'hard', "Pour l'audit d'une société d'intérêt public, la période de viduité usuelle du réviseur responsable selon les directives d'EXPERTsuisse est de",
   ["cinq ans", "trois ans", "deux ans", "un an"], 0,
   "MSA II.2.3.5 : rotation après 7 ans pour tous les auditeurs clés des sociétés d'intérêt public ; viduité en général de 5 ans pour le réviseur responsable (3 ans pour le réviseur qualité).")
mc('msa2', 'II.2.3.2', 'medium', "Lequel de ces faits porte atteinte à l'indépendance de l'organe de révision (art. 728 al. 2 CO) ?",
   ["Détenir une participation importante, directe ou indirecte, dans la société auditée", "Avoir audité la société l'année précédente", "Facturer ses honoraires selon le temps passé", "Assister à l'assemblée générale"], 0,
   "Autres cas : être membre du CA ou employé, relation étroite, autocontrôle, dépendance économique, contrat hors conditions du marché, cadeaux de valeur.")
mc('msa3', 'III.7.4', 'hard', "Un dividende intermédiaire (art. 675a CO) peut être distribué",
   ["sur la base de comptes intermédiaires, à partir du bénéfice de l'exercice en cours (après déduction d'une perte reportée)", "à partir des réserves libres sans comptes intermédiaires", "sur simple décision du CA", "uniquement par une société cotée"], 0,
   "MSA III.7.4 ; les comptes intermédiaires sont établis selon l'art. 960f CO et audités (sauf opting-out).", es=True)
mc('msa3', 'III.7.2.3', 'hard', "En auditant des comptes intermédiaires établis pour décider d'un dividende intermédiaire, l'organe de révision",
   ["ne recommande pas d'approuver les comptes intermédiaires", "recommande leur approbation comme pour les comptes annuels", "émet une opinion sur l'existence du SCI", "émet un rapport détaillé obligatoire"], 0,
   "Remarque du MSA à la fin de III.7.2.3.")
mc('msa3', 'III.9.1', 'medium', "Le rapport de rémunération (art. 734 ss CO) est soumis au contrôle de l'organe de révision",
   ["dans les sociétés dont les actions sont cotées en bourse (art. 728a al. 1 ch. 4 CO)", "dans toutes les SA au contrôle ordinaire", "seulement si l'AG le demande", "jamais : c'est une autre information"], 0,
   "MSA III.9.1.")
mc('msa3', 'III.8.2.12', 'hard', "Dans une société au contrôle ordinaire, l'organe de révision doit-il être présent à l'assemblée générale ?",
   ["Oui, sauf si l'AG y renonce par une décision unanime (art. 731 al. 2 CO)", "Non, jamais", "Oui, sans exception", "Seulement si le rapport contient une réserve"], 0,
   "MSA III.8.2.12.")
mc('msa3', 'III.6', 'medium', "Le contrôle de l'existence du SCI dans le rapport financier est traité dans quel chapitre du MSA (partie III) ?",
   ["III.6", "III.4", "III.8", "III.2"], 0,
   "III.6 « Vérification de l'existence du système de contrôle interne dans le rapport financier » (renvoi à NAS-CH 890).")
mc('msa3', 'III.7', 'medium', "Dans le MSA, où trouves-tu l'examen de la proposition d'emploi du bénéfice (dividende ordinaire, extraordinaire, intermédiaire, distributions dissimulées) ?",
   ["Partie III, chapitre III.7", "Partie I, chapitre I.2", "Partie IV, chapitre IV.6", "Partie V"], 0,
   "III.7.1 à III.7.8.", es=True)
mc('msa3', 'III.8.3', 'medium', "Le rapport détaillé au conseil d'administration est traité dans le MSA en",
   ["III.8.3", "III.5.3", "II.3", "IV.8"], 0,
   "III.8.3 (contenu, rapport à la maison mère, destinataires) ; le rapport succinct à l'AG est en III.8.2.")
mc('msa4', 'IV.1.1', 'medium', "Une société mère est libérée de l'obligation de consolider (art. 963a CO) notamment si, avec ses filiales,",
   ["elle ne dépasse pas deux des trois seuils (20 / 40 millions / 250 emplois) au cours de deux exercices consécutifs", "elle a moins de trois filiales", "toutes ses filiales sont à l'étranger", "elle établit ses comptes selon les RPC"], 0,
   "MSA IV.1.1.", es=True)
mc('msa4', 'IV.1.3', 'easy', "Quelle norme encadre l'audit de groupe dont traite la partie IV du MSA ?",
   ["ISA-CH 600 (révisée)", "ISA-CH 402", "NAS-CH 890", "ISA-CH 810"], 0,
   "MSA IV.1.3.")
mc('msa5', 'V.I', 'easy', "Quelle partie du MSA traite de l'audit des comptes intermédiaires ?",
   ["La partie V", "La partie I", "La partie III, chapitre III.5", "La partie IV"], 0,
   "Partie V « Aspects particuliers de l'audit des comptes intermédiaires ».")
mc('msa3', 'III.5.4', 'medium', "Les événements postérieurs à la clôture sont traités dans le MSA en",
   ["III.5.4 (achèvement de l'audit)", "III.3.4 (planification)", "III.8.4", "I.2.11"], 0,
   "III.5 regroupe l'achèvement : analytique finale, anomalies, événements postérieurs, autres informations, déclarations de la direction.")
