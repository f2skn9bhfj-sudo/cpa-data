# QCM expert — lot E7 : MSA partie III, chapitres peu couverts (rédaction propre, faits vérifiés dans le texte).
from qcm_lib import mc, vf

# ═════════ III.3 — fraude et informatique ═════════
mc('msa3', 'III.3.9.8', 'hard', "En raison d'une fraude, l'organe de révision d'une SA démissionne. Le registre du commerce demande une copie de sa lettre de démission. Que recommande le MSA ?",
   ["Fournir un document d'où les motifs de la démission ne ressortent pas (p. ex. une nouvelle lettre sans motifs)", "Transmettre la lettre complète, motifs compris, le registre étant tenu au secret",
    "Refuser toute copie : seul le CA peut s'adresser au registre", "Joindre le rapport détaillé pour justifier la démission"], 0,
   "La démission est notifiée par lettre au CA, invité à la faire inscrire (art. 933 al. 1 CO) ; le réviseur peut aussi requérir lui-même sa radiation (al. 2). La copie destinée au registre ne doit pas dévoiler les raisons, par confidentialité ; un avis juridique est recommandé.")
mc('msa3', 'III.3.9.4.2', 'medium', "Lors du test des écritures de journal (journal entry testing), le MSA voit un signe de risque accru de fraude, notamment, dans une écriture",
   ["saisie par une personne qui n'a normalement pas à passer d'écritures", "générée automatiquement par le module de facturation", "validée par le chef comptable selon la procédure habituelle", "passée en cours de mois avec une pièce justificative complète"], 0,
   "Autres signaux : comptes sans lien ou rarement utilisés, écritures de fin de période ou après la clôture, sans libellé, passées le week-end, montants ronds. Plus la part d'écritures manuelles et non courantes est grande, plus le risque est élevé ; les écritures automatiques courantes passent par le SCI habituel.", es=True)
mc('msa3', 'III.3.11.6.1', 'hard', "Avec la stratégie de « baselining » pour un contrôle d'application automatisé (environnement stable, contrôles IT généraux efficaces), le MSA recommande de tester à nouveau ce contrôle",
   ["au moins tous les trois ans", "chaque année sans exception", "au moins tous les cinq ans", "uniquement lors d'un changement d'auditeur"], 0,
   "Le test de la première période sert d'ancrage : sans modification du contrôle et avec des contrôles IT généraux efficaces, son efficacité reste admise, mais un nouveau test est recommandé au moins tous les trois ans. Pas de baselining si le système change souvent ou si les contrôles IT généraux sont instables.", es=True)
vf('msa3', 'III.3.11.9.1', 'hard', "Le certificat d'un progiciel (NAS 870) atteste que les contrôles du logiciel ont fonctionné efficacement chez le client audité pendant tout l'exercice.", False,
   "Le certificat vise la conception des contrôles (design effectiveness), éprouvée en environnement de test ; leur fonctionnement dans l'installation du client n'a pas été vérifié. L'auditeur lit le certificat et le rapport complet, puis adapte ses propres procédures.")

# ═════════ III.4 — sondages, documentation, cryptoactifs, éléments probants, insolvabilité ═════════
mc('msa3', 'III.4.5.2.1', 'hard', "Les créances sont stratifiées : 20 % des postes représentent 90 % du solde et font l'objet d'un sondage ; le reste forme une seconde strate. Comment l'auditeur conclut-il sur le solde entier ?",
   ["Il extrapole les anomalies strate par strate, puis additionne les résultats ; l'échantillon de la première strate ne renseigne que sur elle",
    "Il applique le taux d'anomalies de la première strate à toute la population", "Il ignore la seconde strate, puisqu'elle ne pèse que 10 % du solde", "Il additionne les anomalies relevées, sans extrapolation"], 0,
   "Les 10 % restants sont couverts par un autre sondage ou d'autres procédures, sauf s'ils peuvent être jugés non significatifs. Les anomalies extrapolées de chaque strate sont cumulées pour mesurer l'effet possible sur l'ensemble du solde.")
mc('msa3', 'III.4.7.8.2', 'medium', "Le nouvel organe de révision veut examiner les dossiers de travail de l'auditeur précédent pour vérifier les soldes d'ouverture. Que fait en règle générale le prédécesseur avant d'ouvrir ses dossiers ?",
   ["Il se fait délier du secret de révision par la société et demande au successeur une lettre de décharge (hold harmless letter)", "Il remet les dossiers à la société, qui en est propriétaire",
    "Il demande l'autorisation de l'ASR", "Il fait approuver la consultation par l'assemblée générale"], 0,
   "Les dossiers établis par l'auditeur lui appartiennent et n'ont pas à être remis à la société. Par la lettre de décharge, le successeur renonce à toute prétention juridique fondée sur ce qu'il lira dans ces dossiers.")
mc('msa3', 'III.4.12.4', 'medium', "Selon le MSA, des jetons d'utilisation (utility tokens) qui ne sont pas négociés activement sont en principe portés au bilan sous",
   ["les biens incorporels", "les liquidités", "les actifs cotés en bourse détenus à court terme", "les immobilisations financières"], 0,
   "Les catégories de jetons de la FINMA guident le classement selon l'art. 959a CO : jetons de paiement ou d'investissement détenus à court terme → actifs cotés à court terme ; à long terme → immobilisations financières (ou biens incorporels) ; jetons d'utilisation négociés activement → stocks possibles. La méthode d'évaluation figure dans l'annexe.", es=True)
mc('msa3', 'III.4.11.2', 'hard', "Litige en cours : une sortie de ressources est probable et plusieurs issues chiffrées sont envisageables. Le CA veut renoncer à la provision et se limiter à un engagement conditionnel en annexe. Qu'en dit le MSA ?",
   ["Ce n'est pas admis : la pluralité des issues possibles ne justifie pas l'absence de provision, qui se fonde sur l'estimation la plus fiable", "C'est admis, puisque le montant reste incertain",
    "C'est admis si l'avocat de la société confirme l'incertitude", "C'est même obligatoire tant que le jugement n'est pas rendu"], 0,
   "L'annexe ne remplace une provision que si la sortie de ressources est improbable ou, cas rare, si son montant ne peut pas être estimé de façon suffisamment fiable. L'incertitude propre à toute estimation ne suffit pas.")
mc('msa3', 'III.4.14.3', 'hard', "À distinguer de la perte de capital (art. 725a CO), le « bilan déficitaire » auquel renvoie l'art. 653p CO désigne la situation dans laquelle",
   ["une perte a entamé le capital-actions, alors que les actifs couvrent encore entièrement les dettes", "les actifs nets ne couvrent plus la moitié du capital et des réserves légales protégées",
    "les dettes ne sont plus couvertes par les actifs", "la société ne peut plus payer ses dettes exigibles"], 0,
   "Bilan déficitaire : capital partiellement couvert, dettes entièrement couvertes (notion utile pour la réduction de capital). Perte de capital : moins de la moitié du capital et des réserves protégées ; surendettement : dettes non couvertes ; insolvabilité : incapacité de payer ce qui est exigible.", es=True)

# ═════════ III.5 — achèvement ═════════
mc('msa3', 'III.5.5.6', 'hard', "Une SA soumise au contrôle ordinaire n'a établi aucun rapport annuel ; le président se borne à commenter l'exercice oralement à l'AG. Quelle conséquence pour l'organe de révision ?",
   ["Il signale dans son rapport la violation de la loi (art. 961 CO)", "Aucune : le rapport annuel n'est pas un objet du contrôle", "Il émet une opinion avec réserve sur les comptes annuels", "Il refuse de recommander l'approbation des comptes"], 0,
   "Le rapport annuel n'est pas audité, mais il est obligatoire en contrôle ordinaire (art. 961 al. 3 CO) et doit être écrit : un exposé oral ne suffit pas. Lorsqu'il existe, l'auditeur le lit selon ISA-CH 720 pour repérer les contradictions avec les comptes.")
vf('msa3', 'III.5.5.7', 'hard', "Pour l'audit des comptes d'une filiale, le rapport de gestion de la société mère du groupe fait partie des autres informations au sens d'ISA-CH 720.", False,
   "Le rapport de gestion d'une autre entité du groupe n'est en principe pas une autre information pour la filiale. À l'inverse, pour les comptes consolidés, les autres informations des comptes individuels sont aussi des autres informations au niveau du groupe.")
mc('msa3', 'III.5.2', 'hard', "Selon la démarche usuelle décrite par le MSA pour évaluer les anomalies, que compare-t-on d'abord au seuil de signification pour les états financiers pris dans leur ensemble ?",
   ["Les anomalies non corrigées augmentées du seuil de signification pour les travaux", "Les anomalies non corrigées seules", "Le seuil de non-intervention multiplié par le nombre d'anomalies", "Les anomalies déjà corrigées par la direction"], 0,
   "Si ce total dépasse le seuil global, l'auditeur décide s'il faut des procédures supplémentaires ; ensuite seulement, il compare les anomalies non corrigées restantes au seuil global, en tenant compte de leur nature. Au-delà, opinion avec réserve ou défavorable.")

# ═════════ III.6 — existence du SCI ═════════
mc('msa3', 'III.6.5', 'hard', "Le SCI d'un groupe est documenté et appliqué, sauf dans une filiale importante où tout SCI documenté fait défaut. Quelle opinion sur l'existence du SCI ?",
   ["Existence confirmée avec réserve", "Existence non confirmée (opinion négative)", "Existence confirmée sans réserve, la lacune allant au seul rapport détaillé", "Impossibilité de se prononcer"], 0,
   "Réserve : le SCI existe en principe mais manque dans un domaine important (filiale ou succursale importante, processus essentiels non documentés). Opinion négative : SCI sans rapport avec les risques, pas de documentation écrite dans les domaines essentiels ou SCI non appliqué ; de simples lacunes n'empêchent pas la confirmation.")
vf('msa3', 'III.6.6', 'medium', "Une société acquise par le groupe doit entrer dans la sélection des composants examinés pour l'existence du SCI du groupe au plus tard l'exercice qui suit son acquisition.", True,
   "La sélection tient compte de l'évaluation des risques du CA de la mère, du poids des postes du composant et des processus importants pour le groupe (p. ex. la trésorerie). Les contrôles de consolidation et au niveau du groupe sont vérifiés par l'équipe du groupe, ceux des entités en général par les auditeurs des composants.")

# ═════════ III.7 — emploi du bénéfice ═════════
mc('msa3', 'III.7.1.4', 'hard', "Le CA propose un dividende en euros, alors que les comptes et le capital sont en francs. Comment éviter une distribution excessive due aux variations de change ?",
   ["En fixant un plafond en francs, converti au cours du jour de la décision de l'AG ; si la contre-valeur est plus basse, seul ce montant est versé", "En convertissant au cours de la date de clôture du bilan",
    "En convertissant au cours du jour du paiement effectif", "En constituant une réserve pour fluctuations égale au dividende"], 0,
   "L'obligation naît avec la décision de l'AG : la conversion se fait à cette date (un cours proche, p. ex. une moyenne de quelques jours avant l'AG, est admis en pratique). Si le capital est libellé dans la monnaie fonctionnelle (art. 621 al. 2 CO), tous les aspects liés au capital se calculent dans cette monnaie.")
mc('msa3', 'III.7.8.2', 'hard', "Des créances envers des sociétés du groupe, non conformes au principe de pleine concurrence, dépassent les réserves ouvertes, mais restent couvertes si l'on ajoute les réserves latentes nettes. Que conclut le MSA ?",
   ["Pas de violation de l'art. 680 al. 2 CO, mais aucun dividende tant que des réserves latentes suffisantes n'ont pas été dissoutes au préalable", "Violation de l'art. 680 al. 2 CO, avec paragraphe relatif à d'autres points obligatoire",
    "Aucune restriction : les réserves latentes permettent de verser le dividende proposé", "Le dividende est possible si l'actionnaire garantit les créances"], 0,
   "Ces créances bloquent d'abord les réserves ouvertes, seules déterminantes pour distribuer. Les réserves latentes nettes n'interviennent que dans l'appréciation finale de l'art. 680 al. 2 CO : si elles couvrent le solde, pas de violation, mais il faut les dissoudre avant toute distribution.")
vf('msa3', 'III.7.3', 'easy', "Une distribution prélevée sur le bénéfice de l'exercice en cours et décidée par une AG extraordinaire est un dividende extraordinaire.", False,
   "C'est un dividende intermédiaire (art. 675a CO), qui suppose des comptes intermédiaires. Le dividende extraordinaire est prélevé sur le bénéfice au bilan et les réserves libres issues du bénéfice, d'après les derniers comptes annuels approuvés (art. 675 et 698 al. 2 ch. 4 CO).")

# ═════════ III.8 — rapport, obligation de renseigner, art. 962 CO ═════════
mc('msa3', 'III.8.6.3', 'hard', "Une coopérative de 2'500 membres, soumise au seul contrôle restreint pour ses comptes selon le CO, établit en plus des états financiers selon Swiss GAAP RPC (art. 962 CO). Comment ces derniers sont-ils audités ?",
   ["Contrôle ordinaire par un expert-réviseur agréé, sans vérification de l'existence du SCI", "Contrôle restreint, comme les comptes établis selon le CO",
    "Contrôle ordinaire complet, y compris l'existence du SCI et l'emploi du bénéfice", "Examen succinct selon la NAS 910"], 0,
   "Art. 962a al. 3 CO : le contrôle ordinaire vise le respect intégral de la norme reconnue ; ni l'emploi du bénéfice ni l'existence du SCI ne sont vérifiés. L'expert agit en réviseur indépendant ; la société peut désigner un autre expert que son organe de révision.")
mc('msa3', 'III.8.6.1', 'medium', "Dans une SA non cotée, des états financiers supplémentaires selon une norme reconnue (art. 962 al. 2 CO) peuvent être exigés par des associés représentant ensemble au moins",
   ["20 % du capital social", "10 % du capital social", "un tiers des voix", "la majorité du capital"], 0,
   "Ont aussi ce droit 10 % des coopérateurs, 20 % des membres d'une association et tout associé qui répond personnellement des dettes ou doit des versements supplémentaires. L'obligation tombe si des comptes consolidés selon une norme reconnue sont établis (art. 962 al. 3 CO). Le seuil de 10 % est celui de l'opting-up.", es=True)
mc('msa3', 'III.8.5.3.4', 'medium', "À l'AG, le président demande à l'organe de révision s'il souhaite compléter son rapport. Quelle réponse le MSA recommande-t-il ?",
   ["Non, par principe, sauf si des événements survenus entre-temps exigent de modifier le rapport", "Oui : il doit toujours présenter oralement les points clés de son audit",
    "Il ne répond qu'avec l'accord préalable du conseil d'administration", "Il commente les faiblesses du SCI signalées dans le rapport détaillé"], 0,
   "L'organe de révision répond aux questions sur l'exécution et le résultat de son audit, sans expliquer son rapport en détail ; aucun fait absent du rapport ne doit être révélé en AG. Il ne parle spontanément qu'à titre exceptionnel (événements importants après la clôture, rapport mal reproduit, reproches graves), sans demander l'accord du CA.")

# ═════════ III.9 — rapport de rémunération ═════════
mc('msa3', 'III.9.3', 'hard', "Dans son rapport sur la vérification du rapport de rémunération d'une société cotée, l'organe de révision",
   ["ne formule aucune recommandation d'approbation, même si l'AG vote à titre consultatif", "recommande à l'AG d'approuver le rapport de rémunération",
    "ne recommande l'approbation qu'en cas de vote consultatif", "intègre son avis dans la recommandation d'approuver les comptes annuels"], 0,
   "Le CO ne soumet pas le rapport de rémunération à l'approbation de l'AG. L'organe remet un rapport séparé, à assurance positive, avec son avis, son indépendance et la personne qui a dirigé la vérification (art. 728b al. 2 CO par analogie), signé par celle-ci.", es=True)
vf('msa3', 'III.9.1.2', 'medium', "Un administrateur qui a quitté le conseil en cours d'exercice figure comme ancien membre dans le rapport de rémunération de cet exercice.", False,
   "Est membre actuel quiconque a exercé la fonction pendant une partie quelconque de l'exercice ; seuls ceux dont le mandat avait pris fin avant le début de l'exercice sont d'anciens membres. Pour les anciens membres, on publie les indemnités liées à leur ancienne fonction ainsi que les prêts et crédits hors conditions du marché.")
