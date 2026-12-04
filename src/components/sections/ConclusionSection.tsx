import { CONCLUSION_DATA } from '../../data/conclusionData';
import { SectionFrame } from '../layout/SectionFrame';

interface ConclusionSectionProps {
  showDraftMarkers: boolean;
}

export function ConclusionSection({ showDraftMarkers }: ConclusionSectionProps) {
  return (
    <SectionFrame
      id="conclusion"
      sectionNumber={CONCLUSION_DATA.sectionNumber}
      title={CONCLUSION_DATA.title}
      kicker={CONCLUSION_DATA.kicker}
      marginNotes={CONCLUSION_DATA.marginNotes}
      showDraftMarkers={showDraftMarkers}
      printBreakBefore
    >
      {/* Editorial Pull Quote (Top/Bottom Hairline Rules, No Thick Left Bar) */}
      <blockquote className="py-6 border-y border-[#E4E1D8] my-2 print-avoid-break">
        <p className="font-serif italic text-xl lg:text-2xl leading-relaxed text-[#141413] max-w-2xl">
          &ldquo;{CONCLUSION_DATA.pullQuote}&rdquo;
        </p>
      </blockquote>

      {/* Structured Synthesis Grid */}
      <div className="space-y-7 max-w-prose pt-2">
        {CONCLUSION_DATA.subsections.map((sub, idx) => (
          <div key={sub.heading} className="print-avoid-break">
            <h3 className="font-serif text-xl font-semibold text-[#141413] mb-2">
              5.{idx + 1} {sub.heading}
            </h3>
            <p className="text-[15.5px] leading-[1.75] text-[#141413]">{sub.body}</p>
          </div>
        ))}
      </div>
    </SectionFrame>
  );
}
