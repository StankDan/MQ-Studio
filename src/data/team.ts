import type { L } from '../i18n';

export interface TeamMember {
  slug: string;
  name: string;
  role: L;
  bio: L;
  phone: string;
  phoneHref: string;
  email: string;
  linkedin: string;
  behance: string;
}

export const team: TeamMember[] = [
  {
    slug: 'milan-iskrenov',
    name: 'Milan Iskrenov',
    role: { sr: 'Suosnivač', en: 'Co-founder' },
    bio: {
      sr: 'Milan vodi projekte od prve ideje do poslednjeg detalja, sa posebnom pažnjom na proporcije, svetlost i materijale - podjednako u arhitekturi i u enterijeru.',
      en: 'Milan shapes projects from the first concept to the final detail, with a strong focus on proportion, light and materials - in architecture and interiors alike.',
    },
    phone: '+381 64 855 9102',
    phoneHref: 'tel:+381648559102',
    email: 'milaniskrenov@gmail.com',
    linkedin: 'https://www.linkedin.com/in/milan-iskrenov-939053b8',
    behance: 'https://www.behance.net/milaniskre4249',
  },
  {
    slug: 'milan-markovic',
    name: 'Milan Marković',
    role: { sr: 'Suosnivač', en: 'Co-founder' },
    bio: {
      sr: 'Milan pretvara crteže u fotorealistične slike, animacije i virtuelne ture koje klijentima omogućavaju da dožive prostor mnogo pre nego što bude izgrađen.',
      en: 'Milan turns drawings into photorealistic images, animations and virtual tours that let clients experience a space long before it is built.',
    },
    phone: '+381 565 3822',
    phoneHref: 'tel:+3815653822',
    email: 'markovicmilan87@gmail.com',
    linkedin: 'https://www.linkedin.com/in/milan-markovic-08723733',
    behance: 'https://www.behance.net/milanmarkovic1',
  },
];
