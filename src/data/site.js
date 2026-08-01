/**
 * Contenu du mockup Eventside.
 *
 * Titres, sous-titres, salles et villes proviennent du catalogue réel
 * d'eventside.be (relevé lors de la phase design).
 *
 * ⚠️ MOCKUP : les DATES, HEURES, PRIX et CAPACITÉS ci-dessous sont des valeurs
 * de démonstration destinées à remplir la maquette. Elles doivent être
 * remplacées par la programmation réelle avant toute mise en ligne.
 * Repère de recherche : DEMO_DATA.
 */
export const DEMO_DATA = true;

/** Images : URL réelles du site actuel (eventside.be/wp-content/uploads/...).
 *  `local` est essayé en premier : déposez le fichier dans
 *  public/assets/shows/ pour embarquer les visuels hors-ligne. */
export const SHOWS = [
  {
    slug: 'abbey-road',
    title: 'Abbey Road',
    accent: '#ff7fa8',
    img: 'https://eventside.be/wp-content/uploads/2026/06/ABBEY-ROAD-1.png',
    local: 'assets/shows/abbey-road.png',
    tag: { fr: 'Tribute Beatles', en: 'Beatles tribute' },
    subtitle: {
      fr: 'The Beatles Experience · plus de 900 concerts',
      en: 'The Beatles Experience · over 900 concerts',
    },
    blurb: {
      fr: "Depuis plus de 900 concerts, Abbey Road rejoue l'intégrale des Beatles avec les instruments, les costumes et les harmonies d'époque. Un spectacle qui traverse toute la discographie, de Please Please Me à Let It Be.",
      en: 'With more than 900 concerts behind them, Abbey Road replay the Beatles catalogue with period instruments, costumes and harmonies — from Please Please Me all the way to Let It Be.',
    },
    meta: {
      fr: { duration: '2h + entracte', genre: 'Concert tribute', prod: 'Production Eventside' },
      en: { duration: '2h + interval', genre: 'Tribute concert', prod: 'Eventside production' },
    },
    // DEMO_DATA
    dates: [
      { date: '2026-10-17', time: '20:00', venue: 'Le Delta', city: 'Namur', status: 'onsale' },
      { date: '2026-11-07', time: '20:30', venue: 'Palais des Congrès', city: 'Liège', status: 'onsale' },
      { date: '2026-11-28', time: '20:00', venue: "Centre Culturel d'Auderghem", city: 'Bruxelles', status: 'few' },
      { date: '2026-12-12', time: '20:00', venue: 'La Sucrerie', city: 'Wavre', status: 'onsale' },
    ],
  },
  {
    slug: 'pilgrims',
    title: 'Pilgrims',
    accent: '#ff7fa8',
    img: 'https://eventside.be/wp-content/uploads/2026/01/ES-HOME-PAGE.png',
    local: 'assets/shows/pilgrims.png',
    tag: { fr: 'Tribute Queen', en: 'Queen tribute' },
    subtitle: {
      fr: 'Le tribute band belge de Queen · Auderghem & Gembloux',
      en: 'Belgium’s Queen tribute band · Auderghem & Gembloux',
    },
    blurb: {
      fr: 'Pilgrims, c’est Queen joué à hauteur de stade : quatre musiciens belges, le répertoire complet, et cette théâtralité rock que Freddie Mercury a imposée sur scène.',
      en: 'Pilgrims play Queen at stadium scale: four Belgian musicians, the full repertoire, and the rock theatrics Freddie Mercury made his own.',
    },
    meta: {
      fr: { duration: '1h50', genre: 'Concert tribute', prod: 'Diffusion Eventside' },
      en: { duration: '1h50', genre: 'Tribute concert', prod: 'Eventside distribution' },
    },
    // DEMO_DATA
    dates: [
      { date: '2026-09-26', time: '20:00', venue: "Centre Culturel d'Auderghem", city: 'Bruxelles', status: 'onsale' },
      { date: '2026-10-24', time: '20:30', venue: 'Espace 23', city: 'Bastogne', status: 'onsale' },
      { date: '2026-11-21', time: '20:00', venue: 'Théâtre de Sambreville', city: 'Sambreville', status: 'few' },
    ],
  },
  {
    slug: 'this-is-tina',
    title: 'This is TINA!',
    accent: '#ff7fa8',
    img: 'https://eventside.be/wp-content/uploads/2026/01/ES-HOME-PAGE.png',
    local: 'assets/shows/this-is-tina.png',
    tag: { fr: 'Tribute', en: 'Tribute' },
    subtitle: {
      fr: 'Hommage à Tina Turner · Namur & Auderghem',
      en: 'A tribute to Tina Turner · Namur & Auderghem',
    },
    blurb: {
      fr: 'Proud Mary, River Deep Mountain High, Simply the Best : l’énergie brute de la Queen of Rock, portée par une section cuivres complète et une voix qui ne triche pas.',
      en: 'Proud Mary, River Deep Mountain High, Simply the Best: the raw energy of the Queen of Rock, carried by a full brass section and a voice that does not fake it.',
    },
    meta: {
      fr: { duration: '1h45', genre: 'Concert tribute', prod: 'Production Eventside' },
      en: { duration: '1h45', genre: 'Tribute concert', prod: 'Eventside production' },
    },
    // DEMO_DATA
    dates: [
      { date: '2026-10-03', time: '20:00', venue: 'Le Delta', city: 'Namur', status: 'onsale' },
      { date: '2026-10-31', time: '20:00', venue: "Centre Culturel d'Auderghem", city: 'Bruxelles', status: 'onsale' },
    ],
  },
  {
    slug: 'hommage-france-gall',
    title: 'Hommage à France Gall',
    accent: '#ff7fa8',
    img: 'https://eventside.be/wp-content/uploads/2026/01/ES-HOME-PAGE.png',
    local: 'assets/shows/hommage-france-gall.png',
    tag: { fr: 'Tournée', en: 'Tour' },
    subtitle: {
      fr: 'Julie Compagnon & Hong Kong Stars · Belgique & France',
      en: 'Julie Compagnon & Hong Kong Stars · Belgium & France',
    },
    blurb: {
      fr: 'Julie Compagnon et les Hong Kong Stars remontent le répertoire Berger/Gall en formation live : Résiste, Ella elle l’a, Il jouait du piano debout — la mélancolie et la fête dans le même set.',
      en: 'Julie Compagnon and the Hong Kong Stars revisit the Berger/Gall songbook live: Résiste, Ella elle l’a, Il jouait du piano debout — melancholy and celebration in a single set.',
    },
    meta: {
      fr: { duration: '2h', genre: 'Concert hommage', prod: 'Tournée BE / FR' },
      en: { duration: '2h', genre: 'Tribute concert', prod: 'BE / FR tour' },
    },
    // DEMO_DATA
    dates: [
      { date: '2026-09-19', time: '20:00', venue: 'La Sucrerie', city: 'Wavre', status: 'onsale' },
      { date: '2026-10-10', time: '20:30', venue: 'Palais des Congrès', city: 'Liège', status: 'onsale' },
      { date: '2026-11-14', time: '20:00', venue: 'Le Delta', city: 'Namur', status: 'soldout' },
    ],
  },
  {
    slug: 'easy-lover',
    title: 'Easy Lover',
    accent: '#ff7fa8',
    img: 'https://eventside.be/wp-content/uploads/2026/01/ES-HOME-PAGE.png',
    local: 'assets/shows/easy-lover.png',
    tag: { fr: 'Tribute Phil Collins', en: 'Phil Collins tribute' },
    subtitle: {
      fr: 'Hommage Phil Collins & Genesis · Liège, Namur, Lille',
      en: 'Phil Collins & Genesis tribute · Liège, Namur, Lille',
    },
    blurb: {
      fr: 'In the Air Tonight, Sussudio, Invisible Touch : le grand œuvre Collins/Genesis rejoué à sept musiciens, batterie double et cuivres compris.',
      en: 'In the Air Tonight, Sussudio, Invisible Touch: the Collins/Genesis songbook played by seven musicians, twin drums and brass included.',
    },
    meta: {
      fr: { duration: '2h', genre: 'Concert tribute', prod: 'Tournée BE / FR' },
      en: { duration: '2h', genre: 'Tribute concert', prod: 'BE / FR tour' },
    },
    // DEMO_DATA
    dates: [
      { date: '2026-10-02', time: '20:00', venue: 'Palais des Congrès', city: 'Liège', status: 'onsale' },
      { date: '2026-11-06', time: '20:00', venue: 'Le Delta', city: 'Namur', status: 'onsale' },
      { date: '2026-12-05', time: '20:30', venue: 'Théâtre Sébastopol', city: 'Lille', status: 'onsale' },
    ],
  },
  {
    slug: 'sttellla',
    title: 'Sttellla',
    accent: '#ff7fa8',
    img: 'https://eventside.be/wp-content/uploads/2025/11/Sttellla-Tournee-Royale.png',
    local: 'assets/shows/sttellla.png',
    tag: { fr: 'Concert', en: 'Concert' },
    subtitle: { fr: 'La Tournée Royale · 50 ans de scène', en: 'La Tournée Royale · 50 years on stage' },
    blurb: {
      fr: 'Cinquante ans de calembours, de chansons courtes et de génie belge : Sttellla emmène La Tournée Royale dans les salles du pays.',
      en: 'Fifty years of puns, very short songs and Belgian genius: Sttellla takes La Tournée Royale across the country’s venues.',
    },
    meta: {
      fr: { duration: '1h30', genre: 'Concert / humour', prod: 'Production Eventside' },
      en: { duration: '1h30', genre: 'Concert / comedy', prod: 'Eventside production' },
    },
    // DEMO_DATA
    dates: [
      { date: '2026-09-12', time: '20:00', venue: 'Théâtre de Sambreville', city: 'Sambreville', status: 'onsale' },
      { date: '2026-10-18', time: '17:00', venue: 'Espace 23', city: 'Bastogne', status: 'onsale' },
      { date: '2026-11-20', time: '20:00', venue: 'La Sucrerie', city: 'Wavre', status: 'few' },
    ],
  },
  {
    slug: 'thierry-lhermitte',
    title: 'Thierry Lhermitte',
    accent: '#ff7fa8',
    img: 'https://eventside.be/wp-content/uploads/2026/06/THIERRY-LHERMITTE.png',
    local: 'assets/shows/thierry-lhermitte.png',
    tag: { fr: 'Théâtre', en: 'Theatre' },
    subtitle: { fr: 'La Rencontre · seul-en-scène', en: 'La Rencontre · one-man show' },
    blurb: {
      fr: 'Seul en scène, Thierry Lhermitte raconte La Rencontre : un texte drôle et grave à la fois, servi par une présence qui n’a plus rien à prouver.',
      en: 'Alone on stage, Thierry Lhermitte tells La Rencontre: a text at once funny and grave, carried by a presence with nothing left to prove.',
    },
    meta: {
      fr: { duration: '1h20', genre: 'Théâtre · seul-en-scène', prod: 'Diffusion Eventside' },
      en: { duration: '1h20', genre: 'Theatre · one-man show', prod: 'Eventside distribution' },
    },
    // DEMO_DATA
    dates: [
      { date: '2026-11-15', time: '19:00', venue: "Centre Culturel d'Auderghem", city: 'Bruxelles', status: 'few' },
      { date: '2026-11-29', time: '19:00', venue: 'Palais des Congrès', city: 'Liège', status: 'onsale' },
    ],
  },
];

/** Salles partenaires. Villes et noms réels ; capacités = DEMO_DATA. */
export const VENUES = [
  {
    slug: 'le-delta',
    name: 'Le Delta',
    city: 'Namur',
    country: 'BE',
    capacity: 750, // DEMO_DATA
    blurb: {
      fr: 'Le vaisseau culturel namurois posé sur la Meuse : acoustique nette, gradins généreux, et la salle où Eventside crée la plupart de ses productions.',
      en: 'Namur’s cultural flagship on the river Meuse: clean acoustics, generous seating, and the room where Eventside creates most of its productions.',
    },
  },
  {
    slug: 'palais-des-congres',
    name: 'Palais des Congrès',
    city: 'Liège',
    country: 'BE',
    capacity: 1100, // DEMO_DATA
    blurb: {
      fr: 'La grande salle liégeoise, format concert assis, idéale pour les tributes à section cuivres et les tournées françaises de passage.',
      en: 'Liège’s main hall, seated concert format, ideal for brass-section tributes and touring French productions.',
    },
  },
  {
    slug: 'la-sucrerie',
    name: 'La Sucrerie',
    city: 'Wavre',
    country: 'BE',
    capacity: 900, // DEMO_DATA
    blurb: {
      fr: 'Ancienne sucrerie reconvertie : volumes industriels, plateau large, ambiance debout ou assise selon la configuration.',
      en: 'A converted sugar refinery: industrial volumes, a wide stage, standing or seated depending on the configuration.',
    },
  },
  {
    slug: 'centre-culturel-auderghem',
    name: "Centre Culturel d'Auderghem",
    city: 'Bruxelles',
    country: 'BE',
    capacity: 800, // DEMO_DATA
    blurb: {
      fr: 'La porte bruxelloise du réseau Eventside : programmation dense, public fidèle, accès direct depuis le ring.',
      en: 'Eventside’s Brussels gateway: dense programming, a loyal audience, direct access from the ring road.',
    },
  },
  {
    slug: 'espace-23',
    name: 'Espace 23',
    city: 'Bastogne',
    country: 'BE',
    capacity: 450, // DEMO_DATA
    blurb: {
      fr: 'Format intime en Ardenne : la salle où les seuls-en-scène et les sets acoustiques prennent toute leur place.',
      en: 'An intimate Ardennes room: the venue where one-man shows and acoustic sets come into their own.',
    },
  },
  {
    slug: 'theatre-de-sambreville',
    name: 'Théâtre de Sambreville',
    city: 'Sambreville',
    country: 'BE',
    capacity: 500, // DEMO_DATA
    blurb: {
      fr: 'Théâtre à l’italienne rénové, proximité scène-public maximale, parfait pour les créations en rodage.',
      en: 'A renovated Italian-style theatre with maximum stage-to-audience proximity — perfect for work-in-progress creations.',
    },
  },
  {
    slug: 'theatre-sebastopol',
    name: 'Théâtre Sébastopol',
    city: 'Lille',
    country: 'FR',
    capacity: 1200, // DEMO_DATA
    blurb: {
      fr: 'Notre point d’ancrage en France : salle historique lilloise, première étape des tournées Eventside côté français.',
      en: 'Our anchor in France: a historic Lille venue and the first stop of Eventside tours on the French side.',
    },
  },
];

export const STATS = [
  { value: 900, suffix: '+', key: 'concerts' },
  { value: 16, suffix: '', key: 'shows' },
  { value: 7, suffix: '', key: 'venues' },
  { value: 100, suffix: '%', key: 'official' },
];

export const showBySlug = (slug) => SHOWS.find((s) => s.slug === slug);

export const datesForVenue = (venueName) =>
  SHOWS.flatMap((s) => s.dates.filter((d) => d.venue === venueName).map((d) => ({ ...d, show: s })))
    .sort((a, b) => a.date.localeCompare(b.date));

export const nextDate = (show) => show.dates.find((d) => d.status !== 'soldout') || show.dates[0];
