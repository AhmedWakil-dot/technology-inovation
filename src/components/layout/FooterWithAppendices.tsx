import { useState } from 'react';
import { ArrowUp, ChevronDown, ChevronUp, Printer, Video } from 'lucide-react';
import { AI_STATEMENT_DATA } from '../../data/aiStatementData';
import { SITE_CONFIG } from '../../data/siteConfig';
import { ReferencesSection } from '../sections/ReferencesSection';

interface FooterWithAppendicesProps {
  onPrintReport: () => void;
}

/**
 * Academic Footer housing Section 7 (References) and Section 8 (Generative AI Statement),
 * plus prompt-retention confirmation and PDF export.
 */
export function FooterWithAppendices({ onPrintReport }: FooterWithAppendicesProps) {
  const [showPresentationGuide, setShowPresentationGuide] = useState(false);

  return (
    <footer className="bg-[#0B1F3A] text-white pt-16 pb-12">
      <div className="max-w-[1200px] mx-auto px-6 space-y-12">
        {/* Section 7: References */}
        <ReferencesSection />

        {/* Section 8: Generative AI Statement */}
        <div id="generative-ai-statement" className="pb-12 border-b border-slate-700/70">
          <div className="max-w-3xl mb-6">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#5EEAD4] mb-1.5">
              Section {AI_STATEMENT_DATA.sectionNumber} <span aria-hidden="true">·</span> Academic
              Integrity Disclosure
            </p>
            <h2 className="text-2xl lg:text-3xl font-bold text-white">
              {AI_STATEMENT_DATA.title}
            </h2>
          </div>

          <div className="max-w-3xl space-y-4 text-sm sm:text-base leading-relaxed text-slate-200 font-serif mb-6">
            {AI_STATEMENT_DATA.declarationParagraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          <p className="max-w-3xl text-xs font-mono text-[#5EEAD4] bg-[#16335B]/80 border border-slate-700 rounded-md px-4 py-3 mb-8">
            {AI_STATEMENT_DATA.retentionNotice}
          </p>

          {/* Structured AI Usage Table */}
          <div className="overflow-x-auto border border-slate-700/80 rounded-md bg-[#16335B]/60">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-[#16335B] border-b border-slate-700 uppercase tracking-wider text-[#5EEAD4]">
                  <th className="py-3 px-4 font-semibold">ID</th>
                  <th className="py-3 px-4 font-semibold">Tool &amp; Elements</th>
                  <th className="py-3 px-4 font-semibold">How Applied</th>
                  <th className="py-3 px-4 font-semibold">Author Review &amp; Verification</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700/70">
                {AI_STATEMENT_DATA.usageLog.map((entry) => (
                  <tr key={entry.id} className="align-top">
                    <td className="py-3.5 px-4 font-mono text-[#5EEAD4] whitespace-nowrap">
                      {entry.id}
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="font-semibold text-white">{entry.toolName}</div>
                      <div className="text-slate-300 mt-0.5">{entry.areaUsed}</div>
                    </td>
                    <td className="py-3.5 px-4 text-slate-200 leading-relaxed">
                      {entry.howApplied}
                    </td>
                    <td className="py-3.5 px-4 text-slate-100 leading-relaxed">
                      {entry.authorReviewAction}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Optional Collapsible Presentation Outline */}
          <div className="mt-8 border border-slate-700/80 rounded-md bg-[#16335B]/45">
            <button
              type="button"
              onClick={() => setShowPresentationGuide((prev) => !prev)}
              aria-expanded={showPresentationGuide}
              className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left hover:bg-[#16335B]/80 transition-colors cursor-pointer"
            >
              <div className="flex items-start gap-3">
                <Video className="w-4 h-4 text-[#5EEAD4] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-bold text-white">
                    {AI_STATEMENT_DATA.presentationGuide.heading}
                  </h3>
                  <p className="text-xs text-slate-300 mt-0.5">
                    {AI_STATEMENT_DATA.presentationGuide.intro}
                  </p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5EEAD4] whitespace-nowrap shrink-0">
                <span>{showPresentationGuide ? 'Hide outline' : 'View outline'}</span>
                {showPresentationGuide ? (
                  <ChevronUp className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <ChevronDown className="w-4 h-4" aria-hidden="true" />
                )}
              </span>
            </button>

            {showPresentationGuide && (
              <div className="border-t border-slate-700/70 overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-[#16335B] border-b border-slate-700 uppercase tracking-wider text-[#5EEAD4]">
                      <th className="py-3 px-4 font-semibold whitespace-nowrap">Time</th>
                      <th className="py-3 px-4 font-semibold">Section Focus</th>
                      <th className="py-3 px-4 font-semibold">Key Talking Points</th>
                      <th className="py-3 px-4 font-semibold">Live Screen Demo</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-700/70">
                    {AI_STATEMENT_DATA.presentationGuide.segments.map((seg) => (
                      <tr key={seg.id} className="align-top">
                        <td className="py-3.5 px-4 font-mono text-[#5EEAD4] whitespace-nowrap">
                          {seg.timeRange}
                        </td>
                        <td className="py-3.5 px-4 font-semibold text-white">
                          {seg.sectionFocus}
                        </td>
                        <td className="py-3.5 px-4 text-slate-200 leading-relaxed">
                          {seg.talkingPoints}
                        </td>
                        <td className="py-3.5 px-4 text-slate-300 leading-relaxed">
                          {seg.onScreenAction}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        {/* Quiet Colophon Bar */}
        <div className="flex flex-wrap items-center justify-between gap-6 text-xs text-slate-300">
          <div>
            <p className="font-bold text-white text-sm">{SITE_CONFIG.projectTitle}</p>
            <p className="mt-1 text-slate-400">
              Level 6 Technology Innovation Assessment · Ready for Vercel / GitHub Pages deployment
              &amp; clean PDF export.
            </p>
          </div>

          <div className="no-print flex items-center gap-4">
            <button
              type="button"
              onClick={onPrintReport}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#0B1F3A] bg-white hover:bg-slate-100 rounded-md transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Export PDF</span>
            </button>
            <a
              href="#hero"
              className="inline-flex items-center gap-1 text-slate-200 hover:text-white transition-colors"
            >
              <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Back to Top</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
