import { KeyEvidenceItem } from '../types/carebridge';

/**
 * User Personas (Elderly Patient, Virtual-Ward Nurse, NHS Operations Manager)
 * Embedded directly within Section 3: How It Works, alongside stakeholder requirements.
 */
export interface UserPersona {
  id: string;
  name: string;
  roleTitle: string;
  ageOrContext: string;
  situation: string;
  howCareBridgeHelps: string;
}

export interface TargetUserNeed {
  id: string;
  group: string;
  primaryNeed: string;
  careBridgeFeature: string;
}

export const USERS_DATA = {
  personasHeading: 'Illustrative Patient & Clinician Personas',
  personas: [
    {
      id: 'persona-patient',
      name: 'Arthur, 78',
      roleTitle: 'Elderly Virtual Ward Patient',
      ageOrContext:
        'Recovering at home after a respiratory flare-up · Lives with spouse · Limited smartphone confidence',
      situation:
        'Wants to return home from hospital safely, but worries about missing warning signs overnight and finds small touchscreen menus or manual paper diaries difficult to keep up with.',
      howCareBridgeHelps:
        'Wears a pre-paired CareBridge sensor that captures vitals passively and uses a supplied, large-text cellular tablet for a simple daily symptom check-in (World Health Organization, 2025).',
    },
    {
      id: 'persona-nurse',
      name: 'Priya, RN',
      roleTitle: 'Virtual-Ward Nurse',
      ageOrContext:
        'Manages a remote community caseload across acute step-down pathways (illustrative profile)',
      situation:
        'Spends mornings telephoning stable patients for routine readings while switching between disconnected vendor portals and the hospital Electronic Patient Record.',
      howCareBridgeHelps:
        'Reviews one prioritised, EPR-integrated triage queue showing AI-highlighted vital trends for elevated-risk patients first while stable cohorts check in automatically (Duncan et al., 2022).',
    },
    {
      id: 'persona-manager',
      name: 'David',
      roleTitle: 'NHS Operations Manager',
      ageOrContext:
        'Acute Trust & Integrated Care Board capacity lead · Oversees inpatient flow and virtual ward beds',
      situation:
        'Needs reliable operational evidence that expanding virtual ward capacity safely relieves hospital pressure without overloading community staff or introducing governance gaps (NHS England, 2026).',
      howCareBridgeHelps:
        'Tracks adherence, alert turnaround times, and safe discharge throughput through standardised dashboards aligned with NHS England reporting (NHS England, 2026).',
    },
  ] as UserPersona[],
  targetGroupsHeading: 'Broader NHS Stakeholder Needs',
  targetGroups: [
    {
      id: 'carers',
      group: 'Carers & Family Members',
      primaryNeed:
        'Clear reassurance and practical support without feeling solely responsible for clinical decisions.',
      careBridgeFeature:
        'Optional carer proxy mode for symptom logging, charging reminders, and plain-English escalation guidance.',
    },
    {
      id: 'gps',
      group: 'General Practitioners (GPs)',
      primaryNeed:
        'Timely visibility of recent home observations when patients step down into routine primary care.',
      careBridgeFeature:
        'Structured discharge summaries and recovery baselines shared via interoperable record standards (Duncan et al., 2022).',
    },
    {
      id: 'consultants',
      group: 'Virtual-Ward Consultants',
      primaryNeed:
        'Clinical confidence in physiological trends and transparent reasoning behind AI-flagged alerts.',
      careBridgeFeature:
        'Explainable multi-parameter breakdown showing exact vital-sign shifts alongside clinician-set thresholds (World Health Organization, 2025).',
    },
    {
      id: 'it-teams',
      group: 'NHS IT & Governance Teams',
      primaryNeed:
        'Open API integration, cybersecurity assurance, UK GDPR compliance, and minimal support burden.',
      careBridgeFeature:
        'HL7 FHIR APIs, role-based access control, end-to-end encryption, and auditable access logs (Duncan et al., 2022).',
    },
  ] as TargetUserNeed[],
  keyEvidence: {
    title: 'Key evidence',
    summary:
      'Duncan et al. (2022) identify people, skills, behaviour, and patient-centred care as core dimensions of hospital digital maturity, reinforcing the World Health Organization’s (2025) call for inclusive, human-centred digital health design.',
    citationTag:
      'Sources: Duncan et al. (2022); NHS England (2026); World Health Organization (2025)',
  } as KeyEvidenceItem,
};
