import { useState } from 'react';
import { JOURNEY_DATA } from '../../data/journeyData';
import { ResearchSummaryBox } from '../layout/ResearchSummaryBox';
import { CareBridgeExplainerAnimation } from '../interactive/CareBridgeExplainerAnimation';

/**
 * Section 5: How It Works
 * Responsive 5-step clinical journey + interactive short explainer animation.
 */
export function JourneySection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const steps = JOURNEY_DATA.steps;
  const activeStep = steps[activeIndex];

  return (
    <section id="journey" className="py-16 lg:py-20 bg-[#F8FAFC] border-b border-[#E2E8F0]">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="max-w-3xl mb-10">
          <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#0F766E] mb-2">
            Section 05 <span aria-hidden="true">·</span> Clinical Workflow &amp; Explainer
          </p>
          <h2 className="text-3xl lg:text-4xl font-bold tracking-tight text-[#0B1F3A] [text-wrap:balance] mb-3">
            {JOURNEY_DATA.title}
          </h2>
          <p className="text-base text-[#475569] leading-relaxed">{JOURNEY_DATA.subtitle}</p>
        </div>

        <p className="academic-prose max-w-3xl mb-10">{JOURNEY_DATA.intro}</p>

        {/* Horizontal Timeline on Desktop (md+), Vertical Timeline on Mobile */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-6 left-8 right-8 h-[2px] bg-[#E2E8F0]"
          />

          <div
            role="tablist"
            aria-label="CareBridge 5-step clinical pathway"
            className="grid grid-cols-1 md:grid-cols-5 gap-4 relative"
          >
            {steps.map((step, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={step.stepNumber}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveIndex(idx)}
                  className={`relative text-left p-4 rounded-md border transition-colors duration-150 flex md:flex-col items-start gap-3.5 md:gap-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0F766E] ${
                    isSelected
                      ? 'bg-[#0B1F3A] text-white border-[#0B1F3A]'
                      : 'bg-white text-[#0B1F3A] border-[#E2E8F0] hover:bg-[#F1F5F9]'
                  }`}
                >
                  <span
                    className={`relative z-10 inline-flex items-center justify-center w-8 h-8 rounded-full font-mono text-xs font-semibold shrink-0 border ${
                      isSelected
                        ? 'bg-[#0D9488] text-white border-[#0D9488]'
                        : 'bg-[#F8FAFC] text-[#0B1F3A] border-[#CBD5E1]'
                    }`}
                  >
                    {step.stepNumber}
                  </span>

                  <div>
                    <p
                      className={`text-[11px] font-medium mb-0.5 ${
                        isSelected ? 'text-[#5EEAD4]' : 'text-[#0F766E]'
                      }`}
                    >
                      {step.actor}
                    </p>
                    <h3 className="text-sm font-bold leading-snug">{step.title}</h3>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Step Role Breakdown (Screen) */}
        <div
          role="tabpanel"
          className="no-print mt-6 bg-white border border-[#CBD5E1] rounded-lg p-6 lg:p-8 print-avoid-break"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 mb-5 border-b border-[#E2E8F0]">
            <div>
              <p className="text-xs font-mono text-[#0F766E]">
                Step {activeStep.stepNumber} of 05 · Lead Actor: {activeStep.actor}
              </p>
              <h4 className="text-xl font-bold text-[#0B1F3A] mt-0.5">{activeStep.title}</h4>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-md p-5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0F766E] mb-2">
                Patient Experience
              </p>
              <p className="text-sm leading-relaxed text-[#334155]">{activeStep.patientAction}</p>
            </div>

            <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-md p-5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0B1F3A] mb-2">
                CareBridge Automation &amp; AI
              </p>
              <p className="text-sm leading-relaxed text-[#334155]">{activeStep.systemAction}</p>
            </div>

            <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-md p-5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#B45309] mb-2">
                Clinician Workflow
              </p>
              <p className="text-sm leading-relaxed text-[#334155]">
                {activeStep.clinicianAction}
              </p>
            </div>
          </div>
        </div>

        {/* Full 5-Step Matrix for Print Export */}
        <div className="hidden print:block mt-6 border border-[#CBD5E1] rounded-md overflow-hidden">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-[#F1F5F9] border-b border-[#CBD5E1]">
                <th className="p-2.5 font-semibold">Step</th>
                <th className="p-2.5 font-semibold">Patient</th>
                <th className="p-2.5 font-semibold">System / AI</th>
                <th className="p-2.5 font-semibold">Clinician</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {steps.map((st) => (
                <tr key={st.stepNumber}>
                  <td className="p-2.5 font-semibold align-top">
                    {st.stepNumber}. {st.title}
                  </td>
                  <td className="p-2.5 align-top">{st.patientAction}</td>
                  <td className="p-2.5 align-top">{st.systemAction}</td>
                  <td className="p-2.5 align-top">{st.clinicianAction}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Short Explainer Animation */}
        <div className="mt-10">
          <CareBridgeExplainerAnimation />
        </div>

        <ResearchSummaryBox evidence={JOURNEY_DATA.keyEvidence} />
      </div>
    </section>
  );
}
