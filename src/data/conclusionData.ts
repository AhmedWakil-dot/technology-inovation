import { MarginNote } from '../types/artefact';

export const CONCLUSION_DATA = {
  sectionNumber: '05',
  title: 'Conclusion',
  kicker: 'Synthesis of Findings · Business Value · Practical Limitations · Implementation Next Steps',
  pullQuote:
    'TraceLedger demonstrates that mid-sized cross-border distributors do not need enterprise-scale ERP replacements to achieve verifiable supply chain integrity—only trusted edge capture, selective shared truth, and predictive risk focus.',
  subsections: [
    {
      heading: 'Key Findings',
      body: 'Cross-border traceability failures among mid-sized distributors stem primarily from institutional fragmentation at physical handoffs rather than an absence of internal software. While Stage 2 digitised records track inventory inside single warehouses, they break down across international borders—leaving compliance teams vulnerable to slow audit assembly, imprecise recalls, and cloned-label counterfeiting. Integrating cryptographic IoT/NFC checkpoint sensing with a permissioned audit trail and predictive anomaly scoring resolves both the physical-to-digital authenticity gap and compliance alert overload.',
    },
    {
      heading: 'Organisational & Business Value',
      body: 'Advancing to Stage 4 (Predictive & Verifiable) generates tangible business value across four areas: dramatically faster recall isolation (minimising unnecessary destruction of compliant stock), near-instant audit trail generation for customs and regulatory inspections, stronger protection against counterfeit substitution through anti-cloning NFC verification, and fairer SLA dispute resolution between distributors and third-party hauliers. [Draft Note: Insert verified ROI benchmark or cost-avoidance case study citation before final submission.]',
    },
    {
      heading: 'Practical Limitations',
      body: 'Three realistic constraints must be managed during adoption. First, upfront unit costs for cryptographic NFC inlays, reusable IoT gateway beacons, and mobile scanner onboarding require clear lane-prioritisation so low-margin goods are not over-instrumented. Second, integrating TraceLedger webhooks into heterogeneous legacy ERPs demands clean API middleware and partner buy-in. Third, while distributed ledgers prevent digital tampering, physical probe calibration and insider collusion at loading docks still require periodic operational audits and robust key-governance policies.',
    },
    {
      heading: 'Implementation Next Steps',
      body: 'Recommended deployment should proceed via a phased 90-day pilot along a single high-risk cross-border trade lane involving one distributor, two logistics partners, and one receiving hub. Phase 1 establishes NFC/IoT baseline tagging and offline gateway sync; Phase 2 calibrates the predictive risk scoring thresholds against real customs dwell times; and Phase 3 evaluates measurable KPIs—audit preparation time, anomaly precision, and reusable beacon recovery rate—before scaling across broader supplier networks.',
    },
  ],
  marginNotes: [
    {
      id: 'mn-5-pillars',
      label: 'Assessment Coverage',
      text: 'Synthesises key findings, business value, practical limitations, and concrete pilot next steps.',
    },
    {
      id: 'mn-5-verify',
      label: 'Draft Check',
      text: 'Verify any projected ROI or recall-reduction figures against peer-reviewed or industry sources in Section 06.',
      isDraftMarker: true,
    },
  ] as MarginNote[],
};
