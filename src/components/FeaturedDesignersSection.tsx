import { useRef, useState } from 'react';
import {
  ArrowRight,
  Building2,
  ChevronLeft,
  ChevronRight,
  Cloud,
  Compass,
  Layers,
  Plus,
  Sparkles,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { HeroCandidate } from '../data/siteData';

export interface FeaturedDesigner {
  id: string;
  number: string;
  name: string;
  designation: string;
  expertiseLabel: string;
  shortCategory: string;
  portraitHeadline: string;
  summary: string;
  experienceStat: string;
  experienceLabel: string;
  companyName: string;
  companyIcon: LucideIcon;
  photoUrl: string;
  gradientFrom: string;
  gradientTo: string;
  portfolioUrl?: string;
  /** Mapped record used when previewing sample profile details in-app */
  sampleProfile: HeroCandidate;
}

const FEATURED_DESIGNERS: FeaturedDesigner[] = [
  {
    id: 'arjun-mehta',
    number: '01',
    name: 'Arjun Mehta',
    designation: 'Product Designer · UI/UX',
    expertiseLabel: 'PRODUCT DESIGN & UX',
    shortCategory: 'Product Design',
    portraitHeadline: 'Designing meaningful digital experiences.',
    summary:
      'Product designer focused on creating intuitive B2B SaaS experiences and solving complex multi-role workflow problems with calm clarity.',
    experienceStat: '4+ Years',
    experienceLabel: 'Design Experience',
    companyName: 'SaaS Product Team',
    companyIcon: Cloud,
    photoUrl: '/src/assets/images/candidate_arjun_mehta_1798463335217.jpg',
    gradientFrom: '#B9CCF5',
    gradientTo: '#DCE5F7',
    sampleProfile: {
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
      location: 'Bengaluru · Remote / Hybrid',
      availability: 'Sample profile · Replace with verified data',
      bio: 'Product designer focused on B2B SaaS workflows, multi-role dashboards, and scalable component libraries built closely with frontend engineering.',
      selectedWork: [
        'Self-serve billing & analytics console redesign',
        'Cross-product Figma token and component library',
        'Onboarding research study across 38 active teams',
      ],
    },
  },
  {
    id: 'priya-sharma',
    number: '02',
    name: 'Priya Sharma',
    designation: 'UI/UX Designer · Mobile',
    expertiseLabel: 'UI/UX DESIGN',
    shortCategory: 'UI/UX Design',
    portraitHeadline: 'Turning complex flows into effortless journeys.',
    summary:
      'UI/UX designer crafting mobile-first consumer interfaces, structured user journeys, and rapid interactive prototypes tested with real customers.',
    experienceStat: '3+ Years',
    experienceLabel: 'Design Experience',
    companyName: 'Digital Product Studio',
    companyIcon: Compass,
    photoUrl: '/src/assets/images/candidate_priya_sharma_1798463334190.jpg',
    gradientFrom: '#E9C5D6',
    gradientTo: '#F4DCE7',
    sampleProfile: {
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
      availability: 'Sample profile · Replace with verified data',
      bio: 'UI/UX designer specializing in mobile-first consumer products, structured user journeys, and rapid interactive prototyping validated with real users.',
      selectedWork: [
        'iOS and Android checkout simplification flow',
        'Interactive design prototype system for early product teams',
        'Usability testing framework and annotated case-study notes',
      ],
    },
  },
  {
    id: 'rohan-kapoor',
    number: '03',
    name: 'Rohan Kapoor',
    designation: 'Web Designer · Front-End Craft',
    expertiseLabel: 'WEB DESIGN',
    shortCategory: 'Web Design',
    portraitHeadline: 'Building sharp, high-converting web platforms.',
    summary:
      'Web designer combining clean editorial typography, responsive layouts, and motion polish for modern product marketing sites.',
    experienceStat: '5+ Years',
    experienceLabel: 'Design Experience',
    companyName: 'Tech Growth Team',
    companyIcon: Layers,
    photoUrl: '/src/assets/images/candidate_rohan_kapoor_1798463336882.jpg',
    gradientFrom: '#BDE46C',
    gradientTo: '#D9EDA4',
    sampleProfile: {
      id: 'rohan-kapoor',
      number: '03',
      name: 'Rohan Kapoor',
      role: 'Web Designer',
      categoryLabel: 'Web Design',
      experience: '5+ Years Experience',
      category: 'web-design',
      categoryIcon: 'code',
      description: 'Builds modern, responsive and high-converting websites.',
      skills: ['Responsive Design', 'Webflow', 'Landing Pages'],
      photoUrl: '/src/assets/images/candidate_rohan_kapoor_1798463336882.jpg',
      previewType: 'web-layout',
      gradientFrom: '#BDE46C',
      gradientTo: '#D9EDA4',
      location: 'Delhi NCR · Remote',
      availability: 'Sample profile · Replace with verified data',
      bio: 'Web designer bridging crisp marketing aesthetics with responsive execution, modular landing systems, and conversion-focused storytelling.',
      selectedWork: [
        'Enterprise marketing site system across 14 product pages',
        'Webflow component architecture for rapid campaign launches',
        'Responsive conversion redesign for SaaS demo funnel',
      ],
    },
  },
  {
    id: 'sneha-rao',
    number: '04',
    name: 'Sneha Rao',
    designation: 'Visual Designer · Brand Systems',
    expertiseLabel: 'BRAND & VISUAL DESIGN',
    shortCategory: 'Visual Design',
    portraitHeadline: 'Shaping distinctive identities that stand out.',
    summary:
      'Visual designer focused on editorial brand systems, expressive typography, and cohesive campaign art direction across digital touchpoints.',
    experienceStat: '4+ Years',
    experienceLabel: 'Design Experience',
    companyName: 'Creative Brand Agency',
    companyIcon: Sparkles,
    photoUrl: '/src/assets/images/candidate_sneha_rao_1798463335424.jpg',
    gradientFrom: '#F5C5A7',
    gradientTo: '#F9DFCB',
    sampleProfile: {
      id: 'sneha-rao',
      number: '04',
      name: 'Sneha Rao',
      role: 'Visual Designer',
      categoryLabel: 'Visual Design',
      experience: '4+ Years Experience',
      category: 'visual-design',
      categoryIcon: 'image',
      description: 'Crafts distinctive visual identities and creative systems.',
      skills: ['Branding', 'Visual Design', 'Creative Direction'],
      photoUrl: '/src/assets/images/candidate_sneha_rao_1798463335424.jpg',
      previewType: 'brand-type',
      gradientFrom: '#F5C5A7',
      gradientTo: '#F9DFCB',
      location: 'Hyderabad · Remote / Hybrid',
      availability: 'Sample profile · Replace with verified data',
      bio: 'Visual designer focused on cohesive brand worlds, typographic direction, and campaign assets across digital and editorial channels.',
      selectedWork: [
        'Comprehensive identity and art-direction guidelines',
        'Launch campaign visual system across web and social',
        'Editorial type pairing and packaging direction',
      ],
    },
  },
  {
    id: 'alex-morgan',
    number: '05',
    name: 'Alex Morgan',
    designation: 'Senior Product Designer · Systems',
    expertiseLabel: 'DESIGN SYSTEMS & UX',
    shortCategory: 'Design Systems',
    portraitHeadline: 'Scaling consistency across enterprise products.',
    summary:
      'Product systems designer aligning engineering and product teams through accessible multi-platform tokens and pragmatic component governance.',
    experienceStat: '3+ Years',
    experienceLabel: 'Design Experience',
    companyName: 'Enterprise Software',
    companyIcon: Building2,
    photoUrl: '/src/assets/images/alex_morgan_product_designer_1798465202447.jpg',
    gradientFrom: '#C6D6EE',
    gradientTo: '#E6EEF8',
    sampleProfile: {
      id: 'alex-morgan',
      number: '05',
      name: 'Alex Morgan',
      role: 'Product Designer',
      categoryLabel: 'Design Systems',
      experience: '3+ Years Experience',
      category: 'product-design',
      categoryIcon: 'layers',
      description: 'Scales component libraries and product clarity across teams.',
      skills: ['Design Systems', 'Accessibility', 'Figma Tokens'],
      photoUrl: '/src/assets/images/alex_morgan_product_designer_1798465202447.jpg',
      previewType: 'saas-dashboard',
      gradientFrom: '#C6D6EE',
      gradientTo: '#E6EEF8',
      location: 'New York · Remote / Hybrid',
      availability: 'Sample profile · Replace with verified data',
      bio: 'Product designer specializing in accessible design systems, tokenized Figma architecture, and crisp enterprise workflow patterns.',
      selectedWork: [
        'Multi-brand Figma token foundation and documentation',
        'WCAG AA component audit across 40+ UI primitives',
        'Product navigation redesign for enterprise workspace',
      ],
    },
  },
];

interface FeaturedDesignersSectionProps {
  onSelectDesigner: (candidate: HeroCandidate) => void;
}

export function FeaturedDesignersSection({
  onSelectDesigner,
}: FeaturedDesignersSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const touchStartX = useRef<number | null>(null);

  const total = FEATURED_DESIGNERS.length;

  const goPrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % total);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = touchStartX.current - endX;
    if (Math.abs(delta) > 48) {
      if (delta > 0) goNext();
      else goPrev();
    }
    touchStartX.current = null;
  };

  const activeDesigner = FEATURED_DESIGNERS[activeIndex];
  const ActiveCompanyIcon = activeDesigner.companyIcon;

  return (
    <section
      id="featured-designers"
      aria-label="Featured Designers"
      className="relative scroll-mt-24 border-t border-[#202020] bg-[#080808] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-6 lg:px-8">
        {/* 1. Spacious Section Header + Circular Navigation Buttons */}
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-[660px]">
            <p className="text-[11.5px] font-medium uppercase tracking-[0.2em] text-[#B8B8B8]">
              Featured Designers
            </p>
            <h2 className="mt-3 text-balance text-[34px] font-medium leading-[1.08] tracking-[-0.03em] text-white sm:text-[46px] lg:text-[52px]">
              Meet{' '}
              <span className="font-serif text-[1.12em] font-normal italic leading-[0.95] text-[#E5E5E5]">
                Exceptional
              </span>{' '}
              Designers.
            </h2>
            <p className="mt-3.5 max-w-[560px] text-[15px] leading-[1.62] text-[#B8B8B8] sm:text-[16px]">
              Explore talented designers, discover their work and find the right creative
              professional for your team.
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2.5">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous featured designer"
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-transparent text-white transition-all duration-200 hover:border-white hover:bg-white hover:text-[#080808] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
            >
              <ChevronLeft className="h-5 w-5" strokeWidth={1.7} />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next featured designer"
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-transparent text-white transition-all duration-200 hover:border-white hover:bg-white hover:text-[#080808] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
            >
              <ChevronRight className="h-5 w-5" strokeWidth={1.7} />
            </button>
          </div>
        </div>

        {/* 2. Desktop & Tablet Expanding Story Showcase (1 Expanded + 4 Compact) */}
        <div
          tabIndex={0}
          onKeyDown={handleKeyDown}
          aria-label="Expanding featured designer cards. Use left and right arrow keys to navigate."
          className="mt-10 hidden h-[490px] gap-3.5 focus-visible:outline-none md:flex lg:mt-12 lg:h-[520px] lg:gap-4"
        >
          {FEATURED_DESIGNERS.map((designer, idx) => {
            const isActive = idx === activeIndex;
            const CompanyIcon = designer.companyIcon;
            const imgFailed = failedImages[designer.id];

            if (isActive) {
              return (
                <article
                  key={designer.id}
                  style={{
                    flex: '6.2 1 0%',
                  }}
                  className="group relative flex min-w-0 overflow-hidden rounded-[22px] border border-white/45 shadow-[0_26px_64px_-24px_rgba(0,0,0,0.92)] transition-[flex-grow,flex-basis] duration-[620ms] ease-[cubic-bezier(0.22,1,0.36,1)] lg:rounded-[24px]"
                >
                  {/* LEFT COLUMN (~36%): Full-Height Monochromatic Candidate Portrait */}
                  <div className="relative h-full w-[36%] shrink-0 overflow-hidden bg-[#181818]">
                    {!imgFailed ? (
                      <img
                        src={designer.photoUrl}
                        alt={`${designer.name} — ${designer.designation}`}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [designer.id]: true }))
                        }
                        className="h-full w-full object-cover object-[50%_18%] grayscale transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-[#1F1F1F] text-[28px] font-semibold text-white/70">
                        {designer.name
                          .split(' ')
                          .map((p) => p[0])
                          .join('')}
                      </div>
                    )}

                    {/* Subtle Dark Readability Overlay */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/82 via-black/22 to-transparent"
                    />

                    {/* Bottom-Left Candidate Headline */}
                    <p className="absolute inset-x-5 bottom-6 z-10 text-left text-[18px] font-semibold leading-[1.22] tracking-[-0.02em] text-white lg:inset-x-6 lg:bottom-7 lg:text-[22px]">
                      {designer.portraitHeadline}
                    </p>
                  </div>

                  {/* RIGHT COLUMN (~64%): Soft Pastel Gradient Info Panel */}
                  <div
                    style={{
                      background: `linear-gradient(145deg, ${designer.gradientFrom} 0%, ${designer.gradientTo} 100%)`,
                    }}
                    className="relative flex h-full w-[64%] flex-col justify-between overflow-hidden p-6 text-[#151817] lg:p-9"
                  >
                    {/* Subtle Frosted Highlight Reflection */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-12 -top-12 h-[220px] w-[220px] rounded-full bg-white/40 blur-[55px]"
                    />

                    {/* Top Group: AREA 06 (Expertise) + AREA 01 (Short Summary) */}
                    <div className="relative z-10">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#2F3532]/80">
                        {designer.expertiseLabel}
                      </p>

                      <p className="mt-4 max-w-[44ch] text-[19px] font-medium leading-[1.36] tracking-[-0.02em] text-[#141716] lg:mt-5 lg:text-[23px]">
                        “{designer.summary}”
                      </p>
                    </div>

                    {/* Lower Group: AREA 04/05 (Name + CTA) & AREA 02/03 (Experience + Company) */}
                    <div className="relative z-10">
                      {/* Name, Designation & Portfolio CTA */}
                      <div className="flex flex-wrap items-end justify-between gap-4 pb-6 lg:pb-7">
                        <div className="min-w-0">
                          <h3 className="text-[20px] font-semibold tracking-[-0.02em] text-[#111312] lg:text-[22px]">
                            {designer.name}
                          </h3>
                          <p className="mt-0.5 text-[13px] font-medium text-[#373D3A] lg:text-[13.5px]">
                            {designer.designation}
                          </p>
                        </div>

                        {designer.portfolioUrl ? (
                          <a
                            href={designer.portfolioUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group/cta inline-flex h-[42px] shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-white px-5 text-[13px] font-semibold text-[#141716] shadow-[0_8px_20px_-10px_rgba(0,0,0,0.22)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#141716] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141716]"
                          >
                            <span>View Portfolio</span>
                            <ArrowRight
                              className="h-3.5 w-3.5 transition-transform duration-150 group-hover/cta:translate-x-0.5"
                              strokeWidth={2.2}
                            />
                          </a>
                        ) : (
                          <button
                            type="button"
                            onClick={() => onSelectDesigner(designer.sampleProfile)}
                            className="group/cta inline-flex h-[42px] shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full bg-white px-5 text-[13px] font-semibold text-[#141716] shadow-[0_8px_20px_-10px_rgba(0,0,0,0.22)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#141716] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141716]"
                          >
                            <span>View Portfolio</span>
                            <ArrowRight
                              className="h-3.5 w-3.5 transition-transform duration-150 group-hover/cta:translate-x-0.5"
                              strokeWidth={2.2}
                            />
                          </button>
                        )}
                      </div>

                      {/* Bottom Information Strip: Experience Stat + Current Company */}
                      <div className="grid grid-cols-2 items-end gap-4 border-t border-black/[0.12] pt-5 lg:pt-6">
                        <div>
                          <p className="text-[30px] font-bold leading-none tracking-[-0.035em] text-[#111312] tabular-nums lg:text-[38px]">
                            {designer.experienceStat}
                          </p>
                          <p className="mt-1.5 text-[12px] font-medium text-[#3F4642]">
                            {designer.experienceLabel}
                          </p>
                        </div>

                        <div className="flex flex-col items-end text-right">
                          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#3F4642]">
                            Current Company
                          </p>
                          <div className="mt-2 inline-flex max-w-full items-center gap-2 rounded-[12px] border border-white/80 bg-white/75 px-3 py-2 text-[#161918] shadow-sm backdrop-blur-md">
                            <CompanyIcon className="h-4 w-4 shrink-0" strokeWidth={1.85} />
                            <span className="truncate text-[12px] font-semibold">
                              {designer.companyName}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            }

            // Compact Vertical Candidate Card (02–05 positions)
            return (
              <button
                key={designer.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Expand profile for ${designer.name}, ${designer.shortCategory}`}
                style={{
                  flex: '1 1 0%',
                  background: `linear-gradient(160deg, ${designer.gradientFrom} 0%, ${designer.gradientTo} 100%)`,
                }}
                className="group relative flex min-w-[76px] cursor-pointer flex-col items-center justify-between overflow-hidden rounded-[22px] border border-white/40 px-2.5 py-5 text-[#141716] shadow-[0_18px_40px_-24px_rgba(0,0,0,0.8)] transition-[flex-grow,flex-basis,border-color,transform] duration-[620ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-white/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white lg:min-w-[88px] lg:rounded-[24px] lg:py-6"
              >
                {/* Blended Subtle Portrait (15–30% visibility inside pastel gradient) */}
                {!imgFailed && (
                  <img
                    src={designer.photoUrl}
                    alt=""
                    aria-hidden="true"
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [designer.id]: true }))
                    }
                    className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover object-top mix-blend-multiply opacity-[0.22] grayscale transition-all duration-500 group-hover:scale-105 group-hover:opacity-[0.3]"
                  />
                )}

                {/* Top: Number + Short Category */}
                <div className="relative z-10 flex flex-col items-center gap-1.5">
                  <span className="text-[11px] font-semibold tabular-nums tracking-[0.06em] text-[#141716]/85">
                    {designer.number}
                  </span>
                  <span className="hidden text-center text-[9.5px] font-semibold uppercase tracking-[0.12em] text-[#2F3532]/75 lg:block">
                    {designer.shortCategory.split(' ')[0]}
                  </span>
                </div>

                {/* Middle: Vertical Headline */}
                <div className="relative z-10 flex flex-1 items-center justify-center overflow-hidden py-4">
                  <p className="max-h-[210px] truncate text-[12px] font-medium tracking-[0.01em] text-[#1D211F]/80 [writing-mode:vertical-rl] rotate-180 lg:text-[13px]">
                    {designer.portraitHeadline}
                  </p>
                </div>

                {/* Bottom: Vertical Name + Circular Plus Icon */}
                <div className="relative z-10 flex flex-col items-center gap-3">
                  <span className="max-w-[78px] truncate text-center text-[11px] font-semibold text-[#111312] lg:text-[11.5px]">
                    {designer.name.split(' ')[0]}
                  </span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-black/15 bg-white/75 text-[#141716] transition-transform duration-200 group-hover:rotate-90 group-hover:bg-[#141716] group-hover:text-white">
                    <Plus className="h-4 w-4" strokeWidth={2} />
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* 3. Mobile Swipeable Expanded Candidate Card */}
        <div
          className="mt-8 md:hidden"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <article className="overflow-hidden rounded-[22px] border border-white/45 shadow-[0_24px_56px_-22px_rgba(0,0,0,0.9)]">
            {/* Portrait Header */}
            <div className="relative h-[300px] w-full overflow-hidden bg-[#181818]">
              {!failedImages[activeDesigner.id] ? (
                <img
                  src={activeDesigner.photoUrl}
                  alt={`${activeDesigner.name} — ${activeDesigner.designation}`}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setFailedImages((prev) => ({
                      ...prev,
                      [activeDesigner.id]: true,
                    }))
                  }
                  className="h-full w-full object-cover object-[50%_18%] grayscale"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-[#1F1F1F] text-[24px] font-semibold text-white/70">
                  {activeDesigner.name
                    .split(' ')
                    .map((p) => p[0])
                    .join('')}
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/82 via-black/20 to-transparent"
              />
              <span className="absolute left-4 top-4 rounded-full bg-white/80 px-2.5 py-0.5 text-[11px] font-semibold tabular-nums text-[#141716] backdrop-blur-md">
                {activeDesigner.number} / 0{total}
              </span>
              <p className="absolute inset-x-5 bottom-5 text-[19px] font-semibold leading-[1.22] tracking-[-0.02em] text-white">
                {activeDesigner.portraitHeadline}
              </p>
            </div>

            {/* Pastel Gradient Information Panel */}
            <div
              style={{
                background: `linear-gradient(145deg, ${activeDesigner.gradientFrom} 0%, ${activeDesigner.gradientTo} 100%)`,
              }}
              className="p-5 text-[#141716]"
            >
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#2F3532]/80">
                {activeDesigner.expertiseLabel}
              </p>
              <p className="mt-3 text-[16.5px] font-medium leading-[1.42] text-[#141716]">
                “{activeDesigner.summary}”
              </p>

              <div className="mt-5 flex flex-wrap items-end justify-between gap-3">
                <div>
                  <h3 className="text-[19px] font-semibold text-[#111312]">
                    {activeDesigner.name}
                  </h3>
                  <p className="text-[12.5px] font-medium text-[#373D3A]">
                    {activeDesigner.designation}
                  </p>
                </div>

                {activeDesigner.portfolioUrl ? (
                  <a
                    href={activeDesigner.portfolioUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-[40px] items-center gap-2 whitespace-nowrap rounded-full bg-white px-4 text-[12.5px] font-semibold text-[#141716] shadow-sm"
                  >
                    <span>View Portfolio</span>
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.2} />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => onSelectDesigner(activeDesigner.sampleProfile)}
                    className="inline-flex h-[40px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-full bg-white px-4 text-[12.5px] font-semibold text-[#141716] shadow-sm"
                  >
                    <span>View Portfolio</span>
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.2} />
                  </button>
                )}
              </div>

              <div className="mt-5 flex items-end justify-between gap-3 border-t border-black/[0.12] pt-4">
                <div>
                  <p className="text-[26px] font-bold leading-none tracking-[-0.03em] text-[#111312] tabular-nums">
                    {activeDesigner.experienceStat}
                  </p>
                  <p className="mt-1 text-[11px] font-medium text-[#3F4642]">
                    {activeDesigner.experienceLabel}
                  </p>
                </div>

                <div className="text-right">
                  <p className="text-[9.5px] font-semibold uppercase tracking-[0.12em] text-[#3F4642]">
                    Current Company
                  </p>
                  <div className="mt-1.5 inline-flex items-center gap-1.5 rounded-[10px] border border-white/80 bg-white/75 px-2.5 py-1.5 text-[11px] font-semibold text-[#161918]">
                    <ActiveCompanyIcon className="h-3.5 w-3.5 shrink-0" strokeWidth={1.85} />
                    <span>{activeDesigner.companyName}</span>
                  </div>
                </div>
              </div>
            </div>
          </article>

          {/* Mobile Dots */}
          <div className="mt-4 flex items-center justify-center gap-2">
            {FEATURED_DESIGNERS.map((d, idx) => (
              <button
                key={d.id}
                type="button"
                aria-label={`Show ${d.name}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-1.5 cursor-pointer rounded-full transition-all duration-200 ${
                  idx === activeIndex
                    ? 'w-6 bg-white'
                    : 'w-1.5 bg-[#404040] hover:bg-[#858585]'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Subtle Honest Note */}
        <p className="mt-4 text-left text-[11.5px] text-[#858585] md:text-right">
          Sample candidate profiles shown · Replace with verified candidate bios, company logos, and portfolio URLs.
        </p>
      </div>
    </section>
  );
}
