import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Check,
  Clock,
  FileCheck2,
  FileText,
  Globe,
  Link2,
  MapPin,
  Pause,
  Play,
  ShieldCheck,
  Sparkles,
  Upload,
} from 'lucide-react';
import { RESUME_SUBMIT_URL } from '../data/siteData';

const ALEX_PORTRAIT_URL =
  '/src/assets/images/alex_morgan_product_designer_1798465202447.jpg';

const MASCOT_GUIDES: Record<
  StageIndex,
  {
    src: string;
    alt: string;
    badge: string;
    message: string;
    cue: string;
    animClass: string;
  }
> = {
  0: {
    src: '/src/assets/images/mascot_stage_welcome_1798544554224.jpg',
    alt: 'UXD Vault guide mascot welcoming you to submit your resume and portfolio',
    badge: 'Step 01 · Guide',
    message: 'Welcome! Start by sharing your resume and portfolio link right above.',
    cue: 'Resume Submission',
    animClass: 'uxd-mascot-welcome',
  },
  1: {
    src: '/src/assets/images/mascot_stage_audit_friendly_1798544580436.jpg',
    alt: 'UXD Vault guide mascot attentively observing the profile audit process',
    badge: 'Step 02 · Reviewing',
    message: 'Observing your review — design leads evaluate each case study carefully.',
    cue: 'Audit in Progress',
    animClass: 'uxd-mascot-audit',
  },
  2: {
    src: '/src/assets/images/mascot_stage_match_1798544553811.jpg',
    alt: 'UXD Vault guide mascot smiling happily beside your matched opportunity',
    badge: 'Step 03 · Matched',
    message: 'Great fit found! Your profile is only shared after you approve.',
    cue: 'Consent First',
    animClass: 'uxd-mascot-match',
  },
};

const CYCLE_DURATION_MS = 22500;
const STAGE_2_START_MS = 7500;
const STAGE_3_START_MS = 15000;

type StageIndex = 0 | 1 | 2;
type AuditStatus = 'Reviewed' | 'Needs Improvement' | 'Pending';

const CARD_GRADIENTS = {
  blue: 'linear-gradient(145deg, #B9CCF5 0%, #DCE5F7 100%)',
  pink: 'linear-gradient(145deg, #E9C5D6 0%, #F4DCE7 100%)',
  lime: 'linear-gradient(145deg, #BDE46C 0%, #D9EDA4 100%)',
};

const STAGES: {
  id: StageIndex;
  num: string;
  title: string;
  subtitle: string;
  startMs: number;
  dotColor: string;
}[] = [
  {
    id: 0,
    num: '01',
    title: 'Profile Submission',
    subtitle: 'Resume & portfolio intake',
    startMs: 0,
    dotColor: '#B9CCF5',
  },
  {
    id: 1,
    num: '02',
    title: 'Profile Audit',
    subtitle: 'Human craft evaluation',
    startMs: STAGE_2_START_MS,
    dotColor: '#E9C5D6',
  },
  {
    id: 2,
    num: '03',
    title: 'Opportunity Matching',
    subtitle: 'Consent-first introductions',
    startMs: STAGE_3_START_MS,
    dotColor: '#BDE46C',
  },
];

const AUDIT_ITEMS: {
  label: string;
  note: string;
  revealAtMs: number;
  doneAtMs: number;
  finalStatus: AuditStatus;
}[] = [
  {
    label: 'Resume Review',
    note: 'Structure & impact statements checked',
    revealAtMs: 8000,
    doneAtMs: 9000,
    finalStatus: 'Reviewed',
  },
  {
    label: 'Portfolio Review',
    note: 'Case studies & visual craft evaluated',
    revealAtMs: 9200,
    doneAtMs: 10300,
    finalStatus: 'Reviewed',
  },
  {
    label: 'Design Experience',
    note: 'Clarify measurable outcomes on Case Study 02',
    revealAtMs: 10400,
    doneAtMs: 11600,
    finalStatus: 'Needs Improvement',
  },
  {
    label: 'Skills Assessment',
    note: 'Awaiting live systems walkthrough with reviewer',
    revealAtMs: 11700,
    doneAtMs: 12900,
    finalStatus: 'Pending',
  },
];

const REVIEW_TIMELINE = [
  { label: 'Submission received & indexed', step: 'Step 1', atMs: 8200 },
  { label: 'Case studies evaluated by design lead', step: 'Step 2', atMs: 9600 },
  { label: 'Outcome metrics note flagged', step: 'Step 3', atMs: 11000 },
  { label: 'Review notes saved for matching', step: 'Step 4', atMs: 12600 },
];

const CANDIDATE_SKILLS = ['SaaS Design', 'Figma', 'User Flows', 'Prototyping'];

function clamp01(value: number): number {
  return Math.max(0, Math.min(1, value));
}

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
        setElapsedMs(3600);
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
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.16 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isPlaying || prefersReduced) return;
    let last = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const dt = Math.min(now - last, 120);
      last = now;
      setElapsedMs((prev) => (prev + dt) % CYCLE_DURATION_MS);
      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isPlaying, prefersReduced]);

  const activeStage: StageIndex =
    elapsedMs < STAGE_2_START_MS ? 0 : elapsedMs < STAGE_3_START_MS ? 1 : 2;
  const currentStageMeta = STAGES[activeStage];
  const progressPct = clamp01(elapsedMs / CYCLE_DURATION_MS) * 100;

  // Stage 01 progress
  const stage1Local = clamp01(elapsedMs / 4800);
  const profileCompletionPct = Math.round(
    activeStage === 0 ? Math.min(100, 35 + stage1Local * 65) : 100,
  );
  const uploadPct = Math.round(
    activeStage === 0 ? Math.min(100, 20 + stage1Local * 80) : 100,
  );
  const stage1Submitted = activeStage > 0 || elapsedMs >= 4200;

  // Stage 02 progress
  const stage2Done = activeStage > 1 || elapsedMs >= 13200;

  // Sidebar status label
  const sidebarStatus =
    activeStage === 0
      ? stage1Submitted
        ? 'Submitted'
        : 'Uploading'
      : activeStage === 1
        ? stage2Done
          ? 'Reviewed'
          : 'Under Review'
        : 'Opportunity Found';

  const jumpToStage = (stage: StageIndex) => {
    setElapsedMs(STAGES[stage].startMs + 2600);
  };

  const activeMascot = MASCOT_GUIDES[activeStage];

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      aria-label="How It Works"
      className="relative scroll-mt-24 border-t border-[#202020] bg-[#080808] py-20 lg:py-28"
    >
      {/* Subtle architectural background grid */}
      <div
        aria-hidden="true"
        className="uxd-grid-bg pointer-events-none absolute inset-0 opacity-50"
      />

      <div className="relative z-10 mx-auto max-w-[1360px] px-5 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-[760px] text-center">
          <p className="text-[11.5px] font-medium uppercase tracking-[0.18em] text-[#B8B8B8]">
            How It Works
          </p>
          <h2 className="mt-3 text-balance text-[32px] font-medium leading-[1.1] tracking-[-0.03em] text-white sm:text-[44px] lg:text-[50px]">
            Your Next Opportunity Starts With{' '}
            <span className="font-serif text-[1.12em] font-normal italic text-[#E5E5E5]">
              Your Portfolio
            </span>
            .
          </h2>
          <p className="mt-4 text-[15px] leading-[1.6] text-[#B8B8B8] sm:text-[16px]">
            We don&apos;t simply forward resumes. We review your profile, evaluate your
            design work and connect you with companies that match your skills and career
            goals.
          </p>
        </div>

        {/* Main Dark Glassmorphic Workspace Frame */}
        <div className="uxd-workspace-frame relative mt-12 overflow-hidden rounded-[26px] lg:mt-14 lg:rounded-[30px]">
          {/* Top Chrome Bar */}
          <div className="relative flex items-center justify-between gap-3 border-b border-white/[0.08] bg-white/[0.025] px-4 py-3.5 sm:px-6">
            <div className="flex min-w-0 items-center gap-3">
              {/* Decorative Window Dots (hidden on tiny screens so title never truncates) */}
              <div className="hidden items-center gap-1.5 sm:flex" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
              </div>
              <span className="hidden h-4 w-px bg-white/10 sm:block" aria-hidden="true" />
              <span className="inline-flex min-w-0 items-center gap-2 whitespace-nowrap text-[12px] font-medium tracking-[0.04em] text-[#E5E5E5]">
                <span
                  className="h-2 w-2 shrink-0 rounded-full transition-colors duration-300"
                  style={{ backgroundColor: currentStageMeta.dotColor }}
                />
                <span>UXD VAULT · Workspace</span>
              </span>
            </div>

            <div className="flex shrink-0 items-center gap-3">
              <span className="hidden whitespace-nowrap text-[11.5px] text-[#A5A69F] md:inline">
                Stage {currentStageMeta.num} of 03 · {currentStageMeta.title}
              </span>
              {!prefersReduced && (
                <button
                  type="button"
                  onClick={() => setIsPlaying((prev) => !prev)}
                  className="inline-flex h-8 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border border-white/[0.14] bg-white/[0.05] px-3 text-[11.5px] font-medium text-white transition-colors hover:bg-white/[0.12]"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="h-3 w-3" strokeWidth={2} />
                      <span>Pause</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3 w-3" strokeWidth={2} />
                      <span>Play</span>
                    </>
                  )}
                </button>
              )}
            </div>

            {/* Progress Hairline */}
            <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] bg-white/[0.04]">
              <div
                className="h-full transition-[width,background-color] duration-150"
                style={{
                  width: `${progressPct}%`,
                  backgroundColor: currentStageMeta.dotColor,
                }}
              />
            </div>
          </div>

          {/* Mobile Single-Row Scrollable Stage Tabs */}
          <div className="uxd-carousel-scroll flex flex-nowrap items-center gap-2 overflow-x-auto border-b border-white/[0.07] px-4 py-3 lg:hidden">
            {STAGES.map((stage) => {
              const active = activeStage === stage.id;
              const completed = activeStage > stage.id;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => jumpToStage(stage.id)}
                  className={`inline-flex shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border px-3.5 py-2 text-[12px] font-medium transition-colors ${
                    active
                      ? 'border-white/30 bg-white/[0.1] text-white'
                      : 'border-white/[0.08] bg-white/[0.03] text-[#A5A69F]'
                  }`}
                >
                  <span
                    className={`flex h-5 w-5 items-center justify-center rounded-full text-[10px] ${
                      completed
                        ? 'bg-white text-[#111111]'
                        : active
                          ? 'bg-white/20 text-white'
                          : 'bg-white/[0.08] text-[#A5A69F]'
                    }`}
                  >
                    {completed ? <Check className="h-3 w-3" strokeWidth={2.5} /> : stage.num}
                  </span>
                  <span>{stage.title}</span>
                </button>
              );
            })}
          </div>

          {/* Main Workspace Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-[270px_1fr]">
            {/* Left Sidebar (Desktop) */}
            <aside className="hidden flex-col justify-between border-r border-white/[0.07] bg-white/[0.015] p-5 lg:flex">
              <div>
                <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#8E908A]">
                  Candidate Journey
                </p>

                <div className="mt-4 flex flex-col gap-2.5">
                  {STAGES.map((stage) => {
                    const active = activeStage === stage.id;
                    const completed = activeStage > stage.id;
                    const Icon =
                      stage.id === 0
                        ? Upload
                        : stage.id === 1
                          ? FileCheck2
                          : Briefcase;

                    return (
                      <button
                        key={stage.id}
                        type="button"
                        onClick={() => jumpToStage(stage.id)}
                        className={`flex w-full cursor-pointer items-start gap-3 rounded-[15px] border p-3 text-left transition-all ${
                          active
                            ? 'border-white/25 bg-white/[0.07]'
                            : 'border-white/[0.06] bg-white/[0.02] hover:border-white/15 hover:bg-white/[0.04]'
                        }`}
                      >
                        <span
                          className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] transition-colors ${
                            completed
                              ? 'bg-white text-[#111111]'
                              : active
                                ? 'bg-white/[0.16] text-white'
                                : 'bg-white/[0.05] text-[#8E908A]'
                          }`}
                        >
                          {completed ? (
                            <Check className="h-4 w-4" strokeWidth={2.4} />
                          ) : (
                            <Icon className="h-4 w-4" strokeWidth={1.7} />
                          )}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="flex items-center justify-between gap-2">
                            <span className="text-[10px] font-medium tabular-nums text-[#8E908A]">
                              {stage.num}
                            </span>
                            <span
                              className="h-1.5 w-1.5 rounded-full transition-opacity"
                              style={{
                                backgroundColor: stage.dotColor,
                                opacity: active ? 1 : 0.28,
                              }}
                            />
                          </span>
                          <span
                            className={`block truncate text-[12.5px] font-medium ${
                              active ? 'text-white' : 'text-[#A5A69F]'
                            }`}
                          >
                            {stage.title}
                          </span>
                          <span className="block truncate text-[10.5px] text-[#7D7F7A]">
                            {stage.subtitle}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Pinned Candidate Anchor Card */}
              <div className="mt-8 rounded-[16px] border border-white/[0.08] bg-white/[0.025] p-3.5">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 shrink-0 overflow-hidden rounded-[10px] bg-white/[0.08]">
                    <img
                      src={ALEX_PORTRAIT_URL}
                      alt="Alex Morgan"
                      className="h-full w-full object-cover object-top grayscale"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-[13px] font-medium text-white">
                      Alex Morgan
                    </p>
                    <p className="truncate text-[11px] text-[#8E908A]">
                      Product Designer · 3+ yrs
                    </p>
                  </div>
                </div>
                <div className="mt-3 flex items-center justify-between border-t border-white/[0.07] pt-2.5 text-[11px]">
                  <span className="text-[#8E908A]">Status</span>
                  <span className="inline-flex items-center gap-1.5 font-medium text-white">
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: currentStageMeta.dotColor }}
                    />
                    {sidebarStatus}
                  </span>
                </div>
              </div>
            </aside>

            {/* Right Main Stage Canvas (no simultaneous overlapping layers) */}
            <div className="min-h-[390px] p-5 sm:p-7 lg:min-h-[430px] lg:p-8">
              {/* ===================== STAGE 01: YOUR PROFILE ===================== */}
              {activeStage === 0 && (
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.07] pb-5">
                    <div>
                      <p className="text-[10.5px] font-medium uppercase tracking-[0.16em] text-[#8E908A]">
                        Stage 01 · Intake
                      </p>
                      <h3 className="mt-1 text-[22px] font-medium tracking-[-0.02em] text-white sm:text-[26px]">
                        Your Profile
                      </h3>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11.5px] font-semibold transition-colors ${
                        stage1Submitted
                          ? 'bg-white text-[#111111]'
                          : 'border border-white/[0.14] bg-white/[0.06] text-[#E5E5E5]'
                      }`}
                    >
                      <Check className="h-3.5 w-3.5" strokeWidth={2.4} />
                      {stage1Submitted ? 'Profile Submitted' : 'Submitting...'}
                    </span>
                  </div>

                  <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
                    {/* Borderless Pastel Blue Candidate Card */}
                    <div
                      style={{ background: CARD_GRADIENTS.blue }}
                      className="flex flex-col justify-between rounded-[22px] p-5 text-[#111111] shadow-[0_20px_48px_-22px_rgba(0,0,0,0.65)] sm:p-6"
                    >
                      <div className="flex items-center gap-4">
                        <div className="h-16 w-16 shrink-0 overflow-hidden rounded-[15px] bg-black/10">
                          <img
                            src={ALEX_PORTRAIT_URL}
                            alt="Alex Morgan"
                            className="h-full w-full object-cover object-top grayscale"
                          />
                        </div>
                        <div className="min-w-0">
                          <h4 className="truncate text-[18px] font-semibold tracking-[-0.015em] text-[#111111]">
                            Alex Morgan
                          </h4>
                          <p className="truncate text-[13px] font-medium text-[#2F3748]">
                            Product Designer
                          </p>
                          <p className="mt-0.5 inline-flex items-center gap-1.5 text-[11.5px] text-[#455068]">
                            <span>3+ Years</span>
                            <span>·</span>
                            <MapPin className="h-3 w-3" strokeWidth={1.8} />
                            <span>New York</span>
                          </p>
                        </div>
                      </div>

                      <div className="mt-6 border-t border-black/[0.08] pt-4">
                        <div className="flex items-center justify-between text-[11.5px] font-medium text-[#2F3748]">
                          <span>Profile Completion</span>
                          <span className="font-semibold tabular-nums text-[#111111]">
                            {profileCompletionPct}%
                          </span>
                        </div>
                        <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-black/[0.12]">
                          <div
                            className="h-full rounded-full bg-[#111111] transition-[width] duration-200"
                            style={{ width: `${profileCompletionPct}%` }}
                          />
                        </div>

                        <div className="mt-4 rounded-[14px] bg-white/70 px-3.5 py-2.5">
                          <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.12em] text-[#455068]">
                            <span>Portfolio URL</span>
                            <span className="inline-flex items-center gap-1 normal-case tracking-normal text-[#111111]">
                              <Check className="h-3 w-3" strokeWidth={2.4} />
                              Added
                            </span>
                          </div>
                          <p className="mt-1 inline-flex items-center gap-1.5 truncate text-[12.5px] font-medium text-[#111111]">
                            <Globe className="h-3.5 w-3.5 shrink-0 text-[#455068]" strokeWidth={1.8} />
                            https://alexmorgan.design
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Dark Glass Resume Upload Card */}
                    <div className="flex flex-col justify-between rounded-[22px] border border-white/[0.08] bg-white/[0.03] p-5 sm:p-6">
                      <div>
                        <p className="text-[13.5px] font-medium text-white">
                          Resume Upload
                        </p>
                        <div className="mt-4 rounded-[16px] border border-dashed border-white/[0.14] bg-white/[0.02] p-5">
                          <div className="flex items-center gap-3">
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-white/[0.08] text-[#E5E5E5]">
                              <FileText className="h-4.5 w-4.5" strokeWidth={1.7} />
                            </span>
                            <div className="min-w-0 flex-1">
                              <p className="truncate text-[13px] font-medium text-white">
                                alex-morgan-resume.pdf
                              </p>
                              <p className="text-[11px] text-[#8E908A]">
                                1.4 MB · PDF Document
                              </p>
                            </div>
                            <span className="shrink-0 text-[12px] font-semibold tabular-nums text-white">
                              {uploadPct}%
                            </span>
                          </div>
                          <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.09]">
                            <div
                              className="h-full rounded-full bg-[#B9CCF5] transition-[width] duration-200"
                              style={{ width: `${uploadPct}%` }}
                            />
                          </div>
                        </div>
                      </div>

                      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 text-[11.5px]">
                        <span className="text-[#8E908A]">
                          Private intake · Portfolio-first review
                        </span>
                        <span className="font-medium text-white">Ready for audit</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ===================== STAGE 02: PROFILE AUDIT ===================== */}
              {activeStage === 1 && (
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.07] pb-5">
                    <div>
                      <p className="text-[10.5px] font-medium uppercase tracking-[0.16em] text-[#8E908A]">
                        Stage 02 · Evaluation
                      </p>
                      <h3 className="mt-1 text-[22px] font-medium tracking-[-0.02em] text-white sm:text-[26px]">
                        Profile Audit
                      </h3>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11.5px] font-semibold ${
                        stage2Done
                          ? 'bg-[#E9C5D6] text-[#111111]'
                          : 'border border-white/[0.14] bg-white/[0.06] text-[#E5E5E5]'
                      }`}
                    >
                      <ShieldCheck className="h-3.5 w-3.5" strokeWidth={2.2} />
                      {stage2Done ? 'Audit Completed' : 'Evaluating Craft'}
                    </span>
                  </div>

                  <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-[1.15fr_0.85fr]">
                    {/* Dark Glass Audit Checklist Rows */}
                    <div className="flex flex-col gap-3">
                      {AUDIT_ITEMS.map((item) => {
                        const revealed = elapsedMs >= item.revealAtMs;
                        const finished = elapsedMs >= item.doneAtMs;
                        const statusLabel = finished ? item.finalStatus : 'Checking...';
                        const isNeedsWork =
                          finished && item.finalStatus === 'Needs Improvement';
                        const isReviewed = finished && item.finalStatus === 'Reviewed';

                        return (
                          <div
                            key={item.label}
                            className={`flex items-center justify-between gap-3 rounded-[16px] border px-4 py-3.5 transition-all duration-300 ${
                              revealed
                                ? 'border-white/[0.12] bg-white/[0.045] opacity-100'
                                : 'border-white/[0.06] bg-white/[0.02] opacity-55'
                            }`}
                          >
                            <div className="flex min-w-0 items-center gap-3">
                              <span
                                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                                  isReviewed
                                    ? 'bg-white text-[#111111]'
                                    : isNeedsWork
                                      ? 'bg-[#E9C5D6]/25 text-[#E9C5D6]'
                                      : 'bg-white/[0.07] text-[#8E908A]'
                                }`}
                              >
                                {isReviewed ? (
                                  <Check className="h-4 w-4" strokeWidth={2.4} />
                                ) : isNeedsWork ? (
                                  <AlertCircle className="h-4 w-4" strokeWidth={2} />
                                ) : (
                                  <Clock className="h-4 w-4" strokeWidth={1.8} />
                                )}
                              </span>
                              <div className="min-w-0">
                                <p className="truncate text-[13px] font-medium text-white">
                                  {item.label}
                                </p>
                                <p className="truncate text-[11px] text-[#8E908A]">
                                  {item.note}
                                </p>
                              </div>
                            </div>

                            <span
                              className={`shrink-0 rounded-full px-2.5 py-1 text-[10.5px] font-medium ${
                                isReviewed
                                  ? 'bg-white/[0.12] text-white'
                                  : isNeedsWork
                                    ? 'bg-[#E9C5D6]/20 text-[#F4DCE7]'
                                    : 'bg-white/[0.05] text-[#8E908A]'
                              }`}
                            >
                              {statusLabel}
                            </span>
                          </div>
                        );
                      })}
                    </div>

                    {/* Borderless Pastel Pink Review Timeline Card */}
                    <div
                      style={{ background: CARD_GRADIENTS.pink }}
                      className="flex flex-col justify-between rounded-[22px] p-5 text-[#111111] shadow-[0_20px_48px_-22px_rgba(0,0,0,0.65)] sm:p-6"
                    >
                      <div>
                        <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#5C4450]">
                          Review Notes
                        </p>
                        <ul className="mt-4 space-y-4">
                          {REVIEW_TIMELINE.map((step) => {
                            const active = elapsedMs >= step.atMs;
                            return (
                              <li
                                key={step.step}
                                className={`flex items-start gap-3 transition-opacity duration-300 ${
                                  active ? 'opacity-100' : 'opacity-45'
                                }`}
                              >
                                <span
                                  className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${
                                    active ? 'bg-[#111111]' : 'bg-[#111111]/35'
                                  }`}
                                />
                                <div>
                                  <p className="text-[12.5px] font-semibold leading-[1.35] text-[#111111]">
                                    {step.label}
                                  </p>
                                  <p className="text-[11px] font-medium text-[#5C4450]">
                                    {step.step}
                                  </p>
                                </div>
                              </li>
                            );
                          })}
                        </ul>
                      </div>

                      <p className="mt-6 border-t border-black/[0.08] pt-3.5 text-[11px] font-medium text-[#4A3640]">
                        Every profile is reviewed by design specialists before shortlisting.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* ===================== STAGE 03: RELEVANT OPPORTUNITIES ===================== */}
              {activeStage === 2 && (
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.07] pb-5">
                    <div>
                      <p className="text-[10.5px] font-medium uppercase tracking-[0.16em] text-[#8E908A]">
                        Stage 03 · Alignment
                      </p>
                      <h3 className="mt-1 text-[22px] font-medium tracking-[-0.02em] text-white sm:text-[26px]">
                        Relevant Opportunities
                      </h3>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#BDE46C]/15 px-3.5 py-1.5 text-[11.5px] font-medium text-[#D9EDA4]">
                      <Sparkles className="h-3.5 w-3.5" strokeWidth={2} />
                      Relevant Opportunity Found
                    </span>
                  </div>

                  <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
                    {/* Borderless Pastel Blue Candidate Anchor Card */}
                    <div
                      style={{ background: CARD_GRADIENTS.blue }}
                      className="flex flex-col justify-between rounded-[22px] p-5 text-[#111111] shadow-[0_20px_48px_-22px_rgba(0,0,0,0.65)] sm:p-6"
                    >
                      <div className="flex items-center gap-3.5">
                        <div className="h-14 w-14 shrink-0 overflow-hidden rounded-[13px] bg-black/10">
                          <img
                            src={ALEX_PORTRAIT_URL}
                            alt="Alex Morgan"
                            className="h-full w-full object-cover object-top grayscale"
                          />
                        </div>
                        <div className="min-w-0">
                          <h4 className="truncate text-[17px] font-semibold text-[#111111]">
                            Alex Morgan
                          </h4>
                          <p className="truncate text-[12.5px] font-medium text-[#2F3748]">
                            Product Designer · 3+ yrs
                          </p>
                        </div>
                      </div>

                      <div className="mt-5 border-t border-black/[0.08] pt-4">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#455068]">
                          Candidate Skills
                        </p>
                        <div className="mt-2.5 flex flex-wrap gap-1.5">
                          {CANDIDATE_SKILLS.map((skill) => (
                            <span
                              key={skill}
                              className="rounded-full bg-white/75 px-3 py-1 text-[11px] font-medium text-[#111111]"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>

                      <p className="mt-5 inline-flex items-center gap-1.5 text-[11.5px] font-medium text-[#2F3748]">
                        <Link2 className="h-3.5 w-3.5 shrink-0" strokeWidth={1.9} />
                        Consent required before sharing
                      </p>
                    </div>

                    {/* Borderless Pastel Lime Matched Role Card */}
                    <div
                      style={{ background: CARD_GRADIENTS.lime }}
                      className="flex flex-col justify-between rounded-[22px] p-5 text-[#111111] shadow-[0_20px_48px_-22px_rgba(0,0,0,0.65)] sm:p-6"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#354418]">
                              Sample Role Match
                            </p>
                            <h4 className="mt-1 text-[17px] font-semibold text-[#111111]">
                              Product Designer
                            </h4>
                            <p className="text-[12.5px] font-medium text-[#354418]">
                              B2B SaaS Product Team · Illustrative
                            </p>
                          </div>
                          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#111111] px-2.5 py-1 text-[10px] font-medium text-white">
                            <Check className="h-3 w-3 text-[#BDE46C]" strokeWidth={2.5} />
                            Strong Fit
                          </span>
                        </div>

                        <div className="mt-4 space-y-2 rounded-[14px] bg-white/65 p-3.5 text-[12px]">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[#354418]">Experience Fit</span>
                            <span className="font-semibold text-[#111111]">3–5 Years</span>
                          </div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[#354418]">Location</span>
                            <span className="font-semibold text-[#111111]">Hybrid / Remote</span>
                          </div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[#354418]">Next Step</span>
                            <span className="font-semibold text-[#111111]">Consent Request</span>
                          </div>
                        </div>
                      </div>

                      <div className="mt-5 flex items-center justify-between gap-2 border-t border-black/[0.08] pt-3.5 text-[11.5px] font-medium text-[#2A3712]">
                        <span>Awaiting candidate approval</span>
                        <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ===================== UXD VAULT MASCOT GUIDE (HOW IT WORKS ONLY) ===================== */}
              <div
                className={`mt-6 flex flex-col items-start justify-between gap-4 rounded-[20px] border border-white/[0.08] bg-[#0B0B0B]/85 px-4 py-3.5 transition-all duration-700 ease-out sm:flex-row sm:items-center sm:px-5 sm:py-4 ${
                  inView || prefersReduced
                    ? 'translate-y-0 opacity-100'
                    : 'translate-y-4 opacity-0'
                }`}
              >
                <div className="flex min-w-0 items-center gap-4">
                  {/* Seamless Pure-Black 3D Mascot Stage */}
                  <div className="relative h-16 w-16 shrink-0 sm:h-[74px] sm:w-[74px]">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-1 rounded-full opacity-25 blur-xl transition-colors duration-500"
                      style={{ backgroundColor: currentStageMeta.dotColor }}
                    />
                    <div className="relative h-full w-full overflow-hidden rounded-[16px] bg-black">
                      {([0, 1, 2] as StageIndex[]).map((stageId) => {
                        const mascot = MASCOT_GUIDES[stageId];
                        const isActive = activeStage === stageId;
                        return (
                          <img
                            key={stageId}
                            src={mascot.src}
                            alt={isActive ? mascot.alt : ''}
                            aria-hidden={!isActive}
                            className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-500 ${
                              isActive
                                ? `opacity-100 ${mascot.animClass}`
                                : 'pointer-events-none opacity-0'
                            }`}
                          />
                        );
                      })}
                    </div>
                  </div>

                  {/* Guide Copy */}
                  <div className="min-w-0">
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.16em] text-[#A5A69F]">
                      <span
                        className="h-1.5 w-1.5 rounded-full transition-colors duration-300"
                        style={{ backgroundColor: currentStageMeta.dotColor }}
                      />
                      {activeMascot.badge}
                    </span>
                    <p className="mt-1 text-[13px] font-medium leading-[1.45] text-[#F6F8F1] sm:text-[13.5px]">
                      {activeMascot.message}
                    </p>
                  </div>
                </div>

                {/* Subtle Directional Cue to Current Stage */}
                <span className="inline-flex shrink-0 items-center gap-1.5 self-end whitespace-nowrap rounded-full border border-white/[0.1] bg-white/[0.04] px-3 py-1.5 text-[11px] font-medium text-[#E5E5E5] sm:self-center">
                  <span>{activeMascot.cue}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#A5A69F]" strokeWidth={1.9} />
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA Strip */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-[20px] border border-white/[0.08] bg-[#101010] px-6 py-5 sm:flex-row">
          <p className="text-center text-[13.5px] text-[#B8B8B8] sm:text-left">
            Illustrative workflow preview using sample candidate data. Ready to share
            your portfolio?
          </p>
          <a
            href={RESUME_SUBMIT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="uxd-btn-primary inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-5 py-2.5 text-[13px] font-semibold"
          >
            <span>Submit Your Resume</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
          </a>
        </div>
      </div>
    </section>
  );
}
