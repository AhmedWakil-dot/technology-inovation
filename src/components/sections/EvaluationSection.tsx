import { CheckCircle2, AlertTriangle, ShieldCheck, Globe } from 'lucide-react';
import { EVALUATION_DATA } from '../../data/evaluationData';
import { ResearchSummaryBox } from '../layout/ResearchSummaryBox';

/**
 * Section 7: Limitations, Risks, Data/Privacy/Ethics & Digital Exclusion
 * Balanced critical appraisal explicitly addressing AI boundaries, GDPR accountability, and health equity.
 */
export function EvaluationSection() {
  return (
    <section id="evaluation" className="py-16 lg:py-20 bg-white border-b border-[#E2E8F0]">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="max-w-3xl mb-10">
          <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#0F766E] mb-2">
            Section {EVALUATION_DATA.sectionNumber} <span aria-hidden="true">·</span> Critical
            Appraisal
          </p>
          <h2 className="text-3xl lg:text-4xl font-bold tracking-tight text-[#0B1F3A] [text-wrap:balance] mb-3">
            {EVALUATION_DATA.title}
          </h2>
          <p className="text-base text-[#475569] leading-relaxed">{EVALUATION_DATA.subtitle}</p>
        </div>

        {/* Expected Benefits vs Limitations & Technology Risks */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
          <div className="bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg p-6 lg:p-7 print-avoid-break">
            <div className="flex items-center gap-2 text-sm font-bold text-[#0F766E] pb-3 mb-5 border-b border-[#E2E8F0]">
              <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Expected Clinical &amp; Operational Benefits</span>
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

          <div className="bg-[#FFFBEB]/60 border border-[#F59E0B]/40 rounded-lg p-6 lg:p-7 print-avoid-break">
            <div className="flex items-center gap-2 text-sm font-bold text-[#B45309] pb-3 mb-5 border-b border-[#F59E0B]/30">
              <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Limitations, AI Boundaries &amp; Key Risks</span>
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

        {/* Data, Privacy, Ethics & Alert Accountability */}
        <div className="bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg p-6 lg:p-8 mb-10 print-avoid-break">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0F766E] mb-2">
            <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Responsible Innovation &amp; Governance</span>
          </div>
          <h3 className="text-xl font-bold text-[#0B1F3A] mb-5">
            {EVALUATION_DATA.dataPrivacyAndEthics.heading}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {EVALUATION_DATA.dataPrivacyAndEthics.items.map((item) => (
              <div key={item.title} className="bg-white border border-[#E2E8F0] rounded-md p-5">
                <h4 className="text-sm font-bold text-[#0B1F3A] mb-1.5">{item.title}</h4>
                <p className="text-sm leading-relaxed text-[#334155]">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Digital Exclusion Safeguards */}
        <div className="bg-white border border-[#CBD5E1] rounded-lg p-6 lg:p-8 mb-10 print-avoid-break">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0F766E] mb-2">
            <Globe className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Equity &amp; Accessibility</span>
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

        {/* Summary Benefits, Risks & Mitigation Matrix */}
        <div className="print-avoid-break">
          <h3 className="text-lg font-bold text-[#0B1F3A] mb-4">
            Summary Matrix: Benefits, Risks &amp; Mitigation Strategies
          </h3>
          <div className="overflow-x-auto bg-white border border-[#CBD5E1] rounded-lg">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#0B1F3A] text-white text-xs uppercase tracking-wider">
                  <th className="py-3.5 px-4 font-semibold">Evaluation Domain</th>
                  <th className="py-3.5 px-4 font-semibold">Primary Benefit</th>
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

        <ResearchSummaryBox evidence={EVALUATION_DATA.keyEvidence} />
      </div>
    </section>
  );
}
