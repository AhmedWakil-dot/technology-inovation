/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { Navbar } from './components/layout/Navbar';
import { FooterWithAppendices } from './components/layout/FooterWithAppendices';
import { PagePagination, PageMeta } from './components/layout/PagePagination';
import { HeroSection } from './components/sections/HeroSection';
import { ProblemSection } from './components/sections/ProblemSection';
import { TechnologySection } from './components/sections/TechnologySection';
import { JourneySection } from './components/sections/JourneySection';
import { MaturitySection } from './components/sections/MaturitySection';
import { EvaluationSection } from './components/sections/EvaluationSection';
import { ConclusionSection } from './components/sections/ConclusionSection';
import { ReferencesSection } from './components/sections/ReferencesSection';
import { AiStatementSection } from './components/sections/AiStatementSection';
import { DemoRequestSection } from './components/sections/DemoRequestSection';

/**
 * Ordered list of all separate pages in the CareBridge multi-page website.
 * Uses hash URLs (#introduction, #technology, etc.) so GitHub Pages and Vercel
 * never return 404 errors on page refresh, and browser Back/Forward work natively.
 */
const PAGES: PageMeta[] = [
  { id: 'hero', label: 'Home' },
  { id: 'introduction', label: '1. Introduction' },
  { id: 'technology', label: '2. Technology' },
  { id: 'how-it-works', label: '3. How It Works' },
  { id: 'digital-maturity-model', label: '4. Digital Maturity Model' },
  { id: 'impact-and-evaluation', label: '5. Impact and Evaluation' },
  { id: 'conclusion', label: '6. Conclusion' },
  { id: 'references', label: '7. References' },
  { id: 'generative-ai-statement', label: '8. Generative AI Statement' },
  { id: 'demo-request', label: 'Request a demo' },
];

const VALID_PAGE_IDS = new Set(PAGES.map((p) => p.id));

function getPageFromHash(): string {
  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  return VALID_PAGE_IDS.has(raw) ? raw : 'hero';
}

export default function App() {
  const [activePage, setActivePage] = useState<string>(() =>
    typeof window !== 'undefined' ? getPageFromHash() : 'hero'
  );

  // Sync browser Back/Forward buttons and any plain <a href="#..."> links
  useEffect(() => {
    const handleHashChange = () => {
      setActivePage(getPageFromHash());
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };

    window.addEventListener('hashchange', handleHashChange);
    window.addEventListener('popstate', handleHashChange);
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      window.removeEventListener('popstate', handleHashChange);
    };
  }, []);

  const handleNavigate = useCallback((pageId: string) => {
    const target = VALID_PAGE_IDS.has(pageId) ? pageId : 'hero';
    setActivePage(target);
    if (window.location.hash !== `#${target}`) {
      window.history.pushState(null, '', `#${target}`);
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const handlePrintReport = () => {
    window.print();
  };

  // On screen: show only the active page. During print/PDF export: render every page sequentially.
  const pageClass = (id: string) => (activePage === id ? 'block' : 'hidden print:block');

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0B1F3A]">
      <Navbar activePage={activePage} onNavigate={handleNavigate} />

      <main className="flex-1">
        <div className={pageClass('hero')}>
          <HeroSection onPrintReport={handlePrintReport} />
        </div>

        <div className={pageClass('introduction')}>
          <ProblemSection />
        </div>

        <div className={pageClass('technology')}>
          <TechnologySection />
        </div>

        <div className={pageClass('how-it-works')}>
          <JourneySection />
        </div>

        <div className={pageClass('digital-maturity-model')}>
          <MaturitySection />
        </div>

        <div className={pageClass('impact-and-evaluation')}>
          <EvaluationSection />
        </div>

        <div className={pageClass('conclusion')}>
          <ConclusionSection />
        </div>

        <div className={pageClass('references')}>
          <section className="py-16 lg:py-20 bg-[#0B1F3A] text-white min-h-[calc(100vh-14rem)]">
            <div className="max-w-[1200px] mx-auto px-6">
              <ReferencesSection />
            </div>
          </section>
        </div>

        <div className={pageClass('generative-ai-statement')}>
          <AiStatementSection />
        </div>

        <div className={pageClass('demo-request')}>
          <DemoRequestSection />
        </div>
      </main>

      <PagePagination
        pages={PAGES}
        activePageId={activePage}
        onNavigate={handleNavigate}
      />

      <FooterWithAppendices
        onPrintReport={handlePrintReport}
        onNavigate={handleNavigate}
      />
    </div>
  );
}
