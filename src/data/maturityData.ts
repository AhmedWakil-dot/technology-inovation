import { KeyEvidenceItem, MaturityStage } from '../types/carebridge';

/**
 * Section 5: Customised Digital Maturity Model for Remote Patient Monitoring
 * Adapts Krasuska et al.'s (2022) seven-dimension hospital digital maturity synthesis
 * into three practical remote-monitoring capability pillars across five progressive stages.
 */
export const MATURITY_DATA = {
  sectionNumber: '05',
  title: 'Digital Maturity Model',
  subtitle:
    'A customised five-stage maturity framework for remote patient monitoring in NHS healthcare organisations.',
  intro:
    'Assessing technology innovation requires situating a proposed solution within an organisation’s broader socio-technical capability. Adapting the seven-dimension hospital digital maturity synthesis established by Krasuska et al. (2022)—which encompasses clinical capability, infrastructure, interoperability, governance, workforce readiness, analytics, and patient-centredness—the customised model below consolidates those dimensions into three operational pillars (Technology, People & Process, and Data & Governance) across five stages of remote patient monitoring maturity.',
  stages: [
    {
      stage: 1,
      name: 'Manual',
      shortDescription:
        'Paper-based patient observation diaries combined with scheduled nurse telephone check-ins.',
      technologyCapability:
        'Basic home thermometers or standalone cuff devices; no automated telemetry or shared digital dashboards.',
      peopleProcessCapability:
        'High administrative burden as nurses manually telephone every enrolled patient and transcribe vitals into notes.',
      dataGovernanceCapability:
        'Fragmented paper or free-text records; minimal longitudinal auditability and delayed recognition of subtle trends.',
    },
    {
      stage: 2,
      name: 'Connected',
      highlightTag: 'Common Current Baseline',
      shortDescription:
        'Basic Bluetooth or app-connected consumer devices feeding isolated, vendor-specific portals.',
      technologyCapability:
        'Patients upload readings via standalone apps or web portals, though platforms operate separately from core hospital systems.',
      peopleProcessCapability:
        'Clinicians toggle between multiple external logins and manually copy alerts into local ward handovers.',
      dataGovernanceCapability:
        'Siloed vendor databases with inconsistent data standards and limited cross-team visibility (Krasuska et al., 2022).',
    },
    {
      stage: 3,
      name: 'Integrated',
      highlightTag: 'Emerging NHS Benchmark',
      shortDescription:
        'Remote monitoring streams flow directly into electronic patient records and structured virtual ward workflows.',
      technologyCapability:
        'HL7 FHIR APIs connect approved devices with hospital EPRs, enabling unified clinical views and threshold alerts.',
      peopleProcessCapability:
        'Standardised virtual ward escalation protocols reduce duplicate documentation across community and acute teams (NHS England, 2026a).',
      dataGovernanceCapability:
        'Centralised trust-level information governance, role-based access control, and unified clinical audit trails.',
    },
    {
      stage: 4,
      name: 'Intelligent',
      highlightTag: 'CareBridge Target State',
      shortDescription:
        'AI-assisted multi-parameter risk stratification and predictive alerts prioritise clinical attention proactively.',
      technologyCapability:
        'Continuous passive wearables paired with explainable machine-learning triage engines tuned to individual patient baselines (World Health Organization, 2025a).',
      peopleProcessCapability:
        'Clinicians shift from reactive threshold-chasing to proactive intervention on high-risk trajectories, reducing alert fatigue.',
      dataGovernanceCapability:
        'Continuous algorithmic performance auditing, bias monitoring, and transparent human-in-the-loop accountability [CITATION NEEDED].',
    },
    {
      stage: 5,
      name: 'Transformative',
      highlightTag: 'Future System Horizon',
      shortDescription:
        'Continuous, personalised, home-based care seamlessly coordinated across primary, community, and acute NHS systems.',
      technologyCapability:
        'Interoperable regional health-data fabric connecting wearables, GP records, ambulance services, and social care.',
      peopleProcessCapability:
        'Preventive population-level care models routinely manage complex chronic and acute pathways outside hospital walls (World Health Organization, 2025b).',
      dataGovernanceCapability:
        'Federated learning, dynamic patient consent controls, and system-wide outcomes evaluation across Integrated Care Systems (NHS England, 2026b).',
    },
  ] as MaturityStage[],
  careBridgeProgressionParagraph:
    'Many NHS virtual wards currently operate between Stage 2 (Connected) and Stage 3 (Integrated), expanding home monitoring capacity while still contending with fragmented vendor portals, manual triage sorting, and static threshold rules (NHS England, 2026a, 2026b) [CITATION NEEDED]. CareBridge is specifically engineered to move healthcare organisations from Stage 2 and Stage 3 into Stage 4 (Intelligent), while establishing the interoperable data foundation required for Stage 5 (Transformative). By translating Krasuska et al.’s (2022) digital maturity dimensions into an integrated workflow—uniting passive wearable sensing, hospital EPR connectivity, and explainable AI risk stratification—CareBridge shifts virtual ward care from reactive administration toward proactive clinical prevention (World Health Organization, 2025a, 2025b).',
  keyEvidence: {
    title: 'Key Evidence & Research Summary',
    summary:
      'Krasuska et al. (2022) synthesise seven core dimensions of hospital digital maturity, confirming that sustainable progress requires balanced advancement across technology, clinical processes, interoperability, and governance rather than isolated software purchases. Moving virtual wards into Stage 4 reflects WHO priorities for predictive, interoperable remote care (World Health Organization, 2025a, 2025b).',
    citationTag:
      'Sources: Krasuska et al. (2022); NHS England (2026a, 2026b); World Health Organization (2025a, 2025b)',
  } as KeyEvidenceItem,
};
