import { ArchitectureComponent, KeyEvidenceItem } from '../types/carebridge';

/**
 * Section 4: The Technology, How CareBridge Differs, and Competitor Comparison
 */
export interface CompetitorRow {
  capability: string;
  careBridge: string;
  standardVirtualWard: string;
  standaloneRpmTools: string;
  simpleTelehealthApps: string;
}

export const TECHNOLOGY_DATA = {
  sectionNumber: '04',
  title: 'The Technology & Competitive Differentiation',
  subtitle:
    'Connecting passive physiological sensing, structured symptom reporting, and explainable AI triage in one NHS-aligned workflow.',
  introParagraphs: [
    'CareBridge is designed as an end-to-end remote patient monitoring platform bridging home environments and NHS virtual ward hubs without forcing clinicians to manage disconnected vendor portals (NHS England, 2026a). Aligning with WHO priorities for wearables, remote monitoring, and AI-enabled virtual care (World Health Organization, 2025a, 2025b), the platform captures passive continuous telemetry alongside structured patient symptom check-ins.',
    'From a systems engineering perspective, CareBridge operates as a closed feedback loop across six interconnected stages: Patient, Wearable Sensor, Secure Cloud, AI Triage Engine, Clinician Dashboard, and Patient Mobile App. Separating lightweight home sensing from NHS-aligned cloud risk stratification ensures low patient burden while delivering real-time clinical integration (Krasuska et al., 2022).',
  ],
  architectureComponents: [
    {
      id: 'patient',
      stepNumber: '01',
      title: 'Patient at Home',
      shortLabel: 'Patient',
      plainLanguageExplanation:
        'Recovers safely at home wearing a lightweight medical-grade sensor and completing a 60-second daily symptom check-in via smartphone or supplied tablet.',
      technicalDetail:
        'Includes carer proxy mode, large-text accessibility, and cellular-enabled tablet options for low-connectivity households (World Health Organization, 2025b).',
      citation: 'World Health Organization (2025b)',
    },
    {
      id: 'wearable',
      stepNumber: '02',
      title: 'Connected Wearable Sensor',
      shortLabel: 'Wearable',
      plainLanguageExplanation:
        'Continuously measures five physiological signals: heart rate, blood oxygen saturation (SpO₂), respiratory rate, skin temperature, and physical movement.',
      technicalDetail:
        'Automates PPG, thermometry, and tri-axial accelerometry sampling via Bluetooth Low Energy without manual cuff inflation (World Health Organization, 2025a) [CITATION NEEDED].',
      citation: 'World Health Organization (2025a); [CITATION NEEDED]',
    },
    {
      id: 'cloud',
      stepNumber: '03',
      title: 'Secure Encrypted Cloud',
      shortLabel: 'Secure Cloud',
      plainLanguageExplanation:
        'Encrypted readings flow automatically into a UK-hosted healthcare cloud compliant with NHS data security standards.',
      technicalDetail:
        'Uses end-to-end TLS encryption, offline store-and-forward caching during dropouts, and HL7 FHIR APIs for Electronic Patient Record (EPR) integration (Krasuska et al., 2022).',
      citation: 'Krasuska et al. (2022); World Health Organization (2025b)',
    },
    {
      id: 'ai-triage',
      stepNumber: '04',
      title: 'AI Triage Layer',
      shortLabel: 'AI Triage',
      plainLanguageExplanation:
        'Compares multi-parameter trends against each patient’s personal baseline and NEWS2-aligned rules to prioritise early deterioration alerts.',
      technicalDetail:
        'Produces an explainable risk score highlighting which parameter shifts drove the flag—supporting transparent clinical decision support (World Health Organization, 2025a) [CITATION NEEDED].',
      citation: 'World Health Organization (2025a); [CITATION NEEDED]',
    },
    {
      id: 'dashboard',
      stepNumber: '05',
      title: 'Clinician Dashboard',
      shortLabel: 'Clinician Dashboard',
      plainLanguageExplanation:
        'Presents an ordered virtual ward caseload queue showing elevated-risk patients first, embedded within familiar clinical workflows.',
      technicalDetail:
        'Supports callback documentation, customisable pathway thresholds, and two-way EPR synchronisation (Krasuska et al., 2022; NHS England, 2026a).',
      citation: 'Krasuska et al. (2022); NHS England (2026a)',
    },
    {
      id: 'patient-app',
      stepNumber: '06',
      title: 'Patient Companion App',
      shortLabel: 'Patient App',
      plainLanguageExplanation:
        'Closes the loop by prompting daily symptom questions, confirming safe data receipt, and hosting nurse video consultations.',
      technicalDetail:
        'Uses calm plain-English prompts and avoids raw clinical jargon that could increase patient anxiety (World Health Organization, 2025b).',
      citation: 'World Health Organization (2025b)',
    },
  ] as ArchitectureComponent[],
  howCareBridgeDiffers: {
    heading: 'How CareBridge Differs: Four-in-One Clinical Innovation',
    intro:
      'Existing virtual ward deployments often bolt together consumer gadgets, standalone survey forms, and separate clinician portals. CareBridge’s core innovation lies in unifying four previously fragmented capabilities into a single, closed-loop NHS workflow:',
    pillars: [
      {
        title: '1. Continuous Passive Wearable Telemetry',
        detail:
          'Captures multi-parameter physiological trends continuously rather than relying on patients remembering once-daily manual finger-clip readings.',
      },
      {
        title: '2. Contextual Patient Symptom Reporting',
        detail:
          'Pairs objective sensor streams with subjective daily symptom context (such as breathlessness or dizziness) to reduce false-positive alerts.',
      },
      {
        title: '3. Explainable AI Risk Triage',
        detail:
          'Moves beyond static single-threshold alarms by scoring personalised baseline trajectories and explaining why a patient was elevated.',
      },
      {
        title: '4. Native Clinician Workflow Integration',
        detail:
          'Delivers prioritised caseload queues and two-way documentation directly via HL7 FHIR into existing NHS EPR workflows (Krasuska et al., 2022).',
      },
    ],
  },
  competitorComparison: {
    heading: 'Competitor & Existing Solutions Comparison',
    rows: [
      {
        capability: 'Physiological Data Capture',
        careBridge: 'Continuous passive multi-parameter wearable (HR, SpO₂, RR, Temp, Motion)',
        standardVirtualWard: 'Episodic manual readings entered by patient or dictated by phone',
        standaloneRpmTools: 'Device-specific spot checks or single-vital Bluetooth uploads',
        simpleTelehealthApps: 'Manual self-entry or video call only; no continuous telemetry',
      },
      {
        capability: 'AI Deterioration Triage',
        careBridge: 'Explainable multi-parameter trend scoring against personal baselines',
        standardVirtualWard: 'Manual nurse review of raw logs or static threshold rules',
        standaloneRpmTools: 'Basic static red/amber/green cut-offs; prone to alert fatigue',
        simpleTelehealthApps: 'None; relies wholly on scheduled clinician appointments',
      },
      {
        capability: 'NHS EPR Workflow Integration',
        careBridge: 'Two-way HL7 FHIR sync directly into virtual ward clinician workflow',
        standardVirtualWard: 'Often relies on manual transcription into hospital EPRs',
        standaloneRpmTools: 'Separate vendor portal requiring extra clinician logins',
        simpleTelehealthApps: 'Standalone consultation notes; minimal telemetry linkage',
      },
      {
        capability: 'Digital Inclusion Support',
        careBridge: 'Pre-paired cellular kit + carer proxy + telephone fallback',
        standardVirtualWard: 'Telephone fallback available, though high staff admin cost',
        standaloneRpmTools: 'Frequently assumes patient owns smartphone & home Wi-Fi',
        simpleTelehealthApps: 'High smartphone and video-literacy dependency',
      },
    ] as CompetitorRow[],
  },
  keyEvidence: {
    title: 'Key Evidence',
    summary:
      'Krasuska et al. (2022) show that hospital digital maturity depends on integrating interoperable data flows directly into clinician workflows rather than adding standalone apps. Combining wearable telemetry, symptom context, and AI triage also aligns directly with WHO virtual care strategy (World Health Organization, 2025a, 2025b).',
    citationTag:
      'Sources: Krasuska et al. (2022); NHS England (2026a); World Health Organization (2025a, 2025b)',
  } as KeyEvidenceItem,
};
