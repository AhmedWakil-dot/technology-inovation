import { useState } from 'react';
import { TECHNOLOGY_DATA } from '../../data/technologyData';
import { SectionFrame } from '../layout/SectionFrame';

interface TechnologySectionProps {
  showDraftMarkers: boolean;
}

export function TechnologySection({ showDraftMarkers }: TechnologySectionProps) {
  const [selectedLayerId, setSelectedLayerId] = useState(TECHNOLOGY_DATA.layers[0].id);

  const activeLayer =
    TECHNOLOGY_DATA.layers.find((l) => l.id === selectedLayerId) ?? TECHNOLOGY_DATA.layers[0];

  return (
    <SectionFrame
      id="technology"
      sectionNumber={TECHNOLOGY_DATA.sectionNumber}
      title={TECHNOLOGY_DATA.title}
      kicker={TECHNOLOGY_DATA.kicker}
      marginNotes={TECHNOLOGY_DATA.marginNotes}
      showDraftMarkers={showDraftMarkers}
      printBreakBefore
    >
      {/* Editorial Prose */}
      <div className="space-y-5 max-w-prose">
        {TECHNOLOGY_DATA.introParagraphs.map((para, index) => (
          <p key={index} className="text-[15.5px] leading-[1.75] text-[#141413]">
            {para}
          </p>
        ))}
      </div>

      {/* Interactive Three-Pillar Architecture Explorer */}
      <div className="pt-2 print-avoid-break">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
          <h3 className="font-serif text-xl font-semibold text-[#141413]">
            Integrated Technical Architecture
          </h3>
          <span className="text-xs text-[#57534E]">
            Inspect each architectural layer
          </span>
        </div>

        <div
          role="tablist"
          aria-label="TraceLedger technical pillars"
          className="no-print grid grid-cols-1 sm:grid-cols-3 gap-2 mb-4"
        >
          {TECHNOLOGY_DATA.layers.map((layer) => {
            const isActive = layer.id === activeLayer.id;
            return (
              <button
                key={layer.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedLayerId(layer.id)}
                className={`text-left p-4 rounded-md border transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1E3A8A] ${
                  isActive
                    ? 'bg-white border-[#1E3A8A]'
                    : 'bg-[#F2F0EA]/70 border-[#E4E1D8] hover:bg-white'
                }`}
              >
                <p className="text-[11px] font-mono font-medium text-[#1E3A8A] mb-1">
                  {layer.index}
                </p>
                <p className="text-sm font-semibold text-[#141413] leading-snug">
                  {layer.name}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active Pillar Specification (Screen) */}
        <div
          role="tabpanel"
          className="no-print bg-white border border-[#E4E1D8] rounded-md p-6 space-y-4"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E4E1D8] pb-3">
            <div>
              <p className="text-xs font-mono text-[#1E3A8A]">{activeLayer.index}</p>
              <h4 className="font-serif text-lg font-semibold text-[#141413]">
                {activeLayer.name}
              </h4>
            </div>
            <p className="text-xs font-mono text-[#57534E]">{activeLayer.keySpecification}</p>
          </div>

          <p className="text-xs font-medium text-[#57534E]">
            Core Components: <span className="text-[#141413]">{activeLayer.componentSummary}</span>
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-1">
            <div>
              <h5 className="text-[11px] font-semibold tracking-wider uppercase text-[#57534E] mb-1.5">
                How It Operates
              </h5>
              <p className="text-sm leading-relaxed text-[#141413]">{activeLayer.mechanism}</p>
            </div>
            <div>
              <h5 className="text-[11px] font-semibold tracking-wider uppercase text-[#1E3A8A] mb-1.5">
                Why It Fits This Problem
              </h5>
              <p className="text-sm leading-relaxed text-[#141413]">{activeLayer.rationale}</p>
            </div>
          </div>
        </div>

        {/* Print View: All 3 Technical Pillars */}
        <div className="hidden print:block space-y-3">
          {TECHNOLOGY_DATA.layers.map((layer) => (
            <div key={layer.id} className="border border-[#E4E1D8] rounded-md p-4 bg-white">
              <p className="text-xs font-semibold text-[#1E3A8A]">
                {layer.index} · {layer.name}
              </p>
              <p className="text-xs text-[#57534E] mt-1">{layer.mechanism}</p>
              <p className="text-xs text-[#141413] mt-1">
                <strong>Fit:</strong> {layer.rationale}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Key Technical Trade-Offs Table */}
      <div className="pt-4 print-avoid-break">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
          <h3 className="font-serif text-xl font-semibold text-[#141413]">
            Key Technical Trade-Offs
          </h3>
          {showDraftMarkers && (
            <span className="text-xs text-[#57534E] italic">
              Draft Engineering Evaluation
            </span>
          )}
        </div>

        <div className="overflow-x-auto bg-white border border-[#E4E1D8] rounded-md">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F2F0EA] border-b border-[#E4E1D8] text-xs uppercase tracking-wider text-[#57534E]">
                <th className="py-3 px-4 font-semibold">Constraint</th>
                <th className="py-3 px-4 font-semibold">Rejected Alternative</th>
                <th className="py-3 px-4 font-semibold">Selected Architecture</th>
                <th className="py-3 px-4 font-semibold">Justification</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E4E1D8]">
              {TECHNOLOGY_DATA.tradeOffs.map((item) => (
                <tr key={item.dimension} className="align-top">
                  <td className="py-3.5 px-4 font-semibold text-[#141413] whitespace-nowrap">
                    {item.dimension}
                  </td>
                  <td className="py-3.5 px-4 text-[#57534E]">{item.optionA}</td>
                  <td className="py-3.5 px-4 font-medium text-[#1E3A8A]">
                    {item.selectedApproach}
                  </td>
                  <td className="py-3.5 px-4 text-[#141413] leading-relaxed">
                    {item.justification}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Security/Privacy & Ethics/Sustainability Split */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 print-avoid-break">
        <div className="bg-white border border-[#E4E1D8] rounded-md p-6">
          <h3 className="font-serif text-lg font-semibold text-[#141413] mb-3 pb-2 border-b border-[#E4E1D8]">
            Security &amp; Data Privacy
          </h3>
          <ul className="space-y-3">
            {TECHNOLOGY_DATA.securityAndPrivacy.map((point, idx) => (
              <li key={idx} className="text-sm leading-relaxed text-[#141413]">
                {point}
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white border border-[#E4E1D8] rounded-md p-6">
          <h3 className="font-serif text-lg font-semibold text-[#141413] mb-3 pb-2 border-b border-[#E4E1D8]">
            Ethical &amp; Sustainability Impacts
          </h3>
          <ul className="space-y-3">
            {TECHNOLOGY_DATA.ethicsAndSustainability.map((point, idx) => (
              <li key={idx} className="text-sm leading-relaxed text-[#141413]">
                {point}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </SectionFrame>
  );
}
