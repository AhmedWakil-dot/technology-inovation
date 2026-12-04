import { KeyEvidenceItem } from '../types/carebridge';

/**
 * Target Users (7 Stakeholder Cards) & Meet the Users (3 Composite Personas)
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
  sectionNumber: '03',
  title: 'Target Users & Stakeholder Needs',
  subtitle:
    'Designing CareBridge around the real operational, clinical, and accessibility requirements of everyone in the virtual ward ecosystem.',
  personasHeading: 'Meet the Users (Illustrative Composite Personas)',
  personas: [
    {
      id: 'persona-patient',
      name: 'Arthur, 78',
      roleTitle: 'Elderly Virtual Ward Patient',
      ageOrContext: 'Recovering at home following COPD exacerbation · Lives with spouse · Limited smartphone confidence',
      situation:
        'Arthur wants to return home from hospital quickly but worries about missing warning signs overnight and struggles with tiny touchscreen menus or remembering daily manual oximeter logs.',
      howCareBridgeHelps:
        'Uses a pre-paired CareBridge wrist sensor that streams readings automatically and a large-text supplied tablet with a three-question visual symptom check-in.',
    },
    {
      id: 'persona-nurse',
      name: 'Priya, RN',
      roleTitle: 'Senior Virtual Ward Nurse',
      ageOrContext: 'Manages 35 remote patients per shift across community and acute step-down pathways',
      situation:
        'Spends mornings telephoning stable patients for routine readings while switching between two disconnected device portals and the hospital EPR.',
      howCareBridgeHelps:
        'Opens one prioritised triage queue inside the EPR workflow, reviewing AI-highlighted trends for higher-risk patients first while stable cohorts check in automatically.',
    },
    {
      id: 'persona-manager',
      name: 'David',
      roleTitle: 'NHS Operations & Flow Manager',
      ageOrContext: 'Acute Trust & ICB Capacity Lead · Oversees bed occupancy and winter pressures',
      situation:
        'Needs verifiable evidence that expanding virtual ward beds safely frees inpatient capacity without overloading community nursing teams or creating governance gaps.',
      howCareBridgeHelps:
        'Tracks pathway adherence, alert turnaround times, and safe discharge throughput across unified trust dashboards aligned with NHS England reporting (NHS England, 2026a, 2026b).',
    },
  ] as UserPersona[],
  targetGroupsHeading: 'Seven Core User Groups & System Requirements',
  targetGroups: [
    {
      id: 'patients',
      group: 'Patients',
      primaryNeed:
        'Simple, reassuring home monitoring without complex setup, intrusive alarms, or frequent hospital trips.',
      careBridgeFeature:
        'Passive multi-parameter wearable, plain-English daily check-ins, and clear confirmation that the ward team has received readings.',
    },
    {
      id: 'carers',
      group: 'Carers & Family Members',
      primaryNeed:
        'Peace of mind and practical visibility so informal carers can assist loved ones without feeling clinically responsible.',
      careBridgeFeature:
        'Optional carer proxy mode for symptom logging, straightforward charging reminders, and one-tap escalation guidance.',
    },
    {
      id: 'nurses',
      group: 'Virtual Ward Nurses',
      primaryNeed:
        'Fast morning caseload triage without manual transcription or repetitive telephone calls to stable patients.',
      careBridgeFeature:
        'Ordered risk queue, 48-hour trend visualisations, and structured callback notes synced directly to the patient record.',
    },
    {
      id: 'gps',
      group: 'General Practitioners (GPs)',
      primaryNeed:
        'Visibility of recent virtual ward observations when patients transition back into routine primary care.',
      careBridgeFeature:
        'Automated discharge summaries and baseline vitals history shared via interoperable NHS record standards (World Health Organization, 2025b).',
    },
    {
      id: 'clinicians',
      group: 'Virtual-Ward Consultants & Clinicians',
      primaryNeed:
        'Clinical confidence in physiological trend accuracy and transparent reasoning behind AI-flagged alerts.',
      careBridgeFeature:
        'Explainable multi-parameter breakdown showing exact SpO₂, respiratory rate, and heart rate shifts alongside NEWS2-aligned thresholds.',
    },
    {
      id: 'managers',
      group: 'NHS Managers & Commissioners',
      primaryNeed:
        'Measurable evidence of safe bed-day savings, workforce efficiency, and equitable patient reach.',
      careBridgeFeature:
        'Service-level analytics covering adherence, escalation outcomes, and capacity alignment with NHS England virtual ward metrics (NHS England, 2026b).',
    },
    {
      id: 'it-teams',
      group: 'NHS IT & Information Governance Teams',
      primaryNeed:
        'Standards-based integration, low maintenance overhead, UK GDPR compliance, and clear cybersecurity boundaries.',
      careBridgeFeature:
        'HL7 FHIR APIs, role-based access control, NHS DSPT alignment, and auditable encryption across cloud and edge endpoints (Krasuska et al., 2022).',
    },
  ] as TargetUserNeed[],
  keyEvidence: {
    title: 'Key Evidence',
    summary:
      'Krasuska et al. (2022) emphasise that hospital digital systems succeed only when tailored to distinct workforce, patient, and IT governance needs rather than generic user assumptions. WHO digital transformation guidance similarly reinforces human-centred design for patients, carers, and clinicians alike (World Health Organization, 2025b).',
    citationTag: 'Sources: Krasuska et al. (2022); NHS England (2026a, 2026b); World Health Organization (2025b)',
  } as KeyEvidenceItem,
};
