import { Printer } from 'lucide-react';
import { SITE_CONFIG } from '../../data/siteConfig';

interface FooterWithAppendicesProps {
  onPrintReport: () => void;
  onNavigate: (pageId: string) => void;
}

/**
 * Compact global colophon footer displayed across all pages.
 * Full References and Generative AI Statement now live on their own dedicated pages.
 */
export function FooterWithAppendices({
  onPrintReport,
  onNavigate,
}: FooterWithAppendicesProps) {
  return (
    <footer className="bg-[#0B1F3A] text-white border-t border-slate-700/80 py-8">
      <div className="max-w-[1200px] mx-auto px-6 flex flex-wrap items-center justify-between gap-6 text-xs text-slate-300">
        <div>
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('hero');
            }}
            className="font-bold text-white text-sm hover:text-[#5EEAD4] transition-colors"
          >
            {SITE_CONFIG.projectTitle}
          </a>
          <p className="mt-1 text-slate-400">
            Level 6 Technology Innovation Assessment · Multi-page web artefact (PDF export prints
            all pages together).
          </p>
        </div>

        <div className="no-print flex flex-wrap items-center gap-4">
          <a
            href="#references"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('references');
            }}
            className="text-slate-300 hover:text-white transition-colors whitespace-nowrap"
          >
            References
          </a>
          <a
            href="#generative-ai-statement"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('generative-ai-statement');
            }}
            className="text-slate-300 hover:text-white transition-colors whitespace-nowrap"
          >
            Generative AI Statement
          </a>
          <button
            type="button"
            onClick={onPrintReport}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#0B1F3A] bg-white hover:bg-slate-100 rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Printer className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Export Full PDF</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
