export type DesignCategoryId =
  | 'all'
  | 'product-design'
  | 'ui-ux-design'
  | 'web-design'
  | 'visual-design';

export type PortfolioPreviewType =
  | 'saas-dashboard'
  | 'mobile-ui'
  | 'web-layout'
  | 'brand-type';

export interface NavItem {
  label: string;
  href: string;
}

export interface HeroCandidate {
  id: string;
  number: string;
  name: string;
  role: string;
  categoryLabel: string;
  experience: string;
  category: Exclude<DesignCategoryId, 'all'>;
  categoryIcon: 'layers' | 'pen-tool' | 'code' | 'image';
  description: string;
  skills: string[];
  photoUrl: string;
  previewType: PortfolioPreviewType;
  gradientFrom: string;
  gradientTo: string;
  highlighted?: boolean;
  location: string;
  availability: string;
  bio: string;
  selectedWork: string[];
}

export interface DesignCategory {
  id: Exclude<DesignCategoryId, 'all'>;
  index: string;
  title: string;
  summary: string;
  roles: string[];
  typicalScope: string;
}

export interface ProcessStep {
  index: string;
  title: string;
  description: string;
  deliverable: string;
}

export interface SampleOpportunity {
  id: string;
  title: string;
  companyType: string;
  category: Exclude<DesignCategoryId, 'all'>;
  location: string;
  engagement: string;
  compensationRange: string;
}

export const RESUME_SUBMIT_URL = 'https://forms.gle/NrugqyMoK3s7EbzbA';
export const WHATSAPP_CHANNEL_URL =
  'https://whatsapp.com/channel/0029VbBgYUn2Jl84hEdz6l1H';

export const NAV_ITEMS: NavItem[] = [
  { label: 'For Companies', href: '#for-companies' },
  { label: 'For Designers', href: '#for-designers' },
  { label: 'Design Categories', href: '#categories' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'About', href: '#about' },
];

export const HERO_CANDIDATES: HeroCandidate[] = [
  {
    id: 'arjun-mehta',
    number: '01',
    name: 'Arjun Mehta',
    role: 'Product Designer',
    categoryLabel: 'Product Design',
    experience: '4+ Years Experience',
    category: 'product-design',
    categoryIcon: 'layers',
    description: 'Designs scalable and user-friendly product experiences.',
    skills: ['SaaS Design', 'UX Research', 'Design Systems'],
    photoUrl: '/src/assets/images/candidate_arjun_mehta_1798463335217.jpg',
    previewType: 'saas-dashboard',
    gradientFrom: '#B9CCF5',
    gradientTo: '#DCE5F7',
    highlighted: true,
    location: 'Bengaluru · Remote / Hybrid',
    availability: 'Available · Sample profile',
    bio: 'Product designer focused on B2B SaaS workflows, multi-role dashboards, and scalable component libraries built closely with frontend engineering.',
    selectedWork: [
      'Self-serve billing & analytics console redesign',
      'Cross-product Figma token and component library',
      'Onboarding research study across 38 active teams',
    ],
  },
  {
    id: 'priya-sharma',
    number: '02',
    name: 'Priya Sharma',
    role: 'UI/UX Designer',
    categoryLabel: 'UI/UX Design',
    experience: '3+ Years Experience',
    category: 'ui-ux-design',
    categoryIcon: 'pen-tool',
    description: 'Creates intuitive and engaging digital experiences.',
    skills: ['UX Design', 'User Flows', 'Prototyping'],
    photoUrl: '/src/assets/images/candidate_priya_sharma_1798463334190.jpg',
    previewType: 'mobile-ui',
    gradientFrom: '#E9C5D6',
    gradientTo: '#F4DCE7',
    location: 'Mumbai · Remote / Hybrid',
    availability: 'Open to full-time · Sample profile',
    bio: 'UI/UX designer specializing in mobile-first consumer products, structured user journeys, and rapid interactive prototyping validated with real users.',
    selectedWork: [
      'iOS and Android checkout simplification flow',
      'Interactive usability prototype suite for fintech app',
      'Accessibility and tap-target audit across 40+ screens',
    ],
  },
  {
    id: 'rohan-kapoor',
    number: '03',
    name: 'Rohan Kapoor',
    role: 'Web Designer',
    categoryLabel: 'Web Design',
    experience: '5+ Years Experience',
    category: 'web-design',
    categoryIcon: 'code',
    description: 'Builds modern, responsive and high-performing websites.',
    skills: ['Web Design', 'WordPress', 'Figma'],
    photoUrl: '/src/assets/images/candidate_rohan_kapoor_1798463336882.jpg',
    previewType: 'web-layout',
    gradientFrom: '#BDE46C',
    gradientTo: '#D9EDA4',
    location: 'New Delhi · Remote',
    availability: 'Available · Sample profile',
    bio: 'Web designer bridging editorial layout craft with responsive front-end execution, helping startups ship clear marketing sites that convert.',
    selectedWork: [
      'Modular marketing site system for B2B software brand',
      'Custom responsive WordPress architecture & CMS blocks',
      'Core Web Vitals layout & typography overhaul',
    ],
  },
  {
    id: 'sneha-rao',
    number: '04',
    name: 'Sneha Rao',
    role: 'Visual Designer',
    categoryLabel: 'Visual Design',
    experience: '4+ Years Experience',
    category: 'visual-design',
    categoryIcon: 'image',
    description: 'Creates impactful visuals and brand experiences.',
    skills: ['Branding', 'Visual Design', 'Creative Design'],
    photoUrl: '/src/assets/images/candidate_sneha_rao_1798463335424.jpg',
    previewType: 'brand-type',
    gradientFrom: '#F5C5A7',
    gradientTo: '#F9DFCB',
    location: 'Hyderabad · Remote / Hybrid',
    availability: 'Open to full-time · Sample profile',
    bio: 'Visual and brand designer crafting crisp typographic hierarchies, identity systems, and cohesive campaign assets across digital product touchpoints.',
    selectedWork: [
      'Monochrome brand identity & typographic system',
      'Launch campaign art direction for SaaS platform',
      'Editorial deck templates and social design kit',
    ],
  },
];

export const DESIGN_CATEGORIES: DesignCategory[] = [
  {
    id: 'product-design',
    index: '01',
    title: 'Product Design',
    summary:
      'End-to-end thinkers who own problem framing, product flows, prototyping, and high-craft shipping across web and mobile.',
    roles: ['Senior Product Designer', 'Staff Product Designer', 'Founding Designer'],
    typicalScope: '0→1 launches, SaaS workflows, consumer apps',
  },
  {
    id: 'ui-ux-design',
    index: '02',
    title: 'UI/UX Design',
    summary:
      'User-centered designers translating complex requirements into clear journeys, wireframes, and polished interactive interfaces.',
    roles: ['UI/UX Designer', 'UX Researcher', 'Interaction Designer'],
    typicalScope: 'Mobile apps, user flows, usability testing',
  },
  {
    id: 'web-design',
    index: '03',
    title: 'Web Design',
    summary:
      'Responsive web specialists delivering structured marketing sites, CMS systems, and fast editorial layouts built in Figma and code.',
    roles: ['Web Designer', 'Webflow / WordPress Lead', 'Design Engineer'],
    typicalScope: 'Marketing websites, design-to-build systems, performance',
  },
  {
    id: 'visual-design',
    index: '04',
    title: 'Visual Design',
    summary:
      'Brand and visual practitioners shaping typography, art direction, identity guidelines, and high-contrast product storytelling.',
    roles: ['Visual Designer', 'Brand Designer', 'Creative Lead'],
    typicalScope: 'Brand systems, typography, launch campaigns',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    index: '01',
    title: 'Role Brief & Calibration',
    description:
      'We align directly with your product and design leaders on craft level, domain context, working style, and decision ownership.',
    deliverable: 'Structured hiring scorecard',
  },
  {
    index: '02',
    title: 'Portfolio-First Review',
    description:
      'Every candidate is evaluated on real shipped work, process depth, visual polish, and measurable product decisions—never keyword resumes.',
    deliverable: 'Annotated case-study notes',
  },
  {
    index: '03',
    title: 'Curated Shortlist & Hiring',
    description:
      'You receive a focused shortlist of aligned designers, with scheduling, expectations, and offer coordination handled cleanly.',
    deliverable: 'Interview-ready introductions',
  },
];

export const SAMPLE_OPPORTUNITIES: SampleOpportunity[] = [
  {
    id: 'op-1',
    title: 'Senior Product Designer',
    companyType: 'Series B Payments Platform',
    category: 'product-design',
    location: 'Bengaluru · Hybrid',
    engagement: 'Full-Time',
    compensationRange: 'Sample range shared on intro',
  },
  {
    id: 'op-2',
    title: 'UI/UX Designer',
    companyType: 'Consumer Mobile Product',
    category: 'ui-ux-design',
    location: 'Mumbai · Remote',
    engagement: 'Full-Time',
    compensationRange: 'Sample range shared on intro',
  },
  {
    id: 'op-3',
    title: 'Lead Web Designer',
    companyType: 'Global Developer Tooling',
    category: 'web-design',
    location: 'Remote',
    engagement: 'Full-Time',
    compensationRange: 'Sample range shared on intro',
  },
  {
    id: 'op-4',
    title: 'Visual & Brand Designer',
    companyType: 'Seed-Stage SaaS Studio',
    category: 'visual-design',
    location: 'Hyderabad · Remote',
    engagement: 'Contract-to-Hire',
    compensationRange: 'Sample range shared on intro',
  },
];
