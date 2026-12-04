import { MarginNote, MaturityStage } from '../types/artefact';

export const MATURITY_DATA = {
  sectionNumber: '04',
  title: 'Customised Digital Maturity Model',
  kicker: '5-Stage Supply Chain Digital Maturity Model · Baseline Gap vs. TraceLedger Transformation',
  narrative: [
    'To evaluate digital transformation rigorously rather than treating technology adoption as a generic software upgrade, this section defines a customised five-stage Supply Chain Digital Maturity Model tailored to cross-border distribution. Progression is measured across four operational dimensions: Checkpoint Data Capture, Cross-Partner Interoperability, Provenance & Audit Governance, and Risk & Recall Response.',
    'Most mid-sized cross-border distributors currently operate at Stage 2 (Digitised Records). Although internal warehouse software and carrier portals store digital files, data remains trapped in organisational silos—forcing compliance teams to stitch together PDF manifests and emails during audits or recalls. Implementing TraceLedger bridges this baseline industry gap directly to Stage 4 (Predictive & Verifiable), uniting tamper-evident NFC/IoT telemetry with permissioned audit trails and automated anomaly scoring, while laying the trusted data foundation required for future Stage 5 autonomous networks.',
  ],
  marginNotes: [
    {
      id: 'mn-4-baseline',
      label: 'Baseline Gap (Stage 2)',
      text: 'Mid-sized distributors typically sit at Digitised Records: digital internally, yet fragmented and unverifiable across international borders.',
    },
    {
      id: 'mn-4-target',
      label: 'TraceLedger Target (Stage 4)',
      text: 'TraceLedger advances maturity by two tiers to Predictive & Verifiable without requiring full autonomous fleet control.',
    },
  ] as MarginNote[],
  stages: [
    {
      stage: 1,
      name: 'Siloed Manual',
      shortLabel: 'Siloed Manual',
      summary:
        'Paper bills of lading, handwritten customs checklists, and reactive telephone follow-ups with zero digital provenance.',
      characteristics: [
        { dimension: 'Checkpoint Data Capture', description: 'Clipboards, rubber stamps, and static printed barcode labels.' },
        { dimension: 'Cross-Partner Interoperability', description: 'Physical paper documents hand-carried across border checkpoints.' },
        { dimension: 'Provenance & Audit Governance', description: 'Manual filing cabinets; vulnerable to loss, alteration, and counterfeit labels.' },
        { dimension: 'Risk & Recall Response', description: 'Reactive discovery days or weeks after defective stock reaches buyers.' },
      ],
    },
    {
      stage: 2,
      name: 'Digitised Records',
      shortLabel: 'Digitised Records',
      statusTag: 'Current Baseline',
      summary:
        'Internal ERPs and carrier web portals exist, but cross-border handoffs still depend on disconnected spreadsheets and emailed PDFs.',
      characteristics: [
        { dimension: 'Checkpoint Data Capture', description: 'Static 1D/2D barcode scans and periodic manual CSV uploads.' },
        { dimension: 'Cross-Partner Interoperability', description: 'Siloed partner databases reconciled manually during compliance reviews.' },
        { dimension: 'Provenance & Audit Governance', description: 'Single-party logs open to dispute; unable to prove tag authenticity.' },
        { dimension: 'Risk & Recall Response', description: '24–72h manual audit assembly (draft benchmark); broad precautionary recalls.' },
      ],
    },
    {
      stage: 3,
      name: 'Connected Tracking',
      shortLabel: 'Connected Tracking',
      summary:
        'Live carrier GPS/IoT feeds provide transit visibility inside a vendor portal, yet lack multi-party cryptographic trust or predictive triage.',
      characteristics: [
        { dimension: 'Checkpoint Data Capture', description: 'Automated cellular telemetry or EDI milestones from primary carriers.' },
        { dimension: 'Cross-Partner Interoperability', description: 'Centralised control-tower portal with read-only subcontractor logins.' },
        { dimension: 'Provenance & Audit Governance', description: 'Improved visibility, but vendor-controlled cloud logs lack impartial tamper-proofing.' },
        { dimension: 'Risk & Recall Response', description: 'Threshold breach alerts occur, though compliance teams face high alert noise.' },
      ],
    },
    {
      stage: 4,
      name: 'Predictive & Verifiable',
      shortLabel: 'Predictive & Verifiable',
      statusTag: 'Proposed Solution Target',
      summary:
        'TraceLedger state: cryptographic IoT/NFC checkpoints, permissioned multi-party audit trails, and predictive anomaly scoring working together.',
      characteristics: [
        { dimension: 'Checkpoint Data Capture', description: 'Anti-cloning cryptographic NFC taps + offline-buffered IoT environmental telemetry.' },
        { dimension: 'Cross-Partner Interoperability', description: 'Permissioned consortium channels preserving partner privacy via selective sharing.' },
        { dimension: 'Provenance & Audit Governance', description: 'Immutable hash-anchored audit trail exportable in seconds for customs/QA.' },
        { dimension: 'Risk & Recall Response', description: 'Dynamic risk scores isolate tampering or delay anomalies mid-transit for surgical triage.' },
      ],
    },
    {
      stage: 5,
      name: 'Autonomous Network',
      shortLabel: 'Autonomous Network',
      summary:
        'Self-optimising cross-border logistics where smart contracts trigger automated customs pre-clearance, re-routing, and insurance settlement.',
      characteristics: [
        { dimension: 'Checkpoint Data Capture', description: 'Continuous multi-modal IoT mesh fused with global port and weather feeds.' },
        { dimension: 'Cross-Partner Interoperability', description: 'Open industry-wide federated ledgers with zero-touch customs APIs.' },
        { dimension: 'Provenance & Audit Governance', description: 'Automated smart-contract escrow, SLA penalties, and continuous compliance agents.' },
        { dimension: 'Risk & Recall Response', description: 'Autonomous route intervention executed before thermal or customs bottlenecks occur.' },
      ],
    },
  ] as MaturityStage[],
};
