import { KeyEvidenceItem } from '../types/carebridge';

/**
 * Implementation Roadmap (Pilot, Training, Integration, Evaluation, Scale) & KPIs
 * Rendered inside Section 5: Impact and Evaluation.
 */
export interface RoadmapPhase {
  phase: string;
  timeframe: string;
  title: string;
  objectives: string[];
  deliverable: string;
}

export interface SuccessKpi {
  metric: string;
  targetDefinition: string;
  measurementMethod: string;
}

export const IMPLEMENTATION_DATA = {
  roadmapHeading: 'Phased Implementation Roadmap (12-Month Rollout)',
  roadmapIntro:
    'Successful hospital digital transformation requires staged socio-technical adoption covering integration, workforce training, pilot safety, independent evaluation, and scale-up (Duncan et al., 2022).',
  roadmapPhases: [
    {
      phase: 'Phase 01',
      timeframe: 'Months 1–2',
      title: 'Integration',
      objectives: [
        'Configure open API sandboxes (e.g., HL7 FHIR) with Trust IT teams and complete UK GDPR Data Protection Impact Assessment.',
        'Establish clinical safety governance, role-based access control, and encryption standards (Duncan et al., 2022).',
      ],
      deliverable: 'Signed-off clinical safety case & verified EPR test connection.',
    },
    {
      phase: 'Phase 02',
      timeframe: 'Months 3–4',
      title: 'Training',
      objectives: [
        'Run practical workflow workshops for virtual ward nurses, consultants, and onboarding staff.',
        'Set up device logistics, charging protocols, infection-control cleaning, and non-digital telephone fallbacks.',
      ],
      deliverable: 'Trained clinical champion team & operational SOPs.',
    },
    {
      phase: 'Phase 03',
      timeframe: 'Months 5–7',
      title: 'Pilot',
      objectives: [
        'Launch a bounded live pilot on a single respiratory or frailty virtual ward pathway with parallel safety monitoring.',
        'Track onboarding usability across both digitally confident and assisted patient cohorts (World Health Organization, 2025).',
      ],
      deliverable: '90-day live pilot safety and usability log.',
    },
    {
      phase: 'Phase 04',
      timeframe: 'Months 8–9',
      title: 'Evaluation',
      objectives: [
        'Audit alert accuracy, clinician time saved, readmission rates, and patient satisfaction against baseline metrics.',
        'Recalibrate AI triage thresholds to reduce alert fatigue and verify equitable performance across subgroups.',
      ],
      deliverable: 'Independent pilot evaluation report & governance sign-off.',
    },
    {
      phase: 'Phase 05',
      timeframe: 'Months 10–12',
      title: 'Scale',
      objectives: [
        'Expand to additional pathways (e.g., heart failure, post-operative step-down) with automated GP discharge summaries.',
        'Align monthly reporting with national NHS England virtual ward statistics (NHS England, 2026).',
      ],
      deliverable: 'Multi-pathway virtual ward deployment across the Trust / ICB.',
    },
  ] as RoadmapPhase[],
  kpisHeading: 'Key Performance Indicators (KPIs)',
  kpisIntro:
    'The five core KPIs below measure clinical safety, staff efficiency, and patient experience. Specific numeric targets must be calibrated against local NHS Trust baseline audits [INSERT TRUST BASELINE].',
  kpis: [
    {
      metric: 'Alert Accuracy',
      targetDefinition:
        'Sensitivity and positive predictive value of AI escalation flags compared with clinician-confirmed deterioration events.',
      measurementMethod:
        'Weekly retrospective clinical audit of flagged vs. unflagged episodes and false-alarm rates.',
    },
    {
      metric: 'Clinician Time Saved',
      targetDefinition:
        'Reduction in daily minutes spent on manual vitals transcription and routine telephone calls to stable patients.',
      measurementMethod:
        'Pre-pilot vs. post-pilot workflow timing audits across virtual ward nursing shifts.',
    },
    {
      metric: 'Patient Adherence',
      targetDefinition:
        'Percentage of enrolled virtual ward days with valid wearable wear-time and completed daily symptom check-ins.',
      measurementMethod:
        'Automated telemetry completeness logs segmented by age group and supplied-kit status.',
    },
    {
      metric: 'Readmission Rate',
      targetDefinition:
        'Proportion of virtual ward patients experiencing unplanned 30-day emergency hospital readmission versus baseline cohorts.',
      measurementMethod:
        'Hospital EPR outcome tracking aligned with NHS England virtual ward reporting (NHS England, 2026).',
    },
    {
      metric: 'Patient & Staff Satisfaction',
      targetDefinition:
        'Reported confidence, comfort at home, ease of onboarding, and perceived clinical usefulness.',
      measurementMethod:
        'Accessible post-discharge patient/carer surveys (digital, paper, or phone) and brief staff feedback polls (World Health Organization, 2025).',
    },
  ] as SuccessKpi[],
  keyEvidence: {
    title: 'Key evidence',
    summary:
      'Staged implementation—combining integration, staff training, bounded piloting, and KPI evaluation—reflects evidence that organisational readiness drives successful digital maturity progression (Duncan et al., 2022; World Health Organization, 2025).',
    citationTag:
      'Sources: Duncan et al. (2022); NHS England (2026); World Health Organization (2025)',
  } as KeyEvidenceItem,
};
