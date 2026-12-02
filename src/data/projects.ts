import manifest from './imageManifest.json';
import type { L, Lang } from '../i18n';

export interface ImageRef {
  /** Image folder key (project id). */
  project: string;
  file: string;
  alt: L;
  /** Crop focus for object-fit: cover (CSS object-position), e.g. "38% 50%". */
  focus?: string;
}

export type SectorId = 'residential-buildings' | 'houses-and-villas' | 'commercial-buildings';

export interface Project {
  /** Stable id - also the image folder name. */
  id: string;
  slug: L;
  title: L;
  kicker: L;
  location: L;
  country: L;
  year?: string;
  sector: SectorId;
  scope: L<string[]>;
  description: L<string[]>;
  cover: string;
  images: { file: string; alt: L }[];
}

export const projects: Project[] = [
  {
    id: 'breitenacker-wallisellen',
    slug: { sr: 'breitenacker-5-wallisellen', en: 'breitenacker-5-wallisellen' },
    title: { sr: 'Breitenacker 5', en: 'Breitenacker 5' },
    kicker: { sr: 'Arhitektonska vizualizacija', en: 'Architectural Visualization' },
    location: { sr: 'Wallisellen', en: 'Wallisellen' },
    country: { sr: 'Švajcarska', en: 'Switzerland' },
    sector: 'residential-buildings',
    scope: {
      sr: ['Vizualizacija eksterijera', 'Vizualizacija enterijera', '3D animacija'],
      en: ['Exterior visualization', 'Interior visualization', '3D animation'],
    },
    description: {
      sr: [
        'Ovaj projekat predstavlja sveobuhvatnu arhitektonsku vizualizaciju savremene stambene zgrade na adresi Breitenacker 5 u Wallisellenu, Švajcarska. Objekat je višeporodična zgrada sa četiri moderna stana, od kojih svaki ima dve prostrane spavaće sobe.',
        'Kombinacijom 3D rendera i animacija oživeli smo i eksterijer i enterijer zgrade, ističući njenu svedenu, minimalističku estetiku i funkcionalan raspored. Prikazi eksterijera naglašavaju čiste linije objekta, sklad sa okruženjem i savremene arhitektonske elemente, dok šetnje kroz enterijer pružaju doživljaj otvorenih dnevnih prostora, elegantnih završnih obrada i promišljenog dizajna koji maksimalno koristi prirodnu svetlost.',
        '3D animacije dočaravaju tok i atmosferu prostora i omogućavaju dublje razumevanje celokupnog koncepta. Ova vizualizacija je snažan alat za predstavljanje arhitektonske ideje i približavanje vizije projekta klijentima, investitorima i partnerima.',
      ],
      en: [
        'This project showcases a comprehensive architectural visualization of a modern residential building located at Breitenacker 5, Wallisellen, Switzerland. The design features a multi-family structure consisting of four contemporary flats, each with two spacious bedrooms.',
        'Through a combination of stunning 3D renders and dynamic animations, we bring to life both the exterior and interior of the building, highlighting the sleek, minimalist aesthetic and functional layout. The exterior visuals capture the building’s clean lines, harmonious integration with the surrounding environment, and its modern architectural features. Meanwhile, the interior walkthroughs offer an immersive experience, showcasing open-concept living spaces, elegant finishes, and thoughtful design that maximizes comfort and natural light.',
        'The 3D animations provide a dynamic view of the flow and feel of the space, enabling a deeper understanding of how the design comes together. This visualization serves as a powerful tool for presenting architectural concepts and engaging potential clients, investors, or stakeholders in the project’s vision.',
      ],
    },
    cover: 'exterior1',
    images: [
      { file: 'exterior1', alt: { sr: 'Savremena višeporodična stambena zgrada sa nadstrešnicama za automobile i vrtom, Breitenacker 5, Wallisellen', en: 'Modern multi-family residential building with carports and garden, Breitenacker 5, Wallisellen' } },
      { file: 'exterior2', alt: { sr: 'Dvorišna strana zgrade Breitenacker 5 sa terasama i ležaljkama', en: 'Garden side of the Breitenacker 5 residential building with terraces and loungers' } },
      { file: 'aparmant1', alt: { sr: 'Otvoreni dnevni boravak sa kuhinjom i trpezarijom u stanu Breitenacker 5', en: 'Open-plan living room, kitchen and dining area of a Breitenacker 5 apartment' } },
      { file: 'aparmant2', alt: { sr: 'Dnevna soba sa sofom i foteljom u stanu Breitenacker 5', en: 'Living room with sofa and lounge chair in a Breitenacker 5 apartment' } },
      { file: 'exterior3', alt: { sr: 'Pogled iz vazduha na zgradu Breitenacker 5 u naselju Wallisellen', en: 'Aerial view of the Breitenacker 5 building within the Wallisellen neighbourhood' } },
      { file: 'exterior4', alt: { sr: 'Pogled iz vazduha na Wallisellen sa stambenom zgradom Breitenacker 5', en: 'Aerial view of Wallisellen with the Breitenacker 5 residential building' } },
    ],
  },
  {
    id: 'excellence-rivera-saint-tropez',
    slug: { sr: 'excellence-rivera-saint-tropez', en: 'excellence-rivera-saint-tropez' },
    title: { sr: 'Excellence Rivera', en: 'Excellence Rivera' },
    kicker: { sr: 'Luksuzna vila', en: 'Luxury Villa' },
    location: { sr: 'Saint-Tropez', en: 'Saint-Tropez' },
    country: { sr: 'Francuska', en: 'France' },
    sector: 'houses-and-villas',
    scope: {
      sr: ['Vizualizacija eksterijera', 'Dizajn enterijera', 'Vizualizacija enterijera'],
      en: ['Exterior visualization', 'Interior design', 'Interior visualization'],
    },
    description: {
      sr: [
        'Excellence Rivera je oličenje luksuza u samom srcu Saint-Tropeza. Ova vila spaja savremeni dizajn sa bezvremenskom elegancijom Azurne obale. Eksterijer krase čiste arhitektonske linije, velike staklene površine i bujni uređeni vrtovi koji stvaraju oazu mira.',
        'Unutra vas čeka pažljivo osmišljen enterijer koji odiše sofisticiranošću. Svaka prostorija je projektovana sa vrhunskim završnim obradama, nameštajem po meri i odabranim umetničkim delima, u skladnom spoju udobnosti i stila. Otvoreni dnevni prostori neprimetno se nadovezuju jedan na drugi, okupani prirodnom svetlošću i sa pogledom na Mediteran.',
        'Od mirnih spavaćih soba do vrhunski opremljene kuhinje i kupatila nalik spa centru, svaki detalj vile Excellence Rivera osmišljen je za nesvakidašnji doživljaj stanovanja - u savršenoj ravnoteži unutrašnjeg i spoljašnjeg prostora.',
      ],
      en: [
        'Welcome to Excellence Rivera, an epitome of luxury nestled in the heart of Saint-Tropez. This stunning villa seamlessly blends contemporary design with the timeless elegance of the French Riviera. The exterior boasts sleek architectural lines, expansive glass windows, and lush landscaped gardens that provide a serene oasis of tranquility.',
        'Step inside to discover a meticulously crafted interior that exudes sophistication. Each room is thoughtfully designed with high-end finishes, bespoke furnishings, and curated art pieces, creating a harmonious blend of comfort and style. The open-plan living spaces flow effortlessly, enhanced by natural light and offering breathtaking views of the Mediterranean.',
        'From the serene bedrooms to the state-of-the-art kitchen and spa-like bathrooms, every detail of Excellence Rivera is designed to offer an unparalleled living experience. Explore the perfect balance of indoor and outdoor living in this exquisite Saint-Tropez retreat.',
      ],
    },
    cover: 'exterior3',
    images: [
      { file: 'exterior3', alt: { sr: 'Mediteranska vila sa fasadom od kamena i okera u Saint-Tropezu', en: 'Mediterranean villa with stone and ochre facade in Saint-Tropez' } },
      { file: 'exterior5', alt: { sr: 'Vila Excellence Rivera sa bazenom i natkrivenom terasom', en: 'Excellence Rivera villa with swimming pool and covered terrace' } },
      { file: 'exterior4', alt: { sr: 'Kamenom obložen volumen i maslina ispred vile Excellence Rivera', en: 'Stone-clad volume and olive tree at the Excellence Rivera villa' } },
      { file: 'interior-ground-floor-salle-a-manger', alt: { sr: 'Svetla trpezarija sa hrastovim stolom i pogledom na vrt', en: 'Bright dining room with oak table and garden view, Excellence Rivera' } },
      { file: 'interior-ground-floor-sdb2', alt: { sr: 'Kupatilo sa lučnim ogledalom, drvenom oblogom i mesinganim armaturama', en: 'Bathroom with arched mirror, timber cladding and brass fittings' } },
      { file: 'interior-basement-detente1', alt: { sr: 'Spa i prostor za opuštanje sa saunom u suterenu vile', en: 'Basement spa and relaxation area with sauna, Excellence Rivera' } },
    ],
  },
  {
    id: 'house-type-4-matejovce',
    slug: { sr: 'kuca-tip-4-matejovce', en: 'house-type-4-matejovce' },
    title: { sr: 'Kuća Tip 4', en: 'House Type 4' },
    kicker: { sr: 'Porodična kuća', en: 'Family House' },
    location: { sr: 'Matejovce', en: 'Matejovce' },
    country: { sr: 'Slovačka', en: 'Slovakia' },
    sector: 'houses-and-villas',
    scope: {
      sr: ['Arhitektura', 'Dizajn enterijera', '3D vizualizacija'],
      en: ['Architecture', 'Interior design', '3D visualization'],
    },
    description: {
      sr: [
        'Savremeni stambeni projekat čiji moderan arhitektonski izraz definišu čiste linije, jednostavne geometrijske forme i promišljena paleta materijala. Eksterijer spaja elegantne proporcije sa bezvremenskom estetikom, dok enterijer pažljivo odabranim materijalima, prirodnim teksturama i funkcionalnim prostorima stvara toplu i prijatnu atmosferu.',
        'Cilj dizajna je skladan odnos između arhitekture, enterijera i okruženja.',
      ],
      en: [
        'A contemporary residential project featuring a modern architectural design defined by clean lines, simple geometric forms, and a refined material palette. The exterior combines elegant proportions with a timeless aesthetic, while the interior creates a warm and inviting atmosphere through carefully selected materials, natural textures, and functional spaces.',
        'The design aims to achieve a harmonious connection between architecture, interior, and the surrounding environment.',
      ],
    },
    cover: 'type-4-nv-cam-1',
    images: [
      { file: 'type-4-nv-cam-1', alt: { sr: 'Bela savremena porodična kuća sa drvenim brisoleima i vrtom, Matejovce', en: 'White contemporary family house with timber screens and garden, Matejovce' } },
      { file: 'type-4-nv-cam-2', alt: { sr: 'Ulična fasada Kuće Tip 4 sa garažom i živom ogradom', en: 'Street facade of House Type 4 with garage and hedge' } },
      { file: 'type-4-nv-cam-3', alt: { sr: 'Dvorišna strana Kuće Tip 4 sa konzolno ispuštenim spratom', en: 'Garden side of House Type 4 with cantilevered upper floor' } },
      { file: '1st-floor-living-room-cam1', alt: { sr: 'Dnevna soba sa zelenom sofom, kaminom i stepeništem u Kući Tip 4', en: 'Living room with green sofa, fireplace and staircase in House Type 4' } },
      { file: '1st-floor-living-room-cam3', alt: { sr: 'Otvoreni prostor trpezarije i dnevnog boravka u Kući Tip 4', en: 'Open-plan dining and living area in House Type 4' } },
      { file: '1st-floor-bathroom2', alt: { sr: 'Kupatilo sa sivim pločicama, tuš kabinom i drvenim elementom', en: 'Grey-tiled bathroom with walk-in shower and timber vanity' } },
    ],
  },
  {
    id: 'villa-koh-samui',
    slug: { sr: 'vila-koh-samui', en: 'villa-koh-samui' },
    title: { sr: 'Koh Samui', en: 'Koh Samui' },
    kicker: { sr: 'Enterijer luksuzne vile', en: 'Luxury Villa Interiors' },
    location: { sr: 'Koh Samui', en: 'Koh Samui' },
    country: { sr: 'Tajland', en: 'Thailand' },
    year: '2024',
    sector: 'houses-and-villas',
    scope: {
      sr: ['Dizajn enterijera', '3D vizualizacija'],
      en: ['Interior design', '3D visualization'],
    },
    description: {
      sr: [
        'Dizajn enterijera luksuzne vile na tajlandskom ostrvu Koh Samui. Jednostavni i moderni enterijeri sa akcentom na pogled i vizure prema moru i otvorenim prostorom na krovu vile.',
        'Zadatak je bio da sva oprema i materijali budu visokog kvaliteta, ali da sami enterijeri ne budu upadljivi i da ne odvlače pažnju od pogleda.',
      ],
      en: [
        'Interior design of a luxury villa on the island of Koh Samui, Thailand. Simple, modern interiors with an emphasis on the views towards the sea and on the open rooftop space of the villa.',
        'The brief was for all equipment and materials to be of the highest quality, while the interiors themselves stay understated and never draw attention away from the view.',
      ],
    },
    cover: '2villa-rt-cam-1',
    images: [
      { file: '2villa-rt-cam-1', alt: { sr: 'Krovna terasa luksuzne vile u zalazak sunca sa pogledom na more, Koh Samui', en: 'Rooftop lounge of a luxury villa at sunset overlooking the sea, Koh Samui' } },
      { file: '2villa-cam-1', alt: { sr: 'Dnevni boravak i trpezarija sa velikim staklenim površinama i pogledom na more', en: 'Living and dining room with floor-to-ceiling windows and sea view' } },
      { file: '2villa-cam-2', alt: { sr: 'Trpezarijski sto i kuhinjsko ostrvo u vili na Koh Samuiju', en: 'Dining table and kitchen island in the Koh Samui villa' } },
      { file: '2villa-rt-cam-2', alt: { sr: 'Krovna terasa sa ukopanim sedenjem i letnjom kuhinjom u sumrak', en: 'Rooftop terrace with sunken seating and outdoor kitchen at dusk' } },
      { file: '2villa-cam-3', alt: { sr: 'Spavaća soba sa drvenim krevetom i kliznim vratima ka terasi', en: 'Bedroom with timber platform bed and sliding doors to the terrace' } },
      { file: '2villa-cam-4', alt: { sr: 'Kupatilo sa drvenim vratima, kamenim lavaboom i tušem', en: 'Bathroom with timber door, stone basin and walk-in shower' } },
    ],
  },
  {
    id: 'residential-building-nis',
    slug: { sr: 'stambena-zgrada-nis', en: 'residential-building-nis' },
    title: { sr: 'Stambena zgrada Niš', en: 'Residential Building Niš' },
    kicker: { sr: 'Stambena zgrada', en: 'Residential Building' },
    location: { sr: 'Niš', en: 'Niš' },
    country: { sr: 'Srbija', en: 'Serbia' },
    sector: 'residential-buildings',
    scope: {
      sr: ['Arhitektura', 'Dizajn enterijera', 'Arhitektonski planovi', '3D vizualizacija'],
      en: ['Architecture', 'Interior design', 'Architectural plans', '3D visualization'],
    },
    description: {
      sr: [
        'Savremeni stambeni projekat koji spaja promišljen arhitektonski dizajn sa profinjenim enterijerom. Eksterijer naglašava čiste linije, uravnotežene proporcije i pažljivo odabrane materijale, dok je u enterijeru fokus na funkcionalnosti, udobnosti i bezvremenskoj estetici.',
        'Detaljnom arhitektonskom vizualizacijom projekat oživljava celokupan koncept i pokazuje jedinstven pristup savremenom stanovanju.',
      ],
      en: [
        'A contemporary residential project combining thoughtful architectural design with refined interior spaces. The exterior emphasizes clean lines, balanced proportions, and carefully selected materials, while the interiors focus on functionality, comfort, and a timeless aesthetic.',
        'Through detailed architectural visualization, the project brings the overall design concept to life, showcasing a cohesive approach to modern residential living.',
      ],
    },
    cover: 'stan2-dnevna-soba-cam1',
    images: [
      { file: 'stan2-dnevna-soba-cam1', alt: { sr: 'Dnevna soba sa trpezarijskim stolom i visećim lampama u stanu u Nišu', en: 'Living room with dining table and pendant lights in an apartment in Niš' } },
      { file: 'stan2-dnevna-soba-cam2', alt: { sr: 'Dnevna soba i kuhinja u toplim neutralnim tonovima, stan u Nišu', en: 'Living room and kitchen in warm neutral tones, apartment in Niš' } },
      { file: 'stan2-spavaca-soba', alt: { sr: 'Spavaća soba sa tapaciranim krevetom i providnim zavesama', en: 'Bedroom with upholstered bed and sheer curtains' } },
      { file: 'stan2-decija-soba', alt: { sr: 'Dečja soba sa drvenim uzglavljem i radnim stolom', en: 'Children’s room with timber headboard and desk' } },
      { file: 'stan2-terasa', alt: { sr: 'Terasa sa žardinjerama, pogled spolja noću', en: 'Balcony with planters seen from the outside at night' } },
      { file: 'stan2', alt: { sr: '2D i 3D prezentacioni plan stana', en: '2D and 3D presentation floor plan of the apartment' } },
    ],
  },
  {
    id: 'scandinavian-houses-stavanger',
    slug: { sr: 'skandinavska-kuca-stavanger', en: 'scandinavian-cabin-stavanger' },
    title: { sr: 'Skandinavska kuća', en: 'Scandinavian Cabin' },
    kicker: { sr: 'Dvojne kuće', en: 'Semi-detached Houses' },
    location: { sr: 'Stavanger', en: 'Stavanger' },
    country: { sr: 'Norveška', en: 'Norway' },
    sector: 'houses-and-villas',
    scope: {
      sr: ['Arhitektura', 'Dizajn enterijera', '3D vizualizacija'],
      en: ['Architecture', 'Interior design', '3D visualization'],
    },
    description: {
      sr: [
        'Projekat dve dvojne kuće u Stavangeru, Norveška, inspirisan skandinavskom arhitekturom. Čiste linije, prirodni materijali i minimalistička estetika stvaraju toplo i prijatno okruženje za život.',
        'Promišljeno osmišljeni enterijeri i bezvremenski elementi eksterijera odražavaju jednostavnost i funkcionalnost nordijskog dizajna.',
      ],
      en: [
        'Design of two semi-detached houses in Stavanger, Norway, inspired by Scandinavian architecture. The project combines clean lines, natural materials, and a minimalist aesthetic to create a warm and inviting living environment.',
        'Thoughtfully designed interiors and timeless exterior elements reflect the simplicity and functionality of Nordic design.',
      ],
    },
    cover: 'milutin-boligringen-1-etasje-stue2',
    images: [
      { file: 'milutin-boligringen-1-etasje-stue2', alt: { sr: 'Dnevna soba sa kožnom sofom, kaminom i pogledom na šumu, Stavanger', en: 'Living room with leather sofa, fireplace and forest view, Stavanger' } },
      { file: 'milutin-boligringen-1-etasje-stue1', alt: { sr: 'Dnevna soba sa velikim prozorima i drvenom tavanicom', en: 'Living room with large windows and timber ceiling' } },
      { file: 'milutin-boligringen-2-etasje-stue1', alt: { sr: 'Dnevni prostor na spratu ispod kosog drvenog krova', en: 'Upper-floor lounge under a pitched timber roof' } },
      { file: 'milutin-boligringen-w6', alt: { sr: 'Dnevni prostor sa visokim prozorima i pogledom na norveški pejzaž', en: 'Living area with tall windows overlooking the Norwegian landscape' } },
      { file: 'milutin-boligringen-2-etasje-stue2', alt: { sr: 'Dnevni prostor na spratu sa kožnom foteljom i stočićem', en: 'Upper-floor living space with leather armchair and coffee table' } },
      { file: 'milutin-boligringen-w10', alt: { sr: 'Tamna kuhinja i trpezarija sa okruglim stolom', en: 'Dark kitchen and dining area with round table' } },
      { file: 'cabin-winter', alt: { sr: 'Dvojna kuća sa zelenim krovom i garažama u zimskom pejzažu pod snegom, Stavanger', en: 'Semi-detached cabin with a turf roof and garages in a snowy winter landscape, Stavanger' } },
    ],
  },
  {
    id: 'infinity-gym-nis',
    slug: { sr: 'infinity-gym-nis', en: 'infinity-gym-nis' },
    title: { sr: 'Infinity Gym', en: 'Infinity Gym' },
    kicker: { sr: 'Enterijer teretane', en: 'Gym Interior' },
    location: { sr: 'Niš', en: 'Niš' },
    country: { sr: 'Srbija', en: 'Serbia' },
    sector: 'commercial-buildings',
    scope: {
      sr: ['Dizajn enterijera', '3D vizualizacija'],
      en: ['Interior design', '3D visualization'],
    },
    description: {
      sr: [
        'Dizajn enterijera teretane Infinity Gym u Nišu. Industrijski karakter - tamna tavanica sa vidljivim instalacijama, zidovi od cigle i linearna LED rasveta - spojen je sa vertikalnim zelenilom, toplim drvetom i prepoznatljivim crvenim detaljima brenda.',
        'Projekat obuhvata recepciju, zone za kardio i trening snage, lounge kutak, svlačionice i sanitarne prostorije - osmišljene tako da motivišu, ali i da budu funkcionalne i lake za održavanje.',
      ],
      en: [
        'Interior design of Infinity Gym in Niš. An industrial character - a dark ceiling with exposed services, brick walls and linear LED lighting - is combined with vertical greenery, warm timber and the brand’s signature red details.',
        'The project covers the reception, cardio and strength training zones, a lounge corner, locker rooms and washrooms - designed to motivate, while staying functional and easy to maintain.',
      ],
    },
    cover: 'infinity-gym-cam-5',
    images: [
      { file: 'infinity-gym-cam-5', alt: { sr: 'Crveni neonski natpis Infinity Gym iznad zone za trening', en: 'Red neon Infinity Gym sign above the training area' } },
      { file: 'infinity-gym-cam-4', alt: { sr: 'Zona sa slobodnim tegovima, tamnom tavanicom i linearnim LED svetlima', en: 'Free weights area with a dark ceiling and linear LED lighting' } },
      { file: 'infinity-gym-cam-1', alt: { sr: 'Recepcija teretane sa drvenim pultom, zidovima od cigle i zelenilom', en: 'Gym reception with a timber counter, brick walls and greenery' } },
      { file: 'infinity-gym-cam-2', alt: { sr: 'Kardio zona sa trakama za trčanje i vertikalnim zelenilom', en: 'Cardio area with treadmills and vertical greenery' } },
      { file: 'infinity-gym-cam-3', alt: { sr: 'Zona sa spravama i motivacionim natpisima na zidu', en: 'Strength equipment area with motivational wall graphics' } },
      { file: 'infinity-gym-cam-6', alt: { sr: 'Prostor za trening sa klupama, spravama i zidom sa natpisom', en: 'Training floor with benches, machines and a lettered wall' } },
      { file: 'infinity-gym-cam-7', alt: { sr: 'Lounge kutak sa crvenom foteljom i motivacionim natpisima', en: 'Lounge corner with a red armchair and motivational lettering' } },
      { file: 'infinity-gym-cam-13', alt: { sr: 'Ulaz u svlačionice sa grafikom strelica na tamnom zidu', en: 'Entrance to the locker rooms with arrow graphics on a dark wall' } },
      { file: 'infinity-gym-cam-14', alt: { sr: 'Svlačionica sa drvenom klupom i betonskim zidom', en: 'Locker room with a timber bench and concrete wall' } },
      { file: 'infinity-gym-cam-15', alt: { sr: 'Zid sa crnim ormarićima u svlačionici', en: 'Wall of black lockers in the changing room' } },
      { file: 'infinity-gym-cam-10', alt: { sr: 'Svlačionica sa ormarićima i crveno-žutom klupom', en: 'Locker room with lockers and a red and yellow bench' } },
      { file: 'infinity-gym-cam-11', alt: { sr: 'Svlačionica sa sivim ormarićima i ogledalom', en: 'Locker room with grey lockers and a mirror' } },
      { file: 'infinity-gym-cam-12', alt: { sr: 'Svlačionica sa klupom i lavaboima', en: 'Locker room with a bench and washbasins' } },
      { file: 'infinity-gym-cam-16', alt: { sr: 'Kupatilo sa tuševima i lavaboima', en: 'Washroom with showers and washbasins' } },
      { file: 'infinity-gym-cam-8', alt: { sr: 'Toalet sa kamenim zidom, drvenom oblogom i posterom', en: 'Restroom with a stone wall, timber cladding and a poster' } },
      { file: 'infinity-gym-cam-9', alt: { sr: 'Toalet sa crveno-crnim grafikama i drvenim zidom', en: 'Restroom with red and black graphics and a timber wall' } },
    ],
  },
];

export const getProject = (slug: string | undefined, lang: Lang) => projects.find((p) => p.slug[lang] === slug);
export const getProjectById = (id: string) => projects.find((p) => p.id === id)!;

/* ----- image helpers ----- */

type ManifestEntry = { file: string; width: number; height: number };
const m = manifest as Record<string, ManifestEntry[]>;
const WIDTHS = [800, 1600, 2400];

export function imageInfo(project: string, file: string) {
  const entry = m[project]?.find((e) => e.file === file);
  const width = entry?.width ?? 1600;
  const height = entry?.height ?? 900;
  const base = `/images/projects/${project}/${file}`;
  const srcSet = WIDTHS.map((w) => `${base}-${w}.webp ${Math.min(w, width)}w`).join(', ');
  return { src: `${base}-1600.webp`, srcSet, width, height, url: (w: 800 | 1600 | 2400) => `${base}-${w}.webp` };
}

export const imageOf = (p: Project, file: string): ImageRef => ({
  project: p.id,
  file,
  alt: p.images.find((i) => i.file === file)?.alt ?? p.title,
});

export const coverOf = (p: Project): ImageRef => imageOf(p, p.cover);
