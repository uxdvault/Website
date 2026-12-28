import { useEffect, useState } from 'react';
import {
  AlertCircle,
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
type AuditStatus = 'Reviewed' | 'Needs Improvement' | 'Pending';

const CARD_GRADIENTS = {
  blue: 'linear-gradient(145deg, #B9CCF5 0%, #DCE5F7 100%)',
  pink: 'linear-gradient(145deg, #E9C5D6 0%, #F4DCE7 100%)',
  lime: 'linear-gradient(145deg, #BDE46C 0%, #D9EDA4 100%)',
  peach: 'linear-gradient(145deg, #F5C5A7 0%, #F9DFCB 100%)',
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
    revealAtMs: 11400,
    doneAtMs: 12500,
    finalStatus: 'Pending',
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
    fitLabel: 'Relevant Opportunity',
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
    fitLabel: 'Partial Overlap',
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

  const currentStage = STAGES[activeStage];

  const jumpToStage = (stageId: StageIndex) => {
    if (prefersReduced) {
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
        : Math.min(82, Math.max(10, Math.round(((elapsedMs - STAGE_2_START_MS) / 5600) * 82)));
  const auditReviewedLabel =
    elapsedMs >= 12600 ? 'Review Notes Added' : 'Profile Under Review';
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
      aria-label="How It Works"
      className="relative scroll-mt-24 overflow-hidden border-t border-[#1F1F1F] bg-[#080808] py-20 lg:py-28"
    >
      {/* Pure Black Background with Subtle Monochrome Grid */}
      <div
        aria-hidden="true"
        className="uxd-grid-bg pointer-events-none absolute inset-0 z-0 opacity-65"
      />

      <div className="relative z-10 mx-auto max-w-[1360px] px-5 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-[740px] text-center">
          <p className="text-[11.5px] font-medium uppercase tracking-[0.2em] text-[#B8B8B8]">
            How It Works
          </p>

          <h2 className="mt-4 text-balance text-[34px] font-medium leading-[1.08] tracking-[-0.03em] text-white sm:text-[46px] lg:text-[54px]">
            Your Journey to the Right{' '}
            <span className="font-serif text-[1.12em] font-normal italic leading-[0.95] text-[#E5E5E5]">
              Design Opportunity
            </span>
            .
          </h2>

          <p className="mx-auto mt-4 max-w-[600px] text-[15px] leading-[1.65] text-[#B8B8B8] sm:text-[16.5px]">
            From submitting your profile to getting connected with relevant companies, UXD
            Vault makes your design career journey simple and structured.
          </p>
        </div>

        {/* Main Dark Glassmorphic UXD Workspace Frame */}
        <div className="uxd-workspace-frame mt-12 overflow-hidden rounded-[26px] lg:mt-14 lg:rounded-[28px]">
          {/* Realistic Dark Window Chrome Bar */}
          <div className="flex items-center justify-between gap-4 border-b border-white/[0.1] bg-white/[0.025] px-4 py-3 sm:px-6">
            <div className="flex min-w-0 items-center gap-3">
              <div className="hidden shrink-0 items-center gap-1.5 sm:flex" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-white/35" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/12" />
              </div>
              <span className="hidden h-3.5 w-px shrink-0 bg-white/[0.12] sm:block" aria-hidden="true" />
              <div className="flex min-w-0 items-center gap-2">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 shrink-0 rounded-full transition-colors duration-500"
                  style={{ backgroundColor: currentStage.dotColor }}
                />
                <span className="whitespace-nowrap text-[12px] font-medium tracking-[0.06em] text-[#D8D8D8]">
                  UXD VAULT · Workspace
                </span>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-3">
              <span className="hidden text-[11.5px] text-[#8E8E8E] sm:inline">
                Stage {currentStage.num} of 03 · {currentStage.title}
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
                      <Pause className="h-3 w-3" strokeWidth={1.85} />
                      <span>Pause</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3 w-3" strokeWidth={1.85} />
                      <span>Play</span>
                    </>
                  )}
                </button>
              )}
            </div>
          </div>

          {/* Subtle Cycle Progress Bar */}
          <div className="h-[2px] w-full bg-white/[0.06]" aria-hidden="true">
            <div
              className="h-full transition-[width] duration-100 ease-linear"
              style={{ width: `${cyclePct}%`, backgroundColor: currentStage.dotColor }}
            />
          </div>

          {/* Dashboard Body: Dark Sidebar + Dark Main Workspace (Only Cards Have Pastel Gradients) */}
          <div className="grid grid-cols-1 lg:grid-cols-[276px_1fr] xl:grid-cols-[300px_1fr]">
            {/* Left Sidebar – Dark Monochrome Three-Step Navigation */}
            <aside className="flex flex-col justify-between border-b border-white/[0.1] bg-black/30 p-3.5 sm:p-5 lg:border-b-0 lg:border-r lg:p-6">
              <div>
                <p className="mb-3.5 hidden text-[10.5px] font-medium uppercase tracking-[0.18em] text-[#8E8E8E] lg:block">
                  Candidate Journey
                </p>

                <nav
                  aria-label="UXD Workspace stages"
                  className="uxd-carousel-scroll flex flex-nowrap gap-2 overflow-x-auto pb-0.5 lg:flex-col lg:gap-2.5 lg:overflow-visible lg:pb-0"
                >
                  {STAGES.map((stage) => {
                    const isActive = activeStage === stage.id;
                    const isCompleted = activeStage > stage.id;

                    return (
                      <button
                        key={stage.id}
                        type="button"
                        onClick={() => jumpToStage(stage.id)}
                        className={`group flex shrink-0 cursor-pointer items-center gap-2.5 rounded-[16px] border px-3.5 py-2.5 text-left transition-all duration-200 sm:p-3 lg:w-full lg:rounded-[18px] lg:p-3.5 ${
                          isActive
                            ? 'border-white/45 bg-white/[0.09] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]'
                            : isCompleted
                              ? 'border-white/[0.18] bg-white/[0.04] text-white hover:border-white/[0.3]'
                              : 'border-white/[0.08] bg-transparent text-[#8E8E8E] hover:border-white/[0.18] hover:bg-white/[0.03]'
                        }`}
                      >
                        <div
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-[10px] border transition-colors sm:h-8 sm:w-8 ${
                            isCompleted
                              ? 'border-white bg-white text-[#080808]'
                              : isActive
                                ? 'border-white/60 bg-white/[0.12] text-white'
                                : 'border-white/[0.14] bg-white/[0.04] text-[#8E8E8E]'
                          }`}
                        >
                          {isCompleted ? (
                            <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                          ) : stage.id === 0 ? (
                            <Upload className="h-3.5 w-3.5" strokeWidth={1.7} />
                          ) : stage.id === 1 ? (
                            <FileCheck2 className="h-3.5 w-3.5" strokeWidth={1.7} />
                          ) : (
                            <Briefcase className="h-3.5 w-3.5" strokeWidth={1.7} />
                          )}
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-1">
                            <span
                              className={`text-[10px] font-medium tabular-nums ${
                                isActive || isCompleted ? 'text-[#E5E5E5]' : 'text-[#737373]'
                              }`}
                            >
                              {stage.num}
                            </span>
                            <span
                              className="hidden h-1.5 w-1.5 rounded-full lg:inline-block"
                              style={{
                                backgroundColor: isActive || isCompleted ? stage.dotColor : 'rgba(255,255,255,0.16)',
                              }}
                              aria-hidden="true"
                            />
                          </div>
                          <p
                            className={`whitespace-nowrap text-[12px] font-medium leading-tight sm:text-[12.5px] lg:text-[13px] ${
                              isActive || isCompleted ? 'text-white' : 'text-[#8E8E8E]'
                            }`}
                          >
                            {stage.title}
                          </p>
                          <p className="hidden truncate text-[11px] text-[#7A7A7A] lg:mt-0.5 lg:block">
                            {stage.subtitle}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </nav>
              </div>

              {/* Compact Dark Candidate Summary (Desktop only) */}
              <div className="mt-6 hidden rounded-[18px] border border-white/[0.12] bg-white/[0.04] p-4 lg:block">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 shrink-0 overflow-hidden rounded-[12px] border border-white/[0.2] bg-white/10">
                    {!photoError ? (
                      <img
                        src={ALEX_PORTRAIT_URL}
                        alt="Alex Morgan — Product Designer"
                        referrerPolicy="no-referrer"
                        onError={() => setPhotoError(true)}
                        className="h-full w-full object-cover object-top"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-[11px] font-semibold text-white">
                        AM
                      </div>
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-[13.5px] font-semibold text-white">
                      Alex Morgan
                    </p>
                    <p className="truncate text-[11.5px] text-[#A3A3A3]">
                      Product Designer · 3+ yrs
                    </p>
                  </div>
                </div>

                <div className="mt-3.5 flex items-center justify-between border-t border-white/[0.08] pt-3 text-[11px]">
                  <span className="text-[#8E8E8E]">Status</span>
                  <span className="inline-flex items-center gap-1.5 font-medium text-white">
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: currentStage.dotColor }}
                      aria-hidden="true"
                    />
                    {activeStage === 0
                      ? stage1Submitted
                        ? 'Profile Submitted'
                        : 'Uploading'
                      : activeStage === 1
                        ? elapsedMs >= 12600
                          ? 'Review Logged'
                          : 'Under Review'
                        : consentGranted
                          ? 'Shared (Consented)'
                          : 'Opportunity Found'}
                  </span>
                </div>
              </div>
            </aside>

            {/* Main Dark Glassmorphic Workspace — Only Individual Cards Use Pastel Gradients */}
            <div className="relative flex min-h-[500px] flex-col justify-between bg-[#0E0E0E]/60 p-5 sm:p-7 lg:min-h-[530px] lg:p-8">
              {/* =========================================================
                  STAGE 01 – PROFILE SUBMISSION
                  Dark workspace · Soft Blue Candidate Card · Soft Peach Toast
                 ========================================================= */}
              {activeStage === 0 && (
                <div className="flex flex-1 flex-col">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.09] pb-4">
                    <div>
                      <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#8E8E8E]">
                        Stage 01 · Intake
                      </p>
                      <h3 className="mt-0.5 text-[22px] font-medium tracking-[-0.025em] text-white sm:text-[26px]">
                        Your Profile
                      </h3>
                    </div>

                    <div
                      className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[12px] font-medium transition-all duration-300 ${
                        stage1Submitted
                          ? 'border-white/70 bg-white text-[#080808]'
                          : 'border-white/[0.16] bg-white/[0.06] text-[#E5E5E5]'
                      }`}
                    >
                      {stage1Submitted ? (
                        <Check className="h-3.5 w-3.5" strokeWidth={2.4} />
                      ) : (
                        <Clock className="h-3.5 w-3.5" strokeWidth={1.8} />
                      )}
                      <span>
                        {stage1Submitted ? 'Profile Submitted' : 'Preparing Submission'}
                      </span>
                    </div>
                  </div>

                  <div className="mt-6 grid flex-1 grid-cols-1 gap-5 md:grid-cols-[0.94fr_1.06fr]">
                    {/* Candidate Card — SOFT BLUE GRADIENT ONLY ON THE CARD */}
                    <div
                      className="flex flex-col justify-between rounded-[22px] border border-white/65 p-5 shadow-[0_22px_50px_-24px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.75)]"
                      style={{ backgroundImage: CARD_GRADIENTS.blue }}
                    >
                      <div>
                        <div className="flex items-center gap-4">
                          <div className="h-16 w-16 shrink-0 overflow-hidden rounded-[16px] border border-white/80 bg-white/50 shadow-sm">
                            {!photoError ? (
                              <img
                                src={ALEX_PORTRAIT_URL}
                                alt="Alex Morgan"
                                referrerPolicy="no-referrer"
                                onError={() => setPhotoError(true)}
                                className="h-full w-full object-cover object-top"
                              />
                            ) : (
                              <div className="flex h-full w-full items-center justify-center text-[15px] font-semibold text-[#141715]">
                                AM
                              </div>
                            )}
                          </div>
                          <div className="min-w-0">
                            <h4 className="truncate text-[18px] font-semibold tracking-[-0.02em] text-[#141715]">
                              Alex Morgan
                            </h4>
                            <p className="text-[13.5px] font-medium text-[#2E3646]">
                              Product Designer
                            </p>
                            <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[12px] text-[#495367]">
                              <span>3+ Years</span>
                              <span aria-hidden="true">·</span>
                              <span className="inline-flex items-center gap-1">
                                <MapPin className="h-3 w-3" strokeWidth={1.85} />
                                New York
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="mt-6 border-t border-[#141715]/12 pt-4">
                          <div className="flex items-center justify-between text-[12px]">
                            <span className="font-medium text-[#2E3646]">
                              Profile Completion
                            </span>
                            <span className="font-semibold tabular-nums text-[#141715]">
                              {profileCompletionPct}%
                            </span>
                          </div>
                          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#141715]/12">
                            <div
                              className="h-full rounded-full bg-[#141715] transition-all duration-300"
                              style={{ width: `${profileCompletionPct}%` }}
                            />
                          </div>
                        </div>
                      </div>

                      <div
                        className={`mt-5 rounded-[14px] border p-3.5 transition-all duration-500 ${
                          portfolioVisible
                            ? 'translate-y-0 border-white/80 bg-white/60 opacity-100'
                            : 'translate-y-2 border-white/40 bg-white/25 opacity-60'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#495367]">
                          <span>Portfolio URL</span>
                          {portfolioVisible && (
                            <span className="inline-flex items-center gap-1 normal-case tracking-normal text-[#141715]">
                              <Check className="h-3 w-3" strokeWidth={2.4} />
                              Added
                            </span>
                          )}
                        </div>
                        <div className="mt-1.5 flex items-center gap-2 text-[13.5px] font-medium text-[#141715]">
                          <Globe className="h-3.5 w-3.5 shrink-0 text-[#3E4960]" strokeWidth={1.85} />
                          <span className="truncate">
                            {portfolioVisible
                              ? 'https://alexmorgan.design'
                              : 'Waiting for portfolio link…'}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Dark Glass Resume Upload Panel */}
                    <div className="uxd-dashboard-panel flex flex-col justify-between rounded-[22px] p-5">
                      <div>
                        <p className="text-[12.5px] font-medium text-[#E5E5E5]">
                          Resume Upload
                        </p>
                        <div className="mt-3 flex min-h-[168px] flex-col items-center justify-center rounded-[16px] border border-dashed border-white/[0.2] bg-black/30 p-4 text-center">
                          <div
                            className={`w-full max-w-[310px] rounded-[14px] border border-white/[0.2] bg-white/[0.08] p-3.5 text-left backdrop-blur-md transition-all duration-500 ${
                              resumeSlidIn
                                ? 'translate-y-0 opacity-100'
                                : 'translate-y-6 opacity-0'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-3">
                              <div className="flex min-w-0 items-center gap-2.5">
                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] border border-white/[0.16] bg-white/[0.1] text-white">
                                  <FileText className="h-4 w-4" strokeWidth={1.7} />
                                </div>
                                <div className="min-w-0">
                                  <p className="truncate text-[12.5px] font-medium text-white">
                                    alex-morgan-resume.pdf
                                  </p>
                                  <p className="text-[11px] text-[#9A9A9A]">
                                    1.4 MB · PDF Document
                                  </p>
                                </div>
                              </div>
                              <span className="shrink-0 text-[12px] font-semibold tabular-nums text-white">
                                {uploadPct}%
                              </span>
                            </div>

                            <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.12]">
                              <div
                                className="h-full rounded-full bg-[#B9CCF5] transition-[width] duration-150 ease-linear"
                                style={{ width: `${uploadPct}%` }}
                              />
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#8E8E8E]">
                        <span>Private intake · Portfolio-first review</span>
                        <span className="font-medium tabular-nums text-[#E5E5E5]">
                          {uploadPct === 100 ? 'Ready for audit' : 'Uploading…'}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Floating Peach Notification Card */}
                  <div
                    className={`mt-5 flex items-center justify-end transition-all duration-500 ${
                      stage1Toast
                        ? 'translate-y-0 opacity-100'
                        : 'pointer-events-none translate-y-2 opacity-0'
                    }`}
                  >
                    <div className="uxd-toast-peach uxd-float-subtle inline-flex items-center gap-3 rounded-[16px] px-4 py-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#141715] text-white">
                        <Check className="h-4 w-4" strokeWidth={2.4} />
                      </div>
                      <div className="text-left">
                        <p className="text-[12.5px] font-semibold text-[#1E1A17]">
                          Profile Submitted Successfully
                        </p>
                        <p className="text-[11px] text-[#4C3E34]">
                          Resume & portfolio queued for team review
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* =========================================================
                  STAGE 02 – PROFILE AUDIT
                  Dark workspace · Soft Pink Summary Card · Soft Peach Toast
                 ========================================================= */}
              {activeStage === 1 && (
                <div className="flex flex-1 flex-col">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.09] pb-4">
                    <div>
                      <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#8E8E8E]">
                        Stage 02 · Evaluation
                      </p>
                      <h3 className="mt-0.5 text-[22px] font-medium tracking-[-0.025em] text-white sm:text-[26px]">
                        Profile Review
                      </h3>
                    </div>

                    <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.18] bg-white/[0.06] px-3.5 py-1.5 text-[12px] font-medium text-white">
                      <Clock className="h-3.5 w-3.5 text-[#E9C5D6]" strokeWidth={1.85} />
                      <span>{auditReviewedLabel}</span>
                    </div>
                  </div>

                  {/* Review Progress Bar */}
                  <div className="mt-5">
                    <div className="flex items-center justify-between text-[12px]">
                      <span className="text-[#B8B8B8]">Audit Evaluation Progress</span>
                      <span className="font-semibold tabular-nums text-white">
                        {auditProgressPct}%
                      </span>
                    </div>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.1]">
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{
                          width: `${auditProgressPct}%`,
                          backgroundImage: 'linear-gradient(90deg, #E9C5D6 0%, #F4DCE7 100%)',
                        }}
                      />
                    </div>
                  </div>

                  <div className="mt-5 grid flex-1 grid-cols-1 gap-5 md:grid-cols-[1.2fr_0.8fr]">
                    {/* Dark Glass Sequential Audit Checklist */}
                    <div className="space-y-2.5">
                      {AUDIT_ITEMS.map((item) => {
                        const revealed = elapsedMs >= item.revealAtMs;
                        const finished = elapsedMs >= item.doneAtMs;
                        const isReviewed = finished && item.finalStatus === 'Reviewed';
                        const isNeedsImprovement =
                          finished && item.finalStatus === 'Needs Improvement';

                        return (
                          <div
                            key={item.label}
                            className={`uxd-dashboard-panel flex items-center justify-between gap-3 rounded-[16px] px-4 py-3.5 transition-all duration-500 ${
                              revealed
                                ? 'translate-y-0 opacity-100'
                                : 'translate-y-2 opacity-25'
                            }`}
                          >
                            <div className="flex min-w-0 items-center gap-3">
                              <div
                                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-colors ${
                                  isReviewed
                                    ? 'border-[#E9C5D6] bg-[#E9C5D6] text-[#1A1418]'
                                    : isNeedsImprovement
                                      ? 'border-[#F5C5A7] bg-[#F5C5A7] text-[#2A1910]'
                                      : 'border-white/[0.16] bg-white/[0.04] text-[#8E8E8E]'
                                }`}
                              >
                                {isReviewed ? (
                                  <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                                ) : isNeedsImprovement ? (
                                  <AlertCircle className="h-3.5 w-3.5" strokeWidth={2} />
                                ) : (
                                  <Clock className="h-3.5 w-3.5" strokeWidth={1.8} />
                                )}
                              </div>
                              <div className="min-w-0">
                                <p className="truncate text-[13.5px] font-medium text-white">
                                  {item.label}
                                </p>
                                <p className="truncate text-[11.5px] text-[#9A9A9A]">
                                  {item.note}
                                </p>
                              </div>
                            </div>

                            <span
                              className={`shrink-0 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[10.5px] font-semibold ${
                                isReviewed
                                  ? 'border-[#E9C5D6]/40 bg-[#E9C5D6]/15 text-[#F4DCE7]'
                                  : isNeedsImprovement
                                    ? 'border-[#F5C5A7]/45 bg-[#F5C5A7]/15 text-[#F9DFCB]'
                                    : 'border-white/[0.14] bg-white/[0.04] text-[#B8B8B8]'
                              }`}
                            >
                              {finished ? item.finalStatus : 'Checking…'}
                            </span>
                          </div>
                        );
                      })}
                    </div>

                    {/* Audit Activity Summary Card — SOFT PINK GRADIENT ONLY ON THE CARD */}
                    <div
                      className="flex flex-col justify-between rounded-[22px] border border-white/65 p-5 shadow-[0_22px_50px_-24px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.75)]"
                      style={{ backgroundImage: CARD_GRADIENTS.pink }}
                    >
                      <div>
                        <div className="flex items-center gap-3 border-b border-[#1A1418]/12 pb-3.5">
                          <div className="h-10 w-10 shrink-0 overflow-hidden rounded-[12px] border border-white/80 shadow-sm">
                            {!photoError ? (
                              <img
                                src={ALEX_PORTRAIT_URL}
                                alt="Alex Morgan"
                                referrerPolicy="no-referrer"
                                onError={() => setPhotoError(true)}
                                className="h-full w-full object-cover object-top"
                              />
                            ) : (
                              <div className="flex h-full w-full items-center justify-center bg-white/60 text-[11px] font-semibold text-[#1A1418]">
                                AM
                              </div>
                            )}
                          </div>
                          <div className="min-w-0">
                            <p className="truncate text-[13.5px] font-semibold text-[#1A1418]">
                              Alex Morgan
                            </p>
                            <p className="truncate text-[11px] font-medium text-[#5B3D4C]">
                              Review Activity Log
                            </p>
                          </div>
                        </div>

                        <ul className="mt-4 space-y-3.5">
                          {[
                            {
                              step: 'Step 1',
                              text: 'Submission received & indexed',
                              active: elapsedMs >= 7600,
                            },
                            {
                              step: 'Step 2',
                              text: 'Case studies evaluated by design lead',
                              active: elapsedMs >= 9800,
                            },
                            {
                              step: 'Step 3',
                              text: 'Outcome metrics note flagged',
                              active: elapsedMs >= 11500,
                            },
                            {
                              step: 'Step 4',
                              text: 'Review notes saved for matching',
                              active: elapsedMs >= 12700,
                            },
                          ].map((entry) => (
                            <li
                              key={entry.step}
                              className={`flex items-start gap-2.5 transition-opacity duration-300 ${
                                entry.active ? 'opacity-100' : 'opacity-30'
                              }`}
                            >
                              <span
                                aria-hidden="true"
                                className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${
                                  entry.active ? 'bg-[#1A1418]' : 'bg-[#1A1418]/30'
                                }`}
                              />
                              <div>
                                <p className="text-[12px] font-medium leading-[1.4] text-[#1A1418]">
                                  {entry.text}
                                </p>
                                <p className="text-[10.5px] text-[#5B3D4C]">
                                  {entry.step}
                                </p>
                              </div>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Floating Peach Audit Notification Card */}
                  <div
                    className={`mt-5 flex items-center justify-end transition-all duration-500 ${
                      stage2Toast
                        ? 'translate-y-0 opacity-100'
                        : 'pointer-events-none translate-y-2 opacity-0'
                    }`}
                  >
                    <div className="uxd-toast-peach uxd-float-subtle inline-flex items-center gap-3 rounded-[16px] px-4 py-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#1E1A17] text-white">
                        <UserCheck className="h-4 w-4" strokeWidth={1.9} />
                      </div>
                      <div className="text-left">
                        <p className="text-[12.5px] font-semibold text-[#1E1A17]">
                          Review Activity Updated
                        </p>
                        <p className="text-[11px] text-[#4C3E34]">
                          Evaluating alignment with open design roles
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* =========================================================
                  STAGE 03 – OPPORTUNITY MATCHING
                  Dark workspace · Soft Blue Candidate Card · Soft Lime Match Card · Soft Peach Toast
                 ========================================================= */}
              {activeStage === 2 && (
                <div className="flex flex-1 flex-col">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.09] pb-4">
                    <div>
                      <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#8E8E8E]">
                        Stage 03 · Alignment
                      </p>
                      <h3 className="mt-0.5 text-[22px] font-medium tracking-[-0.025em] text-white sm:text-[26px]">
                        Relevant Opportunities
                      </h3>
                    </div>

                    <div
                      className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[12px] font-medium transition-all duration-300 ${
                        consentGranted
                          ? 'border-white/70 bg-white text-[#080808]'
                          : 'border-white/[0.2] bg-white/[0.07] text-white'
                      }`}
                    >
                      {consentGranted ? (
                        <ShieldCheck className="h-3.5 w-3.5" strokeWidth={2.1} />
                      ) : (
                        <Sparkles className="h-3.5 w-3.5 text-[#BDE46C]" strokeWidth={1.85} />
                      )}
                      <span>
                        {consentGranted
                          ? 'Profile Shared (Consented)'
                          : 'Relevant Opportunity Found'}
                      </span>
                    </div>
                  </div>

                  {/* Matching Canvas */}
                  <div className="relative mt-6 grid flex-1 grid-cols-1 items-center gap-5 md:grid-cols-[0.82fr_48px_1.18fr] md:gap-0">
                    {/* Candidate Anchor Card — SOFT BLUE GRADIENT ONLY ON THE CARD */}
                    <div
                      className={`rounded-[22px] border border-white/65 p-5 shadow-[0_22px_50px_-24px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.75)] transition-all duration-500 ${
                        candidateCentered
                          ? 'translate-y-0 opacity-100'
                          : 'translate-y-3 opacity-35'
                      }`}
                      style={{ backgroundImage: CARD_GRADIENTS.blue }}
                    >
                      <div className="flex items-center gap-3.5">
                        <div className="h-12 w-12 shrink-0 overflow-hidden rounded-[13px] border border-white/80 bg-white/50 shadow-sm">
                          {!photoError ? (
                            <img
                              src={ALEX_PORTRAIT_URL}
                              alt="Alex Morgan"
                              referrerPolicy="no-referrer"
                              onError={() => setPhotoError(true)}
                              className="h-full w-full object-cover object-top"
                            />
                          ) : (
                            <div className="flex h-full w-full items-center justify-center text-[13px] font-semibold text-[#141715]">
                              AM
                            </div>
                          )}
                        </div>
                        <div className="min-w-0">
                          <h4 className="truncate text-[15.5px] font-semibold text-[#141715]">
                            Alex Morgan
                          </h4>
                          <p className="truncate text-[12px] font-medium text-[#354055]">
                            Product Designer · 3+ yrs
                          </p>
                        </div>
                      </div>

                      <div className="mt-4 border-t border-[#141715]/12 pt-3.5">
                        <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#495367]">
                          Candidate Skills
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
                                  className={`rounded-full border px-2.5 py-0.5 text-[10.5px] font-semibold transition-all duration-300 ${
                                    lit
                                      ? 'border-[#141715] bg-[#141715] text-white'
                                      : 'border-white/70 bg-white/55 text-[#2E3646]'
                                  }`}
                                >
                                  {skill}
                                </span>
                              );
                            },
                          )}
                        </div>
                      </div>

                      <div className="mt-4 flex items-center gap-2 text-[11.5px] font-medium text-[#2E3646]">
                        <Link2 className="h-3.5 w-3.5 shrink-0" strokeWidth={1.9} />
                        <span>
                          {consentGranted
                            ? 'Shared with Alex’s consent'
                            : 'Consent required before sharing'}
                        </span>
                      </div>
                    </div>

                    {/* Thin Animated Connecting Lines on Dark Canvas */}
                    <div
                      aria-hidden="true"
                      className="hidden h-full items-center justify-center md:flex"
                    >
                      <svg viewBox="0 0 48 200" className="h-[200px] w-full overflow-visible">
                        <path
                          d="M0 100 C 18 100, 28 36, 48 36"
                          fill="none"
                          stroke="#BDE46C"
                          strokeWidth="1.75"
                          strokeDasharray="96"
                          strokeDashoffset={matchLineDrawn ? 0 : 96}
                          className="transition-all duration-700 ease-out"
                        />
                        <path
                          d="M0 100 C 20 100, 26 106, 48 106"
                          fill="none"
                          stroke="rgba(255, 255, 255, 0.24)"
                          strokeWidth="1.15"
                          strokeDasharray="64"
                          strokeDashoffset={matchLineDrawn ? 0 : 64}
                          className="transition-all duration-700 delay-150 ease-out"
                        />
                        <circle
                          cx="0"
                          cy="100"
                          r="3.5"
                          fill="#B9CCF5"
                          className={`transition-opacity duration-300 ${
                            matchLineDrawn ? 'opacity-100' : 'opacity-30'
                          }`}
                        />
                        <circle
                          cx="48"
                          cy="36"
                          r="3.5"
                          fill="#BDE46C"
                          className={`transition-opacity duration-500 ${
                            matchLineDrawn ? 'opacity-100' : 'opacity-0'
                          }`}
                        />
                      </svg>
                    </div>

                    {/* Opportunity Cards — Only Relevant Opportunity Card Gets Soft Lime Gradient */}
                    <div className="space-y-3">
                      {OPPORTUNITIES.map((opp) => {
                        const visible = elapsedMs >= opp.revealAtMs;
                        const activeMatch = opp.bestMatch && matchLineDrawn;

                        return (
                          <div
                            key={opp.id}
                            style={
                              activeMatch
                                ? { backgroundImage: CARD_GRADIENTS.lime }
                                : undefined
                            }
                            className={`rounded-[18px] border p-4 transition-all duration-500 ${
                              visible
                                ? 'translate-x-0 opacity-100'
                                : 'translate-x-5 opacity-0'
                            } ${
                              activeMatch
                                ? 'border-white/75 text-[#182210] shadow-[0_20px_44px_-20px_rgba(189,228,108,0.28),inset_0_1px_0_rgba(255,255,255,0.7)]'
                                : 'border-white/[0.12] bg-white/[0.04] text-white'
                            }`}
                          >
                            <div className="flex flex-wrap items-start justify-between gap-2">
                              <div>
                                <h4
                                  className={`text-[14px] font-semibold ${
                                    activeMatch ? 'text-[#182210]' : 'text-white'
                                  }`}
                                >
                                  {opp.title}
                                </h4>
                                <p
                                  className={`mt-0.5 text-[12px] ${
                                    activeMatch ? 'text-[#354B1E]' : 'text-[#A3A3A3]'
                                  }`}
                                >
                                  {opp.company} · {opp.exp}
                                </p>
                              </div>
                              <span
                                className={`whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${
                                  activeMatch
                                    ? 'border-[#182210] bg-[#182210] text-white'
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
                                    className={`rounded-full border px-2.5 py-0.5 text-[10px] font-semibold transition-colors duration-300 ${
                                      activeMatch && highlight
                                        ? 'border-[#182210]/20 bg-white/65 text-[#182210]'
                                        : highlight
                                          ? 'border-[#BDE46C]/45 bg-[#BDE46C]/15 text-[#D9EDA4]'
                                          : activeMatch
                                            ? 'border-[#182210]/15 bg-white/40 text-[#354B1E]'
                                            : 'border-white/[0.1] bg-white/[0.03] text-[#8E8E8E]'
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

                  {/* Floating Peach Consent & Opportunity Notification Card */}
                  <div
                    className={`mt-5 flex items-center justify-end transition-all duration-500 ${
                      stage3MatchToast
                        ? 'translate-y-0 opacity-100'
                        : 'pointer-events-none translate-y-2 opacity-0'
                    }`}
                  >
                    <div className="uxd-toast-peach uxd-float-subtle inline-flex items-center gap-3 rounded-[16px] px-4 py-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#1E1A17] text-white">
                        {consentGranted ? (
                          <Check className="h-4 w-4" strokeWidth={2.4} />
                        ) : (
                          <ShieldCheck className="h-4 w-4" strokeWidth={2} />
                        )}
                      </div>
                      <div className="text-left">
                        <p className="text-[12.5px] font-semibold text-[#1E1A17]">
                          {consentGranted
                            ? 'Consent Confirmed · Profile Shared'
                            : 'Relevant Opportunity Identified'}
                        </p>
                        <p className="text-[11px] text-[#4C3E34]">
                          {consentGranted
                            ? 'Introduced to Product Designer role (SaaS Platform)'
                            : 'Requesting Alex’s approval before sharing profile'}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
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
