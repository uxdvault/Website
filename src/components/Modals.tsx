import { type FormEvent, useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, X } from 'lucide-react';
import {
  HERO_CANDIDATES,
  SAMPLE_OPPORTUNITIES,
  type DesignCategoryId,
  type HeroCandidate,
} from '../data/siteData';
import { PortfolioPreview } from './PortfolioPreview';

interface CandidateProfileModalProps {
  candidate: HeroCandidate | null;
  onClose: () => void;
  onRequestIntro: (role: string) => void;
}

export function CandidateProfileModal({
  candidate,
  onClose,
  onRequestIntro,
}: CandidateProfileModalProps) {
  useEffect(() => {
    if (!candidate) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [candidate, onClose]);

  if (!candidate) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="candidate-profile-title"
      className="fixed inset-0 z-[75] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[580px] rounded-[26px] border border-white/[0.2] bg-[#101010]/85 p-6 text-white shadow-[0_32px_80px_-24px_rgba(0,0,0,0.95),inset_0_1px_0_rgba(255,255,255,0.2)] backdrop-blur-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close candidate profile"
          className="absolute right-5 top-5 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/[0.18] bg-white/[0.06] text-white transition-colors hover:bg-white hover:text-[#080808]"
        >
          <X className="h-4 w-4" strokeWidth={1.75} />
        </button>

        <div className="flex items-center gap-4 pr-10">
          <img
            src={candidate.photoUrl}
            alt={`${candidate.name} — ${candidate.role}`}
            referrerPolicy="no-referrer"
            className="h-16 w-16 shrink-0 rounded-2xl border border-white/[0.2] object-cover object-top grayscale"
          />
          <div>
            <h2
              id="candidate-profile-title"
              className="text-[22px] font-semibold tracking-[-0.02em] text-white"
            >
              {candidate.name}
            </h2>
            <p className="text-[14px] font-normal text-[#B8B8B8]">
              {candidate.role} · {candidate.experience}
            </p>
            <p className="mt-0.5 text-[12px] text-[#858585]">
              {candidate.location} · {candidate.availability}
            </p>
          </div>
        </div>

        <p className="mt-5 text-[14.5px] leading-[1.6] text-[#D4D4D4]">
          {candidate.bio}
        </p>

        <div className="mt-5">
          <PortfolioPreview type={candidate.previewType} size="large" />
        </div>

        <div className="mt-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#858585]">
            Selected Experience (Sample)
          </p>
          <ul className="mt-2.5 space-y-1.5 text-[13.5px] text-[#E5E5E5]">
            {candidate.selectedWork.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-white/80" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2">
          {candidate.skills.map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-white/[0.15] bg-white/[0.10] px-3 py-1 text-[11.5px] font-medium text-[#E5E5E5]"
            >
              {skill}
            </span>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.1] pt-5">
          <span className="text-[11.5px] text-[#858585]">
            Sample profile for visual concept
          </span>
          <button
            type="button"
            onClick={() => {
              onClose();
              onRequestIntro(candidate.role);
            }}
            className="uxd-btn-primary inline-flex h-[44px] cursor-pointer items-center gap-2 rounded-full px-6 text-[13.5px] font-semibold"
          >
            <span>Request Introduction</span>
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
          </button>
        </div>
      </div>
    </div>
  );
}

interface HireModalProps {
  open: boolean;
  initialRole?: string;
  onClose: () => void;
}

export function HireModal({ open, initialRole = 'Product Design', onClose }: HireModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [discipline, setDiscipline] = useState(initialRole);
  const [timeline, setTimeline] = useState('Within 4 weeks');
  const [brief, setBrief] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setDiscipline(initialRole);
  }, [initialRole]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!name.trim() || !company.trim()) {
      setError('Please enter your name and company.');
      return;
    }
    if (!emailPattern.test(email.trim())) {
      setError('Please enter a valid work email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setError('');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="hire-modal-title"
      className="fixed inset-0 z-[75] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
      onClick={resetAndClose}
    >
      <div
        className="relative w-full max-w-[540px] rounded-[26px] border border-[#303030] bg-[#101010] p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={resetAndClose}
          aria-label="Close modal"
          className="absolute right-5 top-5 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#303030] text-[#B8B8B8] transition-colors hover:bg-white/10 hover:text-white"
        >
          <X className="h-4 w-4" strokeWidth={1.75} />
        </button>

        {!submitted ? (
          <>
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#B8B8B8]">
              Hiring Brief
            </p>
            <h2
              id="hire-modal-title"
              className="mt-2 text-[26px] font-medium leading-[1.15] tracking-[-0.025em] text-white"
            >
              Hire a{' '}
              <span className="font-serif text-[1.1em] font-normal italic text-[#E5E5E5]">
                Designer
              </span>
            </h2>
            <p className="mt-2 text-[14px] text-[#858585]">
              Share your role context and we will follow up with next steps for a calibrated
              shortlist.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block text-[12px] font-medium text-[#E5E5E5]">
                    Your Name
                  </span>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Riya Sharma"
                    className="w-full rounded-xl border border-[#303030] bg-[#171717] px-3.5 py-2.5 text-[14px] text-white placeholder:text-[#666666] focus:border-white focus:outline-none"
                  />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-[12px] font-medium text-[#E5E5E5]">
                    Company
                  </span>
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="e.g. Northstar Labs"
                    className="w-full rounded-xl border border-[#303030] bg-[#171717] px-3.5 py-2.5 text-[14px] text-white placeholder:text-[#666666] focus:border-white focus:outline-none"
                  />
                </label>
              </div>

              <label className="block">
                <span className="mb-1.5 block text-[12px] font-medium text-[#E5E5E5]">
                  Work Email
                </span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full rounded-xl border border-[#303030] bg-[#171717] px-3.5 py-2.5 text-[14px] text-white placeholder:text-[#666666] focus:border-white focus:outline-none"
                />
              </label>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block text-[12px] font-medium text-[#E5E5E5]">
                    Design Discipline
                  </span>
                  <select
                    value={discipline}
                    onChange={(e) => setDiscipline(e.target.value)}
                    className="w-full rounded-xl border border-[#303030] bg-[#171717] px-3.5 py-2.5 text-[14px] text-white focus:border-white focus:outline-none"
                  >
                    <option value="Product Design">Product Design</option>
                    <option value="Product Designer">Product Designer</option>
                    <option value="UI/UX Designer">UI/UX Designer</option>
                    <option value="Web Designer">Web Designer</option>
                    <option value="Visual Designer">Visual Designer</option>
                  </select>
                </label>

                <label className="block">
                  <span className="mb-1.5 block text-[12px] font-medium text-[#E5E5E5]">
                    Hiring Timeline
                  </span>
                  <select
                    value={timeline}
                    onChange={(e) => setTimeline(e.target.value)}
                    className="w-full rounded-xl border border-[#303030] bg-[#171717] px-3.5 py-2.5 text-[14px] text-white focus:border-white focus:outline-none"
                  >
                    <option value="Immediately">Immediately</option>
                    <option value="Within 4 weeks">Within 4 weeks</option>
                    <option value="This quarter">This quarter</option>
                    <option value="Planning ahead">Planning ahead</option>
                  </select>
                </label>
              </div>

              <label className="block">
                <span className="mb-1.5 block text-[12px] font-medium text-[#E5E5E5]">
                  Role Context (optional)
                </span>
                <textarea
                  rows={3}
                  value={brief}
                  onChange={(e) => setBrief(e.target.value)}
                  placeholder="Seniority, product domain, remote/hybrid preference..."
                  className="w-full resize-none rounded-xl border border-[#303030] bg-[#171717] px-3.5 py-2.5 text-[14px] text-white placeholder:text-[#666666] focus:border-white focus:outline-none"
                />
              </label>

              {error && (
                <p role="alert" className="text-[12.5px] text-white">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="uxd-btn-primary inline-flex h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-full text-[14px] font-semibold"
              >
                <span>Submit Hiring Request</span>
                <ArrowRight className="h-4 w-4" strokeWidth={2} />
              </button>
            </form>
          </>
        ) : (
          <div className="py-6 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#303030] bg-[#171717] text-white">
              <CheckCircle2 className="h-6 w-6" strokeWidth={1.6} />
            </div>
            <h2 className="mt-5 text-[24px] font-medium tracking-[-0.02em] text-white">
              Request received
            </h2>
            <p className="mx-auto mt-2.5 max-w-[380px] text-[14px] leading-[1.6] text-[#B8B8B8]">
              Thanks, {name}. Your {discipline.toLowerCase()} inquiry for {company} has been
              captured in this preview flow.
            </p>
            <button
              type="button"
              onClick={resetAndClose}
              className="uxd-btn-secondary mt-7 cursor-pointer rounded-full px-7 py-2.5 text-[13.5px] font-medium"
            >
              Back to UXD Vault
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

interface ExploreModalProps {
  open: boolean;
  initialTab?: 'talent' | 'opportunities' | 'submit';
  initialCategory?: DesignCategoryId;
  onClose: () => void;
  onRequestIntro: (role: string) => void;
  onSelectCandidate: (candidate: HeroCandidate) => void;
}

export function ExploreModal({
  open,
  initialTab = 'talent',
  initialCategory = 'all',
  onClose,
  onSelectCandidate,
}: ExploreModalProps) {
  const [tab, setTab] = useState<'talent' | 'opportunities' | 'submit'>(initialTab);
  const [category, setCategory] = useState<DesignCategoryId>(initialCategory);
  const [designerName, setDesignerName] = useState('');
  const [designerEmail, setDesignerEmail] = useState('');
  const [portfolioUrl, setPortfolioUrl] = useState('');
  const [submitError, setSubmitError] = useState('');
  const [portfolioSent, setPortfolioSent] = useState(false);

  useEffect(() => {
    if (open) {
      setTab(initialTab);
      setCategory(initialCategory);
      setPortfolioSent(false);
      setSubmitError('');
    }
  }, [open, initialTab, initialCategory]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const filteredCandidates =
    category === 'all'
      ? HERO_CANDIDATES
      : HERO_CANDIDATES.filter((c) => c.category === category);

  const filteredRoles =
    category === 'all'
      ? SAMPLE_OPPORTUNITIES
      : SAMPLE_OPPORTUNITIES.filter((r) => r.category === category);

  const handlePortfolioSubmit = (e: FormEvent) => {
    e.preventDefault();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!designerName.trim() || !portfolioUrl.trim()) {
      setSubmitError('Please share your name and portfolio link.');
      return;
    }
    if (!emailPattern.test(designerEmail.trim())) {
      setSubmitError('Please provide a valid email address.');
      return;
    }
    setSubmitError('');
    setPortfolioSent(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="explore-modal-title"
      className="fixed inset-0 z-[75] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[86vh] w-full max-w-[780px] flex-col rounded-[26px] border border-[#303030] bg-[#101010] p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-5 top-5 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#303030] text-[#B8B8B8] transition-colors hover:bg-white/10 hover:text-white"
        >
          <X className="h-4 w-4" strokeWidth={1.75} />
        </button>

        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#B8B8B8]">
            UXD Vault Showcase
          </p>
          <h2
            id="explore-modal-title"
            className="mt-1.5 text-[24px] font-medium tracking-[-0.025em] text-white sm:text-[28px]"
          >
            Curated{' '}
            <span className="font-serif text-[1.12em] font-normal italic text-[#E5E5E5]">
              Talent & Roles
            </span>
          </h2>
          <p className="mt-1 text-[13px] text-[#858585]">
            Sample profiles and openings shown for visual concept only.
          </p>
        </div>

        {/* Mode Switcher */}
        <div className="mt-5 flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-full border border-[#303030] bg-[#171717] p-1">
            {[
              { id: 'talent' as const, label: 'Sample Talent' },
              { id: 'opportunities' as const, label: 'Sample Roles' },
              { id: 'submit' as const, label: 'Submit Portfolio' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`cursor-pointer whitespace-nowrap rounded-full px-4 py-1.5 text-[12.5px] font-medium transition-colors ${
                  tab === item.id
                    ? 'bg-white text-[#080808]'
                    : 'text-[#B8B8B8] hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {tab !== 'submit' && (
            <select
              aria-label="Filter by category"
              value={category}
              onChange={(e) => setCategory(e.target.value as DesignCategoryId)}
              className="rounded-full border border-[#303030] bg-[#171717] px-4 py-1.5 text-[12.5px] text-white focus:border-white focus:outline-none"
            >
              <option value="all">All disciplines</option>
              <option value="product-design">Product Design</option>
              <option value="ui-ux-design">UI/UX Design</option>
              <option value="web-design">Web Design</option>
              <option value="visual-design">Visual Design</option>
            </select>
          )}
        </div>

        {/* Scrollable Content */}
        <div className="mt-5 overflow-y-auto pr-1">
          {tab === 'talent' && (
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {filteredCandidates.map((candidate) => (
                <div
                  key={candidate.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#2A2A2A] bg-[#171717] p-5"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={candidate.photoUrl}
                      alt={`${candidate.name} — ${candidate.role}`}
                      referrerPolicy="no-referrer"
                      className="h-12 w-12 shrink-0 rounded-xl border border-[#303030] object-cover object-top grayscale"
                    />
                    <div className="min-w-0">
                      <h3 className="truncate text-[15px] font-medium text-white">
                        {candidate.name}
                      </h3>
                      <p className="truncate text-[12.5px] text-[#B8B8B8]">
                        {candidate.role}
                      </p>
                      <p className="text-[11px] text-[#858585]">{candidate.experience}</p>
                    </div>
                  </div>
                  <p className="mt-3 text-[13px] text-[#B8B8B8]">{candidate.description}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {candidate.skills.map((s) => (
                      <span
                        key={s}
                        className="rounded-full border border-[#303030] bg-[#101010] px-2.5 py-0.5 text-[10.5px] text-[#E5E5E5]"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onSelectCandidate(candidate);
                    }}
                    className="mt-4 inline-flex w-fit cursor-pointer items-center gap-1.5 text-[12.5px] font-medium text-white underline decoration-[#525252] underline-offset-4 transition-colors hover:decoration-white"
                  >
                    <span>View full profile</span>
                  </button>
                </div>
              ))}
            </div>
          )}

          {tab === 'opportunities' && (
            <div className="space-y-3">
              {filteredRoles.map((role) => (
                <div
                  key={role.id}
                  className="flex flex-col justify-between gap-4 rounded-2xl border border-[#2A2A2A] bg-[#171717] p-5 sm:flex-row sm:items-center"
                >
                  <div>
                    <h3 className="text-[15.5px] font-medium text-white">{role.title}</h3>
                    <p className="mt-0.5 text-[13px] text-[#B8B8B8]">
                      {role.companyType} · {role.location} · {role.engagement}
                    </p>
                    <p className="mt-1 text-[12px] text-[#858585]">
                      {role.compensationRange}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setTab('submit')}
                    className="uxd-btn-secondary shrink-0 cursor-pointer whitespace-nowrap rounded-full px-5 py-2 text-[12.5px] font-medium"
                  >
                    Express Interest
                  </button>
                </div>
              ))}
            </div>
          )}

          {tab === 'submit' && (
            <div className="mx-auto max-w-[480px] py-2">
              {!portfolioSent ? (
                <form onSubmit={handlePortfolioSubmit} className="space-y-4" noValidate>
                  <label className="block">
                    <span className="mb-1.5 block text-[12px] font-medium text-[#E5E5E5]">
                      Full Name
                    </span>
                    <input
                      type="text"
                      value={designerName}
                      onChange={(e) => setDesignerName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full rounded-xl border border-[#303030] bg-[#171717] px-3.5 py-2.5 text-[14px] text-white placeholder:text-[#666666] focus:border-white focus:outline-none"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block text-[12px] font-medium text-[#E5E5E5]">
                      Email Address
                    </span>
                    <input
                      type="email"
                      value={designerEmail}
                      onChange={(e) => setDesignerEmail(e.target.value)}
                      placeholder="you@domain.com"
                      className="w-full rounded-xl border border-[#303030] bg-[#171717] px-3.5 py-2.5 text-[14px] text-white placeholder:text-[#666666] focus:border-white focus:outline-none"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block text-[12px] font-medium text-[#E5E5E5]">
                      Portfolio URL
                    </span>
                    <input
                      type="url"
                      value={portfolioUrl}
                      onChange={(e) => setPortfolioUrl(e.target.value)}
                      placeholder="https://yourportfolio.com"
                      className="w-full rounded-xl border border-[#303030] bg-[#171717] px-3.5 py-2.5 text-[14px] text-white placeholder:text-[#666666] focus:border-white focus:outline-none"
                    />
                  </label>
                  {submitError && (
                    <p role="alert" className="text-[12.5px] text-white">
                      {submitError}
                    </p>
                  )}
                  <button
                    type="submit"
                    className="uxd-btn-primary inline-flex h-[46px] w-full cursor-pointer items-center justify-center rounded-full text-[14px] font-semibold"
                  >
                    Submit Portfolio
                  </button>
                </form>
              ) : (
                <div className="py-6 text-center">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-white" strokeWidth={1.5} />
                  <h3 className="mt-4 text-[20px] font-medium text-white">
                    Portfolio submitted
                  </h3>
                  <p className="mt-2 text-[13.5px] text-[#B8B8B8]">
                    Thank you, {designerName}. We captured your submission in this preview.
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
