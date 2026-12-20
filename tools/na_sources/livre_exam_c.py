# Couche examen NA-CH : ISA-CH 540 à 620. Mots propres.
from livre_lib import exam

exam('isa540',
retenir=[
    "Risque inhérent évalué avec **incertitude d'évaluation**, **complexité**, **subjectivité** (§ 4, § 16).",
    "Trois approches : événements **jusqu'à la date du rapport**, **tester le processus** de la direction (méthodes, hypothèses, données), **estimation / fourchette** de l'auditeur (§ 18–29).",
    "Revue **rétrospective** des estimations de l'exercice précédent (§ 14).",
    "Conclusion : estimation **raisonnable** ou **erronée** (§ 35).",
],
pieges=[
    "Un écart entre estimation et dénouement **n'est pas forcément** une erreur (§ A55–A60).",
    "La fourchette de l'auditeur ne contient que des montants **étayés et raisonnables** (§ 29).",
    "Chercher des **indices de biais** même si chaque estimation paraît raisonnable (§ 32).",
    "Hypothèse **importante** : une variation raisonnable change significativement l'estimation (§ A42).",
],
quiz=[
    ("La revue rétrospective sert-elle à juger après coup la direction ?", "Non : elle aide à **évaluer les risques** et à détecter un biais (§ 14, § A55–A60)."),
    ("Que doit contenir la déclaration écrite sur les estimations ?", "Que les **méthodes, hypothèses et données** utilisées sont appropriées (§ 37)."),
    ("Si la direction n'a pas compris l'incertitude d'évaluation ?", "Lui demander des travaux supplémentaires ou établir une **estimation / fourchette** propre (§ 27)."),
])

exam('isa550',
retenir=[
    "Transactions importantes **hors du cours normal** avec des parties liées = **risques importants** (§ 18).",
    "Partie liée à **influence dominante** = facteur de risque de fraude (§ 19).",
    "Parties liées non communiquées → informer l'équipe, recenser, comprendre pourquoi, substance, intention ? (§ 22).",
],
pieges=[
    "« Conditions de marché » affirmées par la direction → éléments probants **suffisants** exigés (§ 24).",
    "Rester attentif en lisant **confirmations bancaires, juridiques et procès-verbaux** (§ 15).",
    "Indices de parties liées cachées : cautionnements, locaux ou services fournis sans contrepartie, accords circulaires, opérations avec des sociétés offshore (§ A23, § A25).",
],
quiz=[
    ("Que demander à la direction sur les parties liées ?", "Leur **identité**, la **nature** des relations, les **transactions** de l'exercice (§ 13)."),
    ("Pour une transaction importante hors du cours normal ?", "Lire les contrats, évaluer la **logique économique**, vérifier **autorisation** et présentation (§ 23)."),
])

exam('isa560',
retenir=[
    "Procédures jusqu'à la **date du rapport** : demandes, procès-verbaux, derniers comptes intermédiaires (§ 6–7).",
    "Après le rapport : **pas d'obligation de rechercher**, mais réagir à un fait connu (§ 10, § 14).",
    "🇨🇭 Fait connu **entre la fin de l'audit et l'AG** : le CA le commente, sinon l'organe de révision le signale à l'AG (§ 17-1).",
],
pieges=[
    "Rapport sur des comptes modifiés : pas daté avant leur **approbation** ; **double datation** possible (§ 11–12, § A13).",
    "Après publication : nouveau rapport avec **paragraphe d'observation** (§ 16).",
    "Événement **ajustant** (situation à la clôture) ≠ **non ajustant** (né après) (§ 2).",
],
quiz=[
    ("Exemple d'événement ajustant ?", "Faillite après la clôture d'un client dont la créance était déjà douteuse (§ 2)."),
    ("Que faire si la direction refuse de modifier des comptes déjà publiés ?", "Informer le gouvernement d'entreprise puis prendre des mesures pour éviter qu'on se fie au rapport (§ 17)."),
])

exam('isa570',
retenir=[
    "Apprécier l'évaluation de la direction sur au moins **12 mois** après la clôture (§ 13).",
    "Doute important → procédures supplémentaires : plans d'action, prévisions de trésorerie, faits postérieurs, déclarations écrites (§ 16).",
    "Incertitude significative bien décrite → opinion **non modifiée** + section dédiée ; mal décrite → réserve / défavorable (§ 22–23).",
    "Principe de continuité inapproprié → opinion **défavorable** (§ 21).",
],
pieges=[
    "L'audit **ne garantit pas** la survie de l'entité (§ 7).",
    "« Close call » : événements identifiés sans incertitude significative → vérifier quand même les **informations** (§ 20).",
    "🇨🇭 Cessation envisagée dans les **12 mois** → valeurs de **liquidation** (art. 958a CO, § A27-1) ; obligations de l'art. 725b (§ 6-1).",
    "**Retard** dans l'approbation des comptes → en chercher la cause (§ 26).",
],
chiffres=["Horizon minimal : **12 mois** après la date de clôture (§ 13).", "🇨🇭 Valeurs de liquidation si cessation dans les **12 mois** (§ A27-1)."],
quiz=[
    ("Où l'incertitude significative apparaît-elle dans le rapport ?", "Dans une section « **Incertitude significative liée à la continuité d'exploitation** » (§ 22)."),
    ("Citez trois indices financiers de doute.", "Fonds propres négatifs, emprunts à échéance sans refinancement, flux de trésorerie négatifs (§ A3)."),
    ("Que faire si la direction refuse de faire l'évaluation ?", "En évaluer les conséquences sur le rapport (§ 24)."),
])

exam('isa580',
retenir=[
    "Deux déclarations **obligatoires** : établissement des comptes selon le référentiel ; informations et accès fournis, toutes les transactions enregistrées (§ 10–11).",
    "Datées **au plus près** de la date du rapport, **jamais après** (§ 14).",
    "Déclarations obligatoires non fournies ou non fiables → **impossibilité d'exprimer une opinion** (§ 20).",
],
pieges=[
    "Une déclaration ne **remplace jamais** une procédure possible : elle ne suffit jamais seule (§ 4).",
    "Doute sur l'**intégrité** de la direction → réévaluer la fiabilité de **toutes** ses déclarations (§ 16).",
    "🇨🇭 Le CA est responsable des comptes (art. 716a CO) ; obligation de renseigner (art. 730b CO) (§ 8-1, § 11-1).",
],
quiz=[
    ("Quelle forme ont les déclarations écrites ?", "Une **lettre d'affirmation** adressée à l'auditeur (§ 15)."),
    ("Quelles périodes couvrent-elles ?", "**Tous** les exercices et périodes visés par le rapport (§ 14)."),
])

exam('isa600',
retenir=[
    "Approche **fondée sur les risques** : l'auditeur du groupe définit les **composants** et où faire des travaux (§ 4–5, § 22).",
    "L'auditeur du groupe reste **seul responsable** et doit être **suffisamment impliqué** dans les travaux des auditeurs de composants (§ 11, § 16).",
    "**Seuil de planification du composant** < seuil de planification du groupe pour limiter le **risque d'agrégation** (§ 14, § 35).",
],
pieges=[
    "Ne **pas mentionner** l'auditeur d'un composant dans le rapport (sauf loi) (§ 53).",
    "Restriction d'accès **imposée par la direction** → refus / démission ou impossibilité d'opinion (§ 21).",
    "Le MSA 2024 décrit encore l'**ancienne** ISA-CH 600 : à l'examen, raisonner avec la norme **révisée** ([[msa:IV.1.3]]).",
],
quiz=[
    ("Qu'est-ce que le risque d'agrégation ?", "Le risque que les anomalies non corrigées et non détectées des composants **cumulées** dépassent le seuil du groupe (§ 14)."),
    ("Que communiquer au gouvernement d'entreprise du groupe ?", "L'approche, les préoccupations sur la qualité des travaux des composants, les **limitations**, les fraudes impliquant la direction (§ 57)."),
    ("Que documenter en audit de groupe ?", "Les composants retenus et pourquoi, la compétence des auditeurs de composants, leur direction et supervision (§ 59)."),
])

exam('isa610',
retenir=[
    "Évaluer l'audit interne : **objectivité**, **compétence**, **approche systématique** (§ 15).",
    "L'auditeur externe garde **tous les jugements importants** (§ 18).",
    "Assistance directe : seulement si la loi le permet, avec accords **écrits** (§ 26, § 33).",
],
pieges=[
    "Moins d'audit interne utilisé dans les zones de **risque élevé** et de **jugement** (§ 18).",
    "Pas d'assistance directe sur des travaux auxquels l'auditeur interne a **participé** et dont l'audit interne a rendu ou rendra compte à la direction ou au gouvernement d'entreprise (§ 30).",
    "La responsabilité de l'auditeur externe n'est **jamais réduite** (§ 11).",
],
quiz=[
    ("Comment vérifier les travaux de l'audit interne utilisés ?", "Procédures suffisantes, y compris de la **réexécution** (§ 23–24)."),
])

exam('isa620',
retenir=[
    "Expert = expertise **hors comptabilité et audit** (§ 1, § 6).",
    "Évaluer **compétence, capacités, objectivité** (§ 9) ; convenir par écrit de l'étendue et des rôles (§ 11).",
    "Évaluer conclusions, **hypothèses et méthodes**, **données de base** (§ 12).",
],
pieges=[
    "Ne pas citer l'expert dans une opinion **non modifiée** (sauf loi) (§ 14).",
    "L'expert de la **direction** relève d'ISA-CH 500, pas d'ISA-CH 620 (§ 2).",
],
quiz=[
    ("Exemples d'experts ?", "Évaluateur immobilier, **actuaire**, ingénieur, juriste (§ A1–A9)."),
    ("Travaux de l'expert inadéquats ?", "Convenir de travaux supplémentaires ou faire d'autres procédures (§ 13)."),
])
