import { describe, expect, it } from 'vitest';
import { calculateShingles, type ShingleCalcInput } from './shingle-engine.ts';

function defaultShingleInput(): ShingleCalcInput {
  return {
    areaMode: 'direct-footprint',
    planes: [{ id: 'p1', label: 'Main Roof', length: 50, width: 40, overhangAdd: 0, unit: 'ft' }],
    directArea: 2000,
    directAreaUnit: 'sqFt',
    pitch12: 6,
    wastePct: 10,
    shingleClass: 'architectural',
    sqFtPerBundle: 100 / 3,
    eavesLength: 100,
    rakesLength: 89.4,
    ridgeHipLength: 50,
    perimeterUnit: 'ft',
    starterLfPerBundle: 120.33,
    ridgeLfPerBundle: 25,
    underlaymentNetSqFtPerRoll: 900,
  };
}

describe('shingle-engine.ts', () => {
  it('matches 05_CLAUDE_REVIEW benchmark: 2000 ft² @ 6/12 -> 2236.1 -> 2459.7 -> 74 bundles', () => {
    const res = calculateShingles(defaultShingleInput());
    expect(res.pitchedAreaSqFt).toBe(2236.1);
    expect(res.areaWithWasteSqFt).toBe(2459.7);
    expect(res.orderSquares).toBe(25);
    expect(res.shingleBundles).toBe(74);
  });

  it('verifies pitch increase +3.1% at 3/12 and +41.4% at 12/12 and low-slope flags', () => {
    const low = calculateShingles({ ...defaultShingleInput(), pitch12: 3 });
    expect(low.pitchIncreasePct).toBe(3.1);
    expect(low.doubleUnderlaymentRequired).toBe(true);
    expect(low.lowSlopeProhibited).toBe(false);

    const steep = calculateShingles({ ...defaultShingleInput(), pitch12: 12 });
    expect(steep.pitchIncreasePct).toBe(41.4);

    const tooFlat = calculateShingles({ ...defaultShingleInput(), pitch12: 1.5 });
    expect(tooFlat.lowSlopeProhibited).toBe(true);
  });

  it('uses the Owens Corning Duration coverage (98.4 ft² per 3 bundles) for the page worked example', () => {
    const res = calculateShingles({
      ...defaultShingleInput(),
      sqFtPerBundle: 98.4 / 3,
      rakesLength: 90,
      starterOnRakes: true,
    });
    // 2459.7 / 32.8 = 74.99 -> 75 bundles; starter (100 + 90) / 120.33 -> 2; ridge 50 / 25 -> 2
    expect(res.shingleBundles).toBe(75);
    expect(res.starterBundles).toBe(2);
    expect(res.ridgeCapBundles).toBe(2);
    expect(res.underlaymentRolls).toBe(3);
    expect(res.dripEdge10FtPieces).toBe(19);

    const eavesOnly = calculateShingles({ ...defaultShingleInput(), starterOnRakes: false });
    expect(eavesOnly.starterBundles).toBe(1);
  });

  it('flags the Owens Corning low-slope band as 2:12 up to, but not including, 4:12', () => {
    expect(calculateShingles({ ...defaultShingleInput(), pitch12: 2 }).doubleUnderlaymentRequired).toBe(true);
    expect(calculateShingles({ ...defaultShingleInput(), pitch12: 4 }).doubleUnderlaymentRequired).toBe(false);
  });

  it('calculates designer 4 bundles/square accurately', () => {
    const designer = calculateShingles({
      ...defaultShingleInput(),
      shingleClass: 'designer',
      sqFtPerBundle: 25,
    });
    // 2459.7 / 25 = 98.388 -> 99 bundles
    expect(designer.shingleBundles).toBe(99);
  });
});
