import { describe, expect, it } from 'vitest';
import { ceilPercent } from '@/lib/units.ts';
import { calculateStuds, type StudCalcInput } from './stud-engine.ts';

function defaultStudInput(): StudCalcInput {
  return {
    walls: [{ id: 'w1', label: 'Exterior Wall', length: 40, unit: 'ft' }],
    heightMode: '8ft',
    customHeight: 8,
    customHeightUnit: 'ft',
    spacing: 16,
    spacingUnit: 'in',
    lumberSize: '2x4',
    doubleTopPlate: true,
    corners: 2,
    tJunctions: 1,
    doors: 1,
    windows: 2,
    plateStockLengthFt: 16,
    wastePct: 10,
  };
}

describe('stud-engine.ts', () => {
  it('enforces exact integer waste rounding (50 @ 10% = 55, never 56)', () => {
    expect(ceilPercent(50, 10)).toBe(55);

    // Construct a wall producing subtotal = 50:
    // 40 ft @ 16" OC = 30 + 1 = 31 field studs; + 2 corners (4) + 1 T (2) + 3 openings (12) = 49;
    // make corners = 2, t = 1, doors = 1, windows = 2 -> 31 + 4 + 2 + 12 = 49; add 1 more corner?
    // Or 41 ft? 41*12/16 = 30.75 -> ceil 31 + 1 = 32 -> 32+4+2+12 = 50!
    const res = calculateStuds({
      ...defaultStudInput(),
      walls: [{ id: 'w1', label: 'Test', length: 41, unit: 'ft' }],
      wastePct: 10,
    });
    expect(res.subtotalStuds).toBe(50);
    expect(res.totalStuds).toBe(55);
  });

  it('adds 4.5" plates to 92-5/8" precut stud -> 97-1/8" framed height', () => {
    const res = calculateStuds(defaultStudInput());
    expect(res.precutStudIn).toBe(92.625);
    expect(res.framedHeightWithPlatesIn).toBe(97.125);
    expect(res.plateLinearFt).toBe(120);
    expect(res.plateBoards).toBe(8); // 120 / 16 = 7.5 -> 8
  });

  it('handles zero corners/openings baseline', () => {
    const res = calculateStuds({
      ...defaultStudInput(),
      walls: [{ id: 'w1', label: 'Plain Partition', length: 12, unit: 'ft' }],
      corners: 0,
      tJunctions: 0,
      doors: 0,
      windows: 0,
      wastePct: 0,
    });
    // 12 ft = 144 in / 16 = 9 + 1 = 10 studs
    expect(res.fieldStuds).toBe(10);
    expect(res.totalStuds).toBe(10);
  });
});
