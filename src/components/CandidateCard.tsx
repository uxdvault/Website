import { useState } from 'react';
import { ArrowUpRight, Code2, Image, Layers, PenTool } from 'lucide-react';
import type { HeroCandidate } from '../data/siteData';
import { PortfolioPreview } from './PortfolioPreview';

interface CandidateCardProps {
  candidate: HeroCandidate;
  onSelect: (candidate: HeroCandidate) => void;
  className?: string;
}

function CategoryIcon({ icon }: { icon: HeroCandidate['categoryIcon'] }) {
  const props = { className: 'h-4 w-4 text-white', strokeWidth: 1.6 };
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

export function CandidateCard({ candidate, onSelect, className = '' }: CandidateCardProps) {
  const [photoError, setPhotoError] = useState(false);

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
      className={`uxd-candidate-card group flex h-full cursor-pointer flex-col overflow-hidden rounded-[22px] p-4.5 sm:p-5 ${
        candidate.highlighted ? 'uxd-candidate-card-highlighted' : ''
      } focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 ${className}`}
    >
      {/* Subtle Top Edge Glass Sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-white/[0.08] via-white/[0.02] to-transparent"
      />

      {/* 1. Top Row: Category Icon + Circular Profile Arrow */}
      <div className="relative z-10 flex items-center justify-between gap-3">
        <div className="flex h-8 w-8 items-center justify-center rounded-[10px] border border-white/[0.16] bg-white/[0.08] shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]">
          <CategoryIcon icon={candidate.categoryIcon} />
        </div>

        <span
          aria-hidden="true"
          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.18] bg-white/[0.06] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] transition-colors duration-150 group-hover:border-white group-hover:bg-white group-hover:text-[#080808]"
        >
          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} />
        </span>
      </div>

      {/* 2. Profile Information */}
      <div className="relative z-10 mt-3.5 flex items-center gap-3.5 border-b border-white/[0.08] pb-3.5">
        <div className="h-12 w-12 shrink-0 overflow-hidden rounded-[12px] border border-white/[0.2] bg-white/[0.08] shadow-[0_8px_18px_-8px_rgba(0,0,0,0.8)]">
          {!photoError ? (
            <img
              src={candidate.photoUrl}
              alt={`${candidate.name} — ${candidate.role}`}
              referrerPolicy="no-referrer"
              onError={() => setPhotoError(true)}
              className="h-full w-full object-cover object-top grayscale"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-[#171717] text-[13px] font-medium text-white">
              {candidate.name
                .split(' ')
                .map((n) => n[0])
                .join('')}
            </div>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="truncate text-[15px] font-semibold leading-tight tracking-[-0.015em] text-white">
            {candidate.name}
          </h3>
          <p className="mt-0.5 truncate text-[12.5px] font-normal text-[#B8B8B8]">
            {candidate.role}
          </p>
          <p className="mt-0.5 truncate text-[11px] font-normal text-[#858585]">
            {candidate.experience}
          </p>
        </div>
      </div>

      {/* 3. Short Professional Introduction */}
      <p className="relative z-10 mt-3 line-clamp-2 text-[12.5px] leading-[1.48] text-[#B8B8B8]">
        {candidate.description}
      </p>

      {/* 4. Portfolio Preview Visual (Separate Glassmorphic Container) */}
      <div className="relative z-10 mt-3">
        <PortfolioPreview type={candidate.previewType} size="compact" />
      </div>

      {/* 5. Frosted-Glass Skill Tags */}
      <div className="relative z-10 mt-3.5 flex flex-wrap items-center gap-1.5 pt-0.5">
        {candidate.skills.map((skill) => (
          <span
            key={skill}
            className="whitespace-nowrap rounded-full border border-white/[0.14] bg-white/[0.10] px-2.5 py-1 text-[10.5px] font-medium text-[#E5E5E5] shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]"
          >
            {skill}
          </span>
        ))}
      </div>
    </article>
  );
}
