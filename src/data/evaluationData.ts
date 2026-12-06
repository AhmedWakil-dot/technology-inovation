import { KeyEvidenceItem } from '../types/carebridge';

/**
 * Section 5: Impact and Evaluation
 * Benefits, risks & mitigations table, digital exclusion, GDPR, alert fatigue,
 * algorithmic bias, interoperability, clinical oversight, and responsible innovation.
 */
export interface EvaluationMatrixRow {
  domain: string;
  benefit: string;
  riskOrChallenge: string;
  mitigationStrategy: string;
}

export const EVALUATION_DATA = {
  sectionNumber: '05',
  title: 'Impact and Evaluation',
  subtitle:
    'Balanced appraisal of expected benefits, responsible-technology risks, phased implementation roadmap, and measurable KPIs.',
  benefits: [
    {
      title: 'Earlier Detection of Clinical Deterioration',
      detail:
        'Continuous multi-parameter monitoring helps highlight subtle upward or downward physiological trends between scheduled clinician check-ins.',
    },
    {
      title: 'Protected Acute Hospital Capacity',
      detail:
        'Supports safe home-based recovery as part of the national NHS virtual ward strategy, preserving inpatient beds for acute emergencies (NHS England, 2026).',
    },
    {
      title: 'Improved Patient Experience & Autonomy',
      detail:
        'Passive wearable/IoT sensing lowers daily manual logging burden and supports recovery in familiar surroundings (World Health Organization, 2025).',
    },
    {
      title: 'Better Use of Clinical Time',
      detail:
        'Risk-ordered caseloads allow virtual ward nurses to prioritise higher-risk patients first rather than spending shifts telephoning stable cohorts.',
    },
  ],
  limitationsAndRisks: [
    {
      title: 'Clinical Oversight (What AI Cannot Do)',
      detail:
        'AI triage detects statistical deviations—not clinical causation. It cannot perform physical examinations, read complex social circumstances at home, or replace registered clinician judgement. Human clinical oversight remains mandatory on every escalation (World Health Organization, 2025).',
    },
    {
      title: 'Alert Fatigue & Missed Deterioration',
      detail:
        'Poor sensor placement, movement artefacts, or overly sensitive thresholds can generate frequent false-positive alarms—driving clinician alert fatigue—while device downtime risks missed deterioration if staff over-rely on automation.',
    },
    {
      title: 'Interoperability & Legacy NHS IT',
      detail:
        'Integrating bidirectional API streams across varied hospital Electronic Patient Record systems requires sustained IT engineering, standards compliance, and change management (Duncan et al., 2022).',
    },
    {
      title: 'Algorithmic & Sensor Bias',
      detail:
        'Wearable optical sensors (such as SpO₂ pulse oximetry) and AI models trained on unrepresentative cohorts can perform unequally across skin tones, ages, or co-morbidities.',
    },
  ],
  dataPrivacyAndEthics: {
    heading: 'Ethical, Legal & Responsible Innovation Themes',
    items: [
      {
        title: 'Data Privacy & UK GDPR Compliance',
        detail:
          'CareBridge applies data minimisation, explicit informed patient consent, UK-hosted encrypted cloud storage, role-based access control, and clear retention limits under UK GDPR principles (World Health Organization, 2025).',
      },
      {
        title: 'Alert Fatigue Mitigation',
        detail:
          'Replaces noisy single-point thresholds with sustained multi-parameter trend scoring tuned to each patient’s personal baseline, paired with sensor wear-quality indicators.',
      },
      {
        title: 'Algorithmic Bias & Explainability',
        detail:
          'Requires validation across diverse demographic and skin-tone groups, ongoing subgroup accuracy audits, and explainable alert summaries showing clinicians exactly which vital shifts caused a flag (World Health Organization, 2025).',
      },
      {
        title: 'Accountability & Responsible Governance',
        detail:
          'Operates strictly as clinical decision support—not an autonomous agent. Clinical responsibility stays with the NHS multidisciplinary team, supported by complete raw-data audit trails and formal safety governance.',
      },
    ],
  },
  digitalExclusion: {
    heading: 'Addressing Digital Exclusion & Health Inequalities',
    intro:
      'Virtual wards frequently serve older adults or patients facing economic, connectivity, or language barriers. Without inclusive design, remote monitoring risks widening health inequalities (World Health Organization, 2025). CareBridge embeds four practical safeguards:',
    strategies: [
      {
        barrier: 'No Personal Smartphone',
        solution:
          'NHS Trust-supplied, pre-paired monitoring kits include a locked-down companion tablet ready out of the box with zero app-store setup.',
      },
      {
        barrier: 'Poor Home Internet Access',
        solution:
          'Supplied kits use multi-network cellular SIM connectivity alongside local offline wearable buffering for rural or shielded homes.',
      },
      {
        barrier: 'Language & Literacy Barriers',
        solution:
          'Large-text, pictorial symptom prompts paired with accessible plain-English copy and planned multilingual options.',
      },
      {
        barrier: 'Low Digital Confidence',
        solution:
          'Passive wrist sensing requires no daily typing, backed by carer proxy support and a non-digital telephone check-in fallback.',
      },
    ],
  },
  comparisonMatrix: [
    {
      domain: 'Clinical Oversight & AI Safety',
      benefit: 'Earlier visibility of multi-parameter deterioration trends.',
      riskOrChallenge: 'Over-reliance on AI scores or missed atypical symptoms.',
      mitigationStrategy:
        'Human-in-the-loop governance, explainable alert rationale, and mandatory clinician sign-off (World Health Organization, 2025).',
    },
    {
      domain: 'Alert Fatigue',
      benefit: 'Prioritised caseload queue saves routine screening time.',
      riskOrChallenge: 'False positives from loose straps or motion artefacts.',
      mitigationStrategy:
        'Personalised baselines, sustained-trend windows, wear-quality indicators, and post-pilot threshold calibration.',
    },
    {
      domain: 'Data Privacy & UK GDPR',
      benefit: 'Auditable, encrypted longitudinal patient observations.',
      riskOrChallenge: 'Unauthorised access, data breach, or lost home hardware.',
      mitigationStrategy:
        'Data minimisation, end-to-end encryption, role-based access, DPIA, and remote-wipe capability.',
    },
    {
      domain: 'Algorithmic & Sensor Bias',
      benefit: 'Consistent monitoring standards across enrolled cohorts.',
      riskOrChallenge: 'Unequal sensor or model accuracy across diverse populations.',
      mitigationStrategy:
        'Representative calibration testing, subgroup performance audits, and symptom-linked clinical review.',
    },
    {
      domain: 'Digital Exclusion',
      benefit: 'Extends hospital-level recovery to homebound patients.',
      riskOrChallenge: 'Excludes people without smartphones, Wi-Fi, or digital confidence.',
      mitigationStrategy:
        'Pre-paired cellular loan kits, carer proxy mode, large-text visuals, and telephone fallback (World Health Organization, 2025).',
    },
    {
      domain: 'Interoperability',
      benefit: 'Eliminates duplicate entry across acute and primary care.',
      riskOrChallenge: 'Legacy hospital EPR silos and vendor lock-in (Duncan et al., 2022).',
      mitigationStrategy:
        'Open HL7 FHIR API architecture tested in sandbox before live pilot deployment.',
    },
  ] as EvaluationMatrixRow[],
  keyEvidence: {
    title: 'Key evidence',
    summary:
      'Responsible innovation requires balancing clinical gains against privacy, equity, and human oversight. The World Health Organization (2025) highlights ethics, inclusivity, and data protection as foundational pillars of digital health, while Duncan et al. (2022) emphasise governance and interoperability as decisive predictors of hospital digital maturity.',
    citationTag:
      'Sources: Duncan et al. (2022); NHS England (2026); World Health Organization (2025)',
  } as KeyEvidenceItem,
};
