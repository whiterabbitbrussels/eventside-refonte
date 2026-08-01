import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const STORE_KEY = 'eventside.lang';

export const COPY = {
  fr: {
    nav: { shows: 'Spectacles', venues: 'Salles', about: 'Notre mission', contact: 'Contact' },
    langLabel: 'FR / EN',
    skipToContent: 'Aller au contenu',

    hero: {
      kicker: 'Billetterie officielle',
      headline: 'Les plus grands spectacles commencent ici.',
      sub: 'Concerts, spectacles, tournées et expériences live en Belgique et en France.',
      cta1: 'Voir les événements',
      cta2: 'Contact professionnel',
      scrollHint: 'Scrollez — l’anneau lumineux tourne avec vous',
    },
    stats: {
      concerts: 'concerts joués',
      shows: 'spectacles à l’affiche',
      venues: 'salles partenaires',
      official: 'billetterie officielle',
    },
    affiche: {
      kicker: 'À l’affiche',
      title: 'Les spectacles à ne pas manquer',
      sub: 'Une sélection produite ou diffusée par Eventside.',
      discover: 'Découvrir le spectacle',
      dates: (n) => (n > 1 ? `${n} dates` : `${n} date`),
    },
    mission: {
      kicker: 'Notre mission',
      title: 'Créer des émotions. Remplir les salles. Marquer les esprits.',
      body: 'Eventside est une société namuroise active dans la production et l’organisation d’événements culturels, musicaux et grand public. Nous produisons, diffusons et vendons — de la création du spectacle au billet dans la main du spectateur.',
      pillars: [
        { t: 'Production', d: 'Créations et tournées portées de bout en bout, du plateau à la technique.' },
        { t: 'Diffusion', d: 'Un réseau de salles partenaires en Belgique et dans le Nord de la France.' },
        { t: 'Billetterie', d: 'Vente officielle, sans revente ni frais cachés, directement chez le producteur.' },
      ],
    },
    venues: {
      kicker: 'Salles partenaires',
      title: 'Des lieux emblématiques',
      sub: 'Sept salles, deux pays, une même exigence de plateau.',
      all: 'Voir toutes les salles',
      capacity: 'places',
      programme: 'À l’affiche ici',
      hero: {
        kicker: 'Le réseau',
        headline: 'Nos salles.',
        sub: 'De Namur à Lille, les lieux où Eventside crée, diffuse et remplit.',
      },
      venuesCount: (n) => `${n} salles partenaires`,
      citiesCount: (c, p) => `${c} villes · ${p} pays`,
      mapTitle: 'Belgique & Nord de la France',
      mapSub: 'Un réseau resserré, pensé pour tourner sans perdre en qualité de plateau.',
      proKicker: 'Vous programmez ?',
      proTitle: 'Accueillez une production Eventside.',
      proBody: 'Fiche technique, disponibilités de tournée et conditions d’accueil sur demande. Nous travaillons avec les centres culturels, les théâtres et les salles privées.',
      proCta: 'Contact professionnel',
    },
    show: {
      back: 'Tous les spectacles',
      tickets: 'Réserver mes billets',
      datesTitle: 'Dates & billetterie',
      datesSub: 'Vente officielle Eventside — aucun frais de revente.',
      aboutTitle: 'Le spectacle',
      duration: 'Durée',
      genre: 'Genre',
      prod: 'Production',
      book: 'Billets',
      status: { onsale: 'En vente', few: 'Dernières places', soldout: 'Complet' },
      galleryTitle: 'En images',
      alsoTitle: 'À voir aussi',
      demoNote: 'Maquette — dates de démonstration, à remplacer par la programmation réelle.',
      notFound: 'Spectacle introuvable.',
    },
    footer: {
      title: 'Votre prochaine soirée commence ici.',
      cta: 'Voir tous les événements',
      legal: '© 2026 Eventside — Namur, Belgique. Maquette de présentation.',
      cols: [
        { t: 'Spectacles', links: ['À l’affiche', 'Tournées BE / FR', 'Archives'] },
        { t: 'Salles', links: ['Réseau partenaire', 'Fiches techniques', 'Accès'] },
        { t: 'Société', links: ['Notre mission', 'Presse', 'Contact professionnel'] },
      ],
    },
    marquee: 'CONCERTS · TRIBUTES · THÉÂTRE · TOURNÉES · BILLETTERIE OFFICIELLE ·',
  },

  en: {
    nav: { shows: 'Shows', venues: 'Venues', about: 'Our mission', contact: 'Contact' },
    langLabel: 'EN / FR',
    skipToContent: 'Skip to content',

    hero: {
      kicker: 'Official ticketing',
      headline: 'The biggest shows start here.',
      sub: 'Concerts, shows, tours and live experiences across Belgium and France.',
      cta1: 'See the events',
      cta2: 'Professional contact',
      scrollHint: 'Scroll — the light ring turns with you',
    },
    stats: {
      concerts: 'concerts played',
      shows: 'shows on stage',
      venues: 'partner venues',
      official: 'official ticketing',
    },
    affiche: {
      kicker: 'On stage',
      title: 'Shows you can’t miss',
      sub: 'A selection produced or distributed by Eventside.',
      discover: 'Discover the show',
      dates: (n) => (n > 1 ? `${n} dates` : `${n} date`),
    },
    mission: {
      kicker: 'Our mission',
      title: 'Create emotion. Fill venues. Leave a mark.',
      body: 'Eventside is a Namur-based company producing and organizing cultural, musical and mainstream events. We produce, distribute and sell — from creating the show to putting the ticket in the audience’s hand.',
      pillars: [
        { t: 'Production', d: 'Creations and tours carried end to end, from stage to technical crew.' },
        { t: 'Distribution', d: 'A network of partner venues across Belgium and northern France.' },
        { t: 'Ticketing', d: 'Official sales — no resale, no hidden fees, straight from the producer.' },
      ],
    },
    venues: {
      kicker: 'Partner venues',
      title: 'Iconic places',
      sub: 'Seven venues, two countries, one standard of stagecraft.',
      all: 'See all venues',
      capacity: 'seats',
      programme: 'On stage here',
      hero: {
        kicker: 'The network',
        headline: 'Our venues.',
        sub: 'From Namur to Lille, the places where Eventside creates, tours and fills the room.',
      },
      venuesCount: (n) => `${n} partner venues`,
      citiesCount: (c, p) => `${c} cities · ${p} countries`,
      mapTitle: 'Belgium & northern France',
      mapSub: 'A tight network, built to tour without losing stage quality.',
      proKicker: 'Programming a season?',
      proTitle: 'Host an Eventside production.',
      proBody: 'Technical rider, tour availability and hosting terms on request. We work with cultural centres, theatres and private venues.',
      proCta: 'Professional contact',
    },
    show: {
      back: 'All shows',
      tickets: 'Book my tickets',
      datesTitle: 'Dates & tickets',
      datesSub: 'Official Eventside sales — no resale fees.',
      aboutTitle: 'The show',
      duration: 'Running time',
      genre: 'Genre',
      prod: 'Production',
      book: 'Tickets',
      status: { onsale: 'On sale', few: 'Last seats', soldout: 'Sold out' },
      galleryTitle: 'In pictures',
      alsoTitle: 'See also',
      demoNote: 'Mockup — demo dates, to be replaced with the real programme.',
      notFound: 'Show not found.',
    },
    footer: {
      title: 'Your next night out starts here.',
      cta: 'See all events',
      legal: '© 2026 Eventside — Namur, Belgium. Presentation mockup.',
      cols: [
        { t: 'Shows', links: ['On stage', 'BE / FR tours', 'Archive'] },
        { t: 'Venues', links: ['Partner network', 'Technical riders', 'Access'] },
        { t: 'Company', links: ['Our mission', 'Press', 'Professional contact'] },
      ],
    },
    marquee: 'CONCERTS · TRIBUTES · THEATRE · TOURS · OFFICIAL TICKETING ·',
  },
};

const LanguageContext = createContext({ lang: 'fr', t: COPY.fr, toggle: () => {} });

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      const stored = localStorage.getItem(STORE_KEY);
      if (stored === 'fr' || stored === 'en') return stored;
    } catch {
      /* localStorage unavailable (file:// in some browsers) — fall through */
    }
    return 'fr';
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(STORE_KEY, lang);
    } catch {
      /* ignore */
    }
  }, [lang]);

  const toggle = useCallback(() => setLang((l) => (l === 'fr' ? 'en' : 'fr')), []);
  const value = useMemo(() => ({ lang, t: COPY[lang], toggle }), [lang, toggle]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export const useI18n = () => useContext(LanguageContext);

const MONTHS = {
  fr: ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'],
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
};
const MONTHS_SHORT = {
  fr: ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'],
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
};
const DAYS = {
  fr: ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'],
  en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
};

/** '2026-10-17' -> { day:'17', month:'oct.', weekday:'samedi', long:'samedi 17 octobre 2026' } */
export function formatDate(iso, lang) {
  const [y, m, d] = iso.split('-').map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  const month = MONTHS[lang][m - 1];
  const weekday = DAYS[lang][date.getUTCDay()];
  return {
    day: String(d).padStart(2, '0'),
    month: MONTHS_SHORT[lang][m - 1],
    monthFull: month,
    year: String(y),
    weekday,
    long: lang === 'fr' ? `${weekday} ${d} ${month} ${y}` : `${weekday}, ${month} ${d}, ${y}`,
  };
}
