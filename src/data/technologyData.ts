import { ArchitectureComponent, KeyEvidenceItem } from '../types/carebridge';

/**
 * Section 2: Technology
 * Main technology: AI-assisted triage & digital transformation, supported by wearable/IoT sensing.
 */
export interface CompetitorRow {
  capability: string;
  careBridge: string;
  standardVirtualWard: string;
  standaloneRpmTools: string;
  simpleTelehealthApps: string;
}

export const TECHNOLOGY_DATA = {
  sectionNumber: '02',
  title: 'Technology',
  subtitle:
    'AI-assisted clinical triage and digital transformation, supported by passive wearable/IoT sensing, cloud interoperability, and human oversight.',
  introParagraphs: [
    'CareBridge’s primary innovation is artificial intelligence (AI)-assisted clinical triage—using trend analysis to help NHS virtual wards transform reactive home monitoring into proactive digital care (World Health Organization, 2025). Rather than treating technology as an isolated gadget, CareBridge embeds wearable/IoT sensing inside an end-to-end hospital-to-home workflow (Duncan et al., 2022).',
    'In plain language, a lightweight wrist or patch sensor quietly collects core vital signs while the patient rests at home. Readings travel over encrypted connections to a secure cloud platform, where AI compares today’s trajectory against each patient’s personal baseline alongside a short daily symptom check-in. Crucially, the AI never makes autonomous medical decisions: it ranks cases so registered NHS clinicians can review higher-risk trends first and decide the safest clinical action (World Health Organization, 2025).',
  ],
  architectureComponents: [
    {
      id: 'patient',
      stepNumber: '01',
      title: 'Patient at Home',
      shortLabel: 'Patient',
      plainLanguageExplanation:
        'Recovers safely at home wearing a comfortable medical-grade sensor and answering a brief daily symptom check-in via smartphone or supplied tablet.',
      technicalDetail:
        'Supports carer proxy logging, large-text accessible prompts, and non-digital telephone fallback for patients with low digital confidence (World Health Organization, 2025).',
      citation: 'World Health Organization (2025)',
    },
    {
      id: 'wearable',
      stepNumber: '02',
      title: 'Wearable / IoT Sensor',
      shortLabel: 'Wearable',
      plainLanguageExplanation:
        'Continuously measures heart rate, blood oxygen saturation (SpO₂), respiratory rate, skin temperature, and movement without daily manual finger-clip logging.',
      technicalDetail:
        'Bluetooth Low Energy IoT telemetry with local offline memory buffering so short Wi-Fi drops do not lose vital observations.',
      citation: 'World Health Organization (2025)',
    },
    {
      id: 'cloud',
      stepNumber: '03',
      title: 'Secure Encrypted Cloud',
      shortLabel: 'Secure cloud',
      plainLanguageExplanation:
        'Encrypted health readings travel automatically to a UK-hosted healthcare cloud where data is stored safely and linked to hospital records.',
      technicalDetail:
        'End-to-end encryption, role-based access control, UK GDPR compliance, and standards-based APIs (such as HL7 FHIR) for Electronic Patient Record integration (Duncan et al., 2022).',
      citation: 'Duncan et al. (2022)',
    },
    {
      id: 'ai-triage',
      stepNumber: '04',
      title: 'AI Triage Engine',
      shortLabel: 'AI triage',
      plainLanguageExplanation:
        'Analyses multi-parameter vital trends against each patient’s own baseline—spotting subtle early deterioration and pushing urgent cases to the top.',
      technicalDetail:
        'Explainable risk scoring highlights which specific vital-sign shifts triggered a flag, supporting transparent decision-making under mandatory human clinical oversight (World Health Organization, 2025).',
      citation: 'World Health Organization (2025)',
    },
    {
      id: 'dashboard',
      stepNumber: '05',
      title: 'Clinician Dashboard',
      shortLabel: 'Clinician dashboard',
      plainLanguageExplanation:
        'Shows virtual ward nurses and consultants one clear, prioritised patient queue with 48-hour trend graphs—reducing manual spreadsheet sorting.',
      technicalDetail:
        'Designed to integrate with NHS Electronic Patient Records (EPRs) so callback notes and escalation decisions are audited once without duplicate entry (Duncan et al., 2022; NHS England, 2026).',
      citation: 'Duncan et al. (2022); NHS England (2026)',
    },
    {
      id: 'patient-app',
      stepNumber: '06',
      title: 'Patient Companion App',
      shortLabel: 'Patient app',
      plainLanguageExplanation:
        'Closes the loop by hosting quick symptom check-ins, confirming that the ward team has received readings, and enabling video consultations.',
      technicalDetail:
        'Plain-English UX design avoids alarming raw telemetry codes, keeping patients and carers reassured and informed (World Health Organization, 2025).',
      citation: 'World Health Organization (2025)',
    },
  ] as ArchitectureComponent[],
  howCareBridgeDiffers: {
    heading: 'Core System Layers in Plain Language',
    intro:
      'Existing virtual ward setups often bolt together standalone consumer devices, paper logs, and separate vendor portals. CareBridge unifies four capabilities into one closed-loop workflow:',
    pillars: [
      {
        title: '1. Passive Wearable / IoT Sensing',
        detail:
          'Captures continuous multi-parameter vital signs automatically instead of relying on patients to remember manual readings several times a day.',
      },
      {
        title: '2. Accessible Patient App',
        detail:
          'Combines physiological data with subjective daily symptom context (e.g., breathlessness or fatigue) via a calm, large-text interface or pre-configured tablet (World Health Organization, 2025).',
      },
      {
        title: '3. Interoperable Secure Cloud',
        detail:
          'Connects home telemetry directly to NHS Electronic Patient Records through open APIs and audited access controls, avoiding isolated vendor silos (Duncan et al., 2022).',
      },
      {
        title: '4. Explainable AI with Human Oversight',
        detail:
          'Separates stable recovery from early deterioration risk while explicitly retaining registered NHS clinician judgement on every clinical intervention (World Health Organization, 2025).',
      },
    ],
  },
  competitorComparison: {
    heading: 'Comparison with Existing Approaches',
    rows: [
      {
        capability: 'Vital-sign collection',
        careBridge: 'Continuous passive wearable/IoT + daily app check-in',
        standardVirtualWard: 'Often manual spot checks & scheduled phone calls',
        standaloneRpmTools: 'Periodic Bluetooth uploads via single device',
        simpleTelehealthApps: 'Self-reported symptoms only',
      },
      {
        capability: 'Triage & prioritisation',
        careBridge: 'Explainable AI multi-parameter trend scoring (human-in-loop)',
        standardVirtualWard: 'Manual nurse review of static thresholds',
        standaloneRpmTools: 'Simple fixed-threshold alerts (high noise risk)',
        simpleTelehealthApps: 'None / reactive booking',
      },
      {
        capability: 'NHS EPR integration',
        careBridge: 'Standards-based API sync into hospital EPR (Level 3+)',
        standardVirtualWard: 'Variable; often separate portals',
        standaloneRpmTools: 'Usually siloed vendor web dashboard',
        simpleTelehealthApps: 'Minimal or manual PDF export',
      },
      {
        capability: 'Digital inclusion safeguards',
        careBridge: 'Supplied pre-paired cellular kit + phone fallback',
        standardVirtualWard: 'Telephone-friendly, high staff time',
        standaloneRpmTools: 'Usually requires patient smartphone & Wi-Fi',
        simpleTelehealthApps: 'Requires smartphone & high digital literacy',
      },
    ] as CompetitorRow[],
  },
  keyEvidence: {
    title: 'Key evidence',
    summary:
      'The World Health Organization (2025) identifies remote monitoring, connected wearables, and responsibly governed AI as key priorities for equitable health-system transformation. Complementing this, Duncan et al. (2022) demonstrate that hospital digital maturity depends on integrating interoperable data flows directly into clinician workflows rather than deploying disconnected portals. Note: clinical outcome and false-alert reduction percentages require empirical validation through pilot evaluation.',
    citationTag:
      'Sources: Duncan et al. (2022); NHS England (2026); World Health Organization (2025)',
  } as KeyEvidenceItem,
};
