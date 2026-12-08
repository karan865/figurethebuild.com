import { describe, expect, it } from 'vitest';
import { calculateRafter, type RafterCalcInput } from './rafter-engine.ts';

function baseRafterInput(): RafterCalcInput {
  return {
    roofType: 'gable',
    buildingSpan: 24,
    spanUnit: 'ft',
    ridgeThickness: 1.5,
    ridgeUnit: 'in',
    pitchMode: 'pitch12',
    pitch12: 6,
    pitchDeg: 26.565,
    pitchPct: 50,
    knownRise: 6,
    riseUnit: 'ft',
    overhangHoriz: 12,
    overhangUnit: 'in',
    roofLength: 32,
    roofLengthUnit: 'ft',
    spacing: 16,
    spacingUnit: 'in',
  };
}

describe('rafter-engine.ts', () => {
  it('matches 05_CLAUDE_REVIEW benchmark: 24 ft gable w/ 1.5" ridge @ 6/12 pitch', () => {
    const res = calculateRafter({ ...baseRafterInput(), overhangHoriz: 0 });
    expect(res.effectiveRunFt).toBe(11.9375);
    expect(res.totalRiseFt).toBe(5.96875);
    expect(res.mainDiagonalFt).toBeCloseTo(13.34653, 4);
    expect(res.stockBuyLengthFt).toBe(14);
  });

  it('matches 4/12 pitch in degrees (18.435°) and compares gable vs shed count', () => {
    const gable = calculateRafter({ ...baseRafterInput(), pitch12: 4 });
    const shed = calculateRafter({ ...baseRafterInput(), roofType: 'shed', pitch12: 4 });
    expect(gable.pitchDeg).toBe(18.435);
    expect(gable.rafterCount).toBe(shed.rafterCount * 2);
  });

  it('adds eave tail overhang diagonally and flags > 24 ft lumber', () => {
    const res = calculateRafter({ ...baseRafterInput(), overhangHoriz: 18 });
    // 1.5 ft * 1.11803 = 1.677 ft extra
    expect(res.totalCutLengthFt).toBeGreaterThan(15);
    expect(res.stockBuyLengthFt).toBe(16);

    const huge = calculateRafter({ ...baseRafterInput(), buildingSpan: 48 });
    expect(huge.exceedsStandard24Ft).toBe(true);
    expect(huge.stockBuyLengthFt).toBeNull();
  });
});
