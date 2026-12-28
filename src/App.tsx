/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PageSections } from './components/PageSections';
import { CandidateProfileModal, ExploreModal, HireModal } from './components/Modals';
import type { DesignCategoryId, HeroCandidate } from './data/siteData';

export default function App() {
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

  return (
    <div className="min-h-screen bg-[#080808] text-white">
      <Navbar onOpenHire={() => handleOpenHire()} onOpenExplore={handleOpenExplore} />

      <main>
        <HeroSection
          onOpenHire={() => handleOpenHire()}
          onOpenExplore={handleOpenExplore}
        />
        <PageSections
          onOpenHire={handleOpenHire}
          onOpenExplore={handleOpenExplore}
          onSelectDesigner={setSelectedCandidate}
        />
      </main>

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
