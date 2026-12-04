import { MarginNote, StakeholderImpact } from '../types/artefact';

export const INTRODUCTION_DATA = {
  sectionNumber: '01',
  title: 'Introduction & Business Problem',
  kicker: 'Cross-Border Traceability · Draft Illustrative Analysis — Verify Figures Before Submission',
  paragraphs: [
    'Cross-border supply chains increasingly span multiple customs jurisdictions, subcontracted freight forwarders, bonded warehouses, and regional distributors before reaching end markets. While multinational enterprises often deploy bespoke control-tower software across captive logistics networks, mid-sized distributors and their compliance teams operate within an acute traceability gap. Shipment provenance is routinely fractured across incompatible Enterprise Resource Planning (ERP) systems, scanned PDF customs declarations, and carrier-specific portals. [Draft Placeholder: Insert verified academic or OECD/WTO statistic on cross-border counterfeit trade volume or recall latency.] When an integrity failure occurs—whether from unrecorded container opening, route deviation, or illicit product substitution—affected organisations lack an authoritative, end-to-end chain of custody.',
    'Existing approaches fall short on three interconnected fronts: recall velocity, audit readiness, and anti-counterfeiting assurance. First, delayed recall and audit responses stem from manual data reconciliation; compliance officers must contact upstream brokers and downstream carriers by email to assemble batch histories from isolated spreadsheets. Second, static barcodes and printed serial labels are trivial to clone, leaving distributors exposed to counterfeit infiltration and grey-market diversion during multi-leg transit. Third, tamper-evident seals indicate physical interference only after a pallet arrives at its final destination, offering zero early warning while goods are still moving across borders.',
    'For key stakeholders—particularly mid-sized distributors, compliance teams, freight partners, and customs or regulatory auditors—these structural blind spots translate into disproportionate financial and reputational risk. A single mismanaged recall can trigger broad precautionary stock destruction because batches cannot be isolated accurately; prolonged audit trails invite customs holds and contractual penalties; and unverified provenance weakens buyer confidence. Addressing these failures requires a cohesive innovation that unites physical checkpoint verification, tamper-evident shared record-keeping, and automated anomaly prioritisation without imposing enterprise-scale IT overhead.',
  ],
  marginNotes: [
    {
      id: 'mn-1-scope',
      label: 'Problem Focus',
      text: 'Targets mid-sized cross-border distributors who lack multi-million-pound bespoke ERP control towers yet face strict customs and recall compliance.',
    },
    {
      id: 'mn-1-citation',
      label: 'Draft Verification Note',
      text: 'Replace the bracketed OECD/WTO or industry recall-latency placeholder in Paragraph 1 with a verified APA 7th source prior to Blackboard submission.',
      isDraftMarker: true,
    },
    {
      id: 'mn-1-risk',
      label: 'Three Core Failure Modes',
      text: '1) Fragmented partner silos; 2) Slow manual recall & audit assembly; 3) Cloneable labels enabling tampering and counterfeit substitution.',
    },
  ] as MarginNote[],
  stakeholders: [
    {
      id: 'distributors',
      role: 'Mid-Sized Distributors',
      currentPainPoint:
        'Lack real-time custody visibility once consignments leave origin warehouses and pass through third-party cross-border hubs.',
      legacyFailureMode:
        'Rely on delayed email updates and carrier PDFs that obscure where tampering, temperature drift, or diversion occurred.',
      operationalImpact:
        '[Draft Illustrative Metric: Precautionary recalls often affect 3–5× more inventory than necessary due to imprecise batch isolation.]',
      proposedShift:
        'Checkpoint-verified batch lineage enables surgical recalls isolated to specific flagged containers or transit legs.',
    },
    {
      id: 'compliance',
      role: 'Compliance & QA Teams',
      currentPainPoint:
        'Spend disproportionate hours assembling cross-border audit evidence across mismatched customs and warehouse formats.',
      legacyFailureMode:
        'Manual spreadsheet stitching is error-prone and vulnerable to missing timestamps or unverified partner edits.',
      operationalImpact:
        '[Draft Illustrative Metric: Audit dossier preparation may require 24–72 hours per incident under legacy workflows.]',
      proposedShift:
        'One-click export of cryptographically signed audit trails paired with pre-triaged risk scores for high-priority shipments.',
    },
    {
      id: 'carriers',
      role: 'Cross-Border Freight Partners',
      currentPainPoint:
        'Face disputed liability claims when customs delays or seal breaches occur across multi-carrier handoffs.',
      legacyFailureMode:
        'Paper handover receipts record signatures without verifying physical container integrity or environmental compliance.',
      operationalImpact:
        '[Draft Illustrative Metric: Extended claims-settlement disputes and strained distributor SLAs across border crossings.]',
      proposedShift:
        'Fast NFC/IoT checkpoint scans create impartial handoff timestamps, protecting compliant carriers from wrongful liability.',
    },
    {
      id: 'regulators',
      role: 'Customs & Downstream Buyers',
      currentPainPoint:
        'Difficult to distinguish authentic stock from cloned barcodes or tampered consignments at border inspection or receiving docks.',
      legacyFailureMode:
        'Static 1D/2D labels can be photocopied onto counterfeit cartons with no cryptographic link to transit history.',
      operationalImpact:
        'Increased border inspection holds and elevated exposure to counterfeit or degraded goods entering retail channels.',
      proposedShift:
        'Cryptographic NFC challenge-response verification confirms tag authenticity and unbroken transit provenance in seconds.',
    },
  ] as StakeholderImpact[],
};
