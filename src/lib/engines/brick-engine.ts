import {
  ceilSafe,
  clampNonNegative,
  roundClean,
  SQFT_PER_SQM,
  toFeet,
  type LengthUnit,
} from '@/lib/units.ts';

export type BrickSizeId =
  | 'modular'
  | 'standard'
  | 'engineer-modular'
  | 'closure-modular'
  | 'norman'
  | 'roman'
  | 'utility'
  | 'queen'
  | 'king'
  | 'uk-metric'
  | 'custom';

export interface BrickSizeSpec {
  id: BrickSizeId;
  label: string;
  lengthIn: number;
  heightIn: number;
  depthIn: number;
  isMetricDefault?: boolean;
  lengthMm?: number;
  heightMm?: number;
}

const MM_PER_IN = 25.4;

export const BRICK_SIZES: Record<BrickSizeId, BrickSizeSpec> = {
  modular: { id: 'modular', label: 'US Modular (7-5/8 × 2-1/4")', lengthIn: 7.625, heightIn: 2.25, depthIn: 3.625 },
  standard: { id: 'standard', label: 'US Standard (8 × 2-1/4")', lengthIn: 8.0, heightIn: 2.25, depthIn: 3.625 },
  'engineer-modular': {
    id: 'engineer-modular',
    label: 'Engineer Modular (7-5/8 × 2-3/4")',
    lengthIn: 7.625,
    heightIn: 2.75,
    depthIn: 3.625,
  },
  'closure-modular': {
    id: 'closure-modular',
    label: 'Closure Modular (7-5/8 × 3-5/8")',
    lengthIn: 7.625,
    heightIn: 3.625,
    depthIn: 3.625,
  },
  norman: { id: 'norman', label: 'Norman (11-5/8 × 2-1/4")', lengthIn: 11.625, heightIn: 2.25, depthIn: 3.625 },
  roman: { id: 'roman', label: 'Roman (11-5/8 × 1-5/8")', lengthIn: 11.625, heightIn: 1.625, depthIn: 3.625 },
  utility: { id: 'utility', label: 'Utility (11-5/8 × 3-5/8")', lengthIn: 11.625, heightIn: 3.625, depthIn: 3.625 },
  queen: { id: 'queen', label: 'Queen (7-5/8 × 2-3/4")', lengthIn: 7.625, heightIn: 2.75, depthIn: 2.75 },
  king: { id: 'king', label: 'King (9-5/8 × 2-5/8")', lengthIn: 9.625, heightIn: 2.625, depthIn: 2.75 },
  'uk-metric': {
    id: 'uk-metric',
    label: 'UK Metric Standard (215 × 65 mm)',
    lengthIn: 215 / MM_PER_IN,
    heightIn: 65 / MM_PER_IN,
    depthIn: 102.5 / MM_PER_IN,
    isMetricDefault: true,
    lengthMm: 215,
    heightMm: 65,
  },
  custom: { id: 'custom', label: 'Custom Brick Dimensions', lengthIn: 7.625, heightIn: 2.25, depthIn: 3.625 },
};

export interface BrickWallInput {
  id: string;
  label: string;
  length: number;
  height: number;
  unit: LengthUnit;
}

export interface BrickOpeningInput {
  id: string;
  label: string;
  count: number;
  width: number;
  height: number;
  unit: LengthUnit;
}

export interface BrickCalcInput {
  walls: readonly BrickWallInput[];
  openings: readonly BrickOpeningInput[];
  brickLengthIn: number;
  brickHeightIn: number;
  mortarJointIn: number;
  wythe: 1 | 2;
  wastePct: number;
  bricksPer80LbMortarBag: number; // QUIKRETE No. 1102 data sheet: "up to 37 standard bricks" per 80 lb bag
  bricksPer60LbMortarBag: number; // Not on the data sheet: scaled by bag weight, 37 × 60 ÷ 80 = 27.75
  palletSize: number | null; // Empty user input unless supplied
}

export interface BrickCalcResult {
  grossAreaSqFt: number;
  openingAreaSqFt: number;
  netAreaSqFt: number;
  netAreaSqM: number;
  bricksPerSqFt: number;
  bricksPerSqM: number;
  baseBricks: number;
  totalBricks: number;
  mortar80LbBags: number;
  mortar60LbBags: number;
  pallets: number | null;
}

export function calculateBrick(input: BrickCalcInput): BrickCalcResult {
  let grossAreaSqFt = 0;
  for (const w of input.walls) {
    grossAreaSqFt += toFeet(w.length, w.unit) * toFeet(w.height, w.unit);
  }

  let openingAreaSqFt = 0;
  for (const o of input.openings) {
    const cnt = clampNonNegative(o.count);
    openingAreaSqFt += cnt * toFeet(o.width, o.unit) * toFeet(o.height, o.unit);
  }

  const netAreaSqFt = Math.max(0, grossAreaSqFt - openingAreaSqFt);
  const netAreaSqM = netAreaSqFt / SQFT_PER_SQM;

  const nominalLenIn = clampNonNegative(input.brickLengthIn) + clampNonNegative(input.mortarJointIn);
  const nominalHtIn = clampNonNegative(input.brickHeightIn) + clampNonNegative(input.mortarJointIn);

  const bricksPerSqFt = nominalLenIn > 0 && nominalHtIn > 0 ? 144 / (nominalLenIn * nominalHtIn) : 0;
  const bricksPerSqM = bricksPerSqFt * SQFT_PER_SQM;

  const wythe = input.wythe === 2 ? 2 : 1;
  const wastePct = clampNonNegative(input.wastePct);

  const baseBricksRaw = netAreaSqFt * bricksPerSqFt * wythe;
  const baseBricks = baseBricksRaw > 0 ? ceilSafe(baseBricksRaw, 1) : 0;
  const totalBricks =
    baseBricksRaw > 0 ? ceilSafe(baseBricksRaw * (1 + wastePct / 100), 1) : 0;

  const yield80 = clampNonNegative(input.bricksPer80LbMortarBag) || 37;
  const yield60 = clampNonNegative(input.bricksPer60LbMortarBag) || 27.75;
  const mortar80LbBags = totalBricks > 0 ? ceilSafe(totalBricks / yield80, 1) : 0;
  const mortar60LbBags = totalBricks > 0 ? ceilSafe(totalBricks / yield60, 1) : 0;

  const palSize = input.palletSize !== null ? clampNonNegative(input.palletSize) : 0;
  const pallets = palSize > 0 && totalBricks > 0 ? ceilSafe(totalBricks / palSize, 1) : null;

  return {
    grossAreaSqFt: roundClean(grossAreaSqFt, 2),
    openingAreaSqFt: roundClean(openingAreaSqFt, 2),
    netAreaSqFt: roundClean(netAreaSqFt, 2),
    netAreaSqM: roundClean(netAreaSqM, 2),
    bricksPerSqFt: roundClean(bricksPerSqFt, 3),
    bricksPerSqM: roundClean(bricksPerSqM, 2),
    baseBricks,
    totalBricks,
    mortar80LbBags,
    mortar60LbBags,
    pallets,
  };
}
