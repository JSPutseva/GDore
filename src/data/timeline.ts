export interface Moment {
  year: string;
  title: string;
  text: string;
  /** optional link into a Works room */
  room?: string;
}

export const intro = [
  'Gustave Doré drew the nineteenth century’s imagination. He had almost no formal training and was published at fifteen. He turned the great books of Europe, among them Dante, Milton, Cervantes and the Bible, into images so complete that for generations of readers Hell looked the way Doré drew it.',
  'He drew straight onto the woodblock, and a team of master engravers, among them Héliodore Pisan and Adolphe Pannemaker, cut his wash drawings into lines fine enough to render storms of light, cathedrals of cloud and crowds of thousands. Printed in vast editions, the books reached a new mass audience. Their visions went on to shape cinema and fantasy art.',
];

export const timeline: Moment[] = [
  {
    year: '1832',
    title: 'Strasbourg',
    text: 'Paul Gustave Louis Christophe Doré is born on 6 January, the son of an engineer. As a boy he draws constantly, and the Vosges mountains and Strasbourg’s Gothic cathedral stay with him for life.',
  },
  {
    year: '1847',
    title: 'Paris, aged fifteen',
    text: 'On a visit to Paris he walks into the office of the publisher Charles Philipon, who signs him on the spot. He draws caricatures for Le Journal pour rire and publishes his first album, The Labours of Hercules.',
  },
  {
    year: '1854',
    title: 'Rabelais',
    text: 'His illustrations for Rabelais’ Gargantua and Pantagruel are the first of his great literary editions. In 1855 he shows his first large battle paintings, scenes from the Crimean War.',
  },
  {
    year: '1856',
    title: 'The Wandering Jew',
    text: 'Twelve large woodcuts for The Legend of the Wandering Jew show what will become his signature: tiny figures lost in overwhelming landscapes.',
  },
  {
    year: '1861',
    title: 'The Inferno',
    text: 'He pays himself to publish Dante’s Inferno in a huge folio, and it is a sensation. The same year he is made a knight of the Légion d’honneur.',
    room: 'inferno',
  },
  {
    year: '1863',
    title: 'Don Quixote',
    text: 'After travels in Spain, his Don Quixote gives the world its lasting image of the knight of La Mancha.',
    room: 'don-quixote',
  },
  {
    year: '1866',
    title: 'The Bible & Paradise Lost',
    text: 'Two monumental books in one year: the Grande Bible de Tours, and Milton’s Paradise Lost for the London publisher Cassell.',
    room: 'paradise-lost',
  },
  {
    year: '1869',
    title: 'The Doré Gallery',
    text: 'A gallery dedicated to his paintings opens on New Bond Street in London. It draws crowds for more than twenty years. After it closes, his huge religious canvases tour America.',
  },
  {
    year: '1871',
    title: 'War and loss',
    text: 'After the Franco-Prussian War, Alsace is annexed by Germany and Doré’s birthplace becomes foreign soil. He paints L’Énigme and turns more and more to painting and sculpture.',
  },
  {
    year: '1872',
    title: 'London: A Pilgrimage',
    text: 'With the journalist Blanchard Jerrold he records the extremes of the largest city on earth, from Derby Day to the slums of Whitechapel.',
    room: 'london',
  },
  {
    year: '1876',
    title: 'The Ancient Mariner',
    text: 'His plates for Coleridge’s ballad are among the strangest and most dreamlike things he made.',
    room: 'ancient-mariner',
  },
  {
    year: '1883',
    title: 'Paris',
    text: 'Doré dies on 23 January, aged fifty-one, and is buried at Père-Lachaise. His monument to Alexandre Dumas is unveiled that November.',
  },
  {
    year: '1884',
    title: 'The Raven',
    text: 'Poe’s The Raven, with Doré’s last illustrations, is published in New York.',
    room: 'the-raven',
  },
];
