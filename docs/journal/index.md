---
layout: default
title: Journal de bord
nav_order: 8
has_children: true
has_toc: false
---

# Journal de bord

Chaque membre de l'équipe tient son propre journal : une page par séance de travail, avec ce qui a été fait, pourquoi, et ce qu'il reste à faire. Choisissez un membre pour parcourir ses séances.

{% include journal-membres.html %}

Les séances suivent toutes le même modèle (`docs/journal/_modele-seance.md`). Pour ajouter une séance, copiez ce modèle dans votre dossier, renommez-le avec la date (`AAAA-MM-JJ.md`) et remplissez l'en-tête : le `title` commence par la date et le `parent` reprend exactement le titre de votre page.
