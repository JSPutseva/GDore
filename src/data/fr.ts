/**
 * French translations of the exhibition content, keyed to the English data in works.ts, timeline.ts and collections.ts.
 * Write ordinary spaces before ; : ! ? and inside « » — they are converted to narrow no-break spaces at build time.
 *
 * Quotations: Bible verses use Louis Segond (1910). Dante (Italian), Cervantes (Spanish), Milton, Coleridge and Poe
 * (English) are quoted in the original, with a free French translation in `translation`.
 */

export const rooms: Record<string, { title: string; short: string; author: string; wall: string }> = {
  inferno: {
    title: 'L’Enfer',
    short: 'L’Enfer',
    author: 'Dante Alighieri',
    wall: 'Doré n’avait pas encore trente ans lorsque parut son Enfer, qu’il finança lui-même : l’éditeur doutait qu’un in-folio aussi coûteux trouve preneur. Le livre le rendit célèbre dans toute l’Europe. De cercle en cercle, Dante et Virgile descendent à travers la roche, le feu et la glace, et l’obscurité s’épaissit à chaque chant.',
  },
  'paradise-lost': {
    title: 'Le Paradis perdu',
    short: 'Paradis perdu',
    author: 'John Milton',
    wall: 'Dans les cinquante planches que Doré consacre à l’épopée de Milton, le héros est Satan : un ange déchu qui traverse le chaos sur des ailes de chauve-souris, minuscule sous des cieux immenses. La lumière y a une portée morale : elle perce les nuées du ciel et tombe, froide et indifférente, sur les damnés.',
  },
  bible: {
    title: 'La Sainte Bible',
    short: 'La Bible',
    author: 'La Grande Bible de Tours',
    wall: 'Plus de deux cents gravures firent de ce livre l’un des ouvrages illustrés les plus reproduits du siècle. Doré met en scène l’Écriture comme un grand opéra, avec ses foules compactes, ses catastrophes et ses rais de lumière divine, et ses images allaient façonner la manière dont le cinéma représente la Bible.',
  },
  'don-quixote': {
    title: 'Don Quichotte',
    short: 'Don Quichotte',
    author: 'Miguel de Cervantès',
    wall: 'Doré parcourut l’Espagne pour en étudier la lumière, les villages et les plaines de la Manche. De ce voyage naquit le chevalier décharné et rêveur que nous imaginons encore aujourd’hui : tendre et absurde, à demi noyé dans ses livres et perdu dans sa propre imagination.',
  },
  'ancient-mariner': {
    title: 'La Complainte du vieux marin',
    short: 'Le Vieux Marin',
    author: 'Samuel Taylor Coleridge',
    wall: 'La ballade de Coleridge, celle d’un marin qui tue un albatros et en est maudit, inspira à Doré ses images les plus solitaires : un navire pris dans les glaces, un homme seul parmi les morts, des serpents de mer ondoyant au clair de lune. Ce sont les planches les plus silencieuses de l’exposition, et peut-être les plus effrayantes.',
  },
  london: {
    title: 'Londres, un pèlerinage',
    short: 'Londres',
    author: 'avec Blanchard Jerrold',
    wall: 'Pour ce livre, Doré arpenta la ville avec le journaliste Blanchard Jerrold, souvent de nuit et parfois sous escorte policière. Il en résulte un contraste saisissant entre le faste du West End et les taudis surpeuplés de l’East End. Les critiques le jugèrent exagéré ; les réformateurs sociaux, fidèle.',
  },
  'the-raven': {
    title: 'Le Corbeau',
    short: 'Le Corbeau',
    author: 'Edgar Allan Poe',
    wall: 'Le dernier livre de Doré, publié à New York l’année qui suivit sa mort. Le narrateur endeuillé de Poe et son visiteur de minuit y sont dessinés d’une main tardive et adoucie, toute de brume et de fumée de chandelle. Une coda juste pour un artiste qui passa sa vie à peindre les ténèbres.',
  },
};

export const plates: Record<
  string,
  { title: string; ref: string; alt: string; quote?: string; translation?: string; note?: string }
> = {
  'inf-dark-wood': {
    title: 'La Forêt obscure',
    ref: 'Chant I',
    quote: 'Nel mezzo del cammin di nostra vita\nmi ritrovai per una selva oscura',
    translation: 'Au milieu du chemin de notre vie, je me retrouvai dans une forêt obscure',
    alt: 'Dante, petit et seul, se tient parmi les troncs tordus d’une vaste forêt sombre.',
  },
  'inf-charon': {
    title: 'Charon, passeur des morts',
    ref: 'Chant III',
    quote: 'Ed ecco verso noi venir per nave\nun vecchio, bianco per antico pelo',
    translation: 'Et voici venir vers nous, sur une barque, un vieillard blanchi par les ans',
    alt: 'Le vieux passeur Charon, barbe blanche et corps puissant, rame sur une eau noire et tourmentée vers le spectateur.',
  },
  'inf-francesca': {
    title: 'Paolo et Francesca',
    ref: 'Chant V',
    note: 'Les amants de Rimini sont emportés pour l’éternité par les vents du deuxième cercle. Doré a aussi peint la scène à l’huile.',
    alt: 'Deux amants pâles, enlacés, dérivent sur un vent sombre au-dessus d’un paysage rocheux.',
  },
  'inf-lucifer': {
    title: 'Lucifer, roi de l’Enfer',
    ref: 'Chant XXXIV',
    quote: 'Lo ’mperador del doloroso regno\nda mezzo ’l petto uscia fuor de la ghiaccia',
    translation: 'L’empereur du royaume de douleur sortait de la glace jusqu’à mi-poitrine',
    alt: 'Un Lucifer colossal et ailé, pris jusqu’à la poitrine dans un lac de glace sous des voûtes hérissées de stalactites, tandis que deux minuscules silhouettes l’observent.',
  },
  'pl-fall-rebel-angels': {
    title: 'La Chute des anges rebelles',
    ref: 'Livre I, vers 44-45',
    quote: 'Him the Almighty Power\nHurled headlong flaming from th’ ethereal sky',
    translation: 'La Puissance toute-puissante le précipita, la tête la première, en flammes, du haut du ciel éthéré',
    alt: 'Un enchevêtrement d’anges déchus plonge d’une gerbe de lumière, en haut de l’image, vers les ténèbres.',
  },
  'pl-satan-rises': {
    title: 'Satan se dresse sur le lac de feu',
    ref: 'Livre I, vers 221-222',
    quote: 'Forthwith upright he rears from off the pool\nHis mighty stature',
    translation: 'Aussitôt il dresse hors du lac sa haute stature',
    alt: 'Satan, debout sur un rocher au-dessus d’un lac de feu, lance à la main, un compagnon déchu dans les vagues en contrebas.',
  },
  'pl-gates-of-hell': {
    title: 'Aux portes de l’Enfer',
    ref: 'Livre II, vers 648-649',
    quote: 'Before the gates there sat\nOn either side a formidable Shape',
    translation: 'Devant les portes était assise, de chaque côté, une forme redoutable',
    alt: 'Satan, ailé et armé, affronte des figures obscures entre de grandes colonnes, aux portes de l’Enfer.',
  },
  'pl-satan-flight': {
    title: 'Le Vol de Satan vers la Terre',
    ref: 'Livre III, vers 740-742',
    quote: 'toward the coast of earth beneath,\nDown from the ecliptic, sped with hoped success,\nThrows his steep flight in many an aery wheel',
    translation: 'vers la côte de la terre, en bas, depuis l’écliptique, filant avec l’espoir du succès, il précipite son vol en maints tourbillons aériens',
    note: 'La planche de l’affiche de cette exposition.',
    alt: 'Satan, ailes de chauve-souris déployées, plonge la tête la première à travers des rais de lumière étoilée vers la courbe de la Terre.',
  },
  'pl-me-miserable': {
    title: 'Misérable que je suis !',
    ref: 'Livre IV, vers 73-74',
    quote: 'Me miserable! which way shall I fly\nInfinite wrath, and infinite despair?',
    translation: 'Misérable que je suis ! Par où fuir la colère infinie et l’infini désespoir ?',
    alt: 'Satan, accroupi contre une falaise, désespéré, ses immenses ailes de chauve-souris repliées autour de lui.',
  },
  'bib-creation-light': {
    title: 'La Création de la lumière',
    ref: 'Genèse 1, 3',
    quote: 'Dieu dit : Que la lumière soit ! Et la lumière fut.',
    alt: 'Une figure de Dieu drapée écarte les nuages, tandis que des rayons de lumière se répandent dans le vide.',
  },
  'bib-deluge': {
    title: 'Le Déluge',
    ref: 'Genèse 7, 19',
    quote: 'Les eaux grossirent de plus en plus, et toutes les hautes montagnes qui sont sous le ciel entier furent couvertes.',
    alt: 'Des gens désespérés et un tigre s’accrochent au dernier rocher émergé, poussant les enfants vers le haut tandis que les eaux montent.',
  },
  'bib-babel': {
    title: 'La Confusion des langues',
    ref: 'Genèse 11, 9',
    quote: 'C’est pourquoi on l’appela du nom de Babel, car c’est là que l’Éternel confondit le langage de toute la terre',
    alt: 'Des foules se dispersent dans la confusion au pied de l’immense tour de Babel en spirale.',
  },
  'bib-leviathan': {
    title: 'La Destruction du Léviathan',
    ref: 'Ésaïe 27, 1',
    quote: 'En ce jour, l’Éternel frappera de sa dure, grande et forte épée le léviathan, serpent fuyard',
    alt: 'Un ange descend des nuées, l’épée à la main, pour frapper un énorme serpent de mer enroulé dans les vagues.',
  },
  'dq-disorderly-notions': {
    title: 'Un monde d’idées désordonnées',
    ref: 'Première partie, chapitre I',
    quote: 'Llenósele la fantasía de todo aquello que leía en los libros',
    translation: 'Son imagination se remplit de tout ce qu’il lisait dans les livres',
    alt: 'Don Quichotte lit, l’épée levée, tandis que chevaliers, demoiselles, monstres et dragons sortis de ses livres tourbillonnent autour de son fauteuil.',
  },
  'dq-windmills': {
    title: 'L’Aventure des moulins à vent',
    ref: 'Première partie, chapitre VIII',
    alt: 'Don Quichotte et son cheval sont projetés en l’air par l’aile d’un moulin tandis que Sancho Panza accourt.',
  },
  'dq-enchanted': {
    title: 'L’Enchantement de Don Quichotte',
    ref: 'Première partie, chapitre XLVI',
    note: 'Persuadé d’avoir été ensorcelé, le chevalier est ramené chez lui dans une cage de bois.',
    alt: 'Gros plan sur Don Quichotte, las et barbu, assis sur de la paille dans une cage de bois.',
  },
  'am-albatross': {
    title: 'L’Albatros',
    ref: 'Première partie',
    quote: 'At length did cross an Albatross,\nThorough the fog it came',
    translation: 'Enfin passa un albatros ; il vint à travers le brouillard',
    alt: 'Des marins couverts de givre se pressent sur le pont d’un navire pris dans les glaces et nourrissent un albatros posé parmi eux.',
  },
  'am-ice': {
    title: 'La glace était partout',
    ref: 'Première partie',
    quote: 'The ice was here, the ice was there,\nThe ice was all around',
    translation: 'La glace était ici, la glace était là, la glace était tout autour',
    alt: 'Un navire minuscule pris entre des falaises de glace, sous un halo pâle dans le ciel.',
  },
  'am-dice': {
    title: 'La Mort et la Vie-dans-la-Mort',
    ref: 'Troisième partie',
    quote: 'The naked hulk alongside came,\nAnd the twain were casting dice',
    translation: 'La coque nue vint bord à bord, et les deux jouaient aux dés',
    alt: 'Une figure encapuchonnée, assise dans le gréement d’un navire fantôme, joue aux dés l’âme de l’équipage.',
  },
  'am-water-snakes': {
    title: 'Les Serpents de mer',
    ref: 'Quatrième partie',
    quote: 'Beyond the shadow of the ship,\nI watched the water-snakes',
    translation: 'Au-delà de l’ombre du navire, je regardais les serpents de mer',
    alt: 'Le marin se penche du pont parmi ses compagnons morts et contemple des serpents de mer ondulant dans l’eau scintillante.',
  },
  'ldn-over-rail': {
    title: 'Au-dessus de Londres, en train',
    ref: 'Chapitre XV, « Humbles métiers »',
    alt: 'Vu d’un viaduc ferroviaire, des rangées de maisons identiques adossées et de minuscules cours s’étendent sous la fumée.',
  },
  'ldn-ludgate': {
    title: 'Ludgate Hill, un embouteillage',
    ref: 'Chapitre XIV, « Le Londres laborieux »',
    alt: 'Charrettes, omnibus et foule encombrent la rue sous un pont ferroviaire, le dôme de Saint-Paul s’élevant derrière.',
  },
  'ldn-wentworth': {
    title: 'Wentworth Street, Whitechapel',
    ref: 'Chapitre XV, « Humbles métiers »',
    alt: 'Une rue étroite de Whitechapel bondée de familles en haillons, d’enfants et de marchands sous des cordes à linge.',
  },
  'ldn-newgate': {
    title: 'Newgate, la cour d’exercice',
    ref: 'Chapitre XVII, « Sous les verrous »',
    note: 'Vincent van Gogh en a peint sa propre version, La Ronde des prisonniers, en 1890.',
    alt: 'Des prisonniers tournent lentement en rond au fond d’une cour de prison aux hauts murs.',
  },
  'rv-death-globe': {
    title: 'Rêvant des rêves',
    ref: 'Strophe 5',
    quote: 'Doubting, dreaming dreams no mortal ever dared to dream before',
    translation: 'Doutant, rêvant des rêves qu’aucun mortel n’avait jamais osé rêver',
    alt: 'Une Mort drapée d’un linceul est assise sur le globe parmi les nuages, tandis qu’un corbeau vole en dessous.',
  },
  'rv-window': {
    title: 'Le Volet',
    ref: 'Strophe 7',
    quote: 'Open here I flung the shutter, when, with many a flirt and flutter,\nIn there stepped a stately Raven',
    translation: 'J’ouvris alors le volet et, dans un grand battement d’ailes, entra un majestueux corbeau',
    alt: 'Vu de l’extérieur d’un bâtiment sombre couvert de lierre, un corbeau se tient à la fenêtre ouverte.',
  },
  'rv-shadow': {
    title: 'Jamais plus',
    ref: 'Strophe 18',
    quote: 'And my soul from out that shadow that lies floating on the floor\nShall be lifted — nevermore!',
    translation: 'Et mon âme, hors de cette ombre qui flotte sur le plancher, ne s’élèvera — jamais plus !',
    alt: 'Le narrateur gît effondré sur le sol, sous l’ombre du corbeau perché au-dessus de la porte.',
  },
};

export const intro = [
  'Gustave Doré a dessiné l’imaginaire du dix-neuvième siècle. Presque sans formation, publié à quinze ans, il a transformé les grands livres de l’Europe, de Dante à Milton, de Cervantès à la Bible, en images si complètes que, pour des générations de lecteurs, l’Enfer a eu le visage que Doré lui avait donné.',
  'Il dessinait directement sur le bois, et une équipe de maîtres graveurs, parmi lesquels Héliodore Pisan et Adolphe Pannemaker, taillait ses lavis en traits assez fins pour rendre des tempêtes de lumière, des cathédrales de nuages et des foules de milliers de personnes. Imprimés à d’immenses tirages, ses livres touchèrent un nouveau public de masse. Leurs visions ont façonné le cinéma et l’art fantastique.',
];

/** Same order and length as timeline in timeline.ts */
export const timeline: { title: string; text: string }[] = [
  {
    title: 'Strasbourg',
    text: 'Paul Gustave Louis Christophe Doré naît le 6 janvier, fils d’un ingénieur. Enfant, il dessine sans cesse ; les Vosges et la cathédrale gothique de Strasbourg le marqueront toute sa vie.',
  },
  {
    title: 'Paris, à quinze ans',
    text: 'Lors d’un séjour à Paris, il entre dans le bureau de l’éditeur Charles Philipon, qui l’engage sur-le-champ. Il dessine des caricatures pour Le Journal pour rire et publie son premier album, Les Travaux d’Hercule.',
  },
  {
    title: 'Rabelais',
    text: 'Ses illustrations pour Gargantua et Pantagruel inaugurent ses grandes éditions littéraires. En 1855, il expose ses premières grandes peintures de bataille, des scènes de la guerre de Crimée.',
  },
  {
    title: 'Le Juif errant',
    text: 'Douze grandes gravures pour La Légende du Juif errant révèlent ce qui deviendra sa signature : de minuscules silhouettes perdues dans des paysages écrasants.',
  },
  {
    title: 'L’Enfer',
    text: 'Il finance lui-même la publication de l’Enfer de Dante en un immense in-folio, et c’est un triomphe. La même année, il est fait chevalier de la Légion d’honneur.',
  },
  {
    title: 'Don Quichotte',
    text: 'Après ses voyages en Espagne, son Don Quichotte donne au monde l’image durable du chevalier de la Manche.',
  },
  {
    title: 'La Bible et le Paradis perdu',
    text: 'Deux livres monumentaux en une seule année : la Grande Bible de Tours, et le Paradis perdu de Milton pour l’éditeur londonien Cassell.',
  },
  {
    title: 'La Doré Gallery',
    text: 'Une galerie consacrée à ses peintures ouvre sur New Bond Street, à Londres. Elle attire les foules pendant plus de vingt ans. Après sa fermeture, ses immenses toiles religieuses partent en tournée en Amérique.',
  },
  {
    title: 'La guerre et la perte',
    text: 'Après la guerre franco-prussienne, l’Alsace est annexée par l’Allemagne et la ville natale de Doré devient une terre étrangère. Il peint L’Énigme et se tourne de plus en plus vers la peinture et la sculpture.',
  },
  {
    title: 'Londres, un pèlerinage',
    text: 'Avec le journaliste Blanchard Jerrold, il saisit les extrêmes de la plus grande ville du monde, du Derby d’Epsom aux taudis de Whitechapel.',
  },
  {
    title: 'Le Vieux Marin',
    text: 'Ses planches pour la ballade de Coleridge comptent parmi ses œuvres les plus étranges et les plus oniriques.',
  },
  {
    title: 'Paris',
    text: 'Doré meurt le 23 janvier, à cinquante et un ans, et est inhumé au Père-Lachaise. Son monument à Alexandre Dumas est inauguré en novembre.',
  },
  {
    title: 'Le Corbeau',
    text: 'Le Corbeau de Poe, avec les dernières illustrations de Doré, paraît à New York.',
  },
];

export const featured: Record<
  string,
  { city: string; country: string; museum: string; work: string; original?: string; note: string; alt: string }
> = {
  'ptg-praetorium': {
    city: 'Strasbourg',
    country: 'France',
    museum: 'Musée d’Art moderne et contemporain',
    work: 'Le Christ quittant le prétoire',
    note: 'Haute de six mètres et large de neuf, la toile est accrochée dans une salle consacrée à Doré, dans sa ville natale. Le musée conserve la plus importante collection publique de ses peintures, une vingtaine de toiles.',
    alt: 'Une immense peinture : le Christ, vêtu de blanc, descend les marches du prétoire au milieu d’une foule dense et agitée.',
  },
  'ptg-enigma': {
    city: 'Paris',
    country: 'France',
    museum: 'Musée d’Orsay',
    work: 'L’Énigme',
    note: 'Peinte après le siège de Paris et la défaite de la France face à la Prusse. Une figure ailée se tourne vers un sphinx au-dessus d’un champ de bataille fumant, comme pour lui demander ce que tout cela signifiait.',
    alt: 'Une femme ailée se penche vers un sphinx sombre, au sommet d’une colline dominant un paysage fumant jonché de corps.',
  },
  'ptg-vale-tears': {
    city: 'Paris',
    country: 'France',
    museum: 'Petit Palais',
    work: 'La Vallée de larmes',
    note: 'Peinte dans la dernière année de sa vie : le Christ, portant la croix, apparaît dans un halo de lumière à la souffrance du monde.',
    alt: 'Dans une vallée sombre, des foules de malades et d’affligés se tournent vers un Christ rayonnant portant une croix.',
  },
  'ptg-dante-virgil': {
    city: 'Bourg-en-Bresse',
    country: 'France',
    museum: 'Monastère royal de Brou',
    work: 'Dante et Virgile dans le neuvième cercle de l’Enfer',
    note: 'Peinte l’année même de la parution de son Enfer. Les traîtres gisent pris dans la glace du Cocyte, et Doré travaille ici à l’huile et en couleur plutôt qu’au trait noir.',
    alt: 'Dante en rouge et Virgile en bleu se tiennent sur un lac gelé d’où émergent les têtes des damnés.',
  },
  'ptg-flower-sellers': {
    city: 'Liverpool',
    country: 'Royaume-Uni',
    museum: 'Walker Art Gallery',
    work: 'Marchandes de fleurs à Londres',
    original: 'Flower Sellers of London',
    note: 'Les enfants des rues de Londres, un pèlerinage, désormais grandeur nature et en couleur. Doré fut longtemps plus populaire en Grande-Bretagne qu’en France.',
    alt: 'Une jeune mère en haillons tenant un bébé, avec deux enfants pieds nus et un panier de fleurs.',
  },
  'ptg-quixote-met': {
    city: 'New York',
    country: 'États-Unis',
    museum: 'The Metropolitan Museum of Art',
    work: 'Don Quichotte et Sancho Panza reçus par Basile et Quiteria',
    original: 'Don Quixote and Sancho Panza Entertained by Basil and Quiteria',
    note: 'Une rare scène peinte du roman qu’il illustra la même année : Sancho à son aise, et le chevalier, bandé et digne, parmi les invités de la noce.',
    alt: 'Dans un intérieur encombré, Don Quichotte, la tête bandée, et Sancho Panza sont reçus par un couple richement vêtu et ses invités.',
  },
};

/** Same order as elsewhere in collections.ts */
export const elsewhere = [
  {
    title: 'Monument à Alexandre Dumas',
    place: 'Place du Général-Catroux, Paris 17e',
    note: 'Doré était aussi sculpteur. Son monument à l’auteur des Trois Mousquetaires fut inauguré en novembre 1883, dix mois après sa propre mort.',
  },
  {
    title: 'Sa tombe',
    place: 'Cimetière du Père-Lachaise, Paris',
    note: 'Doré est mort à Paris le 23 janvier 1883, à cinquante et un ans, et repose au Père-Lachaise.',
  },
];

/** Same order as inPrint in collections.ts */
export const inPrint = [
  { what: 'Numérisations des éditions originales, dont Londres, un pèlerinage.' },
  { what: 'Des livres illustrés complets, à lire et télécharger gratuitement.' },
  { what: 'Des milliers de numérisations en haute résolution des gravures, librement réutilisables.' },
];

export const countries: Record<string, string> = {
  France: 'France',
  'United Kingdom': 'Royaume-Uni',
  'United States': 'États-Unis',
  Canada: 'Canada',
  Belgium: 'Belgique',
  Germany: 'Allemagne',
  Netherlands: 'Pays-Bas',
  Hungary: 'Hongrie',
  Russia: 'Russie',
  Japan: 'Japon',
  Taiwan: 'Taïwan',
  Australia: 'Australie',
  Mexico: 'Mexique',
  'Puerto Rico': 'Porto Rico',
};

/** Only names that differ in French */
export const cities: Record<string, string> = {
  London: 'Londres',
  Ghent: 'Gand',
  Frankfurt: 'Francfort',
  Edinburgh: 'Édimbourg',
  'Saint Petersburg': 'Saint-Pétersbourg',
  'Mexico City': 'Mexico',
  'Norfolk, Virginia': 'Norfolk (Virginie)',
  'Toledo, Ohio': 'Toledo (Ohio)',
  'Cambridge, Massachusetts': 'Cambridge (Massachusetts)',
  'Northampton, Massachusetts': 'Northampton (Massachusetts)',
  'Wellesley, Massachusetts': 'Wellesley (Massachusetts)',
  'Poughkeepsie, New York': 'Poughkeepsie (New York)',
  'Elmira, New York': 'Elmira (New York)',
  'Hamilton, Ontario': 'Hamilton (Ontario)',
};

/** Only museums with an established French name */
export const museums: Record<string, string> = {
  'National Gallery of Canada': 'Musée des beaux-arts du Canada',
  'State Hermitage Museum': 'Musée de l’Ermitage',
  'National Museum of Western Art': 'Musée national d’art occidental',
  'Hungarian National Gallery': 'Galerie nationale hongroise',
};

/** Every work title used in the collections index, English → French */
export const works: Record<string, string> = {
  'Christ Leaving the Praetorium': 'Le Christ quittant le prétoire',
  'The Christian Martyrs': 'Les Martyrs chrétiens',
  'The Condemned Christ': 'Le Christ condamné',
  Golgotha: 'Le Calvaire',
  'The Fall of the Rebel Angels': 'La Chute des anges rebelles',
  'Evening in Alsace': 'Soir en Alsace',
  'Mont Sainte-Odile with the Pagan Wall': 'Le Mont Sainte-Odile avec le mur païen',
  'Loch Leven': 'Loch Leven',
  'Portrait of Sarah Bernhardt': 'Portrait de Sarah Bernhardt',
  'and many Alpine landscapes': 'et de nombreux paysages alpins',
  'The Enigma': 'L’Énigme',
  'The Vale of Tears': 'La Vallée de larmes',
  'The Ascension': 'L’Ascension',
  'Portrait of Charles Philipon': 'Portrait de Charles Philipon',
  'Dante and Virgil in the Ninth Circle of Hell': 'Dante et Virgile dans le neuvième cercle de l’Enfer',
  'Scottish Landscape': 'Paysage d’Écosse',
  'Landscape of Brittany': 'Paysage de Bretagne',
  'The Guitar Player': 'Le Guitariste',
  'The Angel of Tobias': 'L’Ange de Tobie',
  'A Sortie before Sebastopol': 'Une sortie devant Sébastopol',
  'Mountain Landscape': 'Paysage de montagne',
  'Between Heaven and Earth': 'Entre ciel et terre',
  'Dawn, Souvenir of the Alps': 'L’Aube, souvenir des Alpes',
  'Lake in Scotland after a Storm': 'Lac en Écosse après l’orage',
  'The Acrobats': 'Les Saltimbanques',
  'Sister of Charity Saving a Child': 'Sœur de charité sauvant un enfant',
  'Ruins of Three Castles': 'Ruines de trois châteaux',
  'Young Italian Woman at Prayer': 'Jeune Italienne en prières',
  'Landscape with Herd': 'Paysage avec troupeau',
  'Mountain Torrent': 'Torrent de montagne',
  'Judith with the Head of Holofernes': 'Judith tenant la tête d’Holopherne',
  'Madame Adelina Patti': 'Madame Adelina Patti',
  'Ecce Homo': 'Ecce Homo',
  'Genius Kindled by Fame': 'Le Génie enflammé par la Gloire',
  'The Bather': 'La Baigneuse',
  'Flower Sellers of London': 'Marchandes de fleurs à Londres',
  'The Psalterion': 'Le Psaltérion',
  'Loch Carron': 'Loch Carron',
  'A Highland Landscape': 'Paysage des Highlands',
  'A Poor-House': 'Un hospice',
  'Glen Massan': 'Glen Massan',
  'Souvenir of Loch Carron': 'Souvenir du loch Carron',
  'Three Figures': 'Trois figures',
  'Don Quixote and Sancho Panza Entertained by Basil and Quiteria': 'Don Quichotte et Sancho Panza reçus par Basile et Quiteria',
  'An Englishman at Mabille': 'Un Anglais à Mabille',
  'The Black Eagle of Prussia': 'L’Aigle noir de Prusse',
  'The House of Caiaphas': 'La Maison de Caïphe',
  'Christ on the Cross': 'Le Christ en croix',
  Summer: 'L’Été',
  'Alpine Scene': 'Scène alpine',
  'The Neophyte (First Experience of the Monastery)': 'Le Néophyte (première expérience du cloître)',
  'A Family of Spanish Poachers': 'Une famille de braconniers espagnols',
  'Landscape in Scotland': 'Paysage en Écosse',
  'Torrent in the Highlands': 'Torrent dans les Highlands',
  'two scenes from Don Quixote': 'deux scènes de Don Quichotte',
  'Scottish Highlands': 'Highlands écossais',
  'The Mocking of Christ': 'Le Christ aux outrages',
  'Loch Lomond': 'Loch Lomond',
  'Stream in Mountains at Dusk': 'Torrent de montagne au crépuscule',
  'Sunset in Alsace': 'Coucher de soleil en Alsace',
  'The Death of Rossini': 'La Mort de Rossini',
  'Christ at Calvary': 'Le Christ au Calvaire',
  'The Defence of Paris': 'La Défense de Paris',
  'Soldier’s Farewell': 'L’Adieu du soldat',
  'Portrait of a Lady': 'Portrait d’une dame',
  'Deer in a Pine Forest (Vosges)': 'Biches dans une forêt de sapins (Vosges)',
  'The Family of Street Acrobats: The Injured Child': 'La Famille de saltimbanques : l’enfant blessé',
  'The Deluge': 'Le Déluge',
  'The Murder of Riccio': 'L’Assassinat de Riccio',
  'The Triumph of Christianity over Paganism': 'Le Triomphe du christianisme sur le paganisme',
  'The Dream of Claudia Procula': 'Le Songe de la femme de Pilate',
  'The Monk’s Dream': 'Le Rêve du moine',
  'Street Scene in Spain': 'Scène de rue en Espagne',
  'Souvenir of Loch Lomond': 'Souvenir du loch Lomond',
  'Rome in Flames': 'Rome en flammes',
  'Alpine Landscape with Stream': 'Paysage alpin avec ruisseau',
  Glory: 'La Gloire',
  'Kitchen of the Grand Hôtel, Paris': 'Cuisine du Grand Hôtel à Paris',
  'The Sculptor': 'Le Sculpteur',
  'Young Woman with a White Scarf': 'Jeune femme à l’écharpe blanche',
  Gorge: 'Gorge',
  'La Siesta, Memory of Spain': 'La Sieste, souvenir d’Espagne',
  'The Spirit of Autumn': 'L’Esprit de l’automne',
  Andromeda: 'Andromède',
  'Little Red Riding Hood': 'Le Petit Chaperon rouge',
  'Jeremiah Preaching to His Followers': 'Jérémie prêchant devant ses disciples',
  'The Serenade': 'La Sérénade',
  'The Crucifixion (sketch)': 'La Crucifixion (esquisse)',
};
