# Couche examen NA-CH : ISA-CH 300 à 530. Mots propres.
from livre_lib import exam

exam('isa300',
retenir=[
    "Planifier = **stratégie générale** (étendue, calendrier, orientation) + **programme de travail** (procédures détaillées) (§ 7–9).",
    "La planification est **continue** : mettre à jour stratégie et programme quand les circonstances changent (§ 10).",
    "Travaux préliminaires : acceptation / maintien, éthique et indépendance, termes de la mission (§ 6).",
],
pieges=[
    "La planification n'est **pas une phase isolée** au début de l'audit (§ A2).",
    "Documenter aussi les **changements importants** apportés en cours d'audit et leurs raisons (§ 12).",
    "Premier audit : contacter l'**auditeur précédent** dans le respect de l'éthique (§ 13).",
],
quiz=[
    ("Que contient le programme de travail ?", "Nature, calendrier et étendue des procédures d'**évaluation des risques**, des procédures **complémentaires** et des autres procédures (§ 9)."),
    ("Qui participe à la planification ?", "L'**associé responsable** et les membres clés de l'équipe (§ 5)."),
])

exam('isa315',
retenir=[
    "Le **risque inhérent** se situe sur un **spectre**, selon probabilité et ampleur, à l'aide des cinq facteurs : **complexité, subjectivité, changement, incertitude, biais / fraude** (§ 4–5, § 31).",
    "Risque inhérent et risque lié au contrôle sont évalués **séparément** ; sans test des contrôles, le risque lié au contrôle est **maximal** (§ 34).",
    "Cinq composantes du SCI : environnement de contrôle, évaluation des risques, suivi, système d'information, activités de contrôle (§ 21–26).",
    "Pour les contrôles identifiés : évaluer la **conception** et la **mise en œuvre**, pas l'efficacité (§ 26).",
],
pieges=[
    "Une **demande d'informations** seule ne suffit pas : il faut aussi procédures analytiques et observation / inspection (§ 14).",
    "Procédures d'évaluation des risques **sans biais** : ne pas chercher seulement ce qui confirme (§ 13).",
    "Un **risque important** est tout en haut du spectre — pas simplement un « gros montant » (§ 12, § 32).",
    "Revoir la conclusion sur les postes **significatifs mais non importants** (§ 36).",
],
quiz=[
    ("Qu'est-ce qu'une assertion pertinente ?", "Une assertion pour laquelle un risque d'anomalie significative est **raisonnablement possible** (§ 12)."),
    ("Quels contrôles l'auditeur doit-il identifier dans les activités de contrôle ?", "Ceux sur les **risques importants**, sur les **écritures de journal**, ceux qu'il prévoit de **tester**, et d'autres jugés utiles (§ 26)."),
    ("Quand doit-il réviser son évaluation des risques ?", "Dès qu'il obtient des informations **incohérentes** avec ses éléments probants initiaux (§ 37)."),
    ("Que doit couvrir la discussion d'équipe ?", "L'application du référentiel et la **vulnérabilité** des comptes aux anomalies, fraude comprise (§ 17)."),
])

exam('isa320',
retenir=[
    "**Seuil global** (états financiers dans leur ensemble), **seuils spécifiques** (postes sensibles), **seuil de planification** (plus bas) (§ 10–11).",
    "Points de départ usuels : **5 %** du résultat avant impôt (but lucratif), **1 %** des produits ou charges (non lucratif) (§ A8).",
    "Réviser les seuils si de nouvelles informations l'auraient changé (§ 12).",
],
pieges=[
    "Pas de seuil en dessous duquel **tout** est insignifiant : la **nature** peut rendre une petite anomalie significative (§ 6).",
    "Résultat volatil ou proche de zéro → résultat **normalisé** ou autre base (§ A5) ; PME propriétaire-dirigeant → résultat **avant rémunération** (§ A9).",
    "Le seuil de planification n'est **pas mécanique** (§ A13).",
],
chiffres=["**5 %** du résultat avant impôt ; **1 %** des produits / charges (§ A8).", "🇨🇭 Fourchettes usuelles du MSA (3–10 %, 1–3 %…) : [[msa:III.3.5]]."],
quiz=[
    ("Que documenter sur les seuils ?", "Les montants (global, spécifiques, planification), les **facteurs** retenus et leurs **modifications** (§ 14)."),
    ("Si le seuil global baisse en cours d'audit ?", "Vérifier si le seuil de planification et les procédures restent adaptés (§ 13)."),
    ("Exemple de seuil spécifique ?", "Rémunération des dirigeants, transactions avec des parties liées, informations sectorielles (§ 10)."),
])

exam('isa330',
retenir=[
    "Plus le risque est élevé, plus les éléments probants doivent être **convaincants** (§ 7).",
    "**Toujours** des contrôles de substance sur chaque poste significatif, quel que soit le risque (§ 18).",
    "Toujours : rapprocher les comptes de la comptabilité et examiner les **écritures de clôture** (§ 20).",
    "Risque important : procédures **spécifiques** ; en substance pure, inclure des **tests de détail** (§ 21).",
],
pieges=[
    "Contrôles sur un **risque important** : à tester **cette année**, pas de rotation (§ 15).",
    "Contrôle **modifié** → tester cette année ; **inchangé** → au moins **une fois tous les trois audits** (§ 14).",
    "Tests à une date **intermédiaire** : couvrir la période restante (§ 12, § 22).",
],
chiffres=["Rotation des tests de contrôles inchangés : au moins **1 audit sur 3** (§ 14)."],
quiz=[
    ("Quelle différence entre test de procédures et contrôle de substance ?", "Le premier teste l'**efficacité des contrôles** ; le second cherche directement des **anomalies** (tests de détail, analytiques) (§ 4)."),
    ("Réponses générales aux risques au niveau des états financiers ?", "Équipe expérimentée, supervision accrue, **imprévisibilité**, changement de nature ou de calendrier des procédures (§ 5)."),
    ("Que faire si on n'a pas assez d'éléments probants ?", "Réserve ou **impossibilité** d'exprimer une opinion (§ 27)."),
])

exam('isa402',
retenir=[
    "Comprendre les prestations de la société de services et leur effet sur le **contrôle interne** de l'entité (§ 9–11).",
    "**Type 1** : conception à une date ; **Type 2** : conception **et efficacité** sur une période (§ 8).",
    "Vérifier les **contrôles complémentaires** prévus chez l'entité utilisatrice (§ 14, § 17).",
],
pieges=[
    "Un rapport de type 1 **ne prouve pas** le fonctionnement des contrôles (§ 8, § 16).",
    "Ne **pas mentionner** l'auditeur de la société de services dans une opinion non modifiée (§ 21).",
    "🇨🇭 Audit **de groupe** : un Shared Service Center intragroupe n'est pas une externalisation au sens de la norme (§ 5-1) ; mais pour les comptes **statutaires** de la société du groupe, la norme s'applique (§ A0-2).",
    "Exceptions ou opinion modifiée dans un rapport de **type 2** : il n'est **pas automatiquement** inutilisable, on les apprécie (§ A38) ; éléments insuffisants sur les prestations → **limitation** : réserve ou impossibilité selon l'effet (§ 20, § A42).",
],
quiz=[
    ("Que vérifier dans un rapport de type 2 ?", "La **période** couverte, les contrôles complémentaires, la pertinence des tests et leurs **résultats** (§ 17)."),
    ("Méthode carve-out ?", "Le rapport **exclut** les prestations d'un sous-traitant : l'auditeur doit les traiter à part (§ 18)."),
])

exam('isa450',
retenir=[
    "Cumuler toutes les anomalies sauf les **manifestement insignifiantes** (§ 5).",
    "Demander de **tout corriger** ; refus → comprendre pourquoi (§ 8–9).",
    "Réapprécier le seuil avant d'évaluer les anomalies non corrigées (§ 10–11).",
],
pieges=[
    "Une anomalie sous le seuil peut être **significative par sa nature** (covenant, tendance, fraude, partie liée, bénéfice → perte) (§ A21–A23).",
    "Tenir compte des anomalies non corrigées des **exercices antérieurs** (§ 11).",
    "Déclaration écrite : la direction estime l'effet **non significatif**, avec un **résumé** joint (§ 14).",
],
quiz=[
    ("Trois types d'anomalies ?", "**Avérées**, **de jugement** (estimations), **extrapolées** (sondages) (§ A6)."),
    ("Que faire si le cumul approche le seuil ?", "Revoir la **stratégie** et le **programme** (§ 6)."),
])

exam('isa500',
retenir=[
    "Éléments probants **suffisants** (quantité) et **appropriés** (pertinence + fiabilité) (§ 5–6).",
    "Sept procédures : inspection, observation, confirmation, contrôle arithmétique, réexécution, analytiques, demandes (§ A14–A29).",
    "Informations de l'entité : vérifier **exactitude et exhaustivité** (§ 9).",
],
pieges=[
    "La sélection d'**éléments spécifiques** ne permet **pas d'extrapoler** à la population (§ A65–A66).",
    "Une **demande d'informations** ne suffit généralement pas **à elle seule** à prouver l'absence d'anomalie significative ou l'efficacité des contrôles (§ A6).",
    "Expert de la direction : évaluer compétence, capacités et **objectivité** (§ 8).",
],
quiz=[
    ("Classez par fiabilité : copie / original, oral / écrit, interne / externe.", "Original > copie, écrit > oral, externe indépendant > interne (§ A35–A38)."),
    ("Que faire si deux éléments probants se contredisent ?", "Modifier ou ajouter des procédures et évaluer l'effet sur le reste de l'audit (§ 11)."),
])

exam('isa501',
retenir=[
    "Stocks significatifs → **assister à l'inventaire** (sauf impraticable) (§ 4).",
    "Litiges : lettre aux **avocats** préparée par la direction, envoyée par l'auditeur, réponse **directe** (§ 10).",
    "Déclarations écrites sur les litiges (§ 12).",
],
pieges=[
    "Distance ou coût **ne rendent pas** l'inventaire impraticable (§ A12–A14).",
    "Inventaire à une autre date : tester les **mouvements** jusqu'à la clôture (§ 5).",
    "Refus de contacter l'avocat sans alternative → **opinion modifiée** (§ 11).",
],
quiz=[
    ("Que fait l'auditeur pendant l'inventaire ?", "Évaluer les instructions, **observer** les comptages, **inspecter** les stocks, faire des **tests de comptage** (§ 4)."),
    ("Stocks chez un tiers ?", "**Confirmation** et/ou inspection ou autres procédures (§ 8)."),
])

exam('isa505',
retenir=[
    "L'auditeur garde le **contrôle** de tout le processus de confirmation (§ 7).",
    "Non-réponse → procédures **alternatives** (§ 12) ; divergence → **enquêter** (§ 14).",
    "Refus de la direction : évaluer les raisons et le **risque de fraude** (§ 8–9).",
],
pieges=[
    "Confirmation **négative seule** : seulement si risque faible, petits soldes homogènes, très peu de divergences attendues… (§ 15).",
    "Si une réponse positive est **indispensable**, les alternatives ne suffisent pas (§ 13).",
    "Une réponse **orale** n'est pas une confirmation externe (§ A11–A16).",
],
quiz=[
    ("Demande positive vs négative ?", "Positive : réponse **dans tous les cas** ; négative : réponse **seulement en cas de désaccord** (§ 6)."),
    ("🇨🇭 Que contient une confirmation bancaire ?", "Les soldes, engagements, garanties et autres relations de l'entité avec la banque (§ A1-1)."),
])

exam('isa510',
retenir=[
    "Vérifier le **report** des soldes de clôture, la **permanence des méthodes** et le rapport de l'auditeur précédent (§ 5–9).",
    "🇨🇭 Missions initiales suisses : aussi après un **contrôle restreint** ou sans audit (§ 4-1, § 5-1).",
],
pieges=[
    "Un contrôle restreint précédent n'apporte qu'une **assurance limitée** sur l'ouverture (§ 5-1).",
    "Motif de réserve précédent toujours pertinent → **modifier** l'opinion de l'exercice (§ 13).",
    "🇨🇭 Lever le **secret de révision** pour consulter l'auditeur précédent (§ A5-1).",
],
quiz=[
    ("Pas d'éléments suffisants sur l'ouverture ?", "Réserve ou **impossibilité** d'exprimer une opinion (§ 10)."),
    ("Comment vérifier des stocks d'ouverture ?", "Observer un inventaire en cours d'exercice et **remonter** les mouvements (§ A3–A7)."),
])

exam('isa520',
retenir=[
    "Procédure analytique de substance : adaptée à l'assertion, données **fiables**, attente **précise**, **écart acceptable** fixé (§ 5).",
    "Analytique **obligatoire en fin d'audit** pour vérifier la cohérence des comptes (§ 6).",
    "Écart → **corroborer** les explications de la direction (§ 7).",
],
pieges=[
    "Plus le risque évalué est élevé, plus l'**écart acceptable** sans investigation doit être **faible** (et les données fiables) (§ A12–A16).",
    "L'analytique de fin d'audit peut révéler un **risque non identifié** (§ A17–A19).",
],
quiz=[
    ("Pour quels postes l'analytique de substance convient-elle ?", "Gros volumes d'opérations **prévisibles** : salaires, intérêts, loyers (§ A6–A11)."),
])

exam('isa530',
retenir=[
    "Chaque unité de la population doit avoir une **chance d'être sélectionnée** (§ 8).",
    "Tests de détail : **extrapoler** les anomalies (§ 14).",
    "Procédure impossible sur un élément → le traiter comme une **déviation / anomalie** (§ 11).",
],
pieges=[
    "Une **anomalie isolée** n'est admise que dans des cas extrêmement rares, preuves à l'appui (§ 13).",
    "La sélection **par blocs** est rarement appropriée (annexe 4).",
    "Tests de contrôles : pas d'extrapolation, le taux de l'échantillon est le taux estimé (§ A20).",
],
quiz=[
    ("Risque d'échantillonnage ?", "Risque que la conclusion tirée de l'échantillon **diffère** de celle tirée de toute la population (§ 5)."),
    ("Qu'est-ce qui augmente la taille de l'échantillon ?", "Risque plus élevé, anomalie **tolérable plus faible**, anomalies attendues plus élevées (annexes 2 et 3)."),
])
