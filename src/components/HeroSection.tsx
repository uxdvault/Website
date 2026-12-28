import { useEffect, useRef, useState } from 'react';
import { ArrowRight, CheckCircle2, Layers, Zap } from 'lucide-react';
import { HERO_CANDIDATES } from '../data/siteData';
import { CandidateCard } from './CandidateCard';
import { DynamicHeadline } from './DynamicHeadline';

interface HeroSectionProps {
  onOpenHire: () => void;
  onOpenExplore: (initialTab?: 'talent' | 'opportunities' | 'submit') => void;
}

export function HeroSection({
  onOpenHire,
  onOpenExplore,
}: HeroSectionProps) {
  const carouselRef = useRef<HTMLDivElement | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const isPausedRef = useRef(false);
  const resumeTimerRef = useRef<number | null>(null);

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
    const target = el.children[index] as HTMLElement;
    el.scrollTo({
      left: Math.max(0, target.offsetLeft - 20),
      behavior: 'smooth',
    });
    setActiveSlide(index);
  };

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) return;

    const id = window.setInterval(() => {
      if (isPausedRef.current) return;
      const el = carouselRef.current;
      // Only auto-advance when mobile carousel is visible
      if (!el || el.offsetParent === null) return;

      setActiveSlide((prev) => {
        const next = (prev + 1) % HERO_CANDIDATES.length;
        const target = el.children[next] as HTMLElement | undefined;
        if (target) {
          el.scrollTo({
            left: Math.max(0, target.offsetLeft - 20),
            behavior: 'smooth',
          });
        }
        return next;
      });
    }, 3200);

    return () => {
      window.clearInterval(id);
      if (resumeTimerRef.current !== null) {
        window.clearTimeout(resumeTimerRef.current);
      }
    };
  }, []);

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

      {/* Subtle Monochrome Depth Behind Pastel Gradient Candidate Columns */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[10%] top-[20%] z-0 hidden h-[260px] w-[280px] rounded-full bg-white/[0.06] blur-[110px] lg:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[14%] right-[18%] z-0 hidden h-[280px] w-[320px] rounded-full bg-white/[0.05] blur-[115px] lg:block"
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
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-10 xl:gap-12">
          {/* Left Section — 50% Width */}
          <div className="flex flex-col items-start">
            {/* A. Eyebrow Label Pill */}
            <div className="inline-flex max-w-full items-center rounded-full border border-[#303030] bg-[#101010]/80 px-3 py-1.5 backdrop-blur-sm sm:px-4">
              <span className="whitespace-nowrap text-[9.5px] font-normal uppercase tracking-[0.08em] text-white sm:text-[12.5px] sm:tracking-[0.14em]">
                Designer-Focused Recruitment Agency
              </span>
            </div>

            {/* B. Dynamic Rotating Headline (Poppins Medium + Instrument Serif Italic) */}
            <DynamicHeadline />

            {/* C. Supporting Description */}
            <p className="mt-6 max-w-[520px] text-[16px] font-normal leading-[1.6] text-[#B8B8B8] sm:text-[17px] lg:text-[16.5px] xl:text-[17.5px]">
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
            <ul className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-[14px] font-normal text-[#B8B8B8] sm:text-[14.5px]">
              <li className="flex items-center gap-2 whitespace-nowrap">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-white" strokeWidth={1.6} />
                <span>6,000+ Design Candidates</span>
              </li>
              <li aria-hidden="true" className="hidden h-3.5 w-px bg-[#303030] sm:block" />
              <li className="flex items-center gap-2 whitespace-nowrap">
                <Layers className="h-4 w-4 shrink-0 text-white" strokeWidth={1.6} />
                <span>Portfolio-Based Review</span>
              </li>
              <li aria-hidden="true" className="hidden h-3.5 w-px bg-[#303030] sm:block" />
              <li className="flex items-center gap-2 whitespace-nowrap">
                <Zap className="h-4 w-4 shrink-0 text-white" strokeWidth={1.6} />
                <span>Faster Hiring</span>
              </li>
            </ul>
          </div>

          {/* Right Section — 50% Width 2-Column Candidate Showcase */}
          <div className="relative flex w-full flex-col">
            <div className="flex items-center gap-3">
              {/* Desktop & Tablet: 2-Column Infinite Up & Down Auto-Scroll inside 50% */}
              <div className="uxd-marquee-mask hidden h-[580px] min-w-0 flex-1 grid-cols-2 gap-3.5 overflow-hidden md:grid xl:h-[640px] xl:gap-4">
                {/* Column 1 — Auto-scrolls UP (Arjun + Priya) */}
                <div className="uxd-marquee-col h-full overflow-hidden">
                  <div className="uxd-scroll-col-up flex flex-col">
                    {[
                      HERO_CANDIDATES[0],
                      HERO_CANDIDATES[1],
                      HERO_CANDIDATES[0],
                      HERO_CANDIDATES[1],
                    ].map((candidate, idx) => (
                      <div key={`col-up-${candidate.id}-${idx}`} className="pb-3.5 xl:pb-4">
                        <CandidateCard
                          candidate={candidate}
                          density="regular"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Column 2 — Auto-scrolls DOWN (Sneha + Rohan) */}
                <div className="uxd-marquee-col h-full overflow-hidden">
                  <div className="uxd-scroll-col-down flex flex-col">
                    {[
                      HERO_CANDIDATES[3],
                      HERO_CANDIDATES[2],
                      HERO_CANDIDATES[3],
                      HERO_CANDIDATES[2],
                    ].map((candidate, idx) => (
                      <div key={`col-down-${candidate.id}-${idx}`} className="pb-3.5 xl:pb-4">
                        <CandidateCard
                          candidate={candidate}
                          density="regular"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Subtle Vertical Scroll Indicator removed */}
            </div>

            {/* Mobile: Auto-Scrolling & Horizontal Swipeable Carousel */}
            <div className="md:hidden">
              <div
                ref={carouselRef}
                onScroll={handleCarouselScroll}
                onTouchStart={() => {
                  isPausedRef.current = true;
                  if (resumeTimerRef.current !== null) {
                    window.clearTimeout(resumeTimerRef.current);
                    resumeTimerRef.current = null;
                  }
                }}
                onTouchEnd={() => {
                  if (resumeTimerRef.current !== null) {
                    window.clearTimeout(resumeTimerRef.current);
                  }
                  resumeTimerRef.current = window.setTimeout(() => {
                    isPausedRef.current = false;
                  }, 1800);
                }}
                onMouseEnter={() => {
                  isPausedRef.current = true;
                }}
                onMouseLeave={() => {
                  isPausedRef.current = false;
                }}
                className="uxd-carousel-scroll relative -mx-5 flex touch-pan-x snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain px-5 pb-3"
              >
                {HERO_CANDIDATES.map((candidate) => (
                  <div
                    key={candidate.id}
                    className="w-[82vw] max-w-[332px] shrink-0 snap-center sm:snap-start"
                  >
                    <CandidateCard candidate={candidate} />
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
            <p className="mt-3.5 text-left text-[11.5px] text-[#858585] md:text-right">
              Sample candidate profiles shown for visual concept.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
