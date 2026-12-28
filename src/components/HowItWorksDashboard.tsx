import { useEffect, useState } from 'react';
import {
  ArrowRight,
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
  UserCheck,
} from 'lucide-react';

interface HowItWorksDashboardProps {
  onSubmitResume: () => void;
}

const ALEX_PORTRAIT_URL =
  '/src/assets/images/alex_morgan_product_designer_1798465202447.jpg';

const CYCLE_DURATION_MS = 22500;
const STAGE_2_START_MS = 7500;
const STAGE_3_START_MS = 15000;

type StageIndex = 0 | 1 | 2;

const STAGES: {
  id: StageIndex;
  num: string;
  title: string;
  subtitle: string;
  startMs: number;
}[] = [
  {
    id: 0,
    num: '01',
    title: 'Profile Submission',
    subtitle: 'Resume & portfolio intake',
    startMs: 0,
  },
  {
    id: 1,
    num: '02',
    title: 'Profile Audit',
    subtitle: 'Human craft evaluation',
    startMs: STAGE_2_START_MS,
  },
  {
    id: 2,
    num: '03',
    title: 'Opportunity Matching',
    subtitle: 'Consent-first introductions',
    startMs: STAGE_3_START_MS,
  },
];

const AUDIT_ITEMS = [
  {
    label: 'Resume Review',
    note: 'Structure & impact statements checked',
    revealAtMs: 8000,
    doneAtMs: 9000,
    finalStatus: 'Reviewed',
    isComplete: true,
  },
  {
    label: 'Portfolio Review',
    note: 'Case studies & visual craft evaluated',
    revealAtMs: 9200,
    doneAtMs: 10300,
    finalStatus: 'Reviewed',
    isComplete: true,
  },
  {
    label: 'Design Experience',
    note: '3+ yrs product scope & ownership noted',
    revealAtMs: 10400,
    doneAtMs: 11600,
    finalStatus: 'Under Review',
    isComplete: false,
  },
  {
    label: 'Skills Assessment',
    note: 'SaaS flows, Figma systems & research',
    revealAtMs: 11400,
    doneAtMs: 12500,
    finalStatus: 'Evaluated',
    isComplete: true,
  },
];

const OPPORTUNITIES = [
  {
    id: 'opp-saas',
    title: 'Product Designer',
    company: 'SaaS Platform',
    exp: '3–5 Years',
    skills: ['SaaS Design', 'Figma', 'User Flows'],
    matchedSkills: ['SaaS Design', 'Figma', 'User Flows'],
    bestMatch: true,
    fitLabel: 'Strong Alignment',
    revealAtMs: 15500,
  },
  {
    id: 'opp-digital',
    title: 'UI/UX Designer',
    company: 'Digital Products',
    exp: '2–4 Years',
    skills: ['Prototyping', 'Wireframing', 'Mobile UI'],
    matchedSkills: ['Prototyping'],
    bestMatch: false,
    fitLabel: 'Partial Match',
    revealAtMs: 16100,
  },
  {
    id: 'opp-enterprise',
    title: 'Senior Product Designer',
    company: 'Enterprise Software',
    exp: '5+ Years',
    skills: ['Design Systems', 'Strategy', 'Leadership'],
    matchedSkills: [],
    bestMatch: false,
    fitLabel: 'Seniority Gap',
    revealAtMs: 16700,
  },
];

export function HowItWorksDashboard({ onSubmitResume }: HowItWorksDashboardProps) {
  const [elapsedMs, setElapsedMs] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [prefersReduced, setPrefersReduced] = useState(false);
  const [photoError, setPhotoError] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => {
      setPrefersReduced(mq.matches);
      if (mq.matches) {
        setIsPlaying(false);
        setElapsedMs(6500);
      }
    };
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (!isPlaying || prefersReduced) return;
    const step = 100;
    const id = window.setInterval(() => {
      setElapsedMs((prev) => {
        const next = prev + step;
        return next >= CYCLE_DURATION_MS ? 0 : next;
      });
    }, step);
    return () => window.clearInterval(id);
  }, [isPlaying, prefersReduced]);

  const activeStage: StageIndex =
    elapsedMs < STAGE_2_START_MS
      ? 0
      : elapsedMs < STAGE_3_START_MS
        ? 1
        : 2;

  const jumpToStage = (stageId: StageIndex) => {
    if (prefersReduced) {
      // Jump straight to completed view of chosen stage for reduced motion
      const snapMs = stageId === 0 ? 6400 : stageId === 1 ? 13800 : 21000;
      setElapsedMs(snapMs);
      return;
    }
    setElapsedMs(STAGES[stageId].startMs + 100);
  };

  // Stage 01 timeline progress
  const resumeSlidIn = elapsedMs >= 250;
  const uploadPct = Math.min(
    100,
    Math.max(0, Math.round(((elapsedMs - 700) / 2800) * 100)),
  );
  const portfolioVisible = elapsedMs >= 3600;
  const stage1Submitted = elapsedMs >= 4500;
  const stage1Toast = elapsedMs >= 5000 && activeStage === 0;
  const profileCompletionPct = stage1Submitted
    ? 100
    : portfolioVisible
      ? 85
      : Math.max(35, Math.round(35 + uploadPct * 0.45));

  // Stage 02 timeline progress
  const auditProgressPct =
    activeStage > 1
      ? 100
      : activeStage < 1
        ? 0
        : Math.min(92, Math.max(8, Math.round(((elapsedMs - STAGE_2_START_MS) / 5600) * 92)));
  const auditReviewedLabel =
    elapsedMs >= 12600 ? 'Reviewed · Note Added' : 'Profile Under Review';
  const stage2Toast = elapsedMs >= 12800 && activeStage === 1;

  // Stage 03 timeline progress
  const candidateCentered = elapsedMs >= 15100;
  const matchLineDrawn = elapsedMs >= 17300;
  const stage3MatchToast = elapsedMs >= 17900 && activeStage === 2;
  const consentGranted = elapsedMs >= 19600;

  const cyclePct = Math.min(100, (elapsedMs / CYCLE_DURATION_MS) * 100);

  return (
    <section
      id="how-it-works"
      aria-label="How It Works for Candidates"
      className="relative scroll-mt-24 overflow-hidden border-t border-[#202020] bg-[#080808] py-20 lg:py-28"
    >
      {/* Subtle Background Depth Behind Glass Dashboard */}
      <div
        aria-hidden="true"
        className="uxd-grid-bg pointer-events-none absolute inset-0 z-0 opacity-70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[18%] top-[28%] z-0 h-[320px] w-[360px] rounded-full bg-white/[0.08] blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[18%] right-[14%] z-0 h-[300px] w-[340px] rounded-full bg-white/[0.07] blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-[1360px] px-5 sm:px-6 lg:px-8">
        {/* 2. Section Header */}
        <div className="mx-auto max-w-[740px] text-center">
          <div className="inline-flex items-center rounded-full border border-[#303030] bg-[#101010]/80 px-4 py-1.5 backdrop-blur-sm">
            <span className="text-[11.5px] font-normal uppercase tracking-[0.16em] text-[#E5E5E5]">
              How It Works for Candidates
            </span>
          </div>

          <h2 className="mt-5 text-balance text-[34px] font-medium leading-[1.08] tracking-[-0.03em] text-white sm:text-[46px] lg:text-[54px]">
            Your Design Career Starts With{' '}
            <span className="font-serif text-[1.12em] font-normal italic leading-[0.95] text-[#E5E5E5]">
              Three Simple Steps
            </span>
            .
          </h2>

          <p className="mx-auto mt-4 max-w-[580px] text-[15.5px] leading-[1.6] text-[#B8B8B8] sm:text-[17px]">
            Submit your profile, let our team review your work and get connected with
            relevant design opportunities.
          </p>
        </div>

        {/* 3. Main Dark Glassmorphic Dashboard Interface */}
        <div className="uxd-dashboard-shell mt-12 overflow-hidden rounded-[24px] lg:mt-14">
          {/* Top Dashboard Chrome Bar */}
          <div className="flex items-center justify-between gap-4 border-b border-white/[0.1] bg-white/[0.025] px-4 py-3 sm:px-6">
            <div className="flex items-center gap-3 min-w-0">
              <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-white/35" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/12" />
              </div>
              <span className="h-3.5 w-px bg-white/[0.12] shrink-0" aria-hidden="true" />
              <span className="truncate text-[12px] font-medium tracking-[0.06em] text-[#B8B8B8]">
                UXD VAULT · Candidate Workspace
              </span>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <span className="hidden text-[11.5px] text-[#858585] sm:inline">
                Interactive journey preview
              </span>
              {!prefersReduced && (
                <button
                  type="button"
                  onClick={() => setIsPlaying((p) => !p)}
                  aria-label={isPlaying ? 'Pause animation' : 'Play animation'}
                  className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full border border-white/[0.16] bg-white/[0.06] px-3 text-[11.5px] font-medium text-white transition-colors hover:bg-white/[0.12]"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="h-3 w-3" strokeWidth={1.8} />
                      <span>Pause</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3 w-3" strokeWidth={1.8} />
                      <span>Play</span>
                    </>
                  )}
                </button>
              )}
            </div>
          </div>

          {/* Subtle Cycle Timeline Bar */}
          <div className="h-[2px] w-full bg-white/[0.06]" aria-hidden="true">
            <div
              className="h-full bg-white/70 transition-[width] duration-100 ease-linear"
              style={{ width: `${cyclePct}%` }}
            />
          </div>

          {/* Dashboard Body: Sidebar + Workspace */}
          <div className="grid grid-cols-1 lg:grid-cols-[290px_1fr] xl:grid-cols-[310px_1fr]">
            {/* Left Sidebar – Candidate Journey (horizontal progress tabs on mobile) */}
            <aside className="border-b border-white/[0.1] bg-black/25 p-4 sm:p-5 lg:border-b-0 lg:border-r lg:p-6">
              <p className="mb-3.5 hidden text-[11px] font-medium uppercase tracking-[0.16em] text-[#858585] lg:block">
                Candidate Journey
              </p>

              <nav
                aria-label="Candidate journey steps"
                className="grid grid-cols-3 gap-2 lg:flex lg:flex-col lg:gap-2.5"
              >
                {STAGES.map((stage) => {
                  const isActive = activeStage === stage.id;
                  const isCompleted = activeStage > stage.id;

                  return (
                    <button
                      key={stage.id}
                      type="button"
                      onClick={() => jumpToStage(stage.id)}
                      className={`group flex cursor-pointer items-center gap-2.5 rounded-2xl border p-2.5 text-left transition-all duration-200 sm:p-3 lg:gap-3 lg:p-3.5 ${
                        isActive
                          ? 'border-white/55 bg-white/[0.09] shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]'
                          : isCompleted
                            ? 'border-white/[0.16] bg-white/[0.04] hover:border-white/[0.28]'
                            : 'border-white/[0.08] bg-transparent hover:border-white/[0.18] hover:bg-white/[0.03]'
                      }`}
                    >
                      {/* Step Icon / Checkmark */}
                      <div
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-xl border transition-colors sm:h-8 sm:w-8 ${
                          isCompleted
                            ? 'border-white bg-white text-[#080808]'
                            : isActive
                              ? 'border-white/70 bg-white/[0.12] text-white'
                              : 'border-white/[0.14] bg-white/[0.04] text-[#858585]'
                        }`}
                      >
                        {isCompleted ? (
                          <Check className="h-3.5 w-3.5" strokeWidth={2.4} />
                        ) : stage.id === 0 ? (
                          <Upload className="h-3.5 w-3.5" strokeWidth={1.65} />
                        ) : stage.id === 1 ? (
                          <FileCheck2 className="h-3.5 w-3.5" strokeWidth={1.65} />
                        ) : (
                          <Briefcase className="h-3.5 w-3.5" strokeWidth={1.65} />
                        )}
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <span
                            className={`text-[10px] font-medium tabular-nums ${
                              isActive || isCompleted ? 'text-[#E5E5E5]' : 'text-[#858585]'
                            }`}
                          >
                            {stage.num}.
                          </span>
                          <span
                            className={`hidden text-[10px] font-normal lg:inline ${
                              isCompleted
                                ? 'text-[#B8B8B8]'
                                : isActive
                                  ? 'text-white/80'
                                  : 'text-[#666666]'
                            }`}
                          >
                            {isCompleted
                              ? 'Completed'
                              : isActive
                                ? 'Active'
                                : 'Pending'}
                          </span>
                        </div>
                        <p
                          className={`truncate text-[11px] font-medium sm:text-[12.5px] lg:text-[13.5px] ${
                            isActive || isCompleted ? 'text-white' : 'text-[#858585]'
                          }`}
                        >
                          {stage.title}
                        </p>
                        <p className="hidden truncate text-[11.5px] text-[#858585] lg:mt-0.5 lg:block">
                          {stage.subtitle}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </nav>

              {/* Sidebar Candidate Summary (Desktop only) */}
              <div className="uxd-dashboard-panel mt-6 hidden rounded-2xl p-4 lg:block">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 shrink-0 overflow-hidden rounded-xl border border-white/[0.2] bg-white/[0.08]">
                    {!photoError ? (
                      <img
                        src={ALEX_PORTRAIT_URL}
                        alt="Alex Morgan — Product Designer"
                        referrerPolicy="no-referrer"
                        onError={() => setPhotoError(true)}
                        className="h-full w-full object-cover object-top grayscale"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-[11px] font-medium text-white">
                        AM
                      </div>
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-[13.5px] font-medium text-white">
                      Alex Morgan
                    </p>
                    <p className="truncate text-[11.5px] text-[#B8B8B8]">
                      Product Designer · 3+ yrs
                    </p>
                  </div>
                </div>
                <div className="mt-3.5 flex items-center justify-between border-t border-white/[0.08] pt-3 text-[11.5px]">
                  <span className="text-[#858585]">Current Status</span>
                  <span className="font-medium text-white">
                    {activeStage === 0
                      ? stage1Submitted
                        ? 'Submitted'
                        : 'Uploading'
                      : activeStage === 1
                        ? elapsedMs >= 12600
                          ? 'Reviewed'
                          : 'Under Review'
                        : consentGranted
                          ? 'Shared (Consented)'
                          : 'Match Identified'}
                  </span>
                </div>
              </div>
            </aside>

            {/* Main Dashboard Workspace */}
            <div className="relative flex min-h-[490px] flex-col justify-between p-5 sm:p-7 lg:min-h-[520px] lg:p-8">
              {/* STAGE 01: PROFILE SUBMISSION */}
              {activeStage === 0 && (
                <div className="flex flex-1 flex-col">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-4">
                    <div>
                      <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#858585]">
                        Stage 01
                      </p>
                      <h3 className="mt-0.5 text-[22px] font-medium tracking-[-0.02em] text-white sm:text-[26px]">
                        Your Profile
                      </h3>
                    </div>

                    <div
                      className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[12px] font-medium transition-all duration-300 ${
                        stage1Submitted
                          ? 'border-white/60 bg-white text-[#080808]'
                          : 'border-white/[0.16] bg-white/[0.06] text-[#E5E5E5]'
                      }`}
                    >
                      {stage1Submitted ? (
                        <Check className="h-3.5 w-3.5" strokeWidth={2.3} />
                      ) : (
                        <Clock className="h-3.5 w-3.5" strokeWidth={1.75} />
                      )}
                      <span>
                        {stage1Submitted ? 'Profile Submitted' : 'Preparing Submission'}
                      </span>
                    </div>
                  </div>

                  <div className="mt-6 grid flex-1 grid-cols-1 gap-5 md:grid-cols-[0.95fr_1.05fr]">
                    {/* Candidate Profile Card */}
                    <div className="uxd-dashboard-panel flex flex-col justify-between rounded-[20px] p-5">
                      <div>
                        <div className="flex items-center gap-4">
                          <div className="h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-white/[0.22] bg-white/[0.08]">
                            {!photoError ? (
                              <img
                                src={ALEX_PORTRAIT_URL}
                                alt="Alex Morgan"
                                referrerPolicy="no-referrer"
                                onError={() => setPhotoError(true)}
                                className="h-full w-full object-cover object-top grayscale"
                              />
                            ) : (
                              <div className="flex h-full w-full items-center justify-center text-[15px] font-semibold text-white">
                                AM
                              </div>
                            )}
                          </div>
                          <div>
                            <h4 className="text-[18px] font-semibold tracking-[-0.015em] text-white">
                              Alex Morgan
                            </h4>
                            <p className="text-[13.5px] text-[#B8B8B8]">Product Designer</p>
                            <div className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-[12px] text-[#858585]">
                              <span>3+ Years</span>
                              <span aria-hidden="true">·</span>
                              <span className="inline-flex items-center gap-1">
                                <MapPin className="h-3 w-3" strokeWidth={1.7} />
                                New York
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Profile Completion Indicator */}
                        <div className="mt-6 border-t border-white/[0.08] pt-4">
                          <div className="flex items-center justify-between text-[12px]">
                            <span className="text-[#B8B8B8]">Profile Completion</span>
                            <span className="font-medium tabular-nums text-white">
                              {profileCompletionPct}%
                            </span>
                          </div>
                          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.1]">
                            <div
                              className="h-full rounded-full bg-white transition-all duration-300"
                              style={{ width: `${profileCompletionPct}%` }}
                            />
                          </div>
                        </div>
                      </div>

                      {/* Portfolio URL Reveal */}
                      <div
                        className={`mt-5 rounded-xl border p-3.5 transition-all duration-500 ${
                          portfolioVisible
                            ? 'translate-y-0 border-white/[0.2] bg-white/[0.06] opacity-100'
                            : 'translate-y-2 border-white/[0.06] bg-transparent opacity-35'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.12em] text-[#858585]">
                          <span>Portfolio URL</span>
                          {portfolioVisible && (
                            <span className="inline-flex items-center gap-1 normal-case tracking-normal text-[#E5E5E5]">
                              <Check className="h-3 w-3" strokeWidth={2.2} />
                              Linked
                            </span>
                          )}
                        </div>
                        <div className="mt-1.5 flex items-center gap-2 text-[13.5px] font-medium text-white">
                          <Globe className="h-3.5 w-3.5 text-[#B8B8B8]" strokeWidth={1.7} />
                          <span>
                            {portfolioVisible ? 'https://alexmorgan.design' : 'Waiting for link...'}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Resume Upload Panel */}
                    <div className="uxd-dashboard-panel flex flex-col justify-between rounded-[20px] p-5">
                      <div>
                        <p className="text-[12px] font-medium text-[#E5E5E5]">
                          Resume Upload
                        </p>
                        <div className="mt-3 flex min-h-[158px] flex-col items-center justify-center rounded-2xl border border-dashed border-white/[0.2] bg-black/25 p-5 text-center">
                          <div
                            className={`w-full max-w-[300px] rounded-xl border border-white/[0.18] bg-white/[0.07] p-3.5 text-left transition-all duration-500 ${
                              resumeSlidIn
                                ? 'translate-y-0 opacity-100'
                                : 'translate-y-5 opacity-0'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-3">
                              <div className="flex items-center gap-2.5 min-w-0">
                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/[0.16] bg-white/[0.08] text-white">
                                  <FileText className="h-4 w-4" strokeWidth={1.65} />
                                </div>
                                <div className="min-w-0">
                                  <p className="truncate text-[12.5px] font-medium text-white">
                                    alex-morgan-resume.pdf
                                  </p>
                                  <p className="text-[11px] text-[#858585]">
                                    1.4 MB · PDF Document
                                  </p>
                                </div>
                              </div>
                              <span className="shrink-0 text-[12px] font-medium tabular-nums text-white">
                                {uploadPct}%
                              </span>
                            </div>

                            <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.12]">
                              <div
                                className="h-full rounded-full bg-white transition-[width] duration-150 ease-linear"
                                style={{ width: `${uploadPct}%` }}
                              />
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#858585]">
                        <span>Encrypted intake · Portfolio-first review</span>
                        <span className="tabular-nums text-[#E5E5E5]">
                          {uploadPct === 100 ? 'Ready for audit' : 'Uploading...'}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Floating Confirmation Toast */}
                  <div
                    className={`mt-5 flex items-center justify-end transition-all duration-400 ${
                      stage1Toast
                        ? 'translate-y-0 opacity-100'
                        : 'pointer-events-none translate-y-2 opacity-0'
                    }`}
                  >
                    <div className="uxd-dashboard-toast inline-flex items-center gap-3 rounded-2xl px-4 py-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-[#080808]">
                        <Check className="h-4 w-4" strokeWidth={2.4} />
                      </div>
                      <div className="text-left">
                        <p className="text-[12.5px] font-medium text-white">
                          Profile Submitted Successfully
                        </p>
                        <p className="text-[11px] text-[#B8B8B8]">
                          Resume & portfolio queued for design team audit
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* STAGE 02: PROFILE AUDIT */}
              {activeStage === 1 && (
                <div className="flex flex-1 flex-col">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-4">
                    <div>
                      <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#858585]">
                        Stage 02
                      </p>
                      <h3 className="mt-0.5 text-[22px] font-medium tracking-[-0.02em] text-white sm:text-[26px]">
                        Profile Review
                      </h3>
                    </div>

                    <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.2] bg-white/[0.07] px-3.5 py-1.5 text-[12px] font-medium text-white">
                      <Clock className="h-3.5 w-3.5" strokeWidth={1.75} />
                      <span>{auditReviewedLabel}</span>
                    </div>
                  </div>

                  {/* Audit Progress Bar */}
                  <div className="mt-5">
                    <div className="flex items-center justify-between text-[12px]">
                      <span className="text-[#B8B8B8]">Audit Evaluation Progress</span>
                      <span className="font-medium tabular-nums text-white">
                        {auditProgressPct}%
                      </span>
                    </div>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.1]">
                      <div
                        className="h-full rounded-full bg-white transition-all duration-300"
                        style={{ width: `${auditProgressPct}%` }}
                      />
                    </div>
                  </div>

                  <div className="mt-5 grid flex-1 grid-cols-1 gap-5 md:grid-cols-[1.2fr_0.8fr]">
                    {/* Sequential Audit Checklist */}
                    <div className="space-y-2.5">
                      {AUDIT_ITEMS.map((item) => {
                        const revealed = elapsedMs >= item.revealAtMs;
                        const finished = elapsedMs >= item.doneAtMs;

                        return (
                          <div
                            key={item.label}
                            className={`uxd-dashboard-panel flex items-center justify-between gap-3 rounded-2xl px-4 py-3.5 transition-all duration-400 ${
                              revealed
                                ? 'translate-y-0 opacity-100'
                                : 'translate-y-2 opacity-25'
                            }`}
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <div
                                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-colors ${
                                  finished && item.isComplete
                                    ? 'border-white bg-white text-[#080808]'
                                    : finished
                                      ? 'border-white/50 bg-white/[0.1] text-white'
                                      : 'border-white/[0.16] bg-white/[0.03] text-[#858585]'
                                }`}
                              >
                                {finished && item.isComplete ? (
                                  <Check className="h-3.5 w-3.5" strokeWidth={2.4} />
                                ) : (
                                  <Clock className="h-3.5 w-3.5" strokeWidth={1.7} />
                                )}
                              </div>
                              <div className="min-w-0">
                                <p className="truncate text-[13.5px] font-medium text-white">
                                  {item.label}
                                </p>
                                <p className="truncate text-[11.5px] text-[#858585]">
                                  {item.note}
                                </p>
                              </div>
                            </div>

                            <span
                              className={`shrink-0 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[10.5px] font-medium ${
                                finished && item.isComplete
                                  ? 'border-white/25 bg-white/[0.12] text-white'
                                  : finished
                                    ? 'border-white/20 bg-transparent text-[#E5E5E5]'
                                    : 'border-white/[0.1] bg-transparent text-[#858585]'
                              }`}
                            >
                              {finished ? item.finalStatus : 'Checking...'}
                            </span>
                          </div>
                        );
                      })}
                    </div>

                    {/* Review Activity Timeline */}
                    <div className="uxd-dashboard-panel flex flex-col justify-between rounded-[20px] p-5">
                      <div>
                        <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#858585]">
                          Review Activity
                        </p>
                        <ul className="mt-4 space-y-4">
                          {[
                            {
                              time: 'Step 1',
                              text: 'Submission received for Alex Morgan',
                              active: elapsedMs >= 7600,
                            },
                            {
                              time: 'Step 2',
                              text: 'Portfolio case studies reviewed by specialist',
                              active: elapsedMs >= 9800,
                            },
                            {
                              time: 'Step 3',
                              text: 'Product scope calibration marked Under Review',
                              active: elapsedMs >= 11500,
                            },
                            {
                              time: 'Step 4',
                              text: 'Profile notes logged — awaiting role alignment',
                              active: elapsedMs >= 12700,
                            },
                          ].map((entry) => (
                            <li
                              key={entry.time}
                              className={`flex items-start gap-3 transition-opacity duration-300 ${
                                entry.active ? 'opacity-100' : 'opacity-25'
                              }`}
                            >
                              <span
                                aria-hidden="true"
                                className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${
                                  entry.active ? 'bg-white' : 'bg-white/25'
                                }`}
                              />
                              <div>
                                <p className="text-[12.5px] leading-[1.45] text-[#E5E5E5]">
                                  {entry.text}
                                </p>
                                <p className="mt-0.5 text-[10.5px] text-[#858585]">
                                  {entry.time}
                                </p>
                              </div>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Floating Audit Notification */}
                  <div
                    className={`mt-5 flex items-center justify-end transition-all duration-400 ${
                      stage2Toast
                        ? 'translate-y-0 opacity-100'
                        : 'pointer-events-none translate-y-2 opacity-0'
                    }`}
                  >
                    <div className="uxd-dashboard-toast inline-flex items-center gap-3 rounded-2xl px-4 py-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/[0.1] text-white">
                        <UserCheck className="h-4 w-4" strokeWidth={1.8} />
                      </div>
                      <div className="text-left">
                        <p className="text-[12.5px] font-medium text-white">
                          Profile Review Completed
                        </p>
                        <p className="text-[11px] text-[#B8B8B8]">
                          Notes calibrated · Checking matching open roles
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* STAGE 03: OPPORTUNITY MATCHING */}
              {activeStage === 2 && (
                <div className="flex flex-1 flex-col">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-4">
                    <div>
                      <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#858585]">
                        Stage 03
                      </p>
                      <h3 className="mt-0.5 text-[22px] font-medium tracking-[-0.02em] text-white sm:text-[26px]">
                        Relevant Opportunities
                      </h3>
                    </div>

                    <div
                      className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[12px] font-medium transition-all duration-300 ${
                        consentGranted
                          ? 'border-white/70 bg-white text-[#080808]'
                          : 'border-white/[0.22] bg-white/[0.08] text-white'
                      }`}
                    >
                      {consentGranted ? (
                        <ShieldCheck className="h-3.5 w-3.5" strokeWidth={2} />
                      ) : (
                        <Sparkles className="h-3.5 w-3.5" strokeWidth={1.7} />
                      )}
                      <span>
                        {consentGranted
                          ? 'Consented & Profile Shared'
                          : 'Relevant Opportunity Found'}
                      </span>
                    </div>
                  </div>

                  {/* Matching Canvas */}
                  <div className="relative mt-6 grid flex-1 grid-cols-1 items-center gap-5 md:grid-cols-[0.82fr_48px_1.18fr] md:gap-0">
                    {/* Candidate Anchor Card */}
                    <div
                      className={`uxd-dashboard-panel rounded-[20px] p-5 transition-all duration-500 ${
                        candidateCentered
                          ? 'translate-y-0 border-white/40 opacity-100'
                          : 'translate-y-3 opacity-30'
                      }`}
                    >
                      <div className="flex items-center gap-3.5">
                        <div className="h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-white/[0.25] bg-white/[0.08]">
                          {!photoError ? (
                            <img
                              src={ALEX_PORTRAIT_URL}
                              alt="Alex Morgan"
                              referrerPolicy="no-referrer"
                              onError={() => setPhotoError(true)}
                              className="h-full w-full object-cover object-top grayscale"
                            />
                          ) : (
                            <div className="flex h-full w-full items-center justify-center text-[13px] font-semibold text-white">
                              AM
                            </div>
                          )}
                        </div>
                        <div className="min-w-0">
                          <h4 className="truncate text-[15px] font-semibold text-white">
                            Alex Morgan
                          </h4>
                          <p className="truncate text-[12px] text-[#B8B8B8]">
                            Product Designer · 3+ yrs
                          </p>
                        </div>
                      </div>

                      <div className="mt-4 border-t border-white/[0.08] pt-3.5">
                        <p className="text-[10.5px] font-medium uppercase tracking-[0.14em] text-[#858585]">
                          Matched Capabilities
                        </p>
                        <div className="mt-2.5 flex flex-wrap gap-1.5">
                          {['SaaS Design', 'Figma', 'User Flows', 'Prototyping'].map(
                            (skill) => {
                              const lit =
                                matchLineDrawn &&
                                ['SaaS Design', 'Figma', 'User Flows'].includes(skill);
                              return (
                                <span
                                  key={skill}
                                  className={`rounded-full border px-2.5 py-0.5 text-[10.5px] font-medium transition-all duration-300 ${
                                    lit
                                      ? 'border-white/70 bg-white text-[#080808]'
                                      : 'border-white/[0.14] bg-white/[0.08] text-[#E5E5E5]'
                                  }`}
                                >
                                  {skill}
                                </span>
                              );
                            },
                          )}
                        </div>
                      </div>

                      <div className="mt-4 flex items-center gap-2 text-[11.5px] text-[#B8B8B8]">
                        <Link2 className="h-3.5 w-3.5 text-white" strokeWidth={1.7} />
                        <span>
                          {consentGranted
                            ? 'Shared with candidate approval'
                            : 'Consent required before sharing'}
                        </span>
                      </div>
                    </div>

                    {/* Animated Connection Line (Desktop) */}
                    <div
                      aria-hidden="true"
                      className="hidden h-full items-center justify-center md:flex"
                    >
                      <svg viewBox="0 0 48 180" className="h-[180px] w-full overflow-visible">
                        <path
                          d="M0 90 C 18 90, 28 32, 48 32"
                          fill="none"
                          stroke="#FFFFFF"
                          strokeWidth="1.5"
                          strokeDasharray="90"
                          strokeDashoffset={matchLineDrawn ? 0 : 90}
                          className="transition-all duration-700 ease-out"
                        />
                        <circle
                          cx="0"
                          cy="90"
                          r="3.5"
                          fill="#FFFFFF"
                          className={`transition-opacity duration-300 ${
                            matchLineDrawn ? 'opacity-100' : 'opacity-25'
                          }`}
                        />
                        <circle
                          cx="48"
                          cy="32"
                          r="3.5"
                          fill="#FFFFFF"
                          className={`transition-opacity duration-500 ${
                            matchLineDrawn ? 'opacity-100' : 'opacity-0'
                          }`}
                        />
                      </svg>
                    </div>

                    {/* Sliding Job Opportunity Cards */}
                    <div className="space-y-3">
                      {OPPORTUNITIES.map((opp) => {
                        const visible = elapsedMs >= opp.revealAtMs;
                        const activeMatch = opp.bestMatch && matchLineDrawn;

                        return (
                          <div
                            key={opp.id}
                            className={`rounded-2xl border p-4 transition-all duration-500 ${
                              visible
                                ? 'translate-x-0 opacity-100'
                                : 'translate-x-5 opacity-0'
                            } ${
                              activeMatch
                                ? 'border-white/60 bg-white/[0.11] shadow-[inset_0_1px_0_rgba(255,255,255,0.28)]'
                                : 'border-white/[0.12] bg-white/[0.04]'
                            }`}
                          >
                            <div className="flex flex-wrap items-start justify-between gap-2">
                              <div>
                                <h4 className="text-[14px] font-semibold text-white">
                                  {opp.title}
                                </h4>
                                <p className="mt-0.5 text-[12px] text-[#B8B8B8]">
                                  {opp.company} · {opp.exp}
                                </p>
                              </div>
                              <span
                                className={`whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[10px] font-medium ${
                                  activeMatch
                                    ? 'border-white bg-white text-[#080808]'
                                    : 'border-white/[0.14] bg-white/[0.05] text-[#B8B8B8]'
                                }`}
                              >
                                {opp.fitLabel}
                              </span>
                            </div>

                            <div className="mt-2.5 flex flex-wrap gap-1.5">
                              {opp.skills.map((skill) => {
                                const highlight =
                                  matchLineDrawn && opp.matchedSkills.includes(skill);
                                return (
                                  <span
                                    key={skill}
                                    className={`rounded-full border px-2 py-0.5 text-[10px] font-medium transition-colors duration-300 ${
                                      highlight
                                        ? 'border-white/60 bg-white/[0.2] text-white'
                                        : 'border-white/[0.1] bg-white/[0.04] text-[#858585]'
                                    }`}
                                  >
                                    {skill}
                                  </span>
                                );
                              })}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Floating Opportunity / Consent Notification */}
                  <div
                    className={`mt-5 flex items-center justify-end transition-all duration-400 ${
                      stage3MatchToast
                        ? 'translate-y-0 opacity-100'
                        : 'pointer-events-none translate-y-2 opacity-0'
                    }`}
                  >
                    <div className="uxd-dashboard-toast inline-flex items-center gap-3 rounded-2xl px-4 py-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-[#080808]">
                        {consentGranted ? (
                          <Check className="h-4 w-4" strokeWidth={2.4} />
                        ) : (
                          <ShieldCheck className="h-4 w-4" strokeWidth={2} />
                        )}
                      </div>
                      <div className="text-left">
                        <p className="text-[12.5px] font-medium text-white">
                          {consentGranted
                            ? 'Consent Confirmed · Profile Shared'
                            : 'Suitable Opportunity Identified'}
                        </p>
                        <p className="text-[11px] text-[#B8B8B8]">
                          {consentGranted
                            ? 'Introduced to Product Designer role (SaaS Platform)'
                            : 'Asking Alex for consent before sharing profile'}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 7. Bottom CTA */}
        <div className="mx-auto mt-14 max-w-[680px] text-center lg:mt-16">
          <h3 className="text-balance text-[26px] font-medium leading-[1.18] tracking-[-0.025em] text-white sm:text-[34px]">
            Ready to Take the Next Step in Your{' '}
            <span className="font-serif text-[1.12em] font-normal italic text-[#E5E5E5]">
              Design Career
            </span>
            ?
          </h3>
          <p className="mx-auto mt-3.5 max-w-[540px] text-[15px] leading-[1.6] text-[#B8B8B8] sm:text-[16px]">
            Share your resume and portfolio with UXD Vault. Our team will review your
            profile and explore relevant opportunities.
          </p>
          <div className="mt-7">
            <button
              type="button"
              onClick={onSubmitResume}
              className="uxd-btn-primary group inline-flex h-[50px] cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full px-8 text-[14.5px] font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
            >
              <span>Submit Your Resume</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                strokeWidth={2}
              />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
