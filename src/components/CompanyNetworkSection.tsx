import { useEffect, useRef, useState } from 'react';
import {
  Building2,
  Cloud,
  Code2,
  Compass,
  Cpu,
  CreditCard,
  Globe,
  Layers,
  LayoutGrid,
  Package,
  Rocket,
  Shield,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Zap,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface NetworkTile {
  id: string;
  label: string;
  icon: LucideIcon;
  widthClass: string;
  markStyle?: 'bold' | 'regular' | 'tracked';
}

interface CompanyNetworkSectionProps {
  onOpenExplore: () => void;
  onOpenHire: () => void;
}

// Sector placeholder tiles structured for drop-in replacement with approved partner logos.
// Avoids fabricating unverified client partnerships.
const ROW_1: NetworkTile[] = [
  { id: 'r1-1', label: 'SaaS Platforms', icon: Cloud, widthClass: 'w-[144px] sm:w-[178px]', markStyle: 'bold' },
  { id: 'r1-2', label: 'Fintech', icon: CreditCard, widthClass: 'w-[122px] sm:w-[146px]', markStyle: 'tracked' },
  { id: 'r1-3', label: 'E-Commerce', icon: ShoppingBag, widthClass: 'w-[138px] sm:w-[170px]', markStyle: 'regular' },
  { id: 'r1-4', label: 'IT Services', icon: Code2, widthClass: 'w-[130px] sm:w-[160px]', markStyle: 'bold' },
  { id: 'r1-5', label: 'Product Teams', icon: Layers, widthClass: 'w-[142px] sm:w-[174px]', markStyle: 'regular' },
  { id: 'r1-6', label: 'Startups', icon: Rocket, widthClass: 'w-[124px] sm:w-[148px]', markStyle: 'bold' },
];

const ROW_2: NetworkTile[] = [
  { id: 'r2-1', label: 'Enterprise', icon: Building2, widthClass: 'w-[132px] sm:w-[162px]', markStyle: 'tracked' },
  { id: 'r2-2', label: 'Digital Agencies', icon: Compass, widthClass: 'w-[148px] sm:w-[184px]', markStyle: 'regular' },
  { id: 'r2-3', label: 'Mobile Apps', icon: Smartphone, widthClass: 'w-[130px] sm:w-[158px]', markStyle: 'bold' },
  { id: 'r2-4', label: 'Tech Systems', icon: Cpu, widthClass: 'w-[134px] sm:w-[164px]', markStyle: 'regular' },
  { id: 'r2-5', label: 'Design Studios', icon: LayoutGrid, widthClass: 'w-[142px] sm:w-[172px]', markStyle: 'bold' },
  { id: 'r2-6', label: 'Cloud Tools', icon: Zap, widthClass: 'w-[126px] sm:w-[154px]', markStyle: 'tracked' },
];

const ROW_3: NetworkTile[] = [
  { id: 'r3-1', label: 'Retail Tech', icon: Package, widthClass: 'w-[128px] sm:w-[158px]', markStyle: 'bold' },
  { id: 'r3-2', label: 'Global Teams', icon: Globe, widthClass: 'w-[136px] sm:w-[168px]', markStyle: 'regular' },
  { id: 'r3-3', label: 'Security SaaS', icon: Shield, widthClass: 'w-[138px] sm:w-[172px]', markStyle: 'tracked' },
  { id: 'r3-4', label: 'Creative Labs', icon: Sparkles, widthClass: 'w-[136px] sm:w-[166px]', markStyle: 'bold' },
  { id: 'r3-5', label: 'B2B Products', icon: Layers, widthClass: 'w-[134px] sm:w-[164px]', markStyle: 'regular' },
  { id: 'r3-6', label: 'Payments', icon: CreditCard, widthClass: 'w-[126px] sm:w-[150px]', markStyle: 'bold' },
];

const ROW_4: NetworkTile[] = [
  { id: 'r4-1', label: 'Digital Commerce', icon: ShoppingBag, widthClass: 'w-[146px] sm:w-[182px]', markStyle: 'regular' },
  { id: 'r4-2', label: 'Engineering', icon: Code2, widthClass: 'w-[130px] sm:w-[160px]', markStyle: 'bold' },
  { id: 'r4-3', label: 'Venture Studios', icon: Rocket, widthClass: 'w-[142px] sm:w-[174px]', markStyle: 'tracked' },
  { id: 'r4-4', label: 'Gulf Hubs', icon: Globe, widthClass: 'w-[126px] sm:w-[152px]', markStyle: 'bold' },
  { id: 'r4-5', label: 'India Hubs', icon: Building2, widthClass: 'w-[128px] sm:w-[154px]', markStyle: 'regular' },
  { id: 'r4-6', label: 'Consumer Apps', icon: Smartphone, widthClass: 'w-[140px] sm:w-[172px]', markStyle: 'bold' },
];

const ROW_5: NetworkTile[] = [
  { id: 'r5-1', label: 'Design Ops', icon: LayoutGrid, widthClass: 'w-[128px] sm:w-[156px]', markStyle: 'bold' },
  { id: 'r5-2', label: 'Enterprise SaaS', icon: Cloud, widthClass: 'w-[144px] sm:w-[178px]', markStyle: 'regular' },
  { id: 'r5-3', label: 'AI Products', icon: Cpu, widthClass: 'w-[130px] sm:w-[158px]', markStyle: 'tracked' },
  { id: 'r5-4', label: 'Brand Studios', icon: Sparkles, widthClass: 'w-[136px] sm:w-[168px]', markStyle: 'bold' },
  { id: 'r5-5', label: 'Marketplaces', icon: Package, widthClass: 'w-[134px] sm:w-[164px]', markStyle: 'regular' },
  { id: 'r5-6', label: 'Product Labs', icon: Compass, widthClass: 'w-[132px] sm:w-[162px]', markStyle: 'bold' },
];

function LogoTile({ tile }: { tile: NetworkTile }) {
  const Icon = tile.icon;
  const textClass =
    tile.markStyle === 'bold'
      ? 'font-semibold tracking-[-0.02em]'
      : tile.markStyle === 'tracked'
        ? 'font-medium uppercase tracking-[0.07em] text-[9.5px] sm:text-[10.5px]'
        : 'font-medium tracking-[-0.01em]';

  return (
    <div
      className={`flex h-[68px] shrink-0 items-center justify-center gap-2 rounded-[14px] border border-[#E2E9D9] bg-white px-3.5 text-[#1B1E1C] shadow-[0_2px_10px_-4px_rgba(24,32,22,0.08)] sm:h-[88px] sm:gap-2.5 sm:rounded-[16px] sm:px-4 ${tile.widthClass}`}
    >
      <Icon className="h-4 w-4 shrink-0 text-[#262B27] sm:h-[18px] sm:w-[18px]" strokeWidth={1.7} />
      <span className={`truncate text-[11px] sm:text-[12.5px] ${textClass}`}>
        {tile.label}
      </span>
    </div>
  );
}

interface MarqueeRowProps {
  tiles: NetworkTile[];
  animationClass: string;
}

function MarqueeRow({ tiles, animationClass }: MarqueeRowProps) {
  const half = [...tiles, ...tiles];
  return (
    <div className="flex w-full overflow-hidden">
      <div className={`flex shrink-0 items-center gap-2.5 pr-2.5 sm:gap-3.5 sm:pr-3.5 ${animationClass}`}>
        {[...half, ...half].map((tile, idx) => (
          <LogoTile key={`${tile.id}-${idx}`} tile={tile} />
        ))}
      </div>
    </div>
  );
}

export function CompanyNetworkSection({
  onOpenExplore,
  onOpenHire,
}: CompanyNetworkSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [candidateCount, setCandidateCount] = useState(6000);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setIsVisible(true);
      setCandidateCount(6000);
      return;
    }

    let frameId = 0;
    let hasAnimated = false;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry?.isIntersecting || hasAnimated) return;
        hasAnimated = true;
        setIsVisible(true);

        const durationMs = 1350;
        const target = 6000;
        const startTime = performance.now();

        const step = (now: number) => {
          const progress = Math.min((now - startTime) / durationMs, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setCandidateCount(Math.round(eased * target));
          if (progress < 1) {
            frameId = requestAnimationFrame(step);
          }
        };

        setCandidateCount(0);
        frameId = requestAnimationFrame(step);
        observer.disconnect();
      },
      { threshold: 0.15 }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      if (frameId) cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="network"
      aria-label="Company Network and Talent Reach"
      className="relative overflow-hidden bg-[#EFF5E8] py-16 sm:py-24 lg:py-28"
    >
      {/* Full-Bleed 5-Row Animated White Tile Wall on Pastel Sage-Mint Canvas */}
      <div
        aria-hidden="true"
        className="uxd-logo-wall pointer-events-none absolute inset-0 flex flex-col justify-center gap-2.5 overflow-hidden sm:gap-3.5"
      >
        <MarqueeRow tiles={ROW_1} animationClass="uxd-logo-row-1" />
        <MarqueeRow tiles={ROW_2} animationClass="uxd-logo-row-2" />
        <MarqueeRow tiles={ROW_3} animationClass="uxd-logo-row-3" />
        <MarqueeRow tiles={ROW_4} animationClass="uxd-logo-row-4" />
        <MarqueeRow tiles={ROW_5} animationClass="uxd-logo-row-5" />
      </div>

      {/* Center Pale Sage-Mint Fade Scrim (Matches Shiprocket Reference) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          background:
            'linear-gradient(90deg, rgba(239, 245, 232, 0) 0%, rgba(239, 245, 232, 0.14) 16%, rgba(239, 245, 232, 0.94) 28%, rgba(239, 245, 232, 0.99) 50%, rgba(239, 245, 232, 0.94) 72%, rgba(239, 245, 232, 0.14) 84%, rgba(239, 245, 232, 0) 100%)',
        }}
      />

      {/* Extra Soft Center Vignette on Narrow Mobile Screens */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 sm:hidden"
        style={{
          background:
            'radial-gradient(ellipse 88% 76% at 50% 50%, rgba(239, 245, 232, 0.98) 0%, rgba(239, 245, 232, 0.9) 58%, rgba(239, 245, 232, 0.35) 100%)',
        }}
      />

      {/* Prominent Centered Content (In Normal Flow so Nothing Ever Clips) */}
      <div className="relative z-20 mx-auto flex min-h-[380px] max-w-[1360px] items-center justify-center px-6 py-8 sm:min-h-[440px] sm:px-10 sm:py-12">
        <div className="mx-auto max-w-[780px] text-center">
          <h2 className="text-[28px] font-medium leading-[1.1] tracking-[-0.03em] text-[#1A1D1B] sm:text-[42px] lg:text-[50px]">
            <span className="block">
              <span
                aria-label="6,000+ Design Candidates."
                className={`inline-block font-bold tracking-[-0.035em] text-[#111111] tabular-nums transition-all duration-700 ease-out lg:whitespace-nowrap ${
                  isVisible ? 'translate-y-0 opacity-100' : 'translate-y-2.5 opacity-0'
                }`}
              >
                <span aria-hidden="true">
                  {candidateCount.toLocaleString('en-US')}+ Design Candidates.
                </span>
              </span>
            </span>
            <span className="mt-1.5 block tabular-nums">100+ Companies.</span>
            <span className="mt-1.5 block font-serif text-[1.15em] font-normal italic leading-[0.98] tracking-[-0.01em] text-[#5B625D]">
              One Design Network.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-[490px] text-[14px] leading-[1.65] text-[#555C57] sm:mt-6 sm:text-[15.5px]">
            Connecting talented design professionals with hiring companies across India
            and the Gulf countries.
          </p>

          {/* Clean Hairline Outline Pill Buttons Matching Reference */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3 sm:mt-8">
            <button
              type="button"
              onClick={onOpenExplore}
              className="inline-flex h-[44px] cursor-pointer items-center justify-center whitespace-nowrap rounded-full border border-[#1A1D1B] bg-transparent px-6 text-[13.5px] font-medium text-[#1A1D1B] transition-colors duration-150 hover:bg-[#1A1D1B] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1D1B]"
            >
              Explore Talent
            </button>
            <button
              type="button"
              onClick={onOpenHire}
              className="inline-flex h-[44px] cursor-pointer items-center justify-center whitespace-nowrap rounded-full border border-[#1A1D1B] bg-transparent px-6 text-[13.5px] font-medium text-[#1A1D1B] transition-colors duration-150 hover:bg-[#1A1D1B] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1D1B]"
            >
              Hire a Designer
            </button>
          </div>

          <p className="mt-5 text-[11.5px] text-[#6B726D]">
            Industry sectors represented · Replace tiles with approved partner logos
          </p>
        </div>
      </div>
    </section>
  );
}
