import { PHONE_NUMBER, SOCIAL_LINKS } from '@/lib/config';
import { themeConfig } from '@/lib/theme';

export interface FounderSocials {
  linkedin?: string;
  twitter?: string;
  facebook?: string;
  instagram?: string;
  website?: string;
}

export interface FounderContact {
  phone?: string;
  whatsapp?: string;
  email?: string;
  telegram?: string;
  location?: string;
}

export interface Founder {
  id: string;
  name: string;
  role: string;
  tagline?: string;
  badge?: string;
  /** Path to image inside /public (e.g. '/founder/founder.jpg') or external URL */
  image?: string;
  shortBio: string;
  fullBio?: string[];
  quote?: string;
  experience?: string;
  education?: string;
  languages?: string[];
  expertise?: string[];
  achievements?: string[];
  contact?: FounderContact;
  socials?: FounderSocials;
}

export interface FounderPillar {
  title: string;
  description: string;
}

export interface FounderPageContent {
  badgeLabel: string;
  heading: string;
  headingHighlight: string;
  subtitle: string;
  pillarsHeading: string;
  pillarsSubheading: string;
  pillars: FounderPillar[];
}

export const founderPageContent: FounderPageContent = {
  badgeLabel: 'Leadership & Vision',
  heading: 'Meet the Visionary Behind',
  headingHighlight: 'Medibeeglobal.',
  subtitle:
    'Guided by compassion, clinical transparency, and cross-border dedication—helping Cambodian families access trusted medical care in India with clarity and dignity.',
  pillarsHeading: 'Our Founding Principles',
  pillarsSubheading:
    'Every patient partnership is built on direct accountability, clear communication, and zero hidden margins.',
  pillars: [
    {
      title: 'Patient-First Advocacy',
      description:
        'Every medical dossier is reviewed with personal attention so families receive honest clinical options rather than generic referrals.',
    },
    {
      title: 'Direct Hospital Transparency',
      description:
        'Patients settle treatment costs directly with JCI & NABH accredited hospitals in India—no inflated bills or hidden broker fees.',
    },
    {
      title: 'End-to-End Human Support',
      description:
        'From Khmer translation and medical visa support to airport welcome and post-return follow-ups, families are never left alone.',
    },
  ],
};

/**
 * Dynamic Founders List
 * - Add 1 entry for the Single Founder Spotlight layout.
 * - Add 2+ entries to automatically switch to the Multi-Founder Leadership Grid.
 */
export const foundersData: Founder[] = [
  {
    id: 'founder-medibeeglobal',
    name: 'Founder & Managing Director',
    role: 'Founder & Chief Executive Officer, Medibeeglobal',
    tagline: 'Building a trusted Cambodia–India healthcare bridge',
    badge: 'Founder & Leadership',
    // Place your founder image in /public/founder/... and update the path below (e.g. '/founder/profile.jpg')
    image: '',
    shortBio:
      'Medibeeglobal was established with a clear purpose: to remove confusion, language barriers, and hidden costs for Cambodian families seeking life-saving specialty treatment in India.',
    fullBio: [
      'After witnessing how difficult it can be for patients to navigate overseas hospital selections, medical visa paperwork, and post-surgical follow-ups alone, our founder set out to create a single, dependable point of coordination between Cambodia and India’s top accredited hospitals.',
      'Working closely with senior specialists across Delhi NCR, Bengaluru, Mumbai, and Chennai alongside our dedicated Khmer-speaking care team in Phnom Penh, Medibeeglobal ensures every family receives clear treatment estimates, verified doctor opinions, and compassionate accompaniment at every step.',
    ],
    quote:
      'When a family is facing a critical health decision abroad, they deserve clarity, honesty, and someone standing beside them from the very first call until full recovery back home.',
    experience: 'Cross-Border Healthcare & Patient Advocacy',
    education: 'International Healthcare Coordination & Management',
    languages: ['English', 'Khmer', 'Hindi'],
    expertise: [
      'Cross-Border Medical Coordination',
      'JCI Hospital Partnerships',
      'Transparent Treatment Planning',
      'Patient & Family Advocacy',
    ],
    achievements: [
      'Established direct coordination channels with premier JCI & NABH accredited Indian hospitals',
      'Championed 100% direct hospital billing with zero middleman markups for Cambodian patients',
      'Built an end-to-end support network covering medical visas, travel, Khmer translation & tele-follow-up',
    ],
    contact: {
      phone: PHONE_NUMBER,
      whatsapp: PHONE_NUMBER,
      email: themeConfig.brand.contact.email,
      location: 'Phnom Penh, Cambodia & India Partner Network',
    },
    socials: {
      linkedin: SOCIAL_LINKS.linkedin || undefined,
      facebook: SOCIAL_LINKS.facebook || undefined,
      instagram: SOCIAL_LINKS.instagram || undefined,
    },
  },
];
