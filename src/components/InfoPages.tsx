import { ArrowLeft, ArrowUpRight, Mail } from 'lucide-react';
import { RESUME_SUBMIT_URL, WHATSAPP_CHANNEL_URL } from '../data/siteData';

export type InfoRoute = '/about' | '/contact' | '/terms' | '/privacy';

interface InfoPageProps {
  route: InfoRoute;
  onNavigateHome: () => void;
  onOpenHire: () => void;
}

export function InfoPage({ route, onNavigateHome, onOpenHire }: InfoPageProps) {
  const isAbout = route === '/about';
  const isContact = route === '/contact';
  const isTerms = route === '/terms';

  return (
    <main className="mx-auto min-h-[calc(100svh-140px)] max-w-[920px] px-5 pt-28 pb-20 sm:px-6 lg:pt-32">
      <a
        href="/"
        onClick={(e) => {
          e.preventDefault();
          onNavigateHome();
        }}
        className="inline-flex items-center gap-2 text-[13px] font-medium text-[#B8B8B8] transition-colors hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" strokeWidth={1.8} />
        <span>Back to home</span>
      </a>

      {isAbout && (
        <article className="mt-8">
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#A3A3A3]">
            About UXD Vault
          </p>
          <h1 className="mt-3 text-balance font-['Hanken_Grotesk',Poppins,sans-serif] text-[34px] font-medium leading-[1.1] tracking-[-0.03em] text-white sm:text-[46px]">
            Design-Only Recruitment, Built Around the{' '}
            <span className="font-serif text-[1.12em] font-normal italic text-[#E5E5E5]">
              Work
            </span>
            .
          </h1>
          <div className="mt-6 space-y-4 text-[15.5px] leading-[1.7] text-[#C8C8C8]">
            <p>
              UXD Vault is a designer-focused recruitment agency partnering with product
              teams, startups, and enterprises across India and the Gulf countries.
            </p>
            <p>
              Unlike job boards or generalist staffing agencies, recruiters who understand
              design review every portfolio before a single profile reaches your team. We
              evaluate visual craft, UX thinking, systems fluency, and real-world
              execution across 6,000+ design candidates.
            </p>
            <p>
              Whether you are hiring Digital &amp; Product designers (Product, UI/UX, Web,
              Design Systems, AI-Native) or Creative &amp; Specialised professionals
              (Brand Identity, Motion, 3D, Packaging, Industrial, Interior, Fashion, or
              Game UI), we start with your brief and shortlist designers matched to your
              goals.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onOpenHire}
              className="uxd-btn-primary inline-flex h-[48px] cursor-pointer items-center gap-2 rounded-full px-7 text-[14px] font-semibold"
            >
              Hire a Designer
            </button>
            <a
              href="mailto:hello@uxdvault.com"
              className="inline-flex h-[48px] items-center gap-2 rounded-full border border-white/20 px-6 text-[14px] font-medium text-white transition-colors hover:border-white/50"
            >
              <Mail className="h-4 w-4" strokeWidth={1.8} />
              <span>hello@uxdvault.com</span>
            </a>
          </div>
        </article>
      )}

      {isContact && (
        <article className="mt-8">
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#A3A3A3]">
            Contact
          </p>
          <h1 className="mt-3 text-balance font-['Hanken_Grotesk',Poppins,sans-serif] text-[34px] font-medium leading-[1.1] tracking-[-0.03em] text-white sm:text-[46px]">
            Get in Touch with UXD Vault.
          </h1>
          <p className="mt-4 max-w-[60ch] text-[15.5px] leading-[1.68] text-[#B8B8B8]">
            Reach out directly to discuss your design hiring brief, submit your designer
            profile, or follow active opportunities across India and the Gulf countries.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-[22px] border border-white/10 bg-[#101010] p-6">
              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#A3A3A3]">
                For Hiring Companies
              </p>
              <h2 className="mt-2 text-[20px] font-medium text-white">Direct Email</h2>
              <p className="mt-2 text-[14px] leading-relaxed text-[#B8B8B8]">
                Share your role requirements, experience range, and timeline directly.
              </p>
              <a
                href="mailto:hello@uxdvault.com"
                className="mt-5 inline-flex items-center gap-2 text-[14px] font-medium text-white underline decoration-white/40 underline-offset-4 hover:decoration-white"
              >
                <Mail className="h-4 w-4" strokeWidth={1.8} />
                <span>hello@uxdvault.com</span>
              </a>
            </div>

            <div className="rounded-[22px] border border-white/10 bg-[#101010] p-6">
              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#A3A3A3]">
                For Designers
              </p>
              <h2 className="mt-2 text-[20px] font-medium text-white">
                Submit &amp; Explore Roles
              </h2>
              <p className="mt-2 text-[14px] leading-relaxed text-[#B8B8B8]">
                Send your resume for portfolio review or join our WhatsApp opportunities
                channel.
              </p>
              <div className="mt-5 flex flex-col gap-2.5 text-[14px]">
                <a
                  href={RESUME_SUBMIT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-white underline decoration-white/40 underline-offset-4 hover:decoration-white"
                >
                  <span>Submit Your Resume</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} />
                </a>
                <a
                  href={WHATSAPP_CHANNEL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-[#C5D8BD] underline decoration-[#C5D8BD]/40 underline-offset-4 hover:decoration-[#C5D8BD]"
                >
                  <span>Explore Opportunities on WhatsApp</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} />
                </a>
              </div>
            </div>
          </div>
        </article>
      )}

      {isTerms && (
        <article className="mt-8">
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#A3A3A3]">
            Legal
          </p>
          <h1 className="mt-3 font-['Hanken_Grotesk',Poppins,sans-serif] text-[34px] font-medium leading-[1.1] tracking-[-0.03em] text-white sm:text-[44px]">
            Terms of Service
          </h1>
          <div className="mt-6 space-y-5 text-[15px] leading-[1.7] text-[#C8C8C8]">
            <p>
              These terms govern access to and use of uxdvault.com, operated by UXD Vault.
            </p>
            <div>
              <h2 className="text-[18px] font-medium text-white">1. Use of the Website</h2>
              <p className="mt-2 text-[#B8B8B8]">
                Companies and candidates agree to submit accurate, truthful information in
                hiring inquiries and resume submissions. Misrepresentation or abusive
                automated requests are prohibited.
              </p>
            </div>
            <div>
              <h2 className="text-[18px] font-medium text-white">
                2. Intellectual Property &amp; Portfolios
              </h2>
              <p className="mt-2 text-[#B8B8B8]">
                All candidate portfolios, case studies, and work samples shared through UXD
                Vault remain the intellectual property of their respective creators and
                may only be reviewed for legitimate hiring evaluation.
              </p>
            </div>
            <div>
              <h2 className="text-[18px] font-medium text-white">3. Contact</h2>
              <p className="mt-2 text-[#B8B8B8]">
                Questions about these terms may be sent to{' '}
                <a
                  href="mailto:hello@uxdvault.com"
                  className="text-white underline decoration-white/40 underline-offset-4"
                >
                  hello@uxdvault.com
                </a>
                .
              </p>
            </div>
          </div>
        </article>
      )}

      {route === '/privacy' && (
        <article className="mt-8">
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#A3A3A3]">
            Legal
          </p>
          <h1 className="mt-3 font-['Hanken_Grotesk',Poppins,sans-serif] text-[34px] font-medium leading-[1.1] tracking-[-0.03em] text-white sm:text-[44px]">
            Privacy Policy
          </h1>
          <div className="mt-6 space-y-5 text-[15px] leading-[1.7] text-[#C8C8C8]">
            <p>
              UXD Vault respects the privacy of hiring teams and design professionals who
              interact with uxdvault.com.
            </p>
            <div>
              <h2 className="text-[18px] font-medium text-white">
                1. Information We Receive
              </h2>
              <p className="mt-2 text-[#B8B8B8]">
                When you submit a hiring brief or designer resume, we receive only the
                contact details, role requirements, and portfolio links you provide.
              </p>
            </div>
            <div>
              <h2 className="text-[18px] font-medium text-white">
                2. How Information Is Used
              </h2>
              <p className="mt-2 text-[#B8B8B8]">
                Submissions are used solely to review design portfolios, evaluate role
                fit, and coordinate recruitment introductions. We never sell personal
                contact information to third parties.
              </p>
            </div>
            <div>
              <h2 className="text-[18px] font-medium text-white">
                3. Data Requests &amp; Deletion
              </h2>
              <p className="mt-2 text-[#B8B8B8]">
                You may request access, updates, or removal of your submitted details at
                any time by emailing{' '}
                <a
                  href="mailto:hello@uxdvault.com"
                  className="text-white underline decoration-white/40 underline-offset-4"
                >
                  hello@uxdvault.com
                </a>
                .
              </p>
            </div>
          </div>
        </article>
      )}
    </main>
  );
}
