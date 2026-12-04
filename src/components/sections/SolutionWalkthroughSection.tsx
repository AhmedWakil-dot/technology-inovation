import { useState } from 'react';
import { ChevronLeft, ChevronRight, Film, Mic, CheckSquare } from 'lucide-react';
import { SOLUTION_DATA } from '../../data/solutionData';
import { SectionFrame } from '../layout/SectionFrame';
import { TraceLedgerAnimation } from '../interactive/TraceLedgerAnimation';

interface SolutionWalkthroughSectionProps {
  showDraftMarkers: boolean;
}

export function SolutionWalkthroughSection({
  showDraftMarkers,
}: SolutionWalkthroughSectionProps) {
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const [selectedMediaId, setSelectedMediaId] = useState(SOLUTION_DATA.mediaOptions[0].id);
  const [expandedScriptIdx, setExpandedScriptIdx] = useState<number | null>(0);

  const stages = SOLUTION_DATA.journeyStages;
  const activeStage = stages[activeStageIdx];
  const activeMedia =
    SOLUTION_DATA.mediaOptions.find((m) => m.id === selectedMediaId) ??
    SOLUTION_DATA.mediaOptions[0];

  return (
    <SectionFrame
      id="solution"
      sectionNumber={SOLUTION_DATA.sectionNumber}
      title={SOLUTION_DATA.title}
      kicker={SOLUTION_DATA.kicker}
      marginNotes={SOLUTION_DATA.marginNotes}
      showDraftMarkers={showDraftMarkers}
      printBreakBefore
    >
      {/* Narrative Intro */}
      <div className="max-w-prose">
        <p className="text-[15.5px] leading-[1.75] text-[#141413]">{SOLUTION_DATA.narrative}</p>
      </div>

      {/* Interactive 3-Stage Walkthrough */}
      <div className="pt-2 print-avoid-break">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
          <h3 className="font-serif text-xl font-semibold text-[#141413]">
            Interactive 3-Stage Solution Walkthrough
          </h3>
          {showDraftMarkers && (
            <span className="text-xs text-[#57534E] italic">
              Draft Sample Inputs &amp; Outputs
            </span>
          )}
        </div>

        {/* Stage Selector Bar */}
        <div
          role="tablist"
          aria-label="TraceLedger operational stages"
          className="no-print grid grid-cols-1 md:grid-cols-3 gap-2 mb-4"
        >
          {stages.map((stage, idx) => {
            const isActive = idx === activeStageIdx;
            return (
              <button
                key={stage.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveStageIdx(idx)}
                className={`text-left p-4 rounded-md border transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1E3A8A] ${
                  isActive
                    ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                    : 'bg-white text-[#141413] border-[#E4E1D8] hover:bg-[#F2F0EA]'
                }`}
              >
                <p
                  className={`text-[11px] font-mono mb-1 ${
                    isActive ? 'text-white/80' : 'text-[#1E3A8A]'
                  }`}
                >
                  Stage {stage.stepNumber}
                </p>
                <p className="text-sm font-semibold leading-snug">{stage.title}</p>
              </button>
            );
          })}
        </div>

        {/* Active Stage Inputs / Processing / Outputs Panel (Screen) */}
        <div
          role="tabpanel"
          className="no-print bg-white border border-[#E4E1D8] rounded-md p-6 space-y-6"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E4E1D8] pb-3">
            <div>
              <p className="text-xs font-mono text-[#1E3A8A]">
                Stage {activeStage.stepNumber} · {activeStage.actor}
              </p>
              <h4 className="font-serif text-xl font-semibold text-[#141413] mt-0.5">
                {activeStage.title}
              </h4>
            </div>
            <span className="text-xs font-mono text-[#57534E] tabular-nums">
              {activeStage.latencyTarget}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Inputs */}
            <div className="p-4 bg-[#FAF9F6] border border-[#E4E1D8] rounded-md">
              <p className="text-[11px] font-semibold tracking-wider uppercase text-[#57534E] mb-2.5">
                01. Sample Inputs
              </p>
              <ul className="space-y-2">
                {activeStage.inputs.map((inp, i) => (
                  <li key={i} className="text-xs leading-relaxed text-[#141413]">
                    • {inp}
                  </li>
                ))}
              </ul>
            </div>

            {/* Processing */}
            <div className="p-4 bg-[#FAF9F6] border border-[#1E3A8A]/40 rounded-md">
              <p className="text-[11px] font-semibold tracking-wider uppercase text-[#1E3A8A] mb-2.5">
                02. Processing Logic
              </p>
              <p className="text-xs leading-relaxed text-[#141413]">{activeStage.processing}</p>
            </div>

            {/* Outputs */}
            <div className="p-4 bg-[#FAF9F6] border border-[#E4E1D8] rounded-md">
              <p className="text-[11px] font-semibold tracking-wider uppercase text-[#57534E] mb-2.5">
                03. Verified Outputs
              </p>
              <ul className="space-y-2">
                {activeStage.outputs.map((out, i) => (
                  <li key={i} className="text-xs leading-relaxed text-[#141413]">
                    • {out}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Stepper Controls */}
          <div className="flex items-center justify-between pt-2 border-t border-[#E4E1D8]">
            <button
              type="button"
              disabled={activeStageIdx === 0}
              onClick={() => setActiveStageIdx((i) => Math.max(0, i - 1))}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#141413] border border-[#E4E1D8] rounded-md hover:bg-[#F2F0EA] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors"
            >
              <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Previous Stage</span>
            </button>

            <span className="text-xs font-mono text-[#57534E] tabular-nums">
              Stage {activeStageIdx + 1} of {stages.length}
            </span>

            <button
              type="button"
              disabled={activeStageIdx === stages.length - 1}
              onClick={() => setActiveStageIdx((i) => Math.min(stages.length - 1, i + 1))}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-[#1E3A8A] rounded-md hover:bg-[#172E6E] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors"
            >
              <span>Next Stage</span>
              <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Print View: All 3 Walkthrough Stages */}
        <div className="hidden print:block space-y-4">
          {stages.map((st) => (
            <div key={st.id} className="border border-[#E4E1D8] rounded-md p-4 bg-white">
              <p className="text-xs font-semibold text-[#1E3A8A]">
                Stage {st.stepNumber}: {st.title} ({st.actor})
              </p>
              <div className="grid grid-cols-3 gap-3 mt-2 text-[11px]">
                <div>
                  <strong>Inputs:</strong> {st.inputs.join('; ')}
                </div>
                <div>
                  <strong>Processing:</strong> {st.processing}
                </div>
                <div>
                  <strong>Outputs:</strong> {st.outputs.join('; ')}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Creative Media Artefact Block (Live Short Animation + Alternative Media Placeholders) */}
      <div className="pt-4 print-avoid-break">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
          <h3 className="font-serif text-xl font-semibold text-[#141413]">
            Creative Media Artefact: Animated System Flow
          </h3>
          <span className="text-xs text-[#57534E]">
            Interactive 12s Animation &amp; External Media Frame
          </span>
        </div>

        <div className="bg-white border border-[#E4E1D8] rounded-md p-5 md:p-6 space-y-5">
          {/* Media Type Selector */}
          <div className="no-print flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E4E1D8]">
            <div className="flex items-center gap-2 text-xs font-medium text-[#141413]">
              <Film className="w-4 h-4 text-[#1E3A8A]" aria-hidden="true" />
              <span>Media Mode:</span>
            </div>
            <div className="flex flex-wrap gap-1.5 bg-[#F2F0EA] p-1 rounded-md border border-[#E4E1D8]">
              {SOLUTION_DATA.mediaOptions.map((opt) => {
                const isSelected = opt.id === activeMedia.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSelectedMediaId(opt.id)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      isSelected
                        ? 'bg-white text-[#141413] border border-[#E4E1D8]'
                        : 'text-[#57534E] hover:text-[#141413]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          {selectedMediaId === 'animation' ? (
            <TraceLedgerAnimation />
          ) : (
            <div className="bg-[#FAF9F6] border border-dashed border-[#57534E]/60 rounded-md p-6 md:p-8">
              <div className="max-w-xl mx-auto text-center space-y-3">
                <p className="text-[11px] font-mono uppercase tracking-widest text-[#1E3A8A]">
                  [Insert External Media Here] · {activeMedia.aspectRatioLabel}
                </p>
                <h4 className="font-serif text-xl font-semibold text-[#141413]">
                  {activeMedia.label}
                </h4>
                <p className="text-xs font-mono text-[#57534E]">
                  Format Specification: {activeMedia.recommendedDurationOrFormat}
                </p>
                <p className="text-sm text-[#141413] leading-relaxed pt-1">
                  {activeMedia.framingGuidance}
                </p>
              </div>

              <div className="mt-6 pt-5 border-t border-[#E4E1D8] max-w-xl mx-auto">
                <p className="text-[11px] font-semibold tracking-wider uppercase text-[#57534E] mb-2">
                  Pre-Submission Media Checklist
                </p>
                <ul className="space-y-1.5">
                  {activeMedia.deliverableChecklist.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-[#141413]">
                      <CheckSquare
                        className="w-3.5 h-3.5 text-[#1E3A8A] mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Recorded Presentation Script & Timing Outline */}
      <div className="pt-4 print-avoid-break">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <Mic className="w-4 h-4 text-[#1E3A8A]" aria-hidden="true" />
            <h3 className="font-serif text-xl font-semibold text-[#141413]">
              Recorded Presentation Script &amp; Outline
            </h3>
          </div>
          <span className="text-xs font-mono text-[#57534E] tabular-nums">
            Total Target: 05:00 mins
          </span>
        </div>

        <div className="border border-[#E4E1D8] bg-white rounded-md divide-y divide-[#E4E1D8]">
          {SOLUTION_DATA.presentationScript.map((seg, idx) => {
            const isOpen = expandedScriptIdx === idx;
            return (
              <div key={seg.timeRange}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setExpandedScriptIdx(isOpen ? null : idx)}
                  className="w-full text-left px-5 py-4 flex flex-wrap items-center justify-between gap-3 hover:bg-[#FAF9F6] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1E3A8A]"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="text-xs font-mono font-medium text-[#1E3A8A] tabular-nums shrink-0">
                      {seg.timeRange}
                    </span>
                    <span className="text-sm font-semibold text-[#141413]">{seg.title}</span>
                  </div>
                  <span className="no-print text-xs text-[#57534E]">
                    {isOpen ? 'Collapse' : 'Expand'}
                  </span>
                </button>

                <div className={`${isOpen ? 'block' : 'hidden print:block'} px-5 pb-5 pt-1`}>
                  <p className="text-xs text-[#57534E] mb-2">
                    <strong className="text-[#141413]">Visual Cue:</strong> {seg.visualCue}
                  </p>
                  <ul className="space-y-1.5">
                    {seg.talkingPoints.map((pt, pIdx) => (
                      <li key={pIdx} className="text-sm text-[#141413] leading-relaxed">
                        • {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </SectionFrame>
  );
}
