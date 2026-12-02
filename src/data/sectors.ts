import type { L, Lang } from '../i18n';
import { getProjectById, imageOf, ImageRef, SectorId } from './projects';

export interface Sector {
  id: SectorId;
  slug: L;
  number: string;
  title: L;
  summary: L;
  text: L<string[]>;
  points: L<string[]>;
  image: ImageRef;
  seoDescription: L;
  /** Used in "Planning a ... project?" */
  ctaNoun: L;
}

export const sectors: Sector[] = [
  {
    id: 'residential-buildings',
    slug: { sr: 'stambeni-objekti', en: 'residential-buildings' },
    number: '01',
    title: { sr: 'Stambeni objekti', en: 'Residential Buildings' },
    summary: {
      sr: 'Višeporodične zgrade i stambeni kompleksi projektovani za udobnost svakodnevnog života i trajnu vrednost.',
      en: 'Multi-family buildings and apartment complexes designed for everyday comfort and lasting value.',
    },
    text: {
      sr: [
        'Od manjih urbanih interpolacija do višeporodičnih kompleksa, projektujemo i vizualizujemo stambene objekte u kojima se dobra arhitektura susreće sa svakodnevnim životom. Jasni rasporedi, puno prirodne svetlosti i smirena, bezvremenska fasada su u srži svakog rešenja.',
        'Investitorima isporučujemo sve što je potrebno da objekat izađe na tržište - od prezentacionih planova za svaki stan do fotorealističnih vizualizacija i virtuelnih tura.',
      ],
      en: [
        'From compact urban infill to multi-family complexes, we design and visualize residential buildings where good architecture meets everyday life. Clear layouts, generous daylight and a calm, timeless facade are at the core of every scheme.',
        'For developers we deliver everything needed to bring a building to market - from presentation plans for each unit to photorealistic visualizations and virtual tours.',
      ],
    },
    points: {
      sr: ['Stambene i višeporodične zgrade', 'Rasporedi stanova i prezentacioni planovi', 'Studije fasada i vizualizacije eksterijera', 'Enterijeri oglednih stanova'],
      en: ['Apartment buildings & multi-family homes', 'Unit layouts and presentation plans', 'Facade studies and exterior visualizations', 'Interiors for show apartments'],
    },
    image: imageOf(getProjectById('breitenacker-wallisellen'), 'exterior1'),
    seoDescription: {
      sr: 'Arhitektura i 3D vizualizacija stambenih zgrada i kompleksa - projektovanje, prezentacioni planovi i fotorealistični renderi.',
      en: 'Architecture and 3D visualization of residential buildings and apartment complexes - design, presentation plans and photorealistic renderings.',
    },
    ctaNoun: { sr: 'stambeni objekat', en: 'residential building' },
  },
  {
    id: 'houses-and-villas',
    slug: { sr: 'kuce-i-vile', en: 'houses-and-villas' },
    number: '02',
    title: { sr: 'Kuće i vile', en: 'Houses & Villas' },
    summary: {
      sr: 'Porodične kuće, vile i dvojne kuće - po meri ljudi koji u njima žive i mesta na kome se nalaze.',
      en: 'Private homes, villas and semi-detached houses - tailored to the people who live in them and the place they stand.',
    },
    text: {
      sr: [
        'Dom je najličnija vrsta arhitekture. Projektujemo kuće i vile koje odgovaraju lokaciji, klimi i načinu života vlasnika - bilo da je reč o mediteranskoj vili, skandinavskoj porodičnoj kući ili savremenoj kući u prirodi.',
        'Radimo i arhitekturu i enterijer, pa su materijali, svetlost i detalji promišljeni zajedno od prve skice.',
      ],
      en: [
        'A home is the most personal kind of architecture. We design houses and villas that respond to their site, climate and the way their owners live - whether a Mediterranean villa, a Scandinavian family home or a contemporary house in the countryside.',
        'We work across architecture and interiors, so material, light and detail are considered together from the very first sketch.',
      ],
    },
    points: {
      sr: ['Porodične i dvojne kuće', 'Luksuzne vile', 'Dizajn i opremanje enterijera', 'Vizualizacija eksterijera i okruženja'],
      en: ['Family houses and semi-detached homes', 'Luxury villas', 'Interior design and furnishing', 'Exterior and landscape visualization'],
    },
    image: imageOf(getProjectById('house-type-4-matejovce'), 'type-4-nv-cam-1'),
    seoDescription: {
      sr: 'Projektovanje i vizualizacija porodičnih kuća, vila i dvojnih kuća - arhitektura i enterijer.',
      en: 'Design and visualization of private houses, villas and semi-detached homes - architecture and interiors.',
    },
    ctaNoun: { sr: 'kuću ili vilu', en: 'house or villa' },
  },
  {
    id: 'commercial-buildings',
    slug: { sr: 'poslovni-objekti', en: 'commercial-buildings' },
    number: '03',
    title: { sr: 'Poslovni objekti', en: 'Commercial Buildings' },
    summary: {
      sr: 'Kancelarije, teretane, hale i prodajni prostori koji predstavljaju brend i svakodnevno vredno rade.',
      en: 'Offices, gyms, halls and retail spaces that represent a brand and work hard every day.',
    },
    text: {
      sr: [
        'Poslovna arhitektura mora istovremeno da besprekorno funkcioniše za ljude unutra i da jasno komunicira sa svima spolja. Kancelarije, teretane, sportske i industrijske hale i prodajne prostore projektujemo i vizualizujemo sa istom preciznošću kao i svaki dom.',
        'Naše vizualizacije i virtuelne ture pomažu vlasnicima, zakupcima i investitorima da poslovni projekat razumeju na vreme - kao podrška izdavanju, finansiranju i dobijanju dozvola.',
      ],
      en: [
        'Commercial architecture has to do two things at once: work flawlessly for the people inside and communicate clearly to everyone outside. We design and visualize offices, gyms, sports and industrial halls and retail spaces with the same precision we bring to every home.',
        'Our visualizations and virtual tours help owners, tenants and investors understand a commercial project early - supporting leasing, financing and approvals.',
      ],
    },
    points: {
      sr: ['Poslovne zgrade i kancelarije', 'Teretane i sportske hale', 'Prodajni prostori i saloni', 'Industrijske i proizvodne hale'],
      en: ['Office buildings and workspaces', 'Gyms and sports halls', 'Retail spaces and showrooms', 'Industrial and production halls'],
    },
    // focus: keeps the equipment in frame (and the person on the right out of it) in narrow crops
    image: { ...imageOf(getProjectById('infinity-gym-nis'), 'infinity-gym-cam-4'), focus: '38% 50%' },
    seoDescription: {
      sr: 'Arhitektura i 3D vizualizacija poslovnih objekata - kancelarije, teretane, sportske i industrijske hale i prodajni prostori.',
      en: 'Architecture and 3D visualization of commercial buildings - offices, gyms, sports and industrial halls and retail spaces.',
    },
    ctaNoun: { sr: 'poslovni objekat', en: 'commercial building' },
  },
];

export const getSector = (slug: string | undefined, lang: Lang) => sectors.find((s) => s.slug[lang] === slug);
export const getSectorById = (id: string) => sectors.find((s) => s.id === id)!;
