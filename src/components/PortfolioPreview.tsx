import type { PortfolioPreviewType } from '../data/siteData';

interface PortfolioPreviewProps {
  type: PortfolioPreviewType;
  size?: 'micro' | 'compact' | 'large';
}

export function PortfolioPreview({ type, size = 'compact' }: PortfolioPreviewProps) {
  const heightClass =
    size === 'large' ? 'h-[192px]' : size === 'micro' ? 'h-[72px]' : 'h-[98px]';

  if (type === 'saas-dashboard') {
    return (
      <div
        aria-hidden="true"
        className={`uxd-glass-subpanel flex ${heightClass} w-full overflow-hidden rounded-xl p-2`}
      >
        {/* Mini Glass Sidebar */}
        <div className="flex w-7 shrink-0 flex-col items-center gap-1.5 rounded-lg border border-white/[0.1] bg-white/[0.05] py-2">
          <div className="h-2 w-2 rounded-full bg-white" />
          <div className="mt-1 h-1 w-3.5 rounded-full bg-white/75" />
          <div className="h-1 w-3.5 rounded-full bg-white/25" />
          <div className="h-1 w-3.5 rounded-full bg-white/25" />
          <div className="mt-auto h-1.5 w-3.5 rounded-full bg-white/15" />
        </div>

        {/* Main Panel */}
        <div className="ml-2 flex min-w-0 flex-1 flex-col gap-1.5">
          {/* Header Bar */}
          <div className="flex items-center justify-between px-0.5">
            <div className="h-1.5 w-14 rounded-full bg-white/85" />
            <div className="flex items-center gap-1">
              <div className="h-2 w-8 rounded-full border border-white/[0.16] bg-white/[0.06]" />
              <div className="h-2.5 w-2.5 rounded-full bg-white/60" />
            </div>
          </div>

          {/* KPI Tiles */}
          <div className="grid grid-cols-3 gap-1.5">
            <div className="rounded-md border border-white/[0.1] bg-white/[0.05] px-1.5 py-1">
              <div className="h-1 w-6 rounded-full bg-white/35" />
              <div className="mt-1 h-1.5 w-8 rounded-full bg-white/90" />
            </div>
            <div className="rounded-md border border-white/[0.1] bg-white/[0.05] px-1.5 py-1">
              <div className="h-1 w-5 rounded-full bg-white/35" />
              <div className="mt-1 h-1.5 w-7 rounded-full bg-white/90" />
            </div>
            <div className="rounded-md border border-white/[0.4] bg-white/90 px-1.5 py-1">
              <div className="h-1 w-5 rounded-full bg-[#525252]" />
              <div className="mt-1 h-1.5 w-6 rounded-full bg-[#080808]" />
            </div>
          </div>

          {/* Chart Container */}
          <div className="relative flex min-h-0 flex-1 items-end justify-between gap-1 rounded-md border border-white/[0.1] bg-black/30 px-2 pt-2 pb-1.5">
            <svg
              viewBox="0 0 180 42"
              className="absolute inset-x-1.5 bottom-1.5 h-[calc(100%-10px)] w-[calc(100%-12px)]"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id="uxdGlassArea" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d="M0 32 L24 27 L48 29 L72 19 L98 22 L124 11 L150 15 L180 5 L180 42 L0 42 Z"
                fill="url(#uxdGlassArea)"
              />
              <path
                d="M0 32 L24 27 L48 29 L72 19 L98 22 L124 11 L150 15 L180 5"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            {[26, 40, 32, 54, 46, 70, 58, 82].map((h, i) => (
              <div
                key={i}
                className="w-2 rounded-t-[2px] bg-white/[0.12]"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (type === 'mobile-ui') {
    return (
      <div
        aria-hidden="true"
        className={`uxd-glass-subpanel flex ${heightClass} w-full items-center justify-center gap-2 overflow-hidden rounded-xl px-3 py-2`}
      >
        {/* Left Wireframe Screen */}
        <div className="flex h-full w-[62px] flex-col rounded-[10px] border border-white/[0.16] bg-white/[0.06] p-1.5 backdrop-blur-sm">
          <div className="mx-auto mb-1 h-0.5 w-4 rounded-full bg-white/30" />
          <div className="h-5 w-full rounded-[4px] border border-dashed border-white/25 bg-white/[0.03]" />
          <div className="mt-1.5 space-y-1">
            <div className="h-1 w-full rounded-full bg-white/28" />
            <div className="h-1 w-3/4 rounded-full bg-white/18" />
          </div>
          <div className="mt-auto grid grid-cols-2 gap-1">
            <div className="h-3 rounded-[3px] bg-white/[0.08]" />
            <div className="h-3 rounded-[3px] bg-white/[0.08]" />
          </div>
        </div>

        {/* Connector */}
        <div className="h-px w-2 bg-white/30" />

        {/* Center Highlighted Screen */}
        <div className="flex h-full w-[72px] flex-col rounded-[11px] border border-white/45 bg-white/[0.14] p-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.28)]">
          <div className="mx-auto mb-1 h-0.5 w-5 rounded-full bg-white/50" />
          <div className="h-1.5 w-8 rounded-full bg-white" />
          <div className="mt-1 h-1 w-11 rounded-full bg-white/55" />
          <div className="mt-1.5 flex-1 rounded-[5px] border border-white/15 bg-black/45 p-1">
            <div className="h-full w-full rounded-[3px] bg-gradient-to-b from-white/25 to-white/[0.04]" />
          </div>
          <div className="mt-1.5 flex items-center justify-between gap-1">
            <div className="h-2.5 flex-1 rounded-full bg-white" />
            <div className="h-2.5 w-2.5 rounded-full border border-white/35 bg-white/15" />
          </div>
        </div>

        {/* Connector */}
        <div className="h-px w-2 bg-white/30" />

        {/* Right Flow Screen */}
        <div className="flex h-full w-[62px] flex-col rounded-[10px] border border-white/[0.16] bg-white/[0.06] p-1.5 backdrop-blur-sm">
          <div className="mx-auto mb-1 h-0.5 w-4 rounded-full bg-white/30" />
          <div className="flex items-center gap-1">
            <div className="h-2.5 w-2.5 rounded-full bg-white/90" />
            <div className="h-1 w-7 rounded-full bg-white/45" />
          </div>
          <div className="mt-1.5 space-y-1">
            <div className="flex items-center justify-between rounded-[3px] bg-white/[0.08] px-1 py-0.5">
              <div className="h-1 w-5 rounded-full bg-white/60" />
              <div className="h-1 w-1.5 rounded-full bg-white" />
            </div>
            <div className="flex items-center justify-between rounded-[3px] bg-white/[0.08] px-1 py-0.5">
              <div className="h-1 w-4 rounded-full bg-white/40" />
              <div className="h-1 w-1.5 rounded-full bg-white/50" />
            </div>
          </div>
          <div className="mt-auto h-2 w-full rounded-full bg-white/85" />
        </div>
      </div>
    );
  }

  if (type === 'web-layout') {
    return (
      <div
        aria-hidden="true"
        className={`uxd-glass-subpanel flex ${heightClass} w-full flex-col overflow-hidden rounded-xl`}
      >
        {/* Browser Header */}
        <div className="flex h-5 shrink-0 items-center justify-between border-b border-white/[0.1] bg-white/[0.05] px-2.5">
          <div className="flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-white/80" />
            <span className="h-1.5 w-1.5 rounded-full bg-white/40" />
            <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
          </div>
          <div className="h-2 w-24 rounded-full border border-white/[0.14] bg-black/35" />
          <div className="w-6" />
        </div>

        {/* Website Grid Content */}
        <div className="flex min-h-0 flex-1 flex-col gap-2 p-2.5">
          <div className="grid min-h-0 flex-1 grid-cols-[1.1fr_0.9fr] gap-2">
            <div className="flex flex-col justify-center gap-1">
              <div className="h-2 w-4/5 rounded-full bg-white/90" />
              <div className="h-2 w-3/5 rounded-full bg-white/75" />
              <div className="mt-0.5 h-1 w-full rounded-full bg-white/25" />
              <div className="mt-1 h-2.5 w-10 rounded-full bg-white" />
            </div>
            <div className="flex items-end rounded-md border border-white/[0.18] bg-gradient-to-br from-white/20 via-white/[0.07] to-black/50 p-1.5">
              <div className="h-1 w-8 rounded-full bg-white/80" />
            </div>
          </div>

          {/* 3-Column Strip */}
          <div className="grid h-4 shrink-0 grid-cols-3 gap-1.5">
            <div className="rounded-[4px] border border-white/[0.12] bg-white/[0.06]" />
            <div className="rounded-[4px] border border-white/[0.16] bg-white/[0.1]" />
            <div className="rounded-[4px] border border-white/[0.12] bg-white/[0.06]" />
          </div>
        </div>
      </div>
    );
  }

  // brand-type (Visual Designer)
  return (
    <div
      aria-hidden="true"
      className={`uxd-glass-subpanel grid ${heightClass} w-full grid-cols-[1.15fr_0.85fr] overflow-hidden rounded-xl`}
    >
      {/* Editorial Typography Specimen */}
      <div className="relative flex flex-col justify-between border-r border-white/[0.12] bg-white/[0.04] p-2.5">
        <div className="flex items-center justify-between">
          <span className="text-[7px] font-medium uppercase tracking-[0.16em] text-[#B8B8B8]">
            Identity
          </span>
          <span className="h-2 w-2 rounded-full border border-white/65" />
        </div>
        <div className="flex items-baseline gap-1.5">
          <span
            className={`font-serif italic leading-none text-white ${
              size === 'large'
                ? 'text-[56px]'
                : size === 'micro'
                  ? 'text-[22px]'
                  : 'text-[34px]'
            }`}
          >
            Aa
          </span>
          <span className={size === 'micro' ? 'hidden' : 'text-[8px] font-medium tracking-[0.12em] text-[#B8B8B8]'}>
            SERIF / SANS
          </span>
        </div>
        <div className="flex items-center gap-1">
          <div className="h-1 w-10 rounded-full bg-white/80" />
          <div className="h-1 w-5 rounded-full bg-white/30" />
        </div>
      </div>

      {/* Brand Mark + Monochrome Palette Strip */}
      <div className="flex flex-col justify-between p-2.5">
        <div className="flex items-center justify-between">
          <div className="flex h-6 w-6 items-center justify-center rounded-md bg-white text-[9px] font-semibold tracking-tight text-[#080808]">
            UV
          </div>
          <div className="flex h-6 w-6 items-center justify-center rounded-full border border-white/35 bg-white/[0.08]">
            <div className="h-2 w-2 rounded-full bg-white" />
          </div>
        </div>

        <div>
          <span className="mb-1 block text-[6.5px] font-medium uppercase tracking-[0.14em] text-[#858585]">
            Palette
          </span>
          <div className="grid h-5 grid-cols-5 overflow-hidden rounded-md border border-white/[0.18]">
            <div className="bg-[#080808]" />
            <div className="bg-[#303030]" />
            <div className="bg-[#737373]" />
            <div className="bg-[#C7C7C7]" />
            <div className="bg-[#FFFFFF]" />
          </div>
        </div>
      </div>
    </div>
  );
}
