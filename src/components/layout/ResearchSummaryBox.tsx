import { BookOpen } from 'lucide-react';
import { KeyEvidenceItem } from '../../types/carebridge';

interface ResearchSummaryBoxProps {
  evidence: KeyEvidenceItem;
}

/**
 * Reusable Key Evidence / Research Summary callout box for academic rigor.
 */
export function ResearchSummaryBox({ evidence }: ResearchSummaryBoxProps) {
  return (
    <aside
      aria-label={evidence.title}
      className="mt-10 bg-[#F1F5F9]/80 border border-[#CBD5E1] rounded-md p-6 print-avoid-break"
    >
      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0F766E] mb-2">
        <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>{evidence.title}</span>
      </div>
      <p className="text-sm leading-relaxed text-[#0B1F3A]">{evidence.summary}</p>
      <p className="mt-3 pt-2.5 border-t border-[#CBD5E1]/70 text-xs font-mono text-[#475569]">
        {evidence.citationTag}
      </p>
    </aside>
  );
}
