import { KeyEvidenceItem } from '../types/carebridge';

/**
 * Section 2: The Problem & Business Case
 * Covers NHS bed pressures, virtual ward challenges, stakeholder importance, and commercial/operational business case.
 */
export const PROBLEM_DATA = {
  sectionNumber: '02',
  title: 'The Problem & Business Case',
  subtitle: 'Sustaining acute hospital capacity while delivering safe, cost-effective care at home.',
  problemStatement:
    'While NHS virtual wards expand acute care capacity outside physical hospital walls (NHS England, 2026a, 2026b), existing monitoring pathways frequently rely on fragmented patient-reported spreadsheets, manual telephone check-ins, and disconnected device portals. Without integrated physiological streams and automated triage prioritisation, community clinicians risk alert overload and delayed recognition of clinical deterioration.',
  paragraphs: [
    'Healthcare systems across the United Kingdom face sustained structural pressure driven by an ageing population, rising multi-morbidity, and seasonal surges in emergency admissions [CITATION NEEDED]. Acute hospital bed occupancy consistently operates near or above safe operational thresholds, delaying elective procedures and lengthening ambulance handover waits [CITATION NEEDED]. At the same time, patient experience evidence indicates that many individuals—particularly frail older adults and those recovering from acute respiratory or cardiac episodes—prefer treatment in familiar home surroundings when clinically safe [CITATION NEEDED]. Prolonged inpatient stays risk hospital-acquired infections, sleep disruption, and physical deconditioning.',
    'To address capacity and patient preference simultaneously, NHS England has scaled the national virtual ward programme, tracking virtual ward bed capacity, occupancy, and patients monitored at home across England (NHS England, 2026a, 2026b) [Insert exact June 2026 capacity and occupancy figures from NHS England, 2026b]. However, rapid expansion has exposed persistent operational bottlenecks: fragmented data integration across Electronic Patient Records (EPRs), unsustainable manual nursing workload, and inconsistent patient engagement [CITATION NEEDED]. Overcoming these barriers reflects global digital health priorities for people-centred remote monitoring and interoperable virtual care (World Health Organization, 2025a, 2025b).',
  ],
  businessCase: {
    heading: 'Business Case: Commercial & Operational Rationale',
    whoItIsFor:
      'Commissioned for NHS Integrated Care Boards (ICBs), acute hospital trusts, and community virtual ward teams managing 20–100+ remote beds across respiratory, frailty, and heart-failure pathways (NHS England, 2026a).',
    costOfProblem:
      'Every avoidable acute inpatient bed-day and emergency readmission carries substantial NHS trust expenditure alongside opportunity costs from cancelled elective surgery [CITATION NEEDED]. Simultaneously, manual telephone check-ins consume senior community nursing hours that could be redirected to higher-acuity home visits.',
    expectedBenefits:
      'By automating passive vital capture and ranking caseloads by deterioration risk, CareBridge aims to reduce clinician administrative time per patient, enable earlier home-based intervention, and support higher virtual ward bed-to-nurse ratios safely without sacrificing clinical oversight.',
    roiMechanism:
      'Operates on a trust-wide reusable hardware kit + per-bed SaaS subscription model rather than single-use electronics, aligning procurement costs directly with avoided acute bed-days and measurable workforce time savings [CITATION NEEDED].',
  },
  stakeholderImportance: [
    {
      stakeholder: 'For Patients & Carers',
      impact:
        'Preserves autonomy, family contact, and mobility at home without forcing users to manage complex clinical spreadsheets (World Health Organization, 2025b).',
    },
    {
      stakeholder: 'For Community & Ward Clinicians',
      impact:
        'Replaces repetitive manual telephone chases and portal-switching with one prioritised, EPR-integrated clinical trend view.',
    },
    {
      stakeholder: 'For NHS Trusts & ICBs',
      impact:
        'Protects acute inpatient capacity for surgical and emergency care while improving operational efficiency across virtual wards (NHS England, 2026a, 2026b).',
    },
  ],
  keyEvidence: {
    title: 'Key Evidence',
    summary:
      'NHS England virtual ward statistics and the June 2026 capacity and occupancy dataset provide the national baseline for home-monitored patients (NHS England, 2026a, 2026b), while WHO guidance confirms that integrated remote monitoring improves care continuity only when embedded in clinical workflows (World Health Organization, 2025a, 2025b). Trust-specific bed-day cost figures remain flagged for local audit insertion [CITATION NEEDED].',
    citationTag:
      'Sources: NHS England (2026a, 2026b); World Health Organization (2025a, 2025b); [CITATION NEEDED]',
  } as KeyEvidenceItem,
};
