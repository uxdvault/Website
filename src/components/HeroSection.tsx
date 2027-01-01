import { ArrowRight, CheckCircle2, Layers, Zap } from 'lucide-react';
import { HERO_CANDIDATES, WHATSAPP_CHANNEL_URL } from '../data/siteData';
import { CandidateCard } from './CandidateCard';
import { DynamicHeadline } from './DynamicHeadline';

interface HeroSectionProps {
  onOpenHire: () => void;
  onOpenExplore?: (initialTab?: 'talent' | 'opportunities' | 'submit') => void;
}

function WhatsAppIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.87 9.87 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm5.82 14.01c-.24.68-1.42 1.3-1.95 1.38-.5.07-1.13.11-1.83-.11-.42-.13-.96-.31-1.66-.61-2.92-1.26-4.82-4.2-4.96-4.39-.14-.2-1.18-1.57-1.18-3 0-1.43.75-2.13 1.01-2.42.26-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2 .89 2.14.07.15.12.31.02.5-.1.2-.15.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.3-.13.6.17.29.75 1.24 1.62 2.01 1.11.99 2.05 1.3 2.34 1.44.29.15.46.12.63-.07.17-.2.73-.85.92-1.14.19-.29.39-.24.65-.15.27.1 1.69.8 1.98.94.29.15.49.22.56.34.07.12.07.7-.17 1.38Z" />
    </svg>
  );
}

export function HeroSection({
  onOpenHire,
}: HeroSectionProps) {

  return (
    <section
      id="showcase"
      aria-label="UXD Vault Talent Showcase"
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

              <a
                href={WHATSAPP_CHANNEL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="uxd-btn-secondary inline-flex h-[50px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full px-7 text-[14.5px] font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
              >
                <WhatsAppIcon className="h-[18px] w-[18px] shrink-0 text-[#25D366]" />
                <span>Explore Opportunities</span>
              </a>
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

            {/* Mobile: Smooth Infinite Horizontal Marquee (Matches Desktop Flow) */}
            <div className="uxd-mobile-marquee-mask -mx-5 overflow-hidden pb-2 md:hidden">
              <div className="uxd-mobile-marquee-track flex w-max">
                {[...HERO_CANDIDATES, ...HERO_CANDIDATES].map((candidate, idx) => (
                  <div
                    key={`mobile-marquee-${candidate.id}-${idx}`}
                    className="w-[78vw] max-w-[300px] shrink-0 pr-4"
                  >
                    <CandidateCard candidate={candidate} />
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
