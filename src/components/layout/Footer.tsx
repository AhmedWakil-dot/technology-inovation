import { ArrowUp, Printer } from 'lucide-react';
import { ARTEFACT_CONFIG } from '../../data/artefactConfig';
import { computeArtefactWordCount } from '../../utils/wordCount';

interface FooterProps {
  onExportPdf: () => void;
}

export function Footer({ onExportPdf }: FooterProps) {
  const { totalWords, breakdown } = computeArtefactWordCount();

  return (
    <footer className="border-t border-[#E4E1D8] bg-[#F2F0EA]/60 py-12 mt-10">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-6 space-y-2">
            <p className="font-serif text-lg font-semibold text-[#141413]">
              {ARTEFACT_CONFIG.assessmentTitle}
            </p>
            <p className="text-xs text-[#57534E] leading-relaxed max-w-lg">
              Level 6 Digital Artefact Submission Template · Edit modular section content in{' '}
              <span className="font-mono">src/data/</span> and verify all draft metrics and APA 7th
              citations prior to Blackboard submission.
            </p>
          </div>

          <div className="md:col-span-4 space-y-2">
            <p className="text-[11px] font-semibold tracking-widest uppercase text-[#57534E]">
              Document Volume Summary ({totalWords.toLocaleString()} Total Words)
            </p>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs text-[#57534E] tabular-nums">
              {breakdown.map((item) => (
                <li key={item.section} className="flex justify-between gap-2">
                  <span>{item.section}</span>
                  <span className="font-mono text-[#141413]">{item.words}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="no-print md:col-span-2 flex md:flex-col items-start md:items-end gap-3">
            <button
              type="button"
              onClick={onExportPdf}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-[#1E3A8A] hover:bg-[#172E6E] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Export PDF</span>
            </button>
            <a
              href="#top"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#57534E] hover:text-[#141413] transition-colors whitespace-nowrap shrink-0"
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
