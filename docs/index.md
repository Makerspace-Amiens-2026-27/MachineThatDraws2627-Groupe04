---
layout: home
nav_order: 1
title: Accueil
permalink: /
---

{% include hero.html titre="Traceur cartésien : la machine à dessiner du Groupe 04" texte="Une machine qui trace au vrai stylo, à partir d'un fichier de G-code, une image vectorielle sur une feuille A4." %}

Notre projet est une **machine à dessiner automatique** de type cartésien : elle trace sur une feuille de papier une image vectorielle avec un vrai stylo, à partir d'un fichier de G-code. Elle est destinée aux étudiants et aux makers du MakerSpace qui veulent obtenir un dessin « fait main » (hachures, couleurs, textes) sans savoir bien dessiner, ainsi qu'aux enseignants pour une démonstration de mécanique, d'électronique et de programmation.

Elle répond à un problème simple : les traceurs du commerce sont chers et fermés, alors que notre machine est abordable, modifiable et équipée d'un arrêt d'urgence, de fins de course et d'un écran de contrôle.

[Notre repo GitHub]({{ site.gh_edit_repository }}){: .btn .btn-primary .fs-5 .mb-4 .mb-md-0 .mr-2 }
[Notre projet sur Onshape](https://cad.onshape.com/documents/6fd3f4ae637bb1ff153c05d5/w/0a9df4f99a9ff77a84ce92ff/e/29787623243c0eac65221992){: .btn .fs-5 .mb-4 .mb-md-0 }

## Avancement du projet

{% include avancement.html %}

## Explorer la documentation

{% include home-sections.html %}

## L'équipe

| Membre | Domaines |
|---|---|
{% for m in site.data.equipe %}| {{ m.nom }} | {{ m.role }} |
{% endfor %}

Projet réalisé dans le cadre de l'atelier [Machines That Draws](https://doc.makerspace-amiens.fr/workshops/machines-that-draws/) du MakerSpace d'Amiens (UniLaSalle Amiens, 2026-2027).
