import { useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  DESIGN_CATEGORIES,
  NAV_ITEMS,
  PROCESS_STEPS,
  type DesignCategoryId,
} from '../data/siteData';

interface PageSectionsProps {
  onOpenHire: (preselectedRole?: string) => void;
  onOpenExplore: (
    initialTab?: 'talent' | 'opportunities' | 'submit',
    category?: DesignCategoryId,
  ) => void;
}

export function PageSections({ onOpenHire, onOpenExplore }: PageSectionsProps) {
  const [selectedCategory, setSelectedCategory] = useState<DesignCategoryId>('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? DESIGN_CATEGORIES
      : DESIGN_CATEGORIES.filter((cat) => cat.id === selectedCategory);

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
              <button
                type="button"
                onClick={() => onOpenExplore('submit')}
                className="uxd-btn-secondary inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-full px-6 py-2.5 text-[13.5px] font-medium"
              >
                <span>Share Your Portfolio</span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} />
              </button>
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

      {/* Design Categories */}
      <section
        id="categories"
        aria-label="Design Categories"
        className="scroll-mt-24 border-t border-[#202020] py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1360px] px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-[11.5px] font-medium uppercase tracking-[0.16em] text-[#B8B8B8]">
                Design Categories
              </p>
              <h2 className="mt-3 text-balance text-[30px] font-medium leading-[1.12] tracking-[-0.028em] text-white sm:text-[40px]">
                Specialists across every stage of{' '}
                <span className="font-serif text-[1.1em] font-normal italic text-[#E5E5E5]">
                  design craft
                </span>
                .
              </h2>
            </div>

            {/* Interactive Monochrome Filter Tabs */}
            <div className="flex flex-wrap items-center gap-1 rounded-full border border-[#303030] bg-[#101010] p-1">
              {[
                { id: 'all' as const, label: 'All' },
                { id: 'product-design' as const, label: 'Product' },
                { id: 'ui-ux-design' as const, label: 'UI/UX' },
                { id: 'web-design' as const, label: 'Web' },
                { id: 'visual-design' as const, label: 'Visual' },
              ].map((tab) => {
                const active = selectedCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setSelectedCategory(tab.id)}
                    className={`cursor-pointer whitespace-nowrap rounded-full px-3.5 py-1.5 text-[12px] font-medium transition-colors ${
                      active
                        ? 'bg-white text-[#080808]'
                        : 'text-[#B8B8B8] hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
            {visibleCategories.map((category) => (
              <div
                key={category.id}
                className="flex flex-col justify-between rounded-[24px] border border-[#2A2A2A] bg-[#101010] p-7 transition-colors duration-200 hover:border-[#4A4A4A] sm:p-8"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-[12px] font-medium tabular-nums text-[#E5E5E5]">
                      {category.index}.
                    </span>
                    <span className="text-[12px] text-[#858585]">
                      {category.typicalScope}
                    </span>
                  </div>
                  <h3 className="mt-3 text-[22px] font-medium tracking-[-0.02em] text-white">
                    {category.title}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#B8B8B8]">
                    {category.summary}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#262626] pt-5">
                  <p className="text-[12.5px] text-[#858585]">
                    {category.roles.join(' · ')}
                  </p>
                  <button
                    type="button"
                    onClick={() => onOpenExplore('talent', category.id)}
                    className="inline-flex shrink-0 cursor-pointer items-center gap-1 whitespace-nowrap text-[12.5px] font-medium text-white transition-opacity hover:opacity-75"
                  >
                    <span>Browse</span>
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.7} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section
        id="how-it-works"
        aria-label="How It Works"
        className="scroll-mt-24 border-t border-[#202020] py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1360px] px-5 sm:px-6 lg:px-8">
          <div className="max-w-[600px]">
            <p className="text-[11.5px] font-medium uppercase tracking-[0.16em] text-[#B8B8B8]">
              How It Works
            </p>
            <h2 className="mt-3 text-balance text-[30px] font-medium leading-[1.12] tracking-[-0.028em] text-white sm:text-[40px]">
              A focused three-step{' '}
              <span className="font-serif text-[1.1em] font-normal italic text-[#E5E5E5]">
                portfolio-first
              </span>{' '}
              process.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.index}
                className="flex flex-col border-t border-[#303030] pt-6"
              >
                <span className="text-[12px] font-medium tabular-nums text-white">
                  {step.index}
                </span>
                <h3 className="mt-3 text-[19px] font-medium tracking-[-0.015em] text-white">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-[1.65] text-[#B8B8B8]">
                  {step.description}
                </p>
                <p className="mt-4 text-[12.5px] text-[#858585]">
                  Output: {step.deliverable}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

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
                  Direct inquiry · hello@uxdvault.com
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Footer */}
      <footer className="border-t border-[#202020] py-10">
        <div className="mx-auto flex max-w-[1360px] flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-6 lg:px-8">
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

          <p className="text-[12px] text-[#858585]">
            © {new Date().getFullYear()} UXD Vault
          </p>
        </div>
      </footer>
    </div>
  );
}
