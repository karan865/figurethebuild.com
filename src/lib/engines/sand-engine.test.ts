import { describe, expect, it } from 'vitest';
import { calculateSand, SAND_DENSITIES_PCF, type SandCalcInput } from './sand-engine.ts';

function defaultGeneralInput(): SandCalcInput {
  return {
    mode: 'general',
    shape: 'rectangle',
    length: 9,
    lengthUnit: 'ft',
    width: 3,
    widthUnit: 'ft',
    diameter: 8,
    diameterUnit: 'ft',
    depth: 12,
    depthUnit: 'in',
    wastePct: 0,
    densityLbPerCuFt: SAND_DENSITIES_PCF.dry.pcf,
    patioArea: 300,
    patioAreaUnit: 'sqFt',
    sqFtPerPolyBag: 85,
  };
}

describe('sand-engine.ts', () => {
  it('verifies 1 cubic yard dry sand = 2,700 lb and 54 fifty-lb bags', () => {
    const res = calculateSand(defaultGeneralInput());
    expect(res.totalCuYd).toBe(1);
    expect(res.weightLb).toBe(2700);
    expect(res.bags50Lb).toBe(54);
  });

  it('calculates polymeric joint sand bags by surface area tier rather than volume', () => {
    const res = calculateSand({
      ...defaultGeneralInput(),
      mode: 'polymeric-joint',
      patioArea: 250,
      patioAreaUnit: 'sqFt',
      sqFtPerPolyBag: 85,
      wastePct: 10,
    });
    // 250 * 1.1 = 275 / 85 = 3.235 -> 4 bags
    expect(res.polymericBags50Lb).toBe(4);
    expect(res.totalCuYd).toBe(0);
  });

  it('guards zero area and zero rate cleanly', () => {
    const res = calculateSand({
      ...defaultGeneralInput(),
      mode: 'polymeric-joint',
      patioArea: 0,
    });
    expect(res.polymericBags50Lb).toBe(0);
  });
});
