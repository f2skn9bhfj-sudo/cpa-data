# Couche examen NA-CH : publications, cadre, ISQM, ISA-CH 200 à 265, NAS-CH 290. Mots propres.
from livre_lib import exam

exam('pp',
retenir=[
    "NA-CH = **ISA-CH** (ISA reprises avec adaptations suisses) + **NAS-CH 290 et 700** ; les NAS-CH 870, 880, 890 et 980 visent d'**autres missions d'assurance** et ne font pas partie des NA-CH (§ 13, § 22, § 69).",
    "Le **contrôle restreint** suit la **NCR**, pas la NA-CH (§ 11–12, § 62).",
    "On ne peut se réclamer des normes que si **toutes** les normes pertinentes ont été appliquées (§ 31).",
    "Les **RA** orientent la pratique mais sont **moins contraignantes** qu'une norme (§ 73).",
],
pieges=[
    "Un audit fait **uniquement selon les ISA** n'est pas conforme aux NA-CH sans les procédures et rapports suisses complémentaires (§ 59) — et l'inverse n'est pas garanti non plus (§ 58).",
    "Les versions allemande et française sont **équivalentes** : aucune ne prime (§ 32).",
    "Une publication sans date d'entrée en vigueur est obligatoire dès sa **transmission aux membres** (§ 36).",
],
chiffres=[
    "ISQM-CH 1 : en vigueur le **15.12.2025** ; transition d'un an pour les cabinets non surveillés → **15.12.2026** (§ 37).",
    "Normes IAASB reprises dans la traduction du **29 août 2024** (§ 21).",
],
quiz=[
    ("La NA-CH s'applique-t-elle au contrôle restreint ?", "Non : le contrôle restreint suit la **NCR** d'EXPERTsuisse et FIDUCIAIRE SUISSE (§ 11–12, § 62)."),
    ("Citez trois normes suisses NAS-CH.", "NAS-CH **290** (insolvabilité, perte de capital, surendettement), **700** (rapport du contrôle ordinaire), **890** (existence du SCI) — aussi 870, 880, 980 (§ 22)."),
    ("Un audit volontaire peut-il être fait selon les seules ISA ?", "Oui, si c'est convenu dans le mandat ; le rapport le précise (§ 56)."),
    ("Que sont les ISRS-CH 4400 et 4410 ?", "Des **services connexes** sans conclusion : procédures convenues (4400) et compilation (4410) (§ 70)."),
])

exam('cadre',
retenir=[
    "Le cadre conceptuel **n'est pas une norme** : il n'impose aucune exigence (§ 2).",
    "Cinq composantes : **relation tripartite**, **état de fait**, **critères**, **éléments probants**, **rapport** (§ 26).",
    "Assurance **raisonnable** → conclusion **positive** ; assurance **limitée** → conclusion **négative** (§ 14–16, § 84–86).",
    "Critères appropriés : **pertinents, complets, fiables, neutres, compréhensibles** (§ 44).",
],
pieges=[
    "Procédures convenues, compilation, conseil fiscal : ce **ne sont pas** des missions d'assurance (§ 17).",
    "On ne transforme pas une mission d'assurance en mission sans assurance (ou raisonnable → limitée) **sans motif raisonnable** (§ 25).",
    "Le caractère approprié de l'état de fait **ne dépend pas** du niveau d'assurance recherché (§ 41).",
    "Mission d'**attestation** (une autre partie évalue) ≠ mission **directe** (le professionnel évalue lui-même) (§ 12–13).",
],
quiz=[
    ("Quelles sont les trois parties d'une mission d'assurance ?", "Le **professionnel**, la **partie responsable** et les **destinataires visés** (§ 27)."),
    ("Formulez une conclusion d'assurance limitée.", "« Nous n'avons rien relevé qui nous laisse penser que… » : forme **négative** (§ 86)."),
    ("Que faire si les critères s'avèrent inappropriés après l'acceptation ?", "Envisager le **retrait** si la loi le permet ; si l'on poursuit : réserve ou conclusion défavorable si cela risque d'induire les destinataires en erreur, sinon réserve ou impossibilité de conclure (§ 92)."),
    ("Le risque lié à la mission peut-il être nul ?", "Non, rarement possible ou économique : l'assurance raisonnable est **inférieure à absolue** (§ 73)."),
])

exam('isqm1',
retenir=[
    "Approche **fondée sur les risques** : objectifs de qualité → risques liés à la qualité → réponses (§ 7–8, § 23–26).",
    "Huit composantes : processus d'évaluation des risques, gouvernance, éthique, acceptation, réalisation, ressources, information-communication, suivi (§ 23–47).",
    "Évaluation **annuelle** du SGQ par la personne qui en a la responsabilité ultime, avec trois conclusions possibles (§ 53–54).",
    "Réponses **obligatoires** : confirmation annuelle d'indépendance, plaintes et allégations, revue de la qualité pour les entités cotées (§ 34).",
],
pieges=[
    "La **revue de la qualité de la mission** elle-même relève d'ISQM-CH 2, pas d'ISQM-CH 1 (§ 2).",
    "Le cabinet reste **responsable** de son SGQ même s'il applique les exigences de son **réseau** (§ 48–49).",
    "Inspection a posteriori : par un professionnel qualifié qui **n'a pas participé** à la mission (§ 39, § 39-1).",
    "Une déficience se juge par sa **gravité** et son **caractère généralisé**, après recherche des **causes profondes** (§ 41).",
],
chiffres=[
    "Cabinets sous surveillance de l'État : SGQ au **15.12.2025** ; autres cabinets : **15.12.2026** (§ 13, § 13-1).",
    "Évaluation du SGQ : **au moins une fois l'an** (§ 9, § 53).",
    "Confirmation d'indépendance : **au moins une fois l'an** (§ 34).",
    "🇨🇭 Rotation du réviseur responsable (contrôle ordinaire) : **7 ans** au plus, puis **3 ans** d'interruption (art. 730a, al. 2, CO ; § A63-1).",
    "🇨🇭 Conservation des rapports et pièces importantes : **10 ans** (art. 730c CO ; § A85-1).",
],
quiz=[
    ("Quelles sont les trois conclusions possibles de l'évaluation annuelle du SGQ ?", "Assurance raisonnable ; assurance raisonnable **sauf** déficiences graves non généralisées ; **pas** d'assurance raisonnable (§ 54)."),
    ("Pour quelles missions une revue de la qualité est-elle obligatoire ?", "Audits d'**entités cotées**, missions où la loi l'exige, et en réponse à des risques liés à la qualité (§ 34)."),
    ("Qui doit avoir la responsabilité ultime du SGQ ?", "Le CEO / associé gérant ou l'organe de direction du cabinet (§ 20)."),
    ("Que signifie « approche proportionnée » ?", "Adapter le SGQ à la nature et à la taille du cabinet et de ses missions (§ 10)."),
])

exam('isqm2',
retenir=[
    "La RQM est une **évaluation objective** des **jugements importants** de l'équipe, faite par une personne **hors de l'équipe** (§ 8–9).",
    "Critères : compétence, temps, **autorité**, éthique et objectivité (§ 18).",
    "Le rapport **ne peut pas être daté** avant la fin de la RQM (§ 27 et [[nach:isa220:36]]).",
],
pieges=[
    "La RQM **ne remplace pas** la responsabilité de l'associé responsable (§ 9).",
    "Un ancien associé responsable ne peut être réviseur qu'après un **délai de viduité de 2 ans** (ou plus) (§ 19).",
    "Le réviseur ne revoit pas tout : il cible les **points et jugements importants** (§ 25).",
],
chiffres=[
    "Délai de viduité : **2 ans** minimum (§ 19).",
    "Application : exercices ouverts dès le **15.12.2025** (surveillés) / **15.12.2026** (autres) (§ 11, § 11-1).",
],
quiz=[
    ("Que doit faire le réviseur si ses doutes ne sont pas levés ?", "En informer l'associé ; si le désaccord subsiste, prévenir les personnes compétentes du cabinet qu'il **ne peut pas achever** la revue, ce qui bloque la date du rapport (§ 26, § 24)."),
    ("Le réviseur peut-il se faire assister ?", "Oui, par des assistants qualifiés, mais il garde la responsabilité de la revue (§ 20–21)."),
    ("Que revoit au minimum le réviseur ?", "Points et jugements importants, indépendance, consultations, participation de l'associé, états financiers et rapport (§ 25)."),
])

exam('isa200',
retenir=[
    "Objectif : **assurance raisonnable** que les comptes sont exempts d'anomalies significatives, puis **opinion** (§ 11).",
    "Trois attitudes : **éthique / indépendance**, **esprit critique**, **jugement professionnel** (§ 14–16).",
    "Risque d'audit = **risque d'anomalies significatives** (inhérent + contrôle) × **risque de non-détection** (§ 13, § 17).",
    "Déclarer la conformité aux NA-CH seulement si **toutes** les normes pertinentes ont été appliquées (§ 20).",
],
pieges=[
    "L'assurance raisonnable est **élevée mais pas absolue** : limites inhérentes (§ 5).",
    "Le **coût** ou la **difficulté** ne justifie pas l'omission d'une procédure nécessaire (§ A53–A55).",
    "Dérogation à une diligence : seulement **exceptionnellement**, avec procédure alternative **documentée** (§ 23).",
    "Les états financiers restent de la responsabilité de la **direction** : l'audit ne l'en décharge pas (§ 4).",
],
quiz=[
    ("Que fait l'auditeur si l'assurance raisonnable est impossible et qu'une réserve ne suffit pas ?", "Impossibilité d'exprimer une opinion ou **démission** si la loi le permet (§ 12)."),
    ("Qu'est-ce que l'esprit critique ?", "Une attitude interrogative, attentive aux indices d'anomalie, avec une évaluation critique des éléments probants (§ 13, § 15)."),
    ("Quand une norme est-elle « pertinente » ?", "Quand elle est en vigueur et que la situation qu'elle traite existe (§ 18)."),
    ("🇨🇭 Que vérifie le contrôle ordinaire selon l'art. 728a CO ?", "Comptes conformes à la loi, aux statuts et au référentiel, **proposition d'emploi du bénéfice**, **existence du SCI** (§ A1-2)."),
])

exam('isa210',
retenir=[
    "Conditions préalables : référentiel **acceptable** + **accord** de la direction sur ses trois responsabilités (comptes, contrôle interne, accès) (§ 6).",
    "Termes écrits : objectif, étendue, responsabilités, référentiel, forme du rapport (§ 10).",
    "Pas de changement de mission **sans motif raisonnable** (§ 14).",
],
pieges=[
    "Limitation d'étendue **imposée d'avance** menant à une impossibilité d'opinion → **refuser** la mission (§ 7).",
    "Une **limitation d'étendue** n'est pas un motif raisonnable pour transformer un audit en review (§ 15).",
    "🇨🇭 En audit légal, la **loi** fixe l'organe qui élit l'auditeur (SA : l'**AG**, art. 730 CO) ; la lettre de mission reste utile pour éviter les malentendus (§ A1-1, § A23).",
],
quiz=[
    ("Quelles sont les trois responsabilités que la direction doit reconnaître ?", "Établir les comptes selon le référentiel, mettre en place le **contrôle interne** nécessaire, donner **l'accès** à l'information et aux personnes (§ 6)."),
    ("Faut-il une nouvelle lettre de mission chaque année ?", "Non, mais apprécier chaque année s'il faut **réviser ou rappeler** les termes (§ 13)."),
    ("🇨🇭 Le droit comptable du CO est-il un référentiel acceptable ?", "Oui, un référentiel à **usage général** (§ A9-1), comme Swiss GAAP RPC (§ A8-1)."),
])

exam('isa220',
retenir=[
    "L'**associé responsable** assume la responsabilité **globale** de la qualité de la mission et doit être **suffisamment impliqué** (§ 13–15, § 40).",
    "Avant de dater le rapport : indépendance confirmée, revue des points importants, RQM terminée, divergences résolues (§ 21, § 32–38).",
    "🇨🇭 Indépendance (art. 728 CO) et **rotation** (art. 730a CO) ; vérifier **éligibilité, agrément et indépendance** avant d'accepter l'élection ou la réélection (§ 21-1, § 22-1).",
],
pieges=[
    "Déléguer des tâches **ne transfère pas** la responsabilité de l'associé (§ 15).",
    "L'associé n'a pas à tout revoir, mais doit revoir les zones de **jugement important** (§ 31).",
    "L'équipe affectée à la mission comprend aussi les personnes d'**autres cabinets**, mais ni les **experts externes** ni les **auditeurs internes** en assistance directe (§ 12).",
],
chiffres=["🇨🇭 Rotation du réviseur responsable : **7 ans** maximum, reprise après **3 ans** (art. 730a CO, § 21-1)."],
quiz=[
    ("Quand le rapport peut-il être daté s'il y a une revue de la qualité ?", "Seulement **après l'achèvement** de la RQM (§ 36)."),
    ("Que faire en cas de divergence d'opinions dans l'équipe ?", "La traiter selon les politiques du cabinet ; rapport daté seulement une fois **résolue** (§ 37–38)."),
    ("Que revoit l'associé à des moments clés ?", "Points importants, jugements importants (points difficiles ou litigieux), autres points pertinents (§ 31)."),
])

exam('isa230',
retenir=[
    "Documentation suffisante pour qu'un **auditeur expérimenté** sans lien avec la mission comprenne travaux, résultats et conclusions (§ 8).",
    "Noter **qui** a fait et **qui** a revu, avec les dates (§ 9).",
    "Après la mise en forme finale : **rien supprimer** avant la fin de la conservation (§ 15).",
],
pieges=[
    "Une information **contraire** à la conclusion finale doit être documentée avec la façon dont elle a été traitée (§ 11).",
    "Les brouillons **dépassés** n'ont pas à être conservés (§ A4).",
    "Modification après la mise en forme finale : documenter **raisons, auteur, date** (§ 16).",
],
chiffres=["Mise en forme finale : en général **60 jours** au plus après la date du rapport (§ A21).", "🇨🇭 Conservation : **10 ans** (art. 730c CO, § A23-1)."],
quiz=[
    ("Que faut-il documenter quand l'auditeur déroge à une diligence ?", "La raison et la procédure alternative mise en œuvre (§ 12)."),
    ("🇨🇭 Que doit consigner l'organe de révision selon l'art. 730c CO ?", "Toutes les prestations de révision fournies (§ 2-1)."),
    ("Que documenter si de nouvelles procédures sont faites après la date du rapport ?", "Circonstances, procédures, éléments obtenus, conclusions, auteur et réviseur (§ 13)."),
])

exam('isa240',
retenir=[
    "Deux fraudes : **information financière frauduleuse** et **détournement d'actifs** ; la différence avec l'erreur est l'**intention** (§ 2–3, § 12).",
    "Présomption de risque de fraude dans la **comptabilisation des produits** (§ 27).",
    "Trois procédures **toujours** requises contre le contournement des contrôles par la direction : écritures de journal, estimations (biais), opérations inhabituelles (§ 33).",
    "Les risques de fraude sont des **risques importants** (§ 28).",
],
pieges=[
    "La responsabilité **première** de prévention et de détection revient à la **direction** et au gouvernement d'entreprise (§ 4).",
    "Réfuter la présomption sur les produits → **documenter** pourquoi (§ 48).",
    "L'expérience passée d'honnêteté de la direction **ne dispense pas** de l'esprit critique (§ 13).",
    "🇨🇭 Le **secret de révision** (art. 730b CO) et le **secret professionnel** (art. 321 CP) limitent les annonces aux autorités (§ 44-1).",
],
quiz=[
    ("Quels sont les trois éléments du triangle de la fraude ?", "**Incitation / pression**, **occasion**, **justification / attitude** (§ 12, annexe 1)."),
    ("Qui informer d'une fraude impliquant la direction ?", "Le **gouvernement d'entreprise** (§ 42)."),
    ("Quelles réponses générales aux risques de fraude ?", "Personnel expérimenté et supervision, examen des méthodes comptables, **imprévisibilité** des procédures (§ 30)."),
    ("Que contient la revue rétrospective des estimations ?", "L'examen des estimations de l'exercice précédent pour détecter un **biais** de la direction (§ 33, § A46–A48)."),
])

exam('isa250',
retenir=[
    "Deux catégories de textes : à **effet direct** sur les comptes (éléments probants sur leur respect) et **autres** textes (procédures limitées) (§ 6–7).",
    "Procédures limitées : **demandes** à la direction et **inspection** de la correspondance avec les autorités (§ 15).",
    "🇨🇭 Annonce en deux temps : **CA** (art. 728c, al. 1, CO), puis **AG** pour les violations graves (§ 25-1, § 25-2).",
],
pieges=[
    "L'auditeur n'est **pas responsable** d'empêcher la non-conformité (§ 4–5).",
    "Les fautes **personnelles** sans lien avec l'activité ne sont pas des non-respects au sens de la norme (§ 12).",
    "Si le CA ne réagit pas, l'organe de révision peut **convoquer lui-même l'AG** au besoin (art. 699 CO, § 25-3).",
],
quiz=[
    ("Que faire face à une non-conformité suspectée ?", "Comprendre nature et circonstances, en **discuter** avec la direction, envisager un **avis juridique** (§ 19–21)."),
    ("Effet sur l'opinion d'une non-conformité significative mal traitée ?", "Réserve ou opinion **défavorable** (§ 26)."),
    ("🇨🇭 Que prévoient les lois spéciales (banques, assurances) ?", "Un **avis immédiat** possible à l'autorité de surveillance (§ 29-1)."),
])

exam('isa260',
retenir=[
    "Quatre familles de points : **responsabilités** de l'auditeur, **étendue et calendrier**, **constatations importantes**, **éthique et indépendance** (toutes les missions ; déclaration détaillée et honoraires pour les entités cotées) (§ 14–18).",
    "Communication **écrite** des constatations importantes si l'oral ne suffit pas (§ 20).",
    "🇨🇭 SA : communiquer au **CA dans son ensemble** ; le **rapport détaillé** (art. 728b, al. 1, CO) est écrit et remis avant l'approbation des comptes (§ 12-1, § A42-1, § A42-5).",
],
pieges=[
    "Communiquer l'étendue **sans compromettre** l'efficacité de l'audit (pas tout dévoiler) (§ 15).",
    "Si tous les membres du gouvernement d'entreprise dirigent l'entité, inutile de répéter une communication déjà faite (§ 13).",
    "Échange insuffisant → effet sur l'évaluation des risques et les éléments probants (§ 23).",
],
quiz=[
    ("Que contient la communication sur les constatations importantes ?", "Pratiques comptables qualitatives, difficultés, points discutés avec la direction, circonstances qui changent le rapport, autres points (§ 16)."),
    ("🇨🇭 Qui signe le rapport détaillé ?", "Le **réviseur responsable** (art. 728b, al. 3, CO, § A42-6)."),
    ("Comment documenter une communication orale ?", "Noter quand et avec qui elle a eu lieu (§ 24)."),
])

exam('isa265',
retenir=[
    "**Faiblesse significative** : assez importante pour mériter l'attention du gouvernement d'entreprise (§ 6).",
    "Faiblesses significatives → **par écrit**, en temps opportun, au gouvernement d'entreprise (§ 9) ; aussi à la direction (§ 10).",
    "🇨🇭 Contrôle ordinaire : faiblesses dans le **rapport détaillé** ; existence du SCI vérifiée et annoncée à l'AG (§ 5-1, § 10-1).",
],
pieges=[
    "L'auditeur **ne donne pas d'opinion** sur l'efficacité du contrôle interne : il le rappelle dans sa communication (§ 2, § 11).",
    "La gravité dépend de la **probabilité** et de l'**ampleur potentielle**, pas seulement d'une anomalie survenue (§ A5).",
    "PME : communication simplifiée, mais **l'écrit reste exigé** pour les faiblesses significatives (§ A18).",
],
quiz=[
    ("Citez deux indices de faiblesse significative.", "Fraude de la direction ; anomalie importante non détectée par les contrôles ; retraitement de comptes ; absence d'évaluation des risques (§ A7)."),
    ("Que doit contenir la communication écrite ?", "Description des faiblesses et effets potentiels, et la précision que l'audit ne vise pas une opinion sur le contrôle interne (§ 11)."),
])

exam('nas290',
retenir=[
    "Perte de capital : actifs − dettes < **moitié** de (capital + réserve légale issue du capital + réserve légale issue du bénéfice) (§ 4).",
    "Surendettement : dettes non couvertes **ni** aux valeurs d'exploitation **ni** aux valeurs de liquidation (§ 20).",
    "Exceptions à l'avis : **postposition** suffisante ou assainissement crédible dans les **90 jours** (§ 21).",
    "CA inactif → **rappel** avec délai, puis **avis subsidiaire** au tribunal si le surendettement est **manifeste** (§ 24–25).",
],
pieges=[
    "Insolvabilité : **pas d'obligation directe** pour l'organe de révision (§ 10).",
    "Perte de capital non traitée → annonce à l'AG, mais **pas** de convocation subsidiaire de l'AG (§ 14).",
    "L'organe ne peut **pas démissionner** pour éviter l'avis (§ 26) ; garanties et lettres de soutien **≠** postposition (§ A20).",
    "Opting-out + perte de capital → **contrôle restreint** par un réviseur agréé avant approbation (§ 15).",
],
chiffres=["Assainissement à court terme : **90 jours** après les comptes intermédiaires audités (§ 21).", "Seuil de perte de capital : **50 %** du capital et des réserves légales protégées (§ 4)."],
quiz=[
    ("Quelles valeurs pour les comptes intermédiaires en cas de surendettement ?", "Valeurs d'**exploitation** si la continuité est admise, sinon (ou si surendettement) valeurs de **liquidation** (§ 18–19)."),
    ("Quelles conditions pour réévaluer immeubles et participations ?", "Jusqu'à la **valeur réelle**, montant présenté à part, **attestation écrite** de l'organe de révision (§ 29–30)."),
    ("L'AG peut-elle révoquer l'organe de révision pour éviter l'avis ?", "Non : la révocation exige de **justes motifs** (art. 730a, al. 4, CO, § 28)."),
])
