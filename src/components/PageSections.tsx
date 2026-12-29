import { ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  NAV_ITEMS,
  RESUME_SUBMIT_URL,
  type DesignCategoryId,
  type HeroCandidate,
} from '../data/siteData';
import { CompanyNetworkSection } from './CompanyNetworkSection';
import { DesignCategoriesSection } from './DesignCategoriesSection';
import { FeaturedDesignersSection } from './FeaturedDesignersSection';
import { HowItWorksDashboard } from './HowItWorksDashboard';
import { WhyUxdVault } from './WhyUxdVault';

interface PageSectionsProps {
  onOpenHire: (preselectedRole?: string) => void;
  onOpenExplore: (
    initialTab?: 'talent' | 'opportunities' | 'submit',
    category?: DesignCategoryId,
  ) => void;
  onSelectDesigner: (candidate: HeroCandidate) => void;
  onNavigate?: (path: '/about' | '/contact' | '/terms' | '/privacy') => void;
}

export function PageSections({
  onOpenHire,
  onOpenExplore,
  onSelectDesigner,
  onNavigate,
}: PageSectionsProps) {
  return (
    <div className="relative bg-[#080808]">
      {/* Hairline Divider */}
      <div className="mx-auto max-w-[1360px] px-5 sm:px-6 lg:px-8">
        <div className="h-px w-full bg-[#242424]" />
      </div>

      {/* For Companies & For Designers */}
      <section
        aria-label="Who UXD Vault serves"
        className="mx-auto max-w-[1360px] px-5 py-20 sm:px-6 lg:px-8 lg:py-24"
      >
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
          <div
            id="for-companies"
            className="scroll-mt-24 rounded-[26px] border border-[#2A2A2A] bg-[#101010] p-8 transition-colors duration-200 hover:border-[#4A4A4A] sm:p-10"
          >
            <p className="text-[11.5px] font-medium uppercase tracking-[0.16em] text-[#B8B8B8]">
              For Companies
            </p>
            <h2 className="mt-4 text-balance text-[28px] font-medium leading-[1.15] tracking-[-0.025em] text-white sm:text-[34px]">
              Shortlists built on shipped work, not{' '}
              <span className="font-serif text-[1.12em] font-normal italic text-[#E5E5E5]">
                resumes
              </span>
              .
            </h2>
            <p className="mt-4 max-w-[46ch] text-[15px] leading-[1.65] text-[#B8B8B8]">
              Partner with recruiters who evaluate visual hierarchy, systems thinking, and
              product judgment before a single portfolio reaches your team.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => onOpenHire()}
                className="uxd-btn-primary group inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-full px-6 py-2.5 text-[13.5px] font-semibold"
              >
                <span>Start a Search</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                  strokeWidth={2}
                />
              </button>
              <button
                type="button"
                onClick={() => onOpenExplore('talent')}
                className="cursor-pointer whitespace-nowrap text-[13.5px] font-medium text-[#E5E5E5] underline decoration-[#525252] underline-offset-4 transition-colors hover:text-white hover:decoration-white"
              >
                Browse sample talent
              </button>
            </div>
          </div>

          <div
            id="for-designers"
            className="scroll-mt-24 rounded-[26px] border border-[#2A2A2A] bg-[#101010] p-8 transition-colors duration-200 hover:border-[#4A4A4A] sm:p-10"
          >
            <p className="text-[11.5px] font-medium uppercase tracking-[0.16em] text-[#B8B8B8]">
              For Designers
            </p>
            <h2 className="mt-4 text-balance text-[28px] font-medium leading-[1.15] tracking-[-0.025em] text-white sm:text-[34px]">
              Roles where design has real{' '}
              <span className="font-serif text-[1.12em] font-normal italic text-[#E5E5E5]">
                ownership
              </span>
              .
            </h2>
            <p className="mt-4 max-w-[46ch] text-[15px] leading-[1.65] text-[#B8B8B8]">
              Move beyond cold applications. We connect product, UI/UX, web, and visual
              designers with product teams that value clarity and execution.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <a
                href={RESUME_SUBMIT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="uxd-btn-secondary inline-flex items-center gap-2 whitespace-nowrap rounded-full px-6 py-2.5 text-[13.5px] font-medium"
              >
                <span>Submit Your Resume</span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} />
              </a>
              <button
                type="button"
                onClick={() => onOpenExplore('opportunities')}
                className="cursor-pointer whitespace-nowrap text-[13.5px] font-medium text-[#E5E5E5] underline decoration-[#525252] underline-offset-4 transition-colors hover:text-white hover:decoration-white"
              >
                Explore sample roles
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3rd Section: Company Network & Talent Reach */}
      <CompanyNetworkSection
        onOpenExplore={() => onOpenExplore('talent')}
        onOpenHire={() => onOpenHire()}
      />

      {/* Featured Designers – Expanding Editorial Story Showcase */}
      <FeaturedDesignersSection onSelectDesigner={onSelectDesigner} />

      {/* Design Talent Categories – Two-Row Scrolling Showcase */}
      <DesignCategoriesSection />

      {/* How It Works – Animated Candidate Dashboard */}
      <HowItWorksDashboard />

      {/* Why UXD Vault – Comparison Section */}
      <WhyUxdVault onOpenHire={() => onOpenHire()} />

      {/* About & Conversion Band */}
      <section
        id="about"
        aria-label="About UXD Vault"
        className="scroll-mt-24 border-t border-[#202020] py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1360px] px-5 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-[28px] border border-[#303030] bg-[#101010] px-7 py-12 sm:px-12 sm:py-16">
            <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.25fr_0.75fr]">
              <div>
                <p className="text-[11.5px] font-medium uppercase tracking-[0.16em] text-[#B8B8B8]">
                  About UXD Vault
                </p>
                <h2 className="mt-4 max-w-[580px] text-balance text-[28px] font-medium leading-[1.15] tracking-[-0.025em] text-white sm:text-[38px]">
                  Built exclusively for design hiring—where craft meets{' '}
                  <span className="font-serif text-[1.12em] font-normal italic text-[#E5E5E5]">
                    clarity
                  </span>
                  .
                </h2>
                <p className="mt-4 max-w-[540px] text-[15px] leading-[1.65] text-[#B8B8B8]">
                  Generalist staffing rarely distinguishes strong surface polish from
                  sound product design. UXD Vault focuses strictly on design disciplines
                  so teams meet stronger matches sooner.
                </p>
              </div>

              <div className="flex flex-col items-start gap-3 lg:items-end">
                <button
                  type="button"
                  onClick={() => onOpenHire()}
                  className="uxd-btn-primary group inline-flex h-[50px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-full px-7 text-[14.5px] font-semibold"
                >
                  <span>Hire a Designer</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                    strokeWidth={2}
                  />
                </button>
                <span className="text-[12.5px] text-[#858585]">
                  Direct inquiry ·{' '}
                  <a
                    href="mailto:hello@uxdvault.com"
                    className="text-[#C8C8C8] underline decoration-white/30 underline-offset-4 transition-colors hover:text-white hover:decoration-white"
                  >
                    hello@uxdvault.com
                  </a>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Footer */}
      <footer className="border-t border-[#202020] py-10">
        <div className="mx-auto flex max-w-[1360px] flex-col gap-6 px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div className="flex flex-col gap-1">
              <a
                href="#top"
                className="text-[14px] font-semibold tracking-[0.16em] text-white"
              >
                UXD VAULT
              </a>
              <p className="text-[12px] text-[#858585]">
                Designer-focused recruitment agency
              </p>
            </div>

            <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-6 gap-y-2">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-[12.5px] text-[#B8B8B8] transition-colors hover:text-white"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <a
              href="mailto:hello@uxdvault.com"
              className="text-[12.5px] text-[#B8B8B8] transition-colors hover:text-white"
            >
              hello@uxdvault.com
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.06] pt-5 text-[12px] text-[#858585]">
            <nav aria-label="Legal and company links" className="flex flex-wrap items-center gap-x-5 gap-y-2">
              {([
                { label: 'About', href: '/about' },
                { label: 'Contact', href: '/contact' },
                { label: 'Terms of Service', href: '/terms' },
                { label: 'Privacy Policy', href: '/privacy' },
              ] as const).map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    if (onNavigate) {
                      e.preventDefault();
                      onNavigate(link.href);
                    }
                  }}
                  className="transition-colors hover:text-white"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <p>© {new Date().getFullYear()} UXD Vault</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
