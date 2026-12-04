import { useState } from 'react';
import {
  User,
  Watch,
  Cloud,
  BrainCircuit,
  Monitor,
  Smartphone,
  ArrowRight,
} from 'lucide-react';
import { TECHNOLOGY_DATA } from '../../data/technologyData';
import { ResearchSummaryBox } from '../layout/ResearchSummaryBox';

const ICON_MAP: Record<string, typeof User> = {
  patient: User,
  wearable: Watch,
  cloud: Cloud,
  'ai-triage': BrainCircuit,
  dashboard: Monitor,
  'patient-app': Smartphone,
};

/**
 * Section 4: The Technology, How CareBridge Differs, and Competitor Comparison
 */
export function TechnologySection() {
  const [selectedId, setSelectedId] = useState(TECHNOLOGY_DATA.architectureComponents[0].id);

  const components = TECHNOLOGY_DATA.architectureComponents;
  const activeComponent = components.find((c) => c.id === selectedId) ?? components[0];

  return (
    <section id="technology" className="py-16 lg:py-20 bg-white border-b border-[#E2E8F0]">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="max-w-3xl mb-10">
          <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#0F766E] mb-2">
            Section {TECHNOLOGY_DATA.sectionNumber} <span aria-hidden="true">·</span> System
            Architecture &amp; Differentiation
          </p>
          <h2 className="text-3xl lg:text-4xl font-bold tracking-tight text-[#0B1F3A] [text-wrap:balance] mb-3">
            {TECHNOLOGY_DATA.title}
          </h2>
          <p className="text-base text-[#475569] leading-relaxed">{TECHNOLOGY_DATA.subtitle}</p>
        </div>

        {/* Plain-Language Overview */}
        <div className="space-y-4 academic-prose max-w-3xl mb-10">
          {TECHNOLOGY_DATA.introParagraphs.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>

        {/* Interactive 6-Node Architecture Diagram */}
        <div className="bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg p-6 lg:p-8 mb-12 print-avoid-break">
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-6">
            <div>
              <h3 className="text-lg font-bold text-[#0B1F3A]">
                CareBridge End-to-End Architecture Flow
              </h3>
              <p className="text-xs text-[#475569] mt-0.5">
                Select any component node below to inspect its plain-language role and clinical
                rationale.
              </p>
            </div>
            <span className="text-xs font-mono text-[#0F766E]">
              Closed-Loop Monitoring Pipeline
            </span>
          </div>

          <div
            role="tablist"
            aria-label="CareBridge architecture components"
            className="no-print grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 mb-6"
          >
            {components.map((comp, index) => {
              const Icon = ICON_MAP[comp.id] ?? User;
              const isSelected = comp.id === activeComponent.id;

              return (
                <div key={comp.id} className="relative flex items-stretch">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedId(comp.id)}
                    className={`w-full text-left p-3.5 rounded-md border transition-colors duration-150 flex flex-col justify-between cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0F766E] ${
                      isSelected
                        ? 'bg-[#0B1F3A] text-white border-[#0B1F3A]'
                        : 'bg-white text-[#0B1F3A] border-[#E2E8F0] hover:bg-[#F1F5F9]'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span
                        className={`text-[11px] font-mono ${
                          isSelected ? 'text-[#5EEAD4]' : 'text-[#0F766E]'
                        }`}
                      >
                        {comp.stepNumber}
                      </span>
                      <Icon
                        className={`w-4 h-4 ${isSelected ? 'text-[#5EEAD4]' : 'text-[#0F766E]'}`}
                        aria-hidden="true"
                      />
                    </div>
                    <p className="text-xs font-bold leading-snug">{comp.shortLabel}</p>
                  </button>

                  {index < components.length - 1 && (
                    <ArrowRight
                      className="hidden lg:block w-3.5 h-3.5 text-[#94A3B8] shrink-0 self-center -mr-2 ml-0.5 z-10"
                      aria-hidden="true"
                    />
                  )}
                </div>
              );
            })}
          </div>

          {/* Selected Component Explanation Panel */}
          <div role="tabpanel" className="no-print bg-white border border-[#E2E8F0] rounded-md p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 mb-4 border-b border-[#E2E8F0]">
              <h4 className="text-lg font-bold text-[#0B1F3A]">
                {activeComponent.stepNumber}. {activeComponent.title}
              </h4>
              <span className="text-xs font-mono text-[#0F766E]">
                Reference: {activeComponent.citation}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#475569] mb-1.5">
                  Plain-Language Function
                </p>
                <p className="text-sm leading-relaxed text-[#0B1F3A]">
                  {activeComponent.plainLanguageExplanation}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0F766E] mb-1.5">
                  Technical &amp; Clinical Implementation
                </p>
                <p className="text-sm leading-relaxed text-[#334155]">
                  {activeComponent.technicalDetail}
                </p>
              </div>
            </div>
          </div>

          <div className="hidden print:grid grid-cols-2 gap-3 mt-4">
            {components.map((comp) => (
              <div key={comp.id} className="p-3 border border-[#E2E8F0] rounded-md bg-white">
                <p className="text-xs font-bold text-[#0B1F3A]">
                  {comp.stepNumber}. {comp.title} ({comp.citation})
                </p>
                <p className="text-xs text-[#334155] mt-1">{comp.plainLanguageExplanation}</p>
              </div>
            ))}
          </div>
        </div>

        {/* How CareBridge Differs (4-in-1 Innovation) */}
        <div className="mb-12 print-avoid-break">
          <div className="max-w-3xl mb-5">
            <h3 className="text-2xl font-bold text-[#0B1F3A] mb-2">
              {TECHNOLOGY_DATA.howCareBridgeDiffers.heading}
            </h3>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              {TECHNOLOGY_DATA.howCareBridgeDiffers.intro}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {TECHNOLOGY_DATA.howCareBridgeDiffers.pillars.map((pillar) => (
              <div
                key={pillar.title}
                className="bg-[#F8FAFC] border border-[#CBD5E1] rounded-md p-5"
              >
                <h4 className="text-sm font-bold text-[#0B1F3A] mb-2">{pillar.title}</h4>
                <p className="text-xs leading-relaxed text-[#334155]">{pillar.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Competitor & Existing Solutions Comparison Table */}
        <div className="print-avoid-break">
          <h3 className="text-xl font-bold text-[#0B1F3A] mb-4">
            {TECHNOLOGY_DATA.competitorComparison.heading}
          </h3>
          <div className="overflow-x-auto bg-white border border-[#CBD5E1] rounded-lg">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#0B1F3A] text-white text-xs uppercase tracking-wider">
                  <th className="py-3.5 px-4 font-semibold">Capability</th>
                  <th className="py-3.5 px-4 font-semibold text-[#5EEAD4]">
                    CareBridge (Proposed)
                  </th>
                  <th className="py-3.5 px-4 font-semibold">Standard NHS Virtual Ward</th>
                  <th className="py-3.5 px-4 font-semibold">Standalone RPM Tools</th>
                  <th className="py-3.5 px-4 font-semibold">Simple Telehealth Apps</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {TECHNOLOGY_DATA.competitorComparison.rows.map((row) => (
                  <tr key={row.capability} className="align-top hover:bg-[#F8FAFC] transition-colors">
                    <td className="py-3.5 px-4 font-semibold text-[#0B1F3A]">{row.capability}</td>
                    <td className="py-3.5 px-4 font-medium text-[#0F766E] bg-[#F0FDFA]/50">
                      {row.careBridge}
                    </td>
                    <td className="py-3.5 px-4 text-[#334155]">{row.standardVirtualWard}</td>
                    <td className="py-3.5 px-4 text-[#334155]">{row.standaloneRpmTools}</td>
                    <td className="py-3.5 px-4 text-[#334155]">{row.simpleTelehealthApps}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <ResearchSummaryBox evidence={TECHNOLOGY_DATA.keyEvidence} />
      </div>
    </section>
  );
}
