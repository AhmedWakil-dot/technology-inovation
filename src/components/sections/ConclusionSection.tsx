import { CONCLUSION_DATA } from '../../data/conclusionData';
import { ResearchSummaryBox } from '../layout/ResearchSummaryBox';

/**
 * Section 9: Conclusion & Future Development
 * Synthesises findings and details forward-looking features beyond initial rollout.
 */
export function ConclusionSection() {
  return (
    <section
      id="conclusion"
      className="py-16 lg:py-20 bg-[#F8FAFC] border-b border-[#E2E8F0] print-break-before"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="max-w-3xl mb-10">
          <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#0F766E] mb-2">
            Section {CONCLUSION_DATA.sectionNumber} <span aria-hidden="true">·</span> Synthesis
            &amp; Outlook
          </p>
          <h2 className="text-3xl lg:text-4xl font-bold tracking-tight text-[#0B1F3A] [text-wrap:balance] mb-3">
            {CONCLUSION_DATA.title}
          </h2>
          <p className="text-base text-[#475569] leading-relaxed">{CONCLUSION_DATA.subtitle}</p>
        </div>

        <div className="max-w-3xl space-y-5 academic-prose mb-12">
          {CONCLUSION_DATA.paragraphs.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>

        {/* Future Development Horizon */}
        <div className="print-avoid-break">
          <h3 className="text-xl font-bold text-[#0B1F3A] mb-4">
            {CONCLUSION_DATA.futureDevelopmentHeading}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CONCLUSION_DATA.futureFeatures.map((feature, idx) => (
              <div
                key={feature.title}
                className="bg-white border border-[#CBD5E1] rounded-md p-5"
              >
                <p className="text-[11px] font-mono text-[#0F766E] mb-1">Next 0{idx + 1}</p>
                <h4 className="text-sm font-bold text-[#0B1F3A] mb-2">{feature.title}</h4>
                <p className="text-xs leading-relaxed text-[#334155]">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>

        <ResearchSummaryBox evidence={CONCLUSION_DATA.keyEvidence} />
      </div>
    </section>
  );
}
