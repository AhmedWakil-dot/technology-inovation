import { AiUsageRecord } from '../types/carebridge';

/**
 * Section 10 (Footer Appendix): Generative AI Usage Statement
 * Transparent Level 6 academic disclosure detailing AI assistance and author oversight.
 */
export const AI_STATEMENT_DATA = {
  title: 'Generative AI Statement',
  declarationParagraphs: [
    'In keeping with university academic integrity policies for Level 6 assessments, Generative AI tools were used strictly as assistive aids during the design and prototyping of this CareBridge digital artefact. All research framing, critical evaluation of NHS virtual ward challenges, maturity model positioning, and final written content were independently reviewed, verified, and edited by the author.',
    'Specifically, Generative AI assistance was applied across three areas: (1) organising the overall website structure so both product communication and academic critique remain clear; (2) providing front-end code assistance (semantic HTML5/JSX structure, responsive CSS layout, and interactive timeline/maturity state logic); and (3) exploring visual design ideas, including the NHS-aligned navy and teal palette and CSS/SVG product mockup concepts. Where empirical data or external studies were not supplied, explicit [CITATION NEEDED] markers were retained rather than inventing statistics or references.',
  ],
  usageLog: [
    {
      id: 'AI-01',
      toolName: 'Generative AI Assistant (Code & Design Scaffolding)',
      areaUsed: 'Website structure & layout architecture',
      howApplied:
        'Assisted in mapping the startup-meets-academic-report narrative across clear semantic sections and responsive grid layouts.',
      authorReviewAction:
        'Author verified logical progression against all assessment criteria and refined headings and navigation labels.',
    },
    {
      id: 'AI-02',
      toolName: 'Generative AI Assistant (Front-End Code Assistance)',
      areaUsed: 'Interactive components & CSS/SVG visuals',
      howApplied:
        'Supported creation of the interactive SVG system architecture diagram, responsive timeline, maturity ladder, and non-submitting demo form.',
      authorReviewAction:
        'Author inspected code cleanliness, accessibility contrast, keyboard focus states, and removed external image dependencies.',
    },
    {
      id: 'AI-03',
      toolName: 'Generative AI Assistant (Editorial & Visual Ideation)',
      areaUsed: 'UK English academic drafting & visual design ideas',
      howApplied:
        'Suggested layout ideas for the hero clinical dashboard mockup and structured key evidence boxes.',
      authorReviewAction:
        'Author edited all copy into formal UK English, checked APA 7th formatting, and inserted [CITATION NEEDED] flags for manual verification.',
    },
  ] as AiUsageRecord[],
};
