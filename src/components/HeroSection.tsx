import { useRef, useState } from 'react';
import { ArrowRight, CheckCircle2, Layers, Zap } from 'lucide-react';
import { HERO_CANDIDATES, type HeroCandidate } from '../data/siteData';
import { CandidateCard } from './CandidateCard';

interface HeroSectionProps {
  onOpenHire: () => void;
  onOpenExplore: (initialTab?: 'talent' | 'opportunities' | 'submit') => void;
  onSelectCandidate: (candidate: HeroCandidate) => void;
}

export function HeroSection({
  onOpenHire,
  onOpenExplore,
  onSelectCandidate,
}: HeroSectionProps) {
  const carouselRef = useRef<HTMLDivElement | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const handleCarouselScroll = () => {
    const el = carouselRef.current;
    if (!el) return;
    const cardWidth = el.firstElementChild
      ? (el.firstElementChild as HTMLElement).offsetWidth + 16
      : 300;
    const nextIndex = Math.round(el.scrollLeft / cardWidth);
    setActiveSlide(Math.max(0, Math.min(HERO_CANDIDATES.length - 1, nextIndex)));
  };

  const scrollToSlide = (index: number) => {
    const el = carouselRef.current;
    if (!el || !el.children[index]) return;
    (el.children[index] as HTMLElement).scrollIntoView({
      behavior: 'smooth',
      inline: 'start',
      block: 'nearest',
    });
    setActiveSlide(index);
  };

  return (
    <section
      id="top"
      aria-label="UXD Vault Recruitment Hero"
      className="relative flex w-full items-center overflow-hidden bg-[#080808] pt-[84px] pb-14 sm:pt-[96px] sm:pb-16 lg:min-h-[min(100svh,840px)] lg:pt-[88px] lg:pb-12"
    >
      {/* Subtle Charcoal Tonal Gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            'radial-gradient(ellipse 70% 60% at 72% 48%, #161616 0%, #0C0C0C 48%, #080808 82%)',
        }}
      />

      {/* Very Faint 75px Grid Lines */}
      <div
        aria-hidden="true"
        className="uxd-grid-bg pointer-events-none absolute inset-0 z-0"
      />

      {/* Soft Monochromatic Light Planes Behind Glass Candidate Cards */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[12%] top-[16%] z-0 hidden h-[260px] w-[260px] rounded-full bg-white/[0.18] blur-[95px] lg:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[12%] right-[24%] z-0 hidden h-[300px] w-[340px] rounded-full bg-white/[0.13] blur-[110px] lg:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[4%] top-[44%] z-0 hidden h-[240px] w-[240px] rounded-full border border-white/[0.14] bg-white/[0.06] blur-[36px] lg:block"
      />

      {/* Crisp Subtle Geometric Ring Behind Grid for Visible Glass Refraction */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[8%] top-1/2 z-0 hidden h-[470px] w-[470px] -translate-y-1/2 rounded-full border border-white/[0.11] lg:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[18%] top-1/2 z-0 hidden h-[290px] w-[290px] -translate-y-1/2 rounded-full bg-gradient-to-tr from-white/[0.14] via-white/[0.04] to-transparent lg:block"
      />

      {/* Thin Curved White/Grey Light Accents Near Bottom */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 240"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[150px] w-full sm:h-[190px]"
      >
        <path
          d="M-60 220 C 320 110, 740 86, 1500 185"
          stroke="rgba(255,255,255,0.09)"
          strokeWidth="1"
        />
        <path
          d="M-40 242 C 360 150, 820 120, 1520 228"
          stroke="rgba(255,255,255,0.05)"
          strokeWidth="1"
        />
      </svg>

      {/* Main Container */}
      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[40fr_60fr] lg:gap-10 xl:gap-12">
          {/* Left Section — 40% Width */}
          <div className="flex flex-col items-start">
            {/* A. Eyebrow Label Pill */}
            <div className="inline-flex items-center rounded-full border border-[#303030] bg-[#101010]/80 px-4 py-1.5 backdrop-blur-sm">
              <span className="text-[11.5px] font-normal uppercase tracking-[0.14em] text-white sm:text-[12.5px]">
                Designer-Focused Recruitment Agency
              </span>
            </div>

            {/* B. Main Headline (exact 3-line composition, ~64-68px desktop) */}
            <h1 className="mt-6 max-w-[560px] text-[40px] font-medium leading-[1.03] tracking-[-0.032em] text-white sm:text-[52px] lg:text-[52px] xl:text-[64px]">
              <span className="block">Hire Exceptional</span>
              <span className="block">Designers for</span>
              <span className="block">
                <span className="font-serif text-[1.12em] font-normal italic leading-[0.95] tracking-[-0.01em] text-[#E5E5E5]">
                  Your Team
                </span>
                .
              </span>
            </h1>

            {/* C. Supporting Description */}
            <p className="mt-6 max-w-[500px] text-[16px] font-normal leading-[1.6] text-[#B8B8B8] sm:text-[17px] lg:text-[16px] xl:text-[17.5px]">
              Discover skilled design talent, review their capabilities and connect with
              the right professionals for your product and business goals.
            </p>

            {/* D. CTA Buttons */}
            <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center sm:gap-3.5">
              <button
                type="button"
                onClick={onOpenHire}
                className="uxd-btn-primary group inline-flex h-[50px] shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full px-7 text-[14.5px] font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
              >
                <span>Hire a Designer</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                  strokeWidth={2}
                />
              </button>

              <button
                type="button"
                onClick={() => onOpenExplore('opportunities')}
                className="uxd-btn-secondary inline-flex h-[50px] shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-full px-7 text-[14.5px] font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
              >
                Explore Opportunities
              </button>
            </div>

            {/* E. Trust Indicators */}
            <ul className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2.5 text-[13.5px] font-normal text-[#B8B8B8] sm:text-[14px]">
              <li className="flex items-center gap-2 whitespace-nowrap">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-white" strokeWidth={1.6} />
                <span>Curated Talent</span>
              </li>
              <li aria-hidden="true" className="hidden h-3.5 w-px bg-[#303030] sm:block" />
              <li className="flex items-center gap-2 whitespace-nowrap">
                <Layers className="h-4 w-4 shrink-0 text-white" strokeWidth={1.6} />
                <span>Portfolio-First Review</span>
              </li>
              <li aria-hidden="true" className="hidden h-3.5 w-px bg-[#303030] sm:block" />
              <li className="flex items-center gap-2 whitespace-nowrap">
                <Zap className="h-4 w-4 shrink-0 text-white" strokeWidth={1.6} />
                <span>Faster Hiring</span>
              </li>
            </ul>
          </div>

          {/* Right Section — 60% Width Candidate Showcase */}
          <div className="relative flex w-full flex-col">
            <div className="flex items-center gap-3.5">
              {/* Desktop & Tablet: Dual-Column Infinite Up & Down Auto-Scroll */}
              <div className="uxd-marquee-mask hidden h-[580px] min-w-0 flex-1 grid-cols-2 gap-4 overflow-hidden md:grid xl:h-[640px] xl:gap-5">
                {/* Column 1 — Auto-scrolls UP */}
                <div className="uxd-marquee-col h-full overflow-hidden">
                  <div className="uxd-scroll-col-up flex flex-col">
                    {[
                      HERO_CANDIDATES[0],
                      HERO_CANDIDATES[2],
                      HERO_CANDIDATES[0],
                      HERO_CANDIDATES[2],
                    ].map((candidate, idx) => (
                      <div key={`col-up-${candidate.id}-${idx}`} className="pb-4 xl:pb-5">
                        <CandidateCard
                          candidate={candidate}
                          onSelect={onSelectCandidate}
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Column 2 — Auto-scrolls DOWN */}
                <div className="uxd-marquee-col h-full overflow-hidden">
                  <div className="uxd-scroll-col-down flex flex-col">
                    {[
                      HERO_CANDIDATES[1],
                      HERO_CANDIDATES[3],
                      HERO_CANDIDATES[1],
                      HERO_CANDIDATES[3],
                    ].map((candidate, idx) => (
                      <div key={`col-down-${candidate.id}-${idx}`} className="pb-4 xl:pb-5">
                        <CandidateCard
                          candidate={candidate}
                          onSelect={onSelectCandidate}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Subtle Vertical Scroll Indicator (far-right edge on desktop/tablet) */}
              <button
                type="button"
                onClick={() => onOpenExplore('talent')}
                aria-label="Browse more candidate profiles"
                title="Browse more candidate profiles"
                className="group hidden shrink-0 cursor-pointer flex-col items-center justify-center gap-3 py-6 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/50 md:flex"
              >
                <div className="relative h-44 w-[3px] overflow-hidden rounded-full bg-[#242424]">
                  <div className="absolute inset-x-0 top-0 h-14 rounded-full bg-white/85 transition-transform duration-300 group-hover:translate-y-8" />
                </div>
                <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#858585] transition-colors group-hover:text-white [writing-mode:vertical-rl]">
                  More profiles
                </span>
              </button>
            </div>

            {/* Mobile: Horizontal Swipeable Carousel */}
            <div className="md:hidden">
              <div
                ref={carouselRef}
                onScroll={handleCarouselScroll}
                className="uxd-carousel-scroll -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-3"
              >
                {HERO_CANDIDATES.map((candidate) => (
                  <div
                    key={candidate.id}
                    className="w-[84vw] max-w-[340px] shrink-0 snap-start"
                  >
                    <CandidateCard
                      candidate={candidate}
                      onSelect={onSelectCandidate}
                    />
                  </div>
                ))}
              </div>

              {/* Monochrome Carousel Pagination */}
              <div className="mt-3 flex items-center justify-center gap-2">
                {HERO_CANDIDATES.map((candidate, idx) => (
                  <button
                    key={candidate.id}
                    type="button"
                    aria-label={`Show ${candidate.name}`}
                    onClick={() => scrollToSlide(idx)}
                    className={`h-1.5 cursor-pointer rounded-full transition-all duration-200 ${
                      activeSlide === idx
                        ? 'w-6 bg-white'
                        : 'w-1.5 bg-[#404040] hover:bg-[#858585]'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Subtle Sample Profiles Note */}
            <p className="mt-3.5 text-left text-[11.5px] text-[#858585] md:pr-8 md:text-right">
              Sample candidate profiles shown for visual concept. Click any card to preview.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
