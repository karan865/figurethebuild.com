import { describe, expect, it } from 'vitest';
import { roundClean } from '@/lib/units.ts';
import { calculateLinearFoot, type LinearFootCalcInput } from './linear-foot-engine.ts';

function defaultLinearInput(): LinearFootCalcInput {
  return {
    mode: 'sum-runs',
    rows: [
      { id: 'r1', label: 'Run A', quantity: 1, length: 3, unit: 'ft' },
      { id: 'r2', label: 'Run B', quantity: 1, length: 24, unit: 'in' },
      { id: 'r3', label: 'Run C', quantity: 1, length: 2, unit: 'yd' },
    ],
    areaValue: 100,
    areaUnit: 'sqFt',
    linearInputFt: 100,
    actualWidthIn: 5.5,
    gapIn: 0,
    wastePct: 0,
    stockBoardLengthFt: 12,
  };
}

describe('linear-foot-engine.ts', () => {
  it('sums multi-unit rows accurately (3 ft + 24 in + 2 yd = 11 LF)', () => {
    const res = calculateLinearFoot(defaultLinearInput());
    expect(res.netLinearFt).toBe(11);
    expect(res.stockBoardsCount).toBe(1);
  });

  it('matches 05_CLAUDE_REVIEW benchmark: 342.9 / 218.2 / 165.5 LF per 100 ft²', () => {
    const w35 = calculateLinearFoot({
      ...defaultLinearInput(),
      mode: 'area-to-lf',
      actualWidthIn: 3.5,
    });
    const w55 = calculateLinearFoot({
      ...defaultLinearInput(),
      mode: 'area-to-lf',
      actualWidthIn: 5.5,
    });
    const w725 = calculateLinearFoot({
      ...defaultLinearInput(),
      mode: 'area-to-lf',
      actualWidthIn: 7.25,
    });

    expect(roundClean(w35.netLinearFt, 1)).toBe(342.9);
    expect(roundClean(w55.netLinearFt, 1)).toBe(218.2);
    expect(roundClean(w725.netLinearFt, 1)).toBe(165.5);
  });

  it('adjusts LF when decking board gap is included', () => {
    const noGap = calculateLinearFoot({
      ...defaultLinearInput(),
      mode: 'area-to-lf',
      actualWidthIn: 5.5,
      gapIn: 0,
    });
    const withGap = calculateLinearFoot({
      ...defaultLinearInput(),
      mode: 'area-to-lf',
      actualWidthIn: 5.5,
      gapIn: 0.125,
    });
    expect(withGap.netLinearFt).toBeLessThan(noGap.netLinearFt);
    expect(withGap.effectiveCoverageWidthIn).toBe(5.625);
  });
});
