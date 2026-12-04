import { useState } from 'react';
import { MATURITY_DATA } from '../../data/maturityData';
import { ResearchSummaryBox } from '../layout/ResearchSummaryBox';

/**
 * Section 6: Customised Digital Maturity Model
 * Interactive range slider (1: Manual -> 5: Transformative) synced with stage cards.
 */
export function MaturitySection() {
  const [selectedStage, setSelectedStage] = useState<number>(4);

  const stages = MATURITY_DATA.stages;
  const activeStage = stages.find((s) => s.stage === selectedStage) ?? stages[3];

  return (
    <section id="maturity" className="py-16 lg:py-20 bg-[#F8FAFC] border-b border-[#E2E8F0]">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="max-w-3xl mb-10">
          <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#0F766E] mb-2">
            Section 06 <span aria-hidden="true">·</span> Strategic Transformation
          </p>
          <h2 className="text-3xl lg:text-4xl font-bold tracking-tight text-[#0B1F3A] [text-wrap:balance] mb-3">
            {MATURITY_DATA.title}
          </h2>
          <p className="text-base text-[#475569] leading-relaxed">{MATURITY_DATA.subtitle}</p>
        </div>

        <p className="academic-prose max-w-3xl mb-8">{MATURITY_DATA.intro}</p>

        {/* Interactive Maturity Ladder & Range Slider */}
        <div className="bg-white border border-[#CBD5E1] rounded-lg p-6 lg:p-8 print-avoid-break">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <div>
              <h3 className="text-lg font-bold text-[#0B1F3A]">
                Interactive Remote Patient Monitoring Maturity Slider
              </h3>
              <p className="text-xs text-[#475569] mt-0.5">
                Drag the slider or click any stage (1–5) from Manual to Transformative to inspect
                what changes at each level.
              </p>
            </div>
            <span className="text-xs font-mono text-[#0F766E] tabular-nums">
              Active Level: Stage {activeStage.stage} of 5 ({activeStage.name})
            </span>
          </div>

          {/* Interactive Range Slider */}
          <div className="no-print bg-[#F8FAFC] border border-[#E2E8F0] rounded-md p-4 mb-5">
            <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-[#475569] mb-2">
              <span>1. Manual</span>
              <span>2. Connected</span>
              <span>3. Integrated</span>
              <span className="text-[#0F766E]">4. Intelligent (CareBridge)</span>
              <span>5. Transformative</span>
            </div>
            <input
              type="range"
              min={1}
              max={5}
              step={1}
              value={selectedStage}
              aria-label="Digital maturity stage slider from 1 Manual to 5 Transformative"
              onChange={(e) => setSelectedStage(Number(e.target.value))}
              className="w-full h-2 accent-[#0F766E] cursor-pointer"
            />
          </div>

          {/* 5 Interactive Stage Cards */}
          <div
            role="tablist"
            aria-label="Digital maturity stages"
            className="no-print grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5 mb-6"
          >
            {stages.map((st) => {
              const isSelected = st.stage === activeStage.stage;
              const isCareBridgeTarget = st.stage === 4;

              return (
                <button
                  key={st.stage}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedStage(st.stage)}
                  className={`text-left p-4 rounded-md border transition-colors duration-150 flex flex-col justify-between min-h-[112px] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0F766E] ${
                    isSelected
                      ? 'bg-[#0B1F3A] text-white border-[#0B1F3A]'
                      : 'bg-[#F8FAFC] text-[#0B1F3A] border-[#E2E8F0] hover:bg-[#F1F5F9]'
                  }`}
                >
                  <div>
                    <p
                      className={`text-[11px] font-mono tabular-nums ${
                        isSelected ? 'text-[#5EEAD4]' : 'text-[#0F766E]'
                      }`}
                    >
                      Stage 0{st.stage}
                    </p>
                    <p className="text-sm font-bold mt-1">{st.name}</p>
                  </div>

                  {st.highlightTag && (
                    <p
                      className={`text-[10px] font-semibold uppercase tracking-wider mt-3 ${
                        isSelected
                          ? 'text-[#5EEAD4]'
                          : isCareBridgeTarget
                          ? 'text-[#0F766E]'
                          : 'text-[#475569]'
                      }`}
                    >
                      {st.highlightTag}
                    </p>
                  )}
                </button>
              );
            })}
          </div>

          {/* Active Stage Capability Breakdown */}
          <div
            role="tabpanel"
            className="no-print bg-[#F8FAFC] border border-[#E2E8F0] rounded-md p-6"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 mb-4 border-b border-[#E2E8F0]">
              <div>
                <p className="text-xs font-mono text-[#0F766E]">
                  Stage 0{activeStage.stage}
                  {activeStage.highlightTag ? ` · ${activeStage.highlightTag}` : ''}
                </p>
                <h4 className="text-xl font-bold text-[#0B1F3A] mt-0.5">{activeStage.name}</h4>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-[#0B1F3A] mb-5">
              {activeStage.shortDescription}
            </p>

            <dl className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white border border-[#E2E8F0] rounded-md p-4">
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#0F766E] mb-1.5">
                  Technology Capability
                </dt>
                <dd className="text-sm leading-relaxed text-[#334155]">
                  {activeStage.technologyCapability}
                </dd>
              </div>

              <div className="bg-white border border-[#E2E8F0] rounded-md p-4">
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#0B1F3A] mb-1.5">
                  People &amp; Process Capability
                </dt>
                <dd className="text-sm leading-relaxed text-[#334155]">
                  {activeStage.peopleProcessCapability}
                </dd>
              </div>

              <div className="bg-white border border-[#E2E8F0] rounded-md p-4">
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#B45309] mb-1.5">
                  Data &amp; Governance Capability
                </dt>
                <dd className="text-sm leading-relaxed text-[#334155]">
                  {activeStage.dataGovernanceCapability}
                </dd>
              </div>
            </dl>
          </div>

          {/* Complete 5-Stage Table for Print Export */}
          <div className="hidden print:block mt-4 border border-[#CBD5E1] rounded-md overflow-hidden">
            <table className="w-full text-left border-collapse text-[11px]">
              <thead>
                <tr className="bg-[#F1F5F9] border-b border-[#CBD5E1]">
                  <th className="p-2.5 font-semibold">Stage</th>
                  <th className="p-2.5 font-semibold">Technology</th>
                  <th className="p-2.5 font-semibold">People &amp; Process</th>
                  <th className="p-2.5 font-semibold">Data &amp; Governance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {stages.map((st) => (
                  <tr key={st.stage}>
                    <td className="p-2.5 font-semibold align-top">
                      {st.stage}. {st.name}
                    </td>
                    <td className="p-2.5 align-top">{st.technologyCapability}</td>
                    <td className="p-2.5 align-top">{st.peopleProcessCapability}</td>
                    <td className="p-2.5 align-top">{st.dataGovernanceCapability}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* How CareBridge Advances Maturity (Stage 2/3 -> Stage 4/5) */}
        <div className="mt-8 bg-white border border-[#CBD5E1] rounded-lg p-6 lg:p-8 print-avoid-break">
          <h3 className="text-lg font-bold text-[#0B1F3A] mb-3">
            Advancing NHS Trusts from Stage 2–3 to Stage 4 and Stage 5
          </h3>
          <p className="academic-prose max-w-prose">
            {MATURITY_DATA.careBridgeProgressionParagraph}
          </p>
        </div>

        <ResearchSummaryBox evidence={MATURITY_DATA.keyEvidence} />
      </div>
    </section>
  );
}
