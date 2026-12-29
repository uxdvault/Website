import { useState } from 'react';
import type { HeroCandidate } from '../data/siteData';

interface CandidateCardProps {
  candidate: HeroCandidate;
  density?: 'regular' | 'compact';
  className?: string;
}

export function CandidateCard({
  candidate,
  density = 'regular',
  className = '',
}: CandidateCardProps) {
  const [photoError, setPhotoError] = useState(false);
  const compact = density === 'compact';

  const initials = candidate.name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2);

  const city = candidate.location.split('·')[0]?.trim() || '';
  const shortExperience = candidate.experience.replace(/\s*Experience$/i, '').trim();

  return (
    <article
      aria-label={`${candidate.name}, ${candidate.role}`}
      style={{
        background: `linear-gradient(155deg, ${candidate.gradientFrom} 0%, ${candidate.gradientTo} 100%)`,
      }}
      className={`group relative flex flex-col justify-between overflow-hidden rounded-[24px] text-[#111111] shadow-[0_20px_48px_-22px_rgba(0,0,0,0.85)] transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 ${
        compact ? 'p-3.5' : 'p-4'
      } ${className}`}
    >
      {/* Top Unboxed Editorial Meta Row */}
      <div className="flex items-center justify-between gap-2 pb-2.5">
        <span className="text-[11px] font-semibold tabular-nums tracking-[0.06em] text-[#181818]/70">
          {candidate.number}
        </span>
        <span className="truncate text-[11px] font-medium tracking-[0.01em] text-[#181818]/75">
          {candidate.categoryLabel}
        </span>
      </div>

      {/* Crisp Framed Monochrome Editorial Portrait */}
      <div
        className={`relative w-full overflow-hidden rounded-[12px] bg-[#181818]/10 ${
          compact ? 'h-[168px]' : 'h-[196px] sm:h-[208px]'
        }`}
      >
        {!photoError && candidate.photoUrl ? (
          <img
            src={candidate.photoUrl}
            alt={`${candidate.name} — ${candidate.role}`}
            referrerPolicy="no-referrer"
            onError={() => setPhotoError(true)}
            className="h-full w-full object-cover object-[50%_18%] grayscale contrast-[1.06] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-black/[0.12] text-[26px] font-semibold tracking-[-0.02em] text-[#181818]/65">
            {initials}
          </div>
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/22 via-transparent to-transparent"
        />
      </div>

      {/* Editorial Candidate Identity Block */}
      <div className={compact ? 'mt-3' : 'mt-3.5'}>
        <h3
          className={`truncate font-semibold leading-[1.15] tracking-[-0.025em] text-[#0D0D0D] ${
            compact ? 'text-[17px]' : 'text-[19px] sm:text-[20px]'
          }`}
        >
          {candidate.name}
        </h3>

        <p
          className={`mt-1 truncate font-medium text-[#202020] ${
            compact ? 'text-[12px]' : 'text-[13px]'
          }`}
        >
          {candidate.role}
        </p>

        <div
          className={`mt-0.5 flex items-center gap-1.5 truncate text-[#3F3F3F] tabular-nums ${
            compact ? 'text-[10.5px]' : 'text-[11.5px]'
          }`}
        >
          <span>{shortExperience}</span>
          {city && (
            <>
              <span aria-hidden="true">·</span>
              <span className="truncate">{city}</span>
            </>
          )}
        </div>

        {/* Hairline-Separated Unboxed Skill List */}
        <p
          className={`mt-3 truncate border-t border-black/[0.1] pt-2.5 font-medium text-[#1B1B1B]/85 ${
            compact ? 'text-[10px]' : 'text-[10.5px]'
          }`}
          title={candidate.skills.join(' · ')}
        >
          {candidate.skills.join(' · ')}
        </p>
      </div>
    </article>
  );
}

