import { FormEvent, useEffect, useState } from 'react';
import { Plus, RotateCcw } from 'lucide-react';
import { AI_USAGE_DATA } from '../../data/aiUsageData';
import { AiPromptLogEntry } from '../../types/artefact';
import { SectionFrame } from '../layout/SectionFrame';

interface AiDisclosureSectionProps {
  showDraftMarkers: boolean;
}

const STORAGE_KEY = 'traceledger_ai_prompt_log_v1';

export function AiDisclosureSection({ showDraftMarkers }: AiDisclosureSectionProps) {
  const [logEntries, setLogEntries] = useState<AiPromptLogEntry[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch {
      // Fallback to initial entries
    }
    return AI_USAGE_DATA.initialLogEntries;
  });

  const [showAddForm, setShowAddForm] = useState(false);
  const [tool, setTool] = useState('');
  const [workflowStage, setWorkflowStage] = useState('');
  const [promptSummary, setPromptSummary] = useState('');
  const [outputSummary, setOutputSummary] = useState('');
  const [authorVerification, setAuthorVerification] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(logEntries));
    } catch {
      // Ignore storage quota errors
    }
  }, [logEntries]);

  const handleAddEntry = (e: FormEvent) => {
    e.preventDefault();
    if (!tool.trim() || !promptSummary.trim() || !authorVerification.trim()) return;

    const nextNum = String(logEntries.length + 1).padStart(2, '0');
    const newEntry: AiPromptLogEntry = {
      id: `AI-LOG-${nextNum}`,
      date: new Date().toISOString().slice(0, 10),
      tool: tool.trim(),
      workflowStage: workflowStage.trim() || 'Drafting & Verification',
      promptSummary: promptSummary.trim(),
      outputSummary: outputSummary.trim() || 'Generated draft text/structure for review.',
      authorVerification: authorVerification.trim(),
    };

    setLogEntries((prev) => [...prev, newEntry]);
    setTool('');
    setWorkflowStage('');
    setPromptSummary('');
    setOutputSummary('');
    setAuthorVerification('');
    setShowAddForm(false);
  };

  const handleResetLog = () => {
    setLogEntries(AI_USAGE_DATA.initialLogEntries);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  return (
    <SectionFrame
      id="ai-disclosure"
      sectionNumber={AI_USAGE_DATA.sectionNumber}
      title={AI_USAGE_DATA.title}
      kicker={AI_USAGE_DATA.kicker}
      marginNotes={AI_USAGE_DATA.marginNotes}
      showDraftMarkers={showDraftMarkers}
      printBreakBefore
    >
      {/* Academic Integrity Narrative */}
      <div className="space-y-4 max-w-prose">
        {AI_USAGE_DATA.declarationParagraphs.map((para, idx) => (
          <p key={idx} className="text-[15.5px] leading-[1.75] text-[#141413]">
            {para}
          </p>
        ))}
      </div>

      {/* Tools Applied Summary Table */}
      <div className="pt-2 print-avoid-break">
        <h3 className="font-serif text-xl font-semibold text-[#141413] mb-3">
          Tools Utilised &amp; Authorial Oversight
        </h3>
        <div className="overflow-x-auto bg-white border border-[#E4E1D8] rounded-md">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F2F0EA] border-b border-[#E4E1D8] text-xs uppercase tracking-wider text-[#57534E]">
                <th className="py-3 px-4 font-semibold">AI Tool</th>
                <th className="py-3 px-4 font-semibold">Workflow Application</th>
                <th className="py-3 px-4 font-semibold">Critical Review &amp; Human Adaptation</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E4E1D8]">
              {AI_USAGE_DATA.toolsUsedSummary.map((row, idx) => (
                <tr key={idx} className="align-top">
                  <td className="py-3.5 px-4 font-medium text-[#141413]">{row.tool}</td>
                  <td className="py-3.5 px-4 text-[#57534E]">{row.roleInWorkflow}</td>
                  <td className="py-3.5 px-4 text-[#141413]">{row.humanControl}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Structured Prompt & Response Verification Log */}
      <div className="pt-4">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <div>
            <h3 className="font-serif text-xl font-semibold text-[#141413]">
              Prompt &amp; Response Verification Log
            </h3>
            <p className="text-xs text-[#57534E] mt-0.5">
              Chronological record of AI prompts, outputs, and independent author edits.
            </p>
          </div>

          <div className="no-print flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowAddForm((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-[#1E3A8A] hover:bg-[#172E6E] rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{showAddForm ? 'Close Form' : 'Add Prompt Entry'}</span>
            </button>

            <button
              type="button"
              onClick={handleResetLog}
              title="Reset log to default draft entries"
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#57534E] hover:text-[#141413] bg-white border border-[#E4E1D8] hover:bg-[#F2F0EA] rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Inline Add Prompt Log Form */}
        {showAddForm && (
          <form
            onSubmit={handleAddEntry}
            className="no-print mb-5 bg-[#FAF9F6] border border-[#E4E1D8] rounded-md p-5 space-y-4"
          >
            <p className="text-xs font-semibold tracking-wider uppercase text-[#1E3A8A]">
              Record New Prompt &amp; Verification Action
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="ai-tool"
                  className="block text-xs font-medium text-[#141413] mb-1"
                >
                  Generative AI Tool *
                </label>
                <input
                  id="ai-tool"
                  type="text"
                  required
                  value={tool}
                  onChange={(e) => setTool(e.target.value)}
                  placeholder="e.g., Google Gemini / ChatGPT"
                  className="w-full px-3 py-2 text-sm bg-white border border-[#E4E1D8] rounded-md focus:outline-2 focus:outline-[#1E3A8A]"
                />
              </div>
              <div>
                <label
                  htmlFor="ai-stage"
                  className="block text-xs font-medium text-[#141413] mb-1"
                >
                  Workflow Stage
                </label>
                <input
                  id="ai-stage"
                  type="text"
                  value={workflowStage}
                  onChange={(e) => setWorkflowStage(e.target.value)}
                  placeholder="e.g., 04. Maturity Model Refinement"
                  className="w-full px-3 py-2 text-sm bg-white border border-[#E4E1D8] rounded-md focus:outline-2 focus:outline-[#1E3A8A]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="ai-prompt"
                className="block text-xs font-medium text-[#141413] mb-1"
              >
                Prompt Summary *
              </label>
              <textarea
                id="ai-prompt"
                required
                rows={2}
                value={promptSummary}
                onChange={(e) => setPromptSummary(e.target.value)}
                placeholder="Summarise the exact prompt or instruction given..."
                className="w-full px-3 py-2 text-sm bg-white border border-[#E4E1D8] rounded-md focus:outline-2 focus:outline-[#1E3A8A]"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="ai-output"
                  className="block text-xs font-medium text-[#141413] mb-1"
                >
                  AI Output Summary
                </label>
                <textarea
                  id="ai-output"
                  rows={2}
                  value={outputSummary}
                  onChange={(e) => setOutputSummary(e.target.value)}
                  placeholder="What did the tool produce?"
                  className="w-full px-3 py-2 text-sm bg-white border border-[#E4E1D8] rounded-md focus:outline-2 focus:outline-[#1E3A8A]"
                />
              </div>
              <div>
                <label
                  htmlFor="ai-verify"
                  className="block text-xs font-medium text-[#141413] mb-1"
                >
                  Author Review &amp; Verification *
                </label>
                <textarea
                  id="ai-verify"
                  required
                  rows={2}
                  value={authorVerification}
                  onChange={(e) => setAuthorVerification(e.target.value)}
                  placeholder="How did you fact-check, critique, and adapt this output?"
                  className="w-full px-3 py-2 text-sm bg-white border border-[#E4E1D8] rounded-md focus:outline-2 focus:outline-[#1E3A8A]"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="px-4 py-2 text-xs font-medium text-[#57534E] hover:text-[#141413] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 text-xs font-medium text-white bg-[#1E3A8A] hover:bg-[#172E6E] rounded-md cursor-pointer"
              >
                Save to Log
              </button>
            </div>
          </form>
        )}

        {/* Log Table */}
        <div className="overflow-x-auto bg-white border border-[#E4E1D8] rounded-md">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-[#F2F0EA] border-b border-[#E4E1D8] uppercase tracking-wider text-[#57534E]">
                <th className="py-3 px-3 font-semibold whitespace-nowrap">Log ID / Date</th>
                <th className="py-3 px-3 font-semibold">Tool &amp; Stage</th>
                <th className="py-3 px-3 font-semibold">Prompt Summary</th>
                <th className="py-3 px-3 font-semibold">AI Response</th>
                <th className="py-3 px-3 font-semibold">Author Verification</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E4E1D8]">
              {logEntries.map((entry) => (
                <tr key={entry.id} className="align-top">
                  <td className="py-3.5 px-3 font-mono tabular-nums whitespace-nowrap">
                    <div className="font-medium text-[#141413]">{entry.id}</div>
                    <div className="text-[11px] text-[#57534E]">{entry.date}</div>
                  </td>
                  <td className="py-3.5 px-3">
                    <div className="font-semibold text-[#141413]">{entry.tool}</div>
                    <div className="text-[#57534E] mt-0.5">{entry.workflowStage}</div>
                  </td>
                  <td className="py-3.5 px-3 text-[#141413] leading-relaxed min-w-[180px]">
                    {entry.promptSummary}
                  </td>
                  <td className="py-3.5 px-3 text-[#57534E] leading-relaxed min-w-[160px]">
                    {entry.outputSummary}
                  </td>
                  <td className="py-3.5 px-3 text-[#141413] leading-relaxed min-w-[180px]">
                    {entry.authorVerification}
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
