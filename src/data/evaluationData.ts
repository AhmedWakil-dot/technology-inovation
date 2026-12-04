import { EvaluationMatrixRow, KeyEvidenceItem } from '../types/carebridge';

/**
 * Section 7: Limitations, Risks, Ethics & Digital Exclusion
 * Balanced critical appraisal: benefits vs limitations/risks, AI boundaries, GDPR/ethics, and digital inclusion.
 */
export const EVALUATION_DATA = {
  sectionNumber: '07',
  title: 'Limitations, Risks & Responsible Innovation',
  subtitle:
    'Critical appraisal of clinical benefits alongside AI limitations, privacy governance, accountability, and digital exclusion.',
  benefits: [
    {
      title: 'Earlier Detection of Clinical Deterioration',
      detail:
        'Continuous multi-parameter monitoring reveals subtle physiological shifts—such as rising respiratory rate paired with falling SpO₂—hours before scheduled phone check-ins (World Health Organization, 2025b) [CITATION NEEDED].',
    },
    {
      title: 'Reduced Avoidable Hospital Admissions',
      detail:
        'Timely home-based interventions preserve acute inpatient capacity across NHS England virtual wards (NHS England, 2026a, 2026b).',
    },
    {
      title: 'Improved Patient Experience & Autonomy',
      detail:
        'Passive sensing minimises manual logging burden and supports recovery in familiar surroundings [CITATION NEEDED].',
    },
    {
      title: 'More Effective Use of Clinical Time',
      detail:
        'Risk-ordered caseloads allow community nurses to prioritise unstable patients rather than calling stable cohorts daily (World Health Organization, 2025a) [CITATION NEEDED].',
    },
  ],
  limitationsAndRisks: [
    {
      title: 'What AI Cannot Do (Need for Clinician Oversight)',
      detail:
        'AI triage cannot perform physical examinations, understand complex psychosocial contexts, or assume legal diagnostic responsibility. Statistical models detect pattern deviations—not clinical causation—making registered clinician oversight mandatory on every escalation.',
    },
    {
      title: 'False Alerts & Missed Deterioration Risks',
      detail:
        'Loose strap placement, cold peripheral extremities, or movement artefacts can trigger false-positive alarms (driving clinician alert fatigue), while atypical symptom presentations or sensor downtime risk missed deterioration if teams over-rely on automation [CITATION NEEDED].',
    },
    {
      title: 'Interoperability & Legacy NHS IT Friction',
      detail:
        'Connecting bidirectional HL7 FHIR streams across heterogeneous trust EPR systems requires sustained IT engineering and information governance alignment (Krasuska et al., 2022).',
    },
    {
      title: 'Evolving Clinical Trial Evidence Base',
      detail:
        'While NHS virtual ward capacity continues to scale (NHS England, 2026a, 2026b), large-scale UK randomised evaluations of AI-assisted remote triage remain ongoing [CITATION NEEDED].',
    },
  ],
  dataPrivacyAndEthics: {
    heading: 'Data, Privacy, Ethics & Alert Accountability',
    items: [
      {
        title: 'UK GDPR, Consent & Data Minimisation',
        detail:
          'CareBridge collects only clinically necessary physiological and symptom streams under explicit informed patient consent, stored in UK-hosted encrypted cloud infrastructure with strict role-based access.',
      },
      {
        title: 'Security & Device Integrity',
        detail:
          'End-to-end TLS encryption, mutual device authentication, and automated remote wipe protocols protect patient telemetry against interception or lost hardware risks (World Health Organization, 2025b).',
      },
      {
        title: 'Algorithmic Bias Mitigation',
        detail:
          'Optical PPG sensors and triage thresholds can perform unevenly across diverse skin tones or comorbidities [CITATION NEEDED]; CareBridge mandates multi-demographic validation and ongoing equity auditing.',
      },
      {
        title: 'Accountability for Incorrect Alerts',
        detail:
          'CareBridge is governed strictly as a Class IIa-style clinical decision-support aid (rather than an autonomous decision-maker). Clinical responsibility remains with the virtual ward team, backed by auditable raw trend logs and MHRA/DCB0129 clinical safety documentation so erroneous or missed alerts are traceable and reviewable.',
      },
    ],
  },
  digitalExclusion: {
    heading: 'Addressing Digital Exclusion & Health Inequalities',
    intro:
      'Virtual wards often serve older, multimorbid, or socio-economically disadvantaged cohorts who face the highest barriers to digital healthcare (World Health Organization, 2025b). CareBridge prevents digital exclusion through four built-in safeguards:',
    strategies: [
      {
        barrier: 'No Personal Smartphone',
        solution:
          'Trust-supplied, pre-paired monitoring kits include a locked-down companion tablet ready out of the box with zero app-store setup.',
      },
      {
        barrier: 'Poor Home Internet Access',
        solution:
          'Kits include multi-network roaming cellular SIM connectivity plus 72-hour local wearable memory buffering for rural or shielded homes.',
      },
      {
        barrier: 'Limited English Proficiency',
        solution:
          'Pictorial symptom prompts paired with planned multilingual app packs and NHS interpreter-linked video consultations.',
      },
      {
        barrier: 'Low Digital Confidence or Cognitive Need',
        solution:
          'Passive wrist sensing requires zero daily typing, supported by optional carer proxy logins and a seamless telephone check-in fallback.',
      },
    ],
  },
  comparisonMatrix: [
    {
      domain: 'AI Decision Support & Safety',
      benefit: 'Earlier trend detection across 24-hour home recovery.',
      riskOrChallenge: 'False alerts causing fatigue, or missed deterioration if sensor slips.',
      mitigationStrategy:
        'Personalised baselines, wear-quality indicators, and mandatory clinician sign-off.',
    },
    {
      domain: 'Digital Equity & Inclusion',
      benefit: 'Extends hospital-level recovery to underserved or frail homebound patients.',
      riskOrChallenge: 'Excludes patients lacking Wi-Fi, smartphones, or English fluency.',
      mitigationStrategy:
        'Pre-paired cellular kits, carer proxy mode, visual UI, and non-digital telephone fallback.',
    },
    {
      domain: 'Privacy, GDPR & Accountability',
      benefit: 'Unified longitudinal vitals integrated cleanly into NHS care records.',
      riskOrChallenge: 'Cybersecurity exposure, algorithmic bias, and alert-error liability.',
      mitigationStrategy:
        'UK GDPR minimisation, encryption, bias audits, and transparent human-in-the-loop logs.',
    },
    {
      domain: 'Workforce & Interoperability',
      benefit: 'Saves nurse call time and reduces duplicate data entry.',
      riskOrChallenge: 'Legacy EPR friction and staff resistance to extra portals (Krasuska et al., 2022).',
      mitigationStrategy:
        'HL7 FHIR workflow embedding and co-designed phased pilot training.',
    },
  ] as EvaluationMatrixRow[],
  keyEvidence: {
    title: 'Key Evidence',
    summary:
      'Krasuska et al. (2022) show that digital maturity hinges on governance, interoperability, and workforce trust alongside technical tools, while WHO guidance emphasises equitable access, data protection, and human oversight in AI-supported virtual care (World Health Organization, 2025a, 2025b).',
    citationTag:
      'Sources: Krasuska et al. (2022); NHS England (2026a, 2026b); World Health Organization (2025a, 2025b); [CITATION NEEDED]',
  } as KeyEvidenceItem,
};
