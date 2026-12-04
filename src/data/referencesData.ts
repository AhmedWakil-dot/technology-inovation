import { ApaReferenceEntry } from '../types/carebridge';

/**
 * Section 8/9: References (APA 7th Edition)
 * Ordered alphabetically in strict APA 7th style, distinguishing same-author/year
 * entries with (2025a)/(2025b) and (2026a)/(2026b).
 */
export const REFERENCES_DATA: ApaReferenceEntry[] = [
  {
    id: 'ref-krasuska-2022',
    category: 'Peer-Reviewed',
    citation:
      'Krasuska, M., et al. (2022). Synthesizing dimensions of digital maturity in hospitals: Systematic review. Journal of Medical Internet Research.',
    url: 'https://www.jmir.org',
    urlLabel: 'jmir.org',
    verificationNote:
      'Provides the seven-dimension hospital digital maturity synthesis adapted for the CareBridge Remote Patient Monitoring Digital Maturity Model. Add full co-author list, volume, issue, and article DOI/URL from jmir.org before final submission.',
  },
  {
    id: 'ref-nhs-2026a',
    category: 'Policy & NHS',
    citation: 'NHS England. (2026a). Virtual ward statistics. NHS England.',
    url: 'https://www.england.nhs.uk',
    urlLabel: 'england.nhs.uk',
    verificationNote:
      'Provides official national data on virtual ward capacity and occupancy in England. Add exact page URL before final submission.',
  },
  {
    id: 'ref-nhs-2026b',
    category: 'Policy & NHS',
    citation:
      'NHS England. (2026b). Virtual ward capacity and occupancy, June 2026 [Data set]. NHS England.',
    url: 'https://www.england.nhs.uk',
    urlLabel: 'england.nhs.uk',
    verificationNote:
      'Insert exact June 2026 capacity, occupancy, and patients monitored at home figures from the spreadsheet dataset alongside the direct file URL.',
  },
  {
    id: 'ref-who-2025a',
    category: 'Digital Health & WHO',
    citation:
      'World Health Organization. (2025a). Global strategy on digital health 2020–2027. World Health Organization.',
    url: 'https://www.who.int',
    urlLabel: 'who.int',
    verificationNote:
      'Defines global digital health priorities and supports remote monitoring, wearables, and AI. Add exact portal URL.',
  },
  {
    id: 'ref-who-2025b',
    category: 'Digital Health & WHO',
    citation:
      'World Health Organization. (2025b). Global strategy on digital health 2020–2027 [PDF]. World Health Organization Institutional Repository for Information Sharing.',
    url: 'https://iris.who.int',
    urlLabel: 'iris.who.int',
    verificationNote:
      'Full PDF report containing detailed discussion of remote monitoring, virtual care, and digital transformation. Add exact document handle URL.',
  },
];
