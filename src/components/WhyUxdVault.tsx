import { useEffect, useRef, useState } from 'react';
import { Check } from 'lucide-react';

interface ComparisonRow {
  criterion: string;
  uxdVault: string;
  jobBoards: string;
  generalRecruiters: string;
}

const COMPARISON_ROWS: ComparisonRow[] = [
  {
    criterion: 'Focus',
    uxdVault: 'Design roles only',
    jobBoards: 'Every type of role',
    generalRecruiters: 'Many industries',
  },
  {
    criterion: 'Portfolio review',
    uxdVault: 'Done before you see a profile',
    jobBoards: 'Done by your team',
    generalRecruiters: 'Varies by agency',
  },
  {
    criterion: 'Who reviews the work',
    uxdVault: 'Recruiters who know design',
    jobBoards: 'Your team',
    generalRecruiters: 'Generalist recruiters',
  },
  {
    criterion: 'Shortlist',
    uxdVault: 'Matched to your brief',
    jobBoards: 'You filter applicants',
    generalRecruiters: 'Varies by agency',
  },
  {
    criterion: 'Interview coordination',
    uxdVault: 'Included',
    jobBoards: 'Done by your team',
    generalRecruiters: 'Usually included',
  },
];

interface WhyUxdVaultProps {
  onOpenHire: () => void;
}

export function WhyUxdVault({ onOpenHire }: WhyUxdVaultProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);
  const [prefersReduced, setPrefersReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => {
      setPrefersReduced(mq.matches);
      if (mq.matches) {
        setVisible(true);
      }
    };
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.14 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const revealClass = prefersReduced
    ? ''
    : `transition-all duration-500 ease-out ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
      }`;

  return (
    <section
      ref={sectionRef}
      id="why-uxd-vault"
      aria-labelledby="why-uxd-vault-heading"
      className="scroll-mt-24 bg-[#EFF5E8] py-20 text-[#080808] lg:py-24"
    >
      <div className={`mx-auto max-w-[1360px] px-5 sm:px-6 lg:px-8 ${revealClass}`}>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-10 xl:gap-14">
          {/* Left Column (~1/3 on desktop) */}
          <div className="lg:col-span-4 lg:pt-6">
            <p className="text-[11.5px] font-medium uppercase tracking-[0.16em] text-[#4A4F45]">
              Why UXD Vault
            </p>
            <h2
              id="why-uxd-vault-heading"
              className="mt-3 text-balance font-sans text-[30px] font-medium leading-[1.14] tracking-[-0.028em] text-[#080808] lg:text-[40px]"
            >
              Recruitment that{' '}
              <span className="font-serif text-[1.08em] font-normal italic">
                understands design.
              </span>
            </h2>
            <p className="mt-4 max-w-[44ch] text-[15px] leading-[1.65] text-[#4A4F45]">
              Most hiring channels leave your team to judge the portfolios. We review the
              work first, so you spend time only on designers who fit the role.
            </p>

            <div className="mt-8 border-t border-[rgba(8,8,8,0.12)] pt-6 lg:mt-10">
              <p className="text-[14.5px] font-medium leading-[1.5] text-[#080808]">
                Tell us who you need, and we will start with the work.
              </p>
              <button
                type="button"
                onClick={onOpenHire}
                className="mt-5 inline-flex min-h-[44px] cursor-pointer items-center justify-center whitespace-nowrap rounded-full bg-[#080808] px-7 py-2.5 text-[14px] font-medium text-white transition-opacity duration-150 hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#080808] focus-visible:ring-offset-2 focus-visible:ring-offset-[#EFF5E8]"
              >
                Hire a Designer
              </button>
            </div>
          </div>

          {/* Right Column (~2/3 on desktop) */}
          <div className="lg:col-span-8">
            {/* Tablet & Desktop: Real HTML Table */}
            <div className="hidden md:block">
              <table className="w-full table-fixed border-separate border-spacing-0 text-left">
                <thead>
                  <tr>
                    <th
                      scope="col"
                      className="w-[24%] border-b border-[rgba(8,8,8,0.12)] pb-5 pr-4 align-bottom text-[12px] font-medium text-[#4A4F45]"
                    >
                      <span className="sr-only">Criteria</span>
                    </th>
                    <th
                      scope="col"
                      className="w-[30%] rounded-t-[24px] bg-[#101010] px-5 pb-5 pt-7 align-bottom text-[14px] font-semibold tracking-[-0.01em] text-white lg:px-6"
                    >
                      UXD Vault
                    </th>
                    <th
                      scope="col"
                      className="w-[23%] border-b border-[rgba(8,8,8,0.12)] px-4 pb-5 align-bottom text-[13px] font-medium text-[#4A4F45] lg:px-5"
                    >
                      Job boards
                    </th>
                    <th
                      scope="col"
                      className="w-[23%] border-b border-[rgba(8,8,8,0.12)] pb-5 pl-4 align-bottom text-[13px] font-medium text-[#4A4F45] lg:pl-5"
                    >
                      General recruiters
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARISON_ROWS.map((row, idx) => {
                    const isLast = idx === COMPARISON_ROWS.length - 1;
                    return (
                      <tr key={row.criterion}>
                        <th
                          scope="row"
                          className={`py-5 pr-4 align-top text-[13.5px] font-medium leading-[1.45] text-[#080808] ${
                            isLast ? '' : 'border-b border-[rgba(8,8,8,0.12)]'
                          }`}
                        >
                          {row.criterion}
                        </th>
                        <td
                          className={`bg-[#101010] px-5 align-top text-[13.5px] font-medium leading-[1.45] text-white lg:px-6 ${
                            isLast
                              ? 'rounded-b-[24px] pb-8 pt-5'
                              : 'border-b border-white/[0.12] py-5'
                          }`}
                        >
                          <div className="flex items-start gap-2.5">
                            <Check
                              aria-hidden="true"
                              className="mt-[2px] h-4 w-4 shrink-0 text-white"
                              strokeWidth={2.2}
                            />
                            <span>{row.uxdVault}</span>
                          </div>
                        </td>
                        <td
                          className={`px-4 py-5 align-top text-[13.5px] leading-[1.45] text-[#4A4F45] lg:px-5 ${
                            isLast ? '' : 'border-b border-[rgba(8,8,8,0.12)]'
                          }`}
                        >
                          {row.jobBoards}
                        </td>
                        <td
                          className={`py-5 pl-4 align-top text-[13.5px] leading-[1.45] text-[#4A4F45] lg:pl-5 ${
                            isLast ? '' : 'border-b border-[rgba(8,8,8,0.12)]'
                          }`}
                        >
                          {row.generalRecruiters}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Mobile: Stacked Groups (Zero Sideways Scrolling) */}
            <div className="divide-y divide-[rgba(8,8,8,0.12)] border-t border-[rgba(8,8,8,0.12)] md:hidden">
              {COMPARISON_ROWS.map((row) => (
                <div key={row.criterion} className="py-5">
                  <p className="text-[13px] font-medium text-[#080808]">
                    {row.criterion}
                  </p>

                  <div className="mt-2.5 flex items-start gap-2.5 rounded-[16px] bg-[#101010] px-4 py-3 text-white">
                    <Check
                      aria-hidden="true"
                      className="mt-[2px] h-4 w-4 shrink-0 text-white"
                      strokeWidth={2.2}
                    />
                    <div className="min-w-0">
                      <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-white/65">
                        UXD Vault
                      </p>
                      <p className="mt-0.5 text-[14px] font-medium leading-[1.4] text-white">
                        {row.uxdVault}
                      </p>
                    </div>
                  </div>

                  <div className="mt-3 grid grid-cols-2 gap-3 px-1">
                    <div>
                      <p className="text-[11px] font-medium text-[#4A4F45]">
                        Job boards
                      </p>
                      <p className="mt-0.5 text-[12.5px] leading-[1.4] text-[#080808]">
                        {row.jobBoards}
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] font-medium text-[#4A4F45]">
                        General recruiters
                      </p>
                      <p className="mt-0.5 text-[12.5px] leading-[1.4] text-[#080808]">
                        {row.generalRecruiters}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
