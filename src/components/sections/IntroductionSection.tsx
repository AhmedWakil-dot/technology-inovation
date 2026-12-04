import { useState } from 'react';
import { INTRODUCTION_DATA } from '../../data/introductionData';
import { SectionFrame } from '../layout/SectionFrame';

interface IntroductionSectionProps {
  showDraftMarkers: boolean;
}

export function IntroductionSection({ showDraftMarkers }: IntroductionSectionProps) {
  const [selectedStakeholderId, setSelectedStakeholderId] = useState(
    INTRODUCTION_DATA.stakeholders[0].id
  );

  const activeStakeholder =
    INTRODUCTION_DATA.stakeholders.find((s) => s.id === selectedStakeholderId) ??
    INTRODUCTION_DATA.stakeholders[0];

  return (
    <SectionFrame
      id="introduction"
      sectionNumber={INTRODUCTION_DATA.sectionNumber}
      title={INTRODUCTION_DATA.title}
      kicker={INTRODUCTION_DATA.kicker}
      marginNotes={INTRODUCTION_DATA.marginNotes}
      showDraftMarkers={showDraftMarkers}
    >
      {/* Editorial Narrative */}
      <div className="space-y-5 max-w-prose">
        {INTRODUCTION_DATA.paragraphs.map((para, index) => (
          <p
            key={index}
            className={`text-[15.5px] leading-[1.75] text-[#141413] ${
              index === 0 ? 'editorial-dropcap' : ''
            }`}
          >
            {para}
          </p>
        ))}
      </div>

      {/* Interactive Stakeholder Impact Matrix */}
      <div className="pt-4 print-avoid-break">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
          <h3 className="font-serif text-xl font-semibold text-[#141413]">
            Stakeholder Failure Mode Analysis
          </h3>
          {showDraftMarkers && (
            <span className="text-xs text-[#57534E] italic">
              Draft Illustrative Matrix — Verify Stakeholder Metrics
            </span>
          )}
        </div>

        {/* Interactive Stakeholder Selector Tabs (Hidden in Print, Full Table Printed Below) */}
        <div
          role="tablist"
          aria-label="Select supply chain stakeholder"
          className="no-print flex flex-wrap gap-1.5 p-1 bg-[#F2F0EA] border border-[#E4E1D8] rounded-md mb-4"
        >
          {INTRODUCTION_DATA.stakeholders.map((stakeholder) => {
            const isActive = stakeholder.id === activeStakeholder.id;
            return (
              <button
                key={stakeholder.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedStakeholderId(stakeholder.id)}
                className={`px-3.5 py-2 text-xs font-medium rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1E3A8A] ${
                  isActive
                    ? 'bg-white text-[#141413] border border-[#E4E1D8]'
                    : 'text-[#57534E] hover:text-[#141413]'
                }`}
              >
                {stakeholder.role}
              </button>
            );
          })}
        </div>

        {/* Interactive Screen Detail Card */}
        <div
          role="tabpanel"
          className="no-print bg-white border border-[#E4E1D8] rounded-md p-6 space-y-5"
        >
          <div className="border-b border-[#E4E1D8] pb-3 flex flex-wrap items-baseline justify-between gap-2">
            <h4 className="font-serif text-lg font-semibold text-[#141413]">
              {activeStakeholder.role}
            </h4>
            <span className="text-xs font-medium text-[#1E3A8A]">
              Selected Stakeholder Profile
            </span>
          </div>

          <dl className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <dt className="text-[11px] font-semibold tracking-wider uppercase text-[#57534E] mb-1">
                Core Pain Point
              </dt>
              <dd className="text-sm leading-relaxed text-[#141413]">
                {activeStakeholder.currentPainPoint}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold tracking-wider uppercase text-[#57534E] mb-1">
                Why Legacy Systems Fail
              </dt>
              <dd className="text-sm leading-relaxed text-[#141413]">
                {activeStakeholder.legacyFailureMode}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold tracking-wider uppercase text-[#57534E] mb-1">
                Operational Consequence
              </dt>
              <dd className="text-sm leading-relaxed text-[#57534E]">
                {activeStakeholder.operationalImpact}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold tracking-wider uppercase text-[#1E3A8A] mb-1">
                TraceLedger Transformation
              </dt>
              <dd className="text-sm leading-relaxed text-[#141413] font-medium">
                {activeStakeholder.proposedShift}
              </dd>
            </div>
          </dl>
        </div>

        {/* Complete Stakeholder Matrix for Print / Blackboard PDF Export */}
        <div className="hidden print:block border border-[#E4E1D8] rounded-md overflow-hidden">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-[#F2F0EA] border-b border-[#E4E1D8]">
                <th className="p-3 font-semibold text-[#141413]">Stakeholder</th>
                <th className="p-3 font-semibold text-[#141413]">Legacy Failure Mode</th>
                <th className="p-3 font-semibold text-[#141413]">TraceLedger Shift</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E4E1D8]">
              {INTRODUCTION_DATA.stakeholders.map((st) => (
                <tr key={st.id}>
                  <td className="p-3 font-medium text-[#141413] align-top">{st.role}</td>
                  <td className="p-3 text-[#57534E] align-top">{st.legacyFailureMode}</td>
                  <td className="p-3 text-[#141413] align-top">{st.proposedShift}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </SectionFrame>
  );
}
