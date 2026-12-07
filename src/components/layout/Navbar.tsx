import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '../../data/siteConfig';

interface NavbarProps {
  activePage: string;
  onNavigate: (pageId: string) => void;
}

/**
 * Sticky 3-zone multi-page navigation bar featuring all 8 exact assessment page links,
 * active page indicator, and responsive drawer.
 */
export function Navbar({ activePage, onNavigate }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, pageId: string) => {
    e.preventDefault();
    onNavigate(pageId);
    setMobileMenuOpen(false);
  };

  return (
    <header className="no-print sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#E2E8F0]">
      <div className="max-w-[1380px] mx-auto px-5 lg:px-6 h-16 flex items-center justify-between gap-6">
        {/* Zone 1: Single-line brand wordmark (returns to Home page) */}
        <a
          href="#hero"
          aria-current={activePage === 'hero' ? 'page' : undefined}
          onClick={(e) => handleLinkClick(e, 'hero')}
          className="text-lg font-bold tracking-tight text-[#0B1F3A] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F766E]"
        >
          {SITE_CONFIG.brandName}
        </a>

        {/* Zone 2: Exact 8 single-line assessment page links */}
        <nav
          aria-label="Primary navigation"
          className="hidden xl:flex items-center gap-4 2xl:gap-5 text-[12.5px] font-medium"
        >
          {SITE_CONFIG.navLinks.map((link) => {
            const isActive = activePage === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => handleLinkClick(e, link.id)}
                className={`py-1 border-b-2 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F766E] ${
                  isActive
                    ? 'text-[#0F766E] border-[#0F766E] font-semibold'
                    : 'text-[#475569] border-transparent hover:text-[#0B1F3A] hover:border-[#CBD5E1]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action CTA + mobile drawer toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#demo-request"
            aria-current={activePage === 'demo-request' ? 'page' : undefined}
            onClick={(e) => handleLinkClick(e, 'demo-request')}
            className={`inline-flex items-center px-3.5 py-2 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] ${
              activePage === 'demo-request'
                ? 'bg-[#0F766E] text-white'
                : 'bg-[#0B1F3A] text-white hover:bg-[#16335B]'
            }`}
          >
            Request a demo
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle page menu"
            className="xl:hidden inline-flex items-center justify-center w-10 h-10 text-[#0B1F3A] hover:bg-[#F1F5F9] rounded-md transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0F766E]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Tablet & Mobile Page Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile page navigation"
          className="xl:hidden border-t border-[#E2E8F0] bg-white px-6 py-4"
        >
          <ul className="space-y-1">
            <li>
              <a
                href="#hero"
                aria-current={activePage === 'hero' ? 'page' : undefined}
                onClick={(e) => handleLinkClick(e, 'hero')}
                className={`block py-2.5 text-sm font-medium border-b border-[#E2E8F0]/70 ${
                  activePage === 'hero'
                    ? 'text-[#0F766E] font-semibold'
                    : 'text-[#0B1F3A] hover:text-[#0F766E]'
                }`}
              >
                Home
              </a>
            </li>
            {SITE_CONFIG.allSections.map((sec) => {
              const isActive = activePage === sec.id;
              return (
                <li key={sec.id}>
                  <a
                    href={`#${sec.id}`}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={(e) => handleLinkClick(e, sec.id)}
                    className={`block py-2.5 text-sm font-medium border-b border-[#E2E8F0]/70 ${
                      isActive
                        ? 'text-[#0F766E] font-semibold'
                        : 'text-[#0B1F3A] hover:text-[#0F766E]'
                    }`}
                  >
                    {sec.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
