import { ARTEFACT_CONFIG } from '../data/artefactConfig';
import { INTRODUCTION_DATA } from '../data/introductionData';
import { TECHNOLOGY_DATA } from '../data/technologyData';
import { SOLUTION_DATA } from '../data/solutionData';
import { MATURITY_DATA } from '../data/maturityData';
import { CONCLUSION_DATA } from '../data/conclusionData';
import { REFERENCES_DATA } from '../data/referencesData';
import { AI_USAGE_DATA } from '../data/aiUsageData';

function countWordsInText(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

export function computeArtefactWordCount(): {
  totalWords: number;
  breakdown: { section: string; words: number }[];
} {
  const introWords =
    countWordsInText(INTRODUCTION_DATA.paragraphs.join(' ')) +
    INTRODUCTION_DATA.stakeholders.reduce(
      (sum, s) =>
        sum +
        countWordsInText(
          `${s.role} ${s.currentPainPoint} ${s.legacyFailureMode} ${s.operationalImpact} ${s.proposedShift}`
        ),
      0
    );

  const techWords =
    countWordsInText(TECHNOLOGY_DATA.introParagraphs.join(' ')) +
    TECHNOLOGY_DATA.layers.reduce(
      (sum, l) =>
        sum + countWordsInText(`${l.name} ${l.componentSummary} ${l.mechanism} ${l.rationale}`),
      0
    ) +
    TECHNOLOGY_DATA.tradeOffs.reduce(
      (sum, t) =>
        sum +
        countWordsInText(
          `${t.dimension} ${t.optionA} ${t.optionB} ${t.selectedApproach} ${t.justification}`
        ),
      0
    ) +
    countWordsInText(TECHNOLOGY_DATA.securityAndPrivacy.join(' ')) +
    countWordsInText(TECHNOLOGY_DATA.ethicsAndSustainability.join(' '));

  const solutionWords =
    countWordsInText(SOLUTION_DATA.narrative) +
    SOLUTION_DATA.journeyStages.reduce(
      (sum, st) =>
        sum +
        countWordsInText(
          `${st.title} ${st.actor} ${st.inputs.join(' ')} ${st.processing} ${st.outputs.join(' ')}`
        ),
      0
    ) +
    SOLUTION_DATA.presentationScript.reduce(
      (sum, seg) => sum + countWordsInText(`${seg.title} ${seg.talkingPoints.join(' ')}`),
      0
    );

  const maturityWords =
    countWordsInText(MATURITY_DATA.narrative.join(' ')) +
    MATURITY_DATA.stages.reduce(
      (sum, m) =>
        sum +
        countWordsInText(
          `${m.name} ${m.summary} ${m.characteristics.map((c) => `${c.dimension} ${c.description}`).join(' ')}`
        ),
      0
    );

  const conclusionWords =
    countWordsInText(CONCLUSION_DATA.pullQuote) +
    CONCLUSION_DATA.subsections.reduce(
      (sum, sub) => sum + countWordsInText(`${sub.heading} ${sub.body}`),
      0
    );

  const referenceWords =
    countWordsInText(REFERENCES_DATA.introNote) +
    REFERENCES_DATA.references.reduce((sum, r) => sum + countWordsInText(r.citation), 0);

  const aiWords =
    countWordsInText(AI_USAGE_DATA.declarationParagraphs.join(' ')) +
    AI_USAGE_DATA.initialLogEntries.reduce(
      (sum, e) =>
        sum +
        countWordsInText(
          `${e.workflowStage} ${e.promptSummary} ${e.outputSummary} ${e.authorVerification}`
        ),
      0
    );

  const abstractWords = countWordsInText(ARTEFACT_CONFIG.abstract);

  const totalWords =
    abstractWords +
    introWords +
    techWords +
    solutionWords +
    maturityWords +
    conclusionWords +
    referenceWords +
    aiWords;

  return {
    totalWords,
    breakdown: [
      { section: 'Abstract & Intro', words: abstractWords + introWords },
      { section: '02. Technology', words: techWords },
      { section: '03. Solution', words: solutionWords },
      { section: '04. Maturity Model', words: maturityWords },
      { section: '05. Conclusion', words: conclusionWords },
      { section: '06–07. Refs & AI Log', words: referenceWords + aiWords },
    ],
  };
}
