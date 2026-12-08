import {
  ceilSafe,
  clampNonNegative,
  cuFtToCuM,
  cuFtToCuYd,
  lbToKg,
  lbToMetricTonnes,
  roundClean,
  toFeet,
  type LengthUnit,
} from '@/lib/units.ts';

export type StoneShape = 'rectangle' | 'circle' | 'triangle';
export type StonePresetId =
  | 'stone-57'
  | 'crusher-run'
  | 'pea-gravel'
  | 'river-rock'
  | 'crushed-granite'
  | 'decomposed-granite'
  | 'rip-rap'
  | 'lava-rock'
  | 'custom';

export interface StonePresetMeta {
  id: StonePresetId;
  label: string;
  tonsPerCuYd: number;
  typicalParticleMaxIn: number;
}

/**
 * Editable planning aggregate weights (quarry stone varies by parent rock & moisture).
 */
export const STONE_PRESETS: Record<StonePresetId, StonePresetMeta> = {
  'stone-57': { id: 'stone-57', label: '#57 Crushed Stone', tonsPerCuYd: 1.4, typicalParticleMaxIn: 1.0 },
  'crusher-run': {
    id: 'crusher-run',
    label: 'Crusher Run / Dense Grade',
    tonsPerCuYd: 1.5,
    typicalParticleMaxIn: 0.75,
  },
  'pea-gravel': { id: 'pea-gravel', label: 'Pea Gravel', tonsPerCuYd: 1.4, typicalParticleMaxIn: 0.375 },
  'river-rock': { id: 'river-rock', label: 'River Rock', tonsPerCuYd: 1.35, typicalParticleMaxIn: 1.5 },
  'crushed-granite': {
    id: 'crushed-granite',
    label: 'Crushed Granite',
    tonsPerCuYd: 1.42,
    typicalParticleMaxIn: 0.75,
  },
  'decomposed-granite': {
    id: 'decomposed-granite',
    label: 'Decomposed Granite (DG)',
    tonsPerCuYd: 1.48,
    typicalParticleMaxIn: 0.25,
  },
  'rip-rap': { id: 'rip-rap', label: 'Heavy Rip Rap', tonsPerCuYd: 1.55, typicalParticleMaxIn: 6.0 },
  'lava-rock': {
    id: 'lava-rock',
    label: 'Volcanic Lava Rock',
    tonsPerCuYd: 0.61,
    typicalParticleMaxIn: 1.5,
  },
  custom: { id: 'custom', label: 'Custom Quarry Density', tonsPerCuYd: 1.4, typicalParticleMaxIn: 1.0 },
};

export interface StoneSectionInput {
  id: string;
  label: string;
  shape: StoneShape;
  quantity: number;
  length: number;
  lengthUnit: LengthUnit;
  width: number;
  widthUnit: LengthUnit;
  diameter: number;
  diameterUnit: LengthUnit;
  depth: number;
  depthUnit: LengthUnit;
}

export interface StoneCalcInput {
  sections: readonly StoneSectionInput[];
  tonsPerCuYd: number;
  wastePct: number;
  particleMaxIn: number;
}

export interface StoneCalcResult {
  areaSqFt: number;
  netCuFt: number;
  totalCuFt: number;
  totalCuYd: number;
  totalCuM: number;
  shortTons: number;
  suggestedOrderTons: number;
  metricTonnes: number;
  weightLb: number;
  weightKg: number;
  bags50Lb: number;
  sqFtPerTon: number;
  depthBelowMinRule: boolean;
}

export function calculateStone(input: StoneCalcInput): StoneCalcResult {
  const wastePct = clampNonNegative(input.wastePct);
  const tonsPerYd = clampNonNegative(input.tonsPerCuYd) || 1.4;

  let areaSqFt = 0;
  let netCuFt = 0;
  let minDepthIn = Infinity;

  for (const sec of input.sections) {
    const qty = clampNonNegative(sec.quantity);
    if (qty <= 0) continue;

    let area = 0;
    if (sec.shape === 'rectangle') {
      area = toFeet(sec.length, sec.lengthUnit) * toFeet(sec.width, sec.widthUnit);
    } else if (sec.shape === 'triangle') {
      area = 0.5 * toFeet(sec.length, sec.lengthUnit) * toFeet(sec.width, sec.widthUnit);
    } else if (sec.shape === 'circle') {
      const r = toFeet(sec.diameter, sec.diameterUnit) / 2;
      area = Math.PI * r * r;
    }

    const depthFt = toFeet(sec.depth, sec.depthUnit);
    const depthIn = depthFt * 12;
    if (depthIn > 0 && depthIn < minDepthIn) minDepthIn = depthIn;

    areaSqFt += clampNonNegative(area) * qty;
    netCuFt += clampNonNegative(area) * clampNonNegative(depthFt) * qty;
  }

  const totalCuFt = netCuFt * (1 + wastePct / 100);
  const totalCuYd = cuFtToCuYd(totalCuFt);
  const totalCuM = cuFtToCuM(totalCuFt);

  const shortTons = totalCuYd * tonsPerYd;
  const suggestedOrderTons = shortTons > 0 ? ceilSafe(shortTons, 0.5) : 0;
  const weightLb = shortTons * 2000;
  const weightKg = lbToKg(weightLb);
  const metricTonnes = lbToMetricTonnes(weightLb);
  const bags50Lb = weightLb > 0 ? ceilSafe(weightLb / 50, 1) : 0;

  const sqFtPerTon =
    shortTons > 0 ? (areaSqFt * (1 + wastePct / 100)) / shortTons : 0;

  const depthBelowMinRule =
    Number.isFinite(minDepthIn) &&
    input.particleMaxIn > 0 &&
    minDepthIn < input.particleMaxIn * 1.5;

  return {
    areaSqFt: roundClean(areaSqFt, 2),
    netCuFt: roundClean(netCuFt, 3),
    totalCuFt: roundClean(totalCuFt, 3),
    totalCuYd: roundClean(totalCuYd, 3),
    totalCuM: roundClean(totalCuM, 3),
    shortTons: roundClean(shortTons, 3),
    suggestedOrderTons: roundClean(suggestedOrderTons, 2),
    metricTonnes: roundClean(metricTonnes, 3),
    weightLb: roundClean(weightLb, 1),
    weightKg: roundClean(weightKg, 1),
    bags50Lb,
    sqFtPerTon: roundClean(sqFtPerTon, 2),
    depthBelowMinRule,
  };
}

export function createDefaultStoneSection(
  id = 'stone-1',
  label = 'Gravel Pad',
): StoneSectionInput {
  return {
    id,
    label,
    shape: 'rectangle',
    quantity: 1,
    length: 20,
    lengthUnit: 'ft',
    width: 10,
    widthUnit: 'ft',
    diameter: 12,
    diameterUnit: 'ft',
    depth: 4,
    depthUnit: 'in',
  };
}
