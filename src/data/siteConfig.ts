import { MockPatientCase } from '../types/carebridge';

/**
 * CareBridge Site Configuration, Exact Assessment Navigation Labels & Hero Mockup Data
 */
export const SITE_CONFIG = {
  brandName: 'CareBridge',
  projectTitle: 'CareBridge – Remote Patient Monitoring for NHS Virtual Wards',
  moduleTag:
    'Technology Innovation · Level 6 Assessment · Themes: Digital Maturity · UX & User Journeys · Responsible Technologies',
  heroHeadline: 'Hospital-level care, from the comfort of home.',
  heroSubheading:
    'CareBridge pairs AI-assisted clinical triage with connected wearable/IoT sensing to help NHS virtual wards detect deterioration early, protect acute hospital capacity, and support safe recovery at home.',
  impactPoints: [
    {
      stat: '[INSERT NHS FIGURE]',
      label: 'NHS Virtual Ward Capacity',
      detail:
        'Paste the latest national virtual ward bed capacity and occupancy rate from the official NHS England dataset (NHS England, 2026).',
    },
    {
      stat: 'Level 3–4',
      label: 'Target Digital Maturity',
      detail:
        'Moves NHS virtual wards from disconnected portals toward EPR-integrated, predictive, AI-assisted home care (Duncan et al., 2022).',
    },
    {
      stat: 'Human-in-Loop',
      label: 'Responsible AI Triage',
      detail:
        'Prioritises early multi-parameter trends while keeping registered NHS clinicians in full authority over escalation (World Health Organization, 2025).',
    },
  ],
  // Primary desktop nav links + full 8 exact assessment nav labels
  navLinks: [
    { id: 'introduction', label: 'Introduction' },
    { id: 'technology', label: 'Technology' },
    { id: 'how-it-works', label: 'How It Works' },
    { id: 'digital-maturity-model', label: 'Digital Maturity Model' },
    { id: 'impact-and-evaluation', label: 'Impact and Evaluation' },
    { id: 'conclusion', label: 'Conclusion' },
    { id: 'references', label: 'References' },
    { id: 'generative-ai-statement', label: 'Generative AI Statement' },
  ],
  allSections: [
    { id: 'introduction', label: '1. Introduction' },
    { id: 'technology', label: '2. Technology' },
    { id: 'how-it-works', label: '3. How It Works' },
    { id: 'digital-maturity-model', label: '4. Digital Maturity Model' },
    { id: 'impact-and-evaluation', label: '5. Impact and Evaluation' },
    { id: 'conclusion', label: '6. Conclusion' },
    { id: 'references', label: '7. References' },
    { id: 'generative-ai-statement', label: '8. Generative AI Statement' },
    { id: 'demo-request', label: 'Request a Demo' },
  ],
};

/**
 * Illustrative prototype patient profiles for the Hero dashboard mockup.
 * Clearly labelled as synthetic sample data rather than real patient records.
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
