import { KeyEvidenceItem } from '../types/carebridge';

/**
 * Section 9: Conclusion & Future Development
 */
export interface FutureFeature {
  title: string;
  description: string;
}

export const CONCLUSION_DATA = {
  sectionNumber: '09',
  title: 'Conclusion & Future Development',
  subtitle: 'Synthesising clinical need, responsible AI triage, and the next horizon for NHS home-based care.',
  paragraphs: [
    'Rising acute hospital demand and an ageing UK population have made safe alternatives to prolonged inpatient admission an operational imperative [CITATION NEEDED]. While NHS virtual wards have expanded national home-care capacity (NHS England, 2026a, 2026b), many current implementations remain constrained at Stage 2 or Stage 3 maturity—dependent on manual phone updates and fragmented vendor portals that strain community staff.',
    'CareBridge addresses this gap by combining passive continuous wearable telemetry, contextual patient symptom reporting, HL7 FHIR cloud integration, and explainable AI risk triage in one unified workflow. Guided by Krasuska et al.’s (2022) hospital digital maturity framework and WHO digital transformation priorities (World Health Organization, 2025a, 2025b), this architecture advances virtual wards toward Stage 4 (Intelligent) care while safeguarding clinician oversight, GDPR privacy, and digital inclusion through a phased 12-month implementation roadmap and measurable KPIs.',
    'Looking ahead, the future of NHS care will increasingly centre on seamless, person-centred home ecosystems—where hospital-grade monitoring adapts quietly around patients’ daily lives and supports proactive, dignified recovery outside crowded acute wards (World Health Organization, 2025b).',
  ],
  futureDevelopmentHeading: 'Future Development Roadmap (Post-Pilot Horizon)',
  futureFeatures: [
    {
      title: 'Multilingual Patient Companion Support',
      description:
        'Co-designed symptom check-ins and audio prompts across major UK community languages to reduce language barriers further.',
    },
    {
      title: 'Deeper Cross-System NHS Integration',
      description:
        'Bidirectional record sharing across GP practices, NHS 111, ambulance services, and social care to enable Stage 5 Transformative continuity.',
    },
    {
      title: 'Dedicated Family & Carer Portal Access',
      description:
        'Consent-controlled carer views offering gentle hydration/medication prompts and transparent escalation updates.',
    },
    {
      title: 'Predictive Deterioration Modelling',
      description:
        'Longitudinal personalised risk forecasting capable of spotting multi-day recovery plateaus or relapse risk earlier with clinician sign-off [CITATION NEEDED].',
    },
  ] as FutureFeature[],
  keyEvidence: {
    title: 'Key Evidence',
    summary:
      'Combining NHS England virtual ward strategy (NHS England, 2026a, 2026b), Krasuska et al.’s (2022) digital maturity dimensions, and WHO global digital health guidance (World Health Organization, 2025a, 2025b) demonstrates that interoperable, human-centred home monitoring offers a sustainable path for future NHS resilience.',
    citationTag:
      'Sources: Krasuska et al. (2022); NHS England (2026a, 2026b); World Health Organization (2025a, 2025b)',
  } as KeyEvidenceItem,
};
