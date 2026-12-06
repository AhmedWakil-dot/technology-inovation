import { motion } from 'motion/react';
import { CONCLUSION_DATA } from '../../data/conclusionData';
import { ResearchSummaryBox } from '../layout/ResearchSummaryBox';

/**
 * Section 6: Conclusion
 * Concise summary of problem, solution, technology, maturity, and impact,
 * plus brief future-development-only mention of 4 emerging technologies.
 */
export function ConclusionSection() {
  return (
    <section
      id="conclusion"
      className="py-16 lg:py-20 bg-white border-b border-[#E2E8F0] print-break-before"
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
            Section {CONCLUSION_DATA.sectionNumber} <span aria-hidden="true">·</span> Synthesis
          </p>
          <h2 className="text-3xl lg:text-4xl font-bold tracking-tight text-[#0B1F3A] [text-wrap:balance] mb-3">
            {CONCLUSION_DATA.title}
          </h2>
          <p className="text-base text-[#475569] leading-relaxed">{CONCLUSION_DATA.subtitle}</p>
        </motion.div>

        {/* 5-Pillar Concise Summary Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-10 print-avoid-break">
          {CONCLUSION_DATA.summaryPoints.map((pt, idx) => (
            <div key={pt.label} className="bg-[#F8FAFC] border border-[#CBD5E1] rounded-md p-4">
              <p className="text-[11px] font-mono text-[#0F766E] mb-1">0{idx + 1}</p>
              <h3 className="text-sm font-bold text-[#0B1F3A] mb-1.5">{pt.label}</h3>
              <p className="text-xs leading-relaxed text-[#334155]">{pt.text}</p>
            </div>
          ))}
        </div>

        <div className="max-w-3xl space-y-5 academic-prose mb-12">
          {CONCLUSION_DATA.paragraphs.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>

        {/* Future Development Only (4 Emerging Technologies) */}
        <div className="bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg p-6 lg:p-7 print-avoid-break">
          <div className="max-w-3xl mb-5">
            <h3 className="text-lg font-bold text-[#0B1F3A]">
              {CONCLUSION_DATA.futureDevelopmentHeading}
            </h3>
            <p className="text-xs sm:text-sm text-[#475569] mt-1 leading-relaxed">
              {CONCLUSION_DATA.futureDevelopmentNote}
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CONCLUSION_DATA.futureFeatures.map((feature, idx) => (
              <div
                key={feature.title}
                className="bg-white border border-[#E2E8F0] rounded-md p-4"
              >
                <p className="text-[11px] font-mono text-[#B45309] mb-1">
                  0{idx + 1} · {feature.tag}
                </p>
                <h4 className="text-sm font-bold text-[#0B1F3A] mb-1.5">{feature.title}</h4>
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
