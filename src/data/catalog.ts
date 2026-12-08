export type JobPhaseId =
  | 'earthwork'
  | 'concrete-paving'
  | 'masonry-steel'
  | 'framing-roof';

export type OutputFilterKey = 'volume' | 'weight' | 'count' | 'linear';

export interface JobPhaseMeta {
  id: JobPhaseId;
  eyebrow: string;
  title: string;
  summary: string;
}

export interface ToolCatalogEntry {
  slug: string;
  path: `/${string}/`;
  name: string;
  shortTitle: string;
  phase: JobPhaseId;
  shortScope: string;
  outputChips: readonly string[];
  outputFilters: readonly OutputFilterKey[];
  modesSummary: string;
  unitSystems: string;
  standardLabel: string;
  iconId: string;
  keywords: readonly string[];
  relatedSlugs: readonly string[];
}

export const JOB_PHASES: readonly JobPhaseMeta[] = [
  {
    id: 'earthwork',
    eyebrow: 'Phase 01 · Site Prep & Bulk',
    title: 'Earthwork, Soil & Aggregates',
    summary: 'Grading fill, landscape beds, bedding sand, and crushed rock tonnage.',
  },
  {
    id: 'concrete-paving',
    eyebrow: 'Phase 02 · Flatwork & Paving',
    title: 'Concrete & Asphalt',
    summary: 'Slabs, footings, round piers, stair pours, bags, and asphalt tonnage.',
  },
  {
    id: 'masonry-steel',
    eyebrow: 'Phase 03 · Masonry & Steel',
    title: 'Brick & Rebar Reinforcement',
    summary: 'Running-bond clay walls, mortar yields, slab mats, and ASTM or metric rebar weights.',
  },
  {
    id: 'framing-roof',
    eyebrow: 'Phase 04 · Carpentry & Envelope',
    title: 'Wall Framing, Roofs & Lumber',
    summary: 'Stud wall takeoffs, common rafters, pitched shingle squares, and linear board runs.',
  },
];

export const TOOL_CATALOG: readonly ToolCatalogEntry[] = [
  {
    slug: 'concrete-calculator',
    path: '/concrete-calculator/',
    name: 'Concrete Calculator',
    shortTitle: 'Concrete Volume & Bags',
    phase: 'concrete-paving',
    shortScope: 'Slabs, footings, columns, stairs & bags',
    outputChips: ['yd³ / m³', '40–80 lb bags', 'Site-mix'],
    outputFilters: ['volume', 'count', 'weight'],
    modesSummary: 'Slab, Footing, Column, Curb, Solid Stairs, Multi-Section',
    unitSystems: 'US (ft/in/yd) · Metric (m/cm/kg)',
    standardLabel: 'QUIKRETE bag yields & FHWA density',
    iconId: 'icon-concrete',
    keywords: ['slab', 'patio', 'footing', 'sonotube', 'stairs', 'ready-mix', 'bags', 'concrete'],
    relatedSlugs: ['rebar-calculator', 'stone-calculator', 'cubic-yard-calculator', 'fill-dirt-calculator'],
  },
  {
    slug: 'asphalt-calculator',
    path: '/asphalt-calculator/',
    name: 'Asphalt Calculator',
    shortTitle: 'Asphalt & Millings',
    phase: 'concrete-paving',
    shortScope: 'HMA driveways, overlays & RAP millings',
    outputChips: ['Short tons', 'Tonnes', 'Binder %'],
    outputFilters: ['weight', 'volume'],
    modesSummary: 'Multi-Section Rect/Circle/Triangle, Overlay, Binder Toggle',
    unitSystems: 'US (ft/in/tons) · Metric (m/mm/t)',
    standardLabel: 'Asphalt Institute & FHWA density',
    iconId: 'icon-asphalt',
    keywords: ['asphalt', 'bitumen', 'driveway', 'pavement', 'millings', 'rap', 'hma', 'tons'],
    relatedSlugs: ['stone-calculator', 'concrete-calculator', 'cubic-yard-calculator', 'fill-dirt-calculator'],
  },
  {
    slug: 'cubic-yard-calculator',
    path: '/cubic-yard-calculator/',
    name: 'Cubic Yard Calculator',
    shortTitle: 'Bulk Landscape Yardage',
    phase: 'earthwork',
    shortScope: 'Soil, mulch, bark & volume conversions',
    outputChips: ['yd³ / ft³', 'm³ / gal', '2–3 ft³ bags'],
    outputFilters: ['volume', 'count'],
    modesSummary: 'Rectangle, Circle / Tree Ring, Triangle, Direct Converter',
    unitSystems: 'US (ft/in/yd) · Metric (m/cm)',
    standardLabel: 'NIST Handbook 44 unit conversions',
    iconId: 'icon-cube',
    keywords: ['cubic yard', 'yardage', 'mulch', 'bark', 'topsoil', 'compost', 'tree ring', 'gallons'],
    relatedSlugs: ['fill-dirt-calculator', 'stone-calculator', 'sand-calculator', 'concrete-calculator'],
  },
  {
    slug: 'fill-dirt-calculator',
    path: '/fill-dirt-calculator/',
    name: 'Fill Dirt Calculator',
    shortTitle: 'Fill Dirt & Settling',
    phase: 'earthwork',
    shortScope: 'Sloped grading, backfill & compaction',
    outputChips: ['Loose yd³', 'Tons', 'Truckloads'],
    outputFilters: ['volume', 'weight'],
    modesSummary: 'Uniform/Sloped Grade, Trapezoid, Settling %, Truck Capacity',
    unitSystems: 'US (ft/in/yd) · Metric (m/cm/t)',
    standardLabel: 'NIST unit conversions; editable soil weights',
    iconId: 'icon-dirt',
    keywords: ['fill dirt', 'dirt', 'soil', 'grading', 'backfill', 'slope', 'compaction', 'topsoil'],
    relatedSlugs: ['cubic-yard-calculator', 'stone-calculator', 'sand-calculator', 'concrete-calculator'],
  },
  {
    slug: 'sand-calculator',
    path: '/sand-calculator/',
    name: 'Sand Calculator',
    shortTitle: 'Sand & Paver Joints',
    phase: 'earthwork',
    shortScope: 'Sandbox, paver bedding & polymeric joints',
    outputChips: ['yd³ / tons', '50 lb bags', 'Polymeric'],
    outputFilters: ['volume', 'weight', 'count'],
    modesSummary: 'General/Sandbox, 1" Paver Bedding, Polymeric Joint Lookup',
    unitSystems: 'US (ft/in/lb) · Metric (m/mm/kg)',
    standardLabel: 'QUIKRETE coverage & data sheets',
    iconId: 'icon-sand',
    keywords: ['sand', 'paver', 'bedding', 'polymeric', 'sandbox', 'play sand', 'mason sand', 'tons'],
    relatedSlugs: ['stone-calculator', 'fill-dirt-calculator', 'cubic-yard-calculator', 'brick-calculator'],
  },
  {
    slug: 'stone-calculator',
    path: '/stone-calculator/',
    name: 'Stone & Gravel Calculator',
    shortTitle: 'Stone & Gravel Tons',
    phase: 'earthwork',
    shortScope: '#57, crusher run, river rock & lava stone',
    outputChips: ['Tons (0.5)', 'yd³ / m³', '50 lb bags'],
    outputFilters: ['weight', 'volume', 'count'],
    modesSummary: '8 Aggregate Presets + Custom Density, Multi-Area',
    unitSystems: 'US (ft/in/tons) · Metric (m/cm/t)',
    standardLabel: 'WSDOT aggregate unit weights',
    iconId: 'icon-stone',
    keywords: ['stone', 'gravel', 'rock', '57 stone', 'crusher run', 'river rock', 'lava rock', 'aggregate'],
    relatedSlugs: ['sand-calculator', 'asphalt-calculator', 'fill-dirt-calculator', 'cubic-yard-calculator'],
  },
  {
    slug: 'brick-calculator',
    path: '/brick-calculator/',
    name: 'Brick Calculator',
    shortTitle: 'Brick & Mortar Walls',
    phase: 'masonry-steel',
    shortScope: '9 BIA sizes, UK metric, openings & mortar',
    outputChips: ['Bricks', 'Mortar bags', 'Single/Double'],
    outputFilters: ['count', 'weight'],
    modesSummary: 'Multi-Wall, Opening Cutouts, 9 BIA + UK Metric, Wythe Toggle',
    unitSystems: 'US (ft/in/lb) · UK Metric (m/mm/kg)',
    standardLabel: 'BIA Technical Note 10 & QUIKRETE mortar yield',
    iconId: 'icon-brick',
    keywords: ['brick', 'masonry', 'mortar', 'modular', 'uk brick', 'wythe', 'wall', 'openings'],
    relatedSlugs: ['sand-calculator', 'concrete-calculator', 'rebar-calculator', 'linear-foot-calculator'],
  },
  {
    slug: 'rebar-calculator',
    path: '/rebar-calculator/',
    name: 'Rebar Calculator',
    shortTitle: 'Rebar Grid & Splices',
    phase: 'masonry-steel',
    shortScope: 'Slab mats, +1 closing bar, 40d laps & kg/lb',
    outputChips: ['Stock bars', 'lb / kg', '40d lap'],
    outputFilters: ['count', 'weight', 'linear'],
    modesSummary: 'Slab Grid (Single/Double Mat), Continuous Footing + Ties',
    unitSystems: 'US ASTM (#3–#8) · Metric (8–25 mm)',
    standardLabel: 'ASTM bar weights (Caltrans table)',
    iconId: 'icon-rebar',
    keywords: ['rebar', 'reinforcement', 'steel', 'grid', 'lap splice', 'footing', 'astm', 'mesh'],
    relatedSlugs: ['concrete-calculator', 'brick-calculator', 'stud-calculator', 'linear-foot-calculator'],
  },
  {
    slug: 'rafter-calculator',
    path: '/rafter-calculator/',
    name: 'Rafter Calculator',
    shortTitle: 'Common Roof Rafters',
    phase: 'framing-roof',
    shortScope: 'Gable/shed runs, ridge deduction & cuts',
    outputChips: ['Cut length', 'Plumb/Seat °', 'Stock board'],
    outputFilters: ['linear', 'count'],
    modesSummary: 'Gable (half-ridge) vs Shed, Pitch X/12 / Deg / % / Rise',
    unitSystems: 'US (ft/in) · Metric (m/mm)',
    standardLabel: 'Roof geometry & NIST PS 20 lumber',
    iconId: 'icon-rafter',
    keywords: ['rafter', 'roof pitch', 'roof slope', 'gable', 'shed', 'plumb cut', 'birdsmouth', '4/12', '6/12'],
    relatedSlugs: ['shingle-roof-calculator', 'stud-calculator', 'linear-foot-calculator', 'rebar-calculator'],
  },
  {
    slug: 'stud-calculator',
    path: '/stud-calculator/',
    name: 'Stud Calculator',
    shortTitle: 'Wall Studs & Plates',
    phase: 'framing-roof',
    shortScope: '16"/24" OC framing, corners, T-walls & headers',
    outputChips: ['Total studs', 'Plates LF', 'Precut in'],
    outputFilters: ['count', 'linear'],
    modesSummary: 'Multi-Wall, Corners, T-Junctions, Doors/Windows, 2x4/2x6',
    unitSystems: 'US (ft/in) · Metric (m/mm)',
    standardLabel: 'NIST PS 20 lumber sizes',
    iconId: 'icon-stud',
    keywords: ['stud', 'wall framing', '16 oc', '24 oc', 'top plate', 'precut', '92-5/8', 'headers'],
    relatedSlugs: ['linear-foot-calculator', 'rafter-calculator', 'shingle-roof-calculator', 'brick-calculator'],
  },
  {
    slug: 'shingle-roof-calculator',
    path: '/shingle-roof-calculator/',
    name: 'Shingle Calculator',
    shortTitle: 'Shingle Bundles & Trim',
    phase: 'framing-roof',
    shortScope: 'Pitched squares, bundles, ridge & underlayment',
    outputChips: ['Squares', 'Bundles', 'Ridge/Starter'],
    outputFilters: ['count', 'linear'],
    modesSummary: 'Multi-Plane Footprint, Pitch Multiplier, 3-Tab/Arch/Designer',
    unitSystems: 'US (ft/squares) · Metric (m/m²)',
    standardLabel: 'Owens Corning Duration specs',
    iconId: 'icon-shingle',
    keywords: ['shingle', 'roofing', 'bundles', 'squares', 'pitch multiplier', 'ridge cap', 'underlayment'],
    relatedSlugs: ['rafter-calculator', 'linear-foot-calculator', 'stud-calculator', 'concrete-calculator'],
  },
  {
    slug: 'linear-foot-calculator',
    path: '/linear-foot-calculator/',
    name: 'Linear Foot Calculator',
    shortTitle: 'Linear Feet & Widths',
    phase: 'framing-roof',
    shortScope: 'Multi-unit board runs & sq ft to LF by width',
    outputChips: ['Linear ft', 'Stock boards', 'Sq ft ↔ LF'],
    outputFilters: ['linear', 'count'],
    modesSummary: 'Multi-Length Run Adder + Stock Cuts, Sq Ft ↔ LF w/ Actual Width',
    unitSystems: 'US (ft/in/yd) · Metric (m/cm)',
    standardLabel: 'NIST PS 20 dressed lumber widths',
    iconId: 'icon-linear',
    keywords: ['linear foot', 'lineal feet', 'sq ft to linear ft', 'decking', 'actual width', 'boards', 'trim'],
    relatedSlugs: ['stud-calculator', 'rafter-calculator', 'shingle-roof-calculator', 'rebar-calculator'],
  },
];

export function getToolBySlug(slug: string): ToolCatalogEntry | undefined {
  return TOOL_CATALOG.find((item) => item.slug === slug);
}

export function getToolsByPhase(phase: JobPhaseId): ToolCatalogEntry[] {
  return TOOL_CATALOG.filter((item) => item.phase === phase);
}
