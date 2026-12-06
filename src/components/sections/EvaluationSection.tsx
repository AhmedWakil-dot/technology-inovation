import { CheckCircle2, AlertTriangle, ShieldCheck, Globe } from 'lucide-react';
import { motion } from 'motion/react';
import { EVALUATION_DATA } from '../../data/evaluationData';
import { IMPLEMENTATION_DATA } from '../../data/implementationData';
import { ResearchSummaryBox } from '../layout/ResearchSummaryBox';

/**
 * Section 5: Impact and Evaluation
 * Benefits, risks & mitigations table, digital exclusion, UK GDPR, alert fatigue,
 * algorithmic bias, interoperability, clinical oversight, implementation roadmap, and KPIs.
 */
export function EvaluationSection() {
  return (
    <section
      id="impact-and-evaluation"
      className="py-16 lg:py-20 bg-[#F8FAFC] border-b border-[#E2E8F0]"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.35 }}
          className="max-w-3xl mb-10"
        >
          <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#0F766E] mb-2">
            Section {EVALUATION_DATA.sectionNumber} <span aria-hidden="true">·</span> Responsible
            Technologies
          </p>
          <h2 className="text-3xl lg:text-4xl font-bold tracking-tight text-[#0B1F3A] [text-wrap:balance] mb-3">
            {EVALUATION_DATA.title}
          </h2>
          <p className="text-base text-[#475569] leading-relaxed">{EVALUATION_DATA.subtitle}</p>
        </motion.div>

        {/* Expected Benefits vs Risks & Clinical Oversight */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
          <div className="bg-white border border-[#CBD5E1] rounded-lg p-6 lg:p-7 print-avoid-break">
            <div className="flex items-center gap-2 text-sm font-bold text-[#0F766E] pb-3 mb-5 border-b border-[#E2E8F0]">
              <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Expected Benefits</span>
            </div>
            <ul className="space-y-4">
              {EVALUATION_DATA.benefits.map((item) => (
                <li key={item.title}>
                  <h3 className="text-sm font-bold text-[#0B1F3A] mb-1">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-[#334155]">{item.detail}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-[#FFFBEB]/70 border border-[#F59E0B]/40 rounded-lg p-6 lg:p-7 print-avoid-break">
            <div className="flex items-center gap-2 text-sm font-bold text-[#B45309] pb-3 mb-5 border-b border-[#F59E0B]/30">
              <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Key Risks, Limitations &amp; Clinical Oversight</span>
            </div>
            <ul className="space-y-4">
              {EVALUATION_DATA.limitationsAndRisks.map((item) => (
                <li key={item.title}>
                  <h3 className="text-sm font-bold text-[#0B1F3A] mb-1">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-[#334155]">{item.detail}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Benefits, Risks & Mitigations Table */}
        <div className="mb-10 print-avoid-break">
          <h3 className="text-xl font-bold text-[#0B1F3A] mb-4">
            Benefits, Risks &amp; Mitigations Table
          </h3>
          <div className="overflow-x-auto bg-white border border-[#CBD5E1] rounded-lg">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#0B1F3A] text-white text-xs uppercase tracking-wider">
                  <th className="py-3.5 px-4 font-semibold">Theme / Domain</th>
                  <th className="py-3.5 px-4 font-semibold">Expected Benefit</th>
                  <th className="py-3.5 px-4 font-semibold">Identified Risk</th>
                  <th className="py-3.5 px-4 font-semibold">Mitigation Strategy</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {EVALUATION_DATA.comparisonMatrix.map((row) => (
                  <tr key={row.domain} className="align-top hover:bg-[#F8FAFC] transition-colors">
                    <td className="py-4 px-4 font-semibold text-[#0B1F3A]">{row.domain}</td>
                    <td className="py-4 px-4 text-[#0F766E]">{row.benefit}</td>
                    <td className="py-4 px-4 text-[#B45309]">{row.riskOrChallenge}</td>
                    <td className="py-4 px-4 text-[#334155] leading-relaxed">
                      {row.mitigationStrategy}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Ethical & Responsible Innovation Cards */}
        <div className="bg-white border border-[#CBD5E1] rounded-lg p-6 lg:p-8 mb-10 print-avoid-break">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0F766E] mb-2">
            <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Responsible Innovation &amp; UK GDPR</span>
          </div>
          <h3 className="text-xl font-bold text-[#0B1F3A] mb-5">
            {EVALUATION_DATA.dataPrivacyAndEthics.heading}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {EVALUATION_DATA.dataPrivacyAndEthics.items.map((item) => (
              <div key={item.title} className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-md p-5">
                <h4 className="text-sm font-bold text-[#0B1F3A] mb-1.5">{item.title}</h4>
                <p className="text-sm leading-relaxed text-[#334155]">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Digital Exclusion Safeguards */}
        <div className="bg-white border border-[#CBD5E1] rounded-lg p-6 lg:p-8 mb-12 print-avoid-break">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0F766E] mb-2">
            <Globe className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Health Equity &amp; Inclusion</span>
          </div>
          <h3 className="text-xl font-bold text-[#0B1F3A] mb-2">
            {EVALUATION_DATA.digitalExclusion.heading}
          </h3>
          <p className="text-sm text-[#475569] leading-relaxed max-w-3xl mb-5">
            {EVALUATION_DATA.digitalExclusion.intro}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {EVALUATION_DATA.digitalExclusion.strategies.map((item) => (
              <div
                key={item.barrier}
                className="p-4 bg-[#F8FAFC] border border-[#E2E8F0] rounded-md"
              >
                <p className="text-xs font-bold text-[#B45309] mb-1.5">{item.barrier}</p>
                <p className="text-xs leading-relaxed text-[#334155]">{item.solution}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Phased Implementation Roadmap (Integration, Training, Pilot, Evaluation, Scale) */}
        <div className="mb-12 print-break-before">
          <div className="max-w-3xl mb-5">
            <h3 className="text-2xl font-bold text-[#0B1F3A] mb-1.5">
              {IMPLEMENTATION_DATA.roadmapHeading}
            </h3>
            <p className="text-sm text-[#475569] leading-relaxed">
              {IMPLEMENTATION_DATA.roadmapIntro}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {IMPLEMENTATION_DATA.roadmapPhases.map((phase) => (
              <article
                key={phase.phase}
                className="bg-white border border-[#CBD5E1] rounded-md p-5 flex flex-col justify-between print-avoid-break"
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
                  <h4 className="text-base font-bold text-[#0B1F3A] leading-snug mb-3">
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

        {/* 5 Core Success KPIs */}
        <div className="print-avoid-break">
          <div className="max-w-3xl mb-5">
            <h3 className="text-xl font-bold text-[#0B1F3A] mb-1.5">
              {IMPLEMENTATION_DATA.kpisHeading}
            </h3>
            <p className="text-sm text-[#475569] leading-relaxed">
              {IMPLEMENTATION_DATA.kpisIntro}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {IMPLEMENTATION_DATA.kpis.map((kpi, idx) => (
              <div
                key={kpi.metric}
                className="bg-white border border-[#E2E8F0] rounded-md p-5 flex flex-col justify-between"
              >
                <div>
                  <p className="text-[11px] font-mono text-[#0F766E] mb-1">KPI 0{idx + 1}</p>
                  <h4 className="text-sm font-bold text-[#0B1F3A] mb-2">{kpi.metric}</h4>
                  <p className="text-xs leading-relaxed text-[#334155] mb-3">
                    {kpi.targetDefinition}
                  </p>
                </div>
                <p className="text-[11px] leading-relaxed text-[#475569] pt-2.5 border-t border-[#E2E8F0]">
                  <strong className="text-[#0B1F3A]">Measure:</strong> {kpi.measurementMethod}
                </p>
              </div>
            ))}
          </div>
        </div>

        <ResearchSummaryBox evidence={EVALUATION_DATA.keyEvidence} />
      </div>
    </section>
  );
}
