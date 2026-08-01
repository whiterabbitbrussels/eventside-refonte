# Eventside — refonte 3D / parallaxe (maquette client)

Implémentation de la direction **2a « Depth Reveal »** retenue dans Claude Design :
dark editorial, chaque section émerge en profondeur au scroll, navigation par
points latéraux, bilingue FR/EN, contenu réel du catalogue Eventside.

## Démarrer

```bash
npm install
npm run dev               # http://localhost:5173
npm run build             # -> dist/              (pour un hébergeur : Vercel, Netlify, OVH…)
npm run preview           # sert dist/ en local
npm run build:standalone  # -> dist-standalone/   (un seul fichier, double-clic)
```

Deux cibles de build, volontairement :

- **`dist/`** — build classique (JS/CSS séparés, cache propre). À déposer sur un
  hébergeur statique. `base: './'` + routage par hash ⇒ aucune règle de
  réécriture serveur à configurer.
- **`dist-standalone/index.html`** — tout inliné dans un seul fichier HTML,
  qui s'ouvre **par double-clic** (`file://`) et se transmet par mail.
  Nécessaire parce qu'un `<script type="module">` externe est bloqué par CORS
  en `file://` : le build classique, lui, ne s'ouvre pas hors serveur.

Dans les deux cas les photos viennent d'`eventside.be` : prévoir une connexion,
ou embarquer les visuels (voir « Photos »).

## Mise en ligne (GitHub Pages, sans ligne de commande)

`.github/workflows/deploy.yml` construit et publie la maquette à chaque push.
Une seule chose à activer, une fois : **Settings → Pages → Source : GitHub
Actions**. L'URL publique apparaît ensuite dans l'onglet Actions, sous la forme
`https://<compte>.github.io/<repo>/`.

Le sous-chemin `/repo/` ne pose aucun problème : `base: './'` et le routage par
hash rendent tous les chemins relatifs — vérifié au navigateur en servant
`dist/` depuis un sous-dossier.

## Mise en ligne (Vercel)

Depuis la racine du projet, sur une machine connectée :

```bash
node scripts/fetch-site-images.mjs   # d'abord, si vous voulez les photos embarquées
npx vercel                           # aperçu, avec connexion au premier lancement
npx vercel --prod                    # URL définitive à envoyer au client
```

`vercel.json` fixe déjà le framework, la commande de build, le dossier de
sortie et le cache des assets : rien à configurer dans l'interface.

L'ordre compte : Vercel exécute `npm run build` sur ses serveurs, pas le script
d'aspiration. Les visuels doivent donc être déjà présents dans
`public/assets/` au moment du déploiement, sinon la maquette ira les chercher
en direct sur eventside.be (ça fonctionne, mais vous dépendez du site actuel).

Sans ligne de commande : `npm run build`, puis glisser le dossier `dist/` sur
[app.netlify.com/drop](https://app.netlify.com/drop).

## Les trois pages

| Route                    | Page             | Contenu                                                                                             |
| ------------------------ | ---------------- | --------------------------------------------------------------------------------------------------- |
| `/`                      | Accueil          | Hero sur le disque de fond, chiffres animés, un panneau plein écran par spectacle (7), mission, salles, CTA |
| `/spectacle/:slug`       | Fiche spectacle  | Hero affiche inclinable, texte + fiche technique, galerie, dates & billetterie, autres spectacles     |
| `/salles`                | Salles           | Hero + cube 3D au scroll, un panneau par salle avec sa programmation, carte des villes, contact pro   |

Les 7 spectacles ont chacun leur fiche : `abbey-road`, `pilgrims`,
`this-is-tina`, `hommage-france-gall`, `easy-lover`, `sttellla`,
`thierry-lhermitte`.

## Animations

Un seul moteur (`src/hooks/useScrollFx.js`), une seule boucle `requestAnimationFrame`,
piloté par des attributs posés dans le JSX :

- `data-reveal` — trajectoire « boucle » : le panneau arrive **du bas et du
  lointain** (translateY +300 px, translateZ −950 px), passe **plein cadre au
  centre** (transform quasi nulle, opacité 1), puis **s'éloigne en montant**.
  L'exposant 1.7 aplatit la courbe autour du centre : le panneau qu'on lit ne
  bouge presque pas, ceux qui voyagent prennent toute la profondeur.
  `data-reveal-strength` module l'intensité panneau par panneau.
- `data-spin="0.055"` — rotation liée au scroll, en degrés par pixel (signe = sens).
  Utilisé par le disque de fond, l'anneau « spinner » de la mission, le cube des salles.
- `data-depth="0.2"` — parallaxe verticale (cartes salles, fonds, cartes « à voir aussi »).
- `data-depth-x="0.18"` — parallaxe horizontale (bandeaux de texte défilants).

Le **disque lumineux de fond** est monté une seule fois dans `App` (composant
`StageBackdrop`), en `position: fixed` et plein écran : il tourne avec le scroll
et reste en place d'une page à l'autre, sans se recharger. Son diamètre dépasse
la diagonale du viewport pour qu'aucun coin ne se découvre en tournant, et un
voile radial par-dessus préserve le contraste du texte.

Plus : inclinaison 3D des affiches à la souris avec reflet (`useTilt`), compteurs
qui s'incrémentent à l'apparition (`useCountUp`), lueur qui suit le curseur.

### Vidéo de fond

Le décor empile, du fond vers la surface : dégradé de repli → **vidéo HLS**
(opacité 60 %, `object-fit: cover`) → voile noir 60 % + flou 2 px → deux halos
sourds bleu/indigo en `mix-blend-screen` → disque lumineux → voile radial final.
La lecture passe par `hls.js`, avec lecture native en repli sur Safari
(`src/hooks/useHlsVideo.js`).

Trois garde-fous, parce qu'une vidéo distante n'est jamais garantie :

- si le flux ne charge pas (hors-ligne, hôte injoignable, page derrière une CSP
  stricte), l'erreur fatale est interceptée, la vidéo reste à `opacity: 0` et le
  dégradé de repli tient le fond seul — pas de trou noir ;
- `prefers-reduced-motion` retire la vidéo entièrement ;
- la vidéo est montée **une seule fois** dans `App`, donc elle ne se recharge
  pas en changeant de page.

⚠️ Le flux par défaut (`BACKDROP_VIDEO` dans `src/components/Chrome.jsx`) est
celui du template de référence, hébergé sur le compte Mux d'un tiers : bon pour
la démonstration, à remplacer par une captation Eventside avant toute mise en
ligne — une vidéo de salle pleine servirait mieux le propos, en plus. Un simple
MP4 fonctionne aussi : `<video src="…mp4">` sans hls.js.

L'image d'attente Unsplash du template n'a pas été reprise : ses conditions
imposent un crédit visible, et elle ne s'affiche qu'une fraction de seconde. Le
dégradé de repli joue ce rôle. Pour la remettre : attribut `poster` sur
`<video>` dans `StageBackdrop`.

Deux points techniques qui ne sont pas des détails :

1. Le `perspective()` est **dans la transform de chaque panneau**, pas sur un
   ancêtre : avec une perspective sur le conteneur de page, les panneaux
   éloignés du centre du document partiraient en distorsion extrême.
2. Le ratio de reveal est borné par ce que le scroll peut réellement atteindre —
   sans cela, le premier et le dernier panneau resteraient définitivement voilés,
   faute de pouvoir être amenés au centre du viewport.

`prefers-reduced-motion` : tout est désactivé (panneaux à plat et pleinement
lisibles, pas de rotation, pas de lueur curseur), vérifié au navigateur.

## Photos — rapatrier celles du site actuel

```bash
npm run fetch:images                      # aspire https://eventside.be
npm run fetch:images -- https://autre.be  # autre origine (préprod, miroir)
```

Le script `scripts/fetch-site-images.mjs` parcourt le site (accueil + liens
internes, profondeur 2), relève **toutes** les images — `<img src>`, `srcset`
(en gardant la plus grande variante), `og:image`, `background-image` —, les
télécharge dans `public/assets/site/`, puis les rapproche des spectacles et des
salles par leur nom de fichier et écrit `src/data/site-images.json`.

L'application lit ce manifeste au build, sans modification de code :

- l'affiche de chaque spectacle devient le visuel rapatrié ;
- les visuels supplémentaires alimentent une section **galerie** sur la fiche
  spectacle (masquée s'il n'y en a pas) ;
- une photo de salle habille l'en-tête de sa carte sur la page Salles ;
- ce qui n'a pas pu être rattaché reste listé dans `orphans`.

À lancer **depuis une machine qui atteint eventside.be** : l'environnement de
développement de cette maquette ne sort que vers GitHub, npm et Google Fonts,
le site y répond 403.

Cascade par image, tant que le script n'a pas tourné : visuel rapatrié →
fichier déposé à la main dans `public/assets/shows/` → URL du site actuel →
dégradé typographié. Jamais d'image cassée pendant une présentation.

Aujourd'hui, trois spectacles ont une photo propre sur le site (Abbey Road,
Sttellla, Thierry Lhermitte) ; les quatre autres retombent sur le visuel
générique de la page d'accueil. `npm run fetch:images` dira exactement ce qu'il
a trouvé pour chacun.

## ⚠️ Contenu de démonstration

Titres, sous-titres, salles et villes viennent du catalogue réel. En revanche
les **dates, heures, statuts de billetterie et capacités de salles sont
inventés** pour remplir la maquette — repère `DEMO_DATA` dans
`src/data/site.js`. Un encart le signale sur la fiche spectacle et la page
salles ; retirez `DEMO_DATA = false` (et remplacez les données) au moment
d'alimenter le site avec la programmation réelle.

Le bouton « Billets » n'est relié à aucune billetterie, et « Contact
professionnel » ouvre un `mailto:` — ce sont des points d'accroche à brancher.

## Structure

```
index.html
src/
  main.jsx, App.jsx            routes (hash) + moteur de scroll
  data/site.js                 spectacles, salles, chiffres  ← contenu
  i18n/LanguageContext.jsx     FR/EN + dates localisées      ← textes
  hooks/useScrollFx.js         reveal 3D, spin, parallaxe, nav points
  hooks/useHlsVideo.js         vidéo de fond HLS + repli
  hooks/useTilt.js             tilt souris, compteurs, scroll de route, lueur curseur
  components/Chrome.jsx        header, panneaux, points, décor de fond, cube, marquee, footer
  components/Poster.jsx        image avec repli en cascade
  data/images.js               lecture du manifeste des visuels rapatriés
  data/site-images.json        écrit par npm run fetch:images
  pages/Home.jsx · ShowDetail.jsx · Venues.jsx
  styles/global.css            tokens + tout le style
scripts/fetch-site-images.mjs  aspirateur d'images du site actuel
public/assets/site/            visuels rapatriés (créé par le script)
public/assets/shows/           visuels déposés à la main (optionnel)
```

Le bundle Claude Design d'origine reste dans `project/` (prototypes `.dc.html`,
`support.js`, `image-slot.js`) et n'est pas utilisé à l'exécution.
