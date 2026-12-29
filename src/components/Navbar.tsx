import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../data/siteData';

interface NavbarProps {
  onOpenHire: () => void;
  onOpenExplore: (initialTab?: 'talent' | 'opportunities' | 'submit') => void;
}

export function Navbar({ onOpenHire, onOpenExplore }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-200 ${
        scrolled
          ? 'bg-[rgba(8,8,8,0.85)] py-2.5 backdrop-blur-md'
          : 'py-3.5 lg:py-4'
      }`}
    >
      <div className="mx-auto flex w-full max-w-[1360px] items-center justify-between gap-4 px-5 sm:px-6 lg:px-8">
        {/* Left: Wordmark */}
        <a
          href="#top"
          className="inline-flex shrink-0 items-center whitespace-nowrap rounded-full px-1 py-1 text-[15px] font-semibold tracking-[0.16em] text-white transition-opacity duration-150 hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
        >
          UXD VAULT
        </a>

        {/* Centre: Monochrome Floating Pill Navigation */}
        <nav
          aria-label="Primary navigation"
          className={`uxd-glass-nav hidden items-center gap-0.5 rounded-full px-2 py-1.5 transition-all duration-200 lg:flex ${
            scrolled ? 'border-[#404040] bg-[#0C0C0C]/88 shadow-[0_12px_36px_-14px_rgba(0,0,0,0.95)]' : ''
          }`}
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="shrink-0 whitespace-nowrap rounded-full px-3 py-1.5 text-[12.5px] font-normal text-[#B8B8B8] transition-colors duration-150 hover:bg-white/[0.08] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50 xl:px-3.5 xl:text-[13px]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right: Monochrome Action Buttons */}
        <div className="hidden shrink-0 items-center gap-2.5 lg:flex">
          <button
            type="button"
            onClick={() => onOpenExplore('talent')}
            className="uxd-btn-secondary shrink-0 cursor-pointer whitespace-nowrap rounded-full px-4 py-2 text-[12.5px] font-medium xl:text-[13px]"
          >
            Explore Talent
          </button>
          <button
            type="button"
            onClick={onOpenHire}
            className="uxd-btn-primary shrink-0 cursor-pointer whitespace-nowrap rounded-full px-4.5 py-2 text-[12.5px] font-semibold xl:px-5 xl:text-[13px]"
          >
            Hire a Designer
          </button>
        </div>

        {/* Mobile / Tablet Trigger */}
        <button
          type="button"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="uxd-glass-nav inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50 lg:hidden"
        >
          {mobileOpen ? <X className="h-4.5 w-4.5" strokeWidth={1.75} /> : <Menu className="h-4.5 w-4.5" strokeWidth={1.75} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="mx-auto mt-2.5 max-w-[1360px] px-5 sm:px-6 lg:hidden">
          <div className="rounded-3xl border border-[#303030] bg-[#101010]/95 p-4 shadow-2xl backdrop-blur-xl">
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-2xl px-4 py-2.5 text-[14px] text-[#B8B8B8] transition-colors hover:bg-white/[0.06] hover:text-white"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="mt-4 flex flex-col gap-2.5 border-t border-[#262626] pt-4 sm:flex-row">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenExplore('talent');
                }}
                className="uxd-btn-secondary flex-1 cursor-pointer rounded-full px-5 py-2.5 text-[13.5px] font-medium"
              >
                Explore Talent
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenHire();
                }}
                className="uxd-btn-primary flex-1 cursor-pointer rounded-full px-5 py-2.5 text-[13.5px] font-semibold"
              >
                Hire a Designer
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
