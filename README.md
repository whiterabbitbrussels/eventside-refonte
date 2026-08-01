# Eventside — refonte

Maquette de présentation pour la refonte d'[eventside.be](https://eventside.be) :
producteur et billetterie officielle de concerts, spectacles et tournées en
Belgique et dans le Nord de la France.

Dark editorial, décor animé plein écran, et une navigation où chaque section
traverse l'espace au scroll — arrivée du bas et du lointain, passage plein cadre
au centre, éloignement vers le haut.

**Trois pages, bilingues FR/EN**

| Route | Page |
| --- | --- |
| `/` | Accueil — chiffres animés, un panneau par spectacle, mission, salles |
| `/spectacle/:slug` | Fiche spectacle — affiche, galerie, dates & billetterie |
| `/salles` | Salles — une par panneau, avec sa programmation |

## Démarrer

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # -> dist/
```

## Mise en ligne

Le workflow `.github/workflows/deploy.yml` publie la maquette sur GitHub Pages à
chaque push. À activer une fois : **Settings → Pages → Source : GitHub Actions**.
L'URL sera `https://<compte>.github.io/<repo>/`.

Pour Vercel, `vercel.json` est déjà configuré : `npx vercel --prod`.

## Les vraies photos du site actuel

```bash
node scripts/fetch-site-images.mjs
```

Aucune dépendance à installer. Le script parcourt eventside.be, télécharge les
images, les rattache aux spectacles et aux salles, et écrit le manifeste que
l'application lit au build. À lancer **avant** le déploiement.

Sans lui, la maquette charge les images en direct depuis eventside.be, et
retombe sur des affiches typographiques si elles ne répondent pas.

## ⚠️ Ce qui est de la démonstration

Les titres, sous-titres, salles et villes viennent du catalogue réel. En
revanche **les dates, heures, statuts de billetterie et capacités sont
inventés** pour remplir la maquette (repère `DEMO_DATA` dans `src/data/site.js`),
et la vidéo de fond appartient au template de référence : à remplacer par une
captation Eventside.

Le bouton « Billets » n'est relié à aucune billetterie.

## Documentation

- [`MOCKUP.md`](MOCKUP.md) — le détail : moteur d'animation, décor, cascade des
  images, structure du code, deux cibles de build.
- [`docs/HANDOFF-claude-design.md`](docs/HANDOFF-claude-design.md) — le bundle
  d'origine exporté depuis Claude Design.
- `project/` — les prototypes `.dc.html` de la phase design (non utilisés à
  l'exécution).
