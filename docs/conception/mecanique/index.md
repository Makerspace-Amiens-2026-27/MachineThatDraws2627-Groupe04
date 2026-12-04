---
layout: default
title: Mécanique
parent: Conception
nav_order: 1
has_children: true
---

# Mécanique

La structure est une machine **cartésienne** : un cadre, deux axes X et Y guidés indépendamment, des courroies GT2 entraînées par des moteurs NEMA 17, et un porte-stylo levé par un servomoteur. La conception se fait sur [OnShape](https://cad.onshape.com/documents/6fd3f4ae637bb1ff153c05d5/w/0a9df4f99a9ff77a84ce92ff/e/29787623243c0eac65221992).

## Implantation générale

![Croquis d'implantation de la machine vue de dessus](../../journal/MattheoGaillard/croquis-implantation.jpg)

Le cadre porte deux rails reliés par une traverse qui supporte le porte-stylo et son servomoteur. Les moteurs sont placés aux coins du cadre. Le bouton d'arrêt et toute l'électronique sont regroupés sur un côté, hors de la zone de dessin.

## Assemblage des cartes

Pour dessiner le support de l'électronique aux bonnes dimensions, les deux cartes ont été assemblées sur OnShape : la carte contrôleur (rouge, avec ses drivers) montée sur la carte ESP32-S3 (violette).

![Assemblage des cartes électroniques sur OnShape](image.png)

## Support de la carte

Une première pièce protège les cartes et les maintient à un point fixe de la machine. Voir la page [Boîtier de la carte](boitier.md).

![Premier support de la carte électronique](image-1.png)

## Pièces à concevoir

| Pièce | État |
|---|---|
| Boîtier de la carte électronique | Première version modélisée, couvercle à décider |
| Boîtier du bouton d'arrêt | À concevoir |
| Attaches de courroie sur les chariots | À concevoir |
| Plaque avec les noms gravée en acrylique | Optionnelle, si le temps et la place le permettent |

[📁 Fichiers de CAO]({{ site.gh_edit_repository }}/tree/main/project/mcad){: .btn }
