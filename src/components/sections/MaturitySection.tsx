import { useState } from 'react';
import { motion } from 'motion/react';
import { MATURITY_DATA } from '../../data/maturityData';
import { ResearchSummaryBox } from '../layout/ResearchSummaryBox';

/**
 * Section 4: Digital Maturity Model
 * Customised healthcare version of the 5-level Digital Business Maturity Model
 * (Level 0 Non-digital -> Level 4 The Future) built as an interactive ladder with progress indicator.
 */
export function MaturitySection() {
  const [selectedStage, setSelectedStage] = useState<number>(3);

  const stages = MATURITY_DATA.stages;
  const activeStage = stages.find((s) => s.stage === selectedStage) ?? stages[3];
  const progressPercent = (activeStage.stage / 4) * 100;

  return (
    <section
      id="digital-maturity-model"
      className="py-16 lg:py-20 bg-white border-b border-[#E2E8F0]"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.35 }}
          className="max-w-3xl mb-10"
        >
          <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#0F766E] mb-2">
            Section {MATURITY_DATA.sectionNumber} <span aria-hidden="true">·</span> Digital
            Maturity Theme
          </p>
          <h2 className="text-3xl lg:text-4xl font-bold tracking-tight text-[#0B1F3A] [text-wrap:balance] mb-3">
            {MATURITY_DATA.title}
          </h2>
          <p className="text-base text-[#475569] leading-relaxed">{MATURITY_DATA.subtitle}</p>
        </motion.div>

        <p className="academic-prose max-w-3xl mb-8">{MATURITY_DATA.intro}</p>

        {/* Interactive 5-Level Maturity Ladder with Progress Indicator */}
        <div className="bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg p-6 lg:p-8 print-avoid-break">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <div>
              <h3 className="text-lg font-bold text-[#0B1F3A]">
                Interactive Remote Patient Monitoring Maturity Ladder (Levels 0–4)
              </h3>
              <p className="text-xs text-[#475569] mt-0.5">
                Click any rung or move the slider to inspect the Technical Marker, Strategic Focus,
                and Healthcare Example.
              </p>
            </div>
            <span className="text-xs font-mono font-semibold text-[#0F766E] tabular-nums">
              Level {activeStage.stage} of 4 · {activeStage.name} ({progressPercent}%)
            </span>
          </div>

          {/* Progress Indicator Bar + Range Slider */}
          <div className="no-print bg-white border border-[#E2E8F0] rounded-md p-4 mb-6">
            <div className="flex items-center justify-between text-[11px] font-semibold text-[#475569] mb-2">
              <span>Maturity Progression</span>
              <span className="font-mono text-[#0F766E] tabular-nums">
                {activeStage.stage === 2
                  ? 'Typical NHS Virtual Ward Baseline'
                  : activeStage.stage === 3
                  ? 'CareBridge Core Integration'
                  : activeStage.stage === 4
                  ? 'CareBridge Target AI Horizon'
                  : `Level ${activeStage.stage}: ${activeStage.name}`}
              </span>
            </div>
            <div
              aria-hidden="true"
              className="w-full h-2.5 bg-[#E2E8F0] rounded-sm overflow-hidden mb-3"
            >
              <div
                className="h-full bg-gradient-to-r from-[#0B1F3A] via-[#0F766E] to-[#B45309] transition-[width] duration-300 ease-out"
                style={{ width: `${Math.max(8, progressPercent)}%` }}
              />
            </div>
            <input
              type="range"
              min={0}
              max={4}
              step={1}
              value={selectedStage}
              aria-label="Digital maturity level slider from Level 0 Non-digital to Level 4 The Future"
              onChange={(e) => setSelectedStage(Number(e.target.value))}
              className="w-full h-2 accent-[#0F766E] cursor-pointer"
            />
            <div className="flex items-center justify-between text-[10px] sm:text-[11px] font-mono text-[#475569] mt-1.5">
              <span>L0 Non-digital</span>
              <span>L1 Presence</span>
              <span>L2 &ldquo;E&rdquo;-Engagement</span>
              <span className="text-[#0F766E] font-semibold">L3 Integral</span>
              <span className="text-[#B45309] font-semibold">L4 The Future</span>
            </div>
          </div>

          {/* Visual Ascending Ladder Rungs */}
          <div
            role="tablist"
            aria-label="Digital Business Maturity Model levels 0 to 4"
            className="no-print grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-end mb-6"
          >
            {stages.map((st) => {
              const isSelected = st.stage === activeStage.stage;
              const isReached = st.stage <= activeStage.stage;
              const isCareBridgeZone = st.stage >= 3;
              // Ascending visual height on desktop to convey a true maturity ladder
              const rungHeightClass = [
                'lg:min-h-[112px]',
                'lg:min-h-[128px]',
                'lg:min-h-[144px]',
                'lg:min-h-[160px]',
                'lg:min-h-[176px]',
              ][st.stage];

              return (
                <button
                  key={st.stage}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedStage(st.stage)}
                  className={`text-left p-4 rounded-md border transition-colors duration-150 flex flex-col justify-between cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0F766E] ${rungHeightClass} ${
                    isSelected
                      ? 'bg-[#0B1F3A] text-white border-[#0B1F3A]'
                      : isReached
                      ? 'bg-[#F0FDFA] text-[#0B1F3A] border-[#0D9488]/50 hover:bg-[#CCFBF1]/60'
                      : 'bg-white text-[#0B1F3A] border-[#E2E8F0] hover:bg-[#F1F5F9]'
                  }`}
                >
                  <div>
                    <p
                      className={`text-[11px] font-mono tabular-nums ${
                        isSelected
                          ? 'text-[#5EEAD4]'
                          : isCareBridgeZone
                          ? 'text-[#0F766E]'
                          : 'text-[#475569]'
                      }`}
                    >
                      Level {st.stage}
                    </p>
                    <p className="text-sm font-bold mt-1 leading-snug">{st.name}</p>
                    <p
                      className={`text-[11px] mt-1.5 leading-snug ${
                        isSelected ? 'text-slate-300' : 'text-[#64748B]'
                      }`}
                    >
                      {st.genericBaseline}
                    </p>
                  </div>

                  {st.highlightTag && (
                    <p
                      className={`text-[10px] font-semibold uppercase tracking-wider mt-3 pt-2 border-t ${
                        isSelected
                          ? 'text-[#5EEAD4] border-slate-700'
                          : st.stage === 4
                          ? 'text-[#B45309] border-[#E2E8F0]'
                          : 'text-[#0F766E] border-[#E2E8F0]'
                      }`}
                    >
                      {st.highlightTag}
                    </p>
                  )}
                </button>
              );
            })}
          </div>

          {/* Active Level Detail Panel: Technical Marker | Strategic Focus | Healthcare Example */}
          <div
            role="tabpanel"
            aria-live="polite"
            className="no-print bg-white border border-[#CBD5E1] rounded-md p-6"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 mb-4 border-b border-[#E2E8F0]">
              <div>
                <p className="text-xs font-mono text-[#0F766E]">
                  Level {activeStage.stage}
                  {activeStage.highlightTag ? ` · ${activeStage.highlightTag}` : ''}
                </p>
                <h4 className="text-xl font-bold text-[#0B1F3A] mt-0.5">{activeStage.name}</h4>
              </div>
              <span className="text-xs text-[#475569]">
                Model baseline: <strong className="text-[#0B1F3A]">{activeStage.genericBaseline}</strong>
              </span>
            </div>

            <p className="text-sm leading-relaxed text-[#0B1F3A] mb-5">
              {activeStage.shortDescription}
            </p>

            <dl className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-md p-4">
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#0F766E] mb-1.5">
                  Technical Marker
                </dt>
                <dd className="text-sm leading-relaxed text-[#334155]">
                  {activeStage.technicalMarker}
                </dd>
              </div>

              <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-md p-4">
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#0B1F3A] mb-1.5">
                  Strategic Focus
                </dt>
                <dd className="text-sm leading-relaxed text-[#334155]">
                  {activeStage.strategicFocus}
                </dd>
              </div>

              <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-md p-4">
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#B45309] mb-1.5">
                  Healthcare Example
                </dt>
                <dd className="text-sm leading-relaxed text-[#334155]">
                  {activeStage.healthcareExample}
                </dd>
              </div>
            </dl>
          </div>

          {/* Complete 5-Level Summary Table (always visible in print; also compact reference on desktop via toggle? Better: always render cleanly below for print) */}
          <div className="hidden print:block mt-4 border border-[#CBD5E1] rounded-md overflow-hidden">
            <table className="w-full text-left border-collapse text-[11px]">
              <thead>
                <tr className="bg-[#F1F5F9] border-b border-[#CBD5E1]">
                  <th className="p-2.5 font-semibold">Level</th>
                  <th className="p-2.5 font-semibold">Technical Marker</th>
                  <th className="p-2.5 font-semibold">Strategic Focus</th>
                  <th className="p-2.5 font-semibold">Healthcare Example</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {stages.map((st) => (
                  <tr key={st.stage}>
                    <td className="p-2.5 font-semibold align-top">
                      Level {st.stage}: {st.name}
                    </td>
                    <td className="p-2.5 align-top">{st.technicalMarker}</td>
                    <td className="p-2.5 align-top">{st.strategicFocus}</td>
                    <td className="p-2.5 align-top">{st.healthcareExample}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Analytical Narrative: Where NHS Virtual Wards Sit Today & Why Level 3–4 Is Transformation */}
        <div className="mt-8 bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg p-6 lg:p-8 print-avoid-break">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-4">
              <h3 className="text-xl font-bold text-[#0B1F3A]">
                {MATURITY_DATA.whereNhsSitsHeading}
              </h3>
              {MATURITY_DATA.whereNhsSitsParagraphs.map((para, idx) => (
                <p key={idx} className="academic-prose">
                  {para}
                </p>
              ))}
            </div>

            <div className="lg:col-span-4 space-y-3 bg-white border border-[#E2E8F0] rounded-md p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#0B1F3A] pb-2 border-b border-[#E2E8F0]">
                Transformation Shift
              </p>
              <div>
                <p className="text-[11px] font-mono text-[#475569]">Typical Today</p>
                <p className="text-sm font-bold text-[#0B1F3A]">
                  Level 2 &ldquo;E&rdquo;-Engagement
                </p>
                <p className="text-xs text-[#475569] mt-0.5">
                  Standalone devices, digital forms, manual portal switching.
                </p>
              </div>
              <div className="pt-2 border-t border-[#E2E8F0]">
                <p className="text-[11px] font-mono text-[#0F766E]">With CareBridge</p>
                <p className="text-sm font-bold text-[#0F766E]">
                  Level 3 Integral → Level 4 The Future
                </p>
                <p className="text-xs text-[#475569] mt-0.5">
                  API-linked EPR records + explainable predictive AI triage with clinician
                  oversight.
                </p>
              </div>
            </div>
          </div>
        </div>

        <ResearchSummaryBox evidence={MATURITY_DATA.keyEvidence} />
      </div>
    </section>
  );
}
