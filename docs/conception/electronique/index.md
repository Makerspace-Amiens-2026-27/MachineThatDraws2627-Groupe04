---
layout: default
title: Électronique
parent: Conception
nav_order: 2
has_children: true
---

# Électronique

L'électronique pilote les deux moteurs pas à pas des axes X et Y, le servomoteur qui lève le stylo, et gère les éléments de sécurité (arrêt d'urgence, fins de course) et l'écran.

## Architecture

```mermaid
graph LR
    Alim["Alimentation<br/>12-24 V continu"] -->|VMOT| Drivers["Drivers A4988<br/>X et Y"]
    Alim --> Reg["Régulateur 5 V"]
    Reg --> ESP["ESP32-S3"]
    Reg --> Servo["Servomoteur<br/>levée du stylo"]
    ESP -->|STEP / DIR| Drivers
    Drivers --> MX["NEMA 17 axe X"]
    Drivers --> MY["NEMA 17 axe Y"]
    ESP -->|PWM| Servo
    AU["Arrêt d'urgence"] --> ESP
    FC["Fins de course"] --> ESP
    ESP -->|I2C| OLED["Écran OLED"]
```

| Élément | Choix | Rôle |
|---|---|---|
| Microcontrôleur | ESP32-S3 (format Arduino UNO) | Reçoit le G-code et génère les mouvements |
| Drivers moteurs | 2 × A4988 (StepStick) | Alimentent les bobines des moteurs pas à pas |
| Moteurs | 2 × NEMA 17 | Déplacement sur les axes X et Y |
| Levée du stylo | Servomoteur | Monte et descend le stylo (axe Z) |
| Sécurité | Bouton d'arrêt d'urgence, fins de course | Arrêt immédiat, mise à zéro des axes |
| Affichage | Écran OLED 0,96" I2C | État de la machine |

Les cartes sont détaillées sur la page [Carte principale](carte-principale.md).

## Alimentation

| Rail | Source | Alimente |
|---|---|---|
| 12-24 V (VMOT) | Bloc secteur externe | Moteurs, via les drivers A4988 |
| 5 V | Régulateur sur la carte | ESP32 et servomoteur |
| 3,3 V | Régulateur de la carte ESP32 | Logique, capteurs, écran |

{: .note }
> Le courant des moteurs se règle sur chaque driver A4988 avec la tension de référence (Vref). À mesurer et noter ici lors du réglage, avec le courant nominal des moteurs NEMA 17 utilisés.

[📁 Fichiers électroniques]({{ site.gh_edit_repository }}/tree/main/project/ecad){: .btn }
