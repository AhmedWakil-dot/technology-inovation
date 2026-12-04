import { ReactNode } from 'react';
import { MarginNote } from '../../types/artefact';

interface SectionFrameProps {
  id: string;
  sectionNumber: string;
  title: string;
  kicker: string;
  marginNotes?: MarginNote[];
  showDraftMarkers: boolean;
  children: ReactNode;
  printBreakBefore?: boolean;
}

export function SectionFrame({
  id,
  sectionNumber,
  title,
  kicker,
  marginNotes = [],
  showDraftMarkers,
  children,
  printBreakBefore = false,
}: SectionFrameProps) {
  const visibleMarginNotes = showDraftMarkers
    ? marginNotes
    : marginNotes.filter((note) => !note.isDraftMarker);

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`scroll-mt-20 py-14 lg:py-20 border-t border-[#E4E1D8] ${
        printBreakBefore ? 'print-break-before' : ''
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Section Editorial Header */}
        <div className="mb-10">
          <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#57534E] mb-3">
            Section {sectionNumber} <span aria-hidden="true">·</span> {kicker}
          </p>
          <h2
            id={`${id}-heading`}
            className="font-serif text-3xl lg:text-[2.25rem] font-semibold tracking-tight text-[#141413] leading-[1.2] max-w-3xl [text-wrap:balance]"
          >
            {sectionNumber}. {title}
          </h2>
        </div>

        {/* Asymmetric 70% Narrative + 30% Margin Notes Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-8 space-y-8">{children}</div>

          <aside
            aria-label={`${title} margin notes`}
            className="lg:col-span-4 space-y-5 lg:sticky lg:top-24"
          >
            {visibleMarginNotes.map((note) => (
              <div
                key={note.id}
                className={`p-5 border border-[#E4E1D8] rounded-md ${
                  note.isDraftMarker ? 'bg-[#F2F0EA]' : 'bg-white'
                }`}
              >
                <p className="text-xs font-semibold tracking-wider uppercase text-[#1E3A8A] mb-1.5">
                  {note.label}
                </p>
                <p className="text-[13px] leading-relaxed text-[#57534E]">{note.text}</p>
              </div>
            ))}
          </aside>
        </div>
      </div>
    </section>
  );
}
