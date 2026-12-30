export interface PracticeArea {
  id: 'business' | 'criminal' | 'family';
  title: string;
  shortDesc: string;
  fullDesc: string;
  highlights: string[];
}

export interface LawyerProfile {
  id: string;
  name: string;
  specialty: string;
  experience: string;
  casesHandled: string;
  availability: string;
}

export interface Testimonial {
  id: 'leslie' | 'randy';
  quote: string;
  name: string;
  role: string;
  avatarBg: string;
}

export const PRACTICE_AREAS: PracticeArea[] = [
  {
    id: 'business',
    title: 'Business Law',
    shortDesc:
      'There are various forms of legal business entities ranging from the sole trader.',
    fullDesc:
      'From entity formation and shareholder agreements to commercial disputes and regulatory compliance, our business attorneys safeguard growing enterprises at every stage.',
    highlights: [
      'Entity structuring & corporate governance',
      'Commercial contracts & vendor negotiations',
      'Mergers, acquisitions & dispute resolution',
    ],
  },
  {
    id: 'criminal',
    title: 'Criminal Law',
    shortDesc:
      'Criminal law is the body of law that relates to crime, conduct perceived as threatening, harmful.',
    fullDesc:
      'Our defence team brings over 60 years of combined courtroom experience, representing clients facing investigations, bail proceedings, and complex criminal trials.',
    highlights: [
      'Immediate bail & pre-charge counsel',
      'Dedicated trial defence representation',
      'Appeals, record expungement & rights protection',
    ],
  },
  {
    id: 'family',
    title: 'Family Law',
    shortDesc:
      'Family law is a legal practice area that focuses on issues involving family relationships.',
    fullDesc:
      'Compassionate, discreet guidance for families navigating sensitive transitions including custody arrangements, mediation, and asset division.',
    highlights: [
      'Custody & parenting agreement mediation',
      'Fair marital asset & estate settlements',
      'Adoption, guardianship & domestic orders',
    ],
  },
];

export const SERVICE_PILLARS = [
  {
    id: 'expert' as const,
    title: 'Expert Lawyer',
    description:
      'One of the first things we will do is help you understand your rights.',
  },
  {
    id: 'allegations' as const,
    title: 'Allegations',
    description:
      'You have a right to know every detail of the allegations.',
  },
  {
    id: 'support' as const,
    title: 'Support',
    description: 'Our team is available 24/7 to provide help and support.',
  },
];

export const LAWYER_DIRECTORY: LawyerProfile[] = [
  {
    id: 'eleanor-hart',
    name: 'Eleanor Hart',
    specialty: 'Criminal Law',
    experience: '14 Years Experience',
    casesHandled: '1,420+ Cases',
    availability: 'Available Today',
  },
  {
    id: 'marcus-reid',
    name: 'Marcus Reid',
    specialty: 'Business Law',
    experience: '18 Years Experience',
    casesHandled: '980+ Cases',
    availability: 'Next Slot: Tomorrow',
  },
  {
    id: 'claire-bennett',
    name: 'Claire Bennett',
    specialty: 'Family Law',
    experience: '11 Years Experience',
    casesHandled: '760+ Cases',
    availability: 'Available Today',
  },
  {
    id: 'david-mercer',
    name: 'David Mercer',
    specialty: 'Criminal Law',
    experience: '19 Years Experience',
    casesHandled: '2,150+ Cases',
    availability: '24/7 Emergency Desk',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'leslie',
    quote:
      '"My friends are saying \'Wow! He looks really good!\' And I\'m like \'Thank you.\' Also why and there."',
    name: 'Leslie Alexander',
    role: 'Marketing Officer, RTM',
    avatarBg: '#8BBAC2',
  },
  {
    id: 'randy',
    quote:
      '"Our team is available 24/7 to provide help and support without any hassle."',
    name: 'Randy Elliot',
    role: 'Marketing Officer, RTM',
    avatarBg: '#E3B96E',
  },
];

export type FooterLink =
  | {label: string; href: string}
  | {label: string; action: 'contact' | 'lawyers'};

export const FOOTER_PRACTICE_LINKS: FooterLink[] = [
  {label: 'Practice Area', href: '#practice-areas'},
  {label: 'Our Firm', href: '#about-us'},
  {label: 'Careers', action: 'contact'},
  {label: 'Attorneys', action: 'lawyers'},
  {label: 'Case Result', action: 'lawyers'},
];

export const FOOTER_COMPANY_LINKS: FooterLink[] = [
  {label: 'About Us', href: '#about-us'},
  {label: 'Contact Us', action: 'contact'},
  {label: 'Career', action: 'contact'},
  {label: 'Law Certification', href: '#services'},
  {label: 'Lawyer', action: 'lawyers'},
];
