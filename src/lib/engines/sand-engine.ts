import {
  ceilSafe,
  clampNonNegative,
  cuFtToCuM,
  cuFtToCuYd,
  lbToKg,
  lbToMetricTonnes,
  lbToShortTons,
  roundClean,
  SQFT_PER_SQM,
  toFeet,
  type LengthUnit,
} from '@/lib/units.ts';

export type SandMode = 'general' | 'paver-bedding' | 'polymeric-joint';
export type SandShape = 'rectangle' | 'circle' | 'triangle';
export type SandMoisture = 'dry' | 'damp' | 'wet' | 'custom';
export type PolymericJointTier = 'narrow-regular' | 'wide-tumbled' | 'custom';

export const SAND_DENSITIES_PCF: Record<
  SandMoisture,
  { label: string; pcf: number; note: string }
> = {
  // Editable starting values: no opened public source gives loose sand weights (see docs/REVIEW_LOG.md).
  dry: {
    label: 'Dry Washed / Play Sand',
    pcf: 100,
    note: 'Starting value: 2,700 lb/yd³ (~54 fifty-lb bags/yd³); use your supplier’s weight',
  },
  damp: {
    label: 'Damp Concrete / Masonry Sand',
    pcf: 105,
    note: 'Starting value: 2,835 lb/yd³ (~57 fifty-lb bags/yd³); use your supplier’s weight',
  },
  wet: {
    label: 'Wet / Compacted Sand',
    pcf: 118.5,
    note: 'Starting value: 3,200 lb/yd³; water adds haul weight',
  },
  custom: {
    label: 'Custom Sand Density',
    pcf: 100,
    note: 'Enter supplier bulk density',
  },
};

/**
 * Default polymeric joint coverage presets from the QUIKRETE jointing sands news release
 * (Jan 2011): a 50 lb bag covers 85–95 sq ft of regular pavers or 50–55 sq ft of tumbled pavers,
 * "depending on joint width". Defaults use the low end of each range. User-editable per bag label.
 */
export const POLYMERIC_TIERS: Record<
  PolymericJointTier,
  { label: string; defaultSqFtPer50LbBag: number }
> = {
  'narrow-regular': {
    label: 'Regular Pavers (QUIKRETE PowerLoc: 85–95 ft²/bag)',
    defaultSqFtPer50LbBag: 85,
  },
  'wide-tumbled': {
    label: 'Tumbled Pavers (QUIKRETE PowerLoc: 50–55 ft²/bag)',
    defaultSqFtPer50LbBag: 50,
  },
  custom: {
    label: 'Custom Coverage from Bag Label',
    defaultSqFtPer50LbBag: 60,
  },
};

export interface SandCalcInput {
  mode: SandMode;
  shape: SandShape;
  length: number;
  lengthUnit: LengthUnit;
  width: number;
  widthUnit: LengthUnit;
  diameter: number;
  diameterUnit: LengthUnit;
  depth: number;
  depthUnit: LengthUnit;
  wastePct: number;
  densityLbPerCuFt: number;
  // Mode 3: Polymeric joint sand
  patioArea: number;
  patioAreaUnit: 'sqFt' | 'sqM';
  sqFtPerPolyBag: number;
}

export interface SandCalcResult {
  mode: SandMode;
  areaSqFt: number;
  netCuFt: number;
  totalCuFt: number;
  totalCuYd: number;
  totalCuM: number;
  weightLb: number;
  weightKg: number;
  shortTons: number;
  metricTonnes: number;
  bags50Lb: number;
  polymericBags50Lb: number;
}

export function calculateSand(input: SandCalcInput): SandCalcResult {
  const wastePct = clampNonNegative(input.wastePct);
  const density = clampNonNegative(input.densityLbPerCuFt) || 100;

  if (input.mode === 'polymeric-joint') {
    const rawArea = clampNonNegative(input.patioArea);
    const areaSqFt = input.patioAreaUnit === 'sqM' ? rawArea * SQFT_PER_SQM : rawArea;
    const areaWithWaste = areaSqFt * (1 + wastePct / 100);
    const rate = clampNonNegative(input.sqFtPerPolyBag) || 50;
    const polyBags = areaWithWaste > 0 ? ceilSafe(areaWithWaste / rate, 1) : 0;
    const weightLb = polyBags * 50;

    return {
      mode: input.mode,
      areaSqFt: roundClean(areaSqFt, 2),
      netCuFt: 0,
      totalCuFt: 0,
      totalCuYd: 0,
      totalCuM: 0,
      weightLb,
      weightKg: roundClean(lbToKg(weightLb), 1),
      shortTons: roundClean(lbToShortTons(weightLb), 3),
      metricTonnes: roundClean(lbToMetricTonnes(weightLb), 3),
      bags50Lb: polyBags,
      polymericBags50Lb: polyBags,
    };
  }

  let areaSqFt = 0;
  if (input.shape === 'rectangle') {
    areaSqFt = toFeet(input.length, input.lengthUnit) * toFeet(input.width, input.widthUnit);
  } else if (input.shape === 'triangle') {
    areaSqFt = 0.5 * toFeet(input.length, input.lengthUnit) * toFeet(input.width, input.widthUnit);
  } else if (input.shape === 'circle') {
    const r = toFeet(input.diameter, input.diameterUnit) / 2;
    areaSqFt = Math.PI * r * r;
  }

  const depthFt = toFeet(input.depth, input.depthUnit);
  const netCuFt = clampNonNegative(areaSqFt) * clampNonNegative(depthFt);
  const totalCuFt = netCuFt * (1 + wastePct / 100);
  const totalCuYd = cuFtToCuYd(totalCuFt);
  const totalCuM = cuFtToCuM(totalCuFt);
  const weightLb = totalCuFt * density;
  const bags50Lb = weightLb > 0 ? ceilSafe(weightLb / 50, 1) : 0;

  return {
    mode: input.mode,
    areaSqFt: roundClean(areaSqFt, 2),
    netCuFt: roundClean(netCuFt, 3),
    totalCuFt: roundClean(totalCuFt, 3),
    totalCuYd: roundClean(totalCuYd, 3),
    totalCuM: roundClean(totalCuM, 3),
    weightLb: roundClean(weightLb, 1),
    weightKg: roundClean(lbToKg(weightLb), 1),
    shortTons: roundClean(lbToShortTons(weightLb), 3),
    metricTonnes: roundClean(lbToMetricTonnes(weightLb), 3),
    bags50Lb,
    polymericBags50Lb: 0,
  };
}
