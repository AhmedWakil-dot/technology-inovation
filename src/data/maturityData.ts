import { KeyEvidenceItem, MaturityStage } from '../types/carebridge';

/**
 * Section 4: Digital Maturity Model
 * Customised healthcare adaptation of the 5-level Digital Business Maturity Model:
 * Level 0 Non-digital -> Level 1 Presence -> Level 2 "E"-Engagement -> Level 3 Integral -> Level 4 The Future
 * Informed by Duncan et al. (2022) hospital digital maturity dimensions.
 */
export const MATURITY_DATA = {
  sectionNumber: '04',
  title: 'Digital Maturity Model',
  subtitle:
    'A customised healthcare adaptation of the five-level Digital Business Maturity Model for remote patient monitoring.',
  intro:
    'Evaluating digital transformation requires examining an organisation’s socio-technical readiness—not merely buying sensors. Drawing on the systematic hospital maturity dimensions synthesised by Duncan et al. (2022) (such as IT capability, interoperability, governance, workforce skills, patient-centred care, and analytics), the table and interactive ladder below adapt the five-level Digital Business Maturity Model specifically to NHS remote patient monitoring and virtual wards.',
  stages: [
    {
      stage: 0,
      name: 'Non-digital',
      genericBaseline: 'Paper records, manual workflows',
      shortDescription:
        'Entirely manual home observation workflows with no connected devices or shared digital systems.',
      technicalMarker:
        'Paper observation diaries, standard home thermometers or standalone blood pressure cuffs, landline telephones, and handwritten ward notes.',
      strategicFocus:
        'Basic post-discharge safety through ad-hoc manual contact; no digital strategy or structured remote data capture.',
      healthcareExample:
        'A patient discharged home writes daily temperature and pulse readings in a paper booklet and reads them aloud when a community nurse phones once a day.',
    },
    {
      stage: 1,
      name: 'Presence',
      genericBaseline: 'Static website, one-way communication',
      shortDescription:
        'One-way digital information provision without interactive home monitoring or remote data collection.',
      technicalMarker:
        'Static NHS Trust web pages, downloadable PDF recovery leaflets, generic symptom red-flag sheets, and one-way SMS appointment reminders.',
      strategicFocus:
        'Public information visibility and reducing basic inbound administrative enquiries rather than redesigning clinical pathways.',
      healthcareExample:
        'An NHS Trust hosts a static webpage explaining what a virtual ward is and offering downloadable PDF advice sheets on inhaler technique and when to call NHS 111.',
    },
    {
      stage: 2,
      name: '"E"-Engagement',
      genericBaseline: 'E-commerce/automation, process substitution',
      highlightTag: 'Common Current Baseline',
      shortDescription:
        'Digital substitution of paper forms using basic home devices and standalone vendor portals.',
      technicalMarker:
        'Basic Bluetooth or manual-entry consumer devices, online symptom questionnaires, and separate vendor-hosted dashboards outside the hospital record.',
      strategicFocus:
        'Process substitution—replacing paper logs and some routine telephone calls with digital submission while keeping underlying clinical workflows fragmented.',
      healthcareExample:
        'A patient uploads daily finger-clip oximeter readings into a third-party app; nurses log into a separate web portal and manually copy values into hospital notes.',
    },
    {
      stage: 3,
      name: 'Integral',
      genericBaseline: 'Seamless data integration, APIs, data-driven decisions',
      highlightTag: 'CareBridge Core Foundation',
      shortDescription:
        'Seamless API-driven data integration linking continuous home monitoring straight into Electronic Patient Records (EPRs).',
      technicalMarker:
        'Open interoperability standards (e.g., HL7 FHIR APIs), passive IoT/wearable telemetry streams, UK-hosted encrypted cloud storage, and bidirectional EPR synchronisation (Duncan et al., 2022).',
      strategicFocus:
        'Connected, data-driven clinical decisions, unified governance, role-based access control, and elimination of duplicate administrative entry.',
      healthcareExample:
        'CareBridge streams patient vitals and daily symptom responses directly into the NHS hospital EPR dashboard, giving nurses, consultants, and GPs one auditable clinical view (Duncan et al., 2022).',
    },
    {
      stage: 4,
      name: 'The Future',
      genericBaseline:
        'Autonomous AI agents, hyper-personalisation, digital twins, transformational innovation',
      highlightTag: 'CareBridge Target Horizon',
      shortDescription:
        'Predictive, personalised, AI-assisted home care moving from reactive threshold alerts to proactive prevention.',
      technicalMarker:
        'Explainable AI multi-parameter risk stratification, personalised physiological baselines, longitudinal predictive modelling, and emerging concepts such as patient digital twins—governed under strict human clinical oversight (World Health Organization, 2025).',
      strategicFocus:
        'Transformational innovation: reorganising acute and community services around continuous, anticipatory care at home across entire Integrated Care Systems.',
      healthcareExample:
        'CareBridge detects a subtle multi-day deterioration trajectory against an individual patient’s personal baseline, prioritises the case with explainable evidence, and enables early clinician intervention before an emergency admission occurs.',
    },
  ] as MaturityStage[],
  whereNhsSitsHeading: 'Where Typical NHS Virtual Wards Sit Today — and How CareBridge Moves Them',
  whereNhsSitsParagraphs: [
    'Today, while NHS England tracks expanding national virtual ward capacity (NHS England, 2026), many local implementations sit between Level 2 ("E"-Engagement) and early Level 3 (Integral). They have moved beyond pure paper diaries by adopting basic pulse oximeters, online symptom forms, or standalone vendor apps, yet clinicians frequently face disconnected portals, manual copy-and-paste workflows, and rigid threshold rules that create high alert noise.',
    'CareBridge is designed to advance NHS virtual wards across the gap into full Level 3 (Integral) and responsibly governed Level 4 (The Future). First, it establishes Level 3 interoperability by linking passive wearable/IoT sensing directly into NHS Electronic Patient Records through open APIs—reflecting Duncan et al.’s (2022) finding that integration and governance define mature digital hospitals. Second, it introduces Level 4 innovation through personalised, explainable AI risk stratification that spots subtle deterioration patterns early while keeping human clinicians strictly in command (World Health Organization, 2025). This represents genuine digital transformation rather than simple digitisation: it redesigns the entire model of care from periodic, reactive administration to continuous, proactive prevention at home.',
  ],
  keyEvidence: {
    title: 'Key evidence',
    summary:
      'Duncan et al. (2022) synthesise hospital digital maturity across seven core dimensions, showing that technical tools achieve lasting impact only when matched by interoperability, data analytics, workforce capability, and clinical governance. Advancing toward Level 3–4 aligns directly with the World Health Organization’s (2025) strategy for sustainable, system-wide digital transformation.',
    citationTag:
      'Sources: Duncan et al. (2022); NHS England (2026); World Health Organization (2025)',
  } as KeyEvidenceItem,
};
