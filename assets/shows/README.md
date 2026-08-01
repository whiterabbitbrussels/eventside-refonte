# Visuels des spectacles

Deux façons de mettre les vraies photos dans la maquette.

## 1. Automatique (recommandé)

Depuis la racine du projet, **sans rien installer** — le script n'utilise que
Node :

```bash
node scripts/fetch-site-images.mjs        # ou : npm run fetch:images
```

Il parcourt eventside.be, télécharge toutes les images dans
`public/assets/site/`, les rattache aux spectacles et aux salles, et écrit le
manifeste `src/data/site-images.json`. Il affiche à la fin ce qu'il a trouvé
pour chaque spectacle. Ensuite : `npm install && npm run build`.

## 2. À la main

Déposez les fichiers **ici**, nommés d'après le spectacle. `.png` et `.jpg`
fonctionnent tous les deux :

| Fichier                                             | Spectacle             |
| --------------------------------------------------- | --------------------- |
| `abbey-road.png` / `.jpg`                            | Abbey Road            |
| `pilgrims.png` / `.jpg`                              | Pilgrims              |
| `this-is-tina.png` / `.jpg`                          | This is TINA!         |
| `hommage-france-gall.png` / `.jpg`                   | Hommage à France Gall |
| `easy-lover.png` / `.jpg`                            | Easy Lover            |
| `sttellla.png` / `.jpg`                              | Sttellla              |
| `thierry-lhermitte.png` / `.jpg`                     | Thierry Lhermitte     |

Format conseillé : paysage, au moins 1200 px de large.

## Ordre de repli

Géré par `src/components/Poster.jsx` : visuel rapatrié → fichier local `.png`
→ fichier local `.jpg` → URL du site actuel → tuile typographique. Une image
manquante ne casse jamais l'affichage.

Ces visuels alimentent les affiches, la galerie de la fiche spectacle **et les
vignettes du calendrier**.
