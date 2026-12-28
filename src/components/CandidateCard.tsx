import { useState } from 'react';
import { ArrowUpRight, Code2, Image, Layers, PenTool } from 'lucide-react';
import type { HeroCandidate } from '../data/siteData';
import { PortfolioPreview } from './PortfolioPreview';

interface CandidateCardProps {
  candidate: HeroCandidate;
  onSelect: (candidate: HeroCandidate) => void;
  density?: 'regular' | 'compact';
  className?: string;
}

function CategoryIcon({
  icon,
  compact,
}: {
  icon: HeroCandidate['categoryIcon'];
  compact: boolean;
}) {
  const props = {
    className: compact ? 'h-3 w-3 text-white' : 'h-4 w-4 text-white',
    strokeWidth: 1.6,
  };
  switch (icon) {
    case 'layers':
      return <Layers {...props} />;
    case 'pen-tool':
      return <PenTool {...props} />;
    case 'code':
      return <Code2 {...props} />;
    case 'image':
      return <Image {...props} />;
  }
}

export function CandidateCard({
  candidate,
  onSelect,
  density = 'regular',
  className = '',
}: CandidateCardProps) {
  const [photoError, setPhotoError] = useState(false);
  const compact = density === 'compact';

  return (
    <article
      onClick={() => onSelect(candidate)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(candidate);
        }
      }}
      aria-label={`View sample profile for ${candidate.name}, ${candidate.role}`}
      className={`uxd-candidate-card group flex h-full cursor-pointer flex-col overflow-hidden ${
        compact ? 'rounded-[20px] p-3.5' : 'rounded-[22px] p-4.5 sm:p-5'
      } ${
        candidate.highlighted ? 'uxd-candidate-card-highlighted' : ''
      } focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 ${className}`}
    >
      {/* Subtle Top Edge Glass Sheen */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 bg-gradient-to-b from-white/[0.08] via-white/[0.02] to-transparent ${
          compact ? 'h-14' : 'h-20'
        }`}
      />

      {/* 1. Top Row: Category Icon + Circular Profile Arrow */}
      <div className="relative z-10 flex items-center justify-between gap-2">
        <div
          className={`flex items-center justify-center border border-white/[0.16] bg-white/[0.08] shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] ${
            compact ? 'h-7 w-7 rounded-[8px]' : 'h-8 w-8 rounded-[10px]'
          }`}
        >
          <CategoryIcon icon={candidate.categoryIcon} compact={compact} />
        </div>

        <span
          aria-hidden="true"
          className={`inline-flex items-center justify-center rounded-full border border-white/[0.18] bg-white/[0.06] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] transition-colors duration-150 group-hover:border-white group-hover:bg-white group-hover:text-[#080808] ${
            compact ? 'h-7 w-7' : 'h-8 w-8'
          }`}
        >
          <ArrowUpRight className={compact ? 'h-3 w-3' : 'h-3.5 w-3.5'} strokeWidth={1.8} />
        </span>
      </div>

      {/* 2. Profile Information */}
      <div
        className={`relative z-10 flex items-center border-b border-white/[0.08] ${
          compact ? 'mt-2.5 gap-2.5 pb-2.5' : 'mt-3.5 gap-3.5 pb-3.5'
        }`}
      >
        <div
          className={`shrink-0 overflow-hidden border border-white/[0.2] bg-white/[0.08] shadow-[0_8px_18px_-8px_rgba(0,0,0,0.8)] ${
            compact ? 'h-10 w-10 rounded-[10px]' : 'h-12 w-12 rounded-[12px]'
          }`}
        >
          {!photoError ? (
            <img
              src={candidate.photoUrl}
              alt={`${candidate.name} — ${candidate.role}`}
              referrerPolicy="no-referrer"
              onError={() => setPhotoError(true)}
              className="h-full w-full object-cover object-top grayscale"
            />
          ) : (
            <div
              className={`flex h-full w-full items-center justify-center bg-[#171717] font-medium text-white ${
                compact ? 'text-[11px]' : 'text-[13px]'
              }`}
            >
              {candidate.name
                .split(' ')
                .map((n) => n[0])
                .join('')}
            </div>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <h3
            className={`truncate font-semibold leading-tight tracking-[-0.015em] text-white ${
              compact ? 'text-[13px]' : 'text-[15px]'
            }`}
          >
            {candidate.name}
          </h3>
          <p
            className={`mt-0.5 truncate font-normal text-[#B8B8B8] ${
              compact ? 'text-[11px]' : 'text-[12.5px]'
            }`}
          >
            {candidate.role}
          </p>
          <p
            className={`truncate font-normal text-[#858585] ${
              compact ? 'text-[9.5px]' : 'mt-0.5 text-[11px]'
            }`}
          >
            {candidate.experience}
          </p>
        </div>
      </div>

      {/* 3. Short Professional Introduction */}
      <p
        className={`relative z-10 line-clamp-2 text-[#B8B8B8] ${
          compact
            ? 'mt-2.5 text-[10.5px] leading-[1.4]'
            : 'mt-3 text-[12.5px] leading-[1.48]'
        }`}
      >
        {candidate.description}
      </p>

      {/* 4. Portfolio Preview Visual (Separate Glassmorphic Container) */}
      <div className={`relative z-10 ${compact ? 'mt-2.5' : 'mt-3'}`}>
        <PortfolioPreview
          type={candidate.previewType}
          size={compact ? 'micro' : 'compact'}
        />
      </div>

      {/* 5. Frosted-Glass Skill Tags */}
      <div
        className={`relative z-10 flex flex-wrap items-center ${
          compact ? 'mt-2.5 gap-1' : 'mt-3.5 gap-1.5 pt-0.5'
        }`}
      >
        {candidate.skills.map((skill) => (
          <span
            key={skill}
            className={`whitespace-nowrap rounded-full border border-white/[0.14] bg-white/[0.10] font-medium text-[#E5E5E5] shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] ${
              compact ? 'px-2 py-0.5 text-[9px]' : 'px-2.5 py-1 text-[10.5px]'
            }`}
          >
            {skill}
          </span>
        ))}
      </div>
    </article>
  );
}
