import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Building2,
  Check,
  Cloud,
  Compass,
  FileText,
  Globe,
  GripVertical,
  Layers,
  MapPin,
  Pause,
  RotateCcw,
  Search,
  Send,
  X,
} from 'lucide-react';

type JourneyStage = 'new' | 'audit' | 'shortlisted';
type CardGradientKey = 'blue' | 'pink' | 'lime' | 'peach' | 'sky';

const CARD_GRADIENTS: Record<CardGradientKey, string> = {
  blue: 'linear-gradient(145deg, #B9CCF5 0%, #DCE5F7 100%)',
  pink: 'linear-gradient(145deg, #E9C5D6 0%, #F4DCE7 100%)',
  lime: 'linear-gradient(145deg, #BDE46C 0%, #D9EDA4 100%)',
  peach: 'linear-gradient(145deg, #F5C5A7 0%, #F9DFCB 100%)',
  sky: 'linear-gradient(145deg, #C6D6EE 0%, #E6EEF8 100%)',
};

interface RecruitmentCandidate {
  id: string;
  name: string;
  initials: string;
  role: string;
  experience: string;
  location: string;
  resumeFile: string;
  portfolioStatus: string;
  photoUrl?: string;
  skills: string[];
  gradient: CardGradientKey;
}

const INDIAN_CANDIDATES: RecruitmentCandidate[] = [
  {
    id: 'aarav-sharma',
    name: 'Aarav Sharma',
    initials: 'AS',
    role: 'Product Designer',
    experience: '4 Years',
    location: 'New Delhi, India',
    resumeFile: 'Aarav_Sharma_CV.pdf',
    portfolioStatus: 'Available',
    photoUrl: '/src/assets/images/candidate_arjun_mehta_1798463335217.jpg',
    skills: [
      'Product Strategy',
      'UX Research',
      'Wireframing',
      'Prototyping',
      'Design Systems',
    ],
    gradient: 'blue',
  },
  {
    id: 'priya-verma',
    name: 'Priya Verma',
    initials: 'PV',
    role: 'UI/UX Designer',
    experience: '3 Years',
    location: 'Bengaluru, India',
    resumeFile: 'Priya_Verma_CV.pdf',
    portfolioStatus: 'Available',
    photoUrl: '/src/assets/images/candidate_priya_sharma_1798463334190.jpg',
    skills: [
      'Interaction Design',
      'User Flows',
      'Mobile UI',
      'Prototyping',
      'Usability Testing',
    ],
    gradient: 'pink',
  },
  {
    id: 'rahul-mehta',
    name: 'Rahul Mehta',
    initials: 'RM',
    role: 'Web Designer',
    experience: '5 Years',
    location: 'Mumbai, India',
    resumeFile: 'Rahul_Mehta_CV.pdf',
    portfolioStatus: 'Available',
    photoUrl: '/src/assets/images/candidate_rohan_kapoor_1798463336882.jpg',
    skills: [
      'Responsive Web',
      'Typography',
      'Landing Systems',
      'Webflow',
      'Motion Polish',
    ],
    gradient: 'lime',
  },
  {
    id: 'ananya-gupta',
    name: 'Ananya Gupta',
    initials: 'AG',
    role: 'Visual Designer',
    experience: '3 Years',
    location: 'Pune, India',
    resumeFile: 'Ananya_Gupta_CV.pdf',
    portfolioStatus: 'Available',
    photoUrl: '/src/assets/images/candidate_sneha_rao_1798463335424.jpg',
    skills: [
      'Brand Identity',
      'Art Direction',
      'Editorial Layout',
      'Visual Systems',
      'Illustration',
    ],
    gradient: 'peach',
  },
  {
    id: 'arjun-malhotra',
    name: 'Arjun Malhotra',
    initials: 'AM',
    role: 'Product Designer',
    experience: '4 Years',
    location: 'Gurugram, India',
    resumeFile: 'Arjun_Malhotra_CV.pdf',
    portfolioStatus: 'Available',
    skills: [
      'SaaS Workflows',
      'Design Systems',
      'Product Discovery',
      'Figma',
      'Prototyping',
    ],
    gradient: 'sky',
  },
  {
    id: 'sneha-kapoor',
    name: 'Sneha Kapoor',
    initials: 'SK',
    role: 'UI/UX Designer',
    experience: '2 Years',
    location: 'Hyderabad, India',
    resumeFile: 'Sneha_Kapoor_CV.pdf',
    portfolioStatus: 'Available',
    skills: [
      'Wireframing',
      'UI Systems',
      'User Research',
      'Responsive UI',
      'Accessibility',
    ],
    gradient: 'pink',
  },
];

const RESUME_CHECKS = [
  'Experience & Background',
  'Resume Structure',
  'Relevant Design Skills',
  'Role Suitability',
];

const PORTFOLIO_CHECKS = [
  'Case Study Quality',
  'Problem-Solving Approach',
  'Design Process',
  'Visual & Interaction Quality',
  'Portfolio Presentation',
];

const REFERRAL_PLACEHOLDERS = [
  { id: 'ref-saas', label: 'SaaS Product', icon: Cloud },
  { id: 'ref-studio', label: 'Digital Studio', icon: Compass },
  { id: 'ref-platform', label: 'Tech Platform', icon: Layers },
  { id: 'ref-enterprise', label: 'Enterprise Team', icon: Building2 },
];

const DEMO_DURATION_MS = 9500;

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

interface ActiveDragState {
  candidateId: string;
  origin: JourneyStage;
  clientX: number;
  clientY: number;
  startX: number;
  startY: number;
  hoverStage: JourneyStage;
}

export function CandidateSelectionWorkspace() {
  const workspaceRef = useRef<HTMLDivElement | null>(null);
  const newZoneRef = useRef<HTMLDivElement | null>(null);
  const auditZoneRef = useRef<HTMLDivElement | null>(null);
  const shortlistZoneRef = useRef<HTMLDivElement | null>(null);
  const aaravNewTileRef = useRef<HTMLDivElement | null>(null);

  // Direct DOM refs driven by deterministic draw(t)
  const ghostCursorRef = useRef<HTMLDivElement | null>(null);
  const ghostRingRef = useRef<HTMLSpanElement | null>(null);
  const demoCardRef = useRef<HTMLDivElement | null>(null);
  const demoToastRef = useRef<HTMLDivElement | null>(null);

  const [demoRunning, setDemoRunning] = useState(true);
  const [prefersReduced, setPrefersReduced] = useState(false);

  // Interactive user state (independent of demo loop)
  const [candidateStages, setCandidateStages] = useState<Record<string, JourneyStage>>(
    () => {
      const map: Record<string, JourneyStage> = {};
      INDIAN_CANDIDATES.forEach((c) => {
        map[c.id] = 'new';
      });
      return map;
    },
  );
  const [referredIds, setReferredIds] = useState<string[]>([]);

  // Demo discrete visual snapshot flags (only updated when crossing stage thresholds)
  const [demoStage, setDemoStage] = useState<'new' | 'audit' | 'shortlist' | 'referral'>(
    'new',
  );
  const [demoResumeChecksLit, setDemoResumeChecksLit] = useState(0);
  const [demoPortfolioChecksLit, setDemoPortfolioChecksLit] = useState(0);
  const [demoAuditDone, setDemoAuditDone] = useState(false);
  const [demoDropZone, setDemoDropZone] = useState<JourneyStage | null>(null);
  const [demoAaravHovered, setDemoAaravHovered] = useState(false);
  const [demoAaravMoving, setDemoAaravMoving] = useState(false);
  const [demoToastText, setDemoToastText] = useState({
    title: 'Resume Submitted Successfully',
    subtitle: 'Aarav_Sharma_CV.pdf moved to UXD Audit Workspace',
  });
  const [demoCounts, setDemoCounts] = useState({
    total: 6,
    audited: 0,
    shortlisted: 0,
    referrals: 0,
  });

  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [toastInfo, setToastInfo] = useState<{ title: string; subtitle: string } | null>(
    null,
  );
  const [activeDrag, setActiveDrag] = useState<ActiveDragState | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const rafRef = useRef<number | null>(null);
  const startPerfRef = useRef<number>(0);
  const toastTimerRef = useRef<number | null>(null);

  const lastRef = useRef({
    stage: 'new' as 'new' | 'audit' | 'shortlist' | 'referral',
    rLit: 0,
    pLit: 0,
    auditDone: false,
    dropZone: null as JourneyStage | null,
    hovered: false,
    moving: false,
    toastKey: '',
    audited: 0,
    shortlisted: 0,
    referrals: 0,
  });

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => {
      setPrefersReduced(mq.matches);
      if (mq.matches) {
        setDemoRunning(false);
      }
    };
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const showToast = useCallback((title: string, subtitle: string) => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToastInfo({ title, subtitle });
    toastTimerRef.current = window.setTimeout(() => {
      setToastInfo(null);
    }, 3000);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const resetDemoVisuals = useCallback(() => {
    if (ghostCursorRef.current) ghostCursorRef.current.style.opacity = '0';
    if (demoCardRef.current) demoCardRef.current.style.opacity = '0';
    if (demoToastRef.current) {
      demoToastRef.current.style.opacity = '0';
      demoToastRef.current.style.transform = 'translate3d(0, 10px, 0)';
    }
    setDemoStage('new');
    setDemoResumeChecksLit(0);
    setDemoPortfolioChecksLit(0);
    setDemoAuditDone(false);
    setDemoDropZone(null);
    setDemoAaravHovered(false);
    setDemoAaravMoving(false);
    setDemoCounts({ total: 6, audited: 0, shortlisted: 0, referrals: 0 });
    lastRef.current = {
      stage: 'new',
      rLit: 0,
      pLit: 0,
      auditDone: false,
      dropZone: null,
      hovered: false,
      moving: false,
      toastKey: '',
      audited: 0,
      shortlisted: 0,
      referrals: 0,
    };
  }, []);

  // Deterministic time-based animation engine: draw(t) where 0 <= t < 9500
  const draw = useCallback((t: number) => {
    const ws = workspaceRef.current;
    const newZ = newZoneRef.current;
    const auditZ = auditZoneRef.current;
    const shortZ = shortlistZoneRef.current;
    const cursor = ghostCursorRef.current;
    const ring = ghostRingRef.current;
    const card = demoCardRef.current;
    const toast = demoToastRef.current;

    if (!ws || !newZ || !auditZ || !shortZ || !cursor || !card) return;

    const wsRect = ws.getBoundingClientRect();
    const auditRect = auditZ.getBoundingClientRect();
    const shortRect = shortZ.getBoundingClientRect();
    const tileEl = aaravNewTileRef.current;
    const tileRect = tileEl ? tileEl.getBoundingClientRect() : newZ.getBoundingClientRect();

    const aaravX = tileEl ? tileRect.left - wsRect.left : 24;
    const aaravY = tileEl ? tileRect.top - wsRect.top : 140;
    const aaravW = Math.min(280, Math.max(200, tileRect.width || 240));
    const aaravH = 76;

    const auditAnchorX = auditRect.left - wsRect.left + Math.max(12, auditRect.width * 0.5 - 120);
    const auditAnchorY = auditRect.top - wsRect.top + 66;

    const shortAnchorX = shortRect.left - wsRect.left + Math.max(12, shortRect.width * 0.5 - 120);
    const shortAnchorY = shortRect.top - wsRect.top + 66;

    let stage: 'new' | 'audit' | 'shortlist' | 'referral' = 'new';
    let rLit = 0;
    let pLit = 0;
    let auditDone = false;
    let dropZone: JourneyStage | null = null;
    let hovered = false;
    let moving = false;

    let cardVisible = false;
    let cardX = aaravX;
    let cardY = aaravY;
    let cursorX = aaravX + aaravW * 0.72 + 40;
    let cursorY = aaravY + aaravH * 0.5 + 32;
    let cursorOpacity = 0;
    let cursorPressed = false;

    let toastAlpha = 0;
    let toastKey = '';
    let toastTitle = 'Resume Submitted Successfully';
    let toastSub = 'Aarav_Sharma_CV.pdf moved to UXD Audit Workspace';

    let audited = 0;
    let shortlisted = 0;
    let referrals = 0;

    if (t < 1000) {
      // 0–1s: Cursor approaches Aarav's resume
      const p = easeOutCubic(t / 850);
      cursorX = lerp(aaravX + aaravW * 0.75 + 36, aaravX + aaravW * 0.5, p);
      cursorY = lerp(aaravY + 62, aaravY + aaravH * 0.5, p);
      cursorOpacity = easeOutCubic(t / 280);
      hovered = t >= 620;
    } else if (t < 2000) {
      // 1–2s: Resume card is selected & dragged toward Audit Workspace
      const p = easeInOutCubic((t - 1000) / 1000);
      cardVisible = true;
      moving = true;
      cardX = lerp(aaravX, auditAnchorX, p);
      cardY = lerp(aaravY, auditAnchorY, p);
      cursorX = cardX + 120;
      cursorY = cardY + 38;
      cursorOpacity = 1;
      cursorPressed = true;
      dropZone = p > 0.35 ? 'audit' : null;
    } else if (t < 3000) {
      // 2–3s: Card enters UXD Audit Workspace & Resume Submitted toast appears
      stage = 'audit';
      moving = true;
      dropZone = t < 2450 ? 'audit' : null;
      cursorX = auditAnchorX + 140;
      cursorY = auditAnchorY + 34;
      cursorOpacity = 1 - clamp01((t - 2600) / 380);
      toastKey = 'submitted';
      toastTitle = 'Resume Submitted Successfully';
      toastSub = 'Aarav_Sharma_CV.pdf entered UXD Audit Workspace';
      toastAlpha = easeOutCubic((t - 2050) / 260) * (1 - clamp01((t - 2800) / 200));
    } else if (t < 4500) {
      // 3–4.5s: Profile expands & Resume + Portfolio checks activate sequentially
      stage = 'audit';
      moving = true;
      const p = clamp01((t - 3000) / 1400);
      rLit = Math.min(4, Math.floor(p * 6.5));
      pLit = p > 0.38 ? Math.min(5, Math.floor(((p - 0.38) / 0.62) * 5.8)) : 0;
    } else if (t < 5500) {
      // 4.5–5.5s: Profile Audit Completed confirmation
      stage = 'audit';
      moving = true;
      rLit = 4;
      pLit = 5;
      auditDone = true;
      audited = 1;
      toastKey = 'audited';
      toastTitle = 'Profile Audit Completed';
      toastSub = 'Resume & portfolio evaluation complete for Aarav Sharma';
      toastAlpha = easeOutCubic((t - 4550) / 260) * (1 - clamp01((t - 5300) / 200));
    } else if (t < 6500) {
      // 5.5–6.5s: Candidate moves into Shortlisted Candidates
      const p = easeInOutCubic((t - 5500) / 850);
      audited = 1;
      if (p < 0.85) {
        stage = 'audit';
        moving = true;
        rLit = 4;
        pLit = 5;
        auditDone = true;
        cardVisible = true;
        cardX = lerp(auditAnchorX, shortAnchorX, p);
        cardY = lerp(auditAnchorY, shortAnchorY, p);
        cursorX = cardX + 120;
        cursorY = cardY + 38;
        cursorOpacity = 1;
        cursorPressed = true;
        dropZone = p > 0.3 ? 'shortlisted' : null;
      } else {
        stage = 'shortlist';
        moving = true;
        shortlisted = 1;
      }
    } else if (t < 7500) {
      // 6.5–7.5s: Candidate transitions into Company Referrals
      stage = 'referral';
      moving = true;
      audited = 1;
      shortlisted = 1;
      referrals = t >= 7050 ? 1 : 0;
    } else if (t < 8600) {
      // 7.5–8.6s: Profile Shared status & notification appear
      stage = 'referral';
      moving = true;
      audited = 1;
      shortlisted = 1;
      referrals = 1;
      toastKey = 'shared';
      toastTitle = 'Profile Shared with Hiring Companies';
      toastSub = 'Your profile has been shared with relevant companies for consideration.';
      toastAlpha = easeOutCubic((t - 7550) / 300) * (1 - clamp01((t - 8350) / 250));
    } else {
      // 8.6–9.5s: Smooth reset back to Stage 01
      stage = 'new';
      moving = false;
      audited = 0;
      shortlisted = 0;
      referrals = 0;
    }

    // Apply direct DOM transforms
    card.style.opacity = cardVisible ? '1' : '0';
    card.style.width = `${aaravW.toFixed(1)}px`;
    card.style.transform = `translate3d(${cardX.toFixed(1)}px, ${cardY.toFixed(1)}px, 0) scale(${cursorPressed ? 1.03 : 1})`;

    cursor.style.opacity = cursorOpacity.toFixed(2);
    cursor.style.transform = `translate3d(${cursorX.toFixed(1)}px, ${cursorY.toFixed(1)}px, 0) scale(${cursorPressed ? 0.9 : 1})`;

    if (ring) {
      ring.style.opacity = cursorPressed ? '0.9' : '0';
      ring.style.transform = `scale(${cursorPressed ? 1.15 : 0.65})`;
    }

    if (toast) {
      toast.style.opacity = toastAlpha.toFixed(2);
      toast.style.transform = `translate3d(0, ${lerp(10, 0, toastAlpha).toFixed(1)}px, 0)`;
    }

    const last = lastRef.current;
    if (last.stage !== stage) {
      last.stage = stage;
      setDemoStage(stage);
    }
    if (last.rLit !== rLit) {
      last.rLit = rLit;
      setDemoResumeChecksLit(rLit);
    }
    if (last.pLit !== pLit) {
      last.pLit = pLit;
      setDemoPortfolioChecksLit(pLit);
    }
    if (last.auditDone !== auditDone) {
      last.auditDone = auditDone;
      setDemoAuditDone(auditDone);
    }
    if (last.dropZone !== dropZone) {
      last.dropZone = dropZone;
      setDemoDropZone(dropZone);
    }
    if (last.hovered !== hovered) {
      last.hovered = hovered;
      setDemoAaravHovered(hovered);
    }
    if (last.moving !== moving) {
      last.moving = moving;
      setDemoAaravMoving(moving);
    }
    if (last.toastKey !== toastKey && toastKey) {
      last.toastKey = toastKey;
      setDemoToastText({ title: toastTitle, subtitle: toastSub });
    }
    if (
      last.audited !== audited ||
      last.shortlisted !== shortlisted ||
      last.referrals !== referrals
    ) {
      last.audited = audited;
      last.shortlisted = shortlisted;
      last.referrals = referrals;
      setDemoCounts({ total: 6, audited, shortlisted, referrals });
    }
  }, []);

  useEffect(() => {
    if (!demoRunning || activeDrag || prefersReduced) {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      resetDemoVisuals();
      return;
    }

    startPerfRef.current = performance.now();

    const tick = (now: number) => {
      const elapsed = (now - startPerfRef.current) % DEMO_DURATION_MS;
      draw(elapsed);
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [demoRunning, activeDrag, prefersReduced, draw, resetDemoVisuals]);

  // Move candidate between stages (for real drag drops & tap/keyboard)
  const moveCandidateToStage = useCallback(
    (candidate: RecruitmentCandidate, target: JourneyStage) => {
      setCandidateStages((prev) => ({ ...prev, [candidate.id]: target }));

      if (target === 'audit') {
        setReferredIds((prev) => prev.filter((id) => id !== candidate.id));
        showToast(
          'Resume Submitted Successfully',
          `${candidate.name} moved to UXD Audit Workspace.`,
        );
      } else if (target === 'shortlisted') {
        setReferredIds((prev) =>
          prev.includes(candidate.id) ? prev : [...prev, candidate.id],
        );
        showToast(
          'Profile Shared with Hiring Companies',
          `${candidate.name} shortlisted and shared for consideration.`,
        );
      } else {
        setReferredIds((prev) => prev.filter((id) => id !== candidate.id));
        showToast(
          'Returned to New Applications',
          `${candidate.name} is back in the intake queue.`,
        );
      }
    },
    [showToast],
  );

  const detectStageAtPoint = (x: number, y: number): JourneyStage => {
    const check = (ref: React.RefObject<HTMLDivElement | null>) => {
      const r = ref.current?.getBoundingClientRect();
      if (!r) return false;
      return x >= r.left - 10 && x <= r.right + 10 && y >= r.top - 10 && y <= r.bottom + 10;
    };
    if (check(shortlistZoneRef)) return 'shortlisted';
    if (check(auditZoneRef)) return 'audit';
    return 'new';
  };

  const beginDrag = (
    e: React.PointerEvent<HTMLElement>,
    candidateId: string,
    origin: JourneyStage,
  ) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    if (demoRunning) {
      setDemoRunning(false);
    }
    e.currentTarget.setPointerCapture(e.pointerId);
    setActiveDrag({
      candidateId,
      origin,
      clientX: e.clientX,
      clientY: e.clientY,
      startX: e.clientX,
      startY: e.clientY,
      hoverStage: origin,
    });
  };

  const moveDrag = (e: React.PointerEvent<HTMLElement>) => {
    if (!activeDrag) return;
    const hoverStage = detectStageAtPoint(e.clientX, e.clientY);
    setActiveDrag((prev) =>
      prev
        ? { ...prev, clientX: e.clientX, clientY: e.clientY, hoverStage }
        : null,
    );
  };

  const endDrag = (e: React.PointerEvent<HTMLElement>) => {
    if (!activeDrag) return;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore if capture already released
    }

    const candidate = INDIAN_CANDIDATES.find((c) => c.id === activeDrag.candidateId);
    const dist = Math.hypot(
      e.clientX - activeDrag.startX,
      e.clientY - activeDrag.startY,
    );

    if (candidate) {
      if (dist < 8) {
        // Gentle tap advances stage sequentially (New → Audit → Shortlisted → New)
        const nextStage: JourneyStage =
          activeDrag.origin === 'new'
            ? 'audit'
            : activeDrag.origin === 'audit'
              ? 'shortlisted'
              : 'new';
        moveCandidateToStage(candidate, nextStage);
      } else if (activeDrag.hoverStage !== activeDrag.origin) {
        moveCandidateToStage(candidate, activeDrag.hoverStage);
      }
    }

    setActiveDrag(null);
  };

  const resumeDemo = () => {
    const resetMap: Record<string, JourneyStage> = {};
    INDIAN_CANDIDATES.forEach((c) => {
      resetMap[c.id] = 'new';
    });
    setCandidateStages(resetMap);
    setReferredIds([]);
    setSearchQuery('');
    setToastInfo(null);
    setDemoRunning(true);
  };

  const matchesSearch = (c: RecruitmentCandidate) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      c.name.toLowerCase().includes(q) ||
      c.role.toLowerCase().includes(q) ||
      c.location.toLowerCase().includes(q)
    );
  };

  const newAppsList = INDIAN_CANDIDATES.filter(
    (c) => candidateStages[c.id] === 'new' && matchesSearch(c),
  );
  const auditList = INDIAN_CANDIDATES.filter((c) => candidateStages[c.id] === 'audit');
  const shortlistedList = INDIAN_CANDIDATES.filter(
    (c) => candidateStages[c.id] === 'shortlisted',
  );

  // Live vs Demo counters
  const stats = demoRunning
    ? demoCounts
    : {
        total: INDIAN_CANDIDATES.length,
        audited: auditList.length + shortlistedList.length,
        shortlisted: shortlistedList.length,
        referrals: referredIds.length,
      };

  const aarav = INDIAN_CANDIDATES[0];
  const draggedCandidate = activeDrag
    ? INDIAN_CANDIDATES.find((c) => c.id === activeDrag.candidateId) ?? null
    : null;

  const activeDropZone = activeDrag?.hoverStage ?? demoDropZone;
  const auditCandidateToShow = demoRunning
    ? demoStage === 'audit'
      ? aarav
      : null
    : auditList[0] ?? null;
  const shortlistCandidateToShow = demoRunning
    ? demoStage === 'shortlist' || demoStage === 'referral'
      ? aarav
      : null
    : shortlistedList[0] ?? null;
  const isReferralActive = demoRunning
    ? demoStage === 'referral'
    : shortlistedList.length > 0;

  return (
    <section
      id="selection-workspace"
      aria-label="UXD Vault Candidate Recruitment Journey"
      className="relative scroll-mt-24 border-t border-white/[0.06] bg-[#060705] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mx-auto max-w-[700px] text-center">
          <p className="text-[11.5px] font-medium uppercase tracking-[0.2em] text-[#A5A69F]">
            Candidate Recruitment Journey
          </p>
          <h2 className="mt-3 text-balance text-[32px] font-medium leading-[1.1] tracking-[-0.03em] text-[#F6F8F1] sm:text-[44px] lg:text-[50px]">
            Your Design Career.{' '}
            <span className="font-serif text-[1.12em] font-normal italic text-[#F6F8F1]">
              Our Recruitment Support.
            </span>
          </h2>
          <p className="mt-3.5 text-[15px] leading-[1.6] text-[#A5A69F] sm:text-[16px]">
            From profile submission to the right career opportunity. Drag or tap any
            candidate card to move them through all three recruitment stages.
          </p>
        </div>

        {/* Main Glassmorphic Recruitment Workspace */}
        <div
          ref={workspaceRef}
          className="uxd-cs-workspace relative mt-12 overflow-hidden rounded-[26px] p-4 sm:p-6 lg:mt-14 lg:rounded-[30px] lg:p-7"
        >
          {/* Workspace Header */}
          <div className="flex flex-col gap-4 border-b border-white/[0.07] pb-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="min-w-0">
              <p className="text-[16px] font-medium tracking-[-0.015em] text-[#F6F8F1]">
                UXD Vault
              </p>
              <p className="text-[12px] text-[#A5A69F]">
                Candidate Recruitment Workspace · From profile submission to the right career opportunity.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
              {/* Working Search */}
              {searchOpen ? (
                <div className="flex items-center gap-1.5 rounded-full border border-white/[0.12] bg-white/[0.06] px-3 py-1.5">
                  <Search className="h-3.5 w-3.5 text-[#A5A69F]" strokeWidth={1.7} />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => {
                      setDemoRunning(false);
                      setSearchQuery(e.target.value);
                    }}
                    placeholder="Search candidates"
                    aria-label="Search candidates"
                    className="w-[120px] bg-transparent text-[12px] text-[#F6F8F1] placeholder:text-[#A5A69F]/70 focus:outline-none"
                  />
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => {
                      setSearchQuery('');
                      setSearchOpen(false);
                    }}
                    className="cursor-pointer text-[#A5A69F] hover:text-[#F6F8F1]"
                  >
                    <X className="h-3.5 w-3.5" strokeWidth={1.7} />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  aria-label="Search candidates"
                  onClick={() => setSearchOpen(true)}
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/[0.09] bg-white/[0.04] text-[#A5A69F] transition-colors hover:border-white/25 hover:text-[#F6F8F1]"
                >
                  <Search className="h-3.5 w-3.5" strokeWidth={1.75} />
                </button>
              )}

              {/* Play / Pause Demo */}
              {!prefersReduced && (
                <button
                  type="button"
                  onClick={() => (demoRunning ? setDemoRunning(false) : resumeDemo())}
                  className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full border border-white/[0.12] bg-white/[0.06] px-3 text-[11.5px] font-medium text-[#F6F8F1] transition-colors hover:bg-white/[0.12]"
                >
                  {demoRunning ? (
                    <>
                      <Pause className="h-3 w-3" strokeWidth={1.85} />
                      <span>Pause</span>
                    </>
                  ) : (
                    <>
                      <RotateCcw className="h-3 w-3" strokeWidth={1.85} />
                      <span>Play Demo</span>
                    </>
                  )}
                </button>
              )}

              <div
                aria-hidden="true"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.14] bg-white/[0.08] text-[10.5px] font-medium text-[#F6F8F1]"
              >
                UV
              </div>
            </div>
          </div>

          {/* Minimal Top KPI Counters Strip */}
          <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
            {[
              { label: 'Total Applications', value: stats.total, active: true },
              { label: 'Profiles Audited', value: stats.audited, active: stats.audited > 0 },
              {
                label: 'Candidates Shortlisted',
                value: stats.shortlisted,
                active: stats.shortlisted > 0,
              },
              {
                label: 'Company Referrals',
                value: stats.referrals,
                active: stats.referrals > 0,
              },
            ].map((kpi) => (
              <div
                key={kpi.label}
                className="flex items-center justify-between rounded-[14px] border border-white/[0.07] bg-white/[0.03] px-3.5 py-2.5"
              >
                <span className="truncate text-[11px] text-[#A5A69F]">{kpi.label}</span>
                <span
                  className={`ml-2 shrink-0 text-[15px] font-medium tabular-nums ${
                    kpi.active ? 'text-[#F6F8F1]' : 'text-[#A5A69F]'
                  }`}
                >
                  {kpi.value}
                </span>
              </div>
            ))}
          </div>

          {/* 3-STAGE CONNECTED RECRUITMENT PIPELINE */}
          <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-[0.95fr_1.15fr_1.05fr]">
            {/* =====================================================
                STAGE 01 – NEW APPLICATIONS (SUBMIT YOUR RESUME)
               ===================================================== */}
            <div
              ref={newZoneRef}
              className={`uxd-cs-shelf flex min-h-[380px] flex-col rounded-[22px] p-4 transition-all duration-300 ${
                activeDropZone === 'new'
                  ? 'border-white/30 bg-white/[0.06]'
                  : ''
              }`}
            >
              <div className="mb-3.5 flex items-center justify-between gap-2">
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#A5A69F]">
                    01 · Submit
                  </p>
                  <h3 className="text-[14px] font-medium text-[#F6F8F1]">
                    New Applications
                  </h3>
                </div>
                <span className="rounded-full bg-white/[0.08] px-2 py-0.5 text-[10.5px] font-medium tabular-nums text-[#F6F8F1]">
                  {demoRunning
                    ? demoStage === 'new'
                      ? 6
                      : 5
                    : newAppsList.length}
                </span>
              </div>

              <div className="flex flex-1 flex-col gap-2.5 overflow-y-auto pr-0.5">
                {newAppsList.map((candidate) => {
                  const isAarav = candidate.id === 'aarav-sharma';
                  const hiddenInDemo = isAarav && demoRunning && demoAaravMoving;
                  const hoveredInDemo = isAarav && demoRunning && demoAaravHovered;
                  const dragged = activeDrag?.candidateId === candidate.id;

                  return (
                    <div
                      key={candidate.id}
                      ref={isAarav ? aaravNewTileRef : undefined}
                      onPointerDown={(e) => beginDrag(e, candidate.id, 'new')}
                      onPointerMove={moveDrag}
                      onPointerUp={endDrag}
                      onPointerCancel={endDrag}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setDemoRunning(false);
                          moveCandidateToStage(candidate, 'audit');
                        }
                      }}
                      aria-label={`Drag or press Enter to send ${candidate.name} to UXD Audit Workspace`}
                      style={{ background: CARD_GRADIENTS[candidate.gradient] }}
                      className={`group flex cursor-grab touch-none select-none items-center justify-between gap-2.5 rounded-[15px] p-3 text-[#111111] shadow-[0_12px_28px_-14px_rgba(0,0,0,0.48)] transition-all duration-200 active:cursor-grabbing ${
                        hiddenInDemo || dragged
                          ? 'opacity-20'
                          : hoveredInDemo
                            ? 'scale-[1.015] brightness-[1.03] shadow-[0_18px_36px_-16px_rgba(0,0,0,0.62)]'
                            : 'hover:brightness-[1.03] hover:shadow-[0_16px_32px_-14px_rgba(0,0,0,0.56)]'
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        <div className="h-10 w-10 shrink-0 overflow-hidden rounded-[11px] bg-black/10">
                          {candidate.photoUrl && !failedImages[candidate.id] ? (
                            <img
                              src={candidate.photoUrl}
                              alt={candidate.name}
                              draggable={false}
                              onError={() =>
                                setFailedImages((prev) => ({
                                  ...prev,
                                  [candidate.id]: true,
                                }))
                              }
                              className="h-full w-full object-cover object-top grayscale"
                            />
                          ) : (
                            <div className="flex h-full w-full items-center justify-center bg-[#111111]/12 text-[11px] font-semibold text-[#111111]">
                              {candidate.initials}
                            </div>
                          )}
                        </div>
                        <div className="min-w-0">
                          <p className="truncate text-[13px] font-semibold text-[#111111]">
                            {candidate.name}
                          </p>
                          <p className="truncate text-[11px] font-medium text-[#2E312B]">
                            {candidate.role}
                          </p>
                          <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[10px] text-[#3A3D37]">
                            <span className="inline-flex items-center gap-1 truncate">
                              <FileText className="h-2.5 w-2.5 shrink-0" strokeWidth={1.85} />
                              {candidate.resumeFile}
                            </span>
                            <span className="inline-flex items-center gap-0.5 font-medium text-[#111111]">
                              <Globe className="h-2.5 w-2.5" strokeWidth={1.85} />
                              {candidate.portfolioStatus}
                            </span>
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
                {newAppsList.length === 0 && (
                  <p className="py-10 text-center text-[12px] text-[#A5A69F]">
                    No applications waiting.
                  </p>
                )}
              </div>
            </div>

            {/* =====================================================
                STAGE 02 – UXD AUDIT WORKSPACE (PROFILE EVALUATION)
               ===================================================== */}
            <div
              ref={auditZoneRef}
              className={`uxd-cs-shelf flex min-h-[380px] flex-col rounded-[22px] p-4 transition-all duration-300 ${
                activeDropZone === 'audit'
                  ? 'border-white/35 bg-white/[0.08] shadow-[inset_0_0_36px_rgba(255,255,255,0.06)]'
                  : ''
              }`}
            >
              <div className="mb-3.5 flex items-center justify-between gap-2">
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#A5A69F]">
                    02 · Evaluation
                  </p>
                  <h3 className="text-[14px] font-medium text-[#F6F8F1]">
                    UXD Audit Workspace
                  </h3>
                </div>
                {auditCandidateToShow && (demoRunning ? demoAuditDone : true) && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-[#7E9A74]/45 bg-[#7E9A74]/18 px-2 py-0.5 text-[10px] font-medium text-[#F6F8F1]">
                    <Check className="h-2.5 w-2.5 text-[#7E9A74]" strokeWidth={2.5} />
                    Audit Completed
                  </span>
                )}
              </div>

              {!auditCandidateToShow ? (
                <div
                  className={`flex flex-1 flex-col items-center justify-center rounded-[18px] border border-dashed px-4 text-center transition-colors ${
                    activeDropZone === 'audit'
                      ? 'border-white/40 bg-white/[0.04]'
                      : 'border-white/[0.1]'
                  }`}
                >
                  <p className="text-[12.5px] text-[#A5A69F]">
                    Drop an application here to review resume &amp; portfolio.
                  </p>
                </div>
              ) : (
                <article
                  onPointerDown={
                    !demoRunning
                      ? (e) => beginDrag(e, auditCandidateToShow.id, 'audit')
                      : undefined
                  }
                  onPointerMove={!demoRunning ? moveDrag : undefined}
                  onPointerUp={!demoRunning ? endDrag : undefined}
                  onPointerCancel={!demoRunning ? endDrag : undefined}
                  role={!demoRunning ? 'button' : undefined}
                  tabIndex={!demoRunning ? 0 : undefined}
                  onKeyDown={
                    !demoRunning
                      ? (e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            moveCandidateToStage(auditCandidateToShow, 'shortlisted');
                          }
                        }
                      : undefined
                  }
                  style={{ background: CARD_GRADIENTS.pink }}
                  className={`flex flex-1 flex-col justify-between rounded-[18px] p-4 text-[#111111] shadow-[0_20px_44px_-18px_rgba(0,0,0,0.58)] transition-all duration-300 ${
                    !demoRunning ? 'cursor-grab touch-none select-none active:cursor-grabbing' : ''
                  }`}
                >
                  <div>
                    {/* Candidate Summary Header */}
                    <div className="flex items-center gap-3 border-b border-black/[0.08] pb-3.5">
                      <div className="h-12 w-12 shrink-0 overflow-hidden rounded-[13px] bg-black/10">
                        {auditCandidateToShow.photoUrl &&
                        !failedImages[auditCandidateToShow.id] ? (
                          <img
                            src={auditCandidateToShow.photoUrl}
                            alt={auditCandidateToShow.name}
                            draggable={false}
                            className="h-full w-full object-cover object-top grayscale"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center bg-[#111111]/12 text-[13px] font-semibold text-[#111111]">
                            {auditCandidateToShow.initials}
                          </div>
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <h4 className="truncate text-[15px] font-semibold text-[#111111]">
                          {auditCandidateToShow.name}
                        </h4>
                        <p className="truncate text-[11.5px] font-medium text-[#2E312B]">
                          {auditCandidateToShow.role} · {auditCandidateToShow.experience}
                        </p>
                        <p className="mt-0.5 inline-flex items-center gap-1 text-[10.5px] text-[#3A3D37]">
                          <MapPin className="h-2.5 w-2.5" strokeWidth={1.85} />
                          {auditCandidateToShow.location}
                        </p>
                      </div>
                    </div>

                    {/* Resume Review Checklist */}
                    <div className="mt-3.5">
                      <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#3A3D37]">
                        Resume Review
                      </p>
                      <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                        {RESUME_CHECKS.map((item, idx) => {
                          const lit = demoRunning ? idx < demoResumeChecksLit : true;
                          return (
                            <div
                              key={item}
                              className={`flex items-center gap-1.5 rounded-[10px] px-2.5 py-1.5 text-[10.5px] font-medium transition-all duration-200 ${
                                lit
                                  ? 'bg-[#111111] text-[#F6F8F1]'
                                  : 'bg-white/55 text-[#3A3D37]'
                              }`}
                            >
                              <Check
                                className={`h-3 w-3 shrink-0 ${
                                  lit ? 'text-[#BDE46C]' : 'text-[#111111]/25'
                                }`}
                                strokeWidth={2.5}
                              />
                              <span className="truncate">{item}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Portfolio Review Checklist */}
                    <div className="mt-3.5">
                      <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#3A3D37]">
                        Portfolio Review
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {PORTFOLIO_CHECKS.map((item, idx) => {
                          const lit = demoRunning ? idx < demoPortfolioChecksLit : true;
                          return (
                            <span
                              key={item}
                              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-medium transition-all duration-200 ${
                                lit
                                  ? 'bg-[#111111] text-[#F6F8F1]'
                                  : 'bg-white/55 text-[#3A3D37]'
                              }`}
                            >
                              <Check
                                className={`h-2.5 w-2.5 ${
                                  lit ? 'text-[#BDE46C]' : 'text-[#111111]/25'
                                }`}
                                strokeWidth={2.5}
                              />
                              {item}
                            </span>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {!demoRunning && (
                    <p className="mt-3 border-t border-black/[0.08] pt-2.5 text-[10.5px] font-medium text-[#2E312B]">
                      Drag or tap card to shortlist &amp; refer to companies →
                    </p>
                  )}
                </article>
              )}
            </div>

            {/* =====================================================
                STAGE 03 – SHORTLISTED & COMPANY REFERRALS
               ===================================================== */}
            <div
              ref={shortlistZoneRef}
              className={`uxd-cs-shelf flex min-h-[380px] flex-col justify-between gap-4 rounded-[22px] p-4 transition-all duration-300 ${
                activeDropZone === 'shortlisted'
                  ? 'border-white/35 bg-white/[0.08] shadow-[inset_0_0_36px_rgba(255,255,255,0.06)]'
                  : ''
              }`}
            >
              <div>
                <div className="mb-3.5 flex items-center justify-between gap-2">
                  <div>
                    <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#A5A69F]">
                      03 · Match &amp; Share
                    </p>
                    <h3 className="text-[14px] font-medium text-[#F6F8F1]">
                      Shortlisted Candidates
                    </h3>
                  </div>
                  <span className="rounded-full bg-white/[0.08] px-2 py-0.5 text-[10.5px] font-medium tabular-nums text-[#F6F8F1]">
                    {stats.shortlisted}
                  </span>
                </div>

                {!shortlistCandidateToShow ? (
                  <div
                    className={`flex min-h-[168px] flex-col items-center justify-center rounded-[18px] border border-dashed px-4 text-center transition-colors ${
                      activeDropZone === 'shortlisted'
                        ? 'border-white/40 bg-white/[0.04]'
                        : 'border-white/[0.1]'
                    }`}
                  >
                    <p className="text-[12.5px] text-[#A5A69F]">
                      Audited candidates move here for shortlisting &amp; referral.
                    </p>
                  </div>
                ) : (
                  <article
                    onPointerDown={
                      !demoRunning
                        ? (e) => beginDrag(e, shortlistCandidateToShow.id, 'shortlisted')
                        : undefined
                    }
                    onPointerMove={!demoRunning ? moveDrag : undefined}
                    onPointerUp={!demoRunning ? endDrag : undefined}
                    onPointerCancel={!demoRunning ? endDrag : undefined}
                    role={!demoRunning ? 'button' : undefined}
                    tabIndex={!demoRunning ? 0 : undefined}
                    onKeyDown={
                      !demoRunning
                        ? (e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              moveCandidateToStage(shortlistCandidateToShow, 'new');
                            }
                          }
                        : undefined
                    }
                    style={{ background: CARD_GRADIENTS.lime }}
                    className={`rounded-[18px] p-4 text-[#111111] shadow-[0_20px_44px_-18px_rgba(0,0,0,0.58)] ${
                      !demoRunning ? 'cursor-grab touch-none select-none active:cursor-grabbing' : ''
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2.5">
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="h-11 w-11 shrink-0 overflow-hidden rounded-[12px] bg-black/10">
                          {shortlistCandidateToShow.photoUrl &&
                          !failedImages[shortlistCandidateToShow.id] ? (
                            <img
                              src={shortlistCandidateToShow.photoUrl}
                              alt={shortlistCandidateToShow.name}
                              draggable={false}
                              className="h-full w-full object-cover object-top grayscale"
                            />
                          ) : (
                            <div className="flex h-full w-full items-center justify-center bg-[#111111]/12 text-[11px] font-semibold text-[#111111]">
                              {shortlistCandidateToShow.initials}
                            </div>
                          )}
                        </div>
                        <div className="min-w-0">
                          <h4 className="truncate text-[14.5px] font-semibold text-[#111111]">
                            {shortlistCandidateToShow.name}
                          </h4>
                          <p className="truncate text-[11.5px] font-medium text-[#2E312B]">
                            {shortlistCandidateToShow.role} ·{' '}
                            {shortlistCandidateToShow.experience}
                          </p>
                          <p className="text-[10.5px] text-[#3A3D37]">
                            {shortlistCandidateToShow.location}
                          </p>
                        </div>
                      </div>

                      <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#111111] px-2.5 py-0.5 text-[10px] font-medium text-[#F6F8F1]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#BDE46C]" />
                        {isReferralActive ? 'Profile Shared' : 'Shortlisted'}
                      </span>
                    </div>

                    <div className="mt-3 flex flex-wrap gap-1">
                      {shortlistCandidateToShow.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full bg-white/70 px-2.5 py-0.5 text-[9.5px] font-medium text-[#111111]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>

                    <div className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1 border-t border-black/[0.08] pt-2.5 text-[10px] text-[#2E312B]">
                      <span>Resume: Reviewed</span>
                      <span>·</span>
                      <span>Portfolio: Reviewed</span>
                      <span>·</span>
                      <span className="font-semibold text-[#111111]">Audit Completed</span>
                    </div>
                  </article>
                )}
              </div>

              {/* Company Referral Area */}
              <div
                style={
                  isReferralActive
                    ? { background: CARD_GRADIENTS.sky }
                    : undefined
                }
                className={`rounded-[16px] p-3.5 transition-all duration-300 ${
                  isReferralActive
                    ? 'text-[#111111] shadow-[0_14px_30px_-14px_rgba(0,0,0,0.45)]'
                    : 'border border-white/[0.07] bg-white/[0.025]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 text-[11px] font-semibold ${
                      isReferralActive ? 'text-[#111111]' : 'text-[#F6F8F1]'
                    }`}
                  >
                    <Send
                      className={`h-3 w-3 ${
                        isReferralActive ? 'text-[#111111]' : 'text-[#A5A69F]'
                      }`}
                      strokeWidth={1.9}
                    />
                    Company Referrals
                  </span>
                  <span
                    className={`text-[10px] font-medium ${
                      isReferralActive ? 'text-[#2E312B]' : 'text-[#A5A69F]'
                    }`}
                  >
                    {isReferralActive ? 'Shared for consideration' : 'Awaiting shortlist'}
                  </span>
                </div>

                <div className="mt-2.5 grid grid-cols-2 gap-2">
                  {REFERRAL_PLACEHOLDERS.map((co) => {
                    const Icon = co.icon;
                    return (
                      <div
                        key={co.id}
                        className={`flex items-center gap-1.5 rounded-[10px] px-2.5 py-2 text-[10.5px] transition-colors ${
                          isReferralActive
                            ? 'bg-white/75 text-[#111111]'
                            : 'border border-white/[0.06] bg-white/[0.02] text-[#A5A69F]/70'
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
                        <span className="truncate font-medium">{co.label}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* DETERMINISTIC DEMO FLOATING CARD */}
          <div
            ref={demoCardRef}
            aria-hidden="true"
            style={{ opacity: 0, width: 240, background: CARD_GRADIENTS[aarav.gradient] }}
            className="pointer-events-none absolute left-0 top-0 z-30 flex items-center gap-2.5 rounded-[15px] p-3 text-[#111111] shadow-[0_28px_60px_-20px_rgba(0,0,0,0.8)]"
          >
            <div className="h-10 w-10 shrink-0 overflow-hidden rounded-[11px] bg-black/10">
              <img
                src={aarav.photoUrl}
                alt=""
                className="h-full w-full object-cover object-top grayscale"
              />
            </div>
            <div className="min-w-0">
              <p className="truncate text-[13px] font-semibold text-[#111111]">
                {aarav.name}
              </p>
              <p className="truncate text-[11px] font-medium text-[#2E312B]">
                {aarav.role} · {aarav.experience}
              </p>
            </div>
          </div>

          {/* DETERMINISTIC DEMO CURSOR */}
          <div
            ref={ghostCursorRef}
            aria-hidden="true"
            style={{ opacity: 0 }}
            className="pointer-events-none absolute left-0 top-0 z-40 -ml-2 -mt-1 origin-top-left"
          >
            <span
              ref={ghostRingRef}
              style={{ opacity: 0 }}
              className="absolute -left-2 -top-2 h-8 w-8 rounded-full border border-white/45 bg-white/10 transition-all duration-150"
            />
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              className="drop-shadow-[0_4px_12px_rgba(0,0,0,0.75)]"
            >
              <path
                d="M5 3L19 10.5L12.5 13L10 19.5L5 3Z"
                fill="#F6F8F1"
                stroke="#060705"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* DEMO CONFIRMATION TOAST */}
          <div
            ref={demoToastRef}
            aria-hidden="true"
            style={{ opacity: 0 }}
            className="uxd-toast-peach pointer-events-none absolute bottom-5 right-5 z-40 flex max-w-[340px] items-center gap-3 rounded-[16px] px-4 py-3 text-[#111111]"
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#111111] text-[#F9DFCB]">
              <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
            </span>
            <div className="min-w-0">
              <p className="truncate text-[12.5px] font-semibold text-[#111111]">
                {demoToastText.title}
              </p>
              <p className="text-[11px] leading-[1.35] text-[#3E2B20]">
                {demoToastText.subtitle}
              </p>
            </div>
          </div>

          {/* USER INTERACTIVE CONFIRMATION TOAST */}
          {toastInfo && (
            <div
              role="status"
              aria-live="polite"
              className="uxd-toast-peach pointer-events-none absolute bottom-5 right-5 z-50 flex max-w-[340px] items-center gap-3 rounded-[16px] px-4 py-3 text-[#111111]"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#111111] text-[#F9DFCB]">
                <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
              </span>
              <div className="min-w-0">
                <p className="truncate text-[12.5px] font-semibold text-[#111111]">
                  {toastInfo.title}
                </p>
                <p className="text-[11px] leading-[1.35] text-[#3E2B20]">
                  {toastInfo.subtitle}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* 3-Step Storytelling Strip */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3 lg:gap-6">
          {[
            {
              num: '01.',
              title: 'Submit Your Resume',
              desc: 'Share your resume, portfolio and professional details with UXD Vault.',
            },
            {
              num: '02.',
              title: 'We Audit Your Profile',
              desc: 'Our team reviews your resume, portfolio, skills and experience.',
            },
            {
              num: '03.',
              title: 'We Shortlist & Refer You',
              desc: 'Suitable candidates are shortlisted and introduced to relevant hiring companies.',
            },
          ].map((item) => (
            <div
              key={item.num}
              className="rounded-[18px] border border-white/[0.08] bg-[#0E0F0D] p-5"
            >
              <span className="inline-flex rounded-full bg-white/[0.08] px-2.5 py-0.5 text-[11px] font-medium tabular-nums text-[#F6F8F1]">
                {item.num}
              </span>
              <h3 className="mt-3 text-[16px] font-medium text-[#F6F8F1]">
                {item.title}
              </h3>
              <p className="mt-1.5 text-[13px] leading-[1.55] text-[#A5A69F]">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-4 text-center text-[11px] text-[#A5A69F]/75">
          Illustrative Indian sample candidate profiles · Neutral placeholder sector marks shown until verified company logos are supplied.
        </p>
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
          className="pointer-events-none fixed z-[90] flex w-[260px] items-center gap-3 rounded-[16px] p-3.5 text-[#111111] shadow-[0_32px_72px_-20px_rgba(0,0,0,0.85)]"
        >
          <div className="h-10 w-10 shrink-0 overflow-hidden rounded-[11px] bg-black/10">
            {draggedCandidate.photoUrl ? (
              <img
                src={draggedCandidate.photoUrl}
                alt=""
                className="h-full w-full object-cover object-top grayscale"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-[#111111]/12 text-[11px] font-semibold text-[#111111]">
                {draggedCandidate.initials}
              </div>
            )}
          </div>
          <div className="min-w-0">
            <p className="truncate text-[13.5px] font-semibold text-[#111111]">
              {draggedCandidate.name}
            </p>
            <p className="truncate text-[11px] font-medium text-[#2E312B]">
              {draggedCandidate.role} · {draggedCandidate.location}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
