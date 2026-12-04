import { MockPatientCase } from '../types/carebridge';

/**
 * CareBridge Site Configuration & Hero Mockup Data
 * Edit submission details or illustrative patient cases here.
 */
export const SITE_CONFIG = {
  brandName: 'CareBridge',
  projectTitle: 'CareBridge: Remote Patient Monitoring for NHS Virtual Wards',
  moduleTag: 'Level 6 Technology Innovation Digital Artefact · UK Health-Tech Proposal',
  heroHeadline: 'Hospital-level care, from the comfort of home.',
  heroSubheading:
    'CareBridge combines continuous clinical-grade wearable telemetry, daily structured symptom check-ins, and AI-assisted risk triage to help NHS virtual wards detect deterioration early and manage patients safely at home.',
  impactPoints: [
    {
      label: 'Continuous Physiological Visibility',
      detail:
        'Captures heart rate, SpO₂, respiratory rate, skin temperature, and mobility trends between clinician calls (NHS England, 2026a; World Health Organization, 2025b).',
    },
    {
      label: 'Prioritised Clinical Triage',
      detail:
        'Surfaces subtle multi-parameter deterioration patterns so nurses focus first on patients requiring timely intervention (NHS England, 2026b) [CITATION NEEDED].',
    },
    {
      label: 'Health-System Alignment',
      detail:
        'Designed around NHS virtual ward capacity priorities and WHO digital transformation standards (NHS England, 2026a; World Health Organization, 2025a).',
    },
  ],
  navLinks: [
    { id: 'problem', label: 'Business Case' },
    { id: 'users', label: 'Users' },
    { id: 'technology', label: 'Technology' },
    { id: 'maturity', label: 'Maturity' },
    { id: 'evaluation', label: 'Risks & Ethics' },
  ],
  allSections: [
    { id: 'hero', label: '01. Home & Product Mockup' },
    { id: 'problem', label: '02. Problem & Business Case' },
    { id: 'users', label: '03. Meet the Users & Target Groups' },
    { id: 'technology', label: '04. Technology, Innovation & Competitors' },
    { id: 'journey', label: '05. How It Works & Explainer Animation' },
    { id: 'maturity', label: '06. Digital Maturity Model Slider' },
    { id: 'evaluation', label: '07. Limitations, Ethics & Digital Exclusion' },
    { id: 'implementation', label: '08. 6–12 Month Roadmap & KPIs' },
    { id: 'conclusion', label: '09. Conclusion & Future Development' },
    { id: 'demo-request', label: '10. Request a Demo' },
    { id: 'references', label: '11. Sources and Evidence (APA 7th)' },
    { id: 'ai-statement', label: '12. Generative AI Statement' },
  ],
};

/**
 * Illustrative prototype patient profiles for the Hero dashboard mockup.
 * Marked explicitly as synthetic sample cases rather than real clinical data.
 */
export const HERO_MOCK_PATIENTS: MockPatientCase[] = [
  {
    id: 'case-stable',
    label: 'Cohort Case A · Stable Recovery',
    wardName: 'Respiratory Virtual Ward (Illustrative)',
    cohortType: 'Post-Discharge COPD Pathway',
    triageStatus: 'Stable',
    riskLevel: 'Low Priority · Routine Check-In',
    heartRate: '74 bpm',
    spo2: '97 %',
    respiratoryRate: '16 /min',
    temperature: '36.7 °C',
    movementLevel: 'Normal indoor mobility',
    symptomNote: 'Patient app check-in: Breathing comfortable; no new fever or sputum change.',
    aiAssessment:
      'All five physiological streams remain within personalised 72-hour baseline corridor. Scheduled for automated afternoon review.',
  },
  {
    id: 'case-escalation',
    label: 'Cohort Case B · Flagged Deterioration',
    wardName: 'Acute Frailty Virtual Ward (Illustrative)',
    cohortType: 'Step-Down Pneumonia Recovery',
    triageStatus: 'Review Required',
    riskLevel: 'Elevated Risk · Nurse Callback Queued',
    heartRate: '104 bpm',
    spo2: '91 %',
    respiratoryRate: '24 /min',
    temperature: '37.9 °C',
    movementLevel: 'Reduced activity (-42% vs baseline)',
    symptomNote: 'Patient app check-in: Reported increased breathlessness on stairs this morning.',
    aiAssessment:
      'Multi-parameter trend indicates early hypoxia paired with tachypnoea and elevated heart rate. Prioritised at top of clinician triage queue.',
  },
];
