---
layout: default
title: Carte principale
parent: Électronique
grand_parent: Conception
nav_order: 1
---

# Carte principale

## Rôle

La machine utilise deux cartes empilées : une **carte ESP32-S3** au format Arduino UNO (la carte violette) et, par-dessus, une **carte contrôleur** qui porte les drivers des moteurs (la carte rouge). Nous partons de la carte contrôleur conçue pour l'atelier Machine That Draws du MakerSpace.

![Assemblage des deux cartes sur OnShape](../mecanique/image.png)

## Caractéristiques de la carte contrôleur

| Élément | Caractéristique |
|---|---|
| Microcontrôleur | ESP32-S3 UNO (environnement `esp32-s3-devkitc-1` sous PlatformIO) |
| Drivers | 2 × A4988 StepStick, axes X et Y, courant réglable par Vref |
| Alimentation moteurs | Jack 12-24 V (VMOT) |
| Régulateur | R-78E5.0-1.0 (5 V pour l'ESP32 et le servomoteur) |
| Arrêt d'urgence | Bornier à vis 2 points |
| Fins de course | Connecteurs 3 broches (signal, GND, 3,3 V) |
| Écran | OLED 0,96" SSD1306 I2C (SDA = GPIO8, SCL = GPIO9) |
| Carte SD | Lecteur SD en SPI (fichiers en FAT32) |
| Format | Shield au format Arduino UNO, conçu sous KiCad |

Source : [Carte contrôleur Machine That Draws](https://doc.makerspace-amiens.fr/workshops/stepper-controller-board/), documentation du MakerSpace d'Amiens.

## Points à vérifier

- Le connecteur du servomoteur : la documentation de la carte prévoit son alimentation 5 V, mais il faut identifier la broche de commande (PWM) utilisée.
- Le nombre de fins de course câblées (une par axe pour la mise à zéro, ou deux par axe).
- La lecture de fichiers G-code depuis la carte SD, qui permettrait de dessiner sans ordinateur branché.

## Câblage

À compléter lors du montage : tableau des connexions (broche de l'ESP32, élément relié, rôle) et photo du câblage.
