import { useEffect, useState } from 'react';
import { Printer, Menu, X } from 'lucide-react';
import { ARTEFACT_CONFIG } from '../../data/artefactConfig';

interface TopNavProps {
  onExportPdf: () => void;
}

const PRIMARY_NAV_LINKS = [
  { id: 'introduction', label: 'Problem' },
  { id: 'technology', label: 'Technology' },
  { id: 'solution', label: 'Walkthrough' },
  { id: 'maturity', label: 'Maturity' },
  { id: 'references', label: 'References' },
];

export function TopNav({ onExportPdf }: TopNavProps) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)));
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* 2px Editorial Reading Progress Bar */}
      <div
        aria-hidden="true"
        className="no-print fixed top-0 left-0 right-0 h-[2px] bg-[#E4E1D8]/70 z-50"
      >
        <div
          className="h-full bg-[#1E3A8A] transition-[width] duration-150 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Strict 3-Zone Top Bar */}
      <header className="no-print sticky top-0 z-40 bg-[#FAF9F6]/95 backdrop-blur-sm border-b border-[#E4E1D8]">
        <div className="max-w-[1200px] mx-auto px-6 h-14 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#top"
            className="font-serif text-lg font-semibold tracking-tight text-[#141413] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A8A]"
          >
            {ARTEFACT_CONFIG.brandTitle}
          </a>

          {/* Zone 2: 5 concise single-line text links */}
          <nav
            aria-label="Primary sections"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#57534E]"
          >
            {PRIMARY_NAV_LINKS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="hover:text-[#141413] underline-offset-4 hover:underline transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A8A]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onExportPdf}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-[#1E3A8A] hover:bg-[#172E6E] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Export PDF</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle section index"
              className="md:hidden inline-flex items-center justify-center w-10 h-10 text-[#141413] hover:bg-[#F2F0EA] rounded-md transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1E3A8A]"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Section Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile section index"
            className="md:hidden border-t border-[#E4E1D8] bg-[#FAF9F6] px-6 py-4"
          >
            <ul className="grid grid-cols-1 gap-2">
              {ARTEFACT_CONFIG.sectionNav.map((sec) => (
                <li key={sec.id}>
                  <a
                    href={`#${sec.id}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between py-2.5 text-sm font-medium text-[#141413] border-b border-[#E4E1D8]/60 hover:text-[#1E3A8A]"
                  >
                    <span>{sec.fullTitle}</span>
                    <span className="font-mono text-xs text-[#57534E]">{sec.shortLabel.split('.')[0]}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </header>
    </>
  );
}
