import type { L, Lang } from '../i18n';
import { getProjectById, imageOf, ImageRef } from './projects';

export interface Service {
  /** Stable id - used in ?service= links and the contact form. */
  id: string;
  slug: L;
  number: string;
  title: L;
  tagline: L;
  summary: L;
  intro: L<string[]>;
  deliverables: L<string[]>;
  useCases: L<{ title: string; text: string }[]>;
  image: ImageRef;
  relatedProjects: string[];
  seoDescription: L;
}

const img = (projectId: string, file: string) => imageOf(getProjectById(projectId), file);

export const services: Service[] = [
  {
    id: 'interior-design',
    slug: { sr: 'dizajn-enterijera', en: 'interior-design' },
    number: '01',
    title: { sr: 'Dizajn enterijera', en: 'Interior Design' },
    tagline: { sr: 'Prostori koji se osećaju kao vaši.', en: 'Spaces that feel like yours.' },
    summary: {
      sr: 'Funkcionalni i bezvremenski enterijeri - od koncepta i rasporeda do izbora materijala, nameštaja i rasvete.',
      en: 'Functional, timeless interiors - from concept and layout to materials, furniture and lighting.',
    },
    intro: {
      sr: [
        'Projektujemo enterijere stanova, kuća, vila i poslovnih prostora koji su lepi, ali pre svega udobni za život i rad. Svaki projekat počinje razumevanjem načina na koji koristite prostor.',
        'Kroz koncept, raspored, izbor materijala, nameštaja i rasvete stvaramo skladnu celinu - a fotorealističnim vizualizacijama vidite rezultat pre nego što počne izvođenje.',
      ],
      en: [
        'We design interiors for apartments, houses, villas and commercial spaces that look beautiful and, above all, are comfortable to live and work in. Every project starts with understanding how you use the space.',
        'Through concept, layout, materials, furniture and lighting we create a harmonious whole - and with photorealistic visualizations you see the result before any work begins.',
      ],
    },
    deliverables: {
      sr: ['Idejni koncept i moodboard', 'Funkcionalni raspored i plan nameštaja', 'Izbor materijala, boja i završnih obrada', 'Plan rasvete', 'Detalji nameštaja po meri', 'Fotorealistične 3D vizualizacije'],
      en: ['Concept and moodboard', 'Functional layout and furniture plan', 'Selection of materials, colours and finishes', 'Lighting plan', 'Details for custom-made furniture', 'Photorealistic 3D visualizations'],
    },
    useCases: {
      sr: [
        { title: 'Novi stan ili kuća', text: 'Opremanje novog doma od nule, uz jasan plan i budžet pre početka radova.' },
        { title: 'Renoviranje i redizajn', text: 'Novi život postojećeg prostora - bolji raspored, više svetla i usklađena estetika.' },
      ],
      en: [
        { title: 'A new apartment or house', text: 'Furnishing a new home from scratch, with a clear plan and budget before work begins.' },
        { title: 'Renovation & redesign', text: 'A new life for an existing space - a better layout, more light and a coherent look.' },
      ],
    },
    image: img('residential-building-nis', 'stan2-dnevna-soba-cam1'),
    relatedProjects: ['infinity-gym-nis', 'residential-building-nis', 'villa-koh-samui'],
    seoDescription: {
      sr: 'Dizajn enterijera stanova, kuća, vila i poslovnih prostora - koncept, raspored, materijali, rasveta i 3D vizualizacije. MQ Studio, Niš.',
      en: 'Interior design for apartments, houses, villas and commercial spaces - concept, layout, materials, lighting and 3D visualizations.',
    },
  },
  {
    id: 'exterior-design',
    slug: { sr: 'dizajn-eksterijera', en: 'exterior-design' },
    number: '02',
    title: { sr: 'Dizajn eksterijera', en: 'Exterior Design' },
    tagline: { sr: 'Prvi utisak koji traje.', en: 'A first impression that lasts.' },
    summary: {
      sr: 'Fasade, materijali i uređenje okruženja koji objektu daju karakter i uklapaju ga u prostor.',
      en: 'Facades, materials and surroundings that give a building character and root it in its setting.',
    },
    intro: {
      sr: [
        'Eksterijer je ono što svi vide. Projektujemo fasade i spoljašnje prostore stambenih, porodičnih i poslovnih objekata sa fokusom na proporcije, materijale i odnos prema okruženju.',
        'Bilo da je reč o novogradnji ili rekonstrukciji, kroz varijante i vizualizacije zajedno biramo rešenje koje je lepo, trajno i u skladu sa budžetom.',
      ],
      en: [
        'The exterior is what everyone sees. We design facades and outdoor spaces for residential, private and commercial buildings, focusing on proportion, materials and the relationship with the surroundings.',
        'Whether it is a new build or a renovation, we explore variants and visualizations together to choose a solution that is beautiful, durable and within budget.',
      ],
    },
    deliverables: {
      sr: ['Koncept i studija fasade', 'Izbor materijala, boja i detalja', 'Varijantna rešenja', 'Uređenje dvorišta, terasa i okruženja', 'Fotorealistični prikazi u dnevnim i noćnim scenama'],
      en: ['Facade concept and studies', 'Selection of materials, colours and details', 'Design alternatives', 'Landscaping of gardens, terraces and surroundings', 'Photorealistic day and night views'],
    },
    useCases: {
      sr: [
        { title: 'Novogradnja', text: 'Definisanje arhitektonskog izraza objekta još u fazi projektovanja.' },
        { title: 'Rekonstrukcija fasade', text: 'Osveženje postojećeg objekta kroz nove materijale, boje i detalje.' },
      ],
      en: [
        { title: 'New buildings', text: 'Defining the architectural character of a building early in the design phase.' },
        { title: 'Facade renovation', text: 'Refreshing an existing building with new materials, colours and details.' },
      ],
    },
    image: img('excellence-rivera-saint-tropez', 'exterior5'),
    relatedProjects: ['excellence-rivera-saint-tropez', 'house-type-4-matejovce', 'breitenacker-wallisellen'],
    seoDescription: {
      sr: 'Dizajn eksterijera i fasada stambenih, porodičnih i poslovnih objekata - materijali, varijantna rešenja, uređenje okruženja i vizualizacije.',
      en: 'Exterior and facade design for residential, private and commercial buildings - materials, design alternatives, landscaping and visualizations.',
    },
  },
  {
    id: '3d-visualization',
    slug: { sr: '3d-vizualizacija', en: '3d-visualization' },
    number: '03',
    title: { sr: '3D vizualizacija', en: '3D Visualization' },
    tagline: { sr: 'Vidite ga pre nego što je izgrađen.', en: 'See it before it’s built.' },
    summary: {
      sr: 'Fotorealistični renderi eksterijera i enterijera koji vaš projekat predstavljaju jasno, ubedljivo i sa karakterom.',
      en: 'Photorealistic exterior and interior renderings that present your project clearly, convincingly and with character.',
    },
    intro: {
      sr: [
        'Izrađujemo visokokvalitetne, fotorealistične 3D vizualizacije arhitektonskih projekata - od siluete objekta u okruženju do teksture jedne zidne obloge.',
        'Svaka slika je komponovana okom arhitekte: promišljeni kadrovi, prirodna svetlost i realistični materijali pomažu arhitektama, investitorima i dizajnerima da svoje projekte predstave sigurno i upečatljivo.',
      ],
      en: [
        'We create high-quality, photorealistic 3D visualizations of architectural projects - from the silhouette of a building in its surroundings to the texture of a single wall finish.',
        'Every image is composed with an architect’s eye: considered camera angles, natural light and realistic materials that help architects, developers and designers present their projects with confidence and impact.',
      ],
    },
    deliverables: {
      sr: ['Renderi eksterijera i enterijera', 'Realistični materijali, osvetljenje i zelenilo', 'Dnevne, sumračne i noćne scene', 'Pogledi iz vazduha koji prikazuju objekat u kontekstu', 'Visoka rezolucija za štampu i web', '3D animacije i šetnje kroz prostor na zahtev'],
      en: ['Exterior and interior renderings', 'Realistic materials, lighting and landscaping', 'Day, dusk and night scenes', 'Aerial views that place the project in its context', 'High resolution for both print and web', '3D animations and walkthroughs on request'],
    },
    useCases: {
      sr: [
        { title: 'Prodaja pre izgradnje', text: 'Slike za bilborde, brošure, sajtove i oglase koje prodaju stanove dok je gradilište još prazna parcela.' },
        { title: 'Prezentacije i konkursi', text: 'Predstavljanje koncepta klijentima, žirijima ili nadležnim organima kroz slike koje se razumeju na prvi pogled.' },
      ],
      en: [
        { title: 'Pre-sales marketing', text: 'Images for billboards, brochures, websites and listings that sell units while the site is still an empty plot.' },
        { title: 'Design reviews & competitions', text: 'Present a concept to clients, juries or planning authorities with images that are understood at a glance.' },
      ],
    },
    image: img('breitenacker-wallisellen', 'exterior2'),
    relatedProjects: ['breitenacker-wallisellen', 'excellence-rivera-saint-tropez', 'house-type-4-matejovce'],
    seoDescription: {
      sr: 'Fotorealistična arhitektonska 3D vizualizacija - renderi eksterijera i enterijera, pogledi iz vazduha i animacije za arhitekte, investitore i dizajnere.',
      en: 'Photorealistic architectural 3D visualization - exterior and interior renderings, aerial views and animations for architects, developers and designers.',
    },
  },
  {
    id: '360-virtual-tours',
    slug: { sr: '360-virtuelne-ture', en: '360-virtual-tours' },
    number: '04',
    title: { sr: '360° virtuelne ture', en: '360° Virtual Tours' },
    tagline: { sr: 'Uđite. Razgledajte. Osetite se kao kod kuće.', en: 'Step inside. Look around. Feel at home.' },
    summary: {
      sr: 'Interaktivne 360° ture koje klijentima omogućavaju da prošetaju kroz prostor i dožive ga pre završetka gradnje.',
      en: 'Immersive 360° tours that let clients walk through a space and experience it before construction is finished.',
    },
    intro: {
      sr: [
        'Naše 360° virtuelne ture pretvaraju arhitektonske prostore u interaktivno iskustvo. Posetioci se slobodno kreću iz prostorije u prostoriju i stiču pravi osećaj razmere, svetla i atmosfere - mnogo pre useljenja.',
        'Ture rade u svakom savremenom pretraživaču i dele se jednim linkom, tako da kupci, investitori i partneri mogu da istraže projekat sa bilo kog mesta na svetu.',
      ],
      en: [
        'Our 360° virtual tours turn architectural spaces into interactive experiences. Viewers move freely from room to room and get a true sense of scale, light and atmosphere - long before the keys are handed over.',
        'Tours run in any modern browser and can be shared with a single link, so buyers, investors and partners can explore a project from anywhere in the world.',
      ],
    },
    deliverables: {
      sr: ['Interaktivne 360° panorame', 'Kretanje iz prostorije u prostoriju preko interaktivnih tačaka', 'Rad na telefonima, tabletima, računarima i VR naočarima', 'Jednostavno ugrađivanje na sajt ili deljenje linkom'],
      en: ['Interactive 360° panoramas', 'Room-to-room navigation with hotspots', 'Works on phones, tablets, desktops and VR headsets', 'Easy to embed on your website or share by link'],
    },
    useCases: {
      sr: [
        { title: 'Kupci i investitori na daljinu', text: 'Klijenti iz inostranstva mogu da prošetaju kroz stan sa bilo kog mesta i donesu odluku sa sigurnošću.' },
        { title: 'Ogledni stan - bez opremanja', text: 'Umesto skupog opremljenog oglednog stana, tura koja se deli linkom, mejlom ili na ekranu u prodajnom centru.' },
      ],
      en: [
        { title: 'Remote buyers & investors', text: 'Clients abroad can walk through an apartment from anywhere and make decisions with confidence.' },
        { title: 'A show apartment - without building one', text: 'Replace a costly furnished model unit with a tour that is shared by link, email or on a sales-office screen.' },
      ],
    },
    image: img('villa-koh-samui', '2villa-cam-1'),
    relatedProjects: ['villa-koh-samui', 'scandinavian-houses-stavanger', 'residential-building-nis'],
    seoDescription: {
      sr: 'Interaktivne 360° virtuelne ture arhitektonskih prostora - panorame sa kretanjem kroz prostorije za telefone, računare i VR naočare.',
      en: 'Immersive 360° virtual tours of architectural spaces - interactive panoramas with room-to-room navigation for phones, desktops and VR headsets.',
    },
  },
  {
    id: 'architectural-plans',
    slug: { sr: 'arhitektonski-planovi', en: 'architectural-plans' },
    number: '05',
    title: { sr: 'Arhitektonski planovi', en: 'Architectural Plans' },
    tagline: { sr: 'Osnove koje svi razumeju.', en: 'Floor plans people love to read.' },
    summary: {
      sr: 'Jasni i atraktivni 2D i 3D prezentacioni planovi koji tehničke crteže pretvaraju u nešto što svako razume.',
      en: 'Clear, attractive 2D and 3D presentation plans that turn technical drawings into something everyone understands.',
    },
    intro: {
      sr: [
        'Standardne arhitektonske crteže pretvaramo u profinjene prezentacione planove. Dodajemo nameštaj, teksture, materijale i detalje, tako da tehnički crtež postaje jasan i privlačan dokument.',
        'Rezultat pomaže kupcima da zamisle svoj budući dom, a investitorima daje dosledan i profesionalan materijal za svaki stan u projektu.',
      ],
      en: [
        'We transform standard architectural drawings into refined presentation plans. Furniture, textures, materials and detailing are added so that a technical drawing becomes a clear and attractive document.',
        'The result helps buyers picture their future home and gives developers consistent, professional material for every unit in a project.',
      ],
    },
    deliverables: {
      sr: ['2D i 3D prezentacione osnove', 'Nameštaj, teksture i materijali', 'Tabele površina i jasno označene prostorije', 'Dosledan stil za sve stambene jedinice', 'Spremno za brošure, oglase i sajtove'],
      en: ['2D and 3D presentation floor plans', 'Furniture, textures and materials', 'Area schedules and clear room labelling', 'A consistent style across all units', 'Ready for brochures, listings and websites'],
    },
    useCases: {
      sr: [
        { title: 'Prodajne brošure i oglasi', text: 'Svaka stambena jedinica dobija jasan plan koji kupci razumeju bez čitanja kota.' },
        { title: 'Varijante rasporeda i opremanja', text: 'Prikaz kako se prostor može opremiti ili poređenje varijanti rasporeda, da bi kupci u njemu prepoznali svoj život.' },
      ],
      en: [
        { title: 'Sales brochures & listings', text: 'Each unit gets a clear plan that buyers understand without reading dimension lines.' },
        { title: 'Layout & furnishing options', text: 'Show how a space can be furnished, or compare layout variants, so buyers can see their own life in it.' },
      ],
    },
    image: img('residential-building-nis', 'stan2'),
    relatedProjects: ['residential-building-nis', 'breitenacker-wallisellen', 'house-type-4-matejovce'],
    seoDescription: {
      sr: 'Arhitektonski prezentacioni planovi - opremljene 2D i 3D osnove sa materijalima i tabelama površina, spremne za brošure i oglase.',
      en: 'Architectural presentation plans - furnished 2D and 3D floor plans with materials and area schedules, ready for brochures and listings.',
    },
  },
  {
    id: 'consulting',
    slug: { sr: 'konsultacije', en: 'consulting' },
    number: '06',
    title: { sr: 'Konsultacije', en: 'Consulting' },
    tagline: { sr: 'Prave odluke od samog početka.', en: 'The right decisions from the very start.' },
    summary: {
      sr: 'Stručni savet pre kupovine, gradnje ili renoviranja - da biste izbegli skupe greške i dobili najviše od prostora.',
      en: 'Expert advice before you buy, build or renovate - to avoid costly mistakes and get the most out of your space.',
    },
    intro: {
      sr: [
        'Pre nego što kupite stan ili plac, započnete gradnju ili renoviranje, razgovor sa arhitektom može da uštedi mnogo vremena i novca. Analiziramo vaše potrebe, prostor i mogućnosti i dajemo jasne, praktične preporuke.',
        'Konsultacije su dostupne uživo u Nišu ili online, kao pojedinačan sastanak ili kao podrška tokom celog projekta.',
      ],
      en: [
        'Before you buy an apartment or a plot, start building or renovating, a conversation with an architect can save a great deal of time and money. We analyse your needs, the space and the possibilities, and give clear, practical recommendations.',
        'Consultations are available in person in Niš or online, as a single meeting or as ongoing support throughout a project.',
      ],
    },
    deliverables: {
      sr: ['Analiza prostora, parcele ili postojećeg objekta', 'Saveti o rasporedu, materijalima i budžetu', 'Procena mogućnosti pre kupovine nekretnine', 'Preporuke za postupak i dalje korake', 'Konsultacije uživo ili online'],
      en: ['Analysis of the space, plot or existing building', 'Advice on layout, materials and budget', 'Assessment of potential before buying a property', 'Recommendations on procedure and next steps', 'Consultations in person or online'],
    },
    useCases: {
      sr: [
        { title: 'Pre kupovine nekretnine', text: 'Procena da li stan, kuća ili plac odgovaraju vašim planovima i šta je sve moguće izvesti.' },
        { title: 'Pre gradnje ili renoviranja', text: 'Jasan plan, prioriteti i realan budžet pre nego što počnu radovi.' },
      ],
      en: [
        { title: 'Before buying a property', text: 'An assessment of whether an apartment, house or plot fits your plans and what can be achieved.' },
        { title: 'Before building or renovating', text: 'A clear plan, priorities and a realistic budget before any work begins.' },
      ],
    },
    image: img('scandinavian-houses-stavanger', 'milutin-boligringen-w6'),
    relatedProjects: ['scandinavian-houses-stavanger', 'house-type-4-matejovce', 'residential-building-nis'],
    seoDescription: {
      sr: 'Arhitektonske konsultacije pre kupovine, gradnje ili renoviranja - analiza prostora, saveti o rasporedu, materijalima i budžetu. Uživo u Nišu ili online.',
      en: 'Architectural consulting before buying, building or renovating - analysis of the space and advice on layout, materials and budget. In person in Niš or online.',
    },
  },
  {
    id: 'design-supervision',
    slug: { sr: 'autorski-nadzor', en: 'design-supervision' },
    number: '07',
    title: { sr: 'Autorski nadzor', en: 'Design Supervision' },
    tagline: { sr: 'Projekat izveden onako kako je zamišljen.', en: 'Built exactly as it was designed.' },
    summary: {
      sr: 'Praćenje izvođenja radova kako bi svaki detalj projekta bio realizovan u skladu sa idejom i kvalitetom.',
      en: 'Monitoring construction so that every detail of the design is realised as intended and to the right standard.',
    },
    intro: {
      sr: [
        'I najbolji projekat može da izgubi kvalitet tokom izvođenja. Kroz autorski nadzor pratimo radove na objektu i obezbeđujemo da se projekat realizuje u skladu sa idejom, detaljima i dogovorenim materijalima.',
        'Redovno obilazimo gradilište, sarađujemo sa izvođačima i dobavljačima i blagovremeno rešavamo pitanja koja se jave u toku gradnje.',
      ],
      en: [
        'Even the best design can lose quality during construction. Through design supervision we follow the works on site and make sure the project is realised in line with the concept, the details and the agreed materials.',
        'We visit the site regularly, work closely with contractors and suppliers, and resolve questions that come up during construction in good time.',
      ],
    },
    deliverables: {
      sr: ['Obilasci gradilišta i izveštaji', 'Kontrola usklađenosti sa projektom', 'Saradnja sa izvođačima i dobavljačima', 'Rešavanje detalja i izmena u toku gradnje', 'Pomoć pri izboru i nabavci materijala i opreme'],
      en: ['Site visits and reports', 'Checking compliance with the design', 'Coordination with contractors and suppliers', 'Resolving details and changes during construction', 'Help with selecting and sourcing materials and equipment'],
    },
    useCases: {
      sr: [
        { title: 'Gradnja kuće ili zgrade', text: 'Sigurnost da će objekat biti izgrađen tačno onako kako je projektovan.' },
        { title: 'Izvođenje enterijera', text: 'Kontrola kvaliteta završnih radova, nameštaja po meri i ugradnje opreme.' },
      ],
      en: [
        { title: 'Building a house or residential block', text: 'Confidence that the building will be built exactly as designed.' },
        { title: 'Interior fit-out', text: 'Quality control of finishes, custom furniture and installed equipment.' },
      ],
    },
    image: img('house-type-4-matejovce', 'type-4-nv-cam-2'),
    relatedProjects: ['house-type-4-matejovce', 'excellence-rivera-saint-tropez', 'breitenacker-wallisellen'],
    seoDescription: {
      sr: 'Autorski nadzor nad izvođenjem radova - obilasci gradilišta, kontrola usklađenosti sa projektom i saradnja sa izvođačima.',
      en: 'Design supervision during construction - site visits, checking compliance with the design and coordination with contractors.',
    },
  },
];

export const getService = (slug: string | undefined, lang: Lang) => services.find((s) => s.slug[lang] === slug);
export const getServiceById = (id: string | null | undefined) => services.find((s) => s.id === id);
