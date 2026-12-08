import { describe, expect, it } from 'vitest';
import { convertLength, roundClean } from '@/lib/units.ts';
import { calculateFillDirt, type FillDirtCalcInput } from './fill-dirt-engine.ts';

function baseFillInput(): FillDirtCalcInput {
  return {
    shape: 'rectangle',
    length: 30,
    lengthUnit: 'ft',
    width1: 18,
    width2: 12,
    widthUnit: 'ft',
    diameter: 20,
    diameterUnit: 'ft',
    sloped: true,
    depth1: 4,
    depth2: 10,
    depthUnit: 'in',
    settlingAllowancePct: 15,
    densityLbPerCuYd: 2000,
    truckCapacityCuYd: null,
  };
}

describe('fill-dirt-engine.ts', () => {
  it('computes sloped depth average (d1 + d2) / 2 and settling allowance cleanly', () => {
    const res = calculateFillDirt(baseFillInput());
    // avg depth = (4 + 10) / 2 = 7 in = 7/12 ft
    // finished = 30 * 18 * (7/12) = 315 ft^3 = 11.6667 yd^3
    // +15% settling = 362.25 ft^3 = 13.4167 yd^3
    expect(res.areaSqFt).toBe(540);
    expect(roundClean(res.avgDepthFt, 4)).toBe(0.5833);
    expect(res.finishedCuFt).toBe(315);
    expect(roundClean(res.finishedCuYd, 2)).toBe(11.67);
    expect(roundClean(res.looseOrderCuYd, 2)).toBe(13.42);
    expect(res.truckloads).toBeNull();
  });

  it('calculates truckloads only when user supplies truck capacity', () => {
    const res = calculateFillDirt({
      ...baseFillInput(),
      truckCapacityCuYd: 10,
    });
    expect(res.truckloads).toBe(2);
  });

  it('maintains US <-> Metric roundtrip equivalence', () => {
    const us = baseFillInput();
    const metric: FillDirtCalcInput = {
      ...us,
      length: convertLength(us.length, 'ft', 'm', 6),
      lengthUnit: 'm',
      width1: convertLength(us.width1, 'ft', 'm', 6),
      widthUnit: 'm',
      depth1: convertLength(us.depth1, 'in', 'cm', 4),
      depth2: convertLength(us.depth2, 'in', 'cm', 4),
      depthUnit: 'cm',
    };
    const r1 = calculateFillDirt(us);
    const r2 = calculateFillDirt(metric);
    expect(Math.abs(r1.looseOrderCuM - r2.looseOrderCuM)).toBeLessThan(1e-3);
  });
});
