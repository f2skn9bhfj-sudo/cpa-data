# QCM expert NA-CH — partie A (bases, qualité, série 200). Rédaction propre.
from qcm_lib import mc, vf

# ── Publications professionnelles ──
mc('pp', '36', 'medium', "Sauf réglementation spéciale, une nouvelle publication professionnelle d'EXPERTsuisse devient contraignante",
   ["dès sa transmission aux membres d'EXPERTsuisse", "dès sa publication dans la Feuille fédérale", "dès son approbation par l'ASR", "au 1er janvier qui suit sa publication"], 0,
   "À défaut de règle particulière (date d'entrée en vigueur propre), une publication lie les membres dès qu'elle leur a été transmise.", es=True)
vf('pp', '73', 'easy', "Les Recommandations d'audit (RA) ont la même force obligatoire que les NA-CH.", False,
   "Les RA donnent une orientation (avis des instances spécialisées) ; leur application est recommandée, mais elles ne sont pas aussi contraignantes que les normes applicables aux mandats.")
mc('pp', '31', 'hard', "Un auditeur a respecté toutes les NA-CH applicables, sauf une exigence qu'il jugeait superflue. Peut-il déclarer dans son rapport avoir effectué l'audit « conformément aux NA-CH » ?",
   ["Non : on ne peut se prévaloir des normes que si toutes les normes déterminantes ont été entièrement respectées",
    "Oui, si l'exigence écartée n'a pas d'effet significatif sur l'opinion",
    "Oui, à condition de le mentionner dans un paragraphe d'observation",
    "Oui, si l'associé qualité a approuvé l'écart par écrit"], 0,
   "La référence aux normes suppose le respect intégral de toutes les normes pertinentes pour la mission ; un écart non justifié par les normes elles-mêmes empêche de s'en prévaloir.")

# ── Cadre conceptuel ──
mc('cadre', '10', 'medium', "Dans une mission d'assurance, la conclusion du praticien vise à renforcer la confiance",
   ["des destinataires visés autres que la partie responsable", "de la partie responsable uniquement", "de l'autorité de surveillance (ASR)", "du praticien lui-même dans son jugement"], 0,
   "C'est la définition même d'une mission d'assurance : une conclusion qui renforce la confiance des utilisateurs visés, à l'exclusion de la partie responsable.", es=True)
mc('cadre', '27', 'easy', "Selon le cadre conceptuel suisse, une mission d'assurance réunit trois parties. Lesquelles ?",
   ["Praticien, partie responsable, destinataires visés", "Praticien, direction, autorité de surveillance", "Conseil d'administration, direction, actionnaires", "Praticien, expert, partie responsable"], 0,
   "La relation tripartite : le praticien, la partie responsable (de l'objet) et les destinataires visés de son rapport.")
mc('cadre', '14', 'medium', "Qu'est-ce qui distingue une mission d'assurance limitée d'une mission d'assurance raisonnable ?",
   ["Le risque de mission accepté est plus élevé et la conclusion est formulée de façon négative (« rien n'a attiré notre attention… »)",
    "Elle porte uniquement sur des informations non financières",
    "Elle n'exige aucun élément probant, seulement des entretiens",
    "Elle ne peut être réalisée que par un réviseur agréé"], 0,
   "En assurance limitée, les procédures sont moins étendues et le risque de mission plus élevé (mais acceptable) ; la conclusion est exprimée sous une forme négative.")
mc('cadre', '12', 'hard', "Dans une mission directe (par opposition à une mission d'attestation),",
   ["c'est le praticien lui-même qui mesure ou évalue l'objet considéré au regard des critères",
    "la partie responsable mesure l'objet et le praticien se prononce sur son affirmation",
    "aucun critère n'est nécessaire",
    "le rapport est toujours adressé à la seule partie responsable"], 0,
   "Mission d'attestation : une autre partie mesure l'objet, le praticien conclut sur cette information. Mission directe : le praticien mesure lui-même l'objet.", es=True)
mc('cadre', '42', 'medium', "Laquelle de ces qualités n'est PAS une caractéristique de critères appropriés ?",
   ["La confidentialité", "La pertinence", "La fiabilité", "La neutralité"], 0,
   "Des critères appropriés sont pertinents, complets, fiables, neutres et compréhensibles. La confidentialité n'en fait pas partie.")
vf('cadre', '17-1', 'medium', "En Suisse, les équivalents des ISRS (missions de services connexes) figurent dans les normes suisses relatives aux autres prestations dans le domaine de l'audit, et non dans les NA-CH.", True,
   "Ajout suisse du cadre conceptuel : les ISRS ont leurs équivalents dans les normes sur les autres prestations ; les NA-CH couvrent l'audit des états financiers.")

# ── ISQM-CH 1 ──
mc('isqm1', '13-1', 'hard', "Pour un cabinet NON soumis à la surveillance de l'État, le système de gestion de la qualité conforme à ISQM-CH 1 doit être en place",
   ["d'ici le 15 décembre 2026, la première évaluation du système ayant lieu dans l'année qui suit",
    "d'ici le 15 décembre 2022, comme pour les cabinets surveillés",
    "uniquement s'il audite des sociétés ouvertes au public",
    "d'ici le 1er janvier 2028, sans obligation d'évaluation annuelle"], 0,
   "Ajout suisse : échéance du 15.12.2026 pour les entreprises de révision non surveillées par l'État ; l'évaluation exigée par les par. 53–54 doit suivre dans l'année.", es=True)
mc('isqm1', '53', 'medium', "Selon ISQM-CH 1, l'évaluation du système de gestion de la qualité doit être faite",
   ["au moins une fois par an, à un moment précis, par la ou les personnes ayant la responsabilité ultime du système",
    "tous les trois ans, par l'ASR", "après chaque mission d'audit, par l'associé responsable", "uniquement en cas de déficience constatée"], 0,
   "Par. 53 : évaluation au moins annuelle, à une date donnée, au nom du cabinet ; par. 54 : conclusion (assurance raisonnable ou non).")
mc('isqm1', 'A63-1', 'easy', "En contrôle ordinaire, combien de temps la personne qui dirige la révision peut-elle exercer le même mandat ?",
   ["7 ans au plus, puis 3 ans d'interruption avant de le reprendre", "5 ans, puis 2 ans d'interruption", "10 ans, sans délai de carence", "Aussi longtemps que l'AG la réélit"], 0,
   "Art. 730a al. 2 CO, rappelé dans ISQM-CH 1 : 7 ans maximum, puis 3 ans de pause.")
mc('isqm1', '23', 'medium', "Le processus d'évaluation des risques du cabinet selon ISQM-CH 1 consiste à",
   ["fixer des objectifs qualité, identifier et évaluer les risques qualité, puis concevoir et mettre en œuvre des réponses",
    "évaluer le risque d'audit de chaque client", "contrôler a posteriori 10 % des dossiers chaque année", "calculer un seuil de signification pour le cabinet"], 0,
   "L'approche d'ISQM-CH 1 est fondée sur les risques : objectifs qualité → risques qualité → réponses.")
mc('isqm1', '19', 'hard', "Lequel de ces éléments n'est PAS l'une des huit composantes du système de gestion de la qualité d'ISQM-CH 1 ?",
   ["La politique de facturation des honoraires", "La gouvernance et le leadership", "L'information et la communication", "Le processus de suivi et de mesures correctives"], 0,
   "Les 8 composantes : processus d'évaluation des risques du cabinet, gouvernance et leadership, règles d'éthique, acceptation et maintien, réalisation des missions, ressources, information et communication, suivi et mesures correctives.")
vf('isqm1', '39-1', 'medium', "Le contrôle a posteriori d'un mandat (inspection) peut être confié à un membre de l'équipe qui a réalisé la mission, s'il est expérimenté.", False,
   "L'inspection est faite par un professionnel suffisamment qualifié qui n'a pas participé à la mission (en général avec un agrément au moins équivalent à celui de l'associé responsable).")

# ── ISQM-CH 2 ──
mc('isqm2', '19', 'medium', "Avant qu'un associé responsable d'une mission puisse en devenir le réviseur qualité (EQR), le délai de viduité minimum prévu par ISQM-CH 2 est de",
   ["2 ans (ou plus si les règles d'éthique l'exigent)", "1 an", "3 ans dans tous les cas", "aucun délai, s'il change de bureau"], 0,
   "Par. 19 : délai de carence d'au moins deux ans ; les directives d'EXPERTsuisse sur l'indépendance peuvent être plus strictes.", es=True)
mc('isqm2', '24', 'medium', "La revue de la qualité de la mission (EQR) consiste à",
   ["évaluer objectivement les jugements importants de l'équipe et les conclusions qu'elle en a tirées",
    "refaire l'audit des postes les plus risqués", "remplacer la revue de l'associé responsable", "contrôler la facturation de la mission"], 0,
   "L'EQR n'est pas un second audit : il porte sur les jugements importants et les conclusions, avant la date du rapport.")
vf('isqm2', 'A18-1', 'hard', "En Suisse, les périodes de rotation et de viduité du réviseur qualité sont fixées par ISQM-CH 2 lui-même.", False,
   "Ajout suisse : ce sont les directives sur l'indépendance d'EXPERTsuisse qui règlent la rotation et la viduité du responsable de la revue qualité.")
mc('isqm2', '11-1', 'hard', "Pour un cabinet non surveillé par l'État, ISQM-CH 2 s'applique aux audits d'états financiers",
   ["des périodes ouvertes à compter du 15 décembre 2026", "des exercices clos au 31 décembre 2025", "de toutes les sociétés cotées seulement", "dès 2023, comme ISQM-CH 1"], 0,
   "Ajout suisse (11-1) : périodes ouvertes à compter du 15.12.2026 (et autres missions commençant à cette date).")

# ── ISA-CH 200 ──
mc('isa200', 'A1-2', 'medium', "Lequel de ces points l'organe de révision ne vérifie-t-il PAS lors d'un contrôle ordinaire (art. 728a CO) ?",
   ["La gestion du conseil d'administration", "La conformité des comptes annuels à la loi et aux statuts", "La proposition d'emploi du bénéfice", "L'existence d'un système de contrôle interne"], 0,
   "Art. 728a al. 1 CO : comptes, emploi du bénéfice, existence du SCI (et rapport de rémunération des sociétés cotées). La gestion du CA n'est pas un objet du contrôle (al. 3).")
mc('isa200', 'A1-2', 'hard', "Lors d'un contrôle ordinaire d'une société dont les actions sont cotées, l'organe de révision vérifie en plus",
   ["si le rapport de rémunération est conforme à la loi et aux statuts", "le caractère approprié de la stratégie du CA", "l'efficacité du système de contrôle interne", "la conformité du rapport de durabilité"], 0,
   "Ch. 4 de l'art. 728a al. 1 CO, rappelé en A1-2 : rapport de rémunération des sociétés cotées.", es=True)
mc('isa200', 'A7-1', 'medium', "Selon ISA-CH 200, les dispositions du CO sur la présentation des comptes (art. 957 ss) se réfèrent",
   ["au concept de conformité, alors que les Swiss GAAP RPC visent l'image fidèle", "à l'image fidèle, comme les IFRS", "au concept de prudence uniquement", "aux mêmes principes que les RPC"], 0,
   "A7-1 : RPC = image fidèle (true and fair view) ; droit comptable du CO = conformité.", es=True)
mc('isa200', '13', 'medium', "Sur quelle composante du risque d'audit l'auditeur agit-il directement par l'étendue de ses procédures ?",
   ["Le risque de non-détection", "Le risque inhérent", "Le risque lié au contrôle", "Le risque d'entreprise"], 0,
   "Le risque d'anomalies significatives (inhérent + contrôle) existe indépendamment de l'audit ; l'auditeur le réduit en ajustant nature, calendrier et étendue de ses procédures, donc le risque de non-détection.")
vf('isa200', '13', 'easy', "L'assurance raisonnable est un niveau d'assurance élevé, mais non absolu.", True,
   "Les limites inhérentes à l'audit (jugement, sondages, nature des éléments probants) empêchent une assurance absolue.")
mc('isa200', '13-1', 'easy', "De quoi se composent les NA-CH ?",
   ["Des ISA-CH (ISA adaptées) et des NAS-CH (normes purement suisses)", "Des seules normes ISA de l'IAASB", "Des Swiss GAAP RPC et du CO", "Des ISA-CH et des recommandations d'audit (RA)"], 0,
   "Ajout suisse 13-1 : NA-CH = ISA-CH + NAS-CH (p. ex. NAS-CH 290, 700, 890).")

# ── ISA-CH 210 ──
mc('isa210', '6', 'medium', "Laquelle de ces conditions est une condition préalable à l'audit selon ISA-CH 210 ?",
   ["La direction reconnaît sa responsabilité dans l'établissement des états financiers et le contrôle interne",
    "L'entité n'a enregistré aucune perte durant l'exercice", "L'auditeur a déjà fixé le seuil de signification", "Le CA a approuvé les comptes"], 0,
   "Par. 6 : un référentiel acceptable et l'accord de la direction sur ses responsabilités (EF, contrôle interne, accès aux informations).")
mc('isa210', '10', 'medium', "Lequel de ces éléments n'est PAS un contenu obligatoire de la lettre de mission ?",
   ["Le seuil de signification retenu", "Les responsabilités de l'auditeur", "Le référentiel comptable applicable", "La forme et le contenu attendus des rapports"], 0,
   "Par. 10 : objectif et étendue, responsabilités de l'auditeur et de la direction, référentiel, forme attendue des rapports. Le seuil relève du jugement de l'auditeur et n'y figure pas.")
mc('isa210', 'A1-1', 'easy', "Dans un audit prescrit par la loi (SA), qui élit l'organe de révision ?",
   ["L'assemblée générale", "Le conseil d'administration", "La direction", "Le registre du commerce"], 0,
   "A1-1 : la loi désigne l'organe qui élit l'auditeur ; dans la SA, c'est l'AG (art. 698 CO).")
vf('isa210', 'A9-1', 'medium', "Le droit comptable du CO (art. 957 ss) est considéré comme un référentiel à usage général.", True,
   "Ajouts suisses A8-1 et A9-1 : les Swiss GAAP RPC et le droit comptable du CO sont des référentiels à usage général.")
mc('isa210', '7', 'hard', "Avant d'accepter la mission, la direction annonce une limitation de l'étendue des travaux qui conduirait à une impossibilité d'exprimer une opinion. Sauf obligation légale, l'auditeur",
   ["ne doit pas accepter la mission", "accepte et émet une opinion avec réserve", "accepte et ajoute un paragraphe d'observation", "accepte, la limitation n'ayant d'effet qu'à la fin"], 0,
   "Par. 7 : une limitation imposée qui mènerait à une impossibilité d'opinion empêche d'accepter la mission (sauf si la loi l'impose).")

# ── ISA-CH 220 ──
mc('isa220', '22-1', 'medium', "Pour un audit légal, avant d'accepter son élection ou sa réélection, l'auditeur doit notamment s'assurer",
   ["de son éligibilité, de son agrément et de son indépendance", "que l'AG a déjà approuvé les comptes", "que les honoraires sont payés d'avance", "que l'entité a un audit interne"], 0,
   "Ajout suisse 22-1 : éligibilité, agrément, indépendance, et conditions liées à l'entreprise (intégrité, risque d'audit…).")
mc('isa220', '13', 'easy', "Qui assume la responsabilité globale de la gestion et de l'atteinte de la qualité d'une mission d'audit ?",
   ["L'associé responsable de la mission", "Le réviseur qualité (EQR)", "Le responsable qualité du cabinet", "Le chef de mission sur le terrain"], 0,
   "Par. 13 : l'associé responsable doit être suffisamment impliqué tout au long de la mission.")
mc('isa220', '36', 'hard', "Lorsqu'une revue de la qualité de la mission est requise, l'associé responsable",
   ["ne peut pas dater le rapport avant l'achèvement de cette revue", "peut signer le rapport puis transmettre le dossier au réviseur qualité", "peut se passer de la revue si l'opinion est non modifiée", "délègue la revue au chef de mission"], 0,
   "Par. 36 : la date du rapport ne peut pas précéder la fin de la revue de la qualité de la mission.")
vf('isa220', '21-1', 'medium', "Les exigences suisses d'indépendance applicables à un contrôle ordinaire découlent notamment de l'art. 728 CO, de l'art. 730a CO (rotation) et, pour les sociétés d'intérêt public, de l'art. 11 LSR.", True,
   "Ajout suisse 21-1 : renvoi aux exigences légales d'indépendance et de rotation.")

# ── ISA-CH 230 ──
mc('isa230', '8', 'easy', "La documentation d'audit doit permettre à quelle personne de comprendre les travaux réalisés ?",
   ["À un auditeur expérimenté n'ayant pas participé à la mission", "À l'actionnaire moyen", "Au conseil d'administration de l'entité", "À un juge sans formation comptable"], 0,
   "Par. 8 : le test de l'auditeur expérimenté (nature, calendrier, étendue, résultats, questions importantes et jugements).")
mc('isa230', 'A21', 'medium', "La mise en forme finale du dossier d'audit n'excède généralement pas",
   ["60 jours après la date du rapport d'audit", "30 jours après la date du bilan", "90 jours après l'assemblée générale", "10 ans"], 0,
   "A21 (application du par. 14) : délai usuel de 60 jours après la date du rapport.", es=True)
mc('isa230', 'A23-1', 'easy', "Combien de temps les rapports de révision et pièces importantes doivent-ils être conservés selon le CO ?",
   ["Au moins 10 ans", "5 ans", "7 ans", "Jusqu'à la fin du mandat"], 0,
   "Art. 730c CO, repris en A23-1 : 10 ans au moins, y compris l'accès aux données électroniques.")
vf('isa230', '15', 'medium', "Après la mise en forme finale du dossier, l'auditeur peut supprimer des documents devenus inutiles avant la fin de la période de conservation.", False,
   "Par. 15 : aucune suppression avant la fin de la période de conservation ; toute modification ou ajout ultérieur doit être documenté (par. 16).")

# ── ISA-CH 240 ──
mc('isa240', '27', 'medium', "Selon ISA-CH 240, l'auditeur part de quelle présomption ?",
   ["Il existe des risques de fraude dans la comptabilisation des produits (présomption réfutable)", "La direction est malhonnête", "Les stocks sont toujours surévalués", "Il n'y a pas de fraude sans indice concret"], 0,
   "Par. 27 : présomption de risque de fraude sur les produits ; si elle est écartée, il faut documenter pourquoi (par. 48).")
mc('isa240', '32', 'hard', "Quel risque ISA-CH 240 considère-t-il comme présent dans toutes les entités et donc comme un risque important ?",
   ["Le contournement des contrôles par la direction", "Le détournement d'actifs par le personnel", "La fraude fiscale", "Les erreurs de saisie"], 0,
   "Par. 31–33 : le risque de contournement des contrôles par la direction ne peut pas être écarté ; procédures obligatoires sur les écritures de journal, les estimations (parti pris) et les opérations inhabituelles.", es=True)
mc('isa240', '44-1', 'hard', "L'organe de révision légal découvre une fraude. Peut-il en informer directement les créanciers de la société ?",
   ["En principe non : le secret de révision (art. 730b al. 2 CO) et le secret professionnel (art. 321 CP) l'en empêchent, sauf loi spéciale",
    "Oui, s'il l'estime dans l'intérêt public", "Oui, après en avoir informé le CA", "Oui, si la fraude dépasse le seuil de signification"], 0,
   "Ajout suisse 44-1 : pas de communication à des tiers sauf disposition légale spéciale (p. ex. société d'audit prudentiel envers la FINMA).")
mc('isa240', '16', 'easy', "Quand l'équipe d'audit doit-elle discuter de la manière dont les états financiers pourraient être affectés par une fraude ?",
   ["Lors de la planification, en mettant l'accent sur la vulnérabilité des EF à la fraude", "Seulement si un indice de fraude est découvert", "À la fin de l'audit, lors de l'entretien final", "Jamais en présence de la direction de l'entité"], 0,
   "Par. 16 (et ISA-CH 315 par. 17) : discussion d'équipe obligatoire, axée sur la fraude.")
vf('isa240', '48', 'medium', "Si l'auditeur conclut que la présomption de fraude dans les produits ne s'applique pas, il n'a rien à documenter.", False,
   "Par. 48 : il doit documenter les raisons pour lesquelles il a écarté la présomption.")

# ── ISA-CH 250 ──
mc('isa250', '14', 'medium', "Pour les textes législatifs ayant une incidence directe sur les montants des états financiers (p. ex. lois fiscales), l'auditeur doit",
   ["recueillir des éléments probants suffisants et appropriés sur leur respect", "se limiter à interroger la direction", "ne rien faire, ce n'est pas son rôle", "obtenir un avis juridique externe dans tous les cas"], 0,
   "Par. 14 (textes à incidence directe) vs par. 15 (autres textes : procédures limitées, entretiens et lecture des correspondances).")
mc('isa250', '25-1', 'medium', "Dans une SA, où la loi prévoit-elle la manière dont l'organe de révision signale les violations de la loi, des statuts ou du règlement d'organisation ?",
   ["À l'art. 728c CO", "À l'art. 958 CO", "À l'art. 716a CO", "À l'art. 663b CO"], 0,
   "Ajout suisse 25-1 : SA → art. 728c al. 1 CO ; Sàrl → art. 818 CO ; coopérative → art. 906 CO.", es=True)
mc('isa250', '25-3', 'hard', "Le CA empêche l'organe de révision de s'adresser à l'assemblée générale au sujet de violations graves. Que peut faire l'organe de révision ?",
   ["Convoquer lui-même l'AG en contournant le CA (art. 699 al. 1 CO)", "Démissionner sans autre formalité", "Informer la presse", "Rien, seul le CA convoque l'AG"], 0,
   "Ajout suisse 25-3 : l'AG est convoquée par le CA et, au besoin, par les réviseurs.")
vf('isa250', '29-1', 'medium', "Dans les secteurs régis par des lois spéciales (banques, assurances…), il peut exister une obligation d'aviser immédiatement l'autorité de surveillance.", True,
   "Ajout suisse 29-1 : les lois spéciales prévoient des obligations d'avis propres.")

# ── ISA-CH 260 ──
mc('isa260', '12-1', 'medium', "Dans une SA, à qui l'organe de révision communique-t-il les éléments importants de l'audit ?",
   ["À l'ensemble du conseil d'administration, par écrit dans le rapport détaillé", "Au seul président du CA, oralement", "À la direction générale uniquement", "À l'assemblée générale dans le rapport succinct"], 0,
   "Ajout suisse 12-1 : rapport détaillé au CA (art. 728b al. 1 CO) ; le règlement d'organisation peut prévoir des modalités.")
mc('isa260', 'A42-5', 'hard', "Le rapport détaillé au conseil d'administration doit être remis",
   ["avant que le CA approuve les comptes annuels", "après l'assemblée générale", "en même temps que le rapport succinct à l'AG, obligatoirement", "dans les 60 jours qui suivent la date du rapport"], 0,
   "A42-5 : le CA doit pouvoir tenir compte des résultats de l'audit lorsqu'il approuve les comptes.", es=True)
vf('isa260', 'A42-3', 'medium', "Le rapport détaillé au CA n'est exigé que pour les sociétés anonymes cotées.", False,
   "A42-3 : il est exigé pour toutes les formes juridiques soumises au contrôle ordinaire.")
mc('isa260', 'A42-6', 'easy', "Qui signe le rapport détaillé au conseil d'administration ?",
   ["Le réviseur responsable (art. 728b al. 3 CO)", "Le président du CA", "Le réviseur qualité", "L'associé gérant du cabinet"], 0,
   "A42-6 : les rapports sont signés par la personne qui a dirigé la révision.")
mc('isa260', '16', 'medium', "Lequel de ces points fait partie des « constatations importantes » à communiquer au gouvernement d'entreprise ?",
   ["Les aspects qualitatifs importants des pratiques comptables de l'entité", "Le détail des heures facturées", "Le planning des vacances de l'équipe", "Les seuils fixés pour chaque composant"], 0,
   "Par. 16 : pratiques comptables, difficultés importantes, points importants discutés, déclarations écrites demandées, circonstances affectant le rapport…")

# ── ISA-CH 265 ──
mc('isa265', '9', 'medium', "Les faiblesses significatives du contrôle interne relevées pendant l'audit doivent être communiquées",
   ["par écrit, en temps opportun, au gouvernement d'entreprise", "oralement à la direction uniquement", "dans le rapport succinct à l'AG", "à l'autorité de surveillance"], 0,
   "Par. 9 : communication écrite au gouvernement d'entreprise ; par. 10 : information de la direction.")
mc('isa265', '5-1', 'hard', "En contrôle ordinaire, l'organe de révision doit vérifier l'existence du SCI et",
   ["se prononcer à ce sujet dans son rapport à l'assemblée générale", "certifier son efficacité dans le rapport succinct", "en informer uniquement la direction", "publier les faiblesses dans l'annexe"], 0,
   "Ajout suisse 5-1 : art. 728a al. 1 ch. 3 CO (existence) et art. 728b al. 2 ch. 1 CO (rapport à l'AG). Voir NAS-CH 890.")
vf('isa265', '10-1', 'easy', "En Suisse, les faiblesses du contrôle interne sont typiquement communiquées au CA dans le rapport détaillé (art. 728b CO).", True,
   "Ajout suisse 10-1.")
