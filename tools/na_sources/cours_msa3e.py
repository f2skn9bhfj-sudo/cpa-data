# Cours MSA — Partie III.7 (emploi du bénéfice), III.8 (rapport), III.9 (rémunération). Rédaction propre.
from cours_lib import B, les

les('msa-III.7-a', 'III', "Emploi du bénéfice (1) : bases, compensation des pertes, dividende ordinaire",
    ['III.7', 'III.7.1', 'III.7.2'],
    """
    L'organe de révision vérifie que la **proposition du CA** sur l'emploi du bénéfice est **conforme à la loi et aux statuts**
    (art. 728a al. 1 ch. 2 CO) — pas qu'elle est économiquement sage. L'audit couvre **toute distribution** de capitaux propres hors
    réduction de capital. Points clés : **ordre de compensation des pertes** (art. 674 CO), **affectation de 5 %** à la réserve
    légale issue du bénéfice tant que les réserves légales n'atteignent pas **50 %** du capital (**20 %** holding), **protection du
    capital**, **liquidités** au moment du versement et **événements postérieurs**. Sans rapport de révision, les décisions de l'AG
    sont **nulles** (art. 731 al. 3 CO).
    """,
    [
        B("Ce qui est audité", 'III.7.1.1', """
        - Base : art. 728a al. 1 ch. 2 CO ; réserves : art. 671 ss CO ; compensation des pertes : art. 674 CO.
        - **Toutes les distributions** hors réductions légales du capital : dividende **ordinaire**, **extraordinaire**, **intermédiaire**, **remboursement** de la réserve légale issue du capital, distributions **en nature** ou par **compensation**.
        - La proposition ne fait pas partie des comptes, mais elle leur est **jointe** pour que l'auditeur puisse se prononcer.
        - **Autres formes** : Sàrl et coopérative par renvoi au droit de la SA. Coopérative : en principe tout le bénéfice va au patrimoine social sauf statuts contraires ; s'il est employé autrement, **un vingtième** est affecté au fonds de réserve (art. 860 CO).
        - **Monnaie étrangère** : conversion au cours du jour de l'AG (ou proche) ; prudence : un **plafond en francs** évite une distribution excessive due au change.
        """),
        B("L'ordre de compensation des pertes (art. 674 CO)", 'III.7.1.3', """
        | Ordre | Avec quoi on compense | Obligatoire ? |
        |---|---|---|
        | 1 | **Bénéfice reporté** | Oui |
        | 2 | **Réserves facultatives** issues du bénéfice | Oui |
        | 3 | **Réserve légale issue du bénéfice** | Ou **report** de la perte à compte nouveau (al. 2) |
        | 4 | **Réserve légale issue du capital** | Ou **report** de la perte à compte nouveau (al. 2) |

        - S'il existe des réserves légales, le CA doit présenter à l'AG une proposition de compensation ou de report ; l'organe de révision vérifie l'**ordre**.
        - S'il n'y a ni proposition requise ni distribution d'autres réserves, l'organe n'a **pas** à prendre position sur la perte au bilan.
        - Même avec une **perte au bilan**, une distribution reste possible depuis les réserves facultatives, la réserve légale issue du bénéfice ou par remboursement de la réserve légale issue du capital, en respectant l'art. 674 CO (art. 673 al. 3 CO) ; la perte réduit les fonds propres **distribuables**.
        """),
        B("Les vérifications minimales sur un dividende ordinaire", 'III.7.2.1', """
        1. **Calcul** de la proposition et concordance avec le bilan.
        2. **Statuts** : dispositions sur les réserves et les distributions (p. ex. dividende minimal, réserves statutaires).
        3. **Affectation aux réserves** conforme à la loi et aux statuts.
        4. **Protection du capital** : fonds propres distribuables suffisants, pas de **restitution interdite** (art. 680 al. 2 CO, [[msa:III.7.8]]), postes négatifs (propres actions…).
        5. **Liquidités** suffisantes à la date du **rapport** ou du **versement** (budgets, prévisions, entretiens) pour payer le dividende **et** les engagements courants (fournisseurs, salaires, charges sociales, loyers, investissements). Si le dividende est incompatible avec la situation → **recommander de rejeter** la proposition.
        6. **Événements postérieurs** qui s'opposeraient à une distribution (procédures sommaires, voire comptes intermédiaires).
        7. Autres restrictions : p. ex. **crédits COVID-19** (interdiction de dividendes tant que le crédit court).

        **Report à compte nouveau** sans distribution : à vérifier aussi (dividende minimal statutaire ? affectation légale ?).
        """),
        B("L'affectation à la réserve légale issue du bénéfice (exemple refait)", 'III.7.2.1.2', """
        **Règle** (art. 672 CO) : **5 %** du bénéfice de l'exercice va à la réserve légale issue du bénéfice tant que les réserves légales (capital + bénéfice, **sans** la réserve de réévaluation) n'atteignent pas **50 %** du capital-actions inscrit au RC (**20 %** pour une holding). En cas de **perte reportée**, celle-ci doit d'abord être couverte.

        🧮 Exemple (chiffres de l'app) : capital 200'000 ; réserve légale issue du capital 10'000 ; réserve légale issue du bénéfice 6'000, dont 2'000 de **réserve de réévaluation** ; bénéfice de l'exercice 30'000.
        - Réserves légales retenues = 10'000 + 6'000 − 2'000 = **14'000** = 7 % du capital < seuil de **100'000** (50 %).
        - Affectation minimale = 5 % × 30'000 = **1'500** → réserves légales 15'500 = 7,75 % : toujours sous le seuil, les affectations continueront.
        - Holding identique : seuil 20 % × 200'000 = 40'000 → l'affectation reste aussi nécessaire.
        """),
        B("Autres cas", 'III.7.2.2', """
        - **Proposition modifiée** après le rapport mais avant l'AG → l'organe de révision **examine** la nouvelle proposition et prend position **séparément** (surtout si la distribution augmente). Si l'**AG** décide autre chose (dividende plus élevé), l'organe présent juge si la décision est conforme (fonds propres distribuables, protection du capital, statuts, liquidités).
        - **Dividende en nature** ou par **compensation** (spin-off, transfert de participations) : la proposition doit le prévoir expressément ; même audit ; liquidités → surtout l'**impôt anticipé**.
        - **Acompte sur dividende** : en réalité un **prêt** aux actionnaires jusqu'à la décision → respecter l'art. 680 al. 2 CO.
        - **Rapport** : la prise de position figure dans « Rapport sur d'autres obligations légales et réglementaires » ; pour un bénéfice au bilan simple, une phrase standard ; avec plusieurs propositions, on les énumère.
        """),
    ],
    retenir=[
        "On vérifie la conformité à la loi et aux statuts, pas l'opportunité économique.",
        "Ordre : bénéfice reporté → réserves facultatives → réserve légale issue du bénéfice → réserve légale issue du capital (report possible pour les deux dernières).",
        "5 % du bénéfice tant que les réserves légales < 50 % du capital (20 % holding), sans la réserve de réévaluation.",
        "Liquidités au moment du versement et événements postérieurs.",
        "Sans rapport de révision : décisions de l'AG nulles (art. 731 al. 3 CO).",
    ],
    pieges=[
        "Compter la réserve de réévaluation dans le seuil de 50 %.",
        "Compenser une perte avec la réserve légale avant les réserves facultatives.",
        "Oublier la vérification des liquidités.",
        "Traiter un acompte sur dividende comme un dividende.",
    ],
    chiffres=["5 % du bénéfice ; seuil 50 % du capital (20 % holding).", "Coopérative : 1/20 du bénéfice au fonds de réserve s'il n'est pas capitalisé."],
    quiz=[
        ("Capital 100'000, réserves légales 60'000, bénéfice 20'000 (non holding). Affectation obligatoire ?", "Non : les réserves légales dépassent déjà 50 % du capital (50'000)."),
        ("La société a les fonds propres distribuables mais pas la trésorerie pour payer le dividende. Que fait l'organe de révision ?", "Il recommande de rejeter la proposition (incompatible avec la situation de liquidités)."),
    ])

les('msa-III.7-b', 'III', "Emploi du bénéfice (2) : dividendes extraordinaire et intermédiaire, réserve issue du capital, distributions dissimulées, restitution interdite",
    ['III.7.3', 'III.7.4', 'III.7.5', 'III.7.6', 'III.7.7', 'III.7.8'],
    """
    Dividende **extraordinaire** : sur les derniers comptes **approuvés**, décidé par une AG extraordinaire. Dividende **intermédiaire**
    (art. 675a CO) : sur le bénéfice de l'**exercice en cours**, d'après des **comptes intermédiaires audités** (sauf accord de **tous**
    les actionnaires sans danger pour les créanciers, ou opting-out). Remboursement de la **réserve légale issue du capital** :
    seulement au-delà de **50 %** du capital (**20 %** holding). **Distributions dissimulées** → restitution (art. 678 CO).
    **Prêts aux actionnaires** au-delà des fonds propres libres et hors conditions de marché → **restitution interdite** (art. 680 al. 2 CO).
    """,
    [
        B("Les trois sortes de dividendes (tableau refait)", 'III.7.3', """
        | | Ordinaire | Extraordinaire | Intermédiaire (art. 675a CO) |
        |---|---|---|---|
        | Source | Bénéfice au bilan et réserves libres | Bénéfice au bilan et réserves **libres** des **derniers comptes approuvés** | Bénéfice de l'**exercice en cours** (après une éventuelle perte reportée) |
        | Décision | AG ordinaire | AG **extraordinaire** | AG ordinaire ou extraordinaire |
        | Base | Comptes annuels audités | Derniers comptes + informations **actuelles** (situation patrimoniale et liquidités au moment du versement) | **Comptes intermédiaires** (art. 960f CO) |
        | Audit | Proposition (rapport sur les comptes) | Proposition uniquement (pas de nouvelle affectation aux réserves : déjà faite) | Comptes intermédiaires **et** proposition, **avant** la décision ; selon la norme de la dernière révision (**NA-CH ou NCR**) ; **pas de confirmation du SCI ni de recommandation** |
        | Dispense d'audit | — | — | Si **tous** les actionnaires (pas seulement les présents) approuvent et que les créances ne sont pas compromises ; ou **opting-out** |

        - Dividende intermédiaire décidé **après** la clôture (p. ex. en janvier sur des comptes au 30 novembre) : **événement postérieur** à mentionner dans l'annexe.
        - Dans les comptes annuels suivants : « dividende intermédiaire distribué » en **poste négatif** sous le bénéfice de l'exercice ; l'auditeur vérifie les dividendes versés **sans audit** (procès-verbaux, documentation de la renonciation, conditions remplies).
        - **Combinaisons** (p. ex. dividende extraordinaire 100 + intermédiaire 50 non audité) : l'organe ne se prononce que sur ce qu'il audite, mais vérifie les **liquidités pour le total**.
        """),
        B("Remboursement de la réserve légale issue du capital (art. 671 CO)", 'III.7.5', """
        | Société | Remboursement possible si… |
        |---|---|
        | **Non holding** | Réserves légales issues du capital **et** du bénéfice, **moins les pertes**, > **50 %** du capital-actions inscrit au RC (al. 2) |
        | **Holding** | Réserves légales issues du capital et du bénéfice > **20 %** du capital (al. 3) |

        La réserve pour **propres parts du groupe** et la **réserve de réévaluation** ne comptent **pas** (al. 4). Seule la part **excédentaire** peut être remboursée. Le remboursement entre dans l'audit de l'« emploi du bénéfice ».

        🧮 Exemple : capital 500 ; réserve légale issue du capital 400 ; réserve légale issue du bénéfice 50 ; perte reportée 30. Réserves nettes = 420 ; seuil = 250 → **170** remboursables au maximum (sous réserve des liquidités et de la protection du capital).
        """),
        B("Distributions dissimulées de bénéfice", 'III.7.7', """
        **Définition** : prestation à un détenteur de parts (ou à une personne proche) **pas aux conditions de tiers**.

        | Type | Exemples |
        |---|---|
        | À la charge d'un compte de **charges** | Salaire ou honoraires **excessifs**, intérêts trop élevés sur un prêt de l'actionnaire, **frais privés** payés par la société |
        | Au détriment des **produits** | Vente à l'actionnaire **au-dessous** du prix de marché, prêt à l'actionnaire **sans intérêt** ou à taux trop bas |
        | Sur le **patrimoine** | Cession d'un actif à un prix trop bas, reprise d'un actif à un prix trop élevé |

        **Conséquences** : **droit à restitution** (art. 678 al. 2 CO) à comptabiliser comme **créance** envers le bénéficiaire ; fiscalement : **reprise** dans le bénéfice imposable et **impôt anticipé** (35 %).

        **Rôle de l'auditeur** : identifier ces prestations (parties liées, [[msa:III.4.11.5]]) ; si la restitution est voulue et possible → créance comptabilisée ; si le CA **refuse** de la demander → **paragraphe relatif à d'autres points** renvoyant à l'art. 678 CO ; une violation importante de la loi est signalée (art. 728c CO).
        """),
        B("La restitution interdite des versements (art. 680 al. 2 CO)", 'III.7.8', """
        Une société peut prêter à ses actionnaires (et à leurs proches), mais **pas** de manière à leur **rendre le capital** qu'ils ont apporté.

        **Test en deux étapes** :
        1. **Total des créances envers les actionnaires** (prêts directs *up-stream* et indirects *cross-stream* ; pas les créances **commerciales** normales) **≤ fonds propres librement disponibles** (fonds propres − capital libéré) → **pas de problème**.
        2. Au-delà → les prêts respectent-ils le **principe de pleine concurrence** (*arm's length*) ? Oui → pas de violation ; non → **violation** : prêt **nul**, renaissance de l'obligation de libérer ou **restitution** (art. 678 CO).

        **Critères arm's length** : contrat **écrit** (taux, échéance, résiliation, remboursement, **sûretés**), taux conforme au marché (monnaie, risque de l'emprunteur), **solvabilité** de l'emprunteur, analyse **documentée** par la société à l'octroi et périodiquement. L'absence de contrat écrit est un **indice**, pas une preuve.

        **Fonds propres distribuables** = fonds propres − capital libéré − capital non libéré − réserves légales **bloquées** (jusqu'à 50 % / 20 %) − réserve de réévaluation − réserve pour propres parts − **prêts aux actionnaires non conformes**.

        - **Date de référence** : la **date du bilan** (jurisprudence), mais les **événements postérieurs** importants (créances devenues douteuses, liquidités) sont pris en compte jusqu'au rapport.
        - **Rapport** : pas de remarque « conditionnelle » ; l'organe se prononce clairement sur la proposition ; il s'appuie sur l'**analyse écrite du CA** qu'il examine de façon critique (cash pool inclus).
        """),
    ],
    retenir=[
        "Extraordinaire : derniers comptes approuvés ; intermédiaire : comptes intermédiaires audités sur l'exercice en cours.",
        "Dispense d'audit du dividende intermédiaire : tous les actionnaires d'accord + créanciers pas en danger, ou opting-out.",
        "Remboursement de réserve issue du capital : au-delà de 50 % (20 % holding), hors réévaluation et propres parts.",
        "Distribution dissimulée → créance en restitution (art. 678 CO), conséquences fiscales.",
        "Prêts aux actionnaires > fonds propres libres et non arm's length → violation de l'art. 680 al. 2 CO.",
    ],
    pieges=[
        "Confondre dividende extraordinaire (comptes de l'an dernier) et intermédiaire (exercice en cours).",
        "Croire que l'accord des actionnaires présents suffit pour renoncer à l'audit du dividende intermédiaire.",
        "Compter la réserve de réévaluation pour permettre un remboursement de réserves issues du capital.",
        "Conclure automatiquement à une violation de l'art. 680 CO dès que les prêts dépassent les fonds propres libres.",
    ],
    chiffres=["Impôt anticipé sur distributions (dissimulées comprises) : 35 %."],
    quiz=[
        ("Une AG extraordinaire en mai veut distribuer le bénéfice réalisé depuis janvier. Quel type de dividende et quelles conditions ?", "Dividende intermédiaire (art. 675a CO) : comptes intermédiaires audités, sauf accord de tous les actionnaires sans danger pour les créanciers ou opting-out."),
        ("Le CA refuse de réclamer à l'actionnaire un salaire excessif qui lui a été versé. Effet sur le rapport ?", "Paragraphe relatif à d'autres points renvoyant à l'art. 678 CO (distribution dissimulée non restituée)."),
    ])

les('msa-III.8-a', 'III', "Le rapport succinct à l'AG : structure, opinions, KAM, autres obligations légales",
    ['III.8.1', 'III.8.2'],
    """
    En contrôle ordinaire, l'organe de révision remet un **rapport succinct à l'AG** (art. 728b al. 2 CO, [[nach:nas700]]) et un
    **rapport détaillé au CA**. Le rapport succinct contient l'**opinion** sur les comptes, son **fondement** (dont l'indépendance),
    les **KAM** (sociétés cotées), les **autres informations**, les **responsabilités**, puis le **rapport sur d'autres obligations
    légales** : **SCI**, **emploi du bénéfice**, **recommandation** d'approuver ou de refuser, **violations** de la loi. Il est signé par
    la personne qui a dirigé la révision.
    """,
    [
        B("La structure du rapport (tableau refait)", 'III.8.2.1', """
        | Section | Contenu |
        |---|---|
        | **Titre, destinataire** | « Rapport de l'organe de révision » ; à l'**AG** (SA), assemblée des associés (Sàrl), AG (coopérative, association), organe suprême (fondation) |
        | **Opinion d'audit** | En premier : CO → « conformes à la loi suisse et aux statuts » ; référentiel d'image fidèle (Swiss GAAP RPC, IFRS) → « donnent une image fidèle… conformément à [référentiel] et sont conformes à la loi suisse » |
        | **Fondement de l'opinion** | Audit selon la **loi suisse et les NA-CH** ; renvoi aux responsabilités ; **indépendance** (loi suisse + règles de la profession) ; éléments probants suffisants |
        | Paragraphe d'**observation** / **autres points** | Si nécessaire ([[nach:isa706]]) |
        | **Incertitude significative liée à la continuité** | Si applicable ([[nach:isa570]]) |
        | **Éléments clés de l'audit (KAM)** | Sociétés **cotées** ([[nach:isa701]]) |
        | **Autres informations** | [[nach:isa720]], [[msa:III.5.5]] |
        | **Responsabilités du CA** | Établissement des comptes, SCI, continuité |
        | **Responsabilités de l'organe de révision** | Objectif, assurance raisonnable, scepticisme, procédures (peut être placé en annexe ou sur le site d'EXPERTsuisse) |
        | **Rapport sur d'autres obligations légales et réglementaires** | **SCI** (confirmé / avec réserve / non confirmé), **emploi du bénéfice**, **recommandation** d'approuver ou de refuser, remarques (perte de capital, surendettement, postposition, violations de la loi) |
        | **Signature, lieu, date** | Personne qui a **dirigé la révision** (avec qualification « expert-réviseur agréé »), deuxième signature si pas de signature individuelle |
        """),
        B("Les opinions (tableau refait)", 'III.8.2.3', """
        | | Anomalies **non diffuses** | Anomalies **diffuses** |
        |---|---|---|
        | Comptes avec **anomalies significatives** | Opinion **avec réserve** | Opinion **défavorable** |
        | **Impossibilité** d'obtenir des éléments probants | Opinion **avec réserve** | **Impossibilité d'exprimer une opinion** |

        - **Diffus** = pas limité à quelques postes, ou touchant une grande partie des comptes, ou une information essentielle à la compréhension ([[nach:isa705]]).
        - Opinion défavorable aussi indiquée quand corriger aurait des **conséquences juridiques immédiates** (surendettement, impossibilité de distribuer) ou ferait voter les actionnaires autrement.
        - Impossibilité d'exprimer une opinion aussi en cas de **multiples incertitudes** cumulées (très rare).
        - Toute formulation qui s'écarte du texte standard est une **modification** du rapport.
        """),
        B("Paragraphes additionnels et KAM", 'III.8.2.5', """
        | | Paragraphe d'**observation** | Paragraphe relatif à **d'autres points** | **KAM** |
        |---|---|---|---|
        | Porte sur | Une information **déjà bien présentée** dans les comptes, essentielle à leur compréhension | Un point **non présenté** dans les comptes, utile pour comprendre l'audit, les responsabilités ou le rapport | Les points **les plus importants** de l'audit de l'exercice |
        | Exemples | Litige incertain, événement postérieur majeur, catastrophe | Comptes de l'an dernier non audités / audités par un autre, perte de capital ou surendettement (Suisse), distribution dissimulée non restituée | Dépréciation du goodwill, revenus complexes, provisions |
        | Obligatoire ? | Selon le jugement (et certaines normes) | Selon le jugement (et la NAS-CH 700) | **Sociétés cotées** (y compris comptes de la société mère) ou volontaire |

        **KAM** : sélection en **deux étapes** parmi les points communiqués au CA → ceux qui ont demandé une **attention importante** (risques élevés, jugements importants, événements importants) → les **plus importants**. Ni opinion séparée, ni réserve déguisée, ni substitut à une opinion modifiée ou à la section sur la continuité. Pas de KAM → l'expliquer.
        """),
        B("La recommandation et les autres obligations légales", 'III.8.2.10', """
        - **SCI** : confirmé, confirmé avec réserve, non confirmé ([[msa:III.6]]).
        - **Emploi du bénéfice** : conforme à la loi et aux statuts ? ([[msa:III.7]]).
        - **Recommandation** (art. 728b al. 2 ch. 4 CO) : **approuver** (avec ou sans réserve) ou **refuser** (renvoi au CA). Ce n'est **pas une proposition** (seuls le CA et les actionnaires en font) mais une **aide à la décision**. Une opinion **avec réserve** va en général avec une recommandation d'approuver ; une opinion **défavorable** avec une recommandation de **refuser**. **Pas de recommandation** pour : comptes selon une norme reconnue (art. 962a), comptes intermédiaires, fondations (pas d'approbation par une AG).
        - **Violations** de la loi ou des statuts : au CA par écrit ; à l'AG si **graves** ou si le CA ne réagit pas (art. 728c CO).
        """),
        B("Date, signature, remise et publication", 'III.8.2.11', """
        - **Date** : jour où l'auditeur a obtenu des éléments probants suffisants ; **pas avant** l'approbation des comptes par le **CA**.
        - **Signature** : la personne qui a **dirigé** la révision (qualifications indiquées) ; la société conserve le rapport **imprimé et signé** (art. 958f al. 2 CO).
        - Le rapport est remis **avec les comptes et la proposition** ; la société ne le publie qu'avec les comptes audités, **mot pour mot**.
        - **Avant l'AG** : accessible au siège au moins **20 jours** avant (art. 699a CO) ; envoi sur demande si pas accessible électroniquement. **Après** : pendant **1 an**, tout actionnaire peut demander les documents.
        - **Sans rapport** : approbation des comptes et emploi du bénéfice **nuls** (art. 731 al. 3 CO) ; organe absent sans renonciation **unanime** → décisions **annulables**.
        - **Annulation / modification** du rapport possible **avant** l'AG (le nouveau rapport le mentionne) ; plus après l'approbation des comptes.
        - **Publication** : sociétés cotées ou ayant un emprunt obligataire → FOSC ou envoi sur demande pendant 1 an (art. 958e al. 1 CO) ; autres → consultation par les **créanciers** ayant un intérêt digne de protection, auprès de la **société** (al. 2).
        """),
    ],
    retenir=[
        "Opinion en premier ; puis fondement (NA-CH, indépendance), observations, continuité, KAM, autres informations, responsabilités, autres obligations légales.",
        "Réserve (non diffus) ; défavorable (anomalies diffuses) ; impossibilité (éléments probants manquants, diffus).",
        "Recommandation = aide à la décision, pas une proposition.",
        "Sans rapport : décisions nulles ; organe absent sans renonciation unanime : décisions annulables.",
        "Rapport signé par la personne qui a dirigé la révision ; daté au plus tôt de l'approbation des comptes par le CA.",
    ],
    pieges=[
        "Mettre une réserve dans un paragraphe d'observation.",
        "Utiliser un KAM pour éviter une opinion modifiée.",
        "Dater le rapport avant que le CA ait approuvé les comptes.",
        "Croire que l'organe de révision « propose » d'approuver les comptes.",
    ],
    quiz=[
        ("Anomalie significative limitée aux stocks, non corrigée. Opinion et recommandation ?", "Opinion avec réserve ; en général recommandation d'approuver les comptes (avec réserve)."),
        ("L'AG approuve des comptes alors qu'aucun rapport de révision n'a été remis. Conséquence ?", "Décisions d'approbation et d'emploi du bénéfice nulles (art. 731 al. 3 CO)."),
    ])

les('msa-III.8-b', 'III', "Rapport détaillé au CA, lettre à la direction, obligation de renseigner, comptes selon une norme reconnue",
    ['III.8.3', 'III.8.4', 'III.8.5', 'III.8.6'],
    """
    Le **rapport détaillé** (art. 728b al. 1 CO) s'adresse **au CA seulement** : constatations sur la **présentation des comptes**, le
    **SCI**, l'**exécution et le résultat** du contrôle. L'organe de révision doit renseigner **sans limite** le CA en tant qu'organe,
    et répondre aux questions des actionnaires **à l'AG** sur son audit (pas sur les secrets d'affaires). Les comptes **supplémentaires**
    selon une **norme reconnue** (art. 962 CO) sont audités par un **expert-réviseur**, sans SCI, sans recommandation.
    """,
    [
        B("Le rapport détaillé au CA", 'III.8.3', """
        - **Obligatoire** en contrôle ordinaire (y compris après un opting-up) ; **pas** en contrôle restreint.
        - **Contenu** : constatations sur la **présentation des comptes**, le **SCI**, l'**exécution et le résultat** du contrôle ; en pratique aussi : étendue et calendrier, risques importants, **aspects qualitatifs** des pratiques comptables, **difficultés**, **anomalies** corrigées et non corrigées, **faiblesses** du SCI, **violations** de la loi (avis de l'art. 728c al. 1 CO), **indépendance** et **honoraires**, constatations sur le rapport de rémunération.
        - **Destinataire** : le **CA** ; l'organe ne peut pas le remettre à l'AG, aux actionnaires ou aux créanciers sans autorisation du CA ; le CA peut en déléguer la discussion au **comité d'audit**.
        - **Groupe** : un rapport combiné société mère + groupe (ou plusieurs entités) est possible si les entités sont clairement désignées et que **tous** les administrateurs de chaque entité le reçoivent.
        """),
        B("Entretien final et lettre à la direction", 'III.8.4', """
        - **Entretien final** (pas obligatoire, mais attendu) : présenter les constatations avant de finaliser les rapports, discuter les **divergences**, éviter les surprises. Bien le **préparer** (sujets, documents, rôles dans l'équipe) et le **documenter**.
        - **Lettre à la direction** (*management letter*) : propositions d'amélioration (organisation, SCI, comptabilité, fiscalité…) issues de l'audit ; complète le rapport détaillé ; ton **constructif**.
        """),
        B("L'obligation de renseigner (tableau refait)", 'III.8.5', """
        | Envers | Étendue |
        |---|---|
        | **CA en tant qu'organe** | **Illimitée** : pas de secret d'affaires opposable ; avis **écrits** des violations de la loi, des statuts, du règlement d'organisation (art. 728c al. 1 CO) |
        | Un **administrateur seul** | **Pas d'obligation** (hors séance, il s'informe auprès de la direction, art. 715a al. 3 CO) |
        | **Actionnaires à l'AG** (art. 697 al. 1 CO) | Seulement **à l'AG**, sur **l'exécution et le résultat** de l'audit ; jamais sur les **secrets d'affaires** ; réponses en principe **orales** ; pas d'obligation d'expliquer le rapport |
        | **AG** (art. 728c al. 2 CO) | Informer des violations **graves** ou restées sans réaction du CA |
        | **Tribunal** | Avis subsidiaire en cas de **surendettement manifeste** ([[msa:III.4.14.7]]) |

        - **Présence à l'AG** : droit **et** devoir ; dispense seulement par décision **unanime** de l'AG (art. 731 al. 2 CO). Quand le président demande s'il a des compléments, l'organe répond en principe **non**, sauf fait nouveau.
        - **Convocation subsidiaire** de l'AG (art. 699 al. 1 CO) : à interpréter restrictivement (CA empêché, retrait de l'organe à expliquer…) ([[msa:III.8.5.3.6]]).
        """),
        B("Comptes supplémentaires selon une norme reconnue (art. 962 CO)", 'III.8.6', """
        | Qui doit les établir ? | Sur demande de… |
        |---|---|
        | Sociétés **ouvertes au public** ; **coopératives** d'au moins **2'000** associés ; **fondations** soumises au contrôle ordinaire | Associés représentant **20 %** du capital ; **10 %** des membres d'une coopérative ou **20 %** de ceux d'une association ; un associé **responsable personnellement** ou tenu à des versements supplémentaires |

        - **Audit** : par un **expert-réviseur agréé**, selon le contrôle ordinaire (art. 962a al. 3 CO) — en général l'organe de révision, en tant qu'**auditeur indépendant** (rapport selon ISA-CH 700).
        - **Pas** de vérification de l'existence du **SCI**, **pas** de recommandation d'approbation, **pas** de rapport détaillé ni d'avis de l'art. 728c CO au titre de ces comptes ; **KAM** si la société est cotée.
        - Comptes établis volontairement selon Swiss GAAP RPC (p. ex. **ZEWO**, RPC 21) → audit selon les NA-CH ou review (NAS 910) au choix ; lois spéciales (assureurs-maladie : RPC 41) → contrôle selon ces lois.
        """),
    ],
    retenir=[
        "Rapport détaillé : au CA seulement ; présentation des comptes, SCI, exécution et résultat.",
        "Renseignements : illimités au CA-organe ; aux actionnaires seulement à l'AG, sur l'audit, sans secrets d'affaires.",
        "Présence à l'AG obligatoire sauf dispense unanime.",
        "Norme reconnue (art. 962 CO) : expert-réviseur, sans SCI ni recommandation.",
    ],
    pieges=[
        "Remettre le rapport détaillé à un actionnaire sans l'accord du CA.",
        "Répondre à un administrateur isolé comme au CA.",
        "Ajouter une confirmation du SCI sur des comptes IFRS supplémentaires.",
    ],
    chiffres=["Coopérative ≥ 2'000 associés → comptes selon une norme reconnue.", "Minorités : 20 % du capital ; 10 % des coopérateurs ; 20 % des membres d'une association."],
    quiz=[
        ("Un actionnaire demande à l'organe de révision, après l'AG, le détail de ses constatations sur le SCI. Doit-il répondre ?", "Non : le droit de demander des renseignements s'exerce à l'AG, sur l'exécution et le résultat de l'audit ; le rapport détaillé est destiné au CA."),
    ])

les('msa-III.9', 'III', "Le rapport de rémunération des sociétés cotées",
    ['III.9'],
    """
    Le CA d'une société **cotée** établit chaque année un **rapport de rémunération** (art. 734 ss CO ; attribution intransmissible,
    art. 716a CO). L'organe de révision (entreprise **surveillée par l'État**) vérifie que les indications **chiffrées** sur les
    **indemnités, prêts, crédits, droits de participation et options** (art. 734a à 734d CO) sont **conformes à la loi et aux
    statuts**, et que les informations sur les **mandats externes** (734e) et la **représentation des sexes** (734f) sont **complètes et
    correctement présentées**. Il remet un **rapport séparé** à l'AG.
    """,
    [
        B("Qui et quoi ?", 'III.9.1', """
        - **Sociétés visées** : actions cotées en Suisse ou à l'étranger ; les autres peuvent s'y soumettre volontairement par les statuts.
        - **Personnes** : membres du **CA**, de la **direction** (premier niveau sous le CA, chargé de la gestion) et du **conseil consultatif** ; **actuels** (en fonction à un moment de l'exercice) et **anciens** (indemnités liées à leur ancienne fonction ou non conformes au marché) ; proches dans certains cas.
        - **Contenu** (art. 734a–734d CO) : toutes les **indemnités** (honoraires, salaires, bonus, prestations en nature, **cotisations** aux assurances sociales et à la **prévoyance** qui fondent ou augmentent des droits, indemnités de départ, prohibitions de concurrence…), montant global et **individuel** pour le CA et le membre de la direction le mieux payé ; **prêts et crédits** ; **participations** et **options**.
        - Art. **734e** : activités dans d'**autres entreprises** ; art. **734f** : **représentation des sexes** (seuils de 30 % au CA et 20 % à la direction pour les grandes sociétés cotées, sinon explication).
        """),
        B("La vérification", 'III.9.2', """
        | Élément | Ce que fait l'organe de révision |
        |---|---|
        | Art. 734a–734d (chiffres) | **Conformité** à la loi et aux statuts : exhaustivité des personnes et des indemnités, évaluation (y compris actions et options), rapprochement avec la comptabilité, les contrats, les décisions de l'AG (votes sur les rémunérations), présentation |
        | Art. 734e–734f | Informations **complètes et correctement présentées** |
        | Informations volontaires (politique de rémunération, processus de fixation) | Doivent être **clairement séparées** ; **non vérifiées** ; lues selon [[nach:isa720]] |

        - Prévue dans la **lettre de mission** ; **déclaration écrite** distincte du CA.
        - Programme type : contrats, procès-verbaux du comité de rémunération, décomptes de salaires, plans de participation, rapprochement avec l'annexe et la comptabilité, contrôle des limites statutaires et des montants approuvés par l'AG.
        """),
        B("Le rapport", 'III.9.3', """
        - **Rapport séparé** à l'AG (art. 728b CO par analogie), avec **assurance positive** (audit d'éléments spécifiques, au sens de [[nach:isa805]]) : opinion, indépendance, personne qui a dirigé la vérification et ses qualifications ; signé par cette personne (pas forcément la même que pour les comptes).
        - Si une correction est nécessaire, on en parle d'abord au **CA** ; s'il refuse → opinion **modifiée** ([[nach:isa705]]) ou paragraphe ([[nach:isa706]]) selon le cas ; une **violation grave** de la loi ou des statuts est un autre point à mentionner.
        """),
    ],
    retenir=[
        "Sociétés cotées ; CA, direction, conseil consultatif ; actuels et anciens.",
        "Vérifié : chiffres des art. 734a–734d (conformité) ; 734e–734f (complets et correctement présentés).",
        "Informations volontaires séparées et non vérifiées (ISA-CH 720).",
        "Rapport séparé avec assurance positive, par une entreprise surveillée par l'État.",
    ],
    pieges=[
        "Croire que l'organe juge si les rémunérations sont raisonnables.",
        "Oublier les cotisations de prévoyance qui fondent des droits (ce sont des indemnités).",
        "Intégrer la vérification de la rémunération dans le rapport sur les comptes au lieu d'un rapport séparé.",
    ],
    quiz=[("L'organe de révision vérifie-t-il la description de la politique de rémunération ?", "Non : seules les indications des art. 734a–734f sont vérifiées ; le reste doit être séparé et n'est que lu (ISA-CH 720).")],
    )
