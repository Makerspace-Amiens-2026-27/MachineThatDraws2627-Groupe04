# Fichiers du projet

Ce dossier contient toutes les **sources** du projet. Ce qui s'affiche sur le site
(images, modèle 3D `.glb`, copie des fichiers KiCad) va dans `docs/assets/`.

| Dossier | Contenu |
|---|---|
| [`mcad/`](mcad/) | Conception mécanique : exports STEP, fichiers d'impression 3D et de découpe laser |
| [`ecad/`](ecad/) | Électronique : cartes utilisées et câblage |
| [`firmware/`](firmware/) | Code embarqué de l'ESP32-S3 |
| [`software/`](software/) | Génération des tracés et envoi du G-code depuis l'ordinateur |

**Noms de fichiers :** pas d'espaces ni d'accents (`support-moteur.step`, pas
`Support Moteur.step`), ils cassent les liens du site.
