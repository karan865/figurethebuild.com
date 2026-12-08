import { describe, expect, it } from 'vitest';
import { convertLength, roundClean } from '@/lib/units.ts';
import {
  calculateCubicYard,
  createDefaultCubicYardSection,
  type CubicYardSectionInput,
} from './cubic-yard-engine.ts';

describe('cubic-yard-engine.ts', () => {
  it('matches NIST 1 yd³ = 27 ft³ = 201.97 gal and 2/3 cu ft bag equivalents', () => {
    const direct: CubicYardSectionInput = {
      ...createDefaultCubicYardSection(),
      shape: 'direct',
      directVolume: 27,
      directUnit: 'cuFt',
    };

    const res = calculateCubicYard({
      sections: [direct],
      wastePct: 0,
      materialMode: 'pure-volume',
    });

    expect(res.totalCuYd).toBe(1);
    expect(res.totalCuFt).toBe(27);
    expect(res.totalCuIn).toBe(46656);
    expect(roundClean(res.totalCuM, 4)).toBe(0.7646);
    expect(res.usGallons).toBe(201.97);
    expect(res.bags2CuFt).toBe(14); // 27 / 2 = 13.5 -> 14 whole bags
    expect(res.bags3CuFt).toBe(9);
  });

  it('subtracts inner trunk diameter cleanly in tree-ring annulus mode and guards inner >= outer', () => {
    const ring: CubicYardSectionInput = {
      ...createDefaultCubicYardSection(),
      shape: 'circle-ring',
      outerDiameter: 10,
      innerDiameter: 2,
      diameterUnit: 'ft',
      depth: 3,
      depthUnit: 'in',
    };

    const res = calculateCubicYard({
      sections: [ring],
      wastePct: 0,
      materialMode: 'mulch',
    });

    // pi * (5^2 - 1^2) * 0.25 = 6 * pi = 18.8496 ft^3
    expect(roundClean(res.netCuFt, 3)).toBe(18.85);
    expect(res.treeRingClamped).toBe(false);

    const invalidRing: CubicYardSectionInput = {
      ...ring,
      innerDiameter: 14,
    };
    const clampedRes = calculateCubicYard({
      sections: [invalidRing],
      wastePct: 0,
      materialMode: 'mulch',
    });
    expect(clampedRes.netCuFt).toBe(0);
    expect(clampedRes.treeRingClamped).toBe(true);
  });

  it('maintains US <-> Metric roundtrip equivalence', () => {
    const us = createDefaultCubicYardSection();
    const metric: CubicYardSectionInput = {
      ...us,
      length: convertLength(us.length, 'ft', 'm', 6),
      lengthUnit: 'm',
      width: convertLength(us.width, 'ft', 'm', 6),
      widthUnit: 'm',
      depth: convertLength(us.depth, 'in', 'cm', 4),
      depthUnit: 'cm',
    };

    const r1 = calculateCubicYard({ sections: [us], wastePct: 10, materialMode: 'mulch' });
    const r2 = calculateCubicYard({ sections: [metric], wastePct: 10, materialMode: 'mulch' });

    expect(Math.abs(r1.totalCuYd - r2.totalCuYd)).toBeLessThan(1e-3);
  });
});
