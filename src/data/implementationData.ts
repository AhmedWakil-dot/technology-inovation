import { KeyEvidenceItem } from '../types/carebridge';

/**
 * Implementation Roadmap (6–12 Months) & Measurable Success KPIs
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
  sectionNumber: '08',
  title: 'Implementation Roadmap & Success Measures',
  subtitle:
    'A phased 6–12 month NHS rollout strategy backed by measurable clinical, operational, and security KPIs.',
  roadmapIntro:
    'Introducing AI-assisted remote monitoring into an NHS trust requires structured organisational change management alongside technical deployment (Krasuska et al., 2022). CareBridge follows a disciplined 12-month phased rollout designed to validate clinical safety before trust-wide scaling.',
  roadmapPhases: [
    {
      phase: 'Phase 01',
      timeframe: 'Months 1–2',
      title: 'Co-Design & Technical Integration Testing',
      objectives: [
        'Configure HL7 FHIR API sandboxes with Trust IT teams and complete Data Protection Impact Assessment (DPIA).',
        'Co-design alert thresholds and plain-language app screens with virtual ward nurses and patient representatives.',
      ],
      deliverable: 'Signed-off clinical safety case (DCB0129/DCB0160 aligned) & EPR test connection.',
    },
    {
      phase: 'Phase 02',
      timeframe: 'Months 3–4',
      title: 'Staff Training & Pathway Readiness',
      objectives: [
        'Deliver hands-on simulation workshops for virtual ward nurses, consultants, and community onboarding technicians.',
        'Establish device logistics, battery charging, and infection-control sterilisation workflows for reusable kits.',
      ],
      deliverable: 'Trained clinical champion cohort & standard operating procedures (SOPs).',
    },
    {
      phase: 'Phase 03',
      timeframe: 'Months 5–7',
      title: 'Bounded Clinical Pilot (Single Pathway)',
      objectives: [
        'Launch live pilot on one high-volume respiratory or frailty virtual ward pathway with parallel safety auditing.',
        'Monitor false-alert rates and patient onboarding completion across digitally confident and assisted cohorts.',
      ],
      deliverable: '90-day pilot safety, usability, and alert-precision audit report.',
    },
    {
      phase: 'Phase 04',
      timeframe: 'Months 8–9',
      title: 'Independent Evaluation & Calibration',
      objectives: [
        'Review clinical outcomes, clinician time saved, and patient feedback; recalibrate AI triage sensitivity to eliminate alert fatigue.',
        'Verify equitable participation across older adults, non-smartphone users, and diverse skin-tone cohorts.',
      ],
      deliverable: 'Calibrated governance sign-off from Trust CCIO and Medical Director.',
    },
    {
      phase: 'Phase 05',
      timeframe: 'Months 10–12',
      title: 'Multi-Pathway Scale-Up',
      objectives: [
        'Expand across heart failure and post-operative step-down virtual wards with integrated GP discharge summaries.',
        'Align automated monthly capacity reporting with NHS England virtual ward returns (NHS England, 2026a, 2026b).',
      ],
      deliverable: 'Full operational virtual ward deployment across the Integrated Care System.',
    },
  ] as RoadmapPhase[],
  kpisHeading: 'Success Measures & Evaluation KPIs',
  kpisIntro:
    'Every KPI below defines how CareBridge performance should be evaluated during pilot and scale-up phases. Specific numeric targets must be calibrated against local NHS Trust baseline audits [CITATION NEEDED].',
  kpis: [
    {
      metric: 'Alert Accuracy & Precision',
      targetDefinition:
        'Positive predictive value and sensitivity of AI escalation flags compared against clinician-confirmed deterioration events.',
      measurementMethod:
        'Weekly retrospective audit of flagged vs. unflagged clinical escalations [CITATION NEEDED].',
    },
    {
      metric: 'Time Saved per Clinician',
      targetDefinition:
        'Reduction in daily minutes spent on manual vitals transcription and routine stable-patient telephone check-ins.',
      measurementMethod:
        'Time-motion workflow sampling before pilot (Month 2) vs. post-deployment (Month 8).',
    },
    {
      metric: 'Patient Adherence Rate',
      targetDefinition:
        'Percentage of enrolled days with valid continuous wearable wear-time and completed daily symptom check-ins.',
      measurementMethod:
        'Automated telemetry completeness logs segmented by age and assisted-kit cohort.',
    },
    {
      metric: '30-Day Unplanned Readmission Rate',
      targetDefinition:
        'Proportion of virtual ward patients requiring unplanned emergency hospital readmission compared to baseline pathway data.',
      measurementMethod:
        'Trust EPR outcome linkage bench-marked against historical NHS England virtual ward reports (NHS England, 2026b).',
    },
    {
      metric: 'Patient & Carer Satisfaction',
      targetDefinition:
        'Reported sense of safety, comfort at home, and ease of device onboarding using validated NHS Friends and Family / survey scores.',
      measurementMethod:
        'Post-discharge accessible questionnaire (digital, paper, or telephone options).',
    },
    {
      metric: 'Data-Security & Privacy Incidents',
      targetDefinition:
        'Zero unauthorised data disclosures, unresolved access breaches, or unencrypted payload transmission events.',
      measurementMethod:
        'Continuous SIEM security logging and quarterly Trust Information Governance audit (World Health Organization, 2025b).',
    },
  ] as SuccessKpi[],
  keyEvidence: {
    title: 'Key Evidence',
    summary:
      'Krasuska et al. (2022) highlight that staged change management, workforce training, and rigorous governance evaluation distinguish high-performing digital hospitals from failed technology pilots. Measuring both clinical safety and data-security incidents aligns directly with WHO virtual care implementation standards (World Health Organization, 2025b).',
    citationTag: 'Sources: Krasuska et al. (2022); NHS England (2026a, 2026b); World Health Organization (2025b); [CITATION NEEDED]',
  } as KeyEvidenceItem,
};
