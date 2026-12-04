---
layout: default
title: Software
parent: Conception
nav_order: 4
---

# Software

Côté ordinateur, le logiciel sert à transformer un dessin en G-code puis à l'envoyer à la machine.

**État :** à venir (prévu au S2 pour les tracés de la Journée des Projets)
{: .seance-meta }

## Chaîne de génération des tracés

```mermaid
graph LR
    A["Dessin<br/>Inkscape ou Processing"] --> B["Fichier SVG<br/>(tracés vectoriels)"]
    B --> C["Conversion en G-code"]
    C --> D["Universal G-Code Sender"]
    D -->|USB| E["Machine"]
```

| Étape | Outil | Rôle |
|---|---|---|
| Créer le dessin | [Inkscape](https://inkscape.org/fr/) ou [Processing](https://processing.org) | Dessin vectoriel, ou dessin génératif programmé |
| Lire les tracés | Bibliothèque [Geomerative](https://github.com/Makerspace-Amiens/geomerative) (Processing) | Récupérer les contours d'un SVG ou d'un texte |
| Générer le G-code | [Processing to GCode](https://github.com/sighack/processing-boilerplate) | Convertir les tracés en commandes `G0` / `G1` et levées de stylo |
| Envoyer à la machine | [Universal G-Code Sender](https://github.com/winder/Universal-G-Code-Sender) | Envoyer le fichier ligne par ligne, suivre le tracé |

## Communication avec la carte

Le G-code est envoyé par **USB (port série)** : le logiciel d'envoi transmet une ligne, attend la réponse `ok` de la carte, puis envoie la suivante. Cela évite de saturer la mémoire de la carte pendant un long dessin.

[📁 Code du software]({{ site.gh_edit_repository }}/tree/main/project/software){: .btn }
