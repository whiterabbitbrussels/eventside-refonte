import manifest from './site-images.json';

/**
 * Visuels rapatriés du site actuel par `npm run fetch:images`.
 * Tant que le script n'a pas tourné, le manifeste est vide et la maquette
 * retombe sur les URL distantes puis sur les affiches typographiques.
 */
export const SITE_IMAGES_ORIGIN = manifest.generatedFrom || null;

const list = (group, slug) => (manifest[group]?.[slug] || []).filter(Boolean);

/**
 * Toutes les sources d'un spectacle, de la plus prioritaire à la dernière :
 * visuel rapatrié par le script → fichier déposé à la main (.png puis .jpg,
 * les deux formats qu'on reçoit en pratique) → URL du site actuel.
 * `<Poster>` descend la liste à chaque échec, donc une entrée absente coûte
 * une requête et rien d'autre.
 */
export function showSources(show) {
  const manual = show.local ? [show.local, show.local.replace(/\.png$/i, '.jpg')] : [];
  return [...list('byShow', show.slug), ...manual, show.img].filter(Boolean);
}

/** Visuels supplémentaires (au-delà de l'affiche principale) pour la galerie. */
export const showGallery = (show) => list('byShow', show.slug).slice(1);

export const venueImage = (venue) => list('byVenue', venue.slug)[0] || null;

/** Images non rattachées : réserve utilisable en décor. */
export const looseImages = (manifest.orphans || []).filter(Boolean);
