import { motion } from 'motion/react';
import { PROBLEM_DATA } from '../../data/problemData';
import { ResearchSummaryBox } from '../layout/ResearchSummaryBox';

/**
 * Section 1: Introduction
 * Problem statement box, clearly marked NHS figure placeholders, business case,
 * and why it matters for patients, clinicians, and the NHS.
 */
export function ProblemSection() {
  return (
    <section id="introduction" className="py-16 lg:py-20 bg-white border-b border-[#E2E8F0]">
      <div className="max-w-[1200px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.35 }}
          className="max-w-3xl mb-10"
        >
          <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#0F766E] mb-2">
            Section {PROBLEM_DATA.sectionNumber} <span aria-hidden="true">·</span> Business Problem
            &amp; NHS Context
          </p>
          <h2 className="text-3xl lg:text-4xl font-bold tracking-tight text-[#0B1F3A] [text-wrap:balance] mb-3">
            {PROBLEM_DATA.title}
          </h2>
          <p className="text-base text-[#475569] leading-relaxed">{PROBLEM_DATA.subtitle}</p>
        </motion.div>

        {/* Big Stat Callouts with Clearly Marked NHS Placeholders */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10 print-avoid-break">
          {PROBLEM_DATA.statPlaceholders.map((item) => (
            <div
              key={item.label}
              className="bg-[#F8FAFC] border border-[#CBD5E1] rounded-md p-5"
            >
              <p className="font-mono text-lg lg:text-xl font-bold text-[#B45309] tabular-nums">
                {item.figure}
              </p>
              <p className="text-sm font-bold text-[#0B1F3A] mt-1">{item.label}</p>
              <p className="text-xs text-[#64748B] mt-1">{item.sourceHint}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Main Narrative + Business Case */}
          <div className="lg:col-span-8 space-y-6">
            {/* Problem Statement Box */}
            <div className="bg-[#0B1F3A] text-white rounded-md p-6 print-avoid-break">
              <p className="text-[11px] font-mono uppercase tracking-widest text-[#5EEAD4] mb-2">
                Problem Statement
              </p>
              <p className="text-sm sm:text-base leading-relaxed text-slate-100">
                {PROBLEM_DATA.problemStatement}
              </p>
            </div>

            <div className="space-y-5 academic-prose max-w-prose">
              {PROBLEM_DATA.paragraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            {/* Business Case Block */}
            <div className="bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg p-6 lg:p-7 print-avoid-break">
              <h3 className="text-lg font-bold text-[#0B1F3A] mb-4 pb-2.5 border-b border-[#E2E8F0]">
                {PROBLEM_DATA.businessCase.heading}
              </h3>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-sm">
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#0F766E] mb-1">
                    Who the Solution Is For
                  </dt>
                  <dd className="leading-relaxed text-[#334155]">
                    {PROBLEM_DATA.businessCase.whoItIsFor}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#B45309] mb-1">
                    Cost of the Status Quo
                  </dt>
                  <dd className="leading-relaxed text-[#334155]">
                    {PROBLEM_DATA.businessCase.costOfProblem}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#0B1F3A] mb-1">
                    Staff Time &amp; Admission Benefits
                  </dt>
                  <dd className="leading-relaxed text-[#334155]">
                    {PROBLEM_DATA.businessCase.expectedBenefits}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#0F766E] mb-1">
                    Commercial Sustainability
                  </dt>
                  <dd className="leading-relaxed text-[#334155]">
                    {PROBLEM_DATA.businessCase.roiMechanism}
                  </dd>
                </div>
              </dl>
            </div>

            <ResearchSummaryBox evidence={PROBLEM_DATA.keyEvidence} />
          </div>

          {/* Right Sidebar: Why It Matters */}
          <aside className="lg:col-span-4 space-y-4">
            <div className="border border-[#CBD5E1] bg-[#F8FAFC] rounded-md p-6">
              <h3 className="text-base font-bold text-[#0B1F3A] mb-4 pb-2.5 border-b border-[#E2E8F0]">
                Why It Matters
              </h3>
              <div className="space-y-5">
                {PROBLEM_DATA.stakeholderImportance.map((item) => (
                  <div key={item.stakeholder}>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#0F766E] mb-1">
                      {item.stakeholder}
                    </p>
                    <p className="text-sm leading-relaxed text-[#334155]">{item.impact}</p>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
