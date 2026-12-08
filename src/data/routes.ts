import { BRAND_NAME, LAUNCH_DATE } from '../config/site.ts';

export interface FaqItem {
  question: string;
  answer: string;
}

export type RouteType = 'home' | 'directory' | 'tool' | 'trust' | 'utility';

export interface RouteMeta {
  path: `/${string}/` | '/' | '/404.html';
  title: string;
  description: string;
  published: string;
  updated: string;
  updateNote: string;
  type: RouteType;
  indexable: boolean;
  faqs?: readonly FaqItem[];
}

/*
 * Tool titles keep the part before " — " at 36 characters or fewer, so the full title stays
 * within about 60 characters with the current brand (MUST_DO B10). Every number in a FAQ
 * answer comes from src/data/sources.ts, is plain arithmetic, or is labelled as an editable
 * starting value of the calculator.
 */
export const ROUTES: readonly RouteMeta[] = [
  {
    path: '/',
    title: `${BRAND_NAME} — Construction & Material Calculators`,
    description:
      'Browser-based concrete, asphalt, earthwork, masonry, rebar, and framing calculators with live US-Metric conversion and cited engineering formulas.',
    published: LAUNCH_DATE,
    updated: LAUNCH_DATE,
    updateNote: 'Initial launch release',
    type: 'home',
    indexable: true,
  },
  {
    path: '/tools/',
    title: `All 12 Calculators Spec Index — ${BRAND_NAME}`,
    description:
      'Technical matrix of all 12 static browser construction calculators indexed by material, output units, job modes, and referenced standards.',
    published: LAUNCH_DATE,
    updated: LAUNCH_DATE,
    updateNote: 'Initial launch release',
    type: 'directory',
    indexable: true,
  },
  {
    path: '/concrete-calculator/',
    title: `Concrete Slab Calculator & Bag Count — ${BRAND_NAME}`,
    description:
      'Work out cubic yards and 40, 50, 60 or 80 lb bags for slabs, footings, columns, curbs and stairs, with published bag yields and an editable concrete weight.',
    published: LAUNCH_DATE,
    updated: LAUNCH_DATE,
    updateNote: 'Initial launch release',
    type: 'tool',
    indexable: true,
    faqs: [
      {
        question: 'How many 80 lb or 60 lb bags of concrete are in a cubic yard?',
        answer:
          'At QUIKRETE No. 1101 yields (0.60 ft³ per 80 lb bag and 0.45 ft³ per 60 lb bag), one cubic yard (27 ft³) takes 45 bags of 80 lb mix or 60 bags of 60 lb mix, before waste.',
      },
      {
        question: 'How much does a cubic yard of concrete weigh?',
        answer:
          'FHWA puts normal-weight concrete at 140 to 155 lb/ft³, so a cubic yard (27 ft³) weighs about 3,780 to 4,185 lb. At this calculator’s editable 150 lb/ft³ default it weighs 4,050 lb, just over 2 short tons.',
      },
      {
        question: 'Why does the stair formula use n(n + 1) / 2?',
        answer:
          'Solid stairs are filled down to grade, so the first step is one riser tall, the second two risers tall, and so on. Adding 1 + 2 + … + n gives n(n + 1) / 2 riser heights of concrete; using n alone would under-order a solid pour.',
      },
      {
        question: 'Should I use bagged concrete or order a ready-mix truck?',
        answer:
          'There is no fixed cut-off. QUIKRETE warns against partial-depth fills, which can cause cold joints, so if your crew cannot mix and place enough bags to fill each section to full depth, a truck is the safer choice. Ask local plants about minimum loads and short-load fees.',
      },
    ],
  },
  {
    path: '/asphalt-calculator/',
    title: `Asphalt Calculator: Tons & Millings — ${BRAND_NAME}`,
    description:
      'Estimate hot mix asphalt tons for driveways and overlays at the Asphalt Institute’s 148 lb/ft³, with editable density for millings and an optional binder line.',
    published: LAUNCH_DATE,
    updated: LAUNCH_DATE,
    updateNote: 'Initial launch release',
    type: 'tool',
    indexable: true,
    faqs: [
      {
        question: 'How many tons of asphalt are in a cubic yard?',
        answer:
          'The Asphalt Institute says asphalt mixture weighs 142 to 148 lb/ft³ in place and to use 148 for estimating. At 148 lb/ft³, a cubic yard (27 ft³) weighs 3,996 lb, about 2.0 short tons; across the range it is 1.92 to 2.0 tons.',
      },
      {
        question: 'How many square feet does a ton of asphalt cover?',
        answer:
          'At 148 lb/ft³, one short ton (2,000 lb) is about 13.5 ft³ of compacted mix. That covers roughly 81 ft² at 2 in thick, 54 ft² at 3 in or 41 ft² at 4 in, before waste.',
      },
      {
        question: 'Should I enter loose or compacted asphalt thickness?',
        answer:
          'Enter the finished, compacted thickness. The Asphalt Institute says a dense-graded lift should be 3 to 4 times the nominal maximum aggregate size once compacted (1-1/2 to 2 in for a 1/2 in mix), and that static steel-wheeled rollers can compact lifts up to 3 in.',
      },
      {
        question: 'Why is the millings (RAP) weight only a starting value?',
        answer:
          'None of the sources used on this page gives a weight for asphalt millings, so the 110 lb/ft³ preset is only a starting point. Replace it with the weight your millings supplier bills by.',
      },
    ],
  },
  {
    path: '/cubic-yard-calculator/',
    title: `Cubic Yard Calculator: Volume & Bags — ${BRAND_NAME}`,
    description:
      'Convert beds and piles to cubic yards, cubic feet, cubic meters and gallons, and count 2 or 3 cu ft bags of mulch, soil or compost for any bed shape.',
    published: LAUNCH_DATE,
    updated: LAUNCH_DATE,
    updateNote: 'Initial launch release',
    type: 'tool',
    indexable: true,
    faqs: [
      {
        question: 'How much area does a cubic yard of mulch or soil cover?',
        answer:
          'One cubic yard (27 ft³) covers 162 ft² at 2 in deep, 108 ft² at 3 in or 81 ft² at 4 in, before any settling or waste allowance.',
      },
      {
        question: 'How many 2 cu ft or 3 cu ft bags make a cubic yard?',
        answer:
          'A cubic yard is 27 ft³, so it fills exactly 13.5 bags of 2 cu ft (buy 14) or 9 bags of 3 cu ft.',
      },
      {
        question: 'How many 5-gallon buckets are in a cubic yard?',
        answer:
          'NIST Handbook 44 defines the US gallon as 231 in³, so a cubic yard (46,656 in³) is about 201.97 gallons, or roughly 40 five-gallon buckets filled level.',
      },
      {
        question: 'Why is a cubic yard not the same as a ton?',
        answer:
          'Cubic yards measure volume and tons measure weight. A yard of bark mulch weighs far less than a yard of gravel or wet clay, so use the Stone & Gravel, Sand or Fill Dirt calculators when a material is sold by the ton.',
      },
    ],
  },
  {
    path: '/fill-dirt-calculator/',
    title: `Fill Dirt Calculator: Yards & Tons — ${BRAND_NAME}`,
    description:
      'Work out fill dirt in loose and compacted cubic yards, estimated tons and truck loads, with editable soil weights and a settling allowance you can change.',
    published: LAUNCH_DATE,
    updated: LAUNCH_DATE,
    updateNote: 'Initial launch release',
    type: 'tool',
    indexable: true,
    faqs: [
      {
        question: 'How do you calculate cubic yards of dirt?',
        answer:
          'Multiply length × width × depth in feet to get cubic feet, then divide by 27 (27 ft³ = 1 yd³). For example, a 20 × 10 ft area filled 6 in deep is 100 ft³, or 3.70 yd³ before any compaction allowance.',
      },
      {
        question: 'Does fill dirt go under topsoil or on top?',
        answer:
          'Fill dirt goes underneath to raise the grade, and topsoil goes on top where you plan to seed or plant. Enter each layer separately so you can order them as separate materials.',
      },
      {
        question: 'How much extra fill should I order for compaction?',
        answer:
          'It depends on the soil, its moisture and how it is compacted, and none of the sources used here gives a single figure. The calculator’s 15% allowance is only a starting value; ask your supplier or site engineer for a figure that fits your material.',
      },
      {
        question: 'How many cubic yards fit in a dump truck?',
        answer:
          'It depends on the truck and on road weight limits, so the truck-capacity field starts empty. Enter the yards your hauler quotes per load and the calculator works out the number of loads.',
      },
    ],
  },
  {
    path: '/sand-calculator/',
    title: `Sand Calculator: Yards, Tons & Bags — ${BRAND_NAME}`,
    description:
      'Estimate sand for sandboxes, paver bedding and polymeric joints in cubic yards, tons and 50 lb bags, with editable sand weights and published joint-sand coverage.',
    published: LAUNCH_DATE,
    updated: LAUNCH_DATE,
    updateNote: 'Initial launch release',
    type: 'tool',
    indexable: true,
    faqs: [
      {
        question: 'How many 50 lb bags of sand are in a cubic yard?',
        answer:
          'At the calculator’s dry starting value of 100 lb/ft³ (2,700 lb per cubic yard), one cubic yard is 54 bags of 50 lb. Damp and wet sand weigh more per cubic foot, so check the weight your supplier uses.',
      },
      {
        question: 'How much area does a 50 lb bag of polymeric sand cover?',
        answer:
          'QUIKRETE’s jointing-sand release says one 50 lb bag of PowerLoc covers 50 to 55 ft² of tumbled pavers or 85 to 95 ft² of regular pavers, depending on joint width. Check the current bag label for your product.',
      },
      {
        question: 'Can play sand be used under pavers?',
        answer:
          'QUIKRETE describes its All-Purpose Sand (ASTM C33) as suitable as underlayment for brick pavers, while its Premium Play Sand is washed and screened for children’s sandboxes. Use the bedding sand your paver maker specifies.',
      },
    ],
  },
  {
    path: '/stone-calculator/',
    title: `Stone & Gravel Calculator by the Ton — ${BRAND_NAME}`,
    description:
      'Work out gravel and stone in tons, cubic yards and bags for driveways, drains and beds, with editable rock weights and WSDOT loose vs. compacted figures.',
    published: LAUNCH_DATE,
    updated: LAUNCH_DATE,
    updateNote: 'Initial launch release',
    type: 'tool',
    indexable: true,
    faqs: [
      {
        question: 'How many cubic yards are in a ton of gravel?',
        answer:
          'Divide 1 by the material’s tons per cubic yard. WSDOT lists crushed surfacing base course at 1.48 tons per yd³ loose (truck measure), so 1 ton is about 0.68 yd³; at the calculator’s 1.50 crusher-run starting value it is about 0.67 yd³. Check your supplier’s scale ticket.',
      },
      {
        question: 'Is gravel sold loose or compacted?',
        answer:
          'It is sold by the ton or by the loose yard, but a compacted layer holds more material. WSDOT lists crushed surfacing base course at 2,950 lb/yd³ loose and 3,700 lb/yd³ compacted, so one compacted yard takes about 1.25 loose yards.',
      },
      {
        question: 'What is the difference between #57 stone and crusher run?',
        answer:
          '#57 stone is a washed, single-size crushed stone with little fine material, so water drains through it. Crusher run keeps the stone dust in, so it packs into a firm base for driveways and paths.',
      },
    ],
  },
  {
    path: '/brick-calculator/',
    title: `Brick Calculator with Mortar Bags — ${BRAND_NAME}`,
    description:
      'Count bricks for walls in 9 US sizes or UK metric brick, subtract openings, and get 60 or 80 lb mortar bags from BIA tables and QUIKRETE mortar yields.',
    published: LAUNCH_DATE,
    updated: LAUNCH_DATE,
    updateNote: 'Initial launch release',
    type: 'tool',
    indexable: true,
    faqs: [
      {
        question: 'How many bricks per square foot with a 3/8 in joint?',
        answer:
          'A modular brick (7-5/8 × 2-1/4 in) plus a 3/8 in joint takes up 8 × 2-5/8 in, or 21 in², so the calculator gives 144 ÷ 21 = 6.857 bricks per ft². BIA Technical Note 10 lists 675 per 100 ft² (6.75 per ft²) for modular brick; both are before waste.',
      },
      {
        question: 'How many bags of mortar do I need for 1,000 bricks?',
        answer:
          'QUIKRETE says an 80 lb bag of No. 1102 Mortar Mix lays up to 37 standard bricks, so 1,000 bricks need at least 28 bags (1,000 ÷ 37 = 27.03, rounded up). BIA recommends 15 to 25% mortar waste, which brings it to about 32 to 34 bags.',
      },
      {
        question: 'How many UK bricks are in a square metre?',
        answer:
          'With the calculator’s UK preset (215 × 65 mm face) and a 10 mm joint, each brick takes up 225 × 75 mm, or 0.016875 m². One square metre of single-skin wall therefore needs 1 ÷ 0.016875 = 59.26 bricks before waste.',
      },
    ],
  },
  {
    path: '/rebar-calculator/',
    title: `Rebar Calculator: Grid Bars & Weight — ${BRAND_NAME}`,
    description:
      'Count slab and footing rebar with the +1 closing bar and editable laps, then get stock bars and weight for #3–#8 or 8–25 mm bars in lb or kg.',
    published: LAUNCH_DATE,
    updated: LAUNCH_DATE,
    updateNote: 'Initial launch release',
    type: 'tool',
    indexable: true,
    faqs: [
      {
        question: 'Why does the bar count add 1?',
        answer:
          'Bars sit at both edges of the grid, like fence posts. floor(span after cover ÷ spacing) counts the gaps between bars, and adding 1 closes the far edge, so you are not one bar short in each direction.',
      },
      {
        question: 'How much does rebar weigh per foot?',
        answer:
          'Caltrans Table 13.1.1 lists ASTM bars at 0.376 lb/ft for #3, 0.668 for #4, 1.043 for #5 and 1.502 for #6. That makes #5 about 56% heavier per foot than #4.',
      },
      {
        question: 'When does the calculator add lap splices?',
        answer:
          'Only when a run is longer than your stock bar. Each splice adds the bar diameter times your lap multiple; the 40d default gives 20 in for #4 bar, but the required lap length comes from your drawings or engineer.',
      },
    ],
  },
  {
    path: '/rafter-calculator/',
    title: `Rafter Calculator: Length & Cuts — ${BRAND_NAME}`,
    description:
      'Find gable and shed rafter length from span and pitch, with ridge deduction, overhang, plumb and seat cut angles, and the stock length to buy.',
    published: LAUNCH_DATE,
    updated: LAUNCH_DATE,
    updateNote: 'Initial launch release',
    type: 'tool',
    indexable: true,
    faqs: [
      {
        question: 'How do you calculate rafter length?',
        answer:
          'Find the run (half the span minus half the ridge thickness on a gable), multiply it by √(1 + (pitch ÷ 12)²), then add the horizontal overhang times the same factor. A 24 ft span at 6/12 with a 1-1/2 in ridge gives an 11.9375 ft run and a 13.35 ft rafter before overhang.',
      },
      {
        question: 'What happens if you skip the ridge board deduction?',
        answer:
          'Each rafter ends up 3/4 in of run too long (half of a 1-1/2 in dressed 2× ridge), which is 0.75 in times the length factor along the slope, and the birdsmouth lands off the wall plate.',
      },
      {
        question: 'Does this calculator size rafters (2×6, 2×8, 2×10)?',
        answer:
          'No. It solves geometry and stock length only. Rafter size and grade depend on snow and dead loads, spacing, species and the rafter span tables in your local building code.',
      },
    ],
  },
  {
    path: '/stud-calculator/',
    title: `Wall Stud & Framing Calculator — ${BRAND_NAME}`,
    description:
      'Estimate wall studs at 16 or 24 in on center, plus corners, T-junctions, king and jack studs, headers and plates, with waste rounded to whole studs.',
    published: LAUNCH_DATE,
    updated: LAUNCH_DATE,
    updateNote: 'Initial launch release',
    type: 'tool',
    indexable: true,
    faqs: [
      {
        question: 'How many studs do I need for a wall?',
        answer:
          'Divide the wall length by the stud spacing, round up and add 1, then add the extra studs for corners, T-junctions and openings. A 41 ft wall at 16 in on center has 32 field studs plus 18 extras, or 55 studs with 10% waste.',
      },
      {
        question: 'Why is a precut stud 92-5/8 in for an 8 ft wall?',
        answer:
          'The plates make up the difference. A bottom plate and a double top plate are 3 × 1-1/2 in = 4-1/2 in (dressed 2× thickness per NIST PS 20), so a 92-5/8 in stud gives a 97-1/8 in framed wall. Precut lengths vary by supplier, so check yours.',
      },
      {
        question: 'How many extra studs go at corners and openings?',
        answer:
          'This calculator adds 2 studs per corner, 2 per T-junction and 4 per door or window (2 king + 2 jack). Change the counts if your framing plan uses a different corner or opening detail.',
      },
    ],
  },
  {
    path: '/shingle-roof-calculator/',
    title: `Shingle Calculator: Squares, Bundles — ${BRAND_NAME}`,
    description:
      'Turn roof footprint and pitch into squares and shingle bundles, plus starter, ridge cap, underlayment and drip edge, using Owens Corning bundle coverage.',
    published: LAUNCH_DATE,
    updated: LAUNCH_DATE,
    updateNote: 'Initial launch release',
    type: 'tool',
    indexable: true,
    faqs: [
      {
        question: 'How many bundles of shingles are in a square?',
        answer:
          'For Owens Corning TruDefinition Duration, 3 bundles make a square that covers 98.4 ft² (64 shingles), or 32.8 ft² per bundle. Other products differ, so enter the coverage printed on your wrapper.',
      },
      {
        question: 'How many squares is my roof?',
        answer:
          'Divide the sloped roof area, with waste, by 100 ft². In the worked example, 2,000 ft² of footprint at 6/12 with 10% waste comes to 2,459.7 ft², or 24.6 squares, so you would order 25.',
      },
      {
        question: 'Why multiply roof footprint by the pitch factor?',
        answer:
          'A sloped roof has more surface than the flat area under it: a 6/12 roof is 11.8% larger and a 12/12 roof is 41.4% larger. Multiply by √(1 + (pitch ÷ 12)²), never divide.',
      },
      {
        question: 'What changes on a low-slope shingle roof?',
        answer:
          'Owens Corning’s Duration instructions treat 2:12 to less than 4:12 as low slope and call for two layers of synthetic underlayment or a self-adhered ice & water barrier. They give no shingle method below 2:12, so the calculator warns you there.',
      },
    ],
  },
  {
    path: '/linear-foot-calculator/',
    title: `Linear Foot Calculator: Sq Ft to LF — ${BRAND_NAME}`,
    description:
      'Add up board and trim runs in mixed units, or convert square feet to linear feet using actual dressed board widths and spacing gaps.',
    published: LAUNCH_DATE,
    updated: LAUNCH_DATE,
    updateNote: 'Initial launch release',
    type: 'tool',
    indexable: true,
    faqs: [
      {
        question: 'How do you calculate linear feet?',
        answer:
          'Measure each piece or run in feet, multiply by how many you need and add them up. Convert inches by dividing by 12 and yards by multiplying by 3, so 3 ft + 24 in + 2 yd = 11 linear feet.',
      },
      {
        question: 'How do you convert square feet to linear feet?',
        answer:
          'Add the board’s actual width and any gap in inches, divide by 12 to get feet, then divide the square footage by that number. For 100 ft² of 1×6 boards with no gap: 100 ÷ (5.5 ÷ 12) = 218.2 linear feet.',
      },
      {
        question: 'Why does a 1×6 use 5.5 in instead of 6 in?',
        answer:
          'Under NIST PS 20, a nominal 6 in board is 5-1/2 in wide when dressed dry. Using 6 in would leave you about 8.3% short on linear feet, before waste.',
      },
      {
        question: 'Is there a difference between a linear foot and a lineal foot?',
        answer:
          'No. Both mean 12 inches measured along the length of a board, trim piece, pipe or fence rail; the two spellings are used interchangeably.',
      },
    ],
  },
  {
    path: '/about/',
    title: `About & AI Disclosure — ${BRAND_NAME}`,
    description:
      'Meet founder Karan Kumar and read how our static construction calculators are specified, built with AI coding tools, tested, and verified.',
    published: LAUNCH_DATE,
    updated: LAUNCH_DATE,
    updateNote: 'Initial launch release',
    type: 'trust',
    indexable: true,
  },
  {
    path: '/editorial-policy/',
    title: `Editorial & Source Policy — ${BRAND_NAME}`,
    description:
      'How formulas, free technical standards, unit-test gates, optional user-entered prices, and material page update dates are managed.',
    published: LAUNCH_DATE,
    updated: LAUNCH_DATE,
    updateNote: 'Initial launch release',
    type: 'trust',
    indexable: true,
  },
  {
    path: '/contact/',
    title: `Contact & Bug Reports — ${BRAND_NAME}`,
    description:
      'Direct owner contact details and structured checklist for reporting formula bugs, source mismatches, or unit conversion issues.',
    published: LAUNCH_DATE,
    updated: LAUNCH_DATE,
    updateNote: 'Initial launch release',
    type: 'trust',
    indexable: true,
  },
  {
    path: '/privacy-policy/',
    title: `Privacy Policy — ${BRAND_NAME}`,
    description:
      'Static browser-only calculation disclosure, local preference storage, hosting edge logs, and analytics or advertising status.',
    published: LAUNCH_DATE,
    updated: LAUNCH_DATE,
    updateNote: 'Initial launch release',
    type: 'trust',
    indexable: true,
  },
  {
    path: '/terms/',
    title: `Terms & Engineering Disclaimer — ${BRAND_NAME}`,
    description:
      'Terms governing preliminary planning use of construction calculators and important structural engineering and local code disclaimers.',
    published: LAUNCH_DATE,
    updated: LAUNCH_DATE,
    updateNote: 'Initial launch release',
    type: 'trust',
    indexable: true,
  },
  {
    path: '/404.html',
    title: `Page Not Found — ${BRAND_NAME}`,
    description: 'The requested calculator or documentation page could not be found.',
    published: LAUNCH_DATE,
    updated: LAUNCH_DATE,
    updateNote: 'Initial launch release',
    type: 'utility',
    indexable: false,
  },
];

export function getRoute(path: RouteMeta['path']): RouteMeta {
  const found = ROUTES.find((r) => r.path === path);
  if (!found) {
    throw new Error(`Route not found in src/data/routes.ts: ${path}`);
  }
  return found;
}

export function getIndexableRoutes(): RouteMeta[] {
  return ROUTES.filter((r) => r.indexable);
}
