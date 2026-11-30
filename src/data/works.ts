export interface Plate {
  /** Image slug: src/assets/art/<slug>.jpg, listed in sources.json */
  slug: string;
  title: string;
  /** Lines from the text the plate illustrates */
  quote?: string;
  /** Translation of the quote, shown when the quote is not in the page language */
  translation?: string;
  /** Where in the book: canto, book & lines, chapter, verse… */
  ref: string;
  /** Short curator's note */
  note?: string;
  alt: string;
}

export interface Room {
  id: string;
  numeral: string;
  title: string;
  /** Compact label for the room bar */
  short: string;
  author: string;
  year: number;
  wall: string;
  plates: Plate[];
}

export const rooms: Room[] = [
  {
    id: 'inferno',
    numeral: 'I',
    title: 'The Inferno',
    short: 'Inferno',
    author: 'Dante Alighieri',
    year: 1861,
    wall:
      'Doré was not yet thirty when his Inferno appeared, and he paid for it himself because his publisher doubted anyone would buy so costly a folio. It made him famous across Europe. Across the book, Dante and Virgil go down through circles of rock, fire and ice, and the darkness grows with every canto.',
    plates: [
      {
        slug: 'inf-dark-wood',
        title: 'The Dark Wood',
        quote: 'In the midway of this our mortal life,\nI found me in a gloomy wood, astray',
        ref: 'Canto I',
        alt: 'Dante, small and alone, stands among the twisted trunks of a vast, dark forest.',
      },
      {
        slug: 'inf-charon',
        title: 'Charon, Ferryman of the Dead',
        quote: 'And lo! toward us in a bark\nComes on an old man, hoary white with eld',
        ref: 'Canto III',
        alt: 'The old ferryman Charon, white-bearded and muscular, rows his boat through churning black water toward the viewer.',
      },
      {
        slug: 'inf-francesca',
        title: 'Paolo and Francesca',
        ref: 'Canto V',
        note: 'The lovers of Rimini are swept forever on the winds of the second circle. Doré also painted the scene in oil.',
        alt: 'Two pale lovers embrace as they drift on a dark wind above a rocky landscape.',
      },
      {
        slug: 'inf-lucifer',
        title: 'Lucifer, King of Hell',
        quote: 'The emperor, who sways\nThe realm of sorrow, at mid breast from the ice\nStood forth',
        ref: 'Canto XXXIV',
        alt: 'A colossal winged Lucifer sits frozen to the chest in a lake of ice beneath icicled vaults, while two tiny figures watch.',
      },
    ],
  },
  {
    id: 'paradise-lost',
    numeral: 'II',
    title: 'Paradise Lost',
    short: 'Paradise Lost',
    author: 'John Milton',
    year: 1866,
    wall:
      'In Doré’s fifty plates for Milton’s epic, Satan is the hero: a fallen angel crossing chaos on bat’s wings, small beneath immense skies. Light does moral work here. It breaks through the clouds of heaven and falls, cold and indifferent, on the damned.',
    plates: [
      {
        slug: 'pl-fall-rebel-angels',
        title: 'The Fall of the Rebel Angels',
        quote: 'Him the Almighty Power\nHurled headlong flaming from th’ ethereal sky',
        ref: 'Book I, lines 44–45',
        alt: 'A tangle of falling angels plunges from a burst of light at the top of the image into darkness below.',
      },
      {
        slug: 'pl-satan-rises',
        title: 'Satan Rises from the Burning Lake',
        quote: 'Forthwith upright he rears from off the pool\nHis mighty stature',
        ref: 'Book I, lines 221–222',
        alt: 'Satan stands on a rock above a fiery lake, spear in hand, with a fallen companion in the waves below.',
      },
      {
        slug: 'pl-gates-of-hell',
        title: 'At the Gates of Hell',
        quote: 'Before the gates there sat\nOn either side a formidable Shape',
        ref: 'Book II, lines 648–649',
        alt: 'Satan, winged and armed, confronts shadowy figures between great columns at the gates of Hell.',
      },
      {
        slug: 'pl-satan-flight',
        title: 'Satan’s Flight to Earth',
        quote: 'toward the coast of earth beneath,\nDown from the ecliptic, sped with hoped success,\nThrows his steep flight in many an aery wheel',
        ref: 'Book III, lines 740–742',
        note: 'The plate on this exhibition’s poster.',
        alt: 'Satan, with bat wings outstretched, dives headfirst through shafts of starlight toward the curve of the Earth.',
      },
      {
        slug: 'pl-me-miserable',
        title: 'Me Miserable!',
        quote: 'Me miserable! which way shall I fly\nInfinite wrath, and infinite despair?',
        ref: 'Book IV, lines 73–74',
        alt: 'Satan crouches in despair against a cliff, his huge bat wings folded around him.',
      },
    ],
  },
  {
    id: 'bible',
    numeral: 'III',
    title: 'The Holy Bible',
    short: 'The Bible',
    author: 'La Grande Bible de Tours',
    year: 1866,
    wall:
      'More than two hundred engravings made this one of the most reproduced illustrated books of the century. Doré staged scripture like grand opera, with packed crowds, catastrophes and shafts of divine light, and his images went on to shape how cinema pictured the Bible.',
    plates: [
      {
        slug: 'bib-creation-light',
        title: 'The Creation of Light',
        quote: 'And God said, Let there be light: and there was light.',
        ref: 'Genesis 1:3',
        alt: 'A robed figure of God parts the clouds as radiant beams of light pour out across the void.',
      },
      {
        slug: 'bib-deluge',
        title: 'The Deluge',
        quote: 'And the waters prevailed exceedingly upon the earth',
        ref: 'Genesis 7:19',
        alt: 'Desperate people and a tiger cling to the last rock above the flood, pushing children upward as the waves rise.',
      },
      {
        slug: 'bib-babel',
        title: 'The Confusion of Tongues',
        quote: 'Therefore is the name of it called Babel; because the LORD did there confound the language of all the earth',
        ref: 'Genesis 11:9',
        alt: 'Crowds scatter in confusion at the foot of the immense spiralling Tower of Babel.',
      },
      {
        slug: 'bib-leviathan',
        title: 'The Destruction of Leviathan',
        quote: 'the LORD with his sore and great and strong sword shall punish leviathan the piercing serpent',
        ref: 'Isaiah 27:1',
        alt: 'An angel descends from the clouds with a sword to strike a huge sea serpent coiling in the waves.',
      },
    ],
  },
  {
    id: 'don-quixote',
    numeral: 'IV',
    title: 'Don Quixote',
    short: 'Don Quixote',
    author: 'Miguel de Cervantes',
    year: 1863,
    wall:
      'Doré travelled through Spain to study its light, its villages and the plains of La Mancha. Out of that journey came the gaunt, dreaming knight we still picture today: tender and absurd, half-drowned in books and lost in his own imagination.',
    plates: [
      {
        slug: 'dq-disorderly-notions',
        title: 'A World of Disorderly Notions',
        quote: 'A world of disorderly notions, picked out of his books, crowded into his imagination.',
        ref: 'Part I, Chapter 1',
        alt: 'Don Quixote sits reading with a raised sword while knights, damsels, monsters and dragons from his books swarm around his chair.',
      },
      {
        slug: 'dq-windmills',
        title: 'The Adventure of the Windmills',
        ref: 'Part I, Chapter 8',
        alt: 'Don Quixote and his horse are flung into the air by the sail of a windmill while Sancho Panza rushes toward him.',
      },
      {
        slug: 'dq-enchanted',
        title: 'The Enchantment of Don Quixote',
        ref: 'Part I, Chapter 46',
        note: 'Convinced he has been bewitched, the knight is carried home in a wooden cage.',
        alt: 'A close view of the weary, bearded Don Quixote sitting on straw inside a wooden cage.',
      },
    ],
  },
  {
    id: 'ancient-mariner',
    numeral: 'V',
    title: 'The Rime of the Ancient Mariner',
    short: 'Ancient Mariner',
    author: 'Samuel Taylor Coleridge',
    year: 1876,
    wall:
      'Coleridge’s ballad of a sailor who kills an albatross and is cursed for it gave Doré his loneliest images: a ship locked in ice, a man alone among the dead, sea-serpents coiling in the moonlight. These are the quietest plates in the exhibition, and perhaps the most frightening.',
    plates: [
      {
        slug: 'am-albatross',
        title: 'The Albatross',
        quote: 'At length did cross an Albatross,\nThorough the fog it came',
        ref: 'Part I',
        alt: 'Frost-covered sailors crowd the deck of an icebound ship, feeding an albatross that has landed among them.',
      },
      {
        slug: 'am-ice',
        title: 'The Ice Was All Around',
        quote: 'The ice was here, the ice was there,\nThe ice was all around',
        ref: 'Part I',
        alt: 'A tiny ship sits trapped between towering cliffs of ice beneath a pale halo in the sky.',
      },
      {
        slug: 'am-dice',
        title: 'Death and Life-in-Death',
        quote: 'The naked hulk alongside came,\nAnd the twain were casting dice',
        ref: 'Part III',
        alt: 'A hooded figure sits among the rigging of a ghostly ship, playing dice for the souls of the crew.',
      },
      {
        slug: 'am-water-snakes',
        title: 'The Water-Snakes',
        quote: 'Beyond the shadow of the ship,\nI watched the water-snakes',
        ref: 'Part IV',
        alt: 'The mariner leans from the deck amid his dead shipmates, gazing at sea-serpents curling in the glittering water.',
      },
    ],
  },
  {
    id: 'london',
    numeral: 'VI',
    title: 'London: A Pilgrimage',
    short: 'London',
    author: 'with Blanchard Jerrold',
    year: 1872,
    wall:
      'For this book Doré walked the city with the journalist Blanchard Jerrold, often at night and sometimes under police escort. The result sets the glamour of the West End against the crowded rookeries of the East End. Critics called it exaggerated, and social reformers called it true.',
    plates: [
      {
        slug: 'ldn-over-rail',
        title: 'Over London — by Rail',
        ref: 'Chapter XV, “Humble Industries”',
        alt: 'Seen from a railway viaduct, rows of identical back-to-back houses and tiny yards stretch away under smoke.',
      },
      {
        slug: 'ldn-ludgate',
        title: 'Ludgate Hill — A Block in the Street',
        ref: 'Chapter XIV, “Work-a-day London”',
        alt: 'Carts, omnibuses and crowds jam the street beneath a railway bridge, with the dome of St Paul’s rising behind.',
      },
      {
        slug: 'ldn-wentworth',
        title: 'Wentworth Street, Whitechapel',
        ref: 'Chapter XV, “Humble Industries”',
        alt: 'A narrow Whitechapel street crowded with ragged families, children and traders beneath washing lines.',
      },
      {
        slug: 'ldn-newgate',
        title: 'Newgate — Exercise Yard',
        ref: 'Chapter XVII, “Under Lock and Key”',
        note: 'Vincent van Gogh painted his own version, Prisoners Exercising, in 1890.',
        alt: 'Prisoners walk in a slow circle at the bottom of a high-walled prison yard.',
      },
    ],
  },
  {
    id: 'the-raven',
    numeral: 'VII',
    title: 'The Raven',
    short: 'The Raven',
    author: 'Edgar Allan Poe',
    year: 1884,
    wall:
      'Doré’s last book, published in New York the year after his death. Poe’s grieving narrator and his midnight visitor are drawn with a late, softened hand, all fog and candle-smoke. It is a fitting coda for an artist who spent his life picturing the dark.',
    plates: [
      {
        slug: 'rv-death-globe',
        title: 'Dreaming Dreams',
        quote: 'Doubting, dreaming dreams no mortal ever dared to dream before',
        ref: 'Stanza 5',
        alt: 'A shrouded figure of Death sits on top of the globe among clouds as a raven flies below.',
      },
      {
        slug: 'rv-window',
        title: 'The Shutter',
        quote: 'Open here I flung the shutter, when, with many a flirt and flutter,\nIn there stepped a stately Raven',
        ref: 'Stanza 7',
        alt: 'Seen from outside a dark, ivy-covered building, a raven sits at the open window.',
      },
      {
        slug: 'rv-shadow',
        title: 'Nevermore',
        quote: 'And my soul from out that shadow that lies floating on the floor\nShall be lifted — nevermore!',
        ref: 'Stanza 18',
        alt: 'The narrator lies collapsed on the floor beneath the shadow of the raven perched above the door.',
      },
    ],
  },
];

/** Flat, numbered list of every plate — catalogue numbers run through the whole show. */
export const catalogue = rooms.flatMap((room) =>
  room.plates.map((plate) => ({ ...plate, room })),
).map((p, i) => ({ ...p, no: i + 1 }));
