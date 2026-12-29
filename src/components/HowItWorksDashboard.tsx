import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Building2,
  Check,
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

  const jumpToStage = (stage: number) => {
    const targets = [400, 2600, 4600, 6200];
    setElapsedMs(targets[stage]);
  };

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="relative scroll-mt-24 overflow-x-clip border-t border-white/[0.06] bg-[#060705] py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-6 lg:px-8">
        {/* Compact Section Heading */}
        <div className="mx-auto max-w-[760px] text-center">
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#A3A3A3]">
            Our Recruitment Process
          </p>
          <h2
            id="how-it-works-heading"
            className="mt-2.5 text-balance font-['Hanken_Grotesk',Poppins,sans-serif] text-[30px] font-medium leading-[1.1] tracking-[-0.03em] text-white sm:text-[40px] lg:text-[46px]"
          >
            How We Shortlist the Right Designers for Your Team.
          </h2>
          <p className="mx-auto mt-3 max-w-[630px] text-[14.5px] leading-[1.58] text-[#A3A3A3] sm:text-[15.5px]">
            We go beyond resumes. Our team reviews each candidate&apos;s portfolio,
            evaluates their design skills and experience, and shortlists professionals
            who match your requirements.
          </p>
        </div>

        {/* Connected Horizontal Recruitment Workspace */}
        <div className="mt-9 rounded-[24px] border border-white/[0.10] bg-white/[0.04] p-5 font-['Hanken_Grotesk',Poppins,sans-serif] backdrop-blur-2xl sm:p-6 lg:mt-10 lg:p-8">
          {/* Workspace Top Bar with Official Mascot Guide */}
          <div className="flex flex-col gap-3 border-b border-white/[0.08] pb-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-center gap-3.5">
              {/* Official UXD Vault Mascot */}
              <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-[13px] bg-black sm:h-14 sm:w-14">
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
                <div className="flex items-center gap-2 text-[13px]">
                  <span className="font-semibold text-white">UXD Vault</span>
                  <span className="h-3 w-px bg-white/15" aria-hidden="true" />
                  <span className="truncate text-[#A3A3A3]">Recruitment Workspace</span>
                </div>
                <p className="mt-0.5 truncate text-[12.5px] text-[#C5D8BD]">{mascot.note}</p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-3">
              {/* Progress Hairline */}
              <div
                aria-hidden="true"
                className="hidden h-1 w-28 overflow-hidden rounded-full bg-white/[0.1] md:block"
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
                  className="inline-flex h-9 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border border-white/[0.12] bg-white/[0.05] px-3.5 text-[12px] font-medium text-white transition-colors hover:bg-white/[0.1]"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="h-3.5 w-3.5" strokeWidth={2} />
                      <span>Pause</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5" strokeWidth={2} />
                      <span>Play</span>
                    </>
                  )}
                </button>
              )}
            </div>
          </div>

          {/* 4 CONNECTED STAGES: Horizontal on Desktop, 2×2 on Tablet, Vertical Timeline on Mobile */}
          <div className="relative mt-6">
            {/* Mobile vertical connecting line */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-6 left-[15px] top-6 w-px bg-white/[0.1] md:hidden"
            />

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:min-h-[390px] lg:grid-cols-4 lg:gap-4">
              {/* ================ STAGE 01: HIRING NEEDS ================ */}
              <div className="relative flex items-stretch gap-3 md:block">
                {/* Mobile timeline node */}
                <span
                  aria-hidden="true"
                  className={`mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold md:hidden ${
                    activeStage >= 0
                      ? 'bg-[#7E9A74] text-[#060705]'
                      : 'bg-white/[0.08] text-[#A3A3A3]'
                  }`}
                >
                  01
                </span>

                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => jumpToStage(0)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      jumpToStage(0);
                    }
                  }}
                  className={`flex h-full w-full cursor-pointer flex-col justify-between rounded-[18px] border p-4 transition-all duration-300 sm:p-5 ${
                    activeStage === 0
                      ? 'border-white/25 bg-white/[0.06]'
                      : 'border-white/[0.08] bg-white/[0.025] hover:border-white/[0.16]'
                  }`}
                >
                  <div className="flex flex-1 flex-col">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-medium tabular-nums text-[#A3A3A3]">
                        01 · Brief
                      </span>
                      <span className="inline-flex items-center gap-1 text-[10.5px] font-medium text-[#9BB591]">
                        <Check className="h-3 w-3" strokeWidth={2.5} />
                        Received
                      </span>
                    </div>
                    <h3 className="mt-1.5 text-[15px] font-medium leading-[1.3] text-white">
                      Understand Your Hiring Needs.
                    </h3>

                    {/* Borderless Pastel Blue Brief Visual */}
                    <div
                      style={{ background: CARD_GRADIENTS.blue }}
                      className="mt-4 flex flex-1 flex-col justify-between rounded-[14px] p-4 text-[#111111]"
                    >
                      <div className="flex items-center gap-2.5 border-b border-black/[0.08] pb-3">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[9px] bg-white/75">
                          <Building2 className="h-4 w-4" strokeWidth={1.8} />
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-[12.5px] font-semibold">
                            Role Requirement
                          </p>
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
                  </div>

                  <p className="mt-4 border-t border-white/[0.06] pt-3 text-[11px] text-[#8F8F8F]">
                    Requirements Received
                  </p>
                </div>

                {/* Desktop Connector Arrow */}
                <ArrowRight
                  aria-hidden="true"
                  className={`pointer-events-none absolute -right-3 top-1/2 z-10 hidden h-3.5 w-3.5 -translate-y-1/2 transition-colors lg:block ${
                    activeStage >= 1 ? 'text-[#7E9A74]' : 'text-white/25'
                  }`}
                  strokeWidth={2}
                />
              </div>

              {/* ================ STAGE 02: SOURCE & REVIEW ================ */}
              <div className="relative flex items-stretch gap-3 md:block">
                <span
                  aria-hidden="true"
                  className={`mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold md:hidden ${
                    activeStage >= 1
                      ? 'bg-[#7E9A74] text-[#060705]'
                      : 'bg-white/[0.08] text-[#A3A3A3]'
                  }`}
                >
                  02
                </span>

                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => jumpToStage(1)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      jumpToStage(1);
                    }
                  }}
                  className={`flex h-full w-full cursor-pointer flex-col justify-between rounded-[18px] border p-4 transition-all duration-300 sm:p-5 ${
                    activeStage === 1
                      ? 'border-white/25 bg-white/[0.06]'
                      : 'border-white/[0.08] bg-white/[0.025] hover:border-white/[0.16]'
                  }`}
                >
                  <div className="flex flex-1 flex-col">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-medium tabular-nums text-[#A3A3A3]">
                        02 · Source
                      </span>
                      <span className="text-[10.5px] font-medium text-[#A3A3A3]">
                        In Review
                      </span>
                    </div>
                    <h3 className="mt-1.5 text-[15px] font-medium leading-[1.3] text-white">
                      Source &amp; Review Design Talent.
                    </h3>

                    {/* Pastel Candidate Cards */}
                    <div className="mt-4 flex flex-col gap-2.5">
                      {CANDIDATES.map((candidate, idx) => {
                        const lit = idx < sourceLitCount;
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
                  </div>

                  <p className="mt-4 border-t border-white/[0.06] pt-3 text-[11px] text-[#8F8F8F]">
                    Candidate Profiles Under Review
                  </p>
                </div>

                <ArrowRight
                  aria-hidden="true"
                  className={`pointer-events-none absolute -right-3 top-1/2 z-10 hidden h-3.5 w-3.5 -translate-y-1/2 transition-colors lg:block ${
                    activeStage >= 2 ? 'text-[#7E9A74]' : 'text-white/25'
                  }`}
                  strokeWidth={2}
                />
              </div>

              {/* ================ STAGE 03: EVALUATE PORTFOLIOS ================ */}
              <div className="relative flex items-stretch gap-3 md:block">
                <span
                  aria-hidden="true"
                  className={`mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold md:hidden ${
                    activeStage >= 2
                      ? 'bg-[#7E9A74] text-[#060705]'
                      : 'bg-white/[0.08] text-[#A3A3A3]'
                  }`}
                >
                  03
                </span>

                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => jumpToStage(2)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      jumpToStage(2);
                    }
                  }}
                  className={`flex h-full w-full cursor-pointer flex-col justify-between rounded-[18px] border p-4 transition-all duration-300 sm:p-5 ${
                    activeStage === 2
                      ? 'border-white/25 bg-white/[0.06]'
                      : 'border-white/[0.08] bg-white/[0.025] hover:border-white/[0.16]'
                  }`}
                >
                  <div className="flex flex-1 flex-col">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-medium tabular-nums text-[#A3A3A3]">
                        03 · Audit
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 text-[10.5px] font-medium ${
                          checksLitCount === 6 ? 'text-[#9BB591]' : 'text-[#A3A3A3]'
                        }`}
                      >
                        <Check className="h-3 w-3" strokeWidth={2.5} />
                        {checksLitCount === 6 ? 'Done' : 'Auditing'}
                      </span>
                    </div>
                    <h3 className="mt-1.5 text-[15px] font-medium leading-[1.3] text-white">
                      Evaluate Their Design Work.
                    </h3>

                    {/* Borderless Pastel Pink Portfolio Audit Visual */}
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
                        {EVALUATION_CRITERIA.map((item, idx) => {
                          const checked = idx < checksLitCount;
                          return (
                            <div
                              key={item}
                              className={`flex flex-1 items-center gap-2 rounded-[9px] px-2.5 py-2 text-[11px] font-medium transition-all duration-200 ${
                                checked
                                  ? 'bg-[#111111] text-white'
                                  : 'bg-white/60 text-[#4A3640]'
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
                  </div>

                  <p className="mt-4 border-t border-white/[0.06] pt-3 text-[11px] text-[#8F8F8F]">
                    Profile Evaluation Completed
                  </p>
                </div>

                <ArrowRight
                  aria-hidden="true"
                  className={`pointer-events-none absolute -right-3 top-1/2 z-10 hidden h-3.5 w-3.5 -translate-y-1/2 transition-colors lg:block ${
                    activeStage >= 3 ? 'text-[#7E9A74]' : 'text-white/25'
                  }`}
                  strokeWidth={2}
                />
              </div>

              {/* ================ STAGE 04: SHORTLIST & SHARE ================ */}
              <div className="relative flex items-stretch gap-3 md:block">
                <span
                  aria-hidden="true"
                  className={`mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold md:hidden ${
                    activeStage >= 3
                      ? 'bg-[#7E9A74] text-[#060705]'
                      : 'bg-white/[0.08] text-[#A3A3A3]'
                  }`}
                >
                  04
                </span>

                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => jumpToStage(3)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      jumpToStage(3);
                    }
                  }}
                  className={`flex h-full w-full cursor-pointer flex-col justify-between rounded-[18px] border p-4 transition-all duration-300 sm:p-5 ${
                    activeStage === 3
                      ? 'border-[#7E9A74]/45 bg-[#7E9A74]/[0.05]'
                      : 'border-white/[0.08] bg-white/[0.025] hover:border-white/[0.16]'
                  }`}
                >
                  <div className="flex flex-1 flex-col">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-medium tabular-nums text-[#A3A3A3]">
                        04 · Shortlist
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 text-[10.5px] font-medium ${
                          shortlistVisible ? 'text-[#9BB591]' : 'text-[#A3A3A3]'
                        }`}
                      >
                        <Sparkles className="h-3 w-3" strokeWidth={2} />
                        {shortlistVisible ? 'Ready' : 'Queued'}
                      </span>
                    </div>
                    <h3 className="mt-1.5 text-[15px] font-medium leading-[1.3] text-white">
                      Shortlist &amp; Share Candidates.
                    </h3>

                    {/* Shortlisted Candidate Cards */}
                    <div className="mt-4 flex flex-col gap-2.5">
                      {[CANDIDATES[0], CANDIDATES[1]].map((candidate, idx) => (
                        <div
                          key={candidate.id}
                          style={{
                            background:
                              idx === 0 ? CARD_GRADIENTS.lime : CARD_GRADIENTS.pink,
                          }}
                          className={`rounded-[14px] p-3.5 text-[#111111] transition-all duration-300 ${
                            shortlistVisible
                              ? 'translate-y-0 opacity-100'
                              : 'translate-y-1 opacity-30'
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
                  </div>

                  <p className="mt-4 border-t border-white/[0.06] pt-3 text-[11px] text-[#9BB591]">
                    Shortlist Ready to Review
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
