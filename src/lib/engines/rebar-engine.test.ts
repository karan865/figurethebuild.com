import { describe, expect, it } from 'vitest';
import {
  calculateRebar,
  getRebarSize,
  REBAR_SIZES,
  type RebarCalcInput,
} from './rebar-engine.ts';

function defaultRebarInput(): RebarCalcInput {
  return {
    mode: 'slab-grid',
    length: 10,
    width: 10,
    spanUnit: 'ft',
    edgeCover: 3,
    edgeCoverUnit: 'in',
    spacingX: 12,
    spacingY: 12,
    spacingUnit: 'in',
    doubleMat: false,
    continuousRuns: 4,
    includeTies: true,
    tieSpacing: 16,
    tieLoopLength: 48,
    tieUnit: 'in',
    barSizeId: 'us-4',
    stockLength: 20,
    stockLengthUnit: 'ft',
    lapMultiple: 40,
    wastePct: 0,
  };
}

describe('rebar-engine.ts', () => {
  it('enforces exact +1 closing bar rule and zero lap when bar <= stock length', () => {
    const res = calculateRebar(defaultRebarInput());
    // 10 ft - 6 in cover = 9.5 ft effective run; floor(9.5 / 1) + 1 = 10 bars each way
    expect(res.barLengthXFt).toBe(9.5);
    expect(res.barsAlongX).toBe(10);
    expect(res.barsAlongY).toBe(10);
    expect(res.totalSplices).toBe(0);
    expect(res.netSteelFt).toBe(190);
    expect(res.stockBarsRequired).toBe(10); // 190 / 20 = 9.5 -> 10 stock bars
  });

  it('adds 40d lap splices when run exceeds stock length and verifies #3/#4/#5 laps', () => {
    expect(calculateRebar({ ...defaultRebarInput(), barSizeId: 'us-3' }).lapSpliceLengthIn).toBe(15);
    expect(calculateRebar({ ...defaultRebarInput(), barSizeId: 'us-4' }).lapSpliceLengthIn).toBe(20);
    expect(calculateRebar({ ...defaultRebarInput(), barSizeId: 'us-5' }).lapSpliceLengthIn).toBe(25);

    const longSlab = calculateRebar({
      ...defaultRebarInput(),
      length: 30,
      width: 20,
      edgeCover: 0,
    });
    expect(longSlab.totalSplices).toBeGreaterThan(0);
    expect(longSlab.lapExtraFt).toBeGreaterThan(0);
  });

  it('matches ASTM #3-#8 and Metric 8-25mm unit weights from 05_CLAUDE_REVIEW', () => {
    expect(getRebarSize('us-3').weightLbPerFt).toBe(0.376);
    expect(getRebarSize('us-4').weightLbPerFt).toBe(0.668);
    expect(getRebarSize('us-5').weightLbPerFt).toBe(1.043);
    expect(getRebarSize('us-6').weightLbPerFt).toBe(1.502);
    expect(getRebarSize('us-7').weightLbPerFt).toBe(2.044);
    expect(getRebarSize('us-8').weightLbPerFt).toBe(2.670);

    expect(getRebarSize('m-8').weightKgPerM).toBe(0.395);
    expect(getRebarSize('m-10').weightKgPerM).toBe(0.617);
    expect(getRebarSize('m-12').weightKgPerM).toBe(0.888);
    expect(getRebarSize('m-16').weightKgPerM).toBe(1.578);
    expect(getRebarSize('m-20').weightKgPerM).toBe(2.466);
    expect(getRebarSize('m-25').weightKgPerM).toBe(3.853);
  });

  it('keeps every listed kg/m consistent with its lb/ft weight (3 decimals)', () => {
    const lbPerFtToKgPerM = 0.45359237 / 0.3048;
    for (const bar of REBAR_SIZES) {
      expect(Math.abs(bar.weightLbPerFt * lbPerFtToKgPerM - bar.weightKgPerM)).toBeLessThan(0.0006);
    }
  });

  it('derives metric masses from 7,850 kg/m³ steel (density implied by the Caltrans weights)', () => {
    for (const bar of REBAR_SIZES.filter((b) => b.standard === 'metric')) {
      const derived = (Math.PI / 4) * (bar.diameterMm / 1000) ** 2 * 7850;
      expect(derived).toBeCloseTo(bar.weightKgPerM, 3);
    }
  });
});
