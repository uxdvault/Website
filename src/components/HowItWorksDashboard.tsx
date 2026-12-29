import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Briefcase,
  Building2,
  Check,
  FileText,
  Globe,
  GripVertical,
  Layers,
  LayoutTemplate,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  UserCheck,
} from 'lucide-react';

type StageKey = 'needs' | 'source' | 'evaluate' | 'shortlist';
type CandidateZone = 'source' | 'evaluate' | 'shortlist';

type CardGradientKey = 'blue' | 'pink' | 'lime' | 'peach';

const CARD_GRADIENTS: Record<CardGradientKey, string> = {
  blue: 'linear-gradient(145deg, #B9CCF5 0%, #DCE5F7 100%)',
  pink: 'linear-gradient(145deg, #E9C5D6 0%, #F4DCE7 100%)',
  lime: 'linear-gradient(145deg, #BDE46C 0%, #D9EDA4 100%)',
  peach: 'linear-gradient(145deg, #F5C5A7 0%, #F9DFCB 100%)',
};

interface DemoCandidate {
  id: string;
  name: string;
  role: string;
  experience: string;
  location: string;
  photoUrl: string;
  resumeFile: string;
  skills: string[];
  fit: 'aligned' | 'outside';
  note: string;
  gradient: CardGradientKey;
}

const DEMO_CANDIDATES: DemoCandidate[] = [
  {
    id: 'arjun-mehta',
    name: 'Arjun Mehta',
    role: 'Product Designer',
    experience: '4 Years',
    location: 'Bengaluru, India',
    photoUrl: '/src/assets/images/candidate_arjun_mehta_1798463335217.jpg',
    resumeFile: 'Arjun_Mehta_CV.pdf',
    skills: ['Product Strategy', 'UX Research', 'Design Systems'],
    fit: 'aligned',
    note: 'Aligns with B2B SaaS brief',
    gradient: 'blue',
  },
  {
    id: 'priya-verma',
    name: 'Priya Verma',
    role: 'UI/UX Designer',
    experience: '3 Years',
    location: 'Mumbai, India',
    photoUrl: '/src/assets/images/candidate_priya_sharma_1798463334190.jpg',
    resumeFile: 'Priya_Verma_CV.pdf',
    skills: ['User Flows', 'Prototyping', 'Design Systems'],
    fit: 'aligned',
    note: 'Strong workflow case studies',
    gradient: 'pink',
  },
  {
    id: 'rohan-kapoor',
    name: 'Rohan Kapoor',
    role: 'Web Designer',
    experience: '5 Years',
    location: 'New Delhi, India',
    photoUrl: '/src/assets/images/candidate_rohan_kapoor_1798463336882.jpg',
    resumeFile: 'Rohan_Kapoor_CV.pdf',
    skills: ['Marketing Sites', 'Webflow', 'Editorial Web'],
    fit: 'outside',
    note: 'Focuses on marketing web',
    gradient: 'lime',
  },
  {
    id: 'sneha-rao',
    name: 'Sneha Rao',
    role: 'Visual Designer',
    experience: '3 Years',
    location: 'Pune, India',
    photoUrl: '/src/assets/images/candidate_sneha_rao_1798463335424.jpg',
    resumeFile: 'Sneha_Rao_CV.pdf',
    skills: ['Brand Identity', 'Campaign Art', 'Illustration'],
    fit: 'outside',
    note: 'Outside product brief scope',
    gradient: 'peach',
  },
];

const EVALUATION_CRITERIA = [
  'Portfolio Quality',
  'UX Research & Problem Solving',
  'Design Thinking',
  'Visual & Interaction Design',
  'Relevant Experience',
  'Role Suitability',
];

const BRIEF_ROLES = ['Product Designer', 'UI/UX Designer', 'Design Systems'];
const BRIEF_EXPERIENCE = ['2–3 Years', '3–5 Years', '5+ Years'];
const BRIEF_SKILLS = ['UX Research', 'Prototyping', 'Design Systems'];

const STEPS: {
  key: StageKey;
  num: string;
  label: string;
  title: string;
  description: string;
  statusText: string;
  headerLabel: string;
  mascotSrc: string;
  mascotAlt: string;
  mascotAnim: string;
  mascotMessage: string;
}[] = [
  {
    key: 'needs',
    num: '01',
    label: 'Understand Your Hiring Needs',
    title: 'Tell Us Who You Need.',
    description:
      "We start by understanding your company, design requirements, role expectations, experience level and the skills you're looking for.",
    statusText: 'Requirements Received.',
    headerLabel: 'Hiring Requirement',
    mascotSrc: '/src/assets/images/mascot_stage_welcome_1798544554224.jpg',
    mascotAlt: 'UXD Vault mascot welcoming your hiring team',
    mascotAnim: 'uxd-mascot-welcome',
    mascotMessage:
      'Welcome! Tell us the role, experience level and skills your team needs.',
  },
  {
    key: 'source',
    num: '02',
    label: 'Source & Review Design Talent',
    title: 'We Find Relevant Designers.',
    description:
      'We identify suitable design professionals from our talent network and review their resumes, experience and portfolios.',
    statusText: 'Candidate Profiles Under Review.',
    headerLabel: 'Candidates Reviewed',
    mascotSrc: '/src/assets/images/mascot_stage_audit_friendly_1798544580436.jpg',
    mascotAlt: 'UXD Vault mascot observing incoming candidate profiles',
    mascotAnim: 'uxd-mascot-audit',
    mascotMessage:
      'Reviewing relevant designers from our network — resumes and portfolios together.',
  },
  {
    key: 'evaluate',
    num: '03',
    label: 'Evaluate & Audit Portfolios',
    title: 'We Evaluate Their Design Work.',
    description:
      "We assess each candidate's portfolio, design process, problem-solving ability, visual quality and suitability for your role.",
    statusText: 'Profile Evaluation Completed.',
    headerLabel: 'Portfolios Evaluated',
    mascotSrc: '/src/assets/images/mascot_stage_audit_friendly_1798544580436.jpg',
    mascotAlt: 'UXD Vault mascot beside the portfolio evaluation checklist',
    mascotAnim: 'uxd-mascot-audit',
    mascotMessage:
      'Evaluating real case studies across six design and suitability criteria.',
  },
  {
    key: 'shortlist',
    num: '04',
    label: 'Shortlist & Share Candidates',
    title: 'Meet Your Shortlisted Designers.',
    description:
      'We present carefully evaluated candidates whose experience, design capabilities and portfolios align with your hiring requirements.',
    statusText: 'Shortlist Ready to Review.',
    headerLabel: 'Shortlisted Candidates',
    mascotSrc: '/src/assets/images/mascot_stage_match_1798544553811.jpg',
    mascotAlt: 'UXD Vault mascot smiling beside your shortlisted designers',
    mascotAnim: 'uxd-mascot-match',
    mascotMessage:
      'Shortlist ready to review — only evaluated, brief-aligned designers included.',
  },
];

const DEMO_DURATION_MS = 12000;

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function easeInOutCubic(t: number): number {
  const x = clamp01(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

function easeOutCubic(t: number): number {
  const x = clamp01(t);
  return 1 - Math.pow(1 - x, 3);
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

interface ActiveDrag {
  candidateId: string;
  origin: CandidateZone;
  clientX: number;
  clientY: number;
  startX: number;
  startY: number;
  hoverZone: CandidateZone;
}

export function HowItWorksDashboard() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const workspaceRef = useRef<HTMLDivElement | null>(null);
  const needsCardRef = useRef<HTMLDivElement | null>(null);
  const sourceZoneRef = useRef<HTMLDivElement | null>(null);
  const evalZoneRef = useRef<HTMLDivElement | null>(null);
  const shortlistZoneRef = useRef<HTMLDivElement | null>(null);
  const arjunSourceRef = useRef<HTMLDivElement | null>(null);
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const cursorRingRef = useRef<HTMLSpanElement | null>(null);
  const ghostCardRef = useRef<HTMLDivElement | null>(null);

  const [inView, setInView] = useState(false);
  const [prefersReduced, setPrefersReduced] = useState(false);
  const [demoRunning, setDemoRunning] = useState(true);

  // Brief interactive toggles (independent in manual mode)
  const [selectedRole, setSelectedRole] = useState('Product Designer');
  const [selectedExp, setSelectedExp] = useState('3–5 Years');
  const [selectedSkills, setSelectedSkills] = useState<string[]>([
    'UX Research',
    'Prototyping',
    'Design Systems',
  ]);

  // Manual candidate placement state
  const [manualZones, setManualZones] = useState<Record<string, CandidateZone>>({
    'arjun-mehta': 'source',
    'priya-verma': 'source',
    'rohan-kapoor': 'source',
    'sneha-rao': 'source',
  });
  const [activeDrag, setActiveDrag] = useState<ActiveDrag | null>(null);
  const [manualFocusStage, setManualFocusStage] = useState<StageKey>('needs');

  // Demo discrete visual snapshot (updated only when thresholds change)
  const [demoStage, setDemoStage] = useState<StageKey>('needs');
  const [demoBriefStep, setDemoBriefStep] = useState(0); // 0..3 selected items in Step 01
  const [demoChecksLit, setDemoChecksLit] = useState(0); // 0..6 checks in Step 03
  const [demoArjunZone, setDemoArjunZone] = useState<CandidateZone>('source');
  const [demoPriyaShortlisted, setDemoPriyaShortlisted] = useState(false);
  const [demoDropHighlight, setDemoDropHighlight] = useState<CandidateZone | null>(null);
  const [demoArjunGhost, setDemoArjunGhost] = useState(false);
  const [demoToast, setDemoToast] = useState<string | null>(null);

  const rafRef = useRef<number | null>(null);
  const startPerfRef = useRef<number>(0);
  const lastRef = useRef({
    stage: 'needs' as StageKey,
    briefStep: 0,
    checksLit: 0,
    arjunZone: 'source' as CandidateZone,
    priyaShort: false,
    drop: null as CandidateZone | null,
    ghost: false,
    toast: null as string | null,
  });

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => {
      setPrefersReduced(mq.matches);
      if (mq.matches) {
        setDemoRunning(false);
        setInView(true);
        setDemoStage('shortlist');
        setDemoBriefStep(3);
        setDemoChecksLit(6);
        setDemoArjunZone('shortlist');
        setDemoPriyaShortlisted(true);
        setManualZones({
          'arjun-mehta': 'shortlist',
          'priya-verma': 'shortlist',
          'rohan-kapoor': 'source',
          'sneha-rao': 'source',
        });
        setManualFocusStage('shortlist');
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
      { threshold: 0.12 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const hideDemoOverlay = useCallback(() => {
    if (cursorRef.current) cursorRef.current.style.opacity = '0';
    if (ghostCardRef.current) ghostCardRef.current.style.opacity = '0';
  }, []);

  const drawDemoFrame = useCallback((t: number) => {
    const ws = workspaceRef.current;
    const needsEl = needsCardRef.current;
    const sourceEl = sourceZoneRef.current;
    const evalEl = evalZoneRef.current;
    const shortEl = shortlistZoneRef.current;
    const arjunTile = arjunSourceRef.current;
    const cursor = cursorRef.current;
    const ring = cursorRingRef.current;
    const ghost = ghostCardRef.current;

    if (!ws || !needsEl || !sourceEl || !evalEl || !shortEl || !cursor || !ghost) {
      return;
    }

    const wsRect = ws.getBoundingClientRect();
    const needsRect = needsEl.getBoundingClientRect();
    const evalRect = evalEl.getBoundingClientRect();
    const shortRect = shortEl.getBoundingClientRect();
    const sourceRect = sourceEl.getBoundingClientRect();
    const tileRect = arjunTile ? arjunTile.getBoundingClientRect() : sourceRect;

    const ptNeedsRole = {
      x: needsRect.left - wsRect.left + Math.min(120, needsRect.width * 0.35),
      y: needsRect.top - wsRect.top + 115,
    };
    const ptNeedsSkill = {
      x: needsRect.left - wsRect.left + Math.min(240, needsRect.width * 0.65),
      y: needsRect.top - wsRect.top + Math.min(210, needsRect.height * 0.72),
    };
    const ptArjunStart = {
      x: tileRect.left - wsRect.left + 10,
      y: tileRect.top - wsRect.top + 6,
    };
    const ptEvalCenter = {
      x: evalRect.left - wsRect.left + Math.max(20, evalRect.width * 0.5 - 110),
      y: evalRect.top - wsRect.top + 78,
    };
    const ptShortCenter = {
      x: shortRect.left - wsRect.left + Math.max(20, shortRect.width * 0.5 - 110),
      y: shortRect.top - wsRect.top + 88,
    };

    let stage: StageKey = 'needs';
    let briefStep = 0;
    let checksLit = 0;
    let arjunZone: CandidateZone = 'source';
    let priyaShort = false;
    let drop: CandidateZone | null = null;
    let showGhost = false;
    let toast: string | null = null;

    let cursorX = ptNeedsRole.x;
    let cursorY = ptNeedsRole.y;
    let cursorOpacity = 0;
    let pressed = false;
    let ghostX = ptArjunStart.x;
    let ghostY = ptArjunStart.y;

    if (t < 2000) {
      // 0–2s: Hiring requirement card enters; cursor selects role, experience & skills
      stage = 'needs';
      const p = clamp01(t / 2000);
      briefStep = p < 0.25 ? 0 : p < 0.52 ? 1 : p < 0.78 ? 2 : 3;
      const moveP = easeInOutCubic(p);
      cursorX = lerp(ptNeedsRole.x, ptNeedsSkill.x, moveP);
      cursorY = lerp(ptNeedsRole.y, ptNeedsSkill.y, moveP);
      cursorOpacity = easeOutCubic(t / 300);
      pressed = (t > 450 && t < 680) || (t > 980 && t < 1200) || (t > 1520 && t < 1740);
      if (t > 1550) toast = 'Requirements Received';
    } else if (t < 4000) {
      // 2–4s: Cursor selects Arjun Mehta from sourcing & drags into Evaluation
      stage = 'source';
      briefStep = 3;
      arjunZone = 'source';
      const p = easeInOutCubic((t - 2000) / 1850);
      if (t < 2550) {
        const approach = easeOutCubic((t - 2000) / 550);
        cursorX = lerp(ptNeedsSkill.x, ptArjunStart.x + 110, approach);
        cursorY = lerp(ptNeedsSkill.y, ptArjunStart.y + 32, approach);
        cursorOpacity = 1;
      } else {
        const dragP = easeInOutCubic((t - 2550) / 1300);
        showGhost = true;
        ghostX = lerp(ptArjunStart.x, ptEvalCenter.x, dragP);
        ghostY = lerp(ptArjunStart.y, ptEvalCenter.y, dragP);
        cursorX = ghostX + 115;
        cursorY = ghostY + 34;
        cursorOpacity = 1;
        pressed = true;
        drop = dragP > 0.35 ? 'evaluate' : null;
      }
      if (t > 3850) {
        arjunZone = 'evaluate';
        showGhost = false;
        drop = null;
      }
      toast = p > 0.2 ? 'Candidate Profiles Under Review' : null;
    } else if (t < 7000) {
      // 4–7s: Profile expands in Evaluation; all 6 evaluation criteria check off sequentially
      stage = 'evaluate';
      briefStep = 3;
      arjunZone = 'evaluate';
      const p = clamp01((t - 4150) / 2450);
      checksLit = Math.min(6, Math.floor(p * 6.99));
      cursorOpacity = 1 - clamp01((t - 4000) / 450);
      cursorX = ptEvalCenter.x + 120;
      cursorY = ptEvalCenter.y + 40;
      if (checksLit === 6) {
        toast = 'Profile Evaluation Completed';
      }
    } else if (t < 9000) {
      // 7–9s: Evaluated profile moves into Shortlist; unsuitable profiles remain outside
      stage = 'shortlist';
      briefStep = 3;
      checksLit = 6;
      const dragP = easeInOutCubic((t - 7150) / 1250);
      if (t < 8400) {
        arjunZone = 'evaluate';
        showGhost = true;
        ghostX = lerp(ptEvalCenter.x, ptShortCenter.x, dragP);
        ghostY = lerp(ptEvalCenter.y, ptShortCenter.y, dragP);
        cursorX = ghostX + 115;
        cursorY = ghostY + 34;
        cursorOpacity = 1;
        pressed = true;
        drop = dragP > 0.35 ? 'shortlist' : null;
      } else {
        arjunZone = 'shortlist';
        priyaShort = true;
        showGhost = false;
        drop = null;
        cursorOpacity = 1 - clamp01((t - 8400) / 400);
        cursorX = ptShortCenter.x + 120;
        cursorY = ptShortCenter.y + 38;
      }
    } else {
      // 9–12s: Final shortlisted candidate cards settle; "Shortlist Ready to Review"
      stage = 'shortlist';
      briefStep = 3;
      checksLit = 6;
      arjunZone = 'shortlist';
      priyaShort = true;
      cursorOpacity = 0;
      toast = 'Shortlist Ready to Review';
    }

    // Apply DOM transforms directly (zero per-frame React re-renders)
    cursor.style.opacity = cursorOpacity.toFixed(2);
    cursor.style.transform = `translate3d(${cursorX.toFixed(1)}px, ${cursorY.toFixed(1)}px, 0) scale(${pressed ? 0.9 : 1})`;

    if (ring) {
      ring.style.opacity = pressed ? '0.9' : '0';
      ring.style.transform = `scale(${pressed ? 1.15 : 0.7})`;
    }

    ghost.style.opacity = showGhost ? '1' : '0';
    ghost.style.transform = `translate3d(${ghostX.toFixed(1)}px, ${ghostY.toFixed(1)}px, 0) scale(${pressed ? 1.025 : 1})`;

    // Sync discrete UI snapshots only on state transitions
    const last = lastRef.current;
    if (last.stage !== stage) {
      last.stage = stage;
      setDemoStage(stage);
    }
    if (last.briefStep !== briefStep) {
      last.briefStep = briefStep;
      setDemoBriefStep(briefStep);
    }
    if (last.checksLit !== checksLit) {
      last.checksLit = checksLit;
      setDemoChecksLit(checksLit);
    }
    if (last.arjunZone !== arjunZone) {
      last.arjunZone = arjunZone;
      setDemoArjunZone(arjunZone);
    }
    if (last.priyaShort !== priyaShort) {
      last.priyaShort = priyaShort;
      setDemoPriyaShortlisted(priyaShort);
    }
    if (last.drop !== drop) {
      last.drop = drop;
      setDemoDropHighlight(drop);
    }
    if (last.ghost !== showGhost) {
      last.ghost = showGhost;
      setDemoArjunGhost(showGhost);
    }
    if (last.toast !== toast) {
      last.toast = toast;
      setDemoToast(toast);
    }
  }, []);

  useEffect(() => {
    if (!demoRunning || activeDrag || prefersReduced || !inView) {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      hideDemoOverlay();
      return;
    }

    startPerfRef.current = performance.now();

    const tick = (now: number) => {
      const elapsed = (now - startPerfRef.current) % DEMO_DURATION_MS;
      drawDemoFrame(elapsed);
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [demoRunning, activeDrag, prefersReduced, inView, drawDemoFrame, hideDemoOverlay]);

  const stopDemoForManual = () => {
    if (demoRunning) {
      setDemoRunning(false);
      hideDemoOverlay();
    }
  };

  const restartDemo = () => {
    setManualZones({
      'arjun-mehta': 'source',
      'priya-verma': 'source',
      'rohan-kapoor': 'source',
      'sneha-rao': 'source',
    });
    setDemoStage('needs');
    setDemoBriefStep(0);
    setDemoChecksLit(0);
    setDemoArjunZone('source');
    setDemoPriyaShortlisted(false);
    setDemoDropHighlight(null);
    setDemoArjunGhost(false);
    setDemoToast(null);
    lastRef.current = {
      stage: 'needs',
      briefStep: 0,
      checksLit: 0,
      arjunZone: 'source',
      priyaShort: false,
      drop: null,
      ghost: false,
      toast: null,
    };
    setDemoRunning(true);
  };

  const moveCandidate = (candidateId: string, zone: CandidateZone) => {
    stopDemoForManual();
    setManualZones((prev) => ({ ...prev, [candidateId]: zone }));
    if (zone === 'evaluate') setManualFocusStage('evaluate');
    else if (zone === 'shortlist') setManualFocusStage('shortlist');
    else setManualFocusStage('source');
  };

  const detectZoneAt = (x: number, y: number): CandidateZone => {
    const inside = (ref: React.RefObject<HTMLDivElement | null>) => {
      const r = ref.current?.getBoundingClientRect();
      if (!r) return false;
      return x >= r.left - 8 && x <= r.right + 8 && y >= r.top - 8 && y <= r.bottom + 8;
    };
    if (inside(shortlistZoneRef)) return 'shortlist';
    if (inside(evalZoneRef)) return 'evaluate';
    return 'source';
  };

  const startDrag = (
    e: React.PointerEvent<HTMLElement>,
    candidateId: string,
    origin: CandidateZone,
  ) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    stopDemoForManual();
    e.currentTarget.setPointerCapture(e.pointerId);
    setActiveDrag({
      candidateId,
      origin,
      clientX: e.clientX,
      clientY: e.clientY,
      startX: e.clientX,
      startY: e.clientY,
      hoverZone: origin,
    });
  };

  const updateDrag = (e: React.PointerEvent<HTMLElement>) => {
    if (!activeDrag) return;
    const hoverZone = detectZoneAt(e.clientX, e.clientY);
    setActiveDrag((prev) =>
      prev ? { ...prev, clientX: e.clientX, clientY: e.clientY, hoverZone } : null,
    );
  };

  const finishDrag = (e: React.PointerEvent<HTMLElement>) => {
    if (!activeDrag) return;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore already released capture
    }

    const dist = Math.hypot(
      e.clientX - activeDrag.startX,
      e.clientY - activeDrag.startY,
    );

    if (dist < 8) {
      const next: CandidateZone =
        activeDrag.origin === 'source'
          ? 'evaluate'
          : activeDrag.origin === 'evaluate'
            ? 'shortlist'
            : 'source';
      moveCandidate(activeDrag.candidateId, next);
    } else if (activeDrag.hoverZone !== activeDrag.origin) {
      moveCandidate(activeDrag.candidateId, activeDrag.hoverZone);
    }

    setActiveDrag(null);
  };

  const jumpToStep = (step: StageKey) => {
    stopDemoForManual();
    setManualFocusStage(step);
    if (step === 'needs') {
      setManualZones({
        'arjun-mehta': 'source',
        'priya-verma': 'source',
        'rohan-kapoor': 'source',
        'sneha-rao': 'source',
      });
    } else if (step === 'evaluate') {
      setManualZones((prev) => ({ ...prev, 'arjun-mehta': 'evaluate' }));
    } else if (step === 'shortlist') {
      setManualZones((prev) => ({
        ...prev,
        'arjun-mehta': 'shortlist',
        'priya-verma': 'shortlist',
      }));
    }
  };

  // Derive active displayed placements for Demo vs Manual
  const currentStage: StageKey = demoRunning ? demoStage : manualFocusStage;
  const activeStepIndex = STEPS.findIndex((s) => s.key === currentStage);
  const activeStepMeta = STEPS[Math.max(0, activeStepIndex)];

  const effectiveZones: Record<string, CandidateZone> = demoRunning
    ? {
        'arjun-mehta': demoArjunZone,
        'priya-verma': demoPriyaShortlisted ? 'shortlist' : 'source',
        'rohan-kapoor': 'source',
        'sneha-rao': 'source',
      }
    : manualZones;

  const sourceCandidates = DEMO_CANDIDATES.filter((c) => effectiveZones[c.id] === 'source');
  const evalCandidates = DEMO_CANDIDATES.filter((c) => effectiveZones[c.id] === 'evaluate');
  const shortlistCandidates = DEMO_CANDIDATES.filter(
    (c) => effectiveZones[c.id] === 'shortlist',
  );

  const evalTarget = evalCandidates[0] ?? null;
  const criteriaLitCount = demoRunning ? demoChecksLit : evalTarget ? 6 : 0;
  const activeDropZone = activeDrag?.hoverZone ?? demoDropHighlight;
  const draggedCandidate = activeDrag
    ? DEMO_CANDIDATES.find((c) => c.id === activeDrag.candidateId) ?? null
    : null;

  const briefRoleLit = demoRunning ? demoBriefStep >= 1 : true;
  const briefExpLit = demoRunning ? demoBriefStep >= 2 : true;
  const briefSkillLit = demoRunning ? demoBriefStep >= 3 : true;

  const toggleSkill = (skill: string) => {
    stopDemoForManual();
    setSelectedSkills((prev) =>
      prev.includes(skill)
        ? prev.length > 1
          ? prev.filter((s) => s !== skill)
          : prev
        : [...prev, skill],
    );
  };

  // Interface header labels only (no invented business statistics)
  const headerStages: { label: string; state: string; active: boolean; done: boolean }[] = [
    {
      label: 'Hiring Requirement',
      state: activeStepIndex >= 0 ? 'Received' : 'Pending',
      active: currentStage === 'needs',
      done: activeStepIndex > 0,
    },
    {
      label: 'Candidates Reviewed',
      state: activeStepIndex >= 1 ? 'In Review' : 'Pending',
      active: currentStage === 'source',
      done: activeStepIndex > 1,
    },
    {
      label: 'Portfolios Evaluated',
      state:
        activeStepIndex > 2 || (currentStage === 'evaluate' && criteriaLitCount === 6)
          ? 'Completed'
          : currentStage === 'evaluate'
            ? 'Evaluating'
            : 'Pending',
      active: currentStage === 'evaluate',
      done: activeStepIndex > 2,
    },
    {
      label: 'Shortlisted Candidates',
      state: shortlistCandidates.length > 0 ? 'Ready' : 'Pending',
      active: currentStage === 'shortlist',
      done: shortlistCandidates.length > 0,
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="relative scroll-mt-24 overflow-x-clip border-t border-white/[0.06] bg-[#060705] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mx-auto max-w-[780px] text-center">
          <p className="text-[11.5px] font-medium uppercase tracking-[0.18em] text-[#A3A3A3]">
            Our Recruitment Process
          </p>
          <h2
            id="how-it-works-heading"
            className="mt-3 text-balance font-['Hanken_Grotesk',Poppins,sans-serif] text-[34px] font-medium leading-[1.08] tracking-[-0.03em] text-white sm:text-[46px] lg:text-[54px]"
          >
            How We Shortlist the Right Designers for Your Team.
          </h2>
          <p className="mx-auto mt-4 max-w-[650px] text-[16px] leading-[1.6] text-[#A3A3A3] sm:text-[18px]">
            We go beyond resumes. Our team reviews each candidate&apos;s portfolio,
            evaluates their design skills and experience, and shortlists professionals
            who match your requirements.
          </p>
        </div>

        {/* Main Dark Glassmorphic Recruitment Workspace */}
        <div
          ref={workspaceRef}
          className="relative mt-12 overflow-hidden rounded-[26px] border border-white/[0.10] bg-white/[0.04] p-4 font-['Hanken_Grotesk',Poppins,sans-serif] backdrop-blur-2xl sm:p-6 lg:mt-14 lg:rounded-[30px] lg:p-7"
        >
          {/* Workspace Header */}
          <div className="flex flex-col gap-4 border-b border-white/[0.08] pb-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="min-w-0">
              <div className="flex items-center gap-2.5">
                <span className="text-[15px] font-semibold tracking-[-0.01em] text-white">
                  UXD Vault
                </span>
                <span className="h-3.5 w-px bg-white/[0.18]" aria-hidden="true" />
                <span className="text-[14px] font-medium text-[#E5E5E5]">
                  Recruitment Workspace
                </span>
              </div>
              <p className="mt-0.5 text-[12.5px] text-[#A3A3A3]">
                From hiring requirements to shortlisted design talent.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {!prefersReduced && (
                <button
                  type="button"
                  onClick={() => (demoRunning ? stopDemoForManual() : restartDemo())}
                  className="inline-flex h-8 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border border-white/[0.14] bg-white/[0.05] px-3.5 text-[12px] font-medium text-white transition-colors hover:bg-white/[0.1]"
                >
                  {demoRunning ? (
                    <>
                      <Pause className="h-3 w-3" strokeWidth={2} />
                      <span>Pause Demo</span>
                    </>
                  ) : (
                    <>
                      <RotateCcw className="h-3 w-3" strokeWidth={2} />
                      <span>Play Demo</span>
                    </>
                  )}
                </button>
              )}
              {prefersReduced && (
                <span className="inline-flex h-8 items-center gap-1.5 rounded-full border border-white/[0.1] bg-white/[0.03] px-3 text-[11.5px] text-[#A3A3A3]">
                  <Play className="h-3 w-3" strokeWidth={1.8} />
                  Interactive Mode
                </span>
              )}
            </div>
          </div>

          {/* 4 Workflow Interface Labels (no invented business statistics) */}
          <div className="mt-4 grid grid-cols-2 gap-2.5 lg:grid-cols-4">
            {headerStages.map((item) => (
              <div
                key={item.label}
                className={`flex items-center justify-between gap-2 rounded-[14px] border px-3 py-2.5 transition-colors ${
                  item.active
                    ? 'border-white/[0.22] bg-white/[0.06]'
                    : 'border-white/[0.08] bg-white/[0.025]'
                }`}
              >
                <span className="truncate text-[12px] text-[#A3A3A3]">{item.label}</span>
                <span
                  className={`inline-flex shrink-0 items-center gap-1 text-[11px] font-medium ${
                    item.done || (item.label === 'Shortlisted Candidates' && shortlistCandidates.length > 0)
                      ? 'text-[#9BB591]'
                      : item.active
                        ? 'text-white'
                        : 'text-[#7A7A7A]'
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      item.done || (item.label === 'Shortlisted Candidates' && shortlistCandidates.length > 0)
                        ? 'bg-[#7E9A74]'
                        : item.active
                          ? 'bg-white'
                          : 'bg-white/20'
                    }`}
                  />
                  {item.state}
                </span>
              </div>
            ))}
          </div>

          {/* Connected 4-Stage Progress Bar */}
          <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step, idx) => {
              const isActive = currentStage === step.key;
              const isCompleted = activeStepIndex > idx;
              return (
                <button
                  key={step.key}
                  type="button"
                  onClick={() => jumpToStep(step.key)}
                  className={`group relative flex cursor-pointer items-center gap-3 rounded-[14px] border px-3.5 py-2.5 text-left transition-all ${
                    isActive
                      ? 'border-white/[0.25] bg-white/[0.08]'
                      : isCompleted
                        ? 'border-[#7E9A74]/35 bg-[#7E9A74]/[0.06]'
                        : 'border-white/[0.08] bg-white/[0.02] hover:border-white/[0.16]'
                  }`}
                >
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold tabular-nums transition-colors ${
                      isCompleted
                        ? 'bg-[#7E9A74] text-[#060705]'
                        : isActive
                          ? 'bg-white text-[#060705]'
                          : 'bg-white/[0.08] text-[#A3A3A3]'
                    }`}
                  >
                    {isCompleted ? (
                      <Check className="h-3.5 w-3.5" strokeWidth={2.6} />
                    ) : (
                      step.num
                    )}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[12px] font-medium text-white">
                      {step.label}
                    </span>
                  </span>
                  {idx < STEPS.length - 1 && (
                    <ArrowRight
                      aria-hidden="true"
                      className="hidden h-3.5 w-3.5 shrink-0 text-white/25 lg:block"
                      strokeWidth={1.75}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* 4 CONNECTED WORKSPACE PANELS (2×2 on desktop/tablet, vertical stack on mobile) */}
          <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-2">
            {/* ==================== STEP 01: HIRING REQUIREMENTS ==================== */}
            <div
              ref={needsCardRef}
              className={`flex flex-col justify-between rounded-[22px] border p-5 transition-all duration-300 ${
                currentStage === 'needs'
                  ? 'border-white/[0.22] bg-white/[0.055]'
                  : 'border-white/[0.10] bg-white/[0.03]'
              }`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#A3A3A3]">
                    Step 01 · Hiring Brief
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#7E9A74]/40 bg-[#7E9A74]/[0.14] px-2.5 py-0.5 text-[11px] font-medium text-[#C5D8BD]">
                    <Check className="h-3 w-3 text-[#7E9A74]" strokeWidth={2.4} />
                    Requirements Received.
                  </span>
                </div>

                <h3 className="mt-2.5 text-[20px] font-medium tracking-[-0.02em] text-white sm:text-[22px]">
                  Tell Us Who You Need.
                </h3>
                <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#A3A3A3]">
                  We start by understanding your company, design requirements, role
                  expectations, experience level and the skills you&apos;re looking for.
                </p>

                {/* Company Profile + Brief Card (Borderless Pastel Blue) */}
                <div
                  style={{ background: CARD_GRADIENTS.blue }}
                  className="mt-4 rounded-[18px] p-4 text-[#111111] shadow-[0_18px_40px_-20px_rgba(0,0,0,0.58)]"
                >
                  <div className="flex items-center justify-between gap-3 border-b border-black/[0.08] pb-3">
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-white/75 text-[#111111]">
                        <Building2 className="h-4 w-4" strokeWidth={1.8} />
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-[13.5px] font-semibold text-[#111111]">
                          Hiring Requirement Document
                        </p>
                        <p className="truncate text-[11.5px] font-medium text-[#343E52]">
                          B2B Product Team · SaaS Workspace
                        </p>
                      </div>
                    </div>
                    <FileText
                      className="h-4 w-4 shrink-0 text-[#343E52]"
                      strokeWidth={1.7}
                      aria-hidden="true"
                    />
                  </div>

                  {/* Role Selection */}
                  <div className="mt-3.5">
                    <p className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#3E4960]">
                      Design Role
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {BRIEF_ROLES.map((role) => {
                        const active = selectedRole === role && briefRoleLit;
                        return (
                          <button
                            key={role}
                            type="button"
                            onClick={() => {
                              stopDemoForManual();
                              setSelectedRole(role);
                            }}
                            className={`cursor-pointer rounded-full px-3 py-1 text-[12px] font-medium transition-all ${
                              active
                                ? 'bg-[#111111] text-white'
                                : 'bg-white/65 text-[#2C3445] hover:bg-white/90'
                            }`}
                          >
                            {role}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Experience Level */}
                  <div className="mt-3.5">
                    <p className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#3E4960]">
                      Experience Level
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {BRIEF_EXPERIENCE.map((exp) => {
                        const active = selectedExp === exp && briefExpLit;
                        return (
                          <button
                            key={exp}
                            type="button"
                            onClick={() => {
                              stopDemoForManual();
                              setSelectedExp(exp);
                            }}
                            className={`cursor-pointer rounded-full px-3 py-1 text-[12px] font-medium transition-all ${
                              active
                                ? 'bg-[#111111] text-white'
                                : 'bg-white/65 text-[#2C3445] hover:bg-white/90'
                            }`}
                          >
                            {exp}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Required Skills */}
                  <div className="mt-3.5">
                    <p className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#3E4960]">
                      Required Skills
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {BRIEF_SKILLS.map((skill) => {
                        const active = selectedSkills.includes(skill) && briefSkillLit;
                        return (
                          <button
                            key={skill}
                            type="button"
                            onClick={() => toggleSkill(skill)}
                            className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-1 text-[11.5px] font-medium transition-all ${
                              active
                                ? 'bg-[#111111] text-white'
                                : 'bg-white/65 text-[#2C3445] hover:bg-white/90'
                            }`}
                          >
                            {active && (
                              <Check className="h-3 w-3 text-[#BDE46C]" strokeWidth={2.6} />
                            )}
                            {skill}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* ==================== STEP 02: SOURCE & REVIEW ==================== */}
            <div
              ref={sourceZoneRef}
              className={`flex flex-col justify-between rounded-[22px] border p-5 transition-all duration-300 ${
                activeDropZone === 'source'
                  ? 'border-white/40 bg-white/[0.07]'
                  : currentStage === 'source'
                    ? 'border-white/[0.22] bg-white/[0.055]'
                    : 'border-white/[0.10] bg-white/[0.03]'
              }`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#A3A3A3]">
                    Step 02 · Talent Sourcing
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.14] bg-white/[0.06] px-2.5 py-0.5 text-[11px] font-medium text-[#E5E5E5]">
                    Candidate Profiles Under Review.
                  </span>
                </div>

                <h3 className="mt-2.5 text-[20px] font-medium tracking-[-0.02em] text-white sm:text-[22px]">
                  We Find Relevant Designers.
                </h3>
                <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#A3A3A3]">
                  We identify suitable design professionals from our talent network and
                  review their resumes, experience and portfolios.
                </p>

                <div className="mt-4 flex flex-col gap-2.5">
                  {sourceCandidates.map((candidate) => {
                    const isArjun = candidate.id === 'arjun-mehta';
                    const hiddenGhost =
                      (demoRunning && isArjun && demoArjunGhost) ||
                      activeDrag?.candidateId === candidate.id;

                    return (
                      <div
                        key={candidate.id}
                        ref={isArjun ? arjunSourceRef : undefined}
                        onPointerDown={(e) => startDrag(e, candidate.id, 'source')}
                        onPointerMove={updateDrag}
                        onPointerUp={finishDrag}
                        onPointerCancel={finishDrag}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            moveCandidate(candidate.id, 'evaluate');
                          }
                        }}
                        aria-label={`Drag or tap to evaluate ${candidate.name}`}
                        style={{ background: CARD_GRADIENTS[candidate.gradient] }}
                        className={`group flex cursor-grab touch-none select-none items-center justify-between gap-3 rounded-[16px] p-3 text-[#111111] shadow-[0_14px_30px_-16px_rgba(0,0,0,0.52)] transition-all duration-200 hover:brightness-[1.03] active:cursor-grabbing ${
                          hiddenGhost ? 'opacity-20' : 'opacity-100'
                        }`}
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <div className="h-11 w-11 shrink-0 overflow-hidden rounded-[11px] bg-black/10">
                            <img
                              src={candidate.photoUrl}
                              alt={candidate.name}
                              draggable={false}
                              className="h-full w-full object-cover object-top grayscale"
                            />
                          </div>
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                              <p className="truncate text-[13.5px] font-semibold text-[#111111]">
                                {candidate.name}
                              </p>
                              <span className="text-[11px] font-medium text-[#363932]">
                                · {candidate.experience}
                              </span>
                            </div>
                            <p className="truncate text-[12px] font-medium text-[#2A2D27]">
                              {candidate.role}
                            </p>
                            <div className="mt-1 flex flex-wrap items-center gap-1.5 text-[10.5px] text-[#3F433B]">
                              <span className="inline-flex items-center gap-1 font-medium">
                                <FileText className="h-3 w-3" strokeWidth={1.8} />
                                Resume
                              </span>
                              <span>·</span>
                              <span className="inline-flex items-center gap-1 font-medium">
                                <Globe className="h-3 w-3" strokeWidth={1.8} />
                                Portfolio
                              </span>
                              {candidate.fit === 'outside' && (
                                <>
                                  <span>·</span>
                                  <span>{candidate.note}</span>
                                </>
                              )}
                            </div>
                          </div>
                        </div>

                        <GripVertical
                          className="h-4 w-4 shrink-0 text-[#111111]/40 transition-colors group-hover:text-[#111111]"
                          strokeWidth={1.8}
                          aria-hidden="true"
                        />
                      </div>
                    );
                  })}

                  {sourceCandidates.length === 0 && (
                    <p className="rounded-[15px] border border-dashed border-white/[0.12] py-8 text-center text-[12.5px] text-[#A3A3A3]">
                      All profiles moved forward for evaluation.
                    </p>
                  )}
                </div>
              </div>
              <p className="mt-3 text-[11px] text-[#808080]">
                Drag or tap any designer card to move it into Portfolio Evaluation.
              </p>
            </div>

            {/* ==================== STEP 03: EVALUATE & AUDIT PORTFOLIOS ==================== */}
            <div
              ref={evalZoneRef}
              className={`flex flex-col justify-between rounded-[22px] border p-5 transition-all duration-300 ${
                activeDropZone === 'evaluate'
                  ? 'border-[#7E9A74]/70 bg-[#7E9A74]/[0.07]'
                  : currentStage === 'evaluate'
                    ? 'border-white/[0.22] bg-white/[0.055]'
                    : 'border-white/[0.10] bg-white/[0.03]'
              }`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#A3A3A3]">
                    Step 03 · Portfolio Audit
                  </span>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${
                      criteriaLitCount === 6 && evalTarget
                        ? 'border-[#7E9A74]/45 bg-[#7E9A74]/[0.16] text-[#C5D8BD]'
                        : 'border-white/[0.12] bg-white/[0.04] text-[#A3A3A3]'
                    }`}
                  >
                    <Check
                      className={`h-3 w-3 ${
                        criteriaLitCount === 6 && evalTarget
                          ? 'text-[#7E9A74]'
                          : 'text-white/30'
                      }`}
                      strokeWidth={2.4}
                    />
                    Profile Evaluation Completed.
                  </span>
                </div>

                <h3 className="mt-2.5 text-[20px] font-medium tracking-[-0.02em] text-white sm:text-[22px]">
                  We Evaluate Their Design Work.
                </h3>
                <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#A3A3A3]">
                  We assess each candidate&apos;s portfolio, design process,
                  problem-solving ability, visual quality and suitability for your role.
                </p>

                {!evalTarget ? (
                  <div className="mt-4 flex min-h-[210px] flex-col items-center justify-center rounded-[16px] border border-dashed border-white/[0.12] bg-[#0B0C0A]/50 px-4 text-center">
                    <Layers className="h-5 w-5 text-white/30" strokeWidth={1.6} />
                    <p className="mt-2.5 text-[13px] text-[#A3A3A3]">
                      Drop a candidate profile here to review case studies &amp; run the
                      evaluation checklist.
                    </p>
                  </div>
                ) : (
                  <div
                    onPointerDown={(e) => startDrag(e, evalTarget.id, 'evaluate')}
                    onPointerMove={updateDrag}
                    onPointerUp={finishDrag}
                    onPointerCancel={finishDrag}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        moveCandidate(evalTarget.id, 'shortlist');
                      }
                    }}
                    style={{ background: CARD_GRADIENTS.pink }}
                    className={`mt-4 cursor-grab touch-none select-none rounded-[18px] p-4 text-[#111111] shadow-[0_18px_40px_-20px_rgba(0,0,0,0.58)] active:cursor-grabbing ${
                      activeDrag?.candidateId === evalTarget.id ? 'opacity-25' : ''
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3 border-b border-black/[0.08] pb-3">
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="h-11 w-11 shrink-0 overflow-hidden rounded-[11px] bg-black/10">
                          <img
                            src={evalTarget.photoUrl}
                            alt={evalTarget.name}
                            draggable={false}
                            className="h-full w-full object-cover object-top grayscale"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="truncate text-[14.5px] font-semibold text-[#111111]">
                            {evalTarget.name}
                          </p>
                          <p className="truncate text-[12px] font-medium text-[#4A3640]">
                            {evalTarget.role} · {evalTarget.experience}
                          </p>
                        </div>
                      </div>
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-white/75 px-2.5 py-0.5 text-[10.5px] font-medium text-[#111111]">
                        <FileText className="h-3 w-3 text-[#4A3640]" strokeWidth={1.8} />
                        {evalTarget.resumeFile}
                      </span>
                    </div>

                    {/* Case Study Preview Thumbnails */}
                    <div className="mt-3 grid grid-cols-3 gap-2">
                      {[
                        { label: 'UX Research', sub: 'User flows', icon: Briefcase },
                        { label: 'Wireframes', sub: 'Prototypes', icon: LayoutTemplate },
                        { label: 'Design System', sub: 'Components', icon: Layers },
                      ].map((thumb) => {
                        const Icon = thumb.icon;
                        return (
                          <div
                            key={thumb.label}
                            className="rounded-[11px] bg-white/70 p-2.5"
                          >
                            <Icon
                              className="h-3.5 w-3.5 text-[#111111]"
                              strokeWidth={1.8}
                              aria-hidden="true"
                            />
                            <p className="mt-1.5 truncate text-[11px] font-semibold text-[#111111]">
                              {thumb.label}
                            </p>
                            <p className="truncate text-[10px] text-[#4A3640]">
                              {thumb.sub}
                            </p>
                          </div>
                        );
                      })}
                    </div>

                    {/* 6 Exact Evaluation Criteria */}
                    <div className="mt-3.5 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                      {EVALUATION_CRITERIA.map((criterion, idx) => {
                        const checked = idx < criteriaLitCount;
                        return (
                          <div
                            key={criterion}
                            className={`flex items-center gap-2 rounded-[10px] px-2.5 py-1.5 text-[11.5px] font-medium transition-all duration-300 ${
                              checked
                                ? 'bg-[#111111] text-white'
                                : 'bg-white/55 text-[#4A3640]'
                            }`}
                          >
                            <span
                              className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full transition-all ${
                                checked
                                  ? 'bg-[#BDE46C] text-[#111111]'
                                  : 'bg-black/10 text-transparent'
                              }`}
                            >
                              <Check className="h-2.5 w-2.5" strokeWidth={2.8} />
                            </span>
                            <span className="truncate">{criterion}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
              <p className="mt-3 text-[11px] text-[#808080]">
                {evalTarget
                  ? 'Drag or tap the evaluated card to add it to Shortlist.'
                  : 'Evaluated profiles display case studies and six review criteria.'}
              </p>
            </div>

            {/* ==================== STEP 04: SHORTLIST & SHARE ==================== */}
            <div
              ref={shortlistZoneRef}
              className={`flex flex-col justify-between rounded-[22px] border p-5 transition-all duration-300 ${
                activeDropZone === 'shortlist'
                  ? 'border-[#7E9A74]/70 bg-[#7E9A74]/[0.07]'
                  : currentStage === 'shortlist'
                    ? 'border-[#7E9A74]/45 bg-[#7E9A74]/[0.04]'
                    : 'border-white/[0.10] bg-white/[0.03]'
              }`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#A3A3A3]">
                    Step 04 · Final Shortlist
                  </span>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${
                      shortlistCandidates.length > 0
                        ? 'border-[#7E9A74]/45 bg-[#7E9A74]/[0.18] text-[#D8E7D2]'
                        : 'border-white/[0.12] bg-white/[0.04] text-[#A3A3A3]'
                    }`}
                  >
                    <Sparkles
                      className={`h-3 w-3 ${
                        shortlistCandidates.length > 0
                          ? 'text-[#9BB591]'
                          : 'text-white/30'
                      }`}
                      strokeWidth={2}
                    />
                    Shortlist Ready to Review.
                  </span>
                </div>

                <h3 className="mt-2.5 text-[20px] font-medium tracking-[-0.02em] text-white sm:text-[22px]">
                  Meet Your Shortlisted Designers.
                </h3>
                <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#A3A3A3]">
                  We present carefully evaluated candidates whose experience, design
                  capabilities and portfolios align with your hiring requirements.
                </p>

                {shortlistCandidates.length === 0 ? (
                  <div className="mt-4 flex min-h-[210px] flex-col items-center justify-center rounded-[16px] border border-dashed border-white/[0.12] bg-[#0B0C0A]/50 px-4 text-center">
                    <UserCheck className="h-5 w-5 text-white/30" strokeWidth={1.6} />
                    <p className="mt-2.5 text-[13px] text-[#A3A3A3]">
                      Shortlisted designers appear here after portfolio evaluation is
                      complete.
                    </p>
                  </div>
                ) : (
                  <div className="mt-4 flex flex-col gap-3">
                    {shortlistCandidates.map((candidate) => (
                      <article
                        key={candidate.id}
                        onPointerDown={(e) => startDrag(e, candidate.id, 'shortlist')}
                        onPointerMove={updateDrag}
                        onPointerUp={finishDrag}
                        onPointerCancel={finishDrag}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            moveCandidate(candidate.id, 'source');
                          }
                        }}
                        style={{
                          background:
                            candidate.id === 'arjun-mehta'
                              ? CARD_GRADIENTS.lime
                              : CARD_GRADIENTS[candidate.gradient],
                        }}
                        className={`cursor-grab touch-none select-none rounded-[18px] p-4 text-[#111111] shadow-[0_18px_40px_-20px_rgba(0,0,0,0.58)] transition-all active:cursor-grabbing ${
                          activeDrag?.candidateId === candidate.id ? 'opacity-25' : ''
                        }`}
                      >
                        <div className="flex flex-wrap items-start justify-between gap-2.5">
                          <div className="flex min-w-0 items-center gap-3">
                            <div className="h-12 w-12 shrink-0 overflow-hidden rounded-[12px] bg-black/10">
                              <img
                                src={candidate.photoUrl}
                                alt={candidate.name}
                                draggable={false}
                                className="h-full w-full object-cover object-top grayscale"
                              />
                            </div>
                            <div className="min-w-0">
                              <p className="truncate text-[14.5px] font-semibold text-[#111111]">
                                {candidate.name}
                              </p>
                              <p className="truncate text-[12px] font-medium text-[#2F3528]">
                                {candidate.role} · {candidate.experience}
                              </p>
                            </div>
                          </div>

                          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#111111] px-2.5 py-0.5 text-[10.5px] font-medium text-white">
                            <Check className="h-3 w-3 text-[#BDE46C]" strokeWidth={2.6} />
                            Aligned with Brief
                          </span>
                        </div>

                        {/* Top Three Skills */}
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {candidate.skills.slice(0, 3).map((skill) => (
                            <span
                              key={skill}
                              className="rounded-full bg-white/75 px-2.5 py-0.5 text-[11px] font-medium text-[#111111]"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>

                        {/* Honest Status Row */}
                        <div className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1 border-t border-black/[0.08] pt-2.5 text-[11px] font-medium text-[#2F3528]">
                          <span className="inline-flex items-center gap-1 text-[#111111]">
                            <Globe className="h-3 w-3" strokeWidth={1.9} />
                            Portfolio Available
                          </span>
                          <span>·</span>
                          <span className="inline-flex items-center gap-1 text-[#111111]">
                            <FileText className="h-3 w-3" strokeWidth={1.9} />
                            Resume Reviewed
                          </span>
                          <span>·</span>
                          <span>Ready for presentation</span>
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </div>
              <p className="mt-3 text-[11px] text-[#808080]">
                Illustrative sample profiles · No guaranteed placements or invented
                scores shown.
              </p>
            </div>
          </div>

          {/* OFFICIAL UXD VAULT MASCOT GUIDE STRIP (How It Works Section Only) */}
          <div
            className={`mt-5 flex flex-col items-start justify-between gap-4 rounded-[18px] border border-white/[0.09] bg-[#0B0C0A] px-4 py-3.5 transition-all duration-700 ease-out sm:flex-row sm:items-center sm:px-5 ${
              inView || prefersReduced
                ? 'translate-y-0 opacity-100'
                : 'translate-y-4 opacity-0'
            }`}
          >
            <div className="flex min-w-0 items-center gap-4">
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-[14px] bg-black sm:h-16 sm:w-16">
                {STEPS.map((step) => {
                  const isActive = step.key === currentStage;
                  return (
                    <img
                      key={step.key}
                      src={step.mascotSrc}
                      alt={isActive ? step.mascotAlt : ''}
                      aria-hidden={!isActive}
                      className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-500 ${
                        isActive
                          ? `opacity-100 ${step.mascotAnim}`
                          : 'pointer-events-none opacity-0'
                      }`}
                    />
                  );
                })}
              </div>

              <div className="min-w-0">
                <p className="text-[10.5px] font-medium uppercase tracking-[0.16em] text-[#9BB591]">
                  Step {activeStepMeta.num} · UXD Vault Guide
                </p>
                <p className="mt-0.5 text-[13.5px] font-medium leading-[1.45] text-white">
                  {activeStepMeta.mascotMessage}
                </p>
              </div>
            </div>

            {demoToast && (
              <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-[#7E9A74]/40 bg-[#7E9A74]/[0.14] px-3 py-1.5 text-[11.5px] font-medium text-[#D8E7D2]">
                <Check className="h-3.5 w-3.5 text-[#7E9A74]" strokeWidth={2.5} />
                {demoToast}
              </span>
            )}
          </div>

          {/* DETERMINISTIC DEMO GHOST CARD */}
          <div
            ref={ghostCardRef}
            aria-hidden="true"
            style={{ opacity: 0, width: 224, background: CARD_GRADIENTS.blue }}
            className="pointer-events-none absolute left-0 top-0 z-30 flex items-center gap-2.5 rounded-[14px] p-3 text-[#111111] shadow-[0_24px_56px_-18px_rgba(0,0,0,0.8)]"
          >
            <div className="h-9 w-9 shrink-0 overflow-hidden rounded-[9px] bg-black/10">
              <img
                src={DEMO_CANDIDATES[0].photoUrl}
                alt=""
                className="h-full w-full object-cover object-top grayscale"
              />
            </div>
            <div className="min-w-0">
              <p className="truncate text-[13px] font-semibold text-[#111111]">
                {DEMO_CANDIDATES[0].name}
              </p>
              <p className="truncate text-[11px] font-medium text-[#343E52]">
                {DEMO_CANDIDATES[0].role} · {DEMO_CANDIDATES[0].experience}
              </p>
            </div>
          </div>

          {/* DETERMINISTIC DEMO CURSOR */}
          <div
            ref={cursorRef}
            aria-hidden="true"
            style={{ opacity: 0 }}
            className="pointer-events-none absolute left-0 top-0 z-40 -ml-2 -mt-1 origin-top-left"
          >
            <span
              ref={cursorRingRef}
              style={{ opacity: 0 }}
              className="absolute -left-2 -top-2 h-8 w-8 rounded-full border border-white/45 bg-white/10 transition-all duration-150"
            />
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              className="drop-shadow-[0_4px_12px_rgba(0,0,0,0.85)]"
            >
              <path
                d="M5 3L19 10.5L12.5 13L10 19.5L5 3Z"
                fill="#FFFFFF"
                stroke="#060705"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* LIVE USER DRAG FLOATING PREVIEW */}
      {activeDrag && draggedCandidate && (
        <div
          aria-hidden="true"
          style={{
            left: activeDrag.clientX,
            top: activeDrag.clientY,
            maxWidth: 'calc(100vw - 32px)',
            transform: 'translate(-50%, -44%)',
            background: CARD_GRADIENTS[draggedCandidate.gradient],
          }}
          className="pointer-events-none fixed z-[90] flex w-[250px] items-center gap-3 rounded-[15px] p-3 text-[#111111] shadow-[0_28px_64px_-20px_rgba(0,0,0,0.85)]"
        >
          <div className="h-10 w-10 shrink-0 overflow-hidden rounded-[10px] bg-black/10">
            <img
              src={draggedCandidate.photoUrl}
              alt=""
              className="h-full w-full object-cover object-top grayscale"
            />
          </div>
          <div className="min-w-0">
            <p className="truncate text-[13.5px] font-semibold text-[#111111]">
              {draggedCandidate.name}
            </p>
            <p className="truncate text-[11.5px] font-medium text-[#2F3528]">
              {draggedCandidate.role} · {draggedCandidate.experience}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
