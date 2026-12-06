import { KeyEvidenceItem } from '../types/carebridge';

/**
 * Section 1: Introduction (Problem Statement, NHS Placeholders, Business Case & Why It Matters)
 */
export const PROBLEM_DATA = {
  sectionNumber: '01',
  title: 'Introduction',
  subtitle:
    'Addressing NHS hospital capacity pressure through safe, AI-assisted remote patient monitoring at home.',
  problemStatement:
    'NHS acute hospitals face sustained capacity pressure and high bed occupancy. While NHS virtual wards allow clinically suitable patients to receive acute-level care at home (NHS England, 2026), existing monitoring pathways frequently depend on manual telephone check-ins, paper observation logs, and disconnected device portals. Without seamless data integration and AI-assisted triage prioritisation, community clinicians risk alert fatigue, administrative overload, and delayed recognition of clinical deterioration.',
  statPlaceholders: [
    {
      figure: '[INSERT NHS FIGURE]',
      label: 'Virtual ward beds available',
      sourceHint: 'Source: NHS England (2026) monthly capacity file',
    },
    {
      figure: '[INSERT NHS FIGURE %]',
      label: 'National virtual ward occupancy',
      sourceHint: 'Source: NHS England (2026) monthly occupancy file',
    },
    {
      figure: '[INSERT NHS FIGURE]',
      label: 'Patients monitored per month',
      sourceHint: 'Source: NHS England (2026) statistical release',
    },
  ],
  paragraphs: [
    'Healthcare systems in the United Kingdom face growing demand driven by an ageing population, rising multi-morbidity, and seasonal surges in emergency admissions. High acute bed occupancy strains emergency departments and delays planned care, even though many recovering patients can be safely supported in familiar home environments—reducing risks such as hospital-acquired infection and physical deconditioning.',
    'To expand acute care beyond physical hospital walls, NHS England publishes official statistics tracking virtual ward capacity, occupancy, and patients cared for at home across England (NHS England, 2026). As of [INSERT MONTH/YEAR], national virtual ward capacity stood at [INSERT NHS FIGURE] beds with [INSERT NHS FIGURE %] occupancy (NHS England, 2026). Yet expanding bed numbers alone does not guarantee sustainable digital transformation. Aligning technology with people, processes, governance, and interoperability is essential to realise the World Health Organization’s vision of accessible, people-centred virtual care (Duncan et al., 2022; World Health Organization, 2025).',
  ],
  businessCase: {
    heading: 'Business Case & Commercial Rationale',
    whoItIsFor:
      'Commissioned for NHS Integrated Care Boards (ICBs), acute hospital trusts, and community virtual ward hubs managing respiratory, frailty, and heart-failure pathways (NHS England, 2026).',
    costOfProblem:
      'Avoidable acute inpatient bed-days, emergency readmissions, and repetitive manual nursing administration create substantial financial and workforce pressure [INSERT TRUST BED-DAY COST].',
    expectedBenefits:
      'Automating passive vital capture and ranking caseloads by risk profile aims to reduce manual transcription and routine check-in calls to stable patients, helping teams safely sustain higher virtual ward occupancy.',
    roiMechanism:
      'Designed around reusable trust-owned wearable kits paired with a per-virtual-bed software subscription—linking expenditure to safe home-recovery capacity and staff time reclaimed (World Health Organization, 2025).',
  },
  stakeholderImportance: [
    {
      stakeholder: 'For Patients',
      impact:
        'Preserves independence, dignity, and recovery in familiar surroundings without forcing patients to complete complex manual spreadsheets or attend avoidable hospital appointments (World Health Organization, 2025).',
    },
    {
      stakeholder: 'For Clinicians',
      impact:
        'Replaces repetitive phone calls to stable patients and portal-switching with a single, prioritised triage queue embedded inside existing clinical workflows (Duncan et al., 2022).',
    },
    {
      stakeholder: 'For the NHS',
      impact:
        'Protects acute inpatient beds for emergency and surgical cases while supporting scalable, auditable virtual ward delivery across Integrated Care Systems (NHS England, 2026).',
    },
  ],
  keyEvidence: {
    title: 'Key Evidence',
    summary:
      'Official NHS England reporting confirms that virtual wards are a core national mechanism for delivering hospital-level care at home (NHS England, 2026). Both the World Health Organization (2025) and Duncan et al. (2022) emphasise that digital health succeeds only when interoperable infrastructure is aligned with clinical workflow redesign, workforce skills, and governance.',
    citationTag:
      'Sources: Duncan et al. (2022); NHS England (2026); World Health Organization (2025)',
  } as KeyEvidenceItem,
};
