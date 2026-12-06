import { AiUsageRecord, PresentationSegment } from '../types/carebridge';

/**
 * Section 8: Generative AI Statement
 * Identifies tools used (Google AI Studio), elements assisted, author review,
 * and confirms that all prompts and responses are retained.
 */
export const AI_STATEMENT_DATA = {
  sectionNumber: '08',
  title: 'Generative AI Statement',
  declarationParagraphs: [
    'In accordance with Level 6 university academic integrity requirements, Generative AI tools were used strictly as assistive aids during the design and prototyping of this CareBridge digital artefact. Specifically, Google AI Studio was used to assist with front-end code generation, responsive layout scaffolding, inline SVG diagrams, and interactive component prototyping. [Note: Add any additional Generative AI tools here if used during your own workflow, e.g., grammar checkers.]',
    'All academic research, source selection, critical analysis, customisation of the Digital Business Maturity Model, verification of citations, and final wording were independently reviewed, evaluated, and edited by the author. No unverified statistics, quotations, or references were accepted: where local NHS datasets are to be inserted by the author, explicit [INSERT NHS FIGURE] placeholders have been retained. Full records of all prompts and Generative AI responses used during development have been retained by the author and can be provided upon request for assessment verification.',
  ],
  retentionNotice:
    'Audit & Retention Confirmation: Full transcripts/logs of prompts entered and responses generated during the creation of this website are retained by the author in line with university assessment regulations.',
  usageLog: [
    {
      id: 'AI-01',
      toolName: 'Google AI Studio',
      areaUsed: 'Website layout & semantic structure',
      howApplied:
        'Assisted in organising the single-page academic website across the eight required assessment sections with sticky navigation, accessible headings, and responsive grid spacing.',
      authorReviewAction:
        'Author checked every section heading and navigation label against the module brief and refined information hierarchy.',
    },
    {
      id: 'AI-02',
      toolName: 'Google AI Studio',
      areaUsed: 'Front-end code, SVG diagrams & interactivity',
      howApplied:
        'Generated HTML/CSS/TypeScript code for the hero dashboard mockup, 6-node system architecture diagram, animated 7-step left-to-right user-journey SVG, interactive Level 0–4 maturity ladder, and non-submitting demo request form.',
      authorReviewAction:
        'Author inspected responsiveness, keyboard accessibility, ARIA attributes, WCAG AA contrast, and print-to-PDF layout.',
    },
    {
      id: 'AI-03',
      toolName: 'Google AI Studio',
      areaUsed: 'Drafting support & UK English formatting',
      howApplied:
        'Assisted in structuring concise bullet blocks, tables, and plain-language explanations of wearable/IoT sensing and AI triage.',
      authorReviewAction:
        'Author reviewed and edited all final wording in formal UK English, restricted citations strictly to the supplied sources, verified APA 7th formatting, and retained [INSERT NHS FIGURE] placeholders.',
    },
  ] as AiUsageRecord[],
  presentationGuide: {
    heading: 'Optional Recorded Presentation Outline (5 Minutes)',
    intro:
      'Reference talking-points guide for walking markers through the live CareBridge website.',
    segments: [
      {
        id: 'PRES-01',
        timeRange: '0:00 – 0:55',
        sectionFocus: '1. Introduction & Hero Mockup',
        talkingPoints:
          'Introduce CareBridge, NHS acute bed pressures, and the virtual ward context (NHS England, 2026). Toggle Stable vs. Flagged states in the Hero mockup.',
        onScreenAction: 'Show Hero mockup switcher and Section 1 Problem Statement.',
      },
      {
        id: 'PRES-02',
        timeRange: '0:55 – 1:55',
        sectionFocus: '2. Technology & Architecture',
        talkingPoints:
          'Explain AI-assisted triage + wearable/IoT sensing in plain language, highlighting human clinical oversight and the Key evidence box (World Health Organization, 2025).',
        onScreenAction: 'Click through the 6 architecture nodes from Patient to Patient app.',
      },
      {
        id: 'PRES-03',
        timeRange: '1:55 – 2:55',
        sectionFocus: '3. How It Works (7-Step Journey & Personas)',
        talkingPoints:
          'Walk through the animated 7-step left-to-right user journey and summarise the elderly patient, virtual-ward nurse, and NHS operations manager personas.',
        onScreenAction: 'Play the 7-step animated SVG journey diagram and inspect personas.',
      },
      {
        id: 'PRES-04',
        timeRange: '2:55 – 3:55',
        sectionFocus: '4. Digital Maturity Model (Level 0–4)',
        talkingPoints:
          'Explain the customised 5-level Digital Business Maturity Model (Non-digital to The Future) and how CareBridge moves typical NHS virtual wards from Level 2 to Level 3–4 (Duncan et al., 2022).',
        onScreenAction: 'Move the interactive maturity ladder progress indicator across Levels 0–4.',
      },
      {
        id: 'PRES-05',
        timeRange: '3:55 – 5:00',
        sectionFocus: '5–8. Impact, Roadmap, Conclusion & AI Statement',
        talkingPoints:
          'Review risks/mitigations (exclusion, GDPR, alert fatigue, bias), the 5-phase roadmap & KPIs, brief future developments, APA references, and the Generative AI Statement.',
        onScreenAction: 'Scroll through Section 5 table/roadmap, Section 6, and Footer appendices.',
      },
    ] as PresentationSegment[],
  },
};
