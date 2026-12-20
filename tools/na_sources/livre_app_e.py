# Modalités d'application : chaque rubrique (ISA-CH 600 à 810, NAS-CH 700). Mots propres.
from livre_lib import app

app('isa600',
('Définitions', "Risque d'**agrégation**, composant (défini par l'auditeur du groupe), auditeur et direction d'un composant, associé du groupe, états financiers du groupe (§ A19–A28)."),
('Responsabilités de l’équipe dirigeante', "L'associé du groupe crée un environnement de qualité et s'implique suffisamment, y compris dans les travaux des auditeurs des composants (§ A29–A31)."),
('Acquisition', "Discussion d'équipe (y compris auditeurs des composants), connaissance du groupe et de son environnement, **contrôles à l'échelle du groupe**, activités centralisées, instructions de reporting ; informations venant des auditeurs des composants (§ A88–A107)."),
('Identification', "Risques des comptes du groupe, y compris liés à la **consolidation** et à la **fraude** ; apport des auditeurs des composants (§ A108–A115)."),
('Événements postérieurs', "Procédures au niveau du groupe et des composants jusqu'à la date du rapport (§ A150)."),
('Évaluation du caractère suffisant', "Éléments probants suffisants et effet des anomalies **cumulées** (non corrigées) et des limitations sur l'opinion du groupe (§ A151–A156)."),
('Rapport de', "Pas de mention de l'auditeur d'un composant ; exception si la loi l'impose, sans réduire la responsabilité (§ A157–A158)."),
('Communications avec la direction du groupe', "Fraudes, faiblesses du contrôle interne, points sur les travaux des composants, à communiquer à la direction et au gouvernement d'entreprise du groupe (§ A159–A165)."),
('Documentation', "Fondement du choix des composants, compétence des auditeurs des composants, direction et supervision, accès limité à leur documentation ; annexes (contrôle interne du groupe, situations de risque) (§ A166 et annexes)."),
)

app('isa610',
('Définition', "La fonction d'audit interne évalue et conseille sur la **gouvernance**, la **gestion des risques** et le **contrôle interne** ; ses activités peuvent ou non être pertinentes pour l'audit (§ A1–A4)."),
('Déterminer s’il est possible d’utiliser', "Évaluer **objectivité** et **compétence** (statut, rattachement, formation), approche **systématique** (planification, qualité) ; domaines où l'utilisation est appropriée, moins dans les zones de jugement ou de risque élevé (§ A5–A23)."),
('Utilisation', "Coordination avec l'audit interne, procédures pour juger l'adéquation de ses travaux, dont la **réexécution** (§ A24–A30)."),
('Déterminer s’il est possible d’avoir recours', "Assistance directe : loi applicable, menaces à l'objectivité, compétence, travaux qui peuvent être confiés ou non (§ A31–A39)."),
('Recours', "Direction, supervision et revue renforcées, accords écrits de l'entité et des auditeurs internes (§ A40–A41)."),
)

app('isa620',
('Définition', "Expert dans un domaine **hors comptabilité et audit** (évaluation, actuariat, droit, ingénierie, environnement…), interne ou externe au cabinet (§ A1–A3)."),
('Détermination', "Faire appel à un expert pour comprendre l'entité, évaluer les risques, concevoir les procédures ou évaluer les éléments probants quand l'expertise manque (§ A4–A9)."),
('Nature, calendrier', "Procédures adaptées au risque, à la complexité, à l'importance du travail de l'expert et aux politiques du cabinet (§ A10–A13)."),
('Compétence', "Compétence et capacités (qualification, réputation), **objectivité** (intérêts, relations avec l'entité) (§ A14–A20)."),
('Prise de connaissance', "Comprendre le domaine de l'expert pour définir ses travaux et les évaluer (§ A21–A22)."),
('Accord', "Convenir de la nature, de l'étendue et des objectifs, des rôles, de l'accès aux papiers de travail, des communications et de la **confidentialité** (modèle en annexe) (§ A23–A31)."),
('Évaluation', "Conclusions pertinentes et cohérentes, **hypothèses et méthodes** appropriées, **données** de base exactes et complètes ; travaux inadéquats → mesures (§ A32–A40)."),
('Référence', "Pas de mention dans une opinion non modifiée ; mention possible pour expliquer une opinion modifiée, sans réduire la responsabilité (§ A41–A42)."),
)

for _id in ('isa700', 'nas700'):
    app(_id,
    ('Aspects qualitatifs', "Juger les **aspects qualitatifs** des méthodes comptables, y compris les indices de **biais** de la direction (§ A1–A3)."),
    ('Caractère approprié', "Les informations sur les méthodes comptables sont-elles appropriées et compréhensibles (§ A4) ?"),
    ('Pertinence', "Informations **pertinentes, fiables, comparables et compréhensibles** (§ A5)."),
    ('Informations fournies', "Les comptes expliquent-ils l'effet des opérations et événements **importants** sur la situation et les résultats (§ A6) ?"),
    ('Déterminer si', "Présentation **sincère** (image fidèle) : présentation d'ensemble, structure, contenu, opérations sous-jacentes (§ A7–A9)."),
    ('Description', "Le référentiel doit être **décrit** correctement ; référence à plus d'un référentiel seulement si les deux sont respectés (§ A10–A15)."),
    ('Forme de l', "Opinion non modifiée ou modifiée ([[nach:isa705]]) ; comptes de conformité trompeurs (§ A16–A17)."),
    ('Rapport de', "Titre, destinataire, opinion, fondement (éthique, indépendance), groupe, KAM, responsabilités de la direction et de l'auditeur (avec emplacement : rapport, annexe, site d'une autorité), autres obligations, nom, signature, date ; rapports prescrits par la loi (§ A18–A78)."),
    ('Informations supplémentaires', "Informations non exigées : couvertes par l'opinion si elles font partie intégrante des comptes, sinon clairement **distinguées** (§ A79–A85)."),
    )

app('isa701',
('Champ', "Les KAM renforcent la **transparence** du rapport ; lien avec l'opinion, la continuité et les autres sections ; pas un substitut à une opinion modifiée (§ A1–A8)."),
('Communication avec', "Échanger avec le gouvernement d'entreprise, tôt, sur les KAM envisagés et leur formulation (§ A60–A63)."),
('Documentation', "Documenter pourquoi chaque point a été retenu ou non comme KAM (§ A64)."),
)

app('isa705',
('Types', "Tableau : la **nature** du problème (anomalie ou limitation) et son **caractère diffus** déterminent le type d'opinion (§ A1)."),
('Communication avec', "Prévenir le gouvernement d'entreprise permet d'obtenir des informations et de confirmer les faits (§ A27)."),
)

app('isa706',
('Relation', "Un point déjà KAM n'est pas répété en observation ; l'observation vise des points **fondamentaux** non retenus comme KAM (§ A1–A3)."),
('Situations', "Exemples : litige incertain, application anticipée d'une norme, catastrophe aux effets importants ; usage modéré (§ A4–A6)."),
('Inclusion', "Section « **Observation** » claire, renvoyant à la note des comptes, sans information nouvelle (§ A7–A8)."),
('Paragraphes relatifs', "Autres points : compréhension de l'audit (impossibilité de démissionner), des responsabilités, rapports sur plusieurs jeux de comptes, **restriction** de diffusion (§ A9–A15)."),
('Emplacement', "Emplacement selon l'importance ; 🇨🇭 section « Rapport sur d'autres obligations légales et réglementaires » (§ A16–A17)."),
('Communication avec', "Informer le gouvernement d'entreprise des paragraphes prévus (§ A18)."),
)

app('isa710',
('Procédures', "Évaluer les comparatifs avec les comptes précédents et les méthodes (§ A1)."),
('Rapport d', "Chiffres correspondants : opinion sur l'exercice, sauf motif de modification non résolu ou anomalie précédente ; comptes comparatifs : opinion sur chaque exercice ; prédécesseur et exercice non audité ; modèles en annexe (§ A2–A13)."),
)

app('isa720',
('Définitions', "Le **rapport annuel** (rapport de gestion, lettre aux actionnaires, chiffres clés…) ; anomalie dans les autres informations ; exclusions (§ A1–A10)."),
('Obtention', "Convenir avec la direction des documents et du calendrier ; obtenir une version finale, idéalement avant le rapport (§ A11–A22)."),
('Lecture', "Comparer avec les montants des comptes, rester attentif aux informations **anormales** au regard de la connaissance de l'entité (§ A23–A38)."),
('Réponse de l’auditeur lorsqu’il semble', "Discuter avec la direction, demander des justificatifs, conclure sur l'existence d'une anomalie (§ A39–A43)."),
('Réponse de l’auditeur lorsqu’il conclut', "Anomalie non corrigée : informer le gouvernement d'entreprise, effets sur le rapport, avis juridique, démission (§ A44–A50)."),
('Réponse de l’auditeur lorsqu’il existe', "Anomalie dans les comptes → appliquer les autres normes (§ A51)."),
('Rapport', "Section « Autres informations » ; formulation selon le résultat ; 🇨🇭 responsabilité du CA pour le rapport de gestion (§ A52–A59)."),
)

app('isa800',
('Définition', "Exemples de référentiels à usage particulier : base fiscale, base de trésorerie, clauses d'un contrat, exigences d'un régulateur (§ A1–A4)."),
('Aspects à prendre en compte lors de l’acceptation', "Juger l'acceptabilité du référentiel selon le but et les utilisateurs ; termes de la mission (§ A5–A8)."),
('Aspects à prendre en compte lors de la planification', "Toutes les ISA-CH pertinentes, interprétation des contrats, seuil adapté au référentiel (§ A9–A12)."),
('Fondement', "Paragraphe d'observation obligatoire, restriction de diffusion possible, modèles de rapports (§ A13–A21)."),
)

app('isa805',
('Champ', "Exemples d'éléments : comptes débiteurs, provisions, chiffre d'affaires pour un loyer, calcul de redevances (§ A1–A4)."),
('Aspects à prendre en compte lors de l’acceptation', "Application de toutes les normes pertinentes, référentiel acceptable, forme de l'opinion (§ A5–A9)."),
('Aspects à pendre en compte lors de la planification', "Interrelations entre postes, seuil propre à l'élément (§ A10–A15)."),
('Fondement', "Rapports distincts, cas d'opinion défavorable ou d'impossibilité sur les comptes complets, modèles (§ A16–A28)."),
)

app('isa810',
('Acceptation', "N'accepter que si l'on a audité les états complets ; critères acceptables (appliqués de façon cohérente, non trompeurs) (§ A1–A7)."),
('Appréciation', "Les états audités doivent être **disponibles** pour les utilisateurs des états résumés (§ A8)."),
('Forme de', "Formulations « cohérents dans tous leurs aspects significatifs » ou « résumé fidèle » (§ A9)."),
('Calendrier', "Rapport sur les résumés en même temps ou après le rapport complet (§ A10)."),
('Informations présentées', "Lire les autres informations du document pour repérer des incohérences (§ A11–A16)."),
('Rapport de', "Éléments du rapport, renvoi au rapport complet (opinion modifiée, KAM, observations), opinion modifiée sur les résumés ; modèles en annexe (§ A17–A23)."),
('Données comparatives', "Traitement des comparatifs présentés ou non dans les états résumés (§ A24–A25)."),
('Informations supplémentaires', "Informations non auditées clairement distinguées (§ A26)."),
('Association', "Nom de l'auditeur utilisé sans rapport → demander le retrait, consulter un juriste (§ A27)."),
)
