import {
  ceilSafe,
  clampNonNegative,
  cuFtToCuM,
  cuFtToCuYd,
  lbToKg,
  lbToShortTons,
  roundClean,
  toFeet,
  type LengthUnit,
} from '@/lib/units.ts';

export type ConcreteShape = 'slab' | 'footing' | 'column' | 'curb' | 'stairs';

export type ConcreteMixRatio = '1:2:3' | '1:1.5:3' | '1:2:4';

export interface ConcreteSectionInput {
  id: string;
  label: string;
  shape: ConcreteShape;
  quantity: number;
  length: number;
  lengthUnit: LengthUnit;
  width: number;
  widthUnit: LengthUnit;
  thickness: number;
  thicknessUnit: LengthUnit;
  diameter: number;
  diameterUnit: LengthUnit;
  curbHeight: number;
  curbWidth: number;
  gutterWidth: number;
  gutterThickness: number;
  curbUnit: LengthUnit;
  steps: number;
  riser: number;
  tread: number;
  stairStepUnit: LengthUnit;
  platformDepth: number;
  platformUnit: LengthUnit;
}

export interface ConcreteCalcInput {
  sections: readonly ConcreteSectionInput[];
  wastePct: number;
  densityLbPerCuFt: number; // Default 150 lb/ft³ (editable)
  mixRatio: ConcreteMixRatio;
  dryBulkFactor: number; // Editable starting value 1.54 (unverified; see docs/REVIEW_LOG.md)
  cementSackCuFt?: number; // Editable starting value 1.0 ft³ per 94 lb sack (unverified)
  metricBagYieldCuM: number; // Editable metric bag yield (e.g., 0.014 m³ for ~30 kg)
}

export interface ConcreteSectionResult {
  id: string;
  label: string;
  shape: ConcreteShape;
  unitVolumeCuFt: number;
  totalVolumeCuFt: number;
}

export interface ConcreteCalcResult {
  sections: ConcreteSectionResult[];
  netCuFt: number;
  wasteCuFt: number;
  totalCuFt: number;
  totalCuYd: number;
  suggestedOrderCuYd: number;
  totalCuM: number;
  weightLb: number;
  weightShortTons: number;
  weightKg: number;
  bags40Lb: number;
  bags50Lb: number;
  bags60Lb: number;
  bags80Lb: number;
  bagsMetric: number;
  siteMix: {
    dryVolumeCuFt: number;
    cementCuFt: number;
    cement94LbBags: number;
    sandCuFt: number;
    gravelCuFt: number;
  };
}

/**
 * Standard QUIKRETE No. 1101 pre-mixed concrete bag yields in cubic feet.
 */
export const CONCRETE_BAG_YIELD_CUFT = {
  lb40: 0.3,
  lb50: 0.375,
  lb60: 0.45,
  lb80: 0.6,
} as const;

export const DEFAULT_CONCRETE_DENSITY_PCF = 150;
export const DEFAULT_DRY_BULK_FACTOR = 1.54;

export function computeSectionCuFt(section: ConcreteSectionInput): number {
  const qty = clampNonNegative(section.quantity);
  if (qty <= 0) return 0;

  let singleCuFt = 0;

  if (section.shape === 'slab' || section.shape === 'footing') {
    const l = toFeet(section.length, section.lengthUnit);
    const w = toFeet(section.width, section.widthUnit);
    const t = toFeet(section.thickness, section.thicknessUnit);
    singleCuFt = l * w * t;
  } else if (section.shape === 'column') {
    const d = toFeet(section.diameter, section.diameterUnit);
    const h = toFeet(section.thickness, section.thicknessUnit);
    const radius = d / 2;
    singleCuFt = Math.PI * radius * radius * h;
  } else if (section.shape === 'curb') {
    const len = toFeet(section.length, section.lengthUnit);
    const cH = toFeet(section.curbHeight, section.curbUnit);
    const cW = toFeet(section.curbWidth, section.curbUnit);
    const gW = toFeet(section.gutterWidth, section.curbUnit);
    const gT = toFeet(section.gutterThickness, section.curbUnit);
    singleCuFt = (cH * cW + gW * gT) * len;
  } else if (section.shape === 'stairs') {
    const n = Math.floor(clampNonNegative(section.steps));
    const widthFt = toFeet(section.width, section.widthUnit);
    const riserFt = toFeet(section.riser, section.stairStepUnit);
    const treadFt = toFeet(section.tread, section.stairStepUnit);
    const platformFt = toFeet(section.platformDepth, section.platformUnit);
    // Solid fill stairs: each step sits atop previous steps -> triangular sum n(n+1)/2
    const stepsVolume = widthFt * treadFt * riserFt * ((n * (n + 1)) / 2);
    const platformVolume = widthFt * platformFt * (n * riserFt);
    singleCuFt = stepsVolume + platformVolume;
  }

  return clampNonNegative(singleCuFt) * qty;
}

const RATIO_PARTS: Record<ConcreteMixRatio, [number, number, number]> = {
  '1:1.5:3': [1, 1.5, 3],
  '1:2:3': [1, 2, 3],
  '1:2:4': [1, 2, 4],
};

export function calculateConcrete(input: ConcreteCalcInput): ConcreteCalcResult {
  const wastePct = clampNonNegative(input.wastePct);
  const density =
    input.densityLbPerCuFt > 0 ? input.densityLbPerCuFt : DEFAULT_CONCRETE_DENSITY_PCF;
  const dryFactor = input.dryBulkFactor > 0 ? input.dryBulkFactor : DEFAULT_DRY_BULK_FACTOR;
  const metricYield = input.metricBagYieldCuM > 0 ? input.metricBagYieldCuM : 0.014;

  const sectionResults: ConcreteSectionResult[] = input.sections.map((sec) => {
    const qty = clampNonNegative(sec.quantity);
    const total = computeSectionCuFt(sec);
    const unit = qty > 0 ? total / qty : 0;
    return {
      id: sec.id,
      label: sec.label,
      shape: sec.shape,
      unitVolumeCuFt: unit,
      totalVolumeCuFt: total,
    };
  });

  const netCuFt = sectionResults.reduce((acc, s) => acc + s.totalVolumeCuFt, 0);
  const wasteCuFt = netCuFt * (wastePct / 100);
  const totalCuFt = netCuFt + wasteCuFt;

  const totalCuYd = cuFtToCuYd(totalCuFt);
  const totalCuM = cuFtToCuM(totalCuFt);
  const suggestedOrderCuYd = totalCuYd > 0 ? ceilSafe(totalCuYd, 0.25) : 0;

  const weightLb = totalCuFt * density;
  const weightShortTons = lbToShortTons(weightLb);
  const weightKg = lbToKg(weightLb);

  const bags40Lb = totalCuFt > 0 ? ceilSafe(totalCuFt / CONCRETE_BAG_YIELD_CUFT.lb40, 1) : 0;
  const bags50Lb = totalCuFt > 0 ? ceilSafe(totalCuFt / CONCRETE_BAG_YIELD_CUFT.lb50, 1) : 0;
  const bags60Lb = totalCuFt > 0 ? ceilSafe(totalCuFt / CONCRETE_BAG_YIELD_CUFT.lb60, 1) : 0;
  const bags80Lb = totalCuFt > 0 ? ceilSafe(totalCuFt / CONCRETE_BAG_YIELD_CUFT.lb80, 1) : 0;
  const bagsMetric = totalCuM > 0 ? ceilSafe(totalCuM / metricYield, 1) : 0;

  const [cPart, sPart, gPart] = RATIO_PARTS[input.mixRatio];
  const partSum = cPart + sPart + gPart;
  const dryVolumeCuFt = totalCuFt * dryFactor;
  const cementCuFt = (dryVolumeCuFt * cPart) / partSum;
  // Starting value: one 94 lb cement sack ≈ 1.0 ft³ loose (no opened source; editable in the UI)
  const sackCuFt =
    input.cementSackCuFt !== undefined && input.cementSackCuFt > 0 ? input.cementSackCuFt : 1;
  const cement94LbBags = cementCuFt > 0 ? ceilSafe(cementCuFt / sackCuFt, 1) : 0;
  const sandCuFt = (dryVolumeCuFt * sPart) / partSum;
  const gravelCuFt = (dryVolumeCuFt * gPart) / partSum;

  return {
    sections: sectionResults,
    netCuFt: roundClean(netCuFt, 4),
    wasteCuFt: roundClean(wasteCuFt, 4),
    totalCuFt: roundClean(totalCuFt, 4),
    totalCuYd: roundClean(totalCuYd, 4),
    suggestedOrderCuYd: roundClean(suggestedOrderCuYd, 2),
    totalCuM: roundClean(totalCuM, 4),
    weightLb: roundClean(weightLb, 1),
    weightShortTons: roundClean(weightShortTons, 3),
    weightKg: roundClean(weightKg, 1),
    bags40Lb,
    bags50Lb,
    bags60Lb,
    bags80Lb,
    bagsMetric,
    siteMix: {
      dryVolumeCuFt: roundClean(dryVolumeCuFt, 2),
      cementCuFt: roundClean(cementCuFt, 2),
      cement94LbBags,
      sandCuFt: roundClean(sandCuFt, 2),
      gravelCuFt: roundClean(gravelCuFt, 2),
    },
  };
}

export function createDefaultConcreteSection(id = 'sec-1', label = 'Main Slab'): ConcreteSectionInput {
  return {
    id,
    label,
    shape: 'slab',
    quantity: 1,
    length: 12,
    lengthUnit: 'ft',
    width: 10,
    widthUnit: 'ft',
    thickness: 4,
    thicknessUnit: 'in',
    diameter: 12,
    diameterUnit: 'in',
    curbHeight: 12,
    curbWidth: 6,
    gutterWidth: 12,
    gutterThickness: 6,
    curbUnit: 'in',
    steps: 3,
    riser: 7,
    tread: 11,
    stairStepUnit: 'in',
    platformDepth: 0,
    platformUnit: 'ft',
  };
}
