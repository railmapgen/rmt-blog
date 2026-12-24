---
title: Unifier la terminologie, affiner cinq langues et passer à huit langues dans la Boîte à outils de plans ferroviaires
date: 2026-12-24 00:00:00
lang: fr-FR
tags:
  - Boîte à outils de plans ferroviaires
  - Localisation
  - Mise à jour
---

Ces derniers temps, nous avons mené deux grands chantiers de localisation sur l'ensemble de la Boîte à outils de plans ferroviaires. Nous avons d'abord complété, unifié et affiné les cinq langues d'interface existantes (chinois simplifié, chinois traditionnel de Hong Kong, anglais, japonais et coréen) autour d'un glossaire public commun. Sur cette base, nous venons d'ajouter le français, l'espagnol et le russe dans toutes nos applications et sur le blog, portant la suite à huit langues.

<!-- more -->

---

## 1. Pourquoi commencer par unifier la terminologie et affiner cinq langues ?

À mesure que la Boîte à outils de plans ferroviaires s'est développée autour du portail principal, du Générateur de plans ferroviaires, du Dessinateur de plans ferroviaires, du Concepteur du dessinateur de plans ferroviaires, de la Galerie du dessinateur de plans ferroviaires, de la Palette, des Modèles du générateur de plans ferroviaires, de l'Annonceur ferroviaire, du Générateur de signalétique ferroviaire et du Blog, les traductions gérées séparément dans chaque dépôt avaient fini par diverger :

- **Dénominations incohérentes pour un même concept** : une même fonctionnalité pouvait porter des noms différents selon l'application ou la fenêtre, les lignes ferroviaires et les segments géométriques étaient parfois confondus, et les noms de produits alternaient entre anciens sigles (`RMG`, `RMP`) et noms complets ;
- **Manques et erreurs historiques** : les interfaces japonaise et coréenne comptaient encore des chaînes manquantes en anglais ainsi que quelques formulations littérales ou issues de traduction automatique ;
- **Clés dupliquées et obsolètes** : le vocabulaire de base était répété d'un dépôt à l'autre, tandis que des clés liées à d'anciennes fonctions restaient inutilisées.

Avant d'ajouter de nouvelles langues, nous avons assaini cette base sur l'ensemble des dépôts :

1. **Compléter les traductions japonaises et coréennes et nettoyer les clés inutilisées** : les textes manquants ont été ajoutés dans chaque application et les clés obsolètes supprimées.
2. **Publier un glossaire de localisation commun** : nous avons établi sur le Wiki GitHub le [Glossaire de localisation (Localization Glossary)](https://github.com/railmapgen/railmapgen.github.io/wiki/Localization-Glossary), ancré sur la sémantique du chinois simplifié pour séparer clairement les termes polysémiques.
3. **Développer les noms complets et centraliser le vocabulaire partagé** : les sigles bruts ont été remplacés par les noms complets localisés, et les termes communs ainsi que les noms de produits et d'abonnements ont été regroupés dans `@railmapgen/rmg-translate`.

Voici les grands principes et quelques exemples représentatifs pour les cinq langues existantes :

| Langue | Principes directeurs | Exemples représentatifs |
|---|---|---|
| Chinois simplifié (`zh-Hans`) | Point d'ancrage sémantique ; séparation des termes polysémiques selon le contexte | `Line` distingué entre ligne ferroviaire (`线路`), segment (`线段`), ligne de texte (`行`) et contour (`描边`) ; `Translate` distingué entre translation (`平移`) et traduction (`翻译`) ; `Style` entre style global (`风格`) et style local (`样式`) |
| Chinois traditionnel (`zh-Hant`, Hong Kong) | Usage courant de Hong Kong, distinction stricte « 綫 » / « 線 » et suppression des caractères simplifiés | « 綫 » pour le ferroviaire (`路綫`, `共綫`, `路綫圖`) et « 線 » pour la géométrie et la chronologie (`線段`, `時間線`) ; standardisation de `轉乘`, `產生器`, `月台`, `上載` et `闊度` |
| Japonais (`ja`) | Priorité aux kanjis tout en conservant les katakanas naturels ; retrait des calques chinois | Termes en kanjis harmonisés (`調色板`, `線分`, `描画領域`, `乗降場`) aux côtés de katakanas usuels (`ログイン`, `サイト`, `フィルター`) |
| Coréen (`ko`) | Préfixe produit `철도`, transcription officielle des villes chinoises et correction des contresens | Noms de villes normalisés (`상하이`, `베이징`, `광저우`) ; correction de `Dominant baseline` (`바셀린` remplacé par `기준선`) |
| Anglais (`en`) | Majuscule initiale de phrase (*Sentence case*), orthographe britannique de référence et noms complets | Cohérence de `colour`, `centre`, `grey` et remplacement des sigles bruts par les noms complets |

---

## 2. De cinq à huit langues : arrivée du français, de l'espagnol et du russe

Grâce à ce glossaire commun et au paquet partagé, l'ouverture à trois nouvelles langues européennes a pu suivre une méthode rigoureuse. Nous avons étendu le glossaire, `@railmapgen/rmg-translate`, le blog ainsi que les neuf applications destinées aux utilisateurs au français (`fr`), à l'espagnol (`es`) et au russe (`ru`).

Trois axes ont guidé ce déploiement :

- **Localisation complète des produits et abonnements** : la suite devient *Boîte à outils de plans ferroviaires* (français), *Kit de planos ferroviarios* (espagnol) et *Набор для схем линий* (russe). Les abonnements reprennent la signalisation ferroviaire : *Voie libre* / *Vía libre* / *Путь свободен* et *Arrêt et avance* / *Parada y avance* / *Остановка и следование*.
- **Respect des distinctions sémantiques** : les trois nouvelles langues conservent la même précision entre ligne ferroviaire et segment géométrique (*Ligne* / *Segment*, *Línea* / *Segmento*, *Линия* / *Сегмент*) ou entre translation de coordonnées et traduction linguistique.
- **Soigner le code et l'expérience au-delà des fichiers JSON** :
  - **Sélecteur de langue localisé et dynamique** : l'entrée du menu s'adapte désormais à la langue active (`语言` / `語言` / `Language` / `言語` / `언어` / `Langue` / `Idioma` / `Язык`) et les applications lisent dynamiquement la liste des langues depuis `@railmapgen/rmg-translate` ;
  - **Formats régionaux et documentation** : ajout des locales `date-fns` dans la Palette et les Modèles du générateur de plans ferroviaires, adaptation du format de date européen/russe et du tri localisé dans le Dessinateur de plans ferroviaires, et rédaction des tutoriels complets en français, espagnol et russe dans le Générateur de signalétique ferroviaire ;
  - **Audit transversal de qualité** : vérification des milliers de clés sur les neuf applications pour garantir la parité des clés, l'intégrité des variables (`{{var}}` et balises enrichies), la cohérence des points de suspension (`...` / `…`), ainsi que les accords grammaticaux en français et les déclinaisons en russe.

Aperçu global du déploiement en huit langues :

| Composant / Application | Périmètre de mise à jour | Points marquants |
|---|---|---|
| Paquet partagé (`@railmapgen/rmg-translate` 3.6.0) | Vocabulaire de base, métadonnées linguistiques et noms complets en 8 langues | Source unique permettant des listes de langues dynamiques |
| Portail principal (`railmapgen.github.io`) | Interface et navigation en français, espagnol et russe | Sélecteur de langue localisé pour le compte, les abonnements et les paramètres globaux |
| Applications de création (Générateur, Dessinateur, Concepteur) | Traduction complète de 260 / 1 088 / 701 clés dans les trois nouvelles langues | Tri localisé, solutions de repli des outils et dates européennes/russes dans le Dessinateur |
| Outils complémentaires et bibliothèques (Palette, Modèles, Galerie, Annonceur, Signalétique) | Prise en charge complète de l'interface en 8 langues | Locales `date-fns` pour Palette et Modèles ; menus dynamiques ; tutoriels en 3 langues pour la Signalétique |
| Blog et glossaire (`rmt-blog` et Wiki GitHub) | Ajout du français, de l'espagnol et du russe sur le blog ; glossaire étendu à 8 langues | Référence commune pour les prochains articles et les contributions |

---

## 3. Ce qui est couvert (et ce qui ne l'est pas)

Pour clarifier le périmètre de cette mise à jour :

- **Couvert** : toutes les interfaces utilisateur, panneaux de paramètres, boîtes de dialogue, tutoriels du Générateur de signalétique ferroviaire, vocabulaire partagé et articles du blog.
- **Hors périmètre** : les noms des œuvres soumises dans la Galerie du dessinateur de plans ferroviaires, les catalogues de villes et de lignes de la Palette et des Modèles, les voix de synthèse de l'Annonceur ferroviaire, ainsi que le contenu propre aux styles de signalétique de chaque ville. Ces données régionales conservent leur structure actuelle.

---

## 4. Aidez-nous à améliorer encore les traductions

Le vocabulaire ferroviaire et graphique comporte de nombreuses nuances locales. Le glossaire complet en huit langues est ouvert à tous sur le Wiki GitHub :

[Glossaire de localisation de la Boîte à outils de plans ferroviaires](https://github.com/railmapgen/railmapgen.github.io/wiki/Localization-Glossary)

Si vous repérez une formulation maladroite, une ambiguïté ou un terme ferroviaire plus naturel dans votre langue, n'hésitez pas à ouvrir une issue ou une pull request dans le dépôt concerné. Merci à toute la communauté pour son soutien et bonnes créations !
