/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { TopNav } from './components/layout/TopNav';
import { Footer } from './components/layout/Footer';
import { HeroFrontispiece } from './components/sections/HeroFrontispiece';
import { IntroductionSection } from './components/sections/IntroductionSection';
import { TechnologySection } from './components/sections/TechnologySection';
import { SolutionWalkthroughSection } from './components/sections/SolutionWalkthroughSection';
import { MaturityModelSection } from './components/sections/MaturityModelSection';
import { ConclusionSection } from './components/sections/ConclusionSection';
import { ReferencesSection } from './components/sections/ReferencesSection';
import { AiDisclosureSection } from './components/sections/AiDisclosureSection';

export default function App() {
  const [showDraftMarkers, setShowDraftMarkers] = useState(true);

  const handleExportPdf = () => {
    window.print();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#141413]">
      <TopNav onExportPdf={handleExportPdf} />

      <main className="flex-1">
        <HeroFrontispiece
          showDraftMarkers={showDraftMarkers}
          onToggleDraftMarkers={() => setShowDraftMarkers((prev) => !prev)}
          onExportPdf={handleExportPdf}
        />

        <IntroductionSection showDraftMarkers={showDraftMarkers} />
        <TechnologySection showDraftMarkers={showDraftMarkers} />
        <SolutionWalkthroughSection showDraftMarkers={showDraftMarkers} />
        <MaturityModelSection showDraftMarkers={showDraftMarkers} />
        <ConclusionSection showDraftMarkers={showDraftMarkers} />
        <ReferencesSection showDraftMarkers={showDraftMarkers} />
        <AiDisclosureSection showDraftMarkers={showDraftMarkers} />
      </main>

      <Footer onExportPdf={handleExportPdf} />
    </div>
  );
}
