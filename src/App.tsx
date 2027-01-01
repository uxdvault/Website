/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import UXDVaultHeader from './components/UXDVaultHeader';
import { HeroSection } from './components/HeroSection';
import { PageSections } from './components/PageSections';
import { InfoPage, type InfoRoute } from './components/InfoPages';
import { CandidateProfileModal, ExploreModal, HireModal } from './components/Modals';
import { registerWebMcpTools } from './lib/webmcp';
import type { DesignCategoryId, HeroCandidate } from './data/siteData';

const INFO_ROUTES: InfoRoute[] = ['/about', '/contact', '/terms', '/privacy'];

function readCurrentInfoRoute(): InfoRoute | null {
  if (typeof window === 'undefined') return null;
  const pathname = window.location.pathname.replace(/\/+$/, '') || '/';
  return INFO_ROUTES.includes(pathname as InfoRoute) ? (pathname as InfoRoute) : null;
}

export default function App() {
  const [infoRoute, setInfoRoute] = useState<InfoRoute | null>(readCurrentInfoRoute);
  const [hireOpen, setHireOpen] = useState(false);
  const [hireRole, setHireRole] = useState('Product Design');
  const [selectedCandidate, setSelectedCandidate] = useState<HeroCandidate | null>(null);
  const [exploreState, setExploreState] = useState<{
    open: boolean;
    tab: 'talent' | 'opportunities' | 'submit';
    category: DesignCategoryId;
  }>({
    open: false,
    tab: 'talent',
    category: 'all',
  });

  const handleOpenHire = (role?: string) => {
    setHireRole(role ?? 'Product Design');
    setHireOpen(true);
  };

  const handleOpenExplore = (
    tab: 'talent' | 'opportunities' | 'submit' = 'talent',
    category: DesignCategoryId = 'all',
  ) => {
    setExploreState({ open: true, tab, category });
  };

  const navigateTo = (path: '/' | InfoRoute) => {
    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path);
    }
    setInfoRoute(path === '/' ? null : path);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  useEffect(() => {
    const onPopState = () => setInfoRoute(readCurrentInfoRoute());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    registerWebMcpTools(handleOpenHire);
  }, []);

  return (
    <div className="min-h-screen bg-[#060705] text-white">
      {infoRoute ? (
        <>
          <Navbar onOpenHire={() => handleOpenHire()} onOpenExplore={handleOpenExplore} />
          <InfoPage
            route={infoRoute}
            onNavigateHome={() => navigateTo('/')}
            onOpenHire={() => handleOpenHire()}
          />
        </>
      ) : (
        <>
          <UXDVaultHeader
            onOpenHire={() => handleOpenHire()}
            onNavigate={navigateTo}
          />
          <main>
            <HeroSection
            onOpenHire={() => handleOpenHire()}
            onOpenExplore={handleOpenExplore}
          />
            <PageSections
              onOpenHire={handleOpenHire}
              onOpenExplore={handleOpenExplore}
              onSelectDesigner={setSelectedCandidate}
              onNavigate={navigateTo}
            />
          </main>
        </>
      )}

      <CandidateProfileModal
        candidate={selectedCandidate}
        onClose={() => setSelectedCandidate(null)}
        onRequestIntro={(role) => handleOpenHire(role)}
      />
      <HireModal
        open={hireOpen}
        initialRole={hireRole}
        onClose={() => setHireOpen(false)}
      />
      <ExploreModal
        open={exploreState.open}
        initialTab={exploreState.tab}
        initialCategory={exploreState.category}
        onClose={() => setExploreState((prev) => ({ ...prev, open: false }))}
        onRequestIntro={(role) => handleOpenHire(role)}
        onSelectCandidate={setSelectedCandidate}
      />
    </div>
  );
}
