import {
  JourneyStage,
  MarginNote,
  MediaPlaceholderOption,
  PresentationSegment,
} from '../types/artefact';

export const SOLUTION_DATA = {
  sectionNumber: '03',
  title: 'How the Solution Works',
  kicker: 'Interactive 3-Stage Walkthrough · Creative Media Placeholder · Recorded Presentation Outline',
  narrative:
    'TraceLedger translates complex multi-party cryptography and anomaly analytics into a streamlined operational workflow across three core stages: Dispatch & Tagging, Transit Checkpoints & Anomaly Flags, and Risk Triage & Instant Audit Trail. Use the interactive walkthrough below to inspect exact sample inputs, processing logic, and verifiable outputs at each stage, followed by the framed placeholder for the accompanying short animation/video and presentation script.',
  marginNotes: [
    {
      id: 'mn-3-stages',
      label: '3-Stage Architecture',
      text: 'Walk through Dispatch & Tagging, Transit Checkpoints & Anomaly Flags, and Risk Triage & Instant Audit Trail interactively.',
    },
    {
      id: 'mn-3-media',
      label: 'Animated Media',
      text: 'Includes an interactive 12-second TraceLedger workflow animation. Switch tabs inside the frame if substituting an external phone-shot video or infographic.',
      isDraftMarker: false,
    },
  ] as MarginNote[],
  journeyStages: [
    {
      id: 'stage-1',
      stepNumber: '01',
      title: 'Dispatch & Tagging',
      actor: 'Origin Warehouse & Distributor Ops',
      inputs: [
        'Batch ID, SKU lot metadata, and customs HS code from distributor ERP (Draft Sample: LOT-EU-4092)',
        'Cryptographic NFC seal UID + paired reusable pallet IoT sensor ID',
        'Pre-agreed route corridor, expected transit SLA, and thermal bounds',
      ],
      processing:
        'TraceLedger mints a permissioned digital consignment record, binds the hardware public keys of the NFC seal and IoT beacon to the batch ID, and generates a signed baseline transit profile in the consortium ledger.',
      outputs: [
        'Immutable genesis record on permissioned audit trail (State: Dispatched)',
        'Tamper-evident NFC-tagged cartons ready for cross-border loading',
        'Baseline expected-arrival & checkpoint schedule sent to scoring engine',
      ],
      latencyTarget: 'Sample Processing: < 2.5s per pallet (Draft)',
    },
    {
      id: 'stage-2',
      stepNumber: '02',
      title: 'Transit Checkpoints & Anomaly Flags',
      actor: 'Freight Carrier, Customs Hub & Scoring Engine',
      inputs: [
        'Signed NFC tap events at border/hub handoffs (timestamp + handler credential)',
        'IoT beacon telemetry packets (temperature, light-breach, shock, GPS corridor)',
        'Offline ring-buffered packets synced upon cellular reconnection',
      ],
      processing:
        'As each checkpoint payload arrives, the permissioned ledger verifies tag authenticity and appends the signed custody hash. Simultaneously, the predictive risk engine compares dwell duration, route coordinates, and NFC signature counters against historical lane baselines.',
      outputs: [
        'Updated custody record across authorised partners (State: In-Transit)',
        'Dynamic Risk Score recalculated (e.g., 14/100 Low Risk → jumps to 78/100 High Risk on unscheduled dwell + seal-light spike — Draft Sample)',
        'Automated anomaly flag pushed to compliance queue if threshold exceeded',
      ],
      latencyTarget: 'Sample Detection: < 5.0s post-sync (Draft)',
    },
    {
      id: 'stage-3',
      stepNumber: '03',
      title: 'Risk Triage & Instant Audit Trail',
      actor: 'Compliance Officer & Receiving Auditor',
      inputs: [
        'Prioritised anomaly alert with contributing risk factors (e.g., 4h unlogged border dwell + light-sensor trigger)',
        'Receiving dock NFC authentication scan by destination warehouse',
      ],
      processing:
        'Compliance teams review only flagged high-risk shipments rather than auditing every container manually. The dashboard compiles the verified custody chain, sensor logs, and cryptographic proofs into a tamper-evident dossier—either clearing the batch or triggering an isolated surgical recall.',
      outputs: [
        'Disposition verdict (Cleared for Release / Quarantined for Inspection)',
        'One-click verifiable Audit Trail PDF/JSON for customs or regulatory audit',
        'Isolated batch recall list preventing unnecessary destruction of unaffected stock',
      ],
      latencyTarget: 'Audit Assembly: < 10 seconds vs. 24–72h manual (Draft)',
    },
  ] as JourneyStage[],
  mediaOptions: [
    {
      id: 'animation',
      label: 'Short System Animation',
      recommendedDurationOrFormat: '60–90 seconds · 1080p MP4 / Motion Graphic',
      aspectRatioLabel: '16:9 Widescreen Media Frame',
      framingGuidance:
        'Animate one cross-border shipment moving through Dispatch & Tagging, a flagged customs dwell anomaly at Stage 2, and a compliance officer generating an instant audit trail at Stage 3.',
      deliverableChecklist: [
        'Show clear Input → Processing → Output callouts during the anomaly event',
        'Include synchronised captions or concise voiceover narration',
        'Embed exported video file or hosted link here prior to Blackboard submission',
      ],
    },
    {
      id: 'video',
      label: 'Phone-Shot Walkthrough Video',
      recommendedDurationOrFormat: '60–120 seconds · Screen + Physical NFC Prototype',
      aspectRatioLabel: '16:9 / 4:3 Demo Frame',
      framingGuidance:
        'Record a crisp physical tap of an NFC-tagged parcel alongside this live TraceLedger web artefact showing the risk score update and instant audit trail generation.',
      deliverableChecklist: [
        'Capture steady lighting and clear microphone audio',
        'Show the transition from low-risk normal transit to a flagged anomaly alert',
        'Keep runtime concise (under 2 minutes) to fit assessment guidance',
      ],
    },
    {
      id: 'infographic',
      label: 'Architecture Infographic',
      recommendedDurationOrFormat: 'High-Resolution SVG / PNG Diagram (300 DPI)',
      aspectRatioLabel: '4:3 Editorial Plate',
      framingGuidance:
        'Visualise the three-stage TraceLedger data flow across origin warehouse, border checkpoint, and compliance dashboard with clear risk-scoring callouts.',
      deliverableChecklist: [
        'Use matching Alabaster, Ink, and Deep Lapis palette for visual cohesion',
        'Ensure all diagram labels remain legible at A4 PDF export scale',
        'Include figure number and descriptive academic caption',
      ],
    },
  ] as MediaPlaceholderOption[],
  presentationScript: [
    {
      timeRange: '00:00 – 00:45',
      title: '1. Introduction & Cross-Border Traceability Problem',
      visualCue: 'Show Section 01 Stakeholder Impact Switcher & Frontispiece Schematic',
      talkingPoints: [
        'Introduce the operational reality for mid-sized distributors: fragmented ERPs, slow manual recalls, and cloned-label counterfeit risks.',
        'Highlight why compliance teams struggle to prove unbroken custody across subcontracted international carriers.',
      ],
    },
    {
      timeRange: '00:45 – 02:00',
      title: '2. TraceLedger Technology Stack & Trade-Offs',
      visualCue: 'Walk through Section 02 Pillar Explorer & Trade-Offs Table',
      talkingPoints: [
        'Explain how cryptographic NFC/IoT sensing, permissioned audit trails, and predictive risk scoring work as an integrated stack.',
        'Justify key design trade-offs: tiered passive NFC + pooled IoT for cost control, private channels for partner confidentiality, and offline buffering for connectivity gaps.',
      ],
    },
    {
      timeRange: '02:00 – 03:25',
      title: '3. Interactive 3-Stage Walkthrough & Short Animation',
      visualCue: 'Play Short Animation/Video + step through Stages 01–03',
      talkingPoints: [
        'Demonstrate Dispatch & Tagging, Transit Checkpoints & Anomaly Flags, and Risk Triage & Instant Audit Trail.',
        'Show how predictive risk scoring isolates high-risk consignments and compresses audit trail assembly from days to seconds.',
      ],
    },
    {
      timeRange: '03:25 – 04:20',
      title: '4. Supply Chain Digital Maturity Progression',
      visualCue: 'Compare Stage 2 (Digitised Records) vs. Stage 4 (Predictive & Verifiable)',
      talkingPoints: [
        'Pinpoint why most mid-sized distributors stall at Stage 2 (Digitised Records) with siloed PDFs and spreadsheets.',
        'Explain how TraceLedger unlocks Stage 4 (Predictive & Verifiable) across data capture, interoperability, governance, and risk response.',
      ],
    },
    {
      timeRange: '04:20 – 05:00',
      title: '5. Conclusion, Limitations & Implementation Roadmap',
      visualCue: 'Display Section 05 Summary & Next Steps',
      talkingPoints: [
        'Acknowledge realistic limitations including hardware rollout costs, legacy ERP middleware effort, and physical metrology governance.',
        'Outline the 90-day pilot corridor plan and measurable KPIs for commercial validation.',
      ],
    },
  ] as PresentationSegment[],
};
