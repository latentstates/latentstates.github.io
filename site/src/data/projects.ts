import type { ImageMetadata } from 'astro';
import booths from '../assets/camp/booths.jpg';
import metamersion from '../assets/works/metamersion.jpg';
import polylith from '../assets/works/polylith.jpg';
import atavicForest from '../assets/works/atavic-forest.jpg';
import ls1 from '../assets/works/ls1.jpg';
import palimpsest from '../assets/works/palimpsest.jpg';
import alteredReflections from '../assets/works/altered-reflections.jpg';
import submersion from '../assets/works/submersion.jpg';
import humanOpenField from '../assets/works/human-open-field.jpg';
import mindcrystal from '../assets/works/mindcrystal.jpg';
import psiloscope from '../assets/works/psiloscope.jpg';

export type Credit = [role: string, names: string];

export interface Project {
  /** Also the page address, kept the same as on the current site. */
  slug: string;
  title: string;
  /** A work belongs to the exhibition it was made for. */
  kind: 'project' | 'work';
  years: string;
  form: string;
  /** One sentence, used on the home page and at the top of the project's page. */
  summary: string;
  image: ImageMetadata;
  alt: string;
  where: string;
  text: string[];
  credits: Credit[];
  /** True once Zach has reviewed the page. Until then it shows a draft label. */
  reviewed?: boolean;
}

export const projects: Project[] = [
  {
    slug: 'lsc',
    title: 'Latent States Camp',
    kind: 'project',
    years: '2023–',
    form: 'Research camp',
    summary: 'A research camp at the Waking Life festival, where festival-goers take part in experiments on seeing, hearing, tasting and sharing.',
    image: booths,
    alt: 'Two open wooden booths in long grass, with people sitting inside one of them',
    where: 'Waking Life festival, Crato, Portugal',
    text: [
      'The camp began in 2023. In 2024, 240 people took part in more than 450 sessions across seven experiments. In 2025 the experiments moved outdoors, into open wooden booths around the site.',
      'Seeing uses eye tracking to study how people look at the world. Hearing tests how confident people are about sounds that may not be there. Tasting looks at how people recognise and name flavours. Sharing is a series of long interviews about lived experience.',
    ],
    credits: [
      ['Direction', 'Zachary Mainen'],
      ['Production', 'Maria Machado, Giorgio Gristina'],
      ['Seeing', 'Scott Rennie, Lydia Neto'],
      ['Tasting', 'Razvan Sandru, Zuzanna Dedyk'],
      ['Hearing', 'Torben Ott, Roberto de Filippo'],
      ['Submersion', 'Niklas Fricke, Alexander Loktyushin'],
      ['2023 team', 'also Eric Lacosse'],
      ['Partners', 'Waking Life, Kosmicare'],
    ],
  },
  {
    slug: 'metamersion',
    title: 'Metamersion',
    kind: 'project',
    years: '2022–2024',
    form: 'Exhibition in three editions',
    summary: 'Three editions of an exhibition in the Champalimaud Foundation’s riverside warehouse in Lisbon, where artists and scientists showed immersive work side by side.',
    image: metamersion,
    alt: 'The long, dark interior of the warehouse, with red light at the far end',
    where: 'Champalimaud warehouse, Doca Pesca, Lisbon',
    text: [
      'The first edition ran on 27 and 28 May 2022. The second, Latent Spaces, ran on 15–17 December 2022 and 26–28 January 2023. The third, Healing Algorithms, ran on 16–18 May 2024.',
      'Metamersion was part of Bridges to the Unknown, the Champalimaud Foundation’s art and science programme. Many artists and groups took part. The works below are the ones made with people from Latent States.',
    ],
    credits: [['Programme', 'Bridges to the Unknown, coordinated by Julia Salaroli and Patricia Correia']],
  },
  {
    slug: 'ls1',
    title: 'Latent Space I',
    kind: 'work',
    years: '2023',
    form: 'Installation, VR and film',
    summary: 'A five-minute conversation with an AI becomes a virtual-reality dream made for one person.',
    image: ls1,
    alt: 'A person sitting inside a cube outlined in violet light',
    where: 'Metamersion II, Lisbon, 26–28 January 2023',
    text: [],
    credits: [
      ['Installation and VR', 'mots; Satore Studio (Tupac Martir); Lunar Ring (Alexander Loktyushin, Johannes Stelzer, Niklas Fricke); Eric Lacosse, Zachary Mainen, Razvan Sandru, Scott Rennie, Gonçalo Guiomar'],
      ['Latent blending', 'Johannes Stelzer, Alexander Loktyushin'],
      ['Sound', 'André Gonçalves'],
      ['Film', 'Directed by Octavian Mot. Written by Daniela Nedovescu and Octavian Mot (mots), with Zachary Mainen and Razvan Sandru'],
      ['Cast', 'Siori Lee Koerner, Michael Bronczkowski'],
      ['Art direction', 'Tobias Gallé'],
      ['Film production', 'mots, Champalimaud Foundation, Zauberberg. Producer: Ben van Skyhawk'],
    ],
  },
  {
    slug: 'atavic-forest',
    title: 'Atavic Forest',
    kind: 'work',
    years: '2022–2023',
    form: 'Audiovisual installation',
    summary: 'A forest generated live by neural networks, which responds to sound and to the people in the room.',
    image: atavicForest,
    alt: 'A dense generated forest in red, green and blue',
    where: 'Metamersion II, Lisbon; Mucho Flow, Guimarães, 2 November 2023',
    text: ['The networks learned their forest from more than 180,000 images that were themselves made with AI. Each performance lasts 45 minutes, with a surround composition by Jonathan Uliel Saldanha that also shapes the images.'],
    credits: [
      ['Created by', 'Lunar Ring, Jonathan Uliel Saldanha, Gonçalo Guiomar, Zachary Mainen'],
      ['Sound', 'Jonathan Uliel Saldanha'],
      ['Lunar Ring', 'Alexander Loktyushin, Johannes Stelzer, Niklas Fricke, with Anna Taphorn'],
    ],
  },
  {
    slug: 'palimpsest',
    title: 'Palimpsest 0.0.1',
    kind: 'work',
    years: '2022–2023',
    form: 'Interactive drawing',
    summary: 'You draw, and an AI answers in pictures.',
    image: palimpsest,
    alt: 'A pencil drawing of a small figure inside many scribbled rings',
    where: 'Metamersion II, Lisbon',
    text: ['A visitor’s drawing is developed and interpreted by a generative AI, and the exchange goes on without words.'],
    credits: [['Created by', 'Eric Lacosse, Zachary Mainen, Scott Rennie, Razvan Sandru']],
  },
  {
    slug: 'polylith',
    title: 'Polylith',
    kind: 'work',
    years: '2022',
    form: 'Interactive installation',
    summary: 'Three screens onto natural landscapes that shift as you move.',
    image: polylith,
    alt: 'A rendered landscape under an orange sky',
    where: 'Metamersion I, Lisbon, 27–28 May 2022',
    text: ['Body tracking changes the view and the sound with each step, so that a flat screen behaves like a window.'],
    credits: [
      ['Concept and production', 'Gonçalo Guiomar, Zachary Mainen'],
      ['Sound design', 'André Gonçalves, Gonçalo Guiomar'],
      ['Environments', 'Filipe Rodrigues, Gonçalo Guiomar'],
      ['Software and installation', 'José Teixeira, João Frazão, Filipe Mendes'],
      ['Production', 'Artur Silva, with support from Paulo Carriço'],
    ],
  },
  {
    slug: 'altered-reflections',
    title: 'Altered Reflections',
    kind: 'work',
    years: '2024',
    form: 'Installation and pilot study',
    summary: 'A mirror in which your face slowly becomes someone else’s.',
    image: alteredReflections,
    alt: 'Publicity image of a woman facing a tall mirror in a concrete hall',
    where: 'Metamersion III, Lisbon, May 2024; Latent States Camp, June 2024',
    text: ['At the camp it was a pilot study of how we recognise ourselves. Twenty-three people pressed one button when the face stopped feeling like theirs and another when it felt like theirs again. Many said that coming back to their own face was a comfort.'],
    credits: [['Created by', 'Lunar Ring and the Immersive AI Systems group, Champalimaud Foundation']],
  },
  {
    slug: 'submersion',
    title: 'Submersion',
    kind: 'work',
    years: '2024–2025',
    form: 'Interactive installation',
    summary: 'A live camera image, redrawn by AI as you move and speak.',
    image: submersion,
    alt: 'Three people standing in front of a large projection in the warehouse',
    where: 'Metamersion III, Lisbon, May 2024; Latent States Camp, 2024 and 2025',
    text: ['People in front of the screen see themselves turned into other things, from a robot to a wave, and can speak new prompts into a microphone. At the camp it ran every night from ten until two.'],
    credits: [['Created by', 'Niklas Fricke, Alexander Loktyushin (Lunar Ring), with the Immersive AI Systems group, Champalimaud Foundation']],
  },
  {
    slug: 'human-open-field',
    title: 'Human Open Field',
    kind: 'project',
    years: '2019',
    form: 'Experiment in a science museum',
    summary: 'A classic animal experiment, redone for people: explore an empty room, wearing goggles that change what you see.',
    image: humanOpenField,
    alt: 'A visitor wearing goggles next to a researcher in the museum hall',
    where: 'Pavilhão do Conhecimento, Lisbon, 22–23 March 2019',
    text: ['Thirty-eight museum visitors walked around the room while cameras tracked them and the goggles recorded brain activity. Each then talked through the experience in an open interview. It was shown in EXPAND, an exhibition from a residency by Espaço do Tempo and Audiência Zero.'],
    credits: [
      ['Concept', 'Zachary Mainen, Razvan Sandru'],
      ['Institutions', 'Center for Interdisciplinary and Intercultural Studies, Tübingen; Champalimaud Foundation, Lisbon; Platt Laboratories, Philadelphia'],
    ],
  },
  {
    slug: 'mindcrystal',
    title: 'MindCrystal',
    kind: 'project',
    years: '2018',
    form: 'Proposal',
    summary: 'A proposal to turn the heartbeats, brain waves and movements of dancers into live light and sound.',
    image: mindcrystal,
    alt: 'A hand holding a motion sensor in front of a screen of coloured traces',
    where: 'Proposed for Boom Festival, Portugal',
    text: ['MindCrystal followed on from Psiloscope. The question was whether the sense of connection people describe in a dancing crowd could be measured and given back to them.'],
    credits: [['Team', 'Zachary Mainen, Gonçalo Lopes, João Frazão, Eric DeWitt, Filipe Carvalho, Gil Costa, Scott Rennie, Tiago Quendera, Gonçalo Guiomar, Gautam Agarwal, Romain Ligneul, Alexandre Azinheira']],
  },
  {
    slug: 'psiloscope',
    title: 'Psiloscope',
    kind: 'project',
    years: '2016',
    form: 'Installation on a dance floor',
    summary: 'A hundred wireless motion sensors, handed out on a festival dance floor, drew the movement of the crowd.',
    image: psiloscope,
    alt: 'Silhouettes of dancers in front of bright traces of their movement',
    where: 'Boom Festival, Portugal',
    text: ['The sensors were built for the project and their signals were turned into live 3D graphics with Bonsai, an open-source tool used in neuroscience labs.'],
    credits: [
      ['Concept', 'Zachary Mainen'],
      ['Software', 'Gonçalo Lopes'],
      ['Hardware', 'João Frazão, Filipe Carvalho'],
      ['With', 'Gil Costa, Scott Rennie'],
    ],
  },
];

export const bySlug = Object.fromEntries(projects.map((p) => [p.slug, p]));
export const works = projects.filter((p) => p.kind === 'work');
