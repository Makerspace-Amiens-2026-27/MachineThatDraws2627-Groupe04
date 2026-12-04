---
layout: default
title: Boîtier de la carte
parent: Mécanique
grand_parent: Conception
nav_order: 1
---

# Boîtier de la carte

## Rôle

Le boîtier protège les deux cartes électroniques (ESP32-S3 et carte contrôleur) et les maintient à un endroit fixe de la machine, à l'écart de la zone de dessin. Il répond au critère de sécurité du cahier des charges (« aucun danger pour l'utilisateur ») en gardant l'électronique hors de portée pendant le tracé.

## Conception

![Première version du boîtier sur OnShape](image-1.png)

Première version modélisée sur OnShape à partir de l'assemblage des cartes :

- un bac aux dimensions des cartes empilées ;
- quatre pattes percées pour visser le boîtier sur le cadre ;
- une ouverture ronde sur une face et un côté ouvert, pour l'accès aux connecteurs et le passage des câbles.

## Questions ouvertes

- Faut-il un couvercle ? Il protégerait mieux les cartes, mais les drivers A4988 chauffent et doivent rester ventilés.
- Les ouvertures laissent-elles passer tous les câbles : moteurs X et Y, servomoteur, fins de course, arrêt d'urgence, alimentation et USB ?

## Fabrication

Impression 3D prévue. Les réglages (matériau, remplissage, temps d'impression) seront notés ici après l'impression. Les fichiers sont dans le dépôt :
[impression 3D]({{ site.gh_edit_repository }}/tree/main/project/mcad/3d-print).
