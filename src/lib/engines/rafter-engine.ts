import {
  clampNonNegative,
  roundClean,
  toFeet,
  type LengthUnit,
} from '@/lib/units.ts';

export type RoofType = 'gable' | 'shed';
export type PitchInputMode = 'pitch12' | 'degrees' | 'percent' | 'rise';

export interface RafterCalcInput {
  roofType: RoofType;
  buildingSpan: number;
  spanUnit: LengthUnit;
  ridgeThickness: number;
  ridgeUnit: LengthUnit;
  pitchMode: PitchInputMode;
  pitch12: number;
  pitchDeg: number;
  pitchPct: number;
  knownRise: number;
  riseUnit: LengthUnit;
  overhangHoriz: number;
  overhangUnit: LengthUnit;
  roofLength: number;
  roofLengthUnit: LengthUnit;
  spacing: number;
  spacingUnit: LengthUnit;
}

export interface RafterCalcResult {
  effectiveRunFt: number;
  totalRiseFt: number;
  pitch12: number;
  pitchDeg: number;
  pitchPct: number;
  slopeFactor: number;
  mainDiagonalFt: number;
  overhangDiagonalFt: number;
  totalCutLengthFt: number;
  plumbCutDeg: number;
  seatCutDeg: number;
  stockBuyLengthFt: number | null;
  rafterCount: number;
  exceedsStandard24Ft: boolean;
}

const STANDARD_EVEN_LUMBER_FT = [8, 10, 12, 14, 16, 18, 20, 22, 24] as const;

export function calculateRafter(input: RafterCalcInput): RafterCalcResult {
  const spanFt = toFeet(input.buildingSpan, input.spanUnit);
  const ridgeFt = toFeet(input.ridgeThickness, input.ridgeUnit);

  const effectiveRunFt =
    input.roofType === 'gable' ? Math.max(0, (spanFt - ridgeFt) / 2) : spanFt;

  let pitch12 = 0;
  let totalRiseFt = 0;

  if (input.pitchMode === 'pitch12') {
    pitch12 = clampNonNegative(input.pitch12);
    totalRiseFt = effectiveRunFt * (pitch12 / 12);
  } else if (input.pitchMode === 'degrees') {
    const deg = Math.min(85, clampNonNegative(input.pitchDeg));
    const rad = (deg * Math.PI) / 180;
    pitch12 = 12 * Math.tan(rad);
    totalRiseFt = effectiveRunFt * Math.tan(rad);
  } else if (input.pitchMode === 'percent') {
    const pct = clampNonNegative(input.pitchPct);
    pitch12 = 12 * (pct / 100);
    totalRiseFt = effectiveRunFt * (pct / 100);
  } else if (input.pitchMode === 'rise') {
    totalRiseFt = toFeet(input.knownRise, input.riseUnit);
    pitch12 = effectiveRunFt > 0 ? (totalRiseFt / effectiveRunFt) * 12 : 0;
  }

  const pitchRad = Math.atan(pitch12 / 12);
  const pitchDeg = (pitchRad * 180) / Math.PI;
  const pitchPct = (pitch12 / 12) * 100;
  const slopeFactor = Math.hypot(1, pitch12 / 12);

  const mainDiagonalFt = Math.hypot(effectiveRunFt, totalRiseFt);
  const overhangHorizFt = toFeet(input.overhangHoriz, input.overhangUnit);
  const overhangDiagonalFt = overhangHorizFt * slopeFactor;
  const totalCutLengthFt = mainDiagonalFt + overhangDiagonalFt;

  const plumbCutDeg = 90 - pitchDeg;
  const seatCutDeg = pitchDeg;

  const stockMatch = STANDARD_EVEN_LUMBER_FT.find((len) => len >= totalCutLengthFt - 1e-9) ?? null;
  const exceedsStandard24Ft = totalCutLengthFt > 24;

  const roofLenFt = toFeet(input.roofLength, input.roofLengthUnit);
  const spacingFt = toFeet(input.spacing, input.spacingUnit);
  const sideMultiplier = input.roofType === 'gable' ? 2 : 1;
  const raftersPerSide =
    roofLenFt > 0 && spacingFt > 0 ? Math.floor((roofLenFt + 1e-9) / spacingFt) + 1 : 0;
  const rafterCount = raftersPerSide * sideMultiplier;

  return {
    effectiveRunFt: roundClean(effectiveRunFt, 4),
    totalRiseFt: roundClean(totalRiseFt, 5),
    pitch12: roundClean(pitch12, 3),
    pitchDeg: roundClean(pitchDeg, 3),
    pitchPct: roundClean(pitchPct, 2),
    slopeFactor: roundClean(slopeFactor, 5),
    mainDiagonalFt: roundClean(mainDiagonalFt, 4),
    overhangDiagonalFt: roundClean(overhangDiagonalFt, 4),
    totalCutLengthFt: roundClean(totalCutLengthFt, 4),
    plumbCutDeg: roundClean(plumbCutDeg, 2),
    seatCutDeg: roundClean(seatCutDeg, 2),
    stockBuyLengthFt: stockMatch,
    rafterCount,
    exceedsStandard24Ft,
  };
}
