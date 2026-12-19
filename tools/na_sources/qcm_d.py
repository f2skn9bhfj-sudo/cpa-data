# QCM expert — partie D : le MSA en profondeur (parties I à V) + normes NA-CH peu couvertes.
# Rédaction propre ; chaque fait a été vérifié dans le texte (gm.py / gp.py).
from qcm_lib import mc, vf

# ═════════ MSA partie I — bases légales ═════════
mc('msa1', 'I.2.5.2', 'medium', "Dans une société soumise seulement au contrôle restreint, un contrôle ordinaire peut être exigé (opting-up) par",
   ["des associés représentant au moins 10 % du capital social", "tout associé, sans condition", "des associés représentant au moins un tiers des voix", "le conseil d'administration seul"], 0,
   "Opting-up (art. 727 al. 2, 818 al. 1, 906 al. 2 ch. 2 CO) : protection des minorités qualifiées ; dans la SA, les participants ont le même droit.", es=True)
mc('msa1', 'I.2.5.5', 'medium', "Une SA a valablement renoncé au contrôle restreint. Un actionnaire veut quand même un contrôle cette année (opting-in). Que dit le MSA ?",
   ["Chaque actionnaire peut l'exiger, au plus tard 10 jours avant l'AG qui approuve les comptes", "Il faut 10 % du capital pour l'exiger", "C'est impossible tant que l'opting-out n'est pas révoqué par l'AG", "Il peut l'exiger jusqu'au jour de l'AG"], 0,
   "Opting-in (art. 727a al. 4 CO) : droit individuel, exercé au plus tard dix jours avant l'assemblée qui doit approuver les comptes ; l'opting-out reste valable les années suivantes sinon.")
vf('msa1', 'I.2.5.4', 'medium', "Après un opting-out valable, la société peut faire faire un contrôle volontaire par une personne qui n'est pas réviseur agréé (opting-down).", True,
   "Opting-down : contrôle volontaire qui ne remplit pas toutes les exigences (agrément, indépendance) ; ce n'est donc pas un contrôle restreint et ce contrôleur n'est pas inscrit au registre du commerce.")
mc('msa1', 'I.2.11.4.5', 'hard', "Une action en responsabilité contre l'organe de révision (art. 760 al. 1 CO) se prescrit",
   ["par trois ans dès la connaissance du dommage et de la personne responsable, et dans tous les cas par dix ans dès le fait dommageable", "par un an dès l'AG qui a approuvé les comptes", "par cinq ans dès la date du rapport", "par dix ans dès la connaissance du dommage"], 0,
   "Délai relatif de 3 ans, délai absolu de 10 ans ; il est suspendu pendant une procédure d'examen spécial.", es=True)
mc('msa1', 'I.2.11.4.3', 'hard', "Le CA et l'organe de révision ont causé ensemble un dommage. Selon le régime de « solidarité différenciée » (art. 759 al. 1 CO), l'organe de révision répond",
   ["solidairement, mais seulement dans la mesure où le dommage lui est imputable personnellement vu sa faute et les circonstances", "de la totalité du dommage, sans limite", "seulement s'il a agi intentionnellement", "à parts égales avec chaque administrateur, quelle que soit sa faute"], 0,
   "Chacun est solidaire dans la mesure du dommage qui lui est personnellement imputable ; on évite que le réviseur paie pour tout parce qu'il est solvable.")
mc('msa1', 'I.2.13.2', 'easy', "Quel agrément faut-il au minimum pour exécuter un contrôle restreint ?",
   ["Réviseur agréé (art. 727c CO)", "Expert-réviseur agréé", "Entreprise soumise à la surveillance de l'État", "Aucun : il suffit d'être indépendant"], 0,
   "Contrôle restreint : réviseur agréé ; contrôle ordinaire : expert-réviseur agréé (art. 727b al. 2 CO, MSA I.2.13.3).")
mc('msa1', 'I.2.13.4', 'hard', "Une entreprise de révision est agréée si, notamment,",
   ["la majorité des membres de ses organes supérieurs et au moins un cinquième des personnes qui fournissent des prestations de révision sont agréés", "tous ses collaborateurs sont agréés", "au moins un associé est expert-réviseur", "la moitié de ses collaborateurs ont le diplôme fédéral"], 0,
   "Conditions d'agrément d'une entreprise (art. 6 LSR) : majorité des organes supérieurs + un cinquième au moins des personnes actives en révision, avec l'agrément correspondant.", es=True)
vf('msa1', 'I.2.9.8', 'easy', "L'organe de révision n'est inscrit au registre du commerce que si la société est soumise au contrôle ordinaire.", False,
   "Il est inscrit dès qu'il assure au moins un contrôle restreint (ORC) ; une société en opting-out n'a pas d'organe de révision inscrit.")

# ═════════ MSA partie II — éthique et indépendance ═════════
mc('msa2', 'II.2.3.2.1', 'hard', "Selon les directives d'indépendance, la dépendance économique envers un mandant devient pertinente lorsque ses honoraires (tout le périmètre de consolidation) dépassent, en moyenne sur les cinq dernières années,",
   ["10 % des honoraires de l'entreprise de révision pour une société d'intérêt public, 30 % pour les autres", "5 % pour toutes les sociétés", "15 % pour une société d'intérêt public, 50 % pour les autres", "30 % pour une société d'intérêt public, 10 % pour les autres"], 0,
   "Seuils de dépendance économique : 10 % (EIP) / 30 % (autres), moyenne des cinq derniers exercices.", es=True)
mc('msa2', 'II.2.3.6', 'hard', "Pour un mandant d'intérêt public, les honoraires d'autres prestations dépassent, sur un exercice, les honoraires de révision. Que faut-il faire ?",
   ["Le communiquer à l'Autorité fédérale de surveillance en matière de révision (ASR)", "Rien, si le CA a approuvé", "Démissionner immédiatement", "Le mentionner dans le rapport succinct à l'AG"], 0,
   "Comparatif EIP / non-EIP du MSA : communication à l'ASR ; le CA doit aussi être informé à temps des questions d'honoraires.")
mc('msa2', 'II.2.3.2.1', 'hard', "Une participation indirecte dans un mandant est considérée comme déterminante pour l'indépendance lorsqu'elle dépasse",
   ["10 % de la fortune nette (ou des fonds propres) de l'investisseur", "1 % du capital du mandant", "50'000 francs", "5 % de la fortune nette de l'investisseur"], 0,
   "Les participations indirectes insignifiantes (p. ex. via des fonds diversifiés) ne sont pas visées ; le seuil vaut aussi pour le cercle familial direct.")
mc('msa2', 'II.3.2.4.2', 'medium', "Une petite entreprise de révision qui fait des contrôles ordinaires n'a personne de qualification équivalente pour surveiller en interne son système qualité. Que fait-elle ?",
   ["Elle confie la surveillance à un tiers externe, en préservant le secret de révision et le secret professionnel", "Elle peut s'en dispenser vu sa taille", "Elle demande à l'ASR de faire la surveillance", "Elle fait surveiller le système par un mandant"], 0,
   "Surveillance externe (OSRev) ; l'entreprise doit garantir la confidentialité des données des mandants (art. 730b al. 2 CO, art. 321 CP).")

# ═════════ MSA partie III — seuils de signification ═════════
mc('msa3', 'III.3.5.1.1', 'medium', "Pour une entreprise rentable aux résultats stables, le MSA indique comme repère du seuil de signification global",
   ["3 % à 10 % du bénéfice annuel avant impôts corrigé", "0,5 % à 1 % du total du bilan", "5 % à 15 % des fonds propres", "1 % à 3 % du chiffre d'affaires dans tous les cas"], 0,
   "Tableau des repères (MSA III.3.5) : le bénéfice corrigé avant impôts est la base usuelle d'une entreprise bénéficiaire stable.", es=True)
mc('msa3', 'III.3.5.1.1', 'hard', "Une fondation d'utilité publique (sans but lucratif) : quelle base le MSA propose-t-il pour le seuil de signification global ?",
   ["1 % à 3 % des charges totales", "3 % à 10 % du résultat", "1 % à 3 % du total du bilan", "2 % à 5 % des produits de dons"], 0,
   "Autres repères du même tableau : résultats volatils → 1–3 % du chiffre d'affaires ; start-up → 2–5 % des charges opérationnelles ; holding à forte intensité d'actifs ayant subi des pertes → 1–3 % du total du bilan.")
mc('msa3', 'III.3.5.1.1', 'hard', "Une start-up a un chiffre d'affaires quasi nul et surtout des frais de développement. Quel repère le MSA donne-t-il pour le seuil global ?",
   ["2 % à 5 % des charges opérationnelles", "3 % à 10 % du résultat", "1 % à 3 % du chiffre d'affaires", "5 % des fonds propres"], 0,
   "Le résultat (perte) et le chiffre d'affaires ne sont pas pertinents ; on se réfère aux charges opérationnelles.")
mc('msa3', 'III.3.5.1.2', 'hard', "Lequel de ces éléments pousse à fixer le seuil de signification pour la réalisation des travaux à un pourcentage PLUS BAS du seuil global ?",
   ["De nombreuses anomalies relevées lors des audits précédents", "Un environnement de contrôle solide", "Peu d'estimations comptables", "Aucune anomalie non corrigée des années antérieures"], 0,
   "Signes d'un risque d'agrégation élevé : beaucoup d'anomalies passées, faiblesses du SCI, nombreuses estimations incertaines, anomalies antérieures non corrigées.")
vf('msa3', 'III.3.5.1.2', 'hard', "Les NA-CH imposent une fourchette de 50 % à 75 % du seuil global pour le seuil de signification pour la réalisation des travaux.", False,
   "Les NA-CH ne donnent aucune fourchette ; ce sont des lignes directrices de pratique (p. ex. 60–80 %, 70–80 % ou 50–75 %, ou des plafonds comme 75 %).")
mc('msa3', 'III.3.5.1.3', 'medium', "Que fait l'auditeur d'une anomalie inférieure au seuil de non-intervention (manifestement insignifiante), sans aspect qualitatif particulier ?",
   ["Il ne l'approfondit pas et ne la reporte pas dans la liste des anomalies non corrigées", "Il la cumule avec les autres anomalies", "Il la communique au CA dans le rapport détaillé", "Il l'extrapole à la population"], 0,
   "Le seuil de non-intervention n'est pas une mesure du caractère significatif : il sert à écarter ce qui est trivial ; il est nettement inférieur aux deux autres seuils.")
vf('msa3', 'III.3.5.1.4', 'medium', "Un seuil de signification spécifique (p. ex. pour les frais de R&D publiés par un laboratoire pharmaceutique) est toujours un pourcentage fixe du seuil global.", False,
   "Il est inférieur au seuil global par définition, mais il n'y a pas de rapport mathématique entre les deux ; on peut le fixer en % du poste concerné.")
mc('msa3', 'III.3.5.2', 'hard', "Bénéfice avant impôts corrigé (réserves latentes) : 2'000 kCHF. L'auditeur retient 5 % pour le seuil global, 70 % de celui-ci pour la réalisation des travaux et 5 % du seuil global pour la non-intervention. Quels montants ?",
   ["100 / 70 / 5 kCHF", "100 / 50 / 3,5 kCHF", "140 / 100 / 7 kCHF", "70 / 49 / 2,45 kCHF"], 0,
   "2'000 × 5 % = 100 ; 100 × 70 % = 70 ; 100 × 5 % = 5. Le MSA déroule le même raisonnement (corriger les réserves latentes, éventuellement une marge de sécurité si le bénéfice est une estimation).")

# ═════════ MSA partie III — exécution ═════════
mc('msa3', 'III.3.4.1', 'medium', "Première année de mandat : l'auditeur peut consulter les dossiers de son prédécesseur pour les soldes d'ouverture. Que doit-il apprécier ?",
   ["La compétence professionnelle et l'indépendance du prédécesseur", "Uniquement le montant des honoraires du prédécesseur", "Rien : la revue du dossier suffit comme élément probant", "L'accord écrit de l'ASR"], 0,
   "Pour s'appuyer sur ces dossiers, l'auditeur évalue la compétence et l'indépendance de l'auditeur précédent (ISA-CH 510).")
mc('msa3', 'III.4.5.2.2', 'easy', "Quel est l'intérêt principal d'une sélection par unités monétaires pondérées (MUS) ?",
   ["Les éléments de grande valeur ont plus de chances d'être sélectionnés", "Chaque compte a exactement la même chance d'être tiré", "Elle évite tout calcul de taille d'échantillon", "Elle ne sert que pour les tests de procédures"], 0,
   "La sélection est pondérée par la valeur : les procédures portent sur les montants importants du domaine audité.")
mc('msa3', 'III.4.7.8.2', 'medium', "À qui appartiennent les dossiers de travail que l'auditeur a lui-même établis (mémos, feuilles de travail) ?",
   ["À l'organe de révision", "À la société auditée", "À l'ASR", "Au conseil d'administration, qui les a payés"], 0,
   "Les dossiers établis par l'auditeur sont sa propriété ; ils sont conservés au moins dix ans dès la date du rapport (MSA III.4.7.8.1).")
mc('msa3', 'III.4.12.5.2', 'hard', "Pour l'assertion « existence » de cryptoactifs, sur quoi porte l'essentiel de la vérification ?",
   ["Le pouvoir de disposition exclusif sur la clé privée, et le rapprochement des avoirs", "La seule consultation du cours de clôture", "Une confirmation de la banque dépositaire du compte en francs", "L'adresse publique du portefeuille"], 0,
   "Qui connaît la clé privée dispose des jetons ; la clé publique n'est qu'une identité. On vérifie donc la maîtrise exclusive de la clé privée (sole ownership) et on rapproche les existants.")
mc('msa3', 'III.4.14.5.2', 'medium', "Quelle différence entre une postposition et un abandon de créance ?",
   ["Postposée, la créance subsiste mais passe après les autres créanciers ; abandonnée, elle disparaît définitivement", "Aucune : les deux font disparaître la dette", "La postposition est définitive, l'abandon peut être révoqué", "L'abandon ne vaut qu'en cas de faillite"], 0,
   "L'abandon (renonciation) éteint la créance ; il reste attaquable par l'action paulienne des créanciers de celui qui abandonne.")
vf('msa3', 'III.4.14.5.3', 'hard', "Dans une convention de postposition, les intérêts courus sur la créance peuvent rester hors de la postposition.", False,
   "Les intérêts doivent impérativement être postposés, ce qu'il faut convenir expressément ; le modèle d'EXPERTsuisse le prévoit.")
mc('msa3', 'III.4.14.5.4', 'medium', "Au minimum, quel montant une postposition doit-elle couvrir (art. 725b al. 4 CO) ?",
   ["Le surendettement", "La perte de capital", "La totalité des dettes envers l'actionnaire", "La moitié du capital-actions"], 0,
   "Elle doit couvrir au moins le découvert ; le MSA discute s'il faut viser le découvert aux valeurs d'exploitation ou, plus élevé, aux valeurs de liquidation, selon la capacité de survie.")

# ═════════ MSA partie III — achèvement et SCI ═════════
mc('msa3', 'III.5.7.3', 'medium', "La déclaration d'intégralité (lettre d'affirmation) est en principe",
   ["datée du jour du rapport de l'auditeur et signée par le président du CA (ou du comité d'audit)", "datée du jour de la clôture et signée par le chef comptable", "datée du jour de l'AG et signée par l'auditeur", "facultative en contrôle ordinaire"], 0,
   "La date concorde habituellement avec celle du rapport ; une déclaration séparée peut être demandée pour un événement particulier.", es=True)
mc('msa3', 'III.6.3', 'hard', "Rotation des contrôles-clés dans la vérification de l'existence du SCI : quelle affirmation est correcte ?",
   ["Les contrôles au niveau de l'entité (y c. contrôles IT généraux) sont vérifiés chaque année ; les contrôles-clés des processus peuvent tourner, tous les importants étant couverts sur un cycle de trois ans au plus en général",
    "Tous les contrôles-clés doivent être testés chaque année", "La rotation est permise pour les contrôles au niveau de l'entité, pas pour ceux des processus", "Chaque contrôle-clé doit être testé au moins une fois tous les cinq ans"], 0,
   "En cas de rotation, il faut s'assurer qu'aucun changement majeur n'est survenu depuis le dernier test.", es=True)
mc('msa3', 'III.6.1', 'medium', "L'organe de révision ne peut confirmer l'existence du SCI (art. 728a al. 1 ch. 3 CO) que si le SCI défini par le CA est",
   ["concrétisé et vérifiable (généralement documenté), adapté aux risques et à l'activité, connu des collaborateurs responsables et appliqué", "certifié par un tiers", "testé et jugé efficace sur toute l'année", "approuvé par l'assemblée générale"], 0,
   "On vérifie l'existence, pas l'efficacité ; la procédure suit la NAS-CH 890.")

# ═════════ MSA partie III — emploi du bénéfice ═════════
mc('msa3', 'III.7.1.3', 'medium', "Dans quel ordre une perte doit-elle être compensée (art. 674 al. 1 CO) ?",
   ["Bénéfice reporté → réserves facultatives issues du bénéfice → réserve légale issue du bénéfice → réserve légale issue du capital",
    "Réserve légale issue du capital → réserve légale issue du bénéfice → réserves facultatives → bénéfice reporté",
    "Réserves facultatives → bénéfice reporté → réserve légale issue du capital → réserve légale issue du bénéfice",
    "Au choix du conseil d'administration"], 0,
   "Ordre légal de compensation ; l'organe de révision vérifie que la proposition du CA le respecte.")
vf('msa3', 'III.7.1.3', 'hard', "Au lieu de compenser une perte restante avec les réserves légales, la société peut la reporter, en tout ou en partie, à compte nouveau.", True,
   "Art. 674 al. 2 CO : le report n'est possible qu'à la place de la compensation avec les réserves légales (bénéfice ou capital).")
mc('msa3', 'III.7.2.1.2', 'hard', "SA (non holding) : capital-actions 200'000 ; réserves légales (capital + bénéfice) 30'000 ; aucune perte reportée ; bénéfice de l'exercice 40'000. Quelle affectation minimale à la réserve légale issue du bénéfice ?",
   ["2'000 (5 % du bénéfice), le seuil de 100'000 n'étant pas atteint", "Aucune, les réserves dépassent 10 % du capital", "70'000 pour atteindre d'un coup 50 % du capital", "4'000 (10 % du bénéfice)"], 0,
   "Art. 672 CO : 5 % du bénéfice tant que les réserves légales n'atteignent pas 50 % du capital-actions (20 % pour une holding) ; ici 30'000 < 100'000.")
vf('msa3', 'III.7.2.1.2', 'medium', "Une société holding dont les réserves légales (capital + bénéfice) atteignent déjà 20 % du capital-actions n'a plus à affecter 5 % de son bénéfice à la réserve légale issue du bénéfice.", True,
   "Art. 672 al. 2 CO : seuil réduit à 20 % du capital-actions pour les holdings (50 % pour les autres).")
mc('msa3', 'III.7.2.1.3', 'medium', "En examinant la proposition de dividende, l'organe de révision évalue aussi les liquidités. À quelle date se place-t-il ?",
   ["Au moment de la remise de son rapport ou de la distribution prévue", "Uniquement à la date de clôture", "Au jour de l'AG de l'exercice suivant", "Il n'a pas à se soucier des liquidités"], 0,
   "Il apprécie si la société peut payer le dividende sans se mettre en difficulté, en tenant compte des événements postérieurs.")
vf('msa3', 'III.7.2.2.3', 'hard', "En présence d'une perte au bilan, aucune distribution n'est possible.", False,
   "On peut distribuer à partir des réserves facultatives issues du bénéfice, de la réserve légale issue du bénéfice, ou rembourser la réserve légale issue du capital, en respectant l'art. 674 CO (art. 673 al. 3 CO) ; la perte réduit les capitaux propres distribuables.")
mc('msa3', 'III.7.2.2.7', 'hard', "Juridiquement, un « acompte sur dividende » versé avant la décision de l'AG est",
   ["un prêt aux actionnaires, qui ne doit pas violer l'interdiction de restitution des versements (art. 680 al. 2 CO)", "un dividende intermédiaire au sens de l'art. 675a CO", "une distribution dissimulée de bénéfice dans tous les cas", "une réduction de capital"], 0,
   "Il sera compensé avec le futur dividende ; la décision ultérieure suppose des capitaux propres distribuables suffisants.")
mc('msa3', 'III.7.5', 'hard', "Une SA (non holding) peut rembourser sa réserve légale issue du capital aux actionnaires lorsque",
   ["les réserves légales issues du capital et du bénéfice, moins les pertes, dépassent la moitié du capital-actions inscrit au RC", "le bénéfice de l'exercice est positif", "la réserve légale issue du capital dépasse 20 % du capital", "l'organe de révision l'approuve"], 0,
   "Art. 671 al. 2 CO ; pour une holding, le seuil est de 20 % du capital-actions (art. 671 al. 3 CO).", es=True)
mc('msa3', 'III.7.7', 'hard', "L'auditeur découvre une distribution dissimulée de bénéfice ; le CA refuse d'en demander la restitution. Quel effet sur le rapport ?",
   ["Un paragraphe relatif à d'autres points renvoyant à l'art. 678 CO", "Aucun effet", "Une opinion défavorable automatiquement", "Un paragraphe d'observation sur la continuité"], 0,
   "Si la restitution est voulue et possible, la société comptabilise une créance envers le bénéficiaire ; sinon, paragraphe relatif à d'autres points (art. 678 CO).")
vf('msa3', 'III.7.7', 'medium', "Une prestation à une partie liée hors conditions de marché peut donner un droit à restitution (art. 678 al. 2 CO), comptabilisé comme créance envers le bénéficiaire.", True,
   "Le fisc peut aussi requalifier la prestation (distribution dissimulée, impôt anticipé).")
mc('msa3', 'III.7.8.1', 'hard', "Une SA a prêté à son actionnaire un montant supérieur à ses capitaux propres librement disponibles. Quand y a-t-il violation de l'interdiction de restitution des versements (art. 680 al. 2 CO) ?",
   ["Si le prêt ne respecte pas le principe de pleine concurrence (arm's length)", "Toujours, dès que le prêt dépasse les fonds propres libres", "Jamais, un prêt n'est pas une distribution", "Seulement si l'actionnaire est une personne physique"], 0,
   "On compare toutes les créances envers les actionnaires (up-stream et cross-stream) aux fonds propres libres ; au-delà, on examine les conditions de marché. Une violation rend le prêt nul.")
vf('msa3', 'III.7.8.1', 'hard', "Un prêt à l'actionnaire sans contrat écrit (intérêt, remboursement, sûretés) viole automatiquement l'art. 680 al. 2 CO.", False,
   "L'absence de contrat écrit n'est qu'un indice de non-conformité au principe de pleine concurrence ; la société doit évaluer et documenter ce principe à l'octroi et périodiquement.")

# ═════════ MSA partie III — rapport et obligation de renseigner ═════════
mc('msa3', 'III.8.2.1', 'medium', "Le rapport de l'organe de révision à l'AG (art. 728b al. 2 CO) contient notamment",
   ["une recommandation d'approuver, avec ou sans réserve, ou de refuser les comptes", "une attestation sur la rentabilité future de la société", "le détail des honoraires de révision", "la liste des faiblesses du SCI"], 0,
   "Il contient aussi l'opinion, l'indépendance, la personne qui a dirigé la révision ; signé par celle-ci. La liste des faiblesses va au CA (rapport détaillé).", es=True)
mc('msa3', 'III.8.2.12.1', 'medium', "Combien de jours avant l'assemblée les rapports doivent-ils être accessibles aux associés ?",
   ["SA : 20 jours (au siège) ; Sàrl : remis 20 jours avant ; coopérative : déposé 10 jours avant", "10 jours pour toutes les formes", "30 jours pour la SA, 20 pour la Sàrl", "Le jour même de l'assemblée"], 0,
   "Rapports de gestion et de révision accessibles au moins 20 jours avant l'AG (SA) ; s'ils ne sont pas accessibles électroniquement, tout actionnaire peut en demander l'envoi.")
mc('msa3', 'III.8.5.2', 'hard', "Quelle est l'étendue de l'obligation de renseigner de l'organe de révision envers le conseil d'administration ?",
   ["Illimitée envers le CA en tant qu'organe, sans secret des affaires ; pas d'obligation envers chaque administrateur individuellement", "Limitée aux informations figurant dans le rapport détaillé", "Illimitée envers chaque administrateur individuellement", "Inexistante en dehors des séances"], 0,
   "En dehors des séances, un administrateur passe par le président pour obtenir des renseignements (art. 715a al. 3 CO).")
mc('msa3', 'III.8.5.3.1', 'medium', "À l'AG, un actionnaire peut demander à l'organe de révision des renseignements (art. 697 al. 1 CO) sur",
   ["l'exécution et le résultat de sa vérification des comptes annuels et consolidés", "toutes les affaires de la société, sans limite", "les salaires des membres de la direction", "les dossiers de travail, qu'il doit remettre"], 0,
   "Le droit porte sur l'exécution et le résultat de la vérification, et ne s'étend jamais au secret des affaires (MSA III.8.5.3.3).")
mc('msa3', 'III.8.5.3.6', 'hard', "Dans quel cas l'organe de révision devrait-il convoquer lui-même l'AG (art. 699 al. 1 CO) ?",
   ["Lorsque le CA ne peut pas le faire (démission, maladie, décès…) et que l'organe de révision le sait", "Dès que la société présente une perte de capital", "Chaque fois que le CA tarde à convoquer de plus d'une semaine", "Jamais : seul le CA convoque"], 0,
   "Compétence exceptionnelle, à interpréter restrictivement (autres cas : p. ex. explications sur le retrait du mandat).")
vf('msa3', 'III.8.5.1', 'easy', "L'avis écrit au CA sur les violations de la loi, des statuts ou du règlement d'organisation (art. 728c al. 1 CO) figure en règle générale dans le rapport détaillé.", True,
   "Rapport détaillé au CA (art. 728b al. 1 CO) ; en cas de violation grave ou d'inaction du CA, l'AG est informée (art. 728c al. 2 CO).")

# ═════════ MSA partie III — rapport de rémunération ═════════
mc('msa3', 'III.9.2', 'hard', "Dans le rapport de rémunération d'une société cotée, que vérifie l'organe de révision ?",
   ["Que les indications sur les indemnités, prêts, crédits, droits de participation et options (art. 734a à 734d CO) sont conformes à la loi et aux statuts", "Le caractère raisonnable des montants versés", "La politique de rémunération future", "Toutes les informations du rapport, y compris les commentaires volontaires"], 0,
   "Les informations qui vont au-delà de la loi doivent être nettement séparées : elles ne sont pas vérifiées (ISA-CH 720 s'applique).", es=True)

# ═════════ MSA partie IV — groupe ═════════
vf('msa4', 'IV.1.2', 'easy', "Une société tenue d'établir des comptes consolidés peut les faire vérifier selon le contrôle restreint.", False,
   "Art. 727 al. 1 ch. 3 CO : les comptes consolidés sont soumis au contrôle ordinaire ; exigences en plus : vérification de la consolidation, des directives de groupe, etc.")
mc('msa4', 'IV.3.3.2', 'medium', "Quelle règle s'applique aux seuils de signification des composants dans un audit de groupe ?",
   ["Ils sont inférieurs au seuil global du groupe et peuvent différer d'un composant à l'autre", "Ils sont égaux au seuil global du groupe", "Ils sont fixés par chaque auditeur de composant librement", "Ils sont toujours égaux entre eux"], 0,
   "Inférieurs pour tenir compte du risque d'agrégation ; souvent différenciés selon la taille et le risque des composants.")
mc('isa600', '21', 'hard', "La direction du groupe restreint l'accès à des composants importants ; l'associé conclut que cela pourrait mener à une impossibilité d'exprimer une opinion. Mission récurrente, démission impossible selon la loi. Que fait-il ?",
   ["Il effectue l'audit autant que possible puis formule une impossibilité d'exprimer une opinion", "Il émet une opinion avec réserve dans tous les cas", "Il accepte la limitation et émet une opinion non modifiée", "Il délègue l'audit des composants à la direction"], 0,
   "Mission initiale : ne pas accepter ; récurrente : démissionner si la loi le permet ; sinon : impossibilité d'exprimer une opinion.")
mc('isa600', '14', 'medium', "Le « risque d'agrégation » dans ISA-CH 600 est",
   ["la probabilité que le total des anomalies non corrigées et non détectées dépasse le seuil de signification des états financiers pris dans leur ensemble", "le risque que la consolidation soit mal faite", "le risque qu'un composant soit oublié dans le périmètre", "le risque que les auditeurs des composants ne soient pas indépendants"], 0,
   "C'est pourquoi les seuils des composants sont inférieurs à celui du groupe (par. 35).")

# ═════════ MSA partie V — comptes intermédiaires ═════════
mc('msa5', 'V.I', 'medium', "Quelle différence entre l'audit et la review de comptes intermédiaires ?",
   ["Audit : assurance raisonnable selon les NA-CH ; review : assurance limitée selon la NAS 910", "Aucune, ce sont deux noms pour la même mission", "La review donne une assurance raisonnable, l'audit une assurance limitée", "L'audit ne s'applique qu'aux groupes"], 0,
   "La partie V du MSA traite de l'audit ; la review relève du volume « Missions d'assurance et services connexes ».")
mc('msa5', 'V.I', 'hard', "Audit de comptes semestriels, avec le bénéfice comme valeur de référence : que devient en général le seuil de signification ?",
   ["Environ la moitié de celui retenu pour les comptes annuels", "Le même que pour les comptes annuels", "Le double de celui des comptes annuels", "Il n'y a pas de seuil pour des comptes intermédiaires"], 0,
   "La valeur de référence couvre une période plus courte ; le seuil se réduit à peu près proportionnellement.")
vf('msa5', 'V.I', 'hard', "Lors de l'audit de comptes intermédiaires en vue d'un dividende intermédiaire, l'organe de révision confirme l'existence du SCI selon la NAS-CH 890.", False,
   "Le SCI est pris en compte pour la planification et l'évaluation des risques, mais il n'y a ni vérification de son existence ni confirmation ; pas de recommandation d'approbation non plus. L'opinion sur le dividende figure dans le « Rapport relatif à d'autres obligations légales et réglementaires ».")
mc('msa5', 'V.I', 'medium', "Selon l'art. 960f CO, des comptes intermédiaires se composent",
   ["d'un bilan, d'un compte de résultat et d'une annexe, éventuellement d'un tableau des flux de trésorerie, établis selon les règles des comptes annuels", "d'un simple bilan", "d'un bilan et d'un budget", "des seules informations demandées par l'organe de révision"], 0,
   "Le CO règle leur contenu mais pas les cas où il en faut : ceux-ci découlent du droit de la SA, de la LFus, etc. ; ils concernent l'entité juridique, pas le groupe.")

# ═════════ NA-CH — normes encore peu couvertes ═════════
mc('isa810', '9', 'medium', "Opinion non modifiée sur des états financiers résumés : quelle formule ISA-CH 810 prévoit-elle ?",
   ["Les états financiers résumés sont cohérents, dans tous leurs aspects significatifs, avec les états financiers audités (ou en donnent une agrégation sincère), conformément aux critères appliqués",
    "Les états financiers résumés donnent une image fidèle", "Les états financiers résumés sont conformes à la loi suisse", "Les états financiers résumés ne contiennent aucune anomalie"], 0,
   "Par. 9 : deux formules possibles, sauf libellé imposé par la loi (par. 10).")
mc('isa810', '20', 'hard', "Le rapport sur les états financiers audités contient une opinion défavorable. Que dit le rapport sur les états financiers résumés ?",
   ["Il le signale, en donne le fondement et indique qu'il n'est pas approprié d'exprimer une opinion sur les résumés", "Il exprime une opinion non modifiée si les résumés sont cohérents", "Il exprime aussi une opinion défavorable", "Il n'a pas à le mentionner"], 0,
   "Par. 20 ; en cas d'opinion avec réserve ou de paragraphe d'observation sur les comptes audités, le par. 19 s'applique.")
vf('isa810', '18', 'medium', "Le rapport sur les états financiers résumés peut être daté avant le rapport sur les états financiers audités si les résumés sont prêts plus tôt.", False,
   "Par. 18 : jamais avant la date du rapport sur les états financiers audités, ni avant d'avoir les éléments probants suffisants.")
vf('isa805', '17', 'hard', "Après une opinion défavorable sur le jeu complet, l'auditeur peut émettre une opinion non modifiée sur un état financier isolé de ce jeu, à condition que les deux rapports ne soient pas publiés ensemble.", False,
   "Par. 17 : interdit même si les rapports sont publiés séparément, car l'état isolé fait partie intégrante du jeu complet.")
mc('isa805', 'A15', 'medium', "Audit d'un seul élément d'un état financier (p. ex. les créances) : le seuil de signification",
   ["peut être inférieur à celui du jeu complet, ce qui influe sur les procédures et l'évaluation des anomalies", "doit être identique à celui du jeu complet", "est toujours de 5 % du poste", "n'est pas requis"], 0,
   "Par. A15 : il est fixé par rapport à l'élément audité.")
mc('isa800', 'A1', 'easy', "Lequel est un exemple de référentiel à caractère spécifique (ISA-CH 800) ?",
   ["Une comptabilité sur une base fiscale, jointe à la déclaration d'impôt", "Les IFRS", "Swiss GAAP RPC", "Le droit comptable du CO appliqué aux comptes annuels publiés"], 0,
   "Autres exemples : base de trésorerie, dispositions d'un contrat, exigences d'un régulateur ; le rapport doit le signaler par un paragraphe d'observation (par. 14).")
mc('isa560', '16', 'hard', "Après publication, la direction modifie les états financiers pour un fait découvert ensuite. Le nouveau rapport d'audit",
   ["contient un paragraphe d'observation ou relatif à d'autres points renvoyant à la note qui explique la modification", "reprend l'ancien rapport sans changement", "contient obligatoirement une opinion avec réserve", "ne doit pas mentionner la modification"], 0,
   "Par. 15–16 : procédures sur la modification, revue des mesures d'information des détenteurs, nouveau rapport daté au plus tôt de l'approbation des EF modifiés.")
mc('isa560', '5', 'medium', "La « date d'établissement des états financiers » est",
   ["la date à laquelle tous les états, notes comprises, ont été établis et les personnes habilitées en ont pris la responsabilité", "la date de clôture", "la date de l'AG", "la date de publication au registre du commerce"], 0,
   "Par. 5 ; le rapport d'audit ne peut pas être daté avant (ISA-CH 700).")
mc('isa701', '5', 'medium', "ISA-CH 701 (éléments clés de l'audit) s'applique obligatoirement",
   ["aux audits de jeux complets d'états financiers à usage général des entités cotées (et quand la loi l'exige)", "à tous les contrôles ordinaires", "aux contrôles restreints", "aux reviews"], 0,
   "Par. 5 ; l'auditeur peut aussi décider volontairement de communiquer des KAM.")
mc('isa701', '9', 'hard', "Pour choisir les points ayant nécessité une attention importante (base des KAM), lequel de ces critères n'est PAS prévu par ISA-CH 701 ?",
   ["Le montant des honoraires consacrés à chaque domaine", "Les domaines à risque élevé ou les risques importants", "Les jugements importants, notamment sur des estimations très incertaines", "L'effet des événements ou opérations importants de la période"], 0,
   "Par. 9 (a) à (c) ; parmi ces points, les plus importants deviennent les KAM (par. 10).")
mc('isa720', '21', 'hard', "Société NON cotée : quand le rapport d'audit doit-il contenir une section « Autres informations » ?",
   ["Si, à la date du rapport, l'auditeur a obtenu une partie ou la totalité des autres informations", "Toujours", "Si l'auditeur s'attend à les recevoir plus tard", "Jamais pour une société non cotée"], 0,
   "Par. 21 : pour une entité cotée, il suffit d'avoir obtenu ou de s'attendre à obtenir les autres informations.")
vf('isa540', '14', 'medium', "L'examen rétrospectif des estimations de l'exercice précédent vise à remettre en cause les jugements faits à l'époque.", False,
   "Par. 14 : il sert à identifier et évaluer les risques de l'exercice en cours, pas à remettre en cause des jugements fondés sur l'information alors disponible.")
mc('isa540', '29', 'hard', "Si l'auditeur établit une fourchette d'estimations, elle doit",
   ["ne comprendre que des montants étayés par des éléments probants suffisants et appropriés et raisonnables au regard du référentiel", "être aussi large que possible pour couvrir toute incertitude", "être centrée sur l'estimation de la direction", "être de plus ou moins 10 % de l'estimation de la direction"], 0,
   "Par. 29 ; une fourchette trop large n'est pas utile pour évaluer l'estimation de la direction.")
mc('isa530', '8', 'easy', "Quelle exigence ISA-CH 530 pose-t-elle pour la sélection d'un échantillon ?",
   ["Tous les éléments de la population doivent avoir une chance d'être sélectionnés", "L'échantillon doit compter au moins 25 éléments", "On ne retient que les montants les plus élevés", "La direction choisit les éléments"], 0,
   "Par. 8 ; sinon, il ne s'agit pas d'un sondage au sens de la norme (une sélection ciblée n'est pas extrapolable).")
mc('isa620', '15', 'medium', "L'auditeur exprime une opinion modifiée et mentionne dans son rapport les travaux de son expert, utiles à la compréhension. Que doit-il préciser ?",
   ["Que cette mention ne réduit en rien sa responsabilité quant à l'opinion", "Le nom et les honoraires de l'expert", "Que l'expert partage la responsabilité", "Rien de plus"], 0,
   "Par. 15 ; avec une opinion non modifiée, il ne mentionne pas l'expert sauf obligation légale (par. 14).")
vf('isa620', '7', 'easy', "Un expert en évaluation immobilière mandaté par l'auditeur relève d'ISA-CH 620.", True,
   "Par. 7 : ISA-CH 620 vise l'expertise dans un domaine autre que la comptabilité ou l'audit.")
mc('isa265', '8', 'medium', "Après avoir relevé des faiblesses du contrôle interne, l'auditeur doit",
   ["déterminer si, isolément ou ensemble, elles constituent des faiblesses significatives", "les communiquer toutes à l'AG", "modifier son opinion", "les corriger lui-même"], 0,
   "Par. 8 ; les faiblesses significatives sont communiquées par écrit au CA (par. 9).")
mc('isa265', '11', 'medium', "La communication écrite des faiblesses significatives doit contenir",
   ["leur description et leurs effets potentiels, plus le contexte (but de l'audit, pas d'opinion sur l'efficacité du CI)", "une opinion sur l'efficacité du contrôle interne", "les noms des collaborateurs fautifs", "uniquement la liste des faiblesses, sans explication"], 0,
   "Par. 11 : l'auditeur précise que l'audit ne visait pas à exprimer une opinion sur l'efficacité du contrôle interne.")
mc('isqm2', '18', 'medium', "Pour être désignée réviseur qualité (EQR), une personne doit notamment",
   ["ne pas être membre de l'équipe de mission et avoir compétence, temps et autorité suffisants", "être l'associé responsable d'une autre mission du même client", "faire partie de l'équipe de mission", "être agréée par l'ASR comme EQR"], 0,
   "Par. 18 ; s'ajoutent l'éthique et l'indépendance, et le délai de viduité si elle était associé responsable (par. 19).")
mc('isqm2', '26', 'hard', "Le réviseur qualité estime que les jugements importants de l'équipe ne sont pas appropriés et l'associé responsable ne lève pas ses doutes. Que fait-il ?",
   ["Il avise les personnes appropriées du cabinet qu'il ne peut pas achever la revue", "Il signe malgré tout la revue", "Il modifie lui-même le rapport d'audit", "Il informe directement l'ASR"], 0,
   "Par. 26 ; le rapport ne peut être daté qu'après l'achèvement de la revue (ISA-CH 220).")
