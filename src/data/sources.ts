export type SourceVerificationStatus =
  | 'agent-checked-pending-owner'
  | 'owner-verified';

export interface VerifiedSource {
  id: string;
  label: string;
  publisher: string;
  url: string;
  checkedDate: string; // YYYY-MM-DD
  status: SourceVerificationStatus;
  note?: string;
}

/**
 * Primary free public references that were opened and read during the build.
 * Each `note` records only what the document itself states (quoted or tabulated);
 * values this site derives from a source say "derived" explicitly.
 * Paywalled standards (ASTM, ACI, BS, IRC print editions) are referenced only through
 * free public datasheets, federal/state manuals, and trade technical notes.
 * Presets that no opened source supports are listed in docs/REVIEW_LOG.md
 * ("Unverified editable presets") and stay editable in every calculator.
 */
export const SOURCES: Record<string, VerifiedSource> = {
  'quikrete-1101': {
    id: 'quikrete-1101',
    label: 'Concrete Mix (No. 1101) Product Data Sheet — Bag Yields',
    publisher: 'QUIKRETE',
    url: 'https://www.quikrete.com/pdfs/data_sheet-concrete%20mix%201101.pdf',
    checkedDate: '2026-12-06',
    status: 'agent-checked-pending-owner',
    note: 'Yields: 40 lb = 0.30 ft³, 50 lb = 0.375 ft³, 60 lb = 0.45 ft³, 80 lb = 0.60 ft³ (90 lb = 0.675 ft³). Unit weight "approximately 140 lb/ft³". Warns to avoid partial-depth fills, which can lead to cold joints.',
  },
  'fhwa-concrete-density': {
    id: 'fhwa-concrete-density',
    label: 'Lightweight Concrete Bridge Design Primer (FHWA-HIF-19-067), §2.2.2 Density',
    publisher: 'Federal Highway Administration (FHWA)',
    url: 'https://www.fhwa.dot.gov/bridge/concrete/hif19067_Nov2021.pdf',
    checkedDate: '2026-12-06',
    status: 'agent-checked-pending-owner',
    note: '"Normal-weight concrete typically has a density in the range of 0.140 kcf to 0.155 kcf" (140–155 lb/ft³). The calculator default of 150 lb/ft³ sits inside this range and is editable.',
  },
  'asphalt-institute-faq': {
    id: 'asphalt-institute-faq',
    label: 'Engineering FAQs — "How do I determine how much asphalt is required for a project?"',
    publisher: 'Asphalt Institute',
    url: 'https://www.asphaltinstitute.org/engineering/engineering-faqs/',
    checkedDate: '2026-12-06',
    status: 'agent-checked-pending-owner',
    note: '"Asphalt Mixture typically weighs from 142 to 148 pounds per cubic foot (PCF) in-place. Use 148 PCF." Dense-graded lifts: compacted thickness 3–4× the nominal maximum aggregate size (1-1/2 to 2 in for a 1/2 in mix); static steel-wheeled rollers can properly compact lifts up to 3 in.',
  },
  'fhwa-asphalt-pavement': {
    id: 'fhwa-asphalt-pavement',
    label: 'Enhanced Durability of Asphalt Pavements through Increased In-place Density, Phase 2 (FHWA-HIF-19-052)',
    publisher: 'Federal Highway Administration (FHWA)',
    url: 'https://www.fhwa.dot.gov/pavement/asphalt/pubs/hif19052.pdf',
    checkedDate: '2026-12-06',
    status: 'agent-checked-pending-owner',
    note: 'Example: a limestone-aggregate asphalt mixture "may have a compacted density of 147 lb/ft3"; mixes made with different aggregates "can have significantly different densities".',
  },
  'nist-hb44-units': {
    id: 'nist-hb44-units',
    label: 'NIST Handbook 44 Appendix C — General Tables of Units of Measurement',
    publisher: 'National Institute of Standards and Technology (NIST)',
    url: 'https://www.nist.gov/system/files/documents/2025/12/30/appc-26-HB44-20251222.pdf',
    checkedDate: '2026-12-06',
    status: 'agent-checked-pending-owner',
    note: '27 ft³ = 1 yd³; 1 yd³ = 0.764 554 857 984 m³; 1 gallon = 231 in³. Derived here: 1 yd³ = 46,656 in³ ÷ 231 ≈ 201.97 US gallons.',
  },
  'wsdot-pavement-manual': {
    id: 'wsdot-pavement-manual',
    label: 'WSDOT Design Manual M 22-01, Chapter 620 — Exhibit 620-1 Estimating: Miscellaneous Tables',
    publisher: 'Washington State Department of Transportation (WSDOT)',
    url: 'https://wsdot.wa.gov/publications/manuals/fulltext/m22-01/620.pdf',
    checkedDate: '2026-12-06',
    status: 'agent-checked-pending-owner',
    note: 'Unit dry weight, truck measure vs compacted on roadway: crushed surfacing top course 2,850 lb/yd³ (1.43 t) vs 3,700 (1.85 t); crushed surfacing base course 2,950 (1.48 t) vs 3,700 (1.85 t); ballast 3,100 (1.55 t) vs 3,900 (1.95 t); permeable ballast 2,800 (1.40 t) truck measure. Weights are dry; correct for water content. Stockpiled material: add 10% for waste. No soil or sand bulk weights are given.',
  },
  'quikrete-sand-gravel': {
    id: 'quikrete-sand-gravel',
    label: 'Sand & Gravel Products Data Sheet — All-Purpose Sand and Premium Play Sand',
    publisher: 'QUIKRETE',
    url: 'https://www.quikrete.com/PDFs/DATA_SHEET-QUIKRETE%20Sand%20%26%20Gravel%20Products.pdf',
    checkedDate: '2026-12-06',
    status: 'agent-checked-pending-owner',
    note: 'All-Purpose Sand (No. 1152) meets ASTM C33 and is described as suitable for concrete and as underlayment for brick pavers; Premium Play Sand (No. 1113) is washed and screened for children’s sandboxes. No bag yields or densities are listed.',
  },
  'quikrete-powerloc-sand': {
    id: 'quikrete-powerloc-sand',
    label: 'Jointing Sands News Release (January 18, 2011) — PowerLoc Coverage',
    publisher: 'QUIKRETE',
    url: 'https://www.quikrete.com/media/news-releases/quikrete%20jointing%20sands.pdf',
    checkedDate: '2026-12-06',
    status: 'agent-checked-pending-owner',
    note: '"A 50-pound bag will cover 50 to 55 square feet of tumbled pavers or 85 to 95 square feet of regular pavers, depending on joint width." PowerLoc is for joints up to 1/2 inch. A 2011 release: check the current bag label.',
  },
  'bia-tech-note-10': {
    id: 'bia-tech-note-10',
    label: 'Technical Notes 10 — Dimensioning and Estimating Brick Masonry (Feb 2009)',
    publisher: 'Brick Industry Association (BIA)',
    url: 'https://www.gobrick.com/media/file/10-dimensioning-and-estimating-brick-masonry.pdf',
    checkedDate: '2026-12-06',
    status: 'agent-checked-pending-owner',
    note: 'Tables 1–2: specified brick sizes (modular 3-5/8 × 2-1/4 × 7-5/8 in for 3/8 in joints; sizes vary by maker). Table 4 (no waste): 675 modular, 655 standard, 450 Norman, 600 Roman, 300 utility brick per 100 ft². Add at least 5% brick waste and 15–25% mortar waste.',
  },
  'quikrete-mortar-1102': {
    id: 'quikrete-mortar-1102',
    label: 'Mortar Mix (No. 1102) Product Data Sheet — Bricks per Bag',
    publisher: 'QUIKRETE',
    url: 'https://www.quikrete.com/pdfs/data_sheet-mortar%20mix%201102.pdf',
    checkedDate: '2026-12-06',
    status: 'agent-checked-pending-owner',
    note: '"Each 80 lb bag … will lay up to 37 standard bricks or 13 standard … blocks." No 60 lb figure is given; this site scales it by bag weight (37 × 60 ÷ 80 = 27.75 bricks).',
  },
  'caltrans-rebar-table': {
    id: 'caltrans-rebar-table',
    label: 'Bridge Design Details 13.1 Reinforcement — Table 13.1.1 ASTM Standard Reinforcing Bar Data',
    publisher: 'California Department of Transportation (Caltrans)',
    url: 'https://dot.ca.gov/-/media/dot-media/programs/engineering/documents/bridgedesigndetails/chapter-12/202509bdd131reinforcement-a11y.pdf',
    checkedDate: '2026-12-06',
    status: 'agent-checked-pending-owner',
    note: 'Nominal diameter and weight: #3 0.375 in / 0.376 lb/ft, #4 0.500 / 0.668, #5 0.625 / 1.043, #6 0.750 / 1.502, #7 0.875 / 2.044, #8 1.000 / 2.670. Derived here: these weights imply steel at ≈490 lb/ft³ (≈7,850 kg/m³), used for the metric bar masses.',
  },
  'nist-ps20-lumber': {
    id: 'nist-ps20-lumber',
    label: 'Voluntary Product Standard PS 20-20 — American Softwood Lumber Standard (Table 3)',
    publisher: 'National Institute of Standards and Technology (NIST)',
    url: 'https://www.nist.gov/system/files/documents/2021/10/26/PS%2020-20%20Revsion%201%20October%202021.pdf',
    checkedDate: '2026-12-06',
    status: 'agent-checked-pending-owner',
    note: 'Table 3 dry dressed sizes: nominal 2 → 1-1/2 in, 4 → 3-1/2 in, 6 → 5-1/2 in, 8 → 7-1/4 in, 10 → 9-1/4 in, 12 → 11-1/4 in; 1 in boards are 3/4 in thick. §2.2 Board measure: board feet = nominal thickness (in) × nominal width (ft) × length (ft). §5.3.1: standard lengths in multiples of 0.3048 m (1 foot) or 0.6096 m (2 feet) as the grading rules specify. §5.3.2: lumber 2 in or less in nominal thickness is trimmed to not less than its nominal length and not more than 3 in over it.',
  },
  'owens-corning-duration': {
    id: 'owens-corning-duration',
    label: 'Duration Series Shingles — Installation Instructions',
    publisher: 'Owens Corning',
    url: 'https://www.owenscorning.com/en-us/roofing/install-instructions/duration-series',
    checkedDate: '2026-12-06',
    status: 'agent-checked-pending-owner',
    note: 'Covers "Standard Slopes 4:12 and Greater" and "Low Slope — 2:12 to Less than 4:12"; the low-slope band needs two layers of synthetic underlayment or a self-adhered ice & water barrier. No method is given below 2:12. Exposure 5-5/8 in.',
  },
  'owens-corning-duration-specs': {
    id: 'owens-corning-duration-specs',
    label: 'TruDefinition Duration Shingles — Technical Characteristics',
    publisher: 'Owens Corning',
    url: 'https://www.owenscorning.com/en-us/roofing/shingles/trudefinition-duration',
    checkedDate: '2026-12-06',
    status: 'agent-checked-pending-owner',
    note: 'Bundles per square: 3; coverage per square: 98.4 sq ft; shingles per square: 64; exposure 5-5/8 in. The 160 mph wind rating applies "with starter shingles installed on both the eaves and rakes." Derived here: 98.4 ÷ 3 = 32.8 sq ft per bundle.',
  },
};

export function getSource(id: string): VerifiedSource {
  const source = SOURCES[id];
  if (!source) {
    throw new Error(`Unknown source ID referenced: ${id}`);
  }
  return source;
}

export function getSources(ids: readonly string[]): VerifiedSource[] {
  return ids.map(getSource);
}
