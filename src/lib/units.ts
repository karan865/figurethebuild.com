export type UnitSystem = 'us' | 'metric';
export type LengthUnit = 'in' | 'ft' | 'yd' | 'mm' | 'cm' | 'm';

export const FEET_PER_UNIT: Record<LengthUnit, number> = {
  in: 1 / 12,
  ft: 1,
  yd: 3,
  mm: 1 / 304.8,
  cm: 1 / 30.48,
  m: 1 / 0.3048,
};

export const SQFT_PER_SQM = 1 / (0.3048 * 0.3048); // ~10.7639104167
export const CUFT_PER_CUYD = 27;
export const CUIN_PER_CUFT = 1728;
export const CUIN_PER_GAL_US = 231;
export const CUM_PER_CUFT = 0.3048 * 0.3048 * 0.3048; // 0.028316846592
export const CUM_PER_CUYD = CUM_PER_CUFT * 27; // 0.764554857984
export const KG_PER_LB = 0.45359237;
export const LB_PER_SHORT_TON = 2000;
export const KG_PER_METRIC_TONNE = 1000;

export function clampNonNegative(value: number): number {
  if (!Number.isFinite(value) || value <= 0) return 0;
  return value;
}

export function parseNum(raw: string | number | undefined | null, fallback = 0): number {
  if (typeof raw === 'number') return Number.isFinite(raw) ? raw : fallback;
  if (typeof raw !== 'string') return fallback;
  const trimmed = raw.trim();
  if (!trimmed) return fallback;
  const parsed = Number(trimmed);
  return Number.isFinite(parsed) ? parsed : fallback;
}

export function roundClean(value: number, decimals = 3): number {
  if (!Number.isFinite(value)) return 0;
  const factor = 10 ** decimals;
  const rounded = Math.round((value + Math.sign(value) * 1e-12) * factor) / factor;
  return Object.is(rounded, -0) ? 0 : rounded;
}

/**
 * Guards IEEE-754 floating point drift (e.g. 50 * 1.1 = 55.00000000000001 -> 55).
 */
export function ceilSafe(value: number, step = 1): number {
  if (!Number.isFinite(value) || value <= 0) return 0;
  if (step <= 0) return Math.ceil(value - 1e-9);
  const units = value / step;
  const ceiledUnits = Math.ceil(units - 1e-9);
  return roundClean(ceiledUnits * step, 6);
}

/**
 * Applies waste/overage percentage using integer-safe math so 50 + 10% = 55 exact.
 */
export function ceilPercent(subtotal: number, wastePct: number): number {
  if (!Number.isFinite(subtotal) || subtotal <= 0) return 0;
  const pct = clampNonNegative(wastePct);
  if (Number.isInteger(subtotal) && Number.isInteger(pct)) {
    return Math.ceil((subtotal * (100 + pct)) / 100);
  }
  return ceilSafe((subtotal * (100 + pct)) / 100, 1);
}

export function toFeet(value: number, unit: LengthUnit): number {
  const safe = clampNonNegative(value);
  return safe * FEET_PER_UNIT[unit];
}

export function fromFeet(feet: number, unit: LengthUnit): number {
  const safe = clampNonNegative(feet);
  return safe / FEET_PER_UNIT[unit];
}

export function convertLength(value: number, from: LengthUnit, to: LengthUnit, decimals = 3): number {
  if (from === to) return roundClean(value, decimals);
  const feet = toFeet(value, from);
  return roundClean(fromFeet(feet, to), decimals);
}

export function cuFtToCuYd(cuFt: number): number {
  return clampNonNegative(cuFt) / CUFT_PER_CUYD;
}

export function cuFtToCuM(cuFt: number): number {
  return clampNonNegative(cuFt) * CUM_PER_CUFT;
}

export function cuMToCuFt(cuM: number): number {
  return clampNonNegative(cuM) / CUM_PER_CUFT;
}

export function cuFtToUsGallons(cuFt: number): number {
  return (clampNonNegative(cuFt) * CUIN_PER_CUFT) / CUIN_PER_GAL_US;
}

export function lbToKg(lb: number): number {
  return clampNonNegative(lb) * KG_PER_LB;
}

export function kgToLb(kg: number): number {
  return clampNonNegative(kg) / KG_PER_LB;
}

export function lbToShortTons(lb: number): number {
  return clampNonNegative(lb) / LB_PER_SHORT_TON;
}

export function lbToMetricTonnes(lb: number): number {
  return lbToKg(lb) / KG_PER_METRIC_TONNE;
}

export function lbPerCuFtToKgPerCuM(lbPerCuFt: number): number {
  return (clampNonNegative(lbPerCuFt) * KG_PER_LB) / CUM_PER_CUFT;
}

export function kgPerCuMToLbPerCuFt(kgPerCuM: number): number {
  return (clampNonNegative(kgPerCuM) / KG_PER_LB) * CUM_PER_CUFT;
}

export function formatNum(value: number, decimals = 2): string {
  const safe = roundClean(value, decimals);
  return safe.toLocaleString('en-US', {
    minimumFractionDigits: decimals === 0 ? 0 : 0,
    maximumFractionDigits: decimals,
  });
}

export function formatInchesToEighths(inches: number): string {
  const safe = clampNonNegative(inches);
  const eighths = Math.round(safe * 8);
  const whole = Math.floor(eighths / 8);
  const rem = eighths % 8;
  if (rem === 0) return `${whole}"`;
  const gcd = rem % 4 === 0 ? 4 : rem % 2 === 0 ? 2 : 1;
  return `${whole}-${rem / gcd}/${8 / gcd}"`;
}

export function formatFeetToFtIn(feet: number): string {
  const safe = clampNonNegative(feet);
  const totalEighths = Math.round(safe * 12 * 8);
  const ft = Math.floor(totalEighths / 96);
  const remInches = (totalEighths % 96) / 8;
  return `${ft}' ${formatInchesToEighths(remInches)}`;
}
