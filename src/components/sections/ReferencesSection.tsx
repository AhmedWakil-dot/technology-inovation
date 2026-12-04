import { useState } from 'react';
import { Copy, Check, ExternalLink } from 'lucide-react';
import { REFERENCES_DATA } from '../../data/referencesData';
import { ReferenceCategory } from '../../types/artefact';
import { SectionFrame } from '../layout/SectionFrame';

interface ReferencesSectionProps {
  showDraftMarkers: boolean;
}

const CATEGORIES: ('All' | ReferenceCategory)[] = [
  'All',
  'Academic',
  'Industry & Standards',
  'Regulatory',
];

export function ReferencesSection({ showDraftMarkers }: ReferencesSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ReferenceCategory>('All');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredRefs =
    selectedCategory === 'All'
      ? REFERENCES_DATA.references
      : REFERENCES_DATA.references.filter((ref) => ref.category === selectedCategory);

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2000);
    } catch {
      // Clipboard API unavailable in restricted context
    }
  };

  return (
    <SectionFrame
      id="references"
      sectionNumber={REFERENCES_DATA.sectionNumber}
      title={REFERENCES_DATA.title}
      kicker={REFERENCES_DATA.kicker}
      marginNotes={REFERENCES_DATA.marginNotes}
      showDraftMarkers={showDraftMarkers}
      printBreakBefore
    >
      <p className="text-sm leading-relaxed text-[#57534E] max-w-prose">
        {REFERENCES_DATA.introNote}
      </p>

      {/* Category Filter Segmented Control */}
      <div className="no-print flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Filter references by source type"
          className="inline-flex flex-wrap gap-1 p-1 bg-[#F2F0EA] border border-[#E4E1D8] rounded-md"
        >
          {CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-white text-[#141413] border border-[#E4E1D8]'
                    : 'text-[#57534E] hover:text-[#141413]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <span className="text-xs font-mono text-[#57534E] tabular-nums">
          Showing {filteredRefs.length} of {REFERENCES_DATA.references.length} entries
        </span>
      </div>

      {/* APA 7th Hanging-Indent Reference List */}
      <div className="bg-white border border-[#E4E1D8] rounded-md divide-y divide-[#E4E1D8]">
        {filteredRefs.map((ref) => (
          <article key={ref.id} className="p-5 print-avoid-break">
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1.5">
              <span className="text-[11px] font-medium text-[#57534E]">
                {ref.category} <span aria-hidden="true">·</span> APA 7th Format
              </span>

              <button
                type="button"
                onClick={() =>
                  handleCopy(ref.id, `${ref.citation}${ref.doiOrUrl ? ` ${ref.doiOrUrl}` : ''}`)
                }
                className="no-print inline-flex items-center gap-1.5 text-xs font-medium text-[#1E3A8A] hover:underline cursor-pointer whitespace-nowrap shrink-0"
              >
                {copiedId === ref.id ? (
                  <>
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy Citation</span>
                  </>
                )}
              </button>
            </div>

            {/* Hanging Indent APA Paragraph */}
            <p className="pl-8 -indent-8 text-sm leading-relaxed text-[#141413]">
              {ref.citation}{' '}
              {ref.doiOrUrl && (
                <a
                  href={ref.doiOrUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-xs text-[#1E3A8A] hover:underline break-all"
                >
                  <span>{ref.doiOrUrl}</span>
                  <ExternalLink className="no-print w-3 h-3 shrink-0" aria-hidden="true" />
                </a>
              )}
            </p>

            {showDraftMarkers && (
              <p className="mt-2 pl-8 text-xs text-[#57534E] italic">
                Verification action: {ref.verificationNote}
              </p>
            )}
          </article>
        ))}
      </div>
    </SectionFrame>
  );
}
