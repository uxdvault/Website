import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { HeroCandidate } from '../data/siteData';

interface CandidateCardProps {
  candidate: HeroCandidate;
  onSelect: (candidate: HeroCandidate) => void;
  density?: 'regular' | 'compact';
  className?: string;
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
      style={{
        background: `linear-gradient(155deg, ${candidate.gradientFrom} 0%, ${candidate.gradientTo} 100%)`,
      }}
      className={`group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-[24px] border border-white/45 text-[#111111] shadow-[0_22px_54px_-22px_rgba(0,0,0,0.88),inset_0_1px_0_rgba(255,255,255,0.68)] transition-all duration-300 ease-out hover:-translate-y-1 hover:border-white/80 hover:shadow-[0_30px_64px_-20px_rgba(0,0,0,0.95),inset_0_1px_0_rgba(255,255,255,0.85)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
        compact ? 'min-h-[290px] p-3.5' : 'min-h-[348px] p-4.5 sm:min-h-[364px] sm:p-5'
      } ${className}`}
    >
      {/* Layer 1: Candidate Portrait Visible Through Translucent Pastel Gradient */}
      {!photoError && (
        <img
          src={candidate.photoUrl}
          alt={`${candidate.name} — ${candidate.role}`}
          referrerPolicy="no-referrer"
          onError={() => setPhotoError(true)}
          className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover object-[50%_18%] mix-blend-multiply opacity-[0.82] transition-transform duration-500 ease-out group-hover:scale-[1.04] group-hover:opacity-[0.9]"
        />
      )}

      {/* Layer 2: Soft Frosted Pastel Readability Scrim (Preserves Upper Portrait Clarity) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          background: `linear-gradient(180deg, ${candidate.gradientFrom}CC 0%, ${candidate.gradientFrom}22 24%, ${candidate.gradientTo}00 44%, ${candidate.gradientTo}B8 70%, ${candidate.gradientTo}F2 100%)`,
        }}
      />

      {/* Layer 3: Subtle Diagonal Glass Specular Sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-br from-white/30 via-transparent to-transparent"
      />

      {/* Top Row: Candidate Number + Design Category */}
      <div className="relative z-20 flex items-center justify-between gap-2">
        <span className="inline-flex items-center rounded-full border border-black/[0.09] bg-white/55 px-2.5 py-0.5 text-[11px] font-semibold tabular-nums tracking-[0.06em] text-[#141414] backdrop-blur-md">
          {candidate.number}
        </span>

        <span className="truncate rounded-full border border-black/[0.09] bg-white/55 px-2.5 py-0.5 text-[10.5px] font-medium text-[#1F1F1F] backdrop-blur-md">
          {candidate.categoryLabel}
        </span>
      </div>

      {/* Bottom Anchored Editorial Content */}
      <div className="relative z-20 mt-auto pt-24">
        <div className="space-y-0.5">
          <h3
            className={`font-semibold leading-[1.12] tracking-[-0.025em] text-[#0E0E0E] ${
              compact ? 'text-[17px]' : 'text-[20px] sm:text-[21px]'
            }`}
          >
            {candidate.name}
          </h3>
          <p
            className={`font-medium text-[#222222] ${
              compact ? 'text-[11.5px]' : 'text-[13px]'
            }`}
          >
            {candidate.role}
          </p>
          <p
            className={`font-normal text-[#3F3F3F] ${
              compact ? 'text-[10.5px]' : 'text-[11.5px]'
            }`}
          >
            {candidate.experience}
          </p>
        </div>

        {/* Smooth Hover Reveal: Concise Expertise Note */}
        <p
          className={`overflow-hidden text-[#262626] transition-all duration-300 ease-out ${
            compact
              ? 'mt-0 max-h-0 text-[10px] leading-[1.38] opacity-0 group-hover:mt-1.5 group-hover:max-h-12 group-hover:opacity-100'
              : 'mt-0 max-h-0 text-[11.5px] leading-[1.42] opacity-0 group-hover:mt-2 group-hover:max-h-14 group-hover:opacity-100'
          }`}
        >
          {candidate.description}
        </p>

        {/* Bottom Row: Three Skill Tags + Circular Action Icon */}
        <div className="mt-3 flex items-end justify-between gap-2 pt-2 border-t border-black/[0.1]">
          <div className="flex flex-wrap items-center gap-1">
            {candidate.skills.map((skill) => (
              <span
                key={skill}
                className={`whitespace-nowrap rounded-full border border-black/[0.08] bg-white/62 font-medium text-[#141414] backdrop-blur-md ${
                  compact ? 'px-2 py-0.5 text-[8.5px]' : 'px-2.5 py-0.5 text-[9.5px]'
                }`}
              >
                {skill}
              </span>
            ))}
          </div>

          <span
            aria-hidden="true"
            className={`inline-flex shrink-0 items-center justify-center rounded-full bg-[#111111] text-white shadow-sm transition-transform duration-200 group-hover:scale-105 ${
              compact ? 'h-7 w-7' : 'h-8.5 w-8.5'
            }`}
          >
            <ArrowUpRight className={compact ? 'h-3.5 w-3.5' : 'h-4 w-4'} strokeWidth={1.9} />
          </span>
        </div>
      </div>
    </article>
  );
}
