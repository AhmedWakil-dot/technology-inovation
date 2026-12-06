import { KeyEvidenceItem } from '../types/carebridge';

/**
 * Section 6: Conclusion
 * Concise summary of problem, solution, technology, maturity, and impact,
 * plus brief future-development-only mention of 4 emerging technologies.
 */
export interface FutureFeature {
  title: string;
  tag: string;
  description: string;
}

export const CONCLUSION_DATA = {
  sectionNumber: '06',
  title: 'Conclusion',
  subtitle:
    'Synthesising the clinical problem, AI-assisted solution, maturity progression, responsible innovation, and future horizons.',
  summaryPoints: [
    {
      label: 'Problem',
      text: 'Sustained NHS hospital capacity pressure demands safe alternatives to prolonged inpatient stays, yet many virtual wards rely on manual check-ins and fragmented portals (NHS England, 2026).',
    },
    {
      label: 'Solution',
      text: 'CareBridge delivers an accessible, end-to-end remote monitoring platform connecting patients recovering at home directly with NHS virtual ward teams.',
    },
    {
      label: 'Technology',
      text: 'Combines AI-assisted triage and digital transformation with passive wearable/IoT sensing, a plain-English patient app, secure cloud APIs, and mandatory human clinical oversight (World Health Organization, 2025).',
    },
    {
      label: 'Digital Maturity',
      text: 'Advances typical NHS virtual wards from Level 2 ("E"-Engagement) toward Level 3 (Integral) EPR integration and Level 4 (The Future) predictive, personalised care (Duncan et al., 2022).',
    },
    {
      label: 'Impact & Governance',
      text: 'Supports earlier escalation and clinician time savings while actively mitigating digital exclusion, alert fatigue, algorithmic bias, and UK GDPR risks through a phased 12-month rollout.',
    },
  ],
  paragraphs: [
    'Rising demand on acute NHS beds makes scaling safe, effective virtual wards an urgent operational priority (NHS England, 2026). CareBridge demonstrates how combining passive wearable/IoT sensing with explainable, AI-assisted clinical triage can transform home monitoring from disconnected digital form-filling into a unified, proactive care pathway.',
    'Crucially, true technology innovation in healthcare is socio-technical rather than purely technical (Duncan et al., 2022). By embedding open interoperability, accessible design for digitally excluded patients, UK GDPR safeguards, and unambiguous clinician-in-the-loop accountability, CareBridge reflects the World Health Organization’s (2025) vision for trustworthy, equitable digital health.',
  ],
  futureDevelopmentHeading: 'Future Development Only (Emerging Technologies)',
  futureDevelopmentNote:
    'The following technologies are outside the core CareBridge pilot scope and are noted briefly as potential long-term research avenues once core Level 3–4 virtual ward workflows are validated:',
  futureFeatures: [
    {
      title: 'Location-Based Services',
      tag: 'Fall Alerts',
      description:
        'Optional consent-based geolocation paired with accelerometer detection to guide rapid community response following an acute home or outdoor fall.',
    },
    {
      title: 'Blockchain',
      tag: 'Consent Audit Trail',
      description:
        'Tamper-evident distributed logging for recording granular patient consent changes across acute, primary, and social-care organisations.',
    },
    {
      title: 'Mixed Reality',
      tag: 'AR Device Setup',
      description:
        'Augmented reality overlays on a smartphone or tablet camera to guide patients and carers step-by-step through accurate wearable placement.',
    },
    {
      title: '3D Printing',
      tag: 'Custom Wearable Casings',
      description:
        'Lightweight, hypoallergenic, patient-specific strap mounts and housings designed for frail skin, arthritis, or accessibility needs.',
    },
  ] as FutureFeature[],
  keyEvidence: {
    title: 'Key evidence',
    summary:
      'Aligning NHS virtual ward priorities (NHS England, 2026) with Duncan et al.’s (2022) hospital digital maturity framework and the World Health Organization’s (2025) global digital health strategy confirms that interoperable, human-centred AI triage provides a credible route toward sustainable home-based care.',
    citationTag:
      'Sources: Duncan et al. (2022); NHS England (2026); World Health Organization (2025)',
  } as KeyEvidenceItem,
};
