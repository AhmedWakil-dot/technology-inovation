import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '../../data/siteConfig';

/**
 * Sticky 3-zone navigation bar featuring all 8 exact assessment navigation labels,
 * reading progress indicator, and responsive drawer.
 */
export function Navbar() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const top = window.scrollY;
      const height = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(height > 0 ? Math.min(100, Math.max(0, (top / height) * 100)) : 0);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* 2px scroll depth indicator */}
      <div
        aria-hidden="true"
        className="no-print fixed top-0 left-0 right-0 h-[2px] bg-[#E2E8F0] z-50"
      >
        <div
          className="h-full bg-[#0D9488] transition-[width] duration-150 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <header className="no-print sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#E2E8F0]">
        <div className="max-w-[1380px] mx-auto px-5 lg:px-6 h-16 flex items-center justify-between gap-6">
          {/* Zone 1: Single-line brand wordmark */}
          <a
            href="#hero"
            className="text-lg font-bold tracking-tight text-[#0B1F3A] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F766E]"
          >
            {SITE_CONFIG.brandName}
          </a>

          {/* Zone 2: Exact 8 single-line assessment navigation labels */}
          <nav
            aria-label="Primary navigation"
            className="hidden xl:flex items-center gap-4 2xl:gap-5 text-[12.5px] font-medium text-[#475569]"
          >
            {SITE_CONFIG.navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className="hover:text-[#0B1F3A] hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F766E]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single primary action CTA + mobile drawer toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#demo-request"
              className="inline-flex items-center px-3.5 py-2 text-xs font-semibold text-white bg-[#0B1F3A] hover:bg-[#16335B] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
            >
              Request a demo
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle section menu"
              className="xl:hidden inline-flex items-center justify-center w-10 h-10 text-[#0B1F3A] hover:bg-[#F1F5F9] rounded-md transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0F766E]"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Tablet & Mobile Section Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile section navigation"
            className="xl:hidden border-t border-[#E2E8F0] bg-white px-6 py-4"
          >
            <ul className="space-y-1">
              {SITE_CONFIG.allSections.map((sec) => (
                <li key={sec.id}>
                  <a
                    href={`#${sec.id}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-2.5 text-sm font-medium text-[#0B1F3A] border-b border-[#E2E8F0]/70 hover:text-[#0F766E]"
                  >
                    {sec.label}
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
