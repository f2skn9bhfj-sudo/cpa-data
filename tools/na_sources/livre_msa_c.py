# MSA, parties II et III.3 : résumés des sous-sections (niveau 4) non traitées à part par les leçons. Mots propres.
from livre_lib import msa

msa('II.2.3.4', "Les **faits incompatibles** avec l'indépendance sont en principe les mêmes en contrôle ordinaire et restreint ; mais en **contrôle restreint**, l'organe de révision peut **collaborer à la comptabilité** et fournir d'autres prestations, à condition de supprimer le risque d'**autorévision** par des mesures internes d'organisation et de personnel (personnes différentes) ; par transparence, le **rapport de révision** le mentionne.")
msa('II.3.2.2', "Les entreprises qui appliquent les NA-CH respectent la norme de gestion (contrôle) de la qualité du cabinet et [[nach:isa220]] au niveau de la mission — obligatoire pour **toutes** les entreprises qui font des **contrôles ordinaires** ; celles qui appliquent les normes de l'IAASB respectent en plus **ISQM 1 et 2** ; pour les entreprises sous surveillance de l'État, l'ASR l'impose (art. 5 OSur-ASR). Voir [[nach:isqm1]].")

# III.3.6 Stratégie générale
msa('III.3.6.1', "La **stratégie générale** est le cœur de la planification (ISA-CH 300, 315, 330) : une approche **planifiée et axée sur les risques** permet d'identifier et d'évaluer les risques d'anomalies significatives et d'y répondre.")
msa('III.3.6.2', "La stratégie se construit par **phases** liées entre elles : connaissance de l'entreprise et évaluation des risques, connaissance du **SCI** et du système d'information, caractère significatif, puis choix des **réponses** (nature, calendrier, étendue) et des ressources.")

# III.3.8 Système de contrôle interne (composantes COSO)
msa('III.3.8.3', "**Évaluation des risques** par l'entreprise : identifier et analyser les risques importants pour ses objectifs ; seule une partie concerne la présentation des comptes ; elle sert de base aux **activités de contrôle** et l'auditeur juge si le processus est adapté à la taille de l'entreprise.")
msa('III.3.8.4', "**Activités de contrôle** : principes (quoi contrôler) et procédures (comment) qui garantissent l'application des décisions — autorisations, **séparation des fonctions**, rapprochements, contrôles d'accès, vérifications ; la **documentation des processus** permet d'en évaluer l'intégralité.")
msa('III.3.8.5', "**Information et communication** : identifier, enregistrer et transmettre les informations utiles, vers l'intérieur (comptabilité, contrôle de gestion) et l'extérieur (clients, organe de révision) ; les services hors comptabilité qui alimentent les comptes doivent être intégrés aux canaux d'information et aux contrôles.")
msa('III.3.8.6', "**Monitoring** (surveillance) : évaluation régulière et séparée du SCI par les responsables (dont l'audit interne) ; les faiblesses sont signalées à ceux qui peuvent agir, et les contrôles mis à jour (ajustements, formation).")

# III.3.9 Fraude
msa('III.3.9.4', """
- Réponses générales : personnel **expérimenté** et supervisé, examen des **méthodes comptables** subjectives, élément d'**imprévisibilité** ([[nach:isa240:30]]).
- Comptabilisation des **produits** (risque important présumé) : analytique détaillée par mois et par produit, **confirmation** des clauses et de l'absence d'accords parallèles, *cut-off* ([[msa:III.3.9.4.3]]).
- Contournement des contrôles par la direction, procédures exigées **quelle que soit** l'évaluation du risque ([[nach:isa240:33]]) : **tests d'écritures** (fin de période, week-ends et jours fériés, montants ronds, utilisateurs inhabituels), revue des **estimations**, opérations inhabituelles ([[msa:III.3.9.4.2]]).
""")
msa('III.3.9.6', "La **déclaration d'intégralité** (signée par l'organe supérieur et le responsable des comptes) reconnaît la responsabilité pour le SCI antifraude et confirme que toutes les **fraudes** avérées ou soupçonnées et les allégations ont été communiquées ([[msa:III.5.7]]).")
msa('III.3.9.7', "Fraude constatée : avertir **par écrit le CA** (art. 728c, al. 1, CO) ; informer l'**AG** si les violations sont graves ou si le CA ne réagit pas ; le **secret de révision** limite les annonces à des tiers.")
msa('III.3.9.8', "Si la fraude empêche de poursuivre la mission : en discuter avec le CA et la direction, respecter les obligations légales et professionnelles ; en SA, communiquer les **motifs** de la démission au CA (art. 730a, al. 3, CO), mentionnés dans l'annexe.")
msa('III.3.9.9', "Documenter les décisions de la **discussion d'équipe**, les risques de fraude identifiés (états financiers et assertions), les **réponses**, leurs résultats, les communications et, le cas échéant, pourquoi la présomption sur les **produits** est réfutée.")

# III.3.10 Société de services
msa('III.3.10.2', "Une fois les risques identifiés, déterminer si des éléments probants suffisants sont disponibles **dans l'entité** ; sinon, procédures complémentaires **chez la société de services** ou par un autre auditeur ([[nach:isa402:15]]).")
msa('III.3.10.3', "Les sociétés de services font auditer leurs contrôles selon **ISAE 3402** (international) ou **SSAE 18** (États-Unis, rapports **SOC 1**) : **type 1** = conception, **type 2** = conception et **efficacité** ; le **SOC 2** porte sur d'autres critères (sécurité, disponibilité…).")
msa('III.3.10.4', "Pas d'éléments probants suffisants sur les prestations → **limitation** : réserve ou impossibilité selon l'effet ; on ne cite **pas** l'auditeur de la société de services dans une opinion non modifiée ([[nach:isa402:21]]).")

# III.3.11 Informatique
msa('III.3.11.1', "L'informatique compte pour l'auditeur dans la mesure où elle traite les **données comptables**, des solutions simples aux **ERP** intégrés qui relient achats, stocks, ventes et comptabilité.")
msa('III.3.11.4', """
Modèle d'audit IT en **7 étapes** ; étapes 1 à 3 (planification et identification des risques) :
1. identifier les **processus métier** et les flux de données à partir des postes et assertions importants (analyse des écritures par type de mouvement) ;
2. identifier les **applications** de base et les **interfaces** pertinentes ;
3. identifier les **risques** et les **contrôles clés** (automatisés pour les opérations courantes, manuels pour les inhabituelles).
""")
msa('III.3.11.5', "Étapes 4 et 5 : **test de cheminement** (suivre une transaction type de l'initialisation au reporting) pour confirmer la compréhension du processus, puis évaluer si la **conception** des contrôles couvre les risques.")
msa('III.3.11.6', """
- Étape 6 : tester l'**efficacité** des contrôles sur toute la période — contrôles d'**application** (automatisés : un test suffit si les CGI sont efficaces) et **contrôles généraux informatiques** (développement et changements de programmes, exploitation, **accès** : suppression rapide des comptes des partants, revue des droits).
- Contrôles automatisés inchangés : tests recommandés **au moins tous les trois ans**.
""")
msa('III.3.11.7', "Étape 7 : **appréciation globale** de l'aptitude des contrôles clés à prévenir et corriger les anomalies significatives (conception, efficacité, faiblesses) et de son effet sur la stratégie d'audit.")
msa('III.3.11.8', "Tenir compte de l'informatique à chaque étape ; intégrer des **spécialistes IT** à l'équipe si nécessaire — l'auditeur responsable reste **responsable** du résultat.")
msa('III.3.11.9', "Questions particulières : certificats de **progiciels** (NAS-CH 870), **externalisation** (ISA-CH 402), **cybersécurité** comme risque pour les comptes, **migrations de données** (exhaustivité et exactitude du transfert), processus automatisés par **robots (RPA)** (contrôle des accès et des changements des robots).")

# III.3.13 Programme d'audit
msa('III.3.13.1', "Le programme regroupe les postes en **domaines d'audit** cohérents (cycles d'activité, processus interdépendants) plutôt que poste par poste.")
msa('III.3.13.2', "Le **calendrier** estime la durée totale et par domaine, du début des travaux au rapport ; travaux **anticipés** (intérim) à mettre à jour à la clôture.")
msa('III.3.13.3', "La **planification du personnel** compose l'équipe selon la taille, la complexité et l'expertise requise (spécialistes, experts) et le niveau de formation de chacun.")
msa('III.3.13.4', "Exemple de liste des aspects à considérer pour la stratégie et le programme : étendue de l'audit, objectifs de rapport et calendrier, facteurs importants (seuils, risques, changements), ressources et supervision.")
