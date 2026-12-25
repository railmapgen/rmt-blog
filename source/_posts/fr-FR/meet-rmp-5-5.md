---
title: Découvrez Dessinateur de plans ferroviaires 5.5 !
date: 2026-06-16 00:00:00
lang: fr-FR
tags:
  - Dessinateur de plans ferroviaires
  - Mise à jour
---

Dessinateur de plans ferroviaires 5.5 est arrivé ! Cette mise à jour met l'accent sur un tracé de ligne plus libre, une composition de styles plus souple, des outils favoris, des attributs spécifiques réutilisables ainsi qu'une nouvelle série de badges de ligne et de styles régionaux, pour rendre l'édition de plans complexes encore plus fluide.

<!-- more -->

---

## 🧭 Segments à angle arbitraire

Le nouveau « Chemin à angle arbitraire » vous permet de définir séparément les angles de départ et d'arrivée, puis d'ajuster les décalages de début/fin et les coins arrondis. Il est idéal pour tracer des courbes qui ne sont pas limitées à 45°, 90° ou à d'autres directions fixes, afin que les tracés suivent plus fidèlement la forme du plan de référence.

<video src="/rmt-blog/images/rmp-5-5/ray-guided-line.mp4" autoplay loop muted playsinline style="max-width: 100%;"></video>

---

## 🧱 Style de segment générique

Le nouveau « Style générique » vous permet de composer un style de segment à partir de plusieurs calques superposés. Chaque calque peut avoir sa propre couleur, largeur, opacité, forme d'extrémité, longueur de tiret et longueur d'espacement. Les calques peuvent également être copiés, réordonnés ou retirés, ce qui facilite la création de lignes spéciales, de lignes de légende ou de schémas visuels temporaires.

<video src="/rmt-blog/images/rmp-5-5/generic-line-style.mp4" autoplay loop muted playsinline style="max-width: 100%;"></video>

---

## ⭐ Outils favoris

Le panneau d'outils de gauche prend désormais en charge les favoris. Les styles de segment, stations et nœuds divers fréquemment utilisés peuvent être ajoutés aux favoris, puis filtrés avec « Afficher uniquement les favoris » pour gagner du temps dans les longues listes.

<video src="/rmt-blog/images/rmp-5-5/favorite-tools.mp4" autoplay loop muted playsinline style="max-width: 100%;"></video>

---

## 🎛️ Icônes d'aperçu des styles de segment

La liste des styles de segment affiche désormais des icônes d'aperçu générées à partir des styles réels. Avant même de choisir un style, vous voyez déjà son rendu visuel, ce qui est particulièrement utile pour les réseaux riches en styles comme Londres, JR East, MTR et les chemins de fer interurbains.

![Icônes d'aperçu des styles de segment](/rmt-blog/images/rmp-5-5/line-style-icons.png)

---

## 📋 Copier et coller les attributs spécifiques

Le menu contextuel inclut désormais « Copier les attributs spécifiques » et « Coller les attributs spécifiques ». Entre des stations de même type, des nœuds divers de même type ou des segments utilisant le même style, vous pouvez réutiliser uniquement les attributs spécifiques sans modifier les noms, positions ni autres informations de base.

<video src="/rmt-blog/images/rmp-5-5/copy-paste-specific-attrs.mp4" autoplay loop muted playsinline style="max-width: 100%;"></video>

---

## 🔗 Sélectionner les segments connectés de même style

Double-cliquez sur un segment pour sélectionner tous les segments connectés partageant le même style. Lorsque vous devez ajuster le style, l'ordre des calques ou les attributs d'une section continue, vous n'avez plus besoin de sélectionner les segments un par un.

<video src="/rmt-blog/images/rmp-5-5/select-connected-lines.mp4" autoplay loop muted playsinline style="max-width: 100%;"></video>

---

## 🚅 Style Shinkansen

Le nouveau style JR East Shinkansen trace les lignes avec des flèches directionnelles. Il prend en charge les types de chemins courants et peut être utilisé avec les décorations de terminus.

![Style Shinkansen](/rmt-blog/images/rmp-5-5/shinkansen.png)

---

## 🚉 Décorations de terminus JR East

Le style JR East monochrome et le style JR East monochrome à motif hachuré prennent désormais en charge les paramètres de décoration de terminus. Vous pouvez choisir des mentions telles que « Terminus » ou « Autre section de ligne », et indiquer si la décoration apparaît au début ou à la fin du segment.

![Décoration de terminus JR East 1](/rmt-blog/images/rmp-5-5/jr-east-terminal-decoration-1.png)

![Décoration de terminus JR East 2](/rmt-blog/images/rmp-5-5/jr-east-terminal-decoration-2.png)

---

## 🚇 Badge de ligne du métro de Londres

Le nouveau nœud de badge de ligne du métro de Londres prend en charge les badges de ligne classiques et les badges de marche à pied. Les badges peuvent inclure un nom de ligne, une destination à pied et une distance, et plusieurs éléments peuvent être empilés pour les notes et correspondances de style londonien.

![Badge de ligne du métro de Londres](/rmt-blog/images/rmp-5-5/london-tube-line-badge.png)

---

## 🏙️ Badges du transport ferroviaire de Wuhan

Le nœud de badge de ligne du transport ferroviaire de Wuhan a été ajouté, et les stations de correspondance de Wuhan prennent désormais en charge des icônes pour trois lignes ou plus ainsi que des informations de correspondance modifiables. Les plans de style Wuhan peuvent désormais présenter plus complètement les numéros de ligne et les symboles de correspondance.

![Badges du transport ferroviaire de Wuhan](/rmt-blog/images/rmp-5-5/wuhan-rt-badges.png)

---

## 🚏 Icônes d'équipements de Shenzhen

De nouvelles icônes d'équipements de Shenzhen sont disponibles pour les gares ferroviaires, le chemin de fer interurbain, les ferries, les tramways et les aéroports, facilitant l'affichage des correspondances sur les plans liés à Shenzhen.

![Icônes d'équipements de Shenzhen](/rmt-blog/images/rmp-5-5/shenzhen-facilities.png)

---

## ✨ Autres améliorations

- La structure de données et la logique de calcul des chemins de segment ont été refactorisées, rendant les décalages, contours et coins arrondis plus stables.
- Il est désormais possible de créer des stations avec un nom vide, pratique pour remplir les noms plus tard ou esquisser un plan sans noms de station.
- Les noms de station peuvent désormais être déplacés directement par glisser-déposer vers une position personnalisée.
- La saisie des coordonnées de nœud est plus robuste, et les valeurs invalides ne sont plus écrites directement dans le projet.
- Les icônes d'équipements de Shanghai 2024 ont été mises à jour.
- Le style Guangdong Intercity Railway dispose désormais d'une option de couleur grise.
- Les badges de ligne du métro de Guangzhou prennent désormais en charge le cadre de ligne de style APM.
- Les icônes de correspondance du métro de Pékin ont été mises à jour et repositionnées.
- Les stations de correspondance du métro de Changsha disposent désormais d'une option d'inversion de couleur, avec des corrections de positionnement du nom de station.
- Le déplacement du canevas, le zoom, le glisser-déposer des nœuds, les lignes de grille et la mise en surbrillance des éléments sélectionnés ont été améliorés, avec des interactions pavé tactile et mobile plus fluides.
- Le nettoyage lors de l'exportation d'images et de SVG ainsi que la compatibilité Safari ont été améliorés, avec des correctifs pour l'exportation de canevas vide, les options d'attribution et certains chemins SVG particuliers.
