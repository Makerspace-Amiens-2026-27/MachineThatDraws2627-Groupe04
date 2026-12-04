---
layout: default
nav_order: 7
title: Tests et résultats
---

# Tests et résultats

Cette page apporte la preuve que la machine répond au [cahier des charges](objectifs.md). Chaque critère a son protocole de test. Les résultats seront notés ici au fur et à mesure, **y compris les échecs**.

**État :** protocoles prêts, tests à réaliser sur le prototype (POC de fin de S1)
{: .seance-meta }

## Synthèse

| Critère du cahier des charges | Test | Attendu | Mesuré | Validé |
|---|---|---|---|---|
| Elle dessine automatiquement | [Tracé d'un fichier complet](#test-1) | Dessin terminé sans intervention | À mesurer | ⏳ |
| Elle suit un trajet programmé (précision) | [Carré de 100 mm](#test-2) | Écart à valider par l'équipe (proposition : ≤ 1 mm) | À mesurer | ⏳ |
| Le stylo se lève et s'abaisse correctement | [Pointillés](#test-3) | Aucune trace parasite entre les traits | À mesurer | ⏳ |
| Les dessins sont reproductibles | [Superposition](#test-4) | Les tracés se superposent | À mesurer | ⏳ |
| Fonctionnement fiable et sûr | [Arrêt d'urgence et fins de course](#test-5) | Arrêt immédiat, mise à zéro correcte | À mesurer | ⏳ |

✅ validé · ❌ non validé · ⏳ à réaliser

## Test 1 : tracé automatique
{: #test-1 }

**Méthode :** envoyer un dessin simple (texte et formes) avec Universal G-Code Sender, sans toucher à la machine pendant le tracé.

**Résultat :** à réaliser.

## Test 2 : précision
{: #test-2 }

**Méthode :** tracer un carré de 100 × 100 mm, puis mesurer les quatre côtés et les deux diagonales au réglet ou au pied à coulisse. La diagonale théorique vaut :

$$
d = 100\sqrt{2} \approx 141{,}4\ \text{mm}
$$

| Mesure | Théorique (mm) | Mesuré (mm) | Écart (mm) |
|---|---|---|---|
| Côté haut | 100 | | |
| Côté bas | 100 | | |
| Côté gauche | 100 | | |
| Côté droit | 100 | | |
| Diagonale 1 | 141,4 | | |
| Diagonale 2 | 141,4 | | |

Des côtés trop courts ou trop longs indiquent un mauvais réglage des pas par millimètre. Des diagonales différentes indiquent que les axes X et Y ne sont pas perpendiculaires.

## Test 3 : levée du stylo
{: #test-3 }

**Méthode :** tracer une ligne de 20 traits de 5 mm séparés par des espaces de 5 mm (stylo levé entre deux traits), puis vérifier à l'œil qu'aucune trace ne relie les traits.

**Résultat :** à réaliser.

## Test 4 : répétabilité
{: #test-4 }

**Méthode :** tracer 5 fois le même dessin sur la même feuille, sans la bouger et avec une mise à zéro avant chaque tracé. Mesurer le plus grand décalage entre les traits.

**Résultat :** à réaliser.

## Test 5 : sécurité
{: #test-5 }

**Méthode :**

1. Pendant un tracé, appuyer sur l'arrêt d'urgence : les moteurs doivent s'arrêter immédiatement.
2. Lancer la mise à zéro des axes : chaque axe doit s'arrêter sur sa fin de course, sans forcer.

**Résultat :** à réaliser.
