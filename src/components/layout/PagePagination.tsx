import { ArrowLeft, ArrowRight } from 'lucide-react';

export interface PageMeta {
  id: string;
  label: string;
}

interface PagePaginationProps {
  pages: PageMeta[];
  activePageId: string;
  onNavigate: (pageId: string) => void;
}

/**
 * Previous / Next page pagination bar displayed at the bottom of each standalone page.
 * Hidden during print/PDF export.
 */
export function PagePagination({ pages, activePageId, onNavigate }: PagePaginationProps) {
  const currentIndex = pages.findIndex((p) => p.id === activePageId);
  if (currentIndex === -1) return null;

  const prevPage = currentIndex > 0 ? pages[currentIndex - 1] : null;
  const nextPage = currentIndex < pages.length - 1 ? pages[currentIndex + 1] : null;

  return (
    <nav
      aria-label="Page pagination"
      className="no-print bg-white border-t border-[#E2E8F0] py-6"
    >
      <div className="max-w-[1200px] mx-auto px-6 flex items-center justify-between gap-4">
        <div className="min-w-0 flex-1">
          {prevPage ? (
            <a
              href={`#${prevPage.id}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(prevPage.id);
              }}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#0B1F3A] hover:text-[#0F766E] transition-colors"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="truncate">
                <span className="hidden sm:inline text-[#64748B] font-normal mr-1">Previous:</span>
                {prevPage.label}
              </span>
            </a>
          ) : (
            <span className="text-xs text-[#94A3B8]">Start of artefact</span>
          )}
        </div>

        <span className="text-xs font-mono text-[#64748B] tabular-nums whitespace-nowrap shrink-0">
          Page {currentIndex + 1} of {pages.length}
        </span>

        <div className="min-w-0 flex-1 flex justify-end">
          {nextPage ? (
            <a
              href={`#${nextPage.id}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(nextPage.id);
              }}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#0F766E] hover:text-[#0B1F3A] transition-colors"
            >
              <span className="truncate">
                <span className="hidden sm:inline text-[#64748B] font-normal mr-1">Next:</span>
                {nextPage.label}
              </span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          ) : (
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('hero');
              }}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0B1F3A] hover:text-[#0F766E] transition-colors"
            >
              <span>Return Home</span>
            </a>
          )}
        </div>
      </div>
    </nav>
  );
}
