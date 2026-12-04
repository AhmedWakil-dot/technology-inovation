import { ApaReference, MarginNote } from '../types/artefact';

export const REFERENCES_DATA = {
  sectionNumber: '06',
  title: 'References (APA 7th)',
  kicker: 'Structured Draft Bibliography · Replace Placeholder Entries With Verified Academic & Industry Sources',
  introNote:
    'The entries below provide a structured APA 7th edition template (alphabetical order, hanging indentation, italicised source titles, and DOI/URL formatting). Replace every marked placeholder entry with verified peer-reviewed journals, technical standards, and regulatory reports before exporting your final Blackboard PDF.',
  marginNotes: [
    {
      id: 'mn-6-apa',
      label: 'APA 7th Verification',
      text: 'Ensure author initials, publication year, sentence-case article titles, title-case italicised journal titles, volume/issue numbers, and active https://doi.org/ links match library records.',
      isDraftMarker: true,
    },
  ] as MarginNote[],
  references: [
    {
      id: 'ref-1',
      category: 'Academic',
      citation:
        '[Placeholder — Verify Source] Author, A. A., & Author, B. B. (2024). Permissioned distributed ledgers and IoT sensing for cross-border supply chain provenance: A systematic review. International Journal of Logistics & Supply Chain Innovation, 19(2), 104–128.',
      doiOrUrl: 'https://doi.org/10.xxxx/placeholder.2024.104',
      verificationNote: 'Replace with a verified peer-reviewed journal article on IoT + permissioned ledger traceability.',
    },
    {
      id: 'ref-2',
      category: 'Industry & Standards',
      citation:
        '[Placeholder — Verify Source] GS1. (2022). EPCIS & Core Business Vocabulary (CBV) implementation guideline for cross-border supply chain visibility (Version 2.0). GS1 Global Office.',
      doiOrUrl: 'https://www.gs1.org/standards/epcis',
      verificationNote: 'Confirm exact GS1 EPCIS 2.0 publication details and official retrieval URL.',
    },
    {
      id: 'ref-3',
      category: 'Academic',
      citation:
        '[Placeholder — Verify Source] Researcher, C. D., & Analyst, E. F. (2023). Predictive anomaly scoring and machine learning risk triage in multi-tier freight logistics. Journal of Operations & Supply Management, 41(4), 215–236.',
      doiOrUrl: 'https://doi.org/10.xxxx/placeholder.2023.215',
      verificationNote: 'Replace with verified peer-reviewed study on predictive supply-chain risk/anomaly scoring.',
    },
    {
      id: 'ref-4',
      category: 'Industry & Standards',
      citation:
        '[Placeholder — Verify Source] Linux Foundation. (2024). Hyperledger Fabric enterprise documentation: Private data collections and channel-based confidentiality.',
      doiOrUrl: 'https://hyperledger-fabric.readthedocs.io/',
      verificationNote: 'Verify current documentation release version and retrieval details if required by module style.',
    },
    {
      id: 'ref-5',
      category: 'Regulatory',
      citation:
        '[Placeholder — Verify Source] Organisation for Economic Co-operation and Development, & European Union Intellectual Property Office. (2023). Global trade in faked goods and cross-border supply chain vulnerabilities (Draft Citation). OECD Publishing.',
      doiOrUrl: 'https://doi.org/10.xxxx/placeholder.oecd.2023',
      verificationNote: 'Replace with exact verified OECD/EUIPO or World Customs Organization report title and DOI.',
    },
    {
      id: 'ref-6',
      category: 'Academic',
      citation:
        '[Placeholder — Verify Source] Scholar, G. H. (2025). Supply chain digital maturity models for small and medium-sized distributors: Bridging the interoperability gap. Computers & Industrial Engineering, 188, Article 109xxx.',
      doiOrUrl: 'https://doi.org/10.xxxx/placeholder.2025.109',
      verificationNote: 'Replace with verified academic source supporting the 5-stage Supply Chain Digital Maturity Model.',
    },
  ] as ApaReference[],
};
