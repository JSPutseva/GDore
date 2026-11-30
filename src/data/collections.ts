/**
 * Where to see Doré's paintings today.
 * Holdings come from Wikidata's "collection" (P195) statements for works by Gustave Doré (Q6682),
 * retrieved November 2026, with private collections and non-paintings removed.
 * Displays change, so visitors are told to check with each museum.
 */

export interface Featured {
  slug: string; // image in src/assets/art
  city: string;
  country: string;
  museum: string;
  url: string;
  work: string;
  original?: string;
  year: string;
  note: string;
  alt: string;
}

export const featured: Featured[] = [
  {
    slug: 'ptg-praetorium',
    city: 'Strasbourg',
    country: 'France',
    museum: 'Musée d’Art moderne et contemporain',
    url: 'https://www.musees.strasbourg.eu/musee-d-art-moderne-et-contemporain',
    work: 'Christ Leaving the Praetorium',
    original: 'Le Christ quittant le prétoire',
    year: '1867–72',
    note: 'Six metres high and nine wide, it hangs in a room given over to Doré in his home town. The museum holds the largest public collection of his paintings, around twenty canvases.',
    alt: 'A vast painting of Christ in white descending the steps of the praetorium through a dense, agitated crowd.',
  },
  {
    slug: 'ptg-enigma',
    city: 'Paris',
    country: 'France',
    museum: 'Musée d’Orsay',
    url: 'https://www.musee-orsay.fr',
    work: 'The Enigma',
    original: 'L’Énigme',
    year: '1871',
    note: 'Painted after the siege of Paris and France’s defeat by Prussia. A winged figure turns to a sphinx above a smoking battlefield, as if to ask what all of it meant.',
    alt: 'A winged woman leans toward a dark sphinx on a hilltop overlooking a smoking landscape strewn with bodies.',
  },
  {
    slug: 'ptg-vale-tears',
    city: 'Paris',
    country: 'France',
    museum: 'Petit Palais',
    url: 'https://www.petitpalais.paris.fr',
    work: 'The Vale of Tears',
    original: 'La Vallée de larmes',
    year: '1883',
    note: 'Painted in the last year of his life: Christ, bearing the cross, appears in a halo of light to the suffering of the world.',
    alt: 'In a dark valley, crowds of the sick and grieving turn toward a radiant figure of Christ carrying a cross.',
  },
  {
    slug: 'ptg-dante-virgil',
    city: 'Bourg-en-Bresse',
    country: 'France',
    museum: 'Monastère royal de Brou',
    url: 'https://www.monastere-de-brou.fr',
    work: 'Dante and Virgil in the Ninth Circle of Hell',
    original: 'Dante et Virgile dans le neuvième cercle de l’Enfer',
    year: '1861',
    note: 'Painted in the year his Inferno was published. The traitors lie frozen in the ice of Cocytus, and here Doré works in oil and colour instead of black line.',
    alt: 'Dante in red and Virgil in blue stand on a frozen lake where the heads of the damned protrude from the ice.',
  },
  {
    slug: 'ptg-flower-sellers',
    city: 'Liverpool',
    country: 'United Kingdom',
    museum: 'Walker Art Gallery',
    url: 'https://www.liverpoolmuseums.org.uk/walker-art-gallery',
    work: 'Flower Sellers of London',
    year: '1875',
    note: 'The street children of London: A Pilgrimage, now life-size and in colour. Doré was more popular in Britain than in France for much of his life.',
    alt: 'A ragged young mother holding a baby stands with two barefoot children and a basket of flowers.',
  },
  {
    slug: 'ptg-quixote-met',
    city: 'New York',
    country: 'United States',
    museum: 'The Metropolitan Museum of Art',
    url: 'https://www.metmuseum.org',
    work: 'Don Quixote and Sancho Panza Entertained by Basil and Quiteria',
    year: '1863',
    note: 'A rare painted scene from the novel he illustrated that same year, with Sancho at ease and the knight bandaged and dignified among the wedding guests.',
    alt: 'In a cluttered interior, Don Quixote with a bandaged head and Sancho Panza are entertained by a richly dressed couple and guests.',
  },
];

export interface Museum {
  name: string;
  city: string;
  url: string;
  works: string[];
}

export interface Country {
  country: string;
  museums: Museum[];
}

export const index: Country[] = [
  {
    country: 'France',
    museums: [
      { name: 'Musée d’Art moderne et contemporain', city: 'Strasbourg', url: 'https://www.musees.strasbourg.eu/musee-d-art-moderne-et-contemporain', works: ['Christ Leaving the Praetorium', 'The Christian Martyrs', 'The Condemned Christ', 'Golgotha', 'The Fall of the Rebel Angels', 'Evening in Alsace', 'Mont Sainte-Odile with the Pagan Wall', 'Loch Leven', 'Portrait of Sarah Bernhardt', 'and many Alpine landscapes'] },
      { name: 'Musée d’Orsay', city: 'Paris', url: 'https://www.musee-orsay.fr', works: ['The Enigma'] },
      { name: 'Petit Palais', city: 'Paris', url: 'https://www.petitpalais.paris.fr', works: ['The Vale of Tears', 'The Ascension'] },
      { name: 'Musée Carnavalet', city: 'Paris', url: 'https://www.carnavalet.paris.fr', works: ['Portrait of Charles Philipon'] },
      { name: 'Monastère royal de Brou', city: 'Bourg-en-Bresse', url: 'https://www.monastere-de-brou.fr', works: ['Dante and Virgil in the Ninth Circle of Hell', 'Scottish Landscape', 'Landscape of Brittany'] },
      { name: 'Musée d’arts de Nantes', city: 'Nantes', url: 'https://museedartsdenantes.nantesmetropole.fr', works: ['Christ Leaving the Praetorium'] },
      { name: 'Musée Unterlinden', city: 'Colmar', url: 'https://www.musee-unterlinden.com', works: ['The Guitar Player', 'The Angel of Tobias'] },
      { name: 'Musée des Beaux-Arts', city: 'Nancy', url: 'https://musee-des-beaux-arts.nancy.fr', works: ['A Sortie before Sebastopol', 'Mountain Landscape'] },
      { name: 'Musée des Beaux-Arts', city: 'Belfort', url: 'https://musees.belfort.fr', works: ['Between Heaven and Earth'] },
      { name: 'Musée des Beaux-Arts', city: 'Reims', url: 'https://musees-reims.fr/fr/musees/musee-des-beaux-arts/', works: ['Dawn, Souvenir of the Alps'] },
      { name: 'Musée de Grenoble', city: 'Grenoble', url: 'https://www.museedegrenoble.fr', works: ['Lake in Scotland after a Storm'] },
      { name: 'Musée des Beaux-Arts', city: 'Caen', url: 'https://mba.caen.fr', works: ['Scottish Landscape'] },
      { name: 'MARQ – Musée d’Art Roger-Quilliot', city: 'Clermont-Ferrand', url: 'https://www.clermontmetropole.eu/bouger-se-divertir/le-dynamisme-culturel/les-musees-de-clermont-auvergne-metropole/marq-musee-dart-roger-quilliot/', works: ['The Acrobats'] },
      { name: 'MuMa – Musée d’art moderne André Malraux', city: 'Le Havre', url: 'https://www.muma-lehavre.fr', works: ['Sister of Charity Saving a Child'] },
      { name: 'Musée Saint-Loup', city: 'Troyes', url: 'https://www.musees-troyes.com', works: ['Ruins of Three Castles'] },
      { name: 'Musée d’art et d’histoire', city: 'Langres', url: 'https://musees-langres.fr', works: ['Young Italian Woman at Prayer'] },
      { name: 'Musée d’Art', city: 'Toulon', url: 'https://toulon.fr', works: ['Landscape with Herd', 'Mountain Torrent'] },
    ],
  },
  {
    country: 'United Kingdom',
    museums: [
      { name: 'Glynn Vivian Art Gallery', city: 'Swansea', url: 'https://www.swansea.gov.uk/glynnvivian', works: ['Christ Leaving the Praetorium', 'Judith with the Head of Holofernes', 'Madame Adelina Patti', 'Ecce Homo', 'Genius Kindled by Fame', 'The Bather'] },
      { name: 'Walker Art Gallery', city: 'Liverpool', url: 'https://www.liverpoolmuseums.org.uk/walker-art-gallery', works: ['Flower Sellers of London'] },
      { name: 'Royal Collection', city: 'London', url: 'https://www.rct.uk', works: ['The Psalterion', 'Loch Carron', 'A Highland Landscape'] },
      { name: 'London Museum', city: 'London', url: 'https://www.londonmuseum.org.uk', works: ['A Poor-House'] },
      { name: 'Kelvingrove Art Gallery and Museum', city: 'Glasgow', url: 'https://www.glasgowlife.org.uk/museums/venues/kelvingrove-art-gallery-and-museum', works: ['Glen Massan'] },
      { name: 'National Galleries of Scotland', city: 'Edinburgh', url: 'https://www.nationalgalleries.org', works: ['Souvenir of Loch Carron'] },
      { name: 'Leeds Art Gallery', city: 'Leeds', url: 'https://museumsandgalleries.leeds.gov.uk/leeds-art-gallery/', works: ['Dawn, Souvenir of the Alps'] },
      { name: 'Museums Sheffield', city: 'Sheffield', url: 'https://www.sheffieldmuseums.org.uk', works: ['Three Figures'] },
    ],
  },
  {
    country: 'United States',
    museums: [
      { name: 'The Metropolitan Museum of Art', city: 'New York', url: 'https://www.metmuseum.org', works: ['Don Quixote and Sancho Panza Entertained by Basil and Quiteria', 'An Englishman at Mabille'] },
      { name: 'Dahesh Museum of Art', city: 'New York', url: 'https://www.daheshmuseum.org', works: ['The Black Eagle of Prussia'] },
      { name: 'Museum of Fine Arts, Houston', city: 'Houston', url: 'https://www.mfah.org', works: ['The House of Caiaphas', 'Christ on the Cross'] },
      { name: 'Museum of Fine Arts', city: 'Boston', url: 'https://www.mfa.org', works: ['Summer'] },
      { name: 'Art Institute of Chicago', city: 'Chicago', url: 'https://www.artic.edu', works: ['Alpine Scene'] },
      { name: 'Chrysler Museum of Art', city: 'Norfolk, Virginia', url: 'https://chrysler.org', works: ['The Neophyte (First Experience of the Monastery)'] },
      { name: 'Virginia Museum of Fine Arts', city: 'Richmond', url: 'https://www.vmfa.museum', works: ['A Family of Spanish Poachers'] },
      { name: 'Walters Art Museum', city: 'Baltimore', url: 'https://thewalters.org', works: ['Landscape in Scotland'] },
      { name: 'Newfields – Indianapolis Museum of Art', city: 'Indianapolis', url: 'https://discovernewfields.org', works: ['Torrent in the Highlands', 'two scenes from Don Quixote'] },
      { name: 'Toledo Museum of Art', city: 'Toledo, Ohio', url: 'https://www.toledomuseum.org', works: ['Scottish Highlands', 'The Mocking of Christ'] },
      { name: 'Saint Louis Art Museum', city: 'St. Louis', url: 'https://www.slam.org', works: ['Loch Lomond'] },
      { name: 'Detroit Institute of Arts', city: 'Detroit', url: 'https://dia.org', works: ['Stream in Mountains at Dusk'] },
      { name: 'Harvard Art Museums', city: 'Cambridge, Massachusetts', url: 'https://harvardartmuseums.org', works: ['Sunset in Alsace'] },
      { name: 'Smith College Museum of Art', city: 'Northampton, Massachusetts', url: 'https://scma.smith.edu', works: ['The Death of Rossini'] },
      { name: 'Davis Museum', city: 'Wellesley, Massachusetts', url: 'https://www.wellesley.edu/davismuseum', works: ['Christ at Calvary'] },
      { name: 'Frances Lehman Loeb Art Center', city: 'Poughkeepsie, New York', url: 'https://www.vassar.edu/theloeb', works: ['The Defence of Paris'] },
      { name: 'Arnot Art Museum', city: 'Elmira, New York', url: 'https://www.arnotartmuseum.org', works: ['Soldier’s Farewell'] },
      { name: 'Princeton University Art Museum', city: 'Princeton', url: 'https://artmuseum.princeton.edu', works: ['Portrait of a Lady'] },
      { name: 'Carnegie Museum of Art', city: 'Pittsburgh', url: 'https://carnegieart.org', works: ['Deer in a Pine Forest (Vosges)'] },
      { name: 'Denver Art Museum', city: 'Denver', url: 'https://www.denverartmuseum.org', works: ['The Family of Street Acrobats: The Injured Child'] },
      { name: 'Joslyn Art Museum', city: 'Omaha', url: 'https://joslyn.org', works: ['Mountain Landscape'] },
      { name: 'Phoenix Art Museum', city: 'Phoenix', url: 'https://phxart.org', works: ['The Deluge'] },
      { name: 'Haggerty Museum of Art', city: 'Milwaukee', url: 'https://www.marquette.edu/haggerty-museum/', works: ['The Deluge'] },
      { name: 'San Diego Museum of Art', city: 'San Diego', url: 'https://www.sdmart.org', works: ['The Murder of Riccio'] },
    ],
  },
  {
    country: 'Canada',
    museums: [
      { name: 'Art Gallery of Hamilton', city: 'Hamilton, Ontario', url: 'https://www.artgalleryofhamilton.com', works: ['The Triumph of Christianity over Paganism', 'The Dream of Claudia Procula', 'The Monk’s Dream', 'Street Scene in Spain'] },
      { name: 'National Gallery of Canada', city: 'Ottawa', url: 'https://www.gallery.ca', works: ['Souvenir of Loch Lomond'] },
    ],
  },
  { country: 'Belgium', museums: [{ name: 'Museum voor Schone Kunsten (MSK)', city: 'Ghent', url: 'https://www.mskgent.be', works: ['Rome in Flames'] }] },
  { country: 'Germany', museums: [
    { name: 'Städel Museum', city: 'Frankfurt', url: 'https://www.staedelmuseum.de', works: ['Alpine Landscape with Stream'] },
    { name: 'Bayerische Staatsgemäldesammlungen', city: 'Munich', url: 'https://www.pinakothek.de', works: ['Glory'] },
    { name: 'Saarlandmuseum', city: 'Saarbrücken', url: 'https://www.kulturbesitz.de', works: ['Kitchen of the Grand Hôtel, Paris'] },
  ] },
  { country: 'Netherlands', museums: [{ name: 'Museum Arnhem', city: 'Arnhem', url: 'https://www.museumarnhem.nl', works: ['The Sculptor'] }] },
  { country: 'Hungary', museums: [{ name: 'Hungarian National Gallery', city: 'Budapest', url: 'https://en.mng.hu', works: ['Young Woman with a White Scarf'] }] },
  { country: 'Russia', museums: [{ name: 'State Hermitage Museum', city: 'Saint Petersburg', url: 'https://www.hermitagemuseum.org', works: ['Gorge'] }] },
  { country: 'Japan', museums: [
    { name: 'National Museum of Western Art', city: 'Tokyo', url: 'https://www.nmwa.go.jp/en/', works: ['La Siesta, Memory of Spain'] },
    { name: 'Shimane Art Museum', city: 'Matsue', url: 'https://www.shimane-art-museum.jp', works: ['Scottish Landscape'] },
    { name: 'Tochigi Prefectural Museum of Fine Arts', city: 'Utsunomiya', url: 'https://www.art.pref.tochigi.lg.jp', works: ['The Spirit of Autumn'] },
  ] },
  { country: 'Taiwan', museums: [{ name: 'Chimei Museum', city: 'Tainan', url: 'https://www.chimeimuseum.org', works: ['Andromeda'] }] },
  { country: 'Australia', museums: [{ name: 'National Gallery of Victoria', city: 'Melbourne', url: 'https://www.ngv.vic.gov.au', works: ['Little Red Riding Hood'] }] },
  { country: 'Mexico', museums: [{ name: 'Museo Soumaya', city: 'Mexico City', url: 'https://www.museosoumaya.org', works: ['Jeremiah Preaching to His Followers'] }] },
  { country: 'Puerto Rico', museums: [{ name: 'Museo de Arte de Ponce', city: 'Ponce', url: 'https://www.museoarteponce.org', works: ['The Serenade', 'The Crucifixion (sketch)'] }] },
];

export const elsewhere = [
  {
    title: 'Monument to Alexandre Dumas',
    place: 'Place du Général-Catroux, Paris 17e',
    note: 'Doré was also a sculptor. His monument to the author of The Three Musketeers was unveiled in November 1883, ten months after his own death.',
    url: 'https://commons.wikimedia.org/wiki/Category:Monument_Dumas_(Paris)',
  },
  {
    title: 'His grave',
    place: 'Père-Lachaise Cemetery, Paris',
    note: 'Doré died in Paris on 23 January 1883, aged fifty-one, and is buried at Père-Lachaise.',
    url: 'https://commons.wikimedia.org/wiki/Category:Grave_of_Gustave_Dor%C3%A9_(P%C3%A8re-Lachaise,_division_22)',
  },
];

export const inPrint = [
  { name: 'Gallica (BnF)', what: 'Scans of the original French editions, including London: A Pilgrimage.', url: 'https://gallica.bnf.fr/services/engine/search/sru?operation=searchRetrieve&version=1.2&query=%28gallica%20all%20%22Gustave%20Dor%C3%A9%22%29' },
  { name: 'Internet Archive', what: 'Complete illustrated books, free to read and download.', url: 'https://archive.org/search?query=%22Gustave+Dor%C3%A9%22&and%5B%5D=mediatype%3A%22texts%22' },
  { name: 'Wikimedia Commons', what: 'Thousands of high-resolution scans of the engravings, free to reuse.', url: 'https://commons.wikimedia.org/wiki/Category:Gustave_Dor%C3%A9' },
];

export const museumCount = index.reduce((n, c) => n + c.museums.length, 0);
export const countryCount = index.length;
