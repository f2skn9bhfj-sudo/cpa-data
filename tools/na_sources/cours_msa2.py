# Cours MSA — Partie II « Éthique, indépendance, publications professionnelles » (rédaction propre).
from cours_lib import B, les

les('msa-II.1', 'II', "Éthique professionnelle : le cadre d'EXPERTsuisse et ses grands principes",
    ['II.1', 'II.2.1', 'II.2.2'],
    """
    Au-delà de la loi, l'auditeur suit le **cadre référentiel d'EXPERTsuisse** : les règles d'organisation et d'éthique
    professionnelle (concrétisées par les directives sur l'indépendance **DI**, sur la formation continue **DFC** et par la norme de
    contrôle qualité), le **cadre conceptuel** des missions d'assurance et les **publications professionnelles**. Cinq principes :
    **diligence, secret, indépendance, loyauté entre confrères, honoraires appropriés** (jamais liés au résultat pour un audit).
    """,
    [
        B("Le cadre référentiel en un coup d'œil", 'II.1', """
        | Pilier | Contenu |
        |---|---|
        | **Règles d'éthique** | Règles d'organisation et d'éthique professionnelle + **DI** (indépendance), **DFC** (formation continue), norme de contrôle qualité |
        | **Cadre conceptuel** des missions d'assurance et des reviews | Repris du cadre de l'IAASB, adapté à la Suisse : définitions, acceptation, éléments d'une mission ([[nach:cadre]]) |
        | **Publications professionnelles** | Normes relatives aux mandats (audit, review, autres missions d'assurance, services connexes), recommandations d'audit (**RA**), norme sur le contrôle restreint (**NCR**), aides pratiques (le MSA, Q&A, communications) |

        Les infractions aux règles sont jugées, sur dénonciation, par la **Commission d'éthique professionnelle** d'EXPERTsuisse.
        """),
        B("Les cinq principes d'éthique en Suisse", 'II.2.1', """
        1. **Diligence et responsabilité** : respecter la loi et les règles de la profession, garantir la qualité, se former en continu ; avant d'accepter un mandat, vérifier qu'on a les compétences et les ressources, et obtenir du client les informations pour évaluer la mission.
        2. **Secret professionnel** : il couvre tout ce qu'on apprend dans l'exercice de la profession (art. 730b al. 2 CO, art. 321 CP).
        3. **Indépendance** : éviter tout lien qui menace la liberté de jugement (détails dans les DI, [[msa:II.2.3]]).
        4. **Relations entre confrères** : concurrence libre et loyale ; pour une **contre-expertise**, contacter le premier expert (avec l'accord du client) pour qu'il expose les faits — si le client refuse, on **n'accepte pas** le mandat.
        5. **Honoraires** : appropriés à la difficulté et à la responsabilité, en général **au temps passé** ; **pas d'honoraires liés au résultat** pour un audit ; forfaits admis seulement s'ils ne compromettent pas la qualité (l'étendue de l'audit suit les **risques**, pas le budget).
        """),
        B("Le secret de révision : ce qu'il couvre, ses limites", 'II.2.1', """
        L'organe de révision protège les **secrets d'affaires** de la société quand il rédige son rapport, fait ses avis obligatoires ou répond à l'AG (art. 730b al. 2 CO). Il ne parle que si la loi l'y oblige :

        | Situation | Le secret cède ? |
        |---|---|
        | Rapport de révision, renseignements à l'AG, avis obligatoires | Oui, **dans la mesure** prévue par la loi, en ménageant les secrets d'affaires |
        | Renseignements à l'auditeur d'un **contrôle spécial** | Oui |
        | **ASR** : accès aux locaux (art. 13 LSR), obligation de renseigner (art. 15a LSR) | Oui |
        | Témoignage et production de pièces selon le **code de procédure pénale** | Oui |
        | Violations de la loi par le **client** | **Pas** d'annonce à l'ASR (elle contrôle la qualité de l'auditeur, pas le client) ; **pas** de dénonciation aux autorités pénales |

        Le client peut **délier** l'organe de révision du secret, **par écrit** ; si des secrets de tiers sont en jeu, leur accord est nécessaire.
        """),
        B("Le contexte international", 'II.2.2', """
        L'**IFAC** chapeaute l'**IESBA** (éthique : *Code of Ethics for Professional Accountants, including International Independence Standards*) et l'**IAASB** (normes d'audit et de qualité). Membre de l'IFAC, EXPERTsuisse transpose le code IESBA dans ses règles d'éthique, ses **DI** et ses **DFC**, en respectant le droit suisse. Il n'y a **pas de différence fondamentale** entre le code IESBA et les DI.
        """),
    ],
    retenir=[
        "Cadre d'EXPERTsuisse = règles d'éthique (DI, DFC, qualité) + cadre conceptuel + publications professionnelles.",
        "Cinq principes : diligence, secret, indépendance, loyauté entre confrères, honoraires appropriés.",
        "Pas d'honoraires liés au résultat pour un audit.",
        "Le secret cède devant l'ASR, la procédure pénale et un contrôle spécial, pas pour dénoncer le client.",
    ],
    pieges=[
        "Croire que l'organe de révision doit signaler à l'ASR les violations de la loi commises par son client.",
        "Penser que le client peut délier du secret oralement : il faut un écrit.",
        "Accepter une contre-expertise sans contacter le premier expert.",
    ],
    quiz=[
        ("Un client refuse que tu contactes le premier expert pour une contre-expertise. Que fais-tu ?", "Tu refuses le mandat de contre-expertise."),
        ("L'organe de révision doit-il annoncer à l'ASR une infraction de son client ?", "Non : l'ASR surveille la qualité de l'auditeur, pas la conformité du client ; le secret exclut aussi une dénonciation pénale."),
    ])

les('msa-II.2.3', 'II', "L'indépendance : faits incompatibles, autres prestations, rotation, sociétés d'intérêt public",
    ['II.2.3'],
    """
    L'organe de révision doit être indépendant **dans les faits et en apparence** (art. 728 CO). La loi liste les situations
    incompatibles (CA ou emploi chez le client, participation, relation étroite, **comptabilité et autorévision**, dépendance
    économique, contrat hors marché, cadeaux). En contrôle **restreint**, la tenue de la comptabilité est permise avec des mesures
    et une mention dans le rapport. Pour les **sociétés d'intérêt public (EIP)**, les règles sont plus dures : honoraires ≤ 10 %,
    aucune prestation d'autorévision, rotation de tous les réviseurs clés et viduité 5 / 3 / 2 ans.
    """,
    [
        B("Indépendance en apparence, indépendance effective", 'II.2.3.1', """
        - **Indépendance effective** (*of mind*) : l'attitude intérieure, l'objectivité = compétence + impartialité + intégrité + absence de conflit d'intérêts. Elle ne se réglemente pas : c'est une question de caractère.
        - **Indépendance en apparence** (*in appearance*) : ce que voit un tiers ; la loi et les DI la concrétisent. Sans elle, le rapport perd sa valeur même si l'auditeur est intègre.
        - Le **scepticisme professionnel** (esprit critique, [[nach:isa200]]) en est le prolongement : ne pas ignorer des faits suspects, ne pas trop généraliser, ne pas s'appuyer sur des hypothèses fausses. Il incombe à **chaque** membre de l'équipe.
        - Les **DI** s'appliquent aux audits légaux comme organe (sauf contrôle restreint), aux autres audits et reviews selon une norme, aux audits prudentiels, et aussi aux **contrôles spéciaux** (fondation, capital, art. 725b/725c/745 CO, LFus, LDIP).
        """),
        B("Les faits incompatibles (art. 728 al. 2 CO) — liste non exhaustive", 'II.2.3.2.1', """
        | Fait | Précisions |
        |---|---|
        | Membre du **CA**, autre fonction décisionnelle, **rapport de travail** chez le client | Vaut pour **tous** les collaborateurs de l'organe de révision, même ceux qui ne travaillent pas sur le mandat (art. 728 al. 4 CO) |
        | **Participation** directe, ou indirecte importante, au capital ; **dette ou créance importante** | Participation indirecte déterminante si elle dépasse **10 % de la fortune nette** de l'investisseur ; les fonds de placement sans influence ne comptent pas |
        | **Relation étroite** du réviseur responsable avec un administrateur, un dirigeant ou un actionnaire important | |
        | **Tenue de la comptabilité** ou prestations qui font **contrôler son propre travail** | Ex. : concevoir le système comptable, diriger le manuel de consolidation, calculer les provisions |
        | **Dépendance économique** | Honoraires du client (tout le groupe) > **10 %** (EIP) ou **30 %** (autres) des honoraires moyens de l'entreprise de révision sur **5 ans** |
        | Contrat **hors conditions de marché** ou **intérêt au résultat** du contrôle | Honoraires liés au chiffre d'affaires ou au résultat du client : interdits |
        | **Cadeaux** de valeur ou avantages particuliers | |

        « En particulier » : la liste est **ouverte**. Litiges, affaires communes ou rémunération du réviseur clé liée à la vente d'autres prestations peuvent aussi poser problème : on analyse **au cas par cas**.
        """),
        B("Qui est visé ?", 'II.2.3.2.3', """
        - Toutes les **personnes qui participent** à la révision.
        - Les membres de l'**organe supérieur** de direction ou d'administration de la société de révision et toute personne qui peut **influencer** l'équipe (*chain of command*, art. 728 al. 3 CO).
        - Les **personnes proches** de ces personnes (art. 728 al. 5 CO) : en particulier le **cercle familial direct** (conjoint, partenaire…) et les parents proches.
        - Les sociétés **contrôlées par** l'organe de révision ou qui le contrôlent (art. 728 al. 6 CO), et en principe les entreprises du **réseau**.
        """),
        B("Les autres prestations : ce qui passe, ce qui casse", 'II.2.3.2.2', """
        Principe : une autre prestation est **permise** tant que l'indépendance reste garantie, au besoin avec des **mesures de protection** (équipes et responsables distincts). Le client **décide toujours lui-même** : l'auditeur peut proposer des écritures, pas les passer à sa place.

        | Prestation | Contrôle ordinaire (non-EIP) | EIP |
        |---|---|---|
        | Remarques d'audit, propositions d'écritures, aide à rédiger l'annexe | **Normal** (fait partie de l'audit) | Normal |
        | Établir les comptes à partir des soldes, que le client reprend, comptabilise et **signe** | Admis | Admis (sans activité interdite par les DI) |
        | **Tenir la comptabilité** (salaires, livres auxiliaires) | **Interdit** | Interdit |
        | Responsabilités de **direction** chez le client | Interdit | Interdit |
        | **Évaluations** qui entrent dans les comptes | Interdit (autorévision) | Interdit |
        | Évaluation sans effet direct sur les comptes, due diligence | Possible avec mesures | Possible si pas d'autorévision |
        | Conseil **fiscal**, déclarations d'impôts, assurances sociales | Compatible avec mesures ; **pas** d'externalisation étendue ni de montages fiscaux **agressifs** (sauf ruling) | **Interdit** s'il crée une autorévision |
        | Conseil **juridique**, soutien en cas de **litiges** | Prudence (risque de juger ses propres provisions) | Interdit s'il crée une autorévision ; **jamais** de représentation devant un tribunal |
        | Conception / mise en place de **systèmes d'information financière** | Seulement avec mesures de protection | Interdit (autorévision) |
        | Formation, cahier des charges pour un logiciel standard, installation du logiciel | Compatible | Compatible |

        📌 **EIP** : une prestation qui crée une menace d'**autorévision** est interdite et **aucune mesure ne peut la sauver** ; une menace de **représentation des intérêts** peut être traitée par des mesures (sauf représentation en justice). Avant toute autre prestation, l'entreprise de révision **informe le CA**, qui doit **approuver** l'analyse de compatibilité.
        """),
        B("Passages de collaborateurs (« revolving door »)", 'II.2.3.6', """
        | Situation | Non-EIP | EIP |
        |---|---|---|
        | Un **cadre du client** rejoint l'entreprise de révision | Il ne travaille pas sur l'audit de son ancien employeur pendant la **période couverte** par le rapport | Viduité de **2 ans** ; si c'était un administrateur, un directeur, le CFO ou un responsable comptable/controlling qui prend une fonction dirigeante : **aucune prestation de révision** pour ce client pendant **2 ans** |
        | Un **membre de l'équipe d'audit** part chez le client | Annonce immédiate du projet, retrait du mandat, revue de ses travaux | Le réviseur responsable, les membres du CA, de la direction et de la *chain of command* ne peuvent pas être engagés par le client pendant **2 ans** ; mesures pour les autres réviseurs clés |

        Un ancien associé passé chez le client ne doit plus toucher de paiements non convenus d'avance de la société d'audit, ni participer à ses activités.
        """),
        B("Contrôle restreint : même principe, une grande différence", 'II.2.3.3', """
        L'art. 729 CO pose le principe sans liste : les faits de l'art. 728 al. 2 CO servent de **référence** et la **NCR (annexe B)** les reprend. Les faits incompatibles sont **les mêmes**, sauf un :

        ⚠️ En contrôle **restreint**, l'organe de révision **peut collaborer à la tenue de la comptabilité** et fournir d'autres prestations même avec un risque d'autorévision, à condition de prendre des **mesures d'organisation et de personnel** (autres personnes) et de le **mentionner dans le rapport** de révision. En contrôle ordinaire : **interdit**.
        """),
        B("Rotation et viduité", 'II.2.3.5', """
        | | Contrôle ordinaire non-EIP | Contrôle ordinaire EIP |
        |---|---|---|
        | Qui tourne ? | Le **réviseur responsable** seulement (pas le second signataire) | **Tous les réviseurs clés** |
        | Durée maximale | **7 ans** | **7 ans** |
        | Viduité (cooling-off) | **3 ans** | Réviseur responsable **5 ans** · responsable du contrôle qualité de la mission **3 ans** · autres réviseurs clés **2 ans** |
        | Pendant la viduité | Aucune influence sur l'audit | Aucune influence, et pas de contacts fréquents et importants avec la direction ou le CA du client |

        Une interruption **plus courte** que la viduité ne remet **pas** le compteur à zéro. Le mandat de l'**entreprise** de révision, lui, peut continuer au-delà de 7 ans.
        """),
        B("Honoraires : EIP et non-EIP", 'II.2.3.6', """
        | | Non-EIP | EIP |
        |---|---|---|
        | Poids d'un client | > **30 %** des honoraires totaux sur 5 ans → mesures de protection | ≤ **10 %** des honoraires annuels totaux |
        | Autres prestations importantes | Évaluer la menace | Évaluer la menace ; si elles **dépassent les honoraires d'audit** sur un exercice → **annonce à l'ASR** |
        | Information du CA | Toutes les questions d'honoraires dans le **rapport détaillé** | Information **à temps** |
        """),
    ],
    retenir=[
        "Indépendance dans les faits ET en apparence (art. 728 al. 1 CO).",
        "Faits incompatibles : CA/emploi, participation, relation étroite, comptabilité/autorévision, dépendance économique (10 % EIP / 30 % autres), contrat hors marché ou lié au résultat, cadeaux.",
        "Contrôle restreint : comptabilité permise avec mesures et mention dans le rapport.",
        "EIP : pas d'autorévision possible même avec mesures ; rotation de tous les réviseurs clés ; viduité 5/3/2 ans.",
        "Rotation du réviseur responsable : 7 ans puis 3 ans (non-EIP).",
    ],
    pieges=[
        "Croire que seule l'équipe d'audit est visée : aussi la chain of command, l'organe supérieur, les proches.",
        "Dire qu'un collaborateur qui ne travaille pas sur le mandat peut siéger au CA du client : non (art. 728 al. 4 CO).",
        "Penser qu'une interruption de 1 an remet le compteur de rotation à zéro.",
        "Confondre les seuils de dépendance : 10 % (EIP) et 30 % (autres).",
        "Croire que la liste de l'art. 728 al. 2 CO est exhaustive.",
    ],
    chiffres=[
        "Participation indirecte déterminante : > 10 % de la fortune nette.",
        "Dépendance économique : 10 % (EIP) / 30 % (non-EIP), moyenne sur 5 ans.",
        "Rotation : 7 ans ; viduité 3 ans (non-EIP) ; 5 / 3 / 2 ans (EIP).",
        "Passages de personnel EIP : 2 ans.",
    ],
    quiz=[
        ("Une SA au contrôle ordinaire demande à son organe de révision de tenir sa comptabilité des salaires. Possible ?", "Non : la collaboration à la tenue de la comptabilité est incompatible avec le contrôle ordinaire (possible seulement en contrôle restreint, avec mesures et mention)."),
        ("Pour une EIP, une prestation fiscale crée une menace d'autorévision. Peut-on la sauver par des équipes séparées ?", "Non : pour une EIP, une menace d'autorévision ne peut pas être réduite par des mesures ; la prestation est interdite."),
        ("Le réviseur responsable d'une banque cotée a signé 7 ans. Combien de temps doit-il attendre ?", "5 ans (EIP) ; le responsable du contrôle qualité de la mission 3 ans, les autres réviseurs clés 2 ans."),
    ])

les('msa-II.3', 'II', "Les publications professionnelles et le contrôle qualité des cabinets",
    ['II.3'],
    """
    EXPERTsuisse publie les normes contraignantes pour ses membres : normes relatives aux mandats (dont les **NA-CH** pour l'audit
    d'informations financières historiques), **RA** (recommandées, moins contraignantes), **NCR** (contrôle restreint) et normes de
    qualité. Elles suivent la structure de l'IAASB (ISQM, ISA, ISRE, ISAE, ISRS). Tout cabinet qui fait des audits légaux doit avoir
    un **système qualité interne surveillé** ; le MSA 2024 décrit encore l'ISQC-CH 1, que la NA-CH 2026 remplace par
    **ISQM-CH 1 et 2**.
    """,
    [
        B("Les normes suisses et leur force obligatoire", 'II.3.1.1', """
        | Publication | Objet | Force |
        |---|---|---|
        | **NA-CH** (ISA-CH / NAS-CH) | Audit d'informations financières historiques | **Obligatoire** pour les membres |
        | **NAS 910** (future ISRE-CH 2400/2410) | Review d'états financiers | Obligatoire |
        | **NAS 940, 950, 980** | Autres missions d'assurance (p. ex. 980 : systèmes de compliance) | Obligatoire |
        | **NAS 920, 930** | Services connexes (procédures convenues, compilation) | Obligatoire |
        | **RA** (recommandations d'audit) | Avis des commissions d'experts sur des questions suisses, pour réduire les marges de manœuvre | **Recommandées** : moins contraignantes que les normes ([[nach:pp]]) |
        | **NCR** | Contrôle restreint (avec Fiduciaire Suisse) | Obligatoire pour le contrôle restreint |

        L'**ASR** peut en plus imposer certains principes aux entreprises surveillées pour les sociétés d'intérêt public. Les anciennes NAS 800/805/810 deviennent **ISA-CH 800/805/810** sans changement de contenu.
        """),
        B("Les normes internationales (IAASB / IESBA)", 'II.3.1.2', """
        | Famille | Numéros | Objet |
        |---|---|---|
        | **ISQM** | 1–99 | Gestion de la qualité des cabinets |
        | **ISA** | 100–999 | Audits d'informations financières historiques |
        | **ISRE** | 2000–2699 | Reviews (examens limités) |
        | **ISAE** | 3000–3699 | Autres missions d'assurance |
        | **ISRS** | 4000–4699 | Services connexes |

        - Le **code IESBA** fixe l'éthique ; il lie les membres de l'IFAC sauf contradiction avec la loi locale.
        - Les **IAPN** (*practice notes*) aident sur des sujets spécialisés **sans** ajouter d'exigences.
        - Les ISA et les ISA-CH ont en principe la **même structure et le même contenu**, ou du moins ne se contredisent pas.
        """),
        B("Le contrôle qualité : une obligation légale", 'II.3.2.1', """
        - **LSR** : une entreprise n'est agréée que si sa structure de direction garantit une **supervision suffisante** des mandats (art. 6 al. 1 let. d LSR).
        - **OSRev** (art. 9) : un **système d'assurance-qualité interne** + une **surveillance** de son adéquation et de son efficacité. Cela vaut pour **toute** entreprise qui fournit des prestations légales de révision, quel que soit son agrément (précisions : circulaire ASR 1/2014).
        - **Normes** : le cabinet applique la norme de qualité du cabinet et, pour chaque mission, [[nach:isa220]].
        """),
        B("Les six éléments de l'ISQC-CH 1 (MSA 2024)", 'II.3.2.3', """
        1. **Responsabilités de la direction** pour la qualité : culture de qualité, évaluations, promotions et rémunérations qui ne font pas passer le commercial avant la qualité ; un responsable qualité peut être désigné.
        2. **Règles d'éthique** : diligence, discrétion, indépendance ; formation, sanctions, confirmations d'indépendance.
        3. **Acceptation et maintien** des clients et missions : intégrité du client, temps, ressources et compétences, éthique ; procédure en cas de fin de relation.
        4. **Ressources humaines** : recrutement, compétences, composition des équipes, sanctions, évaluation et rémunération.
        5. **Réalisation des missions** : consultation, revue des dossiers, **revue de contrôle qualité de la mission**, divergences d'opinion, documentation.
        6. **Surveillance** : contrôle cyclique d'un échantillon de missions terminées, correction des erreurs, plaintes et allégations.

        Le système est **proportionné** à la taille du cabinet, **documenté** et **communiqué** aux collaborateurs.

        📌 **Mise à jour 2026** : la NA-CH 09-2026 remplace l'ISQC-CH 1 par [[nach:isqm1]] (gestion de la qualité **fondée sur les risques**, 8 composantes, dont le processus d'évaluation des risques du cabinet) et [[nach:isqm2]] (revue de la qualité des missions). Leur mise en place doit être faite au **15.12.2026**.
        """),
        B("Les petites entreprises de révision", 'II.3.2.4', """
        - Une **personne seule** peut fournir des prestations légales de révision si elle est inscrite au RC en **entreprise individuelle** et que l'ASR a agréé la personne et l'entreprise.
        - Dans un cas **simple**, le réviseur responsable peut auditer **seul** ; s'il fait appel à des collaborateurs, il doit suivre l'avancement et **revoir** leurs travaux et leur documentation.
        - **Surveillance interne** : elle suppose **au moins deux** professionnels agréés (on ne peut pas juger son propre travail). Sinon → **surveillance externe** obligatoire, en préservant le secret de révision (art. 730b al. 2 CO) et le secret professionnel (art. 321 CP).
        """),
    ],
    retenir=[
        "NA-CH obligatoires ; RA seulement recommandées ; NCR pour le contrôle restreint.",
        "Familles IAASB : ISQM 1–99, ISA 100–999, ISRE 2000s, ISAE 3000s, ISRS 4000s.",
        "Tout cabinet qui fait des révisions légales doit avoir un système qualité interne surveillé (OSRev art. 9).",
        "Cabinet avec un seul professionnel agréé : surveillance externe.",
        "NA-CH 2026 : ISQM-CH 1 et 2 remplacent l'ISQC-CH 1 (au 15.12.2026).",
    ],
    pieges=[
        "Donner aux RA la même force que les NA-CH.",
        "Croire qu'un réviseur seul peut faire sa propre surveillance qualité.",
        "Oublier que les IAPN n'ajoutent aucune exigence.",
    ],
    quiz=[
        ("Quelle est la différence de force entre une NA-CH et une RA ?", "La NA-CH est obligatoire ; la RA est une recommandation qui oriente la pratique, sans la même force contraignante."),
        ("Un réviseur exerce seul en entreprise individuelle. Comment assure-t-il la surveillance de son système qualité ?", "Par une surveillance externe, en préservant le secret de révision."),
    ])
