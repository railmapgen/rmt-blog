---
title: Utiliser des agents IA pour accélérer la revue des ressources de la Galerie du dessinateur de plans ferroviaires
date: 2026-06-07 00:00:00
lang: fr-FR
tags:
  - Dessinateur de plans ferroviaires
  - Galerie
  - IA
---

La Galerie du dessinateur de plans ferroviaires continue de grandir grâce au soutien de chaque contributeur. Les nouvelles villes, les nouvelles lignes et les œuvres mises à jour enrichissent la bibliothèque de ressources et aident davantage d'utilisateurs à démarrer leurs créations à partir de modèles existants.

<!-- more -->

La revue des ressources a toutefois toujours demandé beaucoup de temps et d'attention. Une soumission ne peut pas être fusionnée simplement parce qu'elle semble suffisamment proche. Elle doit être vérifiée par rapport au plan officiel du réseau, y compris les noms de station, les orthographes anglaises, les directions de ligne, l'état d'ouverture et la fiabilité des liens de référence. Parfois, plusieurs tickets de mise à jour pour une même ville doivent également être examinés dans l'ordre chronologique. Le temps des mainteneurs étant limité, de nombreuses soumissions ne pouvaient pas être examinées immédiatement et s'accumulaient peu à peu.

Récemment, les agents IA étant devenus plus performants, nous avons adopté une nouvelle méthode pour gérer ce travail. Nous avons formalisé une procédure opérationnelle standard (SOP) de revue des ressources pour la Galerie du dessinateur de plans ferroviaires, et commencé à faire appel à des agents IA selon ce processus : constituer la file d'attente par ville, rassembler les tickets, pull requests, liens de référence et plans mis à jour, les comparer aux plans officiels, repérer les écarts vérifiables et rédiger les conclusions et réponses de revue.

Cela n'abaisse pas le niveau d'exigence et ne contourne pas la validation humaine. La valeur des agents IA réside dans leur capacité à effectuer de manière plus régulière des vérifications répétitives, détaillées et faciles à manquer. Chaque conclusion doit pointer, autant que possible, une ligne, une section, un nom de station ou un problème de référence précis. Les actions finales telles que fusionner, fermer ou supprimer des branches n'ont lieu qu'après confirmation explicite conformément à la procédure opérationnelle standard.

Voici les statistiques récentes des soumissions de ressources examinées avec l'aide d'agents IA.

![Aperçu de la revue des ressources de la Galerie du dessinateur de plans ferroviaires](/rmt-blog/images/rmp-gallery-review-2026/rmp-gallery-ai-gent-summary.en-US.png)

Les statistiques couvrent la période du 1er mai 2026 au 7 juin 2026 et n'incluent que les tickets de soumission de ressources intitulés `Resources: New work of <city>` ou `Resources: Update work of <city>`. Les tickets de don sont exclus. Le nombre de tickets représente les soumissions d'œuvres traitées, tandis que le nombre de pull requests représente les artefacts générés par robot traités durant le processus ; les deux chiffres ne doivent pas être additionnés.

Sur cette période, 101 tickets de ressources ont été traités : 74 mises à jour de ressources existantes et 27 nouvelles soumissions. Il y a également eu 112 pull requests associées, dont 28 fusionnées et 84 fermées ou non fusionnées. Le nombre de pull requests dépasse celui des tickets car certaines chaînes de revue impliquent de reconstruire les artefacts du robot, de traiter des doublons ou de fermer des pull requests après échec de la revue.

![Résultats de revue des pull requests](/rmt-blog/images/rmp-gallery-review-2026/rmp-gallery-ai-gent-pull-request-outcomes.en-US.png)

Le graphique des pull requests est présenté séparément car il décrit les artefacts générés par robot, et non des soumissions de ressources supplémentaires.

![Volume hebdomadaire de revue](/rmt-blog/images/rmp-gallery-review-2026/rmp-gallery-ai-gent-weekly.en-US.png)

La majeure partie du travail s'est concentrée de fin mai à début juin. La semaine la plus chargée a été celle du 18 au 24 mai, avec 43 tickets de ressources fermés et 51 pull requests traitées.

![Résultats de revue des tickets](/rmt-blog/images/rmp-gallery-review-2026/rmp-gallery-ai-gent-issue-outcomes.en-US.png)

Parmi les 101 tickets de ressources, 28 ont été validés ou fusionnés, 49 ont nécessité des corrections de la part des contributeurs, 13 ont été fermés car une meilleure version existait déjà, 5 étaient des doublons et un petit nombre présentait un contenu ou un format invalide.

« Corrections nécessaires » constitue le groupe le plus important. En examinant ces tickets de plus près, la plupart des refus provenaient d'erreurs de détail vérifiables plutôt que de préférences subjectives.

![Principales raisons de fermeture des tickets nécessitant des corrections](/rmt-blog/images/rmp-gallery-review-2026/rmp-gallery-ai-gent-need-fixing-primary-reasons.en-US.png)

Lorsqu'une raison principale de fermeture est attribuée à chaque ticket nécessitant des corrections, les problèmes textuels — noms de station, noms anglais et numérotation — représentent la plus grande part. Les exemples courants incluent les fautes de frappe dans les noms de station, les noms anglais non conformes aux plans officiels et les numéros de ligne ou textes de légende erronés.

La deuxième catégorie concerne les liens de référence invalides ou hors périmètre. Certaines soumissions utilisaient des plans non officiels, des pages maintenues individuellement ou des liens ne couvrant pas la mise à jour soumise. Pour les ressources de la galerie, les références doivent être suffisamment fiables pour vérifier la conformité de l'œuvre avec les informations officielles.

Ces données rappellent aussi que la soumission la plus utile n'est pas simplement celle qui « ressemble davantage », mais celle qui explique clairement ce qui a changé et s'appuie sur des sources fiables pour le prouver. Les détails tels que les noms de station, les orthographes anglaises, les numéros de ligne, l'état non ouvert et les étiquettes de correspondance sont souvent les points les plus susceptibles de nécessiter des corrections.

![Villes présentant la plus forte activité de revue](/rmt-blog/images/rmp-gallery-review-2026/rmp-gallery-ai-gent-top-cities.en-US.png)

Les villes ayant concentré le plus d'activité de revue incluaient Chongqing, Guangdong Intercity, Hangzhou, Jinan, Dubaï, Kaohsiung, Guangzhou, Jinhua-Yiwu-Dongyang, Shenzhen et Paris. Certaines villes ont reçu plusieurs tickets de mise à jour en peu de temps, rendant la revue par file d'attente particulièrement importante pour éviter que les soumissions d'une même ville ne s'écrasent ou ne se dupliquent.

Si vous prévoyez de soumettre une nouvelle ressource ou de mettre à jour une ressource existante pour la Galerie du dessinateur de plans ferroviaires, veuillez d'abord consulter la procédure opérationnelle standard (en chinois) :

[Procédure opérationnelle standard de revue et de traitement des tickets de mise à jour de ressources](https://github.com/railmapgen/rmp-gallery/blob/main/docs/resources-issue-review-sop-zh.md)

Ce document explique quels tickets sont couverts, comment les files d'attente par ville sont gérées, quels cas peuvent être validés, lesquels nécessitent des corrections, quand les artefacts du robot doivent être reconstruits et comment les réponses et étiquettes de revue sont utilisées. Comprendre ce processus aide chacun à soumettre plus efficacement et à réduire les refus dus à des références, détails de station ou périmètres de mise à jour peu clairs.

Merci pour votre soutien à la Galerie du dessinateur de plans ferroviaires. Grâce à une procédure opérationnelle standard plus claire et à l'assistance des agents IA, nous espérons maintenir la qualité des revues tout en résorbant plus rapidement le retard et en acceptant davantage d'œuvres fiables et de grande qualité.
