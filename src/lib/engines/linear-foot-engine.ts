import {
  ceilSafe,
  clampNonNegative,
  roundClean,
  SQFT_PER_SQM,
  toFeet,
  type LengthUnit,
} from '@/lib/units.ts';

export type LinearFootMode = 'sum-runs' | 'area-to-lf' | 'lf-to-area';

export interface LinearRunRow {
  id: string;
  label: string;
  quantity: number;
  length: number;
  unit: LengthUnit;
}

export interface DressedWidthPreset {
  id: string;
  label: string;
  actualWidthIn: number;
  defaultGapIn: number;
}

/**
 * Softwood dressed (dry) widths per NIST PS 20 Table 3: nominal 4 → 3-1/2 in, 6 → 5-1/2 in,
 * 8 → 7-1/4 in, 10 → 9-1/4 in, 12 → 11-1/4 in. The deck gap, the 3-1/4 in flooring face and the
 * 12 in panel are user-side presets, not PS 20 values; every width and gap stays editable.
 */
export const DRESSED_WIDTH_PRESETS: readonly DressedWidthPreset[] = [
  { id: '1x4', label: '1×4 / 2×4 Face (3.5" actual)', actualWidthIn: 3.5, defaultGapIn: 0 },
  { id: '1x6', label: '1×6 / 5/4×6 Board (5.5" actual)', actualWidthIn: 5.5, defaultGapIn: 0 },
  { id: '54x6-deck', label: '5/4×6 Decking (5.5" + 1/8" gap)', actualWidthIn: 5.5, defaultGapIn: 0.125 },
  { id: '1x8', label: '1×8 Board (7.25" actual)', actualWidthIn: 7.25, defaultGapIn: 0 },
  { id: '1x10', label: '1×10 / 2×10 Face (9.25" actual)', actualWidthIn: 9.25, defaultGapIn: 0 },
  { id: '1x12', label: '1×12 / 2×12 Face (11.25" actual)', actualWidthIn: 11.25, defaultGapIn: 0 },
  { id: 'floor-325', label: '3-1/4" Face Flooring (check product)', actualWidthIn: 3.25, defaultGapIn: 0 },
  { id: 'siding-12', label: '12" Panel / Board', actualWidthIn: 12, defaultGapIn: 0 },
  { id: 'custom', label: 'Custom Actual Width', actualWidthIn: 5.5, defaultGapIn: 0 },
];

export interface LinearFootCalcInput {
  mode: LinearFootMode;
  rows: readonly LinearRunRow[];
  areaValue: number;
  areaUnit: 'sqFt' | 'sqM';
  linearInputFt: number;
  actualWidthIn: number;
  gapIn: number;
  wastePct: number;
  stockBoardLengthFt: number;
}

export interface LinearFootCalcResult {
  netLinearFt: number;
  totalLinearFt: number;
  totalInches: number;
  totalYards: number;
  totalMeters: number;
  stockBoardsCount: number;
  equivalentAreaSqFt: number;
  equivalentAreaSqM: number;
  effectiveCoverageWidthIn: number;
}

export function calculateLinearFoot(input: LinearFootCalcInput): LinearFootCalcResult {
  const wastePct = clampNonNegative(input.wastePct);
  const actualW = clampNonNegative(input.actualWidthIn);
  const gap = clampNonNegative(input.gapIn);
  const effectiveCoverageWidthIn = actualW + gap;
  const effectiveCoverageWidthFt = effectiveCoverageWidthIn / 12;

  let netLinearFt = 0;
  let equivalentAreaSqFt: number;

  if (input.mode === 'sum-runs') {
    for (const row of input.rows) {
      const qty = clampNonNegative(row.quantity);
      const lenFt = toFeet(row.length, row.unit);
      netLinearFt += qty * lenFt;
    }
    equivalentAreaSqFt = effectiveCoverageWidthFt > 0 ? netLinearFt * effectiveCoverageWidthFt : 0;
  } else if (input.mode === 'area-to-lf') {
    const rawArea = clampNonNegative(input.areaValue);
    equivalentAreaSqFt = input.areaUnit === 'sqM' ? rawArea * SQFT_PER_SQM : rawArea;
    netLinearFt =
      effectiveCoverageWidthFt > 0 ? equivalentAreaSqFt / effectiveCoverageWidthFt : 0;
  } else {
    netLinearFt = clampNonNegative(input.linearInputFt);
    equivalentAreaSqFt = effectiveCoverageWidthFt > 0 ? netLinearFt * effectiveCoverageWidthFt : 0;
  }

  const totalLinearFt = netLinearFt * (1 + wastePct / 100);
  const totalInches = totalLinearFt * 12;
  const totalYards = totalLinearFt / 3;
  const totalMeters = totalLinearFt * 0.3048;

  const stockLen = clampNonNegative(input.stockBoardLengthFt);
  const stockBoardsCount =
    stockLen > 0 && totalLinearFt > 0 ? ceilSafe(totalLinearFt / stockLen, 1) : 0;

  return {
    netLinearFt: roundClean(netLinearFt, 2),
    totalLinearFt: roundClean(totalLinearFt, 2),
    totalInches: roundClean(totalInches, 1),
    totalYards: roundClean(totalYards, 2),
    totalMeters: roundClean(totalMeters, 3),
    stockBoardsCount,
    equivalentAreaSqFt: roundClean(equivalentAreaSqFt, 2),
    equivalentAreaSqM: roundClean(equivalentAreaSqFt / SQFT_PER_SQM, 2),
    effectiveCoverageWidthIn: roundClean(effectiveCoverageWidthIn, 4),
  };
}
