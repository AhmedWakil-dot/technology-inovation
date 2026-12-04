import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { MATURITY_DATA } from '../../data/maturityData';
import { SectionFrame } from '../layout/SectionFrame';

interface MaturityModelSectionProps {
  showDraftMarkers: boolean;
}

export function MaturityModelSection({ showDraftMarkers }: MaturityModelSectionProps) {
  // Default focus on Stage 4 (Predictive & Verifiable — Proposed Solution Target)
  const [selectedStageNum, setSelectedStageNum] = useState<number>(4);

  const activeStage =
    MATURITY_DATA.stages.find((s) => s.stage === selectedStageNum) ?? MATURITY_DATA.stages[3];

  const baselineStage = MATURITY_DATA.stages.find((s) => s.stage === 2)!;
  const targetStage = MATURITY_DATA.stages.find((s) => s.stage === 4)!;

  return (
    <SectionFrame
      id="maturity"
      sectionNumber={MATURITY_DATA.sectionNumber}
      title={MATURITY_DATA.title}
      kicker={MATURITY_DATA.kicker}
      marginNotes={MATURITY_DATA.marginNotes}
      showDraftMarkers={showDraftMarkers}
      printBreakBefore
    >
      {/* Narrative Analysis */}
      <div className="space-y-5 max-w-prose">
        {MATURITY_DATA.narrative.map((para, idx) => (
          <p key={idx} className="text-[15.5px] leading-[1.75] text-[#141413]">
            {para}
          </p>
        ))}
      </div>

      {/* Interactive 5-Stage Progression Ladder */}
      <div className="pt-2 print-avoid-break">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
          <h3 className="font-serif text-xl font-semibold text-[#141413]">
            Supply Chain Digital Maturity Spectrum
          </h3>
          <span className="text-xs text-[#57534E]">
            Click any stage (1–5) to inspect capabilities
          </span>
        </div>

        {/* 5-Stage Selector Grid */}
        <div
          role="tablist"
          aria-label="Supply Chain Digital Maturity Stages"
          className="no-print grid grid-cols-1 sm:grid-cols-5 gap-2 mb-4"
        >
          {MATURITY_DATA.stages.map((st) => {
            const isSelected = st.stage === activeStage.stage;
            const isBaseline = st.statusTag === 'Current Baseline';
            const isTarget = st.statusTag === 'Proposed Solution Target';

            return (
              <button
                key={st.stage}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedStageNum(st.stage)}
                className={`text-left p-3.5 rounded-md border transition-colors duration-150 flex flex-col justify-between min-h-[104px] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1E3A8A] ${
                  isSelected
                    ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                    : 'bg-white text-[#141413] border-[#E4E1D8] hover:bg-[#F2F0EA]'
                }`}
              >
                <div>
                  <p
                    className={`text-[11px] font-mono tabular-nums ${
                      isSelected ? 'text-white/80' : 'text-[#57534E]'
                    }`}
                  >
                    Stage 0{st.stage}
                  </p>
                  <p className="text-sm font-semibold leading-snug mt-1">{st.shortLabel}</p>
                </div>

                {st.statusTag && (
                  <p
                    className={`text-[10px] font-semibold uppercase tracking-wider mt-3 ${
                      isSelected
                        ? 'text-white'
                        : isTarget
                        ? 'text-[#1E3A8A]'
                        : isBaseline
                        ? 'text-[#57534E]'
                        : ''
                    }`}
                  >
                    {isTarget ? 'TraceLedger Target' : 'Industry Baseline'}
                  </p>
                )}
              </button>
            );
          })}
        </div>

        {/* Selected Stage Detail Panel (Screen) */}
        <div
          role="tabpanel"
          className="no-print bg-white border border-[#E4E1D8] rounded-md p-6 space-y-5"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E4E1D8] pb-3">
            <div>
              <p className="text-xs font-mono text-[#1E3A8A] tabular-nums">
                Stage 0{activeStage.stage} of 05
                {activeStage.statusTag ? ` · ${activeStage.statusTag}` : ''}
              </p>
              <h4 className="font-serif text-xl font-semibold text-[#141413] mt-0.5">
                {activeStage.name}
              </h4>
            </div>
          </div>

          <p className="text-sm leading-relaxed text-[#141413]">{activeStage.summary}</p>

          <dl className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
            {activeStage.characteristics.map((char) => (
              <div
                key={char.dimension}
                className="p-4 bg-[#FAF9F6] border border-[#E4E1D8] rounded-md"
              >
                <dt className="text-[11px] font-semibold tracking-wider uppercase text-[#57534E] mb-1">
                  {char.dimension}
                </dt>
                <dd className="text-sm text-[#141413] leading-relaxed">{char.description}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Baseline vs. Target Comparison Summary (Visible on Screen & Print) */}
        <div className="mt-6 bg-[#F2F0EA]/70 border border-[#E4E1D8] rounded-md p-6 print-avoid-break">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <h4 className="font-serif text-lg font-semibold text-[#141413]">
              Transformation Bridge: Baseline Gap to TraceLedger Target
            </h4>
            <span className="text-xs font-mono text-[#1E3A8A] tabular-nums">
              Stage 02 → Stage 04
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-11 gap-4 items-stretch">
            <div className="md:col-span-5 bg-white border border-[#E4E1D8] rounded-md p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#57534E] mb-1">
                Current Industry Baseline · Stage 02
              </p>
              <p className="font-serif text-base font-semibold text-[#141413] mb-2">
                {baselineStage.name}
              </p>
              <p className="text-xs text-[#57534E] leading-relaxed">{baselineStage.summary}</p>
            </div>

            <div className="md:col-span-1 flex items-center justify-center py-1">
              <ArrowRight
                className="w-5 h-5 text-[#1E3A8A] rotate-90 md:rotate-0"
                aria-hidden="true"
              />
            </div>

            <div className="md:col-span-5 bg-white border border-[#1E3A8A] rounded-md p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#1E3A8A] mb-1">
                Proposed Solution Target · Stage 04
              </p>
              <p className="font-serif text-base font-semibold text-[#141413] mb-2">
                {targetStage.name}
              </p>
              <p className="text-xs text-[#141413] leading-relaxed">{targetStage.summary}</p>
            </div>
          </div>
        </div>

        {/* Full 5-Stage Print Matrix for Blackboard PDF */}
        <div className="hidden print:block mt-5 border border-[#E4E1D8] rounded-md overflow-hidden">
          <table className="w-full text-left border-collapse text-[11px]">
            <thead>
              <tr className="bg-[#F2F0EA] border-b border-[#E4E1D8]">
                <th className="p-2.5 font-semibold">Stage</th>
                <th className="p-2.5 font-semibold">Summary</th>
                <th className="p-2.5 font-semibold">Data &amp; Governance Posture</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E4E1D8]">
              {MATURITY_DATA.stages.map((st) => (
                <tr key={st.stage}>
                  <td className="p-2.5 font-semibold align-top whitespace-nowrap">
                    0{st.stage}. {st.name}
                    {st.statusTag ? ` (${st.statusTag})` : ''}
                  </td>
                  <td className="p-2.5 text-[#57534E] align-top">{st.summary}</td>
                  <td className="p-2.5 text-[#141413] align-top">
                    {st.characteristics.map((c) => `${c.dimension}: ${c.description}`).join(' | ')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </SectionFrame>
  );
}
