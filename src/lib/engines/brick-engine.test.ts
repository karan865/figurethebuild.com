import { describe, expect, it } from 'vitest';
import { BRICK_SIZES, calculateBrick, type BrickCalcInput } from './brick-engine.ts';

function baseBrickInput(): BrickCalcInput {
  return {
    walls: [{ id: 'w1', label: 'Front Wall', length: 20, height: 8, unit: 'ft' }],
    openings: [],
    brickLengthIn: BRICK_SIZES.modular.lengthIn,
    brickHeightIn: BRICK_SIZES.modular.heightIn,
    mortarJointIn: 0.375,
    wythe: 1,
    wastePct: 5,
    bricksPer80LbMortarBag: 37,
    bricksPer60LbMortarBag: 28,
    palletSize: null,
  };
}

describe('brick-engine.ts', () => {
  it('matches 05_CLAUDE_REVIEW modular 6.857 bricks/sq ft and UK metric 59.26/m²', () => {
    const usRes = calculateBrick(baseBrickInput());
    expect(usRes.bricksPerSqFt).toBe(6.857);

    const ukSpec = BRICK_SIZES['uk-metric'];
    const ukRes = calculateBrick({
      ...baseBrickInput(),
      brickLengthIn: ukSpec.lengthIn,
      brickHeightIn: ukSpec.heightIn,
      mortarJointIn: 10 / 25.4,
    });
    expect(ukRes.bricksPerSqM).toBe(59.26);
  });

  it('clamps net area to 0 when openings exceed wall area and keeps pallets null unless supplied', () => {
    const oversized = calculateBrick({
      ...baseBrickInput(),
      openings: [{ id: 'o1', label: 'Garage Door', count: 2, width: 12, height: 10, unit: 'ft' }],
    });
    expect(oversized.netAreaSqFt).toBe(0);
    expect(oversized.totalBricks).toBe(0);
    expect(oversized.pallets).toBeNull();

    const withPallet = calculateBrick({
      ...baseBrickInput(),
      wythe: 2,
      palletSize: 500,
    });
    expect(withPallet.pallets).toBeGreaterThan(0);
  });
});
