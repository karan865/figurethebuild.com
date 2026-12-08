import { describe, expect, it } from 'vitest';
import { convertLength, roundClean } from '@/lib/units.ts';
import {
  calculateConcrete,
  createDefaultConcreteSection,
  type ConcreteSectionInput,
} from './concrete-engine.ts';

describe('concrete-engine.ts', () => {
  it('matches 05_CLAUDE_REVIEW wireframe numbers for 12 x 10 ft x 4 in slab with 10% waste', () => {
    const slab = createDefaultConcreteSection();
    const res = calculateConcrete({
      sections: [slab],
      wastePct: 10,
      densityLbPerCuFt: 150,
      mixRatio: '1:2:3',
      dryBulkFactor: 1.54,
      metricBagYieldCuM: 0.014,
    });

    expect(res.netCuFt).toBe(40);
    expect(res.totalCuFt).toBe(44);
    expect(roundClean(res.totalCuYd, 2)).toBe(1.63);
    expect(roundClean(res.totalCuM, 2)).toBe(1.25);
    expect(res.bags80Lb).toBe(74);
    expect(res.bags60Lb).toBe(98);
    expect(res.bags50Lb).toBe(118);
    expect(res.bags40Lb).toBe(147);
    expect(res.weightLb).toBe(6600);
    expect(res.suggestedOrderCuYd).toBe(1.75);
  });

  it('divides site-mix cement volume by the editable sack volume (default 1.0 ft³)', () => {
    const slab = createDefaultConcreteSection();
    const base = {
      sections: [slab],
      wastePct: 10,
      densityLbPerCuFt: 150,
      mixRatio: '1:2:3' as const,
      dryBulkFactor: 1.54,
      metricBagYieldCuM: 0.014,
    };
    // 44 ft³ × 1.54 = 67.76 ft³ dry; cement = 67.76 ÷ 6 = 11.29 ft³
    expect(calculateConcrete(base).siteMix.cement94LbBags).toBe(12);
    expect(calculateConcrete({ ...base, cementSackCuFt: 1 }).siteMix.cement94LbBags).toBe(12);
    // 11.29 ÷ 0.9 = 12.55 -> 13 sacks
    expect(calculateConcrete({ ...base, cementSackCuFt: 0.9 }).siteMix.cement94LbBags).toBe(13);
  });

  it('computes solid stairs using n(n+1)/2 benchmark from spec 03', () => {
    const stairs: ConcreteSectionInput = {
      ...createDefaultConcreteSection('stairs-1', 'Entry Steps'),
      shape: 'stairs',
      steps: 3,
      riser: 7,
      tread: 11,
      stairStepUnit: 'in',
      width: 4,
      widthUnit: 'ft',
      platformDepth: 0,
    };

    const res = calculateConcrete({
      sections: [stairs],
      wastePct: 0,
      densityLbPerCuFt: 150,
      mixRatio: '1:2:3',
      dryBulkFactor: 1.54,
      metricBagYieldCuM: 0.014,
    });

    // 4 ft * (11/12) * (7/12) * (3*4/2) = 12.8333... ft^3
    expect(roundClean(res.netCuFt, 2)).toBe(12.83);
  });

  it('sums multi-section jobs (slab + round columns) cleanly', () => {
    const slab = createDefaultConcreteSection('s1', 'Patio');
    const pier: ConcreteSectionInput = {
      ...createDefaultConcreteSection('s2', 'Sonotube Piers'),
      shape: 'column',
      quantity: 4,
      diameter: 12,
      diameterUnit: 'in',
      thickness: 4,
      thicknessUnit: 'ft',
    };

    const res = calculateConcrete({
      sections: [slab, pier],
      wastePct: 0,
      densityLbPerCuFt: 150,
      mixRatio: '1:2:3',
      dryBulkFactor: 1.54,
      metricBagYieldCuM: 0.014,
    });

    // 4 * pi * (0.5^2) * 4 = 4 * pi = 12.5664 ft^3 + 40 = 52.5664 ft^3
    expect(roundClean(res.netCuFt, 3)).toBe(52.566);
  });

  it('maintains US <-> Metric conversion equivalence within 1e-3', () => {
    const usSlab = createDefaultConcreteSection();
    const metricSlab: ConcreteSectionInput = {
      ...usSlab,
      length: convertLength(usSlab.length, 'ft', 'm', 6),
      lengthUnit: 'm',
      width: convertLength(usSlab.width, 'ft', 'm', 6),
      widthUnit: 'm',
      thickness: convertLength(usSlab.thickness, 'in', 'mm', 4),
      thicknessUnit: 'mm',
    };

    const usRes = calculateConcrete({
      sections: [usSlab],
      wastePct: 10,
      densityLbPerCuFt: 150,
      mixRatio: '1:2:3',
      dryBulkFactor: 1.54,
      metricBagYieldCuM: 0.014,
    });

    const metricRes = calculateConcrete({
      sections: [metricSlab],
      wastePct: 10,
      densityLbPerCuFt: 150,
      mixRatio: '1:2:3',
      dryBulkFactor: 1.54,
      metricBagYieldCuM: 0.014,
    });

    expect(Math.abs(usRes.totalCuM - metricRes.totalCuM)).toBeLessThan(1e-3);
    expect(metricRes.bags80Lb).toBe(usRes.bags80Lb);
  });

  it('handles zero and negative dimension guards cleanly', () => {
    const zeroSlab: ConcreteSectionInput = {
      ...createDefaultConcreteSection(),
      length: -5,
    };
    const res = calculateConcrete({
      sections: [zeroSlab],
      wastePct: 10,
      densityLbPerCuFt: 150,
      mixRatio: '1:2:3',
      dryBulkFactor: 1.54,
      metricBagYieldCuM: 0.014,
    });

    expect(res.totalCuFt).toBe(0);
    expect(res.bags80Lb).toBe(0);
    expect(res.suggestedOrderCuYd).toBe(0);
  });
});
