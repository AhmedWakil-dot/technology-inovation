import { MarginNote, TechLayer, TradeOffItem } from '../types/artefact';

export const TECHNOLOGY_DATA = {
  sectionNumber: '02',
  title: 'Technology Explanation',
  kicker: 'IoT/NFC Sensing · Permissioned Audit Trails · Predictive Risk Scoring · Draft Technical Analysis',
  introParagraphs: [
    'TraceLedger addresses cross-border opacity by orchestrating three complementary technologies—IoT/NFC checkpoint sensing, permissioned distributed audit trails, and predictive risk/anomaly scoring—into a single lightweight verification pipeline. Rather than expecting every small logistics subcontractor to adopt a monolithic ERP platform, TraceLedger captures cryptographic proof at physical transit handoffs and converts raw telemetry into actionable compliance intelligence.',
    'At the physical edge, high-value pallets or cartons are fitted with tamper-evident NFC tags (cryptographically secured microchips resistant to cloning) alongside reusable cellular/BLE IoT environmental sensors for sensitive lanes. Whenever a consignment clears an origin dock, bonded warehouse, or customs checkpoint, handlers perform a sub-second NFC tap or automated gateway scan. Each scan records signed custody credentials, geolocation metadata, seal status, and environmental readings. Because remote border corridors frequently experience cellular dead zones, edge gateways cache signed checkpoint payloads locally and synchronise once connectivity resumes.',
    'Verified checkpoint events are committed to a permissioned audit trail—a consortium-governed ledger accessible only to authorised supply partners, distributors, and designated auditors. Unlike public cryptocurrencies, permissioned nodes store only immutable event hashes and custody state transitions on-chain while keeping sensitive commercial details (such as supplier pricing and customer identities) segregated in private off-chain channels. Layered atop this verified stream, a predictive risk and anomaly scoring engine analyses dwell times, route deviations, seal-breach indicators, and historical lane patterns to assign each active consignment a dynamic risk score, surfacing probable tampering or delay risks before goods arrive at their destination.',
  ],
  marginNotes: [
    {
      id: 'mn-2-synergy',
      label: 'Three-Pillar Synergy',
      text: 'IoT/NFC anchors physical truth; permissioned trails preserve multi-party integrity; predictive scoring turns passive logs into early warnings.',
    },
    {
      id: 'mn-2-privacy',
      label: 'Partner Privacy',
      text: 'Permissioned channels ensure rival suppliers cannot read each other’s shipment volumes or pricing while still verifying shared provenance.',
    },
    {
      id: 'mn-2-draft',
      label: 'Illustrative Parameters',
      text: 'All latency, accuracy, and cost figures in the technical layers and trade-off matrix are draft placeholders for academic modelling.',
      isDraftMarker: true,
    },
  ] as MarginNote[],
  layers: [
    {
      id: 'iot-nfc',
      index: 'Pillar 01',
      name: 'IoT & NFC Checkpoint Sensing',
      componentSummary: 'Cryptographic NFC tamper-evident tags + BLE/LoRaWAN transit sensors',
      mechanism:
        'Each NFC inlay generates a dynamic cryptographic signature upon smartphone or handheld tap, defeating static barcode cloning. Paired IoT beacons log temperature, shock, and light-exposure (container opening) events across transit legs.',
      rationale:
        'Provides a low-friction physical-to-digital bridge: handlers can authenticate consignments with standard mobile devices without installing costly fixed portal hardware at every border.',
      keySpecification: 'AES/ECDSA tag challenge · Offline local cache · Reusable sensor enclosure (Draft Spec)',
    },
    {
      id: 'audit-trail',
      index: 'Pillar 02',
      name: 'Permissioned Distributed Audit Trail',
      componentSummary: 'Consortium ledger with role-based channels & immutable event hashing',
      mechanism:
        'Validates partner identities via PKI certificates, records timestamped custody transfers, and anchors Merkle hashes of off-chain sensor logs so no single party can alter historical audit records retroactively.',
      rationale:
        'Resolves cross-organisational distrust among distributors, 3PLs, and customs authorities without exposing confidential trade data on a public blockchain.',
      keySpecification: 'Deterministic consensus · Private off-chain payloads · <2s commit finality (Draft Spec)',
    },
    {
      id: 'risk-scoring',
      index: 'Pillar 03',
      name: 'Predictive Risk & Anomaly Scoring',
      componentSummary: 'Time-series anomaly rules + lane-risk machine learning model',
      mechanism:
        'Evaluates live checkpoint intervals against historical lane baselines—scoring unexpected customs dwell times, off-route GPS jumps, duplicate NFC tap patterns (cloning signal), and thermal drift trajectories.',
      rationale:
        'Prevents alert fatigue for compliance teams by prioritising the top 5–10% of shipments exhibiting genuine counterfeit, tampering, or spoilage risk.',
      keySpecification: '0–100 composite risk index (illustrative) · Explainable factor breakdown (Draft Spec)',
    },
  ] as TechLayer[],
  tradeOffs: [
    {
      dimension: 'Hardware & Integration Cost',
      optionA: 'Active Cellular IoT on Every Carton',
      optionB: 'Passive Cryptographic NFC + Pooled Pallet IoT Gateways',
      selectedApproach: 'Option B (Tiered Sensing)',
      justification:
        'Keeps unit tagging costs viable for mid-sized distributors while reserving active telemetry beacons for high-risk or temperature-critical pallets.',
    },
    {
      dimension: 'Data Privacy Across Partners',
      optionA: 'Shared Transparent Ledger for All Nodes',
      optionB: 'Permissioned Channels + Off-Chain Encrypted Payloads',
      selectedApproach: 'Option B (Selective Visibility)',
      justification:
        'Protects supplier pricing, client lists, and competitive volumes while still giving compliance teams and regulators verifiable proof of provenance.',
    },
    {
      dimension: 'Connectivity Gaps at Borders',
      optionA: 'Always-Online Cloud Polling',
      optionB: 'Store-and-Forward Edge Buffering',
      selectedApproach: 'Option B (Offline-First Sync)',
      justification:
        'Ensures maritime, rural highway, and shielded customs inspection bays never drop signed checkpoint records during network blackouts.',
    },
  ] as TradeOffItem[],
  securityAndPrivacy: [
    'Anti-Cloning & Replay Protection: Unlike printed QR codes, cryptographic NFC tags increment an internal counter and return a unique HMAC/ECDSA signature per scan, enabling TraceLedger to detect cloned tags immediately if duplicate counters appear across distant geographies.',
    'Zero-Trust Partner Segregation: Permissioned access policies restrict each logistics intermediary to viewing only consignments in their custody window, safeguarding sensitive commercial terms across competing supply partners.',
    'Resilient Key Governance: Hardware-backed signing keys and short-lived mobile scanner tokens mitigate insider tampering risks and support rapid credential revocation when subcontractor staff change.',
  ],
  ethicsAndSustainability: [
    'Sensor E-Waste Reduction: Single-use battery-powered trackers create hazardous lithium and microelectronic waste. TraceLedger mitigates e-waste by relying primarily on ultra-thin, battery-free passive NFC inlays at the carton level paired with returnable, rechargeable IoT gateway beacons.',
    'Lightweight Energy Footprint: By adopting deterministic permissioned consensus rather than Proof-of-Work mining—and running compact statistical/gradient-boosted risk models rather than oversized generative models—computational energy overhead remains minimal.',
    'Fair Access for Smaller Suppliers: Small upstream suppliers and independent hauliers often struggle with expensive EDI mandates. TraceLedger’s smartphone-based NFC checkpoint capture and web onboarding remove capital barriers so smaller partners are not excluded from cross-border trade.',
  ],
};
