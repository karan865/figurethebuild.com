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

export type AsphaltShape = 'rectangle' | 'circle' | 'triangle';
export type AsphaltMaterialPreset = 'hma' | 'warm-mix' | 'porous' | 'millings' | 'custom';

export interface AsphaltMaterialOption {
  id: AsphaltMaterialPreset;
  label: string;
  densityLbPerCuFt: number;
  note: string;
}

export const ASPHALT_MATERIALS: Record<AsphaltMaterialPreset, AsphaltMaterialOption> = {
  hma: {
    id: 'hma',
    label: 'Hot Mix Asphalt (HMA)',
    densityLbPerCuFt: 148,
    note: 'Asphalt Institute: 142–148 lb/ft³ in place, “Use 148 PCF” for estimating',
  },
  // The three presets below are editable starting values without an opened source (docs/REVIEW_LOG.md).
  'warm-mix': {
    id: 'warm-mix',
    label: 'Warm Mix Asphalt (WMA)',
    densityLbPerCuFt: 142,
    note: 'Starting value (low end of the Asphalt Institute range); confirm with your plant',
  },
  porous: {
    id: 'porous',
    label: 'Porous / Open-Graded Asphalt',
    densityLbPerCuFt: 125,
    note: 'Starting value only; open-graded mixes hold more voids—confirm mix density',
  },
  millings: {
    id: 'millings',
    label: 'Asphalt Millings / RAP',
    densityLbPerCuFt: 110,
    note: 'Starting value only; use the weight your millings supplier bills by',
  },
  custom: {
    id: 'custom',
    label: 'Custom Mix Density',
    densityLbPerCuFt: 148,
    note: 'Enter your plant’s mix-design (compacted) unit weight',
  },
};

export interface AsphaltSectionInput {
  id: string;
  label: string;
  shape: AsphaltShape;
  quantity: number;
  length: number;
  lengthUnit: LengthUnit;
  width: number;
  widthUnit: LengthUnit;
  diameter: number;
  diameterUnit: LengthUnit;
  thickness: number;
  thicknessUnit: LengthUnit;
}

export interface AsphaltCalcInput {
  sections: readonly AsphaltSectionInput[];
  densityLbPerCuFt: number;
  wastePct: number;
  includeBinder: boolean;
  binderPct: number; // Editable starting value 5% (no opened source; use the plant's job mix formula)
}

export interface AsphaltCalcResult {
  netAreaSqFt: number;
  netCuFt: number;
  totalCuFt: number;
  totalCuYd: number;
  totalCuM: number;
  weightLb: number;
  weightKg: number;
  shortTons: number;
  suggestedOrderTons: number;
  metricTonnes: number;
  tonsPerCuYd: number;
  sqFtPerTon: number;
  binderShortTons: number;
  binderMetricTonnes: number;
}

export function computeAsphaltSection(sec: AsphaltSectionInput): {
  areaSqFt: number;
  cuFt: number;
} {
  const qty = clampNonNegative(sec.quantity);
  if (qty <= 0) return { areaSqFt: 0, cuFt: 0 };

  let area = 0;
  if (sec.shape === 'rectangle') {
    area = toFeet(sec.length, sec.lengthUnit) * toFeet(sec.width, sec.widthUnit);
  } else if (sec.shape === 'triangle') {
    area = 0.5 * toFeet(sec.length, sec.lengthUnit) * toFeet(sec.width, sec.widthUnit);
  } else if (sec.shape === 'circle') {
    const r = toFeet(sec.diameter, sec.diameterUnit) / 2;
    area = Math.PI * r * r;
  }

  const depthFt = toFeet(sec.thickness, sec.thicknessUnit);
  const totalArea = clampNonNegative(area) * qty;
  return {
    areaSqFt: totalArea,
    cuFt: totalArea * depthFt,
  };
}

export function calculateAsphalt(input: AsphaltCalcInput): AsphaltCalcResult {
  const wastePct = clampNonNegative(input.wastePct);
  const density = clampNonNegative(input.densityLbPerCuFt) || 148;
  const binderPct = input.includeBinder ? clampNonNegative(input.binderPct) : 0;

  let netAreaSqFt = 0;
  let netCuFt = 0;

  for (const sec of input.sections) {
    const res = computeAsphaltSection(sec);
    netAreaSqFt += res.areaSqFt;
    netCuFt += res.cuFt;
  }

  const totalCuFt = netCuFt * (1 + wastePct / 100);
  const totalCuYd = cuFtToCuYd(totalCuFt);
  const totalCuM = cuFtToCuM(totalCuFt);
  const weightLb = totalCuFt * density;
  const weightKg = lbToKg(weightLb);
  const shortTons = lbToShortTons(weightLb);
  const metricTonnes = lbToMetricTonnes(weightLb);
  const suggestedOrderTons = shortTons > 0 ? ceilSafe(shortTons, 0.5) : 0;
  const tonsPerCuYd = (density * 27) / 2000;
  const sqFtPerTon = shortTons > 0 ? (netAreaSqFt * (1 + wastePct / 100)) / shortTons : 0;

  const binderShortTons = shortTons * (binderPct / 100);
  const binderMetricTonnes = metricTonnes * (binderPct / 100);

  return {
    netAreaSqFt: roundClean(netAreaSqFt, 2),
    netCuFt: roundClean(netCuFt, 4),
    totalCuFt: roundClean(totalCuFt, 4),
    totalCuYd: roundClean(totalCuYd, 3),
    totalCuM: roundClean(totalCuM, 3),
    weightLb: roundClean(weightLb, 1),
    weightKg: roundClean(weightKg, 1),
    shortTons: roundClean(shortTons, 3),
    suggestedOrderTons: roundClean(suggestedOrderTons, 2),
    metricTonnes: roundClean(metricTonnes, 3),
    tonsPerCuYd: roundClean(tonsPerCuYd, 2),
    sqFtPerTon: roundClean(sqFtPerTon, 2),
    binderShortTons: roundClean(binderShortTons, 3),
    binderMetricTonnes: roundClean(binderMetricTonnes, 3),
  };
}

export function createDefaultAsphaltSection(
  id = 'pave-1',
  label = 'Main Driveway',
): AsphaltSectionInput {
  return {
    id,
    label,
    shape: 'rectangle',
    quantity: 1,
    length: 50,
    lengthUnit: 'ft',
    width: 20,
    widthUnit: 'ft',
    diameter: 20,
    diameterUnit: 'ft',
    thickness: 2,
    thicknessUnit: 'in',
  };
}
