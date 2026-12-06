import { ApaReferenceEntry } from '../types/carebridge';

/**
 * Section 7: References (APA 7th Edition)
 * Strictly formatted to APA 7th rules:
 * - Alphabetical order by first author surname / corporate author
 * - All authors listed for works with 20 or fewer authors (no "et al." in reference list)
 * - Sentence-case titles; italicised standalone titles, journal names, and volume numbers
 * - Repeated publisher omitted when author and publisher/site name are identical
 * - Full active https:// DOI/URL with no trailing full stop
 */
export const REFERENCES_DATA: ApaReferenceEntry[] = [
  {
    id: 'ref-duncan-2022',
    category: 'Peer-Reviewed',
    citation:
      'Duncan, R., Eden, R., Woods, L., Wong, I., & Sullivan, C. (2022). Synthesizing dimensions of digital maturity in hospitals: Systematic review. Journal of Medical Internet Research, 24(3), e32994.',
    segments: [
      {
        text: 'Duncan, R., Eden, R., Woods, L., Wong, I., & Sullivan, C. (2022). Synthesizing dimensions of digital maturity in hospitals: Systematic review. ',
      },
      { text: 'Journal of Medical Internet Research', italic: true },
      { text: ', ' },
      { text: '24', italic: true },
      { text: '(3), e32994.' },
    ],
    url: 'https://doi.org/10.2196/32994',
    urlLabel: 'https://doi.org/10.2196/32994',
    verificationNote:
      'Updated to the full verified author list registered at DOI 10.2196/32994 (APA 7th lists all authors up to 20 rather than using "et al.").',
  },
  {
    id: 'ref-nhs-england-2026',
    category: 'Policy & NHS',
    citation: 'NHS England. (2026). Virtual ward statistics.',
    segments: [
      { text: 'NHS England. (2026). ' },
      { text: 'Virtual ward statistics', italic: true },
      { text: '.' },
    ],
    url: 'https://www.england.nhs.uk/statistics/statistical-work-areas/virtual-ward/',
    urlLabel: 'https://www.england.nhs.uk/statistics/statistical-work-areas/virtual-ward/',
    verificationNote:
      'Publisher omitted per APA 7th rule for identical corporate author and site name. Update year/month if citing a specific monthly spreadsheet.',
  },
  {
    id: 'ref-who-2025',
    category: 'Digital Health & WHO',
    citation: 'World Health Organization. (2025). Global strategy on digital health 2020–2027.',
    segments: [
      { text: 'World Health Organization. (2025). ' },
      { text: 'Global strategy on digital health 2020–2027', italic: true },
      { text: '.' },
    ],
    url: 'https://www.who.int/publications/i/item/9789240116870',
    urlLabel: 'https://www.who.int/publications/i/item/9789240116870',
    verificationNote:
      'Publisher omitted per APA 7th rule when the organisation is both author and publisher.',
  },
];
