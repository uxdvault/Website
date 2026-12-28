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

// Sector placeholder tiles structured for easy drop-in replacement with approved partner logos.
// Avoids fabricating unverified client partnerships.
const ROW_1: NetworkTile[] = [
  { id: 'r1-1', label: 'SaaS Platforms', icon: Cloud, widthClass: 'w-[148px] sm:w-[190px]', markStyle: 'bold' },
  { id: 'r1-2', label: 'Fintech', icon: CreditCard, widthClass: 'w-[128px] sm:w-[158px]', markStyle: 'tracked' },
  { id: 'r1-3', label: 'E-Commerce', icon: ShoppingBag, widthClass: 'w-[144px] sm:w-[184px]', markStyle: 'regular' },
  { id: 'r1-4', label: 'IT Services', icon: Code2, widthClass: 'w-[136px] sm:w-[172px]', markStyle: 'bold' },
  { id: 'r1-5', label: 'Product Teams', icon: Layers, widthClass: 'w-[148px] sm:w-[188px]', markStyle: 'regular' },
  { id: 'r1-6', label: 'Startups', icon: Rocket, widthClass: 'w-[130px] sm:w-[162px]', markStyle: 'bold' },
];

const ROW_2: NetworkTile[] = [
  { id: 'r2-1', label: 'Enterprise', icon: Building2, widthClass: 'w-[138px] sm:w-[176px]', markStyle: 'tracked' },
  { id: 'r2-2', label: 'Digital Agencies', icon: Compass, widthClass: 'w-[154px] sm:w-[198px]', markStyle: 'regular' },
  { id: 'r2-3', label: 'Mobile Apps', icon: Smartphone, widthClass: 'w-[136px] sm:w-[170px]', markStyle: 'bold' },
  { id: 'r2-4', label: 'Tech Systems', icon: Cpu, widthClass: 'w-[140px] sm:w-[178px]', markStyle: 'regular' },
  { id: 'r2-5', label: 'Design Studios', icon: LayoutGrid, widthClass: 'w-[148px] sm:w-[186px]', markStyle: 'bold' },
  { id: 'r2-6', label: 'Cloud Tools', icon: Zap, widthClass: 'w-[134px] sm:w-[168px]', markStyle: 'tracked' },
];

const ROW_3: NetworkTile[] = [
  { id: 'r3-1', label: 'Retail Tech', icon: Package, widthClass: 'w-[136px] sm:w-[172px]', markStyle: 'bold' },
  { id: 'r3-2', label: 'Global Teams', icon: Globe, widthClass: 'w-[142px] sm:w-[182px]', markStyle: 'regular' },
  { id: 'r3-3', label: 'Security SaaS', icon: Shield, widthClass: 'w-[144px] sm:w-[186px]', markStyle: 'tracked' },
  { id: 'r3-4', label: 'Creative Labs', icon: Sparkles, widthClass: 'w-[142px] sm:w-[180px]', markStyle: 'bold' },
  { id: 'r3-5', label: 'B2B Products', icon: Layers, widthClass: 'w-[140px] sm:w-[178px]', markStyle: 'regular' },
  { id: 'r3-6', label: 'Payments', icon: CreditCard, widthClass: 'w-[132px] sm:w-[164px]', markStyle: 'bold' },
];

const ROW_4: NetworkTile[] = [
  { id: 'r4-1', label: 'Digital Commerce', icon: ShoppingBag, widthClass: 'w-[152px] sm:w-[196px]', markStyle: 'regular' },
  { id: 'r4-2', label: 'Engineering', icon: Code2, widthClass: 'w-[136px] sm:w-[174px]', markStyle: 'bold' },
  { id: 'r4-3', label: 'Venture Studios', icon: Rocket, widthClass: 'w-[148px] sm:w-[188px]', markStyle: 'tracked' },
  { id: 'r4-4', label: 'Gulf Hubs', icon: Globe, widthClass: 'w-[132px] sm:w-[166px]', markStyle: 'bold' },
  { id: 'r4-5', label: 'India Hubs', icon: Building2, widthClass: 'w-[134px] sm:w-[168px]', markStyle: 'regular' },
  { id: 'r4-6', label: 'Consumer Apps', icon: Smartphone, widthClass: 'w-[146px] sm:w-[186px]', markStyle: 'bold' },
];

function LogoTile({ tile }: { tile: NetworkTile }) {
  const Icon = tile.icon;
  const textClass =
    tile.markStyle === 'bold'
      ? 'font-semibold tracking-[-0.02em]'
      : tile.markStyle === 'tracked'
        ? 'font-medium uppercase tracking-[0.08em] text-[10px] sm:text-[11px]'
        : 'font-medium tracking-[-0.01em]';

  return (
    <div
      className={`flex h-[60px] shrink-0 items-center justify-center gap-2 rounded-2xl bg-white px-4 text-[#141414] shadow-[0_12px_28px_-14px_rgba(0,0,0,0.8)] sm:h-[74px] sm:gap-2.5 sm:rounded-[18px] sm:px-5 ${tile.widthClass}`}
    >
      <Icon className="h-4 w-4 shrink-0 text-[#141414] sm:h-[18px] sm:w-[18px]" strokeWidth={1.75} />
      <span className={`truncate text-[11.5px] sm:text-[13px] ${textClass}`}>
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
      <div className={`flex shrink-0 items-center gap-3 pr-3 sm:gap-4 sm:pr-4 ${animationClass}`}>
        {[...half, ...half].map((tile, idx) => (
          <LogoTile key={`${tile.id}-${idx}`} tile={tile} />
        ))}
      </div>
    </div>
  );
}

export function CompanyNetworkSection() {
  return (
    <section
      id="network"
      aria-label="Company Network and Talent Reach"
      className="relative overflow-hidden border-t border-[#202020] bg-[#080808] py-20 sm:py-24 lg:py-32"
    >
      {/* Background 4-Row Animated White Tile Wall */}
      <div
        aria-hidden="true"
        className="uxd-logo-wall uxd-logo-wall-mask relative flex w-full flex-col gap-3 sm:gap-4"
      >
        <MarqueeRow tiles={ROW_1} animationClass="uxd-logo-row-1" />
        <MarqueeRow tiles={ROW_2} animationClass="uxd-logo-row-2" />
        <MarqueeRow tiles={ROW_3} animationClass="uxd-logo-row-3" />
        <MarqueeRow tiles={ROW_4} animationClass="uxd-logo-row-4" />

        {/* Radial Center Scrim Keeping Centre Area Clear & High-Contrast */}
        <div
          className="pointer-events-none absolute inset-0 z-10"
          style={{
            background:
              'radial-gradient(ellipse 46% 78% at 50% 50%, rgba(8, 8, 8, 0.98) 0%, rgba(8, 8, 8, 0.93) 44%, rgba(8, 8, 8, 0.56) 72%, rgba(8, 8, 8, 0.16) 100%)',
          }}
        />

        {/* Subtle Top/Bottom Softening */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 z-10 h-16"
          style={{
            background: 'linear-gradient(to bottom, #080808 0%, rgba(8,8,8,0) 100%)',
          }}
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-16"
          style={{
            background: 'linear-gradient(to top, #080808 0%, rgba(8,8,8,0) 100%)',
          }}
        />

        {/* Prominent Centered Content Overlay */}
        <div className="pointer-events-auto absolute inset-0 z-20 flex items-center justify-center px-5">
          <div className="mx-auto max-w-[680px] rounded-[28px] px-4 py-6 text-center sm:px-8 sm:py-8">
            <h2 className="text-[30px] font-medium leading-[1.08] tracking-[-0.032em] text-white sm:text-[44px] lg:text-[56px]">
              <span className="block tabular-nums">6,000+ Design Candidates.</span>
              <span className="mt-1 block tabular-nums">100+ Companies.</span>
              <span className="mt-1.5 block font-serif text-[1.16em] font-normal italic leading-[0.98] tracking-[-0.01em] text-[#E5E5E5]">
                One Design Network.
              </span>
            </h2>

            <p className="mx-auto mt-4 max-w-[490px] text-[14px] leading-[1.6] text-[#B8B8B8] sm:mt-5 sm:text-[16px]">
              Connecting talented design professionals with hiring companies across India
              and the Gulf countries.
            </p>
          </div>
        </div>
      </div>

      {/* Subtle Honest Caption */}
      <div className="mx-auto mt-6 max-w-[1360px] px-5 text-center sm:px-6 lg:px-8">
        <p className="text-[11.5px] text-[#858585]">
          Industry sectors represented across India &amp; the Gulf · Tiles configured for approved partner logos
        </p>
      </div>
    </section>
  );
}
