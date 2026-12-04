# Firmware

Le **firmware** est le code qui tourne sur la carte électronique de la machine : il reçoit le G-code et pilote les moteurs X et Y et le servomoteur du stylo. Choix et réglages : [page Firmware du site](https://makerspace-amiens-2026-27.github.io/MachineThatDraws2627-Groupe04/conception/firmware.html).
Il se développe avec **VSCode** et l'extension **PlatformIO**
(voir [Installation de VSCode et PlatformIO](https://doc.makerspace-amiens.fr/docs/tutorials/software/vscode-platformio/installation-vscode/)).

- **Carte cible :** ESP32-S3 (`esp32-s3-devkitc-1`) avec la carte contrôleur Machine That Draws (2 drivers A4988)
- **Bibliothèques :** listées dans `platformio.ini` (`lib_deps`), avec leur version

## Organisation

Un dossier par projet PlatformIO :

```text
firmware/
└── machine-that-draws/
    ├── platformio.ini    carte, framework, bibliothèques
    ├── src/
    │   └── main.cpp      programme principal
    ├── include/          fichiers .h
    └── lib/              bibliothèques écrites par l'équipe
```

Le dossier `.pio/` (fichiers de compilation) est ignoré par git : ne le commitez pas.

## Compiler et téléverser

1. Dans VSCode, ouvrez le dossier du projet PlatformIO (`File > Open Folder` sur
   `firmware/machine-that-draws/`), pas la racine du repo : sinon PlatformIO ne détecte pas le projet.
2. Branchez la carte en USB.
3. Dans la barre du bas : **✓** pour compiler, **→** pour téléverser, **🔌** pour ouvrir le moniteur série.
