import {
  ceilSafe,
  clampNonNegative,
  roundClean,
  SQFT_PER_SQM,
  toFeet,
  type LengthUnit,
} from '@/lib/units.ts';

export type ShingleClass = '3-tab' | 'architectural' | 'designer' | 'custom';
export type ShingleAreaMode = 'planes' | 'direct-footprint' | 'direct-pitched';

export const SHINGLE_CLASS_PRESETS: Record<
  ShingleClass,
  { label: string; bundlesPerSquare: number; sqFtPerBundle: number; note: string }
> = {
  '3-tab': {
    label: 'Standard 3-Tab Shingles',
    bundlesPerSquare: 3,
    sqFtPerBundle: 100 / 3,
    note: 'Starting value: 3 bundles per 100 sq ft (~33.33 sq ft/bundle); check the wrapper',
  },
  architectural: {
    label: 'Architectural (e.g., OC Duration: 3 bundles = 98.4 sq ft)',
    bundlesPerSquare: 3,
    sqFtPerBundle: 98.4 / 3, // Owens Corning TruDefinition Duration spec table: 98.4 sq ft per 3-bundle square
    note: 'Owens Corning Duration: 3 bundles per square, 98.4 sq ft (32.8 sq ft/bundle)',
  },
  designer: {
    label: 'Heavyweight Designer Shingles (4/sq starting value)',
    bundlesPerSquare: 4,
    sqFtPerBundle: 25,
    note: 'Starting value only: heavier designer lines need more bundles—check the wrapper',
  },
  custom: {
    label: 'Custom Wrapper Coverage',
    bundlesPerSquare: 3,
    sqFtPerBundle: 98.4 / 3,
    note: 'Enter the exact sq ft per bundle printed on your shingle wrapper',
  },
};

export interface RoofPlaneInput {
  id: string;
  label: string;
  length: number;
  width: number;
  overhangAdd: number;
  unit: LengthUnit;
}

export interface ShingleCalcInput {
  areaMode: ShingleAreaMode;
  planes: readonly RoofPlaneInput[];
  directArea: number;
  directAreaUnit: 'sqFt' | 'sqM';
  pitch12: number;
  wastePct: number;
  shingleClass: ShingleClass;
  sqFtPerBundle: number;
  eavesLength: number;
  rakesLength: number;
  ridgeHipLength: number;
  perimeterUnit: LengthUnit;
  // Owens Corning's Duration 160 mph wind rating assumes starter shingles on both eaves and rakes.
  starterOnRakes?: boolean;
  starterLfPerBundle: number; // Editable starting value 120.33 (unverified; use the product wrapper)
  ridgeLfPerBundle: number; // Editable starting value 25 (unverified; use the product wrapper)
  underlaymentNetSqFtPerRoll: number; // Editable default 900 net after overlap
}

export interface ShingleCalcResult {
  footprintSqFt: number;
  pitchFactor: number;
  pitchIncreasePct: number;
  pitchedAreaSqFt: number;
  pitchedAreaSqM: number;
  areaWithWasteSqFt: number;
  exactSquares: number;
  orderSquares: number;
  shingleBundles: number;
  starterBundles: number;
  ridgeCapBundles: number;
  underlaymentRolls: number;
  dripEdge10FtPieces: number;
  lowSlopeProhibited: boolean;
  doubleUnderlaymentRequired: boolean;
}

export function calculateShingles(input: ShingleCalcInput): ShingleCalcResult {
  const pitch12 = clampNonNegative(input.pitch12);
  const pitchFactor = Math.hypot(1, pitch12 / 12);
  const pitchIncreasePct = (pitchFactor - 1) * 100;
  const wastePct = clampNonNegative(input.wastePct);

  let footprintSqFt = 0;
  let pitchedAreaSqFt: number;

  if (input.areaMode === 'planes') {
    for (const p of input.planes) {
      const l = toFeet(p.length, p.unit);
      const w = toFeet(p.width, p.unit);
      const oh = toFeet(p.overhangAdd, p.unit);
      footprintSqFt += (l + oh * 2) * (w + oh * 2);
    }
    pitchedAreaSqFt = footprintSqFt * pitchFactor;
  } else if (input.areaMode === 'direct-footprint') {
    const raw = clampNonNegative(input.directArea);
    footprintSqFt = input.directAreaUnit === 'sqM' ? raw * SQFT_PER_SQM : raw;
    pitchedAreaSqFt = footprintSqFt * pitchFactor;
  } else {
    const raw = clampNonNegative(input.directArea);
    pitchedAreaSqFt = input.directAreaUnit === 'sqM' ? raw * SQFT_PER_SQM : raw;
    footprintSqFt = pitchFactor > 0 ? pitchedAreaSqFt / pitchFactor : pitchedAreaSqFt;
  }

  const pitchedAreaSqM = pitchedAreaSqFt / SQFT_PER_SQM;
  const areaWithWasteSqFt = pitchedAreaSqFt * (1 + wastePct / 100);
  const exactSquares = areaWithWasteSqFt / 100;
  const orderSquares = exactSquares > 0 ? ceilSafe(exactSquares, 1) : 0;

  const bundleCov = clampNonNegative(input.sqFtPerBundle) || 98.4 / 3;
  const shingleBundles =
    areaWithWasteSqFt > 0 ? ceilSafe(areaWithWasteSqFt / bundleCov, 1) : 0;

  const eavesFt = toFeet(input.eavesLength, input.perimeterUnit);
  const rakesFt = toFeet(input.rakesLength, input.perimeterUnit);
  const ridgeHipFt = toFeet(input.ridgeHipLength, input.perimeterUnit);

  const starterCov = clampNonNegative(input.starterLfPerBundle) || 120.33;
  const ridgeCov = clampNonNegative(input.ridgeLfPerBundle) || 25;
  const baseRollCov = clampNonNegative(input.underlaymentNetSqFtPerRoll) || 900;

  // Owens Corning Duration instructions cover "Standard Slopes 4:12 and Greater" and
  // "Low Slope — 2:12 to Less than 4:12" (two underlayment layers or ice & water barrier).
  // Nothing below 2:12 is covered, so the tool flags it.
  const lowSlopeProhibited = pitch12 > 0 && pitch12 < 2;
  const doubleUnderlaymentRequired = pitch12 >= 2 && pitch12 < 4;

  const starterFt = eavesFt + (input.starterOnRakes ? rakesFt : 0);
  const starterBundles = starterFt > 0 ? ceilSafe(starterFt / starterCov, 1) : 0;
  const ridgeCapBundles = ridgeHipFt > 0 ? ceilSafe(ridgeHipFt / ridgeCov, 1) : 0;
  const underlaymentAreaMultiplier = doubleUnderlaymentRequired ? 2 : 1;
  const underlaymentRolls =
    areaWithWasteSqFt > 0
      ? ceilSafe((areaWithWasteSqFt * underlaymentAreaMultiplier) / baseRollCov, 1)
      : 0;
  const dripEdge10FtPieces =
    eavesFt + rakesFt > 0 ? ceilSafe((eavesFt + rakesFt) / 10, 1) : 0;

  return {
    footprintSqFt: roundClean(footprintSqFt, 2),
    pitchFactor: roundClean(pitchFactor, 5),
    pitchIncreasePct: roundClean(pitchIncreasePct, 1),
    pitchedAreaSqFt: roundClean(pitchedAreaSqFt, 1),
    pitchedAreaSqM: roundClean(pitchedAreaSqM, 2),
    areaWithWasteSqFt: roundClean(areaWithWasteSqFt, 1),
    exactSquares: roundClean(exactSquares, 2),
    orderSquares,
    shingleBundles,
    starterBundles,
    ridgeCapBundles,
    underlaymentRolls,
    dripEdge10FtPieces,
    lowSlopeProhibited,
    doubleUnderlaymentRequired,
  };
}
