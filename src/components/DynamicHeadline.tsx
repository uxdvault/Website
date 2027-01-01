import { useEffect, useState } from 'react';

const PROFESSIONS = [
  'Product Designers',
  'UI/UX Designers',
  'Graphic Designers',
  'Web Designers',
  'Motion Designers',
  'Brand Designers',
  'Visual Designers',
  'Creative Directors',
] as const;

const ROTATION_INTERVAL_MS = 2500;
const TRANSITION_DURATION_MS = 620;

export function DynamicHeadline() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState<number | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) return;

    let resetTimer: number | undefined;

    const intervalId = window.setInterval(() => {
      setCurrentIndex((current) => {
        const next = (current + 1) % PROFESSIONS.length;
        setPrevIndex(current);
        setIsTransitioning(true);

        resetTimer = window.setTimeout(() => {
          setPrevIndex(null);
          setIsTransitioning(false);
        }, TRANSITION_DURATION_MS);

        return next;
      });
    }, ROTATION_INTERVAL_MS);

    return () => {
      window.clearInterval(intervalId);
      if (resetTimer !== undefined) window.clearTimeout(resetTimer);
    };
  }, []);

  return (
    <h2
      className="mt-6 max-w-[640px] text-[36px] font-medium leading-[1.06] tracking-[-0.032em] text-white sm:text-[50px] lg:text-[54px] xl:text-[64px]"
    >
      {/* Screen-reader friendly static version (avoids repeating every rotation) */}
      <span className="sr-only">
        Hire Exceptional Product Designers for Your Team.
      </span>

      {/* Visual Animated Headline */}
      <span aria-hidden="true" className="block">
        <span className="block">Hire Exceptional</span>

        {/* Fixed-height, zero-shift sliding profession track */}
        <span className="relative my-[0.02em] grid overflow-hidden py-[0.06em] text-white">
          {/* Invisible sizing layer guarantees consistent width & height across all 8 titles */}
          {PROFESSIONS.map((title) => (
            <span
              key={`size-${title}`}
              className="invisible col-start-1 row-start-1 select-none sm:whitespace-nowrap"
            >
              {title}
            </span>
          ))}

          {/* Outgoing title slides up & fades out */}
          {prevIndex !== null && (
            <span
              key={`out-${prevIndex}`}
              className="uxd-headline-exit col-start-1 row-start-1 sm:whitespace-nowrap"
            >
              {PROFESSIONS[prevIndex]}
            </span>
          )}

          {/* Incoming / active title slides up & fades in */}
          <span
            key={`in-${currentIndex}`}
            className={`col-start-1 row-start-1 sm:whitespace-nowrap ${
              isTransitioning ? 'uxd-headline-enter' : ''
            }`}
          >
            {PROFESSIONS[currentIndex]}
          </span>
        </span>

        <span className="block">
          for{' '}
          <span className="font-serif text-[1.12em] font-normal italic leading-[0.95] tracking-[-0.01em] text-white">
            Your Team.
          </span>
        </span>
      </span>
    </h2>
  );
}
