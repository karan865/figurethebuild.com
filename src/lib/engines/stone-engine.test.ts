import { describe, expect, it } from 'vitest';
import { convertLength, roundClean } from '@/lib/units.ts';
import {
  calculateStone,
  createDefaultStoneSection,
  STONE_PRESETS,
} from './stone-engine.ts';

describe('stone-engine.ts', () => {
  it('computes crusher run vs volcanic lava rock weight ratio cleanly', () => {
    const pad = createDefaultStoneSection(); // 20 x 10 x 4 in = 66.6667 ft^3 = 2.4691 yd^3

    const crusherRes = calculateStone({
      sections: [pad],
      tonsPerCuYd: STONE_PRESETS['crusher-run'].tonsPerCuYd, // 1.50
      wastePct: 0,
      particleMaxIn: 0.75,
    });
    const lavaRes = calculateStone({
      sections: [pad],
      tonsPerCuYd: STONE_PRESETS['lava-rock'].tonsPerCuYd, // 0.61
      wastePct: 0,
      particleMaxIn: 1.5,
    });

    expect(roundClean(crusherRes.shortTons / lavaRes.shortTons, 2)).toBe(
      roundClean(1.5 / 0.61, 2),
    );
    expect(crusherRes.suggestedOrderTons).toBe(4); // 2.4691 * 1.5 = 3.704 -> 4.0 tons
  });

  it('rounds order tonnage up in 0.5-ton increments and computes sq ft per ton', () => {
    const pad = createDefaultStoneSection();
    const res = calculateStone({
      sections: [pad],
      tonsPerCuYd: 1.4,
      wastePct: 10,
      particleMaxIn: 1.0,
    });

    // 200 ft^2 / (2.4691 * 1.1 * 1.4) = 200*1.1 / 3.8025 = 57.86 sq ft / ton
    expect(roundClean(res.sqFtPerTon, 2)).toBe(57.86);
    expect(res.suggestedOrderTons).toBe(4);
  });

  it('maintains US <-> Metric conversion equivalence', () => {
    const us = createDefaultStoneSection();
    const metric = {
      ...us,
      length: convertLength(us.length, 'ft', 'm', 6),
      lengthUnit: 'm' as const,
      width: convertLength(us.width, 'ft', 'm', 6),
      widthUnit: 'm' as const,
      depth: convertLength(us.depth, 'in', 'cm', 4),
      depthUnit: 'cm' as const,
    };
    const r1 = calculateStone({ sections: [us], tonsPerCuYd: 1.4, wastePct: 5, particleMaxIn: 1 });
    const r2 = calculateStone({ sections: [metric], tonsPerCuYd: 1.4, wastePct: 5, particleMaxIn: 1 });
    expect(Math.abs(r1.metricTonnes - r2.metricTonnes)).toBeLessThan(1e-3);
  });
});
