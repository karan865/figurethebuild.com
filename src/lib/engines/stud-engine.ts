import {
  ceilPercent,
  ceilSafe,
  clampNonNegative,
  roundClean,
  toFeet,
  type LengthUnit,
} from '@/lib/units.ts';

export type StudLumberSize = '2x4' | '2x6';

export interface WallSegmentInput {
  id: string;
  label: string;
  length: number;
  unit: LengthUnit;
}

export interface StudCalcInput {
  walls: readonly WallSegmentInput[];
  heightMode: '8ft' | '9ft' | '10ft' | '12ft' | 'custom';
  customHeight: number;
  customHeightUnit: LengthUnit;
  spacing: number;
  spacingUnit: LengthUnit;
  lumberSize: StudLumberSize;
  doubleTopPlate: boolean;
  corners: number;
  tJunctions: number;
  doors: number;
  windows: number;
  plateStockLengthFt: number;
  wastePct: number;
}

export interface StudCalcResult {
  totalWallLengthFt: number;
  nominalWallHeightFt: number;
  precutStudIn: number | null;
  framedHeightWithPlatesIn: number;
  fieldStuds: number;
  cornerStuds: number;
  tStuds: number;
  openingStuds: number;
  subtotalStuds: number;
  wasteStuds: number;
  totalStuds: number;
  plateLinearFt: number;
  plateBoards: number;
  headerBoards: number;
  grossWallAreaSqFt: number;
}

export const PRECUT_STUD_MAP_IN: Record<'8ft' | '9ft' | '10ft', number> = {
  '8ft': 92.625,
  '9ft': 104.625,
  '10ft': 116.625,
};

export function calculateStuds(input: StudCalcInput): StudCalcResult {
  let totalWallLengthFt = 0;
  let fieldStuds = 0;

  const spacingFt = clampNonNegative(toFeet(input.spacing, input.spacingUnit));

  for (const wall of input.walls) {
    const lenFt = toFeet(wall.length, wall.unit);
    if (lenFt <= 0) continue;
    totalWallLengthFt += lenFt;
    if (spacingFt > 0) {
      fieldStuds += ceilSafe(lenFt / spacingFt, 1) + 1;
    }
  }

  const corners = Math.floor(clampNonNegative(input.corners));
  const tJunctions = Math.floor(clampNonNegative(input.tJunctions));
  const doors = Math.floor(clampNonNegative(input.doors));
  const windows = Math.floor(clampNonNegative(input.windows));

  const cornerStuds = corners * 2;
  const tStuds = tJunctions * 2;
  const openingStuds = (doors + windows) * 4;

  const subtotalStuds = fieldStuds + cornerStuds + tStuds + openingStuds;
  const wastePct = clampNonNegative(input.wastePct);
  const totalStuds = ceilPercent(subtotalStuds, wastePct);
  const wasteStuds = Math.max(0, totalStuds - subtotalStuds);

  const platesCount = input.doubleTopPlate ? 3 : 2;
  const plateLinearFt = totalWallLengthFt * platesCount;
  const stockLen = clampNonNegative(input.plateStockLengthFt) || 16;
  const plateBoards = plateLinearFt > 0 ? ceilSafe(plateLinearFt / stockLen, 1) : 0;

  const headerBoards = (doors + windows) * 2;

  let nominalWallHeightFt: number;
  let precutStudIn: number | null = null;
  if (input.heightMode === '8ft') {
    nominalWallHeightFt = 8;
    precutStudIn = PRECUT_STUD_MAP_IN['8ft'];
  } else if (input.heightMode === '9ft') {
    nominalWallHeightFt = 9;
    precutStudIn = PRECUT_STUD_MAP_IN['9ft'];
  } else if (input.heightMode === '10ft') {
    nominalWallHeightFt = 10;
    precutStudIn = PRECUT_STUD_MAP_IN['10ft'];
  } else if (input.heightMode === '12ft') {
    nominalWallHeightFt = 12;
    precutStudIn = null;
  } else {
    nominalWallHeightFt = toFeet(input.customHeight, input.customHeightUnit);
  }

  const plateStackThicknessIn = platesCount * 1.5;
  const framedHeightWithPlatesIn =
    precutStudIn !== null
      ? precutStudIn + plateStackThicknessIn
      : nominalWallHeightFt * 12;

  const grossWallAreaSqFt = totalWallLengthFt * (framedHeightWithPlatesIn / 12);

  return {
    totalWallLengthFt: roundClean(totalWallLengthFt, 2),
    nominalWallHeightFt: roundClean(nominalWallHeightFt, 2),
    precutStudIn,
    framedHeightWithPlatesIn: roundClean(framedHeightWithPlatesIn, 3),
    fieldStuds,
    cornerStuds,
    tStuds,
    openingStuds,
    subtotalStuds,
    wasteStuds,
    totalStuds,
    plateLinearFt: roundClean(plateLinearFt, 2),
    plateBoards,
    headerBoards,
    grossWallAreaSqFt: roundClean(grossWallAreaSqFt, 2),
  };
}
