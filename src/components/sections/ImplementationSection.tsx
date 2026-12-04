import { IMPLEMENTATION_DATA } from '../../data/implementationData';
import { ResearchSummaryBox } from '../layout/ResearchSummaryBox';

/**
 * Section 8: Implementation Roadmap & Success Measures
 * 6-12 month NHS rollout plan plus 6 measurable KPIs.
 */
export function ImplementationSection() {
  return (
    <section
      id="implementation"
      className="py-16 lg:py-20 bg-white border-b border-[#E2E8F0] print-break-before"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="max-w-3xl mb-10">
          <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#0F766E] mb-2">
            Section {IMPLEMENTATION_DATA.sectionNumber} <span aria-hidden="true">·</span>{' '}
            Delivery &amp; Measurement
          </p>
          <h2 className="text-3xl lg:text-4xl font-bold tracking-tight text-[#0B1F3A] [text-wrap:balance] mb-3">
            {IMPLEMENTATION_DATA.title}
          </h2>
          <p className="text-base text-[#475569] leading-relaxed">
            {IMPLEMENTATION_DATA.subtitle}
          </p>
        </div>

        <p className="academic-prose max-w-3xl mb-8">{IMPLEMENTATION_DATA.roadmapIntro}</p>

        {/* 6–12 Month Rollout Plan */}
        <div className="mb-12">
          <h3 className="text-lg font-bold text-[#0B1F3A] mb-4">
            Phased 6–12 Month NHS Trust Rollout Plan
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {IMPLEMENTATION_DATA.roadmapPhases.map((phase) => (
              <article
                key={phase.phase}
                className="bg-[#F8FAFC] border border-[#CBD5E1] rounded-md p-5 flex flex-col justify-between print-avoid-break"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-2 mb-2">
                    <span className="text-xs font-mono font-semibold text-[#0F766E]">
                      {phase.phase}
                    </span>
                    <span className="text-xs font-mono text-[#475569] tabular-nums">
                      {phase.timeframe}
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-[#0B1F3A] leading-snug mb-3">
                    {phase.title}
                  </h4>
                  <ul className="space-y-2 mb-4">
                    {phase.objectives.map((obj, idx) => (
                      <li key={idx} className="text-xs leading-relaxed text-[#334155]">
                        • {obj}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-3 border-t border-[#E2E8F0]">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-[#0F766E]">
                    Key Deliverable
                  </p>
                  <p className="text-xs font-medium text-[#0B1F3A] mt-0.5 leading-relaxed">
                    {phase.deliverable}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Success Measures & KPIs */}
        <div className="print-avoid-break">
          <div className="max-w-3xl mb-5">
            <h3 className="text-lg font-bold text-[#0B1F3A] mb-1.5">
              {IMPLEMENTATION_DATA.kpisHeading}
            </h3>
            <p className="text-sm text-[#475569] leading-relaxed">
              {IMPLEMENTATION_DATA.kpisIntro}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {IMPLEMENTATION_DATA.kpis.map((kpi, idx) => (
              <div
                key={kpi.metric}
                className="bg-white border border-[#E2E8F0] rounded-md p-5"
              >
                <p className="text-[11px] font-mono text-[#0F766E] mb-1">KPI 0{idx + 1}</p>
                <h4 className="text-base font-bold text-[#0B1F3A] mb-2">{kpi.metric}</h4>
                <p className="text-xs leading-relaxed text-[#334155] mb-3">
                  {kpi.targetDefinition}
                </p>
                <p className="text-[11px] leading-relaxed text-[#475569] pt-2.5 border-t border-[#E2E8F0]">
                  <strong className="text-[#0B1F3A]">Evaluation:</strong> {kpi.measurementMethod}
                </p>
              </div>
            ))}
          </div>
        </div>

        <ResearchSummaryBox evidence={IMPLEMENTATION_DATA.keyEvidence} />
      </div>
    </section>
  );
}
