export type Lang = 'en' | 'fr';

export const languages: Record<Lang, { label: string; name: string; path: string; locale: string }> = {
  en: { label: 'EN', name: 'English', path: '/', locale: 'en_GB' },
  fr: { label: 'FR', name: 'Français', path: '/fr/', locale: 'fr_FR' },
};

/** French typography: narrow no-break space before ; : ! ? and inside « ». Leaves URLs alone (no space before their colon). */
export function frenchSpacing(s: string): string {
  return s
    .replace(/ ([;:!?»])/g, ' $1')
    .replace(/« /g, '« ');
}

/** Applies frenchSpacing to every string in a (shallow or nested) object. */
export function typeset<T>(value: T): T {
  if (typeof value === 'string') return frenchSpacing(value) as T;
  if (Array.isArray(value)) return value.map(typeset) as T;
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, k === 'url' || k === 'href' ? v : typeset(v)])) as T;
  }
  return value;
}

const numbersEn = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty'];
const numbersFr = ['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze', 'treize', 'quatorze', 'quinze', 'seize', 'dix-sept', 'dix-huit', 'dix-neuf', 'vingt'];

const en = {
  metaTitle: 'Gustave Doré — An Exhibition',
  metaDescription: 'A one-page exhibition of Gustave Doré (1832–1883): his life, seven rooms of engravings from Dante to Poe, and where to see his paintings today.',
  skip: 'Skip to content',
  languageSwitch: 'Language',
  colon: ':',
  newTab: 'opens in a new tab',

  navAria: 'Sections',
  navBiography: 'Biography',
  navWorks: 'Works',
  navCollections: 'Collections',
  backToTop: 'Back to top',
  top: 'Top',

  heroBorn: ['He was born in 1832,', 'Strasbourg, France'],
  heroCredit: ['Paradise Lost', 'Book III', '1866'],
  heroTagline: 'An exhibition in seven rooms',
  to: 'to',
  heroAlt: 'Satan, with bat wings outstretched, dives headfirst through shafts of starlight toward the curve of the Earth. Engraving by Gustave Doré for Paradise Lost.',

  bioKicker: 'The Artist',
  bioTitle: 'Biography',
  portraitAlt: 'Photographic portrait of a young Gustave Doré, seated, wearing a checked scarf, his hair swept back.',
  portraitCaption: 'photographed by Nadar.',
  chronology: 'Chronology',
  room: 'Room',

  worksKicker: (rooms: number, plates: number) => `${rooms} rooms · ${plates} plates`,
  worksTitle: 'Works',
  worksIntro:
    'Doré drew; master engravers cut his drawings into boxwood blocks, and the blocks were printed by the thousand. Each room below holds one book. Select a plate to see it larger, and zoom in to follow the engraver’s line.',
  roomsAria: 'Rooms',
  roomBarAria: 'Rooms in this section',
  cat: 'Cat.',
  enlarge: 'Enlarge plate',
  view: 'View',
  sourceText: 'Source text',
  medium: 'Medium',
  woodEngraving: 'Wood engraving after Gustave Doré',
  translation: 'Translation',
  source: 'Source',
  onCommons: 'on Wikimedia Commons',

  prevPlate: 'Previous plate',
  nextPlate: 'Next plate',
  zoom: 'Zoom',
  close: 'Close',

  colKicker: 'Where to see his paintings',
  colTitle: 'Collections',
  colIntro: (museums: number, countries: number) =>
    `Doré wanted above all to be taken seriously as a painter, and he worked on canvases many metres wide. Today his paintings hang in at least ${museums} public museums in ${numbersEn[countries] ?? countries} countries. These six are the places to start.`,
  imageSourceAria: 'image source on Wikimedia Commons',
  visitMuseum: 'Visit the museum',
  photographs: 'Photographs',
  alsoIn: 'Also in the collections of…',
  compiled: 'Compiled from Wikidata, November 2026. Paintings go on loan or into storage, so check with the museum before you travel.',
  inPrintTitle: 'The engravings, in print',
  inPrintIntro: 'The plates were made to be printed, and the books themselves are the original works. Many complete editions are free to read online.',

  imageSources: 'Image sources',
  creditsNote:
    'All works shown are by Gustave Doré and are in the public domain. Scans come from Wikimedia Commons, and the engravings have been converted to grayscale for this exhibition.',
  quotesNote: '',
  /** {author} is replaced by a link to the author's site */
  colophon: (year: number) => `A one-page exhibition. Designed & built by {author}, ${year}. Set in Libre Bodoni.`,
};

export type UI = typeof en;

const fr: UI = {
  metaTitle: 'Gustave Doré — Une exposition',
  metaDescription:
    'Une exposition en une page consacrée à Gustave Doré (1832-1883) : sa vie, sept salles de gravures de Dante à Poe, et où voir ses peintures aujourd’hui.',
  skip: 'Aller au contenu',
  languageSwitch: 'Langue',
  colon: ' :',
  newTab: 's’ouvre dans un nouvel onglet',

  navAria: 'Sections',
  navBiography: 'Biographie',
  navWorks: 'Œuvres',
  navCollections: 'Collections',
  backToTop: 'Retour en haut',
  top: 'Haut',

  heroBorn: ['Il est né en 1832,', 'à Strasbourg, France'],
  heroCredit: ['Le Paradis perdu', 'Livre III', '1866'],
  heroTagline: 'Une exposition en sept salles',
  to: 'à',
  heroAlt:
    'Satan, ailes de chauve-souris déployées, plonge la tête la première à travers des rais de lumière étoilée vers la courbe de la Terre. Gravure de Gustave Doré pour Le Paradis perdu.',

  bioKicker: 'L’artiste',
  bioTitle: 'Biographie',
  portraitAlt: 'Portrait photographique du jeune Gustave Doré, assis, une écharpe à carreaux au cou, les cheveux rejetés en arrière.',
  portraitCaption: 'photographié par Nadar.',
  chronology: 'Chronologie',
  room: 'Salle',

  worksKicker: (rooms, plates) => `${rooms} salles · ${plates} planches`,
  worksTitle: 'Œuvres',
  worksIntro:
    'Doré dessinait ; des maîtres graveurs taillaient ses dessins dans des blocs de buis, imprimés par milliers. Chaque salle ci-dessous est consacrée à un livre. Sélectionnez une planche pour l’agrandir, puis zoomez pour suivre le trait du graveur.',
  roomsAria: 'Salles',
  roomBarAria: 'Salles de cette section',
  cat: 'Cat.',
  enlarge: 'Agrandir la planche',
  view: 'Voir',
  sourceText: 'Texte',
  medium: 'Technique',
  woodEngraving: 'Gravure sur bois d’après Gustave Doré',
  translation: 'Traduction',
  source: 'Source',
  onCommons: 'sur Wikimedia Commons',

  prevPlate: 'Planche précédente',
  nextPlate: 'Planche suivante',
  zoom: 'Zoom',
  close: 'Fermer',

  colKicker: 'Où voir ses peintures',
  colTitle: 'Collections',
  colIntro: (museums, countries) =>
    `Doré tenait avant tout à être reconnu comme peintre, et il travaillait sur des toiles de plusieurs mètres de large. Ses peintures sont aujourd’hui conservées dans au moins ${museums} musées publics de ${numbersFr[countries] ?? countries} pays. Voici les six par où commencer.`,
  imageSourceAria: 'source de l’image sur Wikimedia Commons',
  visitMuseum: 'Site du musée',
  photographs: 'Photographies',
  alsoIn: 'Également dans les collections de…',
  compiled:
    'Établi d’après Wikidata, novembre 2026. Les peintures peuvent être prêtées ou mises en réserve : renseignez-vous auprès du musée avant de vous déplacer.',
  inPrintTitle: 'Les gravures, dans les livres',
  inPrintIntro:
    'Les planches étaient faites pour être imprimées, et les livres eux-mêmes sont les œuvres originales. De nombreuses éditions complètes se consultent gratuitement en ligne.',

  imageSources: 'Sources des images',
  creditsNote:
    'Toutes les œuvres présentées sont de Gustave Doré et appartiennent au domaine public. Les numérisations proviennent de Wikimedia Commons ; les gravures ont été converties en niveaux de gris pour cette exposition.',
  quotesNote:
    'Citations bibliques : traduction Louis Segond (1910). Les autres citations sont données dans leur langue d’origine, accompagnées d’une traduction libre établie pour cette exposition.',
  colophon: (year) => `Une exposition en une page. Conçue et réalisée par {author}, ${year}. Composée en Libre Bodoni.`,
};

export function useT(lang: Lang): UI {
  if (lang === 'en') return en;
  // Typeset every French string (functions are wrapped so their output is typeset too)
  return Object.fromEntries(
    Object.entries(fr).map(([k, v]) => [k, typeof v === 'function' ? (...a: never[]) => frenchSpacing((v as (...x: never[]) => string)(...a)) : typeset(v)]),
  ) as UI;
}
