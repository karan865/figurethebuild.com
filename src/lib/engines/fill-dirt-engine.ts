import {
  ceilSafe,
  clampNonNegative,
  cuFtToCuM,
  cuFtToCuYd,
  lbToKg,
  lbToMetricTonnes,
  lbToShortTons,
  roundClean,
  toFeet,
  type LengthUnit,
} from '@/lib/units.ts';

export type FillDirtShape = 'rectangle' | 'circle' | 'triangle' | 'trapezoid';
export type FillDirtMaterial = 'fill-dry' | 'fill-damp' | 'clay' | 'topsoil' | 'custom';

export const FILL_DIRT_DENSITIES: Record<
  FillDirtMaterial,
  { label: string; lbPerCuYd: number; note: string }
> = {
  // Editable starting values: no opened public source gives loose soil weights (see docs/REVIEW_LOG.md).
  'fill-dry': {
    label: 'Dry Fill Dirt (Loose)',
    lbPerCuYd: 2000,
    note: 'Starting value, not a published figure; use your supplier’s weight per yard',
  },
  'fill-damp': {
    label: 'Damp Fill Dirt / Common Loam',
    lbPerCuYd: 2400,
    note: 'Starting value, not a published figure; moisture adds weight',
  },
  clay: {
    label: 'Heavy Clay / Wet Subsoil',
    lbPerCuYd: 2800,
    note: 'Starting value, not a published figure; check truck axle weight limits',
  },
  topsoil: {
    label: 'Screened Topsoil (Loose)',
    lbPerCuYd: 1800,
    note: 'Starting value, not a published figure; use your supplier’s weight per yard',
  },
  custom: {
    label: 'Custom Soil Unit Weight',
    lbPerCuYd: 2200,
    note: 'Enter local geotechnical or landscape supplier bulk weight',
  },
};

export interface FillDirtCalcInput {
  shape: FillDirtShape;
  length: number;
  lengthUnit: LengthUnit;
  width1: number;
  width2: number; // Used for trapezoid average width
  widthUnit: LengthUnit;
  diameter: number;
  diameterUnit: LengthUnit;
  sloped: boolean;
  depth1: number;
  depth2: number;
  depthUnit: LengthUnit;
  settlingAllowancePct: number; // Extra loose volume % to reach finished grade
  densityLbPerCuYd: number;
  truckCapacityCuYd: number | null; // Empty user input when null/0
}

export interface FillDirtCalcResult {
  areaSqFt: number;
  avgDepthFt: number;
  finishedCuFt: number;
  finishedCuYd: number;
  looseOrderCuFt: number;
  looseOrderCuYd: number;
  looseOrderCuM: number;
  weightLb: number;
  weightKg: number;
  shortTons: number;
  metricTonnes: number;
  truckloads: number | null;
}

export function calculateFillDirt(input: FillDirtCalcInput): FillDirtCalcResult {
  let areaSqFt = 0;
  const lFt = toFeet(input.length, input.lengthUnit);
  const w1Ft = toFeet(input.width1, input.widthUnit);
  const w2Ft = toFeet(input.width2, input.widthUnit);

  if (input.shape === 'rectangle') {
    areaSqFt = lFt * w1Ft;
  } else if (input.shape === 'triangle') {
    areaSqFt = 0.5 * lFt * w1Ft;
  } else if (input.shape === 'trapezoid') {
    areaSqFt = lFt * ((w1Ft + w2Ft) / 2);
  } else if (input.shape === 'circle') {
    const r = toFeet(input.diameter, input.diameterUnit) / 2;
    areaSqFt = Math.PI * r * r;
  }

  const d1Ft = toFeet(input.depth1, input.depthUnit);
  const d2Ft = toFeet(input.depth2, input.depthUnit);
  const avgDepthFt = input.sloped ? (d1Ft + d2Ft) / 2 : d1Ft;

  const finishedCuFt = clampNonNegative(areaSqFt) * clampNonNegative(avgDepthFt);
  const finishedCuYd = cuFtToCuYd(finishedCuFt);

  const settlingPct = clampNonNegative(input.settlingAllowancePct);
  const looseOrderCuFt = finishedCuFt * (1 + settlingPct / 100);
  const looseOrderCuYd = cuFtToCuYd(looseOrderCuFt);
  const looseOrderCuM = cuFtToCuM(looseOrderCuFt);

  const densityLbYd = clampNonNegative(input.densityLbPerCuYd) || 2000;
  const weightLb = looseOrderCuYd * densityLbYd;
  const weightKg = lbToKg(weightLb);
  const shortTons = lbToShortTons(weightLb);
  const metricTonnes = lbToMetricTonnes(weightLb);

  const cap = input.truckCapacityCuYd !== null ? clampNonNegative(input.truckCapacityCuYd) : 0;
  const truckloads = cap > 0 && looseOrderCuYd > 0 ? ceilSafe(looseOrderCuYd / cap, 1) : null;

  return {
    areaSqFt: roundClean(areaSqFt, 2),
    avgDepthFt: roundClean(avgDepthFt, 4),
    finishedCuFt: roundClean(finishedCuFt, 3),
    finishedCuYd: roundClean(finishedCuYd, 3),
    looseOrderCuFt: roundClean(looseOrderCuFt, 3),
    looseOrderCuYd: roundClean(looseOrderCuYd, 3),
    looseOrderCuM: roundClean(looseOrderCuM, 3),
    weightLb: roundClean(weightLb, 1),
    weightKg: roundClean(weightKg, 1),
    shortTons: roundClean(shortTons, 3),
    metricTonnes: roundClean(metricTonnes, 3),
    truckloads,
  };
}
