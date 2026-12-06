import { useState } from 'react';
import { Copy, Check, ExternalLink } from 'lucide-react';
import { REFERENCES_DATA } from '../../data/referencesData';
import { ReferenceCategory } from '../../types/carebridge';

const CATEGORIES: ('All' | ReferenceCategory)[] = [
  'All',
  'Policy & NHS',
  'Digital Health & WHO',
  'Peer-Reviewed',
];

/**
 * Section 8/9: Full APA 7th Reference List with category filter and copy action.
 */
export function ReferencesSection() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ReferenceCategory>('All');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filtered =
    selectedCategory === 'All'
      ? REFERENCES_DATA
      : REFERENCES_DATA.filter((ref) => ref.category === selectedCategory);

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <div id="references" className="pb-12 border-b border-slate-700/70 print-break-before">
      <div className="flex flex-wrap items-baseline justify-between gap-4 mb-6">
        <div>
          <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#5EEAD4] mb-1.5">
            Section 07 <span aria-hidden="true">·</span> APA 7th Edition Reference List
          </p>
          <h2 className="text-2xl lg:text-3xl font-bold text-white">References</h2>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter APA references"
          className="no-print inline-flex flex-wrap gap-1 p-1 bg-[#16335B] border border-slate-700 rounded-md"
        >
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-white text-[#0B1F3A]'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-4">
        {filtered.map((ref) => (
          <article
            key={ref.id}
            className="p-5 bg-[#16335B]/70 border border-slate-700/80 rounded-md print-avoid-break"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
              <span className="text-[11px] font-mono text-[#5EEAD4]">{ref.category}</span>
              <button
                type="button"
                onClick={() =>
                  handleCopy(ref.id, `${ref.citation}${ref.url ? ` ${ref.url}` : ''}`)
                }
                className="no-print inline-flex items-center gap-1.5 text-xs text-slate-300 hover:text-white cursor-pointer"
              >
                {copiedId === ref.id ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#5EEAD4]" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy APA</span>
                  </>
                )}
              </button>
            </div>

            {/* APA 7th hanging indent (0.5 in) with semantic italics and full active URL */}
            <p className="pl-8 -indent-8 text-sm leading-loose text-slate-100 font-serif">
              {ref.segments.map((seg, i) =>
                seg.italic ? <em key={i}>{seg.text}</em> : <span key={i}>{seg.text}</span>
              )}{' '}
              {ref.url && (
                <a
                  href={ref.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 break-all text-[#5EEAD4] hover:underline"
                >
                  <span>{ref.urlLabel ?? ref.url}</span>
                  <ExternalLink className="no-print w-3 h-3 shrink-0" aria-hidden="true" />
                </a>
              )}
            </p>

            {ref.verificationNote && (
              <p className="mt-2 pl-8 text-xs text-slate-400 italic">{ref.verificationNote}</p>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
