# QCM expert — lot E6 : MSA parties I, II, IV et V (bases légales, éthique et qualité, audit de groupe, comptes intermédiaires) (rédaction propre, faits vérifiés dans le texte).
from qcm_lib import mc, vf

# ═════════ MSA partie I — bases légales, élection, fin du mandat, responsabilité, agrément ═════════
mc('msa1', 'I.2.9.1', 'hard', "L'assemblée générale élit l'organe de révision d'une SA qui a des actions à droit de vote privilégié. L'élection se fait",
   ["à la majorité absolue des voix des actions représentées, chaque droit de vote étant pondéré par la valeur nominale",
    "à la majorité absolue des voix des actions représentées, chaque action donnant une voix",
    "à la majorité relative des actionnaires présents, chaque droit de vote étant pondéré par la valeur nominale",
    "tacitement, si aucun actionnaire ne s'oppose à la proposition du conseil d'administration"], 0,
   "Art. 703 et 693 al. 3 ch. 1 CO : pour cette élection, le privilège de vote est neutralisé et c'est la valeur nominale qui compte, ce qui protège l'actionnaire ordinaire. L'élection ne peut pas être tacite.", es=True)
mc('msa1', 'I.2.10.4', 'medium', "Sans raison sérieuse, l'organe de révision démissionne la veille de l'assemblée générale ordinaire. Quelle est la conséquence ?",
   ["La démission est valable, mais il doit indemniser la société du dommage causé (p. ex. frais d'une AG supplémentaire)",
    "La démission est nulle parce qu'elle intervient en temps inopportun",
    "La démission ne prend effet que s'il propose un successeur agréé",
    "La démission ne prend effet qu'après son approbation par l'assemblée générale"], 0,
   "Le mandat peut être résilié en tout temps (art. 404 al. 1 CO) ; une résiliation en temps inopportun reste valable mais oblige à réparer le dommage (art. 404 al. 2 CO). L'auditeur n'a pas à proposer de successeur.")
vf('msa1', 'I.2.10.4', 'medium', "L'organe de révision qui ne se représente pas au terme de sa durée de fonction doit, comme en cas de démission, communiquer ses motifs au conseil d'administration.", False,
   "Renoncer à une réélection n'est pas une démission : aucun motif n'est à donner. Seule une démission en cours de mandat oblige à indiquer les motifs au CA (art. 730a al. 3 CO), qui les communique à l'AG suivante ; ils figurent aussi dans l'annexe.")
mc('msa1', 'I.2.10.6', 'medium', "Peuvent demander au juge de révoquer et de remplacer un organe de révision qui ne remplit pas les conditions légales (art. 731b CO)",
   ["chaque actionnaire, chaque créancier et le préposé au registre du commerce",
    "seulement les actionnaires détenant au moins 10 % du capital",
    "seulement le conseil d'administration et l'Autorité fédérale de surveillance en matière de révision",
    "chaque actionnaire et chaque créancier, mais pas le préposé au registre du commerce"], 0,
   "La loi ouvre l'action à tout actionnaire, tout créancier et au préposé. Un organe nommé par le juge ne peut pas être révoqué par l'AG pendant la durée fixée ; la société doit alors invoquer de justes motifs devant le juge.", es=True)
mc('msa1', 'I.2.10.8', 'medium', "Fin de mandat : la société n'a pas payé les derniers honoraires de révision. Que doit faire l'ancien organe de révision des documents que la société lui avait confiés ?",
   ["Les restituer tous, y compris ceux obtenus de tiers au nom de la société ; il n'a aucun droit de rétention pour ses honoraires",
    "Les garder jusqu'au paiement complet, en vertu de son droit de rétention",
    "Les remettre directement au nouvel organe de révision, avec ses propres dossiers de travail",
    "Les détruire après en avoir fait une copie, pour respecter le secret de révision"], 0,
   "La restitution porte sur tout ce qui a été confié, sans rétention pour impayés. En revanche, l'auditeur n'a pas l'obligation légale de livrer ses dossiers de travail ; il doit conserver rapports et pièces importantes au moins dix ans (art. 730c CO).")
mc('msa1', 'I.2.11.6.2', 'hard', "Une personne fournit des prestations de révision sans disposer de l'agrément requis (art. 40 LSR). Qui poursuit et juge cette infraction ?",
   ["Les autorités pénales cantonales, car il s'agit d'un délit",
    "L'Autorité fédérale de surveillance en matière de révision, selon le droit pénal administratif",
    "Le juge civil, sur plainte des actionnaires",
    "Le Ministère public de la Confédération, puisque la LSR est une loi fédérale"], 0,
   "Les délits de l'art. 40 LSR (peine privative de liberté jusqu'à trois ans ou peine pécuniaire) relèvent des cantons ; ce sont les contraventions de l'art. 39 LSR (amendes, prescription de sept ans) que l'ASR poursuit et juge elle-même.")
mc('msa1', 'I.2.13.6', 'hard', "Pour l'agrément d'expert-réviseur, la pratique en révision comptable doit représenter au moins",
   ["un tiers de la pratique professionnelle exigée, dont au moins un tiers en révision ordinaire",
    "la moitié de la pratique professionnelle exigée, dont au moins un quart en révision ordinaire",
    "deux tiers de la pratique professionnelle exigée, entièrement en révision ordinaire",
    "les trois quarts de la pratique professionnelle exigée, sans exigence de révision ordinaire"], 0,
   "Art. 7 OSRev : la pratique doit être acquise à 75 % au moins en comptabilité et révision, aux deux tiers sous supervision. Pour l'expert-réviseur, la révision en représente au moins un tiers (dont un tiers en révision ordinaire) ; la moitié est le seuil du simple réviseur.")
vf('msa1', 'I.2.12', 'medium', "Lorsqu'une SA entre en liquidation, la loi exige que le bilan d'entrée en liquidation soit contrôlé par l'organe de révision.", False,
   "Les liquidateurs doivent dresser ce bilan (art. 742 CO), mais la loi n'en exige pas le contrôle ; un contrôle ou une review volontaire reste possible. En revanche, les comptes intermédiaires annuels d'une liquidation qui dure (art. 743 al. 5 CO) doivent être révisés.")

# ═════════ MSA partie II — éthique, indépendance, publications, qualité ═════════
mc('msa2', 'II.2.3.2.2', 'medium', "Contrôle ordinaire : le CA demande à l'organe de révision d'évaluer une participation qui figure à l'actif du bilan audité. Que dit le MSA ?",
   ["Le mandat est incompatible avec l'indépendance, car l'auditeur devrait contrôler son propre travail",
    "Le mandat est compatible si une autre équipe de l'entreprise de révision s'en charge",
    "Le mandat est compatible dès que le CA l'a approuvé par écrit",
    "Le mandat est compatible s'il est facturé séparément des honoraires de révision"], 0,
   "Une évaluation qui alimente un poste du bilan ou l'annexe crée un risque d'autorévision : incompatible. Une évaluation sans influence directe sur les états financiers peut, elle, être admise avec des mesures de protection.")
mc('msa2', 'II.2.3.2.2', 'hard', "Pour un mandant d'intérêt public, la société d'audit n'est en tout cas pas autorisée à",
   ["le représenter devant un tribunal",
    "lui donner un conseil juridique qui ne crée aucune menace d'autorévision",
    "former ses collaborateurs à l'utilisation d'un logiciel standard",
    "participer à une due diligence sans évaluer la cible pour les états financiers"], 0,
   "La représentation en justice d'un mandant d'intérêt public est exclue ; le conseil juridique n'est interdit que s'il crée une menace d'autorévision. Formations et due diligence sans évaluation intégrée aux comptes restent compatibles.", es=True)
mc('msa2', 'II.2.3.2.2', 'hard', "Contrôle ordinaire : le mandant demande à son organe de révision de concevoir une structure d'optimisation fiscale comportant d'importants risques. Quelle appréciation ?",
   ["Incompatible avec l'indépendance ; une structure couverte par un ruling fiscal ne serait toutefois pas réputée risquée",
    "Compatible si une équipe distincte s'en occupe, comme tout conseil fiscal",
    "Compatible si le CA approuve la prestation et l'appréciation d'indépendance",
    "Incompatible dans tous les cas, même si l'autorité fiscale a délivré un ruling"], 0,
   "Le conseil fiscal est en principe compatible avec des mesures de protection, mais pas la proposition de structures très risquées. Les structures qui reposent sur un ruling, un avis contraignant de l'autorité ou la pratique fiscale ne sont pas considérées comme telles.")
vf('msa2', 'II.2.3.2.2', 'medium', "Dans un contrôle ordinaire, livrer et installer un logiciel comptable standard chez le mandant porte atteinte à l'indépendance de l'organe de révision.", False,
   "Formations, cahiers des charges pour choisir un logiciel standard, livraison et installation sont compatibles. C'est la conception ou la mise en place de systèmes qui produisent les comptes qui crée un risque d'autorévision (admise seulement avec des mesures de protection).")
mc('msa2', 'II.2.3.2.3', 'hard', "Pour les règles d'indépendance, une personne fait partie du cercle familial direct d'un collaborateur de l'entreprise de révision comme « financièrement dépendante » si celui-ci a pris en charge, durant l'année civile écoulée,",
   ["plus de la moitié de ses frais d'entretien",
    "au moins un tiers de ses frais d'entretien",
    "plus du quart de ses frais d'entretien",
    "la totalité de ses frais d'entretien"], 0,
   "Cercle familial direct : conjoint, partenaire enregistré et personnes financièrement dépendantes (critère de plus de 50 % des frais d'entretien). Les parents proches ajoutent parents, frères et sœurs et enfants indépendants.", es=True)
mc('msa2', 'II.2.3.5', 'hard', "Un réviseur responsable a fait trois contrôles restreints d'une société, qui dépasse maintenant les seuils du contrôle ordinaire. Combien de temps peut-il encore diriger la révision ?",
   ["Pendant les sept années de contrôle ordinaire qui suivent, sauf autre indice de manque d'objectivité",
    "Encore quatre ans, car les trois années de contrôle restreint s'imputent sur les sept ans",
    "Il doit être remplacé immédiatement, puis observer trois ans de viduité",
    "Sans limite, car la rotation ne vise que les sociétés d'intérêt public"], 0,
   "La rotation (7 ans puis 3 ans de viduité) ne s'applique pas au contrôle restreint : le décompte commence avec le contrôle ordinaire. Les années de contrôle restreint ne sont pas imputées.")
mc('msa2', 'II.3.2.3.6', 'medium', "Dans la surveillance du système qualité, qui peut faire le contrôle a posteriori d'une mission achevée ?",
   ["Un professionnel qualifié qui n'a pas participé à la mission, en principe avec un agrément au moins égal à celui du responsable de mission",
    "Le responsable de la mission lui-même, puisqu'il la connaît le mieux",
    "Un membre de l'équipe de mission, à condition qu'il n'ait pas signé le rapport",
    "Uniquement l'Autorité fédérale de surveillance en matière de révision"], 0,
   "La surveillance est obligatoire ; son étendue et sa fréquence relèvent de l'entreprise. Le contrôleur doit être extérieur à la mission ; un agrément identique (ou une formation étrangère comparable) suffit normalement à le qualifier.")
vf('msa2', 'II.3.1.1.2', 'easy', "Les Recommandations d'audit suisses (RA) ont la même force contraignante que les NA-CH.", False,
   "Les RA expriment l'avis des commissions d'experts sur des questions surtout suisses, souvent pour réduire la marge de manœuvre des normes ; leur application est recommandée, mais elles ne lient pas comme les normes relatives aux mandats.")

# ═════════ MSA partie IV — audit de groupe ═════════
# Acceptation et poursuite du mandat
mc('msa4', 'IV.2.1.3', 'medium', "L'auditeur du groupe est réélu aux mêmes conditions, mais la société mère a profondément remanié sa structure de groupe. Que lui faut-il avant de commencer l'audit ?",
   ["Pas de nouvelle déclaration d'acceptation, mais une nouvelle confirmation de mission",
    "Une nouvelle déclaration d'acceptation, mais pas de nouvelle confirmation de mission",
    "Ni l'une ni l'autre, puisque la réélection reprend les conditions antérieures",
    "Une nouvelle déclaration d'acceptation et une approbation des auditeurs des composants"], 0,
   "Une réélection aux mêmes conditions n'exige pas de nouvelle acceptation ; un changement important (structures, nouveaux organes) impose de reconfirmer la mission. Une confirmation combinée comptes individuels de la mère + comptes consolidés est judicieuse.")
mc('msa4', 'IV.2.1.4', 'medium', "Dans une mission initiale, les comptes de groupe de l'exercice précédent ayant été audités par un autre organe de révision, le rapport de l'auditeur du groupe comporte",
   ["un paragraphe relatif à d'autres points qui signale l'audit de l'exercice précédent par un autre organe de révision",
    "un paragraphe d'observation qui signale l'audit de l'exercice précédent par un autre organe de révision",
    "une opinion avec réserve limitée aux soldes d'ouverture consolidés",
    "une mention de l'auditeur précédent dans l'opinion, pour partager la responsabilité"], 0,
   "Il s'agit d'un « Other matter paragraph », pas d'un paragraphe d'observation. Pour les soldes d'ouverture, l'auditeur doit obtenir des éléments probants (report correct, permanence des méthodes), le cas échéant en consultant les dossiers du prédécesseur avec les accords requis.", es=True)
vf('msa4', 'IV.2.1.2', 'medium', "Si les auditeurs des composants appartiennent au réseau de l'associé responsable de l'audit du groupe, l'équipe du groupe peut en général présumer qu'ils appliquent un système de contrôle qualité uniforme.", True,
   "C'est l'un des critères pour se fier à leurs travaux, avec l'indépendance, la compétence, la volonté de coopérer et un environnement surveillé. En cas de doute sur leur indépendance, l'équipe du groupe ne peut pas s'appuyer sur leurs résultats.")
# Planification et stratégie
vf('msa4', 'IV.3.1', 'medium', "Pour délimiter sa propre responsabilité, l'auditeur du groupe peut mentionner dans son rapport l'auditeur d'un composant important.", False,
   "La responsabilité globale reste à l'associé responsable de l'audit du groupe, qui ne peut ni la déléguer ni s'en décharger ; le rapport sur les comptes du groupe ne doit donc pas renvoyer à un auditeur de composant.")
mc('msa4', 'IV.3.3', 'medium', "Comme repère fréquent en pratique, l'équipe du groupe peut considérer comme importants, en raison de leur poids économique, les composants qui dépassent",
   ["15 % du critère de référence retenu",
    "5 % du critère de référence retenu",
    "10 % du critère de référence retenu",
    "25 % du critère de référence retenu"], 0,
   "Le critère (actifs, passifs, flux de trésorerie, résultat, EBIT, EBITDA, chiffre d'affaires…) et le pourcentage relèvent du jugement ; 15 % est la valeur usuelle tirée des modalités d'application de l'ISA-CH 600.", es=True)
mc('msa4', 'IV.3.3', 'hard', "Pour des composants non importants sans autre contrôle prévu, l'équipe du groupe doit mettre en œuvre des procédures analytiques au niveau du groupe. Laquelle de ces démarches ne permet PAS d'atteindre cet objectif ?",
   ["Analyser seulement les chiffres des états financiers consolidés du groupe",
    "Analyser les informations de ces composants agrégées par secteur",
    "Comparer les informations de ces composants avec l'exercice précédent et les attentes",
    "Analyser les informations de ces composants agrégées par pays"], 0,
   "Il faut un niveau d'agrégation approprié (p. ex. par secteur) pour détecter une anomalie significative dans ces composants ; une analyse sur les comptes consolidés ne répond pas à l'objectif. La sélection des composants non importants contrôlés doit en outre varier périodiquement.")
# Instructions et rapports des auditeurs des composants
vf('msa4', 'IV.3.5', 'medium', "La communication entre l'équipe du groupe et les auditeurs des composants doit obligatoirement prendre la forme d'instructions d'audit écrites.", False,
   "L'écrit est usuel pour l'efficacité, mais pas obligatoire : l'équipe du groupe peut aussi se rendre chez l'auditeur du composant, en discuter les risques importants ou revoir sa documentation, en respectant les exigences de documentation.")
mc('msa4', 'IV.3.6.1', 'hard', "Un auditeur de composant a remis une attestation d'indépendance, mais l'équipe du groupe apprend que son responsable a aussi fait des travaux de clôture du composant. Que doit-elle faire ?",
   ["Ne pas se fier à l'attestation et obtenir une assurance raisonnable sur ce composant sans s'appuyer sur ses travaux",
    "Se fier à l'attestation écrite, qui fait foi jusqu'à preuve du contraire",
    "Mentionner la situation dans son rapport et utiliser quand même les travaux",
    "Demander une seconde attestation signée par l'associé de l'auditeur du composant"], 0,
   "L'attestation écrite ne vaut que si aucun fait ne la contredit. Un auditeur de composant non indépendant ne peut pas être utilisé : l'équipe du groupe doit obtenir elle-même l'assurance nécessaire.")
mc('msa4', 'IV.3.6.2', 'medium', "Le rapport de l'auditeur d'un composant sur les informations financières de ce composant",
   ["s'adresse à l'équipe du groupe et ne contient pas de recommandation d'approbation",
    "s'adresse à l'assemblée générale du composant et contient une recommandation d'approbation",
    "s'adresse à l'équipe du groupe et contient une recommandation d'approbation",
    "s'adresse à la direction du groupe, qui le publie avec les comptes consolidés"], 0,
   "Il sert à informer l'équipe du groupe, pas les organes du composant. L'équipe du groupe l'évalue, surtout s'il s'écarte du texte standard (p. ex. limitation d'étendue), et décide de procédures complémentaires.", es=True)
# Directives de groupe et consolidation
mc('msa4', 'IV.4', 'hard', "Dans l'annexe des comptes consolidés établis selon le CO, il faut indiquer, en plus des règles d'évaluation,",
   ["les règles de consolidation, même si la loi ne les mentionne pas expressément",
    "la liste des auditeurs des composants et leurs honoraires",
    "le seuil de signification retenu pour le groupe",
    "les instructions d'audit adressées aux auditeurs des composants"], 0,
   "Vu la grande liberté laissée par la loi, le MSA exige aussi les règles de consolidation. Les directives du groupe (souvent réunies dans un manuel avec un reporting package) doivent couvrir tout le processus, de l'information des composants aux comptes de groupe.", es=True)
mc('msa4', 'IV.6.4.1', 'medium', "Un petit groupe établit ses comptes consolidés avec un tableur. Comment l'équipe du groupe vérifie-t-elle en général l'exactitude formelle de la consolidation ?",
   ["Par des contrôles de substance, en s'aidant du tableau de variation des capitaux propres et de la justification du bénéfice consolidé",
    "Par des tests de procédures sur le tableur, comme pour un logiciel de consolidation",
    "Par une simple déclaration de la direction du groupe",
    "En se fondant sur les rapports des auditeurs des composants, sans autre contrôle"], 0,
   "Avec un logiciel de consolidation, on teste son fonctionnement (tests de procédures) ; dans une situation simple ou avec des tableurs, on procède par contrôles de substance. Il faut aussi une piste d'audit continue et une pièce pour chaque écriture de consolidation.")
mc('msa4', 'IV.6.4.4', 'medium', "Comment le tableau des flux de trésorerie consolidé est-il en général établi aujourd'hui ?",
   ["De façon « dérivée », à partir de la variation des bilans consolidés et d'informations complémentaires",
    "De façon « originaire », en consolidant les tableaux des flux de trésorerie des composants",
    "À partir du seul compte de résultat consolidé",
    "Par addition des tableaux des flux des composants, sans élimination"], 0,
   "La méthode originaire est plus lourde ; si elle est utilisée, l'auditeur vérifie surtout l'élimination complète des flux intragroupe. Dans les deux cas, il contrôle que les écritures de consolidation se retrouvent correctement dans le tableau.")
mc('msa4', 'IV.7.2.9', 'hard', "Au rapprochement des comptes intragroupe, deux écarts apparaissent : une facture mal saisie chez une filiale et des marchandises en transit à la clôture. Quel traitement attend l'auditeur ?",
   ["La saisie erronée est une pseudo-différence à corriger avant la consolidation ; les marchandises en transit créent une vraie différence à éliminer",
    "Les deux écarts sont de vraies différences de consolidation à éliminer",
    "Les deux écarts sont des pseudo-différences à corriger dans les comptes des filiales",
    "La saisie erronée est une vraie différence à éliminer ; les marchandises en transit sont une pseudo-différence"], 0,
   "Les pseudo-différences viennent d'erreurs d'enregistrement et s'apurent avant consolidation ; les vraies différences (corrections de valeur, provisions, marchandises en transit, cours de change) s'éliminent. Les écarts inexpliqués sont à documenter.")
# Fin de l'audit
vf('msa4', 'IV.8.2', 'medium', "L'auditeur qui contrôle à la fois les comptes individuels de la société mère et les comptes consolidés peut se contenter d'une seule déclaration d'intégralité commune.", False,
   "Il faut une déclaration d'intégralité distincte pour chaque audit. Celle du groupe porte notamment sur l'exhaustivité et l'exactitude des informations, de leur cumul et de leur consolidation ; elle ne remplace pas les procédures d'audit.")
mc('msa4', 'IV.8.3.2.2', 'medium', "L'auditeur d'un composant a communiqué des faiblesses du SCI à la direction de ce composant. Pour l'équipe du groupe, cela suffit-il ?",
   ["Non : elle doit décider quelles faiblesses signaler à la direction du groupe, la communication au niveau du composant ne suffisant pas",
    "Oui : la direction du composant est seule responsable de son SCI",
    "Oui, à condition que l'auditeur du composant en ait informé l'équipe du groupe",
    "Non : elle doit les mentionner dans son rapport à l'assemblée générale"], 0,
   "ISA-CH 600 : la communication à la direction du groupe porte au minimum sur les fraudes (ou indices) et sur les faiblesses du SCI que l'équipe du groupe juge à signaler (ISA-CH 265).")
mc('msa4', 'IV.8.3.2.3', 'hard', "Un rapport détaillé combiné peut regrouper les constatations relatives à plusieurs sociétés d'un groupe notamment si",
   ["les administrateurs de chacune des sociétés ont accepté cette procédure et le rapport est mis à disposition de tous",
    "le conseil d'administration de la société mère l'a accepté, ce qui vaut pour les filiales",
    "les constatations de toutes les sociétés y sont fusionnées sans distinction",
    "il est adressé uniquement aux administrateurs de la société mère"], 0,
   "Conditions : sociétés clairement désignées dans l'adresse, rapport remis à tous les administrateurs de chaque société, accord de ceux-ci (à prévoir dans la confirmation de mission) et constatations propres à chaque société clairement identifiées.")

# ═════════ MSA partie V — comptes intermédiaires ═════════
mc('msa5', 'V.I', 'medium', "Pour fixer le seuil de signification global d'un audit de comptes intermédiaires, l'auditeur",
   ["tire la valeur de référence des comptes intermédiaires eux-mêmes et corrige les effets saisonniers significatifs",
    "reprend sans changement le seuil des derniers comptes annuels audités",
    "tire la valeur de référence du budget de l'exercice entier",
    "applique un pourcentage du total du bilan fixé par la loi"], 0,
   "Le caractère significatif se rapporte aux comptes intermédiaires : la valeur de référence en découle, choisie selon leur objectif et leurs destinataires, en neutralisant les effets saisonniers marqués.")
vf('msa5', 'V.I', 'medium', "Les dispositions légales sur l'établissement et l'audit des comptes intermédiaires visent aussi bien l'entité juridique que le groupe.", False,
   "Elles concernent l'entreprise en tant qu'entité juridique, pas le groupe. L'art. 960f CO fixe leur contenu ; les cas où il en faut découlent du droit de la SA, de la LFus, etc.")
mc('msa5', 'V.I', 'hard', "Lors de l'audit des comptes intermédiaires d'une société cotée, les règles de l'ISA-CH 701 sur les points clés de l'audit s'appliquent",
   ["si ces comptes forment un jeu complet d'états financiers à usage général",
    "jamais, puisque ces comptes ne couvrent pas un exercice entier",
    "seulement si un dividende intermédiaire est proposé",
    "seulement si le conseil d'administration en fait la demande"], 0,
   "Le MSA renvoie au champ d'application de l'ISA-CH 701 (par. 5) : un jeu complet d'états financiers à usage général d'une société cotée suffit, même pour une période intermédiaire.", es=True)
mc('msa5', 'V.I', 'hard', "Audit de comptes intermédiaires d'une société non cotée : l'ISA-CH 720 est applicable, mais l'auditeur n'a reçu aucune autre information avant la date de son rapport. Que prévoit le MSA ?",
   ["La section sur les autres informations peut être omise du rapport",
    "Le rapport doit être daté après réception des autres informations",
    "L'opinion doit être assortie d'une réserve pour limitation",
    "Le rapport doit signaler une impossibilité de conclure sur les autres informations"], 0,
   "Pour une société non cotée, la section peut être supprimée dans ce cas (ISA-CH 720 par. 21, voir aussi A52). L'auditeur doit d'abord apprécier si l'ISA-CH 720 s'applique, p. ex. quand les comptes sont intégrés à un rapport intermédiaire.")
mc('msa5', 'V.I', 'medium', "Quand des comptes intermédiaires sont audités sur une base volontaire ou contractuelle (p. ex. en vue de vendre l'entreprise), le rapport se fonde sur",
   ["l'ISA-CH 700, l'auditeur agissant comme auditeur indépendant même s'il est l'organe de révision",
    "la NAS-CH 700, l'auditeur agissant comme organe de révision",
    "la NAS 910, puisqu'il s'agit d'une review",
    "la NAS-CH 290, qui régit tous les comptes intermédiaires"], 0,
   "En cas de dividende intermédiaire (art. 675a al. 2 CO), c'est l'organe de révision qui fait un contrôle ordinaire et rapporte selon la NAS-CH 700 ; pour un audit sur mandat, c'est l'ISA-CH 700. La NAS-CH 290 vise une opinion sur l'absence de surendettement.", es=True)
