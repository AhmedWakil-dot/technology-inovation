import { AiPromptLogEntry, MarginNote } from '../types/artefact';

export const AI_USAGE_DATA = {
  sectionNumber: '07',
  title: 'Generative AI Usage Statement',
  kicker: 'Academic Integrity Disclosure · Authorial Oversight · Prompt & Response Log',
  declarationParagraphs: [
    'In accordance with Level 6 university academic integrity requirements, Generative AI tools were used strictly as assistive design, structural, and drafting aids during the development of the TraceLedger digital artefact. All strategic framing, architectural trade-off evaluations, maturity model judgements, and final written edits remain the intellectual responsibility of the author.',
    'Generative AI was applied across three clearly bounded stages: (1) structuring the seven required assessment sections into an accessible, modular web layout; (2) scaffolding the interactive React/TypeScript components (the 3-stage walkthrough, 5-stage Supply Chain Digital Maturity Model, and A4 PDF print stylesheet); and (3) generating clearly labelled draft/illustrative prose and placeholder citations to stress-test document flow prior to empirical verification.',
    'Every AI-generated output was critically reviewed and substantially adapted. Exaggerated technical claims and generic blockchain terminology were replaced with grounded engineering constraints (such as offline store-and-forward buffering, passive NFC cost trade-offs, and permissioned channel privacy), placeholder metrics were explicitly flagged as illustrative drafts, and all APA 7th reference entries were marked for independent library verification.',
  ],
  toolsUsedSummary: [
    {
      tool: '[Draft Tool Entry: e.g., Google Gemini / ChatGPT / Claude]',
      roleInWorkflow: 'Structural outlining, technical trade-off brainstorming, and draft prose scaffolding.',
      humanControl: 'Author reviewed, fact-checked, edited tone for academic rigour, and flagged draft metrics.',
    },
    {
      tool: '[Draft Development Assistant: e.g., AI Studio / Coding Assistant]',
      roleInWorkflow: 'Modular React/TypeScript component scaffolding, responsive editorial styling, and print CSS.',
      humanControl: 'Author tested interactive controls, accessibility contrast, and Blackboard PDF print output.',
    },
    {
      tool: '[Optional Media Tool: e.g., Image Generation Tool]',
      roleInWorkflow: 'Architectural frontispiece illustration (Fig. 0) showing instrumented freight crates and ledger grid.',
      humanControl: 'Author authored prompt constraints, inspected visual clarity, and documented usage in log.',
    },
  ],
  marginNotes: [
    {
      id: 'mn-7-integrity',
      label: 'Disclosure Checklist',
      text: 'Update tool names, exact dates, and your actual verification notes in the prompt log table before submitting to Blackboard.',
      isDraftMarker: true,
    },
  ] as MarginNote[],
  initialLogEntries: [
    {
      id: 'AI-LOG-01',
      date: '2026-11-18',
      tool: 'LLM Assistant (Draft)',
      workflowStage: '01. Assessment Structure & Framing',
      promptSummary:
        'Map the 7 Level 6 Technology Innovation assessment criteria for TraceLedger (cross-border supply chain provenance and risk scoring).',
      outputSummary:
        'Suggested section hierarchy, stakeholder pain-point categories, and a 5-stage digital maturity progression.',
      authorVerification:
        'Refined target audience specifically to mid-sized distributors and compliance teams; removed generic enterprise claims.',
    },
    {
      id: 'AI-LOG-02',
      date: '2026-11-24',
      tool: 'Code & UI Assistant (Draft)',
      workflowStage: '02. Modular Web Artefact Build',
      promptSummary:
        'Create modular React/TypeScript components for a 3-stage walkthrough, 5-stage maturity model, APA filter, and clean PDF export.',
      outputSummary:
        'Generated separated data files and interactive section components with print media queries.',
      authorVerification:
        'Audited layout responsiveness, verified keyboard navigation and WCAG AA contrast, and tested print preview.',
    },
    {
      id: 'AI-LOG-03',
      date: '2026-11-29',
      tool: 'LLM Assistant (Draft)',
      workflowStage: '03. Trade-Offs & Sustainability Analysis',
      promptSummary:
        'Analyse technical trade-offs and e-waste/sustainability impacts of combining NFC/IoT sensors with permissioned ledgers.',
      outputSummary:
        'Outlined tiered passive NFC vs. active cellular cost trade-offs, private channels, and reusable beacon strategies.',
      authorVerification:
        'Cross-checked against supply-chain standards; added concrete caveats on legacy ERP middleware and physical calibration audits.',
    },
    {
      id: 'AI-LOG-04',
      date: '2026-12-03',
      tool: 'Image Generator (Draft)',
      workflowStage: '04. Hero Frontispiece Schematic',
      promptSummary:
        'Create an archival editorial isometric illustration of sensor-equipped shipping crates connected to a distributed verification grid.',
      outputSummary:
        'Produced Fig. 0 schematic illustration without text labels.',
      authorVerification:
        'Verified visual alignment with TraceLedger architecture and labelled explicitly as a draft architectural illustration.',
    },
  ] as AiPromptLogEntry[],
};
