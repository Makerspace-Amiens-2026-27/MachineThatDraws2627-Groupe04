# Électronique

La machine utilise la **carte contrôleur Machine That Draws** du MakerSpace (2 drivers A4988, connecteurs pour l'arrêt d'urgence, les fins de course et l'écran OLED), montée sur une carte **ESP32-S3** au format Arduino UNO.
Détails : [page Carte principale du site](https://makerspace-amiens-2026-27.github.io/MachineThatDraws2627-Groupe04/conception/electronique/carte-principale.html)
et [documentation de la carte](https://doc.makerspace-amiens.fr/workshops/stepper-controller-board/).

| Carte | Rôle |
|---|---|
| ESP32-S3 (format UNO) | Microcontrôleur : reçoit le G-code, génère les mouvements |
| Carte contrôleur Machine That Draws | Drivers des moteurs X et Y, alimentation 5 V, connecteurs |

Si l'équipe modifie ou conçoit une carte, mettre ici un dossier par projet KiCad
(`.kicad_pro`, `.kicad_sch`, `.kicad_pcb`) et copier les fichiers `.kicad_sch` et `.kicad_pcb`
dans `docs/assets/kicad/` pour les afficher sur le site.
