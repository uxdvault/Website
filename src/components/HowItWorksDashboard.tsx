import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Building2,
  Check,
  ChevronDown,
  FileText,
  Globe,
  Layers,
  LayoutTemplate,
  Pause,
  Play,
  Sparkles,
} from 'lucide-react';

type CardGradientKey = 'blue' | 'pink' | 'lime' | 'peach';

const CARD_GRADIENTS: Record<CardGradientKey, string> = {
  blue: 'linear-gradient(145deg, #B9CCF5 0%, #DCE5F7 100%)',
  pink: 'linear-gradient(145deg, #E9C5D6 0%, #F4DCE7 100%)',
  lime: 'linear-gradient(145deg, #BDE46C 0%, #D9EDA4 100%)',
  peach: 'linear-gradient(145deg, #F5C5A7 0%, #F9DFCB 100%)',
};

interface CompactCandidate {
  id: string;
  name: string;
  role: string;
  experience: string;
  photoUrl: string;
  skills: string[];
  gradient: CardGradientKey;
}

const CANDIDATES: CompactCandidate[] = [
  {
    id: 'arjun-mehta',
    name: 'Arjun Mehta',
    role: 'Product Designer',
    experience: '4 yrs',
    photoUrl: '/src/assets/images/candidate_arjun_mehta_1798463335217.jpg',
    skills: ['Product Strategy', 'UX Research', 'Design Systems'],
    gradient: 'blue',
  },
  {
    id: 'priya-verma',
    name: 'Priya Verma',
    role: 'UI/UX Designer',
    experience: '3 yrs',
    photoUrl: '/src/assets/images/candidate_priya_sharma_1798463334190.jpg',
    skills: ['User Flows', 'Prototyping', 'Design Systems'],
    gradient: 'pink',
  },
  {
    id: 'rohan-kapoor',
    name: 'Rohan Kapoor',
    role: 'Web Designer',
    experience: '5 yrs',
    photoUrl: '/src/assets/images/candidate_rohan_kapoor_1798463336882.jpg',
    skills: ['Webflow', 'Marketing Web'],
    gradient: 'lime',
  },
];

const EVALUATION_CRITERIA = [
  'Portfolio Quality',
  'UX Research',
  'Design Thinking',
  'Visual & Interaction',
  'Experience',
  'Role Suitability',
];

const STAGES = [
  {
    index: '01',
    shortLabel: 'Brief',
    title: 'Understand Your Hiring Needs.',
    mobileSummary: 'Role, experience & skills captured',
    footer: 'Requirements Received',
    doneLabel: 'Received',
    activeLabel: 'Capturing',
  },
  {
    index: '02',
    shortLabel: 'Source',
    title: 'Source & Review Design Talent.',
    mobileSummary: 'Relevant resumes & portfolios reviewed',
    footer: 'Candidate Profiles Under Review',
    doneLabel: 'Reviewed',
    activeLabel: 'In Review',
  },
  {
    index: '03',
    shortLabel: 'Audit',
    title: 'Evaluate Their Design Work.',
    mobileSummary: 'Case studies checked on 6 criteria',
    footer: 'Profile Evaluation Completed',
    doneLabel: 'Done',
    activeLabel: 'Auditing',
  },
  {
    index: '04',
    shortLabel: 'Shortlist',
    title: 'Shortlist & Share Candidates.',
    mobileSummary: 'Evaluated designers ready to review',
    footer: 'Shortlist Ready to Review',
    doneLabel: 'Ready',
    activeLabel: 'Queued',
  },
] as const;

const MASCOT_BY_STAGE = [
  {
    src: '/src/assets/images/mascot_stage_welcome_1798544554224.jpg',
    alt: 'UXD Vault mascot welcoming your hiring team',
    anim: 'uxd-mascot-welcome',
    note: 'Step 01 · Capturing your role, experience & skills brief.',
  },
  {
    src: '/src/assets/images/mascot_stage_audit_friendly_1798544580436.jpg',
    alt: 'UXD Vault mascot observing candidate profiles',
    anim: 'uxd-mascot-audit',
    note: 'Step 02 · Reviewing relevant resumes & portfolios.',
  },
  {
    src: '/src/assets/images/mascot_stage_audit_friendly_1798544580436.jpg',
    alt: 'UXD Vault mascot beside the evaluation checklist',
    anim: 'uxd-mascot-audit',
    note: 'Step 03 · Auditing case studies across six design criteria.',
  },
  {
    src: '/src/assets/images/mascot_stage_match_1798544553811.jpg',
    alt: 'UXD Vault mascot smiling beside your shortlisted designers',
    anim: 'uxd-mascot-match',
    note: 'Step 04 · Shortlist ready for your team to review.',
  },
];

const CYCLE_MS = 7500;

export function HowItWorksDashboard() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [prefersReduced, setPrefersReduced] = useState(false);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => {
      setPrefersReduced(mq.matches);
      if (mq.matches) {
        setIsPlaying(false);
        setElapsedMs(6500);
        setInView(true);
      }
    };
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.14 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isPlaying || prefersReduced || !inView) return;
    let last = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const dt = Math.min(now - last, 120);
      last = now;
      setElapsedMs((prev) => (prev + dt) % CYCLE_MS);
      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isPlaying, prefersReduced, inView]);

  const activeStage = prefersReduced
    ? 3
    : elapsedMs < 1800
      ? 0
      : elapsedMs < 3600
        ? 1
        : elapsedMs < 5600
          ? 2
          : 3;

  const progressPct = prefersReduced ? 100 : (elapsedMs / CYCLE_MS) * 100;
  const sourceLitCount =
    prefersReduced || activeStage >= 2
      ? 3
      : activeStage === 1
        ? Math.min(3, 1 + Math.floor(((elapsedMs - 1800) / 1500) * 3))
        : 1;
  const checksLitCount =
    prefersReduced || activeStage >= 3
      ? 6
      : activeStage === 2
        ? Math.min(6, Math.floor(((elapsedMs - 3600) / 1800) * 6.99))
        : 0;
  const shortlistVisible = prefersReduced || activeStage >= 3;
  const mascot = MASCOT_BY_STAGE[activeStage];

  const jumpToStage = (stage: number, pauseAuto = false) => {
    const targets = [1400, 3200, 5200, 6400];
    setElapsedMs(targets[stage]);
    if (pauseAuto) setIsPlaying(false);
  };

  const renderStageVisual = (idx: number) => {
    if (idx === 0) {
      return (
        <div
          style={{ background: CARD_GRADIENTS.blue }}
          className="mt-4 flex flex-1 flex-col justify-between rounded-[14px] p-4 text-[#111111]"
        >
          <div className="flex items-center gap-2.5 border-b border-black/[0.08] pb-3">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[9px] bg-white/75">
              <Building2 className="h-4 w-4" strokeWidth={1.8} />
            </span>
            <div className="min-w-0">
              <p className="truncate text-[12.5px] font-semibold">Role Requirement</p>
              <p className="truncate text-[10.5px] text-[#343E52]">
                B2B SaaS Product Team
              </p>
            </div>
          </div>

          <div className="mt-3 space-y-2.5">
            <div className="flex items-center justify-between rounded-[9px] bg-white/60 px-2.5 py-2 text-[11px]">
              <span className="text-[#343E52]">Role</span>
              <span className="font-semibold text-[#111111]">Product Designer</span>
            </div>
            <div className="flex items-center justify-between rounded-[9px] bg-white/60 px-2.5 py-2 text-[11px]">
              <span className="text-[#343E52]">Experience</span>
              <span className="font-semibold text-[#111111]">3–5 Years</span>
            </div>
          </div>

          <div className="mt-3 flex flex-wrap gap-1.5 pt-1">
            <span className="rounded-full bg-[#111111] px-2.5 py-1 text-[10px] font-medium text-white">
              Product Designer
            </span>
            <span className="rounded-full bg-white/75 px-2.5 py-1 text-[10px] font-medium text-[#111111]">
              UX Research
            </span>
            <span className="rounded-full bg-white/75 px-2.5 py-1 text-[10px] font-medium text-[#111111]">
              Design Systems
            </span>
          </div>
        </div>
      );
    }

    if (idx === 1) {
      return (
        <div className="mt-4 flex flex-col gap-2.5">
          {CANDIDATES.map((candidate, cIdx) => {
            const lit = cIdx < sourceLitCount;
            return (
              <div
                key={candidate.id}
                style={{ background: CARD_GRADIENTS[candidate.gradient] }}
                className={`rounded-[14px] p-3 text-[#111111] transition-all duration-300 ${
                  lit ? 'translate-x-0 opacity-100' : 'translate-x-1 opacity-35'
                }`}
              >
                <div className="flex items-center gap-3">
                  <img
                    src={candidate.photoUrl}
                    alt={candidate.name}
                    referrerPolicy="no-referrer"
                    className="h-10 w-10 shrink-0 rounded-[10px] object-cover object-[50%_18%] grayscale contrast-[1.06]"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate text-[13px] font-semibold leading-tight tracking-[-0.015em] text-[#0D0D0D]">
                        {candidate.name}
                      </p>
                      <span
                        aria-label="Resume and portfolio attached"
                        className="flex shrink-0 items-center gap-1.5 text-[#232620]/65"
                      >
                        <FileText className="h-3 w-3" strokeWidth={1.8} />
                        <Globe className="h-3 w-3" strokeWidth={1.8} />
                      </span>
                    </div>
                    <p className="mt-0.5 text-[11px] leading-snug text-[#2F332B] tabular-nums">
                      {candidate.role} · {candidate.experience}
                    </p>
                  </div>
                </div>

                <p className="mt-2 truncate border-t border-black/[0.08] pt-2 text-[10.5px] font-medium text-[#1E211C]/80">
                  {candidate.skills.slice(0, 2).join(' · ')}
                </p>
              </div>
            );
          })}
        </div>
      );
    }

    if (idx === 2) {
      return (
        <div
          style={{ background: CARD_GRADIENTS.pink }}
          className="mt-4 flex flex-1 flex-col justify-between rounded-[14px] p-4 text-[#111111]"
        >
          <div className="grid grid-cols-2 gap-2 border-b border-black/[0.08] pb-3">
            <span className="inline-flex items-center justify-center gap-1.5 rounded-[9px] bg-white/75 px-2.5 py-2 text-[10.5px] font-semibold">
              <LayoutTemplate className="h-3 w-3" strokeWidth={1.8} />
              Case Studies
            </span>
            <span className="inline-flex items-center justify-center gap-1.5 rounded-[9px] bg-white/75 px-2.5 py-2 text-[10.5px] font-semibold">
              <Layers className="h-3 w-3" strokeWidth={1.8} />
              UI Systems
            </span>
          </div>

          <div className="mt-3 flex flex-1 flex-col justify-between gap-1.5">
            {EVALUATION_CRITERIA.map((item, critIdx) => {
              const checked = critIdx < checksLitCount;
              return (
                <div
                  key={item}
                  className={`flex flex-1 items-center gap-2 rounded-[9px] px-2.5 py-2 text-[11px] font-medium transition-all duration-200 ${
                    checked ? 'bg-[#111111] text-white' : 'bg-white/60 text-[#4A3640]'
                  }`}
                >
                  <Check
                    className={`h-3.5 w-3.5 shrink-0 ${
                      checked ? 'text-[#BDE46C]' : 'text-[#4A3640]/35'
                    }`}
                    strokeWidth={2.6}
                  />
                  <span className="truncate">{item}</span>
                </div>
              );
            })}
          </div>
        </div>
      );
    }

    return (
      <div className="mt-4 flex flex-col gap-2.5">
        {[CANDIDATES[0], CANDIDATES[1]].map((candidate, sIdx) => (
          <div
            key={candidate.id}
            style={{
              background: sIdx === 0 ? CARD_GRADIENTS.lime : CARD_GRADIENTS.pink,
            }}
            className={`rounded-[14px] p-3.5 text-[#111111] transition-all duration-300 ${
              shortlistVisible ? 'translate-y-0 opacity-100' : 'translate-y-1 opacity-30'
            }`}
          >
            <div className="flex items-start justify-between gap-2.5">
              <div className="flex min-w-0 items-center gap-3">
                <img
                  src={candidate.photoUrl}
                  alt={candidate.name}
                  referrerPolicy="no-referrer"
                  className="h-11 w-11 shrink-0 rounded-[10px] object-cover object-[50%_18%] grayscale contrast-[1.06]"
                />
                <div className="min-w-0">
                  <p className="truncate text-[13.5px] font-semibold leading-tight tracking-[-0.02em] text-[#0D0D0D]">
                    {candidate.name}
                  </p>
                  <p className="mt-0.5 truncate text-[11px] font-medium text-[#2A2E26]">
                    {candidate.role}
                  </p>
                  <p className="mt-0.5 truncate text-[10.5px] text-[#3B4035] tabular-nums">
                    {candidate.experience} · Portfolio reviewed
                  </p>
                </div>
              </div>
              <span
                aria-label="Shortlisted"
                className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#111111] text-[#BDE46C]"
              >
                <Check className="h-3.5 w-3.5" strokeWidth={2.8} />
              </span>
            </div>

            <p className="mt-2.5 truncate border-t border-black/[0.1] pt-2 text-[10.5px] font-medium text-[#1E211C]/85">
              {candidate.skills.slice(0, 2).join(' · ')}
            </p>
          </div>
        ))}
      </div>
    );
  };

  const getStageBadge = (idx: number) => {
    const isCompleted =
      idx === 0
        ? true
        : idx === 1
          ? activeStage >= 2
          : idx === 2
            ? checksLitCount === 6
            : shortlistVisible;

    return {
      isCompleted,
      label: isCompleted ? STAGES[idx].doneLabel : STAGES[idx].activeLabel,
    };
  };

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="relative scroll-mt-24 overflow-x-clip border-t border-white/[0.06] bg-[#060705] py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mx-auto max-w-[760px] text-center">
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#A3A3A3]">
            Our Recruitment Process
          </p>
          <h2
            id="how-it-works-heading"
            className="mt-2.5 text-balance font-['Hanken_Grotesk',Poppins,sans-serif] text-[28px] font-medium leading-[1.1] tracking-[-0.03em] text-white sm:text-[38px] lg:text-[46px]"
          >
            How We Shortlist the Right Designers for Your Team.
          </h2>
          <p className="mx-auto mt-3 max-w-[630px] text-[14px] leading-[1.58] text-[#A3A3A3] sm:text-[15.5px]">
            We go beyond resumes. Our team reviews each candidate&apos;s portfolio,
            evaluates their design skills and experience, and shortlists professionals
            who match your requirements.
          </p>
        </div>

        {/* Recruitment Workspace */}
        <div className="mt-8 rounded-[22px] border border-white/[0.10] bg-white/[0.04] p-4 font-['Hanken_Grotesk',Poppins,sans-serif] backdrop-blur-2xl sm:mt-9 sm:rounded-[24px] sm:p-6 lg:mt-10 lg:p-8">
          {/* Top Bar: Inline on Mobile with 44px Control, Spacious on Tablet & Desktop */}
          <div className="flex items-center justify-between gap-3 border-b border-white/[0.08] pb-4 sm:pb-5">
            <div className="flex min-w-0 items-center gap-3 sm:gap-3.5">
              {/* Official UXD Vault Mascot */}
              <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-[12px] bg-black sm:h-14 sm:w-14 sm:rounded-[13px]">
                {MASCOT_BY_STAGE.map((item, idx) => {
                  const isCurrent = idx === activeStage;
                  return (
                    <img
                      key={item.note}
                      src={item.src}
                      alt={isCurrent ? item.alt : ''}
                      aria-hidden={!isCurrent}
                      className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-300 ${
                        isCurrent
                          ? `opacity-100 ${item.anim}`
                          : 'pointer-events-none opacity-0'
                      }`}
                    />
                  );
                })}
              </div>

              <div className="min-w-0">
                <div className="flex items-center gap-2 text-[12.5px] sm:text-[13px]">
                  <span className="font-semibold text-white">UXD Vault</span>
                  <span className="h-3 w-px bg-white/15" aria-hidden="true" />
                  <span className="text-[#A3A3A3] md:hidden">
                    Step {STAGES[activeStage].index} of 04
                  </span>
                  <span className="hidden truncate text-[#A3A3A3] md:inline">
                    Recruitment Workspace
                  </span>
                </div>
                <p className="mt-0.5 text-[12px] leading-snug text-[#C5D8BD] sm:text-[12.5px]">
                  {mascot.note}
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-3">
              {/* Progress Hairline (Desktop only; Tablet & Mobile have integrated steppers) */}
              <div
                aria-hidden="true"
                className="hidden h-1 w-28 overflow-hidden rounded-full bg-white/[0.1] lg:block"
              >
                <div
                  className="h-full rounded-full bg-[#7E9A74] transition-[width] duration-100"
                  style={{ width: `${progressPct}%` }}
                />
              </div>

              {!prefersReduced && (
                <button
                  type="button"
                  onClick={() => setIsPlaying((prev) => !prev)}
                  aria-label={isPlaying ? 'Pause process walkthrough' : 'Play process walkthrough'}
                  className="inline-flex h-11 min-w-[44px] cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-white/[0.12] bg-white/[0.05] px-3 text-[12px] font-medium text-white transition-colors hover:bg-white/[0.1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/75 sm:h-10 sm:px-3.5 lg:h-9"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="h-3.5 w-3.5" strokeWidth={2} />
                      <span className="hidden sm:inline">Pause</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5" strokeWidth={2} />
                      <span className="hidden sm:inline">Play</span>
                    </>
                  )}
                </button>
              )}
            </div>
          </div>

          {/* ================ MOBILE & TABLET STEPPER (< 1024px) ================ */}
          <div
            role="tablist"
            aria-label="Recruitment process stages"
            className="mt-4 lg:hidden"
          >
            {/* Mobile (< md): Clean 4-Segment Progress Bar with 44px Touch Targets */}
            <div className="grid grid-cols-4 gap-1.5 md:hidden">
              {STAGES.map((stage, idx) => {
                const isActive = idx === activeStage;
                const isDone = idx < activeStage || prefersReduced;
                return (
                  <button
                    key={stage.index}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-current={isActive ? 'step' : undefined}
                    onClick={() => jumpToStage(idx, true)}
                    className={`flex min-h-[44px] cursor-pointer flex-col items-start justify-center rounded-[11px] border px-2.5 py-2 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/75 ${
                      isActive
                        ? 'border-[#7E9A74]/60 bg-[#7E9A74]/15 text-white'
                        : isDone
                          ? 'border-white/[0.12] bg-white/[0.04] text-[#C5D8BD]'
                          : 'border-white/[0.08] bg-transparent text-[#8F8F8F]'
                    }`}
                  >
                    <span className="text-[10.5px] font-semibold tabular-nums leading-none">
                      {stage.index}
                    </span>
                    <span className="mt-1 w-full truncate text-[11px] font-medium leading-none">
                      {stage.shortLabel}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Tablet (md to lg): Connected Horizontal Stepper with Arrows */}
            <div className="hidden items-center gap-2 md:flex">
              {STAGES.map((stage, idx) => {
                const isActive = idx === activeStage;
                const isDone = idx < activeStage || prefersReduced;
                return (
                  <div key={stage.index} className="flex flex-1 items-center gap-2">
                    <button
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-current={isActive ? 'step' : undefined}
                      onClick={() => jumpToStage(idx, true)}
                      className={`flex min-h-[46px] flex-1 cursor-pointer items-center gap-2.5 rounded-[12px] border px-3 py-2 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/75 ${
                        isActive
                          ? 'border-[#7E9A74]/60 bg-[#7E9A74]/14 text-white'
                          : isDone
                            ? 'border-white/[0.12] bg-white/[0.04] text-[#E5E5E5] hover:border-white/25'
                            : 'border-white/[0.08] bg-white/[0.015] text-[#A3A3A3] hover:border-white/20'
                      }`}
                    >
                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[10.5px] font-semibold tabular-nums ${
                          isActive
                            ? 'bg-[#7E9A74] text-[#060705]'
                            : isDone
                              ? 'bg-white/15 text-[#BDE46C]'
                              : 'bg-white/[0.08] text-[#A3A3A3]'
                        }`}
                      >
                        {isDone && !isActive ? (
                          <Check className="h-3.5 w-3.5" strokeWidth={2.6} />
                        ) : (
                          stage.index
                        )}
                      </span>
                      <span className="min-w-0 truncate text-[12.5px] font-medium">
                        {stage.shortLabel}
                      </span>
                    </button>
                    {idx < 3 && (
                      <ArrowRight
                        aria-hidden="true"
                        className={`h-3.5 w-3.5 shrink-0 transition-colors ${
                          activeStage > idx ? 'text-[#7E9A74]' : 'text-white/20'
                        }`}
                        strokeWidth={2}
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* ================ MOBILE VIEW (< md): FULL-WIDTH INTERACTIVE ACCORDION ================ */}
          <div className="mt-4 flex flex-col gap-2.5 md:hidden">
            {STAGES.map((stage, idx) => {
              const isOpen = idx === activeStage;
              const badge = getStageBadge(idx);
              const isShortlistActive = idx === 3 && isOpen;

              return (
                <div
                  key={stage.index}
                  className={`overflow-hidden rounded-[16px] border transition-colors duration-200 ${
                    isShortlistActive
                      ? 'border-[#7E9A74]/50 bg-[#7E9A74]/[0.06]'
                      : isOpen
                        ? 'border-white/22 bg-white/[0.055]'
                        : 'border-white/[0.08] bg-white/[0.02]'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-current={isOpen ? 'step' : undefined}
                    onClick={() => jumpToStage(idx, true)}
                    className="flex min-h-[60px] w-full cursor-pointer items-center justify-between gap-3 px-4 py-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white/75"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold tabular-nums ${
                          isOpen
                            ? 'bg-[#7E9A74] text-[#060705]'
                            : badge.isCompleted
                              ? 'bg-white/[0.12] text-[#BDE46C]'
                              : 'bg-white/[0.07] text-[#A3A3A3]'
                        }`}
                      >
                        {badge.isCompleted && !isOpen ? (
                          <Check className="h-3.5 w-3.5" strokeWidth={2.6} />
                        ) : (
                          stage.index
                        )}
                      </span>

                      <div className="min-w-0">
                        <p className="truncate text-[14px] font-medium leading-tight text-white">
                          {stage.title}
                        </p>
                        <p className="mt-0.5 truncate text-[11.5px] text-[#9A9A9A]">
                          {isOpen ? badge.label : stage.mobileSummary}
                        </p>
                      </div>
                    </div>

                    <ChevronDown
                      aria-hidden="true"
                      className={`h-4 w-4 shrink-0 text-[#A3A3A3] transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-white' : ''
                      }`}
                      strokeWidth={2}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-4 pb-4">
                      {renderStageVisual(idx)}
                      <p
                        className={`mt-3 border-t border-white/[0.06] pt-2.5 text-[11px] ${
                          idx === 3 ? 'text-[#9BB591]' : 'text-[#8F8F8F]'
                        }`}
                      >
                        {stage.footer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* ================ TABLET & DESKTOP VIEW (md+): 2×2 Tablet / 4-Column Desktop ================ */}
          <div className="relative mt-5 hidden md:block lg:mt-6">
            <div className="grid grid-cols-2 gap-4 lg:min-h-[390px] lg:grid-cols-4 lg:gap-4">
              {STAGES.map((stage, idx) => {
                const isActive = idx === activeStage;
                const badge = getStageBadge(idx);
                const showTabletArrow = idx === 0 || idx === 2;
                const showDesktopArrow = idx < 3;

                return (
                  <div key={stage.index} className="relative flex flex-col">
                    <div
                      role="button"
                      tabIndex={0}
                      aria-current={isActive ? 'step' : undefined}
                      onClick={() => jumpToStage(idx, true)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          jumpToStage(idx, true);
                        }
                      }}
                      className={`flex h-full w-full cursor-pointer flex-col justify-between rounded-[18px] border p-5 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/75 ${
                        idx === 3 && isActive
                          ? 'border-[#7E9A74]/50 bg-[#7E9A74]/[0.055]'
                          : isActive
                            ? 'border-white/25 bg-white/[0.06]'
                            : 'border-white/[0.08] bg-white/[0.025] hover:border-white/[0.16]'
                      }`}
                    >
                      <div className="flex flex-1 flex-col">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-medium tabular-nums text-[#A3A3A3]">
                            {stage.index} · {stage.shortLabel}
                          </span>
                          <span
                            className={`inline-flex items-center gap-1 text-[10.5px] font-medium ${
                              badge.isCompleted ? 'text-[#9BB591]' : 'text-[#A3A3A3]'
                            }`}
                          >
                            {idx === 3 ? (
                              <Sparkles className="h-3 w-3" strokeWidth={2} />
                            ) : idx !== 1 ? (
                              <Check className="h-3 w-3" strokeWidth={2.5} />
                            ) : null}
                            {badge.label}
                          </span>
                        </div>
                        <h3 className="mt-1.5 text-[15px] font-medium leading-[1.3] text-white">
                          {stage.title}
                        </h3>

                        {renderStageVisual(idx)}
                      </div>

                      <p
                        className={`mt-4 border-t border-white/[0.06] pt-3 text-[11px] ${
                          idx === 3 ? 'text-[#9BB591]' : 'text-[#8F8F8F]'
                        }`}
                      >
                        {stage.footer}
                      </p>
                    </div>

                    {/* Tablet Pair Connectors (01→02 and 03→04) */}
                    {showTabletArrow && (
                      <ArrowRight
                        aria-hidden="true"
                        className={`pointer-events-none absolute -right-3 top-1/2 z-10 hidden h-3.5 w-3.5 -translate-y-1/2 transition-colors md:block lg:hidden ${
                          activeStage >= idx + 1 ? 'text-[#7E9A74]' : 'text-white/25'
                        }`}
                        strokeWidth={2}
                      />
                    )}

                    {/* Desktop Sequential Connectors (01→02→03→04) */}
                    {showDesktopArrow && (
                      <ArrowRight
                        aria-hidden="true"
                        className={`pointer-events-none absolute -right-3 top-1/2 z-10 hidden h-3.5 w-3.5 -translate-y-1/2 transition-colors lg:block ${
                          activeStage >= idx + 1 ? 'text-[#7E9A74]' : 'text-white/25'
                        }`}
                        strokeWidth={2}
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
