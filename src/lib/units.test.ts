import { describe, expect, it } from 'vitest';
import {
  ceilPercent,
  ceilSafe,
  convertLength,
  cuFtToCuM,
  cuFtToCuYd,
  cuFtToUsGallons,
  formatInchesToEighths,
  kgPerCuMToLbPerCuFt,
  lbPerCuFtToKgPerCuM,
  lbToKg,
  roundClean,
  toFeet,
} from './units';

describe('units.ts precision and conversion invariants', () => {
  it('guards IEEE-754 float boundary on ceilSafe and ceilPercent', () => {
    expect(50 * 1.1).not.toBe(55); // Classic JS float quirk
    expect(ceilSafe(50 * 1.1)).toBe(55);
    expect(ceilPercent(50, 10)).toBe(55);
    expect(ceilSafe(12.01, 0.5)).toBe(12.5);
    expect(ceilSafe(12.0000000001, 0.5)).toBe(12);
  });

  it('converts lengths accurately across US and Metric units', () => {
    expect(toFeet(12, 'in')).toBe(1);
    expect(toFeet(2, 'yd')).toBe(6);
    expect(convertLength(10, 'ft', 'm', 4)).toBe(3.048);
    expect(convertLength(3.048, 'm', 'ft', 4)).toBe(10);
    expect(convertLength(4, 'in', 'mm', 1)).toBe(101.6);
  });

  it('matches NIST cubic yard, cubic meter, and US gallon benchmarks', () => {
    expect(cuFtToCuYd(27)).toBe(1);
    expect(roundClean(cuFtToCuM(27), 4)).toBe(0.7646);
    expect(roundClean(cuFtToUsGallons(27), 2)).toBe(201.97);
  });

  it('converts weights and bulk densities symmetrically', () => {
    expect(roundClean(lbToKg(150), 3)).toBe(68.039);
    const kgM3 = lbPerCuFtToKgPerCuM(145);
    expect(roundClean(kgM3, 1)).toBe(2322.7);
    expect(roundClean(kgPerCuMToLbPerCuFt(kgM3), 3)).toBe(145);
  });

  it('formats framing precut measurements cleanly', () => {
    expect(formatInchesToEighths(92.625)).toBe('92-5/8"');
    expect(formatInchesToEighths(97.125)).toBe('97-1/8"');
  });
});
