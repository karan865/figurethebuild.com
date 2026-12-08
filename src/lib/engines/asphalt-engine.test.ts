import { describe, expect, it } from 'vitest';
import { convertLength, kgPerCuMToLbPerCuFt, lbPerCuFtToKgPerCuM, roundClean } from '@/lib/units.ts';
import {
  ASPHALT_MATERIALS,
  calculateAsphalt,
  createDefaultAsphaltSection,
} from './asphalt-engine.ts';

describe('asphalt-engine.ts', () => {
  it('matches 05_CLAUDE_REVIEW benchmark math: 1000 ft² × 2 in @ 145 lb/ft³ = 12.083 tons & 1.96 t/yd³', () => {
    const driveway = createDefaultAsphaltSection(); // 50 x 20 ft = 1000 sq ft, 2 in
    const res = calculateAsphalt({
      sections: [driveway],
      densityLbPerCuFt: 145, // explicit: the HMA preset moved to 148 (Asphalt Institute "Use 148 PCF")
      wastePct: 0,
      includeBinder: true,
      binderPct: 5,
    });

    expect(res.netAreaSqFt).toBe(1000);
    expect(res.shortTons).toBe(12.083);
    expect(res.tonsPerCuYd).toBe(1.96);
    expect(res.suggestedOrderTons).toBe(12.5);
    expect(roundClean(res.binderShortTons, 3)).toBe(0.604);
  });

  it('uses the Asphalt Institute estimating density (148 lb/ft³) for the HMA preset: 12.333 tons & 2.0 t/yd³', () => {
    expect(ASPHALT_MATERIALS.hma.densityLbPerCuFt).toBe(148);
    const res = calculateAsphalt({
      sections: [createDefaultAsphaltSection()],
      densityLbPerCuFt: ASPHALT_MATERIALS.hma.densityLbPerCuFt,
      wastePct: 0,
      includeBinder: true,
      binderPct: 5,
    });

    // 166.667 ft³ × 148 lb/ft³ = 24,666.7 lb ÷ 2,000 = 12.333 short tons
    expect(res.shortTons).toBe(12.333);
    expect(res.tonsPerCuYd).toBe(2);
    expect(res.suggestedOrderTons).toBe(12.5);
    expect(roundClean(res.binderShortTons, 3)).toBe(0.617);
  });

  it('supports editable millings density override and multi-section sum', () => {
    const main = createDefaultAsphaltSection('a1', 'Lane');
    const pad = { ...createDefaultAsphaltSection('a2', 'Turnaround'), length: 20, width: 20 };

    const res = calculateAsphalt({
      sections: [main, pad],
      densityLbPerCuFt: 110,
      wastePct: 10,
      includeBinder: false,
      binderPct: 5,
    });

    // (1000 + 400) * (2/12) * 1.1 = 256.6667 ft^3 * 110 / 2000 = 14.1167 tons
    expect(roundClean(res.shortTons, 3)).toBe(14.117);
  });

  it('maintains US <-> Metric density and length roundtrip equivalence', () => {
    const usSec = createDefaultAsphaltSection();
    const metricSec = {
      ...usSec,
      length: convertLength(usSec.length, 'ft', 'm', 6),
      lengthUnit: 'm' as const,
      width: convertLength(usSec.width, 'ft', 'm', 6),
      widthUnit: 'm' as const,
      thickness: convertLength(usSec.thickness, 'in', 'mm', 4),
      thicknessUnit: 'mm' as const,
    };

    const kgM3 = lbPerCuFtToKgPerCuM(145);
    const backPcf = kgPerCuMToLbPerCuFt(kgM3);

    const usRes = calculateAsphalt({
      sections: [usSec],
      densityLbPerCuFt: 145,
      wastePct: 5,
      includeBinder: false,
      binderPct: 5,
    });
    const metricRes = calculateAsphalt({
      sections: [metricSec],
      densityLbPerCuFt: backPcf,
      wastePct: 5,
      includeBinder: false,
      binderPct: 5,
    });

    expect(Math.abs(usRes.metricTonnes - metricRes.metricTonnes)).toBeLessThan(1e-3);
  });
});
