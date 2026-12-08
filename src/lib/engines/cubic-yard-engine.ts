import {
  ceilSafe,
  clampNonNegative,
  cuFtToCuM,
  cuFtToCuYd,
  cuFtToUsGallons,
  cuMToCuFt,
  roundClean,
  toFeet,
  type LengthUnit,
} from '@/lib/units.ts';

export type CubicYardShape = 'rectangle' | 'circle-ring' | 'triangle' | 'direct';
export type CubicYardMaterialMode = 'mulch' | 'topsoil' | 'pure-volume';
export type DirectVolumeUnit = 'cuFt' | 'cuYd' | 'cuM';

export interface CubicYardSectionInput {
  id: string;
  label: string;
  shape: CubicYardShape;
  quantity: number;
  length: number;
  lengthUnit: LengthUnit;
  width: number;
  widthUnit: LengthUnit;
  depth: number;
  depthUnit: LengthUnit;
  outerDiameter: number;
  innerDiameter: number;
  diameterUnit: LengthUnit;
  directVolume: number;
  directUnit: DirectVolumeUnit;
}

export interface CubicYardCalcInput {
  sections: readonly CubicYardSectionInput[];
  wastePct: number;
  materialMode: CubicYardMaterialMode;
}

export interface CubicYardCalcResult {
  netCuFt: number;
  totalCuFt: number;
  netCuYd: number;
  totalCuYd: number;
  suggestedOrderCuYd: number;
  totalCuM: number;
  totalCuIn: number;
  usGallons: number;
  bags2CuFt: number;
  bags3CuFt: number;
  treeRingClamped: boolean;
}

export function computeCubicYardSectionCuFt(section: CubicYardSectionInput): {
  cuFt: number;
  treeRingClamped: boolean;
} {
  const qty = clampNonNegative(section.quantity);
  if (qty <= 0) return { cuFt: 0, treeRingClamped: false };

  let singleCuFt = 0;
  let treeRingClamped = false;

  if (section.shape === 'rectangle') {
    singleCuFt =
      toFeet(section.length, section.lengthUnit) *
      toFeet(section.width, section.widthUnit) *
      toFeet(section.depth, section.depthUnit);
  } else if (section.shape === 'triangle') {
    singleCuFt =
      0.5 *
      toFeet(section.length, section.lengthUnit) *
      toFeet(section.width, section.widthUnit) *
      toFeet(section.depth, section.depthUnit);
  } else if (section.shape === 'circle-ring') {
    const rOuter = toFeet(section.outerDiameter, section.diameterUnit) / 2;
    let rInner = toFeet(section.innerDiameter, section.diameterUnit) / 2;
    if (rInner >= rOuter && rOuter > 0) {
      rInner = rOuter;
      treeRingClamped = true;
    }
    const areaSqFt = Math.PI * (rOuter * rOuter - rInner * rInner);
    singleCuFt = areaSqFt * toFeet(section.depth, section.depthUnit);
  } else if (section.shape === 'direct') {
    const val = clampNonNegative(section.directVolume);
    if (section.directUnit === 'cuFt') singleCuFt = val;
    else if (section.directUnit === 'cuYd') singleCuFt = val * 27;
    else singleCuFt = cuMToCuFt(val);
  }

  return {
    cuFt: clampNonNegative(singleCuFt) * qty,
    treeRingClamped,
  };
}

export function calculateCubicYard(input: CubicYardCalcInput): CubicYardCalcResult {
  const wastePct = input.materialMode === 'pure-volume' ? 0 : clampNonNegative(input.wastePct);

  let netCuFt = 0;
  let anyClamped = false;

  for (const sec of input.sections) {
    const res = computeCubicYardSectionCuFt(sec);
    netCuFt += res.cuFt;
    if (res.treeRingClamped) anyClamped = true;
  }

  const totalCuFt = netCuFt * (1 + wastePct / 100);
  const netCuYd = cuFtToCuYd(netCuFt);
  const totalCuYd = cuFtToCuYd(totalCuFt);
  const suggestedOrderCuYd = totalCuYd > 0 ? ceilSafe(totalCuYd, 0.5) : 0;
  const totalCuM = cuFtToCuM(totalCuFt);
  const totalCuIn = totalCuFt * 1728;
  const usGallons = cuFtToUsGallons(totalCuFt);

  const bags2CuFt = totalCuFt > 0 ? ceilSafe(totalCuFt / 2, 1) : 0;
  const bags3CuFt = totalCuFt > 0 ? ceilSafe(totalCuFt / 3, 1) : 0;

  return {
    netCuFt: roundClean(netCuFt, 4),
    totalCuFt: roundClean(totalCuFt, 4),
    netCuYd: roundClean(netCuYd, 4),
    totalCuYd: roundClean(totalCuYd, 4),
    suggestedOrderCuYd: roundClean(suggestedOrderCuYd, 2),
    totalCuM: roundClean(totalCuM, 4),
    totalCuIn: roundClean(totalCuIn, 1),
    usGallons: roundClean(usGallons, 2),
    bags2CuFt,
    bags3CuFt,
    treeRingClamped: anyClamped,
  };
}

export function createDefaultCubicYardSection(
  id = 'bed-1',
  label = 'Landscape Bed',
): CubicYardSectionInput {
  return {
    id,
    label,
    shape: 'rectangle',
    quantity: 1,
    length: 20,
    lengthUnit: 'ft',
    width: 10,
    widthUnit: 'ft',
    depth: 3,
    depthUnit: 'in',
    outerDiameter: 8,
    innerDiameter: 2,
    diameterUnit: 'ft',
    directVolume: 27,
    directUnit: 'cuFt',
  };
}
