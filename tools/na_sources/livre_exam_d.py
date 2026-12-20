# Couche examen NA-CH : rapport (700 à 720, NAS-CH 700) et domaines spécialisés (800 à 810, NAS-CH 890). Mots propres.
from livre_lib import exam

exam('isa700',
retenir=[
    "🇨🇭 ISA-CH 700 = audits **hors contrôle ordinaire** (volontaires…) ; contrôle ordinaire → **NAS-CH 700** (§ 1-1).",
    "Ordre du rapport : **opinion** en tête, puis **fondement** (dont indépendance), continuité, KAM, autres informations, responsabilités (§ 21–40).",
    "Date du rapport : pas avant d'avoir tous les éléments probants, y compris des états **complets** dont la direction a **assumé la responsabilité** (§ 49) — pas l'approbation par l'AG.",
],
pieges=[
    "KAM obligatoires pour les **entités cotées** ; en général pas pour un audit volontaire (§ 30, § 1-1).",
    "Nom de l'associé obligatoire pour les **entités cotées** (§ 46).",
    "Informations supplémentaires non exigées : les **distinguer** si elles ne font pas partie des comptes (§ 53–54).",
],
quiz=[
    ("Que doit apprécier l'auditeur pour former son opinion ?", "Assurance raisonnable, anomalies non corrigées, méthodes, estimations, qualité des informations, terminologie (§ 11–13)."),
    ("🇨🇭 Peut-on renvoyer au site d'EXPERTsuisse pour les responsabilités ?", "Oui, la description peut figurer par renvoi (§ 42-1)."),
])

exam('nas700',
retenir=[
    "Rapport **résumé** du contrôle ordinaire à l'**AG** (art. 728b, al. 2, CO) (§ 1).",
    "🇨🇭 Opinion sur les comptes **et** sur la **proposition d'emploi du bénéfice**, **recommandation** d'approuver ou de refuser, opinion sur l'**existence du SCI** ([[nach:nas890]]) (§ 45-1, § 45-4 à 45-6).",
    "🇨🇭 Déclaration d'**indépendance** ; une violation pendant l'exercice doit être **mentionnée** (§ 28-1, § 28-3).",
    "🇨🇭 Violations de la loi : d'abord **par écrit au CA**, puis **AG** si graves ou sans mesures (§ 45-9, § 45-10).",
],
pieges=[
    "Réserve → approbation possible, **justifiée** ; défavorable → **refus** (sauf exception) ; impossibilité → en général **refus** (ou report du rapport) : une recommandation est toujours exigée (§ 45-6, § 45-7).",
    "L'absence de remarque sur les violations **ne prouve pas** qu'il n'y en a pas (§ 45-12).",
    "Le **rapport détaillé** au CA n'est **pas** traité par NAS-CH 700 (§ 3).",
    "Approbation **sous condition** : seulement exceptionnellement, condition simple et claire (§ 45-8).",
],
quiz=[
    ("🇨🇭 Que doit indiquer le rapport sur le réviseur responsable ?", "Son nom et son **agrément** ; il signe le rapport (art. 728b, al. 2, ch. 3, CO, § 46)."),
    ("Quel est le destinataire du rapport résumé ?", "L'**assemblée générale** (§ 1, § 22)."),
    ("Comment formuler l'opinion en Suisse ?", "Conformité « à la **loi suisse** et aux **statuts** » (et au référentiel) (§ 23-1)."),
])

exam('isa701',
retenir=[
    "KAM = points **les plus importants**, choisis parmi ceux **communiqués** au gouvernement d'entreprise (§ 8–10).",
    "Pour chaque KAM : **pourquoi** c'est un KAM et **comment** il a été traité, avec renvoi aux comptes (§ 13).",
],
pieges=[
    "Un motif d'**opinion modifiée** ou une **incertitude significative** n'est pas présenté comme KAM : section propre (§ 12, § 15).",
    "Les KAM **ne remplacent pas** une opinion modifiée (§ 4).",
    "🇨🇭 Publier des KAM est **compatible** avec le secret de révision (ils portent sur le travail de l'auditeur, pas sur les secrets d'affaires) ; le prévoir dans la lettre de mission (voir [[nach:isa210:A25-1]]).",
],
quiz=[
    ("Comment se déterminent les KAM ?", "Points communiqués → ceux ayant demandé une **attention importante** → les **plus importants** (§ 9–10)."),
    ("Peut-on ne pas communiquer un KAM ?", "Si la loi l'interdit ou, très rarement, si les conséquences négatives dépassent l'intérêt public (§ 14)."),
])

exam('isa705',
retenir=[
    "Anomalie ou limitation **significative non diffuse** → **réserve** (§ 7).",
    "Anomalie **significative et diffuse** → **défavorable** (§ 8) ; limitation **diffuse** → **impossibilité** (§ 9).",
    "Section « Fondement de l'opinion… » qui **décrit et chiffre** l'anomalie (§ 20–27).",
],
pieges=[
    "Limitation **imposée par la direction** après acceptation → réserve ou démission, ou impossibilité (§ 11–14).",
    "Pas d'opinion non modifiée « morcelée » quand l'opinion d'ensemble est défavorable ou impossible (§ 15).",
    "🇨🇭 Démission : informer le **CA des motifs** (art. 730a, al. 3, CO, § A15-1).",
],
quiz=[
    ("Qu'est-ce que « diffus » ?", "Effets non limités à des éléments précis, ou part substantielle des comptes, ou informations **fondamentales** (§ 5)."),
    ("🇨🇭 Quel effet sur la recommandation à l'AG ?", "Une opinion modifiée influence la **recommandation** d'approbation (§ 15-1)."),
])

exam('isa706',
retenir=[
    "**Observation** : point **présenté** dans les comptes et fondamental (§ 8).",
    "**Autre point** : point **non présenté** dans les comptes mais pertinent (§ 10).",
],
pieges=[
    "Une observation **ne modifie pas** l'opinion et ne remplace pas une réserve (§ 9).",
    "Un point déjà **KAM** n'est pas répété en observation (§ 8).",
    "Usage **modéré**, sinon perte d'effet (§ A6).",
],
quiz=[
    ("Exemple d'observation ?", "Litige à l'issue incertaine, catastrophe, application anticipée d'une nouvelle norme (§ 8)."),
    ("Exemple d'autre point ?", "Restriction de diffusion du rapport, audit de l'exercice précédent par un autre auditeur (§ 10)."),
])

exam('isa710',
retenir=[
    "**Chiffres correspondants** (opinion sur l'exercice seul) vs **états financiers comparatifs** (opinion sur chaque exercice) (§ 2–3).",
    "🇨🇭 Chiffres de l'exercice précédent **obligatoires** selon le CO (art. 958d, al. 2) (§ 2-1).",
],
pieges=[
    "Motif de modification de l'an dernier **non résolu** → l'opinion le mentionne aussi cette année (§ 11).",
    "Exercice précédent **non audité** → le dire dans le rapport (§ 14).",
],
quiz=[
    ("Que vérifier sur les comparatifs ?", "Concordance avec les comptes précédents (ou retraitement correct) et **méthodes** cohérentes (§ 7)."),
])

exam('isa720',
retenir=[
    "Lire les **autres informations** du rapport annuel pour repérer des **incohérences significatives** (§ 14).",
    "**Pas d'opinion** sur les autres informations (§ 8–9).",
    "Section « Autres informations » avec le **résultat** de la lecture (§ 21–22).",
],
pieges=[
    "Anomalie dans les autres informations non corrigée → informer le gouvernement d'entreprise, puis rapport ou **démission** (§ 17–19).",
    "🇨🇭 Le **CA** est responsable du rapport de gestion (§ 22-1).",
],
quiz=[
    ("Que sont les autres informations ?", "Informations financières ou non du **rapport annuel**, hors comptes et rapport d'audit (§ 12)."),
])

exam('isa800',
retenir=[
    "Référentiel à **usage particulier** : conçu pour des utilisateurs **déterminés** (§ 6–7).",
    "Paragraphe d'**observation** obligatoire : comptes pouvant ne pas convenir à d'autres usages (§ 14).",
],
pieges=["Appliquer **toutes** les ISA-CH pertinentes (§ 9).", "Référentiel contractuel : les **états financiers** décrivent les interprétations importantes du contrat (§ 12) ; le **rapport** décrit leur but et les utilisateurs visés (§ 13)."],
quiz=[("Exemples de référentiels à usage particulier ?", "Base fiscale, base de trésorerie, clauses d'un contrat, exigences d'un régulateur (§ 1–3).")],
)

exam('isa805',
retenir=[
    "Audit d'un **état financier isolé** ou d'un **élément** (§ 1–3), avec un **seuil propre** (§ 10).",
    "Rapports **distincts** si l'on fait aussi les comptes complets (§ 12–14).",
],
pieges=["Opinion défavorable ou impossibilité sur les comptes complets : opinion non modifiée sur un élément seulement s'il n'est **pas une part importante** et en rapport **séparé** (§ 15–17)."],
quiz=[("Le seuil pour un élément isolé est-il le même que pour les comptes ?", "Pas forcément : il est fixé pour l'élément et **peut être inférieur** à celui des comptes complets, ce qui influe sur les procédures et l'évaluation des anomalies (§ A15).")],
)

exam('isa810',
retenir=[
    "Seulement si l'on est l'**auditeur des états complets** (§ 5).",
    "Opinion : états résumés **cohérents** avec les états audités, selon les critères appliqués (§ 9).",
],
pieges=["Rapport **pas antérieur** au rapport sur les états audités (§ 18) ; daté plus tard, il signale que les événements postérieurs ne sont pas reflétés (§ 12).", "Informations non auditées : les **distinguer** (§ 25)."],
quiz=[("Que vérifier sur des états résumés ?", "Mention de leur caractère résumé, **rapprochement** avec les états audités, application des critères (§ 8).")],
)

exam('nas890',
retenir=[
    "🇨🇭 L'auditeur vérifie l'**existence** du SCI, **pas son efficacité** (§ 11).",
    "Contrôles au **niveau de l'entité** (dont CGI) chaque année ; processus : **rotation** sur **3 ans** en général (§ 33–35).",
    "Documentation seule ou entretiens seuls **ne suffisent pas** ; le **walk-through** est très efficace (§ 14–18).",
    "Trois issues à l'AG : existence **confirmée**, **non confirmée**, confirmée **avec réserve** (§ 44–52).",
],
pieges=[
    "Quelques faiblesses n'empêchent pas de **confirmer** l'existence (§ 46).",
    "Pas de **documentation écrite** dans les domaines essentiels → existence **non confirmée** (§ 47).",
    "Non-confirmation : la mentionner **dans le rapport à l'AG**, pas seulement au CA (§ 54) ; et faire les contrôles de substance (§ 52).",
    "Composant **acquis** : intégré au plus tard l'**année suivante** (§ 69).",
],
chiffres=["Cycle de rotation des contrôles clés : **3 ans** en général (§ 35)."],
quiz=[
    ("Quels domaines couvrent les contrôles généraux informatiques ?", "Exploitation et réseau, logiciels système, **modifications de programmes**, **accès**, applications (§ 6)."),
    ("Quand confirmer avec réserve ?", "Quand un **domaine important** (filiale, processus) n'a pas de SCI au sens de la norme (§ 49)."),
    ("Qui vérifie le SCI à l'échelle du groupe ?", "Le **réviseur des comptes consolidés** (§ 55, § 59)."),
])
