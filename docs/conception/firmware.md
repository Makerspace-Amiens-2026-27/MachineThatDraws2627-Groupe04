---
layout: default
title: Firmware
parent: Conception
nav_order: 3
---

# Firmware

Le firmware est le programme qui tourne sur l'ESP32 : il reçoit les instructions de tracé (G-code) et les transforme en mouvements des moteurs et du servomoteur.

**État :** en préparation · **Responsable :** Mattheo Gaillard · **Backup :** Maxime Beaugrand
{: .seance-meta }

## Principe

```mermaid
graph LR
    A["Ligne de G-code<br/>G1 X20 Y35"] --> B["Interpréteur"]
    B --> C["Planification<br/>du mouvement"]
    C --> D["Impulsions STEP / DIR<br/>vers les A4988"]
    B --> E["Commande du servo<br/>stylo haut / bas"]
    F["Arrêt d'urgence<br/>fins de course"] --> B
```

Le G-code est le langage standard des machines à commande numérique. Une machine à dessiner n'utilise qu'une petite partie des commandes :

| Commande | Effet sur la machine |
|---|---|
| `G0 X.. Y..` | Déplacement rapide, stylo levé |
| `G1 X.. Y.. F..` | Déplacement en ligne droite à la vitesse F, stylo baissé |
| `G21` / `G90` | Unités en millimètres / coordonnées absolues |
| `$H` | Mise à zéro des axes avec les fins de course (homing) |
| `M3 S..` / `M5` | Selon la configuration : baisser / lever le stylo |

## Choix du firmware

Le sujet de l'atelier s'appuie sur **GRBL**, avec une version modifiée (grbl-servo) qui pilote le stylo avec un servomoteur. GRBL classique est écrit pour les cartes Arduino à ATmega328P : il ne tourne pas sur un ESP32.

| Option | Avantages | Inconvénients |
|---|---|---|
| FluidNC (successeur de Grbl_ESP32) | Compatible G-code GRBL, gère un servomoteur pour le stylo, configuration par fichier | Prise en charge de l'ESP32-S3 à vérifier |
| Programme maison (PlatformIO) | Contrôle total, adapté exactement à la machine | Beaucoup plus long à écrire et à fiabiliser |
| grbl-servo sur Arduino UNO | Solution du tutoriel de l'atelier, éprouvée | Demande une autre carte que l'ESP32-S3 |

Notre ordre de préférence : tester d'abord une solution existante compatible GRBL, et n'écrire un programme maison que si aucune ne fonctionne sur notre carte.

## Réglages à faire

| Réglage | Valeur | Comment l'obtenir |
|---|---|---|
| Pas par millimètre (X, Y) | À calculer | 200 pas/tour × micro-pas ÷ (pas de courroie GT2 × nombre de dents de la poulie) |
| Vitesse et accélération max | À mesurer | Essais progressifs sans perte de pas |
| Course des axes | 210 × 297 mm minimum (A4) | Mesure sur la machine montée |
| Angles du servomoteur | À mesurer | Stylo haut sans frotter, stylo bas sans écraser la pointe |

Exemple : avec des moteurs à 200 pas par tour, 16 micro-pas, une courroie GT2 (pas de 2 mm) et une poulie de 20 dents, on obtient 200 × 16 ÷ (2 × 20) = 80 pas par millimètre.

## Environnement

- Éditeur : VS Code avec PlatformIO
- Carte : ESP32-S3 (`esp32-s3-devkitc-1`)
- Envoi du G-code : Universal G-Code Sender (UGS) par USB

[📁 Code du firmware]({{ site.gh_edit_repository }}/tree/main/project/firmware){: .btn }
